"""Batch 18: costing and production management (pricing.html, inside the "formulas" tab).
Calculations in figs.js: CALC['lc-ex'], 'oh-ex', 'pb-ex', 'scrap-ex', 'mhr-ex', 'quote-ex', 'mob-ex', 'amort-ex', 'rmw-ex'."""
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
def poly(pts, cls): return '<polyline class="%s" points="%s"/>' % (cls, ' '.join('%s,%s' % (f(x), f(y)) for x, y in pts))
def txt(x, y, s, cls='dg-lab', anchor='middle'): return '<text class="%s" x="%s" y="%s" text-anchor="%s">%s</text>' % (cls, f(x), f(y), anchor, s)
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
DEMO = lambda: '<p class="dg-p" style="font-size:12px;color:var(--muted)">' + T('ערכי ברירת המחדל הם ערכי הדגמה.', 'The default values are demo values.') + '</p>'


OEP_LC = 'https://open-exam-prep.com/study-guides/pe-industrial/methods-engineering-work-measurement/learning-curves'
MAAW = 'https://maaw.info/LearningCurveSummary.htm'
LUMEN_OH = 'https://courses.lumenlearning.com/suny-managacct/chapter/actual-vs-applied-factory-overhead/'
ACOACH = 'https://accountingcoach.com/blog/what-is-a-predetermined-overhead-rate'
FICTIV = 'https://www.fictiv.com/articles/manufacturing-cost-per-quantity'
RAPID = 'https://www.rapiddirect.com/blog/cnc-prototyping-cost-calculator/'
FABRICO_SCRAP = 'https://www.fabrico.io/blog/yield-vs-scrap-rate/'
INFOR_SCRAP = 'https://docs.infor.com/csi/9.01.x/en-us/csbiolh/lsm1454143873343.html'
NETSUITE = 'https://www.netsuite.com/portal/resource/articles/accounting/scrap-rate-calculation.shtml'
APRIORI = 'https://docs.apriori.com/Collateral/Documents/English-US/online_help/2021_R1/REGIONAL_DATA_LIBRARIES/AP_RDL08Direct_Overhead.html'
SYMESTIC = 'https://www.symestic.com/en-us/tools/machine-hourly-rate-calculator'
ECAMPUS_MOB = 'https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/chapter/4-10-break-even-analysis-a-fundamental-tool-for-capacity-evaluation/'
ENCYC_MOB = 'https://encyclopedia.com/management/encyclopedias-almanacs-transcripts-and-maps/make-or-buy-decisions'
RACKLIFY = 'https://racklify.com/encyclopedia/mold-cost-vs-per-part-cost-how-tool-price-affects-unit-economics/'
BYUI = 'https://books.byui.edu/docx/11048'
AZOM_ST = 'https://www.azom.com/article.aspx?ArticleID=9138'
PL_6061 = 'https://Protolabs.com/media/1021492/6061-t651-cnc.pdf'
AI_TI = 'https://alloysintl.com/titanium/titanium_6al-4v/'
MM_CU = 'https://matmatch.com/materials/minfm94749-en-1652-grade-cu-of-h040'


# ---------------------------------------------------------------- figures
def lc_fig():
    s = svg_open(440, 250, 'lc', T('עקומת למידה', 'Learning curve'))
    X = lambda n: 60 + math.log2(n) * 70
    Y = lambda t: 200 - t * 160
    s += line(60, 200, 420, 200, 'p18-ax') + line(60, 200, 60, 30, 'p18-ax')
    for n in (1, 2, 4, 8, 16, 32):
        s += line(X(n), 200, X(n), 204, 'p18-ax') + txt(X(n), 216, str(n), 'dg-ax')
    for t in (0.25, 0.5, 0.75, 1.0):
        s += line(56, Y(t), 420, Y(t), 'p18-grid') + txt(52, Y(t) + 4, '%g' % t, 'dg-ax', 'end')
    for r, cls in ((0.9, 'p18-l2'), (0.8, 'p18-l1')):
        b = math.log(r, 2)
        pts = [(X(2 ** (i / 20)), Y((2 ** (i / 20)) ** b)) for i in range(0, 101)]
        s += poly(pts, cls)
    b = math.log(0.8, 2)
    for n in (1, 2, 4, 8, 16, 32):
        t = n ** b
        s += circ(X(n), Y(t), 3.5, 'p18-dot')
        if n > 1:
            s += txt(X(n), Y(t) - 9, '%.2f' % t, 'p18-val')
    s += rect(300, 40, 12, 4, 'p18-k1') + txt(318, 46, '80%', 'dg-lab', 'start')
    s += rect(300, 58, 12, 4, 'p18-k2') + txt(318, 64, '90%', 'dg-lab', 'start')
    s += txt(240, 232, T('מספר יחידה מצטבר ⁦n⁩ (סולם לוגריתמי)', 'Cumulative unit number n (log scale)'), 'dg-ax')
    s += txt(240, 246, T('ציר אנכי: זמן היחידה ביחס ליחידה הראשונה', 'Vertical: unit time relative to the first unit'), 'dg-ax')
    return s + '</svg>'


