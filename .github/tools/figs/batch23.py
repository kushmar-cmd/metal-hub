"""Batch 23: surface texture (surface.html). Cards go into batch 2 surface figs tab through SRF_EXTRA_FIGS.
No calculators; the profile numbers are computed here from the drawn profiles."""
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
def arrow(x1, y1, x2, y2, cls='p23-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p23-lead')
def inp(he, en, key, val, step='any', mn=None):
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, (' min="%s"' % mn if mn is not None else ''))
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def WL(url, name): return a(url, T('ויקיפדיה, ⁦%s⁩' % name, 'Wikipedia, %s' % name))




import random

MAHR = 'https://www.mahr.com/ja/company/media/pressrelease'
ASME_B46 = 'https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf'
DSURF = 'https://guide.digitalsurf.com/en/guide-iso-4287-parameters.html'
KEY_RT = 'https://www.keyence.com/ss/products/microscope/roughness/line/total-height-of-profile.jsp'
EVID = 'https://evidentscientific.com/de/applications/metrology/surface-roughness-measurement-portal/parameters'
DS_MR = 'https://www.digitalsurf.com/blog/what-are-the-benefits-of-parameters-based-on-material-ratio/'
WISC = 'https://metrology.me.wisc.edu/wp-content/uploads/sites/225/2023/12/SFG.pdf'
CONTACT_W = 'https://www.wikipedia.com/wiki/Contact_area'
ARX_BT = 'https://arxiv.org/pdf/2610.08535'
TUNI = 'https://trepo.tuni.fi/bitstream/10024/145073/1/Sub_Surface_Analysis.pdf'
MDPI_BN = 'https://mdpi.com/2076-3417/12/9/4671'
GEARSOL = 'https://gearsolutions.com/departments/hot-seat-metallurgical-reasons-for-grinding-cracks-and-their-detection/'
BURR_W = 'https://en.wikipedia.com/wiki/Deburr'
IEEE_B = 'https://technav.ieee.org/topic/deburring/'
UNT = 'https://digital.library.unt.edu/ark:/67531/metadc1052489/m2/1/high_res_d/5181977.pdf'


def rough(n, seed, k=0.55):
    rnd = random.Random(seed); v = 0; out = []
    for _ in range(n):
        v = k * v + rnd.uniform(-1, 1); out.append(v)
    m = sum(out) / n
    return [x - m for x in out]


def stats(z):
    n = len(z); m = sum(z) / n; z = [x - m for x in z]
    ra = sum(abs(x) for x in z) / n; rq = math.sqrt(sum(x * x for x in z) / n)
    rsk = sum(x ** 3 for x in z) / n / rq ** 3
    return z, ra, rq, max(z) - min(z), rsk


def pts(xs, zs, y0, k):
    return [(x, y0 - k * z) for x, z in zip(xs, zs)]


