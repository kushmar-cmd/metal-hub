"""Batch 19: manufacturing processes (mfgtech.html). Cards go into batch 4's mfgtech figs tab through MFG_EXTRA_FIGS, before the models card."""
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
def arrow(x1, y1, x2, y2, cls='p19-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p19-lead')


FORGING = 'https://en.wikipedia.org/wiki/Forging'
FORGED = 'https://Www.wikipedia.org/wiki/Forged'
HOTWORK = 'https://EN.wikipedia.com/wiki/Hot_working'
OU_CLOSED = 'https://www.open.edu/openlearn/science-maths-technology/engineering-technology/hot-forging-closed-die-0'
OU_CLOSED_TXT = 'https://www.open.edu/openlearn/local/ocwglobalsearch/redirector.php?courseid=13856'
TF_FORGING = 'https://taylorandfrancis.com/knowledge/Engineering_and_technology/Mechanical_engineering/Forging'
DFM_FORGING = 'https://en.wikipedia.org/wiki/Rule-based_DFM_analysis_for_forging'
ISPAT_RING = 'https://www.ispatguru.com/ring-rolling/'
ISPAT_RING2 = 'https://ispatguru.com/?p=12047'
HYDRO_W = 'https://wikipedia.com/wiki/Hydroform'
HYDRO_PAT = 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6176114'
PM_W = 'https://wikiwand.com/EN/Powder_metallurgy'
PM_PRINCETON = 'https://www.princeton.edu/~maelabs/mae324/glos324/powdermetallurgy.htm'
PM_OU = 'https://www.open.edu/openlearn/science-maths-technology/engineering-technology/manupedia/cold-pressing-and-sintering-powders'
CHEM_W = 'https://en.Wikipedia.com/wiki/Chemical_milling'
CHEM_PAT = 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4585519'
CHEM_PAT2 = 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6951623'
EF_W = 'https://en.wikipedia.org/wiki/Electroforming'
BURR_W = 'https://en.wikipedia.com/wiki/Deburr'
IEEE_DEBURR = 'https://technav.ieee.org/topic/deburring/'
CRYO_W = 'https://en.wikipedia.org/wiki/Cryogenic_deflashing'
CRYO_MF = 'https://www.globalspec.com/reference/68905/203279/chapter-19-cryogenic-loose-abrasive-finishing'
def WL(url, he, en): return a(url, T('ויקיפדיה, ⁦%s⁩' % he, 'Wikipedia, %s' % en))


# ---------------------------------------------------------------- figures
def forging_minis():
    hot = mini(130, 100, rect(20, 6, 90, 30, 'p19-die') + path('M40,36 Q65,58 90,36', 'p19-cav') + rect(20, 64, 90, 30, 'p19-die') + path('M40,64 Q65,42 90,64', 'p19-cav') +
               path('M40,50 Q65,30 90,50 Q65,70 40,50 Z', 'p19-hot') + rect(12, 48, 30, 4, 'p19-hot') + rect(88, 48, 30, 4, 'p19-hot'))
    cold = mini(130, 100, rect(30, 46, 70, 50, 'p19-die') + rect(58, 46, 14, 50, 'p19-gap') + rect(59, 40, 12, 56, 'p19-cold') +
                path('M52,40 Q52,26 65,26 Q78,26 78,40 Z', 'p19-cold') + rect(40, 6, 50, 18, 'p19-punch') + path('M50,24 Q50,32 65,32 Q80,32 80,24', 'p19-gap'))
    prec = mini(130, 100, rect(20, 6, 90, 44, 'p19-die') + rect(20, 50, 90, 44, 'p19-die') + path('M38,50 L46,34 L84,34 L92,50 L84,66 L46,66 Z', 'p19-hot') + line(20, 50, 110, 50, 'p19-pl'))
    return grid([(hot, T('חישול חם', 'Hot forging'), T('מעל טמפרטורת ההתגבשות מחדש. המתכת רכה, הכוחות נמוכים, ויוצאת שפה (⁦flash⁩) בין התבניות.', 'Above the recrystallization temperature. The metal is soft, forces are low, and flash forms between the dies.')),
                 (cold, T('חישול קר', 'Cold forging'), T('בטמפרטורת החדר, למשל עיצוב ראש על מוט (⁦upsetting⁩). כוחות גבוהים, אבל דיוק טוב והתקשות מעיבוד.', 'At room temperature, for example heading a rod (upsetting). High forces, but good accuracy and work hardening.')),
                 (prec, T('חישול מדויק', 'Precision forging'), T('תבנית סגורה בלי שפה. נפח הגלם חייב להיות מדויק, והחלק יוצא כמעט בצורה הסופית.', 'A closed die without flash. The blank volume must be exact, and the part comes out close to final shape.'))])


