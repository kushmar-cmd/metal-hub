"""Batch 29: GD&T (gdt.html, tab "figs"). RFS against MMC and unilateral/bilateral tolerances go into batch 3's GD&T tab
through GD_EXTRA_FIGS2, after batch 15's cards. No calculators."""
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
def arrow(x1, y1, x2, y2, cls='p29-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p29-lead')
def inp(he, en, key, val, step='any', mn=None):
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, (' min="%s"' % mn if mn is not None else ''))
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def WL(url, name): return a(url, T('ויקיפדיה, ⁦%s⁩' % name, 'Wikipedia, %s' % name))




GSL = 'https://docs.google.com/presentation/d/1e5j-7yq7cHIX9qmkHsP-pK-xVG9fg6ca/htmlpresent'
MH31 = 'https://online.flippingbook.com/view/954192180/694/'
QMAG = 'https://www.qualitymag.com/articles/96941-geometric-dimensioning-and-tolerancing'
MDBT = 'https://machinedesign.com/cad-cam-software/article/55281116/ensuring-parts-fit-using-bonus-tolerance-to-your-advantage'
ZW = 'https://www.zwsoft.com/blog/dimensional-tolerance'
WTCS = 'https://wtcs.pressbooks.pub/blueprintreading/?p=315'
MHMW = 'https://www.globalspec.com/reference/69809/203279/chapter-5-modern-engineering-drawing-practices'
WEV_H7 = 'https://www.wevolver.com/article/h7-tolerance-explained-iso-286-hole-tolerance-charts'


def possym(x, y, r=5):
    return circ(x, y, r, 'p29-sym') + line(x - r - 3, y, x + r + 3, y, 'p29-symc') + line(x, y - r - 3, x, y + r + 3, 'p29-symc')


def fcf(x, y, tol, mmc):
    w = [26, 70 if mmc else 52, 22, 22]
    s, cx = '', x
    for wi in w:
        s += rect(cx, y, wi, 22, 'p29-fcf')
        cx += wi
    s += possym(x + 13, y + 11)
    s += txt(x + 26 + w[1] / 2, y + 16, '⌀' + tol + (' Ⓜ' if mmc else ''), 'p29-fcft')
    s += txt(x + 26 + w[1] + 11, y + 16, 'A', 'p29-fcft') + txt(x + 26 + w[1] + 33, y + 16, 'B', 'p29-fcft')
    return s


def rfs_fig():
    s = svg_open(440, 300, 'rfs', T('סבולת מיקום בלי תלות בגודל מול מצב חומר מרבי', 'Position tolerance RFS against MMC'))
    s += fcf(30, 14, '0.2', False) + txt(30, 52, T('בלי סימן: אין בונוס', 'no modifier: RFS, no bonus'), 'p29-rfsl', 'start')
    s += fcf(250, 14, '0.2', True) + txt(250, 52, T('עם ⁦Ⓜ⁩: בונוס', 'with Ⓜ: bonus'), 'p29-mmcl', 'start')
    gx0, gx1, gy0, gy1 = 70, 410, 256, 80
    X = lambda d: gx0 + (d - 10.0) / 0.2 * (gx1 - gx0)
    Y = lambda t: gy0 - t / 0.45 * (gy0 - gy1)
    for t in (0.1, 0.2, 0.3, 0.4):
        s += line(gx0, Y(t), gx1, Y(t), 'dg-grid') + txt(gx0 - 6, Y(t) + 4, f(t), 'dg-ax', 'end')
    for d in (10.0, 10.05, 10.1, 10.15, 10.2):
        s += txt(X(d), gy0 + 16, '%.2f' % d, 'dg-ax')
    s += line(gx0, gy0, gx1, gy0, 'p29-ax') + line(gx0, gy0, gx0, gy1, 'p29-ax')
    s += line(X(10.0), Y(0.2), X(10.2), Y(0.2), 'p29-rfs')
    s += line(X(10.0), Y(0.2), X(10.2), Y(0.4), 'p29-mmc')
    d = 10.12
    s += line(X(d), gy0, X(d), Y(0.2 + d - 10.0), 'p29-guide')
    s += circ(X(d), Y(0.2), 4, 'p29-ptr') + circ(X(d), Y(0.2 + (d - 10.0)), 4, 'p29-ptm')
    s += txt(X(d) - 8, Y(0.2) + 16, '0.20', 'p29-rfsl', 'end') + txt(X(d) - 8, Y(0.32) - 6, '0.32', 'p29-mmcl', 'end')
    s += txt((gx0 + gx1) / 2, gy0 + 34, T('קוטר החור שנמדד (מ"מ)', 'Measured hole size (mm)'), 'dg-ax')
    s += txt(gx0 + 4, gy1 - 6, T('סבולת מיקום מותרת', 'allowed position tolerance'), 'dg-ax', 'start')
    return s + '</svg>'


