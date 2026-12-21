"""Batch 9: gears (gears page, tab "figs") and springs (springs page, tab "figs").
Calculations in figs.js: CALC['pair-ex'], 'lewis-ex', 'plan-ex', 'spring-ex'."""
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


def pol(cx, cy, r, th):
    """Polar to SVG: th in radians, measured from +x, counter-clockwise, y up."""
    return (cx + r * math.cos(th), cy - r * math.sin(th))


def arc_d(cx, cy, r, t0, t1, n=40):
    pts = [pol(cx, cy, r, t0 + (t1 - t0) * i / n) for i in range(n + 1)]
    return 'M' + ' L'.join('%s,%s' % (f(x), f(y)) for x, y in pts)


def inv(a_): return math.tan(a_) - a_


def involute_psi(z, m, alpha, r):
    """Half tooth-thickness angle of a standard involute tooth at radius r (r >= base radius)."""
    R = z * m / 2; rb = R * math.cos(alpha)
    r = max(r, rb)
    phi = math.acos(rb / r)
    return math.pi / (2 * z) + inv(alpha) - inv(phi)


def gear_outline(cx, cy, z, m, alpha, centers, x=0.0, gen=None, n=24):
    """Outline of the teeth centred at the given angles (radians), from the left root to the right root.
    gen: list of (r, psi) from a rack-generation sweep; otherwise the ideal involute."""
    R = z * m / 2; ra = R + m * (1 + x); rf = R - m * (1.25 - x)
    if gen is None:
        rb = R * math.cos(alpha)
        rs = [rf] + [max(rf, rb) + (ra - max(rf, rb)) * i / n for i in range(n + 1)]
        prof = [(r, min(math.pi / z, involute_psi(z, m, alpha, r))) for r in rs]
    else:
        prof = gen
    half = math.pi / z
    pts = []
    cs = sorted(centers, reverse=True)       # left to right in SVG = decreasing angle
    for k, c in enumerate(cs):
        if k == 0:
            pts.append(pol(cx, cy, prof[0][0], c + half))
        for r, ps in prof:                  # left flank going up
            pts.append(pol(cx, cy, r, c + ps))
        for r, ps in reversed(prof):        # right flank going down
            pts.append(pol(cx, cy, r, c - ps))
        if k < len(cs) - 1:
            nxt = cs[k + 1]
            for i in range(1, 8):
                pts.append(pol(cx, cy, prof[0][0], c - prof[0][1] - (c - prof[0][1] - nxt - prof[0][1]) * i / 8))
        else:
            pts.append(pol(cx, cy, prof[0][0], c - half))
    return pts


def rack_generated(z, x, alpha=math.radians(20)):
    """Profile (r, psi) of a tooth cut by a standard rack (addendum 1.25m, no tip radius), m = 1, by a sweep on a polar grid."""
    R = z / 2.0; rf = R - 1.25 + x; ra = R + 1 + x
    half = math.pi / z
    rs = np.linspace(rf, ra, 90)
    th = np.linspace(-half, half, 241)       # angle from the tooth centre line (+y axis)
    RR, TH = np.meshgrid(rs, th, indexing='ij')
    X0 = -RR * np.sin(TH); Y0 = RR * np.cos(TH)   # tooth centre on +y
    removed = np.zeros_like(RR, dtype=bool)
    pm = math.pi; ta = math.tan(alpha)
    ytip = R + x - 1.25
    for ph in np.linspace(-1.3, 1.3, 521):
        c, s = math.cos(ph), math.sin(ph)
        Xw = c * X0 - s * Y0; Yw = s * X0 + c * Y0
        Xr = Xw + R * ph                        # rack frame (rack moves with -R*phi)
        Xc = np.abs(np.mod(Xr, pm) - pm / 2)    # distance to the nearest cutter tooth, at (k + 0.5)·pi
        dy = Yw - ytip
        halfw = pm / 4 - 1.25 * ta + dy * ta    # cutter half width grows upwards from the tip
        removed |= (dy >= 0) & (Xc <= halfw)
    prof = []
    mid = len(th) // 2
    for i, r in enumerate(rs):
        row = removed[i]
        if row[mid]:
            continue
        j = mid
        while j + 1 < len(th) and not row[j + 1]:
            j += 1
        prof.append((float(r), float(th[j])))
    return prof


def teeth_circle(cx, cy, r, z, h, cls, phase=0.0):
    """Schematic gear: a circle with trapezoid teeth of height h outside radius r (for type sketches)."""
    pts = []
    for k in range(z):
        a0 = phase + 2 * math.pi * k / z; w = math.pi / z
        for da, rr in ((-w * 0.5, r), (-w * 0.3, r + h), (w * 0.3, r + h), (w * 0.5, r)):
            pts.append(pol(cx, cy, rr, a0 + da))
    return poly(pts, cls, True)


def teeth_ring(cx, cy, r, z, h, cls, phase=0.0):
    """Internal teeth pointing inwards from radius r."""
    pts = []
    for k in range(z):
        a0 = phase + 2 * math.pi * k / z; w = math.pi / z
        for da, rr in ((-w * 0.5, r), (-w * 0.3, r - h), (w * 0.3, r - h), (w * 0.5, r)):
            pts.append(pol(cx, cy, rr, a0 + da))
    return poly(pts, cls, True)


