// Kor, toz ve damla. Tek cizim cagrisi: isik gibi eklenen (a > 0) ve ortup karartan (toz: true) tanecikler. cizgiler: ucarken uzayan kivilcim
import * as T from 'three';
const N = 900;
export function parcaciklar(sahne) {
  const poz = new Float32Array(N * 3), renk = new Float32Array(N * 4), boy = new Float32Array(N), L = Array.from({ length: N }, () => null), g = new T.BufferGeometry(); let bas = 0;
  g.setAttribute('position', new T.BufferAttribute(poz, 3)); g.setAttribute('aRenk', new T.BufferAttribute(renk, 4)); g.setAttribute('aBoy', new T.BufferAttribute(boy, 1)); g.boundingSphere = new T.Sphere(new T.Vector3(), 1e4);
  const m = new T.ShaderMaterial({ uniforms: { uOlcek: { value: 1 } }, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true,
    vertexShader: 'attribute vec4 aRenk; attribute float aBoy; uniform float uOlcek; varying vec4 vR; void main(){ vR = aRenk; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = abs(aBoy) * uOlcek / -p.z; }',
    fragmentShader: 'varying vec4 vR; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = vR.a < 0. ? pow(max(0., 1. - d), 1.4) * -vR.a : (pow(max(0., 1. - d), 3.) + smoothstep(.35, 0., d)) * vR.a; if (a < .003) discard; gl_FragColor = vec4(vR.rgb * a, vR.a < 0. ? a : 0.); }' });
  const p = new T.Points(g, m); p.renderOrder = 5; sahne.add(p); const c = new T.Color();
  return {
    m, ekle(o) { c.set(o.renk); L[bas] = { x: o.x, y: o.y, z: o.z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, g: o.g || 0, s: o.s || .96, b: o.b, by: o.by || 0, a: o.a ?? 1, t: 0, o: o.o, r: c.r, gr: c.g, bl: c.b, toz: !!o.toz, zem: !!o.zem }; bas = (bas + 1) % N; },
    adim(dt) { let var_ = false;
      for (let i = 0; i < N; i++) { const q = L[i]; if (!q) { boy[i] = renk[i * 4 + 3] = 0; continue; } var_ = true; q.t += dt; if (q.t >= q.o) { L[i] = null; boy[i] = renk[i * 4 + 3] = 0; continue; }
        const s = Math.pow(q.s, dt * 60); q.vx *= s; q.vy = q.vy * s - q.g * dt; q.vz *= s; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.zem && q.y < .03) { q.y = .03; q.vy *= -.35; }
        const o = q.t / q.o, a = q.a * Math.min(1, o * 12) * (1 - o * o); poz.set([q.x, q.y, q.z], i * 3); renk.set([q.r, q.gr, q.bl, q.toz ? -a : a], i * 4); boy[i] = q.b + q.by * o; }
      for (const k of ['position', 'aRenk', 'aBoy']) g.attributes[k].needsUpdate = true; return var_; } };
}

export function cizgiler(sahne, kam) {
  const N = 420, poz = new Float32Array(N * 12), renk = new Float32Array(N * 12), L = Array(N).fill(null), g = new T.BufferGeometry(), ix = []; let bas = 0; for (let i = 0; i < N; i++) ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3);
  g.setIndex(ix); g.setAttribute('position', new T.BufferAttribute(poz, 3)); g.setAttribute('color', new T.BufferAttribute(renk, 3)); g.boundingSphere = new T.Sphere(new T.Vector3(), 1e4);
  const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, toneMapped: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor })); m.renderOrder = 6; m.frustumCulled = false; sahne.add(m);
  const c = new T.Color(), v = new T.Vector3(), e = new T.Vector3(), p = new T.Vector3();
  return { ekle(o) { c.set(o.renk); L[bas] = { p: new T.Vector3(o.x, o.y, o.z), v: new T.Vector3(o.vx, o.vy, o.vz), g: o.g || new T.Vector3(), s: o.s ?? .985, t: 0, o: o.o, k: o.k || .03, u: o.u || .035, r: c.r, gr: c.g, b: c.b, ak: o.ak ?? .6 }; bas = (bas + 1) % N; },
    adim(dt) { let var_ = false; for (let i = 0; i < N; i++) { const q = L[i], j = i * 12; if (!q || (q.t += dt) >= q.o) { L[i] = null; if (poz[j] !== 1e4) poz.fill(1e4, j, j + 12); continue; } var_ = true;
        q.v.multiplyScalar(Math.pow(q.s, dt * 60)).addScaledVector(q.g, dt); q.p.addScaledVector(q.v, dt); const o = q.t / q.o, a = (1 - o * o), b = q.k * (1 - o * .6); v.copy(q.v).multiplyScalar(-q.u); e.copy(kam.position).sub(q.p).cross(q.v).normalize().multiplyScalar(b);
        p.copy(q.p).add(e).toArray(poz, j); p.copy(q.p).sub(e).toArray(poz, j + 3); p.copy(q.p).add(v).addScaledVector(e, .15).toArray(poz, j + 6); p.copy(q.p).add(v).addScaledVector(e, -.15).toArray(poz, j + 9);
        const ak = Math.max(0, q.ak * (1 - o * 2.4)); for (let k = 0; k < 4; k++) { const s = k < 2 ? a : a * .25; renk[j + k * 3] = (q.r + (1 - q.r) * ak) * s; renk[j + k * 3 + 1] = (q.gr + (1 - q.gr) * ak * .9) * s; renk[j + k * 3 + 2] = (q.b + (1 - q.b) * ak * .8) * s; } }
      g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; return var_; } };
}
