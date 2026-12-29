// Zar kurallari (5.5e, 2024). Arayuzden bagimsiz, test/zar.test.mjs sinar.
export const ANAHTAR = 'com.enumanscgn.zar';
export const KANAL = ANAHTAR + '/atis';
export const STAT = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
export const STAT_TR = { STR: 'Güç', DEX: 'Çeviklik', CON: 'Dayanıklılık', INT: 'Zeka', WIS: 'Bilgelik', CHA: 'Karizma' };
export const BECERI = [
  ['Acrobatics', 'DEX', 'Akrobasi'], ['Animal Handling', 'WIS', 'Hayvan idaresi'], ['Arcana', 'INT', 'Büyü bilgisi'], ['Athletics', 'STR', 'Atletizm'],
  ['Deception', 'CHA', 'Aldatma'], ['History', 'INT', 'Tarih'], ['Insight', 'WIS', 'Sezgi'], ['Intimidation', 'CHA', 'Gözdağı'],
  ['Investigation', 'INT', 'Araştırma'], ['Medicine', 'WIS', 'Tıp'], ['Nature', 'INT', 'Doğa'], ['Perception', 'WIS', 'Algı'],
  ['Performance', 'CHA', 'Gösteri'], ['Persuasion', 'CHA', 'İkna'], ['Religion', 'INT', 'Din'], ['Sleight of Hand', 'DEX', 'El çabukluğu'],
  ['Stealth', 'DEX', 'Gizlilik'], ['Survival', 'WIS', 'Hayatta kalma']];
export const ZARLAR = [4, 6, 8, 10, 12, 20, 100];
const EN_COK_ZAR = 40;

// Secilmemis zar rengi. Eskiden mordu, butun zarlari morartiyordu: o renkle kayitli karakterler de buna doner
export const KIZIL = '#8e1b16', ESKI_MOR = '#7c5cff';
export const bosKarakter = () => ({
  id: crypto.randomUUID().slice(0, 8), ad: '', sv: 1, renk: KIZIL, stat: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
  kur: [], bec: {}, buyu: '', kurEk: 0, iniEk: 0, sans: false, sal: [], ozel: [] });
export const mod = s => Math.floor(((+s || 10) - 10) / 2);
export const pb = sv => 2 + Math.floor((Math.max(1, Math.min(20, +sv || 1)) - 1) / 4);
export const isaret = n => (n < 0 ? '−' : '+') + Math.abs(n);
const tam = (x, y = 0, az = -99, cok = 99) => { const n = parseInt(x, 10); return Number.isFinite(n) ? Math.max(az, Math.min(cok, n)) : y; };
const yazi = (x, n = 40) => String(x ?? '').trim().slice(0, n);

// Disaridan gelen (oda verisi, yapistirilan kod) karakteri guvenli hale getirir
export function duzelt(h) {
  if (!h || typeof h !== 'object') return null;
  const k = bosKarakter(), dizi = x => Array.isArray(x) ? x : [];
  const r = {
    id: /^[\w-]{1,40}$/.test(h.id) ? h.id : k.id, ad: yazi(h.ad), sv: tam(h.sv, 1, 1, 20), renk: /^#[0-9a-f]{6}$/i.test(h.renk) && h.renk.toLowerCase() !== ESKI_MOR ? h.renk : k.renk,
    stat: Object.fromEntries(STAT.map(s => [s, tam(h.stat?.[s], 10, 1, 30)])), kur: STAT.filter(s => dizi(h.kur).includes(s)), bec: {},
    buyu: STAT.includes(h.buyu) ? h.buyu : '', kurEk: tam(h.kurEk), iniEk: tam(h.iniEk), sans: !!h.sans,
    sal: dizi(h.sal).slice(0, 12).map(a => ({
      ad: yazi(a?.ad), stat: STAT.includes(a?.stat) ? a.stat : '', us: a?.us !== false, ek: tam(a?.ek), zar: yazi(a?.zar, 60),
      hs: a?.hs !== false, hek: tam(a?.hek), tur: yazi(a?.tur, 20), krit: tam(a?.krit, 20, 2, 20), min: tam(a?.min, 1, 1, 6), ...(a?.kurt ? { kurt: yazi(a.kurt, 20) } : {}), ...(a?.pdf ? { pdf: true } : {}) })),
    ozel: dizi(h.ozel).slice(0, 16).map(o => ({ ad: yazi(o?.ad), zar: yazi(o?.zar, 60), tur: ['d20', 'hasar', 'diger'].includes(o?.tur) ? o.tur : 'diger' })) };
  if (h.kag) r.kag = yazi(h.kag); // D&D Beyond'daki adi
  for (const a of ['byEk', 'dcEk']) if (tam(h[a])) r[a] = tam(h[a]); // buyu saldirisi ve DC'sine esya eki
  if (/^[0-9a-f]{8}$/.test(h.kv)) r.kv = h.kv; if (/^[\w-]{1,64}$/.test(h.shp)) r.shp = h.shp; // kagit ayrintisinin ozeti, oyuncusu
  const ekler = (o, L) => Object.fromEntries(L.map(x => [x, tam(o?.[x])]).filter(x => x[1])), bek = ekler(h.bek, BECERI.map(x => x[0])), kek = ekler(h.kek, STAT);
  if (Object.keys(bek).length) r.bek = bek; if (Object.keys(kek).length) r.kek = kek;
  for (const [b] of BECERI) if ([.5, 1, 2].includes(h.bec?.[b])) r.bec[b] = h.bec[b];
  return r;
}

