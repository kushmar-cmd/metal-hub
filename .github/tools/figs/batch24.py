"""Batch 24: cryogenics and vacuum (pressure.html). Cards go into batch 7 pressure figs tab through PRS_EXTRA_FIGS.
Calculation in figs.js: CALC["cc-ex"]."""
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
def arrow(x1, y1, x2, y2, cls='p24-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p24-lead')
def inp(he, en, key, val, step='any', mn=None):
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, (' min="%s"' % mn if mn is not None else ''))
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def WL(url, name): return a(url, T('ויקיפדיה, ⁦%s⁩' % name, 'Wikipedia, %s' % name))




DOIT = 'https://doitpoms.ac.uk/tlplib/mechanical_properties/ductile.php'
KIEL = 'https://www.tf.uni-kiel.de/matwis/amat/iss/kap_9/illustr/s9_1_1.html'
MORRIS = 'https://escholarship.org/content/qt7sp486ht/qt7sp486ht.pdf?t=p0hi3y'
USPAS = 'https://uspas.fnal.gov/materials/21onlineSBU/Cryo/2021 USPAS Lecture 4.pdf'
CERN_CRYO = 'https://arxiv.org/pdf/1501.07154'
MLI_W = 'https://en.wikipedia.com/wiki/Multi-layer_insulation'
NASA_MLI = 'https://ntrs.nasa.gov/citations/20100034929'
ZORO = 'https://www.zoro.com/resourcehub/how-do-cryogenic-valves-work'
PAT_EBV = 'https://patents.google.com/patent/US6302374'
SAMSON = 'https://netherlands.samsongroup.com/fileadmin/Subsidiaries/Netherlands/user_upload/Isoleerdeel_7.2.2.pdf'
SPRINGER_TC = 'https://rd.springer.com/content/pdf/10.1007%2F978-1-4899-0307-5_4.pdf'
ARX_AL = 'https://arxiv.org/pdf/2204.08111'
VFL_W = 'https://en.wikipedia.org/wiki/Vacuum_flange'
EDW = 'https://www.edwardsvacuum.com/en/our-products/hardware-and-fittings'
MPF = 'https://mpfpi.com/blog/cf-flange-vs-kf-nw-comparison/'
AGIL = 'https://www.agilent.com/cs/library/catalogs/public/11_Vacuum_Components.pdf'
GSPEC_RV = 'https://www.globalspec.com/learnmore/flow_transfer_control/pumps/rotary_vane_pumps'
LEYB = 'https://www.leybold.com/en/knowledge/vacuum-fundamentals/vacuum-generation/how-does-an-oil-sealed-rotary-displacement-pump-work'
VANE_W = 'https://Www.wikipedia.org/wiki/Vane_pump'


def cube(x, y, s, centers):
    d = s * 0.45
    P = lambda i, j, k: (x + i * s + k * d, y - j * s - k * d * 0.6)
    edges = [((0, 0, 0), (1, 0, 0)), ((0, 0, 0), (0, 1, 0)), ((0, 0, 0), (0, 0, 1)), ((1, 0, 0), (1, 1, 0)), ((1, 0, 0), (1, 0, 1)), ((0, 1, 0), (1, 1, 0)), ((0, 1, 0), (0, 1, 1)),
             ((0, 0, 1), (1, 0, 1)), ((0, 0, 1), (0, 1, 1)), ((1, 1, 0), (1, 1, 1)), ((1, 0, 1), (1, 1, 1)), ((0, 1, 1), (1, 1, 1))]
    o = ''.join(line(*P(*e0), *P(*e1), 'p24-edge') for e0, e1 in edges)
    for i in (0, 1):
        for j in (0, 1):
            for k in (0, 1):
                o += circ(*P(i, j, k), 4.5, 'p24-atom')
    for c in centers:
        o += circ(*P(*c), 5.5, 'p24-atom2')
    return o


