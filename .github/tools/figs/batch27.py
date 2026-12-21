"""Batch 27: drawing management (changes.html). Drawing tree and sub-assembly go at the end of the PLM tab;
the tabulated drawing goes at the end of the title-block tab. No calculators."""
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
def arrow(x1, y1, x2, y2, cls='p27-arr', L=7):
    return line(x1, y1, x2, y2, cls) + head(x2, y2, math.atan2(y2 - y1, x2 - x1), cls + 'h', L)
def lead(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'p27-lead')
def inp(he, en, key, val, step='any', mn=None):
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, (' min="%s"' % mn if mn is not None else ''))
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def WL(url, name): return a(url, T('ויקיפדיה, ⁦%s⁩' % name, 'Wikipedia, %s' % name))




MCG = 'https://www.mcgill.ca/engineeringdesign/node/642'
BRX = 'https://help.bricsys.com/document/_guides--MCAD_assembly_design--GD_bottomupandtopdownassemblydesign/V22/PL_PL'
MHE = 'https://highered.mheducation.com/sites/0073655988/student_view0/chapter19/chapter_outline.html'
DTREE = 'https://www.scribd.com/document/466752784/Engineering-Drawing-Tree'
ETDT = 'https://www.eng-tips.com/viewthread.cfm?qid=350850'
Y1424 = 'https://www.asme.org/getmedia/34e2519d-90be-43a0-939f-af778c266be2/34420.pdf'
Y1424_20 = 'https://www.asme.org/getmedia/2d6774a6-0321-4321-9875-67deec5f0341/Y14-24-2020-Table-of-Contents.pdf'
WCH = 'https://support.ptc.com/help/windchill/r13.0.2.0/en/Windchill_Help_Center/WADM/WADMProductStructure.html'
ETAB = 'https://engineeringtechnology.org/?p=5631'
CATI = 'https://www.cati.com/?p=131965'
ETDASH = 'https://www.eng-tips.com/viewthread.cfm?qid=325228'
ETTAB = 'https://eng-tips.com/threads/whats-the-proper-way-to-call-out-a-tabulation-block.422119'


def wrap(html):
    return B.svg_text_fix('<div class="dg-col" style="margin-top:14px">' + CSS27 + html + '</div>')


def node(cx, y, w, name, num, cls='p27-box'):
    return rect(cx - w / 2, y, w, 38, cls, 5) + txt(cx, y + 15, name, 'dg-lab') + txt(cx, y + 30, num, 'dg-ax')


def tree_fig():
    s = svg_open(440, 270, 'dtree', T('עץ שרטוטים עם שני תתי-מכלולים', 'Drawing tree with two sub-assemblies'))
    top = (220, 14)
    l1 = [(105, 'p27-sub', T('תת-מכלול', 'sub-assembly'), '110-000'), (270, 'p27-sub', T('תת-מכלול', 'sub-assembly'), '120-000'), (385, 'p27-box', T('חלק', 'part'), '130-001')]
    l2a = [(40, 'p27-box', T('חלק', 'part'), '111-001'), (105, 'p27-chg', T('חלק', 'part'), '111-002'), (170, 'p27-buy', T('בורג קנוי', 'screw'), 'MS24693')]
    l2b = [(238, 'p27-box', T('חלק', 'part'), '121-001'), (302, 'p27-box', T('חלק', 'part'), '121-002')]
    y1, y2 = 104, 192
    # links
    for cx, *_ in l1:
        s += path('M220,52 L220,78 L%s,78 L%s,%s' % (f(cx), f(cx), y1), 'p27-link')
    for cx, *_ in l2a:
        s += path('M105,%s L105,%s L%s,%s L%s,%s' % (y1 + 38, y1 + 62, f(cx), y1 + 62, f(cx), y2), 'p27-link')
    for cx, *_ in l2b:
        s += path('M270,%s L270,%s L%s,%s L%s,%s' % (y1 + 38, y1 + 62, f(cx), y1 + 62, f(cx), y2), 'p27-link')
    # where-used path, drawn over the links
    s += path('M105,%s L105,%s M105,%s L105,78' % (y2, y1 + 38, y1), 'p27-used')
    s += path('M105,78 L220,78 L220,52', 'p27-used')
    s += node(220, top[1], 130, T('מכלול עליון', 'top assembly'), '100-000', 'p27-top')
    for cx, cls, nm, num in l1:
        s += node(cx, y1, 96, nm, num, cls)
    for cx, cls, nm, num in l2a + l2b:
        s += node(cx, y2, 62, nm, num, cls)
    s += txt(220, 252, T('אדום: שינוי בחלק ⁦111-002⁩ נוגע בכל מה שמעליו', 'Red: a change to part 111-002 touches everything above it'), 'dg-lab')
    s += txt(220, 266, T('מספרי השרטוטים לדוגמה.', 'Drawing numbers are examples.'), 'dg-ax')
    return s + '</svg>'