def grain_fig():
    s = svg_open(440, 236, 'gf', T('זרימת גרגר בשלוש דרכי ייצור', 'Grain flow by three routes'))
    def outline(x0):
        return [(x0, 50), (x0 + 32, 50), (x0 + 32, 82), (x0 + 128, 82), (x0 + 128, 118), (x0 + 32, 118), (x0 + 32, 150), (x0, 150)]
    for k, x0 in enumerate((10, 156, 302)):
        cid = 'gfc%d-%s' % (k, B.LANG)
        s += '<clipPath id="%s">%s</clipPath>' % (cid, poly(outline(x0), ''))
        s += poly(outline(x0), 'm-work')
        g = '<g clip-path="url(#%s)">' % cid
        if k == 0:
            for j in range(-4, 5):
                g += line(x0 - 2, 100 + j * 11, x0 + 132, 100 + j * 11, 'p19-grain')
        elif k == 1:
            for j in range(-4, 5):
                y1 = 100 + j * 11; y2 = 100 + j * 3.8
                g += path('M%s,%s L%s,%s C%s,%s %s,%s %s,%s L%s,%s' % (f(x0 - 2), f(y1), f(x0 + 16), f(y1), f(x0 + 30), f(y1), f(x0 + 34), f(y2), f(x0 + 50), f(y2), f(x0 + 132), f(y2)), 'p19-grainf')
        else:
            pts = [(x0 + 6 + (i * 37) % 120, 54 + (i * 53) % 94) for i in range(46)]
            for i, (x, y) in enumerate(pts):
                g += circ(x, y, 3 + (i % 3), 'p19-grainc')
        s += g + '</g>' + poly(outline(x0), 'p19-edge')
    s += circ(42, 61, 3, 'p19-bad') + circ(42, 139, 3, 'p19-bad')
    s += txt(75, 172, T('עיבוד ממוט', 'Machined from bar'), 'dg-name') + txt(75, 188, T('הסיבים נחתכים בכתף', 'fibres cut at the shoulder'), 'dg-ax')
    s += txt(221, 172, T('חישול', 'Forged'), 'dg-name') + txt(221, 188, T('הסיבים עוקבים אחרי הצורה', 'fibres follow the shape'), 'dg-ax')
    s += txt(367, 172, T('יציקה', 'Cast'), 'dg-name') + txt(367, 188, T('גרגרים בלי כיוון', 'grains without direction'), 'dg-ax')
    s += txt(220, 222, T('אותו ציר עם אוגן, בחתך לאורך. הקווים מייצגים את כיוון הגרגרים והתכלילים.', 'The same flanged shaft in section. Lines show the direction of grains and inclusions.'), 'dg-ax')
    return s + '</svg>'


def ring_fig():
    s = svg_open(440, 250, 'rr', T('גלגול טבעות במבט מלמעלה', 'Ring rolling seen from above'))
    cx, cy, Ro, Ri = 190, 120, 82, 52
    s += path('M%s,%s A%s,%s 0 1,0 %s,%s A%s,%s 0 1,0 %s,%s Z M%s,%s A%s,%s 0 1,1 %s,%s A%s,%s 0 1,1 %s,%s Z' % (
        f(cx + Ro), f(cy), Ro, Ro, f(cx - Ro), f(cy), Ro, Ro, f(cx + Ro), f(cy), f(cx + Ri), f(cy), Ri, Ri, f(cx - Ri), f(cy), Ri, Ri, f(cx + Ri), f(cy)), 'p19-ring')
    s += circ(cx + Ro + 32, cy, 32, 'p19-roll') + circ(cx + Ro + 32, cy, 4, 'p19-dot')
    s += circ(cx + Ri - 15, cy, 15, 'p19-mand') + circ(cx + Ri - 15, cy, 3, 'p19-dot')
    s += poly([(cx - Ro - 46, cy - 9), (cx - Ri + 6, cy - 2), (cx - Ri + 6, cy + 2), (cx - Ro - 46, cy + 9)], 'p19-axial')
    s += arrow(cx + Ri - 40, cy + 30, cx + Ri - 20, cy + 30, 'p19-arr')
    s += path('M%s,%s A%s,%s 0 0,1 %s,%s' % (f(cx - 40), f(cy - Ro - 12), Ro + 12, Ro + 12, f(cx + 40), f(cy - Ro - 12)), 'p19-rot') + head(cx + 40, cy - Ro - 12, 0.45, 'p19-roth')
    s += arrow(cx - 50, cy + 70, cx - 66, cy + 90, 'p19-arr2') + arrow(cx - 50, cy - 70, cx - 66, cy - 90, 'p19-arr2')
    s += lead(cx + Ro + 48, cy - 26, 340, 58) + txt(340, 52, T('גליל ראשי (מונע)', 'Main roll (driven)'), 'dg-lab')
    s += lead(cx + Ri - 15, cy + 15, 250, 196) + txt(250, 210, T('מנדרל (לא מונע) שנדחף לכיוון הגליל', 'Idle mandrel pushed towards the roll'), 'dg-lab')
    s += lead(cx - Ro - 30, cy, 60, 64) + txt(60, 56, T('גלילים צירים', 'Axial rolls'), 'dg-lab')
    s += txt(220, 244, T('הדופן נלחצת בין הגליל למנדרל: היא נעשית דקה והקוטר גדל', 'The wall is squeezed between roll and mandrel: it thins and the diameter grows'), 'dg-ax')
    return s + '</svg>'


