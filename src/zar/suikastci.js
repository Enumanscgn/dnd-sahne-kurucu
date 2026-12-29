// Golge Hanceri'nin 20'si: karanlikta iki goz acilir, kapusonlu suikastci tam karsidan cikar, bicagi bogaz hizasina kaldirir ve tek hamlede ceker.
// Resim her karede tuvale boyanir; isigini, gozlerini ve dumana karismasini tema-perde.js'deki "suikast" verir. Birim zar yaricapi, zar (0,0)'da
import * as T from 'three';
export const ALAN = [-6.3, -1.5, 11.9, 7.1], KES = .68, ORTA = [0, 2.5], BOYUN = [0, 1.9]; // alan: sol, alt, en, boy. KES: kesigin parladigi an
const PX = 96, D = Math.PI / 180, ara = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));
// t, el x y, bicak acisi, dirsek x y, bas egimi, omuz kaymasi, olcek
const POZ = [
  [-.06, -2.9, -1.9, 62, -4.6, -2.4, 6, 0, .6],
  [.13, -1.62, 1.86, 7, -3.95, .3, -4, .1, 1.07],
  [.24, -1.8, 1.62, 12, -4.0, .1, -2, 0, 1],
  [.48, -1.78, 1.6, 12, -4.0, .1, -1, 0, 1.01],
  [.61, .1, 1.7, 8, -2.7, .15, 5, .16, 1.04],
  [.685, -3.55, 2.0, -3, -4.6, .6, -7, -.3, 1.1],
  [.86, -3.95, 1.75, 34, -4.75, .0, -9, -.34, 1.05],
  [1.12, -3.62, 1.2, 76, -4.7, -1.0, -7, -.28, 1.02],
  [1.9, -3.58, 1.12, 79, -4.7, -1.1, -4, -.22, 1],
  [2.7, -3.5, .2, 84, -4.6, -2, -2, -.1, .84]];
const EG = [x => 1 - (1 - x) ** 3, x => x * x * (3 - 2 * x), x => x, x => x * x * (3 - 2 * x), x => x ** 2.2, x => 1 - (1 - x) ** 2, x => 1 - (1 - x) ** 3, x => x, x => x * x * (3 - 2 * x)];
const poz = t => { let i = 0; while (i < POZ.length - 2 && t > POZ[i + 1][0]) i++; const a = POZ[i], b = POZ[i + 1], e = EG[i](ara(a[0], b[0], t)); return a.map((x, k) => x + (b[k] - x) * e); };

