# SRD 5.2.1 spells.md -> docs/zar/buyu.json   {ad: [ust bilgi, metin, zar, tur, artar]}
import re, json, sys, html
t = open(sys.argv[1], encoding='utf8').read(); t = t[t.index('#### Acid Splash'):]
def tablo(m):
    R = [' | '.join(re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', c))).strip() for c in re.findall(r'<t[hd].*?>(.*?)</t[hd]>', r, re.S)) for r in re.findall(r'<tr.*?>(.*?)</tr>', m[0], re.S)]
    return '\n'.join(x for x in R if x.strip(' |'))
t = re.sub(r'<table.*?</table>', tablo, t, flags=re.S); t = html.unescape(re.sub(r'<[^>]+>', '', t)); D = {}
for b in re.split(r'\n(?=#### )|\A(?=#### )', t):
    m = re.match(r'#### (.+)\n+_(.+?)_\n', b)
    if not m: continue
    ad, ust = m[1].strip(), m[2]; g = b[m.end():]; g = re.sub(r'\*\*(Casting Time|Range|Components?|Duration):\*\*.*\n?', '', g)
    g = re.sub(r'\n#{1,6} *', '\n', '\n' + g); g = '\n'.join(re.sub(r'\s+', ' ', x).strip() for x in g.split('\n')); g = re.sub(r'\n+', '\n', g).strip()
    d = re.search(r'(\d+d\d+)(?: ?\+ ?(\d+))? (\w+) damage', g); h = re.search(r'regains? (?:a number of )?Hit Points equal to (\d+d\d+)( plus your spellcasting ability modifier)?', g); z = tur = ''
    if h and (not d or h.start() < d.start()): z, tur = h[1] + ('+BÜYÜ' if h[2] else ''), 'iyi'
    elif d: z, tur = d[1] + (f'+{d[2]}' if d[2] else ''), d[3]
    D[ad] = [ust, g] + ([z, tur] + ([1] if 'Cantrip' in ust and re.search(r'levels 5 \(2d', g) else []) if z else [])
json.dump(D, open(sys.argv[2], 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':')); print(len(D), {k: D[k][2:] for k in ('Fire Bolt', 'Cure Wounds', 'Magic Missile', 'Eldritch Blast', 'Thunderwave', 'Healing Word', 'Sacred Flame', 'Sleep', 'Shield')})