def hydro_fig():
    s = svg_open(440, 236, 'hf', T('הידרופורמינג של צינור', 'Tube hydroforming'))
    def wall(y, sgn):  # tube outer wall line, bulging into the die cavity between x 170 and 270
        pts = []
        for i in range(0, 61):
            x = 60 + i * 320 / 60
            b = 0
            if 160 < x < 280:
                b = 28 * math.sin(math.pi * (x - 160) / 120) ** 0.6
            pts.append((x, y - sgn * b))
        return pts
    up = wall(90, 1); lo = wall(150, -1)
    s += poly([(40, 24), (400, 24), (400, 90)] + up[::-1][1:-1] + [(40, 90)], 'p19-die')
    s += poly([(40, 216), (400, 216), (400, 150)] + lo[::-1][1:-1] + [(40, 150)], 'p19-die')
    inner_up = [(x, y + 5) for x, y in up]; inner_lo = [(x, y - 5) for x, y in lo]
    s += poly(up + inner_up[::-1], 'p19-tube') + poly(lo + inner_lo[::-1], 'p19-tube')
    s += poly(inner_up + inner_lo[::-1], 'p19-fluid')
    s += line(160, 90, 280, 90, 'p19-ref') + line(160, 150, 280, 150, 'p19-ref')
    s += rect(14, 100, 50, 40, 'p19-punch') + rect(376, 100, 50, 40, 'p19-punch')
    s += arrow(4, 120, 18, 120, 'p19-arr', 6) + arrow(436, 120, 422, 120, 'p19-arr', 6)
    for x in (190, 220, 250):
        s += arrow(x, 112, x, 92, 'p19-arr2', 5) + arrow(x, 128, x, 148, 'p19-arr2', 5)
    s += txt(220, 44, T('תבנית עליונה', 'Upper die'), 'p19-ondie') + txt(220, 206, T('תבנית תחתונה', 'Lower die'), 'p19-ondie')
    s += txt(110, 124, T('נוזל בלחץ', 'Pressurised fluid'), 'dg-lab')
    s += txt(220, 230, T('הבוכנות הציריות אוטמות ודוחפות חומר פנימה, והלחץ מצמיד את הצינור לתבנית', 'Axial punches seal and feed material in; pressure presses the tube to the die'), 'dg-ax')
    return s + '</svg>'


def pm_minis():
    mix = mini(130, 100, path('M25,40 L35,90 L95,90 L105,40 Z', 'p19-bowl') + ''.join(circ(36 + (i * 29) % 58, 50 + (i * 17) % 36, 2.2, 'p19-pow' if i % 3 else 'p19-pow2') for i in range(26)))
    comp = mini(130, 100, rect(30, 20, 18, 70, 'p19-die') + rect(82, 20, 18, 70, 'p19-die') + rect(50, 4, 30, 22, 'p19-punch') + rect(50, 74, 30, 22, 'p19-punch') +
                rect(50, 30, 30, 40, 'p19-green') + head(65, 30, math.pi / 2, 'p19-arrh') + head(65, 70, -math.pi / 2, 'p19-arrh'))
    sint = mini(130, 100, rect(14, 14, 102, 76, 'p19-furn', 6) + rect(40, 58, 50, 18, 'p19-sint') +
                ''.join(path('M%d,50 q4,-6 0,-12 q-4,-6 0,-12' % x, 'p19-heat') for x in (44, 65, 86)))
    return grid([(mix, T('1. ערבוב אבקות', '1. Blending'), T('אבקת מתכת עם תוספות וחומר סיכה.', 'Metal powder with additives and lubricant.')),
                 (comp, T('2. דחיסה בתבנית', '2. Die compaction'), T('בדרך כלל בטמפרטורת החדר. יוצא חלק "ירוק" שמחזיק את עצמו.', 'Usually at room temperature. Out comes a "green" part that holds together.')),
                 (sint, T('3. סינטור', '3. Sintering'), T('חימום מתחת לנקודת ההתכה באווירה מבוקרת: החלקיקים מתחברים.', 'Heating below the melting point in a controlled atmosphere: the particles bond.'))])


