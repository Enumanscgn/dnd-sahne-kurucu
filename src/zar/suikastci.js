// Golge Hanceri'nin 20'si: karanliktan firlayip zari kesip gecen kapusonlu golge. Eklemleri anahtar pozlardan, dizi ve dirsegi iki kemikli cozumden,
// pelerini ipler halinde sarkan bir kumastan gelir. Resmi tuvale cizilir, isigini tema-perde.js'deki "suikast" verir.
// Birim zar yaricapi, zar (0,0)'da. Kanallar: a govde, r ton (pelerin koyu, beden acik), g kivrim, b celik
import * as T from 'three';
export const ALAN = [-7.5, -2.2, 15, 9.6], KES = .42; // sol, alt, en, boy; kesigin parladigi an
const PX = 80, D = Math.PI / 180, ara = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a))), yum = x => x * x * (3 - 2 * x);
// t, kalca x y, govde egimi, bas, on ayak x y aci, arka ayak x y aci, hancerli el (omuzdan aci, uzaklik), namlu acisi, obur el (aci, uzaklik)
const POZ = [
  [-.05, -7.6, 1.2, 50, 8, -6.2, .1, -10, -9.3, .3, -60, 188, 1.3, 170, 330, 1.1],
  [.05, -1.9, 1.75, 62, 10, .3, .75, 15, -4.7, 1.0, -75, 262, 1.4, 285, 215, 1.1],
  [.12, 2.9, 1.3, 46, 4, 4.9, -.45, 0, .4, -.3, -48, 350, 1.5, 362, 205, 1.3],
  [.3, 3.4, .92, 50, 4, 5.2, -.5, 0, .8, -.42, -44, 366, 1.53, 384, 202, 1.4],
  [1.2, 3.46, .98, 47, 6, 5.2, -.5, 0, .86, -.42, -44, 363, 1.52, 379, 204, 1.38],
  [1.5, 3.4, .98, 30, 2, 4.75, -.5, 0, 1.7, -.42, -52, 326, 1.5, 296, 222, 1.2],
  [3.4, 3.4, .9, 24, -2, 4.75, -.5, 0, 1.75, -.42, -54, 322, 1.48, 292, 228, 1.2]];
const poz = t => { let i = 0; while (i < POZ.length - 2 && t > POZ[i + 1][0]) i++; const a = POZ[i], b = POZ[i + 1], u = ara(a[0], b[0], t), e = i < 2 ? u : i === 2 ? 1 - (1 - u) ** 3 : yum(u); return a.map((x, k) => x + (b[k] - x) * e); };
// iki kemik: kok ile uc arasindaki eklem. yon: hangi yana bukulur
const eklem = ([ax, ay], [bx, by], l1, l2, yon) => { const dx = bx - ax, dy = by - ay, d = Math.min(l1 + l2 - .01, Math.hypot(dx, dy) || .01), c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), f = Math.atan2(dy, dx) + yon * Math.acos(Math.max(-1, Math.min(1, c))); return [ax + Math.cos(f) * l1, ay + Math.sin(f) * l1]; };

