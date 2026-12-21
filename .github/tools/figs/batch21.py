"""Batch 21: piping (hydraulics.html). Cards go into batch 5 hydraulics figs tab through HY_EXTRA_FIGS.
Calculations in figs.js: CALC["sch-ex"], "wh-ex"."""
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
def arrow(x1, y1, x2, y2, cls='p21-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p21-lead')
def inp(he, en, key, val, step='any', mn=None):
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, (' min="%s"' % mn if mn is not None else ''))
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def WL(url, name): return a(url, T('ויקיפדיה, ⁦%s⁩' % name, 'Wikipedia, %s' % name))


SHELL_W = 'https://Www.wikipedia.org/wiki/Shell_casting'
PERM_W = 'https://en.wikipedia.org/wiki/Permanent_mold_casting'
LOSTFOAM_W = 'https://wikipedia.com/wiki/Lost_foam_casting'


NPS_W = 'https://en.wikipedia.org/wiki/Nominal_Pipe_Size'
PM_B3610 = 'https://blog.projectmaterials.com/quick-answers/pipes/what-is-asme-b36-10/'
HT_B3610 = 'https://www.htpipe.com/standard/manufacturing-standard/asme-b36-10.html'
PM_TUBE = 'https://blog.projectmaterials.com/quick-answers/pipes/pipe-vs-tube/'
FL_SPECS = 'https://www.scribd.com/doc/132030302/Flange-Specs'
ASME_B16 = 'https://www.asme.org/wwwasmeorg/media/resourcefiles/events/b16/b16_brochure-180323.pdf'
GARLOCK_RW = 'https://www.ferguson.com/product/garlock-flexseal-6-in-150-psi-304-stainless-steel-spiral-gasket-with-graphite-swg1504gu/403860.html'
GARLOCK_RWI = 'https://www.ferguson.com/product/garlock-flexseal-6-in-600-psi-304-stainless-steel-spiral-gasket-with-graphite-swg6004gu/_/R-403904'
LAMONS = 'https://www.scribd.com/doc/171948597/La-Mons-Gasket-Handbook-2012'
TWI_SW = 'https://twi-global.com/technical-knowledge/faqs/what-is-a-socket-weld'
PM_FILLET = 'https://blog.projectmaterials.com/quick-answers/pipe-fittings/what-is-fillet-weld/'
B311 = 'https://issuu.com/aungmyatkyaw9/docs/asme.b31.1.2014/100'
SWAGE = 'https://nl.swagelok.com/en/twin-ferrule-compression-fittings'
PM_FERRULE = 'https://blog.projectmaterials.com/instrumentation/ferrule-fittings-tube'
CUT_W = 'https://Www.Wikipedia.org/wiki/Cutting_ring_fitting'
PID_W = 'https://EN.wikipedia.com/wiki/Piping_and_instrumentation_diagram'
ANSI_ISA = 'https://blog.ansi.org/ansi/ansi-isa-5-1-2024-instrumentation-symbols/'
AICHE = 'https://www.aiche.org/node/207926'
EMERSON_FT = 'https://www.emerson.com/en-us/catalog/float-and-thermostatic-steam-trap'
WATTS = 'https://www.watts.com/resources/references-tools/steam-traps'
SLB_TRAP = 'https://www.slb.com/resource-library/article/valve-insights/how-it-works-steam-traps'
WH_W = 'https://www.wikipedia.org/wiki/water_hammer'
SIMSCALE = 'https://www.simscale.com/docs/simwiki/cfd-computational-fluid-dynamics/what-is-water-hammer/'
COMSOL = 'https://doc.comsol.com/6.3/doc/com.comsol.help.models.pipe.water_hammer_verification/water_hammer_verification.html'


def ring(cx, cy, ro, ri, cls):
    return path('M%s,%s A%s,%s 0 1,0 %s,%s A%s,%s 0 1,0 %s,%s Z M%s,%s A%s,%s 0 1,1 %s,%s A%s,%s 0 1,1 %s,%s Z' % (
        f(cx + ro), f(cy), f(ro), f(ro), f(cx - ro), f(cy), f(ro), f(ro), f(cx + ro), f(cy), f(cx + ri), f(cy), f(ri), f(ri), f(cx - ri), f(cy), f(ri), f(ri), f(cx + ri), f(cy)), cls)


