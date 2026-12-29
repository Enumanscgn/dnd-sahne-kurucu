// Token altindaki can cubugu: 20/52. Herkesin kendi ekraninda yerel cizilir, sahneye kaydedilmez. DM her seyi, oyuncu yalniz dolulugu gorur.
import { BIZ, CLASH } from '../cekirdek.js';
export const CUBUK = BIZ + '/cubuk';
const C = k => `${CLASH}/clash_${k}`, sayi = v => Number(v) || 0;
export function cubuk(x, dpi, dm) { // null: bu tokende cubuk yok
  const m = x.metadata || {}, en = sayi(m[C('maxHP')]); if (en <= 0 || !x.image || !['CHARACTER', 'MOUNT'].includes(x.layer) || (!x.visible && !dm)) return null;
  const can = Math.max(0, sayi(m[C('currentHP')])), ek = Math.max(0, sayi(m[C('tempHP')])), k = dpi / x.grid.dpi, sx = Math.abs(x.scale.x) * k, sy = Math.abs(x.scale.y) * k, gen = x.image.width * sx, yuk = x.image.height * sy;
  const acik = dm || m[BIZ + '/tur'] === 'oyuncu' || m[C('isMonster')] === false, w = Math.max(dpi * .8, Math.min(gen, dpi * 4) * .9), h = dpi * (acik ? .24 : .1), ad = x.text?.type === 'PLAIN' ? x.text.plainText : x.text?.richText?.length && x.text.plainText;
  return { w, h, oran: Math.min(1, can / en), yazi: acik ? `${can}${ek ? '+' + ek : ''}/${en}` : '', solgun: !x.visible,
    x: x.position.x + (x.image.width / 2 - x.grid.offset.x) * sx - w / 2, y: x.position.y + (x.image.height - x.grid.offset.y) * sy - h - (ad ? dpi * .16 : 0), yuk };
}
export const imza = c => JSON.stringify([c.w, c.h, c.oran, c.yazi, c.solgun, c.yuk].map(v => typeof v === 'number' ? Math.round(v * 100) : v));
