"""Batch 22: tolerances and fits (tol.html). Cards go into batch 2 tol figs tab through TOL_EXTRA_FIGS.
Calculations in figs.js: CALC["hf-ex"], "it-ex", "iso2768-ex", "shrink-ex"."""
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
def arrow(x1, y1, x2, y2, cls='p22-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p22-lead')
def inp(he, en, key, val, step='any', mn=None):
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, (' min="%s"' % mn if mn is not None else ''))
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def WL(url, name): return a(url, T('ויקיפדיה, ⁦%s⁩' % name, 'Wikipedia, %s' % name))




SB = 'https://simplybearings.co.uk/shop/Info-Pages-ISO-Limits/c4746_4779/index.html'
SCR = 'https://www.scribd.com/document/56167012/Tolerance-Chart'
WEV_H7 = 'https://www.wevolver.com/article/h7-tolerance-explained-iso-286-hole-tolerance-charts'
EE_IT = 'https://engineersedge.com/mechanical,045tolerances/formulas_international_tolerance_it_grades__15523.htm'
FIRG = 'https://www.firgelliauto.com/blogs/engineering-calculators/shaft-hole-fit-calculator-iso-286'
SCR_IT = 'https://www.scribd.com/doc/259266981/bantu-Uts-Gambar'
EE_2768 = 'https://ns1.engineersedge.com/mechanical,045tolerances/general_iso_tolerance_.htm'
AMES_2768 = 'https://amesweb.info/fits-tolerances/iso-2768-linear-dimensions-tolerances.aspx'
NIST = 'https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=821115'
PTC = 'https://support.ptc.com/help/creo/creo_pma/r9.0/usascii/model-based_definition/feature_descriptions.html'
KEY = 'https://www.keyence.com/ss/products/measure-sys/gd-and-t/basic/international.jsp'
GSPEC = 'https://www.globalspec.com/reference/43764/203279/chapter-10-envelope-requirement'
ETB_SHR = 'https://engineeringtoolbox.com/assembly-shrink-fits-d_951.html'
ADSK = 'https://help.autodesk.com/cloudhelp/2026/ENU/Inventor-Help/files/GUID-6411393F-5391-467D-8234-D14DD8B5348C.htm'
ETB_PIPE = 'https://engineeringtoolbox.com/pipes-temperature-expansion-coefficients-d_48.html'


def zone(x, w, up, lo, Y, cls, name):
    return rect(x, Y(up), w, (up - lo) * (Y(0) - Y(1)), cls) + txt(x + w / 2, Y(up) - 5, name, 'dg-name')


# ---------------------------------------------------------------- figures
def basis_fig():
    s = svg_open(440, 270, 'bas', T('שיטת בסיס-חור ושיטת בסיס-ציר, קוטר 40', 'Hole basis and shaft basis, Ø40'))
    y0 = 140; k = 1.45
    Y = lambda um: y0 - um * k
    for x0, x1 in ((10, 215), (225, 430)):
        s += line(x0, y0, x1, y0, 'p22-zero')
    s += txt(112, 20, T('בסיס-חור: החור ⁦H7⁩ קבוע', 'Hole basis: H7 is fixed'), 'dg-lab')
    s += txt(328, 20, T('בסיס-ציר: הציר ⁦h6⁩ קבוע', 'Shaft basis: h6 is fixed'), 'dg-lab')
    s += zone(22, 30, 25, 0, Y, 'p22-hole p22-fixed', 'H7')
    for i, (n, u, l) in enumerate((('f6', -25, -41), ('h6', 0, -16), ('k6', 18, 2), ('p6', 42, 26))):
        s += zone(64 + i * 37, 26, u, l, Y, 'p22-shaft', n)
    s += zone(237, 30, 0, -16, Y, 'p22-shaft p22-fixed', 'h6')
    for i, (n, u, l) in enumerate((('F7', 50, 25), ('H7', 25, 0), ('K7', 7, -18), ('P7', -17, -42))):
        s += zone(279 + i * 37, 26, u, l, Y, 'p22-hole', n)
    s += txt(220, 230, T('כחול: חור, כתום: ציר. ⁦f6⁩ ו-⁦F7⁩ מרווח, ⁦k6⁩ ו-⁦K7⁩ מעבר, ⁦p6⁩ ו-⁦P7⁩ לחץ.', 'Blue hole, orange shaft. f/F clearance, k/K transition, p/P press.'), 'dg-ax')
    s += txt(220, 248, T('הקו האופקי הוא קו האפס, Ø40. גובה כל מלבן = הסובלנות.', 'The horizontal line is the zero line, Ø40. Each band\'s height is the tolerance.'), 'dg-ax')
    return s + '</svg>'