# ---------------------------------------------------------------- figures
def schedule_fig():
    s = svg_open(440, 230, 'sch', T('קוטר נומינלי, סקדיול וצינור מכשור', 'Nominal size, schedule and tube'))
    k = 2.2
    for cx, t, lab in ((90, 3.91, 'Sch 40'), (240, 5.54, 'Sch 80')):
        ro = 60.3 / 2 * k; ri = ro - t * k
        s += ring(cx, 100, ro, ri, 'p21-steel') + circ(cx, 100, ri, 'p21-bore')
        s += txt(cx, 104, 'ID %.1f' % (60.3 - 2 * t), 'dg-lab p21-on') + txt(cx, 180, lab, 'dg-name') + txt(cx, 196, 't = %.2f' % t, 'dg-ax')
    s += line(24, 34, 156, 34, 'p21-dim') + head(156, 34, 0, 'p21-dimh') + head(24, 34, math.pi, 'p21-dimh') + txt(90, 28, 'OD 60.3', 'dg-ax')
    s += line(174, 34, 306, 34, 'p21-dim') + head(306, 34, 0, 'p21-dimh') + head(174, 34, math.pi, 'p21-dimh') + txt(240, 28, 'OD 60.3', 'dg-ax')
    s += txt(165, 14, T('צנרת ⁦NPS 2⁩: אותו קוטר חיצוני, דופן שונה', 'Pipe NPS 2: same OD, different wall'), 'dg-lab')
    ro = 12 / 2 * k; ri = ro - 1.5 * k
    s += ring(380, 100, ro, ri, 'p21-steel') + circ(380, 100, ri, 'p21-bore')
    s += txt(380, 60, T('צינור מכשור', 'Tube'), 'dg-name') + txt(380, 180, 'OD 12 × 1.5', 'dg-lab') + txt(380, 196, T('המידה היא המידה', 'the size is the size'), 'dg-ax')
    s += txt(220, 222, T('בצנרת הקוטר הנומינלי לא שווה לקוטר החיצוני עד ⁦NPS 12⁩. ⁦t⁩ של צינור המכשור כאן הוא דוגמה.', 'Up to NPS 12 the nominal size is not the OD. Tube wall: example.'), 'dg-ax')
    return s + '</svg>'


def flange_fig():
    s = svg_open(440, 240, 'flg', T('חיבור אוגנים בחתך', 'Flanged joint in section'))
    ax = 120
    # upper half of two weld-neck flanges meeting at x=220
    for sg in (-1, 1):
        x0 = 220
        def X(d): return x0 + sg * d
        s += poly([(X(3), ax - 30), (X(3), ax - 96), (X(36), ax - 96), (X(36), ax - 62), (X(96), ax - 42), (X(150), ax - 42), (X(150), ax - 30)], 'p21-steel')
        s += poly([(X(3), ax + 30), (X(3), ax + 96), (X(36), ax + 96), (X(36), ax + 62), (X(96), ax + 42), (X(150), ax + 42), (X(150), ax + 30)], 'p21-steel')
        s += rect(min(X(0), X(3)), ax - 56, 3, 26, 'p21-steel') + rect(min(X(0), X(3)), ax + 30, 3, 26, 'p21-steel')
    s += rect(218, ax - 54, 4, 24, 'p21-gasket') + rect(218, ax + 30, 4, 24, 'p21-gasket')
    s += rect(190, ax - 84, 60, 10, 'p21-bolt') + rect(184, ax - 88, 8, 18, 'p21-nut') + rect(248, ax - 88, 8, 18, 'p21-nut')
    s += rect(190, ax + 74, 60, 10, 'p21-bolt') + rect(184, ax + 70, 8, 18, 'p21-nut') + rect(248, ax + 70, 8, 18, 'p21-nut')
    s += line(20, ax, 420, ax, 'p21-axis')
    s += lead(220, ax - 42, 296, 14) + txt(300, 16, T('אטם', 'Gasket'), 'dg-lab', 'start')
    s += lead(250, ax - 79, 360, 14) + txt(364, 16, T('בורג', 'Bolt'), 'dg-lab', 'start')
    s += lead(222, ax - 32, 120, 18) + txt(116, 22, T('פנים מוגבהים (⁦RF⁩)', 'Raised face (RF)'), 'dg-lab', 'end')
    s += lead(110, ax - 40, 60, 210) + txt(60, 222, T('צוואר לריתוך קצה', 'Weld neck'), 'dg-lab')
    s += txt(330, 222, T('ציר הצינור', 'Pipe axis'), 'dg-ax')
    return s + '</svg>'


def gasket_minis():
    flat = mini(130, 80, ring(65, 40, 34, 18, 'p21-gasket'))
    spiral = mini(130, 80, ring(65, 40, 36, 28, 'p21-steel') + ring(65, 40, 28, 20, 'p21-spiral') + ring(65, 40, 20, 16, 'p21-steel') +
                  ''.join(circ(65, 40, r, 'p21-wind') for r in (21.5, 23.5, 25.5)))
    rtj = mini(130, 80, rect(10, 12, 110, 20, 'p21-steel') + rect(10, 48, 110, 20, 'p21-steel') + path('M50,32 L54,26 L76,26 L80,32 Z', 'p21-gap') + path('M50,48 L54,54 L76,54 L80,48 Z', 'p21-gap') +
               path('M54,28 L76,28 L82,40 L76,52 L54,52 L48,40 Z', 'p21-rtj'))
    return grid([(flat, T('אטם שטוח', 'Flat gasket'), T('חומר רך, ללחצים וטמפרטורות נמוכים.', 'Soft sheet, for low pressure and temperature.')),
                 (spiral, T('אטם ספירלי', 'Spiral wound'), T('פס מתכת מלופף עם חומר מילוי, עם טבעת מרכוז. לפנים מוגבהים.', 'A metal strip wound with filler, with a centring ring. For raised faces.')),
                 (rtj, T('טבעת ⁦RTJ⁩', 'Ring joint (RTJ)'), T('טבעת מתכת בחריץ באוגן, ללחצים גבוהים.', 'A metal ring in a flange groove, for high pressure.'))])


