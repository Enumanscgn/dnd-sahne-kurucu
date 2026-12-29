import test from 'node:test'; import A from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib'; import { writeFileSync } from 'node:fs';
import * as P from 'pdfjs-dist/legacy/build/pdf.mjs';
import { alanlar, kagittan, birlestir, eslesen, fark, hasarOku } from '../src/zar/kagit.js';
import { TARIF, bonus, kisa, at } from '../src/zar/kural.js';
// D&D Beyond kagidinin alan adlariyla (fazla bosluklar dahil) uydurma kagit
export async function kagitYap(ek = {}) {
  const f = { CharacterName: 'Kağıt Deneme', 'CLASS  LEVEL': 'Fighter 1', STR: '16', STRmod: '+3', DEX: '14', 'DEXmod ': '+2', CON: '15', CONmod: '+2', INT: '8', INTmod: '-1', WIS: '12', WISmod: '+1', CHA: '10', CHamod: '+0',
    'ST Strength': '+5', StrProf: '•', 'ST Dexterity': '+2', 'ST Constitution': '+4', ConProf: '•', 'ST Intelligence': '-1', 'ST Wisdom': '+1', 'ST Charisma': '+0', ProfBonus: '+2', Init: '+4',
    Athletics: '+5', AthleticsProf: 'P', Animal: '+3', AnimalHandlingProf: 'P', 'Stealth ': '+3', SleightofHand: '+2', Perception: '+1', Arcana: '-1',
    'Wpn Name': 'Longsword', 'Wpn1 AtkBonus': '+5', 'Wpn1 Damage': '1d8+3 Slashing', 'Wpn Name 2': 'Longbow, +1', 'Wpn2 AtkBonus ': '+5', 'Wpn2 Damage ': '1d8+3 Piercing', 'Wpn Name 3': 'Unarmed Strike', 'Wpn3 AtkBonus  ': '+5', 'Wpn3 Damage ': '4 Bludgeoning', 'Wpn Name 4': 'Sacred Flame', 'Wpn4 AtkBonus': 'DEX 13', 'Wpn4 Damage': '1d8 Radiant', ...ek };
  const d = await PDFDocument.create(), s = d.addPage([600, 800]), F = d.getForm(); let y = 780;
  for (const [ad, v] of Object.entries(f)) { const t = F.createTextField(ad); if (v && !/[^\x00-\xff]/.test(v)) t.setText(v); t.addToPage(s, { x: 10, y: y -= 9, width: 200, height: 8 }); if (/[^\x00-\xff]/.test(v)) t.acroField.setValue((await import('pdf-lib')).PDFHexString.fromText(v)); }
  return d.save({ updateFieldAppearances: false });
}
const oku = async ek => kagittan(await alanlar(await P.getDocument({ data: await kagitYap(ek), verbosity: 0 }).promise));
if (process.env.YAZ) { writeFileSync(process.env.YAZ + '/k1.pdf', await kagitYap()); writeFileSync(process.env.YAZ + '/k5.pdf', await kagitYap({ 'CLASS  LEVEL': 'Fighter 5', STR: '18', STRmod: '+4', 'ST Strength': '+7', 'ST Constitution': '+5', Athletics: '+7', Animal: '+4', 'Wpn1 AtkBonus': '+7', 'Wpn1 Damage': '1d8+4 Slashing', 'Wpn2 AtkBonus ': '+6', 'Wpn Name 3': 'Handaxe', 'Wpn3 AtkBonus  ': '+7', 'Wpn3 Damage ': '1d6+4 Slashing' })); }
test('panel sayıları kağıtla aynı', async () => {
  const k = await oku(), b = x => bonus(TARIF.beceri(k, x)), s = x => bonus(TARIF.saldiri(k, k.sal[x])), h = x => kisa(TARIF.hasar(k, k.sal[x]));
  A.equal(k.ad, 'Kağıt Deneme'); A.equal(k.sv, 1); A.deepEqual(k.kur, ['STR', 'CON']);
  A.deepEqual(['Athletics', 'Animal Handling', 'Stealth', 'Sleight of Hand', 'Arcana'].map(b), [5, 3, 3, 2, -1]);
  A.deepEqual(['STR', 'DEX', 'CON', 'INT'].map(x => bonus(TARIF.kurtarma(k, x))), [5, 2, 4, -1]); A.equal(bonus(TARIF.inisiyatif(k)), 4);
  A.deepEqual([0, 1, 2].map(s), [5, 5, 5]); A.deepEqual([0, 1, 2, 3].map(h), ['1d8+3', '1d8+3', '4', '1d8']);
  A.equal(k.sal[0].stat, 'STR'); A.equal(k.sal[1].stat, 'STR'); A.equal(k.sal[0].tur, 'Slashing'); A.equal(k.sal[3].kurt, 'DEX 13');
});
test('seviye atlama: kağıt yenilenir, elle eklenen kalır', async () => {
  const e = await oku(); e.renk = '#112233'; e.sans = true; e.ad = 'Takma Ad'; e.sal[0].krit = 19; e.ozel = [{ ad: 'Özel', zar: '1d10+SV', tur: 'diger' }]; e.sal.push({ ad: 'Aile Kılıcı', stat: 'STR', us: true, ek: 0, zar: '2d6', hs: true, hek: 0, tur: '', krit: 20, min: 1 });
  const y = await oku({ 'CLASS  LEVEL': 'Fighter 4 / Wizard 1', 'ST Strength': '+6', 'Wpn Name 3': 'Handaxe', 'Wpn1 AtkBonus': '+6' }); A.equal(eslesen([{ ad: 'x' }, e], y), e); const k = birlestir(e, y);
  A.equal(k.sv, 5); A.equal(k.id, e.id); A.equal(k.ad, 'Takma Ad'); A.equal(k.renk, '#112233'); A.ok(k.sans); A.deepEqual(k.ozel, e.ozel); A.equal(k.sal[0].krit, 19);
  A.deepEqual(k.sal.map(a => a.ad), ['Longsword', 'Longbow, +1', 'Handaxe', 'Sacred Flame', 'Aile Kılıcı']); A.equal(bonus(TARIF.saldiri(k, k.sal[0])), 6); A.equal(bonus(TARIF.saldiri(k, k.sal[4])), 6); A.match(fark(e, k), /seviye 1 → 5.*yeni: Handaxe.*kalktı: Unarmed Strike/);
});
test('stat ve ek yer değiştirmişse', async () => A.equal((await oku({ STR: '+3', STRmod: '16' })).stat.STR, 16));
test('her kurtarmaya +1 (Cloak)', async () => { const k = await oku({ 'ST Strength': '+6', 'ST Dexterity': '+3', 'ST Constitution': '+5', 'ST Intelligence': '+0', 'ST Wisdom': '+2', 'ST Charisma': '+1' }); A.equal(k.kurEk, 1); });
test("hedef kurtarma atan büyü kritik olmaz", async () => { const k = await oku(); A.equal(at(TARIF.hasar(k, k.sal[3]), k, { krit: true }).zar.length, 1); });
test('yanlış dosya', async () => { await A.rejects(oku({ CharacterName: '' }), /Export to PDF/); A.deepEqual(hasarOku('2d6+3 Slashing + 1d6 Fire'), { zar: '2d6+1d6', sabit: 3, tur: 'Slashing Fire' }); });
