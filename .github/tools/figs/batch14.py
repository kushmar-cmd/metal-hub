"""Batch 14: machining and CNC (machining.html).
Machining cards go into batch 4's "geom" tab through MCH_EXTRA_FIGS / MCH_EXTRA_EX; CNC cards go at the end of the hand-written CNC tab (#mch-cnc).
Calculations in figs.js: CALC['mrr-ex'], 'defl-ex', 'runout-ex', 'g83-ex'."""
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
def arrow(x1, y1, x2, y2, cls='m-arrow', L=8):
    ang = math.atan2(y2 - y1, x2 - x1)
    p1 = (x2 - L * math.cos(ang - 0.4), y2 - L * math.sin(ang - 0.4)); p2 = (x2 - L * math.cos(ang + 0.4), y2 - L * math.sin(ang + 0.4))
    head = 'm-arrowhead' if cls == 'm-arrow' else cls + 'h'
    return '<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/><path class="%s" d="M%s,%s L%s,%s L%s,%s Z"/>' % (cls, f(x1), f(y1), f(x2), f(y2), head, f(x2), f(y2), f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1]))
def head(x, y, ang, cls, L=8):
    p1 = (x - L * math.cos(ang - 0.4), y - L * math.sin(ang - 0.4)); p2 = (x - L * math.cos(ang + 0.4), y - L * math.sin(ang + 0.4))
    return '<path class="%s" d="M%s,%s L%s,%s L%s,%s Z"/>' % (cls, f(x), f(y), f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1]))
def dim(x1, y1, x2, y2, L=6):
    ang = math.atan2(y2 - y1, x2 - x1)
    return line(x1, y1, x2, y2, 'p14-dim') + head(x2, y2, ang, 'p14-dimh', L) + head(x1, y1, ang + math.pi, 'p14-dimh', L)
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
def W(t, en=None):
    return a('https://en.wikipedia.org/wiki/' + t, ('ויקיפדיה, ⁦%s⁩' if B.LANG == 'he' else 'Wikipedia, %s') % (en or t.replace('_', ' ')))
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p14-lead')
def pts_d(pts): return 'M' + ' L'.join('%s,%s' % (f(x), f(y)) for x, y in pts)


SANDVIK_T = 'https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions'
SANDVIK_M = 'https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf'
MMC_DEFL = 'https://www.mmc-carbide.com/permanent/courses/70/cutting-edge-classification.html'
MMC_LEN = 'https://www.mmc-carbide.com/permanent/courses/70/length-of-cut.html'
RAMP = 'https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-holes-cavities-pockets/ramping'
RAMP2 = 'https://www.sandvik.coromant.com/th-th/knowledge/milling/milling-holes-cavities-pockets/ramping'
FACE = 'https://www.sandvik.coromant.com/en-us/knowledge/milling/face-milling'
ENGAGE = 'https://www.sandvik.coromant.com/en-us/knowledge/milling/cutter-path-and-chip-formation'
SECO_TRO = 'https://www.secotools.com/article/125986'
CTE_TRO = 'https://ctemag.com/?p=98322'
HAAS_G83 = 'https://www.haascnc.com/service/codes-settings.type=gcode.machine=lathe.value=G83.html'
HAAS_G83M = 'https://haascnc.com/cs/service/codes-settings.type=gcode.machine=mill.value=G83.html'
HAAS_G96 = 'https://www.haascnc.com/service/codes-settings.type=gcode.machine=lathe.value=G96.html'
HAAS_G50 = 'https://www.haascnc.com/service/codes-settings.type=gcode.machine=lathe.value=G50.html'
HAAS_G53 = 'https://www.haascnc.com/service/codes-settings.type=gcode.machine=mill.value=G53.html'
HAAS_G28 = 'https://www.haascnc.com/service/codes-settings.type=gcode.machine=mill.value=G28.html'
HAAS_MG = 'https://haascnc.com/service/online-operator-s-manuals/mill-operator-s-manual/mill---g-codes.html'
MMS_REF = 'https://mmsonline.com/articles/programming-to-the-machine39s-reference-position'
LCNC = 'https://linuxcnc.org/docs/html/gcode/g-code.html'
LCNC_COORD = 'https://linuxcnc.org/docs/2.4/html/gcode_coordinates.html'
MHB = 'https://online.flippingbook.com/view/954192180/1519'


