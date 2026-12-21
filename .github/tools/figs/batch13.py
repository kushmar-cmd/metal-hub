"""Batch 13: materials (metallurgy page, tab "figs"). Calculations in figs.js: CALC['tensile-ex'], 'hard-ex', 'therm-ex', 'dens-ex'."""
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
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p13-lead')


def catmull(pts, n=12):
    """Smooth curve through the points (Catmull-Rom), returned as a list of points."""
    P = [pts[0]] + list(pts) + [pts[-1]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = (np.array(P[j], float) for j in (i - 1, i, i + 1, i + 2))
        for t in np.linspace(0, 1, n, endpoint=False):
            t2, t3 = t * t, t * t * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    out.append(np.array(P[-2], float))
    return [(float(x), float(y)) for x, y in out]


# ---------------------------------------------------------------- stress-strain
def ss_fig():
    o = [svg_open(440, 300, 'ss', T('עקומת מאמץ–עיבור בניסוי מתיחה', 'Stress–strain curve in a tensile test'))]
    x0, x1, y0, y1 = 56, 420, 262, 26
    X = lambda e: x0 + e / 0.30 * (x1 - x0)
    Y = lambda s: y0 - s / 520.0 * (y0 - y1)
    E = 300 / 0.012                                   # schematic slope (the elastic part is stretched)
    pts = [(0, 0), (0.012, 300), (0.02, 332), (0.05, 392), (0.10, 440), (0.16, 462), (0.21, 452), (0.25, 428), (0.27, 398)]
    curve = catmull(pts, 14)
    xs = np.array([c[0] for c in curve]); ys = np.array([c[1] for c in curve])
    o.append(poly([(X(0), Y(0))] + [(X(e), Y(s)) for e, s in curve] + [(X(0.27), Y(0))], 'p13-tough', True))
    o.append(line(x0, y0, x1, y0, 'dg-frame') + line(x0, y0, x0, y1, 'dg-frame'))
    # 0.2 % offset (shown wider than scale)
    off = 0.004
    e_lin = np.linspace(off, 0.03, 50)
    s_lin = E * (e_lin - off)
    k = int(np.argmin(np.abs(np.interp(e_lin, xs, ys) - s_lin)))
    ep, sp = e_lin[k], s_lin[k]
    o.append(line(X(off), Y(0), X(ep + 0.006), Y(E * (ep + 0.006 - off)), 'p13-offset'))
    # unload / reload at U
    eu, su = 0.10, float(np.interp(0.10, xs, ys))
    o.append(arrow(X(eu - 0.002), Y(su - 30), X(eu - su / E + 0.002), Y(12), 'p13-unl'))
    # fracture: elastic recovery gives the elongation after fracture
    ef, sf = 0.27, 398
    o.append(line(X(ef), Y(sf), X(ef - sf / E), Y(0), 'p13-rec'))
    o.append(poly([(X(e), Y(s)) for e, s in curve], 'p13-curve'))
    # Rm
    im = int(np.argmax(ys)); em, sm = xs[im], ys[im]
    o.append(line(x0, Y(sm), X(em), Y(sm), 'dg-dash') + line(X(em), Y(sm), X(em), y0, 'dg-dash'))
    o.append(circ(X(em), Y(sm), 3.5, 'dg-pt') + circ(X(ep), Y(sp), 3.5, 'dg-pt') + circ(X(ef), Y(sf), 3.5, 'p13-x'))
    o.append(line(x0, Y(sp), X(ep), Y(sp), 'dg-dash'))
    o.append(text(x0 - 5, Y(sm) + 4, 'Rm', 'dg-name', 'end') + text(x0 - 5, Y(sp) + 4, 'Rp0.2', 'dg-name', 'end'))
    o.append(text(X(em), y0 + 14, 'Ag', 'dg-ax', 'middle') + text(X(ef - sf / E), y0 + 14, 'A', 'dg-ax', 'middle') + text(X(off), y0 + 14, '0.2%', 'dg-ax', 'middle'))
    o.append(text(X(0.002) + 10, Y(150), 'E', 'dg-name'))
    o.append(text(X(0.04), Y(150), T('שטח = קשיחות', 'area = toughness'), 'dg-lab'))
    o.append(lead(X(eu) - 4, Y(su - 120), X(0.12), Y(260)) + text(X(0.125), Y(258), T('פריקה וטעינה חוזרת', 'unload and reload')) + text(X(0.125), Y(240), T('גבול זרימה חדש, גבוה יותר', 'new, higher yield point')))
    o.append(text(X(0.09), Y(478), T('התקשות עבודה', 'work hardening'), 'dg-lab', 'middle'))
    o.append(text(X(0.245), Y(470), T('צוואר', 'necking'), 'dg-lab', 'middle'))
    o.append(text(X(ef) + 6, Y(sf) - 6, T('שבר', 'fracture'), 'dg-lab'))
    o.append(text(x1, y0 + 30, T('עיבור ε', 'strain ε'), 'dg-ax', 'end') + text(x0 + 4, y1 - 8, T('מאמץ σ', 'stress σ'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def specimen_fig():
    o = [svg_open(440, 150, 'spec', T('מוט ניסוי לפני ואחרי השבר', 'Test bar before and after fracture'))]
    def bar(y, L, broken=False):
        g = []
        g.append(rect(20, y - 16, 70, 32, 'p13-metal', 3) + rect(350, y - 16, 70, 32, 'p13-metal', 3))
        if not broken:
            g.append(rect(90, y - 9, 260, 18, 'p13-metal'))
        else:
            g.append(path('M90,%s L208,%s Q214,%s 220,%s L220,%s Q214,%s 208,%s L90,%s Z' % (f(y - 9), f(y - 9), f(y - 6), f(y - 4), f(y + 4), f(y + 6), f(y + 9), f(y + 9)), 'p13-metal'))
            g.append(path('M350,%s L236,%s Q230,%s 226,%s L226,%s Q230,%s 236,%s L350,%s Z' % (f(y - 9), f(y - 9), f(y - 6), f(y - 4), f(y + 4), f(y + 6), f(y + 9), f(y + 9)), 'p13-metal'))
        return ''.join(g)
    o.append(bar(40, 0))
    o.append(line(130, 26, 130, 54, 'p13-gauge') + line(310, 26, 310, 54, 'p13-gauge'))
    o.append(arrow(220, 64, 132, 64, 'p13-dim') + arrow(220, 64, 308, 64, 'p13-dim') + text(220, 78, 'L0', 'dg-name', 'middle'))
    o.append(lead(90, 40, 60, 12) + text(56, 12, 'd0', 'dg-name', 'end'))
    o.append(bar(112, 0, True))
    o.append(line(118, 98, 118, 126, 'p13-gauge') + line(326, 98, 326, 126, 'p13-gauge'))
    o.append(arrow(222, 140, 120, 140, 'p13-dim') + arrow(222, 140, 324, 140, 'p13-dim') + text(222, 135, 'Lu', 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def poisson_fig():
    o = [svg_open(440, 170, 'pois', T('יחס פואסון: מוט שנמתח מתארך ונעשה דק יותר', "Poisson's ratio: a stretched bar gets longer and thinner"))]
    o.append(rect(70, 46, 260, 70, 'p13-ghost'))
    o.append(rect(56, 56, 300, 50, 'p13-metal'))
    o.append(arrow(56, 81, 20, 81, 'p13-force') + arrow(356, 81, 392, 81, 'p13-force'))
    o.append(text(18, 70, 'F', 'dg-name') + text(400, 70, 'F', 'dg-name'))
    o.append(arrow(200, 142, 72, 142, 'p13-dim') + arrow(200, 142, 328, 142, 'p13-dim') + text(200, 158, T('⁦L0⁩ לפני', 'L0 before'), 'dg-ax', 'middle'))
    o.append(line(330, 120, 356, 120, 'p13-dim0') + text(343, 134, 'ΔL/2', 'dg-ax', 'middle'))
    o.append(line(420, 46, 420, 116, 'p13-dim0') + text(426, 84, 'd0', 'dg-ax'))
    o.append(line(370, 56, 370, 106, 'p13-dim') + text(376, 60, 'd', 'dg-ax'))
    o.append(text(206, 36, 'ν = −ε_lat / ε_ax', 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- hardness
def hard_fig():
    o = [svg_open(440, 250, 'hard', T('שלוש שיטות קשיות: ברינל, ויקרס ורוקוול', 'Three hardness methods: Brinell, Vickers and Rockwell'))]
    sy = 120
    for cx in (75, 220, 365):
        o.append(rect(cx - 68, sy, 136, 40, 'm-work'))
    # Brinell: ball and spherical cap
    o.append(path('M47,%d A40,40 0 0,0 103,%d Z' % (sy, sy), 'p13-dent'))
    o.append(circ(75, sy - 28, 40, 'p13-ball'))
    o.append(arrow(75, 30, 75, 52, 'p13-force') + text(84, 40, 'F', 'dg-name'))
    o.append(line(47, sy + 50, 103, sy + 50, 'p13-dim') + line(47, sy + 44, 47, sy + 56, 'p13-dim') + line(103, sy + 44, 103, sy + 56, 'p13-dim') + text(75, sy + 64, 'd', 'dg-name', 'middle'))
    o.append(lead(110, 74, 130, 64) + text(128, 58, 'D', 'dg-name', 'end'))
    o.append(text(75, 232, T('ברינל: כדור, קוטר השקע', 'Brinell: ball, dent diameter'), 'dg-lab', 'middle'))
    # Vickers: pyramid (side) and square dent (top view inset)
    o.append(poly([(220, sy + 14), (192, sy - 14), (248, sy - 14)], 'p13-dia', True))
    o.append(rect(192, sy - 64, 56, 50, 'p13-holder'))
    o.append(path('M206,%d L220,%d L234,%d Z' % (sy, sy + 14, sy), 'p13-dent'))
    o.append(text(220, sy - 20, '136°', 'dg-lab dark', 'middle'))
    o.append(arrow(220, 28, 220, 50, 'p13-force') + text(229, 40, 'F', 'dg-name'))
    # top view of the Vickers dent, drawn under the block
    o.append(poly([(220, 168), (238, 186), (220, 204), (202, 186)], 'p13-sq', True) + line(202, 186, 238, 186, 'p13-diag') + line(220, 168, 220, 204, 'p13-diag'))
    o.append(text(244, 190, 'd1, d2', 'dg-ax'))
    o.append(text(220, 232, T('ויקרס: פירמידה, האלכסונים', 'Vickers: pyramid, diagonals'), 'dg-lab', 'middle'))
    # Rockwell: cone, depth difference
    o.append(poly([(365, sy + 22), (343, sy - 16), (387, sy - 16)], 'p13-dia', True))
    o.append(rect(343, sy - 64, 44, 48, 'p13-holder'))
    o.append(line(300, sy + 8, 345, sy + 8, 'p13-lvl') + line(300, sy + 22, 345, sy + 22, 'p13-lvl'))
    o.append(arrow(306, sy + 15, 306, sy + 9, 'p13-dim') + arrow(306, sy + 15, 306, sy + 21, 'p13-dim'))
    o.append(text(300, sy + 18, 'h', 'dg-name', 'end'))
    o.append(arrow(365, 28, 365, 50, 'p13-force') + text(365, 20, 'F0 → F0+F1 → F0', 'dg-ax', 'middle'))
    o.append(text(365, sy + 58, '120°', 'dg-ax', 'middle'))
    o.append(text(365, 232, T('רוקוול: חרוט, עומק', 'Rockwell: cone, depth'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- fatigue
def cycle_fig():
    o = [svg_open(440, 190, 'cyc', T('מחזור עומס בעייפות', 'A fatigue stress cycle'))]
    x0, x1, yb, yt = 50, 420, 170, 20
    sm, sa = 90, 60
    Y = lambda s: yb - (s + 10) / 180.0 * (yb - yt)
    o.append(line(x0, Y(0), x1, Y(0), 'dg-frame') + line(x0, yb, x0, yt, 'dg-frame'))
    xs = np.linspace(x0, x1 - 20, 200)
    o.append(poly([(x, Y(sm + sa * math.sin((x - x0) / 52.0))) for x in xs], 'p13-curve'))
    for s, lab in ((sm + sa, 'σmax'), (sm, 'σm'), (sm - sa, 'σmin')):
        o.append(line(x0, Y(s), x1 - 20, Y(s), 'dg-dash') + text(x0 - 4, Y(s) + 4, lab, 'dg-ax', 'end'))
    xa = x0 + 52 * (math.pi / 2)
    o.append(arrow(xa, Y(sm), xa, Y(sm + sa) + 2, 'p13-dim') + text(xa + 6, Y(sm + sa / 2) + 4, 'σa'))
    o.append(text(x1 - 16, Y(0) + 14, T('זמן', 'time'), 'dg-ax', 'end'))
    o.append(text(x1 - 20, yt + 4, 'R = σmin / σmax', 'dg-name', 'end'))
    o.append('</svg>')
    return ''.join(o)


def sn_fig():
    o = [svg_open(440, 250, 'sn', T('עקומת ⁦S–N⁩: פלדה ואלומיניום', 'S–N curve: steel and aluminium'))]
    x0, x1, y0, y1 = 56, 420, 212, 24
    X = lambda lg: x0 + (lg - 3) / 6.0 * (x1 - x0)
    Y = lambda r: y0 - r / 1.0 * (y0 - y1)
    for lg in range(3, 10):
        o.append(line(X(lg), y0, X(lg), y1, 'dg-grid') + text(X(lg), y0 + 14, '10' + {3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹'}[lg], 'dg-ax', 'middle'))
    for r in (0.25, 0.5, 0.75, 1.0):
        o.append(line(x0, Y(r), x1, Y(r), 'dg-grid') + text(x0 - 4, Y(r) + 4, '%.2f' % r if r != 1 else '1', 'dg-ax', 'end'))
    o.append(line(x0, y0, x1, y0, 'dg-frame') + line(x0, y0, x0, y1, 'dg-frame'))
    st = [(X(lg), Y(0.9 * (0.5 / 0.9) ** ((lg - 3) / 3.0))) for lg in np.linspace(3, 6, 30)] + [(X(9), Y(0.5))]
    o.append(poly(st, 'p13-steel'))
    al = [(X(lg), Y(0.9 * (0.3 / 0.9) ** ((lg - 3) / 5.7))) for lg in np.linspace(3, 9, 40)]
    o.append(poly(al, 'p13-al'))
    o.append(text(X(7.4), Y(0.5) - 7, T('פלדה: גבול עייפות', 'steel: endurance limit'), 'p13-tsteel', 'middle'))
    o.append(text(X(7.6), Y(0.36) + 16, T('אלומיניום: אין גבול', 'aluminium: no limit'), 'p13-tal', 'middle'))
    o.append(text(x1, y0 + 30, T('מספר מחזורים עד שבר ⁦N⁩', 'cycles to failure N'), 'dg-ax', 'end'))
    o.append(text(x0 + 4, y1 - 8, T('⁦σa / Rm⁩ (סכמטי)', 'σa / Rm (schematic)'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- creep
def creep_fig():
    o = [svg_open(440, 240, 'creep', T('עקומת זחילה: שלושה שלבים', 'Creep curve: three stages'))]
    x0, x1, y0, y1 = 50, 420, 206, 24
    o.append(line(x0, y0, x1, y0, 'dg-frame') + line(x0, y0, x0, y1, 'dg-frame'))
    def curve(e0, a, b, tr, c, tmax):
        ts = np.linspace(0, tmax, 160)
        eps = e0 + a * (1 - np.exp(-ts / 0.08)) + b * ts + c * np.maximum(0, ts - tr) ** 2.6
        return ts, eps
    ts, ep = curve(0.06, 0.12, 0.35, 0.62, 3.2, 0.92)
    X = lambda t: x0 + t / 1.0 * (x1 - x0)
    Y = lambda e: y0 - e / 0.82 * (y0 - y1)
    o.append(poly([(X(0), Y(0)), (X(0), Y(ep[0]))] + [(X(t), Y(e)) for t, e in zip(ts, ep)], 'p13-curve'))
    o.append(circ(X(ts[-1]), Y(ep[-1]), 4, 'p13-x'))
    ts2, ep2 = curve(0.08, 0.15, 0.9, 0.30, 9.0, 0.47)
    o.append(poly([(X(0), Y(0)), (X(0), Y(ep2[0]))] + [(X(t), Y(e)) for t, e in zip(ts2, ep2)], 'p13-curve2'))
    o.append(circ(X(ts2[-1]), Y(ep2[-1]), 4, 'p13-x'))
    for t in (0.08 * 2.5, 0.62):
        o.append(line(X(t), y0, X(t), y1 + 20, 'p13-guide'))
    o.append(text(X(0.1), y0 - 8, T('ראשוני', 'primary'), 'dg-lab', 'middle'))
    o.append(text(X(0.41), y0 - 8, T('משני: קצב קבוע', 'secondary: constant rate'), 'dg-lab', 'middle'))
    o.append(text(X(0.78), y0 - 8, T('שלישוני', 'tertiary'), 'dg-lab', 'middle'))
    o.append(text(X(ts[-1]) - 6, Y(ep[-1]) + 4, T('קריעה', 'rupture'), 'dg-lab', 'end'))
    o.append(text(X(0.30), Y(0.74), T('מאמץ או טמפרטורה גבוהים יותר', 'higher stress or temperature'), 'p13-tc2'))
    o.append(lead(X(0.004), Y(ep[0]), X(0.48), Y(0.22)) + text(X(0.49), Y(0.21), T('עיבור מיידי בהעמסה', 'instant strain on loading')))
    o.append(text(x1, y0 + 16, T('זמן (בעומס ובטמפרטורה קבועים)', 'time (constant load and temperature)'), 'dg-ax', 'end'))
    o.append(text(x0 + 4, y1 - 8, T('עיבור', 'strain'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- residual stress
def resid_fig():
    o = [svg_open(440, 250, 'resid', T('מאמץ שיורי לאורך תפר ריתוך', 'Longitudinal residual stress across a butt weld'))]
    o.append(rect(40, 20, 360, 70, 'p13-plate') + rect(212, 20, 16, 70, 'p13-weld'))
    o.append(text(220, 14, T('תפר', 'weld'), 'dg-lab', 'middle'))
    x0, x1, yz = 40, 400, 172
    o.append(line(x0, yz, x1, yz, 'dg-frame') + line(220, 110, 220, 232, 'p13-guide'))
    xs = np.linspace(x0, x1, 200)
    def s(x):
        u = (x - 220) / 34.0
        return 1.0 * math.exp(-u * u) - 0.32 * math.exp(-((abs(x - 220) - 70) / 60.0) ** 2) * (1 - math.exp(-u * u))
    o.append(poly([(x, yz - 56 * s(x)) for x in xs], 'p13-curve'))
    o.append(line(x0, yz - 56, x1, yz - 56, 'dg-dash') + text(x1, yz - 60, T('כגבול הזרימה', 'about the yield strength'), 'dg-ax', 'end'))
    o.append(text(x0, yz - 6, T('מתיחה +', 'tension +'), 'dg-ax') + text(x0, yz + 16, T('לחיצה −', 'compression −'), 'dg-ax'))
    o.append(lead(252, yz - 42, 300, 124) + text(304, 128, T('מתיחה בתפר ובסביבתו', 'tension near the weld')))
    o.append(lead(300, yz + 10, 330, 214) + text(436, 218, T('לחיצה רחוק מהתפר', 'compression further out'), 'dg-lab', 'end'))
    o.append(text(x1, 244, T('המרחק מהתפר', 'distance from the weld'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- composites
def comp_minis():
    def lam():
        b = []
        for i, (ang, y) in enumerate(((0, 70), (45, 54), (-45, 38), (90, 22))):
            b.append('<g transform="translate(0,%d)">' % 0)
            b.append(poly([(14, y + 14), (94, y + 14), (114, y), (34, y)], 'p13-ply', True))
            g = []
            for k in range(7):
                t = (k + 0.5) / 7.0
                if ang == 0:
                    g.append(line(14 + 20 * t + 2, y + 14 - 14 * t, 94 + 20 * t - 2, y + 14 - 14 * t, 'p13-fib'))
                elif ang == 90:
                    xa = 16 + 76 * t
                    g.append(line(xa, y + 14, xa + 20, y, 'p13-fib'))
                else:
                    xa = 20 + 70 * t
                    g.append(line(xa, y + 14, xa + (24 if ang > 0 else 4), y + (2 if ang > 0 else 0), 'p13-fib'))
            b.append(''.join(g) + '</g>')
            b.append(text(127, y + 10, '%d°' % ang, 'dg-ax', 'start', ' style="font-size:10px"'))
        return mini(150, 100, ''.join(b))
    def woven():
        b = [rect(14, 14, 122, 72, 'p13-matrix')]
        for i in range(6):
            y = 20 + i * 11
            b.append(rect(14, y, 122, 7, 'p13-tow', 2))
        for j in range(10):
            x = 18 + j * 12
            for i in range(6):
                if (i + j) % 2 == 0:
                    b.append(rect(x, 18 + i * 11, 7, 11, 'p13-tow2', 2))
        return mini(150, 100, ''.join(b))
    def mmc():
        b = [rect(14, 14, 122, 72, 'p13-almat')]
        rng = np.random.default_rng(3)
        for _ in range(38):
            x, y = rng.uniform(20, 130), rng.uniform(20, 80)
            r = rng.uniform(2, 4.5)
            ang = rng.uniform(0, 3.14)
            pts = [(x + r * math.cos(ang + k * 2.1 + rng.uniform(-.3, .3)), y + r * math.sin(ang + k * 2.1)) for k in range(3)]
            b.append(poly(pts, 'p13-sic', True))
        return mini(150, 100, ''.join(b))
    return grid([
        (lam(), T('פולימר מחוזק בסיבי פחמן', 'Carbon fibre reinforced polymer'), T('שכבות של סיבים בכיוונים שונים, למשל ⁦0/45/−45/90⁩, נותנות חוזק דומה בכל כיוון במישור.', 'Plies at different angles, for example 0/45/−45/90, give similar strength in every in-plane direction.')),
        (woven(), T('פולימר מחוזק בסיבי זכוכית', 'Glass fibre reinforced polymer'), T('אריג של סיבי זכוכית ברזין. זה סוג הסיבים הנפוץ ביותר.', 'A woven glass fabric in resin. Glass is the most common fibre.')),
        (mmc(), T('מרוכב במטריצה מתכתית', 'Metal matrix composite'), T('חלקיקים קרמיים, למשל סיליקון קרביד, מפוזרים במטריצת אלומיניום.', 'Ceramic particles, such as silicon carbide, spread in an aluminium matrix.'))])


# ---------------------------------------------------------------- thermal
def thermal_fig():
    o = [svg_open(440, 200, 'therm', T('התפשטות תרמית והולכת חום', 'Thermal expansion and heat conduction'))]
    o.append(rect(20, 40, 160, 26, 'p13-ghost') + rect(20, 40, 190, 26, 'p13-hot'))
    o.append(line(20, 30, 20, 76, 'p13-wall0'))
    o.append(arrow(100, 88, 22, 88, 'p13-dim') + arrow(100, 88, 178, 88, 'p13-dim') + text(100, 102, 'L', 'dg-name', 'middle'))
    o.append(line(180, 76, 180, 92, 'p13-dim0') + line(210, 76, 210, 92, 'p13-dim0') + text(195, 104, 'ΔL', 'dg-name', 'middle'))
    o.append(text(100, 28, 'ΔL = α · L · ΔT', 'dg-name', 'middle'))
    # conduction through a wall
    o.append(rect(300, 30, 40, 120, 'p13-plate'))
    o.append(rect(250, 30, 50, 120, 'p13-hotside') + rect(340, 30, 50, 120, 'p13-coldside'))
    for y in (60, 90, 120):
        o.append(arrow(274, y, 370, y, 'p13-heat'))
    o.append(text(275, 24, 'T1', 'dg-name', 'middle') + text(365, 24, 'T2', 'dg-name', 'middle'))
    o.append(line(300, 162, 340, 162, 'p13-dim') + text(320, 176, 't', 'dg-name', 'middle'))
    o.append(text(320, 196, 'q = k · ΔT / t', 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- hydrogen embrittlement
def hemb_fig():
    o = [svg_open(440, 220, 'hemb', T('פריכות מימן: אטומי מימן נאספים באזור המאמץ', 'Hydrogen embrittlement: hydrogen gathers where the stress is'))]
    o.append(rect(20, 60, 400, 110, 'p13-plate'))
    o.append(path('M20,110 L150,110 L190,104 L190,116 L150,110', 'p13-crackf') + poly([(20, 106), (150, 108), (192, 110), (150, 112), (20, 114)], 'p13-crackv', True))
    rng = np.random.default_rng(5)
    for _ in range(70):
        x, y = rng.uniform(26, 414), rng.uniform(64, 166)
        d = math.hypot(x - 196, (y - 110) * 1.6)
        if d < 60 or rng.random() < 0.25:
            o.append(circ(x, y, 1.8, 'p13-h'))
    o.append(ell(196, 110, 44, 26, 'p13-zone'))
    o.append(arrow(430, 115, 430, 70, 'p13-force') + arrow(430, 115, 430, 160, 'p13-force'))
    o.append(text(220, 46, T('מימן נכנס: ציפוי, ניקוי בחומצה, ריתוך, קורוזיה', 'H enters: plating, pickling, welding, corrosion'), 'dg-lab', 'middle'))
    for x in (60, 120, 180):
        o.append(arrow(x, 52, x, 66, 'p13-hin'))
    o.append(lead(214, 128, 260, 196) + text(264, 200, T('ריכוז מימן מול קצה הסדק', 'hydrogen collects at the crack tip')))
    o.append(text(60, 196, T('מאמץ מתיחה', 'tensile stress'), 'dg-lab') + text(60, 212, T('הסדק גדל לאט, בלי עומס נוסף', 'the crack grows slowly, with no extra load'), 'dg-note'))
    o.append('</svg>')
    return ''.join(o)


# ---------------------------------------------------------------- the tab
def MATS(): return [('st', T('פלדה ⁦AISI 1018⁩', 'AISI 1018 steel')), ('al', T('אלומיניום ⁦6061-T6⁩', 'Aluminium 6061-T6')), ('ti', T('טיטניום ⁦Ti-6Al-4V⁩', 'Ti-6Al-4V titanium')), ('cu', T('נחושת ⁦Cu-OF⁩', 'Cu-OF copper'))]


def mat_src():
    return T('פלדה ⁦1018⁩: צפיפות ' + a('https://www.azom.com/article.aspx?ArticleID=9138', 'AZoM') + ', ⁦α⁩ ו-⁦k⁩ ' + a('https://www.azom.com/article.aspx?ArticleID=9145', T('AZoM', 'AZoM')) + '; אלומיניום ⁦6061-T6⁩: ' + a('https://Protolabs.com/media/1021492/6061-t651-cnc.pdf', 'Kaiser/Protolabs') +
             '; ⁦Ti-6Al-4V⁩: ' + a('https://alloysintl.com/titanium/titanium_6al-4v/', 'Alloys International') + '; נחושת ⁦Cu-OF⁩: ' + a('https://matmatch.com/materials/minfm94749-en-1652-grade-cu-of-h040', 'Matmatch') + '. הערכים טיפוסיים בטמפרטורת החדר.',
             'AISI 1018 steel: density ' + a('https://www.azom.com/article.aspx?ArticleID=9138', 'AZoM') + ', α and k ' + a('https://www.azom.com/article.aspx?ArticleID=9145', 'AZoM') + '; 6061-T6 aluminium: ' + a('https://Protolabs.com/media/1021492/6061-t651-cnc.pdf', 'Kaiser/Protolabs') +
             '; Ti-6Al-4V: ' + a('https://alloysintl.com/titanium/titanium_6al-4v/', 'Alloys International') + '; Cu-OF copper: ' + a('https://matmatch.com/materials/minfm94749-en-1652-grade-cu-of-h040', 'Matmatch') + '. Typical room-temperature values.')


def met_tab():
    h = ['<div class="met-sec" id="met-figs"><div class="dg-col">']
    TWI_T = a('https://www.twi-global.com/technical-knowledge/job-knowledge/mechanical-testing-tensile-testing-part-1-069', T('⁦TWI⁩, ניסוי מתיחה', 'TWI, tensile testing'))
    TM = a('https://www.totalmateria.com/articles/tensile-testing-of-metallic-materials', T('⁦Total Materia⁩, הגדרות ⁦ISO 6892-1⁩', 'Total Materia, ISO 6892-1 definitions'))
    h.append(card(T('ניסוי מתיחה: עקומת מאמץ–עיבור', 'Tensile test: the stress–strain curve'), ss_fig() +
        grid([('', T('מודול אלסטיות ⁦E⁩', "Young's modulus E"), T('השיפוע של הקטע הישר. עד שם החומר חוזר לאורכו כשמסירים את הכוח.', 'The slope of the straight part. Up to there the material springs back when the load is removed.')),
              ('', T('גבול זרימה ⁦Rp0.2⁩', 'Yield strength Rp0.2'), T('כשאין נקודת זרימה ברורה, מעבירים קו מקביל לקטע הישר בהיסט של ⁦0.2%⁩, והחיתוך עם העקומה הוא גבול הזרימה.', 'When there is no clear yield point, a line parallel to the straight part is drawn at a 0.2% offset; where it meets the curve is the yield strength.')),
              ('', T('חוזק מתיחה ⁦Rm⁩', 'Tensile strength Rm'), T('הכוח המרבי חלקי שטח החתך המקורי. אחריו נוצר צוואר והכוח יורד.', 'The maximum force divided by the original cross-section. After it a neck forms and the force drops.')),
              ('', T('התארכות בשבר ⁦A⁩', 'Elongation at break A'), T('ההתארכות הקבועה של אורך המדידה אחרי השבר, באחוזים. העיבור האלסטי חוזר, ולכן ⁦A⁩ קטן מהעיבור ברגע השבר.', 'The permanent extension of the gauge length after fracture, in percent. The elastic strain recovers, so A is less than the strain at the moment of fracture.')),
              ('', T('התקשות עבודה', 'Work hardening'), T('אחרי הזרימה צריך עוד מאמץ כדי להמשיך לעוות. אם פורקים וטוענים שוב, החומר מתחיל לזרום רק בנקודה שבה עצר.', 'After yielding, more stress is needed to keep deforming. Unload and reload, and the material yields again only where it stopped.')),
              ('', T('קשיחות', 'Toughness'), T('האנרגיה ליחידת נפח שהחומר בולע עד השבר: השטח מתחת לעקומה. חומר קשיח צריך גם חוזק וגם משיכות.', 'The energy per unit volume the material absorbs before fracture: the area under the curve. A tough material needs both strength and ductility.'))]) +
        src(TWI_T + '; ' + TM + '; ' + W('Toughness') + '; ' + a('https://www.wikipedia.org/wiki/Cold_worked', T('ויקיפדיה, התקשות עבודה', 'Wikipedia, work hardening')) + '. השרטוט סכמטי: הקטע האלסטי מוגדל כדי שיהיה אפשר לראות אותו.',
            TWI_T + '; ' + TM + '; ' + W('Toughness') + '; ' + a('https://www.wikipedia.org/wiki/Cold_worked', 'Wikipedia, work hardening') + '. The drawing is schematic: the elastic part is stretched so it can be seen.')))
    h.append(ex_card('tensile-ex', T('דוגמה פתורה: תוצאות ניסוי מתיחה', 'Worked example: tensile test results'),
        specimen_fig() + p('מוט עגול עם אורך מדידה פרופורציוני. מכניסים את המידות ואת הכוחות שנמדדו, ומקבלים את גבול הזרימה, חוזק המתיחה, ההתארכות ומודול האלסטיות.', 'A round bar with a proportional gauge length. Enter the dimensions and measured forces to get yield strength, tensile strength, elongation and Young\'s modulus.'),
        [inp('קוטר ⁦d0⁩ (מ"מ)', 'Diameter d0 (mm)', 'd0', '10', 0.01, 0.1), inp('אורך מדידה ⁦L0⁩ (מ"מ)', 'Gauge length L0 (mm)', 'l0', '50', 0.1, 1),
         inp('כוח ב-⁦0.2%⁩ (קילוניוטון)', 'Force at 0.2% (kN)', 'fp', '29.0', 0.1, 0), inp('כוח מרבי ⁦Fm⁩ (קילוניוטון)', 'Maximum force Fm (kN)', 'fm', '42.0', 0.1, 0),
         inp('אורך אחרי השבר ⁦Lu⁩ (מ"מ)', 'Length after fracture Lu (mm)', 'lu', '61.5', 0.1, 1),
         inp('בקטע האלסטי: תוספת כוח (קילוניוטון)', 'Elastic part: force step (kN)', 'df', '10', 0.1, 0), inp('ותוספת אורך (מ"מ)', 'and extension (mm)', 'dl', '0.031', 0.001, 0)],
        src(TWI_T + ' (אורך פרופורציוני ⁦L0 = 5.65·√S0⁩, ⁦El% = (Lu − L0)/L0⁩); ' + TM + '. המספרים בדוגמה הם ערכי הדגמה.',
            TWI_T + ' (proportional length L0 = 5.65·√S0, El% = (Lu − L0)/L0); ' + TM + '. The numbers are demo values.')))
    ETB = a('https://www.engineeringtoolbox.com/poissons-ratio-d_1224.html', 'Engineering ToolBox')
    h.append(card(T('יחס פואסון', "Poisson's ratio"), poisson_fig() +
        p('כשמותחים מוט הוא מתארך בכיוון הכוח ונעשה דק יותר בניצב לו. יחס פואסון ⁦ν⁩ הוא היחס בין העיבור לרוחב לעיבור לאורך, עם סימן מינוס. ברוב החומרים הוא בין ⁦0⁩ ל-⁦0.5⁩.', 'A stretched bar gets longer in the load direction and thinner across it. Poisson\'s ratio ν is the lateral strain over the axial strain, with a minus sign. For most materials it lies between 0 and 0.5.') +
        p('ערכים טיפוסיים: פלדה רכה ⁦0.30⁩, אלומיניום ⁦6061-T6⁩ ⁦0.35⁩, גומי קרוב ל-⁦0.5⁩.', 'Typical values: mild steel 0.30, 6061-T6 aluminium 0.35, rubber close to 0.5.') +
        src(ETB + '; ' + a('https://www.wikipedia.org/wiki/Poisson_ratio', T('ויקיפדיה, יחס פואסון', "Wikipedia, Poisson's ratio")) + '. השינוי בשרטוט מוגזם.', ETB + '; ' + a('https://www.wikipedia.org/wiki/Poisson_ratio', "Wikipedia, Poisson's ratio") + '. The change in the drawing is exaggerated.')))
    NPLB = a('https://www.npl.co.uk/getattachment/5eb3ae61-134d-4c19-9a88-d9c66cf67a02/brinell_hardness_co.pdf?lang=en-US', T('⁦NPL⁩, נוסחת ברינל לפי ⁦ISO 6506-1⁩', 'NPL, Brinell formula per ISO 6506-1'))
    NPLV = a('https://www.npl.co.uk/getattachment/28f61692-682e-459a-b29a-cd9b6ef7225e/vickers_hardness_co.pdf?lang=en-US', T('⁦NPL⁩, נוסחת ויקרס לפי ⁦ISO 6507-1⁩', 'NPL, Vickers formula per ISO 6507-1'))
    BIPM = a('https://www.bipm.org/documents/20126/63747533/HRC+Definition+%282021+WGH+approved%29.pdf/c3d67a3f-7017-6f12-5a01-bc4b25e80ffe', T('⁦BIPM⁩, כוחות ⁦HRC⁩', 'BIPM, HRC forces'))
    ISR = a('https://law.resource.org/pub/in/bis/S10/is.1586.2000.pdf', T('⁦IS 1586⁩: יחידת עומק ⁦0.002⁩ מ"מ', 'IS 1586: depth unit 0.002 mm'))
    h.append(card(T('שלוש שיטות קשיות', 'Three hardness methods'), hard_fig() +
        grid([('', T('קשיות ברינל ⁦HBW⁩', 'Brinell hardness HBW'), T('כדור קרביד בקוטר ⁦D⁩ נלחץ בכוח ⁦F⁩, ומודדים את קוטר השקע ⁦d⁩. הקשיות היא הכוח חלקי שטח השקע.', 'A carbide ball of diameter D is pressed with force F, and the dent diameter d is measured. Hardness is force over dent area.')),
              ('', T('קשיות ויקרס ⁦HV⁩', 'Vickers hardness HV'), T('פירמידת יהלום ריבועית בזווית ⁦136°⁩. מודדים את שני האלכסונים ומשתמשים בממוצע.', 'A square diamond pyramid at 136°. Both diagonals are measured and averaged.')),
              ('', T('קשיות רוקוול ⁦HRC⁩', 'Rockwell hardness HRC'), T('חרוט יהלום ⁦120°⁩. כוח מקדים ⁦98.07⁩ ניוטון, כוח כולל ⁦1471⁩ ניוטון, וחוזרים לכוח המקדים. מודדים את הפרש העומק ⁦h⁩, ו-⁦HRC = 100 − h/0.002⁩ (⁦h⁩ במ"מ).', 'A 120° diamond cone. Preliminary force 98.07 N, total force 1471 N, then back to the preliminary force. The depth difference h is measured, and HRC = 100 − h/0.002 (h in mm).'))]) +
        src(NPLB + '; ' + NPLV + '; ' + BIPM + '; ' + ISR + '; ' + a('https://materials.co.uk/rockwell.htm', T('⁦materials.co.uk⁩: חרוט ⁦120°⁩ וסולמות', 'materials.co.uk: 120° cone and scales')) + '.',
            NPLB + '; ' + NPLV + '; ' + BIPM + '; ' + ISR + '; ' + a('https://materials.co.uk/rockwell.htm', 'materials.co.uk: 120° cone and scales') + '.')))
    h.append(ex_card('hard-ex', T('דוגמה פתורה: חישוב קשיות', 'Worked example: hardness calculation'),
        p('שלוש מדידות: שקע ברינל, שקע ויקרס ועומק רוקוול. החישוב מראה את הנוסחה של כל שיטה.', 'Three measurements: a Brinell dent, a Vickers dent and a Rockwell depth. The calculation shows each method\'s formula.'),
        [inp('ברינל: כוח ⁦F⁩ (ניוטון)', 'Brinell: force F (N)', 'bf', '29420', 1, 1), inp('ברינל: קוטר כדור ⁦D⁩ (מ"מ)', 'Brinell: ball D (mm)', 'bd', '10', 0.1, 0.1),
         inp('ברינל: קוטר שקע ⁦d⁩ (מ"מ)', 'Brinell: dent d (mm)', 'bdd', '4.00', 0.01, 0.01), inp('ויקרס: כוח ⁦F⁩ (ניוטון)', 'Vickers: force F (N)', 'vf', '294.2', 0.1, 0.1),
         inp('ויקרס: אלכסון ⁦d1⁩ (מ"מ)', 'Vickers: diagonal d1 (mm)', 'v1', '0.50', 0.001, 0.001), inp('ויקרס: אלכסון ⁦d2⁩ (מ"מ)', 'Vickers: diagonal d2 (mm)', 'v2', '0.52', 0.001, 0.001),
         inp('רוקוול ⁦C⁩: הפרש עומק ⁦h⁩ (מ"מ)', 'Rockwell C: depth h (mm)', 'rh', '0.080', 0.001, 0)],
        src('⁦HBW = 0.102·2F / (πD(D − √(D² − d²)))⁩ לפי ' + NPLB + '; ⁦HV = 0.1891·F/d²⁩ לפי ' + a('https://www.wikipedia.org/wiki/VHN_value', T('ויקיפדיה, ויקרס', 'Wikipedia, Vickers')) + '; ⁦HRC = 100 − h/0.002⁩ לפי ' + ISR + '. המדידות הן ערכי הדגמה.',
            'HBW = 0.102·2F / (πD(D − √(D² − d²))) per ' + NPLB + '; HV = 0.1891·F/d² per ' + a('https://www.wikipedia.org/wiki/VHN_value', 'Wikipedia, Vickers') + '; HRC = 100 − h/0.002 per ' + ISR + '. The measurements are demo values.')))
    HU = a('https://eis.hu.edu.jo/ACUploads/10526/CH%206.pdf', T('סיכום ⁦Shigley⁩, פרק ⁦6⁩', 'Shigley notes, chapter 6'))
    h.append(card(T('עייפות וגבול עייפות', 'Fatigue and the endurance limit'), cycle_fig() +
        p('בעייפות החלק נשבר אחרי מחזורי עומס רבים, במאמץ נמוך בהרבה מחוזק המתיחה. מתארים את המחזור במאמץ המרבי, המזערי, הממוצע והמשרעת ⁦σa⁩, וביחס ⁦R⁩.', 'In fatigue a part breaks after many load cycles, at a stress far below its tensile strength. A cycle is described by its maximum, minimum and mean stress, its amplitude σa and the ratio R.') +
        sn_fig() +
        p('בפלדות העקומה משתטחת: מתחת לגבול העייפות החלק לא נשבר. לפי ⁦Shigley⁩ אפשר להעריך את הגבול של מוט ניסוי ב-⁦0.5·Rm⁩ עד ⁦Rm = 1400⁩ מגפ"ס, ומעל זה ⁦700⁩ מגפ"ס. באלומיניום אין גבול עייפות, ומוסרים את החוזק ב-⁦5·10⁸⁩ מחזורים. בחלק אמיתי הגבול נמוך יותר בגלל פני השטח, הגודל ושינויי החתך.', 'In steels the curve flattens: below the endurance limit the part does not break. Per Shigley the test-bar limit can be estimated as 0.5·Rm up to Rm = 1400 MPa, and 700 MPa above it. Aluminium has no endurance limit, and strength is quoted at 5·10⁸ cycles. In a real part the limit is lower because of surface, size and changes of section.') +
        src(HU + '; ' + a('https://www.secs.oakland.edu/~latcha/ME4300/SM_PDF/CH6.pdf', T('פתרונות ⁦Shigley⁩: לאלומיניום אין גבול עייפות', 'Shigley solutions: aluminium has no endurance limit')) + '. עקומת ⁦S–N⁩ סכמטית.',
            HU + '; ' + a('https://www.secs.oakland.edu/~latcha/ME4300/SM_PDF/CH6.pdf', 'Shigley solutions: aluminium has no endurance limit') + '. The S–N curve is schematic.')))
    h.append(card(T('זחילה', 'Creep'), creep_fig() +
        p('זחילה היא עיוות קבוע שגדל עם הזמן תחת עומס קבוע, בעיקר בטמפרטורה גבוהה. בשלב הראשוני הקצב יורד, בשלב המשני הוא כמעט קבוע ומזערי, ובשלב השלישוני הוא עולה עד הקריעה. מאמץ או טמפרטורה גבוהים יותר מקצרים את הזמן עד הקריעה.', 'Creep is permanent strain that grows with time under constant load, mainly at high temperature. In the primary stage the rate falls, in the secondary stage it is almost constant and at its minimum, and in the tertiary stage it rises until rupture. Higher stress or temperature shortens the time to rupture.') +
        src(a('https://www.ae.msstate.edu/vlsm/materials/creep/creep.htm', T('⁦Mississippi State⁩, שלבי הזחילה', 'Mississippi State, creep stages')) + '; ' + a('https://www.mtu.edu/materials/k12/experiments/creep/index.html', '⁦Michigan Tech⁩') + '. העקומות סכמטיות.',
            a('https://www.ae.msstate.edu/vlsm/materials/creep/creep.htm', 'Mississippi State, creep stages') + '; ' + a('https://www.mtu.edu/materials/k12/experiments/creep/index.html', 'Michigan Tech') + '. The curves are schematic.')))
    h.append(card(T('מאמץ שיורי', 'Residual stress'), resid_fig() +
        p('מאמץ שיורי הוא מאמץ שנשאר בחלק בלי שום עומס חיצוני. בריתוך המתכת ליד התפר מתכווצת בקירור והחומר הקר מסביב מונע ממנה, ולכן בתפר נשאר מאמץ מתיחה, שיכול להגיע עד גבול הזרימה, ורחוק ממנו מאמץ לחיצה שמאזן אותו.', 'Residual stress is stress left in a part with no external load. In a weld the metal near the seam contracts as it cools and the cold metal around holds it back, so tension stays in the weld, up to the yield strength, balanced by compression further away.') +
        p('מאמץ מתיחה שיורי מזיק לעייפות, לשבר פריך ולקורוזיה. מאמץ לחיצה ליד פני השטח, למשל אחרי ירי כדוריות או ריקוע, דווקא מאט סדקים.', 'Tensile residual stress harms fatigue, brittle fracture and corrosion. Compression near the surface, for example after shot peening or hammer peening, slows cracks instead.') +
        src(a('https://www.twi-global.com/technical-knowledge/published-papers/measurement-and-modelling-of-residual-stresses-in-offshore-circumferential-welds', T('⁦TWI⁩: עד גבול הזרימה, והשפעות', 'TWI: up to yield, and effects')) + '; ' + a('https://digital.library.adelaide.edu.au/dspace/bitstream/2440/61746/9/01front.pdf', T('⁦Adelaide⁩: מתיחה בתפר, לחיצה רחוק ממנו', 'Adelaide: tension at the weld, compression further away')) + '; ' + a('https://hse.gov.uk/RESEARCH/rrhtm/rr938.htm', 'HSE') + '. הפרופיל סכמטי.',
            a('https://www.twi-global.com/technical-knowledge/published-papers/measurement-and-modelling-of-residual-stresses-in-offshore-circumferential-welds', 'TWI: up to yield, and effects') + '; ' + a('https://digital.library.adelaide.edu.au/dspace/bitstream/2440/61746/9/01front.pdf', 'Adelaide: tension at the weld, compression further away') + '; ' + a('https://hse.gov.uk/RESEARCH/rrhtm/rr938.htm', 'HSE') + '. The profile is schematic.')))
    h.append(card(T('חומרים מרוכבים', 'Composite materials'),
        p('חומר מרוכב בנוי ממטריצה ומחיזוק. הסיבים נושאים את העומס לאורכם, והמטריצה מחזיקה אותם יחד. לכן התכונות תלויות בכיוון: לאורך הסיב החומר חזק מאוד, ולרוחבו הרבה פחות.', 'A composite is made of a matrix and a reinforcement. The fibres carry load along their length and the matrix holds them together. So properties depend on direction: very strong along the fibre, far weaker across it.') +
        comp_minis() +
        src(a('https://en.wikipedia.org/wiki/Carbon-fiber_reinforced_polymer', T('ויקיפדיה, פולימר מחוזק בסיבי פחמן', 'Wikipedia, CFRP')) + '; ' + a('https://www.wikipedia.com/wiki/Fibre-composite', T('ויקיפדיה, סיבי זכוכית הם הנפוצים', 'Wikipedia, glass is the most common fibre')) + '; ' + a('https://en.wikipedia.org/wiki/Metal_matrix_composite', T('ויקיפדיה, מרוכב במטריצה מתכתית', 'Wikipedia, MMC')) + '; ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12122501', T('פטנט ⁦US12122501⁩: שכבות ⁦0/−45/45/90⁩', 'patent US12122501: 0/−45/45/90 plies')) + '. השרטוטים סכמטיים.',
            a('https://en.wikipedia.org/wiki/Carbon-fiber_reinforced_polymer', 'Wikipedia, CFRP') + '; ' + a('https://www.wikipedia.com/wiki/Fibre-composite', 'Wikipedia, glass is the most common fibre') + '; ' + a('https://en.wikipedia.org/wiki/Metal_matrix_composite', 'Wikipedia, MMC') + '; ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12122501', 'patent US12122501: 0/−45/45/90 plies') + '. The drawings are schematic.')))
    mats = MATS()
    h.append(card(T('התפשטות תרמית ומוליכות תרמית', 'Thermal expansion and thermal conductivity'), thermal_fig() +
        p('מקדם ההתפשטות התרמית ⁦α⁩ אומר בכמה מתארך כל מטר בחימום של מעלה אחת. מוליכות תרמית ⁦k⁩ אומרת כמה חום עובר דרך החומר: שטף החום דרך דופן שווה ל-⁦k⁩ כפול הפרש הטמפרטורות חלקי העובי.', 'The coefficient of thermal expansion α is how much each metre lengthens per degree of heating. Thermal conductivity k is how much heat passes through the material: the heat flux through a wall is k times the temperature difference over the thickness.')))
    h.append(ex_card('therm-ex', T('דוגמה פתורה: התארכות ושטף חום', 'Worked example: expansion and heat flux'),
        p('בוחרים חומר, ומקבלים את ההתארכות של מוט ואת שטף החום דרך דופן באותו חומר.', 'Choose a material to get the expansion of a bar and the heat flux through a wall of the same material.'),
        [selbox('חומר', 'Material', 'm', mats, 'al'), inp('אורך המוט ⁦L⁩ (מ"מ)', 'Bar length L (mm)', 'l', '500', 1, 1), inp('שינוי טמפרטורה ⁦ΔT⁩ (מעלות)', 'Temperature change ΔT (K)', 'dt', '60', 1),
         inp('עובי הדופן ⁦t⁩ (מ"מ)', 'Wall thickness t (mm)', 't', '10', 0.1, 0.1)],
        '<div class="dg-src">' + T('מקורות: ', 'Sources: ') + mat_src() + '</div>'))
    h.append(ex_card('dens-ex', T('דוגמה פתורה: משקל חלק לפי צפיפות', 'Worked example: part mass from density'),
        p('גוש מלבני עם חורים עוברים. המסה היא הנפח כפול הצפיפות, והטבלה משווה את אותו חלק בארבעה חומרים.', 'A rectangular block with through holes. Mass is volume times density, and the table compares the same part in four materials.'),
        [inp('אורך (מ"מ)', 'Length (mm)', 'a', '120', 1, 1), inp('רוחב (מ"מ)', 'Width (mm)', 'b', '80', 1, 1), inp('עובי (מ"מ)', 'Thickness (mm)', 'c', '20', 1, 1),
         inp('מספר חורים', 'Number of holes', 'n', '4', 1, 0), inp('קוטר חור (מ"מ)', 'Hole diameter (mm)', 'hd', '10', 0.5, 0), selbox('חומר', 'Material', 'm', mats, 'st')],
        '<div class="dg-src">' + T('מקורות: ', 'Sources: ') + mat_src() + '</div>'))
    h.append(card(T('פריכות מימן', 'Hydrogen embrittlement'), hemb_fig() +
        p('אטומי מימן קטנים מספיק כדי לחדור לפלדה. הם נאספים באזורים של מאמץ מתיחה, כמו קצה של סדק, ומחלישים את הקשר בין האטומים. החלק יכול להיסדק שעות או ימים אחרי ההרכבה, בלי עומס נוסף. ככל שהפלדה חזקה יותר, היא רגישה יותר.', 'Hydrogen atoms are small enough to enter steel. They gather where there is tensile stress, such as a crack tip, and weaken the bonds between atoms. The part can crack hours or days after assembly, with no extra load. The stronger the steel, the more sensitive it is.') +
        p('סדק מימן בריתוך מוסבר בדף הריתוך, יחד עם ארבעת התנאים שלו.', 'Hydrogen cracking in welds is explained on the welding page, with its four conditions.') +
        src(a('https://www.twi-global.com/technical-knowledge/faqs/what-is-hydrogen-embrittlement', T('⁦TWI⁩, פריכות מימן', 'TWI, hydrogen embrittlement')) + '; ' + a('https://pmc.ncbi.nlm.nih.gov/articles/PMC8194130', T('סקירה ב-⁦PMC⁩: רוב הפלדות הפריטיות רגישות', 'PMC review: most ferritic steels are susceptible')) + '. השרטוט סכמטי.',
            a('https://www.twi-global.com/technical-knowledge/faqs/what-is-hydrogen-embrittlement', 'TWI, hydrogen embrittlement') + '; ' + a('https://pmc.ncbi.nlm.nih.gov/articles/PMC8194130', 'PMC review: most ferritic steels are susceptible') + '. The drawing is schematic.')))
    h.append(card(T('ריתוכיות ושווה ערך פחמן', 'Weldability and carbon equivalent'),
        p('דוגמה פתורה לשווה ערך פחמן ⁦IIW⁩, ודוגמה לחימום מוקדם לפי ⁦EN 1011-2⁩, נמצאות בלשונית השרטוטים בדף הריתוך.', 'A worked IIW carbon-equivalent example, and a preheat example per EN 1011-2, are in the drawings tab of the welding page.') +
        '<p class="dg-p"><a href="welding.html#sub=figs">' + T('לשרטוטים ולדוגמאות בדף הריתוך ←', 'Go to the welding drawings and examples →') + '</a></p>'))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


CSS13 = '''<style>
.p13-curve{fill:none;stroke:var(--orange);stroke-width:2.6}.p13-curve2{fill:none;stroke:var(--red);stroke-width:2.2;stroke-dasharray:6 3}.p13-tough{fill:var(--orange);fill-opacity:.12}
.p13-offset{stroke:var(--blue);stroke-width:1.4;stroke-dasharray:5 3}.p13-unl{stroke:var(--green);stroke-width:1.6;stroke-dasharray:4 3}.p13-unlh{fill:var(--green)}
.p13-rec{stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 3}.p13-x{fill:var(--red)}.p13-lead{stroke:var(--muted);stroke-width:.9}
.p13-metal{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p13-gauge{stroke:var(--red);stroke-width:1.6}.p13-dim{stroke:var(--text);stroke-width:1.1}.p13-dimh{fill:var(--text)}.p13-dim0{stroke:var(--muted);stroke-width:.8}
.p13-ghost{fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3}.p13-force{stroke:var(--red);stroke-width:2.2}.p13-forceh{fill:var(--red)}
.p13-dent{fill:var(--card);stroke:var(--text);stroke-width:1}.p13-ball{fill:#7d8896;stroke:var(--text);stroke-width:1}.p13-dia{fill:#cfe3f2;stroke:var(--text);stroke-width:1}.p13-holder{fill:#8d99a8;stroke:var(--text);stroke-width:1}
.p13-sq{fill:none;stroke:var(--orange);stroke-width:1.6}.p13-diag{stroke:var(--orange);stroke-width:.9;stroke-dasharray:3 2}.p13-lvl{stroke:var(--blue);stroke-width:1;stroke-dasharray:3 2}
.p13-steel{fill:none;stroke:var(--blue);stroke-width:2.6}.p13-al{fill:none;stroke:var(--orange);stroke-width:2.6;stroke-dasharray:7 4}.dg .p13-tsteel{fill:var(--blue);font-size:11px;font-weight:700}.dg .p13-tal{fill:var(--orange);font-size:11px;font-weight:700}
.p13-guide{stroke:var(--muted);stroke-width:.8;stroke-dasharray:2 3}.dg .p13-tc2{fill:var(--red);font-size:11px;font-weight:700}
.p13-plate{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p13-weld{fill:#c9a640;stroke:var(--text);stroke-width:.8}
.p13-ply{fill:#3d4450;fill-opacity:.85;stroke:var(--text);stroke-width:.6}.p13-fib{stroke:#d7dde5;stroke-width:.9}.p13-matrix{fill:#e7dcb4;stroke:var(--text);stroke-width:.6}
.p13-tow{fill:#cfe3f2;stroke:#6f8aa3;stroke-width:.6}.p13-tow2{fill:#a9c8e2;stroke:#6f8aa3;stroke-width:.6}.p13-almat{fill:#c9cfd6;stroke:var(--text);stroke-width:.6}.p13-sic{fill:#3d4450;stroke:#1d1f24;stroke-width:.4}
.p13-hot{fill:var(--red);fill-opacity:.25;stroke:var(--text);stroke-width:1}.p13-wall0{stroke:var(--text);stroke-width:3}
.p13-hotside{fill:var(--red);fill-opacity:.16}.p13-coldside{fill:var(--blue);fill-opacity:.16}.p13-heat{stroke:var(--red);stroke-width:2}.p13-heath{fill:var(--red)}
.p13-h{fill:var(--blue)}.p13-zone{fill:var(--blue);fill-opacity:.1;stroke:var(--blue);stroke-width:1;stroke-dasharray:4 3}.p13-crackf{fill:none}.p13-crackv{fill:var(--card);stroke:var(--red);stroke-width:1.4}
.p13-hin{stroke:var(--blue);stroke-width:1.6}.p13-hinh{fill:var(--blue)}
</style>'''


def pages():
    return [('metallurgy', '<button class="met-tab" onclick="showMet(\'phase\',this)">', '<div class="met-sec" id="met-phase">', 'met',
             lambda: '<button class="met-tab" onclick="showMet(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), met_tab)]
