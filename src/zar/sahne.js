// Haritanin ustunde, tiklamayi engellemeyen saydam zar sahnesi.
// Akis: zarlar elden atilir, durur, havalanip yaklasir, sonuc yapraginin ustune oturur, bonus eklenir. 20 ve 1 kendi gosterisini oynar (tipler.js).
import OBR from '@owlbear-rodeo/sdk';
import * as T from 'three';
import { FPS, hesapla, tohum } from './fizik.js';
import { zarYap, solukluk, birak, MOR } from './govde.js';
import { TEMA } from './yuzey.js';
import { ucusanlar } from './ucusan.js';
import { parcaciklar, cizgiler } from './parcacik.js';
import { ortam } from './isik.js';
import { TIP } from './tipler.js';
import { DAMGA } from './olay.js';
import { formul, bosYer } from './kural.js';
import { hat, oku } from './depo.js';
const EN_COK = 24, KAL = 3400, BOS = 25000, // sahne bir sure acik bekler, sonraki zar beklemeden atilsin
  HIZ = 1.12, $ = i => document.getElementById(i);
const hizli = () => oku('ayar', {}).hizli || matchMedia('(prefers-reduced-motion: reduce)').matches;
const ara = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a))), yumusak = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
let ren, sahne, kam, toz, kiv, ucus, simsek, atislar = [], sonra, calisiyor = false, onceki = 0, oran = 1.75, yavas = 0, h;
const sag = new T.Vector3(), ust = new T.Vector3(), arka = new T.Vector3(), duz = new T.PlaneGeometry(1, 1);
let golgeD, isikD;
const tuval = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
const lekeli = (n, L) => tuval(n, x => { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); for (const [o, r] of L) g.addColorStop(o, r); x.fillStyle = g; x.fillRect(0, 0, n, n); });
// tiplerin kullandigi ortak seyler
const S = { sag, ust, arka, sars: 0, get toz() { return toz; }, get kiv() { return kiv; }, get uc() { return ucus; }, get simsek() { return simsek; }, ekle: (...m) => sahne.add(...m), cikar: (...m) => sahne.remove(...m),
  // kameraya gore yon: x saga, y yukari, z kameraya
  yon: (x, y, z, o = new T.Vector3()) => o.set(0, 0, 0).addScaledVector(sag, x).addScaledVector(ust, y).addScaledVector(arka, z),
  parla(p, renk, guc) { simsek.position.copy(p).addScaledVector(arka, 2.4); simsek.color.set(renk); simsek.intensity = guc; },
  isikli(renk) { const m = new T.Mesh(duz, new T.MeshBasicMaterial({ map: isikD, color: renk, transparent: true, depthWrite: false, toneMapped: false, opacity: 0, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor })); m.renderOrder = -1; return m; },
  // perde yazinin onune gecmesin: yapragin ekrandaki yeri
  kart(m, a) { if (!a.k.classList.contains('acik')) return m.material.uniforms.uKart.value.set(0, 0, -99); const r = a.y.getBoundingClientRect(), k = ren.getPixelRatio(); m.material.uniforms.uKart.value.set(r.left * k, r.right * k, (innerHeight - r.top) * k); },
  koy(m, p, uzak, b, don = 0) { m.position.copy(p).addScaledVector(arka, -uzak); m.quaternion.setFromRotationMatrix(M.makeBasis(sag, ust, arka)); if (don) m.rotateZ(don); m.scale.setScalar(b); } };
