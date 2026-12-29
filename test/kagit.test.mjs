import test from 'node:test'; import A from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib'; import { writeFileSync } from 'node:fs';
import * as P from 'pdfjs-dist/legacy/build/pdf.mjs';
import { alanlar, hamAlanlar, ayrintiOku, ayrintiDuzelt, ozet, hak, kagittan, birlestir, eslesen, fark, hasarOku } from '../src/zar/kagit.js';
import { TARIF, bonus, kisa, at, buyuDC } from '../src/zar/kural.js';
// D&D Beyond kagidinin alan adlariyla (fazla bosluklar dahil) uydurma kagit
const OZ = `=== WIZARD FEATURES ===

* Core Wizard Traits • UYD-1

* Arcane Recovery • UYD-1
Uydurma açıklama. Kısa dinlenmede bazı büyü hakların döner.

   | 1 / Long Rest

* Extra Attack • UYD-2
You can attack twice, instead of`;
const OZ2 = `once, whenever you take the Attack action on your turn.

* Eldritch Invocations • UYD-3

   | Book of Shadows • UYD-3
Uydurma alt seçenek metni.


=== HIGH ELF SPECIES TRAITS ===

* Darkvision • UYD-4
You have Darkvision with a range of 60 feet.`;
const AKS = `=== ACTIONS ===
Standard Actions
     Attack, Dash, Disengage, Dodge, Help, Hide, Ready, Search

=== BONUS ACTIONS ===
Second Wind • 2 / Short Rest
     Uydurma: 1d10 + seviyen kadar can kazan.

İkinci paragraf da burada olsun, kağıtta içeriden başlamaz ama

=== REACTIONS ===
Opportunity Attack
     Uydurma kısa metin.`;
export const EK = { RACE: 'High Elf', BACKGROUND: 'Sage', AC: '17', Speed: '30 ft. (Walking)', MaxHP: '12', CurrentHP: '7', Total: '1d10', Passive1: '11', Passive2: '11', Passive3: '9', AdditionalSenses: 'Darkvision 60 ft.', Defenses: 'Resistances - Fire', SaveModifiers: 'Advantage against being charmed',
  ProficienciesLang: '=== ARMOR ===\nLight Armor, Medium Armor\n\n=== LANGUAGES ===\nCommon, Elvish', Actions1: AKS, FeaturesTraits1: OZ, FeaturesTraits2: OZ2,
  spellCastingClass0: 'Wizard', spellCastingAbility0: 'INT', spellSaveDC0: '13', spellAtkBonus0: '+5', spellHeader0: '=== CANTRIPS ===', spellName0: 'Fire Bolt', spellSource0: 'Wizard', spellSaveHit0: '+5', spellCastingTime0: '1A', spellRange0: '120 ft.', spellComponents0: 'V, S', spellDuration0: 'Instantaneous', spellPage0: 'UYD 5',
  spellHeader1: '=== 1st LEVEL ===', spellSlotHeader1: '2 Slots OO', spellName1: 'Magic Missile', spellSaveHit1: '--', spellCastingTime1: '1A', spellRange1: '120 ft.', spellName2: 'Tasha\u2019s Hideous Laughter', spellSaveHit2: 'WIS 13', spellCastingTime2: '1A', spellRange2: '30 ft.', spellDuration2: 'Concentration, up to 1 minute', spellNotes2: 'D: 1m, V/S/M', spellName3: 'Uydurma Büyü', spellCastingTime3: '1BA',
  'Eq Name0': 'Chain Mail', 'Eq Qty0': '1', 'Eq Weight0': '55 lb.', 'Eq Name1': 'Arrows', 'Eq Qty1': '20', 'Eq Weight1': '1 lb.', 'Attuned Name1': 'Uydurma Yüzük', GP: '15', SP: '7', 'Weight Carried': '58 lb.', ALIGNMENT: 'Neutral Good', AGE: '120', PersonalityTraits: 'Uydurma kişilik.', Backstory: 'Uydurma geçmiş.\n\nİkinci paragraf.' };
