// Temali zarlarin perdeleri: kan ayi, kapusonlu suikastci, acilan gul, ates kanatlari, kor dalgasi. Zar yaricapi birimdir
import * as T from 'three';
import { perde } from './perde.js';
import { ALAN, KES } from './suikastci.js';
const DUM = `vec4 gur(vec3 p){ return texture(uGur, p); }`;
// 6: kan ayi zarin arkasindan yukselir, onunden ince bulutlar gecer
export const ay = perde(8, DUM + 'const vec3 KAN = vec3(.62, .012, .02), KOR = vec3(1., .16, .1);', `
void main(){ vec2 p = vP - vec2(0., .55); float r = length(p), t = max(uT, 0.), dol = smoothstep(-.42, 0., uT), son = 1. - smoothstep(2.5, 3.2, uT); vec3 c = vec3(0.);
  float R = 3.35 * (.35 + .65 * (1. - pow(1. - dol, 3.))) * (1. + .05 * exp(-t * 5.) * sin(t * 20.)), d = r - R; vec4 w = gur(vec3(vP * .08, uT * .04)), n = gur(vec3(vP * vec2(.09, .2) + w.rg * .25, uT * .05));
  // gece
  float a = smoothstep(.1, .8, 1.35 - r / 5.6 - (n.r - .5) * .9) * dol * .86; c += vec3(.012, .001, .003) * a;
  // ay: krater ve denizler, kenari kararir
  vec2 q = p / R; float z = sqrt(max(0., 1. - dot(q, q))); vec3 yu = vec3(q, z); float ky = gur(yu * .3 + .1).r * .55 + gur(yu * .8 + .3).g * .33 + gur(yu * 1.9).r * .12, kr = gur(yu * .95 + .6).a; float yuz = smoothstep(.72, .34, ky) * .8 + .2; yuz *= .7 + .45 * smoothstep(.35, .7, kr); vec3 ayr = mix(KAN * .1, KAN * .62 + KOR * .1, yuz) * (.22 + .78 * pow(z, .6)); ayr += KOR * .35 * exp(-t * 4.) * step(0., uT);
  float ic = smoothstep(.03, -.03, d); c = mix(c, ayr, ic * dol); a = max(a, ic * dol);
  c += KAN * exp(-max(d, 0.) * 1.7) * (1. - ic) * .36 * dol * (.75 + .25 * sin(t * 2.2)) + KOR * exp(-abs(d) * 11.) * .2 * dol;
  // bulut seritleri
  float bu = smoothstep(.56, .8, n.r * .6 + gur(vec3(vP * vec2(.16, .5) + vec2(t * .05, 0.), .4)).g * .4) * smoothstep(5.8, 2., r); c = mix(c, vec3(.012, .001, .003) + KAN * .05, bu * .85 * dol); a = max(a, bu * .7 * dol);
  // acilista halka
  float RR = 1. + (1. - exp(-t * 3.2)) * 6.6; c += KOR * exp(-pow((r - RR) / (.1 + t * .8), 2.)) * exp(-t * 4.6) * step(0., uT) * .4; c += KAN * exp(-r * 1.6) * dol * step(uT, 0.) * .6;
  yaz(c * son, a * son); }`);
