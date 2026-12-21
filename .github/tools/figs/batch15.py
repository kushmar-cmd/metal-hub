"""Batch 15: GD&T (gdt.html, tab "figs"). Cards go into batch 3's GD&T tab through GD_EXTRA_FIGS / GD_EXTRA_EX.
Calculation in figs.js: CALC['dshift-ex']."""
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
def line(x1, y1, x2, y2, cls): return '<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (cls, f(x1), f(y1), f(x2), f(y2))
def rect(x, y, w, h, cls, rx=0): return '<rect class="%s" x="%s" y="%s" width="%s" height="%s"%s/>' % (cls, f(x), f(y), f(w), f(h), (' rx="%s"' % f(rx)) if rx else '')
def circ(x, y, r, cls): return '<circle class="%s" cx="%s" cy="%s" r="%s"/>' % (cls, f(x), f(y), f(r))
def poly(pts, cls, closed=False):
    tag = 'polygon' if closed else 'polyline'
    return '<%s class="%s" points="%s"/>' % (tag, cls, ' '.join('%s,%s' % (f(x), f(y)) for x, y in pts))
def path(d, cls): return '<path class="%s" d="%s"/>' % (cls, d)
def head(x, y, ang, cls, L=7):
    p1 = (x - L * math.cos(ang - 0.4), y - L * math.sin(ang - 0.4)); p2 = (x - L * math.cos(ang + 0.4), y - L * math.sin(ang + 0.4))
    return '<path class="%s" d="M%s,%s L%s,%s L%s,%s Z"/>' % (cls, f(x), f(y), f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1]))
def dim(x1, y1, x2, y2, L=6):
    ang = math.atan2(y2 - y1, x2 - x1)
    return line(x1, y1, x2, y2, 'p15-dim') + head(x2, y2, ang, 'p15-dimh', L) + head(x1, y1, ang + math.pi, 'p15-dimh', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p15-lead')
def inp(he, en, key, val, step='any', mn=None):
    lim = (' min="%s"' % mn if mn is not None else '')
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, lim)
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def ex_card(key, title, intro, inputs, source):
    return ('<div class="machine-card" data-fig="%s"><div class="mc-title" style="color:var(--orange)">%s</div>' % (key, title) + intro +
            '<div class="ex-in">' + ''.join(inputs) + '</div><div data-ex="out" aria-live="polite"></div>' + source + '</div>')
def W(t, en=None):
    return a('https://en.wikipedia.org/wiki/' + t, ('ויקיפדיה, ⁦%s⁩' if B.LANG == 'he' else 'Wikipedia, %s') % (en or t.replace('_', ' ')))


# ---------------------------------------------------------------- GD&T symbols drawn as shapes
def sym(kind, cx, cy):
    if kind == 'pos':
        return circ(cx, cy, 5.5, 'p15-sym') + line(cx - 8, cy, cx + 8, cy, 'p15-symln') + line(cx, cy - 8, cx, cy + 8, 'p15-symln')
    if kind == 'prof':
        return path('M%s,%s A7,7 0 0 1 %s,%s Z' % (f(cx - 7), f(cy + 4), f(cx + 7), f(cy + 4)), 'p15-sym')
    if kind == 'flat':
        return poly([(cx - 7, cy + 4), (cx - 3, cy - 4), (cx + 7, cy - 4), (cx + 3, cy + 4)], 'p15-sym', True)
    if kind == 'perp':
        return line(cx, cy - 7, cx, cy + 5, 'p15-symln') + line(cx - 7, cy + 5, cx + 7, cy + 5, 'p15-symln')
    return ''


def fcf(x, y, cells, h=20):
    """cells: list of ('sym', kind) or text strings. Returns (svg, total width)."""
    o, xx = [], x
    for c in cells:
        if isinstance(c, tuple):
            w = 22
            o.append(rect(xx, y, w, h, 'p15-cell') + sym(c[1], xx + w / 2, y + h / 2))
        else:
            w = max(18, 7.2 * len(c) + 10)
            o.append(rect(xx, y, w, h, 'p15-cell') + text(xx + w / 2, y + h / 2 + 4.2, c, 'p15-ft', 'middle'))
        xx += w
    return ''.join(o), xx - x


def dsym(x, y, letter, up=True, L=16):
    """Datum feature symbol: filled triangle on the surface at (x, y), leader and boxed letter."""
    s = -1 if up else 1
    tri = poly([(x - 6, y), (x + 6, y), (x, y + s * 9)], 'p15-tri', True)
    y2 = y + s * (9 + L)
    box = rect(x - 9, y2 - (18 if up else 0), 18, 18, 'p15-cell')
    return tri + line(x, y + s * 9, x, y2, 'p15-symln') + box + text(x, y2 - (18 if up else 0) + 13.5, letter, 'p15-ft', 'middle')


def bdim(x, y, val):
    """Basic dimension: the number in a rectangle."""
    w = 7.2 * len(val) + 8
    return rect(x - w / 2, y - 13, w, 17, 'p15-basic') + text(x, y, val, 'p15-ft', 'middle')


