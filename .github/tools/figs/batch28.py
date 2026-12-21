"""Batch 28: aerospace fasteners and peening (standards.html, military tab). Hi-Lok, CherryMAX and the Almen strip
go at the end of the military tab. No calculators."""
import math


B = None


def T(he, en): return B.T(he, en)
def f(x): return B.f(x)
def a(h, l): return B.a(h, l)
def svg_open(w, h, key, title):
    return '<svg class="dg" viewBox="0 0 %d %d" role="img" aria-labelledby="%s-t-%s"><title id="%s-t-%s">%s</title>' % (w, h, key, B.LANG, key, B.LANG, title)
def card(title, body): return '<div class="machine-card"><div class="mc-title" style="color:var(--orange)">%s</div>%s</div>' % (title, body)
def p(he, en): return '<p class="dg-p">' + T(he, en) + '</p>'
def src(he, en): return '<div class="dg-src">' + T('מקורות: ', 'Sources: ') + T(he, en) + '</div>'
def grid(items): return '<div class="ct-grid">' + ''.join('<div class="ct">%s<b>%s</b>%s</div>' % it for it in items) + '</div>'
def mini(w, h, body): return '<svg class="dg-mini" viewBox="0 0 %d %d" aria-hidden="true">%s</svg>' % (w, h, body)
def line(x1, y1, x2, y2, cls): return '<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (cls, f(x1), f(y1), f(x2), f(y2))
def rect(x, y, w, h, cls, rx=0): return '<rect class="%s" x="%s" y="%s" width="%s" height="%s"%s/>' % (cls, f(x), f(y), f(w), f(h), (' rx="%s"' % f(rx)) if rx else '')
def circ(x, y, r, cls): return '<circle class="%s" cx="%s" cy="%s" r="%s"/>' % (cls, f(x), f(y), f(r))
def poly(pts, cls, closed=True):
    return '<%s class="%s" points="%s"/>' % ('polygon' if closed else 'polyline', cls, ' '.join('%s,%s' % (f(x), f(y)) for x, y in pts))
def path(d, cls): return '<path class="%s" d="%s"/>' % (cls, d)
def txt(x, y, s, cls='dg-lab', anchor='middle'): return '<text class="%s" x="%s" y="%s" text-anchor="%s">%s</text>' % (cls, f(x), f(y), anchor, s)
def head(x, y, ang, cls, L=7):
    p1 = (x - L * math.cos(ang - 0.4), y - L * math.sin(ang - 0.4)); p2 = (x - L * math.cos(ang + 0.4), y - L * math.sin(ang + 0.4))
    return '<path class="%s" d="M%s,%s L%s,%s L%s,%s Z"/>' % (cls, f(x), f(y), f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1]))
def arrow(x1, y1, x2, y2, cls='p28-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p28-lead')
def inp(he, en, key, val, step='any', mn=None):
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, (' min="%s"' % mn if mn is not None else ''))
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def WL(url, name): return a(url, T('ויקיפדיה, ⁦%s⁩' % name, 'Wikipedia, %s' % name))




HOWMET_HL = 'https://www.howmet.com/?p=1580'
HOWMET_HT = 'https://www.howmet.com/?p=1586'
MDPI_HL = 'https://mdpi.com/2075-4701/9/4/445'
NASA_HL = 'https://www.nasa.gov/wp-content/uploads/2026/11/prc-9007-current.pdf?emrc=d37381'
ATLAS = 'https://ebooks.atlascopco.com/story/assembly-solutions/page/2'
CR_SAFE = 'https://shop.boeing.com/aviation-supply/p/CR3552P5-3=29'
CR_BULB = 'https://shop.boeing.com/cpd/bdi_cr3524-4-5%3D29'
CR_WASH = 'https://shop.boeing.com/aviation-supply/p/CR3553-6-05=29'
CR_FLUSH = 'https://shop.boeing.com/aviation-supply/p/CR3522-4-2=R5'
CR_STEM = 'https://shop.boeing.com/aviation-supply/p/CR3553-5-01=29'
J443 = 'https://saemobilus.sae.org/content/j443_201006'
KIRK03 = 'https://www.shotpeener.com/library/pdf/2003068.pdf'
KIRK09 = 'https://www.shotpeener.com/library/pdf/2009036.pdf'
SAT = 'https://www.preprints.org/manuscript/202610.0710/v2'


