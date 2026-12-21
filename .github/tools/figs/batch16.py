"""Batch 16: design for manufacture (dfm.html, new tab "figs"). Calculations in figs.js: CALC['btf-ex'], 'rma-ex', 'kfac-ex'."""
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
def arrow(x1, y1, x2, y2, cls='p16-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def dim(x1, y1, x2, y2, L=6):
    ang = math.atan2(y2 - y1, x2 - x1)
    return line(x1, y1, x2, y2, 'p16-dim') + head(x2, y2, ang, 'p16-dimh', L) + head(x1, y1, ang + math.pi, 'p16-dimh', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p16-lead')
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


HUBS = 'https://www.hubs.com/knowledge-base/how-design-parts-cnc-machining/'
HUBS_V = 'https://www.hubs.com/videos/design-cnc-machining/'
HUBS_SC = 'https://hubs.com/knowledge-base/sharp-corners-in-cnc-machining'
PL_CNC = 'https://www.protolabs.com/media/4umidnlv/pl_how_to_speed_up_cnc_machining_en_2023-1.pdf'
XOM_EU = 'https://xometry.eu/en/?p=1161'
PL_DRAFT = 'https://www.protolabs.com/injection-molding/fundamentals-of-molding/draft'
ISO8062 = 'https://standards.iteh.ai/catalog/standards/iso/6c9fd177-bc55-4b95-97a3-3cd1023b59ab/iso-8062-1994'
SW_K = 'https://help.solidworks.com/2022/English/SolidWorks/sldworks/c_K_Factor.htm'
METU = 'https://users.metu.edu.tr/sonmez/MECH%20114/Sheet%20Metal%20Work.pdf'
ADSK_BEND = 'https://www.autodesk.com/akn-aknsite-article-attachments/8ca65522-d3ea-4478-8de6-0a86eba6d64c.pdf'
MMS_BTF = 'https://mmsonline.com/blog/post/lower-buy-to-fly-ratios-with-near-net-additive-manufacturing'
NATO_BTF = 'https://www.sto.nato.int/publications/STO%20Meeting%20Proceedings/RTO-MP-AVT-139/MP-AVT-139-17.pdf'


# ---------------------------------------------------------------- figures
def cnc_rules_fig():
    o = [svg_open(440, 250, 'cncr', T('כללי תכן לעיבוד ⁦CNC⁩: כיס, פינה, דופן וחור', 'CNC design rules: pocket, corner, wall and hole'))]
    # section view (left)
    o.append(poly([(20, 40), (60, 40), (60, 170), (130, 170), (130, 40), (138, 40), (138, 200), (20, 200)], 'm-work', True))
    o.append(poly([(150, 40), (210, 40), (210, 200), (150, 200)], 'm-work', True))
    o.append(rect(170, 40, 14, 100, 'p16-hole') + poly([(170, 140), (177, 148), (184, 140)], 'p16-hole', True))
    o.append(dim(60, 30, 130, 30) + text(95, 24, 'w', 'dg-lab', 'middle'))
    o.append(dim(48, 40, 48, 170) + text(44, 110, 'd ≤ 4w', 'dg-lab', 'end'))
    o.append(dim(130, 214, 138, 214, 4) + text(134, 230, T('דופן', 'wall'), 'dg-ax', 'middle'))
    o.append(dim(196, 40, 196, 140) + text(200, 96, 'L ≤ 4D'))
    o.append(text(177, 34, 'D', 'dg-lab', 'middle'))
    o.append(text(110, 246, T('חתך', 'Section'), 'dg-name', 'middle'))
    # top view (right) with corner radius
    x0, y0, w0, h0, r0 = 270, 50, 140, 110, 26
    o.append(rect(250, 30, 180, 150, 'm-work'))
    o.append(rect(x0, y0, w0, h0, 'p16-pocket', r0))
    o.append(circ(x0 + r0, y0 + r0, r0, 'p16-tool') + circ(x0 + r0, y0 + r0, 2, 'p16-dot'))
    o.append(line(x0 + r0, y0 + r0, x0 + r0 - r0 * 0.707, y0 + r0 - r0 * 0.707, 'p16-dim') + text(x0 + 2 * r0 + 6, y0 + 20, 'R ≥ d/3'))
    o.append(text(x0 + w0 / 2, y0 + h0 / 2 + 22, T('כיס', 'pocket'), 'dg-ax', 'middle'))
    o.append(text(340, 200, T('פינה פנימית = רדיוס הכרסום', 'inner corner = cutter radius'), 'dg-ax', 'middle'))
    o.append(text(340, 246, T('מבט על', 'Top view'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def corner_minis():
    sq = (rect(14, 18, 112, 70, 'm-work') + rect(34, 34, 72, 46, 'p16-pocket', 12) + rect(40, 26, 60, 40, 'p16-mate') +
          circ(46, 32, 3, 'p16-bad') + circ(94, 32, 3, 'p16-bad'))
    db = (rect(14, 18, 112, 70, 'm-work') + path('M34,38 A8,8 0 1 1 46,30 L94,30 A8,8 0 1 1 106,38 L106,76 A8,8 0 0 1 98,84 L42,84 A8,8 0 0 1 34,76 Z', 'p16-pocket') +
          rect(40, 30, 60, 40, 'p16-mate'))
    tb = (rect(14, 18, 112, 70, 'm-work') + path('M40,26 L40,30 L100,30 L100,26 A6,6 0 0 1 106,32 L106,76 A8,8 0 0 1 98,84 L42,84 A8,8 0 0 1 34,76 L34,32 A6,6 0 0 1 40,26 Z', 'p16-pocket') +
          rect(40, 30, 60, 40, 'p16-mate'))
    return grid([(mini(140, 100, sq), T('פינה ברדיוס הכלי', 'Corner at the tool radius'),
                  T('כרסום עגול משאיר רדיוס בכל פינה פנימית. חלק מתחבר עם פינות חדות לא נכנס: הפינות שלו נתקעות ברדיוס.', 'A round cutter leaves a radius in every inside corner. A mating part with sharp corners does not go in: its corners hit the radius.')),
                 (mini(140, 100, db), T('הקלת פינה (⁦dog bone⁩)', 'Dog-bone relief'),
                  T('הכרסום ממשיך מעט אל תוך הפינה באלכסון ומשאיר כיס עגול, והחלק עם הפינה החדה נכנס עד הסוף.', 'The cutter runs a little into the corner on the diagonal and leaves a round recess, so the sharp-cornered part seats fully.')),
                 (mini(140, 100, tb), T('הקלה בצורת ⁦T⁩ (⁦T-bone⁩)', 'T-bone relief'),
                  T('ההקלה בכיוון אחד בלבד, ברדיוס הכלי. נראית טוב יותר כשהדופן הארוכה גלויה.', 'The relief goes one way only, by the tool radius. Looks neater when the long wall is visible.'))])


def undercut_minis():
    ts = (poly([(10, 20), (56, 20), (56, 44), (34, 44), (34, 62), (106, 62), (106, 44), (84, 44), (84, 20), (130, 20), (130, 90), (10, 90)], 'm-work', True) +
          rect(62, 4, 16, 50, 'm-tool3') + rect(40, 46, 60, 12, 'm-tool'))
    dv = (poly([(10, 20), (52, 20), (40, 62), (100, 62), (88, 20), (130, 20), (130, 90), (10, 90)], 'm-work', True) +
          rect(63, 4, 14, 40, 'm-tool3') + poly([(56, 44), (84, 44), (94, 58), (46, 58)], 'm-tool', True))
    mo = (rect(8, 60, 124, 22, 'm-tool3') + poly([(30, 60), (30, 24), (60, 24), (60, 36), (50, 36), (50, 60)], 'm-work', True) +
          poly([(80, 60), (80, 24), (110, 24), (110, 60)], 'm-work', True) + circ(50, 42, 3, 'p16-bad') +
          arrow(45, 18, 45, 4, 'p16-arr', 5) + arrow(95, 18, 95, 4, 'p16-arr', 5) + text(70, 98, T('עם בליטה: לא יוצא', 'with a hook: stuck'), 'dg-ax', 'middle'))
    return grid([(mini(140, 100, ts), T('חתירה בצורת ⁦T⁩', 'T-slot undercut'),
                  T('כרסום רגיל פותח חריץ, וכלי ⁦T-slot⁩ חותך את החלק הרחב שמתחת לפני השטח. רוחב החתירה ועומקה מוגבלים בגודל הכלי.', 'An end mill opens the slot, then a T-slot cutter cuts the wide part below the surface. Undercut width and depth are limited by the cutter size.')),
                 (mini(140, 100, dv), T('זנב יונה', 'Dovetail'),
                  T('כלי זוויתי חותך דפנות משופעות. הזווית של הכלי חייבת להתאים בדיוק לזווית בשרטוט.', 'An angled cutter forms sloped walls. The cutter angle must match the drawing angle exactly.')),
                 (mini(140, 100, mo), T('חתירה ביציקה ובהזרקה', 'Undercut in a mould'),
                  T('בליטה שמונעת מהחלק לצאת מהתבנית בכיוון הפתיחה. צריך לשנות את הצורה, או להוסיף מגירה צידית, שמייקרת את התבנית.', 'A hook that stops the part leaving the mould along the opening direction. Change the shape, or add a side action, which costs more tooling.'))])


def draft_fig():
    o = [svg_open(440, 220, 'draft', T('זווית שחרור', 'Draft angle'))]
    # no draft
    o.append(rect(20, 120, 160, 40, 'm-tool3') + rect(50, 50, 100, 70, 'm-work') + rect(40, 40, 10, 80, 'm-tool3') + rect(150, 40, 10, 80, 'm-tool3'))
    o.append(arrow(100, 44, 100, 18) + circ(50, 80, 3, 'p16-bad') + circ(150, 80, 3, 'p16-bad'))
    o.append(text(100, 182, T('בלי שיפוע: הדפנות נשרטות או נתקעות', 'no draft: walls scrape or stick'), 'dg-ax', 'middle'))
    # with draft
    o.append(rect(250, 120, 170, 40, 'm-tool3'))
    o.append(poly([(280, 120), (290, 50), (380, 50), (390, 120)], 'm-work', True))
    o.append(poly([(268, 120), (280, 120), (290, 50), (278, 40), (268, 40)], 'm-tool3', True) + poly([(390, 120), (402, 120), (402, 40), (392, 40), (380, 50)], 'm-tool3', True))
    o.append(line(280, 120, 280, 56, 'p16-ref') + path('M280,84 A36,36 0 0 1 284.9,84.3', 'p16-ang') + text(272, 70, 'α', 'dg-lab', 'end'))
    o.append(arrow(335, 44, 335, 18) + text(343, 26, T('כיוון השחרור', 'pull direction')))
    o.append(text(335, 182, T('עם שיפוע: החלק משתחרר', 'with draft: the part releases'), 'dg-ax', 'middle'))
    o.append(text(220, 210, T('השיפוע מוגדל להמחשה', 'draft exaggerated for clarity'), 'dg-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def nns_fig():
    o = [svg_open(440, 220, 'nns', T('מוט מלא מול חומר גלם בצורה קרובה לסופית', 'Bar stock against a near-net-shape blank'))]
    part = [(0, 30), (60, 30), (60, 10), (100, 10), (100, 30), (160, 30), (160, 0)]
    def prof(x0, y0, sx=1.0):
        pts = [(x0, y0 + 60), (x0, y0 + 30), (x0 + 50, y0 + 30), (x0 + 50, y0), (x0 + 110, y0), (x0 + 110, y0 + 30), (x0 + 160, y0 + 30), (x0 + 160, y0 + 60)]
        return pts
    # bar
    o.append(rect(30, 40, 170, 80, 'p16-chips') + poly(prof(35, 55), 'm-work', True))
    o.append(text(115, 140, T('מוט מלא: רוב החומר הופך לשבבים', 'bar stock: most material becomes chips'), 'dg-ax', 'middle'))
    # near net
    o.append(poly([(242, 117), (242, 82), (290, 82), (290, 52), (354, 52), (354, 82), (403, 82), (403, 117)], 'p16-chips', True) + poly(prof(245, 55), 'm-work', True))
    o.append(text(322, 140, T('יציקה, חישול או הדפסה קרובים לצורה', 'casting, forging or print near shape'), 'dg-ax', 'middle'))
    o.append(rect(120, 176, 14, 12, 'p16-chips') + text(140, 186, T('שבבים', 'chips')) + rect(240, 176, 14, 12, 'm-work') + text(260, 186, T('החלק הסופי', 'final part')))
    o.append(text(220, 210, T('יחס חומר גלם לחלק = משקל הגלם / משקל החלק', 'buy-to-fly = raw mass / part mass'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def rma_fig():
    o = [svg_open(440, 230, 'rma', T('תוספת עיבוד ליציקה לפי ⁦ISO 8062⁩', 'Machining allowance on a casting per ISO 8062'))]
    o.append(rect(60, 50, 320, 120, 'p16-raw'))
    o.append(rect(90, 70, 260, 80, 'm-work'))
    o.append(rect(80, 60, 280, 100, 'p16-ct'))
    o.append(dim(90, 186, 350, 186) + text(220, 200, 'F', 'dg-lab', 'middle'))
    o.append(dim(60, 30, 380, 30) + text(220, 24, 'R = F + 2·RMA + CT/2', 'p16-form', 'middle'))
    o.append(dim(350, 110, 360, 110, 3) + dim(360, 110, 380, 110, 3))
    o.append(lead(355, 106, 404, 70) + text(406, 66, 'RMA') + lead(370, 114, 404, 136) + text(406, 140, 'CT/4'))
    o.append(text(220, 114, T('חלק מעובד', 'machined part'), 'dg-ax', 'middle'))
    o.append(text(220, 220, T('הגדלים מוגזמים להמחשה', 'sizes exaggerated for clarity'), 'dg-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def edge_minis():
    ch = (poly([(10, 30), (100, 30), (120, 50), (120, 90), (10, 90)], 'm-work', True) + text(70, 20, '1×45°', 'p16-ft', 'middle'))
    fi = (path('M10,30 L96,30 A24,24 0 0 1 120,54 L120,90 L10,90 Z', 'm-work') + text(70, 20, 'R4', 'p16-ft', 'middle'))
    inn = (poly([(10, 20), (40, 20), (40, 62), (130, 62), (130, 90), (10, 90)], 'm-work', True) +
           path('M40,48 A14,14 0 0 0 54,62 L40,62 Z', 'p16-fillin') + arrow(90, 76, 54, 62, 'p16-arrr', 5) + text(92, 50, T('ריכוז מאמצים קטן', 'less stress'), 'dg-ax', 'middle'))
    return grid([(mini(140, 100, ch), T('שיפוע (⁦chamfer⁩)', 'Chamfer'),
                  T('בקצה חיצוני בדרך כלל זול ומהיר יותר: מעבר אחד בכלי שיפוע. נוח גם כהכנסה מנחה בהרכבה.', 'On an outside edge it is usually cheaper and faster: one pass with a chamfer tool. Also a handy lead-in for assembly.')),
                 (mini(140, 100, fi), T('רדיוס חיצוני', 'Outside round'),
                  T('נעים למגע ונראה טוב, אבל דורש כלי עיגול בגודל הנכון או כמה מעברים, ולכן לרוב יקר יותר בקצה חיצוני.', 'Pleasant to touch and looks good, but needs a corner-rounding tool of the right size or several passes, so it usually costs more on an outside edge.')),
                 (mini(140, 100, inn), T('רדיוס בפינה פנימית', 'Inside fillet'),
                  T('בפינה פנימית רדיוס מפזר את המאמץ על שטח רחב יותר ומקטין את ריכוז המאמצים. שם הוא עדיף על שיפוע.', 'In an inside corner a fillet spreads stress over a wider area and lowers the stress concentration. There it beats a chamfer.'))])


def pokayoke_fig():
    o = [svg_open(440, 200, 'poka', T('מניעת טעויות: פין עגול ופין יהלום', 'Mistake-proofing: round pin and diamond pin'))]
    o.append(rect(30, 40, 170, 120, 'm-tool3'))
    o.append(circ(70, 100, 10, 'p16-pin') + poly([(160, 90), (168, 100), (160, 110), (152, 100)], 'p16-pin', True))
    o.append(text(70, 130, T('עגול', 'round'), 'dg-lab', 'middle') + text(160, 130, T('יהלום', 'diamond'), 'dg-lab', 'middle'))
    o.append(text(115, 186, T('המתקן', 'Fixture'), 'dg-name', 'middle'))
    o.append(rect(250, 50, 160, 100, 'm-work', 6) + circ(290, 100, 11, 'm-hole2') + rect(368, 91, 24, 18, 'm-hole2', 4))
    o.append(rect(380, 50, 30, 18, 'p16-key'))
    o.append(text(330, 186, T('החלק: נכנס בכיוון אחד בלבד', 'Part: fits one way only'), 'dg-name', 'middle'))
    o.append(text(395, 44, T('בליטה לא סימטרית', 'asymmetric tab'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


def clearance_fig():
    o = [svg_open(440, 210, 'clr', T('מרווח לכלי בהרכבה', 'Tool clearance in assembly'))]
    o.append(rect(20, 120, 180, 30, 'm-work') + rect(20, 40, 18, 80, 'm-work'))
    o.append(rect(70, 104, 22, 16, 'p16-bolt') + rect(66, 66, 30, 38, 'p16-socket') + rect(76, 26, 10, 40, 'm-tool3'))
    o.append(circ(81, 112, 40, 'p16-swing'))
    o.append(circ(38, 100, 3, 'p16-bad') + text(110, 180, T('דופן קרובה: המפתח לא מסתובב', 'wall too close: the wrench cannot turn'), 'dg-ax', 'middle'))
    o.append(rect(240, 120, 180, 30, 'm-work') + rect(240, 40, 18, 80, 'm-work'))
    o.append(rect(320, 104, 22, 16, 'p16-bolt') + rect(316, 66, 30, 38, 'p16-socket') + rect(326, 26, 10, 40, 'm-tool3'))
    o.append(circ(331, 112, 40, 'p16-swing') + dim(258, 92, 291, 92, 4) + text(275, 86, T('מרווח', 'gap'), 'dg-ax', 'middle'))
    o.append(text(330, 180, T('מרווח לראש המפתח ולמהלך שלו', 'room for the tool head and its swing'), 'dg-ax', 'middle'))
    o.append(text(220, 204, T('המידות להמחשה; מרווח לפי מידות הכלי בפועל', 'sizes illustrative; clearance from the actual tool size'), 'dg-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def kfac_fig():
    o = [svg_open(440, 240, 'kfac', T('מקדם ⁦K⁩ והציר הנייטרלי בכיפוף פח', 'K-factor and the neutral axis in sheet bending'))]
    cx, cy, R, Tt, K = 150.0, 150.0, 40.0, 26.0, 0.42
    def arcpath(r):
        return 'M%s,%s A%s,%s 0 0 0 %s,%s' % (f(cx + r), f(cy), f(r), f(r), f(cx), f(cy - r))
    d = ('M%s,220 L%s,%s A%s,%s 0 0 0 %s,%s L40,%s L40,%s L%s,%s A%s,%s 0 0 1 %s,%s L%s,220 Z' %
         (f(cx + R), f(cx + R), f(cy), f(R), f(R), f(cx), f(cy - R), f(cy - R), f(cy - R - Tt), f(cx), f(cy - R - Tt), f(R + Tt), f(R + Tt), f(cx + R + Tt), f(cy), f(cx + R + Tt)))
    o.append(path(d, 'm-work'))
    rn = R + K * Tt
    o.append(path(arcpath(rn), 'p16-neutral') + line(cx + rn, cy, cx + rn, 220, 'p16-neutral2') + line(cx, cy - rn, 40, cy - rn, 'p16-neutral2'))
    o.append(line(cx, cy, cx + R * 0.707, cy - R * 0.707, 'p16-dim') + text(cx + 6, cy - 8, 'R'))
    o.append(dim(cx - 60, cy - R, cx - 60, cy - R - Tt, 4) + text(cx - 66, cy - R - Tt / 2 + 4, 'T', 'dg-lab', 'end'))
    o.append(dim(cx - 30, cy - R, cx - 30, cy - rn, 3) + text(cx - 26, cy - R - 2, 't = K·T'))
    o.append(circ(cx, cy, 2.4, 'p16-dot'))
    o.append(text(300, 60, T('הציר הנייטרלי', 'neutral axis'), 'p16-tn') + lead(298, 56, cx + rn * 0.75, cy - rn * 0.66))
    o.append(text(300, 84, T('לא מתארך ולא מתקצר', 'keeps its length')))
    o.append(text(280, 120, 'BA = π·A·(R+K·T)/180', 'p16-form'))
    o.append(text(280, 140, T('אורך הקשת על הציר הנייטרלי', 'arc length on the neutral axis'), 'dg-ax'))
    o.append(text(300, 176, T('בפנים: לחיצה', 'inside: compression'), 'dg-ax') + text(300, 194, T('בחוץ: מתיחה', 'outside: tension'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def dfm_tab():
    h = ['<div id="dfm-figs" class="dfm-sec"><div class="dg-col">']
    h.append(card(T('תכן לעיבוד ⁦CNC⁩: עומק כיס, רדיוס פינה, דופן וחור', 'Design for CNC: pocket depth, corner radius, wall and hole'), cnc_rules_fig() +
        p('כרסום אצבע חותך בדרך כלל עד פי ⁦3–4⁩ מהקוטר שלו, ולכן ממליצים על כיס בעומק של עד פי ⁦4⁩ מהרוחב. רדיוס הפינה הפנימית הוא רדיוס הכלי, ומומלץ לפחות שליש מעומק הכיס, כדי שאפשר יהיה לעבוד בכלי עבה. דופן מתכת לא דקה מ-⁦0.8⁩ מ"מ (פלסטיק ⁦1.5⁩ מ"מ). חור בקוטר של מקדח סטנדרטי ובעומק של עד פי ⁦4⁩ מהקוטר (אפשרי עד פי ⁦10⁩).',
          'An end mill usually cuts to 3–4 times its diameter, so pockets up to 4 times their width are recommended. The inside corner radius is the tool radius, and at least a third of the pocket depth is recommended so a stout tool can be used. Metal walls no thinner than 0.8 mm (plastic 1.5 mm). Holes at a standard drill size and up to 4 times the diameter deep (up to 10 times possible).') +
        src('עומק כיס, רדיוס פינה ודופן לפי ' + a(HUBS, 'Hubs, CNC design guide') + ' ו-' + a(PL_CNC, 'Protolabs') + '; חורים בקוטר סטנדרטי ובעומק ⁦4D⁩ (עד ⁦10D⁩) לפי ' + a(XOM_EU, 'Xometry') + '. אלה המלצות של ספקי עיבוד, לא תקן.',
            'pocket depth, corner radius and walls per ' + a(HUBS, 'Hubs, CNC design guide') + ' and ' + a(PL_CNC, 'Protolabs') + '; holes at standard sizes and 4D deep (up to 10D) per ' + a(XOM_EU, 'Xometry') + '. These are machining-supplier recommendations, not a standard.')))
    h.append(card(T('פינה פנימית והקלת פינה', 'Inside corner and corner relief'), corner_minis() +
        src('רדיוס מזערי = רדיוס הכלי, והקלות ⁦dog bone⁩ ו-⁦T-bone⁩ להתאמה עם חלק בעל פינות חדות, לפי ' + a(HUBS_SC, 'Hubs, Sharp corners') + '.',
            'minimum radius = cutter radius, and dog-bone and T-bone reliefs for a sharp-cornered mating part, per ' + a(HUBS_SC, 'Hubs, Sharp corners') + '.')))
    h.append(card(T('מאפיין חתור', 'Undercut feature'), undercut_minis() +
        src('חתירות בעיבוד, ⁦T-slot⁩ וזנב יונה, והגבלת עומק לפי הגעת הכלי, לפי ' + a(HUBS_V, 'Hubs') + ' ו-' + a('https://www.rapiddirect.com/blog/undercut-in-machining/', 'RapidDirect') + '; בליטה שמונעת שחרור מתבנית לפי ' + a(PL_DRAFT, 'Protolabs') + '.',
            'machined undercuts, T-slot and dovetail, and depth limited by tool reach, per ' + a(HUBS_V, 'Hubs') + ' and ' + a('https://www.rapiddirect.com/blog/undercut-in-machining/', 'RapidDirect') + '; features that block mould release per ' + a(PL_DRAFT, 'Protolabs') + '.')))
    h.append(card(T('זווית שחרור', 'Draft angle'), draft_fig() +
        p('שיפוע קטן בדפנות בכיוון הוצאת החלק מהתבנית. בלי שיפוע החלק נשרט, נתקע, ולפעמים פוגע בתבנית. בהזרקת פלסטיק ממליצים על ⁦0.5°⁩ לפחות בכל דופן אנכית, ⁦1°–2°⁩ מתאים לרוב המקרים, וטקסטורה דורשת יותר: ⁦3°⁩ לטקסטורה קלה ו-⁦5°⁩ ומעלה לטקסטורה כבדה.',
          'A small slope on walls along the direction the part leaves the mould. Without it the part scrapes, sticks and can damage the tool. For injection moulding at least 0.5° on every vertical wall is advised, 1°–2° suits most cases, and texture needs more: 3° for light and 5° or more for heavy texture.') +
        src('ערכי השיפוע בהזרקה לפי ' + a(PL_DRAFT, 'Protolabs, Draft') + '; הגדרת שיפוע ליציקה לפי ' + a(ISO8062, 'ISO 8062') + '. לשיפוע ביציקה בחול או בלחץ יש ערכים אחרים, לפי היציקה.',
            'injection-moulding draft values per ' + a(PL_DRAFT, 'Protolabs, Draft') + '; definition of draft for castings per ' + a(ISO8062, 'ISO 8062') + '. Sand and die casting use different values, set by the foundry.')))
    h.append(card(T('קרוב לצורה סופית ויחס חומר גלם לחלק', 'Near net shape and buy-to-fly ratio'), nns_fig() +
        p('כשמעבדים ממוט מלא, רוב החומר שנקנה הופך לשבבים. יציקה, חישול או הדפסת מתכת מייצרים חלק גלם קרוב לצורה הסופית, ונשאר רק מעט עיבוד. היחס בין משקל הגלם למשקל החלק נקרא בתעשיית התעופה ⁦buy-to-fly⁩: בכרסום מלא הוא יכול להגיע ל-⁦10⁩ ומעלה.',
          'When machining from solid bar, most of the material bought becomes chips. Casting, forging or metal printing make a blank close to the final shape, leaving little machining. The ratio of blank mass to part mass is called buy-to-fly in aerospace: in machining from solid it can reach 10 or more.') +
        src('יחס ⁦10⁩ ומעלה בכרסום, וירידה לכ-⁦2⁩ בהדפסה בקשת, לפי ' + a(MMS_BTF, 'Modern Machine Shop') + '; כדאיות הדפסה מול עיבוד מלא לפי היחס לפי ' + a(NATO_BTF, 'NATO RTO-MP-AVT-139') + '; ' + W('Near_net_shape') + '.',
            'a ratio of 10 or more in milling, and about 2 with wire-arc printing, per ' + a(MMS_BTF, 'Modern Machine Shop') + '; when printing beats machining from solid by ratio per ' + a(NATO_BTF, 'NATO RTO-MP-AVT-139') + '; ' + W('Near_net_shape') + '.')))
    h.append(card(T('תוספת עיבוד ליציקה', 'Machining allowance on castings'), rma_fig() +
        p('על משטחים שיעובדו משאירים ביציקה תוספת עיבוד ⁦RMA⁩, כדי שהכלי יגיע לחומר נקי ולמידה המדויקת. בנוסף יש סבולת יציקה ⁦CT⁩. לפי ⁦ISO 8062⁩, למידה חיצונית שמעובדת משני הצדדים: גודל היציקה ⁦R = F + 2·RMA + CT/2⁩, כש-⁦F⁩ היא המידה הסופית.',
          'Surfaces to be machined get a required machining allowance RMA on the casting so the tool reaches clean material and exact size. On top of that comes the casting tolerance CT. Per ISO 8062, for an outside dimension machined on both sides the raw size is R = F + 2·RMA + CT/2, where F is the final size.') +
        src('הנוסחאות לגודל היציקה לפי סוג המשטח לפי ' + a(ISO8062, 'ISO 8062:1994') + ' (מהדורה עדכנית: ' + a('https://webstore.ansi.org/preview-pages/ISO/preview_ISO+8062-3-2023.pdf', 'ISO 8062-3:2023') + ').',
            'raw casting size formulas by surface type per ' + a(ISO8062, 'ISO 8062:1994') + ' (current edition: ' + a('https://webstore.ansi.org/preview-pages/ISO/preview_ISO+8062-3-2023.pdf', 'ISO 8062-3:2023') + ').')))
    h.append(card(T('שיפוע או רדיוס בקצוות', 'Chamfer or fillet on edges'), edge_minis() +
        src('שיפוע זול יותר וזמן קצר יותר, ורדיוס עם ריכוז מאמצים נמוך יותר, לפי ' + a('https://mobile.engineering.com/amp/12682.html', 'engineering.com') + ' ו-' + a('https://www.xometry.com/resources/machining/the-machining-costs-you-should-consider-when-designing-with-chamfers-and-fillets', 'Xometry') + '.',
            'chamfers cheaper and faster, and fillets with lower stress concentration, per ' + a('https://mobile.engineering.com/amp/12682.html', 'engineering.com') + ' and ' + a('https://www.xometry.com/resources/machining/the-machining-costs-you-should-consider-when-designing-with-chamfers-and-fillets', 'Xometry') + '.')))
    h.append(card(T('מניעת טעויות (⁦Poka-Yoke⁩)', 'Mistake-proofing (Poka-Yoke)'), pokayoke_fig() +
        p('מתכננים את החלק או את המתקן כך שאי אפשר להרכיב לא נכון. פין עגול ופין יהלום ממקמים את החלק בכיוון אחד: היהלום מונע סיבוב בלי לחסום התפשטות או סטייה קטנה במרחק בין החורים. בליטה או חריץ לא סימטריים עוצרים הרכבה הפוכה.',
          'The part or fixture is designed so it cannot go together wrong. A round pin and a diamond pin locate the part one way: the diamond stops rotation without binding on a small error in hole spacing. An asymmetric tab or slot stops it going in reversed.') +
        src(W('Poka-yoke') + '; פין עגול ופין יהלום לפי ' + a('https://uk.misumi-ec.com/en/techblog/general-info/test-technology-positioning', 'MISUMI') + '; הרכבה בכיוון אחד בלבד לפי ' + a('https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/sustainability/value-chain-competitiveness/7-vcc-how-to-design-for-manufacture-and-assembly.pdf', 'Rolls-Royce, DFMA') + '.',
            W('Poka-yoke') + '; round and diamond pins per ' + a('https://uk.misumi-ec.com/en/techblog/general-info/test-technology-positioning', 'MISUMI') + '; mistake-proof assembly per ' + a('https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/sustainability/value-chain-competitiveness/7-vcc-how-to-design-for-manufacture-and-assembly.pdf', 'Rolls-Royce, DFMA') + '.')))
    h.append(card(T('מרווחים בתכן להרכבה', 'Assembly clearance'), clearance_fig() +
        p('בורג שקרוב מדי לדופן לא נותן מקום לראש המפתח או לסיבוב שלו. משאירים מרווח לפי מידות הכלי שבו ירכיבו ויתחזקו: ראש בוקסה, מפתח פתוח או מברגה, כולל מקום ליד ולראות את הבורג. ערוץ עמוק צריך להיות רחב מספיק לכלי.',
          'A bolt too close to a wall leaves no room for the tool head or its swing. Leave clearance to suit the tool used for assembly and service: socket, open-end wrench or driver, with room for the hand and to see the bolt. A deep channel must be wide enough for the tool.') +
        src('מקום לכלי סביב המחבר לפי ' + a('https://dfmpro.geometricglobal.com/design-for-assembly/', 'DFMPro') + '; מחברים הרחק ממכשולים וערוצים רחבים לכלי לפי ' + a('https://www.slideshare.net/slideshow/design-for-assembly/3225371', 'Design for Assembly guidelines') + '; גישה לא מוגבלת לפי ' + a('https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/sustainability/value-chain-competitiveness/7-vcc-how-to-design-for-manufacture-and-assembly.pdf', 'Rolls-Royce, DFMA') + '.',
            'tool room around the fastener per ' + a('https://dfmpro.geometricglobal.com/design-for-assembly/', 'DFMPro') + '; fasteners away from obstructions and channels wide enough for tools per ' + a('https://www.slideshare.net/slideshow/design-for-assembly/3225371', 'Design for Assembly guidelines') + '; unrestricted access per ' + a('https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/sustainability/value-chain-competitiveness/7-vcc-how-to-design-for-manufacture-and-assembly.pdf', 'Rolls-Royce, DFMA') + '.')))
    h.append(card(T('מקדם ⁦K⁩ בכיפוף פח', 'K-factor in sheet bending'), kfac_fig() +
        p('בכיפוף, הצד הפנימי של הפח נלחץ והחיצוני נמתח. ביניהם יש שכבה שאורכה לא משתנה: הציר הנייטרלי. מקדם ⁦K⁩ הוא המרחק שלו מהפנים חלקי עובי הפח, ⁦K = t/T⁩. אורך הקשת על הציר הזה הוא תוספת הכיפוף ⁦BA⁩, ומשמש לחישוב אורך הפריסה.',
          'In a bend the inside of the sheet is compressed and the outside stretched. Between them lies a layer whose length does not change: the neutral axis. The K-factor is its distance from the inside over the thickness, K = t/T. The arc length on that axis is the bend allowance BA, used to work out the flat length.') +
        src('⁦K = t/T⁩ ו-⁦BA⁩ לפי ' + a(SW_K, 'SOLIDWORKS, K-Factor') + '; טבלת ⁦K⁩ לפי שיטת כיפוף, חומר ויחס ⁦R/T⁩ לפי ' + a(METU, 'METU, Sheet Metal Work') + '.',
            'K = t/T and BA per ' + a(SW_K, 'SOLIDWORKS, K-Factor') + '; K table by bending method, material and R/T per ' + a(METU, 'METU, Sheet Metal Work') + '.')))
    # worked examples
    h.append(ex_card('btf-ex', T('דוגמה פתורה: יחס חומר גלם לחלק', 'Worked example: buy-to-fly ratio'),
        p('גוש חומר גלם מלבני ומשקל החלק הסופי. מקבלים את היחס, כמה חומר הופך לשבבים, ואת עלות החומר שנזרק. הערכים להדגמה.', 'A rectangular blank and the final part mass. Get the ratio, how much material becomes chips, and the cost of the scrapped material. Demo values.'),
        [inp('אורך הגלם (מ"מ)', 'Blank length (mm)', 'a', 200, 1, 1), inp('רוחב (מ"מ)', 'Width (mm)', 'b', 120, 1, 1), inp('גובה (מ"מ)', 'Height (mm)', 'c', 60, 1, 1),
         selbox('חומר', 'Material', 'm', [('ti', T('טיטניום ⁦Ti-6Al-4V⁩', 'Ti-6Al-4V titanium')), ('al', T('אלומיניום ⁦6061-T6⁩', 'Aluminium 6061-T6')), ('st', T('פלדה ⁦AISI 1018⁩', 'AISI 1018 steel'))], 'ti'),
         inp('משקל החלק הסופי (ק"ג)', 'Final part mass (kg)', 'mp', 0.9, 0.05, 0.001), inp('מחיר חומר (₪ לק"ג)', 'Material price (₪/kg)', 'pr', 150, 5, 0)],
        src('הגדרת היחס כמשקל חומר שנקנה חלקי משקל החלק לפי ' + a(MMS_BTF, 'Modern Machine Shop') + '; צפיפויות כמו בדף המטלורגיה (טבלת החומרים שם, עם מקורות). המחיר הוא ערך להדגמה בלבד.',
            'ratio as mass bought over part mass per ' + a(MMS_BTF, 'Modern Machine Shop') + '; densities as on the metallurgy page (material table there, with sources). The price is a demo value only.')))
    h.append(ex_card('rma-ex', T('דוגמה פתורה: גודל היציקה מתוספת העיבוד', 'Worked example: raw casting size from the allowance'),
        p('מכניסים את המידה הסופית, את תוספת העיבוד ⁦RMA⁩ ואת סבולת היציקה ⁦CT⁩, ובוחרים את סוג המשטח. מקבלים את גודל היציקה לפי ⁦ISO 8062⁩. ⁦RMA⁩ ו-⁦CT⁩ נלקחים מהטבלאות של התקן לפי דרגה וגודל, וכאן הם ערכים להדגמה.', 'Enter the final size, the machining allowance RMA and the casting tolerance CT, and pick the surface type. Get the raw casting size per ISO 8062. RMA and CT come from the standard\'s tables by grade and size; here they are demo values.'),
        [selbox('סוג המידה', 'Dimension type', 'k', [('ext2', T('חיצונית, מעובדת משני הצדדים', 'outside, machined both sides')), ('int2', T('פנימית (קדח), משני הצדדים', 'inside (bore), both sides')), ('ext1', T('חיצונית, מעובדת מצד אחד', 'outside, machined one side'))], 'ext2'),
         inp('מידה סופית ⁦F⁩ (מ"מ)', 'Final size F (mm)', 'F', 120, 0.5, 0.1), inp('תוספת עיבוד ⁦RMA⁩ (מ"מ)', 'Machining allowance RMA (mm)', 'rma', 2, 0.1, 0), inp('סבולת יציקה ⁦CT⁩ (מ"מ)', 'Casting tolerance CT (mm)', 'ct', 2.8, 0.1, 0)],
        src('שלוש הנוסחאות לפי סוג המשטח לפי ' + a(ISO8062, 'ISO 8062:1994') + '.',
            'the three formulas by surface type per ' + a(ISO8062, 'ISO 8062:1994') + '.')))
    h.append(ex_card('kfac-ex', T('דוגמה פתורה: אורך פריסה של כיפוף אחד', 'Worked example: flat length of one bend'),
        p('פח בצורת ⁦L⁩ עם שתי שפות, שנמדדות מבחוץ עד קו ההמשך. ⁦K⁩ נבחר מהטבלה לפי שיטת הכיפוף, החומר ויחס ⁦R/T⁩, ואפשר לשנות אותו ידנית.', 'An L-shaped sheet with two flanges measured outside to the virtual sharp. K is picked from the table by bending method, material and R/T, and can be overridden.'),
        [inp('עובי ⁦T⁩ (מ"מ)', 'Thickness T (mm)', 't', 2, 0.1, 0.1), inp('רדיוס פנימי ⁦R⁩ (מ"מ)', 'Inside radius R (mm)', 'r', 2, 0.1, 0),
         inp('זווית כיפוף ⁦A⁩ (מעלות)', 'Bend angle A (degrees)', 'ang', 90, 1, 1), inp('שפה 1 מבחוץ (מ"מ)', 'Flange 1 outside (mm)', 'l1', 50, 1, 1), inp('שפה 2 מבחוץ (מ"מ)', 'Flange 2 outside (mm)', 'l2', 30, 1, 1),
         selbox('שיטה', 'Method', 'meth', [('air', T('כיפוף באוויר', 'Air bending')), ('bot', T('כיפוף עד התחתית', 'Bottoming')), ('coin', T('הטבעה (⁦coining⁩)', 'Coining'))], 'air'),
         selbox('חומר', 'Material', 'mat', [('soft', T('רך (אלומיניום)', 'soft (aluminium)')), ('med', T('בינוני (פלדה)', 'medium (steel)')), ('hard', T('קשה (נירוסטה)', 'hard (stainless)'))], 'med'),
         inp('⁦K⁩ ידני (ריק = מהטבלה)', 'Manual K (blank = table)', 'km', '', 0.01, 0)],
        src('הנוסחה ל-⁦BA⁩ לפי ' + a(SW_K, 'SOLIDWORKS') + '; טבלת ⁦K⁩, ניכוי הכיפוף ⁦BD⁩ ושיטות הכיפוף לפי ' + a(METU, 'METU') + '; מרחק הנסיגה החיצוני ⁦OSSB⁩ לפי ' + a(ADSK_BEND, 'Autodesk, bend calculations') + '. אורך הפריסה הוא סכום השפות פחות ⁦BD⁩.',
            'the BA formula per ' + a(SW_K, 'SOLIDWORKS') + '; K table, bend deduction BD and bending methods per ' + a(METU, 'METU') + '; outside setback OSSB per ' + a(ADSK_BEND, 'Autodesk, bend calculations') + '. The flat length is the sum of the flanges minus BD.')))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


CSS16 = '''<style>
.p16-dim{stroke:var(--text);stroke-width:1}.p16-dimh{fill:var(--text)}.p16-lead{stroke:var(--muted);stroke-width:.9}
.p16-arr{stroke:var(--blue);stroke-width:2}.p16-arrh{fill:var(--blue)}.p16-arrr{stroke:var(--red);stroke-width:1.6}.p16-arrrh{fill:var(--red)}
.p16-hole{fill:var(--card);stroke:var(--muted);stroke-width:1}.p16-pocket{fill:var(--card);stroke:var(--text);stroke-width:1.2}
.p16-tool{fill:#8b98a9;fill-opacity:.55;stroke:var(--text);stroke-width:1}.p16-dot{fill:var(--text)}.p16-bad{fill:var(--red)}
.p16-mate{fill:var(--blue);fill-opacity:.25;stroke:var(--blue);stroke-width:1.2}.p16-ref{stroke:var(--muted);stroke-width:.9;stroke-dasharray:4 3}.p16-ang{fill:none;stroke:var(--blue);stroke-width:1.4}
.p16-chips{fill:var(--orange);fill-opacity:.3;stroke:var(--orange);stroke-width:1;stroke-dasharray:3 2}
.p16-raw{fill:#b08a5a;fill-opacity:.45;stroke:var(--text);stroke-width:1}.p16-ct{fill:none;stroke:var(--orange);stroke-width:1.2;stroke-dasharray:4 3}
.dg .p16-form{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;font-weight:700;fill:var(--orange)}.dg-mini .p16-ft{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;font-weight:700;fill:var(--text)}
.p16-fillin{fill:var(--green);fill-opacity:.35;stroke:var(--green);stroke-width:1}
.p16-pin{fill:#8b98a9;stroke:var(--text);stroke-width:1.2}.p16-key{fill:var(--orange);fill-opacity:.6;stroke:var(--text);stroke-width:1}
.p16-bolt{fill:#6e7b8c;stroke:var(--text);stroke-width:1}.p16-socket{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.p16-swing{fill:none;stroke:var(--blue);stroke-width:1.2;stroke-dasharray:5 3}
.p16-neutral{fill:none;stroke:var(--red);stroke-width:1.8;stroke-dasharray:6 3}.p16-neutral2{stroke:var(--red);stroke-width:1.2;stroke-dasharray:6 3}.dg .p16-tn{fill:var(--red);font-weight:700;font-size:11px}
</style>'''


def pages():
    return [('dfm', '<button class="dfm-tab active" onclick="showDfm(\'principles\',this)">', '<div id="dfm-principles" class="dfm-sec active">', 'dfm',
             lambda: '<button class="dfm-tab" onclick="showDfm(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), dfm_tab)]