def hf_fig():
    s = svg_open(440, 230, 'hf', T('כוננות ⁦H7/f6⁩ בקוטר 25', 'H7/f6 fit at Ø25'))
    y0 = 100; k = 3
    Y = lambda um: y0 - um * k
    s += line(20, y0, 420, y0, 'p22-zero') + txt(24, y0 - 6, T('קו האפס Ø25', 'zero line Ø25'), 'dg-ax', 'start')
    s += zone(120, 70, 21, 0, Y, 'p22-hole', 'H7') + txt(196, Y(21) + 4, '+21', 'dg-ax', 'start') + txt(196, Y(0) + 12, '0', 'dg-ax', 'start')
    s += zone(250, 70, -20, -33, Y, 'p22-shaft', 'f6') + txt(326, Y(-20) + 4, '−20', 'dg-ax', 'start') + txt(326, Y(-33) + 4, '−33', 'dg-ax', 'start')
    s += line(222, Y(0), 222, Y(-20), 'p22-dim') + head(222, Y(-20), math.pi / 2, 'p22-dimh') + head(222, Y(0), -math.pi / 2, 'p22-dimh')
    s += txt(214, Y(-10) + 4, T('מזערי ⁦20⁩', 'min 20'), 'dg-name', 'end')
    s += line(390, Y(21), 390, Y(-33), 'p22-dim') + head(390, Y(-33), math.pi / 2, 'p22-dimh') + head(390, Y(21), -math.pi / 2, 'p22-dimh')
    s += line(190, Y(21), 394, Y(21), 'p22-ext') + line(320, Y(-33), 394, Y(-33), 'p22-ext')
    s += txt(384, Y(-6) + 4, T('מרבי ⁦54⁩', 'max 54'), 'dg-name', 'end')
    s += txt(220, 222, T('תמיד יש מרווח: בין ⁦20⁩ ל-⁦54⁩ מיקרומטר', 'There is always a gap: 20 to 54 µm'), 'dg-lab')
    return s + '</svg>'


def fos_fig():
    s = svg_open(440, 200, 'fos', T('גדלים מקומיים בפועל של פין', 'Actual local sizes of a pin'))
    s += path('M40,72 C100,66 160,78 220,70 C280,63 340,76 400,72 L400,138 C340,134 280,145 220,140 C160,135 100,142 40,138 Z', 'p22-part')
    for x, y1, y2, v in ((90, 68, 140, '19.98'), (220, 70, 140, '20.01'), (340, 73, 137, '19.99')):
        s += line(x, y1 + 2, x, y2 - 2, 'p22-dim') + head(x, y1 + 2, -math.pi / 2, 'p22-dimh') + head(x, y2 - 2, math.pi / 2, 'p22-dimh')
        s += rect(x - 26, 96, 52, 16, 'p22-tag', 3) + txt(x, 108, v, 'dg-lab p22-on')
    s += txt(220, 40, T('Ø20: כל מדידה בין שתי נקודות נגדיות היא גודל מקומי', 'Ø20: each two-point measurement is a local size'), 'dg-lab')
    s += txt(220, 168, T('הערכים הם ערכי הדגמה. הצורה מוגזמת.', 'Demo values. The shape is exaggerated.'), 'dg-ax')
    return s + '</svg>'


