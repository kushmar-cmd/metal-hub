"""Batch 5: bearings, hydraulics and pneumatics, strength of materials.
Imported by build-figs.py (helpers through B). Each tab is one section with drawings and worked examples;
the calculations live in figs.js (CALC['bear-ex'], 'relube-ex', 'pv-ex', 'hertz-ex', 'pascal-ex', 'pipe-ex',
'pneu-ex', 'mohr-ex', 'rod-ex', 'thermal-ex', 'freq-ex')."""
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
def arrow(x1, y1, x2, y2, cls='m-arrow'):
    ang = math.atan2(y2 - y1, x2 - x1); L = 8
    p1 = (x2 - L * math.cos(ang - 0.4), y2 - L * math.sin(ang - 0.4)); p2 = (x2 - L * math.cos(ang + 0.4), y2 - L * math.sin(ang + 0.4))
    head = 'm-arrowhead' if cls == 'm-arrow' else cls + 'h'
    return '<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/><path class="%s" d="M%s,%s L%s,%s L%s,%s Z"/>' % (cls, f(x1), f(y1), f(x2), f(y2), head, f(x2), f(y2), f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1]))
def farrow(x1, y1, x2, y2): return arrow(x1, y1, x2, y2, 'st-f')          # red force arrow
def spring(x1, y1, x2, y2, n=6, w=5):
    """Zigzag spring from (x1,y1) to (x2,y2)."""
    dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy); ux, uy = dx / L, dy / L; nx, ny = -uy, ux
    pts = [(x1, y1)]
    for i in range(1, 2 * n):
        t = i / (2 * n); s = w if i % 2 else -w
        pts.append((x1 + dx * t + nx * s, y1 + dy * t + ny * s))
    pts.append((x2, y2))
    return '<polyline class="hy-spring" points="%s"/>' % ' '.join('%s,%s' % (f(x), f(y)) for x, y in pts)
