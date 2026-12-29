// Karakter Kagidi: yanda duran kucuk defter ve ondan acilan kitap. Ikisi ayni penceredir, tasinir, buyur, yakinlasir.
import OBR from '@owlbear-rodeo/sdk';
import { STAT, STAT_TR, BECERI, TARIF, duzelt, at, coz, kritikMi, bonus, kisa, isaret, buyuDC, mod, pb } from './kural.js';
import { hak } from './kagit.js';
import { oku, yaz, hat, SURE } from './depo.js';
import { ONEK, PENCERE, el, cizim, zarIs, isabetB, hasarB, kurtS, dcS, sutun, dene, gonder, ekran, kutu, pencereAc, acikYaz } from './arayuz.js';
import { ayrintiAl } from './paylas.js';
const $ = i => document.getElementById(i), id = new URLSearchParams(location.search).get('k'), B = document.body;
let dm = false, ben = '', oda = {}, k, d, yon = 0, krit = false, gizli = false, mesgul = false, kitap = null, h, sekme = oku('sekme/' + id, 'aks'), yer = { kucuk: true, z: 1, kz: .95, ...oku('kitap/' + id, {}) };
const ayar = () => oku('ayar', {}), bul = () => duzelt(oda[ONEK + id]) || (dm ? oku('gizli', []).map(duzelt).find(x => x?.id === id) : null);

