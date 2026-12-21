"""Batch 17: threads (threads.html). Cards go into batch 2's threads tab through THR_EXTRA_FIGS / THR_EXTRA_EX.
Calculations in figs.js: CALC['pct-ex'], 'roll-ex', 'eng-ex'."""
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
def line(x1, y1, x2, y2, cls): return '<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (cls, f(x1), f(y1), f(x2), f(y2))
def rect(x, y, w, h, cls, rx=0): return '<rect class="%s" x="%s" y="%s" width="%s" height="%s"%s/>' % (cls, f(x), f(y), f(w), f(h), (' rx="%s"' % f(rx)) if rx else '')
def circ(x, y, r, cls): return '<circle class="%s" cx="%s" cy="%s" r="%s"/>' % (cls, f(x), f(y), f(r))
def poly(pts, cls, closed=False):
    tag = 'polygon' if closed else 'polyline'
    return '<%s class="%s" points="%s"/>' % (tag, cls, ' '.join('%s,%s' % (f(x), f(y)) for x, y in pts))
def path(d, cls): return '<path class="%s" d="%s"/>' % (cls, d)
def txt(x, y, s, cls='dg-lab', anchor='middle'): return '<text class="%s" x="%s" y="%s" text-anchor="%s">%s</text>' % (cls, f(x), f(y), anchor, s)
def head(x, y, ang, cls, L=7):
    p1 = (x - L * math.cos(ang - 0.4), y - L * math.sin(ang - 0.4)); p2 = (x - L * math.cos(ang + 0.4), y - L * math.sin(ang + 0.4))
    return '<path class="%s" d="M%s,%s L%s,%s L%s,%s Z"/>' % (cls, f(x), f(y), f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1]))
