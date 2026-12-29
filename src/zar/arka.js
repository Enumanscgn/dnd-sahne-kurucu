// Arka plan: odadaki herkeste gizlice acik durur. Atisi duyunca zar sahnesini acar, gecmise yazar.
import OBR from '@owlbear-rodeo/sdk';
import { ANAHTAR, KANAL, duzelt, gecerli, formul } from './kural.js';
import { oku, yaz, hat, SURE } from './depo.js';
import { paylasim } from './paylas.js';
import { ONEK, pencereAc } from './arayuz.js';
const MODAL = ANAHTAR + '/sahne';
OBR.onReady(() => {
  const h = hat(), iste = paylasim(h); let kuyruk = [], durum = 'kapali', nobet;
  const ac = async () => {
    durum = 'aciliyor';
    clearTimeout(nobet); nobet = setTimeout(sozle, 8000);
    try { await OBR.modal.open({ id: MODAL, url: `/dnd-sahne-kurucu/zar/sahne.html?v=${SURUM}`, fullScreen: true, hidePaper: true, hideBackdrop: true, disablePointerEvents: true }); } catch (e) { console.error(e); sozle(); }
  };
  // Sahne acilamazsa sonuc yine de gorunsun
  const sozle = () => { clearTimeout(nobet); durum = 'kapali'; OBR.modal.close(MODAL).catch(() => {}); for (const r of kuyruk.splice(0)) OBR.notification.show(`${r.kim} ${r.ne}: ${[formul(r), r.toplam].filter(x => x !== '').join(' = ')} ${r.son}`, 'INFO'); };
  h.onmessage = async ({ data }) => {
    if (data?.iste) iste(data.iste);
    if (data === 'hazir') { clearTimeout(nobet); durum = 'acik'; for (const r of kuyruk.splice(0)) h.postMessage(r); }
    if (data === 'bitti' && durum === 'acik') { durum = 'kapaniyor'; await OBR.modal.close(MODAL).catch(() => {}); durum = 'kapali'; if (kuyruk.length) ac(); }
  };
  OBR.broadcast.onMessage(KANAL, ({ data: r }) => {
    if (!gecerli(r)) return;
    const g = oku('gecmis', []); if (g.some(x => x.id === r.id)) return;
    yaz('gecmis', [{ ...r, an: Date.now() + (oku('ayar', {}).hizli ? 0 : durum === 'acik' ? SURE : SURE + 600) }, ...g].slice(0, 40)); h.postMessage('gecmis');
    if (durum === 'acik') h.postMessage(r); else { kuyruk.push(r); if (durum === 'kapali') ac(); }
  });
  // Gecen sefer acik kalan kucuk defterler yerine doner
  Promise.all([OBR.player.getRole(), OBR.player.getId(), OBR.room.getMetadata()]).then(async ([rol, ben, oda]) => {
    for (const id of oku('acik', [])) { const k = duzelt(oda[ONEK + id]) || (rol === 'GM' ? oku('gizli', []).find(x => x.id === id) : null); if (k && (rol === 'GM' || !k.shp || k.shp === ben)) await pencereAc(id, { kucuk: true }); }
  }).catch(console.error);
});
