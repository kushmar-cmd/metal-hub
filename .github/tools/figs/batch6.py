"""Batch 6: quality tools (FMEA page), SPC and process capability (inspection page), heat treatment, coatings, corrosion.
Imported by build-figs.py (helpers through B). Calculations live in figs.js: CALC['pareto-ex'], 'doe-ex', 'cpk-ex', 'dpmo-ex',
'aql-ex', 'chd-ex', 'dft-ex', 'faraday-ex', 'galv-ex', 'pren-ex', 'corrate-ex'."""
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
def line(x1, y1, x2, y2, cls): return '<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (cls, f(x1), f(y1), f(x2), f(y2))
def rect(x, y, w, h, cls, rx=0): return '<rect class="%s" x="%s" y="%s" width="%s" height="%s"%s/>' % (cls, f(x), f(y), f(w), f(h), (' rx="%s"' % f(rx)) if rx else '')
def circ(x, y, r, cls): return '<circle class="%s" cx="%s" cy="%s" r="%s"/>' % (cls, f(x), f(y), f(r))
def poly(pts, cls, closed=False):
    tag = 'polygon' if closed else 'polyline'
    return '<%s class="%s" points="%s"/>' % (tag, cls, ' '.join('%s,%s' % (f(x), f(y)) for x, y in pts))
def path(d, cls): return '<path class="%s" d="%s"/>' % (cls, d)
def inp(he, en, key, val, step='any', mn=None, mx=None):
    lim = (' min="%s"' % mn if mn is not None else '') + (' max="%s"' % mx if mx is not None else '')
    return '<label>%s<input data-ex="%s" type="number" value="%s" step="%s"%s inputmode="decimal"></label>' % (T(he, en), key, val, step, lim)
def selbox(he, en, key, opts, dflt=None):
    return '<label>%s<select data-ex="%s">%s</select></label>' % (T(he, en), key, ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == dflt else '', v) for k, v in opts))
def ex_card(key, title, intro, inputs, source):
    return ('<div class="machine-card" data-fig="%s"><div class="mc-title" style="color:var(--orange)">%s</div>' % (key, title) + intro +
            '<div class="ex-in">' + ''.join(inputs) + '</div><div data-ex="out" aria-live="polite"></div>' + source + '</div>')
def gauss(x0, x1, yb, mu, sig, amp, X):
    """Polygon of a normal curve over [x0,x1] in data units, X maps data to px, baseline yb, peak height amp px."""
    pts = [(X(x0), yb)]
    n = 80
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        pts.append((X(x), yb - amp * math.exp(-0.5 * ((x - mu) / sig) ** 2)))
    pts.append((X(x1), yb))
    return pts


