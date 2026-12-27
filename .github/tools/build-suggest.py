#!/usr/bin/env python3
"""Writes suggest.json and en/suggest.json: the list that the search box at the top of every page (gsearch.js)
suggests from while typing. It is built from the smart search data (explore-data.js, en/explore-data.js), so it
must be rebuilt whenever terms, items or materials change. build-rel.py runs this script at its end, so the usual

    python3 .github/tools/build-rel.py

keeps both up to date. It can also run on its own: python3 .github/tools/build-suggest.py

Each entry is [label, second line, kind] or [label, second line, kind, extra search words]:
  kind  m material, t glossary term, x interactive machine model, i other site item, p topic page, c video course chapter
The extra search words of a term, a model and a chapter are "other names|of the|whole name||other names|of a part", from search-syn.js.
A chapter entry (c) is [label, second line, 'c', extra search words, address] and opens the course at that chapter.
Choosing an entry opens the smart search with the label as the query. A topic page entry (p) is
[label, second line, 'p', extra search words, page address, icon] and opens the page itself; the topic
pages come from CATS in explore.js, so the list follows the smart search.
"""
import json, re




def load(path):
    s = open(path, encoding='utf8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


def clean(t):
    t = re.sub(r'<[^>]+>', ' ', str(t or ''))
    return re.sub(r'\s+', ' ', t).strip()


def topics():
    s = open('explore.js', encoding='utf8').read()
    i = s.index('var CATS = [') + len('var CATS = [')
    j = s.index('].map(', i)
    out = []
    for line in s[i:j].strip().splitlines():
        line = line.strip().rstrip(',')
        if line:
            out.append(json.loads(line.replace("'", '"')))
    return out


FIN = str.maketrans('\u05da\u05dd\u05df\u05e3\u05e5', '\u05db\u05de\u05e0\u05e4\u05e6')


def norm(t):
    t = re.sub(r'<[^>]*>', ' ', str(t or '').lower()).replace('&', '')
    t = re.sub(r'([\u05d0-\u05ea])["\'\u05f3\u05f4]([\u05d0-\u05ea])', r'\1\2', t).translate(FIN)
    return re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9\u05d0-\u05ea.]+', ' ', t)).strip()


def syn_groups():
    s = open('search-syn.js', encoding='utf8').read()
    s = s[s.index('window.MH_SYN='):]
    return [[(w, norm(w)) for w in g] for g in json.loads(s[s.index('['):s.rindex(']') + 1])]


SYN = syn_groups()


def other_names(names, more=()):
    """the other names of the whole name, then of a part of it (the same rule as addSyn in explore.js)"""
    names, more = [norm(n) for n in names if n], list(more)
    full, part = [], []
    for g in SYN:
        hit = 2 if any(n == w for n in names for _, w in g) else 1 if any(' ' + w + ' ' in ' ' + n + ' ' for n in names + [norm(m) for m in more] for _, w in g) else 0
        if hit:
            (full if hit == 2 else part).extend(w for w, k in g if k not in names)
    return '|'.join(dict.fromkeys(full)) + ('||' + '|'.join(dict.fromkeys(w for w in part if w not in full)) if part else '')


def chapters(en):
    """[course name, chapter number, title, other title, keywords, address] from VK, VIDS and VCH in explore.js"""
    s = open('explore.js', encoding='utf8').read()
    vk = json.loads(re.search(r"var VK = (\[.*?\]);", s).group(1).replace("'", '"'))
    vch = json.JSONDecoder().raw_decode(s[s.index('var VCH = ') + 10:])[0]
    block = s[s.index('var VIDS = ['):s.index('];', s.index('var VIDS = ['))]
    vids = [(json.loads('"' + a + '"'), b, c, d) for a, b, c, d in re.findall(r"\{ he: '(.*?)', en: '(.*?)', u: \['(.*?)', '(.*?)'\]", block)]
    assert len(vids) == len(vk) == len(vch), 'courses in explore.js changed: check chapters()'
    for k, (he, en_name, u_he, u_en) in zip(vk, vids):
        for n, t_he, t_en, kw in vch[k]:
            yield (en_name if en else he, n, t_en if en else t_he, t_he if en else t_en, [w.rstrip('*') for w in kw],
                   (u_en if en else u_he) + ('#' if k == 'gdt' else '#ch=') + str(n))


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

    # topic pages first: a label that matches opens the page itself
    for k, icon, he, en_name, kw in topics():
        label = en_name if en else he
        key = clean(label).lower()
        if key in seen:
            continue
        seen.add(key)
        other = he if en else en_name
        out.append([clean(label), 'Topic page' if en else '\u05e2\u05de\u05d5\u05d3 \u05e0\u05d5\u05e9\u05d0', 'p',
                    clean(other + ' ' + kw), ('/en/' if en else '/') + k + '.html', icon])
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
            add(it['en'] if en else it['he'], it.get('cat', ''), 'x', other_names([], [it['he'], it.get('en', '')]) + '||' + it['al'])
    for g in D['glos']:
        if en:
            add(g['en'], g.get('abbr') or g.get('cat', ''), 't', g.get('he', '') + '|' + other_names([g['he'], g['en'], g.get('abbr')]))
        else:
            sub = ' · '.join(x for x in (g.get('en', ''), g.get('abbr', '')) if x)
            add(g['he'], sub, 't', '|'.join(x for x in (g.get('en', ''), g.get('abbr', '')) if x) + '|' + other_names([g['he'], g['en'], g.get('abbr')]))
    for course, n, title, other, kw, url in chapters(en):
        if not n and not kw:
            continue
        sub = '%s course · chapter %d' % (course, n) if en else 'קורס %s · פרק %d' % (course, n)
        out.append([clean(title), sub, 'c', '|'.join([other] + kw) + '|' + other_names([title, other], kw), url])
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
