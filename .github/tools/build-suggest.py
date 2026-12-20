#!/usr/bin/env python3
"""Writes suggest.json and en/suggest.json: the list that the search box at the top of every page (gsearch.js)
suggests from while typing. It is built from the smart search data (explore-data.js, en/explore-data.js), so it
must be rebuilt whenever terms, items or materials change. build-rel.py runs this script at its end, so the usual

    python3 .github/tools/build-rel.py

keeps both up to date. It can also run on its own: python3 .github/tools/build-suggest.py

Each entry is [label, second line, kind] or [label, second line, kind, extra search words]:
  kind  m material, t glossary term, x interactive machine model, i other site item
Choosing an entry opens the smart search with the label as the query.
"""
import json, re




def load(path):
    s = open(path, encoding='utf8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


def clean(t):
    t = re.sub(r'<[^>]+>', ' ', str(t or ''))
    return re.sub(r'\s+', ' ', t).strip()


def build(D, en):
    out, seen = [], set()

    def add(label, sub, kind, extra=''):
        label, sub, extra = clean(label), clean(sub), clean(extra)
        if not label or len(label) > 90:
            return
        key = label.lower()
        if key in seen:
            return
        seen.add(key)
        e = [label, sub, kind]
        if extra and extra.lower() not in (label + ' ' + sub).lower():
            e.append(extra)
        out.append(e)

    # site pages that are not in the smart search data as items
    if en:
        add('Video Courses', 'All 9 courses', 'i', 'course courses video training')
    else:
        add('קורסי וידאו', 'כל 9 הקורסים', 'i', 'קורס קורסים סרטון סרטונים הדרכה video courses')
    for m in D['mats']:
        eq = ' '.join(str(v) for v in (m.get('equiv') or {}).values()) if isinstance(m.get('equiv'), dict) else str(m.get('equiv') or '')
        add(m['name'], m.get('group', ''), 'm', (m.get('id', '') + ' ' + eq).strip())
    for it in D['items']:
        if it.get('al'):
            add(it['en'] if en else it['he'], it.get('cat', ''), 'x', it['al'])
    for g in D['glos']:
        if en:
            add(g['en'], g.get('abbr') or g.get('cat', ''), 't', g.get('he', ''))
        else:
            sub = ' · '.join(x for x in (g.get('en', ''), g.get('abbr', '')) if x)
            add(g['he'], sub, 't')
    for it in D['items']:
        if it.get('al'):
            continue
        if en:
            add(it.get('en') or it['he'], it.get('cat', ''), 'i', it.get('kw', ''))
        else:
            add(it['he'], it.get('cat', ''), 'i', it.get('en', '') if len(it.get('en', '')) < 60 else '')
    return out


def main():
    for src, dst, en in (('explore-data.js', 'suggest.json', False), ('en/explore-data.js', 'en/suggest.json', True)):
        L = build(load(src), en)
        txt = json.dumps(L, ensure_ascii=False, separators=(',', ':'))
        json.loads(txt)
        open(dst, 'w', encoding='utf8').write(txt)
        print(dst, len(L), 'entries', len(txt.encode('utf8')) // 1024, 'KB')


if __name__ == '__main__':
    main()
