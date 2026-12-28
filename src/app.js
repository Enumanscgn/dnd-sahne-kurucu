import OBR, { buildSceneUpload, buildImageUpload } from '@owlbear-rodeo/sdk';
import { BIZ, SMOKE, satirOku, hazirla, duvarlar, tokenBul } from './cekirdek.js';
const $ = i => document.getElementById(i), DPI = 150;
const oku = (k, y) => { try { return JSON.parse(localStorage.getItem(k)) ?? y; } catch { return y; } };
let kut = oku('kut', []), ekip = oku('ekip', []), harita = null;
const saklaKut = () => { try { localStorage.setItem('kut', JSON.stringify(kut)); } catch { bildir('Token listesi tarayıcıya sığmadı', 'ERROR'); } };
const bildir = (m, t = 'SUCCESS') => OBR.notification.show(m, t);
const sayac = () => { $('ks').textContent = kut.length ? `${kut.length} token tanıyorum` : 'Henüz token tanıtmadın'; $('es').textContent = ekip.length ? ekip.map(x => x.name).join(', ') : 'Ekip kayıtlı değil'; $('eekle').disabled = !ekip.length; };
const yaz = (el, r) => { el.replaceChildren(...[...r.ozet.map(x => ['+ ' + x, '']), ...r.eksik.map(x => [`Bulamadım: ${x}`, 'yok'])].map(([m, c]) => { const d = document.createElement('div'); d.textContent = m; d.className = c; return d; })); };
const listeOku = m => m.split(/\n|,(?=\s*\d|\s*[a-zçğıöşü])/i).map(satirOku).filter(Boolean);
const kenar = (w, h) => (t, i) => t === 'dusman' ? { x: w + 1 + Math.floor(i / Math.max(h, 1)) * 2, y: i % Math.max(h, 1) } : { x: (t === 'oyuncu' ? -2 : -4), y: i };
async function guvenli(b, f) { b.disabled = true; try { await f(); } catch (e) { bildir('Olmadı: ' + (e?.message || e?.error?.message || e), 'ERROR'); console.error(e); } finally { b.disabled = false; sayac(); } }
async function ekle(ogeler) { for (let i = 0; i < ogeler.length; i += 10) await OBR.scene.items.addItems(ogeler.slice(i, i + 10)); }
function ekipOgeleri(yer, dpi) { return ekip.map((x, i) => { const p = yer('oyuncu', i); return { ...structuredClone(x), id: crypto.randomUUID(), position: { x: (p.x + .5) * dpi, y: (p.y + .5) * dpi }, attachedTo: undefined }; }).map(x => { for (const k of Object.keys(x.metadata)) if (k.endsWith('/clash_id')) x.metadata[k] = x.id; return x; }); }
async function haritaAc(f) {
  const u = JSON.parse(await f.text()); if (!u.resolution || !u.image) throw new Error('Bu dosya harita değil, .uvtt dosyasını seç');
  const b = Uint8Array.from(atob(u.image), c => c.charCodeAt(0)), mime = b[0] === 0x52 ? 'image/webp' : b[0] === 0x89 ? 'image/png' : 'image/jpeg', ad = u.dnd_ad || f.name.replace(/\.[^.]+$/, '');
  harita = { u, ad, resim: new File([b], ad + '.' + mime.split('/')[1], { type: mime }) };
  const w = u.resolution.map_size; $('hb').textContent = `${ad}, ${w.x}x${w.y}, ${(u.line_of_sight || []).length} duvar, ${(u.portals || []).length} kapı`;
  $('hl').value = (u.dnd_tokenler || []).map(t => typeof t === 'string' ? t : [t.tur, t.adet, t.ad ? t.ad + ' =' : '', t.token, t.stat ? '| ' + t.stat : '', ...['can', 'ac', 'gorus', 'boy', 'x', 'y'].filter(k => t[k] != null).map(k => `${k}=${t[k]}`)].filter(x => x != null && x !== '').join(' ')).join('\n');
  $('hk').hidden = false;
}
async function kur() {
  const { u, ad, resim } = harita, w = u.resolution.map_size, ben = OBR.player.id, y = kenar(w.x, w.y), r = hazirla(listeOku($('hl').value), kut, ben, y, DPI);
  const E = $('he').checked ? ekipOgeleri(y, DPI) : []; yaz($('ho'), r);
  const s = buildSceneUpload().name(ad).gridScale('5ft').fogFilled(u.dnd_sis !== false).baseMap(buildImageUpload(resim).dpi(u.resolution.pixels_per_grid).name(ad).build()).items([...duvarlar(u, ben, DPI), ...E, ...r.ogeler]).build();
  await OBR.assets.uploadScenes([s]); bildir(`${ad}: sahne hazır${r.eksik.length ? `, ${r.eksik.length} token bulunamadı` : ''}`, r.eksik.length ? 'WARNING' : 'SUCCESS');
}
async function sahneyeEkle(uret) {
  if (!await OBR.scene.isReady()) throw new Error('Önce bir sahne aç');
  const dpi = await OBR.scene.grid.getDpi(), gw = await OBR.viewport.getWidth(), gh = await OBR.viewport.getHeight(), m = await OBR.viewport.inverseTransformPoint({ x: gw / 2, y: gh / 2 });
  const X = Math.round(m.x / dpi) - 3, Y = Math.round(m.y / dpi) - 2; let n = 0; return uret(() => ({ x: X + n % 6, y: Y + Math.floor(n++ / 6) }), dpi);
}
// Bizim kurdugumuz sahnede DM duvarlardan gecebilsin (oyuncular gecemez)
async function duvarGec(hazir) {
  if (!hazir) return; const k = SMOKE + '/passWallsGM'; if ((await OBR.scene.getMetadata())[k] !== undefined) return;
  if ((await OBR.scene.items.getItems(x => Object.keys(x.metadata).some(m => m.startsWith(BIZ)))).length) await OBR.scene.setMetadata({ [k]: true });
}
OBR.onReady(async () => {
  if (await OBR.player.getRole() !== 'GM') { document.body.textContent = 'Bu eklenti DM için.'; return; }
  OBR.contextMenu.create({ id: BIZ + '/can', icons: [{ icon: '/dnd-sahne-kurucu/can.svg', label: 'Can', filter: { roles: ['GM'], every: [{ key: 'layer', value: 'CHARACTER' }] } }], embed: { url: '/dnd-sahne-kurucu/can.html?v=' + SURUM, height: 104 } });
  OBR.scene.onReadyChange(duvarGec); OBR.scene.isReady().then(duvarGec).catch(console.error);
  sayac(); $('hf').onchange = e => e.target.files[0] && guvenli($('kur'), () => haritaAc(e.target.files[0]));
  const al = $('birak'); al.ondragover = e => { e.preventDefault(); al.classList.add('ust'); }; al.ondragleave = () => al.classList.remove('ust'); al.ondrop = e => { e.preventDefault(); al.classList.remove('ust'); const f = e.dataTransfer.files[0]; if (f) guvenli($('kur'), () => haritaAc(f)); };
  // Owlbear sayfasindan dosya alma (Claude tarayicidan yuklerken kullanir)
  addEventListener('message', e => { if (e.origin === 'https://www.owlbear.rodeo' && e.data?.sahneKurucu instanceof File) guvenli($('kur'), () => haritaAc(e.data.sahneKurucu)); });
  $('kur').onclick = e => guvenli(e.currentTarget, kur);
  $('tekle').onclick = e => guvenli(e.currentTarget, async () => { const r = await sahneyeEkle((y, d) => hazirla(listeOku($('tl').value), kut, OBR.player.id, y, d)); yaz($('to'), r); await ekle(r.ogeler); await duvarGec(true); if (r.ogeler.length) bildir(`${r.ogeler.length} token eklendi`); else bildir('Eklenecek token bulamadım', 'WARNING'); });
  $('ekaydet').onclick = e => guvenli(e.currentTarget, async () => { const s = await OBR.player.getSelection(); if (!s?.length) throw new Error('Önce haritada oyuncu tokenlerini seç'); const L = (await OBR.scene.items.getItems(s)).filter(x => x.type === 'IMAGE' && x.layer === 'CHARACTER'); if (!L.length) throw new Error('Seçtiklerin karakter değil'); ekip = L; localStorage.setItem('ekip', JSON.stringify(ekip)); bildir(`Ekip kaydedildi: ${L.length} kişi`); });
  $('eekle').onclick = e => guvenli(e.currentTarget, async () => { const L = await sahneyeEkle((y, d) => ekipOgeleri(y, d)); await ekle(L); bildir('Ekip eklendi'); });
  $('tanit').onclick = e => guvenli(e.currentTarget, async () => { const L = await OBR.assets.downloadImages(true, undefined, 'CHARACTER'); if (!L.length) return; const m = new Map(kut.map(t => [t.name, t])); for (const x of L) m.set(x.name, { name: x.name, image: x.image, grid: x.grid, scale: x.scale }); kut = [...m.values()]; saklaKut(); bildir(`${L.length} token tanıtıldı, toplam ${kut.length}`); });
  $('ara').oninput = e => { const q = e.target.value.trim(), L = q ? tokenBul(q, kut) : []; $('aso').textContent = q ? (L.length ? `${L.length} sonuç: ${L.slice(0, 12).map(t => t.name.split(' - ').pop()).join(', ')}` : 'Yok') : ''; };
});
window.__kur = { get kut() { return kut; } };
