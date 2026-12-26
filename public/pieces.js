// Component pictures for the reference and the room checklists. Sources in docs/素材来源.md.
import {boardN, mode} from './logic.js';
import {BOOKS} from './steps.js';
import {esc} from './dom.js';

const SE_ART = new Set('worker silver goods duchy board player black castle mine ship livestock market carpenter church warehouse boarding bank townhall watchtower order dice vpmarker vptile bonus'.split(' '));
const RED_ART = new Set('castle mine ship livestock market carpenter church warehouse boarding bank townhall watchtower'.split(' '));
const WIKI = 'https://commons.wikimedia.org/wiki/File:';
const BY = 'https://creativecommons.org/licenses/by/2.0/';
const CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/';
const yoppy = 'https://www.flickr.com/photos/44124362019@N01/';
const schezar = 'https://www.flickr.com/photos/7746837@N03/';
// Each group is a single original photograph of the 2011 printing.
const photos = [
  ['duchy dice castle mine ship livestock church boarding mon1', 'Mshuang2 · Castles of Burgundy (Board Game)', WIKI + 'Castles_of_Burgundy_(Board_Game).jpg', CC0],
  ['worker vptile warehouse carpenter townhall watchtower mon3 mon4 mon9 mon10 mon13', 'Schezar · Castles of Burgundy', schezar + '8402494999', BY],
  ['board', 'Schezar · Castles of Burgundy', schezar + '8403585310', BY],
  ['bank mon15', 'yoppy · The Castles of Burgundy', yoppy + '7630824652', BY],
  ['silver goods bonus', 'yoppy · The Castles of Burgundy', yoppy + '7630822556', BY],
  ['market vpmarker mon5 mon18', 'yoppy · Castle of Burgundy (2)', yoppy + '20235652479', BY],
  ['order', 'yoppy · Castle of Burgundy (1)', yoppy + '20413659892', BY]
];
const photoFor = id => photos.find(([ids]) => ids.split(' ').includes(id));

// Images shared by all editions are separately sourced for each printing.
export const names = {
  worker: '工人', silver: '银币', goods: '货物正面', dice: '玩家骰子', whiteDie: '白色骰子', order: '回合顺位标记',
  vpmarker: '计分标记', vptile: '100/200 分板块', bonus: '奖励板块', castle: '城堡', ship: '船只', mine: '银矿',
  livestock: '牲畜', board: '主版图示例', duchy: '公国版图示例', player: '玩家版图', bags: '六角片布袋',
  help: '帮助表', tiles2: '4 个额外六角片', whiteTiles: '白色城堡扩展', shields: '盾徽正面', routes: '商路',
  border: '边境哨所奖励板块', depot: '葡萄园补给区', vine: '葡萄园与双生六角片', vineStore: '葡萄园商店示例', vineBag: '葡萄园布袋', vinebonus: '葡萄藤奖励板块',
  bot: '自动机版图与郡县卡', black: '中央黑色补给区示例', inn: '旅店', mon27: '回合顺位轨', mon28: '工人修道院',
  white: '白色城堡', crane: '吊车', geese: '鹅', shield1: '盾徽 1 号', shield14: '盾徽 14 号', shield15: '盾徽 15 号'
};
const common = 'worker goods dice whiteDie vptile bonus castle ship mine livestock board';
export const parts = {
  se: 'worker silver goods bags duchy depot vine dice whiteDie order vpmarker vptile bonus castle ship mine livestock board player help tiles2 whiteTiles shields routes border vinebonus bot vineStore vineBag',
  r19: common + ' routes',
  r11: 'worker silver goods order vpmarker duchy dice whiteDie vptile bonus castle ship mine livestock board'
};
const shared = {
  board: 'board', supply: 'worker whiteDie', hex: 'castle ship mine livestock', goods: 'goods', bonus: 'bonus', inns: 'inn',
  castle: 'castle', mygoods: 'goods', workers: 'worker', kit: 'dice vptile', white: 'whiteDie', routes: 'routes',
  inn: 'inn', late: 'shield14 shield15', mines: 'mine'
};
const steps = {
  r11: {...shared, supply: 'silver worker whiteDie', silver: 'silver', order: 'order', kit: 'dice vpmarker vptile', mines: 'mine silver'},
  r19: {...shared, tiles2: 'mon27 mon28 crane geese', whiteTiles: 'white', shields: 'shield1'},
  se: {...shared, supply: 'silver worker whiteDie', hex: 'bags castle ship mine', tiles2: 'tiles2', whiteTiles: 'whiteTiles',
    shields: 'shields', borderBonus: 'border', vineShop: 'depot vine vineBag', vineLimit: 'vinebonus', duchy: 'player', silver: 'silver',
    order: 'order', target: 'vpmarker order', kit: 'dice vpmarker vptile help', vineBoard: 'vine vinebonus', botBoard: 'bot',
    botCards: 'bot', botStart: 'castle goods silver', black: 'black', vine: 'depot vine', tribute: 'silver',
    mines: 'mine silver', botMines: 'mine silver'}
};
export function stepPictures({book, id}, config) {
  const key = id.replace(/^[se]-/, '');
  // The available board pictures only show the 3–4 player SE side and the 4 player red side.
  if ((key === 'board' || key === 'black') && (book === 'se' && boardN(config) === 2 || book === 'r19' && boardN(config) !== 4)) return '';
  if (key === 'duchy' && mode(config) !== 'multi') return '';
  const ids = steps[book][key];
  if (!ids) return '';
  const note = id === 'goods' ? '图示正面用于辨认，洗匀时背面朝上。'
    : ['tiles2', 'whiteTiles', 'shields'].includes(key) || key === 'hex' && book !== 'se' ? '图示正面用于辨认，按上文摆放。' : '';
  return `<div class="step-pics">${ids.split(' ').map(id => picture(book, id)).join('')}${note ? `<small>${note}</small>` : ''}</div>`;
}

