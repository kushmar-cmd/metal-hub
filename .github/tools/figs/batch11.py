"""Batch 11: technical drawing and dimensioning (drawing reading course page, section "figs" under the chapter list)."""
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


def mini_ltr(w, h, body): return '<svg class="dg-mini" style="direction:ltr" viewBox="0 0 %d %d" aria-hidden="true">%s</svg>' % (w, h, body)
def hatch(x, y, w, h, key, step=6):
    """45° hatching clipped to a rectangle."""
    cid = 'p11h-%s-%s' % (key, B.LANG)
    o = '<clipPath id="%s"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath><g clip-path="url(#%s)">' % (cid, f(x), f(y), f(w), f(h), cid)
    k = -h
    while k < w:
        o += line(x + k, y + h, x + k + h, y, 'p11-hat')
        k += step
    return o + '</g>'


CW = 6.0   # monospace character width at 10px


def callout(x, y, parts):
    """Hole/feature callout text with drawn symbols. parts: str or 'cb' 'cs' 'dp' 'sq' 'sf'."""
    o, cx = [], x
    for pt in parts:
        if pt == 'cb':
            o.append(path('M%s,%s v7 h7 v-7' % (f(cx + 1), f(y - 8)), 'p11-sym')); cx += 10
        elif pt == 'sf':
            o.append(path('M%s,%s v7 h15 v-7' % (f(cx + 1), f(y - 8)), 'p11-sym')); o.append(text(cx + 8.5, y - 2, 'SF', 'p11-co small', 'middle')); cx += 18
        elif pt == 'cs':
            o.append(path('M%s,%s L%s,%s L%s,%s' % (f(cx + 1), f(y - 8), f(cx + 4.5), f(y - 1), f(cx + 8), f(y - 8)), 'p11-sym')); cx += 10
        elif pt == 'dp':
            o.append(path('M%s,%s v-8 M%s,%s l2,3 l2,-3 M%s,%s h6' % (f(cx + 4), f(y - 1), f(cx + 2), f(y - 4), f(cx + 1), f(y)), 'p11-sym')); cx += 9
        elif pt == 'sq':
            o.append(rect(cx + 1, y - 8, 7, 7, 'p11-sym')); cx += 10
        else:
            o.append('<text class="p11-co" x="%s" y="%s">%s</text>' % (f(cx), f(y), pt)); cx += CW * len(pt)
    return ''.join(o), cx


# ------------------------------------------------------------------ sheet, title block, zones, scale
def proj_symbol(x, y, first, s=1.0):
    """Projection method symbol: truncated cone side view + end view."""
    o = []
    if first:
        tx, cx = x, x + 40 * s
    else:
        cx, tx = x + 10 * s, x + 24 * s
    tr = [(tx, y - 5 * s), (tx + 18 * s, y - 9 * s), (tx + 18 * s, y + 9 * s), (tx, y + 5 * s)]
    o.append(poly(tr, 'p11-thin', True)); o.append(line(tx - 3 * s, y, tx + 21 * s, y, 'p11-cen'))
    o.append(circ(cx, y, 9 * s, 'p11-thinc')); o.append(circ(cx, y, 5 * s, 'p11-thinc'))
    o.append(line(cx - 12 * s, y, cx + 12 * s, y, 'p11-cen')); o.append(line(cx, y - 12 * s, cx, y + 12 * s, 'p11-cen'))
    return ''.join(o)


def sheet_fig():
    o = [svg_open(440, 270, 'dsheet', T('גיליון שרטוט: מסגרת, אזורים וכותרת', 'Drawing sheet: frame, zones and title block'))]
    X0, Y0, X1, Y1 = 22, 22, 418, 248
    o.append(rect(6, 6, 428, 258, 'p11-paper'))
    o.append(rect(X0, Y0, X1 - X0, Y1 - Y0, 'p11-frame'))
    cols, rows = 6, 4
    for i in range(cols):
        xa = X0 + (X1 - X0) * i / cols; xm = xa + (X1 - X0) / cols / 2
        if i: o.append(line(xa, 6, xa, Y0, 'p11-thin')); o.append(line(xa, Y1, xa, 264, 'p11-thin'))
        o.append(text(xm, 18, str(i + 1), 'p11-zone', 'middle')); o.append(text(xm, 260, str(i + 1), 'p11-zone', 'middle'))
    for j in range(rows):
        ya = Y0 + (Y1 - Y0) * j / rows; ym = ya + (Y1 - Y0) / rows / 2 + 4
        if j: o.append(line(6, ya, X0, ya, 'p11-thin')); o.append(line(X1, ya, 434, ya, 'p11-thin'))
        o.append(text(14, ym, 'ABCD'[j], 'p11-zone', 'middle')); o.append(text(426, ym, 'ABCD'[j], 'p11-zone', 'middle'))
    # title block
    tb = (250, 188, X1, Y1)
    o.append(rect(tb[0], tb[1], tb[2] - tb[0], tb[3] - tb[1], 'p11-tb'))
    for yy in (203, 218, 233):
        o.append(line(tb[0], yy, tb[2], yy, 'p11-thin'))
    o.append(line(330, 188, 330, 248, 'p11-thin')); o.append(line(380, 203, 380, 248, 'p11-thin'))
    o.append(text(334, 199, T('תושבת', 'BRACKET'), 'p11-tbt'))
    o.append(text(254, 199, T('שם החלק', 'title'), 'p11-tbl'))
    o.append(text(254, 214, T('מס׳ שרטוט', 'drawing no.'), 'p11-tbl')); o.append(text(334, 214, 'MH-0417', 'p11-tbt'))
    o.append(text(254, 229, T('חומר', 'material'), 'p11-tbl')); o.append(text(334, 229, '6061-T6', 'p11-tbt'))
    o.append(text(254, 244, T('קנה מידה', 'scale'), 'p11-tbl')); o.append(text(334, 244, '1:2', 'p11-tbt'))
    o.append(text(384, 214, T('גרסה B', 'rev B'), 'p11-tbt')); o.append(text(384, 229, T('גיליון 1/1', 'sheet 1/1'), 'p11-tbt'))
    o.append(proj_symbol(388, 241, True, 0.42))
    # a part in zone B2–C3 and a detail circle in zone B5
    o.append(rect(70, 90, 120, 70, 'p11-wide')); o.append(circ(130, 125, 14, 'p11-widec'))
    o.append(line(110, 125, 150, 125, 'p11-cen')); o.append(line(130, 105, 130, 145, 'p11-cen'))
    o.append(circ(190, 160, 14, 'p11-detail')); o.append(text(206, 178, T('פרט A', 'detail A'), 'p11-note'))
    # callouts
    o.append(line(140, 113, 180, 52, 'p11-lead')); o.append(text(184, 50, T('החור באזור ⁦B2⁩', 'the hole is in zone B2'), 'p11-note'))
    o.append(text(286, 180, T('כותרת', 'title block'), 'p11-note', 'end'))
    o.append(line(288, 178, 300, 190, 'p11-lead'))
    o.append(line(398, 238, 404, 176, 'p11-lead')); o.append(text(404, 172, T('סמל ההיטל', 'projection symbol'), 'p11-note', 'end'))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ first / third angle
def lblock_views(ox, oy, first, s=1.3):
    """Front, top and right views of an L block 60×40×30 with a 30×20 step, arranged by first or third angle."""
    W, Hh, D = 60 * s, 40 * s, 30 * s
    g = 14
    o = []
    fx, fy = ox, oy
    front = [(fx, fy + Hh), (fx + W, fy + Hh), (fx + W, fy + Hh - 20 * s), (fx + 30 * s, fy + Hh - 20 * s), (fx + 30 * s, fy), (fx, fy)]
    o.append(poly(front, 'p11-wide', True))
    ty = fy + Hh + g if first else fy - g - D
    o.append(rect(fx, ty, W, D, 'p11-wide')); o.append(line(fx + 30 * s, ty, fx + 30 * s, ty + D, 'p11-wide'))
    sx = fx - g - D if first else fx + W + g
    o.append(rect(sx, fy, D, Hh, 'p11-wide')); o.append(line(sx, fy + Hh - 20 * s, sx + D, fy + Hh - 20 * s, 'p11-wide'))
    return ''.join(o), (fx, fy, W, Hh, ty, sx, D)


