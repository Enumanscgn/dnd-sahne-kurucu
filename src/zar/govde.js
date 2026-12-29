// Zarin govdesi: pahli kenar, mermerli recine, altin kakma sayi
import * as T from 'three';
import { bicim } from './fizik.js';
const PAH = .064, onbellek = {};
export function geometri(d) {
  if (onbellek[d]) return onbellek[d];
  const f = bicim(d), P = [], N = [], K = [], ucgen = (a, b, c, k) => { // [konum, normal] uclusu, disari bakacak sirayla
    const n = b[0].clone().sub(a[0]).cross(c[0].clone().sub(a[0])); if (n.dot(a[0]) < 0) [b, c] = [c, b]; for (const x of [a, b, c]) { P.push(...x[0].toArray()); N.push(...x[1].toArray()); K.push(k); } };
  const ic = f.yuz.map(q => { let apo = 9; q.k.forEach((a, i) => { const p = f.v[a], r = f.v[q.k[(i + 1) % q.k.length]].clone().sub(p).normalize(), t = q.m.clone().sub(p); apo = Math.min(apo, t.addScaledVector(r, -t.dot(r)).length()); }); return new Map(q.k.map(a => [a, q.m.clone().lerp(f.v[a], 1 - PAH / apo)])); });
  f.yuz.forEach((q, i) => { // yuz hafif kubbeli gorunsun diye normaller disa acilir
    const bom = a => q.n.clone().lerp(f.v[a].clone().normalize(), .13).normalize(), L = q.k.length; q.k.forEach((a, j) => { const b = q.k[(j + 1) % L]; ucgen([q.m, q.n], [ic[i].get(a), bom(a)], [ic[i].get(b), bom(b)], 0); }); });
  for (let i = 0; i < f.yuz.length; i++) for (let j = i + 1; j < f.yuz.length; j++) { const o = f.yuz[i].k.filter(a => f.yuz[j].k.includes(a)); if (o.length !== 2) continue; const [a, b] = o, A = [ic[i].get(a), f.yuz[i].n], B = [ic[i].get(b), f.yuz[i].n], C = [ic[j].get(b), f.yuz[j].n], D = [ic[j].get(a), f.yuz[j].n]; ucgen(A, B, C, 1); ucgen(A, C, D, 1); }
  f.v.forEach((p, a) => { const n = p.clone().normalize(), x = new T.Vector3(1, .3, .2).cross(n).normalize(), y = n.clone().cross(x), L = f.yuz.map((q, i) => q.k.includes(a) ? [ic[i].get(a), q.n] : null).filter(Boolean).sort((s, t) => Math.atan2(s[0].dot(y), s[0].dot(x)) - Math.atan2(t[0].dot(y), t[0].dot(x))), m = [L.reduce((s, t) => s.add(t[0]), new T.Vector3()).divideScalar(L.length).multiplyScalar(1.012), n]; L.forEach((s, i) => ucgen(m, s, L[(i + 1) % L.length], 1)); });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('aKenar', new T.Float32BufferAttribute(K, 1)); return onbellek[d] = g;
}

