// Zar bicimleri ve atis fizigi. Cizimden bagimsiz: once butun atis hesaplanir, sonra oynatilir.
import * as T from 'three';
import * as C from 'cannon-es';
export const FPS = 60;
const F = (1 + 5 ** .5) / 2, yer = [-1, 1];
const kup = yer.flatMap(x => yer.flatMap(y => yer.map(z => [x, y, z])));
const KOSE = {
  4: [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]], 6: kup,
  8: [0, 1, 2].flatMap(i => yer.map(s => [0, 1, 2].map(j => i === j ? s : 0))),
  10: [[0, 0, 1], [0, 0, -1], ...Array.from({ length: 10 }, (_, i) => [Math.cos(i * Math.PI / 5), Math.sin(i * Math.PI / 5), (i % 2 ? 1 : -1) * (1 - Math.cos(Math.PI / 5)) / (1 + Math.cos(Math.PI / 5))])],
  12: [...kup, ...yer.flatMap(a => yer.flatMap(b => [[0, a / F, b * F], [a / F, b * F, 0], [b * F, 0, a / F]]))],
  20: yer.flatMap(a => yer.flatMap(b => [[0, a, b * F], [a, b * F, 0], [b * F, 0, a]])) };
export const BOY = { 4: 1.12, 6: 1.08, 8: 1.02, 10: 1.05, 12: 1.06, 20: 1.12 };
const bicimler = {};
// v: koseler, yuz: {n normal, m merkez, u uzaklik, k sirali koseler, y yazinin ustu}, yon: okunan yonler, ad: her yonun sayisi
export function bicim(d) {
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
  for (const f of yuz) { // yazinin ustu: koseye, d6'da kenar ortasina, d10'da sivri ucun tersine
    const y = d === 10 ? v[f.k.find(k => k < 2)].clone().sub(f.m).negate() : v[f.k[0]].clone().sub(f.m); if (d === 6) y.add(v[f.k[1]]).sub(f.m); f.y = y.normalize();
  }
  const yon = d === 4 ? v.map(p => p.clone().normalize()) : yuz.map(f => f.n), ad = []; let s = 1;
  yon.forEach((p, i) => { if (ad[i]) return; ad[i] = s; const z = yon.findIndex(q => q.dot(p) < -.999); if (z >= 0) ad[z] = yon.length + 1 - s; s++; });
  return bicimler[d] = { v, yuz, yon, ad, ic: Math.min(...yuz.map(f => f.u)) };
}
export function tohum(id) { let a = 0; for (const c of id) a = Math.imul(a ^ c.charCodeAt(0), 0x9E3779B1) >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32; }; }

// zarlar: [{ b: yuz sayisi }]. Doner: her zar icin { iz, ust, dur } ve carpma listesi
export function hesapla(zarlar, R, boy) {
  let son;
  for (let deneme = 0; deneme < 6; deneme++) {
    const w = new C.World({ gravity: new C.Vec3(0, -58, 0), allowSleep: true }), cm = new C.Material(); w.solver.iterations = 12;
    w.addContactMaterial(new C.ContactMaterial(cm, cm, { friction: .32, restitution: .42 }));
    const duvar = (x, z, e) => { const b = new C.Body({ mass: 0, material: cm, shape: new C.Plane(), collisionFilterGroup: 1, collisionFilterMask: 7 }); b.quaternion.setFromEuler(...e); b.position.set(x, 0, z); w.addBody(b); return b; };
    const zemin = duvar(0, 0, [-Math.PI / 2, 0, 0]); duvar(-6, 0, [0, Math.PI / 2, 0]); duvar(6, 0, [0, -Math.PI / 2, 0]); duvar(0, -3.3, [0, 0, 0]);
    // elden atis: ekranin altindan iceri dogru
    const a = Math.PI * (.3 + R() * .4), bx = Math.cos(a) * 9, bz = 8.6, hx = (R() - .5) * 2.4, hz = -.6 + (R() - .5), uz = Math.hypot(hx - bx, hz - bz), yx = (hx - bx) / uz, yz = (hz - bz) / uz, hiz = 14.8 + R() * 3;
    const sira = Math.max(3, Math.ceil(Math.sqrt(zarlar.length))), carp = []; let n = 0;
    const govde = zarlar.map((z, i) => {
      const f = bicim(z.b), b = new C.Body({ mass: 1, material: cm, linearDamping: .26, angularDamping: .34, sleepSpeedLimit: .35, sleepTimeLimit: .1, collisionFilterGroup: 6, collisionFilterMask: 7 });
      const cp = new C.ConvexPolyhedron({ vertices: f.v.map(p => new C.Vec3(p.x * boy, p.y * boy, p.z * boy)), faces: f.yuz.map(q => q.k) }); cp.collisionFilterGroup = 2; cp.collisionFilterMask = 1; b.addShape(cp);
      const k = new C.Sphere(f.ic * boy * 1.14); k.collisionFilterGroup = 4; k.collisionFilterMask = 4; b.addShape(k);
      const s = ((i % sira) - (Math.min(sira, zarlar.length) - 1) / 2) * 2.1 * boy, g = Math.floor(i / sira);
      b.position.set(bx - yz * s - yx * g * 1.9 * boy, 2.6 + R() * 1.2, bz + yx * s - yz * g * 1.9 * boy); b.quaternion.setFromEuler(R() * 6.3, R() * 6.3, R() * 6.3);
      const h = hiz * (.92 + R() * .16); b.velocity.set(yx * h + (R() - .5) * 2, 1.5 + R() * 2.5, yz * h + (R() - .5) * 2);
      b.angularVelocity.set(yz * h * 1.3 + (R() - .5) * 8, (R() - .5) * 14, -yx * h * 1.3 + (R() - .5) * 8);
      b.addEventListener('collide', e => { const g = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (g > 4 && e.body === zemin) carp.push({ n, i, x: b.position.x, z: b.position.z, g }); });
      w.addBody(b); return b;
    });
    const iz = govde.map(() => []);
    for (; n < FPS * 5; n++) { w.step(1 / FPS); govde.forEach((b, i) => iz[i].push([b.position.x, b.position.y, b.position.z, b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w])); if (govde.every(b => b.sleepState === C.Body.SLEEPING)) break; }
    const q = new T.Quaternion(), v = new T.Vector3(); let egri = false;
    son = zarlar.map((z, i) => {
      const L = iz[i], s = L.at(-1); q.set(s[3], s[4], s[5], s[6]); let en = -2, ust = 0; bicim(z.b).yon.forEach((p, a) => { const y = v.copy(p).applyQuaternion(q).y; if (y > en) { en = y; ust = a; } });
      if (en < .985 || Math.abs(s[0]) > 6.4 || s[2] > 6) egri = true;
      let dur = L.length - 1; while (dur > 0) { const p = L[dur - 1]; if (Math.hypot(p[0] - s[0], p[1] - s[1], p[2] - s[2]) > .05 || Math.abs(p[3] * s[3] + p[4] * s[4] + p[5] * s[5] + p[6] * s[6]) < .9992) break; dur--; }
      return { iz: L, ust, dur };
    });
    son.carp = carp; son.deneme = deneme; if (!egri) break;
  }
  return son;
}
