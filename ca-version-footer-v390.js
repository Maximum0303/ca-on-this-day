/* 今日はC&Aの何の日？ — 共通フッター版数管理 Ver.3.9.0
 * 画面版はこのファイルだけで管理し、公演データ・会場マスターの版は
 * それぞれのJSON本体から取得する。データ自体は変更しない。
 */
(() => {
  'use strict';

  const SCREEN_VERSION = '3.9.0';
  const EVENT_DATA_URL = 'data/events.json';
  const VENUE_MASTER_URL = 'ca-venue-master.json';

  const cleanVersion = value => {
    const v = String(value ?? '未設定').trim().replace(/^Ver\.?\s*/i, '');
    return v || '未設定';
  };
  const getJson = async path => {
    const response = await fetch(path, {cache: 'no-cache'});
    if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
    return response.json();
  };
  const setText = (node, value) => {
    if (node && node.textContent !== value) node.textContent = value;
  };

  async function boot() {
    const mainNode = document.getElementById('ca-footer-version');
    const mainMeta = document.getElementById('ca-footer-data');
    const mapNode = document.getElementById('lm-version');
    const venueNode = document.getElementById('va-version');
    if (!mainNode && !mapNode && !venueNode) return;

    const needsVenueMaster = Boolean(mainNode || mapNode || venueNode);
    const eventPromise = getJson(EVENT_DATA_URL).catch(() => null);
    const masterPromise = needsVenueMaster
      ? getJson(VENUE_MASTER_URL).catch(() => null)
      : Promise.resolve(null);
    const [events, master] = await Promise.all([eventPromise, masterPromise]);

    const eventVersion = events
      ? cleanVersion(events.siteVersion || events.version)
      : '読込失敗';
    const masterVersion = master
      ? cleanVersion(master.version)
      : '読込失敗';

    if (mainNode) {
      setText(mainNode, `画面 Ver.${SCREEN_VERSION} ／ 公演データ Ver.${eventVersion} ／ 会場マスター Ver.${masterVersion}`);
      const count = Array.isArray(events?.events)
        ? `${events.events.length.toLocaleString('ja-JP')}件`
        : '未読込';
      setText(mainMeta, `登録データ ${count} ／ データ更新日 ${events?.lastUpdated || '未設定'}`);
    }

    const common = `画面 Ver.${SCREEN_VERSION} ／ 公演データ Ver.${eventVersion}`;
    if (mapNode) setText(mapNode, `${common} ／ 会場マスター Ver.${masterVersion}`);
    if (venueNode) setText(venueNode, `${common} ／ 会場マスター Ver.${masterVersion}`);

    // ページ固有スクリプトが後から旧表記を書き込んだ場合も共通書式に戻す。
    const watch = (node, expected) => {
      if (!node) return;
      const observer = new MutationObserver(() => setText(node, expected()));
      observer.observe(node, {childList: true, subtree: true, characterData: true});
    };
    if (mainNode) watch(mainNode, () => `画面 Ver.${SCREEN_VERSION} ／ 公演データ Ver.${eventVersion} ／ 会場マスター Ver.${masterVersion}`);
    if (mapNode) watch(mapNode, () => `${common} ／ 会場マスター Ver.${masterVersion}`);
    if (venueNode) watch(venueNode, () => `${common} ／ 会場マスター Ver.${masterVersion}`);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, {once: true});
  } else {
    boot();
  }
})();