const GURULTU = `
varying vec3 vYer; varying float vKenar; uniform vec3 uKoyu, uRenk, uAcik, uAltin, uKor, uKay; uniform float uIsik, uSonuk, uZaman; float gDamar, gSim;
float h3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float g3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * g3(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
`;
export const ALTIN = '#e8b75a';
// c: oyuncunun rengi. kemik: Bless gibi ek zarlar icin fildisi malzeme
export function malzeme(c, kemik) {
  const h = {}, r = new T.Color(kemik ? '#d8c7a0' : c); r.getHSL(h); const gri = h.s < .08, renk = (s, l) => new T.Color().setHSL(h.h, gri ? h.s : Math.min(1, s), l), acikMi = kemik || r.r * .2126 + r.g * .7152 + r.b * .0722 > .36;
  const u = kemik ? { uKoyu: new T.Color('#8a7147'), uRenk: new T.Color('#d9c9a3'), uAcik: new T.Color('#f4ead0') } : acikMi ? { uKoyu: renk(h.s * .8, h.l * .5), uRenk: r.clone(), uAcik: renk(h.s, Math.min(.95, h.l + .2)) } : { uKoyu: renk(h.s * 1.1, Math.max(.035, h.l * .22)), uRenk: renk(h.s * 1.1, Math.min(.34, Math.max(.17, h.l * .72))), uAcik: renk(h.s, Math.min(.6, h.l + .14)) };
  const U = Object.fromEntries(Object.entries({ ...u, uAltin: new T.Color(ALTIN), uKor: new T.Color('#ffb52e'), uKay: new T.Vector3(Math.random() * 40, Math.random() * 40, Math.random() * 40), uIsik: 0, uSonuk: 0, uZaman: 0 }).map(([k, value]) => [k, { value }]));
  const m = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: .34, metalness: 0, clearcoat: 1, clearcoatRoughness: .07, envMapIntensity: .8 }); m.userData = { U, acikMi };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aKenar; varying vec3 vYer; varying float vKenar;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvYer = position; vKenar = aKenar;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + GURULTU)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 yp = vYer * 1.25 + uKay; vec3 kiv = vec3(fbm(yp), fbm(yp + 5.2), fbm(yp + 9.7)); float du = fbm(yp + kiv * 2.6);
        gDamar = pow(1. - abs(fbm(yp * 1.5 + kiv * 3.1) * 2. - 1.), 9.); gSim = step(.9965, h3(floor((vYer + uKay) * 46.))) ;
        vec3 rc = mix(uKoyu, uRenk, smoothstep(.28, .62, du)); rc = mix(rc, uAcik, smoothstep(.55, .85, du) * .4 + gDamar * .38);
        rc = mix(rc, uAltin, gSim); rc = mix(rc, uKoyu * .8 + rc * .22, abs(uIsik) * .85);
        rc = mix(rc, uAltin, vKenar); rc = mix(rc, vec3(dot(rc, vec3(.3, .59, .11))) * .55, uSonuk * .75); diffuseColor.rgb = rc;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .24, vKenar);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = max(vKenar, gSim * (1. - uSonuk));')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float kn = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 2.5) * (1. - vKenar); totalEmissiveRadiance += uAcik * kn * .22 * (1. - uSonuk);
        totalEmissiveRadiance += uAltin * gSim * .5 * (1. - uSonuk); float ate = pow(gDamar, 2.4) * 2.4 + gDamar * .22; totalEmissiveRadiance += uKor * abs(uIsik) * (1. - vKenar) * ate * (.75 + .25 * sin(uZaman * 3. + du * 9.));`);
  };
  m.customProgramCacheKey = () => 'recine'; return m;
}

const dokular = {}, duz = new T.PlaneGeometry(1, 1);
function doku(t, sade) { // beyaz sayi, cevresinde koyu oyuk golgesi (acik renkli zarda golgesiz). Renk malzemeden gelir
  const ad = t + (sade ? 's' : ''); if (dokular[ad]) return dokular[ad]; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), alt = t === '6' || t === '9';
  x.font = `700 ${t.length > 1 ? 150 : 186}px Cinzel,serif`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; const o = x.measureText(t), y = 128 + (o.actualBoundingBoxAscent - o.actualBoundingBoxDescent) / 2 - (alt ? 8 : 0);
  const ciz = f => { f(); if (alt) x.fillRect(84, y + 18, 88, 11); }; if (!sade) { x.fillStyle = 'rgba(0,0,0,.9)'; x.shadowColor = '#000'; x.shadowBlur = 20; ciz(() => x.fillText(t, 128, y)); ciz(() => x.fillText(t, 128, y)); x.shadowBlur = 5; x.shadowOffsetY = -4; ciz(() => x.fillText(t, 128, y)); x.shadowColor = 'transparent'; } x.fillStyle = '#fff'; ciz(() => x.fillText(t, 128, y));
  const d = new T.CanvasTexture(c); d.colorSpace = T.SRGBColorSpace; d.anisotropy = 8; return dokular[ad] = d;
}
const sayi = (z, s) => z.yuzluk ? (s === 10 ? '00' : s + '0') : z.birlik ? String(s % 10) : String(s);
export function zarYap(z, renk, kemik) {
  const f = bicim(z.b), g = new T.Group(), mz = malzeme(renk, kemik), m = new T.Mesh(geometri(z.b), mz); m.castShadow = true; g.add(m); const { acikMi } = mz.userData, yazilar = [];
  // ustte duran yuze sonucu yaz: sayisini istenenle, karsi yuzu de onun karsisiyla degistir
  const ad = [...f.ad], n = ad.length, degis = (a, b) => { const i = ad.indexOf(a), j = ad.indexOf(b); ad[i] = b; ad[j] = a; }, eski = ad[z.ust]; if (eski !== z.s) { degis(eski, z.s); if (z.b !== 4 && eski + z.s !== n + 1) degis(n + 1 - eski, n + 1 - z.s); }
  const yazi = (t, m, nr, y, b, on) => { const mt = new T.MeshStandardMaterial({ map: doku(t, acikMi), emissiveMap: doku(t, acikMi), color: acikMi ? '#1f1004' : '#ffd488', emissive: acikMi ? '#000' : '#ffc46a', emissiveIntensity: on ? .5 : .16, metalness: acikMi ? 0 : .85, roughness: acikMi ? .6 : .3, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), p = new T.Mesh(duz, mt); y = y.clone().addScaledVector(nr, -y.dot(nr)).normalize(); p.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(nr), y, nr)); p.position.copy(m).addScaledVector(nr, .006); p.scale.setScalar(b); g.add(p); yazilar.push(mt); if (on) mt.userData.on = true; };
  f.yuz.forEach((q, i) => {
    if (z.b === 4) for (const k of q.k) { const u = f.v[k].clone().sub(q.m); yazi(String(ad[k]), q.m.clone().addScaledVector(u, .47), q.n, u, .56, ad[k] === z.s); }
    else yazi(sayi(z, ad[i]), z.b === 10 ? q.m.clone().addScaledVector(q.y, .1) : z.b === 20 ? q.m.clone().addScaledVector(q.y, -.03) : q.m, q.n, q.y, { 6: 1.05, 8: .82, 10: .68, 12: .74, 20: .56 }[z.b], i === z.ust);
  });
  // sunulurken kameraya bakacak eksenler: n kameraya, y ekranin ustune
  const s = z.ust, q = z.b === 4 ? f.yuz.find(q => q.k.includes(s)) : f.yuz[s], nn = f.yon[s].clone(), y = z.b === 4 ? f.v[s].clone().sub(q.m) : q.y.clone(); y.addScaledVector(nn, -y.dot(nn)).normalize();
  g.userData = { mz, U: mz.userData.U, yazilar, taban: new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(nn), y, nn)).invert(), d4: z.b === 4 }; return g;
}
export function birak(g) { g.userData.mz.dispose(); g.userData.yazilar.forEach(m => m.dispose()); }
export function solukluk(g, a) { for (const m of [g.userData.mz, ...g.userData.yazilar]) { m.transparent = true; m.opacity = a; } }
