/* 今日はC&Aの何の日？｜実施確認の管理台帳（公演データとは独立）
 * broadcast_schedule は放送日程の確認を示し、実際の放送実施の確定ではない。
 * closed_unverified は確認作業の終了区分であり、開催実績の確定ではない。
 * 公演ID、元の登録状態、出典、備考、データバージョンは変更しない。
 * 次回の点検で裏付けが見つかった場合は、公演データの状態と本台帳を別々に見直す。
 */
window.CA_REVIEW_FOLLOWUP = Object.freeze({
  schemaVersion: 1,
  lastReviewed: '2026-11-30',
  entries: Object.freeze({
    'media-2026-20261129-shinsengumi-part1-jidaigeki': Object.freeze({
      disposition: 'broadcast_schedule',
      reviewedAt: '2026-11-30',
      reason: '時代劇専門チャンネル公式の作品・放送スケジュールおよびスカパー！公式番組表で2026年11月29日の放送日程を確認。実際の放送実施は未確認。'
    }),
    'media-2026-20261129-shinsengumi-part2-jidaigeki': Object.freeze({
      disposition: 'broadcast_schedule',
      reviewedAt: '2026-11-30',
      reason: '時代劇専門チャンネル公式の作品・放送スケジュールおよびスカパー！公式番組表で2026年11月29日の放送日程を確認。実際の放送実施は未確認。'
    }),
    'v16-0135': Object.freeze({
      disposition: 'closed_unverified',
      reviewedAt: '2026-11-20',
      reason: 'オンラインファンミーティングは開催後の公式実施報告が通常発表されないため、開催告知の確認をもって定例の追跡を終了する。実施の確定は行わない。'
    }),
    'v16-0136': Object.freeze({
      disposition: 'closed_unverified',
      reviewedAt: '2026-11-20',
      reason: 'オンラインファンミーティングは開催後の公式実施報告が通常発表されないため、開催告知の確認をもって定例の追跡を終了する。実施の確定は行わない。'
    })
  })
});
