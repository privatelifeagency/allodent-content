import json, sys, pathlib, re
bad = 0
for p in sorted(pathlib.Path('.').rglob('*.json')):
    t = p.read_text(encoding='utf-8')
    json.loads(t)
    for pat, name in [('—','em dash'),('–','en dash'),(r'(?i)near me','near me'),(r'(?i)pr[eè]s de chez (vous|moi)','pres de chez vous')]:
        if re.search(pat, t):
            print(f'FAIL {p}: {name}'); bad += 1
    d = json.loads(t)
    for lang in ('fr','en'):
        m = d.get(lang, {}).get('meta')
        if m:
            if len(m['title']) > 60: print(f'FAIL {p} {lang} title {len(m["title"])} chars'); bad += 1
            if len(m['description']) > 160: print(f'FAIL {p} {lang} description {len(m["description"])} chars'); bad += 1
            if m['description'][-1] not in '.!?': print(f'FAIL {p} {lang} description cut off'); bad += 1
print('OK' if not bad else f'{bad} problems'); sys.exit(1 if bad else 0)
