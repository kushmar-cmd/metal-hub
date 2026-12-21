"""Batch 7: metrology instruments and measurement quality (inspection page, tab "mfigs"); pressure tests, NDT and
mechanical tests (pressure page, tab "figs"). Calculations in figs.js: CALC['gblock-ex'], 'grr-ex', 'unc-ex', 'temp-ex',
'mawp-ex', 'decay-ex', 'ut-ex'."""
import math

B = None


def T(he, en): return B.T(he, en)
def f(x): return B.f(x)
def text(*a, **k): return B.text(*a, **k)
def a(h, l): return B.a(h, l)
def svg_open(w, h, key, title):
    return '<svg class="dg" viewBox="0 0 %d %d" role="img" aria-labelledby="%s-t-%s"><title id="%s-t-%s">%s</title>' % (w, h, key, B.LANG, key, B.LANG, title)
def card(title, body): return '<div class="machine-card"><div class="mc-title" style="color:var(--orange)">%s</div>%s</div>' % (title, body)
def p(he, en): return '<p class="dg-p">' + T(he, en) + '</p>'
def src(he, en): return '<div class="dg-src">' + T('מקורות: ', 'Sources: ') + T(he, en) + '</div>'
def grid(items): return '<div class="ct-grid">' + ''.join('<div class="ct">%s<b>%s</b>%s</div>' % it for it in items) + '</div>'
def mini(w, h, body): return '<svg class="dg-mini" viewBox="0 0 %d %d" aria-hidden="true">%s</svg>' % (w, h, body)
def arrow(x1, y1, x2, y2, cls='m-arrow'):
    ang = math.atan2(y2 - y1, x2 - x1); L = 8
    p1 = (x2 - L * math.cos(ang - 0.4), y2 - L * math.sin(ang - 0.4)); p2 = (x2 - L * math.cos(ang + 0.4), y2 - L * math.sin(ang + 0.4))
    head = 'm-arrowhead' if cls == 'm-arrow' else cls + 'h'
    return '<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/><path class="%s" d="M%s,%s L%s,%s L%s,%s Z"/>' % (cls, f(x1), f(y1), f(x2), f(y2), head, f(x2), f(y2), f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1]))
def line(x1, y1, x2, y2, cls): return '<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (cls, f(x1), f(y1), f(x2), f(y2))
def rect(x, y, w, h, cls, rx=0): return '<rect class="%s" x="%s" y="%s" width="%s" height="%s"%s/>' % (cls, f(x), f(y), f(w), f(h), (' rx="%s"' % f(rx)) if rx else '')
def circ(x, y, r, cls): return '<circle class="%s" cx="%s" cy="%s" r="%s"/>' % (cls, f(x), f(y), f(r))
def poly(pts, cls, closed=False):
    tag = 'polygon' if closed else 'polyline'
    return '<%s class="%s" points="%s"/>' % (tag, cls, ' '.join('%s,%s' % (f(x), f(y)) for x, y in pts))
def path(d, cls): return '<path class="%s" d="%s"/>' % (cls, d)
def inp(he, en, key, val, step='any', mn=None, mx=None):
    lim = (' min="%s"' % mn if mn is not None else '') + (' max="%s"' % mx if mx is not None else '')
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, lim)
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def ex_card(key, title, intro, inputs, source):
    return ('<div class="machine-card" data-fig="%s"><div class="mc-title" style="color:var(--orange)">%s</div>' % (key, title) + intro +
            '<div class="ex-in">' + ''.join(inputs) + '</div><div data-ex="out" aria-live="polite"></div>' + source + '</div>')
def gauss(x0, x1, yb, mu, sig, amp, X):
    """Polygon of a normal curve over [x0,x1] in data units, X maps data to px, baseline yb, peak height amp px."""
    pts = [(X(x0), yb)]
    n = 80
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        pts.append((X(x), yb - amp * math.exp(-0.5 * ((x - mu) / sig) ** 2)))
    pts.append((X(x1), yb))
    return pts




# ================================================================ INSPECTION: METROLOGY
def instr_minis():
    def dial(cx, cy, r):
        o = circ(cx, cy, r, 'm7-face')
        for k in range(20):
            t = 2 * math.pi * k / 20
            r1 = r - (4 if k % 5 == 0 else 2)
            o += line(cx + r1 * math.sin(t), cy - r1 * math.cos(t), cx + (r - 1) * math.sin(t), cy - (r - 1) * math.cos(t), 'm7-tick')
        o += line(cx, cy, cx + (r - 5) * math.sin(0.9), cy - (r - 5) * math.cos(0.9), 'm7-needle') + circ(cx, cy, 1.6, 'm7-hub')
        return o
    def m(kind):
        o = ''
        if kind == 'dial':
            o = dial(55, 26, 20) + rect(52, 46, 6, 14, 'c6-steel') + rect(53.5, 60, 3, 8, 'c6-steel') + rect(20, 68, 70, 4, 'm7-plate')
        elif kind == 'height':
            o = rect(6, 64, 98, 6, 'm7-plate') + rect(14, 56, 26, 8, 'c6-steel') + rect(24, 6, 6, 50, 'c6-steel') + rect(18, 26, 18, 10, 'c6-steel')
            o += path('M36,30 H60 L64,32 L60,34 H36 Z', 'c6-steel') + rect(62, 34, 32, 30, 'q-part')
        elif kind == 'depth':
            o = path('M10,22 H40 V52 H70 V22 H100 V64 H10 Z', 'q-part') + rect(20, 14, 70, 8, 'c6-steel') + rect(53, 22, 4, 30, 'c6-steel')
            o += line(55, 22, 55, 52, 'm-dim') + text(68, 40, 'h', 'dg-name', 'middle')
        elif kind == 'bore':
            o = rect(14, 34, 82, 8, 'q-part') + rect(14, 62, 82, 8, 'q-part') + rect(50, 42, 10, 20, 'c6-steel') + rect(53, 6, 4, 36, 'c6-steel') + dial(55, 14, 9)
            o += circ(55, 43, 2, 'm7-hub') + circ(55, 61, 2, 'm7-hub')
        elif kind == 'snap':
            o = path('M20,10 H90 V64 H74 V24 H36 V64 H20 Z', 'c6-steel') + rect(38, 24, 8, 8, 'm7-go') + rect(64, 24, 8, 14, 'm7-nogo')
            o += circ(55, 50, 10, 'q-part') + text(42, 21, 'GO', 'dg-lab dark', 'middle') + text(68, 21, 'NO', 'dg-lab dark', 'middle')
        elif kind == 'pins':
            for k in range(6):
                w = 3 + k * 1.4; x = 12 + k * 15
                o += rect(x, 10, w, 40, 'c6-steel')
            o += rect(6, 50, 98, 8, 'q-box') + rect(78, 58, 26, 12, 'q-part')
        elif kind == 'feeler':
            for k in range(6):
                ang = -50 + k * 9
                o += '<g transform="rotate(%d 18 54)"><rect class="c6-steel" x="18" y="51" width="84" height="5" rx="2"/></g>' % ang
            o += circ(18, 54, 4, 'm7-hub')
        elif kind == 'radius':
            o = path('M10,66 V30 Q10,14 26,14 H70 V66 Z', 'q-part')
            o += path('M30,62 L30,40 A26,26 0 0,1 56,14 L96,14 L96,62 Z', 'm7-leaf')
        else:
            o = rect(8, 30, 94, 22, 'm7-plate') + path('M20,52 L26,64 L32,52 Z', 'q-box') + path('M78,52 L84,64 L90,52 Z', 'q-box') + path('M49,52 L55,64 L61,52 Z', 'q-box')
            o += line(8, 26, 102, 26, 'dg-dash')
        return mini(110, 74, o)
    return grid([
        (m('dial'), T('שעון מדידה', 'Dial indicator'), T('תנועה קטנה של הבוכנה עוברת דרך מתלה וגלגלי שיניים ומוגדלת לסיבוב של המחוג. מודד הפרש ממקום אפס, לא מידה מוחלטת.', 'A small plunger movement goes through a rack and gears and is magnified into a turn of the needle. It measures a difference from a zero, not an absolute size.')),
        (m('height'), T('מד גובה', 'Height gauge'), T('נע על משטח השיש, שהוא הבסיס של המדידה. ראש המדידה (ורנייה, שעון או מקודד) מראה את הגובה, ואפשר גם לסמן קו בחוד.', 'It slides on the surface plate, which is the datum of the measurement. The head (vernier, dial or encoder) shows the height, and the scriber can also mark a line.')),
        (m('depth'), T('מד עומק', 'Depth gauge'), T('הבסיס יושב על הפנים העליונות והמוט יורד עד הקרקעית. כך מודדים עומק של חריץ, כיס או חור.', 'The base sits on the top face and the rod goes down to the bottom. This measures the depth of a slot, pocket or hole.')),
        (m('bore'), T('מד קדחים', 'Bore gauge'), T('שתי נקודות מגע נגדיות בתוך הקדח, ושעון שמראה את ההפרש ממידת האפס שכוונה על טבעת. מנדנדים ומחפשים את הקריאה הקטנה ביותר.', 'Two opposing contacts inside the bore, and a dial that shows the difference from a zero set on a ring. Rock it and look for the smallest reading.')),
        (m('snap'), T('מד מלקחיים', 'Snap gauge'), T('מד עבור/לא-עבור לקוטר חיצוני: הלסת הראשונה (⁦GO⁩) צריכה לעבור על החלק, והשנייה (⁦NO GO⁩) לא.', 'A go/no-go gauge for an outside diameter: the first jaw (GO) must pass over the part, and the second (NO GO) must not.')),
        (m('pins'), T('פיני מדידה', 'Pin gauges'), T('סט פינים בקטרים מדורגים. הפין הגדול ביותר שנכנס לחור נותן את הקוטר, וזוג פינים משמש כמד עבור/לא-עבור.', 'A set of pins in stepped diameters. The largest pin that enters the hole gives its diameter, and a pair of pins serves as a go/no-go gauge.')),
        (m('feeler'), T('מד מרווחים', 'Feeler gauge'), T('להבים דקים בעוביים מסומנים. מכניסים למרווח עד שמרגישים חיכוך קל, ואפשר לצרף כמה להבים לעובי ביניים.', 'Thin blades of marked thickness. Slide one into the gap until it drags slightly, and stack blades for an intermediate value.')),
        (m('radius'), T('מד רדיוסים', 'Radius gauge'), T('עלה עם קשת ברדיוס ידוע. מצמידים לפינה ומסתכלים אם יש אור בין העלה לחלק.', 'A leaf with an arc of known radius. Hold it to the corner and look for light between leaf and part.')),
        (m('plate'), T('משטח שיש', 'Granite surface plate'), T('המישור שממנו מודדים. נבדק ומכויל למישוריות.', 'The plane that measurements start from. It is checked and calibrated for flatness.'))])


