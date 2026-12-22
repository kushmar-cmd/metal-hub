#!/usr/bin/env python3
"""METAL HUB: בודק אם קישורי המקור באתר עדיין חיים.

מריצים מתוך שורש המאגר (או דרך Actions, "Source link check"):
    python3 .github/tools/link-check.py [--only FILE]

הבדיקה רק קוראת דפים ולא משנה כלום. לכל אתר נשלחת בקשה אחת בכל פעם, עם הפסקה ביניהן.
אפשר לבדוק רק רשימת כתובות (גם כאלה שעוד לא באתר): משתנה הסביבה LINKS, או השדה "links" ב-Actions.
תוצאה לכל קישור:
  DEAD     הדף לא קיים (404, 410) או שהאתר עצמו לא קיים
  SOFT     הדף נפתח, אבל הועבר לדף הבית או שהכותרת אומרת "לא נמצא"
  UNCLEAR  האתר חסם את הבדיקה, לא ענה או החזיר תקלה. זה לא אומר שהקישור שבור
לכל קישור DEAD או SOFT מודפסת גם הצעה להחלפה, אם נמצאה:
  VARIANT  אותה כתובת עם www או בלי www, שנפתחת
  ARCHIVE  העותק השמור האחרון של אותו דף ב-Internet Archive, אחרי שנפתח ונבדק
קישורי YouTube וקישורים לאתר עצמו לא נבדקים.
"""
import collections, glob, html, json, os, re, socket, ssl, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
SKIP = re.compile(r'youtube\.com|youtu\.be|kushmar\.com|fonts\.g|wa\.me')
UA = 'Mozilla/5.0 (compatible; METAL HUB source link check; +https://metal.kushmar.com)'
GAP, LIMIT, START = 1.0, 40 * 60, time.time()

def links():
    d = collections.defaultdict(set)
    for f in glob.glob('*.html') + glob.glob('en/*.html') + glob.glob('materials/*.html') + glob.glob('en/materials/*.html'):
        for u in re.findall(r'href="(https?://[^"]+)"', open(f, encoding='utf-8').read()):
            if not SKIP.search(u):
                d[html.unescape(u).strip()].add(f)
    return d

def quote(u):
    u = u.split('#')[0]
    p = urllib.parse.urlsplit(u)
    return urllib.parse.urlunsplit((p.scheme, p.netloc.encode('idna').decode(), urllib.parse.quote(p.path, safe="/%:@!$&'()*+,;=~-._"), urllib.parse.quote(p.query, safe="=&%:@!$'()*+,;/?~-._"), ''))

def one(u):
    err = ''
    for attempt in range(2):
        try:
            req = urllib.request.Request(quote(u), headers={'User-Agent': UA, 'Accept': '*/*', 'Accept-Language': 'en'})
            with urllib.request.urlopen(req, timeout=30) as r:
                body, final = r.read(60000), r.geturl()
            t = re.search(rb'<title[^>]*>(.*?)</title>', body, re.S | re.I)
            title = re.sub(r'\s+', ' ', html.unescape(t.group(1).decode('utf-8', 'replace'))).strip()[:90] if t else ''
            a, b = urllib.parse.urlsplit(u), urllib.parse.urlsplit(final)
            if len(a.path.strip('/')) > 3 and not b.path.strip('/') and not b.query and not a.query:
                return 'SOFT', 'home page', final
            if re.search(r'\b404\b|not found|page (?:does|doesn.t|no longer)|error 4', title, re.I):
                return 'SOFT', 'title: ' + title, final
            return 'OK', '200', final
        except urllib.error.HTTPError as e:
            if e.code in (404, 410):
                return 'DEAD', str(e.code), e.geturl() or u
            err = 'HTTP %d' % e.code
            if e.code in (401, 403, 429, 451, 999):
                break
        except urllib.error.URLError as e:
            r = e.reason
            if isinstance(r, socket.gaierror):
                err = 'no such host'
                if attempt:
                    return 'DEAD', err, u
            else:
                err = ('certificate: ' if isinstance(r, ssl.SSLError) else '') + str(r)[:80]
        except Exception as e:
            err = type(e).__name__ + ' ' + str(e)[:80]
        time.sleep(4)
    return 'UNCLEAR', err, u

