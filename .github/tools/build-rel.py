#!/usr/bin/env python3
"""Rebuilds the relations graph ("rel") inside explore-data.js and en/explore-data.js.

The smart search page (explore.js) shows, for every glossary term, site item and material, a few related entries.
They are stored as array indices, so the graph must be rebuilt whenever terms, items or materials are added,
removed or reordered (an old graph points at the wrong entries). Run from the repository root:

    python3 .github/tools/build-rel.py          # both languages
    python3 .github/tools/build-rel.py --check  # report only, write nothing

Rules (every link is a real one: a mention, or the same family with shared wording):
  term   p  terms whose name appears in this term's definition ("good to know first")
         n  terms whose definition mentions this term ("next step")
         s  terms of the same category with the most similar definition (TF-IDF cosine), not already in p/n
         i  site items that mention the term's name, items on the term's own page first
         m  materials whose name, id or equivalent grades contain the term's name or alloy code
         c  calculators whose title or description mention the term
                drawings and machine models with the term's exact name as a kw segment (' · ') come first, also for a one-word name
  item   t  terms whose name appears in the item
         i  items of the same page and category with the most similar wording
  mat    i  site items that mention the material's alloy code or name
Lists are de-duplicated (also items that differ only by their Hebrew title) and capped.
At the end it also rebuilds suggest.json and en/suggest.json (build-suggest.py), the top search box suggestions.
This folder sits under .github/, so it is neither deployed nor checked by the site check.
"""
import json, math, re, sys
from collections import Counter, defaultdict

HEB = '\u0590-\u05ff'
PRE = '[בהלמוכש]{0,2}'          # Hebrew one-letter prefixes (ב, ה, ל, מ, ו, כ, ש), up to two of them
STOP = set('''של את על עם או גם כמו לא הוא היא הם הן זה זו זאת יותר פחות כדי כאשר כש בין אם כל רק אבל וכן מאוד יש אין
עד אחרי לפני תוך ללא בלי אשר כך לכן כמה איך מה מי אותו אותה אותם שלו שלה שלהם להם לו לה בו בה בהם בכל אחד אחת שני שתי
the and for with from that this are was were into than then also which when where while used use uses using can may
not but its their there have has been more most less very such each other only per via about over under between'''.split())
GENERIC = set('''חוזק קשיות פלדה חומר חומרים חלק חלקים כלי מכונה תהליך עיבוד ייצור מידה שטח פני מתכת טמפרטורה לחץ כוח
steel material part tool machine process surface metal temperature pressure force strength hardness'''.split())


def load(path):
    s = open(path, encoding='utf8').read()
    a = s.index('window.MH_EXPLORE=') + len('window.MH_EXPLORE=')
    b = s.rindex('};') + 1
    return s, a, b, json.loads(s[a:b])


def norm(t):
    return re.sub(r'\s+', ' ', str(t or '')).strip()


def tokens(t):
    return [w for w in re.findall(r'[a-z0-9' + HEB + r']{3,}', norm(t).lower()) if w not in STOP]


def name_patterns(names, exact=()):
    """Regexes that find a name as a whole word; Hebrew names may carry prefixes.
    Names in `exact` (abbreviations) and English names of up to 4 letters match case-sensitively (MIN is not "m/min")."""
    out = []
    for n in names:
        n = norm(re.sub(r'\(.*?\)', '', n))
        if len(n) < 3 or n.lower() in GENERIC:
            continue
        e = re.escape(n)
        if re.search('[' + HEB + ']', n):
            out.append((n.lower(), re.compile('(?<![' + HEB + r'\w])' + PRE + e + '(?![' + HEB + r'\w])')))
        else:
            cs = n in exact or len(n) <= 4
            out.append((n.lower(), re.compile(r'(?<![\w.\-/])' + e + r'(?![\w])', 0 if cs else re.I)))
    return out


def codes(name):
    """Alloy or grade codes inside a name: tokens with a digit, like 7075, Ti-6Al-4V, 17-4, CF8M, 316L."""
    out = []
    for ph in re.findall(r'(\d{2}-\d{1,2})\s?PH\b', name or ''):       # precipitation-hardening grades: 17-4 PH, 15-5 PH
        out += [ph + 'PH', ph + ' PH']
    for tk in re.findall(r'[A-Za-z]*\d[\w\-/.]*', name or ''):
        tk = tk.strip('-/.')
        if re.fullmatch(r'\d+', tk):
            if len(tk) >= 4:
                out.append(tk)
            continue
        if len(tk) >= 4 and re.search('[A-Za-z]', tk):
            out.append(tk)
            core = re.match(r'\d{4,}', tk)
            if core:
                out.append(core.group(0))
    return out


def code_pattern(code):
    return (code.lower(), re.compile(r'(?<![\w.])' + re.escape(code) + r'(?![\d])', re.I))


