import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

// Run against the exact directory that will be uploaded to GitHub Pages.
// Missing search output must stop deployment, rather than ship a broken dialog.
async function verify() {
  const destination = path.resolve(process.argv[2] || '_site');
  const bundle = path.join(destination, 'pagefind');

  async function requireFile(relative) {
    const filename = path.join(bundle, relative);
    const file = await stat(filename);
    if (!file.isFile() || file.size === 0) throw new Error(`Empty or invalid search file: ${filename}`);
  }

  await requireFile('pagefind.js');
  await requireFile('pagefind-worker.js');
  const entry = JSON.parse(await readFile(path.join(bundle, 'pagefind-entry.json'), 'utf8'));
  const languages = Object.values(entry.languages || {});
  if (!entry.version || !languages.length) throw new Error('Pagefind manifest has no version or language indexes.');

  let total = 0;
  for (const language of languages) {
    if (!Number.isInteger(language.page_count) || language.page_count < 0 ||
        typeof language.hash !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(language.hash)) {
      throw new Error('Pagefind manifest contains an invalid language index.');
    }
    const wasm = language.wasm || 'unknown';
    if (!/^[a-zA-Z0-9_-]+$/.test(wasm)) throw new Error('Invalid Pagefind WebAssembly filename.');
    await requireFile(`pagefind.${language.hash}.pf_meta`);
    await requireFile(`wasm.${wasm}.pagefind`);
    total += language.page_count;
  }
  if (total === 0) throw new Error('Pagefind indexed zero pages. Check the article body markers.');

  for (const [directory, extension] of [['index', '.pf_index'], ['fragment', '.pf_fragment'], ['filter', '.pf_filter']]) {
    const files = (await readdir(path.join(bundle, directory))).filter(file => file.endsWith(extension));
    if (!files.length) {
      throw new Error(`Pagefind output is missing ${directory} data.`);
    }
    for (const file of files) await requireFile(path.join(directory, file));
  }

  const homepage = await readFile(path.join(destination, 'index.html'), 'utf8');
  if (!/data-pagefind-url="[^"\s]*\/pagefind\/pagefind\.js"/.test(homepage)) {
    throw new Error('The generated homepage has no valid Pagefind search URL.');
  }
  console.log(`[Pagefind] Verified ${total} indexed pages and all required runtime files in ${bundle}.`);
}

try {
  await verify();
} catch (error) {
  console.error(`[Pagefind] Deployment check failed: ${error.message}`);
  console.error('Run npm ci, build Jekyll without --safe, and publish the complete output directory including pagefind/.');
  process.exitCode = 1;
}
