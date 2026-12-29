// Pencerenin yeri ve boyu. Uc hal: kapali (kenarda ayrac), dar (liste ve bir kagit), genis (butun kagitlar yan yana)
import OBR from '@owlbear-rodeo/sdk';
import { BIZ } from '../cekirdek.js';
import { ekran } from '../zar/arayuz.js';
export const ID = BIZ + '/dm', DAR = 352, AYRAC = [54, 92];
export const SAG = 76; // SAG: Owlbear'in sagdaki alet cubugu acikta kalsin
const K = () => `${BIZ}/dm/${OBR.room.id}`;
export const oku = () => { try { return { hal: 'dar', z: 1, ...JSON.parse(localStorage.getItem(K())) }; } catch { return { hal: 'dar', z: 1 }; } };
export const yaz = o => { const y = { ...oku(), ...o }; try { localStorage.setItem(K(), JSON.stringify(y)); } catch {} return y; };
const sik = (a, v, b) => Math.round(Math.max(a, Math.min(v, b)));
// sag kenar (r) sabit durur, pencere sola dogru buyur
export async function kutu(e = oku()) {
  const [W, H] = await ekran(), r = Math.max(SAG, e.r ?? SAG), w = e.hal === 'kapali' ? AYRAC[0] : e.hal === 'genis' ? Math.min(W - r - 8, 34 + Math.max(2, e.n || 2) * Math.round(318 * e.z)) : Math.round(DAR * Math.max(1, e.z)), y0 = e.y ?? 64, h = e.hal === 'kapali' ? AYRAC[1] : sik(260, H - y0 - 76, 760);
  return [sik(0, W - r - w, W - w), sik(0, y0, H - h), w, h];
}
export async function pencereAc(e) {
  const [x, y, w, h] = await kutu(e);
  await OBR.popover.open({ id: ID, url: `/dnd-sahne-kurucu/dm/ekran.html?v=${SURUM}`, width: w, height: h, anchorReference: 'POSITION', anchorPosition: { left: x, top: y }, anchorOrigin: { horizontal: 'LEFT', vertical: 'TOP' }, transformOrigin: { horizontal: 'LEFT', vertical: 'TOP' }, disableClickAway: true, hidePaper: true, marginThreshold: 0 });
  return [x, y, w, h];
}
