(function(){'use strict';
const $=id=>document.getElementById(id),txt=v=>String(v??'').trim();
const reviews={
 listed_waiting_recheck:'記載あり・再照合待ち',uninspected:'未点検',not_checked:'未点検',
 primary_confirmed:'一次資料確認',secondary_confirmed:'二次資料確認',recorded_pending_recheck:'記載あり・再照合待ち',
 provisional:'暫定',conflict:'資料相違',source_discrepancy:'資料相違・要確認',not_found:'資料未発見',not_applicable:'対象外',partial:'一部確認',
 unconfirmed:'未確認',unverified:'未検証',confirmed:'確認済み',secondary:'二次資料',
 'provisional-location':'所在地暫定','multi-municipality':'複数自治体',conflicting:'資料相違',
 secondary_conflict:'二次資料間の相違',secondary_unverified:'二次資料・未検証',complete:'確認完了'
};
const cats={hall:'ホール・会館',arena:'アリーナ・競技場',live_house:'ライブハウス',outdoor:'野外会場',temporary:'仮設会場',complex:'複合施設',other:'その他',unknown:'未分類'};
const states={open:'現存・営業中',closed:'閉館・現存しない',temporary:'仮設会場・常設建物なし',unknown:'状態未確定'};
const types={opening:'開館・開業',construction:'建設・竣工',closure:'閉館・解体',renovation:'改修・休館・再開',renaming:'名称・愛称・命名権',history:'沿革'};
const verEl=$('va-version');if(verEl&&window.MutationObserver){const mo=new MutationObserver(()=>{mo.disconnect();verEl.textContent=verEl.textContent.replace(/^画面 Ver\.[^／]+/,'画面 Ver.4.1');});mo.observe(verEl,{childList:true,subtree:true,characterData:true});}
const el=(t,c,s)=>{let x=document.createElement(t);if(c)x.className=c;if(s!==undefined)x.textContent=s;return x;};
const pair=(h,k,v)=>h.append(el('dt','',k),el('dd','',v));
function addSources(parent,sources){if(!Array.isArray(sources)||!sources.length)return;const wrap=el('div','v400-sources');sources.forEach((raw,i)=>{try{const u=new URL(raw);if(!['http:','https:'].includes(u.protocol))return;const a=el('a','v400-source-link','資料'+(i+1)+' ／ '+u.hostname);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';wrap.append(a);}catch(_){}});if(wrap.childNodes.length)parent.append(wrap);}
function reviewLabel(status){if(!status)return '確認区分未設定';return reviews[status]||'確認区分未登録';}
function addStatus(parent,status){if(!status)return;parent.append(el('span','v400-review',reviewLabel(status)));}
function dateLabel(x){
 const d=txt(x.date);if(!/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(d))return '';
 const precision=txt(x.datePrecision)||(d.length===10?'day':d.length===7?'month':'year');
 const fmt=(v,p)=>{const m=v.match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/);if(!m)return '';return m[1]+'年'+(p==='year'?'':m[2]?Number(m[2])+'月':'')+(p==='day'&&m[3]?Number(m[3])+'日':'');};
 const start=fmt(d,precision);if(!start)return '';
 const end=txt(x.endDate);if(!end||! /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(end))return start;
 const ep=txt(x.endDatePrecision)||(end.length===10?'day':end.length===7?'month':'year');
 const endLabel=fmt(end,ep);return endLabel?start+' ～ '+endLabel:start;
}
function stripDuplicateLeadingDate(value,x){
 const body=String(value??'');if(!body||!x||typeof x!=='object')return body;
 const candidates=[dateLabel(x)];
 const d=txt(x.date);if(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(d)){const m=d.match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/);const precision=txt(x.datePrecision)||(d.length===10?'day':d.length===7?'month':'year');candidates.push(m[1]+'年'+(precision==='year'?'':m[2]?Number(m[2])+'月':'')+(precision==='day'&&m[3]?Number(m[3])+'日':''));}
 const unique=[...new Set(candidates.filter(Boolean))].sort((a,b)=>b.length-a.length);
 for(const candidate of unique){
  const re=new RegExp('^(\\s*(?:【[^】]+】|\\[[^\\]]+\\])\\s*)'+candidate.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*[：:]\\s*');
  const plain=new RegExp('^'+candidate.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*[：:]\\s*');
  if(re.test(body))return body.replace(re,'$1');
  if(plain.test(body))return body.replace(plain,'');
 }
 return body;
}
function list(id,a,empty){let h=$(id);h.replaceChildren();if(!Array.isArray(a)||!a.length){h.append(el('p','v400-empty',empty));return;}
 const items=id==='v400-timeline'?[...a].map((x,i)=>({x,i})).sort((p,q)=>{const pd=txt(p.x&&p.x.date)||'9999-99-99',qd=txt(q.x&&q.x.date)||'9999-99-99';return pd.localeCompare(qd)||p.i-q.i;}).map(v=>v.x):a;
 for(let x of items){let c=el('article','v400-fact');if(id==='v400-timeline'&&x&&typeof x==='object'){const label=dateLabel(x);if(label){const time=el('time','v400-date',label);time.dateTime=txt(x.date);c.append(time);}}const body=typeof x==='string'?x:x.text||'';c.append(el('p','',id==='v400-timeline'?stripDuplicateLeadingDate(body,x):body));if(x.type)c.append(el('span','v400-type',types[x.type]||x.type));addStatus(c,x.verification);addSources(c,x.sources);h.append(c);}}
async function init(){let p=$('va-facility-v400');if(!p)return;let id=new URLSearchParams(location.search).get('venue');if(!id){p.hidden=true;return;}
try{let r=await fetch('ca-venue-master.json',{cache:'no-cache'});if(!r.ok)throw Error('HTTP '+r.status);let m=await r.json(),v=Array.isArray(m.entries)?m.entries.find(x=>x.id===id):null;if(!v)throw Error('会場IDが見つかりません');let f=v.facility;if(!f)throw Error('施設情報データがありません');
$('v400-status').textContent=reviewLabel(f.reviewStatus)||'確認状況未設定';
$('v400-summary').textContent=f.reviewStatus==='uninspected'?'この会場の施設情報はまだ点検していません。既存の備考・出典は従来欄で確認できます。':'施設情報の点検結果を表示しています。各項目の確認区分と出典を確認してください。未確認・暫定・資料相違の項目も残しています。';
let b=$('v400-basic');b.replaceChildren();pair(b,'施設区分',cats[f.category]||'未分類');pair(b,'施設状態',states[f.operatingStatus]||'状態未確定');pair(b,'施設情報の確認状況',reviewLabel(f.reviewStatus)||'未設定');pair(b,'施設区分の確認状況',reviewLabel(f.categoryVerification)||'未設定');pair(b,'施設状態の確認状況',reviewLabel(f.operatingStatusVerification)||'未設定');
let a=$('v400-address');a.replaceChildren();if(f.address){a.append(el('p','',f.address.value||'所在地の記載なし'));if(f.address.label)addStatus(a,f.address.verification),a.append(el('span','v400-review',f.address.label));else addStatus(a,f.address.verification);addSources(a,f.address.sources);}else a.append(el('p','v400-empty',f.reviewStatus==='uninspected'?'未点検':'所在地の記載なし'));
list('v400-timeline',f.timeline,'沿革情報は未登録です。');list('v400-capacity',f.capacity,'客席・収容情報は未登録です。');list('v400-other',f.otherFacts,'その他の施設情報はありません。');$('v400-source-note').textContent=txt(f.sourceNote);
}catch(e){$('v400-status').textContent='読込エラー';$('v400-summary').textContent='施設情報を表示できませんでした：'+e.message;}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