// "2d6 + STR + PB - 1" -> terimler. Turkce kisaltma da olur: SV, LVL seviye
export function coz(ifade, k) {
  const s = String(ifade ?? '').toUpperCase().replace(/İ/g, 'I').replace(/−/g, '-').replace(/\s+/g, '');
  if (!s) throw new Error('Zar yazılmamış');
  if (!/^[+-]?[A-Z0-9]+([+-][A-Z0-9]+)*$/.test(s)) throw new Error(`"${ifade}" anlaşılmadı. Örnek: 1d8+3`);
  const t = []; let adet = 0;
  for (const [, i, p] of s.matchAll(/([+-]?)([A-Z0-9]+)/g)) {
    const yon = i === '-' ? -1 : 1, z = /^(\d*)[DZ](\d+)$/.exec(p);
    if (z) {
      const n = z[1] === '' ? 1 : +z[1], d = +z[2];
      if (!ZARLAR.includes(d)) throw new Error(`d${d} diye zar yok`);
      if (n < 1 || (adet += n) > EN_COK_ZAR) throw new Error(`En çok ${EN_COK_ZAR} zar atılır`);
      t.push({ n, d, yon });
    } else if (/^\d+$/.test(p)) t.push({ sabit: yon * Math.min(+p, 999), ad: '' });
    else if (STAT.includes(p)) t.push({ sabit: yon * mod(k?.stat?.[p]), ad: p });
    else if (p === 'PB') t.push({ sabit: yon * pb(k?.sv), ad: 'PB' });
    else if (p === 'SV' || p === 'LVL') t.push({ sabit: yon * (k?.sv || 1), ad: 'Seviye' });
    else throw new Error(`"${p}" anlaşılmadı`);
  }
  return t;
}

const d20 = (...sabit) => [{ n: 1, d: 20, yon: 1 }, ...sabit.filter(x => x.sabit)];
const S = (sabit, ad) => ({ sabit, ad });
export const TARIF = {
  stat: (k, s) => ({ ne: `${s} kontrolü`, tur: 'd20', t: d20(S(mod(k.stat[s]), s)) }),
  kurtarma: (k, s) => ({ ne: `${s} kurtarma`, tur: 'd20', t: d20(S(mod(k.stat[s]), s), S(k.kur.includes(s) ? pb(k.sv) : 0, 'PB'), S(k.kurEk + (k.kek?.[s] || 0), 'Ek')) }),
  beceri: (k, b) => { const [ad, s] = BECERI.find(x => x[0] === b); return { ne: ad, tur: 'd20', t: d20(S(mod(k.stat[s]), s), S(Math.floor(pb(k.sv) * (k.bec[ad] || 0)), 'PB'), S(k.bek?.[ad] || 0, 'Ek')) }; },
  inisiyatif: k => ({ ne: 'Initiative', tur: 'd20', t: d20(S(mod(k.stat.DEX), 'DEX'), S(k.iniEk, 'Ek')) }),
  olum: k => ({ ne: 'Ölüm zarı', tur: 'd20', olum: true, t: d20(S(k.kurEk, 'Ek')) }),
  buyu: k => ({ ne: 'Büyü saldırısı', tur: 'd20', saldiri: true, krit: 20, t: d20(S(mod(k.stat[k.buyu]), k.buyu), S(pb(k.sv), 'PB'), S(k.byEk || 0, 'Ek')) }),
  saldiri: (k, a) => ({ ne: a.ad, tur: 'd20', saldiri: true, krit: a.krit, t: d20(S(a.stat ? mod(k.stat[a.stat]) : 0, a.stat), S(a.us ? pb(k.sv) : 0, 'PB'), S(a.ek, 'Ek')) }),
  hasar: (k, a) => ({ ne: `${a.ad} hasarı`, tur: a.kurt ? 'diger' : 'hasar', alt: a.tur, min: a.min, t: [...coz(a.zar, k), S(a.hs && a.stat ? mod(k.stat[a.stat]) : 0, a.stat), S(a.hek, 'Ek')].filter(x => x.d || x.sabit) }),
  ozel: (k, o) => ({ ne: o.ad, tur: o.tur, t: coz(o.zar, k) }),
  serbest: (k, z) => { const t = coz(z, k), tek = t.filter(x => x.d); return { ne: z.trim(), tur: tek.length === 1 && tek[0].n === 1 && tek[0].d === 20 && tek[0].yon === 1 ? 'd20' : 'diger', t }; } };
