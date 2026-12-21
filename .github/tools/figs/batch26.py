"""Batch 26: electromechanical. Timing belt and couplings go into powertrans.html tabs; ball/lead screw, linear guide and encoder
go at the end of the machining CNC tab; LVDT goes into batch 7 inspection tab through INS_EXTRA_FIGS. No calculators."""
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
def arrow(x1, y1, x2, y2, cls='p26-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p26-lead')
def inp(he, en, key, val, step='any', mn=None):
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, (' min="%s"' % mn if mn is not None else ''))
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def WL(url, name): return a(url, T('ויקיפדיה, ⁦%s⁩' % name, 'Wikipedia, %s' % name))




GATES = 'https://www.gates.com/in/en/power-transmission/synchronous-belts/rubber-synchronous-belts.p.9293-000000-000000.html'
GSPEC_TB = 'https://www.globalspec.com/learnmore/motion_controls/power_transmission_mechanical/timing_belts_metric_pitch'
MD_TB = 'https://www.machinedesign.com/archive/keeping-belts-synch'
MCM_TB = 'https://mcmaster.com/products/560-8mm-timing-belts'
AUTO_CPL = 'https://www.automate.org/motion-control/industry-insights/coupling-up/anc'
ACCU = 'https://accu-components.com/au/p/555-rigid-vs-flexible-shaft-couplings-whats-the-difference'
CPL_W = 'https://EN.wikipedia.com/wiki/Coupling'
BS_W = 'https://Www.Wikipedia.org/wiki/Ball_screw'
MH_BS = 'https://online.flippingbook.com/view/954046886/1335/'
MD_PS = 'https://www.machinedesign.com/technologies/nuts-about-power-screws'
CD_BS = 'https://www.controldesign.com/home/article/11371085/motion-control-ball-screws-lead-screws-face-off-control-design'
UNCC = 'https://isl.charlotte.edu/?p=59789'
LINTECH = 'https://www.automate.org/motion-control/news/new-profile-rail-linear-recirculating-bearings-from-lintech/boa'
ARMO = 'https://armoloy.com/profile-rail-recirculating-ball-bearing/'
ENC_W = 'https://www.Wikipedia.com/wiki/Quadrature_decoder'
NI_ENC = 'https://www.ni.com/tutorial/7109/en/'
ADC_ENC = 'https://library.automationdirect.com/encoders-explained-issue-25-2013/'
AUTO_ENC = 'https://www.automate.org/industry-insights/understanding-optical-encoders-part-i-of-ii'
TE_LVDT = 'https://te.com/usa-en/industries/sensor-solutions/insights/lvdt-tutorial.html'
LVDT_W = 'https://en.wikipedia.org/wiki/Linear_variable_differential_transformer'


def wrap(html):
    return B.svg_text_fix('<div class="dg-col" style="margin-top:14px">' + CSS26 + html + '</div>')


# ---------------------------------------------------------------- figures
def belt_fig():
    s = svg_open(440, 230, 'tb', T('רצועת שיניים על גלגל', 'Timing belt on a pulley'))
    p_, y_b = 40, 70
    s += rect(20, 36, 400, 26, 'p26-belt')
    for i in range(10):
        cx = 40 + i * p_
        s += path('M%s,62 C%s,62 %s,84 %s,84 C%s,84 %s,62 %s,62 Z' % (f(cx - 14), f(cx - 10), f(cx - 10), f(cx), f(cx + 10), f(cx + 10), f(cx + 14)), 'p26-tooth')
    for x in range(26, 420, 8):
        s += circ(x, 56, 2, 'p26-cord')
    s += rect(20, 84, 400, 40, 'p26-pulley')
    for i in range(10):
        cx = 40 + i * p_
        s += path('M%s,84 C%s,84 %s,106 %s,106 C%s,106 %s,84 %s,84 Z' % (f(cx - 15), f(cx - 11), f(cx - 11), f(cx), f(cx + 11), f(cx + 11), f(cx + 15)), 'p26-groove')
        s += path('M%s,84 C%s,84 %s,104 %s,104 C%s,104 %s,84 %s,84 Z' % (f(cx - 14), f(cx - 10), f(cx - 10), f(cx), f(cx + 10), f(cx + 10), f(cx + 14)), 'p26-tooth')
    s += line(120, 24, 160, 24, 'p26-dim') + head(160, 24, 0, 'p26-dimh') + head(120, 24, math.pi, 'p26-dimh') + txt(140, 18, T('פסיעה ⁦p⁩', 'pitch p'), 'dg-name')
    s += lead(290, 56, 320, 18) + txt(324, 18, T('חוטי מתיחה', 'tension cords'), 'dg-lab', 'start')
    s += txt(220, 140, T('גלגל השיניים (פרוש לישר)', 'pulley (unrolled flat)'), 'dg-ax')
    # profile minis
    s += path('M40,200 L64,200 L72,176 L96,176 L104,200 L128,200', 'p26-prof')
    s += path('M250,200 L270,200 C276,200 278,176 290,176 L306,176 C318,176 320,200 326,200 L346,200', 'p26-prof')
    s += txt(84, 218, T('טרפזי', 'trapezoidal'), 'dg-lab') + txt(298, 218, T('מעוגל (⁦HTD⁩)', 'curvilinear (HTD)'), 'dg-lab')
    return s + '</svg>'


