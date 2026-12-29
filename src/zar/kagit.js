// D&D Beyond "Export to PDF" kagidini okur. Dosya tarayicidan cikmaz.
import { STAT, BECERI, mod, pb, coz, duzelt, bosKarakter } from './kural.js';
const KUR = { STR: ['ST Strength', 'StrProf'], DEX: ['ST Dexterity', 'DexProf'], CON: ['ST Constitution', 'ConProf'], INT: ['ST Intelligence', 'IntProf'], WIS: ['ST Wisdom', 'WisProf'], CHA: ['ST Charisma', 'ChaProf'] };
const BEC = { 'Animal Handling': ['Animal', 'AnimalHandlingProf'], 'Sleight of Hand': ['SleightofHand', 'SleightOfHandProf'] };
const temiz = s => String(s ?? '').replace(/−/g, '-').replace(/\s+/g, ' ').trim();
const sayi = s => { const m = /^[+-]? ?\d+/.exec(temiz(s)); return m ? parseInt(m[0].replace(' ', ''), 10) : null; };

// pdf.js belgesinden alan adi -> deger. Ayni ad birden fazla sayfada gelirse ilk dolu deger kalir.
export async function alanlar(belge) {
  const f = {};
  for (let i = 1; i <= belge.numPages; i++) for (const a of await (await belge.getPage(i)).getAnnotations()) {
    const ad = temiz(a.fieldName), v = temiz(Array.isArray(a.fieldValue) ? a.fieldValue.join(' ') : a.fieldValue); if (ad && (!f[ad])) f[ad] = v;
  }
  return f;
}

// "1d8+3 Slashing" -> { zar: '1d8', sabit: 3, tur: 'Slashing' }
export function hasarOku(s) {
  const t = temiz(s), zar = [], tur = t.replace(/[+-]? ?\d+(d\d+)?/gi, ' ').replace(/[^\p{L} ]/gu, ' ').replace(/\s+/g, ' ').trim(); let sabit = 0;
  for (const [, i, p] of t.matchAll(/([+-]?) ?(\d+d\d+|\d+)/gi)) if (/d/i.test(p)) zar.push((i === '-' ? '-' : zar.length ? '+' : '') + p.toLowerCase()); else sabit += (i === '-' ? -1 : 1) * p;
  return { zar: zar.join(''), sabit, tur };
}