# ---------------------------------------------------------------- figures
def cutoff_fig():
    s = svg_open(440, 250, 'lc', T('אורך סינון, אורך דגימה ואורך מדידה', 'Cutoff, sampling length and evaluation length'))
    x0, w = 20, 400 / 7
    xs = [x0 + i * 2 for i in range(201)]
    r = rough(201, 11)
    wav = [7 * math.sin((x - x0) / 400 * 2 * math.pi * 1.6) for x in xs]
    s += poly(pts(xs, [a + 1.6 * b for a, b in zip(wav, r)], 70, 2.6), 'p23-meas', False)
    s += txt(420, 34, T('הפרופיל שנמדד', 'measured profile'), 'dg-lab', 'end')
    s += poly(pts(xs, wav, 130, 2.6), 'p23-wav', False)
    s += txt(420, 104, T('גלים ארוכים מ-⁦λc⁩: גליות', 'longer than λc: waviness'), 'dg-lab', 'end')
    s += poly(pts(xs, r, 172, 5), 'p23-rough', False) + line(x0, 172, 420, 172, 'p23-mean')
    s += txt(420, 150, T('קצרים מ-⁦λc⁩: חספוס', 'shorter than λc: roughness'), 'dg-lab', 'end')
    yb = 206
    for i in range(7):
        cls = 'p23-seg' if 0 < i < 6 else 'p23-seg2'
        s += rect(x0 + i * w, yb, w, 12, cls)
        s += txt(x0 + i * w + w / 2, yb + 10, 'lr' if 0 < i < 6 else 'λc', 'p23-segt')
    s += line(x0 + w, yb + 18, x0 + 6 * w, yb + 18, 'p23-dim') + head(x0 + 6 * w, yb + 18, 0, 'p23-dimh') + head(x0 + w, yb + 18, math.pi, 'p23-dimh')
    s += txt(220, yb + 32, T('אורך המדידה: חמישה אורכי ⁦lr⁩, וכל ⁦lr⁩ שווה ל-⁦λc⁩', 'evaluation length = 5 × lr, and lr = λc'), 'dg-ax')
    s += txt(52, yb - 4, T('הרצה', 'run-up'), 'dg-ax') + txt(388, yb - 4, T('יציאה', 'run-out'), 'dg-ax')
    return s + '</svg>'


def params_fig():
    xs = [20 + i * 2 for i in range(201)]
    z, ra, rq, rt, rsk = stats(rough(201, 7))
    k = 26 / max(abs(min(z)), max(z))
    y0 = 64
    s = svg_open(440, 200, 'rq', T('Ra, Rq ו-Rt על אותו פרופיל', 'Ra, Rq and Rt on one profile'))
    s += rect(20, y0 - k * ra, 400, 2 * k * ra, 'p23-raband')
    s += line(20, y0 - k * rq, 420, y0 - k * rq, 'p23-rq') + line(20, y0 + k * rq, 420, y0 + k * rq, 'p23-rq')
    s += poly(pts(xs, z, y0, k), 'p23-rough', False) + line(20, y0, 420, y0, 'p23-mean')
    ip = max(range(201), key=lambda i: z[i]); iv = min(range(201), key=lambda i: z[i])
    yp, yv = y0 - k * z[ip], y0 - k * z[iv]
    s += line(xs[ip] - 6, yp, 430, yp, 'p23-ext') + line(xs[iv] - 6, yv, 430, yv, 'p23-ext')
    s += line(426, yp, 426, yv, 'p23-dim') + head(426, yp, -math.pi / 2, 'p23-dimh') + head(426, yv, math.pi / 2, 'p23-dimh')
    s += txt(420, yp - 5, 'Rt', 'dg-name', 'end')
    for i in range(1, 5):
        s += line(20 + i * 80, 34, 20 + i * 80, 94, 'p23-div')
    s += txt(220, 120, T('הפס הצבוע: ⁦±Ra⁩. הקווים המקווקווים: ⁦±Rq⁩.', 'Shaded band: ±Ra. Dashed lines: ±Rq.'), 'dg-ax')
    s += txt(220, 138, T('⁦Rt⁩: מהפסגה הגבוהה לעמק העמוק בכל אורך המדידה.', 'Rt: highest peak to deepest valley over the whole evaluation length.'), 'dg-ax')
    s += txt(220, 164, T('בפרופיל הזה ⁦Rq/Ra = %.2f⁩ ו-⁦Rt/Ra = %.1f⁩' % (rq / ra, rt / ra), 'In this profile: Rq/Ra = %.2f, Rt/Ra = %.1f' % (rq / ra, rt / ra)), 'dg-name')
    s += txt(220, 184, T('הפרופיל משורטט להמחשה. היחסים מחושבים ממנו.', 'The profile is illustrative. The ratios are computed from it.'), 'dg-ax')
    return s + '</svg>', rq / ra, rt / ra


