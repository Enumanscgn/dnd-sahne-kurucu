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
    if (x.layer !== 'CHARACTER') continue; const m = x.metadata || {}, tur = m[BIZ + '/tur'], mon = m[C('isMonster')]; if (tur === 'oyuncu') continue;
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
// Masada aranan sayilar kalin: +10, DC 17, 13 (2d6 + 6)
export const parcala = s => String(s || '').split(/(\d+ \(\d+d\d+(?:\s*[+−-]\s*\d+)?\)|\d+d\d+(?:\s*[+−-]\s*\d+)?|DC \d+|(?<![\w)])[+]\d+)/).map((p, i) => [p, i % 2 === 1]).filter(p => p[0]);
// Buyu listesi tek satir gelir: her kullanim hakki kendi satirinda dursun
export const satirla = s => String(s || '').replace(/ (At Will|\d+\/Day(?: Each)?):/g, '\n$1:');