export function suikastci() {
  const c = document.createElement('canvas'); c.width = ALAN[2] * PX; c.height = ALAN[3] * PX; const x = c.getContext('2d'), tex = new T.CanvasTexture(c); tex.generateMipmaps = true; tex.minFilter = T.LinearMipmapLinearFilter; tex.colorSpace = T.NoColorSpace;
  const IP = 10, DG = 12; let ip = null, son = null, art = 0; x.setTransform(PX, 0, 0, -PX, -ALAN[0] * PX, (ALAN[1] + ALAN[3]) * PX); x.lineJoin = x.lineCap = 'round';
  const boya = (r, g = 0, b = 0) => { x.fillStyle = x.strokeStyle = `rgb(${r},${g},${b})`; }, yol = L => { x.beginPath(); L.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); };
  // incelen uzuv
  const uzuv = (a, b, ra, rb) => { const f = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, u = Math.cos(f), v = Math.sin(f); yol([[a[0] + u * ra, a[1] + v * ra], [b[0] + u * rb, b[1] + v * rb], [b[0] - u * rb, b[1] - v * rb], [a[0] - u * ra, a[1] - v * ra]]); for (const [p, r] of [[a, ra], [b, rb]]) { x.beginPath(); x.arc(p[0], p[1], r, 0, 7); x.fill(); } };
  const yerel = (p, aci, f) => { x.save(); x.translate(p[0], p[1]); x.rotate(aci); f(); x.restore(); };
  const egri = L => { x.beginPath(); x.moveTo(...L[0]); for (let i = 1; i < L.length; i += 3) x.bezierCurveTo(...L[i], ...L[i + 1], ...L[i + 2]); x.closePath(); x.fill(); };
  const bacak = (k, ay, aci) => { const bil = [ay[0] - .12 * Math.cos(aci), ay[1] + .2 - .1 * Math.sin(aci)], d = eklem(k, bil, 1.16, 1.18, 1); uzuv(k, d, .29, .185); uzuv(d, bil, .185, .105); yerel(bil, aci, () => { egri([[-.17, .12], [-.2, -.05], [-.19, -.2], [-.14, -.24], [.1, -.26], [.42, -.26], [.56, -.22], [.58, -.12], [.3, -.04], [.14, .14]]); }); };
  function eklemler(t) {
    const P = poz(t), kal = [P[1], P[2]], e = P[3] * D, tx = Math.sin(e), ty = Math.cos(e), boyun = [kal[0] + tx * 1.5, kal[1] + ty * 1.5], om = [kal[0] + tx * 1.24, kal[1] + ty * 1.24], el = (a, u) => [om[0] + Math.cos(a * D) * u, om[1] + Math.sin(a * D) * u];
    return { P, kal, e, tx, ty, boyun, om, el1: el(P[11], P[12]), el2: el(P[14], P[15]) };
  }
  // pelerin: boyundan sirta dizilen ipler
  const as = (E, k) => { const u = k / (IP - 1), s = .2 - .62 * u, y = -.06 - .22 * u; return [E.boyun[0] + E.ty * s + E.tx * y, E.boyun[1] - E.tx * s + E.ty * y]; };
  function kumas(E, t, dt) {
    if (!ip) ip = Array.from({ length: IP }, (_, k) => { const [ax, ay] = as(E, k), l = (3 + .3 * Math.sin(k * 2.3) + .9 * k / IP) / (DG - 1); return { l, n: Array.from({ length: DG }, (_, i) => ({ x: ax - i * l * .95, y: ay - i * l * .2, ex: ax - i * l * .95, ey: ay - i * l * .2 })) }; });
    // ruzgar: atilisin havasi pelerini geride tutar, sonra diner ve kumas iner. Arkadaki ipler daha cok kalkar
    const n = Math.max(1, Math.ceil(dt / .004)), h = dt / n, g = t < .12 ? 0 : Math.exp(-Math.max(0, t - 1.05) * 2.6), fren = t > .04 && t < .17 ? 1e-60 : .02; for (let s = 1; s <= n; s++) { const E2 = eklemler(t - dt + h * s), sur = Math.pow(fren, h);
      ip.forEach((p, k) => { const a = as(E2, k), u = k / (IP - 1); p.n.forEach((q, i) => { if (!i) { q.x = a[0]; q.y = a[1]; return; } const vx = (q.x - q.ex) * sur, vy = (q.y - q.ey) * sur, f = t * 8 - i * .62 + k * .42; q.ex = q.x; q.ey = q.y; q.x += Math.max(-.3, Math.min(.3, vx)) + (-85 * g - 3 + Math.sin(f * .7) * 14 * g) * h * h; q.y += Math.max(-.3, Math.min(.3, vy)) + (-34 + g * (4 + 76 * u) + (t > .13 && t < .42 ? (u - .62) * 135 : 0) + Math.sin(f) * (18 + 44 * g) * i / DG * ara(.3, .8, t)) * h * h; });
        for (let r = 0; r < 5; r++) for (let i = 1; i < DG; i++) { const q = p.n[i], o = p.n[i - 1], dx = q.x - o.x, dy = q.y - o.y, d = Math.hypot(dx, dy) || 1e-5, f = (d - p.l) / d; if (i === 1) { q.x -= dx * f; q.y -= dy * f; } else { q.x -= dx * f * .5; q.y -= dy * f * .5; o.x += dx * f * .5; o.y += dy * f * .5; } } for (const q of p.n) if (q.y < -.5) { q.y = -.5; q.ex = q.x; } }); }
  }
  function ciz(E, t) {
    const { P, kal, e, tx, ty, boyun, om, el1, el2 } = E;
    // pelerin: komsu iplerin arasi doldurulur, etegi yirtik
    const ipler = ip.map(p => { const L = []; for (let i = 0; i + 1 < DG; i++) { const a = p.n[Math.max(0, i - 1)], b = p.n[i], c = p.n[i + 1], d = p.n[Math.min(DG - 1, i + 2)]; for (let j = 0; j < 4; j++) { const u = j / 4, f = (A, B, C, E) => .5 * (2 * B + (C - A) * u + (2 * A - 5 * B + 4 * C - E) * u * u + (3 * B - A - 3 * C + E) * u ** 3); L.push([f(a.x, b.x, c.x, d.x), f(a.y, b.y, c.y, d.y)]); } } L.push([p.n[DG - 1].x, p.n[DG - 1].y]); return L; });
    boya(70); x.lineWidth = .035; for (let k = 0; k + 1 < IP; k++) { const a = ipler[k], b = ipler[k + 1], u = a.at(-1), v = b.at(-1), i = -5 - (k * 7 % 4), o = [(a.at(i)[0] + b.at(i)[0]) / 2, (a.at(i)[1] + b.at(i)[1]) / 2]; yol([...a, [u[0] * .35 + o[0] * .65 , u[1] * .35 + o[1] * .65], o, v, ...b.slice().reverse()]); x.stroke(); }
    x.save(); x.globalCompositeOperation = 'source-atop'; for (let k = 1; k < IP - 1; k++) { boya(70, k % 2 ? 140 : 80); x.lineWidth = k % 2 ? .045 : .1; x.beginPath(); ipler[k].forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.globalAlpha = .5; x.stroke(); } x.restore();
    // arkadaki kol ve bacak, sonra govde
    boya(105); const d2 = eklem(om, el2, .8, .74, -1); uzuv(om, d2, .19, .14); uzuv(d2, el2, .14, .085); x.beginPath(); x.arc(...el2, .115, 0, 7); x.fill();
    boya(110); bacak([kal[0] - .06, kal[1]], [P[8], P[9]], P[10] * D); boya(140); bacak([kal[0] + .06, kal[1] - .02], [P[5], P[6]], P[7] * D);
    { const di = (A, B, u) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u], o = [P[5], P[6] + .5], r = [P[8], P[9] + .5], c = Math.cos(e), n = Math.sin(e); boya(120, 20); for (const [h2, w] of [[r, -1], [o, 1]]) { const m = di(kal, h2, .42), f = Math.atan2(h2[1] - kal[1], h2[0] - kal[0]) + 1.57, X = Math.cos(f), Y = Math.sin(f); yol([[kal[0] - c * .36, kal[1] + n * .36 + .1], [kal[0] + c * .36, kal[1] - n * .36 + .1], [m[0] + X * .3, m[1] + Y * .3], [m[0] + X * .1 + (h2[0] - kal[0]) * .07, m[1] + Y * .1 + (h2[1] - kal[1]) * .07], [m[0], m[1]], [m[0] - X * .16 + (h2[0] - kal[0]) * .1, m[1] - Y * .16 + (h2[1] - kal[1]) * .1], [m[0] - X * .34, m[1] - Y * .34]]); } }
    yerel(kal, -e, () => { boya(130); egri([[-.33, -.3], [-.4, .2], [-.3, .5], [-.36, .95], [-.44, 1.3], [-.2, 1.5], [0, 1.5], [.25, 1.5], [.44, 1.3], [.38, .95], [.3, .5], [.36, .2], [.34, -.3], [.1, -.42], [-.1, -.42], [-.33, -.3]]); boya(130, 190); x.lineWidth = .05; x.beginPath(); x.moveTo(-.33, .22); x.quadraticCurveTo(0, .12, .33, .2); x.stroke(); boya(130, 120); x.beginPath(); x.moveTo(-.34, 1.2); x.lineTo(.3, .3); x.stroke(); });
    // hancerli kol
    boya(160); const d1 = eklem(om, el1, .8, .74, -1); uzuv(om, d1, .2, .145); uzuv(d1, el1, .15, .09); boya(160, 170); x.lineWidth = .035; for (const s of [.45, .8]) { const a = [d1[0] + (el1[0] - d1[0]) * s, d1[1] + (el1[1] - d1[1]) * s], f = Math.atan2(el1[1] - d1[1], el1[0] - d1[0]) + 1.57; x.beginPath(); x.moveTo(a[0] + Math.cos(f) * .11, a[1] + Math.sin(f) * .11); x.lineTo(a[0] - Math.cos(f) * .11, a[1] - Math.sin(f) * .11); x.stroke(); }
    if (t > .15) yerel(el1, P[13] * D, () => { boya(150, 120); x.fillRect(-.3, -.045, .46, .09); x.beginPath(); x.arc(-.33, 0, .075, 0, 7); x.fill(); egri([[.12, .3], [.2, .22], [.2, .1], [.2, 0], [.2, -.1], [.2, -.22], [.12, -.3], [.1, -.15], [.1, .15], [.12, .3]]); boya(255, 0, 255); egri([[.18, .085], [.6, .13], [1.15, .11], [1.75, -.03], [1.2, -.1], [.6, -.095], [.18, -.085], [.17, 0], [.17, 0], [.18, .085]]); boya(255, 0, 150); yol([[.2, .0], [1.6, -.02], [.9, -.075], [.2, -.08]]); });
    boya(150); x.beginPath(); x.arc(...el1, .13, 0, 7); x.fill();
    // omuz ortusu ve kapuson. Yuzu bos karanlik
    const bas = -e * .5 + P[4] * D, B = [boyun[0] + Math.sin(e * .7) * .3 + .05, boyun[1] + Math.cos(e * .7) * .3];
    yerel(boyun, -e, () => { boya(88); egri([[-.12, .28], [-.5, .1], [-.66, -.3], [-.6, -.72], [-.4, -.6], [-.25, -.74], [-.05, -.62], [.12, -.76], [.3, -.6], [.44, -.62], [.56, -.3], [.42, .1], [.1, .28]]); boya(88, 130); x.lineWidth = .03; for (const [a, b] of [[-.3, -.42], [.02, -.04], [.26, .34]]) { x.beginPath(); x.moveTo(a * .4, .1); x.quadraticCurveTo(a * 1.1, -.2, b, -.55); x.stroke(); } });
    yerel(B, bas, () => { boya(112); egri([[.22, -.44], [.4, -.27], [.49, -.02], [.56, .13], [.44, .4], [.14, .52], [-.1, .5], [-.36, .47], [-.5, .36], [-.72, .06], [-.54, .05], [-.48, -.1], [-.45, -.26], [-.4, -.5], [-.1, -.56], [.22, -.44]]); boya(112, 150); x.lineWidth = .03; x.beginPath(); x.moveTo(.02, .5); x.bezierCurveTo(-.14, .26, -.14, -.1, -.06, -.46); x.stroke(); boya(6); egri([[.25, -.37], [.4, -.2], [.44, 0], [.49, .1], [.36, .2], [.2, .17], [.13, .02], [.08, -.14], [.12, -.3], [.25, -.37]]); });
  }
  return { tex, uc: new T.Vector2(), el: new T.Vector2(), govde: new T.Vector2(),
    kare(t, dt) {
      if (son === null) { son = t - .016; dt = .016; } dt = Math.min(.06, Math.max(.001, t - son)); son = t; const E = eklemler(t); kumas(E, t, dt);
      // atilirken ardinda golgesi kalir
      x.save(); x.setTransform(1, 0, 0, 1, 0, 0); art = t < .19 ? Math.exp(-dt * 24) : 0; if (art) { x.globalCompositeOperation = 'destination-in'; x.fillStyle = `rgba(0,0,0,${art})`; x.fillRect(0, 0, c.width, c.height); } else x.clearRect(0, 0, c.width, c.height); x.restore();
      if (t < .13) for (let i = 3; i > 0; i--) { x.globalAlpha = .3; const G = eklemler(t - dt * i / 4), ky = G.kal[0] - E.kal[0]; x.save(); x.translate(0, 0); const eski = ip; ip = ip.map(p => ({ ...p, n: p.n.map(q => ({ x: q.x + ky, y: q.y })) })); ciz(G, t); ip = eski; x.restore(); } x.globalAlpha = 1;
      ciz(E, t); tex.needsUpdate = true; const f = E.P[13] * D; this.uc.set(E.el1[0] + Math.cos(f) * 1.7, E.el1[1] + Math.sin(f) * 1.7); this.el.set(...E.el1); this.govde.set(E.kal[0], E.kal[1] + .7); },
    birak() { tex.dispose(); } };
}
