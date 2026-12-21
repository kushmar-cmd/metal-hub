"""Batch 4: machining geometry and tools, welding, manufacturing technologies; plus "see the model" link cards.
Imported by build-figs.py (helpers through B). Machine names come from machines.json (built from machines.html)."""
import json, math, os

B = None
MACH = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'machines.json'), encoding='utf8'))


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
    return '<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/><path class="m-arrowhead" d="M%s,%s L%s,%s L%s,%s Z"/>' % (cls, f(x1), f(y1), f(x2), f(y2), f(x2), f(y2), f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1]))


def models(groups):
    """groups: [(he, en, [(slug, he_label), ...]), ...]; English labels come from machines.json."""
    out = ['<div class="mdl-groups">']
    for ghe, gen, items in groups:
        out.append('<div class="mdl-g"><b>%s</b><div class="mdl-links">' % T(ghe, gen))
        for slug, lab in items:
            m = MACH['machine-' + slug]
            out.append('<a class="mdl-a" href="machine-%s.html">%s</a>' % (slug, T(lab, m['en'])))
        out.append('</div></div>')
    out.append('</div>')
    return card(T('ראו בדגם האינטראקטיבי', 'See it in the interactive model'), ''.join(out) +
                p('כל דגם מראה את התהליך בתנועה, עם תוכנית עבודה, פירוק להרכבות וחתך.', 'Each model shows the process in motion, with a work program, an exploded view and a section.'))