def wrap(html):
    return B.svg_text_fix('<div class="dg-col" style="margin-top:14px">' + CSS28 + html + '</div>')


# ---------------------------------------------------------------- Hi-Lok
def hilok_one(cx, done):
    s = rect(cx - 80, 70, 160, 30, 'p28-plate') + rect(cx - 80, 100, 160, 30, 'p28-plate2')
    s += rect(cx - 24, 56, 48, 14, 'p28-pin', 4)          # protruding head
    s += rect(cx - 11, 70, 22, 60, 'p28-pin')             # shank in the hole
    s += rect(cx - 10, 130, 20, 76, 'p28-pin')            # threaded part
    for y in range(134, 204, 6):
        s += line(cx - 10, y, cx + 10, y + 3, 'p28-thr')
    s += rect(cx - 28, 130, 56, 10, 'p28-col') + rect(cx - 19, 140, 38, 26, 'p28-col')   # washer face and collar body
    if not done:
        s += rect(cx - 13, 166, 26, 6, 'p28-col') + rect(cx - 21, 172, 42, 24, 'p28-hex')
        s += line(cx - 7, 172, cx - 7, 196, 'p28-flat') + line(cx + 7, 172, cx + 7, 196, 'p28-flat')
    else:
        s += rect(cx - 13, 166, 26, 3, 'p28-col')
        s += '<g transform="rotate(28 %s 196)">' % f(cx + 52) + rect(cx + 31, 184, 42, 24, 'p28-hex') + '</g>'
    s += rect(cx - 5, 192, 10, 14, 'p28-recess')
    return s


def hilok_fig():
    s = svg_open(440, 260, 'hilok', T('מחבר ⁦Hi-Lok⁩ לפני ואחרי ההידוק', 'Hi-Lok fastener before and after tightening'))
    s += hilok_one(115, False) + hilok_one(325, True)
    s += lead(139, 62, 200, 30) + txt(204, 30, T('פין', 'pin'), 'dg-lab', 'start')
    s += lead(134, 152, 200, 152) + txt(204, 156, T('קולר', 'collar'), 'dg-lab', 'start')
    s += lead(128, 169, 200, 178) + txt(204, 182, T('חריץ שבירה', 'break groove'), 'dg-lab', 'start')
    s += lead(115, 210, 150, 236) + txt(154, 240, T('מפתח אלן בפין', 'hex key in the pin'), 'dg-lab', 'start')
    s += lead(94, 188, 40, 214) + txt(40, 228, T('משושה', 'hex'), 'dg-lab')
    s += txt(115, 256, T('לפני: הקולר מסתובב', 'before: collar turns'), 'dg-name')
    s += txt(325, 256, T('אחרי: המשושה נשבר', 'after: the hex shears'), 'dg-name')
    return s + '</svg>'


# ---------------------------------------------------------------- CherryMAX
def cherry_one(cx, stage):
    s = rect(cx - 58, 90, 116, 22, 'p28-plate') + rect(cx - 58, 112, 116, 22, 'p28-plate2')
    s += poly([(cx - 22, 80), (cx + 22, 80), (cx + 20, 90), (cx - 20, 90)], 'p28-sleeve')      # sleeve head on top
    if stage == 1:
        s += rect(cx - 9, 90, 18, 70, 'p28-sleeve')
        s += rect(cx - 4, 22, 8, 140, 'p28-stem') + poly([(cx - 4, 160), (cx + 4, 160), (cx + 10, 176), (cx - 10, 176)], 'p28-stem')
    else:
        s += rect(cx - 9, 90, 18, 44, 'p28-sleeve')
        s += path('M%s,134 C%s,134 %s,156 %s,156 L%s,156 C%s,156 %s,134 %s,134 Z' % (f(cx - 9), f(cx - 24), f(cx - 24), f(cx - 8), f(cx + 8), f(cx + 24), f(cx + 24), f(cx + 9)), 'p28-sleeve')
        top = 6 if stage == 2 else 80
        s += rect(cx - 4, top, 8, 158 - top, 'p28-stem') + poly([(cx - 4, 150), (cx + 4, 150), (cx + 8, 160), (cx - 8, 160)], 'p28-stem')
    if stage == 3:
        s += rect(cx - 9, 78, 18, 8, 'p28-lock')
    else:
        s += rect(cx - 7, 70, 14, 10, 'p28-lock')
        s += line(cx - 4, 50 if stage == 1 else 34, cx + 4, 50 if stage == 1 else 34, 'p28-notch')
    return s


