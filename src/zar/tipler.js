// Uc zar tipinin kendi davranisi. carp: yere vurus, iz: yuvarlanirken, indi: yapraga konus, dolu: 20 oncesi dolus, yirmi / bir: ozel anlar, cik3: kaybolurken
// cik, sarj, dus: havalanma, 20'de bekleme ve inis suresi (ms)
import * as T from 'three';
import { alev, BOY, parcala, leke, gunes } from './olay.js';
import { ince } from './govde.js';
const R = Math.random, ara = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a))), v = new T.Vector3(), q = new T.Quaternion();
const tozKaldir = (S, c, b, n, renk, a = .15) => { for (let i = 0; i < n; i++) { const y = R() * 6.28, h = .7 + R() * 1.9; S.toz.ekle({ x: c.x + Math.cos(y) * b * .5, y: .1, z: c.z + Math.sin(y) * b * .5, vx: Math.cos(y) * h, vy: .3, vz: Math.sin(y) * h, s: .91, b: .45 * b, by: 1.3 * b, o: .5 + R() * .4, a, toz: true, renk }); } };
// zarin yapraga degdigi yerden iki yana toz
const konTozu = (S, z, p, renk, a = .2, n = 9) => { for (let i = 0; i < n; i++) { const y = i % 2 ? 1 : -1; S.yon(y * (.5 + R() * 2.6), -.1 + R() * .7, .4, v); const o = S.yon(y * R() * z.olcek * .8, -z.olcek * .82, z.olcek * .5); S.toz.ekle({ x: p.x + o.x, y: p.y + o.y, z: p.z + o.z, vx: v.x, vy: v.y, vz: v.z, s: .9, b: z.olcek * .5, by: z.olcek * 1.2, o: .45 + R() * .35, a, toz: true, renk }); } };
const sac = (S, p, n, f) => { for (let i = 0; i < n; i++) f(R() * 6.28, i); };
const kopya = z => '#' + z.g.userData.U.uKor.value.getHexString();
// kivilcim rengi: kirmizida turuncuya calan kor, obur renklerde oyuncunun rengi
const korR = z => { const h = {}, c = z.g.userData.U.uKor.value.clone(); c.getHSL(h); return '#' + c.setHSL(h.h < .1 || h.h > .92 ? .014 : h.h, .95, .5).getHexString(); };

