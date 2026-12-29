// Panelin ve karakter kagidinin ortak arayuz parcalari
import OBR from '@owlbear-rodeo/sdk';
import { ANAHTAR, KANAL } from './kural.js';
import { oku, yaz } from './depo.js';
export const ONEK = ANAHTAR + '/k/', PENCERE = id => `${ANAHTAR}/kagit/${id}`;
export const el = (t, o = {}, ...c) => { const x = Object.assign(document.createElement(t), o); x.append(...c.filter(y => y != null)); return x; };
export const cizim = (t, o, ...c) => { const x = document.createElementNS('http://www.w3.org/2000/svg', t); for (const [a, b] of Object.entries(o)) x.setAttribute(a, b); x.append(...c); return x; };
export const soyle = (m, t = 'ERROR') => OBR.notification.show(m, t);
export const dene = f => async (...a) => { try { await f(...a); } catch (e) { soyle(e?.message || e?.error?.message || String(e)); } };
export const gonder = r => OBR.broadcast.sendMessage(KANAL, r, { destination: r.gizli ? 'LOCAL' : 'ALL' });
export async function ekran() { try { return [await OBR.viewport.getWidth(), await OBR.viewport.getHeight()]; } catch { return [Math.max(900, outerWidth), Math.max(500, outerHeight - 130)]; } }
// Karakter kagidi: Owlbear penceresi. Yeri, boyu ve yakinligi hatirlanir. Ayni ad ile yeniden acmak pencereyi tasir.
export async function pencereAc(id, y = {}) {
  const [W, H] = await ekran(), e = { w: Math.min(860, W - 430), h: Math.min(720, H - 90), x: 400, y: 60, z: 1, ...oku('pencere/' + id, {}), ...y };
  if (e.w < 420) e.w = Math.min(480, W - 20); e.w = Math.min(Math.max(280, e.w), W - 8); e.h = Math.min(Math.max(220, e.h), H - 8); e.x = Math.max(4, Math.min(e.x, W - (e.kucuk ? 280 : e.w) - 4)); e.y = Math.max(4, Math.min(e.y, H - (e.kucuk ? 48 : e.h) - 4)); yaz('pencere/' + id, e);
  await OBR.popover.open({ id: PENCERE(id), url: `/dnd-sahne-kurucu/zar/pencere.html?v=${SURUM}&k=${id}`, width: e.kucuk ? 280 : e.w, height: e.kucuk ? 48 : e.h, anchorReference: 'POSITION', anchorPosition: { left: Math.round(e.x), top: Math.round(e.y) }, anchorOrigin: { horizontal: 'LEFT', vertical: 'TOP' }, transformOrigin: { horizontal: 'LEFT', vertical: 'TOP' }, disableClickAway: true, hidePaper: true, marginThreshold: 0 }); return e;
}
