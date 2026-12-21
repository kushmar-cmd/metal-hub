"""Batch 12: welding and soldering (cards appended to batch 4's welding tab "figs" through B.WLD_EXTRA).
Calculation in figs.js: CALC['preheat-ex'] (EN 1011-2 method B, CET)."""
import math
import numpy as np

B = None


def T(he, en): return B.T(he, en)
def f(x): return B.f(x)
def text(*a, **k): return B.text(*a, **k)
def a(h, l): return B.a(h, l)
def svg_open(w, h, key, title):
    return '<svg class="dg" viewBox="0 0 %d %d" role="img" aria-labelledby="%s-t-%s"><title id="%s-t-%s">%s</title>' % (w, h, key, B.LANG, key, B.LANG, title)
def card(title, body): return '<div class="machine-card"><div class="mc-title" style="color:var(--orange)">%s</div>%s</div>' % (title, body)
def p(he, en): return '<p class="dg-p">' + T(he, en) + '</p>'
def pp(s): return '<p class="dg-p">' + s + '</p>'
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
def ex_card(key, title, intro, inputs, source):
    return ('<div class="machine-card" data-fig="%s"><div class="mc-title" style="color:var(--orange)">%s</div>' % (key, title) + intro +
            '<div class="ex-in">' + ''.join(inputs) + '</div><div data-ex="out" aria-live="polite"></div>' + source + '</div>')
def W(t, en=None):
    return a('https://en.wikipedia.org/wiki/' + t, ('ויקיפדיה, ⁦%s⁩' if B.LANG == 'he' else 'Wikipedia, %s') % (en or t.replace('_', ' ')))
def ell(cx, cy, rx, ry, cls): return '<ellipse class="%s" cx="%s" cy="%s" rx="%s" ry="%s"/>' % (cls, f(cx), f(cy), f(rx), f(ry))
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p12-lead')


# ---------------------------------------------------------------- shared weld scene
PY = 150     # plate top
PX = 232     # arc / pool centre


def plate_and_bead(slag=True):
    o = [rect(16, PY, 388, 30, 'm-work')]
    o.append(path('M%d,%d A24,11 0 0,0 %d,%d Z' % (PX - 24, PY, PX + 24, PY), 'p12-pool'))       # pool, below the surface
    o.append(path('M36,%d Q36,%d 56,%d L%d,%d Q%d,%d %d,%d Z' % (PY, PY - 9, PY - 9, PX - 36, PY - 9, PX - 24, PY - 9, PX - 24, PY), 'p12-weld'))
    o.append(path('M36,%d L36,%d Q36,%d 56,%d L%d,%d' % (PY, PY + 6, PY + 9, PY + 9, PX - 30, PY + 9), 'p12-fuse'))
    if slag:
        o.append(path('M40,%d Q42,%d 58,%d L%d,%d Q%d,%d %d,%d Z' % (PY - 9, PY - 14, PY - 14, PX - 40, PY - 14, PX - 28, PY - 14, PX - 26, PY - 9), 'p12-slag'))
    o.append(arrow(320, 196, 380, 196))
    o.append(text(316, 199, T('כיוון ריתוך', 'travel'), 'dg-lab', 'end'))
    return ''.join(o)


def arc_cone(tipy, cls='p12-arc'):
    return poly([(PX - 2.5, tipy), (PX + 2.5, tipy), (PX + 14, PY - 1), (PX - 14, PY - 1)], cls, True)


def proc_smaw():
    o = [svg_open(420, 208, 'smaw', T('ריתוך באלקטרודה מצופה בחתך', 'Shielded metal arc welding in section'))]
    o.append(plate_and_bead())
    o.append(ell(PX, PY - 16, 34, 20, 'p12-gas'))
    o.append(arc_cone(PY - 30))
    g = ['<g transform="rotate(-18 %d %d)">' % (PX, PY - 30)]
    g.append(rect(PX - 9, 18, 18, PY - 52, 'p12-coat'))
    g.append(rect(PX - 3, 18, 6, PY - 48, 'p12-core'))
    g.append('</g>')
    o.append(''.join(g))
    s18, c18 = math.sin(math.radians(18)), math.cos(math.radians(18))
    ax = lambda s, off: (PX - s * s18 + off * c18, PY - 30 - s * c18 + off * s18)   # point along the tilted electrode
    cx_, cy_ = ax(78, 0); ex_, ey_ = ax(56, 9)
    o.append(lead(ex_, ey_, 306, 46) + text(310, 49, T('ציפוי (פלוקס)', 'flux coating')))
    o.append(lead(cx_, cy_, 160, 40) + text(156, 43, T('מוט ליבה', 'core rod'), 'dg-lab', 'end'))
    o.append(lead(262, 128, 306, 112) + text(310, 115, T('גז מגן מהציפוי', 'gas from the coating')))
    o.append(lead(232, 136, 306, 138) + text(310, 141, T('קשת', 'arc')))
    o.append(lead(110, 137, 92, 112) + text(88, 110, T('סיגים', 'slag'), 'dg-lab', 'end'))
    o.append(lead(150, 156, 130, 192) + text(126, 196, T('תפר', 'weld'), 'dg-lab', 'end'))
    o.append('</svg>')
    return ''.join(o)


def proc_tig():
    o = [svg_open(420, 208, 'tig', T('ריתוך ⁦TIG⁩ בחתך', 'TIG welding in section'))]
    o.append(plate_and_bead(slag=False))
    for dx in (-15, -7, 7, 15):
        o.append(line(PX + dx * 0.9, 106, PX + dx * 1.9, PY - 4, 'p12-flow'))
    o.append(arc_cone(PY - 28))
    o.append(poly([(PX - 20, 52), (PX + 20, 52), (PX + 15, 104), (PX - 15, 104)], 'p12-cup', True))
    o.append(rect(PX - 3, 26, 6, PY - 62, 'p12-w'))
    o.append(poly([(PX - 3, PY - 36), (PX + 3, PY - 36), (PX, PY - 28)], 'p12-w', True))
    o.append(line(352, 92, PX + 20, PY - 4, 'p12-rod'))
    o.append(lead(PX + 18, 64, 300, 44) + text(304, 47, T('מגן קרמי', 'ceramic cup')))
    o.append(lead(PX - 3, 34, 160, 30) + text(156, 33, T('אלקטרודת טונגסטן (לא נצרכת)', 'tungsten (not consumed)'), 'dg-lab', 'end'))
    o.append(lead(PX + 22, 128, 300, 70) + text(304, 73, T('גז מגן אינרטי', 'inert shielding gas')))
    o.append(lead(320, 100, 360, 120) + text(364, 123, T('מוט מילוי', 'filler rod')))
    o.append(lead(PX - 4, 140, 150, 112) + text(146, 110, T('קשת', 'arc'), 'dg-lab', 'end'))
    o.append(lead(150, 156, 130, 192) + text(126, 196, T('תפר נקי, בלי סיגים', 'clean weld, no slag'), 'dg-lab', 'end'))
    o.append('</svg>')
    return ''.join(o)


def proc_fcaw():
    o = [svg_open(420, 208, 'fcaw', T('ריתוך בתיל עם ליבת פלוקס בחתך', 'Flux-cored arc welding in section'))]
    o.append(plate_and_bead())
    for dx in (-14, -6, 6, 14):
        o.append(line(PX + dx * 1.1, 96, PX + dx * 1.8, PY - 4, 'p12-flowd'))
    o.append(arc_cone(PY - 30))
    o.append(line(PX - 22, 30, PX - 18, 94, 'p12-wall') + line(PX + 22, 30, PX + 18, 94, 'p12-wall'))
    o.append(rect(PX - 7, 30, 14, 60, 'p12-tip'))
    o.append(rect(PX - 3.5, 90, 7, PY - 120, 'p12-wire'))
    o.append(line(PX, 90, PX, PY - 30, 'p12-fluxcore'))
    o.append(lead(PX + 20, 44, 300, 34) + text(304, 37, T('מגן הגז', 'gas nozzle')))
    o.append(lead(PX - 7, 60, 160, 50) + text(156, 53, T('צינורית מגע', 'contact tip'), 'dg-lab', 'end'))
    o.append(lead(PX + 4, 106, 300, 84) + text(304, 79, T('תיל עם ליבת פלוקס', 'flux-cored wire')))
    o.append(lead(PX + 24, 132, 300, 112) + text(304, 115, T('גז (רק בסוג ⁦G⁩)', 'gas (G type only)')))
    o.append(lead(110, 137, 92, 112) + text(88, 110, T('סיגים', 'slag'), 'dg-lab', 'end'))
    o.append(lead(150, 156, 130, 192) + text(126, 196, T('תפר', 'weld'), 'dg-lab', 'end'))
    o.append('</svg>')
    return ''.join(o)


