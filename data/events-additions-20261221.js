(function(){
  'use strict';
  var data = window.CA_EVENT_DATA;
  if (!data || !Array.isArray(data.events)) return;
  var additions = [
  {
    "id": "chage-2027-otoichiotoza-20270306",
    "date": "2027-03-06",
    "artist": "Chage",
    "category": "live",
    "title": "音市音座2027（吉田山田柴田として出演）",
    "status": "scheduled",
    "verification": "primary",
    "country": "日本",
    "prefecture": "愛知県",
    "venue": "クロコくんホール（日本ガイシホール）",
    "startTime": "14:00",
    "note": "Chageは「吉田山田柴田」（Chage×吉田山田）名義で出演。開場12:30／開演14:00。2026年12月21日発表。開催前の出演予定。",
    "sources": [
      {
        "label": "Chage公式：音市音座2027出演告知",
        "url": "https://chage.jp/information/live/detail-906.php"
      }
    ],
    "description": "2027年3月6日、愛知・クロコくんホール（日本ガイシホール）で開催される「音市音座2027」に、Chageが「吉田山田柴田」（Chage×吉田山田）として出演する予定。"
  },
  {
    "id": "media-aska-fmniigata-jins-20261226",
    "date": "2026-12-26",
    "artist": "ASKA",
    "category": "media",
    "title": "FM-NIIGATA「JIN’S Morning Radio Show」コメント出演",
    "status": "scheduled",
    "verification": "primary",
    "broadcastStation": "FM-NIIGATA",
    "startTime": "08:00",
    "endTime": "08:55",
    "note": "ASKAのコメントO.A.。番組放送時間は08:00～08:55。2026年12月21日付のFellows公式告知。放送実施は未確認。",
    "sources": [
      {
        "label": "ASKA公式Fellows：出演告知",
        "url": "https://www.fellows.tokyo/news/detail/825"
      }
    ],
    "description": "2026年12月26日、FM-NIIGATA「JIN’S Morning Radio Show」（08:00～08:55）でASKAのコメントがオンエアされる予定。"
  },
  {
    "id": "media-aska-kishidanbanpaku-rerun-20261226",
    "date": "2026-12-26",
    "artist": "ASKA",
    "category": "media",
    "title": "WOWOWプラス「氣志團万博2025 ～関東爆音パビリオン～ 初日 前編」再放送",
    "status": "scheduled",
    "verification": "primary",
    "broadcastStation": "WOWOWプラス",
    "startTime": "12:00",
    "endTime": "15:00",
    "note": "2025年11月15日収録の初日公演映像。番組名・出演者欄にASKAを明記。2026年1月17日の既存放送記録とは別の再放送日。放送実施は未確認。",
    "sources": [
      {
        "label": "スカパー！公式番組情報（WOWOWプラス）",
        "url": "https://www.skyperfectv.co.jp/program/detail/?uid=c32239875"
      }
    ],
    "description": "2026年12月26日12:00～15:00、WOWOWプラスで「氣志團万博2025 ～関東爆音パビリオン～ 初日 前編」が再放送される予定。ASKAの出演映像を含む。"
  },
  {
    "id": "media-aska-kishidanbanpaku-after-special-20261227",
    "date": "2026-12-27",
    "artist": "ASKA",
    "category": "media",
    "title": "WOWOWプラス「氣志團万博2025 ～関東爆音パビリオン～ 事後スペシャル番組」放送",
    "status": "scheduled",
    "verification": "primary",
    "broadcastStation": "WOWOWプラス",
    "startTime": "00:00",
    "endTime": "01:00",
    "note": "氣志團万博2025の舞台裏・出演者交流を扱う1時間番組。公式番組情報ではASKAは初日出演者として記載。番組内でのASKA個別の登場・映像内容は未確認。収録日：2025年11月15日・16日。放送実施は未確認。",
    "sources": [
      {
        "label": "スカパー！公式番組情報（WOWOWプラス）",
        "url": "https://www.skyperfectv.co.jp/program/detail/?uid=i36434757"
      }
    ],
    "description": "2026年12月27日00:00～01:00、WOWOWプラスで「氣志團万博2025 ～関東爆音パビリオン～ 事後スペシャル番組」が放送される予定。ASKAは公式番組情報で初日出演者として紹介されているが、番組内での個別登場は未確認。"
  },
  {
    "id": "media-aska-kishidanbanpaku-rerun-20270114",
    "date": "2027-01-14",
    "artist": "ASKA",
    "category": "media",
    "title": "WOWOWライブ「氣志團万博2025 ～関東爆音パビリオン～ 初日 前編」再放送",
    "status": "scheduled",
    "verification": "primary",
    "broadcastStation": "WOWOWライブ",
    "startTime": "04:45",
    "endTime": "07:50",
    "note": "番組表の曜日表記は木曜日。2025年11月15日収録の初日公演映像。ASKAの出演・演奏曲は公式番組情報に記載。2026年12月26日の放送とは別の再放送日。放送実施は未確認。",
    "sources": [
      {
        "label": "スカパー！公式番組情報（WOWOWライブ）",
        "url": "https://www.skyperfectv.co.jp/program/detail/?uid=i36695591"
      }
    ],
    "description": "2027年1月14日04:45～07:50、WOWOWライブで「氣志團万博2025 ～関東爆音パビリオン～ 初日 前編」が再放送される予定。ASKAの出演映像を含む。"
  },
  {
    "id": "media-tieup-oguricap-rerun-20261222",
    "date": "2026-12-22",
    "artist": "CHAGE and ASKA",
    "category": "media",
    "title": "ホームドラマチャンネル『拝啓オグリキャップ様』再放送（主題歌「砂時計のくびれた場所」）",
    "status": "scheduled",
    "verification": "primary",
    "broadcastStation": "ホームドラマチャンネル",
    "startTime": "21:00",
    "endTime": "23:00",
    "note": "1991年制作のTBS系「月曜ドラマスペシャル」作品。主題歌はCHAGE and ASKA「砂時計のくびれた場所」。1991年9月30日の初回放送記録とは別に、2026年12月22日の再放送を記録。放送実施は未確認。",
    "sources": [
      {
        "label": "スカパー！公式番組情報（ホームドラマチャンネル）",
        "url": "https://www.skyperfectv.co.jp/program/detail/?uid=c32221735"
      }
    ],
    "description": "2026年12月22日21:00～23:00、ホームドラマチャンネルで1991年制作のドラマ『拝啓オグリキャップ様』が再放送される予定。主題歌はCHAGE and ASKA「砂時計のくびれた場所」。"
  }
];
  var ids = new Set(data.events.map(function(e){ return e.id; }));
  additions.forEach(function(e){
    if (!ids.has(e.id)) {
      data.events.push(e);
      ids.add(e.id);
    }
  });
  data.lastUpdated = '2026-12-21';
  data.siteVersion = '2.9.31';
})();