export function picture(ed, id, name = names[id]) {
  if (id === 'board' && ed !== 'r11') name = ed === 'se' ? '主版图 3–4 人面' : '主版图 4 人面';
  if (ed === 'r11' && ['mon21', 'mon22'].includes(id)) return '<span class="missing">暂无原图</span>';
  if (ed === 'r11' && id === 'vptile') name += '（200 面）';
  const photo = ed === 'r11' && photoFor(id);
  const sheet = ed === 'r19' && (RED_ART.has(id) || /^mon\d+$/.test(id) && Number(id.slice(3)) <= 26);
  const src = photo ? `pieces/${ed}/photo-${id}` : ed === 'se' && SE_ART.has(id) ? 'teach/' + id : `pieces/${ed}/${id}`;
  const type = photo ? '实拍' : sheet ? '板块图' : '规则书';
  return `<button type="button" class="piece" data-piece="${id}" data-edition="${ed}" data-source="${type}" aria-label="放大${esc(name)}·${type}"><img src="/img/${src}.webp" loading="lazy" alt="${esc(name)}"><span>${esc(name)}</span></button>`;
}

document.addEventListener('click', e => {
  const button = e.target.closest('.piece');
  if (!button) return;
  const img = button.querySelector('img'), ed = button.dataset.edition;
  const {piece, source} = button.dataset;
  const book = BOOKS[ed];
  const [, credit, url, license] = source === '实拍' ? photoFor(piece)
    : source === '板块图' ? [null, 'TheWallflower00 · Tiles2019', WIKI + 'Tiles2019.webp', CC0]
    : [null, '英文规则书 · Ravensburger' + (ed === 'se' ? ' / Awaken Realms' : ''), book.url];
  const detail = source === '实拍' && !['duchy', 'dice', 'castle', 'mine', 'ship', 'livestock', 'silver', 'vpmarker', 'order'].includes(piece);
  const dialog = document.createElement('dialog');
  dialog.className = 'piece-view';
  dialog.setAttribute('aria-label', img.alt);
  dialog.innerHTML = `<form method="dialog"><h2>${esc(img.alt)}</h2><button aria-label="关闭">×</button></form>
    <img src="${esc(img.src)}" alt="${esc(img.alt)}"><p>${BOOKS[ed].name} · <a href="${url}" target="_blank" rel="noopener">${credit}</a></p>
    ${license ? `<p>${source === '实拍' ? '摄影' : '图集'}局部裁切 · <a href="${license}" target="_blank" rel="noopener">${license === BY ? 'CC BY 2.0' : 'CC0 1.0'}</a><br>许可仅及作者贡献，游戏美术归原权利方。</p>` : ''}
    ${detail ? `<img class="detail" src="/img/pieces/r11/${piece}.webp" alt="${esc(img.alt)}规则书细节"><p><a href="${BOOKS[ed].url}" target="_blank" rel="noopener">${BOOKS[ed].name}英文规则书 · Ravensburger</a></p>` : ''}`;
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove());
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.showModal();
});
