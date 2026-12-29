// DM ekrani: acik sahnedeki butun canavarlar ve kagitlari. Yalniz okur, tek yazdigi sey "bu token su canavar" bilgisi.
import OBR from '@owlbear-rodeo/sdk';
import { el, cizim, dene } from '../zar/arayuz.js';
import { hat } from '../zar/depo.js';
import CANAVAR from '../canavar.json';
import { ANAHTAR, gruplar, isaret, mod, yok, hiz, parcala, satirla } from './liste.js';
import { ID, oku, yaz, kutu, pencereAc, SAG } from './pencere.js';
const $ = i => document.getElementById(i), B = document.body, STAT = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
let DETAY = {}, G = [], e, r = [0, 0, 0, 0], secili = new Set(), h, son = '';

const canS = (t, no) => el('span', { className: 'can' + (t.can === 0 ? ' dustu' : t.max && t.can <= t.max / 2 ? ' yarim' : '') + (secili.has(t.id) ? ' sec' : ''), title: `${t.ad}${t.max ? `: can ${t.can}/${t.max}${t.gec ? `, geçici ${t.gec}` : ''}` : ': Clash! canı yok'}${t.gizli ? ', oyunculara gizli' : ''}` },
  no ? el('i', {}, t.ozel ? t.ad : t.no || '•') : null, t.max ? el('b', {}, String(t.can)) : '?', t.max ? `/${t.max}` : '', t.gec ? ` +${t.gec}` : '');