def skew_profiles():
    rnd = random.Random(5)
    n = 160
    plateau, peaky = [], []
    for i in range(n):
        base = rnd.uniform(-0.15, 0.15)
        v = -rnd.uniform(1.5, 3.2) if rnd.random() < 0.18 else 0
        plateau.append(base + v)
    peaky = [-x for x in plateau]
    return stats(plateau), stats(peaky)


def skew_fig():
    (zp, rap, rqp, rtp, skp), (zk, rak, rqk, rtk, skk) = skew_profiles()
    s = svg_open(440, 280, 'rsk', T('אסימטריה ועקומת יחס החומר', 'Skewness and the material ratio curve'))
    def smooth(z):
        return [(z[max(0, i - 1)] + 2 * z[i] + z[min(len(z) - 1, i + 1)]) / 4 for i in range(len(z))]
    rows = ((zp, skp, 78, T('פלטו עם עמקים', 'Plateau with valleys')), (zk, skk, 190, T('פסגות חדות', 'Sharp peaks')))
    for z, sk, y0, lab in rows:
        zz = smooth(z); hi, lo = max(zz), min(zz); k = 44 / (hi - lo)
        xs = [20 + i * 1.4 for i in range(len(zz))]
        mid = (hi + lo) / 2
        top = pts(xs, [v - mid for v in zz], y0, k)
        s += poly([(20, y0 + 30)] + top + [(xs[-1], y0 + 30)], 'p23-mat')
        s += txt(130, y0 - 34, lab + '  ⁦Rsk = %s⁩' % ('%.1f' % sk).replace('-', '−') if B.LANG == 'he' else lab + '  Rsk = %s' % ('%.1f' % sk).replace('-', '−'), 'dg-name')
        # Abbott curve: x = material ratio %, y = height
        srt = sorted(zz, reverse=True); n = len(srt)
        ax0, ax1 = 280, 420
        s += line(ax0, y0 - 26, ax0, y0 + 26, 'p23-ax') + line(ax0, y0 + 26, ax1, y0 + 26, 'p23-ax')
        cpts = [(ax0 + (ax1 - ax0) * (i + 1) / n, y0 - k * (v - mid)) for i, v in enumerate(srt)]
        s += poly([(ax0, cpts[0][1])] + cpts, 'p23-abbott', False)
        c = hi - 0.25 * (hi - lo)
        mr = 100.0 * sum(1 for v in zz if v >= c) / n
        yc = y0 - k * (c - mid)
        s += line(20, yc, 245, yc, 'p23-cut') + line(ax0, yc, ax1, yc, 'p23-cut')
        s += txt(ax1, yc - 4, 'Rmr = %d%%' % round(mr), 'dg-lab', 'end')
    s += txt(350, 252, T('יחס חומר (%) ←', 'material ratio (%) →'), 'dg-ax')
    s += txt(220, 272, T('אותו ⁦Ra⁩, תפקוד שונה. קו אדום: חתך בעומק רבע מ-⁦Rt⁩.', 'Same Ra, different function. Red line: a cut a quarter of Rt down.'), 'dg-ax')
    return s + '</svg>', (rap, skp), (rak, skk)