def welds_fig():
    s = svg_open(440, 220, 'swbw', T('ריתוך שקע מול ריתוך קצה', 'Socket weld against butt weld'))
    # socket weld (left, upper half section)
    s += rect(20, 96, 112, 12, 'p21-steel')                     # pipe wall
    s += poly([(110, 84), (200, 84), (200, 108), (140, 108), (140, 96), (110, 96)], 'p21-fit')  # fitting: socket wall and shoulder
    s += poly([(110, 96), (98, 96), (110, 84)], 'p21-weld')
    s += rect(132, 96, 8, 12, 'p21-gap2')
    s += lead(136, 102, 150, 150) + txt(150, 164, T('מרווח כ-⁦1.6⁩ מ"מ', 'Gap about 1.6 mm'), 'dg-name')
    s += lead(104, 92, 70, 54) + txt(70, 46, T('ריתוך פינה', 'Fillet weld'), 'dg-lab')
    s += txt(110, 196, T('ריתוך שקע (⁦ASME B16.11⁩)', 'Socket weld (ASME B16.11)'), 'dg-lab')
    # butt weld (right)
    s += rect(240, 92, 80, 14, 'p21-steel') + rect(332, 92, 90, 14, 'p21-fit')
    s += poly([(320, 92), (332, 92), (330, 106), (322, 106)], 'p21-weld') + path('M314,92 L338,92 L334,86 L318,86 Z', 'p21-weld')
    s += lead(326, 90, 330, 50) + txt(330, 42, T('ריתוך חריץ, חדירה מלאה', 'Groove weld, full penetration'), 'dg-lab')
    s += txt(330, 196, T('ריתוך קצה (⁦ASME B16.9⁩)', 'Butt weld (ASME B16.9)'), 'dg-lab')
    s += line(20, 140, 200, 140, 'p21-axis') + line(240, 140, 422, 140, 'p21-axis')
    s += txt(220, 214, T('חצי עליון בחתך. המרווח בשקע מוגדל.', 'Upper half in section. The socket gap is enlarged.'), 'dg-ax')
    return s + '</svg>'


def tubefit_minis():
    comp = mini(150, 90, rect(4, 40, 142, 10, 'p21-tube') + path('M70,20 L120,20 L120,70 L70,70 L70,54 L84,50 L84,40 L70,36 Z', 'p21-fit') +
                path('M44,26 L70,26 L70,36 L60,38 L44,38 Z', 'p21-nut2') + path('M44,52 L60,52 L70,54 L70,64 L44,64 Z', 'p21-nut2') +
                path('M62,38 L72,36 L82,40 L66,40 Z', 'p21-ferf') + path('M54,38 L62,38 L66,40 L52,40 Z', 'p21-ferb') +
                path('M62,52 L72,54 L82,50 L66,50 Z', 'p21-ferf') + path('M54,52 L62,52 L66,50 L52,50 Z', 'p21-ferb'))
    cut = mini(150, 90, rect(4, 40, 142, 10, 'p21-tube') + path('M76,20 L124,20 L124,70 L76,70 L76,54 L88,50 L88,40 L76,36 Z', 'p21-fit') +
               path('M46,26 L76,26 L76,36 L64,38 L46,38 Z', 'p21-nut2') + path('M46,52 L64,52 L76,54 L76,64 L46,64 Z', 'p21-nut2') +
               path('M60,38 L76,36 L86,40 L60,40 Z', 'p21-ferf') + path('M60,52 L76,54 L86,50 L60,50 Z', 'p21-ferf') +
               path('M82,40 l2,3 l2,-3 Z', 'p21-bite') + path('M78,40 l2,3 l2,-3 Z', 'p21-bite') + path('M82,50 l2,-3 l2,3 Z', 'p21-bite') + path('M78,50 l2,-3 l2,3 Z', 'p21-bite'))
    return grid([(comp, T('חיבור דחיסה עם שתי טבעות', 'Two-ferrule compression fitting'), T('גוף, טבעת קדמית, טבעת אחורית ואום. הקדמית אוטמת מול הגוף והצינור, והאחורית אוחזת בצינור.', 'Body, front ferrule, back ferrule and nut. The front ferrule seals on body and tube; the back one grips the tube.')),
                 (cut, T('חיבור בלי הרחבה עם טבעת חיתוך', 'Flareless cutting-ring fitting'), T('גוף, טבעת חיתוך ואום. שתי שיני הטבעת ננעצות בדופן הצינור. נפוץ בהידראוליקה, ⁦ISO 8434⁩.', 'Body, cutting ring and nut. Two cutting edges bite into the tube wall. Common in hydraulics, ISO 8434.'))])