def hatch(x, y, w, h, step=6):
    """Wall hatching inside a box (lines at 45 degrees, clipped by hand)."""
    o = ['<rect class="st-wall" x="%s" y="%s" width="%s" height="%s"/>' % (f(x), f(y), f(w), f(h))]
    for k in range(-int(h), int(w), step):
        x1, y1, x2, y2 = x + k, y + h, x + k + h, y
        if x1 < x: y1 -= (x - x1); x1 = x
        if x2 > x + w: y2 += (x2 - x - w); x2 = x + w
        if y1 > y and y2 < y + h and x1 < x2:
            o.append('<line class="st-hatch" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(x1), f(y1), f(x2), f(y2)))
    return ''.join(o)
def gear(cx, cy, r, z, m, phase=0.0):
    """Simple gear outline: z trapezoid teeth, module-like height m."""
    pts = []
    for i in range(z):
        a0 = phase + 2 * math.pi * i / z; st = 2 * math.pi / z
        for frac, rr in ((0.0, r - m), (0.18, r - m), (0.32, r + m * 0.8), (0.52, r + m * 0.8), (0.66, r - m)):
            pts.append((cx + rr * math.cos(a0 + frac * st), cy + rr * math.sin(a0 + frac * st)))
    return '<path class="hy-gear" d="M%s Z"/>' % ' L'.join('%s,%s' % (f(x), f(y)) for x, y in pts)


# ================================================================ BEARINGS
def bearing_minis():
    def m(kind):
        R = 'bb-ring'; o = ''
        if kind == 'dg':
            o = '<rect class="%s" x="28" y="6" width="54" height="17"/><rect class="%s" x="28" y="47" width="54" height="17"/><circle class="bb-ball" cx="55" cy="35" r="13"/>' % (R, R)
        elif kind == 'ac':
            o = ('<path class="%s" d="M28,6 H82 V28 H72 V22 H28 Z"/><path class="%s" d="M28,64 H82 V46 H40 V40 H28 Z"/><circle class="bb-ball" cx="55" cy="35" r="13"/>' % (R, R) +
                 '<line class="bb-cl" x1="70" y1="17" x2="40" y2="53"/>')
        elif kind == 'tr':
            o = '<path class="%s" d="M26,6 H84 V15 L26,27 Z"/><path class="%s" d="M26,47 L84,40 V64 H26 Z"/><path class="bb-ball" d="M32,25.8 L80,15.8 L80,40.5 L32,46.3 Z"/>' % (R, R)
        elif kind == 'cr':
            o = '<path class="%s" d="M28,6 H82 V24 H76 V20 H34 V24 H28 Z"/><rect class="%s" x="28" y="48" width="54" height="16"/><rect class="bb-ball" x="38" y="21" width="34" height="27" rx="3"/>' % (R, R)
        elif kind == 'sr':
            o = ('<path class="%s" d="M24,4 H86 V22 Q55,2 24,22 Z"/><path class="%s" d="M24,64 H86 V44 H58 V38 H52 V44 H24 Z"/>' % (R, R) +
                 '<ellipse class="bb-ball" cx="41" cy="30" rx="8" ry="13" transform="rotate(-22 41 30)"/><ellipse class="bb-ball" cx="69" cy="30" rx="8" ry="13" transform="rotate(22 69 30)"/>')
        elif kind == 'nd':
            o = '<rect class="%s" x="12" y="14" width="86" height="9"/><rect class="bb-ball" x="16" y="23" width="78" height="11" rx="4"/><rect class="m-tool3" x="8" y="34" width="94" height="10"/><line class="dg-dash" x1="4" y1="62" x2="106" y2="62"/>' % R
        elif kind == 'th':
            o = ('<rect class="%s" x="34" y="22" width="11" height="44"/><rect class="%s" x="65" y="10" width="11" height="44"/><circle class="bb-ball" cx="55" cy="38" r="11"/>' % (R, R) +
                 arrow(10, 38, 30, 38) + arrow(100, 38, 80, 38) + '<line class="dg-dash" x1="4" y1="68" x2="106" y2="68"/>')
        elif kind == 'pl':
            o = ('<circle class="bb-hous" cx="55" cy="35" r="33"/><circle class="bb-bush" cx="55" cy="35" r="27"/><circle class="m-hole" cx="55" cy="35" r="24"/>'
                 '<circle class="hy-oil" cx="55" cy="35" r="24"/><circle class="m-tool3" cx="57" cy="37.5" r="20.5"/>')
        elif kind == 'sp':
            o = ('<path class="%s" d="M31,6 H79 V29.9 A26,26 0 0,0 31,29.9 Z"/>' % R +
                 '<path class="bb-ball" d="M33,64 V28 A25,25 0 0,1 77,28 V64 Z"/><line class="dg-dash" x1="4" y1="66" x2="106" y2="66"/>'
                 '<path class="m-ang" d="M44,48 A16,16 0 0,1 66,48"/>')
        else:  # linear ball bushing
            o = ('<rect class="m-tool3" x="2" y="42" width="106" height="12"/><path class="bb-hous" d="M24,14 H86 V42 H24 Z M24,54 H86 V62 H24 Z"/>'
                 '<rect class="bb-ring" x="28" y="18" width="54" height="24" rx="3"/>')
            cx1, cx2, yt, yb, r = 38, 72, 27, 39.4, 6.2
            for x in range(38, 73, 6):
                o += '<circle class="bb-ball" cx="%d" cy="%s" r="2.6"/><circle class="bb-ball" cx="%d" cy="%s" r="2.6"/>' % (x, f(yt), x, f(yb))
            for k in range(1, 4):
                t = math.pi / 2 + k * math.pi / 4
                o += '<circle class="bb-ball" cx="%s" cy="%s" r="2.6"/><circle class="bb-ball" cx="%s" cy="%s" r="2.6"/>' % (
                    f(cx1 + r * math.cos(t)), f((yt + yb) / 2 - r * math.sin(t)), f(cx2 - r * math.cos(t)), f((yt + yb) / 2 - r * math.sin(t)))
            o += arrow(40, 8, 70, 8)
        return mini(110, 70, o)
    return grid([
        (m('dg'), T('מסב כדורים בעל חריץ עמוק', 'Deep groove ball bearing'), T('הכדור יושב בחריץ עמוק בשתי הטבעות. נושא עומס רדיאלי וגם עומס צירי מתון לשני הכיוונים, במהירות גבוהה.', 'The ball sits in a deep groove in both rings. Carries radial load and moderate axial load in both directions, at high speed.')),
        (m('ac'), T('מסב כדורים במגע זוויתי', 'Angular contact ball bearing'), T('הקו בין נקודות המגע נטוי (המקווקו), ולכן הוא נושא עומס צירי גדול בכיוון אחד. לרוב מרכיבים שניים בזוג.', 'The line through the contact points is inclined (dashed), so it carries a large axial load in one direction. Usually mounted as a pair.')),
        (m('tr'), T('מסב גלילים חרוטי', 'Tapered roller bearing'), T('מסלולים וגלילים חרוטיים. נושא עומס רדיאלי וצירי גבוה בכיוון אחד, למשל בטבור גלגל.', 'Tapered raceways and rollers. Carries high radial and axial load in one direction, for example in a wheel hub.')),
        (m('cr'), T('מסב גלילים', 'Cylindrical roller bearing'), T('מגע קווי בין הגליל למסלול, ולכן עומס רדיאלי גבוה. בדגם שבלי שפות בטבעת אחת אין נשיאת עומס צירי. הטבעות נפרדות.', 'Line contact between roller and raceway, so high radial load. A design without ribs on one ring carries no axial load. The rings separate.')),
        (m('sr'), T('מסב גלילים מתיישר', 'Spherical roller bearing'), T('שתי שורות גלילים חביתיים, ומסלול כדורי בטבעת החיצונית. עומס רדיאלי גבוה, צירי מתון, ומפצה על אי-יישור של הציר.', 'Two rows of barrel rollers in a spherical outer raceway. High radial load, moderate axial load, and it accepts shaft misalignment.')),
        (m('nd'), T('מסב מחטים', 'Needle roller bearing'), T('גלילים ארוכים ודקים. חתך נמוך מאוד, כשאין מקום לטבעות עבות.', 'Long, thin rollers. A very low section height where there is no room for thick rings.')),
        (m('th'), T('מסב דחף', 'Thrust bearing'), T('שתי דסקיות עם מסלולים, והכדורים ביניהן. נושא עומס צירי בלבד.', 'Two washers with raceways and the balls between them. Carries axial load only.')),
        (m('pl'), T('מסב החלקה', 'Plain bearing'), T('אין גופים מתגלגלים: הציר מחליק בתוך תותב. בסיכה הידרודינמית הציר מתרחק מהמרכז, ושכבת שמן בצורת טריז נושאת אותו.', 'No rolling elements: the shaft slides in a bushing. In hydrodynamic lubrication the shaft runs off-centre and a wedge-shaped oil film carries it.')),
        (m('sp'), T('מסב החלקה כדורי', 'Spherical plain bearing'), T('טבעת פנימית כדורית בתוך טבעת חיצונית קעורה. מאפשר הטיה בשני כיוונים, למשל בעיני חיבור של צילינדרים.', 'A spherical inner ring inside a concave outer ring. Allows tilting in two directions, for example in cylinder eyes.')),
        (m('lb'), T('תותב כדורים ליניארי', 'Linear ball bushing'), T('כדורים שמתגלגלים על ציר מושחז וחוזרים במסלול סגור בתוך התותב. התנועה לאורך הציר מוגבלת רק באורך הציר.', 'Balls roll on a ground shaft and return through a closed track inside the bushing, so travel is limited only by the shaft length.'))])


def clearance_fig():
    o = [svg_open(440, 220, 'bcl', T('מרווח פנימי ועומס מוקדם', 'Internal clearance and preload'))]
    # left: radial clearance, enlarged half section
    o.append('<rect class="bb-ring" x="30" y="30" width="150" height="38"/><rect class="bb-ring" x="30" y="136" width="150" height="38"/>')
    o.append('<circle class="bb-ball" cx="105" cy="112" r="30"/>')
    o.append('<line class="m-dim" x1="105" y1="68" x2="105" y2="82"/>')
    o.append(text(112, 80, T('מרווח', 'gap'), 'dg-name'))
    o.append(text(105, 22, T('מרווח רדיאלי', 'radial clearance'), 'dg-lab', 'middle'))
    o.append(text(105, 208, T('טבעת פנימית', 'inner ring'), 'dg-ax', 'middle'))
    # right: back-to-back pair under preload
    def acb(x0, flip):
        s = -1 if flip else 1; xm = x0 + 45
        r = ['<rect class="bb-ring" x="%d" y="30" width="90" height="42"/>' % x0, '<rect class="bb-ring" x="%d" y="136" width="90" height="42"/>' % x0,
             '<circle class="bb-ball" cx="%d" cy="104" r="33"/>' % xm]
        dx, dy = 32 * math.sin(math.radians(40)) * s, 32 * math.cos(math.radians(40))
        r.append('<line class="bb-cl" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(xm - dx), f(104 - dy), f(xm + dx), f(104 + dy)))
        return ''.join(r)
    o.append(acb(240, True)); o.append(acb(330, False))
    o.append(arrow(220, 162, 238, 162)); o.append(arrow(440, 162, 422, 162))
    o.append(text(330, 22, T('זוג גב אל גב עם עומס מוקדם', 'back-to-back pair, preloaded'), 'dg-lab', 'middle'))
    o.append(text(330, 208, T('הטבעות הפנימיות מהודקות: אין מרווח', 'inner rings clamped: no clearance'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def seals_fig():
    o = [svg_open(440, 170, 'bsl', T('מסב פתוח, מגן מתכת ואטם מגע', 'Open bearing, metal shield and contact seal'))]
    labels = [T('פתוח', 'Open'), T('מגן מתכת ⁦Z⁩', 'Metal shield Z'), T('אטם גומי במגע', 'Rubber contact seal')]
    for i in range(3):
        x0 = 20 + i * 145
        o.append('<rect class="bb-ring" x="%d" y="20" width="110" height="28"/><rect class="bb-ring" x="%d" y="104" width="110" height="28"/>' % (x0, x0))
        o.append('<circle class="bb-ball" cx="%d" cy="76" r="24"/>' % (x0 + 50))
        if i == 1:   # shield pressed in outer ring, gap to inner ring
            o.append('<rect class="bb-shield" x="%d" y="48" width="5" height="52"/>' % (x0 + 92))
            o.append(text(x0 + 101, 100, T('מרווח', 'gap'), 'dg-ax'))
        if i == 2:   # rubber seal with lip touching inner ring
            o.append('<path class="bb-seal" d="M%d,48 H%d V96 L%d,104 L%d,104 L%d,96 V48 Z"/>' % (x0 + 90, x0 + 98, x0 + 103, x0 + 93, x0 + 90))
            o.append(text(x0 + 104, 118, T('שפה', 'lip'), 'dg-ax'))
        o.append(text(x0 + 55, 158, labels[i], 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def fits_fig():
    o = [svg_open(440, 230, 'bft', T('עומס מסתובב על הטבעת הפנימית וזחילה', 'Rotating inner-ring load and creep'))]
    cx, cy = 110, 118
    o.append('<circle class="bb-hous" cx="%d" cy="%d" r="84"/>' % (cx, cy))
    o.append('<circle class="bb-ring" cx="%d" cy="%d" r="70"/><circle class="m-hole" cx="%d" cy="%d" r="60"/>' % (cx, cy, cx, cy))
    for k in range(10):
        t = 2 * math.pi * k / 10
        o.append('<circle class="bb-ball" cx="%s" cy="%s" r="9"/>' % (f(cx + 51 * math.cos(t)), f(cy + 51 * math.sin(t))))
    o.append('<circle class="bb-ring" cx="%d" cy="%d" r="42"/><circle class="m-tool3" cx="%d" cy="%d" r="30"/>' % (cx, cy, cx, cy))
    o.append(farrow(cx, cy - 4, cx, cy + 26))
    o.append('<path class="m-ang" d="M%d,%d A20,20 0 1,1 %d,%d" fill="none"/>' % (cx + 14, cy - 14, cx + 18, cy + 8))
    o.append(arrow(cx + 19, cy + 3, cx + 17, cy + 9))
    o.append(text(cx, 20, T('הציר מסתובב, העומס קבוע לכיוון מטה', 'shaft rotates, load always points down'), 'dg-lab', 'middle'))
    o.append(text(cx, 222, T('טבעת פנימית: בלחץ. טבעת חיצונית: חופשית', 'inner ring: tight fit. outer ring: loose'), 'dg-ax', 'middle'))
    # creep: loose inner ring rolling round the shaft
    x0, y0 = 330, 118
    o.append('<circle class="bb-ring" cx="%d" cy="%d" r="52"/><circle class="m-hole" cx="%d" cy="%d" r="38"/>' % (x0, y0, x0, y0))
    o.append('<circle class="m-tool3" cx="%d" cy="%d" r="33"/>' % (x0, y0 + 5))
    for k in range(-3, 4):
        t = math.pi / 2 + k * 0.28
        o.append('<line class="bb-wear" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(x0 + 30 * math.cos(t)), f(y0 + 5 + 30 * math.sin(t)), f(x0 + 35 * math.cos(t)), f(y0 + 5 + 35 * math.sin(t))))
    o.append('<path class="m-ang" d="M%d,%d A64,64 0 0,1 %d,%d" fill="none"/>' % (x0 - 45, y0 - 45, x0 + 45, y0 - 45))
    o.append(arrow(x0 + 40, y0 - 49, x0 + 46, y0 - 44))
    o.append(text(x0, 34, T('זחילה: הטבעת מתגלגלת לאט על הציר', 'creep: the ring rolls round the shaft'), 'dg-lab', 'middle'))
    o.append(text(x0, 222, T('שחיקה ושריטות במושב', 'wear and scoring on the seat'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def hertz_fig():
    o = [svg_open(440, 220, 'hz', T('מגע הרץ בין כדור למשטח', 'Hertz contact of a ball on a flat'))]
    cx, R, ysurf, aa = 220, 60, 120, 30
    o.append('<rect class="m-work" x="20" y="%d" width="400" height="78"/>' % ysurf)
    # ball flattened over the contact width
    h = R - math.sqrt(R * R - aa * aa)
    o.append('<path class="bb-ball" d="M%s,%d A%d,%d 0 1,1 %s,%d Z"/>' % (f(cx - aa), ysurf, R, R, f(cx + aa), ysurf))
    o.append(farrow(cx, 26, cx, 56))
    o.append(text(cx + 8, 44, 'F', 'dg-name'))
    # pressure semi-ellipse in the body
    o.append('<path class="hz-p" d="M%d,%d A%d,46 0 0,0 %d,%d Z"/>' % (cx - aa, ysurf, aa, cx + aa, ysurf))
    o.append('<line class="m-dim" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (cx - aa, ysurf - 6, cx + aa, ysurf - 6))
    o.append(text(cx, ysurf - 10, '2a', 'dg-name', 'middle'))
    o.append(text(cx + aa + 6, ysurf + 30, T('לחץ מרבי ⁦p0⁩ במרכז', 'peak pressure p0 at the centre'), 'dg-lab'))
    zt = ysurf + 0.48 * aa
    o.append('<circle class="hz-tau" cx="%d" cy="%s" r="5"/>' % (cx, f(zt)))
    o.append('<line class="m-lead" x1="%d" y1="%s" x2="%d" y2="%s"/>' % (cx - 6, f(zt), cx - aa - 14, f(zt + 22)))
    o.append(text(cx - aa - 18, zt + 26, T('גזירה מרבית: עומק ⁦0.48a⁩', 'max shear at depth 0.48a'), 'dg-lab', 'end'))
    o.append(text(cx, 214, T('השרטוט מוגדל מאוד: בפועל ⁦a⁩ הוא חלק קטן ממילימטר', 'greatly enlarged: in reality a is a fraction of a millimetre'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def damage_minis():
    def m(kind):
        if kind == 'fb':
            o = '<rect class="bb-ring" x="4" y="22" width="102" height="26" rx="3"/>'
            for x in range(14, 100, 17):
                o += '<ellipse class="bb-mark" cx="%d" cy="35" rx="4" ry="8"/>' % x
            o += '<path class="m-ang" d="M20,60 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6" fill="none"/>'
        elif kind == 'gl':
            o = ('<rect class="m-tool3" x="6" y="8" width="98" height="22"/><rect class="m-work" x="6" y="40" width="98" height="22"/>'
                 '<path class="bb-gall" d="M30,30 q4,6 9,0 Z M58,40 q5,-7 10,0 Z M80,30 q3,5 7,0 Z"/>' + arrow(30, 4, 70, 4))
        else:
            o = ('<rect class="m-work" x="4" y="44" width="102" height="16"/><rect class="m-tool3" x="40" y="14" width="30" height="30"/>' +
                 farrow(55, 0, 55, 12) + arrow(74, 30, 98, 30) + '<line class="bb-cl" x1="20" y1="44" x2="90" y2="44"/>')
        return mini(110, 66, o)
    return grid([
        (m('fb'), T('ברינלינג מדומה', 'False brinelling'), T('רטט קטן כשהמסב לא מסתובב, למשל בהובלה, דוחק את הסיכה מנקודות המגע. נוצרים סימנים במרחק של פסיעת הכדורים, שנראים כמו שקעים מעומס.', 'Small vibration while the bearing is not turning, for example in transport, squeezes the lubricant out of the contacts. Marks form at the ball spacing that look like dents from overload.')),
        (m('gl'), T('היתפסות', 'Galling'), T('שחיקה מהידבקות בין משטחים מחליקים: חומר נתלש ממשטח אחד ונדבק בשני. נפוצה בנירוסטה על נירוסטה ובהברגות.', 'Adhesive wear between sliding surfaces: material is torn from one surface and sticks to the other. Common with stainless on stainless and on threads.')),
        (m('fr'), T('מקדם חיכוך', 'Coefficient of friction'), T('כוח החיכוך שווה לכוח הנורמלי כפול ⁦μ⁩. החיכוך הסטטי, לפני תחילת התנועה, גדול בדרך כלל מהחיכוך בזמן התנועה.', 'The friction force equals the normal force times μ. Static friction, before motion starts, is usually larger than friction during motion.'))])


def stribeck_fig():
    o = [svg_open(440, 236, 'stb', T('עקומת שטריבק: משטרי סיכה', 'Stribeck curve: lubrication regimes'))]
    x0, y0, x1, y1 = 50, 170, 420, 24
    o.append('<line class="dg-frame" x1="%d" y1="%d" x2="%d" y2="%d"/><line class="dg-frame" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (x0, y0, x1, y0, x0, y0, x0, y1))
    o.append(text(x1, y0 + 16, T('⁦η·N/P⁩ (מספר הרסי)', 'η·N/P (Hersey number)'), 'dg-ax', 'end'))
    o.append(text(x0 - 6, y1 + 6, 'μ', 'dg-name', 'end'))
    pts = []
    for i in range(0, 101):
        t = i / 100; x = x0 + t * (x1 - x0)
        mu = 0.12 / (1 + math.exp((t - 0.28) * 22)) + 0.012 + 0.07 * max(0, t - 0.35) ** 1.3
        pts.append((x, y0 - mu * 900))
    o.append('<path class="m-curve" d="M%s"/>' % ' L'.join('%s,%s' % (f(x), f(y)) for x, y in pts))
    for xx in (x0 + 0.2 * (x1 - x0), x0 + 0.42 * (x1 - x0)):
        o.append('<line class="dg-dash" x1="%s" y1="%d" x2="%s" y2="%d"/>' % (f(xx), y0, f(xx), y1))
    o.append(text(x0 + 0.1 * (x1 - x0), 40, T('גבולי', 'boundary'), 'dg-lab', 'middle'))
    o.append(text(x0 + 0.31 * (x1 - x0), 40, T('מעורב', 'mixed'), 'dg-lab', 'middle'))
    o.append(text(x0 + 0.71 * (x1 - x0), 40, T('הידרודינמי', 'hydrodynamic'), 'dg-lab', 'middle'))
    def surf(xc, gap):   # two rough bodies with an oil film between them; gap < 0 means the asperities touch
        xc = int(xc); xs = list(range(xc - 32, xc + 41, 6)); yt, yb = 200, 200 + 10 + gap
        top = ['%d,%d' % (x, yt + (5 if i % 2 else 0)) for i, x in enumerate(xs)]
        bot = ['%d,%d' % (x, yb - (5 if i % 2 else 0)) for i, x in enumerate(xs)]
        return ('<rect class="hy-oil" x="%d" y="%d" width="72" height="%d"/>' % (xc - 32, yt, max(yb - yt, 2)) +
                '<polygon class="m-tool3" points="%d,188 %s %d,188"/>' % (xs[0], ' '.join(top), xs[-1]) +
                '<polygon class="m-work" points="%d,%d %s %d,%d"/>' % (xs[0], yb + 12, ' '.join(bot), xs[-1], yb + 12))
    o.append(surf(x0 + 0.1 * (x1 - x0), -5)); o.append(surf(x0 + 0.31 * (x1 - x0), -1)); o.append(surf(x0 + 0.71 * (x1 - x0), 6))
    o.append('</svg>')
    return ''.join(o)


def tribo_fig():
    o = [svg_open(440, 190, 'tri', T('מד חיכוך ושחיקה: פין על דיסק', 'Tribometer: pin on disc'))]
    o.append('<ellipse class="m-work" cx="220" cy="130" rx="170" ry="40"/><ellipse class="bb-track" cx="220" cy="130" rx="110" ry="26"/>')
    o.append('<rect class="m-tool3" x="318" y="60" width="16" height="76"/>')
    o.append('<rect class="bb-ring" x="300" y="44" width="52" height="16"/>')
    o.append(farrow(326, 6, 326, 40)); o.append(text(334, 20, T('עומס ⁦W⁩', 'load W'), 'dg-lab'))
    o.append('<rect class="bb-cell" x="352" y="48" width="40" height="10"/>'); o.append(text(396, 56, T('מד כוח', 'load cell'), 'dg-ax'))
    o.append('<path class="m-ang" d="M90,160 A150,34 0 0,0 300,166" fill="none"/>'); o.append(arrow(292, 167, 300, 166))
    o.append(text(220, 184, T('הדיסק מסתובב; מסלול השחיקה במעגל', 'the disc turns; the wear track is a circle'), 'dg-ax', 'middle'))
    o.append(text(110, 84, T('מסלול שחיקה', 'wear track'), 'dg-lab', 'middle'))
    o.append(text(60, 40, 'μ = F / W', 'dg-name'))
    o.append('</svg>')
    return ''.join(o)


def bearings_tab():
    h = ['<div id="bear-figs" class="bear-sec"><div class="dg-col">']
    h.append(card(T('סוגי מסבים בחתך', 'Bearing types in section'), bearing_minis() +
        src(a('https://www.nsk.com/am-en/tools-resources/knowledge-center/bearing-abcs/types-of-rolling-bearings/', 'NSK, ⁦Types of Rolling Bearings⁩') + ' ו-' + a('https://www.nsk.com/content/dam/nsk/am/en_us/documents/bearings-americas/TI%20%20Bearing%20Designs%20and%20Construction.pdf', 'NSK, ⁦Bearing Designs and Construction⁩') + '; מסב החלקה וסיכה הידרודינמית לפי ' + a('https://en.wikipedia.org/wiki/Plain_bearing', 'ויקיפדיה, ⁦Plain bearing⁩') + ' ו-' + a('https://en.wikipedia.org/wiki/Lubricating', 'ויקיפדיה, ⁦Lubrication⁩') + '; מסב כדורי לפי ' + a('https://en.wikipedia.org/wiki/Spherical_bearing', 'ויקיפדיה, ⁦Spherical bearing⁩') + '; תותב ליניארי לפי ' + a('https://en.wikipedia.org/wiki/Linear-motion_bearing', 'ויקיפדיה, ⁦Linear-motion bearing⁩') + '. השרטוטים סכמטיים.',
            a('https://www.nsk.com/am-en/tools-resources/knowledge-center/bearing-abcs/types-of-rolling-bearings/', 'NSK, Types of Rolling Bearings') + ' and ' + a('https://www.nsk.com/content/dam/nsk/am/en_us/documents/bearings-americas/TI%20%20Bearing%20Designs%20and%20Construction.pdf', 'NSK, Bearing Designs and Construction') + '; plain bearings and hydrodynamic lubrication per ' + a('https://en.wikipedia.org/wiki/Plain_bearing', 'Wikipedia, Plain bearing') + ' and ' + a('https://en.wikipedia.org/wiki/Lubricating', 'Wikipedia, Lubrication') + '; spherical bearings per ' + a('https://en.wikipedia.org/wiki/Spherical_bearing', 'Wikipedia, Spherical bearing') + '; linear bushings per ' + a('https://en.wikipedia.org/wiki/Linear-motion_bearing', 'Wikipedia, Linear-motion bearing') + '. The drawings are schematic.')))
    h.append(card(T('מרווח פנימי ועומס מוקדם', 'Internal clearance and preload'), clearance_fig() +
        p('מרווח פנימי הוא המרחק שטבעת אחת יכולה לזוז ביחס לשנייה במסב שעוד לא הורכב. מושב בלחץ מרחיב את הטבעת הפנימית ומכווץ את החיצונית, והפרש טמפרטורה בין הטבעות מקטין עוד את המרווח. לכן בוחרים מחלקת מרווח גדולה מהרגילה (⁦C3⁩) כשיש לחץ גדול או חום.', 'Internal clearance is how far one ring can move relative to the other in a bearing that is not yet mounted. An interference fit expands the inner ring and shrinks the outer one, and a temperature difference between the rings reduces the clearance further. That is why a larger clearance class (C3) is chosen with heavy interference or heat.') +
        p('עומס מוקדם הוא מרווח שלילי: מהדקים את הטבעות זו כלפי זו, בדרך כלל בזוג מסבים במגע זוויתי. המסב קשיח ומדויק יותר, אבל החיכוך והחום עולים מהר.', 'Preload is negative clearance: the rings are clamped towards each other, usually in a pair of angular contact bearings. The bearing becomes stiffer and more accurate, but friction and heat rise quickly.') +
        src('הגדרת המרווח והקטנתו במושב בלחץ לפי ' + a('https://www.nsk.com/content/dam/nsk/am/en_us/documents/bearings-americas/TI%20Internal%20Clearance.pdf', 'NSK, ⁦Internal Clearance⁩') + '; הקטנה מהפרש טמפרטורה לפי ' + a('https://eshop.ntn-snr.com/en/operating_clearance_calculation', 'NTN-SNR') + '; השפעת המרווח והעומס המוקדם על החיכוך לפי ' + a('https://cdn.skfmediahub.skf.com/api/public/0901d196802dc2c6/pdf_preview_medium/0901d196802dc2c6_pdf_preview_medium.pdf', 'SKF') + '.',
            'the clearance definition and its reduction by an interference fit per ' + a('https://www.nsk.com/content/dam/nsk/am/en_us/documents/bearings-americas/TI%20Internal%20Clearance.pdf', 'NSK, Internal Clearance') + '; the reduction from a temperature difference per ' + a('https://eshop.ntn-snr.com/en/operating_clearance_calculation', 'NTN-SNR') + '; the effect of clearance and preload on friction per ' + a('https://cdn.skfmediahub.skf.com/api/public/0901d196802dc2c6/pdf_preview_medium/0901d196802dc2c6_pdf_preview_medium.pdf', 'SKF') + '.')))
    h.append(card(T('מגינים ואטמים', 'Shields and seals'), seals_fig() +
        p('מגן מתכת (⁦Z⁩) לחוץ בטבעת החיצונית ומשאיר מרווח קטן מהטבעת הפנימית: חיכוך נמוך ומהירות גבוהה, אבל הגנה חלשה מאבק ומים. אטם גומי במגע (⁦RS⁩) נוגע בטבעת הפנימית בשפה: אוטם טוב יותר, עם יותר חיכוך. ⁦2Z⁩ ו-⁦2RS⁩ פירושם בשני הצדדים.', 'A metal shield (Z) is pressed into the outer ring and leaves a small gap to the inner ring: low friction and high speed, but weak protection from dust and water. A rubber contact seal (RS) touches the inner ring with a lip: better sealing, more friction. 2Z and 2RS mean both sides.') +
        src('סוגי האיטום ⁦Z⁩, ⁦RZ⁩ ואטמי מגע לפי ' + a('https://evolution.skf.com/us/added-versatility-as-use-of-rsh-heavy-duty-seals-is-extended/', 'SKF Evolution') + '; השוואת חיכוך ואיטום לפי ' + a('https://www.skf.com/binaries/pub12/Images/SKF%20Explorer%20deep%20groove%20ball%20bearings%20with%20RSL%20and%20RSH%20seals_6270%20EN_tcm_12-179206.pdf', 'SKF, אטמי ⁦RSL⁩ ו-⁦RSH⁩') + '. הסיומות משתנות בין יצרנים.',
            'Z, RZ and contact seals per ' + a('https://evolution.skf.com/us/added-versatility-as-use-of-rsh-heavy-duty-seals-is-extended/', 'SKF Evolution') + '; the friction and sealing comparison per ' + a('https://www.skf.com/binaries/pub12/Images/SKF%20Explorer%20deep%20groove%20ball%20bearings%20with%20RSL%20and%20RSH%20seals_6270%20EN_tcm_12-179206.pdf', 'SKF, RSL and RSH seals') + '. Suffixes differ between makers.')))
    h.append(card(T('התאמות מסב וזחילת טבעת', 'Bearing fits and ring creep'), fits_fig() +
        p('הכלל: הטבעת שהעומס מסתובב ביחס אליה מקבלת מושב בלחץ, והטבעת שהעומס עומד ביחס אליה יכולה לקבל מושב חופשי. במנוע חשמלי הציר מסתובב והעומס קבוע, ולכן הטבעת הפנימית בלחץ.', 'The rule: the ring that the load rotates relative to gets a tight fit, and the ring the load is stationary relative to can have a loose fit. In an electric motor the shaft turns and the load is fixed, so the inner ring is tight.') +
        p('כשהלחץ קטן מדי, הטבעת זוחלת: היא מתגלגלת לאט סביב הציר, שוחקת את המושב ומגדילה את המרווח.', 'When the interference is too small the ring creeps: it slowly rolls round the shaft, wears the seat and opens up the clearance.') +
        src('טבלת העומס וההתאמה לפי ' + a('https://nsk.com/content/dam/nsk/eu/en_gb/documents/P_TI-0001_EN.pdf', 'NSK, ⁦TI/E/0001⁩') + '; זחילה לפי ' + a('https://www.nsk.com/am-en/tools-resources/knowledge-center/bearing-abcs/fits-and-internal-clearance/', 'NSK, ⁦Fits and Internal Clearance⁩') + '. ערכי ⁦k5⁩, ⁦H7⁩ ודומיהם: בלשונית "הרכבה ומושבים".',
            'the load and fit table per ' + a('https://nsk.com/content/dam/nsk/eu/en_gb/documents/P_TI-0001_EN.pdf', 'NSK, TI/E/0001') + '; creep per ' + a('https://www.nsk.com/am-en/tools-resources/knowledge-center/bearing-abcs/fits-and-internal-clearance/', 'NSK, Fits and Internal Clearance') + '. k5, H7 and similar values: in the "Mounting & Fits" tab.')))
    h.append(card(T('מאמץ מגע הרץ', 'Hertz contact stress'), hertz_fig() +
        p('כדור שנלחץ על משטח לא נוגע בנקודה אלא בעיגול קטן ברדיוס ⁦a⁩. הלחץ בו מתפלג כחצי אליפסה, ושיא הלחץ ⁦p0⁩ גדול פי ⁦1.5⁩ מהממוצע. מאמץ הגזירה המרבי נמצא מתחת לפני השטח, ושם מתחילים סדקי עייפות שגורמים לקילוף.', 'A ball pressed on a flat touches not at a point but over a small circle of radius a. The pressure is a half-ellipse, and its peak p0 is 1.5 times the mean. The maximum shear stress lies below the surface, where the fatigue cracks that lead to spalling start.')))
    h.append('<div class="machine-card" data-fig="hertz-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מגע כדור על משטח', 'Worked example: ball on a flat') + '</div>' +
             '<div class="ex-in"><label>' + T('קוטר הכדור (מ"מ)', 'Ball diameter (mm)') + '<input data-ex="d" type="number" value="10" step="0.5" min="0.1" inputmode="decimal"></label>' +
             '<label>' + T('כוח ⁦F⁩ (ניוטון)', 'Force F (N)') + '<input data-ex="f" type="number" value="1000" step="50" min="1" inputmode="decimal"></label>' +
             '<label>' + T('מודול ⁦E⁩ (ג׳יגה-פסקל)', 'Modulus E (GPa)') + '<input data-ex="e" type="number" value="210" step="5" min="1" inputmode="decimal"></label>' +
             '<label>' + T('מקדם פואסון ⁦ν⁩', 'Poisson ratio ν') + '<input data-ex="nu" type="number" value="0.3" step="0.01" min="0" max="0.49" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦1/E* = (1−ν1²)/E1 + (1−ν2²)/E2⁩, ⁦a = (3FR/4E*)^(1/3)⁩ ו-⁦p0 = 3F/(2πa²)⁩ לפי ' + a('https://wp.optics.arizona.edu/optomech/wp-content/uploads/sites/53/2016/12/Tutorial_Taylor_Brian.pdf', 'University of Arizona, ⁦Hertz contact⁩') + '; עומק הגזירה המרבית ⁦0.48a⁩ לפי ' + a('https://highered.mheducation.com/sites/dl/free/0071311130/365764/Ch03_Section19_Hertz_Contact_Stresses.pdf', 'Budynas & Nisbett') + '; ⁦τmax ≈ 0.3·p0⁩ לפי ' + a('https://www.andrew.cmu.edu/course/24-261/miscel/contactstresses.pdf', 'Carnegie Mellon') + '. שני הגופים מאותו חומר; הערכים בדוגמה הם ערכי הדגמה לפלדה.',
                 '1/E* = (1−ν1²)/E1 + (1−ν2²)/E2, a = (3FR/4E*)^(1/3) and p0 = 3F/(2πa²) per ' + a('https://wp.optics.arizona.edu/optomech/wp-content/uploads/sites/53/2016/12/Tutorial_Taylor_Brian.pdf', 'University of Arizona, Hertz contact') + '; the 0.48a depth of maximum shear per ' + a('https://highered.mheducation.com/sites/dl/free/0071311130/365764/Ch03_Section19_Hertz_Contact_Stresses.pdf', 'Budynas & Nisbett') + '; τmax ≈ 0.3·p0 per ' + a('https://www.andrew.cmu.edu/course/24-261/miscel/contactstresses.pdf', 'Carnegie Mellon') + '. Both bodies of the same material; the values are steel demo values.') + '</div>')
    h.append(card(T('נזקים, חיכוך וסיכה', 'Damage, friction and lubrication'), damage_minis() + stribeck_fig() +
        p('עקומת שטריבק מראה את מקדם החיכוך כפונקציה של צמיגות כפול מהירות חלקי עומס. בסיכה גבולית פסגות החספוס נוגעות והחיכוך גבוה; במשטר המעורב חלק מהעומס נישא על שכבת השמן; במשטר ההידרודינמי שכבת השמן מפרידה לגמרי, והחיכוך עולה לאט עם המהירות בגלל הצמיגות.', 'The Stribeck curve shows the friction coefficient against viscosity times speed over load. In boundary lubrication the asperities touch and friction is high; in the mixed regime part of the load rides on the oil film; in the hydrodynamic regime the film separates the surfaces fully, and friction rises slowly with speed because of viscosity.') +
        src(a('https://en.wikipedia.org/wiki/Stribeck_curve', 'ויקיפדיה, ⁦Stribeck curve⁩') + '; ' + a('https://en.wikipedia.org/wiki/False_brinelling', 'ויקיפדיה, ⁦False brinelling⁩') + '; ' + a('https://en.wikipedia.org/wiki/Galling', 'ויקיפדיה, ⁦Galling⁩') + '. העקומה סכמטית, בלי מספרים.',
            a('https://en.wikipedia.org/wiki/Stribeck_curve', 'Wikipedia, Stribeck curve') + '; ' + a('https://en.wikipedia.org/wiki/False_brinelling', 'Wikipedia, False brinelling') + '; ' + a('https://en.wikipedia.org/wiki/Galling', 'Wikipedia, Galling') + '. The curve is schematic, without numbers.')))
    h.append(card(T('מד חיכוך ושחיקה', 'Tribometer'), tribo_fig() +
        p('בבדיקת פין על דיסק לוחצים פין בעומס ידוע על דיסק מסתובב. מד כוח מודד את כוח החיכוך, וממנו מקבלים את מקדם החיכוך. אחרי הבדיקה מודדים כמה חומר נשחק מהפין ומהמסלול.', 'In a pin-on-disc test a pin is pressed with a known load on a rotating disc. A load cell measures the friction force, which gives the friction coefficient. After the test, the wear of the pin and of the track is measured.') +
        src(a('https://store.astm.org/g0099-23.html', '⁦ASTM G99⁩') + '. הבדיקה מדרגת זוגות חומרים זה מול זה, ולא חוזה שחיקה בתנאי שירות אחרים.', a('https://store.astm.org/g0099-23.html', 'ASTM G99') + '. The test ranks material pairs against each other; it does not predict wear under other service conditions.')))
    # worked example: bearing check of 7205 BECBP
    h.append('<div class="machine-card" data-fig="bear-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: בדיקת מסב ⁦7205 BECBP⁩', 'Worked example: checking a 7205 BECBP bearing') + '</div>' +
             p('מסב כדורים במגע זוויתי ⁦40°⁩, מותקן לבד. נתוני הקטלוג: ⁦C = 15.6⁩ קילו-ניוטון, ⁦C0 = 10⁩ קילו-ניוטון, קדח ⁦25⁩ מ"מ, קוטר חיצוני ⁦52⁩ מ"מ. מכניסים עומסים ומהירות.', 'A 40° angular contact ball bearing, mounted singly. Catalogue data: C = 15.6 kN, C0 = 10 kN, bore 25 mm, outside diameter 52 mm. Enter the loads and speed.') +
             '<div class="ex-in"><label>' + T('עומס רדיאלי ⁦Fr⁩ (ניוטון)', 'Radial load Fr (N)') + '<input data-ex="fr" type="number" value="2000" step="100" min="1" inputmode="decimal"></label>' +
             '<label>' + T('עומס צירי ⁦Fa⁩ (ניוטון)', 'Axial load Fa (N)') + '<input data-ex="fa" type="number" value="2500" step="100" min="0" inputmode="decimal"></label>' +
             '<label>' + T('מהירות (סל"ד)', 'Speed (rpm)') + '<input data-ex="n" type="number" value="1500" step="100" min="1" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦C⁩ ו-⁦C0⁩ לפי ' + a('https://uk.rs-online.com/web/p/ball-bearings/1959561', 'RS Online, ⁦SKF 7205 BECBP⁩') + '; ⁦P = Fr⁩ עד ⁦Fa/Fr = 1.14⁩ ומעליו ⁦P = 0.35·Fr + 0.57·Fa⁩ לפי ' + a('https://baa.vn/document/7-series-skf-vong-bi-cau-tiep-xuc-goc-4597-catalog1.pdf', 'קטלוג ⁦SKF⁩ למסבים במגע זוויתי') + '; ⁦P0 = 0.5·Fr + 0.26·Fa⁩ לפי ' + a('https://www.kinex.sk/products/single-row-angular-contact-ball-bearings/', 'KINEX') + ', ולא פחות מ-⁦Fr⁩ לפי ' + a('https://www.monotaro.id/media/documents/Single%20Row%20Angular%20Contact%20Ball%20Bearings.pdf', 'NSK') + '; ⁦L10 = (C/P)³⁩ לפי ⁦ISO 281⁩ (בלשונית "חיי מסב"). במסב יחיד העומס הצירי ⁦Fa⁩ כולל גם את הכוח הצירי שהעומס הרדיאלי יוצר במגע הזוויתי.',
                 'C and C0 per ' + a('https://uk.rs-online.com/web/p/ball-bearings/1959561', 'RS Online, SKF 7205 BECBP') + '; P = Fr up to Fa/Fr = 1.14 and P = 0.35·Fr + 0.57·Fa above it per the ' + a('https://baa.vn/document/7-series-skf-vong-bi-cau-tiep-xuc-goc-4597-catalog1.pdf', 'SKF angular contact catalogue') + '; P0 = 0.5·Fr + 0.26·Fa per ' + a('https://www.kinex.sk/products/single-row-angular-contact-ball-bearings/', 'KINEX') + ', and not less than Fr per ' + a('https://www.monotaro.id/media/documents/Single%20Row%20Angular%20Contact%20Ball%20Bearings.pdf', 'NSK') + '; L10 = (C/P)³ per ISO 281 (in the "Bearing life" tab). In a single bearing Fa also includes the axial force that the radial load induces through the contact angle.') + '</div>')
    temps = [('1', T('עד ⁦65°C⁩', 'up to 65 °C')), ('0.5', T('⁦65⁩ עד ⁦80°C⁩', '65 to 80 °C')), ('0.2', T('⁦80⁩ עד ⁦93°C⁩', '80 to 93 °C')), ('0.1', T('מעל ⁦93°C⁩', 'above 93 °C'))]
    conts = [('1', T('אבק קל, לא שוחק', 'light, non-abrasive dust')), ('0.7', T('אבק כבד, לא שוחק', 'heavy, non-abrasive dust')), ('0.4', T('אבק שוחק קל', 'light abrasive dust')), ('0.2', T('אבק שוחק כבד', 'heavy abrasive dust'))]
    poss = [('1', T('ציר אופקי', 'horizontal shaft')), ('0.5', T('ציר בזווית ⁦45°⁩', 'shaft at 45°')), ('0.3', T('ציר אנכי', 'vertical shaft'))]
    typs = [('1', T('כדורים', 'ball')), ('0.5', T('גלילים או מחטים', 'cylindrical or needle roller')), ('0.1', T('גלילים חרוטיים או מתיישרים', 'tapered or spherical roller'))]
    def opts(lst): return ''.join('<option value="%s">%s</option>' % kv for kv in lst)
    h.append('<div class="machine-card" data-fig="relube-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מרווח חידוש גריז', 'Worked example: regreasing interval') + '</div>' +
             p('הגריז מתבלה עם הזמן, ולכן מחדשים אותו לפני שהוא מפסיק לסוך. הנוסחה נותנת מרווח בסיס לפי המהירות והקדח, ומכפילים אותו במקדמי התנאים.', 'Grease ages, so it is renewed before it stops lubricating. The formula gives a base interval from speed and bore, which is then multiplied by the condition factors.') +
             '<div class="ex-in"><label>' + T('מהירות ⁦n⁩ (סל"ד)', 'Speed n (rpm)') + '<input data-ex="n" type="number" value="1500" step="100" min="1" inputmode="decimal"></label>' +
             '<label>' + T('קוטר קדח ⁦d⁩ (מ"מ)', 'Bore d (mm)') + '<input data-ex="d" type="number" value="50" step="5" min="1" inputmode="decimal"></label>' +
             '<label>' + T('טמפרטורת הבית', 'Housing temperature') + '<select data-ex="ft">' + opts(temps) + '</select></label>' +
             '<label>' + T('לכלוך', 'Contamination') + '<select data-ex="fc">' + opts(conts) + '</select></label>' +
             '<label>' + T('מנח', 'Position') + '<select data-ex="fp">' + opts(poss) + '</select></label>' +
             '<label>' + T('סוג המסב', 'Bearing type') + '<select data-ex="fb">' + opts(typs) + '</select></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦T = K·(14,000,000/(n·√d) − 4·d)⁩ שעות לפי ' + a('https://www.e-digitaleditions.com/i/847153/14', '⁦Machinery Lubrication⁩') + '; מקדמי הטמפרטורה, הלכלוך, המנח וסוג המסב לפי ' + a('https://nxtbook.com/atp/MaintenanceTechnology/M/index.php?startid=32', '⁦Maintenance Technology⁩') + ' (יש גם מקדמי לחות ורטט, כאן ⁦1⁩); מרווח של יותר מ-⁦30,000⁩ שעות לא מומלץ לפי ' + a('https://cdn.skfmediahub.skf.com/api/public/0901d1968033a3ee/pdf_preview_medium/0901d1968033a3ee_pdf_preview_medium.pdf', 'SKF') + '. זו הערכה; הנחיית יצרן המסב והגריז קודמת.',
                 'T = K·(14,000,000/(n·√d) − 4·d) hours per ' + a('https://www.e-digitaleditions.com/i/847153/14', 'Machinery Lubrication') + '; the temperature, contamination, position and bearing-type factors per ' + a('https://nxtbook.com/atp/MaintenanceTechnology/M/index.php?startid=32', 'Maintenance Technology') + ' (moisture and vibration factors also exist, here 1); intervals over 30,000 hours are not advised per ' + a('https://cdn.skfmediahub.skf.com/api/public/0901d1968033a3ee/pdf_preview_medium/0901d1968033a3ee_pdf_preview_medium.pdf', 'SKF') + '. An estimate; the bearing and grease maker\'s instructions come first.') + '</div>')
    h.append('<div class="machine-card" data-fig="pv-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: ערך ⁦PV⁩ וחיכוך בתותב', 'Worked example: PV value and friction in a bushing') + '</div>' +
             p('בתותב החלקה מכפלת הלחץ על השטח המוטל במהירות ההחלקה קובעת כמה חום נוצר. משווים אותה לגבול ⁦PV⁩ של חומר התותב.', 'In a plain bushing, the pressure on the projected area times the sliding speed sets how much heat is generated. It is compared with the PV limit of the bushing material.') +
             '<div class="ex-in"><label>' + T('עומס ⁦F⁩ (ניוטון)', 'Load F (N)') + '<input data-ex="f" type="number" value="2000" step="100" min="1" inputmode="decimal"></label>' +
             '<label>' + T('קוטר ⁦d⁩ (מ"מ)', 'Diameter d (mm)') + '<input data-ex="d" type="number" value="25" step="1" min="1" inputmode="decimal"></label>' +
             '<label>' + T('אורך ⁦L⁩ (מ"מ)', 'Length L (mm)') + '<input data-ex="l" type="number" value="25" step="1" min="1" inputmode="decimal"></label>' +
             '<label>' + T('מהירות (סל"ד)', 'Speed (rpm)') + '<input data-ex="n" type="number" value="100" step="10" min="0" inputmode="decimal"></label>' +
             '<label>' + T('גבול ⁦PV⁩ (מגה-פסקל·מ׳/שנ׳)', 'PV limit (MPa·m/s)') + '<input data-ex="lim" type="number" value="1.75" step="0.05" min="0.01" inputmode="decimal"></label>' +
             '<label>' + T('מקדם חיכוך ⁦μ⁩', 'Friction coefficient μ') + '<input data-ex="mu" type="number" value="0.1" step="0.01" min="0" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('גבול ⁦PV⁩ של ⁦50,000⁩ ⁦psi·ft/min⁩ (⁦1.75⁩ מגה-פסקל·מ׳/שנ׳) לברונזה ספוגה בשמן לפי ' + a('https://online.flippingbook.com/view/954046886/1103', '⁦Machinery\'s Handbook⁩, טבלה 4') + ', ולתותב ⁦DU⁩ בפעולה רציפה לפי ' + a('https://help.bdsbearing.com/hubfs/Knowledge%20Base/Garlock/Garlock%20Prelubricated%20and%20Self-lubricating%20Bearings.pdf', 'GGB / Garlock') + '. מקדם החיכוך הוא ערך הדגמה. בודקים גם את ⁦P⁩ ואת ⁦V⁩ לבד מול הגבולות של היצרן.',
                 'a PV limit of 50,000 psi·ft/min (1.75 MPa·m/s) for oil-impregnated bronze per ' + a('https://online.flippingbook.com/view/954046886/1103', 'Machinery\'s Handbook, Table 4') + ', and for DU bushings in continuous operation per ' + a('https://help.bdsbearing.com/hubfs/Knowledge%20Base/Garlock/Garlock%20Prelubricated%20and%20Self-lubricating%20Bearings.pdf', 'GGB / Garlock') + '. The friction coefficient is a demo value. Also check P and V separately against the maker\'s limits.') + '</div>')
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ HYDRAULICS AND PNEUMATICS
def pascal_fig():
    o = [svg_open(440, 236, 'psc', T('עיקרון פסקל: מכבש הידראולי', 'Pascal\'s principle: hydraulic press'))]
    o.append('<path class="hy-oil" d="M72,72 H108 V172 H248 V112 H398 V188 H72 Z"/>')
    o.append('<path class="hy-wall" d="M68,40 V192 H402 V100 M248,100 V168 H112 V40" fill="none"/>')
    o.append('<rect class="m-tool" x="72" y="60" width="36" height="12"/><rect class="m-tool3" x="86" y="26" width="8" height="34"/>')
    o.append('<rect class="m-tool" x="252" y="100" width="146" height="12"/><rect class="bb-ring" x="290" y="62" width="70" height="38"/>')
    o.append(farrow(90, 4, 90, 24)); o.append(text(98, 16, 'F1', 'dg-name'))
    o.append(farrow(325, 58, 325, 30)); o.append(text(333, 40, 'F2', 'dg-name'))
    o.append(text(90, 130, 'A1', 'dg-lab', 'middle')); o.append(text(325, 150, 'A2', 'dg-lab', 'middle'))
    o.append(text(235, 210, T('אותו לחץ ⁦p⁩ בכל הנוזל', 'the same pressure p everywhere'), 'dg-lab', 'middle'))
    o.append(arrow(124, 60, 124, 80)); o.append(text(130, 74, 's1', 'dg-lab'))
    o.append(arrow(414, 112, 414, 98)); o.append(text(420, 110, 's2', 'dg-lab'))
    o.append(text(235, 228, 'p = F1/A1 = F2/A2 ;  F1·s1 = F2·s2', 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def cylinder_fig():
    o = [svg_open(440, 210, 'hcy', T('צילינדר הידראולי בחתך, עם ריסון בסוף מהלך', 'Hydraulic cylinder in section, with end-of-stroke cushioning'))]
    o.append('<rect class="hy-body" x="40" y="60" width="290" height="84"/>')            # barrel
    o.append('<rect class="hy-oil" x="48" y="68" width="274" height="68"/>')             # oil in the bore
    o.append('<rect class="hy-body" x="14" y="48" width="34" height="108"/>')            # cap end
    o.append('<rect class="hy-body" x="322" y="48" width="40" height="108"/>')           # head
    o.append('<rect class="m-hole" x="22" y="90" width="26" height="24"/>')               # cushion bore
    o.append('<rect class="hy-oil" x="22" y="90" width="26" height="24"/>')
    o.append('<rect class="hy-oil" x="26" y="36" width="8" height="54"/>')                # port A channel
    o.append('<rect class="hy-oil" x="40" y="36" width="5" height="32"/><path class="m-tool" d="M38,30 H47 L42.5,46 Z"/>')   # throttle path + needle
    o.append('<rect class="m-tool3" x="30" y="94" width="76" height="16"/>')              # cushion spear
    o.append('<rect class="m-tool" x="106" y="68" width="30" height="68"/>')              # piston
    o.append('<rect class="bb-seal" x="116" y="68" width="10" height="5"/><rect class="bb-seal" x="116" y="131" width="10" height="5"/>')
    o.append('<rect class="m-tool3" x="136" y="90" width="290" height="24"/>')            # rod
    o.append('<rect class="bb-seal" x="330" y="84" width="8" height="6"/><rect class="bb-seal" x="330" y="114" width="8" height="6"/>')
    o.append('<rect class="bb-seal" x="352" y="85" width="6" height="5"/><rect class="bb-seal" x="352" y="114" width="6" height="5"/>')
    o.append('<rect class="hy-oil" x="326" y="36" width="8" height="32"/>')               # port B
    o.append(text(30, 30, 'A', 'dg-name', 'middle')); o.append(text(330, 30, 'B', 'dg-name', 'middle'))
    o.append(text(54, 26, T('מצערת', 'throttle'), 'dg-ax'))
    for x, y, lab, anc in ((180, 160, T('קנה', 'barrel'), 'middle'), (121, 172, T('בוכנה ואטם', 'piston and seal'), 'middle'), (70, 186, T('כידון ריסון', 'cushion spear'), 'middle'),
                           (300, 128, T('מוט', 'rod'), 'middle'), (360, 174, T('אטם מוט ומגרד', 'rod seal and wiper'), 'middle')):
        o.append(text(x, y, lab, 'dg-lab', anc))
    o.append('<line class="m-lead" x1="70" y1="176" x2="70" y2="112"/><line class="m-lead" x1="121" y1="162" x2="121" y2="136"/><line class="m-lead" x1="350" y1="164" x2="350" y2="120"/>')
    o.append(arrow(240, 200, 180, 200)); o.append(text(250, 204, T('נסיגה: הכידון נכנס לקדח ונחנק', 'retracting: the spear enters its bore'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def pump_fig():
    o = [svg_open(440, 220, 'gpm', T('משאבת גלגלי שיניים חיצונית וקוויטציה', 'External gear pump and cavitation'))]
    c1, c2, cy, r, z, m = 180, 260, 110, 34, 12, 5
    o.append('<circle class="hy-body" cx="%d" cy="%d" r="46"/><circle class="hy-body" cx="%d" cy="%d" r="46"/><rect class="hy-body" x="%d" y="64" width="%d" height="92" style="stroke:none"/>' % (c1, cy, c2, cy, c1, c2 - c1))
    o.append('<rect class="hy-oil" x="203" y="150" width="34" height="56"/><rect class="hy-oilhi" x="203" y="12" width="34" height="58"/>')
    o.append('<circle class="hy-oil" cx="%d" cy="%d" r="41"/><circle class="hy-oil" cx="%d" cy="%d" r="41"/>' % (c1, cy, c2, cy))
    o.append(gear(c1, cy, r, z, m, 0.0)); o.append(gear(c2, cy, r, z, m, math.pi / z + 0.13))
    o.append('<circle class="m-hole" cx="%d" cy="%d" r="7"/><circle class="m-hole" cx="%d" cy="%d" r="7"/>' % (c1, cy, c2, cy))
    o.append('<path class="m-ang" d="M%d,%d A56,56 0 0,1 %d,%d" fill="none"/>' % (c1 + 4, cy + 56, c1 - 4, cy - 56)); o.append(arrow(c1 - 1, cy - 56, c1 + 6, cy - 56))
    o.append('<path class="m-ang" d="M%d,%d A56,56 0 0,0 %d,%d" fill="none"/>' % (c2 - 4, cy + 56, c2 + 4, cy - 56)); o.append(arrow(c2 + 1, cy - 56, c2 - 6, cy - 56))
    for bx, by, br in ((212, 196, 3), (224, 188, 2.5), (216, 178, 2), (229, 170, 3), (210, 166, 2)):
        o.append('<circle class="hy-bub" cx="%s" cy="%s" r="%s"/>' % (f(bx), f(by), f(br)))
    o.append(text(250, 200, T('כניסה, לחץ נמוך: כאן נוצרות בועות', 'inlet, low pressure: bubbles form'), 'dg-lab'))
    o.append(text(250, 26, T('יציאה, לחץ גבוה: הבועות קורסות', 'outlet, high pressure: collapse'), 'dg-lab'))
    o.append(text(110, 110, T('השמן עובר', 'oil carried'), 'dg-ax', 'end')); o.append(text(110, 124, T('בין השיניים', 'between teeth'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


def valve_minis():
    def m(kind):
        o = ''
        if kind == 'relief':
            o = ('<rect class="hy-body" x="20" y="6" width="70" height="58"/><rect class="hy-oilhi" x="49" y="50" width="12" height="16"/><rect class="hy-oil" x="58" y="40" width="34" height="9"/>'
                 '<path class="m-tool" d="M45,38 H65 L55,52 Z"/>' + spring(55, 38, 55, 14, 5, 6) + '<rect class="m-tool3" x="50" y="2" width="10" height="12"/>' + arrow(55, 68, 55, 58) + arrow(80, 44, 100, 44))
        elif kind == 'check':
            o = ('<rect class="hy-body" x="6" y="18" width="98" height="34"/><rect class="hy-oil" x="6" y="28" width="98" height="14"/>'
                 '<path class="hy-body" d="M38,28 L46,28 L42,33 Z M38,42 L46,42 L42,37 Z"/><circle class="bb-ball" cx="52" cy="35" r="8"/>' + spring(60, 35, 98, 35, 5, 5) + arrow(8, 10, 40, 10))
        elif kind == 'prop':
            o = ('<rect class="hy-body" x="34" y="26" width="66" height="30"/><rect class="m-tool3" x="40" y="36" width="54" height="10"/><rect class="m-tool" x="54" y="32" width="10" height="18"/><rect class="m-tool" x="74" y="32" width="10" height="18"/>'
                 '<rect class="hy-sol" x="8" y="26" width="26" height="30"/><line class="hy-wall" x1="10" y1="52" x2="32" y2="30"/>'
                 '<line class="dg-frame" x1="62" y1="22" x2="62" y2="4"/><line class="dg-frame" x1="62" y1="22" x2="104" y2="22"/><line class="m-curve" x1="64" y1="20" x2="102" y2="6"/>')
        elif kind == 'flow':
            o = ('<rect class="hy-body" x="6" y="6" width="98" height="58"/><rect class="hy-oil" x="6" y="14" width="98" height="12"/><rect class="hy-oil" x="6" y="44" width="98" height="12"/>'
                 '<path class="m-tool" d="M50,6 H60 L55,22 Z"/><path class="hy-body" d="M48,44 L54,44 L51,49 Z M48,56 L54,56 L51,51 Z"/><circle class="bb-ball" cx="58" cy="50" r="5"/>' + arrow(14, 20, 40, 20) + arrow(96, 50, 74, 50))
        elif kind == 'reg':
            o = ('<rect class="hy-body" x="20" y="4" width="70" height="62"/><line class="hy-diaph" x1="22" y1="28" x2="88" y2="28"/>' + spring(55, 26, 55, 8, 4, 6) +
                 '<rect class="hy-air" x="22" y="30" width="66" height="14"/><rect class="hy-airhi" x="6" y="48" width="44" height="16"/><rect class="hy-air" x="60" y="44" width="44" height="12"/>'
                 '<line class="hy-wall" x1="50" y1="46" x2="50" y2="64"/><line class="m-tool3" x1="55" y1="28" x2="55" y2="52" style="stroke-width:3"/><rect class="m-tool" x="49" y="52" width="12" height="6"/>' + arrow(8, 56, 34, 56) + arrow(70, 50, 100, 50))
        elif kind == 'qe':
            o = ('<rect class="hy-body" x="20" y="10" width="70" height="44"/><rect class="hy-air" x="4" y="26" width="30" height="12"/><rect class="hy-airhi" x="76" y="26" width="30" height="12"/>'
                 '<rect class="hy-air" x="49" y="38" width="12" height="28"/><path class="bb-seal" d="M36,22 H44 V42 H36 Z"/>' + arrow(90, 32, 62, 32) + arrow(55, 44, 55, 64))
        return mini(110, 70, o)
    return grid([
        (m('relief'), T('שסתום ביטחון', 'Pressure relief valve'), T('קפיץ לוחץ פקק על מושב. כשהלחץ בכניסה מתגבר על הקפיץ, הפקק נפתח והשמן חוזר למכל. ההגנה הראשונה בכל מעגל.', 'A spring presses a poppet on a seat. When inlet pressure overcomes the spring the poppet lifts and oil returns to tank. The first protection in every circuit.')),
        (m('check'), T('שסתום חד-כיווני', 'Check valve'), T('הזרימה מצד שמאל דוחפת את הכדור מהמושב ועוברת. בכיוון ההפוך הכדור נלחץ למושב וחוסם.', 'Flow from the left pushes the ball off its seat and passes. In the other direction the ball is pressed onto the seat and blocks.')),
        (m('prop'), T('שסתום פרופורציונלי', 'Proportional valve'), T('סולנואיד פרופורציונלי מזיז את הסליל למרחק שתלוי בזרם, ולכן הפתח והספיקה משתנים ברציפות ולא רק פתוח או סגור.', 'A proportional solenoid moves the spool by a distance that depends on the current, so the opening and the flow change continuously, not just open or closed.')),
        (m('flow'), T('בקר ספיקה עם עקיפה', 'Flow control with bypass check'), T('המחט חונקת את הזרימה בכיוון אחד וקובעת את המהירות. בכיוון השני השמן עוקף דרך השסתום החד-כיווני בלי חניקה.', 'The needle throttles flow in one direction and sets the speed. In the other direction the fluid bypasses through the check valve unthrottled.')),
        (m('reg'), T('וסת לחץ', 'Pressure regulator'), T('הלחץ ביציאה פועל מתחת לממברנה ונגד הקפיץ. כשהוא עולה הממברנה מרימה את הפקק וסוגרת, וכך הלחץ ביציאה נשאר קבוע.', 'Outlet pressure acts under the diaphragm against the spring. When it rises, the diaphragm lets the poppet close, so the outlet pressure stays constant.')),
        (m('qe'), T('שסתום פליטה מהירה', 'Quick exhaust valve'), T('מותקן צמוד לצילינדר. בזמן הפליטה האטם נדחף וסוגר את צד השסתום, והאוויר מהצילינדר יוצא ישר לאוויר, וכך הבוכנה מהירה יותר.', 'Fitted right at the cylinder. On exhaust the seal shifts to close the valve side, and cylinder air dumps straight to atmosphere, so the piston moves faster.'))])


def dcv_fig():
    o = [svg_open(440, 230, 'dcv', T('שסתום כיוון ⁦4/3⁩: סליל וסמל', '4/3 directional valve: spool and symbol'))]
    # body and spool, shifted so P->A and B->T
    o.append('<rect class="hy-body" x="70" y="30" width="300" height="70"/><rect class="m-hole" x="80" y="52" width="280" height="26"/>')
    ports = [('T', 120, 'low'), ('P', 220, 'hi'), ('T', 320, 'low')]
    for lab, x, kind in ports:
        o.append('<rect class="%s" x="%d" y="78" width="16" height="30"/>' % ('hy-oilhi' if kind == 'hi' else 'hy-oil', x - 8))
        o.append(text(x, 122, lab, 'dg-name', 'middle'))
    for lab, x, kind in (('A', 170, 'hi'), ('B', 270, 'low')):
        o.append('<rect class="%s" x="%d" y="22" width="16" height="30"/>' % ('hy-oilhi' if kind == 'hi' else 'hy-oil', x - 8))
        o.append(text(x, 16, lab, 'dg-name', 'middle'))
    o.append('<rect class="hy-oilhi" x="160" y="52" width="70" height="26"/><rect class="hy-oil" x="262" y="52" width="66" height="26"/>')
    for x in (130, 236, 334):
        o.append('<rect class="m-tool" x="%d" y="52" width="24" height="26"/>' % (x - 12 + 4))
    o.append('<rect class="m-tool3" x="40" y="60" width="360" height="10"/>')
    o.append(text(220, 140, T('הסליל זז שמאלה: ⁦P⁩ אל ⁦A⁩, ו-⁦B⁩ אל ⁦T⁩', 'spool shifted left: P to A, and B to T'), 'dg-lab', 'middle'))
    # ISO symbol, closed centre
    bx, by, s = 160, 168, 40
    for i in range(3):
        o.append('<rect class="hy-sym" x="%d" y="%d" width="%d" height="%d"/>' % (bx + i * s, by, s, s))
    l, c, rgt = bx, bx + s, bx + 2 * s
    o.append(arrow(l + 12, by + s, l + 12, by + 2) + arrow(l + 28, by + 2, l + 28, by + s))
    o.append(arrow(rgt + 12, by + s, rgt + 28, by + 2) + arrow(rgt + 12, by + 2, rgt + 28, by + s))
    for xx, top in ((c + 12, True), (c + 28, True), (c + 12, False), (c + 28, False)):
        y1 = by if top else by + s; y2 = by + 12 if top else by + s - 12
        o.append('<line class="hy-symln" x1="%d" y1="%d" x2="%d" y2="%d"/><line class="hy-symln" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (xx, y1, xx, y2, xx - 5, y2, xx + 5, y2))
    o.append(text(c + 12, by + s + 12, 'P', 'dg-ax', 'middle')); o.append(text(c + 28, by + s + 12, 'T', 'dg-ax', 'middle'))
    o.append(text(c + 12, by - 4, 'A', 'dg-ax', 'middle')); o.append(text(c + 28, by - 4, 'B', 'dg-ax', 'middle'))
    o.append(spring(bx - 28, by + 20, bx, by + 20, 4, 6)); o.append(spring(bx + 3 * s, by + 20, bx + 3 * s + 28, by + 20, 4, 6))
    o.append(text(bx - 34, by + 24, T('קפיץ מרכוז', 'centring spring'), 'dg-ax', 'end'))
    o.append(text(bx + 3 * s + 34, by + 24, T('מרכז סגור', 'closed centre'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def accumulator_fig():
    o = [svg_open(440, 230, 'acc', T('מצבר הידראולי עם שלפוחית', 'Bladder accumulator'))]
    states = [(T('טעינה מוקדמת ⁦p0⁩', 'precharge p0'), 0), (T('לחץ מזערי ⁦p1⁩', 'minimum p1'), 30), (T('לחץ מרבי ⁦p2⁩', 'maximum p2'), 72)]
    for i, (lab, oil) in enumerate(states):
        x0 = 40 + i * 135
        o.append('<rect class="hy-body" x="%d" y="30" width="90" height="170" rx="40"/>' % x0)
        o.append('<clipPath id="acc-c%d-%s"><rect x="%d" y="34" width="82" height="162" rx="36"/></clipPath>' % (i, B.LANG, x0 + 4))
        o.append('<rect class="hy-oil" x="%d" y="%d" width="82" height="%d" clip-path="url(#acc-c%d-%s)"/>' % (x0 + 4, 196 - oil, oil, i, B.LANG))
        o.append('<rect class="hy-gas" x="%d" y="38" width="74" height="%d" rx="34" />' % (x0 + 8, 154 - oil))
        o.append('<rect class="m-tool3" x="%d" y="18" width="14" height="14"/><rect class="m-tool3" x="%d" y="198" width="20" height="16"/>' % (x0 + 38, x0 + 35))
        o.append(text(x0 + 45, 120 - oil / 2, 'N₂', 'dg-name', 'middle'))
        o.append(text(x0 + 45, 228, lab, 'dg-lab', 'middle'))
    o.append(text(316, 14, T('נפח השמן בין ⁦p1⁩ ל-⁦p2⁩ הוא ⁦ΔV⁩', 'the oil between p1 and p2 is ΔV'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def ls_fig():
    o = [svg_open(440, 200, 'lsn', T('מערכת חישת עומס', 'Load sensing system'))]
    o.append('<circle class="hy-sym" cx="60" cy="110" r="26"/><path class="hy-symfill" d="M60,88 L52,100 L68,100 Z"/><line class="hy-symln" x1="36" y1="134" x2="86" y2="84"/>')
    o.append(text(60, 152, T('משאבה משתנה', 'variable pump'), 'dg-ax', 'middle'))
    o.append('<rect class="hy-sym" x="40" y="30" width="40" height="24"/>'); o.append(text(60, 22, T('מפצה', 'compensator'), 'dg-ax', 'middle'))
    o.append('<line class="hy-symln" x1="60" y1="54" x2="60" y2="84"/>')
    o.append('<line class="hy-pline" x1="86" y1="110" x2="200" y2="110"/>'); o.append(text(140, 104, 'p_pump', 'dg-lab', 'middle'))
    o.append('<rect class="hy-sym" x="200" y="86" width="60" height="48"/>'); o.append(text(230, 150, T('שסתום כיוון', 'directional valve'), 'dg-ax', 'middle'))
    o.append(arrow(208, 120, 252, 100))
    o.append('<line class="hy-pline" x1="260" y1="110" x2="320" y2="110"/>'); o.append(text(290, 104, 'p_load', 'dg-lab', 'middle'))
    o.append('<rect class="hy-sym" x="320" y="90" width="90" height="40"/><rect class="m-tool3" x="350" y="104" width="80" height="12"/>')
    o.append('<rect class="bb-ring" x="410" y="70" width="26" height="80"/>'); o.append(text(380, 84, T('עומס', 'load'), 'dg-ax', 'middle'))
    o.append('<path class="hy-ls" d="M290,110 V170 H60 V62" fill="none"/>'); o.append('<path class="hy-ls" d="M60,62 V56" fill="none"/>')
    o.append(text(175, 186, T('קו אות העומס ⁦LS⁩', 'load-sense line LS'), 'dg-lab', 'middle'))
    o.append(text(240, 30, 'p_pump = p_load + Δp', 'dg-name', 'middle'))
    o.append(text(240, 50, T('⁦Δp⁩ = הפרש קבוע שקובע הקפיץ במפצה', 'Δp = a fixed margin set by the compensator spring'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def hose_fig():
    o = [svg_open(440, 150, 'hos', T('צינור הידראולי בשתי שכבות תיל קלוע', 'Two-wire braided hydraulic hose'))]
    mid = 75
    for x, half, cls in ((50, 18, 'hy-tube'), (120, 24, 'hy-braid'), (180, 28, 'hy-rub'), (240, 34, 'hy-braid'), (300, 40, 'hy-cover')):
        o.append('<rect class="%s" x="%d" y="%d" width="%d" height="%d"/>' % (cls, x, mid - half, 420 - x, 2 * half))
        if cls == 'hy-braid':
            for k in range(x - 2 * half, 420, 9):
                for sgn in (1, -1):
                    x1, x2 = k, k + 2 * half
                    y1, y2 = (mid - half, mid + half) if sgn > 0 else (mid + half, mid - half)
                    if x1 < x: y1 += (x - x1) * (1 if sgn > 0 else -1); x1 = x
                    if x2 > 420: y2 -= (x2 - 420) * (1 if sgn > 0 else -1); x2 = 420
                    if x1 < x2:
                        o.append('<line class="hy-wire" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(x1), f(y1), f(x2), f(y2)))
    o.append('<ellipse class="m-hole" cx="50" cy="%d" rx="5" ry="11"/>' % mid)
    for x, lab in ((85, T('צינור פנימי', 'inner tube')), (150, T('קליעת תיל 1', 'wire braid 1')), (210, T('שכבת גומי', 'rubber layer')), (270, T('קליעת תיל 2', 'wire braid 2')), (360, T('כיסוי חיצוני', 'outer cover'))):
        o.append(text(x, 20 if x in (85, 210, 360) else 140, lab, 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def frl_fig():
    o = [svg_open(440, 200, 'frl', T('יחידת טיפול באוויר: מסנן, וסת ומשמן', 'Air service unit: filter, regulator, lubricator'))]
    o.append('<rect class="hy-air" x="10" y="44" width="420" height="12"/>')
    o.append(arrow(10, 22, 52, 22)); o.append(text(10, 14, T('אוויר דחוס', 'compressed air'), 'dg-ax'))
    # filter
    o.append('<rect class="hy-body" x="60" y="36" width="80" height="28"/><path class="hy-bowl" d="M70,64 H130 V140 Q100,168 70,140 Z"/>')
    o.append('<path class="m-tool3" d="M86,64 L114,64 L100,96 Z"/><rect class="hy-water" x="74" y="132" width="52" height="12"/><rect class="m-tool3" x="96" y="160" width="8" height="12"/>')
    o.append(text(100, 190, T('מסנן וניקוז', 'filter and drain'), 'dg-lab', 'middle'))
    # regulator
    o.append('<rect class="hy-body" x="180" y="36" width="80" height="28"/><rect class="hy-body" x="196" y="64" width="48" height="60" rx="6"/><rect class="m-tool3" x="206" y="124" width="28" height="22" rx="4"/>')
    o.append('<circle class="hy-gauge" cx="220" cy="20" r="14"/><line class="hy-symln" x1="220" y1="20" x2="229" y2="12"/><line class="hy-wall" x1="220" y1="34" x2="220" y2="36"/>')
    o.append(text(220, 190, T('וסת ומד לחץ', 'regulator and gauge'), 'dg-lab', 'middle'))
    # lubricator
    o.append('<rect class="hy-body" x="300" y="36" width="80" height="28"/><path class="hy-bowl" d="M310,64 H370 V140 Q340,168 310,140 Z"/><rect class="hy-oil" x="314" y="100" width="52" height="44"/>')
    o.append('<line class="hy-wall" x1="340" y1="64" x2="340" y2="128"/><circle class="hy-oil" cx="340" cy="56" r="3"/>')
    o.append(text(340, 190, T('משמן (לא תמיד נדרש)', 'lubricator (not always needed)'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def pneu_fig():
    o = [svg_open(440, 236, 'pnc', T('צילינדר פנאומטי דו-פעולה ושסתום ⁦5/2⁩', 'Double-acting pneumatic cylinder and 5/2 valve'))]
    o.append('<rect class="hy-body" x="100" y="24" width="240" height="56"/><rect class="hy-air" x="106" y="30" width="228" height="44"/>')
    o.append('<rect class="m-tool" x="130" y="30" width="14" height="44"/><rect class="m-tool3" x="144" y="46" width="270" height="12"/>')
    o.append(text(240, 40, T('צד המוט', 'rod side'), 'dg-ax', 'middle'))
    o.append('<path class="hy-pline" d="M112,80 V104 H210 V150" fill="none"/><path class="hy-pline" d="M328,80 V118 H240 V150" fill="none"/>')
    bx, by, s = 200, 150, 50
    o.append('<rect class="hy-sym" x="%d" y="%d" width="%d" height="%d"/><rect class="hy-sym" x="%d" y="%d" width="%d" height="%d"/>' % (bx - s, by, s, s, bx, by, s, s))
    # rest box (right): 1->2, 4->5
    o.append(arrow(bx + 25, by + s, bx + 40, by + 2) + arrow(bx + 10, by + 2, bx + 8, by + s))
    # actuated box (left): 1->4, 2->3
    o.append(arrow(bx - 25, by + s, bx - 40, by + 2) + arrow(bx - 10, by + 2, bx - 8, by + s))
    for lab, x, y in (('4', bx + 17, by - 4), ('2', bx + 47, by - 4), ('5', bx + 8, by + s + 13), ('1', bx + 25, by + s + 13), ('3', bx + 42, by + s + 13)):
        o.append(text(x, y, lab, 'dg-ax', 'middle'))
    o.append('<rect class="hy-sol" x="%d" y="%d" width="20" height="26"/><line class="hy-wall" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (bx - s - 20, by + 12, bx - s - 18, by + 36, bx - s - 2, by + 14))
    o.append(spring(bx + s, by + 25, bx + s + 28, by + 25, 4, 6))
    o.append(text(bx - s - 24, by + 30, T('סולנואיד', 'solenoid'), 'dg-ax', 'end')); o.append(text(bx + s + 32, by + 30, T('קפיץ', 'spring'), 'dg-ax'))
    o.append(text(220, 230, T('במנוחה: 1 אל 2 (המוט נסוג). עם זרם: 1 אל 4 (המוט יוצא)', 'at rest: 1 to 2 (rod retracts). energised: 1 to 4 (rod extends)'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def venturi_fig():
    o = [svg_open(440, 190, 'vtr', T('מחולל ואקום ונטורי', 'Venturi vacuum generator'))]
    o.append('<rect class="hy-body" x="40" y="30" width="360" height="70"/>')
    o.append('<path class="hy-airhi" d="M40,46 H120 L170,60 H200 L200,70 H170 L120,84 H40 Z"/>')
    o.append('<path class="hy-air" d="M200,58 H230 L380,40 H400 V90 H380 L230,72 H200 Z"/>')
    o.append('<rect class="hy-vac" x="208" y="72" width="16" height="70"/><path class="bb-seal" d="M186,142 H246 L236,160 H196 Z"/><rect class="m-work" x="170" y="160" width="92" height="20"/>')
    o.append(arrow(50, 20, 110, 20)); o.append(text(56, 14, T('אוויר דחוס', 'compressed air'), 'dg-ax'))
    o.append(arrow(330, 20, 400, 20)); o.append(text(326, 14, T('פליטה (עם משתיק)', 'exhaust (with silencer)'), 'dg-ax', 'end'))
    o.append(arrow(216, 138, 216, 108)); o.append(text(232, 122, T('יניקה', 'suction'), 'dg-lab'))
    o.append(text(185, 118, T('צוואר: מהירות גבוהה, לחץ נמוך', 'throat: high speed, low pressure'), 'dg-ax', 'end'))
    o.append(text(270, 176, T('כוס יניקה ומוצר', 'suction cup and part'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def actuator_minis():
    def m(kind):
        if kind == 'grip':
            o = ('<rect class="hy-body" x="30" y="4" width="50" height="34"/><rect class="hy-air" x="34" y="8" width="42" height="12"/><rect class="m-tool" x="34" y="18" width="42" height="6"/>'
                 '<path class="m-tool3" d="M50,24 L60,24 L58,40 L52,40 Z"/><rect class="m-tool" x="14" y="38" width="30" height="8"/><rect class="m-tool" x="66" y="38" width="30" height="8"/>'
                 '<rect class="m-tool3" x="14" y="46" width="10" height="20"/><rect class="m-tool3" x="86" y="46" width="10" height="20"/><rect class="bb-ring" x="36" y="52" width="38" height="14"/>' + arrow(30, 58, 25, 58) + arrow(80, 58, 85, 58))
        elif kind == 'vane':
            o = '<circle class="hy-body" cx="55" cy="35" r="31"/><circle class="m-tool" cx="50" cy="35" r="19"/>'
            for k in range(6):
                t = 2 * math.pi * k / 6
                o += '<line class="hy-vane" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(50 + 10 * math.cos(t)), f(35 + 10 * math.sin(t)), f(50 + 27 * math.cos(t)), f(35 + 27 * math.sin(t)))
            o += '<rect class="hy-airhi" x="2" y="30" width="24" height="10"/><rect class="hy-air" x="84" y="30" width="24" height="10"/>' + arrow(4, 26, 22, 26)
        else:
            o = ('<rect class="hy-body" x="6" y="18" width="70" height="34"/><rect class="hy-air" x="10" y="22" width="16" height="26"/><rect class="m-tool" x="26" y="22" width="8" height="26"/>'
                 '<rect class="m-tool3" x="34" y="31" width="72" height="8"/>' + spring(36, 35, 74, 35, 4, 7) + arrow(30, 10, 60, 10))
        return mini(110, 70, o)
    return grid([
        (m('single'), T('צילינדר חד-פעולה', 'Single-acting cylinder'), T('אוויר דוחף לכיוון אחד, וקפיץ מחזיר. צריך שסתום ⁦3/2⁩ ופחות אוויר.', 'Air pushes one way and a spring returns. Needs a 3/2 valve and less air.')),
        (m('grip'), T('תפסנית פנאומטית', 'Pneumatic gripper'), T('בוכנה דוחפת טריז, והטריז מזיז את שתי הלסתות יחד. לרובוטים ולמכונות הרכבה.', 'A piston drives a wedge that moves both jaws together. For robots and assembly machines.')),
        (m('vane'), T('מנוע אוויר בכנפיים', 'Vane air motor'), T('רוטור יושב לא במרכז הבית, והכנפיים נלחצות לדופן. האוויר שמתפשט בין הכנפיים מסובב את הרוטור.', 'An off-centre rotor with vanes pressed against the wall. Air expanding between the vanes turns the rotor.'))])


def hydraulics_tab():
    h = ['<div id="hy-figs" class="hy-sec"><div class="dg-col">']
    h.append(card(T('עיקרון פסקל', 'Pascal\'s principle'), pascal_fig() +
        p('לחץ בנוזל סגור עובר בשווה לכל נקודה. לכן כוח קטן על בוכנה קטנה יוצר כוח גדול על בוכנה גדולה, פי יחס השטחים. האנרגיה נשמרת: הבוכנה הגדולה זזה פחות, באותו יחס.', 'Pressure in a confined liquid is passed equally to every point. So a small force on a small piston makes a large force on a large piston, by the ratio of the areas. Energy is conserved: the large piston moves less, by the same ratio.') +
        src(a('https://en.wikipedia.org/wiki/Pascal%27s_law', 'ויקיפדיה, ⁦Pascal\'s law⁩') + '; ' + a('https://en.wikipedia.org/wiki/Hydraulic_press', 'ויקיפדיה, ⁦Hydraulic press⁩') + '.', a('https://en.wikipedia.org/wiki/Pascal%27s_law', 'Wikipedia, Pascal\'s law') + '; ' + a('https://en.wikipedia.org/wiki/Hydraulic_press', 'Wikipedia, Hydraulic press') + '.')))
    h.append('<div class="machine-card" data-fig="pascal-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מכבש הידראולי', 'Worked example: hydraulic press') + '</div>' +
             '<div class="ex-in"><label>' + T('כוח ⁦F1⁩ (ניוטון)', 'Force F1 (N)') + '<input data-ex="f1" type="number" value="200" step="10" min="0" inputmode="decimal"></label>' +
             '<label>' + T('קוטר בוכנה קטנה (מ"מ)', 'Small piston diameter (mm)') + '<input data-ex="d1" type="number" value="20" step="1" min="1" inputmode="decimal"></label>' +
             '<label>' + T('קוטר בוכנה גדולה (מ"מ)', 'Large piston diameter (mm)') + '<input data-ex="d2" type="number" value="100" step="5" min="1" inputmode="decimal"></label>' +
             '<label>' + T('מהלך הבוכנה הקטנה (מ"מ)', 'Small piston stroke (mm)') + '<input data-ex="s1" type="number" value="50" step="5" min="0" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦p = F/A⁩ ושימור העבודה ⁦F1·s1 = F2·s2⁩ לפי ' + a('https://en.wikipedia.org/wiki/Pascal%27s_law', 'ויקיפדיה') + '; בלי חיכוך ובלי דליפות.', 'p = F/A and conservation of work F1·s1 = F2·s2 per ' + a('https://en.wikipedia.org/wiki/Pascal%27s_law', 'Wikipedia') + '; no friction and no leakage.') + '</div>')
    h.append('<div class="machine-card" data-fig="pipe-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מהירות השמן בצנרת', 'Worked example: oil velocity in a line') + '</div>' +
             p('הספיקה קובעת את מהירות השמן לפי קוטר הצינור. מהירות גבוהה מדי גורמת למפל לחץ, לחום ולמכות לחץ, ובקו היניקה לקוויטציה.', 'The flow rate and the line diameter set the oil velocity. Too high a velocity causes pressure drop, heat and pressure spikes, and cavitation in the suction line.') +
             '<div class="ex-in"><label>' + T('ספיקה ⁦Q⁩ (ליטר לדקה)', 'Flow Q (L/min)') + '<input data-ex="q" type="number" value="40" step="5" min="0.1" inputmode="decimal"></label>' +
             '<label>' + T('קוטר פנימי (מ"מ)', 'Inside diameter (mm)') + '<input data-ex="d" type="number" value="12" step="1" min="1" inputmode="decimal"></label>' +
             '<label>' + T('סוג הקו', 'Line type') + '<select data-ex="line"><option value="7.62">' + T('קו לחץ', 'pressure line') + '</option><option value="3.05">' + T('קו חזרה', 'return line') + '</option><option value="1.22">' + T('קו יניקה', 'suction line') + '</option></select></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦v = Q/A⁩; המהירויות המרביות המומלצות (לחץ ⁦7.62⁩, חזרה ⁦3.05⁩, יניקה ⁦1.22⁩ מ׳ לשנייה) לפי ' + a('https://www.parker.com/content/dam/Parker-com/Literature/Tube-Fittings-Division/Parker-techConnect-Sizing-Tube-to-Maximize-System-Efficiency.pdf', 'Parker, ⁦Sizing Tube⁩') + '. יש יצרנים שממליצים על ערכים נמוכים יותר.',
                 'v = Q/A; the recommended maximum velocities (pressure 7.62, return 3.05, suction 1.22 m/s) per ' + a('https://www.parker.com/content/dam/Parker-com/Literature/Tube-Fittings-Division/Parker-techConnect-Sizing-Tube-to-Maximize-System-Efficiency.pdf', 'Parker, Sizing Tube') + '. Some makers recommend lower values.') + '</div>')
    h.append(card(T('צילינדר הידראולי וריסון בסוף מהלך', 'Hydraulic cylinder and end cushioning'), cylinder_fig() +
        p('כשהבוכנה מתקרבת לסוף המהלך, הכידון נכנס לקדח בראש הצילינדר וחוסם את היציאה הראשית. השמן שנשאר חייב לצאת דרך מצערת קטנה, הלחץ מאחורי הבוכנה עולה, והבוכנה נבלמת בלי מכה. את חוזק הבלימה מכוונים במחט.', 'As the piston nears the end of its stroke, the spear enters the bore in the cylinder end and blocks the main outlet. The remaining oil must leave through a small throttle, pressure behind the piston rises, and the piston slows without a knock. The needle adjusts how hard it brakes.') +
        p('כוח ומהירות של צילינדר: בלשונית המחשבונים.', 'Cylinder force and speed: in the calculators tab.') +
        src(a('https://en.wikipedia.org/wiki/Double_acting/differential_cylinder', 'ויקיפדיה, ⁦Hydraulic cylinder⁩') + '. השרטוט סכמטי.', a('https://en.wikipedia.org/wiki/Double_acting/differential_cylinder', 'Wikipedia, Hydraulic cylinder') + '. The drawing is schematic.')))
    h.append(card(T('משאבה הידראולית וקוויטציה', 'Hydraulic pump and cavitation'), pump_fig() +
        p('במשאבת גלגלי שיניים השמן נתפס בין השיניים לבית ועובר מסביב, מהכניסה ליציאה. במקום שבו השיניים נכנסות זו לזו הוא נדחק החוצה.', 'In a gear pump, oil is trapped between the teeth and the housing and carried round from inlet to outlet. Where the teeth mesh it is squeezed out.') +
        p('קוויטציה: כשהלחץ בכניסה נמוך מדי, נוצרות בועות. בצד הלחץ הן קורסות בבת אחת, ושוחקות את המתכת ברעש חזק. הסיבות הנפוצות: מסננת יניקה סתומה, קו יניקה צר מדי ושמן קר וסמיך.', 'Cavitation: when inlet pressure is too low, bubbles form. On the pressure side they collapse at once, eroding the metal with a loud noise. Common causes: a clogged suction strainer, a suction line that is too small, and cold, thick oil.') +
        src(a('https://machinerylubrication.com/Articles/Print/30768?id=30768', '⁦Machinery Lubrication⁩, ⁦Cavitation or Aeration⁩') + '; ' + a('https://munciepower.com/company/blog_detail/hydraulic_pump_cavitation_what_is_it_and_how_can_you_prevent_it_', 'Muncie Power') + '.', a('https://machinerylubrication.com/Articles/Print/30768?id=30768', 'Machinery Lubrication, Cavitation or Aeration') + '; ' + a('https://munciepower.com/company/blog_detail/hydraulic_pump_cavitation_what_is_it_and_how_can_you_prevent_it_', 'Muncie Power') + '.')))
    h.append(card(T('שסתומים', 'Valves'), dcv_fig() +
        p('בשסתום כיוון ⁦4/3⁩ יש ארבעה פתחים ושלושה מצבים. הסליל זז בתוך הגוף, והחלקים העבים שלו (הכתפיים) פותחים וסוגרים את המעברים. בסמל כל ריבוע הוא מצב; במרכז הסגור כל הפתחים חסומים והעומס נעצר.', 'A 4/3 directional valve has four ports and three positions. The spool slides in the body and its lands open and close the passages. In the symbol each square is a position; in the closed centre all ports are blocked and the load holds.') + valve_minis() +
        src('שסתום ביטחון לפי ' + a('https://en.wikipedia.org/wiki/Relief_valve', 'ויקיפדיה, ⁦Relief valve⁩') + '; שסתומים במעגל לפי ' + a('https://en.wikipedia.org/wiki/Hydraulic_machinery', 'ויקיפדיה, ⁦Hydraulic machinery⁩') + '; פליטה מהירה לפי ' + a('https://clippard.com/cms/node/202', 'Clippard') + '. השרטוטים סכמטיים.',
            'relief valve per ' + a('https://en.wikipedia.org/wiki/Relief_valve', 'Wikipedia, Relief valve') + '; valves in the circuit per ' + a('https://en.wikipedia.org/wiki/Hydraulic_machinery', 'Wikipedia, Hydraulic machinery') + '; quick exhaust per ' + a('https://clippard.com/cms/node/202', 'Clippard') + '. The drawings are schematic.')))
    h.append(card(T('מצבר הידראולי', 'Hydraulic accumulator'), accumulator_fig() +
        p('בתוך מעטפת פלדה יש שלפוחית גומי עם חנקן. כשהלחץ במעגל עולה, השמן נכנס ודוחס את הגז; כשהלחץ יורד, הגז דוחף את השמן חזרה. כך המצבר אוגר אנרגיה, מספק שמן ברגעי שיא ומרכך מכות לחץ. את הנפח מחשבים בלשונית המחשבונים.', 'Inside a steel shell is a rubber bladder filled with nitrogen. When circuit pressure rises, oil enters and compresses the gas; when it falls, the gas pushes the oil back. The accumulator stores energy, supplies oil at peaks and damps pressure spikes. The volume is worked out in the calculators tab.') +
        src(a('https://en.wikipedia.org/wiki/Hydraulic_accumulator', 'ויקיפדיה, ⁦Hydraulic accumulator⁩') + '.', a('https://en.wikipedia.org/wiki/Hydraulic_accumulator', 'Wikipedia, Hydraulic accumulator') + '.')))
    h.append(card(T('מערכת חישת עומס', 'Load sensing system'), ls_fig() +
        p('קו האות מעביר את לחץ העומס למפצה של המשאבה. המשאבה מספקת רק את הספיקה הנדרשת, בלחץ גבוה מהעומס בהפרש קבוע. כשאין תנועה, היא כמעט לא דוחפת שמן, ולכן מתבזבז פחות הספק כחום מאשר במשאבה קבועה עם שסתום ביטחון.', 'The signal line carries the load pressure to the pump compensator. The pump delivers only the flow needed, at a pressure a fixed margin above the load. When nothing moves it delivers almost no oil, so less power is wasted as heat than with a fixed pump and a relief valve.') +
        src('הגדרת לחץ המרווח והשסתום המכוון (⁦shuttle⁩) לפי ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10029897', 'פטנט ⁦US 10,029,897⁩') + ' ו-' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11598353', 'פטנט ⁦US 11,598,353⁩') + '. השרטוט סכמטי.',
            'the margin pressure and the shuttle valve per ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10029897', 'US patent 10,029,897') + ' and ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11598353', 'US patent 11,598,353') + '. The drawing is schematic.')))
    h.append(card(T('צינור גמיש הידראולי', 'Hydraulic hose'), hose_fig() +
        p('צינור בלחץ גבוה בנוי משכבות: צינור גומי פנימי שעמיד לשמן, שתי קליעות של תיל פלדה עם שכבת גומי ביניהן, וכיסוי חיצוני שעמיד לשחיקה ולמזג אוויר. זה המבנה של ⁦SAE 100R2⁩ ושל ⁦EN 853 2SN⁩.', 'A high-pressure hose is built in layers: an oil-resistant inner rubber tube, two braids of steel wire with a rubber layer between them, and an outer cover that resists abrasion and weather. That is the construction of SAE 100R2 and EN 853 2SN.') +
        src(a('https://taipan.com.au/wp-content/uploads/2026/02/SAE100R2-Datasheet.pdf', 'Taipan, ⁦SAE100R2 datasheet⁩') + '; ' + a('https://hoses.semperitgroup.com/products/hydraulic-pressure-washer-hoses/braided-spiral-hoses/din-en-853-2-sn-sae-100-r-2-s/', 'Semperit, ⁦EN 853 2SN⁩') + '.', a('https://taipan.com.au/wp-content/uploads/2026/02/SAE100R2-Datasheet.pdf', 'Taipan, SAE100R2 datasheet') + '; ' + a('https://hoses.semperitgroup.com/products/hydraulic-pressure-washer-hoses/braided-spiral-hoses/din-en-853-2-sn-sae-100-r-2-s/', 'Semperit, EN 853 2SN') + '.')))
    h.append(card(T('יחידת טיפול באוויר', 'Air service unit'), frl_fig() +
        p('בכניסה לכל מערכת פנאומטית: המסנן מפריד מים ולכלוך ומנקז אותם, הווסת קובע לחץ עבודה קבוע, והמשמן מוסיף ערפל שמן לרכיבים שדורשים אותו.', 'At the inlet of every pneumatic system: the filter separates water and dirt and drains them, the regulator sets a constant working pressure, and the lubricator adds oil mist for components that need it.') +
        src(a('https://en.wikipedia.org/wiki/Pneumatic_circuit', 'ויקיפדיה, ⁦Pneumatic circuit⁩') + '.', a('https://en.wikipedia.org/wiki/Pneumatic_circuit', 'Wikipedia, Pneumatic circuit') + '.')))
    h.append(card(T('צילינדר פנאומטי ושסתום ⁦5/2⁩', 'Pneumatic cylinder and 5/2 valve'), pneu_fig() +
        p('לשסתום ⁦5/2⁩ יש חמישה פתחים ושני מצבים: ⁦1⁩ אספקה, ⁦2⁩ ו-⁦4⁩ אל הצילינדר, ⁦3⁩ ו-⁦5⁩ פליטה. בכל מצב צד אחד של הבוכנה מקבל אוויר והצד השני פולט, ולכן הוא מפעיל צילינדר דו-פעולה.', 'A 5/2 valve has five ports and two positions: 1 supply, 2 and 4 to the cylinder, 3 and 5 exhaust. In each position one side of the piston gets air and the other exhausts, so it drives a double-acting cylinder.') + actuator_minis() +
        src('מספור הפתחים והמצבים לפי ' + a('https://tameson.com/pages/52-way-and-42-way-pneumatic-valve', 'Tameson') + '; מנוע אוויר לפי ' + a('https://en.wikipedia.org/wiki/Compressed-air_engine', 'ויקיפדיה, ⁦Pneumatic motor⁩') + '.', 'port numbering and positions per ' + a('https://tameson.com/pages/52-way-and-42-way-pneumatic-valve', 'Tameson') + '; air motor per ' + a('https://en.wikipedia.org/wiki/Compressed-air_engine', 'Wikipedia, Pneumatic motor') + '.')))
    h.append('<div class="machine-card" data-fig="pneu-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: כוח וצריכת אוויר של צילינדר פנאומטי', 'Worked example: pneumatic cylinder force and air consumption') + '</div>' +
             '<div class="ex-in"><label>' + T('לחץ (בר, מעל האטמוספרה)', 'Pressure (bar gauge)') + '<input data-ex="p" type="number" value="6" step="0.5" min="0.1" inputmode="decimal"></label>' +
             '<label>' + T('קוטר בוכנה (מ"מ)', 'Bore (mm)') + '<input data-ex="d" type="number" value="50" step="1" min="1" inputmode="decimal"></label>' +
             '<label>' + T('קוטר מוט (מ"מ)', 'Rod (mm)') + '<input data-ex="r" type="number" value="20" step="1" min="0" inputmode="decimal"></label>' +
             '<label>' + T('מהלך (מ"מ)', 'Stroke (mm)') + '<input data-ex="s" type="number" value="200" step="10" min="1" inputmode="decimal"></label>' +
             '<label>' + T('מחזורים לדקה', 'Cycles per minute') + '<input data-ex="n" type="number" value="10" step="1" min="0" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦F = p·A⁩ (כוח תיאורטי, בלי חיכוך האטמים); צריכת אוויר ⁦Q = A·s·n·(pe + pamb)/pamb⁩ לפי ' + a('https://uk.misumi-ec.com/en/techblog/product-usage/calculating-air-consumption-volume-pneumatic-cylinders', 'MISUMI') + ', לשני כיווני התנועה, עם ⁦pamb = 1.013⁩ בר. בלי נפח הצנרת.',
                 'F = p·A (theoretical force, no seal friction); air consumption Q = A·s·n·(pe + pamb)/pamb per ' + a('https://uk.misumi-ec.com/en/techblog/product-usage/calculating-air-consumption-volume-pneumatic-cylinders', 'MISUMI') + ', for both strokes, with pamb = 1.013 bar. Piping volume not included.') + '</div>')
    h.append(card(T('מחולל ואקום ונטורי', 'Venturi vacuum generator'), venturi_fig() +
        p('אוויר דחוס עובר דרך פיה צרה ומאיץ. בצוואר המהירות גבוהה והלחץ נמוך, ולכן אוויר נשאב מהפתח הצדדי ונוצר ואקום בכוס היניקה. אין חלקים נעים, וזה מקור הוואקום הנפוץ בתפיסת מוצרים.', 'Compressed air passes through a narrow nozzle and speeds up. At the throat the speed is high and the pressure low, so air is drawn in from the side port and a vacuum forms in the suction cup. There are no moving parts, which makes it the common vacuum source for picking parts.') +
        src(a('https://en.wikipedia.org/wiki/Vacuum_ejector', 'ויקיפדיה, ⁦Vacuum ejector⁩') + '; ' + a('https://en.wikipedia.org/wiki/Venturi_effect', 'ויקיפדיה, ⁦Venturi effect⁩') + '.', a('https://en.wikipedia.org/wiki/Vacuum_ejector', 'Wikipedia, Vacuum ejector') + '; ' + a('https://en.wikipedia.org/wiki/Venturi_effect', 'Wikipedia, Venturi effect') + '.')))
    if getattr(B, 'HY_EXTRA_FIGS', None):  # batch 21 piping drawings
        h.append(B.HY_EXTRA_FIGS())
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ STRENGTH OF MATERIALS
def fbd_fig():
    o = [svg_open(440, 200, 'fbd', T('דיאגרמת גוף חופשי', 'Free body diagram'))]
    o.append(hatch(18, 30, 22, 140))
    o.append('<rect class="m-tool" x="40" y="80" width="150" height="16"/><line class="m-lead" x1="180" y1="96" x2="180" y2="128"/><rect class="bb-ring" x="164" y="128" width="32" height="26"/>')
    o.append(text(105, 74, T('זרוע מחוברת לקיר', 'arm fixed to a wall'), 'dg-lab', 'middle'))
    o.append(arrow(200, 30, 238, 30))
    o.append('<rect class="m-tool" x="260" y="80" width="150" height="16"/>')
    o.append(farrow(400, 52, 400, 78)); o.append(text(408, 64, 'F', 'dg-name'))
    o.append(farrow(262, 140, 262, 100)); o.append(text(270, 130, 'R = F', 'dg-name'))
    o.append('<path class="st-mom" d="M248,72 A22,22 0 1,0 248,104" fill="none"/>'); o.append(arrow(252, 104, 258, 104, 'st-f'))
    o.append(text(240, 60, 'M = F·L', 'dg-name', 'end'))
    o.append('<line class="m-dim" x1="262" y1="110" x2="400" y2="110"/>'); o.append(text(331, 124, 'L', 'dg-lab', 'middle'))
    o.append(text(220, 186, T('הקיר הוחלף בכוח ובמומנט שהוא מפעיל על הזרוע', 'the wall is replaced by the force and moment it applies to the arm'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def beam_fig(kind):
    cant = kind == 'cant'
    o = [svg_open(440, 236, 'bm' + kind, T('קורה זיזית: כוח גזירה ומומנט כפיפה', 'Cantilever: shear force and bending moment') if cant else T('קורה נתמכת פשוט: כוח גזירה ומומנט כפיפה', 'Simply supported beam: shear force and bending moment'))]
    x0, x1, yb = 70, 380, 44
    o.append('<rect class="m-tool" x="%d" y="%d" width="%d" height="10"/>' % (x0, yb, x1 - x0))
    if cant:
        o.append(hatch(48, 20, 22, 60)); o.append(farrow(x1 - 4, 10, x1 - 4, 42)); o.append(text(x1 - 12, 20, 'P', 'dg-name', 'end'))
    else:
        o.append('<path class="st-sup" d="M%d,%d L%d,%d L%d,%d Z"/>' % (x0, yb + 10, x0 - 9, yb + 24, x0 + 9, yb + 24))
        o.append('<circle class="st-sup" cx="%d" cy="%d" r="7"/>' % (x1, yb + 17))
        mid = (x0 + x1) / 2
        o.append(farrow(mid, 8, mid, 42)); o.append(text(mid + 8, 20, 'P', 'dg-name'))
        o.append(text(x0, yb + 38, 'P/2', 'dg-lab', 'middle')); o.append(text(x1, yb + 38, 'P/2', 'dg-lab', 'middle'))
    o.append('<line class="m-dim" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (x0, 92, x1, 92)); o.append(text((x0 + x1) / 2, 88, 'L', 'dg-lab', 'middle'))
    yv, ym = 124, 212
    o.append(text(30, yv + 4, 'V', 'dg-name', 'middle')); o.append(text(30, ym + 4, 'M', 'dg-name', 'middle'))
    o.append('<line class="dg-frame" x1="%d" y1="%d" x2="%d" y2="%d"/><line class="dg-frame" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (x0, yv, x1, yv, x0, ym, x1, ym))
    if cant:
        o.append('<rect class="st-v" x="%d" y="%d" width="%d" height="22"/>' % (x0, yv - 22, x1 - x0)); o.append(text(x1 + 6, yv - 8, 'P', 'dg-lab'))
        o.append('<path class="st-m" d="M%d,%d L%d,%d L%d,%d Z"/>' % (x0, ym, x0, ym - 46, x1, ym)); o.append(text(x0 + 6, ym - 50, T('⁦|M|⁩ מרבי = ⁦P·L⁩ ליד הקיר', '|M| max = P·L at the wall'), 'dg-lab'))
    else:
        mid = (x0 + x1) / 2
        o.append('<rect class="st-v" x="%d" y="%d" width="%s" height="16"/><rect class="st-v" x="%s" y="%d" width="%s" height="16"/>' % (x0, yv - 16, f(mid - x0), f(mid), yv, f(x1 - mid)))
        o.append(text(x0 + 6, yv - 20, '+P/2', 'dg-lab')); o.append(text(x1 + 6, yv + 13, '−P/2', 'dg-lab'))
        o.append('<path class="st-m" d="M%d,%d L%s,%d L%d,%d Z"/>' % (x0, ym, f(mid), ym - 46, x1, ym)); o.append(text(mid, ym - 52, T('⁦M⁩ מרבי = ⁦P·L/4⁩ באמצע', 'M max = P·L/4 at mid-span'), 'dg-lab', 'middle'))
    o.append(text(220, 230, T('התרשים מראה את הגודל; סימן לפי המוסכמה שבספר', 'the diagram shows magnitude; sign per your textbook convention'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def bendstress_fig():
    o = [svg_open(440, 210, 'bst', T('מאמץ כפיפה בחתך', 'Bending stress across the section'))]
    cx, cy, R1, R2 = 120, 330, 210, 250    # bent segment: arcs around a centre far below
    def arc(R):
        a0, a1 = math.radians(-112), math.radians(-68)
        return 'M%s,%s A%d,%d 0 0,1 %s,%s' % (f(cx + R * math.cos(a0)), f(cy + R * math.sin(a0)), R, R, f(cx + R * math.cos(a1)), f(cy + R * math.sin(a1)))
    a0, a1 = math.radians(-112), math.radians(-68)
    o.append('<path class="m-work" d="%s L%s,%s A%d,%d 0 0,0 %s,%s Z"/>' % (arc(R2), f(cx + R1 * math.cos(a1)), f(cy + R1 * math.sin(a1)), R1, R1, f(cx + R1 * math.cos(a0)), f(cy + R1 * math.sin(a0))))
    o.append('<path class="dg-dash" d="%s" fill="none"/>' % arc(230))
    o.append(text(cx, cy - 256, T('נלחץ', 'compressed'), 'dg-lab', 'middle')); o.append(text(cx, cy - 198, T('נמתח', 'stretched'), 'dg-lab', 'middle'))
    o.append(text(cx + 96, cy - 228, T('ציר ניטרלי', 'neutral axis'), 'dg-ax'))
    # section and linear stress profile
    sx, top, bot = 290, 40, 160
    o.append('<rect class="m-work" x="%d" y="%d" width="40" height="%d"/>' % (sx, top, bot - top))
    mid = (top + bot) / 2
    o.append('<line class="dg-dash" x1="%d" y1="%s" x2="420" y2="%s"/>' % (sx - 10, f(mid), f(mid)))
    o.append('<path class="st-c" d="M360,%d L410,%d L360,%s Z"/>' % (top, top, f(mid)))
    o.append('<path class="st-t" d="M360,%s L410,%d L360,%d Z"/>' % (f(mid), bot, bot))
    o.append('<line class="dg-frame" x1="360" y1="%d" x2="360" y2="%d"/>' % (top, bot))
    o.append(text(414, top + 4, '−σ', 'dg-lab')); o.append(text(414, bot + 4, '+σ', 'dg-lab'))
    o.append('<line class="m-dim" x1="340" y1="%s" x2="340" y2="%d"/>' % (f(mid), bot)); o.append(text(336, (mid + bot) / 2 + 4, 'c', 'dg-name', 'end'))
    o.append(text(310, 182, 'σ = M·y / I', 'dg-name', 'middle')); o.append(text(310, 200, 'σmax = M·c / I = M / Z', 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def inertia_fig():
    o = [svg_open(440, 190, 'iner', T('אותו פס, שני מנחים: מומנט אינרציה ומודול חתך', 'The same bar, two orientations: second moment and section modulus'))]
    o.append('<rect class="m-tool" x="70" y="20" width="40" height="80"/><line class="dg-dash" x1="56" y1="60" x2="124" y2="60"/>')
    o.append('<rect class="m-tool" x="270" y="40" width="80" height="40"/><line class="dg-dash" x1="256" y1="60" x2="364" y2="60"/>')
    o.append(text(90, 116, T('עומד: ⁦b = 20⁩, ⁦h = 40⁩', 'standing: b = 20, h = 40'), 'dg-lab', 'middle'))
    o.append(text(310, 116, T('שוכב: ⁦b = 40⁩, ⁦h = 20⁩', 'lying: b = 40, h = 20'), 'dg-lab', 'middle'))
    o.append(text(90, 140, 'I = 106,667 mm⁴', 'dg-name', 'middle')); o.append(text(310, 140, 'I = 26,667 mm⁴', 'dg-name', 'middle'))
    o.append(text(90, 160, 'Z = I/c = 5,333 mm³', 'dg-ax', 'middle')); o.append(text(310, 160, 'Z = I/c = 2,667 mm³', 'dg-ax', 'middle'))
    o.append(text(220, 184, 'I = b·h³ / 12', 'dg-ax', 'middle'))
    o.append(farrow(90, 0, 90, 18)); o.append(farrow(310, 20, 310, 38))
    o.append('</svg>')
    return ''.join(o)


def shear_fig():
    o = [svg_open(440, 210, 'shr', T('מאמץ גזירה: פין, חתך קורה וציר בפיתול', 'Shear stress: pin, beam section and shaft in torsion'))]
    # (a) clevis and pin in double shear
    o.append('<rect class="m-tool" x="20" y="40" width="80" height="14"/><rect class="m-tool" x="20" y="96" width="80" height="14"/><rect class="m-tool3" x="40" y="58" width="70" height="34"/>')
    o.append('<rect class="bb-ring" x="54" y="30" width="16" height="90"/>')
    o.append('<line class="m-shear" x1="44" y1="56" x2="80" y2="56"/><line class="m-shear" x1="44" y1="94" x2="80" y2="94"/>')
    o.append(farrow(124, 75, 146, 75)); o.append(text(130, 92, 'F', 'dg-name'))
    o.append(text(62, 140, T('גזירה כפולה', 'double shear'), 'dg-lab', 'middle')); o.append(text(62, 158, 'τ = F / (2·A)', 'dg-ax', 'middle'))
    # (b) rectangle with parabolic distribution
    o.append('<rect class="m-work" x="180" y="40" width="34" height="90"/><line class="dg-frame" x1="236" y1="40" x2="236" y2="130"/>')
    pts = ['236,40'] + ['%s,%s' % (f(236 + 40 * (1 - ((y - 85) / 45) ** 2)), y) for y in range(40, 131, 5)] + ['236,130']
    o.append('<path class="st-v" d="M%s Z"/>' % ' L'.join(pts))
    o.append('<line class="dg-dash" x1="172" y1="85" x2="282" y2="85"/>'); o.append(text(280, 82, 'τmax', 'dg-lab'))
    o.append(text(226, 158, 'τmax = 1.5·V / A', 'dg-ax', 'middle'))
    # (c) shaft section, linear in r
    cx, cy, r = 370, 85, 42
    o.append('<circle class="m-work" cx="%d" cy="%d" r="%d"/>' % (cx, cy, r))
    for rr in (10, 20, 30, 40):
        L = rr * 0.55
        o.append(arrow(cx - L / 2, cy - rr, cx + L / 2, cy - rr))
    o.append('<line class="m-lead" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (cx, cy, cx, cy - r))
    o.append(text(cx, 158, 'τ = T·r / J', 'dg-ax', 'middle')); o.append(text(cx, 140, T('מרבי בפני השטח', 'maximum at the surface'), 'dg-lab', 'middle'))
    o.append(text(220, 200, T('הגזירה הממוצעת ⁦V/A⁩ אינה המרבית', 'the average shear V/A is not the maximum'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def mohr_fig():
    sx, sy, txy = 80.0, -20.0, 30.0
    C = (sx + sy) / 2; R = math.hypot((sx - sy) / 2, txy); s1, s2 = C + R, C - R
    th = 0.5 * math.degrees(math.atan2(2 * txy, sx - sy))
    o = [svg_open(440, 240, 'mohr', T('אלמנט מאמץ, מאמצים ראשיים ומעגל מוהר', 'Stress element, principal stresses and Mohr\'s circle'))]
    # element
    ex, ey, h = 80, 80, 26
    o.append('<rect class="m-work" x="%d" y="%d" width="%d" height="%d"/>' % (ex - h, ey - h, 2 * h, 2 * h))
    o.append(farrow(ex + h, ey, ex + h + 26, ey) + farrow(ex - h, ey, ex - h - 26, ey))
    o.append(farrow(ex, ey - h - 14, ex, ey - h) + farrow(ex, ey + h + 14, ex, ey + h))
    o.append(arrow(ex + h + 6, ey + 14, ex + h + 6, ey - 14) + arrow(ex - h - 6, ey - 14, ex - h - 6, ey + 14) + arrow(ex - 14, ey - h - 6, ex + 14, ey - h - 6) + arrow(ex + 14, ey + h + 6, ex - 14, ey + h + 6))
    o.append(text(ex + h + 30, ey + 4, 'σx', 'dg-name')); o.append(text(ex + 6, ey - h - 18, 'σy', 'dg-name')); o.append(text(ex + h + 12, ey - 18, 'τxy', 'dg-lab'))
    # rotated element
    rx, ry = 80, 190
    o.append('<g transform="rotate(%s %d %d)"><rect class="m-work" x="%d" y="%d" width="36" height="36"/>%s%s</g>' % (f(-th), rx, ry, rx - 18, ry - 18,
             farrow(rx + 18, ry, rx + 46, ry) + farrow(rx - 18, ry, rx - 46, ry), farrow(rx, ry - 18, rx, ry - 24) + farrow(rx, ry + 24, rx, ry + 18)))
    o.append(text(rx + 46, ry - 16, 'σ1', 'dg-name')); o.append(text(rx - 6, ry + 44, T('מסובב ⁦θp⁩: אין גזירה', 'rotated θp: no shear'), 'dg-ax', 'middle'))
    # Mohr circle
    ox, oy, k = 250, 120, 1.25
    X = lambda s: ox + k * (s + 30)
    o.append('<line class="dg-frame" x1="%s" y1="%d" x2="434" y2="%d"/><line class="dg-frame" x1="%s" y1="30" x2="%s" y2="212"/>' % (f(X(-48)), oy, oy, f(X(0)), f(X(0))))
    o.append(text(432, oy - 6, 'σ', 'dg-name', 'end')); o.append(text(X(0) + 6, 40, 'τ', 'dg-name'))
    o.append('<circle class="st-mohr" cx="%s" cy="%d" r="%s"/>' % (f(X(C)), oy, f(k * R)))
    px, py, qx, qy = X(sx), oy + k * txy, X(sy), oy - k * txy
    o.append('<line class="m-lead" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(px), f(py), f(qx), f(qy)))
    o.append('<circle class="dg-pt" cx="%s" cy="%s" r="3.5"/><circle class="dg-pt" cx="%s" cy="%s" r="3.5"/>' % (f(px), f(py), f(qx), f(qy)))
    o.append(text(px - 8, py + 16, 'X(σx, τxy)', 'dg-ax', 'end')); o.append(text(qx - 6, qy - 6, 'Y(σy, −τxy)', 'dg-ax', 'end'))
    for s, lab in ((s1, 'σ1'), (s2, 'σ2'), (C, 'C')):
        o.append('<circle class="jd-pt" cx="%s" cy="%d" r="3"/>' % (f(X(s)), oy)); o.append(text(X(s), oy + 16, lab, 'dg-lab', 'middle'))
    o.append('<line class="m-dim" x1="%s" y1="%d" x2="%s" y2="%s"/>' % (f(X(C)), oy, f(X(C)), f(oy - k * R))); o.append(text(X(C) + 4, oy - k * R / 2, 'R = τmax', 'dg-lab'))
    o.append(text(340, 232, 'σx = 80, σy = −20, τxy = 30 MPa', 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def kt_fig():
    o = [svg_open(440, 220, 'ktf', T('ריכוז מאמצים סביב חור', 'Stress concentration around a hole'))]
    hx, hy, ha = 110, 110, 22
    o.append('<rect class="m-work" x="20" y="40" width="180" height="140"/>')
    for y0 in range(52, 180, 14):
        d = y0 - hy; side = 1 if d > 0 else -1; amp = 0 if abs(d) > 60 else (ha * ha / max(abs(d), ha) - ha * ha / 60) * 0.9 * side
        pts = ['%s,%s' % (f(x), f(y0 + amp * math.exp(-((x - hx) / 28.0) ** 2))) for x in range(22, 199, 4)]
        o.append('<polyline class="st-flow" points="%s"/>' % ' '.join(pts))
    o.append('<circle class="m-hole2" cx="%d" cy="%d" r="%d"/>' % (hx, hy, ha))
    o.append('<circle class="st-hot" cx="%d" cy="%d" r="5"/><circle class="st-hot" cx="%d" cy="%d" r="5"/>' % (hx, hy - ha, hx, hy + ha))
    o.append(farrow(20, 110, 4, 110) + farrow(200, 110, 216, 110)); o.append(text(110, 32, T('קווי זרימת המאמץ מתקבצים ליד החור', 'stress flow lines crowd near the hole'), 'dg-ax', 'middle'))
    # graph of sigma/sigma0 along the transverse line
    gx0, gy0, gx1, gy1 = 260, 180, 424, 40
    o.append('<line class="dg-frame" x1="%d" y1="%d" x2="%d" y2="%d"/><line class="dg-frame" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (gx0, gy0, gx1, gy0, gx0, gy0, gx0, gy1))
    Y = lambda v: gy0 - (v - 0) / 3.2 * (gy0 - gy1)
    Xr = lambda r: gx0 + (r - 1) / 3.0 * (gx1 - gx0)
    pts = ['%s,%s' % (f(Xr(r)), f(Y(1 + 0.5 / r ** 2 + 1.5 / r ** 4))) for r in [1 + i * 0.05 for i in range(61)]]
    o.append('<polyline class="m-curve" points="%s"/>' % ' '.join(pts))
    o.append('<line class="dg-dash" x1="%d" y1="%s" x2="%d" y2="%s"/>' % (gx0, f(Y(1)), gx1, f(Y(1))))
    o.append(text(gx0 - 4, Y(3) + 4, '3', 'dg-lab', 'end')); o.append(text(gx0 - 4, Y(1) + 4, '1', 'dg-lab', 'end'))
    o.append(text(gx0 + 26, Y(2.7), 'Kt = 3', 'dg-name'))
    o.append(text((gx0 + gx1) / 2, gy0 + 32, T('מרחק ממרכז החור ⁦r/a⁩', 'distance from the hole centre r/a'), 'dg-ax', 'middle')); o.append(text(gx0, gy1 - 8, 'σ / σ0', 'dg-ax'))
    o.append(text(Xr(1), gy0 + 15, '1', 'dg-ax', 'middle')); o.append(text(Xr(4), gy0 + 15, '4', 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def undercut_fig():
    o = [svg_open(440, 190, 'udc', T('חריץ שחרור לפי ⁦DIN 509⁩: צורה ⁦E⁩ וצורה ⁦F⁩', 'Relief groove per DIN 509: type E and type F'))]
    def panel(x0, kind):
        s = []
        yS, yL, xf = 120, 50, x0 + 120     # small-diameter surface, shoulder top, shoulder face
        if kind == 'E':
            d = 'M%d,180 V%d H%d V%d Q%d,%d %d,%d V%d H%d V180 Z' % (x0, yS, xf - 26, yS + 8, xf - 10, yS + 8, xf, yS - 2, yL, x0 + 190, )
        else:
            d = 'M%d,180 V%d H%d V%d Q%d,%d %d,%d V%d H%d V%d H%d V180 Z' % (x0, yS, xf - 24, yS + 8, xf + 6, yS + 8, xf + 6, yS - 8, yL + 40, xf, yL, x0 + 190)
        s.append('<path class="m-work" d="%s"/>' % d)
        s.append('<line class="dg-dash" x1="%d" y1="178" x2="%d" y2="178"/>' % (x0 - 6, x0 + 196))
        s.append('<line class="m-dim" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (xf - 26, yS + 18, xf + (6 if kind == 'F' else 0), yS + 18)); s.append(text(xf - 10, yS + 32, 'f', 'dg-name', 'middle'))
        s.append(text(xf - 40, yS + 6, 't1', 'dg-name', 'end')); s.append(text(xf + 10, yS - 14, 'r', 'dg-name'))
        if kind == 'F':
            s.append(text(xf + 14, yL + 34, 't2', 'dg-name'))
        s.append(text(x0 + 95, 24, T('צורה ⁦E⁩', 'type E') if kind == 'E' else T('צורה ⁦F⁩', 'type F'), 'dg-lab', 'middle'))
        s.append(text(x0 + 95, 40, T('הגליל ממשיך לעיבוד', 'cylinder machined further') if kind == 'E' else T('הגליל והפנים ממשיכים לעיבוד', 'cylinder and face machined further'), 'dg-ax', 'middle'))
        return ''.join(s)
    o.append(panel(20, 'E')); o.append(panel(232, 'F'))
    o.append('</svg>')
    return ''.join(o)


def buckle_fig():
    o = [svg_open(440, 230, 'bkl', T('קריסת עמוד: תנאי קצה ואורך אפקטיבי', 'Column buckling: end conditions and effective length'))]
    cols = [('pp', 1.0, T('פרק-פרק', 'pinned-pinned')), ('ff0', 2.0, T('קבוע-חופשי', 'fixed-free')), ('fp', 0.7, T('קבוע-פרק', 'fixed-pinned')), ('ffx', 0.5, T('קבוע-קבוע', 'fixed-fixed'))]
    yt, yb, A = 40, 180, 16
    for i, (k, K, lab) in enumerate(cols):
        x = 70 + i * 100
        pts = []
        for j in range(41):
            s = j / 40.0     # s = 0 at the bottom
            if k == 'pp': w = math.sin(math.pi * s)
            elif k == 'ff0': w = 1 - math.cos(math.pi * s / 2)
            elif k == 'ffx': w = (1 - math.cos(2 * math.pi * s)) / 2
            else:
                b = 4.4934; w = (math.sin(b * s) - b * math.cos(b * s) - b * s + b) / 7.2
            pts.append('%s,%s' % (f(x + A * w), f(yb - s * (yb - yt))))
        o.append('<line class="dg-dash" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (x, yt, x, yb))
        o.append('<polyline class="st-col" points="%s"/>' % ' '.join(pts))
        fixed_b = k in ('ff0', 'fp', 'ffx'); fixed_t = k == 'ffx'
        o.append(hatch(x - 16, yb, 32, 10) if fixed_b else '<path class="st-sup" d="M%d,%d L%d,%d L%d,%d Z"/>' % (x, yb, x - 8, yb + 12, x + 8, yb + 12))
        if k != 'ff0':
            o.append(hatch(x - 16, yt - 10, 32, 10) if fixed_t else '<path class="st-sup" d="M%d,%d L%d,%d L%d,%d Z"/>' % (x, yt, x - 8, yt - 12, x + 8, yt - 12))
        o.append(farrow(x, yt - 28 if k != 'ff0' else yt - 18, x, yt - (14 if k != 'ff0' else 2)))
        o.append(text(x, 210, lab, 'dg-lab', 'middle')); o.append(text(x, 226, 'K = %s' % ('%g' % K), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def hooke_fig():
    o = [svg_open(440, 200, 'hok', T('חוק הוק ומאמץ תרמי', 'Hooke\'s law and thermal stress'))]
    o.append(hatch(20, 20, 16, 50)); o.append('<rect class="m-tool" x="36" y="36" width="200" height="18"/><rect class="m-old" x="236" y="36" width="24" height="18" fill="none"/>')
    o.append(farrow(262, 45, 296, 45)); o.append(text(300, 50, 'F', 'dg-name'))
    o.append('<line class="m-dim" x1="36" y1="66" x2="236" y2="66"/>'); o.append(text(136, 80, 'L', 'dg-lab', 'middle'))
    o.append('<line class="m-dim" x1="236" y1="66" x2="260" y2="66"/>'); o.append(text(248, 80, 'ΔL', 'dg-lab', 'middle'))
    o.append(text(370, 40, 'σ = F/A', 'dg-ax', 'middle')); o.append(text(370, 56, 'ε = ΔL/L', 'dg-ax', 'middle')); o.append(text(370, 72, 'σ = E·ε', 'dg-name', 'middle'))
    o.append(hatch(20, 110, 16, 60)); o.append(hatch(276, 110, 16, 60)); o.append('<rect class="st-hotbar" x="36" y="130" width="240" height="20"/>')
    o.append(farrow(60, 140, 40, 140) + farrow(252, 140, 272, 140))
    o.append(text(156, 124, T('מחממים ב-⁦ΔT⁩, והקירות לא נותנים להתארך', 'heated by ΔT, the walls stop it growing'), 'dg-lab', 'middle'))
    o.append(text(156, 172, T('מאמץ לחיצה ⁦σ = E·α·ΔT⁩', 'compressive stress σ = E·α·ΔT'), 'dg-name', 'middle'))
    o.append(text(370, 140, T('לא תלוי באורך', 'independent of length'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def shearc_fig():
    o = [svg_open(440, 190, 'shc', T('מרכז גזירה בפרופיל ⁦U⁩', 'Shear centre of a channel'))]
    def chan(x0, at_sc):
        s = ['<path class="m-tool" d="M%d,40 H%d V52 H%d V128 H%d V140 H%d Z"/>' % (x0, x0 + 70, x0 + 12, x0 + 70, x0)]
        if at_sc:
            s.append('<circle class="dg-pt" cx="%d" cy="90" r="4"/>' % (x0 - 24))
            s.append(farrow(x0 - 24, 4, x0 - 24, 34)); s.append('<line class="m-lead" x1="%d" y1="34" x2="%d" y2="86"/>' % (x0 - 24, x0 - 24))
            s.append('<line class="m-dim" x1="%d" y1="152" x2="%d" y2="152"/>' % (x0 - 24, x0 + 6)); s.append(text(x0 - 9, 166, 'e', 'dg-name', 'middle'))
            s.append(text(x0 + 35, 184, T('כוח במרכז הגזירה: כפיפה בלבד', 'load at the shear centre: bending only'), 'dg-lab', 'middle'))
        else:
            s.append(farrow(x0 + 30, 4, x0 + 30, 36))
            s.append('<path class="st-mom" d="M%d,80 A26,26 0 1,1 %d,110" fill="none"/>' % (x0 + 10, x0 + 30))
            s.append(text(x0 + 35, 184, T('כוח במרכז הכובד: כפיפה ופיתול', 'load at the centroid: bending and twist'), 'dg-lab', 'middle'))
        return ''.join(s)
    o.append(chan(90, False)); o.append(chan(300, True))
    o.append('</svg>')
    return ''.join(o)


def fea_fig():
    o = [svg_open(440, 230, 'fea', T('ניתוח אלמנטים סופיים: רשת, תנאי שפה ועומס', 'Finite element analysis: mesh, boundary conditions and load'))]
    cid = 'fea-clip-' + B.LANG
    shape = 'M40,30 H80 V134 A16,16 0 0,0 96,150 H400 V190 H40 Z'
    o.append('<clipPath id="%s"><path d="%s"/></clipPath>' % (cid, shape))
    o.append('<path class="m-work" d="%s"/>' % shape)
    g = ['<g clip-path="url(#%s)">' % cid]
    for x in range(40, 401, 20): g.append('<line class="st-mesh" x1="%d" y1="30" x2="%d" y2="190"/>' % (x, x))
    for y in range(30, 191, 20): g.append('<line class="st-mesh" x1="40" y1="%d" x2="400" y2="%d"/>' % (y, y))
    for x in range(40, 400, 20):
        for y in range(30, 190, 20): g.append('<line class="st-mesh" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (x, y + 20, x + 20, y))
    for x in range(60, 141, 5): g.append('<line class="st-mesh fine" x1="%d" y1="110" x2="%d" y2="190"/>' % (x, x))
    for y in range(110, 191, 5): g.append('<line class="st-mesh fine" x1="60" y1="%d" x2="140" y2="%d"/>' % (y, y))
    g.append('<circle class="st-heat" cx="84" cy="146" r="22"/></g>')
    o.append(''.join(g))
    o.append('<path class="dg-ln thin" d="%s"/>' % shape)
    o.append(hatch(30, 14, 60, 16)); o.append(text(96, 26, T('תנאי שפה: קיבוע', 'boundary condition: fixed'), 'dg-lab'))
    o.append(farrow(392, 150, 392, 186)); o.append(text(386, 144, T('עומס', 'load'), 'dg-lab', 'end'))
    o.append(text(150, 96, T('רשת צפופה ליד הפינה', 'fine mesh near the corner'), 'dg-lab'))
    o.append('<line class="m-lead" x1="148" y1="100" x2="110" y2="130"/>')
    o.append(text(120, 214, T('ריכוז מאמצים ברדיוס', 'stress concentration at the fillet'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def modes_fig():
    o = [svg_open(440, 226, 'mod', T('שלושת אופני הרטט הראשונים של קורה זיזית', 'The first three vibration modes of a cantilever'))]
    o.append(hatch(30, 60, 20, 130))
    x0, x1, y0 = 50, 400, 125
    o.append('<line class="dg-dash" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (x0, y0, x1, y0))
    for n, (bl, cls, lab) in enumerate(((1.8751, 'md1', 'f1'), (4.6941, 'md2', 'f2 ≈ 6.27·f1'), (7.8548, 'md3', 'f3 ≈ 17.5·f1'))):
        sg = (math.cosh(bl) + math.cos(bl)) / (math.sinh(bl) + math.sin(bl))
        def w(s): return math.cosh(bl * s) - math.cos(bl * s) - sg * (math.sinh(bl * s) - math.sin(bl * s))
        tip = w(1.0)
        pts = ['%s,%s' % (f(x0 + s * (x1 - x0)), f(y0 - 52 * w(s) / tip)) for s in [i / 80.0 for i in range(81)]]
        o.append('<polyline class="st-mode %s" points="%s"/>' % (cls, ' '.join(pts)))
        o.append(text(70, 16 + n * 15, T('אופן %d: ' % (n + 1), 'Mode %d: ' % (n + 1)) + lab, 'dg-lab ' + cls))
    o.append(text(225, 216, T('בכל אופן נקודות שבהן הקורה לא זזה (צמתים): אין באופן 1, אחת באופן 2, שתיים באופן 3', 'nodes (points that do not move): none in mode 1, one in mode 2, two in mode 3'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def stress_tab():
    h = ['<div id="str-figs" class="str-sec"><div class="dg-col">']
    h.append(card(T('דיאגרמת גוף חופשי', 'Free body diagram'), fbd_fig() +
        p('הצעד הראשון בכל חישוב חוזק: מבודדים את החלק, ומחליפים כל תמיכה, קיר או חלק שכן בכוחות ובמומנטים שהוא מפעיל. אחר כך כותבים שסכום הכוחות וסכום המומנטים שווים לאפס, ומוצאים את הלא-ידועים.', 'The first step in every strength calculation: isolate the part and replace each support, wall or neighbouring part with the forces and moments it applies. Then write that the sum of forces and the sum of moments are zero, and solve for the unknowns.')))
    h.append(card(T('קורה נתמכת פשוט וקורה זיזית', 'Simply supported beam and cantilever'), beam_fig('ss') + beam_fig('cant') +
        p('תרשים כוח הגזירה ⁦V⁩ מראה את הכוח הפנימי בכל חתך, ותרשים המומנט ⁦M⁩ את מומנט הכפיפה. המאמץ הגדול ביותר נמצא איפה ש-⁦M⁩ מרבי: באמצע הקורה הנתמכת, וליד הקיר בזיזית. נוסחאות השקיעה והמחשבון: בלשונית "קורות וצירים".', 'The shear force diagram V shows the internal force at each section, and the moment diagram M the bending moment. The largest stress is where M is greatest: at mid-span of the simply supported beam, and at the wall for the cantilever. Deflection formulas and the calculator: in the "Beams & shafts" tab.') +
        src('המומנטים המרביים ⁦PL/4⁩ ו-⁦PL⁩ כמו בטבלת "קורות וצירים"; גזירה של ⁦P/2⁩ בקורה הנתמכת לפי ' + a('https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory', 'ויקיפדיה, ⁦Euler–Bernoulli beam theory⁩') + '.', 'the maximum moments PL/4 and PL as in the "Beams & shafts" table; shear of P/2 in the simply supported beam per ' + a('https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory', 'Wikipedia, Euler–Bernoulli beam theory') + '.')))
    h.append(card(T('מאמץ כפיפה, מומנט אינרציה ומודול חתך', 'Bending stress, second moment of area and section modulus'), bendstress_fig() + inertia_fig() +
        p('בכפיפה צד אחד נלחץ והצד השני נמתח. המאמץ משתנה בקו ישר עם המרחק ⁦y⁩ מהציר הניטרלי, שעובר במרכז הכובד של החתך. מומנט האינרציה ⁦I⁩ מתאר כמה החומר רחוק מהציר, ומודול החתך ⁦Z = I/c⁩ נותן ישר את המאמץ המרבי.', 'In bending one side is compressed and the other stretched. The stress varies linearly with the distance y from the neutral axis, which passes through the centroid of the section. The second moment of area I describes how far the material is from the axis, and the section modulus Z = I/c gives the maximum stress directly.') +
        p('אותו פס, באותו משקל: עומד הוא קשיח פי ⁦4⁩ וחזק פי ⁦2⁩ מאשר שוכב. החישוב המלא בדוגמה 1 בלשונית "דוגמאות פתורות".', 'The same bar, same weight: standing it is 4 times stiffer and 2 times stronger than lying. The full calculation is example 1 in the "Worked examples" tab.') +
        src(a('https://en.wikipedia.org/wiki/Neutral_axis', 'ויקיפדיה, ⁦Neutral axis⁩') + '; ⁦I = bh³/12⁩ כמו בדוגמה 1 ובמחשבון תכונות החתך.', a('https://en.wikipedia.org/wiki/Neutral_axis', 'Wikipedia, Neutral axis') + '; I = bh³/12 as in example 1 and the section properties calculator.')))
    h.append(card(T('מאמץ גזירה', 'Shear stress'), shear_fig() +
        p('בפין בגזירה כפולה הכוח מתחלק בין שני מישורים. בקורה מלבנית הגזירה מתפלגת כפרבולה: אפס בקצוות ומרבית בציר הניטרלי, פי ⁦1.5⁩ מהממוצע. בציר בפיתול הגזירה גדלה בקו ישר מהמרכז ומרבית בפני השטח.', 'In a pin in double shear the force is shared between two planes. In a rectangular beam the shear is parabolic: zero at the edges and greatest at the neutral axis, 1.5 times the average. In a shaft in torsion the shear grows linearly from the centre and is greatest at the surface.') +
        src('⁦τmax = 1.5·V/A⁩ לפי ' + a('https://www.informit.com/articles/article.aspx?p=2982118&seqNum=7', 'InformIT, ⁦Shear stress in beams⁩') + '; ⁦τ = T·r/J⁩ לפי ' + a('https://en.wikipedia.org/wiki/Torsion_(mechanics)', 'ויקיפדיה, ⁦Torsion⁩') + '.', 'τmax = 1.5·V/A per ' + a('https://www.informit.com/articles/article.aspx?p=2982118&seqNum=7', 'InformIT, Shear stress in beams') + '; τ = T·r/J per ' + a('https://en.wikipedia.org/wiki/Torsion_(mechanics)', 'Wikipedia, Torsion') + '.')))
    h.append(card(T('מאמצים ראשיים, מעגל מוהר ופון מיזס', 'Principal stresses, Mohr\'s circle and von Mises'), mohr_fig() +
        p('כל נקודה בחלק נמצאת במצב מאמץ: מאמצים נורמליים וגזירה על פאות האלמנט. כשמסובבים את האלמנט לזווית ⁦θp⁩, הגזירה נעלמת ונשארים המאמצים הראשיים ⁦σ1⁩ ו-⁦σ2⁩. במעגל מוהר כל נקודה היא פאה בזווית אחרת; הרדיוס הוא מאמץ הגזירה המרבי. מאמץ פון מיזס מצרף הכול למספר אחד שמשווים לגבול הכניעה.', 'Every point in a part is in a state of stress: normal and shear stresses on the faces of an element. Rotating the element to the angle θp removes the shear and leaves the principal stresses σ1 and σ2. On Mohr\'s circle each point is a face at a different angle; the radius is the maximum shear stress. The von Mises stress combines it all into one number to compare with the yield strength.')))
    h.append('<div class="machine-card" data-fig="mohr-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מאמצים ראשיים ומקדם ביטחון', 'Worked example: principal stresses and safety factor') + '</div>' +
             '<div class="ex-in"><label>' + T('⁦σx⁩ (מגה-פסקל)', 'σx (MPa)') + '<input data-ex="sx" type="number" value="80" step="5" inputmode="decimal"></label>' +
             '<label>' + T('⁦σy⁩ (מגה-פסקל)', 'σy (MPa)') + '<input data-ex="sy" type="number" value="-20" step="5" inputmode="decimal"></label>' +
             '<label>' + T('⁦τxy⁩ (מגה-פסקל)', 'τxy (MPa)') + '<input data-ex="t" type="number" value="30" step="5" inputmode="decimal"></label>' +
             '<label>' + T('גבול כניעה ⁦Sy⁩ (מגה-פסקל)', 'Yield strength Sy (MPa)') + '<input data-ex="sy0" type="number" value="250" step="10" min="1" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('מרכז ורדיוס המעגל לפי ' + a('https://en.wikipedia.org/wiki/Mohr%27s_circle', 'ויקיפדיה, ⁦Mohr\'s circle⁩') + '; ⁦σvm = √(σ1² − σ1σ2 + σ2²)⁩ במאמץ מישורי לפי ' + a('https://en.wikipedia.org/wiki/Von_Mises_yield_criterion', 'ויקיפדיה, ⁦von Mises yield criterion⁩') + '. ⁦Sy = 250⁩ מגה-פסקל הוא ערך הדגמה.',
                 'the circle centre and radius per ' + a('https://en.wikipedia.org/wiki/Mohr%27s_circle', 'Wikipedia, Mohr\'s circle') + '; σvm = √(σ1² − σ1σ2 + σ2²) in plane stress per ' + a('https://en.wikipedia.org/wiki/Von_Mises_yield_criterion', 'Wikipedia, von Mises yield criterion') + '. Sy = 250 MPa is a demo value.') + '</div>')
    h.append(card(T('מקדם ריכוז מאמצים', 'Stress concentration factor'), kt_fig() +
        p('חור, חריץ או מדרגה מכריחים את קווי המאמץ לעקוף, והם מתקבצים בשפה. בחור עגול בלוח רחב המאמץ בשפה גדול פי ⁦3⁩ מהמאמץ הרחוק, ויורד מהר: במרחק של קוטר אחד הוא כבר קרוב לערך הרחוק. ערכי ⁦Kt⁩ למדרגות וחריצים: בלשונית "ריכוז מאמצים".', 'A hole, notch or step forces the stress lines to detour, and they crowd at the edge. At a round hole in a wide plate the edge stress is 3 times the remote stress, and it falls off fast: one diameter away it is already close to the remote value. Kt values for steps and grooves: in the "Stress concentration" tab.') +
        src('⁦Kt = 3⁩ לפי ' + a('https://en.wikipedia.org/wiki/Stress_concentration', 'ויקיפדיה, ⁦Stress concentration⁩') + '; העקומה מחושבת ממשוואות קירש ' + a('https://en.wikipedia.org/wiki/Kirsch_equations', '(ויקיפדיה)') + ' על הקו הניצב לעומס.', 'Kt = 3 per ' + a('https://en.wikipedia.org/wiki/Stress_concentration', 'Wikipedia, Stress concentration') + '; the curve is computed from the Kirsch equations ' + a('https://en.wikipedia.org/wiki/Kirsch_equations', '(Wikipedia)') + ' on the line perpendicular to the load.')))
    h.append(card(T('חריץ שחרור לפי ⁦DIN 509⁩', 'Relief groove per DIN 509'), undercut_fig() +
        p('חריץ שחרור בפינה של ציר מדורג נותן מקום לאבן ההשחזה או לכלי, וגם מאפשר לחלק שמתלבש להישען על הכתף עד הסוף. בצורה ⁦E⁩ ממשיכים לעבד רק את הגליל; בצורה ⁦F⁩ את הגליל ואת הפנים. הרדיוס ⁦r⁩ בתחתית מקטין את ריכוז המאמצים לעומת פינה חדה.', 'A relief groove at the corner of a stepped shaft gives room for the grinding wheel or tool, and lets the mating part sit fully against the shoulder. In type E only the cylinder is machined further; in type F both the cylinder and the face. The radius r at the bottom lowers the stress concentration compared with a sharp corner.') +
        src('סוגי ⁦E⁩ ו-⁦F⁩ לפי ' + a('https://www.din.de/de/mitwirken/normenausschuesse/natg/veroeffentlichungen/wdc-beuth:din21:359215693/toc-3429276/download', 'תוכן ⁦DIN 509:2022⁩') + '; משמעות ⁦t1⁩, ⁦f⁩, ⁦r⁩ והשימוש בכל צורה לפי ' + a('https://www.scribd.com/document/486770621/IS-3428-Relief-Groves-pdf', '⁦IS 3428⁩ (המבוסס על ⁦DIN 509⁩)') + '. את המידות לוקחים מטבלת התקן לפי הקוטר.',
            'types E and F per the ' + a('https://www.din.de/de/mitwirken/normenausschuesse/natg/veroeffentlichungen/wdc-beuth:din21:359215693/toc-3429276/download', 'DIN 509:2022 contents') + '; the meaning of t1, f, r and the use of each type per ' + a('https://www.scribd.com/document/486770621/IS-3428-Relief-Groves-pdf', 'IS 3428 (based on DIN 509)') + '. Take the dimensions from the standard table by diameter.')))
    h.append(card(T('קריסה של עמוד', 'Column buckling'), buckle_fig() +
        p('עמוד ארוך ודק בלחיצה נכשל בכפיפה פתאומית לצד, לפני שהחומר נכנע. העומס הקריטי תלוי באורך האפקטיבי ⁦K·L⁩: קצה קבוע מקצר אותו, קצה חופשי מאריך. החישוב בדוגמה 3 ובמחשבון אוילר.', 'A long, slender column in compression fails by suddenly bowing sideways, before the material yields. The critical load depends on the effective length K·L: a fixed end shortens it, a free end lengthens it. The calculation is in example 3 and in the Euler calculator.') +
        src('מקדמי ⁦K⁩ לפי ' + a('https://en.wikipedia.org/wiki/Buckling', 'ויקיפדיה, ⁦Buckling⁩') + ' (קבוע-פרק ⁦0.699⁩); צורות הקריסה מחושבות מפתרון המשוואה.', 'K factors per ' + a('https://en.wikipedia.org/wiki/Buckling', 'Wikipedia, Buckling') + ' (fixed-pinned 0.699); the buckled shapes are computed from the solution of the equation.')))
    h.append(card(T('עיבור, חוק הוק ומאמץ תרמי', 'Strain, Hooke\'s law and thermal stress'), hooke_fig() +
        p('עיבור הוא שינוי אורך יחסי. בתחום האלסטי המאמץ שווה לעיבור כפול מודול האלסטיות. כשמוט שמחומם לא יכול להתארך, הקירות דוחפים אותו בחזרה בדיוק בכמות שהחום היה מאריך אותו, ונוצר מאמץ לחיצה שלא תלוי באורך.', 'Strain is the relative change in length. In the elastic range stress equals strain times the modulus. When a heated bar cannot grow, the walls push it back by exactly the amount the heat would have lengthened it, giving a compressive stress that does not depend on the length.') +
        src(a('https://en.wikipedia.org/wiki/Thermal_stress', 'ויקיפדיה, ⁦Thermal stress⁩') + '; חוק הוק: בלשונית "מושגי יסוד".', a('https://en.wikipedia.org/wiki/Thermal_stress', 'Wikipedia, Thermal stress') + '; Hooke\'s law: in the "Basic concepts" tab.')))
    h.append('<div class="machine-card" data-fig="rod-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מוט במתיחה', 'Worked example: a bar in tension') + '</div>' +
             '<div class="ex-in"><label>' + T('כוח ⁦F⁩ (ניוטון)', 'Force F (N)') + '<input data-ex="f" type="number" value="20000" step="1000" min="0" inputmode="decimal"></label>' +
             '<label>' + T('קוטר ⁦d⁩ (מ"מ)', 'Diameter d (mm)') + '<input data-ex="d" type="number" value="12" step="1" min="0.1" inputmode="decimal"></label>' +
             '<label>' + T('אורך ⁦L⁩ (מ"מ)', 'Length L (mm)') + '<input data-ex="l" type="number" value="500" step="10" min="1" inputmode="decimal"></label>' +
             '<label>' + T('מודול ⁦E⁩ (ג׳יגה-פסקל)', 'Modulus E (GPa)') + '<input data-ex="e" type="number" value="200" step="5" min="1" inputmode="decimal"></label>' +
             '<label>' + T('גבול כניעה ⁦Sy⁩ (מגה-פסקל)', 'Yield strength Sy (MPa)') + '<input data-ex="sy" type="number" value="250" step="10" min="1" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦σ = F/A⁩, ⁦ε = σ/E⁩, ⁦δ = F·L/(A·E)⁩ ו-⁦n = Sy/σ⁩ כמו בלשונית "מושגי יסוד" ובדוגמאות הפתורות. ⁦E⁩ ו-⁦Sy⁩ הם ערכי הדגמה לפלדה רכה.', 'σ = F/A, ε = σ/E, δ = F·L/(A·E) and n = Sy/σ as in the "Basic concepts" tab and the worked examples. E and Sy are mild-steel demo values.') + '</div>')
    h.append('<div class="machine-card" data-fig="thermal-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מאמץ תרמי', 'Worked example: thermal stress') + '</div>' +
             '<div class="ex-in"><label>' + T('שינוי טמפרטורה ⁦ΔT⁩ (מעלות)', 'Temperature change ΔT (°C)') + '<input data-ex="dt" type="number" value="50" step="5" inputmode="decimal"></label>' +
             '<label>' + T('מודול ⁦E⁩ (ג׳יגה-פסקל)', 'Modulus E (GPa)') + '<input data-ex="e" type="number" value="200" step="5" min="1" inputmode="decimal"></label>' +
             '<label>' + T('מקדם התפשטות ⁦α⁩ (⁦10⁻⁶⁩ לכל מעלה)', 'Expansion α (10⁻⁶ per °C)') + '<input data-ex="a" type="number" value="12" step="0.5" min="0" inputmode="decimal"></label>' +
             '<label>' + T('אורך ⁦L⁩ (מ"מ)', 'Length L (mm)') + '<input data-ex="l" type="number" value="1000" step="50" min="1" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦σ = E·α·ΔT⁩ לפי ' + a('https://en.wikipedia.org/wiki/Thermal_stress', 'ויקיפדיה, ⁦Thermal stress⁩') + '. ⁦E⁩ ו-⁦α⁩ הם ערכי הדגמה לפלדה; ערכים לכל חומר בעמוד החומרים.', 'σ = E·α·ΔT per ' + a('https://en.wikipedia.org/wiki/Thermal_stress', 'Wikipedia, Thermal stress') + '. E and α are steel demo values; values for each material on the materials page.') + '</div>')
    h.append(card(T('מרכז גזירה', 'Shear centre'), shearc_fig() +
        p('בפרופיל פתוח ולא סימטרי, כמו ⁦U⁩, כוח שעובר במרכז הכובד גם מפתל את הפרופיל. יש נקודה אחת, מרכז הגזירה, שכוח שעובר בה מכופף בלי לפתל. בפרופיל ⁦U⁩ היא מחוץ לגב, בצד שמול הכנפיים.', 'In an open, unsymmetric section such as a channel, a load through the centroid also twists it. There is one point, the shear centre, where a load bends the section without twisting it. In a channel it lies outside the web, on the side away from the flanges.') +
        src(a('https://en.wikipedia.org/wiki/Shear_flow', 'ויקיפדיה, ⁦Shear flow⁩') + '; ' + a('https://en.wikipedia.org/wiki/Structural_channel', 'ויקיפדיה, ⁦Structural channel⁩') + '. השרטוט סכמטי.', a('https://en.wikipedia.org/wiki/Shear_flow', 'Wikipedia, Shear flow') + '; ' + a('https://en.wikipedia.org/wiki/Structural_channel', 'Wikipedia, Structural channel') + '. The drawing is schematic.')))
    h.append(card(T('ניתוח אלמנטים סופיים', 'Finite element analysis'), fea_fig() +
        p('בשיטת האלמנטים הסופיים מחלקים את החלק לרשת של אלמנטים קטנים, ופותרים משוואות לכל צומת. תנאי השפה אומרים לתוכנה איפה החלק מקובע ואיפה פועל העומס; תנאי שפה שגויים נותנים תוצאה שגויה גם ברשת מושלמת. ליד פינות וחורים מצופפים את הרשת, כי שם המאמץ משתנה מהר.', 'In the finite element method the part is divided into a mesh of small elements, and equations are solved at each node. The boundary conditions tell the software where the part is held and where the load acts; wrong boundary conditions give a wrong answer even with a perfect mesh. Near corners and holes the mesh is refined, because the stress changes fast there.') +
        src(a('https://en.wikipedia.org/wiki/Finite_element_method', 'ויקיפדיה, ⁦Finite element method⁩') + '; ' + a('https://en.wikipedia.org/wiki/Finite_element_method_in_structural_mechanics', 'ויקיפדיה, ⁦FEM in structural mechanics⁩') + '. מבוא נוסף: בלשונית "מבוא ל-⁦FEA⁩".', a('https://en.wikipedia.org/wiki/Finite_element_method', 'Wikipedia, Finite element method') + '; ' + a('https://en.wikipedia.org/wiki/Finite_element_method_in_structural_mechanics', 'Wikipedia, FEM in structural mechanics') + '. More in the "Intro to FEA" tab.')))
    h.append(card(T('תדר עצמי וניתוח מודלי', 'Natural frequency and modal analysis'), modes_fig() +
        p('לכל מבנה יש תדרים עצמיים, ולכל תדר צורת רטט משלו. אם כוח מחזורי, כמו ציר שמסתובב, פוגע בתדר עצמי, הרטט גדל מאוד (תהודה). ניתוח מודלי מוצא את התדרים ואת הצורות, כדי להרחיק אותם מתדרי העבודה.', 'Every structure has natural frequencies, each with its own vibration shape. If a periodic force, such as a rotating shaft, hits a natural frequency, the vibration grows sharply (resonance). Modal analysis finds the frequencies and shapes so they can be kept away from the operating frequencies.') +
        src('ערכי ⁦βL⁩ של ⁦1.875⁩, ⁦4.694⁩, ⁦7.855⁩ וצורות האופנים לפי ' + a('https://lampz.tugraz.at/~hadley/memm/mechanics/cbeam.php', 'TU Graz, ⁦Cantilever beam⁩') + '; ניתוח מודלי לפי ' + a('https://en.wikipedia.org/wiki/Modal_analysis_using_FEM', 'ויקיפדיה, ⁦Modal analysis using FEM⁩') + '.', 'βL values of 1.875, 4.694, 7.855 and the mode shapes per ' + a('https://lampz.tugraz.at/~hadley/memm/mechanics/cbeam.php', 'TU Graz, Cantilever beam') + '; modal analysis per ' + a('https://en.wikipedia.org/wiki/Modal_analysis_using_FEM', 'Wikipedia, Modal analysis using FEM') + '.')))
    h.append('<div class="machine-card" data-fig="freq-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: תדר עצמי של זיז', 'Worked example: natural frequency of a cantilever') + '</div>' +
             p('פס מלבני מקובע בקצה אחד ורוטט בכיוון העובי ⁦h⁩.', 'A rectangular bar fixed at one end, vibrating across its thickness h.') +
             '<div class="ex-in"><label>' + T('רוחב ⁦b⁩ (מ"מ)', 'Width b (mm)') + '<input data-ex="b" type="number" value="20" step="1" min="0.1" inputmode="decimal"></label>' +
             '<label>' + T('עובי ⁦h⁩ (מ"מ)', 'Thickness h (mm)') + '<input data-ex="h" type="number" value="5" step="0.5" min="0.1" inputmode="decimal"></label>' +
             '<label>' + T('אורך ⁦L⁩ (מ"מ)', 'Length L (mm)') + '<input data-ex="l" type="number" value="300" step="10" min="1" inputmode="decimal"></label>' +
             '<label>' + T('מודול ⁦E⁩ (ג׳יגה-פסקל)', 'Modulus E (GPa)') + '<input data-ex="e" type="number" value="200" step="5" min="1" inputmode="decimal"></label>' +
             '<label>' + T('צפיפות (ק"ג למ"ק)', 'Density (kg/m³)') + '<input data-ex="rho" type="number" value="7850" step="50" min="1" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦f = (βL)²/(2π) · √(EI/(ρA·L⁴))⁩ לפי ' + a('https://arxiv.org/pdf/2602.16374', 'arXiv 2602.16374 (לפי Rao)') + ', עם ערכי ⁦βL⁩ לפי ' + a('https://lampz.tugraz.at/~hadley/memm/mechanics/cbeam.php', 'TU Graz') + '. קורה דקה, קיבוע מושלם, בלי מסה בקצה. ⁦E⁩ והצפיפות הם ערכי הדגמה לפלדה.',
                 'f = (βL)²/(2π) · √(EI/(ρA·L⁴)) per ' + a('https://arxiv.org/pdf/2602.16374', 'arXiv 2602.16374 (after Rao)') + ', with βL values per ' + a('https://lampz.tugraz.at/~hadley/memm/mechanics/cbeam.php', 'TU Graz') + '. Slender beam, perfect clamp, no tip mass. E and density are steel demo values.') + '</div>')
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


CSS5 = '''<style>
.bb-ring{fill:#b8c2cf;stroke:var(--text);stroke-width:1.1}.bb-ball{fill:#6e7b8c;stroke:var(--text);stroke-width:1}
.bb-cl{stroke:var(--blue);stroke-width:1.4;stroke-dasharray:4 3}.bb-hous{fill:var(--card);stroke:var(--muted);stroke-width:1.2}.bb-bush{fill:#c99a4b;stroke:var(--text);stroke-width:1}
.bb-shield{fill:var(--muted)}.bb-seal{fill:#2b2f36;stroke:var(--text);stroke-width:.8}.bb-wear{stroke:var(--red);stroke-width:2}
.bb-mark{fill:var(--red);opacity:.55}.bb-gall{fill:var(--red);opacity:.75}.bb-track{fill:none;stroke:var(--orange);stroke-width:4;opacity:.7}.bb-cell{fill:var(--blue);opacity:.6}
.hz-p{fill:var(--orange);opacity:.35;stroke:var(--orange)}.hz-tau{fill:var(--red)}
.st-f{stroke:var(--red);stroke-width:2.2}.st-fh{fill:var(--red)}.st-mom{stroke:var(--red);stroke-width:2}
.st-wall{fill:var(--card);stroke:none}.st-hatch{stroke:var(--muted);stroke-width:1}.st-sup{fill:var(--card);stroke:var(--text);stroke-width:1.2}
.st-v{fill:var(--blue);opacity:.28;stroke:var(--blue)}.st-m{fill:var(--orange);opacity:.32;stroke:var(--orange)}
.st-c{fill:var(--blue);opacity:.35;stroke:var(--blue)}.st-t{fill:var(--red);opacity:.35;stroke:var(--red)}
.st-mohr{fill:var(--orange);fill-opacity:.1;stroke:var(--orange);stroke-width:2}.st-flow{fill:none;stroke:var(--blue);stroke-width:1}
.st-hot{fill:var(--red);opacity:.75}.st-hotbar{fill:var(--red);opacity:.45;stroke:var(--text)}.st-col{fill:none;stroke:var(--orange);stroke-width:2.6}
.st-mesh{stroke:var(--muted);stroke-width:.6}.st-mesh.fine{stroke-width:.4}.st-heat{fill:var(--red);opacity:.35}
.st-mode{fill:none;stroke-width:2.2}.md1{stroke:var(--orange)}.md2{stroke:var(--blue)}.md3{stroke:var(--green)}
.dg .dg-lab.md1{fill:var(--orange)}.dg .dg-lab.md2{fill:var(--blue)}.dg .dg-lab.md3{fill:var(--green)}
.st-rough{fill:none;stroke:var(--text);stroke-width:1.2}
.hy-oil{fill:#d9a441;opacity:.5}.hy-oilhi{fill:var(--red);opacity:.45}.hy-air{fill:var(--blue);opacity:.22}.hy-airhi{fill:var(--blue);opacity:.45}
.hy-vac{fill:var(--green);opacity:.35}.hy-gas{fill:var(--blue);opacity:.25;stroke:var(--blue)}.hy-water{fill:var(--blue);opacity:.45}
.hy-body{fill:var(--card);stroke:var(--text);stroke-width:1.3}.hy-wall{stroke:var(--text);stroke-width:2.4;fill:none}.hy-spring{fill:none;stroke:var(--text);stroke-width:1.3}
.hy-gear{fill:#8b98a9;stroke:var(--text);stroke-width:1}.hy-bub{fill:var(--surface);stroke:var(--blue);stroke-width:1}
.hy-sym{fill:none;stroke:var(--text);stroke-width:1.4}.hy-symln{stroke:var(--text);stroke-width:1.4}.hy-symfill{fill:var(--text)}
.hy-sol{fill:var(--card);stroke:var(--text);stroke-width:1.2}.hy-diaph{stroke:var(--text);stroke-width:3}
.hy-pline{stroke:var(--text);stroke-width:2;fill:none}.hy-ls{stroke:var(--orange);stroke-width:1.8;stroke-dasharray:6 4}
.hy-tube{fill:#3a3f47;stroke:var(--text)}.hy-braid{fill:#a9b3bf;stroke:var(--text)}.hy-wire{stroke:#5d6875;stroke-width:1}.hy-rub{fill:#4d535c;stroke:var(--text)}.hy-cover{fill:#23272d;stroke:var(--text)}
.hy-bowl{fill:var(--surface);stroke:var(--text);stroke-width:1.2;fill-opacity:.6}.hy-gauge{fill:var(--surface);stroke:var(--text);stroke-width:1.3}
.hy-vane{stroke:var(--text);stroke-width:3}
</style>'''


def pages():
    return [
        ('bearings', '<button class="bear-tab" onclick="showBear(\'selection\',this)">', '<div id="bear-selection" class="bear-sec', 'bear',
         lambda: '<button class="bear-tab" onclick="showBear(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), bearings_tab),
        ('hydraulics', '<button class="hy-tab" onclick="showHy(\'circuit\',this)">', '<div id="hy-circuit" class="hy-sec', 'hy',
         lambda: '<button class="hy-tab" onclick="showHy(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), hydraulics_tab),
        ('stress', '<button class="str-tab" onclick="showStr(\'formulas\',this)">', '<div id="str-formulas" class="str-sec', 'str',
         lambda: '<button class="str-tab" onclick="showStr(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), stress_tab),
    ]
