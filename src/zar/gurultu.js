// Zarin icindeki duman, damar ve catlaklar icin yan yana dosenebilen 3 boyutlu gurultu. r, g, a: duman. b: catlak (kirik cizgisinde 0)
import * as T from 'three';
import { tohum } from './fizik.js';
let doku;
export function gurultu(N = 48) {
  if (doku) return doku; const V = new Uint8Array(N ** 3 * 4), R = tohum('duman');
  for (const [k, kat] of [[0, [4, 8, 16]], [1, [3, 6, 12]], [3, [2, 4, 8]]]) {
    const top = new Float32Array(N ** 3); let g = 1;
    for (const P of kat) { // P gozlu, uclari birbirini tutan kafes
      const K = Float32Array.from({ length: P ** 3 }, R), ek = Array.from({ length: N }, (_, i) => { const x = i / N * P, a = Math.floor(x), f = x - a; return [a, (a + 1) % P, f * f * (3 - 2 * f)]; });
      for (let z = 0, n = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, n++) {
        const [a, b, f] = ek[x], [c, d, h] = ek[y], [e, i, j] = ek[z], s = (q, r) => K[r * P * P + q * P + a] * (1 - f) + K[r * P * P + q * P + b] * f;
        top[n] += g * ((s(c, e) * (1 - h) + s(d, e) * h) * (1 - j) + (s(c, i) * (1 - h) + s(d, i) * h) * j);
      } g *= .5; }
    let en = 9, cok = -9; for (const t of top) { en = Math.min(en, t); cok = Math.max(cok, t); } for (let n = 0; n < top.length; n++) V[n * 4 + k] = (top[n] - en) / (cok - en) * 255;
  }
  const P = 5, K = Array.from({ length: P ** 3 }, () => [R(), R(), R()]), q = i => (i + P) % P;
  for (let z = 0, n = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, n++) {
    const X = x / N * P, Y = y / N * P, Z = z / N * P, a = Math.floor(X), b = Math.floor(Y), c = Math.floor(Z); let f1 = 9, f2 = 9;
    for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const p = K[(q(c + k) * P + q(b + j)) * P + q(a + i)], u = Math.hypot(a + i + p[0] - X, b + j + p[1] - Y, c + k + p[2] - Z); if (u < f1) { f2 = f1; f1 = u; } else if (u < f2) f2 = u; }
    V[n * 4 + 2] = Math.min(1, (f2 - f1) * 1.6) * 255;
  }
  doku = new T.Data3DTexture(V, N, N, N); doku.wrapS = doku.wrapT = doku.wrapR = T.RepeatWrapping; doku.minFilter = doku.magFilter = T.LinearFilter; doku.needsUpdate = true; return doku;
}
