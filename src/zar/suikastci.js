// Golge Hanceri'nin 20'si: karanlikta iki goz acilir, dumanin icinden bir kapuson belirir, basini egip bakar, sonra butun golge ekrana dogru gelir ve dagilir.
// Govde, yuz, silah yok: hepsi golge. Burada yalniz kapusonun kalibi (bir kez boyanir) ve hareketi var, dumani ve isigi tema-perde.js'deki "suikast" verir.
// Birim zar yaricapi, zar (0,0)'da
import * as T from 'three';
export const ALAN = [-4, -1, 8, 7], GEL = 1.3, ORTA = [0, 2.5], BOYUN = [0, 1.7], YUZ = 3; // alan: sol, alt, en, boy. GEL: ekrana dogru atildigi an. YUZ: buyumenin merkezi
const PX = 96, ara = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a))), yum = x => x * x * (3 - 2 * x), DIS = x => 1 - (1 - x) ** 3;
// t, bas egimi, bas kaymasi, olcek
const POZ = [[-.06, 5, 0, .66], [.2, -1, .04, 1], [.5, -3, .04, 1.02], [1.0, -10, .08, 1.08], [1.24, 2, 0, .95], [1.9, 0, 0, 1.4]], EG = [DIS, yum, yum, yum, x => x * x];
export const poz = t => { let i = 0; while (i < POZ.length - 2 && t > POZ[i + 1][0]) i++; const a = POZ[i], b = POZ[i + 1], e = EG[i](ara(a[0], b[0], t)); return a.map((x, k) => x + (b[k] - x) * e); };
// uzakligi azaldikca buyur: yakin 1'den 10'a, dag 0'dan 1'e (dagilma), on: zarin ve yapragin onune gecisi
export const gelis = t => { const s = ara(GEL - .06, GEL + .6, t) ** 1.7; return { yakin: 1 / (1 - .9 * s), dag: ara(GEL + .53, GEL + 1.17, t), on: yum(ara(GEL + .1, GEL + .3, t)) }; };

// kalip: mavi kapusonun tamami, kirmizi agzinin ici, yesil kumasta isigin tutundugu kivrimlar
let tex; export function kapuson() {
  if (tex) return tex;
  const c = document.createElement('canvas'); c.width = ALAN[2] * PX; c.height = ALAN[3] * PX; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height);
  x.setTransform(PX, 0, 0, -PX, -ALAN[0] * PX, (ALAN[1] + ALAN[3]) * PX); x.lineCap = x.lineJoin = 'round'; x.globalCompositeOperation = 'lighter';
  const yol = (L, kapa = true) => { const p = new Path2D(); L.forEach((q, i) => !i ? p.moveTo(...q) : q.length === 2 ? p.lineTo(...q) : p.bezierCurveTo(...q)); if (kapa) p.closePath(); return p; };
  const DISI = yol([[.12, 5.5], [-.5, 5.36, -1.12, 4.82, -1.5, 4.02], [-1.92, 3.1, -2.0, 2.2, -2.12, 1.4], [-2.2, .8, -2.45, .1, -2.7, -.9], [2.6, -.9], [2.38, .1, 2.14, .8, 2.06, 1.4], [1.96, 2.2, 1.9, 3.1, 1.56, 3.98], [1.2, 4.78, .74, 5.34, .12, 5.5]]);
  const AGIZ = yol([[.04, 4.56], [-.5, 4.42, -.92, 3.9, -1.12, 3.2], [-1.3, 2.5, -1.16, 1.86, -.74, 1.4], [-.42, 1.04, .42, 1.04, .74, 1.4], [1.16, 1.86, 1.28, 2.5, 1.12, 3.2], [.94, 3.9, .56, 4.42, .04, 4.56]]);
  x.fillStyle = '#00f'; x.fill(DISI); x.fillStyle = '#f00'; x.fill(AGIZ);
  x.save(); x.clip(DISI); const kiv = (L, en, g) => { for (let i = 1; i <= 6; i++) { x.strokeStyle = `rgba(0,255,0,${g / 6})`; x.lineWidth = en * i / 6; x.stroke(yol(L, false)); } };
  kiv([[-.1, 5.42], [-1.0, 4.9, -1.5, 3.9, -1.72, 2.7], [-1.84, 2.0, -1.96, 1.2, -2.2, .2]], .5, .9); kiv([[-.2, 4.98], [-.98, 4.4, -1.36, 3.4, -1.42, 2.3], [-1.42, 1.7, -1.3, 1.1, -1.5, .2]], .22, .5); kiv([[.5, 5.1], [1.1, 4.4, 1.4, 3.5, 1.5, 2.4], [1.5, 1.7, 1.42, 1.1, 1.62, .2]], .2, .32); x.restore();
  tex = new T.CanvasTexture(c); tex.generateMipmaps = true; tex.minFilter = T.LinearMipmapLinearFilter; tex.colorSpace = T.NoColorSpace; return tex;
}