def contact_fig():
    s = svg_open(440, 230, 'rca', T('שטח מגע אמיתי מול שטח מגע נראה', 'Real against apparent contact area'))
    rnd = random.Random(21)
    xs = [20 + i * 4 for i in range(101)]
    up0 = [70 + 5 * math.sin(i * 0.9) + rnd.uniform(-6, 6) for i in range(101)]
    lo = [82 + 5 * math.sin(i * 0.7 + 1) + rnd.uniform(-6, 6) for i in range(101)]
    up = [min(u, l) for u, l in zip(up0, lo)]
    s += path('M20,30 ' + ' '.join('L%s,%s' % (f(x), f(y)) for x, y in zip(xs, up)) + ' L420,30 Z', 'p23-up')
    s += path('M20,130 ' + ' '.join('L%s,%s' % (f(x), f(y)) for x, y in zip(xs, lo)) + ' L420,130 Z', 'p23-lo')
    cont = [i for i in range(101) if up0[i] >= lo[i]]
    for i in cont:
        s += circ(xs[i], lo[i], 3, 'p23-spot')
    s += line(20, 140, 420, 140, 'p23-dim') + head(420, 140, 0, 'p23-dimh') + head(20, 140, math.pi, 'p23-dimh')
    s += txt(220, 154, T('השטח הנראה', 'apparent area'), 'dg-ax')
    # top view
    s += rect(120, 166, 200, 40, 'p23-plan')
    rnd2 = random.Random(4)
    for _ in range(14):
        s += circ(rnd2.uniform(128, 312), rnd2.uniform(172, 200), rnd2.uniform(1.2, 2.8), 'p23-spot')
    s += txt(220, 222, T('מבט מלמעלה: רק הנקודות נושאות את העומס', 'Top view: only the spots carry the load'), 'dg-ax')
    s += txt(220, 20, T('נקודות כתומות: מגע בין פסגות', 'Orange spots: peak-to-peak contact'), 'dg-lab')
    return s + '</svg>'


def burn_fig():
    s = svg_open(440, 262, 'gb', T('כוויית השחזה: שכבות מתחת לפני השטח', 'Grinding burn: layers under the surface'))
    s += circ(90, 38, 50, 'p23-wheel') + circ(90, 38, 10, 'p23-hub')
    s += rect(20, 92, 230, 140, 'p23-base')
    s += rect(20, 92, 230, 10, 'p23-white') + rect(20, 102, 230, 26, 'p23-temp')
    s += path('M45,92 Q90,82 135,92 Z', 'p23-heat')
    s += txt(135, 120, T('שכבה מורפית: רכה', 'tempered: softer'), 'dg-lab p23-on')
    s += txt(135, 170, T('חומר הבסיס המוקשה', 'hardened base'), 'dg-lab p23-on')
    s += lead(200, 97, 200, 30) + txt(160, 22, T('שכבה לבנה: הוקשתה מחדש', 'white layer: rehardened'), 'dg-lab', 'start')
    # hardness vs depth
    gx0, gx1, gy0, gy1 = 300, 420, 92, 232
    s += line(gx0, gy0, gx0, gy1, 'p23-ax') + line(gx0, gy0, gx1, gy0, 'p23-ax')
    hp = [(gx0 + 108, 92), (gx0 + 108, 102), (gx0 + 40, 104), (gx0 + 48, 118), (gx0 + 80, 128), (gx0 + 88, 140), (gx0 + 88, 232)]
    s += poly(hp, 'p23-hard', False)
    s += txt(360, 84, T('קשיות ←', 'hardness →'), 'dg-ax')
    s += txt(294, 226, T('עומק ↓', 'depth ↓'), 'dg-ax', 'end')
    s += txt(220, 256, T('שרטוט סכמטי. עובי השכבות והקשיות אינם בקנה מידה.', 'Schematic. Layer depths and hardness are not to scale.'), 'dg-ax')
    return s + '</svg>'