# ================================================================ MACHINING
def mrr_fig():
    o = [svg_open(440, 230, 'mrr', T('קצב הסרת חומר בחריטה ובכרסום', 'Material removal rate in turning and milling'))]
    # turning
    o.append(rect(12, 44, 16, 112, 'm-tool3'))
    o.append(rect(28, 50, 92, 100, 'm-work'))
    o.append(rect(120, 70, 80, 60, 'm-work'))
    o.append(rect(120, 50, 80, 20, 'p14-rem') + rect(120, 130, 80, 20, 'p14-rem'))
    o.append(line(18, 100, 214, 100, 'm-ref'))
    o.append(poly([(120, 70), (150, 40), (160, 56)], 'm-tool', True) + rect(150, 18, 50, 24, 'm-tool3'))
    o.append(dim(210, 50, 210, 70) + text(216, 64, 'ap'))
    o.append(arrow(152, 166, 108, 166) + text(130, 182, 'fn', 'dg-lab', 'middle'))
    o.append(path('M46,42 Q64,30 82,42', 'p14-rot') + head(82, 42, math.atan2(12, 18), 'p14-roth') + text(64, 26, 'n, vc', 'dg-lab', 'middle'))
    o.append(text(160, 126, T('מוסר', 'removed'), 'dg-ax', 'middle'))
    o.append(text(110, 204, 'Q = vc · ap · fn', 'p14-form', 'middle') + text(110, 222, T('חריטה', 'Turning'), 'dg-name', 'middle'))
    # milling
    o.append(poly([(250, 90), (360, 90), (360, 116), (430, 116), (430, 170), (250, 170)], 'm-work', True))
    o.append(rect(360, 90, 70, 26, 'p14-rem'))
    o.append(rect(354, 28, 82, 88, 'p14-ghost') + rect(380, 8, 30, 20, 'p14-ghost'))
    o.append(text(395, 70, T('הכרסום', 'cutter'), 'dg-ax', 'middle'))
    o.append(dim(348, 90, 348, 116) + text(342, 108, 'ap', 'dg-lab', 'end'))
    o.append(dim(360, 128, 430, 128) + text(395, 144, 'ae', 'dg-lab', 'middle'))
    o.append(circ(290, 130, 8, 'p14-into') + circ(290, 130, 2.4, 'p14-intod') + text(304, 134, 'vf'))
    o.append(text(340, 204, 'Q = ap · ae · vf / 1000', 'p14-form', 'middle') + text(340, 222, T('כרסום', 'Milling'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def defl_fig():
    o = [svg_open(440, 262, 'defl', T('כפיפת כלי וזריקה', 'Tool deflection and runout'))]
    # deflection (left)
    o.append(rect(50, 6, 70, 22, 'm-tool3') + poly([(56, 28), (114, 28), (104, 60), (66, 60)], 'm-tool2', True))
    L, dlt, x0, y0 = 130.0, 20.0, 85.0, 60.0
    def u(s): return -dlt * (s / L) ** 2 * (3 - s / L) / 2
    left = [(x0 - 9 + u(s), y0 + s) for s in [L * i / 20 for i in range(21)]]
    right = [(x0 + 9 + u(s), y0 + s) for s in [L * i / 20 for i in range(21)]]
    o.append(rect(100, 140, 100, 70, 'm-work'))
    o.append(rect(76, 60, 18, 130, 'p14-ghost'))
    o.append(poly(left + right[::-1], 'm-tool', True))
    o.append(arrow(140, 178, 76 + 2, 178, 'p14-force') + text(146, 174, 'F'))
    o.append(dim(x0 - dlt, 202, x0, 202) + text(x0 - dlt / 2, 218, 'δ', 'dg-lab', 'middle'))
    o.append(dim(34, 60, 34, 190) + text(28, 128, 'L', 'dg-lab', 'end'))
    o.append(text(98, 84, 'D'))
    o.append(text(150, 132, T('החלק', 'part'), 'dg-ax', 'middle'))
    o.append(text(110, 236, 'δ = F·L³ / (3·E·I)', 'p14-form', 'middle') + text(110, 254, T('כפיפה (מוגדלת להמחשה)', 'Deflection (exaggerated)'), 'dg-name', 'middle'))
    # runout (right)
    ox, oy, e = 335.0, 118.0, 10.0
    cx = ox + e
    o.append(circ(ox, oy, 61, 'p14-path1') + circ(ox, oy, 41, 'p14-path2'))
    o.append(circ(cx, oy, 40, 'm-tool2'))
    o.append(poly([(cx + 38, oy - 9), (cx + 51, oy), (cx + 38, oy + 9)], 'm-tool', True))
    o.append(poly([(cx - 38, oy - 9), (cx - 51, oy), (cx - 38, oy + 9)], 'm-tool', True))
    o.append(line(ox - 6, oy, ox + 6, oy, 'p14-axis') + line(ox, oy - 6, ox, oy + 6, 'p14-axis') + circ(cx, oy, 2.6, 'p14-dot'))
    o.append(text(ox + e / 2, oy - 8, 'e', 'dg-lab dark', 'middle'))
    o.append(lead(ox, oy + 6, 300, 196) + text(300, 208, T('ציר הספינדל', 'spindle axis'), 'dg-ax', 'middle'))
    o.append(text(418, 142, 'fz + TIR', 'dg-lab', 'middle') + text(252, 142, 'fz − TIR', 'dg-lab', 'middle'))
    o.append(text(335, 236, T('הפרש רדיוס השיניים = ⁦TIR⁩', 'TIR = difference in tip radius'), 'dg-note', 'middle'))
    o.append(text(335, 254, T('זריקה, מבט מלמעלה', 'Runout, top view'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def strat_minis():
    # trochoidal
    t = [i * 0.15 for i in range(int(8 * math.pi / 0.15) + 1)]
    tp = [(18 + 3.4 * x + 20 * math.sin(x), 50 - 20 * math.cos(x)) for x in t]
    tro = (rect(6, 6, 128, 16, 'm-work') + rect(6, 78, 128, 16, 'm-work') + poly(tp, 'p14-path') +
           circ(tp[-1][0], tp[-1][1], 8, 'm-tool2'))
    # linear ramp
    lin = (poly([(6, 40), (30, 40), (100, 66), (134, 66), (134, 94), (6, 94)], 'm-work', True) + rect(100, 8, 18, 58, 'm-tool') +
           line(30, 40, 100, 66, 'p14-path') + path('M52,40 A22,22 0 0 1 50.6,47.7', 'm-ang') + text(58, 52, 'α'))
    # helical ramp
    hp = [(70 + 40 * math.sin(x), 20 + 2.6 * x + 5 * math.cos(x)) for x in [i * 0.12 for i in range(int(6 * math.pi / 0.12) + 1)]]
    hel = (rect(6, 18, 128, 76, 'm-work') + rect(26, 18, 88, 56, 'p14-hole') + poly(hp, 'p14-path') +
           dim(124, 22.6, 124, 22.6 + 2.6 * 2 * math.pi, 4) + text(118, 42, 'p', 'dg-lab', 'end'))
    # face milling
    ins = ''.join(circ(86 + 30 * math.cos(k * math.pi / 4), 50 + 30 * math.sin(k * math.pi / 4), 2.4, 'p14-ins') for k in range(8))
    face = (rect(10, 28, 120, 44, 'm-work') + rect(10, 28, 76, 44, 'p14-done') + circ(86, 50, 34, 'p14-cutter') + ins +
            arrow(40, 92, 100, 92))
    return grid([(mini(140, 100, tro), T('כרסום טרוכואידי', 'Trochoidal milling'),
                  T('מסלול סלילי עם ⁦ae⁩ קטן ועומק צירי גדול. הכלי צר מהחריץ, הכוח נמוך ואחיד, ואפשר להזין מהר.', 'A looping path with small ae and large axial depth. The tool is narrower than the slot, the force stays low and even, and the feed can be high.')),
                 (mini(140, 100, lin), T('רמפה ישרה', 'Linear ramping'),
                  T('הזנה בו-זמנית בציר ⁦Z⁩ ובציר אחד במישור, בזווית ⁦α⁩. החיתוך הוא סלוט מלא, ולכן מורידים הזנה.', 'Feeding in Z and one plane axis together at angle α. It cuts a full slot, so the feed is reduced.')),
                 (mini(140, 100, hel), T('רמפה סלילית', 'Helical (circular) ramping'),
                  T('תנועה מעגלית ב-⁦X-Y⁩ עם ירידה ב-⁦Z⁩ בצעד קבוע. חלקה יותר מרמפה ישרה ומפנה שבבים טוב יותר.', 'A circle in X-Y while Z feeds down at a set pitch. Smoother than a linear ramp, with better chip evacuation.')),
                 (mini(140, 100, face), T('כרסום פנים', 'Face milling'),
                  T('כרסום רחב עם הרבה אינסרטים שמיישר משטח. עדיף מעבר שבו הכרסום נשאר במגע לאורכו, ולא כמה מעברים מקבילים.', 'A wide multi-insert cutter that flattens a surface. A path that keeps the cutter in contact is preferred over several parallel passes.'))])


def hole_minis():
    good = (poly([(6, 40), (50, 40), (70, 48), (90, 40), (134, 40), (134, 96), (6, 96)], 'm-work', True) +
            rect(58, 6, 24, 33, 'm-tool') + poly([(58, 39), (70, 46.2), (82, 39)], 'm-tool', True) + circ(70, 47, 2.6, 'p14-okdot'))
    bad = (poly([(6, 40), (62, 40), (70, 54), (78, 40), (134, 40), (134, 96), (6, 96)], 'm-work', True) +
           rect(58, 6, 24, 31.6, 'm-tool') + poly([(58, 37.6), (70, 44.8), (82, 37.6)], 'm-tool', True) +
           circ(62, 40, 2.6, 'p14-baddot') + circ(78, 40, 2.6, 'p14-baddot'))
    cool = (rect(6, 30, 44, 76, 'm-work') + rect(90, 30, 44, 76, 'm-work') + rect(54, 4, 32, 84, 'm-tool') +
            poly([(54, 88), (70, 98), (86, 88)], 'm-tool', True) + line(63, 4, 63, 86, 'p14-cool') + line(77, 4, 77, 86, 'p14-cool') +
            head(63, 92, math.pi / 2, 'p14-coolh', 6) + head(77, 92, math.pi / 2, 'p14-coolh', 6) +
            arrow(52, 96, 52, 40, 'p14-chipa', 6) + arrow(88, 96, 88, 40, 'p14-chipa', 6))
    return grid([(mini(140, 100, good), T('קידוח מרכוז נכון', 'Correct spot drill'),
                  T('זווית המרכוז שווה לזווית המקדח או גדולה ממנה. חוד המקדח נוגע ראשון במרכז, והמקדח לא "הולך".', 'The spot angle equals or exceeds the drill point angle. The drill tip touches the centre first and the drill does not walk.')),
                 (mini(140, 100, bad), T('מקדח מרכז ⁦60°⁩ כמרכוז', 'A 60° centre drill as a spot'),
                  T('הזווית צרה מחוד המקדח (⁦118°⁩ או ⁦135°⁩), ולכן פינות השפתיים פוגעות ראשונות. זה גורם לשבבים בשפה ולשבירה.', 'The angle is narrower than the drill point (118° or 135°), so the lip corners hit first. That chips the lips and breaks drills.')),
                 (mini(140, 100, cool), T('קירור דרך הכלי', 'Through-tool coolant'),
                  T('הנוזל עובר בתעלות בתוך הכלי ויוצא בקצה, ודוחף את השבבים החוצה בחריצים. ככל שהחור עמוק יותר, קשה יותר להביא נוזל לקצה מבחוץ.', 'Coolant runs through channels in the tool and exits at the tip, flushing chips up the flutes. The deeper the hole, the harder it is to reach the tip from outside.'))])


def chipbreaker_fig():
    o = [svg_open(440, 210, 'cbk', T('שובר שבבים וצורות שבב', 'Chip breaker and chip shapes'))]
    o.append(rect(10, 100, 170, 80, 'm-work') + rect(10, 88, 120, 12, 'm-work'))
    o.append(path('M130,100 L131,94 Q148,86 135,72 L137,50 L210,50 L210,112 L134,108 Z', 'm-tool'))
    o.append(path('M128,90 Q138,78 128,66 Q114,50 98,60 Q90,70 104,76', 'p14-chipc'))
    o.append(lead(140, 84, 200, 128) + text(204, 132, T('חריץ', 'groove')))
    o.append(lead(136, 64, 200, 150) + text(204, 154, T('קיר', 'wall')))
    o.append(lead(131, 97, 200, 172) + text(204, 176, T('משטח צר', 'land')))
    o.append(lead(96, 64, 70, 40) + text(70, 34, T('השבב מסתלסל', 'chip curls'), 'dg-lab', 'middle'))
    o.append(arrow(90, 196, 40, 196) + text(98, 200, 'vc'))
    # chip shapes
    sp = [(260 + 2.4 * k + 10 * math.sin(k * 0.7), 46 + 9 * math.cos(k * 0.7)) for k in range(70)]
    o.append(poly(sp, 'p14-chipl'))
    for k in range(5):
        x = 268 + k * 30
        o.append(path('M%s,104 A9,9 0 1 1 %s,114' % (f(x), f(x + 2)), 'p14-chipl'))
    for k in range(16):
        x = 264 + (k % 8) * 20; y = 156 + (k // 8) * 12
        o.append(path('M%s,%s q4,-5 8,0' % (f(x), f(y)), 'p14-chipl'))
    o.append(text(345, 76, T('ארוך ומסתלסל: הזנה או עומק קטנים מדי', 'long snarls: feed or depth too low'), 'dg-ax', 'middle'))
    o.append(text(345, 134, T('צורת ⁦C⁩ קצרה: טוב', 'short C shapes: good'), 'dg-ax', 'middle'))
    o.append(text(345, 192, T('קצר מאוד ודחוס: הזנה גבוהה מדי', 'very short, packed: feed too high'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def css_fig():
    o = [svg_open(440, 236, 'css', T('מהירות פני שטח קבועה ⁦G96⁩ ומגבלת סל"ד ⁦G50⁩', 'Constant surface speed G96 and spindle limit G50'))]
    x0, x1, yb, yt = 56.0, 300.0, 190.0, 30.0
    X = lambda D: x0 + (100 - D) / 100 * (x1 - x0)
    Y = lambda n: yb - n / 3500 * (yb - yt)
    vc, nmax = 200.0, 3000.0
    Dc = 1000 * vc / (math.pi * nmax)
    for n in (1000, 2000, 3000):
        o.append(line(x0, Y(n), x1, Y(n), 'dg-grid') + text(x0 - 4, Y(n) + 4, str(n), 'dg-ax', 'end'))
    for D in (100, 75, 50, 25, 0):
        o.append(text(X(D), yb + 14, str(D), 'dg-ax', 'middle'))
    o.append(line(x0, yb, x1, yb, 'p14-axl') + line(x0, yb, x0, yt, 'p14-axl'))
    free = [(X(D), Y(1000 * vc / (math.pi * D))) for D in [100 - i * 0.5 for i in range(int((100 - 18.2) / 0.5) + 1)]]
    o.append(poly([q for q in free if q[0] >= X(Dc)], 'p14-dash2'))
    cur = [(X(D), Y(1000 * vc / (math.pi * D))) for D in [100 - i * 0.5 for i in range(int((100 - Dc) / 0.5) + 1)]] + [(X(Dc), Y(nmax)), (X(0), Y(nmax))]
    o.append(poly(cur, 'm-curve'))
    o.append(line(x0, Y(nmax), x1, Y(nmax), 'm-lim') + text(x0 + 6, Y(nmax) - 6, 'G50 S3000'))
    o.append(text(X(70), Y(1200), 'n = 1000·Vc / (π·D)', 'p14-form', 'middle'))
    o.append(text((x0 + x1) / 2, yb + 30, T('קוטר החיתוך ⁦D⁩ (מ"מ)', 'cutting diameter D (mm)'), 'dg-ax', 'middle'))
    o.append(text(16, 26, T('סל"ד', 'rpm'), 'dg-ax'))
    # facing sketch
    o.append(rect(330, 40, 16, 140, 'm-tool3') + rect(346, 60, 60, 100, 'm-work') + line(340, 110, 430, 110, 'm-ref'))
    o.append(poly([(406, 64), (420, 52), (428, 62)], 'm-tool', True) + arrow(418, 74, 418, 104))
    o.append(text(380, 194, 'Vc = 200 m/min', 'dg-ax', 'middle') + text(380, 210, T('ערכים להמחשה', 'demo values'), 'dg-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def allowance_fig():
    o = [svg_open(440, 196, 'allow', T('עודף לגמר', 'Finishing allowance'))]
    cy = 160
    stock = [(30, 40), (410, 40)]
    rough = [(30, 60), (170, 60), (170, 90), (310, 90), (310, 110), (410, 110)]
    final = [(30, 70), (160, 70), (160, 100), (300, 100), (300, 120), (410, 120)]
    o.append(poly(stock + rough[::-1], 'p14-rough', True))
    o.append(poly(rough + final[::-1], 'p14-allow', True))
    o.append(poly(final + [(410, cy), (30, cy)], 'm-work', True))
    o.append(line(20, cy, 420, cy, 'm-ref'))
    o.append(lead(80, 48, 80, 20) + text(84, 18, T('מוסר בחספוס', 'removed by roughing')))
    o.append(lead(240, 95, 250, 22) + text(254, 22, T('עודף לגמר ⁦U, W⁩', 'finishing allowance U, W')))
    o.append(lead(120, 120, 120, 182) + text(124, 186, T('מידה סופית אחרי מעבר הגמר', 'final size after the finishing pass')))
    o.append(dim(176, 90, 176, 100, 4) + text(180, 116, 'U/2', 'dg-ax'))
    o.append(dim(300, 128, 310, 128, 4) + text(305, 144, 'W', 'dg-ax', 'middle'))
    o.append(text(400, 152, T('ציר', 'axis'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


def finish_minis():
    sf = (rect(10, 52, 120, 30, 'm-work', 4) + line(4, 67, 136, 67, 'm-ref') + rect(50, 26, 40, 26, 'p14-stone') +
          arrow(70, 14, 92, 14, 'p14-osc', 6) + arrow(70, 14, 48, 14, 'p14-osc', 6) +
          path('M18,90 Q30,96 42,90', 'p14-rot') + head(42, 90, math.atan2(-6, 12), 'p14-roth', 6))
    pk = [(8 + i * 4, 50 if i % 2 == 0 else 62) for i in range(15)]
    fl_ = [(74 + i * 4, 54 if i % 2 == 0 else 57) for i in range(15)]
    rb = (poly(pk + [(64, 80), (8, 80)], 'm-work', True) + poly(fl_ + [(130, 80), (74, 80)], 'm-work', True) +
          line(70, 30, 70, 84, 'dg-dash') + circ(103, 39, 14, 'm-tool2') + circ(103, 39, 2.4, 'p14-dot') +
          text(36, 96, T('לפני', 'before'), 'dg-ax', 'middle') + text(102, 96, T('אחרי', 'after'), 'dg-ax', 'middle'))
    afm = (rect(40, 4, 60, 22, 'm-tool3') + rect(26, 28, 88, 44, 'm-work') + rect(62, 28, 16, 44, 'p14-media') +
           rect(40, 74, 60, 22, 'm-tool3') + rect(54, 26, 32, 4, 'p14-media') + rect(54, 70, 32, 4, 'p14-media') +
           arrow(70, 34, 70, 64, 'p14-osc', 6) + arrow(18, 40, 18, 60, 'p14-osc', 6) + arrow(122, 60, 122, 40, 'p14-osc', 6))
    return grid([(mini(140, 100, sf), T('סופר-פיניש', 'Superfinishing'),
                  T('אבן שחיקה עדינה לוחצת בכוח קל ומתנודדת על חלק מסתובב. היא מסירה רק את השכבה הדקה שנשארה מהתהליך הקודם, בסדר גודל של מיקרומטר.', 'A fine stone presses lightly and oscillates on a turning part. It removes only the thin layer left by the previous process, about a micrometre.')),
                 (mini(140, 100, rb), T('החלקה בגלגלת', 'Roller burnishing'),
                  T('גלגלות מוקשות ומלוטשות דוחפות את פסגות החספוס אל העמקים בעיוות פלסטי קר. אין הסרת שבב.', 'Hardened, polished rollers push the roughness peaks into the valleys by cold plastic flow. No chip is removed.')),
                 (mini(140, 100, afm), T('עיבוד בזרימה שוחקת (⁦AFM⁩)', 'Abrasive flow machining (AFM)'),
                  T('שני צילינדרים דוחפים הלוך ושוב מסה צמיגה עם גרגרי שחיקה דרך מעברים פנימיים. מסיר גרדים, מעגל שפות ומלטש.', 'Two cylinders push a putty-like abrasive mass back and forth through internal passages. It deburrs, rounds edges and polishes.'))])


def straighten_fig():
    o = [svg_open(440, 214, 'strt', T('יישור ציר בלחיצה', 'Straightening a shaft in a press'))]
    def q(t): return ((1 - t) ** 2 * 30 + 2 * (1 - t) * t * 160 + t * t * 290, (1 - t) ** 2 * 120 + 2 * (1 - t) * t * 92 + t * t * 120)
    c = [q(i / 30) for i in range(31)]
    o.append(line(20, 106, 300, 106, 'dg-dash'))
    o.append(poly([(x, y - 9) for x, y in c] + [(x, y + 9) for x, y in c[::-1]], 'p14-shaft', True))
    for vx in (60, 260):
        yv = q((vx - 30) / 260)[1] + 9
        o.append(poly([(vx - 22, yv + 4), (vx - 8, yv + 4), (vx, yv - 2), (vx + 8, yv + 4), (vx + 22, yv + 4), (vx + 22, yv + 34), (vx - 22, yv + 34)], 'm-tool3', True))
    o.append(rect(145, 18, 30, 50, 'm-tool3') + arrow(160, 4, 160, 16, 'p14-force', 7))
    o.append(line(160, 115, 160, 160, 'p14-stem') + circ(160, 178, 18, 'p14-gauge') + line(160, 178, 170, 168, 'p14-needle'))
    o.append(lead(176, 92, 210, 58) + text(214, 56, T('נקודה גבוהה למעלה', 'high point up')))
    o.append(text(130, 40, T('ראש הלחץ', 'ram'), 'dg-lab', 'end'))
    o.append(text(186, 192, T('שעון', 'dial')))
    o.append(text(60, 172, T('תושבות ⁦V⁩', 'V-blocks'), 'dg-lab', 'middle'))
    # P-delta inset
    gx, gy = 330, 186
    o.append(line(gx, gy, 430, gy, 'p14-axl') + line(gx, gy, gx, 40, 'p14-axl'))
    o.append(path('M%d,%d L%d,%d Q%d,%d %d,%d' % (gx, gy, gx + 40, gy - 100, gx + 60, gy - 128, gx + 90, gy - 134), 'm-curve'))
    o.append(line(gx + 90, gy - 134, gx + 90 - 134 * 40 / 100, gy, 'p14-dash2'))
    o.append(dim(gx, gy + 8, gx + 90 - 53.6, gy + 8, 4) + text(gx + 18, gy + 22, T('קבוע', 'set'), 'dg-ax', 'middle'))
    o.append(text(gx + 4, 36, T('כוח', 'force'), 'dg-ax'))
    o.append(text(430, gy - 6, T('שקיעה', 'deflection'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


def balance_fig():
    o = [svg_open(440, 206, 'bal', T('אי-איזון סטטי ואי-איזון זוגי', 'Static and couple unbalance'))]
    o.append(line(20, 104, 200, 104, 'p14-shaftl') + rect(100, 40, 20, 128, 'm-tool2'))
    o.append(circ(110, 52, 6, 'p14-mass') + arrow(110, 44, 110, 14, 'p14-force', 7))
    o.append(dim(132, 104, 132, 52, 5) + text(138, 82, 'r') + text(96, 56, 'm', 'dg-lab', 'end'))
    o.append(text(110, 186, 'U = m · r', 'p14-form', 'middle') + text(110, 202, T('אי-איזון סטטי: מישור אחד', 'Static: one plane'), 'dg-name', 'middle'))
    o.append(line(240, 104, 430, 104, 'p14-shaftl') + rect(268, 60, 132, 88, 'm-tool2'))
    o.append(line(290, 50, 290, 158, 'dg-dash') + line(378, 50, 378, 158, 'dg-dash'))
    o.append(circ(290, 68, 6, 'p14-mass') + circ(378, 140, 6, 'p14-mass'))
    o.append(arrow(290, 60, 290, 30, 'p14-force', 7) + arrow(378, 148, 378, 176, 'p14-force', 7))
    o.append(text(290, 24, T('מישור 1', 'plane 1'), 'dg-ax', 'middle') + text(378, 190, T('מישור 2', 'plane 2'), 'dg-ax', 'middle'))
    o.append(text(334, 202, T('זוגי: נראה מאוזן, מתנדנד בסיבוב', 'Couple: wobbles when spun'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def mch_extra_figs():
    h = []
    h.append(card(T('קצב הסרת חומר', 'Material removal rate'), mrr_fig() +
        p('קצב הסרת החומר ⁦Q⁩ הוא נפח השבבים בדקה. בחריטה הוא מכפלת מהירות החיתוך, עומק החיתוך וההזנה לסיבוב. בכרסום הוא שטח החתך ⁦ap × ae⁩ כפול מהירות ההזנה של השולחן. ⁦Q⁩ גבוה מקצר זמן, אבל דורש הספק ומכונה קשיחה.',
          'The removal rate Q is the chip volume per minute. In turning it is cutting speed × depth of cut × feed per revolution. In milling it is the section ap × ae times the table feed. A high Q saves time but needs power and a stiff machine.') +
        src('⁦Q = vc·ap·fn⁩ (סמ"ק לדקה) לפי ' + a(SANDVIK_T, 'Sandvik Coromant, נוסחאות חריטה') + '; ⁦Q = ap·ae·vf/1000⁩ לפי ' + a(SANDVIK_M, 'Sandvik Coromant, נוסחאות כרסום') + '.',
            'Q = vc·ap·fn (cm³/min) per ' + a(SANDVIK_T, 'Sandvik Coromant, turning formulas') + '; Q = ap·ae·vf/1000 per ' + a(SANDVIK_M, 'Sandvik Coromant, milling formulas') + '.')))
    h.append(card(T('כפיפת כלי וזריקה', 'Tool deflection and runout'), defl_fig() +
        p('<b>כפיפה:</b> כוח החיתוך הרדיאלי מכופף את הכלי כמו קורה תלויה. הכפיפה עולה בחזקה שלישית של הבליטה ⁦L⁩ ויורדת בחזקה רביעית של הקוטר, ולכן קיצור הבליטה הוא הצעד הראשון. <b>זריקה:</b> כשציר הכלי לא חופף לציר הספינדל, שן אחת על רדיוס גדול יותר. היא לוקחת שבב עבה יותר ונשחקת מהר יותר, והשנייה כמעט לא חותכת.',
          '<b>Deflection:</b> the radial cutting force bends the tool like a cantilever. Deflection rises with the cube of the overhang L and falls with the fourth power of the diameter, so shortening the overhang comes first. <b>Runout:</b> when the tool axis is off the spindle axis, one tooth sits on a larger radius. It takes a thicker chip and wears faster while the other barely cuts.') +
        src('⁦δ = W·ℓ³/(3·E·I)⁩ וקוטר שקול ⁦(0.7–0.8)·D⁩ לפי ' + a(MMC_DEFL, 'Mitsubishi Materials') + '; תלות בחזקה שלישית של הבליטה לפי ' + a(MMC_LEN, 'Mitsubishi Materials, אורך חיתוך') + '; זריקה מוסיפה לעומס השבב לפי ' + a('https://www.cnccookbook.com/?p=3035', 'CNCCookbook') + '.',
            'δ = W·ℓ³/(3·E·I) and an equivalent diameter of (0.7–0.8)·D per ' + a(MMC_DEFL, 'Mitsubishi Materials') + '; the cube of the overhang per ' + a(MMC_LEN, 'Mitsubishi Materials, length of cut') + '; runout adds to the chip load per ' + a('https://www.cnccookbook.com/?p=3035', 'CNCCookbook') + '.')))
    h.append(card(T('אסטרטגיות כרסום', 'Milling strategies'), strat_minis() +
        src('רמפה ישרה וסלילית, ועדיפות הסלילית, לפי ' + a(RAMP, 'Sandvik Coromant, Ramping') + '; הורדת הזנה ל-⁦75%⁩ ברמפה ישרה לפי ' + a(RAMP2, 'Sandvik Coromant') + '; טרוכואידי לפי ' + a(SECO_TRO, 'Seco Tools') + ' ו-' + a(CTE_TRO, 'Cutting Tool Engineering') + '; כרסום פנים לפי ' + a(FACE, 'Sandvik Coromant, Face milling') + '.',
            'linear and helical ramping, and why helical is preferred, per ' + a(RAMP, 'Sandvik Coromant, Ramping') + '; feed reduced to 75% in a linear ramp per ' + a(RAMP2, 'Sandvik Coromant') + '; trochoidal per ' + a(SECO_TRO, 'Seco Tools') + ' and ' + a(CTE_TRO, 'Cutting Tool Engineering') + '; face milling per ' + a(FACE, 'Sandvik Coromant, Face milling') + '.')))
    h.append(card(T('קידוח: מרכוז וקירור דרך הכלי', 'Drilling: spot drilling and through-tool coolant'), hole_minis() +
        p('קידוח בניקור (⁦G83⁩) מוסבר בלשונית ⁦CNC⁩ עם מסלול הכלי. מברז הברגה, מברז מעצב וגלגול הברגה משורטטים ב-<a href="/threads.html">דף ההברגות</a>.',
          'Peck drilling (G83) is explained in the CNC tab with the tool path. Cutting taps, forming taps and thread rolling are drawn on the <a href="/en/threads.html">threads page</a>.') +
        src('זווית מרכוז שווה או גדולה מזווית המקדח לפי ' + a('https://ctemag.com/node/22428', 'Cutting Tool Engineering') + ' ו-' + a('https://www.mastercam.com/community/blog/spot-drill-vs-center-drill-what-is-the-difference/', 'Mastercam') + '; מקדח מרכז ⁦60°⁩ מול ⁦118°/135°⁩ לפי ' + a('https://www.mastercam.com/?p=41304', 'Mastercam') + '; קירור פנימי לפינוי שבבים לפי ' + a('https://www.sandvik.coromant.com/en-us/knowledge/machine-tooling-solutions/machines/turning-centres', 'Sandvik Coromant') + ' ו-' + a('https://www.pmpa.org/?p=17630', 'PMPA') + '.',
            'spot angle equal to or above the drill angle per ' + a('https://ctemag.com/node/22428', 'Cutting Tool Engineering') + ' and ' + a('https://www.mastercam.com/community/blog/spot-drill-vs-center-drill-what-is-the-difference/', 'Mastercam') + '; a 60° centre drill against 118°/135° per ' + a('https://www.mastercam.com/?p=41304', 'Mastercam') + '; internal coolant for chip evacuation per ' + a('https://www.sandvik.coromant.com/en-us/knowledge/machine-tooling-solutions/machines/turning-centres', 'Sandvik Coromant') + ' and ' + a('https://www.pmpa.org/?p=17630', 'PMPA') + '.')))
    h.append(card(T('שובר שבבים', 'Chip breaker'), chipbreaker_fig() +
        p('שובר השבבים הוא חריץ או בליטה בפני החיתוך של האינסרט. השבב נכנס לחריץ, פוגע בקיר ומתעקם עד שהוא נשבר. חריץ צר יותר וקיר גבוה יותר שוברים קל יותר, אבל מעלים כוח. כל גאומטריה בנויה לטווח של הזנה ועומק: מתחת לטווח השבב ארוך, ומעליו השבב נשבר חזק מדי ומעמיס על הלהב.',
          'A chip breaker is a groove or bump on the rake face. The chip runs into the groove, hits the wall and curls until it snaps. A narrower groove and a higher wall break chips more easily but raise the force. Each geometry works over a range of feed and depth: below it the chip stays long, above it the chip breaks too hard and loads the edge.') +
        src('רכיבי שובר השבבים והשפעתם לפי ' + a('https://tungaloy.com/?p=722658', 'Tungaloy') + '; שבב ארוך מהזנה או עומק נמוכים ושבב קצר מדי מהזנה גבוהה לפי ' + a('https://www.sandvik.coromant.com/en-us/knowledge/general-turning/troubleshooting-turning', 'Sandvik Coromant, Troubleshooting') + '.',
            'chip breaker elements and their effect per ' + a('https://tungaloy.com/?p=722658', 'Tungaloy') + '; long chips from low feed or depth and overly short chips from high feed per ' + a('https://www.sandvik.coromant.com/en-us/knowledge/general-turning/troubleshooting-turning', 'Sandvik Coromant, Troubleshooting') + '.')))
    h.append(card(T('מהירות פני שטח קבועה', 'Constant surface speed'), css_fig() +
        p('ב-⁦G96⁩ הבקר שומר על מהירות חיתוך קבועה בקצה הכלי: ככל שהקוטר קטן, הסל"ד עולה. בהקצעה עד המרכז הסל"ד שואף לאינסוף, ולכן מגבילים אותו עם ⁦G50⁩. ⁦G97⁩ מבטל ועובר לסל"ד קבוע.',
          'With G96 the control keeps the cutting speed at the tool tip constant: as the diameter shrinks, the rpm rises. Facing to the centre would drive the rpm without limit, so it is capped with G50. G97 cancels it and returns to constant rpm.') +
        src('⁦G96⁩ ומגבלת ⁦G50⁩ לפי ' + a(HAAS_G96, 'Haas, G96') + ' ו-' + a(HAAS_G50, 'Haas, G50') + '; ⁦n = 1000·Vc/(π·D)⁩ לפי ' + a(MHB, "Machinery's Handbook") + '.',
            'G96 and the G50 limit per ' + a(HAAS_G96, 'Haas, G96') + ' and ' + a(HAAS_G50, 'Haas, G50') + '; n = 1000·Vc/(π·D) per ' + a(MHB, "Machinery's Handbook") + '.')))
    h.append(card(T('עודף לגמר', 'Finishing allowance'), allowance_fig() +
        p('מעבר החספוס משאיר שכבה אחידה מעל המידה הסופית, ומעבר הגמר מסיר אותה בעומק קטן ובהזנה עדינה. כך כלי הגמר חותך תמיד באותו עומק, והמידה והגימור לא תלויים בשאריות החספוס. במחזור ⁦G71⁩ העודף נכתב כ-⁦U⁩ (על הקוטר) ו-⁦W⁩ (בציר ⁦Z⁩).',
          'Roughing leaves an even layer above the final size, and the finishing pass removes it at a small depth and fine feed. The finishing tool always cuts the same depth, so size and finish do not depend on what roughing left. In G71 the allowance is U (on diameter) and W (in Z).') +
        src('⁦U⁩ ו-⁦W⁩ כעודף לגמר במחזור ⁦G71⁩ לפי ' + a('https://www.haascnc.com/service/codes-settings.type=gcode.machine=lathe.value=g71.html', 'Haas, G71') + '. המידות בשרטוט להמחשה.',
            'U and W as finishing allowance in G71 per ' + a('https://www.haascnc.com/service/codes-settings.type=gcode.machine=lathe.value=g71.html', 'Haas, G71') + '. Sizes in the drawing are for illustration.')))
    h.append(card(T('גימור עדין', 'Fine finishing'), finish_minis() +
        src('סופר-פיניש לפי ' + W('Superfinishing') + '; החלקה בגלגלת לפי ' + a('https://mmsonline.com/articles/what-is-roller-burnishing', 'Modern Machine Shop') + '; ⁦AFM⁩ לפי ' + W('Abrasive_flow_machining') + '.',
            'superfinishing per ' + W('Superfinishing') + '; roller burnishing per ' + a('https://mmsonline.com/articles/what-is-roller-burnishing', 'Modern Machine Shop') + '; AFM per ' + W('Abrasive_flow_machining') + '.')))
    h.append(card(T('יישור צירים', 'Shaft straightening'), straighten_fig() +
        p('מניחים את הציר על שתי תושבות ⁦V⁩, מסובבים עם שעון עד שהנקודה הגבוהה למעלה, ולוחצים עליה. כדי שיישאר שינוי קבוע צריך לכופף מעבר לגבול הכניעה: הציר קופץ חזרה בחלק האלסטי, ולכן לוחצים מעבר לקו הישר. חוזרים על מדידה ולחיצה עד שהזריקה בתוך הסבולת.',
          'The shaft rests on two V-blocks, is turned under a dial until the high point is on top, and is pressed there. A permanent change needs bending past yield: the shaft springs back by the elastic part, so it is pressed past straight. Measure and press again until the runout is within tolerance.') +
        src('תמיכה בשתי נקודות נמוכות ולחיצה בנקודה הגבוהה מעבר לכניעה לפי ' + a('https://patents.justia.com/patent/20150068008', 'US 2015/0068008') + '; קפיצה חזרה ועומק הכניעה לפי ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4144730', 'US 4144730') + '; כיפוף-יתר שמפצה על הקפיצה לפי ' + a('https://patents.google.com/patent/US4912957', 'US 4912957') + '.',
            'support at two low points and pressing the high point past yield per ' + a('https://patents.justia.com/patent/20150068008', 'US 2015/0068008') + '; springback and depth of yield per ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4144730', 'US 4144730') + '; overbending to offset springback per ' + a('https://patents.google.com/patent/US4912957', 'US 4912957') + '.')))
    h.append(card(T('איזון דינמי', 'Dynamic balancing'), balance_fig() +
        p('אי-איזון ⁦U⁩ הוא מסה עודפת כפול המרחק שלה מציר הסיבוב. כשהיא במישור אחד, אפשר לגלות אותה גם בלי לסובב (הצד הכבד יורד). שתי מסות שוות בצדדים מנוגדים ובמישורים שונים יוצרות זוג כוחות: החלק נראה מאוזן במנוחה, אבל מתנדנד בסיבוב. איזון דינמי מודד ומתקן בשני מישורים בזמן סיבוב, לפי דרגת האיזון שנדרשת לחלק.',
          'Unbalance U is the excess mass times its distance from the axis. In one plane it shows even without spinning (the heavy side drops). Two equal masses on opposite sides in different planes make a couple: the part looks balanced at rest but wobbles when spun. Dynamic balancing measures and corrects in two planes while spinning, to the balance grade the part needs.') +
        src('⁦U = m·r⁩ ודרגות איזון לפי ' + a('https://www.scribd.com/document/555753499/Balancing-Quality-Limits', 'Balancing Quality Limits') + ' ו-' + a('https://www.slideshare.net/slideshow/tech-paper1balqualityreqmts/41657209', 'IRD, Balance quality requirements') + '; ⁦ISO 21940-11⁩ לפי ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10005569', 'US 10005569') + '.',
            'U = m·r and balance grades per ' + a('https://www.scribd.com/document/555753499/Balancing-Quality-Limits', 'Balancing Quality Limits') + ' and ' + a('https://www.slideshare.net/slideshow/tech-paper1balqualityreqmts/41657209', 'IRD, Balance quality requirements') + '; ISO 21940-11 per ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10005569', 'US 10005569') + '.')))
    return ''.join(h)


def mch_extra_ex():
    h = []
    h.append(ex_card('mrr-ex', T('דוגמה פתורה: קצב הסרת חומר', 'Worked example: material removal rate'),
        p('מחשבים ⁦Q⁩ לחריטה או לכרסום, ואת הזמן שלוקח להסיר נפח נתון. הנתונים להדגמה בלבד.', 'Work out Q for turning or milling, and the time to remove a given volume. Demo values only.'),
        [selbox('תהליך', 'Process', 'm', [('t', T('חריטה', 'Turning')), ('m', T('כרסום', 'Milling'))], 'm'),
         inp('מהירות חיתוך ⁦vc⁩ (מ/דקה)', 'Cutting speed vc (m/min)', 'vc', 180, 5, 1),
         inp('עומק צירי ⁦ap⁩ (מ"מ)', 'Axial depth ap (mm)', 'ap', 8, 0.1, 0.01),
         inp('הזנה לסיבוב ⁦fn⁩ (מ"מ, חריטה)', 'Feed per rev fn (mm, turning)', 'fn', 0.25, 0.01, 0.001),
         inp('עומק רדיאלי ⁦ae⁩ (מ"מ, כרסום)', 'Radial depth ae (mm, milling)', 'ae', 3, 0.1, 0.01),
         inp('קוטר כרסום ⁦D⁩ (מ"מ)', 'Cutter diameter D (mm)', 'D', 12, 0.5, 0.5),
         inp('שיניים ⁦z⁩', 'Teeth z', 'z', 4, 1, 1),
         inp('הזנה לשן ⁦fz⁩ (מ"מ)', 'Feed per tooth fz (mm)', 'fz', 0.06, 0.005, 0.001),
         inp('נפח להסרה (סמ"ק)', 'Volume to remove (cm³)', 'V', 50, 1, 0.1)],
        src('הנוסחאות לפי ' + a(SANDVIK_T, 'Sandvik Coromant, חריטה') + ' ו-' + a(SANDVIK_M, 'Sandvik Coromant, כרסום') + '; דוגמה מספרית דומה ב-' + a('https://www.iscar.com/lms/?p=25405', 'ISCAR') + '. ⁦Q⁩ הוא תאורטי: לא כולל כניסות, יציאות ותנועות מהירות.',
            'formulas per ' + a(SANDVIK_T, 'Sandvik Coromant, turning') + ' and ' + a(SANDVIK_M, 'Sandvik Coromant, milling') + '; a similar worked example at ' + a('https://www.iscar.com/lms/?p=25405', 'ISCAR') + '. Q is theoretical: it leaves out entries, exits and rapid moves.')))
    h.append(ex_card('defl-ex', T('דוגמה פתורה: כפיפת כרסום אצבע', 'Worked example: end mill deflection'),
        p('הכרסום מחושב כקורה תלויה עם כוח בקצה, בקוטר שקול של ⁦70%⁩ עד ⁦80%⁩ מקוטר הכלי. התוצאה היא טווח, כי הקוטר השקול תלוי בחריצים. הכוח להדגמה בלבד.', 'The cutter is treated as a cantilever with a tip load, at an equivalent diameter of 70% to 80% of the tool diameter. The result is a range because the equivalent diameter depends on the flutes. The force is a demo value.'),
        [inp('קוטר ⁦D⁩ (מ"מ)', 'Diameter D (mm)', 'D', 10, 0.5, 0.5),
         inp('בליטה ⁦L⁩ (מ"מ)', 'Overhang L (mm)', 'L', 40, 1, 1),
         inp('כוח רדיאלי ⁦F⁩ (ניוטון)', 'Radial force F (N)', 'F', 200, 10, 1),
         selbox('חומר הכלי', 'Tool material', 'E', [('600', T('קרביד, ⁦E ≈ 600 GPa⁩', 'Carbide, E ≈ 600 GPa')), ('200', T('פלדה, ⁦E ≈ 200 GPa⁩', 'Steel, E ≈ 200 GPa'))], '600')],
        src('⁦δ = W·ℓ³/(3·E·I)⁩, ⁦I = π·D⁴/64⁩ וקוטר שקול ⁦(0.7–0.8)·D⁩ לפי ' + a(MMC_DEFL, 'Mitsubishi Materials') + '; ⁦E⁩ של קרביד טונגסטן ⁦530–700 GPa⁩ לפי ' + W('Tungsten_carbide') + '; פלדה כ-⁦200 GPa⁩ לפי ' + W('Young%27s_modulus', "Young's modulus") + '. החישוב לא כולל את גמישות המחזיק והספינדל.',
            'δ = W·ℓ³/(3·E·I), I = π·D⁴/64 and an equivalent diameter of (0.7–0.8)·D per ' + a(MMC_DEFL, 'Mitsubishi Materials') + '; E of tungsten carbide 530–700 GPa per ' + W('Tungsten_carbide') + '; steel about 200 GPa per ' + W('Young%27s_modulus', "Young's modulus") + '. Holder and spindle compliance are not included.')))
    h.append(ex_card('runout-ex', T('דוגמה פתורה: זריקה ועומס השן', 'Worked example: runout and tooth load'),
        p('בכרסום עם שתי שיניים, כשקצה שן אחת רחוק מהציר ב-⁦TIR⁩ יותר מהשנייה, כל שן מורידה את מה שהשן הקודמת השאירה. השן הארוכה חותכת ⁦fz + TIR⁩ והקצרה ⁦fz − TIR⁩. אם ⁦TIR⁩ גדול מ-⁦fz⁩, השן הקצרה לא חותכת בכלל.', 'With two teeth, when one tip sits TIR further from the axis than the other, each tooth takes what the previous tooth left. The long tooth cuts fz + TIR and the short one fz − TIR. If TIR exceeds fz, the short tooth does not cut at all.'),
        [inp('הזנה לשן ⁦fz⁩ (מ"מ)', 'Feed per tooth fz (mm)', 'fz', 0.04, 0.005, 0.001),
         inp('זריקה ⁦TIR⁩ (מ"מ)', 'Runout TIR (mm)', 'tir', 0.013, 0.001, 0)],
        src('זריקה מוסיפה לעומס השבב לפי ' + a('https://www.cnccookbook.com/?p=3035', 'CNCCookbook') + ' ו-' + a('https://issuu.com/source360/docs/imd-11-2021/s/13826792', 'ANCA') + '; לפי ' + a('https://www.bigdaishowa.com/en/node/1271', 'BIG DAISHOWA') + ' זריקה של ⁦0.0005″⁩ (כ-⁦0.013⁩ מ"מ) יכולה לקצר את חיי הכלי בחצי. חלוקת העומס בין השיניים מחושבת מגאומטריה, בלי כפיפה.',
            'runout adds to the chip load per ' + a('https://www.cnccookbook.com/?p=3035', 'CNCCookbook') + ' and ' + a('https://issuu.com/source360/docs/imd-11-2021/s/13826792', 'ANCA') + '; per ' + a('https://www.bigdaishowa.com/en/node/1271', 'BIG DAISHOWA') + ' runout of 0.0005″ (about 0.013 mm) can halve tool life. The split between the teeth is from geometry, ignoring deflection.')))
    return ''.join(h)


# ================================================================ CNC
def g83_fig():
    o = [svg_open(440, 300, 'g83', T('מסלול הכלי במחזור ⁦G83⁩', 'Tool path in a G83 cycle'))]
    Y = lambda z: 40 + (10 - z) * 6.5
    o.append(text(220, 20, 'G98 G83 Z-20. R2. Q4. F300', 'p14-mono', 'middle'))
    o.append(rect(120, Y(0), 170, Y(-24) - Y(0), 'm-work') + rect(194, Y(0), 28, Y(-20) - Y(0), 'p14-hole'))
    o.append(poly([(194, Y(-20)), (208, Y(-20) + 8), (222, Y(-20))], 'p14-hole', True))
    for z, he, en in ((10, 'התחלה', 'initial'), (2, 'מישור ⁦R⁩', 'R plane'), (0, 'פני החלק', 'surface'), (-20, 'עומק ⁦Z⁩', 'depth Z')):
        o.append(line(108, Y(z), 432, Y(z), 'p14-plane') + text(104, Y(z) + 4, T(he, en), 'dg-ax', 'end'))
    Rz, Q, Z, d = 2.0, 4.0, -20.0, 1.0
    depths = []
    zz = Rz
    while zz > Z + 1e-9:
        zz = max(zz - Q, Z); depths.append(zz)
    x = 314.0
    o.append(line(304, Y(10), 304, Y(Rz), 'p14-rapid'))
    prev = Rz
    for i, dz in enumerate(depths):
        xs = x + i * 18
        if i:
            o.append(line(xs, Y(Rz), xs, Y(prev + d), 'p14-rapid'))
        o.append(line(xs, Y(prev + d if i else Rz), xs, Y(dz), 'p14-feed') + head(xs, Y(dz), math.pi / 2, 'p14-feedh', 6))
        o.append(line(xs + 6, Y(dz), xs + 6, Y(Rz), 'p14-rapid'))
        o.append(text(xs + 3, Y(-20) + 16, str(i + 1), 'dg-ax', 'middle'))
        if i < len(depths) - 1:
            o.append(line(xs + 6, Y(Rz), xs + 18, Y(Rz), 'p14-rapid'))
        prev = dz
    xl = x + (len(depths) - 1) * 18 + 6
    o.append(line(xl, Y(Rz), xl, Y(10), 'p14-rapid') + head(xl, Y(10), -math.pi / 2, 'p14-rapidh', 6))
    o.append(dim(296, Y(Rz), 296, Y(Rz - Q), 4) + text(292, Y(0) + 4, 'Q', 'dg-lab', 'end'))
    o.append(text(372, Y(-20) + 32, T('מספר הניקור', 'peck number'), 'dg-ax', 'middle'))
    o.append(line(126, 292, 146, 292, 'p14-feed') + text(150, 296, T('הזנה', 'feed')))
    o.append(line(206, 292, 226, 292, 'p14-rapid') + text(230, 296, T('תנועה מהירה', 'rapid')))
    o.append('</svg>')
    return ''.join(o)


def coords_fig():
    o = [svg_open(440, 236, 'wcs', T('אפס מכונה, אפס עבודה וקיזוז אורך כלי', 'Machine zero, work offset and tool length offset'))]
    o.append(rect(10, 34, 256, 176, 'm-tool2') + rect(24, 44, 228, 152, 'p14-plane0'))
    for yy in (80, 120, 160):
        o.append(line(16, yy, 260, yy, 'p14-slot'))
    o.append(rect(80, 104, 96, 64, 'm-tool3') + rect(96, 116, 60, 36, 'm-work'))
    o.append(circ(252, 44, 6, 'p14-zero') + line(246, 44, 258, 44, 'p14-zerox') + line(252, 38, 252, 50, 'p14-zerox'))
    o.append(text(252, 28, T('אפס מכונה', 'machine zero'), 'dg-lab', 'middle'))
    o.append(line(252, 44, 96, 44, 'p14-dash2') + line(96, 44, 96, 152, 'p14-dash2'))
    o.append(arrow(252, 44, 97.5, 150.5, 'p14-vec'))
    o.append(text(186, 84, 'G54', 'p14-tvec2', 'middle'))
    o.append(arrow(96, 152, 126, 152, 'p14-ax2', 6) + arrow(96, 152, 96, 128, 'p14-ax2', 6))
    o.append(text(128, 148, 'X', 'dg-ax') + text(101, 130, 'Y', 'dg-ax'))
    o.append(text(128, 186, T('אפס העבודה בפינת החלק', 'work zero at the part corner'), 'dg-lab dark', 'middle'))
    # side view
    o.append(rect(326, 14, 64, 22, 'm-tool3') + line(306, 36, 432, 36, 'p14-dash2') + text(434, 32, T('קו מדידה', 'gauge line'), 'dg-ax', 'end'))
    o.append(poly([(334, 36), (382, 36), (372, 66), (344, 66)], 'm-tool2', True) + rect(350, 66, 16, 64, 'm-tool'))
    o.append(rect(306, 170, 126, 40, 'm-work') + text(300, 174, 'Z0', 'dg-ax', 'end'))
    o.append(dim(408, 36, 408, 130) + text(412, 88, 'H'))
    o.append(line(366, 130, 414, 130, 'p14-dash2'))
    o.append(text(369, 230, T('⁦G43 H01⁩: אורך הכלי', 'G43 H01: tool length'), 'dg-name', 'middle'))
    o.append(text(138, 230, T('מבט על השולחן', 'Table, top view'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def interp_fig():
    o = [svg_open(440, 216, 'interp', T('אינטרפולציה מעגלית, סלילית וכרסום הברגה', 'Circular and helical interpolation, thread milling'))]
    cx, cy, r = 75.0, 120.0, 50.0
    sx, sy = cx + r * math.cos(math.radians(150)), cy - r * math.sin(math.radians(150))
    ex_, ey = cx + r * math.cos(math.radians(30)), cy - r * math.sin(math.radians(30))
    o.append(path('M%s,%s A%s,%s 0 0 1 %s,%s' % (f(sx), f(sy), f(r), f(r), f(ex_), f(ey)), 'p14-feed') + head(ex_, ey, math.radians(120), 'p14-feedh', 7))
    o.append(arrow(sx, sy, cx - 2, sy, 'p14-vec', 6) + arrow(cx, sy, cx, cy - 2, 'p14-vec', 6))
    o.append(circ(cx, cy, 2.6, 'p14-dot') + circ(sx, sy, 3, 'p14-dot') + circ(ex_, ey, 3, 'p14-dot'))
    o.append(text((sx + cx) / 2, sy - 6, 'I', 'p14-tvec', 'middle') + text(cx + 5, (sy + cy) / 2 + 4, 'J', 'p14-tvec'))
    o.append(text(sx - 4, sy + 14, 'S', 'dg-lab', 'end') + text(ex_ + 4, ey + 14, 'E') + text(cx, cy + 16, 'C', 'dg-lab', 'middle'))
    o.append(text(75, 192, 'G02 X… Y… I… J…', 'p14-mono', 'middle') + text(75, 210, T('קשת עם מרכז', 'Arc with centre'), 'dg-name', 'middle'))
    hp = [(220 + 44 * math.sin(t), 40 + 4.2 * t + 12 * math.cos(t)) for t in [i * 0.1 for i in range(int(4 * math.pi / 0.1) + 1)]]
    o.append(poly(hp, 'p14-feed'))
    y1, y2 = 40 + 4.2 * math.pi / 2, 40 + 4.2 * 5 * math.pi / 2
    o.append(dim(274, y1, 274, y2, 4) + text(278, (y1 + y2) / 2 + 4, 'P'))
    o.append(text(220, 192, 'G02 … Z…', 'p14-mono', 'middle') + text(220, 210, T('קשת + ⁦Z⁩ = סליל', 'Arc + Z = helix'), 'dg-name', 'middle'))
    def teeth(x, side):
        pts = []
        for k in range(9):
            y = 40 + k * 14
            pts += [(x, y), (x + side * 7, y + 7)]
        pts.append((x, 166))
        return pts
    o.append(poly([(300, 40)] + teeth(330, -1)[0:] + [(300, 166)], 'm-work', True))
    o.append(poly([(430, 40)] + teeth(400, 1) + [(430, 166)], 'm-work', True))
    o.append(rect(356, 12, 18, 96, 'm-tool3'))
    hd = [(372, 108)]
    for k in range(4):
        y = 108 + k * 14
        hd += [(392, y + 7), (372, y + 14)]
    hd += [(358, 164), (358, 108)]
    o.append(poly(hd, 'm-tool', True))
    o.append(path('M340,178 A26,8 0 1 0 392,178', 'p14-rot') + head(392, 178, -math.pi / 2 + 0.3, 'p14-roth', 6))
    o.append(text(365, 210, T('סיבוב אחד = ⁦P⁩ בציר ⁦Z⁩', 'one turn = P in Z'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def probe_fig():
    o = [svg_open(440, 216, 'probe', T('גשש במכונה, מכשיר כיוון כלים במכונה ומחוץ לה', 'Spindle probe, on-machine tool setter and offline presetter'))]
    o.append(rect(16, 150, 120, 20, 'm-tool3') + rect(36, 112, 80, 38, 'm-work'))
    o.append(rect(62, 30, 22, 42, 'm-tool3') + line(73, 72, 73, 100, 'p14-stylus') + circ(73, 106, 6, 'p14-ball'))
    o.append(arrow(14, 130, 32, 130, 'p14-vec', 6))
    o.append(circ(36, 130, 2.6, 'p14-okdot') + circ(73, 112, 2.6, 'p14-okdot'))
    o.append(text(76, 192, T('גשש: מיקום החלק ← ⁦G54⁩', 'probe: part position → G54'), 'dg-ax', 'middle'))
    o.append(text(76, 210, T('גשש בספינדל', 'Spindle probe'), 'dg-name', 'middle'))
    o.append(rect(170, 150, 80, 20, 'm-tool3') + rect(196, 128, 28, 22, 'm-tool2') + rect(200, 120, 20, 8, 'p14-pad'))
    o.append(poly([(196, 14), (224, 14), (218, 44), (202, 44)], 'm-tool2', True) + rect(203, 44, 14, 74, 'm-tool'))
    o.append(circ(210, 120, 2.6, 'p14-okdot'))
    o.append(text(210, 192, T('מגע ← אורך ⁦H⁩', 'touch → length H'), 'dg-ax', 'middle'))
    o.append(text(210, 210, T('מכשיר כיוון על השולחן', 'On-table tool setter'), 'dg-name', 'middle'))
    o.append(rect(296, 168, 134, 10, 'm-tool3') + rect(408, 20, 12, 148, 'm-tool3'))
    o.append(rect(316, 150, 44, 18, 'm-tool2') + rect(326, 110, 24, 40, 'm-tool2') + rect(333, 60, 10, 50, 'm-tool'))
    o.append(rect(374, 50, 34, 20, 'p14-cam') + line(374, 60, 344, 60, 'p14-beam'))
    o.append(dim(306, 150, 306, 60, 5) + text(302, 108, 'L', 'dg-lab', 'end'))
    o.append(text(365, 192, T('מדידה מראש, מחוץ למכונה', 'measured offline'), 'dg-ax', 'middle'))
    o.append(text(365, 210, T('מכשיר כיוון כלים', 'Tool presetter'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def workhold_minis():
    loc = (rect(25, 25, 90, 50, 'm-work') +
           ''.join(circ(x, y, 5, 'p14-loc1') for x, y in ((40, 40), (100, 40), (70, 64))) +
           poly([(45, 18), (51, 25), (39, 25)], 'p14-loc2', True) + poly([(95, 18), (101, 25), (89, 25)], 'p14-loc2', True) +
           poly([(18, 44), (25, 50), (18, 56)], 'p14-loc3', True) +
           arrow(70, 96, 70, 80, 'p14-clamp', 6) + arrow(134, 50, 120, 50, 'p14-clamp', 6) +
           text(40, 43.5, '1', 'p14-num', 'middle') + text(100, 43.5, '2', 'p14-num', 'middle') + text(70, 67.5, '3', 'p14-num', 'middle') +
           text(45, 14, '4', 'dg-ax', 'middle') + text(95, 14, '5', 'dg-ax', 'middle') + text(10, 54, '6', 'dg-ax', 'middle'))
    sj = (rect(6, 30, 30, 60, 'm-tool3') + rect(104, 30, 30, 60, 'm-tool3') +
          path('M36,30 L60,30 L60,42 A20,20 0 0 0 60,78 L60,90 L36,90 Z', 'p14-soft') +
          path('M104,30 L80,30 L80,42 A20,20 0 0 1 80,78 L80,90 L104,90 Z', 'p14-soft') +
          circ(70, 60, 20, 'm-work') + arrow(124, 20, 108, 20, 'p14-clamp', 6))
    tb = (rect(10, 88, 120, 12, 'm-tool3') + rect(46, 18, 48, 70, 'm-tool2') +
          rect(54, 24, 32, 16, 'm-work') + rect(54, 46, 32, 16, 'm-work') + rect(54, 68, 32, 16, 'm-work') +
          rect(38, 26, 8, 56, 'm-work') + rect(94, 26, 8, 56, 'm-work') +
          rect(114, 40, 24, 14, 'm-tool3') + rect(104, 44, 10, 6, 'm-tool') +
          path('M30,104 Q70,112 110,104', 'p14-rot') + head(110, 104, -0.2, 'p14-roth', 6))
    return grid([(mini(140, 100, loc), T('עיקרון ⁦3-2-1⁩', 'The 3-2-1 principle'),
                  T('שלוש נקודות על המשטח הראשי, שתיים על המשני ואחת על השלישי מקבעות את כל שש דרגות החופש. המהדקים דוחפים את החלק אל נקודות המיקום, לא נגדן.', 'Three points on the primary face, two on the secondary and one on the tertiary fix all six degrees of freedom. Clamps push the part onto the locators, not against them.')),
                 (mini(140, 100, sj), T('לסתות רכות', 'Soft jaws'),
                  T('לסתות מאלומיניום או פלדה רכה שמעבדים במכונה לצורת החלק. האחיזה רחבה ומדויקת, ומתאימה לחלקים עגולים או לפעולה שנייה.', 'Aluminium or soft steel jaws machined on the machine to the part shape. The grip is wide and accurate, good for round parts or second operations.')),
                 (mini(140, 100, tb), T('מצבה (⁦tombstone⁩)', 'Tombstone fixture'),
                  T('גוש אנכי על משטח של מרכז עיבוד אופקי, עם חלקים על כמה פאות. השולחן מסתובב, והכלי מגיע לכל הפאות בהעמדה אחת.', 'An upright block on a horizontal machining centre pallet with parts on several faces. The table indexes and the tool reaches every face in one setup.'))])


def holder_fig():
    o = [svg_open(440, 226, 'hold', T('קולט ⁦ER⁩ ומחזיק כיווץ', 'ER collet and shrink-fit holder'))]
    o.append(path('M60,20 L160,20 L160,118 L140,118 L132,40 L88,40 L80,118 L60,118 Z', 'm-tool2'))
    o.append(poly([(90, 42), (130, 42), (139, 118), (134, 132), (86, 132), (81, 118)], 'p14-collet', True))
    for xx in (98, 110, 122):
        o.append(line(xx, 60, xx + (xx - 110) * 0.12, 126, 'p14-slit'))
    o.append(path('M50,110 L80,110 L80,118 L86,136 L134,136 L140,118 L140,110 L170,110 L170,148 L50,148 Z', 'm-tool3'))
    o.append(rect(102, 28, 16, 162, 'm-tool'))
    o.append(path('M150,60 A40,40 0 0 1 151,72', 'm-ang') + lead(146, 66, 186, 50) + text(190, 48, '8°'))
    o.append(lead(92, 90, 40, 78) + text(36, 76, T('קולט', 'collet'), 'dg-lab', 'end'))
    o.append(lead(160, 140, 190, 168) + text(192, 172, T('אום', 'nut')))
    o.append(text(110, 210, T('אחיזה בטווח של ⁦1⁩ מ"מ', 'grips over a 1 mm range'), 'dg-ax', 'middle'))
    # shrink fit
    o.append(path('M290,20 L390,20 L390,60 L372,160 L350,160 L350,76 L330,76 L330,160 L308,160 L290,60 Z', 'm-tool2'))
    for k in range(6):
        y = 84 + k * 13
        o.append(circ(300 - k * 1.2 + 4, y, 4.5, 'p14-coil') + circ(380 + k * 1.2 - 4, y, 4.5, 'p14-coil'))
    o.append(rect(331.5, 110, 17, 84, 'm-tool') + arrow(366, 196, 366, 170, 'p14-vec', 6))
    o.append(arrow(340, 76, 326, 76, 'p14-heatx', 5) + arrow(340, 76, 354, 76, 'p14-heatx', 5))
    o.append(lead(298, 110, 262, 132) + text(258, 136, T('סליל השראה', 'induction coil'), 'dg-lab', 'end'))
    o.append(lead(352, 70, 404, 16) + text(436, 12, T('הקדח מתרחב', 'bore expands'), 'dg-lab', 'end'))
    o.append(text(340, 210, T('בקירור: לחיצה בהתאמה עם הפרעה', 'on cooling: interference grip'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def live_fig():
    o = [svg_open(440, 210, 'live', T('כלים מונעים במחרטה וציר רביעי בכרסומת', 'Live tooling on a lathe and a fourth axis on a mill'))]
    o.append(rect(16, 46, 30, 108, 'm-tool3') + rect(46, 80, 120, 40, 'm-work') + line(10, 100, 176, 100, 'm-ref'))
    o.append(path('M118,72 A10,30 0 0 1 118,128', 'p14-rot') + head(118, 128, math.pi / 2 + 0.4, 'p14-roth', 6) + text(128, 70, 'C'))
    o.append(circ(150, 190, 34, 'm-tool2'))
    o.append(rect(136, 134, 18, 26, 'm-tool3') + rect(141, 122, 8, 12, 'm-tool') + poly([(141, 122), (145, 116), (149, 122)], 'm-tool', True))
    o.append(path('M128,148 Q122,140 128,132', 'p14-rot') + head(128, 132, -math.pi / 2 + 0.5, 'p14-roth', 5))
    o.append(lead(136, 150, 84, 172) + text(80, 176, T('כלי מונע', 'driven tool'), 'dg-lab', 'end'))
    o.append(text(90, 30, T('מחרטה עם ציר ⁦C⁩', 'Lathe with C axis'), 'dg-name', 'middle'))
    o.append(rect(240, 170, 190, 14, 'm-tool3') + rect(250, 104, 40, 66, 'm-tool2') + rect(404, 114, 18, 56, 'm-tool2'))
    o.append(rect(290, 118, 114, 24, 'm-work') + line(284, 130, 428, 130, 'm-ref'))
    o.append(path('M370,112 A8,24 0 1 1 370,148', 'p14-rot') + head(370, 148, math.pi / 2 + 0.5, 'p14-roth', 6) + text(384, 106, 'A'))
    o.append(rect(330, 18, 32, 40, 'm-tool3') + rect(341, 58, 10, 56, 'm-tool'))
    o.append(text(270, 100, T('שולחן מסתובב', 'rotary table'), 'dg-ax', 'middle'))
    o.append(text(335, 204, T('כרסומת עם ציר רביעי ⁦A⁩', 'Mill with fourth axis A'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def growth_fig():
    o = [svg_open(440, 210, 'grow', T('התארכות הספינדל בציר ⁦Z⁩ לאורך הזמן', 'Spindle growth in Z over time'))]
    x0, x1, yb, yt = 50.0, 420.0, 170.0, 30.0
    o.append(rect(x0, yt, 120, yb - yt, 'p14-zone') + text(x0 + 60, yt + 14, T('חימום מוקדם', 'warm-up'), 'dg-ax', 'middle'))
    o.append(line(x0, yb, x1, yb, 'p14-axl') + line(x0, yb, x0, yt, 'p14-axl'))
    G = 110.0
    tstop = 0.65
    pts = []
    for i in range(101):
        t = i / 100
        g = G * (1 - math.exp(-t / 0.14)) if t <= tstop else G * (1 - math.exp(-tstop / 0.14)) * math.exp(-(t - tstop) / 0.12)
        pts.append((x0 + t * (x1 - x0), yb - g))
    o.append(poly(pts, 'm-curve'))
    o.append(line(x0, yb - G, x0 + tstop * (x1 - x0), yb - G, 'p14-dash2') + text(x0 + 130, yb - G - 6, T('מצב יציב', 'steady state'), 'dg-ax'))
    o.append(line(x0 + tstop * (x1 - x0), yt, x0 + tstop * (x1 - x0), yb, 'dg-dash') + text(x0 + tstop * (x1 - x0) + 6, yt + 14, T('הספינדל עוצר', 'spindle stops'), 'dg-ax'))
    o.append(text(x1, yb + 16, T('זמן', 'time'), 'dg-ax', 'end') + text(x0 - 4, yt - 8, T('התארכות ב-⁦Z⁩', 'growth in Z'), 'dg-ax'))
    o.append(text(235, 200, T('צורה סכמטית; הגודל תלוי במכונה', 'schematic; the size depends on the machine'), 'dg-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def cnc_tab():
    h = []
    h.append(card(T('מחזור קבוע ⁦G83⁩: מסלול הכלי', 'Canned cycle G83: the tool path'), g83_fig() +
        p('מחזור קבוע הוא שורה אחת שמחליפה הרבה תנועות. ב-⁦G83⁩ הכלי יורד במהירות למישור ⁦R⁩, קודח בהזנה בעומק ⁦Q⁩, נסוג למישור ⁦R⁩ לפינוי שבבים, חוזר במהירות עד קצת מעל העומק הקודם וממשיך. בסוף ⁦G98⁩ מחזיר לנקודת ההתחלה ו-⁦G99⁩ למישור ⁦R⁩. כאן התוכנית מהדוגמה למעלה: ⁦Z-20 R2 Q4⁩ נותנים שישה ניקורים.',
          'A canned cycle is one line that replaces many moves. In G83 the tool rapids to the R plane, feeds Q deep, retracts to R to clear chips, rapids back to just above the last depth and continues. At the end G98 returns to the initial point and G99 to the R plane. This is the program from the example above: Z-20 R2 Q4 gives six pecks.') +
        src('⁦Q⁩ עומק ניקור תוספתי, ⁦R⁩ ומרווח החזרה (⁦Setting 22⁩) לפי ' + a(HAAS_G83, 'Haas, G83') + ' ו-' + a(HAAS_G83M, 'Haas, G83 בכרסומת') + '; ⁦G98⁩/⁦G99⁩ לפי ' + a(HAAS_MG, 'Haas, קודי G') + '. מרווח החזרה בשרטוט ⁦1⁩ מ"מ, להמחשה.',
            'Q as incremental peck depth, R and the return clearance (Setting 22) per ' + a(HAAS_G83, 'Haas, G83') + ' and ' + a(HAAS_G83M, 'Haas, mill G83') + '; G98/G99 per ' + a(HAAS_MG, 'Haas, G codes') + '. The 1 mm return clearance in the drawing is for illustration.')))
    h.append(ex_card('g83-ex', T('דוגמה פתורה: מה ⁦G83⁩ עושה בשבילך', 'Worked example: what G83 does for you'),
        p('מזינים עומק, מישור ⁦R⁩, עומק ניקור והזנה, ומקבלים את רשימת הניקורים, את אורך הקידוח בהזנה, את זמן ההזנה ואת מספר התנועות שהשורה האחת מחליפה. הערכים להדגמה.', 'Enter depth, R plane, peck depth and feed to get the list of pecks, the feed length, the feed time and how many moves the single line replaces. Demo values.'),
        [inp('עומק החור (מ"מ)', 'Hole depth (mm)', 'z', 20, 0.5, 0.1),
         inp('מישור ⁦R⁩ מעל החלק (מ"מ)', 'R plane above part (mm)', 'r', 2, 0.5, 0),
         inp('עומק ניקור ⁦Q⁩ (מ"מ)', 'Peck depth Q (mm)', 'q', 4, 0.5, 0.1),
         inp('הזנה ⁦F⁩ (מ"מ/דקה)', 'Feed F (mm/min)', 'f', 300, 10, 1),
         inp('מרווח חזרה ⁦d⁩ (מ"מ)', 'Return clearance d (mm)', 'd', 1, 0.1, 0)],
        src('רצף התנועות לפי ' + a(HAAS_G83, 'Haas, G83') + '. הזמן כולל רק תנועות בהזנה, בלי תנועות מהירות ובלי האצה.',
            'move sequence per ' + a(HAAS_G83, 'Haas, G83') + '. The time counts feed moves only, without rapids or acceleration.')))
    h.append(card(T('אפס מכונה, אפס עבודה וקיזוז כלי', 'Machine zero, work offset and tool offset'), coords_fig() +
        p('<b>אפס מכונה</b> הוא הנקודה שאליה הצירים חוזרים בהפעלה, וממנה נמדדים כל הקיזוזים. <b>אפס העבודה</b> (⁦G54⁩ עד ⁦G59⁩) הוא המרחק מאפס המכונה לנקודה שבחרו על החלק, וכל התוכנית כתובה ממנו. <b>קיזוז אורך הכלי</b> (⁦G43 H⁩) הוא המרחק מקו המדידה של הספינדל לקצה הכלי, כך שאפשר להחליף כלי בלי לשנות את התוכנית.',
          '<b>Machine zero</b> is where the axes go on power-up, and every offset is measured from it. The <b>work offset</b> (G54 to G59) is the distance from machine zero to a chosen point on the part, and the whole program is written from it. The <b>tool length offset</b> (G43 H) is the distance from the spindle gauge line to the tool tip, so a tool can change without changing the program.') +
        src('אפס המכונה כנקודת ייחוס לאפס התוכנית לפי ' + a(MMS_REF, 'Modern Machine Shop') + '; ⁦G53⁩ ו-⁦G28⁩ לפי ' + a(HAAS_G53, 'Haas, G53') + ' ו-' + a(HAAS_G28, 'Haas, G28') + '; ⁦G54⁩ כהזזת אפס לכמה חלקים לפי ' + a(LCNC_COORD, 'LinuxCNC') + '; ⁦G43⁩ לפי ' + a(HAAS_MG, 'Haas, קודי G') + '. המיקום של אפס המכונה בשרטוט להמחשה, והוא משתנה בין מכונות.',
            'machine zero as the reference for program zero per ' + a(MMS_REF, 'Modern Machine Shop') + '; G53 and G28 per ' + a(HAAS_G53, 'Haas, G53') + ' and ' + a(HAAS_G28, 'Haas, G28') + '; G54 as a zero shift for several parts per ' + a(LCNC_COORD, 'LinuxCNC') + '; G43 per ' + a(HAAS_MG, 'Haas, G codes') + '. The machine zero location in the drawing is illustrative and differs between machines.')))
    h.append(card(T('אינטרפולציה מעגלית, סלילית וכרסום הברגה', 'Circular and helical interpolation, thread milling'), interp_fig() +
        p('ב-⁦G02⁩ (עם כיוון השעון) וב-⁦G03⁩ (נגדו) הבקר מזיז שני צירים יחד בקשת. ⁦I⁩ ו-⁦J⁩ הם המרחק מנקודת ההתחלה למרכז הקשת בצירי ⁦X⁩ ו-⁦Y⁩. אם מוסיפים לאותה שורה תנועה ב-⁦Z⁩, הקשת הופכת לסליל. בכרסום הברגה הכלי מקיף את החור פעם אחת ויורד צעד אחד, ולכן כלי אחד מייצר כמה קטרים, הברגה ימנית או שמאלית, ושבירה שלו לא תוקעת כלי בחור.',
          'In G02 (clockwise) and G03 (counter-clockwise) the control moves two axes together in an arc. I and J are the distance from the start point to the arc centre in X and Y. Add a Z move to the same line and the arc becomes a helix. In thread milling the tool circles the hole once while dropping one pitch, so one tool cuts several diameters, right- or left-hand threads, and a break does not leave a tool stuck in the hole.') +
        src('⁦I⁩, ⁦J⁩ כהיסט למרכז ותנועת סליל לפי ' + a(LCNC, 'LinuxCNC, G2/G3') + '; סיבוב אחד וירידה של צעד אחד לפי ' + a('https://ctemag.com/node/28746', 'Cutting Tool Engineering') + '; יתרונות מול מברז לפי ' + a('https://www.mscdirect.com/knowledge-center/articles/selecting-combination-tool-save-cycle-time', 'MSC') + ' ו-' + a('https://ctemag.com/articles/intro-thread-milling', 'Cutting Tool Engineering') + '.',
            'I, J as the offset to the centre and helical moves per ' + a(LCNC, 'LinuxCNC, G2/G3') + '; one turn and one pitch down per ' + a('https://ctemag.com/node/28746', 'Cutting Tool Engineering') + '; advantages over a tap per ' + a('https://www.mscdirect.com/knowledge-center/articles/selecting-combination-tool-save-cycle-time', 'MSC') + ' and ' + a('https://ctemag.com/articles/intro-thread-milling', 'Cutting Tool Engineering') + '.')))
    h.append(card(T('גשש מדידה, מכשיר כיוון כלים ומחזורי מדידה', 'Touch probe, tool presetter and probing cycles'), probe_fig() +
        p('<b>גשש בספינדל</b> נוגע בדפנות ובפני החלק ומעדכן את אפס העבודה, בלי שעון ובלי מתקן מדויק. <b>מחזור מדידה</b> הוא תוכנית קבועה שמבצעת את הנגיעות, מחשבת ומעדכנת קיזוזים לפני העיבוד, בין פעולות או אחריו. <b>מכשיר כיוון על השולחן</b> מודד אורך וקוטר של כל כלי במכונה עצמה. <b>מכשיר כיוון חיצוני</b> מודד מראש מחוץ למכונה, אבל מוסיף שלב של העברת נתונים, והאחיזה בו שונה מבספינדל.',
          'A <b>spindle probe</b> touches the part sides and face and updates the work offset with no dial or precise fixture. A <b>probing cycle</b> is a fixed routine that makes the touches, computes and updates offsets before, between or after machining. An <b>on-table tool setter</b> measures each tool\'s length and diameter on the machine itself. An <b>offline presetter</b> measures ahead off the machine but adds a data-transfer step, and the tool is clamped differently than in the spindle.') +
        src('גשש לפני העיבוד ועדכון אוטומטי של קיזוזים לפי ' + a('https://info.renishaw.com/simple-industrial-automation_before-machining', 'Renishaw') + ' ו-' + a('https://www.renishaw.com/en/--6073', 'Renishaw') + '; כיוון כלים במכונה מול מכשיר חיצוני ומקורות השגיאה לפי ' + a('https://renishaw.com/media/pdf/en/2a31b62bdae8489e8afd594a477b8daa.pdf', 'Renishaw, tool setting') + ' ו-' + a('https://www.renishaw.com.cn/media/pdf/en/467600c52502489ca3e279abf07f7633.pdf', 'Renishaw') + '.',
            'probing before machining and automatic offset updates per ' + a('https://info.renishaw.com/simple-industrial-automation_before-machining', 'Renishaw') + ' and ' + a('https://www.renishaw.com/en/--6073', 'Renishaw') + '; on-machine tool setting against an offline presetter and its error sources per ' + a('https://renishaw.com/media/pdf/en/2a31b62bdae8489e8afd594a477b8daa.pdf', 'Renishaw, tool setting') + ' and ' + a('https://www.renishaw.com.cn/media/pdf/en/467600c52502489ca3e279abf07f7633.pdf', 'Renishaw') + '.')))
    h.append(card(T('אחיזת חלקים ותכנון מתקנים', 'Workholding and fixture design'), workhold_minis() +
        p('אחיזת החלק צריכה לקבע את מיקומו בדיוק, להחזיק אותו מול כוחות החיתוך והרטט, ולא לעוות אותו. בתכנון מתקן מפרידים בין נקודות המיקום, שקובעות איפה החלק, לבין המהדקים, שמחזיקים אותו צמוד אליהן. מיקום על משטחים מעובדים ולא על משטח יציקה גולמי.',
          'Workholding must fix the part position exactly, hold it against cutting forces and vibration, and not distort it. Fixture design separates the locators, which set where the part is, from the clamps, which hold it against them. Locate on machined faces, not raw cast faces.') +
        src('עיקרון ⁦3-2-1⁩ ומהדקים אחרי המיקום לפי ' + a('https://technav.ieee.org/topic/fixtures/', 'IEEE TechNav, Fixtures') + '; מהדקים לא כנקודות מיקום ומיקום על משטחים מעובדים לפי ' + a('https://dev.to/beefedai/fixture-jig-design-from-cad-to-shop-floor-518j', 'DEV Community') + '; מצבה במרכז עיבוד אופקי לפי ' + a('https://mmsonline.com/articles/cramming-for-competitiveness', 'Modern Machine Shop') + '; לסתות רכות לפעולה שנייה לפי ' + a('https://ctemag.com/articles/high-density-workholding-can-squeeze-more-productivity-your-machining-center/', 'Cutting Tool Engineering') + '.',
            'the 3-2-1 principle and clamping after locating per ' + a('https://technav.ieee.org/topic/fixtures/', 'IEEE TechNav, Fixtures') + '; clamps never as locators and locating on machined faces per ' + a('https://dev.to/beefedai/fixture-jig-design-from-cad-to-shop-floor-518j', 'DEV Community') + '; tombstones on horizontal machining centres per ' + a('https://mmsonline.com/articles/cramming-for-competitiveness', 'Modern Machine Shop') + '; soft jaws for second operations per ' + a('https://ctemag.com/articles/high-density-workholding-can-squeeze-more-productivity-your-machining-center/', 'Cutting Tool Engineering') + '.')))
    h.append(card(T('מחזיקי כלים: קולט ⁦ER⁩ ומחזיק כיווץ', 'Tool holders: ER collet and shrink fit'), holder_fig() +
        p('<b>קולט ⁦ER⁩</b> הוא שרוול מחורץ וחרוטי. האום דוחף אותו לתוך החרוט שבמחזיק, החריצים נסגרים והקולט לוחץ על זנב הכלי באופן קונצנטרי. קולט אחד מתאים לטווח קטרים. <b>מחזיק כיווץ</b> מחממים בסליל השראה עד שהקדח מתרחב, מכניסים את הכלי, ובקירור הקדח מתכווץ ונועל אותו בהתאמה עם הפרעה, בלי חלקים נעים.',
          'An <b>ER collet</b> is a slotted tapered sleeve. The nut drives it into the holder\'s taper, the slots close and it grips the shank concentrically. One collet covers a range of diameters. A <b>shrink-fit holder</b> is heated in an induction coil until the bore expands, the tool goes in, and on cooling the bore shrinks and locks it with an interference fit, with no moving parts.') +
        src('קולט בזווית ⁦8°⁩ לפי ' + a('https://www.csagroup.org/store/product/iso_036756', 'ISO 15488') + ' ו-' + a('https://aimsindustrial.com.au/blogs/product-guides/er-collet-guide', 'AIMS Industrial') + '; טווח אחיזה ⁦1⁩ מ"מ לפי ' + a('https://us.rego-fix.com/en/products/collets/standard?system=ER', 'REGO-FIX') + '; חימום השראה והכנסת הכלי לפי ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11192194', 'US 11192194') + '; חימום ל-⁦250–350 °C⁩ לפי ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7208706', 'US 7208706') + '.',
            '8° collets per ' + a('https://www.csagroup.org/store/product/iso_036756', 'ISO 15488') + ' and ' + a('https://aimsindustrial.com.au/blogs/product-guides/er-collet-guide', 'AIMS Industrial') + '; a 1 mm clamping range per ' + a('https://us.rego-fix.com/en/products/collets/standard?system=ER', 'REGO-FIX') + '; induction heating and inserting the tool per ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11192194', 'US 11192194') + '; heating to 250–350 °C per ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7208706', 'US 7208706') + '.')))
    h.append(card(T('כלים מונעים וציר רביעי', 'Live tooling and the fourth axis'), live_fig() +
        p('<b>כלים מונעים</b> בראש הכלים של מחרטה מסתובבים בעצמם, וכך המחרטה קודחת, מבריזה ומכרסמת מחוץ לציר בלי להעביר את החלק למכונה אחרת. ציר ⁦C⁩ מזיז את הספינדל לזווית מדויקת. בלי ציר ⁦Y⁩ אפשר לעבוד רק על קו המרכז. <b>ציר רביעי</b> בכרסומת הוא שולחן מסתובב (ציר ⁦A⁩ סביב ⁦X⁩) שמאפשר לעבד כמה צדדים של החלק בהעמדה אחת.',
          '<b>Live tools</b> in a lathe turret spin on their own, so the lathe drills, taps and mills off-centre without moving the part to another machine. The C axis sets the spindle to an exact angle. Without a Y axis only centre-line work is possible. A <b>fourth axis</b> on a mill is a rotary table (A axis about X) that lets several sides be machined in one setup.') +
        src('כלים מונעים וציר ⁦C⁩, וציר ⁦Y⁩ לעבודה מחוץ לקו המרכז, לפי ' + a('https://www.sandvik.coromant.com/en-us/knowledge/machine-tooling-solutions/machines/turning-centres', 'Sandvik Coromant, Turning centres') + '; פעולות שאינן חריטה וחיסכון בהעמדות לפי ' + a('https://ctemag.com/node/24560', 'Cutting Tool Engineering') + '.',
            'live tools and the C axis, and the Y axis for off-centre work, per ' + a('https://www.sandvik.coromant.com/en-us/knowledge/machine-tooling-solutions/machines/turning-centres', 'Sandvik Coromant, Turning centres') + '; non-turning operations and fewer setups per ' + a('https://ctemag.com/node/24560', 'Cutting Tool Engineering') + '.')))
    h.append(card(T('התפשטות תרמית במכונה', 'Machine thermal growth'), growth_fig() +
        p('חום מהמנוע, מהמסבים ומהחיתוך מאריך את הספינדל ואת חלקי המבנה, ולכן המיקום בציר ⁦Z⁩ זז בזמן שהמכונה מתחממת. דרכים להתמודד: מחזור חימום לפני עבודה מדויקת, קירור הספינדל, פיצוי תרמי בבקר לפי חיישני טמפרטורה, ומדידה מחדש בגשש או במכשיר כיוון.',
          'Heat from the motor, bearings and cutting lengthens the spindle and the structure, so the Z position drifts while the machine warms up. Ways to deal with it: a warm-up cycle before precise work, spindle cooling, thermal compensation in the control from temperature sensors, and re-measuring with a probe or tool setter.') +
        src('לפי ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4471443', 'US 4471443') + ' החום יכול להאריך את הספינדל ב-⁦40–50 µm⁩; לפי ' + a('https://www.scientific.net/KEM.447-448.55.pdf', 'Saedon et al.') + ' נמדדו עד ⁦16 µm⁩ גם עם קירור ופיצוי; חימום מוקדם ופיצוי לפי חיישנים לפי ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5303458', 'US 5303458') + ' ו-' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8240060', 'US 8240060') + '.',
            'per ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4471443', 'US 4471443') + ' heat can lengthen the spindle by 40–50 µm; per ' + a('https://www.scientific.net/KEM.447-448.55.pdf', 'Saedon et al.') + ' up to 16 µm was measured even with cooling and compensation; warm-up and sensor-based compensation per ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5303458', 'US 5303458') + ' and ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8240060', 'US 8240060') + '.')))
    return '<div class="dg-col" id="mch-cnc-figs">' + B.svg_text_fix(''.join(h)) + '</div>'


CSS14 = '''<style>
.p14-ghost{fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3}.p14-rem{fill:var(--orange);fill-opacity:.22;stroke:var(--orange);stroke-width:1;stroke-dasharray:3 2}
.dg .p14-form{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;font-weight:700;fill:var(--orange)}.dg .p14-mono{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11.5px;fill:var(--text)}
.p14-dim{stroke:var(--text);stroke-width:1}.p14-dimh{fill:var(--text)}.p14-lead{stroke:var(--muted);stroke-width:.9}
.p14-force{stroke:var(--red);stroke-width:2.2}.p14-forceh{fill:var(--red)}.p14-rot{fill:none;stroke:var(--blue);stroke-width:1.8}.p14-roth{fill:var(--blue)}
.p14-into{fill:var(--card);stroke:var(--text);stroke-width:1.4}.p14-intod{fill:var(--text)}
.p14-path1{fill:none;stroke:var(--orange);stroke-width:1.6;stroke-dasharray:5 3}.p14-path2{fill:none;stroke:var(--blue);stroke-width:1.6;stroke-dasharray:5 3}
.p14-axis{stroke:var(--text);stroke-width:1.4}.p14-dot{fill:var(--text)}
.p14-path{fill:none;stroke:var(--orange);stroke-width:1.8}.p14-hole{fill:var(--card);stroke:var(--muted);stroke-width:1}.p14-done{fill:var(--green);fill-opacity:.14}
.p14-cutter{fill:#b8c2cf;fill-opacity:.75;stroke:var(--text);stroke-width:1.2}.p14-ins{fill:#4a5462}
.p14-okdot{fill:var(--green)}.p14-baddot{fill:var(--red)}
.p14-cool{stroke:var(--blue);stroke-width:2}.p14-coolh{fill:var(--blue)}.p14-chipa{stroke:var(--orange);stroke-width:1.6}.p14-chipah{fill:var(--orange)}
.p14-chipc{fill:none;stroke:var(--orange);stroke-width:6;stroke-linecap:round}.p14-chipl{fill:none;stroke:var(--orange);stroke-width:2.2;stroke-linecap:round}
.p14-axl{stroke:var(--text);stroke-width:1.2}.p14-dash2{fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:5 3}
.p14-rough{fill:var(--blue);fill-opacity:.14;stroke:var(--muted);stroke-width:1}.p14-allow{fill:var(--orange);fill-opacity:.45;stroke:var(--orange);stroke-width:1}
.p14-stone{fill:#c9b48a;stroke:var(--text);stroke-width:1}.p14-osc{stroke:var(--blue);stroke-width:1.6}.p14-osch{fill:var(--blue)}.p14-media{fill:#a58b5b;stroke:var(--text);stroke-width:.6}
.p14-shaft{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p14-stem{stroke:var(--text);stroke-width:2}.p14-gauge{fill:var(--card);stroke:var(--text);stroke-width:1.4}.p14-needle{stroke:var(--red);stroke-width:1.6}
.p14-shaftl{stroke:var(--text);stroke-width:3}.p14-mass{fill:var(--red)}
.p14-plane{stroke:var(--muted);stroke-width:.8;stroke-dasharray:2 3}.p14-feed{fill:none;stroke:var(--orange);stroke-width:2.2}.p14-feedh{fill:var(--orange)}
.p14-rapid{stroke:var(--blue);stroke-width:1.4;stroke-dasharray:4 3}.p14-rapidh{fill:var(--blue)}
.p14-plane0{fill:none;stroke:var(--text);stroke-width:.8;stroke-dasharray:4 3}.p14-slot{stroke:#6e7b8c;stroke-width:3}
.p14-zero{fill:var(--card);stroke:var(--red);stroke-width:1.6}.p14-zerox{stroke:var(--red);stroke-width:1.4}
.p14-vec{stroke:var(--green);stroke-width:2}.p14-vech{fill:var(--green)}.dg .p14-tvec{fill:var(--green);font-size:12px;font-weight:800}.dg .p14-tvec2{fill:#13652d;font-size:12px;font-weight:800}
.p14-ax2{stroke:var(--text);stroke-width:1.4}.p14-ax2h{fill:var(--text)}
.p14-stylus{stroke:var(--text);stroke-width:2.4}.p14-ball{fill:var(--red);stroke:var(--text);stroke-width:1}.p14-pad{fill:var(--red);fill-opacity:.7;stroke:var(--text);stroke-width:1}
.p14-cam{fill:#4a5462;stroke:var(--text);stroke-width:1}.p14-beam{stroke:var(--red);stroke-width:1.2;stroke-dasharray:3 2}
.p14-loc1{fill:var(--green);stroke:var(--text);stroke-width:.8}.p14-loc2{fill:var(--blue);stroke:var(--text);stroke-width:.8}.p14-loc3{fill:var(--orange);stroke:var(--text);stroke-width:.8}
.dg-mini .p14-num{fill:#10161d;font-size:8px;font-weight:800}.p14-clamp{stroke:var(--red);stroke-width:2}.p14-clamph{fill:var(--red)}
.p14-soft{fill:#c9cfd6;stroke:var(--text);stroke-width:1}
.p14-collet{fill:#d5b76a;stroke:var(--text);stroke-width:1}.p14-slit{stroke:#7a6430;stroke-width:1.2}
.p14-coil{fill:none;stroke:var(--red);stroke-width:2}.p14-heatx{stroke:var(--red);stroke-width:1.4}.p14-heatxh{fill:var(--red)}
.p14-zone{fill:var(--orange);fill-opacity:.1}
</style>'''


def pages():
    return [('machining', '<button class="mch-tab" onclick="showMch(\'safety\',this)">', '</div>\n<!-- ============ MACHINE SAFETY ============ -->', 'mch14',
             lambda: '', cnc_tab)]