def chem_fig():
    s = svg_open(440, 220, 'cm', T('כרסום כימי בחתך', 'Chemical milling in section'))
    d = 36; x1, x2, y0 = 160, 300, 100
    s += rect(20, 40, 400, 54, 'p19-etch')
    s += path('M20,100 L%s,100 A%s,%s 0 0,0 %s,%s L%s,%s A%s,%s 0 0,0 %s,100 L420,100 L420,170 L20,170 Z' % (f(x1 - d), d, d, f(x1), f(y0 + d), f(x2), f(y0 + d), d, d, f(x2 + d)), 'm-work')
    s += rect(20, 94, x1 - 20, 6, 'p19-mask') + rect(x2, 94, 120, 6, 'p19-mask')
    s += line(x1, 84, x1, 100, 'p19-lead') + line(x2, 84, x2, 100, 'p19-lead')
    s += line(x1 - d, 108, x1, 108, 'p19-dimr') + txt(x1 - d / 2, 124, 'u', 'dg-name')
    s += line(x2 + 14, y0, x2 + 14, y0 + d, 'p19-dimr') + txt(x2 + 22, y0 + d / 2 + 4, 'd', 'dg-name', 'start')
    s += txt(80, 88, T('מסכה (⁦maskant⁩)', 'Maskant'), 'dg-lab') + txt(230, 60, T('תמיסת צריבה', 'Etchant'), 'dg-lab')
    s += txt(230, 80, T('קו חיתוך במסכה וקילוף', 'Scribe line and peeled window'), 'dg-ax')
    s += txt(230, 160, T('החלק', 'Part'), 'dg-lab')
    s += txt(220, 196, T('התמיסה אוכלת לכל הכיוונים, ולכן הכיס מתרחב גם מתחת לשולי המסכה (⁦u⁩).', 'The etchant works in all directions: the pocket widens under the mask (u).'), 'dg-ax')
    s += txt(220, 212, T('השרטוט סכמטי.', 'Schematic.'), 'dg-ax')
    return s + '</svg>'


def ef_fig():
    s = svg_open(440, 230, 'ef', T('אלקטרופורמינג', 'Electroforming'))
    s += rect(20, 60, 270, 130, 'p19-bath', 4) + line(20, 76, 290, 76, 'p19-lvl')
    s += rect(40, 56, 18, 120, 'p19-anode')
    s += path('M190,56 L190,110 Q190,160 230,160 Q270,160 270,110 L270,56 Z', 'p19-mand2')
    s += path('M184,76 L184,110 Q184,166 230,166 Q276,166 276,110 L276,76 L270,76 L270,110 Q270,160 230,160 Q190,160 190,110 L190,76 Z', 'p19-dep')
    s += line(49, 56, 49, 30, 'p19-wire') + line(49, 30, 230, 30, 'p19-wire') + line(230, 30, 230, 56, 'p19-wire')
    s += rect(120, 20, 40, 20, 'p19-psu', 3) + txt(130, 34, '+', 'dg-lab') + txt(150, 34, '−', 'dg-lab')
    s += txt(49, 206, T('אנודה (ניקל)', 'Anode (nickel)'), 'dg-lab') + txt(230, 206, T('מנדרל = קתודה', 'Mandrel = cathode'), 'dg-lab')
    s += arrow(298, 120, 322, 120)
    s += path('M334,76 L334,110 Q334,166 380,166 Q426,166 426,110 L426,76 L420,76 L420,110 Q420,160 380,160 Q340,160 340,110 L340,76 Z', 'p19-dep')
    s += txt(380, 60, T('החלק אחרי', 'The part after'), 'dg-lab') + txt(380, 206, T('הוצאת המנדרל', 'mandrel removal'), 'dg-lab')
    s += txt(220, 224, T('השכבה גדלה עד העובי הנדרש, וצד המנדרל משחזר את פני התבנית בדיוק.', 'The layer grows to thickness; the mandrel side copies its surface exactly.'), 'dg-ax')
    return s + '</svg>'