export async function kagitYap(ek = {}) {
  const f = { CharacterName: 'Kağıt Deneme', 'CLASS  LEVEL': 'Fighter 1', STR: '16', STRmod: '+3', DEX: '14', 'DEXmod ': '+2', CON: '15', CONmod: '+2', INT: '8', INTmod: '-1', WIS: '12', WISmod: '+1', CHA: '10', CHamod: '+0',
    'ST Strength': '+5', StrProf: '•', 'ST Dexterity': '+2', 'ST Constitution': '+4', ConProf: '•', 'ST Intelligence': '-1', 'ST Wisdom': '+1', 'ST Charisma': '+0', ProfBonus: '+2', Init: '+4',
    Athletics: '+5', AthleticsProf: 'P', Animal: '+3', AnimalHandlingProf: 'P', 'Stealth ': '+3', SleightofHand: '+2', Perception: '+1', Arcana: '-1',
    'Wpn Name': 'Longsword', 'Wpn1 AtkBonus': '+5', 'Wpn1 Damage': '1d8+3 Slashing', 'Wpn Name 2': 'Longbow, +1', 'Wpn2 AtkBonus ': '+5', 'Wpn2 Damage ': '1d8+3 Piercing', 'Wpn Name 3': 'Unarmed Strike', 'Wpn3 AtkBonus  ': '+5', 'Wpn3 Damage ': '4 Bludgeoning', 'Wpn Name 4': 'Sacred Flame', 'Wpn4 AtkBonus': 'DEX 13', 'Wpn4 Damage': '1d8 Radiant', ...ek };
  const d = await PDFDocument.create(), s = d.addPage([600, 1800]), F = d.getForm(); let y = 1780;
  for (const [ad, v] of Object.entries(f)) { const t = F.createTextField(ad); t.enableMultiline(); if (v && !/[^\x00-\xff]/.test(v)) t.setText(v); t.addToPage(s, { x: 10, y: y -= 9, width: 200, height: 8 }); if (/[^\x00-\xff]/.test(v)) t.acroField.setValue((await import('pdf-lib')).PDFHexString.fromText(v)); }
  return d.save({ updateFieldAppearances: false });
}
const oku = async ek => kagittan(await alanlar(await P.getDocument({ data: await kagitYap(ek), verbosity: 0 }).promise));
if (process.env.YAZ) { writeFileSync(process.env.YAZ + '/k1.pdf', await kagitYap({ ...EK, 'CLASS  LEVEL': 'Wizard 1' })); writeFileSync(process.env.YAZ + '/k5.pdf', await kagitYap({ ...EK, 'CLASS  LEVEL': 'Fighter 5', STR: '18', STRmod: '+4', 'ST Strength': '+7', 'ST Constitution': '+5', Athletics: '+7', Animal: '+4', 'Wpn1 AtkBonus': '+7', 'Wpn1 Damage': '1d8+4 Slashing', 'Wpn2 AtkBonus ': '+6', 'Wpn Name 3': 'Handaxe', 'Wpn3 AtkBonus  ': '+7', 'Wpn3 Damage ': '1d6+4 Slashing' })); }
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
test('büyü saldırısı ve DC kağıtla aynı', async () => { const k = await oku({ spellCastingAbility0: 'INT', spellSaveDC0: '14', spellAtkBonus0: '+3' }); A.equal(bonus(TARIF.buyu(k)), 3); A.equal(buyuDC(k), 14); });
test('stat ve ek yer değiştirmişse', async () => A.equal((await oku({ STR: '+3', STRmod: '16' })).stat.STR, 16));
test('her kurtarmaya +1 (Cloak)', async () => { const k = await oku({ 'ST Strength': '+6', 'ST Dexterity': '+3', 'ST Constitution': '+5', 'ST Intelligence': '+0', 'ST Wisdom': '+2', 'ST Charisma': '+1' }); A.equal(k.kurEk, 1); });
test("hedef kurtarma atan büyü kritik olmaz", async () => { const k = await oku(); A.equal(at(TARIF.hasar(k, k.sal[3]), k, { krit: true }).zar.length, 1); });
test('yanlış dosya', async () => { await A.rejects(oku({ CharacterName: '' }), /Export to PDF/); A.deepEqual(hasarOku('2d6+3 Slashing + 1d6 Fire'), { zar: '2d6+1d6', sabit: 3, tur: 'Slashing Fire' }); });
test('kağıdın geri kalanı', async () => {
  const d = ayrintiOku(await hamAlanlar(await P.getDocument({ data: await kagitYap(EK), verbosity: 0 }).promise));
  A.deepEqual([d.sinif, d.tur, d.gec, d.ac, d.hiz, d.can], ['Fighter 1', 'High Elf', 'Sage', '17', '30 ft. (Walking)', '12']); A.deepEqual(d.pas, ['11', '11', '9']);
  A.deepEqual(d.yet, [{ b: 'Zırh', m: 'Light Armor, Medium Armor' }, { b: 'Dil', m: 'Common, Elvish' }]); A.match(d.std, /^Attack, Dash/);
  A.deepEqual(d.aks.map(g => [g.b, g.L.map(x => x.ad)]), [['Actions', []], ['Bonus Actions', ['Second Wind']], ['Reactions', ['Opportunity Attack']]].filter(x => x[1].length || d.aks.some(g => g.b === x[0])));
  const sw = d.aks.find(g => g.b === 'Bonus Actions').L[0]; A.equal(sw.kul, '2 / Short Rest'); A.match(sw.m, /can kazan\.\nİkinci paragraf/); A.deepEqual(hak(sw.kul), { n: 2, kisa: true });
  A.deepEqual(d.oz.map(g => [g.b, g.L.map(x => x.ad)]), [['Wizard Features', ['Core Wizard Traits', 'Arcane Recovery', 'Extra Attack', 'Eldritch Invocations']], ['High Elf Species Traits', ['Darkvision']]]);
  A.equal(d.oz[0].L[1].kul, '1 / Long Rest'); A.equal(d.oz[0].L[2].m, 'You can attack twice, instead of once, whenever you take the Attack action on your turn.'); A.deepEqual(d.oz[0].L[3].alt, [{ ad: 'Book of Shadows', kay: 'UYD-3', m: 'Uydurma alt seçenek metni.' }]);
  A.deepEqual(d.buyu.C, [{ ad: 'Wizard', stat: 'INT', dc: '13', vur: '+5' }]); A.deepEqual(d.buyu.L.map(g => [g.b, g.slot, g.L.map(x => x.ad)]), [['Cantrips', 0, ['Fire Bolt']], ['1st Level', 2, ['Magic Missile', 'Tasha’s Hideous Laughter', 'Uydurma Büyü']]]); A.equal(d.buyu.L[1].L[0].vur, undefined); A.equal(d.buyu.L[1].L[1].not, 'D: 1m, V/S/M');
  A.deepEqual(d.esya, [{ ad: 'Chain Mail', adet: '1', ag: '55 lb.' }, { ad: 'Arrows', adet: '20', ag: '1 lb.' }]); A.deepEqual(d.ayar, ['Uydurma Yüzük']); A.deepEqual(d.para.filter(p => p[1]), [['GP', 15], ['SP', 7]]); A.deepEqual(d.hik.map(x => x.m), ['Uydurma kişilik.', 'Uydurma geçmiş.\nİkinci paragraf.']);
  A.deepEqual(ayrintiDuzelt(JSON.parse(JSON.stringify(d))), d); A.match(ozet(d), /^[0-9a-f]{8}$/); A.doesNotThrow(() => ayrintiDuzelt({ oz: 'x', buyu: { L: [null] }, aks: [null], para: [1], hik: [{}] }));
});
test('boş kağıtta ayrıntı boş kalır', async () => { const d = ayrintiOku(await hamAlanlar(await P.getDocument({ data: await kagitYap(), verbosity: 0 }).promise)); A.equal(d.buyu, null); A.deepEqual([d.ac, d.oz, d.aks, d.esya, d.hik], ['', [], [], [], []]); });