# ================================================================ GEARS
def geo_fig():
    z, m, al = 40, 18.0, math.radians(20)
    R = z * m / 2; ra = R + m; rf = R - 1.25 * m; rb = R * math.cos(al)
    cx, cy = 220, 40 + ra
    o = [svg_open(440, 330, 'ggeo', T('גאומטריה של שיני גלגל', 'Gear tooth geometry'))]
    half = math.pi / (2 * z)
    centers = [math.pi / 2 - half + k * 2 * math.pi / z for k in range(-5, 6)]
    gp = gear_outline(cx, cy, z, m, al, centers)
    o.append('<clipPath id="p9geo-%s"><rect x="0" y="0" width="440" height="250"/></clipPath><g clip-path="url(#p9geo-%s)">' % (B.LANG, B.LANG))
    o.append(poly(gp + [(gp[-1][0], 330), (gp[0][0], 330)], 'p9-gear', True))
    o.append('</g>')
    o.append(poly([(0, 250)] + [(20 + 20 * k, 250 + (4 if k % 2 else -4)) for k in range(21)] + [(440, 250)], 'p9-break'))
    span0, span1 = math.radians(90 - 33), math.radians(90 + 33)
    o.append(path(arc_d(cx, cy, ra, span0, span1), 'p9-tipc'))
    o.append(path(arc_d(cx, cy, R, span0, span1), 'p9-pitch'))
    o.append(path(arc_d(cx, cy, rb, span0, span1), 'p9-base'))
    o.append(path(arc_d(cx, cy, rf, span0, span1), 'p9-rootc'))
    # pitch point and pressure angle
    P = pol(cx, cy, R, math.pi / 2)
    L1 = 90
    o.append(line(P[0] - L1 * math.cos(al), P[1] - L1 * math.sin(al), P[0] + 150 * math.cos(al), P[1] + 150 * math.sin(al), 'p9-loa'))
    o.append(line(P[0] - 120, P[1], P[0] + 30, P[1], 'dg-dash'))
    o.append(path('M%s,%s A100,100 0 0,1 %s,%s' % (f(P[0] - 100), f(P[1]), f(P[0] - 100 * math.cos(al)), f(P[1] - 100 * math.sin(al))), 'p9-angle'))
    o.append(text(P[0] - 108, P[1] - 30, 'α = 20°', 'dg-name', 'end'))
    o.append(circ(P[0], P[1], 3.5, 'dg-pt'))
    # radial dimensions ha / hf on a tooth to the right
    th = math.pi / 2 - half - 3 * 2 * math.pi / z
    th2 = th - 0.012
    for r0, r1, lab, dy in ((R, ra, 'ha = 1.00 m', -2), (rf, R, 'hf = 1.25 m', 12)):
        p0 = pol(cx, cy, r0, th2); p1 = pol(cx, cy, r1, th2)
        o.append(line(p0[0], p0[1], p1[0], p1[1], 'm-dim'))
        for q in (p0, p1):
            o.append(line(q[0] - 4, q[1] - 1.5, q[0] + 4, q[1] + 1.5, 'm-dim'))
    pa = pol(cx, cy, (R + ra) / 2, th2); o.append(text(pa[0] + 9, pa[1] + 2, 'ha', 'dg-lab p9-halo'))
    pb = pol(cx, cy, (rf + R) / 2, th2); o.append(text(pb[0] + 9, pb[1] + 6, 'hf', 'dg-lab p9-halo'))
    # circular pitch on the left
    c1 = math.pi / 2 - half - 2 * 2 * math.pi / z
    t0 = c1 - half; t1 = t0 + 2 * math.pi / z
    q = [pol(cx, cy, R + 4, t0 + (t1 - t0) * i / 20) for i in range(21)]
    o.append(poly(q, 'p9-pitchdim'))
    mid = pol(cx, cy, ra + 12, (t0 + t1) / 2)
    o.append(text(mid[0], mid[1], 'p = πm', 'dg-name', 'middle'))
    # circle labels (left side, below the teeth)
    labs = ((ra, T('מעגל ראש ⁦da⁩', 'tip circle da'), 'p9-tl'), (R, T('מעגל חלוקה ⁦d = zm⁩', 'pitch circle d = zm'), 'p9-pl'),
            (rb, T('מעגל בסיס ⁦db⁩', 'base circle db'), 'p9-bl'), (rf, T('מעגל רגל ⁦df⁩', 'root circle df'), 'p9-rl'))
    labs = labs + ((0, T('קו הלחץ', 'line of action'), 'p9-loa'), (0, T('פסיעה ⁦p⁩', 'pitch p'), 'p9-pitchdim'))
    ys = (280, 298, 316)
    for i, (r, lab, cls) in enumerate(labs):
        xx = 16 + (i % 2) * 210; yy = ys[i // 2]
        o.append(line(xx, yy - 4, xx + 18, yy - 4, cls)); o.append(text(xx + 24, yy, lab, 'dg-ax'))
    o.append(text(P[0] + 10, P[1] - 24, T('נקודת חלוקה', 'pitch point'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def backlash_mini():
    o = path('M10,70 L22,26 L40,26 L52,70', 'p9-gear') + path('M58,6 L70,50 L88,50 L100,6', 'p9-gear')
    o += line(44, 40, 67, 40, 'm-dim') + text(56, 34, 'j', 'dg-name', 'middle')
    return mini(110, 74, o)


def involute_fig():
    o = [svg_open(440, 210, 'ginv', T('אינבולוטה: חוט שמתפרק ממעגל הבסיס', 'Involute: a string unwinding from the base circle'))]
    cx, cy, rb = 110, 128, 70
    o.append(circ(cx, cy, rb, 'p9-basefill'))
    o.append(circ(cx, cy, 3, 'dg-pt'))
    t0 = math.pi / 2
    curve = []
    for i in range(0, 61):
        ph = i * 1.6 / 60
        T_ = pol(cx, cy, rb, t0 - ph)
        tan = (-math.sin(t0 - ph), -math.cos(t0 - ph))
        P_ = (T_[0] + rb * ph * tan[0], T_[1] + rb * ph * tan[1])
        curve.append(P_)
    for ph in (0.5, 1.0, 1.5):
        T_ = pol(cx, cy, rb, t0 - ph)
        tan = (-math.sin(t0 - ph), -math.cos(t0 - ph))
        P_ = (T_[0] + rb * ph * tan[0], T_[1] + rb * ph * tan[1])
        o.append(line(T_[0], T_[1], P_[0], P_[1], 'p9-string'))
        o.append(circ(T_[0], T_[1], 2.5, 'q-pt')); o.append(circ(P_[0], P_[1], 3, 'dg-pt'))
    o.append(poly(curve, 'h6-curve'))
    o.append(text(cx, cy + 20, T('מעגל בסיס', 'base circle'), 'dg-ax', 'middle'))
    o.append(text(250, 40, T('אינבולוטה', 'involute'), 'dg-name'))
    o.append(text(214, 112, T('החוט תמיד משיק למעגל', 'the string stays tangent'), 'dg-ax'))
    o.append(text(214, 126, T('והוא הנורמל לפרופיל', 'and is normal to the profile'), 'dg-ax'))
    o.append(text(300, 178, T('כל הנורמלים עוברים בקו אחד ישר,', 'all normals lie on one straight line,'), 'dg-ax', 'middle'))
    o.append(text(300, 194, T('ולכן יחס המהירויות קבוע', 'so the speed ratio is constant'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def contact_fig():
    z1, z2, m, al = 18, 36, 16.0, math.radians(20)
    r1, r2 = z1 * m / 2, z2 * m / 2; a_ = r1 + r2
    ra1, ra2 = r1 + m, r2 + m; rb1, rb2 = r1 * math.cos(al), r2 * math.cos(al)
    c1x, cy = 40, 160; c2x = c1x + a_
    o = [svg_open(440, 312, 'gcr', T('יחס מגע: אורך קו המגע לחלק פסיעת הבסיס', 'Contact ratio: length of contact over base pitch'))]
    for cx, ra, r, rb in ((c1x, ra1, r1, rb1), (c2x, ra2, r2, rb2)):
        o.append(circ(cx, cy, ra, 'p9-tipc')); o.append(circ(cx, cy, r, 'p9-pitch')); o.append(circ(cx, cy, rb, 'p9-base')); o.append(circ(cx, cy, 2.5, 'dg-pt'))
    o.append(line(c1x, cy, c2x, cy, 'dg-dash'))
    Px, Py = c1x + r1, cy
    # line of action: tangent to both base circles, through P, inclined by alpha to the vertical
    T1 = (c1x + rb1 * math.cos(al), cy - rb1 * math.sin(al))     # upper side of gear 1
    T2 = (c2x - rb2 * math.cos(al), cy + rb2 * math.sin(al))     # lower side of gear 2
    o.append(line(T1[0], T1[1], T2[0], T2[1], 'p9-loa'))
    ux, uy = (T2[0] - T1[0]), (T2[1] - T1[1]); Ln = math.hypot(ux, uy); ux, uy = ux / Ln, uy / Ln
    sA = math.sqrt(ra2 ** 2 - rb2 ** 2); sE = math.sqrt(ra1 ** 2 - rb1 ** 2)
    A = (T2[0] - ux * sA, T2[1] - uy * sA); E = (T1[0] + ux * sE, T1[1] + uy * sE)
    o.append(line(A[0], A[1], E[0], E[1], 'p9-contact'))
    for q, lab, dx, dy in ((A, 'A', -18, 12), (E, 'E', 9, 4), (T1, 'T₁', -22, -2), (T2, 'T₂', 9, 6)):
        o.append(circ(q[0], q[1], 3.2, 'q-pt')); o.append(text(q[0] + dx, q[1] + dy, lab, 'dg-lab'))
    o.append(circ(Px, Py, 3.5, 'dg-pt')); o.append(text(Px + 8, Py - 6, 'P', 'dg-lab'))
    gA = math.hypot(E[0] - A[0], E[1] - A[1]) / m; pb = math.pi * math.cos(al)
    eps = gA / pb
    o.append(text(c1x + 8, cy - 8, 'O₁ · z₁ = %d' % z1, 'dg-ax'))
    o.append(text(430, cy - 8, 'z₂ = %d · O₂ →' % z2, 'dg-ax', 'end'))
    o.append(text(430, 24, T('קטע ⁦AE⁩ = קו המגע', 'segment AE = path of contact'), 'dg-lab', 'end'))
    o.append(text(430, 42, 'εα = AE / (π·m·cos α) ≈ %s' % ('%.2f' % eps), 'dg-name', 'end'))
    o.append(text(430, 288, T('מעגל ראש: קו מלא', 'tip circle: solid'), 'dg-ax', 'end')); o.append(text(430, 304, T('חלוקה: מקווקו · בסיס: נקודות', 'pitch: dashed · base: dotted'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o), eps


def undercut_fig():
    o = [svg_open(440, 220, 'gund', T('חיתוך תחתי והסטת פרופיל', 'Undercut and profile shift'))]
    z, m = 10, 30.0
    for k, (x, cx, lab) in enumerate(((0.0, 110, T('⁦x = 0⁩: חיתוך תחתי', 'x = 0: undercut')), (0.5, 330, T('⁦x = +0.5⁩: בלי חיתוך תחתי', 'x = +0.5: no undercut')))):
        R = z * m / 2; cy = 240
        prof = [(r * m, ps) for r, ps in rack_generated(z, x)]
        centers = [math.pi / 2 + j * 2 * math.pi / z for j in (-2, -1, 0, 1, 2)]
        gp = gear_outline(cx, cy, z, m, math.radians(20), centers, x=x, gen=prof)
        o.append('<clipPath id="p9c%d-%s"><rect x="%d" y="0" width="216" height="194"/></clipPath><g clip-path="url(#p9c%d-%s)">' % (k, B.LANG, cx - 108, k, B.LANG))
        o.append(poly(gp + [(gp[-1][0], 260), (gp[0][0], 260)], 'p9-gearfill', True))
        rb = R * math.cos(math.radians(20))
        o.append(path(arc_d(cx, cy, rb, math.radians(90 - 40), math.radians(90 + 40)), 'p9-base'))
        o.append(path(arc_d(cx, cy, R, math.radians(90 - 40), math.radians(90 + 40)), 'p9-pitch'))
        o.append('</g>')
        o.append(text(cx, 18, lab, 'dg-name', 'middle'))
        if x == 0:
            rm = rb - 0.25 * m
            psm = min(prof, key=lambda t: abs(t[0] - rm))[1]
            q = pol(cx, cy, rm, math.pi / 2 + psm)
            o.append(circ(q[0], q[1], 13, 'p9-mark'))
            o.append(text(q[0] - 30, q[1] + 34, T('הרגל נאכלת', 'root cut away'), 'dg-ax p9-halo', 'middle'))
        else:
            P0 = pol(cx, cy, R, math.radians(90 + 18)); P1 = pol(cx, cy, R + x * m, math.radians(90 + 18))
            o.append(line(P0[0], P0[1], P1[0], P1[1], 'm-dim2'))
            o.append(text(P1[0] - 2, P1[1] - 8, 'x·m', 'dg-lab', 'middle'))
    o.append(text(220, 212, T('מעגל הבסיס (נקודות) זהה בשני הגלגלים', 'The base circle (dotted) is the same in both'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def lewis_fig():
    o = [svg_open(440, 210, 'glew', T('נוסחת לואיס: השן כקורה זיזית', 'Lewis: the tooth as a cantilever'))]
    base, top = 170, 46
    o.append(rect(60, base, 320, 14, 'p9-body'))
    # tooth (trapezoid with root fillets)
    o.append(path('M150,%d Q170,%d 172,%d L196,%d L244,%d L268,%d Q270,%d 290,%d Z' % (base, base, base - 22, top, top, base - 22, base, base), 'p9-tooth'))
    # inscribed parabola tangent at the root (uniform strength)
    pts = [(220 - 37 * math.sqrt((yy - top) / (base - 22 - top)), yy) for yy in np.linspace(base - 22, top, 24)]
    pts2 = [(220 + 37 * math.sqrt((yy - top) / (base - 22 - top)), yy) for yy in np.linspace(top, base - 22, 24)]
    o.append(poly(pts + pts2, 'p9-parab'))
    o.append(line(183, base - 22, 257, base - 22, 'p9-crit'))
    o.append(text(262, base - 18, T('חתך קריטי ⁦t⁩', 'critical section t'), 'dg-lab'))
    o.append(arrow(130, top, 214, top, 'p9-force'))
    o.append(text(124, top + 5, 'Ft', 'dg-name', 'end'))
    o.append(line(360, top, 360, base - 22, 'm-dim')); o.append(text(366, (top + base) / 2 - 8, T('זרוע ⁦l⁩', 'arm l'), 'dg-lab'))
    o.append(line(356, top, 364, top, 'm-dim')); o.append(line(356, base - 22, 364, base - 22, 'm-dim'))
    o.append(text(20, 24, 'σ = Ft / (b · m · Y)', 'dg-name'))
    o.append(text(220, 204, T('הפרבולה: קורה בחוזק אחיד שמשיקה לשן בחתך הקריטי', 'parabola: a uniform-strength beam tangent at the critical section'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def pair_fig():
    o = [svg_open(440, 230, 'gpair', T('יחס העברה בזוג גלגלים', 'Gear ratio of a pair'))]
    x1, x2, cy = 95, 242, 115
    o.append(teeth_circle(x1, cy, 48, 12, 9, 'p9-g1', 0.0))
    o.append(teeth_circle(x2, cy, 90, 24, 9, 'p9-g2', math.pi / 24 + math.pi))
    o.append(circ(x1, cy, 6, 'p9-hub')); o.append(circ(x2, cy, 8, 'p9-hub'))
    o.append(path('M%d,%d A66,66 0 0,1 %d,%d' % (x1 - 30, cy - 59, x1 + 30, cy - 59), 'm-arrow')); o.append(path('M%d,%d l-8,-4 l1,8 Z' % (x1 + 32, cy - 58), 'm-arrowhead'))
    o.append(path('M%d,%d A108,108 0 0,0 %d,%d' % (x2 - 40, cy + 100, x2 + 40, cy + 100), 'm-arrow')); o.append(path('M%d,%d l-9,-1 l4,7 Z' % (x2 + 42, cy + 99), 'm-arrowhead'))
    o.append(text(x1, cy + 78, 'z₁ = 12', 'dg-lab', 'middle'))
    lx = 352
    for k, (s_, cls) in enumerate((('i = z₂/z₁', 'dg-name'), ('= n₁/n₂', 'dg-name'), ('z₁ = 12, z₂ = 24', 'dg-ax'), ('n₂ = n₁/2', 'dg-ax'), (T('כיוון הפוך', 'opposite turn'), 'dg-ax'))):
        o.append(text(lx, 70 + k * 22, s_, cls))
    o.append('</svg>')
    return ''.join(o)


def planet_fig():
    o = [svg_open(440, 260, 'gplan', T('ממסרה כוכבית: שמש, כוכבים, טבעת ונושא', 'Planetary set: sun, planets, ring and carrier'))]
    cx, cy = 150, 130
    zs, zp = 18, 18; zr = zs + 2 * zp; s = 3.0
    rs, rp, rr = zs * s / 2, zp * s / 2, zr * s / 2
    o.append(circ(cx, cy, rr + 16, 'p9-ringbody')); o.append(teeth_ring(cx, cy, rr + 3, zr, 6, 'p9-ringteeth'))
    o.append(circ(cx, cy, rr - 3, 'p9-void'))
    o.append(teeth_ring(cx, cy, rr + 3, zr, 6, 'p9-ringteeth2'))
    for k in range(3):
        a0 = math.pi / 2 + k * 2 * math.pi / 3
        px, py = pol(cx, cy, rs + rp, a0)
        o.append(teeth_circle(px, py, rp - 3, zp, 6, 'p9-planet', a0))
        o.append(line(cx, cy, px, py, 'p9-carrier')); o.append(circ(px, py, 5, 'p9-pin'))
    o.append(teeth_circle(cx, cy, rs - 3, zs, 6, 'p9-sun', math.pi / zs))
    o.append(circ(cx, cy, 7, 'p9-hub'))
    lx = 292
    for i, (cls, he, en) in enumerate((('p9-sun', 'שמש ⁦zS⁩', 'sun zS'), ('p9-planet', 'כוכבים ⁦zP⁩', 'planets zP'), ('p9-ringteeth', 'טבעת ⁦zR⁩', 'ring zR'), ('p9-carrierk', 'נושא (זרוע)', 'carrier (arm)'))):
        y = 40 + i * 22
        o.append(rect(lx, y - 10, 14, 12, cls)); o.append(text(lx + 20, y, T(he, en), 'dg-lab'))
    o.append(text(lx, 140, 'zR = zS + 2·zP', 'dg-name'))
    o.append(text(lx, 164, T('טבעת קבועה, שמש נכנסת:', 'ring fixed, sun in:'), 'dg-ax'))
    o.append(text(lx, 182, 'i = 1 + zR/zS', 'dg-name'))
    o.append(text(lx, 206, T('בדוגמה ⁦18/18/54⁩:', 'here 18/18/54:'), 'dg-ax'))
    o.append(text(lx, 224, 'i = 1 + 54/18 = 4', 'dg-name'))
    o.append('</svg>')
    return ''.join(o)


def gear_minis():
    def m(kind):
        if kind == 'spur':
            o = rect(14, 18, 82, 38, 'p9-g1') + ''.join(line(20 + k * 9, 18, 20 + k * 9, 56, 'p9-tl2') for k in range(9))
        elif kind == 'helical':
            o = rect(14, 18, 82, 38, 'p9-g1') + ''.join(line(14 + k * 9, 56, 28 + k * 9, 18, 'p9-tl2') for k in range(8)) + arrow(60, 66, 100, 66, 'p9-thrust')
        elif kind == 'bevel':
            o = poly([(14, 60), (40, 22), (70, 22), (96, 60)], 'p9-g1', True) + ''.join(line(18 + k * 10, 60, 43 + k * 3.2, 22, 'p9-tl2') for k in range(9))
            o += line(55, 70, 55, 4, 'dg-dash')
        elif kind == 'internal':
            o = circ(55, 37, 33, 'p9-ringbody') + teeth_ring(55, 37, 27, 20, 4, 'p9-ringteeth') + circ(55, 37, 23, 'p9-void') + teeth_ring(55, 37, 27, 20, 4, 'p9-ringteeth2') + teeth_circle(55, 48, 9, 9, 3, 'p9-planet')
        elif kind == 'face':
            o = path('M10,46 A45,12 0 0,0 100,46 L100,52 A45,12 0 0,1 10,52 Z', 'p9-g1') + ''.join(rect(14 + k * 10, 34 + (abs(k - 4) ** 2) * 0.35, 5, 8, 'p9-tl3') for k in range(9))
            o += teeth_circle(55, 18, 7, 8, 3, 'p9-planet')
        elif kind == 'rack':
            o = rect(6, 52, 98, 12, 'p9-g1') + ''.join(poly([(8 + k * 12, 52), (11 + k * 12, 44), (15 + k * 12, 44), (18 + k * 12, 52)], 'p9-g1', True) for k in range(8))
            o += teeth_circle(55, 26, 12, 10, 4, 'p9-planet') + arrow(70, 70, 100, 70, 'p9-thrust')
        elif kind == 'worm':
            o = rect(8, 46, 94, 18, 'p9-g1') + ''.join(line(12 + k * 10, 64, 20 + k * 10, 46, 'p9-tl2') for k in range(9)) + teeth_circle(55, 22, 16, 16, 4, 'p9-planet')
        elif kind == 'strain':
            o = circ(55, 37, 32, 'p9-ringteeth') + circ(55, 37, 27, 'p9-void') + path('M55,11 C82,14 82,60 55,63 C28,60 28,14 55,11 Z', 'p9-flex') + path('M55,16 C76,18 76,56 55,58 C34,56 34,18 55,16 Z', 'p9-wg')
            o += circ(55, 11, 3, 'dg-pt') + circ(55, 63, 3, 'dg-pt')
        elif kind == 'planet':
            o = circ(55, 37, 33, 'p9-ringbody') + circ(55, 37, 26, 'p9-void') + teeth_circle(55, 37, 8, 8, 3, 'p9-sun')
            o += ''.join(teeth_circle(55 + 16 * math.cos(t), 37 - 16 * math.sin(t), 6, 7, 2.5, 'p9-planet') for t in (math.pi / 2, math.pi / 2 + 2.094, math.pi / 2 + 4.189))
        return mini(110, 74, o)
    return grid([
        (m('spur'), T('גלגל שיניים ישר', 'Spur gear'), T('השיניים מקבילות לציר. פשוט לייצור ולא יוצר כוח צירי, אבל השן נכנסת למגע בבת אחת ולכן הוא רועש יותר במהירות גבוהה.', 'The teeth are parallel to the axis. Simple to make and it creates no axial force, but each tooth comes into contact all at once, so it is noisier at high speed.')),
        (m('helical'), T('גלגל שיניים הליקלי (משופע)', 'Helical gear'), T('השיניים בזווית לציר ונכנסות למגע בהדרגה, ולכן הוא חלק ושקט יותר. בתמורה הוא יוצר כוח צירי שמסבים צריכים לשאת. בשיניים כפולות בצורת חץ הכוח מתקזז.', 'The teeth are at an angle to the axis and engage gradually, so it runs smoother and quieter. In return it produces axial thrust that the bearings must carry. Double helical (herringbone) teeth cancel it.')),
        (m('bevel'), T('גלגל שיניים קוני', 'Bevel gear'), T('לצירים שנחתכים בזווית. כל גלגל הוא חלק מחרוט שקודקודו בנקודת החיתוך של הצירים. כששני הגלגלים זהים והזווית ⁦90°⁩ קוראים להם ⁦miter⁩.', 'For axes that intersect at an angle. Each gear is a slice of a cone whose apex is where the axes meet. With equal tooth counts at 90° they are called miter gears.')),
        (m('internal'), T('גלגל שיניים פנימי', 'Internal gear'), T('השיניים פונות פנימה, אל הציר. גלגל קטן שמשתלב בתוכו מסתובב באותו כיוון, וזה הבסיס של ממסרה כוכבית.', 'The teeth point inwards, towards the axis. A small gear meshing inside it turns in the same direction, which is the basis of a planetary set.')),
        (m('face'), T('גלגל שיניים פני (כתר)', 'Face (crown) gear'), T('השיניים בולטות מפני הדיסקה בזווית ישרה למישור שלה, ומשתלבות בגלגל ישר שצירו מאונך.', 'The teeth project from the face of the disc at right angles to its plane, and mesh with a spur pinion on a perpendicular axis.')),
        (m('rack'), T('מסרק וגלגל שיניים', 'Rack and pinion'), T('המסרק הוא מוט ישר עם שיניים. כשהגלגל מסתובב המסרק נע בקו ישר: בכל סיבוב הוא עובר את היקף מעגל החלוקה, ⁦π·m·z⁩. משמש למשל בהגה של רכב.', 'The rack is a straight toothed bar. When the pinion turns, the rack moves in a straight line: π·d = π·m·z per turn. Used, for example, in car steering.')),
        (m('worm'), T('תולעת וגלגל תולעת', 'Worm and worm wheel'), T('בתולעת עם התחלה אחת, כל סיבוב שלה מקדם את הגלגל בשן אחת, כך שהיחס הוא מספר השיניים של הגלגל חלקי מספר ההתחלות. לרוב הגלגל לא יכול לסובב את התולעת (נעילה עצמית), אבל זה תלוי בזווית ההובלה ובחיכוך, ובתולעת עם כמה התחלות זה לא מובטח. החיכוך גם מוריד את הנצילות.', 'With a single-start worm, each turn advances the wheel by one tooth, so the ratio is the wheel teeth over the number of starts. Often the wheel cannot drive the worm (self-locking), but that depends on the lead angle and friction and is not assured with multi-start worms. The friction also lowers the efficiency.')),
        (m('strain'), T('ממסרת גל מתיחה (⁦Harmonic⁩)', 'Strain wave gear (harmonic)'), T('מחולל גל אליפטי מעוות שרוול גמיש עם שיניים חיצוניות, והוא משתלב בטבעת קשיחה בשני אזורים בלבד. לשרוול בדרך כלל שתי שיניים פחות מהטבעת, ולכן בכל סיבוב של המחולל הוא זז שתי שיניים: עם ⁦100⁩ ו-⁦98⁩ שיניים היחס הוא ⁦49⁩ (⁦98⁩ חלקי ⁦2⁩). כמעט בלי חופש.', 'An elliptical wave generator deforms a flexible spline with external teeth, which meshes with a rigid circular spline in two zones only. The flexspline usually has two teeth fewer, so each turn of the generator walks it by two teeth: with 100 and 98 teeth the ratio is 98/2 = 49. Almost no backlash.')),
        (m('planet'), T('ממסרה כוכבית (פלנטרית)', 'Planetary gear set'), T('שמש במרכז, כמה כוכבים סביבה וטבעת פנימית. מחזיקים אחד משלושת האיברים, ומקבלים יחס שונה לפי מה שמוחזק. הכוח מתחלק בין הכוכבים, ולכן היא קומפקטית לעומס שהיא מעבירה.', 'A sun in the middle, several planets around it and an internal ring. One of the three members is held, and the ratio depends on which. The load is shared between the planets, so it is compact for the torque it carries.'))])


def gears_tab():
    h = ['<div id="gear-figs" class="gear-sec"><div class="dg-col">']
    KHK = a('https://www.slideshare.net/aljabbery/calculation-of-gear-dimensions-cccccccccccccccccccccccccccccccccccccccccccccccccccckhkpdf', T('⁦KHK⁩, חישוב מידות גלגלים', 'KHK, calculation of gear dimensions'))
    KHKT = a('https://www.khkgears.us/media/1247/standards-in-terminology.pdf', T('⁦KHK⁩, מונחים', 'KHK, terminology'))
    h.append(card(T('מידות השן: מודול, מעגלים וזווית לחץ', 'Tooth dimensions: module, circles and pressure angle'), geo_fig() +
        p('המודול ⁦m⁩ קובע את גודל השן: קוטר החלוקה הוא ⁦d = z·m⁩ והפסיעה על מעגל החלוקה ⁦p = π·m⁩. בשן תקנית ⁦ha = 1.00m⁩ מעל מעגל החלוקה ו-⁦hf = 1.25m⁩ מתחתיו, ולכן ⁦da = d + 2m⁩ ו-⁦df = d − 2.5m⁩. מעגל הבסיס ⁦db = d·cos α⁩ הוא המעגל שממנו נבנית האינבולוטה. זווית הלחץ המקובלת היום ⁦20°⁩.', 'The module m sets the tooth size: the pitch diameter is d = z·m and the pitch on the pitch circle is p = π·m. A standard tooth has ha = 1.00m above the pitch circle and hf = 1.25m below it, so da = d + 2m and df = d − 2.5m. The base circle db = d·cos α is the circle the involute is built from. The usual pressure angle today is 20°.') +
        grid([(backlash_mini(), T('חופש (⁦Backlash⁩)', 'Backlash'), T('המרווח בין שן לשן הנגדית, שמורגש כשהכיוון מתהפך. משאירים חופש בכוונה בשביל השימון, שגיאות ייצור, כפיפה תחת עומס והתפשטות תרמית, אחרת הגלגלים נתקעים. מודדים אותו לאורך מעגל החלוקה. כלל אצבע: ⁦0.03m⁩ עד ⁦0.05m⁩.', 'The gap between a tooth and the mating tooth, felt when the direction reverses. Some is left on purpose for lubrication, manufacturing errors, deflection under load and thermal expansion, otherwise the gears jam. It is measured along the pitch circle. Rule of thumb: 0.03m to 0.05m.'))]) +
        src(KHK + '; ' + KHKT + '; ' + W('Backlash_(engineering)', 'Backlash') + '. השן בשרטוט נבנתה מאינבולוטה אמיתית: ⁦z = 40⁩, ⁦α = 20°⁩.',
            KHK + '; ' + KHKT + '; ' + W('Backlash_(engineering)', 'Backlash') + '. The tooth in the drawing is a true involute: z = 40, α = 20°.')))
    h.append(card(T('פרופיל אינבולוטי', 'The involute profile'), involute_fig() +
        p('כמעט כל גלגלי השיניים היום בנויים מאינבולוטה: הקו שמצייר קצה של חוט מתוח כשמפרקים אותו ממעגל הבסיס. הנורמל לפרופיל תמיד משיק למעגל הבסיס, ולכן נקודות המגע של זוג גלגלים נעות על קו ישר אחד וזווית הלחץ קבועה. היתרון המעשי: היחס נשאר קבוע גם כשמרחק המרכזים זז מעט.', 'Almost all gears today use the involute: the curve traced by the end of a taut string unwound from the base circle. The normal to the profile is always tangent to the base circle, so the contact points of a gear pair move along one straight line and the pressure angle is constant. The practical gain: the ratio stays constant even when the centre distance shifts slightly.') +
        src(W('Gear') + '; ' + W('Involute_gear'), W('Gear') + '; ' + W('Involute_gear'))))
    cf, eps = contact_fig()
    h.append(card(T('יחס מגע', 'Contact ratio'), cf +
        p('יחס המגע אומר כמה זוגות שיניים נמצאים במגע בממוצע. המגע מתחיל בנקודה ⁦A⁩, שבה מעגל הראש של הגלגל המונע חותך את קו הלחץ, ונגמר ב-⁦E⁩. מחלקים את אורך ⁦AE⁩ בפסיעת הבסיס ⁦π·m·cos α⁩. אם היחס קטן מ-⁦1⁩, יש רגע שבו אף זוג שיניים לא נוגע.', 'The contact ratio says how many tooth pairs are in contact on average. Contact begins at A, where the tip circle of the driven gear crosses the line of action, and ends at E. The length AE is divided by the base pitch π·m·cos α. Below 1 there is a moment when no pair touches.') +
        src(a('https://arxiv.org/pdf/1204.2636', '⁦arXiv 1204.2636⁩') + '; ' + a('https://www.khkgears.us/media/1286/the-importance-of-contact-ratios.pdf', '⁦KHK⁩, יחס מגע') + '. בשרטוט ⁦z = 18/36⁩, ⁦α = 20°⁩, שיניים תקניות.',
            a('https://arxiv.org/pdf/1204.2636', 'arXiv 1204.2636') + '; ' + a('https://www.khkgears.us/media/1286/the-importance-of-contact-ratios.pdf', 'KHK, contact ratios') + '. Drawing: z = 18/36, α = 20°, standard teeth.')))
    UND = a('https://www.khkgears.us/media/1284/addendum-modification-and-undercut.pdf', T('⁦KHK⁩, הסטה וחיתוך תחתי', 'KHK, addendum modification and undercut'))
    h.append(card(T('חיתוך תחתי והסטת פרופיל', 'Undercut and profile shift'), undercut_fig() +
        p('כשמכרסמים גלגל עם מעט שיניים בכלי בצורת מסרק, קצה הכלי אוכל את רגל השן מתחת למעגל הבסיס. זה חיתוך תחתי: השן נחלשת ויחס המגע יורד. בזווית לחץ ⁦20°⁩ ובשן תקנית צריך לפחות ⁦17⁩ שיניים כדי להימנע ממנו. אם צריך פחות, מרחיקים את הכלי מהמרכז בשיעור ⁦x·m⁩ (הסטת פרופיל). השן נעשית עבה יותר ברגל, ומעגל הבסיס לא משתנה.', 'When a gear with few teeth is cut with a rack-shaped tool, the tool tip eats into the root below the base circle. This is undercut: the tooth is weakened and the contact ratio drops. At 20° and standard teeth at least 17 teeth are needed to avoid it. With fewer, the tool is moved away from the centre by x·m (profile shift). The tooth becomes thicker at the root, and the base circle does not change.') +
        src(UND + '; ' + a('https://www.gearsolutions.com/departments/tooth-tips/addendum-modification-and-undercut/', '⁦Gear Solutions⁩') + '; ' + a('https://www.tec-science.com/?p=5769', '⁦tec-science⁩, הסטת פרופיל') + '. השיניים בשרטוט חושבו בהדמיה של כלי מסרק תקני על גלגל של ⁦10⁩ שיניים.',
            UND + '; ' + a('https://www.gearsolutions.com/departments/tooth-tips/addendum-modification-and-undercut/', 'Gear Solutions') + '; ' + a('https://www.tec-science.com/?p=5769', 'tec-science, profile shift') + '. The teeth in the drawing were computed by simulating a standard rack cutter on a 10-tooth gear.')))
    h.append(card(T('סוגי גלגלי שיניים', 'Types of gears'), gear_minis() +
        src(W('Gear') + '; ' + W('Worm_drive') + '; ' + W('Strain_wave_gearing') + '; ' + a('https://patents.google.com/patent/US7552664B2', 'פטנט ⁦US7552664B2⁩') + '; ' + W('Epicyclic_gearing') + '. השרטוטים סכמטיים.',
            W('Gear') + '; ' + W('Worm_drive') + '; ' + W('Strain_wave_gearing') + '; ' + a('https://patents.google.com/patent/US7552664B2', 'patent US7552664B2') + '; ' + W('Epicyclic_gearing') + '. The drawings are schematic.')))
    h.append(card(T('יחס העברה', 'Gear ratio'), pair_fig() +
        p('היחס בין מספרי השיניים הוא היחס ההפוך בין המהירויות: הגלגל הקטן מסתובב מהר יותר, והמומנט גדל באותו יחס (פחות ההפסדים). שני גלגלים חיצוניים מסתובבים בכיוונים הפוכים. גלגל ביניים לא משנה את היחס, רק את הכיוון. ברכבת של כמה שלבים מכפילים את היחסים.', 'The ratio of the tooth counts is the inverse ratio of the speeds: the small gear turns faster, and the torque rises by the same ratio (less losses). Two external gears turn in opposite directions. An idler does not change the ratio, only the direction. In a multi-stage train the ratios multiply.') +
        src(KHK + '; ' + a('https://www.scribd.com/doc/259413482/Gear-Guide', T('⁦KHK⁩, מדריך גלגלים', 'KHK, gear guide')), KHK + '; ' + a('https://www.scribd.com/doc/259413482/Gear-Guide', 'KHK, gear guide'))))
    MH = a('https://online.flippingbook.com/view/954046886/894', "⁦Machinery's Handbook⁩")
    h.append(ex_card('pair-ex', T('דוגמה פתורה: זוג גלגלים, מידות ויחס מגע', 'Worked example: a gear pair, dimensions and contact ratio'),
        p('גלגלים ישרים תקניים בלי הסטה. מכניסים מודול, מספרי שיניים וזווית לחץ, ומקבלים את המידות, את היחס ואת יחס המגע. ערכי ברירת המחדל הם הדוגמה של ⁦KHK⁩.', 'Standard spur gears without profile shift. Enter the module, the tooth counts and the pressure angle to get the dimensions, the ratio and the contact ratio. The defaults are the KHK example.'),
        [inp('מודול ⁦m⁩ (מ"מ)', 'Module m (mm)', 'm', '3', 0.25, 0.2), inp('שיניים בגלגל הקטן ⁦z₁⁩', 'Pinion teeth z₁', 'z1', '12', 1, 6), inp('שיניים בגלגל הגדול ⁦z₂⁩', 'Gear teeth z₂', 'z2', '24', 1, 6),
         selbox('זווית לחץ', 'Pressure angle', 'al', [('20', '20°'), ('14.5', '14.5°'), ('25', '25°')], '20'), inp('מהירות הגלגל הקטן (סל"ד)', 'Pinion speed (rpm)', 'n1', '1450', 10, 0)],
        src('מידות לפי ' + KHK + '; יחס מגע לפי ' + a('https://arxiv.org/pdf/1204.2636', '⁦arXiv 1204.2636⁩') + '; יחס מגע של ⁦1.4⁩ לפחות, ⁦1.15⁩ במקרים קיצוניים, לפי ' + MH + '; מינימום ⁦17⁩ שיניים ב-⁦20°⁩ לפי ' + UND + '.',
            'dimensions per ' + KHK + '; contact ratio per ' + a('https://arxiv.org/pdf/1204.2636', 'arXiv 1204.2636') + '; contact ratio of at least 1.4, 1.15 in extreme cases, per ' + MH + '; minimum 17 teeth at 20° per ' + UND + '.')))
    SH = a('https://highered.mheducation.com/sites/dl/free/9814595284/1054140/Budynas_Chapter_14.pdf', T('⁦Shigley⁩, פרק ⁦14⁩ (טבלה ⁦14-2⁩)', 'Shigley, chapter 14 (table 14-2)'))
    h.append(card(T('חוזק כפיפה של השן: נוסחת לואיס', 'Tooth bending strength: the Lewis equation'), lewis_fig() +
        p('לואיס מתייחס לשן כאל קורה זיזית שהכוח המשיקי פועל על קצהָּ. בתוך השן אפשר לחסום פרבולה, שהיא קורה בחוזק אחיד, והיא משיקה לשן בחתך הקריטי. מקדם הצורה ⁦Y⁩ מרכז את הגאומטריה, והוא תלוי במספר השיניים. נוסחת לואיס היא הבסיס לשיטת ⁦AGMA⁩, שמוסיפה מקדמים לריכוז מאמצים, לחלוקת העומס ולעייפות.', 'Lewis treats the tooth as a cantilever with the tangential force at its tip. A parabola, which is a uniform-strength beam, can be inscribed in the tooth and touches it at the critical section. The form factor Y collects the geometry and depends on the number of teeth. The Lewis equation is the basis of the AGMA method, which adds factors for stress concentration, load sharing and fatigue.') +
        src(SH, SH)))
    h.append(ex_card('lewis-ex', T('דוגמה פתורה: מאמץ כפיפה בשן', 'Worked example: tooth bending stress'),
        p('מכניסים את המומנט על הגלגל הקטן, מהירות, מודול, רוחב שן ומספר שיניים. החישוב מוצא את הכוח המשיקי, את מקדם המהירות לפי שיטת הייצור, ואת המאמץ לפי לואיס. משווים למאמץ מותר שמכניסים לפי החומר והטיפול.', 'Enter the torque on the pinion, the speed, the module, the face width and the tooth count. The calculation finds the tangential force, the velocity factor for the manufacturing method and the Lewis stress. Compare with an allowable stress you enter for the material and treatment.'),
        [inp('מומנט על הגלגל (ניוטון·מטר)', 'Pinion torque (N·m)', 't', '60', 1, 0), inp('מהירות (סל"ד)', 'Speed (rpm)', 'n', '1450', 10, 0), inp('מודול ⁦m⁩ (מ"מ)', 'Module m (mm)', 'm', '2.5', 0.25, 0.2),
         inp('רוחב שן ⁦b⁩ (מ"מ)', 'Face width b (mm)', 'b', '25', 1, 1),
         selbox('מספר שיניים ⁦z⁩', 'Teeth z', 'y', [('0.245|12', '12'), ('0.277|14', '14'), ('0.296|16', '16'), ('0.309|18', '18'), ('0.322|20', '20'), ('0.337|24', '24'), ('0.359|30', '30'), ('0.384|38', '38'), ('0.409|50', '50'), ('0.435|75', '75'), ('0.447|100', '100')], '0.322|20'),
         selbox('שיטת ייצור', 'Manufacturing', 'kv', [('cast', T('יציקה', 'cast profile')), ('cut', T('כרסום', 'cut or milled')), ('hob', T('הובינג או חריצה', 'hobbed or shaped')), ('grind', T('שייבינג או השחזה', 'shaved or ground'))], 'hob'),
         inp('מאמץ מותר (מגה-פסקל)', 'Allowable stress (MPa)', 'sa', '200', 5, 1)],
        src('הנוסחה, מקדם הצורה ⁦Y⁩ ומקדם המהירות ⁦Kv⁩ לפי ' + SH + '. המאמץ המותר הוא ערך הדגמה: הכניסו את הערך של החומר שלכם. לואיס הוא הערכה ראשונה; לתכנון מלא משתמשים ב-⁦AGMA⁩ או ב-⁦ISO 6336⁩.',
            'equation, form factor Y and velocity factor Kv per ' + SH + '. The allowable stress is a demo value: enter your material\'s. Lewis is a first estimate; full design uses AGMA or ISO 6336.')))
    KHKP = a('https://www.scribd.com/document/505568955/Section-3', T('⁦KHK⁩, תנאי מספר שיניים בממסרה כוכבית', 'KHK, tooth-count conditions for planetary sets'))
    CMS = a('https://doc.comsol.com/6.4/doc/com.comsol.help.models.mbd.planetary_gear_train/models.mbd.planetary_gear_train.pdf', T('⁦COMSOL⁩, טבלת יחסים', 'COMSOL, ratio table'))
    h.append(card(T('ממסרה כוכבית', 'Planetary gear set'), planet_fig() +
        p('כשהטבעת קבועה, השמש נכנסת והנושא יוצא, מתקבל היחס הגבוה ביותר ⁦1 + zR/zS⁩, והכיוון נשמר. כשהשמש קבועה והטבעת נכנסת, היחס ⁦1 + zS/zR⁩. כשהנושא קבוע, הטבעת מסתובבת הפוך מהשמש ביחס ⁦zR/zS⁩. כדי שהגלגלים ייכנסו זה לזה, ⁦zR = zS + 2·zP⁩, וכדי לפזר ⁦N⁩ כוכבים במרווחים שווים, ⁦(zS + zR)/N⁩ חייב להיות מספר שלם.', 'With the ring fixed, the sun in and the carrier out, the ratio is the highest, 1 + zR/zS, and the direction is kept. With the sun fixed and the ring in, the ratio is 1 + zS/zR. With the carrier fixed, the ring turns against the sun by zR/zS. For the gears to mesh, zR = zS + 2·zP, and to space N planets equally, (zS + zR)/N must be a whole number.') +
        src(CMS + '; ' + KHKP + '; ' + a('https://www.tec-science.com/?p=5351', '⁦tec-science⁩') + '. השרטוט סכמטי.', CMS + '; ' + KHKP + '; ' + a('https://www.tec-science.com/?p=5351', 'tec-science') + '. The drawing is schematic.')))
    h.append(ex_card('plan-ex', T('דוגמה פתורה: יחס בממסרה כוכבית', 'Worked example: planetary ratio'),
        p('מכניסים את מספר השיניים של השמש ושל הכוכבים, את מספר הכוכבים ואת האיבר הקבוע. החישוב מוצא את הטבעת, את היחס, את מהירות היציאה ובודק שהכוכבים נכנסים ולא נוגעים זה בזה.', 'Enter the sun and planet tooth counts, the number of planets and the fixed member. The calculation finds the ring, the ratio and the output speed, and checks that the planets fit and do not touch each other.'),
        [inp('שיניים בשמש ⁦zS⁩', 'Sun teeth zS', 'zs', '18', 1, 6), inp('שיניים בכוכב ⁦zP⁩', 'Planet teeth zP', 'zp', '18', 1, 6), inp('מספר כוכבים ⁦N⁩', 'Planets N', 'np', '3', 1, 2, 8),
         selbox('איבר קבוע', 'Fixed member', 'fix', [('ring', T('טבעת (שמש נכנסת, נושא יוצא)', 'ring (sun in, carrier out)')), ('sun', T('שמש (טבעת נכנסת, נושא יוצא)', 'sun (ring in, carrier out)')), ('carrier', T('נושא (שמש נכנסת, טבעת יוצאת)', 'carrier (sun in, ring out)'))], 'ring'),
         inp('מהירות כניסה (סל"ד)', 'Input speed (rpm)', 'n', '1450', 10, 0)],
        src('יחסים לפי ' + CMS + '; תנאי ההרכבה והשכנות לפי ' + KHKP + '. המודול זהה לכל הגלגלים, בלי הסטת פרופיל.', 'ratios per ' + CMS + '; assembly and adjacency conditions per ' + KHKP + '. Same module for all gears, no profile shift.')))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ SPRINGS
def coil_side(cx, base, D, d, Nt, pitch_fn, front='p9-wire', back='p9-wireb'):
    """Side view of a helical spring: wire sections at the sides, front strands solid, back strands thin."""
    o = []
    us = [k / 2 for k in range(int(Nt * 2) + 1)]
    pts = [((cx - D / 2) if (k % 2 == 0) else (cx + D / 2), base - pitch_fn(u)) for k, u in enumerate(us)]
    for k in range(len(pts) - 1):
        o.append(line(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], back if k % 2 else front))
    for (x, y) in pts:
        o.append(circ(x, y, d / 2, 'p9-wsec'))
    return ''.join(o), pts


def comp_fig():
    o = [svg_open(440, 310, 'scomp', T('קפיץ לחיצה: מידות, אורך חופשי ואורך מוצק', 'Compression spring: dimensions, free and solid length'))]
    d, D, Na, pch = 9.0, 74.0, 6, 27.0
    Nt = Na + 2
    L0 = pch * Na + 2 * d; Ls = d * Nt
    base = 250

    def hfree(u):
        if u <= 1: return d * u
        if u <= Nt - 1: return d + pch * (u - 1)
        return d + pch * Na + d * (u - (Nt - 1))
    cx = 150
    s, pts = coil_side(cx, base, D, d, Nt, hfree); o.append(s)
    o.append(rect(cx - 60, base, 120, 8, 'p9-plate')); o.append(rect(cx - 60, base - L0 - 8, 120, 8, 'p9-plate'))
    # dimensions
    o.append(line(cx - 78, base, cx - 78, base - L0, 'm-dim')); o.append(line(cx - 84, base, cx - 72, base, 'm-dim')); o.append(line(cx - 84, base - L0, cx - 72, base - L0, 'm-dim'))
    o.append(text(cx - 84, base - L0 / 2 + 4, 'L0', 'dg-name', 'end'))
    o.append(line(cx - D / 2, base + 24, cx + D / 2, base + 24, 'm-dim')); o.append(text(cx, base + 37, 'D', 'dg-name', 'middle'))
    for xx in (cx - D / 2, cx + D / 2):
        o.append(line(xx, base + 12, xx, base + 28, 'dg-dash'))
    yA = base - hfree(2); yB = base - hfree(3)
    o.append(line(cx - D / 2 - 26, yA, cx - D / 2 - 26, yB, 'm-dim2')); o.append(text(cx - D / 2 - 30, (yA + yB) / 2 + 4, 'p', 'dg-lab', 'end'))
    o.append(line(cx - D / 2 - 30, yA, cx - D / 2 - 6, yA, 'dg-dash')); o.append(line(cx - D / 2 - 30, yB, cx - D / 2 - 6, yB, 'dg-dash'))
    q = pts[7]; o.append(text(q[0] + 9, q[1] + 4, 'd', 'dg-name'))
    o.append(text(cx, 16, T('חופשי', 'free'), 'dg-name', 'middle'))
    # solid
    cx2 = 340
    s2, _ = coil_side(cx2, base, D, d, Nt, lambda u: d * u); o.append(s2)
    o.append(rect(cx2 - 60, base, 120, 8, 'p9-plate')); o.append(rect(cx2 - 60, base - Ls - 8, 120, 8, 'p9-plate'))
    o.append(line(cx2 + 72, base, cx2 + 72, base - Ls, 'm-dim')); o.append(line(cx2 + 66, base, cx2 + 78, base, 'm-dim')); o.append(line(cx2 + 66, base - Ls, cx2 + 78, base - Ls, 'm-dim'))
    o.append(text(cx2 + 80, base - Ls / 2 + 4, 'Ls', 'dg-name'))
    o.append(text(cx2, base - Ls - 22, T('מוצק: כל הכריכות נוגעות', 'solid: all coils touch'), 'dg-name', 'middle'))
    o.append(text(cx2, 60, 'C = D / d', 'dg-lab', 'middle'))
    o.append(text(cx2, 78, 'Nt = Na + 2', 'dg-lab', 'middle'))
    o.append(text(cx2, 96, 'L0 = p·Na + 2d', 'dg-lab', 'middle'))
    o.append(text(cx2, 114, 'Ls = d·Nt', 'dg-lab', 'middle'))
    o.append(text(cx2, 36, T('קצוות סגורים ומושחזים:', 'closed and ground ends:'), 'dg-ax', 'middle'))
    o.append(text(220, 304, T('⁦Na = 6⁩ כריכות פעילות, כריכה סגורה אחת בכל קצה', 'Na = 6 active coils, one closed coil at each end'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def rate_fig():
    o = [svg_open(440, 232, 'srate', T('קבוע קפיץ ומקדם ⁦Wahl⁩', 'Spring rate and the Wahl factor'))]
    x0, y0, x1, yt = 36, 180, 200, 24
    o.append(line(x0, y0, x1, y0, 'dg-ax')); o.append(line(x0, y0, x0, yt, 'dg-ax'))
    o.append(text(x1, y0 + 16, T('שקיעה ⁦δ⁩', 'deflection δ'), 'dg-ax', 'end')); o.append(text(x0 + 4, yt - 6, T('כוח ⁦F⁩', 'force F'), 'dg-ax'))
    xs, ys = x0 + 140, y0 - 130
    o.append(line(x0, y0, xs, ys, 'h6-curve')); o.append(circ(xs, ys, 4, 'q-pt'))
    o.append(text(xs - 4, ys - 8, T('מוצק', 'solid'), 'dg-lab', 'end'))
    xw, yw = x0 + 84, y0 - 78
    o.append(line(xw, yw, xw, y0, 'dg-dash')); o.append(line(x0, yw, xw, yw, 'dg-dash')); o.append(circ(xw, yw, 4, 'dg-pt'))
    o.append(text(xw + 6, yw + 14, T('עבודה', 'working'), 'dg-ax'))
    o.append(text(x0 + 8, y0 - 62, 'k = F/δ', 'dg-name'))
    # Wahl chart
    X0, Y0, X1, Yt = 252, 180, 428, 24
    o.append(line(X0, Y0, X1, Y0, 'dg-ax')); o.append(line(X0, Y0, X0, Yt, 'dg-ax'))
    cx = lambda C: X0 + (C - 3) / 13 * (X1 - X0); cy = lambda K: Y0 - (K - 1) / 0.6 * (Y0 - Yt)
    o.append(rect(cx(4), Yt, cx(12) - cx(4), Y0 - Yt, 'p9-band'))
    pts = [(cx(C), cy((4 * C - 1) / (4 * C - 4) + 0.615 / C)) for C in np.linspace(3, 16, 60)]
    o.append(poly(pts, 'h6-curve2'))
    for C in (4, 8, 12, 16):
        o.append(line(cx(C), Y0, cx(C), Y0 + 4, 'dg-ax')); o.append(text(cx(C), Y0 + 15, str(C), 'dg-ax', 'middle'))
    for K in (1.0, 1.2, 1.4, 1.6):
        o.append(line(X0 - 4, cy(K), X0, cy(K), 'dg-ax')); o.append(text(X0 - 6, cy(K) + 4, '%.1f' % K, 'dg-ax', 'end'))
    o.append(text(X1, Y0 - 6, 'C = D/d', 'dg-ax', 'end'))
    o.append(text(X0 + 6, Yt - 6, 'Kw', 'dg-name'))
    o.append(text(cx(8), Yt + 14, T('תחום מקובל ⁦4–12⁩', 'usual range 4–12'), 'dg-ax', 'middle'))
    o.append(text(118, 224, 'k = G·d⁴ / (8·D³·Na)', 'dg-lab', 'middle')); o.append(text(340, 224, 'τ = Kw · 8·F·D / (π·d³)', 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def zig(cx, y0, y1, D, n, bow=0.0, cls='p9-wire'):
    pts = []
    for i in range(n * 2 + 1):
        t = i / (n * 2)
        y = y0 + (y1 - y0) * t
        off = bow * math.sin(math.pi * t)
        pts.append((cx + off + (-D / 2 if i % 2 == 0 else D / 2), y))
    return poly(pts, cls)


def buck_fig():
    o = [svg_open(440, 230, 'sbuck', T('קריסה צידית ותנאי קצה', 'Buckling and end conditions'))]
    top, bot = 40, 170
    panels = ((60, T('שני קצוות שטוחים', 'two flat ends'), '5.26', 0, 0), (170, T('קצה אחד על כדור', 'one end pivoted'), '3.72', 1, 0), (280, T('שני קצוות על כדור', 'both pivoted'), '2.63', 2, 0))
    for cx, lab, lim, piv, _ in panels:
        o.append(rect(cx - 34, bot, 68, 7, 'p9-plate'))
        if piv >= 1:
            o.append(circ(cx, top - 6, 6, 'p9-ball')); o.append(rect(cx - 26, top - 2, 52, 5, 'p9-plate'))
        else:
            o.append(rect(cx - 34, top - 7, 68, 7, 'p9-plate'))
        if piv == 2:
            o.append(circ(cx, bot + 13, 6, 'p9-ball'))
        o.append(zig(cx, top + 3, bot, 34, 7, bow=10 + piv * 6))
        o.append(text(cx, 200, lab, 'dg-lab', 'middle'))
        o.append(text(cx, 216, 'L0/D < ' + lim, 'dg-name', 'middle'))
    cx = 385
    o.append(rect(cx - 34, bot, 68, 7, 'p9-plate')); o.append(rect(cx - 34, top - 7, 68, 7, 'p9-plate'))
    o.append(rect(cx - 5, top, 10, bot - top, 'p9-rod'))
    o.append(zig(cx, top + 3, bot, 34, 7))
    o.append(text(cx, 200, T('מוט מוביל', 'guide rod'), 'dg-lab', 'middle'))
    o.append(text(cx, 216, T('פתרון לקפיץ ארוך', 'fix for a long spring'), 'dg-ax', 'middle'))
    o.append(text(220, 20, T('מתחת לגבול: יציב בכל שקיעה (פלדה)', 'below the limit: stable at any deflection (steel)'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def spring_minis():
    def m(kind):
        if kind == 'ext':
            o = rect(28, 30, 54, 14, 'p9-coilb') + ''.join(line(30 + k * 5, 30, 30 + k * 5, 44, 'p9-wire') for k in range(11))
            o += path('M28,37 C14,37 12,24 22,22 C30,20 32,30 28,37', 'p9-hook') + path('M82,37 C96,37 98,24 88,22 C80,20 78,30 82,37', 'p9-hook')
            o += arrow(16, 58, 4, 58, 'p9-force') + arrow(94, 58, 106, 58, 'p9-force') + text(55, 66, 'F > Fi', 'dg-lab', 'middle')
        elif kind == 'tors':
            o = ''.join(circ(55, 40, 14 - k * 0.01, 'p9-wire') for k in range(1)) + circ(55, 40, 18, 'p9-wire') + line(55, 22, 100, 10, 'p9-leg') + line(55, 58, 104, 58, 'p9-leg')
            o += path('M92,20 A38,38 0 0,1 100,40', 'm-arrow') + text(18, 30, 'M', 'dg-name') + text(102, 36, 'θ', 'dg-name')
        elif kind == 'gas':
            o = rect(8, 26, 62, 22, 'p9-cyl') + rect(70, 33, 34, 8, 'p9-rod') + rect(56, 28, 10, 18, 'p9-piston') + text(36, 41, 'N₂', 'dg-lab dark', 'middle')
            o += arrow(106, 62, 80, 62, 'p9-force') + text(38, 66, 'F ≈ p · A', 'dg-lab', 'middle')
        elif kind == 'die':
            o = ''.join(rect(8 + k * 25, 14, 18, 46, 'p9-die%d' % k) + ''.join(line(8 + k * 25, 18 + j * 9, 26 + k * 25, 22 + j * 9, 'p9-diel') for j in range(5)) for k in range(4))
        elif kind == 'bell':
            o = poly([(8, 30), (26, 18), (34, 18), (52, 30), (48, 33), (32, 22), (28, 22), (12, 33)], 'p9-g1', True)
            o += ''.join(poly([(60, 22 + 10 * k + (0 if k % 2 == 0 else 0)), (78, 14 + 10 * k + (8 if k % 2 else 0)), (96, 22 + 10 * k)], 'p9-dish') for k in range(0))
            for k in range(4):
                yb = 14 + k * 13
                o += poly([(60, yb + (10 if k % 2 == 0 else 0)), (80, yb + (0 if k % 2 == 0 else 10)), (100, yb + (10 if k % 2 == 0 else 0))], 'p9-dish')
            o += text(30, 50, T('בודד', 'single'), 'dg-ax', 'middle') + text(80, 70, T('טורי', 'series'), 'dg-ax', 'middle')
        elif kind == 'wave':
            o = ''.join(path('M10,%s ' % (20 + k * 9) + ' '.join('Q%s,%s %s,%s' % (14 + j * 12, 20 + k * 9 + (4 if (j + k) % 2 else -4), 20 + j * 12, 20 + k * 9) for j in range(4)), 'p9-wave') for k in range(5))
            o += ''.join(circ(78, 16 + k * 9, 3.5, 'p9-wsec') + circ(98, 20 + k * 9, 3.5, 'p9-wsec') for k in range(5))
            o += text(32, 70, T('גל', 'wave'), 'dg-ax', 'middle') + text(88, 70, T('סליל', 'coil'), 'dg-ax', 'middle')
        elif kind == 'set':
            o = zig(30, 10, 60, 22, 5) + zig(80, 18, 60, 22, 5) + line(18, 10, 104, 10, 'dg-dash') + line(68, 18, 104, 18, 'dg-dash')
            o += line(100, 10, 100, 18, 'm-dim2') + text(30, 70, T('לפני', 'before'), 'dg-ax', 'middle') + text(80, 70, T('אחרי', 'after'), 'dg-ax', 'middle')
        return mini(110, 74, o)
    return grid([
        (m('ext'), T('קפיץ מתיחה', 'Extension spring'), T('הכריכות מלופפות צמוד ונלחצות זו לזו במתיחה ראשונית ⁦Fi⁩: עד שהכוח עובר אותה הקפיץ לא מתארך. נאחז בווים או בלולאות, והן לרוב הנקודה החלשה בגלל המאמצים בכיפוף הוו.', 'The coils are wound tight and pressed together by an initial tension Fi: until the force exceeds it the spring does not extend. It is held by hooks or loops, which are often the weak point because of the stress where the hook bends.')),
        (m('tors'), T('קפיץ פיתול', 'Torsion spring'), T('מעמיסים אותו במומנט דרך הרגליים, והחוט עובד בכפיפה ולא בגזירה. הקבוע נמדד במומנט לזווית, וכל הסיבוב שלו מחושב ברדיאנים או בסיבובים.', 'It is loaded by a moment through its legs, and the wire works in bending, not shear. The rate is a moment per angle, and its deflection is calculated in radians or turns.')),
        (m('gas'), T('קפיץ גז', 'Gas spring'), T('צילינדר אטום עם גז בלחץ גבוה, מוט עם בוכנה ומעט שמן. הלחץ שווה משני צדי הבוכנה, ולכן הכוח בא מהשטח של המוט. כשהמוט נכנס הוא דוחק גז והלחץ עולה, כך שהכוח גדל לאורך המהלך.', 'A sealed cylinder with high-pressure gas, a rod with a piston and a little oil. The pressure is equal on both sides of the piston, so the force comes from the rod area. As the rod goes in it displaces gas and the pressure rises, so the force grows along the stroke.')),
        (m('die'), T('קפיץ תבנית', 'Die spring'), T('קפיץ לחיצה מחוט מלבני לתבניות. לפי ⁦ISO 10243⁩ הצבע אומר את הקושי: ירוק קל, כחול בינוני, אדום חזק, צהוב חזק מאוד. בתקנים אחרים (⁦JIS⁩, אמריקאי) הצבעים שונים, ולכן בודקים בקטלוג.', 'A compression spring of rectangular wire for press tools. Under ISO 10243 the colour gives the rate: green light, blue medium, red strong, yellow extra strong. Other systems (JIS, American) use other colours, so check the catalogue.')),
        (m('bell'), T('קפיץ צלחת (⁦Belleville⁩)', 'Belleville (disc) spring'), T('דיסקה בצורת חרוט קטום. הקשר בין הכוח לשקיעה לא קווי. אם עורמים כמה באותו כיוון (מקבילי) הקפיץ קשיח יותר, ועם חיכוך בין הדיסקות; לסירוגין (טורי) השקיעה גדלה והקבוע קטן.', 'A disc shaped as a cone frustum. Force and deflection are not linear. Stacked the same way (parallel) the spring is stiffer, with friction between the discs; alternated (series) the deflection grows and the rate drops.')),
        (m('wave'), T('קפיץ גל', 'Wave spring'), T('מלופף מסרט שטוח עם גלים, פסגה מול פסגה. נותן אותו כוח ואותה שקיעה כמו קפיץ סליל בגובה קטן עד ⁦50%⁩, ולכן מתאים להעמסה מוקדמת של מסבים במקום צר.', 'Edge-wound from flat wire with waves, crest to crest. It gives the same force and deflection as a coil spring in up to 50% less height, so it suits bearing preload in tight spaces.')),
        (m('set'), T('שקיעה קבועה (⁦Set⁩)', 'Spring set'), T('בלחיצה הראשונה עד הסוף קפיץ לחיצה יכול להתקצר מעט באורכו החופשי. מטפלים בזה בשתי דרכים: מייצרים אותו ארוך מעט כדי לפצות, או לוחצים אותו פעם אחת עד המוצק במפעל (⁦presetting⁩) כך שהאורך החדש יציב.', 'On the first full compression a compression spring can lose a little free length. It is handled in two ways: it is made slightly longer to compensate, or it is pressed to solid once at the factory (presetting) so the new length is stable.'))])


def springs_tab():
    h = ['<div id="spr-figs" class="spr-sec"><div class="dg-col">']
    AMES = a('https://amesweb.info/MechanicalSprings/compression-spring-formulas.aspx', '⁦AmesWeb⁩')
    EF = a('https://www.efunda.com/designstandards/springs/spring_design.cfm', '⁦eFunda⁩')
    FIR = a('https://www.firgelliauto.com/en-ee/blogs/engineering-calculators/spring-calculator', '⁦FIRGELLI⁩')
    NPT = a('https://archive.nptel.ac.in/content/storage2/courses/112106137/pdf/4_3.pdf', T('⁦NPTEL⁩, קריסת קפיצים', 'NPTEL, spring buckling'))
    OEP = a('https://open-exam-prep.com/study-guides/pe-mechanical-machine/mechanical-components-pressure-structures/mechanical-springs-design', T('⁦Open Exam Prep⁩, תנאי קצה', 'Open Exam Prep, end conditions'))
    h.append(card(T('קפיץ לחיצה: מידות יסוד', 'Compression spring: basic dimensions'), comp_fig() +
        p('⁦d⁩ קוטר החוט, ⁦D⁩ הקוטר הממוצע (ממרכז החוט למרכז החוט) ו-⁦C = D/d⁩ אינדקס הקפיץ. אורך חופשי ⁦L0⁩ הוא האורך בלי עומס, ואורך מוצק ⁦Ls⁩ הוא האורך כשכל הכריכות נוגעות. רק הכריכות הפעילות ⁦Na⁩ משתתפות בשקיעה. בקצוות סגורים ומושחזים יש כריכה מתה בכל צד, והקפיץ עומד ישר על משטח.', 'd is the wire diameter, D the mean diameter (wire centre to wire centre) and C = D/d the spring index. The free length L0 is the unloaded length, and the solid length Ls is the length with all coils touching. Only the active coils Na take part in the deflection. With closed and ground ends there is one dead coil at each end, and the spring stands square on a surface.') +
        src(AMES + ' (טבלת סוגי קצוות); ' + a('https://www.leespring.com/sites/default/files/pdf/Lee%20Spring%20-%20WhitePaper%20-%20Compression%20Spring%20Basic%20Features_US.pdf', '⁦Lee Spring⁩') + '.', AMES + ' (end type table); ' + a('https://www.leespring.com/sites/default/files/pdf/Lee%20Spring%20-%20WhitePaper%20-%20Compression%20Spring%20Basic%20Features_US.pdf', 'Lee Spring') + '.')))
    h.append(card(T('קבוע קפיץ, אינדקס ומקדם ⁦Wahl⁩', 'Spring rate, index and the Wahl factor'), rate_fig() +
        p('הקבוע ⁦k⁩ עולה בחזקה הרביעית של קוטר החוט ויורד בחזקה השלישית של הקוטר הממוצע, ולכן שינוי קטן בחוט משנה הרבה. המאמץ בחוט הוא גזירה, והוא גבוה יותר בצד הפנימי של הכריכה בגלל העקמומיות; מקדם ⁦Wahl⁩ ⁦Kw = (4C − 1)/(4C − 4) + 0.615/C⁩ מתקן זאת. האינדקס המקובל ⁦4⁩ עד ⁦12⁩: מתחת לזה קשה ללפף והמאמץ בפנים גבוה, ומעל זה הקפיץ נוטה להסתבך ולהתעוות.', 'The rate k rises with the fourth power of the wire diameter and falls with the cube of the mean diameter, so a small change in the wire changes a lot. The stress in the wire is shear, and it is higher on the inside of the coil because of the curvature; the Wahl factor Kw = (4C − 1)/(4C − 4) + 0.615/C corrects for it. The usual index is 4 to 12: below it the spring is hard to coil and the inner stress is high, above it the spring tends to tangle and distort.') +
        src(FIR + '; ' + EF + '; ' + a('https://roymech.org/Useful_Tables/Springs/Springs_helical.html', '⁦Roymech⁩') + '. הקו בגרף ⁦Kw⁩ מחושב מהנוסחה.', FIR + '; ' + EF + '; ' + a('https://roymech.org/Useful_Tables/Springs/Springs_helical.html', 'Roymech') + '. The Kw curve is computed from the formula.')))
    h.append(card(T('קריסה צידית (⁦Buckling⁩)', 'Buckling'), buck_fig() +
        p('קפיץ לחיצה ארוך ודק מתנהג כמו עמוד ויכול להתכופף הצידה. בפלדה הוא יציב לגמרי אם ⁦L0/D < 2.63/α⁩, כאשר ⁦α⁩ תלוי בתנאי הקצה: ⁦0.5⁩ בין שני משטחים מקבילים (⁦5.26⁩), ⁦0.707⁩ כשקצה אחד על ציר (⁦3.72⁩) ו-⁦1⁩ כששניהם על ציר (⁦2.63⁩). קפיץ שאי אפשר לתכנן יציב מכניסים על מוט או לתוך שרוול, או מחליפים בכמה קפיצים קצרים.', 'A long, slender compression spring acts as a column and can bow sideways. In steel it is absolutely stable if L0/D < 2.63/α, where α depends on the end conditions: 0.5 between two parallel surfaces (5.26), 0.707 with one end pivoted (3.72) and 1 with both pivoted (2.63). A spring that cannot be made stable goes over a rod or into a sleeve, or is replaced by several short springs.') +
        src(NPT + '; ' + OEP + '; ' + a('https://help.autodesk.com/cloudhelp/2016/ENU/Inventor-Help/files/GUID-E5FC9696-3CA6-460E-A1EC-7A9C9AA977C5.htm', '⁦Autodesk Inventor⁩') + '. השרטוט סכמטי.', NPT + '; ' + OEP + '; ' + a('https://help.autodesk.com/cloudhelp/2016/ENU/Inventor-Help/files/GUID-E5FC9696-3CA6-460E-A1EC-7A9C9AA977C5.htm', 'Autodesk Inventor') + '. The drawing is schematic.')))
    h.append(card(T('סוגי קפיצים', 'Types of springs'), spring_minis() +
        src(a('https://www.globalspec.com/learnmore/mechanical_components/springs/helical_extension_springs', '⁦GlobalSpec⁩') + '; ' + a('https://online.flippingbook.com/view/954192180/360', "⁦Machinery's Handbook⁩") + '; ' + a('https://www.webpages.uidaho.edu/mindworks/machine_design/posters/pdf/springs.pdf', T('אוניברסיטת איידהו, לפי ⁦Shigley⁩', 'University of Idaho, after Shigley')) + '; ' + W('Gas_spring') + '; ' + a('https://www.din.de/de/mitwirken/normenausschuesse/fws/veroeffentlichungen/wdc-beuth:din21:326582993/toc-3195399/download', '⁦DIN ISO 10243⁩') + '; ' + a('https://accu-components.com/au/p/496-', '⁦Accu⁩') + '; ' + W('Belleville_washer') + '; ' + a('https://www.smalley.com/node/8610', '⁦Smalley⁩') + '; ' + a('https://www.leespring.com/compression-spring-set', '⁦Lee Spring⁩, ⁦set⁩') + '. השרטוטים סכמטיים.',
            a('https://www.globalspec.com/learnmore/mechanical_components/springs/helical_extension_springs', 'GlobalSpec') + '; ' + a('https://online.flippingbook.com/view/954192180/360', "Machinery's Handbook") + '; ' + a('https://www.webpages.uidaho.edu/mindworks/machine_design/posters/pdf/springs.pdf', 'University of Idaho, after Shigley') + '; ' + W('Gas_spring') + '; ' + a('https://www.din.de/de/mitwirken/normenausschuesse/fws/veroeffentlichungen/wdc-beuth:din21:326582993/toc-3195399/download', 'DIN ISO 10243') + '; ' + a('https://accu-components.com/au/p/496-', 'Accu') + '; ' + W('Belleville_washer') + '; ' + a('https://www.smalley.com/node/8610', 'Smalley') + '; ' + a('https://www.leespring.com/compression-spring-set', 'Lee Spring, set') + '. The drawings are schematic.')))
    h.append(ex_card('spring-ex', T('דוגמה פתורה: קפיץ לחיצה', 'Worked example: a compression spring'),
        p('מכניסים את מידות הקפיץ, את סוג הקצוות ואת הכוח בעבודה. החישוב מוצא את הקבוע, את השקיעה, את המאמץ המתוקן, את האורך המוצק ואת המהלך שנשאר, ובודק קריסה. ערכי ברירת המחדל הם הדוגמה של ⁦FIRGELLI⁩.', 'Enter the spring dimensions, the end type and the working force. The calculation finds the rate, the deflection, the corrected stress, the solid length and the travel left, and checks buckling. The defaults are the FIRGELLI example.'),
        [inp('קוטר חוט ⁦d⁩ (מ"מ)', 'Wire diameter d (mm)', 'd', '3', 0.1, 0.1), inp('קוטר ממוצע ⁦D⁩ (מ"מ)', 'Mean diameter D (mm)', 'D', '24', 0.5, 0.5), inp('כריכות פעילות ⁦Na⁩', 'Active coils Na', 'na', '8', 0.5, 1),
         inp('אורך חופשי ⁦L0⁩ (מ"מ)', 'Free length L0 (mm)', 'l0', '60', 1, 1), inp('כוח בעבודה ⁦F⁩ (ניוטון)', 'Working force F (N)', 'f', '50', 1, 0),
         inp('מודול גזירה ⁦G⁩ (מגה-פסקל)', 'Shear modulus G (MPa)', 'g', '79300', 100, 1000),
         selbox('קצוות', 'Ends', 'ends', [('cg', T('סגורים ומושחזים', 'closed and ground')), ('c', T('סגורים', 'closed')), ('pg', T('פתוחים ומושחזים', 'plain and ground')), ('p', T('פתוחים', 'plain'))], 'cg'),
         selbox('תנאי קצה לקריסה', 'Ends for buckling', 'alpha', [('0.5', T('שני משטחים מקבילים', 'two parallel surfaces')), ('0.707', T('קצה אחד על ציר', 'one end pivoted')), ('1', T('שני קצוות על ציר', 'both pivoted'))], '0.5'),
         inp('מאמץ גזירה מותר (מגה-פסקל)', 'Allowable shear stress (MPa)', 'ta', '500', 10, 1)],
        src('⁦k⁩, ⁦Kw⁩ ו-⁦τ⁩ לפי ' + FIR + '; ⁦G⁩ של פלדה ⁦79,300⁩ מגה-פסקל לפי ' + FIR + '; סוגי קצוות לפי ' + AMES + '; קריסה לפי ' + NPT + ' ו-' + OEP + '; אינדקס ⁦4–12⁩ לפי ' + EF + '. המאמץ המותר הוא ערך הדגמה: הכניסו את הערך של החוט שלכם.',
            'k, Kw and τ per ' + FIR + '; steel G of 79,300 MPa per ' + FIR + '; end types per ' + AMES + '; buckling per ' + NPT + ' and ' + OEP + '; index 4–12 per ' + EF + '. The allowable stress is a demo value: enter your wire\'s.')))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


CSS9 = '''<style>
.p9-gear{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2;stroke-linejoin:round}.p9-gearfill{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2;stroke-linejoin:round}
.p9-tipc{fill:none;stroke:var(--text);stroke-width:.8}.p9-pitch{fill:none;stroke:var(--orange);stroke-width:1.4;stroke-dasharray:7 4}
.p9-base{fill:none;stroke:var(--blue);stroke-width:1.4;stroke-dasharray:2 3}.p9-rootc{fill:none;stroke:var(--muted);stroke-width:1}
.p9-tl{stroke:var(--text);stroke-width:1.4}.p9-pl{stroke:var(--orange);stroke-width:2;stroke-dasharray:7 4}.p9-bl{stroke:var(--blue);stroke-width:2;stroke-dasharray:2 3}.p9-rl{stroke:var(--muted);stroke-width:1.4}
.p9-loa{stroke:var(--red);stroke-width:1.6}.p9-halo{paint-order:stroke;stroke:var(--card);stroke-width:3px;stroke-linejoin:round}.p9-break{fill:none;stroke:var(--muted);stroke-width:1.2}.p9-angle{fill:none;stroke:var(--orange);stroke-width:1.4}.p9-pitchdim{fill:none;stroke:var(--green);stroke-width:2}
.p9-basefill{fill:var(--surface);stroke:var(--blue);stroke-width:1.4}.p9-string{stroke:var(--muted);stroke-width:1.2}
.p9-contact{stroke:var(--orange);stroke-width:4;stroke-linecap:round;opacity:.85}.p9-mark{fill:none;stroke:var(--red);stroke-width:2}
.p9-body{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p9-tooth{fill:#b8c2cf;stroke:var(--text);stroke-width:1.3}.p9-parab{fill:none;stroke:var(--blue);stroke-width:1.6;stroke-dasharray:5 3}
.p9-crit{stroke:var(--red);stroke-width:2}.p9-force{stroke:var(--red);stroke-width:2.2}.p9-forceh{fill:var(--red)}
.p9-g1{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p9-g2{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p9-hub{fill:var(--card);stroke:var(--text);stroke-width:1}
.p9-tl2{stroke:var(--text);stroke-width:.8}.p9-tl3{fill:var(--text);opacity:.55}.p9-thrust{stroke:var(--red);stroke-width:1.8}.p9-thrusth{fill:var(--red)}
.p9-ringbody{fill:#8d99a8;stroke:var(--text);stroke-width:1}.p9-ringteeth{fill:#8d99a8;stroke:var(--text);stroke-width:.8}.p9-ringteeth2{fill:none;stroke:var(--text);stroke-width:.8}
.p9-void{fill:var(--card);stroke:none}.p9-planet{fill:#c9a640;stroke:var(--text);stroke-width:.8}.p9-sun{fill:var(--orange);fill-opacity:.75;stroke:var(--text);stroke-width:.8}
.p9-carrier{stroke:var(--green);stroke-width:4;stroke-linecap:round;opacity:.8}.p9-carrierk{fill:var(--green);opacity:.8}.p9-pin{fill:var(--green);stroke:var(--text);stroke-width:.8}
.p9-flex{fill:#c9a640;stroke:var(--text);stroke-width:1}.p9-wg{fill:#9aa7b6;stroke:var(--text);stroke-width:1}
.p9-plate{fill:#8d99a8;stroke:var(--text);stroke-width:.8}.p9-wire{fill:none;stroke:var(--blue);stroke-width:2.2;stroke-linejoin:round}.p9-wireb{stroke:var(--blue);stroke-width:1;opacity:.45}
.p9-wsec{fill:#7fa7c9;stroke:var(--text);stroke-width:.8}.p9-band{fill:var(--green);opacity:.12}
.p9-ball{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p9-rod{fill:#9aa7b6;stroke:var(--text);stroke-width:.8}
.p9-coilb{fill:none;stroke:none}.p9-hook{fill:none;stroke:var(--blue);stroke-width:2}.p9-leg{stroke:var(--blue);stroke-width:2.4;stroke-linecap:round}
.p9-cyl{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p9-piston{fill:var(--orange);fill-opacity:.6;stroke:var(--text);stroke-width:.8}
.p9-die0{fill:#3aa35b;stroke:var(--text);stroke-width:.8}.p9-die1{fill:#2f6fd6;stroke:var(--text);stroke-width:.8}.p9-die2{fill:#d23b3b;stroke:var(--text);stroke-width:.8}.p9-die3{fill:#e8c34a;stroke:var(--text);stroke-width:.8}
.p9-diel{stroke:var(--text);stroke-width:.7;opacity:.6}.p9-dish{fill:none;stroke:var(--text);stroke-width:3;stroke-linejoin:round}.p9-wave{fill:none;stroke:var(--blue);stroke-width:2}
</style>'''


def pages():
    return [('gears', '<button class="gear-tab" onclick="showGear(\'calc_gear\',this)">', '<div id="gear-calc_gear" class="gear-sec', 'gear',
             lambda: '<button class="gear-tab" onclick="showGear(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), gears_tab),
            ('springs', '<button class="spr-tab" onclick="showSpr(\'calc_spr\',this)">', '<div id="spr-calc_spr" class="spr-sec', 'spr',
             lambda: '<button class="spr-tab" onclick="showSpr(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמה', 'Drawings & example'), springs_tab)]