# ================================================================ FMEA PAGE: ROOT CAUSE AND RISK TOOLS
def fta_fig():
    o = [svg_open(440, 262, 'fta', T('עץ תקלות עם שערי ⁦OR⁩ ו-⁦AND⁩', 'Fault tree with OR and AND gates'))]
    def orgate(cx, cy):
        return path('M%s,%s Q%s,%s %s,%s Q%s,%s %s,%s Q%s,%s %s,%s Z' % (f(cx - 15), f(cy + 13), f(cx), f(cy + 5), f(cx + 15), f(cy + 13), f(cx + 13), f(cy - 4), f(cx), f(cy - 14), f(cx - 13), f(cy - 4), f(cx - 15), f(cy + 13)), 'q-gate')
    def andgate(cx, cy):
        return path('M%s,%s V%s A15,15 0 0,1 %s,%s V%s Z' % (f(cx - 15), f(cy + 13), f(cy), f(cx + 15), f(cy), f(cy + 13)), 'q-gate')
    o.append(rect(140, 8, 160, 34, 'q-box', 4))
    o.append(text(220, 23, T('דליפת שמן מהצילינדר', 'Oil leak from the cylinder'), 'dg-lab', 'middle'))
    o.append(text(220, 37, 'P ≈ 0.0150', 'dg-name', 'middle'))
    o.append(line(220, 42, 220, 52, 'q-cl')); o.append(orgate(220, 66)); o.append(text(242, 70, 'OR', 'dg-ax'))
    o.append(line(220, 79, 220, 92, 'q-cl')); o.append(line(70, 92, 360, 92, 'q-cl'))
    for x in (70, 220, 360): o.append(line(x, 92, x, 102, 'q-cl'))
    for x, p_, he, en in ((70, '0.01', 'אטם בלוי', 'Worn seal'), (220, '0.005', 'מוט שרוט', 'Scored rod')):
        o.append(circ(x, 126, 24, 'q-ev')); o.append(text(x, 130, p_, 'dg-lab', 'middle')); o.append(text(x, 164, T(he, en), 'dg-lab', 'middle'))
    o.append(rect(296, 102, 128, 30, 'q-box', 4)); o.append(text(360, 121, T('לחץ יתר שלא נבלם', 'Overpressure'), 'dg-lab', 'middle'))
    o.append(line(360, 132, 360, 143, 'q-cl')); o.append(andgate(360, 157)); o.append(text(380, 166, 'AND', 'dg-ax'))
    o.append(line(360, 170, 360, 180, 'q-cl')); o.append(line(312, 180, 408, 180, 'q-cl'))
    for x, p_, he, en in ((312, '0.02', 'עומס חריג', 'Load spike'), (408, '0.001', 'שסתום ביטחון תקוע', 'Relief valve stuck')):
        o.append(line(x, 180, x, 190, 'q-cl')); o.append(circ(x, 212, 22, 'q-ev')); o.append(text(x, 216, p_, 'dg-lab', 'middle'))
    o.append(text(312, 250, T('עומס חריג', 'Load spike'), 'dg-lab', 'middle'))
    o.append(text(404, 250, T('שסתום תקוע', 'Valve stuck'), 'dg-lab', 'middle'))
    o.append(text(338, 166, '2×10⁻⁵', 'dg-name', 'end'))
    o.append(text(14, 210, T('עיגול: אירוע בסיסי עם הסתברות', 'Circle: basic event with probability'), 'dg-ax'))
    o.append(text(14, 226, T('מלבן: אירוע שנגזר מהשער שמתחתיו', 'Box: event produced by the gate below'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def fishbone_fig():
    o = [svg_open(440, 232, 'fsh', T('דיאגרמת עצם הדג לבעיית קוטר', 'Fishbone diagram for a diameter problem'))]
    o.append(line(16, 116, 326, 116, 'q-spine'))
    o.append('<path class="m-arrowhead" d="M334,116 L322,110 L322,122 Z"/>')
    o.append(rect(336, 92, 98, 48, 'q-box', 5))
    o.append(text(385, 112, T('קוטר מחוץ', 'Diameter out'), 'dg-lab', 'middle')); o.append(text(385, 128, T('לסבולת', 'of tolerance'), 'dg-lab', 'middle'))
    bones = [(70, -1, T('אדם', 'Man'), [T('הכשרה חסרה', 'missing training')]),
             (170, -1, T('מכונה', 'Machine'), [T('חום בציר', 'spindle heat'), T('בלאי כלי', 'tool wear')]),
             (270, -1, T('שיטה', 'Method'), [T('קיזוז לא עודכן', 'offset not updated')]),
             (70, 1, T('חומר', 'Material'), [T('קשיות משתנה', 'mixed hardness')]),
             (170, 1, T('מדידה', 'Measurement'), [T('מכשיר לא מכויל', 'gauge drift')]),
             (270, 1, T('סביבה', 'Environment'), [T('טמפרטורת אולם', 'shop temperature')])]
    for x, s, lab, subs in bones:
        yt = 116 + s * 80
        o.append(line(x - 30, yt, x + 30, 116, 'q-bone'))
        o.append(text(x - 30, yt + (-6 if s < 0 else 15), lab, 'dg-name', 'middle'))
        for k, sub in enumerate(subs):
            t = 0.35 + 0.33 * k
            bx, by = x - 30 + 60 * t, yt + (116 - yt) * t
            o.append(line(bx, by, bx + 10, by, 'm-lead'))
            o.append(text(bx + 12, by + 4, sub, 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def PARETO_L():
    return [(T('שריטות', 'Scratches'), 42), (T('גרדים', 'Burrs'), 27), (T('קוטר', 'Diameter'), 14), (T('שבירת פינה', 'Chamfer'), 8), (T('מיקום חור', 'Hole pos.'), 5), (T('אחר', 'Other'), 4)]


def pareto_fig():
    data = [(n, v) for n, v in PARETO_L()]
    tot = sum(v for _, v in data)
    x0, x1, yb, yt = 46, 396, 186, 20
    o = [svg_open(440, 222, 'par', T('תרשים פארטו של פגמים', 'Pareto chart of defects'))]
    bw = (x1 - x0) / len(data)
    Y = lambda v: yb - v / 50 * (yb - yt)
    Yp = lambda pc: yb - pc / 100 * (yb - yt)
    for v in (0, 10, 20, 30, 40, 50):
        o.append(line(x0, Y(v), x1, Y(v), 'dg-grid')); o.append(text(x0 - 5, Y(v) + 4, str(v), 'dg-ax', 'end'))
    for pc in (0, 20, 40, 60, 80, 100):
        o.append(text(x1 + 5, Yp(pc) + 4, '%d%%' % pc, 'dg-ax'))
    o.append(line(x0, Yp(80), x1, Yp(80), 'm-lim'))
    cum, pts = 0, []
    for i, (n, v) in enumerate(data):
        cum += v
        bx = x0 + i * bw + 6
        o.append(rect(bx, Y(v), bw - 12, yb - Y(v), 'q-bar' + (' hi' if cum - v < 0.8 * tot else '')))
        o.append(text(bx + (bw - 12) / 2, Y(v) - 4, str(v), 'dg-lab', 'middle'))
        o.append(text(bx + (bw - 12) / 2, yb + 14, n, 'dg-ax', 'middle'))
        pts.append((x0 + i * bw + bw / 2, Yp(100 * cum / tot)))
    o.append(poly([(x0, yb)] + pts, 'q-cum'))
    for x, y in pts: o.append(circ(x, y, 2.8, 'q-cumpt'))
    o.append('<rect class="dg-frame" x="%s" y="%s" width="%s" height="%s"/>' % (x0, yt, x1 - x0, yb - yt))
    o.append(text(x1 - 4, Yp(80) - 5, '80%', 'dg-name', 'end'))
    o.append(text(220, 216, T('כמות פגמים (שמאל) · מצטבר (ימין)', 'Defect count (left) · cumulative (right)'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def doe_fig():
    o = [svg_open(440, 200, 'doe', T('ניסוי ⁦2²⁩: ריבוע התכנון וגרף אינטראקציה', '2² experiment: design square and interaction plot'))]
    # design square (NIST values 2, 4, 6, 8)
    sx, sy, s = 50, 36, 110
    o.append(rect(sx, sy, s, s, 'q-box'))
    for (cx, cy, v) in ((sx, sy + s, 2), (sx + s, sy + s, 4), (sx, sy, 6), (sx + s, sy, 8)):
        o.append(circ(cx, cy, 13, 'q-ev')); o.append(text(cx, cy + 4, str(v), 'dg-lab', 'middle'))
    o.append(text(sx + s / 2, sy + s + 30, T('גורם ⁦A⁩: נמוך ← → גבוה', 'Factor A: low → high'), 'dg-ax', 'middle'))
    o.append(text(sx - 22, sy + s / 2, 'B', 'dg-name', 'middle')); o.append(text(sx - 22, sy + s + 4, '−', 'dg-ax', 'middle')); o.append(text(sx - 22, sy + 4, '+', 'dg-ax', 'middle'))
    o.append(text(sx + s / 2, 20, T('תוצאה בכל פינה', 'response at each corner'), 'dg-lab', 'middle'))
    # interaction plot
    px0, px1, pyb, pyt = 250, 420, 160, 30
    o.append('<rect class="dg-frame" x="%s" y="%s" width="%s" height="%s"/>' % (px0, pyt, px1 - px0, pyb - pyt))
    Yv = lambda v: pyb - v / 10 * (pyb - pyt)
    xl, xh = px0 + 25, px1 - 25
    o.append(poly([(xl, Yv(2)), (xh, Yv(4))], 'q-run')); o.append(poly([(xl, Yv(6)), (xh, Yv(8))], 'q-curve2'))
    for x, v in ((xl, 2), (xh, 4)): o.append(circ(x, Yv(v), 3, 'q-pt'))
    for x, v in ((xl, 6), (xh, 8)): o.append(circ(x, Yv(v), 3, 'q-cumpt'))
    o.append(text(xh + 4, Yv(4) + 4, 'B−', 'dg-lab')); o.append(text(xh + 4, Yv(8) + 4, 'B+', 'dg-lab'))
    o.append(text(xl, pyb + 14, 'A−', 'dg-ax', 'middle')); o.append(text(xh, pyb + 14, 'A+', 'dg-ax', 'middle'))
    o.append(text((px0 + px1) / 2, 20, T('קווים מקבילים: אין אינטראקציה', 'Parallel lines: no interaction'), 'dg-lab', 'middle'))
    o.append(text((px0 + px1) / 2, 192, T('אפקט ⁦A = 2⁩, ⁦B = 4⁩, ⁦AB = 0⁩', 'Effect A = 2, B = 4, AB = 0'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def fmea_tab():
    h = ['<div id="fma-figs" class="fma-sec"><div class="dg-col">']
    h.append(card(T('ניתוח עץ תקלות', 'Fault tree analysis'), fta_fig() +
        p('עץ תקלות מתחיל באירוע העליון ויורד לסיבות. שער ⁦OR⁩: האירוע קורה אם אחת הסיבות קורית. שער ⁦AND⁩: האירוע קורה רק אם כל הסיבות קורות יחד. כאן לחץ יתר מגיע לצילינדר רק כשיש עומס חריג וגם שסתום הביטחון תקוע.',
          'A fault tree starts at the top event and works down to causes. OR gate: the event happens if any input happens. AND gate: the event happens only if all inputs happen together. Here overpressure reaches the cylinder only if there is a load spike and the relief valve is stuck.') +
        p('<b>החישוב</b> (אירועים בלתי תלויים): שער ⁦AND⁩ מכפיל: ⁦0.02 × 0.001 = 2×10⁻⁵⁩. שער ⁦OR⁩: ⁦P = 1 − (1 − 0.01)(1 − 0.005)(1 − 0.00002) = 0.0150⁩. כמעט כל הסיכון בא מהאטם ומהמוט; השסתום התקוע תורם מעט כי הוא צריך לקרות יחד עם עומס חריג.',
          '<b>The calculation</b> (independent events): an AND gate multiplies: 0.02 × 0.001 = 2×10⁻⁵. OR gate: P = 1 − (1 − 0.01)(1 − 0.005)(1 − 0.00002) = 0.0150. Almost all the risk comes from the seal and the rod; the stuck valve adds little because it must coincide with a load spike.') +
        src('סמלי השערים וכלל המכפלה בשער ⁦AND⁩ לפי ' + a('https://en.wikipedia.org/wiki/Fault_and_event_tree_analysis', 'ויקיפדיה, ⁦Fault tree analysis⁩') + '. ההסתברויות הן ערכי הדגמה.',
            'gate symbols and the product rule for an AND gate per ' + a('https://en.wikipedia.org/wiki/Fault_and_event_tree_analysis', 'Wikipedia, Fault tree analysis') + '. The probabilities are demo values.')))
    h.append(card(T('דיאגרמת עצם הדג (⁦6M⁩)', 'Fishbone diagram (6M)'), fishbone_fig() +
        p('הבעיה בראש הדג, והסיבות האפשריות על העצמות לפי קבוצות: אדם, מכונה, שיטה, חומר, מדידה וסביבה. ממלאים אותה בצוות, ואז בודקים כל סיבה בנתונים לפני שמתקנים. כדאי להתחיל מהמדידה: אם המכשיר לא מכויל, כל השאר נמדד לא נכון.',
          'The problem is at the head, and the possible causes sit on the bones by group: man, machine, method, material, measurement and environment. It is filled in as a team, and each cause is then checked with data before anything is fixed. Measurement is a good place to start: if the gauge is off, everything else is measured wrong.') +
        src(a('https://en.wikipedia.org/wiki/Ishikawa_diagram', 'ויקיפדיה, ⁦Ishikawa diagram⁩') + '. הסיבות בשרטוט הן דוגמה.',
            a('https://en.wikipedia.org/wiki/Ishikawa_diagram', 'Wikipedia, Ishikawa diagram') + '. The causes in the drawing are an example.')))
    whys = [(T('למה הקוטר גדול מהסבולת?', 'Why is the diameter over tolerance?'), T('הכלי נשחק מהר מהרגיל, והקיזוז לא הדביק את הבלאי.', 'The tool wore faster than usual and the offset did not keep up.')),
            (T('למה הכלי נשחק מהר?', 'Why did the tool wear fast?'), T('נוזל הקירור לא הגיע לקצה הלהב.', 'The coolant was not reaching the cutting edge.')),
            (T('למה הקירור לא הגיע?', 'Why was the coolant not reaching it?'), T('צינור הקירור זז אחרי החלפת כלי.', 'The coolant nozzle moved after a tool change.')),
            (T('למה הצינור זז?', 'Why did the nozzle move?'), T('התפס שלו רופף.', 'Its clamp is loose.')),
            (T('למה התפס רופף ואף אחד לא ראה?', 'Why is the clamp loose and nobody saw it?'), T('אין בדיקה שלו ברשימת הבדיקות של החלפת כלי. <b>זו סיבת השורש</b>: מוסיפים בדיקה לרשימה, לא רק מהדקים את התפס.', 'Checking it is not on the tool-change checklist. <b>This is the root cause</b>: add the check to the list, not only tighten the clamp.'))]
    body = ''.join('<div class="ex-step"><h4>%d. %s</h4><p>%s</p></div>' % (i + 1, q, ans) for i, (q, ans) in enumerate(whys))
    h.append(card(T('דוגמה פתורה: ⁦5⁩ למה', 'Worked example: 5 Whys'),
        p('שואלים "למה" על התשובה הקודמת עד שמגיעים לסיבה שאפשר לתקן בתהליך, ולא רק בחלק הזה. המספר ⁦5⁩ הוא הנחיה, לא חוק.', 'Ask "why" about each previous answer until you reach a cause that can be fixed in the process, not just on this part. Five is a guide, not a rule.') + body +
        src(a('https://en.wikipedia.org/wiki/Five_whys', 'ויקיפדיה, ⁦Five whys⁩') + '. התרחיש הוא דוגמה.', a('https://en.wikipedia.org/wiki/Five_whys', 'Wikipedia, Five whys') + '. The scenario is an example.')))
    rows = [('A', T('גרד בשפת חור', 'Burr at hole edge'), 8, 3, 4), ('B', T('שריטה בפני שטח', 'Surface scratch'), 5, 6, 5), ('C', T('הברגה חסרה', 'Missing thread'), 9, 2, 2)]
    tb = '<table class="ex-t"><tr><th>%s</th><th>%s</th><th>S</th><th>O</th><th>D</th><th>RPN</th></tr>' % (T('מצב', 'Mode'), T('תיאור', 'Description'))
    for k, d, s_, o_, d_ in rows:
        tb += '<tr><td>%s</td><td class="k">%s</td><td>%d</td><td>%d</td><td>%d</td><td><b>%d</b></td></tr>' % (k, d, s_, o_, d_, s_ * o_ * d_)
    tb += '</table>'
    h.append(card(T('דוגמה פתורה: מספר עדיפות סיכון', 'Worked example: Risk Priority Number'),
        p('לכל מצב כשל נותנים ציון ⁦1⁩ עד ⁦10⁩ לחומרה (⁦S⁩), להסתברות (⁦O⁩) ולגילוי (⁦D⁩, ⁦10⁩ = כמעט לא מתגלה), ומכפילים.', 'Each failure mode gets a 1 to 10 score for severity (S), occurrence (O) and detection (D, 10 = almost undetectable), and they are multiplied.') + tb +
        p('לפי ⁦RPN⁩ הסדר הוא ⁦B (150)⁩, ⁦A (96)⁩, ⁦C (36)⁩. אבל ל-⁦C⁩ חומרה ⁦9⁩: הוא אחרון בטבלה למרות שהכשל שלו הכי חמור. לכן מסתכלים גם על החומרה לבד; ראו בלשונית ⁦RPN⁩ את מגבלות השיטה.',
          'By RPN the order is B (150), A (96), C (36). But C has severity 9: it is last in the table although its failure is the most severe. So severity is also looked at on its own; see the RPN tab for the limits of the method.') +
        src('⁦RPN = S × O × D⁩ לפי ' + a('https://en.wikipedia.org/wiki/Failure_mode_and_effects_analysis', 'ויקיפדיה, ⁦FMEA⁩') + '. הציונים הם ערכי הדגמה.', 'RPN = S × O × D per ' + a('https://en.wikipedia.org/wiki/Failure_mode_and_effects_analysis', 'Wikipedia, FMEA') + '. The scores are demo values.')))
    h.append(card(T('ניתוח פארטו', 'Pareto analysis'), pareto_fig() +
        p('ממיינים את סוגי הפגמים מהגדול לקטן ומוסיפים קו מצטבר. בדרך כלל מעט סוגים אחראים לרוב הפגמים, ושם מתחילים. בדוגמה שלושת הסוגים הראשונים (בכתום) הם ⁦83%⁩ מהפגמים: הקו המצטבר עובר את ⁦80%⁩ בסוג השלישי.',
          'Sort the defect types from largest to smallest and add a cumulative line. Usually a few types cause most of the defects, and that is where to start. In the example the first three types (orange) are 83% of the defects: the cumulative line passes 80% at the third type.') +
        src(a('https://en.wikipedia.org/wiki/Pareto_principle', 'ויקיפדיה, ⁦Pareto principle⁩') + ' (כלל ⁦80:20⁩ הוא כלל אצבע, לא חוק). הספירות הן ערכי הדגמה.', a('https://en.wikipedia.org/wiki/Pareto_principle', 'Wikipedia, Pareto principle') + ' (80:20 is a rule of thumb, not a law). The counts are demo values.')))
    names = PARETO_L()
    h.append(ex_card('pareto-ex', T('דוגמה פתורה: פארטו מהנתונים שלכם', 'Worked example: Pareto from your data'),
        p('מכניסים כמה פגמים נספרו מכל סוג. החישוב ממיין, מחשב אחוז מצטבר, ומסמן את הסוגים שעד ⁦80%⁩.', 'Enter how many defects of each type were counted. The calculation sorts them, adds up the percentages and marks the types up to 80%.'),
        [inp(n + T(' (כמות)', ' (count)'), n + T(' (כמות)', ' (count)'), 'c%d' % i, v, 1, 0) for i, (n, v) in enumerate(names)],
        src('השיטה לפי ' + a('https://en.wikipedia.org/wiki/Pareto_principle', 'ויקיפדיה, ⁦Pareto principle⁩') + '.', 'the method per ' + a('https://en.wikipedia.org/wiki/Pareto_principle', 'Wikipedia, Pareto principle') + '.')))
    h.append(card(T('תכנון ניסויים: ניסוי מלא ⁦2²⁩', 'Design of experiments: a full 2² factorial'), doe_fig() +
        p('בודקים שני גורמים בשתי רמות, ארבע הרצות. האפקט של גורם הוא ממוצע התוצאות ברמה הגבוהה פחות הממוצע ברמה הנמוכה. אינטראקציה פירושה שהאפקט של ⁦A⁩ תלוי ברמה של ⁦B⁩: בגרף הקווים לא מקבילים.',
          'Two factors at two levels, four runs. The effect of a factor is the mean response at its high level minus the mean at its low level. Interaction means the effect of A depends on the level of B: the lines in the plot are not parallel.') +
        src('הדוגמה בשרטוט (⁦2, 4, 6, 8⁩) והחישוב לפי ' + a('https://www.itl.nist.gov/div898/handbook/pri/section5/pri5997.htm', '⁦NIST/SEMATECH e-Handbook⁩, סעיף ⁦5.5.9.9.7⁩') + '; הגדרת האפקט לפי ' + a('https://en.wikipedia.org/wiki/Factorial_experiment', 'ויקיפדיה, ⁦Factorial experiment⁩') + '.',
            'the example in the drawing (2, 4, 6, 8) and the calculation per ' + a('https://www.itl.nist.gov/div898/handbook/pri/section5/pri5997.htm', 'NIST/SEMATECH e-Handbook, section 5.5.9.9.7') + '; the effect definition per ' + a('https://en.wikipedia.org/wiki/Factorial_experiment', 'Wikipedia, Factorial experiment') + '.')))
    h.append(ex_card('doe-ex', T('דוגמה פתורה: אפקטים בניסוי ⁦2²⁩', 'Worked example: effects in a 2² experiment'),
        p('ניסוי חריטה: ⁦A⁩ = מהירות חיתוך, ⁦B⁩ = התקדמות, והתוצאה היא חספוס ⁦Ra⁩ במיקרון. מכניסים את התוצאה של כל הרצה.', 'A turning trial: A = cutting speed, B = feed, and the response is roughness Ra in µm. Enter the result of each run.'),
        [inp('⁦A−, B−⁩', 'A−, B−', 'y1', '0.8', 0.1), inp('⁦A+, B−⁩', 'A+, B−', 'y2', '0.6', 0.1), inp('⁦A−, B+⁩', 'A−, B+', 'y3', '2.0', 0.1), inp('⁦A+, B+⁩', 'A+, B+', 'y4', '1.4', 0.1)],
        src('החישוב לפי ' + a('https://www.itl.nist.gov/div898/handbook/pri/section5/pri5997.htm', '⁦NIST/SEMATECH e-Handbook⁩') + '. התוצאות הן ערכי הדגמה; בניסוי אמיתי חוזרים על כל הרצה ובודקים אם האפקט גדול מהפיזור.',
            'the calculation per ' + a('https://www.itl.nist.gov/div898/handbook/pri/section5/pri5997.htm', 'NIST/SEMATECH e-Handbook') + '. The results are demo values; in a real trial each run is repeated and the effect is compared with the scatter.')))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ INSPECTION PAGE: SPC AND CAPABILITY
CC_VALS = [0.3, -0.6, 0.9, -0.2, 0.5, -1.1, 0.2, 1.3, -0.4, 0.1, -0.8, 0.6, -0.3, 3.4, 0.4, -0.5, 1.0, -0.9, 0.2, -0.1]


def control_fig():
    x0, x1, yc, sg = 54, 400, 112, 28
    o = [svg_open(440, 228, 'cch', T('גרף בקרה עם גבולות ואזורים', 'Control chart with limits and zones'))]
    for k, cls in ((3, 'q-za'), (2, 'q-zb'), (1, 'q-zc')):
        o.append(rect(x0, yc - k * sg, x1 - x0, k * sg, cls)); o.append(rect(x0, yc, x1 - x0, k * sg, cls))
    for k in (-2, -1, 1, 2): o.append(line(x0, yc - k * sg, x1, yc - k * sg, 'q-sig'))
    o.append(line(x0, yc, x1, yc, 'q-cl')); o.append(line(x0, yc - 3 * sg, x1, yc - 3 * sg, 'q-lim')); o.append(line(x0, yc + 3 * sg, x1, yc + 3 * sg, 'q-lim'))
    for k, lab in ((3, 'UCL'), (0, 'CL'), (-3, 'LCL')):
        o.append(text(x1 + 4, yc - k * sg + 4, lab, 'dg-lab'))
    for k, z in ((2.5, 'A'), (1.5, 'B'), (0.5, 'C'), (-0.5, 'C'), (-1.5, 'B'), (-2.5, 'A')):
        o.append(text(x0 - 8, yc - k * sg + 4, z, 'dg-name', 'middle'))
    dx = (x1 - x0 - 20) / (len(CC_VALS) - 1)
    pts = [(x0 + 10 + i * dx, yc - v * sg) for i, v in enumerate(CC_VALS)]
    o.append(poly(pts, 'q-run'))
    for i, (x, y) in enumerate(pts): o.append(circ(x, y, 3.4 if abs(CC_VALS[i]) > 3 else 2.6, 'q-bad' if abs(CC_VALS[i]) > 3 else 'q-pt'))
    bx, by = pts[13]
    o.append(text(bx + 8, by + 2, T('מחוץ לגבול', 'out of limits'), 'dg-lab'))
    o.append(text((x0 + x1) / 2, 222, T('מספר המדגם (זמן)', 'sample number (time) →'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def NELSON_L():
    return [
    (1, [0.3, -0.5, 0.8, -0.2, 3.4, 0.1, -0.6, 0.4], [4], T('נקודה אחת מעבר ל-⁦3σ⁩', 'One point beyond 3σ'), 'we'),
    (2, [-0.4, 0.6, 0.3, 0.9, 0.5, 1.2, 0.4, 0.8, 0.6, 1.0, 0.3, -0.2], list(range(1, 10)), T('⁦9⁩ נקודות ברצף באותו צד', '9 points in a row on one side'), 'we8'),
    (3, [-0.3, 0.4, -1.6, -1.0, -0.4, 0.2, 0.8, 1.4, 0.5, -0.2], list(range(2, 8)), T('⁦6⁩ נקודות ברצף עולות או יורדות', '6 points in a row rising or falling'), ''),
    (4, [0.8, -0.7, 0.6, -0.9, 0.7, -0.5, 0.9, -0.8, 0.5, -0.7, 0.8, -0.6, 0.7, -0.9], list(range(14)), T('⁦14⁩ נקודות ברצף שעולות ויורדות לסירוגין', '14 points in a row alternating up and down'), ''),
    (5, [0.2, -0.4, 2.3, 1.1, 2.5, 0.3, -0.6], [2, 4], T('⁦2⁩ מתוך ⁦3⁩ מעבר ל-⁦2σ⁩ באותו צד', '2 of 3 beyond 2σ on one side'), 'we'),
    (6, [0.1, -0.5, 1.3, 1.6, 0.4, 1.2, 1.5, -0.3], [2, 3, 5, 6], T('⁦4⁩ מתוך ⁦5⁩ מעבר ל-⁦1σ⁩ באותו צד', '4 of 5 beyond 1σ on one side'), 'we'),
    (7, [0.3, -0.4, 0.2, -0.1, 0.5, -0.3, 0.1, 0.4, -0.5, 0.2, -0.2, 0.3, -0.4, 0.1, -0.3], list(range(15)), T('⁦15⁩ נקודות ברצף בתוך ⁦±1σ⁩', '15 points in a row within ±1σ'), ''),
    (8, [1.4, -1.3, 1.6, -1.5, 1.2, -1.8, 1.3, -1.2], list(range(8)), T('⁦8⁩ נקודות ברצף מחוץ ל-⁦±1σ⁩, משני הצדדים', '8 points in a row outside ±1σ, either side'), ''),
]


def nelson_minis():
    items = []
    for n, vals, hi, desc, we in NELSON_L():
        o = []
        for k in (3, -3): o.append(line(4, 35 - k * 10, 106, 35 - k * 10, 'q-lim'))
        for k in (2, 1, -1, -2): o.append(line(4, 35 - k * 10, 106, 35 - k * 10, 'q-sig'))
        o.append(line(4, 35, 106, 35, 'q-cl'))
        dx = 96 / (len(vals) - 1)
        pts = [(7 + i * dx, 35 - v * 10) for i, v in enumerate(vals)]
        o.append(poly(pts, 'q-run'))
        for i, (x, y) in enumerate(pts): o.append(circ(x, y, 2.6 if i in hi else 2, 'q-bad' if i in hi else 'q-pt'))
        tag = {'we': T(' · זהה בכללי ⁦Western Electric⁩', ' · same in Western Electric'), 'we8': T(' · ב-⁦Western Electric⁩: ⁦8⁩ נקודות', ' · Western Electric: 8 points')}.get(we, '')
        items.append((mini(110, 70, ''.join(o)), T('כלל ⁦%d⁩', 'Rule %d') % n, desc + tag))
    return grid(items)


def special_fig():
    o = [svg_open(440, 176, 'csc', T('שונות רגילה מול סיבה מיוחדת', 'Common cause versus special cause'))]
    import random
    rnd = random.Random(7)
    for panel in (0, 1):
        x0 = 16 + panel * 220; x1 = x0 + 196; yc = 88; sg = 16
        o.append(line(x0, yc, x1, yc, 'q-cl')); o.append(line(x0, yc - 3 * sg, x1, yc - 3 * sg, 'q-lim')); o.append(line(x0, yc + 3 * sg, x1, yc + 3 * sg, 'q-lim'))
        vals = [max(-2.3, min(2.3, rnd.gauss(0, 0.85))) for _ in range(18)]
        if panel:
            vals = vals[:9] + [v * 0.6 + 2.0 for v in vals[9:]]
        dx = (x1 - x0 - 12) / 17
        pts = [(x0 + 6 + i * dx, yc - v * sg) for i, v in enumerate(vals)]
        o.append(poly(pts, 'q-run'))
        for i, (x, y) in enumerate(pts): o.append(circ(x, y, 2.4, 'q-bad' if (panel and i >= 9) else 'q-pt'))
        o.append(text((x0 + x1) / 2, 16, T('שונות רגילה: תהליך יציב', 'Common cause: stable process') if not panel else T('סיבה מיוחדת: קפיצה בממוצע', 'Special cause: the mean jumps'), 'dg-lab', 'middle'))
        if panel:
            xs = pts[9][0] - dx / 2
            o.append(line(xs, yc + 3 * sg + 4, xs, yc - 3 * sg - 4, 'm-ref'))
            o.append(text(xs, 168, T('אצווה חדשה של חומר', 'new material batch'), 'dg-ax', 'middle'))
        else:
            o.append(text((x0 + x1) / 2, 168, T('הנקודות מפוזרות סביב הממוצע', 'points scatter round the mean'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def capability_fig():
    o = [svg_open(440, 196, 'cap', T('⁦Cp⁩ ו-⁦Cpk⁩: שלוש התפלגויות מול אותה סבולת', 'Cp and Cpk: three distributions against one tolerance'))]
    cases = [(0, 1 / 8, 'Cp = 1.33 · Cpk = 1.33', T('ממורכז וצר', 'centred and narrow')),
             (2 / 8, 1 / 8, 'Cp = 1.33 · Cpk = 0.67', T('צר אבל מוזז', 'narrow but shifted')),
             (0, 1 / 4, 'Cp = 0.67 · Cpk = 0.67', T('ממורכז אבל רחב', 'centred but wide'))]
    for i, (mu, sg, lab, desc) in enumerate(cases):
        x0 = 10 + i * 144; w = 132; yb = 140
        X = lambda u, x0=x0: x0 + w / 2 + u * (w * 0.62)
        pts = gauss(-0.85, 0.85, yb, mu, sg, 96 * (1 / 8) / sg, X)
        o.append(poly(pts, 'q-curve', True))
        # tails beyond limits
        for side in (-1, 1):
            tail = [p_ for p_ in pts[1:-1] if (side < 0 and p_[0] <= X(-0.5)) or (side > 0 and p_[0] >= X(0.5))]
            if tail and max(yb - y for _, y in tail) > 0.8:
                o.append(poly([(tail[0][0], yb)] + tail + [(tail[-1][0], yb)], 'q-tail', True))
        o.append(line(x0, yb, x0 + w, yb, 'dg-dash'))
        for u, l in ((-0.5, 'LSL'), (0.5, 'USL')):
            o.append(line(X(u), 26, X(u), yb + 4, 'q-lim')); o.append(text(X(u), 20, l, 'dg-ax', 'middle'))
        o.append(text(x0 + w / 2, 160, lab, 'dg-lab', 'middle')); o.append(text(x0 + w / 2, 176, desc, 'dg-ax', 'middle'))
    o.append(text(220, 192, T('אדום: חלקים מחוץ לסבולת', 'Red: parts out of tolerance'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def sixsigma_fig():
    o = [svg_open(440, 200, 'six', T('שש סיגמא וההזזה של ⁦1.5σ⁩', 'Six sigma and the 1.5σ shift'))]
    x0, x1, yb = 30, 410, 150
    X = lambda z: x0 + (z + 7.5) / 15 * (x1 - x0)
    o.append(poly(gauss(-7.5, 7.5, yb, 0, 1, 110, X), 'q-curve', True))
    sh = gauss(-7.5, 7.5, yb, 1.5, 1, 110, X)
    o.append(poly(sh, 'q-curve2'))
    tail = [p_ for p_ in sh[1:-1] if p_[0] >= X(6)]
    o.append(poly([(X(6), yb)] + tail + [(tail[-1][0], yb)], 'q-tail', True))
    o.append(line(x0, yb, x1, yb, 'dg-dash'))
    for z, l in ((-6, 'LSL = μ − 6σ'), (6, 'USL = μ + 6σ')):
        o.append(line(X(z), 24, X(z), yb + 4, 'q-lim')); o.append(text(X(z), 18, l, 'dg-ax', 'middle'))
    for z in range(-6, 7, 2): o.append(text(X(z), yb + 16, ('%+d' % z if z else '0') + 'σ', 'dg-ax', 'middle'))
    o.append(arrow(X(0), 30, X(1.5), 30, 'm-arrow')); o.append(text(X(0.75), 24, '1.5σ', 'dg-name', 'middle'))
    o.append(text(X(6) - 6, yb - 62, T('⁦3.4⁩ למיליון', '3.4 per million'), 'dg-lab', 'end'))
    o.append(text(220, 190, T('אחרי הזזה של ⁦1.5σ⁩ נשאר מרחק ⁦4.5σ⁩ לגבול העליון', 'After a 1.5σ shift, 4.5σ remain to the upper limit'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def oc_fig():
    def pa(n, c, p_):
        return sum(math.comb(n, d) * p_ ** d * (1 - p_) ** (n - d) for d in range(c + 1))
    x0, x1, yb, yt = 50, 410, 176, 20
    X = lambda p_: x0 + p_ / 0.15 * (x1 - x0)
    Y = lambda v: yb - v * (yb - yt)
    o = [svg_open(440, 214, 'ocv', T('עקומת ⁦OC⁩ של תוכנית דגימה ⁦n = 52⁩, ⁦c = 3⁩', 'OC curve of the sampling plan n = 52, c = 3'))]
    for v in (0, 0.2, 0.4, 0.6, 0.8, 1.0):
        o.append(line(x0, Y(v), x1, Y(v), 'dg-grid')); o.append(text(x0 - 5, Y(v) + 4, f(v), 'dg-ax', 'end'))
    for pc in (0, 3, 6, 9, 12, 15):
        o.append(text(X(pc / 100), yb + 15, '%d%%' % pc, 'dg-ax', 'middle'))
    o.append('<rect class="dg-frame" x="%s" y="%s" width="%s" height="%s"/>' % (x0, yt, x1 - x0, yb - yt))
    o.append(poly([(X(i * 0.0015), Y(pa(52, 3, i * 0.0015))) for i in range(101)], 'q-oc'))
    for p_ in (0.01, 0.05, 0.10):
        v = pa(52, 3, p_)
        o.append(circ(X(p_), Y(v), 3.2, 'q-cumpt')); o.append(text(X(p_) + 6, Y(v) - 5, 'Pa = %s' % ('%.3f' % v), 'dg-lab'))
    o.append(text((x0 + x1) / 2, 208, T('אחוז פגומים במנה', 'percent defective in the lot →'), 'dg-ax', 'middle'))
    o.append(text(16, (yt + yb) / 2, T('הסתברות קבלה', 'probability of acceptance'), 'dg-ax', 'middle', ' transform="rotate(-90 16 %s)"' % f((yt + yb) / 2)))
    o.append('</svg>')
    return ''.join(o)


def balloon_fig():
    o = [svg_open(440, 214, 'bln', T('שרטוט עם בלונים לבדיקה', 'Ballooned drawing for inspection'))]
    # stepped shaft, side view
    o.append(path('M36,70 H150 V58 H232 V70 H240 V140 H232 V152 H150 V140 H36 L30,134 V76 Z', 'q-part'))
    o.append(line(20, 105, 250, 105, 'm-ref'))
    # dims
    o.append(line(30, 176, 150, 176, 'm-dim')); o.append(text(90, 172, '60', 'dg-lab', 'middle'))
    o.append(line(150, 176, 232, 176, 'm-dim')); o.append(text(191, 172, '40', 'dg-lab', 'middle'))
    o.append(line(30, 168, 30, 184, 'm-lead')); o.append(line(150, 168, 150, 184, 'm-lead')); o.append(line(232, 168, 232, 184, 'm-lead'))
    o.append(text(90, 100, 'Ø30', 'dg-lab', 'middle')); o.append(text(191, 100, 'Ø40 h7', 'dg-lab', 'middle'))
    o.append(text(196, 48, 'Ra 1.6', 'dg-lab', 'middle')); o.append(text(28, 58, '1×45°', 'dg-lab'))
    balloons = [(1, 90, 124), (2, 191, 124), (3, 90, 198), (4, 191, 198), (5, 232, 40), (6, 16, 40)]
    leads = {1: (90, 104), 2: (191, 104), 3: (90, 177), 4: (191, 177), 5: (205, 46), 6: (33, 73)}
    for n, x, y in balloons:
        lx, ly = leads[n]
        o.append(line(x, y, lx, ly, 'm-lead')); o.append(circ(x, y, 9, 'q-ball')); o.append(text(x, y + 4, str(n), 'q-balltx', 'middle'))
    # inspection table
    tx = 268; rows = [('#', T('דרישה', 'Req.'), T('נמדד', 'Meas.')), ('1', 'Ø30 ±0.1', '30.04'), ('2', 'Ø40 h7', '39.985'), ('3', '60 ±0.2', '60.08'), ('4', '40 ±0.2', '39.91'), ('5', 'Ra 1.6', '1.1'), ('6', '1×45°', 'OK')]
    for i, r in enumerate(rows):
        y = 34 + i * 24
        o.append(rect(tx, y - 16, 166, 24, 'q-tbl'))
        o.append(text(tx + 12, y, r[0], 'q-balltx' if i else 'dg-ax', 'middle'))
        o.append(text(tx + 58, y, r[1], 'dg-lab' if i else 'dg-ax', 'middle')); o.append(text(tx + 132, y, r[2], 'dg-lab' if i else 'dg-ax', 'middle'))
    o.append(line(tx + 24, 18, tx + 24, 18 + 24 * 7, 'q-tbl')); o.append(line(tx + 98, 18, tx + 98, 18 + 24 * 7, 'q-tbl'))
    o.append('</svg>')
    return ''.join(o)


def spc_tab():
    h = ['<div id="insp-qfigs" class="insp-sec"><div class="dg-col">']
    h.append(card(T('גרף בקרה, גבולות בקרה ואזורים', 'Control chart, control limits and zones'), control_fig() +
        p('גרף בקרה מראה מדידות לפי סדר הזמן. הקו המרכזי (⁦CL⁩) הוא הממוצע, וגבולות הבקרה (⁦UCL⁩, ⁦LCL⁩) נמצאים ⁦3σ⁩ ממנו. גבולות הבקרה מחושבים מהתהליך עצמו, ואינם גבולות הסבולת שבשרטוט. אזור ⁦C⁩ הוא עד ⁦1σ⁩, ⁦B⁩ עד ⁦2σ⁩ ו-⁦A⁩ עד ⁦3σ⁩.',
          'A control chart shows measurements in time order. The centre line (CL) is the mean, and the control limits (UCL, LCL) are 3σ from it. Control limits come from the process itself; they are not the tolerance limits on the drawing. Zone C is up to 1σ, B up to 2σ and A up to 3σ.') +
        p('בתהליך יציב ⁦99.73%⁩ מהנקודות בתוך הגבולות. נקודה מחוץ להם, או דפוס לא אקראי בתוכם, מסמנים סיבה מיוחדת שצריך למצוא.', 'In a stable process 99.73% of points fall inside the limits. A point outside them, or a non-random pattern inside, signals a special cause to be found.') +
        src(a('https://en.wikipedia.org/wiki/Control_chart', 'ויקיפדיה, ⁦Control chart⁩') + '; שמות האזורים לפי ' + a('https://en.wikipedia.org/wiki/Western_Electric_rules', 'ויקיפדיה, ⁦Western Electric rules⁩') + '. הנקודות הן ערכי הדגמה.',
            a('https://en.wikipedia.org/wiki/Control_chart', 'Wikipedia, Control chart') + '; zone names per ' + a('https://en.wikipedia.org/wiki/Western_Electric_rules', 'Wikipedia, Western Electric rules') + '. The points are demo values.')))
    h.append(card(T('כללי ⁦Nelson⁩ וכללי ⁦Western Electric⁩', 'Nelson rules and Western Electric rules'), nelson_minis() +
        p('לכללי ⁦Western Electric⁩ ארבעה כללים: נקודה מעבר ל-⁦3σ⁩; ⁦2⁩ מתוך ⁦3⁩ מעבר ל-⁦2σ⁩; ⁦4⁩ מתוך ⁦5⁩ מעבר ל-⁦1σ⁩; ⁦8⁩ נקודות ברצף באותו צד. כללי ⁦Nelson⁩ (⁦1984⁩) מוסיפים מגמה, תנודה לסירוגין, פיזור קטן מדי ופיזור משני הצדדים. ככל שמפעילים יותר כללים, יש יותר התרעות שווא.',
          'Western Electric has four rules: a point beyond 3σ; 2 of 3 beyond 2σ; 4 of 5 beyond 1σ; 8 points in a row on one side. The Nelson rules (1984) add a trend, alternation, too little scatter and scatter on both sides. The more rules are applied, the more false alarms there are.') +
        src(a('https://en.wikipedia.org/wiki/Nelson_rules', 'ויקיפדיה, ⁦Nelson rules⁩') + ' ו-' + a('https://en.wikipedia.org/wiki/Western_Electric_rules', 'ויקיפדיה, ⁦Western Electric rules⁩') + '. הנקודות סכמטיות.',
            a('https://en.wikipedia.org/wiki/Nelson_rules', 'Wikipedia, Nelson rules') + ' and ' + a('https://en.wikipedia.org/wiki/Western_Electric_rules', 'Wikipedia, Western Electric rules') + '. The points are schematic.')))
    h.append(card(T('שונות רגילה ושונות מיוחדת', 'Common cause and special cause variation'), special_fig() +
        p('שונות רגילה באה מהמערכת עצמה: המכונה, החומר והשיטה כמו שהם. היא מפוזרת סביב הממוצע ואי אפשר להצביע על נקודה אחת. סיבה מיוחדת היא אירוע שאפשר לזהות, למשל אצווה חדשה, כלי שבור או כיול שזז. טיפול בשונות רגילה כאילו היא מיוחדת (כיוונון אחרי כל חלק) מגדיל את הפיזור.',
          'Common cause variation comes from the system itself: the machine, material and method as they are. It scatters round the mean and no single point can be blamed. A special cause is an identifiable event, such as a new batch, a broken tool or a calibration shift. Treating common variation as special (adjusting after every part) increases the scatter.') +
        src(a('https://en.wikipedia.org/wiki/Common_cause_and_special_cause_(statistics)', 'ויקיפדיה, ⁦Common cause and special cause⁩') + ' ו-' + a('https://en.wikipedia.org/wiki/Control_chart', '⁦Control chart⁩') + '. הנקודות הן ערכי הדגמה.',
            a('https://en.wikipedia.org/wiki/Common_cause_and_special_cause_(statistics)', 'Wikipedia, Common cause and special cause') + ' and ' + a('https://en.wikipedia.org/wiki/Control_chart', 'Control chart') + '. The points are demo values.')))
    h.append(card(T('יכולת תהליך: ⁦Cp⁩, ⁦Cpk⁩, ⁦Pp⁩, ⁦Ppk⁩', 'Process capability: Cp, Cpk, Pp, Ppk'), capability_fig() +
        p('⁦Cp = (USL − LSL)/6σ⁩ משווה את רוחב הסבולת לרוחב התהליך, בלי להתחשב במיקום. ⁦Cpk = min(USL − μ, μ − LSL)/3σ⁩ מתחשב גם במיקום, ולכן הוא תמיד קטן או שווה ל-⁦Cp⁩. ⁦Pp⁩ ו-⁦Ppk⁩ זהים בנוסחה, אבל ⁦σ⁩ שלהם מחושב מכל הנתונים לאורך זמן, כולל תזוזות בין מדגמים, ולכן הם בדרך כלל נמוכים יותר.',
          'Cp = (USL − LSL)/6σ compares the tolerance width with the process width, ignoring position. Cpk = min(USL − μ, μ − LSL)/3σ also accounts for position, so it is always less than or equal to Cp. Pp and Ppk use the same formulas, but their σ comes from all the data over time, including shifts between subgroups, so they are usually lower.') +
        src(a('https://en.wikipedia.org/wiki/Process_capability_index', 'ויקיפדיה, ⁦Process capability index⁩') + ' ו-' + a('https://en.wikipedia.org/wiki/Process_performance_index', '⁦Process performance index⁩') + '. ערכי ⁦Cp⁩ בשרטוט נובעים מהגאומטריה שלו.',
            a('https://en.wikipedia.org/wiki/Process_capability_index', 'Wikipedia, Process capability index') + ' and ' + a('https://en.wikipedia.org/wiki/Process_performance_index', 'Process performance index') + '. The Cp values in the drawing follow from its geometry.')))
    h.append(ex_card('cpk-ex', T('דוגמה פתורה: ⁦Cp⁩, ⁦Cpk⁩, ⁦Pp⁩, ⁦Ppk⁩ ואחוז פסולים', 'Worked example: Cp, Cpk, Pp, Ppk and expected rejects'),
        p('קוטר ⁦Ø20 ±0.05⁩. סטיית התקן בתוך המדגם (⁦σ⁩ קצר טווח) נותנת את ⁦Cp⁩ ו-⁦Cpk⁩; סטיית התקן של כל הנתונים (⁦σ⁩ כללי) נותנת את ⁦Pp⁩ ו-⁦Ppk⁩ ואת אחוז הפסולים הצפוי.', 'Diameter Ø20 ±0.05. The within-subgroup standard deviation (short-term σ) gives Cp and Cpk; the standard deviation of all the data (overall σ) gives Pp and Ppk and the expected reject rate.'),
        [inp('גבול תחתון ⁦LSL⁩ (מ"מ)', 'Lower limit LSL (mm)', 'lsl', '19.95', 0.01), inp('גבול עליון ⁦USL⁩ (מ"מ)', 'Upper limit USL (mm)', 'usl', '20.05', 0.01),
         inp('ממוצע ⁦μ⁩ (מ"מ)', 'Mean μ (mm)', 'mu', '20.01', 0.001), inp('⁦σ⁩ קצר טווח (מ"מ)', 'Short-term σ (mm)', 'sw', '0.010', 0.001, 0),
         inp('⁦σ⁩ כללי (מ"מ)', 'Overall σ (mm)', 'so', '0.012', 0.001, 0)],
        src('הנוסחאות לפי ' + a('https://en.wikipedia.org/wiki/Process_capability_index', 'ויקיפדיה, ⁦Process capability index⁩') + ' ו-' + a('https://en.wikipedia.org/wiki/Process_performance_index', '⁦Process performance index⁩') + '; ערכי המינימום המומלצים (⁦1.33⁩ לתהליך קיים, ⁦1.50⁩ לחדש) לפי הטבלה בערך הראשון. אחוז הפסולים מניח התפלגות נורמלית. הערכים הם ערכי הדגמה.',
            'the formulas per ' + a('https://en.wikipedia.org/wiki/Process_capability_index', 'Wikipedia, Process capability index') + ' and ' + a('https://en.wikipedia.org/wiki/Process_performance_index', 'Process performance index') + '; the recommended minimums (1.33 existing process, 1.50 new) per the table in the first article. The reject rate assumes a normal distribution. The values are demo values.')))
    h.append(card(T('שש סיגמא', 'Six Sigma'), sixsigma_fig() +
        p('בתהליך "שש סיגמא" יש ⁦6σ⁩ מהממוצע לכל גבול. ההנחה בשיטה היא שבטווח הארוך הממוצע זז עד ⁦1.5σ⁩, ואז נשארים ⁦4.5σ⁩ לגבול הקרוב: כ-⁦3.4⁩ פגמים למיליון הזדמנויות. בלי ההזזה, ⁦6σ⁩ הם בערך ⁦2⁩ פגמים למיליארד.',
          'A "six sigma" process has 6σ from the mean to each limit. The method assumes that over the long term the mean drifts by up to 1.5σ, leaving 4.5σ to the nearer limit: about 3.4 defects per million opportunities. Without the shift, 6σ is about 2 defects per billion.') +
        src(a('https://en.wikipedia.org/wiki/Six_Sigma', 'ויקיפדיה, ⁦Six Sigma⁩') + '. ההזזה של ⁦1.5σ⁩ היא הנחה של השיטה, לא חוק טבע.', a('https://en.wikipedia.org/wiki/Six_Sigma', 'Wikipedia, Six Sigma') + '. The 1.5σ shift is an assumption of the method, not a law of nature.')))
    h.append(ex_card('dpmo-ex', T('דוגמה פתורה: פגמים למיליון הזדמנויות ורמת סיגמא', 'Worked example: DPMO and sigma level'),
        p('בחלק יש כמה מקומות שבהם יכול להיות פגם (הזדמנויות), למשל ⁦12⁩ מידות שנבדקות. סופרים את הפגמים במנה.', 'A part has several places where a defect can occur (opportunities), for example 12 inspected dimensions. Count the defects in a lot.'),
        [inp('פגמים שנמצאו', 'Defects found', 'd', '38', 1, 0), inp('יחידות שנבדקו', 'Units inspected', 'u', '1000', 1, 1), inp('הזדמנויות לפגם ביחידה', 'Opportunities per unit', 'o', '12', 1, 1)],
        src('⁦DPMO = 10⁶ × פגמים / (יחידות × הזדמנויות)⁩ לפי ' + a('https://en.wikipedia.org/wiki/Defects_per_million_opportunities', 'ויקיפדיה, ⁦DPMO⁩') + '; רמת הסיגמא עם הזזה של ⁦1.5σ⁩ לפי ' + a('https://en.wikipedia.org/wiki/Six_Sigma', '⁦Six Sigma⁩') + '. הערכים הם ערכי הדגמה.',
            'DPMO = 10⁶ × defects / (units × opportunities) per ' + a('https://en.wikipedia.org/wiki/Defects_per_million_opportunities', 'Wikipedia, DPMO') + '; the sigma level with a 1.5σ shift per ' + a('https://en.wikipedia.org/wiki/Six_Sigma', 'Six Sigma') + '. The values are demo values.')))
    h.append(card(T('דגימת קבלה ועקומת ⁦OC⁩', 'Acceptance sampling and the OC curve'), oc_fig() +
        p('בתוכנית דגימה ⁦(n, c)⁩ בודקים ⁦n⁩ חלקים מהמנה ומקבלים אותה אם נמצאו לכל היותר ⁦c⁩ פגומים. עקומת ⁦OC⁩ מראה את הסיכוי לקבל מנה לפי אחוז הפגומים בה. מנה עם ⁦5%⁩ פגומים מתקבלת כאן ב-⁦74%⁩ מהמקרים: דגימה לא מסננת הכל.',
          'In an (n, c) sampling plan, n parts are inspected and the lot is accepted if at most c are defective. The OC curve shows the chance of accepting a lot against its percent defective. A lot with 5% defective is accepted here 74% of the time: sampling does not screen everything.') +
        src('התוכנית ⁦(52, 3)⁩ וחישוב בהתפלגות בינומית לפי ' + a('https://itl.nist.gov/div898/handbook/pmc/section2/pmc222.htm', '⁦NIST/SEMATECH e-Handbook⁩, סעיף ⁦6.2.2.2⁩') + '. טבלאות ⁦AQL⁩ לבחירת ⁦n⁩ ו-⁦c⁩: ⁦ISO 2859-1⁩.',
            'the (52, 3) plan and the binomial calculation per ' + a('https://itl.nist.gov/div898/handbook/pmc/section2/pmc222.htm', 'NIST/SEMATECH e-Handbook, section 6.2.2.2') + '. AQL tables for choosing n and c: ISO 2859-1.')))
    h.append(ex_card('aql-ex', T('דוגמה פתורה: הסתברות קבלה בתוכנית דגימה', 'Worked example: probability of acceptance of a sampling plan'),
        p('מכניסים את גודל המדגם, מספר הקבלה ואחוז הפגומים במנה. החישוב נותן את הסיכוי לקבל את המנה, ואת אחוזי הפגומים שבהם התוכנית מקבלת ⁦95%⁩ ו-⁦10%⁩ מהמנות.', 'Enter the sample size, the acceptance number and the percent defective in the lot. The calculation gives the chance of accepting the lot, and the percent defective at which the plan accepts 95% and 10% of lots.'),
        [inp('גודל מדגם ⁦n⁩', 'Sample size n', 'n', '52', 1, 1), inp('מספר קבלה ⁦c⁩', 'Acceptance number c', 'c', '3', 1, 0), inp('פגומים במנה (%)', 'Lot defective (%)', 'p', '2', 0.5, 0, 100)],
        src('⁦Pa = Σ C(n,d)·pᵈ·(1−p)ⁿ⁻ᵈ⁩ עבור ⁦d = 0…c⁩ לפי ' + a('https://itl.nist.gov/div898/handbook/pmc/section2/pmc222.htm', '⁦NIST/SEMATECH e-Handbook⁩') + '. הקירוב הבינומי מתאים כשהמנה גדולה בהרבה מהמדגם.',
            'Pa = Σ C(n,d)·pᵈ·(1−p)ⁿ⁻ᵈ for d = 0…c per ' + a('https://itl.nist.gov/div898/handbook/pmc/section2/pmc222.htm', 'NIST/SEMATECH e-Handbook') + '. The binomial approximation holds when the lot is much larger than the sample.')))
    h.append(card(T('שרטוט בלונים לבדיקה', 'Ballooned drawing for inspection'), balloon_fig() +
        p('לכל דרישה בשרטוט (מידה, סבולת גאומטרית, חספוס, הערה) מוסיפים בלון עם מספר, ובדוח הבדיקה כל שורה מתחילה באותו מספר. כך רואים שכל דרישה נבדקה, ויודעים מאיפה בא כל ערך. בבדיקת פריט ראשון לפי ⁦AS9102⁩ המספרים בבלונים תואמים לטופס ⁦3⁩.',
          'Each requirement on the drawing (dimension, geometric tolerance, roughness, note) gets a numbered balloon, and each line of the inspection report starts with the same number. This shows that every requirement was checked, and where each value came from. In an AS9102 first article inspection the balloon numbers match Form 3.') +
        src(a('https://www.qualitymag.com/articles/95613-how-to-create-an-as9102-first-article-inspection-report', '⁦Quality Magazine⁩, ⁦How to Create an AS9102 FAIR⁩') + '. השרטוט והערכים הם דוגמה.',
            a('https://www.qualitymag.com/articles/95613-how-to-create-an-as9102-first-article-inspection-report', 'Quality Magazine, How to Create an AS9102 FAIR') + '. The drawing and the values are an example.')))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ HEAT TREATMENT
def cycle_fig():
    o = [svg_open(440, 214, 'hcy', T('מחזורי חום: הקשיה והרפיה, הפגת מאמצים', 'Heat cycles: hardening and tempering, stress relieving'))]
    for i in range(2):
        x0 = 30 + i * 214; x1 = x0 + 196; yb = 180
        o.append(line(x0, 20, x0, yb, 'dg-frame')); o.append(line(x0, yb, x1, yb, 'dg-frame'))
        for y, lab in ((52, 'A3'), (72, 'A1'), (142, 'Ms')):
            o.append(line(x0, y, x1, y, 'dg-dash')); o.append(text(x1 - 2, y - 3, lab, 'dg-ax', 'end'))
        if i == 0:
            pts = [(x0, 176), (x0 + 36, 40), (x0 + 70, 40), (x0 + 80, 177), (x0 + 96, 177), (x0 + 118, 104), (x0 + 162, 104), (x0 + 192, 176)]
            o.append(poly(pts, 'h6-curve'))
            o.append(text(x0 + 52, 33, T('אוסטניט', 'austenitize'), 'dg-lab', 'middle'))
            o.append(text(x0 + 66, 162, T('כיבוי', 'quench'), 'dg-lab', 'end'))
            o.append(text(x0 + 140, 97, T('הרפיה', 'temper'), 'dg-lab', 'middle'))
            o.append(text((x0 + x1) / 2, 204, T('הקשיה ואחריה הרפיה', 'Hardening, then tempering'), 'dg-lab', 'middle'))
        else:
            pts = [(x0, 176), (x0 + 50, 96), (x0 + 118, 96)] + [(x0 + 118 + k * 7.6, 96 + 80 * (1 - math.exp(-k / 3.5))) for k in range(1, 11)]
            o.append(poly(pts, 'h6-curve'))
            o.append(text(x0 + 84, 89, T('החזקה מתחת ל-⁦A1⁩', 'hold below A1'), 'dg-lab', 'middle'))
            o.append(text(x0 + 192, 120, T('קירור איטי', 'slow cool'), 'dg-lab', 'end'))
            o.append(text((x0 + x1) / 2, 204, T('הפגת מאמצים', 'Stress relieving'), 'dg-lab', 'middle'))
        o.append(text(x0 + 4, 16, T('טמפרטורה', 'temperature'), 'dg-ax')); o.append(text(x1, yb + 12, T('זמן', 'time →'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


def quench_fig():
    o = [svg_open(440, 226, 'hqn', T('כיבוי רגיל, מרטמפרינג ואוסטמפרינג על דיאגרמת ⁦TTT⁩', 'Conventional quench, martempering and austempering on a TTT diagram'))]
    titles = [T('כיבוי רגיל', 'Conventional quench'), T('מרטמפרינג', 'Martempering'), T('אוסטמפרינג', 'Austempering')]
    for i in range(3):
        x0 = 8 + i * 146; x1 = x0 + 138; yb = 190
        X = lambda u, x0=x0: x0 + u
        o.append(line(x0, 26, x0, yb, 'dg-frame')); o.append(line(x0, yb, x1, yb, 'dg-frame'))
        o.append(poly([(X(70), 35), (X(24), 95), (X(112), 145)], 'h6-c')); o.append(poly([(X(105), 35), (X(56), 95), (X(136), 145)], 'h6-c'))
        o.append(line(x0, 150, x1, 150, 'q-lim')); o.append(text(X(134), 162, 'Ms', 'dg-ax', 'end'))
        if i == 0:
            o.append(poly([(X(4), 30), (X(10), 120), (X(16), 188)], 'h6-curve')); o.append(poly([(X(4), 30), (X(14), 95), (X(34), 188)], 'h6-curve2'))
        elif i == 1:
            o.append(poly([(X(4), 30), (X(10), 138), (X(84), 138), (X(124), 188)], 'h6-curve')); o.append(poly([(X(4), 30), (X(18), 140), (X(84), 140), (X(126), 188)], 'h6-curve2'))
        else:
            o.append(poly([(X(4), 30), (X(12), 124), (X(122), 124), (X(134), 160)], 'h6-curve3'))
            o.append(text(X(64), 141, T('ביינייט', 'bainite'), 'dg-lab', 'middle'))
        o.append(text((x0 + x1) / 2, 18, titles[i], 'dg-lab', 'middle'))
    o.append(text(220, 208, T('כתום: פני השטח · כחול מקווקו: המרכז · זמן בסקלה לוגריתמית', 'orange: surface · blue dashed: core · time on a log scale'), 'dg-ax', 'middle'))
    o.append(text(220, 222, T('הקווים השחורים: תחילת וסוף ההתמרה', 'black lines: start and end of transformation'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def carb_fig():
    x0, x1, yb, yt = 50, 400, 184, 24
    D = lambda d: x0 + d / 1.6 * (x1 - x0)
    H = lambda hv: yb - (hv - 200) / 620 * (yb - yt)
    hv = lambda d: 300 + 420 / (1 + math.exp((d - 0.9) / 0.12))
    cc = lambda d: 0.25 + 0.6 / (1 + math.exp((d - 0.75) / 0.16))
    o = [svg_open(440, 216, 'hcd', T('פרופיל קשיות ופחמן אחרי קרבורציה, ועומק השכבה המוקשית', 'Hardness and carbon profile after carburizing, and case depth'))]
    o.append('<rect class="dg-frame" x="%s" y="%s" width="%s" height="%s"/>' % (x0, yt, x1 - x0, yb - yt))
    o.append(poly([(D(i * 0.016), yb - (cc(i * 0.016) - 0.1) / 0.85 * (yb - yt) * 0.9) for i in range(101)], 'h6-curve2'))
    o.append(poly([(D(i * 0.016), H(hv(i * 0.016))) for i in range(101)], 'h6-curve'))
    chd = 0.9 + 0.12 * math.log(420 / 250 - 1)
    o.append(line(x0, H(550), x1, H(550), 'q-lim')); o.append(text(x1 - 4, H(550) - 5, '550 HV', 'dg-name', 'end'))
    o.append(line(D(chd), H(550), D(chd), yb, 'm-ref'))
    o.append(arrow(x0 + 2, yb - 12, D(chd) - 2, yb - 12, 'm-arrow')); o.append(text((x0 + D(chd)) / 2, yb - 18, 'CHD', 'dg-name', 'middle'))
    o.append(text(D(0.08), H(hv(0.05)) - 8, T('קשיות', 'hardness'), 'dg-lab'))
    o.append(text(D(1.25), H(hv(1.25)) - 8, T('קשיות הליבה', 'core hardness'), 'dg-ax'))
    o.append(text(D(0.42), yb - (cc(0.42) - 0.1) / 0.85 * (yb - yt) * 0.9 + 16, T('פחמן', 'carbon'), 'dg-lab'))
    o.append(text((x0 + x1) / 2, 204, T('מרחק מפני השטח', 'distance from the surface →'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def nitride_fig():
    x0, x1 = 40, 410
    o = [svg_open(440, 236, 'hni', T('שכבת ניטרוד: שכבת תרכובת, אזור דיפוזיה ועומק ⁦NHD⁩', 'Nitrided case: compound layer, diffusion zone and NHD'))]
    o.append(rect(x0, 22, 12, 34, 'h6-white'))
    for k in range(8):
        o.append(rect(x0 + 12 + k * 18, 22, 18, 34, 'h6-diff%d' % min(k, 7)))
    o.append(rect(x0 + 12 + 8 * 18, 22, x1 - (x0 + 12 + 8 * 18), 34, 'h6-core'))
    o.append(text(x0 + 6, 16, T('שכבת תרכובת', 'compound layer'), 'dg-ax'))
    o.append(text(x0 + 84, 72, T('אזור דיפוזיה', 'diffusion zone'), 'dg-lab', 'middle')); o.append(text(330, 72, T('ליבה', 'core'), 'dg-lab', 'middle'))
    yb, yt = 206, 84
    D = lambda u: x0 + u
    hv = lambda u: 300 + 400 * math.exp(-u / 60)
    H = lambda h: yb - 12 - (h - 300) / 400 * (yb - yt - 24)
    o.append('<rect class="dg-frame" x="%s" y="%s" width="%s" height="%s"/>' % (x0, yt, x1 - x0, yb - yt))
    o.append(poly([(D(u), H(hv(u))) for u in range(0, 371, 5)], 'h6-curve'))
    o.append(line(x0, H(300), x1, H(300), 'dg-dash')); o.append(text(x1 - 4, yb - 2, T('קשיות הליבה', 'core hardness'), 'dg-ax', 'end'))
    o.append(line(x0, H(350), x1, H(350), 'q-lim')); o.append(text(x1 - 4, H(350) - 5, T('ליבה + ⁦50 HV⁩', 'core + 50 HV'), 'dg-name', 'end'))
    un = 60 * math.log(400 / 50)
    o.append(line(D(un), H(350), D(un), yb + 14, 'm-ref')); o.append(line(x0, yb, x0, yb + 14, 'm-ref'))
    o.append(arrow(x0 + 2, yb + 10, D(un) - 2, yb + 10)); o.append(text((x0 + D(un)) / 2, yb + 24, 'NHD', 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def case_minis():
    def m(kind):
        o = ''
        if kind in ('c', 'n'):
            cls = 'h6-atom' if kind == 'c' else 'h6-atomn'; dep = 14 if kind == 'c' else 7
            o = rect(14, 18, 82, 40, 'h6-core') + rect(14, 18, 82, dep, 'h6-case') + rect(14, 58 - dep, 82, dep, 'h6-case')
            import random
            rnd = random.Random(3 if kind == 'c' else 5)
            for _ in range(16):
                x = rnd.uniform(16, 94); y = rnd.choice([rnd.uniform(4, 16), rnd.uniform(60, 68)])
                o += circ(x, y, 1.8, cls)
            o += text(102, 14, 'C' if kind == 'c' else 'N', 'dg-name', 'end')
        elif kind == 'i':
            o = rect(4, 26, 102, 20, 'h6-core') + rect(34, 26, 40, 4, 'h6-case') + rect(34, 42, 40, 4, 'h6-case')
            for k in range(4):
                xx = 38 + k * 10
                o += '<ellipse class="h6-coil" cx="%d" cy="36" rx="4" ry="17"/>' % xx
            o += line(80, 14, 86, 24, 'h6-spray') + line(86, 12, 90, 24, 'h6-spray') + line(80, 58, 86, 48, 'h6-spray') + line(86, 60, 90, 48, 'h6-spray')
        elif kind == 'f':
            o = rect(4, 40, 102, 22, 'h6-core') + rect(40, 40, 46, 5, 'h6-case')
            o += path('M44,10 L56,10 L53,26 L47,26 Z', 'm-tool3') + path('M47,26 Q50,40 53,26 Z', 'h6-flame')
            o += line(70, 20, 74, 36, 'h6-spray') + line(76, 20, 79, 36, 'h6-spray') + arrow(30, 70, 62, 70)
        else:
            o = path('M30,66 L42,14 Q55,6 68,14 L80,66 Z', 'h6-core')
            o += path('M30,66 L42,14 Q55,6 68,14 L80,66 L74,66 L63,19 Q55,14 47,19 L36,66 Z', 'h6-case')
        return mini(110, 74, o)
    return grid([
        (m('c'), T('קרבורציה', 'Carburizing'), T('הפחמן נכנס מהסביבה אל פני השטח בטמפרטורת אוסטניט, ואחר כך מכבים: שכבה קשה עם פחמן גבוה, וליבה רכה וקשוחה.', 'Carbon diffuses from the atmosphere into the surface at austenitizing temperature, then the part is quenched: a hard high-carbon case on a soft, tough core.')),
        (m('n'), T('ניטרוד', 'Nitriding'), T('חנקן נכנס לפני השטח בטמפרטורה נמוכה יותר, בלי כיבוי. השכבה דקה יותר, והעיוות קטן.', 'Nitrogen diffuses into the surface at a lower temperature, with no quench. The case is thinner and the distortion small.')),
        (m('i'), T('הקשיה באינדוקציה', 'Induction hardening'), T('סליל עם זרם חילופין מחמם מהר רק את שכבת השטח, ומיד מרססים מים. הרכב החומר לא משתנה.', 'A coil carrying alternating current quickly heats only the surface layer, which is sprayed with water straight away. The composition does not change.')),
        (m('f'), T('הקשיה בלהבה', 'Flame hardening'), T('להבה מחממת את פני השטח, והמבער וריסוס המים נעים יחד לאורך החלק.', 'A flame heats the surface, and the torch and water spray travel along the part together.')),
        (m('g'), T('שכבה מוקשית בשן גלגל', 'Hardened case on a gear tooth'), T('השכבה הקשה עוטפת את צד השן ואת תחתיתה: עמידות בשחיקה ובלחץ מגע, וליבה שסופגת זעזועים.', 'The hard case wraps the tooth flank and root: resistance to wear and contact pressure, with a core that absorbs shock.'))])


def decarb_fig():
    x0, x1, yb, yt = 50, 410, 176, 54
    o = [svg_open(440, 204, 'hdc', T('איבוד פחמן בפני השטח', 'Surface decarburization'))]
    o.append(rect(x0, 12, 46, 30, 'h6-white')); o.append(rect(x0 + 46, 12, x1 - x0 - 46, 30, 'h6-core'))
    o.append(text(x0 + 23, 32, T('רך', 'soft'), 'dg-lab dark', 'middle'))
    o.append('<rect class="dg-frame" x="%s" y="%s" width="%s" height="%s"/>' % (x0, yt, x1 - x0, yb - yt))
    o.append(line(x0, 80, x1, 80, 'dg-dash')); o.append(text(x1 - 4, 74, T('פחמן נומינלי', 'nominal carbon'), 'dg-ax', 'end'))
    o.append(poly([(x0 + u, 80 + 86 * math.exp(-u / 34)) for u in range(0, 361, 4)], 'h6-curve'))
    o.append(line(x0 + 150, 50, x0 + 150, yb, 'm-ref'))
    o.append(arrow(x0 + 2, yb - 12, x0 + 148, yb - 12)); o.append(text(x0 + 76, yb - 18, T('עומק איבוד הפחמן', 'decarburized depth'), 'dg-name', 'middle'))
    o.append(text((x0 + x1) / 2, 196, T('מרחק מפני השטח', 'distance from the surface →'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def precip_fig():
    o = [svg_open(440, 200, 'hpr', T('הקשיה בהזדקנות: המחזור ועקומת ההזדקנות', 'Precipitation hardening: the cycle and the ageing curve'))]
    x0, x1, yb = 30, 210, 160
    o.append(line(x0, 20, x0, yb, 'dg-frame')); o.append(line(x0, yb, x1, yb, 'dg-frame'))
    o.append(poly([(x0, 156), (x0 + 30, 40), (x0 + 70, 40), (x0 + 78, 156), (x0 + 96, 156), (x0 + 110, 104), (x0 + 160, 104), (x0 + 172, 156)], 'h6-curve'))
    o.append(poly([(x0 + 96, 150), (x0 + 176, 150)], 'h6-curve2'))
    o.append(text(x0 + 50, 33, T('המסה', 'solution treat'), 'dg-lab', 'middle')); o.append(text(x0 + 68, 148, T('כיבוי', 'quench'), 'dg-lab', 'end'))
    o.append(text(x0 + 135, 97, T('הזדקנות מלאכותית', 'artificial ageing'), 'dg-lab', 'middle')); o.append(text(x0 + 136, 174, T('הזדקנות טבעית (מקווקו)', 'natural ageing (dashed)'), 'dg-ax', 'middle'))
    o.append(text((x0 + x1) / 2, 186, T('טמפרטורה מול זמן', 'temperature against time'), 'dg-lab', 'middle'))
    a0, a1 = 250, 420
    o.append(line(a0, 20, a0, yb, 'dg-frame')); o.append(line(a0, yb, a1, yb, 'dg-frame'))
    pts = [(a0 + u, yb - 20 - 100 * (u / 70) ** 1.4 if u <= 70 else yb - 120 + 60 * ((u - 70) / 100) ** 1.3) for u in range(0, 171, 5)]
    o.append(poly(pts, 'h6-curve'))
    o.append(line(a0 + 70, 34, a0 + 70, yb, 'm-ref'))
    o.append(text(a0 + 30, 140, T('חסר', 'under'), 'dg-ax', 'middle')); o.append(text(a0 + 70, 32, T('שיא', 'peak'), 'dg-lab', 'middle')); o.append(text(a0 + 135, 140, T('יתר', 'over'), 'dg-ax', 'middle'))
    o.append(text((a0 + a1) / 2, 186, T('קשיות מול זמן ההזדקנות', 'hardness against ageing time'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def heat_tab():
    h = ['<div id="ht-figs" class="ht-sec"><div class="dg-col">']
    h.append(card(T('הרפיה והפגת מאמצים', 'Tempering and stress relieving'), cycle_fig() +
        p('אחרי הקשיה המרטנזיט קשה ושביר. <b>הרפיה</b> היא חימום חוזר מתחת לטמפרטורה הקריטית התחתונה (⁦A1⁩): הקשיות יורדת מעט והקשיחות עולה. <b>הפגת מאמצים</b> היא חימום מתחת ל-⁦A1⁩ אחרי ריתוך או עיבוד כבד, וקירור איטי, כדי שהחלק לא יתעוות בעיבוד הבא. המבנה כמעט לא משתנה.',
          'After hardening, martensite is hard and brittle. <b>Tempering</b> reheats it below the lower critical temperature (A1): hardness drops a little and toughness rises. <b>Stress relieving</b> heats below A1 after welding or heavy machining, then cools slowly, so the part does not distort in the next operation. The structure barely changes.') +
        src(a('https://en.wikipedia.org/wiki/Tempering_(metallurgy)', 'ויקיפדיה, ⁦Tempering⁩') + '; ' + a('https://en.wikipedia.org/wiki/Heat_treating', '⁦Heat treating⁩') + '. השרטוט סכמטי, בלי טמפרטורות; טמפרטורות לפי חומר בלשוניות "הרפיה" ו"הפגת מאמצים".',
            a('https://en.wikipedia.org/wiki/Tempering_(metallurgy)', 'Wikipedia, Tempering') + '; ' + a('https://en.wikipedia.org/wiki/Heat_treating', 'Heat treating') + '. The drawing is schematic, without temperatures; temperatures by material are in the "Tempering" and "Stress relief" tabs.')))
    h.append(card(T('מרטמפרינג ואוסטמפרינג', 'Martempering and austempering'), quench_fig() +
        p('בכיבוי רגיל פני השטח עוברים את ⁦Ms⁩ הרבה לפני המרכז, וההתמרה הלא אחידה יוצרת מאמצים, עיוות וסדקים. ב<b>מרטמפרינג</b> מכבים באמבט חם מעט מעל ⁦Ms⁩, מחכים שהטמפרטורה תשתווה בכל החתך, ורק אז מקררים: מרטנזיט עם פחות מאמצים, ואחריו הרפיה. ב<b>אוסטמפרינג</b> מחזיקים מעל ⁦Ms⁩ עד שכל האוסטניט הופך לביינייט.',
          'In a conventional quench the surface passes Ms long before the core, and the uneven transformation causes stress, distortion and cracks. In <b>martempering</b> the part is quenched into a hot bath just above Ms, held until the whole section is at one temperature, and only then cooled: martensite with less stress, followed by tempering. In <b>austempering</b> it is held above Ms until all the austenite has turned to bainite.') +
        src(a('https://en.wikipedia.org/wiki/Martempering', 'ויקיפדיה, ⁦Martempering⁩') + '; ' + a('https://en.wikipedia.org/wiki/Austempering', '⁦Austempering⁩') + '. הדיאגרמה סכמטית.', a('https://en.wikipedia.org/wiki/Martempering', 'Wikipedia, Martempering') + '; ' + a('https://en.wikipedia.org/wiki/Austempering', 'Austempering') + '. The diagram is schematic.')))
    h.append(card(T('שיטות הקשיית שטח', 'Case hardening methods'), case_minis() +
        src(a('https://en.wikipedia.org/wiki/Case-hardening', 'ויקיפדיה, ⁦Case-hardening⁩') + ' (בהקשיה בלהבה ובאינדוקציה צריך ⁦0.3–0.6%⁩ פחמן); ' + a('https://en.wikipedia.org/wiki/Induction_hardening', '⁦Induction hardening⁩') + '; ' + a('https://en.wikipedia.org/wiki/Nitriding', '⁦Nitriding⁩') + '. השרטוטים סכמטיים.',
            a('https://en.wikipedia.org/wiki/Case-hardening', 'Wikipedia, Case-hardening') + ' (flame and induction hardening need 0.3–0.6% carbon); ' + a('https://en.wikipedia.org/wiki/Induction_hardening', 'Induction hardening') + '; ' + a('https://en.wikipedia.org/wiki/Nitriding', 'Nitriding') + '. The drawings are schematic.')))
    h.append(card(T('קרבורציה ועומק השכבה המוקשית', 'Carburizing and case depth'), carb_fig() +
        p('אחרי קרבורציה וכיבוי, הפחמן והקשיות יורדים בהדרגה מפני השטח אל הליבה. <b>עומק השכבה המוקשית</b> (⁦CHD⁩) הוא המרחק מפני השטח עד הנקודה שבה הקשיות יורדת ל-⁦550 HV⁩. בהגדרה האמריקאית הגבול הוא ⁦50 HRC⁩ (כ-⁦513 HV⁩), ולכן אותו חלק נותן שם עומק גדול יותר; בשרטוט כותבים לפי איזו הגדרה.',
          'After carburizing and quenching, carbon and hardness fall gradually from the surface to the core. <b>Case depth</b> (CHD) is the distance from the surface to the point where hardness falls to 550 HV. The US definition uses 50 HRC (about 513 HV), so the same part shows a deeper case; the drawing states which definition applies.') +
        src('⁦550 HV⁩ בעומס ⁦1 kgf⁩ לפי ' + a('https://cdn.standards.iteh.ai/samples/2205/a2e478ae36a8412aacf817c5125a58fa/ISO-2639-1973.pdf', '⁦ISO 2639⁩') + ', שהוחלף ב-⁦ISO 18203⁩; ההגדרה האמריקאית לפי ' + a('https://ik.imagekit.io/agmamedia/gt/issues/0120x/case-depth.pdf', '⁦Gear Technology⁩') + '. הפרופיל סכמטי.',
            '550 HV at 1 kgf per ' + a('https://cdn.standards.iteh.ai/samples/2205/a2e478ae36a8412aacf817c5125a58fa/ISO-2639-1973.pdf', 'ISO 2639') + ', replaced by ISO 18203; the US definition per ' + a('https://ik.imagekit.io/agmamedia/gt/issues/0120x/case-depth.pdf', 'Gear Technology') + '. The profile is schematic.')))
    depths = ['0.1', '0.3', '0.5', '0.7', '0.9', '1.1', '1.3']
    vals = ['720', '700', '660', '610', '560', '500', '430']
    h.append(ex_card('chd-ex', T('דוגמה פתורה: עומק שכבה מוקשית ממדידות קשיות', 'Worked example: case depth from hardness readings'),
        p('מודדים קשיות ויקרס בחתך, בכמה מרחקים מפני השטח. העומק הוא המקום שבו הקשיות חוצה את הגבול, באינטרפולציה ליניארית בין שתי המדידות שמשני צדיו.', 'Vickers hardness is measured on a section at several distances from the surface. The depth is where the hardness crosses the limit, by linear interpolation between the two readings on either side.'),
        [inp('⁦HV⁩ ב-⁦%s⁩ מ"מ' % d, 'HV at %s mm' % d, 'h%d' % (i + 1), v, 1, 0) for i, (d, v) in enumerate(zip(depths, vals))] + [inp('קשיות הגבול (⁦HV⁩)', 'Limit hardness (HV)', 'lim', '550', 1, 1)],
        src('ההגדרה לפי ' + a('https://cdn.standards.iteh.ai/samples/2205/a2e478ae36a8412aacf817c5125a58fa/ISO-2639-1973.pdf', '⁦ISO 2639⁩') + '; שיטת האינטרפולציה לפי ' + a('https://webdesk.jsa.or.jp/preview/pre_jis_g_00557_000_000_2019_e_ed10_ch.pdf', '⁦JIS G 0557⁩') + ' (נספח ⁦A⁩, מבוסס על ⁦ISO 18203⁩). למניטרוד קובעים את הגבול כקשיות הליבה ועוד ⁦50 HV⁩. המדידות הן ערכי הדגמה.',
            'the definition per ' + a('https://cdn.standards.iteh.ai/samples/2205/a2e478ae36a8412aacf817c5125a58fa/ISO-2639-1973.pdf', 'ISO 2639') + '; the interpolation method per ' + a('https://webdesk.jsa.or.jp/preview/pre_jis_g_00557_000_000_2019_e_ed10_ch.pdf', 'JIS G 0557') + ' (Annex A, based on ISO 18203). For nitriding the limit is the core hardness plus 50 HV. The readings are demo values.')))
    h.append(card(T('ניטרוד: שכבת תרכובת ואזור דיפוזיה', 'Nitriding: compound layer and diffusion zone'), nitride_fig() +
        p('בניטרוד נוצרות שתי שכבות: <b>שכבת תרכובת</b> דקה בפני השטח (נקראת גם "השכבה הלבנה"), ומתחתיה <b>אזור דיפוזיה</b> שבו החנקן מקשה את הפלדה ויורד בהדרגה. עומק הניטרוד (⁦NHD⁩) נמדד עד הנקודה שבה הקשיות גבוהה ב-⁦50 HV⁩ מקשיות הליבה. בשרטוט מציינים בנפרד את עובי שכבת התרכובת ואת ⁦NHD⁩.',
          'Nitriding forms two layers: a thin <b>compound layer</b> at the surface (also called the "white layer"), and beneath it a <b>diffusion zone</b> where nitrogen hardens the steel and fades with depth. Nitriding hardness depth (NHD) is measured to the point where hardness is 50 HV above core hardness. The drawing states the compound layer thickness and the NHD separately.') +
        src('⁦NHD⁩ לפי ' + a('https://www.zwickroell.com/industries/metals/metals-standards/nitriding-hardness-depth-nhd-din-50190-3/', 'ZwickRoell, ⁦DIN 50190-3⁩') + ' ו-' + a('https://www.finishing.com/552/72.shtml', 'finishing.com') + ' (גם ⁦ISO 15787⁩); שתי השכבות לפי ' + a('https://en.wikipedia.org/wiki/Ferritic_nitrocarburizing', 'ויקיפדיה, ⁦Ferritic nitrocarburizing⁩') + '. הפרופיל סכמטי.',
            'NHD per ' + a('https://www.zwickroell.com/industries/metals/metals-standards/nitriding-hardness-depth-nhd-din-50190-3/', 'ZwickRoell, DIN 50190-3') + ' and ' + a('https://www.finishing.com/552/72.shtml', 'finishing.com') + ' (also ISO 15787); the two layers per ' + a('https://en.wikipedia.org/wiki/Ferritic_nitrocarburizing', 'Wikipedia, Ferritic nitrocarburizing') + '. The profile is schematic.')))
    h.append(card(T('איבוד פחמן בפני השטח', 'Decarburization'), decarb_fig() +
        p('בחימום באוויר או באווירה לא מבוקרת, החמצן מוציא פחמן מפני השטח. השכבה החיצונית רכה יותר, לא מגיעה לקשיות אחרי הקשיה, וחוזק העייפות יורד. מונעים באווירה מבוקרת או בוואקום, או משאירים תוספת עיבוד ומורידים את השכבה.',
          'When heating in air or in an uncontrolled atmosphere, oxygen removes carbon from the surface. The outer layer is softer, does not reach hardness after hardening, and fatigue strength drops. It is prevented with a controlled atmosphere or vacuum, or by leaving machining stock and removing the layer.') +
        src(a('https://en.wikipedia.org/wiki/Decarburization', 'ויקיפדיה, ⁦Decarburization⁩') + '. הפרופיל סכמטי.', a('https://en.wikipedia.org/wiki/Decarburization', 'Wikipedia, Decarburization') + '. The profile is schematic.')))
    h.append(card(T('הקשיה בהזדקנות', 'Precipitation hardening'), precip_fig() +
        p('שלושה שלבים: <b>המסה</b> בטמפרטורה גבוהה כדי שהיסודות יתמוססו, <b>כיבוי</b> כדי להשאיר אותם מומסים, ו<b>הזדקנות</b> שבה נוצרים חלקיקים זעירים שחוסמים את תנועת הנקעים. יותר מדי זמן או חום בהזדקנות מגדילים את החלקיקים והקשיות יורדת: הזדקנות יתר. כך מקשים את רוב סגסוגות האלומיניום המבניות, וגם חלק מהפלדות ומפלדות האל-חלד.',
          'Three steps: <b>solution treatment</b> at high temperature to dissolve the elements, a <b>quench</b> to keep them in solution, and <b>ageing</b>, in which tiny particles form that block dislocations. Too much time or heat in ageing coarsens the particles and hardness falls: overageing. This is how most structural aluminium alloys, and some steels and stainless steels, are hardened.') +
        src(a('https://en.wikipedia.org/wiki/Precipitation_hardening', 'ויקיפדיה, ⁦Precipitation hardening⁩') + '; ' + a('https://en.wikipedia.org/wiki/Hardening_(metallurgy)', '⁦Hardening (metallurgy)⁩') + '. השרטוט סכמטי.', a('https://en.wikipedia.org/wiki/Precipitation_hardening', 'Wikipedia, Precipitation hardening') + '; ' + a('https://en.wikipedia.org/wiki/Hardening_(metallurgy)', 'Hardening (metallurgy)') + '. The drawing is schematic.')))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ COATINGS
def anod_fig():
    o = [svg_open(440, 214, 'can', T('תא אילגון ומבנה שכבת התחמוצת', 'Anodizing cell and the oxide structure'))]
    o.append(rect(70, 8, 70, 24, 'q-box', 3)); o.append(text(105, 25, 'DC', 'dg-lab', 'middle'))
    o.append(text(80, 44, '+', 'dg-name', 'middle')); o.append(text(130, 44, '−', 'dg-name', 'middle'))
    o.append(rect(22, 72, 166, 106, 'c6-bath')); o.append(path('M20,50 V180 H190 V50', 'c6-tank'))
    o.append(rect(92, 52, 26, 108, 'c6-al')); o.append(rect(36, 56, 8, 112, 'm-tool3')); o.append(rect(166, 56, 8, 112, 'm-tool3'))
    o.append(path('M80,32 V40 H105 V52', 'q-cl')); o.append(path('M130,32 V36 H170 V56 M130,36 H40 V56', 'q-cl'))
    o.append(text(105, 196, T('החלק = אנודה (+)', 'part = anode (+)'), 'dg-lab', 'middle'))
    o.append(text(40, 210, T('קתודות (−)', 'cathodes (−)'), 'dg-ax', 'middle'))
    o.append(text(142, 146, T('חומצה', 'acid'), 'dg-ax', 'middle'))
    # oxide structure
    x0, n, w = 214, 7, 25
    o.append(rect(x0, 160, n * w, 36, 'c6-al')); o.append(rect(x0, 150, n * w, 10, 'c6-barrier'))
    for k in range(n):
        xx = x0 + k * w
        o.append(rect(xx, 40, w, 110, 'c6-ox')); o.append(rect(xx + w / 2 - 3, 40, 6, 106, 'c6-pore'))
    o.append(text(x0 + n * w / 2, 182, T('אלומיניום', 'aluminium'), 'dg-lab dark', 'middle'))
    o.append(text(x0 + n * w / 2, 30, T('תאים משושים עם נקבובית במרכז', 'hexagonal cells with a central pore'), 'dg-lab', 'middle'))
    o.append(line(x0 + n * w + 2, 155, x0 + n * w + 8, 155, 'm-lead')); o.append(text(x0 + n * w + 10, 159, T('מחסום', 'barrier'), 'dg-ax'))
    o.append(text(x0 + n * w / 2, 210, T('אטימה סוגרת את הנקבוביות', 'sealing closes the pores'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def hardanod_fig():
    o = [svg_open(440, 170, 'cha', T('אילגון קשה: חצי פנימה, חצי החוצה', 'Hard anodizing: half in, half out'))]
    for i in range(2):
        x0 = 30 + i * 150; x1 = x0 + 120
        o.append(line(x0 - 6, 70, x1 + 6, 70, 'dg-dash'))
        if i == 0:
            o.append(rect(x0, 70, 120, 70, 'c6-al')); o.append(text(x0 + 60, 150, T('לפני', 'before'), 'dg-lab', 'middle'))
        else:
            o.append(rect(x0, 90, 120, 50, 'c6-al')); o.append(rect(x0, 50, 120, 40, 'c6-ox'))
            o.append(text(x0 + 60, 150, T('אחרי', 'after'), 'dg-lab', 'middle'))
            o.append(line(x1 + 14, 50, x1 + 14, 90, 'm-dim')); o.append(text(x1 + 18, 74, 't', 'dg-name'))
            o.append(line(x0 - 14, 50, x0 - 14, 70, 'm-dim')); o.append(text(x0 - 18, 64, 't/2', 'dg-lab', 'end'))
    o.append(text(30, 40, T('פני השטח המקוריים (מקווקו)', 'original surface (dashed)'), 'dg-ax'))
    o.append(text(336, 60, T('על קוטר:', 'On a diameter:'), 'dg-lab')); o.append(text(336, 80, '+2 × t/2 = +t', 'dg-name'))
    o.append(text(336, 104, 't = 50 µm', 'dg-ax')); o.append(text(336, 120, T('⁦Ø⁩ גדל ב-⁦50 µm⁩', 'Ø grows 50 µm'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def wft_fig():
    o = [svg_open(440, 176, 'cwf', T('מד עובי רטוב ומעבר מעובי רטוב לעובי יבש', 'Wet film comb and the change from wet to dry thickness'))]
    o.append(rect(20, 130, 250, 16, 'q-part')); o.append(rect(20, 108, 250, 22, 'c6-wet'))
    o.append(rect(50, 60, 180, 20, 'c6-steel'))
    depths = [100, 104, 108, 112, 116, 120, 124, 128]
    for k, yb_ in enumerate(depths):
        xx = 58 + k * 22
        o.append(rect(xx, 80, 8, yb_ - 80, 'c6-steel'))
        if yb_ > 108: o.append(rect(xx, 108, 8, yb_ - 108, 'c6-wet'))
    o.append(rect(42, 80, 8, 50, 'c6-steel')); o.append(rect(230, 80, 8, 50, 'c6-steel'))
    o.append(text(140, 52, T('השיניים בקצוות נוגעות במתכת', 'the end teeth touch the metal'), 'dg-ax', 'middle'))
    o.append(text(145, 164, T('הקריאה: השן הקצרה ביותר שנרטבה', 'reading: the shortest tooth that got wet'), 'dg-lab', 'middle'))
    o.append(rect(300, 130, 120, 16, 'q-part')); o.append(rect(300, 116, 120, 14, 'c6-dry')); o.append(rect(300, 102, 120, 14, 'c6-ghost'))
    o.append(arrow(360, 96, 360, 112)); o.append(text(360, 88, T('הממס מתאדה', 'solvent evaporates'), 'dg-ax', 'middle'))
    o.append(text(360, 164, 'DFT = WFT × VS%', 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def adhesion_fig():
    o = [svg_open(440, 206, 'cad', T('בדיקות הידבקות: חתך שתי וערב ומשיכה', 'Adhesion tests: cross-cut and pull-off'))]
    o.append(rect(20, 24, 150, 150, 'c6-dry'))
    for k in range(6):
        v = 45 + k * 20
        o.append(line(v, 34, v, 164, 'c6-cut')); o.append(line(30, v, 160, v, 'c6-cut'))
    for (x, y) in ((65, 65), (105, 85), (125, 125), (85, 145)):
        o.append(path('M%s,%s l5,-4 l4,5 l-4,5 l-6,-1 Z' % (f(x - 4), f(y)), 'c6-flake'))
    o.append(rect(105, 105, 20, 20, 'c6-flake'))
    o.append(text(95, 194, T('⁦6⁩ חתכים לכל כיוון, עד המתכת', '6 cuts each way, down to the metal'), 'dg-lab', 'middle'))
    o.append(rect(250, 162, 170, 18, 'q-part')); o.append(rect(250, 152, 170, 10, 'c6-dry'))
    o.append(rect(305, 146, 60, 6, 'c6-glue')); o.append(rect(305, 112, 60, 34, 'c6-steel')); o.append(rect(328, 72, 14, 40, 'c6-steel'))
    o.append(arrow(335, 66, 335, 26, 'st-f')); o.append(text(345, 40, 'F', 'dg-name'))
    o.append(text(392, 132, T('דולי', 'dolly'), 'dg-lab')); o.append(text(244, 160, T('ציפוי', 'coating'), 'dg-ax', 'end'))
    o.append(text(335, 194, 'σ = 4F / (π·d²)', 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def shotpeen_fig():
    o = [svg_open(440, 196, 'csp', T('ירי כדוריות ומאמץ שיורי', 'Shot peening and residual stress'))]
    surf = 'M20,120 ' + ' '.join('Q%s,%s %s,120' % (f(32 + k * 24), f(128), f(44 + k * 24)) for k in range(8))
    o.append(rect(20, 120, 192, 60, 'q-part')); o.append(rect(20, 120, 192, 20, 'c6-comp'))
    o.append(path(surf, 'q-cl'))
    for k, (x, y) in enumerate(((50, 40), (98, 70), (146, 30), (188, 62))):
        o.append(circ(x, y, 9, 'c6-shot')); o.append(arrow(x, y + 12, x, y + 36))
    o.append(text(116, 154, T('שכבה בלחיצה', 'compressed layer'), 'dg-lab', 'middle'))
    x0, x1, yz = 250, 420, 84
    o.append(line(x0, 20, x0, 176, 'dg-frame')); o.append(line(x0, yz, x1, yz, 'q-cl'))
    o.append(poly([(x0, 140), (x0 + 15, 152), (x0 + 40, 140), (x0 + 70, yz), (x0 + 100, 74), (x0 + 140, 78), (x1, 81)], 'h6-curve'))
    o.append(text(x1, yz - 16, T('מתיחה', 'tension'), 'dg-ax', 'end')); o.append(text(x1, 172, T('לחיצה', 'compression'), 'dg-ax', 'end'))
    o.append(text((x0 + x1) / 2, 192, T('מאמץ שיורי מול עומק', 'residual stress against depth →'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def plating_fig():
    o = [svg_open(440, 196, 'cpl', T('תא ציפוי גלווני', 'Electroplating cell'))]
    o.append(rect(170, 6, 100, 24, 'q-box', 3)); o.append(text(220, 23, 'DC', 'dg-lab', 'middle'))
    o.append(rect(62, 64, 316, 112, 'c6-bath')); o.append(path('M60,44 V178 H380 V44', 'c6-tank'))
    o.append(rect(96, 48, 18, 116, 'c6-ni')); o.append(path('M310,48 H332 V96 H350 V150 H310 Z', 'q-part')); o.append(path('M310,48 H332 V96 H350 V150 H310 Z', 'c6-plate'))
    o.append(path('M190,30 V38 H105 V48', 'q-cl')); o.append(path('M250,30 V38 H320 V48', 'q-cl'))
    o.append(text(96, 40, '+', 'dg-name')); o.append(text(330, 40, '−', 'dg-name'))
    for k, (x, y) in enumerate(((150, 96), (196, 118), (244, 92), (270, 132))):
        o.append(circ(x, y, 7, 'c6-ion'))
        o.append(arrow(x + 9, y, x + 30, y))
    o.append(text(105, 192, T('אנודה: מתכת הציפוי', 'anode: plating metal'), 'dg-lab', 'middle'))
    o.append(text(330, 192, T('החלק = קתודה', 'part = cathode'), 'dg-lab', 'middle'))
    o.append(text(220, 160, T('יוני מתכת נעים לחלק ומתגבשים עליו', 'metal ions move to the part and deposit on it'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def thermal_fig():
    o = [svg_open(440, 186, 'cts', T('ריסוס תרמי: חלקיקים מותכים נמעכים לספלאטים', 'Thermal spray: molten particles flatten into splats'))]
    o.append(path('M16,70 H92 L112,82 V92 L92,104 H16 Z', 'm-tool3'))
    o.append(path('M112,84 L230,60 L230,116 L112,90 Z', 'h6-flame'))
    for k, (x, y, r) in enumerate(((140, 86, 4), (170, 78, 4.5), (200, 96, 4), (230, 84, 4.5), (262, 92, 4), (290, 82, 4))):
        o.append(circ(x, y, r, 'c6-ion'))
    o.append(rect(372, 20, 26, 150, 'q-part'))
    import random
    rnd = random.Random(11)
    for row in range(9):
        for col in range(3):
            y = 26 + row * 16 + rnd.uniform(-3, 3); x = 316 + col * 18 + rnd.uniform(-2, 2)
            o.append('<ellipse class="c6-splat" cx="%s" cy="%s" rx="7" ry="10"/>' % (f(x + 14), f(y + 4)))
    for (x, y) in ((340, 60), (352, 110), (334, 140)): o.append(circ(x, y, 2.2, 'c6-pore2'))
    o.append(text(60, 126, T('אקדח (להבה או פלזמה)', 'gun (flame or plasma)'), 'dg-lab', 'middle'))
    o.append(text(220, 140, T('חלקיקים מותכים', 'molten particles'), 'dg-lab', 'middle'))
    o.append(text(346, 182, T('ספלאטים, נקבוביות', 'splats, pores'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def cvdpvd_fig():
    o = [svg_open(440, 206, 'ccv', T('ציפוי ⁦CVD⁩ וציפוי ⁦PVD⁩ (התזה)', 'CVD and PVD (sputtering) coating'))]
    o.append(rect(20, 60, 180, 70, 'q-box', 8))
    for y in (52, 138):
        o.append(poly([(30 + k * 10, y + (4 if k % 2 else -4)) for k in range(17)], 'h6-coil'))
    o.append(rect(70, 104, 80, 14, 'q-part')); o.append(rect(70, 99, 80, 5, 'c6-plate'))
    o.append(arrow(2, 86, 34, 86)); o.append(arrow(186, 86, 218, 86))
    for (x, y) in ((60, 80), (90, 74), (122, 82), (150, 76)): o.append(circ(x, y, 3, 'c6-gas'))
    o.append(text(110, 24, 'CVD', 'dg-name', 'middle'))
    o.append(text(18, 160, T('גזים נכנסים', 'gases in'), 'dg-ax')); o.append(text(206, 160, T('תוצרי לוואי', 'by-products'), 'dg-ax', 'end'))
    o.append(text(110, 186, T('החלק החם: התגובה יוצרת שכבה', 'hot part: the reaction forms a film'), 'dg-lab', 'middle'))
    o.append(rect(240, 32, 190, 140, 'q-box', 10))
    o.append(rect(270, 40, 130, 14, 'm-tool3')); o.append(text(410, 52, '−', 'dg-name'))
    o.append(rect(290, 150, 90, 10, 'q-part')); o.append(rect(290, 145, 90, 5, 'c6-plate'))
    for x in (290, 330, 370):
        o.append(arrow(x, 120, x + 6, 60, 'c6-ar')); o.append(arrow(x + 16, 62, x + 10, 140, 'm-arrow'))
    o.append(text(335, 24, 'PVD', 'dg-name', 'middle'))
    o.append(text(250, 102, 'Ar⁺', 'dg-lab')); o.append(text(420, 102, T('אטומים', 'atoms'), 'dg-ax', 'end'))
    o.append(text(335, 186, T('ואקום: יוני ארגון עוקרים אטומים מהמטרה', 'Ar ions knock atoms off the target'), 'dg-lab', 'middle'))
    o.append(text(335, 200, T('והם נוחתים על החלק', 'and they land on the part'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def paint_fig():
    o = [svg_open(440, 176, 'cpt', T('שכבות במערכת צבע', 'Layers of a paint system'))]
    prof = lambda y0: 'M20,%s ' % f(y0) + ' '.join('L%s,%s' % (f(20 + k * 10), f(y0 + (5 if k % 2 else 0))) for k in range(1, 27))
    o.append(path(prof(126) + ' V170 H20 Z', 'q-part'))
    o.append(path(prof(126) + ' V112 H20 Z', 'c6-l1'))
    o.append(rect(20, 88, 260, 24, 'c6-l2')); o.append(rect(20, 64, 260, 24, 'c6-l3'))
    for y, lab in ((150, T('פלדה מנוקה בהתזה', 'blast-cleaned steel')), (120, T('פריימר', 'primer')), (100, T('שכבת ביניים', 'intermediate coat')), (76, T('שכבה עליונה', 'topcoat'))):
        o.append(line(282, y, 300, y, 'm-lead')); o.append(text(304, y + 4, lab, 'dg-lab'))
    o.append(line(14, 64, 14, 121, 'm-dim')); o.append(text(10, 50, T('עובי יבש כולל', 'total DFT'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def mask_fig():
    o = [svg_open(440, 186, 'cms', T('מיסוך לפני ציפוי', 'Masking before coating'))]
    o.append(rect(40, 50, 300, 110, 'c6-coatbox')); o.append(rect(46, 56, 288, 98, 'q-part'))
    o.append(rect(90, 56, 30, 60, 'm-hole2')); o.append(rect(86, 40, 38, 22, 'c6-mask', 4)); o.append(path('M92,62 V112 H118 V62', 'c6-maskln'))
    for k in range(6): o.append(line(90, 64 + k * 9, 120, 68 + k * 9, 'm-lead'))
    o.append(rect(170, 50, 70, 8, 'c6-mask'))
    o.append(rect(280, 22, 18, 34, 'q-part')); o.append(rect(276, 16, 26, 26, 'c6-mask', 4))
    o.append(rect(330, 90, 14, 40, 'c6-mask'))
    o.append(text(105, 178, T('פקק בחור מוברג', 'plug in a threaded hole'), 'dg-lab', 'middle'))
    o.append(text(205, 40, T('סרט על משטח מגע', 'tape on a contact face'), 'dg-lab', 'middle'))
    o.append(text(289, 10, T('כיפה על פין', 'cap on a stud'), 'dg-ax', 'middle'))
    o.append(text(337, 174, T('מגע חשמלי', 'electrical contact'), 'dg-ax', 'middle'))
    o.append(text(190, 112, T('כתום: הציפוי', 'orange: the coating'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def METALS_L():
    return [('ni', T('ניקל (⁦Ni²⁺⁩)', 'Nickel (Ni²⁺)')), ('cu', T('נחושת (⁦Cu²⁺⁩)', 'Copper (Cu²⁺)')), ('zn', T('אבץ (⁦Zn²⁺⁩)', 'Zinc (Zn²⁺)')), ('ag', T('כסף (⁦Ag⁺⁩)', 'Silver (Ag⁺)'))]


def coat_tab():
    h = ['<div id="coat-figs" class="coat-sec"><div class="dg-col">']
    h.append(card(T('אילגון: התא ומבנה השכבה', 'Anodizing: the cell and the layer'), anod_fig() +
        p('באילגון החלק מאלומיניום הוא האנודה באמבט חומצה, והזרם הופך את פני השטח לתחמוצת אלומיניום. השכבה בנויה משכבת מחסום דקה וצפופה ליד המתכת, ומעליה תאים עם נקבוביות מקבילות. הנקבוביות קולטות צבע, ואחר כך אוטמים אותן.',
          'In anodizing the aluminium part is the anode in an acid bath, and the current converts its surface into aluminium oxide. The layer has a thin, dense barrier layer next to the metal, and above it cells with parallel pores. The pores take up dye, and are then sealed.') +
        src(a('https://en.wikipedia.org/wiki/Anodizing', 'ויקיפדיה, ⁦Anodizing⁩') + '; ' + a('https://en.wikipedia.org/wiki/Anodic_aluminium_oxide', '⁦Anodic aluminium oxide⁩') + '. השרטוט סכמטי ולא בקנה מידה.',
            a('https://en.wikipedia.org/wiki/Anodizing', 'Wikipedia, Anodizing') + '; ' + a('https://en.wikipedia.org/wiki/Anodic_aluminium_oxide', 'Anodic aluminium oxide') + '. The drawing is schematic and not to scale.')))
    h.append(card(T('אילגון קשה ושינוי המידה', 'Hard anodizing and the change in size'), hardanod_fig() +
        p('השכבה גדלה גם לתוך המתכת וגם החוצה, בערך חצי-חצי. לכן כל משטח גדל בחצי מעובי השכבה, וקוטר גדל בעובי שלם. כשמבקשים עובי שכבה, הכוונה לעובי הכולל (פנימה והחוצה), ומשאירים לכך מקום בסבולת של מידות לפני הציפוי.',
          'The layer grows both into the metal and outwards, roughly half and half. So each surface grows by half the coating thickness, and a diameter grows by a full thickness. A specified coating thickness means the total (in and out), and room for it is left in the pre-coating tolerances.') +
        src('חלוקה שווה פנימה והחוצה לפי ' + a('https://engineersedge.com/chromic_anodize.htm', '⁦Engineers Edge⁩') + ' ו-' + a('https://finishing.com/78/99.shtml', 'finishing.com') + '; העובי הנקוב כולל את שני החלקים לפי ' + a('https://www.finishing.com/173/84.shtml', 'finishing.com') + '. ⁦50 µm⁩ הוא ערך הדגמה; היחס משתנה עם תנאי התהליך.',
            'equal growth in and out per ' + a('https://engineersedge.com/chromic_anodize.htm', 'Engineers Edge') + ' and ' + a('https://finishing.com/78/99.shtml', 'finishing.com') + '; the specified thickness includes both parts per ' + a('https://www.finishing.com/173/84.shtml', 'finishing.com') + '. 50 µm is a demo value; the ratio varies with process conditions.')))
    h.append(card(T('עובי צבע רטוב ויבש', 'Wet and dry film thickness'), wft_fig() +
        p('מד עובי רטוב הוא מסרק עם שיניים באורכים שונים. לוחצים אותו לצבע הטרי ומסתכלים אילו שיניים נרטבו. אחרי הייבוש הממס מתאדה, ונשאר רק החלק המוצק: ⁦DFT = WFT × VS%/100⁩, כש-⁦VS⁩ הוא אחוז המוצקים בנפח.',
          'A wet film gauge is a comb with teeth of different lengths. It is pressed into the fresh paint and you see which teeth got wet. After drying the solvent evaporates and only the solids remain: DFT = WFT × VS%/100, where VS is the volume solids.') +
        src(a('https://en.wikipedia.org/wiki/Volume_solid', 'ויקיפדיה, ⁦Volume solid⁩') + '; ' + a('https://dl.defelsko.com/pdf/literature/DeFelsko-WFT-DFT-ReferenceChart.pdf', 'DeFelsko, ⁦WFT-DFT Reference Chart⁩') + '.', a('https://en.wikipedia.org/wiki/Volume_solid', 'Wikipedia, Volume solid') + '; ' + a('https://dl.defelsko.com/pdf/literature/DeFelsko-WFT-DFT-ReferenceChart.pdf', 'DeFelsko, WFT-DFT Reference Chart') + '.')))
    h.append(ex_card('dft-ex', T('דוגמה פתורה: עובי רטוב נדרש וכיסוי', 'Worked example: required wet thickness and coverage'),
        p('לפי העובי היבש הנדרש ואחוז המוצקים בגיליון הנתונים של הצבע, מחשבים איזה עובי רטוב למרוח, וכמה שטח ליטר צבע מכסה בתיאוריה.', 'From the required dry thickness and the volume solids on the paint data sheet, find the wet thickness to apply and how much area a litre covers in theory.'),
        [inp('עובי יבש נדרש (מיקרון)', 'Required DFT (µm)', 'dft', '100', 5, 1), inp('מוצקים בנפח (%)', 'Volume solids (%)', 'vs', '65', 1, 1, 100), inp('מדלל שהוסף (%)', 'Thinner added (%)', 'th', '20', 1, 0)],
        src('⁦WFT = DFT × (100 + מדלל%) / VS%⁩ לפי ' + a('https://www.slideshare.net/slideshow/painting-consumables-calculation-details-pdf/271097930', '⁦Paint School⁩') + ' (הדוגמה שם: ⁦185⁩ מיקרון), ובהתאמה לטבלת ' + a('https://dl.defelsko.com/pdf/literature/DeFelsko-WFT-DFT-ReferenceChart.pdf', 'DeFelsko') + '; כיסוי תיאורטי ⁦10 × VS% / DFT⁩ מ"ר לליטר לפי ' + a('https://www.resene.co.nz/homeown/problem-solver/paint-equations.htm', 'Resene') + ' ו-' + a('https://info.wattyl.com.au/Content/Docs/P&M_20210615_InfoSheets_I-09%20COATING%20COVERAGE%20COSTS%20&%20CALCULATIONS.pdf', 'Wattyl') + '. בפועל יש פחת, והכיסוי קטן יותר.',
            'WFT = DFT × (100 + thinner%) / VS% per ' + a('https://www.slideshare.net/slideshow/painting-consumables-calculation-details-pdf/271097930', 'Paint School') + ' (its example: 185 µm), consistent with the ' + a('https://dl.defelsko.com/pdf/literature/DeFelsko-WFT-DFT-ReferenceChart.pdf', 'DeFelsko') + ' chart; theoretical coverage 10 × VS% / DFT m²/L per ' + a('https://www.resene.co.nz/homeown/problem-solver/paint-equations.htm', 'Resene') + ' and ' + a('https://info.wattyl.com.au/Content/Docs/P&M_20210615_InfoSheets_I-09%20COATING%20COVERAGE%20COSTS%20&%20CALCULATIONS.pdf', 'Wattyl') + '. Real losses make the coverage smaller.')))
    h.append(card(T('בדיקות הידבקות של ציפוי', 'Coating adhesion tests'), adhesion_fig() +
        p('<b>חתך שתי וערב</b> (⁦ISO 2409⁩): חותכים סריג עד המתכת, מדביקים סרט ומושכים, ומדרגים ⁦0⁩ עד ⁦5⁩: ⁦0⁩ = שולי החתכים חלקים ושום ריבוע לא התקלף, ⁦1⁩ = עד ⁦5%⁩ מהשטח, ⁦2⁩ = ⁦5–15%⁩, ⁦3⁩ = ⁦15–35%⁩, ⁦4⁩ = ⁦35–65%⁩, ⁦5⁩ = יותר. המרווח בין החתכים: ⁦1⁩ מ"מ לציפוי עד ⁦60⁩ מיקרון על מתכת, ⁦2⁩ מ"מ עד ⁦120⁩, ⁦3⁩ מ"מ עד ⁦250⁩. הבדיקה לא מתאימה לציפוי עבה מ-⁦250⁩ מיקרון.',
          '<b>Cross-cut</b> (ISO 2409): cut a lattice down to the metal, apply tape and pull, and grade 0 to 5: 0 = cut edges smooth and no square detached, 1 = up to 5% of the area, 2 = 5–15%, 3 = 15–35%, 4 = 35–65%, 5 = more. Cut spacing: 1 mm for coatings up to 60 µm on metal, 2 mm up to 120, 3 mm up to 250. The test does not suit coatings thicker than 250 µm.') +
        p('<b>משיכה</b> (⁦ISO 4624⁩): מדביקים דולי, מושכים בניצב עד שמשהו נשבר, ורושמים את המאמץ ואת מקום השבר: בתוך שכבה (שבר קוהזיבי) או בין שכבות (שבר אדהזיבי). דוגמה: דולי ⁦Ø20⁩ מ"מ שנתלש ב-⁦4.7⁩ קילו-ניוטון: ⁦σ = 4 × 4700 / (π × 20²) = 15.0⁩ מגה-פסקל.',
          '<b>Pull-off</b> (ISO 4624): glue a dolly, pull it square to the surface until something breaks, and record the stress and where it broke: within a layer (cohesive) or between layers (adhesive). Example: a Ø20 mm dolly that breaks at 4.7 kN: σ = 4 × 4700 / (π × 20²) = 15.0 MPa.') +
        src('תחום ⁦ISO 2409⁩ ושש הדרגות לפי ' + a('https://www.iso.org/standard/76041.html', '⁦ISO 2409:2020⁩') + '; האחוזים לכל דרגה לפי ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11673162', 'פטנט ⁦US 11673162⁩') + ' שמצטט את התקן; המרווחים לפי ' + a('https://www.gardco.com/Products/Adhesion-Testers/Cross-Cut-Testers/Crosshatch-Kit%2C-6-edges/c/p-5846', 'Gardco') + '; אופי השבר לפי ' + a('https://www.manualslib.com/manual/1290315/Elcometer-510.html?page=12', 'מדריך ⁦Elcometer 510⁩') + '. הדולי והכוח בדוגמה הם ערכי הדגמה.',
            'the ISO 2409 scope and six grades per ' + a('https://www.iso.org/standard/76041.html', 'ISO 2409:2020') + '; the percentage for each grade per ' + a('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11673162', 'patent US 11673162') + ', which quotes the standard; the spacings per ' + a('https://www.gardco.com/Products/Adhesion-Testers/Cross-Cut-Testers/Crosshatch-Kit%2C-6-edges/c/p-5846', 'Gardco') + '; the nature of fracture per the ' + a('https://www.manualslib.com/manual/1290315/Elcometer-510.html?page=12', 'Elcometer 510 manual') + '. The dolly and force are demo values.')))
    h.append(card(T('ירי כדוריות', 'Shot peening'), shotpeen_fig() +
        p('כדוריות פוגעות בפני השטח ומותחות אותם פלסטית. השכבה העליונה רוצה להתרחב והחומר שמתחתיה מחזיק אותה, ולכן נשאר בה מאמץ לחיצה. מאמץ לחיצה מקשה על סדקים להתחיל ולגדול, וכך עמידות העייפות עולה. מתחת לשכבה יש מתיחה קטנה שמאזנת.',
          'Shot strikes the surface and stretches it plastically. The top layer wants to expand and the material below holds it back, so it is left in compression. Compression makes it harder for cracks to start and grow, so fatigue life improves. Below the layer a small tension balances it.') +
        src(a('https://en.wikipedia.org/wiki/Shot_peening', 'ויקיפדיה, ⁦Shot peening⁩') + '; ' + a('https://en.wikipedia.org/wiki/Residual_stress', '⁦Residual stress⁩') + '. העקומה סכמטית.', a('https://en.wikipedia.org/wiki/Shot_peening', 'Wikipedia, Shot peening') + '; ' + a('https://en.wikipedia.org/wiki/Residual_stress', 'Residual stress') + '. The curve is schematic.')))
    h.append(card(T('ציפוי גלווני', 'Electroplating'), plating_fig() +
        p('החלק הוא הקתודה, והאנודה היא בדרך כלל גוש ממתכת הציפוי שמתמוסס ומחדש את היונים באמבט. כמות המתכת שנוחתת יחסית למטען החשמלי שעבר (חוק פאראדיי). בפינות ובקצוות צפיפות הזרם גבוהה יותר, והציפוי שם עבה יותר.',
          'The part is the cathode, and the anode is usually a block of the plating metal that dissolves and replenishes the ions in the bath. The amount of metal deposited is proportional to the electric charge passed (Faraday\'s law). At corners and edges the current density is higher and the coating is thicker.') +
        src(a('https://en.wikipedia.org/wiki/Electroplating', 'ויקיפדיה, ⁦Electroplating⁩') + '; ' + a('https://en.wikipedia.org/wiki/Faraday%27s_laws_of_electrolysis', '⁦Faraday\'s laws of electrolysis⁩') + '.', a('https://en.wikipedia.org/wiki/Electroplating', 'Wikipedia, Electroplating') + '; ' + a('https://en.wikipedia.org/wiki/Faraday%27s_laws_of_electrolysis', 'Faraday\'s laws of electrolysis') + '.')))
    h.append(ex_card('faraday-ex', T('דוגמה פתורה: עובי ציפוי לפי חוק פאראדיי', 'Worked example: plating thickness by Faraday\'s law'),
        p('מכניסים מתכת, צפיפות זרם, שטח, זמן ונצילות זרם. החישוב נותן מסה, עובי ממוצע וקצב שקיעה.', 'Enter the metal, current density, area, time and current efficiency. The calculation gives the mass, the average thickness and the deposition rate.'),
        [selbox('מתכת', 'Metal', 'm', METALS_L()), inp('צפיפות זרם (אמפר לדצ"מ²)', 'Current density (A/dm²)', 'j', '2', 0.1, 0), inp('שטח (דצ"מ²)', 'Area (dm²)', 'a', '1', 0.1, 0),
         inp('זמן (דקות)', 'Time (min)', 't', '60', 1, 0), inp('נצילות זרם (%)', 'Current efficiency (%)', 'e', '95', 1, 1, 100)],
        src('⁦m = I·t·M·η / (z·F)⁩, ⁦F = 96,485⁩ קולון למול, לפי ' + a('https://en.wikipedia.org/wiki/Faraday%27s_laws_of_electrolysis', 'ויקיפדיה, ⁦Faraday\'s laws⁩') + '; מסה מולרית וצפיפות לפי ויקיפדיה: ' + a('https://en.wikipedia.org/wiki/Nickel', '⁦Nickel⁩') + ', ' + a('https://en.wikipedia.org/wiki/Copper', '⁦Copper⁩') + ', ' + a('https://en.wikipedia.org/wiki/Zinc', '⁦Zinc⁩') + ', ' + a('https://en.wikipedia.org/wiki/Silver', '⁦Silver⁩') + '. הנצילות היא ערך הדגמה ומשתנה עם האמבט; העובי הוא ממוצע, ובפינות הוא גדול יותר.',
            'm = I·t·M·η / (z·F), F = 96,485 C/mol, per ' + a('https://en.wikipedia.org/wiki/Faraday%27s_laws_of_electrolysis', 'Wikipedia, Faraday\'s laws') + '; molar mass and density per Wikipedia: ' + a('https://en.wikipedia.org/wiki/Nickel', 'Nickel') + ', ' + a('https://en.wikipedia.org/wiki/Copper', 'Copper') + ', ' + a('https://en.wikipedia.org/wiki/Zinc', 'Zinc') + ', ' + a('https://en.wikipedia.org/wiki/Silver', 'Silver') + '. The efficiency is a demo value and depends on the bath; the thickness is an average, and corners get more.')))
    h.append(card(T('ריסוס תרמי', 'Thermal spray coating'), thermal_fig() +
        p('אבקה או חוט נכנסים ללהבה או לפלזמה, נמסים, ונורים על החלק. כל טיפה נמעכת לספלאט דק, והשכבה נבנית מאלפי ספלאטים, עם נקבוביות וקשרים לא מלאים ביניהם. השכבה יכולה להיות עבה הרבה יותר מציפוי גלווני או ⁦PVD⁩. מחספסים את החלק לפני הריסוס כדי שהספלאטים ייתפסו.',
          'Powder or wire is fed into a flame or plasma, melts, and is fired at the part. Each droplet flattens into a thin splat, and the coating builds up from thousands of splats, with pores and incomplete bonds between them. The coating can be much thicker than plating or PVD. The part is roughened before spraying so the splats grip.') +
        src(a('https://en.wikipedia.org/wiki/Thermal_spraying', 'ויקיפדיה, ⁦Thermal spraying⁩') + ' (עובי מ-⁦20⁩ מיקרון ועד כמה מ"מ). השרטוט סכמטי.', a('https://en.wikipedia.org/wiki/Thermal_spraying', 'Wikipedia, Thermal spraying') + ' (thickness from 20 µm to several mm). The drawing is schematic.')))
    h.append(card(T('ציפוי ⁦CVD⁩ וציפוי ⁦PVD⁩', 'CVD and PVD coating'), cvdpvd_fig() +
        p('ב-⁦CVD⁩ גזים מגיבים על פני החלק החם ויוצרים שכבה, והתוצרים האחרים יוצאים עם הגז. ב-⁦PVD⁩ החומר עובר לאדים בוואקום ונוחת על החלק; בהתזה, יוני ארגון מהפלזמה פוגעים במטרה ועוקרים ממנה אטומים. שתי השיטות נותנות שכבות דקות, למשל על מקדחים ואינסרטים.',
          'In CVD gases react on the hot part and form a film, and the other products leave with the gas. In PVD the material is turned to vapour in a vacuum and lands on the part; in sputtering, argon ions from a plasma strike a target and knock atoms off it. Both give thin films, for example on drills and inserts.') +
        src(a('https://en.wikipedia.org/wiki/Chemical_vapor_deposition', 'ויקיפדיה, ⁦Chemical vapor deposition⁩') + '; ' + a('https://en.wikipedia.org/wiki/Physical_vapor_deposition', '⁦Physical vapor deposition⁩') + '; ' + a('https://en.wikipedia.org/wiki/Sputter_deposition', '⁦Sputter deposition⁩') + '. השרטוטים סכמטיים.',
            a('https://en.wikipedia.org/wiki/Chemical_vapor_deposition', 'Wikipedia, Chemical vapor deposition') + '; ' + a('https://en.wikipedia.org/wiki/Physical_vapor_deposition', 'Physical vapor deposition') + '; ' + a('https://en.wikipedia.org/wiki/Sputter_deposition', 'Sputter deposition') + '. The drawings are schematic.')))
    h.append(card(T('מערכת צבע', 'Paint system'), paint_fig() +
        p('מערכת צבע היא השילוב של הכנת השטח והשכבות. הפריימר נדבק למתכת ומגן מקורוזיה, שכבת הביניים בונה עובי וחוסמת לחות, והשכבה העליונה עומדת בשמש ובמזג האוויר ונותנת את הגוון. בוחרים מערכת לפי דרגת הקורוזיביות של הסביבה ולפי משך ההגנה הנדרש; העובי היבש הכולל הוא סכום השכבות.',
          'A paint system is the combination of surface preparation and coats. The primer bonds to the metal and protects against corrosion, the intermediate coat builds thickness and blocks moisture, and the topcoat resists sun and weather and gives the colour. The system is chosen by the corrosivity of the environment and the required durability; the total dry thickness is the sum of the coats.') +
        src(a('https://standards.iteh.ai/catalog/standards/cen/b363631f-2207-4715-b0c0-b676793736e9/en-iso-12944-5-2019', '⁦ISO 12944-5:2019⁩') + ' (בחירה לפי קורוזיביות ⁦ISO 12944-2⁩ ומשך הגנה ⁦ISO 12944-1⁩). השרטוט סכמטי.',
            a('https://standards.iteh.ai/catalog/standards/cen/b363631f-2207-4715-b0c0-b676793736e9/en-iso-12944-5-2019', 'ISO 12944-5:2019') + ' (selection by corrosivity, ISO 12944-2, and durability, ISO 12944-1). The drawing is schematic.')))
    h.append(card(T('מיסוך בציפוי', 'Masking for coating'), mask_fig() +
        p('מיסוך מונע ציפוי במקומות שצריכים להישאר נקיים: הברגות, מושבי מסבים, משטחי מגע ומגעים חשמליים (אילגון למשל הוא מבודד). משתמשים בפקקים וכיפות מסיליקון, סרטים, לכות הסרה ושעווה. בשרטוט מסמנים את האזור שלא מצפים.',
          'Masking keeps coating off places that must stay clean: threads, bearing seats, contact faces and electrical contacts (anodizing, for example, is an insulator). Silicone plugs and caps, tapes, stop-off lacquers and wax are used. The drawing marks the area that is not coated.') +
        src(a('https://www.finishing.com/546/86.shtml', 'finishing.com, ⁦Masking⁩') + '; ' + a('https://sharrettsplating.com/blog/?p=1229', 'Sharretts Plating') + '. השרטוט סכמטי.', a('https://www.finishing.com/546/86.shtml', 'finishing.com, Masking') + '; ' + a('https://sharrettsplating.com/blog/?p=1229', 'Sharretts Plating') + '. The drawing is schematic.')))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ CORROSION
def GALV_L():
    return [('au', T('זהב', 'Gold'), 0.00), ('ag', T('כסף, מונל', 'Silver, Monel'), 0.15), ('ni', T('ניקל, טיטניום', 'Nickel, titanium'), 0.30),
        ('cu', T('נחושת, ברונזות דלות', 'Copper, low bronzes'), 0.35), ('br', T('פליז וברונזה', 'Brass and bronze'), 0.40),
        ('ss18', T('נירוסטה ⁦18%⁩ כרום', '18% Cr stainless'), 0.50), ('ss12', T('נירוסטה ⁦12%⁩ כרום, ציפוי כרום', '12% Cr stainless, chrome plate'), 0.60),
        ('pb', T('עופרת', 'Lead'), 0.70), ('al2', T('אלומיניום סדרת ⁦2000⁩', 'Aluminium 2000 series'), 0.75),
        ('st', T('פלדת פחמן ופלדה מסוגסגת', 'Carbon and low-alloy steel'), 0.85), ('al', T('אלומיניום (לא ⁦2000⁩)', 'Aluminium (not 2000)'), 0.90),
        ('cd', T('קדמיום', 'Cadmium'), 0.95), ('gz', T('פלדה מגולוונת', 'Galvanized steel'), 1.20), ('zn', T('אבץ', 'Zinc'), 1.25), ('mg', T('מגנזיום', 'Magnesium'), 1.75)]


def galv_fig():
    o = [svg_open(440, 206, 'rgv', T('תא גלווני: בורג נירוסטה בפלטת אלומיניום', 'Galvanic cell: a stainless bolt in an aluminium plate'))]
    o.append(rect(20, 122, 290, 28, 'r6-al')); o.append(rect(216, 122, 18, 50, 'r6-ss')); o.append(rect(198, 100, 54, 22, 'r6-ss', 3))
    o.append(path('M120,122 Q150,92 200,94 L252,94 Q292,96 306,122 Z', 'r6-water'))
    for x in (150, 172, 192): o.append(path('M%s,122 q4,8 8,0' % f(x), 'r6-pit'))
    o.append(arrow(90, 138, 206, 138, 'r6-e')); o.append(text(100, 160, 'e⁻', 'dg-name'))
    for (x, y) in ((150, 112), (168, 106), (186, 113)): o.append(circ(x, y, 3, 'c6-ion'))
    o.append(text(160, 84, 'Al³⁺', 'dg-lab', 'middle'))
    o.append(text(256, 86, 'O₂ → OH⁻', 'dg-lab', 'middle'))
    o.append(text(90, 196, T('אנודה: האלומיניום מתמוסס', 'anode: the aluminium dissolves'), 'dg-lab', 'middle'))
    o.append(text(300, 196, T('קתודה: הנירוסטה מוגנת', 'cathode: the stainless is protected'), 'dg-lab', 'middle'))
    o.append(text(330, 30, T('צריך שלושה:', 'Needs all three:'), 'dg-lab')); o.append(text(330, 46, T('שתי מתכות שונות', 'two different metals'), 'dg-ax'))
    o.append(text(330, 60, T('מגע חשמלי', 'electrical contact'), 'dg-ax')); o.append(text(330, 74, T('אלקטרוליט (מים)', 'an electrolyte (water)'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def series_fig():
    o = [svg_open(440, 270, 'rgs', T('הסדרה הגלוונית לפי אינדקס אנודי', 'Galvanic series by anodic index'))]
    x0, sc = 176, 130
    for k, (key, name, v) in enumerate(GALV_L()):
        y = 30 + k * 15
        o.append(rect(x0, y - 8, max(v * sc, 1.5), 10, 'r6-bar'))
        o.append(text(x0 - 6, y, name, 'dg-ax', 'end')); o.append(text(x0 + v * sc + 5, y, ('%.2f' % v), 'dg-lab'))
    o.append(text(x0, 16, T('אצילי (קתודי) ↑', 'noble (cathodic) ↑'), 'dg-lab')); o.append(text(x0, 266, T('פעיל (אנודי) ↓', 'active (anodic) ↓'), 'dg-lab'))
    o.append(text(430, 16, T('וולט', 'V'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


def forms_minis():
    def m(kind):
        o = ''
        if kind == 'u':
            o = rect(10, 30, 90, 34, 'q-part') + line(6, 22, 104, 22, 'dg-dash') + rect(10, 22, 90, 8, 'r6-rust')
        elif kind == 'p':
            o = rect(10, 22, 90, 42, 'q-part')
            for x, d in ((28, 16), (52, 26), (78, 12)): o += path('M%s,22 Q%s,%s %s,22 Z' % (f(x - 4), f(x), f(22 + d * 2), f(x + 4)), 'r6-pit')
        elif kind == 'c':
            o = rect(6, 40, 98, 24, 'q-part') + rect(40, 22, 64, 14, 'q-part') + rect(40, 36, 64, 4, 'r6-gap') + path('M44,40 H100', 'r6-crack')
            o += line(20, 18, 20, 30, 'm-ref')
        elif kind == 'i':
            o = rect(8, 14, 94, 50, 'q-part')
            o += path('M8,30 L30,26 L52,34 L76,24 L102,30 M30,26 L28,14 M52,34 L56,64 M76,24 L80,14 M8,48 L40,50 L52,34 M40,50 L36,64 M76,24 L84,44 L102,46 M84,44 L72,64', 'r6-grain')
            o += path('M30,14 L30,26 L52,34 L56,46', 'r6-gb')
        elif kind == 's':
            o = rect(14, 14, 82, 52, 'q-part') + path('M55,14 L52,26 L58,34 L50,44 M58,34 L66,42 M52,26 L44,30', 'r6-crack')
            o += arrow(10, 40, 2, 40, 'st-f') + arrow(100, 40, 108, 40, 'st-f')
        elif kind == 'e':
            o = rect(6, 40, 98, 24, 'q-part')
            for x in (26, 54, 82): o += path('M%s,40 Q%s,52 %s,40' % (f(x - 10), f(x), f(x + 10)), 'r6-pit')
            o += arrow(10, 22, 50, 26) + arrow(52, 18, 96, 24)
        elif kind == 'd':
            o = rect(10, 20, 90, 44, 'c6-brass') + path('M40,20 Q55,52 70,20 Z', 'r6-cu')
        elif kind == 'x':
            o = ''.join(rect(10, 24 + k * 8, 90, 6, 'q-part') for k in range(5))
            o += path('M60,24 Q75,10 100,8 L100,14 Q78,16 66,26 Z', 'r6-rust') + path('M62,32 Q80,20 100,18', 'r6-crack')
        else:
            o = rect(10, 30, 90, 34, 'q-part') + line(10, 28, 54, 28, 'r6-film') + line(66, 28, 100, 28, 'r6-film') + path('M56,30 Q60,46 64,30 Z', 'r6-pit')
            o += text(32, 22, 'Cr₂O₃', 'dg-ax', 'middle')
        return mini(110, 70, o)
    return grid([
        (m('u'), T('קורוזיה אחידה', 'Uniform corrosion'), T('כל השטח נאכל בערך באותו קצב. קל לחזות ולתת תוספת עובי.', 'The whole surface is eaten at about the same rate. Easy to predict and allow for with extra thickness.')),
        (m('p'), T('קורוזיה נקודתית', 'Pitting corrosion'), T('שטח קטן מאבד את השכבה הפסיבית והופך לאנודה, והשטח הגדול סביבו קתודה. נוצרים חורים עמוקים וצרים, לרוב בנוכחות כלורידים.', 'A small area loses its passive film and becomes the anode, with the large area round it as cathode. Deep, narrow holes form, usually with chlorides.')),
        (m('c'), T('קורוזיה בסדקים', 'Crevice corrosion'), T('בתוך מרווח צר (מתחת לאטם, בין חלקים, תחת משקעים) התמיסה עומדת, החמצן נגמר, והקורוזיה מתרכזת שם.', 'Inside a narrow gap (under a gasket, between parts, under deposits) the solution stagnates, oxygen runs out, and corrosion concentrates there.')),
        (m('i'), T('קורוזיה בין-גרגרית', 'Intergranular corrosion'), T('גבולות הגרגרים נאכלים מהר מהגרגרים עצמם. בנירוסטה זה קורה כשקרבידי כרום נוצרים בגבולות, למשל ליד ריתוך.', 'The grain boundaries are attacked faster than the grains. In stainless steel this happens when chromium carbides form at the boundaries, for example near a weld.')),
        (m('s'), T('סדיקת מאמצים בקורוזיה', 'Stress corrosion cracking'), T('מאמץ מתיחה וסביבה קורוזיבית יחד יוצרים סדקים מסתעפים, לפעמים בלי איבוד חומר נראה.', 'Tensile stress and a corrosive environment together create branching cracks, sometimes with no visible loss of material.')),
        (m('e'), T('קורוזיה-שחיקה', 'Erosion corrosion'), T('זרימה מהירה ומערבולות מסירות את שכבת המגן, והמתכת נחשפת שוב ושוב. נראית כחריצים בכיוון הזרימה.', 'Fast, turbulent flow strips the protective layer and exposes the metal again and again. It shows as grooves in the flow direction.')),
        (m('d'), T('דה-צינקיפיקציה', 'Dezincification'), T('האבץ יוצא מהפליז ונשארת נחושת ספוגית וחלשה באותה צורה. קורה בפליז עם יותר מ-⁦15%⁩ אבץ, במים עומדים או זורמים לאט.', 'Zinc leaches out of the brass and leaves weak, spongy copper in the same shape. It affects brass with more than 15% zinc, in stagnant or slow water.')),
        (m('x'), T('קורוזיית התקלפות', 'Exfoliation corrosion'), T('צורה של קורוזיה בין-גרגרית בגרגרים שטוחים וארוכים (פרופילים משוכים): תוצרי הקורוזיה מרימים את השכבות כמו דפים.', 'A form of intergranular corrosion in flat, elongated grains (extrusions): the corrosion products lift the layers like pages.')),
        (m('f'), T('שכבה פסיבית', 'Passive film'), T('שכבת תחמוצת דקה מאוד (בנירוסטה: תחמוצת כרום) שמגינה על המתכת ומתחדשת לבד. כשהיא נשברת במקום אחד מתחילה קורוזיה נקודתית.', 'A very thin oxide film (in stainless steel, chromium oxide) that protects the metal and heals itself. Where it breaks down, pitting starts.'))])


def faying_fig():
    o = [svg_open(440, 176, 'rfy', T('אוטם משטחי מגע והתקנה רטובה של מחבר', 'Faying surface sealant and wet-installed fastener'))]
    o.append(rect(20, 100, 280, 20, 'r6-al')); o.append(rect(150, 76, 270, 20, 'r6-al2')); o.append(rect(150, 96, 150, 4, 'r6-seal'))
    o.append(path('M150,96 L142,100 L150,100 Z', 'r6-seal')); o.append(path('M300,96 L308,96 L300,100 Z', 'r6-seal'))
    o.append(rect(210, 64, 34, 12, 'r6-ss', 2)); o.append(rect(219, 76, 16, 62, 'r6-ss')); o.append(rect(212, 120, 30, 10, 'r6-ss', 2))
    o.append(line(218, 76, 218, 120, 'r6-sealln')); o.append(line(236, 76, 236, 120, 'r6-sealln'))
    o.append(line(170, 98, 170, 152, 'm-lead')); o.append(text(170, 164, T('אוטם בין המשטחים', 'sealant between the faces'), 'dg-lab', 'middle'))
    o.append(line(146, 99, 110, 60, 'm-lead')); o.append(text(110, 54, T('פילט שנלחץ החוצה', 'squeeze-out fillet'), 'dg-ax', 'middle'))
    o.append(line(238, 104, 340, 132, 'm-lead')); o.append(text(436, 146, T('אוטם על גוף המחבר', 'sealant on the shank'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


def cp_fig():
    o = [svg_open(440, 206, 'rcp', T('הגנה קתודית: אנודה מקריבה וזרם מושרה', 'Cathodic protection: sacrificial anode and impressed current'))]
    for x0 in (10, 230):
        o.append(rect(x0, 66, 200, 120, 'r6-soil')); o.append(line(x0, 66, x0 + 200, 66, 'q-cl'))
    o.append(circ(130, 128, 20, 'h6-core')); o.append(rect(30, 140, 22, 36, 'r6-zn'))
    o.append(path('M41,140 V56 H130 V108', 'q-cl'))
    for y in (136, 150, 164): o.append(arrow(56, y, 104, y - (y - 128) * 0.6, 'm-arrow'))
    o.append(text(62, 198, T('אנודה מקריבה', 'sacrificial anode'), 'dg-lab', 'middle'))
    o.append(text(130, 162, T('צינור', 'pipe'), 'dg-ax', 'middle'))
    o.append(text(110, 30, T('אבץ, מגנזיום או אלומיניום', 'zinc, magnesium or aluminium'), 'dg-ax', 'middle'))
    o.append(rect(290, 14, 70, 28, 'q-box', 3)); o.append(text(325, 32, 'DC', 'dg-lab', 'middle'))
    o.append(circ(300, 128, 20, 'h6-core')); o.append(rect(392, 136, 14, 42, 'm-tool3'))
    o.append(path('M350,42 V50 H399 V136', 'q-cl')); o.append(path('M300,42 V108', 'q-cl'))
    o.append(text(358, 58, '+', 'dg-name')); o.append(text(292, 58, '−', 'dg-name'))
    for y in (144, 158, 172): o.append(arrow(388, y, 326, y - (y - 128) * 0.6, 'm-arrow'))
    o.append(text(399, 198, T('אנודה אינרטית', 'inert anode'), 'dg-lab', 'middle'))
    o.append(text(300, 164, T('צינור', 'pipe'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def corr_tab():
    h = ['<div id="corr-figs" class="corr-sec"><div class="dg-col">']
    h.append(card(T('קורוזיה גלוונית', 'Galvanic corrosion'), galv_fig() +
        p('שתי מתכות שונות במגע חשמלי ובתוך מים יוצרות סוללה: המתכת הפעילה יותר (האנודה) מתמוססת, והאצילה יותר (הקתודה) מוגנת. יחס השטחים חשוב: בורג נירוסטה קטן בפלטת אלומיניום גדולה פחות מסוכן מבורג אלומיניום בפלטת נירוסטה, שבו אנודה קטנה משרתת קתודה גדולה.',
          'Two different metals in electrical contact and in water form a battery: the more active metal (the anode) dissolves and the more noble one (the cathode) is protected. The area ratio matters: a small stainless bolt in a large aluminium plate is less dangerous than an aluminium bolt in a stainless plate, where a small anode serves a large cathode.') +
        src(a('https://en.wikipedia.org/wiki/Galvanic_corrosion', 'ויקיפדיה, ⁦Galvanic corrosion⁩') + '; יחס השטחים לפי ' + a('https://en.wikipedia.org/wiki/Corrosion', '⁦Corrosion⁩') + '.', a('https://en.wikipedia.org/wiki/Galvanic_corrosion', 'Wikipedia, Galvanic corrosion') + '; the area ratio per ' + a('https://en.wikipedia.org/wiki/Corrosion', 'Corrosion') + '.')))
    h.append(card(T('הסדרה הגלוונית', 'Galvanic series'), series_fig() +
        p('ככל ששתי מתכות רחוקות יותר בסדרה, הכוח המניע לקורוזיה גלוונית גדול יותר. כלל אצבע לפער המרבי באינדקס האנודי: ⁦0.15⁩ וולט בסביבה קשה (חוץ, לחות גבוהה, מלח), ⁦0.25⁩ וולט בסביבה רגילה (מחסן בלי בקרה), ⁦0.50⁩ וולט בסביבה מבוקרת. הסדר תלוי בסביבה, והפער במתח לא מנבא לבד את קצב הקורוזיה.',
          'The further apart two metals are in the series, the greater the driving force for galvanic corrosion. A rule of thumb for the largest anodic-index difference: 0.15 V in harsh environments (outdoors, high humidity, salt), 0.25 V in normal ones (a warehouse without control), 0.50 V in controlled ones. The order depends on the environment, and the voltage gap alone does not predict the corrosion rate.') +
        src('האינדקס האנודי והכלל לפי ' + a('https://www.engineersedge.com/galvanic_capatability.htm', '⁦Engineers Edge⁩') + ' (הטבלה לפי ⁦MIL-STD-1250A⁩ לפי ' + a('https://engineerexcel.com/galvanic-corrosion-chart/', 'EngineerExcel') + '); ' + a('https://www.carrlane.com/engineering-resources/technical-information/galvanic-corrosion/practical-guideline-for-the-anodic-index-of-materials-in-different-environments', 'Carr Lane') + '; מגבלת השיטה לפי ' + a('https://www.sto.nato.int/publications/STO%20Meeting%20Proceedings/STO-MP-AVT-373/MP-AVT-373-09.pdf', '⁦NATO STO⁩') + '.',
            'the anodic index and the rule per ' + a('https://www.engineersedge.com/galvanic_capatability.htm', 'Engineers Edge') + ' (the table is from MIL-STD-1250A per ' + a('https://engineerexcel.com/galvanic-corrosion-chart/', 'EngineerExcel') + '); ' + a('https://www.carrlane.com/engineering-resources/technical-information/galvanic-corrosion/practical-guideline-for-the-anodic-index-of-materials-in-different-environments', 'Carr Lane') + '; the limit of the method per ' + a('https://www.sto.nato.int/publications/STO%20Meeting%20Proceedings/STO-MP-AVT-373/MP-AVT-373-09.pdf', 'NATO STO') + '.')))
    opts = [(k, n) for k, n, v in GALV_L()]
    h.append(ex_card('galv-ex', T('דוגמה פתורה: האם שתי המתכות מתאימות?', 'Worked example: are the two metals compatible?'),
        p('בוחרים שתי מתכות וסביבה. החישוב מוצא מי האנודה ומשווה את הפער לכלל האצבע.', 'Choose two metals and an environment. The calculation finds which is the anode and compares the gap with the rule of thumb.'),
        [selbox('מתכת א׳', 'Metal A', 'a', opts, 'al'), selbox('מתכת ב׳', 'Metal B', 'b', opts, 'ss18'),
         selbox('סביבה', 'Environment', 'env', [('0.15', T('קשה: חוץ, מלח, לחות', 'Harsh: outdoors, salt, humidity')), ('0.25', T('רגילה: מחסן בלי בקרה', 'Normal: uncontrolled warehouse')), ('0.50', T('מבוקרת: טמפרטורה ולחות', 'Controlled: temperature and humidity'))], '0.25')],
        src('הערכים והכלל לפי ' + a('https://www.engineersedge.com/galvanic_capatability.htm', '⁦Engineers Edge⁩') + '. זה סינון ראשוני; בידוד, איטום או ציפוי של הקתודה מקטינים את הסיכון.', 'the values and the rule per ' + a('https://www.engineersedge.com/galvanic_capatability.htm', 'Engineers Edge') + '. This is a first screen; insulating, sealing or coating the cathode reduces the risk.')))
    h.append(card(T('צורות קורוזיה', 'Forms of corrosion'), forms_minis() +
        src('ויקיפדיה: ' + a('https://en.wikipedia.org/wiki/Corrosion', '⁦Corrosion⁩') + ' (אחידה, נקודתית, סדקים, ⁦SCC⁩, שכבה פסיבית); ' + a('https://en.wikipedia.org/wiki/Pitting', '⁦Pitting corrosion⁩') + '; ' + a('https://en.wikipedia.org/wiki/Crevice_corrosion', '⁦Crevice corrosion⁩') + '; ' + a('https://en.wikipedia.org/wiki/Intergranular_corrosion', '⁦Intergranular corrosion⁩') + '; ' + a('https://en.wikipedia.org/wiki/Erosion_corrosion_of_copper_water_tubes', '⁦Erosion corrosion of copper water tubes⁩') + '; ' + a('https://en.wikipedia.org/wiki/Selective_leaching', '⁦Selective leaching⁩') + '; ' + a('https://en.wikipedia.org/wiki/Exfoliation_corrosion_(metallurgy)', '⁦Exfoliation corrosion⁩') + '. השרטוטים סכמטיים.',
            'Wikipedia: ' + a('https://en.wikipedia.org/wiki/Corrosion', 'Corrosion') + ' (uniform, pitting, crevice, SCC, passive film); ' + a('https://en.wikipedia.org/wiki/Pitting', 'Pitting corrosion') + '; ' + a('https://en.wikipedia.org/wiki/Crevice_corrosion', 'Crevice corrosion') + '; ' + a('https://en.wikipedia.org/wiki/Intergranular_corrosion', 'Intergranular corrosion') + '; ' + a('https://en.wikipedia.org/wiki/Erosion_corrosion_of_copper_water_tubes', 'Erosion corrosion of copper water tubes') + '; ' + a('https://en.wikipedia.org/wiki/Selective_leaching', 'Selective leaching') + '; ' + a('https://en.wikipedia.org/wiki/Exfoliation_corrosion_(metallurgy)', 'Exfoliation corrosion') + '. The drawings are schematic.')))
    h.append(ex_card('pren-ex', T('דוגמה פתורה: מדד עמידות לקורוזיה נקודתית', 'Worked example: Pitting Resistance Equivalent Number'),
        p('מכניסים את ההרכב באחוזי משקל מתעודת החומר. ⁦PREN⁩ משווה בין נירוסטות; הוא לא מנבא חיים בשירות.', 'Enter the composition in weight percent from the material certificate. PREN compares stainless steels; it does not predict service life.'),
        [inp('כרום ⁦Cr⁩ (%)', 'Chromium Cr (%)', 'cr', '17', 0.1, 0), inp('מוליבדן ⁦Mo⁩ (%)', 'Molybdenum Mo (%)', 'mo', '2.0', 0.1, 0), inp('טונגסטן ⁦W⁩ (%)', 'Tungsten W (%)', 'w', '0', 0.1, 0), inp('חנקן ⁦N⁩ (%)', 'Nitrogen N (%)', 'n', '0.05', 0.01, 0)],
        src('⁦PREN = Cr + 3.3·(Mo + 0.5·W) + 16·N⁩ (יש גם גרסה עם ⁦30·N⁩), וספי ⁦32⁩ ו-⁦40⁩ למי ים, לפי ' + a('https://en.wikipedia.org/wiki/Pitting_resistance_equivalent_number', 'ויקיפדיה, ⁦PREN⁩') + '. ההרכב בדוגמה הוא ערך הדגמה.',
            'PREN = Cr + 3.3·(Mo + 0.5·W) + 16·N (a variant uses 30·N), and the 32 and 40 thresholds for seawater, per ' + a('https://en.wikipedia.org/wiki/Pitting_resistance_equivalent_number', 'Wikipedia, PREN') + '. The composition is a demo value.')))
    h.append(card(T('אוטם משטחי מגע', 'Faying surface sealant'), faying_fig() +
        p('כשמחברים שתי מתכות שונות, או כשהמכלול יעבוד בסביבה רטובה, ממלאים את המרווח בין המשטחים באוטם לפני ההידוק, ומרכיבים את המחברים "רטובים" עם אוטם. כך מים לא נכנסים למרווח, ואין קורוזיה בסדק או קורוזיה גלוונית במגע.',
          'When two different metals are joined, or the assembly will work in a wet environment, the gap between the faces is filled with sealant before clamping, and the fasteners are installed "wet" with sealant. Water cannot enter the gap, so there is no crevice or galvanic corrosion at the contact.') +
        src(a('https://www.nasa.gov/wp-content/uploads/2026/11/prc-4004-current.pdf', '⁦NASA/JSC PRC-4004⁩') + ' (אוטם בין משטחי מגע של מתכות שונות); התקנה רטובה נגד קורוזיה בסדק סביב ראש המחבר לפי ' + a('https://apps.dtic.mil/sti/pdfs/ADA604890.pdf', '⁦NAVAIR / DTIC⁩') + '; אוטמים לפי ⁦MIL-PRF-81733⁩. השרטוט סכמטי.',
            a('https://www.nasa.gov/wp-content/uploads/2026/11/prc-4004-current.pdf', 'NASA/JSC PRC-4004') + ' (sealant between faying surfaces of dissimilar metals); wet installation against crevice corrosion round the fastener head per ' + a('https://apps.dtic.mil/sti/pdfs/ADA604890.pdf', 'NAVAIR / DTIC') + '; sealants per MIL-PRF-81733. The drawing is schematic.')))
    h.append(card(T('הגנה קתודית', 'Cathodic protection'), cp_fig() +
        p('הופכים את המבנה כולו לקתודה. ב<b>אנודה מקריבה</b> מחברים אליו מתכת פעילה יותר (אבץ, מגנזיום, אלומיניום), והיא נאכלת במקומו ומחליפים אותה. ב<b>זרם מושרה</b> ספק זרם ישר דוחף זרם מאנודה שלא נאכלת אל המבנה. משתמשים בזה בצנרת קבורה, אוניות, מכלים ומבנים ימיים.',
          'The whole structure is made the cathode. With a <b>sacrificial anode</b>, a more active metal (zinc, magnesium, aluminium) is connected to it and corrodes instead, and is replaced. With <b>impressed current</b>, a DC supply drives current from an anode that is not consumed into the structure. It is used on buried pipes, ships, tanks and marine structures.') +
        src(a('https://en.wikipedia.org/wiki/Cathodic_protection', 'ויקיפדיה, ⁦Cathodic protection⁩') + '; ' + a('https://en.wikipedia.org/wiki/Galvanic_corrosion', '⁦Galvanic corrosion⁩') + ' (מתכות לאנודות מקריבות). השרטוט סכמטי.', a('https://en.wikipedia.org/wiki/Cathodic_protection', 'Wikipedia, Cathodic protection') + '; ' + a('https://en.wikipedia.org/wiki/Galvanic_corrosion', 'Galvanic corrosion') + ' (metals for sacrificial anodes). The drawing is schematic.')))
    h.append(ex_card('corrate-ex', T('דוגמה פתורה: קצב קורוזיה מאיבוד משקל ותוספת קורוזיה', 'Worked example: corrosion rate from mass loss, and corrosion allowance'),
        p('שוקלים דוגמית לפני ואחרי חשיפה (אחרי ניקוי תוצרי הקורוזיה). מאיבוד המשקל מחשבים קצב ממוצע, וממנו את התוספת לעובי הדופן לאורך חיי התכן.', 'A coupon is weighed before and after exposure (after cleaning off the corrosion products). The mass loss gives an average rate, and from it the extra wall thickness over the design life.'),
        [inp('איבוד משקל (מיליגרם)', 'Mass loss (mg)', 'w', '120', 1, 0), inp('צפיפות (גרם לסמ"ק)', 'Density (g/cm³)', 'd', '7.86', 0.01, 0), inp('שטח חשוף (סמ"ר)', 'Exposed area (cm²)', 'a', '20', 0.5, 0),
         inp('זמן חשיפה (שעות)', 'Exposure time (h)', 't', '720', 1, 0), inp('חיי תכן (שנים)', 'Design life (years)', 'life', '20', 1, 0)],
        src('⁦CR = K·W/(A·T·D)⁩ עם ⁦K = 8.76×10⁴⁩ למ"מ לשנה (⁦W⁩ בגרם) לפי ' + a('https://www.scribd.com/document/714401738/G1-03-2017-e1', '⁦ASTM G1⁩') + '; תוספת קורוזיה = קצב × חיי תכן, שנוספת לעובי התכן (⁦c⁩ ב-⁦ASME B31.3⁩) לפי ' + a('https://blog.projectmaterials.com/quick-answers/pipes/corrosion-allowance-how-much/', 'Project Materials') + '; מקדם ביטחון ⁦2⁩ בדוגמה של ' + a('https://wermac.org/materials/corrosion_allowance.html', 'Wermac') + '. הנתונים הם ערכי הדגמה; קצב מדוגמית קצרה לא תמיד נשאר קבוע.',
            'CR = K·W/(A·T·D) with K = 8.76×10⁴ for mm/y (W in g) per ' + a('https://www.scribd.com/document/714401738/G1-03-2017-e1', 'ASTM G1') + '; corrosion allowance = rate × design life, added to the design thickness (c in ASME B31.3) per ' + a('https://blog.projectmaterials.com/quick-answers/pipes/corrosion-allowance-how-much/', 'Project Materials') + '; a safety factor of 2 in the example by ' + a('https://wermac.org/materials/corrosion_allowance.html', 'Wermac') + '. The data are demo values; a rate from a short coupon test is not always constant.')))
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


CSS6 = '''<style>
.q-box{fill:var(--card);stroke:var(--text);stroke-width:1.2}.q-gate{fill:var(--surface);stroke:var(--text);stroke-width:1.4}.q-ev{fill:var(--surface);stroke:var(--orange);stroke-width:1.6}
.q-bone{stroke:var(--text);stroke-width:1.4}.q-spine{stroke:var(--text);stroke-width:3}
.q-bar{fill:var(--blue);fill-opacity:.45;stroke:var(--blue)}.q-bar.hi{fill:var(--orange);fill-opacity:.6;stroke:var(--orange)}
.q-cum{fill:none;stroke:var(--red);stroke-width:2}.q-cumpt{fill:var(--red)}
.q-za{fill:var(--red);opacity:.09}.q-zb{fill:var(--orange);opacity:.09}.q-zc{fill:var(--green);opacity:.09}
.q-cl{fill:none;stroke:var(--text);stroke-width:1.4}.q-lim{stroke:var(--red);stroke-width:1.4;stroke-dasharray:6 3}.q-sig{stroke:var(--muted);stroke-width:.8;stroke-dasharray:2 3}
.q-run{fill:none;stroke:var(--blue);stroke-width:1.4}.q-pt{fill:var(--blue)}.q-bad{fill:var(--red)}
.q-curve{fill:var(--blue);fill-opacity:.16;stroke:var(--blue);stroke-width:1.8}.q-curve2{fill:none;stroke:var(--orange);stroke-width:1.8;stroke-dasharray:5 3}
.q-tail{fill:var(--red);opacity:.6}.q-oc{fill:none;stroke:var(--orange);stroke-width:2.4}
.q-part{fill:var(--surface);stroke:var(--text);stroke-width:1.3}.q-ball{fill:var(--card);stroke:var(--orange);stroke-width:1.4}.dg .q-balltx{font-size:10.5px;font-weight:800;fill:var(--orange)}
.q-tbl{fill:none;stroke:var(--border);stroke-width:1}
.h6-curve{fill:none;stroke:var(--orange);stroke-width:2.4;stroke-linejoin:round}.h6-curve2{fill:none;stroke:var(--blue);stroke-width:2.2;stroke-dasharray:6 3}.h6-curve3{fill:none;stroke:var(--green);stroke-width:2.4}
.h6-c{fill:none;stroke:var(--text);stroke-width:1.6}.h6-case{fill:var(--orange);opacity:.55}.h6-core{fill:#8b98a9;fill-opacity:.55;stroke:var(--text);stroke-width:1}
.h6-white{fill:#e8edf2;stroke:var(--text);stroke-width:.8}
.h6-diff0{fill:var(--orange);opacity:.8}.h6-diff1{fill:var(--orange);opacity:.7}.h6-diff2{fill:var(--orange);opacity:.6}.h6-diff3{fill:var(--orange);opacity:.5}
.h6-diff4{fill:var(--orange);opacity:.4}.h6-diff5{fill:var(--orange);opacity:.3}.h6-diff6{fill:var(--orange);opacity:.2}.h6-diff7{fill:var(--orange);opacity:.12}
.h6-coil{fill:none;stroke:#c97a2b;stroke-width:2.6}.h6-flame{fill:var(--red);opacity:.55}.h6-spray{stroke:var(--blue);stroke-width:1.6;stroke-dasharray:2 3}
.h6-atom{fill:var(--orange)}.h6-atomn{fill:var(--blue)}
.c6-al{fill:#b8c2cf;stroke:var(--text);stroke-width:1}.c6-ox{fill:#d9c9a3;stroke:var(--text);stroke-width:.7}.c6-pore{fill:var(--surface);stroke:var(--text);stroke-width:.5}.c6-barrier{fill:#a89060;stroke:var(--text);stroke-width:.6}
.c6-bath{fill:var(--blue);opacity:.16}.c6-tank{fill:none;stroke:var(--text);stroke-width:1.8}
.c6-wet{fill:var(--blue);fill-opacity:.35;stroke:var(--blue)}.c6-dry{fill:var(--orange);fill-opacity:.5;stroke:var(--text);stroke-width:.8}.c6-ghost{fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3}
.c6-cut{stroke:var(--text);stroke-width:1}.c6-flake{fill:var(--surface);stroke:var(--red);stroke-width:1}.c6-glue{fill:#e2c27a;stroke:var(--text);stroke-width:.6}
.c6-shot{fill:#6e7b8c;stroke:var(--text);stroke-width:.8}.c6-comp{fill:var(--blue);opacity:.28}
.c6-splat{fill:#c99a4b;stroke:var(--text);stroke-width:.6}.c6-pore2{fill:var(--surface);stroke:var(--text);stroke-width:.6}.c6-ion{fill:var(--orange);stroke:var(--text);stroke-width:.6}.c6-gas{fill:var(--green)}
.c6-steel{fill:#b8c2cf;stroke:var(--text);stroke-width:1.1}.c6-ni{fill:#9aa3ad;stroke:var(--text);stroke-width:1}.c6-plate{fill:none;stroke:var(--orange);stroke-width:3}
.c6-arh{fill:var(--red)}.c6-ar{stroke:var(--red);stroke-width:1.6}
.c6-l1{fill:#a5694a;stroke:var(--text);stroke-width:.6}.c6-l2{fill:#8f9aa6;stroke:var(--text);stroke-width:.6}.c6-l3{fill:var(--blue);fill-opacity:.55;stroke:var(--text);stroke-width:.6}
.c6-mask{fill:#2f8f5b;stroke:var(--text);stroke-width:1}.c6-maskln{fill:none;stroke:#2f8f5b;stroke-width:3}.c6-coatbox{fill:var(--orange);fill-opacity:.55;stroke:none}
.m-hole2{fill:var(--card);stroke:var(--text);stroke-width:1}.c6-brass{fill:#c9a640;stroke:var(--text);stroke-width:1}
.r6-al{fill:#c4ccd6;stroke:var(--text);stroke-width:1}.r6-al2{fill:#aab4c0;stroke:var(--text);stroke-width:1}.r6-ss{fill:#6f7a88;stroke:var(--text);stroke-width:1}
.r6-water{fill:var(--blue);fill-opacity:.25;stroke:var(--blue)}.r6-rust{fill:#a2522a;opacity:.85}.r6-pit{fill:var(--card);stroke:var(--red);stroke-width:1.3}
.r6-crack{fill:none;stroke:var(--red);stroke-width:1.5}.r6-grain{fill:none;stroke:var(--muted);stroke-width:.9}.r6-gb{fill:none;stroke:var(--red);stroke-width:2}
.r6-gap{fill:var(--card)}.r6-film{stroke:var(--green);stroke-width:3}.r6-cu{fill:#b4562e;opacity:.85;stroke:var(--text);stroke-width:.6}
.r6-seal{fill:#7b5aa6}.r6-sealln{stroke:#7b5aa6;stroke-width:2}.r6-zn{fill:#9aa8b5;stroke:var(--text);stroke-width:1}
.r6-bar{fill:var(--blue);fill-opacity:.5}.r6-soil{fill:#8a6a43;opacity:.22}
.r6-e{stroke:var(--orange);stroke-width:1.8}.r6-eh{fill:var(--orange)}
</style>'''


def pages():
    return [
        ('fmea', '<button class="fma-tab" onclick="showFma(\'stds\',this)">', '<div id="fma-stds" class="fma-sec', 'fma',
         lambda: '<button class="fma-tab" onclick="showFma(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), fmea_tab),
        ('inspection', '<button class="insp-tab" onclick="showInsp(\'spc\',this)">', '<div id="insp-spc" class="insp-sec', 'inspq',
         lambda: '<button class="insp-tab" onclick="showInsp(\'qfigs\',this)">📐 %s</button>' % T('שרטוטי ⁦SPC⁩ ויכולת', 'SPC & capability drawings'), spc_tab),
        ('heat', '<button class="ht-tab" onclick="show_ht(\'compare\',this)">', '<div id="ht-compare" class="ht-sec', 'ht6',
         lambda: '<button class="ht-tab" onclick="show_ht(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), heat_tab),
        ('coatings', '<button class="coat-tab" onclick="show_coat(\'spec2\',this)">', '<div id="coat-dfl" class="coat-sec', 'coat',
         lambda: '<button class="coat-tab" onclick="show_coat(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), coat_tab),
        ('corrosion', '<button class="corr-tab" onclick="showCorr(\'testing\',this)">', '<div id="corr-testing" class="corr-sec', 'corr',
         lambda: '<button class="corr-tab" onclick="showCorr(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), corr_tab),
    ]