def fetch(u):
    req = urllib.request.Request(u, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()

def rescue(u):
    p = urllib.parse.urlsplit(u)
    v = u.replace('://www.', '://', 1) if p.netloc.lower().startswith('www.') else u.replace('://', '://www.', 1)
    if one(v)[0] == 'OK':
        return 'VARIANT', v, ''
    for attempt in range(3):
        try:
            rows = json.loads(fetch('https://web.archive.org/cdx/search/cdx?output=json&filter=statuscode:200&limit=-4&fl=timestamp,original,mimetype,length&url=' + urllib.parse.quote(u, safe='')) or b'[]')
            for ts, orig, mime, size in reversed(rows[1:]):
                snap = 'https://web.archive.org/web/%s/%s' % (ts, orig)
                k, why, final = one(snap)
                if k == 'OK':
                    t = re.search(rb'<title[^>]*>(.*?)</title>', fetch(quote(snap))[:80000], re.S | re.I) if 'html' in mime else None
                    return 'ARCHIVE', snap, mime + ' ' + size + ' ' + (re.sub(r'\s+', ' ', t.group(1).decode('utf-8', 'replace')).strip()[:110] if t else '')
                time.sleep(3)
            return 'NONE', '', '%d snapshots' % max(0, len(rows) - 1)
        except Exception as e:
            err = str(e)[:80]; time.sleep(60)
    return 'NONE', '', err

def host(us):
    out = []
    for u in us:
        if time.time() - START > LIMIT:
            out.append((u, 'UNCLEAR', 'time limit', u)); continue
        out.append((u,) + one(u)); time.sleep(GAP)
    return out

if __name__ == '__main__':
    d = links()
    extra = os.environ.get('LINKS', '').split()
    if extra:
        d = {u: d.get(u, {'-'}) for u in extra}
    if '--only' in sys.argv:
        keep = set(open(sys.argv[sys.argv.index('--only') + 1], encoding='utf-8').read().split())
        d = {u: v for u, v in d.items() if u in keep}
    by = collections.defaultdict(list)
    for u in sorted(d):
        by[urllib.parse.urlsplit(u).netloc.lower()].append(u)
    print('checking', len(d), 'links on', len(by), 'hosts', flush=True)
    res = []
    with ThreadPoolExecutor(40) as ex:
        for n, fut in enumerate(as_completed([ex.submit(host, v) for v in sorted(by.values(), key=len, reverse=True)]), 1):
            res += fut.result()
            if n % 200 == 0:
                print('[%ds]' % (time.time() - START), n, 'hosts', len(res), 'links', flush=True)
    c = collections.Counter(r[1] for r in res)
    for u, k, why, final in sorted(res, key=lambda r: (r[1], r[0])):
        if k != 'OK' or extra:
            print('\t'.join((k, why, u, ','.join(sorted(f for f in d[u] if not f.startswith('en/')) or sorted(d[u])), '' if final == u else final)))
    bad = [r[0] for r in sorted(res) if r[1] in ('DEAD', 'SOFT')] if not extra else []  # ברשימה ידנית לא מחפשים הצעות להחלפה
    with ThreadPoolExecutor(1) as ex:  # Internet Archive חוסם בקשות במקביל
        for u, r in zip(bad, ex.map(rescue, bad)):
            print('\t'.join((r[0], u, r[1], r[2])), flush=True)
    line = 'Summary: ' + ', '.join('%s %d' % x for x in sorted(c.items()))
    print(line)
    if os.environ.get('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8') as f:
            f.write('## Source link check\n' + line + '\n\n' + '\n'.join('- %s (%s): %s' % (r[1], r[2], r[0]) for r in sorted(res) if r[1] in ('DEAD', 'SOFT')) + '\n')