// 7: karanlik sis toplanir, kapusonlu golge soldan firlayip zari keser gecer, sagda cokup kalir. Bir an sonra kesik parlar, sis ikiye ayrilir. Golge dumana karisir. Resim: suikastci.js
const EGRI = 'const vec3 AY = vec3(.36, .66, .82); float egri(float x){ return .1 + .038 * x * x + .015 * x; }';
export const suikast = perde(9, DUM + EGRI + 'uniform sampler2D uAdam; const vec3 GECE = vec3(.0022, .003, .005);', `
vec4 adam(vec2 p, float b){ vec2 q = (p - vec2(${ALAN[0].toFixed(2)}, ${ALAN[1].toFixed(2)})) / vec2(${ALAN[2].toFixed(2)}, ${ALAN[3].toFixed(2)}); if (q.x < .003 || q.x > .997 || q.y < .003 || q.y > .997) return vec4(0.); return texture(uAdam, q, b) * smoothstep(0., .16, q.x); }
void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.), dol = smoothstep(-.42, -.04, uT), son = 1. - smoothstep(2.3, 3., uT), kt = uT - ${KES}; vec3 c = vec3(0.);
  // kesik: zarin icinden gecen yay. Sis iki yana kayar, aradan harita gorunur
  float v = p.y - egri(p.x), yan = sign(v), ac = kt < 0. ? 0. : (1. - exp(-kt * 10.)) * exp(-kt * .5) * (1. - smoothstep(1.3, 2.1, kt)), ucu = smoothstep(6.6, 2., abs(p.x + .3)), g = .3 * ac * ucu; vec2 m = p - vec2(-.35 * ac * yan, g * yan * .8);
  vec4 w = gur(vec3(m * .06, uT * .05 + .2)); float n = gur(vec3(m * vec2(.1, .15) + (w.rg - .5) * .35 + vec2(uT * .05, 0.), uT * .05)).r * .62 + gur(vec3(m * vec2(.26, .34) + (w.gb - .5) * .3, .4 + uT * .06)).g * .38;
  float d = 1.25 - length((m - vec2(.7, 1.25)) / vec2(6.3, 3.9)) * (1.55 - .4 * dol) - (n - .5) * 1.7, a = smoothstep(0., .8, d) * .9 * dol;
  // ay isigi alan sis: golge onunde kapkara secilsin
  float ay = exp(-length((p - vec2(3.1, 1.5)) / vec2(3.4, 2.4)) * 1.1) * smoothstep(-.1, .3, uT) + .3 * exp(-r * .7); c = GECE * a + AY * a * (ay * (.09 + .34 * smoothstep(.38, .72, n)) + .012 * smoothstep(.5, .75, n));
  float ara = kt < 0. ? 1. : smoothstep(g - .05, g + .04, abs(v)); ara = mix(1., ara, min(1., ac * 3.) * ucu); a *= ara; c *= ara; c += AY * exp(-max(abs(v) - g, 0.) * 11.) * ara * a * ac * ucu * .75;
  // golge: once kenari, sonra govdesi dumana karisir
  float eri = smoothstep(1.75, 2.55, uT), yan2 = smoothstep(.3, .7, gur(vec3(p * vec2(.3, .16) + vec2(0., -uT * .16), .7)).r * .65 + gur(vec3(p * .6, uT * .1)).g * .35) * .8 + .2 * smoothstep(-.6, 3., p.y); vec2 kay = (vec2(n, w.b) - .5) * vec2(1.4, 1.1) * eri; vec4 A = adam(p - kay - vec2(0., eri * .3), 0.); float kal = smoothstep(eri * 1.25 - .22, eri * 1.25 - .02, yan2 + .02) * (1. - smoothstep(.85, 1., eri));
  float h = A.a + A.r * 1.3, kn = 0.; for (int i = 1; i < 4; i++) { vec4 B = adam(p - kay - vec2(0., eri * .3) + vec2(-.028, .036) * float(i), float(i) * .5); kn += max(0., h - B.a - B.r * 1.3) / float(i); } kn *= .12 + .88 * smoothstep(.15, .24, uT);
  vec3 G = vec3(.0016, .0022, .0034) * A.a + AY * (.018 * A.r + .05 * A.g * (1. - A.b)) + AY * kn * .34 * (.55 + .45 * smoothstep(-.6, 2.8, p.y)) * (1. + 2.2 * exp(-max(kt, 0.) * 5.) * step(0., kt));
  float par = exp(-pow((p.x + p.y * .6 - 1.2 - 9. * max(0., uT - .16)) * 1.1, 2.)); G = mix(G, mix(vec3(.16, .23, .28), vec3(.8, .93, 1.), .35 + .65 * par) * (.45 + .55 * A.g), A.b); float ga = A.a * kal; c = mix(c, G / max(A.a, .001), ga); a = max(a, ga); c += AY * ga * smoothstep(.12, 0., yan2 + .02 - eri * 1.25) * eri * .06;
  yaz(c * son, a * son); }`, { uAdam: () => null });
