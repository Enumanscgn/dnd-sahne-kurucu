// DM'in zari icin iki perde: zarin arkasinda acilan goz (20) ve zari yutan bosluk (1). Koordinat birimi zar yaricapi, zar ortada durur
import * as T from 'three';
import { gurultu } from './gurultu.js';
const duz = new T.PlaneGeometry(1, 1), ortak = b => `varying vec2 vP; uniform highp sampler3D uGur; uniform float uT, uCik; uniform vec3 uKart, uRenk; const vec3 MOR = vec3(.30, .05, .72), LILA = vec3(.68, .44, .95), GECE = vec3(.0035, .001, .008);
float kart(){ return 1. - smoothstep(uKart.z + 2., uKart.z - 7., gl_FragCoord.y) * smoothstep(uKart.x - 2., uKart.x + 5., gl_FragCoord.x) * smoothstep(uKart.y + 2., uKart.y - 5., gl_FragCoord.x); } // yapragin arkasinda kalir
float kiy(vec2 p){ return smoothstep(${b}., ${b - 1.8}, length(p)); }
void yaz(vec3 c, float a){ float k = kart() * kiy(vP) * (1. - uCik); gl_FragColor = vec4(pow(max(c, 0.), vec3(.4545)) * k, clamp(a, 0., 1.) * k); }`;
const perde = (b, govde) => () => {
  const m = new T.Mesh(duz, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true,
    uniforms: { uGur: { value: gurultu() }, uT: { value: -1 }, uCik: { value: 0 }, uKart: { value: new T.Vector3(0, 0, -99) }, uRenk: { value: new T.Color() } },
    vertexShader: `varying vec2 vP; void main(){ vP = (uv - .5) * ${2 * b}.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`, fragmentShader: ortak(b) + govde })); m.renderOrder = -1; m.boy = 2 * b; return m;
};
// uT: acilmadan beri gecen saniye. Eksi degerde karanlik toplanir, ortada ince bir isik cizgisi belirir
export const goz = perde(8, `
// badem bicimli goz: x -1..1, donen: kapak icine uzaklik
float badem(vec2 p, float ac){ float k = max(0., 1. - p.x * p.x); return min(.56 * pow(k, .85) * ac - p.y, p.y + .5 * pow(k, 1.1) * ac); }
float kucuk(vec2 p, vec2 m, float b, float t0){ float t = uT - t0, ac = smoothstep(0., .22, t) * (1. - .96 * exp(-pow((t - .85 - t0 * .4) / .06, 2.))) * (1. - smoothstep(1.9, 2.3, uT - t0 * .3)); vec2 q = (p - m) / b; if (abs(q.x) > 1.) return 0.; float d = badem(q, max(ac, .001)), r = length(q * vec2(1., .9)); return smoothstep(0., .07, d) * step(.02, ac) * (.25 + 1.4 * smoothstep(.62, .2, r)) * smoothstep(.05, .11, abs(q.x) + max(0., abs(q.y) - .3) * .3); }
void main(){
  vec2 p = vP; float r = length(p); if (r > 8.) discard; float t = max(uT, 0.), dol = smoothstep(-.45, 0., uT), son = 1. - smoothstep(2.3, 3., uT); vec3 c = vec3(0.);
  vec3 k = vec3(p * .085 * (1. - .06 * r / 8.), t * .035); vec4 w = texture(uGur, k + .2); vec4 n = texture(uGur, k * 1.9 + (w.rga - .5) * .5 + vec3(0., -t * .05, 0.));
  // karanlik zarin cevresine toplanir, duman gibi dalgalanir
  float a = smoothstep(.12, .72, (1.42 - r / 5.4) - (n.r - .5) * 1.15) * dol * mix(.55, .93, smoothstep(-.05, .3, uT)) * son; c += GECE * a + MOR * .05 * a * pow(n.g, 2.);
  float isl = pow(1. - abs(n.r * 2. - 1.), 9.); c += MOR * isl * a * .16;
  // kapaklar acilir, bir kez kirpar
  float ac = smoothstep(-.02, .3, uT) * (1. + .16 * exp(-t * 4.) * sin(t * 13.)) * (1. - .97 * exp(-pow((uT - 1.45) / .07, 2.))) * (1. - smoothstep(2.25, 2.55, uT)); ac = max(ac, .012 * dol);
  vec4 kv = texture(uGur, vec3(p.x * .22, p.y * .1 - t * .06, .45)); vec2 q = (p - vec2(0., .22)) / vec2(4.3, 4.3); q.y += (w.g - .5) * .09 + (kv.r - .5) * .05 * smoothstep(-.3, .4, uT); float d = badem(q, ac), ic = smoothstep(0., .035, d) * step(abs(q.x), 1.);
  // goz aki kara, icinde damarlar. Iris: disari dogru lifli, ortasinda dikey yarik
  float R = length(vec2(p.x, p.y - .22)), aci = atan(p.y - .22, p.x); vec2 yo = vec2(cos(aci), sin(aci)); float lif = texture(uGur, vec3(yo * 1.05, R * .07 - t * .03)).r * .55 + texture(uGur, vec3(yo * 2.6, R * .16 + .3)).g * .45; lif = smoothstep(.3, .78, lif);
  float bak = 1.02 + .1 * exp(-t * 2.) , ir = smoothstep(2.12 * bak, 1.98 * bak, R), damar = pow(1. - abs(texture(uGur, vec3(p * .16, .7)).g * 2. - 1.), 22.); vec3 g = GECE + MOR * damar * .22 * smoothstep(4.4, 1.9, R) + MOR * .035 * smoothstep(3.6, 1.9, R);
  vec3 iris = mix(MOR * .22, MOR * 1.25, lif) + LILA * pow(lif, 3.) * smoothstep(2., 1.1, R) * .8; iris *= smoothstep(2.12, 1.62 + lif * .2, R) * .95 + .05; iris *= .3 + .7 * smoothstep(2.35, .7, p.y + .35 * (1. - ac)); float yar = smoothstep(0., .1, abs(p.x) - .62 * pow(max(0., 1. - pow((p.y - .22) / 1.86, 2.)), .8)); iris = mix(GECE * .5, iris, yar);
  g = mix(g, iris, ir); g *= smoothstep(0., .16, d) * .85 + .15; c = mix(c, g, ic * son); a = max(a, ic * .97 * son);
  // kapak kenari mor yanar, yukari dogru yalazlanir
  float dis = -d * 4.3, yal = texture(uGur, vec3(p.x * .16, p.y * .1 - t * .42, .2)).r * .6 + texture(uGur, vec3(p.x * .4, p.y * .22 - t * .8, .6)).g * .4, uz = step(abs(q.x), 1.06);
  c += (mix(MOR, LILA, exp(-abs(dis) * 16.)) * exp(-abs(dis) * mix(7., 24., kv.g)) * (.25 + 1.1 * kv.a * kv.a) + MOR * smoothstep(.42, .85, yal + .2 - dis * .3) * smoothstep(0., .1, dis) * step(p.y, 9.) * smoothstep(-.4, .6, p.y) * exp(-dis * .95) * .8) * uz * dol * son * (.45 + .55 * smoothstep(0., .2, uT)) * smoothstep(1.06, .8, abs(q.x));
  // karanlikta baska gozler de acilir
  float kg = kucuk(p, vec2(-3.6, 2.75), .52, .42) + kucuk(p, vec2(3.3, 3.05), .62, .6) + kucuk(p, vec2(-4.7, .95), .38, .78) + kucuk(p, vec2(4.75, 1.3), .44, .5) + kucuk(p, vec2(-1.55, 3.95), .4, .7) + kucuk(p, vec2(1.75, 4.25), .33, .88); c += mix(MOR, LILA, .22) * kg * .6;
  // acilis parlamasi
  c += LILA * exp(-R * R * .2) * exp(-t * 13.) * step(0., uT) * .35 + MOR * exp(-r * 2.4) * dol * step(uT, 0.) * .5; float RR = 1. + (1. - exp(-t * 3.4)) * 6.6; c += mix(MOR, LILA, .4) * exp(-pow((r - RR) / (.1 + t * .7), 2.)) * exp(-t * 5.) * step(0., uT) * .22;
  yaz(c, a); }`);