function kur3B() {
  ren = new T.WebGLRenderer({ canvas: $('c'), alpha: true, antialias: true, powerPreference: 'high-performance' }); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05;
  sahne = new T.Scene(); sahne.environment = ortam(ren); kam = new T.PerspectiveCamera(26, 1, 1, 90);
  golgeD = lekeli(128, [[0, 'rgba(0,0,0,.85)'], [.45, 'rgba(0,0,0,.5)'], [1, 'rgba(0,0,0,0)']]); isikD = lekeli(256, [[0, 'rgba(255,255,255,.9)'], [.3, 'rgba(255,255,255,.34)'], [.65, 'rgba(255,255,255,.08)'], [1, 'rgba(255,255,255,0)']]);
  const g = new T.DirectionalLight('#fff0dc', 1.8); g.position.set(-7, 15, -3); g.castShadow = true; g.shadow.mapSize.set(2048, 2048); Object.assign(g.shadow.camera, { left: -13, right: 13, top: 11, bottom: -11, near: 1, far: 40 }); g.shadow.radius = 5; g.shadow.bias = -.0006; g.shadow.normalBias = .02; sahne.add(g);
  simsek = new T.PointLight('#fff', 0, 16, 1.5); sahne.add(simsek);
  const y = new T.Mesh(new T.PlaneGeometry(80, 60), new T.ShadowMaterial({ opacity: .46 })); y.rotation.x = -Math.PI / 2; y.receiveShadow = true; sahne.add(y);
  toz = parcaciklar(sahne); kiv = cizgiler(sahne, kam); ucus = ucusanlar(sahne); boyut(); addEventListener('resize', boyut);
}
function boyut() { kam.clearViewOffset(); oran = Math.min(devicePixelRatio, oran); ren.setPixelRatio(oran); ren.setSize(innerWidth, innerHeight); kam.aspect = innerWidth / innerHeight; const H = Math.max(11, 15.5 / kam.aspect); kam.position.set(0, H / 2 / Math.tan(Math.PI * 13 / 180), 6.5); kam.lookAt(0, 0, 1.1); kam.updateProjectionMatrix(); kam.updateMatrixWorld(); toz.m.uniforms.uOlcek.value = innerHeight * oran; }

// ---- yazi
const e = (t, c, ...i) => { const x = document.createElement(t); if (c) x.className = c; x.append(...i); return x; };
const MUHUR = new Set([1, 4, 5, 6, 8]), KESIK = '<svg class="kesik" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M-6 94Q50 44 106 6Q54 54 -6 94z"/></svg>';
function kart(r, uc, tip) {
  const iyi = r.isik > 0 || r.krit, k = e('div', `kart t${tip}` + (iyi ? ' iyi' : r.isik < 0 ? ' kotu' : '')), yer = e('div', 'yer'), t = e('strong', 'toplam', ' '), y = e('div', 'yazi', e('div', 'zemin'), e('div', 'ad', r.kim ? e('span', 'kim', r.kim) : '', e('span', 'ne', r.ne + (r.krit ? ', kritik' : ''))), t, e('div', 'cizgi'), e('div', 'formul', formul(r, !uc) || '\u00a0'));
  if (r.son) y.append(e('div', 'son', r.son.replace('!', ''))); if (r.notlar.length || r.gizli) y.append(e('div', 'not', [...r.notlar, r.gizli ? 'yalnız sen görüyorsun' : ''].filter(Boolean).join(', ')));
  if (iyi) MUHUR.has(tip) ? y.append(e('i', 'muhur')) : y.insertAdjacentHTML('beforeend', tip === 7 ? KESIK : DAMGA); if (r.isik < 0) y.append(e('i', 'leke')); k.style.setProperty('--r', r.renk); k.append(yer, y); $('kartlar').append(k); return { k, yer, t, y };
}

// ---- bos yer: Owlbear pencereleri (karakter kagidi) hep bu sahnenin ustunde cizilir. Zar arkada kalmasin diye bos yere duser, yer yoksa kagit kisa sure solar
const engel = new Map(), sor = () => { engel.clear(); h.postMessage('nerede'); };
const pencereDinle = ({ data }) => { if (data?.pencere) data.r ? engel.set(data.pencere, data.r) : engel.delete(data.pencere); };
function yerlestir(k) {
  const W = innerWidth, H = innerHeight, K = k.getBoundingClientRect(), g = Math.max(300, K.width + 24), y = Math.min(H, K.height + 24), a = bosYer([...engel.values()], W, H, g, y), s = $('kartlar').style, [x0, y0, x1, y1] = a || [0, 0, W, H];
  s.left = x0 + 'px'; s.right = W - x1 + 'px'; s.bottom = y1 < H ? H - y1 + 8 + 'px' : '';
  if (ren) { kam.setViewOffset(W, H, W / 2 - (x0 + x1) / 2, H / 2 - (y0 + y1) / 2, W, H); kam.updateMatrixWorld(); } if (!a) h.postMessage({ sol: [(W - g) / 2, H * .3, (W + g) / 2, H] });
}