def fos_minis():
    cyl = mini(120, 70, rect(20, 20, 80, 30, 'p22-part', 4) + line(60, 16, 60, 54, 'p22-dim') + head(60, 18, -math.pi / 2, 'p22-dimh') + head(60, 52, math.pi / 2, 'p22-dimh'))
    slab = mini(120, 70, rect(30, 10, 60, 14, 'p22-part') + rect(30, 46, 60, 14, 'p22-part') + line(60, 26, 60, 44, 'p22-dim') + head(60, 26, -math.pi / 2, 'p22-dimh') + head(60, 44, math.pi / 2, 'p22-dimh'))
    sph = mini(120, 70, circ(60, 35, 26, 'p22-part') + line(34, 35, 86, 35, 'p22-dim') + head(36, 35, math.pi, 'p22-dimh') + head(84, 35, 0, 'p22-dimh'))
    pln = mini(120, 70, rect(14, 40, 92, 18, 'p22-part') + line(14, 40, 106, 40, 'p22-bad'))
    return grid([(cyl, T('גליל: כן', 'Cylinder: yes'), T('ציר או חור. גודל = קוטר.', 'A shaft or hole. Size = diameter.')),
                 (slab, T('שני מישורים נגדיים: כן', 'Two opposed planes: yes'), T('חריץ או לשונית. גודל = רוחב.', 'A slot or tab. Size = width.')),
                 (sph, T('כדור: כן', 'Sphere: yes'), T('גודל = קוטר.', 'Size = diameter.')),
                 (pln, T('מישור בודד: לא', 'A single plane: no'), T('אין לו נקודות נגדיות, ולכן אין לו גודל.', 'It has no opposed points, so it has no size.'))])


def ind_fig():
    s = svg_open(440, 250, 'ind', T('עקרון העצמאות מול עקרון המעטפת', 'Independence against the envelope'))
    def pin(x0, dy):
        top = 'M%d,%d Q%d,%d %d,%d' % (x0, 110 + dy, x0 + 90, 82 + dy, x0 + 180, 110 + dy)
        bot = 'Q%d,%d %d,%d' % (x0 + 90, 120 + dy, x0, 146 + dy)
        return path(top + ' L%d,%d ' % (x0 + 180, 146 + dy) + bot + ' Z', 'p22-part')
    s += pin(20, 0) + pin(240, 0)
    s += rect(236, 92, 188, 58, 'p22-env')
    s += circ(330, 94, 12, 'p22-badc')
    s += txt(110, 40, T('לפי ⁦ISO 8015⁩ (ברירת מחדל)', 'ISO 8015 (default)'), 'dg-lab')
    s += txt(330, 40, T('עם ⁦Ⓔ⁩ או ⁦Rule #1⁩ של ⁦ASME⁩', 'With Ⓔ or ASME Rule #1'), 'dg-lab')
    s += txt(330, 74, T('מעטפת מושלמת Ø20.0', 'perfect envelope Ø20.0'), 'dg-ax')
    s += txt(110, 180, T('כל הגדלים המקומיים בגבולות: תקין', 'All local sizes within limits: accepted'), 'dg-name p22-ok')
    s += txt(330, 180, T('הפין לא נכנס למעטפת: נפסל', 'Does not fit the envelope: rejected'), 'dg-name p22-no')
    s += txt(220, 214, T('פין עקום בקוטר ⁦20⁩. הגדלים המקומיים בין ⁦19.9⁩ ל-⁦20.0⁩.', 'A bent Ø20 pin. Local sizes between 19.9 and 20.0.'), 'dg-ax')
    s += txt(220, 232, T('העקמומיות מוגזמת לצורך ההמחשה.', 'The bend is exaggerated for clarity.'), 'dg-ax')
    return s + '</svg>'


