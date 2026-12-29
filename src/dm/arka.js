// Arka plan: DM'de sahnede canavar varken ekrani acik tutar. Oyuncularda hicbir sey acmaz.
import OBR from '@owlbear-rodeo/sdk';
import { gruplar } from './liste.js';
import { ID, pencereAc } from './pencere.js';
OBR.onReady(async () => {
  let DETAY = null, dm = false, acik = false, sira = Promise.resolve();
  const bak = L => { sira = sira.then(async () => {
    if (dm) DETAY ||= await fetch(`../canavar-detay.json?v=${SURUM}`).then(r => r.json());
    const v = dm && gruplar(L ?? (await OBR.scene.isReady() ? await OBR.scene.items.getItems() : []), DETAY).length > 0; if (v === acik) return;
    if (v) await pencereAc(); else await OBR.popover.close(ID); acik = v;
  }).catch(console.error); };
  const rol = r => { const y = r === 'GM'; if (y !== dm) { dm = y; bak(); } };
  OBR.scene.items.onChange(L => bak(L)); OBR.scene.onReadyChange(h => bak(h ? null : [])); OBR.player.onChange(p => rol(p.role)); rol(await OBR.player.getRole());
});
