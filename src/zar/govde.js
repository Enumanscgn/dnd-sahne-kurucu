// Zarin govdesi, malzemesi ve oyma rakamlari
import * as T from 'three';
import { bicim, tohum } from './fizik.js';
import { gurultu } from './gurultu.js';
import { TEMA, YARDIM, YUZEY, ERIR } from './yuzey.js';
const PAH = .045, YAZI = 'Texturina,Georgia,serif', onbellek = {};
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

// Tipler: 1 duman tasi, 2 oyma kemik, 3 dovme demir, 4 karanlik goz (yalniz DM), 5 ve sonrasi yuzey.js. Ortak isler (kenara uzaklik, catlak, eriyip dokulme) bir yerde, her tipin kendi yuzeyi ayri
const TEPE = `attribute float aKenar; varying vec3 vYer, vGoz, vNl, vGun; varying float vKenar; uniform float uErime, uZaman; uniform vec3 uAsagi; uniform highp sampler3D uGur;
#if TIP == 4
// bosluga cekilir: ortasi once gider, kenarlari donerek pesinden akar. uAsagi kameraya bakar
vec3 erit(vec3 p){ float e = uErime, z = dot(p, uAsagi); vec3 y = p - uAsagi * z; float r = length(y), k = smoothstep(r * .42, .42 + r * .58, e), a = e * e * (5.2 - r * 2.4) + k * 1.6; y = y * cos(a) + cross(uAsagi, y) * sin(a); return y * (1. - k) * (1. + e * .25 * (1. - k)) + uAsagi * (z * (1. - e * .75) - k * 1.1); }
#else
// murekkep gibi asagi akar: once kosesi yuvarlanir, sonra coker, alti yayilir, yer yer damlar
vec3 erit(vec3 p){ float e = uErime, y = dot(p, uAsagi), ko = texture(uGur, (p - uAsagi * y) * .72 + .3).r; vec3 yan = p - uAsagi * y; p = mix(p, normalize(p) * .98, smoothstep(0., .35, e) * .8); y = dot(p, uAsagi); yan = p - uAsagi * y; float c = smoothstep(.1, 1., e), dam = smoothstep(.52, .8, ko) * smoothstep(.25, 1., e) * (1. - smoothstep(-.2, .7, y)); return yan * (1. + c * .34 - dam * .25) + uAsagi * (mix(y, -.78 + (y + 1.) * .16, c) - dam * (.42 + ko * .4)); }
#endif`, PARCA = `
varying vec3 vYer, vGoz, vNl, vGun; varying float vKenar; uniform highp sampler3D uGur; uniform vec4 uYuz[20]; uniform int uYuzN;
uniform vec3 uKoyu, uRenk, uAcik, uKor, uKay, uOn, uAsagi; uniform float uEk, uIsik, uKul, uCat, uEri, uSonuk, uZaman, uMur, uErime, uGoz; float gCat, gPuruz, gMetal, gCila; vec3 gRenk, gKor, gEgri, gOz; // gOz: zarin uzayinda egim
// d: yuz kenarina uzaklik, s: kenar boyunca yer
vec2 kenar(vec3 n){ float d = 9., s = 0.; for (int i = 0; i < uYuzN; i++) { vec3 m = uYuz[i].xyz; float c = dot(m, n); if (c > .99 || c < -.99) continue; float u = (uYuz[i].w - dot(m, vYer)) / sqrt(1. - c * c); if (u < d) { d = u; s = dot(vYer, normalize(cross(n, m))); } } return vec2(d, s); }
vec3 yuzN(vec3 n){ float en = -2.; vec3 r = n; for (int i = 0; i < uYuzN; i++) { float c = dot(uYuz[i].xyz, vYer) - uYuz[i].w; if (c > en) { en = c; r = uYuz[i].xyz; } } return r; }${YARDIM}
void govde(){
  vec3 bak = normalize(vYer - vGoz), n = normalize(vNl); vec4 g = texture(uGur, vYer * .21 + uKay); gEgri = gOz = vec3(0.); gKor = vec3(0.); gMetal = 0.; gCila = 1.;
  float kr = texture(uGur, vYer * .3 + uKay.yzx + (g.rga - .5) * .09).b, ac = smoothstep(0., .5, uCat * 3.1 - distance(vYer, uOn)); gCat = ac * (1. - smoothstep(.05, .13 + .06 * uCat, kr));
#if TIP == 1 || TIP == 4 || TIP == 5 || TIP == 6 || TIP == 8
  // isik yuzden kirilip iceri girer, dumanin icinden gecer, arka yuzlerden geri doner
  vec3 ry = refract(bak, n, .66), sn = -bak; float son = 3.;
  for (int i = 0; i < uYuzN; i++) { float d = dot(uYuz[i].xyz, ry); if (d > .001) { float t = (uYuz[i].w - dot(uYuz[i].xyz, vYer)) / d; if (t < son) { son = max(t, 0.); sn = uYuz[i].xyz; } } }
  float ad = son / 5., gec = 1., kor = 0.; vec3 ic = vec3(0.);
#endif
#if TIP == 1
  for (int i = 0; i < 5; i++) {
    vec3 p = vYer + ry * ad * (float(i) + .5); vec4 q = texture(uGur, p * .15 + uKay), s = texture(uGur, p * .24 + (q.rga - .5) * .5 + uKay.zxy + vec3(0., uZaman * .014, 0.));
    float duman = smoothstep(.38, .76, s.r), damar = pow(1. - abs(s.g * 2. - 1.), 14.), a = 1. - exp(-ad * (1. + duman * 3.2));
    ic += gec * a * (mix(uKoyu, uRenk, duman * duman) * (1.3 - float(i) * .16) + uAcik * damar * duman * .9); kor += gec * a * (damar * 3. + duman * .55); gec *= 1. - a;
  }
  float donen = dot(reflect(ry, sn), vGun); ic += gec * (uKoyu * .6 + uRenk * (.06 + 1.7 * smoothstep(.2, 1., donen)) + uAcik * .9 * smoothstep(.8, 1., donen));
  // kenarlar altin degil, ayni tasin asinmis hali
  float asin = smoothstep(.42, .8, texture(uGur, vYer * 1.1 + uKay).r * .6 + texture(uGur, vYer * 2.7).g * .4); gRenk = mix(ic, mix(uRenk, uAcik, .45 + .55 * asin), vKenar * (.16 + .62 * asin));
  gPuruz = .3 + (asin - .5) * .22 + vKenar * .1 + uKul * .55; gCila = 1. - uKul * .9;
  gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.3, .59, .11))) * .8 + vec3(.06, .055, .05), max(uKul, uSonuk * .8));
  gKor = gRenk * .42 * (1. - uKul * .7) + uKor * uIsik * (kor * kor * 1.5 + pow(1. - saturate(-dot(bak, n)), 2.6) * .5 + vKenar * .22);
#elif TIP == 4
  // kara cam: icinde agir agir donen mor bir bosluk, uzak yildizlar, bazen de disari bakan bir goz
  for (int i = 0; i < 5; i++) {
    vec3 p = vYer + ry * ad * (float(i) + .5); float don = uZaman * .16 + 1.5 / (length(p) + .45), si = sin(don), co = cos(don); vec3 r = vec3(co * p.x - si * p.z, p.y, si * p.x + co * p.z);
    vec4 q = texture(uGur, r * .17 + uKay), s = texture(uGur, r * .27 + (q.rga - .5) * .55 + uKay.zxy); float bul = smoothstep(.47, .8, s.r), dam = pow(1. - abs(s.g * 2. - 1.), 16.), a = 1. - exp(-ad * (.45 + bul * 3.4));
    ic += gec * a * (mix(uKoyu, uRenk, bul) * (1.25 - float(i) * .14) + uAcik * dam * bul * .75); kor += gec * a * (dam * 2.2 + bul * .7); gec *= 1. - a;
  }
  for (int i = 0; i < 2; i++) { vec3 y = (vYer + ry * son * (i == 0 ? .96 : .5)) * (i == 0 ? 6.5 : 4.5) + uKay * 9., h = fract(sin(vec3(dot(floor(y), vec3(127.1, 311.7, 74.7)), dot(floor(y), vec3(269.5, 183.3, 246.1)), dot(floor(y), vec3(113.5, 271.9, 124.6)))) * 43758.5453); ic += (uAcik + .3) * smoothstep(.12, .0, length(fract(y) - .3 - h * .4)) * step(.76, h.x) * (.55 + .45 * sin(uZaman * 2. + h.y * 40.)) * 1.5 * gec * (1. - uEk); }
  ic += gec * uRenk * .5 * smoothstep(.1, 1., dot(reflect(ry, sn), vGun));
  if (uGoz > .001) { // gozun duzlemi zarin ortasinda, hep kameraya doner. uAsagi burada zarin uzayinda yukari
    vec3 e = normalize(vGoz), sa = normalize(cross(uAsagi, e)), yo = normalize(mix(bak, ry, .16)), p = vYer + yo * max(0., -dot(vYer, e) / dot(yo, e)); vec2 g2 = vec2(dot(p, sa), dot(p, uAsagi)) / .8; float kb = max(0., 1. - g2.x * g2.x), ka = min(.58 * pow(kb, .85) * uGoz - g2.y, g2.y + .52 * pow(kb, 1.1) * uGoz), R = length(g2), li = texture(uGur, vec3(g2 / max(R, .01) * 1.1, R * .3)).r;
    float icte = smoothstep(0., .05, ka) * step(abs(g2.x), 1.), iris = smoothstep(.53, .47, R), yar = smoothstep(.0, .05, abs(g2.x) - .13 * sqrt(max(0., 1. - g2.y * g2.y * 4.6))); ic = mix(ic, uKoyu * .6 + iris * yar * (mix(uRenk, uKor, li) * (1.1 + smoothstep(.5, .16, R)) + uAcik * pow(li, 3.) * .8), icte * .94); ic += uKor * exp(-abs(ka) * 26.) * step(abs(g2.x), 1.02) * min(1., uGoz * 3.) * .9; }
  vec2 k = kenar(yuzN(n)); float e4 = fwidth(k.x) * .8 + .002, ciz = (1. - smoothstep(.008 - e4, .008 + e4, abs(k.x - .088))) * (1. - vKenar), asin = smoothstep(.4, .75, texture(uGur, vYer * 1.4 + uKay).r);
  gRenk = mix(ic, uKoyu * 1.5 + uRenk * .35 * asin, vKenar * .8); gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.33))) * .5 + vec3(.03, .028, .035), uSonuk * .8); gPuruz = .16 + vKenar * .12 + asin * .05; gCila = .7 - uSonuk * .4;
  gKor = (ic * .42 + mix(uKor, uAcik, .35) * ciz * (.2 + uIsik * 1.1) + uKor * (vKenar * (.03 + .1 * asin) + pow(1. - saturate(-dot(bak, n)), 3.) * .16)) * (1. - uSonuk * .85) + uKor * uIsik * (kor * kor * .8 + vKenar * .22);
  gCat = ac * (1. - smoothstep(.012, .05 + .03 * uCat, kr)); gKor += (uKor * 2. + uAcik * .45) * gCat * min(1., uCat * 2.);
#elif TIP == 2
  // eski kemik: lifli, gozenekli, kenarlari elde asinmis. Yuzlere murekkepli cerceve oyulmus
  float lif = texture(uGur, vYer * vec3(.5, 1.9, .5) + uKay).r, leke = texture(uGur, vYer * .33 + uKay.zxy).a, goz = smoothstep(.74, .9, texture(uGur, vYer * vec3(2.9, 1.2, 2.9) + uKay).g);
  gRenk = mix(uAcik, uRenk, smoothstep(.3, .8, lif) * .55 + smoothstep(.45, .85, leke) * .6); gRenk = mix(gRenk, uKoyu, goz * .5); vec3 fn = yuzN(n); vec2 k = kenar(fn); float e = fwidth(k.x) * .8 + .002, ince = texture(uGur, vYer * 2.3).r;
  gRenk = mix(gRenk, uKoyu, (1. - smoothstep(.0, .16, k.x)) * .5 * (1. - vKenar)); gRenk = mix(gRenk, uAcik * 1.06, vKenar * smoothstep(.3, .6, ince));
  float dis = 1. - smoothstep(.013 - e, .013 + e, abs(k.x - .105)), ic2 = 1. - smoothstep(.007 - e, .007 + e, abs(k.x - .19)), tk = abs(fract(k.y * 11.) - .5) * 2., dis2 = smoothstep(-.06, .06, tk - (k.x - .11) / .056) * step(.105, k.x) * step(k.x, .168);
  float oy = max(max(dis, ic2 * .85), dis2 * .8) * smoothstep(.2, .5, ince + .12) * (1. - vKenar); gRenk = mix(gRenk, mix(vec3(.46, .38, .27), uKor * .32, step(.3, uAcik.r)), oy * .9); gPuruz = .5 + goz * .3 + oy * .3; gCila = .4;
  gEgri = (texture(uGur, vYer * 1.3 + uKay).rga - .5) * .12;
  // 1 gelince murekkep rakamdan disari sizar, zari kaplar
  float mu = smoothstep(-.02, .05, uMur * 3.6 - .25 - distance(vYer, uOn) - (g.r - .5) * 1.3 - (ince - .5) * .25) * step(.001, uMur); gRenk = mix(gRenk, vec3(.012, .009, .011), mu); gPuruz = mix(gPuruz, .16, mu); gCila = mix(gCila, 1., mu); gEgri *= 1. - mu;
  gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.33))) * .42, uSonuk); gRenk *= mix(vec3(1.), uAcik, .0); gKor = uKor * uIsik * oy * 1.1;${YUZEY}#else
  // cekicle dovulmus kara demir: ezik ezik yuzey, kalin cerceve, asinmis kenar
  vec3 fn = yuzN(n); vec2 k = kenar(fn); float ezik = texture(uGur, vYer * .95 + uKay).r, ince = texture(uGur, vYer * 2.6 + uKay).g, cer = 1. - smoothstep(.115, .125, k.x), yiv = 1. - smoothstep(.012, .02, abs(k.x - .128));
  gEgri = (texture(uGur, vYer * .85 + uKay).rga - .5) * mix(1.15, .4, max(cer, vKenar)) + (texture(uGur, vYer * 3.1).rga - .5) * .2;
  gRenk = mix(uKoyu, uRenk, smoothstep(.25, .8, ezik)); gRenk = mix(gRenk, uRenk * 1.35, cer * .55); gRenk = mix(gRenk, uAcik, vKenar * (.3 + .7 * smoothstep(.35, .65, ince))); gRenk *= 1. - .8 * yiv * (1. - vKenar);
  gMetal = .92; gPuruz = mix(.5, .4, cer) + (ince - .5) * .3 - vKenar * .12; gCila = 0.;
  float isi = smoothstep(.0, .5, uIsik * 1.5 - distance(vYer, uOn) * .42 - g.r * .75 + .1), ho = texture(uGur, vYer * .5 + uKay + vec3(0., uZaman * .03, 0.)).r;
  float kab = smoothstep(.35, .7, ho * .6 + ince * .4); gKor = uKor * isi * isi * (.06 + .95 * kab) * (.36 + uIsik * .42) + mix(uKor, vec3(1., .85, .75), .5) * pow(isi, 4.) * kab * max(0., uIsik - .9) * .9 + uKor * yiv * (1. - vKenar) * min(uIsik, 1.) * 1.8;
  float pas = smoothstep(-.05, .22, uKul * 1.55 - g.r * .7 - ince * .5); vec3 pr = mix(vec3(.17, .065, .03), vec3(.34, .13, .055), ince); pr = mix(pr, vec3(.07, .04, .03), smoothstep(.55, .8, ezik) * .7); gRenk = mix(gRenk, pr, pas); gMetal *= 1. - pas; gPuruz = mix(gPuruz, .95, pas); gEgri += (texture(uGur, vYer * 4.3).rga - .5) * pas * .9; gKor *= 1. - pas; gRenk = mix(gRenk, gRenk * .35, uSonuk); gRenk *= 1. - .8 * isi;
#endif
#if TIP >= 5
  gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.33))) * .5, uSonuk * .85); gKor *= 1. - uSonuk * .85;
#endif
  gRenk *= 1. - .93 * gCat; gPuruz = clamp(gPuruz + gCat, .05, 1.); gCila *= 1. - gCat;
  if (uEri > 0.) { float e = g.r * .55 + kr * .3 + dot(vYer, uAsagi) * uErime * .38 - uEri; if (e < 0.) discard; gRenk *= smoothstep(0., .1, e);
#if TIP == 4
    gKor = gKor * smoothstep(0., .1, e) + (uKor * 1.6 + uAcik * .5) * smoothstep(.07, 0., e);
#endif${ERIR}
  }
}`;
// kenari paylasan iki yuzun arasindaki en genis aci: kose suslemeleri yalniz komsu yuzlere bakar
const komsu = f => f.kom ??= Math.min(...f.yuz.flatMap((a, i) => f.yuz.filter((b, j) => i !== j && a.k.filter(x => b.k.includes(x)).length === 2).map(b => a.n.dot(b.n)))) - .02;
const ALTLI = c => new T.Color(c);
// Eriyecek zar icin ince ag: her ucgen 4^n parcaya bolunur
const inceler = {};
export function ince(d, n = 3) {
  if (inceler[d]) return inceler[d]; const g = geometri(d), A = ['position', 'normal', 'aKenar'].map(k => g.attributes[k]); let L = []; const al = i => A.flatMap(a => Array.from({ length: a.itemSize }, (_, j) => a.array[i * a.itemSize + j])), or = (a, b) => a.map((x, i) => (x + b[i]) / 2);
  for (let i = 0; i < A[0].count; i += 3) L.push([al(i), al(i + 1), al(i + 2)]); for (let k = 0; k < n; k++) L = L.flatMap(([a, b, c]) => { const x = or(a, b), y = or(b, c), z = or(c, a); return [[a, x, z], [x, b, y], [z, y, c], [x, y, z]]; });
  const D = L.flat(), r = new T.BufferGeometry(); r.setAttribute('position', new T.Float32BufferAttribute(D.flatMap(v => v.slice(0, 3)), 3)); r.setAttribute('normal', new T.Float32BufferAttribute(D.flatMap(v => v.slice(3, 6)), 3)); r.setAttribute('aKenar', new T.Float32BufferAttribute(D.map(v => v[6]), 1)); return inceler[d] = r;
}
// c: oyuncunun rengi. ek: Bless gibi ek zarlar icin sade malzeme
export function malzeme(c, ek, f, tip) {
  const h = {}, r = new T.Color(c); r.getHSL(h); const gri = h.s < .08, renk = (s, l) => new T.Color().setHSL(h.h, gri ? h.s : Math.min(1, s), l), kemik = tip === 2 || (tip === 1 && ek), acikMi = tip === 1 && !ek && r.r * .2126 + r.g * .7152 + r.b * .0722 > .36, TIP = kemik ? 2 : tip;
  const tema = TEMA[tip], u = tema ? Object.fromEntries(Object.entries(tema.renk).map(([k, v]) => [k, ALTLI(v)])) : kemik ? (tip === 2 && ek ? { uKoyu: ALTLI('#1c130d'), uRenk: ALTLI('#3f2c1e'), uAcik: ALTLI('#6a4e38') } : { uKoyu: ALTLI('#5b4a38'), uRenk: ALTLI('#98836a'), uAcik: ALTLI('#d8cbb2') }) : tip === 4 ? { uKoyu: ALTLI(ek ? '#170c24' : '#050208'), uRenk: ALTLI(ek ? '#46246e' : '#470f7c'), uAcik: ALTLI('#cda6f5') } : tip === 3 ? { uKoyu: ALTLI('#4b484b'), uRenk: ALTLI('#8d898c'), uAcik: ALTLI('#e0d9d0') }
    : acikMi ? { uKoyu: renk(h.s * .9, h.l * .55), uRenk: r.clone(), uAcik: renk(h.s, Math.min(.95, h.l + .2)) } : { uKoyu: renk(h.s, Math.max(.012, h.l * .07)), uRenk: renk(h.s * .95, Math.min(.33, Math.max(.22, h.l * .8))), uAcik: renk(h.s * .8, Math.min(.68, h.l + .24)) };
  const yuz = Array.from({ length: 20 }, (_, i) => { const q = f.yuz[i]; return q ? new T.Vector4(q.n.x, q.n.y, q.n.z, q.u) : new T.Vector4(); });
  const U = Object.fromEntries(Object.entries({ ...u, uKor: tema ? ALTLI(tema.kor) : tip === 1 && ek ? ALTLI('#3a2416') : sicak(c), uKay: new T.Vector3(Math.random(), Math.random(), Math.random()), uOn: new T.Vector3(), uAsagi: new T.Vector3(0, 1, 0), uGur: gurultu(), uYuz: yuz, uYuzN: f.yuz.length, uEk: ek ? 1 : 0, uIsik: 0, uKul: 0, uCat: 0, uEri: 0, uSonuk: 0, uMur: 0, uErime: 0, uGoz: 0, uZaman: 0, ...(tema && { uKom: komsu(f), uSiv: .16, uYar: 0, uSus: f.yuz.length === 4 || f.yuz.length === 10 ? 0 : 1, // rakami koseye yakin zarlarda kose suslemesi olmaz
    uYx: new T.Vector3(1, 0, 0) }) }).map(([k, value]) => [k, { value }]));
  const m = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: .4, metalness: TIP === 3 ? 1 : 0, clearcoat: TIP === 3 ? 0 : 1, clearcoatRoughness: TIP === 2 ? .35 : .06, envMapIntensity: TIP === 3 ? 2.3 : TIP === 4 ? .7 : .85, ...tema?.mat, side: tip === 8 ? T.DoubleSide : T.FrontSide }); m.userData = { U, acikMi, TIP }; m.defines = { ...m.defines, TIP };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + TEPE).replace('#include <begin_vertex>', `#include <begin_vertex>
      vYer = position; vNl = normal; vKenar = aKenar; vGoz = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vGun = normalize(transpose(mat3(modelMatrix)) * vec3(-.35, .9, .1));
      #if TIP == 2 || TIP == 4
      if (uErime > 0.) transformed = erit(position);
      #endif`).replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      #if TIP == 2 || TIP == 4
      if (uErime > 0.) { vec3 t1 = normalize(cross(normal, abs(normal.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), t2 = cross(normal, t1), o0 = erit(position); objectNormal = normalize(mix(normal, normalize(cross(erit(position + t1 * .05) - o0, erit(position + t2 * .05) - o0)), min(1., uErime * 2.5))); }
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + PARCA)
      .replace('#include <color_fragment>', '#include <color_fragment>\ngovde(); diffuseColor.rgb = gRenk * (TIP == 1 ? .75 : 1.);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(gPuruz, .05, 1.);').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = gMetal;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + gEgri);\n#if TIP >= 5\n{ float l = length(gOz); if (l > .001) normal = normalize(normal + normalize(normalMatrix * gOz) * l); }\n#endif')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += gKor;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= saturate(gCila);\n#endif');
  };
  m.customProgramCacheKey = () => 'zar' + TIP; return m;
}
export const MOR = '#9340f0'; // DM'in zari hep bu renkte
// Ates ve isik oyuncunun renginde yanar. Renksizse kan kirmizisi
export function sicak(c) { const h = {}; new T.Color(c).getHSL(h); return h.s < .15 ? new T.Color('#d8301a') : new T.Color().setHSL(h.h, Math.max(.8, h.s), .5); }