def bom_table():
    rows = [('1', '110-000', T('תת-מכלול', 'Sub-assembly'), '1'), ('2', '120-000', T('תת-מכלול', 'Sub-assembly'), '1'), ('3', '130-001', T('חלק', 'Part'), '2')]
    h = '<div style="overflow-x:auto;margin:6px 0"><table><tr><th>%s</th><th>%s</th><th>%s</th><th>%s</th></tr>' % (T('פריט', 'Item'), T('מק"ט', 'Part no.'), T('תיאור', 'Description'), T('כמות', 'Qty'))
    for r in rows:
        h += '<tr><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>' % r
    return h + '</table></div><div class="dg-p" style="font-size:12px">' + T('רשימת החלקים של ⁦100-000⁩ (לדוגמה): כל תת-מכלול הוא שורה אחת, והחלקים שלו מופיעים ברשימה שלו.', 'Parts list of 100-000 (example): each sub-assembly is one line, and its parts are in its own list.') + '</div>'


def pin_fig():
    s = svg_open(440, 200, 'tabd', T('שרטוט טבלאי של פין', 'Tabulated drawing of a pin'))
    x0, x1, yc, r = 80, 330, 92, 26
    c = 5
    s += poly([(x0 + c, yc - r), (x1 - c, yc - r), (x1, yc - r + c), (x1, yc + r - c), (x1 - c, yc + r), (x0 + c, yc + r), (x0, yc + r - c), (x0, yc - r + c)], 'p27-pin')
    s += line(x0 + c, yc - r, x0 + c, yc + r, 'p27-edge') + line(x1 - c, yc - r, x1 - c, yc + r, 'p27-edge')
    s += line(x0 - 14, yc, x1 + 14, yc, 'p27-cl')
    # cross hole at fixed distance from the right end
    hx = x1 - 40
    s += rect(hx - 7, yc - r, 14, 2 * r, 'p27-hole') + line(hx, yc - r - 10, hx, yc + r + 10, 'p27-cl')
    # length L (letter)
    yl = yc + r + 30
    s += line(x0, yc + r + 4, x0, yl + 6, 'p27-ext') + line(x1, yc + r + 4, x1, yl + 6, 'p27-ext')
    s += line(x0, yl, x1, yl, 'p27-dim') + head(x1, yl, 0, 'p27-dimh') + head(x0, yl, math.pi, 'p27-dimh')
    s += txt((x0 + x1) / 2, yl - 5, 'L', 'p27-var')
    # diameter D (letter)
    xd = x0 - 26
    s += line(x0 - 4, yc - r, xd - 6, yc - r, 'p27-ext') + line(x0 - 4, yc + r, xd - 6, yc + r, 'p27-ext')
    s += line(xd, yc - r, xd, yc + r, 'p27-dim') + head(xd, yc - r, -math.pi / 2, 'p27-dimh') + head(xd, yc + r, math.pi / 2, 'p27-dimh')
    s += txt(xd - 6, yc + 5, 'ØD', 'p27-var', 'end')
    # fixed dims as numbers
    yh = yc - r - 22
    s += line(hx, yh - 6, hx, yc - r - 12, 'p27-ext') + line(x1, yh - 6, x1, yc - r - 4, 'p27-ext')
    s += line(hx, yh, x1, yh, 'p27-dim') + head(x1, yh, 0, 'p27-dimh') + head(hx, yh, math.pi, 'p27-dimh')
    s += txt((hx + x1) / 2, yh - 5, '8', 'dg-lab')
    s += txt(hx - 12, yc - r - 34, 'Ø3', 'dg-lab', 'end') + lead(hx - 10, yc - r - 30, hx - 4, yc - r - 2)
    s += txt(x0 + 40, yc - r - 34, '1×45°', 'dg-lab') + lead(x0 + 30, yc - r - 30, x0 + 3, yc - r + 2)
    s += txt(220, 186, T('אות כתומה: מידה שמשתנה לפי הטבלה. מספר: מידה זהה לכל המשפחה.', 'Orange letter: varies by the table. Number: the same for the whole family.'), 'dg-ax')
    return s + '</svg>'


