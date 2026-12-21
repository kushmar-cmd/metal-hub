"""Batch 25: cutting tools (machining.html geom tab). Cards go into batch 4 machining tab through MCH_EXTRA_FIGS2.
Calculation in figs.js: CALC["taylor-ex"]."""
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
def arrow(x1, y1, x2, y2, cls='p25-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p25-lead')
def inp(he, en, key, val, step='any', mn=None):
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, (' min="%s"' % mn if mn is not None else ''))
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def WL(url, name): return a(url, T('ויקיפדיה, ⁦%s⁩' % name, 'Wikipedia, %s' % name))




ISCAR_DR = 'https://www.iscar.com/Catalogs/Publication/english_1/Drilling_Handbook/Drilling_Handbook_flipview/files/basic-html/page13.html'
PAT_DR = 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4898503'
MMC_DR = 'https://www.mmc-carbide.com/permanent/courses/68/parts%2c-properties---functions.html'
REAM_W = 'https://Www.Wikipedia.org/wiki/Reamer'
UFL_R = 'https://web.mae.ufl.edu/designlab/Lab%20Resources/ReamingTips.pdf'
CTE_R = 'https://www.ctemag.com/articles/getting-reaming-right'
MCM_EM = 'https://www.mcmaster.com/end-mills/mill-diameter~14mm'
MCM_CH = 'https://www.mcmaster.com/products/end-mills/mill-diameter~9-mm'
PROD_EM = 'https://productivity.com/?p=37058'
PENN = 'https://www.penntoolco.com/blog/how-to-choose-the-right-end-mill-flutes-materials-coatings/'
SV_WIPER = 'https://www.sandvik.coromant.com/en-us/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning'
MMC_WIPER = 'https://www.mmc-carbide.com/us/technical_information/tec_turning_tools/tec_turning_insert/guide/tec_turning_wiper'
SV_BAR = 'https://www.sandvik.coromant.com/th-th/tools/tooling-systems/multi-task-machines-tooling/what-is-silent-tools/application-guide-silent-tools/turning-appl-guide'
SV_SILENT = 'https://www.sandvik.coromant.com/en-gb/tools/silent-tools/what-is-silent-tools/silent-tools-turning/how-to-use-silent-tools-turning'
BIG_HSK = 'https://www.bigdaishowa.com/node/1606'
CUTWEL = 'https://www.cutwel.co.uk/blog/differences-between-bt-sk-iso-psc-hsk.html'
CTE_TAPER = 'https://ctemag.com/?p=96096'
MSC_HSK = 'https://www.mscdirect.com/knowledge-center/articles/hsk-e-and-f-popular-styles'
MH_TAY = 'https://online.flippingbook.com/view/954192180/1351'
SCR_TAY = 'https://www.scribd.com/presentation/490375238/2-Tool-Wear-Tool-Life-2'
KSU_TAY = 'https://fac.ksu.edu.sa/sites/default/files/sample_question_answer.pdf'


