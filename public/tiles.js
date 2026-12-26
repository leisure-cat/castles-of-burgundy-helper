// Tile reference page: filter by edition, kind and number/keyword.
import {TILES, KINDS} from './tiles-data.js';
import {picture, parts, names} from './pieces.js';
import {esc} from './dom.js';
const $ = s => document.querySelector(s);
const params = new URLSearchParams(location.search), r = params.get('r');
if (/^[A-Z0-9]{4}$/.test(r || '')) $('.back-nav').href = '/?r=' + r;
const BOOK = {se: '典藏版', r19: '2019 版', r11: '2011 版'};
const images = {市场: 'market', 木工坊: 'carpenter', 教堂: 'church', 仓库: 'warehouse', 宿舍: 'boarding', 银行: 'bank', 市政厅: 'townhall', 瞭望塔: 'watchtower', 吊车: 'crane', 鹅: 'geese', 白色城堡: 'white', 旅店: 'inn'};
// The eight building bonuses share a rule, but each has a different face.
const buildings = {17: '瞭望塔', 22: '银行'};
const entries = TILES.flatMap(t => t.no === '16–23' ? Array.from({length: 8}, (_, i) => ({...t, no: String(16 + i), building: buildings[16 + i]})) : t);
const f = {ed: ['se', 'r19', 'r11'].includes(params.get('ed')) ? params.get('ed') : 'se', kind: ''};
function render() {
  for (const b of document.querySelectorAll('#ed button')) b.setAttribute('aria-pressed', b.dataset.ed === f.ed);
  for (const b of document.querySelectorAll('#kind button')) b.setAttribute('aria-pressed', b.dataset.kind === f.kind);
  const q = $('#q').value.trim().replace(/号$/, '');
  const rows = entries.filter(t => t.eds.includes(f.ed) && (!f.kind || t.kind === f.kind)).filter(t => {
    if (!q) return true;
    if (/^\d+$/.test(q)) return t.no === q;
    return (KINDS[t.kind] + t.no + (t.building || '') + (t.text || '') + (t.diff?.[f.ed] || '')).includes(q);
  });
  const extras = parts[f.ed].split(' ').filter(id => (!f.kind || f.kind === 'part') && (!q || !/^\d+$/.test(q) && names[id].includes(q)));
  const preview = !f.kind && !q;
  $('#count').textContent = preview ? `${BOOK[f.ed]} · ${rows.length} 种板块` : `${BOOK[f.ed]} · ${rows.length + extras.length} 项`;
  $('#all-parts').hidden = !preview;
  $('#all-parts').textContent = `全部配件（${extras.length}）›`;
  const visible = preview ? extras.slice(0, 3) : extras;
  const gallery = visible.length ? `<div class="parts${preview ? ' preview' : ''}">${visible.map(id => picture(f.ed, id)).join('')}</div>` : '';
  const list = rows.map(t => {
    const id = images[t.no] || t.kind + t.no;
    const name = images[t.no] ? t.no : KINDS[t.kind] + ' ' + t.no + ' 号';
    return `<article class="tile-row">${picture(f.ed, id, name)}<div><h3>${esc(name)}${t.building ? ' · ' + t.building : ''}${t.end ? '<span class="chip">终局计分</span>' : ''}</h3>
     ${t.text ? `<p>${esc(t.text)}</p>` : ''}${t.diff?.[f.ed] ? `<p class="diff"><b>${BOOK[f.ed]}：</b>${esc(t.diff[f.ed])}</p>` : ''}
     <p class="src">${BOOK[f.ed]}规则书 ${esc(t.src[f.ed])}</p></div></article>`;
  }).join('');
  $('#list').innerHTML = (gallery + list) || '<p class="empty">本版没有匹配项，试试其他分类或编号。</p>';
}
$('#ed').onclick = e => { const b = e.target.closest('button'); if (b) { f.ed = b.dataset.ed; render(); } };
$('#kind').onclick = e => { const b = e.target.closest('button'); if (b) { f.kind = b.dataset.kind; render(); } };
$('#all-parts').onclick = () => $('#kind [data-kind="part"]').click();
$('#q').addEventListener('input', render);
render();