// ---- atis
function goster(r) {
  clearTimeout(sonra); const L0 = r.zar.slice(0, EN_COK), uc = ren && !hizli() && L0.length > 0, tip = TIP[r.tip] ? r.tip : 1; if (tip === 4 || TEMA[tip]) r = { ...r, renk: tip === 4 ? MOR : TEMA[tip].kor }; const a = { r, tip, G: TIP[tip], S, zar: [], her: [], cop: [], bas: performance.now(), hal: 0, ...kart(r, uc, tip) };
  for (const x of atislar) if (x.hal === 2 && x.r.kim === r.kim) bitir(x); const dolu = atislar.filter(x => x.hal === 2); if (atislar.filter(x => x.hal < 3).length >= 4 && dolu[0]) bitir(dolu[0]);
  if (uc) try {
    // sira: birakilan zar solda, asil zar ortada, ek zarlar sagda
    const L = L0.flatMap(z => z.d === 100 ? [{ b: 10, yuzluk: 1, s: Math.floor((z.s % 100) / 10) || 10, x: z }, { b: 10, birlik: 1, s: z.s % 10 || 10, x: z }] : [{ b: z.d, s: z.s, x: z }]), d20 = r.tur === 'd20', S = Math.min(176, Math.max(92, innerHeight * .165));
    if (d20) L.sort((p, q) => (q.x.b || 0) - (p.x.b || 0)); const n = L.length, tek = n <= 3 ? .86 : n <= 6 ? .62 : n <= 12 ? .5 : .42, sat = n <= 3 ? n : n <= 8 ? 4 : Math.ceil(n / Math.ceil(n / 6)); // yapragin ustune sigacak siralar
    const F = hesapla(L, tohum(r.id), n > 12 ? .52 : n > 5 ? .64 : .8), px = L.map(z => S * (d20 ? (z.x.b || z.x.d !== 20 ? .6 : 1) : n === 1 ? .95 : tek)); let gen = 0, yuk = 0; const ofs = [];
    if (d20 && n > 1) { const orta = L.findIndex(z => z.x.d === 20 && !z.x.b), ara_ = S * .06; let x = 0; for (let i = 0; i < n; i++) ofs[i] = [0, 0]; for (let i = orta - 1, s = -S / 2; i >= 0; i--) { s -= ara_ + px[i] / 2; ofs[i][0] = s; s -= px[i] / 2; x = Math.max(x, -s); } for (let i = orta + 1, s = S / 2; i < n; i++) { s += ara_ + px[i] / 2; ofs[i][0] = s; s += px[i] / 2; x = Math.max(x, s); } ofs.forEach((o, i) => { if (i !== orta) o[1] = S * .1; }); gen = x * 2; yuk = S; }
    else { const p = px[0] * 1.06, ss = Math.ceil(n / sat); for (let i = 0; i < n; i++) { const s = Math.floor(i / sat), k = Math.min(sat, n - s * sat); ofs[i] = [((i % sat) - (k - 1) / 2) * p, (s - (ss - 1) / 2) * p]; } gen = sat * p; yuk = ss * p * .92; a.y.style.minWidth = `${Math.round(Math.max(190, gen + 26))}px`; }
    a.yer.style.width = `${Math.round(gen)}px`; a.yer.style.height = `${Math.round(yuk)}px`; const bin = Math.round(Math.min(...px) * .2); a.yer.style.marginBottom = `${-bin}px`; a.y.style.paddingTop = `${bin + 11}px`;
    a.zar = L.map((z, i) => { const f = F[i], yap = [{ ...z, ust: f.ust }, r.renk, d20 && z.x.d !== 20, tip], g = zarYap(...yap), gl = new T.Mesh(duz, new T.MeshBasicMaterial({ map: golgeD, transparent: true, depthWrite: false, opacity: 0 })); gl.rotation.x = -Math.PI / 2; gl.position.y = .012; const ga = new T.Mesh(duz, gl.material.clone()); ga.renderOrder = -2; sahne.add(g, gl, ga); return { g, gl, ga, yap, iz: f.iz, dur: f.dur, boy: n > 12 ? .52 : n > 5 ? .64 : .8, px: px[i], ofs: ofs[i], x: z.x, d: z.b, asil: d20 && z.x.d === 20 && !z.x.b }; });
    const asil = a.zar.find(z => z.asil), { cik, dus } = a.G, sarj = r.isik > 0 && asil ? a.G.sarj : 0; a.ozel = r.isik && asil ? r.isik : 0; a.carp = F.carp; const son = Math.max(...F.map(f => f.dur)) / FPS * 1000; a.hiz = Math.max(HIZ, son / 1500); a.dur = son / a.hiz; a.git = a.dur + 70; a.bas = performance.now();
    a.zar.forEach((z, i) => { z.gec = a.git + Math.min(240 / n, 34) * i; z.sarj = z.asil ? sarj : 0; if (z.asil && a.ozel) z.gec = a.git + Math.min(240 / n, 34) * n; z.kon = z.gec + cik + z.sarj + dus; }); a.kon = Math.max(...a.zar.map(z => z.kon)); a.var = a.kon - 150;
  } catch (x) { console.error(x); temizle(a); }
  if (!a.zar.length) { a.yer.remove(); a.git = 0; a.var = 0; }
  if (!atislar.length) yerlestir(a.k); atislar.push(a); if (!calisiyor) { calisiyor = true; onceki = performance.now(); requestAnimationFrame(kare); }
}
const v1 = new T.Vector3(), v2 = new T.Vector3(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), q3 = new T.Quaternion(), M = new T.Matrix4(), UZAK = 17;
// ekrandaki noktanin sahnedeki yeri
const yeri = (x, y, o) => o.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5).unproject(kam).sub(kam.position).normalize().multiplyScalar(UZAK / Math.max(.2, o.dot(arka) * -1)).add(kam.position);
function kare(t) {
  const dt = Math.min(.05, Math.max(0, (t - onceki) / 1000)); if (t - onceki > 42) yavas++; else yavas = Math.max(0, yavas - .25); onceki = t; if (yavas > 14 && oran > 1 && ren) { oran = 1; yavas = 0; boyut(); }
  // atis bitse de havada kalan tanecik, yaprak ve yarasalar sonene kadar dongu surer. Yoksa son kare haritanin ustunde donup kalir
  let ucan = false; if (ren) { kam.matrixWorld.extractBasis(sag, ust, arka); for (const a of atislar) if (a.zar.length) try { zarlar(a, t, dt); } catch (x) { console.error(x); temizle(a); } ucan = [toz, kiv, ucus].map(x => x.adim(dt)).some(Boolean); // zar bozulsa da sonuc yazisi cikar
    simsek.intensity *= Math.pow(.92, dt * 60); }
  S.sars = S.sars > .25 ? S.sars * Math.pow(.86, dt * 60) : 0; document.body.style.transform = S.sars ? `translate(${(Math.sin(t * .11) * S.sars).toFixed(1)}px,${(Math.sin(t * .087 + 1) * S.sars).toFixed(1)}px)` : '';
  for (const a of atislar) { const o = t - a.bas; if (a.hal === 0 && o >= a.var) { a.hal = 1; a.k.classList.add('acik'); a.say = t; } if (a.hal === 1) sayac(a, t); if (a.hal === 2 && t > a.son) bitir(a); }
  if (ren) ren.render(sahne, kam);
  if (atislar.length || ucan) requestAnimationFrame(kare); else { calisiyor = false; document.body.style.transform = ''; }
}
// Once zarin kendisi, sonra bonusla birlikte toplam
function sayac(a, t) {
  const r = a.r, ilk = r.tur === 'd20' && a.zar.length ? r.zar.find(z => z.d === 20 && !z.b)?.s ?? r.toplam : a.zar.length ? 0 : r.toplam, fark = r.toplam - ilk, bek = a.zar.length ? a.ozel ? 760 : 400 : 0, o = ara(bek, bek + (a.zar.length && fark ? 380 : 1), t - a.say);
  a.t.textContent = !o && !ilk && a.zar.length ? '\u00a0' : String(Math.round(ilk + fark * (1 - (1 - o) ** 2))).replace('-', '−'); if (o < 1) return;
  a.hal = 2; a.k.classList.add('bitti'); if (r.isik < 0 && !a.oz) a.k.classList.add('kirik', 'lekeli', 'pasli', 'yutuldu', 'kuru', 'kanli', 'soluk', 'yandi'); a.son = t + KAL + (a.ozel ? 700 : 0);
}
function zarlar(a, t, dt) {
  const o = Math.max(0, t - a.bas), kr = Math.min(o, a.dur) / 1000 * FPS * a.hiz, R = a.yer.getBoundingClientRect(), cx = R.left + R.width / 2, cy = R.top + R.height / 2, ppu = innerHeight / 2 / Math.tan(kam.fov * Math.PI / 360) / UZAK, G = a.G, tekil = a.zar.length === 1;
  while (a.carp.length && a.carp[0].n <= kr) { const c = a.carp.shift(); G.carp(S, a, c, a.zar[c.i], a.zar.length > 5 ? .35 : 1); }
  for (const f of a.her) f(t);
  a.zar.forEach((z, i) => {
    const { g, gl, ga } = z, x = Math.min(kr, z.dur), n = Math.floor(x), k = x - n, p = z.iz[n], s = z.iz[Math.min(n + 1, z.iz.length - 1)], U = g.userData.U, bas = z.asil || tekil;
    v1.set(p[0] + (s[0] - p[0]) * k, p[1] + (s[1] - p[1]) * k, p[2] + (s[2] - p[2]) * k); q1.set(p[3], p[4], p[5], p[6]).slerp(q2.set(s[3], s[4], s[5], s[6]), k); U.uZaman.value = t / 1000;
    if (i < 6 && x < z.dur - 6) G.iz(S, a, z, v1, i);
    const u = o - z.gec, hb = z.boy, hedefB = z.px / ppu / 2, w = yumusak(ara(0, G.cik, u)), ds = ara(0, G.dus, u - G.cik - z.sarj) ** 2.4, P = w * (1 - ds), sj = z.sarj ? ara(0, z.sarj, u - G.cik * .8) : 0, kon = o - z.kon; z.olcek = hedefB; let b = hb;
    if (w > 0) { // havalanir, yaklasip kocaman olur, sonra yapragin ustune iner
      yeri(cx + z.ofs[0], cy + z.ofs[1], v2); v2.addScaledVector(ust, P * hedefB * (bas ? .62 : .3)); v1.lerp(v2, w).addScaledVector(arka, Math.sin(w * Math.PI) * 1.2);
      const sal = t / 1000 + i * .7, ag = bas ? .55 : .3, tit = sj * (1 - ds) * .05; if (tit) v1.addScaledVector(sag, Math.sin(t * .09) * tit).addScaledVector(ust, Math.sin(t * .113) * tit);
      M.makeBasis(sag, ust, arka); q2.setFromRotationMatrix(M); q3.setFromAxisAngle(v2.set(1, 0, 0), (g.userData.d4 ? -.62 : -.1) + Math.sin(sal * 1.3) * .06 * ag); q2.multiply(q3); q3.setFromAxisAngle(v2.set(0, 1, 0), Math.sin(sal) * .12 * ag + (bas ? (w - 1) * 6.2832 : 0)); q2.multiply(q3).multiply(g.userData.taban); q1.slerp(q2, Math.min(1, w * 1.6)); b = (hb + (hedefB - hb) * w) * (1 + P * (bas ? .46 + sj * .1 : .2));
      if (kon > 0) { v1.addScaledVector(ust, Math.exp(-kon / 90) * Math.abs(Math.sin(kon / 62)) * hedefB * .16); if (!z.indi) { z.indi = true; G.indi(S, a, z, v1, bas); if (bas) a.k.classList.add('vurdu'); if (z.asil && a.ozel) { a.oz = { t0: t, z, p: v1.clone() }; G[a.ozel > 0 ? 'yirmi' : 'bir'](S, a, z, a.oz); } } }
      U.uSonuk.value = z.x.b ? w : 0; if (z.x.b) solukluk(g, 1 - w * .45);
    }
    g.position.copy(v1); g.quaternion.copy(q1); g.scale.setScalar(b); G.kare?.(S, a, z, U, w, kon, dt, v1); if (z.sarj && !z.indi && G.dolu) G.dolu(S, a, z, sj, U, dt);
    if (a.hal === 3) { const c = ara(a.cik, a.cik + 520, t); U.uEri.value = Math.max(U.uEri.value, c * 1.12); g.userData.yazilar.forEach(m => m.opacity = Math.min(m.opacity, 1 - ara(0, .45, c))); g.children[0].castShadow = false; if (g.visible && c < .7 && i < 8) G.cik3?.(S, a, z, v1, b); }
    if (w > .5) g.children[0].castShadow = false;
    gl.position.x = v1.x + .12; gl.position.z = v1.z + .08; gl.scale.setScalar(hb * 3.1); gl.material.opacity = Math.max(0, .85 - Math.max(0, v1.y - hb) * .5) * (1 - ara(0, .3, w));
    // yapraga dusen golge: zar yukseldikce buyur ve dagilir
    S.koy(ga, v1, b * 1.15, b * (2.55 + P * 1.1)); ga.position.addScaledVector(ust, -b * (.2 + P * .75)).addScaledVector(sag, b * .1); ga.material.opacity = ara(.55, 1, w) * (.62 - P * .3) * (z.golge ?? 1) * (a.hal === 3 ? 1 - ara(a.cik, a.cik + 300, t) : 1);
    if (z.asil && a.oz) a.oz.f?.((t - a.oz.t0) / 1000, dt, v1, b, a.hal === 3 ? ara(a.cik, a.cik + 420, t) : 0);
  });
}
function temizle(a) { for (const z of a.zar) { sahne.remove(z.g, z.gl, z.ga); birak(z.g); z.gl.material.dispose(); z.ga.material.dispose(); } for (const m of a.cop) { sahne.remove(m); m.birak ? m.birak() : m.material?.dispose(); } a.zar = []; a.cop = []; }
function bitir(a) {
  if (a.hal === 3) return; a.hal = 3; a.cik = performance.now(); a.k.classList.add('git');
  setTimeout(() => { temizle(a); a.k.remove(); atislar = atislar.filter(x => x !== a); if (!atislar.length) { clearTimeout(sonra); sonra = setTimeout(() => { if (!atislar.length) h.postMessage('bitti'); }, BOS); h.postMessage({ sol: false }); sor(); } }, 560);
}
// Ilk atis takilmasin: tipin golgelendiricileri onceden derlenir ve elde tutulur. Once atilan zarin tipi, sonra sirayla oburleri
const elde = [];
async function hazirla(tip) {
  const g = new T.Group(), z = zarYap({ b: 20, s: 1, ust: 0 }, '#8e1b16', false, tip), e = zarYap({ b: 4, s: 1, ust: 0 }, '#8e1b16', true, tip); g.add(z, e, new T.Mesh(ucus.m.geometry, ucus.m.material), ...(TIP[tip].hazir?.() || [])); elde.push(g); await ren.compileAsync(g, kam, sahne);
  if (elde.length > 1) return; g.scale.setScalar(.001); sahne.add(g); ren.render(sahne, kam); sahne.remove(g);
}
OBR.onReady(async () => {
  const t = +new URLSearchParams(location.search).get('t'), ilk = TIP[t] ? t : 1; h = hat(); h.onmessage = pencereDinle; sor();
  try {
    await Promise.race([Promise.all(['700 60px Texturina', '500 17px Texturina', '400 25px "Manufacturing Consent"'].map(f => document.fonts.load(f, '0123ığş'))), new Promise(r => setTimeout(r, 1200))]);
    if (!hizli()) { kur3B(); await hazirla(ilk); }
  } catch (x) { console.error(x); ren = null; }
  h.onmessage = m => { pencereDinle(m); if (m.data?.v === 1) goster(m.data); }; h.postMessage('hazir');
  // odada son atilan tipler once hazirlansin
  const son = oku('gecmis', []).map(x => String(x.tip)).filter(x => TIP[x]);
  if (ren) for (const tip of new Set([...son, ...Object.keys(TIP)])) if (+tip !== ilk) { while (atislar.length) await new Promise(r => setTimeout(r, 400)); await hazirla(+tip).catch(console.error); }
});