def misalign_minis():
    def shafts(a, b):
        return mini(130, 60, a + b)
    par = shafts(rect(6, 20, 56, 14, 'p26-shaft'), rect(68, 28, 56, 14, 'p26-shaft2'))
    ang = shafts(rect(6, 24, 56, 14, 'p26-shaft'), '<g transform="rotate(-10 68 31)">' + rect(68, 24, 56, 14, 'p26-shaft2') + '</g>')
    ax = shafts(rect(6, 24, 50, 14, 'p26-shaft'), rect(72, 24, 52, 14, 'p26-shaft2') + line(58, 18, 70, 18, 'p26-dim') + head(70, 18, 0, 'p26-dimh') + head(58, 18, math.pi, 'p26-dimh'))
    return grid([(par, T('סטייה מקבילה', 'Parallel offset'), T('הצירים מקבילים אבל מוזזים.', 'Axes parallel but offset.')),
                 (ang, T('סטייה זוויתית', 'Angular'), T('הצירים נפגשים בזווית.', 'Axes meet at an angle.')),
                 (ax, T('סטייה צירית', 'Axial'), T('המרחק בין קצות הצירים משתנה, בדרך כלל מחום.', 'The gap between the ends changes, usually from heat.'))])


def coupling_minis():
    def hubs(mid):
        return mini(130, 60, rect(6, 22, 30, 16, 'p26-shaft') + rect(94, 22, 30, 16, 'p26-shaft') + mid)
    rig = hubs(rect(30, 14, 70, 32, 'p26-hub'))
    jaw = hubs(rect(30, 14, 30, 32, 'p26-hub') + rect(70, 14, 30, 32, 'p26-hub') + rect(58, 16, 14, 28, 'p26-elast'))
    bel = hubs(rect(30, 14, 18, 32, 'p26-hub') + rect(82, 14, 18, 32, 'p26-hub') + ''.join(rect(48 + i * 5, 16, 3, 28, 'p26-bellow') for i in range(7)))
    dsc = hubs(rect(30, 14, 30, 32, 'p26-hub') + rect(70, 14, 30, 32, 'p26-hub') + rect(62, 10, 6, 40, 'p26-disc'))
    beam = hubs(rect(30, 14, 70, 32, 'p26-hub') + ''.join(line(40 + i * 8, 14, 46 + i * 8, 46, 'p26-slit') for i in range(7)))
    return grid([(rig, T('קשיח', 'Rigid'), T('אין שום פיצוי. לצירים מיושרים היטב.', 'No compensation at all. For well-aligned shafts.')),
                 (jaw, T('לסתות עם כרית', 'Jaw'), T('כרית אלסטומר בין הלסתות. כ-⁦1°⁩ זוויתי.', 'An elastomer spider between the jaws. About 1° angular.')),
                 (bel, T('מפוח', 'Bellows'), T('מתכת, בלי חופש סיבובי וקשיח בפיתול. ⁦1°⁩ עד ⁦2°⁩ זוויתי.', 'Metal, backlash-free and torsionally stiff. 1° to 2° angular.')),
                 (dsc, T('דיסק', 'Disc'), T('דיסק קפיצי בין הרכזות. עד ⁦3°⁩ זוויתי.', 'A spring disc between the hubs. Up to 3° angular.')),
                 (beam, T('קורה (חריץ לולייני)', 'Beam (helical slot)'), T('חתיכה אחת עם חריץ לולייני. מקבלת גם סטייה מקבילה וצירית.', 'One piece with a helical slot. Also takes parallel and axial misalignment.'))])