# ---------------------------------------------------------------- figures
def basic_fig():
    o = [svg_open(440, 254, 'bsc', T('מידות בסיסיות וסמלי ייחוס על לוח עם שני חורים', 'Basic dimensions and datum symbols on a plate with two holes'))]
    o.append(rect(70, 40, 290, 150, 'm-work'))
    for hx in (150, 270):
        o.append(circ(hx, 110, 14, 'm-hole2') + line(hx - 20, 110, hx + 20, 110, 'p15-cl') + line(hx, 90, hx, 130, 'p15-cl'))
    o.append(line(70, 40, 70, 16, 'p15-ext') + line(150, 90, 150, 16, 'p15-ext') + line(270, 90, 270, 16, 'p15-ext'))
    o.append(dim(70, 22, 150, 22) + dim(150, 22, 270, 22))
    o.append(bdim(110, 18, '40') + bdim(210, 18, '60'))
    o.append(line(290, 110, 404, 110, 'p15-ext') + line(360, 190, 404, 190, 'p15-ext') + dim(398, 110, 398, 190) + bdim(398, 156, '35'))
    o.append(dsym(110, 190, 'B', up=False, L=6))
    o.append(poly([(70, 104), (70, 116), (61, 110)], 'p15-tri', True) + line(61, 110, 44, 110, 'p15-symln') + rect(26, 101, 18, 18, 'p15-cell') + text(35, 114.5, 'C', 'p15-ft', 'middle'))
    o.append(text(214, 70, T('הלוח עצמו: ⁦Datum A⁩', 'the plate face: Datum A'), 'dg-ax', 'middle'))
    o.append(text(166, 214, '2X Ø10 ±0.1', 'p15-ft'))
    s, w = fcf(166, 222, [('sym', 'pos'), 'Ø0.2', 'A', 'B', 'C'])
    o.append(s + line(166 + w, 232, 300, 232, 'p15-lead') + line(300, 232, 279, 121, 'p15-lead'))
    o.append('</svg>')
    return ''.join(o)


