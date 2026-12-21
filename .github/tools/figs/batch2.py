"""Batch 2: threads, tolerances and fits, surface finish. Imported by build-figs.py (uses its helpers through B)."""
import math

B = None   # build-figs module, set by build-figs.py


def T(he, en): return B.T(he, en)
def lr(s): return B.lr(s)
def f(x): return B.f(x)
def text(*a, **k): return B.text(*a, **k)
def a(h, l): return B.a(h, l)
def svg_open(w, h, key, title):
    return '<svg class="dg" viewBox="0 0 %d %d" role="img" aria-labelledby="%s-t-%s"><title id="%s-t-%s">%s</title>' % (w, h, key, B.LANG, key, B.LANG, title)
def card(title, body):
    return '<div class="machine-card"><div class="mc-title" style="color:var(--orange)">%s</div>%s</div>' % (title, body)
def p(he, en): return '<p class="dg-p">' + T(he, en) + '</p>'
def src(he, en): return '<div class="dg-src">' + T('מקורות: ', 'Sources: ') + T(he, en) + '</div>'


# ================================================================ THREADS
def thread_profile():
    """ISO metric basic profile, external thread, three pitches drawn. P = 60 px, H = 0.866 P."""
    P = 64.0; H = P * math.sqrt(3) / 2
    x0, ytop = 40, 70          # crest line of fundamental triangle
    ybot = ytop + H
    # truncation: crest flat (external) H/8 off the top, root H/4 off the bottom (basic profile per ISO 68-1 as stated on Wikipedia)
    yc, yr = ytop + H / 8, ybot - H / 4
    # simpler, exact construction: fundamental triangle points, then clip
    tri = []
    for i in range(4):
        tri.append((x0 + i * P, ybot))
        tri.append((x0 + i * P + P / 2, ytop))
    def clip(y): return min(max(y, yc), yr)
    prof = []
    for (xa, ya), (xb, yb) in zip(tri, tri[1:]):
        # walk the segment and clip to [yc, yr]
        n = 24
        for k in range(n + 1):
            t = k / n
            prof.append((xa + (xb - xa) * t, clip(ya + (yb - ya) * t)))
    prof = [pt for pt in prof if pt[0] <= x0 + 3 * P + 0.01]
    body = 'M%s,%s ' % (f(prof[0][0]), f(ybot + 70)) + ' '.join('L%s,%s' % (f(x), f(y)) for x, y in prof) + ' L%s,%s Z' % (f(prof[-1][0]), f(ybot + 70))
    o = [svg_open(440, 300, 'thp', T('פרופיל בסיסי של הברגה מטרית ISO', 'ISO metric thread basic profile'))]
    o.append('<path class="m-work" d="%s"/>' % body)
    # fundamental triangle (dashed)
    o.append('<polyline class="dg-dash" points="%s"/>' % ' '.join('%s,%s' % (f(x), f(y)) for x, y in tri if x <= x0 + 3 * P + 0.01))
    # diameter lines
    xr = x0 + 3 * P + 8
    for y, lab in ((yc, 'd'), (ytop + H / 2, 'd₂'), (yr, 'd₁')):
        o.append('<line class="dg-ref2" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (x0 - 10, f(y), xr + 30, f(y)))
        o.append(text(xr + 34, y + 4, lab, 'dg-name'))
    # pitch dimension
    yP = ytop - 26
    o.append('<line class="m-dim" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(x0 + P / 2), yP, f(x0 + 1.5 * P), yP))
    for xx in (x0 + P / 2, x0 + 1.5 * P):
        o.append('<line class="m-dim" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(xx), yP - 5, f(xx), f(yc - 4)))
    o.append(text(x0 + P, yP - 6, 'P', 'dg-name', 'middle'))
    # H dimension at the left
    o.append('<line class="m-dim" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (x0 - 24, f(ytop), x0 - 24, f(ybot)))
    o.append(text(x0 - 28, (ytop + ybot) / 2 + 4, 'H', 'dg-name', 'end'))
    # 60 degree angle at the middle crest
    cx, cy = x0 + 1.5 * P, ytop
    o.append('<path class="m-ang" d="M%s,%s A30,30 0 0,0 %s,%s"/>' % (f(cx - 30 * math.sin(math.radians(30))), f(cy + 30 * math.cos(math.radians(30))), f(cx + 30 * math.sin(math.radians(30))), f(cy + 30 * math.cos(math.radians(30)))))
    o.append(text(cx, cy + 44, '60°', 'dg-lab', 'middle'))
    o.append(text(x0 + 0.5 * P, yc - 6, 'H/8', 'dg-ax', 'middle'))
    o.append(text(x0 + 2 * P, yr + 14, 'H/4', 'dg-ax', 'middle'))
    o.append(text(220, 290, T('חתך בבורג (הברגה חיצונית)', 'section through a bolt (external thread)'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def lead_fig():
    o = [svg_open(440, 200, 'lead', T('צעד, הליכה ומספר התחלות', 'Pitch, lead and number of starts'))]
    def screw(x, starts, lab, lh=False):
        w, top, h = 120, 30, 120
        o.append('<rect class="m-work" x="%d" y="%d" width="%d" height="%d" rx="6"/>' % (x, top, w, h))
        P = 20.0
        L = P * starts
        for s in range(starts):
            for k in range(-2, 8):
                y0 = top + k * L + s * P
                if lh:
                    o.append('<line class="m-helix s%d" x1="%d" y1="%s" x2="%d" y2="%s"/>' % (s, x, f(y0), x + w, f(y0 + L / 2)))
                else:
                    o.append('<line class="m-helix s%d" x1="%d" y1="%s" x2="%d" y2="%s"/>' % (s, x, f(y0 + L / 2), x + w, f(y0)))
        o.append('<rect fill="none" stroke="var(--muted)" x="%d" y="%d" width="%d" height="%d" rx="6"/>' % (x, top, w, h))
        o.append(text(x + w / 2, top + h + 20, lab, 'dg-lab', 'middle'))
    o.append('<clipPath id="lead-clip-%s"><rect x="0" y="30" width="440" height="120"/></clipPath>' % B.LANG)
    o.append('<g clip-path="url(#lead-clip-%s)">' % B.LANG)
    screw(10, 1, '')
    screw(160, 2, '')
    screw(310, 1, '', lh=True)
    o.append('</g>')
    for x, lab in ((70, T('התחלה אחת: L = P', 'single start: L = P')), (220, T('שתי התחלות: L = 2P', 'two starts: L = 2P')), (370, T('שמאלית (LH)', 'left-hand (LH)'))):
        o.append(text(x, 172, lab, 'dg-lab', 'middle'))
    o.append(text(220, 194, T('קווי הסליל; כל צבע הוא התחלה אחת', 'helix lines; each colour is one start'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def forms_fig():
    """six mini profiles, each one pitch wide, plus the angle"""
    def mini(kind):
        w, h, b = 110, 70, 58
        o = ['<svg class="dg-mini" viewBox="0 0 %d %d" aria-hidden="true">' % (w, h)]
        if kind in ('iso', 'wh', 'acme', 'tr'):
            ang = {'iso': 60, 'wh': 55, 'acme': 29, 'tr': 30}[kind]
            half = math.radians(ang / 2)
            depth = 36
            dx = depth * math.tan(half)
            P = 2 * dx + (0 if kind in ('iso', 'wh') else 18)
            xs = 8
            path = 'M2,%d ' % b
            x = xs
            while x < w - 4:
                if kind in ('iso', 'wh'):
                    path += 'L%s,%s L%s,%s L%s,%s ' % (f(x), b, f(x + dx), b - depth, f(x + 2 * dx), b)
                    x += 2 * dx
                else:
                    flat = 9
                    path += 'L%s,%s L%s,%s L%s,%s L%s,%s L%s,%s ' % (f(x), b, f(x + dx), b - depth, f(x + dx + flat), b - depth, f(x + 2 * dx + flat), b, f(x + 2 * dx + 2 * flat), b)
                    x += 2 * dx + 2 * flat
            path += 'L%d,%d L%d,%d L2,%d Z' % (w - 2, b, w - 2, h - 2, h - 2)
            o.append('<path class="m-work" d="%s"%s/>' % (path, ' stroke-linejoin="round"' if kind == 'wh' else ''))
        elif kind == 'butt':
            path = 'M2,%d ' % b
            x = 8
            while x < w - 20:
                path += 'L%s,%s L%s,%s L%s,%s ' % (f(x), b, f(x + 4.4), b - 36, f(x + 40), b)
                x += 40
            path += 'L%d,%d L%d,%d L2,%d Z' % (w - 2, b, w - 2, h - 2, h - 2)
            o.append('<path class="m-work" d="%s"/>' % path)
        elif kind == 'sq':
            path = 'M2,%d ' % b
            x = 8
            while x < w - 20:
                path += 'L%d,%d L%d,%d L%d,%d L%d,%d ' % (x, b, x, b - 30, x + 16, b - 30, x + 16, b)
                x += 32
            path += 'L%d,%d L%d,%d L2,%d Z' % (w - 2, b, w - 2, h - 2, h - 2)
            o.append('<path class="m-work" d="%s"/>' % path)
        o.append('</svg>')
        return ''.join(o)
    items = [('iso', T('מטרית ISO', 'ISO metric'), '60°', T('חיבורים כלליים', 'general fastening')),
             ('wh', T('ויטוורת׳ / BSP', 'Whitworth / BSP'), '55°', T('שן מעוגלת, צנרת BSP', 'rounded, BSP pipe')),
             ('acme', 'ACME', '29°', T('ברגי הנעה, מכבשים', 'lead screws, presses')),
             ('tr', T('טרפזית Tr', 'Trapezoidal Tr'), '30°', T('ברגי הנעה מטריים', 'metric lead screws')),
             ('butt', T('שן מסור', 'Buttress'), '7° / 45°', T('עומס בכיוון אחד', 'load in one direction')),
             ('sq', T('מרובעת', 'Square'), T('דפנות ניצבות', 'square flanks'), T('הנעה, יעילות גבוהה', 'power transmission'))]
    return '<div class="ct-grid">' + ''.join('<div class="ct">%s<b>%s · %s</b>%s</div>' % (mini(k), n, lr(ang), d) for k, n, ang, d in items) + '</div>'


def making_fig():
    def m(kind):
        o = ['<svg class="dg-mini" viewBox="0 0 110 80" aria-hidden="true">']
        if kind == 'cut':
            o.append('<rect class="m-work" x="5" y="10" width="45" height="64"/><rect class="m-work" x="60" y="10" width="45" height="64"/>')
            o.append('<rect class="m-tool" x="44" y="2" width="22" height="70"/>')
            for y in range(14, 70, 8): o.append('<path class="m-tool3" d="M44,%d l-6,4 l6,4z M66,%d l6,4 l-6,4z"/>' % (y, y))
            o.append('<path class="m-chip" d="M30,60 q6,-8 12,0 q-4,6 -12,0z"/>')
        elif kind == 'form':
            o.append('<rect class="m-work" x="5" y="10" width="45" height="64"/><rect class="m-work" x="60" y="10" width="45" height="64"/>')
            o.append('<rect class="m-tool" x="44" y="2" width="22" height="70" rx="3"/>')
            for y in range(14, 70, 8): o.append('<path class="m-work" d="M44,%d q-5,4 0,8 M66,%d q5,4 0,8" fill="none"/>' % (y, y))
        elif kind == 'roll':
            o.append('<rect class="m-tool" x="4" y="6" width="26" height="68"/><rect class="m-tool" x="80" y="6" width="26" height="68"/>')
            o.append('<rect class="m-work" x="38" y="6" width="34" height="68" rx="4"/>')
            for y in range(10, 72, 7): o.append('<line class="m-helix s0" x1="38" y1="%d" x2="72" y2="%d"/>' % (y + 4, y))
            o.append('<path class="m-arrowhead" d="M30,40 l-8,-5 v10z M80,40 l8,-5 v10z"/>')
        else:  # single point
            o.append('<rect class="m-work" x="5" y="22" width="100" height="40" rx="3"/>')
            for x in range(10, 100, 10): o.append('<path class="m-work" d="M%d,22 l5,8 l5,-8" fill="var(--card)"/>' % x)
            o.append('<path class="m-tool" d="M58,2 L66,30 L74,2z"/>')
            o.append('<path class="m-arrow" d="M80,10 L100,10"/><path class="m-arrowhead" d="M100,10 l-8,-4 v8z"/>')
        o.append('</svg>')
        return ''.join(o)
    items = [('cut', T('מברז חותך', 'Cutting tap'), T('מסיר שבבים. מברז עם חוד ספירלי דוחף אותם קדימה (חור עובר), ומברז עם חריצים ספירליים מעלה אותם החוצה (חור עיוור).', 'Removes chips: a spiral point tap pushes them ahead (through hole), a spiral flute tap lifts them out (blind hole).')),
             ('form', T('מברז מעצב', 'Forming tap'), T('בלי שבבים: דוחק את החומר לצורת השן. מתאים לחומרים רקיעים, ודורש קדח גדול יותר ממברז חותך.', 'No chips: displaces the material into the thread. Suits ductile materials and needs a larger hole than a cutting tap.')),
             ('roll', T('גלגול הברגה', 'Thread rolling'), T('שתי תבניות לוחצות את הגלם לצורת ההברגה. הסיבים לא נחתכים, ולכן ההברגה חזקה יותר בעייפות.', 'Two dies press the blank into the thread. Grain is not cut, so the thread resists fatigue better.')),
             ('sp', T('חריטת הברגה', 'Single-point turning'), T('סכין אחת בצורת השן, כמה מעברים בעומק עולה, בהזנה של צעד אחד לסיבוב.', 'One tool of the thread form, several passes of growing depth, fed one pitch per revolution.'))]
    return '<div class="ct-grid">' + ''.join('<div class="ct">%s<b>%s</b>%s</div>' % (m(k), n, d) for k, n, d in items) + '</div>'


def threads_tab():
    h = ['<div id="thr-figs" class="thr-sec"><div class="dg-col">']
    h.append(card(T('פרופיל הברגה מטרית ISO', 'ISO metric thread profile'), thread_profile() +
        '<div class="dg-leg"><span><b>d</b> ' + T('קוטר חיצוני (נומינלי)', 'major (nominal) diameter') + '</span><span><b>d₂</b> ' + T('קוטר פסיעה', 'pitch diameter') +
        '</span><span><b>d₁</b> ' + T('קוטר ליבה', 'minor diameter') + '</span><span><b>P</b> ' + T('צעד', 'pitch') + '</span><span><b>H</b> ' + T('גובה המשולש היסודי', 'height of the fundamental triangle') + '</span></div>' +
        p('הדפנות פתוחות ב-' + lr('60°') + '. מהמשולש היסודי נחתכים ' + lr('H/8') + ' בפסגה ו-' + lr('H/4') + ' בשורש, ולכן ההפרש בין הקוטר החיצוני לקוטר הליבה הוא ' + lr('1.0825·P') + ' ועומק השן ' + lr('0.54125·P') + '. בקוטר הפסיעה רוחב השן שווה לרוחב הרווח.',
          'The flanks are 60° apart. H/8 is cut off the crest and H/4 off the root of the fundamental triangle, so the major and minor diameters differ by 1.0825·P and the thread depth is 0.54125·P. At the pitch diameter the tooth and the gap are equally wide.') +
        src('זווית ' + lr('60°') + ', החיתוך של ' + lr('1/8') + ' ו-' + lr('1/4') + ' מגובה המשולש, ' + lr('1.0825·P') + ' ו-' + lr('0.54125·P') + ' לפי ' + a('https://en.wikipedia.org/wiki/ISO_metric_screw_thread', 'ויקיפדיה, ISO metric screw thread') + ' (ISO 68-1).',
            'the 60° angle, the 1/8 and 1/4 truncation of the triangle height, 1.0825·P and 0.54125·P per ' + a('https://en.wikipedia.org/wiki/ISO_metric_screw_thread', 'Wikipedia, ISO metric screw thread') + ' (ISO 68-1).')))
    h.append(card(T('צעד, הליכה והתחלות', 'Pitch, lead and starts'), lead_fig() +
        p('<b>צעד (P)</b> הוא המרחק בין שתי שיניים סמוכות. <b>הליכה (L)</b> היא כמה הבורג מתקדם בסיבוב אחד: ' + lr('L = n·P') + ', כש-n הוא מספר ההתחלות. בהברגה שמאלית הבורג נכנס בסיבוב נגד כיוון השעון.',
          '<b>Pitch (P)</b> is the distance between neighbouring threads. <b>Lead (L)</b> is how far the screw advances in one turn: L = n·P, where n is the number of starts. A left-hand thread goes in when turned counter-clockwise.')))
    h.append(card(T('צורות הברגה', 'Thread forms'), forms_fig() +
        src('זווית הדפנות: מטרית ' + lr('60°') + ' (' + a('https://en.wikipedia.org/wiki/ISO_metric_screw_thread', 'ויקיפדיה') + '); ויטוורת׳ ' + lr('55°') + ' עם פסגה מעוגלת (' + a('https://en.wikipedia.org/wiki/British_Standard_Whitworth', 'ויקיפדיה') + '); ACME ' + lr('29°') + ' וטרפזית ' + lr('30°') + ' (' + a('https://en.wikipedia.org/wiki/Trapezoidal_thread_form', 'ויקיפדיה') + '); שן מסור ' + lr('7°/45°') + ' לפי ASME B1.9 (בטבלה בלשונית "מיוחדות"). השרטוטים מראים צורה ולא קנה מידה.',
            'flank angles: metric 60° (' + a('https://en.wikipedia.org/wiki/ISO_metric_screw_thread', 'Wikipedia') + '); Whitworth 55° with rounded crests (' + a('https://en.wikipedia.org/wiki/British_Standard_Whitworth', 'Wikipedia') + '); ACME 29° and trapezoidal 30° (' + a('https://en.wikipedia.org/wiki/Trapezoidal_thread_form', 'Wikipedia') + '); buttress 7°/45° per ASME B1.9 (table in the "Special" tab). The drawings show shape, not scale.')))
    h.append(card(T('איך מייצרים הברגה', 'How threads are made'), making_fig()))
    if getattr(B, 'THR_EXTRA_FIGS', None):  # batch 17 adds its thread drawings here
        h.append(B.THR_EXTRA_FIGS())
    h.append('<div class="machine-card" data-fig="thr-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: קוטר קידוח להברזה', 'Worked example: tap drill size') + '</div>' +
             p('מכניסים קוטר וצעד (או מספר חוטים לאינץ׳) ומקבלים את קוטר הקידוח המקורב, את קוטר הליבה הבסיסי ואת עומק השן.', 'Enter a diameter and a pitch (or threads per inch) to get the approximate tap drill, the basic minor diameter and the thread depth.') +
             '<div class="ex-in"><label>' + T('קוטר נומינלי D (מ"מ)', 'Nominal diameter D (mm)') + '<input data-ex="d" type="number" value="10" step="0.5" min="1" inputmode="decimal"></label>' +
             '<label>' + T('צעד P (מ"מ)', 'Pitch P (mm)') + '<input data-ex="p" type="number" value="1.5" step="0.05" min="0.2" inputmode="decimal"></label>' +
             '<label>' + T('או חוטים לאינץ׳ (TPI)', 'or threads per inch (TPI)') + '<input data-ex="tpi" type="number" value="" step="1" min="2" inputmode="decimal" placeholder="—"></label>' +
             '<label>' + T('מספר התחלות', 'Number of starts') + '<input data-ex="n" type="number" value="1" step="1" min="1" max="6" inputmode="numeric"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('P = 25.4/TPI (הגדרת האינץ׳); קידוח ≈ D − P כקירוב, ו-D − 1.0825·P קוטר הליבה הבסיסי, לפי ' + a('https://en.wikipedia.org/wiki/ISO_metric_screw_thread', 'ויקיפדיה, ISO metric screw thread') + '. הקידוח הסופי נלקח מטבלת יצרן המברז, לפי סוג המברז והחומר.',
                 'P = 25.4/TPI (definition of the inch); drill ≈ D − P as an approximation, and D − 1.0825·P the basic minor diameter, per ' + a('https://en.wikipedia.org/wiki/ISO_metric_screw_thread', 'Wikipedia, ISO metric screw thread') + '. The final drill comes from the tap maker\'s table, by tap type and material.') + '</div>')
    if getattr(B, 'THR_EXTRA_EX', None):  # batch 17 worked examples after the tap-drill example
        h.append(B.THR_EXTRA_EX())
    h.append('</div></div>')
    return bidi_he(B.svg_text_fix(''.join(h)))


# ================================================================ TOLERANCES
# Ø40 (range 30–50): H7 per Miki Pulley JIS B 0401 list; shafts per the Misumi table (rows 30–40 and 40–50)
FITS40 = {'H7': (25, 0), 'g6': (-9, -25), 'h6': (0, -16), 'k6': (18, 2), 'p6': (42, 26)}


def tol_zone_fig():
    W, Hh = 440, 300
    y0 = 160                       # zero line
    sc = 2.6                       # px per µm
    Y = lambda um: y0 - um * sc
    o = [svg_open(W, Hh, 'tz', T('שדות סובלנות סביב קו האפס, קוטר 40', 'Tolerance zones about the zero line, Ø40'))]
    o.append('<rect class="m-work" x="20" y="%s" width="400" height="%s" opacity=".35"/>' % (f(y0), f(Hh - y0 - 20)))
    o.append('<line class="dg-ln" x1="20" y1="%d" x2="420" y2="%d"/>' % (y0, y0))
    o.append(text(24, y0 + 16, T('קו האפס = מידה נומינלית Ø40', 'zero line = nominal size Ø40'), 'dg-lab'))
    zones = [('H7', 80, 'hole'), ('g6', 175, 'cl'), ('h6', 235, 'cl'), ('k6', 295, 'tr'), ('p6', 355, 'in')]
    for name, x, kind in zones:
        up, lo = FITS40[name]
        cls = 'tz-hole' if kind == 'hole' else 'tz-shaft'
        o.append('<rect class="%s" x="%d" y="%s" width="44" height="%s"/>' % (cls, x, f(Y(up)), f((up - lo) * sc)))
        o.append(text(x + 22, Y(up) - 6, name, 'dg-name', 'middle'))
        o.append(text(x + 48, Y(up) + 4, ('+' if up > 0 else '') + str(up), 'dg-ax'))
        o.append(text(x + 48, Y(lo) + 4, ('+' if lo > 0 else '') + str(lo), 'dg-ax'))
    o.append(text(110, 285, T('חור', 'hole'), 'dg-lab', 'middle'))
    for x, he, en in ((205, 'מרווח', 'clearance'), (317, 'מעבר', 'transition'), (377, 'לחץ', 'interference')):
        o.append(text(x, 285, T(he, en), 'dg-lab', 'middle'))
    o.append(text(220, 18, T('סטיות במיקרומטר (µm)', 'deviations in micrometres (µm)'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def fit_types_fig():
    def m(kind):
        o = ['<svg class="dg-mini" viewBox="0 0 110 70" aria-hidden="true">']
        o.append('<rect class="m-work" x="5" y="5" width="100" height="60" rx="4"/>')
        r = {'cl': 20, 'tr': 23, 'in': 26}[kind]
        o.append('<circle cx="55" cy="35" r="23" fill="var(--card)" stroke="var(--muted)"/>')
        o.append('<circle cx="55" cy="35" r="%d" class="tz-shaftc"/>' % r)
        if kind == 'in':
            o.append('<circle cx="55" cy="35" r="23" fill="none" stroke="var(--red)" stroke-width="1.6" stroke-dasharray="3 2"/>')
        o.append('</svg>')
        return ''.join(o)
    items = [('cl', T('כוננות חופשית', 'Clearance fit'), T('הציר תמיד קטן מהחור: תמיד יש מרווח.', 'The shaft is always smaller than the hole: there is always a gap.')),
             ('tr', T('כוננות מעבר', 'Transition fit'), T('לפי המידות בפועל יוצא מרווח קטן או לחץ קטן.', 'Depending on the actual sizes, a small gap or a small interference.')),
             ('in', T('כוננות לחץ', 'Interference fit'), T('הציר תמיד גדול מהחור: מרכיבים בלחיצה או בחימום.', 'The shaft is always larger than the hole: assembled by pressing or heating.'))]
    return '<div class="ct-grid">' + ''.join('<div class="ct">%s<b>%s</b>%s</div>' % (m(k), n, d) for k, n, d in items) + '</div>'


def stack_fig():
    o = [svg_open(440, 170, 'stk', T('שרשרת מידות במכלול', 'Dimension chain in an assembly'))]
    o.append('<rect class="m-work" x="20" y="30" width="400" height="80" rx="3"/>')
    o.append('<rect fill="var(--card)" stroke="var(--muted)" x="40" y="45" width="360" height="50"/>')
    xs = [40, 150, 230, 380]
    names = ['A', 'B', 'C']
    for i in range(3):
        o.append('<rect class="tz-part p%d" x="%d" y="50" width="%d" height="40"/>' % (i, xs[i], xs[i + 1] - xs[i] - 2))
        o.append(text((xs[i] + xs[i + 1]) / 2, 75, names[i], 'dg-lab dark', 'middle'))
        o.append('<line class="m-dim" x1="%d" y1="125" x2="%d" y2="125"/>' % (xs[i], xs[i + 1] - 2))
        o.append(text((xs[i] + xs[i + 1]) / 2, 140, names[i], 'dg-ax', 'middle'))
    o.append('<line class="m-dim" x1="40" y1="20" x2="400" y2="20"/>')
    o.append(text(220, 15, T('L חלל המכלול', 'L housing'), 'dg-ax', 'middle'))
    o.append('<rect class="tz-gap" x="378" y="50" width="22" height="40"/>')
    o.append(text(389, 160, T('מרווח', 'gap'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def tol_tab():
    h = ['<div id="tol-figs" class="tol-sec"><div class="dg-col">']
    h.append(card(T('שדות סובלנות וקו האפס', 'Tolerance zones and the zero line'), tol_zone_fig() +
        p('כל שדה הוא מלבן בין הסטייה העליונה לתחתונה. החור H7 מתחיל בקו האפס (סטייה תחתונה 0) ועולה ' + lr('25 µm') + '. האות של הציר קובעת את מקום השדה שלו (הסטייה היסודית), והמספר את רוחבו. ציר מתחת לחור נותן מרווח, ציר מעליו נותן לחץ, וציר שחופף לחור נותן כוננות מעבר.',
          'Each zone is a band between the upper and lower deviation. Hole H7 starts on the zero line (lower deviation 0) and rises 25 µm. The shaft\'s letter sets where its zone sits (the fundamental deviation) and the number sets its width. A shaft below the hole gives clearance, above it interference, and an overlap a transition fit.') +
        src('ערכי H7 לקוטר ' + lr('30–50') + ' לפי ' + a('https://www.mikipulley.co.jp/en/resources/standards-fitting-tolerances', 'Miki Pulley, JIS B 0401') + ' (זהה ל-ISO 286); g6, h6, k6, p6 לפי טבלת ' + a('https://www.scribd.com/document/56167012/Tolerance-Chart', 'Misumi, Tolerance chart') + ' (טווח ' + lr('30–40') + ' ו-' + lr('40–50') + '). השדות משורטטים בקנה מידה.',
            'H7 values for 30–50 per ' + a('https://www.mikipulley.co.jp/en/resources/standards-fitting-tolerances', 'Miki Pulley, JIS B 0401') + ' (identical to ISO 286); g6, h6, k6, p6 per the ' + a('https://www.scribd.com/document/56167012/Tolerance-Chart', 'Misumi tolerance chart') + ' (ranges 30–40 and 40–50). The zones are drawn to scale.')))
    h.append(card(T('שלושה סוגי כוננות', 'Three kinds of fit'), fit_types_fig()))
    opts = ''.join('<option value="%s"%s>H7/%s</option>' % (k, ' selected' if k == 'g6' else '', k) for k in ('g6', 'h6', 'k6', 'p6'))
    h.append('<div class="machine-card" data-fig="fit-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: כוננות בקוטר 40', 'Worked example: a fit at Ø40') + '</div>' +
             p('בוחרים ציר, ומקבלים את גבולות החור והציר, את המרווח או הלחץ הגדולים והקטנים ביותר, ואת סוג הכוננות.', 'Pick a shaft to get the hole and shaft limits, the largest and smallest clearance or interference, and the kind of fit.') +
             '<div class="ex-in"><label>' + T('כוננות', 'Fit') + '<select data-ex="fit">' + opts + '</select></label></div><div data-ex="out" aria-live="polite"></div>' +
             src('כמו בשרטוט למעלה. מרווח מרבי = גבול עליון של החור פחות גבול תחתון של הציר; מרווח מזערי = גבול תחתון של החור פחות גבול עליון של הציר; מספר שלילי הוא לחץ.',
                 'as in the drawing above. Maximum clearance = hole upper limit minus shaft lower limit; minimum clearance = hole lower limit minus shaft upper limit; a negative number is interference.') + '</div>')
    h.append('<div class="machine-card" data-fig="stack-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: שרשרת סובלנות', 'Worked example: tolerance stack-up') + '</div>' + stack_fig() +
             p('שלושה חלקים בתוך חלל. המרווח הוא ' + lr('L − A − B − C') + '. במקרה הגרוע ביותר הסובלנויות מתחברות, ובשיטה הסטטיסטית (RSS) מחברים את ריבועיהן.', 'Three parts inside a housing. The gap is L − A − B − C. In the worst case the tolerances add; the statistical method (RSS) adds their squares.') +
             '<div class="ex-in">' + ''.join('<label>%s<input data-ex="%s" type="number" value="%s" step="0.01" inputmode="decimal"></label>' % (lab, k, v) for lab, k, v in (
                 (T('L (מ"מ)', 'L (mm)'), 'l', '50'), (T('± סובלנות L', '± tol. L'), 'tl', '0.05'), ('A', 'a', '20'), (T('± A', '± A'), 'ta', '0.10'),
                 ('B', 'b', '15'), (T('± B', '± B'), 'tb', '0.05'), ('C', 'c', '14.5'), (T('± C', '± C'), 'tc', '0.08'))) + '</div><div data-ex="out" aria-live="polite"></div>' +
             src('נוסחת המקרה הגרוע וה-RSS כמו בלשונית "שרשראות סובלנות" בדף הזה. המידות והסובלנויות הן ערכי הדגמה. RSS מניח פיזור נורמלי ובלתי תלוי של כל מידה.',
                 'the worst-case and RSS formulas as in the "Stack-ups" tab on this page. The sizes and tolerances are demo values. RSS assumes each size varies normally and independently.') + '</div>')
    if getattr(B, 'TOL_EXTRA_FIGS', None):  # batch 22 tolerance drawings and examples
        h.append(B.TOL_EXTRA_FIGS())
    h.append('</div></div>')
    return bidi_he(B.svg_text_fix(''.join(h)))


# ================================================================ SURFACE
def profile_fig():
    W, Hh = 440, 330
    o = [svg_open(W, Hh, 'prf', T('צורה, גליות וחספוס, ומדדי Ra ו-Rz', 'Form, waviness and roughness, and the Ra and Rz measures'))]
    import random
    rnd = random.Random(7)
    xs = [20 + i * 2 for i in range(201)]
    rough = []
    v = 0
    for i, x in enumerate(xs):
        v = 0.55 * v + rnd.uniform(-1, 1)
        rough.append(v)
    # rows: measured, waviness, roughness
    def poly(ys, y0, k):
        return ' '.join('%s,%s' % (f(x), f(y0 - k * yy)) for x, yy in zip(xs, ys))
    wav = [6 * math.sin((x - 20) / 400 * 2 * math.pi * 2.2) for x in xs]
    form = [-0.04 * (x - 220) ** 2 / 220 + 8 for x in xs]
    meas = [fm + wv + 2.2 * r for fm, wv, r in zip(form, wav, rough)]
    o.append(text(430, 34, T('פרופיל שנמדד', 'measured profile'), 'dg-lab', 'end'))
    o.append('<polyline class="pr-meas" points="%s"/>' % poly(meas, 70, 2.2))
    o.append(text(430, 100, T('גליות (אחרי סינון החספוס)', 'waviness (roughness filtered out)'), 'dg-lab', 'end'))
    o.append('<polyline class="pr-wav" points="%s"/>' % poly(wav, 130, 2.2))
    # roughness with mean line and Ra shading
    y0 = 240; k = 12
    o.append(text(430, 182, T('חספוס: Ra ממוצע הסטיות מהקו האמצעי', 'roughness: Ra is the mean deviation from the mean line'), 'dg-lab', 'end'))
    area = 'M20,%d ' % y0 + ' '.join('L%s,%s' % (f(x), f(y0 - k * r)) for x, r in zip(xs, rough)) + ' L420,%d Z' % y0
    o.append('<path class="pr-ra" d="%s"/>' % area)
    o.append('<polyline class="pr-rough" points="%s"/>' % poly(rough, y0, k))
    o.append('<line class="dg-dash" x1="20" y1="%d" x2="420" y2="%d"/>' % (y0, y0))
    # 5 sampling lengths, Rz pieces
    seg = 400 / 5
    for s in range(5):
        a0, a1 = int(s * 40), int((s + 1) * 40)
        part = rough[a0:a1 + 1]
        mx, mn = max(part), min(part)
        xm = 20 + s * seg
        o.append('<line class="dg-grid" x1="%s" y1="200" x2="%s" y2="290"/>' % (f(xm), f(xm)))
        xc = xm + seg / 2
        o.append('<line class="pr-rz" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(xc), f(y0 - k * mx), f(xc), f(y0 - k * mn)))
        o.append(text(xc, 300, 'Rz%d' % (s + 1), 'dg-ax', 'middle'))
    o.append('<line class="dg-grid" x1="420" y1="200" x2="420" y2="290"/>')
    o.append('<line class="m-dim" x1="20" y1="312" x2="100" y2="312"/>')
    o.append(text(60, 326, T('אורך דגימה λc', 'sampling length λc'), 'dg-ax', 'middle'))
    o.append('<line class="m-dim" x1="20" y1="318" x2="420" y2="318"/>')
    o.append(text(260, 326, T('אורך הערכה = 5 אורכי דגימה', 'evaluation length = 5 sampling lengths'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def lay_fig():
    def m(kind):
        o = ['<svg class="dg-mini" viewBox="0 0 80 64" aria-hidden="true"><rect class="m-work" x="4" y="4" width="72" height="56" rx="3"/>']
        if kind == '=':
            for y in range(10, 60, 6): o.append('<line class="m-feedmark" x1="6" y1="%d" x2="74" y2="%d"/>' % (y, y))
        elif kind == '⊥':
            for x in range(10, 76, 6): o.append('<line class="m-feedmark" x1="%d" y1="6" x2="%d" y2="58"/>' % (x, x))
        elif kind == 'X':
            for d in range(-60, 80, 8):
                o.append('<line class="m-feedmark" x1="%d" y1="6" x2="%d" y2="58"/>' % (d, d + 52))
                o.append('<line class="m-feedmark" x1="%d" y1="58" x2="%d" y2="6"/>' % (d, d + 52))
        elif kind == 'M':
            rnd = __import__('random').Random(3)
            for _ in range(40):
                x, y = rnd.uniform(8, 72), rnd.uniform(8, 56); a_ = rnd.uniform(0, 3.14)
                o.append('<line class="m-feedmark" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(x), f(y), f(x + 6 * math.cos(a_)), f(y + 6 * math.sin(a_))))
        elif kind == 'C':
            for r in range(4, 30, 4): o.append('<circle cx="40" cy="32" r="%d" fill="none" class="m-feedmark"/>' % r)
        elif kind == 'R':
            for ang in range(0, 360, 15):
                o.append('<line class="m-feedmark" x1="40" y1="32" x2="%s" y2="%s"/>' % (f(40 + 34 * math.cos(math.radians(ang))), f(32 + 30 * math.sin(math.radians(ang)))))
        o.append('<rect x="4" y="4" width="72" height="56" rx="3" fill="none" stroke="var(--muted)"/></svg>')
        return ''.join(o)
    items = [('=', T('מקביל לקו ההיטל', 'parallel to the view plane')), ('⊥', T('ניצב לקו ההיטל', 'perpendicular to the view plane')),
             ('X', T('צולב, בשני כיוונים', 'crossed, two directions')), ('M', T('ללא כיוון', 'multidirectional')),
             ('C', T('מעגלי סביב המרכז', 'circular about the centre')), ('R', T('רדיאלי מהמרכז', 'radial from the centre'))]
    return '<div class="ct-grid">' + ''.join('<div class="ct">%s<b>%s</b>%s</div>' % (m(k), lr(k), d) for k, d in items) + '</div>'


def symbol_fig():
    o = [svg_open(440, 170, 'sym', T('מבנה סימן טיב השטח בשרטוט', 'Anatomy of the surface texture symbol'))]
    o.append('<polyline class="dg-ln" points="120,120 140,150 190,40 360,40"/>')
    o.append('<line class="dg-ln" x1="120" y1="120" x2="170" y2="120"/>')
    o.append('<line class="dg-dash" x1="20" y1="150" x2="420" y2="150"/>')
    for x, y, lab in ((210, 34, 'a'), (210, 62, 'b'), (300, 34, 'c'), (182, 116, 'd'), (104, 116, 'e')):
        o.append('<circle cx="%d" cy="%d" r="10" class="sym-slot"/>' % (x, y - 4))
        o.append(text(x, y, lab, 'dg-name', 'middle'))
    o.append(text(220, 166, T('המשטח', 'the surface'), 'dg-ax', 'middle'))
    o.append('</svg>')
    leg = ('<div class="dg-leg"><span><b>a</b> ' + T('דרישה ראשונה, למשל Ra 1.6', 'first requirement, e.g. Ra 1.6') + '</span><span><b>b</b> ' + T('דרישה שנייה', 'second requirement') +
           '</span><span><b>c</b> ' + T('תהליך ייצור', 'manufacturing method') + '</span><span><b>d</b> ' + T('כיוון סימני העיבוד', 'lay') + '</span><span><b>e</b> ' + T('תוספת עיבוד', 'machining allowance') + '</span></div>')
    return ''.join(o) + leg


def surface_tab():
    h = ['<div id="srf-figs" class="srf-sec"><div class="dg-col">']
    h.append(card(T('צורה, גליות וחספוס', 'Form, waviness and roughness'), profile_fig() +
        p('מכשיר המדידה רושם פרופיל אחד, ומסננים מפרידים בו בין צורה (סטייה ארוכה), גליות וחספוס (סטייה קצרה). <b>Ra</b> הוא ממוצע הערכים המוחלטים של הסטיות מהקו האמצעי. <b>Rz</b> הוא ממוצע הגובה מפסגה לעמק בחמשת אורכי הדגימה. שריטה עמוקה אחת כמעט לא משנה את Ra, אבל משנה את Rz.',
          'The instrument records one profile, and filters split it into form (long wavelength), waviness and roughness (short wavelength). <b>Ra</b> is the mean of the absolute deviations from the mean line. <b>Rz</b> is the mean peak-to-valley height over the five sampling lengths. One deep scratch barely moves Ra but does move Rz.') +
        src('הגדרות Ra ו-Rz ואורך ההערכה של חמישה אורכי דגימה לפי ISO 4287 / ISO 21920-2, כפי שמובאים בטבלת λc בלשונית "מדידה" בדף הזה. הפרופיל עצמו משורטט להמחשה.',
            'the Ra and Rz definitions and the five-sampling-length evaluation length per ISO 4287 / ISO 21920-2, as in the λc table in the "Measurement" tab on this page. The profile itself is illustrative.')))
    h.append(card(T('כיווני סימני עיבוד (Lay)', 'Lay directions'), lay_fig() + src('סמלי הכיוון לפי ISO 1302 / ASME Y14.36, כמו בלשונית "סימנים בשרטוט".', 'lay symbols per ISO 1302 / ASME Y14.36, as in the "Drawing symbols" tab.')))
    h.append(card(T('סימן טיב שטח בשרטוט', 'The surface texture symbol'), symbol_fig() + src('מיקומי הדרישות בסימן לפי ISO 1302, כמו בלשונית "סימנים בשרטוט".', 'requirement positions per ISO 1302, as in the "Drawing symbols" tab.')))
    h.append('<div class="machine-card" data-fig="srf-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: חספוס מהזנה ומרדיוס, וגובה גלים בכרסום', 'Worked example: roughness from feed and radius, and scallop height') + '</div>' +
             p('בחריטה, כל סיבוב משאיר קשת של רדיוס החוד, והפסגות ביניהן הן החספוס התיאורטי. בכרסום בכרסומת כדורית, הצעד בין מעברים משאיר רכסים.', 'In turning, each revolution leaves an arc of the nose radius, and the peaks between them are the theoretical roughness. In ball-nose milling, the stepover between passes leaves ridges.') +
             '<div class="ex-in"><label>' + T('הזנה f (מ"מ לסיבוב)', 'Feed f (mm/rev)') + '<input data-ex="f" type="number" value="0.15" step="0.01" min="0.01" inputmode="decimal"></label>' +
             '<label>' + T('רדיוס חוד r (מ"מ)', 'Nose radius r (mm)') + '<input data-ex="r" type="number" value="0.8" step="0.1" min="0.1" inputmode="decimal"></label>' +
             '<label>' + T('רדיוס כרסומת R (מ"מ)', 'Ball radius R (mm)') + '<input data-ex="R" type="number" value="5" step="0.5" min="0.5" inputmode="decimal"></label>' +
             '<label>' + T('צעד ae (מ"מ)', 'Stepover ae (mm)') + '<input data-ex="ae" type="number" value="0.5" step="0.05" min="0.01" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('Rz ≈ f²/(8r) הוא הערך הקינמטי, והחספוס בפועל שווה לו או גדול ממנו, לפי ' + a('https://escholarship.org/content/qt9mp099gw/qt9mp099gw_noSplash_18258fd40840c87d16b1f03d3a55792a.pdf', 'Sata ואחרים, CIRP Annals (UC)') + '; h = R − √(R² − (ae/2)²) והקירוב ' + lr('h ≈ ae²/(8R)') + ' לפי ' + a('https://cms.imcousa.com/wp-content/uploads/2021/01/Adjustments-for-Ball-Nose-Endmills.pdf', 'IMCO, Adjustments for ball nose end mills') + '.',
                 'Rz ≈ f²/(8r) is the kinematic value; the actual roughness equals or exceeds it, per ' + a('https://escholarship.org/content/qt9mp099gw/qt9mp099gw_noSplash_18258fd40840c87d16b1f03d3a55792a.pdf', 'CIRP Annals paper (UC eScholarship)') + '; h = R − √(R² − (ae/2)²) and the approximation h ≈ ae²/(8R) per ' + a('https://cms.imcousa.com/wp-content/uploads/2021/01/Adjustments-for-Ball-Nose-Endmills.pdf', 'IMCO, Adjustments for ball nose end mills') + '.') + '</div>')
    if getattr(B, 'SRF_EXTRA_FIGS', None):  # batch 23 surface drawings
        h.append(B.SRF_EXTRA_FIGS())
    h.append('</div></div>')
    return bidi_he(B.svg_text_fix(''.join(h)))


import re as _re
_HEB = _re.compile('[\u0590-\u05FF]')
_RUN = _re.compile("[A-Za-z0-9Øλµ±√≈][A-Za-z0-9Øλµ±√≈ .,·/²()\\-−+=…%'_|]*[A-Za-z0-9Øλµ²)%]|[A-Za-z0-9Øλ]")


def bidi_he(html):
    """Hebrew only: wrap Latin/number runs in text nodes (not inside svg, tags or existing LRI…PDI) with LRI…PDI."""
    if B.LANG != 'he':
        return html
    out, i = [], 0
    parts = _re.split(r'(<svg.*?</svg>|<[^>]+>)', html, flags=_re.S)
    for part in parts:
        if not part or part.startswith('<'):
            out.append(part); continue
        if not _HEB.search(part):
            out.append(part); continue
        segs = _re.split('(\u2066.*?\u2069)', part)
        out.append(''.join(sg if sg.startswith('\u2066') else _RUN.sub(lambda m: '\u2066' + m.group(0) + '\u2069', sg) for sg in segs))
    return ''.join(out)


CSS2 = '''<style>
.dg-ref2{stroke:var(--blue);stroke-width:1;stroke-dasharray:6 3}
.m-helix{stroke-width:2.2}.m-helix.s0{stroke:var(--orange)}.m-helix.s1{stroke:var(--blue)}
.tz-hole{fill:var(--blue);opacity:.35;stroke:var(--blue)}.tz-shaft{fill:var(--orange);opacity:.45;stroke:var(--orange)}
.tz-shaftc{fill:var(--orange);opacity:.55;stroke:var(--orange)}
.tz-part{stroke:var(--text);stroke-width:1}.tz-part.p0{fill:#8b98a9}.tz-part.p1{fill:#b8c2cf}.tz-part.p2{fill:#6e7b8c}.tz-gap{fill:var(--green);opacity:.35}
.pr-meas{fill:none;stroke:var(--text);stroke-width:1.4}.pr-wav{fill:none;stroke:var(--blue);stroke-width:2}
.pr-rough{fill:none;stroke:var(--orange);stroke-width:1.4}.pr-ra{fill:var(--orange);opacity:.22}.pr-rz{stroke:var(--red);stroke-width:2.4}
.sym-slot{fill:var(--surface);stroke:var(--orange)}
</style>'''


def pages():
    """(page, tab button anchor, section anchor, marker prefix, button html, content builder)"""
    return [
        ('threads', '<button class="thr-tab" onclick="show_thr(\'compare\',this)">', '<div id="thr-iso" class="thr-sec', 'thr',
         lambda: '<button class="thr-tab" onclick="show_thr(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמה', 'Drawings & example'), threads_tab),
        ('tol', '<button class="tol-tab" onclick="showTol(\'calc\',this)">', '<div id="tol-it" class="tol-sec', 'tol',
         lambda: '<button class="tol-tab" onclick="showTol(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), tol_tab),
        ('surface', '<button class="srf-tab" onclick="showSrf(\'defects\',this)">', '<div id="srf-params" class="srf-sec', 'srf',
         lambda: '<button class="srf-tab" onclick="showSrf(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמה', 'Drawings & example'), surface_tab),
    ]