// Rakam: yuzeye oyulmus, ici boya dolu. Boyanin rengi malzemeden gelir. kor: demirde oyugun icinden isik sizar
const dokular = {}, duz = new T.PlaneGeometry(1, 1), B = 192;
function bulanik(a, r) { const n = 2 * r + 1; for (let tur = 0; tur < 2; tur++) for (const [s, t] of [[1, B], [B, 1]]) { const o = new Float32Array(a.length); for (let i = 0; i < B; i++) { let w = 0; const k = i * t; for (let j = -r; j <= r; j++) w += a[k + Math.min(B - 1, Math.max(0, j)) * s]; for (let j = 0; j < B; j++) { o[k + j * s] = w / n; w += a[k + Math.min(B - 1, j + r + 1) * s] - a[k + Math.max(0, j - r) * s]; } } a = o; } return a; }
export function doku(t, koyu, kor) {
  const ad = t + (koyu ? 'k' : kor ? 'i' : ''); if (dokular[ad]) return dokular[ad]; const c = document.createElement('canvas'); c.width = c.height = B; const x = c.getContext('2d', { willReadFrequently: true }), alt = t === '6' || t === '9';
  x.font = `700 ${t.length > 1 ? 118 : 146}px ${YAZI}`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fontVariantNumeric = 'lining-nums'; const o = x.measureText(t), y = B / 2 + (o.actualBoundingBoxAscent - o.actualBoundingBoxDescent) / 2 - (alt ? 7 : 0); x.fillStyle = '#fff'; x.fillText(t, B / 2 + (o.actualBoundingBoxLeft - o.actualBoundingBoxRight) / 2, y); if (alt) x.fillRect(B / 2 - 30, y + 13, 60, 8);
  const G = x.getImageData(0, 0, B, B), m = Float32Array.from({ length: B * B }, (_, i) => G.data[i * 4 + 3] / 255), yumus = bulanik(m, 2), genis = bulanik(m, 5), N = x.createImageData(B, B), R = tohum('boya' + t), kc = document.createElement('canvas'), nc = document.createElement('canvas'), ec = document.createElement('canvas'); for (const k of [kc, nc, ec]) k.width = k.height = B; const E = x.createImageData(B, B);
  for (let i = 0; i < B * B; i++) { const X = i % B, Y = i / B | 0, ic = m[i], dk = Math.min(1, Math.max(0, (genis[i] - .45) * 2.4)), g = (.62 + .38 * dk) * (.94 + R() * .1), dis = Math.min(1, genis[i] * 1.5) * (koyu ? .25 : .8), a = ic + (1 - ic) * dis;
    for (let k = 0; k < 3; k++) { G.data[i * 4 + k] = 255 * g * ic / Math.max(a, .001); E.data[i * 4 + k] = 255 * (kor ? Math.min(1, ic * (.55 + .45 * dk) + genis[i] * .3) : ic); } G.data[i * 4 + 3] = a * 255; E.data[i * 4 + 3] = 255;
    const al = (X2, Y2) => yumus[Math.min(B - 1, Math.max(0, Y2)) * B + Math.min(B - 1, Math.max(0, X2))], ex = (al(X + 1, Y) - al(X - 1, Y)) * 3.4, ey = (al(X, Y - 1) - al(X, Y + 1)) * 3.4, u = Math.hypot(ex, ey, 1); N.data.set([(ex / u * .5 + .5) * 255, (ey / u * .5 + .5) * 255, (1 / u * .5 + .5) * 255, 255], i * 4); }
  kc.getContext('2d').putImageData(G, 0, 0); nc.getContext('2d').putImageData(N, 0, 0); ec.getContext('2d').putImageData(E, 0, 0);
  const T3 = (k, s) => { const d = new T.CanvasTexture(k); if (s) d.colorSpace = T.SRGBColorSpace; d.anisotropy = 8; return d; }; return dokular[ad] = { map: T3(kc, 1), normalMap: T3(nc), emissiveMap: T3(ec, 1) };
}
const sayi = (z, s) => z.yuzluk ? (s === 10 ? '00' : s + '0') : z.birlik ? String(s % 10) : String(s);
export function zarYap(z, renk, ek, tip = 1) {
  const f = bicim(z.b), g = new T.Group(), mz = malzeme(renk, ek, f, tip), m = new T.Mesh(geometri(z.b), mz); m.castShadow = true; g.add(m); const { acikMi, TIP, U } = mz.userData, tema = TEMA[tip]?.yazi, kor = tip === 3 || !!tema?.kor, murekkep = U.uKor.value.clone().multiplyScalar(TIP === 2 && tip === 2 ? .2 : .12), rrenk = tema ? new T.Color(tema.color) : TIP === 2 ? (ek && tip === 2 ? new T.Color('#cfc0a4') : murekkep) : kor ? new T.Color('#3a1410') : tip === 4 ? new T.Color('#e2d6ff') : new T.Color(acikMi ? '#22120a' : '#efe0bd'), yazilar = [];
  // ustte duran yuze sonucu yaz: sayisini istenenle, karsi yuzu de onun karsisiyla degistir
  const ad = [...f.ad], n = ad.length, degis = (a, b) => { const i = ad.indexOf(a), j = ad.indexOf(b); ad[i] = b; ad[j] = a; }, eski = ad[z.ust]; if (eski !== z.s) { degis(eski, z.s); if (z.b !== 4 && eski + z.s !== n + 1) degis(n + 1 - eski, n + 1 - z.s); }
  const yazi = (t, m, nr, y, b, on) => { const mt = new T.MeshStandardMaterial({ ...doku(t, acikMi || (TIP === 2 && !(ek && tip === 2)), kor), color: rrenk, emissive: tema ? tema.emissive : kor ? (ek ? new T.Color('#6b625c') : U.uKor.value) : TIP === 2 || acikMi ? '#000' : tip === 4 ? '#b596ff' : '#e9d5a8', emissiveIntensity: tema ? (on ? tema.on : tema.az) * (ek ? .6 : 1) : kor ? (on ? 1.5 : .7) : tip === 4 ? (on ? .85 : .3) : on ? .34 : .1, normalScale: new T.Vector2(.9, .9), metalness: 0, roughness: .72, envMapIntensity: .7, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), p = new T.Mesh(duz, mt); y = y.clone().addScaledVector(nr, -y.dot(nr)).normalize(); p.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(nr), y, nr)); p.position.copy(m).addScaledVector(nr, .006); p.scale.setScalar(b); g.add(p); yazilar.push(mt); mt.userData.m = p; if (on) mt.userData.on = true; };
  f.yuz.forEach((q, i) => {
    if (z.b === 4) for (const k of q.k) { const u = f.v[k].clone().sub(q.m); yazi(String(ad[k]), q.m.clone().addScaledVector(u, .47), q.n, u, .56, ad[k] === z.s); }
    else yazi(sayi(z, ad[i]), z.b === 10 ? q.m.clone().addScaledVector(q.y, .1) : z.b === 20 ? q.m.clone().addScaledVector(q.y, -.03) : q.m, q.n, q.y, { 6: 1.05, 8: .82, 10: .68, 12: .76, 20: .62 }[z.b], i === z.ust);
  });
  // sunulurken kameraya bakacak eksenler: n kameraya, y ekranin ustune
  const s = z.ust, q = z.b === 4 ? f.yuz.find(q => q.k.includes(s)) : f.yuz[s], nn = f.yon[s].clone(), y = z.b === 4 ? f.v[s].clone().sub(q.m) : q.y.clone(); y.addScaledVector(nn, -y.dot(nn)).normalize();
  U.uOn.value.copy(z.b === 4 ? q.m : f.yuz[s].m); g.userData = { mz, U, yazilar, f, ad, taban: new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(nn), y, nn)).invert(), d4: z.b === 4 }; return g;
}
export function birak(g) { g.userData.mz.dispose(); g.userData.yazilar.forEach(m => m.dispose()); }
export function solukluk(g, a) { for (const m of [g.userData.mz, ...g.userData.yazilar]) { m.transparent = true; m.opacity = a; } }
