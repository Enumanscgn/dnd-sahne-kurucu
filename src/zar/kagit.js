// D&D Beyond "Export to PDF" kagidini okur. Dosya tarayicidan cikmaz.
import { STAT, BECERI, mod, pb, coz, duzelt, bosKarakter } from './kural.js';
const KUR = { STR: ['ST Strength', 'StrProf'], DEX: ['ST Dexterity', 'DexProf'], CON: ['ST Constitution', 'ConProf'], INT: ['ST Intelligence', 'IntProf'], WIS: ['ST Wisdom', 'WisProf'], CHA: ['ST Charisma', 'ChaProf'] };
const BEC = { 'Animal Handling': ['Animal', 'AnimalHandlingProf'], 'Sleight of Hand': ['SleightofHand', 'SleightOfHandProf'] };
const temiz = s => String(s ?? '').replace(/−/g, '-').replace(/\s+/g, ' ').trim();
const sayi = s => { const m = /^[+-]? ?\d+/.exec(temiz(s)); return m ? parseInt(m[0].replace(' ', ''), 10) : null; };

// pdf.js belgesinden alanlar: f tek satirlik deger, ham satir sonlariyla, yer [sayfa, y]. Ayni ad tekrar gelirse ilk dolu deger kalir.
export async function hamAlanlar(belge) {
  const f = {}, ham = {}, yer = {};
  for (let i = 1; i <= belge.numPages; i++) for (const a of await (await belge.getPage(i)).getAnnotations()) {
    const ad = temiz(a.fieldName), h = String((Array.isArray(a.fieldValue) ? a.fieldValue.join(' ') : a.fieldValue) ?? '').replace(/\r\n?/g, '\n'); if (!ad || f[ad]) continue;
    f[ad] = temiz(h); ham[ad] = h; yer[ad] = [i, a.rect?.[3] || 0];
  }
  return { f, ham, yer };
}
export const alanlar = async belge => (await hamAlanlar(belge)).f;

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
  if (k.buyu) { const v = sayi(f.spellAtkBonus0), c = sayi(f.spellSaveDC0); if (v !== null) k.byEk = v - M(k.buyu) - P; if (c !== null) k.dcEk = c - 8 - M(k.buyu) - P; }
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
  return duzelt({ ...y, id: e.id, ad: e.ad, renk: e.renk, sans: e.sans, ozel: e.ozel, shp: e.shp, sal: [...sal, ...elle] });
}
export function fark(e, y) {
  const r = [], v = (L, M) => L.filter(a => !M.some(b => ayni(a.ad, b.ad))).map(a => a.ad), yeni = v(y.sal, e.sal), giden = v(e.sal, y.sal);
  if (e.sv !== y.sv) r.push(`seviye ${e.sv} → ${y.sv}`); for (const s of STAT) if (e.stat[s] !== y.stat[s]) r.push(`${s} ${e.stat[s]} → ${y.stat[s]}`);
  if (yeni.length) r.push('yeni: ' + yeni.join(', ')); if (giden.length) r.push('kalktı: ' + giden.join(', ')); return r.join(', ') || 'bonuslar kağıtla aynı';
}