// tuval pahali: biten atisinki saklanir, sonraki onu kullanir
const bos = [];
export function suikastci() {
  if (bos.length) return bos.pop();
  const c = document.createElement('canvas'); c.width = Math.round(ALAN[2] * PX); c.height = Math.round(ALAN[3] * PX); const x = c.getContext('2d'), tex = new T.CanvasTexture(c); tex.premultiplyAlpha = true; tex.generateMipmaps = true; tex.minFilter = T.LinearMipmapLinearFilter; tex.colorSpace = T.NoColorSpace;
  x.setTransform(PX, 0, 0, -PX, -ALAN[0] * PX, (ALAN[1] + ALAN[3]) * PX); x.lineJoin = x.lineCap = 'round'; let son = null;
  // yol: [x, y] cizgi, [ax, ay, bx, by, x, y] egri
  const yol = L => { const p = new Path2D(); L.forEach((q, i) => !i ? p.moveTo(...q) : q.length === 2 ? p.lineTo(...q) : p.bezierCurveTo(...q)); p.closePath(); return p; };
  const gec = (a, b, ...R) => { const g = x.createLinearGradient(...a, ...b); R.forEach((r, i) => g.addColorStop(i / (R.length - 1), r)); return g; };
  // boyanan yuz: dolgu, sonra isigin geldigi kenari icten aydinlanir
  const yuz = (p, dolgu, isik = 0, en = .12, a = [-3, 5], b = [2, 0]) => { x.fillStyle = dolgu; x.fill(p); if (!isik) return; x.save(); x.clip(p); x.lineWidth = en; x.strokeStyle = gec(a, b, `rgba(150,196,216,${isik})`, `rgba(96,128,146,${isik * .35})`, 'rgba(60,80,96,0)'); x.stroke(p); x.restore(); };
  const cizgi = (L, renk, en) => { x.strokeStyle = renk; x.lineWidth = en; x.stroke((() => { const p = new Path2D(); L.forEach((q, i) => !i ? p.moveTo(...q) : p.bezierCurveTo(...q)); return p; })()); };
  const uzuv = (a, b, ra, rb) => { const f = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, u = Math.cos(f), v = Math.sin(f), p = new Path2D(); p.arc(a[0], a[1], ra, f, f + Math.PI); p.lineTo(b[0] - u * rb, b[1] - v * rb); p.arc(b[0], b[1], rb, f + Math.PI, f + 2 * Math.PI); p.closePath(); return p; };
  const govde = (P, t) => {
    const s = P[7], n = Math.sin(t * 2.1) * .03; x.save(); x.translate(s * .5, n);
    // pelerin ve omuzlar
    yuz(yol([[-1.2, 2.2], [-1.9, 1.8, -2.8, 1.62, -3.4, 1.05], [-3.95, .5, -4.35, -.4, -4.7, -1.6], [4.6, -1.6], [4.25, -.4, 3.85, .55, 3.3, 1.05], [2.7, 1.62, 1.9, 1.8, 1.2, 2.2]]), gec([0, 2.2], [0, -1.5], '#20252e', '#12151b', '#090b0f'), .5, .16);
    for (const [a, b, k] of [[-2.2, -3.1, .9], [-1.5, -2.0, 1], [2.1, 3.0, .7], [1.4, 1.9, .8]]) { cizgi([[a, 1.55], [a * 1.1, .8, b, .2, b * 1.06, -1.5]], `rgba(5,6,9,${.75 * k})`, .13); cizgi([[a - .1, 1.55], [a * 1.1 - .1, .8, b - .1, .2, b * 1.06 - .1, -1.5]], `rgba(74,90,106,${.4 * k})`, .045); }
    // boyun sargisi
    yuz(yol([[-1.62, 2.1], [-1.75, 1.2, -1.0, .35, .1, .28], [1.15, .35, 1.75, 1.2, 1.55, 2.1]]), gec([-1, 2], [1, .3], '#2b313c', '#171b22', '#0c0e13'), .55, .1); cizgi([[-1.35, 1.62], [-.7, .95, .7, .9, 1.3, 1.55]], 'rgba(4,5,8,.8)', .11); cizgi([[-1.2, 1.2], [-.6, .7, .7, .62, 1.12, 1.15]], 'rgba(4,5,8,.7)', .08); cizgi([[-1.32, 1.7], [-.7, 1.05, .7, 1.0, 1.28, 1.63]], 'rgba(92,112,130,.35)', .035); x.restore();
  };
  const bas = P => {
    x.save(); x.translate(...BOYUN); x.rotate(P[6] * D); x.translate(-BOYUN[0], -BOYUN[1]);
    // kapuson: disi, agzi, icinin karanligi
    yuz(yol([[-1.72, 1.35], [-1.95, 2.3, -1.78, 3.35, -1.32, 4.15], [-.98, 4.78, -.5, 5.18, .02, 5.34], [.62, 5.24, 1.1, 4.82, 1.42, 4.1], [1.8, 3.25, 1.86, 2.3, 1.66, 1.35], [.9, .82, -.95, .82, -1.72, 1.35]]), gec([-1.5, 5], [1.3, 1.2], '#3c4552', '#232933', '#12151b', '#0d1015'), .85, .14, [-2, 5.4], [1.4, 2.4]);
    x.fillStyle = 'rgba(8,10,14,.55)'; x.fill(yol([[.35, 5.3], [.9, 4.9, 1.5, 4.1, 1.75, 3], [1.9, 2.2, 1.8, 1.6, 1.66, 1.2], [1.2, 1.2], [1.4, 2.4, 1.36, 3.9, .35, 5.3]])); cizgi([[-.72, 4.86], [-1.3, 4.1, -1.56, 3.0, -1.42, 1.7]], 'rgba(8,10,14,.6)', .1); cizgi([[-.62, 4.9], [-1.2, 4.1, -1.46, 3.0, -1.32, 1.7]], 'rgba(124,150,170,.28)', .04);
    const ic = yol([[-1.02, 1.62], [-1.3, 2.5, -1.24, 3.4, -.86, 4.02], [-.6, 4.42, -.3, 4.62, .06, 4.66], [.44, 4.6, .74, 4.36, .95, 3.96], [1.26, 3.3, 1.26, 2.5, 1.0, 1.62], [.5, 1.2, -.5, 1.2, -1.02, 1.62]]); x.lineWidth = .17; x.strokeStyle = gec([-1.3, 4.6], [1.2, 1.8], '#55616f', '#2a313b', '#14181e'); x.stroke(ic); x.fillStyle = gec([0, 4.6], [0, 2.4], '#020203', '#07080a'); x.fill(ic);
    x.save(); x.clip(ic); // yuz maskesi, burun sirti ve kivrimlar
    yuz(yol([[-1.2, 3.02], [-.75, 3.08, -.35, 2.98, -.16, 3.2], [-.06, 3.3, .1, 3.3, .18, 3.2], [.38, 2.98, .78, 3.06, 1.2, 2.98], [1.15, 1.9, .7, 1.25, .02, 1.12], [-.7, 1.25, -1.15, 1.9, -1.2, 3.02]]), gec([-.9, 3], [.9, 1.5], '#333b47', '#1c2129', '#0c0e12'), .6, .07); x.fillStyle = 'rgba(120,146,166,.17)'; x.fill(yol([[-.13, 3.2], [-.3, 2.75, -.32, 2.55, -.24, 2.42], [.02, 2.36], [.02, 3.25]])); x.fillStyle = 'rgba(3,4,6,.5)'; x.fill(yol([[.05, 3.22], [.26, 2.75, .3, 2.55, .24, 2.42], [.5, 2.2, .8, 1.7, .7, 1.2], [1.3, 1.6], [1.25, 3]]));
    for (const [y, e] of [[2.6, .5], [2.2, .6], [1.82, .42]]) { cizgi([[-1.05, y + .24], [-.5, y - .06, .4, y - .1, 1.0, y + .2]], `rgba(3,4,6,${e})`, .06); cizgi([[-1.05, y + .29], [-.5, y, .1, y - .04, .4, y + .0]], `rgba(120,144,164,${e * .3})`, .025); } x.restore(); x.restore();
  };
  const kol = P => {
    const el = [P[1], P[2]], di = [P[4], P[5]], f = Math.atan2(el[1] - di[1], el[0] - di[0]), bil = [el[0] - .2 * Math.cos(f) - .12, el[1] - .2 * Math.sin(f) - .12];
    // ust kol omuzdan dirsege, uzerinde pelerinin ucu; sonra on kol, dirsekte kumas burusur
    const om = [-2.5 + P[7] * .5, .66]; yuz(uzuv(om, di, .95, .86), gec([om[0] - .6, om[1] + 1], [om[0] + .9, om[1] - 1], '#262c36', '#171b22', '#0c0e12'), .55, .13, [om[0] - 1.6, om[1] + 1.6], [om[0] + .6, om[1] - .4]);
    x.save(); x.translate(...di); x.rotate(f); const g0 = Math.hypot(bil[0] - di[0], bil[1] - di[1]), K = yol([[-.55, .62], [-.2, .92, g0 * .3, .8, g0 * .56, .72], [g0 * .62, .3, g0 * .62, -.3, g0 * .54, -.76], [g0 * .3, -.95, -.2, -.98, -.6, -.62], [-.98, -.3, -.96, .3, -.55, .62]]); x.fillStyle = '#07080b'; x.fill(yol([[g0 * .5, .72], [g0 * .7, .5, g0 * .7, -.5, g0 * .5, -.76]])); x.restore();
    const kolu = () => { x.save(); x.translate(...di); x.rotate(f); yuz(K, gec([0, .9], [.2, -.95], '#303844', '#1a1f27', '#0b0d11'), .75, .12, [-.9, 1.4], [g0 * .7, -.7]); for (const [q, e] of [[-.3, .7], [.05, .8], [.42, .55]]) { cizgi([[q, .8], [q + .22, .35, q + .2, -.1, q - .06, -.5]], `rgba(5,6,9,${e})`, .085); cizgi([[q - .07, .82], [q + .15, .35, q + .13, -.05, q - .1, -.4]], `rgba(110,134,154,${e * .4})`, .03); } x.restore(); };
    x.save(); x.translate(...di); x.rotate(f); const u = Math.hypot(bil[0] - di[0], bil[1] - di[1]); yuz(yol([[u * .42, .62], [u * .97, .43], [u * .99, -.42], [u * .42, -.62], [u * .36, 0]]), gec([0, .7], [0, -.7], '#4a4038', '#2a2420', '#120f0d'), .4, .06, [0, 1], [u, -.6]); for (const k of [.68, .8, .92]) { x.strokeStyle = 'rgba(8,7,6,.85)'; x.lineWidth = .1; x.beginPath(); x.moveTo(u * k, .68 - k * .27); x.quadraticCurveTo(u * k + .1, 0, u * k, -.67 + k * .27); x.stroke(); x.strokeStyle = 'rgba(150,150,150,.25)'; x.lineWidth = .025; x.beginPath(); x.moveTo(u * k - .055, .64 - k * .27); x.quadraticCurveTo(u * k + .045, .1, u * k - .03, -.2); x.stroke(); } x.restore();
    kolu();
    x.save(); x.translate(...el); x.rotate(P[3] * D);
    // kabza ve namlu: yansiyan bantlar bicak oynadikca kayar
    yuz(yol([[-1.02, .15], [.3, .17], [.3, -.17], [-1.02, -.15]]), gec([0, .2], [0, -.2], '#3a332d', '#1b1714', '#0c0a09')); x.fillStyle = gec([-1.1, .2], [-1.1, -.2], '#9fb0bb', '#3d4852'); x.beginPath(); x.arc(-1.08, 0, .19, 0, 7); x.fill();
    const N = yol([[.4, .36], [2.7, .34], [3.4, .3, 3.95, .16, 4.35, -.04], [3.6, -.3, 2.9, -.42, 2.3, -.45], [.62, -.45], [.56, -.3, .48, -.26, .4, -.24]]); x.fillStyle = gec([0, .36], [0, -.45], '#8fa3b0', '#6c7f8c', '#51626e'); x.fill(N); x.save(); x.clip(N);
    x.fillStyle = gec([.4, 0], [4.3, 0], '#dbe6ec', '#f6fbfd', '#c3d2da'); x.fill(yol([[.3, -.14], [2.5, -.13], [3.4, -.1, 3.9, -.06, 4.4, -.03], [4.4, -.6], [.3, -.6]])); const k0 = .9 - P[1] * .34; for (const [k, e, r] of [[0, .42, .62], [.95, .3, .5], [1.9, .2, .35], [-1.3, .3, .5]]) { x.fillStyle = `rgba(28,38,46,${r})`; x.fill(yol([[k0 + k, .5], [k0 + k + e, .5], [k0 + k + e - .5, -.6], [k0 + k - .5, -.6]])); } x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = .035; x.stroke(N); x.strokeStyle = 'rgba(20,28,34,.5)'; x.lineWidth = .03; x.beginPath(); x.moveTo(.3, -.13); x.bezierCurveTo(2.5, -.12, 3.4, -.09, 4.3, -.04); x.stroke(); x.restore();
    yuz(yol([[.24, .52], [.42, .5], [.44, -.42], [.26, -.5]]), gec([.2, .5], [.4, -.5], '#8c9ca7', '#2c353d'));
    // eldivenli yumruk: basparmak ustte, dort parmak kabzayi sarar
    x.fillStyle = '#0a0c10'; x.fill(yol([[-.86, .3], [-.7, .52, .0, .55, .2, .4], [.3, .1, .28, -.3, .14, -.46], [-.2, -.6, -.7, -.52, -.86, -.34]])); for (let i = 0; i < 4; i++) { const a = -.82 + i * .255, h = [.0, .05, .06, .02][i], q = yol([[a, .3 + h], [a + .02, .46 + h, a + .22, .46 + h, a + .235, .3 + h], [a + .25, 0, a + .24, -.2, a + .21, -.38 - h], [a + .18, -.5 - h, a + .05, -.5 - h, a + .02, -.38 - h], [a - .01, -.2, a - .01, .1, a, .3 + h]]); yuz(q, gec([a, .45], [a + .25, -.45], '#454f5c', '#262c35', '#101318'), .8, .05, [a - .3, .8], [a + .3, -.3]); x.strokeStyle = 'rgba(6,8,11,.7)'; x.lineWidth = .035; x.beginPath(); x.moveTo(a + .02, .02); x.lineTo(a + .22, .0); x.stroke(); }
    yuz(yol([[-.5, .36], [-.3, .62, .1, .66, .3, .52], [.4, .4, .3, .3, .14, .33], [-.1, .36, -.3, .3, -.5, .36]]), gec([-.4, .6], [.3, .3], '#4c5765', '#1d2229'), .8, .05, [-.6, .9], [.4, .1]); x.restore();
  };
  return { tex, P: null,
    kare(t, dt) {
      const P = this.P = poz(t), hiz = son === null ? 0 : Math.hypot(P[1] - poz(t - dt)[1], P[2] - poz(t - dt)[2]); son = t; x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.restore(); govde(P, t); bas(P);
      // hizli cekiste kol ve bicak arkasinda silik kopyalar birakir
      if (hiz > .25 && t > .1) for (let i = 5; i > 0; i--) { x.globalAlpha = .2; kol(poz(t - dt * i / 5)); } x.globalAlpha = 1; kol(P); tex.needsUpdate = true; },
    birak() { son = null; bos.push(this); } };
}
