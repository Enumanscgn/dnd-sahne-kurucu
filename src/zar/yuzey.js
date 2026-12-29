// Temali zarlarin yuzeyleri: 5 Orman Kalbi, 6 Vampir Kani, 7 Golge Hanceri, 8 Gonul Tasi, 9 Ejder Nefesi. Bu zarlarin rengi temanindir, oyuncunun "Zar rengi" bunlari boyamaz
export const TEMA = {
  5: { kor: '#6fd23c', renk: { uKoyu: '#04160a', uRenk: '#1c7a2c', uAcik: '#b9ee8a' }, mat: { metalness: 0, clearcoat: 1, clearcoatRoughness: .16, envMapIntensity: .55 }, yazi: { color: '#f1ecc8', emissive: '#cfe89a', on: .42, az: .14 } },
  6: { kor: '#d3121f', renk: { uKoyu: '#0b0205', uRenk: '#6e0410', uAcik: '#e22a30' }, mat: { metalness: 1, clearcoat: 1, clearcoatRoughness: .1, envMapIntensity: .95 }, yazi: { color: '#efe6dc', emissive: '#e8d6cc', on: .42, az: .12 } },
  7: { kor: '#a6d6e8', renk: { uKoyu: '#040508', uRenk: '#28313f', uAcik: '#c3d3dc' }, mat: { metalness: 1, clearcoat: 0, clearcoatRoughness: .2, envMapIntensity: 1.7 }, yazi: { color: '#cfe0ea', emissive: '#a6d6e8', on: .95, az: .3 } },
  8: { kor: '#ff4f86', renk: { uKoyu: '#3d0619', uRenk: '#b52556', uAcik: '#ffc6d4' }, mat: { metalness: 0, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: .8 }, yazi: { color: '#fff3ea', emissive: '#ffdfe0', on: .42, az: .16 } },
  9: { kor: '#ff4a12', renk: { uKoyu: '#160706', uRenk: '#6b1410', uAcik: '#d8532c' }, mat: { metalness: 1, clearcoat: 1, clearcoatRoughness: .3, envMapIntensity: 1.2 }, yazi: { color: '#3a1006', emissive: '#ff6a26', on: 1.9, az: .85, kor: true } },
};
// kenar2: x en yakin kenara, y kenar boyunca. gKose: x koseye giden orta cizgiye yanal uzaklik, y koseden iceri uzaklik. gYan, gYan2: o iki kenarin disa bakan yonu
export const YARDIM = `
#if TIP >= 5
uniform float uKom, uSiv, uYar, uSus; uniform vec3 uYx; uniform mat3 normalMatrix; vec3 gYan, gYan2; vec2 gKose;
vec2 kenar2(vec3 n){ float d = 9., d2 = 9., s = 0.; gYan = gYan2 = vec3(0.); for (int i = 0; i < uYuzN; i++) { vec3 m = uYuz[i].xyz; float c = dot(m, n); if (c > .99 || c < uKom) continue; float q = sqrt(1. - c * c), u = (uYuz[i].w - dot(m, vYer)) / q; vec3 e = (m - n * c) / q; if (u < d) { d2 = d; gYan2 = gYan; d = u; gYan = e; s = dot(vYer, cross(n, e)); } else if (u < d2) { d2 = u; gYan2 = e; } }
  float co = clamp(-dot(gYan, gYan2), -1., 1.), ch = sqrt((1. + co) * .5), sh = sqrt((1. - co) * .5); gKose = vec2((d2 - d) / (2. * ch), (d + d2) / (2. * sh)); return vec2(d, s); }
float kalp(vec2 p){ p.x = abs(p.x); if (p.y + p.x > 1.) return length(p - vec2(.25, .75)) - .35355; vec2 a = p - vec2(0., 1.), b = p - .5 * max(p.x + p.y, 0.); return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y); }
vec3 rasgele3(vec3 p){ return fract(sin(vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)))) * 43758.5453); }
#endif
#if TIP == 9
// ust uste binen pullar: ucu asagi bakar, ustteki sira alttakini orter. x yanal, y uca dogru, z en yakin ust pulun kenarina uzaklik, w pulun numarasi
vec4 pul(vec2 q){ float bos = 9.; for (float k = 2.; k > -2.; k--) { float r = floor(q.y * 2.) + k, x = q.x - .5 * mod(r, 2.), i = floor(x), dx = x - i - .5, dy = r * .5 - q.y; float d = max(abs(dx) * .92 + max(dy, 0.) * max(dy, 0.) * .52 - .46, -dy - .3); if (d < 0.) return vec4(dx, dy, bos, fract(sin(dot(vec2(i, r), vec2(12.99, 78.2))) * 4375.5)); bos = min(bos, d); } return vec4(0., 0., 0., .5); }
#endif`;
export const YUZEY = `
#elif TIP == 5
  // yesil kehribar: icinde isik ve ates bocekleri gezer, kenarlarini yosunlu kokler sarar
  vec3 fn = yuzN(n); vec2 k = kenar2(fn);
  for (int i = 0; i < 4; i++) { vec3 p = vYer + ry * son * (float(i) + .5) * .25; vec4 q = texture(uGur, p * .16 + uKay), s = texture(uGur, p * .27 + (q.rga - .5) * .6 + uKay.zxy + vec3(0., uZaman * .01, 0.)); float bul = smoothstep(.36, .8, s.r), dam = pow(1. - abs(s.g * 2. - 1.), 12.), a = 1. - exp(-son * .25 * (.7 + bul * 2.6)); ic += gec * a * (mix(uKoyu, uRenk, bul) * (1.45 - float(i) * .2) + uAcik * dam * bul * .55); kor += gec * a * (dam * 2.4 + bul * .6); gec *= 1. - a; }
  ic += gec * (uKoyu * .6 + uRenk * 1.5 * smoothstep(.1, 1., dot(reflect(ry, sn), vGun)) + uAcik * .5 * smoothstep(.75, 1., dot(reflect(ry, sn), vGun)));
  for (int i = 0; i < 2; i++) { vec3 y = (vYer + ry * son * (i == 0 ? .75 : .38)) * (i == 0 ? 3.6 : 2.6) + uKay * 9. + vec3(0., uZaman * .13, uZaman * .05), h = rasgele3(floor(y)); float u = length(fract(y) - .3 - h * .4); ic += (vec3(.75, 1., .35) * smoothstep(.09, 0., u) * 2.2 + uKor * exp(-u * 9.) * .35) * step(.66, h.x) * (.35 + .65 * sin(uZaman * 1.7 + h.y * 40.)) * (1. - uKul) * (1. - uEk); }
  float kb = texture(uGur, vYer * .8 + uKay).r, inc = texture(uGur, vYer * 3.1 + uKay.yzx).g, tel = texture(uGur, fn * .3 + vec3(k.x * 3.4, k.y * .55, k.x * 2.) + uKay).r, gen = .05 + kb * .13, sc = abs(texture(uGur, vYer * .46 + uKay.zxy).r - .5), sar = (1. - smoothstep(.012, .03, sc)) * smoothstep(.27, .2, k.x);
  float ko = max(smoothstep(gen + .012, gen - .012, k.x), vKenar), od = max(ko, sar); od = mix(od, 1., uEk * .0);
  vec3 kab = mix(vec3(.035, .02, .011), vec3(.17, .105, .055), smoothstep(.25, .75, tel * .7 + inc * .3)); float yos = smoothstep(.46, .6, texture(uGur, vYer * .62 + uKay.yzx).a + (inc - .5) * .55) * (.35 + .65 * ko); kab = mix(kab, mix(mix(vec3(.03, .07, .012), vec3(.21, .36, .05), inc), mix(vec3(.05, .035, .012), vec3(.27, .19, .07), inc), uKul), yos);
  ic *= .35 + .65 * smoothstep(gen, gen + .09, k.x) * smoothstep(.02, .06, sc + smoothstep(.2, .27, k.x)); ic = mix(ic, vec3(dot(ic, vec3(.3, .59, .11))) * vec3(.75, .5, .26) + vec3(.02, .012, .005), uKul);
  gRenk = mix(ic, kab, od); gPuruz = mix(.22 + uKul * .5, .9, od); gCila = (1. - od) * (1. - uKul * .8); gOz = (-gYan * smoothstep(.0, 1., k.x / gen) * 1.1 * ko * (1. - vKenar) + (texture(uGur, vYer * 1.7 + uKay).rga - .5) * 1.1 + (texture(uGur, vYer * 4.6).rga - .5) * .8) * od;
  gKor = (ic * .5 * (1. - uKul * .7) + uKor * uIsik * (kor * kor * 1.3 + pow(1. - saturate(-dot(bak, n)), 2.6) * .5)) * (1. - od) + uKor * uIsik * od * exp(-abs(k.x - gen) * 40.) * .5 * (1. - vKenar);
#elif TIP == 6
  // gumus dikenli cerceve icinde kan dolu kristal: kan sivi gibi calkalanir. uAsagi: sivinin yukarisi, uSiv: yuksekligi
  vec3 fn = yuzN(n); vec2 k = kenar2(fn); vec3 yan = vYer - uAsagi * dot(vYer, uAsagi); float dal = (texture(uGur, yan * .3 + vec3(uZaman * .11)).r - .5) * .07, L = dot(vYer, uAsagi) - uSiv - dal, rD = dot(ry, uAsagi), tS = -L / (abs(rD) < 1e-3 ? 1e-3 : rD); if (tS < 0.) tS = 99.;
  vec3 p2 = vYer + ry * son; float dp = min(son, tS), pus = texture(uGur, vYer * .34 + ry * .2 + uKay + vec3(0., -uZaman * .03, 0.)).r;
  // cam uzerinden suzulmus ince izler
  float iz = smoothstep(.5, .74, texture(uGur, yan * 1.5 + uKay).r) * smoothstep(.75, .0, L) * step(0., L);
  vec3 kan = mix(uAcik * .55, uRenk * .5, 1. - exp(-dp * 1.9)) * (.62 + .75 * pus) + uAcik * .5 * smoothstep(.16, .0, dp) + uAcik * .55 * smoothstep(.2, 1., dot(reflect(ry, sn), vGun)) * exp(-son * .8);
  vec3 bos = uKoyu * .8 + vec3(.035, .022, .028) * smoothstep(-.2, 1., dot(reflect(ry, sn), vGun)) + uRenk * .16 * smoothstep(.45, .8, texture(uGur, p2 * .5 + uKay).r); if (tS < son) { vec3 y = vYer + ry * tS; float yz = pow(1. - abs(rD), 3.); bos = mix(uRenk * .8 + uAcik * .22 * smoothstep(.5, .85, texture(uGur, y * .7 + vec3(uZaman * .2)).r), vec3(.9, .45, .42), yz * .35) * (.55 + .45 * smoothstep(1.1, .2, length(y))); }
  bos = mix(bos, uRenk * .75 + uAcik * .12, iz * .8); float al = smoothstep(.012, -.012, L); ic = mix(bos, kan, al); ic += uAcik * exp(-abs(L) * 42.) * .5 * step(-1.05, uSiv);
  // kabarcik
  { vec3 y = (vYer + ry * dp * .3) * 5.5 - uAsagi * uZaman * (.5 + uIsik * 3.) + uKay * 9., h = rasgele3(floor(y)); float u = length(fract(y) - .3 - h * .4), kab = smoothstep(.16, .12, u) * smoothstep(.05, .13, u); ic += uAcik * kab * step(.8 - uIsik * .3, h.x) * al * .7; }
  float bol = abs(fract(k.y * 3.4) - .5) * 2., dik = .026 + .1 * pow(1. - bol, 2.6) * smoothstep(.1, .3, gKose.y), e = fwidth(k.x) * .8 + .002, cer = max(1. - smoothstep(dik - e, dik + e, k.x), vKenar), asin = texture(uGur, vYer * 1.6 + uKay).r;
  vec3 gum = mix(vec3(.2, .19, .21), vec3(.78, .76, .78), smoothstep(.25, .75, asin)) * (1. - .35 * smoothstep(dik * .6, dik, k.x) * (1. - vKenar)); ic *= .55 + .45 * smoothstep(dik, dik + .04, k.x); ic = mix(ic, vec3(dot(ic, vec3(.33))) + vec3(.05, .047, .05), uKul * .8);
  gRenk = mix(ic * .55, gum, cer); gMetal = cer * .96; gPuruz = mix(.1, .3 + (asin - .5) * .25, cer); gCila = .6 - .6 * cer; gOz = cer * (1. - vKenar) * (-gYan * smoothstep(dik * .5, dik, k.x) * .4) + (texture(uGur, vYer * 2.1).rga - .5) * .16 * cer;
  gKor = (ic * .55 + uKor * uIsik * (al * (.35 + pus * pus * 1.1) + pow(1. - saturate(-dot(bak, n)), 2.4) * .35)) * (1. - cer) + gum * cer * .16 + uKor * uIsik * cer * .05;
#elif TIP == 7
  // isigi yutan kara celik: her yuzde koselere bakan uc hancer, kenarlar jilet gibi. Icinde golge kivrilir
  vec3 fn = yuzN(n); vec2 k = kenar2(fn); gKose.x += (1. - uSus) * 9.; float dum = texture(uGur, vYer * .5 + uKay + vec3(uZaman * .035, -uZaman * .05, 0.) + (g.rga - .5) * .3).r, ince = texture(uGur, vYer * 2.4 + uKay).g, ciz = texture(uGur, fn * .7 + vec3(k.x * .5, k.y * 5., k.x * .5)).r, e = fwidth(gKose.x) * .7 + .0015;
  float l = gKose.y, gv = smoothstep(.05, .26, l) * .036 * step(l, .36) + step(.36, l) * step(l, .382) * .078 + step(.382, l) * step(l, .445) * .013; // agiz, balcak, kabza
  float han = smoothstep(gv + e, gv - e, gKose.x) * step(.052, l) * (1. - vKenar), oyuk = smoothstep(gv + .035, gv, gKose.x) * step(.04, l) * step(l, .5) * (1. - han), agiz = step(l, .36);
  gRenk = mix(uKoyu, uRenk, smoothstep(.4, .85, dum) * .55); gRenk *= 1. - .7 * oyuk; gMetal = .55; gPuruz = .62 + (ince - .5) * .25; vec3 cel = mix(uRenk * 2.2, uAcik, .35 + .45 * ciz); gRenk = mix(gRenk, mix(uRenk * 1.6, cel, agiz), han); gMetal = mix(gMetal, 1., han); gPuruz = mix(gPuruz, .24 + (ciz - .5) * .25, han);
  vec3 yn = normalize(gYan - gYan2 + 1e-4); gOz = yn * han * agiz * .4 + (texture(uGur, vYer * 1.1 + uKay).rga - .5) * .22 * (1. - han);
  float jil = vKenar * smoothstep(.2, .7, ince * .5 + ciz * .6); gRenk = mix(gRenk, uAcik * .9, vKenar * (.45 + .5 * jil)); gPuruz = mix(gPuruz, .16, vKenar); gMetal = mix(gMetal, 1., vKenar); gCila = 0.;
  gKor = gRenk * (han * .22 + vKenar * .1) + uKor * pow(dum, 5.) * .16 * (1. - han) + uKor * (uIsik * (han * agiz * .55 + vKenar * .35 + pow(1. - saturate(-dot(bak, n)), 3.) * .3) + pow(1. - saturate(-dot(bak, n)), 4.) * .05);
#elif TIP == 8
  // gul kuvarsi: ortasinda atan bir kalp, koselerde kakma kucuk kalpler
  if (uYar != 0.) { float y = dot(vYer, uAsagi), s = dot(vYer, uYx) - .27 - (abs(fract(y * 1.35 + .1) - .5) - .25) * .5; if (s * uYar < 0.) discard; }
  if (!gl_FrontFacing) { float q = texture(uGur, vYer * 1.4 + uKay).r; gRenk = mix(uRenk, uAcik, q * .7) * .5; gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.33))) * vec3(1., .92, .95), uKul); gKor = gRenk * .5 + uKor * .25 * (1. - uKul); gPuruz = .6; gCila = 0.; return; }
  vec3 fn = yuzN(n); vec2 k = kenar2(fn);
  for (int i = 0; i < 4; i++) { vec3 p = vYer + ry * son * (float(i) + .5) * .25; vec4 q = texture(uGur, p * .14 + uKay), s = texture(uGur, p * .2 + (q.rga - .5) * .8 + uKay.zxy); float bul = smoothstep(.3, .78, s.r), dam = pow(1. - abs(s.g * 2. - 1.), 18.), a = 1. - exp(-son * .25 * (1.1 + bul * 2.2)); ic += gec * a * (mix(uKoyu, uRenk, bul) * (1.3 - float(i) * .12) + uAcik * dam * .55); kor += gec * a * (dam + bul * .8); gec *= 1. - a; }
  ic += gec * (uRenk * .3 + uAcik * .9 * smoothstep(.3, 1., dot(reflect(ry, sn), vGun)));
  for (int i = 0; i < 2; i++) { vec3 y = (vYer + ry * son * (i == 0 ? .8 : .3)) * (i == 0 ? 6. : 4.2) + uKay * 9., h = rasgele3(floor(y)); ic += vec3(1., .86, .9) * smoothstep(.1, 0., length(fract(y) - .3 - h * .4)) * step(.8, h.x) * (.5 + .5 * sin(uZaman * 2.4 + h.y * 40.)) * gec * 1.6; }
  { // kalp hep kameraya bakar. uGoz: atis
    vec3 e = normalize(vGoz), sa = normalize(cross(uAsagi, e)), yo = normalize(mix(bak, ry, .16)), p = vYer + yo * max(0., -dot(vYer, e) / dot(yo, e)); vec2 q = vec2(dot(p, sa), dot(p, uAsagi)) / (.74 + .1 * uGoz); float d = kalp(q + vec2(0., .5)), ic2 = smoothstep(.02, -.05, d), kab = smoothstep(0., -.3, d); vec3 kc = mix(uKor * vec3(.62, .3, .45), uKor * 1.1 + vec3(.25, .12, .12) * kab, .25 + .75 * uGoz) * (.55 + .6 * kab + .25 * smoothstep(.3, .7, texture(uGur, vec3(q * .5, uZaman * .1)).r)); ic = mix(ic, kc, ic2 * (.38 + .57 * uGoz) * (1. - uEk)); ic += (uKor * exp(-max(d, 0.) * 7.) * (.05 + uGoz * .4) + uAcik * exp(-abs(d) * 34.) * (.12 + uGoz * .5)) * (1. - uKul) * (1. - uEk); }
  float ef = fwidth(gKose.x) * .8 + .002, kk = kalp(vec2(gKose.x, gKose.y - .15) / .15), kak = uSus * smoothstep(ef * 5., -ef * 5., kk) * (1. - vKenar), kc2 = uSus * (1. - smoothstep(ef * 5., ef * 12., abs(kk))) * (1. - vKenar), kon = uSus * (1. - smoothstep(.0, ef * 9. + .1, abs(kk - .12))) * (1. - vKenar), cz = 1. - smoothstep(.006 - ef, .006 + ef, abs(k.x - .055));
  ic = mix(ic, vec3(dot(ic, vec3(.3, .59, .11))) * vec3(.8, .74, .78) + vec3(.03, .026, .03), uKul * .92); vec3 inci = mix(uAcik, vec3(1., .93, .92), .4) * mix(1., .55, uKul); gRenk = mix(ic, inci * .8, max(cz * (1. - vKenar) * mix(1., smoothstep(.3, .36, gKose.y), uSus) * .8, kc2)); gRenk = mix(gRenk, mix(uKor * vec3(.75, .12, .22), vec3(.06, .055, .06), uKul) * (.6 + .8 * smoothstep(0., -.35, kk)), kak * (1. - kc2)); gRenk *= 1. - kon * .22 * (1. - kc2); gRenk = mix(gRenk, mix(uRenk * .9, uAcik, .14) * mix(1., .4, uKul), vKenar * .75);
  gPuruz = .2 + vKenar * .1 + uKul * .45; gCila = 1. - uKul * .8; gKor = gRenk * (.4 - .2 * uKul) + uKor * uIsik * (kor * .5 + kak * .8 + vKenar * .25 + pow(1. - saturate(-dot(bak, n)), 2.6) * .5) * (1. - uKul);
#elif TIP == 9
  // ejderha yumurtasi gibi ust uste pullar, aralarindan kor sizar. Rakamin cevresi yanmis kara
  vec3 fn = yuzN(n), V = abs(fn.y) > .96 ? vec3(1., 0., 0.) : vec3(0., 1., 0.); vec2 k = kenar2(fn); V = normalize(V - fn * dot(V, fn)); vec3 W = cross(V, fn), mr = fn * dot(vYer, fn); vec2 q = vec2(dot(vYer, W), dot(vYer, V)) * 4.1 + (texture(uGur, vYer * .5 + uKay).rg - .5) * .35 + fn.xz * 3.; vec4 s = pul(q); float ince = texture(uGur, vYer * 3.2 + uKay).g, uz = length(vYer - mr);
  float uc = clamp(s.y * .8 + .3, 0., 1.), yk = smoothstep(.0, .16, s.z), sirt = exp(-abs(s.x) * 14.); gRenk = mix(uKoyu, uRenk, uc * (.55 + .6 * s.w)); gRenk = mix(gRenk, uAcik, smoothstep(.62, 1., uc) * .5 + sirt * uc * .2); gRenk *= (.25 + .75 * yk) * (.75 + .5 * ince);
  float mer = smoothstep(.36, .2, uz) * (1. - uEk * .3); gRenk *= 1. - .72 * mer; gMetal = .45; gPuruz = .42 + (ince - .5) * .35; gCila = .55 * yk; gOz = (W * s.x * 1.5 - V * (uc - .35) * .75) * (1. - vKenar) * (1. - .5 * mer) + (texture(uGur, vYer * 2.7).rga - .5) * .2;
  float ho = texture(uGur, vYer * .45 + uKay + vec3(0., -uZaman * .09, uZaman * .04)).r, nab = smoothstep(.32, .75, ho), yar = exp(-s.z * 15.); vec3 boy = mix(vec3(.13, .07, .055), vec3(.42, .27, .19), smoothstep(.3, .7, texture(uGur, vec3(k.y * 1.4, k.x * 2., 0.) + uKay).r)); gRenk = mix(gRenk, boy, vKenar); gMetal *= 1. - vKenar; gPuruz = mix(gPuruz, .5, vKenar);
  gKor = (uKor * yar * (.3 + 1.5 * nab) + vec3(1., .5, .12) * pow(yar, 3.) * nab * .9) * (1. - vKenar) * (1. - .55 * mer) * (.75 + uIsik * 1.6) + uKor * uIsik * (uc * .28 + .1) * (.4 + nab) + uKor * vKenar * (.03 + uIsik * .2) * nab;
  float kul = smoothstep(-.05, .25, uKul * 1.5 - g.r * .6 - ince * .45); gRenk = mix(gRenk, mix(vec3(.05, .047, .046), vec3(.42, .4, .385), ince * .5 + uc * .4) * (.45 + .55 * yk) * (1. - .7 * mer), kul); gMetal *= 1. - kul; gPuruz = mix(gPuruz, .95, kul); gCila *= 1. - kul; gKor *= (1. - kul) * (1. - uKul * .6); gKor += uKor * 1.6 * smoothstep(.0, .5, kul) * smoothstep(1., .5, kul) * step(.001, uKul);
`;
// kenar yanarak dokulur (Ejder), ya da oldugu gibi
export const ERIR = `
#if TIP == 9
    gKor += (uKor * 1.8 + vec3(.5, .3, .05)) * smoothstep(.06, 0., e);
#elif TIP == 7
    gKor += uKor * .5 * smoothstep(.035, 0., e);
#endif`;