# ---------------------------------------------------------------- figures
def drill_fig():
    s = svg_open(440, 270, 'drl', T('מקדח לולייני: חלקים וזוויות', 'Twist drill: parts and angles'))
    y0, r = 80, 28
    tipx = 30; bx = tipx + r / math.tan(math.radians(59))
    s += rect(300, y0 - r + 3, 120, 2 * r - 6, 'p25-shank')
    s += path('M%s,%s L%s,%s L300,%s L300,%s L%s,%s Z' % (f(tipx), y0, f(bx), y0 - r, y0 - r, y0 + r, f(bx), y0 + r), 'p25-body')
    t30 = math.tan(math.radians(30))
    for k in range(-1, 9):
        x0 = bx + 10 + k * 34
        x1 = x0 + 2 * r * t30
        if x1 > 300 or x0 < bx: continue
        s += path('M%s,%s L%s,%s L%s,%s L%s,%s Z' % (f(x0), y0 + r, f(x1), y0 - r, f(x1 + 14), y0 - r, f(x0 + 14), y0 + r), 'p25-flute')
    s += line(10, y0, 430, y0, 'p25-axis')
    a = math.radians(59)
    s += path('M%s,%s A20,20 0 0,1 %s,%s' % (f(tipx + 20 * math.cos(a)), f(y0 - 20 * math.sin(a)), f(tipx + 20 * math.cos(a)), f(y0 + 20 * math.sin(a))), 'p25-ang')
    s += txt(tipx - 4, y0 - r - 8, '118°', 'dg-name', 'start')
    s += txt(140, 26, T('זווית סליל ⁦30°⁩', 'helix angle 30°'), 'dg-lab')
    s += lead(150, 30, 160, 52)
    s += txt(250, 130, T('ערוץ', 'flute'), 'dg-lab') + lead(250, 120, 236, 100)
    s += txt(360, 130, T('זנב', 'shank'), 'dg-lab')
    s += txt(36, 130, T('חוד', 'point'), 'dg-lab')
    # end view
    cx, cy, R = 120, 205, 40
    s += circ(cx, cy, R, 'p25-body')
    s += path('M%s,%s A%s,%s 0 0,1 %s,%s L%s,%s Z' % (f(cx - R), cy, R, R, f(cx), f(cy - R), f(cx), cy), 'p25-flute2')
    s += path('M%s,%s A%s,%s 0 0,1 %s,%s L%s,%s Z' % (f(cx + R), cy, R, R, f(cx), f(cy + R), f(cx), cy), 'p25-flute2')
    s += line(cx - 9, cy - 5, cx + 9, cy + 5, 'p25-chisel')
    s += line(cx + 9, cy + 5, cx + R, cy, 'p25-lip') + line(cx - 9, cy - 5, cx - R, cy, 'p25-lip')
    s += lead(cx + 4, cy + 2, 230, 180) + txt(234, 184, T('קצה אזמל (בקצה הליבה)', 'chisel edge (end of the web)'), 'dg-lab', 'start')
    s += lead(cx + 30, cy + 2, 230, 214) + txt(234, 218, T('שפה חותכת', 'cutting lip'), 'dg-lab', 'start')
    s += txt(cx, cy + R + 18, T('מבט מהחוד', 'end view'), 'dg-ax')
    return s + '</svg>'


def reamer_fig():
    s = svg_open(440, 230, 'rmr', T('מרחיב והתוספת לפני ההרחבה', 'Reamer and the reaming allowance'))
    y0 = 60
    s += rect(300, y0 - 14, 120, 28, 'p25-shank')
    s += path('M40,%d L52,%d L300,%d L300,%d L52,%d Z' % (y0, y0 - 22, y0 - 22, y0 + 22, y0 + 22), 'p25-body')
    for x in range(70, 300, 20):
        s += line(x, y0 - 22, x, y0 + 22, 'p25-flutel')
    s += txt(56, y0 - 30, T('שיפוע כניסה ⁦45°⁩: חותך', '45° bevel lead: cuts'), 'dg-lab', 'start')
    s += txt(180, y0 + 40, T('הלבנות מנחות בלבד', 'the lands only guide'), 'dg-lab')
    # hole section
    yy = 150
    s += rect(30, yy - 40, 380, 80, 'p25-work')
    s += rect(30, yy - 24, 380, 48, 'p25-hole')
    s += rect(30, yy - 24, 380, 5, 'p25-allow') + rect(30, yy + 19, 380, 5, 'p25-allow')
    s += line(30, yy - 19, 410, yy - 19, 'p25-dash') + line(30, yy + 19, 410, yy + 19, 'p25-dash')
    s += txt(220, yy + 4, T('קדח לפני ההרחבה (מקווקו)', 'drilled hole (dashed)'), 'dg-lab')
    s += lead(300, yy - 22, 330, yy - 50) + txt(334, yy - 50, T('התוספת', 'allowance'), 'dg-name', 'start')
    s += txt(220, 222, T('התוספת בשרטוט מוגדלת', 'The allowance is enlarged in the drawing'), 'dg-ax')
    return s + '</svg>'