export const TIP = {
  // 1. Duman Tasi: agir, koyu, icinden isik gecen tas
  1: { cik: 430, sarj: 360, dus: 170,
    carp(S, a, c, z, k) { const n = Math.min(9, Math.round(c.g * .7)) * k; tozKaldir(S, c, z.boy, n, '#8d8478'); if (c.g > 11) S.sars = Math.max(S.sars, 1.6); },
    iz(S, a, z, p, i) { if (R() < .55) S.toz.ekle({ x: p.x, y: p.y, z: p.z, vx: (R() - .5) * .5, vy: .2, vz: (R() - .5) * .5, b: z.boy * .7, by: z.boy * 1.1, o: .35 + R() * .3, a: .13, toz: true, renk: '#' + z.g.userData.U.uKoyu.value.clone().lerp(z.g.userData.U.uRenk.value, .4).getHexString() }); },
    indi(S, a, z, p, bas) { konTozu(S, z, p, '#a3937a'); S.sars = Math.max(S.sars, bas ? 3 : 1); },
    dolu(S, a, z, sj, U) { U.uIsik.value = sj * sj * .8; if (!a.alev && sj > 0) { a.alev = alev(kopya(z)); S.ekle(a.alev); a.cop.push(a.alev); } if (!a.alev) return; a.alev.material.uniforms.uT.value = -.42 * (1 - sj) - .001; S.koy(a.alev, z.g.position, z.olcek * 1.3, z.g.scale.x * 2 * BOY); if (sj > 0 && R() < .8) { const y = R() * 6.28, u = 2.2 + R() * 1.6; S.yon(Math.cos(y) * u, Math.sin(y) * u, 0, v); const g = z.g.position; S.toz.ekle({ x: g.x + v.x, y: g.y + v.y, z: g.z + v.z, vx: -v.x * 2.6, vy: -v.y * 2.6, vz: -v.z * 2.6, s: 1, b: .07 + R() * .08, o: .34, a: .9, renk: kopya(z) }); } },
    yirmi(S, a, z, o) { const U = z.g.userData.U, r = kopya(z), p = o.p; S.parla(p, r, 120); S.sars = 9;
      sac(S, p, 150, y => { const h = 2.5 + R() * 8; S.yon(Math.cos(y) * h, Math.sin(y) * h + 1.6, R() * 2, v); S.toz.ekle({ x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, s: .925, b: .05 + R() * .13, o: .7 + R() * 1.5, a: .95, renk: r }); });
      sac(S, p, 34, y => { const h = 9 + R() * 9; S.kiv.ekle({ x: p.x, y: p.y, z: p.z, vx: S.yon(Math.cos(y) * h, Math.sin(y) * h, .5, v).x, vy: v.y, vz: v.z, s: .93, o: .3 + R() * .35, k: .03, u: .07, renk: r }); });
      o.f = (t, dt, m, b, cik) => { S.koy(a.alev, m, b * 1.3, b * 2 * BOY); a.alev.material.uniforms.uT.value = t; U.uIsik.value = (.42 + 1.3 * Math.exp(-t * 2.6) + Math.sin(t * 5) * .05) * (1 - cik); z.g.userData.yazilar.forEach(y => { if (y.userData.on) y.emissiveIntensity = .5 + 1.1 * Math.exp(-t * 1.8); });
        if (t < 1.7 && R() < .75) { const x = (R() - .5) * 2.6 * b; S.yon(x, -.3 * b + R() * b, -.4, v); const g = { x: m.x + v.x, y: m.y + v.y, z: m.z + v.z }; S.yon((R() - .5) * .8, 1.6 + R() * 2.4, 0, v); S.toz.ekle({ ...g, vx: v.x, vy: v.y, vz: v.z, s: .985, b: .04 + R() * .07, o: .7 + R() * .8, a: .85, renk: r }); } }; },
    bir(S, a, z, o) { const U = z.g.userData.U; let k = 0, P;
      o.f = (t, dt, m, b, cik) => {
        if (!P) { // uc vurusta catlar, isigi soner
          const L = [.16, .38, .6]; while (k < 3 && t > L[k]) { k++; S.sars = 2 + k * 1.3; for (let i = 0; i < 8; i++) { S.yon((R() - .5) * 2, R() * 1.4, 1, v); S.toz.ekle({ x: m.x + v.x * b * .5, y: m.y + v.y * b * .5, z: m.z + v.z * b, vx: v.x, vy: v.y - .5, vz: v.z, g: 5, b: .05 + R() * .07, o: .5, a: .9, toz: true, renk: '#6d655d' }); } }
          U.uCat.value += ([0, .34, .62, 1][k] - U.uCat.value) * Math.min(1, dt * 22); U.uKul.value = ara(.1, .72, t); const tt = Math.exp(-(t - (L[k - 1] ?? 9)) * 14) * (k ? .06 : 0); z.g.rotateZ(Math.sin(t * 90) * tt);
          if (t < .86) return; const n = z.g.userData.f.yuz.findIndex((_, i) => z.g.userData.ad[i] === 1); P = parcala(z.g, n); P.n = n; P.ana.position.copy(m); P.ana.quaternion.copy(z.g.quaternion); P.ana.scale.setScalar(b); P.ana.birak = P.birak; S.ekle(P.ana); a.cop.push(P.ana); z.g.visible = false; S.sars = 7; a.k.classList.add('kirik'); o.y = m.clone(); o.b = b; o.q = z.g.quaternion.clone().invert();
          for (const x of P.L) { v.copy(x.n).applyQuaternion(z.g.quaternion); const yn = v.dot(S.sag), yk = v.dot(S.ust), on = v.dot(S.arka); x.d = S.yon(yn * (2.4 + x.R * 3), yk * 2.4 + 1.4 + x.R * 2.4, on * 1.6).clone(); }
          for (let i = 0; i < 60; i++) { const y = R() * 6.28, h = .6 + R() * 3; S.yon(Math.cos(y) * h, Math.sin(y) * h, R(), v); S.toz.ekle({ x: m.x + v.x * .2, y: m.y + v.y * .2, z: m.z + v.z * .2, vx: v.x, vy: v.y, vz: v.z, s: .93, b: .5 * b, by: 1.6 * b, o: .7 + R() * .9, a: .2, toz: true, renk: i % 3 ? '#4d4844' : '#87807a' }); }
          for (let i = 0; i < 70; i++) { const y = R() * 6.28, h = 1 + R() * 5; S.yon(Math.cos(y) * h, Math.sin(y) * h + 1.5, R() * 2, v); S.toz.ekle({ x: m.x, y: m.y, z: m.z, vx: v.x, vy: v.y, vz: v.z, s: .97, b: .03 + R() * .08, o: .5 + R() * .7, a: .95, toz: true, renk: R() < .5 ? '#3b3632' : '#756c64' }); }
          o.t1 = t; z.golge = .55; return; }
        const s = t - o.t1; P.m.opacity = 1; P.ana.position.copy(o.y);
        for (const x of P.L) { if (x.yuz === P.n) { // 1 yazan parca yapragin ustune yatar
            const w = 1 - Math.exp(-s * 7), y = ara(0, .16, s); v.set(0, 0, 0).addScaledVector(S.ust, -b * .5 * w * y).addScaledVector(S.arka, .1).applyQuaternion(o.q).divideScalar(o.b); x.x.position.copy(x.mer).add(v); x.x.quaternion.setFromAxisAngle(v.set(0, 0, 1).copy(S.arka).applyQuaternion(o.q), -.3 * w); x.x.scale.setScalar(1 - cik); continue; }
          x.d.addScaledVector(S.ust, -15 * dt); v.copy(x.d).applyQuaternion(o.q).multiplyScalar(dt / o.b); x.x.position.add(v); x.x.quaternion.multiply(q.setFromAxisAngle(x.don, x.h * dt)); x.x.scale.setScalar(Math.max(.001, 1 - ara(.55, 1.05, s))); } }; },
    cik3(S, a, z, p, b) { if (R() < .6) { S.yon((R() - .5) * b * 1.4, (R() - .5) * b * 1.4, 0, v); S.toz.ekle({ x: p.x + v.x, y: p.y + v.y, z: p.z + v.z, vx: S.ust.x * .8, vy: S.ust.y * .8, vz: S.ust.z * .8, b: b * .5, by: b, o: .5 + R() * .4, a: .16, toz: true, renk: '#' + z.g.userData.U.uKoyu.value.clone().lerp(z.g.userData.U.uRenk.value, .5).getHexString() }); } } },

  // 2. Oyma Kemik: hafif, sektigi yerde murekkep birakir
  2: { cik: 460, sarj: 200, dus: 180,
    murekkep: z => new T.Color('#0e0a0a').lerp(z.g.userData.U.uKor.value, .006),
    carp(S, a, c, z, k) { tozKaldir(S, c, z.boy, 3 * k, '#a39a8b', .1); if (k < 1 && R() > .3) return; const m = leke(this.murekkep(z)), t0 = performance.now(), b = z.boy * (1.5 + Math.min(1.4, c.g * .09)); m.position.x = c.x; m.position.z = c.z; m.position.y += a.cop.length * .0006; S.ekle(m); a.cop.push(m); a.her.push(t => { const o = (t - t0) / 1000; m.scale.setScalar(b * (.55 + .45 * (1 - Math.exp(-o * 26)))); m.material.opacity = .82 * (1 - ara(1.7, 2.7, o)) * (1 - ara(a.git + 150, a.git + 560, t - a.bas)); });
      for (let i = 0; i < 6 * k; i++) { const y = R() * 6.28, h = 1.5 + R() * 3; S.toz.ekle({ x: c.x, y: .15, z: c.z, vx: Math.cos(y) * h, vy: 2 + R() * 3, vz: Math.sin(y) * h, g: 16, zem: true, s: .98, b: .05 + R() * .06, o: .35 + R() * .25, a: 1, toz: true, renk: this.murekkep(z) }); } },
    iz() {},
    indi(S, a, z, p, bas) { konTozu(S, z, p, '#a3937a', .14, 6); S.sars = Math.max(S.sars, bas ? 2 : .8); },
    dolu(S, a, z, sj, U) { U.uIsik.value = sj * .35; },
    yirmi(S, a, z, o) { const U = z.g.userData.U, p = o.p, r = kopya(z), koyu = z.g.userData.U.uKor.value.clone().multiplyScalar(.5); a.yer.insertAdjacentHTML('beforeend', gunes()); const s = a.yer.lastChild; s.style.setProperty('--b', `${z.px * 3.3}px`); s.style.setProperty('--x', `${z.ofs[0]}px`); a.k.classList.add('gunesli'); S.sars = 6;
      sac(S, p, 90, y => { const h = 3 + R() * 8; S.yon(Math.cos(y) * h, Math.sin(y) * h + 1.5, R() * 3, v); const d = S.yon(0, -11, 0); S.toz.ekle({ x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, s: .955, b: .06 + R() * R() * .2, o: .5 + R() * .7, a: 1, toz: true, renk: R() < .75 ? koyu : '#d8cbb2' }); });
      o.f = (t, dt, m, b, cik) => { U.uIsik.value = .35 + .5 * Math.exp(-t * 3); }; },
    bir(S, a, z, o) { const U = z.g.userData.U; let k = 0;
      o.f = (t, dt, m, b, cik) => { U.uMur.value = ara(.12, .95, t) ** 1.25; U.uAsagi.value.copy(S.ust).applyQuaternion(q.copy(z.g.quaternion).invert()); if (t > .75 && !k) { k = 1; z.g.children[0].geometry = ince(20); a.k.classList.add('lekeli'); }
        z.g.userData.yazilar.forEach(y => { y.opacity = 1 - ara(y.userData.on ? .85 : .3, y.userData.on ? 1.05 : .75, t); }); const e = ara(.8, 2.1, t); U.uErime.value = e * (2 - e); z.golge = 1 - ara(.8, 1.5, t); if (e > 0) { z.g.scale.multiplyScalar(1 - ara(1.7, 2.7, t) ** 2); z.g.position.addScaledVector(S.ust, -b * .28 * e); if (t > 2.7) z.g.visible = false; }
        if (t > .8 && t < 2.2 && R() < .5) { S.yon((R() - .5) * 1.7 * b, -.75 * b, b * .8, v); const d = { x: m.x + v.x, y: m.y + v.y, z: m.z + v.z }; S.yon(0, -2.6 - R() * 2.6, 0, v); S.toz.ekle({ ...d, vx: v.x, vy: v.y, vz: v.z, s: 1.012, b: .07 + R() * .09, o: .3 + R() * .35, a: 1, toz: true, renk: '#0f0b0c' }); } }; } },

  // 3. Dovme Demir: agir, kivilcim cikarir, rakamlari kor
  3: { cik: 420, sarj: 420, dus: 130,
    // govde kizarinca rakam kara kalir, soguyunca yine kor olur
    rakam(z, s) { for (const y of z.g.userData.yazilar) y.emissiveIntensity = (y.userData.on ? 1.5 : .7) * (1 - Math.min(1, s * 1.1)); },
    kivilcim(S, p, n, h0, renk, yk = 1) { for (let i = 0; i < n; i++) { const y = R() * 6.28, h = h0 * (.35 + R()); S.yon(Math.cos(y) * h, Math.abs(Math.sin(y)) * h * yk + 1, R() * 3, v); S.kiv.ekle({ x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, g: S.yon(0, -17, 0).clone(), s: .975, o: .35 + R() * .65, k: .013 + R() * .014, u: .06, ak: .32, renk }); } },
    carp(S, a, c, z, k) { const n = Math.min(16, Math.round(c.g * 1.3)) * k, r = korR(z); tozKaldir(S, c, z.boy, 4 * k, '#77716a', .12); if (c.g > 7) S.sars = Math.max(S.sars, Math.min(4.5, c.g * .3) * k);
      for (let i = 0; i < n; i++) { const y = R() * 6.28, h = 3 + R() * c.g * .6; S.kiv.ekle({ x: c.x, y: .1, z: c.z, vx: Math.cos(y) * h, vy: 1.5 + R() * 4.5, vz: Math.sin(y) * h, g: new T.Vector3(0, -15, 0), s: .96, o: .18 + R() * .3, k: .015, u: .06, ak: .32, renk: r }); } z.isi = 1; },
    iz(S, a, z) { z.isi = (z.isi || 0) * .93; z.g.userData.U.uIsik.value = z.isi * .32; },
    indi(S, a, z, p, bas) { const alt = p.clone().addScaledVector(S.ust, -z.olcek * .8); konTozu(S, z, p, '#8d8072', .22, 10); if (bas) this.kivilcim(S, alt, 16, 4.5, korR(z), .7); S.sars = Math.max(S.sars, bas ? 5.5 : 1.8); z.g.userData.U.uIsik.value = 0; },
    dolu(S, a, z, sj, U, dt) { U.uIsik.value = sj * 1.15; this.rakam(z, sj); if (!a.isi) { a.isi = S.isikli(kopya(z)); S.ekle(a.isi); a.cop.push(a.isi); } S.koy(a.isi, z.g.position, z.olcek * 1.3, z.g.scale.x * 6.5); a.isi.material.opacity = sj * .7; if (R() < sj * .9) this.kivilcim(S, z.g.position, 2, 3, korR(z)); },
    yirmi(S, a, z, o) { const U = z.g.userData.U, p = o.p, r = korR(z), alt = p.clone().addScaledVector(S.ust, -z.olcek * .75); S.parla(p, r, 130); S.sars = 13; this.kivilcim(S, alt, 150, 11, r, 1.15); this.kivilcim(S, alt, 60, 5, r, 1.5); a.k.classList.add('damgali');
      const L = a.isi, vur = [.42, .8]; let k = 0; o.f = (t, dt, m, b, cik) => { // iki cekic vurusu daha
        while (k < 2 && t > vur[k]) { k++; o.v = t; S.sars = 8 - k * 2; S.parla(m, r, 80); this.kivilcim(S, m.clone().addScaledVector(S.ust, b * .5), 60 - k * 12, 9, r); }
        const s = o.v ? t - o.v : 9; z.g.position.addScaledVector(S.ust, -Math.exp(-s * 16) * .16 * b); z.g.scale.multiplyScalar(1 - Math.exp(-s * 16) * .07); U.uIsik.value = (.22 + .95 * Math.exp(-Math.max(0, t - .8) * 1.05) + .35 * Math.exp(-s * 6)) * (1 - cik); if (L) { S.koy(L, m, b * 1.3, b * (6 + 5 * Math.exp(-Math.min(t, s) * 7))); L.material.opacity = Math.min(1, U.uIsik.value * .45); } this.rakam(z, ara(.35, .8, U.uIsik.value));
        if (t > .9 && t < 2.6 && R() < .3) this.kivilcim(S, m, 1, 3, r); }; },
    bir(S, a, z, o) { const U = z.g.userData.U; let k = 0; const tane = (m, b, n, y0) => { for (let i = 0; i < n; i++) { S.yon((R() - .5) * 1.7 * b, y0 * b + (R() - .5) * .35 * b, b * .5, v); const d = { x: m.x + v.x, y: m.y + v.y, z: m.z + v.z }; S.yon((R() - .5) * .9, -1 - R() * 2.4, R() * .5, v); S.toz.ekle({ ...d, vx: v.x, vy: v.y, vz: v.z, s: 1.02, b: .03 + R() * .08, o: .4 + R() * .6, a: 1, toz: true, renk: ['#5a2612', '#7a3a1c', '#2e1a12', '#8a4a28'][R() * 4 | 0] }); } };
      o.f = (t, dt, m, b, cik) => { U.uIsik.value = 0; U.uKul.value = ara(.1, .95, t); U.uAsagi.value.copy(S.ust).multiplyScalar(-1).applyQuaternion(q.copy(z.g.quaternion).invert()); z.g.userData.yazilar.forEach(y => { y.emissiveIntensity = (y.userData.on ? 1.5 : .7) * (1 - ara(.05, .6, t)) * (.7 + .3 * Math.sin(t * 60)); });
        if (t < 1) { if (R() < .5) tane(m, b, 1, -.4); return; } if (!k) { k = 1; S.sars = 4; a.k.classList.add('pasli'); } const e = ara(1, 2.15, t); U.uErime.value = 1; U.uEri.value = -.35 + e * 1.65; z.golge = 1 - e; if (e < .92) tane(m, b, 5, .75 - e * 1.7); z.g.userData.yazilar.forEach(y => { y.opacity = 1 - ara(y.userData.on ? .34 : .1, y.userData.on ? .55 : .4, e); }); if (e >= 1) z.g.visible = false; }; },
    cik3(S, a, z, p, b) { if (R() < .25) this.kivilcim(S, p, 1, 2, korR(z)); } },
};
