/* 今日はC&Aの何の日？ — 更新確認通知 Ver.1.0.0
 * UPDATE_ID を新しい公開更新ごとに変更する。
 * 初回表示から3分で自動消去。クリックでも即時消去。
 * 表示期限と消去状態はブラウザーごとに保存し、再読込・ページ移動後も維持する。
 */
(() => {
  'use strict';

  const UPDATE_ID = '2026-12-01-01';
  const STORAGE_KEY = 'ca-site-update-notice-v1';
  const DISPLAY_MS = 3 * 60 * 1000;
  const EXPLANATION = 'サイト管理者向けの更新確認表示です。一般の閲覧者は操作不要です。';

  function readState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function writeState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ストレージが使えない環境では、このページ内だけで動作する。
    }
  }

  function start() {
    let state = readState();
    const now = Date.now();

    if (!state || state.updateId !== UPDATE_ID) {
      state = { updateId: UPDATE_ID, expiresAt: now + DISPLAY_MS, dismissed: false };
      writeState(state);
    }

    if (state.dismissed || !Number.isFinite(state.expiresAt) || now >= state.expiresAt) return;

    const badge = document.createElement('button');
    badge.type = 'button';
    badge.id = 'ca-update-notice';
    badge.className = 'ca-update-notice';
    badge.textContent = '更新あり';
    badge.title = EXPLANATION + ' クリックするとこの通知を閉じます。';
    badge.setAttribute('aria-label', EXPLANATION + ' クリックするとこの通知を閉じます。');
    badge.setAttribute('aria-live', 'polite');

    badge.addEventListener('click', () => {
      const current = readState();
      if (current && current.updateId === UPDATE_ID) {
        current.dismissed = true;
        writeState(current);
      }
      badge.remove();
    }, { once: true });

    document.body.appendChild(badge);
    window.setTimeout(() => badge.remove(), Math.max(0, state.expiresAt - now));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