def band_fig():
    s = svg_open(440, 270, 'ubt', T('סובלנות דו-צדדית וחד-צדדית', 'Bilateral and unilateral tolerances'))
    x0, x1 = 120, 420
    X = lambda v: x0 + (v - 29.7) / 0.6 * (x1 - x0)
    rows = [('30 ±0.1', 29.9, 30.1, T('דו-צדדית שווה', 'equal bilateral'), 'p29-b1'),
            ('30 +0.1/−0.2', 29.8, 30.1, T('דו-צדדית לא שווה', 'unequal bilateral'), 'p29-b2'),
            ('30 +0.2/0', 30.0, 30.2, T('חד-צדדית', 'unilateral'), 'p29-b3'),
            ('30 0/−0.2', 29.8, 30.0, T('חד-צדדית', 'unilateral'), 'p29-b3')]
    yt, dy = 40, 50
    for v in (29.7, 29.8, 29.9, 30.0, 30.1, 30.2, 30.3):
        s += line(X(v), yt - 8, X(v), yt + dy * 4 - 14, 'dg-grid') + txt(X(v), yt + dy * 4 + 2, '%.1f' % v, 'dg-ax')
    s += line(X(30.0), yt - 14, X(30.0), yt + dy * 4 - 10, 'p29-nom') + txt(X(30.0), yt - 18, T('נומינלי', 'nominal'), 'dg-ax')
    for i, (lab, lo, hi, kind, cls) in enumerate(rows):
        y = yt + i * dy
        s += rect(X(lo), y, X(hi) - X(lo), 18, cls, 3)
        s += circ(X((lo + hi) / 2), y + 9, 3.5, 'p29-mid')
        s += txt(x0 - 10, y + 13, lab, 'p29-lab', 'end')
        s += txt(x0 - 10, y + 30, kind, 'dg-ax', 'end')
    s += circ(x0 + 6, yt + dy * 4 + 22, 3.5, 'p29-mid') + txt(x0 + 14, yt + dy * 4 + 26, T('נקודה: אמצע הטווח', 'dot: middle of the band'), 'dg-ax', 'start')
    return s + '</svg>'


