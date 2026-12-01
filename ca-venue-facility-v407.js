/* Facility source de-emphasis and shared source index: v4.1.4 */
(function () {
  'use strict';

  const panel = document.getElementById('va-facility-v400');
  if (!panel) return;

  const registry = new Map();
  let sourceList = null;

  const safeUrl = (value) => {
    try {
      const url = new URL(value, location.href);
      return ['http:', 'https:'].includes(url.protocol) ? url : null;
    } catch (_) {
      return null;
    }
  };

  function ensureSourceList() {
    if (sourceList) return sourceList;
    sourceList = document.createElement('details');
    sourceList.className = 'v400-source-index';
    sourceList.id = 'v400-source-index';
    const summary = document.createElement('summary');
    summary.textContent = '参考資料一覧（資料リンクをまとめて表示）';
    const list = document.createElement('ol');
    list.className = 'v400-source-index-list';
    sourceList.append(summary, list);

    const grid = panel.querySelector('.v400-grid');
    if (grid) grid.insertAdjacentElement('afterend', sourceList);
    else panel.append(sourceList);
    return sourceList;
  }

  function registerSource(anchor) {
    const url = safeUrl(anchor.href);
    if (!url) return null;
    const key = url.href;
    if (!registry.has(key)) {
      const index = registry.size + 1;
      const item = {
        index,
        url: key,
        host: url.hostname.replace(/^www\./, ''),
        // The original link text already contains a "資料N ／" prefix.
        // Store only the hostname so the shared list adds the number exactly once.
        label: url.hostname
      };
      registry.set(key, item);

      const list = ensureSourceList().querySelector('ol');
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = `資料${index} ／ ${item.label}`;
      li.append(link);
      list.append(li);
      updateSummary();
    }
    return registry.get(key);
  }

  function updateSummary() {
    const summary = sourceList && sourceList.querySelector('summary');
    if (summary) summary.textContent = `参考資料一覧（${registry.size}件）`;
  }

  function compactGroup(group) {
    if (group.dataset.compacted === 'true') return;
    const anchors = [...group.querySelectorAll('a.v400-source-link, a')];
    if (!anchors.length) return;

    const refs = [];
    for (const anchor of anchors) {
      const item = registerSource(anchor);
      if (item && !refs.includes(item.index)) refs.push(item.index);
    }
    if (!refs.length) return;

    const note = document.createElement('span');
    note.className = 'v400-source-refs';
    note.setAttribute('aria-label', '参照資料 ' + refs.map(n => '資料' + n).join('、'));
    note.textContent = '出典：' + refs.map(n => '資料' + n).join('・');
    group.replaceWith(note);
  }

  function process() {
    panel.querySelectorAll('.v400-sources').forEach(compactGroup);
    // Legacy address-level links are folded into the same index.
    panel.querySelectorAll('#v400-address > a.v400-source-link').forEach(anchor => {
      const item = registerSource(anchor);
      if (!item) return;
      const note = document.createElement('span');
      note.className = 'v400-source-refs';
      note.textContent = '出典：資料' + item.index;
      anchor.replaceWith(note);
    });

    // The older venue-wide references live in the confirmation section.
    const legacy = document.getElementById('va-sources');
    if (legacy) {
      const anchors = [...legacy.querySelectorAll('a.va-source, a')];
      if (anchors.length) {
        const refs = [];
        for (const anchor of anchors) {
          const item = registerSource(anchor);
          if (item && !refs.includes(item.index)) refs.push(item.index);
        }
        if (refs.length) {
          legacy.replaceChildren();
          const note = document.createElement('span');
          note.className = 'v400-source-refs';
          note.textContent = '会場全体の参考資料：' + refs.map(n => '資料' + n).join('・');
          legacy.append(note);
        }
      }
    }

    // The shared source list is already directly above this location.
    // Remove the redundant jump link instead of sending users down and back up.
    const jump = panel.querySelector('a.v400-source-link[href="#v400-source-index"], a.v400-source-link[href="#va-sources"]');
    if (jump) jump.remove();
    const list = panel.querySelector('#v400-source-index');
    if (list && !registry.size) list.remove();
  }

  process();
  const observer = new MutationObserver(() => process());
  observer.observe(document.getElementById('va-page') || document.body, {
    childList: true,
    subtree: true
  });
})();