def burr_minis():
    def base():
        return rect(10, 30, 80, 34, 'p23-blk')
    poi = mini(120, 72, base() + path('M90,30 L96,30 Q100,34 96,40 L90,40 Z', 'p23-burr') + rect(40, 18, 24, 12, 'p23-tool') + arrow(52, 14, 52, 26, 'p23-arr', 5))
    rol = mini(120, 72, base() + path('M90,30 Q100,30 102,40 L102,52 Q98,46 92,38 Z', 'p23-burr') + rect(64, 10, 24, 20, 'p23-tool') + arrow(70, 6, 96, 6, 'p23-arr', 5))
    tear = mini(120, 72, base() + path('M90,30 L94,26 L92,33 L97,32 L93,38 L98,40 L90,44 Z', 'p23-burr') + rect(66, 10, 22, 20, 'p23-tool'))
    cut = mini(120, 72, rect(10, 26, 46, 24, 'p23-blk') + rect(64, 26, 46, 24, 'p23-blk') + path('M56,34 L64,36 L64,40 L56,42 Z', 'p23-burr') + arrow(60, 10, 60, 22, 'p23-arr', 5))
    return grid([(poi, T('גרד פואסון', 'Poisson burr'), T('החומר נדחק הצידה מתחת לכלי ובולט מעבר לשפה.', 'Material is squeezed sideways under the tool and sticks out past the edge.')),
                 (rol, T('גרד מתקפל', 'Rollover burr'), T('ביציאת הכלי החומר מתכופף במקום להיחתך. הנפוץ ביותר.', 'At tool exit the material bends over instead of being cut. The most common.')),
                 (tear, T('גרד קרוע', 'Tear burr'), T('החומר נקרע ונשאר עם שפה משוננת.', 'The material tears and leaves a ragged lip.')),
                 (cut, T('גרד ניתוק', 'Cut-off burr'), T('נשאר בנקודה האחרונה שבה החלק מתנתק בחריטה או בניסור.', 'Left at the last point where the part separates in parting or sawing.'))])