def endmill_minis():
    def body(tip):
        return mini(100, 80, rect(38, 4, 24, 36, 'p25-shank') + tip + ''.join(line(38, y, 62, y - 8, 'p25-flutel') for y in (52, 64)))
    sq = body(path('M38,40 L62,40 L62,72 L38,72 Z', 'p25-body'))
    ball = body(path('M38,40 L62,40 L62,62 A12,12 0 0,1 38,62 Z', 'p25-body'))
    crad = body(path('M38,40 L62,40 L62,66 Q62,72 56,72 L44,72 Q38,72 38,66 Z', 'p25-body'))
    cham = body(path('M38,40 L62,40 L62,66 L56,72 L44,72 L38,66 Z', 'p25-body'))
    rough = mini(100, 80, rect(38, 4, 24, 36, 'p25-shank') + path('M38,40 L62,40 ' + ''.join('L%d,%d L%d,%d ' % (62 + (2 if i % 2 else 0), 44 + i * 4, 62 + (0 if i % 2 else 2), 46 + i * 4) for i in range(7)) + 'L62,72 L38,72 ' + ''.join('L%d,%d L%d,%d ' % (38 - (2 if i % 2 else 0), 70 - i * 4, 38 - (0 if i % 2 else 2), 68 - i * 4) for i in range(7)) + 'Z', 'p25-body'))
    return grid([(sq, T('קצה ישר', 'Square end'), T('פינה חדה: חריצים, כיסים ודפנות ישרות.', 'Sharp corner: slots, pockets and square walls.')),
                 (ball, T('קצה כדורי', 'Ball nose'), T('משטחים מעוגלים ותלת-ממדיים.', 'Rounded and 3D surfaces.')),
                 (crad, T('רדיוס פינה', 'Corner radius'), T('פינה חזקה יותר, ומשאיר רדיוס בתחתית.', 'A stronger corner that leaves a radius at the floor.')),
                 (cham, T('פאזה בפינה', 'Corner chamfer'), T('פאזה של ⁦45°⁩ מחזקת את הלהב, אבל הפינה לא חדה.', 'A 45° chamfer strengthens the edge, but the corner is not sharp.')),
                 (rough, T('כרסום גס', 'Roughing'), T('להב גלי שמפרק שבבים, להסרת חומר מהירה. לא לגמר.', 'A wavy edge that breaks chips, for fast removal. Not for finishing.'))])


def wiper_fig():
    s = svg_open(440, 200, 'wpr', T('אינסרט רגיל מול אינסרט ⁦Wiper⁩', 'Standard insert against a wiper insert'))
    f_, k = 60, 1.0
    def scallops(y0, Rr, cls):
        o = ''
        h = Rr - math.sqrt(Rr * Rr - (f_ / 2) ** 2)
        for i in range(6):
            x0 = 40 + i * f_
            o += path('M%s,%s A%s,%s 0 0,0 %s,%s' % (f(x0), f(y0 - h), f(Rr), f(Rr), f(x0 + f_), f(y0 - h)), cls)
        return o, h
    p1, h1 = scallops(70, 80, 'p25-prof')
    p2, h2 = scallops(150, 160, 'p25-prof2')
    s += p1 + p2
    s += txt(220, 26, T('אינסרט רגיל: רדיוס חוד אחד', 'Standard insert: one nose radius'), 'dg-lab')
    s += txt(220, 106, T('⁦Wiper⁩: רדיוס מורכב שמיישר את הרכסים', 'Wiper: a blended radius that flattens the ridges'), 'dg-lab')
    s += line(40, 50, 100, 50, 'p25-dim') + head(100, 50, 0, 'p25-dimh') + head(40, 50, math.pi, 'p25-dimh') + txt(70, 44, T('הזנה ⁦f⁩', 'feed f'), 'dg-ax')
    s += txt(220, 186, T('אותה הזנה. הפרופיל מוגזם לצורך ההמחשה.', 'The same feed. The profile is exaggerated.'), 'dg-ax')
    return s + '</svg>'


def bar_fig():
    s = svg_open(440, 250, 'bbr', T('מוט חריטה פנימית: יחס האורך לקוטר', 'Boring bar: length to diameter ratio'))
    s += rect(240, 30, 180, 80, 'p25-work') + rect(240, 52, 180, 36, 'p25-hole')
    s += rect(20, 40, 110, 60, 'p25-holder')
    s += rect(60, 58, 300, 24, 'p25-barbody') + poly([(360, 58), (372, 52), (380, 58), (372, 64)], 'p25-insert')
    s += line(130, 116, 360, 116, 'p25-dim') + head(360, 116, 0, 'p25-dimh') + head(130, 116, math.pi, 'p25-dimh') + txt(245, 130, T('שליחה ⁦L⁩', 'overhang L'), 'dg-name')
    s += line(60, 124, 130, 124, 'p25-dim') + txt(95, 138, T('אורך תפיסה', 'clamping length'), 'dg-ax')
    s += txt(52, 34, T('מחזיק', 'holder'), 'dg-lab')
    s += txt(330, 24, T('חלק העבודה', 'workpiece'), 'dg-lab')
    s += txt(380, 74, 'D', 'dg-name', 'start')
    bars = [(T('פלדה', 'steel'), 4), (T('קרביד', 'carbide'), 6), (T('פלדה עם ריסון', 'damped steel'), 10), (T('קרביד עם ריסון', 'damped carbide'), 14)]
    for i, (lab, v) in enumerate(bars):
        y = 160 + i * 20
        s += rect(140, y, v * 18, 13, 'p25-bar%d' % i) + txt(134, y + 11, lab, 'dg-lab', 'end') + txt(146 + v * 18, y + 11, '%d × D' % v, 'dg-name', 'start')
    return s + '</svg>'