def tab_table():
    rows = [('4711-001', '20', '6'), ('4711-002', '30', '6'), ('4711-003', '30', '8')]
    h = '<div style="overflow-x:auto;margin:6px 0"><table><tr><th>%s</th><th>L</th><th>ØD</th></tr>' % T('מק"ט', 'Part no.')
    for r in rows:
        h += '<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % r
    return h + '</table></div><div class="dg-p" style="font-size:12px">' + T('טבלת הגרסאות (ערכים לדוגמה, במ"מ).', 'The tabulation block (example values, mm).') + '</div>'


def tree_card():
    return wrap(card(T('עץ שרטוטים ותתי-מכלולים', 'Drawing tree and sub-assemblies'), tree_fig() + bom_table() +
        p('<b>עץ השרטוטים</b> מראה את כל השרטוטים של המוצר מלמעלה למטה: המכלול העליון, תתי-המכלולים והחלקים, וקו בין כל פריט למי שמכיל אותו. <b>תת-מכלול</b> הוא מכלול שנכנס כפריט אחד למכלול גדול יותר, ולכן ברשימת החלקים של המכלול העליון הוא שורה אחת. העץ עונה על השאלה "איפה החלק הזה משמש": כשמשנים חלק, עולים בעץ ובודקים כל מכלול שמעליו.',
          'The <b>drawing tree</b> shows all the drawings of a product from the top down: the top assembly, the sub-assemblies and the parts, with a line from each item to the one that contains it. A <b>sub-assembly</b> is an assembly that goes into a larger assembly as one item, so in the top assembly\'s parts list it is a single line. The tree answers "where is this part used": when a part changes, you climb the tree and check every assembly above it.') +
        src('עץ שרטוטים מלמעלה למטה לפי ' + a(DTREE, 'Engineering Drawing Tree, data item') + ' ו-' + a(ETDT, 'Eng-Tips') + '; פרק ⁦Drawing Tree⁩ ב-' + a(Y1424, 'ASME Y14.24-2012') + '; תת-מכלול לפי ' + a(MCG, 'McGill Engineering Design') + ' ו-' + a(BRX, 'Bricsys') + '; רשימת חלקים לפי ' + a(MHE, 'McGraw-Hill, Technical Graphics') + '; מבנה מוצר היררכי ב-⁦PLM⁩ לפי ' + a(WCH, 'PTC Windchill') + '.',
            'top-down drawing tree per ' + a(DTREE, 'Engineering Drawing Tree, data item') + ' and ' + a(ETDT, 'Eng-Tips') + '; the Drawing Tree section of ' + a(Y1424, 'ASME Y14.24-2012') + '; sub-assembly per ' + a(MCG, 'McGill Engineering Design') + ' and ' + a(BRX, 'Bricsys') + '; parts list per ' + a(MHE, 'McGraw-Hill, Technical Graphics') + '; hierarchical product structure in PLM per ' + a(WCH, 'PTC Windchill') + '.')))