def proj_fig():
    o = [svg_open(440, 330, 'dproj', T('היטל בזווית ראשונה ובזווית שלישית', 'First angle and third angle projection'))]
    s1, g1 = lblock_views(84, 70, True)
    o.append(s1)
    fx, fy, W, Hh, ty, sx, D = g1
    o.append(text(fx + W / 2, fy - 8, T('חזית', 'front'), 'p11-note', 'middle'))
    o.append(text(fx + W / 2, ty + D + 14, T('מבט עליון', 'top'), 'p11-note', 'middle'))
    o.append(text(sx + D / 2, fy - 8, T('מבט מימין', 'right'), 'p11-note', 'middle'))
    o.append(text(105, 22, T('זווית ראשונה (⁦ISO⁩, אירופה)', 'first angle (ISO, Europe)'), 'p11-title', 'middle'))
    o.append(proj_symbol(80, 260, True, 1.0))
    s2, g2 = lblock_views(270, 130, False)
    o.append(s2)
    fx, fy, W, Hh, ty, sx, D = g2
    o.append(text(fx + W / 2, fy + Hh + 14, T('חזית', 'front'), 'p11-note', 'middle'))
    o.append(text(fx + W / 2, ty - 6, T('מבט עליון', 'top'), 'p11-note', 'middle'))
    o.append(text(sx + D / 2, fy + Hh + 14, T('מבט מימין', 'right'), 'p11-note', 'middle'))
    o.append(text(330, 22, T('זווית שלישית (⁦ASME⁩, ארה״ב)', 'third angle (ASME, USA)'), 'p11-title', 'middle'))
    o.append(proj_symbol(300, 260, False, 1.0))
    o.append(line(220, 34, 220, 290, 'p11-sep'))
    o.append(text(105, 296, T('סמל: הצד הרחב פונה לעיגולים', 'symbol: wide end faces the circles'), 'p11-note', 'middle'))
    o.append(text(330, 296, T('סמל: הצד הצר פונה לעיגולים', 'symbol: narrow end faces the circles'), 'p11-note', 'middle'))
    o.append(text(220, 322, T('אותו חלק, אותם מבטים, מיקום הפוך', 'same part, same views, opposite placement'), 'p11-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ line types
def lines_fig():
    o = [svg_open(440, 300, 'dlines', T('סוגי קווים בשרטוט לפי ⁦ISO 128-24⁩', 'Line types per ISO 128-24'))]
    rows = (('p11-wide', '01.2', T('רחב רציף: קו גלוי', 'continuous wide: visible outline')),
            ('p11-thin', '01.1', T('צר רציף: מידה, עזר, מפנה, קווקוו', 'narrow: dimension, extension, leader, hatching')),
            ('zig', '01.1', T('צר עם זיגזג: קו שבירה', 'narrow with zigzag: break line')),
            ('p11-hid', '02.1', T('מקווקו צר: קו נסתר', 'dashed narrow: hidden outline')),
            ('p11-cen', '04.1', T('נקודה-קו צר: קו מרכז וסימטריה', 'dash-dot narrow: centre line, symmetry')),
            ('cut', '04.1/04.2', T('קו חיתוך: צר, ורחב בקצוות', 'cutting plane: narrow, wide at the ends')),
            ('p11-ph', '05.1', T('שתי נקודות-קו צר: קו פנטום', 'dash-double-dot narrow: phantom')))
    y = 28
    for cls, num, lab in rows:
        if cls == 'zig':
            o.append(poly([(20, y), (60, y), (64, y - 6), (70, y + 6), (74, y), (114, y)], 'p11-thin'))
        elif cls == 'cut':
            o.append(line(20, y, 114, y, 'p11-cen')); o.append(line(20, y, 34, y, 'p11-wide')); o.append(line(100, y, 114, y, 'p11-wide'))
            o.append(arrow(20, y, 20, y - 12, 'p11-cutar')); o.append(arrow(114, y, 114, y - 12, 'p11-cutar'))
        else:
            o.append(line(20, y, 114, y, cls))
        o.append(text(124, y + 4, num, 'p11-num'))
        o.append(text(192, y + 4, lab, 'p11-note'))
        y += 22
    # example part
    by = 196
    o.append(rect(40, by, 150, 60, 'p11-wide'))
    o.append(rect(90, by, 36, 26, 'p11-hid0')); o.append(path('M90,%d v26 h36 v-26' % by, 'p11-hid'))
    o.append(line(108, by - 12, 108, by + 72, 'p11-cen'))
    o.append(line(40, by + 60, 40, by + 78, 'p11-thin')); o.append(line(190, by + 60, 190, by + 78, 'p11-thin'))
    o.append(arrow(115, by + 74, 40, by + 74, 'p11-dim')); o.append(arrow(115, by + 74, 190, by + 74, 'p11-dim'))
    o.append(text(115, by + 70, '75', 'p11-co', 'middle'))
    o.append(path('M190,%d l12,0' % (by + 10), 'p11-ph')); o.append(rect(202, by - 4, 50, 20, 'p11-ph0'))
    o.append(line(150, by + 40, 222, by + 52, 'p11-lead')); o.append(circ(150, by + 40, 1.8, 'p11-dot'))
    o.append(text(226, by + 56, T('מפנה עם נקודה על משטח', 'leader with a dot on a surface'), 'p11-note'))
    o.append(text(260, by + 8, T('חלק שכן (פנטום)', 'adjacent part (phantom)'), 'p11-note'))
    o.append(text(226, by + 30, T('חור נסתר וקו מרכז', 'hidden hole and centre line'), 'p11-note'))
    o.append(line(126, by + 14, 222, by + 26, 'p11-lead'))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ sections
def sections_fig():
    o = [svg_open(440, 300, 'dsec', T('חתך מלא, חצי חתך, חתך חלקי וחתך מסובב', 'Full, half, broken-out and revolved sections'))]
    # full section of a flanged bush (two hatched halves around the bore)
    x0, y0 = 30, 40
    for (yy, hh) in ((y0, 30), (y0 + 74, 30)):
        pass
    body = [(x0, y0), (x0 + 30, y0), (x0 + 30, y0 + 20), (x0 + 120, y0 + 20), (x0 + 120, y0 + 46), (x0, y0 + 46)]
    bot = [(x, 2 * (y0 + 60) - y) for x, y in body]
    for pts, k in ((body, 'a'), (bot, 'b')):
        o.append(poly(pts, 'p11-secfill', True))
        ys = [p[1] for p in pts]
        o.append('<clipPath id="p11c%s-%s"><polygon points="%s"/></clipPath><g clip-path="url(#p11c%s-%s)">' % (k, B.LANG, ' '.join('%s,%s' % (f(a_), f(b_)) for a_, b_ in pts), k, B.LANG))
        o.append(hatch(x0, min(ys), 120, max(ys) - min(ys), 'f' + k)[0:0] + ''.join(line(x0 - 60 + i * 6, max(ys), x0 - 60 + i * 6 + (max(ys) - min(ys)), min(ys), 'p11-hat') for i in range(40)))
        o.append('</g>'); o.append(poly(pts, 'p11-wide', True))
    o.append(line(x0 - 6, y0 + 60, x0 + 126, y0 + 60, 'p11-cen'))
    o.append(text(x0 + 60, 172, T('חתך מלא ⁦A–A⁩', 'full section A–A'), 'p11-title', 'middle'))
    # half section of a sleeve: upper half hatched, lower half exterior
    x1, y1 = 250, 40
    o.append(rect(x1, y1, 150, 120, 'p11-wide'))
    o.append(rect(x1, y1, 150, 30, 'p11-secfill'))
    o.append('<clipPath id="p11hs-%s"><rect x="%d" y="%d" width="150" height="30"/></clipPath><g clip-path="url(#p11hs-%s)">' % (B.LANG, x1, y1, B.LANG) + ''.join(line(x1 - 40 + i * 6, y1 + 30, x1 - 10 + i * 6, y1, 'p11-hat') for i in range(35)) + '</g>')
    o.append(rect(x1, y1, 150, 30, 'p11-wide0'))
    o.append(line(x1, y1 + 60, x1 + 150, y1 + 60, 'p11-cen'))
    o.append(line(x1 - 6, y1 + 60, x1 + 156, y1 + 60, 'p11-cen'))
    o.append(line(x1, y1 + 30, x1 + 150, y1 + 30, 'p11-wide'))
    o.append(text(x1 + 75, 172, T('חצי חתך: חצי חתוך, חצי מבט', 'half section: half cut, half view'), 'p11-title', 'middle'))
    # broken-out section on a shaft with a blind hole
    x2, y2 = 30, 200
    o.append(rect(x2, y2, 160, 40, 'p11-wide'))
    bo = [(x2 + 60, y2), (x2 + 120, y2), (x2 + 120, y2 + 6), (x2 + 116, y2 + 12), (x2 + 122, y2 + 18), (x2 + 116, y2 + 26), (x2 + 60, y2 + 26)]
    o.append('<clipPath id="p11bo-%s"><polygon points="%s"/></clipPath><g clip-path="url(#p11bo-%s)">' % (B.LANG, ' '.join('%s,%s' % (f(a_), f(b_)) for a_, b_ in bo), B.LANG))
    o.append(rect(x2 + 60, y2, 64, 26, 'p11-secfill'))
    o.append(''.join(line(x2 + 30 + i * 6, y2 + 26, x2 + 56 + i * 6, y2, 'p11-hat') for i in range(20)))
    o.append(rect(x2 + 70, y2, 12, 20, 'p11-hole'))
    o.append('</g>')
    o.append(poly([(x2 + 120, y2), (x2 + 120, y2 + 6), (x2 + 116, y2 + 12), (x2 + 122, y2 + 18), (x2 + 116, y2 + 26), (x2 + 60, y2 + 26)], 'p11-thin'))
    o.append(path('M%d,%d v20 h12 v-20' % (x2 + 70, y2), 'p11-wide0'))
    o.append(text(x2 + 80, 262, T('חתך חלקי עם קו שבירה', 'broken-out section with a break line'), 'p11-title', 'middle'))
    # revolved section on an arm
    x3, y3 = 250, 196
    o.append(path('M%d,%d L%d,%d L%d,%d L%d,%d Z' % (x3, y3 + 8, x3 + 150, y3 + 16, x3 + 150, y3 + 36, x3, y3 + 44), 'p11-wide'))
    o.append(line(x3 + 75, y3 + 4, x3 + 75, y3 + 48, 'p11-cen'))
    o.append(path('M%d,%d q-8,15 0,30 q8,-15 0,-30 Z' % (x3 + 75, y3 + 11), 'p11-secfill'))
    o.append(path('M%d,%d q-8,15 0,30 M%d,%d q8,15 0,30' % (x3 + 75, y3 + 11, x3 + 75, y3 + 11), 'p11-thin'))
    o.append(text(x3 + 75, 262, T('חתך מסובב: צורת החתך במקומה', 'revolved section: shape in place'), 'p11-title', 'middle'))
    o.append(text(220, 290, T('קווקוו החתך: קווים צרים ב-⁦45°⁩ על החומר שהמישור חותך', 'hatching: narrow lines at 45° on material cut by the plane'), 'p11-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ isometric, detail, auxiliary
def views_fig():
    o = [svg_open(440, 260, 'dviews', T('מבט איזומטרי, מבט פרט ומבט עזר', 'Isometric, detail and auxiliary views'))]
    c, s_ = math.cos(math.radians(30)), math.sin(math.radians(30))
    def iso(x, y, z, ox=80, oy=150, k=1.3):
        return (ox + (x - y) * c * k, oy + (x + y) * s_ * k - z * k)
    P = lambda *v: iso(*v)
    faces = [
        [P(0, 0, 40), P(30, 0, 40), P(30, 30, 40), P(0, 30, 40)],
        [P(30, 0, 20), P(30, 30, 20), P(30, 30, 40), P(30, 0, 40)],
        [P(30, 0, 20), P(60, 0, 20), P(60, 30, 20), P(30, 30, 20)],
        [P(60, 0, 0), P(60, 30, 0), P(60, 30, 20), P(60, 0, 20)],
        [P(0, 30, 0), P(60, 30, 0), P(60, 30, 20), P(30, 30, 20), P(30, 30, 40), P(0, 30, 40)],
    ]
    shades = ['p11-f3', 'p11-f2', 'p11-f3', 'p11-f2', 'p11-f1']
    for fc, sh in zip(faces, shades):
        o.append(poly(fc, sh, True))
    o.append(text(80, 228, T('איזומטרי: צירים ב-⁦30°⁩', 'isometric: axes at 30°'), 'p11-title', 'middle'))
    # detail view
    o.append(rect(170, 70, 80, 40, 'p11-wide')); o.append(path('M200,110 v-6 h6 v6', 'p11-wide'))
    o.append(circ(203, 106, 10, 'p11-detail')); o.append(text(216, 128, 'A', 'p11-title'))
    o.append(circ(222, 182, 34, 'p11-detail'))
    o.append(path('M190,182 h18 v-18 h24 v18 h24', 'p11-widen'))
    o.append(text(222, 228, T('פרט ⁦A (5:1)⁩', 'detail A (5:1)'), 'p11-title', 'middle'))
    # auxiliary view
    o.append(poly([(300, 150), (380, 150), (380, 110), (340, 80), (300, 80)], 'p11-wide', True))
    o.append(line(360, 95, 372, 104, 'p11-cen'))
    ux, uy = 0.8, 0.6
    nx, ny = 0.6, -0.8
    mx, my = 360, 95
    ax, ay = mx + nx * 46, my + ny * 46
    o.append(line(mx - nx * 8, my - ny * 8, ax + nx * 8, ay + ny * 8, 'p11-proj'))
    w2 = 25
    corners = [(ax + ux * w2 + nx * 0, ay + uy * w2 + ny * 0), (ax - ux * w2, ay - uy * w2), (ax - ux * w2 - nx * 22, ay - uy * w2 - ny * 22), (ax + ux * w2 - nx * 22, ay + uy * w2 - ny * 22)]
    o.append(poly(corners, 'p11-wide', True))
    cxx, cyy = ax - nx * 11, ay - ny * 11
    o.append(circ(cxx, cyy, 7, 'p11-widec'))
    o.append(text(350, 220, T('מבט עזר: הצורה האמיתית', 'auxiliary view: the true shape'), 'p11-title', 'middle')); o.append(text(350, 236, T('של משטח משופע', 'of an inclined face'), 'p11-title', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ exploded view + balloons
def explode_fig():
    o = [svg_open(440, 230, 'dexp', T('מבט מפורק עם בלונים ורשימת חלקים', 'Exploded view with balloons and parts list'))]
    cx = 150
    o.append(line(cx, 20, cx, 210, 'p11-ph'))
    o.append(path('M%d,28 h24 l6,8 h-36 Z' % (cx - 15), 'p11-f2')); o.append(rect(cx - 6, 36, 12, 40, 'p11-f2'))
    o.append(rect(cx - 20, 92, 40, 6, 'p11-f3'))
    o.append(rect(cx - 60, 116, 120, 22, 'p11-f1')); o.append(rect(cx - 7, 116, 14, 22, 'p11-hole'))
    o.append(rect(cx - 14, 156, 28, 14, 'p11-f2'))
    for n, (yy, lx) in enumerate(((50, 74), (95, 74), (127, 74), (163, 74)), 1):
        o.append(line(cx - 10 if n != 3 else cx - 50, yy, lx + 10, yy, 'p11-lead')); o.append(circ(lx, yy, 10, 'p11-balloon')); o.append(text(lx, yy + 4, str(n), 'p11-co', 'middle'))
    tx = 250
    rows = ((T('פריט', 'item'), T('תיאור', 'description'), T('כמות', 'qty')), ('1', T('בורג ⁦M8×40⁩', 'bolt M8×40'), '1'), ('2', T('דסקית ⁦8⁩', 'washer 8'), '1'),
            ('3', T('לוח', 'plate'), '1'), ('4', T('אום ⁦M8⁩', 'nut M8'), '1'))
    for i, r in enumerate(rows):
        y = 60 + i * 22
        o.append(rect(tx, y, 170, 22, 'p11-cell'))
        o.append(text(tx + 18, y + 15, r[0], 'p11-note', 'middle')); o.append(text(tx + 85, y + 15, r[1], 'p11-note', 'middle')); o.append(text(tx + 153, y + 15, r[2], 'p11-note', 'middle'))
    o.append(line(tx + 36, 60, tx + 36, 170, 'p11-thin')); o.append(line(tx + 136, 60, tx + 136, 170, 'p11-thin'))
    o.append(text(tx + 85, 196, T('המספר בבלון = שורה ברשימת החלקים', 'balloon number = line in the parts list'), 'p11-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ dimensioning methods
def dims_fig():
    o = [svg_open(440, 330, 'ddims', T('מימוד שרשרת, מקביל וקואורדינטות', 'Chain, parallel and ordinate dimensioning'))]
    holes = (20, 45, 80)
    k = 3.6
    for row, (lab, mode) in enumerate(((T('שרשרת: הסבולות מצטברות', 'chain: tolerances add up'), 'chain'), (T('מקביל מבסיס: כל מידה מאותו קצה', 'parallel from a base: every dimension from the same edge'), 'base'),
                                      (T('קואורדינטות: מספרים מנקודת אפס', 'ordinate: numbers from a zero point'), 'ord'))):
        y0 = 20 + row * 104
        x0 = 40
        o.append(rect(x0, y0 + 40, 100 * k, 34, 'p11-wide'))
        for hx in holes:
            o.append(circ(x0 + hx * k, y0 + 57, 6, 'p11-widec')); o.append(line(x0 + hx * k, y0 + 47, x0 + hx * k, y0 + 67, 'p11-cen'))
        o.append(text(x0, y0 + 10, lab, 'p11-title'))
        if mode == 'chain':
            prev = 0
            for hx in holes:
                o.append(line(x0 + hx * k, y0 + 40, x0 + hx * k, y0 + 20, 'p11-thin'))
                o.append(arrow((prev + hx) / 2 * k + x0, y0 + 26, x0 + prev * k, y0 + 26, 'p11-dim')); o.append(arrow((prev + hx) / 2 * k + x0, y0 + 26, x0 + hx * k, y0 + 26, 'p11-dim'))
                o.append(text(x0 + (prev + hx) / 2 * k, y0 + 23, str(hx - prev), 'p11-co', 'middle'))
                prev = hx
            o.append(line(x0, y0 + 40, x0, y0 + 20, 'p11-thin'))
        elif mode == 'base':
            o.append(line(x0, y0 + 40, x0, y0 + 14, 'p11-thin'))
            for i, hx in enumerate(holes):
                yy = y0 + 36 - i * 9
                o.append(line(x0 + hx * k, y0 + 40, x0 + hx * k, yy - 4, 'p11-thin'))
                o.append(arrow(x0 + hx * k / 2, yy, x0, yy, 'p11-dim')); o.append(arrow(x0 + hx * k / 2, yy, x0 + hx * k, yy, 'p11-dim'))
                o.append(text(x0 + hx * k - 4, yy - 2, str(hx), 'p11-co small', 'end'))
        else:
            o.append(circ(x0, y0 + 26, 3, 'p11-origin'))
            o.append(line(x0, y0 + 40, x0, y0 + 26, 'p11-thin'))
            o.append(text(x0 + 4, y0 + 22, '0', 'p11-co'))
            for hx in holes:
                o.append(line(x0 + hx * k, y0 + 40, x0 + hx * k, y0 + 26, 'p11-thin')); o.append(path('M%s,%s l-3,-6 h6 Z' % (f(x0 + hx * k), f(y0 + 26)), 'p11-dot'))
                o.append(text(x0 + hx * k + 3, y0 + 20, str(hx), 'p11-co'))
        o.append(text(x0 + 100 * k, y0 + 88, T('סבולת ⁦±0.1⁩ לכל מידה', '±0.1 on each dimension'), 'p11-note', 'end') if row == 0 else '')
    o.append(text(220, 324, T('בשרשרת החור השלישי ⁦±0.3⁩ מהקצה; במקביל ובקואורדינטות ⁦±0.1⁩', 'chain: the third hole is ±0.3 from the edge; parallel and ordinate: ±0.1'), 'p11-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ hole and thread callouts
def callout_fig():
    o = [svg_open(440, 260, 'dcall', T('ציון חור וציון הברגה', 'Hole and thread callouts'))]
    # section of a counterbored hole and a tapped hole in a plate
    py, ph = 120, 60
    o.append(rect(20, py, 400, ph, 'p11-secfill'))
    o.append('<clipPath id="p11pl-%s"><rect x="20" y="%d" width="400" height="%d"/></clipPath><g clip-path="url(#p11pl-%s)">' % (B.LANG, py, ph, B.LANG) + ''.join(line(i * 8 - 60, py + ph, i * 8, py, 'p11-hat') for i in range(70)) + '</g>')
    # counterbored through hole
    hx = 110
    o.append(path('M%d,%d h44 v27 h-11 v33 h-22 v-33 h-11 Z' % (hx - 22, py), 'p11-hole'))
    o.append(path('M%d,%d v27 h11 v33 M%d,%d v27 h-11 v33' % (hx - 22, py, hx + 22, py), 'p11-wide0'))
    o.append(line(hx, py - 14, hx, py + ph + 8, 'p11-cen'))
    # tapped blind hole with drill point
    tx = 310
    o.append(path('M%d,%d v48 l13,8 l13,-8 v-48 Z' % (tx - 13, py), 'p11-hole'))
    o.append(path('M%d,%d v48 l13,8 l13,-8 v-48' % (tx - 13, py), 'p11-wide0'))
    o.append(line(tx - 16, py, tx - 16, py + 38, 'p11-thinb')); o.append(line(tx + 16, py, tx + 16, py + 38, 'p11-thinb'))
    o.append(line(tx - 16, py + 38, tx + 16, py + 38, 'p11-wide'))
    o.append(line(tx, py - 14, tx, py + ph + 8, 'p11-cen'))
    o.append(rect(20, py, 400, ph, 'p11-wide0'))
    # callouts
    o.append(line(hx + 16, py + 2, 104, 82, 'p11-lead')); o.append(line(104, 82, 20, 82, 'p11-lead'))
    c1, _ = callout(20, 56, ['4X Ø6.6 THRU'])
    c2, _ = callout(20, 76, ['cb', 'Ø11 ', 'dp', '6.8'])
    o.append(c1); o.append(c2)
    o.append(line(tx + 8, py + 4, 360, 62, 'p11-lead')); o.append(line(360, 62, 270, 62, 'p11-lead'))
    c3, _ = callout(270, 36, ['2X M8×1.25-6H ', 'dp', '12'])
    c4, _ = callout(270, 56, ['Ø6.8 ', 'dp', '15'])
    o.append(c3); o.append(c4)
    o.append(text(110, 212, T('קדח עובר עם שקע גלילי לראש בורג', 'through hole with a counterbore'), 'p11-note', 'middle'))
    o.append(text(310, 212, T('הברגה עיוורת ועומק הקדח לפניה', 'blind thread and its drill depth'), 'p11-note', 'middle'))
    o.append(text(220, 240, T('קווים דקים בקידוח המוברג: קוטר ההברגה הנומינלי', 'thin lines in the tapped hole: the nominal thread diameter'), 'p11-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ OML / IML
def oml_fig():
    o = [svg_open(440, 220, 'doml', T('קו תבנית חיצוני ופנימי בכיפוף פח', 'Outer and inner mold lines in a sheet bend'))]
    t, R = 10, 16
    ox, oy = 90, 170
    # L-bend: horizontal flange along bottom, vertical flange on the left, inner radius R
    outer = 'M%d,%d L%d,%d A%d,%d 0 0,1 %d,%d L%d,%d' % (ox + 220, oy, ox + R + t, oy, R + t, R + t, ox, oy - R - t, ox, oy - 150)
    inner = 'M%d,%d L%d,%d A%d,%d 0 0,1 %d,%d L%d,%d' % (ox + 220, oy - t, ox + R + t, oy - t, R, R, ox + t, oy - R - t, ox + t, oy - 150)
    o.append(path(outer + ' L%d,%d L%d,%d A%d,%d 0 0,0 %d,%d L%d,%d Z' % (ox + t, oy - 150, ox + t, oy - R - t, R, R, ox + R + t, oy - t, ox + 220, oy - t), 'p11-sheetfill'))
    o.append(path(outer, 'p11-wide0')); o.append(path(inner, 'p11-wide0'))
    o.append(line(ox + 220, oy, ox + 220, oy - t, 'p11-wide')); o.append(line(ox, oy - 150, ox + t, oy - 150, 'p11-wide'))
    # mold lines
    o.append(line(ox - 30, oy, ox + 80, oy, 'p11-oml')); o.append(line(ox, oy + 30, ox, oy - 80, 'p11-oml'))
    o.append(line(ox - 30, oy - t, ox + 80, oy - t, 'p11-iml')); o.append(line(ox + t, oy + 30, ox + t, oy - 80, 'p11-iml'))
    o.append(circ(ox, oy, 3.5, 'p11-mp'))
    o.append(text(ox - 6, oy + 16, T('נקודת תבנית', 'mold point'), 'p11-note', 'end'))
    o.append(text(ox + 90, oy + 14, 'OML', 'p11-omlt')); o.append(text(ox + 90, oy - t - 4, 'IML', 'p11-imlt'))
    o.append(line(ox + R + t, oy + 6, ox + R + t, oy + 20, 'p11-thin')); o.append(text(ox + R + t + 2, oy + 30, T('קו כיפוף', 'bend line'), 'p11-note'))
    o.append(text(ox + 150, 60, T('מידות לחלק מכופף ניתנות לרוב', 'formed parts are usually dimensioned'), 'p11-note'))
    o.append(text(ox + 150, 76, T('לקו התבנית החיצוני', 'to the outer mold line'), 'p11-note'))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ symbol gallery
def sym_minis():
    def m(kind):
        if kind == 'dia':
            o = circ(55, 34, 20, 'p11-widec') + line(35, 34, 75, 34, 'p11-thin') + arrow(55, 34, 35, 34, 'p11-dim') + arrow(55, 34, 75, 34, 'p11-dim') + callout(42, 66, ['Ø40'])[0]
        elif kind == 'rad':
            o = path('M20,60 V30 A20,20 0 0,1 40,10 H90', 'p11-wide0') + arrow(54, 40, 32, 18, 'p11-dim') + callout(56, 46, ['R20'])[0]
        elif kind == 'sph':
            o = path('M20,24 H62 A18,18 0 0,1 62,52 H20 Z', 'p11-wide') + line(62, 38, 92, 14, 'p11-lead') + callout(70, 66, ['SR18'])[0]
        elif kind == 'sq':
            o = rect(36, 14, 36, 36, 'p11-wide') + line(36, 14, 72, 50, 'p11-thin') + line(72, 14, 36, 50, 'p11-thin') + callout(38, 66, ['sq', '36'])[0]
        elif kind == 'cham':
            o = path('M20,62 V30 L36,14 H92', 'p11-wide0') + line(28, 22, 60, 54, 'p11-lead') + callout(54, 66, ['2×45°'])[0]
        elif kind == 'basic':
            o = rect(30, 20, 50, 22, 'p11-basic') + text(55, 36, '30', 'p11-co big', 'middle') + text(55, 64, T('מידה בסיסית', 'basic'), 'p11-note', 'middle')
        elif kind == 'ref':
            o = callout(36, 36, ['(42)'])[0] + text(55, 64, T('מידת עזר', 'reference'), 'p11-note', 'middle')
        elif kind == 'typ':
            o = path('M10,60 V26 A8,8 0 0,1 18,18 H50 V60', 'p11-wide0') + path('M60,60 V26 A8,8 0 0,1 68,18 H100 V60', 'p11-wide0') + callout(34, 70, ['R8 TYP'])[0]
        elif kind == 'thru':
            o = rect(20, 22, 70, 22, 'p11-secfill') + hatch(20, 22, 70, 22, 'mth', 5) + rect(46, 22, 18, 22, 'p11-hole') + line(46, 22, 46, 44, 'p11-thin2') + line(64, 22, 64, 44, 'p11-thin2') + rect(20, 22, 70, 22, 'p11-wide0') + line(55, 14, 55, 52, 'p11-cen') + callout(20, 66, ['Ø18 THRU'])[0]
        elif kind == 'cs':
            o = rect(14, 20, 82, 26, 'p11-secfill') + hatch(14, 20, 82, 26, 'mcs', 5) + path('M38,20 h34 l-10,10 v16 h-14 v-16 Z', 'p11-hole') + path('M38,20 l10,10 v16 M72,20 l-10,10 v16', 'p11-thin') + rect(14, 20, 82, 26, 'p11-wide0') + callout(12, 66, ['Ø6.6 ', 'cs', 'Ø13×90°'])[0]
        elif kind == 'sf':
            o = path('M10,46 H100', 'p11-wide0') + path('M10,30 Q30,24 40,30 H70 Q80,24 100,30', 'p11-wide0') + line(40, 30, 40, 34, 'p11-thin') + line(70, 30, 70, 34, 'p11-thin') + callout(28, 66, ['sf', 'Ø30'])[0]
        elif kind == 'eq':
            o = circ(55, 34, 24, 'p11-cenc') + ''.join(circ(55 + 24 * math.cos(a_), 34 - 24 * math.sin(a_), 4, 'p11-widec') for a_ in (0.785, 2.356, 3.927, 5.498)) + callout(10, 68, ['4X Ø8 EQ SP'])[0]
        elif kind == 'tube':
            o = circ(55, 34, 26, 'p11-widec') + circ(55, 34, 18, 'p11-widec') + arrow(55, 34, 73, 34, 'p11-dim') + text(60, 30, 'ID', 'p11-co small') + line(81, 34, 73, 34, 'p11-wt') + text(90, 30, 't', 'p11-co')
            o += callout(4, 70, ['t=(OD-ID)/2'])[0]
        elif kind == 'sym':
            o = path('M30,14 H80 V54 H30 Z', 'p11-wide0') + line(55, 6, 55, 62, 'p11-cen') + line(50, 4, 60, 4, 'p11-thin2') + line(50, 7, 60, 7, 'p11-thin2') + line(50, 61, 60, 61, 'p11-thin2') + line(50, 64, 60, 64, 'p11-thin2')
        elif kind == 'edge':
            o = path('M20,60 V22 H90', 'p11-wide0') + path('M20,22 l6,-6 l2,4', 'p11-burr') + path('M70,22 q3,6 6,0', 'p11-under') + text(26, 12, '+0.3', 'p11-co small') + text(73, 38, '-0.3', 'p11-co small')
        elif kind == 'dp':
            o = rect(20, 16, 70, 34, 'p11-secfill') + hatch(20, 16, 70, 34, 'mdp', 5) + path('M46,16 v20 l9,6 l9,-6 v-20 Z', 'p11-hole') + path('M46,16 v20 l9,6 l9,-6 v-20', 'p11-thin') + rect(20, 16, 70, 34, 'p11-wide0') + callout(30, 66, ['Ø18 ', 'dp', '20'])[0]
        return mini_ltr(110, 74, o)
    return grid([
        (m('dia'), T('קוטר ⁦Ø⁩', 'Diameter Ø'), T('לפני מידה של עיגול או גליל. בחתך אורכי של גליל הסמל מבדיל קוטר מרוחב.', 'Before the size of a circle or cylinder. In a lengthwise view of a cylinder the symbol tells a diameter from a width.')),
        (m('rad'), T('רדיוס ⁦R⁩', 'Radius R'), T('האות ⁦R⁩ לפני המידה, וקו המידה יוצא מהמרכז או מכוון אליו עם חץ אחד.', 'The letter R before the value, with the dimension line from or towards the centre and a single arrow.')),
        (m('sph'), T('רדיוס וקוטר כדוריים', 'Spherical radius and diameter'), T('⁦SR⁩ לרדיוס של משטח כדורי, ⁦SØ⁩ לקוטר של כדור.', 'SR for the radius of a spherical surface, SØ for the diameter of a sphere.')),
        (m('sq'), T('ריבוע ⁦□⁩', 'Square □'), T('מידה אחת עם הסמל מספיקה לחתך ריבועי. האלכסונים הדקים מסמנים משטח שטוח על חלק עגול.', 'One dimension with the symbol is enough for a square section. The thin diagonals mark a flat on a round part.')),
        (m('cham'), T('פאזה', 'Chamfer'), T('אורך הצלע והזווית, למשל ⁦2×45°⁩. בשרטוטים רבים כותבים גם ⁦C2⁩ לפאזה של ⁦45°⁩.', 'Leg length and angle, for example 2×45°. Many drawings also write C2 for a 45° chamfer.')),
        (m('basic'), T('מידה בסיסית', 'Basic dimension'), T('מידה במסגרת היא ערך תאורטי מדויק בלי סבולת. הסבולת שלה באה ממסגרת הסבולת הגאומטרית, למשל מיקום.', 'A framed dimension is a theoretically exact value with no tolerance. Its tolerance comes from the geometric tolerance frame, for example position.')),
        (m('ref'), T('מידת עזר', 'Reference dimension'), T('מידה בסוגריים היא למידע בלבד: היא נגזרת ממידות אחרות, ולא בודקים לפיה.', 'A dimension in parentheses is for information only: it follows from other dimensions and is not inspected.')),
        (m('typ'), T('טיפוסי (⁦TYP⁩)', 'Typical (TYP)'), T('המידה חלה על כל המאפיינים הזהים שבמבט. עדיף לכתוב מספר מקומות במפורש, למשל ⁦4X⁩.', 'The dimension applies to all identical features in the view. Stating the number of places, for example 4X, is clearer.')),
        (m('thru'), T('לכל העומק (⁦THRU⁩)', 'Through (THRU)'), T('החור עובר את כל החלק. אם לא כתוב עומק ולא ⁦THRU⁩, לא ברור עד איפה הוא הולך.', 'The hole goes through the whole part. With neither a depth nor THRU, it is unclear how far it goes.')),
        (m('dp'), T('עומק', 'Depth'), T('סמל החץ למטה לפני ערך העומק. עומק חור נמדד עד סוף הקוטר המלא, בלי קצה המקדח.', 'The downward arrow before the depth value. Hole depth is to the end of the full diameter, without the drill point.')),
        (m('cs'), T('שקע חרוטי', 'Countersink'), T('סמל ה-⁦V⁩ לפני הקוטר והזווית של השקע, לבורג עם ראש שקוע.', 'The V symbol before the diameter and angle of the recess, for a flat-head screw.')),
        (m('sf'), T('משטח ישיבה מקומי (⁦SF⁩)', 'Spotface (SF)'), T('שטח שטוח רדוד על משטח מחוספס או מעוגל, כדי שראש הבורג יישב נכון. סמל השקע הגלילי עם האותיות ⁦SF⁩.', 'A shallow flat on a rough or curved surface so the screw head seats properly. The counterbore symbol with the letters SF.')),
        (m('eq'), T('מקומות ובמרווחים שווים', 'Places and equally spaced'), T('⁦4X⁩ אומר ארבעה מאפיינים זהים. ⁦EQ SP⁩ אומר שהם במרווחים שווים, כאן על מעגל.', '4X means four identical features. EQ SP means they are equally spaced, here on a circle.')),
        (m('tube'), T('קוטר פנימי, חיצוני ועובי דופן', 'ID, OD and wall thickness'), T('⁦ID⁩ קוטר פנימי, ⁦OD⁩ קוטר חיצוני. עובי הדופן הוא חצי ההפרש ביניהם.', 'ID is the inside diameter, OD the outside diameter. The wall thickness is half the difference.')),
        (m('sym'), T('סימון סימטריה', 'Symmetry symbol'), T('שני קווים קצרים ומקבילים בקצות קו המרכז מראים שמשורטט רק חצי (או רבע) מחלק סימטרי.', 'Two short parallel lines at the ends of the centre line show that only half (or a quarter) of a symmetrical part is drawn.')),
        (m('edge'), T('שוליים לא מוגדרים', 'Undefined edges'), T('לפי ⁦ISO 13715⁩ סימן ⁦+⁩ מתיר עודף חומר (גרד בשפה חיצונית), וסימן ⁦−⁩ דורש הסרת חומר (שקע). הערך הוא הגודל המותר.', 'Per ISO 13715 a + sign allows excess material (a burr on an external edge), and a − sign requires material removal (undercut). The value is the permitted size.'))])


def dc_section():
    h = ['<section id="dc-figs" class="dc-figs"><h2 class="dc-fh">%s</h2><div class="dg-col">' % T('שרטוטים ודוגמאות: שרטוט ומימוד', 'Drawings and examples: drawing and dimensioning')]
    I128 = a('https://cdn.standards.iteh.ai/samples/29095/b2e50c3f669649ae9387373c7a73346d/ISO-128-24-1999.pdf', T('⁦ISO 128-24⁩, תצוגה מקדימה', 'ISO 128-24, preview'))
    I5457 = a('https://law.resource.org/pub/in/bis/S01/is.10711.2001.pdf', '⁦ISO 5457⁩ (⁦IS 10711⁩)')
    I7200 = a('https://cdn.standards.iteh.ai/samples/13819/e96388948a154fb3a2a2c0123ef224b0/ISO-7200-1984.pdf', T('⁦ISO 7200⁩, תצוגה מקדימה', 'ISO 7200, preview'))
    GDB = a('https://www.gdandtbasics.com/first-vs-third-angle-orthographic-views/', '⁦GD&T Basics⁩')
    MCG = a('https://www.mcgill.ca/engineeringdesign/node/638', T('⁦McGill⁩, חתכים', 'McGill, sectioning'))
    h.append(card(T('גיליון: כותרת, אזורים, קנה מידה', 'The sheet: title block, zones, scale'), sheet_fig() +
        p('הכותרת יושבת בפינה הימנית התחתונה, וכך רואים אותה גם כשהשרטוט מקופל. היא כוללת לפחות שם, מספר שרטוט, גרסה, קנה מידה, חומר ושיטת ההיטל. המסגרת מחולקת לאזורים: אותיות מלמעלה למטה ומספרים משמאל לימין, וכך אפשר לכתוב ״ראו אזור ⁦B2⁩״. קנה מידה ⁦1:2⁩ אומר שהשרטוט בחצי מהגודל האמיתי, אבל המידות הכתובות תמיד אמיתיות, ולא מודדים בסרגל על הנייר.', 'The title block sits in the bottom right corner, so it is visible when the drawing is folded. It holds at least the title, drawing number, revision, scale, material and projection method. The frame is divided into zones: letters from top to bottom and numbers from left to right, so one can write "see zone B2". A scale of 1:2 means the drawing is half the real size, but the written dimensions are always true, and nobody measures the paper with a ruler.') +
        src(I5457 + '; ' + I7200 + '; ' + a('https://cadsetterout.com/drawing-standards/grid-reference-frame/', '⁦CAD Setter Out⁩') + '. השרטוט סכמטי.', I5457 + '; ' + I7200 + '; ' + a('https://cadsetterout.com/drawing-standards/grid-reference-frame/', 'CAD Setter Out') + '. The drawing is schematic.')))
    h.append(card(T('היטל בזווית ראשונה ושלישית', 'First and third angle projection'), proj_fig() +
        p('שישה מבטים עיקריים מראים את החלק מכל צד, ובפועל משרטטים רק את מה שצריך. בזווית ראשונה (התקן של ⁦ISO⁩) המבט העליון נמצא מתחת לחזית והמבט מימין משמאלה. בזווית שלישית (נפוץ בארה״ב) המבט העליון מעל החזית והמבט מימין מימינה. לכן קודם בודקים את סמל ההיטל בכותרת: חרוט קטום משני מבטים.', 'Six principal views show the part from every side, and only those needed are drawn. In first angle (the ISO standard) the top view is below the front and the right view is to its left. In third angle (common in the USA) the top view is above the front and the right view to its right. So the projection symbol in the title block is checked first: a truncated cone in two views.') +
        src(GDB + '; ' + a('https://jlccnc.com/blog/first-angle-vs-third-angle', '⁦JLCCNC⁩') + '; ' + a('https://law.resource.org/pub/in/bis/S01/is.15021.2.2001.pdf', '⁦ISO 5456-2⁩ (⁦IS 15021⁩)') + '.', GDB + '; ' + a('https://jlccnc.com/blog/first-angle-vs-third-angle', 'JLCCNC') + '; ' + a('https://law.resource.org/pub/in/bis/S01/is.15021.2.2001.pdf', 'ISO 5456-2 (IS 15021)') + '.')))
    h.append(card(T('סוגי קווים', 'Line types'), lines_fig() +
        p('כל סוג קו אומר משהו אחר. קו רחב רציף הוא קצה שרואים. קווים צרים רציפים הם קווי מידה ועזר, מפנים וקווקוו של חתך. קו מקווקו הוא קצה נסתר, וקו נקודה-קו הוא מרכז של חור או ציר סימטריה. קו חיתוך מסמן איפה עובר מישור החתך, והחצים מראים לאיזה כיוון מסתכלים. קו פנטום מראה חלק שכן או מצב אחר של חלק נע.', 'Each line type says something different. A continuous wide line is an edge one can see. Continuous narrow lines are dimension and extension lines, leaders and hatching. A dashed line is a hidden edge, and a dash-dot line is the centre of a hole or an axis of symmetry. A cutting-plane line marks where the section plane passes, and the arrows show the viewing direction. A phantom line shows an adjacent part or another position of a moving part.') +
        src(I128 + '; ' + a('https://www.slideshare.net/slideshow/introduction-of-technical-drawing-standard/128049466', T('⁦IVE⁩, לפי ⁦ISO 128-24⁩', 'IVE, after ISO 128-24')) + '; ' + a('https://www.mcgill.ca/engineeringdesign/node/639', '⁦McGill⁩') + '.', I128 + '; ' + a('https://www.slideshare.net/slideshow/introduction-of-technical-drawing-standard/128049466', 'IVE, after ISO 128-24') + '; ' + a('https://www.mcgill.ca/engineeringdesign/node/639', 'McGill') + '.')))
    h.append(card(T('חתכים', 'Sections'), sections_fig() +
        p('חתך מלא חותך את כל החלק ומחליף את המבט. חצי חתך מתאים לחלק סימטרי: חצי מראה את הפנים וחצי את החוץ, וקו מרכז מפריד ביניהם. חתך חלקי שובר רק אזור קטן כדי להראות פרט פנימי, ומוגבל בקו שבירה. חתך מסובב מראה את צורת החתך של זרוע או צלע במקומה על המבט.', 'A full section cuts through the whole part and replaces the view. A half section suits a symmetrical part: one half shows the inside and the other the outside, separated by a centre line. A broken-out section breaks away only a small area to show an internal detail, bounded by a break line. A revolved section shows the cross-section shape of an arm or rib in place on the view.') +
        src(MCG + '; ' + a('https://highered.mheducation.com/sites/0073655988/student_view0/chapter14/chapter_outline.html', '⁦McGraw-Hill⁩') + '; ' + a('https://learning.hccs.edu/faculty/allie.jones/dftg1305/summer-2018/lecuture-notes/chapter-8-section-views', '⁦HCC⁩') + '.', MCG + '; ' + a('https://highered.mheducation.com/sites/0073655988/student_view0/chapter14/chapter_outline.html', 'McGraw-Hill') + '; ' + a('https://learning.hccs.edu/faculty/allie.jones/dftg1305/summer-2018/lecuture-notes/chapter-8-section-views', 'HCC') + '.')))
    h.append(card(T('מבט איזומטרי, פרט ועזר', 'Isometric, detail and auxiliary views'), views_fig() +
        p('מבט איזומטרי מראה את החלק בתלת ממד, עם שלושה צירים ב-⁦120°⁩ זה מזה, ועוזר להבין את הצורה. מבט פרט מגדיל אזור קטן במסגרת עגולה, עם אות וקנה מידה משלו. מבט עזר מוטל בניצב למשטח משופע, כי רק כך רואים את הצורה האמיתית שלו: חור עגול במשטח כזה נראה במבט רגיל כאליפסה.', 'An isometric view shows the part in 3D, with three axes 120° apart, and helps understand the shape. A detail view enlarges a small area in a circular frame, with its own letter and scale. An auxiliary view is projected perpendicular to an inclined face, because only then is its true shape visible: a round hole in such a face looks like an ellipse in a normal view.') +
        src(W('Isometric_projection') + '; ' + W('Multiview_orthographic_projection') + '. השרטוט סכמטי.', W('Isometric_projection') + '; ' + W('Multiview_orthographic_projection') + '. The drawing is schematic.')))
    h.append(card(T('מבט מפורק ובלונים', 'Exploded view and balloons'), explode_fig() +
        p('במבט מפורק החלקים מוזזים לאורך כיוון ההרכבה, וכך רואים את הסדר. כל חלק מקבל בלון עם מספר, והמספר מפנה לשורה ברשימת החלקים עם התיאור והכמות.', 'In an exploded view the parts are moved apart along the assembly direction, which shows the order. Each part gets a numbered balloon, and the number points to a line in the parts list with the description and quantity.') +
        src(W('Exploded-view_drawing') + '; ' + W('Bill_of_materials') + '.', W('Exploded-view_drawing') + '; ' + W('Bill_of_materials') + '.')))
    UID = a('https://www.webpages.uidaho.edu/Mindworks/Machine_Shop/General_Shop_Info/Geometrical_Tolerancing.pdf', T('אוניברסיטת איידהו, הצטברות סבולות', 'University of Idaho, tolerance accumulation'))
    h.append(card(T('שיטות מימוד', 'Dimensioning methods'), dims_fig() +
        p('במימוד שרשרת כל מידה נמדדת מהמאפיין הקודם, ולכן הסבולות מצטברות לאורך השרשרת. במימוד מקביל כל המידות יוצאות מאותו בסיס, וכל מאפיין תלוי רק בסבולת שלו. מימוד קואורדינטות הוא אותו רעיון בצורה חסכונית: נקודת אפס אחת וליד כל מאפיין רק המספר. בוחרים שרשרת רק כשההצטברות לא פוגעת בתפקוד.', 'In chain dimensioning each dimension is measured from the previous feature, so the tolerances add up along the chain. In parallel dimensioning all dimensions start from the same base, and each feature depends only on its own tolerance. Ordinate dimensioning is the same idea in a compact form: one zero point and only the number beside each feature. Chain is chosen only when the accumulation does not affect the function.') +
        src(UID + '; ' + a('https://cdn.standards.iteh.ai/samples/29015/4a55e6efb48248d89ba8dc2c8913b670/ISO-129-1-2004.pdf', '⁦ISO 129-1⁩') + '. המידות והסבולות בשרטוט הן ערכי הדגמה.', UID + '; ' + a('https://cdn.standards.iteh.ai/samples/29015/4a55e6efb48248d89ba8dc2c8913b670/ISO-129-1-2004.pdf', 'ISO 129-1') + '. The dimensions and tolerances are demo values.')))
    h.append(card(T('ציון חור וציון הברגה', 'Hole and thread callouts'), callout_fig() +
        p('ציון חור קורא משמאל לימין לפי סדר הייצור: כמה חורים, הקוטר, ״לכל העומק״ או עומק, ואחר כך השקע וממדיו. בציון הברגה ⁦M8×1.25-6H⁩ פירושו הברגה מטרית בקוטר ⁦8⁩ ופסיעה ⁦1.25⁩ עם סבולת ⁦6H⁩ להברגה פנימית. אחריו עומק ההברגה, ובשורה השנייה הקדח שלפניה ועומקו.', 'A hole callout reads left to right in the order of manufacture: how many holes, the diameter, through or a depth, then the recess and its size. In a thread callout M8×1.25-6H means a metric thread of 8 diameter and 1.25 pitch with tolerance class 6H for an internal thread. The thread depth follows, and the second line gives the drill before it and its depth.') +
        src(a('https://www.staff.city.ac.uk/~ra600/Drafting/Drawing%20manual.pdf', T('מדריך שרטוט לפי ⁦ASME Y14.5M⁩', 'drafting manual after ASME Y14.5M')) + '; ' + a('https://metal.kushmar.com/threads.html', T('דף ההברגות באתר', 'the threads page')) + '. המידות הן ערכי הדגמה.', a('https://www.staff.city.ac.uk/~ra600/Drafting/Drawing%20manual.pdf', 'drafting manual after ASME Y14.5M') + '; ' + a('https://metal.kushmar.com/en/threads.html', 'the threads page') + '. The dimensions are demo values.')))
    h.append(card(T('קו תבנית חיצוני ופנימי', 'Outer and inner mold lines'), oml_fig() +
        p('בחלק מכופף, קו התבנית החיצוני (⁦OML⁩) הוא המקום שבו המשטחים החיצוניים של שתי הכנפיים היו נפגשים אילו המשיכו. קו התבנית הפנימי (⁦IML⁩) הוא אותו דבר למשטחים הפנימיים. נקודת המפגש לא קיימת על החלק עצמו בגלל הרדיוס, אבל היא נקודת הייחוס למידות, נפוץ בעיקר בתעשיית התעופה.', 'In a formed part, the outer mold line (OML) is where the outer surfaces of the two flanges would meet if extended. The inner mold line (IML) is the same for the inner surfaces. The intersection does not exist on the part itself because of the radius, but it is the reference for the dimensions, common especially in aerospace.') +
        src(a('https://supplier.aero.bombardier.com/DHC_isupply/dh/DS/ds130.pdf', '⁦Bombardier DS 130⁩') + '; ' + a('https://www.thefabricator.com/thefabricator/article/bending/press-brake-bending-and-the-notch-a-deeper-dive', '⁦The Fabricator⁩') + '; ' + a('https://www.custompartnet.com/wu/sheet-metal-forming', '⁦CustomPartNet⁩') + '.',
            a('https://supplier.aero.bombardier.com/DHC_isupply/dh/DS/ds130.pdf', 'Bombardier DS 130') + '; ' + a('https://www.thefabricator.com/thefabricator/article/bending/press-brake-bending-and-the-notch-a-deeper-dive', 'The Fabricator') + '; ' + a('https://www.custompartnet.com/wu/sheet-metal-forming', 'CustomPartNet') + '.')))
    h.append(card(T('סמלים וקיצורים במידות', 'Dimensioning symbols and abbreviations'), sym_minis() +
        src(a('https://www.staff.city.ac.uk/~ra600/Drafting/Drawing%20manual.pdf', T('מדריך שרטוט לפי ⁦ASME Y14.5M⁩', 'drafting manual after ASME Y14.5M')) + '; ' + a('https://www.scribd.com/document/359580472/GD', T('סמלי ⁦ASME Y14.5-2009⁩', 'ASME Y14.5-2009 symbols')) + '; ' + W('Engineering_drawing_abbreviations_and_symbols') + '; ' + a('https://accu-components.com/au/p/549-gdt-symbols', '⁦Accu⁩') + '; ' + a('https://es.scribd.com/document/379960190/is-15726-2006-0', '⁦ISO 13715⁩ (⁦IS 15726⁩)') + '. השרטוטים סכמטיים.',
            a('https://www.staff.city.ac.uk/~ra600/Drafting/Drawing%20manual.pdf', 'drafting manual after ASME Y14.5M') + '; ' + a('https://www.scribd.com/document/359580472/GD', 'ASME Y14.5-2009 symbols') + '; ' + W('Engineering_drawing_abbreviations_and_symbols') + '; ' + a('https://accu-components.com/au/p/549-gdt-symbols', 'Accu') + '; ' + a('https://es.scribd.com/document/379960190/is-15726-2006-0', 'ISO 13715 (IS 15726)') + '. The drawings are schematic.')))
    h.append('<p class="dg-p">%s</p>' % T('סמל ריתוך מוסבר בדף <a href="welding.html#sub=figs">ריתוך</a>, בלשונית השרטוטים.', 'The welding symbol is explained on the <a href="welding.html#sub=figs">welding</a> page, in the drawings tab.'))
    h.append('</div></section>')
    return B.svg_text_fix(''.join(h))


CSS11 = '''<style>
.dc-figs{margin:22px 0 10px}.dc-fh{font-size:17px;margin:0 0 10px}
.dc-figs .machine-card{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:14px;min-width:0}.dc-figs .mc-title{font-size:14px;font-weight:700;margin-bottom:8px}
.p11-paper{fill:var(--card);stroke:var(--muted);stroke-width:.8}.p11-frame{fill:none;stroke:var(--text);stroke-width:1.6}.p11-zone{font-size:9px;fill:var(--muted)}
.p11-tb{fill:var(--surface);stroke:var(--text);stroke-width:1.2}.dg .p11-tbl{font-size:8px;fill:var(--muted)}.dg .p11-tbt{font-size:9px;font-weight:700;fill:var(--text)}
.p11-wide{fill:none;stroke:var(--text);stroke-width:1.8;stroke-linejoin:round}.p11-wide0{fill:none;stroke:var(--text);stroke-width:1.8;stroke-linejoin:round}.p11-widen{fill:none;stroke:var(--text);stroke-width:2.4}
.p11-widec{fill:none;stroke:var(--text);stroke-width:1.6}.p11-thin{fill:none;stroke:var(--text);stroke-width:.8}.p11-thinb{stroke:var(--text);stroke-width:.8}.p11-thin2{stroke:var(--text);stroke-width:1.2}
.p11-thinc{fill:none;stroke:var(--text);stroke-width:.9}.p11-cen{stroke:var(--blue);stroke-width:.9;stroke-dasharray:12 3 2 3;fill:none}.p11-cenc{fill:none;stroke:var(--blue);stroke-width:.9;stroke-dasharray:12 3 2 3}
.p11-hid{fill:none;stroke:var(--text);stroke-width:.9;stroke-dasharray:5 3}.p11-hid0{fill:none;stroke:none}.p11-ph{fill:none;stroke:var(--orange);stroke-width:.9;stroke-dasharray:14 3 2 3 2 3}
.p11-ph0{fill:none;stroke:var(--orange);stroke-width:.9;stroke-dasharray:14 3 2 3 2 3}.p11-cutar{stroke:var(--text);stroke-width:1.6}.p11-cutarh{fill:var(--text)}
.p11-dim{stroke:var(--text);stroke-width:.8}.p11-dimh{fill:var(--text)}.p11-lead{fill:none;stroke:var(--muted);stroke-width:.8}.p11-dot{fill:var(--text)}
.p11-detail{fill:none;stroke:var(--orange);stroke-width:1.2}.p11-sep{stroke:var(--border);stroke-width:1}.p11-hat{stroke:var(--text);stroke-width:.6;opacity:.75}
.p11-secfill{fill:var(--surface)}.p11-hole{fill:var(--card);stroke:none}.p11-f1{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2}.p11-f2{fill:#9aa7b6;stroke:var(--text);stroke-width:1.2}.p11-f3{fill:#d4dae1;stroke:var(--text);stroke-width:1.2}
.p11-proj{stroke:var(--muted);stroke-width:.8;stroke-dasharray:3 3}.p11-balloon{fill:var(--card);stroke:var(--text);stroke-width:1}.p11-cell{fill:none;stroke:var(--text);stroke-width:.8}
.p11-origin{fill:none;stroke:var(--text);stroke-width:1}.p11-sym{fill:none;stroke:var(--text);stroke-width:1.1}.p11-basic{fill:none;stroke:var(--text);stroke-width:1.2}
.p11-sheetfill{fill:#b8c2cf;opacity:.6}.p11-oml{stroke:var(--orange);stroke-width:1.2;stroke-dasharray:6 3}.p11-iml{stroke:var(--blue);stroke-width:1.2;stroke-dasharray:6 3}.p11-mp{fill:var(--orange)}
.p11-burr{fill:none;stroke:var(--red);stroke-width:1.4}.p11-under{fill:none;stroke:var(--blue);stroke-width:1.4}.p11-wt{stroke:var(--orange);stroke-width:3}
.dg .p11-co,.dg-mini .p11-co{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:10px;font-weight:600;fill:var(--text)}.dg .p11-co.small,.dg-mini .p11-co.small{font-size:8px}.dg .p11-co.big,.dg-mini .p11-co.big{font-size:13px}
.dg .p11-note,.dg-mini .p11-note{font-size:10.5px;fill:var(--muted)}.dg .p11-title{font-size:11px;font-weight:700;fill:var(--text)}.dg .p11-num{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:10px;fill:var(--orange)}
.dg .p11-omlt{font-size:11px;font-weight:800;fill:var(--orange)}.dg .p11-imlt{font-size:11px;font-weight:800;fill:var(--blue)}
</style>'''


def pages():
    return [('drawing-course', '<div class="dc-modal" id="dcModal"', '<div class="dc-modal" id="dcModal"', 'dc', lambda: '', dc_section)]
