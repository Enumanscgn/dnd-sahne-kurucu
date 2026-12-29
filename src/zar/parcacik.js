// Kivilcim, toz ve toren isigi. Tek cizim cagrisi; k=0 isik gibi eklenir, k=1 toz gibi orter.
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
      for (let i = 0; i < N; i++) { const q = L[i]; if (!q) { boy[i] = 0; continue; } var_ = true; q.t += dt; if (q.t >= q.o) { L[i] = null; boy[i] = 0; continue; }
        const s = Math.pow(q.s, dt * 60); q.vx *= s; q.vy = q.vy * s - q.g * dt; q.vz *= s; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.zem && q.y < .03) { q.y = .03; q.vy *= -.35; }
        const o = q.t / q.o, a = q.a * Math.min(1, o * 12) * (1 - o * o); poz.set([q.x, q.y, q.z], i * 3); renk.set([q.r, q.gr, q.bl, q.toz ? -a : a], i * 4); boy[i] = q.b + q.by * o; }
      for (const k of ['position', 'aRenk', 'aBoy']) g.attributes[k].needsUpdate = true; return var_; } };
}