def taper_fig():
    s = svg_open(440, 272, 'tpr', T('קונוס מחזיק: ⁦BT/SK⁩ מול ⁦HSK⁩', 'Toolholder taper: BT/SK against HSK'))
    # BT: spindle around a long steep taper, gap at face, pull stud
    s += rect(20, 40, 170, 160, 'p25-spindle')
    s += poly([(190, 70), (190, 170), (70, 140), (70, 100)], 'p25-bore')
    s += poly([(196, 72), (196, 168), (74, 138), (74, 102)], 'p25-holderb')
    s += rect(196, 64, 18, 112, 'p25-holderb') + rect(214, 92, 30, 56, 'p25-holderb')
    s += rect(44, 110, 30, 20, 'p25-stud')
    s += line(190, 64, 190, 70, 'p25-gap') + line(190, 170, 190, 176, 'p25-gap')
    s += txt(110, 28, 'BT / SK  7:24', 'dg-name')
    s += lead(58, 120, 40, 218) + txt(36, 228, T('בורג משיכה', 'pull stud'), 'dg-lab', 'start')
    s += lead(192, 66, 150, 238) + txt(152, 248, T('אין מגע בפנים', 'no face contact'), 'dg-lab', 'start')
    # HSK
    s += rect(250, 40, 170, 160, 'p25-spindle')
    s += poly([(420, 84), (420, 156), (360, 150), (360, 90)], 'p25-bore')
    s += poly([(420, 86), (420, 154), (362, 148), (362, 92)], 'p25-holderb')
    s += poly([(412, 100), (412, 140), (372, 136), (372, 104)], 'p25-hollow')
    s += path('M384,108 l14,-6 M384,132 l14,6', 'p25-finger')
    s += rect(420, 72, 14, 96, 'p25-holderb')
    s += line(420, 66, 420, 172, 'p25-contact')
    s += txt(340, 28, 'HSK  1:10', 'dg-name')
    s += lead(420, 80, 420, 218) + txt(424, 228, T('מגע בפנים ובקונוס', 'face and taper contact'), 'dg-lab', 'end')
    s += txt(220, 266, T('חתך סכמטי, לא בקנה מידה.', 'Schematic section, not to scale.'), 'dg-ax')
    return s + '</svg>'


def taylor_fig():
    s = svg_open(440, 220, 'tay', T('משוואת טיילור בצירים לוגריתמיים', 'Taylor equation on log axes'))
    x0, x1, y0, y1 = 60, 420, 20, 180
    lv0, lv1, lt0, lt1 = math.log10(100), math.log10(1000), math.log10(1), math.log10(100)
    X = lambda v: x0 + (math.log10(v) - lv0) / (lv1 - lv0) * (x1 - x0)
    Y = lambda t: y1 - (math.log10(t) - lt0) / (lt1 - lt0) * (y1 - y0)
    s += line(x0, y0, x0, y1, 'p25-ax') + line(x0, y1, x1, y1, 'p25-ax')
    for v in (100, 200, 500, 1000):
        s += line(X(v), y1, X(v), y1 + 4, 'p25-ax') + txt(X(v), y1 + 16, str(v), 'dg-ax')
    for t in (1, 10, 100):
        s += line(x0 - 4, Y(t), x0, Y(t), 'p25-ax') + txt(x0 - 6, Y(t) + 4, str(t), 'dg-ax', 'end')
    n, V1, T1 = 0.25, 300.0, 10.0
    C = V1 * T1 ** n
    pts = [(X(v), Y((C / v) ** (1 / n))) for v in [100 * 10 ** (i / 40) for i in range(41)] if 1 <= (C / v) ** (1 / n) <= 100]
    s += poly(pts, 'p25-tay', False)
    V2 = 250.0; T2 = (C / V2) ** (1 / n)
    for v, t in ((V1, T1), (V2, T2)):
        s += circ(X(v), Y(t), 4, 'p25-pt')
    s += txt(X(V1) + 8, Y(T1) - 6, '300 / 10', 'dg-lab', 'start') + txt(X(V2) + 8, Y(T2) - 6, '250 / %.1f' % T2, 'dg-lab', 'start')
    s += txt(240, 212, T('מהירות חיתוך ⁦V⁩ (מ\'/דקה)', 'cutting speed V (m/min)'), 'dg-ax')
    s += txt(66, 16, T('חיי כלי ⁦T⁩ (דקות)', 'tool life T (min)'), 'dg-ax', 'start')
    s += txt(300, 50, 'V·Tⁿ = C', 'dg-name')
    return s + '</svg>', T2


