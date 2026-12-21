"""Batch 8: fasteners and assembly (cards appended to the fasteners page tab "figs" through B.FST_EXTRA) and threaded
inserts (inserts page, tab "figs"). Calculations in figs.js: CALC['bheat-ex'] (bearing heating; 'heat-ex' is batch 4's welding heat input), 'press-ex', 'bcd-ex', 'stretch-ex',
'alpha-ex', 'pull-ex'."""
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






# ================================================================ FASTENERS PAGE (appended to batch 3's tab)
def tqa_fig():
    o = [svg_open(440, 200, 'tqa', T('הידוק במומנט וזווית ועד כניעה', 'Torque-angle and yield tightening'))]
    x0, y0, x1, yt = 50, 170, 420, 20
    o.append(line(x0, y0, x1, y0, 'dg-ax')); o.append(line(x0, y0, x0, yt, 'dg-ax'))
    o.append(text(x1, y0 + 16, T('זווית סיבוב', 'turn angle'), 'dg-ax', 'end')); o.append(text(x0 + 4, yt - 4, T('כוח הידוק', 'preload'), 'dg-ax'))
    o.append(poly([(x0, y0), (x0 + 50, y0 - 8), (x0 + 70, y0 - 20)], 'p8-seat'))
    pts = [(x0 + 70, y0 - 20), (x0 + 230, y0 - 120)]
    pts += [(x0 + 230 + i * 4, y0 - 120 - 22 * (1 - math.exp(-i / 6))) for i in range(1, 31)]
    o.append(poly(pts, 'h6-curve'))
    o.append(circ(x0 + 70, y0 - 20, 4, 'q-pt')); o.append(text(x0 + 76, y0 - 6, T('מומנט ראשוני', 'snug torque'), 'dg-ax'))
    o.append(line(x0 + 70, y0 + 6, x0 + 200, y0 + 6, 'm-dim')); o.append(text(x0 + 135, y0 + 20, T('זווית ⁦θ⁩', 'angle θ'), 'dg-name', 'middle'))
    o.append(line(x0 + 200, y0 - 101, x0 + 200, y0 + 6, 'dg-dash')); o.append(circ(x0 + 200, y0 - 101, 4, 'q-pt'))
    o.append(text(x0 + 194, y0 - 108, T('מומנט וזווית', 'torque-angle'), 'dg-lab', 'end'))
    o.append('<rect class="p8-band" x="%d" y="%d" width="120" height="%d"/>' % (x0 + 230, yt, y0 - yt))
    o.append(text(x0 + 290, y0 - 8, T('תחום כניעה', 'yield range'), 'dg-ax', 'middle'))
    o.append(circ(x0 + 262, y0 - 134, 4, 'q-pt')); o.append(text(x0 + 268, y0 - 104, T('עד כניעה', 'to yield'), 'dg-lab'))
    o.append(text(x0 + 6, y0 - 30, T('התיישבות', 'seating'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def lock_minis():
    def m(kind):
        if kind == 'nyloc':
            o = rect(24, 16, 62, 44, 'c6-steel') + rect(30, 16, 50, 10, 'p8-nylon') + rect(48, 26, 14, 34, 'p8-hole')
            o += ''.join(line(48, 30 + k * 6, 62, 33 + k * 6, 'p8-thr') for k in range(5))
        elif kind == 'flange':
            o = rect(30, 14, 50, 32, 'c6-steel') + rect(18, 46, 74, 8, 'c6-steel') + ''.join(path('M%d,54 l3,5 l3,-5' % (20 + k * 7), 'p8-serr') for k in range(10)) + rect(8, 59, 94, 10, 'q-part')
        elif kind == 'wire':
            o = circ(30, 37, 16, 'c6-steel') + circ(80, 37, 16, 'c6-steel') + circ(30, 37, 2, 'p8-hole') + circ(80, 37, 2, 'p8-hole')
            o += path('M30,37 C40,26 52,28 60,34 C66,40 72,46 80,37', 'p8-wire') + path('M44,30 l4,3 M50,30 l3,4 M56,32 l3,4 M62,36 l3,4 M68,40 l3,3', 'p8-twist')
            o += path('M14,20 A20,20 0 0,1 44,18', 'm-arrow') + path('M64,18 A20,20 0 0,1 94,20', 'm-arrow')
        elif kind == 'mark':
            o = rect(8, 50, 94, 18, 'q-part') + rect(34, 22, 42, 28, 'c6-steel') + rect(50, 6, 10, 16, 'c6-steel') + line(55, 4, 55, 62, 'p8-paint')
        elif kind == 'dti':
            o = rect(8, 52, 94, 16, 'q-part') + rect(18, 42, 74, 8, 'c6-steel') + ''.join(path('M%d,42 q4,-6 8,0' % (24 + k * 16), 'p8-bump') for k in range(4))
            o += rect(32, 18, 46, 22, 'c6-steel') + rect(90, 38, 16, 2, 'p8-feeler')
        return mini(110, 74, o)
    return grid([
        (m('nyloc'), T('אום נועל עם ניילון', 'Nylon insert lock nut'), T('בקצה האום יש טבעת ניילון שקוטרה קטן מהקוטר החיצוני של הבורג. הניילון נמתח סביב ההברגה בלי להיחתך, והלחץ יוצר חיכוך שמחזיק את האום.', 'The end of the nut holds a nylon ring smaller than the bolt\'s major diameter. The nylon stretches around the thread without being cut, and the pressure creates friction that holds the nut.')),
        (m('flange'), T('בורג ואום עם אוגן', 'Flange bolt and nut'), T('האוגן הרחב פועל כמו דסקית ומפזר את הלחץ. בגרסה המשוננת השיניים ננעצות במשטח ומתנגדות להתרופפות, אבל לא משתמשים בה עם דסקית או על משטח שאסור לשרוט.', 'The wide flange acts as a washer and spreads the pressure. In the serrated version the teeth bite the surface and resist loosening, but it is not used with a washer or on a surface that must not be scratched.')),
        (m('wire'), T('תיל בטיחות', 'Safety wire'), T('מחברים שני ברגים בתיל שזור, כך שכל נטייה של בורג להשתחרר מותחת את התיל ומהדקת את הבורג השני. התיל תמיד מושך בכיוון ההידוק.', 'Two fasteners are tied with twisted wire so that any tendency of one to loosen is resisted by the wire tightening the other. The wire always pulls in the tightening direction.')),
        (m('mark'), T('סימון זיווג', 'Match marking'), T('אחרי ההידוק מסמנים קו צבע על הבורג, האום והחלק. אם הקו נשבר, רואים מיד שמשהו זז.', 'After tightening, a paint line is drawn across the bolt, the nut and the part. If the line breaks, it is obvious that something has turned.')),
        (m('dti'), T('שייבת אינדיקציה', 'Direct tension indicator'), T('דסקית מוקשית עם בליטות שנמעכות כשהבורג נמתח. בודקים כמה מרווחים בין הבליטות עוד מקבלים מד עבה, וכך יודעים שהגיעו למתיחה הנדרשת.', 'A hardened washer with bumps that flatten as the bolt stretches. Checking how many gaps between the bumps still accept a feeler gauge shows that the required tension was reached.'))])


def special_minis():
    def m(kind):
        if kind == 'lowhead':
            o = rect(10, 30, 30, 22, 'c6-steel') + rect(18, 52, 14, 18, 'c6-steel') + rect(20, 32, 10, 8, 'p8-hole')
            o += rect(62, 40, 36, 12, 'c6-steel') + rect(73, 52, 14, 18, 'c6-steel') + rect(76, 42, 8, 6, 'p8-hole')
            o += text(25, 22, T('רגיל', 'std'), 'dg-ax', 'middle') + text(80, 32, T('נמוך', 'low'), 'dg-ax', 'middle')
        elif kind == 'rivet':
            o = rect(8, 26, 40, 10, 'q-part') + rect(8, 36, 40, 10, 'q-part') + path('M20,26 Q28,16 36,26 Z', 'c6-steel') + rect(24, 26, 8, 30, 'c6-steel')
            o += arrow(52, 40, 60, 40) + rect(64, 26, 40, 10, 'q-part') + rect(64, 36, 40, 10, 'q-part') + path('M76,26 Q84,16 92,26 Z', 'c6-steel') + rect(80, 26, 8, 20, 'c6-steel') + rect(78, 46, 12, 6, 'c6-steel')
            o += text(55, 71, '1.5D · 0.5D', 'dg-ax', 'middle')
        elif kind == 'lockbolt':
            o = rect(16, 28, 54, 10, 'q-part') + rect(16, 38, 54, 10, 'q-part') + rect(8, 22, 14, 32, 'c6-steel') + rect(22, 33, 76, 10, 'c6-steel')
            o += ''.join(line(78 + k * 4, 33, 78 + k * 4, 43, 'p8-thr') for k in range(5)) + rect(70, 26, 12, 24, 'p8-collar') + path('M96,30 L100,38 L96,46', 'p8-break')
        elif kind == 'blind':
            o = rect(30, 20, 14, 36, 'q-part') + rect(44, 20, 14, 36, 'q-part') + rect(20, 30, 10, 16, 'c6-steel') + rect(30, 34, 28, 8, 'c6-steel')
            o += path('M58,30 Q72,24 70,38 Q72,52 58,46 Z', 'c6-steel') + rect(58, 36, 40, 4, 'p8-pin')
        elif kind == 'qturn':
            o = rect(8, 30, 94, 8, 'q-part') + rect(8, 42, 94, 8, 'q-part') + rect(44, 18, 22, 12, 'c6-steel') + rect(51, 30, 8, 30, 'c6-steel')
            o += path('M40,58 Q55,64 70,58', 'p8-spring') + path('M76,14 A12,12 0 0,1 86,26', 'm-arrow') + text(90, 14, '90°', 'dg-ax')
        else:
            o = rect(8, 50, 94, 12, 'q-part') + rect(20, 44, 70, 3, 'p8-shim') + rect(20, 40, 70, 3, 'p8-shim') + rect(20, 36, 70, 3, 'p8-shim') + rect(26, 18, 58, 18, 'c6-steel')
        return mini(110, 74, o)
    return grid([
        (m('lowhead'), T('בורג אלן עם ראש נמוך', 'Low head socket screw'), T('ראש נמוך ושקע קטן יותר מבורג אלן רגיל, למקומות שאין בהם גובה. בגלל הראש הנמוך אי אפשר להדק אותו לאותו כוח, והתקן מגדיר לו כושר עמידה מופחת. בגרסת ⁦DIN 6912⁩ יש גם מרכוז.', 'A lower head and a smaller socket than a standard socket head screw, for places without height. Because of the low head it cannot be preloaded as much, and the standard gives it reduced loadability. DIN 6912 adds a centre.')),
        (m('rivet'), T('ניט מלא', 'Solid rivet'), T('מכניסים ניט לחור ומעצבים את קצהו לראש שני בהולם ובמוט נגד. ראש מעוצב טוב רחב בערך פי ⁦1.5⁩ מקוטר הניט וגבוה בערך חצי קוטר.', 'The rivet goes into the hole and its end is formed into a second head with a rivet gun and a bucking bar. A good shop head is about 1.5 diameters wide and about half a diameter high.')),
        (m('lockbolt'), T('ברג נעילה (⁦Lockbolt⁩)', 'Lockbolt'), T('במקום הברגה יש חריצים טבעתיים. כלי מושך את הפין ולוחץ צווארון לתוך החריצים, וכשהצווארון נעול קצה הפין נשבר. החיבור קבוע ולא משתחרר ברטט.', 'Instead of a thread it has annular grooves. A tool pulls the pin and swages a collar into the grooves, and once the collar is locked the pintail breaks off. The joint is permanent and does not loosen under vibration.')),
        (m('blind'), T('בורג עיוור', 'Blind bolt'), T('מתקינים מצד אחד בלבד. הפין מושך את קצה השרוול והוא מתעקם ויוצר ראש רחב בצד השני, ואז הבורג מהדק את החלקים.', 'Installed from one side only. The pin draws the end of the sleeve, which buckles into a wide head on the far side, and then the bolt clamps the parts.')),
        (m('qturn'), T('מהדק רבע סיבוב', 'Quarter-turn fastener'), T('פין עם חריץ ספירלי ומקבל עם קפיץ. רבע סיבוב בלבד סוגר או פותח, ולכן משתמשים בו בלוחות גישה שפותחים לעתים קרובות.', 'A stud with a spiral cam slot and a spring receptacle. A quarter turn closes or opens it, so it is used on access panels that are opened often.')),
        (m('shim'), T('שים', 'Shim'), T('עלה דק שממלא מרווח, מיישר או מגביה רכיב. שים שכבתי בנוי מעלים דקים שאפשר לקלף אחד אחד עד שמגיעים לעובי הנכון.', 'A thin sheet that fills a gap, aligns or raises a component. A laminated shim is a stack of foils that can be peeled off one at a time to reach the right thickness.'))])


def strip_fig():
    o = [svg_open(440, 196, 'str', T('תלישת הברגה: איפה נגזרת ההברגה', 'Thread stripping: where the thread shears'))]
    for cx, lab, inner in ((110, T('תלישת ההברגה הפנימית', 'internal thread strips'), True), (330, T('תלישת ההברגה של הבורג', 'bolt thread strips'), False)):
        o.append(rect(cx - 90, 40, 180, 120, 'q-part')); o.append(rect(cx - 26, 20, 52, 140, 'c6-steel'))
        for k in range(9):
            y = 52 + k * 12
            o.append(path('M%d,%d l-10,6 l10,6' % (cx - 26, y), 'p8-tooth')); o.append(path('M%d,%d l10,6 l-10,6' % (cx + 26, y), 'p8-tooth'))
        xs = cx - 36 if inner else cx - 22
        o.append(line(xs, 44, xs, 156, 'p8-shear')); o.append(line(2 * cx - xs, 44, 2 * cx - xs, 156, 'p8-shear'))
        o.append(arrow(cx, 18, cx, 4)); o.append(text(cx, 182, lab, 'dg-lab', 'middle'))
    o.append(text(220, 32, T('קו הגזירה', 'shear line'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def loosen_fig():
    o = [svg_open(440, 186, 'lsn', T('התרופפות מרטט רוחבי', 'Self-loosening under transverse vibration'))]
    o.append(rect(20, 70, 160, 26, 'q-part')); o.append(rect(20, 96, 160, 26, 'q-part')); o.append(rect(90, 50, 20, 92, 'c6-steel'))
    o.append(rect(80, 40, 40, 14, 'c6-steel')); o.append(rect(80, 138, 40, 14, 'c6-steel'))
    o.append(arrow(150, 83, 186, 83)); o.append(arrow(186, 83, 150, 83)); o.append(text(100, 172, T('החלקה רוחבית הלוך ושוב', 'transverse slip back and forth'), 'dg-ax', 'middle'))
    x0, y0, x1 = 230, 150, 430
    o.append(line(x0, y0, x1, y0, 'dg-ax')); o.append(line(x0, y0, x0, 20, 'dg-ax'))
    o.append(poly([(x0, 40), (x0 + 200, 46)], 'p8-good'))
    o.append(poly([(x0 + i * 4, 40 + 100 * (1 - math.exp(-i / 14))) for i in range(51)], 'h6-curve'))
    o.append(text(x0 + 196, 38, T('עם נעילה מתאימה', 'with suitable locking'), 'dg-ax', 'end'))
    o.append(text(x0 + 196, 132, T('בלי נעילה', 'without locking'), 'dg-ax', 'end'))
    o.append(text(x1, y0 + 16, T('מחזורים', 'cycles'), 'dg-ax', 'end')); o.append(text(x0 + 4, 16, T('כוח הידוק', 'preload'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def seq_fig():
    o = [svg_open(440, 220, 'seq', T('סדר הידוק צולב לאוגן של ⁦8⁩ ברגים', 'Cross pattern for an 8-bolt flange'))]
    cx, cy, R = 120, 110, 78
    o.append(circ(cx, cy, 96, 'q-part')); o.append(circ(cx, cy, 44, 'p8-bore'))
    order = [1, 5, 3, 7, 2, 6, 4, 8]
    pos = {}
    for k in range(8):
        a_ = math.radians(-90 + k * 45)
        x, y = cx + R * math.cos(a_), cy + R * math.sin(a_)
        o.append(circ(x, y, 11, 'c6-steel')); pos[k] = (x, y)
    seqpos = [0, 4, 2, 6, 1, 5, 3, 7]
    for k in range(8):
        x, y = pos[k]; o.append(text(x, y + 4, str(k + 1), 'dg-lab dark', 'middle'))
    for n in range(3):
        (xa, ya), (xb, yb) = pos[seqpos[n]], pos[seqpos[n + 1]]
        o.append(line(xa, ya, xb, yb, 'p8-path'))
    steps = [T('סבב 1: ⁦20–30%⁩ מהמומנט, בסדר הצולב', 'pass 1: 20–30%, cross'), T('סבב 2: ⁦50–70%⁩, בסדר הצולב', 'pass 2: 50–70%, cross'), T('סבב 3: ⁦100%⁩, בסדר הצולב', 'pass 3: 100%, cross'), T('סבב 4: ⁦100%⁩ במעגל, לבדיקה', 'pass 4: 100%, circular')]
    o.append(text(250, 40, T('סדר ההידוק: 1-5-3-7-2-6-4-8', 'tightening order: 1-5-3-7-2-6-4-8'), 'dg-lab'))
    for k, s in enumerate(steps):
        o.append(text(250, 72 + k * 24, s, 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def align_minis():
    def m(kind):
        if kind == 'hl':
            o = rect(10, 14, 40, 46, 'q-part') + rect(56, 20, 40, 46, 'q-part') + line(6, 37, 52, 37, 'q-cl') + line(54, 43, 102, 43, 'q-cl') + line(104, 37, 104, 43, 'm-dim')
        elif kind == 'par':
            o = rect(10, 14, 40, 46, 'q-part') + '<g transform="rotate(5 76 37)">' + rect(58, 14, 40, 46, 'q-part') + '</g>' + line(50, 14, 56, 14, 'm-dim') + line(50, 60, 62, 60, 'm-dim')
        elif kind == 'rot':
            o = circ(55, 37, 28, 'q-part') + ''.join(circ(55 + 20 * math.cos(math.radians(a_)), 37 + 20 * math.sin(math.radians(a_)), 3, 'p8-hole') for a_ in range(0, 360, 60))
            o += ''.join(circ(55 + 20 * math.cos(math.radians(a_ + 10)), 37 + 20 * math.sin(math.radians(a_ + 10)), 3, 'p8-ghost') for a_ in range(0, 360, 60))
        else:
            o = rect(10, 14, 36, 46, 'q-part') + rect(66, 14, 36, 46, 'q-part') + line(46, 66, 66, 66, 'm-dim') + text(56, 10, T('רווח', 'gap'), 'dg-ax', 'middle')
        return mini(110, 74, o)
    return grid([
        (m('hl'), T('היסט מרכזים', 'Centreline high/low'), T('הצירים של שני האוגנים לא באותו קו.', 'The two flange axes are not on one line.')),
        (m('par'), T('חוסר הקבלה', 'Faces not parallel'), T('הרווח בצד אחד גדול מבצד השני, והאטם נלחץ לא שווה.', 'The gap on one side is larger than on the other, and the gasket is squeezed unevenly.')),
        (m('rot'), T('סיבוב חורים', 'Rotational (bolt holes)'), T('החורים של שני האוגנים לא נופלים זה על זה, והברגים נכנסים בכוח.', 'The holes of the two flanges do not line up, and the bolts have to be forced in.')),
        (m('gap'), T('רווח גדול מדי', 'Excessive gap'), T('הברגים צריכים למשוך את האוגנים זה לזה, ומאבדים כוח שהיה צריך ללחוץ את האטם.', 'The bolts must pull the flanges together and lose force that should have squeezed the gasket.'))])


def wrench_fig():
    o = [svg_open(440, 150, 'twr', T('מפתח מומנט מסוג קליק', 'Click-type torque wrench'))]
    o.append(rect(20, 60, 300, 30, 'q-box', 14)); o.append(circ(350, 75, 26, 'c6-steel')); o.append(rect(342, 67, 16, 16, 'p8-hole'))
    o.append(path('M80,75 ' + ' '.join('l6,-9 l6,18 l6,-9' for _ in range(9)), 'p8-coil'))
    o.append(rect(40, 66, 30, 18, 'c6-steel')); o.append(circ(250, 75, 7, 'c6-steel')); o.append(path('M257,68 L300,64 L300,86 L257,82 Z', 'c6-steel'))
    o.append(text(55, 52, T('בורג כיוון', 'adjusting screw'), 'dg-ax', 'middle')); o.append(text(140, 52, T('קפיץ', 'spring'), 'dg-ax', 'middle'))
    o.append(text(250, 108, T('כדור בשקע', 'ball in socket'), 'dg-ax', 'middle')); o.append(text(350, 118, T('ראש', 'head'), 'dg-ax', 'middle'))
    o.append(text(220, 140, T('כשהמומנט מגיע לערך שנקבע, הכדור קופץ מהשקע ונשמע קליק', 'at the set torque the ball pops out of its socket with a click'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def tensioner_fig():
    o = [svg_open(440, 210, 'ten', T('מותחן הידראולי לברגים', 'Hydraulic bolt tensioner'))]
    o.append(rect(40, 150, 220, 40, 'q-part')); o.append(rect(134, 24, 32, 166, 'c6-steel'))
    o.append(rect(96, 96, 108, 54, 'p8-bridge')); o.append(rect(104, 108, 92, 34, 'p8-window'))
    o.append(rect(134, 96, 32, 54, 'c6-steel')); o.append(rect(118, 122, 64, 20, 'c6-steel')); o.append(text(150, 136, T('אום', 'nut'), 'dg-lab dark', 'middle'))
    o.append(rect(92, 56, 116, 40, 'p8-cyl')); o.append(rect(110, 46, 80, 12, 'p8-piston')); o.append(rect(124, 24, 52, 22, 'c6-steel'))
    o.append(arrow(150, 20, 150, 4)); o.append(line(210, 76, 250, 76, 'm7-pipe'))
    labs = [(260, 34, T('אום משיכה', 'puller nut')), (260, 62, T('בוכנה ותא לחץ', 'piston and load cell')), (260, 110, T('גשר עם חלון', 'bridge with window')), (260, 142, T('את האום מסובבים מוט דרך החלון', 'nut run down via window'))]
    for x, y, t in labs: o.append(text(x + 8, y, t, 'dg-ax'))
    o.append(text(220, 204, T('מותחים את הבורג בלחץ, מורידים את האום, ומשחררים: האום שומר את המתיחה', 'stretch the bolt hydraulically, run the nut down, release: the nut keeps the stretch'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def stretch_fig():
    o = [svg_open(440, 170, 'stc', T('מדידת התארכות הבורג', 'Measuring bolt elongation'))]
    o.append(rect(40, 50, 200, 26, 'q-part')); o.append(rect(40, 76, 200, 26, 'q-part'))
    o.append(rect(70, 30, 140, 92, 'c6-steel')); o.append(rect(60, 22, 160, 12, 'c6-steel'))
    o.append(rect(240, 46, 40, 60, 'c6-steel')); o.append(rect(280, 70, 34, 12, 'c6-steel'))
    o.append(rect(314, 64, 14, 24, 'q-box', 3)); o.append(text(321, 54, T('מתמר על-קולי', 'ultrasonic transducer'), 'dg-ax', 'middle'))
    o.append(line(312, 76, 66, 76, 'p8-pulse')); o.append(line(36, 28, 36, 110, 'm-dim'))
    o.append(text(140, 140, T('אורך אפקטיבי ⁦L⁩', 'effective length L'), 'dg-lab', 'middle'))
    o.append(text(220, 162, T('⁦ΔL = F·L / (E·As)⁩', 'ΔL = F·L / (E·As)'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def key_fig():
    o = [svg_open(440, 200, 'key', T('מפתח מקבילי לפי ⁦DIN 6885⁩', 'Parallel key to DIN 6885'))]
    cx, cy = 120, 110
    o.append(circ(cx, cy, 86, 'q-part')); o.append(circ(cx, cy, 52, 'c6-steel'))
    o.append(rect(cx - 12, cy - 66, 24, 28, 'p8-key'))
    o.append(line(cx + 20, cy - 52, cx + 40, cy - 52, 'dg-dash')); o.append(line(cx + 40, cy - 52, cx + 40, cy - 40, 'm-dim'))
    o.append(line(cx - 12, cy - 74, cx + 12, cy - 74, 'm-dim')); o.append(text(cx, cy - 78, 'b', 'dg-name', 'middle'))
    o.append(text(cx + 44, cy - 50, 't₁', 'dg-name')); o.append(text(cx - 40, cy - 54, 't₂', 'dg-name', 'end'))
    o.append(text(cx, cy + 6, T('ציר', 'shaft'), 'dg-lab dark', 'middle')); o.append(text(cx, cy + 74, T('רכזת', 'hub'), 'dg-lab', 'middle'))
    rows = [('d', '22–30'), ('b × h', '8 × 7'), ('t₁', '4'), ('t₂', '3.3')]
    o.append(text(270, 50, T('דוגמה לציר בקוטר ⁦22–30⁩ מ"מ:', 'Example for a 22–30 mm shaft:'), 'dg-lab'))
    for k, (a_, b_) in enumerate(rows):
        o.append(text(280, 80 + k * 24, a_, 'dg-name')); o.append(text(340, 80 + k * 24, b_, 'dg-lab'))
    o.append('</svg>')
    return ''.join(o)


def taper_fig():
    o = [svg_open(440, 170, 'tpb', T('תותב חרוטי נועל', 'Taper lock bushing'))]
    o.append(rect(40, 20, 160, 130, 'q-part')); o.append(path('M80,40 L160,46 L160,124 L80,130 Z', 'c6-steel')); o.append(rect(80, 70, 80, 30, 'p8-shaft'))
    o.append(line(80, 40, 80, 130, 'p8-split')); o.append(rect(170, 74, 30, 10, 'p8-screw')); o.append(text(220, 82, T('בורג שקוע', 'grub screw'), 'dg-ax'))
    o.append(text(120, 90, T('ציר', 'shaft'), 'dg-lab dark', 'middle')); o.append(text(120, 34, T('תותב מפוצל', 'split bush'), 'dg-ax', 'middle'))
    o.append(text(220, 40, T('הברגים דוחפים את התותב פנימה בחרוט', 'the screws push the bush into the taper'), 'dg-ax'))
    o.append(text(220, 120, T('התותב מתכווץ ונצמד לציר', 'the bush contracts and grips the shaft'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def press_fig():
    o = [svg_open(440, 220, 'prf', T('הרכבה בלחץ: חפיפה הופכת ללחץ מגע', 'Press fit: interference becomes contact pressure'))]
    o.append(rect(150, 30, 120, 120, 'q-part')); o.append(rect(30, 66, 240, 48, 'c6-steel'))
    for x in range(160, 266, 14):
        o.append(arrow(x, 56, x, 64)); o.append(arrow(x, 124, x, 116))
    o.append(arrow(20, 90, 4, 90) if False else arrow(4, 90, 26, 90)); o.append(text(14, 80, 'F', 'dg-name', 'middle'))
    o.append(line(280, 66, 280, 114, 'm-dim')); o.append(text(286, 94, 'd', 'dg-name'))
    o.append(line(300, 30, 300, 150, 'm-dim')); o.append(text(306, 94, 'D', 'dg-name'))
    o.append(line(150, 160, 270, 160, 'm-dim')); o.append(text(210, 174, 'L', 'dg-name', 'middle'))
    o.append(text(220, 196, '⁦p = E·δ·(D² − d²) / (2·d·D²)⁩   ·   ⁦F = π·d·L·μ·p⁩', 'dg-lab', 'middle'))
    o.append(text(10, 214, T('⁦δ⁩ = חפיפה בקוטר', 'δ = diametral interference'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def heat_fig():
    o = [svg_open(440, 170, 'bht', T('חימום מסב להרכבה', 'Heating a bearing for mounting'))]
    o.append(rect(40, 110, 160, 30, 'q-box', 4)); o.append(rect(110, 30, 20, 80, 'c6-steel')); o.append(rect(80, 24, 80, 10, 'c6-steel'))
    o.append(rect(72, 54, 96, 30, 'p8-ring')); o.append(text(120, 156, T('מחמם אינדוקציה', 'induction heater'), 'dg-ax', 'middle'))
    for k in range(3): o.append(path('M%d,48 q4,-8 0,-16 q-4,-8 0,-16' % (90 + k * 30), 'p8-heat'))
    o.append(text(240, 50, T('הטבעת מתרחבת מעבר לחפיפה', 'ring grows past the interference'), 'dg-ax'))
    o.append(text(240, 80, '⁦ΔT = δ / (α·d)⁩', 'dg-lab')); o.append(text(240, 110, T('ועוד מרווח ביטחון', 'plus a safety margin'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def adhesive_minis():
    def m(kind):
        if kind == 'shear':
            o = rect(8, 26, 60, 10, 'q-part') + rect(42, 36, 60, 10, 'q-part') + rect(42, 34, 26, 4, 'p8-glue') + arrow(30, 31, 6, 31) + arrow(80, 41, 104, 41)
        elif kind == 'tension':
            o = rect(30, 8, 50, 24, 'q-part') + rect(30, 34, 50, 2, 'p8-glue') + rect(30, 36, 50, 24, 'q-part') + arrow(55, 8, 55, 0) + arrow(55, 60, 55, 70)
        elif kind == 'cleav':
            o = rect(10, 20, 80, 10, 'q-part') + rect(10, 30, 80, 2, 'p8-glue') + rect(10, 32, 80, 10, 'q-part') + arrow(86, 20, 86, 6) + arrow(86, 42, 86, 56)
        elif kind == 'peel':
            o = rect(10, 40, 90, 10, 'q-part') + rect(10, 38, 50, 2, 'p8-glue') + path('M10,38 H60 Q78,36 88,14', 'p8-flex') + arrow(88, 14, 96, 4)
        elif kind == 'lap':
            o = rect(6, 24, 50, 8, 'q-part') + rect(54, 24, 50, 8, 'q-part') + rect(30, 32, 50, 3, 'p8-glue') + rect(30, 35, 50, 8, 'q-part') + rect(30, 21, 50, 3, 'p8-glue') + rect(30, 13, 50, 8, 'q-part')
        else:
            o = path('M6,30 L70,30 L40,44 L6,44 Z', 'q-part') + path('M70,30 L104,30 L104,44 L40,44 Z', 'q-part') + line(70, 30, 40, 44, 'p8-glueline')
        return mini(110, 74, o)
    return grid([
        (m('shear'), T('גזירה', 'Shear'), T('העומס מחליק את החלקים זה על זה, והוא מתפזר על כל שטח ההדבקה. זה המצב הטוב לדבק.', 'The load slides the parts over each other and spreads over the whole bond. This is the good case for adhesive.')),
        (m('tension'), T('מתיחה', 'Tension'), T('משיכה ישרה בניצב לשכבת הדבק, מפוזרת על כל השטח.', 'A straight pull normal to the bond line, spread over the whole area.')),
        (m('cleav'), T('פיצול', 'Cleavage'), T('משיכה בקצה אחד של חיבור קשיח: הקצה הזה נושא כמעט את כל העומס. נמנעים מזה.', 'A pull at one edge of a stiff joint: that edge carries almost all the load. Avoid it.')),
        (m('peel'), T('קילוף', 'Peel'), T('כמו פיצול, אבל אחד החלקים גמיש ומתקלף. גם ממנו נמנעים.', 'Like cleavage, but one part is flexible and peels away. It is avoided too.')),
        (m('lap'), T('חפייה כפולה', 'Double lap'), T('שני לוחות כיסוי מבטלים את ההיסט של חפייה יחידה ומקטינים את הפיצול בקצוות.', 'Two cover plates cancel the offset of a single lap and reduce cleavage at the ends.')),
        (m('scarf'), T('חיבור משופע', 'Scarf joint'), T('חיתוך באלכסון מגדיל את שטח ההדבקה ומעביר את העומס כגזירה, בלי היסט.', 'A diagonal cut enlarges the bond area and carries the load as shear, with no offset.'))])


def hole_fig():
    o = [svg_open(440, 186, 'clh', T('חור מעבר לבורג', 'Clearance hole for a bolt'))]
    o.append(rect(30, 70, 70, 60, 'q-part')); o.append(rect(124, 70, 70, 60, 'q-part')); o.append(rect(100, 70, 24, 60, 'p8-bore'))
    o.append(rect(103, 40, 18, 110, 'c6-steel')); o.append(rect(86, 26, 52, 16, 'c6-steel'))
    o.append(line(100, 158, 124, 158, 'm-dim')); o.append(text(112, 174, T('חור', 'hole'), 'dg-ax', 'middle'))
    rows = [('M3', '3.2', '3.4', '3.6'), ('M4', '4.3', '4.5', '4.8'), ('M5', '5.3', '5.5', '5.8'), ('M6', '6.4', '6.6', '7'), ('M8', '8.4', '9', '10'), ('M10', '10.5', '11', '12')]
    xs = [240, 300, 350, 400]
    for x, h in zip(xs, ['', T('צמוד', 'fine'), T('רגיל', 'medium'), T('רחב', 'coarse')]):
        o.append(text(x, 30, h, 'dg-ax', 'middle'))
    for k, r in enumerate(rows):
        for x, v in zip(xs, r):
            o.append(text(x, 54 + k * 22, v, 'dg-name' if x == 240 else 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def bcd_fig():
    o = [svg_open(440, 200, 'bcd', T('קוטר מעגל ברגים', 'Bolt circle diameter'))]
    cx, cy, R = 120, 100, 70
    o.append(circ(cx, cy, 90, 'q-part')); o.append(circ(cx, cy, R, 'q-cl')); o.append(line(cx - 96, cy, cx + 96, cy, 'q-cl')); o.append(line(cx, cy - 96, cx, cy + 96, 'q-cl'))
    for k in range(6):
        a_ = math.radians(15 + k * 60)
        o.append(circ(cx + R * math.cos(a_), cy - R * math.sin(a_), 8, 'p8-hole'))
    a0 = math.radians(15)
    o.append(line(cx, cy, cx + R * math.cos(a0), cy - R * math.sin(a0), 'm-dim'))
    o.append(path('M%s,%s A30,30 0 0,0 %s,%s' % (f(cx + 30), f(cy), f(cx + 30 * math.cos(a0)), f(cy - 30 * math.sin(a0))), 'm-dim'))
    o.append(text(cx + 38, cy - 2, 'θ₀', 'dg-name'))
    o.append(text(270, 50, '⁦x = (BCD/2)·cos(θ₀ + 360°·i/n)⁩', 'dg-lab')); o.append(text(270, 80, '⁦y = (BCD/2)·sin(θ₀ + 360°·i/n)⁩', 'dg-lab'))
    o.append(text(270, 110, T('מרחק בין חורים סמוכים:', 'between adjacent holes:'), 'dg-ax')); o.append(text(270, 136, '⁦BCD·sin(180°/n)⁩', 'dg-lab'))
    o.append('</svg>')
    return ''.join(o)


def W(t, en=None):
    return a('https://en.wikipedia.org/wiki/' + t, ('ויקיפדיה, ⁦%s⁩' if B.LANG == 'he' else 'Wikipedia, %s') % (en or t.replace('_', ' ')))


def fst_cards():
    h = []
    h.append(card(T('הידוק במומנט וזווית, והידוק עד כניעה', 'Torque-angle and torque-to-yield tightening'), tqa_fig() +
        p('בהידוק במומנט וזווית מהדקים קודם למומנט נמוך שמושיב את החלקים, ואחר כך מסובבים בזווית קבועה. הזווית קובעת את ההתארכות, ולכן החיכוך משפיע הרבה פחות על הכוח. בהידוק עד כניעה (⁦TTY⁩) ממשיכים מעט אל מעבר לגבול האלסטי: הבורג מתארך לצמיתות, ולכן בדרך כלל לא משתמשים בו שוב.',
          'In torque-angle tightening the joint is first brought to a low snug torque that seats the parts, and then turned through a set angle. The angle sets the stretch, so friction matters much less to the preload. In torque-to-yield (TTY) the bolt goes slightly past its elastic limit: it is permanently stretched, so it is usually not reused.') +
        src(a('https://stahlwille.com/en_au/news/torque-angle-tightening/43216656', 'STAHLWILLE, ⁦Torque-angle tightening⁩') + '; ' + a('https://accu.co.uk/p/535-what-is-torque-to-yield-understanding-tty-bolts-tightening', 'Accu, ⁦What is torque to yield⁩') + '. העקומה סכמטית.',
            a('https://stahlwille.com/en_au/news/torque-angle-tightening/43216656', 'STAHLWILLE, Torque-angle tightening') + '; ' + a('https://accu.co.uk/p/535-what-is-torque-to-yield-understanding-tty-bolts-tightening', 'Accu, What is torque to yield') + '. The curve is schematic.')))
    meth = [('1.6', T('מפתח מומנט, ערך שנקבע בניסוי (⁦1.4–1.6⁩)', 'torque wrench, value set by test (1.4–1.6)')), ('2.0', T('מפתח מומנט, ערך מוערך מחיכוך (⁦1.6–2.0⁩)', 'torque wrench, value estimated from friction (1.6–2.0)')),
            ('4', T('מפתח הלם או ביד (⁦2.5–4⁩)', 'impact wrench or by hand (2.5–4)')), ('1.4', T('מומנט וזווית, או עד כניעה (⁦1.2–1.4⁩)', 'torque-angle or to yield (1.2–1.4)')),
            ('1.4h', T('מותחן הידראולי (⁦1.1–1.4⁩)', 'hydraulic tensioner (1.1–1.4)')), ('1.2', T('בקרת התארכות על-קולית (⁦1.1–1.2⁩)', 'ultrasonic elongation control (1.1–1.2)'))]
    sizes = [('8|1.25', 'M8'), ('10|1.5', 'M10'), ('12|1.75', 'M12'), ('16|2', 'M16'), ('20|2.5', 'M20')]
    h.append(ex_card('alpha-ex', T('דוגמה פתורה: מקדם ההידוק ⁦αA⁩', 'Worked example: the tightening factor αA'),
        p('כל שיטת הידוק משאירה פיזור בכוח. ⁦αA = Fmax/Fmin⁩: אם החיבור צריך לפחות ⁦Fmin⁩, הבורג חייב לעמוד ב-⁦αA·Fmin⁩. החישוב לוקח את הקצה העליון של הטווח.', 'Every tightening method leaves scatter in the preload. αA = Fmax/Fmin: if the joint needs at least Fmin, the bolt must withstand αA·Fmin. The calculation takes the top of the range.'),
        [selbox('שיטת הידוק', 'Tightening method', 'm', meth, '1.6'), inp('כוח הידוק מזערי נדרש (קילו-ניוטון)', 'Minimum preload needed (kN)', 'fmin', '40', 1, 0),
         selbox('בורג', 'Bolt', 'size', sizes, '12|1.75'), selbox('דרגת חוזק', 'Property class', 'cls', [('640', '8.8'), ('940', '10.9'), ('1100', '12.9')], '940')],
        src('ערכי ⁦αA⁩ לפי ⁦VDI 2230⁩, כפי שמובאים ב-' + a('https://media.bossard.com/-/media/bossard-group/website/documents/technical-resources/en/f-045-en.pdf', '⁦Bossard F.045⁩') + '; חוזק כניעה לפי ⁦ISO 898-1⁩ ב-' + a('https://www.westfieldfasteners.co.uk/Ref-Strength-Spec.html', 'Westfield') + '; שטח מאמץ לפי ' + a('https://help.solidworks.com/2017/English/SolidWorks/cworks/r_Tensile_Stress_Area_Bolt.htm', 'SOLIDWORKS') + '. גבול ההשוואה (⁦90%⁩ מהכניעה על שטח המאמץ) לא כולל את מאמץ הפיתול בזמן הידוק במומנט, ולכן הוא הערכה אופטימית; החישוב המלא לפי ⁦VDI 2230⁩.',
            'αA values per VDI 2230 as given in ' + a('https://media.bossard.com/-/media/bossard-group/website/documents/technical-resources/en/f-045-en.pdf', 'Bossard F.045') + '; yield strength per ISO 898-1 at ' + a('https://www.westfieldfasteners.co.uk/Ref-Strength-Spec.html', 'Westfield') + '; stress area per ' + a('https://help.solidworks.com/2017/English/SolidWorks/cworks/r_Tensile_Stress_Area_Bolt.htm', 'SOLIDWORKS') + '. The comparison limit (90% of yield on the stress area) leaves out the torsion during torque tightening, so it is optimistic; the full calculation is per VDI 2230.')))
    h.append(card(T('נעילה, סימון ובקרת מתיחה', 'Locking, marking and tension checks'), lock_minis() +
        src(W('Nyloc_nut') + '; ' + W('Flange_nut') + '; ' + a('https://medium.com/faa/safety-wire-8b922cb0e3b7', '⁦FAA⁩, ⁦Safety wire⁩') + ' (⁦AC 43.13-1B⁩); ' + a('https://www.assemblymag.com/articles/95921-simple-test-determines-cause-of-loose-fasteners', '⁦Assembly⁩, ⁦torque stripe⁩') + '; ' + a('https://www.fhwa.dot.gov/bridge/dti.cfm', '⁦FHWA⁩, ⁦DTI⁩') + ' (⁦ASTM F959⁩). השרטוטים סכמטיים.',
            W('Nyloc_nut') + '; ' + W('Flange_nut') + '; ' + a('https://medium.com/faa/safety-wire-8b922cb0e3b7', 'FAA, Safety wire') + ' (AC 43.13-1B); ' + a('https://www.assemblymag.com/articles/95921-simple-test-determines-cause-of-loose-fasteners', 'Assembly, torque stripe') + '; ' + a('https://www.fhwa.dot.gov/bridge/dti.cfm', 'FHWA, DTI') + ' (ASTM F959). The drawings are schematic.')))
    h.append(card(T('מהדקים מיוחדים', 'Special fasteners'), special_minis() +
        src(a('https://standards.globalspec.com/std/1293955/din-7984', '⁦DIN 7984⁩') + ' (כושר עמידה מופחת); ' + a('https://open-exam-prep.com/study-guides/faa-ap/airframe-structures-flight-controls-and-airframe-inspection/sheet-metal-repairs-fasteners-and-riveting-judgment', 'מידות הראש לפי ⁦AC 43.13-1B⁩') + '; ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10967419', 'פטנט ⁦US 10967419⁩ (⁦lockbolt⁩)') + '; ' + a('https://patents.google.com/patent/US5178502A/en', 'פטנט ⁦US 5178502⁩ (בורג עיוור)') + '; ' + W('Dzus_fastener') + '; ' + W('Shim_(spacer)', 'Shim') + '.',
            a('https://standards.globalspec.com/std/1293955/din-7984', 'DIN 7984') + ' (reduced loadability); ' + a('https://open-exam-prep.com/study-guides/faa-ap/airframe-structures-flight-controls-and-airframe-inspection/sheet-metal-repairs-fasteners-and-riveting-judgment', 'head proportions per AC 43.13-1B') + '; ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10967419', 'patent US 10967419 (lockbolt)') + '; ' + a('https://patents.google.com/patent/US5178502A/en', 'patent US 5178502 (blind bolt)') + '; ' + W('Dzus_fastener') + '; ' + W('Shim_(spacer)', 'Shim') + '.')))
    h.append(card(T('תלישת הברגה', 'Thread stripping'), strip_fig() +
        p('כשההברגה נתלשת, החומר נגזר לאורך גליל. אם החומר של ההברגה הפנימית חלש יותר (למשל בורג פלדה באלומיניום), הגזירה עוברת בקוטר החיצוני של הבורג; אם הבורג חלש יותר, היא עוברת בקוטר הפנימי של ההברגה הפנימית. אורך הברגה ארוך יותר מגדיל את שטח הגזירה. חישוב לדוגמה בדף הקשיחים, בלשונית השרטוטים.',
          'When a thread strips, the material shears along a cylinder. If the internal thread is the weaker material (for example a steel bolt in aluminium), the shear runs at the bolt\'s major diameter; if the bolt is weaker, it runs at the minor diameter of the internal thread. A longer engagement enlarges the shear area. A worked example is on the inserts page, drawings tab.') +
        src(a('https://engineersedge.com/calculators/thread_shear_area_15876.htm', '⁦Engineers Edge⁩, שטח גזירה לפי ⁦ASME B1.1⁩') + '. השרטוט סכמטי.', a('https://engineersedge.com/calculators/thread_shear_area_15876.htm', 'Engineers Edge, shear area per ASME B1.1') + '. The drawing is schematic.')))
    h.append(card(T('התרופפות ברגים', 'Bolt self-loosening'), loosen_fig() +
        p('הסיבה העיקרית להתרופפות היא החלקה רוחבית חוזרת בין החלקים. בכל החלקה ההברגה וראש הבורג משתחררים לרגע מהחיכוך, והבורג מסתובב מעט אחורה. בדיקת ⁦Junker⁩ מזיזה את החיבור רוחבית ומודדת כמה כוח הידוק נשאר. הפתרון הראשון הוא כוח הידוק גבוה מספיק כדי שלא תהיה החלקה.',
          'The main cause of loosening is repeated transverse slip between the parts. At each slip the thread and the head briefly lose their friction, and the bolt turns back slightly. The Junker test moves the joint sideways and measures how much preload remains. The first remedy is enough preload that there is no slip.') +
        src(W('Junker_test') + '; ' + a('https://www.machinedesign.com/archive/ramp-breaks-common-thread-fastener-failures', '⁦Machine Design⁩') + '. הגרף סכמטי.', W('Junker_test') + '; ' + a('https://www.machinedesign.com/archive/ramp-breaks-common-thread-fastener-failures', 'Machine Design') + '. The plot is schematic.')))
    h.append(card(T('סדר הידוק', 'Tightening sequence'), seq_fig() +
        p('מהדקים בסדר צולב ובכמה סבבים, כדי שהאוגן יתקרב באופן שווה והאטם יילחץ אחיד. הידוק סביב המעגל או בסדר אקראי מעקם את האוגן ויוצר דליפות.', 'Tighten in a cross pattern and in several passes, so the flange closes evenly and the gasket is squeezed uniformly. Going round the circle or in random order distorts the flange and causes leaks.') +
        src(a('https://blog.projectmaterials.com/quick-answers/epc/flange-bolt-tightening-sequence/', '⁦Project Materials⁩, לפי ⁦ASME PCC-1⁩') + '. אחוזי המומנט לכל סבב לפי אותו מקור.', a('https://blog.projectmaterials.com/quick-answers/epc/flange-bolt-tightening-sequence/', 'Project Materials, per ASME PCC-1') + '. The torque percentages per pass are from the same source.')))
    h.append(card(T('יישור אוגנים', 'Flange alignment'), align_minis() +
        src('סוגי חוסר היישור לפי ' + a('https://blog.projectmaterials.com/quick-answers/flanges/what-is-flange-alignment/', '⁦Project Materials⁩') + '; הסבולות המספריות בנספח ⁦E⁩ של ⁦ASME PCC-1⁩.', 'misalignment types per ' + a('https://blog.projectmaterials.com/quick-answers/flanges/what-is-flange-alignment/', 'Project Materials') + '; the numerical limits are in Appendix E of ASME PCC-1.')))
    h.append(card(T('מפתח מומנט', 'Torque wrench'), wrench_fig() +
        p('במפתח מסוג קליק קפיץ לוחץ כדור לתוך שקע. בורג הכיוון שבידית קובע כמה הקפיץ דחוס, וזה הערך שבו הכדור קופץ. אחרי הקליק מפסיקים למשוך: המפתח לא מחליק, והמשך משיכה מוסיף מומנט.', 'In a click-type wrench a spring presses a ball into a socket. The adjusting screw in the handle sets how far the spring is compressed, and that is the value at which the ball pops out. After the click, stop pulling: the wrench does not slip, and pulling on adds torque.') +
        src(W('Torque_wrench') + '. השרטוט סכמטי.', W('Torque_wrench') + '. The drawing is schematic.')))
    h.append(card(T('מותחן הידראולי לברגים', 'Hydraulic bolt tensioner'), tensioner_fig() +
        p('המותחן מושך את הבורג ישירות בלחץ הידראולי, בלי לסובב אותו, ולכן החיכוך בהברגה לא משנה את הכוח. כשהלחץ משתחרר חלק מהמתיחה הולך לאיבוד עד שהאום מתיישב, ולכן מותחים מעט יותר מהיעד. מתאים לברגים גדולים ולהידוק כמה ברגים בבת אחת.',
          'The tensioner pulls the bolt directly with hydraulic pressure, without turning it, so thread friction does not change the force. When the pressure is released some stretch is lost before the nut seats, so the bolt is stretched slightly beyond the target. It suits large bolts and tightening several at once.') +
        src(a('https://www.nord-lock.com/boltight/how-it-works', '⁦Nord-Lock Boltight⁩') + '; ' + a('https://www.assemblymag.com/articles/84466-stretch-bolts-for-precise-assembly', '⁦Assembly⁩') + '.', a('https://www.nord-lock.com/boltight/how-it-works', 'Nord-Lock Boltight') + '; ' + a('https://www.assemblymag.com/articles/84466-stretch-bolts-for-precise-assembly', 'Assembly') + '.')))
    h.append(card(T('מדידת התארכות הבורג', 'Measuring bolt elongation'), stretch_fig() +
        p('בתחום האלסטי הכוח בבורג יחסי להתארכות, וחיכוך לא משפיע על הקשר. מודדים את האורך לפני ההידוק ואחריו, במיקרומטר או במתמר על-קולי שמודד את זמן ההד לאורך הבורג.', 'In the elastic range the bolt force is proportional to its elongation, and friction plays no part. The length is measured before and after tightening, with a micrometer or with an ultrasonic transducer that times the echo along the bolt.') +
        src(a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7360435', 'פטנט ⁦US 7360435⁩') + '; ' + a('https://online.flippingbook.com/view/954046886/181', '⁦Machinery\'s Handbook⁩') + '.', a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7360435', 'patent US 7360435') + '; ' + a('https://online.flippingbook.com/view/954046886/181', "Machinery's Handbook") + '.')))
    h.append(ex_card('stretch-ex', T('דוגמה פתורה: התארכות בורג מכוח ההידוק', 'Worked example: bolt elongation from preload'),
        p('בורג ⁦M12×1.75⁩ בכוח של ⁦40⁩ קילו-ניוטון ואורך אפקטיבי של ⁦60⁩ מ"מ. החישוב משתמש בשטח המאמץ לכל האורך, ולכן הוא הערכה פשוטה.', 'An M12×1.75 bolt at 40 kN with a 60 mm effective length. The calculation uses the stress area over the whole length, so it is a simple estimate.'),
        [inp('כוח הידוק (קילו-ניוטון)', 'Preload (kN)', 'f', '40', 1, 0), selbox('בורג', 'Bolt', 'size', sizes, '12|1.75'), inp('אורך אפקטיבי (מ"מ)', 'Effective length (mm)', 'l', '60', 1, 1), inp('מודול אלסטיות (ג\'יגה-פסקל)', 'Elastic modulus (GPa)', 'e', '200', 5, 50)],
        src('⁦ΔL = F·L/(E·A)⁩ לפי ' + a('https://www.littlepeng.com/amp/2017/07/14/bolt-load-monitoring', '⁦Bolt load monitoring⁩') + '; ⁦d₂⁩, ⁦d₃⁩ ושטח המאמץ לפי ' + a('https://help.solidworks.com/2017/English/SolidWorks/cworks/r_Tensile_Stress_Area_Bolt.htm', 'SOLIDWORKS') + '; מודול הפלדה הוא ערך הדגמה.',
            'ΔL = F·L/(E·A) per ' + a('https://www.littlepeng.com/amp/2017/07/14/bolt-load-monitoring', 'Bolt load monitoring') + '; d₂, d₃ and the stress area per ' + a('https://help.solidworks.com/2017/English/SolidWorks/cworks/r_Tensile_Stress_Area_Bolt.htm', 'SOLIDWORKS') + '; the steel modulus is a demo value.')))
    h.append(card(T('מפתח מקבילי', 'Parallel key'), key_fig() +
        p('המפתח יושב חציו בחריץ בציר וחציו בחריץ ברכזת, ומעביר את המומנט דרך הדפנות שלו. את גודל המפתח בוחרים לפי קוטר הציר.', 'The key sits half in the shaft keyway and half in the hub keyway, and transmits torque through its sides. The key size is chosen by the shaft diameter.') +
        src(a('https://fasten.it/norms/norm/din_6885-1', '⁦DIN 6885-1⁩ ב-⁦fasten.it⁩') + '. השרטוט לא בקנה מידה.', a('https://fasten.it/norms/norm/din_6885-1', 'DIN 6885-1 at fasten.it') + '. The drawing is not to scale.')))
    h.append(card(T('תותב חרוטי נועל', 'Taper lock bushing'), taper_fig() +
        p('תותב מפוצל עם חרוט חיצוני יושב בקדח חרוטי ברכזת. הברגים בחורים החצויים דוחפים אותו פנימה, הוא מתכווץ על הציר, ומתקבלת אחיזה שקולה להרכבה בכיווץ. לפירוק מעבירים בורג לחור שמוברג בצד התותב והוא דוחף אותו החוצה.',
          'A split bush with an outer taper sits in a tapered bore in the hub. The screws in the half-holes push it in, it contracts on the shaft, and the grip is equivalent to a shrink fit. To remove it, a screw goes into the hole threaded on the bush side and jacks it out.') +
        src(a('https://bepltd.com/cdn/shop/files/TAPER-BUSHES.pdf', '⁦Taper bushes⁩, ⁦BEP⁩') + '. השרטוט סכמטי.', a('https://bepltd.com/cdn/shop/files/TAPER-BUSHES.pdf', 'Taper bushes, BEP') + '. The drawing is schematic.')))
    h.append(card(T('הרכבה בלחץ', 'Press fit assembly'), press_fig() +
        p('הציר גדול מעט מהקדח. כשדוחפים אותו פנימה הרכזת מתרחבת והציר נדחס, ונוצר לחץ מגע ⁦p⁩. הכוח שנדרש ללחיצה (ואותו כוח ששומר על החיבור) הוא החיכוך על כל שטח המגע.', 'The shaft is slightly larger than the bore. Pressing it in expands the hub and compresses the shaft, which creates a contact pressure p. The force needed to press it (and the force that holds the joint) is the friction over the whole contact area.') +
        src(a('https://ns2.engineersedge.com/calculators/force_to_press_together_hub_and_shaft_15887.htm', '⁦Engineers Edge⁩') + '; לחץ המגע מנוסחת ⁦Lamé⁩ לפי ' + a('https://core.ac.uk/download/4398629.pdf', '⁦Assembly of interference fits⁩') + ' (ציר מלא ורכזת מאותו חומר). השרטוט סכמטי.',
            a('https://ns2.engineersedge.com/calculators/force_to_press_together_hub_and_shaft_15887.htm', 'Engineers Edge') + '; contact pressure from the Lamé equations per ' + a('https://core.ac.uk/download/4398629.pdf', 'Assembly of interference fits') + ' (solid shaft and hub of one material). The drawing is schematic.')))
    h.append(ex_card('press-ex', T('דוגמה פתורה: כוח לחיצה ומומנט שהחיבור מעביר', 'Worked example: press force and torque capacity'),
        p('ציר מלא ורכזת מפלדה. מכניסים קטרים, אורך מגע וחפיפה בקוטר.', 'A solid steel shaft and a steel hub. Enter the diameters, the contact length and the diametral interference.'),
        [inp('קוטר הציר ⁦d⁩ (מ"מ)', 'Shaft diameter d (mm)', 'd', '30', 1, 1), inp('קוטר חיצוני של הרכזת ⁦D⁩ (מ"מ)', 'Hub outside diameter D (mm)', 'dd', '60', 1, 2),
         inp('אורך מגע ⁦L⁩ (מ"מ)', 'Contact length L (mm)', 'l', '40', 1, 1), inp('חפיפה בקוטר ⁦δ⁩ (מיקרון)', 'Diametral interference δ (µm)', 'dl', '30', 1, 0),
         inp('מודול אלסטיות (ג\'יגה-פסקל)', 'Elastic modulus (GPa)', 'e', '200', 5, 50), inp('מקדם חיכוך ⁦μ⁩', 'Friction coefficient μ', 'mu', '0.10', 0.01, 0.01, 1)],
        src('⁦μ = 0.10⁩ להרכבה בלחץ ו-⁦F = π·d·L·μ·p⁩ לפי ' + a('https://ns2.engineersedge.com/calculators/force_to_press_together_hub_and_shaft_15887.htm', '⁦Engineers Edge⁩') + '; ⁦p⁩ לפי ' + a('https://core.ac.uk/download/4398629.pdf', '⁦Lamé⁩') + '. בפועל הכוח משתנה עם החספוס, הסיכה ומצב הקצוות, ולכן זה סדר גודל.',
            'μ = 0.10 for press fits and F = π·d·L·μ·p per ' + a('https://ns2.engineersedge.com/calculators/force_to_press_together_hub_and_shaft_15887.htm', 'Engineers Edge') + '; p per ' + a('https://core.ac.uk/download/4398629.pdf', 'Lamé') + '. In practice the force varies with roughness, lubrication and edge condition, so this is an order of magnitude.')))
    h.append(card(T('חימום מסבים להרכבה', 'Bearing induction heating'), heat_fig() +
        p('במקום ללחוץ מסב על ציר בהרכבה צמודה, מחממים את הטבעת הפנימית עד שהיא גדלה מעבר לחפיפה, ומחליקים אותה בתנועה אחת עד הכתף. הטמפרטורה מוגבלת כדי לא לפגוע במבנה ובקשיות של הפלדה.', 'Instead of pressing a bearing onto an interference fit, the inner ring is heated until it grows past the interference, and slid in one movement up to the shoulder. The temperature is limited so as not to change the structure and hardness of the steel.') +
        src(a('https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/catalogue_1/downloads_6/mh1_thermal_mounting_de_en.pdf', '⁦Schaeffler⁩, ⁦Thermal mounting⁩') + '.', a('https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/catalogue_1/downloads_6/mh1_thermal_mounting_de_en.pdf', 'Schaeffler, Thermal mounting') + '.')))
    h.append(ex_card('bheat-ex', T('דוגמה פתורה: לאיזו טמפרטורה לחמם את המסב', 'Worked example: how hot to heat the bearing'),
        p('מחשבים כמה מעלות צריך כדי שהקדח יגדל בחפיפה המרבית, ומוסיפים ⁦30⁩ מעלות מרווח ביטחון.', 'Work out the rise that makes the bore grow by the maximum interference, then add a 30 K safety margin.'),
        [inp('קוטר הקדח ⁦d⁩ (מ"מ)', 'Bore diameter d (mm)', 'd', '50', 1, 1), inp('חפיפה מרבית (מיקרון)', 'Maximum interference (µm)', 'dl', '30', 1, 0),
         inp('טמפרטורת החדר (°C)', 'Room temperature (°C)', 'ta', '20', 1), inp('⁦α⁩ של הפלדה (⁦10⁻⁶⁩ לקלווין)', 'Steel α (10⁻⁶/K)', 'al', '12', 0.1, 1),
         selbox('סוג מסב', 'Bearing type', 'kind', [('120', T('פתוח (עד ⁦120°C⁩)', 'open (up to 120 °C)')), ('80', T('אטום או משומן (עד ⁦80°C⁩)', 'sealed or greased (up to 80 °C)'))], '120')],
        src('מרווח ביטחון של ⁦30⁩ מעלות, ⁦120°C⁩ בדרך כלל ו-⁦80°C⁩ למסבים אטומים או משומנים, לפי ' + a('https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/catalogue_1/downloads_6/mh1_thermal_mounting_de_en.pdf', '⁦Schaeffler⁩') + '; ⁦α⁩ של פלדה ⁦11–13×10⁻⁶⁩ לפי ' + W('Bimetallic_strip') + '. החפיפה בדוגמה היא ערך הדגמה; את הערך האמיתי לוקחים מהסבולות של הציר והמסב.',
            'a 30 K margin, 120 °C normally and 80 °C for sealed or greased bearings, per ' + a('https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/catalogue_1/downloads_6/mh1_thermal_mounting_de_en.pdf', 'Schaeffler') + '; steel α 11–13×10⁻⁶ per ' + W('Bimetallic_strip') + '. The interference is a demo value; the real one comes from the shaft and bearing tolerances.')))
    h.append(card(T('הדבקה מבנית', 'Structural adhesive bonding'), adhesive_minis() +
        p('דבק חזק בגזירה ובמתיחה ומפזר עומס על כל השטח, אבל חלש מאוד כשהעומס מתרכז בקצה. לכן מתכננים את החיבור כך שהדבק יעבוד בגזירה, ומונעים פיצול וקילוף. עובי שכבת הדבק הוא בדרך כלל ⁦0.1–0.5⁩ מ"מ.', 'Adhesive is strong in shear and tension and spreads the load over the whole area, but very weak when the load concentrates at an edge. So the joint is designed to put the adhesive in shear, and cleavage and peel are avoided. The bond line is typically 0.1–0.5 mm thick.') +
        src(a('https://3m.com/3M/en_US/bonding-and-assembly-us/resources/science-of-adhesion/common-stress-types-adhesive-joints', '⁦3M⁩, ⁦Common stress types⁩') + '; ' + a('https://www.3m.com/3M/en_US/bonding-and-assembly-us/resources/science-of-adhesion/less-stress-adhesive-joints', '⁦3M⁩, ⁦Designing adhesive joints for less stress⁩') + '; עובי השכבה לפי ' + a('https://multimedia.3m.com/mws/media/79082O/joint-design-for-structural-adhesives-technical-bulletin.pdf', 'עלון ⁦3M⁩ לתכן חיבורים') + '.',
            a('https://3m.com/3M/en_US/bonding-and-assembly-us/resources/science-of-adhesion/common-stress-types-adhesive-joints', '3M, Common stress types') + '; ' + a('https://www.3m.com/3M/en_US/bonding-and-assembly-us/resources/science-of-adhesion/less-stress-adhesive-joints', '3M, Designing adhesive joints for less stress') + '; bond thickness per the ' + a('https://multimedia.3m.com/mws/media/79082O/joint-design-for-structural-adhesives-technical-bulletin.pdf', '3M joint design bulletin') + '.')))
    h.append(card(T('חור מעבר לבורג', 'Clearance hole'), hole_fig() +
        p('הקוטר של חור המעבר קובע כמה מרווח יש להרכבה. סדרה צמודה מתאימה למיקום מדויק, סדרה רחבה מאפשרת לפצות על סטיות במיקום החורים.', 'The clearance hole diameter sets how much play the assembly has. The fine series suits accurate location, and the coarse series allows for errors in hole position.') +
        src('הקטרים לפי ⁦ISO 273⁩ כפי שמובאים ב-' + a('https://optimas.com/technical-resources/tapping-sizes/', 'Optimas') + '; ' + a('https://www.iso.org/standard/4183.html', '⁦ISO 273⁩') + '.', 'diameters per ISO 273 as given at ' + a('https://optimas.com/technical-resources/tapping-sizes/', 'Optimas') + '; ' + a('https://www.iso.org/standard/4183.html', 'ISO 273') + '.')))
    h.append(card(T('קוטר מעגל ברגים', 'Bolt circle diameter'), bcd_fig() +
        p('החורים מחולקים במרווחים שווים על מעגל. מהקוטר, מספר החורים וזווית ההתחלה מקבלים את הקואורדינטות של כל חור מהמרכז.', 'The holes are spaced equally on a circle. The diameter, the number of holes and the start angle give the coordinates of each hole from the centre.')))
    h.append(ex_card('bcd-ex', T('דוגמה פתורה: קואורדינטות של חורים על מעגל', 'Worked example: coordinates of holes on a circle'),
        p('הזווית נמדדת מציר ⁦X⁩ נגד כיוון השעון.', 'The angle is measured from the X axis, counterclockwise.'),
        [inp('קוטר מעגל הברגים (מ"מ)', 'Bolt circle diameter (mm)', 'bcd', '100', 1, 1), inp('מספר חורים', 'Number of holes', 'n', '6', 1, 2, 24), inp('זווית התחלה (מעלות)', 'Start angle (°)', 'a0', '15', 1)],
        src('גאומטריה. ערכי הדוגמה הם ערכי הדגמה.', 'Geometry. The example values are demo values.')))
    return ''.join(h)


# ================================================================ INSERTS PAGE
def ins_minis():
    def m(kind):
        if kind == 'tap':
            o = rect(8, 18, 40, 38, 'q-part') + rect(20, 8, 16, 48, 'c6-steel') + ''.join(path('M20,%d l-6,4 l6,4' % (22 + k * 8), 'p8-tooth') for k in range(4)) + text(28, 69, T('יוצר', 'forming'), 'dg-ax', 'middle')
            o += rect(62, 18, 40, 38, 'q-part') + rect(74, 8, 16, 48, 'c6-steel') + rect(80, 30, 4, 20, 'p8-hole') + ''.join(circ(94 + k * 3, 52, 1.4, 'p8-chip') for k in range(3)) + text(82, 69, T('חותך', 'cutting'), 'dg-ax', 'middle')
        elif kind == 'sti':
            o = rect(8, 22, 44, 46, 'q-part') + rect(22, 22, 16, 46, 'p8-bore') + text(30, 16, T('רגיל', 'std'), 'dg-ax', 'middle')
            o += rect(58, 22, 44, 46, 'q-part') + rect(68, 22, 24, 46, 'p8-bore') + ''.join(circ(70, 27 + k * 8, 2.6, 'p8-coilw') + circ(90, 31 + k * 8, 2.6, 'p8-coilw') for k in range(5)) + text(80, 16, 'STI', 'dg-ax', 'middle')
        elif kind == 'tangless':
            o = ''.join(path('M%d,16 q10,10 0,20 q-10,10 0,20' % (24 + k * 9), 'p8-coilw2') for k in range(3)) + path('M22,14 l-8,-8', 'p8-tang') + text(30, 69, T('עם לשון', 'tanged'), 'dg-ax', 'middle')
            o += ''.join(path('M%d,16 q10,10 0,20 q-10,10 0,20' % (68 + k * 9), 'p8-coilw2') for k in range(3)) + rect(66, 12, 6, 4, 'p8-notch') + text(80, 69, T('בלי לשון', 'tangless'), 'dg-ax', 'middle')
        elif kind == 'spiral':
            o = rect(8, 8, 94, 26, 'q-part') + ''.join(path('M%d,34 l8,-14 l8,14' % (10 + k * 16), 'c6-steel') for k in range(6))
            o += ''.join(line(18 + k * 16, 20, 26 + k * 16, 16, 'p8-ramp') for k in range(6)) + text(55, 52, T('רמפה ⁦30°⁩ בשורש', '30° ramp at the root'), 'dg-ax', 'middle')
        elif kind == 'rivnut':
            o = rect(8, 30, 30, 8, 'q-part') + rect(8, 46, 30, 8, 'q-part') + rect(18, 22, 10, 40, 'c6-steel') + arrow(42, 42, 50, 42)
            o += rect(56, 30, 30, 8, 'q-part') + rect(56, 46, 30, 8, 'q-part') + rect(66, 22, 10, 24, 'c6-steel') + path('M66,54 Q60,50 64,46 H78 Q82,50 76,54 Z', 'c6-steel') + rect(68, 46, 6, 10, 'c6-steel')
        elif kind == 'clinch':
            o = rect(8, 40, 94, 10, 'q-part') + rect(36, 22, 38, 18, 'c6-steel') + rect(44, 40, 22, 18, 'c6-steel') + path('M44,46 l-5,3 l5,3 M66,46 l5,3 l-5,3', 'p8-flow') + rect(48, 22, 14, 36, 'p8-hole')
        elif kind == 'heat':
            o = rect(8, 30, 94, 36, 'p8-plastic') + rect(42, 30, 26, 30, 'c6-steel') + ''.join(line(42, 34 + k * 6, 68, 37 + k * 6, 'p8-thr') for k in range(4)) + rect(46, 6, 18, 22, 'p8-tip') + path('M36,30 q4,8 0,16 M74,30 q-4,8 0,16', 'p8-melt')
        elif kind == 'press':
            o = rect(8, 30, 94, 36, 'p8-plastic') + rect(42, 26, 26, 34, 'c6-steel') + ''.join(path('M42,%d l-3,3 l3,3 M68,%d l3,3 l-3,3' % (32 + k * 7, 32 + k * 7), 'p8-tooth') for k in range(4)) + arrow(55, 6, 55, 22)
        else:
            o = rect(8, 30, 94, 36, 'q-part') + rect(40, 30, 30, 36, 'c6-steel') + rect(34, 30, 42, 10, 'p8-ring2') + ''.join(line(36 + k * 5, 30, 36 + k * 5, 40, 'p8-thr') for k in range(8)) + rect(48, 30, 14, 36, 'p8-hole')
        return mini(110, 74, o)
    return grid([
        (m('tap'), T('בורג מבריג עצמית', 'Self-tapping screw'), T('בורג יוצר דוחק את החומר סביב קדח המוצא בלי שבבים. בורג חותך מסיר חומר כמו מברז, ומתאים כשמומנט ההכנסה של בורג יוצר גבוה מדי.', 'A thread-forming screw displaces material around the pilot hole without chips. A thread-cutting screw removes material like a tap, and suits cases where a forming screw would need too much driving torque.')),
        (m('sti'), T('מברז ⁦STI⁩', 'STI tap'), T('מברז להכנת חור לקשיח סליל: החור גדול יותר, כך שאחרי התקנת הקשיח מתקבלת הברגה בגודל הנומינלי. מברז רגיל לא מתאים.', 'A tap that prepares a hole for a helical insert: the hole is larger, so that once the insert is in, the thread is the nominal size. A standard tap will not do.')),
        (m('tangless'), T('קשיח סליל ללא לשון', 'Tangless helical insert'), T('במקום לשון שצריך לשבור ולאסוף, יש חריץ הנעה בקצה הסליל. מתאים במקומות שבהם שבב או לשון שנשארה עלולים לגרום נזק.', 'Instead of a tang that must be broken off and retrieved, the coil has a drive notch at its end. It suits places where a leftover tang or chip could cause damage.')),
        (m('spiral'), T('הברגה נועלת ⁦Spiralock⁩', 'Spiralock thread'), T('בשורש ההברגה הפנימית יש רמפה ב-⁦30°⁩. כשמגיע כוח הידוק, ראש השן של הבורג נלחץ אל הרמפה לאורך כל ההברגה, והמרווח הרדיאלי שמאפשר התרופפות נעלם. הבורג עצמו רגיל.', 'The internal thread has a 30° ramp at its root. Under clamp load the crests of the bolt thread are drawn tight against the ramp along the whole engagement, and the radial clearance that allows loosening disappears. The bolt itself is standard.')),
        (m('rivnut'), T('אום חרוט עיוור', 'Rivet nut'), T('מתקינים מצד אחד בלבד: מבריגים כלי לתוך האום ומושכים, והגוף מתנפח מאחורי הלוח ונתפס בו. מתקבלת הברגה בפח דק או בפרופיל סגור.', 'Installed from one side only: a tool is threaded into the nut and pulled, and the body bulges behind the panel and grips it. The result is a thread in thin sheet or a closed profile.')),
        (m('clinch'), T('מחבר לחיצה לפח', 'Self-clinching fastener'), T('לוחצים אותו לחור בפח רקיע. החומר סביב החור זורם לתוך שקע בגוף המחבר, ושיניים או משושה מונעים סיבוב. הצד השני של הפח נשאר שטוח.', 'It is pressed into a hole in ductile sheet. The material around the hole flows into a recess in its shank, and knurls or a hex stop it turning. The other side of the sheet stays flush.')),
        (m('heat'), T('קשיח בהטמנה בחום', 'Heat-set insert'), T('ראש חם מחמם את הקשיח, והפלסטיק סביבו נמס, זורם לתוך החריצים ומתקשה. מתאים לתרמופלסטיים בלבד.', 'A hot tip heats the insert, and the plastic around it melts, flows into the knurls and sets. For thermoplastics only.')),
        (m('press'), T('קשיח לפלסטיק בלחיצה', 'Press-in plastic insert'), T('נלחץ לחור בלי חימום, ונאחז בגלל החפיפה והגמישות של הפלסטיק. מהיר וזול, אבל אחיזה חלשה יותר מהטמנה בחום. גם קשיח על-קולי עובד כמו הטמנה בחום: רטט ממיס את הפלסטיק סביבו.', 'Pressed into the hole without heat, held by interference and the elasticity of the plastic. Quick and cheap, but a weaker hold than heat-set. An ultrasonic insert works like heat-set: vibration melts the plastic around it.')),
        (m('rosan'), T('קשיח עם טבעת נעילה', 'Ring-locked insert'), T('מבריגים את הקשיח, ואז דוחפים טבעת משוננת סביב ראשו. השיניים הפנימיות של הטבעת תופסות את הקשיח, והחיצוניות ננעצות בחומר ומונעות סיבוב.', 'The insert is screwed in, then a serrated ring is driven around its top. The ring\'s inner grooves lock onto the insert, and its outer teeth bite into the material and stop rotation.'))])


def pull_fig():
    o = [svg_open(440, 170, 'pul', T('כוח שליפה: תלישה מול קריעת הבורג', 'Pull-out: stripping against bolt fracture'))]
    o.append(rect(30, 60, 180, 100, 'q-part')); o.append(rect(102, 20, 36, 140, 'c6-steel'))
    for k in range(7):
        y = 70 + k * 12
        o.append(path('M102,%d l-8,6 l8,6' % y, 'p8-tooth')); o.append(path('M138,%d l8,6 l-8,6' % y, 'p8-tooth'))
    o.append(line(94, 64, 94, 156, 'p8-shear')); o.append(line(146, 64, 146, 156, 'p8-shear')); o.append(arrow(120, 18, 120, 2)); o.append(text(130, 12, 'F', 'dg-name'))
    o.append(line(220, 66, 220, 156, 'm-dim')); o.append(text(226, 114, 'Le', 'dg-name'))
    o.append(text(260, 60, T('תלישה:', 'stripping:'), 'dg-ax')); o.append(text(260, 82, '⁦F = τ · 0.5·π·Le·(d − 0.6495·P)⁩', 'dg-lab'))
    o.append(text(260, 116, T('קריעת הבורג:', 'bolt fracture:'), 'dg-ax')); o.append(text(260, 138, '⁦F = Rm · As⁩', 'dg-lab'))
    o.append('</svg>')
    return ''.join(o)


def ins_tab():
    h = ['<div id="ins-figs" class="ins-sec"><div class="dg-col">']
    h.append(card(T('ברגים וקשיחים: איך כל אחד נאחז', 'Screws and inserts: how each one holds'), ins_minis() +
        src(a('https://www.machinedesign.com/fastening-joining/article/21834323/whats-the-difference-between-threadforming-and-threadcutting-tapping-screws', '⁦Machine Design⁩') + '; ' + a('https://www.albanycountyfasteners.com/media/72/90/ce/1764685703/thread-repair-installation-guide.pdf', 'מדריך התקנה ⁦HeliCoil⁩') + '; ' + a('https://stanleyengineeredfastening.com/fasteners/inserts/wire-threaded-inserts/helicoil-tangless-screw-thread-inserts', '⁦STANLEY, Tangless⁩') + '; ' + a('https://www.stanleyengineeredfastening.com/brands/optia/spiralock/technology', '⁦Spiralock⁩') + '; ' + W('Rivet_nut') + '; ' + a('https://www.pemnet.com/engineering-services/what-is-self-clinching-technology/', '⁦PEM⁩') + '; ' + a('https://www.pemnet.com/products-overview/products-threaded-inserts/threaded-inserts-ultrasonic-heat-staking-inserts/', '⁦PEM⁩, קשיחים לפלסטיק') + '; ' + a('https://www.pemnet.com/products/engineering-guides/four-ways-to-tackle-threaded-inserts-for-plastics/', '⁦PEM⁩, ארבע שיטות') + '; ' + a('https://brevets-patents.ic.gc.ca/opic-cipo/cpd/eng/patent/1220370/summary.html', 'פטנט ⁦Rosan⁩') + '. השרטוטים סכמטיים.',
            a('https://www.machinedesign.com/fastening-joining/article/21834323/whats-the-difference-between-threadforming-and-threadcutting-tapping-screws', 'Machine Design') + '; ' + a('https://www.albanycountyfasteners.com/media/72/90/ce/1764685703/thread-repair-installation-guide.pdf', 'HeliCoil installation guide') + '; ' + a('https://stanleyengineeredfastening.com/fasteners/inserts/wire-threaded-inserts/helicoil-tangless-screw-thread-inserts', 'STANLEY, Tangless') + '; ' + a('https://www.stanleyengineeredfastening.com/brands/optia/spiralock/technology', 'Spiralock') + '; ' + W('Rivet_nut') + '; ' + a('https://www.pemnet.com/engineering-services/what-is-self-clinching-technology/', 'PEM') + '; ' + a('https://www.pemnet.com/products-overview/products-threaded-inserts/threaded-inserts-ultrasonic-heat-staking-inserts/', 'PEM, inserts for plastics') + '; ' + a('https://www.pemnet.com/products/engineering-guides/four-ways-to-tackle-threaded-inserts-for-plastics/', 'PEM, four ways') + '; ' + a('https://brevets-patents.ic.gc.ca/opic-cipo/cpd/eng/patent/1220370/summary.html', 'Rosan patent') + '. The drawings are schematic.')))
    h.append(card(T('כוח שליפה', 'Pull-out strength'), pull_fig() +
        p('בורג בחור מוברג יכול להיכשל בשתי דרכים: ההברגה נתלשת, או הבורג נקרע. רוצים שהבורג ייקרע קודם, כי זה גלוי ולא משאיר חור הרוס. בחומר רך מאריכים את ההברגה, או מתקינים קשיח שמגדיל את קוטר הגזירה.', 'A bolt in a tapped hole can fail in two ways: the thread strips, or the bolt breaks. The bolt should break first, because that is obvious and leaves no ruined hole. In a soft material the engagement is lengthened, or an insert is fitted to enlarge the shear diameter.')))
    h.append(ex_card('pull-ex', T('דוגמה פתורה: מה ייכשל קודם', 'Worked example: which fails first'),
        p('בורג ⁦M6⁩ בדרגה ⁦8.8⁩ בחור מוברג. מכניסים את חוזק הגזירה של החומר ואת אורך ההברגה. עם קשיח, מכניסים את הקוטר החיצוני של הקשיח במקום קוטר הבורג.', 'An M6 class 8.8 bolt in a tapped hole. Enter the shear strength of the material and the engagement length. With an insert, enter the insert\'s outer diameter instead of the bolt diameter.'),
        [inp('קוטר שבו נגזרת ההברגה (מ"מ)', 'Shear diameter (mm)', 'd', '6', 0.1, 1), inp('פסיעה (מ"מ)', 'Pitch (mm)', 'p', '1', 0.05, 0.2), inp('אורך הברגה ⁦Le⁩ (מ"מ)', 'Engagement Le (mm)', 'le', '9', 0.5, 1),
         inp('חוזק גזירה של החומר (מגה-פסקל)', 'Material shear strength (MPa)', 'tau', '200', 5, 10), selbox('בורג', 'Bolt', 'size', [('5|0.8', 'M5'), ('6|1', 'M6'), ('8|1.25', 'M8'), ('10|1.5', 'M10'), ('12|1.75', 'M12')], '6|1'),
         selbox('דרגת חוזק', 'Property class', 'cls', [('800', '8.8'), ('1040', '10.9'), ('1220', '12.9')], '800')],
        src('שטח הגזירה ⁦0.5·π·Le·(d − 0.6495·P)⁩ לפי ' + a('https://ns1.engineersedge.com/thread_strength/thread_bolt_stress_area_iso.htm', '⁦Engineers Edge⁩, ⁦ISO 898⁩') + '; ⁦Rm⁩ המזערי לפי ⁦ISO 898-1⁩ ב-' + a('https://optimas.com/technical-resources/mechanical-physical-properties-steel-fasteners/', 'Optimas') + '; שטח המאמץ לפי ' + a('https://help.solidworks.com/2017/English/SolidWorks/cworks/r_Tensile_Stress_Area_Bolt.htm', 'SOLIDWORKS') + '. חוזק הגזירה של החומר הוא ערך הדגמה: הכניסו את הערך של החומר שלכם. השטח הוא גאומטרי, והשטח האפקטיבי קטן ממנו מעט.',
            'shear area 0.5·π·Le·(d − 0.6495·P) per ' + a('https://ns1.engineersedge.com/thread_strength/thread_bolt_stress_area_iso.htm', 'Engineers Edge, ISO 898') + '; minimum Rm per ISO 898-1 at ' + a('https://optimas.com/technical-resources/mechanical-physical-properties-steel-fasteners/', 'Optimas') + '; stress area per ' + a('https://help.solidworks.com/2017/English/SolidWorks/cworks/r_Tensile_Stress_Area_Bolt.htm', 'SOLIDWORKS') + '. The material shear strength is a demo value: enter your material\'s. The area is geometric, and the effective area is somewhat smaller.')))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


def fst_extra(css):
    return css + CSS8 + fst_cards()


CSS8 = '''<style>
.p8-seat{fill:none;stroke:var(--muted);stroke-width:1.6;stroke-dasharray:4 3}.p8-band{fill:var(--orange);opacity:.12}
.p8-nylon{fill:#e8d9a8;stroke:var(--text);stroke-width:.8}.p8-hole{fill:var(--card);stroke:var(--text);stroke-width:.8}.p8-thr{stroke:var(--text);stroke-width:.7}
.p8-serr{fill:none;stroke:var(--text);stroke-width:.9}.p8-wire{fill:none;stroke:#c97a2b;stroke-width:2}.p8-twist{stroke:#c97a2b;stroke-width:1}
.p8-paint{stroke:var(--red);stroke-width:2.4}.p8-bump{fill:var(--orange);stroke:var(--text);stroke-width:.8}.p8-feeler{fill:var(--blue)}
.p8-collar{fill:#c9a640;stroke:var(--text);stroke-width:.8}.p8-break{fill:none;stroke:var(--red);stroke-width:1.4}.p8-pin{fill:var(--muted)}
.p8-spring{fill:none;stroke:var(--blue);stroke-width:1.6}.p8-shim{fill:#c9a640;stroke:var(--text);stroke-width:.6}
.p8-tooth{fill:none;stroke:var(--text);stroke-width:1}.p8-shear{stroke:var(--red);stroke-width:2;stroke-dasharray:5 3}
.p8-good{fill:none;stroke:var(--green);stroke-width:2}.p8-bore{fill:var(--card);stroke:var(--text);stroke-width:1}.p8-path{stroke:var(--orange);stroke-width:1.4;stroke-dasharray:4 3}
.p8-ghost{fill:none;stroke:var(--red);stroke-width:.8;stroke-dasharray:2 2}
.p8-coil{fill:none;stroke:var(--blue);stroke-width:1.6}.p8-bridge{fill:var(--surface);stroke:var(--text);stroke-width:1}.p8-window{fill:var(--card);stroke:var(--text);stroke-width:.8}
.p8-cyl{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p8-piston{fill:var(--orange);fill-opacity:.6;stroke:var(--text);stroke-width:.8}
.p8-pulse{stroke:var(--green);stroke-width:1.6;stroke-dasharray:6 3}.p8-key{fill:#c9a640;stroke:var(--text);stroke-width:1}
.p8-shaft{fill:#8d99a8;stroke:var(--text);stroke-width:.8}.p8-split{stroke:var(--red);stroke-width:1.2;stroke-dasharray:3 2}.p8-screw{fill:var(--muted);stroke:var(--text);stroke-width:.8}
.p8-ring{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p8-heat{fill:none;stroke:var(--red);stroke-width:1.4}
.p8-glue{fill:#e8c34a}.p8-glueline{stroke:#e8c34a;stroke-width:3}.p8-flex{fill:none;stroke:var(--text);stroke-width:4}
.p8-chip{fill:var(--orange)}.p8-coilw{fill:#c9cfd6;stroke:var(--text);stroke-width:.7}.p8-coilw2{fill:none;stroke:var(--text);stroke-width:2}
.p8-tang{stroke:var(--red);stroke-width:2}.p8-notch{fill:var(--red)}.p8-ramp{stroke:var(--red);stroke-width:2}
.p8-flow{fill:none;stroke:var(--orange);stroke-width:1.4}.p8-plastic{fill:#7fa7c9;fill-opacity:.45;stroke:var(--text);stroke-width:.8}
.p8-tip{fill:var(--red);fill-opacity:.6;stroke:var(--text);stroke-width:.8}.p8-melt{fill:none;stroke:var(--red);stroke-width:1.2}.p8-ring2{fill:#c9a640;stroke:var(--text);stroke-width:.8}
</style>'''


def pages():
    return [('inserts', '<button class="ins-tab" onclick="showIns(\'comparison\',this)">', '<div id="ins-comparison" class="ins-sec', 'ins',
             lambda: '<button class="ins-tab" onclick="showIns(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמה', 'Drawings & example'), ins_tab)]