export const buyuDC = k => 8 + mod(k.stat[k.buyu]) + pb(k.sv) + (k.dcEk || 0);
export const bonus = t => t.t.reduce((a, x) => a + (x.sabit || 0), 0);
// Dugmede gorunecek hasar: 1d8+3
export const kisa = t => { const z = t.t.filter(x => x.d).map((x, i) => (x.yon < 0 ? '−' : i ? '+' : '') + `${x.n}d${x.d}`).join(''), b = bonus(t); return z ? z + (b ? isaret(b) : '') : String(Math.max(0, b)); };

export function rasgele(d) { // yanli olmayan 1..d
  const ust = Math.floor(2 ** 32 / d) * d, b = new Uint32Array(1); do crypto.getRandomValues(b); while (b[0] >= ust); return b[0] % d + 1;
}

// secenek: { yon: -1|0|1, ek: 'ifade', krit: bool }  ->  yayinlanacak sonuc
export function at(tarif, k, { yon = 0, ek = '', krit = false } = {}, R = rasgele) {
  const t = [...tarif.t], zar = [], sabit = []; let toplam = 0, asil = null; const notlar = [];
  if (tarif.tur === 'd20' && ek.trim()) t.push(...coz(ek, k).map(x => x.d ? x : { ...x, ad: x.ad || 'Ek' }));
  if (krit && tarif.tur !== 'hasar') krit = false;
  if (t.reduce((a, x) => a + (x.n || 0), 0) * (krit ? 2 : 1) > EN_COK_ZAR * 2) throw new Error('Çok fazla zar');
  for (const x of t) {
    if (!x.d) { toplam += x.sabit; sabit.push([x.ad, x.sabit]); continue; }
    if (tarif.tur === 'd20' && x.d === 20 && !asil) {
      asil = Array.from({ length: (yon ? 2 : 1) }, () => {
        let s = R(20); if (s === 1 && k?.sans) { s = R(20); notlar.push(`1 geldi, şansla yeniden: ${s}`); } return { d: 20, s, y: 1 }; });
      sec20(asil, yon); zar.push(...asil); toplam += asil.find(z => !z.b).s; continue;
    }
    for (let i = 0; i < x.n * (krit ? 2 : 1); i++) {
      const s = R(x.d), g = Math.max(s, tarif.min || 1), z = { d: x.d, s, y: x.yon }; if (g !== s) z.g = g; zar.push(z); toplam += x.yon * g;
    }
  }
  const r = { v: 1, id: crypto.randomUUID(), kim: k?.ad || '', renk: k?.renk || KIZIL, ne: tarif.ne, alt: tarif.alt || '', tur: tarif.tur, yon: asil ? yon : 0, zar, sabit, toplam, krit, notlar };
  if (tarif.saldiri) r.sal = tarif.krit || 20; if (tarif.olum) r.olum = true;
  return yorumla(r);
}
function sec20(L, yon) { for (const z of L) delete z.b; if (L.length === 2) L[(L[0].s >= L[1].s) === (yon > 0) ? 1 : 0].b = 1; }
const dogal = r => r.tur === 'd20' ? r.zar.find(z => z.d === 20 && !z.b)?.s : undefined;
function yorumla(r) {
  const n = dogal(r); r.son = '';
  if (r.tur !== 'd20') r.toplam = r.tur === 'hasar' ? Math.max(0, r.toplam) : r.toplam;
  else if (r.olum) r.son = n === 20 ? 'Ayağa kalktı, 1 can' : n === 1 ? '2 kalma' : r.toplam >= 10 ? 'Başarı' : 'Kalma';
  else if (r.sal) r.son = n >= r.sal ? 'Kritik!' : n === 1 ? 'Iska' : '';
  r.isik = n === 20 || (r.sal && n >= r.sal) ? 1 : n === 1 ? -1 : 0;
  return r;
}
// Heroic Inspiration: bir zari yeniden at, yeni sonuc gecerli. Dusuk d20 her zaman dogru secim.
export function yenidenAt(e, R = rasgele) {
  const r = structuredClone(e), L = r.zar.filter(z => z.d === 20).slice(0, r.yon ? 2 : 1); if (r.tur !== 'd20' || !L.length) return null;
  const eski = L.find(z => !z.b).s, z = L.reduce((a, b) => b.s < a.s ? b : a), once = z.s; z.s = R(20); sec20(L, r.yon);
  r.toplam += L.find(x => !x.b).s - eski; r.id = crypto.randomUUID(); r.notlar = [`İlham: ${once} yerine ${z.s}`]; r.ilham = true; return yorumla(r);
}