export function kagittan(f) {
  if (!temiz(f.CharacterName) || STAT.some(s => sayi(f[s]) === null)) throw new Error('Bu dosyada karakter bulamadım. D&D Beyond\'da Manage, Export to PDF ile indirdiğin dosyayı olduğu gibi bırak');
  const k = bosKarakter(); k.ad = k.kag = temiz(f.CharacterName); k.bek = {}; k.kek = {};
  k.sv = Math.min(20, [...temiz(f['CLASS LEVEL']).matchAll(/\d+/g)].reduce((a, m) => a + +m[0], 0)) || 1;
  const P = pb(k.sv);
  // Kagitta stat ile eki yer degistirmis olabilir (ayara bagli): isaretli olan ektir
  for (const s of STAT) { const m = f[s === 'CHA' ? 'CHamod' : s + 'mod']; k.stat[s] = /^[+-]/.test(temiz(f[s])) && sayi(m) !== null && !/^[+-]/.test(temiz(m)) ? sayi(m) : sayi(f[s]); }
  const M = s => mod(k.stat[s]);
  const artan = {}; for (const s of STAT) { const [t, i] = KUR[s]; if (temiz(f[i])) k.kur.push(s); const n = sayi(f[t]); artan[s] = n === null ? 0 : n - M(s) - (temiz(f[i]) ? P : 0); }
  if (new Set(Object.values(artan)).size === 1) k.kurEk = artan.STR; else for (const s of STAT) if (artan[s]) k.kek[s] = artan[s];
  for (const [b, s] of BECERI) {
    const [t, i] = BEC[b] || [b, b + 'Prof'], isr = temiz(f[i]).toUpperCase(), n = sayi(f[t]); let c = isr === 'E' ? 2 : isr === 'H' ? .5 : isr ? 1 : 0;
    let a = n === null ? 0 : n - M(s) - Math.floor(P * c); if (!isr && a === Math.floor(P / 2) && /bard/i.test(f['CLASS LEVEL'])) { c = .5; a = 0; }
    if (c) k.bec[b] = c; if (a) k.bek[b] = a;
  }
  const ini = sayi(f.Init); k.iniEk = ini === null ? 0 : ini - M('DEX');
  k.buyu = STAT.find(s => temiz(f.spellCastingAbility0).toUpperCase().startsWith(s)) || '';
  for (let i = 1; i <= 6; i++) {
    const ad = temiz(f[i === 1 ? 'Wpn Name' : `Wpn Name ${i}`]); if (!ad) continue;
    const vur = temiz(f[`Wpn${i} AtkBonus`]), h = hasarOku(f[`Wpn${i} Damage`]), isabet = /^[+-]? ?\d+$/.test(vur) ? sayi(vur) : null;
    const a = { ad, stat: '', us: false, ek: 0, zar: h.zar, hs: false, hek: h.sabit, tur: h.tur, krit: 20, min: 1, pdf: true };
    if (!h.zar && h.sabit) { a.zar = '0'; }
    if (isabet === null) { if (!a.zar) continue; a.kurt = vur && !/^-+$/.test(vur) ? vur : 'yalnız hasar'; }
    else { // hangi stat? toplamlari en az artikla aciklayan. Artik her zaman ek olarak kalir, yani sayi kagitla ayni.
      let en = 1e9; for (const s of [...new Set(['STR', 'DEX', k.buyu, ...STAT])].filter(Boolean)) for (const us of [true, false]) for (const hs of [true, false]) {
        const ek = isabet - M(s) - (us ? P : 0), hek = h.sabit - (hs ? M(s) : 0), puan = Math.abs(ek) * 2 + Math.abs(hek) * 2 + (ek < 0) + (hek < 0) + (us ? 0 : 1.5) + (hs ? 0 : .5);
        if (puan < en) { en = puan; Object.assign(a, { stat: s, us, hs, ek, hek }); } }
    }
    try { if (a.zar) coz(a.zar, k); } catch { a.zar = ''; }
    k.sal.push(a);
  }
  return duzelt(k);
}

const ayni = (a, b) => temiz(a).toLocaleLowerCase('tr') === temiz(b).toLocaleLowerCase('tr');
export const eslesen = (L, y) => L.find(k => k.kag && ayni(k.kag, y.kag)) || L.find(k => ayni(k.ad, y.kag));
// Kagittan gelen bilgi yenilenir. Elle eklenen dugme, silah, renk, sans ve kritik ayari kalir.
export function birlestir(e, y) {
  const sal = y.sal.map(a => { const o = e.sal.find(x => ayni(x.ad, a.ad)); return o ? { ...a, krit: o.krit, min: o.min } : a; });
  const elle = e.sal.filter(x => !x.pdf && !y.sal.some(a => ayni(a.ad, x.ad)));
  return duzelt({ ...y, id: e.id, ad: e.ad, renk: e.renk, sans: e.sans, ozel: e.ozel, sal: [...sal, ...elle] });
}
export function fark(e, y) {
  const r = [], v = (L, M) => L.filter(a => !M.some(b => ayni(a.ad, b.ad))).map(a => a.ad), yeni = v(y.sal, e.sal), giden = v(e.sal, y.sal);
  if (e.sv !== y.sv) r.push(`seviye ${e.sv} → ${y.sv}`); for (const s of STAT) if (e.stat[s] !== y.stat[s]) r.push(`${s} ${e.stat[s]} → ${y.stat[s]}`);
  if (yeni.length) r.push('yeni: ' + yeni.join(', ')); if (giden.length) r.push('kalktı: ' + giden.join(', ')); return r.join(', ') || 'bonuslar kağıtla aynı';
}