// 7: hancerin havada biraktigi yay, sonra geciken kesik. Zarin onunden gecer
export const savur = perde(8, DUM + EGRI, `
void main(){ vec2 p = vP; float v = p.y - egri(p.x), t = uT, kt = t - ${KES}, x = clamp((p.x + 6.8) / 12.6, 0., 1.), gec = t - x * .125, ge = .34 * pow(sin(3.1416 * pow(x, .8)), .8) + .001; vec3 c = vec3(0.); float son = smoothstep(0., .03, x) * smoothstep(1., .97, x);
  float iz = smoothstep(0., .022, gec) * exp(-max(gec, 0.) * 9.) * son, bic = smoothstep(ge, ge * .1, v > 0. ? v * 2.4 : -v * .72); float tel = .6 + .4 * gur(vec3(p.x * .05, v * 1.6, .3)).r * 2.; c += mix(AY, vec3(1.), smoothstep(ge * .5, 0., abs(v))) * bic * iz * tel * 1.1 + AY * exp(-abs(v) * 5.) * iz * .35;
  if (kt > 0.) { float u = smoothstep(7., 1., abs(p.x)), k = .055 * u * exp(-kt * 5.) + .004; c += mix(AY, vec3(1.), .75) * smoothstep(k, k * .2, abs(v)) * u * exp(-kt * 3.6) * 1.6 + AY * exp(-abs(v) * (3. + kt * 14.)) * u * exp(-kt * 5.5) * .85 + vec3(.8, .94, 1.) * exp(-dot(p, p) * .5) * exp(-kt * 12.) * .7; }
  float P = max(c.r, max(c.g, c.b)); yaz(c, min(1., P * .55)); }`);
// 7, 1 gelince: yaprakta kivrilan golge lekesi, dumani disari kacar
export const golge = perde(3, DUM, `
void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.), b = 1.12 * (1. - exp(-t * 9.)); vec2 y = p / max(r, .001); float n = gur(vec3(y * .3, r * .1 - t * .13)).r * .65 + gur(vec3(p * .22, .3 - t * .12)).g * .35; float a = smoothstep(.12, -.25, r - b - (n - .5) * 1.5) * .95; vec3 c = vec3(.004, .005, .008) * a + vec3(.05, .1, .13) * smoothstep(.55, .8, n) * a * .5; yaz(c, a); }`);
// 8: zar gulun gobeginde kalir, tac yapraklari sirayla acilir. Kalp bicimli halka yayilir
export const gul = perde(8, DUM + 'const vec3 GUL = vec3(.60, .012, .07), PEM = vec3(.95, .27, .38);' + 'float kalp(vec2 p){ p.x = abs(p.x); if (p.y + p.x > 1.) return length(p - vec2(.25, .75)) - .35355; vec2 a = p - vec2(0., 1.), b = p - .5 * max(p.x + p.y, 0.); return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y); }', `
void main(){ vec2 p = vP; float r = length(p), th = atan(p.y, p.x), t = max(uT, 0.), dol = smoothstep(-.44, 0., uT), son = 1. - smoothstep(2.7, 3.3, uT); vec3 c = vec3(0.); vec4 w = gur(vec3(p * .07, uT * .05));
  float a = smoothstep(.1, .85, 1.25 - r / 6. - (w.r - .5) * .8) * dol * .55; c += vec3(.035, .002, .01) * a;
  for (int i = 0; i < 6; i++) { float f = float(i), ac = smoothstep(0., 1., clamp((uT + .4 - (5. - f) * .055) / .62, 0., 1.)); ac = ac + sin(ac * 3.1416) * .07; float R = mix(1., mix(4.55, 1.55, f / 5.), ac) * (1. + .012 * sin(t * 2. + f)), N = i < 2 ? 6. : 5., don = f * .8 + (1. - ac) * 1.6 + t * .03, u = (th + don) / 6.2832 * N, k = floor(u), v = fract(u) - .5;
    // her tac yapragi bir yanindaki komsusunun ustune biner
    float buk = (gur(vec3(cos(th + don) * .35, sin(th + don) * .35, f * .17)).r - .5) * .34, lob = R * (1. - .2 * pow(abs(v) * 2., 2.6) + buk * .35) , d = r - lob; float ic = smoothstep(.035, -.035, d); if (ic > 0.) { float x = r / lob, yan = smoothstep(-.5, .5, v), kiv = smoothstep(.86, .98, x + buk * .1), dam = gur(vec3(cos(th + don) * 2.2, sin(th + don) * 2.2, x * .25 + f * .3)).r; vec3 y = mix(GUL * .06, GUL * .8, smoothstep(.5, .95, x)) * (.62 + .5 * yan) * (.8 + .35 * dam); y = mix(y, mix(GUL, PEM, .5) * (.75 + .4 * yan), kiv * .6); y *= mix(.42, 1., smoothstep(-.5, -.3, v)) * (1. + .22 * smoothstep(.1, .5, v)); y = mix(y, y * 1.25 + PEM * .06, exp(-t * 2.) * .8); c = mix(c, y, ic * dol); a = max(a, ic * dol * .98); }
    else c *= mix(1., .55 + .45 * smoothstep(0., .5, d), step(d, .5) * dol); }
  // kalp dalgalari: iki atis
  for (int i = 0; i < 2; i++) { float s = uT - float(i) * .34; if (s < 0.) continue; float R = 1.4 + (1. - exp(-s * 2.6)) * 6.4, d = abs(kalp(p / R + vec2(0., .56))) * R; c += mix(GUL, PEM, .6) * (exp(-pow(d / (.06 + s * .28), 2.)) * exp(-s * 3.4) * 1.1); a = max(a, exp(-pow(d / (.08 + s * .2), 2.)) * exp(-s * 3.4) * .6); }
  c += PEM * exp(-r * r * .22) * exp(-t * 9.) * step(0., uT) * .5 + GUL * exp(-r * 1.5) * dol * step(uT, 0.) * .7; yaz(c * son, a * son); }`);