const canlar = g => el('span', { className: 'canlar' }, ...g.L.map(t => canS(t, g.L.length > 1 || t.ozel)));
const metin = s => satirla(s).split('\n').filter(x => x.trim()).map(p => parcala(p).map(([a, k]) => k ? el('b', {}, a) : a));
const hamle = x => { const [ilk = [], ...ote] = metin(x.desc); return el('div', { className: 'hamle' }, el('p', {}, el('strong', {}, x.name.replace(/\.$/, '') + '. '), ...ilk), ...ote.map(p => el('p', {}, ...p))); };
const kalkan = v => el('div', { className: 'kalkan', title: 'Armor Class: isabet için geçilmesi gereken sayı' }, cizim('svg', { viewBox: '0 0 92 88', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, cizim('path', { d: 'M4 5Q46 -3 88 5V50Q86 72 46 85 6 72 4 50Z' })), el('span', {}, 'AC'), el('b', {}, String(v)));

function bagla(g, acik) {
  const i = el('input', { type: 'text', placeholder: 'Goblin Boss', ariaLabel: 'SRD canavar adı' }); i.setAttribute('list', 'adlar');
  const yap = dene(async () => { const v = i.value.trim().toLowerCase(), ad = Object.keys(DETAY).find(a => a.toLowerCase() === v); if (!ad) throw new Error('Listeden bir canavar seç'); await OBR.scene.items.updateItems(g.L.map(t => t.id), L => { for (const x of L) x.metadata[ANAHTAR] = ad; }); document.activeElement?.blur(); e = yaz({ sec: ad }); son = ''; yenile(await OBR.scene.items.getItems()); });
  i.onkeydown = x => { if (x.key === 'Enter') yap(); }; const f = el('div', { className: 'bagla' }, i, el('button', { onclick: yap }, 'Bağla'));
  return acik ? f : el('details', { className: 'degis' }, el('summary', {}, g.kaynak === 'ad' ? 'Kağıt ada göre bulundu. Yanlışsa değiştir' : 'Başka kağıt bağla'), f);
}
function kagit(g) {
  const d = g.kagit, tek = g.L.length === 1 && g.L[0], K = el('article', { className: 'kagit' }); K.dataset.k = g.k;
  if (!d) { K.append(el('h1', {}, g.ad), canlar(g), el('p', { className: 'not' }, 'Bu adda bir 2024 canavarı yok. Hangi kağıdı kullanacağını seç, bir daha sormam.'), bagla(g, true)); return K; }
  const ini = Math.max(CANAVAR[g.k]?.[2] ?? -9, mod(d.dexScore)), dl = L => (L = L.filter(x => !yok(x[1]))).length ? el('dl', {}, ...L.flatMap(([a, b]) => [el('dt', {}, a), el('dd', {}, String(b))])) : null,
    savunma = [['Zayıf', d.damageVulnerabilities], ['Dirençli', d.damageResistances], ['Etkilenmez', [d.damageImmunities, d.conditionImmunities].filter(x => !yok(x)).join('; ')]], bilgi = [['Beceri', d.skills], ['Duyular', d.senses], ['Diller', d.languages], ['Not', d.unitDesc]];
  const bol = (b, L, ek) => L?.length ? [el('h2', {}, b), ek ? el('p', { className: 'etiket' }, ek) : null, ...L.map(hamle)] : [];
  K.append(...[el('header', {}, el('div', {}, el('h1', { className: g.ad.length > 17 ? 'uzun' : '' }, g.ad), el('p', { className: 'alt1' }, [[d.unitSize, d.unitType].filter(Boolean).join(' '), d.challengeRating != null && `CR ${d.challengeRating}`].filter(Boolean).join(', '))), kalkan(tek?.ac || d.armorClass)),
    el('div', { className: 'ozet' }, canlar(g), el('span', { title: 'Initiative: sıra zarına eklenir' }, 'sıra ', el('b', {}, isaret(ini)))), hiz(d) ? el('p', { className: 'hiz' }, 'Hız ', el('b', {}, hiz(d)), ' feet') : null,
    el('table', {}, el('tr', {}, el('td', {}), ...STAT.map(s => el('th', { scope: 'col' }, s.toUpperCase()))), el('tr', {}, el('th', { scope: 'row' }, 'bonus'), ...STAT.map(s => el('td', { title: `${s.toUpperCase()} ${d[s + 'Score']}` }, isaret(mod(d[s + 'Score']))))), el('tr', {}, el('th', { scope: 'row' }, 'kurtarma'), ...STAT.map(s => { const m = mod(d[s + 'Score']), v = Number(d[s + 'Save'] ?? m); return el('td', { className: v > m ? 'usta' : '' }, isaret(v)); }))),
    dl(savunma),
    ...bol('Aksiyon', [...(d.standardActions || []), ...(d.spellActions || [])]), ...bol('Bonus aksiyon', d.bonusActions), ...bol('Reaksiyon', d.reactions), ...bol('Efsanevi aksiyon', d.legendaryActions, d.legendaryDescription), ...bol('Özellikler', d.specialAbilities), ...(bilgi.some(x => !yok(x[1])) ? [el('h2', {}, 'Bilgi'), dl(bilgi)] : []),
    el('p', { className: 'kaynak' }, g.kaynak === 'token' ? 'Kağıt Clash!\'te bu tokene yazılandan geldi.' : 'SRD 5.2.1 (2024), Wizards of the Coast, CC-BY-4.0'), bagla(g)].filter(Boolean)); return K;
}
const satir = g => { const b = el('button', { className: 'satir', onclick: () => { e = yaz({ sec: g.k }); ciz(true); } }, el('span', { className: 'ad' }, g.ad), g.L.length > 1 ? el('small', {}, `${g.L.length} tane`) : null, canlar(g)); b.setAttribute('aria-pressed', String(g.k === e.sec)); return b; };
function ciz(basa) {
  B.dataset.hal = e.hal; B.style.setProperty('--z', e.z); const ad = document.activeElement?.closest?.('.bagla'); if (ad && basa === undefined) return; // yazarken alttan cekme
  $('sayi').textContent = G.reduce((a, g) => a + g.L.length, 0); if (e.hal === 'kapali') return;
  if (!G.some(g => g.k === e.sec)) e.sec = G[0]?.k; const eski = [...document.querySelectorAll('.kagit')].map(x => [x.dataset.k, x.scrollTop]), ls = $('liste').scrollTop, genis = e.hal === 'genis';
  $('liste').replaceChildren(...(genis ? [] : G.map(satir))); $('kagitlar').replaceChildren(...(genis ? G : G.filter(g => g.k === e.sec)).map(kagit)); $('liste').scrollTop = ls;
  if (!basa) for (const [k, s] of eski) { const x = [...document.querySelectorAll('.kagit')].find(x => x.dataset.k === k); if (x) x.scrollTop = s; }
  $('genislet').title = genis ? 'Tek kağıda dön' : 'Bütün kağıtları yan yana aç'; $('genislet').setAttribute('aria-pressed', String(genis));
}
const ozet = () => JSON.stringify([G.map(g => [g.k, g.kaynak, g.L]), [...secili]]);
const yenile = L => { G = gruplar(L, DETAY); if (e.hal === 'genis' && (e.n || 2) !== G.length) boyla({ n: G.length }); const y = ozet(); if (y !== son) { son = y; ciz(); } };
function sec(L) { // haritada tikladigin tokenin kagidi one gelir
  const y = new Set(L || []); if (y.size === secili.size && [...y].every(x => secili.has(x))) return; secili = y; const g = G.find(g => g.L.some(t => y.has(t.id))); son = ozet();
  if (g && g.k !== e.sec) { e = yaz({ sec: g.k }); ciz(true); } else ciz(); if (g && e.hal === 'genis') [...document.querySelectorAll('.kagit')].find(x => x.dataset.k === g.k)?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
}
// ---- pencere
const soyle = () => h.postMessage({ pencere: 'dm', r }); // zar bos yere dussun
async function boyla(o) { e = yaz(o); r = await pencereAc(e); OBR.popover.setWidth(ID, r[2]); OBR.popover.setHeight(ID, r[3]); soyle(); }
const hal = v => async () => { const t = B.dataset.hal; if (tasindi) return; B.classList.add('gecis'); await new Promise(x => setTimeout(x, 100)); await boyla({ hal: v === 'genis' && t === 'genis' ? 'dar' : v, n: G.length }); for (let i = 0; i < 12 && Math.abs(innerWidth - r[2]) > 2; i++) await new Promise(x => setTimeout(x, 25)); ciz(true); B.classList.remove('gecis'); };
let tasindi = false;
function tut(x) { // Owlbear penceresi suruklenirken cerceve de kayar: ekran olcusuyle hesapla
  if (x.button || (x.target.closest('button,input,summary,.kagit,#liste') && !x.target.closest('#ayrac'))) return; const bx = x.screenX, by = x.screenY, [px, py] = r; let hedef = null, oran = 0, zaman = 0; const t = x.target;
  const git = async () => { zaman = 0; if (!hedef) return; const [W] = [r[0] + r[2] + (e.r ?? SAG)]; e = yaz({ r: Math.max(0, W - hedef[0] - r[2]), y: Math.max(0, hedef[1]) }); r = await pencereAc(e); soyle(); };
  const m = y => { if (!y.buttons) return u(); const dx = y.screenX - bx, dy = y.screenY - by, n = Math.hypot(dx, dy); if (!oran) { if (n < 8) return; tasindi = true; B.classList.add('tut'); oran = (Math.hypot(y.clientX - x.clientX, y.clientY - x.clientY) || n) / n; oran = Math.abs(oran - 1) < .04 ? 1 : oran; } hedef = [px + dx * oran, py + dy * oran]; zaman ||= setTimeout(git, 30); };
  const u = () => { t.removeEventListener('pointermove', m); t.removeEventListener('pointerup', u); t.removeEventListener('pointercancel', u); B.classList.remove('tut'); if (hedef) { clearTimeout(zaman); git(); } setTimeout(() => { tasindi = false; }, 60); };
  t.setPointerCapture(x.pointerId); t.addEventListener('pointermove', m); t.addEventListener('pointerup', u); t.addEventListener('pointercancel', u);
}
let solgun; const sol = v => { clearTimeout(solgun); document.documentElement.classList.toggle('solgun', v); if (v) solgun = setTimeout(sol, 8000, false); };
OBR.onReady(async () => {
  if (await OBR.player.getRole() !== 'GM') { OBR.popover.close(ID); return; }
  e = oku(); h = hat(); [DETAY, r] = await Promise.all([fetch(`../canavar-detay.json?v=${SURUM}`).then(x => x.json()), kutu(e)]);
  $('adlar').append(...Object.keys(DETAY).map(value => el('option', { value }))); secili = new Set(await OBR.player.getSelection() || []);
  $('ayrac').onclick = hal('dar'); $('kucult').onclick = hal('kapali'); $('genislet').onclick = hal('genis'); B.onpointerdown = tut;
  const zoom = f => { const z = Math.round(Math.min(1.5, Math.max(.8, e.z + f)) * 20) / 20; if (z !== e.z) boyla({ z }).then(() => ciz()); }; $('uzak').onclick = () => zoom(-.1); $('yakin').onclick = () => zoom(.1); addEventListener('wheel', x => { if (x.ctrlKey) { x.preventDefault(); zoom(x.deltaY < 0 ? .05 : -.05); } }, { passive: false });
  OBR.scene.items.onChange(yenile); OBR.player.onChange(p => sec(p.selection)); if (await OBR.scene.isReady()) yenile(await OBR.scene.items.getItems()); soyle();
  h.onmessage = ({ data }) => { if (data === 'nerede') soyle(); if (data?.sol === false) sol(false); if (data?.sol?.length) { const [a, b, c, d] = data.sol, [x, y, w, u] = r; sol(x < c && x + w > a && y < d && y + u > b); } }; addEventListener('pagehide', () => h.postMessage({ pencere: 'dm', r: null }));
});
