// Haritanin ustunde, tiklamayi engellemeyen saydam zar sahnesi
import OBR from '@owlbear-rodeo/sdk';
import * as T from 'three';
import * as C from 'cannon-es';
import { yaziya, dokum } from './kural.js';
import { hat, oku, SURE } from './depo.js';
const YUKSEK = 15, EN_COK = 24, KAL = 4200, FPS = 60;
const hizli = () => oku('ayar', {}).hizli || matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- zar bicimleri: yalniz kose listesi, yuzler dis kabuktan bulunur
const F = (1 + 5 ** .5) / 2, yer = [-1, 1];
const KOSE = {
  4: [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]],
  6: yer.flatMap(x => yer.flatMap(y => yer.map(z => [x, y, z]))),
  8: [0, 1, 2].flatMap(i => yer.map(s => [0, 1, 2].map(j => i === j ? s : 0))),
  10: [[0, 0, 1], [0, 0, -1], ...Array.from({ length: 10 }, (_, i) => [Math.cos(i * Math.PI / 5), Math.sin(i * Math.PI / 5), (i % 2 ? 1 : -1) * (1 - Math.cos(Math.PI / 5)) / (1 + Math.cos(Math.PI / 5))])],
  12: [...yer.flatMap(x => yer.flatMap(y => yer.map(z => [x, y, z]))), ...yer.flatMap(a => yer.flatMap(b => [[0, a / F, b * F], [a / F, b * F, 0], [b * F, 0, a / F]]))],
  20: yer.flatMap(a => yer.flatMap(b => [[0, a, b * F], [a, b * F, 0], [b * F, 0, a]])) };
