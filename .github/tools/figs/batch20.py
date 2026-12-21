"""Batch 20: casting and additive manufacturing (mfgtech.html). Cards go into batch 4's mfgtech figs tab through MFG_EXTRA_FIGS2.
Calculation in figs.js: CALC['shr-ex']."""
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
def arrow(x1, y1, x2, y2, cls='p20-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p20-lead')
def inp(he, en, key, val, step='any', mn=None):
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, (' min="%s"' % mn if mn is not None else ''))
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def WL(url, name): return a(url, T('ויקיפדיה, ⁦%s⁩' % name, 'Wikipedia, %s' % name))


SHELL_W = 'https://Www.wikipedia.org/wiki/Shell_casting'
PERM_W = 'https://en.wikipedia.org/wiki/Permanent_mold_casting'
LOSTFOAM_W = 'https://wikipedia.com/wiki/Lost_foam_casting'
LOSTFOAM_PAT = 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5385698'
SQUEEZE_OU = 'https://www.open.edu/openlearn/local/ocwglobalsearch/redirector.php?courseid=13828'
SQUEEZE_W = 'https://en.wikipedia.com/wiki/Squeeze-casting'
MIT_SHR = 'https://web.mit.edu/2.008/www/lectures/2.008_13Casting_05S_print.pdf'
SCRIBD_SHR = 'https://www.scribd.com/doc/86114529/Allowances'
BECKERMANN = 'https://beckermann.lab.uiowa.edu/sites/beckermann.lab.uiowa.edu/files/2023-10/2003-4.3%20Simulation%20of%20Dimensional%20Changes.pdf'
DEFECT_W = 'https://en.wikipedia.org/wiki/Casting_defect'
TFG = 'https://www.tfgusa.com/casting-defects/'
NFFS = 'https://www.nffs.org/news/gas-or-shrinkage-clues-that-point-you-in-the-right-direction'
ERSL = 'https://ersl.wisc.edu/publications/2019/SupportStructureBookChapter.pdf'
SPRINGER_PBF = 'https://link.springer.com/article/10.1007/s40964-023-00559-9'
CAMB_45 = 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/3969D4E6D526FCCB38B78AC0990EA2DF/S2732527X21005423a.pdf/supportfree_metal_additive_manufacturing_a_structured_review_on_the_state_of_the_art_in_academia_and_industry.pdf'
MD_SUPPORT = 'https://www.machinedesign.com/3d-printing-cad/article/21154652/metal-3d-printing-who-needs-supports'
UT_SUPPORT = 'https://utw10945.utweb.utexas.edu/sites/default/files/2023/037%20FormationofEasyToRemoveSupportsinLaserPowderBedFusionthroughSelectiveDoping.pdf'
METALAM = 'https://www.metal-am.com/?p=83326'
DOAJ_SUP = 'https://doaj.org/article/e3410f89bba5494bbf3ece300685bc04'
MDPI_LAT = 'https://www.mdpi.com/1996-1944/18/7/1397/html'
MDPI_LAT2 = 'https://www.mdpi.com/2075-4701/14/10/1165'
OU_HIP = 'https://www.open.edu/openlearn/local/ocwglobalsearch/redirector.php?courseid=13911'
TW_HIP = 'https://link.springer.com/content/pdf/10.1007/s11661-016-3429-3.pdf'
NATURE_HIP = 'https://www.nature.com/nature-index/topics/l4/hot-isostatic-pressing-in-metal-additive-manufacturing'
MDPI_ROUGH = 'https://mdpi-res.com/d_attachment/materials/materials-17-02639/article_deploy/materials-17-02639.pdf'
NSF_ROUGH = 'https://par.nsf.gov/servlets/purl/10639838'