def cherry_fig():
    s = svg_open(440, 250, 'cherry', T('ניט עיוור ⁦CherryMAX⁩ בשלושה שלבים', 'CherryMAX blind rivet in three stages'))
    for i, cx in enumerate((75, 220, 365)):
        s += cherry_one(cx, i + 1)
    s += arrow(250, 40, 250, 14, 'p28-arr')
    s += txt(256, 30, T('משיכה', 'pull'), 'dg-lab', 'start')
    s += lead(79, 48, 130, 40) + txt(134, 44, T('חריץ שבירה', 'break notch'), 'dg-lab', 'start')
    s += lead(82, 75, 130, 64) + txt(134, 68, T('טבעת נעילה', 'lock collar'), 'dg-lab', 'start')
    s += lead(84, 150, 130, 176) + txt(134, 180, T('שרוול', 'sleeve'), 'dg-lab', 'start')
    s += lead(236, 150, 270, 176) + txt(274, 180, T('בולבוס בצד העיוור', 'blind-side bulb'), 'dg-lab', 'start')
    s += txt(75, 204, T('1. הכנסה', '1. insert'), 'dg-name') + txt(220, 204, T('2. משיכה', '2. pull'), 'dg-name') + txt(365, 204, T('3. נעילה ושבירה', '3. lock and break'), 'dg-name')
    s += txt(220, 226, T('הצד העליון: צד ההתקנה. הצד התחתון: הצד העיוור.', 'Top: installation side. Bottom: the blind side.'), 'dg-ax')
    s += txt(220, 242, T('חתך סכמטי, לא בקנה מידה.', 'Schematic section, not to scale.'), 'dg-ax')
    return s + '</svg>'


