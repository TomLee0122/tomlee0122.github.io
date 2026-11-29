(function () {
  'use strict';

  const dialog = document.getElementById('site-search');
  if (!dialog || dialog.dataset.searchReady || typeof dialog.showModal !== 'function') return;
  dialog.dataset.searchReady = 'true';

  const input = dialog.querySelector('#site-search-input');
  const form = dialog.querySelector('.site-search__form');
  const results = dialog.querySelector('[data-search-results]');
  const status = dialog.querySelector('[data-search-status]');
  const more = dialog.querySelector('[data-search-more]');
  const retry = dialog.querySelector('[data-search-retry]');
  const filters = Array.from(dialog.querySelectorAll('[data-search-filter]'));
  const batchSize = 8;
  let selectedFilter = 'all';
  let pagefindPromise = null;
  let importAttempts = 0;
  let requestId = 0;
  let timer = null;
  let composing = false;
  let suppressEnterUntil = 0;
  let busy = false;
  let matches = [];
  let shown = 0;
  let renderedQuery = '';
  let renderedFilter = 'all';
  let opener = null;
  let backdropPointer = false;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function setBusy(value) {
    busy = value;
    results.setAttribute('aria-busy', String(value));
    more.disabled = value;
  }

  function setStatus(state, message) {
    dialog.dataset.state = state;
    status.textContent = message;
  }

  function isCurrent(id) {
    return id === requestId && dialog.open;
  }

  function safeUrl(value) {
    if (typeof value !== 'string') return null;
    try {
      const url = new URL(value, document.baseURI);
      if ((url.protocol !== 'http:' && url.protocol !== 'https:') || url.origin !== window.location.origin) return null;
      return url;
    } catch (error) {
      return null;
    }
  }

  // Recreate text and mark nodes only; no index-supplied attributes or other HTML survive.
  function highlightedExcerpt(html) {
    const template = document.createElement('template');
    template.innerHTML = typeof html === 'string' ? html : '';
    const fragment = document.createDocumentFragment();
    function appendChildren(source, target) {
      Array.from(source.childNodes).forEach(function (node) {
        if (node.nodeType === Node.TEXT_NODE) {
          target.appendChild(document.createTextNode(node.nodeValue));
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          if (node.tagName === 'MARK') {
            const mark = document.createElement('mark');
            appendChildren(node, mark);
            target.appendChild(mark);
          } else if (!['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'TEMPLATE'].includes(node.tagName)) {
            appendChildren(node, target);
          }
        }
      });
    }
    appendChildren(template.content, fragment);
    return fragment;
  }

  function getPagefind() {
    if (pagefindPromise) return pagefindPromise;
    const moduleUrl = new URL(dialog.dataset.pagefindUrl, document.baseURI);
    const baseUrl = moduleUrl.pathname.replace(/\/pagefind\/pagefind\.js$/, '') || '/';
    if (importAttempts > 0) moduleUrl.searchParams.set('search_retry', String(importAttempts));
    importAttempts += 1;
    const pending = import(moduleUrl.href).then(async function (pagefind) {
      await pagefind.options({
        baseUrl: baseUrl,
        language: 'zh',
        excerptLength: 32,
        excerptEllipsis: '…'
      });
      await pagefind.init();
      return pagefind;
    });
    pagefindPromise = pending;
    pending.catch(function () {
      if (pagefindPromise === pending) pagefindPromise = null;
    });
    return pending;
  }

  function categoryLabels(data) {
    const value = data.filters && data.filters.category;
    const categories = Array.isArray(value) ? value : typeof value === 'string' ? [value] : [];
    return categories.length ? categories : ['Page'];
  }

  function makeResult(data) {
    const url = safeUrl(data.url);
    if (!url) return null;
    const item = element('li', 'site-search__result');
    const card = element('article', 'site-search__card');
    const meta = element('div', 'site-search__meta');
    categoryLabels(data).forEach(function (label) {
      meta.appendChild(element('span', 'site-search__badge', String(label)));
    });
    card.appendChild(meta);

    const title = element('h3', 'site-search__result-title');
    const link = element('a', '', data.meta && typeof data.meta.title === 'string' ? data.meta.title : 'Untitled page');
    link.href = url.href;
    link.dataset.searchResultLink = '';
    title.appendChild(link);
    card.appendChild(title);
    const excerpt = element('p', 'site-search__excerpt');
    excerpt.appendChild(highlightedExcerpt(data.excerpt));
    card.appendChild(excerpt);

    const sections = element('ul', 'site-search__sections');
    const seen = new Set();
    const subResults = Array.isArray(data.sub_results) ? data.sub_results : [];
    for (const section of subResults) {
      const sectionUrl = safeUrl(section.url);
      if (!sectionUrl || !sectionUrl.hash || sectionUrl.href === url.href || seen.has(sectionUrl.href)) continue;
      seen.add(sectionUrl.href);
      const sectionItem = document.createElement('li');
      const sectionLink = element('a', '', typeof section.title === 'string' ? section.title : 'Matching section');
      sectionLink.href = sectionUrl.href;
      sectionLink.dataset.searchResultLink = '';
      sectionItem.appendChild(sectionLink);
      if (section.excerpt) {
        const sectionExcerpt = element('span', 'site-search__section-excerpt');
        sectionExcerpt.appendChild(highlightedExcerpt(section.excerpt));
        sectionItem.appendChild(sectionExcerpt);
      }
      sections.appendChild(sectionItem);
      if (seen.size === 3) break;
    }
    if (sections.childElementCount) card.appendChild(sections);
    item.appendChild(card);
    return item;
  }

  function resultCountMessage() {
    const noun = matches.length === 1 ? 'result' : 'results';
    const category = selectedFilter === 'all' ? '' : ' in ' + selectedFilter;
    return matches.length + ' ' + noun + category + '. Showing ' + shown + ' of ' + matches.length + '.';
  }

  function showFailure(id) {
    if (!isCurrent(id)) return;
    setBusy(false);
    more.hidden = true;
    retry.hidden = false;
    setStatus('error', 'Search is temporarily unavailable. Please check your connection and try again.');
  }

  async function appendBatch(id, focusNewResult) {
    const end = Math.min(shown + batchSize, matches.length);
    const data = await Promise.all(matches.slice(shown, end).map(function (match) { return match.data(); }));
    if (!isCurrent(id)) return;
    const fragment = document.createDocumentFragment();
    let firstNewLink = null;
    data.forEach(function (result) {
      const item = makeResult(result);
      if (!item) return;
      if (!firstNewLink) firstNewLink = item.querySelector('[data-search-result-link]');
      fragment.appendChild(item);
    });
    results.appendChild(fragment);
    shown = end;
    setBusy(false);
    retry.hidden = true;
    more.hidden = shown >= matches.length;
    setStatus('ready', resultCountMessage());
    if (focusNewResult && firstNewLink) firstNewLink.focus();
  }

  async function search(id, openFirst) {
    if (!isCurrent(id)) return;
    const query = input.value.trim();
    const category = selectedFilter;
    if (!query) {
      setBusy(false);
      setStatus('empty', 'Type a word or phrase. Use "quotes" for an exact phrase.');
      return;
    }
    try {
      const pagefind = await getPagefind();
      if (!isCurrent(id)) return;
      const options = category === 'all' ? {} : { filters: { category: category } };
      const response = await pagefind.search(query, options);
      if (!isCurrent(id)) return;
      matches = response && Array.isArray(response.results) ? response.results : [];
      shown = 0;
      renderedQuery = query;
      renderedFilter = category;
      if (!matches.length) {
        setBusy(false);
        setStatus('empty', 'No results for “' + query + '”' + (category === 'all' ? '' : ' in ' + category) + '. Try another word or category.');
        return;
      }
      await appendBatch(id, false);
      if (isCurrent(id) && openFirst) {
        const first = results.querySelector('[data-search-result-link]');
        if (first) first.click();
      }
    } catch (error) {
      showFailure(id);
    }
  }

  function queueSearch(delay, openFirst) {
    window.clearTimeout(timer);
    const id = ++requestId;
    matches = [];
    shown = 0;
    results.replaceChildren();
    more.hidden = true;
    retry.hidden = true;
    if (!input.value.trim()) {
      setBusy(false);
      setStatus('empty', 'Type a word or phrase. Use "quotes" for an exact phrase.');
      return;
    }
    setBusy(true);
    setStatus('loading', 'Searching…');
    timer = window.setTimeout(function () { search(id, openFirst); }, delay);
  }

  function warmSearch() {
    const id = ++requestId;
    setBusy(true);
    retry.hidden = true;
    setStatus('loading', 'Loading search…');
    getPagefind().then(function () {
      if (!isCurrent(id)) return;
      setBusy(false);
      setStatus('empty', 'Type a word or phrase. Use "quotes" for an exact phrase.');
    }).catch(function () { showFailure(id); });
  }

  function anotherDialogIsOpen() {
    return Array.from(document.querySelectorAll('dialog[open], [role="dialog"][aria-modal="true"]')).some(function (other) {
      return other !== dialog && other.getClientRects().length > 0;
    });
  }

  function openSearch(trigger) {
    if (anotherDialogIsOpen()) return;
    if (!dialog.open) {
      opener = trigger instanceof HTMLElement ? trigger : document.activeElement;
      dialog.showModal();
      document.querySelectorAll('[data-search-open]').forEach(function (button) { button.setAttribute('aria-expanded', 'true'); });
      if (input.value.trim()) queueSearch(0, false);
      else warmSearch();
    }
    input.focus({ preventScroll: true });
    input.select();
  }

  function closeSearch() {
    if (dialog.open) dialog.close();
  }

  document.addEventListener('click', function (event) {
    const trigger = event.target instanceof Element ? event.target.closest('[data-search-open]') : null;
    if (!trigger) return;
    event.preventDefault();
    openSearch(trigger);
  });

  document.addEventListener('keydown', function (event) {
    if (event.altKey || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k' || event.isComposing) return;
    if (anotherDialogIsOpen()) return;
    event.preventDefault();
    openSearch(document.activeElement);
  });

  dialog.querySelector('[data-search-close]').addEventListener('click', closeSearch);
  dialog.addEventListener('cancel', function (event) {
    event.preventDefault();
    event.stopPropagation();
    closeSearch();
  });
  dialog.addEventListener('close', function () {
    if (dialog.open) return;
    window.clearTimeout(timer);
    requestId += 1;
    setBusy(false);
    composing = false;
    document.querySelectorAll('[data-search-open]').forEach(function (button) { button.setAttribute('aria-expanded', 'false'); });
    const target = opener;
    opener = null;
    if (target instanceof HTMLElement && target.isConnected) target.focus({ preventScroll: true });
  });
  dialog.addEventListener('pointerdown', function (event) { backdropPointer = event.target === dialog; });
  dialog.addEventListener('click', function (event) {
    if (backdropPointer && event.target === dialog) closeSearch();
    backdropPointer = false;
  });

  input.addEventListener('compositionstart', function () {
    composing = true;
    requestId += 1;
    window.clearTimeout(timer);
    setBusy(false);
    more.hidden = true;
    retry.hidden = true;
  });
  input.addEventListener('compositionend', function () {
    composing = false;
    suppressEnterUntil = performance.now() + 100;
    queueSearch(200, false);
  });
  input.addEventListener('input', function (event) {
    if (!composing && !event.isComposing) queueSearch(200, false);
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (composing || performance.now() < suppressEnterUntil || !input.value.trim()) return;
    const first = results.querySelector('[data-search-result-link]');
    if (first && !busy && renderedQuery === input.value.trim() && renderedFilter === selectedFilter) first.click();
    else queueSearch(0, true);
  });

  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      if (selectedFilter === button.dataset.searchFilter) return;
      selectedFilter = button.dataset.searchFilter;
      filters.forEach(function (filter) { filter.setAttribute('aria-pressed', String(filter === button)); });
      queueSearch(0, false);
    });
  });

  more.addEventListener('click', function () {
    if (busy || shown >= matches.length) return;
    const id = requestId;
    setBusy(true);
    setStatus('loading', 'Loading more results…');
    appendBatch(id, true).catch(function () { showFailure(id); });
  });
  retry.addEventListener('click', function () {
    pagefindPromise = null;
    if (input.value.trim()) queueSearch(0, false);
    else warmSearch();
  });
  results.addEventListener('click', function (event) {
    const link = event.target instanceof Element ? event.target.closest('[data-search-result-link]') : null;
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) closeSearch();
  });

  dialog.addEventListener('keydown', function (event) {
    if (composing || event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeSearch();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const links = Array.from(results.querySelectorAll('[data-search-result-link]'));
    const active = document.activeElement;
    if (!links.length || (active !== input && !links.includes(active))) return;
    event.preventDefault();
    const index = links.indexOf(active);
    if (index === -1) links[event.key === 'ArrowDown' ? 0 : links.length - 1].focus();
    else if (event.key === 'ArrowUp' && index === 0) input.focus();
    else links[(index + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length].focus();
  });
}());