def deburr_minis():
    burr = mini(130, 100, rect(10, 30, 110, 40, 'p19-plate') + rect(55, 30, 20, 40, 'p19-gap') + path('M55,70 l-6,10 l4,0 l2,-10 Z', 'p19-burr') + path('M75,70 l6,10 l-4,0 l-2,-10 Z', 'p19-burr') +
                path('M55,30 l-3,-4 l3,0 Z', 'p19-burr') + rect(58, 4, 14, 22, 'p19-tool'))
    brush = mini(130, 100, rect(10, 56, 110, 30, 'p19-plate') + path('M10,56 l4,-6 l3,6 Z', 'p19-burr') + circ(60, 34, 20, 'p19-brush') +
                 ''.join(line(60, 34, 60 + 24 * math.cos(t / 8 * math.pi * 2), 34 + 24 * math.sin(t / 8 * math.pi * 2), 'p19-bristle') for t in range(8)))
    cryo = mini(130, 100, circ(65, 52, 38, 'p19-drum') + ''.join(rect(48 + (i * 17) % 34, 40 + (i * 11) % 26, 9, 6, 'p19-rub') for i in range(6)) +
                ''.join(circ(30 + i * 9, 20 + (i % 2) * 6, 2, 'p19-media') for i in range(8)) + path('M100,10 q8,6 0,12 q-8,6 0,12', 'p19-cold2'))
    return grid([(burr, T('גרדים בקצוות', 'Edge burrs'), T('שפה מורמת שנשארת אחרי קידוח, כרסום, חריטה או השחזה, בכניסה ובעיקר ביציאה של הכלי.', 'A raised lip left after drilling, milling, turning or grinding, at tool entry and mostly at exit.')),
                 (brush, T('הסרת גרדים', 'Deburring'), T('ידנית, במברשת, בגימור המוני (ויברציה, תוף), בזרימת חומר שוחק, בשיטה תרמית או אלקטרוכימית.', 'By hand, brushing, mass finishing (vibratory, barrel), abrasive flow, thermal or electrochemical methods.')),
                 (cryo, T('הסרת שפות בהקפאה', 'Cryogenic deflashing'), T('חנקן נוזלי מקפיא את החלקים, השפה הדקה נעשית פריכה, ותוף מסתובב עם התזת כדוריות שובר אותה.', 'Liquid nitrogen chills the parts, the thin flash turns brittle, and a tumbling drum with blasted pellets breaks it off.'))])