def arrow(x1, y1, x2, y2, cls='p17-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def dim(x1, y1, x2, y2, L=6):
    ang = math.atan2(y2 - y1, x2 - x1)
    return line(x1, y1, x2, y2, 'p17-dim') + head(x2, y2, ang, 'p17-dimh', L) + head(x1, y1, ang + math.pi, 'p17-dimh', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p17-lead')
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


ISO_W = 'ISO_metric_screw_thread'
SANDVIK = 'https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/threading-formulas-definitions'
FMC = 'https://fmcarbide.com/pages/tapping-formulas'
MH_ROLL = 'https://online.flippingbook.com/view/954046886/842'
PAT_ROLL = 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4394421'
ROY = 'https://roymech.org/Useful_Tables/Screws/Thread_Calcs.html'
EE_AT = 'https://ns1.engineersedge.com/thread_strength/thread_bolt_stress_area_iso.htm'
EE_NPT = 'https://engineersedge.com/hardware/taper-pipe-threads.htm'
DIN76 = 'https://din.de/en/wdc-beuth:din21:255917720'
DIN76_TXT = 'https://www.scribd.com/document/370404806/123-pdf'
DIN76_898 = 'https://www.scribd.com/document/600543848/standar-undercut-poros'
GEWINDE_RD = 'https://www.gewinde-normen.de/en/knuckle-thread-din-20400.html'
MCM_RING = 'https://mcmaster.com/products/ring-gauges/thread-size~m3'
QM_GAGE = 'https://www.qualitymag.com/articles/87491-quality-101-thread-gages'
WERMAC = 'https://www.wermac.org/bolts/studsDE.html'
HAAS76 = 'https://www.haascnc.com/service/codes-settings.type=gcode.machine=lathe.value=G76.html'
MHCC76 = 'https://mhcc.pressbooks.pub/supportcnc/?p=537'
CADEM76 = 'https://cadem.com/?p=2804'

H_ = math.sqrt(3) / 2


def clip(pts, x0, x1):
    """Keep the part of a polyline (x increasing) between x0 and x1, with interpolated ends."""
    out = []
    for i in range(len(pts) - 1):
        (ax, ay), (bx, by) = pts[i], pts[i + 1]
        if bx < x0 or ax > x1 or bx == ax:
            continue
        sa = max(ax, x0); sb = min(bx, x1)
        ya = ay + (by - ay) * (sa - ax) / (bx - ax); yb = ay + (by - ay) * (sb - ax) / (bx - ax)
        if not out or abs(out[-1][0] - sa) > 1e-6 or abs(out[-1][1] - ya) > 1e-6:
            out.append((sa, ya))
        out.append((sb, yb))
    return out


def iso_prof(x0, x1, ymaj, P, phase=0.0):
    """Basic ISO 68-1 profile (external thread, crests at ymaj, y grows downwards)."""
    ymin = ymaj + 5 * H_ * P / 8
    pts = []
    k = -2
    while x0 - phase + k * P <= x1 + P:
        b = x0 - phase + k * P
        for o, y in ((0, ymaj), (0.125, ymaj), (0.4375, ymin), (0.6875, ymin)):
            pts.append((b + o * P, y))
        k += 1
    return clip(pts, x0, x1)


def round_prof(x0, x1, ypitch, P, n=24):
    """DIN 405 style knuckle profile: 30 deg between flanks, crest/root radius 0.2385 P (slightly under P/4)."""
    r = 0.2385 * P; c15 = math.cos(math.radians(15)); s15 = math.sin(math.radians(15))
    yc = -(P / 4 * c15 - r) / s15          # crest arc centre, relative to the pitch line (negative = up)
    xt = r * c15                             # half-width of the crest arc
    def y_of(t):                             # t: distance from a crest axis, 0..P/2
        if t <= xt:
            return yc - math.sqrt(max(r * r - t * t, 0))
        if t >= P / 2 - xt:
            u = P / 2 - t
            return -(yc - math.sqrt(max(r * r - u * u, 0)))
        ya = yc - r * s15; yb = -ya
        return ya + (yb - ya) * (t - xt) / (P / 2 - 2 * xt)
    pts = []
    k = -1
    while k * P <= (x1 - x0) + P:
        for i in range(n + 1):
            t = i * (P / 2) / n
            pts.append((x0 + k * P + t, ypitch + y_of(t)))
        for i in range(1, n + 1):
            t = P / 2 - i * (P / 2) / n
            pts.append((x0 + k * P + P - t, ypitch + y_of(t)))
        k += 1
    pts.sort(key=lambda q: q[0])
    return clip(pts, x0, x1)


# ---------------------------------------------------------------- figures
def intext_fig():
    P = 84; ymaj = 92; ymin = ymaj + 5 * H_ * P / 8; yp = ymaj + 3 * H_ * P / 8; x0, x1 = 20, 320
    pr = iso_prof(x0, x1, ymaj, P, phase=14)
    s = svg_open(440, 236, 'intx', T('הברגה פנימית והברגה חיצונית', 'Internal and external thread'))
    s += poly([(x, y - 3) for x, y in pr] + [(x1, 34), (x0, 34)], 'p17-nut', True)
    s += poly(pr + [(x1, 196), (x0, 196)], 'm-work', True)
    for y, lab in ((ymaj, 'd = D'), (yp, 'd₂ = D₂'), (ymin, 'd₁ = D₁')):
        s += line(x0, y, 370, y, 'dg-ref2') + txt(434, y + 4, lab, 'dg-name', 'end')
    s += txt(170, 60, T('אום: הברגה פנימית', 'Nut: internal thread'))
    s += txt(170, 180, T('בורג: הברגה חיצונית', 'Bolt: external thread'))
    s += line(x0, 214, x1, 214, 'p17-axis')
    s += txt(220, 230, T('אותיות קטנות לבורג, גדולות לאום. המרווח בין השיניים מוגדל.', 'Lower-case letters for the bolt, capitals for the nut. The gap is enlarged.'), 'dg-ax')
    return s + '</svg>'


def coarse_fine_fig():
    s = svg_open(440, 236, 'cf', T('הברגה גסה מול הברגה עדינה', 'Coarse against fine thread'))
    sc = 22; x0, x1 = 20, 372
    rows = ((1.5, 52, 'M10', 'P = 1.5'), (1.0, 150, 'M10×1', 'P = 1'))
    for P, ymaj, nm, pl in rows:
        Pp = P * sc; ymin = ymaj + 5 * H_ * Pp / 8
        pr = iso_prof(x0, x1, ymaj, Pp)
        s += poly(pr + [(x1, ymaj + 46), (x0, ymaj + 46)], 'm-work', True)
        s += line(x0, ymin, x1 + 4, ymin, 'dg-ref2')
        d1 = 10 - 1.0825 * P
        s += txt(434, ymaj + 6, nm, 'dg-name', 'end') + txt(434, ymaj + 22, pl, 'dg-lab', 'end')
        s += txt(434, ymin + 18, 'd₁ = %.2f' % d1, 'dg-ax', 'end')
    s += line(x0, 30, x0 + 10 * sc, 30, 'p17-dim') + head(x0 + 10 * sc, 30, 0, 'p17-dimh') + head(x0, 30, math.pi, 'p17-dimh')
    s += txt(x0 + 5 * sc, 24, T('⁦10⁩ מ"מ אורך', '10 mm of length'), 'dg-ax')
    s += txt(220, 230, T('אותו קוטר באותו קנה מידה: בעדינה השן רדודה יותר והליבה עבה יותר.', 'Same diameter, same scale: the fine thread is shallower with a thicker core.'), 'dg-ax')
    return s + '</svg>'


def npt_fig():
    s = svg_open(440, 236, 'npt', T('הברגת צנרת חרוטית NPT', 'NPT tapered pipe thread'))
    slope = 0.12                               # drawn slope per side (real: 1/32), enlarged
    xa, xb, fa, fb = 60, 300, 190, 410
    P = 22; dep = 11
    def ytop(x): return 70 + (x - xa) * slope
    def teeth(x0, x1, dy=0):
        pts = []; x = xa - 2 * P
        while x <= x1 + P:
            pts += [(x, ytop(x) + dy), (x + P / 2, ytop(x + P / 2) + dep + dy)]
            x += P
        return clip(pts, x0, x1)
    s += poly([(20, 70)] + teeth(xa, xb) + [(xb, 150), (20, 150)], 'm-work', True)
    s += poly([(fa, 30)] + teeth(fa, fb, -2) + [(fb, 30)], 'p17-nut', True)
    s += line(xa, 70, xb, 70, 'p17-ref') + line(16, 196, 424, 196, 'p17-axis')
    s += txt(116, 118, T('צינור: הברגה חיצונית', 'Pipe: external thread'))
    s += txt(116, 138, T('שיפוע ⁦1:16⁩ בקוטר', 'Taper 1:16 on diameter'), 'dg-name')
    s += txt(300, 50, T('אביזר: הברגה פנימית', 'Fitting: internal thread'))
    s += line(fa, 30, fa, 176, 'p17-ref') + line(xb, 150, xb, 176, 'p17-ref')
    s += dim(fa, 170, xb, 170) + txt((fa + xb) / 2, 164, T('⁦L₁⁩ הידוק ביד', 'L₁ hand-tight'), 'dg-lab')
    s += txt(220, 214, T('האטימה בחוטים: הקונוסים נדחסים זה לתוך זה, עם חומר אטימה.', 'The seal is on the threads: the cones are forced together, with sealant.'), 'dg-ax')
    s += txt(220, 230, T('השיפוע מוגדל בשרטוט. מהדקים ביד ואז עוד סיבובים במפתח.', 'The taper is enlarged. Hand-tight first, then more turns with a wrench.'), 'dg-ax')
    return s + '</svg>'


def round_fig():
    P = 96; yp = 100; x0, x1 = 20, 330
    pr = round_prof(x0, x1, yp, P)
    ys = [y for _, y in pr]; ytop, ybot = min(ys), max(ys)
    s = svg_open(440, 236, 'rd', T('הברגה עגולה', 'Round (knuckle) thread'))
    s += poly(pr + [(x1, 190), (x0, 190)], 'm-work', True)
    s += line(x0, ytop, 360, ytop, 'p17-ref') + line(x0, ybot, 360, ybot, 'p17-ref')
    s += dim(352, ytop, 352, ybot) + txt(362, (ytop + ybot) / 2 + 4, 'h ≈ P/2', 'dg-name', 'start')
    cx = x0 + P; s += dim(x0 + P, 34, x0 + 2 * P, 34) + txt(x0 + 1.5 * P, 28, 'P', 'dg-name')
    s += line(x0 + P, 38, x0 + P, ytop - 2, 'p17-ref') + line(x0 + 2 * P, 38, x0 + 2 * P, ytop - 2, 'p17-ref')
    rr = 0.2385 * P
    s += circ(cx, ytop + rr, 2, 'p17-dot') + lead(cx, ytop + rr, cx - 46, 150) + txt(cx - 50, 164, 'r ≈ P/4', 'dg-name')
    xf = x0 + 1.5 * P
    s += lead(xf - 22, yp - 34, xf + 4, yp + 60) + lead(xf + 22, yp - 34, xf - 4, yp + 60)
    s += txt(xf, yp + 76, '30°', 'dg-name')
    s += txt(220, 230, T('פסגות ושורשים עגולים, ודופן ישרה רק בשליש האמצעי.', 'Rounded crests and roots; only the middle third of the flank is straight.'), 'dg-ax')
    return s + '</svg>'


def undercut_fig():
    s = svg_open(440, 300, 'uc', T('חריץ סיום הברגה', 'Thread undercut'))
    def shaft(y0, with_uc):
        ymaj = y0 + 40; ymin = ymaj + 16; sh = 120
        tx0 = 152 if with_uc else sh
        P = 16; pts = []
        x = tx0
        while x <= 380:
            pts += [(x, ymaj), (x + 2, ymaj), (x + 7, ymin), (x + 11, ymin)]
            x += P
        pts = clip(pts + [(x, ymaj)], tx0, 372) + [(380, ymaj + 8)]
        if with_uc:
            out = [(20, y0), (sh, y0), (sh, ymin + 6), (sh + 4, ymin + 9), (tx0 - 4, ymin + 9), (tx0, ymin + 4), (tx0, ymaj)] + pts
        else:
            ramp = [(xx, yy if xx > sh + 34 else ymaj + (yy - ymaj) * (xx - sh) / 34) for xx, yy in pts]
            out = [(20, y0), (sh, y0), (sh, ymaj)] + ramp
        s_ = poly(out + [(380, y0 + 96), (20, y0 + 96)], 'm-work', True)
        nx = sh + (0 if with_uc else 30)
        s_ += rect(nx, y0 + 4, 70, ymaj - y0 - 7, 'p17-nut')
        return s_, ymaj, ymin
    a1, ymaj, ymin = shaft(14, True)
    s += a1
    s += dim(120, ymin + 24, 152, ymin + 24) + txt(136, ymin + 40, 'g', 'dg-name')
    s += lead(150, ymin + 9, 196, ymin + 30) + txt(200, ymin + 34, T('קוטר החריץ קטן מ-⁦d₁⁩', 'groove below d₁'), 'dg-lab', 'start')
    s += txt(198, 30, T('האום מגיע עד הכתף', 'The nut reaches the shoulder'), 'dg-lab', 'start')
    a2, ymaj2, _ = shaft(160, False)
    s += a2
    s += dim(120, 172, 150, 172) + txt(136, 186, T('רווח', 'gap'), 'dg-lab')
    s += txt(228, 178, T('בלי חריץ: חוטים לא שלמים', 'No undercut: incomplete threads'), 'dg-lab', 'start')
    s += txt(220, 294, T('למעלה עם חריץ, למטה בלי. הממדים לפי ⁦DIN 76-1⁩.', 'Top with an undercut, bottom without. Sizes per DIN 76-1.'), 'dg-ax')
    return s + '</svg>'


def engage_fig():
    s = svg_open(440, 250, 'le', T('אורך השקעה בחור מוברג', 'Thread engagement in a tapped hole'))
    ax = 112; R = 20; r1 = 15
    face = 210; tap_end = 336; drill_end = 372; bolt_end = 312
    s += rect(face, 28, 210, 168, 'p17-body')
    # drilled + tapped hole (cut out of the body)
    s += path('M%s,%s L%s,%s L%s,%s L%s,%s L%s,%s L%s,%s Z' % (f(face), f(ax - R - 3), f(face + 6), f(ax - R + 2), f(drill_end), f(ax - r1), f(drill_end + 9), f(ax), f(drill_end), f(ax + r1), f(face + 6), f(ax + R - 2)), 'p17-hole') + \
         line(face, ax + R + 3, face + 6, ax + R - 2, 'p17-lead')
    P = 10
    x = face + 8
    while x < tap_end - 4:
        for sg in (-1, 1):
            s += line(x, ax + sg * (R - 1), x + P / 2, ax + sg * r1, 'p17-tooth') + line(x + P / 2, ax + sg * r1, x + P, ax + sg * (R - 1), 'p17-tooth')
        x += P
    s += rect(40, ax - 34, 26, 68, 'p17-bolt', 3)
    s += rect(66, 44, face - 66, 136, 'p17-nut')
    s += rect(66, ax - R, bolt_end - 66, 2 * R, 'p17-bolt')
    x = face - 40
    while x < bolt_end - 6:
        s += line(x, ax - R, x + 4, ax - R + 5, 'p17-lead') + line(x, ax + R, x + 4, ax + R - 5, 'p17-lead')
        x += P
    s += line(30, ax, 410, ax, 'p17-axis')
    yd = 212
    s += line(face + 6, 196, face + 6, yd + 4, 'p17-ref') + line(bolt_end - 6, ax + R, bolt_end - 6, yd + 4, 'p17-ref')
    s += dim(face + 6, yd, bolt_end - 6, yd) + txt((face + bolt_end) / 2, yd - 6, 'Le', 'dg-name')
    s += line(tap_end, 196, tap_end, 238, 'p17-ref') + line(drill_end + 9, ax, drill_end + 9, 238, 'p17-ref')
    s += dim(face, 232, tap_end, 232) + txt(268, 246, T('עומק הברגה', 'thread depth'), 'dg-ax')
    s += dim(tap_end, 232, drill_end + 9, 232)
    s += txt(392, 222, T('קידוח', 'drill'), 'dg-ax')
    s += txt(140, 40, T('חלק מהודק', 'Clamped part'), 'dg-lab') + txt(370, 46, T('גוף', 'Body'), 'dg-lab')
    s += txt(140, 196, T('רק חוטים שלמים בשני הצדדים נחשבים', 'Only full threads on both sides count'), 'dg-ax')
    return s + '</svg>'


def pct_fig():
    P = 80; ymaj = 60; x0, x1 = 20, 330
    s = svg_open(440, 236, 'pct', T('אחוז עומק חוט', 'Percentage of thread'))
    bolt = iso_prof(x0, x1, ymaj, P, phase=P * 0.53)
    s += poly(bolt + [(x1, 212), (x0, 212)], 'p17-boltg', True)
    yd = ymaj + 0.75 * 0.6495 * P
    nut = [(x0, 24)]
    k = -1
    pts = []
    while x0 + k * P < x1 + P:
        c = x0 + k * P + P * 0.0                    # tooth axis of the nut
        for t, side in ((0, -1), (yd - ymaj, -1), (yd - ymaj, 1), (0, 1)):
            hw = 0.4375 * P - t * math.tan(math.radians(30))
            pts.append((c + side * hw, ymaj + t))
        k += 1
    pts.sort(key=lambda q: q[0])
    nut_pts = clip(pts, x0, x1)
    s += poly([(x0, 24)] + nut_pts + [(x1, 24)], 'p17-nut', True)
    for pc, cls in ((50, 'p17-ref'), (75, 'p17-lvl'), (100, 'p17-ref')):
        y = ymaj + pc / 100 * 0.6495 * P
        s += line(x0, y, 352, y, cls) + txt(434, y + 4, '%d%%' % pc, 'dg-name' if pc == 75 else 'dg-lab', 'end')
    s += txt(175, 42, T('אום (חור מוברג)', 'Nut (tapped hole)'))
    s += txt(175, 196, T('בורג', 'Bolt'))
    s += txt(220, 230, T('הקו הוא קוטר הקידוח: ככל שהקדח גדול יותר, השן של האום נמוכה יותר.', 'The line is the drill size: a larger drill leaves a shorter nut thread.'), 'dg-ax')
    return s + '</svg>'


def roll_fig():
    s = svg_open(440, 236, 'roll', T('קוטר גלם לגלגול הברגה', 'Blank diameter for thread rolling'))
    P = 40; ymaj = 80; yp = ymaj + 3 * H_ * P / 8; ymin = ymaj + 5 * H_ * P / 8
    s += rect(20, yp, 170, 192 - yp, 'm-work')
    s += txt(105, 70, T('גלם לפני גלגול', 'Blank before rolling'), 'dg-lab')
    pr = iso_prof(250, 420, ymaj, P)
    s += poly(pr + [(420, 192), (250, 192)], 'm-work', True)
    s += txt(335, 60, T('אחרי גלגול', 'After rolling'), 'dg-lab')
    s += arrow(198, 130, 240, 130)
    for y, lab in ((ymaj, 'd'), (yp, 'd₂'), (ymin, 'd₁')):
        s += line(20, y, 420, y, 'dg-ref2' if lab == 'd₂' else 'p17-ref')
    s += txt(214, ymaj - 4, 'd', 'dg-name') + txt(214, yp - 4, 'd₂', 'dg-name') + txt(214, ymin + 14, 'd₁', 'dg-name')
    s += txt(220, 214, T('החומר שנדחק מתחת לקו ⁦d₂⁩ עולה ויוצר את הפסגות.', 'Material pushed below d₂ flows up and forms the crests.'), 'dg-ax')
    s += txt(220, 230, T('בחריטה הגלם הוא ⁦d⁩, בגלגול הוא קרוב ל-⁦d₂⁩.', 'A cut thread starts at d, a rolled one close to d₂.'), 'dg-ax')
    return s + '</svg>'


def gauge_fig():
    s = svg_open(440, 236, 'gng', T('מדי הברגה עובר ולא-עובר', 'Go and no-go thread gauges'))
    cy = 80
    def teeth(xa, xb, r, P=8):
        o = ''
        x = xa
        while x < xb - 1:
            o += line(x, cy - r, x + P / 2, cy - r - 4, 'p17-lead') + line(x, cy + r, x + P / 2, cy + r + 4, 'p17-lead')
            x += P
        return o
    s += rect(20, cy - 18, 96, 36, 'p17-gauge', 3) + teeth(22, 116, 18)
    s += rect(116, cy - 12, 14, 24, 'p17-bolt')
    s += rect(130, cy - 14, 110, 28, 'p17-handle', 8)
    s += rect(240, cy - 12, 14, 24, 'p17-bolt')
    s += rect(254, cy - 18, 40, 36, 'p17-gauge', 3) + teeth(256, 294, 18) + rect(254, cy - 22, 8, 44, 'p17-red')
    s += txt(68, cy + 44, T('עובר (GO)', 'GO'), 'dg-name') + txt(68, cy + 60, T('נכנס עד הסוף', 'enters fully'), 'dg-ax')
    s += txt(274, cy + 44, T('לא-עובר', 'NO-GO'), 'dg-name') + txt(274, cy + 60, T('קצר, טבעת אדומה', 'short, red band'), 'dg-ax')
    s += txt(185, 34, T('מד פין: להברגה פנימית', 'Plug gauge: internal thread'), 'dg-lab')
    for cx, lab, mark in ((340, T('עובר', 'GO'), False), (400, T('לא-עובר', 'NO-GO'), True)):
        s += circ(cx, 170, 24, 'p17-gauge') + circ(cx, 170, 11, 'p17-hole2')
        s += circ(cx, 170, 14, 'p17-ref2')
        if mark:
            s += path('M%s,%s A24,24 0 0,1 %s,%s' % (f(cx - 17), f(153), f(cx + 17), f(153)), 'p17-redl')
        s += txt(cx, 212, lab, 'dg-name')
    s += txt(370, 132, T('מדי טבעת: לבורג', 'Ring gauges: bolt'), 'dg-lab')
    s += txt(150, 170, T('ה"עובר" בודק את המידה במצב חומר מרבי,', 'GO checks the maximum-material size,'), 'dg-ax')
    s += txt(150, 186, T('וה"לא-עובר" את קוטר הפסיעה בצד השני.', 'NO-GO the pitch diameter at the other limit.'), 'dg-ax')
    s += txt(220, 230, T('תקין: העובר מתברג בחופשיות, והלא-עובר נעצר אחרי סיבובים ספורים.', 'Good: GO screws on freely, NO-GO stops within a couple of turns.'), 'dg-ax')
    return s + '</svg>'


def pitchgauge_fig():
    s = svg_open(440, 236, 'pg', T('מד צעדים', 'Thread pitch gauge'))
    # holder and fan of leaves
    for i, ang in enumerate((-36, -26, -16, -6)):
        t = math.radians(ang); L = 96
        x2 = 30 + L * math.cos(t); y2 = 84 + L * math.sin(t)
        s += line(30, 84, x2, y2, 'p17-leaf')
    s += rect(18, 76, 74, 18, 'p17-handle', 6) + circ(30, 85, 3, 'p17-dot')
    s += txt(240, 30, T('סט להבים, צעד אחר בכל להב', 'A set of leaves, one pitch each'), 'dg-lab')
    def bolt_and_leaf(x0, y0, Pb, Pl, label, good):
        o = ''
        pts = []; x = x0
        while x <= x0 + 150:
            pts += [(x, y0), (x + Pb / 2, y0 - 8)]
            x += Pb
        pts = clip(pts + [(x, y0)], x0, x0 + 150)
        o += poly([(x0, y0 + 30)] + pts + [(x0 + 150, y0 + 30)], 'm-work', True)
        lp = []; x = x0
        while x <= x0 + 150:
            lp += [(x, y0 - 9), (x + Pl / 2, y0 - 1)]
            x += Pl
        lp = clip(lp + [(x, y0 - 9)], x0, x0 + 150)
        o += poly([(x0, y0 - 30)] + lp + [(x0 + 150, y0 - 30)], 'p17-leafp', True)
        if not good:
            for xx in (x0 + 52, x0 + 96, x0 + 138):
                o += circ(xx, y0 - 5, 3, 'p17-light')
        o += txt(x0 + 75, y0 + 48, label, 'dg-name' if good else 'dg-lab')
        return o
    s += bolt_and_leaf(20, 150, 16, 16, T('מתאים: אין אור בין השיניים', 'Match: no light between teeth'), True)
    s += bolt_and_leaf(250, 150, 16, 13, T('לא מתאים: אור בין השיניים', 'No match: light shows through'), False)
    s += txt(310, 70, T('מצמידים להב להברגה', 'Press a leaf on the thread'), 'dg-lab') + txt(310, 86, T('וקוראים את הצעד שעליו', 'and read the pitch stamped on it'), 'dg-ax')
    s += txt(220, 230, T('מזהה צעד של הברגה קיימת לפי תקן, ולא מודד הברגה מדויקת.', 'It identifies the pitch of a standard thread; it does not measure an accurate one.'), 'dg-ax')
    return s + '</svg>'


def stud_fig():
    s = svg_open(440, 250, 'stud', T('בורג דו-צדדי', 'Stud'))
    cx = 220; w = 34
    s += rect(60, 160, 320, 70, 'p17-body')
    s += rect(cx - w / 2 - 2, 160, w + 4, 52, 'p17-hole')
    s += rect(110, 128, 220, 32, 'p17-nut2')
    s += rect(cx - w / 2 - 4, 128, w + 8, 32, 'p17-hole')
    s += rect(cx - w / 2, 40, w, 168, 'p17-bolt')
    for ya, yb in ((44, 120), (162, 206)):
        y = ya
        while y < yb:
            s += line(cx - w / 2, y, cx - w / 2 + 5, y + 3, 'p17-lead') + line(cx + w / 2, y, cx + w / 2 - 5, y + 3, 'p17-lead')
            y += 7
    s += rect(cx - 32, 120, 64, 8, 'p17-washer')
    s += rect(cx - 28, 88, 56, 32, 'p17-hex', 2)
    s += lead(cx + w / 2, 60, 300, 52) + txt(304, 56, T('קצה לאום', 'Nut end'), 'dg-lab', 'start')
    s += lead(cx + 28, 104, 300, 92) + txt(304, 96, T('אום ודסקית', 'Nut and washer'), 'dg-lab', 'start')
    s += lead(cx - w / 2, 145, 140, 112) + txt(136, 108, T('שוק לא מוברג', 'Plain shank'), 'dg-lab', 'end')
    s += lead(cx + w / 2, 190, 300, 186) + txt(304, 190, T('קצה מוברג לגוף', 'Tap end into the body'), 'dg-lab', 'start')
    s += txt(310, 148, T('מכסה', 'Cover'), 'dg-lab') + txt(100, 222, T('גוף', 'Body'), 'dg-lab')
    s += txt(220, 246, T('בפירוק מורידים את האום, והבורג נשאר בגוף.', 'To dismantle, remove the nut; the stud stays in the body.'), 'dg-ax')
    return s + '</svg>'


def g76_fig():
    s = svg_open(440, 250, 'g76', T('מחזור הברגה במחרטה', 'Lathe threading cycle'))
    # left: tool path in the X-Z plane
    s += rect(30, 96, 170, 70, 'm-work')
    s += txt(115, 186, T('חלק (ציר ⁦Z⁩ אופקי)', 'Part (Z horizontal)'), 'dg-ax')
    ys, yc, xs, xe = 52, 104, 196, 50
    s += arrow(xs, ys, xs, yc, 'p17-rap') + arrow(xs, yc, xe, yc, 'p17-arr') + arrow(xe, yc, xe, ys, 'p17-rap') + arrow(xe, ys, xs - 2, ys, 'p17-rap')
    s += line(xs, yc + 6, xe, yc + 6, 'p17-ref') + line(xs, yc + 10, xe, yc + 10, 'p17-ref')
    for x, y, n in ((xs + 12, (ys + yc) / 2 + 4, '1'), ((xs + xe) / 2, yc - 8, '2'), (xe - 12, (ys + yc) / 2 + 4, '3'), ((xs + xe) / 2, ys - 8, '4')):
        s += circ(x, y - 4, 8, 'p17-num') + txt(x, y, n, 'dg-lab')
    s += txt(115, 214, T('⁦1⁩ כניסה ⁦2⁩ חיתוך, הזנה = צעד לסיבוב', '1 infeed  2 cut, feed = lead per rev'), 'dg-ax')
    s += txt(115, 230, T('⁦3⁩ נסיגה ⁦4⁩ חזרה מהירה, ושוב עמוק יותר', '3 retract  4 rapid back, then deeper'), 'dg-ax')
    # right: V groove with passes at depth D*sqrt(n)
    gx, gy, K, Dp = 330, 60, 120, 0.35
    half = math.tan(math.radians(30))
    s += poly([(240, gy), (gx - K * half, gy), (gx, gy + K), (gx + K * half, gy), (420, gy), (420, 200), (240, 200)], 'm-work', True)
    n = 1; prev = 0
    while True:
        d = min(Dp * math.sqrt(n), 1.0)
        y = gy + d * K
        hw = (K - d * K) * half
        s += line(gx - (y - gy) * half - 2 + 0 * hw, y, gx + (y - gy) * half + 2, y, 'p17-pass')
        if n <= 3 or d >= 1.0:
            s += txt(gx + (y - gy) * half + 8, y + 4, str(n), 'dg-ax', 'start')
        if d >= 1.0:
            break
        n += 1
    s += line(gx - K * half, gy, gx, gy + K, 'p17-flank') + line(gx, gy + K, gx + K * half, gy, 'p17-flank')
    s += dim(254, gy, 254, gy + K) + txt(262, gy + K / 2 + 4, 'K', 'dg-name', 'start')
    s += txt(330, 214, T('עומק מצטבר ⁦D·√n⁩: כל מעבר דק יותר', 'Total depth D·√n: each pass thinner'), 'dg-ax')
    s += txt(330, 230, T('ערכי הדגמה: ⁦K = 1, D = 0.35⁩ → %d מעברים' % n, 'Demo values: K = 1, D = 0.35 → %d passes' % n), 'dg-ax')
    return s + '</svg>'


# ---------------------------------------------------------------- cards
def thr_extra_figs():
    h = [CSS17]
    h.append(card(T('הברגה פנימית והברגה חיצונית', 'Internal and external thread'), intext_fig() +
        p('<b>הברגה חיצונית</b> היא השיניים על בורג או ציר, ו<b>הברגה פנימית</b> היא השיניים בתוך אום או חור. לשתיהן אותו פרופיל בסיסי, והן נבדלות בסבולות: לבורג מסמנים באותיות קטנות (⁦6g⁩), לאום בגדולות (⁦6H⁩). הקוטר החיצוני של הבורג ⁦d⁩ פוגש את שורש האום ⁦D⁩, והליבה של הבורג ⁦d₁⁩ פוגשת את פסגות האום ⁦D₁⁩.',
          'An <b>external thread</b> is the teeth on a bolt or shaft; an <b>internal thread</b> is the teeth inside a nut or hole. Both share the basic profile and differ in tolerance: lower-case letters for the bolt (6g), capitals for the nut (6H). The bolt major diameter d meets the nut root D, and the bolt minor d₁ meets the nut crests D₁.') +
        src('הסימונים ⁦d, d₂, d₁⁩ לחיצונית ו-⁦D, D₂, D₁⁩ לפנימית, והפרופיל הבסיסי, לפי ' + W(ISO_W) + ' (ISO 68-1).',
            'the notation d, d₂, d₁ for external and D, D₂, D₁ for internal, and the basic profile, per ' + W(ISO_W) + ' (ISO 68-1).')))
    h.append(card(T('הברגה גסה והברגה עדינה', 'Coarse and fine thread'), coarse_fine_fig() +
        p('בכל קוטר מטרי יש צעד אחד שנקרא <b>גס</b>, והוא לא נכתב: ⁦M10⁩ הוא ⁦M10×1.5⁩. <b>הברגה עדינה</b> היא כל צעד קטן ממנו, ותמיד כותבים אותו: ⁦M10×1⁩. בצעד קטן השן רדודה יותר, הליבה עבה יותר, ויש יותר חוטים בכל מילימטר של אורך.',
          'Every metric diameter has one pitch called <b>coarse</b>, which is not written: M10 means M10×1.5. A <b>fine thread</b> is any smaller pitch, and it is always written: M10×1. A smaller pitch gives a shallower tooth, a thicker core and more threads per millimetre.') +
        src('הצעד הגס ⁦1.5⁩ של ⁦M10⁩ וכלל הסימון לפי ' + W(ISO_W) + '; ⁦d₁ = d − 1.0825·P⁩ מאותו מקור.',
            'the M10 coarse pitch of 1.5 and the designation rule per ' + W(ISO_W) + '; d₁ = d − 1.0825·P from the same source.')))
    h.append(card(T('הברגת צנרת חרוטית ⁦NPT⁩', 'NPT tapered pipe thread'), npt_fig() +
        p('ב-⁦NPT⁩ הקוטר משתנה לאורך ההברגה: ⁦1⁩ אינץ׳ בקוטר על כל ⁦16⁩ אינץ׳ באורך. כשמהדקים, הקונוס של הצינור נדחס לתוך הקונוס של האביזר, והאטימה נעשית בחוטים עצמם, עם חומר אטימה. זווית השן ⁦60°⁩, כמו בהברגה האמריקאית הרגילה.',
          'In NPT the diameter changes along the thread: 1 inch of diameter per 16 inches of length. On tightening, the pipe cone is forced into the fitting cone and the seal is made on the threads, with a sealant. The thread angle is 60°, as in ordinary American threads.') +
        src('שיפוע ⁦1:16⁩ (⁦3/4⁩ אינץ׳ לרגל), ⁦60°⁩ וחומר אטימה לפי ' + W('National_pipe_thread') + '; ⁦L₁⁩ הידוק ביד לפי ' + a(EE_NPT, 'Engineers Edge, ⁦NPT⁩ (ASME B1.20.1)') + '.',
            'the 1:16 taper (3/4 in per foot), 60° and sealant per ' + W('National_pipe_thread') + '; L₁ hand-tight engagement per ' + a(EE_NPT, 'Engineers Edge, NPT (ASME B1.20.1)') + '.')))
    h.append(card(T('הברגה עגולה', 'Round (knuckle) thread'), round_fig() +
        p('ב<b>הברגה עגולה</b> (⁦Rd⁩) הפסגות והשורשים הם קשתות גדולות, ברדיוס קצת פחות מרבע צעד, והדופן ישרה רק בשליש האמצעי שלה. אין פינה חדה שנשברת בפגיעה, ולכלוך לא נתקע. משתמשים בה במצמדים ברכבות, בשסתומים ובמחברים של כיבוי אש.',
          'In a <b>round thread</b> (Rd) the crests and roots are large arcs, of radius a little under a quarter pitch, and the flank is straight only in its middle third. There is no sharp corner to break in an impact, and dirt does not lodge. It is used in railway couplings, valves and fire-brigade connectors.') +
        src('הרדיוס, השליש הישר ו-⁦30°⁩ לפי ' + W('Knuckle_thread') + ' (DIN 405, DIN 20400); השימושים לפי ' + a(GEWINDE_RD, 'gewinde-normen.de, DIN 20400') + '. העומק ⁦h⁩ מחושב בשרטוט מהזווית ומהרדיוס.',
            'the radius, the straight middle third and 30° per ' + W('Knuckle_thread') + ' (DIN 405, DIN 20400); uses per ' + a(GEWINDE_RD, 'gewinde-normen.de, DIN 20400') + '. The depth h is worked out in the drawing from the angle and radius.')))
    h.append(card(T('חריץ סיום הברגה', 'Thread undercut'), undercut_fig() +
        p('<b>חריץ סיום</b> הוא חריץ צר בסוף ההברגה, עמוק מעט מהליבה. הכלי מסיים בו את החוט, והאום או החלק המוברג מגיעים עד הכתף. בלי חריץ, החוטים האחרונים לא שלמים (יציאת הברגה), והאום נעצר לפניהם. ב-⁦DIN 76-1⁩ רוחב החריץ ⁦g₂⁩ עד ⁦3.5P⁩ בצורה הרגילה ועד ⁦2.5P⁩ בקצרה.',
          'An <b>undercut</b> is a narrow groove at the end of the thread, slightly deeper than the minor diameter. The tool finishes the thread in it, and the nut or mating part reaches the shoulder. Without it the last threads are incomplete (thread run-out) and the nut stops short. In DIN 76-1 the groove width g₂ is up to 3.5P in the normal form and 2.5P in the short form.') +
        src('הגדרת החריץ ותחולתו לפי ' + a(DIN76, 'DIN 76-1') + '; ⁦g₂⁩ עד ⁦3.5P⁩ או ⁦2.5P⁩ לפי ההקדמה לתקן (' + a(DIN76_TXT, 'עותק בסקריבד') + '). אותו תקן מזהיר שבורג עם חריץ לא עומד בעומס השבירה המינימלי של ⁦ISO 898-1⁩ (' + a(DIN76_898, 'עותק') + ').',
            'the groove and its scope per ' + a(DIN76, 'DIN 76-1') + '; g₂ up to 3.5P or 2.5P per the standard\'s foreword (' + a(DIN76_TXT, 'copy on Scribd') + '). The same standard warns that a fastener with an undercut does not meet the ISO 898-1 minimum breaking load (' + a(DIN76_898, 'copy') + ').')))
    h.append(card(T('אורך השקעה', 'Thread engagement length'), engage_fig() +
        p('<b>אורך השקעה</b> הוא האורך שבו חוטים שלמים של הבורג ושל החור נוגעים זה בזה. החוטים הלא שלמים בפתח החור ובקצה הבורג לא נחשבים, ולכן עומק ההברגה ועומק הקידוח גדולים ממנו. כלל אצבע: בפלדה לפחות קוטר אחד, בברזל יציקה, פליז וברונזה ⁦1.5⁩ קטרים, ובאלומיניום, אבץ ופלסטיק ⁦2⁩ קטרים.',
          'The <b>engagement length</b> is the length over which full threads of the bolt and the hole touch. The incomplete threads at the hole entry and the bolt tip do not count, so the thread depth and the drill depth are longer. Rule of thumb: in steel at least one diameter, in cast iron, brass and bronze 1.5 diameters, and in aluminium, zinc and plastics 2 diameters.') +
        src('הכללים לפי חומר לפי ' + a(ROY, 'RoyMech, Screw thread calculations') + '.', 'the rules by material per ' + a(ROY, 'RoyMech, Screw thread calculations') + '.')))
    h.append(card(T('אחוז עומק חוט', 'Percentage of thread'), pct_fig() +
        p('הקדח שלפני ההברזה קובע כמה מגובה השן של האום נוצר בפועל. ⁦100%⁩ הוא הגובה המלא, וקדח גדול יותר משאיר שן נמוכה יותר. הקירוב הנפוץ ⁦D − P⁩ נותן כ-⁦77%⁩. אחוז נמוך מקל על המברז ומקטין שבירות, ואחוז גבוה מחזק את ההברגה.',
          'The drill before tapping decides how much of the nut tooth height is actually formed. 100% is the full height; a larger drill leaves a shorter tooth. The usual approximation D − P gives about 77%. A low percentage eases the tap and cuts breakage; a high one strengthens the thread.') +
        src('הנוסחה ⁦D − %·P/76.98⁩ לפי ' + a(SANDVIK, 'Sandvik Coromant, נוסחאות הברגה') + ' ו-' + a(FMC, 'FM Carbide') + '. ה-⁦77%⁩ מחושב מאותה נוסחה.',
            'the formula D − %·P/76.98 per ' + a(SANDVIK, 'Sandvik Coromant, threading formulas') + ' and ' + a(FMC, 'FM Carbide') + '. The 77% comes from the same formula.')))
    h.append(card(T('קוטר גלם לגלגול הברגה', 'Blank diameter for thread rolling'), roll_fig() +
        p('בגלגול לא מסירים חומר: התבניות דוחקות את החומר מתחת לקוטר הפסיעה, והוא עולה ויוצר את הפסגות. לכן הגלם מוכן בקוטר קרוב לקוטר הפסיעה ⁦d₂⁩, ולא בקוטר החיצוני כמו בחריטה. את הערך הסופי קובעים בניסיון, כי חומרים שונים נדחקים אחרת.',
          'Rolling removes no material: the dies push metal below the pitch diameter and it flows up into the crests. So the blank is made close to the pitch diameter d₂, not to the major diameter as in cutting. The final value is set by trial, because materials flow differently.') +
        src('הגלם קרוב לקוטר הפסיעה ונקבע בניסיון לפי ' + a(MH_ROLL, 'Machinery\'s Handbook, מהדורה ⁦31⁩') + ' ו-' + a(PAT_ROLL, 'פטנט ⁦US 4394421⁩') + '; ⁦d₂ = d − 0.6495·P⁩ לפי ' + W(ISO_W) + '.',
            'the blank close to the pitch diameter, set by trial, per ' + a(MH_ROLL, 'Machinery\'s Handbook, 31st ed.') + ' and ' + a(PAT_ROLL, 'patent US 4394421') + '; d₂ = d − 0.6495·P per ' + W(ISO_W) + '.')))
    h.append(card(T('מדי הברגה עובר ולא-עובר', 'Go and no-go thread gauges'), gauge_fig() +
        p('<b>מד פין</b> בודק הברגה פנימית ו<b>מד טבעת</b> בודק הברגה חיצונית. הצד ה"עובר" חייב להתברג לכל האורך. הצד ה"לא-עובר" קצר, מסומן באדום, ובודק את קוטר הפסיעה בגבול השני; מותר לו להיכנס רק סיבובים ספורים. שני הצדדים יחד אומרים אם ההברגה בתוך הסבולת, בלי למדוד מספר.',
          'A <b>plug gauge</b> checks an internal thread and a <b>ring gauge</b> an external one. The GO side must screw in over its full length. The NO-GO side is short, marked red, and checks the pitch diameter at the other limit; it may enter only a couple of turns. Together they tell whether the thread is in tolerance without measuring a number.') +
        src('עקרון עובר/לא-עובר ו-⁦ISO 1502⁩ לפי ' + W('Plug_gauge', 'Go/no-go gauge') + '; "לא יותר משני סיבובים" לפי ' + a(MCM_RING, 'McMaster-Carr, מדי טבעת') + '; ה"לא-עובר" בודק את קוטר הפסיעה המרבי לפי ' + a(QM_GAGE, 'Quality Magazine') + '.',
            'the go/no-go principle and ISO 1502 per ' + W('Plug_gauge', 'Go/no-go gauge') + '; "no more than two turns" per ' + a(MCM_RING, 'McMaster-Carr, ring gauges') + '; NO-GO checks the maximum pitch diameter per ' + a(QM_GAGE, 'Quality Magazine') + '.')))
    h.append(card(T('מד צעדים', 'Thread pitch gauge'), pitchgauge_fig() +
        p('<b>מד צעדים</b> הוא סט להבים משוננים, וצעד אחר מוטבע על כל להב. מצמידים להבים להברגה עד שאחד יושב בלי אור בין השיניים, וקוראים את הצעד. הכלי מזהה הברגה תקנית קיימת, ולא מתאים למדידה מדויקת של הברגה לא מוכרת.',
          'A <b>pitch gauge</b> is a set of toothed leaves, each stamped with its pitch. Press leaves on the thread until one sits with no light between the teeth, and read the pitch. It identifies an existing standard thread and is not meant for accurately measuring an unknown one.') +
        src('שימוש ומגבלות לפי ' + W('Thread_pitch_gauge') + '.', 'use and limits per ' + W('Thread_pitch_gauge') + '.')))
    h.append(card(T('בורג דו-צדדי', 'Stud'), stud_fig() +
        p('<b>בורג דו-צדדי</b> הוא מוט בלי ראש, מוברג בשני קצותיו. בבורג עם קצה הברזה הקצוות לא שווים: הקצה הקצר מוברג לחור בגוף ונשאר בו, והארוך מקבל דסקית ואום שמהדקים את המכסה. דוגמה מוכרת: ראש מנוע על בלוק.',
          'A <b>stud</b> is a headless rod threaded at both ends. In a tap-end stud the ends differ: the short end screws into a hole in the body and stays there, and the long end takes a washer and nut that clamp the cover. A familiar example: a cylinder head on an engine block.') +
        src('סוגי הברגים וקצה ההברזה הלא שווה לפי ' + W('Threaded_rod') + '; קצה אחד בחור מוברג ואום בשני לפי ' + a(WERMAC, 'Wermac, Double-end studs') + '.',
            'stud types and the unequal tap end per ' + W('Threaded_rod') + '; one end in a tapped hole and a nut on the other per ' + a(WERMAC, 'Wermac, Double-end studs') + '.')))
    h.append(card(T('מחזור הברגה במחרטה (⁦G76⁩)', 'Lathe threading cycle (G76)'), g76_fig() +
        p('ב<b>מחזור הברגה</b> כותבים שורה אחת, והבקר מחשב לבד את כל המעברים: כניסה לעומק, חיתוך לאורך בהזנה של צעד לסיבוב, נסיגה וחזרה מהירה. כדי שהעומס על הסכין לא יגדל, כל מעבר דק מהקודם: העומק המצטבר אחרי ⁦n⁩ מעברים הוא ⁦D·√n⁩, כש-⁦D⁩ הוא עומק המעבר הראשון ו-⁦K⁩ גובה השן.',
          'In a <b>threading cycle</b> you write one block and the control works out every pass: infeed, a cut along the part at one lead per revolution, retract and rapid back. To keep the tool load from growing, each pass is thinner than the last: the total depth after n passes is D·√n, where D is the first-pass depth and K the thread height.') +
        src('הפרמטרים ⁦K⁩ ו-⁦D⁩ לפי ' + a(HAAS76, 'Haas, ⁦G76⁩') + '; העומק ⁦D·√n⁩ לפי ' + a(MHCC76, 'MHCC, ⁦G76 Threading Cycle⁩') + '; שטח שבב קבוע לפי ' + a(CADEM76, 'CADEM') + '.',
            'the K and D parameters per ' + a(HAAS76, 'Haas, G76') + '; the depth D·√n per ' + a(MHCC76, 'MHCC, G76 Threading Cycle') + '; constant chip area per ' + a(CADEM76, 'CADEM') + '.')))
    return ''.join(h)


def thr_extra_ex():
    h = []
    h.append(ex_card('pct-ex', T('דוגמה פתורה: אחוז עומק חוט וקדח', 'Worked example: percentage of thread and drill'),
        p('מכניסים קוטר, צעד וקדח, ומקבלים את אחוז עומק החוט. מכניסים אחוז רצוי, ומקבלים את הקדח.', 'Enter a diameter, pitch and drill to get the percentage of thread; enter a target percentage to get the drill.'),
        [inp('קוטר נומינלי ⁦D⁩ (מ"מ)', 'Nominal diameter D (mm)', 'd', '10', '0.5', '1'), inp('צעד ⁦P⁩ (מ"מ)', 'Pitch P (mm)', 'p', '1.5', '0.05', '0.2'),
         inp('קדח (מ"מ)', 'Drill (mm)', 'dr', '8.5', '0.05', '0.5'), inp('אחוז רצוי', 'Target percentage', 'pc', '65', '1', '30')],
        src('אחוז עומק החוט ⁦= 76.98·(D − d₀)/P⁩, כש-⁦d₀⁩ הוא הקדח, וההפוך ⁦d₀ = D − %·P/76.98⁩, לפי ' + a(SANDVIK, 'Sandvik Coromant') + ' (מברז חותך).',
            '% = 76.98·(D − drill)/P, and the inverse D − %·P/76.98, per ' + a(SANDVIK, 'Sandvik Coromant') + ' (cutting tap).')))
    h.append(ex_card('roll-ex', T('דוגמה פתורה: קוטר גלם לגלגול', 'Worked example: rolling blank diameter'),
        p('מכניסים קוטר וצעד, ומקבלים את קוטר הפסיעה הבסיסי, שהוא נקודת ההתחלה לקוטר הגלם.', 'Enter a diameter and pitch to get the basic pitch diameter, the starting point for the blank.'),
        [inp('קוטר נומינלי ⁦d⁩ (מ"מ)', 'Nominal diameter d (mm)', 'd', '10', '0.5', '1'), inp('צעד ⁦P⁩ (מ"מ)', 'Pitch P (mm)', 'p', '1.5', '0.05', '0.2')],
        src('⁦d₂ = d − 0.6495·P⁩ לפי ' + W(ISO_W) + '; הגלם קרוב ל-⁦d₂⁩ ונקבע בניסיון לפי ' + a(MH_ROLL, 'Machinery\'s Handbook') + '.',
            'd₂ = d − 0.6495·P per ' + W(ISO_W) + '; the blank is close to d₂ and set by trial per ' + a(MH_ROLL, 'Machinery\'s Handbook') + '.')))
    h.append(ex_card('eng-ex', T('דוגמה פתורה: אורך השקעה מינימלי', 'Worked example: minimum engagement length'),
        p('מכניסים קוטר, צעד וחומר החור. החישוב בודק שהבורג ייקרע לפני שהחוטים יינזלו, ומשווה לכלל האצבע.', 'Enter a diameter, pitch and the hole material. The check makes the bolt break before the threads strip, and compares with the rule of thumb.'),
        [inp('קוטר נומינלי ⁦D⁩ (מ"מ)', 'Nominal diameter D (mm)', 'd', '10', '0.5', '1'), inp('צעד ⁦P⁩ (מ"מ)', 'Pitch P (mm)', 'p', '1.5', '0.05', '0.2'),
         selbox('חומר החור', 'Hole material', 'm', [('st', T('פלדה', 'Steel')), ('ci', T('ברזל יציקה, פליז, ברונזה', 'Cast iron, brass, bronze')), ('al', T('אלומיניום, אבץ, פלסטיק', 'Aluminium, zinc, plastics'))], 'st')],
        src('⁦At = 0.7854·(D − 0.9382·P)²⁩ (⁦ISO 898-1⁩) ושטח הגזירה ⁦0.5·π·d₂·Le⁩ לפי ' + a(EE_AT, 'Engineers Edge, ISO 898') + '; ⁦Le = 2·At / (0.5·π·(D − 0.64952·P))⁩ וכללי האצבע לפי ' + a(ROY, 'RoyMech') + '. הנוסחה מניחה שהבורג והחור מאותו חומר.',
            'At = 0.7854·(D − 0.9382·P)² (ISO 898-1) and the shear area 0.5·π·d₂·Le per ' + a(EE_AT, 'Engineers Edge, ISO 898') + '; Le = 2·At / (0.5·π·(D − 0.64952·P)) and the rules of thumb per ' + a(ROY, 'RoyMech') + '. The formula assumes bolt and hole of the same material.')))
    return ''.join(h)


CSS17 = '''<style>
.p17-dim{stroke:var(--text);stroke-width:1}.p17-dimh{fill:var(--text)}.p17-lead{stroke:var(--muted);stroke-width:.9}
.p17-arr{stroke:var(--blue);stroke-width:2}.p17-arrh{fill:var(--blue)}.p17-rap{stroke:var(--muted);stroke-width:1.4;stroke-dasharray:5 3}.p17-raph{fill:var(--muted)}
.p17-ref{stroke:var(--muted);stroke-width:.9;stroke-dasharray:4 3}.p17-ref2{fill:none;stroke:var(--muted);stroke-width:.9;stroke-dasharray:3 2}
.p17-axis{stroke:var(--muted);stroke-width:1;stroke-dasharray:14 3 2 3}
.p17-nut{fill:var(--blue);fill-opacity:.22;stroke:var(--blue);stroke-width:1.2}.p17-nut2{fill:var(--blue);fill-opacity:.18;stroke:var(--blue);stroke-width:1.1}
.p17-bolt{fill:#8b98a9;fill-opacity:.6;stroke:var(--text);stroke-width:1}.p17-boltg{fill:#8b98a9;fill-opacity:.35;stroke:var(--text);stroke-width:1;stroke-dasharray:4 3}
.p17-body{fill:#b08a5a;fill-opacity:.3;stroke:var(--text);stroke-width:1}.p17-hole{fill:var(--card);stroke:var(--muted);stroke-width:1}.p17-hole2{fill:var(--card);stroke:var(--text);stroke-width:1}
.p17-bore{fill:var(--card);stroke:none}.p17-tooth{stroke:var(--muted);stroke-width:.8}
.p17-lvl{stroke:var(--orange);stroke-width:1.6}.p17-dot{fill:var(--text)}
.p17-gauge{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p17-handle{fill:#6e7b8c;stroke:var(--text);stroke-width:1}
.p17-red{fill:var(--red);stroke:var(--text);stroke-width:.8}.p17-redl{fill:none;stroke:var(--red);stroke-width:4}
.p17-leaf{stroke:#8b98a9;stroke-width:6;stroke-linecap:round}.p17-leafp{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p17-light{fill:#ffd23f;stroke:var(--text);stroke-width:.6}
.p17-washer{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p17-hex{fill:#6e7b8c;stroke:var(--text);stroke-width:1}
.p17-num{fill:var(--card);stroke:var(--blue);stroke-width:1.2}.p17-pass{stroke:var(--orange);stroke-width:1.4}.p17-flank{stroke:var(--text);stroke-width:1.4}
</style>'''