// uT 0..1: bosluk acilir, 1..: kucuk bir yarik olarak kalir
export const bosluk = perde(6, `
void main(){
  vec2 p = vP; float r = length(p); if (r > 6.) discard; float t = max(uT, 0.), ac = smoothstep(.1, .62, uT), kap = smoothstep(1.12, 1.4, uT), R = mix(1.28 * ac * (1. + .05 * sin(t * 17.)), .8, kap); vec3 c = vec3(0.);
  // her sey donerek ortaya akar
  float don = 2.6 / (r + .35) + t * 3.2 * (1. - kap * .72), si = sin(don), co = cos(don); vec2 y = mat2(co, -si, si, co) * p / max(r, .001); float n = texture(uGur, vec3(y * (.42 + r * .05), r * .13 + t * .55)).r * .6 + texture(uGur, vec3(y * 1.15, r * .3 + t * .9)).g * .4, ser = smoothstep(.44, .78, n);
  float gir = ac * mix(1., .4, kap), a = gir * smoothstep(5.4, 1.2, r + (n - .5) * 1.6) * .9; c += GECE * a;
  c += mix(MOR, LILA, smoothstep(.7, .95, n)) * ser * exp(-max(0., r - R) * mix(.75, 1.9, kap)) * gir * smoothstep(R - .05, R + .35, r) * 1.05;
  float h = (r - R); c += (LILA * exp(-abs(h) * 26.) * .9 + MOR * exp(-abs(h) * 6.) * .8) * ac * (1. - .35 * kap); float ic = smoothstep(R + .02, R - .05, r) * step(.01, ac); c *= 1. - ic * .985; a = max(a, ic * .97);
  // kapanirken disari vuran ince halka
  float s = max(0., uT - 1.12), RR = .8 + (1. - exp(-s * 4.)) * 4.6; c += mix(MOR, LILA, .5) * exp(-pow((r - RR) / (.07 + s * .6), 2.)) * exp(-s * 7.) * step(.0001, s) * .3;
  yaz(c, a); }`);