def dbt_fig():
    s = svg_open(440, 250, 'dbt', T('מבנה גבישי ומעבר משיך-שביר', 'Crystal structure and the ductile-brittle transition'))
    s += cube(24, 110, 56, [(0.5, 0.5, 0), (0.5, 0.5, 1), (0.5, 0, 0.5), (0.5, 1, 0.5), (0, 0.5, 0.5), (1, 0.5, 0.5)])
    s += cube(24, 220, 56, [(0.5, 0.5, 0.5)])
    s += txt(62, 128, 'FCC', 'dg-name') + txt(62, 238, 'BCC', 'dg-name')
    gx0, gx1, gy0, gy1 = 200, 420, 36, 196
    s += line(gx0, gy0, gx0, gy1, 'p24-ax') + line(gx0, gy1, gx1, gy1, 'p24-ax')
    s += txt(gx1, gy1 + 16, T('טמפרטורה ←', 'temperature →'), 'dg-ax', 'end')
    s += txt(gx0 + 4, gy0 - 8, T('אנרגיית שרפי', 'Charpy energy'), 'dg-ax', 'start')
    bcc = [(gx0 + i * 2.2, gy1 - 18 - 102 / (1 + math.exp(-(gx0 + i * 2.2 - 315) / 14))) for i in range(101)]
    s += poly(bcc, 'p24-bcc', False)
    fcc = [(gx0 + i * 2.2, 74 + 6 * (1 - i / 100)) for i in range(101)]
    s += poly(fcc, 'p24-fcc', False)
    s += line(315, 40, 315, gy1, 'p24-dbtt') + txt(315, gy1 + 16, 'DBTT', 'dg-name')
    s += txt(250, 64, 'FCC', 'dg-lab') + txt(236, 166, 'BCC', 'dg-lab')
    s += txt(250, 236, T('הגרף סכמטי.', 'The graph is schematic.'), 'dg-ax')
    return s + '</svg>'


def mli_fig():
    s = svg_open(440, 220, 'mli', T('בידוד רב-שכבתי בתוך ואקום', 'Multi-layer insulation in vacuum'))
    s += rect(20, 30, 26, 150, 'p24-warm') + rect(394, 30, 26, 150, 'p24-cold')
    s += rect(46, 30, 348, 150, 'p24-vac')
    xs = [90 + i * 36 for i in range(8)]
    for i, x in enumerate(xs):
        s += line(x, 36, x, 174, 'p24-foil')
        if i < 7:
            for y in range(46, 170, 14):
                s += circ(x + 18, y, 1.8, 'p24-spacer')
    for k, (x0, w) in enumerate(((50, 3.2), (130, 2.2), (220, 1.4), (310, 0.8))):
        s += path('M%d,104 q6,-8 12,0 q6,8 12,0 q6,-8 12,0' % x0, 'p24-rad') .replace('/>', ' style="stroke-width:%s"/>' % w)
    s += txt(33, 24, T('חם', 'warm'), 'dg-name') + txt(407, 24, T('קר', 'cold'), 'dg-name')
    s += txt(220, 24, T('ואקום. הקרינה נחלשת בכל יריעה', 'Vacuum. Radiation weakens at each foil'), 'dg-lab')
    s += lead(90, 174, 110, 196) + txt(112, 204, T('יריעות מחזירות', 'reflective foils'), 'dg-lab', 'start')
    s += lead(108, 158, 290, 196) + txt(292, 204, T('מפרידים', 'spacers'), 'dg-lab', 'start')
    return s + '</svg>'


def ebv_fig():
    s = svg_open(440, 270, 'ebv', T('שסתום קריוגני עם מכסה מוארך', 'Cryogenic valve with an extended bonnet'))
    s += rect(20, 206, 400, 34, 'p24-pipe') + rect(20, 212, 400, 22, 'p24-liq')
    s += rect(170, 180, 100, 70, 'p24-body', 8)
    s += rect(204, 40, 32, 150, 'p24-bonnet')
    s += rect(208, 150, 24, 40, 'p24-liq') + rect(208, 70, 24, 80, 'p24-gas')
    s += line(220, 20, 220, 196, 'p24-stem')
    s += rect(198, 52, 44, 18, 'p24-pack')
    s += rect(190, 14, 60, 8, 'p24-wheel', 3)
    for y in range(160, 196, 8):
        s += line(200, y, 204, y + 3, 'p24-frost') + line(236, y + 3, 240, y, 'p24-frost')
    s += lead(242, 61, 300, 50) + txt(304, 54, T('אטם הציר: חם', 'stem packing: warm'), 'dg-lab', 'start')
    s += lead(232, 110, 300, 100) + txt(304, 104, T('עמוד גז מבודד', 'insulating gas column'), 'dg-lab', 'start')
    s += lead(232, 160, 300, 150) + txt(304, 154, T('נוזל קריוגני', 'cryogenic liquid'), 'dg-lab', 'start')
    s += lead(204, 120, 150, 110) + txt(146, 114, T('מכסה מוארך', 'extended bonnet'), 'dg-lab', 'end')
    s += txt(220, 262, T('הצינור הקר למטה. השרטוט סכמטי.', 'The cold line is at the bottom. Schematic drawing.'), 'dg-ax')
    return s + '</svg>'


