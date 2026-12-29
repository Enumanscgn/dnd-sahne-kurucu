import test from 'node:test'; import A from 'node:assert/strict';
import { at, coz, TARIF, duzelt, pb, mod, yenidenAt, yaziya, gecerli, rasgele, kritikMi, kisa, bonus, buyuDC, bosYer } from '../src/zar/kural.js';
const sira = (...a) => () => a.shift();
const K = duzelt({ ad: 'Deneme', sv: 1, stat: { STR: 16, DEX: 14, WIS: 8 }, kur: ['STR'], bec: { Athletics: 1, Stealth: 2, Perception: .5 }, buyu: 'WIS',
  sal: [{ ad: 'Kılıç', stat: 'STR', zar: '1d8', tur: 'Slashing' }, { ad: 'Balta', stat: 'STR', zar: '2d6', min: 3, krit: 19 }] });
const metin = r => yaziya(r).map(x => x[1] ? `[${x[0]}]` : x[0]).join('') + ' = ' + r.toplam;
test('PB ve mod', () => { A.deepEqual([1, 4, 5, 9, 13, 17, 20].map(pb), [2, 2, 3, 4, 5, 6, 6]); A.deepEqual([1, 8, 9, 10, 11, 20].map(mod), [-5, -1, -1, 0, 0, 5]); });
test('saldırı 14 + 5 = 19', () => { const r = at(TARIF.saldiri(K, K.sal[0]), K, {}, sira(14)); A.equal(metin(r), '14 + 5 = 19'); A.equal(r.son, ''); A.ok(gecerli(JSON.parse(JSON.stringify(r)))); });
test('avantaj büyüğü, dezavantaj küçüğü alır', () => { const t = TARIF.saldiri(K, K.sal[0]);
  for (const [a, b] of [[3, 17], [17, 3], [9, 9]]) { A.equal(at(t, K, { yon: 1 }, sira(a, b)).toplam, Math.max(a, b) + 5); A.equal(at(t, K, { yon: -1 }, sira(a, b)).toplam, Math.min(a, b) + 5); } });
test('kritik: zar iki kat, sabit aynı', () => { const r = at(TARIF.hasar(K, K.sal[0]), K, { krit: true }, sira(5, 6)); A.equal(r.toplam, 14); A.equal(r.zar.length, 2); });
test('kritik aralığı ve doğal 1', () => { A.ok(kritikMi(at(TARIF.saldiri(K, K.sal[1]), K, {}, sira(19)))); A.ok(!kritikMi(at(TARIF.saldiri(K, K.sal[0]), K, {}, sira(19)))); A.equal(at(TARIF.saldiri(K, K.sal[0]), K, {}, sira(1)).son, 'Iska'); });
test('en az 3', () => A.equal(at(TARIF.hasar(K, K.sal[1]), K, {}, sira(1, 5)).toplam, 3 + 5 + 3));
test('beceri, kurtarma, büyü', () => { A.equal(bonus(TARIF.beceri(K, 'Athletics')), 5); A.equal(bonus(TARIF.beceri(K, 'Stealth')), 6); A.equal(bonus(TARIF.beceri(K, 'Perception')), 0); A.equal(bonus(TARIF.beceri(K, 'Arcana')), 0);
  A.equal(bonus(TARIF.kurtarma(K, 'STR')), 5); A.equal(bonus(TARIF.kurtarma(K, 'DEX')), 2); A.equal(bonus(TARIF.buyu(K)), 1); A.equal(buyuDC(K), 9); A.equal(kisa(TARIF.hasar(K, K.sal[0])), '1d8+3'); });
test('ek zar yalnız d20 atışına', () => { A.equal(at(TARIF.stat(K, 'DEX'), K, { ek: '+1d4' }, sira(10, 3)).toplam, 15); A.equal(at(TARIF.stat(K, 'DEX'), K, { ek: '-1d4-2' }, sira(10, 3)).toplam, 7); A.equal(at(TARIF.hasar(K, K.sal[0]), K, { ek: '1d4' }, sira(4)).toplam, 7); });
test('ölüm zarı', () => A.deepEqual([20, 10, 9, 1].map(n => at(TARIF.olum(K), K, {}, sira(n)).son), ['Ayağa kalktı, 1 can', 'Başarı', 'Kalma', '2 kalma']));
test('buçukluk şansı', () => A.equal(at(TARIF.stat(K, 'CON'), { ...K, sans: true }, {}, sira(1, 12)).toplam, 12));
test('ilham', () => { const t = TARIF.stat(K, 'DEX'); let r = yenidenAt(at(t, K, {}, sira(4)), sira(18)); A.equal(r.toplam, 20); r = yenidenAt(at(t, K, { yon: 1 }, sira(12, 5)), sira(16)); A.equal(r.toplam, 18);
  r = yenidenAt(at(t, K, { yon: -1 }, sira(12, 5)), sira(16)); A.equal(r.toplam, 14); A.equal(yenidenAt(at(TARIF.hasar(K, K.sal[0]), K)), null); });
test('ifade hataları', () => { for (const x of ['', '1d7', '99d6', 'abc', '1d6++2', '0d6', '1d6*2']) A.throws(() => coz(x, K)); A.equal(coz('d20 + str - 1', K).length, 3); });
test('bozuk veri', () => { A.equal(duzelt(null), null); A.equal(duzelt({ id: '<b>', sal: 5, renk: 'red' }).sal.length, 0); A.ok(!gecerli({})); A.ok(!gecerli({ ...at(TARIF.olum(K), K), zar: [{ d: 20, s: 99 }] })); });
test('zar adil', () => { const c = Array(21).fill(0); for (let i = 0; i < 2e5; i++) c[rasgele(20)]++; A.equal(c[0], 0); const x2 = c.slice(1).reduce((a, n) => a + (n - 1e4) ** 2 / 1e4, 0); A.ok(x2 < 50, 'ki kare ' + x2); });

test('zar, karakter kagidinin ortmedigi yere duser', () => {
  const W = 1440, H = 706, g = 340, y = 330;
  A.deepEqual(bosYer([], W, H, g, y), [0, 0, W, H]);
  A.deepEqual(bosYer([[16, 60, 370, 505]], W, H, g, y), [0, 0, W, H], 'orta bossa zar ortada kalir');
  A.deepEqual(bosYer([[624, 115, 600, 450]], W, H, g, y), [0, 0, 624, H], 'kagit sagdaysa sola');
  A.deepEqual(bosYer([[4, 60, 860, 616]], W, H, g, y), [864, 0, W, H], 'kagit soldaysa saga');
  A.deepEqual(bosYer([[4, 60, 600, 600], [700, 60, 390, 600]], W, H, g, y), [1090, 0, W, H], 'iki kagit');
  A.deepEqual(bosYer([[4, 340, 1430, 360]], W, H, g, y), [0, 0, W, 340], 'altta genis kagit');
  A.equal(bosYer([[200, 60, 1000, 616]], W, H, g, y), null, 'yer yoksa kagit solar');
});

test('zar rengi: karaktersiz atış ve eski mor kızıla döner, seçilen renk kalır', () => {
  const r = k => at(TARIF.serbest(k, '1d20'), k).renk, k = x => duzelt({ id: 'a', ad: 'Deneme', renk: x });
  A.equal(r(null), '#8e1b16'); A.equal(k('#7C5CFF').renk, '#8e1b16'); A.equal(k(undefined).renk, '#8e1b16'); A.equal(r(k('#2255aa')), '#2255aa');
});