# ---------------------------------------------------------------- cards
def srf_extra_figs():
    h = [CSS23]
    h.append(card(T('אורך סינון ⁦λc⁩ ואורך מדידה', 'Cutoff λc and evaluation length'), cutoff_fig() +
        p('<b>אורך הסינון ⁦λc⁩</b> הוא אורך הגל שבו המסנן מפריד בין חספוס לגליות: גלים ארוכים ממנו נחשבים גליות, וקצרים ממנו חספוס. אורך הדגימה ⁦lr⁩ שווה ל-⁦λc⁩, ואורך המדידה הוא חמישה אורכי דגימה. אם מוסיפים לפניו ואחריו עוד ⁦λc⁩ כל אחד, המחט עוברת בסך הכול שבעה אורכי סינון. ברוב החלקים, עם ⁦Ra⁩ בין ⁦0.1⁩ ל-⁦2⁩ מיקרומטר, ⁦λc = 0.8⁩ מ"מ ואורך המדידה ⁦4⁩ מ"מ.',
          'The <b>cutoff λc</b> is the wavelength at which the filter separates roughness from waviness: longer waves count as waviness, shorter ones as roughness. The sampling length lr equals λc, and the evaluation length is five sampling lengths. Adding one λc before and after gives a stylus travel of seven cutoffs. For most parts, with Ra between 0.1 and 2 µm, λc = 0.8 mm and the evaluation length is 4 mm.') +
        src('⁦lr = λc⁩ ותפקיד המסנן לפי ' + a(ASME_B46, 'ASME B46.1-2019 poster') + '; שבעה אורכי סינון כשמוסיפים הרצה ויציאה, ו-⁦λc = 0.8⁩ כנקודת התחלה, לפי ' + a(MAHR, 'Mahr') + '; ⁦λc⁩ ואורך המדידה לפי ⁦Ra⁩ כמו בטבלה בלשונית "מדידה" בדף הזה. הפרופיל משורטט להמחשה.',
            'lr = λc and the filter\'s role per ' + a(ASME_B46, 'ASME B46.1-2019 poster') + '; seven cutoffs with run-up and run-out, and λc = 0.8 as the starting point, per ' + a(MAHR, 'Mahr') + '; λc and evaluation length by Ra as in the table in the "Measurement" tab on this page. The profile is illustrative.')))
    pf, rqra, rtra = params_fig()
    h.append(card(T('חספוס ממוצע ריבועי ⁦Rq⁩ וגובה פרופיל כולל ⁦Rt⁩', 'RMS roughness Rq and total height Rt'), pf +
        p('<b>⁦Rq⁩</b> הוא השורש של ממוצע ריבועי הסטיות מהקו האמצעי. הוא סטיית התקן של הגבהים, ומוסר מידע דומה ל-⁦Ra⁩, אבל הוא גדול ממנו ורגיש יותר לסטיות גדולות. <b>⁦Rt⁩</b> הוא המרחק מהפסגה הגבוהה ביותר לעמק העמוק ביותר בכל אורך המדידה, ולכן הוא תמיד לפחות ⁦Rz⁩. שריטה אחת או לכלוך משנים אותו מאוד.',
          '<b>Rq</b> is the root of the mean squared deviation from the mean line. It is the standard deviation of the heights and carries much the same information as Ra, but it is larger and more sensitive to large deviations. <b>Rt</b> is the distance from the highest peak to the deepest valley over the whole evaluation length, so it is always at least Rz. One scratch or a speck of dirt changes it a lot.') +
        src('ההגדרות לפי ' + a(DSURF, 'Digital Surf, ISO 4287') + ' ו-' + a(KEY_RT, 'Keyence') + '; ⁦Rt ≥ Rz⁩ והרגישות לשריטות לפי ' + a(EVID, 'Evident Scientific') + '.', 'definitions per ' + a(DSURF, 'Digital Surf, ISO 4287') + ' and ' + a(KEY_RT, 'Keyence') + '; Rt ≥ Rz and the sensitivity to scratches per ' + a(EVID, 'Evident Scientific') + '.')))
    sf, pl, pk = skew_fig()
    h.append(card(T('אסימטריה ⁦Rsk⁩ ויחס חומר ⁦Rmr⁩', 'Skewness Rsk and material ratio Rmr'), sf +
        p('לשני הפרופילים בשרטוט יש אותו ⁦Ra⁩, כי אחד הוא השתקפות של השני. <b>⁦Rsk⁩</b> מודד את האסימטריה של התפלגות הגבהים: שלילי בפני שטח של פלטו עם עמקים, שנושאים עומס היטב ומחזיקים שמן, וחיובי כשיש פסגות חדות. <b>עקומת יחס החומר</b> (עקומת אבוט) נבנית מהגבהים, מהגבוה לנמוך. <b>⁦Rmr(c)⁩</b> הוא החלק מאורך המדידה שבו יש חומר בגובה החתך ⁦c⁩.',
          'Both profiles in the drawing have the same Ra, since one is the mirror of the other. <b>Rsk</b> measures the asymmetry of the height distribution: negative for a plateau with valleys, which carries load well and holds oil, and positive with sharp peaks. The <b>material ratio curve</b> (Abbott curve) is built from the heights, highest to lowest. <b>Rmr(c)</b> is the share of the evaluation length that has material at section height c.') +
        src('⁦Rsk⁩ לפי ' + a(DSURF, 'Digital Surf, ISO 4287') + '; ⁦Rsk⁩ שלילי ותכונות נשיאה טובות לפי ' + a(WISC, 'UW–Madison, Surface Finish Guide') + '; עקומת אבוט ופלטו לפי ' + a(DS_MR, 'Digital Surf') + '; הגדרת ⁦Rmr(c)⁩ לפי ' + a(EVID, 'Evident Scientific') + '. הפרופילים מומצאים, והערכים חושבו מהם.',
            'Rsk per ' + a(DSURF, 'Digital Surf, ISO 4287') + '; negative Rsk and good bearing properties per ' + a(WISC, 'UW–Madison, Surface Finish Guide') + '; the Abbott curve and plateaus per ' + a(DS_MR, 'Digital Surf') + '; the Rmr(c) definition per ' + a(EVID, 'Evident Scientific') + '. The profiles are invented and the values are computed from them.')))
    h.append(card(T('שטח מגע אמיתי', 'Real contact area'), contact_fig() +
        p('כששני משטחים נלחצים זה לזה, הם נוגעים רק בפסגות. <b>שטח המגע האמיתי</b> הוא סכום נקודות המגע, והוא חלק קטן מאוד מהשטח הנראה. כשהפסגות מתעוותות פלסטית, הלחץ בכל נקודה שווה בערך לקשיות החומר, ולכן השטח האמיתי גדל בערך ביחס ישר לעומס: ⁦Ar ≈ F / H⁩.',
          'When two surfaces are pressed together they touch only at the peaks. The <b>real contact area</b> is the sum of the contact spots, and it is a very small part of the apparent area. When the peaks deform plastically, the pressure at each spot is about the hardness of the material, so the real area grows roughly in proportion to the load: Ar ≈ F / H.') +
        src('שטח מגע אמיתי מול נראה לפי ' + WL(CONTACT_W, 'Contact area') + '; לחץ השווה לקשיות במגע פלסטי, לפי באודן וטבור, כפי שמובא ב-' + a(ARX_BT, 'arXiv 2610.08535') + '. השרטוט סכמטי.', 'real against apparent contact area per ' + WL(CONTACT_W, 'Contact area') + '; a pressure equal to the hardness in plastic contact, after Bowden and Tabor, as given in ' + a(ARX_BT, 'arXiv 2610.08535') + '. The drawing is schematic.')))
    h.append(card(T('כוויית השחזה', 'Grinding burn'), burn_fig() +
        p('כשבהשחזה נכנס יותר מדי חום לחלק מוקשה, פני השטח נפגעים. ב<b>כוויית הרפיה</b> הטמפרטורה עוברת את טמפרטורת ההרפיה, והשכבה מתרככת ומקבלת מאמצים שיוריים במתיחה. ב<b>כוויית הקשיה מחדש</b> הטמפרטורה גבוהה יותר, ונוצרת שכבה לבנה של מרטנזיט לא מורפה, עם שכבה מורפית מתחתיה. כוויה לא תמיד נראית בצבעי ההרפיה, ולכן בודקים בצריבת ניטל לפי ⁦ISO 14104⁩, ברעש ברקהאוזן, בזרמי ערבולת או בעקיפת קרני רנטגן.',
          'When grinding puts too much heat into a hardened part, the surface is damaged. In a <b>temper burn</b> the temperature passes the tempering temperature, and the layer softens and takes tensile residual stress. In a <b>rehardening burn</b> it is hotter, and a white layer of untempered martensite forms, with a tempered layer under it. A burn does not always show temper colours, so parts are checked by nital etching to ISO 14104, Barkhausen noise, eddy current or X-ray diffraction.') +
        src('שני סוגי הכוויה ונראות צבעי ההרפיה לפי ' + a(TUNI, 'Tampere University') + '; ריכוך, מאמצי מתיחה והקשיה מחדש, וצריבת ניטל לפי ⁦ISO 14104⁩, לפי ' + a(MDPI_BN, 'MDPI Applied Sciences') + '; ארבע שיטות הבדיקה לפי ' + a(GEARSOL, 'Gear Solutions') + '.',
            'the two burn types and the visibility of temper colours per ' + a(TUNI, 'Tampere University') + '; softening, tensile stress, rehardening and nital etching to ISO 14104 per ' + a(MDPI_BN, 'MDPI Applied Sciences') + '; the four inspection methods per ' + a(GEARSOL, 'Gear Solutions') + '.')))
    h.append(card(T('גרד: איך הוא נוצר', 'Burrs: how they form'), burr_minis() +
        p('<b>גרד</b> הוא שפה מורמת או חתיכת חומר שנשארת מחוברת לחלק אחרי העיבוד. הוא נוצר בדרכים שונות: החומר נדחק הצידה, מתכופף ביציאת הכלי, נקרע, או נשאר בנקודת הניתוק. חומרים רקיעים כמו אלומיניום ופלב"ם יוצרים גרדים גבוהים ועקשניים יותר. ככל שזווית השפה גדולה יותר, הגרד המתקפל קטן יותר, ומעל ⁦150°⁩ כמעט לא נוצר גרד.',
          'A <b>burr</b> is a raised edge or piece of material left attached to the part after machining. It forms in different ways: material is squeezed sideways, bends over at tool exit, tears, or stays at the separation point. Ductile materials such as aluminium and stainless steel form taller, tougher burrs. The larger the edge angle, the smaller the rollover burr, and above 150° there is hardly any burr.') +
        src('ההגדרה והסוגים לפי ' + WL(BURR_W, 'Burr (edge)') + '; גרד ניתוק וחומרים רקיעים לפי ' + a(IEEE_B, 'IEEE TechNav') + '; זווית השפה לפי ' + a(UNT, 'Gillespie, Sandia (UNT Digital Library)') + '. להסרת גרדים: בדף טכנולוגיות הייצור.',
            'definition and types per ' + WL(BURR_W, 'Burr (edge)') + '; cut-off burrs and ductile materials per ' + a(IEEE_B, 'IEEE TechNav') + '; the edge angle per ' + a(UNT, 'Gillespie, Sandia (UNT Digital Library)') + '. For deburring: the manufacturing technologies page.')))
    return ''.join(h)