def tir_fig():
    o = [svg_open(440, 196, 'tir', T('בדיקת זריקה וקריאת מחוון כוללת', 'Runout check and total indicator reading'))]
    o.append(path('M14,100 L26,92 V108 Z', 'q-box')); o.append(path('M200,100 L188,92 V108 Z', 'q-box'))
    o.append(rect(26, 82, 162, 36, 'q-part')); o.append('<ellipse class="m7-ecc" cx="107" cy="100" rx="4" ry="22"/>')
    o.append(rect(103, 44, 8, 36, 'c6-steel')); o.append(circ(107, 34, 14, 'm7-face')); o.append(line(107, 34, 116, 26, 'm7-needle'))
    o.append(path('M90,140 A30,10 0 1,0 124,140', 'q-cl')); o.append('<path class="m-arrowhead" d="M124,140 L117,136 L118,143 Z"/>')
    o.append(text(107, 176, T('מסובבים את החלק סיבוב מלא', 'turn the part one full revolution'), 'dg-ax', 'middle'))
    x0, x1, yc, A = 236, 428, 96, 34
    o.append(line(x0, yc, x1, yc, 'dg-dash'))
    pts = [(x0 + (x1 - x0) * i / 80, yc - (A * math.sin(2 * math.pi * i / 80) + 9)) for i in range(81)]
    o.append(poly(pts, 'h6-curve'))
    ymax, ymin = yc - (A + 9), yc - (-A + 9)
    o.append(line(x0, ymax, x1, ymax, 'q-lim')); o.append(line(x0, ymin, x1, ymin, 'q-lim'))
    o.append(line(x1 - 6, ymax, x1 - 6, ymin, 'm-dim')); o.append(text(x1 - 10, yc + 4, 'TIR', 'dg-name', 'end'))
    o.append(text(x0, ymax - 6, 'max', 'dg-ax')); o.append(text(x0, ymin + 14, 'min', 'dg-ax'))
    o.append(text((x0 + x1) / 2, 186, T('קריאת השעון לאורך הסיבוב', 'dial reading over the revolution'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def gblock_fig():
    o = [svg_open(440, 180, 'gbl', T('בניית מידה מבלוקי מדידה', 'Building a length from gauge blocks'))]
    o.append(rect(20, 160, 200, 8, 'm7-plate'))
    blocks = [(25.0, '25'), (14.5, '14.5'), (1.13, '1.13'), (1.005, '1.005')]
    y = 160
    hs = [60, 40, 14, 12]
    for (v, lab), hh in zip(blocks, hs):
        y -= hh
        o.append(rect(70, y, 80, hh, 'c6-steel')); o.append(text(110, y + hh / 2 + 4, lab, 'dg-lab dark', 'middle'))
    o.append(line(164, y, 164, 160, 'm-dim')); o.append(text(170, (y + 160) / 2 + 4, '41.635', 'dg-name'))
    steps = [('41.635 − 1.005 = 40.630', T('מבטלים את ספרת האלפיות', 'clear the thousandths')), ('40.630 − 1.13 = 39.5', T('מבטלים את המאיות', 'clear the hundredths')),
             ('39.5 − 14.5 = 25', T('בלוק מסדרת ⁦0.5⁩', 'a block from the 0.5 series')), ('25', T('בלוק מסדרת ⁦25⁩', 'a block from the 25 series'))]
    for k, (eq, lab) in enumerate(steps):
        yy = 34 + k * 34
        o.append(text(240, yy, eq, 'dg-lab')); o.append(text(240, yy + 15, lab, 'dg-ax'))
    o.append(text(110, 24, T('ארבעה בלוקים, נצמדים זה לזה', 'four blocks, wrung together'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def airgauge_fig():
    o = [svg_open(440, 186, 'air', T('מד אוויר: לחץ חוזר מול מרווח', 'Air gauge: back pressure against clearance'))]
    o.append(rect(10, 40, 40, 24, 'q-box', 3)); o.append(text(30, 56, T('אוויר', 'air'), 'dg-ax', 'middle'))
    o.append(line(50, 52, 100, 52, 'm7-pipe')); o.append(path('M100,44 L112,52 L100,60 Z', 'q-box')); o.append(path('M124,44 L112,52 L124,60 Z', 'q-box'))
    o.append(text(112, 36, T('מצר', 'restrictor'), 'dg-ax', 'middle'))
    o.append(line(124, 52, 236, 52, 'm7-pipe')); o.append(line(170, 52, 170, 34, 'm7-pipe')); o.append(circ(170, 22, 12, 'm7-face')); o.append(line(170, 22, 177, 15, 'm7-needle'))
    o.append(text(190, 18, T('לחץ חוזר', 'back pressure'), 'dg-ax'))
    o.append(line(236, 52, 236, 96, 'm7-pipe'))
    o.append(rect(196, 96, 80, 62, 'q-part')); o.append(rect(212, 96, 48, 62, 'm7-bore'))
    o.append(rect(222, 104, 28, 50, 'c6-steel')); o.append(line(236, 96, 236, 128, 'm7-pipe'))
    o.append(arrow(228, 128, 214, 128, 'm7-jet')); o.append(arrow(244, 128, 258, 128, 'm7-jet'))
    o.append(text(236, 176, T('תקע אוויר בתוך קדח', 'air plug in a bore'), 'dg-lab', 'middle'))
    o.append(text(300, 110, T('מרווח קטן ← לחץ גבוה', 'small gap → high pressure'), 'dg-lab'))
    o.append(text(300, 132, T('מרווח גדול ← לחץ נמוך', 'large gap → low pressure'), 'dg-lab'))
    o.append(text(290, 154, T('משווים לטבעת אב', 'set on a master ring'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def autocoll_fig():
    o = [svg_open(440, 170, 'acl', T('אוטוקולימטור: מדידת זווית בהחזרה', 'Autocollimator: measuring angle by reflection'))]
    o.append(rect(16, 50, 150, 50, 'q-box', 6)); o.append(circ(32, 75, 6, 'm7-lamp')); o.append(line(56, 58, 56, 92, 'm7-reticle'))
    o.append(line(80, 58, 104, 92, 'q-cl')); o.append(path('M140,52 Q150,75 140,98 Q130,75 140,52 Z', 'm7-lens'))
    o.append(rect(86, 104, 44, 10, 'q-box')); o.append(text(108, 128, T('גלאי / עינית', 'detector / eyepiece'), 'dg-ax', 'middle'))
    o.append(line(166, 68, 380, 68, 'm7-beam')); o.append(line(166, 82, 380, 82, 'm7-beam'))
    o.append('<g transform="rotate(-6 390 75)"><rect class="c6-steel" x="386" y="40" width="10" height="70"/></g>')
    o.append(line(380, 75, 166, 97, 'm7-beam2'))
    o.append(text(392, 130, T('מראה על החלק', 'mirror on the part'), 'dg-ax', 'middle'))
    o.append(text(240, 160, T('המראה נטויה ב-⁦θ⁩ ← הקרן חוזרת ב-⁦2θ⁩', 'mirror tilted θ → beam returns at 2θ'), 'dg-lab', 'middle'))
    o.append(text(60, 40, T('מקור אור ושנתות', 'light and reticle'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def interf_fig():
    o = [svg_open(440, 186, 'lif', T('אינטרפרומטר לייזר למדידת מיקום של ציר', 'Laser interferometer measuring an axis position'))]
    o.append(rect(10, 56, 70, 40, 'q-box', 4)); o.append(text(45, 80, T('לייזר', 'laser'), 'dg-lab', 'middle'))
    o.append(line(80, 70, 140, 70, 'm7-beam')); o.append(rect(140, 58, 24, 24, 'm7-bs')); o.append(line(140, 58, 164, 82, 'q-cl'))
    o.append(line(152, 82, 152, 132, 'm7-beam')); o.append(path('M140,132 L164,132 L152,148 Z', 'c6-steel')); o.append(text(176, 146, T('מחזיר קבוע', 'fixed reflector'), 'dg-ax'))
    o.append(line(164, 70, 330, 70, 'm7-beam')); o.append(line(164, 76, 330, 76, 'm7-beam'))
    o.append(path('M330,62 L352,73 L330,84 Z', 'c6-steel')); o.append(rect(330, 88, 80, 16, 'q-part')); o.append(text(370, 122, T('מחזיר נע', 'moving reflector'), 'dg-ax', 'middle'))
    o.append(arrow(340, 40, 400, 40)); o.append(text(370, 32, 'Δx', 'dg-name', 'middle'))
    o.append(line(80, 80, 140, 80, 'm7-beam2')); o.append(text(110, 112, T('ספירת פסים', 'fringe count'), 'dg-ax', 'middle'))
    o.append(text(220, 176, T('כל פס = ⁦λ/2⁩ = ⁦316.4⁩ ננומטר (לייזר הליום-ניאון ⁦632.8⁩ ננומטר)', 'each fringe = λ/2 = 316.4 nm (632.8 nm He-Ne laser)'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def ballbar_fig():
    o = [svg_open(440, 206, 'bbt', T('בדיקת בולבר: מסלול מעגלי והשגיאות שהוא מגלה', 'Ballbar test: a circular path and the errors it reveals'))]
    o.append(circ(100, 104, 70, 'm7-dashc')); o.append(circ(100, 104, 6, 'c6-steel'))
    ang = math.radians(-35); ex, ey = 100 + 70 * math.cos(ang), 104 + 70 * math.sin(ang)
    o.append(line(100, 104, ex, ey, 'm7-bar')); o.append(circ(ex, ey, 7, 'c6-steel'))
    o.append(path('M%s,%s A80,80 0 0,1 %s,%s' % (f(100 + 84 * math.cos(ang - 0.5)), f(104 + 84 * math.sin(ang - 0.5)), f(100 + 84 * math.cos(ang + 0.4)), f(104 + 84 * math.sin(ang + 0.4))), 'm-arrow'))
    o.append(text(100, 200, T('הבולבר מודד שינוי ברדיוס', 'the bar measures the radius change'), 'dg-ax', 'middle'))
    cx, cy, R = 330, 100, 70
    o.append(circ(cx, cy, R, 'm7-dashc'))
    pts = []
    for i in range(181):
        t = 2 * math.pi * i / 180
        r = R + 7 * math.cos(2 * (t - 0.6)) + (6 if abs(math.sin(t)) < 0.07 and math.cos(t) > 0 else 0) + (6 if abs(math.cos(t)) < 0.07 and math.sin(t) > 0 else 0)
        pts.append((cx + r * math.cos(t), cy - r * math.sin(t)))
    o.append(poly(pts, 'h6-curve', True))
    o.append(text(cx, 18, T('מדוד מול מתוכנן (מקווקו)', 'measured vs programmed (dashed)'), 'dg-ax', 'middle'))
    o.append(text(cx + R + 2, cy - 12, T('קפיצה', 'spike'), 'dg-lab'))
    o.append(text(cx, 190, T('אליפסה: ניצבות · קפיצות: היפוך', 'ellipse: squareness · spikes: reversal'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def optical_minis():
    def m(kind):
        if kind == 'tracker':
            o = rect(12, 50, 22, 18, 'q-box') + rect(16, 34, 14, 16, 'c6-steel') + circ(23, 30, 6, 'q-box')
            o += line(27, 28, 86, 20, 'm7-beam') + circ(90, 20, 7, 'c6-steel') + rect(70, 28, 36, 40, 'q-part')
        elif kind == 'scan':
            o = rect(30, 6, 50, 14, 'q-box') + circ(38, 13, 4, 'm7-lamp') + circ(72, 13, 4, 'm7-lamp') + circ(55, 13, 3, 'q-box')
            o += path('M55,20 L20,62 L90,62 Z', 'm7-light') + ''.join(line(26 + k * 10, 62, 26 + k * 10 + 4, 50, 'm7-stripe') for k in range(7)) + rect(24, 52, 62, 14, 'q-part')
        else:
            o = rect(44, 4, 22, 22, 'q-box') + path('M48,26 H62 L60,34 H50 Z', 'c6-steel') + rect(14, 46, 82, 6, 'm7-glass')
            o += rect(40, 38, 30, 8, 'q-part') + path('M30,70 L55,52 L80,70 Z', 'm7-light')
        return mini(110, 74, o)
    return grid([
        (m('tracker'), T('עוקב לייזר', 'Laser tracker'), T('שולח קרן למחזיר בתוך כדור שמצמידים לחלק, ומודד מרחק ושתי זוויות. מתאים לחלקים ולמתקנים גדולים.', 'Sends a beam to a retroreflector inside a ball held on the part, and measures distance and two angles. Suited to large parts and fixtures.')),
        (m('scan'), T('סורק תלת-ממדי', '3D scanner'), T('מקרן מטיל פסים, ומצלמות מחשבות מעיוות הפסים את הצורה בטריאנגולציה. נותן ענן נקודות של כל השטח.', 'A projector casts stripes, and cameras work out the shape from how they bend, by triangulation. It gives a point cloud of the whole surface.')),
        (m('vision'), T('מערכת מדידה אופטית', 'Vision measuring system'), T('מצלמה מעל שולחן זכוכית עם תאורה מלמטה. המערכת מוצאת את קצוות הצללית ומודדת בלי מגע.', 'A camera above a glass stage lit from below. The system finds the edges of the silhouette and measures without contact.'))])


def trace_fig():
    o = [svg_open(440, 236, 'trc', T('שרשרת העקיבות המטרולוגית', 'The metrological traceability chain'))]
    steps = [T('הגדרת המטר ב-⁦SI⁩', 'SI definition of the metre'), T('מכון מטרולוגיה לאומי', 'National metrology institute'), T('מעבדת כיול מוסמכת (⁦ISO/IEC 17025⁩)', 'Accredited lab (ISO/IEC 17025)'),
             T('בלוקי מדידה וטבעות אב במפעל', 'Plant master blocks and rings'), T('מכשיר המדידה ברצפה', 'The shop-floor instrument'), T('המידה על החלק', 'The size on the part')]
    for k, s in enumerate(steps):
        x = 10 + k * 16; y = 18 + k * 36
        o.append(rect(x, y, 210, 28, 'q-box', 4)); o.append(text(x + 105, y + 18, s, 'dg-lab', 'middle'))
        if k < 5: o.append(arrow(x + 105, y + 28, x + 121, y + 36))
        o.append(rect(312, y + 8, 10 + k * 22, 12, 'm7-unc'))
    o.append(text(436, 12, T('אי-הוודאות גדלה בכל שלב', 'uncertainty grows at each step'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


def insp_tab():
    h = ['<div id="insp-mfigs" class="insp-sec"><div class="dg-col">']
    h.append(card(T('מכשירי מדידה ידניים', 'Hand measuring instruments'), instr_minis() +
        src('ויקיפדיה: ' + a('https://en.wikipedia.org/wiki/Indicator_(distance_amplifying_instrument)', '⁦Indicator⁩') + ', ' + a('https://en.wikipedia.org/wiki/Height_gauge', '⁦Height gauge⁩') + ', ' + a('https://en.wikipedia.org/wiki/Calipers', '⁦Calipers⁩') + ', ' + a('https://en.wikipedia.org/wiki/Bore_gauge', '⁦Bore gauge⁩') + ', ' + a('https://en.wikipedia.org/wiki/Go/no-go_gauge', '⁦Go/no-go gauge⁩') + ', ' + a('https://en.wikipedia.org/wiki/Feeler_gauge', '⁦Feeler gauge⁩') + ', ' + a('https://en.wikipedia.org/wiki/Radius_gauge', '⁦Radius gauge⁩') + ', ' + a('https://en.wikipedia.org/wiki/Surface_plate', '⁦Surface plate⁩') + ' (לדוגמה: משטח בדרגה ⁦0⁩ עם סטייה של ⁦3.5⁩ מיקרון בשטח ⁦250×250⁩ מ"מ). השרטוטים סכמטיים.',
            'Wikipedia: ' + a('https://en.wikipedia.org/wiki/Indicator_(distance_amplifying_instrument)', 'Indicator') + ', ' + a('https://en.wikipedia.org/wiki/Height_gauge', 'Height gauge') + ', ' + a('https://en.wikipedia.org/wiki/Calipers', 'Calipers') + ', ' + a('https://en.wikipedia.org/wiki/Bore_gauge', 'Bore gauge') + ', ' + a('https://en.wikipedia.org/wiki/Go/no-go_gauge', 'Go/no-go gauge') + ', ' + a('https://en.wikipedia.org/wiki/Feeler_gauge', 'Feeler gauge') + ', ' + a('https://en.wikipedia.org/wiki/Radius_gauge', 'Radius gauge') + ', ' + a('https://en.wikipedia.org/wiki/Surface_plate', 'Surface plate') + ' (for example a grade 0 plate within 3.5 µm over 250×250 mm). The drawings are schematic.')))
    h.append(card(T('בדיקת זריקה וקריאת מחוון כוללת', 'Runout check and total indicator reading'), tir_fig() +
        p('מסובבים את החלק סביב ציר הייחוס ושעון המדידה נוגע בפני השטח. <b>קריאת המחוון הכוללת</b> (⁦TIR⁩) היא ההפרש בין הקריאה הגבוהה לנמוכה בסיבוב: היא כוללת אי-מרכזיות וגם צורה. דוגמה: קריאות בין ⁦+0.012⁩ ל-⁦−0.006⁩ מ"מ נותנות ⁦TIR = 0.018⁩ מ"מ. בזריקה מעגלית בודקים בכל חתך לבד; בזריקה כוללת מזיזים את השעון לאורך כל המשטח.',
          'The part turns about the datum axis while a dial indicator touches the surface. <b>Total indicator reading</b> (TIR) is the difference between the highest and lowest readings in a turn: it includes eccentricity and form. Example: readings from +0.012 to −0.006 mm give TIR = 0.018 mm. Circular runout checks each section on its own; total runout moves the indicator along the whole surface.') +
        src(a('https://en.wikipedia.org/wiki/Indicator_(distance_amplifying_instrument)', 'ויקיפדיה, ⁦Indicator⁩') + '; זריקה מעגלית וכוללת בלשונית ⁦GD&T⁩ של האתר. הקריאות בדוגמה הן ערכי הדגמה.', a('https://en.wikipedia.org/wiki/Indicator_(distance_amplifying_instrument)', 'Wikipedia, Indicator') + '; circular and total runout in the site\'s GD&T page. The readings are demo values.')))
    h.append(card(T('בלוקי מדידה', 'Gauge blocks'), gblock_fig() +
        p('בלוקים מלוטשים מאוד שנצמדים זה לזה בהחלקה (⁦wringing⁩), ומהם בונים כל מידה. השיטה: מבטלים קודם את הספרה האחרונה, כך שמספר הבלוקים קטן. בסט של ⁦112⁩ בלוקים: ⁦1.0005⁩, ⁦1.001–1.009⁩ בקפיצות ⁦0.001⁩, ⁦1.01–1.49⁩ בקפיצות ⁦0.01⁩, ⁦0.5–24.5⁩ בקפיצות ⁦0.5⁩, ו-⁦25⁩, ⁦50⁩, ⁦75⁩, ⁦100⁩.',
          'Highly lapped blocks that cling together when slid (wringing), from which any length is built. The method: clear the last digit first, which keeps the number of blocks small. A 112-block set holds 1.0005, 1.001–1.009 in 0.001 steps, 1.01–1.49 in 0.01 steps, 0.5–24.5 in 0.5 steps, and 25, 50, 75, 100.') +
        src(a('https://en.wikipedia.org/wiki/Gauge_block', 'ויקיפדיה, ⁦Gauge block⁩') + '; הרכב הסט לפי ' + a('https://penntoolco.com/516-437-26', 'Mitutoyo ⁦516-437-26⁩') + '.', a('https://en.wikipedia.org/wiki/Gauge_block', 'Wikipedia, Gauge block') + '; the set composition per ' + a('https://penntoolco.com/516-437-26', 'Mitutoyo 516-437-26') + '.')))
    h.append(ex_card('gblock-ex', T('דוגמה פתורה: אילו בלוקים לבחור', 'Worked example: which blocks to choose'),
        p('מכניסים את המידה הנדרשת במ"מ, עד ⁦4⁩ ספרות אחרי הנקודה. החישוב בוחר בלוקים מסט של ⁦112⁩, כל בלוק פעם אחת.', 'Enter the length in mm, up to 4 decimals. The calculation picks blocks from a 112-block set, each block once.'),
        [inp('מידה נדרשת (מ"מ)', 'Required length (mm)', 'l', '41.635', 0.0005, 1)],
        src('הסט לפי ' + a('https://penntoolco.com/516-437-26', 'Mitutoyo ⁦516-437-26⁩') + '. יש לפעמים יותר מצירוף אחד; החישוב בוחר את הדרך הרגילה מהספרה האחרונה.', 'the set per ' + a('https://penntoolco.com/516-437-26', 'Mitutoyo 516-437-26') + '. There is sometimes more than one combination; the calculation takes the usual route from the last digit.')))
    h.append(card(T('מד אוויר', 'Air gauge'), airgauge_fig() +
        p('אוויר בלחץ מווסת עובר דרך מצר ויוצא מנחירים בתקע. כשהמרווח לקיר קטן, האוויר יוצא פחות והלחץ החוזר עולה; כשהמרווח גדל, הלחץ יורד. שני נחירים נגדיים מודדים קוטר. זו מדידה משווה: מכוונים על טבעת אב, והמפעיל משפיע פחות מאשר במד קדחים עם שעון.',
          'Regulated air passes a restrictor and leaves through jets in the plug. When the gap to the wall is small, less air escapes and the back pressure rises; when the gap grows, the pressure falls. Two opposing jets measure a diameter. It is a comparative measurement: set on a master ring, and the operator matters less than with a dial bore gauge.') +
        src(a('https://qualitymag.com/articles/97228-air-gaging-basics-the-4-ws', '⁦Quality Magazine⁩, ⁦Air Gaging Basics⁩') + '; ' + a('https://qualitymag.com/articles/85248-air-gaging-gets-better-with-age', '⁦Air Gaging Gets Better with Age⁩') + '; ' + a('https://qualitymag.com/articles/93033-air-gaging', '⁦Air Gaging⁩') + '.', a('https://qualitymag.com/articles/97228-air-gaging-basics-the-4-ws', 'Quality Magazine, Air Gaging Basics') + '; ' + a('https://qualitymag.com/articles/85248-air-gaging-gets-better-with-age', 'Air Gaging Gets Better with Age') + '; ' + a('https://qualitymag.com/articles/93033-air-gaging', 'Air Gaging') + '.')))
    h.append(card(T('אוטוקולימטור', 'Autocollimator'), autocoll_fig() +
        p('המכשיר שולח קרן מקבילה עם שנתות אל מראה על החלק, ומודד כמה הדמות החוזרת זזה. כשהמראה נטויה בזווית ⁦θ⁩, הקרן החוזרת נטויה ב-⁦2θ⁩. כך בודקים ישרות של מסילה (מראה שנעה לאורכה), ניצבות ושטוחות.',
          'The instrument sends a parallel beam carrying a reticle to a mirror on the part, and measures how far the returned image moves. When the mirror tilts by θ, the returned beam tilts by 2θ. This checks the straightness of a guideway (a mirror moved along it), squareness and flatness.') +
        src(a('https://en.wikipedia.org/wiki/Autocollimator', 'ויקיפדיה, ⁦Autocollimator⁩') + ' (מכשיר חזותי מגיע לשנייה אחת של קשת, ⁦4.85⁩ מיקרו-רדיאן).', a('https://en.wikipedia.org/wiki/Autocollimator', 'Wikipedia, Autocollimator') + ' (a visual instrument resolves 1 arcsecond, 4.85 µrad).')))
    h.append(card(T('אינטרפרומטר לייזר', 'Laser interferometer'), interf_fig() +
        p('הקרן מתפצלת: חצי חוזרת ממחזיר קבוע וחצי ממחזיר שזז עם הציר. כשהשתיים נפגשות נוצרים פסי התאבכות, וכל פס שעובר הוא תזוזה של חצי אורך גל. כך מכיילים דיוק מיקום של צירים במכונה ובמכונת מדידה.',
          'The beam splits: half returns from a fixed reflector and half from a reflector that moves with the axis. Where they meet they interfere, and each fringe that passes is a movement of half a wavelength. This is how the positioning accuracy of machine and CMM axes is calibrated.') +
        src('⁦632.8⁩ ננומטר לפי ' + a('https://en.wikipedia.org/wiki/Helium%E2%80%93neon_laser', 'ויקיפדיה, ⁦Helium–neon laser⁩') + '; פס אחד = ⁦λ/2⁩ לפי ' + a('https://en.wikipedia.org/wiki/Self-mixing_laser_interferometry', '⁦Self-mixing interferometry⁩') + '. השרטוט סכמטי.', '632.8 nm per ' + a('https://en.wikipedia.org/wiki/Helium%E2%80%93neon_laser', 'Wikipedia, Helium–neon laser') + '; one fringe = λ/2 per ' + a('https://en.wikipedia.org/wiki/Self-mixing_laser_interferometry', 'Self-mixing interferometry') + '. The drawing is schematic.')))
    h.append(card(T('בדיקת בולבר', 'Ballbar test'), ballbar_fig() +
        p('מוט טלסקופי עם כדור בכל קצה מחובר בין מרכז על השולחן לבין הציר, והמכונה מבצעת מעגל בשני הכיוונים. אם המכונה מושלמת, המעגל המדוד זהה למתוכנן. אליפסה מצביעה על בעיית ניצבות או קנה מידה, וקפיצות קצרות מופיעות בנקודות שבהן ציר הופך כיוון.',
          'A telescopic bar with a ball at each end connects a centre on the table to the spindle, and the machine runs a circle in both directions. If the machine were perfect, the measured circle would match the programmed one. An ellipse points to squareness or scaling, and short spikes appear where an axis reverses.') +
        src(a('https://renishaw.com/resourcecentre/en/download/qc20-w--74856', 'Renishaw ⁦QC20-W⁩') + ' (שני מעגלים, ניתוח לפי ⁦ISO 230-4⁩); צורות הגרף לפי ' + a('https://qualitymag.com/articles/84126-the-ins-and-outs-of-ballbar-calibration', '⁦Quality Magazine⁩') + '. הגרף סכמטי.', a('https://renishaw.com/resourcecentre/en/download/qc20-w--74856', 'Renishaw QC20-W') + ' (two circles, analysis to ISO 230-4); plot shapes per ' + a('https://qualitymag.com/articles/84126-the-ins-and-outs-of-ballbar-calibration', 'Quality Magazine') + '. The plot is schematic.')))
    h.append(card(T('מדידה בלי מגע: עוקב לייזר, סורק ומערכת אופטית', 'Non-contact measurement: tracker, scanner and vision system'), optical_minis() +
        src('עוקב לייזר: מרחק ושתי זוויות לפי ' + a('https://patents.google.com/patent/US9395174', 'פטנט ⁦US 9395174⁩') + '; סורק: ' + a('https://en.wikipedia.org/wiki/3D_scanning', 'ויקיפדיה, ⁦3D scanning⁩') + ' ו-' + a('https://en.wikipedia.org/wiki/Structured_light', '⁦Structured light⁩') + '; מערכת אופטית עם תאורה מלמטה לפי ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9188431', 'פטנט ⁦US 9188431⁩') + '.',
            'laser tracker: distance and two angles per ' + a('https://patents.google.com/patent/US9395174', 'patent US 9395174') + '; scanner: ' + a('https://en.wikipedia.org/wiki/3D_scanning', 'Wikipedia, 3D scanning') + ' and ' + a('https://en.wikipedia.org/wiki/Structured_light', 'Structured light') + '; backlit vision system per ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9188431', 'patent US 9188431') + '.')))
    h.append(card(T('עקיבות מטרולוגית', 'Metrological traceability'), trace_fig() +
        p('מדידה עקיבה היא מדידה שאפשר לקשר אותה להגדרת היחידה דרך שרשרת כיולים מתועדת ורצופה. כל חוליה מוסיפה אי-ודאות, ולכן מכשיר ברצפה תמיד פחות מדויק מהאב שכייל אותו. תעודת כיול בלי אי-ודאות ובלי זיהוי האב לא מראה עקיבות.',
          'A traceable measurement can be related to the definition of the unit through a documented, unbroken chain of calibrations. Each link adds uncertainty, so a shop-floor instrument is always less accurate than the master that calibrated it. A calibration certificate without an uncertainty and without the master\'s identity does not show traceability.') +
        src('ההגדרה לפי ' + a('https://en.wikipedia.org/wiki/Metrological_traceability', 'ויקיפדיה, ⁦Metrology⁩') + '; תפקיד המכון הלאומי לפי ' + a('https://en.wikipedia.org/wiki/Calibration', '⁦Calibration⁩') + '. אורך הפסים בשרטוט סכמטי.', 'the definition per ' + a('https://en.wikipedia.org/wiki/Metrological_traceability', 'Wikipedia, Metrology') + '; the national institute\'s role per ' + a('https://en.wikipedia.org/wiki/Calibration', 'Calibration') + '. The bar lengths are schematic.')))
    h.append(ex_card('grr-ex', T('דוגמה פתורה: חזרתיות ושחזוריות מדידה', 'Worked example: gauge repeatability and reproducibility'),
        p('מכניסים את סטיות התקן מניסוי ⁦R&R⁩: חזרתיות (אותו מפעיל, אותו חלק), שחזוריות (בין מפעילים) ושונות בין החלקים, ואת הסבולת.', 'Enter the standard deviations from an R&R study: repeatability (same operator, same part), reproducibility (between operators) and part-to-part, and the tolerance.'),
        [inp('חזרתיות ⁦σEV⁩ (מ"מ)', 'Repeatability σEV (mm)', 'ev', '0.0020', 0.0001, 0), inp('שחזוריות ⁦σAV⁩ (מ"מ)', 'Reproducibility σAV (mm)', 'av', '0.0012', 0.0001, 0),
         inp('בין חלקים ⁦σPV⁩ (מ"מ)', 'Part-to-part σPV (mm)', 'pv', '0.0090', 0.0001, 0), inp('סבולת כוללת (מ"מ)', 'Total tolerance (mm)', 'tol', '0.10', 0.01, 0)],
        src('⁦%GRR⁩ מתחת ל-⁦10%⁩ טוב, ⁦10–30%⁩ תלוי בשימוש, מעל ⁦30%⁩ צריך לשפר, לפי ' + a('https://www.qualitymag.com/articles/94385-gage-rr-repeatability-and-reproducibility', '⁦Quality Magazine⁩') + '; ⁦ndc = 1.41 × σPV/σGRR⁩, קטוע, ולפחות ⁦5⁩, לפי ' + a('https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/using-the-number-of-distinct-categories-in-a-gage-r-r-study/', 'Minitab') + '. הערכים הם ערכי הדגמה.',
            '%GRR under 10% good, 10–30% depends on the use, over 30% needs improvement, per ' + a('https://www.qualitymag.com/articles/94385-gage-rr-repeatability-and-reproducibility', 'Quality Magazine') + '; ndc = 1.41 × σPV/σGRR, truncated, and at least 5, per ' + a('https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/using-the-number-of-distinct-categories-in-a-gage-r-r-study/', 'Minitab') + '. The values are demo values.')))
    h.append(ex_card('unc-ex', T('דוגמה פתורה: אי-ודאות מדידה ויחס אי-ודאות לבדיקה', 'Worked example: measurement uncertainty and test uncertainty ratio'),
        p('מדידה במיקרומטר. משלבים את רכיבי אי-הוודאות בשורש סכום הריבועים, מכפילים ב-⁦k = 2⁩, ומשווים לסבולת.', 'A micrometer measurement. Combine the uncertainty components by root sum of squares, multiply by k = 2, and compare with the tolerance.'),
        [inp('תעודת כיול ⁦U⁩ (מיקרון, ⁦k=2⁩)', 'Calibration U (µm, k=2)', 'ucal', '2', 0.1, 0), inp('רזולוציה (מיקרון)', 'Resolution (µm)', 'res', '1', 0.1, 0),
         inp('סטיית תקן של חזרות (מיקרון)', 'Repeat std. dev. (µm)', 'rep', '1.5', 0.1, 0), inp('השפעת טמפרטורה, חצי רוחב (מיקרון)', 'Temperature effect, half-width (µm)', 'temp', '1', 0.1, 0),
         inp('סבולת כוללת (מיקרון)', 'Total tolerance (µm)', 'tol', '50', 1, 0)],
        src('שורש סכום הריבועים ו-⁦U = k·u⁩, ⁦k = 2⁩ לכ-⁦95%⁩, לפי ' + a('https://itl.nist.gov/div898/handbook/mpc/section5/mpc57.htm', '⁦NIST/SEMATECH⁩') + '; רכיב בהתפלגות מלבנית מחולק ב-⁦√3⁩ לפי ' + a('https://www.nist.gov/node/767851', '⁦NIST TN 1297⁩, פרק ⁦4⁩') + '; ⁦TUR⁩ = טווח הסבולת חלקי ⁦2U⁩, ולפחות ⁦4:1⁩, לפי ' + a('https://www.isobudgets.com/?p=3347', 'isobudgets') + ' (לפי ⁦ANSI Z540.3⁩) ו-' + a('https://www.nist.gov/node/661216', 'NIST') + '. הערכים הם ערכי הדגמה.',
            'root sum of squares and U = k·u, k = 2 for about 95%, per ' + a('https://itl.nist.gov/div898/handbook/mpc/section5/mpc57.htm', 'NIST/SEMATECH') + '; a rectangular component divided by √3 per ' + a('https://www.nist.gov/node/767851', 'NIST TN 1297, section 4') + '; TUR = tolerance span over 2U, at least 4:1, per ' + a('https://www.isobudgets.com/?p=3347', 'isobudgets') + ' (after ANSI Z540.3) and ' + a('https://www.nist.gov/node/661216', 'NIST') + '. The values are demo values.')))
    h.append(ex_card('temp-ex', T('דוגמה פתורה: טמפרטורת ייחוס ⁦20°C⁩', 'Worked example: the 20 °C reference temperature'),
        p('מידות מוגדרות ב-⁦20°C⁩. מדדנו חלק מאלומיניום במכשיר פלדה בחדר חם יותר: מתקנים לפי ההפרש בין ההתפשטות של החלק לזו של המכשיר.', 'Sizes are defined at 20 °C. An aluminium part was measured with a steel instrument in a warmer room: correct for the difference between the part\'s expansion and the instrument\'s.'),
        [inp('מידה שנמדדה (מ"מ)', 'Measured size (mm)', 'l', '100.010', 0.001, 0), inp('טמפרטורה במדידה (°C)', 'Temperature (°C)', 't', '26', 0.5),
         inp('⁦α⁩ של החלק (⁦10⁻⁶⁩ לקלווין)', 'Part α (10⁻⁶/K)', 'ap', '23.2', 0.1, 0), inp('⁦α⁩ של המכשיר (⁦10⁻⁶⁩ לקלווין)', 'Instrument α (10⁻⁶/K)', 'ag', '11.5', 0.1, 0)],
        src('⁦20°C⁩ לפי ' + a('https://en.wikipedia.org/wiki/ISO_1', 'ויקיפדיה, ⁦ISO 1⁩') + '; ⁦α⁩ של ⁦6061⁩ לפי ' + a('https://en.wikipedia.org/wiki/6061_aluminium_alloy', '⁦6061 aluminium alloy⁩') + '; ⁦11.5×10⁻⁶⁩ לבלוק פלדה בדוגמה של ' + a('https://www.iso.org/sites/JCGM/GUM/JCGM100/C045315e-html/C045315e_FILES/MAIN_C045315e/AH_e.html', '⁦GUM⁩, נספח ⁦H.1⁩') + '. מניחים שהחלק והמכשיר באותה טמפרטורה.',
            '20 °C per ' + a('https://en.wikipedia.org/wiki/ISO_1', 'Wikipedia, ISO 1') + '; α of 6061 per ' + a('https://en.wikipedia.org/wiki/6061_aluminium_alloy', '6061 aluminium alloy') + '; 11.5×10⁻⁶ for a steel block in the example of the ' + a('https://www.iso.org/sites/JCGM/GUM/JCGM100/C045315e-html/C045315e_FILES/MAIN_C045315e/AH_e.html', 'GUM, Annex H.1') + '. The part and the instrument are assumed to be at the same temperature.')))
    if getattr(B, 'INS_EXTRA_FIGS', None):  # batch 26 LVDT
        h.append(B.INS_EXTRA_FIGS())
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ PRESSURE PAGE: TESTS, NDT, MECHANICAL TESTS
def hydro_fig():
    o = [svg_open(440, 210, 'hyd', T('בדיקה הידרוסטטית: מילוי, העלאת לחץ והחזקה', 'Hydrostatic test: fill, pressurise and hold'))]
    o.append(path('M40,60 Q40,40 70,40 H170 Q200,40 200,60 V150 Q200,170 170,170 H70 Q40,170 40,150 Z', 'p7-shell'))
    o.append(path('M44,74 H196 V150 Q196,166 170,166 H70 Q44,166 44,150 Z', 'p7-water'))
    o.append(line(120, 40, 120, 22, 'm7-pipe')); o.append(rect(112, 14, 16, 8, 'q-box')); o.append(text(134, 20, T('ניקוז אוויר', 'vent'), 'dg-ax'))
    o.append(line(200, 140, 236, 140, 'm7-pipe')); o.append(rect(236, 128, 30, 24, 'q-box', 3)); o.append(text(251, 166, T('משאבה', 'pump'), 'dg-ax', 'middle'))
    o.append(line(218, 140, 218, 112, 'm7-pipe')); o.append(circ(218, 100, 12, 'm7-face')); o.append(line(218, 100, 226, 93, 'm7-needle'))
    o.append(text(120, 120, T('מים', 'water'), 'dg-lab', 'middle'))
    x0, x1, y0, y1 = 290, 430, 170, 40
    o.append(line(x0, y0, x1, y0, 'dg-ax')); o.append(line(x0, y0, x0, y1, 'dg-ax'))
    pts = [(x0, y0), (x0 + 40, y0 - 100), (x0 + 110, y0 - 100), (x0 + 120, y0 - 70), (x0 + 135, y0 - 70), (x0 + 140, y0)]
    o.append(poly(pts, 'h6-curve'))
    o.append(text(x0 + 75, y0 - 108, T('החזקה', 'hold'), 'dg-ax', 'middle'))
    o.append(text(x0 + 4, y1 - 6, 'p', 'dg-name')); o.append(text(x1, y0 + 14, 't', 'dg-name', 'end'))
    o.append(text(x0 - 4, y0 - 96, 'P', 'dg-lab', 'end')) 
    o.append(text(220, 200, T('⁦P = 1.3 × MAWP × (S בבדיקה / S בתכן)⁩', 'P = 1.3 × MAWP × (S test / S design)'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def leak_fig():
    o = [svg_open(440, 196, 'hel', T('בדיקת דליפה בהליום: שיטת הוואקום ושיטת הרחרוח', 'Helium leak test: vacuum and sniffer methods'))]
    o.append(text(110, 16, T('ואקום: ריסוס מבחוץ', 'vacuum: spray outside'), 'dg-lab', 'middle'))
    o.append(rect(50, 50, 120, 70, 'q-part', 6)); o.append(circ(150, 85, 3, 'r6-pit'))
    o.append(line(110, 120, 110, 150, 'm7-pipe')); o.append(rect(70, 150, 80, 30, 'q-box', 4)); o.append(text(110, 170, T('גלאי', 'detector'), 'dg-ax', 'middle'))
    o.append(path('M196,62 L176,80', 'm7-gun')); o.append(rect(196, 50, 26, 14, 'q-box', 3))
    for k in range(5): o.append(circ(170 - k * 2, 84 + (k % 2) * 3, 1.6, 'p7-he'))
    o.append(text(110, 90, T('ואקום', 'vacuum'), 'dg-ax', 'middle'))
    o.append(line(230, 10, 230, 190, 'dg-dash'))
    o.append(text(335, 16, T('רחרוח: הליום בפנים', 'sniffer: helium inside'), 'dg-lab', 'middle'))
    o.append(rect(270, 50, 130, 70, 'q-part', 6))
    for k in range(14): o.append(circ(284 + (k % 7) * 16, 70 + (k // 7) * 26, 2, 'p7-he'))
    o.append(circ(400, 85, 3, 'r6-pit'))
    for k in range(4): o.append(circ(406 + k * 5, 84 - k * 3, 1.6, 'p7-he'))
    o.append(path('M424,64 L414,78', 'm7-gun')); o.append(line(424, 64, 424, 150, 'm7-pipe')); o.append(rect(380, 150, 56, 30, 'q-box', 4)); o.append(text(408, 170, T('גלאי', 'detector'), 'dg-ax', 'middle'))
    o.append(line(270, 140, 300, 140, 'm7-pipe')); o.append(text(304, 144, T('הליום בלחץ', 'helium under pressure'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def decay_fig():
    o = [svg_open(440, 170, 'dcy', T('בדיקת דעיכת לחץ', 'Pressure decay test'))]
    o.append(rect(10, 60, 40, 24, 'q-box', 3)); o.append(text(30, 76, T('אוויר', 'air'), 'dg-ax', 'middle'))
    o.append(line(50, 72, 110, 72, 'm7-pipe')); o.append(path('M74,64 L86,80 M74,80 L86,64', 'p7-valve')); o.append(text(80, 56, T('שסתום', 'valve'), 'dg-ax', 'middle'))
    o.append(line(110, 72, 110, 40, 'm7-pipe')); o.append(circ(110, 30, 11, 'm7-face')); o.append(text(126, 26, T('חיישן', 'sensor'), 'dg-ax'))
    o.append(line(110, 72, 140, 72, 'm7-pipe')); o.append(rect(140, 50, 70, 50, 'q-part', 6)); o.append(text(175, 116, T('נפח ⁦V⁩', 'volume V'), 'dg-ax', 'middle'))
    x0, x1, y0 = 250, 430, 140
    o.append(line(x0, y0, x1, y0, 'dg-ax')); o.append(line(x0, y0, x0, 20, 'dg-ax'))
    pts = [(x0, y0), (x0 + 20, 40), (x0 + 40, 36)] + [(x0 + 40 + i * 3, 36 + i * 0.55) for i in range(1, 46)]
    o.append(poly(pts, 'h6-curve'))
    o.append(line(x0 + 60, 47, x0 + 60, 36, 'dg-dash')); o.append(line(x0 + 175, 61, x0 + 175, 36, 'dg-dash'))
    o.append(line(x0 + 60, 36, x0 + 175, 36, 'dg-dash')); o.append(line(x0 + 178, 36, x0 + 178, 61, 'm-dim')); o.append(text(x0 + 172, 54, 'Δp', 'dg-name', 'end'))
    o.append(text(x0 + 117, 80, 'Δt', 'dg-name', 'middle')); o.append(line(x0 + 60, 70, x0 + 175, 70, 'm-dim'))
    o.append(text(x0 + 30, y0 + 16, T('מילוי', 'fill'), 'dg-ax', 'middle')); o.append(text(x0 + 117, y0 + 16, T('ייצוב ומדידה', 'settle and measure'), 'dg-ax', 'middle'))
    o.append(text(220, 166, T('⁦Q = V · Δp / Δt⁩', 'Q = V · Δp / Δt'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def ndt_minis():
    def m(kind):
        if kind == 'pt':
            o = rect(8, 40, 94, 24, 'q-part') + path('M52,40 L56,52 L53,58', 'r6-crack')
            o += path('M44,40 Q55,24 66,40 Z', 'p7-red') + ''.join(circ(18 + k * 9, 34, 1.4, 'p7-dev') for k in range(10))
        elif kind == 'mt':
            o = rect(8, 46, 94, 20, 'q-part') + path('M24,46 V24 H86 V46', 'p7-yoke') + rect(20, 40, 8, 8, 'p7-pole') + rect(82, 40, 8, 8, 'p7-pole')
            o += path('M28,52 Q55,60 82,52', 'p7-field') + path('M55,46 L57,58', 'r6-crack') + ''.join(circ(52 + k * 2.2, 44 - (k % 2) * 2, 1.4, 'p7-mp') for k in range(4))
        elif kind == 'ut':
            o = rect(8, 30, 60, 34, 'q-part') + rect(28, 20, 16, 10, 'q-box') + line(36, 30, 36, 64, 'm7-beam') + line(46, 46, 58, 46, 'r6-crack')
            o += rect(74, 14, 32, 50, 'q-box', 3) + poly([(78, 58), (80, 58), (81, 26), (82, 58), (92, 58), (93, 42), (94, 58), (102, 58), (103, 30), (104, 58)], 'p7-scan')
        elif kind == 'paut':
            o = rect(8, 34, 94, 32, 'q-part') + rect(36, 22, 38, 12, 'q-box') + ''.join(line(38 + k * 4, 22, 38 + k * 4, 34, 'p7-el') for k in range(9))
            o += ''.join(line(55, 34, 55 + 30 * math.sin(math.radians(a_)), 34 + 30 * math.cos(math.radians(a_)), 'm7-beam') for a_ in (-50, -25, 0, 25, 50))
        elif kind == 'rt':
            o = circ(55, 10, 5, 'p7-src') + path('M55,15 L22,46 L88,46 Z', 'm7-light') + rect(22, 46, 66, 12, 'q-part') + circ(60, 52, 2.5, 'r6-pit')
            o += rect(18, 62, 74, 6, 'p7-film') + rect(58, 62, 6, 6, 'p7-dark')
        elif kind == 'et':
            o = rect(8, 48, 94, 18, 'q-part') + rect(46, 20, 18, 22, 'q-box', 3) + path('M48,28 H62 M48,32 H62 M48,36 H62', 'p7-coil')
            o += '<ellipse class="p7-eddy" cx="55" cy="54" rx="22" ry="4"/><ellipse class="p7-eddy" cx="55" cy="54" rx="12" ry="2.4"/>' + path('M70,48 L72,58', 'r6-crack')
        else:
            o = rect(8, 26, 70, 36, 'q-part') + rect(14, 34, 70, 20, 'm7-bore') + path('M100,44 H62 Q56,44 54,40', 'p7-scope') + circ(53, 39, 2, 'm7-lamp') + rect(96, 36, 12, 16, 'q-box', 2)
        return mini(110, 74, o)
    return grid([
        (m('pt'), T('חדירת צבע', 'Dye penetrant'), T('צבע נוזלי נכנס לסדקים פתוחים לפני השטח. מנגבים את העודף, ומפתח לבן מושך את הצבע החוצה ומראה את הסדק.', 'A liquid dye enters cracks open to the surface. The excess is wiped off, and a white developer draws the dye out to show the crack.')),
        (m('mt'), T('חלקיקים מגנטיים', 'Magnetic particles'), T('מגנטים חלק פרומגנטי. סדק ליד פני השטח מוציא שדה דליפה, והחלקיקים מתאספים עליו.', 'A ferromagnetic part is magnetised. A crack near the surface leaks flux, and the particles gather on it.')),
        (m('ut'), T('על-קול', 'Ultrasonic'), T('מתמר שולח פולס קול. הד מוקדם מראה פגם, והד מהדופן האחורית נותן עובי.', 'A transducer sends a sound pulse. An early echo shows a flaw, and the back-wall echo gives the thickness.')),
        (m('paut'), T('על-קול במערך מופע', 'Phased array UT'), T('מתמר עם הרבה אלמנטים. השהיות קטנות בין האלמנטים מטות וממקדות את הקרן בלי להזיז את המתמר.', 'A transducer with many elements. Small delays between elements steer and focus the beam without moving the probe.')),
        (m('rt'), T('רדיוגרפיה', 'Radiography'), T('קרינה עוברת דרך החלק אל סרט או גלאי. חלל או נקבוביות בולעים פחות, ומופיעים כהים יותר בתמונה.', 'Radiation passes through the part to a film or detector. A void or porosity absorbs less and shows darker in the image.')),
        (m('et'), T('זרמי מערבולת', 'Eddy current'), T('סליל עם זרם חילופין משרה זרמים במתכת. סדק משנה את מסלול הזרמים, והמכשיר רואה שינוי בעכבה של הסליל.', 'A coil carrying alternating current induces currents in the metal. A crack changes their path, and the instrument sees a change in the coil\'s impedance.')),
        (m('bore'), T('בורוסקופ', 'Borescope'), T('צינור עם אור ומצלמה בקצה, שנכנס לחורים ולחללים סגורים לבדיקה חזותית מבפנים.', 'A tube with a light and a camera at its tip that goes into holes and closed cavities for an inside visual check.'))])


def charpy_fig():
    o = [svg_open(440, 216, 'chp', T('בדיקת שרפי: מטוטלת, דגימה וטמפרטורת מעבר', 'Charpy test: pendulum, specimen and transition temperature'))]
    o.append(circ(100, 40, 4, 'm7-hub'))
    a0, a1 = math.radians(-100), math.radians(60)
    for ang, cls in ((a0, 'p7-ghost'), (0, 'p7-arm'), (a1, 'p7-ghost')):
        x, y = 100 + 90 * math.sin(ang), 40 + 90 * math.cos(ang)
        o.append(line(100, 40, x, y, cls)); o.append(circ(x, y, 10, 'c6-steel' if cls == 'p7-arm' else 'p7-ghostc'))
    o.append(rect(90, 140, 20, 8, 'q-part')); o.append(rect(80, 148, 8, 18, 'q-box')); o.append(rect(112, 148, 8, 18, 'q-box'))
    o.append(text(30, 14, T('גובה התחלה', 'start height'), 'dg-ax')); o.append(text(196, 112, T('גובה סופי', 'end height'), 'dg-ax', 'end'))
    o.append(text(100, 186, T('אנרגיה = הפרש הגבהים', 'energy = height difference'), 'dg-ax', 'middle'))
    o.append(rect(260, 24, 110, 22, 'q-part')); o.append(path('M312,46 L315,38 L318,46', 'p7-notch'))
    o.append(text(315, 18, '55', 'dg-ax', 'middle')); o.append(text(378, 40, '10×10', 'dg-ax'))
    o.append(text(325, 62, T('חריץ ⁦V⁩: ⁦2⁩ מ"מ, ⁦45°⁩, ⁦R0.25⁩', 'V-notch: 2 mm, 45°, R0.25'), 'dg-ax', 'middle'))
    x0, x1, yb, yt = 220, 428, 190, 86
    o.append(line(x0, yb, x1, yb, 'dg-ax')); o.append(line(x0, yb, x0, yt, 'dg-ax'))
    pts = [(x0 + i * 2, yb - 12 - 74 / (1 + math.exp(-(i * 2 - 100) / 14))) for i in range(105)]
    o.append(poly(pts, 'h6-curve'))
    o.append('<rect class="p7-band" x="%d" y="%d" width="60" height="%d"/>' % (x0 + 70, yt, yb - yt))
    o.append(text(x0 + 100, yt + 12, T('אזור מעבר', 'transition'), 'dg-ax', 'middle'))
    o.append(text(x0 + 6, yb - 18, T('פריך', 'brittle'), 'dg-ax')); o.append(text(x1 - 4, yt + 28, T('משיך', 'ductile'), 'dg-ax', 'end'))
    o.append(text(x1, yb + 14, T('טמפרטורה', 'temperature'), 'dg-ax', 'end')); o.append(text(x0 + 4, yt + 12, T('אנרגיה', 'energy'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def tensile_fig():
    o = [svg_open(440, 200, 'tns', T('בדיקת מתיחה: דגימה ועקומת מאמץ-עיבור', 'Tensile test: specimen and stress-strain curve'))]
    o.append(path('M20,30 H70 V50 Q70,60 58,62 V138 Q70,140 70,150 V170 H20 V150 Q20,140 32,138 V62 Q20,60 20,50 Z', 'p7-spec'))
    o.append(arrow(45, 26, 45, 6)); o.append(arrow(45, 174, 45, 194))
    o.append(line(82, 76, 82, 124, 'm-dim')); o.append(text(88, 104, T('אורך מדידה', 'gauge length'), 'dg-ax'))
    x0, x1, yb, yt = 200, 428, 180, 24
    o.append(line(x0, yb, x1, yb, 'dg-ax')); o.append(line(x0, yb, x0, yt, 'dg-ax'))
    pts = [(x0, yb), (x0 + 22, yb - 100)] + [(x0 + 22 + i * 4, yb - 100 - 44 * (1 - (1 - min(i, 26) / 26) ** 2) + max(0, i - 26) ** 2 * 0.12) for i in range(1, 44)]
    o.append(poly(pts, 'h6-curve'))
    ex, ey = pts[-1]
    o.append(text(ex + 2, ey - 6, '×', 'dg-name'))
    o.append(text(x0 + 30, yb - 86, T('כניעה', 'yield'), 'dg-ax'))
    top = min(pts, key=lambda q: q[1]); o.append(circ(top[0], top[1], 3, 'q-pt')); o.append(text(top[0], top[1] - 8, T('חוזק מתיחה', 'tensile strength'), 'dg-ax', 'middle'))
    o.append(text(x0 + 24, yb - 26, T('אלסטי', 'elastic'), 'dg-ax')); o.append(text(ex, ey + 18, T('שבר', 'fracture'), 'dg-ax', 'middle'))
    o.append(text(x1, yb + 14, T('עיבור', 'strain'), 'dg-ax', 'end')); o.append(text(x0 + 4, yt - 4, T('מאמץ', 'stress'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def prs_tab():
    h = ['<div id="prs-figs" class="prs-sec"><div class="dg-col">']
    h.append(card(T('בדיקה הידרוסטטית', 'Hydrostatic test'), hydro_fig() +
        p('ממלאים את הכלי במים, מוציאים את כל האוויר, מעלים לחץ במשאבה ומחזיקים. לפי ⁦ASME VIII-1⁩ סעיף ⁦UG-99⁩, לחץ הבדיקה הוא לפחות ⁦1.3⁩ פעמים ⁦MAWP⁩, כפול היחס בין המאמץ המותר בטמפרטורת הבדיקה לזה שבטמפרטורת התכן. בבדיקה פנאומטית (⁦UG-100⁩) המקדם הוא ⁦1.1⁩. משתמשים במים כי הם כמעט לא נדחסים, ולכן אוגרים מעט אנרגיה אם הכלי נכשל.',
          'The vessel is filled with water, all the air is vented, and the pressure is pumped up and held. Per ASME VIII-1 UG-99, the test pressure is at least 1.3 × MAWP, times the ratio of the allowable stress at test temperature to that at design temperature. In a pneumatic test (UG-100) the factor is 1.1. Water is used because it is almost incompressible, so it stores little energy if the vessel fails.') +
        src(a('https://ns2.engineersedge.com/pressure,045vessel/hydrostatic_pressure_tests_13917.htm', '⁦Engineers Edge⁩, ⁦UG-99⁩ ו-⁦UG-100⁩') + '; ' + a('https://open-exam-prep.com/study-guides/api-510/repairs-alterations-rerating-testing/pressure-testing-hydro-pneumatic', '⁦API 510⁩, ⁦Pressure testing⁩') + '. הגרף סכמטי.',
            a('https://ns2.engineersedge.com/pressure,045vessel/hydrostatic_pressure_tests_13917.htm', 'Engineers Edge, UG-99 and UG-100') + '; ' + a('https://open-exam-prep.com/study-guides/api-510/repairs-alterations-rerating-testing/pressure-testing-hydro-pneumatic', 'API 510, Pressure testing') + '. The plot is schematic.')))
    h.append(ex_card('mawp-ex', T('דוגמה פתורה: לחץ עבודה מרבי מותר ולחץ הבדיקה', 'Worked example: MAWP and test pressure'),
        p('מעטפת גלילית בלחץ פנימי, לפי הנוסחה של ⁦UG-27⁩ למאמץ ההיקפי: ⁦P = S·E·t / (R + 0.6·t)⁩. הנוסחה תקפה כשהעובי עד חצי מהרדיוס הפנימי וכש-⁦P⁩ עד ⁦0.385·S·E⁩.', 'A cylindrical shell under internal pressure, by the UG-27 formula for circumferential stress: P = S·E·t / (R + 0.6·t). It is valid while the thickness is up to half the inside radius and P is up to 0.385·S·E.'),
        [inp('מאמץ מותר ⁦S⁩ (מגה-פסקל)', 'Allowable stress S (MPa)', 's', '138', 1, 1), inp('יעילות ריתוך ⁦E⁩', 'Joint efficiency E', 'e', '0.85', 0.05, 0.1, 1),
         inp('עובי ⁦t⁩ בלי תוספת קורוזיה (מ"מ)', 'Thickness t without corrosion allowance (mm)', 't', '10', 0.5, 0.5), inp('רדיוס פנימי ⁦R⁩ (מ"מ)', 'Inside radius R (mm)', 'r', '500', 5, 5),
         inp('יחס מאמצים בבדיקה לתכן', 'Stress ratio test/design', 'lsr', '1', 0.05, 1)],
        src('הנוסחה ותנאי התוקף לפי ' + a('https://engineersedge.com/calculators/pressure_vessel_pipe_shell_design_tool_10043.htm', '⁦Engineers Edge⁩, ⁦UG-27⁩') + '; לחץ הבדיקה לפי ⁦UG-99⁩ כמו למעלה. ⁦S⁩ ו-⁦E⁩ הם ערכי הדגמה: את הערכים האמיתיים לוקחים מהטבלאות של ⁦ASME⁩ לחומר, לטמפרטורה ולבדיקת הריתוך.',
            'the formula and validity limits per ' + a('https://engineersedge.com/calculators/pressure_vessel_pipe_shell_design_tool_10043.htm', 'Engineers Edge, UG-27') + '; test pressure per UG-99 as above. S and E are demo values: the real ones come from the ASME tables for the material, the temperature and the weld examination.')))
    h.append(card(T('בדיקת דליפה בהליום', 'Helium leak test'), leak_fig() +
        p('הליום הוא גז קל ואינרטי שיש מעט ממנו באוויר, וגלאי ספקטרומטר מסה מזהה אותו בכמויות זעירות. בשיטת הוואקום שואבים ואקום בתוך החלק ומרססים הליום מבחוץ, נקודה אחרי נקודה. בשיטת הרחרוח ממלאים את החלק בהליום בלחץ ומעבירים בדק סביבו. שיטת הוואקום רגישה יותר; הרחרוח מתאים לחלקים גדולים ולמערכות שכבר בלחץ.',
          'Helium is a light, inert gas with little of it in air, and a mass-spectrometer detector picks up tiny amounts of it. In the vacuum method the part is evacuated and helium is sprayed outside, spot by spot. In the sniffer method the part is filled with helium under pressure and a probe is moved around it. The vacuum method is more sensitive; sniffing suits large parts and systems already under pressure.') +
        src(a('https://en.wikipedia.org/wiki/Helium_mass_spectrometer', 'ויקיפדיה, ⁦Helium mass spectrometer⁩') + ' ו-' + a('https://en.wikipedia.org/wiki/Tracer-gas_leak_testing', '⁦Tracer-gas leak testing⁩') + '.', a('https://en.wikipedia.org/wiki/Helium_mass_spectrometer', 'Wikipedia, Helium mass spectrometer') + ' and ' + a('https://en.wikipedia.org/wiki/Tracer-gas_leak_testing', 'Tracer-gas leak testing') + '.')))
    h.append(card(T('בדיקת דעיכת לחץ', 'Pressure decay test'), decay_fig() +
        p('ממלאים את החלק באוויר, סוגרים את השסתום, מחכים שהלחץ והטמפרטורה יתייצבו, ומודדים כמה הלחץ יורד בזמן קבוע. קצב הדליפה הוא הנפח כפול ירידת הלחץ חלקי הזמן. הבדיקה רגישה לטמפרטורה: שינוי קטן בטמפרטורת האוויר בפנים משנה את הלחץ, ולפעמים יותר מהדליפה עצמה.',
          'The part is filled with air, the valve is closed, pressure and temperature are left to settle, and the pressure drop is measured over a fixed time. The leak rate is the volume times the pressure drop over the time. The test is sensitive to temperature: a small change in the air temperature inside changes the pressure, sometimes by more than the leak itself.') +
        src(a('https://newsletters.inficon.com/LEAKTEST/spring2011/techtalk1.html', '⁦INFICON⁩, ⁦How to convert from pressure decay to leak rate⁩') + '; רגישות לטמפרטורה לפי ' + a('https://www.pfeiffer-vacuum.com/landingpages/lp/druckanstieg', '⁦Pfeiffer Vacuum⁩') + '.', a('https://newsletters.inficon.com/LEAKTEST/spring2011/techtalk1.html', 'INFICON, How to convert from pressure decay to leak rate') + '; temperature sensitivity per ' + a('https://www.pfeiffer-vacuum.com/landingpages/lp/druckanstieg', 'Pfeiffer Vacuum') + '.')))
    h.append(ex_card('decay-ex', T('דוגמה פתורה: קצב דליפה מדעיכת לחץ', 'Worked example: leak rate from pressure decay'),
        p('ברירת המחדל היא הדוגמה של ⁦INFICON⁩: נפח ⁦200⁩ סמ"ק וירידה של ⁦30⁩ פסקל (⁦0.3⁩ מיליבר) ב-⁦5⁩ שניות. החישוב מראה גם כמה הלחץ ישתנה אם האוויר בפנים יתחמם במעלה אחת.', 'The default is the INFICON example: a 200 cc volume and a 30 Pa (0.3 mbar) drop in 5 s. The calculation also shows how much the pressure changes if the air inside warms by one degree.'),
        [inp('נפח פנימי (ליטר)', 'Inner volume (L)', 'v', '0.2', 0.05, 0.001), inp('ירידת לחץ (מיליבר)', 'Pressure drop (mbar)', 'dp', '0.3', 0.01, 0),
         inp('זמן מדידה (שניות)', 'Test time (s)', 'dt', '5', 1, 0.1), inp('לחץ בדיקה, מעל האטמוספרה (בר)', 'Test pressure, gauge (bar)', 'pg', '2', 0.1, 0), inp('טמפרטורה (°C)', 'Temperature (°C)', 'tc', '20', 1)],
        src('הדוגמה וההמרה ⁦1 sccm ≈ 1/60 mbar·l/s⁩ לפי ' + a('https://newsletters.inficon.com/LEAKTEST/spring2011/techtalk1.html', '⁦INFICON⁩') + ' ו-' + a('https://inficon.com/media/7986/download/Inficon_EBook_Dichtheitspr%C3%BCfung_HVRAC_vfinal%20EN%204_27.pdf', 'הספר של ⁦INFICON⁩') + '; הלחץ תלוי בטמפרטורה המוחלטת לפי ' + a('https://webportal.pfeiffer-vacuum.com/api/empolis/resource/environment/project1_p/documents/pfeifferSharepointProd/10182-limitations-leak-detection-pi0416pen.pdf', '⁦Pfeiffer Vacuum⁩') + ' (חוק הגזים, נפח קבוע).',
            'the example and 1 sccm ≈ 1/60 mbar·l/s per ' + a('https://newsletters.inficon.com/LEAKTEST/spring2011/techtalk1.html', 'INFICON') + ' and ' + a('https://inficon.com/media/7986/download/Inficon_EBook_Dichtheitspr%C3%BCfung_HVRAC_vfinal%20EN%204_27.pdf', 'the INFICON e-book') + '; pressure depends on absolute temperature per ' + a('https://webportal.pfeiffer-vacuum.com/api/empolis/resource/environment/project1_p/documents/pfeifferSharepointProd/10182-limitations-leak-detection-pi0416pen.pdf', 'Pfeiffer Vacuum') + ' (gas law, constant volume).')))
    h.append(card(T('שיטות בדיקה לא הורסות', 'Non-destructive test methods'), ndt_minis() +
        src('ויקיפדיה: ' + a('https://en.wikipedia.org/wiki/Dye_penetrant_inspection', '⁦Dye penetrant inspection⁩') + ', ' + a('https://en.wikipedia.org/wiki/Magnetic_particle_inspection', '⁦Magnetic particle inspection⁩') + ', ' + a('https://en.wikipedia.org/wiki/Ultrasonic_testing', '⁦Ultrasonic testing⁩') + ', ' + a('https://en.wikipedia.org/wiki/Phased_array_ultrasonics', '⁦Phased array ultrasonics⁩') + ', ' + a('https://en.wikipedia.org/wiki/Industrial_radiography', '⁦Industrial radiography⁩') + ', ' + a('https://en.wikipedia.org/wiki/Eddy-current_testing', '⁦Eddy-current testing⁩') + ', ' + a('https://en.wikipedia.org/wiki/Borescope', '⁦Borescope⁩') + '. השרטוטים סכמטיים.',
            'Wikipedia: ' + a('https://en.wikipedia.org/wiki/Dye_penetrant_inspection', 'Dye penetrant inspection') + ', ' + a('https://en.wikipedia.org/wiki/Magnetic_particle_inspection', 'Magnetic particle inspection') + ', ' + a('https://en.wikipedia.org/wiki/Ultrasonic_testing', 'Ultrasonic testing') + ', ' + a('https://en.wikipedia.org/wiki/Phased_array_ultrasonics', 'Phased array ultrasonics') + ', ' + a('https://en.wikipedia.org/wiki/Industrial_radiography', 'Industrial radiography') + ', ' + a('https://en.wikipedia.org/wiki/Eddy-current_testing', 'Eddy-current testing') + ', ' + a('https://en.wikipedia.org/wiki/Borescope', 'Borescope') + '. The drawings are schematic.')))
    h.append(ex_card('ut-ex', T('דוגמה פתורה: עובי מזמן ההד', 'Worked example: thickness from echo time'),
        p('מד עובי על-קולי מודד את זמן ההלוך-חזור של הפולס. העובי הוא המהירות כפול הזמן, חלקי שתיים.', 'An ultrasonic thickness gauge measures the round-trip time of the pulse. The thickness is the velocity times the time, divided by two.'),
        [selbox('חומר', 'Material', 'mat', [('steel', T('פלדה (⁦5900⁩ מ\'/ש\')', 'Steel (5900 m/s)')), ('al', T('אלומיניום (⁦6320⁩ מ\'/ש\')', 'Aluminium (6320 m/s)')), ('cu', T('נחושת (⁦4660⁩ מ\'/ש\')', 'Copper (4660 m/s)'))], 'steel'),
         inp('זמן הלוך-חזור (מיקרו-שניות)', 'Round-trip time (µs)', 'tus', '3.4', 0.01, 0.01)],
        src('⁦d = V·t/2⁩ לפי ' + a('https://ims.evidentscientific.com/en/learn/white-papers/theory-and-application-of-precious-ultrasonic-thickness-gaging', '⁦Evident⁩') + '; פלדה כ-⁦5900⁩ מ\'/ש\' לפי ' + a('https://ims.evidentscientific.com/en/applications/measuring-metal-thickness-paint', '⁦Evident⁩') + '; אלומיניום ונחושת מהטבלה של ' + a('https://olympus-ims.com/ko/ndt-tutorials/thickness-gauge/appendices-velocities', '⁦Evident⁩') + '. המהירות משתנה לפי סגסוגת וטמפרטורה, ולכן מכיילים על דגימה בעובי ידוע.',
            'd = V·t/2 per ' + a('https://ims.evidentscientific.com/en/learn/white-papers/theory-and-application-of-precious-ultrasonic-thickness-gaging', 'Evident') + '; steel about 5900 m/s per ' + a('https://ims.evidentscientific.com/en/applications/measuring-metal-thickness-paint', 'Evident') + '; aluminium and copper from the ' + a('https://olympus-ims.com/ko/ndt-tutorials/thickness-gauge/appendices-velocities', 'Evident table') + '. The velocity varies with alloy and temperature, so calibrate on a sample of known thickness.')))
    h.append(card(T('בדיקת שרפי', 'Charpy impact test'), charpy_fig() +
        p('מטוטלת משתחררת מגובה ידוע, שוברת דגימה עם חריץ, וממשיכה לגובה נמוך יותר. הפרש הגבהים הוא האנרגיה שהדגימה בלעה. בודקים בכמה טמפרטורות: פלדות רבות עוברות ממשיכות לפריכות כשהן מתקררות, וזה לא קורה בנקודה אחת אלא בתחום.',
          'A pendulum is released from a known height, breaks a notched specimen and swings on to a lower height. The height difference is the energy the specimen absorbed. Tests are run at several temperatures: many steels change from ductile to brittle as they cool, and this happens over a range, not at one point.') +
        src(a('https://en.wikipedia.org/wiki/Charpy_impact_test', 'ויקיפדיה, ⁦Charpy impact test⁩') + ' (דגימה ⁦10×10×55⁩ מ"מ, חריץ ⁦V⁩ בעומק ⁦2⁩ מ"מ, ⁦45°⁩, רדיוס תחתית ⁦0.25⁩ מ"מ). העקומה סכמטית.', a('https://en.wikipedia.org/wiki/Charpy_impact_test', 'Wikipedia, Charpy impact test') + ' (10×10×55 mm specimen, V-notch 2 mm deep, 45°, 0.25 mm root radius). The curve is schematic.')))
    h.append(card(T('בדיקת מתיחה', 'Tensile test'), tensile_fig() +
        p('מותחים דגימה בקצב קבוע ורושמים כוח והתארכות. מהעקומה קוראים את המודול (השיפוע בתחום האלסטי), את חוזק הכניעה, את חוזק המתיחה (השיא), ואת ההתארכות עד שבר. אחרי השיא הדגימה מתחילה להיצר במקום אחד עד שהיא נשברת.',
          'A specimen is pulled at a steady rate while force and extension are recorded. The curve gives the modulus (the slope in the elastic range), the yield strength, the tensile strength (the peak) and the elongation at break. After the peak the specimen starts to neck in one place until it breaks.') +
        src(a('https://en.wikipedia.org/wiki/Tensile_testing', 'ויקיפדיה, ⁦Tensile testing⁩') + '; התקן למתכות: ⁦ISO 6892-1⁩. העקומה סכמטית, בלי מספרים.', a('https://en.wikipedia.org/wiki/Tensile_testing', 'Wikipedia, Tensile testing') + '; the standard for metals: ISO 6892-1. The curve is schematic, with no numbers.')))
    if getattr(B, 'PRS_EXTRA_FIGS', None):  # batch 24 cryogenics and vacuum drawings
        h.append(B.PRS_EXTRA_FIGS())
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


CSS7 = '''<style>
.m7-face{fill:var(--card);stroke:var(--text);stroke-width:1.2}.m7-tick{stroke:var(--text);stroke-width:.8}.m7-needle{stroke:var(--red);stroke-width:1.6;stroke-linecap:round}.m7-hub{fill:var(--text)}
.m7-plate{fill:#5d6670;stroke:var(--text);stroke-width:1}.m7-go{fill:var(--green);fill-opacity:.55;stroke:var(--text);stroke-width:.8}.m7-nogo{fill:var(--red);fill-opacity:.55;stroke:var(--text);stroke-width:.8}
.m7-leaf{fill:#c9a640;fill-opacity:.55;stroke:var(--text);stroke-width:1}.m7-ecc{fill:none;stroke:var(--orange);stroke-width:1.2;stroke-dasharray:3 2}
.m7-pipe{stroke:var(--text);stroke-width:2.4;fill:none}.m7-bore{fill:var(--card);stroke:none}.m7-jet{stroke:var(--blue);stroke-width:1.6}.m7-jeth{fill:var(--blue)}
.m7-lamp{fill:#f2c94c;stroke:var(--text);stroke-width:.6}.m7-reticle{stroke:var(--text);stroke-width:1.4;stroke-dasharray:2 2}.m7-lens{fill:var(--blue);fill-opacity:.25;stroke:var(--blue);stroke-width:1}
.m7-beam{stroke:var(--red);stroke-width:1.4}.m7-beam2{stroke:var(--orange);stroke-width:1.4;stroke-dasharray:5 3}.m7-bs{fill:var(--blue);fill-opacity:.2;stroke:var(--text);stroke-width:1}
.m7-bar{stroke:var(--text);stroke-width:4;stroke-linecap:round}.m7-light{fill:#f2c94c;opacity:.22}.m7-stripe{stroke:#f2c94c;stroke-width:2}.m7-glass{fill:var(--blue);fill-opacity:.2;stroke:var(--text);stroke-width:.8}
.m7-unc{fill:var(--orange);fill-opacity:.55}.m7-dashc{fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:4 3}
.p7-shell{fill:var(--surface);stroke:var(--text);stroke-width:2}.p7-water{fill:var(--blue);fill-opacity:.28}.p7-he{fill:#7b5aa6}.m7-gun{stroke:var(--text);stroke-width:3;stroke-linecap:round}
.p7-valve{stroke:var(--text);stroke-width:1.6;fill:none}.p7-red{fill:var(--red);opacity:.6}.p7-dev{fill:var(--muted)}
.p7-yoke{fill:none;stroke:var(--text);stroke-width:5}.p7-pole{fill:var(--red);opacity:.7}.p7-field{fill:none;stroke:var(--blue);stroke-width:1;stroke-dasharray:3 2}.p7-mp{fill:var(--orange)}
.p7-scan{fill:none;stroke:var(--green);stroke-width:1.2}.p7-el{stroke:var(--text);stroke-width:.8}.p7-src{fill:var(--orange);stroke:var(--text);stroke-width:.8}
.p7-film{fill:#d6dbe0;stroke:var(--text);stroke-width:.6}.p7-dark{fill:#2b3138}.p7-coil{stroke:#c97a2b;stroke-width:1.8;fill:none}.p7-eddy{fill:none;stroke:var(--orange);stroke-width:1}
.p7-scope{fill:none;stroke:var(--text);stroke-width:3;stroke-linecap:round}
.p7-arm{stroke:var(--text);stroke-width:2.4}.p7-ghost{stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3}.p7-ghostc{fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 2}
.p7-notch{fill:var(--card);stroke:var(--text);stroke-width:1}.p7-band{fill:var(--orange);opacity:.12}.p7-spec{fill:#b8c2cf;stroke:var(--text);stroke-width:1}
</style>'''


def pages():
    return [
        ('inspection', '<button class="insp-tab" onclick="showInsp(\'optical\',this)">', '<div id="insp-optical" class="insp-sec', 'inspm',
         lambda: '<button class="insp-tab" onclick="showInsp(\'mfigs\',this)">📐 %s</button>' % T('שרטוטי מטרולוגיה', 'Metrology drawings'), insp_tab),
        ('pressure', '<button class="prs-tab" onclick="showPrs(\'standards_p\',this)">', '<div id="prs-standards_p" class="prs-sec', 'prs',
         lambda: '<button class="prs-tab" onclick="showPrs(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), prs_tab),
    ]