def pid_fig():
    s = svg_open(440, 230, 'pid', T('קטע מדיאגרמת צנרת ומכשור', 'Part of a P&ID'))
    s += rect(20, 60, 60, 110, 'p21-vessel', 12) + txt(50, 120, 'T-101', 'p21-tag')
    s += line(80, 150, 130, 150, 'p21-pipe') + circ(150, 150, 20, 'p21-pump') + poly([(150, 130), (170, 150), (150, 150)], 'p21-pumpt') + txt(150, 190, 'P-101', 'p21-tag')
    s += line(170, 150, 420, 150, 'p21-pipe') + head(420, 150, 0, 'p21-pipeh', 8)
    s += poly([(240, 140), (260, 150), (240, 160)], 'p21-valve') + poly([(280, 140), (260, 150), (280, 160)], 'p21-valve')
    s += line(260, 150, 260, 126, 'p21-pipe') + path('M248,126 A12,10 0 0,1 272,126 Z', 'p21-act')
    s += line(200, 150, 200, 110, 'p21-sig2') + circ(200, 94, 16, 'p21-bubble') + line(184, 94, 216, 94, 'p21-bl') + txt(200, 90, 'PI', 'p21-tag') + txt(200, 106, '101', 'p21-tag')
    s += line(330, 150, 330, 110, 'p21-sig2') + circ(330, 94, 16, 'p21-bubble') + line(314, 94, 346, 94, 'p21-bl') + txt(330, 90, 'FT', 'p21-tag') + txt(330, 106, '102', 'p21-tag')
    s += circ(330, 40, 16, 'p21-bubble') + line(314, 40, 346, 40, 'p21-bl') + txt(330, 36, 'FIC', 'p21-tag') + txt(330, 52, '102', 'p21-tag')
    s += line(330, 78, 330, 56, 'p21-sig') + path('M314,40 L260,40 L260,116', 'p21-sigp')
    s += txt(50, 52, T('מכל', 'Tank'), 'dg-lab') + txt(150, 210, T('משאבה', 'Pump'), 'dg-lab') + txt(260, 182, T('שסתום בקרה', 'Control valve'), 'dg-lab')
    s += txt(220, 224, T('למעלה בעיגול: אותיות התפקיד, למטה: מספר החוג. קו מקווקו: אות בקרה.', 'In the bubble: function letters on top, loop number below. Dashed: control signal.'), 'dg-ax')
    return s + '</svg>'


def trap_fig():
    s = svg_open(440, 230, 'trap', T('מלכודת קיטור עם מצוף', 'Float steam trap'))
    s += rect(120, 40, 200, 150, 'p21-body', 18)
    s += rect(132, 120, 176, 58, 'p21-water')
    s += line(132, 120, 308, 120, 'p21-lvl')
    s += circ(230, 116, 26, 'p21-float') + line(230, 116, 284, 168, 'p21-lever') + circ(284, 168, 3, 'p21-dot')
    s += rect(286, 164, 20, 10, 'p21-seat') + line(306, 170, 420, 170, 'p21-pipe') + head(420, 170, 0, 'p21-pipeh', 8)
    s += line(20, 70, 120, 70, 'p21-pipe') + head(120, 70, 0, 'p21-pipeh', 8)
    s += path('M150,54 q6,-8 12,0 q6,8 12,0', 'p21-steam') + path('M170,70 q6,-8 12,0 q6,8 12,0', 'p21-steam')
    s += rect(286, 48, 22, 18, 'p21-vent')
    s += txt(70, 62, T('קיטור ועיבוי נכנסים', 'Steam and condensate in'), 'dg-lab')
    s += txt(370, 160, T('עיבוי יוצא', 'Condensate out'), 'dg-lab')
    s += lead(256, 108, 380, 100) + txt(380, 94, T('מצוף', 'Float'), 'dg-lab')
    s += lead(306, 57, 380, 40) + txt(380, 34, T('פורק אוויר תרמוסטטי', 'Thermostatic air vent'), 'dg-lab')
    s += txt(220, 214, T('העיבוי מרים את המצוף ופותח את הפתח, והקיטור נשאר למעלה.', 'Condensate lifts the float and opens the outlet; steam stays above.'), 'dg-ax')
    return s + '</svg>'


def hammer_fig():
    s = svg_open(440, 230, 'wh', T('מכת מים', 'Water hammer'))
    s += rect(20, 30, 50, 70, 'p21-water') + rect(20, 30, 50, 70, 'p21-tank')
    s += rect(70, 70, 300, 20, 'p21-water') + line(70, 70, 370, 70, 'p21-pw') + line(70, 90, 370, 90, 'p21-pw')
    s += poly([(370, 66), (386, 80), (370, 94)], 'p21-valve') + poly([(402, 66), (386, 80), (402, 94)], 'p21-valve')
    s += rect(250, 68, 120, 24, 'p21-wave')
    s += head(240, 80, math.pi, 'p21-arrh', 9) + line(240, 80, 256, 80, 'p21-arr')
    s += txt(310, 60, T('אזור לחוץ', 'Compressed zone'), 'dg-lab') + txt(220, 112, T('הגל נע לאחור במהירות ⁦a⁩', 'The wave runs back at speed a'), 'dg-ax')
    s += txt(386, 112, T('שסתום נסגר', 'Valve closes'), 'dg-lab')
    # pressure history at the valve
    x0, y0 = 60, 180
    s += line(x0, 130, x0, 216, 'p21-ax') + line(x0, y0, 420, y0, 'p21-ax')
    seg = [(x0, y0), (x0 + 20, y0), (x0 + 20, y0 - 34), (x0 + 100, y0 - 34), (x0 + 100, y0 + 30), (x0 + 180, y0 + 30), (x0 + 180, y0 - 26), (x0 + 260, y0 - 26), (x0 + 260, y0 + 22), (x0 + 340, y0 + 22)]
    s += poly(seg, 'p21-trace', False)
    s += line(x0 + 20, 140, x0 + 100, 140, 'p21-dim') + head(x0 + 100, 140, 0, 'p21-dimh') + head(x0 + 20, 140, math.pi, 'p21-dimh') + txt(x0 + 60, 136, '2L/a', 'dg-ax')
    s += txt(x0 - 6, y0 - 30, 'Δp', 'dg-name', 'end')
    s += txt(250, 226, T('הלחץ בשסתום: קפיצה של ⁦Δp = ρ·a·Δv⁩, שמתחלפת ודועכת בחיכוך', 'At the valve: a jump Δp = ρ·a·Δv that alternates and decays'), 'dg-ax')
    return s + '</svg>'