def vfl_fig():
    s = svg_open(440, 210, 'vfl', T('חיבורי ואקום: ⁦KF⁩ מול ⁦CF⁩', 'Vacuum fittings: KF against CF'))
    # KF: two flanges with 15° chamfered backs, centring ring + O-ring, clamp
    cx = 110
    for sg in (-1, 1):
        X = lambda d: cx + sg * d
        s += poly([(X(3), 60), (X(3), 150), (X(16), 150), (X(30), 136), (X(30), 132), (X(90), 132), (X(90), 120), (X(30), 120), (X(30), 90), (X(90), 90), (X(90), 78), (X(30), 78), (X(30), 74), (X(16), 60)], 'p24-steel', True)
    s += rect(cx - 3, 84, 6, 42, 'p24-ring') + circ(cx, 70, 5, 'p24-oring') + circ(cx, 140, 5, 'p24-oring')
    s += path('M%d,52 L%d,52 L%d,66 M%d,52 L%d,66' % (cx - 22, cx + 22, cx + 34, cx - 22, cx - 34), 'p24-clamp')
    s += path('M%d,158 L%d,158 L%d,144 M%d,158 L%d,144' % (cx - 22, cx + 22, cx + 34, cx - 22, cx - 34), 'p24-clamp')
    s += txt(cx, 30, 'KF', 'dg-name') + txt(cx, 182, T('טבעת מרכוז וטבעת ⁦O⁩, מהדק', 'centring ring, O-ring, clamp'), 'dg-lab')
    # CF: two thick flanges, knife edges into copper gasket, bolts
    cx = 330
    for sg in (-1, 1):
        X = lambda d: cx + sg * d
        s += poly([(X(3), 44), (X(3), 166), (X(26), 166), (X(26), 126), (X(90), 126), (X(90), 84), (X(26), 84), (X(26), 44)], 'p24-steel', True)
        s += poly([(X(3), 62), (X(0.5), 66), (X(3), 70)], 'p24-knife', True) + poly([(X(3), 140), (X(0.5), 144), (X(3), 148)], 'p24-knife', True)
    s += rect(cx - 3, 58, 6, 16, 'p24-cu') + rect(cx - 3, 136, 6, 16, 'p24-cu')
    s += rect(cx - 30, 48, 60, 6, 'p24-bolt') + rect(cx - 30, 156, 60, 6, 'p24-bolt')
    s += txt(cx, 30, 'CF', 'dg-name') + txt(cx, 182, T('להב שננעץ באטם נחושת, ברגים', 'knife edges in a copper gasket, bolts'), 'dg-lab')
    s += txt(220, 202, T('חתך, חצי עליון וחצי תחתון. הקנה סכמטי.', 'Section, top and bottom halves. Not to scale.'), 'dg-ax')
    return s + '</svg>'