# ---------------------------------------------------------------- cards
def mfg_extra_figs():
    h = [CSS19]
    h.append(card(T('חישול חם, חישול קר וחישול מדויק', 'Hot, cold and precision forging'), forging_minis() +
        p('ההבדל בין חישול חם לקר הוא הטמפרטורה ביחס לטמפרטורת ההתגבשות מחדש. מעליה המתכת מתגבשת מחדש תוך כדי עיצוב ולא מתקשה, ולכן אפשר לעצב צורות מורכבות בכוח נמוך. מתחתיה, בדרך כלל בטמפרטורת החדר, המתכת מתקשה מהעיבוד, והחלק יוצא מדויק יותר. <b>חישול מדויק</b> בתבנית סגורה מייצר חלק כמעט סופי, עם מעט או בלי עיבוד שבבי.',
          'Hot and cold forging differ in temperature relative to recrystallization. Above it the metal recrystallizes as it deforms and does not harden, so complex shapes form at low force. Below it, usually at room temperature, the metal work-hardens and the part is more accurate. <b>Precision forging</b> in a closed die makes a near-final part with little or no machining.') +
        src('הסיווג לפי טמפרטורת ההתגבשות מחדש לפי ' + WL(FORGED, 'Forging', 'Forging') + '; התקשות מעיבוד בעיבוד חם ובעיבוד קר לפי ' + WL(HOTWORK, 'Hot working', 'Hot working') + '; תבנית סגורה בלי שפה ונפח גלם מדויק לפי ' + a(OU_CLOSED, 'The Open University, Hot forging (closed die)') + '.',
            'classification by recrystallization temperature per ' + WL(FORGED, 'Forging', 'Forging') + '; work hardening in hot and cold working per ' + WL(HOTWORK, 'Hot working', 'Hot working') + '; closed die without flash and exact blank volume per ' + a(OU_CLOSED, 'The Open University, Hot forging (closed die)') + '.')))
    h.append(card(T('זרימת גרגר', 'Grain flow'), grain_fig() +
        p('בגלגול ובחישול הגרגרים והתכלילים נמתחים בכיוון הזרימה של המתכת, כמו סיבים בעץ. בחלק מחושל הסיבים עוקבים אחרי הצורה ולא נחתכים, ולכן הוא חזק יותר, בייחוד בעייפות. בחלק שעובד ממוט הסיבים נחתכים בכתף, ובחלק יצוק אין להם כיוון.',
          'In rolling and forging, grains and inclusions stretch along the metal flow, like fibres in wood. In a forged part the fibres follow the shape and are not cut, so it is stronger, especially in fatigue. In a part machined from bar the fibres are cut at the shoulder; in a casting they have no direction.') +
        src('זרימת גרגר בחישול מול עיבוד שבבי לפי ' + a(TF_FORGING, 'Taylor & Francis, Forging') + '; חלק מחושל צפוף וחזק מיציקה לפי ' + WL(DFM_FORGING, 'Rule-based DFM analysis for forging', 'Rule-based DFM analysis for forging') + '. השרטוט סכמטי.',
            'grain flow in forging against machining per ' + a(TF_FORGING, 'Taylor & Francis, Forging') + '; forgings denser and stronger than castings per ' + WL(DFM_FORGING, 'Rule-based DFM analysis for forging', 'Rule-based DFM analysis for forging') + '. Schematic.')))
    h.append(card(T('גלגול טבעות', 'Ring rolling'), ring_fig() +
        p('ב<b>גלגול טבעות</b> מתחילים מגוש מחורר בצורת סופגנייה. מנדרל לא מונע נכנס לחור ונדחף לכיוון הגליל הראשי המונע, והדופן נלחצת ביניהם: העובי קטן והקוטר גדל, בלי תפר ריתוך. זוג גלילים צירים חרוטיים בצד השני קובע את גובה הטבעת. כך מייצרים אוגנים, גלגלי שיניים טבעתיים וטבעות למנועי סילון.',
          'In <b>ring rolling</b> you start from a pierced, doughnut-shaped blank. An idle mandrel enters the hole and is pushed towards the driven main roll, squeezing the wall between them: the thickness falls and the diameter grows, with no weld seam. A pair of conical axial rolls on the other side sets the ring height. Flanges, ring gears and jet-engine rings are made this way.') +
        src('המנדרל הלא מונע, הגליל הראשי המונע והגלילים הציריים החרוטיים לפי ' + a(ISPAT_RING, 'IspatGuru, Ring rolling') + '; השימושים וזרימת הגרגר ההיקפית לפי ' + a(ISPAT_RING2, 'IspatGuru') + '.',
            'the idle mandrel, the driven main roll and the conical axial rolls per ' + a(ISPAT_RING, 'IspatGuru, Ring rolling') + '; uses and circumferential grain flow per ' + a(ISPAT_RING2, 'IspatGuru') + '.')))
    h.append(card(T('הידרופורמינג', 'Hydroforming'), hydro_fig() +
        p('ב<b>הידרופורמינג</b> של צינור סוגרים את הצינור בין שתי תבניות, אוטמים את קצותיו בבוכנות ציריות וממלאים אותו בנוזל. הלחץ, עד כמה אלפי בר, מצמיד את הדופן לתבנית. הבוכנות דוחפות חומר פנימה בזמן ההרחבה, כדי שהדופן לא תידלדל ותיקרע. כך מייצרים בצעד אחד צורות מורכבות, כמו חלקי שלדה ברכב.',
          'In tube <b>hydroforming</b> the tube is closed between two dies, its ends sealed by axial punches, and it is filled with fluid. The pressure, up to a few thousand bar, presses the wall onto the die. The punches feed material in during expansion so the wall does not thin and burst. Complex shapes, such as car frame parts, are made in one step.') +
        src('הצינור בתבנית סגורה, לחץ עד כמה אלפי בר והנוזל דרך הבוכנה הצירית לפי ' + a(HYDRO_W, 'ויקיפדיה, ⁦Hydroforming⁩' if B.LANG == 'he' else 'Wikipedia, Hydroforming') + '; דחיפת חומר צירית לאזור ההרחבה לפי ' + a(HYDRO_PAT, 'פטנט ⁦US 6176114⁩' if B.LANG == 'he' else 'patent US 6176114') + '.',
            'the tube in a closed die, pressure up to a few thousand bar and fluid through the axial punch per ' + a(HYDRO_W, 'Wikipedia, Hydroforming') + '; axial feed into the expansion zone per ' + a(HYDRO_PAT, 'patent US 6176114') + '.')))
    h.append(card(T('מטלורגיית אבקה', 'Powder metallurgy'), pm_minis() +
        p('ב<b>מטלורגיית אבקה</b> מערבבים אבקת מתכת, דוחסים אותה בתבנית לחלק "ירוק", ומחממים בתנור מתחת לנקודת ההתכה עד שהחלקיקים מתחברים (סינטור). החלק יוצא קרוב לצורה הסופית, וכמעט כל החומר נכנס לחלק. בסינטור החלק בדרך כלל מתכווץ, ולכן מתכננים את התבנית גדולה יותר, ולסבולת הדוקה מוסיפים כיול אחרי הסינטור.',
          'In <b>powder metallurgy</b> metal powder is blended, compacted in a die into a "green" part, and heated in a furnace below the melting point until the particles bond (sintering). The part comes out close to final shape and almost all the material ends up in it. Parts usually shrink in sintering, so the die is made larger, and tight tolerances get a sizing step after sintering.') +
        src('שלושת השלבים, דחיסה בטמפרטורת החדר וסינטור מתחת לנקודת ההתכה לפי ' + a(PM_W, 'ויקיפדיה, ⁦Powder metallurgy⁩' if B.LANG == 'he' else 'Wikipedia, Powder metallurgy') + '; קרוב לצורה סופית לפי ' + a(PM_PRINCETON, 'Princeton MAE 324') + '; התכווצות בסינטור וכיול לפי ' + a(PM_OU, 'The Open University') + '.',
            'the three steps, room-temperature compaction and sintering below the melting point per ' + a(PM_W, 'Wikipedia, Powder metallurgy') + '; near net shape per ' + a(PM_PRINCETON, 'Princeton MAE 324') + '; sintering shrinkage and sizing per ' + a(PM_OU, 'The Open University') + '.')))
    h.append(card(T('כרסום כימי', 'Chemical milling'), chem_fig() +
        p('ב<b>כרסום כימי</b> מצפים את החלק במסכה עמידה, חותכים במסכה את קו האזור שרוצים להוריד ומקלפים אותו, וטובלים בתמיסה שממיסה את המתכת החשופה. חוזרים על הקילוף והטבילה כדי לקבל כמה עומקים. כך מורידים משקל מקליפות ומפנלים במטוסים, בלי מאמצים ובלי כוחות חיתוך.',
          'In <b>chemical milling</b> the part is coated with a resistant maskant, the outline of the area to remove is scribed and peeled, and the part is dipped in an etchant that dissolves the exposed metal. Peeling and dipping are repeated to get several depths. It takes weight out of aircraft skins and panels with no cutting forces.') +
        src('תמיסת צריבה ומסכה לפי ' + a(CHEM_W, 'ויקיפדיה, ⁦Chemical milling⁩' if B.LANG == 'he' else 'Wikipedia, Chemical milling') + '; חיתוך וקילוף המסכה וכמה שלבי צריבה לפי ' + a(CHEM_PAT2, 'פטנט ⁦US 6951623⁩' if B.LANG == 'he' else 'patent US 6951623') + '; חתירה מתחת למסכה כשהחיתוך עמוק מדי לפי ' + a(CHEM_PAT, 'פטנט ⁦US 4585519⁩' if B.LANG == 'he' else 'patent US 4585519') + '.',
            'etchant and maskant per ' + a(CHEM_W, 'Wikipedia, Chemical milling') + '; scribing and peeling and several etch stages per ' + a(CHEM_PAT2, 'patent US 6951623') + '; undercut under the mask per ' + a(CHEM_PAT, 'patent US 4585519') + '.')))
    h.append(card(T('אלקטרופורמינג', 'Electroforming'), ef_fig() +
        p('ב<b>אלקטרופורמינג</b> מייצרים חלק מהשקעה גלוונית: המנדרל הוא הקתודה, המתכת שמושקעת היא האנודה, והשכבה גדלה עד העובי הנדרש. אחר כך מוציאים את המנדרל בשלמותו, ממיסים אותו או מפרקים אותו כימית. הצד שנגע במנדרל משחזר את פניו כמעט בלי איבוד פרטים, ולכן משתמשים בזה לחלקים זעירים ולתבניות מדויקות.',
          'In <b>electroforming</b> a part is made by electrodeposition: the mandrel is the cathode, the metal being deposited is the anode, and the layer grows to the required thickness. The mandrel is then pulled out whole, melted or dissolved. The side that touched the mandrel copies its surface with almost no loss of detail, so it is used for tiny parts and precision moulds.') +
        src('האנודה, הקתודה, הוצאת המנדרל ושחזור הפרטים לפי ' + WL(EF_W, 'Electroforming', 'Electroforming') + '.', 'the anode, cathode, mandrel removal and fidelity per ' + WL(EF_W, 'Electroforming', 'Electroforming') + '.')))
    h.append(card(T('הסרת גרדים והסרת שפות בהקפאה', 'Deburring and cryogenic deflashing'), deburr_minis() +
        p('<b>גרד</b> הוא שפה קטנה של חומר שנשארת מחוברת לקצה אחרי עיבוד. הוא חותך ידיים, מפריע להרכבה ויכול להשתחרר לתוך מערכת. <b>הסרת שפות בהקפאה</b> מתאימה לחלקי גומי, פלסטיק ויציקות לחץ קטנות: בטמפרטורה נמוכה השפה הדקה נעשית פריכה ונשברת, בזמן שהחלק עצמו לא נפגע.',
          'A <b>burr</b> is a small lip of material left attached to an edge after machining. It cuts hands, gets in the way of assembly and can break loose inside a system. <b>Cryogenic deflashing</b> suits rubber, plastic and small die-cast parts: at low temperature the thin flash turns brittle and breaks while the part itself is unharmed.') +
        src('הגדרת הגרד, סוגיו ושיטות ההסרה לפי ' + WL(BURR_W, 'Burr (edge)', 'Burr (edge)') + ' ו-' + a(IEEE_DEBURR, 'IEEE TechNav, Deburring') + '; חנקן נוזלי, תוף והתזה לפי ' + WL(CRYO_W, 'Cryogenic deflashing', 'Cryogenic deflashing') + '; גומי, פלסטיק ויציקות לחץ לפי ' + a(CRYO_MF, 'Mass Finishing Handbook') + '.',
            'the burr, its types and removal methods per ' + WL(BURR_W, 'Burr (edge)', 'Burr (edge)') + ' and ' + a(IEEE_DEBURR, 'IEEE TechNav, Deburring') + '; liquid nitrogen, drum and blasting per ' + WL(CRYO_W, 'Cryogenic deflashing', 'Cryogenic deflashing') + '; rubber, plastic and die castings per ' + a(CRYO_MF, 'Mass Finishing Handbook') + '.')))
    return ''.join(h)