// ---- atis
const atisYap = dene(async tarif => {
  if (mesgul) return; const a = ayar(), t = tarif(), r = at(t, k, { yon: t.tur === 'd20' ? yon : 0, ek: a.sabit ? a.ek || '' : '', krit }); mesgul = true; setTimeout(() => { mesgul = false; }, 350);
  r.gizli = dm && gizli; await gonder(r); if (r.tur === 'd20') modYaz(0, krit); if (r.sal) setTimeout(() => modYaz(yon, kritikMi(r)), a.hizli ? 0 : SURE);
});
const yonYap = () => el('div', { className: 'yon', role: 'group', ariaLabel: 'Avantaj' }, ...[[-1, 'Dezavantaj', 'İki d20 atılır, küçüğü sayılır'], [0, 'Normal', 'Tek d20 atılır'], [1, 'Avantaj', 'İki d20 atılır, büyüğü sayılır']].map(([y, a, title]) => { const b = el('button', { title, onclick: () => modYaz(y, krit) }, a); b.dataset.y = y; return b; }));
function modYaz(y, c) { yon = y; krit = c; B.classList.toggle('krit', c); document.querySelectorAll('.yon button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.y === yon))); const x = $('kritik'); if (x) x.checked = c; }
const dugme = (ad, sag, tarif, c = '', o = {}) => el('button', { className: 'at ' + c, onclick: () => atisYap(tarif), ...o }, el('span', {}, ...[ad].flat()), sag ? zarIs(sag) : null);
const kalkan = (t, o, ...c) => el(t, { ...o, className: 'kalkan' }, cizim('svg', { viewBox: '0 0 92 88', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, cizim('path', { d: 'M4 5Q46 -3 88 5V50Q86 72 46 85 6 72 4 50Z' })), ...c);
const saldiriSatir = a => { const ad = a.ad || 'Saldırı'; return el('div', { className: 'cift' }, a.kurt ? kurtS(ad, a.kurt) : isabetB(ad, Bn(TARIF.saldiri(k, a)), () => atisYap(() => TARIF.saldiri(k, a))), a.zar ? hasarB(ad, guvenli(() => TARIF.hasar(k, a)), () => atisYap(() => TARIF.hasar(k, a))) : null); };
const ozelSatir = o => el('div', { className: 'cift' }, el('div', { className: 'at' }, el('span', {}, o.ad)), hasarB(o.ad, guvenli(() => TARIF.ozel(k, o)), () => atisYap(() => TARIF.ozel(k, o)), o.tur === 'hasar' ? 'hasar' : ''));
const Bn = t => isaret(bonus(t)), guvenli = f => { try { return kisa(f()); } catch { return '?'; } };

// ---- metin
const ince = s => s.split(/(\*\*[^*]+\*\*|_[^_]+_)/).map(p => /^\*\*/.test(p) ? el('b', {}, p.slice(2, -2)) : /^_.+_$/.test(p) ? el(/\._$/.test(p) ? 'b' : 'i', {}, p.slice(1, -1)) : p);
const metin = (m, ...ust) => el('div', { className: 'metin' }, ...ust, ...(m || '').split('\n').filter(Boolean).map(s => el('p', {}, ...ince(s))));
const bas = (s, ...x) => el('h2', {}, el('span', {}, s), ...x);
// Kullanim haklari: dolu elmas duruyor, bos elmas harcandi. Yalniz bu tarayicida tutulur
const harcanan = () => oku('kul/' + id, {});
function haklar(ad, n, kisaMi) {
  const p = el('span', { className: 'pip', role: 'group', ariaLabel: `${ad} hakları` }), ciz = () => { const u = Math.min(n, harcanan()[ad]?.[0] || 0); p.replaceChildren(...Array.from({ length: n }, (_, i) => el('button', { className: i < n - u ? '' : 'bos', title: i < n - u ? 'Harcamak için tıkla' : 'Geri almak için tıkla', ariaLabel: i < n - u ? 'Hak duruyor' : 'Hak harcandı', onclick: e => { e.preventDefault(); e.stopPropagation(); yaz('kul/' + id, { ...harcanan(), [ad]: [i < n - u ? u + 1 : u - 1, kisaMi ? 1 : 0] }); ciz(); } }))); };
  ciz(); return p;
}
const dinlenB = () => el('div', { className: 'dinlen' }, el('button', { className: 'link', title: 'Short Rest: kısa dinlenmede dönen haklar dolar', onclick: () => dinlen(false) }, 'Kısa dinlenme'), el('button', { className: 'link', title: 'Long Rest: bütün haklar dolar', onclick: () => dinlen(true) }, 'Uzun dinlenme'));
function dinlen(uzun) { yaz('kul/' + id, uzun ? {} : Object.fromEntries(Object.entries(harcanan()).filter(x => !x[1][1]))); sekmeCiz(); }
function oge(x, ...sag) {
  const n = hak(x.kul), kul = (x.kul || '').split(/ • |, /).filter(s => !(n && n.n <= 9 && /\d \/ /.test(s))).join(', '), ust = [x.ad || 'Not', kul || (n && n.n > 9) ? el('small', {}, n && n.n > 9 ? x.kul : kul) : null], S = [n && n.n <= 9 ? haklar(x.ad, n.n, n.kisa) : null, ...sag];
  if (!x.m && !x.alt) return el('div', { className: 'oge' }, el('div', {}, ...ust.filter(Boolean)), ...S.filter(Boolean));
  return el('details', {}, el('summary', {}, el('div', {}, ...ust.filter(Boolean)), ...S.filter(Boolean)), metin(x.m, ...[]), ...(x.alt || []).map(a => metin(`**${a.ad}**${a.m ? '\n' + a.m : ''}`)), ...(x.kay ? [metin('', el('p', { className: 'etiket' }, x.kay))] : []));
}

// ---- sol sayfa: kimlik, statlar, kurtarma, beceriler
const altYazi = () => [d?.tur, d?.sinif || `Seviye ${k.sv}`, d?.gec].filter(Boolean).join(', ');
const baslik = () => [el('h1', { className: k.ad.length > 15 ? 'uzun' : '' }, k.ad), el('p', { className: 'alt1' }, altYazi())];
const statlar = () => el('section', { className: 'statlar' }, ...STAT.map(s => kalkan('button', { title: `${STAT_TR[s]} kontrolü at`, onclick: () => atisYap(() => TARIF.stat(k, s)) }, el('span', {}, s), zarIs(isaret(mod(k.stat[s]))), el('i', {}, String(k.stat[s])))));
const kurtarma = () => [bas('Kurtarma', el('button', { className: 'link', title: 'Canın 0 iken sıra sana gelince at (Death Save)', onclick: () => atisYap(() => TARIF.olum(k)) }, 'ölüm zarı')), el('div', { className: 'kur' }, ...STAT.map(s => dugme(s, Bn(TARIF.kurtarma(k, s)), () => TARIF.kurtarma(k, s), k.kur.includes(s) ? 'usta' : '', { title: `${STAT_TR[s]} kurtarma zarı at (saving throw)` }))), ...(d?.kurNot ? [el('p', { className: 'yazi' }, d.kurNot)] : [])];
const beceriB = b => { const [ad, s, tr] = BECERI.find(x => x[0] === b); return dugme(ad, Bn(TARIF.beceri(k, ad)), () => TARIF.beceri(k, ad), k.bec[ad] >= 1 ? 'usta' : '', { title: `${tr} (${s}) zarı at` }); };
function beceriler() { // once ustasi oldugun beceriler, istenince hepsi
  const U = BECERI.map(x => x[0]).filter(b => k.bec[b] >= 1), hepsi = !U.length || oku('hepsi', false);
  return [bas('Beceriler', U.length ? el('button', { className: 'link', onclick: () => { yaz('hepsi', !hepsi); ciz(); } }, hepsi ? 'yalnız iyi oldukların' : 'hepsini göster') : null), el('div', { className: 'bec' }, ...(hepsi ? BECERI.map(x => x[0]) : U).map(beceriB))];
}
// ---- sag sayfanin basi: AC, can, sira, adim ve avantaj secimi
const acB = () => d?.ac ? kalkan('div', { title: 'Armor Class: düşmanın sana isabet için geçmesi gereken sayı' }, el('span', {}, 'AC'), el('b', {}, d.ac)) : null;
function ust() {
  const hiz = /\d+/.exec(d?.hiz || '')?.[0], tik = (ad, v, f, o = {}) => el('label', { className: 'tik', title: o.title || '' }, el('input', { type: 'checkbox', checked: v, onchange: e => f(e.target.checked), ...o }), ad);
  return [el('div', { className: 'arma' }, acB(), d?.can ? el('div', { title: 'Şu anki canın haritada, Clash! çubuğunda' }, el('b', {}, d.can), 'en çok can') : null, el('button', { title: 'Savaş başında sıra zarı at (Initiative)', onclick: () => atisYap(() => TARIF.inisiyatif(k)) }, zarIs(Bn(TARIF.inisiyatif(k))), 'sıra zarı'), hiz ? el('div', { title: `Bir turda ${hiz} feet, haritada ${Math.floor(hiz / 5)} kare yürürsün` }, el('b', {}, hiz), 'adım') : null),
    el('div', { className: 'modlar' }, yonYap(), tik('Kritik', krit, v => modYaz(yon, v), { id: 'kritik', title: 'Hasar zarları iki kat atılır' }), dm ? tik('Gizli', gizli, v => { gizli = v; }, { title: 'Atışı yalnız sen görürsün' }) : null)];
}
function bilgiler() {
  if (!d) return [el('p', { className: 'bilgi', title: 'Ustası olduğun işlere eklenir' }, el('span', {}, 'Proficiency'), el('b', {}, isaret(pb(k.sv))))]; const P = [['Perception', d.pas[0], 'Algı'], ['Insight', d.pas[1], 'Sezgi'], ['Investigation', d.pas[2], 'Araştırma']].filter(x => x[1]), R = [bas('Bilgi'), el('div', { className: 'bilgi', title: 'Proficiency Bonus: ustası olduğun işlere eklenir' }, el('span', {}, 'Proficiency'), el('b', {}, isaret(pb(k.sv))))];
  if (P.length || d.duy) R.push(bas('Pasif duyular'), ...P.map(([a, b, c]) => el('div', { className: 'bilgi', title: c }, el('span', {}, a), el('b', {}, b))), d.duy ? el('p', { className: 'yazi' }, d.duy) : null);
  if (d.sav) R.push(bas('Savunma'), el('p', { className: 'yazi' }, d.sav)); if (d.yet.length) R.push(bas('Yeterlilikler'), ...d.yet.map(y => el('p', { className: 'yazi' }, el('b', {}, y.b), y.m))); return R.filter(Boolean);
}

const SURE_TR = { '1A': 'Aksiyon', '1BA': 'Bonus aksiyon', '1R': 'Reaksiyon' };
const SEKME = {
  aks: ['Savaş', () => {
    const R = [], dd = k.buyu ? buyuDC(k) : 0;
    if (k.sal.length || k.buyu) R.push(bas('Saldırılar', sutun()), ...k.sal.map(saldiriSatir), dd ? el('div', { className: 'cift' }, isabetB('Büyü saldırısı', Bn(TARIF.buyu(k)), () => atisYap(() => TARIF.buyu(k))), dcS(dd)) : null);
    if (k.ozel.length) R.push(bas('Özel yetenekler'), ...k.ozel.map(ozelSatir));
    for (const g of d?.aks || []) if (g.L.length) R.push(bas({ Actions: 'Aksiyon', 'Bonus Actions': 'Bonus aksiyon', Reactions: 'Reaksiyon', Other: 'Diğer' }[g.b] || g.b || 'Diğer'), ...g.L.map(x => oge(x)));
    if (d?.std) R.push(bas('Herkesin yapabildikleri'), el('p', { className: 'yazi' }, d.std)); return R;
  }],
  buyu: ['Büyü', () => {
    if (!d?.buyu) return [el('p', { className: 'not' }, 'Kağıtta büyü yok.')]; const R = [];
    for (const c of d.buyu.C) R.push(el('p', { className: 'not' }, el('span', {}, c.ad), ...[c.stat, c.dc && `kurtarma DC ${c.dc}`, c.vur && `saldırı ${c.vur}`].filter(Boolean).map(s => el('span', { className: 'nok' }, s))));
    const pakt = /^warlock \d+$/i.test(d.sinif); for (const g of d.buyu.L) R.push(bas(g.b === 'Cantrips' ? 'Cantrip (sınırsız)' : g.b.replace(/^(\d)\w+ Level$/, '$1. seviye'), g.slot ? haklar('slot ' + g.b, g.slot, pakt) : null), ...g.L.map(buyuSatir)); return R;
  }],
  esya: ['Çanta', () => {
    const R = [], P = (d?.para || []).filter(p => p[1]); if (P.length) R.push(el('div', { className: 'para' }, ...P.map(([a, n]) => el('div', { title: { PP: 'Platin', GP: 'Altın', EP: 'Elektrum', SP: 'Gümüş', CP: 'Bakır' }[a] }, el('em', {}, String(n)), el('span', {}, a)))));
    if (d?.ayar.length) R.push(bas('Bağlı eşyalar (Attuned)'), ...d.ayar.map(a => el('div', { className: 'oge' }, el('div', {}, a))));
    if (d?.esya.length) R.push(bas('Eşyalar'), ...d.esya.map(e => el('div', { className: 'oge' }, el('div', {}, e.ad), +e.adet > 1 ? el('span', { className: 'dc' }, '×' + e.adet) : null, e.ag ? el('span', { className: 'dc' }, e.ag) : null)));
    const [t, , c] = d?.tasi || []; if (t) R.push(el('p', { className: 'not' }, `Taşıdığın ağırlık ${t}${c ? `, itebildiğin en çok ${c}` : ''}`)); return R.length ? R : [el('p', { className: 'not' }, 'Kağıtta eşya yok.')];
  }],
  oz: ['Yetenek', () => [...(d?.oz || []).flatMap(g => [bas(g.b || 'Özellikler'), ...g.L.map(x => oge(x))]), ...bilgiler()]],
  hik: ['Hikaye', () => [...(d?.beden.length ? [bas('Kimliği'), el('p', { className: 'yazi' }, d.beden.map(b => b.join(' ')).join(', '))] : []), ...(d?.hik || []).flatMap(x => [bas(x.b), metin(x.m)])]],
};
const sadeAd = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s*[[(].*$/, '').trim(), ESKI = { "bigby's hand": 'arcane hand', "mordenkainen's sword": 'arcane sword', "nystul's magic aura": "arcanist's magic aura" };
function kitaptan(ad) { const s = sadeAd(ad); return kitap && (kitap[s] || kitap[ESKI[s]] || kitap[s.replace(/^\w+'s /, '')]); }
function buyuSatir(b) {
  const K = kitaptan(b.ad), sag = [], not = (b.not || '').split(/, ?/).filter(s => !/^D: |^[VSM/]+$/.test(s)).join(', '), kons = /^conc/i.test(b.uz || '') || /\bD: ?C|conc/i.test(b.not || ''), a = k.sal.find(a => sadeAd(a.ad) === sadeAd(b.ad)), saldiri = /^[+-]\d+$/.test(b.vur || ''), ust = (e, f) => { e.onclick = x => { x.preventDefault(); x.stopPropagation(); atisYap(f); }; return e; };
  if (saldiri) sag.push(ust(el('button', { className: 'zk vur z', title: 'Büyünün isabet zarını at' }, ...zarIs(b.vur.replace('-', '−')).childNodes), () => ({ ne: b.ad, tur: 'd20', saldiri: true, krit: 20, t: [{ n: 1, d: 20, yon: 1 }, { sabit: +b.vur, ad: 'Büyü' }] }))); else if (b.vur) sag.push(el('span', { className: 'dc', title: 'Hedef bu sayıyı geçmeye çalışır' }, b.vur));
  let z = a?.zar && (() => ({ ...TARIF.hasar(k, a), tur: saldiri ? 'hasar' : 'diger' })), iyi = false; // hasar: once kagittaki, yoksa SRD metnindeki ilk zar
  if (!z && K?.[2]) { iyi = K[3] === 'iyi'; const kat = K[4] ? 1 + (k.sv > 4) + (k.sv > 10) + (k.sv > 16) : 1, s = K[2].replace(/^(\d+)/, n => n * kat).replace('BÜYÜ', k.buyu || '0'); z = () => ({ ne: `${b.ad} ${iyi ? 'iyileştirmesi' : 'hasarı'}`, tur: saldiri ? 'hasar' : 'diger', alt: iyi ? '' : K[3], t: coz(s, k) }); }
  if (z) sag.push(ust(el('button', { className: 'zk vur z', title: iyi ? 'İyileştirme zarını at' : 'Hasar zarını at' }, ...zarIs(guvenli(z)).childNodes), z));
  const alt = [SURE_TR[b.sure] || b.sure, b.men, kons && 'konsantrasyon'].filter(Boolean).join(', '), ek = [b.bil && `Bileşen: ${b.bil}`, b.uz && `Süre: ${b.uz}`, not && `Not: ${not}`].filter(Boolean).join('\n');
  return el('details', {}, el('summary', {}, el('div', {}, b.ad, alt ? el('small', {}, alt) : null), ...sag), metin(K ? K[1] : '', ek ? el('p', { className: 'etiket' }, ek) : null), metin('', el('p', { className: 'etiket' }, K ? `${K[0]}, SRD 5.2.1` : `Açıklaması bedava kurallarda (SRD) yok${b.sayfa ? `, kitapta: ${b.sayfa}` : ''}`)));
}

// ---- cizim
const haklariVar = () => d?.buyu?.L.some(g => g.slot) || [...(d?.aks || []), ...(d?.oz || [])].some(g => g.L.some(x => hak(x.kul)));
const duzenAl = () => ((B.clientWidth || innerWidth) - 100) / yer.z > 640 ? 'cift' : 'tek';
function sekmeCiz() {
  const L = B.dataset.duzen === 'tek' ? { ana: ['Statlar', () => [statlar(), ...kurtarma(), ...beceriler()]], ...SEKME } : SEKME, V = Object.entries(L).filter(([a]) => a === 'aks' || a === 'ana' || (d && (a !== 'buyu' || d.buyu) && (a !== 'hik' || d.hik.length || d.beden.length))); if (!V.some(x => x[0] === sekme)) sekme = 'aks';
  $('sekmeler').replaceChildren(...V.map(([a, [ad]]) => { const b = el('button', { role: 'tab', onclick: () => { sekme = a; yaz('sekme/' + id, a); sekmeCiz(); $('kaydir').scrollTop = 0; } }, ad); b.setAttribute('aria-selected', String(a === sekme)); return b; }));
  $('sekme').replaceChildren(...[...L[sekme][1](), sekme !== 'ana' && sekme !== 'esya' && sekme !== 'hik' && haklariVar() ? dinlenB() : null, d ? null : el('p', { className: 'not' }, k.kv ? 'Kağıdın geri kalanı, onu ekleyen kişi odaya girince gelecek.' : 'Zırh, özellik, büyü ve eşyalar için karakterin D&D Beyond PDF\'ini Zar Paneli\'ne bırak.')].filter(Boolean));
}
function kitapCiz() {
  const s = $('kaydir').scrollTop; B.dataset.duzen = duzenAl(); const tek = B.dataset.duzen === 'tek';
  $('solIc').replaceChildren(...(tek ? [] : [...baslik(), el('div', { className: 'kes' }), statlar(), ...kurtarma(), ...beceriler()])); $('basIc').replaceChildren(...(tek ? baslik() : []), ...ust());
  sekmeCiz(); $('sag').style.setProperty('--ust', $('bas').offsetHeight + 'px'); $('kaydir').scrollTop = s;
}
// Kucuk defter: en cok atilanlar. Saldirilar, sonra Perception ve en iyi beceri
function defterCiz() {
  const S = [...k.sal.map(saldiriSatir), ...k.ozel.map(ozelSatir)].slice(0, 4), iyi = BECERI.map(x => x[0]).filter(b => b !== 'Perception').sort((a, b) => (k.bec[b] || 0) - (k.bec[a] || 0) || bonus(TARIF.beceri(k, b)) - bonus(TARIF.beceri(k, a)))[0];
  const ac = el('div', { className: 'dbas', role: 'button', tabIndex: 0, title: 'Kitabı açmak için tıkla, taşımak için sürükle', onkeydown: e => { if (e.key === 'Enter') gec(false); } }, el('div', { className: 'ad1' }, k.ad.length > 11 ? k.ad.split(' ')[0] : k.ad), acB()); ac.dataset.ac = 1;
  $('defter').replaceChildren(el('div', { className: 'kapak' }), el('div', { className: 'dsayfa sayfa' }), ac, S.length ? sutun() : null, ...S, S.length ? el('div', { className: 'kes' }) : null, el('div', { className: 'ikili' }, ...['Perception', iyi].map(b => { const x = beceriB(b); x.className = 'at bir'; return x; })), yonYap(),
    el('button', { className: 'kurdele', title: 'Kitabı aç', ariaLabel: 'Kitabı aç', onclick: () => gec(false) }, cizim('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, cizim('path', { d: 'M12 6v14M12 6C9 4 6 4 2 5v13c4-1 7-1 10 2 3-3 6-3 10-2V5c-4-1-7-1-10 1z' }))), el('button', { id: 'dkapat', title: 'Defteri kapat', ariaLabel: 'Defteri kapat', onclick: kapat }, cizim('svg', { viewBox: '0 0 24 24' }, cizim('path', { d: 'M5 5l14 14M19 5L5 19' }))));
  defterBoy();
}
function defterBoy() { // pencere defterin gercek boyuna oturur
  const D = $('defter'); D.style.transform = `scale(${yer.kz})`; const w = Math.ceil(D.offsetWidth * yer.kz) + 16, y = Math.ceil((D.offsetHeight + 22) * yer.kz) + 14; if (!yer.kucuk || !D.offsetHeight || (w === yer.kw && y === yer.kh && innerWidth === w && innerHeight === y)) return;
  sakla({ kw: w, kh: y }); OBR.popover.setWidth(PENCERE(id), w); OBR.popover.setHeight(PENCERE(id), y);
}
function ciz() {
  k = bul(); if (!k || (!dm && k.shp && k.shp !== ben)) { yer.kucuk = true; B.classList.add('kucuk'); $('defter').replaceChildren(el('div', { className: 'kapak' }), el('div', { className: 'dsayfa sayfa' }), el('p', { className: 'not' }, k ? 'Bu kağıt başka bir oyuncunun.' : 'Bu karakter odada yok.'), el('button', { className: 'link', onclick: kapat }, 'Kapat')); defterBoy(); return; }
  d = ayrintiAl(k); if (k.kv && !d) h.postMessage({ iste: id }); B.style.setProperty('--r', k.renk);
  if (yer.kucuk) defterCiz(); else kitapCiz(); modYaz(yon, krit);
  if (d?.buyu && !kitap) { kitap = {}; fetch(`buyu.json?v=${SURUM}`).then(r => r.json()).then(j => { kitap = Object.fromEntries(Object.entries(j).map(([a, b]) => [sadeAd(a), b])); if (sekme === 'buyu' && !yer.kucuk) sekmeCiz(); }, () => {}); }
}

// ---- pencere: yer, boy, yakinlik
const soz = r => h?.postMessage({ pencere: id, r }), yerSoyle = () => soz(kutu(yer)); // zar sahnesi bos yer secsin diye
let solgun; const sol = v => { clearTimeout(solgun); document.documentElement.classList.toggle('solgun', v); if (v) solgun = setTimeout(sol, 8000, false); };
const sakla = o => { yer = { ...yer, ...o }; yerSoyle(); yaz('kitap/' + id, { ...oku('kitap/' + id, {}), ...o }); }, kapat = () => { acikYaz(id, false); OBR.popover.close(PENCERE(id)); };
// Defterden kitaba, kitaptan deftere: once solar, pencere yerine gider, sonra belirir
let gecis = false;
async function gec(kucuk) {
  if (gecis) return; gecis = true; B.classList.add('gecis'); await new Promise(r => setTimeout(r, 120)); yer = await pencereAc(id, { kucuk }); const [, , w, y] = kutu(yer); OBR.popover.setWidth(PENCERE(id), w); OBR.popover.setHeight(PENCERE(id), y);
  for (let i = 0; i < 12 && Math.abs(innerWidth - w) > 2; i++) await new Promise(r => setTimeout(r, 25)); B.classList.toggle('kucuk', kucuk); ciz(); yerSoyle(); B.classList.remove('gecis'); gecis = false;
}
const olcek = () => { B.style.setProperty('--z', yer.z); for (const x of document.querySelectorAll('.ic')) x.style.zoom = yer.z; };
function yakinlas(z) {
  const y = yer.kucuk ? 'kz' : 'z'; z = Math.round(Math.min(2, Math.max(.6, z)) * 20) / 20; sakla({ [y]: z }); if (yer.kucuk) return defterBoy();
  olcek(); if (k) kitapCiz(), modYaz(yon, krit);
}
let boyda = false, birak;
function surukle(t, no, f, bitti) { // imlec pencerenin disina ciksa da izle, dugme disarida birakildiysa bitir
  t.setPointerCapture(no); const m = x => x.buttons ? f(x) : u(x), u = x => { t.removeEventListener('pointermove', m); t.removeEventListener('pointerup', u); t.removeEventListener('pointercancel', u); bitti(x); }; t.addEventListener('pointermove', m); t.addEventListener('pointerup', u); t.addEventListener('pointercancel', u);
}
function pencere() {
  B.classList.toggle('kucuk', !!yer.kucuk); olcek();
  // Bos her yerden tutulur: deri kapak, kenar, isim. Dugmeler, uzun metinler ve kaydirma cubugu haric
  B.onpointerdown = e => {
    if (e.button || e.target.closest('button,input,label,summary,.metin,#kose')) return; const ky = e.target.closest('.kay'); if (ky && (e.pointerType !== 'mouse' || e.offsetX > ky.clientWidth && e.target === ky)) return;
    const b = { sx: e.screenX, sy: e.screenY, cx: e.clientX, cy: e.clientY, x: kutu(yer)[0], y: kutu(yer)[1] }, ac = e.target.closest('[data-ac]'); let oran = 0, son = 0, hedef = null, zaman;
    const git = () => { son = Date.now(); clearTimeout(zaman); zaman = 0; if (hedef) pencereAc(id, yer.kucuk ? { kucuk: true, kx: hedef.x, ky: hedef.y } : { kucuk: false, ...hedef }).then(y => { yer = { ...yer, x: y.x, y: y.y, kx: y.kx, ky: y.ky }; yerSoyle(); }); };
    surukle(B, e.pointerId, x => {
      const dx = x.screenX - b.sx, dy = x.screenY - b.sy, u = Math.hypot(dx, dy); if (!oran) { if (u < 10) return; B.classList.add('tut'); const o = Math.hypot(x.clientX - b.cx, x.clientY - b.cy) / u; oran = 1 / [.5, .67, .75, .8, .9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3].reduce((p, q) => Math.abs(1 / q - o) < Math.abs(1 / p - o) ? q : p); }
      hedef = { x: b.x + dx * oran, y: b.y + dy * oran }; if (Date.now() - son > 30) git(); else zaman ||= setTimeout(git, 30);
    }, x => { B.classList.remove('tut'); if (hedef) git(); else if (ac && x.type === 'pointerup') gec(false); });
  };
  // Boyutlandirma: Owlbear penceresi surukleme boyunca ekranin sonuna kadar buyur, kitap icinde CSS ile boyut degistirir. Boylece imlec cerceveden cikmaz ve titreme olmaz
  $('kose').onpointerdown = async e => {
    if (e.button) return; const t = e.currentTarget, P = PENCERE(id), bx = innerWidth - e.clientX, by = innerHeight - e.clientY; let w = innerWidth, y = innerHeight, W = 4000, H = 4000; boyda = true; clearTimeout(birak);
    const giy = () => { B.style.width = w + 'px'; B.style.height = y + 'px'; if (k && B.dataset.duzen !== duzenAl()) { kitapCiz(); modYaz(yon, krit); } }; giy();
    surukle(t, e.pointerId, x => { w = Math.round(Math.min(Math.max(360, x.clientX + bx), W)); y = Math.round(Math.min(Math.max(300, x.clientY + by), H)); giy(); }, () => { W = 0; OBR.popover.setWidth(P, w); OBR.popover.setHeight(P, y); sakla({ w, h: y }); birak = setTimeout(() => { boyda = false; B.style.width = B.style.height = ''; kitapCiz(); modYaz(yon, krit); }, 400); });
    const [a, b] = await ekran(); if (!W) return; W = a - yer.x - 4; H = b - yer.y - 4; OBR.popover.setWidth(P, W); OBR.popover.setHeight(P, H);
  };
  $('uzak').onclick = () => yakinlas(yer.z - .1); $('yakin').onclick = () => yakinlas(yer.z + .1); addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); yakinlas((yer.kucuk ? yer.kz : yer.z) + (e.deltaY < 0 ? .05 : -.05)); }, { passive: false });
  $('kapat').onclick = $('kurdele').onclick = () => gec(true); addEventListener('resize', () => { if (!boyda && !gecis && !yer.kucuk && k && B.dataset.duzen !== duzenAl()) { kitapCiz(); modYaz(yon, krit); } });
}
OBR.onReady(async () => {
  yer = { ...yer, ...oku('kitap/' + id, {}) }; sekme = oku('sekme/' + id, 'aks'); h = hat(); [dm, ben, oda] = await Promise.all([OBR.player.getRole().then(r => r === 'GM'), OBR.player.getId(), OBR.room.getMetadata()]); gizli = dm && !!ayar().gizli; acikYaz(id, true); await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]);
  pencere(); ciz(); yerSoyle(); document.fonts.ready.then(() => { if (yer.kucuk) defterBoy(); }); OBR.room.onMetadataChange(m => { const e = JSON.stringify(oda[ONEK + id]); oda = m; if (JSON.stringify(m[ONEK + id]) !== e) ciz(); });
  h.onmessage = ({ data }) => { if (data?.kagit === id) ciz(); if (data === 'nerede') yerSoyle(); if (data?.sol === false) sol(false); if (data?.sol?.length) { const [a, b, c, e] = data.sol, [x, y, w, u] = kutu(yer); sol(x < c && x + w > a && y < e && y + u > b); } }; addEventListener('pagehide', () => soz(null));
});