def rvp_fig():
    s = svg_open(440, 260, 'rvp', T('משאבת ואקום עם להבים מסתובבים', 'Rotary vane vacuum pump'))
    cx, cy, R = 200, 130, 84
    s += rect(60, 210, 280, 36, 'p24-oil')
    s += circ(cx, cy, R + 14, 'p24-housing') + circ(cx, cy, R, 'p24-chamber')
    rx, ry, r = cx, cy - 30, 54
    th = math.radians(20)
    for sg in (1, -1):
        ux, uy = sg * math.cos(th), sg * math.sin(th)
        # distance from rotor centre along u to stator wall
        bx, by = rx - cx, ry - cy
        b = bx * ux + by * uy; c = bx * bx + by * by - R * R
        t = -b + math.sqrt(b * b - c)
        s += line(rx + ux * 10, ry + uy * 10, rx + ux * t, ry + uy * t, 'p24-vane')
    s += circ(rx, ry, r, 'p24-rotor') + circ(rx, ry, 8, 'p24-shaft')
    for sg in (1, -1):
        ux, uy = sg * math.cos(th), sg * math.sin(th)
        bx, by = rx - cx, ry - cy
        b = bx * ux + by * uy; c = bx * bx + by * by - R * R
        t = -b + math.sqrt(b * b - c)
        s += line(rx + ux * (r - 2), ry + uy * (r - 2), rx + ux * t, ry + uy * t, 'p24-vane')
    s += rect(108, 18, 28, 44, 'p24-port') + rect(264, 18, 28, 44, 'p24-port')
    s += path('M264,40 L292,40', 'p24-valve')
    s += arrow(122, 6, 122, 30, 'p24-arr', 6) + arrow(278, 30, 278, 6, 'p24-arr', 6)
    s += path('M%s,%s A30,30 0 0,1 %s,%s' % (f(rx - 22), f(ry + 20), f(rx + 22), f(ry + 20)), 'p24-rot') + head(rx + 22, ry + 20, -0.9, 'p24-roth', 7)
    s += txt(104, 30, T('כניסה', 'inlet'), 'dg-lab', 'end') + txt(300, 30, T('פליטה', 'exhaust'), 'dg-lab', 'start')
    s += lead(292, 40, 330, 70) + txt(334, 74, T('שסתום פליטה', 'exhaust valve'), 'dg-lab', 'start')
    s += lead(rx + 40, ry + 12, 330, 120) + txt(334, 124, T('רוטור אקסצנטרי', 'eccentric rotor'), 'dg-lab', 'start')
    s += lead(cx - 50, cy + 30, 70, 170) + txt(66, 174, T('להב', 'vane'), 'dg-lab', 'end')
    s += txt(200, 234, T('שמן: אוטם ומשמן', 'oil: seals and lubricates'), 'dg-lab p24-on')
    return s + '</svg>'