export const kritikMi = r => !!r.sal && dogal(r) >= r.sal;
// "14 + 5 = 19" parcalari: [metin, elendi mi]
export function yaziya(r) {
  const p = [], b = r.sabit.reduce((a, x) => a + x[1], 0);
  r.zar.forEach((z, i) => p.push([(z.y < 0 ? ' − ' : i ? (z.b || r.zar[i - 1]?.b && i === 1 ? ' ' : ' + ') : '') + (z.g ? `${z.s}→${z.g}` : z.s), !!z.b]));
  if (b) p.push([`${b < 0 ? ' − ' : ' + '}${Math.abs(b)}`, false]);
  return p;
}
export const dokum = r => [r.yon > 0 ? 'Avantaj' : r.yon < 0 ? 'Dezavantaj' : '', ...r.sabit.filter(x => x[0]).map(([a, n]) => `${a} ${isaret(n)}`), ...r.notlar].filter(Boolean).join(', ');

// Baska istemciden gelen sonuc: bicimi bozuksa yok say
export function gecerli(r) {
  const s = Number.isFinite, y = (x, n = 90) => typeof x === 'string' && x.length <= n;
  return !!r && r.v === 1 && y(r.id) && y(r.kim) && y(r.ne) && y(r.alt) && y(r.son) && /^#[0-9a-f]{6}$/i.test(r.renk) && s(r.toplam)
    && Array.isArray(r.zar) && r.zar.length <= 100 && r.zar.every(z => ZARLAR.includes(z?.d) && Number.isInteger(z.s) && z.s >= 1 && z.s <= z.d && (z.g === undefined || s(z.g)))
    && Array.isArray(r.sabit) && r.sabit.length < 40 && r.sabit.every(x => Array.isArray(x) && y(x[0]) && s(x[1])) && Array.isArray(r.notlar) && r.notlar.length < 9 && r.notlar.every(x => y(x));
}
// Kisa hesap: zarlar ve toplam bonus. Dorten cok zar tek sayida toplanir
export function formul(r, hepsi) {
  const b = r.sabit.reduce((a, x) => a + x[1], 0), L = r.zar.filter(z => !z.b).map(z => z.y * (z.g || z.s)), p = [], isr = n => (p.length ? (n < 0 ? ' − ' : ' + ') : n < 0 ? '−' : '') + Math.abs(n);
  if (L.length > 4 && !hepsi) p.push(isr(L.reduce((a, x) => a + x, 0))); else for (const n of L) p.push(isr(n)); if (b) p.push(isr(b)); return p.length > 1 ? p.join('') : '';
}
// Ekranda pencerelerin ortmedigi, en az g x y boyunda yer: [x0, y0, x1, y1]. Orta bos ise ekranin tamami, hic yer yoksa null
export function bosYer(E, W, H, g, y) {
  const bos = (a, b, c, d) => E.every(([x, z, w, h]) => x >= c || x + w <= a || z >= d || z + h <= b); if (bos((W - g) / 2, H - y, (W + g) / 2, H)) return [0, 0, W, H];
  const sinir = (n, i) => [...new Set([0, n, ...E.flatMap(e => [e[i], e[i] + e[i + 2]])])].filter(v => v >= 0 && v <= n), X = sinir(W, 0), Y = sinir(H, 1); let en = null, puan = -Infinity;
  for (const a of X) for (const c of X) if (c - a >= g) for (const b of Y) for (const d of Y) if (d - b >= y && bos(a, b, c, d)) { const p = Math.min(c - a, 760) * (d - b) - 120 * Math.abs((a + c - W) / 2); if (p > puan) { puan = p; en = [a, b, c, d]; } }
  return en;
}