def shrink_fig():
    s = svg_open(440, 230, 'shr', T('כוננות כיווץ: חימום, הכנסה וקירור', 'Shrink fit: heat, insert, cool'))
    for cx, hot, rb, rs, lab in ((75, True, 36, None, T('1. מחממים את הרכזת', '1. Heat the hub')),
                                 (220, True, 36, 33, T('2. מכניסים את הציר', '2. Insert the shaft')),
                                 (365, False, 32, 33, T('3. מתקררת: לחץ', '3. It cools: pressure'))):
        s += ring(cx, 100, 60, rb, 'p22-hot' if hot else 'p22-hub')
        if rs:
            s += circ(cx, 100, rs if hot else rb, 'p22-shaftc')
        if hot and rs is None:
            s += circ(cx, 100, 32, 'p22-orig')
            for ang in (0, math.pi / 2, math.pi, 3 * math.pi / 2):
                s += arrow(cx + 20 * math.cos(ang), 100 + 20 * math.sin(ang), cx + 31 * math.cos(ang), 100 + 31 * math.sin(ang), 'p22-arr', 5)
        if not hot:
            s += circ(cx, 100, 32.5, 'p22-iface')
            for ang in (math.pi / 4, 3 * math.pi / 4, 5 * math.pi / 4, 7 * math.pi / 4):
                s += arrow(cx + 48 * math.cos(ang), 100 + 48 * math.sin(ang), cx + 37 * math.cos(ang), 100 + 37 * math.sin(ang), 'p22-arrp', 5)
        s += txt(cx, 186, lab, 'dg-lab')
    s += txt(220, 214, T('קו מקווקו: הקדח לפני החימום. הפער בשלב ⁦2⁩ הוא מרווח ההרכבה.', 'Dashed: the bore before heating. The gap in step 2 is the assembly clearance.'), 'dg-ax')
    return s + '</svg>'


def ring(cx, cy, ro, ri, cls):
    return path('M%s,%s A%s,%s 0 1,0 %s,%s A%s,%s 0 1,0 %s,%s Z M%s,%s A%s,%s 0 1,1 %s,%s A%s,%s 0 1,1 %s,%s Z' % (
        f(cx + ro), f(cy), f(ro), f(ro), f(cx - ro), f(cy), f(ro), f(ro), f(cx + ro), f(cy), f(cx + ri), f(cy), f(ri), f(ri), f(cx - ri), f(cy), f(ri), f(ri), f(cx + ri), f(cy)), cls)


def ex_open(key, he, en):
    return '<div class="machine-card" data-fig="%s"><div class="mc-title" style="color:var(--orange)">%s</div>' % (key, T(he, en))