# ---------------------------------------------------------------- cards
def prs_extra_figs():
    h = [CSS24]
    h.append(card(T('מבנה גבישי והתנהגות בקור, וטמפרטורת מעבר משיך-שביר', 'Crystal structure in the cold, and the ductile-brittle transition'), dbt_fig() +
        p('בקור, תנועת הנקעים במתכת נעשית קשה יותר, והחומר נוטה יותר לשבר פריך. במתכות <b>⁦FCC⁩</b> (אלומיניום, נחושת, ניקל, פלב"ם אוסטניטי) המחסום לזרימה פלסטית נמוך, ובדרך כלל אין להן מעבר משיך-שביר. במתכות <b>⁦BCC⁩</b>, כמו פלדת פחמן, אנרגיית השבירה צונחת בתחום טמפרטורות צר. אמצע התחום הזה הוא <b>טמפרטורת המעבר (⁦DBTT⁩)</b>, ומוצאים אותה בבדיקות שרפי בכמה טמפרטורות.',
          'In the cold, dislocation movement in a metal becomes harder and the material is more prone to brittle fracture. In <b>FCC</b> metals (aluminium, copper, nickel, austenitic stainless) the barrier to plastic flow is low, and they usually show no ductile-brittle transition. In <b>BCC</b> metals such as carbon steel the impact energy drops over a narrow temperature range. The middle of that range is the <b>transition temperature (DBTT)</b>, found by Charpy tests at several temperatures.') +
        src('תנועת נקעים, ⁦FCC⁩ מול ⁦BCC⁩ ובדיקות שרפי לפי ' + a(DOIT, 'DoITPoMS, Cambridge') + ' ו-' + a(KIEL, 'Kiel University') + '; חומרים שמתאימים ולא מתאימים לקריוגניקה לפי ' + a(USPAS, 'USPAS 2021, Weisend') + '. יש גם סגסוגות ⁦FCC⁩ שמראות מעבר, לפי ' + a(MORRIS, 'Morris, LBL') + '.',
            'dislocation movement, FCC against BCC and Charpy tests per ' + a(DOIT, 'DoITPoMS, Cambridge') + ' and ' + a(KIEL, 'Kiel University') + '; materials that suit or do not suit cryogenics per ' + a(USPAS, 'USPAS 2021, Weisend') + '. Some FCC alloys also show a transition, per ' + a(MORRIS, 'Morris, LBL') + '.')))
    h.append(card(T('בידוד רב-שכבתי (⁦MLI⁩)', 'Multi-layer insulation (MLI)'), mli_fig() +
        p('בין הדופן החמה לקרה יש ואקום, ולכן כמעט אין הסעה. מה שנשאר הוא קרינה, ו-⁦MLI⁩ מחליש אותה בעזרת הרבה יריעות דקות ומחזירות, בדרך כלל ⁦Mylar⁩ או ⁦Kapton⁩ מצופים אלומיניום. בין היריעות יש מפרידים מבודדים, כדי שלא ייגעו זו בזו ויעבירו חום בהולכה. בלי ואקום ⁦MLI⁩ כמעט לא עובד.',
          'There is vacuum between the warm and cold walls, so there is almost no convection. What remains is radiation, and MLI weakens it with many thin reflective foils, usually aluminised Mylar or Kapton. Insulating spacers sit between the foils so they do not touch and conduct heat. Without vacuum MLI hardly works.') +
        src('העיקרון והמפרידים לפי ' + a(CERN_CRYO, 'CERN, Cryostat Design (arXiv)') + '; עבודה רק כחלק ממערכת ואקום, וחומרי היריעות, לפי ' + WL(MLI_W, 'Multi-layer insulation') + ' ו-' + a(USPAS, 'USPAS 2021') + '; צפיפות השכבות לפי ' + a(NASA_MLI, 'NASA, Johnson') + '.',
            'the principle and the spacers per ' + a(CERN_CRYO, 'CERN, Cryostat Design (arXiv)') + '; working only as part of a vacuum system, and the foil materials, per ' + WL(MLI_W, 'Multi-layer insulation') + ' and ' + a(USPAS, 'USPAS 2021') + '; layer density per ' + a(NASA_MLI, 'NASA, Johnson') + '.')))
    h.append(card(T('שסתום קריוגני עם מכסה מוארך', 'Cryogenic extended bonnet valve'), ebv_fig() +
        p('בשסתום קריוגני המכסה מוארך מאוד, ואטם הציר רחוק מהנוזל הקר. בתוך הצוואר הנוזל מתאדה, ונוצר עמוד גז שמבודד ושומר על האטם ועל ידית ההפעלה חמים, כך שלא יקפאו וידלפו.',
          'In a cryogenic valve the bonnet is much longer, and the stem packing is far from the cold liquid. Inside the neck the liquid boils off into a gas column that insulates and keeps the packing and the operator warm, so they do not freeze and leak.') +
        src('תפקיד המכסה המוארך לפי ' + a(ZORO, 'Zoro, How do cryogenic valves work') + ' ו-' + a(PAT_EBV, T('פטנט ⁦US 6,302,374⁩', 'US patent 6,302,374')) + '; בידוד המכסה ושמירה מהתקררות לפי ' + a(SAMSON, 'SAMSON') + '.',
            'the extended bonnet\'s job per ' + a(ZORO, 'Zoro, How do cryogenic valves work') + ' and ' + a(PAT_EBV, 'US patent 6,302,374') + '; insulating the bonnet and keeping the cold in per ' + a(SAMSON, 'SAMSON') + '.')))
    h.append(ex_open('cc-ex', 'דוגמה פתורה: כיווץ תרמי בקור', 'Worked example: cryogenic thermal contraction') +
             p('חלקים מחומרים שונים מתכווצים בשיעור שונה כשמקררים אותם מטמפרטורת החדר. בוחרים שני חומרים ואורך, ומקבלים את הכיווץ של כל אחד ואת ההפרש ביניהם. השיעורים: אלומיניום טהור ⁦0.393%⁩ עד ⁦77 K⁩ ו-⁦0.415%⁩ עד ⁦4 K⁩, סגסוגות ברזל כ-⁦0.3%⁩ (כלל אצבע), סיליקון ⁦0.023%⁩.',
               'Parts made of different materials shrink by different amounts when cooled from room temperature. Pick two materials and a length to get each contraction and the difference between them. The rates: pure aluminium 0.393% to 77 K and 0.415% to 4 K, iron-based alloys about 0.3% (rule of thumb), silicon 0.023%.') +
             '<div class="ex-in">' + inp('אורך בטמפרטורת החדר (מ"מ)', 'Length at room temperature (mm)', 'L', '1000', 'any', '0') +
             selbox('חומר א', 'Material A', 'a', [('al77', T('אלומיניום, ⁦77 K⁩', 'Aluminium, 77 K')), ('al4', T('אלומיניום, ⁦4 K⁩', 'Aluminium, 4 K')), ('fe', T('סגסוגות ברזל', 'Iron-based alloys')), ('si', T('סיליקון, ⁦77 K⁩', 'Silicon, 77 K'))], 'al77') +
             selbox('חומר ב', 'Material B', 'b', [('al77', T('אלומיניום, ⁦77 K⁩', 'Aluminium, 77 K')), ('al4', T('אלומיניום, ⁦4 K⁩', 'Aluminium, 4 K')), ('fe', T('סגסוגות ברזל', 'Iron-based alloys')), ('si', T('סיליקון, ⁦77 K⁩', 'Silicon, 77 K'))], 'fe') +
             '</div><div data-ex="out" aria-live="polite"></div>' +
             src('כ-⁦0.3%⁩ בסגסוגות ברזל, יותר מ-⁦0.4%⁩ באלומיניום, ויותר מ-⁦90%⁩ מהכיווץ כבר עד ⁦77 K⁩, לפי ' + a(SPRINGER_TC, 'Edeskuty and Stewart, Springer') + '; אלומיניום טהור וסיליקון לפי ' + a(ARX_AL, 'arXiv 2204.08111') + '. לתכן מדויק לוקחים ערכים מטבלאות לכל סגסוגת.',
                 'about 0.3% in iron-based alloys, over 0.4% in aluminium, and over 90% of the contraction already by 77 K, per ' + a(SPRINGER_TC, 'Edeskuty and Stewart, Springer') + '; pure aluminium and silicon per ' + a(ARX_AL, 'arXiv 2204.08111') + '. For accurate design, take values from tables for each alloy.') + '</div>')
    h.append(card(T('חיבורי ואקום: ⁦KF⁩ ו-⁦CF⁩', 'Vacuum fittings: KF and CF'), vfl_fig() +
        p('ב-<b>⁦KF⁩</b> שני אוגנים זהים נצמדים במהדק, ובין שניהם טבעת מרכוז עם טבעת ⁦O⁩ מאלסטומר. מחברים ומפרקים בלי כלים, והוא מתאים מלחץ אטמוספרי ועד ואקום גבוה. ב-<b>⁦CF⁩</b> (⁦ConFlat⁩) יש בכל אוגן להב טבעתי שננעץ באטם נחושת. החיבור כולו ממתכת, עמיד בחימום (אפייה) ומתאים לוואקום על-גבוה, אבל האטם משמש פעם אחת בלבד.',
          'In <b>KF</b> two identical flanges are pulled together by a clamp, with a centring ring and elastomer O-ring between them. It goes together and apart without tools and suits atmospheric pressure down to high vacuum. In <b>CF</b> (ConFlat) each flange has a ring-shaped knife edge that bites into a copper gasket. The joint is all metal, bakeable and suits ultra-high vacuum, but the gasket is single-use.') +
        src('המבנה של ⁦KF⁩ ו-⁦CF⁩ לפי ' + WL(VFL_W, 'Vacuum flange') + '; ⁦CF⁩ לוואקום על-גבוה ואפייה לפי ' + a(EDW, 'Edwards') + '; אטם חד-פעמי לפי ' + a(MPF, 'MPF Products') + '; ⁦KF⁩ מאטמוספרה לוואקום גבוה לפי ' + a(AGIL, 'Agilent') + '.',
            'KF and CF construction per ' + WL(VFL_W, 'Vacuum flange') + '; CF for ultra-high vacuum and baking per ' + a(EDW, 'Edwards') + '; the single-use gasket per ' + a(MPF, 'MPF Products') + '; KF from atmosphere to high vacuum per ' + a(AGIL, 'Agilent') + '.')))
    h.append(card(T('משאבת ואקום עם להבים מסתובבים', 'Rotary vane vacuum pump'), rvp_fig() +
        p('בתוך בית גלילי מסתובב רוטור אקסצנטרי, ובו להבים שזזים בחריצים ונלחצים אל הדופן. הרוטור והלהבים מחלקים את התא לחללים שנפחם משתנה: ליד הכניסה החלל גדל ושואב גז, הלהב הבא סוגר אותו, והגז נדחס ויוצא דרך שסתום הפליטה. השמן אוטם ומשמן. זו משאבת ואקום גס, ולוואקום גבוה מחברים אחריה משאבה נוספת, כמו טורבו-מולקולרית.',
          'An eccentric rotor turns inside a cylindrical housing, with vanes that slide in slots and press against the wall. Rotor and vanes split the chamber into spaces of changing volume: near the inlet a space grows and draws in gas, the next vane closes it off, and the gas is compressed and leaves through the exhaust valve. Oil seals and lubricates. It is a rough-vacuum pump; for high vacuum a second pump, such as a turbomolecular pump, is added.') +
        src('המבנה והפעולה לפי ' + a(GSPEC_RV, 'GlobalSpec') + '; השמן ושסתום הפליטה לפי ' + a(LEYB, 'Leybold') + '; משאבות רב-שלביות לפי ' + WL(VANE_W, 'Rotary vane pump') + '; טווחי המשאבות בלשונית "ואקום" בדף הזה.',
            'construction and operation per ' + a(GSPEC_RV, 'GlobalSpec') + '; oil and the exhaust valve per ' + a(LEYB, 'Leybold') + '; multi-stage pumps per ' + WL(VANE_W, 'Rotary vane pump') + '; pump ranges in the "Vacuum" tab on this page.')))
    return ''.join(h)


