// Yansimalar icin kucuk bir oda: ustte mum isigi giren pencere, yanlarda soguk ve kizil seritler
import * as T from 'three';
export function ortam(ren) {
  const s = new T.Scene(), kutu = (r, g, x, y, z, a, b, c = .1) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(r).multiplyScalar(g), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  const k = new T.SphereGeometry(30, 32, 24), R = [], alt = new T.Color('#140f0e'), orta = new T.Color('#5b534e'), tepe = new T.Color('#24262e'), c = new T.Color(); for (let i = 0; i < k.attributes.position.count; i++) { const y = k.attributes.position.getY(i) / 30; c.copy(orta).lerp(y > .15 ? tepe : alt, Math.min(1, Math.abs(y - .15) * 1.8)); R.push(c.r, c.g, c.b); }
  k.setAttribute('color', new T.Float32BufferAttribute(R, 3)); s.add(new T.Mesh(k, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  // pencere: arasinda citalar olan dort goz
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) kutu('#fff3e2', 13, -8 + a * 1.35, 12.5 + b * .5, -1 + b * 1.6, 2.3, 2.9);
  kutu('#dfe8ff', 5, 12, 9, 7, 1.4, 9); kutu('#fff', 5, 3, 15, -10, 9, .9); kutu('#a9b8dc', 2.2, 15, 2, -7, 2.4, 10); kutu('#e0714e', 3.4, -15, 0, 6, 2.4, 9); kutu('#f3dcc4', 3, 0, 2, 16, 13, 1.4); kutu('#b4bfdc', 1.3, -11, -5, -9, 3, 5);
  const p = new T.PMREMGenerator(ren), t = p.fromScene(s, .02).texture; p.dispose(); return t;
}