# ---------------------------------------------------------------- Almen strip
def almen_fig():
    s = svg_open(440, 330, 'almen', T('רצועת אלמן ועקומת רוויה', 'Almen strip and saturation curve'))
    # 1: strip clamped on the holder, shot from above
    s += rect(24, 88, 132, 26, 'p28-blk') + rect(30, 78, 120, 10, 'p28-strip')
    for x in (40, 140):
        s += circ(x, 83, 4, 'p28-screw')
    for i, x in enumerate(range(48, 136, 14)):
        y = 36 + (i % 2) * 10
        s += circ(x, y, 2.4, 'p28-shot') + arrow(x, y + 5, x, 72, 'p28-sharr', 5)
    s += txt(90, 132, T('1. ירי על רצועה מהודקת', '1. peen a clamped strip'), 'dg-name')
    # 2: released strip on the gauge
    x0, x1, yb, h = 250, 410, 96, 18
    s += rect(x0 - 10, yb + 8, x1 - x0 + 20, 12, 'p28-blk')
    s += circ(x0 + 10, yb + 2, 6, 'p28-ball') + circ(x1 - 10, yb + 2, 6, 'p28-ball')
    s += path('M%s,%s Q%s,%s %s,%s L%s,%s Q%s,%s %s,%s Z' % (x0, yb - 4, (x0 + x1) / 2, yb - 4 - 2 * h, x1, yb - 4, x1, yb - 14, (x0 + x1) / 2, yb - 14 - 2 * h, x0, yb - 14), 'p28-strip')
    xm = (x0 + x1) / 2
    s += rect(xm - 3, yb - 4 - h, 6, yb + 8 - (yb - 4 - h), 'p28-plunger')
    s += line(x0 - 6, yb - 4, x0 + 30, yb - 4, 'p28-ref') + line(xm + 10, yb - 4 - h, xm + 40, yb - 4 - h, 'p28-ref')
    s += line(xm + 34, yb - 4, xm + 34, yb - 4 - h, 'p28-dim') + head(xm + 34, yb - 4 - h, -math.pi / 2, 'p28-dimh', 5) + head(xm + 34, yb - 4, math.pi / 2, 'p28-dimh', 5)
    s += txt(xm + 40, yb - 8, 'h', 'dg-name', 'start')
    s += txt(330, 132, T('2. מדידת גובה הקשת', '2. measure the arc height'), 'dg-name')
    # 3: saturation curve, h = a(1 - e^-kt), with T where doubling adds 10 %
    gx0, gx1, gy0, gy1 = 70, 410, 300, 166
    s += line(gx0, gy0, gx1, gy0, 'p28-ax') + line(gx0, gy0, gx0, gy1 - 6, 'p28-ax')
    tmax, k = 5.4, 1.0
    Tsat = math.log(10) / k   # h(2T) / h(T) = 1 + exp(-kT) = 1.1
    X = lambda t: gx0 + t / tmax * (gx1 - gx0)
    Y = lambda hh: gy0 - hh * (gy0 - gy1)
    hf = lambda t: 1 - math.exp(-k * t)
    s += poly([(X(t / 40 * tmax), Y(hf(t / 40 * tmax))) for t in range(41)], 'p28-curve', False)
    Tp = Tsat
    hT, h2T = hf(Tp), hf(2 * Tp)
    assert abs(h2T / hT - 1.1) < 1e-9
    s += line(X(Tp), gy0, X(Tp), Y(hT), 'p28-guide') + line(X(2 * Tp), gy0, X(2 * Tp), Y(h2T), 'p28-guide')
    s += line(gx0, Y(hT), X(Tp), Y(hT), 'p28-guide')
    s += circ(X(Tp), Y(hT), 4, 'p28-pt') + circ(X(2 * Tp), Y(h2T), 4, 'p28-pt2')
    s += txt(X(Tp), gy0 + 14, 'T', 'dg-name') + txt(X(2 * Tp), gy0 + 14, '2T', 'dg-name')
    s += txt(gx1, gy0 + 14, T('זמן ירי', 'exposure'), 'dg-ax', 'end')
    s += txt(gx0 - 6, Y(hT) + 4, T('עוצמה', 'intensity'), 'dg-ax', 'end')
    s += txt(gx0 - 6, gy1 + 4, 'h', 'dg-ax', 'end')
    s += txt((X(Tp) + X(2 * Tp)) / 2, Y(hT) + 30, T('ב-⁦2T⁩ הגובה עולה ב-⁦10%⁩ בלבד', 'at 2T the height rises only 10%'), 'dg-lab')
    s += txt(240, 324, T('עקומה לדוגמה, בלי יחידות.', 'Example curve, no units.'), 'dg-ax')
    return s + '</svg>'


def almen_table():
    rows = [('N', '0.79', T('⁦&lt; 0.10 mm A⁩', 'below 0.10 mm A')), ('A', '1.30', '0.10–0.60 mm A'), ('C', '2.39', T('⁦&gt; 0.60 mm A⁩', 'above 0.60 mm A'))]
    h = '<div style="overflow-x:auto;margin:6px 0"><table><tr><th>%s</th><th>%s</th><th>%s</th></tr>' % (T('רצועה', 'Strip'), T('עובי (מ"מ)', 'Thickness (mm)'), T('לעוצמות', 'For intensities'))
    for r in rows:
        h += '<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % r
    return h + '</table></div>'