CSS23 = '''<style>
.p23-meas{fill:none;stroke:var(--text);stroke-width:1.3}.p23-wav{fill:none;stroke:var(--blue);stroke-width:1.8}.p23-rough{fill:none;stroke:var(--orange);stroke-width:1.4}.p23-mean{stroke:var(--muted);stroke-width:1;stroke-dasharray:5 3}
.p23-seg{fill:var(--blue);fill-opacity:.25;stroke:var(--text);stroke-width:1}.p23-seg2{fill:var(--card);stroke:var(--muted);stroke-width:1;stroke-dasharray:3 2}.dg .p23-segt{font-size:9px;fill:var(--text);text-anchor:middle}
.p23-dim{stroke:var(--text);stroke-width:1}.p23-dimh{fill:var(--text)}.p23-ext{stroke:var(--muted);stroke-width:.8;stroke-dasharray:3 2}.p23-div{stroke:var(--muted);stroke-width:.8;stroke-dasharray:2 3}
.p23-raband{fill:var(--orange);fill-opacity:.18;stroke:none}.p23-rq{stroke:var(--blue);stroke-width:1.2;stroke-dasharray:6 3}
.p23-mat{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p23-ax{stroke:var(--muted);stroke-width:1}.p23-abbott{fill:none;stroke:var(--orange);stroke-width:2}.p23-cut{stroke:var(--red);stroke-width:1.2;stroke-dasharray:4 2}
.p23-up{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p23-lo{fill:#c9cfd6;stroke:var(--text);stroke-width:1}.p23-spot{fill:var(--orange);stroke:var(--text);stroke-width:.6}.p23-plan{fill:#c9cfd6;stroke:var(--text);stroke-width:1}
.p23-wheel{fill:#8a7f6e;stroke:var(--text);stroke-width:1.2}.p23-hub{fill:var(--card);stroke:var(--text);stroke-width:1}.p23-base{fill:#9aa7b6;stroke:var(--text);stroke-width:1.2}
.p23-white{fill:#f4f6f8;stroke:var(--text);stroke-width:.8}.p23-temp{fill:#d8c69c;stroke:none}.p23-heat{fill:var(--red);fill-opacity:.6;stroke:none}.p23-hard{fill:none;stroke:var(--orange);stroke-width:2}.dg .p23-on{fill:#1f2328}
.p23-blk{fill:#9aa7b6;stroke:var(--text);stroke-width:1}.p23-burr{fill:var(--orange);stroke:var(--text);stroke-width:.8}.p23-tool{fill:#4f5966;stroke:var(--text);stroke-width:1}.p23-arr{stroke:var(--text);stroke-width:1.2}.p23-arrh{fill:var(--text)}
.p23-lead{stroke:var(--muted);stroke-width:.9}
</style>'''