// ---- Karakter Kagidi: PDF'teki geri kalan her sey. Burada olmayan bilgi uydurulmaz, bos kalir.
const doluMu = s => s && !/^-+$/.test(s), al = (f, ...L) => { for (const a of L) if (doluMu(f[a])) return f[a]; return ''; };
// Kagitta metin kutudan kutuya, cumle ortasinda bile tasar
function akis(ham, onek, n = 9) {
  let t = ''; for (let i = 1; i <= n; i++) { const p = (ham[onek + i] || '').replace(/^\n+|\s+$/g, ''); if (!p) continue; t += !t ? p : /^\s*(\*|===|\|)/.test(p) || /[.:!?)]$/.test(t) && !/^\s*[a-z(]/.test(p) ? '\n' + p : ' ' + p.trimStart(); }
  return t;
}
const baslik = s => s.toLowerCase().replace(/(^|[\s(-])\p{L}/gu, m => m.toUpperCase()).replace(/ (Of|The|And) /g, m => m.toLowerCase());
const bolumle = t => { const p = t.split(/^[ \t]*===\s*(.+?)\s*===[ \t]*$/m), L = []; if (p[0].trim()) L.push([, p[0]]); for (let i = 1; i < p.length; i += 2) L.push([baslik(temiz(p[i])), p[i + 1]]); return L; };
const HAK = /(\d+) \/ (Long Rest|Short Rest|Day|Dawn)/i, KUL = /\d+ \/ (Long|Short) Rest|\d+ \/ (Day|Dawn)|^(\d+ )?(Bonus Action|Reaction|Action|Special|Minutes?|Hours?|No Action)\b/i;
const metin = L => L.map(temiz).join('\n').replace(/\n{2,}/g, '\n').trim();
const ayir = s => { const [ad, ...k] = temiz(s).split(/ ?• ?/); return [ad, k.join(' • ')]; };
function ozellikler(t) {
  return bolumle(t).map(([b, s]) => {
    const L = []; let o, x;
    for (const l of s.split('\n')) {
      let m = /^\s*\*\s*(.+)/.exec(l); if (m) { const [ad, kay] = ayir(m[1]); L.push(x = o = { ad, kay, m: [] }); continue; }
      m = /^\s*\|\s*(.+)/.exec(l); if (m && o) { const s = temiz(m[1]); if (KUL.test(s)) (x.kul ? o : x).kul ??= s; else { const [ad, kay] = ayir(s); (o.alt ??= []).push(x = { ad, kay, m: [] }); } continue; }
      if (x) x.m.push(l); else if (l.trim()) L.push(x = o = { ad: '', kay: '', m: [l] });
    }
    const son = y => ({ ad: y.ad, ...(y.kay && { kay: y.kay }), ...(y.kul && { kul: y.kul }), m: metin(y.m), ...(y.alt && { alt: y.alt.map(son) }) });
    return { b: b || '', L: L.map(son) };
  }).filter(x => x.L.length);
}
// Ad satirinin altindaki aciklama iceriden baslar: "Rage • 4 / Long Rest\n     As a bonus action..."
function aksiyonlar(t) {
  return bolumle(t).map(([b, s]) => {
    const S = s.split('\n'), L = []; let x;
    S.forEach((l, i) => {
      const duz = /^\S/.test(l), ad = duz && (/^\s{2,}\S/.test(S[i + 1] || '') || / • .*\d+ \/ /.test(l) || (l.length < 50 && !/[.,;:!?]\s*$/.test(l) && !(S[i - 1] || '').trim() && !(S[i + 1] || '').trim()));
      if (ad) { const [a, k] = ayir(l); L.push(x = { ad: a, kul: k, m: [] }); } else if (x) x.m.push(l); else if (l.trim()) L.push(x = { ad: '', kul: '', m: [l] });
    });
    return { b: b || '', L: L.map(x => ({ ad: x.ad, ...(x.kul && { kul: x.kul }), m: metin(x.m) })) };
  }).filter(x => x.L.length);
}
const sirala = (f, onek) => Object.keys(f).map(a => a.startsWith(onek) && /^\d+$/.test(a.slice(onek.length)) ? +a.slice(onek.length) : -1).filter(i => i >= 0 && doluMu(f[onek + i])).sort((a, b) => a - b);
function buyuler(f, yer) {
  // Baslik hangi satirlarin ustunde? Sayfadaki yerine bakilir
  const once = (a, b) => a[0] - b[0] || b[1] - a[1], B = sirala(f, 'spellHeader').map(i => ({ b: baslik(f['spellHeader' + i].replace(/=/g, '').trim()).replace(/^(\d)(St|Nd|Rd|Th)/, (_, n, e) => n + e.toLowerCase()), slot: +(/\d+/.exec(f['spellSlotHeader' + i] || '') || [0])[0], y: yer['spellHeader' + i], L: [] })).sort((a, b) => once(a.y, b.y));
  for (const i of sirala(f, 'spellName')) {
    const a = s => al(f, s + i), y = yer['spellName' + i], g = B.filter(x => once(x.y, y) <= 0).at(-1) || B[0] || (B.push({ b: '', slot: 0, y, L: [] }), B[0]);
    g.L.push(Object.fromEntries(Object.entries({ ad: a('spellName'), kay: a('spellSource'), vur: a('spellSaveHit'), sure: a('spellCastingTime'), men: a('spellRange'), bil: a('spellComponents'), uz: a('spellDuration'), sayfa: a('spellPage'), not: a('spellNotes') }).filter(x => x[1])));
  }
  const L = B.filter(x => x.L.length || x.slot).map(({ b, slot, L }) => ({ b, slot, L })), C = sirala(f, 'spellCastingClass').map(i => ({ ad: f['spellCastingClass' + i], stat: al(f, 'spellCastingAbility' + i), dc: al(f, 'spellSaveDC' + i), vur: al(f, 'spellAtkBonus' + i) }));
  return L.length ? { C, L } : null;
}
const HIK = [['PersonalityTraits', 'Kişilik (Personality)'], ['Ideals', 'İdealler (Ideals)'], ['Bonds', 'Bağlar (Bonds)'], ['Flaws', 'Kusurlar (Flaws)'], ['Appearance', 'Görünüş'], ['Backstory', 'Geçmiş'], ['AlliesOrganizations', 'Dostlar ve örgütler'], ['AdditionalNotes1', 'Notlar'], ['AdditionalNotes2', 'Notlar 2']];
const BEDEN = [['ALIGNMENT', 'Alignment'], ['SIZE', 'Boyut'], ['AGE', 'Yaş'], ['HEIGHT', 'Boy'], ['WEIGHT', 'Kilo'], ['GENDER', 'Cinsiyet'], ['EYES', 'Göz'], ['HAIR', 'Saç'], ['SKIN', 'Ten'], ['FAITH', 'İnanç']];
const YET = { Armor: 'Zırh', Weapons: 'Silah', Tools: 'Alet', Languages: 'Dil' };
export function ayrintiOku({ f, ham, yer }) {
  const aks = aksiyonlar(akis(ham, 'Actions')), std = [];
  for (const g of aks) g.L = g.L.filter(x => !(x.ad === 'Standard Actions' && std.push(x.m)));
  return ayrintiDuzelt({
    sinif: al(f, 'CLASS LEVEL'), tur: al(f, 'RACE', 'SPECIES'), gec: al(f, 'BACKGROUND'), ac: al(f, 'AC'), hiz: al(f, 'Speed'), can: al(f, 'MaxHP'), hd: al(f, 'Total'),
    pas: [al(f, 'Passive1'), al(f, 'Passive2'), al(f, 'Passive3')], duy: al(f, 'AdditionalSenses'), sav: al(f, 'Defenses'), kurNot: al(f, 'SaveModifiers'), std: std.join('\n'),
    yet: bolumle(ham.ProficienciesLang || '').map(([b, s]) => ({ b: YET[b] || b || '', m: temiz(s) })).filter(x => doluMu(x.m)), aks, oz: ozellikler(akis(ham, 'FeaturesTraits')), buyu: buyuler(f, yer),
    esya: sirala(f, 'Eq Name').map(i => ({ ad: f['Eq Name' + i], adet: al(f, 'Eq Qty' + i), ag: al(f, 'Eq Weight' + i) })), ayar: sirala(f, 'Attuned Name').map(i => f['Attuned Name' + i]),
    para: ['PP', 'GP', 'EP', 'SP', 'CP'].map(p => [p, sayi(f[p]) || 0]), tasi: [al(f, 'Weight Carried'), al(f, 'Encumbered'), al(f, 'PushDragLift')],
    beden: BEDEN.map(([a, b]) => [b, al(f, a)]).filter(x => x[1]), hik: HIK.map(([a, b]) => ({ b, m: metin((ham[a] || '').split('\n')) })).filter(x => doluMu(x.m)) });
}
// Baska tarayicidan da gelir: bicimi sabitle, uzunluklari sinirla
export function ayrintiDuzelt(d) {
  if (!d || typeof d !== 'object') return null; const y = (x, n = 200) => String(x ?? '').slice(0, n), z = (x, n = 80) => (Array.isArray(x) ? x : []).slice(0, n), u = (x, n = 6000) => y(x, n);
  const oz = (x, ic) => ({ ad: y(x?.ad), ...(x?.kay && { kay: y(x.kay) }), ...(x?.kul && { kul: y(x.kul) }), m: u(x?.m), ...(!ic && x?.alt && { alt: z(x.alt, 30).map(a => oz(a, 1)) }) }), gr = L => z(L, 20).map(g => ({ b: y(g?.b), L: z(g?.L, 120).map(x => oz(x)) })), hik = L => z(L, 30).map(g => ({ b: y(g?.b), m: u(g?.m, 12000) }));
  return { v: 1, ...Object.fromEntries(['sinif', 'tur', 'gec', 'ac', 'hiz', 'can', 'hd', 'duy', 'sav', 'kurNot'].map(a => [a, y(d[a], 400)])), std: u(d.std, 600), pas: [0, 1, 2].map(i => y(d.pas?.[i], 9)), yet: hik(d.yet), aks: gr(d.aks), oz: gr(d.oz),
    buyu: d.buyu ? { C: z(d.buyu.C, 6).map(c => ({ ad: y(c?.ad), stat: y(c?.stat), dc: y(c?.dc, 9), vur: y(c?.vur, 9) })), L: z(d.buyu.L, 12).map(g => ({ b: y(g?.b), slot: Math.min(9, Math.max(0, parseInt(g?.slot, 10) || 0)), L: z(g?.L, 90).map(x => Object.fromEntries(['ad', 'kay', 'vur', 'sure', 'men', 'bil', 'uz', 'sayfa', 'not'].filter(a => x?.[a]).map(a => [a, y(x[a])]))) })) } : null,
    esya: z(d.esya, 120).map(e => ({ ad: y(e?.ad), adet: y(e?.adet, 9), ag: y(e?.ag, 20) })), ayar: z(d.ayar, 9).map(x => y(x)), para: z(d.para, 5).map(p => [y(p?.[0], 3), parseInt(p?.[1], 10) || 0]), tasi: [0, 1, 2].map(i => y(d.tasi?.[i], 30)), beden: z(d.beden, 12).map(b => [y(b?.[0], 30), y(b?.[1])]), hik: hik(d.hik) };
}
export const hak = s => { const m = HAK.exec(s || ''); return m ? { n: +m[1], kisa: /short/i.test(m[2]) } : null; };
export function ozet(d) { let h = 2166136261; for (const c of JSON.stringify(d)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return (h >>> 0).toString(16).padStart(8, '0'); }