def screws_fig():
    s = svg_open(440, 250, 'bs', T('בורג כדורים מול בורג הובלה', 'Ball screw against lead screw'))
    # ball screw (left): screw core, nut, balls in grooves, return tube
    s += rect(20, 96, 190, 36, 'p26-screw')
    s += rect(60, 70, 110, 88, 'p26-nut')
    s += rect(60, 96, 110, 36, 'p26-screw')
    for i in range(6):
        x = 70 + i * 18
        s += circ(x, 94, 7, 'p26-ball') + circ(x + 9, 134, 7, 'p26-ball')
    s += path('M66,70 Q66,48 115,48 Q164,48 164,70', 'p26-return')
    s += txt(115, 40, T('צינור החזרה', 'return tube'), 'dg-lab')
    s += txt(115, 186, T('בורג כדורים: גלגול', 'Ball screw: rolling'), 'dg-name')
    # lead screw (right): trapezoidal thread, nut
    s += rect(230, 96, 190, 36, 'p26-screw')
    s += rect(270, 74, 110, 80, 'p26-nut')
    for i in range(8):
        x = 236 + i * 23
        s += poly([(x, 96), (x + 6, 86), (x + 14, 86), (x + 20, 96)], 'p26-thread') + poly([(x + 11, 132), (x + 17, 142), (x + 25, 142), (x + 31, 132)], 'p26-thread')
    s += txt(325, 186, T('בורג הובלה: החלקה', 'Lead screw: sliding'), 'dg-name')
    s += txt(115, 206, T('נצילות כ-⁦90%⁩, לא נועל את עצמו', 'about 90% efficient, not self-locking'), 'dg-lab')
    s += txt(325, 206, T('נצילות נמוכה, יכול לנעול את עצמו', 'lower efficiency, can self-lock'), 'dg-lab')
    s += txt(220, 240, T('חתך סכמטי, לא בקנה מידה.', 'Schematic section, not to scale.'), 'dg-ax')
    return s + '</svg>'


def guide_fig():
    s = svg_open(440, 230, 'lg', T('מסילה ליניארית: חתך וגלגול הכדורים', 'Linear guide: section and ball recirculation'))
    # section (left)
    cx = 110
    s += rect(cx - 80, 30, 160, 44, 'p26-carr') + rect(cx - 80, 74, 34, 50, 'p26-carr') + rect(cx + 46, 74, 34, 50, 'p26-carr')
    s += rect(cx - 40, 70, 80, 90, 'p26-rail')
    s += rect(cx - 90, 160, 180, 16, 'p26-base')
    for sx, sy, ang in ((-34, 82, -45), (34, 82, 225), (-40, 112, 45), (40, 112, 135)):
        x, y = cx + sx, sy
        s += circ(x, y, 7, 'p26-ball')
        a = math.radians(ang)
        s += line(x - 14 * math.cos(a), y - 14 * math.sin(a), x + 14 * math.cos(a), y + 14 * math.sin(a), 'p26-load')
    s += txt(cx, 20, T('חתך: זווית מגע ⁦45°⁩ בארבע שורות', 'Section: four ball rows at 45°'), 'dg-lab')
    s += txt(cx, 192, T('קווים כתומים: כיווני המגע', 'Orange lines: contact directions'), 'dg-ax')
    # side view with recirculation (right)
    x0, x1 = 240, 420
    s += rect(x0, 120, x1 - x0, 30, 'p26-rail')
    s += rect(x0 + 20, 70, 140, 50, 'p26-carr') + rect(x0 + 8, 74, 12, 42, 'p26-cap') + rect(x0 + 160, 74, 12, 42, 'p26-cap')
    s += path('M%d,116 L%d,116 A14,14 0 0,0 %d,90 L%d,90 A14,14 0 0,0 %d,116' % (x0 + 20, x0 + 160, x0 + 160, x0 + 20, x0 + 20), 'p26-loop')
    for i in range(9):
        s += circ(x0 + 30 + i * 15, 116, 4.5, 'p26-ball')
    s += txt((x0 + x1) / 2, 60, T('מכסה קצה: הכדורים חוזרים', 'end cap: balls return'), 'dg-lab')
    s += txt((x0 + x1) / 2, 170, T('מבט מהצד', 'side view'), 'dg-ax')
    return s + '</svg>'