QD = dict(mat=40, setup=500, mach=72, fin=15, insp=200, oh=0.30, pr=0.15)   # demo values for the drawing and the quote example


def quote_parts(Q):
    d = QD
    seg = [('mat', d['mat']), ('set', d['setup'] / Q), ('mach', d['mach']), ('fin', d['fin']), ('insp', d['insp'] / Q)]
    direct = sum(v for _, v in seg)
    oh = direct * d['oh']; pr = (direct + oh) * d['pr']
    return seg + [('oh', oh), ('pr', pr)], direct + oh + pr


def quote_fig():
    s = svg_open(440, 250, 'qb', T('מבנה הצעת מחיר לפי כמות', 'Quote breakdown by quantity'))
    names = {'mat': T('חומר', 'Material'), 'set': T('העמדה', 'Setup'), 'mach': T('זמן מכונה', 'Machine time'), 'fin': T('גמר', 'Finishing'),
             'insp': T('בדיקה', 'Inspection'), 'oh': T('תקורה', 'Overhead'), 'pr': T('רווח', 'Profit')}
    x0, w = 70, 260
    for k, Q in enumerate((1, 10, 100)):
        y = 34 + k * 46
        seg, tot = quote_parts(Q)
        x = x0
        for key, v in seg:
            ww = w * v / tot
            s += rect(x, y, ww, 26, 'p18-s-' + key)
            x += ww
        s += txt(x0 - 8, y + 18, 'Q = %d' % Q, 'dg-lab', 'end')
        s += txt(x0 + w + 8, y + 18, '%d ₪' % round(tot), 'dg-name', 'start')
    lx, ly = 20, 186
    for i, key in enumerate(('mat', 'set', 'mach', 'fin', 'insp', 'oh', 'pr')):
        cx = lx + (i % 4) * 104; cy = ly + (i // 4) * 18
        s += rect(cx, cy - 9, 12, 10, 'p18-s-' + key) + txt(cx + 16, cy, names[key], 'dg-ax', 'start')
    s += txt(220, 240, T('ערכי הדגמה. כל פס הוא ⁦100%⁩ ממחיר היחידה.', 'Demo values. Each bar is 100% of the unit price.'), 'dg-ax')
    return s + '</svg>'


def pb_fig():
    s = svg_open(440, 250, 'pb', T('מדרגות מחיר לכמות', 'Price breaks'))
    X = lambda q: 60 + math.log10(q) * 115
    _, p1 = quote_parts(1)
    Y = lambda pr: 196 - pr / p1 * 160
    s += line(60, 196, 420, 196, 'p18-ax') + line(60, 196, 60, 28, 'p18-ax')
    for q in (1, 10, 100, 1000):
        s += line(X(q), 196, X(q), 200, 'p18-ax') + txt(X(q), 212, str(q), 'dg-ax')
    pts = [(X(10 ** (i / 30)), Y(quote_parts(10 ** (i / 30))[1])) for i in range(0, 91)]
    s += poly(pts, 'p18-curve')
    tiers = (1, 10, 50, 100, 500)
    for i, q in enumerate(tiers):
        qe = tiers[i + 1] if i + 1 < len(tiers) else 1000
        pr = quote_parts(q)[1]
        s += line(X(q), Y(pr), X(qe), Y(pr), 'p18-step')
        if i + 1 < len(tiers):
            s += line(X(qe), Y(pr), X(qe), Y(quote_parts(qe)[1]), 'p18-step')
        if i >= 1:
            s += txt((X(q) + X(qe)) / 2, Y(pr) - 6, '%d' % round(pr), 'p18-val')
    s += txt(X(1) + 8, Y(p1) + 4, '%d ₪' % round(p1), 'p18-val', 'start')
    s += txt(250, 64, T('המחיר במדרגה נקבע לפי הכמות הקטנה בה', 'Each tier is priced at its smallest quantity'), 'dg-ax')
    s += txt(240, 230, T('כמות בהזמנה (סולם לוגריתמי)', 'Order quantity (log scale)'), 'dg-ax')
    s += txt(240, 246, T('קו מקווקו: עלות ליחידה, מדרגות: מחירון. ערכי הדגמה.', 'Dashed: unit cost; steps: price list. Demo values.'), 'dg-ax')
    return s + '</svg>'


def mob_fig():
    s = svg_open(440, 250, 'mob', T('ייצור עצמי או רכש', 'Make or buy'))
    FC, vm, vb, Qm = 20000, 60, 100, 1000
    X = lambda q: 60 + q / Qm * 350
    Y = lambda c: 196 - c / 100000 * 165
    s += line(60, 196, 420, 196, 'p18-ax') + line(60, 196, 60, 24, 'p18-ax')
    for q in (0, 250, 500, 750, 1000):
        s += line(X(q), 196, X(q), 200, 'p18-ax') + txt(X(q), 212, str(q), 'dg-ax')
    for c in (25000, 50000, 75000, 100000):
        s += line(56, Y(c), 420, Y(c), 'p18-grid') + txt(52, Y(c) + 4, '%dk' % (c // 1000), 'dg-ax', 'end')
    s += line(X(0), Y(FC), X(Qm), Y(FC + vm * Qm), 'p18-l1') + line(X(0), Y(0), X(Qm), Y(vb * Qm), 'p18-l2')
    qs = FC / (vb - vm)
    s += line(X(qs), Y(vb * qs), X(qs), 196, 'p18-ref') + circ(X(qs), Y(vb * qs), 4, 'p18-dot')
    s += txt(X(qs) + 6, Y(vb * qs) + 18, 'Q* = %d' % qs, 'dg-name', 'start')
    s += txt(X(880), Y(FC + vm * 880) + 18, T('ייצור', 'Make'), 'p18-tm')
    s += txt(X(760), Y(vb * 760) - 12, T('רכש', 'Buy'), 'p18-tb')
    s += txt(X(240), 186, T('מתחת ל-⁦Q*⁩: לקנות', 'Below Q*: buy'), 'dg-lab') + txt(X(790), 186, T('מעל ⁦Q*⁩: לייצר', 'Above Q*: make'), 'dg-lab')
    s += txt(240, 230, T('כמות בשנה', 'Quantity per year'), 'dg-ax')
    s += txt(240, 246, T('ערכי הדגמה: קבועה ⁦20,000⁩ ₪, ייצור ⁦60⁩ ₪ ליחידה, רכש ⁦100⁩ ₪', 'Demo: fixed 20,000 ₪, make 60 ₪/unit, buy 100 ₪/unit'), 'dg-ax')
    return s + '</svg>'


# ---------------------------------------------------------------- cards
def prc_tab():
    h = ['<div class="card"><div class="ctitle">📐 %s</div><div class="dg-col">' % T('שרטוטים ודוגמאות פתורות', 'Drawings and worked examples')]
    h.append(card(T('עקומת למידה', 'Learning curve'), lc_fig() +
        p('ב<b>עקומת למידה</b> של ⁦80%⁩, בכל פעם שהכמות המצטברת מוכפלת, הזמן ליחידה יורד ל-⁦80%⁩ מהקודם: יחידה ⁦2⁩ לוקחת ⁦80%⁩ מיחידה ⁦1⁩, יחידה ⁦4⁩ לוקחת ⁦80%⁩ מיחידה ⁦2⁩, וכן הלאה. הנוסחה: ⁦Tn = T1·n^b⁩, כש-⁦b = log(r)/log 2⁩. ההשפעה הגדולה היא בסדרות הראשונות, ואחר כך העקומה משתטחת.',
          'On an 80% <b>learning curve</b>, each time the cumulative quantity doubles the unit time falls to 80% of the previous one: unit 2 takes 80% of unit 1, unit 4 takes 80% of unit 2, and so on. The formula: Tn = T1·n^b, with b = log(r)/log 2. The big effect is in the first lots; then the curve flattens.') +
        src('הנוסחה וערכי ⁦b⁩ לפי ' + a(OEP_LC, 'Open Exam Prep, Learning curves') + '; ההבדל בין מודל רייט (ממוצע מצטבר) למודל קרופורד (יחידה בודדת) לפי ' + a(MAAW, 'MAAW, J. R. Martin') + '. השרטוט והמחשבון משתמשים במודל היחידה.',
            'the formula and b values per ' + a(OEP_LC, 'Open Exam Prep, Learning curves') + '; Wright (cumulative average) versus Crawford (unit) models per ' + a(MAAW, 'MAAW, J. R. Martin') + '. The drawing and calculator use the unit model.')))
    h.append(ex_card('lc-ex', T('דוגמה פתורה: עקומת למידה', 'Worked example: learning curve'),
        p('מכניסים את זמן היחידה הראשונה, שיעור הלמידה ומספר יחידה, ומקבלים את זמן היחידה, את הזמן הכולל עד אליה ואת הממוצע.', 'Enter the first-unit time, the learning rate and a unit number to get that unit\'s time, the total time up to it and the average.') + DEMO(),
        [inp('זמן יחידה ראשונה (שעות)', 'First unit time (hours)', 't1', '10', 'any', '0'), inp('שיעור למידה (%)', 'Learning rate (%)', 'r', '80', '1', '50'), inp('מספר יחידה ⁦n⁩', 'Unit number n', 'n', '50', '1', '1')],
        src('⁦Tn = T1·n^b, b = log(r)/log 2⁩ לפי ' + a(OEP_LC, 'Open Exam Prep') + '; הזמן הכולל הוא סכום זמני היחידות, ומחושב כאן יחידה אחרי יחידה.',
            'Tn = T1·n^b, b = log(r)/log 2 per ' + a(OEP_LC, 'Open Exam Prep') + '; the total is the sum of the unit times, added here unit by unit.')))
    h.append(card(T('מבנה הצעת מחיר לעיבוד', 'Machining quotation breakdown'), quote_fig() +
        p('מחיר של חלק מעובד מורכב מחומר, העמדה (תכנות, מתקן, חלק ראשון), זמן מכונה, גמר ובדיקה, ועליהם תקורה ורווח. ההעמדה ובדיקת החלק הראשון הן עלות של פעם אחת להזמנה, ולכן מתחלקות על הכמות: ביחידה בודדת הן רוב המחיר, ובמאה יחידות הן כמעט נעלמות.',
          'The price of a machined part is material, setup (programming, fixture, first part), machine time, finishing and inspection, with overhead and profit on top. Setup and first-part inspection are paid once per order, so they divide over the quantity: for one part they are most of the price, for a hundred they almost vanish.') +
        src('המבנה הוא הנוסחאות הבסיסיות שבלשונית הזו; העלות הקבועה של ההעמדה שמתחלקת על הכמות לפי ' + a(FICTIV, 'Fictiv') + ' ו-' + a(RAPID, 'RapidDirect') + '.',
            'the structure follows the basic formulas in this tab; the fixed setup cost divided over the quantity per ' + a(FICTIV, 'Fictiv') + ' and ' + a(RAPID, 'RapidDirect') + '.')))
    h.append(ex_card('quote-ex', T('דוגמה פתורה: הצעת מחיר לחלק מעובד', 'Worked example: quote for a machined part'),
        p('מכניסים את רכיבי העלות והכמות, ומקבלים את מחיר היחידה ואת חלקו של כל רכיב.', 'Enter the cost items and quantity to get the unit price and the share of each item.') + DEMO(),
        [inp('חומר ליחידה (₪)', 'Material per part (₪)', 'mat', '40', 'any', '0'), inp('העמדה להזמנה (₪)', 'Setup per order (₪)', 'set', '500', 'any', '0'),
         inp('זמן מחזור (דקות)', 'Cycle time (min)', 'cyc', '12', 'any', '0'), inp('תעריף מכונה (₪ לשעה)', 'Machine rate (₪/h)', 'rate', '360', 'any', '0'),
         inp('גמר ליחידה (₪)', 'Finishing per part (₪)', 'fin', '15', 'any', '0'), inp('בדיקה להזמנה (₪)', 'Inspection per order (₪)', 'insp', '200', 'any', '0'),
         inp('תקורה (%)', 'Overhead (%)', 'oh', '30', 'any', '0'), inp('תוספת רווח על העלות (%)', 'Markup on cost (%)', 'pr', '15', 'any', '0'), inp('כמות', 'Quantity', 'q', '10', '1', '1')],
        src('הנוסחאות הבסיסיות שבלשונית הזו: עלות ישירה, עלות מלאה עם תקורה ומחיר עם רווח; ההעמדה מתחלקת על הכמות לפי ' + a(RAPID, 'RapidDirect') + '.',
            'the basic formulas in this tab: direct cost, full cost with overhead and price with profit; setup divided over the quantity per ' + a(RAPID, 'RapidDirect') + '.')))
    h.append(card(T('מדרגות מחיר לכמות', 'Price breaks'), pb_fig() +
        p('<b>מדרגות מחיר</b> הן מחירון שבו מחיר היחידה יורד ככל שהכמות בהזמנה גדלה. הסיבה היא העלות הקבועה של ההזמנה, שמתחלקת על יותר חלקים. הירידה חדה בכמויות הקטנות ומשתטחת בגדולות, ולכן מדרגות נקבעות בדרך כלל בכמויות כמו ⁦1, 10, 50, 100⁩.',
          '<b>Price breaks</b> are a price list where the unit price falls as the order quantity grows. The reason is the fixed cost of the order, spread over more parts. The drop is steep at small quantities and flattens at large ones, so tiers are usually set at quantities like 1, 10, 50, 100.') +
        src('ירידת מחיר היחידה עם הכמות והשתטחות העקומה לפי ' + a(FICTIV, 'Fictiv') + '.', 'the unit price falling with quantity and the curve flattening per ' + a(FICTIV, 'Fictiv') + '.')))
    h.append(ex_card('pb-ex', T('דוגמה פתורה: מחירון לפי כמויות', 'Worked example: a price list by quantity'),
        p('מכניסים עלות קבועה להזמנה, עלות משתנה ליחידה ואחוז רווח, ומקבלים מחיר יחידה לכל מדרגה.', 'Enter the fixed cost per order, the variable cost per part and the profit to get a unit price for each tier.') + DEMO(),
        [inp('עלות קבועה להזמנה (₪)', 'Fixed cost per order (₪)', 'F', '700', 'any', '0'), inp('עלות משתנה ליחידה (₪)', 'Variable cost per part (₪)', 'v', '127', 'any', '0'),
         inp('תוספת רווח על העלות (%)', 'Markup on cost (%)', 'pr', '15', 'any', '0')],
        src('עלות ליחידה ⁦= F/Q + v⁩ לפי ' + a(RAPID, 'RapidDirect') + ' ו-' + a(FICTIV, 'Fictiv') + '.', 'unit cost = F/Q + v per ' + a(RAPID, 'RapidDirect') + ' and ' + a(FICTIV, 'Fictiv') + '.')))
    h.append(ex_card('amort-ex', T('דוגמה פתורה: הפחתת עלות כלים', 'Worked example: tooling amortization'),
        p('<b>הפחתת עלות כלים</b> פורסת עלות חד-פעמית, כמו תבנית או מתקן, על מספר החלקים התקינים שהכלי ייצר. מכניסים את עלות הכלי, ערך השייר, מספר החלקים ועלות היחידה בלי הכלי.',
          '<b>Tooling amortization</b> spreads a one-off cost, such as a mould or fixture, over the good parts the tool will make. Enter the tool cost, salvage value, number of parts and the unit cost without the tool.') + DEMO(),
        [inp('עלות הכלי (₪)', 'Tool cost (₪)', 'C', '25000', 'any', '0'), inp('ערך שייר (₪)', 'Salvage value (₪)', 'S', '0', 'any', '0'),
         inp('חלקים תקינים צפויים', 'Expected good parts', 'N', '5000', '1', '1'), inp('עלות יחידה בלי הכלי (₪)', 'Unit cost without tool (₪)', 'v', '12', 'any', '0')],
        src('⁦(עלות הכלי − ערך שייר) / חלקים תקינים⁩ לפי ' + a(RACKLIFY, 'Racklify') + '; חלוקת עלות התבנית על מספר החלקים לפי ' + a(BYUI, 'BYU-Idaho, Case Study 12.1') + '.',
            '(tool cost − salvage) / good parts per ' + a(RACKLIFY, 'Racklify') + '; the mould cost divided by the number of parts per ' + a(BYUI, 'BYU-Idaho, Case Study 12.1') + '.')))
    h.append(ex_card('mhr-ex', T('דוגמה פתורה: תעריף שעת מכונה', 'Worked example: machine hour rate'),
        p('<b>תעריף שעת מכונה</b> הוא סך העלויות השנתיות של המכונה חלקי השעות היצרניות שלה בשנה: פחת, ריבית על ההון, מקום, תחזוקה ואנרגיה. התעריף לא כולל את שכר המפעיל, שמוסיפים בנפרד.',
          'The <b>machine hour rate</b> is the machine\'s annual cost divided by its productive hours per year: depreciation, interest on capital, floor space, maintenance and energy. It excludes operator wages, which are added separately.') + DEMO(),
        [inp('מחיר המכונה (₪)', 'Machine price (₪)', 'P', '1200000', 'any', '0'), inp('ערך שייר (₪)', 'Salvage value (₪)', 'S', '200000', 'any', '0'),
         inp('שנות שימוש', 'Useful life (years)', 'L', '10', 'any', '1'), inp('ריבית (%)', 'Interest (%)', 'i', '6', 'any', '0'),
         inp('שטח (מ"ר)', 'Floor area (m²)', 'A', '25', 'any', '0'), inp('עלות שטח (₪ למ"ר לשנה)', 'Space cost (₪/m² per year)', 'ac', '900', 'any', '0'),
         inp('תחזוקה (% ממחיר המכונה לשנה)', 'Maintenance (% of price per year)', 'm', '4', 'any', '0'), inp('הספק ממוצע (קילוואט)', 'Average power (kW)', 'kw', '12', 'any', '0'),
         inp('מחיר חשמל (₪ לקוט"ש)', 'Power price (₪/kWh)', 'e', '0.6', 'any', '0'), inp('שעות יצרניות בשנה', 'Productive hours per year', 'h', '3500', '1', '1')],
        src('פחת, ריבית על ⁦(מחיר + שייר)/2⁩, תחזוקה כאחוז ממחיר המכונה, ושעות יצרניות לפי ' + a(APRIORI, 'aPriori, Direct Overhead') + '; אנרגיה ⁦קילוואט × שעות × מחיר⁩ ותעריף בלי שכר לפי ' + a(SYMESTIC, 'Symestic') + '.',
            'depreciation, interest on (price + salvage)/2, maintenance as a share of the price and productive hours per ' + a(APRIORI, 'aPriori, Direct Overhead') + '; energy kW × hours × price and a rate without labour per ' + a(SYMESTIC, 'Symestic') + '.')))
    h.append(ex_card('oh-ex', T('דוגמה פתורה: תקורה ושיעור העמסה', 'Worked example: overhead and its rate'),
        p('<b>תקורה</b> היא עלויות המפעל שאינן שייכות לחלק מסוים. מחלקים אותה מראש: התקורה השנתית הצפויה חלקי בסיס צפוי, כמו שעות מכונה, ומעמיסים על כל עבודה לפי השעות שלה.',
          '<b>Overhead</b> is factory cost that belongs to no single part. It is allocated in advance: expected annual overhead divided by an expected base, such as machine hours, then charged to each job by its hours.') + DEMO(),
        [inp('תקורה שנתית צפויה (₪)', 'Expected annual overhead (₪)', 'O', '1200000', 'any', '0'), inp('שעות מכונה צפויות בשנה', 'Expected machine hours per year', 'H', '20000', '1', '1'),
         inp('שעות מכונה בעבודה', 'Machine hours on the job', 'j', '6', 'any', '0')],
        src('⁦שיעור = תקורה צפויה / בסיס צפוי⁩ ו-⁦תקורה מועמסת = שיעור × בסיס בפועל⁩ לפי ' + a(LUMEN_OH, 'Lumen, Managerial Accounting') + '; דוגמת שעות מכונה לפי ' + a(ACOACH, 'AccountingCoach') + '.',
            'rate = expected overhead / expected base and applied overhead = rate × actual base per ' + a(LUMEN_OH, 'Lumen, Managerial Accounting') + '; machine-hour example per ' + a(ACOACH, 'AccountingCoach') + '.')))
    h.append(ex_card('scrap-ex', T('דוגמה פתורה: שיעור פסולת', 'Worked example: scrap rate'),
        p('<b>שיעור פסולת</b> הוא החלקים שנפסלו ואי אפשר לתקן אותם, מתוך כל מה שיוצר. מכניסים את הנתונים, ומקבלים את השיעור, כמה צריך להתחיל כדי לקבל את הכמות התקינה, ומה עולה הפסולת.',
          'The <b>scrap rate</b> is the parts rejected and beyond repair, out of all produced. Enter the figures to get the rate, how many to start to end with the good quantity, and what the scrap costs.') + DEMO(),
        [inp('חלקים שיוצרו', 'Parts produced', 'n', '2000', '1', '1'), inp('חלקים שנפסלו', 'Parts scrapped', 's', '100', '1', '0'),
         inp('חלקים תקינים נדרשים בהזמנה הבאה', 'Good parts needed next order', 'g', '500', '1', '1'), inp('עלות חלק עד הפסילה (₪)', 'Cost of a part when scrapped (₪)', 'c', '80', 'any', '0')],
        src('⁦שיעור = פסולת / כל הייצור⁩ לפי ' + a(NETSUITE, 'NetSuite') + '; ⁦כמות להתחלה = נדרש / (1 − שיעור הפסולת)⁩ לפי ' + a(INFOR_SCRAP, 'Infor, Scrap Factor') + '; עבודה חוזרת אינה פסולת לפי ' + a(FABRICO_SCRAP, 'Fabrico') + '.',
            'rate = scrap / total produced per ' + a(NETSUITE, 'NetSuite') + '; quantity to start = required / (1 − scrap factor) per ' + a(INFOR_SCRAP, 'Infor, Scrap Factor') + '; rework is not scrap per ' + a(FABRICO_SCRAP, 'Fabrico') + '.')))
    h.append(card(T('ייצור עצמי או רכש', 'Make or buy'), mob_fig() +
        p('בהחלטת <b>ייצור עצמי או רכש</b> משווים את העלות הכוללת של שתי הדרכים. לייצור יש עלות קבועה (מתקן, תכנות, הכשרה) ועלות משתנה ליחידה, ולרכש יש מחיר ליחידה. בכמות שבה הקווים נפגשים, ⁦Q*⁩, העלות שווה; מעליה זול יותר לייצר, ומתחתיה זול יותר לקנות. עלות היא לא השיקול היחיד: גם איכות, זמינות וידע.',
          'In a <b>make-or-buy</b> decision you compare the total cost of the two routes. Making has a fixed cost (fixture, programming, training) and a variable cost per unit; buying has a unit price. Where the lines cross, Q*, the costs are equal; above it making is cheaper, below it buying is. Cost is not the only criterion: quality, availability and know-how matter too.') +
        src('⁦Q* = FC / (vb − vm)⁩ לפי ' + a(ECAMPUS_MOB, 'eCampusOntario, Break-even analysis') + '; עלויות הרכש הנוספות ושיקולים שאינם מחיר לפי ' + a(ENCYC_MOB, 'Encyclopedia.com, Make-or-buy decisions') + '.',
            'Q* = FC / (vb − vm) per ' + a(ECAMPUS_MOB, 'eCampusOntario, Break-even analysis') + '; extra buying costs and non-price criteria per ' + a(ENCYC_MOB, 'Encyclopedia.com, Make-or-buy decisions') + '.')))
    h.append(ex_card('mob-ex', T('דוגמה פתורה: ייצור עצמי או רכש', 'Worked example: make or buy'),
        p('מכניסים את עלויות הייצור, את מחיר הרכש ואת הכמות, ומקבלים את העלות הכוללת של כל דרך ואת כמות האיזון.', 'Enter the making costs, the purchase price and the quantity to get the total cost of each route and the break-even quantity.') + DEMO(),
        [inp('עלות קבועה לייצור (₪)', 'Fixed cost to make (₪)', 'F', '20000', 'any', '0'), inp('עלות משתנה לייצור (₪ ליחידה)', 'Variable cost to make (₪/unit)', 'vm', '60', 'any', '0'),
         inp('מחיר רכש כולל משלוח ובדיקה (₪ ליחידה)', 'Purchase price incl. freight and inspection (₪/unit)', 'vb', '100', 'any', '0'), inp('כמות', 'Quantity', 'q', '800', '1', '1')],
        src('⁦Q·vm + FC = Q·vb⁩ לפי ' + a(ECAMPUS_MOB, 'eCampusOntario') + '.', 'Q·vm + FC = Q·vb per ' + a(ECAMPUS_MOB, 'eCampusOntario') + '.')))
    h.append(ex_card('rmw-ex', T('דוגמה פתורה: משקל חומר גלם', 'Worked example: raw material weight'),
        p('מכניסים את מידות הגלם, תוספת לפנים בכל צד ורוחב חיתוך המסור, ומקבלים את אורך החיתוך, את משקל הגלם לחלק ואת הכמות להזמנה.', 'Enter the stock size, the facing allowance per side and the saw kerf to get the cut length, the blank mass per part and the order quantity.') + DEMO(),
        [selbox('חומר', 'Material', 'm', [('st', T('פלדה ⁦1018⁩', '1018 steel')), ('al', T('אלומיניום ⁦6061⁩', '6061 aluminium')), ('ti', 'Ti-6Al-4V'), ('cu', T('נחושת', 'Copper'))], 'al'),
         selbox('צורת הגלם', 'Stock shape', 'sh', [('rb', T('מוט עגול', 'Round bar')), ('bl', T('פלטה או מוט מלבני', 'Plate or flat bar'))], 'rb'),
         inp('קוטר או רוחב (מ"מ)', 'Diameter or width (mm)', 'a', '40', 'any', '0'), inp('עובי (מ"מ, רק במלבני)', 'Thickness (mm, flat only)', 'b', '20', 'any', '0'),
         inp('אורך החלק (מ"מ)', 'Part length (mm)', 'L', '120', 'any', '0'), inp('תוספת לפנים בכל צד (מ"מ)', 'Facing allowance per side (mm)', 'fa', '1', 'any', '0'),
         inp('רוחב חיתוך המסור (מ"מ)', 'Saw kerf (mm)', 'k', '2', 'any', '0'), inp('כמות', 'Quantity', 'q', '50', '1', '1')],
        src('⁦משקל = נפח × צפיפות⁩. צפיפויות: פלדה ⁦1018⁩ ' + a(AZOM_ST, 'AZoM') + ', ⁦6061⁩ ' + a(PL_6061, 'Kaiser/Protolabs') + ', ⁦Ti-6Al-4V⁩ ' + a(AI_TI, 'Alloys International') + ', נחושת ' + a(MM_CU, 'Matmatch') + '. התוספות הן ערכים שמזינים לפי המסור והמכונה.',
            'mass = volume × density. Densities: 1018 steel ' + a(AZOM_ST, 'AZoM') + ', 6061 ' + a(PL_6061, 'Kaiser/Protolabs') + ', Ti-6Al-4V ' + a(AI_TI, 'Alloys International') + ', copper ' + a(MM_CU, 'Matmatch') + '. The allowances are values you enter for your saw and machine.')))
    h.append('</div></div>')
    return ''.join(h)


def pages():
    return [('pricing', '<button class="prc-tab" onclick="showPrc(\'lean\',this)">', '</div>\n<!-- ============ LEAN ============ -->', 'prc',
             lambda: '', prc_tab)]


CSS18 = '''<style>
.p18-ax{stroke:var(--muted);stroke-width:1}.p18-grid{stroke:var(--border);stroke-width:.7;stroke-dasharray:3 3}.p18-ref{stroke:var(--muted);stroke-width:1;stroke-dasharray:4 3}
.p18-l1{fill:none;stroke:var(--orange);stroke-width:2.2}.p18-l2{fill:none;stroke:var(--blue);stroke-width:2.2}.p18-k1{fill:var(--orange)}.p18-k2{fill:var(--blue)}
.p18-dot{fill:var(--text)}.dg .p18-val{font-size:10.5px;font-weight:700;fill:var(--text)}
.p18-curve{fill:none;stroke:var(--muted);stroke-width:1.4;stroke-dasharray:5 3}.p18-step{stroke:var(--orange);stroke-width:2.4}
.dg .p18-tm{fill:var(--orange);font-weight:800;font-size:12px}.dg .p18-tb{fill:var(--blue);font-weight:800;font-size:12px}
.p18-s-mat{fill:#b08a5a}.p18-s-set{fill:var(--red)}.p18-s-mach{fill:var(--blue)}.p18-s-fin{fill:var(--green)}.p18-s-insp{fill:#8b98a9}.p18-s-oh{fill:var(--orange)}.p18-s-pr{fill:#9b6bd1}
</style>'''