def tab_card():
    return wrap(card(T('שרטוט טבלאי', 'Tabulated drawing'), pin_fig() + tab_table() +
        p('ב<b>שרטוט טבלאי</b> משרטטים משפחה של חלקים דומים פעם אחת. כל מידה שמשתנה בין הגרסאות מקבלת אות, וטבלה בשרטוט נותנת את הערך שלה לכל מק"ט. המק"ט בנוי ממספר השרטוט ומספר מקף, למשל ⁦4711-001⁩. המידות הקבועות נכתבות כרגיל, ולכן שינוי בהן משנה את כל המשפחה בבת אחת, וצריך לבדוק את כל השורות. בתוכנות ⁦CAD⁩ בונים את זה מטבלת תצורות.',
          'A <b>tabulated drawing</b> draws a family of similar parts once. Each dimension that differs between versions gets a letter, and a table on the drawing gives its value for each part number. The part number is the drawing number plus a dash number, for example 4711-001. Fixed dimensions are written as usual, so changing one changes the whole family at once, and every row has to be checked. CAD programs build this from a design table.') +
        src('אותיות וטבלה לפי ' + a(ETAB, 'engineeringtechnology.org') + '; מספרי מקף לפי ' + a(ETDASH, 'Eng-Tips') + '; סעיף ⁦Tabulation⁩ ב-' + a(Y1424_20, 'ASME Y14.24-2020') + ', לפי ' + a(ETTAB, 'Eng-Tips') + '; טבלת תצורות ב-⁦SOLIDWORKS⁩ לפי ' + a(CATI, 'CATI') + '.',
            'letters and the table per ' + a(ETAB, 'engineeringtechnology.org') + '; dash numbers per ' + a(ETDASH, 'Eng-Tips') + '; the Tabulation clause of ' + a(Y1424_20, 'ASME Y14.24-2020') + ', per ' + a(ETTAB, 'Eng-Tips') + '; design tables in SOLIDWORKS per ' + a(CATI, 'CATI') + '.')))


def pages():
    return [('changes', '<button class="chg-tab" onclick="showChg(\'plm\',this)">', '</div>\n\n<!-- ============ DEVIATION/WAIVER ============ -->', 'chg27a', lambda: '', tree_card),
            ('changes', '<button class="chg-tab" onclick="showChg(\'title\',this)">', '</div>\n\n<!-- ============ PLM / CONFIG MGMT ============ -->', 'chg27b', lambda: '', tab_card)]


CSS27 = '''<style>
.p27-box{fill:var(--surface);stroke:var(--muted);stroke-width:1}.p27-sub{fill:var(--surface);stroke:var(--orange);stroke-width:2}.p27-top{fill:var(--surface);stroke:var(--blue);stroke-width:2}
.p27-chg{fill:var(--surface);stroke:var(--red);stroke-width:2.2}.p27-buy{fill:var(--surface);stroke:var(--muted);stroke-width:1;stroke-dasharray:4 3}
.p27-link{fill:none;stroke:var(--muted);stroke-width:1.2}.p27-used{fill:none;stroke:var(--red);stroke-width:2.6}
.p27-pin{fill:#b8c2cf;stroke:var(--text);stroke-width:1.4}.p27-edge{stroke:var(--text);stroke-width:1}.p27-hole{fill:var(--card);stroke:var(--text);stroke-width:1;stroke-dasharray:3 2}
.p27-cl{stroke:var(--muted);stroke-width:.8;stroke-dasharray:10 3 2 3}.p27-ext{stroke:var(--muted);stroke-width:.8}.p27-dim{stroke:var(--text);stroke-width:1}.p27-dimh{fill:var(--text)}.p27-lead{stroke:var(--muted);stroke-width:.9}
.dg .p27-var{font-size:14px;font-weight:800;fill:var(--orange)}
</style>'''