# ---------------------------------------------------------------- cards
def tol_extra_figs():
    h = [CSS22]
    h.append(card(T('שיטת בסיס-חור ושיטת בסיס-ציר', 'Hole basis and shaft basis systems'), basis_fig() +
        p('ב<b>שיטת בסיס-חור</b> החור הוא ⁦H⁩, עם סטייה תחתונה אפס, ובוחרים את הכוננות לפי האות של הציר. ב<b>שיטת בסיס-ציר</b> ההפך: הציר הוא ⁦h⁩, עם סטייה עליונה אפס, והכוננות נקבעת לפי האות של החור. עם אותם מספרים מקבלים אותה כוננות: ⁦H7/f6⁩ ו-⁦F7/h6⁩ נותנים שתיהן מרווח של ⁦25⁩ עד ⁦66⁩ מיקרומטר בקוטר ⁦40⁩.',
          'In the <b>hole basis system</b> the hole is H, with a zero lower deviation, and the fit is chosen by the shaft letter. In the <b>shaft basis system</b> it is the other way round: the shaft is h, with a zero upper deviation, and the hole letter sets the fit. The same numbers give the same fit: H7/f6 and F7/h6 both give a 25 to 66 µm clearance at Ø40.') +
        src('⁦H7⁩, ⁦F7⁩, ⁦K7⁩, ⁦P7⁩, ⁦f6⁩, ⁦h6⁩ בתחום ⁦30–40⁩ לפי ' + a(SB, 'Simply Bearings, ISO 286') + '; ⁦k6⁩ ו-⁦p6⁩ לפי ' + a(SCR, T('טבלת סובלנויות (סקריבד)', 'Tolerance Chart (Scribd)')) + '; ⁦H⁩ עם סטייה תחתונה אפס וכוננות לפי אות הציר לפי ' + a(WEV_H7, 'Wevolver') + '.',
            'H7, F7, K7, P7, f6, h6 in the 30–40 band per ' + a(SB, 'Simply Bearings, ISO 286') + '; k6 and p6 per ' + a(SCR, 'Tolerance Chart (Scribd)') + '; H with a zero lower deviation and the fit set by the shaft letter per ' + a(WEV_H7, 'Wevolver') + '.')))
    h.append(card(T('כוננות ⁦H7/f6⁩', 'H7/f6 running fit'), hf_fig() +
        p('כוננות חופשית: הציר תמיד קטן מהחור, ולכן הוא מסתובב או מחליק בתוכו. בקוטר ⁦25⁩ החור ⁦H7⁩ הוא ⁦0⁩ עד ⁦+21⁩ מיקרומטר והציר ⁦f6⁩ הוא ⁦−20⁩ עד ⁦−33⁩. לכן המרווח הקטן ביותר הוא ⁦20⁩ מיקרומטר והגדול ביותר ⁦54⁩ מיקרומטר.',
          'A clearance fit: the shaft is always smaller than the hole, so it turns or slides in it. At Ø25 the H7 hole is 0 to +21 µm and the f6 shaft is −20 to −33. The smallest clearance is 0 − (−20) = 20 and the largest 21 − (−33) = 54 µm.') +
        src('הסטיות בתחום ⁦18–30⁩ לפי ' + a(SB, 'Simply Bearings, ISO 286') + '; מרווח מרבי ומזערי לפי ' + a(FIRG, 'FIRGELLI') + '.', 'deviations in the 18–30 band per ' + a(SB, 'Simply Bearings, ISO 286') + '; maximum and minimum clearance per ' + a(FIRG, 'FIRGELLI') + '.')))
    h.append(ex_open('hf-ex', 'דוגמה פתורה: כוננות ⁦H7/f6⁩', 'Worked example: H7/f6 fit') +
             p('בוחרים תחום קטרים ומכניסים קוטר נומינלי, ומקבלים את גבולות החור והציר ואת המרווח הקטן והגדול.', 'Pick a size band and enter a nominal size to get the hole and shaft limits and the smallest and largest clearance.') +
             '<div class="ex-in">' + selbox('תחום קטרים (מ"מ)', 'Size band (mm)', 'b', [('10', '10–18'), ('18', '18–30'), ('30', '30–40'), ('50', '50–65')], '18') + inp('קוטר נומינלי (מ"מ)', 'Nominal size (mm)', 'd', '25', 'any', '0') + '</div><div data-ex="out" aria-live="polite"></div>' +
             src('הסטיות לפי ' + a(SB, 'Simply Bearings, ISO 286') + '. בתחום ⁦30–40⁩ הקוטר ⁦40⁩ עצמו כלול.', 'deviations per ' + a(SB, 'Simply Bearings, ISO 286') + '. The 30–40 band includes 40 itself.') + '</div>')
    h.append(ex_open('it-ex', 'דוגמה פתורה: דרגת סובלנות ⁦IT⁩ מהנוסחה', 'Worked example: an IT grade from the formula') +
             p('ב-⁦ISO 286⁩ רוחב הסובלנות בדרגות ⁦IT5⁩ ומעלה, עד ⁦500⁩ מ"מ, הוא כפולה של יחידת הסובלנות ⁦i⁩, שתלויה בממוצע ההנדסי ⁦D⁩ של תחום הקטרים. כך רואים למה הסובלנות גדלה עם הקוטר.',
               'In ISO 286 the tolerance width of grades IT5 and up, to 500 mm, is a multiple of the tolerance unit i, which depends on the geometric mean D of the size band. This shows why the tolerance grows with diameter.') +
             '<div class="ex-in">' + selbox('תחום קטרים (מ"מ)', 'Size band (mm)', 'b', [(v, v.replace('-', '–')) for v in ('3-6', '6-10', '10-18', '18-30', '30-50', '50-80', '80-120', '120-180', '180-250', '250-315', '315-400', '400-500')], '30-50') +
             selbox('דרגה', 'Grade', 'g', [(str(n), 'IT%d' % n) for n in range(5, 12)], '7') + '</div><div data-ex="out" aria-live="polite"></div>' +
             src('הנוסחה ⁦i = 0.45·∛D + 0.001·D⁩ ו-⁦D = √(D1·D2)⁩ לפי ' + a(EE_IT, 'Engineers Edge, ISO 286') + '; הכפולות ⁦7i⁩ עד ⁦100i⁩ לפי ' + a(SCR_IT, T('טבלה ⁦15.1A⁩ (סקריבד)', 'Table 15.1A (Scribd)')) + ' ו-' + a(FIRG, 'FIRGELLI') + '. הטבלאות בתקן מעגלות את התוצאה.',
                 'the formula i = 0.45·∛D + 0.001·D and D = √(D1·D2) per ' + a(EE_IT, 'Engineers Edge, ISO 286') + '; the multiples 7i to 100i per ' + a(SCR_IT, 'Table 15.1A (Scribd)') + ' and ' + a(FIRG, 'FIRGELLI') + '. The tables in the standard round the result.') + '</div>')
    h.append(ex_open('iso2768-ex', 'דוגמה פתורה: סובלנות כללית ⁦ISO 2768-1⁩', 'Worked example: ISO 2768-1 general tolerance') +
             p('מידה בלי סובלנות ליד המספר מקבלת את הסובלנות הכללית שרשומה ליד טבלת השרטוט, למשל ⁦ISO 2768-m⁩. מכניסים מידה ובוחרים מחלקה.',
               'A dimension with no tolerance next to it gets the general tolerance noted by the title block, for example ISO 2768-m. Enter a size and pick a class.') +
             '<div class="ex-in">' + inp('מידה נומינלית (מ"מ)', 'Nominal size (mm)', 'L', '85', 'any', '0.5') + selbox('מחלקה', 'Class', 'c', [('f', T('f עדין', 'f fine')), ('m', T('m בינוני', 'm medium')), ('c', T('c גס', 'c coarse')), ('v', T('v גס מאוד', 'v very coarse'))], 'm') +
             '</div><div data-ex="out" aria-live="polite"></div>' +
             src('טבלת המידות הקוויות לפי ' + a(EE_2768, 'Engineers Edge, ISO 2768') + ' ו-' + a(AMES_2768, 'AmesWeb') + '; הרישום ליד טבלת השרטוט לפי ' + a(AMES_2768, 'AmesWeb') + '. לא כולל קצוות שבורים וזוויות.',
                 'the linear dimensions table per ' + a(EE_2768, 'Engineers Edge, ISO 2768') + ' and ' + a(AMES_2768, 'AmesWeb') + '; the note by the title block per ' + a(AMES_2768, 'AmesWeb') + '. Broken edges and angles are not included.') + '</div>')
    h.append(card(T('מאפיין גודל וגודל בפועל', 'Feature of size and actual size'), fos_fig() + fos_minis() +
        p('<b>מאפיין גודל</b> הוא מאפיין שיש לו מידת גודל: קוטר של גליל או כדור, או רוחב בין שני מישורים מקבילים נגדיים. מישור בודד אינו מאפיין גודל, כי אין לו נקודות נגדיות. <b>הגודל בפועל</b> נמדד על החלק עצמו. מידה קווית בשרטוט שולטת רק בגדלים המקומיים, כלומר במדידות בין שתי נקודות.',
          'A <b>feature of size</b> is a feature with a size dimension: the diameter of a cylinder or sphere, or the width between two opposed parallel planes. A single plane is not a feature of size, because it has no opposed points. The <b>actual size</b> is measured on the part itself. A linear dimension on the drawing controls only the local sizes, that is, two-point measurements.') +
        src('ההגדרה לפי ' + a(NIST, 'NIST') + '; נקודות נגדיות לפי ' + a(PTC, T('PTC Creo, לפי ⁦ASME Y14.5-2018⁩', 'PTC Creo, per ASME Y14.5-2018')) + '; גודל מקומי בשתי נקודות לפי ' + a(KEY, 'Keyence') + '.',
            'definition per ' + a(NIST, 'NIST') + '; opposed points per ' + a(PTC, 'PTC Creo, per ASME Y14.5-2018') + '; two-point local size per ' + a(KEY, 'Keyence') + '.')))
    h.append(card(T('עקרון העצמאות ועקרון המעטפת', 'Independence principle and envelope'), ind_fig() +
        p('לפי <b>עקרון העצמאות</b> של ⁦ISO 8015⁩ כל סובלנות בשרטוט נבדקת לחוד, אלא אם צוין קשר ביניהן. סובלנות הגודל לא שולטת בצורה, ולכן פין עקום שכל הגדלים המקומיים שלו בגבולות עובר. ב-⁦ASME Y14.5⁩ ברירת המחדל הפוכה: <b>עקרון המעטפת</b> (⁦Rule #1⁩) דורש שהמאפיין ייכנס למעטפת של צורה מושלמת בגודל החומר המרבי. ב-⁦ISO⁩ מבקשים את המעטפת עם הסימן ⁦Ⓔ⁩ אחרי המידה.',
          'Under the <b>independence principle</b> of ISO 8015 every tolerance on the drawing is checked on its own unless a relationship is specified. The size tolerance does not control form, so a bent pin whose local sizes are all within limits passes. ASME Y14.5 has the opposite default: the <b>envelope principle</b> (Rule #1) requires the feature to fit an envelope of perfect form at maximum material size. In ISO the envelope is asked for with the symbol Ⓔ after the dimension.') +
        src('עקרון העצמאות ועקרון המעטפת לפי ' + a(KEY, 'Keyence') + '; הסימן ⁦Ⓔ⁩ והגדרת המעטפת לפי ' + a(GSPEC, 'GlobalSpec, Envelope Requirement') + '; מעטפת בצורה מושלמת ב-⁦MMC⁩ לפי ' + a(NIST, 'NIST') + '.',
            'independence and envelope per ' + a(KEY, 'Keyence') + '; the Ⓔ symbol and the envelope definition per ' + a(GSPEC, 'GlobalSpec, Envelope Requirement') + '; perfect form at MMC per ' + a(NIST, 'NIST') + '.')))
    h.append(card(T('כוננות כיווץ', 'Shrink fit'), shrink_fig() +
        p('בכוננות כיווץ הציר גדול מהקדח, ולכן לא נכנס בטמפרטורת החדר. מחממים את הרכזת עד שהקדח מתרחב יותר מהלחץ, מכניסים את הציר בלי כוח, והרכזת מתקררת ונצמדת אליו. אפשר גם לקרר את הציר.',
          'In a shrink fit the shaft is larger than the bore, so it will not go in at room temperature. The hub is heated until the bore expands more than the interference, the shaft goes in with no force, and the hub cools and grips it. The shaft can also be cooled instead.') +
        src('החימום והקירור לפי ' + a(ETB_SHR, 'Engineering ToolBox, Shrink-Fits') + ' ו-' + WL('https://www.Wikipedia.org/wiki/Press_fitting', 'Interference fit') + '.', 'heating and cooling per ' + a(ETB_SHR, 'Engineering ToolBox, Shrink-Fits') + ' and ' + WL('https://www.Wikipedia.org/wiki/Press_fitting', 'Interference fit') + '.')))
    h.append(ex_open('shrink-ex', 'דוגמה פתורה: טמפרטורת חימום לכוננות כיווץ', 'Worked example: heating temperature for a shrink fit') +
             p('מכניסים קוטר, לחץ מרבי ומרווח הרכבה, ומקבלים בכמה מעלות לחמם את הרכזת.', 'Enter the diameter, the largest interference and the assembly clearance to get how far to heat the hub.') +
             '<p class="dg-p" style="font-size:12px;color:var(--muted)">' + T('מרווח ההרכבה הוא ערך הדגמה. הלחץ ⁦42⁩ מיקרומטר הוא הלחץ המרבי של ⁦H7/p6⁩ בקוטר ⁦40⁩ מהטבלה בלשונית הזאת.', 'The assembly clearance is a demo value. The 42 µm interference is the largest of H7/p6 at Ø40, from the table in this tab.') + '</p>' +
             '<div class="ex-in">' + inp('קוטר הקדח (מ"מ)', 'Bore diameter (mm)', 'd', '40', 'any', '0') + inp('לחץ מרבי (מיקרומטר)', 'Largest interference (µm)', 'dl', '42', 'any', '0') +
             inp('מרווח הרכבה (מיקרומטר)', 'Assembly clearance (µm)', 'v', '40', 'any', '0') + selbox('חומר הרכזת', 'Hub material', 'm', [('st', T('פלדת פחמן', 'carbon steel')), ('al', T('אלומיניום', 'aluminium'))], 'st') +
             inp('טמפרטורת החדר (⁦°C⁩)', 'Room temperature (°C)', 't0', '20', 'any') + '</div><div data-ex="out" aria-live="polite"></div>' +
             src('⁦ΔT = δ / (α·d)⁩ לפי ' + a(ETB_SHR, 'Engineering ToolBox, Shrink-Fits') + '; מרווח ההרכבה כחלק מהחישוב לפי ' + a(ADSK, 'Autodesk Inventor, Press Fit') + '; ⁦α⁩ של פלדת פחמן ⁦11.7⁩ ושל אלומיניום ⁦23.1 × 10⁻⁶/°C⁩ לפי ' + a(ETB_PIPE, 'Engineering ToolBox') + '. בדקו שהטמפרטורה לא פוגעת בטיפול התרמי של החלק.',
                 'ΔT = δ / (α·d) per ' + a(ETB_SHR, 'Engineering ToolBox, Shrink-Fits') + '; the assembly clearance in the calculation per ' + a(ADSK, 'Autodesk Inventor, Press Fit') + '; α of carbon steel 11.7 and aluminium 23.1 × 10⁻⁶/°C per ' + a(ETB_PIPE, 'Engineering ToolBox') + '. Check that the temperature does not harm the part\'s heat treatment.') + '</div>')
    return ''.join(h)