// 9: atesten iki kanat acilir. Parmak uclari JS'ten gelir (uKan: bilek, dort parmak ucu), zar boyunca ortalari gorunur
export const kanat = perde(9, DUM + 'uniform vec2 uKan[7]; const vec3 ATES = vec3(1., .14, .012), KIZ = vec3(.42, .014, .006), AK = vec3(1., .36, .08);', `
float dogru(vec2 p, vec2 a, vec2 b, out float h){ vec2 q = p - a, d = b - a; h = clamp(dot(q, d) / dot(d, d), 0., 1.); return length(q - d * h); }
void main(){ vec2 p = vec2(abs(vP.x), vP.y); float r = length(p), t = max(uT, 0.), dol = smoothstep(-.4, 0., uT), son = 1. - smoothstep(2.3, 3.1, uT); vec3 c = vec3(0.);
  vec4 w = gur(vec3(vP * .09, uT * .12)), n1 = gur(vec3(vP.x * .15, vP.y * .1 - uT * .42, uT * .08) + (w.rga - .5) * .22), n2 = gur(vec3(vP.x * .36, vP.y * .22 - uT * .85, .4) + (n1.rga - .5) * .2); float n = n1.r * .58 + n2.g * .42;
  // zar: cokgen, parmak aralari iceri oyuk. d < 0 icerisi
  float d = 1e3, s = 1.; for (int i = 0, j = 6; i < 7; j = i, i++) { vec2 e = uKan[j] - uKan[i], q = p - uKan[i], b = q - e * clamp(dot(q, e) / dot(e, e), 0., 1.); d = min(d, dot(b, b)); bvec3 k = bvec3(p.y >= uKan[i].y, p.y < uKan[j].y, e.x * q.y > e.y * q.x); if (all(k) || all(not(k))) s = -s; } d = s * sqrt(d);
  for (int i = 2; i < 5; i++) { vec2 o = (uKan[i] + uKan[i + 1]) * .5, y = o - uKan[1]; float R = length(uKan[i] - uKan[i + 1]) * .62; o += normalize(y) * R * .62; d = max(d, R - length(p - o)); }
  float kem = 9., kal = 0., h; for (int i = 2; i < 6; i++) { float q = dogru(p, uKan[1], uKan[i], h); q -= .085 * (1. - h * .8); if (q < kem) kem = q; } { float q = dogru(p, uKan[0], uKan[1], h) - .15; kem = min(kem, q); }
  float ic = smoothstep(.05, -.05, d + (n - .5) * .22) * dol, koyu = smoothstep(7.5, 1., r); float a = smoothstep(.1, .8, 1.25 - r / 6.4 - (w.r - .5) * .7) * dol * .6; c += vec3(.012, .002, .001) * a;
  // deri: arkasindan ates gecer, damarli
  float dmr = pow(1. - abs(gur(vec3(p * .3, .2)).g * 2. - 1.), 10.); vec3 der = mix(KIZ * .22, KIZ * 1.1 + ATES * .16, smoothstep(.3, .8, n)) * (.55 + .7 * smoothstep(-1.6, 0., d)); der += ATES * .16 * dmr; c = mix(c, der, ic); a = max(a, ic);
  c = mix(c, vec3(.02, .004, .003) + ATES * .22 * smoothstep(-.05, .0, kem), smoothstep(.03, -.03, kem) * dol); a = max(a, smoothstep(.03, -.03, kem) * dol * .97); c += ATES * exp(-max(kem, 0.) * 13.) * .1 * dol;
  // kenardan yukari yalayan alev
  float dd = max(min(d, kem), 0.), al = smoothstep(.0, .55, n * 1.5 - .42 - dd * (.62 + .25 * smoothstep(1., -3., p.y)) + exp(-t * 4.) * .3) * step(0., d) * dol; vec3 fl = mix(KIZ, ATES, smoothstep(.1, .6, al)); fl = mix(fl, AK, smoothstep(.75, 1.1, al + (n - .5)) * .7); c = mix(c, fl * 1.15, al * .92); a = max(a, al * .85); c += ATES * exp(-abs(d) * 5.) * .4 * dol * (.5 + n);
  // patlama: zarin cevresinden yukari puskuren ates
  float pt = exp(-t * 2.4) * step(0., uT), yb = length(vec2(vP.x, vP.y > 0. ? vP.y * .42 : vP.y * 1.2)), pf = smoothstep(.0, .55, (n - .5) * 2.6 + (1.0 + pt * 2.2 - yb) * .7) * smoothstep(0., .08, uT) * smoothstep(1.5, .5, uT); c = mix(c, mix(mix(KIZ, ATES, smoothstep(.1, .6, pf)), AK, smoothstep(.75, 1.3, pf + n - .5)), pf * .9); a = max(a, pf * .9);
  c += AK * exp(-r * r * .16) * exp(-t * 10.) * step(0., uT) * .7 + ATES * exp(-r * 1.4) * dol * step(uT, 0.) * .8; float RR = 1. + (1. - exp(-t * 3.4)) * 7.6; c += ATES * exp(-pow((r - RR) / (.12 + t * .9), 2.)) * exp(-t * 4.4) * step(0., uT) * .3; yaz(c * son, a * son); }`, { uKan: () => Array.from({ length: 7 }, () => new T.Vector2()) });