# ---------------------------------------------------------------- cards
def mil_cards():
    h = [card(T('מחבר ⁦Hi-Lok⁩', 'Hi-Lok fastener'), hilok_fig() +
        p('<b>⁦Hi-Lok⁩</b> בנוי משני חלקים: פין מוברג וקולר. מפתח אלן בשקע שבקצה הפין מחזיק אותו, והכלי מסובב את הקולר. כשהמומנט מגיע לערך שנקבע, המשושה של הקולר נשבר בחריץ השבירה. כך כל מחבר מקבל אותו כוח הידוק, אי אפשר להדק יותר מדי, ולא צריך לבדוק מומנט. בקולר יש שייבה מובנית, ולכן בדרך כלל לא שמים שייבה. המחבר נפוץ בחיבורי מבנה במטוסים, ונושא בעיקר בגזירה.',
          'A <b>Hi-Lok</b> has two parts: a threaded pin and a collar. A hex key in the recess at the end of the pin holds it while the tool turns the collar. When the torque reaches the set value, the collar\'s hex shears off at the break groove. So every fastener gets the same preload, it cannot be over-torqued, and no torque inspection is needed. The collar has a built-in washer, so usually no washer is added. It is common in aircraft structural joints and is loaded mainly in shear.') +
        src('הפין, הקולר, שבירת המשושה ובלי בדיקת מומנט לפי ' + a(HOWMET_HL, 'Howmet, Hi-Lok') + ' ו-' + a(HOWMET_HT, 'Howmet, Hi-Tigue') + '; שקע המשושה בפין לפי ' + a(ATLAS, 'Atlas Copco') + '; שייבה מובנית לפי ' + a(NASA_HL, 'NASA PRC-9007') + '; חיבורי מבנה וגזירה לפי ' + a(MDPI_HL, 'MDPI Metals') + '.',
            'pin, collar, hex shear-off and no torque inspection per ' + a(HOWMET_HL, 'Howmet, Hi-Lok') + ' and ' + a(HOWMET_HT, 'Howmet, Hi-Tigue') + '; the hex recess in the pin per ' + a(ATLAS, 'Atlas Copco') + '; built-in washer per ' + a(NASA_HL, 'NASA PRC-9007') + '; structural joints and shear per ' + a(MDPI_HL, 'MDPI Metals') + '.')),
         card(T('ניט עיוור ⁦CherryMAX⁩', 'CherryMAX blind rivet'), cherry_fig() +
        p('ניט עיוור מותקן מצד אחד. הכלי מושך את הגבעול, החרוט בקצה התחתון שלו מעוות את קצה השרוול, ונוצר בצד העיוור ראש רחב שנקרא בולבוס. בסוף המשיכה טבעת הנעילה נדחסת לשקע בראש השרוול ונועלת את הגבעול, והגבעול נשבר בחריץ. את טבעת הנעילה רואים אחרי ההתקנה, ולכן אפשר לבדוק את הניט בעין. יש לו שייבת התקנה משלו, וראש משיכה אחד מתקין כמה קטרים, מ-⁦1/8⁩ עד ⁦1/4⁩ אינץ\'.',
          'A blind rivet is installed from one side. The tool pulls the stem, the cone at its lower end deforms the end of the sleeve, and a wide head called the bulb forms on the blind side. At the end of the pull the locking collar is pressed into a recess in the sleeve head and locks the stem, and the stem breaks at the notch. The locking collar is visible after installation, so the rivet can be inspected by eye. It has its own installation washer, and one pulling head installs several diameters, from 1/8 to 1/4 in.') +
        src('טבעת הנעילה ⁦Safe-lock⁩ לפי ' + a(CR_SAFE, 'Cherry Aerospace, CR3552') + '; בולבוס בצד העיוור לפי ' + a(CR_BULB, 'Cherry Aerospace, CR3524') + '; שייבת ההתקנה לפי ' + a(CR_WASH, 'CR3553-6') + '; בדיקה בעין לפי ' + a(CR_FLUSH, 'CR3522') + '; חריץ השבירה, הקטרים וראש המשיכה לפי ' + a(CR_STEM, 'CR3553-5') + ' (כולם בבוינג דיסטריביושן).',
            'the Safe-lock collar per ' + a(CR_SAFE, 'Cherry Aerospace, CR3552') + '; the blind-side bulb per ' + a(CR_BULB, 'Cherry Aerospace, CR3524') + '; the installation washer per ' + a(CR_WASH, 'CR3553-6') + '; visual inspection per ' + a(CR_FLUSH, 'CR3522') + '; break notch, diameters and pulling head per ' + a(CR_STEM, 'CR3553-5') + ' (all at Boeing Distribution).')),
         card(T('רצועת אלמן', 'Almen strip'), almen_fig() + almen_table() +
        p('<b>רצועת אלמן</b> מודדת את העוצמה של ירי כדוריות. מהדקים אותה לבסיס, יורים עליה כמו על החלק, ומשחררים. המאמצים שנוצרו בצד שנורה מקמרים אותה, ובמד אלמן מודדים את <b>גובה הקשת</b> באמצע. יורים על כמה רצועות בזמנים שונים ובונים <b>עקומת רוויה</b>. העוצמה היא גובה הקשת בזמן ⁦T⁩ שבו הכפלת הזמן מעלה את הגובה ב-⁦10%⁩ בלבד. כותבים אותה עם שם הרצועה, למשל ⁦0.30 mm A⁩.',
          'An <b>Almen strip</b> measures shot peening intensity. It is clamped to a holder, peened like the part, and released. The stresses in the peened face bend it, and an Almen gauge measures the <b>arc height</b> at the middle. Several strips are peened for different times to build a <b>saturation curve</b>. The intensity is the arc height at the time T at which doubling the time raises the height by only 10%. It is written with the strip name, for example 0.30 mm A.') +
        src('עובי ⁦N⁩, ⁦A⁩ ו-⁦C⁩ לפי ' + a(KIRK03, 'Kirk, The Shot Peener 2003') + '; טווח רצועה ⁦A⁩ לפי ' + a(J443, 'SAE J443') + '; גובה הקשת לפי ' + a(KIRK09, 'Kirk, The Shot Peener 2009') + '; עקומת הרוויה וכלל ⁦10%⁩ לפי ' + a(SAT, 'Preprints.org, 2026') + '.',
            'N, A and C thickness per ' + a(KIRK03, 'Kirk, The Shot Peener 2003') + '; the A strip range per ' + a(J443, 'SAE J443') + '; arc height per ' + a(KIRK09, 'Kirk, The Shot Peener 2009') + '; the saturation curve and the 10% rule per ' + a(SAT, 'Preprints.org, 2026') + '.'))]
    return wrap(''.join(h))