CSS19 = '''<style>
.p19-lead{stroke:var(--muted);stroke-width:.9}.p19-arr{stroke:var(--blue);stroke-width:2}.p19-arrh{fill:var(--blue)}.p19-arr2{stroke:var(--red);stroke-width:1.6}.p19-arr2h{fill:var(--red)}
.p19-ref{stroke:var(--muted);stroke-width:.9;stroke-dasharray:4 3}.p19-dot{fill:var(--text)}.p19-pl{stroke:var(--blue);stroke-width:1.2;stroke-dasharray:5 3}
.p19-die{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.dg .p19-ondie{fill:#1f2328;font-weight:600;font-size:11px}.p19-cav{fill:none;stroke:var(--text);stroke-width:1}.p19-punch{fill:#6e7b8c;stroke:var(--text);stroke-width:1}
.p19-hot{fill:#e8742c;stroke:#b04a10;stroke-width:1}.p19-cold{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p19-gap{fill:var(--card);stroke:var(--muted);stroke-width:.8}
.p19-grain{stroke:var(--blue);stroke-width:1.3}.p19-grainf{fill:none;stroke:var(--blue);stroke-width:1.3}.p19-grainc{fill:none;stroke:var(--blue);stroke-width:1}
.p19-edge{fill:none;stroke:var(--text);stroke-width:1.3}.p19-bad{fill:var(--red)}
.p19-ring{fill:#c9a06a;fill-opacity:.6;stroke:var(--text);stroke-width:1.2;fill-rule:evenodd}.p19-roll{fill:#8b98a9;stroke:var(--text);stroke-width:1.2}.p19-mand{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2}
.p19-axial{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p19-rot{fill:none;stroke:var(--orange);stroke-width:1.8}.p19-roth{fill:var(--orange)}
.p19-tube{fill:#8b98a9;stroke:var(--text);stroke-width:.8}.p19-fluid{fill:var(--blue);fill-opacity:.28;stroke:none}
.p19-bowl{fill:var(--surface);stroke:var(--text);stroke-width:1}.p19-pow{fill:#8b98a9}.p19-pow2{fill:var(--orange)}.p19-green{fill:#9aa7b6;stroke:var(--text);stroke-width:1;stroke-dasharray:2 2}
.p19-furn{fill:var(--surface);stroke:var(--text);stroke-width:1.2}.p19-sint{fill:#8b98a9;stroke:var(--text);stroke-width:1}.p19-heat{fill:none;stroke:var(--red);stroke-width:1.4}
.p19-etch{fill:var(--green);fill-opacity:.18;stroke:none}.p19-mask{fill:var(--orange);stroke:var(--text);stroke-width:.6}.p19-dimr{stroke:var(--red);stroke-width:1.6}
.p19-bath{fill:var(--blue);fill-opacity:.12;stroke:var(--text);stroke-width:1}.p19-lvl{stroke:var(--blue);stroke-width:1;stroke-dasharray:5 3}.p19-anode{fill:#b8c2cf;stroke:var(--text);stroke-width:1}
.p19-mand2{fill:#6e7b8c;fill-opacity:.7;stroke:var(--text);stroke-width:1}.p19-dep{fill:var(--orange);stroke:var(--text);stroke-width:.7}.p19-wire{stroke:var(--text);stroke-width:1.2}.p19-psu{fill:var(--surface);stroke:var(--text);stroke-width:1}
.p19-plate{fill:#8b98a9;fill-opacity:.55;stroke:var(--text);stroke-width:1}.p19-burr{fill:var(--red);stroke:var(--text);stroke-width:.5}.p19-tool{fill:#6e7b8c;stroke:var(--text);stroke-width:1}
.p19-brush{fill:none;stroke:var(--muted);stroke-width:1}.p19-bristle{stroke:var(--orange);stroke-width:1.4}
.p19-drum{fill:var(--surface);stroke:var(--text);stroke-width:1.4}.p19-rub{fill:#3a3f46;stroke:var(--text);stroke-width:.6}.p19-media{fill:var(--blue)}.p19-cold2{fill:none;stroke:var(--blue);stroke-width:1.6}
</style>'''
