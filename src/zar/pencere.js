// Karakter Kagidi penceresi: tasinir, buyur, yakinlasir. Tiklanan her sey zar atar.
import OBR from '@owlbear-rodeo/sdk';
import { STAT, STAT_TR, BECERI, TARIF, duzelt, at, coz, kritikMi, bonus, kisa, isaret, buyuDC, mod, pb } from './kural.js';
import { hak } from './kagit.js';
import { oku, yaz, hat, SURE } from './depo.js';
import { ONEK, PENCERE, el, cizim, dene, gonder, ekran, pencereAc } from './arayuz.js';
import { ayrintiAl } from './paylas.js';
const $ = i => document.getElementById(i), id = new URLSearchParams(location.search).get('k'), B = document.body;
let dm = false, ben = '', oda = {}, k, d, yon = 0, krit = false, gizli = false, mesgul = false, kitap = null, h, sekme = oku('sekme/' + id, 'aks'), yer = { z: 1, ...oku('pencere/' + id, {}) };
const ayar = () => oku('ayar', {}), bul = () => duzelt(oda[ONEK + id]) || (dm ? oku('gizli', []).map(duzelt).find(x => x?.id === id) : null);

// ---- atis
const atisYap = dene(async tarif => {
  if (mesgul) return; const a = ayar(), t = tarif(), r = at(t, k, { yon: t.tur === 'd20' ? yon : 0, ek: a.sabit ? a.ek || '' : '', krit }); mesgul = true; setTimeout(() => { mesgul = false; }, 350);
  r.gizli = dm && gizli; await gonder(r); if (r.tur === 'd20') modYaz(0, krit); if (r.sal) setTimeout(() => modYaz(yon, kritikMi(r)), a.hizli ? 0 : SURE);
});
function modYaz(y, c) { yon = y; krit = c; B.classList.toggle('krit', c); document.querySelectorAll('.yon button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.y === yon))); const x = $('kritik'); if (x) x.checked = c; }
const dugme = (ad, sag, tarif, c = '', o = {}) => el('button', { className: 'at ' + c, onclick: () => atisYap(tarif), ...o }, el('span', {}, ...[ad].flat()), sag ? el('em', {}, sag) : null);
const Bn = t => isaret(bonus(t)), guvenli = f => { try { return kisa(f()); } catch { return '?'; } };

// ---- metin
const ince = s => s.split(/(\*\*[^*]+\*\*|_[^_]+_)/).map(p => /^\*\*/.test(p) ? el('b', {}, p.slice(2, -2)) : /^_.+_$/.test(p) ? el(/\._$/.test(p) ? 'b' : 'i', {}, p.slice(1, -1)) : p);
const metin = (m, ...ust) => el('div', { className: 'metin' }, ...ust, ...(m || '').split('\n').filter(Boolean).map(s => el('p', {}, ...ince(s))));
const bas = (s, ...x) => el('h2', {}, s, ...x), basEn = s => el('h2', { lang: 'en' }, s); // lang: Cinzel i harfini noktali yazmasin
// Kullanim haklari: dolu elmas duruyor, bos elmas harcandi. Yalniz bu tarayicida tutulur
const harcanan = () => oku('kul/' + id, {});
function haklar(ad, n, kisaMi) {
  const p = el('span', { className: 'pip', role: 'group', ariaLabel: `${ad} hakları` }), ciz = () => { const u = Math.min(n, harcanan()[ad]?.[0] || 0); p.replaceChildren(...Array.from({ length: n }, (_, i) => el('button', { className: i < n - u ? '' : 'bos', title: i < n - u ? 'Harcamak için tıkla' : 'Geri almak için tıkla', ariaLabel: i < n - u ? 'Hak duruyor' : 'Hak harcandı', onclick: e => { e.preventDefault(); e.stopPropagation(); yaz('kul/' + id, { ...harcanan(), [ad]: [i < n - u ? u + 1 : u - 1, kisaMi ? 1 : 0] }); ciz(); } }))); };
  ciz(); return p;
}
function dinlen(uzun) { yaz('kul/' + id, uzun ? {} : Object.fromEntries(Object.entries(harcanan()).filter(x => !x[1][1]))); sekmeCiz(); }
function oge(x, ...sag) {
  const n = hak(x.kul), kul = (x.kul || '').split(/ • |, /).filter(s => !(n && n.n <= 9 && /\d \/ /.test(s))).join(', '), ust = [x.ad || 'Not', kul || (n && n.n > 9) ? el('small', {}, n && n.n > 9 ? x.kul : kul) : null], S = [n && n.n <= 9 ? haklar(x.ad, n.n, n.kisa) : null, ...sag];
  if (!x.m && !x.alt) return el('div', { className: 'oge' }, el('div', {}, ...ust.filter(Boolean)), ...S.filter(Boolean));
  return el('details', {}, el('summary', {}, el('div', {}, ...ust.filter(Boolean)), ...S.filter(Boolean)), metin(x.m, ...[]), ...(x.alt || []).map(a => metin(`**${a.ad}**${a.m ? '\n' + a.m : ''}`)), ...(x.kay ? [metin('', el('p', { className: 'etiket' }, x.kay))] : []));
}

// ---- bolumler
function kimlik() {
  const C = [d?.tur, d?.sinif || `Seviye ${k.sv}`, d?.gec].filter(Boolean), hiz = /\d+/.exec(d?.hiz || '')?.[0], A = [];
  if (d?.ac) A.push(el('div', { className: 'zirh', title: 'Armor Class: düşmanın sana isabet için geçmesi gereken sayı' }, cizim('svg', { viewBox: '0 0 74 84', 'aria-hidden': 'true' }, cizim('path', { d: 'M37 2c10 7 22 9 34 9v29c0 20-13 34-34 42C16 74 3 60 3 40V11c12 0 24-2 34-9z' }), cizim('path', { d: 'M37 8c9 6 19 8 29 8v24c0 17-11 29-29 36C19 69 8 57 8 40V16c10 0 20-2 29-8z', opacity: .45 })), el('em', {}, d.ac), el('span', {}, 'AC')));
  if (d?.can) A.push(el('div', { title: 'Şu anki canın haritada, Clash! çubuğunda' }, el('em', {}, d.can), el('span', {}, 'En çok can')));
  A.push(el('button', { title: 'Savaş sırası için zar at', onclick: () => atisYap(() => TARIF.inisiyatif(k)) }, el('em', {}, Bn(TARIF.inisiyatif(k))), el('span', {}, 'Initiative')));
  if (hiz) A.push(el('div', { title: d.hiz }, el('em', {}, hiz), el('span', {}, 'Hız (feet)'))); A.push(el('div', { title: 'Proficiency Bonus: ustası olduğun işlere eklenir' }, el('em', {}, isaret(pb(k.sv))), el('span', {}, 'Proficiency')));
  return el('section', { className: 'kimlik' }, el('div', {}, el('h1', {}, k.ad), el('p', {}, ...C.map(x => el('span', {}, x)))), el('div', { className: 'arma' }, ...A));
}
const statlar = () => el('section', { className: 'statlar' }, ...STAT.map(s => el('button', { title: `${STAT_TR[s]} kontrolü at`, onclick: () => atisYap(() => TARIF.stat(k, s)) }, cizim('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, cizim('path', { d: 'M7 1H93L99 8V80L50 99 1 80V8z' })), el('span', {}, s), el('em', {}, isaret(mod(k.stat[s]))), el('i', {}, String(k.stat[s])))));
function modlar() {
  const Y = el('div', { className: 'yon', role: 'group', ariaLabel: 'Avantaj' }, ...[[-1, 'Dezavantaj'], [0, 'Normal'], [1, 'Avantaj']].map(([y, a]) => { const b = el('button', { onclick: () => modYaz(y, krit) }, a); b.dataset.y = y; return b; })), tik = (ad, v, f, o = {}) => el('label', { className: 'tik', title: o.title || '' }, el('input', { type: 'checkbox', checked: v, onchange: e => f(e.target.checked), ...o }), ad);
  const S = d?.buyu?.L.some(g => g.slot) || [...(d?.aks || []), ...(d?.oz || [])].some(g => g.L.some(x => hak(x.kul)));
  return el('section', { className: 'modlar' }, Y, tik('Kritik', krit, v => modYaz(yon, v), { id: 'kritik', title: 'Hasar zarları iki kat atılır' }), dm ? tik('Gizli at', gizli, v => { gizli = v; }) : null, S ? el('span', { className: 'dinlen' }, el('button', { title: 'Short Rest: kısa dinlenmede dönen haklar dolar', onclick: () => dinlen(false) }, 'Kısa dinlenme'), el('button', { title: 'Long Rest: bütün haklar dolar', onclick: () => dinlen(true) }, 'Uzun dinlenme')) : null);
}
const kurtarma = () => [bas('Kurtarma'), el('div', { className: 'cizgili' }, ...STAT.map(s => dugme(s, Bn(TARIF.kurtarma(k, s)), () => TARIF.kurtarma(k, s), k.kur.includes(s) ? 'usta' : '', { title: `${STAT_TR[s]} kurtarma (saving throw)` }))), ...(d?.kurNot ? [el('p', { className: 'yazi' }, d.kurNot)] : []), dugme('Ölüm zarı', '', () => TARIF.olum(k), 'olum')];
const beceriler = () => [bas('Beceriler'), el('div', { className: 'cizgili' }, ...BECERI.map(([b, s, tr]) => dugme([b, el('small', {}, s)], Bn(TARIF.beceri(k, b)), () => TARIF.beceri(k, b), k.bec[b] >= 1 ? 'usta' + (k.bec[b] > 1 ? ' cok' : '') : '', { title: tr })))];
function bilgiler() {
  if (!d) return []; const P = [['Perception', d.pas[0], 'Algı'], ['Insight', d.pas[1], 'Sezgi'], ['Investigation', d.pas[2], 'Araştırma']].filter(x => x[1]), R = [];
  if (P.length || d.duy) R.push(bas('Pasif duyular'), ...P.map(([a, b, c]) => el('div', { className: 'bilgi', title: c }, el('span', {}, a), el('em', {}, b))), d.duy ? el('p', { className: 'yazi' }, d.duy) : null);
  if (d.sav) R.push(bas('Savunma'), el('p', { className: 'yazi' }, d.sav)); if (d.yet.length) R.push(bas('Yeterlilikler'), ...d.yet.map(y => el('p', { className: 'yazi' }, el('b', {}, y.b), y.m))); return R.filter(Boolean);
}

const SURE_TR = { '1A': 'Aksiyon', '1BA': 'Bonus aksiyon', '1R': 'Reaksiyon' };
const SEKME = {
  aks: ['Aksiyon', () => {
    const R = [], dd = k.buyu ? buyuDC(k) : 0;
    if (k.sal.length || k.buyu) R.push(bas('Saldırılar'), el('div', { className: 'satir' }, ...k.sal.map(a => el('div', { className: 'cift' }, a.kurt ? el('div', { className: 'at ana' }, el('span', {}, a.ad), el('em', {}, a.kurt)) : dugme(a.ad || 'Saldırı', Bn(TARIF.saldiri(k, a)), () => TARIF.saldiri(k, a), 'ana'), a.zar ? dugme([a.tur || 'Hasar'], guvenli(() => TARIF.hasar(k, a)), () => TARIF.hasar(k, a), a.kurt ? 'has' : 'hasar') : null)),
      dd ? el('div', { className: 'cift' }, dugme('Büyü saldırısı', Bn(TARIF.buyu(k)), () => TARIF.buyu(k), 'ana'), el('div', { className: 'at', title: 'Büyünden kurtulmak isteyenin geçmesi gereken sayı' }, el('span', {}, 'Büyü DC'), el('em', {}, String(dd)))) : null));
    if (k.ozel.length) R.push(bas('Özel yetenekler'), el('div', { className: 'satir' }, ...k.ozel.map(o => dugme(o.ad, guvenli(() => TARIF.ozel(k, o)), () => TARIF.ozel(k, o), o.tur === 'hasar' ? 'hasar' : ''))));
    for (const g of d?.aks || []) if (g.L.length) R.push(bas({ Actions: 'Aksiyon', 'Bonus Actions': 'Bonus aksiyon', Reactions: 'Reaksiyon', Other: 'Diğer' }[g.b] || g.b || 'Diğer'), ...g.L.map(x => oge(x)));
    if (d?.std) R.push(bas('Herkesin yapabildikleri'), el('p', { className: 'yazi' }, d.std)); return R;
  }],
  buyu: ['Büyü', () => {
    if (!d?.buyu) return [el('p', { className: 'not' }, 'Kağıtta büyü yok.')]; const R = [];
    for (const c of d.buyu.C) R.push(el('p', { className: 'not' }, el('span', {}, c.ad), ...[c.stat, c.dc && `kurtarma DC ${c.dc}`, c.vur && `saldırı ${c.vur}`].filter(Boolean).map(s => el('span', { className: 'nok' }, s))));
    const pakt = /^warlock \d+$/i.test(d.sinif); for (const g of d.buyu.L) R.push(bas(g.b === 'Cantrips' ? 'Cantrip (sınırsız)' : g.b.replace(/^(\d)\w+ Level$/, '$1. seviye'), g.slot ? haklar('slot ' + g.b, g.slot, pakt) : null), ...g.L.map(buyuSatir)); return R;
  }],
  esya: ['Eşya', () => {
    const R = [], P = (d?.para || []).filter(p => p[1]); if (P.length) R.push(el('div', { className: 'para' }, ...P.map(([a, n]) => el('div', { title: { PP: 'Platin', GP: 'Altın', EP: 'Elektrum', SP: 'Gümüş', CP: 'Bakır' }[a] }, el('em', {}, String(n)), el('span', {}, a)))));
    if (d?.ayar.length) R.push(bas('Bağlı eşyalar (Attuned)'), ...d.ayar.map(a => el('div', { className: 'oge' }, el('div', {}, a))));
    if (d?.esya.length) R.push(bas('Çanta'), ...d.esya.map(e => el('div', { className: 'oge' }, el('div', {}, e.ad), +e.adet > 1 ? el('span', { className: 'dc' }, '×' + e.adet) : null, e.ag ? el('span', { className: 'dc' }, e.ag) : null)));
    const [t, , c] = d?.tasi || []; if (t) R.push(el('p', { className: 'not' }, `Taşıdığın ağırlık ${t}${c ? `, itebildiğin en çok ${c}` : ''}`)); return R.length ? R : [el('p', { className: 'not' }, 'Kağıtta eşya yok.')];
  }],
  oz: ['Özellik', () => (d?.oz || []).flatMap(g => [g.b ? basEn(g.b) : bas('Özellikler'), ...g.L.map(x => oge(x))])],
  hik: ['Hikaye', () => [...(d?.beden.length ? [bas('Kimliği'), el('p', { className: 'yazi' }, d.beden.map(b => b.join(' ')).join(', '))] : []), ...(d?.hik || []).flatMap(x => [bas(x.b), metin(x.m)])]],
};
const sadeAd = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s*[[(].*$/, '').trim(), ESKI = { "bigby's hand": 'arcane hand', "mordenkainen's sword": 'arcane sword', "nystul's magic aura": "arcanist's magic aura" };
function kitaptan(ad) { const s = sadeAd(ad); return kitap && (kitap[s] || kitap[ESKI[s]] || kitap[s.replace(/^\w+'s /, '')]); }
function buyuSatir(b) {
  const K = kitaptan(b.ad), sag = [], not = (b.not || '').split(/, ?/).filter(s => !/^D: |^[VSM/]+$/.test(s)).join(', '), kons = /^conc/i.test(b.uz || '') || /\bD: ?C|conc/i.test(b.not || ''), a = k.sal.find(a => sadeAd(a.ad) === sadeAd(b.ad)), saldiri = /^[+-]\d+$/.test(b.vur || ''), ust = (e, f) => { e.onclick = x => { x.preventDefault(); x.stopPropagation(); atisYap(f); }; return e; };
  if (saldiri) sag.push(ust(el('button', { className: 'vur', title: 'Büyü saldırısı at' }, b.vur.replace('-', '−')), () => ({ ne: b.ad, tur: 'd20', saldiri: true, krit: 20, t: [{ n: 1, d: 20, yon: 1 }, { sabit: +b.vur, ad: 'Büyü' }] }))); else if (b.vur) sag.push(el('span', { className: 'dc', title: 'Hedef bu sayıyı geçmeye çalışır' }, b.vur));
  let z = a?.zar && (() => ({ ...TARIF.hasar(k, a), tur: saldiri ? 'hasar' : 'diger' })), iyi = false; // hasar: once kagittaki, yoksa SRD metnindeki ilk zar
  if (!z && K?.[2]) { iyi = K[3] === 'iyi'; const kat = K[4] ? 1 + (k.sv > 4) + (k.sv > 10) + (k.sv > 16) : 1, s = K[2].replace(/^(\d+)/, n => n * kat).replace('BÜYÜ', k.buyu || '0'); z = () => ({ ne: `${b.ad} ${iyi ? 'iyileştirmesi' : 'hasarı'}`, tur: saldiri ? 'hasar' : 'diger', alt: iyi ? '' : K[3], t: coz(s, k) }); }
  if (z) sag.push(ust(el('button', { className: 'vur has' + (saldiri ? ' hasar' : ''), title: iyi ? 'İyileştirme zarını at' : 'Hasar zarını at' }, guvenli(z)), z));
  const alt = [SURE_TR[b.sure] || b.sure, b.men, kons && 'konsantrasyon'].filter(Boolean).join(', '), ek = [b.bil && `Bileşen: ${b.bil}`, b.uz && `Süre: ${b.uz}`, not && `Not: ${not}`].filter(Boolean).join('\n');
  return el('details', {}, el('summary', {}, el('div', {}, b.ad, alt ? el('small', {}, alt) : null), ...sag), metin(K ? K[1] : '', ek ? el('p', { className: 'etiket' }, ek) : null), metin('', el('p', { className: 'etiket' }, K ? `${K[0]}, SRD 5.2.1` : `Açıklaması bedava kurallarda (SRD) yok${b.sayfa ? `, kitapta: ${b.sayfa}` : ''}`)));
}

// ---- cizim
function sekmeCiz() {
  const L = duzenAl() === 'tek' ? { ana: ['Beceriler', () => [...kurtarma(), ...beceriler(), ...bilgiler()]], ...SEKME } : SEKME, V = Object.entries(L).filter(([a]) => d ? (a !== 'buyu' || d.buyu) && (a !== 'hik' || d.hik.length || d.beden.length) && (a !== 'oz' || d.oz.length) : a === 'aks' || a === 'ana'); if (!V.some(x => x[0] === sekme)) sekme = V[0][0];
  const T = $('sekmeler'); T.replaceChildren(el('div', { className: 'sekme', role: 'tablist' }, ...V.map(([a, [ad]]) => { const b = el('button', { role: 'tab', onclick: () => { sekme = a; yaz('sekme/' + id, a); sekmeCiz(); } }, ad); b.setAttribute('aria-selected', String(a === sekme)); return b; })), ...L[sekme][1](), ...(d ? [] : [el('p', { className: 'not' }, k.kv ? 'Kağıdın geri kalanı, onu ekleyen kişi odaya girince gelecek.' : 'Zırh, özellik, büyü ve eşyalar için karakterin D&D Beyond PDF\'ini Zar Paneli\'ne bırak.')]));
}
const duzenAl = () => { const g = B.clientWidth / yer.z; return g > 790 ? 'uc' : g > 540 ? 'iki' : 'tek'; };
function ciz() {
  k = bul(); $('baslik').textContent = k?.ad || 'Karakter Kağıdı'; if (!k || (!dm && k.shp && k.shp !== ben)) { $('sayfa').replaceChildren(el('p', { className: 'not' }, k ? 'Bu kağıt başka bir oyuncunun.' : 'Bu karakter odada yok.')); return; }
  d = ayrintiAl(k); if (k.kv && !d) h.postMessage({ iste: id }); B.style.setProperty('--r', k.renk); B.dataset.duzen = duzenAl(); const y = duzenAl(), s = $('kaydir').scrollTop;
  $('sayfa').replaceChildren(kimlik(), statlar(), modlar(), el('section', { className: 'govde' }, ...(y === 'uc' ? [el('div', {}, ...kurtarma(), ...bilgiler()), el('div', {}, ...beceriler())] : y === 'iki' ? [el('div', {}, ...kurtarma(), ...beceriler(), ...bilgiler())] : []), el('div', { id: 'sekmeler' })));
  sekmeCiz(); modYaz(yon, krit); $('kaydir').scrollTop = s;
  if (d?.buyu && !kitap) { kitap = {}; fetch(`buyu.json?v=${SURUM}`).then(r => r.json()).then(j => { kitap = Object.fromEntries(Object.entries(j).map(([a, b]) => [sadeAd(a), b])); if (sekme === 'buyu') sekmeCiz(); }, () => {}); }
}

// ---- pencere: yer, boy, yakinlik
const soz = r => h?.postMessage({ pencere: id, r }), yerSoyle = () => soz([yer.x, yer.y, yer.kucuk ? 280 : yer.w, yer.kucuk ? 48 : yer.h]); // zar sahnesi bos yer secsin diye
let solgun; const sol = v => { clearTimeout(solgun); document.documentElement.classList.toggle('solgun', v); if (v) solgun = setTimeout(sol, 8000, false); };
const sakla = o => { yer = { ...yer, ...o }; yerSoyle(); yaz('pencere/' + id, { ...oku('pencere/' + id, {}), ...o }); };
function yakinlas(z) { z = Math.round(Math.min(2, Math.max(.6, z)) * 20) / 20; sakla({ z }); $('sayfa').style.zoom = z; $('oranY').textContent = Math.round(z * 100) + '%'; if (k && B.dataset.duzen !== duzenAl()) ciz(); }
let boyda = false, birak;
function surukle(t, no, f, bitti) { // imlec pencerenin disina ciksa da izle, dugme disarida birakildiysa bitir
  t.setPointerCapture(no); const m = x => x.buttons ? f(x) : u(x), u = x => { t.removeEventListener('pointermove', m); t.removeEventListener('pointerup', u); t.removeEventListener('pointercancel', u); bitti(x); }; t.addEventListener('pointermove', m); t.addEventListener('pointerup', u); t.addEventListener('pointercancel', u);
}
function pencere() {
  B.classList.toggle('kucuk', !!yer.kucuk); yakinlas(yer.z);
  $('bar').onpointerdown = e => {
    if (e.button || e.target.closest('button,output')) return; const b = { sx: e.screenX, sy: e.screenY, cx: e.clientX, cy: e.clientY, x: yer.x, y: yer.y }; let oran = 0, son = 0, hedef = null, zaman; $('bar').classList.add('tut');
    const git = () => { son = Date.now(); clearTimeout(zaman); zaman = 0; if (hedef) pencereAc(id, hedef).then(y => { yer = { ...yer, x: y.x, y: y.y }; yerSoyle(); }); };
    surukle(e.currentTarget, e.pointerId, x => {
      const dx = x.screenX - b.sx, dy = x.screenY - b.sy, u = Math.hypot(dx, dy); if (!oran) { if (u < 10) return; const o = Math.hypot(x.clientX - b.cx, x.clientY - b.cy) / u; oran = 1 / [.5, .67, .75, .8, .9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3].reduce((p, q) => Math.abs(1 / q - o) < Math.abs(1 / p - o) ? q : p); }
      hedef = { x: b.x + dx * oran, y: b.y + dy * oran }; if (Date.now() - son > 30) git(); else zaman ||= setTimeout(git, 30);
    }, () => { $('bar').classList.remove('tut'); if (hedef) git(); });
  };
  // Boyutlandirma: Owlbear penceresi surukleme boyunca ekranin sonuna kadar buyur, kagit icinde CSS ile boyut degistirir. Boylece imlec cerceveden cikmaz ve titreme olmaz
  $('kose').onpointerdown = async e => {
    if (e.button) return; const t = e.currentTarget, P = PENCERE(id), bx = innerWidth - e.clientX, by = innerHeight - e.clientY; let w = innerWidth, y = innerHeight, W = 4000, H = 4000; boyda = true; clearTimeout(birak);
    const giy = () => { B.style.width = w + 'px'; B.style.height = y + 'px'; if (k && B.dataset.duzen !== duzenAl()) ciz(); }; giy();
    surukle(t, e.pointerId, x => { w = Math.round(Math.min(Math.max(300, x.clientX + bx), W)); y = Math.round(Math.min(Math.max(220, x.clientY + by), H)); giy(); }, () => { W = 0; OBR.popover.setWidth(P, w); OBR.popover.setHeight(P, y); sakla({ w, h: y }); birak = setTimeout(() => { boyda = false; B.style.width = B.style.height = ''; }, 400); });
    const [a, b] = await ekran(); if (!W) return; W = a - yer.x - 4; H = b - yer.y - 4; OBR.popover.setWidth(P, W); OBR.popover.setHeight(P, H);
  };
  $('uzak').onclick = () => yakinlas(yer.z - .1); $('yakin').onclick = () => yakinlas(yer.z + .1); $('oranY').onclick = () => yakinlas(1); addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); yakinlas(yer.z * (e.deltaY < 0 ? 1.08 : .93)); }, { passive: false });
  const kucult = () => { sakla({ kucuk: !yer.kucuk }); B.classList.toggle('kucuk', yer.kucuk); OBR.popover.setWidth(PENCERE(id), yer.kucuk ? 280 : yer.w); OBR.popover.setHeight(PENCERE(id), yer.kucuk ? 48 : yer.h); $('kucult').title = yer.kucuk ? 'Büyüt' : 'Küçült'; }; $('kucult').onclick = kucult; $('bar').ondblclick = e => { if (!e.target.closest('button,output')) kucult(); };
  $('kapat').onclick = () => OBR.popover.close(PENCERE(id)); addEventListener('resize', () => { if (boyda) return; const c = innerHeight < 60; if (c !== !!yer.kucuk) { sakla({ kucuk: c }); B.classList.toggle('kucuk', c); } if (!yer.kucuk && k && B.dataset.duzen !== duzenAl()) ciz(); });
}
OBR.onReady(async () => {
  yer = { z: 1, ...oku('pencere/' + id, {}) }; sekme = oku('sekme/' + id, 'aks'); h = hat(); [dm, ben, oda] = await Promise.all([OBR.player.getRole().then(r => r === 'GM'), OBR.player.getId(), OBR.room.getMetadata()]); gizli = dm && !!ayar().gizli;
  pencere(); ciz(); OBR.room.onMetadataChange(m => { const e = JSON.stringify(oda[ONEK + id]); oda = m; if (JSON.stringify(m[ONEK + id]) !== e) ciz(); }); h.onmessage = ({ data }) => { if (data?.kagit === id) ciz(); if (data === 'nerede') yerSoyle(); if (data?.sol === false) sol(false); if (data?.sol?.length) { const [a, b, c, e] = data.sol; sol(yer.x < c && yer.x + yer.w > a && yer.y < e && yer.y + yer.h > b && !yer.kucuk); } }; addEventListener('pagehide', () => soz(null));
});
