// Arka plan: DM'de sahnede canavar varken ekrani acik tutar, herkeste token altina can cubugu cizer.
import OBR, { buildShape, buildText } from '@owlbear-rodeo/sdk';
import { gruplar } from './liste.js';
import { ID, pencereAc } from './pencere.js';
import { CUBUK, cubuk, imza } from './cubuk.js';
const parca = (b, t, c, i, dx) => b.name('Can').layer('ATTACHMENT').attachedTo(t.id).position({ x: c.x + dx, y: c.y }).locked(true).disableHit(true).disableAttachmentBehavior(['ROTATION', 'SCALE', 'VISIBLE', 'COPY']).zIndex(1e6 + i).metadata({ [CUBUK]: { t: t.id, i: imza(c), dx } }).build();
const kur = (t, c) => { const kenar = c.h * .1, ic = c.w - 2 * kenar, dolu = ic * c.oran, k = c.solgun ? .55 : 1, kutu = (w, h, renk, o) => buildShape().shapeType('RECTANGLE').width(w).height(h).fillColor(renk).fillOpacity(o * k).strokeWidth(0);
  const L = [parca(kutu(c.w, c.h, '#120c09', .85), t, c, 0, 0)]; if (dolu > 0) L.push(parca(kutu(dolu, c.h - 2 * kenar, '#a3201a', 1), t, { ...c, y: c.y + kenar }, 1, kenar));
  if (c.yazi) L.push(parca(buildText().textType('PLAIN').plainText(c.yazi).width(c.w).height(c.h).textAlign('CENTER').textAlignVertical('MIDDLE').fontFamily('Roboto').fontWeight(700).fontSize(c.h * .78).lineHeight(1).padding(0).fillColor('#ffffff').fillOpacity(k).strokeColor('#120c09').strokeWidth(c.h * .06).strokeOpacity(k), t, c, 2, 0)); return L; };
// Cubuklari sahneyle esitler: degismeyene dokunmaz, tasinan tokenin cubugu geride kaldiysa yanina alir
async function cubuklar(L, dm) {
  const Y = OBR.scene.local, dpi = await OBR.scene.grid.getDpi(), var_ = await Y.getItems(x => !!x.metadata[CUBUK]), ist = new Map(L.map(t => [t.id, [t, cubuk(t, dpi, dm)]]).filter(([, [, c]]) => c)), sil = [], tasi = new Map(), kalan = new Set();
  for (const x of var_) { const m = x.metadata[CUBUK], v = ist.get(m.t); if (!v || imza(v[1]) !== m.i) { sil.push(x.id); continue; } kalan.add(m.t); const p = { x: v[1].x + m.dx, y: v[1].y + (m.dx ? v[1].h * .1 : 0) }; if (Math.hypot(p.x - x.position.x, p.y - x.position.y) > 1) tasi.set(x.id, p); }
  const ekle = [...ist].filter(([id]) => !kalan.has(id)).flatMap(([, [t, c]]) => kur(t, c));
  if (ekle.length) await Y.addItems(ekle); if (sil.length) await Y.deleteItems(sil); if (tasi.size) await Y.updateItems([...tasi.keys()], D => { for (const x of D) x.position = tasi.get(x.id); });
}
OBR.onReady(async () => {
  let DETAY = null, dm = false, acik = false, sira = Promise.resolve();
  const bak = L => { sira = sira.then(async () => { const hazir = await OBR.scene.isReady(); if (hazir) { L ??= await OBR.scene.items.getItems(); await cubuklar(L, dm).catch(console.error); }
    if (dm) DETAY ||= await fetch(`../canavar-detay.json?v=${SURUM}`).then(r => r.json());
    const v = dm && gruplar(hazir && L || [], DETAY).length > 0; if (v === acik) return;
    if (v) await pencereAc(); else await OBR.popover.close(ID); acik = v;
  }).catch(console.error); };
  const rol = r => { const y = r === 'GM'; if (y !== dm) { dm = y; bak(); } };
  OBR.scene.items.onChange(L => bak(L)); OBR.scene.onReadyChange(h => bak(h ? null : [])); OBR.scene.grid.onChange(() => bak()); OBR.player.onChange(p => rol(p.role)); const ilk = await OBR.player.getRole(); if (ilk === 'GM') rol(ilk); else bak();
});
