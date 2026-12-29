// Owlbear'dan bagimsiz kisim: listeyi okuma, token ve canavar eslestirme, oge uretme
import CANAVAR from './canavar.json';
export const SMOKE = 'com.battle-system.smoke', CLASH = 'com.battle-system.clash', BIZ = 'io.github.enumanscgn.sahne';
const TR = { iskelet: 'skeleton', zombi: 'zombie', kurt: 'wolf', haydut: 'bandit', muhafiz: 'guard', nobetci: 'guard', orumcek: 'spider', sican: 'rat', fare: 'rat', ayi: 'bear', ejderha: 'dragon', ork: 'orc', hayalet: 'ghost', vampir: 'vampire', kurtadam: 'werewolf', koylu: 'human commoner', dev: 'giant', buyucu: 'mage', rahip: 'priest', sovalye: 'knight', yilan: 'snake', kedi: 'cat', kopek: 'dog', at: 'riding horse', soylu: 'noble', casus: 'spy', tarikatci: 'cultist', trol: 'troll', yarasa: 'bat', domuz: 'boar' };
export const sade = s => (s || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const cevir = s => sade(s).split(' ').map(k => TR[k] || k).join(' ');
const TUR = { oyuncu: 'oyuncu', kahraman: 'oyuncu', dost: 'dost', npc: 'dost', dusman: 'dusman' };
// "3 zombi", "oyuncu Işıl = Elf Ranger Bow can=12 ac=14 gorus=60", "Kırık Diş = Goblin Fighter Sword | Goblin Boss"
export function satirOku(l) {
  let r = l.trim(); if (!r || r.startsWith('#')) return null; const o = { adet: 1, tur: 'dusman' };
  r = r.replace(/(?:^|\s)(can|ac|gorus|görüş|boy|x|y)\s*=\s*([\d.]+)/gi, (_, k, v) => { o[sade(k)] = +v; return ' '; }).trim();
  const t = r.match(/^([^\s:]+)\s*:?\s+/); if (t && TUR[sade(t[1])]) { o.tur = TUR[sade(t[1])]; r = r.slice(t[0].length); }
  const n = r.match(/^(\d+)\s*(?:x|tane|adet)?\s+/i); if (n) { o.adet = Math.min(30, +n[1]); r = r.slice(n[0].length); }
  let [sol, stat] = r.split('|').map(x => x.trim()); const e = sol.indexOf('='); if (e > 0) { o.ad = sol.slice(0, e).trim(); sol = sol.slice(e + 1).trim(); }
  o.token = sol; if (stat) o.stat = stat; return o.token ? o : null;
}
const KELIME = s => ' ' + s + ' ', govde = n => n.split(' - ').pop(), OZEL = ['giant', 'dire', 'winter', 'swarm', 'mount', 'dragon', 'huge', 'warhorse', 'vampire', 'zombie', 'skeleton', 'tarrasque', 'titan', 'ancient', 'adult', 'young', 'bloater', 'pile', 'crawling', 'plague', 'ogre', 'minotaur', 'severed', 'kobold'];
const boyut = t => { const m = t.name.match(/\b(\d+)x(\d+)\b/i), g = t.image?.width && t.grid?.dpi ? Math.max(t.image.width, t.image.height) / t.grid.dpi : 1; return Math.max(m ? Math.max(+m[1], +m[2]) : 1, g > 2.6 ? Math.round(g) : 1); };
const puan = (t, q) => { const n = sade(govde(t.name)), w = q.split(' '); return (n.startsWith(w[0]) ? 0 : 3) + (/\d/.test(q) ? 0 : Math.max(0, boyut(t) - 1) * 2) + OZEL.filter(k => KELIME(n).includes(KELIME(k)) && !w.includes(k)).length * 4; };
const enIyi = (L, q) => { const p = L.map(t => puan(t, q)), m = Math.min(...p); return L.filter((_, i) => p[i] === m); };
export function tokenBul(ad, kut) {
  const a = sade(ad), b = cevir(ad), tam = kut.filter(t => sade(t.name) === a || sade(govde(t.name)) === a); if (tam.length) return tam;
  for (const q of new Set([b, a])) {
    const w = q.split(' '), L = kut.filter(t => w.every(k => KELIME(sade(t.name)).includes(' ' + k + ' '))); if (L.length) return enIyi(L, q);
    const M = kut.filter(t => w.every(k => k.length > 2 && sade(t.name).includes(k))); if (M.length) return enIyi(M, q);
  }
  return [];
}
// tam yoksa en cok kelimesi tutan
export function yakinBul(ad, kut) {
  const w = cevir(ad).split(' ').filter(k => k.length > 2); let m = 0, L = [];
  for (const t of kut) { const n = KELIME(sade(t.name)), k = w.filter(x => n.includes(' ' + x + ' ')).length; if (k > m) { m = k; L = [t]; } else if (k && k === m) L.push(t); }
  return L.length ? enIyi(L, w.join(' ')) : [];
}
export function statBul(ad) {
  const q = cevir(ad), L = Object.keys(CANAVAR), n = L.map(x => [x, sade(x)]);
  const h = n.find(([, s]) => s === q) || n.find(([, s]) => s === q + ' warrior') || n.find(([, s]) => s.startsWith(q + ' ')) || n.filter(([, s]) => KELIME(q).includes(KELIME(s))).sort((x, y) => y[1].length - x[1].length)[0]
    || (q.split(' ').length > 1 ? n.find(([, s]) => s === q.split(' ')[0] + ' warrior') || n.find(([, s]) => s === q.split(' ')[0]) : null);
  return h ? { ad: h[0], can: CANAVAR[h[0]][0], ac: CANAVAR[h[0]][1] } : null;
}
const kimlik = () => crypto.randomUUID();
// Clash! kagidi. Kaydi olmayan tokende alanlar bos kalir, uydurma deger yazilmaz
const BOS = { unitSize: '', unitType: '', alignment: '', unitDesc: '', damageVulnerabilities: '', damageResistances: '', damageImmunities: '', conditionImmunities: '', skills: '', senses: '', languages: '', challengeRating: '', experiencePoints: '', legendaryDescription: '',
  ...Object.fromEntries(['str', 'dex', 'con', 'int', 'wis', 'cha'].flatMap(k => [[k + 'Score', ''], [k + 'Save', '']])), speedWalk: 0, speedFly: 0, speedClimb: 0, speedBurrow: 0, speedSwim: 0, specialAbilities: [], standardActions: [], bonusActions: [], reactions: [], legendaryActions: [], spellActions: [], spellList: [] };
export function kagit(d, oyuncu) {
  const k = { ...structuredClone(BOS), ...structuredClone(d || {}) }; delete k.maxHP; delete k.armorClass;
  if (!d && !oyuncu) k.specialAbilities = [{ name: 'Kağıt yok', desc: 'Bu tokenin SRD 5.2.1 (2024) karşılığı bulunamadı.' }];
  return Object.fromEntries(Object.entries(k).map(([a, v]) => [`${CLASH}/clash_${a === 'legendaryDescription' ? 'legendaryDesc' : a}`, v]));
}
// Yalniz birebir ad: "Skeleton 2" -> Skeleton, "Goblin" -> Goblin Warrior
export function statTam(ad) { const q = cevir((ad || '').replace(/\s+\d+$/, '')); return Object.keys(CANAVAR).find(x => sade(x) === q) || Object.keys(CANAVAR).find(x => sade(x) === q + ' warrior') || null; }
// Sahnedeki tokenin kagidini 2024'e cevirir. Bizim koydugumuz tokenin can ve AC'sine dokunmaz, Clash! Import'undan gelen 2014 degerlerini duzeltir
export function kagitYenile(m, ad, detay) {
  const K1 = k => `${CLASH}/clash_${k}`; if (!m[K1('id')] || m[BIZ + '/tur'] === 'oyuncu') return null;
  const s = m[BIZ + '/canavar'] || statTam(m[K1('unitName')]) || statTam(ad), d = s && detay[s]; if (!d) return { yok: true };
  if (!m[BIZ + '/canavar'] && m[K1('strScore')] !== undefined) {
    const eski = Number(m[K1('maxHP')]) || 0, can = Number(m[K1('currentHP')]) || 0; m[K1('maxHP')] = d.maxHP; m[K1('armorClass')] = d.armorClass; m[K1('currentHP')] = can >= eski ? d.maxHP : Math.min(can, d.maxHP);
  }
  Object.assign(m, kagit(d), { [BIZ + '/canavar']: s }); return { ad: s };
}
export function oge(t, o, ad, konum, kisi) {
  const id = kimlik(), z = new Date().toISOString(), meta = { [BIZ + '/tur']: o.tur }, C = k => `${CLASH}/${k}`;
  if (o.can) Object.assign(meta, { [C('clash')]: true, [C('clash_id')]: id, [C('clash_initiative')]: 1, [C('clash_currentHP')]: o.can, [C('clash_maxHP')]: o.can, [C('clash_tempHP')]: 0, [C('clash_armorClass')]: o.ac || 10, [C('clash_unitName')]: ad, [C('clash_isMonster')]: o.tur === 'dusman' }, kagit(o.kagit, o.tur === 'oyuncu'), o.srd ? { [BIZ + '/canavar']: o.srd } : {});
  if (o.tur === 'oyuncu' || o.gorus) Object.assign(meta, { [SMOKE + '/hasVision']: true, [SMOKE + '/visionRange']: String(o.gorus || 60) });
  const b = o.boy || 1;
  return { id, type: 'IMAGE', name: ad, image: t.image, grid: t.grid, text: { richText: [{ type: 'paragraph', children: [{ text: '' }] }], plainText: o.tur === 'dusman' ? '' : ad, type: 'PLAIN', style: { padding: 8, fontFamily: 'Roboto', fontSize: 24, fontWeight: 700, textAlign: 'CENTER', textAlignVertical: 'BOTTOM', fillColor: 'white', fillOpacity: 1, strokeColor: 'black', strokeOpacity: 1, strokeWidth: 4, lineHeight: 1.5, ...(t.text?.style || {}) }, width: 'AUTO', height: 'AUTO' }, textItemType: 'LABEL',
    createdUserId: kisi, zIndex: Date.now(), lastModified: z, lastModifiedUserId: kisi, locked: false, visible: o.tur !== 'dusman', metadata: meta, position: konum, rotation: 0, scale: { x: (t.scale?.x || 1) * b, y: (t.scale?.y || 1) * b }, layer: 'CHARACTER' };
}
// liste -> {ogeler, eksik, ozet}. yer(o,i): o turunden i. siradaki kare (hucre)
export function hazirla(liste, kut, kisi, yer, dpi = 150, detay = {}) {
  const ogeler = [], serbest = [], eksik = [], ozet = [], say = { oyuncu: 0, dost: 0, dusman: 0 }, adlar = {};
  for (const h of liste) {
    const o = { adet: 1, tur: 'dusman', ...h }; let T = tokenBul(o.token, kut), yerine = ''; if (!T.length) { T = yakinBul(o.token, kut); if (T.length) yerine = o.token; } if (!T.length) { eksik.push(o.token); continue; }
    const bas = Math.floor(Math.random() * T.length); if (yerine) T = [T[bas]];
    let s = null; if (!o.can && o.tur !== 'oyuncu') { const t1 = statBul(govde(T[0].name).replace(/\b\d+x\d+\b/i, '')), t2 = statBul(o.token); s = (o.stat && statBul(o.stat)) || (t2 && sade(t2.ad) === cevir(o.token) ? t2 : null) || (t1 && t2 && sade(t1.ad).includes(sade(t2.ad)) ? t1 : t2 || t1); if (s) { o.can = s.can; o.ac = o.ac || s.ac; } }
    if (!s && o.tur !== 'oyuncu') { const x = (o.stat && statBul(o.stat)?.ad) || statTam(o.token) || statTam(govde(T[0].name).replace(/\b\d+x\d+\b/i, '')); if (x) o.srd = x; } else if (s) o.srd = s.ad;
    if (o.srd) o.kagit = detay[o.srd];
    const kok = o.ad || (o.tur === 'dusman' && s ? s.ad : o.token);
    for (let i = 0; i < o.adet; i++) {
      adlar[kok] = (adlar[kok] || 0) + 1; const ad = o.ad && o.adet === 1 ? o.ad : `${kok} ${adlar[kok]}`;
      const p = o.x != null && o.y != null ? { x: o.x + (i % 3), y: o.y + Math.floor(i / 3) } : yer(o.tur, say[o.tur]++);
      const yeni = oge(T[(bas + i) % T.length], o, ad, { x: (p.x + .5) * dpi, y: (p.y + .5) * dpi }, kisi); ogeler.push(yeni); if (o.x == null || o.y == null) serbest.push(yeni);
    }
    ozet.push(`${o.adet} ${kok}${o.can ? ` (can ${o.can}, AC ${o.ac || 10})` : ' (can yok)'}${o.can && o.tur !== 'oyuncu' ? (o.kagit ? `, kağıt: ${o.srd}` : ', kağıt yok') : ''}${yerine ? `, "${yerine}" yok, yerine ${govde(T[0].name)}` : ''}`);
  }
  return { ogeler, serbest, eksik, ozet };
}
function cizgi(P, ad, renk, ek, kisi, dpi) {
  const z = new Date().toISOString();
  return { id: kimlik(), type: 'CURVE', name: `Vision Line (${ad})`, points: P.map(p => ({ x: p.x * dpi, y: p.y * dpi })), style: { fillColor: '#000000', fillOpacity: 0, strokeColor: renk, strokeOpacity: 1, strokeWidth: 8, strokeDash: [], tension: 0, closed: false },
    createdUserId: kisi, zIndex: Date.now(), lastModified: z, lastModifiedUserId: kisi, locked: true, visible: false, position: { x: 0, y: 0 }, rotation: 0, scale: { x: 1, y: 1 }, layer: 'POINTER', metadata: { [BIZ + '/duvar']: true, [SMOKE + '/isVisionLine']: true, [SMOKE + '/blocking']: true, [SMOKE + '/doubleSided']: true, ...ek } };
}
export function duvarlar(u, kisi, dpi = 150) {
  return [...(u.line_of_sight || []).filter(l => l.length > 1).map(l => cizgi(l, 'Line', '#000000', {}, kisi, dpi)),
    ...(u.portals || []).map(p => cizgi(p.bounds, 'Door', '#4de600', { [SMOKE + '/isDoor']: true, ...(p.closed ? {} : { [SMOKE + '/doorOpen']: true, [SMOKE + '/disabled']: true }) }, kisi, dpi)),
    ...(u.dnd_pencere || []).map(b => cizgi(b, 'Window', '#ADD8E6', { [SMOKE + '/isWindow']: true }, kisi, dpi))];
}
const K = k => `${CLASH}/clash_${k}`, sayi = v => Number(v) || 0;
export const canOku = m => sayi(m[K('maxHP')]) > 0 ? { can: sayi(m[K('currentHP')]), max: sayi(m[K('maxHP')]), gec: sayi(m[K('tempHP')]) } : null;
// n < 0 hasar, n > 0 iyilesme. Gecici can once gider.
export function canDegis(m, n) {
  const c = canOku(m); if (!c) return null; let { can, max, gec } = c;
  if (n < 0) { const e = Math.min(gec, -n); gec -= e; can = Math.max(0, can + n + e); } else can = Math.max(can, Math.min(max, can + n));
  m[K('currentHP')] = can; m[K('tempHP')] = gec; return { can, max, gec, dustu: c.can > 0 && can === 0 };
}
export function canVer(m, id, ad, max) { const ac = m[K('armorClass')] || 10; Object.assign(m, m[K('strScore')] === undefined ? kagit(null, true) : {}, { [CLASH + '/clash']: true, [K('id')]: m[K('id')] || id, [K('initiative')]: m[K('initiative')] || 1, [K('currentHP')]: max, [K('maxHP')]: max, [K('tempHP')]: 0, [K('armorClass')]: ac, [K('unitName')]: m[K('unitName')] || ad, [K('isMonster')]: m[K('isMonster')] ?? false }); }
// Hepsini (X,Y) karesinden baslayan tek blokta dizer: oyuncu, dost, dusman; her grup yeni satirda, buyuk tokene gore yer ayirir
export function diz(ogeler, X, Y, dpi = 150, en = 8) {
  let y = Y;
  for (const g of ['oyuncu', 'dost', 'dusman']) {
    let x = X, boy = 0;
    for (const o of ogeler.filter(q => (q.metadata[BIZ + '/tur'] || 'oyuncu') === g)) {
      const b = Math.max(1, Math.round(Math.max((o.image.width || 0) * o.scale.x, (o.image.height || 0) * o.scale.y) / (o.grid.dpi || dpi)));
      if (x > X && x + b > X + en) { x = X; y += boy; boy = 0; }
      o.position = { x: (x + b / 2) * dpi, y: (y + b / 2) * dpi }; x += b; boy = Math.max(boy, b);
    }
    if (boy) y += boy + 1;
  }
  return ogeler;
}

// Acik sahnedeki haritalardan .uvtt ile ayni en-boy oranindaki
export const haritaSec = (L, u) => { const w = u.resolution.map_size, o = w.x / w.y; return L.find(x => Math.abs(x.image.width / x.image.height / o - 1) < .01) || null; };
export const haritaOgesi = (s, ad, kisi) => ({ id: kimlik(), type: 'IMAGE', name: ad, image: s.image, grid: s.grid, text: s.text, textItemType: s.textItemType, createdUserId: kisi, zIndex: Date.now(), lastModified: new Date().toISOString(), lastModifiedUserId: kisi, locked: true, visible: true, metadata: {}, position: { x: 0, y: 0 }, rotation: 0, scale: { x: 1, y: 1 }, layer: 'MAP' });
// Resmin sol ustu 0,0, bir karesi bir sahne karesi olur: duvarlar tam oturur
export function oturt(x, u) { x.grid = { offset: { x: 0, y: 0 }, dpi: x.image.width / u.resolution.map_size.x }; x.position = { x: 0, y: 0 }; x.rotation = 0; x.scale = { x: 1, y: 1 }; x.locked = true; }
// Ogeleri tek mesaja sigacak gruplara boler
export function parcala(L, adet = 10, bayt = 30000) { const C = []; let p = [], n = 0; for (const o of L) { const k = JSON.stringify(o).length; if (p.length && (p.length >= adet || n + k > bayt)) { C.push(p); p = []; n = 0; } p.push(o); n += k; } if (p.length) C.push(p); return C; }