# ---------------------------------------------------------------- figures
def casting_minis():
    shell = mini(130, 100, rect(16, 70, 98, 16, 'p20-pat') + path('M40,70 Q65,40 90,70 Z', 'p20-pat') +
                 path('M16,70 L40,70 Q65,40 90,70 L114,70 L114,62 L92,62 Q65,32 38,62 L16,62 Z', 'p20-shell') +
                 ''.join(path('M%d,94 q4,-4 0,-8' % x, 'p20-heat') for x in (36, 64, 92)))
    perm = mini(130, 100, rect(20, 24, 44, 70, 'p20-mold') + rect(66, 24, 44, 70, 'p20-mold') + rect(52, 44, 26, 40, 'p20-metal') + rect(60, 24, 10, 20, 'p20-metal') +
                path('M76,4 L92,4 L84,14 Z', 'p20-ladle') + rect(63, 10, 4, 14, 'p20-metal'))
    foam = mini(130, 100, rect(16, 14, 98, 80, 'p20-flask') + ''.join(circ(22 + (i * 23) % 88, 20 + (i * 13) % 70, 1.4, 'p20-sand') for i in range(40)) +
                rect(40, 40, 50, 36, 'p20-foam') + rect(40, 40, 50, 14, 'p20-metal') + rect(60, 14, 10, 26, 'p20-metal'))
    sq = mini(130, 100, path('M20,40 L20,94 L110,94 L110,40 L94,40 L94,80 L36,80 L36,40 Z', 'p20-mold') + rect(36, 62, 58, 18, 'p20-metal') +
              rect(40, 18, 50, 40, 'p20-punch') + line(65, 2, 65, 14, 'p20-arr') + head(65, 16, math.pi / 2, 'p20-arrh'))
    return grid([(shell, T('יציקה בקליפה', 'Shell moulding'), T('דגם מתכת חם מתכסה בחול מצופה שרף, ונוצרת קליפה דקה וקשיחה. דיוק וגימור טובים מיציקת חול רגילה.', 'A hot metal pattern is coated with resin-covered sand, forming a thin rigid shell. Better accuracy and finish than ordinary sand casting.')),
                 (perm, T('יציקה בתבנית קבועה', 'Permanent mould casting'), T('יציקה בכוח הכובד לתבנית מתכת שמשמשת שוב ושוב. בעיקר אלומיניום, מגנזיום וסגסוגות נחושת.', 'Gravity pouring into a reusable metal mould. Mostly aluminium, magnesium and copper alloys.')),
                 (foam, T('יציקה בקצף אבוד', 'Lost foam casting'), T('דגם קצף פוליסטירן קבור בחול לא מקושר. המתכת מאדה את הקצף ותופסת את מקומו.', 'A polystyrene foam pattern buried in unbonded sand. The metal vaporizes the foam and takes its place.')),
                 (sq, T('יציקת לחיצה', 'Squeeze casting'), T('המתכת נמזגת לתבנית תחתונה, והמכבש סוגר ושומר על לחץ עד ההתמצקות. חלק צפוף כמעט בלי נקבוביות.', 'Metal is poured into the lower die, and the press closes and holds pressure until solidification. A dense part with almost no porosity.'))])


def shrink_fig():
    s = svg_open(440, 200, 'shr', T('תוספת התכווצות בדגם', 'Shrinkage allowance on the pattern'))
    s += rect(60, 40, 320, 100, 'p20-patd', 6)
    s += rect(80, 50, 280, 80, 'p20-cast', 6)
    s += line(80, 158, 360, 158, 'p20-dim') + head(360, 158, 0, 'p20-dimh') + head(80, 158, math.pi, 'p20-dimh')
    s += txt(220, 152, T('יציקה אחרי התקררות: ⁦L⁩', 'Casting after cooling: L'), 'dg-lab')
    s += line(60, 24, 380, 24, 'p20-dim') + head(380, 24, 0, 'p20-dimh') + head(60, 24, math.pi, 'p20-dimh')
    s += txt(220, 18, T('דגם: ⁦L·(1 + s)⁩', 'Pattern: L·(1 + s)'), 'dg-name')
    s += line(60, 28, 60, 40, 'p20-ref') + line(380, 28, 380, 40, 'p20-ref') + line(80, 130, 80, 162, 'p20-ref') + line(360, 130, 360, 162, 'p20-ref')
    s += txt(220, 96, T('המתכת מתכווצת בהתקררות', 'The metal contracts on cooling'), 'p20-on')
    s += txt(220, 188, T('ההפרש מוגדל בשרטוט. ⁦s⁩ הוא שיעור ההתכווצות של החומר.', 'The difference is enlarged. s is the contraction of the alloy.'), 'dg-ax')
    return s + '</svg>'


def porosity_fig():
    s = svg_open(440, 220, 'por', T('נקבוביות ביציקה', 'Casting porosity'))
    s += path('M20,150 L20,110 L250,110 L250,60 L400,60 L400,190 L20,190 Z', 'p20-castm')
    s += rect(60, 70, 40, 40, 'p20-riser', 6)
    for x, y, r in ((40, 128, 3), (130, 120, 4), (150, 170, 2.5), (190, 132, 3.5), (210, 176, 2.6), (300, 80, 3), (370, 176, 2.8)):
        s += circ(x, y, r, 'p20-pore')
    s += poly([(310, 112), (322, 104), (318, 120), (336, 114), (330, 132), (344, 138), (328, 146), (334, 160), (318, 150), (312, 164), (304, 146), (292, 150), (300, 134), (290, 124), (304, 122)], 'p20-shrink')
    s += lead(130, 116, 120, 40) + txt(120, 34, T('נקבוביות גז: עגולות וחלקות', 'Gas porosity: round, smooth'), 'dg-lab')
    s += lead(338, 136, 400, 40) + txt(372, 34, T('התכווצות: משוננת', 'Shrinkage: jagged'), 'dg-lab')
    s += lead(66, 72, 46, 58) + txt(40, 56, T('מזין', 'Riser'), 'dg-lab') + txt(326, 182, T('נקודה חמה', 'Hot spot'), 'p20-on')
    s += txt(220, 210, T('המזין רחוק מהחלק העבה, ולכן הנקודה החמה שם לא מוזנת ונוצר חלל.', 'The riser is far from the thick section, so its hot spot is not fed and a cavity forms.'), 'dg-ax')
    return s + '</svg>'


