// Zarin arkasinda duran, golgelendiriciyle cizilen perde. Koordinat birimi zar yaricapi, zar ortada durur. uT: acilmadan beri gecen saniye, uCik: kaybolus
import * as T from 'three';
import { gurultu } from './gurultu.js';
const duz = new T.PlaneGeometry(1, 1);
export const ORTULU = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true };
export const perde = (b, on, govde, ek = {}) => () => {
  const m = new T.Mesh(duz, new T.ShaderMaterial({ ...ORTULU, uniforms: { uGur: { value: gurultu() }, uT: { value: -1 }, uCik: { value: 0 }, uKart: { value: new T.Vector3(0, 0, -99) }, ...Object.fromEntries(Object.entries(ek).map(([k, v]) => [k, { value: v() }])) },
    vertexShader: `varying vec2 vP; void main(){ vP = (uv - .5) * ${2 * b}.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `varying vec2 vP; uniform highp sampler3D uGur; uniform float uT, uCik; uniform vec3 uKart; ${on}
float kart(){ return 1. - smoothstep(uKart.z + 2., uKart.z - 7., gl_FragCoord.y) * smoothstep(uKart.x - 2., uKart.x + 5., gl_FragCoord.x) * smoothstep(uKart.y + 2., uKart.y - 5., gl_FragCoord.x); } // yapragin arkasinda kalir
float kiy(vec2 p){ return smoothstep(${b}., ${b - 1.8}, length(p)); }
void yaz(vec3 c, float a){ float k = kart() * kiy(vP) * (1. - uCik); gl_FragColor = vec4(pow(max(c, 0.), vec3(.4545)) * k, clamp(a, 0., 1.) * k); }
${govde}` })); m.renderOrder = -1; m.boy = 2 * b; return m;
};