const BOY = { 4: 1.05, 6: 1.05, 8: 1, 10: 1.05, 12: 1.05, 20: 1.15 };
const bicimler = {};
function bicim(d) {
  if (bicimler[d]) return bicimler[d];
  const v = KOSE[d].map(p => new T.Vector3(...p)), b = BOY[d] / v[0].length(); v.forEach(p => p.multiplyScalar(b));
  const yuz = [], n = new T.Vector3();
  for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) for (let k = j + 1; k < v.length; k++) {
    n.subVectors(v[j], v[i]).cross(v[k].clone().sub(v[i])); if (n.length() < 1e-6) continue; n.normalize(); let u = n.dot(v[i]); if (u < 0) { n.negate(); u = -u; }
    if (v.some(p => p.dot(n) > u + 1e-4) || yuz.some(f => f.n.dot(n) > .9999)) continue;
    const ic = v.map((p, a) => a).filter(a => v[a].dot(n) > u - 1e-4), m = ic.reduce((a, x) => a.add(v[x]), new T.Vector3()).divideScalar(ic.length), x = v[ic[0]].clone().sub(m).normalize(), y = n.clone().cross(x);
    const aci = a => { const q = v[a].clone().sub(m); return Math.atan2(q.dot(y), q.dot(x)); };
    yuz.push({ n: n.clone(), m, u, k: ic.sort((a, c) => aci(a) - aci(c)) });
  }
  const poz = []; for (const f of yuz) for (let i = 1; i < f.k.length - 1; i++) for (const a of [f.k[0], f.k[i], f.k[i + 1]]) poz.push(...v[a].toArray());
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(poz, 3)); g.computeVertexNormals();
  // etiket yerleri: d4 kose okur, digerleri ust yuz
  const yon = d === 4 ? v.map(p => p.clone().normalize()) : yuz.map(f => f.n), ad = []; let s = 1;
  yon.forEach((p, i) => { if (ad[i]) return; ad[i] = s; const z = yon.findIndex(q => q.dot(p) < -.999); if (z >= 0) ad[z] = yon.length + 1 - s; s++; });
  return bicimler[d] = { v, yuz, g, kenar: new T.EdgesGeometry(g, 10), yon, ad, ic: Math.min(...yuz.map(f => f.u)) };
}
const dokular = {};
function doku(t, renk) {
  const a = t + renk; if (dokular[a]) return dokular[a];
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.font = `700 ${t.length > 1 ? 78 : 92}px Georgia,serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = renk; x.fillText(t, 64, 68); if (t === '6' || t === '9') x.fillRect(42, 110, 44, 7);
  const d = new T.CanvasTexture(c); d.colorSpace = T.SRGBColorSpace; d.anisotropy = 4; return dokular[a] = d;
}
const sayi = (z, s) => z.yuzluk ? (s === 10 ? '00' : s + '0') : z.birlik ? String(s % 10) : String(s);

// ---- fizik: once hesaplanir, sonra oynatilir. Sonuc bastan bellidir, ustte duran yuze o sayi yazilir.
function tohum(id) { let a = 0; for (const c of id) a = Math.imul(a ^ c.charCodeAt(0), 0x9E3779B1) >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32; }; }
function hesapla(zarlar, R, boy) {
  let iz;
  for (let deneme = 0; deneme < 5; deneme++) {
    const w = new C.World({ gravity: new C.Vec3(0, -45, 0), allowSleep: true }), cm = new C.Material(); w.solver.iterations = 14;
    w.addContactMaterial(new C.ContactMaterial(cm, cm, { friction: .25, restitution: .38 }));
    const duvar = (x, z, e) => { const b = new C.Body({ mass: 0, material: cm, shape: new C.Plane(), collisionFilterGroup: 1, collisionFilterMask: 3 }); b.quaternion.setFromEuler(...e); b.position.set(x, 0, z); w.addBody(b); };
    const X = 4.8, Z = 3.6; duvar(0, 0, [-Math.PI / 2, 0, 0]); duvar(-X, 0, [0, Math.PI / 2, 0]); duvar(X, 0, [0, -Math.PI / 2, 0]); duvar(0, -Z, [0, 0, 0]); duvar(0, Z, [0, Math.PI, 0]);
    const sol = R() < .5 ? -1 : 1;
    const govde = zarlar.map((z, i) => {
      const f = bicim(z.b), b = new C.Body({ mass: 1, material: cm, linearDamping: .12, angularDamping: .18, sleepSpeedLimit: .25, sleepTimeLimit: .12 });
      const cp = new C.ConvexPolyhedron({ vertices: f.v.map(p => new C.Vec3(p.x * boy, p.y * boy, p.z * boy)), faces: f.yuz.map(q => q.k) }); cp.collisionFilterGroup = 2; cp.collisionFilterMask = 1; b.addShape(cp);
      const k = new C.Sphere(f.ic * boy * 1.12); k.collisionFilterGroup = 4; k.collisionFilterMask = 4; b.addShape(k); b.collisionFilterGroup = 6; b.collisionFilterMask = 7;
      b.position.set(sol * (3.8 - (i % 3) * 1.7 * boy), 2 + Math.floor(i / 9) * 2 * boy + R(), ((Math.floor(i / 3) % 3) - 1) * 2 * boy + R() * .5); b.quaternion.setFromEuler(R() * 6.3, R() * 6.3, R() * 6.3);
      b.velocity.set(-sol * (9 + R() * 7), 1 + R() * 3, (R() - .5) * 8); b.angularVelocity.set((R() - .5) * 26, (R() - .5) * 26, sol * (10 + R() * 14)); w.addBody(b); return b;
    });
    iz = govde.map(() => []); let n = 0;
    for (; n < FPS * 6; n++) { w.step(1 / FPS); govde.forEach((b, i) => iz[i].push([b.position.x, b.position.y, b.position.z, b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w])); if (govde.every(b => b.sleepState === C.Body.SLEEPING)) break; }
    const q = new T.Quaternion(), v = new T.Vector3(); let egri = false;
    zarlar.forEach((z, i) => { const s = iz[i].at(-1); q.set(s[3], s[4], s[5], s[6]); let en = -2; bicim(z.b).yon.forEach((p, a) => { const y = v.copy(p).applyQuaternion(q).y; if (y > en) { en = y; z.ust = a; } }); if (en < .985) egri = true; });
    if (!egri) break;
  }
  return iz;
}

// ---- cizim
let ren, sahne, kam, atislar = [], sonra, calisiyor = false;
function kur3B() {
  ren = new T.WebGLRenderer({ canvas: document.getElementById('c'), alpha: true, antialias: true }); ren.setPixelRatio(Math.min(devicePixelRatio, 1.5)); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap;
  sahne = new T.Scene(); kam = new T.PerspectiveCamera(28, 1, 1, 80);
  sahne.add(new T.HemisphereLight(0xffffff, 0x8890b0, 2)); const g = new T.DirectionalLight(0xffffff, 2.6); g.position.set(-5, 14, 4); g.castShadow = true; g.shadow.mapSize.set(1024, 1024); Object.assign(g.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9 }); g.shadow.radius = 4; sahne.add(g);
  const y = new T.Mesh(new T.PlaneGeometry(60, 40), new T.ShadowMaterial({ opacity: .38 })); y.rotation.x = -Math.PI / 2; y.receiveShadow = true; sahne.add(y);
  const boyut = () => { ren.setSize(innerWidth, innerHeight); kam.aspect = innerWidth / innerHeight; const h = Math.max(YUKSEK * .72, 15 / kam.aspect); kam.position.set(0, h / 2 / Math.tan(Math.PI * 14 / 180), 5); kam.lookAt(0, 0, 1.5); kam.updateProjectionMatrix(); }; addEventListener('resize', boyut); boyut();
}
const parlak = h => { const c = new T.Color(h); return .3 * c.r + .59 * c.g + .11 * c.b > .35; };
function zarYap(z, renk, boy) {
  const f = bicim(z.b), g = new T.Group(), mz = new T.MeshStandardMaterial({ color: renk, roughness: .5, metalness: .05, flatShading: true }), m = new T.Mesh(f.g, mz); m.castShadow = true; g.add(m);
  const acik = parlak(renk), yz = acik ? '#15131f' : '#ffffff'; g.add(new T.LineSegments(f.kenar, new T.LineBasicMaterial({ color: acik ? 0x222222 : 0xffffff, transparent: true, opacity: .35 })));
  // ust yuze sonucu yaz: sayisini istenenle, karsi yuzu de onun karsisiyla degistir
  const ad = [...f.ad], n = ad.length, degis = (a, b) => { const i = ad.indexOf(a), j = ad.indexOf(b); ad[i] = b; ad[j] = a; }, eski = ad[z.ust]; if (eski !== z.s) { degis(eski, z.s); if (z.b !== 4 && eski + z.s !== n + 1) degis(n + 1 - eski, n + 1 - z.s); }
  const yazi = (t, m, nrm, yukari, b) => { const p = new T.Mesh(duz, new T.MeshBasicMaterial({ map: doku(t, yz), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); const y = yukari.clone().addScaledVector(nrm, -yukari.dot(nrm)).normalize(); p.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(nrm), y, nrm)); p.position.copy(m).addScaledVector(nrm, .008); p.scale.setScalar(b); g.add(p); };
  f.yuz.forEach((q, i) => {
    if (z.b === 4) { for (const k of q.k) { const u = f.v[k].clone().sub(q.m); yazi(String(ad[k]), q.m.clone().addScaledVector(u, .5), q.n, u, .5); } return; }
    let u = f.v[q.k[0]].clone().sub(q.m); if (z.b === 6) u.add(f.v[q.k[1]]).sub(q.m); if (z.b === 10) u = f.v[q.k.find(k => k < 2)].clone().sub(q.m).negate();
    yazi(sayi(z, ad[i]), z.b === 10 ? q.m.clone().addScaledVector(u, .12) : q.m, q.n, u, { 6: 1, 8: .72, 10: .62, 12: .62, 20: .5 }[z.b]);
  });
  g.scale.setScalar(boy); g.userData.mz = mz; return g;
}
const duz = new T.PlaneGeometry(1, 1);
function sil(a) { for (const g of a.zar) { sahne.remove(g); g.traverse(x => { if (x.geometry === duz || x.isLineSegments || x.isMesh) x.material.dispose(); }); } a.zar = []; }

function goster(r) {
  const el = kart(r), a = { zar: [], iz: [], bas: performance.now(), sure: 1, r, el, bitti: false }; clearTimeout(sonra);
  for (const e of atislar) if (e.bitti) sil(e); atislar = atislar.filter(e => !e.bitti);
  if (ren && !hizli()) try {
    const L = r.zar.slice(0, EN_COK).flatMap(z => z.d === 100 ? [{ b: 10, yuzluk: 1, s: Math.floor((z.s % 100) / 10) || 10, x: z }, { b: 10, birlik: 1, s: z.s % 10 || 10, x: z }] : [{ b: z.d, s: z.s, x: z }]);
    const boy = L.length > 12 ? .62 : L.length > 5 ? .8 : 1; if (L.length) { a.iz = hesapla(L, tohum(r.id), boy); a.zar = L.map((z, i) => { const g = zarYap(z, i && r.tur === 'd20' && z.x.d !== 20 ? '#e8e2d0' : r.renk, boy); g.userData.x = z.x; sahne.add(g); return g; });
    a.sure = Math.min(SURE - 150, Math.max(1100, a.iz[0].length / FPS * 1000)); a.bas = performance.now(); }
  } catch (e) { console.error(e); sil(a); }
  atislar.push(a); if (!calisiyor) { calisiyor = true; requestAnimationFrame(kare); }
}
const q1 = new T.Quaternion(), q2 = new T.Quaternion();
function kare(t) {
  for (const a of atislar) {
    const o = Math.min(1, Math.max(0, (t - a.bas) / a.sure));
    a.zar.forEach((g, i) => { const z = a.iz[i], x = o * (z.length - 1), n = Math.floor(x), k = x - n, p = z[n], s = z[Math.min(n + 1, z.length - 1)]; g.position.set(p[0] + (s[0] - p[0]) * k, p[1] + (s[1] - p[1]) * k, p[2] + (s[2] - p[2]) * k); g.quaternion.copy(q1.set(p[3], p[4], p[5], p[6]).slerp(q2.set(s[3], s[4], s[5], s[6]), k)); });
    if (o === 1 && !a.bitti) { a.bitti = true; bitir(a); }
  }
  if (ren) ren.render(sahne, kam);
  if (atislar.some(a => !a.bitti)) requestAnimationFrame(kare); else calisiyor = false;
}
function bitir(a) {
  for (const g of a.zar) { const x = g.userData.x; if (x.b) g.traverse(m => { if (m.material) { m.material.transparent = true; m.material.opacity *= .28; } m.castShadow = false; }); else if (x.d === 20 && a.r.isik) { const c = a.r.isik > 0 ? '#c98200' : '#8e1010'; g.userData.mz.color.set(c); g.userData.mz.emissive.set(c); g.userData.mz.emissiveIntensity = .3; } }
  a.el.classList.add('acik'); setTimeout(() => { a.el.classList.add('git'); setTimeout(() => a.el.remove(), 400); }, KAL);
  if (atislar.every(x => x.bitti)) { clearTimeout(sonra); sonra = setTimeout(() => { atislar.forEach(sil); atislar = []; h.postMessage('bitti'); }, KAL + 400); }
}
const e = (t, c, ...i) => { const x = document.createElement(t); if (c) x.className = c; x.append(...i); return x; };
function kart(r) {
  const k = e('div', 'kart' + (r.isik > 0 || r.krit ? ' iyi' : r.isik < 0 ? ' kotu' : '')); k.style.setProperty('--r', r.renk);
  k.append(e('div', 'ust', r.kim ? e('b', '', r.kim) : '', ` ${r.ne}${r.alt ? ` (${r.alt})` : ''}`, r.krit ? e('i', '', 'Kritik') : '', r.gizli ? e('i', '', 'Yalnız sen görüyorsun') : ''));
  k.append(e('div', 'orta', e('span', '', ...yaziya(r).map(([m, b]) => b ? e('s', '', m) : m), ' = '), e('strong', '', String(r.toplam))));
  const d = dokum(r); if (r.son) k.append(e('div', 'son', r.son)); if (d) k.append(e('div', 'alt', d)); document.getElementById('kartlar').append(k); return k;
}
let h;
OBR.onReady(() => { try { kur3B(); } catch (x) { console.error(x); ren = null; } h = hat(); h.onmessage = ({ data }) => { if (data?.v === 1) goster(data); }; h.postMessage('hazir'); });