def pbf_fig():
    s = svg_open(440, 250, 'pbf', T('היתוך לייזר במיטת אבקה', 'Laser powder bed fusion'))
    s += rect(20, 120, 400, 110, 'p20-frame')
    s += rect(40, 140, 110, 80, 'p20-powder') + rect(40, 200, 110, 12, 'p20-piston') + line(95, 212, 95, 228, 'p20-rod')
    s += rect(200, 132, 200, 70, 'p20-powder') + rect(200, 202, 200, 10, 'p20-plate') + line(300, 212, 300, 228, 'p20-rod')
    s += path('M240,202 L240,170 L300,150 L360,170 L360,202 Z', 'p20-part')
    for x in range(306, 360, 8):
        s += line(x, 202, x, 152 + (x - 300) * 20 / 60 + 0.5, 'p20-sup')
    s += rect(176, 118, 8, 16, 'p20-blade') + arrow(186, 126, 210, 126, 'p20-arr2', 6)
    s += rect(286, 20, 50, 24, 'p20-laser', 3) + poly([(306, 50), (318, 50), (312, 62)], 'p20-mirror')
    s += line(312, 44, 312, 56, 'p20-beam') + line(312, 62, 300, 132, 'p20-beam') + circ(300, 132, 4, 'p20-spot')
    s += txt(311, 14, T('לייזר', 'Laser'), 'dg-lab') + txt(372, 66, T('מראות סורקות', 'Scanning mirrors'), 'dg-lab')
    s += lead(318, 56, 360, 64)
    s += txt(180, 108, T('להב פיזור', 'Recoater'), 'dg-lab')
    s += txt(95, 132, T('מאגר אבקה', 'Powder supply'), 'dg-lab')
    s += txt(300, 244, T('פלטת בנייה יורדת שכבה אחרי שכבה', 'Build plate drops one layer at a time'), 'dg-ax')
    s += lead(336, 186, 400, 104) + txt(400, 96, T('תמיכות', 'Supports'), 'dg-lab', 'end')
    return s + '</svg>'


def overhang_fig():
    s = svg_open(440, 236, 'ovh', T('זווית תלייה ותמיכות', 'Overhang angle and supports'))
    s += rect(20, 186, 400, 16, 'p20-plate')
    s += path('M40,186 L40,90 L80,90 L80,186 Z', 'p20-part')
    # 60 deg wall (self-supporting) and 25 deg wall (needs supports)
    s += path('M110,186 L110,110 L150,110 L196,186 Z', 'p20-part')
    s += path('M250,186 L250,110 L290,110 L400,160 L400,186 Z', 'p20-part')
    for x in range(298, 400, 8):
        yb = 110 + (x - 290) * 50 / 110
        s += line(x, yb + 1, x, 186, 'p20-sup')
    s += path('M150,110 A20,20 0 0,1 160,127', 'p20-ang') + txt(198, 104, '60°', 'dg-name')
    s += path('M290,110 A30,30 0 0,1 316,122', 'p20-ang') + txt(330, 104, '25°', 'p20-bad')
    s += txt(220, 216, T('מעל ⁦45°⁩ מהפלטה בדרך כלל אין צורך בתמיכה, ומתחת צריך תמיכות.', 'Above 45° from the plate usually needs no support; below it does.'), 'dg-ax')
    s += arrow(24, 80, 24, 40, 'p20-arr2', 6) + txt(36, 36, T('כיוון הבנייה', 'Build direction'), 'dg-lab', 'start')
    s += txt(220, 230, T('הזווית נמדדת מפלטת הבנייה. ⁦45°⁩ הוא כלל אצבע.', 'The angle is measured from the build plate. 45° is a rule of thumb.'), 'dg-ax')
    return s + '</svg>'


def support_minis():
    saw = mini(130, 100, rect(10, 70, 110, 16, 'p20-plate') + rect(30, 30, 70, 36, 'p20-part') + ''.join(line(x, 66, x, 70, 'p20-sup') for x in range(34, 100, 6)) +
               line(4, 68, 126, 68, 'p20-wire') + circ(4, 68, 2.5, 'p20-dot') + circ(126, 68, 2.5, 'p20-dot'))
    hand = mini(130, 100, rect(20, 20, 90, 30, 'p20-part') + ''.join(line(x, 50, x, 76, 'p20-sup') for x in range(30, 100, 8)) +
                path('M86,66 L118,44 L122,50 L92,72 Z', 'p20-plier') + path('M86,76 L120,86 L118,92 L84,82 Z', 'p20-plier'))
    return grid([(saw, T('ניתוק מפלטת הבנייה', 'Cutting off the build plate'), T('במסור סרט או בחוט ⁦EDM⁩. במסור צריך להוסיף שכבות לגובה כדי שיהיה מקום למסור.', 'With a band saw or wire EDM. A saw needs extra height built in to make room for the blade.')),
                 (hand, T('הסרת תמיכות', 'Removing supports'), T('ידנית בצבת, בכרסום או בהשחזה. הסרה ידנית מהירה אבל משאירה שיירים וחספוס.', 'By hand with pliers, by milling or grinding. Manual removal is quick but leaves remnants and roughness.'))])