# ---------------------------------------------------------------- cards
def mch_extra_figs2():
    h = [CSS25]
    h.append(card(T('מקדח לולייני', 'Twist drill'), drill_fig() +
        p('למקדח לולייני יש זנב, גוף עם ערוצים וחוד. שתי השפות החותכות מחוברות במרכז בקצה האזמל, שהוא קצה הליבה. הליבה לא חותכת היטב אלא דוחפת, ולכן מקצרים אותה בהשחזה. זווית החוד הנפוצה לפלדה ולברזל יציקה היא ⁦116°⁩ עד ⁦118°⁩, ולפלדות קשות ⁦130°⁩ עד ⁦140°⁩. זווית הסליל קובעת את זווית החיתוך בהיקף.',
          'A twist drill has a shank, a fluted body and a point. The two cutting lips meet at the chisel edge, which is the end of the web. The web pushes rather than cuts, so it is thinned by grinding. The common point angle for steel and cast iron is 116° to 118°, and 130° to 140° for hard steels. The helix angle sets the rake angle at the periphery.') +
        src('זוויות החוד והליבה לפי ' + a(ISCAR_DR, 'ISCAR Drilling Handbook, ISO 5419') + '; שמות החלקים לפי ' + a(PAT_DR, T('פטנט ⁦US 4,898,503⁩', 'US patent 4,898,503')) + '; זווית סליל וקיצור הליבה לפי ' + a(MMC_DR, 'Mitsubishi Materials') + '. זווית הסליל בשרטוט היא דוגמה.',
            'point angles and the web per ' + a(ISCAR_DR, 'ISCAR Drilling Handbook, ISO 5419') + '; part names per ' + a(PAT_DR, 'US patent 4,898,503') + '; helix angle and web thinning per ' + a(MMC_DR, 'Mitsubishi Materials') + '. The helix angle in the drawing is an example.')))
    h.append(card(T('מרחיב', 'Reamer'), reamer_fig() +
        p('מרחיב מגדיל קדח קיים למידה מדויקת ולגימור טוב. קודחים מעט מתחת למידה, ומשאירים <b>תוספת</b>: פחות מ-⁦0.2⁩ מ"מ בחומרים רכים ופחות מ-⁦0.13⁩ מ"מ בקשים, והקדח לא אמור לגדול ביותר מ-⁦5%⁩. במרחיב מכונה החיתוך נעשה בשיפוע הכניסה, והלבנות רק מנחות. המרחיב עוקב אחרי הקדח, ולכן הוא לא מתקן מיקום.',
          'A reamer enlarges an existing hole to an exact size and a good finish. The hole is drilled slightly under size, leaving an <b>allowance</b>: less than 0.2 mm in soft materials and less than 0.13 mm in hard ones, and the hole should not grow by more than 5%. In a machine reamer the cutting is done by the bevel lead and the lands only guide. The reamer follows the hole, so it does not correct position.') +
        src('התוספת וה-⁦5%⁩ לפי ' + WL(REAM_W, 'Reamer') + '; שיפוע הכניסה והלבנות לפי ' + a(UFL_R, 'University of Florida, Reaming Tips') + '; המרחיב עוקב אחרי הקדח לפי ' + a(CTE_R, 'Cutting Tool Engineering') + '.',
            'the allowance and 5% per ' + WL(REAM_W, 'Reamer') + '; the bevel lead and lands per ' + a(UFL_R, 'University of Florida, Reaming Tips') + '; the reamer follows the hole per ' + a(CTE_R, 'Cutting Tool Engineering') + '.')))
    h.append(card(T('סוגי כרסומי קצה', 'End mill types'), endmill_minis() +
        p('צורת הקצה קובעת איזו צורה הכרסום משאיר. גם מספר הלהבים חשוב: פחות להבים משאירים יותר מקום לשבבים, ומתאימים לחריצים, לכרסום גס ולאלומיניום. יותר להבים נותנים כלי חזק יותר וגימור טוב יותר, ומתאימים לפלדה ולגמר.',
          'The end shape sets the shape the cutter leaves. The flute count matters too: fewer flutes leave more room for chips and suit slotting, roughing and aluminium. More flutes give a stronger tool and a better finish, and suit steel and finishing.') +
        src('מספר הלהבים לפי ' + a(MCM_EM, 'McMaster-Carr') + ' ו-' + a(PENN, 'Penn Tool Co') + '; פאזה בפינה לפי ' + a(MCM_CH, 'McMaster-Carr') + '; כרסום גס עם להב גלי לפי ' + a(PROD_EM, 'Productivity Inc') + '.',
            'flute count per ' + a(MCM_EM, 'McMaster-Carr') + ' and ' + a(PENN, 'Penn Tool Co') + '; the corner chamfer per ' + a(MCM_CH, 'McMaster-Carr') + '; roughing with a wavy edge per ' + a(PROD_EM, 'Productivity Inc') + '.')))
    h.append(card(T('אינסרט ⁦Wiper⁩', 'Wiper insert'), wiper_fig() +
        p('באינסרט ⁦Wiper⁩ יש מאחורי רדיוס החוד הרגיל עוד גאומטריה שמחליקה את הרכסים שההזנה משאירה. הכלל של ⁦Sandvik⁩: פי שניים הזנה עם אותו גימור, או אותה הזנה עם גימור טוב פי שניים. האפקט נכון בעיקר לחריטה ישרה ולפנים. בפינות וברדיוסים, או בשיפוע של יותר מ-⁦5°⁩, הגימור כמו של אינסרט רגיל.',
          'A wiper insert has extra geometry behind the standard nose radius that smooths the ridges the feed leaves. Sandvik\'s rule: twice the feed with the same finish, or the same feed with twice as good a finish. The effect holds mainly in straight turning and facing. On corner radii, or tapers over 5°, the finish is the same as with a standard insert.') +
        src('הכלל לפי ' + a(SV_WIPER, 'Sandvik Coromant') + '; פינות ושיפוע מעל ⁦5°⁩ לפי ' + a(MMC_WIPER, 'Mitsubishi Materials') + '. גובה הרכס התיאורטי בדף טיב פני השטח, בדוגמה של חספוס מהזנה ומרדיוס.',
            'the rule per ' + a(SV_WIPER, 'Sandvik Coromant') + '; corners and tapers over 5° per ' + a(MMC_WIPER, 'Mitsubishi Materials') + '. The theoretical ridge height is on the surface page, in the roughness from feed and radius example.')))
    h.append(card(T('מוט חריטה פנימית', 'Boring bar'), bar_fig() +
        p('בחריטה פנימית המוט בולט מהמחזיק אל תוך הקדח, וככל שהשליחה ⁦L⁩ ארוכה יותר ביחס לקוטר ⁦D⁩, הוא נוטה יותר לרטוט. לפי ⁦Sandvik⁩, מוט פלדה עובד בחריטה עד ⁦4 × D⁩ ומוט קרביד עד ⁦6 × D⁩. מעבר לזה צריך מוט עם ריסון: פלדה עד ⁦10 × D⁩ וקרביד עד ⁦14 × D⁩. אורך התפיסה במחזיק צריך להיות לפחות ⁦4 × D⁩.',
          'In internal turning the bar sticks out of the holder into the bore, and the longer the overhang L is compared with the diameter D, the more it tends to vibrate. Per Sandvik, a steel bar works in turning up to 4 × D and a carbide bar up to 6 × D. Beyond that a damped bar is needed: steel up to 10 × D and carbide up to 14 × D. The clamping length in the holder should be at least 4 × D.') +
        src('היחסים לחריטה לפי ' + a(SV_BAR, 'Sandvik Coromant, Silent Tools application guide') + '; אורך תפיסה ⁦4 × D⁩ לפי ' + a(SV_SILENT, 'Sandvik Coromant') + '. בכרסום חריצים ובהברגה היחסים קטנים יותר.',
            'turning ratios per ' + a(SV_BAR, 'Sandvik Coromant, Silent Tools application guide') + '; 4 × D clamping per ' + a(SV_SILENT, 'Sandvik Coromant') + '. For grooving and threading the ratios are smaller.')))
    h.append(card(T('קונוס מחזיק כלי', 'Toolholder taper'), taper_fig() +
        p('ב-<b>⁦BT⁩</b>, ⁦SK⁩ ו-⁦CAT⁩ הקונוס תלול, ⁦7:24⁩, והמחזיק נמשך פנימה בבורג משיכה שהמוט המושך אוחז. המגע הוא רק בקונוס. ב-<b>⁦HSK⁩</b> הקונוס חלול וקצר, ⁦1:10⁩, ואצבעות התפיסה פועלות מבפנים. יש מגע גם בקונוס וגם בפני האוגן, ולכן הוא קשיח ומדויק יותר, ומתאים יותר למהירויות גבוהות, כי הקונוס החלול מתרחב יחד עם הציר.',
          'In <b>BT</b>, SK and CAT the taper is steep, 7:24, and the holder is drawn in by a pull stud that the drawbar grips. Contact is on the taper only. In <b>HSK</b> the taper is hollow and short, 1:10, and the clamping fingers act from inside. There is contact on both the taper and the flange face, so it is stiffer and more accurate, and better at high speed, because the hollow taper expands with the spindle.') +
        src('⁦HSK⁩, ⁦1:10⁩ ושני משטחי המגע לפי ' + a(BIG_HSK, 'BIG DAISHOWA') + '; בורג המשיכה בקונוס התלול לפי ' + a(CUTWEL, 'Cutwel') + '; ⁦7:24⁩ לפי ' + a(CTE_TAPER, 'Cutting Tool Engineering') + '; התרחבות הציר במהירות לפי ' + a(MSC_HSK, 'MSC') + '.',
            'HSK, 1:10 and the two contact faces per ' + a(BIG_HSK, 'BIG DAISHOWA') + '; the pull stud in the steep taper per ' + a(CUTWEL, 'Cutwel') + '; 7:24 per ' + a(CTE_TAPER, 'Cutting Tool Engineering') + '; spindle expansion at speed per ' + a(MSC_HSK, 'MSC') + '.')))
    tf, t2 = taylor_fig()
    h.append(card(T('משוואת טיילור לחיי כלי', 'Taylor tool life equation'), tf +
        p('<b>⁦V·Tⁿ = C⁩</b>: ככל שמהירות החיתוך ⁦V⁩ גבוהה יותר, חיי הכלי ⁦T⁩ קצרים יותר. בצירים לוגריתמיים זה קו ישר, והשיפוע שלו הוא ⁦n⁩. ⁦C⁩ היא המהירות שבה הכלי מחזיק דקה אחת. ⁦n⁩ גדל עם חומר הכלי: בערך ⁦0.15⁩ עד ⁦0.20⁩ לפלדה מהירה, ⁦0.3⁩ עד ⁦0.49⁩ לקרביד ו-⁦0.5⁩ עד ⁦0.7⁩ לקרמיקה.',
          '<b>V·Tⁿ = C</b>: the higher the cutting speed V, the shorter the tool life T. On log axes it is a straight line whose slope is n. C is the speed at which the tool lasts one minute. n grows with the tool material: about 0.15 to 0.20 for HSS, 0.3 to 0.49 for carbide and 0.5 to 0.7 for ceramic.') +
        src('הקו הישר, השיפוע ו-⁦C⁩ לפי ' + a(MH_TAY, "Machinery's Handbook, 31st ed.") + '; טווחי ⁦n⁩ לפי ' + a(SCR_TAY, T('Tool Wear and Tool Life (סקריבד)', 'Tool Wear and Tool Life (Scribd)')) + '; הנקודה ⁦300⁩ מ\'/דקה ו-⁦10⁩ דקות עם ⁦n = 0.25⁩ לפי ' + a(KSU_TAY, 'King Saud University') + '. מקורות אחרים נותנים טווחים מעט שונים.',
            'the straight line, the slope and C per ' + a(MH_TAY, "Machinery's Handbook, 31st ed.") + '; n ranges per ' + a(SCR_TAY, 'Tool Wear and Tool Life (Scribd)') + '; the 300 m/min and 10 min point with n = 0.25 per ' + a(KSU_TAY, 'King Saud University') + '. Other sources give slightly different ranges.')))
    h.append('<div class="machine-card" data-fig="taylor-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: חיי כלי לפי טיילור', 'Worked example: tool life by Taylor') + '</div>' +
             p('מנקודה ידועה אחת ומ-⁦n⁩ מחשבים את ⁦C⁩, ואז את חיי הכלי במהירות אחרת. ברירת המחדל היא הדוגמה של אוניברסיטת המלך סעוד.', 'From one known point and n, compute C and then the tool life at another speed. The default is the King Saud University example.') +
             '<div class="ex-in">' + inp('מהירות ידועה ⁦V1⁩ (מ\'/דקה)', 'Known speed V1 (m/min)', 'v1', '300', 'any', '1') + inp('חיי כלי ידועים ⁦T1⁩ (דקות)', 'Known life T1 (min)', 't1', '10', 'any', '0.1') +
             inp('מעריך ⁦n⁩', 'Exponent n', 'n', '0.25', '0.01', '0.05') + inp('מהירות חדשה ⁦V2⁩ (מ\'/דקה)', 'New speed V2 (m/min)', 'v2', '250', 'any', '1') + '</div><div data-ex="out" aria-live="polite"></div>' +
             src('⁦V·Tⁿ = C⁩ לפי ' + a(MH_TAY, "Machinery's Handbook") + '; הדוגמה לפי ' + a(KSU_TAY, 'King Saud University') + '. ⁦n⁩ ו-⁦C⁩ תלויים גם בהזנה ובעומק החיתוך, ולכן משתמשים בהם רק בתחום שבו נמדדו.',
                 'V·Tⁿ = C per ' + a(MH_TAY, "Machinery's Handbook") + '; the example per ' + a(KSU_TAY, 'King Saud University') + '. n and C also depend on feed and depth of cut, so use them only in the range where they were measured.') + '</div>')
    return ''.join(h)


