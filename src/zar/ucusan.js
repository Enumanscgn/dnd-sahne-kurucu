// Ucusan yaprak, gul yapragi ve yarasalar: tek cizim cagrisi, her biri kendi ekseninde doner. tur: 0 yaprak, 1 gul yapragi, 2 yarasa, 3 kul
import * as T from 'three';
import { ORTULU } from './perde.js';
const N = 150;
export function ucusanlar(sahne) {
  const d = new T.PlaneGeometry(1, 1, 6, 6), g = new T.InstancedBufferGeometry(); g.index = d.index; g.attributes.position = d.attributes.position; g.attributes.uv = d.attributes.uv; g.instanceCount = 0;
  const poz = new Float32Array(N * 4), don = new Float32Array(N * 4), renk = new Float32Array(N * 4), bil = new Float32Array(N * 2), A = { aPoz: [poz, 4], aDon: [don, 4], aRenk: [renk, 4], aBil: [bil, 2] }; for (const [k, [v, n]] of Object.entries(A)) g.setAttribute(k, new T.InstancedBufferAttribute(v, n));
  const m = new T.Mesh(g, new T.ShaderMaterial({ ...ORTULU, side: T.DoubleSide,
    vertexShader: `attribute vec4 aPoz, aDon, aRenk; attribute vec2 aBil; varying vec2 vU; varying vec4 vR; varying float vTur, vIsik;
      vec3 don(vec3 v, vec4 q){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
      void main(){ vU = position.xy * 2.; vR = aRenk; vTur = aBil.x; vec3 p = position, n = vec3(0., 0., 1.);
        if (aBil.x > 1.5 && aBil.x < 2.5) { float k = sin(aBil.y) * .95; p = vec3(p.x * cos(k), p.y - abs(p.x) * .12 * k, abs(p.x) * sin(k)); n = normalize(vec3(-sign(p.x) * sin(k), 0., cos(k))); }
        else { float b = aBil.x > .5 ? 1.1 : .7; p.z = (p.x * p.x - .06) * b + p.y * p.y * b * .5; n = normalize(vec3(-2. * p.x * b, -p.y * b, 1.)); }
        p = don(p * aPoz.w, aDon); n = don(n, aDon); vIsik = abs(dot(n, normalize(vec3(-.3, .85, .45)))); gl_Position = projectionMatrix * modelViewMatrix * vec4(p + aPoz.xyz, 1.); }`,
    fragmentShader: `varying vec2 vU; varying vec4 vR; varying float vTur, vIsik;
      void main(){ vec2 p = vU; float d, s = .3 + .85 * vIsik; vec3 c = vR.rgb;
        if (vTur < .5) { float y = p.y * .5 + .5, w = .56 * pow(max(0., sin(3.1416 * pow(clamp(y, 0., 1.), .72))), .85) * (1. + .05 * abs(fract(y * 9.) - .5)); d = abs(p.x) - w; float or = smoothstep(.05, .015, abs(p.x)), dm = smoothstep(.12, .02, abs(fract((y - abs(p.x) * .55) * 6.) - .5)) * .35; c = mix(c, c * 1.9 + .03, max(or, dm)); c *= p.x > 0. ? 1. : .78; }
        else if (vTur < 1.5) { vec2 q = vec2(p.x, p.y + .1); float a = atan(q.x, q.y), r = .8 * (1. - .16 * exp(-a * a * 9.)) * (1. - .28 * smoothstep(1.6, 3.14, abs(a))); d = length(q) - r; c = mix(c * .55, c * 1.25, smoothstep(-.8, .7, p.y)); c += vec3(.12, .06, .07) * smoothstep(-.16, -.02, d); }
        else if (vTur < 2.5) { float x = abs(p.x), ust = .30 + .26 * sin(min(x, .55) * 2.86) - max(0., x - .5) * .62, alt = -.04 - .1 * x + .26 * abs(sin(x * 9.4 - .3)) * step(.12, x) - .34 * smoothstep(.16, .0, x); d = max(p.y - ust * .9, alt - p.y); d = max(d, x - .98); float kf = length((p - vec2(0., .3)) * vec2(1.25, 1.)) - .15, ku = max(abs(x - .085) - .05 * (1. - (p.y - .38) / .2), max(.36 - p.y, p.y - .58)); d = min(d, min(kf, ku)); s = .55 + .6 * vIsik; c += vec3(.1, .01, .015) * smoothstep(-.06, 0., d); }
        else { d = max(abs(p.x) * .9 + abs(p.y) * .5, abs(p.y) * .9) - .6 + .12 * sin(p.x * 9. + p.y * 5.); }
        float e = fwidth(d) + .001, a = smoothstep(e, -e, d) * vR.a; if (a < .01) discard; gl_FragColor = vec4(pow(max(c * s, 0.), vec3(.4545)) * a, a); }` })); m.frustumCulled = false; m.renderOrder = 4; sahne.add(m);
  let L = []; const c = new T.Color(), q = new T.Quaternion();
  return { m,
    // salin: yalpalama, g: cekim (yon), ruz: ruzgar, h: donme hizi, by: buyume, kan: yarasa kanat hizi, bak: yarasanin donecegi taban yonu
    ekle(o) { if (L.length >= N) L.shift(); c.set(o.renk); const R = Math.random; L.push({ p: new T.Vector3(o.x, o.y, o.z), v: new T.Vector3(o.vx || 0, o.vy || 0, o.vz || 0), g: o.g, s: o.s ?? .95, b: o.b, by: o.by || 0, t: 0, o: o.o, gec: o.gec || 0, tur: o.tur || 0, a: o.a ?? 1, r: c.r, gr: c.g, bl: c.b, f: R() * 6.28, kan: o.kan || 0, salin: o.salin || 0, q: o.q ? o.q.clone() : new T.Quaternion().setFromEuler(new T.Euler(R() * 6.28, R() * 6.28, R() * 6.28)), e: new T.Vector3(R() - .5, R() - .5, R() - .5).normalize(), h: o.h ?? 2 + R() * 4 }); },
    adim(dt) { let n = 0; L = L.filter(o => { if (o.gec > 0) { o.gec -= dt; return true; } return (o.t += dt) < o.o; });
      for (const o of L) { if (o.gec > 0) continue; const s = Math.pow(o.s, dt * 60), k = o.t / o.o; o.v.multiplyScalar(s); if (o.g) o.v.addScaledVector(o.g, dt); o.p.addScaledVector(o.v, dt); if (o.salin) o.p.x += Math.sin(o.t * 3.1 + o.f) * o.salin * dt; o.q.premultiply(q.setFromAxisAngle(o.e, o.h * dt)); o.f += o.kan * dt;
        poz.set([o.p.x, o.p.y, o.p.z, (o.b + o.by * k) * Math.min(1, k * 14 + .3)], n * 4); o.q.toArray(don, n * 4); renk.set([o.r, o.gr, o.bl, o.a * Math.min(1, k * 20) * (1 - Math.max(0, (k - .75) * 4))], n * 4); bil.set([o.tur, o.f], n * 2); n++; }
      g.instanceCount = n; m.visible = n > 0; if (n) for (const k in A) g.attributes[k].needsUpdate = true; return L.length > 0; } };
}
