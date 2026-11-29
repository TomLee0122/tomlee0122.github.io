import { lstat, readFile, realpath, stat } from 'node:fs/promises';
import path from 'node:path';

// Called by Jekyll's post_write hook after all generated HTML is on disk.
// Usage: node scripts/build-search.mjs <Jekyll destination> [Jekyll baseurl]
// Pagefind's browser API applies baseUrl; indexed URLs must stay unprefixed.

function checkedResult(result, operation) {
  if (!result || (Array.isArray(result.errors) && result.errors.length)) {
    const errors = result?.errors?.join('\n') || 'No response from Pagefind.';
    throw new Error(`${operation} failed: ${errors}`);
  }
  return result;
}

function normalizeBaseUrl(value) {
  if (!value || value === '/') return '';
  if (!value.startsWith('/') || value.startsWith('//') || /[\\?#\0]/.test(value) ||
      value.split('/').some(part => part === '.' || part === '..')) {
    throw new Error('Jekyll baseurl must be an absolute site path, such as /journal, without a query or fragment.');
  }
  return value.replace(/\/+$/, '');
}

async function main() {
  let pagefind;
  let index;
  let failure;
  let documentCount;
  let baseUrl;

  try {
    if (Number(process.versions.node.split('.')[0]) < 18) {
      throw new Error('Pagefind search indexing requires Node.js 18 or newer.');
    }
    const [destinationArgument, baseUrlArgument = '', ...extraArguments] = process.argv.slice(2);
    if (!destinationArgument || extraArguments.length) {
      throw new Error('Usage: node scripts/build-search.mjs <Jekyll destination> [Jekyll baseurl]');
    }
    baseUrl = normalizeBaseUrl(baseUrlArgument);
    const destination = await realpath(path.resolve(destinationArgument));
    if (!(await stat(destination)).isDirectory()) {
      throw new Error(`Jekyll destination is not a directory: ${destination}`);
    }
    const outputPath = path.join(destination, 'pagefind');
    try {
      const output = await lstat(outputPath);
      if (output.isSymbolicLink() || !output.isDirectory()) {
        throw new Error(`Refusing to write through a link or non-directory: ${outputPath}`);
      }
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }

    try {
      pagefind = await import('pagefind');
    } catch (error) {
      throw new Error(`Pagefind is unavailable. Run npm ci in the site source directory, then rebuild. ${error.message}`);
    }

    const created = checkedResult(await pagefind.createIndex({
      rootSelector: '[data-pagefind-body]',
      forceLanguage: 'zh',
      keepIndexUrl: false,
      writePlayground: false,
      verbose: false
    }), 'Creating the search index');
    index = created.index;
    if (!index) throw new Error('Pagefind did not return an index. Run npm ci, then rebuild.');

    // Use native filesystem paths here, including Windows drive letters and spaces.
    // addDirectory derives root-relative result URLs from paths below destination.
    checkedResult(await index.addDirectory({ path: destination }), 'Reading generated HTML');

    // Each build starts from a new index. writeFiles replaces the active manifest,
    // so removed articles cannot remain in current search results. No recursive
    // delete is needed; old content-addressed files are not referenced by it.
    checkedResult(await index.writeFiles({ outputPath }), 'Writing the search index');
    const manifest = JSON.parse(await readFile(path.join(outputPath, 'pagefind-entry.json'), 'utf8'));
    documentCount = Object.values(manifest.languages || {}).reduce((total, language) => {
      if (!Number.isInteger(language.page_count) || language.page_count < 0) {
        throw new Error('Pagefind wrote an invalid document count.');
      }
      return total + language.page_count;
    }, 0);
  } catch (error) {
    failure = error;
  } finally {
    if (index) {
      try {
        const released = await index.deleteIndex();
        if (released?.errors?.length) checkedResult(released, 'Releasing the search index');
      } catch (error) {
        failure ||= error;
      }
    }
    if (pagefind) {
      try {
        await pagefind.close();
      } catch (error) {
        failure ||= error;
      }
    }
  }

  if (failure) {
    console.error(`[Pagefind] ${failure.message}`);
    process.exitCode = 1;
    return;
  }
  console.log(`[Pagefind] ${documentCount} document(s) indexed; search bundle ready at ${baseUrl}/pagefind/.`);
}

await main();
