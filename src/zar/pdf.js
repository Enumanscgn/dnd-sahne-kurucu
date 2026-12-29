// Buyuk oldugu icin yalniz PDF birakilinca yuklenir
import * as P from 'pdfjs-dist/legacy/build/pdf.mjs';
import { alanlar, kagittan } from './kagit.js';
P.GlobalWorkerOptions.workerSrc = new URL(`pdf-isci.js?v=${SURUM}`, import.meta.url).href;
export async function oku(dosya) {
  if (dosya.size > 3e7) throw new Error('Dosya çok büyük');
  let b; try { b = await P.getDocument({ data: new Uint8Array(await dosya.arrayBuffer()), isEvalSupported: false, enableXfa: false }).promise; } catch { throw new Error('Bu dosya PDF olarak açılamadı'); }
  try { return kagittan(await alanlar(b)); } finally { b.destroy?.(); }
}