def lattice_minis():
    def iso(x, y, z, ox, oy, sc=34):
        return ox + (x - z) * sc * 0.87, oy - y * sc + (x + z) * sc * 0.5
    pts = {(i, j, k): iso(i, j, k, 65, 72) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
    edges = [((0, 0, 0), (1, 0, 0)), ((0, 0, 0), (0, 1, 0)), ((0, 0, 0), (0, 0, 1)), ((1, 0, 0), (1, 1, 0)), ((1, 0, 0), (1, 0, 1)), ((0, 1, 0), (1, 1, 0)), ((0, 1, 0), (0, 1, 1)),
             ((0, 0, 1), (1, 0, 1)), ((0, 0, 1), (0, 1, 1)), ((1, 1, 0), (1, 1, 1)), ((1, 0, 1), (1, 1, 1)), ((0, 1, 1), (1, 1, 1))]
    bcc = ''.join(line(pts[u][0], pts[u][1], pts[v][0], pts[v][1], 'p20-edge') for u, v in edges)
    bcc += ''.join(line(pts[u][0], pts[u][1], pts[v][0], pts[v][1], 'p20-strut') for u, v in (((0, 0, 0), (1, 1, 1)), ((1, 0, 0), (0, 1, 1)), ((0, 1, 0), (1, 0, 1)), ((0, 0, 1), (1, 1, 0))))
    c = iso(.5, .5, .5, 65, 72); bcc += circ(c[0], c[1], 3.5, 'p20-node')
    gy = ''.join(path('M10,%s ' % f(y0) + ' '.join('L%s,%s' % (f(10 + t * 2), f(y0 + 9 * math.sin((10 + t * 2) / 11 + k))) for t in range(1, 56)), 'p20-tpms') for k, y0 in enumerate((22, 42, 62, 82)))
    hx = ''
    for r_ in range(4):
        for c_ in range(5):
            cx = 18 + c_ * 24 + (12 if r_ % 2 else 0); cy = 16 + r_ * 21
            hx += poly([(cx + 11 * math.cos(math.radians(60 * k + 30)), cy + 11 * math.sin(math.radians(60 * k + 30))) for k in range(6)], 'p20-hex')
    return grid([(mini(130, 100, bcc), T('סריג מוטות ⁦BCC⁩', 'Strut lattice (BCC)'), T('קובייה עם מוטות באלכסונים שנפגשים במרכז. משפחה אחת עם ⁦FCC⁩, ⁦octet⁩ ועוד.', 'A cube with struts on the diagonals meeting in the centre. One family with FCC, octet and others.')),
                 (mini(130, 100, gy), T('משטח מחזורי ⁦TPMS⁩', 'Sheet lattice (TPMS)'), T('משטחים רציפים כמו ⁦Gyroid⁩, בלי מוטות ובלי צמתים חדים. מפזרים מאמץ אחיד יותר.', 'Continuous surfaces such as the gyroid, with no struts or sharp nodes. They spread stress more evenly.')),
                 (mini(130, 100, hx), T('חלת דבש', 'Honeycomb'), T('תאים משושים, בעיקר לקליטת אנרגיה ולליבות קלות.', 'Hexagonal cells, mainly for energy absorption and light cores.'))])


def hip_fig():
    s = svg_open(440, 230, 'hip', T('כבישה איזוסטטית חמה', 'Hot isostatic pressing'))
    s += rect(40, 24, 230, 180, 'p20-vessel', 30) + rect(56, 40, 198, 148, 'p20-gas', 20)
    for y in range(56, 180, 18):
        s += line(66, y, 74, y, 'p20-coil') + line(236, y, 244, y, 'p20-coil')
    s += rect(120, 88, 70, 52, 'p20-part', 6)
    for x, y in ((138, 104), (170, 120), (150, 128)):
        s += circ(x, y, 4, 'p20-pore')
    for ang in range(0, 360, 45):
        t = math.radians(ang); cx, cy = 155, 114
        x1, y1 = cx + 78 * math.cos(t), cy + 58 * math.sin(t); x2, y2 = cx + 48 * math.cos(t), cy + 36 * math.sin(t)
        s += arrow(x1, y1, x2, y2, 'p20-arr2', 5)
    s += txt(155, 18, T('ארגון בלחץ ובחום, מכל הכיוונים', 'Argon pressure and heat from all sides'), 'dg-lab')
    s += txt(155, 222, T('תנור בתוך כלי לחץ', 'Furnace inside a pressure vessel'), 'dg-ax')
    s += circ(320, 90, 12, 'p20-pore') + arrow(340, 90, 370, 90) + circ(390, 90, 2, 'p20-pore')
    s += txt(355, 60, T('נקבובית פנימית', 'Internal pore'), 'dg-lab') + txt(355, 122, T('נסגרת', 'closes'), 'dg-lab')
    s += txt(355, 160, T('נקבובית שפתוחה לפני השטח', 'A pore open to the surface'), 'dg-ax') + txt(355, 176, T('לא נסגרת', 'does not close'), 'dg-ax')
    return s + '</svg>'


def rough_fig():
    s = svg_open(440, 230, 'amr', T('חספוס של חלק מודפס', 'As-built surface of a printed part'))
    s += rect(20, 196, 400, 14, 'p20-plate')
    steps = [(40 + i * 18, 196 - i * 14) for i in range(10)]
    pth = 'M40,196 ' + ' '.join('L%s,%s L%s,%s' % (f(x), f(y - 14), f(x + 18), f(y - 14)) for x, y in steps)
    s += path(pth + ' L300,56 L410,56 L410,80 L300,80 L300,196 Z', 'p20-part')
    for x, y in steps:
        s += circ(x + 2, y - 3, 2.2, 'p20-pp')
    for y in range(90, 194, 13):
        s += circ(303, y, 2.4, 'p20-pp')
    for x in range(306, 410, 8):
        s += circ(x, 83, 2.8, 'p20-pp') + circ(x + 4, 87, 2.1, 'p20-pp')
    s += lead(120, 140, 80, 32) + txt(80, 26, T('עליון משופע: מדרגות', 'Up-skin: staircase'), 'dg-lab')
    s += lead(303, 130, 220, 48) + txt(220, 44, T('אנכי: חלקיקים דבוקים', 'Vertical: stuck particles'), 'dg-lab')
    s += lead(380, 86, 362, 32) + txt(362, 26, T('תחתון תלוי: הכי מחוספס', 'Down-skin: roughest'), 'dg-lab')
    s += txt(220, 226, T('השרטוט סכמטי. החספוס משתנה לפי זווית המשטח ופרמטרי הלייזר.', 'Schematic. Roughness varies with surface angle and laser settings.'), 'dg-ax')
    return s + '</svg>'


# ---------------------------------------------------------------- cards
def mfg_extra_figs2():
    h = [CSS20]
    h.append(card(T('ארבע שיטות יציקה', 'Four casting methods'), casting_minis() +
        src('קליפה מחול מצופה שרף על דגם מתכת חם לפי ' + WL(SHELL_W, 'Shell molding') + '; תבנית מתכת לשימוש חוזר בכוח הכובד לפי ' + WL(PERM_W, 'Permanent mold casting') + '; קצף פוליסטירן בחול לא מקושר לפי ' + WL(LOSTFOAM_W, 'Lost-foam casting') + ' ו-' + a(LOSTFOAM_PAT, T('פטנט ⁦US 5385698⁩', 'patent US 5385698')) + '; לחץ עד ההתמצקות לפי ' + a(SQUEEZE_OU, 'The Open University, Squeeze casting') + '.',
            'resin-coated sand on a hot metal pattern per ' + WL(SHELL_W, 'Shell molding') + '; reusable metal mould under gravity per ' + WL(PERM_W, 'Permanent mold casting') + '; polystyrene foam in unbonded sand per ' + WL(LOSTFOAM_W, 'Lost-foam casting') + ' and ' + a(LOSTFOAM_PAT, 'patent US 5385698') + '; pressure until solidification per ' + a(SQUEEZE_OU, 'The Open University, Squeeze casting') + '.')))
    h.append(card(T('תוספת התכווצות ביציקה', 'Shrinkage allowance'), shrink_fig() +
        p('מתכת מתכווצת בזמן שהיא מתקררת אחרי ההתמצקות. לכן מגדילים את הדגם ביחס לחלק לפי שיעור ההתכווצות של החומר: בערך ⁦1.3%⁩ באלומיניום, ⁦0.8%⁩ עד ⁦1.3%⁩ בברזל יציקה אפור ו-⁦2%⁩ בפלדה. כשהתבנית או הליבה מרסנות את ההתכווצות, היא קטנה יותר, ולכן את הערך הסופי מכוונים לפי ניסיון.',
          'Metal contracts as it cools after solidifying. So the pattern is made larger than the part by the alloy\'s contraction: about 1.3% for aluminium, 0.8% to 1.3% for grey cast iron and 2% for steel. When the mould or a core restrains the contraction it is smaller, so the final value is tuned from experience.') +
        src('אלומיניום ⁦13⁩ וברזל אפור ⁦8–13⁩ מ"מ למטר לפי ' + a(MIT_SHR, 'MIT 2.008, Casting') + '; פלדה ⁦2%⁩ לפי ' + a(SCRIBD_SHR, T('טבלת תוספות לדגם (סקריבד)', 'pattern allowance table (Scribd)')) + '; התכווצות מרוסנת קטנה מחופשית לפי ' + a(BECKERMANN, 'Beckermann, University of Iowa') + '.',
            'aluminium 13 and grey iron 8–13 mm per metre per ' + a(MIT_SHR, 'MIT 2.008, Casting') + '; steel 2% per ' + a(SCRIBD_SHR, 'pattern allowance table (Scribd)') + '; hindered shrinkage smaller than free per ' + a(BECKERMANN, 'Beckermann, University of Iowa') + '.')))
    h.append('<div class="machine-card" data-fig="shr-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מידת הדגם', 'Worked example: pattern size') + '</div>' +
             p('מכניסים מידה של החלק, תוספת עיבוד אם יש, וחומר, ומקבלים את המידה בדגם.', 'Enter a part dimension, any machining allowance and the alloy to get the pattern dimension.') +
             '<p class="dg-p" style="font-size:12px;color:var(--muted)">' + T('ערכי ברירת המחדל הם ערכי הדגמה.', 'The default values are demo values.') + '</p>' +
             '<div class="ex-in">' + selbox('חומר', 'Alloy', 'm', [('al', T('אלומיניום (⁦1.3%⁩)', 'Aluminium (1.3%)')), ('gi', T('ברזל יציקה אפור (⁦1.0%⁩, טווח ⁦0.8–1.3%⁩)', 'Grey cast iron (1.0%, range 0.8–1.3%)')), ('st', T('פלדה (⁦2.0%⁩)', 'Steel (2.0%)'))], 'al') +
             inp('מידת החלק (מ"מ)', 'Part dimension (mm)', 'L', '250', 'any', '0') + inp('תוספת עיבוד (מ"מ, לכל צד)', 'Machining allowance (mm, per side)', 'ma', '2', 'any', '0') +
             inp('או שיעור התכווצות ידני (%)', 'or manual shrinkage (%)', 'sm', '', 'any', '0') + '</div><div data-ex="out" aria-live="polite"></div>' +
             src('השיעורים כמו בכרטיס הקודם. ⁦דגם = (חלק + 2 × תוספת עיבוד) × (1 + s)⁩.', 'rates as in the card above. Pattern = (part + 2 × machining allowance) × (1 + s).') + '</div>')
    h.append(card(T('נקבוביות ביציקה', 'Casting porosity'), porosity_fig() +
        p('יש שני סוגים עיקריים, והתיקון של כל אחד שונה. <b>נקבוביות גז</b> הן בועות עגולות וחלקות מגז מומס, מלחות בתבנית או ממזיגה סוערת. <b>נקבוביות התכווצות</b> הן חללים משוננים בחלקים עבים שהתמצקו אחרונים בלי שמתכת חמה הזינה אותם. לגז מטפלים בהוצאת גזים ובייבוש, ולהתכווצות במזין במקום הנכון.',
          'There are two main kinds, and each needs a different fix. <b>Gas porosity</b> is round, smooth bubbles from dissolved gas, mould moisture or turbulent pouring. <b>Shrinkage porosity</b> is jagged cavities in thick sections that froze last with no hot metal to feed them. Gas is treated by degassing and drying; shrinkage by a riser in the right place.') +
        src('הסוגים, הצורות והנקודה החמה לפי ' + WL(DEFECT_W, 'Casting defect') + '; סיבות ותיקונים לפי ' + a(TFG, 'TFG USA, Casting defects') + ' ו-' + a(NFFS, 'NFFS') + '.',
            'the kinds, shapes and the hot spot per ' + WL(DEFECT_W, 'Casting defect') + '; causes and fixes per ' + a(TFG, 'TFG USA, Casting defects') + ' and ' + a(NFFS, 'NFFS') + '.')))
    h.append(card(T('היתוך לייזר במיטת אבקה (⁦SLM⁩)', 'Laser powder bed fusion (SLM)'), pbf_fig() +
        p('להב פורס שכבה דקה של אבקת מתכת, לייזר שנע במראות ממיס את חתך החלק בשכבה, והפלטה יורדת בעובי שכבה. <b>⁦SLM⁩</b> הוא שם נוסף לתהליך, שמדגיש שהאבקה נמסה לגמרי, להבדיל מסינטור שבו החלקיקים רק מתחברים מתחת לנקודת ההתכה. בשם התקני ⁦ISO/ASTM 52900⁩ זה ⁦PBF-LB/M⁩.',
          'A blade spreads a thin layer of metal powder, a laser steered by mirrors melts the part\'s section in that layer, and the plate drops by one layer. <b>SLM</b> is another name for the process that stresses the powder is fully melted, unlike sintering where particles bond below the melting point. The standard ISO/ASTM 52900 name is PBF-LB/M.') +
        src('היתוך מלא מול סינטור לפי ' + a(ERSL, 'University of Wisconsin, Support structures chapter') + '; התהליך והשם ⁦PBF-LB/M⁩ לפי ' + a(SPRINGER_PBF, 'Progress in Additive Manufacturing (Springer)') + '.',
            'full melting against sintering per ' + a(ERSL, 'University of Wisconsin, Support structures chapter') + '; the process and the PBF-LB/M name per ' + a(SPRINGER_PBF, 'Progress in Additive Manufacturing (Springer)') + '.')))
    h.append(card(T('זווית תלייה, תמיכות והסרתן', 'Overhang angle, supports and their removal'), overhang_fig() + support_minis() +
        p('משטח שבולט מעל אבקה לא מותכת צריך <b>תמיכות</b>: הן מחזיקות אותו, מוליכות חום לפלטה ומונעות עיוות. כלל האצבע הוא ⁦45°⁩ מהפלטה, אבל הגבול תלוי בחומר ובמכונה. אחרי ההדפסה מורידים מאמצים בחימום, חותכים מהפלטה ומסירים את התמיכות, ולכן שווה לתכנן חלק עם כמה שפחות תמיכות.',
          'A surface that sticks out over unmelted powder needs <b>supports</b>: they hold it, carry heat to the plate and prevent distortion. The rule of thumb is 45° from the plate, but the limit depends on alloy and machine. After printing the part is stress-relieved, cut off the plate and the supports are removed, so it pays to design for as few supports as possible.') +
        src('כלל ⁦45°⁩ לפי ' + a(CAMB_45, 'Cambridge, Design Society') + '; תמיכות כעוגן נגד עיוות לפי ' + a(MD_SUPPORT, 'Machine Design') + '; הורדת מאמצים, מסור סרט או ⁦EDM⁩ ועיבוד לפי ' + a(UT_SUPPORT, 'University of Texas, SFF Symposium') + '; תוספת גובה למסור לפי ' + a(METALAM, 'Metal AM') + '; הסרה ידנית משאירה חספוס לפי ' + a(DOAJ_SUP, 'Advances in Materials Science and Engineering') + '.',
            'the 45° rule per ' + a(CAMB_45, 'Cambridge, Design Society') + '; supports as anchors against distortion per ' + a(MD_SUPPORT, 'Machine Design') + '; stress relief, band saw or EDM, then machining per ' + a(UT_SUPPORT, 'University of Texas, SFF Symposium') + '; extra height for the saw per ' + a(METALAM, 'Metal AM') + '; manual removal leaves roughness per ' + a(DOAJ_SUP, 'Advances in Materials Science and Engineering') + '.')))
    h.append(card(T('מבנה סריג', 'Lattice structures'), lattice_minis() +
        p('<b>מבנה סריג</b> מחליף חומר מלא בתאים חוזרים, וכך מקטין משקל ומשאיר חוזק וקשיחות טובים ביחס למשקל. אפשר לשנות את עובי המוטות או את צפיפות התאים לאורך החלק. משתמשים בו בתעופה, ברכב, בשתלים רפואיים, בקליטת אנרגיה ובמחליפי חום. ייצור תוספתי הוא הדרך העיקרית לייצר אותו.',
          'A <b>lattice</b> replaces solid material with repeating cells, cutting weight while keeping good strength and stiffness for the weight. Strut thickness or cell density can vary through the part. It is used in aerospace, automotive, medical implants, energy absorption and heat exchangers. Additive manufacturing is the main way to make it.') +
        src('סריגי מוטות (⁦BCC, FCC, octet⁩) וסריגי ⁦TPMS⁩, וייצור תוספתי כדרך העיקרית לפי ' + a(MDPI_LAT, 'Materials (MDPI), 2025') + '; השימושים וקליטת אנרגיה לפי ' + a(MDPI_LAT2, 'Metals (MDPI), 2024') + '.',
            'strut lattices (BCC, FCC, octet) and TPMS lattices, and AM as the main route per ' + a(MDPI_LAT, 'Materials (MDPI), 2025') + '; applications and energy absorption per ' + a(MDPI_LAT2, 'Metals (MDPI), 2024') + '.')))
    h.append(card(T('כבישה איזוסטטית חמה (⁦HIP⁩)', 'Hot isostatic pressing (HIP)'), hip_fig() +
        p('ב<b>⁦HIP⁩</b> מכניסים חלקים לתנור בתוך כלי לחץ, ומעלים יחד חום ולחץ של גז ארגון. הלחץ פועל מכל הכיוונים באותה מידה, והחומר החם זורם וסוגר נקבוביות פנימיות. כך משפרים יציקות וחלקים מודפסים, בעיקר בעייפות. למשל לטיטניום ⁦Ti-6Al-4V⁩ השתמשו ב-⁦920 °C⁩ וב-⁦100 MPa⁩. נקבובית שמחוברת לפני השטח לא נסגרת, כי הגז נכנס לתוכה.',
          'In <b>HIP</b>, parts go into a furnace inside a pressure vessel, and heat and argon pressure are raised together. The pressure acts equally from every side, and the hot metal flows and closes internal pores. It improves castings and printed parts, mainly in fatigue. For Ti-6Al-4V, for example, 920 °C and 100 MPa were used. A pore connected to the surface does not close, because the gas gets into it.') +
        src('תהליך הטעינה, החום והלחץ בארגון לפי ' + a(OU_HIP, 'The Open University, HIP') + '; ⁦920 °C⁩ ו-⁦100 MPa⁩ לטיטניום לפי ' + a(TW_HIP, 'Tammas-Williams et al., Metall. Mater. Trans. A') + '; סגירת נקבוביות פנימיות בחלקים מודפסים לפי ' + a(NATURE_HIP, 'Nature Index') + '.',
            'loading, heat and argon pressure per ' + a(OU_HIP, 'The Open University, HIP') + '; 920 °C and 100 MPa for titanium per ' + a(TW_HIP, 'Tammas-Williams et al., Metall. Mater. Trans. A') + '; closing internal pores in printed parts per ' + a(NATURE_HIP, 'Nature Index') + '.')))
    h.append(card(T('חספוס של חלקים מודפסים', 'As-built surface roughness'), rough_fig() +
        p('פני חלק מתכת מודפס מחוספסים הרבה יותר מחלק מעובד, והחספוס תלוי בכיוון המשטח. במשטח עליון משופע רואים מדרגות של שכבות, בדופן אנכית יש חלקיקי אבקה שנדבקו חלקית, ומשטח תחתון תלוי הוא בדרך כלל המחוספס ביותר. משטחי מגע ואטימה מתכננים לעיבוד שבבי אחרי ההדפסה.',
          'The surface of a printed metal part is far rougher than a machined one, and it depends on the surface direction. A sloped up-facing surface shows layer steps, a vertical wall has partly fused powder particles stuck to it, and a down-facing overhang is usually the roughest. Mating and sealing faces are planned for machining after printing.') +
        src('מדרגות בזוויות שטוחות וחלקיקים בזוויות תלולות לפי ' + a(NSF_ROUGH, 'Rapid Prototyping Journal (NSF PAR)') + '; משטח תחתון מחוספס מעליון, אנכי ואופקי לפי ' + a(MDPI_ROUGH, 'Materials (MDPI), 2024') + '.',
            'steps at shallow angles and particles at steep ones per ' + a(NSF_ROUGH, 'Rapid Prototyping Journal (NSF PAR)') + '; down-skin rougher than up-skin, vertical and horizontal per ' + a(MDPI_ROUGH, 'Materials (MDPI), 2024') + '.')))
    return ''.join(h)