def encoder_fig():
    s = svg_open(440, 240, 'enc', T('מקודד סיבובי אינקרמנטלי', 'Incremental rotary encoder'))
    cx, cy, R = 90, 110, 70
    s += circ(cx, cy, R, 'p26-disk')
    for k in range(24):
        a = 2 * math.pi * k / 24
        a2 = a + math.pi / 24
        r1, r2 = 50, 64
        s += path('M%s,%s L%s,%s A%s,%s 0 0,1 %s,%s L%s,%s A%s,%s 0 0,0 %s,%s Z' % (
            f(cx + r1 * math.cos(a)), f(cy + r1 * math.sin(a)), f(cx + r2 * math.cos(a)), f(cy + r2 * math.sin(a)), r2, r2,
            f(cx + r2 * math.cos(a2)), f(cy + r2 * math.sin(a2)), f(cx + r1 * math.cos(a2)), f(cy + r1 * math.sin(a2)), r1, r1, f(cx + r1 * math.cos(a)), f(cy + r1 * math.sin(a))), 'p26-slot')
    s += path('M%s,%s L%s,%s' % (f(cx), f(cy - 30), f(cx), f(cy - 42)), 'p26-z')
    s += circ(cx, cy, 10, 'p26-hubd')
    s += rect(cx + 52, cy - 18, 14, 10, 'p26-sens') + rect(cx + 52, cy + 4, 14, 10, 'p26-sens')
    s += txt(cx, cy + R + 20, T('דיסק עם חריצים', 'slotted disc'), 'dg-ax')
    # waveforms
    x0, w = 200, 210
    per = 52
    for row, (lab, ph, cls) in enumerate((('A', 0, 'p26-wa'), ('B', per / 4, 'p26-wb'))):
        y = 50 + row * 50
        pts = []
        x = x0
        hi = False
        t = -ph
        while x < x0 + w:
            pts.append((x, y if hi else y + 24))
            nxt = x0 + ((int((x - x0 + ph) // (per / 2)) + 1) * (per / 2)) - ph
            nxt = min(nxt, x0 + w)
            pts.append((nxt, y if hi else y + 24))
            hi = not hi
            x = nxt
        s += poly(pts, cls, False) + txt(x0 - 8, y + 16, lab, 'dg-name', 'end')
    yz = 150
    s += poly([(x0, yz + 24), (x0 + 120, yz + 24), (x0 + 120, yz), (x0 + 132, yz), (x0 + 132, yz + 24), (x0 + w, yz + 24)], 'p26-wz', False) + txt(x0 - 8, yz + 16, 'Z', 'dg-name', 'end')
    s += line(x0 + 26, 44, x0 + 39, 44, 'p26-dim') + head(x0 + 39, 44, 0, 'p26-dimh') + head(x0 + 26, 44, math.pi, 'p26-dimh')
    s += txt(x0 + 33, 38, '90°', 'dg-ax')
    s += txt(x0 + w / 2, 196, T('כש-⁦A⁩ מקדים זה כיוון אחד, וכש-⁦B⁩ מקדים זה ההפוך', 'A leads B: one direction. B leads: the other.'), 'dg-ax')
    s += txt(x0 + w / 2, 214, T('ערוץ ⁦Z⁩: פולס אחד בסיבוב, נקודת האפס', 'Z: one pulse per turn, the zero point'), 'dg-ax')
    return s + '</svg>'


def lvdt_fig():
    s = svg_open(440, 250, 'lvdt', T('חיישן תזוזה ⁦LVDT⁩', 'LVDT displacement sensor'))
    y0 = 70
    s += rect(30, y0 - 30, 380, 60, 'p26-tube')
    for x, w, lab, cls in ((40, 110, 'S1', 'p26-sec'), (165, 110, 'P', 'p26-pri'), (290, 110, 'S2', 'p26-sec')):
        s += rect(x, y0 - 26, w, 52, cls) + txt(x + w / 2, y0 - 34, lab, 'dg-name')
    s += rect(160, y0 - 8, 170, 16, 'p26-core')
    s += line(220, y0 + 36, 245, y0 + 36, 'p26-dim') + head(245, y0 + 36, 0, 'p26-dimh') + head(220, y0 + 36, math.pi, 'p26-dimh')
    s += txt(232, y0 + 52, 'x', 'dg-name')
    s += line(220, y0 - 30, 220, y0 + 40, 'p26-null')
    s += txt(60, y0 + 52, T('ליבה ברזלית נעה', 'moving iron core'), 'dg-lab', 'start') + lead(100, y0 + 42, 170, y0 + 6)
    # output graph
    gx0, gx1, gy = 80, 360, 190
    s += line(gx0, gy, gx1, gy, 'p26-ax') + line(220, 140, 220, 236, 'p26-ax')
    s += line(110, 230, 330, 150, 'p26-out')
    s += txt(gx1 + 4, gy + 4, 'x', 'dg-ax', 'start') + txt(226, 146, 'E1 − E2', 'dg-ax', 'start')
    s += txt(226, gy + 16, T('אפס', 'null'), 'dg-ax', 'start')
    s += txt(300, 226, T('המופע מתהפך באפס: כך יודעים את הכיוון', 'The phase flips at null: that gives direction'), 'dg-ax')
    return s + '</svg>'


# ---------------------------------------------------------------- cards
def belt_card():
    return wrap(card(T('רצועת שיניים', 'Timing belt'), belt_fig() +
        p('ב<b>רצועת שיניים</b> השיניים נכנסות לחריצים בגלגל, ולכן הרצועה לא מחליקה ויחס המהירויות נשאר קבוע. מגדירים אותה לפי <b>הפסיעה</b>, המרחק בין שיניים, ומספר השיניים קובע את האורך. חוטי מתיחה מסיבי זכוכית שומרים שהרצועה לא תתארך. שיניים טרפזיות הן הצורה הוותיקה, ושיניים מעוגלות (⁦HTD⁩, ⁦GT⁩) נושאות עומס גבוה יותר ופחות קופצות על השיניים.',
          'In a <b>timing belt</b> the teeth sit in grooves in the pulley, so the belt does not slip and the speed ratio stays constant. It is specified by <b>pitch</b>, the distance between teeth, and the tooth count sets the length. Fibreglass tension cords keep it from stretching. Trapezoidal teeth are the older form; curvilinear teeth (HTD, GT) carry more load and jump teeth less.') +
        src('אין החלקה ופסיעה לפי ' + a(GSPEC_TB, 'GlobalSpec') + '; צורות השיניים וקפיצת שיניים לפי ' + a(MD_TB, 'Machine Design') + '; חוטי זכוכית ושיניים מעוגלות לפי ' + a(MCM_TB, 'McMaster-Carr') + ' ו-' + a(GATES, 'Gates') + '.',
            'no slip and pitch per ' + a(GSPEC_TB, 'GlobalSpec') + '; tooth profiles and ratcheting per ' + a(MD_TB, 'Machine Design') + '; fibreglass cords and curvilinear teeth per ' + a(MCM_TB, 'McMaster-Carr') + ' and ' + a(GATES, 'Gates') + '.')))


def coupling_card():
    return wrap(card(T('מצמד צירים וסטיות יישור', 'Shaft couplings and misalignment'), misalign_minis() + coupling_minis() +
        p('אף פעם שני צירים לא מיושרים לגמרי. <b>מצמד קשיח</b> הופך אותם לציר אחד, ולכן הוא מתאים רק כשהם מיושרים היטב. <b>מצמד גמיש</b> מקבל מעט סטייה זוויתית, מקבילה או צירית. המספרים בכרטיסים הם ערכים אופייניים, והערכים לכל מצמד מופיעים בקטלוג של היצרן.',
          'Two shafts are never perfectly aligned. A <b>rigid coupling</b> makes them one shaft, so it suits only well-aligned shafts. A <b>flexible coupling</b> accepts some angular, parallel or axial misalignment. The figures in the cards are typical values; each coupling\'s values are in the maker\'s catalogue.') +
        src('שלוש הסטיות, הדיסק (⁦3°⁩) והמפוח (⁦1°⁩ עד ⁦2°⁩) לפי ' + a(AUTO_CPL, 'A3 / Automate.org') + '; קשיח מול גמיש והלסתות (כ-⁦1°⁩) לפי ' + a(ACCU, 'Accu') + '; מצמד קורה לפי ' + WL(CPL_W, 'Coupling') + '.',
            'the three misalignments, disc (3°) and bellows (1° to 2°) per ' + a(AUTO_CPL, 'A3 / Automate.org') + '; rigid against flexible and jaw (about 1°) per ' + a(ACCU, 'Accu') + '; beam coupling per ' + WL(CPL_W, 'Coupling') + '.')))


def cnc_cards():
    h = [card(T('בורג כדורים ובורג הובלה', 'Ball screw and lead screw'), screws_fig() +
        p('שניהם הופכים סיבוב לתנועה קווית. ב<b>בורג כדורים</b> כדורים מתגלגלים בין הבורג לאום וחוזרים בצינור, ולכן הנצילות גבוהה, כ-⁦90%⁩. עם טעינה מוקדמת מבטלים את החופש. מצד שני הוא לא נועל את עצמו, ובציר אנכי צריך בלם. ב<b>בורג הובלה</b> האום מחליק על ההברגה. הנצילות נמוכה יותר, כ-⁦25%⁩ עם אום ברונזה וכ-⁦40%⁩ עם אום פלסטיק, וכשהיא פחות מ-⁦50%⁩ הבורג נועל את עצמו.',
          'Both turn rotation into linear motion. In a <b>ball screw</b> balls roll between screw and nut and return through a tube, so efficiency is high, about 90%. Preload removes the backlash. On the other hand it does not self-lock, and a vertical axis needs a brake. In a <b>lead screw</b> the nut slides on the thread. Efficiency is lower, about 25% with a bronze nut and 40% with a plastic nut, and below 50% the screw self-locks.') +
        src('כדורים במחזור, ⁦90%⁩ וטעינה מוקדמת לפי ' + WL(BS_W, 'Ball screw') + '; אום ברונזה ופלסטיק לפי ' + a(MH_BS, "Machinery's Handbook, 31st ed.") + '; נעילה עצמית מתחת ל-⁦50%⁩ ובלם בציר אנכי לפי ' + a(MD_PS, 'Machine Design') + ' ו-' + a(CD_BS, 'Control Design') + '.',
            'recirculating balls, 90% and preload per ' + WL(BS_W, 'Ball screw') + '; bronze and plastic nuts per ' + a(MH_BS, "Machinery's Handbook, 31st ed.") + '; self-locking below 50% and the brake on a vertical axis per ' + a(MD_PS, 'Machine Design') + ' and ' + a(CD_BS, 'Control Design') + '.')),
         card(T('מסילה ליניארית', 'Linear guide'), guide_fig() +
        p('במסילה ליניארית קרון נע על מסילה מושחזת, ובתוכו כדורים שמתגלגלים לאורך מסלולים. כשהכדורים מגיעים לקצה הקרון, מכסה הקצה מחזיר אותם לצד השני. בעיצוב הנפוץ יש ארבע שורות כדורים בזווית מגע של ⁦45°⁩, ולכן המסילה נושאת עומס שווה בכל הכיוונים. טעינה מוקדמת מגדילה את הקשיחות, ושני קרונות על מסילה מגדילים את העמידות במומנט.',
          'In a linear guide a carriage runs on a ground rail, with balls that roll along raceways inside it. When the balls reach the end of the carriage, the end cap returns them to the other side. In the common design there are four ball rows at a 45° contact angle, so the guide carries equal load in all directions. Preload raises stiffness, and two carriages on a rail raise the moment capacity.') +
        src('ארבע שורות ב-⁦45°⁩ לפי ' + a(UNCC, 'UNC Charlotte') + ' ו-' + a(LINTECH, 'Lintech') + '; טעינה מוקדמת ושני קרונות לפי ' + a(ARMO, 'Armoloy') + '.',
            'four rows at 45° per ' + a(UNCC, 'UNC Charlotte') + ' and ' + a(LINTECH, 'Lintech') + '; preload and two carriages per ' + a(ARMO, 'Armoloy') + '.')),
         card(T('מקודד סיבובי', 'Rotary encoder'), encoder_fig() +
        p('במקודד <b>אינקרמנטלי</b> יש דיסק עם חריצים ושני גלאים, ⁦A⁩ ו-⁦B⁩, מוזזים ב-⁦90°⁩ זה מזה. מספר הפולסים נותן את הזווית, ומי מהם מקדים נותן את הכיוון. כל ארבעת המעברים נספרים, ולכן מקודד של ⁦100⁩ פולסים לסיבוב נותן ⁦400⁩ מצבים. ערוץ ⁦Z⁩ נותן פולס אחד בסיבוב לחזרה לאפס. מקודד <b>אבסולוטי</b> נותן קוד ייחודי לכל זווית, ולכן יודע את המיקום מיד בהדלקה.',
          'An <b>incremental</b> encoder has a slotted disc and two detectors, A and B, 90° apart. The pulse count gives the angle and whichever leads gives the direction. All four edges are counted, so a 100-pulse-per-turn encoder gives 400 states. The Z channel gives one pulse per turn for homing. An <b>absolute</b> encoder gives a unique code for each angle, so it knows the position as soon as it is powered.') +
        src('⁦A⁩, ⁦B⁩ ו-⁦Z⁩ לפי ' + WL(ENC_W, 'Incremental encoder') + ' ו-' + a(NI_ENC, 'NI') + '; ⁦100⁩ פולסים ו-⁦400⁩ מצבים לפי ' + a(ADC_ENC, 'AutomationDirect') + '; מקודד אבסולוטי לפי ' + a(AUTO_ENC, 'A3 / Dynapar') + '.',
            'A, B and Z per ' + WL(ENC_W, 'Incremental encoder') + ' and ' + a(NI_ENC, 'NI') + '; 100 pulses and 400 states per ' + a(ADC_ENC, 'AutomationDirect') + '; absolute encoders per ' + a(AUTO_ENC, 'A3 / Dynapar') + '.'))]
    return wrap(''.join(h))


def ins_extra_figs():
    return CSS26 + card(T('חיישן תזוזה ⁦LVDT⁩', 'LVDT displacement sensor'), lvdt_fig() +
        p('ב-⁦LVDT⁩ יש סליל ראשוני באמצע ושני סלילים משניים משני צדדיו, ובתוכם ליבה ברזלית שמחוברת לחלק שנמדד. זרם חילופין בסליל הראשוני משרה מתח בשני המשניים, והם מחוברים בטור נגדי. כשהליבה באמצע המתחים שווים והמוצא כמעט אפס. כשהיא זזה, המוצא גדל ביחס לתזוזה, והמופע שלו אומר לאיזה צד. אין חיכוך בין הליבה לסלילים, ולכן החיישן כמעט לא נשחק.',
          'An LVDT has a primary coil in the middle and two secondary coils on either side, with an iron core inside them that is attached to the measured part. AC in the primary induces voltage in both secondaries, which are wired in series opposition. With the core centred the voltages are equal and the output is almost zero. When it moves, the output grows in proportion to the displacement, and its phase tells which way. There is no friction between core and coils, so the sensor hardly wears.') +
        src('המבנה, החיבור הנגדי ונקודת האפס לפי ' + a(TE_LVDT, 'TE Connectivity, LVDT tutorial') + '; מופע לכיוון, אמפליטודה למרחק, ובלי חיכוך, לפי ' + WL(LVDT_W, 'Linear variable differential transformer') + '.',
            'construction, series opposition and the null point per ' + a(TE_LVDT, 'TE Connectivity, LVDT tutorial') + '; phase for direction, amplitude for distance, and no friction, per ' + WL(LVDT_W, 'Linear variable differential transformer') + '.'))


def pages():
    return [('powertrans', '<button class="pt-tab" onclick="showPT(\'chains\',this)">', '</div>\n\n<!-- ═══ CHAINS ═══ -->', 'pt26b', lambda: '', belt_card),
            ('powertrans', '<button class="pt-tab" onclick="showPT(\'keyways\',this)">', '</div>\n\n<!-- ═══ KEYWAYS & SPLINES ═══ -->', 'pt26c', lambda: '', coupling_card),
            ('machining', '<button class="mch-tab" onclick="showMch(\'coolant\',this)">', '</div>\n<!-- ============ MACHINE SAFETY ============ -->', 'mch26', lambda: '', cnc_cards)]


CSS26 = '''<style>
.p26-belt{fill:#3a3f46;stroke:var(--text);stroke-width:1}.p26-tooth{fill:#3a3f46;stroke:var(--text);stroke-width:.8}.p26-cord{fill:#e8d9a8}.p26-pulley{fill:#9aa7b6;stroke:var(--text);stroke-width:1}
.p26-groove{fill:var(--card);stroke:none}.p26-prof{fill:none;stroke:var(--orange);stroke-width:2.2}.p26-dim{stroke:var(--text);stroke-width:1}.p26-dimh{fill:var(--text)}.p26-lead{stroke:var(--muted);stroke-width:.9}
.p26-shaft{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p26-shaft2{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p26-hub{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p26-elast{fill:var(--orange);stroke:var(--text);stroke-width:.8}
.p26-bellow{fill:#c9cfd6;stroke:var(--text);stroke-width:.6}.p26-disc{fill:var(--orange);stroke:var(--text);stroke-width:.8}.p26-slit{stroke:var(--card);stroke-width:2.4}
.p26-screw{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p26-nut{fill:#6e7b8c;stroke:var(--text);stroke-width:1.2}.p26-ball{fill:#e6e9ee;stroke:var(--text);stroke-width:1}.p26-return{fill:none;stroke:var(--orange);stroke-width:5}
.p26-thread{fill:#b8c2cf;stroke:var(--text);stroke-width:.8}
.p26-carr{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p26-rail{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2}.p26-base{fill:#4f5966;stroke:var(--text);stroke-width:1}.p26-load{stroke:var(--orange);stroke-width:2}
.p26-cap{fill:var(--red);stroke:var(--text);stroke-width:1}.p26-loop{fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:4 3}
.p26-disk{fill:#9aa7b6;stroke:var(--text);stroke-width:1.2}.p26-slot{fill:var(--card);stroke:none}.p26-z{stroke:var(--card);stroke-width:4}.p26-hubd{fill:#4f5966;stroke:var(--text);stroke-width:1}.p26-sens{fill:var(--orange);stroke:var(--text);stroke-width:1}
.p26-wa{fill:none;stroke:var(--orange);stroke-width:2}.p26-wb{fill:none;stroke:var(--blue);stroke-width:2}.p26-wz{fill:none;stroke:var(--text);stroke-width:2}
.p26-tube{fill:none;stroke:var(--muted);stroke-width:1}.p26-pri{fill:var(--orange);fill-opacity:.45;stroke:var(--text);stroke-width:1}.p26-sec{fill:var(--blue);fill-opacity:.4;stroke:var(--text);stroke-width:1}
.p26-core{fill:#4f5966;stroke:var(--text);stroke-width:1}.p26-null{stroke:var(--text);stroke-width:1;stroke-dasharray:4 3}.p26-ax{stroke:var(--muted);stroke-width:1}.p26-out{stroke:var(--orange);stroke-width:2.4}
</style>'''