def gd_extra_figs2():
    h = [card(T('ללא תלות בגודל (⁦RFS⁩) מול ⁦MMC⁩', 'Regardless of feature size (RFS) against MMC'), rfs_fig() +
        p('לפי כלל 2 ב-⁦ASME Y14.5-2018⁩, כשאין במסגרת סימן ⁦Ⓜ⁩ או ⁦Ⓛ⁩, הסבולת היא <b>ללא תלות בגודל</b>: אותה סבולת בכל גודל שהאלמנט יוצא בתוך גבולות המידה. לכן כבר לא מסמנים ⁦RFS⁩, והסימן ⁦Ⓢ⁩ לא קיים יותר בתקן. כדי לקבל <b>בונוס</b> צריך לבקש אותו במפורש עם ⁦Ⓜ⁩: הבונוס שווה להתרחקות החור ממצב החומר המרבי. בשרטוט, חור ⁦⌀10 +0.2/0⁩ שנמדד ⁦⌀10.12⁩ מקבל ⁦⌀0.20⁩ בלי סימן ו-⁦⌀0.32⁩ עם ⁦Ⓜ⁩.',
          'Under Rule #2 of ASME Y14.5-2018, when the frame has no Ⓜ or Ⓛ, the tolerance applies <b>regardless of feature size</b>: the same tolerance at any size the feature comes out within its size limits. So RFS is no longer marked, and the Ⓢ symbol is no longer in the standard. To get a <b>bonus</b> you have to ask for it with Ⓜ: the bonus equals the hole\'s departure from MMC. In the figure, a ⌀10 +0.2/0 hole measured at ⌀10.12 gets ⌀0.20 with no modifier and ⌀0.32 with Ⓜ.') +
        src('כלל 2 ו-⁦RFS⁩ כברירת מחדל לפי ' + a(GSL, 'מצגת על ⁦ASME Y14.5-2018⁩ סעיף ⁦5.9.1⁩') + '; ⁦Ⓢ⁩ כבר לא נתמך לפי ' + a(MH31, "Machinery's Handbook, 31st ed.") + '; בונוס רק עם ⁦Ⓜ⁩ או ⁦Ⓛ⁩ לפי ' + a(QMAG, 'Quality Magazine') + '; חישוב הבונוס לפי ' + a(MDBT, 'Machine Design') + '. החור והסבולת לדוגמה, כמו בדוגמה הפתורה למטה.',
            'Rule #2 and RFS as the default per ' + a(GSL, 'ASME Y14.5-2018, 5.9.1 (slides)') + '; Ⓢ no longer supported per ' + a(MH31, "Machinery's Handbook, 31st ed.") + '; bonus only with Ⓜ or Ⓛ per ' + a(QMAG, 'Quality Magazine') + '; the bonus calculation per ' + a(MDBT, 'Machine Design') + '. The hole and tolerance are examples, as in the worked example below.')),
         card(T('סובלנות חד-צדדית ודו-צדדית', 'Unilateral and bilateral tolerances'), band_fig() +
        p('<b>סובלנות דו-צדדית</b> מאפשרת סטייה לשני הכיוונים מהמידה הנומינלית, ויכולה להיות שווה (⁦±0.1⁩) או לא שווה (⁦+0.1/−0.2⁩). <b>סובלנות חד-צדדית</b> מאפשרת סטייה לכיוון אחד בלבד (⁦+0.2/0⁩). שתיהן נותנות גבולות עליון ותחתון, כמו מידת גבולות ⁦30.0–30.2⁩. בחור ⁦H⁩ של ⁦ISO 286⁩ הסטייה התחתונה היא אפס, ולכן הוא חד-צדדי. אמצע הטווח לא תמיד נמצא על המידה הנומינלית, והנקודות בשרטוט מראות איפה הוא.',
          'A <b>bilateral tolerance</b> allows variation both ways from the nominal size, and can be equal (±0.1) or unequal (+0.1/−0.2). A <b>unilateral tolerance</b> allows variation in one direction only (+0.2/0). Both give an upper and a lower limit, like the limit dimension 30.0–30.2. An ISO 286 H hole has a zero lower deviation, so it is unilateral. The middle of the band is not always on the nominal size, and the dots in the figure show where it is.') +
        src('הגדרות ודוגמאות לפי ' + a(ZW, 'ZWSOFT') + ' ו-' + a(WTCS, 'WTCS, Blueprint Reading') + '; חד-צדדית ודו-צדדית לפי ' + a(MHMW, 'McGraw-Hill Machining and Metalworking Handbook') + '; ⁦H⁩ עם סטייה תחתונה אפס לפי ' + a(WEV_H7, 'Wevolver') + '. המידות לדוגמה.',
            'definitions and examples per ' + a(ZW, 'ZWSOFT') + ' and ' + a(WTCS, 'WTCS, Blueprint Reading') + '; unilateral and bilateral per ' + a(MHMW, 'McGraw-Hill Machining and Metalworking Handbook') + '; H with a zero lower deviation per ' + a(WEV_H7, 'Wevolver') + '. The sizes are examples.'))]
    return CSS29 + ''.join(h)


CSS29 = '''<style>
.p29-fcf{fill:var(--surface);stroke:var(--text);stroke-width:1.2}.dg .p29-fcft{font-size:12px;font-weight:700;fill:var(--text);text-anchor:middle}
.p29-sym{fill:none;stroke:var(--text);stroke-width:1.2}.p29-symc{stroke:var(--text);stroke-width:1.2}
.p29-ax{stroke:var(--muted);stroke-width:1}.p29-rfs{stroke:var(--blue);stroke-width:2.6}.p29-mmc{stroke:var(--orange);stroke-width:2.6}.p29-guide{stroke:var(--muted);stroke-width:.8;stroke-dasharray:4 3}
.p29-ptr{fill:var(--blue);stroke:var(--text);stroke-width:1}.p29-ptm{fill:var(--orange);stroke:var(--text);stroke-width:1}
.dg .p29-rfsl{font-size:11.5px;font-weight:700;fill:var(--blue)}.dg .p29-mmcl{font-size:11.5px;font-weight:700;fill:var(--orange)}
.p29-b1{fill:var(--blue);fill-opacity:.45;stroke:var(--blue);stroke-width:1.2}.p29-b2{fill:var(--orange);fill-opacity:.45;stroke:var(--orange);stroke-width:1.2}.p29-b3{fill:var(--green);fill-opacity:.4;stroke:var(--green);stroke-width:1.2}
.p29-nom{stroke:var(--text);stroke-width:1.4;stroke-dasharray:6 3}.p29-mid{fill:var(--text)}.dg .p29-lab{font-size:12px;font-weight:700;fill:var(--text)}
</style>'''