def ex_open(key, he, en):
    return '<div class="machine-card" data-fig="%s"><div class="mc-title" style="color:var(--orange)">%s</div>' % (key, T(he, en))


CSS24 = '''<style>
.p24-edge{stroke:var(--muted);stroke-width:1}.p24-atom{fill:#9aa7b6;stroke:var(--text);stroke-width:.8}.p24-atom2{fill:var(--orange);stroke:var(--text);stroke-width:.8}
.p24-ax{stroke:var(--muted);stroke-width:1}.p24-bcc{fill:none;stroke:var(--red);stroke-width:2.4}.p24-fcc{fill:none;stroke:var(--blue);stroke-width:2.4}.p24-dbtt{stroke:var(--text);stroke-width:1;stroke-dasharray:4 3}
.p24-warm{fill:#d9534f;fill-opacity:.55;stroke:var(--text);stroke-width:1}.p24-cold{fill:#5b8fd9;fill-opacity:.55;stroke:var(--text);stroke-width:1}.p24-vac{fill:none;stroke:var(--muted);stroke-width:.8;stroke-dasharray:4 3}
.p24-foil{stroke:#c9cfd6;stroke-width:2.2}.p24-spacer{fill:var(--muted)}.p24-rad{fill:none;stroke:var(--orange)}.p24-lead{stroke:var(--muted);stroke-width:.9}
.p24-pipe{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p24-liq{fill:#5b8fd9;fill-opacity:.6;stroke:none}.p24-gas{fill:#c9cfd6;fill-opacity:.5;stroke:none}.p24-body{fill:#9aa7b6;stroke:var(--text);stroke-width:1.2}
.p24-bonnet{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2}.p24-stem{stroke:var(--text);stroke-width:3}.p24-pack{fill:var(--orange);stroke:var(--text);stroke-width:1}.p24-wheel{fill:#4f5966;stroke:var(--text);stroke-width:1}.p24-frost{stroke:#9fd0ff;stroke-width:1.4}
.p24-steel{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p24-ring{fill:#c9cfd6;stroke:var(--text);stroke-width:.8}.p24-oring{fill:#2f2f2f;stroke:var(--text);stroke-width:.8}.p24-clamp{fill:none;stroke:var(--orange);stroke-width:3}
.p24-knife{fill:#6e7b8c;stroke:var(--text);stroke-width:.6}.p24-cu{fill:#c9783f;stroke:var(--text);stroke-width:.8}.p24-bolt{fill:#4f5966;stroke:var(--text);stroke-width:.8}
.p24-oil{fill:#c9a06a;fill-opacity:.6;stroke:none}.p24-housing{fill:#6e7b8c;stroke:var(--text);stroke-width:1.2}.p24-chamber{fill:var(--card);stroke:var(--text);stroke-width:1}.p24-rotor{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2}.p24-shaft{fill:#4f5966}
.p24-vane{stroke:var(--orange);stroke-width:5;stroke-linecap:round}.p24-port{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p24-valve{stroke:var(--red);stroke-width:3}.p24-arr{stroke:var(--blue);stroke-width:2}.p24-arrh{fill:var(--blue)}
.p24-rot{fill:none;stroke:var(--text);stroke-width:1.4}.p24-roth{fill:var(--text)}.dg .p24-on{fill:#1f2328}
</style>'''
