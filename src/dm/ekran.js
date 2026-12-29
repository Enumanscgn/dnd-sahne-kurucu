// DM ekrani: acik sahnedeki butun canavarlar ve kagitlari. Can, canavar ve karakter bagi tokene yazilir.
import OBR from '@owlbear-rodeo/sdk';
import { el, cizim, dene, ekran, gonder } from '../zar/arayuz.js';
import { hat, oku as zarOku, SURE } from '../zar/depo.js';
import { at, coz, kritikMi } from '../zar/kural.js';
import CANAVAR from '../canavar.json';
import { canDegis, canVer, BIZ } from '../cekirdek.js';
import { KAR, oyuncuGrubu, oyuncuOlur } from './oyuncu.js';
import { karakterler } from './kagitlar.js';
import { ANAHTAR, gruplar, isaret, mod, yok, hiz, zarla, dolum, beceriler, d20, satirla } from './liste.js';
import { ID, oku, yaz, kutu, pencereAc, SAG } from './pencere.js';
const $ = i => document.getElementById(i), B = document.body, STAT = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
let DETAY = {}, G = [], e, r = [0, 0, 0, 0], secili = new Set(), h, son = '', yon = 0, krit = false, mesgul = false, canId = null, oda = {};

const canS = (t, no) => { // cana basinca kagitta hasar ve iyilesme kutusu acilir
  const ne = `${t.ad}${t.max ? `: can ${t.can}/${t.max}${t.gec ? `, geçici ${t.gec}` : ''}. Değiştirmek için bas` : ': canı yok'}${t.gizli ? ', oyunculara gizli' : ''}`, ic = [no ? el('i', {}, t.ozel ? t.ad : t.no || '•') : null, t.max ? el('b', {}, String(t.can)) : '?', t.max ? `/${t.max}` : '', t.gec ? ` +${t.gec}` : ''], c = 'can' + (t.can === 0 ? ' dustu' : t.max && t.can <= t.max / 2 ? ' yarim' : '') + (secili.has(t.id) ? ' sec' : '') + (t.id === canId ? ' acik' : '');
  return t.max ? el('button', { className: c, title: ne, onclick: x => { x.stopPropagation(); const g = G.find(g => g.L.some(y => y.id === t.id)); canId = canId === t.id && g?.k === e.sec ? null : t.id; if (g && g.k !== e.sec) e = yaz({ sec: g.k }); ciz(); const n = $('canN'); if (n) { n.scrollIntoView({ block: 'nearest', inline: 'nearest' }); n.focus(); n.select(); } } }, ...ic) : el('span', { className: c, title: ne }, ...ic);
};
const canYaz = yon => dene(async () => {
  const n = Math.min(9999, Math.abs(parseInt($('canN').value, 10) || 0)); if (!n || !canId) return; let s = null, ad = ''; $('canN').value = '';
  await OBR.scene.items.updateItems([canId], L => { for (const x of L) { s = canDegis(x.metadata, yon * n); ad = x.metadata['com.battle-system.clash/clash_unitName'] || x.name; } });
  if (s?.dustu) OBR.notification.show(`${ad} 0 cana düştü`, 'WARNING'); yenile(await OBR.scene.items.getItems()); $('canN')?.focus();
});
function canKutu(g) {
  const t = g.L.find(t => t.id === canId && t.max); if (!t) return null;
  return el('div', { className: 'canK' }, g.L.length > 1 || t.ozel ? el('span', {}, t.ad) : null, el('input', { id: 'canN', type: 'number', min: 0, inputMode: 'numeric', placeholder: 'Kaç', ariaLabel: `${t.ad} için miktar`, onkeydown: x => { if (x.key === 'Enter') canYaz(-1)(); if (x.key === 'Escape') { canId = null; x.target.blur(); ciz(); } } }), el('button', { className: 'birinci', title: 'Candan düş (Enter)', onclick: canYaz(-1) }, 'Hasar'), el('button', { title: 'Can ekle', onclick: canYaz(1) }, 'İyileş'));
}
const canlar = g => el('span', { className: 'canlar' }, ...g.L.map(t => canS(t, g.L.length > 1 || t.ozel)));
// ---- atis: Zar Paneli'nin hattina gonderir, zari o cizer. Kirmizi sayi basilir
const kim = g => { const L = g.L.filter(t => secili.has(t.id)); return (L.length === 1 ? L[0] : g.L.length === 1 ? g.L[0] : g).ad.slice(0, 60); };
const atisYap = dene(async (g, x) => {
  if (mesgul) return; const { ifade, ...t } = x, T = ifade ? { ...t, t: coz(ifade) } : t; mesgul = true; setTimeout(() => { mesgul = false; }, 350);
  const s = at(T, { ad: kim(g) }, { yon: T.tur === 'd20' ? yon : 0, krit }); s.gizli = e.gizli !== false; await gonder(s);
  if (s.tur === 'd20') modYaz(0, false); if (kritikMi(s)) setTimeout(() => modYaz(yon, true), zarOku('ayar', {}).hizli ? 0 : SURE); // kritikte hasar zarlari iki kat, sonraki d20'ye kadar
});
function modYaz(y, k) { yon = y; krit = k; for (const b of document.querySelectorAll('#atis [data-y]')) b.setAttribute('aria-pressed', String(+b.dataset.y === y)); $('kritik').checked = k; B.classList.toggle('krit', k); }
const zr = (g, m, x) => el('button', { className: 'zr' + (x.tur === 'hasar' ? ' hs' : ''), title: `${kim(g)}: ${x.ne} zarını at${x.tur === 'd20' ? ' (d20)' : ''}`, onclick: () => atisYap(g, x) }, m);
const parca = (g, L) => L.map(([m, x]) => !x ? m : x === 'b' ? el('b', {}, m) : zr(g, m, x));
const hamle = g => x => {
  const P = satirla(x.desc).split('\n').filter(s => s.trim()), d = dolum(x.name); let once = ''; const S = P.map(s => { const n = zarla(x.name, once + s); let k = once.length; const R = []; for (const [m, z] of n) { if (k >= m.length) { k -= m.length; continue; } R.push([k ? m.slice(k) : m, z]); k = 0; } once += s + ' '; return R; });
  return el('div', { className: 'hamle' }, el('p', {}, el('strong', {}, x.name.replace(/\.$/, '') + '. '), ...(d ? [zr(g, 'doldu mu?', d), ' '] : []), ...parca(g, S[0] || [])), ...S.slice(1).map(p => el('p', {}, ...parca(g, p))));
};
const kalkan = v => el('div', { className: 'kalkan', title: 'Armor Class: isabet için geçilmesi gereken sayı' }, cizim('svg', { viewBox: '0 0 92 88', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, cizim('path', { d: 'M4 5Q46 -3 88 5V50Q86 72 46 85 6 72 4 50Z' })), el('span', {}, 'AC'), el('b', {}, String(v)));

function bagla(g, acik) {
  const i = el('input', { type: 'text', placeholder: 'Goblin Boss', ariaLabel: 'SRD canavar adı' }); i.setAttribute('list', 'adlar');
  const yap = dene(async () => { const v = i.value.trim().toLowerCase(), ad = Object.keys(DETAY).find(a => a.toLowerCase() === v); if (!ad) throw new Error('Listeden bir canavar seç'); await OBR.scene.items.updateItems(g.L.map(t => t.id), L => { for (const x of L) x.metadata[ANAHTAR] = ad; }); document.activeElement?.blur(); e = yaz({ sec: ad }); son = ''; yenile(await OBR.scene.items.getItems()); });
  i.onkeydown = x => { if (x.key === 'Enter') yap(); }; const f = el('div', { className: 'bagla' }, i, el('button', { onclick: yap }, 'Bağla'));
  return acik ? f : el('details', { className: 'degis' }, el('summary', {}, g.kaynak === 'ad' ? 'Kağıt ada göre bulundu. Yanlışsa değiştir' : 'Başka kağıt bağla'), f);
}
// ---- oyuncular: kagittaki can tokene islenir, bagi olmayan karakter burada baglanir
const canavarlar = () => new Set(G.filter(g => !g.oyuncu).flatMap(g => g.L.map(t => t.id)));
const tokenBagla = k => dene(async () => {
  const S = secili.size === 1 ? await OBR.scene.items.getItems([...secili]) : []; if (!S.length) throw new Error(`Önce haritada ${k.ad} tokenini seç`); if (!oyuncuOlur(S[0], canavarlar())) throw new Error('Seçtiğin token oyuncu tokeni değil');
  await OBR.scene.items.updateItems(x => x.id === S[0].id || x.metadata[KAR] === k.id, L => { for (const x of L) if (x.id === S[0].id) { x.metadata[KAR] = k.id; x.metadata[BIZ + '/tur'] = 'oyuncu'; } else delete x.metadata[KAR]; }); son = ''; yenile(await OBR.scene.items.getItems());
});
function canGir(t) { // kagidinda can yazmayan karakter
  const i = el('input', { type: 'number', min: 1, placeholder: 'En çok can', ariaLabel: `${t.ad} için en çok can` }), yap = dene(async () => { const n = Math.min(999, Math.abs(parseInt(i.value, 10) || 0)); if (!n) return; await OBR.scene.items.updateItems([t.id], L => { for (const x of L) canVer(x.metadata, x.id, t.ad, n); }); document.activeElement?.blur(); son = ''; yenile(await OBR.scene.items.getItems()); });
  i.onkeydown = x => { if (x.key === 'Enter') yap(); }; return el('div', { className: 'bagla' }, i, el('button', { onclick: yap }, 'Kaydet'));
}
function oyuncuKagit(g) {
  const K = el('article', { className: 'kagit' }); K.dataset.k = g.k;
  K.append(el('h1', {}, g.ad), ...g.L.flatMap(t => [el('div', { className: 'kisi' }, el('strong', {}, t.ad), t.max && t.ac && t.kagit ? el('span', {}, 'AC ', el('b', {}, String(t.ac))) : '', t.max ? canS({ ...t, ozel: false }, false) : ''), t.id === canId ? canKutu({ L: [{ ...t, ozel: false }] }) || '' : '', ...(t.max ? [] : [el('p', { className: 'not' }, t.bekle ? 'Kağıdı oyuncunun tarayıcısında. Odaya girince canı kendiliğinden gelir.' : 'Kağıdında can yazmıyor. Elle yaz.'), t.bekle ? '' : canGir(t)])]),
    ...(g.bos.length ? [el('h2', {}, 'Tokeni bulunamadı'), el('p', { className: 'not' }, 'Haritada karakterin tokenini seç, sonra adının yanındaki düğmeye bas.'), ...g.bos.map(k => el('div', { className: 'kisi' }, el('strong', {}, k.ad), el('button', { onclick: tokenBagla(k) }, 'Seçili tokene bağla')))] : []),
    el('p', { className: 'kaynak' }, 'En çok can ve AC karakter kağıdından gelir. Oyuncu kağıdını yenileyince burası da yenilenir.')); return K;
}
function kagit(g) {
  if (g.oyuncu) return oyuncuKagit(g);
  const d = g.kagit, tek = g.L.length === 1 && g.L[0], K = el('article', { className: 'kagit' }); K.dataset.k = g.k;
  if (!d) { K.append(el('h1', {}, g.ad), canlar(g), canKutu(g) || '', el('p', { className: 'not' }, 'Bu adda bir 2024 canavarı yok. Hangi kağıdı kullanacağını seç, bir daha sormam.'), bagla(g, true)); return K; }
  const ini = Math.max(CANAVAR[g.k]?.[2] ?? -9, mod(d.dexScore)), dl = L => (L = L.filter(x => !yok(x[1]))).length ? el('dl', {}, ...L.flatMap(([a, b]) => [el('dt', {}, a), el('dd', {}, ...[b].flat())])) : null,
    savunma = [['Zayıf', d.damageVulnerabilities], ['Dirençli', d.damageResistances], ['Etkilenmez', [d.damageImmunities, d.conditionImmunities].filter(x => !yok(x)).join('; ')]], bilgi = [['Beceri', yok(d.skills) ? '' : parca(g, beceriler(d.skills))], ['Duyular', d.senses], ['Diller', d.languages], ['Not', d.unitDesc]];
  const bol = (b, L, ek) => L?.length ? [el('h2', {}, b), ek ? el('p', { className: 'etiket' }, ek) : null, ...L.map(hamle(g))] : [];
  K.append(...[el('header', {}, el('div', {}, el('h1', { className: g.ad.length > 17 ? 'uzun' : '' }, g.ad), el('p', { className: 'alt1' }, [[d.unitSize, d.unitType].filter(Boolean).join(' '), d.challengeRating != null && `CR ${d.challengeRating}`].filter(Boolean).join(', '))), kalkan(tek?.ac || d.armorClass)),
    el('div', { className: 'ozet' }, canlar(g), el('span', { title: 'Initiative: sıra zarına eklenir' }, 'sıra ', zr(g, isaret(ini), d20('Initiative', ini, 'DEX')))), canKutu(g), hiz(d) ? el('p', { className: 'hiz' }, 'Hız ', el('b', {}, hiz(d)), ' feet') : null,
    el('table', {}, el('tr', {}, el('td', {}), ...STAT.map(s => el('th', { scope: 'col' }, s.toUpperCase()))), el('tr', {}, el('th', { scope: 'row' }, 'bonus'), ...STAT.map(s => el('td', { title: `${s.toUpperCase()} ${d[s + 'Score']}` }, zr(g, isaret(mod(d[s + 'Score'])), d20(`${s.toUpperCase()} kontrolü`, mod(d[s + 'Score']), s.toUpperCase()))))), el('tr', {}, el('th', { scope: 'row' }, 'kurtarma'), ...STAT.map(s => { const m = mod(d[s + 'Score']), v = Number(d[s + 'Save'] ?? m); return el('td', { className: v > m ? 'usta' : '' }, zr(g, isaret(v), d20(`${s.toUpperCase()} kurtarma`, v, s.toUpperCase()))); }))),
    dl(savunma),
    ...bol('Aksiyon', [...(d.standardActions || []), ...(d.spellActions || [])]), ...bol('Bonus aksiyon', d.bonusActions), ...bol('Reaksiyon', d.reactions), ...bol('Efsanevi aksiyon', d.legendaryActions, d.legendaryDescription), ...bol('Özellikler', d.specialAbilities), ...(bilgi.some(x => !yok(x[1])) ? [el('h2', {}, 'Bilgi'), dl(bilgi)] : []),
    el('p', { className: 'kaynak' }, g.kaynak === 'token' ? 'Kağıt Clash!\'te bu tokene yazılandan geldi.' : 'SRD 5.2.1 (2024), Wizards of the Coast, CC-BY-4.0'), bagla(g)].filter(Boolean)); return K;
}
const satir = g => { const ad = el('button', { className: 'ad' }, g.ad), b = el('div', { className: 'satir', onclick: () => { e = yaz({ sec: g.k }); ciz(true); } }, ad, g.L.length > 1 && !g.oyuncu ? el('small', {}, `${g.L.length} tane`) : null, canlar(g)); b.classList.toggle('secik', g.k === e.sec); ad.setAttribute('aria-pressed', String(g.k === e.sec)); return b; };
function ciz(basa) {
  const cn = $('canN'), cv = cn?.value, cf = cn && document.activeElement === cn; if (canId && !G.some(g => g.L.some(t => t.id === canId))) canId = null;
  B.dataset.hal = e.hal; B.style.setProperty('--z', e.z); const ad = document.activeElement?.closest?.('.bagla'); if (ad && basa === undefined) return; // yazarken alttan cekme
  $('sayi').textContent = G.reduce((a, g) => a + (g.oyuncu ? 0 : g.L.length), 0); if (e.hal === 'kapali') return;
  if (!G.some(g => g.k === e.sec)) e.sec = (G.find(g => !g.oyuncu) || G[0])?.k; const eski = [...document.querySelectorAll('.kagit')].map(x => [x.dataset.k, x.scrollTop]), ls = $('liste').scrollTop, genis = e.hal === 'genis';
  $('liste').replaceChildren(...(genis ? [] : G.map(satir))); $('kagitlar').replaceChildren(...(genis ? G : G.filter(g => g.k === e.sec)).map(kagit)); $('liste').scrollTop = ls;
  if (!basa) for (const [k, s] of eski) { const x = [...document.querySelectorAll('.kagit')].find(x => x.dataset.k === k); if (x) x.scrollTop = s; }
  if (cn && $('canN')) { $('canN').value = cv; if (cf) $('canN').focus({ preventScroll: true }); }
  $('genislet').title = genis ? 'Tek kağıda dön' : 'Bütün kağıtları yan yana aç'; $('genislet').setAttribute('aria-pressed', String(genis));
}
const ozet = () => JSON.stringify([G.map(g => [g.k, g.kaynak, g.L, g.bos]), [...secili]]);
const yenile = L => { G = gruplar(L, DETAY); const o = oyuncuGrubu(L, karakterler(oda), canavarlar()); if (o) G.unshift(o); if (e.hal === 'genis' && (e.n || 2) !== G.length) boyla({ n: G.length }); const y = ozet(); if (y !== son) { son = y; ciz(); } };
function sec(L) { // haritada tikladigin tokenin kagidi one gelir
  const y = new Set(L || []); if (y.size === secili.size && [...y].every(x => secili.has(x))) return; secili = y; const g = G.find(g => g.L.some(t => y.has(t.id))); son = ozet();
  if (g && g.k !== e.sec) { e = yaz({ sec: g.k }); ciz(true); } else ciz(); if (g && e.hal === 'genis') [...document.querySelectorAll('.kagit')].find(x => x.dataset.k === g.k)?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
}
// ---- pencere
const soyle = () => h.postMessage({ pencere: 'dm', r }); // zar bos yere dussun
async function boyla(o) { e = yaz(o); r = await pencereAc(e); OBR.popover.setWidth(ID, r[2]); OBR.popover.setHeight(ID, r[3]); soyle(); }
const hal = v => async () => { const t = B.dataset.hal; if (tasindi) return; B.classList.add('gecis'); await new Promise(x => setTimeout(x, 100)); await boyla({ hal: v === 'genis' && t === 'genis' ? 'dar' : v, n: G.length }); for (let i = 0; i < 12 && Math.abs(innerWidth - r[2]) > 2; i++) await new Promise(x => setTimeout(x, 25)); ciz(true); B.classList.remove('gecis'); };
let tasindi = false, olcu = '';
// Owlbear acilirken harita alani once kucuk olculur: olcu degisince pencereyi yeniden yerlestir
const olc = async () => { const y = (await ekran()).join(); if (y === olcu || tasindi) return; olcu = y; await boyla({}); };
function tut(x) { // Owlbear penceresi suruklenirken cerceve de kayar: ekran olcusuyle hesapla
  if (x.button || (x.target.closest('button,input,summary,.kagit,#liste') && !x.target.closest('#ayrac'))) return; const bx = x.screenX, by = x.screenY, [px, py] = r; let hedef = null, oran = 0, zaman = 0; const t = x.target;
  const git = async () => { zaman = 0; if (!hedef) return; const W = r[0] + r[2] + Math.max(SAG, e.r ?? SAG); e = yaz({ r: Math.max(SAG, W - hedef[0] - r[2]), y: Math.max(0, hedef[1]) }); r = await pencereAc(e); soyle(); };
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
  for (const b of document.querySelectorAll('#atis [data-y]')) b.onclick = () => modYaz(+b.dataset.y, krit); $('kritik').onchange = x => modYaz(yon, x.target.checked); $('gizli').checked = e.gizli !== false; $('gizli').onchange = x => { e = yaz({ gizli: x.target.checked }); }; modYaz(0, false);
  const zoom = f => { const z = Math.round(Math.min(1.5, Math.max(.8, e.z + f)) * 20) / 20; if (z !== e.z) boyla({ z }).then(() => ciz()); }; $('uzak').onclick = () => zoom(-.1); $('yakin').onclick = () => zoom(.1); addEventListener('wheel', x => { if (x.ctrlKey) { x.preventDefault(); zoom(x.deltaY < 0 ? .05 : -.05); } }, { passive: false });
  const bastan = async () => { if (await OBR.scene.isReady()) yenile(await OBR.scene.items.getItems()); }; oda = await OBR.room.getMetadata(); OBR.room.onMetadataChange(m => { oda = m; bastan(); });
  OBR.scene.items.onChange(yenile); OBR.player.onChange(p => sec(p.selection)); if (await OBR.scene.isReady()) yenile(await OBR.scene.items.getItems()); soyle(); await olc(); setInterval(olc, 1500);
  h.onmessage = ({ data }) => { if (data === 'nerede') soyle(); if (data?.kagit) bastan(); if (data?.sol === false) sol(false); if (data?.sol?.length) { const [a, b, c, d] = data.sol, [x, y, w, u] = r; sol(x < c && x + w > a && y < d && y + u > b); } }; addEventListener('pagehide', () => h.postMessage({ pencere: 'dm', r: null }));
});