def pages():
    return [('standards', '<button class="std-tab" onclick="showStd(\'military\',this)">', '</div>\n\n<!-- ===== ISRAEL ===== -->', 'std28', lambda: '', mil_cards)]


CSS28 = '''<style>
.p28-plate{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p28-plate2{fill:#9aa7b6;stroke:var(--text);stroke-width:1}
.p28-pin{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p28-thr{stroke:var(--text);stroke-width:.6;opacity:.7}
.p28-col{fill:var(--orange);fill-opacity:.55;stroke:var(--text);stroke-width:1}.p28-hex{fill:var(--orange);stroke:var(--text);stroke-width:1}.p28-flat{stroke:var(--text);stroke-width:.7}
.p28-recess{fill:var(--card);stroke:var(--text);stroke-width:.8;stroke-dasharray:3 2}.p28-lead{stroke:var(--muted);stroke-width:.9}
.p28-sleeve{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p28-stem{fill:#4f5966;stroke:var(--text);stroke-width:1}.p28-lock{fill:var(--orange);stroke:var(--text);stroke-width:1}
.p28-notch{stroke:var(--red);stroke-width:2.4}.p28-arr{stroke:var(--text);stroke-width:1.6}.p28-arrh{fill:var(--text)}
.p28-blk{fill:#4f5966;stroke:var(--text);stroke-width:1}.p28-strip{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p28-screw{fill:#e6e9ee;stroke:var(--text);stroke-width:1}
.p28-shot{fill:var(--text)}.p28-sharr{stroke:var(--muted);stroke-width:1}.p28-sharrh{fill:var(--muted)}.p28-ball{fill:#e6e9ee;stroke:var(--text);stroke-width:1}
.p28-plunger{fill:var(--orange);stroke:var(--text);stroke-width:.8}.p28-ref{stroke:var(--muted);stroke-width:.8;stroke-dasharray:3 2}.p28-dim{stroke:var(--text);stroke-width:1}.p28-dimh{fill:var(--text)}
.p28-ax{stroke:var(--muted);stroke-width:1}.p28-curve{fill:none;stroke:var(--orange);stroke-width:2.4}.p28-guide{stroke:var(--muted);stroke-width:.8;stroke-dasharray:4 3}
.p28-pt{fill:var(--orange);stroke:var(--text);stroke-width:1}.p28-pt2{fill:var(--blue);stroke:var(--text);stroke-width:1}
</style>'''
