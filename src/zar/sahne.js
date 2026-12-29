// Haritanin ustunde, tiklamayi engellemeyen saydam zar sahnesi.
// Akis: zarlar elden atilir, durur, ekranin altinda siraya dizilir, bonus eklenir, sonuc belirir, zarlar kivilcima donusur.
import OBR from '@owlbear-rodeo/sdk';
import * as T from 'three';
import { FPS, hesapla, tohum } from './fizik.js';
import { zarYap, birak, solukluk } from './govde.js';
import { parcaciklar } from './parcacik.js';
import { formul, bosYer } from './kural.js';
import { hat, oku } from './depo.js';
const EN_COK = 24, KAL = 3400, BOS = 25000, // sahne bir sure acik bekler, sonraki zar beklemeden atilsin
  HIZ = 1.12, $ = i => document.getElementById(i);
const hizli = () => oku('ayar', {}).hizli || matchMedia('(prefers-reduced-motion: reduce)').matches;
const ara = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a))), yumusak = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, geri = x => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
let ren, sahne, kam, toz, simsek, atislar = [], sonra, calisiyor = false, onceki = 0, oran = 1.75, yavas = 0, h;

// Yansimalar icin kucuk bir oda: ustte sicak pencere, yanlarda soguk seritler
function ortam() {
  const s = new T.Scene(), kutu = (r, g, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(r).multiplyScalar(g), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  // zemin rengi yukaridan asagi degisir, altin kenarlar duz kahverengi gorunmesin
  const k = new T.SphereGeometry(30, 32, 24), R = [], alt = new T.Color('#2a1d12'), orta = new T.Color('#8a7254'), tepe = new T.Color('#2b2a30'), c = new T.Color(); for (let i = 0; i < k.attributes.position.count; i++) { const y = k.attributes.position.getY(i) / 30; c.copy(orta).lerp(y > .2 ? tepe : alt, Math.min(1, Math.abs(y - .2) * 1.7)); R.push(c.r, c.g, c.b); }
  k.setAttribute('color', new T.Float32BufferAttribute(R, 3)); s.add(new T.Mesh(k, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  kutu('#fff1d6', 11, -9, 12, -4, 4.5, 4.5, .1); kutu('#ffdba8', 5, 9, 12, 6, 2, 9, .1); kutu('#fff', 6, 2.5, 15, -9, 9, 1.1, .1); kutu('#8fb4ff', 5, 15, 3, -6, 3, 10, .1); kutu('#ff9d55', 5, -15, 2, 6, 3, 9, .1); kutu('#ffc680', 4, 0, 1, 15, 14, 2, .1); kutu('#ffd9a0', 4, 12, -4, 8, 3, 5, .1); kutu('#bcd0ff', 3, -11, -4, -9, 3, 5, .1);
  const p = new T.PMREMGenerator(ren), t = p.fromScene(s, .025).texture; p.dispose(); return t;
}
const tuval = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
// Isik gibi eklenen (haritayi karartmayan) duz resim
const isikli = (map, renk) => new T.MeshBasicMaterial({ map, color: renk, transparent: true, depthWrite: false, toneMapped: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor });
let halkaD, isikD, golgeD, dalgaD; const duz = new T.PlaneGeometry(1, 1);
function resimler() {
  const cember = (x, r, k) => { x.lineWidth = k; x.beginPath(); x.arc(256, 256, r, 0, 7); x.stroke(); };
  halkaD = tuval(512, x => { x.strokeStyle = x.fillStyle = '#fff'; x.shadowColor = '#fff'; x.shadowBlur = 9; cember(x, 236, 3); cember(x, 226, 1.2); cember(x, 188, 1.6); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '23px serif';
    const R = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ'; for (let i = 0; i < 24; i++) { x.save(); x.translate(256, 256); x.rotate(i * Math.PI / 12); runeCiz(x, R.charCodeAt(i), 0, -207); x.restore(); }
    x.lineWidth = 1.2; for (let k = 0; k < 2; k++) { x.beginPath(); for (let i = 0; i < 4; i++) { const a = k * Math.PI / 3 + i * Math.PI * 2 / 3 - Math.PI / 2; x.lineTo(256 + Math.cos(a) * 188, 256 + Math.sin(a) * 188); } x.stroke(); } });
  isikD = tuval(256, x => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.35, 'rgba(255,255,255,.32)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
  golgeD = tuval(128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.8)'); g.addColorStop(.5, 'rgba(0,0,0,.42)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  dalgaD = tuval(256, x => { const g = x.createRadialGradient(128, 128, 84, 128, 128, 126); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.75, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
}
// Rune benzeri isaretler: yazi tipine bagli kalmasin diye cizgiyle
function runeCiz(x, tohumu, cx, cy) {
  const b = i => (tohumu * 7919 >> i) & 1, s = 9; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, cy - s); x.lineTo(cx, cy + s);
  if (b(1)) { x.moveTo(cx, cy - s); x.lineTo(cx + 7, cy - s + 6); } if (b(2)) { x.moveTo(cx + 7, cy - s + 6); x.lineTo(cx, cy); } if (b(3)) { x.moveTo(cx, cy); x.lineTo(cx + 7, cy + s - 3); } if (b(4)) { x.moveTo(cx - 7, cy - 4); x.lineTo(cx, cy - s); } if (b(5) || !(b(1) || b(2) || b(3))) { x.moveTo(cx - 7, cy + 2); x.lineTo(cx + 7, cy - 4); } x.stroke();
}
function kur3B() {
  ren = new T.WebGLRenderer({ canvas: $('c'), alpha: true, antialias: true, powerPreference: 'high-performance' }); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05;
  sahne = new T.Scene(); sahne.environment = ortam(); kam = new T.PerspectiveCamera(26, 1, 1, 90); resimler();
  const g = new T.DirectionalLight('#ffe6c0', 1.9); g.position.set(-7, 15, -3); g.castShadow = true; g.shadow.mapSize.set(2048, 2048); Object.assign(g.shadow.camera, { left: -13, right: 13, top: 11, bottom: -11, near: 1, far: 40 }); g.shadow.radius = 5; g.shadow.bias = -.0006; g.shadow.normalBias = .02; sahne.add(g);
  simsek = new T.PointLight('#ffbf4d', 0, 14, 1.6); sahne.add(simsek);
  const y = new T.Mesh(new T.PlaneGeometry(80, 60), new T.ShadowMaterial({ opacity: .42 })); y.rotation.x = -Math.PI / 2; y.receiveShadow = true; sahne.add(y);
  toz = parcaciklar(sahne); boyut(); addEventListener('resize', boyut);
}
function boyut() { kam.clearViewOffset(); oran = Math.min(devicePixelRatio, oran); ren.setPixelRatio(oran); ren.setSize(innerWidth, innerHeight); kam.aspect = innerWidth / innerHeight; const H = Math.max(11, 15.5 / kam.aspect); kam.position.set(0, H / 2 / Math.tan(Math.PI * 13 / 180), 6.5); kam.lookAt(0, 0, 1.1); kam.updateProjectionMatrix(); kam.updateMatrixWorld(); toz.m.uniforms.uOlcek.value = innerHeight * oran; }

// ---- yazi
const e = (t, c, ...i) => { const x = document.createElement(t); if (c) x.className = c; x.append(...i); return x; };
function kart(r, uc) {
  const k = e('div', 'kart' + (r.isik > 0 || r.krit ? ' iyi' : r.isik < 0 ? ' kotu' : '')), yer = e('div', 'yer'), t = e('strong', 'toplam', ' '), y = e('div', 'yazi', e('div', 'ad', r.kim ? e('span', 'kim', r.kim) : '', e('span', 'ne', r.ne + (r.krit ? ', kritik' : ''))), t, e('div', 'cizgi'), e('div', 'formul', formul(r, !uc) || '\u00a0'));
  if (r.son) y.append(e('div', 'son', r.son.replace('!', ''))); if (r.notlar.length || r.gizli) y.append(e('div', 'not', [...r.notlar, r.gizli ? 'yalnız sen görüyorsun' : ''].filter(Boolean).join(', ')));
  k.append(yer, y); $('kartlar').append(k); return { k, yer, t };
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
  clearTimeout(sonra); const L0 = r.zar.slice(0, EN_COK), uc = ren && !hizli() && L0.length > 0, a = { r, zar: [], bas: performance.now(), hal: 0, ...kart(r, uc) };
  for (const x of atislar) if (x.hal === 2 && x.r.kim === r.kim) bitir(x); const dolu = atislar.filter(x => x.hal === 2); if (atislar.filter(x => x.hal < 3).length >= 4 && dolu[0]) bitir(dolu[0]);
  if (uc) try {
    // sira: birakilan zar solda, asil zar ortada, ek zarlar sagda
    const L = L0.flatMap(z => z.d === 100 ? [{ b: 10, yuzluk: 1, s: Math.floor((z.s % 100) / 10) || 10, x: z }, { b: 10, birlik: 1, s: z.s % 10 || 10, x: z }] : [{ b: z.d, s: z.s, x: z }]), d20 = r.tur === 'd20', S = Math.min(176, Math.max(92, innerHeight * .165));
    if (d20) L.sort((p, q) => (q.x.b || 0) - (p.x.b || 0)); const n = L.length, tek = n <= 3 ? .86 : n <= 6 ? .62 : n <= 12 ? .5 : .42, sat = Math.min(8, n <= 8 ? n : Math.ceil(n / Math.ceil(n / 8)));
    const F = hesapla(L, tohum(r.id), n > 12 ? .52 : n > 5 ? .64 : .8), px = L.map(z => S * (d20 ? (z.x.b || z.x.d !== 20 ? .6 : 1) : n === 1 ? .95 : tek)); let gen = 0, yuk = 0; const ofs = [];
    if (d20 && n > 1) { const orta = L.findIndex(z => z.x.d === 20 && !z.x.b), ara_ = S * .06; let x = 0; for (let i = 0; i < n; i++) ofs[i] = [0, 0]; for (let i = orta - 1, s = -S / 2; i >= 0; i--) { s -= ara_ + px[i] / 2; ofs[i][0] = s; s -= px[i] / 2; x = Math.max(x, -s); } for (let i = orta + 1, s = S / 2; i < n; i++) { s += ara_ + px[i] / 2; ofs[i][0] = s; s += px[i] / 2; x = Math.max(x, s); } ofs.forEach((o, i) => { if (i !== orta) o[1] = S * .1; }); gen = x * 2; yuk = S; }
    else { const p = px[0] * 1.06, ss = Math.ceil(n / sat); for (let i = 0; i < n; i++) { const s = Math.floor(i / sat), k = Math.min(sat, n - s * sat); ofs[i] = [((i % sat) - (k - 1) / 2) * p, (s - (ss - 1) / 2) * p]; } gen = sat * p; yuk = ss * p * .92; }
    a.yer.style.width = `${Math.round(gen)}px`; a.yer.style.height = `${Math.round(yuk + 14)}px`;
    a.zar = L.map((z, i) => { const f = F[i], g = zarYap({ ...z, ust: f.ust }, r.renk, d20 && z.x.d !== 20), gl = new T.Mesh(duz, new T.MeshBasicMaterial({ map: golgeD, transparent: true, depthWrite: false, opacity: 0 })); gl.rotation.x = -Math.PI / 2; gl.position.y = .012; sahne.add(g, gl); return { g, gl, iz: f.iz, dur: f.dur, boy: n > 12 ? .52 : n > 5 ? .64 : .8, px: px[i], ofs: ofs[i], x: z.x, d: z.b, asil: d20 && z.x.d === 20 && !z.x.b }; });
    a.carp = F.carp; const son = Math.max(...F.map(f => f.dur)) / FPS * 1000; a.hiz = Math.max(HIZ, son / 1550); a.dur = son / a.hiz; a.git = a.dur + 90; a.var = a.git + 470 + Math.min(220, n * 26); a.bas = performance.now();
  } catch (x) { console.error(x); temizle(a); }
  if (!a.zar.length) { a.yer.remove(); a.git = 0; a.var = 0; }
  if (!atislar.length) yerlestir(a.k); atislar.push(a); if (!calisiyor) { calisiyor = true; onceki = performance.now(); requestAnimationFrame(kare); }
}
const v1 = new T.Vector3(), v2 = new T.Vector3(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), q3 = new T.Quaternion(), M = new T.Matrix4(), sag = new T.Vector3(), ust = new T.Vector3(), arka = new T.Vector3(), UZAK = 17;
// ekrandaki noktanin sahnedeki yeri
const yeri = (x, y, o) => o.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5).unproject(kam).sub(kam.position).normalize().multiplyScalar(UZAK / Math.max(.2, o.dot(arka) * -1)).add(kam.position);
function kare(t) {
  const dt = Math.min(.05, Math.max(0, (t - onceki) / 1000)); if (t - onceki > 42) yavas++; else yavas = Math.max(0, yavas - .25); onceki = t; if (yavas > 14 && oran > 1 && ren) { oran = 1; yavas = 0; boyut(); }
  if (ren) { kam.matrixWorld.extractBasis(sag, ust, arka); for (const a of atislar) if (a.zar.length) try { zarlar(a, t); } catch (x) { console.error(x); temizle(a); } toz.adim(dt); // zar bozulsa da sonuc yazisi cikar
    simsek.intensity *= Math.pow(.9, dt * 60); }
  for (const a of atislar) { const o = t - a.bas; if (a.hal === 0 && o >= a.var - 60) { a.hal = 1; a.k.classList.add('acik'); a.say = t; } if (a.hal === 1) sayac(a, t); if (a.hal === 2 && t > a.son) bitir(a); }
  if (ren) ren.render(sahne, kam);
  if (atislar.length) requestAnimationFrame(kare); else calisiyor = false;
}
// Once zarin kendisi, sonra bonusla birlikte toplam
function sayac(a, t) {
  const r = a.r, ilk = r.tur === 'd20' && a.zar.length ? r.zar.find(z => z.d === 20 && !z.b)?.s ?? r.toplam : a.zar.length ? 0 : r.toplam, fark = r.toplam - ilk, o = ara(a.zar.length ? 260 : 0, a.zar.length && fark ? 640 : 1, t - a.say);
  a.t.textContent = String(Math.round(ilk + fark * (1 - (1 - o) ** 2))).replace('-', '−'); if (o < 1) return;
  a.hal = 2; a.k.classList.add('bitti'); a.son = t + KAL; const m = a.zar.find(z => z.asil); if (r.isik > 0 && m) kutla(a, m); if (r.isik < 0 && m) sondur(a, m); a.hedef = r.isik;
}
function halka(a, z, map, renk, b, o) { const m = new T.Mesh(duz, isikli(map, renk)); m.material.opacity = 0; m.renderOrder = -1; m.userData = { b, o }; sahne.add(m); return m; }
function kutla(a, m) {
  const p = m.g.position; simsek.position.copy(p).addScaledVector(arka, 2); simsek.intensity = 90; a.dalga = halka(a, m, dalgaD, '#ffcf70'); a.dalgaT = performance.now();
  for (let i = 0; i < 150; i++) { const y = Math.random() * 6.28, h = 2 + Math.random() * 7; v1.copy(sag).multiplyScalar(Math.cos(y) * h).addScaledVector(ust, Math.sin(y) * h + 1.5).addScaledVector(arka, Math.random() * 2); toz.ekle({ x: p.x, y: p.y, z: p.z, vx: v1.x, vy: v1.y, vz: v1.z, s: .93, g: 1.5, b: .05 + Math.random() * .13, o: .7 + Math.random() * 1.3, a: .9, renk: Math.random() < .3 ? '#fff3d0' : '#ffb63a' }); }
}
function sondur(a, m) { const p = m.g.position; simsek.position.copy(p).addScaledVector(arka, 2); simsek.color.set('#ff3b1f'); simsek.intensity = 30; setTimeout(() => simsek.color.set('#ffbf4d'), 700); for (let i = 0; i < 46; i++) { v1.copy(sag).multiplyScalar((Math.random() - .5) * 2.4).addScaledVector(ust, -.4 - Math.random() * 2.2); toz.ekle({ x: p.x + (Math.random() - .5) * m.olcek, y: p.y, z: p.z, vx: v1.x, vy: v1.y, vz: v1.z, s: .97, b: .04 + Math.random() * .08, o: .8 + Math.random(), a: .8, renk: '#ff4a26' }); } }
function zarlar(a, t) {
  const o = Math.max(0, t - a.bas), kr = Math.min(o, a.dur) / 1000 * FPS * a.hiz, R = a.yer.getBoundingClientRect(), cx = R.left + R.width / 2, cy = R.top + (R.height - 14) / 2, ppu = innerHeight / 2 / Math.tan(kam.fov * Math.PI / 360) / UZAK;
  while (a.carp.length && a.carp[0].n <= kr) carpma(a, a.carp.shift());
  a.zar.forEach((z, i) => {
    const { g, gl } = z, x = Math.min(kr, z.dur), n = Math.floor(x), k = x - n, p = z.iz[n], s = z.iz[Math.min(n + 1, z.iz.length - 1)], U = g.userData.U;
    v1.set(p[0] + (s[0] - p[0]) * k, p[1] + (s[1] - p[1]) * k, p[2] + (s[2] - p[2]) * k); q1.set(p[3], p[4], p[5], p[6]).slerp(q2.set(s[3], s[4], s[5], s[6]), k); U.uZaman.value = t / 1000;
    if (i < 6 && x < z.dur - 6 && Math.random() < .5) toz.ekle({ x: v1.x, y: v1.y, z: v1.z, vx: (Math.random() - .5) * .6, vy: Math.random() * .5, vz: (Math.random() - .5) * .6, b: .05 + Math.random() * .07, o: .35 + Math.random() * .35, a: .5, renk: i % 2 ? '#ffca6a' : a.r.renk });
    const gec = a.git + Math.min(220 / a.zar.length, 26) * i, w = yumusak(ara(gec, gec + 470, o)), hb = z.boy, hedefB = z.px / ppu / 2; z.olcek = hedefB; let b = hb;
    if (w > 0) {
      yeri(cx + z.ofs[0], cy + z.ofs[1], v2); const sal = t / 1000 + i * .7, ag = z.asil || a.zar.length === 1 ? 1 : .55; v2.addScaledVector(ust, Math.sin(sal * 1.7) * .035 * ag); v1.lerp(v2, w).addScaledVector(arka, Math.sin(w * Math.PI) * 1.2);
      // kameraya donuk durus, hafif salinim
      M.makeBasis(sag, ust, arka); q2.setFromRotationMatrix(M); q3.setFromAxisAngle(v2.set(1, 0, 0), (g.userData.d4 ? -.62 : -.1) + Math.sin(sal * 1.3) * .07 * ag); q2.multiply(q3); q3.setFromAxisAngle(v2.set(0, 1, 0), Math.sin(sal) * .13 * ag); q2.multiply(q3).multiply(g.userData.taban); q1.slerp(q2, w); b = hb + (hedefB - hb) * w;
      if (a.hal >= 2) { const vur = ara(a.son - KAL, a.son - KAL + 380, t); if (z.asil || a.zar.length === 1) b *= 1 + Math.sin(vur * Math.PI) * (a.r.isik > 0 ? .22 : .09); }
      U.uSonuk.value = z.x.b ? w : 0; if (z.x.b) solukluk(g, 1 - w * .5);
    }
    if (a.hal >= 2 && z.asil && a.hedef) if (a.hedef < 0) U.uKor.value.set('#ff2a10'); if (a.hal >= 2 && z.asil && a.hedef) { U.uIsik.value += (a.hedef - U.uIsik.value) * .07; if (a.hedef > 0) for (const y of g.userData.yazilar) if (y.userData.on) { y.emissive.set('#ffe6ae'); y.emissiveIntensity = .5 + U.uIsik.value * .7; } }
    if (a.hal === 3) { const c = ara(a.cik, a.cik + 420, t); b *= 1 - c * c * .8; solukluk(g, (z.x.b ? .5 : 1) * (1 - c)); g.children[0].castShadow = false; if (Math.random() < .5 && c < .7 && i < 8) toz.ekle({ x: v1.x + (Math.random() - .5) * b, y: v1.y, z: v1.z + (Math.random() - .5) * b, vx: ust.x * .8, vy: ust.y * .8, vz: ust.z * 1.6, b: .05 + Math.random() * .06, o: .5 + Math.random() * .4, a: .7, renk: '#ffca6a' }); }
    g.position.copy(v1); g.quaternion.copy(q1); g.scale.setScalar(b); if (w > .5) g.children[0].castShadow = false;
    gl.position.x = v1.x + .12; gl.position.z = v1.z + .08; gl.scale.setScalar(hb * 3.1); gl.material.opacity = Math.max(0, .85 - Math.max(0, v1.y - hb) * .5) * (1 - ara(0, .3, w));
  });
  const m = a.zar.find(z => z.asil) || (a.zar.length === 1 ? a.zar[0] : null);
  if (m && o > a.git + 260) { a.halka ??= halka(a, m, halkaD, a.r.isik < 0 ? '#ff6a4a' : '#f0b95a'); const w = geri(ara(a.git + 260, a.git + 900, o)), c = a.hal === 3 ? 1 - ara(a.cik, a.cik + 350, t) : 1; koy(a.halka, m, w * 3.05 * (2 - c), t / 5200); a.halka.material.opacity = Math.min(1, w) * c * (a.r.isik ? .62 : .34); }
  if (m && a.dalga) { const d = ara(a.dalgaT, a.dalgaT + 620, t); koy(a.dalga, m, 2 + (1 - (1 - d) ** 3) * 7, 0); a.dalga.material.opacity = (1 - d) * .8; }
}
function koy(m, z, b, don) { m.position.copy(z.g.position).addScaledVector(arka, -z.olcek * 1.2); m.quaternion.setFromRotationMatrix(M.makeBasis(sag, ust, arka)); m.rotateZ(don); m.scale.setScalar(z.olcek * b); }
function carpma(a, c) {
  const n = Math.min(9, Math.round(c.g * .7)) * (a.zar.length > 5 ? .35 : 1), b = a.zar[c.i].boy;
  for (let i = 0; i < n; i++) { const y = Math.random() * 6.28, h = 1 + Math.random() * c.g * .22; toz.ekle({ x: c.x, y: .08, z: c.z, vx: Math.cos(y) * h, vy: 1 + Math.random() * 3, vz: Math.sin(y) * h, g: 12, zem: true, b: .035 + Math.random() * .06, o: .3 + Math.random() * .4, a: .9, renk: '#ffc56a' }); }
  for (let i = 0; i < n * .7; i++) { const y = Math.random() * 6.28, h = .6 + Math.random() * 1.6; toz.ekle({ x: c.x + Math.cos(y) * b * .5, y: .1, z: c.z + Math.sin(y) * b * .5, vx: Math.cos(y) * h, vy: .25, vz: Math.sin(y) * h, s: .92, b: .5 * b, by: 1.1 * b, o: .5 + Math.random() * .35, a: .13, toz: true, renk: '#b7a68a' }); }
}
function temizle(a) { for (const z of a.zar) { sahne.remove(z.g, z.gl); birak(z.g); z.gl.material.dispose(); } for (const m of [a.halka, a.dalga]) if (m) { sahne.remove(m); m.material.dispose(); } a.zar = []; }
function bitir(a) {
  if (a.hal === 3) return; a.hal = 3; a.cik = performance.now(); a.k.classList.add('git');
  setTimeout(() => { temizle(a); a.k.remove(); atislar = atislar.filter(x => x !== a); if (!atislar.length) { ren?.clear(); clearTimeout(sonra); sonra = setTimeout(() => { if (!atislar.length) h.postMessage('bitti'); }, BOS); h.postMessage({ sol: false }); sor(); } }, 460);
}
OBR.onReady(async () => {
  h = hat(); h.onmessage = pencereDinle; sor();
  try {
    await Promise.race([Promise.all(['700 80px Cinzel', '700 60px Texturina', '500 17px Texturina', '400 25px "Manufacturing Consent"'].map(f => document.fonts.load(f, '0123ığş'))), new Promise(r => setTimeout(r, 1200))]);
    if (!hizli()) { kur3B(); // ilk atis takilmasin: golgelendiriciler onceden derlenir
      const g = zarYap({ b: 20, s: 1, ust: 0 }, '#7c5cff', false), k = halka(null, null, halkaD, '#fff'); g.position.set(0, 0, 0); sahne.add(g); await ren.compileAsync(sahne, kam); g.scale.setScalar(.001); ren.render(sahne, kam); sahne.remove(g, k); birak(g); }
  } catch (x) { console.error(x); ren = null; }
  h.onmessage = m => { pencereDinle(m); if (m.data?.v === 1) goster(m.data); }; h.postMessage('hazir');
});