# ================================================================ MACHINING
def turning_params():
    o = [svg_open(440, 210, 'tp', T('פרמטרי חיתוך בחריטה', 'Cutting parameters in turning'))]
    o.append('<rect class="m-work" x="30" y="40" width="250" height="120" rx="4"/>')          # stock
    o.append('<rect class="m-tool2" x="280" y="56" width="120" height="88"/>')                 # machined, smaller dia
    o.append('<rect class="m-work" x="280" y="56" width="120" height="88" rx="3"/>')
    o.append('<path class="m-tool" d="M276,22 L300,22 L292,56 L280,56 Z"/>')                   # tool tip at the shoulder
    o.append('<line class="dg-dash" x1="20" y1="100" x2="420" y2="100"/>')
    o.append('<line class="m-dim" x1="410" y1="40" x2="410" y2="56"/>'); o.append(text(414, 52, 'ap', 'dg-name'))
    o.append(arrow(300, 14, 250, 14)); o.append(text(275, 10, T('הזנה fn לסיבוב', 'feed fn per rev'), 'dg-lab', 'middle'))
    o.append(arrow(60, 170, 120, 170)); o.append(text(90, 190, 'Vc', 'dg-name', 'middle'))
    o.append('<path class="m-ang" d="M40,150 A60,20 0 0,0 120,165" fill="none"/>')
    o.append(text(150, 105, T('קוטר הגלם', 'stock diameter'), 'dg-ax', 'middle'))
    o.append(text(340, 105, T('קוטר מעובד', 'machined diameter'), 'dg-ax', 'middle'))
    o.append(text(220, 204, T('Vc = π·D·n / 1000 ; ap = (D − d) / 2', 'Vc = π·D·n / 1000 ; ap = (D − d) / 2'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def milling_params():
    o = [svg_open(440, 220, 'mp', T('פרמטרי חיתוך בכרסום', 'Cutting parameters in milling'))]
    # left: side view, axial depth ap
    o.append('<rect class="m-work" x="20" y="120" width="180" height="70"/>')
    o.append('<rect class="m-hole" x="90" y="120" width="60" height="26"/>')
    o.append('<rect class="m-tool" x="90" y="30" width="60" height="116"/>')
    o.append(''.join('<line class="m-feedmark" x1="90" y1="%d" x2="150" y2="%d"/>' % (y, y - 18) for y in range(60, 150, 16)))
    o.append('<line class="m-dim" x1="160" y1="120" x2="160" y2="146"/>'); o.append(text(166, 137, 'ap', 'dg-name'))
    o.append(text(110, 210, T('מבט מהצד', 'side view'), 'dg-ax', 'middle'))
    # right: top view, radial width ae and feed per tooth
    cx, cy, R = 330, 110, 50
    o.append('<rect class="m-work" x="230" y="40" width="200" height="40"/>')
    o.append('<circle class="m-tool" cx="%d" cy="%d" r="%d"/>' % (cx, cy, R))
    o.append('<rect class="m-hole" x="%d" y="60" width="%d" height="20"/>' % (cx - R, 2 * R))
    o.append('<line class="m-dim" x1="%d" y1="60" x2="%d" y2="80"/>' % (cx + R + 10, cx + R + 10)); o.append(text(cx + R + 14, 74, 'ae', 'dg-name'))
    o.append(arrow(cx - 20, cy + 70, cx + 30, cy + 70)); o.append(text(cx + 5, cy + 88, 'vf = fz · z · n', 'dg-lab', 'middle'))
    o.append('<path class="m-ang" d="M%d,%d A40,40 0 0,1 %d,%d" fill="none"/>' % (cx - 28, cy + 28, cx + 28, cy + 28))
    o.append(text(cx, cy + 4, 'n', 'dg-name m4-on', 'middle'))
    o.append(text(330, 210, T('מבט מלמעלה', 'top view'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def climb_conv():
    def half(x0, climb):
        o = []
        cx, cy, R = x0 + 100, 110, 52
        o.append('<rect class="m-work" x="%d" y="40" width="200" height="30"/>' % x0)
        o.append('<circle class="m-tool" cx="%d" cy="%d" r="%d"/>' % (cx, cy, R))
        # chip: comma shape thick at entry
        if climb:
            o.append('<path class="m-chip" d="M%d,%d Q%d,%d %d,%d L%d,%d Q%d,%d %d,%d Z"/>' % (cx - 40, 72, cx, 52, cx + 40, 70, cx + 40, 74, cx, 64, cx - 40, 82))
            o.append(arrow(cx + 70, 150, cx + 20, 150));
            o.append('<path class="m-ang" d="M%d,%d A44,44 0 0,0 %d,%d" fill="none"/>' % (cx + 30, cy + 32, cx - 30, cy + 32))
        else:
            o.append('<path class="m-chip" d="M%d,%d Q%d,%d %d,%d L%d,%d Q%d,%d %d,%d Z"/>' % (cx - 40, 70, cx, 52, cx + 40, 72, cx + 40, 82, cx, 64, cx - 40, 74))
            o.append(arrow(cx + 70, 150, cx + 20, 150))
            o.append('<path class="m-ang" d="M%d,%d A44,44 0 0,1 %d,%d" fill="none"/>' % (cx - 30, cy + 32, cx + 30, cy + 32))
        o.append(text(cx + 45, 166, T('הזנה', 'feed'), 'dg-ax', 'middle'))
        return ''.join(o)
    o = [svg_open(440, 220, 'cc', T('כרסום בכיוון ההזנה ונגד כיוון ההזנה', 'Climb and conventional milling'))]
    o.append(half(10, True)); o.append(half(230, False))
    o.append(text(110, 200, T('בכיוון ההזנה: השבב מתחיל עבה ונגמר דק', 'climb: chip starts thick, ends thin'), 'dg-lab', 'middle'))
    o.append(text(330, 200, T('נגד ההזנה: השבב מתחיל דק ונגמר עבה', 'conventional: chip starts thin, ends thick'), 'dg-lab', 'middle'))
    o.append(text(110, 24, T('בכיוון ההזנה', 'climb'), 'dg-name', 'middle')); o.append(text(330, 24, T('נגד ההזנה', 'conventional'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def tool_angles():
    o = [svg_open(440, 220, 'ta', T('זוויות הכלי', 'Tool angles'))]
    # orthogonal section of the wedge
    o.append('<rect class="m-work" x="20" y="130" width="200" height="60"/>')
    o.append('<path class="m-tool" d="M120,130 L96,40 L190,40 L190,30 L82,30 Z"/>')
    o.append('<path class="m-tool" d="M120,130 L150,40 L96,40 Z"/>')
    o.append('<path class="m-chip" d="M120,130 Q132,96 150,70 L162,78 Q140,104 126,132 Z"/>')
    o.append('<line class="dg-dash" x1="120" y1="130" x2="120" y2="30"/><line class="dg-dash" x1="120" y1="130" x2="200" y2="130"/>')
    o.append(text(138, 50, 'γ', 'dg-name m4-on')); o.append(text(103, 92, 'β', 'dg-name m4-on')); o.append(text(76, 118, 'α', 'dg-name'))
    o.append('<line class="dg-dash" x1="120" y1="130" x2="40" y2="130"/>')
    o.append(text(120, 210, T('חתך בכלי', 'section through the edge'), 'dg-ax', 'middle'))
    # plan view: entering angle and nose radius
    o.append('<path class="m-tool" d="M300,40 L420,40 L420,130 L340,130 Q312,130 304,112 Z"/>')
    o.append('<line class="dg-dash" x1="250" y1="130" x2="430" y2="130"/>')
    o.append('<path class="m-ang" d="M286,130 A30,30 0 0,1 293,104" fill="none"/>')
    o.append(text(270, 122, 'κr', 'dg-name'))
    o.append('<circle class="dg-dash" cx="330" cy="112" r="18" fill="none"/>'); o.append(text(330, 146, 'rε', 'dg-name', 'middle'))
    o.append(arrow(400, 160, 300, 160)); o.append(text(350, 178, T('הזנה', 'feed'), 'dg-ax', 'middle'))
    o.append(text(345, 210, T('מבט מלמעלה על קצה הכלי', 'top view of the tool tip'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def turning_ops():
    def op(kind):
        o = '<rect class="m-work" x="6" y="22" width="98" height="40" rx="2"/>'
        if kind == 'od':
            o += '<rect class="m-hole" x="56" y="22" width="48" height="6"/><path class="m-tool" d="M56,4 L68,4 L62,28 Z"/>' + arrow(90, 12, 72, 12)
        elif kind == 'face':
            o += '<rect class="m-hole" x="98" y="22" width="6" height="40"/><path class="m-tool" d="M96,0 L108,0 L100,26 Z"/>' + arrow(110, 30, 110, 50)
        elif kind == 'bore':
            o += '<rect class="m-hole" x="50" y="34" width="54" height="16"/><rect class="m-tool" x="64" y="38" width="46" height="8"/><path class="m-tool" d="M64,36 L58,32 L58,46 L64,46 Z"/>'
        elif kind == 'groove':
            o += '<rect class="m-hole" x="58" y="22" width="8" height="14"/><rect class="m-tool" x="58" y="0" width="8" height="34"/>' + arrow(76, 4, 76, 22)
        elif kind == 'part':
            o += '<rect class="m-hole" x="70" y="22" width="6" height="40"/><rect class="m-tool" x="70" y="0" width="6" height="44"/>'
        else:
            o += ''.join('<path class="m-hole" d="M%d,22 l3,6 l3,-6 z"/>' % x for x in range(40, 100, 6)) + '<path class="m-tool" d="M60,2 L68,2 L64,26 Z"/>' + arrow(90, 10, 74, 10)
        return mini(112, 66, o)
    return grid([(op('od'), T('חריטה חיצונית', 'Outside turning'), T('מקטינה קוטר לאורך החלק.', 'Reduces the diameter along the part.')),
                 (op('face'), T('חריטת פנים', 'Facing'), T('מיישרת את קצה החלק, בהזנה לכיוון המרכז.', 'Squares the end of the part, feeding towards the centre.')),
                 (op('bore'), T('חריטה פנימית', 'Boring'), T('מגדילה קדח קיים בכלי על מוט.', 'Enlarges an existing bore with a tool on a bar.')),
                 (op('groove'), T('חריצה', 'Grooving'), T('כלי צר חותך חריץ בהזנה רדיאלית.', 'A narrow tool cuts a groove by feeding radially.')),
                 (op('part'), T('ניתוק', 'Parting off'), T('חריצה עד המרכז, והחלק נופל מהמוט.', 'Grooving to the centre so the part drops off the bar.')),
                 (op('thread'), T('חריטת הברגה', 'Thread turning'), T('כמה מעברים בהזנה של צעד אחד לסיבוב.', 'Several passes at one pitch of feed per revolution.'))])


def insert_code():
    o = [svg_open(440, 200, 'ic', T('קוד אינסרט לחריטה', 'Turning insert code'))]
    parts = [('C', T('צורה', 'shape')), ('N', T('זווית חופש', 'clearance')), ('M', T('סבולת', 'tolerance')), ('G', T('סוג וקיבוע', 'type, fixing')),
             ('12', T('גודל', 'size')), ('04', T('עובי', 'thickness')), ('08', T('רדיוס חוד', 'nose radius'))]
    x = 14
    for code, lab in parts:
        w = 44 if len(code) == 1 else 56
        o.append('<rect class="ic-box" x="%d" y="20" width="%d" height="40" rx="4"/>' % (x, w))
        o.append(text(x + w / 2, 48, code, 'ic-code', 'middle'))
        o.append(text(x + w / 2, 78, lab, 'dg-lab', 'middle'))
        x += w + 6
    # rhombic insert sketch
    cx, cy = 300, 140
    pts = []
    for ang, r in ((0, 50), (90, 42), (180, 50), (270, 42)):     # 80° rhombus: short/long half-diagonal = tan 40°
        pts.append((cx + r * math.cos(math.radians(ang)), cy - r * math.sin(math.radians(ang))))
    o.append('<path class="m-tool" d="M%s Z"/>' % ' L'.join('%s,%s' % (f(px), f(py)) for px, py in pts))
    o.append('<circle class="m-hole2" cx="%d" cy="%d" r="10"/>' % (cx, cy))
    o.append('<circle class="dg-dash" cx="%d" cy="%d" r="31" fill="none"/>' % (cx, cy))
    o.append(text(cx - 62, cy + 4, T('מעגל חסום', 'inscribed circle'), 'dg-ax', 'end'))
    o.append(text(cx + 58, cy + 4, T('חוד ⁦80°⁩', '80° nose'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def machining_tab():
    h = ['<div id="mch-geom" class="mch-sec"><div class="dg-col">']
    h.append(card(T('פרמטרי חיתוך בחריטה', 'Cutting parameters in turning'), turning_params() +
        p('מהירות החיתוך ⁦Vc⁩ היא מהירות פני החלק מול הכלי, ההזנה ⁦fn⁩ היא ההתקדמות בכל סיבוב, ועומק החיתוך ⁦ap⁩ הוא חצי מההפרש בין הקטרים.', 'Cutting speed Vc is the surface speed of the part past the tool, feed fn is the advance per revolution, and depth of cut ap is half the difference between the diameters.') +
        src('ההגדרות והנוסחאות לפי ' + a('https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions', 'Sandvik Coromant, נוסחאות חריטה') + '.', 'definitions and formulas per ' + a('https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions', 'Sandvik Coromant, turning formulas') + '.')))
    h.append(card(T('פרמטרי חיתוך בכרסום', 'Cutting parameters in milling'), milling_params() +
        p('בכרסום יש שני עומקים: צירי ⁦ap⁩ לאורך ציר הכלי, ורדיאלי ⁦ae⁩ לרוחב. ההזנה נמדדת לכל שן, ⁦fz⁩, ומהירות ההזנה של השולחן היא ⁦fz⁩ כפול מספר השיניים כפול הסל"ד.', 'Milling has two depths: axial ap along the tool axis and radial ae across it. Feed is measured per tooth, fz, and the table feed rate is fz times the number of teeth times the speed.')))
    h.append(card(T('כרסום בכיוון ההזנה ונגד כיוון ההזנה', 'Climb and conventional milling'), climb_conv() +
        p('בכרסום בכיוון ההזנה השן נכנסת בשבב העבה ויוצאת דקה. בדרך כלל זה מאריך את חיי הכלי ומשפר את פני השטח, אבל דורש מכונה בלי חופש בהברגת השולחן. נגד כיוון ההזנה השן מתחילה לשפשף לפני שהיא חותכת.', 'In climb milling the tooth enters at full chip thickness and exits thin. It usually gives longer tool life and a better finish but needs a machine without backlash in the table screw. In conventional milling the tooth rubs before it starts to cut.') +
        src('עובי השבב משתנה בין הכניסה ליציאה לפי ' + a('https://www.machiningdoctor.com/glossary/radial-depth-of-cut-milling-ae/', 'Machining Doctor, ⁦ae⁩') + '.', 'chip thickness varies between entry and exit per ' + a('https://www.machiningdoctor.com/glossary/radial-depth-of-cut-milling-ae/', 'Machining Doctor, ae') + '.')))
    h.append(card(T('זוויות הכלי', 'Tool angles'), tool_angles() +
        '<div class="dg-leg"><span><b>γ</b> ' + T('זווית חיתוך', 'rake angle') + '</span><span><b>α</b> ' + T('זווית חופש', 'clearance angle') + '</span><span><b>β</b> ' + T('זווית הלהב', 'wedge angle') + '</span><span><b>κr</b> ' + T('זווית כניסה', 'entering angle') + '</span><span><b>rε</b> ' + T('רדיוס חוד', 'nose radius') + '</span></div>' +
        p('זווית חיתוך חיובית מקטינה כוחות אבל מחלישה את הלהב. זווית החופש מונעת מגב הכלי לשפשף בחלק. רדיוס חוד גדול מחזק את הקצה ומשפר את פני השטח, אבל מגדיל את הלחץ הרדיאלי ואת הנטייה לרטט.', 'A positive rake lowers forces but weakens the edge. Clearance keeps the flank from rubbing. A large nose radius strengthens the tip and improves finish but raises the radial force and the tendency to chatter.')))
    h.append(card(T('פעולות חריטה', 'Turning operations'), turning_ops()))
    h.append(card(T('קוד אינסרט לחריטה', 'Turning insert code'), insert_code() +
        p('דוגמה: ⁦CNMG 120408⁩. ארבע האותיות מתארות צורה, זווית חופש, סבולת וסוג הקיבוע ושובר השבבים. שלושת זוגות הספרות הם גודל, עובי ורדיוס החוד: ⁦08⁩ הוא ⁦0.8⁩ מ"מ. ⁦N⁩ פירושו אינסרט שלילי, בלי זווית חופש באינסרט עצמו.', 'Example: CNMG 120408. The four letters give shape, clearance, tolerance and the fixing and chipbreaker type. The three digit pairs are size, thickness and nose radius: 08 is 0.8 mm. N means a negative insert with no clearance on the insert itself.') +
        src('מבנה הקוד לפי ⁦ISO 1832⁩, כמוסבר ב-' + a('https://www.protool-ltd.co.uk/blogs/blog/iso-turning-insert-nomenclature', 'Protool') + '; ⁦N⁩ = זווית חופש ⁦0°⁩ לפי ' + a('https://mscdirect.com/betterMRO/msc-generate-pdf/17741', 'MSC') + '. ערך מדויק לכל אות בטבלת היצרן.',
            'code layout per ISO 1832, as explained by ' + a('https://www.protool-ltd.co.uk/blogs/blog/iso-turning-insert-nomenclature', 'Protool') + '; N = 0° clearance per ' + a('https://mscdirect.com/betterMRO/msc-generate-pdf/17741', 'MSC') + '. Exact values for each letter in the maker\'s table.')))
    if getattr(B, 'MCH_EXTRA_FIGS', None):  # batch 14 adds its machining drawings here
        h.append(B.MCH_EXTRA_FIGS())
    if getattr(B, 'MCH_EXTRA_FIGS2', None):  # batch 25 cutting tools
        h.append(B.MCH_EXTRA_FIGS2())
    h.append(models([('חריטה', 'Turning', [('lathe', 'מחרטת ⁦CNC⁩'), ('conventional-lathe', 'מחרטה קונבנציונלית'), ('swiss', 'מחרטה שוויצרית'), ('vtl', 'מחרטה אנכית'), ('multispindle-lathe', 'מחרטה רב-צירית'), ('millturn', 'חריטה-כרסום')]),
                     ('כרסום', 'Milling', [('vmc-3axis', 'מרכז עיבוד אנכי'), ('cnc-5axis', 'חמישה צירים'), ('knee-mill', 'כרסומת קונבנציונלית'), ('gantry-mill', 'כרסומת גשר'), ('hmc-pallet', 'מרכז עיבוד אופקי'), ('hbm-7axis', 'כרסומת בורינג')]),
                     ('קידוח', 'Drilling', [('pillar-drill', 'מקדחה עמודית'), ('gun-drilling', 'קידוח עמוק')]),
                     ('השחזה וגימור', 'Grinding and finishing', [('surface-grinder', 'השחזה שטוחה'), ('cyl-grinder', 'השחזה גלילית'), ('centerless-grinder', 'השחזה ללא מרכזים'), ('internal-grinder', 'השחזת פנים'), ('jig-grinder', 'השחזת קואורדינטות'), ('honing', 'הונינג'), ('lapping', 'לאפינג'), ('tool-grinder', 'השחזת כלים')]),
                     ('שיניים ומשיכה', 'Gears and broaching', [('gear-hobbing', 'הובינג'), ('gear-shaper', 'עיצוב שיניים'), ('gear-grinder', 'השחזת שיניים'), ('broaching', 'ברוצ׳ינג'), ('slotting', 'חריצון')]),
                     ('עיבוד חשמלי וכימי', 'Electrical and chemical machining', [('wire-edm', 'חיתוך חוט'), ('sinker-edm', 'פריקה חשמלית בשיקוע'), ('edm-hole-drilling', 'חירור בניצוץ'), ('ecm', 'עיבוד אלקטרוכימי')])]))
    h.append('<div class="machine-card" data-fig="chip-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: שבב מודלל בכרסום', 'Worked example: chip thinning in milling') + '</div>' +
             p('בעומק רדיאלי קטן מחצי הקוטר, או בזווית כניסה קטנה מ-⁦90°⁩, השבב דק מההזנה לשן. כדי לשמור על עובי השבב שהיצרן ממליץ עליו, מגדילים את ⁦fz⁩.', 'With a radial depth under half the diameter, or an entering angle under 90°, the chip is thinner than the feed per tooth. To keep the maker\'s recommended chip thickness, raise fz.') +
             '<div class="ex-in"><label>' + T('קוטר הכרסום ⁦D⁩ (מ"מ)', 'Cutter diameter D (mm)') + '<input data-ex="D" type="number" value="12" step="1" min="1" inputmode="decimal"></label>' +
             '<label>' + T('עומק רדיאלי ⁦ae⁩ (מ"מ)', 'Radial depth ae (mm)') + '<input data-ex="ae" type="number" value="1.2" step="0.1" min="0.05" inputmode="decimal"></label>' +
             '<label>' + T('זווית כניסה ⁦κr⁩', 'Entering angle κr') + '<select data-ex="kr"><option value="90" selected>90°</option><option value="45">45°</option><option value="10">10°</option></select></label>' +
             '<label>' + T('עובי שבב מומלץ ⁦hex⁩ (מ"מ)', 'Recommended chip thickness hex (mm)') + '<input data-ex="hex" type="number" value="0.05" step="0.005" min="0.005" inputmode="decimal"></label>' +
             '<label>' + T('מספר שיניים ⁦z⁩', 'Number of teeth z') + '<input data-ex="z" type="number" value="4" step="1" min="1" inputmode="numeric"></label>' +
             '<label>' + T('מהירות חיתוך ⁦Vc⁩ (מ/דקה)', 'Cutting speed Vc (m/min)') + '<input data-ex="vc" type="number" value="120" step="5" min="1" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('השבב המרבי שווה להזנה לשן כש-⁦ae⁩ גדול מהרדיוס, וקטן ממנה כש-⁦ae⁩ קטן מהרדיוס, לפי ' + a('https://www.machiningdoctor.com/calculators/chip-thinning-calculator/', 'Machining Doctor') + '; ⁦hex = fz · sin κr⁩ (פי ⁦1.4⁩ בזווית ⁦45°⁩) לפי ' + a('https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness', 'Sandvik Coromant') + '; ⁦n = 1000·Vc/(π·D)⁩ ו-⁦vf = fz·z·n⁩ לפי ' + a('https://www.directools.com/documents/all/Sandvik_5747275_Catalog.pdf', 'קטלוג ⁦Sandvik⁩') + '. ⁦√(1 − (1 − 2ae/D)²)⁩ הוא הסינוס של זווית הכניסה של השן, מגאומטריה.',
                 'the maximum chip equals the feed per tooth when ae is above the radius and falls below it when ae is under the radius, per ' + a('https://www.machiningdoctor.com/calculators/chip-thinning-calculator/', 'Machining Doctor') + '; hex = fz · sin κr (×1.4 at 45°) per ' + a('https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness', 'Sandvik Coromant') + '; n = 1000·Vc/(π·D) and vf = fz·z·n per a ' + a('https://www.directools.com/documents/all/Sandvik_5747275_Catalog.pdf', 'Sandvik catalog') + '. √(1 − (1 − 2ae/D)²) is the sine of the tooth engagement angle, from geometry.') + '</div>')
    if getattr(B, 'MCH_EXTRA_EX', None):  # batch 14 worked examples after chip thinning
        h.append(B.MCH_EXTRA_EX())
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ WELDING
def joints():
    def j(kind):
        if kind == 'butt': o = '<rect class="m-work" x="6" y="28" width="46" height="16"/><rect class="m-work" x="58" y="28" width="46" height="16"/><path class="m-weld" d="M52,28 L58,28 L60,24 Q55,20 50,24 Z M52,44 L58,44 L58,44 Z"/>'
        elif kind == 'tee': o = '<rect class="m-work" x="6" y="48" width="98" height="14"/><rect class="m-work" x="48" y="6" width="14" height="42"/><path class="m-weld" d="M48,48 L48,38 L38,48 Z M62,48 L62,38 L72,48 Z"/>'
        elif kind == 'lap': o = '<rect class="m-work" x="6" y="40" width="70" height="14"/><rect class="m-work" x="40" y="26" width="64" height="14"/><path class="m-weld" d="M40,40 L40,30 L30,40 Z"/>'
        elif kind == 'corner': o = '<rect class="m-work" x="20" y="10" width="14" height="52"/><rect class="m-work" x="34" y="48" width="70" height="14"/><path class="m-weld" d="M34,48 L34,38 L44,48 Z"/>'
        else: o = '<rect class="m-work" x="10" y="20" width="90" height="12"/><rect class="m-work" x="10" y="32" width="90" height="12"/><path class="m-weld" d="M100,20 Q108,32 100,44 Z"/>'
        return mini(110, 66, o)
    return grid([(j('butt'), T('חיבור קת', 'Butt joint'), T('שני חלקים באותו מישור, קצה מול קצה.', 'Two parts in one plane, edge to edge.')),
                 (j('tee'), T('חיבור ⁦T⁩', 'T joint'), T('חלק אחד ניצב לשני, בדרך כלל בתפרי פינה.', 'One part square to the other, usually with fillet welds.')),
                 (j('lap'), T('חיבור חפיפה', 'Lap joint'), T('החלקים חופפים זה על זה.', 'The parts overlap.')),
                 (j('corner'), T('חיבור פינה', 'Corner joint'), T('שני קצוות נפגשים בזווית.', 'Two edges meet at an angle.')),
                 (j('edge'), T('חיבור שפה', 'Edge joint'), T('שני חלקים מקבילים מרותכים בשפה.', 'Two parallel parts welded along the edge.'))])


def fillet_fig():
    o = [svg_open(440, 230, 'fw', T('מבנה תפר פינה', 'Anatomy of a fillet weld'))]
    o.append('<rect class="m-work" x="20" y="150" width="400" height="40"/>')
    o.append('<rect class="m-work" x="140" y="20" width="40" height="130"/>')
    z = 70
    o.append('<path class="m-weld" d="M180,150 L180,%d L%d,150 Z"/>' % (150 - z, 180 + z))
    o.append('<path class="m-pen" d="M176,150 Q180,158 186,150 Z"/>')
    o.append('<line class="m-dim" x1="180" y1="200" x2="%d" y2="200"/>' % (180 + z)); o.append(text(180 + z / 2, 216, 'z', 'dg-name', 'middle'))
    o.append('<line class="m-dim" x1="196" y1="%d" x2="196" y2="150"/>' % (150 - z))
    tx, ty = 180 + z / 2, 150 - z / 2
    o.append('<line class="m-dim2" x1="180" y1="150" x2="%s" y2="%s"/>' % (f(tx), f(ty))); o.append(text(tx + 6, ty - 4, 'a', 'dg-name'))
    o.append(text(186, 172, T('שורש', 'root'), 'dg-lab'))
    o.append(text(180 + z + 6, 146, T('אצבע', 'toe'), 'dg-lab'))
    o.append(text(180 - 6, 150 - z - 4, T('אצבע', 'toe'), 'dg-lab', 'end'))
    o.append(text(300, 60, T('פני התפר', 'weld face'), 'dg-lab')); o.append('<line class="dg-ln" x1="298" y1="62" x2="%s" y2="%s"/>' % (f(tx + 10), f(ty + 2)))
    o.append(text(300, 110, T('⁦a = z / √2 ≈ 0.707·z⁩', 'a = z / √2 ≈ 0.707·z'), 'dg-name'))
    o.append('</svg>')
    return ''.join(o)


def preps():
    def g(kind):
        L = '<path class="m-work" d="%s"/>'
        if kind == 'I': o = L % 'M6,20 L52,20 L52,54 L6,54 Z' + L % 'M58,20 L104,20 L104,54 L58,54 Z'
        elif kind == 'V': o = L % 'M6,20 L42,20 L52,54 L6,54 Z' + L % 'M68,20 L104,20 L104,54 L58,54 Z'
        elif kind == 'HV': o = L % 'M6,20 L52,20 L52,54 L6,54 Z' + L % 'M72,20 L104,20 L104,54 L56,54 Z'
        elif kind == 'U': o = L % 'M6,20 L40,20 Q50,40 52,54 L6,54 Z' + L % 'M70,20 L104,20 L104,54 L58,54 Q60,40 70,20 Z'
        elif kind == 'J': o = L % 'M6,20 L52,20 L52,54 L6,54 Z' + L % 'M72,20 L104,20 L104,54 L56,54 Q58,36 72,20 Z'
        else: o = L % 'M6,10 L44,10 L52,37 L44,64 L6,64 Z' + L % 'M66,10 L104,10 L104,64 L66,64 L58,37 Z'
        return mini(110, 70, o)
    return grid([(g('I'), T('הכנה ישרה (⁦I⁩)', 'Square (I)'), T('לפחים דקים, בלי מדרון.', 'For thin plate, no bevel.')),
                 (g('V'), T('הכנת ⁦V⁩', 'Single V'), T('שני הקצוות משופעים. הנפוצה בעובי בינוני.', 'Both edges bevelled. Common at medium thickness.')),
                 (g('HV'), T('חצי ⁦V⁩', 'Single bevel'), T('רק קצה אחד משופע. החץ בסמל מצביע עליו.', 'Only one edge bevelled; the symbol arrow points to it.')),
                 (g('U'), T('הכנת ⁦U⁩', 'Single U'), T('פחות מתכת מילוי מ-⁦V⁩ בעובי גדול, אבל הכנה יקרה יותר.', 'Less filler than a V in thick plate, but costlier preparation.')),
                 (g('J'), T('הכנת ⁦J⁩', 'Single J'), T('חצי ⁦U⁩ על קצה אחד.', 'Half a U on one edge.')),
                 (g('X'), T('הכנת ⁦X⁩', 'Double V'), T('ריתוך משני הצדדים: פחות מילוי ופחות עיוות.', 'Welded from both sides: less filler and less distortion.'))])


def symbol_fig():
    o = [svg_open(440, 200, 'ws', T('מבנה סמל ריתוך לפי ⁦ISO 2553⁩', 'Welding symbol anatomy per ISO 2553'))]
    o.append('<rect class="m-work" x="20" y="130" width="120" height="16"/><rect class="m-work" x="80" y="70" width="16" height="60"/>')
    o.append('<line class="dg-ln" x1="100" y1="126" x2="170" y2="70"/>')
    o.append('<path class="m-arrowhead" d="M100,126 L104,114 L110,120 Z"/>')
    o.append('<line class="dg-ln" x1="170" y1="70" x2="370" y2="70"/>')
    o.append('<line class="dg-dash" x1="170" y1="78" x2="370" y2="78"/>')
    o.append('<path class="m-weld" d="M240,70 L240,52 L258,70 Z"/>')
    o.append(text(232, 64, 'a5', 'dg-name', 'end'))
    o.append('<circle class="ws-all" cx="170" cy="70" r="8"/>')
    o.append('<line class="dg-ln" x1="170" y1="70" x2="170" y2="36"/><path class="ws-flag" d="M170,36 L190,42 L170,48 Z"/>')
    o.append('<path class="dg-ln" d="M370,70 L386,56 M370,70 L386,84" fill="none"/>')
    o.append(text(392, 74, '135', 'dg-name'))
    o.append(text(300, 100, T('קו מקווקו = הצד השני', 'dashed line = other side'), 'dg-lab', 'middle'))
    o.append(text(300, 120, T('סמל על הקו הרציף = צד החץ', 'symbol on the solid line = arrow side'), 'dg-lab', 'middle'))
    o.append(text(196, 30, T('דגל: ריתוך בשטח', 'flag: site weld'), 'dg-lab'))
    o.append(text(140, 92, T('עיגול: מסביב', 'circle: all round'), 'dg-lab', 'end'))
    o.append(text(432, 104, T('זנב: תהליך', 'tail: process'), 'dg-lab', 'end'))
    o.append(text(220, 186, T('⁦a5⁩ = גרון ⁦5⁩ מ"מ, תפר פינה בצד החץ, בתהליך ⁦135⁩', 'a5 = 5 mm throat, fillet on the arrow side, process 135'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def welding_tab():
    h = ['<div id="wld-figs" class="wld-sec"><div class="dg-col">']
    h.append(card(T('סוגי חיבורים', 'Joint types'), joints()))
    h.append(card(T('מבנה תפר פינה', 'Anatomy of a fillet weld'), fillet_fig() +
        p('הרגל ⁦z⁩ היא אורך הצלע של המשולש. הגרון ⁦a⁩ הוא הגובה מהשורש לפני התפר, וקובע את החוזק. בתפר שווה שוקיים בזווית ישרה ⁦a⁩ הוא ⁦z⁩ חלקי שורש 2.', 'The leg z is the side of the triangle. The throat a is the height from the root to the face and governs strength. In an equal-leg fillet at a right angle, a is z divided by √2.') +
        src('⁦a⁩ = גרון התכן ו-⁦z⁩ = אורך הרגל לפי ⁦ISO 2553⁩, כמוסבר ב-' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/weld-symbols', 'TWI, ⁦Weld symbols⁩') + '; שורש, אצבע, פנים, רגל וגרון לפי ' + a('https://en.wikipedia.org/wiki/Fillet_weld', 'ויקיפדיה, ⁦Fillet weld⁩') + '.',
            'a = design throat and z = leg length per ISO 2553, as explained by ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/weld-symbols', 'TWI, Weld symbols') + '; root, toe, face, leg and throat per ' + a('https://en.wikipedia.org/wiki/Fillet_weld', 'Wikipedia, Fillet weld') + '.')))
    h.append(card(T('הכנות קצה לריתוך חריץ', 'Edge preparations for groove welds'), preps()))
    h.append(card(T('סמל ריתוך', 'Welding symbol'), symbol_fig() +
        p('בתקן הבינלאומי יש לקו הייחוס קו מקווקו מקביל. סמל שנוגע בקו הרציף פירושו ריתוך בצד שהחץ נוגע בו, וסמל על הקו המקווקו פירושו ריתוך בצד השני. בתקן האמריקאי אין קו מקווקו: מתחת לקו זה צד החץ.', 'In the international standard the reference line has a parallel dashed line. A symbol on the solid line means welding on the side the arrow touches; on the dashed line, the other side. The American standard has no dashed line: below the line is the arrow side.') +
        src('הקו המקווקו כסימן לצד השני לפי ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/weld-symbols', 'TWI') + ' ו-' + a('https://app.aws.org/forum/topic_show.pl?pid=71087', 'פורום ⁦AWS⁩') + '; דגל, עיגול וזנב לפי ' + a('https://www.bd.gov.hk/doc/en/resources/codes-and-references/code-and-design-manuals/suos2011/SUOS2011_annex_c.pdf', 'נספח ⁦C⁩ של מדריך הפלדה של הונג קונג') + '. ⁦135⁩ הוא ⁦MAG⁩ בטבלת המספרים של ⁦ISO 4063⁩ (' + a('https://vibromera.eu/?p=100308', 'רשימת תהליכים') + ').',
            'the dashed line for the other side per ' + a('https://www.twi-global.com/technical-knowledge/job-knowledge/weld-symbols', 'TWI') + ' and an ' + a('https://app.aws.org/forum/topic_show.pl?pid=71087', 'AWS forum answer') + '; flag, circle and tail per ' + a('https://www.bd.gov.hk/doc/en/resources/codes-and-references/code-and-design-manuals/suos2011/SUOS2011_annex_c.pdf', 'annex C of the Hong Kong steel code') + '. 135 is MAG in the ISO 4063 numbering (' + a('https://vibromera.eu/?p=100308', 'process list') + ').')))
    if getattr(B, 'WLD_EXTRA_FIGS', None):  # batch 12 adds its welding drawings here
        h.append(B.WLD_EXTRA_FIGS())
    h.append(models([('ריתוך', 'Welding', [('robot-welding', 'תא ריתוך רובוטי'), ('laser-welding', 'ריתוך לייזר'), ('spot-welder', 'ריתוך נקודות'), ('friction-stir-welding', 'ריתוך ערבול בחיכוך'), ('electron-beam-welding', 'ריתוך בקרן אלקטרונים'), ('vacuum-brazing-furnace', 'הלחמה קשה בוואקום'), ('wire-arc-additive', 'בנייה בקשת וחוט')])]))
    proc = ''.join('<option value="%s"%s>%s</option>' % (k, ' selected' if k == '0.8m' else '', lab) for k, lab in (
        ('0.8m', T('⁦MAG⁩ / ⁦MIG⁩ (⁦k = 0.8⁩)', 'MAG / MIG (k = 0.8)')), ('0.8s', T('אלקטרודה מצופה (⁦k = 0.8⁩)', 'MMA (k = 0.8)')), ('1.0', T('קשת שקועה (⁦k = 1.0⁩)', 'SAW (k = 1.0)')), ('0.6', T('⁦TIG⁩ (⁦k = 0.6⁩)', 'TIG (k = 0.6)'))))
    h.append('<div class="machine-card" data-fig="heat-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: הספק חום בריתוך', 'Worked example: welding heat input') + '</div>' +
             p('הספק החום הוא האנרגיה שנכנסת לכל מילימטר של תפר. הוא קובע את קצב הקירור ואת התכונות של אזור הריתוך.', 'Heat input is the energy delivered per millimetre of weld. It sets the cooling rate and the properties of the weld zone.') +
             '<div class="ex-in"><label>' + T('תהליך', 'Process') + '<select data-ex="k">' + proc + '</select></label>' +
             '<label>' + T('מתח ⁦U⁩ (וולט)', 'Voltage U (V)') + '<input data-ex="u" type="number" value="28" step="0.5" min="1" inputmode="decimal"></label>' +
             '<label>' + T('זרם ⁦I⁩ (אמפר)', 'Current I (A)') + '<input data-ex="i" type="number" value="250" step="5" min="1" inputmode="decimal"></label>' +
             '<label>' + T('מהירות התקדמות (מ"מ/דקה)', 'Travel speed (mm/min)') + '<input data-ex="v" type="number" value="300" step="10" min="1" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦Q = k·U·I·60 / (v·1000)⁩ ב-קילו-ג׳אול למ"מ, ומקדמי ⁦k⁩ לפי ' + a('https://websitecdn.ssab.com/en/support/processing/how-to-weld/welding-heat-input', 'SSAB, ⁦Heat input⁩') + ' (לפי ⁦EN 1011-1⁩); ההבדל בין אנרגיית קשת להספק חום לפי ' + a('https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-the-difference-between-heat-input-and-arc-energy', 'TWI') + '.',
                 'Q = k·U·I·60 / (v·1000) in kJ/mm, and the k factors per ' + a('https://websitecdn.ssab.com/en/support/processing/how-to-weld/welding-heat-input', 'SSAB, Heat input') + ' (after EN 1011-1); arc energy versus heat input per ' + a('https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-the-difference-between-heat-input-and-arc-energy', 'TWI') + '.') + '</div>')
    els = [('c', 'C', '0.18'), ('mn', 'Mn', '1.40'), ('cr', 'Cr', '0.10'), ('mo', 'Mo', '0.02'), ('vv', 'V', '0.01'), ('ni', 'Ni', '0.10'), ('cu', 'Cu', '0.15')]
    h.append('<div class="machine-card" data-fig="ce-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: שווה ערך פחמן', 'Worked example: carbon equivalent') + '</div>' +
             p('שווה ערך הפחמן מסכם את השפעת יסודות הסגסוג על נטיית האזור המושפע מחום להתקשות. ככל שהוא גבוה יותר, הריתוך דורש יותר זהירות, למשל חימום מוקדם.', 'The carbon equivalent sums how much the alloying elements make the heat-affected zone harden. The higher it is, the more care welding needs, such as preheat.') +
             '<div class="ex-in">' + ''.join('<label>%s (%%)<input data-ex="%s" type="number" value="%s" step="0.01" min="0" inputmode="decimal"></label>' % (sym, k, v) for k, sym, v in els) + '</div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦CE = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15⁩ שאומץ על ידי ⁦IIW⁩ לפי ' + a('https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-the-difference-between-the-various-carbon-equivalent-formulae-used-in-relation-to-hydrogen-cracking', 'TWI') + '; טבלת יכולת הריתוך לפי ' + a('https://en.wikipedia.org/wiki/Equivalent_carbon_content', 'ויקיפדיה') + '. הנוסחה מתאימה לפלדות פחמן ופחמן-מנגן, לא לפלדות ⁦Cr-Mo⁩. ההרכב בדוגמה הוא ערכי הדגמה.',
                 'CE = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15 as adopted by the IIW per ' + a('https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-the-difference-between-the-various-carbon-equivalent-formulae-used-in-relation-to-hydrogen-cracking', 'TWI') + '; the weldability bands per ' + a('https://en.wikipedia.org/wiki/Equivalent_carbon_content', 'Wikipedia') + '. Suited to carbon and C-Mn steels, not Cr-Mo steels. The composition shown is a demo.') + '</div>')
    if getattr(B, 'WLD_EXTRA_EX', None):  # batch 12 worked example after the carbon equivalent
        h.append(B.WLD_EXTRA_EX())
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ MANUFACTURING TECHNOLOGIES
def sand_mold():
    o = [svg_open(440, 230, 'sm', T('תבנית חול בחתך', 'Sand mould in section'))]
    o.append('<rect class="sm-sand" x="20" y="20" width="400" height="190"/>')
    o.append('<line class="sm-pl" x1="10" y1="115" x2="430" y2="115"/>')
    o.append('<rect class="sm-metal" x="160" y="85" width="160" height="60" rx="4"/>')     # cavity
    o.append('<rect class="sm-core" x="215" y="100" width="50" height="30" rx="3"/>')       # core
    o.append('<path class="sm-metal" d="M70,20 L90,20 L86,105 L74,105 Z"/>')                # sprue
    o.append('<rect class="sm-metal" x="74" y="105" width="86" height="10"/>')             # runner + gate
    o.append('<rect class="sm-metal" x="330" y="40" width="34" height="75" rx="10"/>')     # riser
    o.append('<rect class="sm-metal" x="320" y="100" width="12" height="15"/>')
    for x, y, lab, anc in ((80, 14, T('תעלת יציקה', 'sprue'), 'middle'), (120, 128, T('מוביל ושער', 'runner and gate'), 'middle'), (240, 160, T('חלל החלק', 'part cavity'), 'middle'),
                           (240, 119, T('ליבה', 'core'), 'middle'), (347, 34, T('מזין', 'riser'), 'middle'), (424, 110, T('קו חלוקה', 'parting line'), 'end')):
        o.append(text(x, y, lab, 'dg-lab', anc))
    o.append(text(30, 40, T('חצי עליון', 'cope'), 'dg-ax')); o.append(text(30, 200, T('חצי תחתון', 'drag'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def forming_minis():
    def m(kind):
        if kind == 'open':
            o = '<rect class="m-tool" x="20" y="4" width="70" height="14"/><rect class="m-tool" x="20" y="52" width="70" height="14"/><rect class="m-work" x="30" y="18" width="50" height="34" rx="6"/>' + arrow(100, 30, 82, 30) + arrow(10, 30, 28, 30)
        elif kind == 'closed':
            o = '<path class="m-tool" d="M10,4 L100,4 L100,30 L70,30 L66,20 L44,20 L40,30 L10,30 Z"/><path class="m-tool" d="M10,66 L100,66 L100,40 L70,40 L66,50 L44,50 L40,40 L10,40 Z"/><path class="m-work" d="M40,30 L44,20 L66,20 L70,30 L96,33 L96,37 L70,40 L66,50 L44,50 L40,40 L14,37 L14,33 Z"/>'
        elif kind == 'bend':
            o = '<path class="m-tool" d="M42,4 L68,4 L55,30 Z"/><path class="m-tool" d="M20,62 L40,62 L55,44 L70,62 L90,62 L90,66 L20,66 Z"/><path class="m-work" d="M6,24 L50,36 Q55,40 60,36 L104,24 L104,29 L60,41 Q55,45 50,41 L6,29 Z"/>'
        elif kind == 'draw':
            o = '<rect class="m-tool" x="38" y="2" width="34" height="44"/><rect class="m-tool" x="10" y="28" width="22" height="8"/><rect class="m-tool" x="78" y="28" width="22" height="8"/><path class="m-work" d="M10,36 L36,36 L36,62 L74,62 L74,36 L100,36 L100,40 L78,40 L78,66 L32,66 L32,40 L10,40 Z"/><rect class="m-tool" x="10" y="40" width="20" height="26"/><rect class="m-tool" x="80" y="40" width="20" height="26"/>'
        else:
            o = '<rect class="m-tool" x="4" y="14" width="18" height="40"/><rect class="m-tool2" x="22" y="8" width="56" height="52"/><rect class="m-work" x="22" y="16" width="52" height="36"/><rect class="m-tool" x="74" y="8" width="8" height="18"/><rect class="m-tool" x="74" y="42" width="8" height="18"/><rect class="m-work" x="74" y="26" width="32" height="16"/>' + arrow(2, 34, 18, 34)
        return mini(110, 70, o)
    return grid([(m('open'), T('חישול פתוח', 'Open-die forging'), T('קורנס שטוח מעצב את החלק בהרבה מכות. מתאים לחלקים גדולים וכמויות קטנות.', 'Flat dies shape the part in many blows. Suits large parts and small quantities.')),
                 (m('closed'), T('חישול בתבנית סגורה', 'Closed-die forging'), T('המתכת ממלאת חלל בצורת החלק. העודף יוצא כשפת חישול ונחתך אחר כך.', 'Metal fills a cavity shaped like the part; the surplus escapes as flash and is trimmed off.')),
                 (m('bend'), T('כיפוף פח', 'Press brake bending'), T('אגרוף לוחץ את הפח לתוך תבנית ⁦V⁩. אחרי השחרור הפח חוזר מעט, ולכן מכופפים מעט יותר.', 'A punch presses the sheet into a V die; on release the sheet springs back slightly, so it is over-bent.')),
                 (m('draw'), T('משיכה עמוקה', 'Deep drawing'), T('האגרוף מושך דיסק פח לתוך התבנית ויוצר כוס. מחזיק הדיסק מונע קמטים.', 'The punch draws a blank into the die to form a cup; the blank holder prevents wrinkles.')),
                 (m('extrude'), T('אקסטרוזיה', 'Extrusion'), T('בוכנה דוחפת גלם חם דרך תבנית, ויוצא פרופיל ארוך בחתך קבוע.', 'A ram pushes a hot billet through a die, giving a long profile of constant section.'))])


def bend_fig():
    o = [svg_open(440, 220, 'bf', T('כיפוף פח: רדיוס, עובי וציר ניטרלי', 'Sheet bending: radius, thickness and neutral axis'))]
    cx, cy, R, Th, k = 200, 100, 50, 22, 0.42          # bend centre, inside radius, thickness, K for the sketch
    yi, xo = cy + R, cx + R                            # inside face of the flat leg, inside face of the upright leg
    o.append('<path class="m-work" d="M40,%d L%d,%d A%d,%d 0 0,0 %d,%d L%d,20 L%d,20 L%d,%d A%d,%d 0 0,1 %d,%d L40,%d Z"/>' % (
        yi, cx, yi, R, R, xo, cy, xo, xo + Th, xo + Th, cy, R + Th, R + Th, cx, yi + Th, yi + Th))
    rn = R + k * Th
    o.append('<path class="dg-dash" d="M40,%s L%d,%s A%s,%s 0 0,0 %s,%d L%s,20" fill="none"/>' % (f(cy + rn), cx, f(cy + rn), f(rn), f(rn), f(cx + rn), cy, f(cx + rn)))
    o.append('<circle class="jd-pt" cx="%d" cy="%d" r="3"/>' % (cx, cy))
    o.append('<line class="m-dim" x1="%d" y1="%d" x2="%s" y2="%s"/>' % (cx, cy, f(cx + R * 0.707), f(cy + R * 0.707))); o.append(text(cx + 10, cy + 30, 'R', 'dg-name'))
    o.append('<line class="m-dim" x1="60" y1="%d" x2="60" y2="%d"/>' % (yi, yi + Th)); o.append(text(54, yi + 16, 'T', 'dg-name', 'end'))
    o.append(text(432, 50, T('ציר ניטרלי: ⁦K·T⁩ מהפנים', 'neutral axis: K·T from inside'), 'dg-lab', 'end'))
    o.append('<line class="dg-ln" x1="%s" y1="56" x2="%s" y2="56"/>' % (f(cx + rn + 2), f(cx + rn + 40)))
    o.append(text(300, 130, T('החוץ נמתח', 'outside stretches'), 'dg-lab'))
    o.append(text(300, 150, T('הפנים נלחץ', 'inside compresses'), 'dg-lab'))
    o.append('</svg>')
    return ''.join(o)


def mfgtech_tab():
    h = ['<div id="mfg-figs" class="mfg-sec"><div class="dg-col">']
    h.append(card(T('תבנית חול בחתך', 'Sand mould in section'), sand_mold() +
        p('המתכת נשפכת לתעלת היציקה, עוברת במוביל ובשער אל חלל החלק. המזין הוא מאגר מתכת חמה שמזין את החלק בזמן שהוא מתכווץ בהתמצקות. הליבה יוצרת חלל פנימי, וקו החלוקה הוא המקום שבו התבנית נפתחת.', 'Metal is poured into the sprue and flows through the runner and gate into the cavity. The riser is a reservoir of hot metal that feeds the part as it shrinks on solidifying. The core forms an internal cavity, and the parting line is where the mould opens.')))
    h.append(card(T('חישול, כיפוף, משיכה ואקסטרוזיה', 'Forging, bending, drawing and extrusion'), forming_minis()))
    h.append(card(T('כיפוף פח', 'Sheet bending'), bend_fig() +
        p('בכיפוף החוץ נמתח והפנים נלחץ, וביניהם יש שכבה שאורכה לא משתנה: הציר הניטרלי. מקדם ⁦K⁩ קובע איפה היא נמצאת. לפיו מחשבים את אורך הפח הפרוש.', 'In bending the outside stretches and the inside compresses; between them is a layer whose length does not change, the neutral axis. The K factor sets where it lies, and the flat length is worked out from it.') +
        src('ההגדרה ⁦K = t/T⁩ לפי ' + a('https://www.thefabricator.com/thefabricator/article/bending/analyzing-the-k-factor-in-sheet-metal-bending-part-ii', 'The Fabricator') + '. השרטוט סכמטי.', 'the definition K = t/T per ' + a('https://www.thefabricator.com/thefabricator/article/bending/analyzing-the-k-factor-in-sheet-metal-bending-part-ii', 'The Fabricator') + '. The drawing is schematic.')))
    if getattr(B, 'MFG_EXTRA_FIGS', None):  # batch 19 adds its process drawings here
        h.append(B.MFG_EXTRA_FIGS())
    if getattr(B, 'MFG_EXTRA_FIGS2', None):  # batch 20 casting and additive drawings
        h.append(B.MFG_EXTRA_FIGS2())
    h.append(models([('יציקה', 'Casting', [('sand-casting-line', 'יציקת חול'), ('investment-casting', 'יציקה בשעווה אבודה'), ('die-casting', 'יציקה בלחץ'), ('centrifugal-casting', 'יציקה צנטריפוגלית'), ('continuous-casting', 'יציקה רציפה')]),
                     ('עיצוב במתכת', 'Forming', [('forging-press', 'מכבש חישול'), ('extrusion-press', 'אקסטרוזיה'), ('thread-rolling', 'גלגול הברגות'), ('flow-forming', 'עיצוב בגלגלות'), ('metal-spinning', 'ריקוע סיבובי'), ('plate-roll', 'מערגלת פחים'), ('tube-bender', 'מכופפת צינורות')]),
                     ('עיבוד פח', 'Sheet metal', [('press-brake', 'מכופפת'), ('turret-punch', 'מנקבת צריח'), ('guillotine-shear', 'מספריים גיליוטינה'), ('deep-drawing-press', 'משיכה עמוקה'), ('progressive-die-press', 'סטמפה מתקדמת'), ('clinching-press', 'חיבור במעיכה')]),
                     ('חיתוך', 'Cutting', [('laser-cutter', 'חיתוך לייזר'), ('plasma-cutter', 'חיתוך פלזמה'), ('waterjet', 'חיתוך בסילון מים'), ('laser-tube-cutter', 'לייזר לצינורות'), ('band-saw', 'מסור סרט'), ('cold-saw', 'מסור דיסק')]),
                     ('ייצור תוספתי', 'Additive manufacturing', [('metal-3d-printer', 'היתוך לייזר במיטת אבקה'), ('ebm-powder-bed', 'היתוך בקרן אלקטרונים'), ('metal-binder-jetting', 'הזרקת קושר'), ('ded-hybrid', 'הפקדה באנרגיה מכוונת'), ('wire-arc-additive', 'קשת וחוט'), ('fdm-printer', 'הדפסה בהזרקת חוט'), ('sla-printer', 'סטריאוליתוגרפיה'), ('sls-printer', 'סינטור לייזר')]),
                     ('אבקה, הזרקה וגימור', 'Powder, moulding and finishing', [('mim', 'הזרקת מתכת'), ('injection-molding', 'הזרקת פלסטיק'), ('vibratory-finishing', 'גימור ויברציה'), ('shot-peening', 'ירי כדורים'), ('blast-cabinet', 'ארון התזה')])]))
    h.append('<div class="machine-card" data-fig="bend-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: אורך פרישה בכיפוף', 'Worked example: flat length of a bend') + '</div>' +
             p('מכניסים עובי, רדיוס פנימי, זווית כיפוף ושתי צלעות שנמדדות מבחוץ, ומקבלים את מקדם ⁦K⁩ מהטבלה, את תוספת הכיפוף ואת אורך הפח הפרוש.', 'Enter the thickness, inside radius, bend angle and two flanges measured on the outside to get the K factor from the table, the bend allowance and the flat length.') +
             '<div class="ex-in"><label>' + T('עובי ⁦T⁩ (מ"מ)', 'Thickness T (mm)') + '<input data-ex="t" type="number" value="2" step="0.1" min="0.1" inputmode="decimal"></label>' +
             '<label>' + T('רדיוס פנימי ⁦R⁩ (מ"מ)', 'Inside radius R (mm)') + '<input data-ex="r" type="number" value="2" step="0.1" min="0" inputmode="decimal"></label>' +
             '<label>' + T('זווית כיפוף (מעלות)', 'Bend angle (degrees)') + '<input data-ex="ang" type="number" value="90" step="1" min="1" max="179" inputmode="decimal"></label>' +
             '<label>' + T('חומר', 'Material') + '<select data-ex="mat"><option value="0">' + T('רך (אלומיניום)', 'soft (aluminium)') + '</option><option value="1" selected>' + T('בינוני (פלדה)', 'medium (steel)') + '</option><option value="2">' + T('קשה (פלדת אל-חלד)', 'hard (stainless)') + '</option></select></label>' +
             '<label>' + T('צלע ⁦A⁩ מבחוץ (מ"מ)', 'Flange A, outside (mm)') + '<input data-ex="la" type="number" value="50" step="1" min="1" inputmode="decimal"></label>' +
             '<label>' + T('צלע ⁦B⁩ מבחוץ (מ"מ)', 'Flange B, outside (mm)') + '<input data-ex="lb" type="number" value="30" step="1" min="1" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦BA = π·θ·(R + K·T)/180⁩ ו-⁦BD = 2·(R + T)·tan(θ/2) − BA⁩ לפי ' + a('https://www.omnicalculator.com/construction/bend-allowance', 'Omni Calculator') + '; מקדם ⁦K⁩ לכיפוף אוויר לפי יחס ⁦R/T⁩ וקשיות החומר לפי ' + a('https://users.metu.edu.tr/sonmez/MECH%20114/Sheet%20Metal%20Work.pdf', 'טבלת ⁦METU⁩') + '. מקדם מדויק מקבלים מכיפוף ניסיון במכונה ובחומר שלכם.',
                 'BA = π·θ·(R + K·T)/180 and BD = 2·(R + T)·tan(θ/2) − BA per ' + a('https://www.omnicalculator.com/construction/bend-allowance', 'Omni Calculator') + '; the air-bending K factor by R/T ratio and material hardness per a ' + a('https://users.metu.edu.tr/sonmez/MECH%20114/Sheet%20Metal%20Work.pdf', 'METU table') + '. An exact K comes from a test bend on your machine and material.') + '</div>')
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


CSS4 = '''<style>
.dg text.m4-on{fill:#1f2328}
.m-tool2{fill:var(--card);stroke:var(--muted);stroke-dasharray:4 3}.m-weld{fill:var(--orange);opacity:.85;stroke:var(--orange)}.m-pen{fill:var(--red);opacity:.7}
.m-dim2{stroke:var(--red);stroke-width:2}.ic-box{fill:var(--surface);stroke:var(--orange)}.ic-code{font:700 20px ui-monospace,Menlo,Consolas,monospace;fill:var(--text)}
.ws-all{fill:none;stroke:var(--text);stroke-width:1.5}.ws-flag{fill:var(--text)}
.sm-sand{fill:#d8c69c;stroke:var(--muted)}svg[aria-labelledby^="sm-t"] text:not(:first-of-type){fill:#1f2328}.sm-pl{stroke:var(--blue);stroke-width:2;stroke-dasharray:8 4}.sm-metal{fill:var(--orange);opacity:.75}.sm-core{fill:#b89a62;stroke:var(--muted)}
.mdl-groups{display:grid;gap:10px}.mdl-g b{display:block;font-size:13px;margin-bottom:6px;color:var(--text)}.mdl-links{display:flex;flex-wrap:wrap;gap:6px}
.mdl-a{display:inline-block;padding:5px 10px;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:var(--blue);font-size:12.5px;text-decoration:none}
.mdl-a:hover,.mdl-a:focus-visible{border-color:var(--blue)}
</style>'''


def pages():
    return [
        ('machining', '<button class="mch-tab" onclick="showMch(\'tools\',this)">', '<div id="mch-vc"', 'mch-geom',
         lambda: '<button class="mch-tab" onclick="showMch(\'geom\',this)">📐 %s</button>' % T('גאומטריה וכלים', 'Geometry & tools'), machining_tab),
        ('mfgtech', '<button class="mfg-tab" onclick="showMfg(\'cutting\',this)">', '<div id="mfg-machining"', 'mfg',
         lambda: '<button class="mfg-tab" onclick="showMfg(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמה', 'Drawings & example'), mfgtech_tab),
        ('welding', '<button class="wld-tab" onclick="show_wld(\'symbols\',this)">', '<div id="wld-mig"', 'wld',
         lambda: '<button class="wld-tab" onclick="show_wld(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), welding_tab),
    ]
