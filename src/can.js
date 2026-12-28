import OBR from '@owlbear-rodeo/sdk';
import { canOku, canDegis, canVer } from './cekirdek.js';
const $ = i => document.getElementById(i); let sec = [];
const sayi = () => Math.min(9999, Math.abs(parseInt($('n').value, 10) || 0));
async function ciz() {
  const s = await OBR.player.getSelection(); sec = s?.length ? (await OBR.scene.items.getItems(s)).filter(x => x.layer === 'CHARACTER') : [];
  const v = sec.map(x => canOku(x.metadata)).filter(Boolean); $('var').hidden = !v.length; $('yok').hidden = !!v.length;
  $('d').textContent = !v.length ? 'Canı yok' : sec.length === 1 ? `Can ${v[0].can}/${v[0].max}${v[0].gec ? ` (+${v[0].gec})` : ''}` : `${v.length} token seçili`;
}
async function uygula(n) {
  if (!n || !sec.length) return; const dusen = [];
  await OBR.scene.items.updateItems(sec.map(x => x.id), L => { dusen.length = 0; for (const x of L) if (canDegis(x.metadata, n)?.dustu) dusen.push(x.name); });
  $('n').value = ''; if (dusen.length) OBR.notification.show(`${dusen.join(', ')} 0 cana düştü`, 'WARNING'); await ciz();
}
const dene = f => async () => { try { await f(); } catch (e) { OBR.notification.show('Can değişmedi: ' + (e?.message || e?.error?.message || e), 'ERROR'); } };
OBR.onReady(async () => {
  if (await OBR.player.getRole() !== 'GM') return; await ciz(); OBR.player.onChange(ciz); OBR.scene.items.onChange(ciz);
  $('h').onclick = dene(() => uygula(-sayi())); $('i').onclick = dene(() => uygula(sayi()));
  $('n').onkeydown = e => { if (e.key === 'Enter') dene(() => uygula(-sayi()))(); };
  for (const b of document.querySelectorAll('[data-n]')) b.onclick = dene(() => uygula(+b.dataset.n));
  $('v').onclick = dene(async () => { const m = Math.abs(parseInt($('m').value, 10) || 0); if (!m) return; await OBR.scene.items.updateItems(sec.map(x => x.id), L => { for (const x of L) canVer(x.metadata, x.id, x.name, m); }); await ciz(); });
});
