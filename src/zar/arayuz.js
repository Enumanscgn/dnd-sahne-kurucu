// Panelin ve karakter kagidinin ortak arayuz parcalari
import OBR from '@owlbear-rodeo/sdk';
import { ANAHTAR, KANAL } from './kural.js';
import { oku, yaz } from './depo.js';
export const ONEK = ANAHTAR + '/k/', PENCERE = id => `${ANAHTAR}/kagit/${id}`;
export const el = (t, o = {}, ...c) => { const x = Object.assign(document.createElement(t), o); x.append(...c.filter(y => y != null)); return x; };
export const cizim = (t, o, ...c) => { const x = document.createElementNS('http://www.w3.org/2000/svg', t); for (const [a, b] of Object.entries(o)) x.setAttribute(a, b); x.append(...c); return x; };
export const soyle = (m, t = 'ERROR') => OBR.notification.show(m, t);
export const dene = f => async (...a) => { try { await f(...a); } catch (e) { soyle(e?.message || e?.error?.message || String(e)); } };
// Herkes kendi zarini secer (bu tarayicida kalir), atisi odadaki herkes o zarla gorur
export const ZAR_TIP = { 1: 'Duman Taşı', 2: 'Oyma Kemik', 3: 'Dövme Demir', 5: 'Orman Kalbi', 6: 'Vampir Kanı', 7: 'Gölge Hançeri', 8: 'Gönül Taşı', 9: 'Ejder Nefesi', 4: 'Karanlık Göz' }, ZAR_SIRA = [1, 2, 3, 5, 6, 7, 8, 9, 4], tipim = () => oku('ayar', {}).tip || 1;
export const gonder = r => OBR.broadcast.sendMessage(KANAL, { ...r, tip: tipim() }, { destination: r.gizli ? 'LOCAL' : 'ALL' });
export async function ekran() { try { return [await OBR.viewport.getWidth(), await OBR.viewport.getHeight()]; } catch { return [Math.max(900, outerWidth), Math.max(500, outerHeight - 130)]; } }
// Zar isareti: basinca zar atilan her sayinin yaninda durur, bicimi atilacak zari gosterir
const ISARET = { 4: 'M20 5L37 34H3z', 6: 'M7 7h26v26H7z', 8: 'M20 2l16 18-16 18L4 20z', 10: 'M20 3l17 16-17 18L3 19z', 12: 'M20 3l17 13-6 20H9L3 16z', 20: 'M20 2l16 9v18l-16 9-16-9V11zM20 11l9 15H11z' };
export const zarIs = (y, c = '') => el('em', { className: 'z ' + c }, /^\d+$/.test(y) ? null : cizim('svg', { viewBox: '0 0 40 40', 'aria-hidden': 'true' }, cizim('path', { d: ISARET[/d(\d+)/.exec(y)?.[1]] || ISARET[20] })), y);
// Saldiri satiri: solda isabet zari, sagda ayri dugmeyle hasar zari
export const isabetB = (ad, y, f) => el('button', { className: 'at', title: `${ad}: isabet zarını at`, onclick: f }, el('span', {}, ad), zarIs(y, 'zk'));
export const hasarB = (ad, y, f, c = 'hasar') => el('button', { className: 'hs ' + c, title: `${ad}: ${c ? 'hasar ' : ''}zarını at`, onclick: f }, zarIs(y, 'zk'));
export const kurtS = (ad, y) => el('div', { className: 'at', title: 'Zarı hedef atar, bu sayıyı geçmeye çalışır' }, el('span', {}, ad), el('em', { className: 'sabit' }, y));
export const dcS = n => el('em', { className: 'sabit', title: 'Büyünden kurtulmak isteyenin geçmesi gereken sayı' }, 'DC ' + n);
export const sutun = () => el('span', { className: 'sutun', ariaHidden: 'true' }, el('span', {}, 'isabet'), el('span', {}, 'hasar'));
// Karakter kagidi: tek Owlbear penceresi, iki hal. Kucuk defter yanda durur (kx, ky), kitap istenince acilir (x, y, w, h). Hepsi hatirlanir.
// Defter sol altta, Players listesinin altinda belirir. Kitap solda acilir, sagda kalan bosluga zar duser. Ayni ad ile yeniden acmak pencereyi tasir ve boyutlandirir, icerik yenilenmez.
export const kutu = e => e.kucuk ? [e.kx, e.ky, e.kw, e.kh] : [e.x, e.y, e.w, e.h];
export async function pencereAc(id, y = {}) {
  const [W, H] = await ekran(), n = oku('acik', []).filter(x => x !== id).length, sik = (a, v, b) => Math.round(Math.max(a, Math.min(v, b))), e = { kucuk: true, z: 1, kz: .95, kx: 8 + n * 292, ky: H - 372, kw: 290, kh: 307, w: Math.min(1056, W - 40), h: Math.min(620, H - 70), ...oku('kitap/' + id, {}), ...y };
  e.w = sik(300, e.w, W - 8); e.h = sik(240, e.h, H - 8); e.x = sik(4, e.x ?? 8, W - e.w - 4); e.y = sik(4, e.y ?? (H - e.h) / 2, H - e.h - 4); e.kx = sik(0, e.kx, W - e.kw); e.ky = sik(0, e.ky, H - e.kh); yaz('kitap/' + id, e); const [x, u, w, h] = kutu(e);
  await OBR.popover.open({ id: PENCERE(id), url: `/dnd-sahne-kurucu/zar/pencere.html?v=${SURUM}&k=${id}`, width: w, height: h, anchorReference: 'POSITION', anchorPosition: { left: x, top: u }, anchorOrigin: { horizontal: 'LEFT', vertical: 'TOP' }, transformOrigin: { horizontal: 'LEFT', vertical: 'TOP' }, disableClickAway: true, hidePaper: true, marginThreshold: 0 }); return e;
}
// Acik defterler hatirlanir, odaya girince kendiliginden yanda belirir
export const acikYaz = (id, v) => yaz('acik', [...oku('acik', []).filter(x => x !== id), ...(v ? [id] : [])]);