def datum_fig():
    o = [svg_open(440, 236, 'dfs', T('סמל מאפיין ייחוס ומדמה ⁦Datum⁩', 'Datum feature symbol and datum feature simulator'))]
    # left: where the symbol sits
    o.append(rect(24, 70, 120, 66, 'm-work') + rect(144, 86, 52, 34, 'm-work'))
    o.append(dsym(60, 70, 'A', up=True, L=14))
    o.append(line(170, 86, 170, 46, 'p15-ext') + line(170, 120, 170, 160, 'p15-ext'))
    o.append(dim(182, 52, 170, 52, 5) + dim(182, 154, 170, 154, 5) + line(182, 52, 182, 154, 'p15-dim'))
    o.append(text(186, 108, 'Ø12'))
    o.append(poly([(176, 154), (188, 154), (182, 163)], 'p15-tri', True) + line(182, 163, 182, 176, 'p15-symln') + rect(173, 176, 18, 18, 'p15-cell') + text(182, 189.5, 'B', 'p15-ft', 'middle'))
    o.append(text(60, 160, T('על המשטח: המשטח', 'on a surface: plane'), 'dg-ax', 'middle'))
    o.append(text(110, 214, T('בהמשך קו המידה: הציר', 'in line with the dimension: the axis'), 'dg-ax', 'middle'))
    o.append(text(110, 232, T('איפה הסמל עומד', 'Where the symbol sits'), 'dg-name', 'middle'))
    # right: simulator
    bot = [(250, 150), (270, 151), (290, 149.5), (312, 152), (336, 150), (360, 153), (384, 150), (410, 151)]
    o.append(poly([(250, 92)] + bot + [(410, 92)], 'm-work', True))
    o.append(rect(240, 152, 180, 16, 'm-tool3') + line(236, 152, 424, 152, 'p15-dplane'))
    o.append(rect(318, 92, 26, 60, 'm-hole2') + rect(323, 70, 16, 98, 'm-tool'))
    o.append(text(330, 186, T('מדמה ⁦A⁩: משטח שיש', 'simulator A: surface plate'), 'dg-lab', 'middle'))
    o.append(lead(339, 76, 376, 56) + text(430, 50, T('מדמה ⁦B⁩: פין', 'simulator B: pin'), 'dg-lab', 'end'))
    o.append(text(330, 214, T('החלק נוגע בנקודות הגבוהות', 'the part rests on its high points'), 'dg-ax', 'middle'))
    o.append(text(330, 232, T('מדמה ⁦Datum⁩', 'Datum feature simulator'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def mmb_fig():
    o = [svg_open(440, 236, 'mmb', T('גבול חומר מרבי והזזת ⁦Datum⁩', 'Maximum material boundary and datum shift'))]
    cx, cy = 110.0, 110.0
    o.append(rect(30, 30, 160, 160, 'm-work', 6))
    o.append(circ(cx, cy, 44, 'm-hole2'))
    o.append(circ(cx - 9, cy, 35, 'p15-pinghost') + circ(cx + 9, cy, 35, 'p15-pinghost'))
    o.append(circ(cx, cy, 35, 'p15-pin'))
    o.append(dim(cx - 9, cy + 52, cx + 9, cy + 52, 4) + text(cx, cy + 68, T('הזזה', 'shift'), 'dg-ax', 'middle'))
    o.append(lead(cx + 30, cy - 30, 210, 48) + text(214, 46, T('קדח ⁦B⁩ בפועל, ⁦Ø20.2⁩', 'actual hole B, Ø20.2')))
    o.append(lead(cx + 10, cy - 10, 210, 72) + text(214, 76, T('פין המדמה ב-⁦MMB⁩, ⁦Ø19.6⁩', 'simulator pin at MMB, Ø19.6')))
    o.append(text(110, 222, T('ההפרש מאפשר לחלק לזוז על הפין', 'the gap lets the part move on the pin'), 'dg-ax', 'middle'))
    # shift vs size graph
    gx0, gx1, gy0, gy1 = 250.0, 420.0, 196.0, 104.0
    X = lambda d: gx0 + (d - 19.6) / 0.6 * (gx1 - gx0)
    Y = lambda s: gy0 - s / 0.6 * (gy0 - gy1)
    o.append(line(gx0, gy0, gx1 + 6, gy0, 'p15-axl') + line(gx0, gy0, gx0, gy1 - 8, 'p15-axl'))
    for d in (19.6, 19.8, 20.0, 20.2):
        o.append(text(X(d), gy0 + 14, '%.1f' % d, 'dg-ax', 'middle'))
    for s in (0.2, 0.4, 0.6):
        o.append(line(gx0, Y(s), gx1, Y(s), 'dg-grid') + text(gx0 - 4, Y(s) + 4, '%.1f' % s, 'dg-ax', 'end'))
    o.append(line(X(19.6), Y(0), X(20.2), Y(0.6), 'p15-curve'))
    o.append(circ(X(19.8), Y(0.2), 3, 'p15-dot') + text(X(19.8) + 6, Y(0.2) + 14, 'MMC'))
    o.append(text((gx0 + gx1) / 2, gy0 + 30, T('קוטר הקדח בפועל', 'actual hole size'), 'dg-ax', 'middle'))
    o.append(text(gx0 - 2, gy1 - 14, T('הזזה מרבית (קוטר)', 'max shift (diameter)'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def composite_fig():
    o = [svg_open(440, 236, 'cmp', T('מסגרת בקרה מורכבת לדוגמת ארבעה חורים', 'Composite feature control frame for a four-hole pattern'))]
    x0, y0 = 12, 16
    o.append(rect(x0, y0, 24, 40, 'p15-cell') + sym('pos', x0 + 12, y0 + 20))
    s1, w1 = fcf(x0 + 24, y0, ['Ø0.8', 'A', 'B', 'C'])
    s2, w2 = fcf(x0 + 24, y0 + 20, ['Ø0.2', 'A'])
    o.append(s1 + s2)
    o.append(text(x0, y0 + 60, T('שורה עליונה: מיקום הדוגמה', 'upper: locates the pattern'), 'p15-tup'))
    o.append(text(x0, y0 + 76, T('שורה תחתונה: בין החורים', 'lower: hole to hole'), 'p15-tlo'))
    o.append(rect(170, 60, 250, 150, 'm-work'))
    holes = [(240, 105), (350, 105), (240, 170), (350, 170)]
    dx, dy = 8, -5
    for hx, hy in holes:
        o.append(circ(hx, hy, 18, 'p15-zbig') + line(hx - 4, hy, hx + 4, hy, 'p15-cl') + line(hx, hy - 4, hx, hy + 4, 'p15-cl'))
        o.append(circ(hx + dx, hy + dy, 5, 'p15-zsmall'))
        o.append(circ(hx + dx + 1.5, hy + dy - 1, 1.8, 'p15-dot'))
    o.append(poly([(h[0] + dx, h[1] + dy) for h in (holes[0], holes[1], holes[3], holes[2])], 'p15-frame', True))
    o.append(text(295, 50, T('אזורים גדולים קבועים ל-⁦A B C⁩', 'large zones fixed to A B C'), 'p15-tup', 'middle'))
    o.append(text(295, 228, T('הדוגמה הקטנה זזה כגוף אחד בתוך הגדולים', 'the small pattern moves as one inside the large'), 'p15-tlo', 'middle'))
    o.append(text(20, 128, T('מוגדל להמחשה', 'enlarged for clarity'), 'dg-note'))
    o.append('</svg>')
    return ''.join(o)


def simul_fig():
    o = [svg_open(440, 220, 'sim', T('דרישה בו-זמנית: שתי קבוצות חורים כדוגמה אחת', 'Simultaneous requirement: two hole groups as one pattern'))]
    o.append(rect(40, 70, 360, 120, 'm-work'))
    for hx in (90, 140):
        o.append(circ(hx, 130, 12, 'm-hole2'))
    for hx in (300, 350):
        o.append(circ(hx, 130, 8, 'm-hole2'))
    o.append(rect(70, 100, 300, 60, 'p15-group', 10))
    s1, w1 = fcf(40, 22, [('sym', 'pos'), 'Ø0.3', 'A', 'B', 'C'])
    s2, w2 = fcf(250, 22, [('sym', 'pos'), 'Ø0.1', 'A', 'B', 'C'])
    o.append(text(40, 16, '2X Ø12', 'p15-ft') + s1 + line(40 + w1 / 2, 42, 104, 120, 'p15-lead'))
    o.append(text(250, 16, '2X Ø8', 'p15-ft') + s2 + line(250 + w2 / 2, 42, 302, 123, 'p15-lead'))
    o.append(text(220, 176, T('אותם ⁦Datums⁩, באותו סדר ובאותו מצב חומר: בדיקה אחת', 'same datums, same order and material condition: one check'), 'dg-ax', 'middle'))
    o.append(text(220, 210, T('כדי להפריד: ⁦SEP REQT⁩ ליד כל מסגרת', 'to separate: SEP REQT beside each frame'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def scope_minis():
    # all around
    shape = [(40, 30), (110, 30), (110, 60), (90, 80), (40, 80)]
    aa = (poly(shape, 'm-work', True) + fcf(4, 2, [('sym', 'prof'), '0.1'])[0] + line(60, 12, 76, 12, 'p15-lead') + circ(76, 12, 3.5, 'p15-ring') + line(79.5, 12, 92, 29, 'p15-lead') +
          head(92, 30, math.atan2(18, 12.5), 'p15-dimh', 6) + text(70, 96, T('כל ההיקף בתצוגה', 'whole outline in view'), 'dg-ax', 'middle'))
    # between
    bw = (path('M10,70 L10,44 Q40,22 70,40 Q100,58 130,34 L130,70 Z', 'm-work') + circ(22, 37, 2.6, 'p15-dot') + circ(118, 41, 2.6, 'p15-dot') +
          text(22, 30, 'X', 'p15-ft', 'middle') + text(118, 33, 'Y', 'p15-ft', 'middle') +
          text(52, 92, 'X', 'p15-ft', 'middle') + line(60, 88, 80, 88, 'p15-dim') + head(80, 88, 0, 'p15-dimh', 5) + head(60, 88, math.pi, 'p15-dimh', 5) + text(88, 92, 'Y', 'p15-ft', 'middle'))
    # continuous feature
    cf = (rect(10, 40, 26, 30, 'm-work') + rect(36, 46, 10, 18, 'm-work') + rect(46, 40, 30, 30, 'm-work') + rect(76, 46, 10, 18, 'm-work') + rect(86, 40, 40, 30, 'm-work') +
          line(10, 40, 126, 40, 'p15-dplane') + line(10, 70, 126, 70, 'p15-dplane') +
          text(52, 23, 'Ø20 ±0.05', 'p15-ft', 'middle') + poly([(100, 12), (122, 12), (128, 19), (122, 26), (100, 26), (94, 19)], 'p15-cell', True) + text(111, 23, 'CF', 'p15-ft', 'middle') +
          text(68, 92, T('שלושה מקטעים, גליל אחד', 'one cylinder'), 'dg-ax', 'middle'))
    # common zone (ISO)
    cz = (rect(10, 50, 48, 30, 'm-work') + rect(82, 50, 48, 30, 'm-work') + rect(4, 44, 132, 8, 'p15-zone') +
          text(70, 24, 'CZ', 'p15-ft', 'middle') + text(70, 96, T('אזור אחד לשני המשטחים', 'one zone for both faces'), 'dg-ax', 'middle'))
    s, w = fcf(30, 4, [('sym', 'flat'), '0.05'])
    cz += s
    # united feature (ISO)
    uf = ''
    for a0 in (10, 130, 250):
        a1 = a0 + 90
        x0, y0 = 70 + 30 * math.cos(math.radians(a0)), 48 + 30 * math.sin(math.radians(a0))
        x1, y1 = 70 + 30 * math.cos(math.radians(a1)), 48 + 30 * math.sin(math.radians(a1))
        uf += path('M70,48 L%s,%s A30,30 0 0 1 %s,%s Z' % (f(x0), f(y0), f(x1), f(y1)), 'm-work')
    uf += circ(70, 48, 34, 'p15-dplane2') + text(70, 52, 'UF', 'p15-ft', 'middle') + text(70, 98, T('שלוש קשתות כגליל אחד', 'three arcs, one cylinder'), 'dg-ax', 'middle')
    return grid([(mini(140, 100, aa), T('מסביב', 'All around'),
                  T('עיגול קטן בשבירת קו המפנה: הדרישה חלה על כל ההיקף שבתצוגה, לרוב עם סבולת פרופיל. עיגול כפול פירושו כל המשטחים של החלק.', 'A small circle at the bend of the leader: the requirement applies all around the outline in that view, usually with profile. A double circle means every surface of the part.')),
                 (mini(140, 100, bw), T('סמל "בין"', 'Between symbol'),
                  T('חץ דו-צדדי בין שתי אותיות: הדרישה חלה רק על קטע המשטח בין הנקודות ⁦X⁩ ו-⁦Y⁩ שמסומנות על החלק.', 'A double arrow between two letters: the requirement covers only the stretch of surface between points X and Y marked on the part.')),
                 (mini(140, 100, cf), T('מאפיין רציף ⁦CF⁩ (⁦ASME⁩)', 'Continuous feature CF (ASME)'),
                  T('קבוצה של מאפיינים מופרדים, כמו גליל עם חריצי ⁦O-ring⁩, שנבדקים כמאפיין אחד. כלל ⁦1⁩ והסבולות הגאומטריות חלים על כולם יחד.', 'A group of interrupted features, such as a cylinder with O-ring grooves, checked as one feature. Rule 1 and the geometric tolerances apply to all of them together.')),
                 (mini(140, 100, cz), T('אזור משותף ⁦CZ⁩ (⁦ISO⁩)', 'Common zone CZ (ISO)'),
                  T('בשרטוטי ⁦ISO⁩: כמה משטחים נפרדים חולקים אזור סבולת אחד, ולכן הם צריכים להיות גם באותו מישור, לא רק כל אחד שטוח לחוד.', 'On ISO drawings: several separate faces share one tolerance zone, so they must also be coplanar, not just each flat on its own.')),
                 (mini(140, 100, uf), T('מאפיין מאוחד ⁦UF⁩ (⁦ISO⁩)', 'United feature UF (ISO)'),
                  T('בשרטוטי ⁦ISO⁩: כמה מקטעים נחשבים למשטח אחד עם אזור אחד, למשל שלוש קשתות של גליל שנקטע בחריצים. המקביל הקרוב ב-⁦ASME⁩ הוא ⁦CF⁩.', 'On ISO drawings: several pieces count as one surface with one zone, for example three arcs of a slotted cylinder. The nearest ASME equivalent is CF.'))])


def state_minis():
    fs = (path('M20,50 C20,26 60,18 70,22 C82,26 120,30 120,50 C120,72 80,80 70,78 C58,76 20,74 20,50 Z', 'p15-ring2') +
          circ(70, 50, 22, 'p15-pinghost') + text(70, 96, T('חופשי: מעוות', 'free: distorted'), 'dg-ax', 'middle'))
    rs = (rect(10, 20, 22, 60, 'm-tool3') + rect(108, 20, 22, 60, 'm-tool3') + circ(70, 50, 34, 'p15-ring2') + circ(70, 50, 22, 'p15-pinghost') +
          text(70, 96, T('מרוסן במתקן: עגול', 'clamped: round'), 'dg-ax', 'middle'))
    pk = [(8, 62), (18, 54), (26, 60), (38, 50), (50, 58), (62, 52), (74, 61), (86, 50), (98, 57), (110, 51), (122, 59), (132, 54)]
    tp = (poly(pk + [(132, 86), (8, 86)], 'm-work', True) + line(4, 50, 136, 50, 'p15-tangent') + line(4, 44, 136, 44, 'p15-dplane') + line(4, 56, 136, 56, 'p15-dplane') +
          text(70, 36, T('מישור משיק', 'tangent plane'), 'dg-ax', 'middle'))
    return grid([(mini(140, 100, fs), T('מצב חופשי ⁦Ⓕ⁩', 'Free state Ⓕ'),
                  T('חלק גמיש, כמו טבעת דקה או פח, נמדד בלי הידוק. הסבולת עם ⁦Ⓕ⁩ חלה כך, וצריכה להיות גדולה מספיק לעיוות הטבעי שלו.', 'A flexible part, such as a thin ring or sheet, is measured unclamped. A tolerance marked Ⓕ applies that way and must be large enough for its natural distortion.')),
                 (mini(140, 100, rs), T('מצב מרוסן', 'Restrained state'),
                  T('כשיש בשרטוט הערת ריסון, החלק נמדד מהודק למתקן שמדמה את ההרכבה, וכל המידות נבדקות כך. רק מסגרות עם ⁦Ⓕ⁩ נבדקות חופשי.', 'When the drawing has a restraint note, the part is measured clamped in a fixture that mimics assembly, and every dimension is checked that way. Only frames with Ⓕ are checked free.')),
                 (mini(140, 100, tp), T('מישור משיק ⁦Ⓣ⁩', 'Tangent plane Ⓣ'),
                  T('הסבולת חלה על מישור שנשען על הנקודות הגבוהות של המשטח, ולא על כל נקודה בו. מתאים למשטח שנשען על חלק אחר. את צורת המשטח עצמו צריך להגביל בנפרד.', 'The tolerance applies to a plane resting on the high points, not to every point. Suits a face that seats on another part. The surface form itself must be limited separately.'))])


def gd_extra_figs():
    h = [CSS15]
    h.append(card(T('מידה בסיסית וסמל מאפיין ייחוס', 'Basic dimension and datum feature symbol'), basic_fig() +
        p('<b>מידה בסיסית</b> היא מספר במסגרת מלבנית: ערך מדויק תאורטית, בלי סבולת משלו. הסבולת באה ממסגרת הבקרה, כאן מיקום ⁦Ø0.2⁩. בשרשרת של מידות בסיסיות אין הצטברות סבולות, כי כל מידה מתארת את המיקום המושלם. <b>סמל מאפיין ייחוס</b> הוא אות במסגרת עם משולש שנוגע במאפיין, וכך הוא הופך ל-⁦Datum⁩.',
          'A <b>basic dimension</b> is a number in a rectangle: a theoretically exact value with no tolerance of its own. The tolerance comes from the feature control frame, here position Ø0.2. A chain of basic dimensions does not stack tolerances, because each one describes the perfect location. A <b>datum feature symbol</b> is a boxed letter with a triangle touching the feature, which makes it a datum.') +
        src('מידה בסיסית במסגרת, ובלי הצטברות בשרשרת, לפי ' + W('Basic_dimension') + ' ו-' + a('https://download.gdandtbasics.com/hubfs/Charts/GD%26T_Reference_Chart.pdf', 'GD&T Basics, Reference Chart') + '; סמל הייחוס (אות במסגרת, משולש מלא או ריק, בלי ⁦I, O, Q⁩) לפי ' + a('https://support.ptc.com/help/creo_elements_direct/r20.5.0.0/advanced_documentation/GDT_advisor/glossary.html', 'PTC, GD&T glossary') + '.',
            'basic dimension in a rectangle, and no stacking in a chain, per ' + W('Basic_dimension') + ' and ' + a('https://download.gdandtbasics.com/hubfs/Charts/GD%26T_Reference_Chart.pdf', 'GD&T Basics, Reference Chart') + '; the datum feature symbol (boxed letter, filled or open triangle, no I, O, Q) per ' + a('https://support.ptc.com/help/creo_elements_direct/r20.5.0.0/advanced_documentation/GDT_advisor/glossary.html', 'PTC, GD&T glossary') + '.')))
    h.append(card(T('איפה עומד סמל הייחוס, ומה זה מדמה ⁦Datum⁩', 'Where the datum symbol sits, and what a datum feature simulator is'), datum_fig() +
        p('סמל שנוגע במשטח הופך את המשטח ל-⁦Datum⁩. סמל שמיושר עם קו המידה של מאפיין גודל, כמו קוטר, הופך את הציר שלו ל-⁦Datum⁩. <b>מדמה ⁦Datum⁩</b> הוא הגוף הפיזי המדויק שנוגע במאפיין בזמן מדידה או עיבוד: משטח שיש, פין, מנדרל או לסת של מתקן. ה-⁦Datum⁩ עצמו הוא המישור או הציר התאורטי של המדמה.',
          'A symbol touching a surface makes the surface a datum. A symbol aligned with the dimension line of a feature of size, such as a diameter, makes its axis the datum. A <b>datum feature simulator</b> is the precise physical body that contacts the feature in inspection or machining: a surface plate, pin, mandrel or fixture jaw. The datum itself is the theoretical plane or axis of the simulator.') +
        src('מדמה כגוף מדויק שנוגע במאפיין (משטח שיש, משטח מד, מנדרל) לפי ' + a('https://support.ptc.com/help/creo_elements_direct/r20.6.0.0/advanced_documentation/GDT_advisor/glossary.html', 'PTC, GD&T glossary') + '; ציר ומישור ה-⁦Datum⁩ כציר ומישור של המדמה לפי ' + a('https://support.ptc.com/help/creo/creo_pma/r13/usascii/model-based_definition/glossary_for_gdt.html', 'PTC, glossary for GD&T') + '.',
            'simulator as a precise body contacting the feature (surface plate, gauge surface, mandrel) per ' + a('https://support.ptc.com/help/creo_elements_direct/r20.6.0.0/advanced_documentation/GDT_advisor/glossary.html', 'PTC, GD&T glossary') + '; datum axis and plane as those of the simulator per ' + a('https://support.ptc.com/help/creo/creo_pma/r13/usascii/model-based_definition/glossary_for_gdt.html', 'PTC, glossary for GD&T') + '.')))
    h.append(card(T('גבול חומר מרבי והזזת ⁦Datum⁩', 'Maximum material boundary and datum shift'), mmb_fig() +
        p('כש-⁦Datum⁩ הוא מאפיין גודל ומסומן ⁦Ⓜ⁩ אחרי האות במסגרת, המדמה שלו נבנה ב<b>גבול החומר המרבי (⁦MMB⁩)</b>: לקדח, מצב חומר מרבי פחות הסבולת הגאומטרית שלו. כשהקדח בפועל גדול מזה, החלק יכול לזוז על הפין. זו <b>הזזת ⁦Datum⁩</b>. היא לא בונוס: הסבולת של המאפיין הנבדק לא גדלה, אלא החלק כולו מקבל חופש תנועה ביחס למדמה, וכל הדוגמה זזה יחד.',
          'When a datum is a feature of size marked Ⓜ after its letter in the frame, its simulator is built at the <b>maximum material boundary (MMB)</b>: for a hole, maximum material size minus its geometric tolerance. When the actual hole is larger, the part can move on the pin. That is <b>datum shift</b>. It is not a bonus: the toleranced feature\'s tolerance does not grow; the whole part gets freedom relative to the simulator, and the whole pattern moves together.') +
        src('⁦MMB⁩ = ⁦19.8 − 0.2 = 19.6⁩ וטבלת ההזזה לפי קוטר לפי ' + a('https://www.eng-tips.com/threads/datum-shift.239688', 'Eng-Tips, Datum shift') + '; הזזה אינה בונוס לפי ' + a('https://www.eng-tips.com/viewthread.cfm?qid=477432', 'Eng-Tips') + ' ו-' + a('https://qualityforum.zeiss.com/topic/7242-true-position-with-mmc-in-datum-modifers/', 'ZEISS Quality Forum') + '.',
            'MMB = 19.8 − 0.2 = 19.6 and the shift-by-size table per ' + a('https://www.eng-tips.com/threads/datum-shift.239688', 'Eng-Tips, Datum shift') + '; shift is not a bonus per ' + a('https://www.eng-tips.com/viewthread.cfm?qid=477432', 'Eng-Tips') + ' and ' + a('https://qualityforum.zeiss.com/topic/7242-true-position-with-mmc-in-datum-modifers/', 'ZEISS Quality Forum') + '.')))
    h.append(card(T('מסגרת בקרה מורכבת', 'Composite feature control frame'), composite_fig() +
        p('מסגרת עם סמל מיקום אחד ושתי שורות. <b>השורה העליונה</b> קובעת אזורים גדולים, קבועים ל-⁦A B C⁩, ומגדירה איפה הדוגמה כולה יכולה להיות על החלק. <b>השורה התחתונה</b> קובעת אזורים קטנים במרחקים המדויקים בין החורים. הם יכולים לזוז ולהסתובב כגוף אחד, אבל רק בכיוונים שה-⁦Datums⁩ בשורה התחתונה לא נועלים. כך המרחקים בין החורים מדויקים, והמיקום של הדוגמה על החלק פחות.',
          'A frame with one position symbol and two rows. The <b>upper row</b> sets large zones fixed to A B C, defining where the whole pattern may be on the part. The <b>lower row</b> sets small zones at the exact hole-to-hole spacing. They may move and rotate as one body, but only in directions the lower-row datums leave free. So the spacing between holes is tight and the pattern location on the part is looser.') +
        src('⁦PLTZF⁩ ו-⁦FRTZF⁩, וההבדל ממסגרת עם שתי שורות נפרדות, לפי ' + a('https://faro.com/en/Resource-Library/Article/understanding-composite-positional-tolerances-in-gd-t', 'FARO') + ' ו-' + a('https://qualitymag.com/articles/96803-understanding-composite-positional-tolerances-in-gd-and-t', 'Quality Magazine') + '. הערכים בשרטוט להמחשה.',
            'PLTZF and FRTZF, and the difference from two single-segment frames, per ' + a('https://faro.com/en/Resource-Library/Article/understanding-composite-positional-tolerances-in-gd-t', 'FARO') + ' and ' + a('https://qualitymag.com/articles/96803-understanding-composite-positional-tolerances-in-gd-and-t', 'Quality Magazine') + '. Values in the drawing are illustrative.')))
    h.append(card(T('דרישה בו-זמנית', 'Simultaneous requirement'), simul_fig() +
        p('כשכמה סבולות מיקום או פרופיל מתייחסות לאותם ⁦Datums⁩, באותו סדר ובאותו מצב חומר, הן נחשבות לדוגמה אחת ונבדקות יחד, באותה העמדה. זה חשוב בעיקר כשיש הזזת ⁦Datum⁩: החלק יכול לזוז פעם אחת בלבד, לטובת כל המאפיינים יחד. אם אין צורך בקשר הזה, כותבים ⁦SEP REQT⁩ ליד כל מסגרת.',
          'When several position or profile tolerances reference the same datums, in the same order and material condition, they count as one pattern and are checked together in one setup. This matters most with datum shift: the part may move only once, for all the features together. If that link is not needed, write SEP REQT beside each frame.') +
        src('הגדרת הדרישה הבו-זמנית ו-⁦SEP REQT⁩ לפי ' + a('https://support.ptc.com/help/creo/creo_pma/r6.0/usascii/model-based_definition/ASME2009/NO_SEP_REQT.html', 'PTC') + ' וציטוט ⁦ASME Y14.5-2018⁩ סעיף ⁦7.19⁩ ב-' + a('https://qualityforum.zeiss.com/topic/7446-composite-profile-tolerancing-in-calypso/', 'ZEISS Quality Forum') + '; חשיבות כשיש הזזה לפי ' + a('https://support.ptc.com/help/creo/creo_pma/r9.0/usascii/model-based_definition/simultaneous_reqt.html', 'PTC') + '.',
            'simultaneous requirement and SEP REQT per ' + a('https://support.ptc.com/help/creo/creo_pma/r6.0/usascii/model-based_definition/ASME2009/NO_SEP_REQT.html', 'PTC') + ' and ASME Y14.5-2018 para. 7.19 as quoted on the ' + a('https://qualityforum.zeiss.com/topic/7446-composite-profile-tolerancing-in-calypso/', 'ZEISS Quality Forum') + '; why it matters with shift per ' + a('https://support.ptc.com/help/creo/creo_pma/r9.0/usascii/model-based_definition/simultaneous_reqt.html', 'PTC') + '.')))
    h.append(card(T('סימונים שקובעים על מה הדרישה חלה', 'Symbols that set what a requirement covers'), scope_minis() +
        p('האתר עובד לפי ⁦ASME Y14.5-2018⁩. ⁦CZ⁩ ו-⁦UF⁩ שייכים ל-⁦ISO⁩ ומופיעים כאן כדי שאפשר יהיה לקרוא שרטוטי ⁦ISO⁩.',
          'The site follows ASME Y14.5-2018. CZ and UF belong to ISO and appear here so ISO drawings can be read.') +
        src('מסביב, כל המשטחים ו"בין" לפי ' + a('https://support.ptc.com/help/creo_elements_direct/r20.9.0.0/advanced_documentation/GDT_advisor/glossary.html', 'PTC, GD&T glossary') + ' ו-' + a('https://accu-components.com/au/p/549-gdt-symbols', 'Accu') + '; ⁦CF⁩ לפי ' + a('https://asset-downloads.zeiss.com/catalogs/download/iqs2/1962eff7-af18-4029-ab0b-89508663c6cb/Poster_ASME_EN.pdf', 'ZEISS, ASME poster') + ' ו-' + a('https://www.gdandtbasics.com/?p=8627', 'GD&T Basics') + '; ⁦CZ⁩ לפי ' + a('https://support.ptc.com/help/creo/creo_pma/r8.0/usascii/model-based_definition/iso/optional_modifiers.html', 'PTC, ISO modifiers') + '; ⁦UF⁩ והקשר ל-⁦CF⁩ לפי ' + a('https://www.eng-tips.com/viewthread.cfm?qid=451755', 'Eng-Tips') + ' ו-' + a('https://techniques-ingenieur.fr/en/resources/article/ti083/basics-of-iso-dimensioning-with-a-functional-approach-ag2464/v1/compound-specified-entities-5', 'Techniques de l\'Ingénieur') + '.',
            'all around, all over and between per ' + a('https://support.ptc.com/help/creo_elements_direct/r20.9.0.0/advanced_documentation/GDT_advisor/glossary.html', 'PTC, GD&T glossary') + ' and ' + a('https://accu-components.com/au/p/549-gdt-symbols', 'Accu') + '; CF per ' + a('https://asset-downloads.zeiss.com/catalogs/download/iqs2/1962eff7-af18-4029-ab0b-89508663c6cb/Poster_ASME_EN.pdf', 'ZEISS, ASME poster') + ' and ' + a('https://www.gdandtbasics.com/?p=8627', 'GD&T Basics') + '; CZ per ' + a('https://support.ptc.com/help/creo/creo_pma/r8.0/usascii/model-based_definition/iso/optional_modifiers.html', 'PTC, ISO modifiers') + '; UF and its relation to CF per ' + a('https://www.eng-tips.com/viewthread.cfm?qid=451755', 'Eng-Tips') + ' and ' + a('https://techniques-ingenieur.fr/en/resources/article/ti083/basics-of-iso-dimensioning-with-a-functional-approach-ag2464/v1/compound-specified-entities-5', 'Techniques de l\'Ingénieur') + '.')))
    h.append(card(T('מצב חופשי, מצב מרוסן ומישור משיק', 'Free state, restrained state and tangent plane'), state_minis() +
        src('⁦Ⓕ⁩ לחלקים לא קשיחים והערת ריסון לפי ' + a('https://support.ptc.com/help/creo/creo_pma/r12/usascii/model-based_definition/optional_modifiers.html', 'PTC, ASME modifiers') + ' ו-' + a('https://support.ptc.com/help/creo/creo_pma/r13/usascii/model-based_definition/optional_modifiers.html', 'PTC') + '; ⁦Ⓣ⁩ ומגבלת הצורה הנפרדת לפי ' + a('https://support.ptc.com/help/creo/creo_plus/usascii/model-based_definition/optional_modifiers.html', 'PTC') + ' ו-' + a('https://download.gdandtbasics.com/hubfs/Charts/GD%26T_Reference_Chart.pdf', 'GD&T Basics') + '.',
            'Ⓕ for non-rigid parts and the restraint note per ' + a('https://support.ptc.com/help/creo/creo_pma/r12/usascii/model-based_definition/optional_modifiers.html', 'PTC, ASME modifiers') + ' and ' + a('https://support.ptc.com/help/creo/creo_pma/r13/usascii/model-based_definition/optional_modifiers.html', 'PTC') + '; Ⓣ and the separate form limit per ' + a('https://support.ptc.com/help/creo/creo_plus/usascii/model-based_definition/optional_modifiers.html', 'PTC') + ' and ' + a('https://download.gdandtbasics.com/hubfs/Charts/GD%26T_Reference_Chart.pdf', 'GD&T Basics') + '.')))
    return ''.join(h)


def gd_extra_ex():
    return ex_card('dshift-ex', T('דוגמה פתורה: הזזת ⁦Datum⁩', 'Worked example: datum shift'),
        p('⁦Datum B⁩ הוא קדח או פין שמסומן ⁦Ⓜ⁩ במסגרת. מכניסים את מצב החומר המרבי שלו, את הסבולת הגאומטרית שחלה עליו ואת המידה שנמדדה, ומקבלים את ⁦MMB⁩ ואת ההזזה שמותרת לדוגמה. הערכים כברירת מחדל לקוחים מהדוגמה במקור.',
          'Datum B is a hole or pin marked Ⓜ in the frame. Enter its maximum material size, the geometric tolerance on it and the measured size to get the MMB and the shift allowed to the pattern. The default values come from the source example.'),
        [selbox('סוג ה-⁦Datum⁩', 'Datum type', 'k', [('h', T('קדח', 'Hole')), ('s', T('פין', 'Pin'))], 'h'),
         inp('מצב חומר מרבי (מ"מ)', 'Maximum material size (mm)', 'mmc', 19.8, 0.01, 0),
         inp('סבולת גאומטרית על ה-⁦Datum⁩ (מ"מ)', 'Geometric tolerance on the datum (mm)', 't', 0.2, 0.01, 0),
         inp('מידה שנמדדה (מ"מ)', 'Measured size (mm)', 'act', 20.1, 0.01, 0)],
        src('⁦MMB⁩ של קדח = מצב חומר מרבי פחות הסבולת, וההזזה = המידה בפועל פחות ⁦MMB⁩, לפי ' + a('https://www.eng-tips.com/threads/datum-shift.239688', 'Eng-Tips, Datum shift') + '; לפין הסימנים הפוכים. הזזה אינה בונוס לפי ' + a('https://www.eng-tips.com/viewthread.cfm?qid=477432', 'Eng-Tips') + '. החישוב לא כולל שגיאות צורה ומיקום של ה-⁦Datum⁩ ביחס ל-⁦Datums⁩ אחרים, שמשנות את ההזזה בפועל.',
            'hole MMB = maximum material size minus the tolerance, and shift = actual size minus MMB, per ' + a('https://www.eng-tips.com/threads/datum-shift.239688', 'Eng-Tips, Datum shift') + '; for a pin the signs reverse. Shift is not a bonus per ' + a('https://www.eng-tips.com/viewthread.cfm?qid=477432', 'Eng-Tips') + '. Form and location errors of the datum relative to other datums, which change the real shift, are not included.'))


CSS15 = '''<style>
.p15-cell{fill:var(--card);stroke:var(--text);stroke-width:1.1}.dg .p15-ft,.dg-mini .p15-ft{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11.5px;font-weight:700;fill:var(--text)}
.p15-sym{fill:none;stroke:var(--text);stroke-width:1.4}.p15-symln{stroke:var(--text);stroke-width:1.4}.p15-tri{fill:var(--text)}
.p15-basic{fill:var(--card);stroke:var(--orange);stroke-width:1.3}.p15-cl{stroke:var(--muted);stroke-width:.8;stroke-dasharray:6 2 1 2}
.p15-ext{stroke:var(--muted);stroke-width:.8}.p15-dim{stroke:var(--text);stroke-width:1}.p15-dimh{fill:var(--text)}.p15-lead{stroke:var(--muted);stroke-width:.9}
.p15-dplane{stroke:var(--blue);stroke-width:1.2;stroke-dasharray:5 3}.p15-dplane2{fill:none;stroke:var(--blue);stroke-width:1.2;stroke-dasharray:5 3}
.p15-pin{fill:#8b98a9;fill-opacity:.85;stroke:var(--text);stroke-width:1.2}.p15-pinghost{fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:4 3}
.p15-axl{stroke:var(--text);stroke-width:1.2}.p15-curve{stroke:var(--orange);stroke-width:2.4}.p15-dot{fill:var(--text)}
.p15-zbig{fill:var(--orange);fill-opacity:.1;stroke:var(--orange);stroke-width:1.3;stroke-dasharray:4 3}.p15-zsmall{fill:none;stroke:var(--blue);stroke-width:1.4}
.p15-frame{fill:none;stroke:var(--blue);stroke-width:.9;stroke-dasharray:2 3}.dg .p15-tup{fill:var(--orange);font-size:11px;font-weight:700}.dg .p15-tlo{fill:var(--blue);font-size:11px;font-weight:700}
.p15-group{fill:none;stroke:var(--green);stroke-width:1.6;stroke-dasharray:6 4}.p15-ring{fill:var(--card);stroke:var(--text);stroke-width:1.3}
.p15-zone{fill:var(--orange);fill-opacity:.25;stroke:var(--orange);stroke-width:1;stroke-dasharray:3 2}.p15-ring2{fill:none;stroke:var(--text);stroke-width:5}
.p15-tangent{stroke:var(--orange);stroke-width:2}
</style>'''