# ---------------------------------------------------------------- cards
def hy_extra_figs():
    h = [CSS21]
    h.append(card(T('צינור מכשור, צנרת וסקדיול', 'Tube, pipe and schedule'), schedule_fig() +
        p('<b>צנרת</b> מוגדרת לפי קוטר נומינלי (⁦NPS⁩ או ⁦DN⁩) ו<b>סקדיול</b>. לכל קוטר נומינלי יש קוטר חיצוני קבוע, והסקדיול קובע את עובי הדופן, ולכן גם את הקוטר הפנימי: ⁦NPS 2⁩ הוא ⁦60.3⁩ מ"מ בחוץ, עם דופן ⁦3.91⁩ מ"מ ב-⁦Sch 40⁩ ו-⁦5.54⁩ מ"מ ב-⁦Sch 80⁩. עד ⁦NPS 12⁩ הקוטר הנומינלי שונה מהחיצוני, ומ-⁦NPS 14⁩ הם שווים. <b>צינור מכשור</b> מוגדר לפי הקוטר החיצוני ועובי הדופן האמיתיים.',
          '<b>Pipe</b> is specified by nominal size (NPS or DN) and <b>schedule</b>. Each nominal size has a fixed outside diameter, and the schedule sets the wall thickness, and so the bore: NPS 2 is 60.3 mm outside, with a 3.91 mm wall in Sch 40 and 5.54 mm in Sch 80. Up to NPS 12 the nominal size differs from the OD; from NPS 14 they are equal. <b>Tube</b> is specified by its real outside diameter and wall thickness.') +
        src('הקטרים והעוביים לפי ⁦ASME B36.10M⁩ כפי שמובאים ב-' + a(PM_B3610, 'Project Materials') + '; ⁦NPS 14⁩ ומעלה לפי ' + WL(NPS_W, 'Nominal Pipe Size') + '; צינור מכשור לפי קוטר חיצוני לפי ' + a(PM_TUBE, 'Project Materials, Pipe vs tube') + '.',
            'diameters and walls per ASME B36.10M as given by ' + a(PM_B3610, 'Project Materials') + '; NPS 14 and up per ' + WL(NPS_W, 'Nominal Pipe Size') + '; tube sized by OD per ' + a(PM_TUBE, 'Project Materials, Pipe vs tube') + '.')))
    h.append('<div class="machine-card" data-fig="sch-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מידות ומשקל של צינור', 'Worked example: pipe size and weight') + '</div>' +
             p('בוחרים קוטר נומינלי וסקדיול, ומקבלים קוטר פנימי, שטח זרימה ומשקל למטר של צינור פלדה.', 'Pick a nominal size and schedule to get the bore, flow area and weight per metre of steel pipe.') +
             '<div class="ex-in">' + selbox('קוטר נומינלי', 'Nominal size', 'n', [('0.5', 'NPS 1/2 (DN 15)'), ('1', 'NPS 1 (DN 25)'), ('2', 'NPS 2 (DN 50)'), ('4', 'NPS 4 (DN 100)'), ('6', 'NPS 6 (DN 150)')], '2') +
             selbox('סקדיול', 'Schedule', 's', [('40', 'Sch 40'), ('80', 'Sch 80')], '40') + inp('אורך (מ\')', 'Length (m)', 'L', '6', 'any', '0') + '</div><div data-ex="out" aria-live="polite"></div>' +
             src('הקטרים והעוביים לפי ' + a(PM_B3610, 'Project Materials, ASME B36.10M') + '; המשקל מחושב בצפיפות ⁦7.85⁩, ותואם את ⁦5.44⁩ ק"ג למטר של ⁦NPS 2 Sch 40⁩ בטבלה של ' + a(HT_B3610, 'HT Pipe') + '.',
                 'diameters and walls per ' + a(PM_B3610, 'Project Materials, ASME B36.10M') + '; weight computed with density 7.85, matching 5.44 kg/m for NPS 2 Sch 40 in the table by ' + a(HT_B3610, 'HT Pipe') + '.') + '</div>')
    h.append(card(T('אוגן ואטם לאוגן', 'Pipe flange and flange gasket'), flange_fig() + gasket_minis() +
        p('<b>אוגן</b> הוא טבעת עם חורי ברגים בקצה צינור, שמאפשרת לחבר ולפרק. הנפוצים: עם צוואר לריתוך קצה, מחליק, שקע, מוברג, עיוור וחיבור משולב. לפי ⁦ASME B16.5⁩ יש מחלקות לחץ ⁦150⁩ עד ⁦2500⁩. ב-⁦Class 150⁩ ו-⁦300⁩ הפנים המוגבהים בגובה ⁦1.6⁩ מ"מ. <b>האטם</b> נלחץ בין הפנים, ובוחרים אותו לפי מחלקה, טמפרטורה, נוזל וסוג הפנים.',
          'A <b>flange</b> is a ring with bolt holes at a pipe end that lets you join and take apart. Common types: weld neck, slip-on, socket weld, threaded, blind and lap joint. ASME B16.5 has pressure classes 150 to 2500. In Class 150 and 300 the raised face is 1.6 mm high. The <b>gasket</b> is squeezed between the faces and chosen by class, temperature, fluid and face type.') +
        src('סוגי האוגנים לפי ' + a('https://www.slideshare.net/slideshow/flanges-generalfordummies/48272368', 'Flanges General') + '; מחלקות ⁦150⁩–⁦2500⁩ לפי ' + a(ASME_B16, 'ASME B16 brochure') + '; פנים מוגבהים ⁦1.6⁩ מ"מ לפי ' + a(FL_SPECS, T('קטלוג אוגנים (סקריבד)', 'flange catalogue (Scribd)')) + '; אטם ספירלי עם טבעת מרכוז לפי ' + a(GARLOCK_RW, 'Garlock RW') + ' ו-⁦ASME B16.20⁩ לפי ' + a(GARLOCK_RWI, 'Garlock RWI') + '; טבעת ⁦RTJ⁩ לפי ' + a(LAMONS, 'Lamons Gasket Handbook') + '.',
            'flange types per ' + a('https://www.slideshare.net/slideshow/flanges-generalfordummies/48272368', 'Flanges General') + '; classes 150–2500 per ' + a(ASME_B16, 'ASME B16 brochure') + '; 1.6 mm raised face per ' + a(FL_SPECS, 'flange catalogue (Scribd)') + '; spiral wound with centring ring per ' + a(GARLOCK_RW, 'Garlock RW') + ' and ASME B16.20 per ' + a(GARLOCK_RWI, 'Garlock RWI') + '; RTJ per ' + a(LAMONS, 'Lamons Gasket Handbook') + '.')))
    h.append(card(T('ריתוך שקע וריתוך קצה', 'Socket weld and butt weld fittings'), welds_fig() +
        p('ב<b>אביזר לריתוך שקע</b> הצינור נכנס לשקע ומרותך מבחוץ בריתוך פינה. מכניסים עד הסוף ומושכים לאחור כ-⁦1.6⁩ מ"מ, כדי שההתפשטות בריתוך לא תסדוק אותו. מתאים לקטרים קטנים, אבל המרווח הוא חריץ שקשה לנקות. ב<b>אביזר לריתוך קצה</b> מרתכים את הקצוות זה מול זה בריתוך חריץ עם חדירה מלאה. החיבור חזק יותר בעייפות, ואפשר לבדוק אותו בצילום רנטגן.',
          'In a <b>socket weld fitting</b> the pipe enters a socket and is fillet welded outside. It is pushed in fully and pulled back about 1.6 mm so expansion during welding does not crack it. It suits small bores, but the gap is a crevice that is hard to clean. In a <b>butt weld fitting</b> the ends are welded face to face with a full-penetration groove weld. It is stronger in fatigue and can be radiographed.') +
        src('⁦ASME B16.11⁩ מול ⁦B16.9⁩ ומרווח בשקע לפי ' + a(TWI_SW, 'TWI') + '; משיכה לאחור כ-⁦1/16⁩ אינץ׳ לפי ' + a(B311, 'ASME B31.1 (issuu)') + '; השוואת ריתוך פינה לריתוך קצה לפי ' + a(PM_FILLET, 'Project Materials') + '.',
            'ASME B16.11 against B16.9 and the socket gap per ' + a(TWI_SW, 'TWI') + '; pulling back about 1/16 in per ' + a(B311, 'ASME B31.1 (issuu)') + '; fillet against butt weld per ' + a(PM_FILLET, 'Project Materials') + '.')))
    h.append(card(T('חיבור דחיסה וחיבור בלי הרחבה', 'Compression and flareless tube fittings'), tubefit_minis() +
        p('בשני הסוגים מהדקים אום על הגוף, וטבעת נלחצת על צינור המכשור בלי ריתוך ובלי הרחבת הקצה. ב<b>חיבור דחיסה עם שתי טבעות</b> הטבעת הקדמית אוטמת והאחורית אוחזת. ב<b>חיבור בלי הרחבה עם טבעת חיתוך</b> שתי שיניים של הטבעת חותכות לתוך הדופן, וזה החיבור הנפוץ בהידראוליקה, בצינורות במידות מטריות.',
          'In both types a nut is tightened on the body and a ring is pressed onto the tube with no welding and no flaring. In a <b>two-ferrule compression fitting</b> the front ferrule seals and the back one grips. In a <b>flareless cutting-ring fitting</b> two edges of the ring cut into the wall; it is the common hydraulic fitting, on metric tube.') +
        src('תפקיד שתי הטבעות לפי ' + a(SWAGE, 'Swagelok') + ' ו-' + a(PM_FERRULE, 'Project Materials') + '; טבעת חיתוך, ⁦ISO 8434⁩ והידראוליקה לפי ' + WL(CUT_W, 'Cutting ring fitting') + '.',
            'the role of the two ferrules per ' + a(SWAGE, 'Swagelok') + ' and ' + a(PM_FERRULE, 'Project Materials') + '; cutting ring, ISO 8434 and hydraulics per ' + WL(CUT_W, 'Cutting ring fitting') + '.')))
    h.append(card(T('דיאגרמת צנרת ומכשור (⁦P&ID⁩)', 'Piping and instrumentation diagram (P&ID)'), pid_fig() +
        p('<b>⁦P&ID⁩</b> מראה את הציוד, הצנרת, השסתומים, המכשירים וחוגי הבקרה, בלי קנה מידה. מכשיר מסומן בעיגול: למעלה אותיות שמתארות את המשתנה ואת התפקיד, ולמטה מספר החוג. כאן ⁦PI⁩ מחוון לחץ, ⁦FT⁩ משדר ספיקה ו-⁦FIC⁩ בקר ספיקה, שמפעיל את שסתום הבקרה. הסמלים לפי ⁦ISA 5.1⁩.',
          'A <b>P&ID</b> shows equipment, piping, valves, instruments and control loops, without scale. An instrument is a bubble: letters on top for the variable and function, the loop number below. Here PI is a pressure indicator, FT a flow transmitter and FIC a flow controller driving the control valve. Symbols per ISA 5.1.') +
        src('ההגדרה לפי ' + WL(PID_W, 'Piping and instrumentation diagram') + '; ⁦ISA 5.1⁩ לפי ' + a(ANSI_ISA, 'ANSI blog') + '; אותיות למעלה ומספר חוג למטה לפי ' + a(AICHE, 'AIChE') + '. הקטע בשרטוט הוא דוגמה.',
            'definition per ' + WL(PID_W, 'Piping and instrumentation diagram') + '; ISA 5.1 per ' + a(ANSI_ISA, 'ANSI blog') + '; letters on top and loop number below per ' + a(AICHE, 'AIChE') + '. The drawn segment is an example.')))
    h.append(card(T('מלכודת קיטור', 'Steam trap'), trap_fig() +
        p('<b>מלכודת קיטור</b> היא שסתום אוטומטי שמוציא עיבוי ואוויר ממערכת הקיטור, ולא נותן לקיטור לברוח. יש שלוש משפחות: מכניות (מצוף או דלי הפוך), שפועלות לפי הפרש הצפיפות בין קיטור למים; תרמוסטטיות, שפועלות לפי טמפרטורה; ותרמודינמיות (דיסק), שפועלות לפי הפרש המהירות.',
          'A <b>steam trap</b> is an automatic valve that discharges condensate and air from a steam system without letting steam escape. There are three families: mechanical (float or inverted bucket), working on the density difference between steam and water; thermostatic, working on temperature; and thermodynamic (disc), working on the velocity difference.') +
        src('תפקיד המלכודת לפי ' + a(SLB_TRAP, 'SLB, How it works: steam traps') + '; מלכודת מצוף ופורק אוויר תרמוסטטי לפי ' + a(EMERSON_FT, 'Emerson') + ' ו-' + a(WATTS, 'Watts') + '.',
            'the trap\'s job per ' + a(SLB_TRAP, 'SLB, How it works: steam traps') + '; float trap and thermostatic air vent per ' + a(EMERSON_FT, 'Emerson') + ' and ' + a(WATTS, 'Watts') + '.')))
    h.append(card(T('מכת מים', 'Water hammer'), hammer_fig() +
        p('כשזרימה נעצרת בפתאומיות, למשל בסגירה מהירה של שסתום, נוצר גל לחץ שנע לאורך הצינור במהירות הקול בנוזל ובצינור. אם הסגירה מהירה מ-⁦2L/a⁩, הקפיצה המלאה היא ⁦Δp = ρ·a·Δv⁩ (משוואת ז׳וקובסקי). סגירה איטית יותר, מצבר או מבולם לחץ מקטינים אותה.',
          'When flow stops suddenly, for example on fast valve closure, a pressure wave runs along the pipe at the speed of sound in the liquid and pipe. If closure is faster than 2L/a, the full jump is Δp = ρ·a·Δv (Joukowsky\'s equation). Slower closure, an accumulator or a surge damper reduce it.') +
        src('משוואת ז׳וקובסקי לפי ' + WL(WH_W, 'Water hammer') + '; זמן הסגירה הקריטי ⁦2L/a⁩ לפי ' + a(SIMSCALE, 'SimScale') + '.', 'Joukowsky\'s equation per ' + WL(WH_W, 'Water hammer') + '; the critical closure time 2L/a per ' + a(SIMSCALE, 'SimScale') + '.')))
    h.append('<div class="machine-card" data-fig="wh-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מכת מים', 'Worked example: water hammer') + '</div>' +
             p('מכניסים מהירות זרימה, מהירות גל, אורך צינור וזמן סגירה, ומקבלים את זמן הסגירה הקריטי ואת קפיצת הלחץ.', 'Enter the flow velocity, wave speed, pipe length and closure time to get the critical closure time and the pressure jump.') +
             '<p class="dg-p" style="font-size:12px;color:var(--muted)">' + T('ערכי ברירת המחדל הם ערכי הדגמה.', 'The default values are demo values.') + '</p>' +
             '<div class="ex-in">' + inp('מהירות זרימה ⁦v⁩ (מ\'/ש\')', 'Flow velocity v (m/s)', 'v', '2', 'any', '0') + inp('מהירות הגל ⁦a⁩ (מ\'/ש\')', 'Wave speed a (m/s)', 'a', '1037', 'any', '1') +
             inp('צפיפות הנוזל (ק"ג/מ"ק)', 'Fluid density (kg/m³)', 'rho', '1000', 'any', '1') + inp('אורך הצינור ⁦L⁩ (מ\')', 'Pipe length L (m)', 'L', '300', 'any', '0') + inp('זמן סגירה (ש\')', 'Closure time (s)', 'tc', '0.3', 'any', '0') +
             '</div><div data-ex="out" aria-live="polite"></div>' +
             src('⁦Δp = ρ·a·Δv⁩ לפי ' + WL(WH_W, 'Water hammer') + '; ⁦2L/a⁩ לפי ' + a(SIMSCALE, 'SimScale') + '; מהירות גל של ⁦1037⁩ מ\'/ש\' בצינור מים לדוגמה לפי ' + a(COMSOL, 'COMSOL') + '. בסגירה איטית מ-⁦2L/a⁩ הנוסחה כבר לא מתאימה.',
                 'Δp = ρ·a·Δv per ' + WL(WH_W, 'Water hammer') + '; 2L/a per ' + a(SIMSCALE, 'SimScale') + '; a 1037 m/s wave speed in an example water pipe per ' + a(COMSOL, 'COMSOL') + '. For closure slower than 2L/a the formula no longer applies.') + '</div>')
    return ''.join(h)