CSS20 = '''<style>
.p20-lead{stroke:var(--muted);stroke-width:.9}.p20-arr{stroke:var(--blue);stroke-width:2}.p20-arrh{fill:var(--blue)}.p20-arr2{stroke:var(--red);stroke-width:1.6}.p20-arr2h{fill:var(--red)}
.p20-ref{stroke:var(--muted);stroke-width:.9;stroke-dasharray:4 3}.p20-dim{stroke:var(--text);stroke-width:1}.p20-dimh{fill:var(--text)}.p20-dot{fill:var(--text)}
.p20-pat{fill:#8b98a9;stroke:var(--text);stroke-width:1}.p20-shell{fill:#d8c69c;stroke:var(--text);stroke-width:1}.p20-heat{fill:none;stroke:var(--red);stroke-width:1.4}
.p20-mold{fill:#8b98a9;stroke:var(--text);stroke-width:1}.p20-metal{fill:#e8742c;stroke:#b04a10;stroke-width:.8}.p20-ladle{fill:#6e7b8c;stroke:var(--text);stroke-width:1}
.p20-flask{fill:#d8c69c;stroke:var(--text);stroke-width:1}.p20-sand{fill:#8a7550}.p20-foam{fill:#f3f1ea;stroke:var(--muted);stroke-width:1;stroke-dasharray:2 2}.p20-punch{fill:#6e7b8c;stroke:var(--text);stroke-width:1}
.p20-patd{fill:none;stroke:var(--blue);stroke-width:1.6;stroke-dasharray:6 4}.p20-cast{fill:#e2cfa6;stroke:var(--text);stroke-width:1.2}.dg .p20-on{fill:#1f2328;font-weight:600;font-size:11px}
.p20-castm{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2}.p20-riser{fill:#9aa7b6;stroke:var(--text);stroke-width:1}
.p20-pore{fill:var(--card);stroke:var(--text);stroke-width:1}.p20-shrink{fill:var(--card);stroke:var(--red);stroke-width:1.4}
.p20-frame{fill:var(--surface);stroke:var(--text);stroke-width:1}.p20-powder{fill:#b8b2a4;stroke:var(--muted);stroke-width:.8}.p20-piston{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p20-rod{stroke:var(--text);stroke-width:2}
.p20-plate{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p20-part{fill:#8b98a9;stroke:var(--text);stroke-width:1.2}.p20-sup{stroke:var(--orange);stroke-width:1.4}
.p20-blade{fill:var(--text)}.p20-laser{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p20-mirror{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p20-beam{stroke:var(--red);stroke-width:1.8}.p20-spot{fill:#ffd23f;stroke:var(--red);stroke-width:1}
.p20-ang{fill:none;stroke:var(--blue);stroke-width:1.4}.dg .p20-bad{fill:var(--red);font-weight:800;font-size:12px}
.p20-wire{stroke:var(--blue);stroke-width:1.6}.p20-plier{fill:#b8c2cf;stroke:var(--text);stroke-width:1}
.p20-edge{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 2}.p20-strut{stroke:var(--orange);stroke-width:3;stroke-linecap:round}.p20-node{fill:var(--orange)}
.p20-tpms{fill:none;stroke:var(--orange);stroke-width:3}.p20-hex{fill:none;stroke:var(--orange);stroke-width:2}
.p20-vessel{fill:#6e7b8c;stroke:var(--text);stroke-width:1.4}.p20-gas{fill:var(--blue);fill-opacity:.2;stroke:var(--text);stroke-width:.8}.p20-coil{stroke:var(--red);stroke-width:3}
.p20-pp{fill:#b8b2a4;stroke:var(--text);stroke-width:.5}.p20-gap{fill:var(--card);stroke:none}
</style>'''
