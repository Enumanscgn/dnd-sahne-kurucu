// Oyuncu karakterleri: Zar Paneli'ndeki kagit ile haritadaki token arasindaki bag. En cok can ve AC kagittan gelir, su anki can tokende durur.
import { BIZ, CLASH, sade, canOku, canVer } from '../cekirdek.js';
export const KAR = BIZ + '/karakter', SON = BIZ + '/kagitCan'; // SON: kagittan en son yazilan [can, AC]
const C = k => `${CLASH}/clash_${k}`, adlar = x => [x.metadata?.[C('unitName')], x.text?.plainText, x.name].filter(Boolean).map(sade), ilk = s => sade(s || '').split(' ')[0], sayi = v => parseInt(/\d+/.exec(v ?? '')?.[0], 10) || 0;
export const oyuncuOlur = (x, canavar) => { const m = x.metadata || {}, tur = m[BIZ + '/tur']; return x.layer === 'CHARACTER' && !canavar.has(x.id) && (!!m[KAR] || (tur !== 'dusman' && tur !== 'dost' && m[C('isMonster')] !== true)); };
// K: [{id, ad, kag, d}]. d: kagit ayrintisi ya da null. canavar: canavar sayilan token id'leri -> {bag: Map(token id -> karakter), bos: tokeni olmayan karakterler, T: oyuncu olabilecek tokenler}
export function esle(items, K, canavar) {
  const T = items.filter(x => oyuncuOlur(x, canavar)), bag = new Map(), var_ = new Set();
  for (const x of T) { const k = K.find(k => k.id === x.metadata?.[KAR]); if (k) { bag.set(x.id, k); var_.add(k.id); } }
  const dene = uyar => { for (const k of K) { if (var_.has(k.id)) continue; const L = T.filter(x => !bag.has(x.id) && uyar(x, k)); if (L.length !== 1 || K.some(b => b !== k && !var_.has(b.id) && uyar(L[0], b))) continue; bag.set(L[0].id, k); var_.add(k.id); } };
  dene((x, k) => adlar(x).some(a => a === sade(k.ad) || (k.kag && a === sade(k.kag)))); // birebir ad
  dene((x, k) => [k.ad, k.kag].some(a => ilk(a).length > 2 && adlar(x).some(b => b.split(' ')[0] === ilk(a)))); // "Borin" ile "Borin Demirel"
  return { bag, T, bos: K.filter(k => !var_.has(k.id)) };
}
// Token verisini kagida uydurur, degistiyse true. DM'in elle degistirdigi en cok cana, kagit degismedikce dokunmaz
export function esitle(m, id, k) {
  const max = sayi(k.d?.can), ac = sayi(k.d?.ac), once = JSON.stringify([m[KAR], m[BIZ + '/tur'], m[C('isMonster')], m[SON]]), son = m[SON] || [0, 0]; m[KAR] = k.id; m[BIZ + '/tur'] = 'oyuncu';
  const c = canOku(m); if (max && !c) canVer(m, id, k.ad, max); if (canOku(m)) m[C('isMonster')] = false;
  if (max && c && son[0] !== max) { m[C('maxHP')] = max; m[C('currentHP')] = c.can <= 0 ? 0 : Math.max(1, Math.min(max, c.can + (max - c.max))); } // seviye atlayinca aradaki fark kadar can gelir
  if (ac && canOku(m) && son[1] !== ac) m[C('armorClass')] = ac;
  if (max) m[SON] = [max, ac]; return JSON.stringify([m[KAR], m[BIZ + '/tur'], m[C('isMonster')], m[SON]]) !== once;
}
// DM ekranindaki "Oyuncular" satiri
export function oyuncuGrubu(items, K, canavar) {
  const { bag, bos, T } = esle(items, K, canavar); if (!T.length) return null;
  const L = T.filter(x => bag.has(x.id) || canOku(x.metadata || {})).map(x => { const k = bag.get(x.id), m = x.metadata || {}; return { id: x.id, ad: k?.ad || m[C('unitName')] || x.text?.plainText || x.name, no: '', ozel: true, ac: m[C('armorClass')], gizli: !x.visible, kar: k?.id || '', kagit: !!k?.d, bekle: !!k?.kv && !k?.d, ...(canOku(m) || {}) }; }).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
  return L.length || bos.length ? { k: '!oyuncu', ad: 'Oyuncular', oyuncu: true, kagit: null, kaynak: null, L, bos: bos.map(k => ({ id: k.id, ad: k.ad })) } : null;
}
