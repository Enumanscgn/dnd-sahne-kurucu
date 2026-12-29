#!/usr/bin/env python3
"""SRD 5.2.1 markdown -> docs/canavar-detay.json (Clash! alan adlariyla).
Kullanim: canavar_cikar.py monsters-A-Z.md animals.md > docs/canavar-detay.json"""
import sys, re, json
HASAR = 'Acid Bludgeoning Cold Fire Force Lightning Necrotic Piercing Poison Psychic Radiant Slashing Thunder'.split()
BOLUM = {'Traits': 'specialAbilities', 'Actions': 'standardActions', 'Bonus Actions': 'bonusActions', 'Reactions': 'reactions', 'Legendary Actions': 'legendaryActions'}
def duz(s):
    s = re.sub(r'<br>|<hr>|&emsp;', ' ', s.replace('−', '-'))
    s = re.sub(r'\*\*|(?<!\w)_|_(?!\w)|(?<!\w)\*|\*(?!\w)', '', s)
    return re.sub(r'\s+', ' ', s).strip()
def bagisik(v):
    a, _, b = v.partition(';')
    if b: return a.strip(), b.strip()
    return (a.strip(), '') if any(h in a for h in HASAR) else ('', a.strip())
def blok(ad, t):
    m = re.search(r'^_(.+?)_\s*$', t, re.M); tur, _, yon = m[1].rpartition(', ')
    g = re.match(r'((?:Tiny|Small|Medium|Large|Huge|Gargantuan)(?: or (?:Tiny|Small|Medium|Large|Huge|Gargantuan))?) (.+)', tur)
    al = lambda k: (lambda x: duz(x[1]) if x else '')(re.search(r'^\*\*' + k + r'\*\* (.+)$', t, re.M))
    d = {'unitSize': g[1], 'unitType': g[2], 'alignment': yon}
    d['maxHP'] = int(re.search(r'\*\*HP\*\* (\d+)', t)[1]); d['armorClass'] = int(re.search(r'\*\*AC\*\* (\d+)', t)[1])
    h = al('Speed'); d['speedWalk'] = int(re.match(r'(\d+)', h)[1])
    for k in ('Fly', 'Climb', 'Burrow', 'Swim'):
        x = re.search(k + r'(?: or \w+)? (\d+)', h); d['speed' + k] = int(x[1]) if x else 0
    # Kaynakta uc tablo kayik basilmis, o yuzden hucre sirasi yerine etiketten sonraki uc sayiya bakilir
    tab = duz(' '.join(re.findall(r'<td>(.*?)</td>', t, re.S)).replace('<strong>', '').replace('</strong>', ''))
    for k in ('STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'):
        x = re.search(k + r' (?:(\d+) )?([+-]?\d+) ([+-]?\d+)(?= |$)', tab); mod, kur = int(x[2]), int(x[3])
        puan = int(x[1]) if x[1] else {-5: 1}[mod]
        assert (puan - 10) // 2 == mod, (ad, k, tab)
        if mod < 0 and kur == -mod: kur = mod   # kaynakta eksi isareti dusmus (Young White Dragon INT)
        d[k.lower() + 'Score'] = puan; d[k.lower() + 'Save'] = kur
    hb, kb = bagisik(al('Immunities'))
    d.update(damageVulnerabilities=al('Vulnerabilities') or 'None.', damageResistances=al('Resistances') or 'None.', damageImmunities=hb or 'None.', conditionImmunities=kb or 'None.',
             skills=al('Skills') or 'Unskilled.', senses=al('Senses'), languages=al('Languages'))
    c = al('CR'); d['challengeRating'] = c.split()[0]; x = re.search(r'XP ([\d,]+)|([\d,]+) XP', c); d['experiencePoints'] = int((x[1] or x[2]).replace(',', ''))
    d['unitDesc'] = ' '.join(x for x in ('Speed: ' + h if re.search(r'\(| or ', h) else '', 'Gear: ' + al('Gear') if al('Gear') else '') if x)
    d['legendaryDescription'] = ''; [d.setdefault(k, []) for k in (*BOLUM.values(), 'spellActions')]
    P = re.split(r'^#{3,4} (' + '|'.join(BOLUM) + r')\s*$', t, flags=re.M)
    for b, g in zip(P[1::2], P[2::2]):
        G = re.split(r'^\*\*_(.+?)_\*\*', g, flags=re.M); on = duz(G[0])
        if b == 'Legendary Actions': d['legendaryDescription'] = on
        elif on: sys.exit(f'{ad}: {b} basinda beklenmeyen yazi: {on[:80]}')
        for n, x in zip(G[1::2], G[2::2]): d[BOLUM[b]].append({'name': duz(n).rstrip('.'), 'desc': duz(x)})
    return d
out = {}
for f in sys.argv[1:]:
    s = open(f, encoding='utf8').read(); B = [(m[1].strip(), m.end()) for m in re.finditer(r'^#{2,3} (.+)$', s, re.M) if m[1].strip() not in BOLUM]
    for i, (ad, b) in enumerate(B):
        t = s[b:next((s.rfind('\n#', 0, e) for _, e in B[i + 1:i + 2]), len(s))]
        if '**AC**' in t: out[ad] = blok(ad, t)
json.dump(out, sys.stdout, ensure_ascii=False, separators=(',', ':'))
