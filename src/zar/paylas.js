// Kagit ayrintisi odaya sigmaz (16 kB). Oyuncunun tarayicisinda durur, DM'e yayin kanalindan parca parca gider.
import OBR from '@owlbear-rodeo/sdk';
import { ANAHTAR, duzelt } from './kural.js';
import { ayrintiDuzelt, ozet } from './kagit.js';
import { oku, yaz } from './depo.js';
import { ONEK } from './arayuz.js';
const KANAL = ANAHTAR + '/kagit', PARCA = 9000, bekle = t => new Promise(r => setTimeout(r, t));
const cevir = async (b, S) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(S)).arrayBuffer());
export const sikistir = async d => { const b = await cevir(new TextEncoder().encode(JSON.stringify(d)), new CompressionStream('deflate-raw')); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s); };
export const ac = async s => JSON.parse(new TextDecoder().decode(await cevir(Uint8Array.from(atob(s), c => c.charCodeAt(0)), new DecompressionStream('deflate-raw'))));
export const ayrintiAl = k => { const x = k?.kv && oku('kagit/' + k.id, null); return x && x.kv === k.kv ? x.d : null; };
export const ayrintiKoy = (id, d) => { const kv = ozet(d); if (!yaz('kagit/' + id, { kv, d })) throw new Error('Tarayıcı kağıdı kaydetmeye izin vermedi'); return kv; };
// h: ayni tarayicidaki pencerelere haber. Donen islev eksik kagitlari ister.
export function paylasim(h) {
  let dm = false, ben = '', oda = {}; const istendi = {}, gelen = {}, giden = {};
  const L = () => Object.entries(oda).filter(([a]) => a.startsWith(ONEK)).map(([, v]) => duzelt(v)).filter(Boolean);
  const iste = (zorla = '') => { for (const k of L()) if (k.kv && (dm || !k.shp || k.shp === ben) && !ayrintiAl(k) && (zorla === k.id || Date.now() - (istendi[k.id] || 0) > 5000)) { istendi[k.id] = Date.now(); OBR.broadcast.sendMessage(KANAL, { t: 'iste', id: k.id, kv: k.kv }, { destination: 'REMOTE' }).catch(() => {}); } };
  OBR.broadcast.onMessage(KANAL, async ({ data: m }) => {
    try {
      const k = m && L().find(k => k.id === m.id && k.kv === m.kv); if (!k) return;
      if (m.t === 'iste') { // once baskasi gonderirse sus
        const d = ayrintiAl(k); if (!d || Date.now() - (giden[k.id] || 0) < 4000) return; await bekle(Math.random() * 500); if (Date.now() - (giden[k.id] || 0) < 4000) return; giden[k.id] = Date.now();
        const s = await sikistir(d), n = Math.ceil(s.length / PARCA); if (n > 60) return; for (let i = 0; i < n; i++) { await OBR.broadcast.sendMessage(KANAL, { t: 'ver', id: k.id, kv: k.kv, i, n, p: s.slice(i * PARCA, (i + 1) * PARCA) }, { destination: 'REMOTE' }); await bekle(120); }
      }
      if (m.t === 'ver' && m.n <= 60 && typeof m.p === 'string') {
        giden[k.id] = Date.now(); if (ayrintiAl(k) || !(dm || !k.shp || k.shp === ben)) return; const a = k.id + k.kv, g = gelen[a] ??= []; g[m.i] = m.p; if (Object.keys(g).length < m.n) return; delete gelen[a];
        const d = ayrintiDuzelt(await ac(g.join(''))); if (ozet(d) !== k.kv) return; ayrintiKoy(k.id, d); h.postMessage({ kagit: k.id });
      }
    } catch (e) { console.error(e); }
  });
  const degisti = m => { oda = m; iste(); };
  Promise.all([OBR.player.getRole(), OBR.player.getId(), OBR.room.getMetadata()]).then(([r, i, m]) => { dm = r === 'GM'; ben = i; degisti(m); });
  OBR.room.onMetadataChange(degisti); OBR.party.onChange(() => iste()); OBR.player.onChange(p => { dm = p.role === 'GM'; iste(); });
  return iste;
}