CSS25 = '''<style>
.p25-shank{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p25-body{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2}.p25-flute{fill:#4f5966;stroke:none}.p25-flute2{fill:var(--card);stroke:var(--text);stroke-width:1}
.p25-axis{stroke:var(--muted);stroke-width:1;stroke-dasharray:14 3 2 3}.p25-ang{fill:none;stroke:var(--orange);stroke-width:1.6}.p25-lead{stroke:var(--muted);stroke-width:.9}
.p25-chisel{stroke:var(--red);stroke-width:3}.p25-lip{stroke:var(--orange);stroke-width:2.4}.p25-flutel{stroke:#4f5966;stroke-width:1.4}
.p25-work{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p25-hole{fill:var(--card);stroke:var(--text);stroke-width:1}.p25-allow{fill:var(--orange);fill-opacity:.7}.p25-dash{stroke:var(--text);stroke-width:1;stroke-dasharray:5 3}
.p25-prof{fill:none;stroke:var(--orange);stroke-width:2}.p25-prof2{fill:none;stroke:var(--blue);stroke-width:2}.p25-dim{stroke:var(--text);stroke-width:1}.p25-dimh{fill:var(--text)}
.p25-holder{fill:#4f5966;stroke:var(--text);stroke-width:1}.p25-barbody{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p25-insert{fill:var(--orange);stroke:var(--text);stroke-width:.8}
.p25-bar0{fill:#9aa7b6}.p25-bar1{fill:#6e7b8c}.p25-bar2{fill:var(--blue)}.p25-bar3{fill:var(--orange)}
.p25-spindle{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p25-bore{fill:var(--card);stroke:var(--text);stroke-width:1}.p25-holderb{fill:#c9cfd6;stroke:var(--text);stroke-width:1}.p25-stud{fill:var(--orange);stroke:var(--text);stroke-width:1}
.p25-gap{stroke:var(--red);stroke-width:2.4}.p25-hollow{fill:var(--card);stroke:var(--text);stroke-width:.8}.p25-finger{fill:none;stroke:var(--orange);stroke-width:3}.p25-contact{stroke:#2e9e5b;stroke-width:3}
.p25-ax{stroke:var(--muted);stroke-width:1}.p25-tay{fill:none;stroke:var(--orange);stroke-width:2.4}.p25-pt{fill:var(--blue);stroke:var(--text);stroke-width:1}
</style>'''