def tfidf(docs):
    df = Counter()
    toks = [Counter(tokens(d)) for d in docs]
    for c in toks:
        df.update(c.keys())
    n = len(docs)
    vecs = []
    for c in toks:
        v = {w: (1 + math.log(k)) * math.log((n + 1) / (df[w] + 1)) for w, k in c.items()}
        l = math.sqrt(sum(x * x for x in v.values())) or 1
        vecs.append({w: x / l for w, x in v.items()})
    return vecs


def cos(a, b):
    if len(a) > len(b):
        a, b = b, a
    return sum(x * b.get(w, 0) for w, x in a.items())


def item_key(it):
    # the title before the dash ("Carburizing — הפחמה" and "Carburizing — כרבוריזציה" are the same item); `en` is sometimes a keyword list
    head = norm(it.get('he')).split(' — ')[0].split('(')[0]
    if not re.search('[A-Za-z]', head):
        head = norm(it.get('en') or it.get('he')).split(' — ')[0].split('(')[0]
    return re.sub(r'[^a-z0-9' + HEB + ']', '', head.lower())


def dedupe(ids, key=lambda x: x):
    seen, out = set(), []
    for x in ids:
        k = key(x)
        if k in seen:
            continue
        seen.add(k)
        out.append(x)
    return out


def build(D):
    G, I, M, C = D['glos'], D['items'], D['mats'], D.get('calcs', [])
    gtext = [norm(' '.join([t.get('def', ''), t.get('expand', '')])) for t in G]
    itext = [norm(' '.join([it.get('he', ''), it.get('en', ''), it.get('kw', ''), it.get('def', '')])) for it in I]
    mtext = [norm(' '.join([m.get('name', ''), m.get('id', ''), (' '.join(m['equiv'].values()) if isinstance(m.get('equiv'), dict) else str(m.get('equiv') or ''))])) for m in M]
    ctext = [norm(' '.join([c.get('t', ''), c.get('d', '')])) for c in C]
    abbr = lambda t: [t['abbr']] if len(t.get('abbr', '')) >= 3 and not re.search(r'\d', t.get('abbr', '')) else []
    gpat = [name_patterns([t.get('he', ''), t.get('en', '')] + abbr(t), exact=abbr(t)) for t in G]
    # a one-word Hebrew name is often also an everyday word ("מיקום"), so its site items come from the term's own page only
    oneword = [bool(re.fullmatch('[' + HEB + ']+', norm(re.sub(r'\(.*?\)', '', t.get('he', ''))))) for t in G]
    gcodes = [[code_pattern(c) for c in codes(t.get('he', '') + ' ' + t.get('en', ''))] for t in G]

    low = {}

    def hits(pats, text):
        tl = low.get(id(text))
        if tl is None:
            tl = low[id(text)] = text.lower()
        return any(lit in tl and p.search(text) for lit, p in pats)

    # mentions between terms
    mentions = defaultdict(list)                     # term i mentions term j
    for i, txt in enumerate(gtext):
        found = []
        for j in range(len(G)):
            if j == i or not gpat[j]:
                continue
            m = None
            tl = txt.lower()
            for lit, p in gpat[j]:
                if lit not in tl:
                    continue
                r = p.search(txt)
                if r and (m is None or r.start() < m):
                    m = r.start()
            if m is not None:
                found.append((m, j))
        mentions[i] = [j for _, j in sorted(found)]
    mentioned_by = defaultdict(list)
    for i, js in mentions.items():
        for j in js:
            mentioned_by[j].append(i)

    # similar terms inside one category
    gvec = tfidf([G[i].get('he', '') + ' ' + G[i].get('en', '') + ' ' + gtext[i] for i in range(len(G))])
    bycat = defaultdict(list)
    for i, t in enumerate(G):
        bycat[t.get('cat', '')].append(i)

    ivec = tfidf(itext)
    kwsegs = [set(norm(x).lower() for x in str(it.get('kw', '')).split(' · ')) for it in I]   # a whole kw segment equal to a term name
    figlike = [k for k, it in enumerate(I) if re.search(r'figs$', it.get('sub') or '') or it.get('al')
               or (it.get('tab', '') + '/' + (it.get('sub') or '')) in ('machining/pics', 'machining/geom', 'machining/example', 'heat/diag')
               or (it.get('tab') == 'machining' and it.get('sub') == 'cnc' and it.get('icon') in ('📐', '🧮'))   # batch 14 drawings in the CNC tab
               or (it.get('tab') in ('pricing', 'powertrans', 'changes', 'standards') and it.get('icon') in ('📐', '🧮'))]   # batch 18 pricing tabs; batch 26 powertrans tabs; batches 27-28
    items_by_tab = defaultdict(list)
    for k, it in enumerate(I):
        items_by_tab[(it.get('tab', ''), it.get('cat', ''))].append(k)

    rel_t = []
    for i, t in enumerate(G):
        r = {}
        # an everyday one-word name (עומק, depth) is a link only inside its own category
        keep = lambda j: not oneword[j] or G[j].get('cat') == t.get('cat')
        p = [j for j in mentions[i] if keep(j)][:6]
        n = [j for j in mentioned_by[i] if j not in p and (not oneword[i] or G[j].get('cat') == t.get('cat'))]
        n.sort(key=lambda j: (G[j].get('cat') != t.get('cat'), j))
        n = n[:6]
        # same family first (the first word of the name: טיטניום, אלומיניום, נירוסטה...), then the closest wording
        fam = lambda x: norm(x.get('he', '')).split(' ')[0]
        sims = sorted(((fam(G[j]) == fam(t) and len(fam(t)) > 2, cos(gvec[i], gvec[j]), j) for j in bycat[t.get('cat', '')] if j != i and j not in p and j not in n), reverse=True)
        s = [j for same, sc, j in sims if (same and sc >= 0.05) or sc >= 0.12][:6]
        # a drawing or machine model that lists the term's exact name in its search words (kw, ' · ' segments) shows it: such items come first, also for a one-word name
        names = set(norm(x).lower() for x in (t.get('he', ''), t.get('en', '')) if norm(x))
        pri = set(k for k in figlike if names & kwsegs[k])
        its = [k for k in range(len(I)) if k in pri or (((gpat[i] and hits(gpat[i], itext[k])) or (gcodes[i] and hits(gcodes[i], itext[k]))) and (not oneword[i] or I[k].get('tab') == t.get('pk')))]
        its.sort(key=lambda k: (k not in pri, I[k].get('tab') != t.get('pk'), k))
        its = dedupe(its, lambda k: item_key(I[k]))[:6]
        mats = [k for k in range(len(M)) if (gcodes[i] and hits(gcodes[i], mtext[k])) or (gpat[i] and hits(gpat[i], M[k].get('name', '')))][:5]
        calcs = [k for k in range(len(C)) if gpat[i] and hits(gpat[i], ctext[k])][:3]
        for key, v in (('p', p), ('n', n), ('s', s), ('i', its), ('m', mats), ('c', calcs)):
            if v:
                r[key] = v
        rel_t.append(r)

    rel_i = []
    for k, it in enumerate(I):
        r = {}
        tt = [j for j in range(len(G)) if gpat[j] and (not oneword[j] or G[j].get('pk') == it.get('tab')) and hits(gpat[j], itext[k])]
        tt.sort(key=lambda j: (-max(len(norm(G[j].get('he', ''))), len(norm(G[j].get('en', '')))), j))
        tt = tt[:6]
        sims = sorted(((cos(ivec[k], ivec[q]), q) for q in items_by_tab[(it.get('tab', ''), it.get('cat', ''))] if q != k), reverse=True)
        same = dedupe([q for sc, q in sims if sc >= 0.12 and item_key(I[q]) != item_key(it)], lambda q: item_key(I[q]))[:6]
        if tt:
            r['t'] = tt
        if same:
            r['i'] = same
        rel_i.append(r)

    rel_m = []
    for mi, m in enumerate(M):
        pats = [code_pattern(c) for c in codes(m.get('name', ''))]
        if not pats:
            pats = [x for x in name_patterns([m.get('name', '')]) if len(x[0]) >= 4]
        its = [k for k in range(len(I)) if pats and hits(pats, itext[k])]
        its = dedupe(its, lambda k: item_key(I[k]))[:5]
        rel_m.append({'i': its} if its else {})
    return {'t': rel_t, 'i': rel_i, 'm': rel_m}


