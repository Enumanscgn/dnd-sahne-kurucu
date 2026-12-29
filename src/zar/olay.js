// Ozel anlarin parcalari: alev perdesi, kirilan zar, yere dusen murekkep, murekkeple cizilmis gunes
import * as T from 'three';
import { gurultu } from './gurultu.js';
import { doku } from './govde.js';
import { tohum } from './fizik.js';
const duz = new T.PlaneGeometry(1, 1), ortulu = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true };
export const BOY = 9; // alev perdesinin yari boyu, zar yaricapi cinsinden
// uT: patlamadan beri gecen saniye. Eksi degerde yalniz dolan isik gorunur
export function alev(renk) {
  const r = new T.Color(renk), h = {}; r.getHSL(h); const koyu = new T.Color().setHSL(h.h, Math.min(1, h.s), .2), acik = new T.Color().setHSL(h.h, .8, .88), sic = new T.Color().setHSL((h.h + (h.h < .1 || h.h > .92 ? .035 : 0)) % 1, .95, .55);
  const m = new T.ShaderMaterial({ ...ortulu, uniforms: { uGur: { value: gurultu() }, uT: { value: -1 }, uRenk: { value: r }, uKoyu: { value: koyu }, uAcik: { value: acik }, uSicak: { value: sic } },
    vertexShader: `varying vec2 vP; void main(){ vP = (uv - .5) * ${2 * BOY}.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `varying vec2 vP; uniform highp sampler3D uGur; uniform float uT; uniform vec3 uRenk, uKoyu, uAcik, uSicak;
      void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.); vec3 c = vec3(0.); float a = 0.; if (r > ${BOY}.) discard; float kiy = smoothstep(${BOY}., ${BOY - 2.5}, r);
        // alev: zarin cevresinden yukari yalar, patlama aninda disari tasar
        float var_ = smoothstep(-.02, .1, uT) * (1. - smoothstep(1.5, 2.7, uT)), pat = exp(-t * 3.2); vec2 q = vec2(p.x * (1. + max(p.y, 0.) * .1), p.y);
        vec3 k = vec3(q.x * .115, q.y * .07 - t * .5, t * .09); vec4 w = texture(uGur, k * .7 + .37); vec4 n1 = texture(uGur, k + (w.rga - .5) * .24), n2 = texture(uGur, k * 2.3 + (n1.rga - .5) * .3 - vec3(0., t * .35, 0.));
        float n = n1.r * .55 + n2.g * .45, dil = pow(1. - abs(n2.r * 2. - 1.), 2.), yb = length(vec2(p.x * 1.02, p.y > 0. ? p.y * .5 : p.y * 1.25)), d = (n - .52) * 2.3 + (1.36 + pat * 1.2 - yb) * .62 + (dil - .5) * .3, f = smoothstep(.0, .5, d) * var_;
        float s = clamp(d * .95 + (dil - .4) * .35 - yb * .12, 0., 1.); vec3 al = mix(uKoyu, uRenk, smoothstep(.05, .42, s)); al = mix(al, uSicak, smoothstep(.4, .72, s)); al = mix(al, uAcik, smoothstep(.74, 1.05, s) * .85); c += al * f; a += f * .85 + (1. - f) * .42 * exp(-r * r * .075) * var_; // cevre kararir, alev acik haritada da gorunur
        // isin demetleri
        vec2 y = p / max(r, .001); float is = texture(uGur, vec3(y * .62, uT * .035)).r * .6 + texture(uGur, vec3(y * 1.7, .4 - uT * .05)).g * .55; is = pow(max(0., is - .34) * 1.75, 3.2) * exp(-r * .3) * smoothstep(-.02, .14, uT) * (1. - smoothstep(.9, 2.3, uT)); c += mix(uRenk, uAcik, .2) * is * .7;
        // sok dalgasi, parlama ve dolan isik
        float R = 1. + (1. - exp(-t * 3.6)) * 7.4, g = .16 + t * .9, dal = exp(-pow((r - R) / g, 2.)) * exp(-t * 4.6) * step(0., uT); c += mix(uRenk, uAcik, .5) * dal * .16; a += dal * .1;
        c += uAcik * exp(-r * r * .2) * exp(-t * 12.) * step(0., uT) * .45; float dol = smoothstep(-.42, 0., uT) * step(uT, 0.); c += uRenk * exp(-r * 1.4) * dol * .55;
        kiy *= mix(.12, 1., smoothstep(-1.5, -.45, p.y)); c *= kiy; a *= kiy; c = pow(max(c, 0.), vec3(.4545)); // altinda yazi var, orayi isikla bogma
        gl_FragColor = vec4(c, clamp(a, 0., 1.)); }` });
  const x = new T.Mesh(duz, m); x.renderOrder = -1; return x;
}

// Zari yuzlerinden parcalara ayirir. Doner: grup ve her parcanin hareketi. on: kameraya bakan yuz, sonda o kalir
export function parcala(g, on) {
  const { f, ad, U } = g.userData, R = tohum(String(Math.random())), ana = new T.Group(), L = [], dis = new T.Color('#5d5955').lerp(U.uRenk.value, .06), ic = new T.Color('#141112').lerp(U.uRenk.value, .22), m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .82, flatShading: true, envMapIntensity: .8, transparent: true });
  const parca = (K, n, yuz) => { const t = K.reduce((a, b) => a.add(b), new T.Vector3()).divideScalar(K.length), tepe = t.clone().multiplyScalar(.12 + R() * .3).add(new T.Vector3(R() - .5, R() - .5, R() - .5).multiplyScalar(.3)), mer = t.clone().multiplyScalar(.75), P = [], C = [], ek = (a, b, c, r) => { for (const x of [a, b, c]) { P.push(...x.clone().sub(mer).toArray()); C.push(r.r, r.g, r.b); } }, ton = dis.clone().multiplyScalar(.8 + R() * .4);
    for (let i = 1; i < K.length - 1; i++) ek(K[0], K[i], K[i + 1], ton); K.forEach((a, i) => ek(K[(i + 1) % K.length], a, tepe, ic));
    const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(P, 3)); b.setAttribute('color', new T.Float32BufferAttribute(C, 3)); b.computeVertexNormals(); const x = new T.Group(); x.add(new T.Mesh(b, m)); x.position.copy(mer); ana.add(x); const o = { x, n: n.clone(), mer, yuz, v: new T.Vector3(), don: new T.Vector3(R() - .5, R() - .5, R() - .5).normalize(), h: 2 + R() * 7, R: R() }; L.push(o); return o; };
  f.yuz.forEach((q, i) => { let K = q.k.map(a => f.v[a].clone().multiplyScalar(.985)); if (K[1].clone().sub(K[0]).cross(K[2].clone().sub(K[0])).dot(q.n) < 0) K = K.reverse();
    if (i !== on && R() < .55) { const s = R() * 3 | 0, a = K[s], b = K[(s + 1) % 3], c = K[(s + 2) % 3], o = b.clone().lerp(c, .3 + R() * .4); parca([a, b, o], q.n, -1); parca([a, o, c], q.n, -1); } else parca(K, q.n, i); });
  // rakamlar parcasiyla gider
  for (const o of L) if (o.yuz >= 0 && !(ad[o.yuz] === undefined)) { const q = f.yuz[o.yuz], d = doku(String(ad[o.yuz])), p = new T.Mesh(duz, new T.MeshStandardMaterial({ map: d.map, color: '#cfc2a6', roughness: .9, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })), y = q.y.clone().addScaledVector(q.n, -q.y.dot(q.n)).normalize(); p.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(q.n), y, q.n)); p.position.copy(q.m).multiplyScalar(.985).addScaledVector(q.y, -.03).addScaledVector(q.n, .008).sub(o.mer); p.scale.setScalar(.62); o.x.add(p); }
  return { ana, L, m, birak() { m.dispose(); for (const o of L) o.x.traverse(k => { if (k.isMesh) { if (k.geometry !== duz) k.geometry.dispose(); k.material.dispose(); } }); } };
}

// Zar her sektiginde yere bir murekkep lekesi
const lekeD = [];
export function leke(renk) {
  if (!lekeD.length) for (let n = 0; n < 3; n++) { const c = document.createElement('canvas'), R = tohum('leke' + n); c.width = c.height = 160; const x = c.getContext('2d'); x.fillStyle = '#fff'; const daire = (a, b, r) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
    x.beginPath(); for (let i = 0; i < 72; i++) { const a = i / 72 * 6.2832, r = 24 + Math.sin(a * 3 + n) * 4 + Math.sin(a * 7 + n * 2) * 3 + R() * 2; x.lineTo(80 + Math.cos(a) * r, 80 + Math.sin(a) * r); } x.fill();
    for (let i = 0; i < 17; i++) { const a = R() * 6.28, u = 24 + R() * 14, r = 1.5 + R() * 3; x.lineWidth = r * .9; x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(80 + Math.cos(a) * 18, 80 + Math.sin(a) * 18); x.lineTo(80 + Math.cos(a) * u, 80 + Math.sin(a) * u); x.stroke(); daire(80 + Math.cos(a) * u, 80 + Math.sin(a) * u, r); if (R() < .6) daire(80 + Math.cos(a) * (u + 9 + R() * 18), 80 + Math.sin(a) * (u + 9 + R() * 18), .8 + R() * 2.2); }
    lekeD.push(new T.CanvasTexture(c)); }
  const m = new T.Mesh(duz, new T.MeshBasicMaterial({ alphaMap: lekeD[Math.random() * 3 | 0], color: renk, transparent: true, depthWrite: false, opacity: 0, toneMapped: false })); m.rotation.set(-Math.PI / 2, 0, Math.random() * 6.28); m.position.y = .014; return m;
}

// El yazmasi gunes: tahta baski gibi, duz ve dalgali isinlar arkadan tek tek uzar
export function gunes() {
  const N = 24, L = []; for (let i = 0; i < N; i++) { const uz = i % 2 ? 96 : 70, g = i % 2 ? 8.5 : 7, a = i * 360 / N, dal = i % 2;
    const kenar = s => Array.from({ length: 13 }, (_, k) => { const t = k / 12; return `${(s * g * (1 - t) ** .8 + (dal ? Math.sin(t * 9.4) * 4.4 * (1 - t * .5) : 0)).toFixed(1)},${(-56 - t * uz).toFixed(1)}`; });
    const tarama = Array.from({ length: 5 }, (_, k) => { const t = .1 + k * .13, y = -56 - t * uz, x = dal ? Math.sin(t * 9.4) * 4.4 * (1 - t * .5) : 0, w = g * (1 - t) ** .8 * .8; return `M${(x + w * .1).toFixed(1)} ${y.toFixed(1)}L${(x + w).toFixed(1)} ${(y - 1.6).toFixed(1)}`; }).join('');
    L.push(`<g transform="rotate(${a})"><g class="isin" style="--g:${(Math.min(i, N - i) * 13 + (dal ? 0 : 70))}ms"><path d="M${[...kenar(-1), ...kenar(1).reverse()].join('L')}Z" class="${dal ? 'al' : 'ak'}"/><path d="${tarama}"/></g></g>`); }
  return `<svg class="gunes" viewBox="-170 -170 340 340" aria-hidden="true"><g class="don">${L.join('')}<g class="cember"><circle r="58"/><circle r="51"/>${Array.from({ length: 36 }, (_, i) => `<circle class="nk" cx="${(Math.cos(i * Math.PI / 18) * 54.5).toFixed(1)}" cy="${(Math.sin(i * Math.PI / 18) * 54.5).toFixed(1)}" r="1.5"/>`).join('')}</g></g></svg>`;
}
export const DAMGA = '<svg class="damga" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8.7 5v10L12 22l-8.7-5V7zM12 6.500l5 8.5H7zM12 2v4.5M3.3 7L12 6.500 20.7 7 17 15l3.7 2M3.3 7L7 15l-3.7 2M7 15l5 7 5-7"/></svg>';
