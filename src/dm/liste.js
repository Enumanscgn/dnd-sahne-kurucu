// Owlbear'dan bagimsiz kisim: sahnedeki tokenlerden canavar gruplari ve kagitlari
import { BIZ, CLASH, statTam, canOku, sade } from '../cekirdek.js';
export const ANAHTAR = BIZ + '/canavar';
const C = k => `${CLASH}/clash_${k}`, govde = s => (s || '').split(' - ').pop().replace(/\b\d+x\d+\b/i, '').replace(/[\s_#]*\d+\s*$/, '').trim();
const dolu = v => Array.isArray(v) && v.length > 0;
const HAMLE = ['standardActions', 'bonusActions', 'reactions', 'legendaryActions', 'specialAbilities'];
const ALAN = ['unitSize', 'unitType', 'alignment', 'speedWalk', 'speedFly', 'speedClimb', 'speedBurrow', 'speedSwim', ...['str', 'dex', 'con', 'int', 'wis', 'cha'].flatMap(s => [s + 'Score', s + 'Save']), 'damageVulnerabilities', 'damageResistances', 'damageImmunities', 'conditionImmunities', 'skills', 'senses', 'languages', 'challengeRating', 'unitDesc', 'spellActions', ...HAMLE];
// Numan'in Clash!'te elle yazdigi canavar: kagit tokenin kendisinden okunur
const tokenden = m => HAMLE.some(k => dolu(m[C(k)]) && m[C(k)][0]?.name !== 'Kağıt yok') ? { ...Object.fromEntries(ALAN.map(k => [k, m[C(k)]])), maxHP: m[C('maxHP')], armorClass: m[C('armorClass')], legendaryDescription: m[C('legendaryDesc')] } : null;
// -> [{k, ad, kagit, kaynak: 'srd'|'ad'|'token'|null, L: [{id, ad, no, can, max, gec, gizli}]}]
export function gruplar(items, DETAY) {
  const G = new Map();
  for (const x of items) {
    if (x.layer !== 'CHARACTER') continue; const m = x.metadata || {}, tur = m[BIZ + '/tur'], mon = m[C('isMonster')]; if (tur === 'oyuncu' || m[BIZ + '/karakter']) continue;
    const ad = (m[C('unitName')] || x.text?.plainText || x.name || '').trim(), etiketli = mon === true || tur === 'dusman' || tur === 'dost'; let k = DETAY[m[ANAHTAR]] ? m[ANAHTAR] : null, kaynak = 'srd';
    if (!k && mon === false && !etiketli) continue;
    if (!k) for (const a of [ad, x.name]) { const s = statTam(govde(a)); if (s && DETAY[s]) { k = s; kaynak = 'ad'; break; } }
    const kendi = k ? null : tokenden(m);
    if (!etiketli && (!k || (kaynak === 'ad' && /humanoid/i.test(DETAY[k].unitType || '')))) continue; // isaretsiz insan tokeni oyuncu olabilir
    const kagit = k ? DETAY[k] : kendi, gk = k || '?' + (govde(ad) || ad || 'Adsız'), g = G.get(gk) || { k: gk, ad: k || gk.slice(1), kagit, kaynak: k ? kaynak : kendi ? 'token' : null, L: [] };
    if (kaynak === 'srd' && k) g.kaynak = 'srd'; const c = canOku(m); g.L.push({ id: x.id, ad, no: /(\d+)\s*$/.exec(ad)?.[1] || '', ozel: sade(govde(ad)) !== sade(g.ad), ac: m[C('armorClass')], gizli: !x.visible, ...(c || {}) }); G.set(gk, g);
  }
  const cr = g => { const [a, b] = String(g.kagit?.challengeRating ?? 0).split('/').map(Number); return b ? a / b : a || 0; };
  for (const g of G.values()) g.L.sort((a, b) => a.ad.localeCompare(b.ad, 'tr', { numeric: true }));
  return [...G.values()].sort((a, b) => cr(b) - cr(a) || a.ad.localeCompare(b.ad, 'tr'));
}
export const isaret = n => (n = Number(n) || 0) < 0 ? '−' + -n : '+' + n, mod = s => Math.floor(((Number(s) || 10) - 10) / 2);
export const yok = s => !s || /^(none|unskilled|undefined|-|—)\.?$/i.test(String(s).trim());
export const hiz = d => [['speedWalk', ''], ['speedFly', 'uçar '], ['speedClimb', 'tırmanır '], ['speedSwim', 'yüzer '], ['speedBurrow', 'kazar ']].filter(([k]) => +d[k] > 0).map(([k, a]) => a + d[k]).join(', ');
// Hamle metnini parcalar: [metin, null | 'b' | atis tarifi]. Isabet: "Attack Roll: +10" ya da "+5 to hit". Zar: "13 (2d6 + 6)" ya da "1d6"
const D20 = (n, ad) => [{ n: 1, d: 20, yon: 1 }, ...(n ? [{ sabit: n, ad }] : [])], sayi = s => +String(s).replace(/[−–]/, '-');
export const d20 = (ne, n, ad = '') => ({ ne, tur: 'd20', t: D20(Number(n) || 0, ad) });
export function zarla(ad, s) {
  const R = [], ne = ad.replace(/\s*\(.*$/, '').replace(/\.$/, '').slice(0, 60); let son = 0; s = String(s || '');
  for (const m of s.matchAll(/((?:Attack Roll|Attack):?\s*)([+−–-]\d+)|([+−–-]\d+)(?= to hit)|\d+ \((\d+d\d+(?:\s*[+−–-]\s*\d+)?)\)|(\d*d\d+(?:\s*[+−–-]\s*\d+)?)(?![\w])|DC \d+/g)) {
    const bas = m.index + (m[1]?.length || 0), x = m[0].slice(m[1]?.length || 0), vur = m[2] || m[3], ifade = (m[4] || m[5])?.replace(/[−–]/g, '-').replace(/\s/g, ''); if (bas > son) R.push([s.slice(son, bas), null]); son = bas + x.length;
    if (vur) { R.push([x, { ne, tur: 'd20', saldiri: true, krit: 20, t: D20(sayi(vur), '') }]); continue; } if (!ifade) { R.push([x, 'b']); continue; }
    const once = s.slice(0, m.index), a = /Attack|to hit/.test(once), hasar = /^,? ?([A-Z][a-z]+) damage/.exec(s.slice(son)), kritik = a && !!hasar && !/Failure:|Saving Throw|at the (start|end)/.test(once.slice(once.search(/Attack|to hit/)));
    R.push([x, { ne: hasar ? `${ne} hasarı` : ne, alt: hasar?.[1] || '', tur: kritik ? 'hasar' : 'diger', ifade }]);
  }
  if (son < s.length) R.push([s.slice(son), null]); return R;
}
// "Fire Breath (Recharge 5–6)": tur basinda d6
export function dolum(ad) { const m = /Recharge (\d)(?:[–−-]6)?\)/.exec(ad); return m && { ne: `${ad.replace(/\s*\(.*$/, '')} doldu mu`, alt: +m[1] < 6 ? `${m[1]} ve üstü gelirse doldu` : '6 gelirse doldu', tur: 'diger', ifade: '1d6' }; }
export const beceriler = s => String(s || '').split(/([A-Z][A-Za-z ]+? [+−–-]\d+)/).filter(Boolean).map(p => { const m = /^(.+) ([+−–-]\d+)$/.exec(p); return m ? [p, d20(m[1], sayi(m[2]))] : [p, null]; });
// Buyu listesi tek satir gelir: her kullanim hakki kendi satirinda dursun
export const satirla = s => String(s || '').replace(/ (At Will|\d+\/Day(?: Each)?):/g, '\n$1:');