def main():
    check = '--check' in sys.argv
    for path in ('explore-data.js', 'en/explore-data.js'):
        s, a, b, D = load(path)
        rel = build(D)
        assert len(rel['t']) == len(D['glos']) and len(rel['i']) == len(D['items']) and len(rel['m']) == len(D['mats'])
        size = lambda L: sum(sum(len(v) for v in r.values()) for r in L)
        print(path, 'terms', len(rel['t']), 'links', size(rel['t']), '| items', len(rel['i']), 'links', size(rel['i']), '| mats', len(rel['m']), 'links', size(rel['m']))
        if check:
            continue
        old = s[a:b]
        i0 = old.index(',"rel":{') + len(',"rel":')
        depth, j = 0, i0
        while True:                                   # the end of the old rel object
            ch = old[j]
            if ch == '{':
                depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0:
                    break
            elif ch == '"':
                j = old.index('"', j + 1)
                while old[j - 1] == '\\':
                    j = old.index('"', j + 1)
            j += 1
        new = old[:i0] + json.dumps(rel, ensure_ascii=False, separators=(',', ':')) + old[j + 1:]
        json.loads(new)
        open(path, 'w', encoding='utf8').write(s[:a] + new + s[b:])
    if not check:                                     # the top search box suggests from the same data
        import os, runpy
        runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build-suggest.py'), run_name='__main__')


if __name__ == '__main__':
    main()