def proc_saw():
    o = [svg_open(420, 208, 'saw', T('ריתוך בקשת שקועה בחתך', 'Submerged arc welding in section'))]
    o.append(plate_and_bead(slag=False))
    o.append(path('M44,%d Q46,%d 62,%d L%d,%d Q%d,%d %d,%d Z' % (PY - 9, PY - 15, PY - 15, PX - 44, PY - 15, PX - 30, PY - 15, PX - 26, PY - 9), 'p12-slag'))
    heap = 'M150,%d Q168,%d 200,%d Q%d,%d %d,%d Q300,%d 320,%d Z' % (PY, PY - 22, PY - 34, PX, PY - 40, PX + 34, PY - 34, PY - 24, PY)
    o.append(path(heap, 'p12-flux'))
    rng = np.random.default_rng(7)
    dots = []
    for _ in range(90):
        x = rng.uniform(158, 314); y = rng.uniform(PY - 36, PY - 3)
        # keep inside the heap: rough parabola test
        top = PY - 38 * max(0.0, 1 - ((x - PX) / 86) ** 2)
        if y > top + 3:
            dots.append(circ(x, y, 1.2, 'p12-grain'))
    o.append(''.join(dots))
    o.append(arc_cone(PY - 26, 'p12-archid'))
    o.append(line(312, 34, 262, 104, 'p12-tube') + line(326, 40, 276, 110, 'p12-tube'))
    o.append(rect(PX - 7, 26, 14, 64, 'p12-tip'))
    o.append(rect(PX - 3, 90, 6, PY - 116, 'p12-wire'))
    o.append(lead(PX - 7, 50, 160, 40) + text(156, 43, T('צינורית מגע', 'contact tip'), 'dg-lab', 'end'))
    o.append(lead(PX + 3, 100, 170, 84) + text(166, 82, T('תיל חשוף', 'bare wire'), 'dg-lab', 'end'))
    o.append(lead(320, 40, 344, 30) + text(348, 33, T('הזנת פלוקס', 'flux feed')))
    o.append(lead(296, 132, 344, 116) + text(348, 119, T('פלוקס גרגרי', 'granular flux')))
    o.append(lead(PX + 8, 140, 344, 148) + text(348, 151, T('קשת מוסתרת', 'hidden arc')))
    o.append(lead(110, 137, 92, 112) + text(88, 110, T('סיגים מותכים', 'fused slag'), 'dg-lab', 'end'))
    o.append(lead(150, 156, 130, 192) + text(126, 196, T('תפר', 'weld'), 'dg-lab', 'end'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- stick-out
def stickout_fig():
    o = [svg_open(420, 220, 'eso', T('בליטת תיל ומרחק צינורית המגע מהעבודה', 'Electrode stick-out and contact-tip-to-work distance'))]
    py = 186
    o.append(rect(20, py, 380, 26, 'm-work'))
    o.append(line(178, 20, 184, 96, 'p12-wall') + line(242, 20, 236, 96, 'p12-wall'))
    o.append(rect(203, 20, 14, 84, 'p12-tip'))
    o.append(rect(207, 104, 6, 46, 'p12-wire'))
    o.append(poly([(207.5, 150), (212.5, 150), (226, py - 1), (194, py - 1)], 'p12-arc', True))
    # dimensions
    o.append(line(150, 104, 196, 104, 'dg-dash') + line(150, py, 190, py, 'dg-dash'))
    o.append(arrow(160, 145, 160, 106, 'p12-dim') + arrow(160, 145, 160, py - 2, 'p12-dim'))
    o.append(text(152, 142, T('מרחק מהעבודה', 'CTWD'), 'dg-lab', 'end') + text(152, 156, '(CTWD)', 'dg-ax', 'end'))
    o.append(line(218, 104, 290, 104, 'dg-dash') + line(218, 150, 290, 150, 'dg-dash') + line(226, py, 290, py, 'dg-dash'))
    o.append(arrow(280, 127, 280, 106, 'p12-dim') + arrow(280, 127, 280, 148, 'p12-dim'))
    o.append(arrow(280, 168, 280, 152, 'p12-dim') + arrow(280, 168, 280, py - 2, 'p12-dim'))
    o.append(text(292, 131, T('בליטת תיל', 'stick-out (ESO)')))
    o.append(text(292, 172, T('אורך קשת', 'arc length')))
    o.append(lead(203, 40, 110, 40) + text(106, 43, T('צינורית מגע', 'contact tip'), 'dg-lab', 'end'))
    o.append(lead(240, 30, 300, 30) + text(304, 33, T('מגן הגז', 'gas nozzle')))
    o.append(text(300, 84, T('הזרם עובר בתיל', 'current flows in the wire'), 'dg-note') + text(300, 96, T('רק לאורך הבליטה', 'only along the stick-out'), 'dg-note'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- heat-affected zone
def haz_fig():
    o = [svg_open(440, 318, 'haz', T('האזור המושפע מחום וטמפרטורת השיא', 'Heat-affected zone and peak temperature'))]
    cx, top, bot = 160, 36, 138
    o.append('<defs><clipPath id="hz-%s"><rect x="14" y="%d" width="412" height="%d"/></clipPath></defs>' % (B.LANG, top, bot - top))
    o.append(rect(14, top, 412, bot - top, 'p12-base'))
    rx = [140, 115, 95, 70, 50]
    ry = [100, 82, 68, 52, 40]
    cls = ['p12-z4', 'p12-z3', 'p12-z2', 'p12-z1', 'p12-wm']
    g = ['<g clip-path="url(#hz-%s)">' % B.LANG]
    for r_x, r_y, c in zip(rx, ry, cls):
        g.append(ell(cx, top, r_x, r_y, c))
    g.append('</g>')
    o.append(''.join(g))
    o.append(path('M%d,%d Q%d,%d %d,%d Q%d,%d %d,%d Z' % (cx - 52, top, cx - 30, top - 12, cx, top - 13, cx + 30, top - 12, cx + 52, top), 'p12-wm'))
    o.append(rect(14, top, 412, bot - top, 'dg-frame'))
    o.append(text(cx, top + 22, T('מתכת ריתוך', 'weld metal'), 'dg-lab dark', 'middle'))
    for i, (x0, x1) in enumerate(zip([50, 70, 95, 115], [70, 95, 115, 140])):
        xm = cx + (x0 + x1) / 2
        o.append(circ(xm, top + 12, 7, 'p12-num') + text(xm, top + 16, str(i + 1), 'p12-numt', 'middle'))
    o.append(text(380, top + 54, T('מתכת בסיס', 'base metal'), 'dg-lab dark', 'middle'))
    # peak temperature graph
    gy0, gy1, gx0, gx1 = 168, 298, cx, 426
    o.append(line(gx0, gy1, gx1, gy1, 'dg-frame') + line(gx0, gy0 - 8, gx0, gy1, 'dg-frame'))
    levels = [(186, T('סולידוס', 'solidus')), (214, T('גדילת גרעינים', 'grain growth')), (242, 'Ac3'), (266, 'Ac1')]
    for y, lab in levels:
        o.append(line(gx0, y, gx1, y, 'dg-dash') + text(gx0 - 4, y + 4, lab, 'dg-ax', 'end'))
    xs = np.array([cx + 10, cx + 30, cx + 50, cx + 70, cx + 95, cx + 115, cx + 140, cx + 200, gx1 - cx + cx])
    ys = np.array([168, 175, 186, 214, 242, 266, 280, 292, 295])
    xx = np.linspace(xs[0], xs[-1], 120)
    yy = np.interp(xx, xs, ys)
    yy = np.convolve(np.pad(yy, 4, mode='edge'), np.ones(9) / 9, mode='valid')
    o.append(poly(list(zip(xx, yy)), 'p12-curve'))
    for x0 in (50, 70, 95, 115, 140):
        o.append(line(cx + x0, top + 2, cx + x0, gy1, 'p12-guide'))
    o.append(text(gx1, gy1 + 14, T('המרחק ממרכז התפר', 'distance from the weld centre'), 'dg-ax', 'end'))
    o.append(text(gx0 + 4, gy0 - 12, T('טמפרטורת שיא', 'peak temperature'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def pwht_fig():
    o = [svg_open(440, 250, 'pwht', T('מחזור טיפול חום אחרי ריתוך לפי ⁦ASME VIII UCS-56⁩', 'PWHT cycle per ASME VIII UCS-56'))]
    x0, x1, y0, y1 = 52, 420, 214, 22
    X = lambda h: x0 + h / 7.0 * (x1 - x0)
    Y = lambda c: y0 - c / 700.0 * (y0 - y1)
    for c in (0, 200, 425, 595):
        o.append(line(x0, Y(c), x1, Y(c), 'dg-grid') + text(x0 - 5, Y(c) + 4, str(c), 'dg-ax', 'end'))
    for h in range(0, 8):
        o.append(text(X(h), y0 + 14, str(h), 'dg-ax', 'middle'))
    o.append(line(x0, y0, x1, y0, 'dg-frame') + line(x0, y0, x0, y1, 'dg-frame'))
    t_up = (595 - 425) / 111.0
    t_dn = (595 - 425) / 139.0
    pts = [(0, 425), (t_up, 595), (t_up + 2, 595), (t_up + 2 + t_dn, 425)]
    o.append(poly([(X(h), Y(c)) for h, c in pts], 'p12-curve'))
    xs = np.linspace(t_up + 2 + t_dn, 7, 30)
    o.append(poly([(X(h), Y(425 * math.exp(-(h - xs[0]) / 1.6) + 25 * (1 - math.exp(-(h - xs[0]) / 1.6)))) for h in xs], 'p12-air'))
    o.append(text(X(t_up / 2) - 8, Y(520), T('עד ⁦111°C/h⁩', '≤ 111 °C/h'), 'dg-lab', 'end'))
    o.append(text(X(t_up + 1), Y(595) - 7, T('החזקה ⁦2⁩ שעות', 'hold 2 h'), 'dg-lab', 'middle'))
    o.append(text(X(t_up + 2 + t_dn / 2) + 10, Y(520), T('עד ⁦139°C/h⁩', '≤ 139 °C/h')))
    o.append(text(X(5.9), Y(300), T('אוויר שקט', 'still air'), 'dg-lab', 'middle'))
    o.append(text(x1, y0 + 30, T('זמן (שעות)', 'time (h)'), 'dg-ax', 'end'))
    o.append(text(x0 - 40, y1 - 8, '°C', 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- plug, slot, seam, back weld
def ref_line(y, tx, ty, x0=92, x1=146):
    """ISO 2553 reference line: solid line, dashed line under it, and the arrow from its left end to the joint (tx, ty)."""
    return arrow(x0, y, tx, ty, 'p12-sym') + line(x0, y, x1, y, 'p12-sym') + line(x0, y + 5, x1, y + 5, 'p12-symd')


def plug_mini():
    b = [rect(8, 50, 134, 14, 'p12-metal2'), rect(8, 36, 50, 14, 'p12-metal'), rect(92, 36, 50, 14, 'p12-metal'),
         path('M58,36 L92,36 L92,50 L58,50 Z', 'p12-weld'), path('M58,36 Q75,30 92,36', 'p12-weld'),
         ref_line(14, 76, 31), path('M111,14 L111,4 L127,4 L127,14', 'p12-symshape'), text(75, 90, T('חתך', 'section'), 'dg-ax', 'middle')]
    return mini(150, 100, ''.join(b))


def slot_mini():
    b = [rect(10, 34, 130, 50, 'p12-metal2'), rect(22, 26, 106, 50, 'p12-metal'), rect(44, 44, 62, 14, 'p12-weld', 7),
         ref_line(8, 80, 45), path('M111,8 L111,-2 L127,-2 L127,8', 'p12-symshape'), text(75, 96, T('מבט מלמעלה', 'top view'), 'dg-ax', 'middle')]
    return mini(150, 100, '<g transform="translate(0,4)">' + ''.join(b) + '</g>')


def seam_mini():
    b = [rect(10, 40, 130, 34, 'p12-metal2'), rect(10, 30, 130, 34, 'p12-metal')]
    for i in range(9):
        b.append(ell(26 + i * 12.5, 47, 8, 6, 'p12-nugget'))
    b += [ref_line(10, 82, 41), circ(119, 10, 7, 'p12-symshape'), line(107, 8, 131, 8, 'p12-sym'), line(107, 12, 131, 12, 'p12-sym'),
          text(75, 92, T('מבט מלמעלה', 'top view'), 'dg-ax', 'middle')]
    return mini(150, 100, ''.join(b))


def back_mini():
    b = [poly([(8, 40), (66, 40), (72, 66), (8, 66)], 'p12-metal', True), poly([(142, 40), (84, 40), (78, 66), (142, 66)], 'p12-metal', True),
         poly([(66, 40), (84, 40), (78, 66), (72, 66)], 'p12-weld', True), path('M60,40 Q75,33 90,40', 'p12-weld'),
         path('M66,66 Q75,76 84,66 Z', 'p12-back'),
         ref_line(12, 77, 34), path('M112,4 L119,12 L126,4', 'p12-symshape'), path('M112,17 Q119,26 126,17', 'p12-symshape'),
         text(75, 96, T('מכאן ⁦V⁩, מהגב תפר נוסף', 'V here, run behind'), 'dg-ax', 'middle')]
    return mini(150, 100, ''.join(b))


# ---------------------------------------------------------------- defects
def defects_fig():
    o = [svg_open(440, 170, 'wdef', T('חתירה בשולי התפר, נקבוביות וסדק מימן', 'Undercut, porosity and hydrogen cracking'))]
    # 1 undercut on a butt weld cap
    o.append(rect(8, 70, 128, 34, 'm-work'))
    o.append(path('M42,70 Q72,52 102,70 Z', 'p12-weld'))
    o.append(path('M36,70 Q39,78 43,70 Z', 'p12-cut') + path('M101,70 Q105,78 108,70 Z', 'p12-cut'))
    o.append(lead(39, 74, 30, 46) + lead(105, 74, 114, 46) + text(72, 40, T('חריץ בשולי התפר', 'groove at the toes'), 'dg-lab', 'middle'))
    o.append(text(72, 128, T('חתירה', 'undercut'), 'dg-name', 'middle'))
    # 2 porosity
    o.append(rect(156, 70, 128, 34, 'm-work'))
    o.append(path('M182,70 Q220,46 258,70 L252,92 Q220,100 188,92 Z', 'p12-weld'))
    for x, y, r in ((198, 70, 2.6), (212, 80, 2), (226, 66, 3), (238, 84, 2.2), (220, 90, 1.8), (246, 72, 2.4), (206, 62, 1.6)):
        o.append(circ(x, y, r, 'p12-pore'))
    o.append(lead(226, 66, 238, 40) + text(220, 34, T('חללי גז שנכלאו', 'trapped gas'), 'dg-lab', 'middle'))
    o.append(text(220, 128, T('נקבוביות', 'porosity'), 'dg-name', 'middle'))
    # 3 hydrogen crack under a fillet
    o.append(rect(304, 84, 128, 20, 'm-work') + rect(358, 30, 20, 54, 'm-work'))
    o.append(poly([(378, 84), (378, 58), (404, 84)], 'p12-weld', True))
    o.append(path('M404,84 Q394,74 378,60', 'p12-hazl'))
    o.append(poly([(404, 86), (400, 91), (403, 95), (398, 99), (401, 103)], 'p12-crack'))
    o.append(lead(402, 96, 420, 26) + text(432, 20, T('סדק באזור המושפע', 'crack in the HAZ'), 'dg-lab', 'end'))
    o.append(text(368, 128, T('סדק מימן', 'hydrogen crack'), 'dg-name', 'middle'))
    o.append(text(368, 144, T('מופיע גם שעות אחרי הריתוך', 'may appear hours later'), 'dg-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def hic_fig():
    o = [svg_open(400, 200, 'hic4', T('ארבעת התנאים לסדק מימן', 'Four conditions for hydrogen cracking'))]
    o.append(circ(160, 80, 56, 'p12-v1') + circ(240, 80, 56, 'p12-v2') + circ(200, 140, 56, 'p12-v3'))
    o.append(text(130, 64, T('מימן', 'hydrogen'), 'dg-reg', 'middle'))
    o.append(text(272, 64, T('מאמץ מתיחה', 'tensile stress'), 'dg-reg', 'middle'))
    o.append(text(200, 172, T('מבנה קשה ורגיש', 'hard, susceptible'), 'dg-reg', 'middle'))
    o.append(text(200, 106, T('סדק', 'crack'), 'dg-reg bad', 'middle'))
    o.append(rect(338, 40, 12, 96, 'p12-therm', 6) + circ(344, 146, 12, 'p12-thermb') + rect(341, 92, 6, 50, 'p12-thermf'))
    o.append(text(344, 30, T('קרוב לטמפ׳ החדר', 'near room temp.'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- arc blow
def arcblow_fig():
    o = [svg_open(440, 210, 'blow', T('סטיית קשת מגנטית בקצה הלוח', 'Magnetic arc blow at the end of a plate'))]
    py = 140
    o.append(rect(20, py, 340, 26, 'm-work'))
    o.append(path('M60,%d Q60,%d 80,%d L%d,%d' % (py, py - 8, py - 8, 300, py - 8), 'p12-weldl'))
    # field lines crowding ahead of the arc
    for k, (rx, ry) in enumerate(((26, 16), (40, 26), (54, 36))):
        o.append(path('M%s,%s A%s,%s 0 1,1 %s,%s' % (f(316 - rx), f(py - 4), f(rx), f(ry), f(316 + rx), f(py - 4)), 'p12-field'))
    o.append(line(360, py - 50, 360, py + 26, 'p12-edge'))
    o.append(rect(306, 20, 12, 80, 'p12-coat') + rect(309.5, 20, 5, 84, 'p12-core'))
    o.append(path('M312,104 Q300,124 290,%d' % (py - 1), 'p12-arcblow'))
    o.append(line(312, 104, 312, py - 2, 'p12-ghost'))
    # ground clamp at the far left
    o.append(rect(26, py + 26, 30, 10, 'p12-clamp') + line(41, py + 36, 41, 200, 'p12-cable'))
    o.append(text(62, py + 46, T('הארקה', 'work clamp'), 'dg-lab'))
    o.append(lead(372, 86, 396, 70) + text(432, 64, T('קווי השדה נדחסים', 'field lines crowd'), 'dg-lab', 'end') + text(432, 78, T('מול קצה הלוח', 'at the plate end'), 'dg-lab', 'end'))
    o.append(lead(292, 126, 240, 100) + text(236, 98, T('הקשת נדחפת אחורה', 'the arc is pushed back'), 'dg-lab', 'end'))
    o.append(lead(312, 120, 250, 70) + text(246, 68, T('הכיוון הרצוי', 'intended'), 'dg-lab', 'end'))
    o.append(arrow(150, 196, 230, 196))
    o.append(text(146, 199, T('ריתוך לכיוון הקצה', 'welding towards the end'), 'dg-lab', 'end'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- weaving
def weave_fig():
    o = [svg_open(440, 200, 'weave', T('ריתוך בנענוע: תבניות ורוחב', 'Weaving: patterns and width'))]
    rows = [(40, T('קו ישר (בלי נענוע)', 'stringer (no weave)'), 'str'), (100, T('זיגזג', 'zigzag'), 'zig'), (160, T('סהר', 'crescent'), 'cre')]
    for y, lab, kind in rows:
        w = 6 if kind == 'str' else 18
        o.append(rect(110, y - w - 4, 280, 2 * w + 8, 'p12-beadtop', w + 4))
        if kind == 'str':
            o.append(line(116, y, 382, y, 'p12-path'))
        elif kind == 'zig':
            pts = [(116 + i * 13.3, y + (w if i % 2 else -w)) for i in range(21)]
            o.append(poly(pts, 'p12-path'))
        else:
            d = 'M116,%s' % f(y - w)
            for i in range(19):
                xa = 116 + i * 14
                d += ' Q%s,%s %s,%s' % (f(xa + 18), f(y), f(xa + 14), f(y + (w if i % 2 == 0 else -w)))
            o.append(path(d, 'p12-path'))
        o.append(arrow(392, y, 406, y))
        o.append(text(104, y + 4, lab, 'dg-lab', 'end'))
    o.append(line(416, 100 - 22, 416, 100 + 22, 'p12-dim0') + arrow(416, 100, 416, 79, 'p12-dim') + arrow(416, 100, 416, 121, 'p12-dim'))
    o.append(text(422, 104, 'W'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- back purging
def purge_fig():
    o = [svg_open(440, 200, 'purge', T('מיגון שורש בגז בצינור', 'Back purging inside a pipe'))]
    yt, yb = 50, 150
    o.append(rect(20, yt - 14, 400, 14, 'p12-metal') + rect(20, yb, 400, 14, 'p12-metal'))
    for y0, sgn in ((yt - 14, 1), (yb, -1)):
        o.append(rect(212, y0, 16, 14, 'p12-gapfill'))
    o.append(poly([(206, yt - 14), (234, yt - 14), (224, yt), (216, yt)], 'p12-weld', True))
    o.append(poly([(206, yb + 14), (234, yb + 14), (224, yb), (216, yb)], 'p12-weld', True))
    o.append(rect(118, yt, 222, yb - yt, 'p12-ar'))
    o.append(rect(108, yt + 2, 12, yb - yt - 4, 'p12-dam', 4) + rect(338, yt + 2, 12, yb - yt - 4, 'p12-dam', 4))
    o.append(line(30, 112, 116, 112, 'p12-hose') + arrow(60, 112, 140, 112, 'p12-gasa'))
    o.append(circ(344, 82, 3.5, 'p12-vent') + arrow(350, 82, 392, 82, 'p12-gasa'))
    o.append(rect(388, 96, 38, 24, 'p12-meter', 4) + text(407, 112, 'O₂', 'p12-numt', 'middle') + line(350, 108, 388, 108, 'p12-hose'))
    o.append(text(229, 104, T('ארגון', 'argon'), 'dg-reg', 'middle'))
    o.append(lead(114, 120, 80, 186) + text(76, 190, T('חוסם (סכר)', 'purge dam'), 'dg-lab', 'end'))
    o.append(text(26, 104, T('כניסת גז', 'gas in'), 'dg-lab'))
    o.append(lead(372, 80, 392, 60) + text(432, 56, T('פתח יציאה', 'vent'), 'dg-lab', 'end'))
    o.append(text(407, 136, T('מד חמצן', 'O₂ meter'), 'dg-ax', 'middle'))
    o.append(lead(220, yt - 16, 220, 18) + text(224, 22, T('שורש התפר', 'weld root'), 'dg-lab'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- weld peening
def peen_fig():
    o = [svg_open(420, 200, 'peen', T('ריקוע בשולי תפר פינה', 'Peening at the toe of a fillet weld'))]
    o.append(rect(20, 140, 380, 26, 'm-work') + rect(120, 40, 26, 100, 'm-work'))
    o.append(poly([(146, 140), (146, 96), (196, 140)], 'p12-weld', True))
    o.append(path('M190,140 Q196,146 204,140', 'p12-groove'))
    o.append(path('M176,140 Q196,164 222,140', 'p12-comp'))
    o.append('<g transform="rotate(40 197 132)">' + rect(191, 54, 12, 74, 'p12-tool') + path('M191,128 Q197,140 203,128 Z', 'p12-tool') + '</g>')
    o.append(arrow(276, 58, 246, 86))
    o.append(text(282, 56, T('מכות חוזרות', 'repeated blows')))
    o.append(lead(214, 150, 290, 178) + text(294, 182, T('שכבה בלחיצה', 'compressive layer')))
    o.append(lead(198, 143, 110, 186) + text(106, 190, T('השוליים המעוגלים', 'rounded toe'), 'dg-lab', 'end'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- soldering
def solder_fig():
    o = [svg_open(440, 236, 'solder', T('הלחמה רכה בחיבור קפילרי, וסולם הטמפרטורות', 'Soldering a capillary joint, and the temperature scale'))]
    o.append(rect(20, 40, 220, 10, 'p12-cu') + rect(20, 90, 220, 10, 'p12-cu'))              # tube walls
    o.append(rect(130, 27, 150, 10, 'p12-cu2') + rect(130, 103, 150, 10, 'p12-cu2'))         # fitting walls, 3 units out
    o.append(rect(130, 37, 110, 3, 'p12-solder') + rect(130, 100, 110, 3, 'p12-solder'))     # the capillary gap, filled
    o.append(path('M130,37 L130,27 Q125,37 116,40 L130,40 Z', 'p12-solder') + path('M130,103 L130,113 Q125,103 116,100 L130,100 Z', 'p12-solder'))
    o.append(lead(190, 38.5, 300, 64) + text(304, 67, T('הבדיל ממלא את המרווח', 'solder fills the gap')))
    o.append(lead(122, 37, 104, 17) + text(8, 16, T('רצועת בדיל (פילט)', 'solder fillet')))
    o.append(text(80, 76, T('צינור', 'tube'), 'dg-lab', 'middle') + text(266, 21, T('מחבר', 'fitting'), 'dg-lab', 'middle'))
    # temperature scale
    x0, x1, y = 30, 410, 170
    X = lambda c: x0 + c / 1200.0 * (x1 - x0)
    o.append(rect(X(0), y, X(450) - X(0), 14, 'p12-band1') + rect(X(450), y, X(1082) - X(450), 14, 'p12-band2') + rect(X(1082), y, X(1200) - X(1082), 14, 'p12-band3'))
    for c in (0, 450, 1082):
        o.append(line(X(c), y - 4, X(c), y + 18, 'dg-frame') + text(X(c), y + 32, '%d°C' % c, 'dg-ax', 'middle'))
    o.append(text((X(0) + X(450)) / 2, y - 8, T('הלחמה רכה', 'soldering'), 'dg-lab', 'middle'))
    o.append(text((X(450) + X(1082)) / 2, y - 8, T('הלחמה קשה', 'brazing'), 'dg-lab', 'middle'))
    o.append(text(X(1082) + 4, y - 8, T('ריתוך', 'welding'), 'dg-lab'))
    o.append(text(X(1082), y + 46, T('נחושת נמסה', 'copper melts'), 'dg-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- distortion
def dist_minis():
    def m(body, he, en, note_he, note_en):
        return (mini(150, 100, body), T(he, en), T(note_he, note_en))
    long_ = (rect(12, 40, 126, 34, 'p12-ghostr') + rect(22, 40, 106, 34, 'm-work') + line(22, 57, 128, 57, 'p12-weldline') +
             arrow(14, 88, 24, 88, 'p12-dim') + arrow(136, 88, 126, 88, 'p12-dim'))
    trans = (rect(10, 30, 60, 50, 'p12-ghostr') + rect(80, 30, 60, 50, 'p12-ghostr') + rect(16, 30, 58, 50, 'm-work') + rect(76, 30, 58, 50, 'm-work') +
             line(75, 30, 75, 80, 'p12-weldline') + arrow(10, 90, 20, 90, 'p12-dim') + arrow(140, 90, 130, 90, 'p12-dim'))
    ang = (line(8, 62, 142, 62, 'p12-ghost') + poly([(8, 72), (68, 58), (70, 66), (10, 80)], 'm-work', True) + poly([(142, 72), (82, 58), (80, 66), (140, 80)], 'm-work', True) +
           poly([(68, 58), (82, 58), (80, 66), (70, 66)], 'p12-weld', True))
    bow = (path('M10,40 L140,40', 'p12-ghost') + path('M10,52 Q75,30 140,52 L140,62 Q75,40 10,62 Z', 'm-work') + path('M10,52 Q75,30 140,52', 'p12-weldline'))
    return grid([
        m(long_, 'כיווץ לאורך', 'Longitudinal shrinkage', 'התפר מתקצר לאורכו ומקצר את החלק.', 'The weld shortens along its length and shortens the part.'),
        m(trans, 'כיווץ לרוחב', 'Transverse shrinkage', 'הלוחות נמשכים זה לזה, בניצב לתפר.', 'The plates are pulled together, across the weld.'),
        m(ang, 'עיוות זוויתי', 'Angular distortion', 'יותר מתכת בצד אחד: הלוחות מסתובבים סביב התפר.', 'More metal on one side: the plates rotate about the weld.'),
        m(bow, 'כיפוף (קשת)', 'Bowing', 'תפר רחוק מציר הכפיפה של הקורה מכופף אותה.', 'A weld far from the neutral axis of a beam bends it.')])


# ---------------------------------------------------------------- the tab
TWI_MMA = 'https://twi-global.com/technical-knowledge/job-knowledge/the-manual-metal-arc-process-mma-welding-002'
TWI_TIG = 'https://twi-global.com/technical-knowledge/job-knowledge/tungsten-inert-gas-tig-or-gta-welding-006'
TWI_FC = 'https://www.twi-global.com/technical-knowledge/faqs/flux-cored-arc-welding-fcaw'
TWI_SAW = 'https://www.twi-global.com/technical-knowledge/job-knowledge/submerged-arc-welding-process-005'


def wld_cards():
    h = []
    h.append(card(T('ארבעה תהליכי קשת בחתך', 'Four arc processes in section'),
        p('ההבדל בין התהליכים הוא איך מגינים על האמבט מהאוויר ומה נמס. באלקטרודה מצופה הציפוי נשרף ונותן גז וסיגים.', 'The processes differ in how the pool is shielded from the air and what melts. With a coated electrode the coating burns and gives gas and slag.') +
        proc_smaw() +
        p('ב-⁦TIG⁩ האלקטרודה מטונגסטן לא נמסה, גז אינרטי מגן על האמבט, ואת חומר המילוי מוסיפים במוט נפרד. אין סיגים.', 'In TIG the tungsten electrode does not melt, an inert gas shields the pool, and filler is added from a separate rod. There is no slag.') +
        proc_tig() +
        p('בתיל עם ליבת פלוקס התיל הוא צינור מלא פלוקס. בסוג ⁦G⁩ מוסיפים גז מגן מבחוץ, ובסוג ⁦S⁩ הפלוקס מייצר את כל הגז לבד.', 'In flux-cored welding the wire is a tube filled with flux. The G type adds external shielding gas; in the S type the flux makes all the gas itself.') +
        proc_fcaw() +
        p('בקשת שקועה הקשת בוערת מתחת לשכבת פלוקס גרגרי ולא נראית. מה שלא נמס נאסף וחוזר לשימוש. בגלל האמבט הנוזלי מרתכים בעיקר במנח שטוח.', 'In submerged arc welding the arc burns under a layer of granular flux and is not visible. Unmelted flux is collected and reused. Because the pool is fluid, welding is mainly in the flat position.') +
        proc_saw() +
        src(a(TWI_MMA, T('⁦TWI⁩, אלקטרודה מצופה', 'TWI, MMA')) + '; ' + a(TWI_TIG, '⁦TWI⁩, TIG') + '; ' + a(TWI_FC, T('⁦TWI⁩, תיל עם ליבת פלוקס', 'TWI, FCAW')) + '; ' + a('https://www.aws.org/magazines-and-media/welding-digest/wd-dec-2025--flux-cored-arc-welding--principles-applications-and-common-challenges', T('⁦AWS⁩, סוגי ⁦FCAW-S⁩ ו-⁦FCAW-G⁩', 'AWS, FCAW-S and FCAW-G')) + '; ' + a(TWI_SAW, T('⁦TWI⁩, קשת שקועה', 'TWI, SAW')) + '. השרטוטים סכמטיים.',
            a(TWI_MMA, 'TWI, MMA') + '; ' + a(TWI_TIG, 'TWI, TIG') + '; ' + a(TWI_FC, 'TWI, FCAW') + '; ' + a('https://www.aws.org/magazines-and-media/welding-digest/wd-dec-2025--flux-cored-arc-welding--principles-applications-and-common-challenges', 'AWS, FCAW-S and FCAW-G') + '; ' + a(TWI_SAW, 'TWI, SAW') + '. The drawings are schematic.')))
    h.append(card(T('בליטת תיל ומרחק צינורית המגע', 'Electrode stick-out and contact-tip distance'), stickout_fig() +
        p('בליטת התיל היא אורך התיל מקצה צינורית המגע עד תחילת הקשת. הזרם עובר בקטע הזה ומחמם אותו, ולכן בליטה ארוכה יותר מגדילה את קצב ההתכה ומשנה את הקשת.', 'Stick-out is the length of wire from the end of the contact tip to the start of the arc. The current heats this length, so a longer stick-out raises the burn-off rate and changes the arc.') +
        p('דוגמה לערכים ב-⁦MIG/MAG⁩: בהעברה בקצר בערך ⁦10–12⁩ מ"מ, ובהעברת ריסוס או פולס בערך ⁦19–25⁩ מ"מ. הערך המחייב הוא זה שב-⁦WPS⁩.', 'Example values in MIG/MAG: about 10–12 mm for short-circuit transfer and about 19–25 mm for spray or pulsed transfer. The binding value is the one in the WPS.') +
        src(a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10384291', T('פטנט ⁦US10384291⁩: הגדרות והטווחים', 'patent US10384291: definitions and ranges')) + '; ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/equipment-for-submerged-arc-welding-016', T('⁦TWI⁩: קצב ההתכה עולה עם הבליטה', 'TWI: burn-off rises with stick-out')) + '.',
            a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10384291', 'patent US10384291: definitions and ranges') + '; ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/equipment-for-submerged-arc-welding-016', 'TWI: burn-off rises with stick-out') + '.')))
    XU = a('https://link.springer.com/content/pdf/10.1007/s11661-017-4306-4.pdf', T('⁦Xu⁩ ועמיתים, ⁦Metall. Mater. Trans. A⁩ 2017', 'Xu et al., Metall. Mater. Trans. A 2017'))
    h.append(card(T('האזור המושפע מחום', 'Heat-affected zone'), haz_fig() +
        p('האזור המושפע מחום הוא מתכת הבסיס שלא נמסה, אבל החום שינה את המבנה שלה. מה שקובע את המבנה בכל נקודה הוא טמפרטורת השיא שהגיעה אליה.', 'The heat-affected zone is base metal that did not melt but whose structure the heat changed. What decides the structure at each point is the peak temperature it reached.') +
        grid([('', T('1. גרעין גס', '1. Coarse grain'), T('צמוד לקו ההתכה, שיא הרבה מעל ⁦Ac3⁩. גרעיני אוסטניט גדלים, והמקום נוטה להיות קשה ופריך.', 'Next to the fusion line, peak far above Ac3. Austenite grains grow, and the region tends to be hard and brittle.')),
              ('', T('2. גרעין עדין', '2. Fine grain'), T('שיא קצת מעל ⁦Ac3⁩. המבנה עובר שינוי מלא אבל הגרעינים נשארים קטנים.', 'Peak just above Ac3. The structure transforms fully but the grains stay small.')),
              ('', T('3. בין־קריטי', '3. Intercritical'), T('שיא בין ⁦Ac1⁩ ל-⁦Ac3⁩. רק חלק מהמבנה הופך לאוסטניט.', 'Peak between Ac1 and Ac3. Only part of the structure turns to austenite.')),
              ('', T('4. תת־קריטי', '4. Subcritical'), T('שיא מתחת ל-⁦Ac1⁩. אין שינוי פאזה, אבל קרבידים מתגבשים ופלדה מוקשית יכולה להתרכך.', 'Peak below Ac1. No phase change, but carbides coarsen and a hardened steel can soften.'))]) +
        src(XU + ' (ההגדרות לפי טמפרטורת השיא); ' + a('https://link.springer.com/article/10.1007/s00170-025-16060-2', T('מחקר על ⁦S960MC⁩: התרככות באזורים 3 ו-4', 'S960MC study: softening in zones 3 and 4')) + '. השרטוט סכמטי ואין בו ערכי טמפרטורה: ⁦Ac1⁩ ו-⁦Ac3⁩ תלויים בהרכב הפלדה.',
            XU + ' (definitions by peak temperature); ' + a('https://link.springer.com/article/10.1007/s00170-025-16060-2', 'S960MC study: softening in zones 3 and 4') + '. The drawing is schematic and has no temperature values: Ac1 and Ac3 depend on the steel composition.')))
    UCS = a('https://www.scribd.com/presentation/100010374/API-Courses', T('קורס ⁦API⁩, ⁦UCS-56⁩ ל-⁦P-No. 1⁩', 'API course, UCS-56 for P-No. 1'))
    h.append(card(T('טיפול חום אחרי ריתוך', 'Post-weld heat treatment'), pwht_fig() +
        p('בטיפול חום אחרי ריתוך מחממים את החלק לאט, מחזיקים בטמפרטורה ומקררים לאט. המטרה העיקרית בפלדת פחמן היא להוריד מאמצים שיוריים ולהרפות את האזור המושפע מחום.', 'In PWHT the part is heated slowly, held at temperature and cooled slowly. In carbon steel the main aim is to lower residual stress and temper the heat-affected zone.') +
        p('הדוגמה בשרטוט: מיכל לחץ מפלדת ⁦P-No. 1⁩ בעובי ⁦50.8⁩ מ"מ (⁦2⁩ אינץ׳). מעל ⁦425°C⁩ קצב החימום עד ⁦222°C⁩ לשעה חלקי העובי באינץ׳, כלומר ⁦111°C⁩ לשעה. החזקה ב-⁦595°C⁩ לפחות, שעה לכל אינץ׳, כלומר ⁦2⁩ שעות. הקירור עד ⁦278°C⁩ לשעה חלקי העובי, כלומר ⁦139°C⁩ לשעה, ומתחת ל-⁦425°C⁩ אפשר לקרר באוויר שקט.', 'The example: a P-No. 1 steel pressure vessel 50.8 mm (2 in) thick. Above 425 °C heating is limited to 222 °C/h divided by the thickness in inches, so 111 °C/h. Hold at 595 °C minimum for one hour per inch, so 2 h. Cooling is limited to 278 °C/h divided by the thickness, so 139 °C/h, and below 425 °C still-air cooling is allowed.') +
        src(UCS + ' (קצב חימום, החזקה של שעה לאינץ׳ עד ⁦2⁩ אינץ׳); ' + a('https://www.scribd.com/document/444611839/4-Heat-treatment-pdf', T('סיכום ⁦UCS-56(d)⁩: קצב קירור', 'UCS-56(d) summary: cooling rate')) + '; ' + a('https://www.scribd.com/document/488793622/PWHT-Operation-pdf', T('⁦1100°F⁩ (⁦595°C⁩)', '1100 °F (595 °C)')) + '. זו דוגמה בלבד: הערכים לחומרים אחרים ולתקנים אחרים שונים, והמחייב הוא נוסח התקן העדכני.',
            UCS + ' (heating rate, one hour per inch up to 2 in); ' + a('https://www.scribd.com/document/444611839/4-Heat-treatment-pdf', 'UCS-56(d) summary: cooling rate') + '; ' + a('https://www.scribd.com/document/488793622/PWHT-Operation-pdf', '1100 °F (595 °C)') + '. This is an example only: other materials and codes differ, and the binding text is the current edition of the code.')))
    h.append(card(T('ריתוך פקק, חריץ מוארך, תפר רציף וריתוך גב', 'Plug, slot, seam and back welds'),
        grid([(plug_mini(), T('ריתוך פקק', 'Plug weld'), T('ממלאים חור עגול בלוח העליון, ומחברים אותו ללוח שמתחת.', 'A round hole in the top plate is filled, joining it to the plate below.')),
              (slot_mini(), T('ריתוך חריץ מוארך', 'Slot weld'), T('אותו רעיון בחריץ מוארך. גם הסמל זהה, וההבדל במידות.', 'The same idea in an elongated slot. The symbol is the same too; the dimensions differ.')),
              (seam_mini(), T('ריתוך תפר רציף', 'Seam weld'), T('ריתוך התנגדות בגלגלים: נקודות חופפות שיוצרות תפר אטום.', 'Resistance welding with wheels: overlapping nuggets that form a tight seam.')),
              (back_mini(), T('ריתוך גב', 'Back and backing weld'), T('תפר בצד השורש. אחרי ריתוך החריץ זה ריתוך גב, ולפניו זה ריתוך תמיכה. הסמל זהה.', 'A run on the root side. After the groove weld it is a back weld; before it, a backing weld. The symbol is the same.'))]) +
        src(a('https://polbanky.github.io/data/welding_symbols(iso2553).pdf', T('סמלי ⁦ISO 2553⁩ והמידות לפקק, חריץ ותפר', 'ISO 2553 symbols and dimensions for plug, slot and seam')) + '; ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/weld-symbols', 'TWI') + '; ' + a('https://app.aws.org/forum/topic_show.pl?pid=257733', T('⁦AWS A3.0⁩: ריתוך גב אחרי, ריתוך תמיכה לפני', 'AWS A3.0: back weld after, backing weld before')) + '. בסמלים הקו המקווקו מראה את הצד השני לפי ⁦ISO⁩.',
            a('https://polbanky.github.io/data/welding_symbols(iso2553).pdf', 'ISO 2553 symbols and dimensions for plug, slot and seam') + '; ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/weld-symbols', 'TWI') + '; ' + a('https://app.aws.org/forum/topic_show.pl?pid=257733', 'AWS A3.0: back weld after, backing weld before') + '. In the symbols the dashed line marks the other side, as in ISO.')))
    h.append(card(T('פגמים: חתירה, נקבוביות וסדק מימן', 'Defects: undercut, porosity and hydrogen cracking'), defects_fig() +
        pp('<b>' + T('חתירה', 'Undercut') + '</b>' + T(': חריץ שנמס בשולי התפר ולא התמלא. הסיבות הנפוצות: זרם גבוה, מהירות גבוהה, זווית אלקטרודה לא נכונה ונענוע רחב מדי.', ': a groove melted at the toe and not filled. Common causes: high current, high travel speed, a wrong electrode angle and too wide a weave.')) +
        pp('<b>' + T('נקבוביות', 'Porosity') + '</b>' + T(': חנקן, חמצן ומימן נספגים באמבט ונכלאים כשהוא קופא. הסיבות: דליפה בקו הגז, זרימת גז לא נכונה, רוח, ולכלוך או לחות על החומר.', ': nitrogen, oxygen and hydrogen dissolve in the pool and are trapped as it freezes. Causes: gas-line leaks, wrong gas flow, draughts, and dirt or moisture on the material.')) +
        hic_fig() +
        pp('<b>' + T('סדק מימן', 'Hydrogen cracking') + '</b>' + T(': נוצר רק כשיש יחד מימן, מבנה קשה ורגיש ומאמץ מתיחה, בטמפרטורה קרובה לטמפרטורת החדר. מספיק לבטל תנאי אחד: אלקטרודות דלות מימן ויבשות, חימום מוקדם, ושמירה על חום אחרי הריתוך כדי שהמימן יצא.', ': forms only when hydrogen, a hard susceptible structure and tensile stress act together, near room temperature. Removing one condition is enough: dry low-hydrogen consumables, preheat, and holding the heat after welding so the hydrogen escapes.')) +
        src(a('https://www.twi-global.com/technical-knowledge/job-knowledge/a-general-review-of-geometric-shape-imperfections-types-and-causes-part-1-067', T('⁦TWI⁩, חתירה', 'TWI, undercut')) + '; ' + a('https://www.slideshare.net/slideshow/welding-imperfections-and-material-inspections-pdf/274920533', T('⁦TWI⁩, סיבות לחתירה', 'TWI, undercut causes')) + '; ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/defects-imperfections-in-welds-porosity-042', T('⁦TWI⁩, נקבוביות', 'TWI, porosity')) + '; ' + a('https://twi-global.com/technical-knowledge/published-papers/evaluation-of-necessary-delay-before-inspection-for-hydrogen-cracks-may-2001', T('⁦TWI⁩, ארבעת התנאים', 'TWI, the four factors')) + '; ' + a('https://twi-global.com/technical-knowledge/job-knowledge/defects-hydrogen-cracks-in-steels-prevention-and-best-practice-046', T('⁦TWI⁩, מניעה', 'TWI, prevention')) + '.',
            a('https://www.twi-global.com/technical-knowledge/job-knowledge/a-general-review-of-geometric-shape-imperfections-types-and-causes-part-1-067', 'TWI, undercut') + '; ' + a('https://www.slideshare.net/slideshow/welding-imperfections-and-material-inspections-pdf/274920533', 'TWI, undercut causes') + '; ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/defects-imperfections-in-welds-porosity-042', 'TWI, porosity') + '; ' + a('https://twi-global.com/technical-knowledge/published-papers/evaluation-of-necessary-delay-before-inspection-for-hydrogen-cracks-may-2001', 'TWI, the four factors') + '; ' + a('https://twi-global.com/technical-knowledge/job-knowledge/defects-hydrogen-cracks-in-steels-prevention-and-best-practice-046', 'TWI, prevention') + '.')))
    h.append(card(T('סטיית קשת מגנטית', 'Magnetic arc blow'), arcblow_fig() +
        p('הזרם בלוח ובקשת יוצר שדה מגנטי. כשהשדה לא סימטרי, למשל ליד קצה הלוח או ליד ההארקה, הוא דוחף את הקשת הצידה. התופעה קשורה בעיקר לזרם ישר, כי בזרם חילופין השדה מתהפך כל הזמן.', 'The current in the plate and the arc makes a magnetic field. When the field is not symmetric, for example near the end of the plate or near the work clamp, it pushes the arc aside. It is mainly a DC problem, since with AC the field keeps reversing.') +
        p('מה עוזר: לעבור לזרם חילופין באלקטרודה מצופה; לקצר את הקשת; להקטין זרם; להזיז את ההארקה; ריתוכי הצמדה עבים בשני הקצוות; ולרתך הרחק מההארקה כדי להקטין סטייה אחורה.', 'What helps: switch to AC with coated electrodes; shorten the arc; lower the current; move the work clamp; heavy tack welds at both ends; and weld away from the clamp to reduce back blow.') +
        src(a('https://prodcd.lincolnelectric.com/en/Welding-and-Cutting-Resource-Center/Welding-How-Tos/Prevent-Arc-Blow', '⁦Lincoln Electric⁩') + '; ' + a('https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-magnetic-arc-blow', 'TWI') + '; ' + a('https://esab.com/ae/mea_en/esab-university/articles/magnetic-arc-blow-in-welding/', 'ESAB') + '. השרטוט סכמטי.',
            a('https://prodcd.lincolnelectric.com/en/Welding-and-Cutting-Resource-Center/Welding-How-Tos/Prevent-Arc-Blow', 'Lincoln Electric') + '; ' + a('https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-magnetic-arc-blow', 'TWI') + '; ' + a('https://esab.com/ae/mea_en/esab-university/articles/magnetic-arc-blow-in-welding/', 'ESAB') + '. The drawing is schematic.')))
    h.append(card(T('ריתוך בנענוע', 'Weaving'), weave_fig() +
        p('בנענוע מזיזים את האלקטרודה מצד לצד תוך כדי התקדמות, כדי לקבל תפר רחב יותר. נענוע רחב מאט את ההתקדמות ומגדיל את הספק החום, ולכן ב-⁦WPS⁩ מגבילים את הרוחב ⁦W⁩.', 'In weaving the electrode moves side to side while travelling, to make a wider bead. A wide weave slows travel and raises heat input, so a WPS limits the width W.') +
        p('אין גבול אחד שמחייב בכל התקנים. מגבלה נפוצה ב-⁦WPS⁩ לאלקטרודה מצופה היא עד ⁦3⁩ פעמים קוטר מוט הליבה (בלי הציפוי). ב-⁦ASME⁩ חלק ⁦I⁩, לתיקוני ריתוך, רוחב התפר עד ⁦4⁩ פעמים קוטר הליבה.', 'No single limit binds in every code. A common WPS limit for coated electrodes is 3 times the core-rod diameter (without the coating). ASME Section I, for repair welds, limits the bead width to 4 times the core diameter.') +
        src(a('https://www.thefabricator.com/thewelder/article/arcwelding/determining-weave-bead-width', T('⁦The Fabricator⁩: אין גבול ישיר ב-⁦D1.1⁩', 'The Fabricator: no direct limit in D1.1')) + '; ' + a('https://app.aws.org/forum/topic_show.pl?tid=39349', T('פורום ⁦AWS⁩: ⁦ASME I PW-40.3.4(d)⁩ ופי ⁦3⁩ במוט הליבה', 'AWS forum: ASME I PW-40.3.4(d) and 3× the core rod')) + '; ' + a('https://app.aws.org/forum/topic_show.pl?pid=164130', T('קוטר הליבה בלי הציפוי', 'core diameter without the coating')) + '.',
            a('https://www.thefabricator.com/thewelder/article/arcwelding/determining-weave-bead-width', 'The Fabricator: no direct limit in D1.1') + '; ' + a('https://app.aws.org/forum/topic_show.pl?tid=39349', 'AWS forum: ASME I PW-40.3.4(d) and 3× the core rod') + '; ' + a('https://app.aws.org/forum/topic_show.pl?pid=164130', 'core diameter without the coating') + '.')))
    h.append(card(T('מיגון שורש בגז', 'Back purging'), purge_fig() +
        p('בריתוך נירוסטה, סגסוגות ניקל וטיטניום גם צד השורש חם מספיק כדי להתחמצן. ממלאים את הצינור בגז אינרטי בין שני חוסמים, ומודדים חמצן ביציאה לפני שמתחילים.', 'When welding stainless steel, nickel alloys and titanium, the root side also gets hot enough to oxidise. The pipe is filled with inert gas between two dams, and oxygen is measured at the vent before welding starts.') +
        p('דוגמאות לרמות: בארגון או בהליום עם יותר מ-⁦0.05%⁩ (⁦500 ppm⁩) חמצן התפר מתחמצן ומשנה צבע; בטיטניום ממליצים על פחות מ-⁦20 ppm⁩. חמצון השורש בנירוסטה מוריד את עמידות הקורוזיה.', 'Example levels: in argon or helium with more than 0.05% (500 ppm) oxygen the weld oxidises and discolours; for titanium under 20 ppm is recommended. Root oxidation in stainless steel lowers corrosion resistance.') +
        src(W('Weld_purging') + '; ' + a('https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-heat-tint-and-how-do-i-avoid-it-during-welding-of-stainless-steels', T('⁦TWI⁩, חמצון השורש', 'TWI, heat tint')) + '; ' + a('https://www.scribd.com/document/346631332/purging-pdf', T('מדריך מיגון: טיטניום מתחת ל-⁦20 ppm⁩', 'purging guide: titanium below 20 ppm')) + '. הדרישה המחייבת היא זו שב-⁦WPS⁩.',
            W('Weld_purging') + '; ' + a('https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-heat-tint-and-how-do-i-avoid-it-during-welding-of-stainless-steels', 'TWI, heat tint') + '; ' + a('https://www.scribd.com/document/346631332/purging-pdf', 'purging guide: titanium below 20 ppm') + '. The binding requirement is the one in the WPS.')))
    h.append(card(T('ריקוע תפר', 'Weld peening'), peen_fig() +
        p('בריקוע מכים בשולי התפר בכלי פטיש עם קצה מעוגל. המכות מעגלות את השוליים ומשאירות שכבה דחוסה, במקום מאמץ המתיחה השיורי שהריתוך השאיר. כך עולה חוזק העייפות של החיבור.', 'In peening the weld toe is struck with a hammer tool with a rounded tip. The blows round the toe and leave a compressed layer instead of the tensile residual stress the weld left. This raises the fatigue strength of the joint.') +
        src(a('https://acris.aalto.fi/ws/portalfiles/portal/11736573/1_s2.0_S1877705813018997_main.pdf', T('⁦Aalto⁩: ריקוע כשיטה שמחליפה מתיחה בלחיצה', 'Aalto: peening replaces tension with compression')) + '; ' + a('https://www.elsevier.com/books/iiw-recommendations-on-methods-for-improving-the-fatigue-strength-of-welded-joints/unknown/978-1-78242-064-4', T('המלצות ⁦IIW⁩ (⁦Haagensen⁩ ו-⁦Maddox⁩)', 'IIW recommendations (Haagensen and Maddox)')) + '. השרטוט סכמטי.',
            a('https://acris.aalto.fi/ws/portalfiles/portal/11736573/1_s2.0_S1877705813018997_main.pdf', 'Aalto: peening replaces tension with compression') + '; ' + a('https://www.elsevier.com/books/iiw-recommendations-on-methods-for-improving-the-fatigue-strength-of-welded-joints/unknown/978-1-78242-064-4', 'IIW recommendations (Haagensen and Maddox)') + '. The drawing is schematic.')))
    h.append(card(T('הלחמה רכה', 'Soldering'), solder_fig() +
        p('בהלחמה מתכת הבסיס לא נמסה: רק חומר המילוי נמס ונכנס למרווח הצר בכוח הקפילריות. לפי ⁦AWS⁩ הגבול הוא ⁦450°C⁩: מתחתיו זו הלחמה רכה, ומעליו (ומתחת לנקודת ההתכה של הבסיס) זו הלחמה קשה.', 'In soldering the base metal does not melt: only the filler melts and is drawn into the narrow gap by capillarity. Per AWS the boundary is 450 °C: below it is soldering, and above it (and below the base metal\'s melting point) it is brazing.') +
        src(a('https://copper.org/applications/plumbing/techcorner/soldering_brazing_explained.php', T('⁦Copper Development Association⁩: ⁦450°C⁩ ונקודת ההתכה של נחושת', 'Copper Development Association: 450 °C and the melting point of copper')) + '; ' + a('https://www.aws.org/bsmc/page/brazing-q-a', T('⁦AWS⁩, הגדרות', 'AWS, definitions')) + '.',
            a('https://copper.org/applications/plumbing/techcorner/soldering_brazing_explained.php', 'Copper Development Association: 450 °C and the melting point of copper') + '; ' + a('https://www.aws.org/bsmc/page/brazing-q-a', 'AWS, definitions') + '.')))
    h.append(card(T('עיוות ריתוך', 'Welding distortion'),
        p('המתכת שליד התפר מתחממת, מתפשטת ונלחצת על ידי המתכת הקרה מסביב. כשהיא מתקררת היא מתכווצת, והחלק מתעוות. ככל שיש יותר מתכת ריתוך, העיוות גדול יותר.', 'The metal next to the weld heats, expands and is held by the cold metal around it. As it cools it contracts and the part distorts. The more weld metal, the larger the distortion.') +
        dist_minis() +
        p('מה עוזר: פחות מתכת ריתוך (בלי ריתוך יתר), ריתוך משני הצדדים, ריתוכי הצמדה, מקבעים, וכיפוף מוקדם בכיוון ההפוך לעיוות הצפוי.', 'What helps: less weld metal (no over-welding), welding from both sides, tack welds, clamping, and presetting the parts opposite to the expected distortion.') +
        src(a('https://www.twi-global.com/technical-knowledge/job-knowledge/distortion-types-and-causes-033', T('⁦TWI⁩, סוגי עיוות', 'TWI, distortion types')) + '; ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/distortion-prevention-by-design-034', T('⁦TWI⁩, מניעה בתכנון', 'TWI, prevention by design')) + '; ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/distortion-control-prevention-by-fabrication-techniques-036', T('⁦TWI⁩, מניעה בייצור', 'TWI, prevention in fabrication')) + '.',
            a('https://www.twi-global.com/technical-knowledge/job-knowledge/distortion-types-and-causes-033', 'TWI, distortion types') + '; ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/distortion-prevention-by-design-034', 'TWI, prevention by design') + '; ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/distortion-control-prevention-by-fabrication-techniques-036', 'TWI, prevention in fabrication') + '.')))
    DIL = a('https://service.dillinger.de/d/en/e-service/tools/welding/help/embed_index.shtml', T('⁦Dillinger⁩, לפי שיטה ⁦B⁩ של ⁦EN 1011-2⁩', 'Dillinger, after EN 1011-2 method B'))
    h.append(ex_card('preheat-ex', T('דוגמה פתורה: טמפרטורת חימום מוקדם', 'Worked example: preheat temperature'),
        p('חימום מוקדם מאט את הקירור ונותן למימן זמן לצאת, וכך מונע סדקי מימן. בשיטה ⁦B⁩ של ⁦EN 1011-2⁩ מחשבים אותו מהרכב הפלדה (⁦CET⁩), מעובי הלוח, מתכולת המימן בתפר ומהספק החום.', 'Preheat slows cooling and gives hydrogen time to escape, which prevents hydrogen cracking. EN 1011-2 method B computes it from the steel composition (CET), the plate thickness, the weld hydrogen content and the heat input.'),
        [inp('⁦C⁩ (%)', 'C (%)', 'c', '0.15', 0.01, 0), inp('⁦Mn⁩ (%)', 'Mn (%)', 'mn', '1.40', 0.01, 0), inp('⁦Mo⁩ (%)', 'Mo (%)', 'mo', '0.02', 0.01, 0),
         inp('⁦Cr⁩ (%)', 'Cr (%)', 'cr', '0.10', 0.01, 0), inp('⁦Cu⁩ (%)', 'Cu (%)', 'cu', '0.15', 0.01, 0), inp('⁦Ni⁩ (%)', 'Ni (%)', 'ni', '0.10', 0.01, 0),
         inp('עובי הלוח ⁦d⁩ (מ"מ)', 'Plate thickness d (mm)', 'd', '40', 1, 1), inp('מימן בתפר ⁦HD⁩ (⁦ml/100g⁩)', 'Weld hydrogen HD (ml/100 g)', 'hd', '5', 0.5, 0.5),
         inp('הספק חום ⁦Q⁩ (⁦kJ/mm⁩)', 'Heat input Q (kJ/mm)', 'q', '1.5', 0.1, 0.1)],
        src('⁦CET = C + (Mn+Mo)/10 + (Cr+Cu)/20 + Ni/40⁩ ו-⁦Tp = 697·CET + 160·tanh(d/35) + 62·HD^0.35 + (53·CET − 32)·Q − 328⁩ (°C), עם תחום התוקף ⁦CET 0.2–0.5%⁩, ⁦d 10–90⁩ מ"מ, ⁦HD 1–20⁩, ⁦Q 0.5–4.0⁩, לפי ' + DIL + '; ההשוואה בין השיטות ב-' + a('https://standards.iteh.ai/catalog/standards/iso/35f233b5-e002-4eec-9baa-d3e9ded424d0/iso-tr-17844-2004', '⁦ISO/TR 17844⁩') + '. ההרכב והנתונים הם ערכי הדגמה, והמחייב הוא ה-⁦WPS⁩ המאושר.',
            'CET = C + (Mn+Mo)/10 + (Cr+Cu)/20 + Ni/40 and Tp = 697·CET + 160·tanh(d/35) + 62·HD^0.35 + (53·CET − 32)·Q − 328 (°C), valid for CET 0.2–0.5%, d 10–90 mm, HD 1–20, Q 0.5–4.0, per ' + DIL + '; the methods are compared in ' + a('https://standards.iteh.ai/catalog/standards/iso/35f233b5-e002-4eec-9baa-d3e9ded424d0/iso-tr-17844-2004', 'ISO/TR 17844') + '. The composition and data are demo values; the approved WPS governs.')))
    return h


def wld_extra_figs():
    return CSS12 + B.svg_text_fix(''.join(wld_cards()[:-1]))


def wld_extra_ex():
    return B.svg_text_fix(wld_cards()[-1])


CSS12 = '''<style>
.p12-pool{fill:var(--orange);stroke:var(--text);stroke-width:.6}.p12-weld{fill:#c9a640;stroke:var(--text);stroke-width:.8}.p12-fuse{fill:none;stroke:var(--muted);stroke-width:.8;stroke-dasharray:3 2}
.p12-slag{fill:#5a4a32;stroke:var(--text);stroke-width:.6}.p12-gas{fill:var(--blue);fill-opacity:.08;stroke:var(--blue);stroke-width:1.2;stroke-dasharray:4 3}
.p12-arc{fill:#ffe9a8;stroke:var(--orange);stroke-width:1}.p12-archid{fill:#ffe9a8;fill-opacity:.55;stroke:var(--orange);stroke-width:1;stroke-dasharray:3 2}
.p12-coat{fill:#d8cfb8;stroke:var(--text);stroke-width:.8}.p12-core{fill:#7d8896;stroke:var(--text);stroke-width:.6}
.p12-cup{fill:#e7dccb;stroke:var(--text);stroke-width:1}.p12-w{fill:#9aa3ad;stroke:var(--text);stroke-width:.8}.p12-rod{stroke:#b8c2cf;stroke-width:4;stroke-linecap:round}
.p12-flow{stroke:var(--blue);stroke-width:1.2;stroke-dasharray:4 3}.p12-flowd{stroke:var(--blue);stroke-width:1.1;stroke-dasharray:2 3}
.p12-wall{stroke:var(--text);stroke-width:3;stroke-linecap:round}.p12-tip{fill:#c97a2b;stroke:var(--text);stroke-width:.8}.p12-wire{fill:#b8c2cf;stroke:var(--text);stroke-width:.6}
.p12-fluxcore{stroke:#5a4a32;stroke-width:1.4;stroke-dasharray:2 1.5}.p12-flux{fill:#d9c79a;stroke:var(--text);stroke-width:.8}.p12-grain{fill:#8a7444}
.p12-tube{stroke:var(--text);stroke-width:1.4}.p12-lead{stroke:var(--muted);stroke-width:.9}
.p12-dim{stroke:var(--text);stroke-width:1.1}.p12-dimh{fill:var(--text)}.p12-dim0{stroke:var(--muted);stroke-width:.8}
.p12-base{fill:#c9cfd6}.p12-z4{fill:#b9b39a}.p12-z3{fill:#c3a978}.p12-z2{fill:#cf9b5e}.p12-z1{fill:#b8723d}.p12-wm{fill:#e0b84f;stroke:var(--text);stroke-width:.8}
.p12-num{fill:var(--card);stroke:var(--text);stroke-width:1}.dg .p12-numt{font-size:10.5px;font-weight:800;fill:var(--text)}
.p12-curve{fill:none;stroke:var(--orange);stroke-width:2.4}.p12-air{fill:none;stroke:var(--orange);stroke-width:2;stroke-dasharray:5 4}.p12-guide{stroke:var(--muted);stroke-width:.7;stroke-dasharray:2 3}
.p12-metal{fill:#9aa7b6;stroke:var(--text);stroke-width:.8}.p12-metal2{fill:#b8c2cf;stroke:var(--text);stroke-width:.8}
.p12-sym{stroke:var(--text);stroke-width:1.2}.p12-symh{fill:var(--text)}.p12-symd{stroke:var(--text);stroke-width:1;stroke-dasharray:3 2}.p12-symshape{fill:none;stroke:var(--orange);stroke-width:1.6}
.p12-nugget{fill:#c9a640;stroke:var(--text);stroke-width:.6;fill-opacity:.9}.p12-back{fill:#e0b84f;stroke:var(--text);stroke-width:.8}
.p12-cut{fill:var(--red)}.p12-pore{fill:var(--card);stroke:var(--text);stroke-width:.8}.p12-hazl{fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 2}.p12-crack{fill:none;stroke:var(--red);stroke-width:1.8}
.p12-v1{fill:var(--blue);fill-opacity:.16;stroke:var(--blue);stroke-width:1.4}.p12-v2{fill:var(--red);fill-opacity:.12;stroke:var(--red);stroke-width:1.4}.p12-v3{fill:var(--orange);fill-opacity:.14;stroke:var(--orange);stroke-width:1.4}
.p12-therm{fill:var(--card);stroke:var(--text);stroke-width:1}.p12-thermb{fill:var(--red);stroke:var(--text);stroke-width:1}.p12-thermf{fill:var(--red)}
.p12-weldl{fill:#c9a640;stroke:var(--text);stroke-width:.8}.p12-field{fill:none;stroke:var(--blue);stroke-width:1.2;stroke-dasharray:4 3}.p12-edge{stroke:var(--muted);stroke-width:1;stroke-dasharray:6 3}
.p12-arcblow{fill:none;stroke:var(--orange);stroke-width:3;stroke-linecap:round}.p12-ghost{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3;fill:none}
.p12-clamp{fill:#c97a2b;stroke:var(--text);stroke-width:.8}.p12-cable{stroke:var(--text);stroke-width:2}
.p12-beadtop{fill:#c9a640;fill-opacity:.35;stroke:var(--muted);stroke-width:.8}.p12-path{fill:none;stroke:var(--orange);stroke-width:1.8}
.p12-gapfill{fill:var(--card)}.p12-ar{fill:var(--blue);fill-opacity:.12}.p12-dam{fill:#3d4450;stroke:var(--text);stroke-width:.8}
.p12-hose{stroke:var(--text);stroke-width:2}.p12-gasa{stroke:var(--blue);stroke-width:2}.p12-gasah{fill:var(--blue)}.p12-vent{fill:var(--card);stroke:var(--text);stroke-width:1}
.p12-meter{fill:var(--surface);stroke:var(--text);stroke-width:1}
.p12-groove{fill:none;stroke:var(--text);stroke-width:1.4}.p12-comp{fill:var(--blue);fill-opacity:.22;stroke:var(--blue);stroke-width:1;stroke-dasharray:3 2}.p12-tool{fill:#8d99a8;stroke:var(--text);stroke-width:.8}
.p12-cu{fill:#c97a2b;stroke:var(--text);stroke-width:.6}.p12-cu2{fill:#a85f1e;stroke:var(--text);stroke-width:.6}.p12-solder{fill:#cfd5db;stroke:var(--text);stroke-width:.4}
.p12-band1{fill:var(--blue);fill-opacity:.35}.p12-band2{fill:var(--orange);fill-opacity:.4}.p12-band3{fill:var(--red);fill-opacity:.45}
.p12-ghostr{fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3}.p12-weldline{fill:none;stroke:#c9a640;stroke-width:4}
</style>'''