// kapaliyken parmaklar yukari toplanir, acilinca yelpaze olur. ac: 0..1.2, cirp: -1..1
export function kanatAc(m, ac, cirp) {
  const U = m.material.uniforms.uKan.value, A = [[.95, .42, 1.25], [1.33, .72, 4.9], [1.16, .17, 6.4], [1.02, -.2, 5.6], [.86, -.62, 4.4]], bi = .95 + (.72 - .95) * ac + cirp * .1; U[0].set(.35, .1); U[1].set(.35 + Math.cos(bi + .25) * 2.6 * (.4 + .6 * ac), .2 + Math.sin(bi + .25) * 2.6);
  for (let i = 1; i < 5; i++) { const [k, a, u] = A[i], e = 1.45 + (a - 1.45) * ac + cirp * (.05 + i * .035), uz = (u - 1.6) * (.45 + .55 * ac); U[i + 1].set(U[1].x + Math.cos(e) * uz, U[1].y + Math.sin(e) * uz); } U[6].set(.2, -1.1 * ac - .2); return m;
}
// 9, 1 gelince: sonen atesin dumani
export const duman = perde(6, DUM, `
void main(){ vec2 p = vP; float t = max(uT, 0.); vec4 w = gur(vec3(p.x * .12, p.y * .1 - t * .2, t * .06)); float n = gur(vec3(p.x * .2, p.y * .13 - t * .34, .3) + (w.rga - .5) * .3).r, gen = .5 + max(0., p.y) * .24, ust = -.4 + t * 3.4, a = smoothstep(gen + .3, gen * .2, abs(p.x + (w.g - .5) * 1.6 * smoothstep(0., 3., p.y)) + (n - .5) * 1.1) * smoothstep(-.7, .3, p.y) * smoothstep(ust + .8, ust - 1.4, p.y) * smoothstep(0., .25, uT) * (1. - smoothstep(1.7, 3., uT)) * .62; yaz(mix(vec3(.035), vec3(.16, .15, .145), n) * a, a); }`);
