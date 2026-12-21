"""Batch 10: seals (seals page, tab "figs"). Calculation in figs.js: CALC['oring-ex']."""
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
def W(t, en=None):
    return a('https://en.wikipedia.org/wiki/' + t, ('ויקיפדיה, ⁦%s⁩' if B.LANG == 'he' else 'Wikipedia, %s') % (en or t.replace('_', ' ')))


def ell(cx, cy, rx, ry, cls): return '<ellipse class="%s" cx="%s" cy="%s" rx="%s" ry="%s"/>' % (cls, f(cx), f(cy), f(rx), f(ry))


def oring_fig():
    o = [svg_open(440, 250, 'soring', T('טבעת ⁦O⁩ בחריץ: לחיצה, מילוי, שחילה וטבעת גיבוי', 'O-ring in a gland: squeeze, fill, extrusion and backup ring'))]
    for k, x0 in enumerate((8, 152, 296)):
        gw = 53 if k < 2 else 65
        g0 = x0 + 40 if k < 2 else x0 + 35
        g1 = g0 + gw
        o.append(rect(x0 + 4, 34, 132, 26, 'p10-metal'))
        o.append(poly([(x0 + 4, 64), (g0, 64), (g0, 92), (g1, 92), (g1, 64), (x0 + 136, 64), (x0 + 136, 120), (x0 + 4, 120)], 'p10-metal2', True))
        o.append(rect(x0 + 4, 60, 132, 4, 'p10-oil'))
        if k == 0:
            o.append(circ(g0 + gw / 2, 72, 20, 'p10-free'))
            o.append(ell(g0 + gw / 2, 76, 25, 16, 'p10-rubber'))
            o.append(line(x0 + 128, 60, x0 + 128, 92, 'm-dim')); o.append(text(x0 + 124, 81, 'H', 'p10-onmetal', 'end'))
            o.append(line(x0 + 124, 60, x0 + 132, 60, 'm-dim')); o.append(line(x0 + 124, 92, x0 + 132, 92, 'm-dim'))
            o.append(line(g0, 92, g0, 136, 'dg-dash')); o.append(line(g1, 92, g1, 136, 'dg-dash'))
            o.append(line(g0, 132, g1, 132, 'm-dim')); o.append(text(g0 + gw / 2, 146, 'W', 'dg-lab', 'middle'))
            o.append(text(g0 + gw / 2 - 26, 49, 'CS', 'dg-lab p10-halo', 'end'))
        elif k == 1:
            o.append(arrow(x0 + 6, 62, x0 + 34, 62, 'p10-press')); o.append(text(x0 + 8, 80, 'p', 'p10-onmetal'))
            o.append(path('M%s,60 L%s,60 L%s,64 L%s,64 Z' % (f(g1 - 4), f(g1 + 12), f(g1 + 12), f(g1)), 'p10-extr'))
            o.append(path('M%s,60 C%s,60 %s,61 %s,64 L%s,92 C%s,92 %s,92 %s,76 C%s,62 %s,60 %s,60 Z' % (
                f(g1 - 4), f(g1), f(g1), f(g1), f(g1), f(g1 - 30), f(g1 - 46), f(g1 - 48), f(g1 - 46), f(g1 - 30), f(g1 - 4)), 'p10-rubber'))
            o.append(circ(g1 + 6, 62, 9, 'p10-mark'))
        else:
            o.append(arrow(x0 + 6, 62, x0 + 30, 62, 'p10-press')); o.append(text(x0 + 8, 80, 'p', 'p10-onmetal'))
            o.append(rect(g1 - 12, 60, 12, 32, 'p10-backup'))
            o.append(path('M%s,60 L%s,92 C%s,92 %s,92 %s,76 C%s,62 %s,60 %s,60 Z' % (
                f(g1 - 12), f(g1 - 12), f(g1 - 40), f(g1 - 58), f(g1 - 60), f(g1 - 58), f(g1 - 40), f(g1 - 12)), 'p10-rubber'))
    labs = ((72, T('מורכב', 'installed')), (216, T('בלחץ: נשחל לרווח', 'pressure: extrudes')), (360, T('עם טבעת גיבוי', 'with a backup ring')))
    for x, s in labs:
        o.append(text(x, 166, s, 'dg-name', 'middle'))
    o.append(text(12, 196, T('לחיצה = ⁦(CS − H) / CS⁩', 'squeeze = (CS − H) / CS'), 'dg-lab'))
    o.append(text(12, 214, T('מילוי = ⁦(π·CS²/4) / (H·W)⁩', 'gland fill = (π·CS²/4) / (H·W)'), 'dg-lab'))
    o.append(text(12, 238, T('הרווח בין החלקים מוגדל בשרטוט. טבעת הגיבוי בצד הלחץ הנמוך.', 'The clearance is exaggerated. The backup ring sits on the low-pressure side.'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def lip_fig():
    o = [svg_open(440, 230, 'slip', T('אטם שפה לציר מסתובב', 'Radial shaft seal'))]
    o.append(rect(110, 18, 220, 32, 'p10-metal'))
    o.append(rect(20, 172, 400, 26, 'p10-shaft'))
    o.append(rect(150, 50, 150, 50, 'p10-rubber'))
    o.append(poly([(230, 100), (285, 100), (248, 172), (214, 150)], 'p10-rubber', True))
    o.append(poly([(165, 100), (195, 100), (178, 166), (172, 166)], 'p10-rubber', True))
    o.append(rect(156, 56, 140, 8, 'p10-case')); o.append(rect(156, 56, 8, 40, 'p10-case'))
    o.append(circ(240, 124, 9, 'p10-spring')); o.append(circ(240, 124, 4.5, 'p10-springin'))
    o.append(circ(248, 172, 3, 'dg-pt'))
    o.append(path('M392,160 A14,14 0 1,1 404,184', 'm-arrow'))
    o.append(text(372, 92, T('צד השמן', 'oil side'), 'dg-name', 'middle'))
    o.append(text(66, 92, T('צד האוויר', 'air side'), 'dg-name', 'middle'))
    for (x1, y1, x2, y2, s, anc) in ((262, 138, 310, 150, T('שפה ראשית', 'main lip'), 'start'), (248, 120, 310, 124, T('קפיץ טבעת', 'garter spring'), 'start'),
                                    (176, 140, 120, 150, T('שפת אבק', 'dust lip'), 'end'), (158, 76, 120, 120, T('גוף מתכת', 'metal case'), 'end')):
        o.append(line(x1, y1, x2, y2, 'p10-lead')); o.append(text(x2 + (4 if anc == 'start' else -4), y2 + 4, s, 'dg-ax', anc))
    o.append(text(220, 38, T('בית', 'housing'), 'p10-onmetal', 'middle'))
    o.append(text(248, 216, T('מגע בקו: השיפוע בצד השמן תלול יותר', 'line contact: the oil-side slope is steeper'), 'dg-ax', 'middle'))
    o.append(text(60, 190, T('ציר', 'shaft'), 'p10-onmetal', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def mech_fig():
    o = [svg_open(440, 270, 'smech', T('אטם מכני: שתי פנים מלוטשות', 'Mechanical seal: two lapped faces'))]
    o.append('<g transform="translate(0,40)">')
    o.append(rect(120, 50, 290, 112, 'p10-fluid'))
    o.append(rect(20, 162, 400, 26, 'p10-shaft'))
    o.append(rect(60, 30, 60, 122, 'p10-metal')); o.append(rect(120, 30, 290, 20, 'p10-metal')); o.append(rect(300, 30, 110, 120, 'p10-metal'))
    o.append(rect(120, 92, 20, 58, 'p10-seat'))
    o.append(circ(116, 104, 5, 'p10-orc'))
    o.append(rect(140, 104, 18, 46, 'p10-carbon'))
    o.append(rect(158, 98, 40, 56, 'p10-holder'))
    o.append(circ(178, 158, 5, 'p10-orc'))
    pts = [(198 + i * 5, 118 + (8 if i % 2 else -8)) for i in range(11)]
    o.append(poly([(198, 118)] + pts + [(252, 118)], 'p10-coil'))
    o.append(rect(252, 100, 16, 56, 'p10-holder')); o.append(rect(256, 92, 8, 8, 'p10-screw'))
    o.append(line(140, 106, 140, 148, 'p10-face'))
    o.append('</g>')
    for (x1, y1, x2, s_) in ((130, 132, 80, T('טבעת קבועה', 'stationary seat')), (150, 150, 175, T('טבעת מסתובבת', 'rotating face')), (225, 158, 270, T('קפיץ', 'spring'))):
        o.append(line(x1, y1, x2, 26, 'p10-lead')); o.append(text(x2, 20, s_, 'dg-ax', 'middle'))
    o.append(line(180, 203, 220, 244, 'p10-lead')); o.append(text(224, 248, T('אטם משני', 'secondary seal'), 'dg-ax'))
    o.append(line(140, 186, 96, 244, 'p10-lead')); o.append(text(92, 248, T('פנים מלוטשות', 'lapped faces'), 'dg-ax', 'end'))
    o.append(text(356, 140, T('צד התהליך', 'process side'), 'p10-onmetal', 'middle'))
    o.append(text(24, 140, T('אוויר', 'air'), 'dg-name', 'start'))
    o.append(text(220, 266, T('שכבת נוזל דקה בין הפנים מקררת ומשמנת', 'a thin fluid film between the faces cools and lubricates'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def lab_fig():
    o = [svg_open(440, 210, 'slab', T('אטם מבוך: הלחץ יורד בכל שן', 'Labyrinth seal: the pressure drops at each tooth'))]
    o.append(rect(20, 40, 210, 30, 'p10-metal'))
    for i in range(5):
        x = 40 + i * 40
        o.append(poly([(x - 6, 70), (x + 6, 70), (x + 2, 98), (x - 2, 98)], 'p10-metal', True))
    o.append(rect(20, 102, 210, 30, 'p10-shaft'))
    path_pts = [(22, 86)]
    for i in range(5):
        x = 40 + i * 40
        path_pts += [(x - 8, 92), (x, 100), (x + 8, 92), (x + 20, 80)]
    o.append(poly(path_pts[:-1] + [(226, 86)], 'p10-flowln'))
    o.append(path('M226,86 l-8,-4 l1,8 Z', 'p10-flowh'))
    o.append(text(24, 30, 'p₁', 'dg-name')); o.append(text(226, 30, 'p₂', 'dg-name', 'end'))
    o.append(text(125, 152, T('מרווח קטן בלי מגע', 'small clearance, no contact'), 'dg-ax', 'middle'))
    X0, Y0, X1, Yt = 262, 160, 428, 30
    o.append(line(X0, Y0, X1, Y0, 'dg-ax')); o.append(line(X0, Y0, X0, Yt, 'dg-ax'))
    st = [(X0, Yt + 10)]
    for i in range(5):
        xa = X0 + 12 + i * 32
        st += [(xa, Yt + 10 + i * 22), (xa, Yt + 10 + (i + 1) * 22)]
    st.append((X1, Yt + 120))
    o.append(poly(st, 'h6-curve'))
    o.append(text(X0 + 4, Yt - 6, T('לחץ', 'pressure'), 'dg-ax'))
    o.append(text(X1, Y0 + 16, T('לאורך האטם', 'along the seal'), 'dg-ax', 'end'))
    o.append(text(220, 196, T('כל מעבר מאיץ את הגז, והמערבולת בתא שאחריו מבזבזת את האנרגיה', 'each gap speeds the gas up, and the eddy in the next cavity wastes the energy'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def ferro_fig():
    o = [svg_open(440, 220, 'sferro', T('אטם נוזל מגנטי (⁦Ferrofluidic⁩)', 'Ferrofluidic seal'))]
    o.append(rect(20, 152, 400, 28, 'p10-shaft'))
    for x0 in (110, 250):
        o.append(rect(x0, 46, 50, 98, 'p10-pole'))
        for j in range(3):
            xt = x0 + 8 + j * 16
            o.append(poly([(xt - 4, 144), (xt + 4, 144), (xt + 1, 149), (xt - 1, 149)], 'p10-pole', True))
            o.append(ell(xt, 150.5, 5, 2.4, 'p10-ff'))
    o.append(rect(160, 46, 90, 98, 'p10-magnet'))
    o.append(text(182, 100, 'N', 'p10-onmetal', 'middle')); o.append(text(228, 100, 'S', 'p10-onmetal', 'middle'))
    o.append(path('M205,60 L135,60 L135,166 L275,166 L275,60 Z', 'p10-flux'))
    o.append(text(60, 120, T('ואקום', 'vacuum'), 'dg-name', 'middle'))
    o.append(text(372, 120, T('אוויר', 'atmosphere'), 'dg-name', 'middle'))
    o.append(line(126, 152, 60, 192, 'p10-lead')); o.append(text(14, 206, T('טבעת נוזל מגנטי בכל שלב', 'a ferrofluid ring at each stage'), 'dg-ax'))
    o.append(text(300, 34, T('קוטב · מגנט · קוטב', 'pole · magnet · pole'), 'dg-ax', 'middle'))
    o.append(text(430, 206, T('קו מקווקו: השטף המגנטי', 'dashed: magnetic flux'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


def hyd_fig():
    o = [svg_open(440, 240, 'shyd', T('אטמי מוט ובוכנה בצילינדר הידראולי', 'Rod and piston seals in a hydraulic cylinder'))]
    o.append(rect(160, 60, 140, 84, 'p10-fluid'))
    o.append(rect(160, 40, 270, 20, 'p10-metal'))
    o.append(rect(56, 40, 104, 104, 'p10-metal'))
    o.append(rect(20, 148, 300, 26, 'p10-shaft'))
    o.append(rect(300, 62, 60, 112, 'p10-metal2'))
    # head seals (groove openings on the bore at y=144..148)
    o.append(path('M62,148 L62,128 L82,128 L82,136 L72,148 Z', 'p10-wiper'))
    o.append(rect(94, 128, 20, 20, 'p10-rod'))
    o.append(rect(122, 130, 14, 18, 'p10-buffer'))
    o.append(rect(142, 140, 16, 8, 'p10-guide'))
    o.append(rect(304, 62, 10, 6, 'p10-guide')); o.append(rect(346, 62, 10, 6, 'p10-guide'))
    o.append(rect(320, 62, 20, 14, 'p10-pseal'))
    o.append(rect(360, 60, 70, 84, 'p10-fluid2'))
    items = ((72, 128, 52, 14, T('מגרד', 'wiper')), (104, 128, 108, 30, T('אטם מוט', 'rod seal')), (129, 130, 156, 14, T('אטם חיץ', 'buffer seal')),
             (150, 140, 214, 30, T('טבעת הובלה', 'guide ring')), (330, 70, 300, 14, T('אטם בוכנה', 'piston seal')), (309, 66, 392, 30, T('טבעות הובלה', 'guide rings')))
    for x1, y1, x2, y2, s in items:
        o.append(line(x1, y1, x2, y2 + 4, 'p10-lead')); o.append(text(x2, y2, s, 'dg-ax', 'middle'))
    o.append(line(351, 66, 392, 34, 'p10-lead'))
    o.append(text(230, 108, T('שמן בלחץ', 'oil under pressure'), 'dg-ax', 'middle'))
    o.append(text(30, 100, T('חוץ', 'outside'), 'dg-name'))
    o.append(text(220, 200, T('מבחוץ פנימה: מגרד, אטם מוט, אטם חיץ, טבעת הובלה', 'outside in: wiper, rod seal, buffer seal, guide ring'), 'dg-ax', 'middle'))
    o.append(text(220, 218, T('ראש הצילינדר משמאל, הבוכנה מימין. השרטוט סכמטי.', 'cylinder head on the left, piston on the right. Schematic.'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def seal_minis():
    def m(kind):
        if kind == 'vring':
            o = rect(4, 58, 102, 12, 'p10-shaft') + rect(80, 10, 10, 48, 'p10-metal') + poly([(30, 58), (30, 40), (44, 40), (48, 46), (78, 20), (80, 24), (54, 52), (54, 58)], 'p10-rubber', True)
        elif kind == 'ptfe':
            o = rect(4, 6, 102, 10, 'p10-metal') + rect(4, 60, 102, 10, 'p10-metal') + path('M20,16 L86,16 L86,26 L36,26 Q30,38 36,50 L86,50 L86,60 L20,60 Z', 'p10-ptfe')
            o += circ(46, 38, 9, 'p10-spring') + circ(46, 38, 4.5, 'p10-springin') + arrow(100, 38, 76, 38, 'p10-press')
        elif kind == 'spiral':
            o = rect(4, 30, 22, 14, 'p10-ring') + ''.join(path('M%d,30 l3,7 l-3,7' % (30 + k * 6), 'p10-wind') for k in range(9)) + ''.join(rect(33 + k * 6, 30, 2.4, 14, 'p10-fill') for k in range(8)) + rect(86, 30, 20, 14, 'p10-inner')
            o += text(15, 60, T('חוץ', 'outer'), 'dg-ax', 'middle') + text(58, 60, T('ליפוף', 'winding'), 'dg-ax', 'middle') + text(96, 60, T('פנים', 'inner'), 'dg-ax', 'middle')
        elif kind == 'cring':
            o = rect(10, 6, 90, 12, 'p10-metal') + rect(10, 56, 90, 12, 'p10-metal') + path('M68,23 A20,15 0 1,0 68,51', 'p10-cring') + arrow(102, 37, 80, 37, 'p10-press')
        elif kind == 'flat':
            o = rect(10, 14, 90, 16, 'p10-metal') + rect(10, 34, 90, 6, 'p10-gasket') + rect(10, 44, 90, 16, 'p10-metal') + rect(20, 4, 8, 66, 'p10-bolt') + rect(82, 4, 8, 66, 'p10-bolt')
            o += path('M10,30 l6,2 l6,-2 l6,2 l6,-2 l6,2 l6,-2 l6,2 l6,-2 l6,2 l6,-2 l6,2 l6,-2 l6,2 l6,-2 l6,2', 'p10-rough')
        return mini(110, 74, o)
    return grid([
        (m('vring'), T('טבעת ⁦V⁩', 'V-ring'), T('טבעת גומי שנמתחת על הציר ומסתובבת איתו, והשפה שלה לוחצת לצד על משטח נגדי קבוע. היא גם מעיפה לכלוך כמו דיסקה. היא לא מיועדת ללחץ, ובמהירות גבוהה השפה מתרוממת מהכוח הצנטריפוגלי ועובדת כאטם מרווח.', 'An all-rubber ring stretched onto the shaft that rotates with it, its lip pressing sideways on a stationary counterface. It also flings dirt like a disc. It is not for pressure, and at high speed the lip lifts off under centrifugal force and acts as a clearance seal.')),
        (m('ptfe'), T('אטם ⁦PTFE⁩ עם קפיץ', 'Spring-energized PTFE seal'), T('מעטפת ⁦PTFE⁩ בצורת ⁦U⁩ עם קפיץ מתכת בתוכה. הקפיץ אוטם בלחץ נמוך, ולחץ המערכת נכנס לחלל ומגביר את הלחיצה של השפתיים. מתאים לחיכוך נמוך, לכימיקלים ולטמפרטורות שגומי לא עומד בהן.', 'A U-shaped PTFE jacket with a metal spring inside. The spring seals at low pressure, and system pressure enters the cavity and adds to the lip force. Suited to low friction, chemicals and temperatures rubber cannot take.')),
        (m('spiral'), T('אטם ספירלי', 'Spiral wound gasket'), T('רצועת מתכת בפרופיל ⁦V⁩ ומילוי רך (גרפיט או ⁦PTFE⁩) מלופפים יחד בספירלה. הטבעת החיצונית ממרכזת על האוגן ועוצרת את הלחיצה, והטבעת הפנימית מונעת מהליפוף להתקפל לתוך הצינור. צבע הטבעת החיצונית מסמן את המתכת, ופס הצבע את המילוי.', 'A V-profiled metal strip and a soft filler (graphite or PTFE) wound together in a spiral. The outer ring centres the gasket on the flange and stops compression, and the inner ring keeps the winding from buckling into the bore. The outer ring colour marks the metal, and a stripe marks the filler.')),
        (m('cring'), T('טבעת ⁦C⁩ מתכתית', 'Metal C-ring'), T('טבעת מתכת בחתך ⁦C⁩ שנלחצת בחריץ בעומק מבוקר, בדרך כלל בערך ⁦20%⁩. הקפיציות של המתכת שומרת על מגע גם כשהאוגנים זזים מעט, והצד הפתוח פונה ללחץ כדי שהלחץ יפתח אותה. ציפוי רך כמו כסף ממלא את חוסר האחידות של המשטח.', 'A metal ring of C section compressed in a groove to a controlled depth, typically about 20%. The springback of the metal keeps contact when the flanges move slightly, and the open side faces the pressure so the pressure spreads it. A soft plating such as silver fills the surface irregularities.')),
        (m('flat'), T('אטם שטוח', 'Flat gasket'), T('חומר שמתעוות בין שני משטחים ומשלים את אי-הסדירות שלהם תחת לחיצת הברגים. צריך מאמץ התיישבות מספיק בהרכבה. עם הזמן רטט, חום והרפיה של האטם מורידים את המתיחה בברגים, ולכן לפעמים מהדקים שוב.', 'A material that deforms between two surfaces and fills their irregularities under the bolt load. It needs enough seating stress at assembly. Over time vibration, heat and gasket relaxation lower the bolt tension, so the bolts are sometimes retightened.'))])


def seals_tab():
    h = ['<div id="sl-figs" class="sl-sec"><div class="dg-col">']
    FST = a('https://www.fst.com/-/media/files/brochures/en/fst-o-ring-as568-size-guide_a4-online.pdf', T('⁦Freudenberg⁩, מדריך ⁦AS568⁩', 'Freudenberg, AS568 guide'))
    PBK = a('https://www.parker.com/us/en/divisions/o-ring-and-engineered-seals-division/resources/seal-solutions-guide/high-pressures/o-ring-with-back-up-ring.html', T('⁦Parker⁩, טבעת גיבוי', 'Parker, back-up ring'))
    APL = a('https://www.applerubber.com/src/pdf/section3-o-ring-basics.pdf', '⁦Apple Rubber⁩')
    h.append(card(T('טבעת ⁦O⁩: לחיצה, מילוי וטבעת גיבוי', 'O-ring: squeeze, fill and backup ring'), oring_fig() +
        p('טבעת ⁦O⁩ אוטמת כי היא עבה מעומק החריץ ⁦H⁩, ולכן נלחצת בין שני המשטחים. בחריץ צריך להישאר מקום כדי שתוכל להתעוות ולתפוח, ולכן בודקים גם את המילוי. תחת לחץ הטבעת נדחקת לצד הלחץ הנמוך, ואם הרווח בין החלקים גדול מדי היא נשחלת לתוכו ונחתכת. טבעת גיבוי קשיחה בצד הלחץ הנמוך סוגרת את הרווח. אם יש לחץ משני הכיוונים, שמים טבעת גיבוי בכל צד.', 'An O-ring seals because it is thicker than the gland depth H, so it is squeezed between the two surfaces. The gland must leave room to deform and swell, so the fill is checked too. Under pressure the ring is pushed to the low-pressure side, and if the clearance is too large it extrudes into it and is cut. A hard backup ring on the low-pressure side closes the gap. With pressure from both directions, a backup ring goes on each side.') +
        src(FST + '; ' + PBK + '; ' + APL + '. השרטוט סכמטי.', FST + '; ' + PBK + '; ' + APL + '. The drawing is schematic.')))
    h.append(ex_card('oring-ex', T('דוגמה פתורה: חריץ לטבעת ⁦O⁩', 'Worked example: an O-ring gland'),
        p('חריץ בבוכנה (אטימה רדיאלית) או חריץ פנים. מכניסים את מידות הטבעת והחריץ, את הלחץ, את הקושי ואת הרווח בין החלקים. החישוב מוצא מתיחה, לחיצה ומילוי (עם חתך הטבעת אחרי המתיחה), ומשווה למה שהיצרן ממליץ. ערכי ברירת המחדל: טבעת ⁦AS568-214⁩.', 'A piston gland (radial seal) or a face gland. Enter the ring and gland dimensions, the pressure, the hardness and the clearance. The calculation finds the stretch, squeeze and fill (with the cross-section after stretching) and compares them with the maker\'s recommendations. Defaults: an AS568-214 ring.'),
        [selbox('סוג חריץ', 'Gland type', 'kind', [('rad', T('בוכנה, רדיאלי סטטי', 'piston, static radial')), ('face', T('פנים, צירי סטטי', 'face, static axial'))], 'rad'),
         inp('חתך הטבעת ⁦CS⁩ (מ"מ)', 'Cross-section CS (mm)', 'cs', '3.53', 0.01, 0.5), inp('קוטר פנימי של הטבעת (מ"מ)', 'Ring inside diameter (mm)', 'id', '24.99', 0.01, 1),
         inp('קוטר תחתית החריץ (מ"מ)', 'Groove bottom diameter (mm)', 'gd', '25.5', 0.01, 1), inp('עומק החריץ ⁦H⁩ (מ"מ)', 'Gland depth H (mm)', 'h', '2.85', 0.01, 0.3),
         inp('רוחב החריץ ⁦W⁩ (מ"מ)', 'Groove width W (mm)', 'w', '4.7', 0.05, 0.5), inp('לחץ (בר)', 'Pressure (bar)', 'p', '70', 1, 0),
         selbox('קושי', 'Hardness', 'sh', [('70', 'Shore A 70'), ('80', 'Shore A 80'), ('90', 'Shore A 90')], '70'), inp('רווח השחילה (מ"מ)', 'Extrusion gap (mm)', 'gap', '0.08', 0.01, 0)],
        src('הנוסחאות, התחומים המומלצים, הקטנת החתך במתיחה וטבלת רווח השחילה לפי ' + FST + '. בחריץ פנים קוטר תחתית החריץ הוא הקוטר הפנימי של החריץ (לחץ חיצוני). הבדיקה לא מחליפה את קטלוג היצרן.',
            'formulas, recommended ranges, cross-section reduction with stretch and the extrusion-gap table per ' + FST + '. For a face gland, the groove diameter is the gland inside diameter (external pressure). The check does not replace the maker\'s catalogue.')))
    SKFV = a('https://cdn.skfmediahub.skf.com/api/public/09f14b9ff03a5049/pdf_preview_medium/09f14b9ff03a5049_pdf_preview_medium.pdf', T('⁦SKF⁩, טבעות ⁦V⁩', 'SKF, V-rings'))
    h.append(card(T('אטם שפה לציר מסתובב', 'Radial shaft seal (lip seal)'), lip_fig() +
        p('השפה נוגעת בציר בקו אחד. שתי הזוויות שיוצרות את הקו אינן שוות: בצד השמן השיפוע תלול יותר, ומרכז קפיץ הטבעת מוסט מעט לצד האוויר. כך נוצרת פעולת שאיבה זעירה שמחזירה שמן פנימה. קפיץ הטבעת מפצה על בלאי השפה ועל השינויים בגומי, ושפת האבק מרחיקה לכלוך מבחוץ. מתקינים עם צד השמן פונה לשמן.', 'The lip touches the shaft along a line. The two angles that form the line are not equal: the oil-side slope is steeper, and the garter spring centre is biased slightly to the air side. This creates a slight pumping action that returns oil inwards. The garter spring compensates for lip wear and rubber changes, and the dust lip keeps dirt out. It is fitted with the oil side facing the oil.') +
        src(W('Radial_shaft_seal') + '; ' + a('https://docs.rs-online.com/2a6c/A700000014065245.pdf', T('⁦SKF HMS5⁩, לפי ⁦ISO 6194-1⁩ ו-⁦DIN 3760⁩', 'SKF HMS5, per ISO 6194-1 and DIN 3760')) + '. השרטוט סכמטי.',
            W('Radial_shaft_seal') + '; ' + a('https://docs.rs-online.com/2a6c/A700000014065245.pdf', 'SKF HMS5, per ISO 6194-1 and DIN 3760') + '. The drawing is schematic.')))
    h.append(card(T('אטם מכני', 'Mechanical seal'), mech_fig() +
        p('טבעת אחת מסתובבת עם הציר והשנייה קבועה בבית, והפנים שלהן מלוטשות ונלחצות זו לזו בכוח הקפיץ ובלחץ הנוזל. בין הפנים נוצרת שכבת נוזל דקה שמשמנת ומקררת, ודרכה עוברת דליפה זעירה, לרוב כאדים. אטמים משניים (טבעות ⁦O⁩) אוטמים בין הטבעות לבין הציר והבית. ריצה יבשה הורסת את הפנים.', 'One ring turns with the shaft and the other is fixed in the housing, and their lapped faces are pressed together by the spring and the fluid pressure. A thin fluid film forms between the faces that lubricates and cools them, and a tiny leakage passes through it, usually as vapour. Secondary seals (O-rings) seal between the rings and the shaft and housing. Running dry destroys the faces.') +
        src(W('Rotating_seal', 'End-face mechanical seal') + '; ' + a('https://pumpsandsystems.com/mechanical-seals/back-basics-mechanical-seals', '⁦Pumps & Systems⁩') + '; ' + a('https://www.scribd.com/document/370160705/Mechanical-Seal-pdf', '⁦AESSEAL⁩') + '. השרטוט סכמטי.',
            W('Rotating_seal', 'End-face mechanical seal') + '; ' + a('https://pumpsandsystems.com/mechanical-seals/back-basics-mechanical-seals', 'Pumps & Systems') + '; ' + a('https://www.scribd.com/document/370160705/Mechanical-Seal-pdf', 'AESSEAL') + '. The drawing is schematic.')))
    h.append(card(T('אטם מבוך', 'Labyrinth seal'), lab_fig() +
        p('אטם בלי מגע: שיניים עם מרווח קטן מהציר. הגז שעובר בכל מרווח מואץ לסילון, ובתא שאחרי השן הוא מסתחרר ומאבד את האנרגיה. כך הלחץ יורד בשלבים לאורך האטם. הוא לא אוטם לגמרי, אבל לא נשחק, ולכן נפוץ בטורבינות ובמדחסים. המרווח הוא הגורם העיקרי שקובע את הדליפה.', 'A non-contacting seal: teeth with a small clearance to the shaft. The gas through each clearance is accelerated into a jet, and in the cavity after the tooth it swirls and loses its energy. So the pressure falls in steps along the seal. It does not seal completely, but it does not wear, so it is common in turbines and compressors. The clearance is the main factor that sets the leakage.') +
        src(a('https://patents.google.com/patent/US5029876', T('פטנט ⁦US5029876⁩', 'patent US5029876')) + '; ' + a('https://erjm.journals.ekb.eg/article_67328_50654592648c326f90eac98f96580478.pdf', '⁦ERJ⁩') + '; ' + a('https://help.altair.com/flowsim/topics/internal/solver_technical_manual/elements/elements_labyrinth_tbt_seal_internal.htm', '⁦Altair Flow Simulator⁩') + '. השרטוט וגרף הלחץ סכמטיים.',
            a('https://patents.google.com/patent/US5029876', 'patent US5029876') + '; ' + a('https://erjm.journals.ekb.eg/article_67328_50654592648c326f90eac98f96580478.pdf', 'ERJ') + '; ' + a('https://help.altair.com/flowsim/topics/internal/solver_technical_manual/elements/elements_labyrinth_tbt_seal_internal.htm', 'Altair Flow Simulator') + '. The drawing and pressure graph are schematic.')))
    h.append(card(T('אטם נוזל מגנטי', 'Ferrofluidic seal'), ferro_fig() +
        p('מגנט קבוע, שני חלקי קוטב וציר מחומר מגנטי סוגרים מעגל מגנטי. השטף מתרכז במרווח הצר מתחת לכל שן, והנוזל המגנטי נאסף שם לטבעת נוזלית שאוטמת בלי מגע. כל שלב מחזיק הפרש לחץ של כ-⁦200⁩ מיליבר, והשלבים מצטברים. משמש בעיקר להעברת סיבוב לתוך ואקום.', 'A permanent magnet, two pole pieces and a magnetic shaft close a magnetic circuit. The flux concentrates in the narrow gap under each tooth, and the ferrofluid collects there as a liquid ring that seals without contact. Each stage holds a pressure difference of about 200 mbar, and the stages add up. Used mainly to transmit rotation into a vacuum.') +
        src(a('https://seals.ferrotec.com/?p=105', '⁦Ferrotec⁩') + '; ' + a('https://www.globalspec.com/reference/39173/203279/3-7-Magnetic-Fluid-Seals', '⁦Seals and Sealing Handbook⁩') + '. השרטוט סכמטי.',
            a('https://seals.ferrotec.com/?p=105', 'Ferrotec') + '; ' + a('https://www.globalspec.com/reference/39173/203279/3-7-Magnetic-Fluid-Seals', 'Seals and Sealing Handbook') + '. The drawing is schematic.')))
    h.append(card(T('אטמי מוט ובוכנה', 'Rod and piston seals'), hyd_fig() +
        p('אטם המוט מחזיק את הלחץ בצילינדר ומשאיר על המוט שכבת שמן דקה שמשמנת אותו. אטם החיץ שלפניו סופג קפיצות לחץ ומגן על אטם המוט. המגרד בחוץ מונע מלכלוך להיכנס כשהמוט חוזר. טבעות הובלה מונעות מגע מתכת במתכת ומרכזות את המוט והבוכנה. אטם הבוכנה מונע מעבר שמן מצד לצד של הבוכנה.', 'The rod seal holds the pressure in the cylinder and leaves a thin oil film on the rod that lubricates it. The buffer seal ahead of it absorbs pressure spikes and protects the rod seal. The wiper outside keeps dirt from entering as the rod retracts. Guide rings prevent metal-to-metal contact and centre the rod and piston. The piston seal stops oil crossing from one side of the piston to the other.') +
        src(a('https://powermotiontech.com/technologies/seals/article/21118898/seals-for-hydraulic-cylinders', '⁦Power & Motion⁩') + '; ' + a('https://evolution.skf.com/increased-service-life-of-hydraulic-cylinders-through-friction-optimized-buffer-seals', '⁦SKF Evolution⁩') + '; ' + W('Hydraulic_seal') + '.',
            a('https://powermotiontech.com/technologies/seals/article/21118898/seals-for-hydraulic-cylinders', 'Power & Motion') + '; ' + a('https://evolution.skf.com/increased-service-life-of-hydraulic-cylinders-through-friction-optimized-buffer-seals', 'SKF Evolution') + '; ' + W('Hydraulic_seal') + '.')))
    h.append(card(T('אטמים נוספים', 'More seals'), seal_minis() +
        src(SKFV + '; ' + a('https://www.fst.com/-/media/files/dichtomatik/solution-sheets/en/dichtomatik_v-rings.pdf', '⁦Dichtomatik⁩') + '; ' + a('https://patents.google.com/patent/US5799953', T('פטנט ⁦US5799953⁩', 'patent US5799953')) + '; ' + a('https://blog.projectmaterials.com/quick-answers/gaskets-bolts/what-is-spiral-wound-gasket/', '⁦Project Materials⁩') + '; ' + a('https://www.scribd.com/doc/249068732/Flex-Italic', '⁦Flexitallic⁩') + '; ' + a('https://www-eng.lbl.gov/~shuman/NEXT/MATERIALS&COMPONENTS/Pressure_vessels/htms-full-catalogue-english.pdf', '⁦HTMS⁩') + '; ' + a('https://www.parker.com/content/dam/Parker-com/Literature/Composite-Sealing-Systems-Division/metal-seal-ehandbook/PerformanceData_Comparison.pdf', '⁦Parker⁩') + '; ' + W('Gasket') + '. השרטוטים סכמטיים.',
            SKFV + '; ' + a('https://www.fst.com/-/media/files/dichtomatik/solution-sheets/en/dichtomatik_v-rings.pdf', 'Dichtomatik') + '; ' + a('https://patents.google.com/patent/US5799953', 'patent US5799953') + '; ' + a('https://blog.projectmaterials.com/quick-answers/gaskets-bolts/what-is-spiral-wound-gasket/', 'Project Materials') + '; ' + a('https://www.scribd.com/doc/249068732/Flex-Italic', 'Flexitallic') + '; ' + a('https://www-eng.lbl.gov/~shuman/NEXT/MATERIALS&COMPONENTS/Pressure_vessels/htms-full-catalogue-english.pdf', 'HTMS') + '; ' + a('https://www.parker.com/content/dam/Parker-com/Literature/Composite-Sealing-Systems-Division/metal-seal-ehandbook/PerformanceData_Comparison.pdf', 'Parker') + '; ' + W('Gasket') + '. The drawings are schematic.')))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


CSS10 = '''<style>
.p10-metal{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p10-metal2{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p10-shaft{fill:#8d99a8;stroke:var(--text);stroke-width:1}
.p10-oil{fill:var(--blue);opacity:.18}.p10-fluid{fill:var(--blue);opacity:.14}.p10-fluid2{fill:var(--blue);opacity:.07}
.p10-rubber{fill:#3d4450;stroke:var(--text);stroke-width:1}.p10-free{fill:none;stroke:var(--orange);stroke-width:1.4;stroke-dasharray:4 3}
.p10-extr{fill:var(--red)}.p10-mark{fill:none;stroke:var(--red);stroke-width:1.6}.p10-backup{fill:#c9a640;stroke:var(--text);stroke-width:1}
.p10-press{stroke:var(--red);stroke-width:2}.p10-pressh{fill:var(--red)}.dg .p10-onmetal{fill:#1d1f24;font-size:11px;font-weight:700}.p10-halo{paint-order:stroke;stroke:var(--card);stroke-width:3px;stroke-linejoin:round}
.p10-case{fill:#c9cfd6;stroke:var(--text);stroke-width:.8}.p10-spring{fill:none;stroke:#c97a2b;stroke-width:2.4}.p10-springin{fill:none;stroke:#c97a2b;stroke-width:1;stroke-dasharray:2 1.5}
.p10-lead{fill:none;stroke:var(--muted);stroke-width:.9}.p10-seat{fill:#e8e2d4;stroke:var(--text);stroke-width:1}.p10-carbon{fill:#2b2f36;stroke:var(--text);stroke-width:1}
.p10-holder{fill:#c9cfd6;stroke:var(--text);stroke-width:1}.p10-orc{fill:#3d4450;stroke:var(--text);stroke-width:.8}.p10-coil{fill:none;stroke:#c97a2b;stroke-width:2}
.p10-screw{fill:var(--muted)}.p10-face{stroke:var(--orange);stroke-width:2.4}.p10-flowln{fill:none;stroke:var(--orange);stroke-width:1.6}.p10-flowh{fill:var(--orange)}
.p10-pole{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p10-magnet{fill:#d9686b;stroke:var(--text);stroke-width:1}.p10-ff{fill:#1d1f24;stroke:var(--orange);stroke-width:.8}
.p10-flux{fill:none;stroke:var(--blue);stroke-width:1.4;stroke-dasharray:5 4}
.p10-wiper{fill:#3aa35b;stroke:var(--text);stroke-width:.8}.p10-rod{fill:#3d4450;stroke:var(--text);stroke-width:.8}.p10-buffer{fill:#2f6fd6;stroke:var(--text);stroke-width:.8}
.p10-guide{fill:#c9a640;stroke:var(--text);stroke-width:.8}.p10-pseal{fill:#d9686b;stroke:var(--text);stroke-width:.8}
.p10-ptfe{fill:#eef0f2;stroke:var(--text);stroke-width:1}.p10-ring{fill:#e8c34a;stroke:var(--text);stroke-width:.8}.p10-inner{fill:#c9cfd6;stroke:var(--text);stroke-width:.8}
.p10-wind{fill:none;stroke:var(--text);stroke-width:1.2}.p10-fill{fill:#6b6f76}.p10-cring{fill:none;stroke:#c9a640;stroke-width:4}
.p10-gasket{fill:#2b2f36;stroke:var(--text);stroke-width:.6}.p10-bolt{fill:var(--muted);opacity:.8}.p10-rough{fill:none;stroke:var(--text);stroke-width:.6}
</style>'''


def pages():
    return [('seals', '<button class="sl-tab" onclick="showSl(\'calc\',this)">', '<div id="sl-calc" class="sl-sec', 'sl',
             lambda: '<button class="sl-tab" onclick="showSl(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמה', 'Drawings & example'), seals_tab)]