CSS22 = '''<style>
.p22-zero{stroke:var(--text);stroke-width:1.2}.p22-dim{stroke:var(--text);stroke-width:1}.p22-dimh{fill:var(--text)}.p22-ext{stroke:var(--muted);stroke-width:.8;stroke-dasharray:3 2}
.p22-hole{fill:var(--blue);fill-opacity:.35;stroke:var(--blue);stroke-width:1.2}.p22-shaft{fill:var(--orange);fill-opacity:.35;stroke:var(--orange);stroke-width:1.2}.p22-fixed{stroke-width:2.6}
.p22-part{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2}.p22-tag{fill:#f4f6f8;stroke:var(--muted);stroke-width:.8}.dg .p22-on{fill:#1f2328}.p22-bad{stroke:var(--red);stroke-width:2.4}
.p22-env{fill:none;stroke:var(--red);stroke-width:1.6;stroke-dasharray:6 3}.p22-badc{fill:none;stroke:var(--red);stroke-width:2}.dg .p22-ok{fill:#2e9e5b}.dg .p22-no{fill:var(--red)}
.p22-hot{fill:#d9534f;fill-opacity:.55;stroke:var(--text);stroke-width:1.2;fill-rule:evenodd}.p22-hub{fill:#9aa7b6;stroke:var(--text);stroke-width:1.2;fill-rule:evenodd}
.p22-shaftc{fill:#c9cfd6;stroke:var(--text);stroke-width:1.2}.p22-orig{fill:none;stroke:var(--text);stroke-width:1;stroke-dasharray:4 3}.p22-iface{fill:none;stroke:var(--red);stroke-width:2.2}
.p22-arr{stroke:var(--text);stroke-width:1.4}.p22-arrh{fill:var(--text)}.p22-arrp{stroke:var(--red);stroke-width:1.6}.p22-arrph{fill:var(--red)}
</style>'''