CSS21 = '''<style>
.p21-lead{stroke:var(--muted);stroke-width:.9}.p21-arr{stroke:var(--blue);stroke-width:2}.p21-arrh{fill:var(--blue)}.p21-dim{stroke:var(--text);stroke-width:1}.p21-dimh{fill:var(--text)}.p21-dot{fill:var(--text)}
.p21-axis{stroke:var(--muted);stroke-width:1;stroke-dasharray:14 3 2 3}.p21-ax{stroke:var(--muted);stroke-width:1}
.p21-steel{fill:#9aa7b6;stroke:var(--text);stroke-width:1;fill-rule:evenodd}.p21-bore{fill:#cfe0f2;stroke:none}.dg .p21-on{fill:#1f2328}
.p21-gasket{fill:#2f2f2f;stroke:var(--text);stroke-width:.8;fill-rule:evenodd}.p21-spiral{fill:#c9cfd6;stroke:var(--text);stroke-width:.6;fill-rule:evenodd}.p21-wind{fill:none;stroke:#555;stroke-width:.8}
.p21-rtj{fill:#c9a06a;stroke:var(--text);stroke-width:1}.p21-gap{fill:var(--card);stroke:var(--muted);stroke-width:.8}.p21-gap2{fill:var(--card);stroke:var(--red);stroke-width:1}
.p21-bolt{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p21-nut{fill:#4f5966;stroke:var(--text);stroke-width:1}.p21-nut2{fill:#6e7b8c;stroke:var(--text);stroke-width:1}
.p21-fit{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p21-weld{fill:var(--orange);stroke:var(--text);stroke-width:.8}.p21-tube{fill:#9aa7b6;stroke:var(--text);stroke-width:1}
.p21-ferf{fill:var(--orange);stroke:var(--text);stroke-width:.8}.p21-ferb{fill:var(--blue);stroke:var(--text);stroke-width:.8}.p21-bite{fill:var(--red)}
.p21-vessel{fill:var(--surface);stroke:var(--text);stroke-width:1.4}.p21-pipe{stroke:var(--text);stroke-width:2}.p21-pipeh{fill:var(--text)}.p21-pump{fill:var(--surface);stroke:var(--text);stroke-width:1.4}.p21-pumpt{fill:var(--text)}
.p21-valve{fill:var(--surface);stroke:var(--text);stroke-width:1.4}.p21-act{fill:var(--surface);stroke:var(--text);stroke-width:1.2}
.p21-bubble{fill:var(--surface);stroke:var(--text);stroke-width:1.2}.p21-bl{stroke:var(--text);stroke-width:1}.dg .p21-tag{font-size:10.5px;font-weight:700;fill:var(--text)}
.p21-sig{stroke:var(--text);stroke-width:1}.p21-sig2{stroke:var(--text);stroke-width:1}.p21-sigp{fill:none;stroke:var(--text);stroke-width:1;stroke-dasharray:5 3}
.p21-body{fill:#9aa7b6;fill-opacity:.35;stroke:var(--text);stroke-width:1.4}.p21-water{fill:var(--blue);fill-opacity:.3;stroke:none}.p21-lvl{stroke:var(--blue);stroke-width:1.2;stroke-dasharray:5 3}
.p21-float{fill:#c9cfd6;stroke:var(--text);stroke-width:1.2}.p21-lever{stroke:var(--text);stroke-width:2}.p21-seat{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p21-steam{fill:none;stroke:var(--muted);stroke-width:1.6}.p21-vent{fill:var(--orange);stroke:var(--text);stroke-width:1}
.p21-tank{fill:none;stroke:var(--text);stroke-width:1.4}.p21-pw{stroke:var(--text);stroke-width:1.4}.p21-wave{fill:var(--red);fill-opacity:.25;stroke:none}.p21-trace{fill:none;stroke:var(--orange);stroke-width:2}
</style>'''
