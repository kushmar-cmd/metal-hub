"""Batch 3: fasteners, GD&T (what the page does not draw yet), inspection. Imported by build-figs.py (helpers through B)."""
import math

B = None


def T(he, en): return B.T(he, en)
def lr(s): return B.lr(s)
def f(x): return B.f(x)
def text(*a, **k): return B.text(*a, **k)
def a(h, l): return B.a(h, l)
def svg_open(w, h, key, title):
    return '<svg class="dg" viewBox="0 0 %d %d" role="img" aria-labelledby="%s-t-%s"><title id="%s-t-%s">%s</title>' % (w, h, key, B.LANG, key, B.LANG, title)
def card(title, body):
    return '<div class="machine-card"><div class="mc-title" style="color:var(--orange)">%s</div>%s</div>' % (title, body)
def p(he, en): return '<p class="dg-p">' + T(he, en) + '</p>'
def src(he, en): return '<div class="dg-src">' + T('מקורות: ', 'Sources: ') + T(he, en) + '</div>'
def grid(items): return '<div class="ct-grid">' + ''.join('<div class="ct">%s<b>%s</b>%s</div>' % it for it in items) + '</div>'
def mini(w, h, body): return '<svg class="dg-mini" viewBox="0 0 %d %d" aria-hidden="true">%s</svg>' % (w, h, body)


def thread_lines(x0, x1, y0, y1, step=5):
    return ''.join('<line class="m-feedmark" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(x), y0, f(x + 3), y1) for x in frange(x0, x1 - 3, step))


def frange(a0, a1, st):
    out, x = [], a0
    while x <= a1 + 1e-9:
        out.append(x); x += st
    return out


# ================================================================ FASTENERS
def heads():
    sh = lambda x0, x1, y0=30, y1=50: '<rect class="m-work" x="%s" y="%s" width="%s" height="%s"/>' % (x0, y0, x1 - x0, y1 - y0) + thread_lines(x0 + 20, x1, y0, y1)
    items = [
        (mini(120, 80, '<rect class="m-tool" x="6" y="20" width="22" height="40" rx="2"/><line class="dg-ln" x1="6" y1="33" x2="28" y2="33"/><line class="dg-ln" x1="6" y1="47" x2="28" y2="47"/>' + sh(28, 114)),
         T('בורג משושה', 'Hex bolt'), T('מפתח חיצוני. הנפוץ ביותר בחיבורים כלליים.', 'External wrench. The most common general fastener.')),
        (mini(120, 80, '<rect class="m-tool" x="6" y="22" width="22" height="36" rx="4"/><rect class="m-hole" x="6" y="33" width="10" height="14"/>' + sh(28, 114)),
         T('בורג אלן', 'Socket head cap screw'), T('ראש גלילי עם משושה פנימי. נכנס לשקע ונחסך מקום למפתח.', 'Cylindrical head with a hex socket. Sinks into a counterbore and needs no wrench room.')),
        (mini(120, 80, '<path class="m-tool" d="M28,22 Q8,24 6,40 Q8,56 28,58 Z"/><rect class="m-hole" x="10" y="35" width="7" height="10"/>' + sh(28, 114)),
         T('בורג ראש כפתור', 'Button head screw'), T('ראש מעוגל ונמוך. מראה נקי, עומס נמוך יותר מבורג אלן.', 'Low rounded head. Neat look, lower load than a cap screw.')),
        (mini(120, 80, '<path class="m-tool" d="M6,18 L30,32 L30,48 L6,62 Z"/><rect class="m-hole" x="6" y="34" width="9" height="12"/>' + sh(30, 114)),
         T('בורג אלן שקוע', 'Countersunk socket screw'), T('ראש חרוטי שנכנס לשקיעה ומתיישר עם פני החלק.', 'Conical head that sits flush in a countersink.')),
        (mini(120, 80, '<rect class="m-tool" x="14" y="22" width="14" height="36" rx="3"/><rect class="m-hole" x="14" y="35" width="6" height="10"/>' + sh(28, 114)),
         T('בורג אלן ראש נמוך', 'Low head cap screw'), T('ראש בחצי גובה, למקומות צפופים.', 'Half-height head for tight spaces.')),
        (mini(120, 80, '<rect class="m-tool" x="6" y="22" width="18" height="36" rx="3"/><rect class="m-work" x="24" y="27" width="50" height="26"/><rect class="m-work" x="74" y="32" width="40" height="16"/>' + thread_lines(80, 114, 32, 48)),
         T('בורג כתף', 'Shoulder screw'), T('כתף מלוטשת בקוטר מדויק משמשת ציר או מוביל.', 'A ground shoulder of exact diameter acts as a pivot or guide.')),
        (mini(120, 80, '<rect class="m-work" x="20" y="30" width="80" height="20"/><rect class="m-hole" x="20" y="35" width="8" height="10"/>' + thread_lines(30, 100, 30, 50)),
         T('בורג ללא ראש', 'Set screw'), T('כולו מוברג. לוחץ על ציר ומונע ממנו לזוז.', 'Fully threaded. Presses on a shaft to stop it moving.')),
        (mini(120, 80, '<rect class="m-tool" x="6" y="22" width="20" height="36" rx="3"/><rect class="m-work" x="26" y="34" width="34" height="12"/><rect class="m-work" x="60" y="30" width="54" height="20"/>' + thread_lines(64, 114, 30, 50)),
         T('בורג שבוי', 'Captive screw'), T('גוף מוצר בקוטר הליבה שומר את הבורג בפנל אחרי שחרור.', 'A shank reduced to the minor diameter keeps the screw in the panel when loosened.')),
    ]
    return grid(items)


def nuts_washers():
    items = [
        (mini(110, 70, '<path class="m-tool" d="M55,8 L85,25 L85,45 L55,62 L25,45 L25,25 Z"/><circle class="m-hole2" cx="55" cy="35" r="13"/>'),
         T('אום משושה', 'Hex nut'), T('המבט מלמטה: משושה עם הברגה פנימית.', 'Seen from below: a hexagon with an internal thread.')),
        (mini(110, 70, '<rect class="m-work" x="48" y="4" width="14" height="62"/><rect class="m-tool" x="20" y="14" width="70" height="16" rx="2"/><rect class="m-tool" x="20" y="34" width="70" height="16" rx="2"/>'),
         T('אום נגדי', 'Jam nut'), T('שני אומים מהודקים זה נגד זה ונועלים זה את זה.', 'Two nuts tightened against each other lock each other.')),
        (mini(110, 70, '<path class="m-tool" d="M55,8 L85,25 L85,45 L55,62 L25,45 L25,25 Z"/><circle class="m-hole2" cx="55" cy="35" r="11"/>' + ''.join('<rect class="m-hole" x="%s" y="%s" width="8" height="8" transform="rotate(%d 55 35)"/>' % (51, 6, ang) for ang in range(0, 360, 60))),
         T('אום מחורץ', 'Castle nut'), T('חריצים בראש האום, וסיכה מפוצלת עוברת דרכם ודרך חור בבורג.', 'Slots on top; a split pin passes through them and a hole in the bolt.')),
        (mini(110, 70, '<circle class="m-tool" cx="55" cy="35" r="28"/><circle class="m-hole2" cx="55" cy="35" r="12"/>'),
         T('דסקית שטוחה', 'Flat washer'), T('מפזרת את לחץ הראש או האום על שטח גדול יותר.', 'Spreads the head or nut pressure over a larger area.')),
        (mini(110, 70, '<path class="m-tool" d="M27,35 A28,28 0 1,1 49,62 L52,48 A14,14 0 1,0 41,35 Z"/><line class="dg-ln" x1="46" y1="64" x2="56" y2="46"/>'),
         T('דסקית קפיצית', 'Spring washer'), T('טבעת מפוצלת ומעוותת. הספרות מראה שכוח הנעילה שלה מוגבל.', 'A split, twisted ring. Its locking effect is limited.')),
        (mini(110, 70, '<rect class="m-tool" x="10" y="20" width="90" height="12"/><rect class="m-tool" x="10" y="38" width="90" height="12"/>' + ''.join('<path class="m-work" d="M%d,32 l6,-6 l6,6" fill="none"/><path class="m-work" d="M%d,38 l6,6 l6,-6" fill="none"/>' % (x, x) for x in range(12, 96, 12))),
         T('דסקית טריז נועלת', 'Wedge-locking washer'), T('זוג דסקיות עם משטחי טריז. השיפוע גדול משיפוע ההברגה, ולכן הבורג לא נפתח מרטט.', 'A pair with cam faces steeper than the thread lead, so vibration cannot turn the bolt loose.')),
    ]
    return grid(items)


def pins_keys():
    items = [
        (mini(110, 70, '<rect class="m-work" x="5" y="10" width="100" height="22"/><rect class="m-work" x="5" y="38" width="100" height="22"/><rect class="m-tool" x="45" y="4" width="20" height="62" rx="6"/>'),
         T('פין מיקום', 'Dowel pin'), T('ממקם שני חלקים זה מול זה במדויק. הבורג מהדק, הפין ממקם.', 'Locates two parts precisely. The bolt clamps, the pin locates.')),
        (mini(110, 70, '<rect class="m-tool" x="20" y="22" width="70" height="26" rx="4"/><rect class="m-hole" x="20" y="33" width="70" height="4"/><rect class="m-card" x="20" y="27" width="70" height="16" rx="2"/>'),
         T('פין קפיצי', 'Spring pin'), T('צינור מפוצל שנלחץ לחור קטן ממנו ונשאר בו בכוח הקפיץ.', 'A slotted tube pressed into a smaller hole, held by its own spring force.')),
        (mini(110, 70, '<rect class="m-tool" x="10" y="26" width="78" height="18" rx="3"/><rect class="m-tool" x="6" y="20" width="10" height="30" rx="2"/><path class="m-work" d="M92,22 q10,13 0,26" fill="none"/><rect class="m-hole" x="80" y="31" width="6" height="8"/>'),
         T('פין מזלג וסיכה מפוצלת', 'Clevis pin and split pin'), T('הפין מחבר מזלג לעין, והסיכה המפוצלת מונעת ממנו לצאת.', 'The pin joins a clevis to an eye; the split pin keeps it in.')),
        (mini(110, 70, '<rect class="m-work" x="5" y="25" width="100" height="20"/><rect class="m-card" x="70" y="22" width="5" height="26"/><path class="m-tool" d="M66,18 L80,18 L80,52 L66,52 Z" opacity=".8"/>'),
         T('טבעת עצירה', 'Retaining ring'), T('נכנסת לחריץ בציר או בקדח ועוצרת תזוזה צירית.', 'Snaps into a groove on a shaft or bore and stops axial movement.')),
        (mini(110, 70, '<circle class="m-work" cx="55" cy="38" r="26"/><rect class="m-tool" x="47" y="6" width="16" height="16"/><rect class="m-hole" x="47" y="12" width="16" height="10"/>'),
         T('מפתח וחריץ', 'Key and keyway'), T('המפתח יושב חציו בציר וחציו ברכזת ומעביר מומנט.', 'The key sits half in the shaft and half in the hub and carries torque.')),
        (mini(110, 70, '<circle class="m-work" cx="55" cy="35" r="28"/><circle class="m-card" cx="55" cy="35" r="18"/>' + ''.join('<rect class="m-tool" x="52" y="5" width="6" height="12" transform="rotate(%d 55 35)"/>' % ang for ang in range(0, 360, 30))),
         T('חיבור שיניים', 'Spline'), T('הרבה שיניים במקום מפתח אחד: יותר מומנט, וגם הזזה צירית אפשרית.', 'Many teeth instead of one key: more torque, and axial sliding is possible.')),
    ]
    return grid(items)


def inserts_rivet():
    # helical insert section, key-locking insert, blind rivet in three steps
    hel = '<rect class="m-work" x="5" y="5" width="30" height="70"/><rect class="m-work" x="75" y="5" width="30" height="70"/>' + \
          ''.join('<path class="m-tool" d="M35,%d l8,4 l-8,4z M75,%d l-8,4 l8,4z"/>' % (y, y) for y in range(8, 70, 8)) + \
          '<rect class="m-hole" x="43" y="5" width="24" height="70"/>'
    key = '<rect class="m-work" x="5" y="5" width="30" height="70"/><rect class="m-work" x="75" y="5" width="30" height="70"/><rect class="m-tool" x="35" y="5" width="40" height="66"/>' + \
          '<rect class="m-hole" x="45" y="5" width="20" height="66"/><rect class="m-card" x="37" y="5" width="5" height="22"/><rect class="m-card" x="68" y="5" width="5" height="22"/>'
    def riv(step):
        o = '<rect class="m-work" x="5" y="30" width="100" height="10"/><rect class="m-work" x="5" y="42" width="100" height="10"/>'
        o += '<rect class="m-tool" x="47" y="22" width="16" height="%d"/>' % (40 if step < 2 else 38)
        o += '<rect class="m-tool" x="40" y="18" width="30" height="6" rx="2"/>'
        if step == 0:
            o += '<rect class="m-card" x="53" y="4" width="4" height="60"/><circle class="m-card" cx="55" cy="64" r="4"/>'
        elif step == 1:
            o += '<path class="m-tool" d="M45,52 Q40,62 55,64 Q70,62 65,52 Z"/><rect class="m-card" x="53" y="0" width="4" height="58"/>'
        else:
            o += '<path class="m-tool" d="M45,52 Q40,62 55,64 Q70,62 65,52 Z"/><rect class="m-card" x="53" y="50" width="4" height="8"/>'
        return o
    items = [
        (mini(110, 80, hel), T('קשיח סליל', 'Helical insert'), T('סליל מתיל משושי שנכנס להברגה מורחבת. מחזק הברגה בחומר רך או מתקן הברגה פגועה.', 'A diamond-wire coil in an oversized thread. Strengthens threads in soft metal or repairs a damaged one.')),
        (mini(110, 80, key), T('קשיח מוצק עם מפתחות נעילה', 'Key-locking solid insert'), T('תותב עבה עם הברגה חיצונית ופנימית. מפתחות ננעצים בחומר ומונעים סיבוב.', 'A thick bushing threaded inside and out; keys driven into the base metal stop it turning.')),
        (mini(110, 70, riv(0)), T('ניט עיוור: 1. הכנסה', 'Blind rivet: 1. Insert'), T('הניט נכנס לחור מצד אחד בלבד.', 'The rivet goes into the hole from one side only.')),
        (mini(110, 70, riv(1)), T('2. משיכת המסמר', '2. Pull the mandrel'), T('ראש המסמר מנפח את קצה הניט מאחור.', 'The mandrel head swells the far end of the rivet.')),
        (mini(110, 70, riv(2)), T('3. המסמר נשבר', '3. Mandrel breaks'), T('בכוח קבוע המסמר נשבר, והחיבור סגור.', 'At a set force the mandrel snaps and the joint is closed.')),
    ]
    return grid(items)


def joint_diagram():
    W, H = 440, 280
    x0, y0 = 50, 240           # origin
    # bolt line: from (x0,y0) up to preload point; clamped parts line: down from preload point
    xp, yp = 230, 110          # preload point (bolt extension, Fi)
    xc = 410                   # clamped parts fully unloaded at this deflection
    o = [svg_open(W, H, 'jd', T('דיאגרמת חיבור מוברג', 'Bolted joint diagram'))]
    o.append('<line class="dg-ln" x1="%d" y1="%d" x2="%d" y2="%d"/><line class="dg-ln" x1="%d" y1="%d" x2="%d" y2="20"/>' % (x0, y0, 430, y0, x0, y0, x0))
    o.append('<polyline class="jd-bolt" points="%d,%d %d,%d"/>' % (x0, y0, xp + 60, yp - 60 * (y0 - yp) / (xp - x0)))
    o.append('<polyline class="jd-part" points="%d,%d %d,%d"/>' % (xp - 30, yp - 30 * (y0 - yp) / (xc - xp), xc, y0))
    # external load Fa: bolt gains dFb, parts lose rest
    d = 40
    kb = (y0 - yp) / (xp - x0); kc = (y0 - yp) / (xc - xp)
    yb = yp - kb * d; yc = yp + kc * d
    o.append('<line class="dg-dash" x1="%d" y1="%s" x2="%d" y2="%s"/>' % (xp + d, f(yb), xp + d, f(yc)))
    o.append('<line class="dg-dash" x1="%d" y1="%d" x2="%d" y2="%d"/>' % (x0, yp, xp, yp))
    o.append('<circle class="jd-pt" cx="%d" cy="%d" r="4"/>' % (xp, yp))
    o.append(text(x0 - 6, yp + 4, 'Fi', 'dg-name', 'end'))
    o.append('<line class="m-dim" x1="%d" y1="%s" x2="%d" y2="%s"/>' % (xp + d + 10, f(yb), xp + d + 10, f(yc)))
    o.append(text(xp + d + 16, (yb + yc) / 2 + 4, 'Fa', 'dg-name'))
    o.append(text(xp + d - 6, yb - 6, 'ΔFb', 'dg-lab', 'end'))
    o.append(text(120, 160, T('בורג (נמתח)', 'bolt (stretches)'), 'dg-lab'))
    o.append(text(330, 160, T('חלקים מהודקים (נלחצים)', 'clamped parts (compress)'), 'dg-lab', 'middle'))
    o.append(text(240, 266, T('התארכות הבורג / התקצרות החלקים', 'bolt extension / part compression'), 'dg-ax', 'middle'))
    o.append(text(x0 - 8, 30, T('כוח', 'force'), 'dg-ax', 'end'))
    o.append('</svg>')
    return ''.join(o)


def fasteners_tab():
    h = ['<div id="fst-figs" class="fst-sec"><div class="dg-col">']
    h.append(card(T('ראשי ברגים', 'Screw heads'), heads() + p('השרטוטים מראים צורה ולא קנה מידה.', 'The drawings show shape, not scale.')))
    h.append(card(T('אומים ודסקיות', 'Nuts and washers'), nuts_washers()))
    h.append(card(T('פינים, טבעות ומפתחות', 'Pins, rings and keys'), pins_keys()))
    h.append(card(T('קשיחים וניט עיוור', 'Inserts and blind rivets'), inserts_rivet()))
    h.append(card(T('דיאגרמת חיבור מוברג', 'Bolted joint diagram'), joint_diagram() +
        p('ההידוק מותח את הבורג ולוחץ את החלקים באותו כוח, ⁦Fi⁩. כשעומס חיצוני ⁦Fa⁩ מנסה להפריד ביניהם, הבורג מקבל רק חלק קטן ממנו (⁦ΔFb⁩), והחלקים מאבדים את השאר מהלחץ שלהם. ככל שהחלקים קשיחים יותר מהבורג, הבורג מרגיש פחות מהעומס המשתנה ועמיד יותר בעייפות. אם ⁦Fa⁩ גדל עד שהלחץ בחלקים נעלם, החיבור נפתח.',
          'Tightening stretches the bolt and squeezes the parts with the same force, Fi. When an external load Fa tries to pull them apart, the bolt picks up only a small part of it (ΔFb) and the parts lose the rest of their squeeze. The stiffer the parts are compared with the bolt, the less of a varying load the bolt feels and the longer it lasts in fatigue. If Fa grows until the parts carry no squeeze, the joint opens.') +
        src('בחיבור מתוכנן היטב רוב העומס החיצוני עובר דרך החלקים ולא דרך הבורג, לפי ' + a('https://en.wikipedia.org/wiki/Bolted_joint', 'ויקיפדיה, ⁦Bolted joint⁩') + '. השרטוט סכמטי, בלי ערכים.',
            'in a well designed joint most of the external load passes through the parts rather than the bolt, per ' + a('https://en.wikipedia.org/wiki/Bolted_joint', 'Wikipedia, Bolted joint') + '. The drawing is schematic, with no values.')))
    sizes = [('6', '1'), ('8', '1.25'), ('10', '1.5'), ('12', '1.75'), ('16', '2'), ('20', '2.5'), ('24', '3')]
    opt = ''.join('<option value="%s|%s"%s>M%s×%s</option>' % (d, pp, ' selected' if d == '10' else '', d, pp) for d, pp in sizes)
    h.append('<div class="machine-card" data-fig="bolt-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: כוח הידוק ומומנט הידוק', 'Worked example: preload and tightening torque') + '</div>' +
             p('בוחרים בורג, דרגת חוזק, מצב סיכה וסוג חיבור, ומקבלים שטח מאמץ, עומס הוכחה, כוח הידוק מומלץ ומומנט משוער.', 'Pick a bolt, a property class, the lubrication and the joint type to get the stress area, proof load, recommended preload and an estimated torque.') +
             '<div class="ex-in"><label>' + T('בורג (הברגה גסה)', 'Bolt (coarse thread)') + '<select data-ex="size">' + opt + '</select></label>' +
             '<label>' + T('דרגת חוזק', 'Property class') + '<select data-ex="cls"><option value="8.8" selected>8.8</option><option value="10.9">10.9</option><option value="12.9">12.9</option></select></label>' +
             '<label>' + T('מקדם מומנט ⁦K⁩', 'Torque coefficient K') + '<select data-ex="k"><option value="0.20" selected>' + T('יבש ⁦0.20⁩', 'dry 0.20') + '</option><option value="0.15">' + T('משומן ⁦0.15⁩', 'lubricated 0.15') + '</option></select></label>' +
             '<label>' + T('סוג חיבור', 'Joint type') + '<select data-ex="use"><option value="0.75" selected>' + T('פתיח (⁦75%⁩ מעומס ההוכחה)', 'reusable (75% of proof load)') + '</option><option value="0.9">' + T('קבוע (⁦90%⁩)', 'permanent (90%)') + '</option></select></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('שטח המאמץ ⁦As = 0.7854·(d − 0.9382·P)²⁩ לפי ' + a('https://help.solidworks.com/2013/English/SOLIDWORKS/Cworks/r_Tensile_Stress_Area_Bolt.htm', 'SOLIDWORKS, ⁦Tensile stress area⁩') + '; מאמץ עומס ההוכחה ⁦Sp⁩ (⁦8.8⁩: ⁦580⁩ עד ⁦M16⁩ ו-⁦600⁩ מעליו, ⁦10.9⁩: ⁦830⁩, ⁦12.9⁩: ⁦970 MPa⁩) לפי ⁦ISO 898-1⁩ (' + a('https://media.bossard.com/-/media/bossard-group/website/documents/technical-resources/en/f-004-en.pdf', 'טבלת ⁦Bossard⁩') + '); כוח הידוק ⁦0.75⁩ או ⁦0.9⁩ מעומס ההוכחה לפי ' + a('https://online.flippingbook.com/view/954046886/175', 'Machinery\'s Handbook') + '; ⁦T = K·d·F⁩ עם ⁦K = 0.20⁩ יבש ו-⁦0.15⁩ משומן לפי ' + a('https://crafter.fastenal.com/static-assets/pdfs/Torque-Tension_Chart_for_B7.pdf', 'טבלת ⁦Fastenal⁩') + '. מומנט מאותו ⁦K⁩ נותן כוח הידוק בפיזור גדול; לחיבור קריטי משתמשים בנתוני היצרן.',
                 'stress area As = 0.7854·(d − 0.9382·P)² per ' + a('https://help.solidworks.com/2013/English/SOLIDWORKS/Cworks/r_Tensile_Stress_Area_Bolt.htm', 'SOLIDWORKS, Tensile stress area') + '; proof stress Sp (8.8: 580 up to M16 and 600 above, 10.9: 830, 12.9: 970 MPa) per ISO 898-1 (' + a('https://media.bossard.com/-/media/bossard-group/website/documents/technical-resources/en/f-004-en.pdf', 'Bossard table') + '); preload 0.75 or 0.9 of the proof load per ' + a('https://online.flippingbook.com/view/954046886/175', 'Machinery\'s Handbook') + '; T = K·d·F with K = 0.20 dry and 0.15 lubricated per ' + a('https://crafter.fastenal.com/static-assets/pdfs/Torque-Tension_Chart_for_B7.pdf', 'Fastenal chart') + '. Torque with a set K gives a widely scattered preload; for a critical joint use the manufacturer\'s data.') + '</div>')
    if getattr(B, 'FST_EXTRA', None):  # batch 8 appends its fastener and assembly cards here
        h.append(B.FST_EXTRA())
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ GD&T
def rule1_fig():
    o = [svg_open(440, 200, 'r1', T('כלל 1: צורה מושלמת במצב חומר מרבי', 'Rule 1: perfect form at MMC'))]
    def pin(x, bend, lab, sub):
        o.append('<rect class="gd-env" x="%d" y="40" width="70" height="110"/>' % x)
        if bend == 0:
            o.append('<rect class="m-tool" x="%d" y="40" width="70" height="110"/>' % x)
        else:
            o.append('<path class="m-tool" d="M%d,40 Q%d,95 %d,150 L%d,150 Q%d,95 %d,40 Z"/>' % (x + 2, x + 2 + 2 * bend, x + 2, x + 60, x + 60 + 2 * bend, x + 60))
        o.append(text(x + 35, 172, lab, 'dg-lab', 'middle'))
        o.append(text(x + 35, 188, sub, 'dg-ax', 'middle'))
    pin(40, 0, T('בקוטר ⁦20.1⁩ (מרבי)', 'at ⌀20.1 (MMC)'), T('חייב להיות ישר לגמרי', 'must be perfectly straight'))
    pin(185, 4, T('בקוטר ⁦19.9⁩ (מזערי)', 'at ⌀19.9 (LMC)'), T('מותר לו להתעקם עד ⁦0.2⁩', 'may bow up to 0.2'))
    o.append('<line class="dg-dash" x1="330" y1="40" x2="400" y2="40"/><rect class="gd-env" x="330" y="60" width="16" height="16"/>')
    o.append(text(352, 73, T('מעטפת ⁦⌀20.1⁩', 'envelope ⌀20.1'), 'dg-lab'))
    o.append(text(220, 22, T('פין ⁦⌀20 ±0.1⁩, ללא סבולת צורה בשרטוט', 'pin ⌀20 ±0.1, no form tolerance on the drawing'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def vc_fig():
    o = [svg_open(440, 230, 'vc', T('מצב וירטואלי של חור ומד פונקציונלי', 'Hole virtual condition and functional gauge'))]
    cx, cy = 130, 112                    # schematic, enlarged: hole r46, VC pin r38, zone r8
    o.append('<rect class="m-work" x="20" y="10" width="220" height="210" rx="6"/>')
    o.append('<circle class="m-hole2" cx="%d" cy="%d" r="46"/>' % (cx + 4, cy - 3))
    o.append('<circle class="gd-zone" cx="%d" cy="%d" r="8"/>' % (cx, cy))
    o.append('<circle class="gd-vc" cx="%d" cy="%d" r="38"/>' % (cx, cy))
    o.append('<line class="dg-dash" x1="%d" y1="20" x2="%d" y2="210"/><line class="dg-dash" x1="30" y1="%d" x2="230" y2="%d"/>' % (cx, cx, cy, cy))
    o.append(text(cx, 200, T('המיקום האמיתי (מוגדל, לא בקנה מידה)', 'true position (enlarged, not to scale)'), 'dg-ax', 'middle'))
    lx = 260
    o.append('<circle class="m-hole2" cx="%d" cy="40" r="8"/>' % (lx + 8)); o.append(text(lx + 24, 44, T('החור בפועל', 'actual hole'), 'dg-lab'))
    o.append('<circle class="gd-zone" cx="%d" cy="74" r="8"/>' % (lx + 8)); o.append(text(lx + 24, 78, T('אזור הסבולת למרכז', 'zone for the centre'), 'dg-lab'))
    o.append('<circle class="gd-vc" cx="%d" cy="108" r="8"/>' % (lx + 8)); o.append(text(lx + 24, 112, T('מצב וירטואלי = פין המד', 'virtual condition = gauge pin'), 'dg-lab'))
    o.append(text(lx, 150, T('חור ⁦⌀10 +0.2/0⁩', 'hole ⌀10 +0.2/0'), 'dg-lab'))
    o.append(text(lx, 170, T('מיקום ⁦⌀0.2 Ⓜ⁩', 'position ⌀0.2 Ⓜ'), 'dg-lab'))
    o.append(text(lx, 190, T('⁦VC = 10.0 − 0.2 = ⌀9.8⁩', 'VC = 10.0 − 0.2 = ⌀9.8'), 'dg-name'))
    o.append('</svg>')
    return ''.join(o)


def projected_fig():
    o = [svg_open(440, 220, 'pz', T('אזור סבולת מוקרן', 'Projected tolerance zone'))]
    o.append('<rect class="m-work" x="20" y="130" width="400" height="80"/>')
    o.append('<rect class="m-work" x="20" y="60" width="400" height="60" opacity=".55"/>')
    o.append('<rect class="m-hole" x="190" y="130" width="40" height="70"/>' + ''.join('<line class="m-feedmark" x1="190" y1="%d" x2="230" y2="%d"/>' % (y, y + 4) for y in range(134, 196, 7)))
    o.append('<g transform="rotate(4 210 200)"><rect class="m-tool" x="197" y="40" width="26" height="160"/><rect class="m-tool" x="180" y="30" width="60" height="14" rx="2"/></g>')
    o.append('<rect class="gd-pz" x="200" y="60" width="20" height="70"/>')
    o.append('<line class="m-dim" x1="250" y1="60" x2="250" y2="130"/>')
    o.append(text(258, 100, T('גובה החלק המתחבר', 'mating part height'), 'dg-lab'))
    o.append(text(30, 52, T('החלק המתחבר', 'mating part'), 'dg-ax'))
    o.append(text(30, 150, T('חלק עם חור מוברג', 'part with tapped hole'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def datum_targets():
    def tgt(kind):
        o = '<rect class="m-work" x="8" y="40" width="94" height="22"/>'
        if kind == 'pt':
            o += '<path class="gd-x" d="M51,46 l8,8 M59,46 l-8,8"/>'
        elif kind == 'ln':
            o += '<line class="gd-x" x1="20" y1="51" x2="90" y2="51"/><path class="gd-x" d="M16,47 l8,8 M24,47 l-8,8 M86,47 l8,8 M94,47 l-8,8"/>'
        else:
            o += '<rect class="gd-pz" x="38" y="42" width="34" height="18"/>'
        o += '<circle class="gd-tg" cx="55" cy="18" r="14"/><line class="dg-ln" x1="41" y1="18" x2="69" y2="18"/><line class="dg-ln" x1="55" y1="32" x2="55" y2="44"/>'
        o += '<text x="55" y="29.5" text-anchor="middle" style="font-size:9px;font-weight:700;fill:var(--text)">A1</text>'
        return mini(110, 70, o)
    return grid([(tgt('pt'), T('נקודת מטרה', 'Target point'), T('החלק נשען על פין מדידה בנקודה אחת.', 'The part rests on a gauge pin at one point.')),
                 (tgt('ln'), T('קו מטרה', 'Target line'), T('מגע לאורך קו, למשל על פין שוכב.', 'Contact along a line, for example on a pin lying flat.')),
                 (tgt('ar'), T('שטח מטרה', 'Target area'), T('מגע על שטח מוגדר בלבד, לא על כל המשטח.', 'Contact only on a defined patch, not the whole face.'))])


def gdt_tab():
    h = ['<div id="gd-figs" class="gd-sec"><div class="dg-col">']
    h.append(card(T('כלל 1: עקרון המעטפת', 'Rule 1: the envelope principle'), rule1_fig() +
        p('כשבשרטוט יש רק סבולת גודל, היא קובעת גם את הצורה: במצב חומר מרבי המאפיין חייב להיות מושלם, וככל שהוא מתרחק ממנו מותרת סטיית צורה באותו שיעור. מד עובר בקוטר המעטפת בודק את זה במכה אחת.',
          'When the drawing gives only a size tolerance, it also limits form: at maximum material the feature must be perfect, and as it departs from it, form error is allowed by the same amount. A go gauge at the envelope size checks this in one pass.') +
        src('כלל 1 ועקרון המעטפת לפי ⁦ASME Y14.5⁩, כמוסבר ב-' + a('https://www.qualitymag.com/articles/96941-geometric-dimensioning-and-tolerancing', 'Quality Magazine') + ' וב-' + a('https://qualityforum.zeiss.com/migration/images/185_0a70bfe95187006e8c677f2cf49b3df2.pdf', 'מסמך ⁦ZEISS⁩') + '.',
            'Rule 1 and the envelope principle per ASME Y14.5, as explained by ' + a('https://www.qualitymag.com/articles/96941-geometric-dimensioning-and-tolerancing', 'Quality Magazine') + ' and a ' + a('https://qualityforum.zeiss.com/migration/images/185_0a70bfe95187006e8c677f2cf49b3df2.pdf', 'ZEISS paper') + '.')))
    h.append(card(T('מצב וירטואלי ומד פונקציונלי', 'Virtual condition and functional gauge'), vc_fig() +
        p('המצב הווירטואלי הוא הגבול הגרוע ביותר שהחלק המתחבר "רואה". לחור: מצב חומר מרבי פחות סבולת המיקום. מד פונקציונלי הוא פין בקוטר הזה במיקום האמיתי: אם החור עובר עליו, החלק יתחבר.',
          'Virtual condition is the worst-case boundary the mating part "sees". For a hole: maximum material size minus the position tolerance. A functional gauge is a pin of that diameter at true position: if the hole goes over it, the part will assemble.') +
        src('⁦VC⁩ של חור = מצב חומר מרבי פחות קוטר אזור המיקום, ושל ציר = מצב חומר מרבי ועוד, לפי ' + a('https://www.efunda.com/designstandards/gdt/2D_virtual_condition.cfm', 'eFunda, ⁦Virtual condition⁩') + '.',
            'hole VC = MMC minus the position zone diameter, shaft VC = MMC plus it, per ' + a('https://www.efunda.com/designstandards/gdt/2D_virtual_condition.cfm', 'eFunda, Virtual condition') + '.')))
    h.append(card(T('אזור סבולת מוקרן', 'Projected tolerance zone'), projected_fig() +
        p('בחור מוברג הבורג ממשיך את כיוון ההברגה אל תוך החלק המתחבר. הטיה קטנה בחור מתגדלת בגובה, ולכן את אזור הסבולת מקרינים מעל פני החלק לגובה החלק המתחבר, ומסמנים ⁦Ⓟ⁩ במסגרת.',
          'In a tapped hole the bolt follows the thread direction into the mating part. A small tilt in the hole grows with height, so the tolerance zone is projected above the surface by the mating part\'s height and marked Ⓟ in the frame.')))
    h.append(card(T('יעדי ייחוס', 'Datum targets'), datum_targets() +
        p('כשהמשטח לא מספיק טוב כדי לשמש ייחוס כולו, למשל ביציקה או בחישול, מגדירים נקודות, קווים או שטחים קטנים שעליהם החלק נשען במדידה ובעיבוד.',
          'When a whole surface is not good enough to be a datum, as on a casting or forging, small points, lines or patches are defined for the part to rest on in inspection and machining.')))
    if getattr(B, 'GD_EXTRA_FIGS', None):  # batch 15 adds its GD&T drawings here
        h.append(B.GD_EXTRA_FIGS())
    if getattr(B, 'GD_EXTRA_FIGS2', None):  # batch 29 adds RFS and unilateral/bilateral tolerances here
        h.append(B.GD_EXTRA_FIGS2())
    h.append('<div class="machine-card" data-fig="gdpos-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: מיקום חור עם מצב חומר מרבי', 'Worked example: hole position at MMC') + '</div>' +
             p('חור ⁦⌀10 +0.2/0⁩, מיקום ⁦⌀0.2 Ⓜ⁩. מכניסים את קוטר החור שנמדד ואת הסטייה שלו מהמיקום האמיתי, ומקבלים את הבונוס, את הסבולת המותרת ואת התוצאה.', 'Hole ⌀10 +0.2/0, position ⌀0.2 Ⓜ. Enter the measured hole size and its offset from true position to get the bonus, the allowed tolerance and the verdict.') +
             '<div class="ex-in"><label>' + T('קוטר החור שנמדד (מ"מ)', 'Measured hole size (mm)') + '<input data-ex="size" type="number" value="10.12" step="0.01" inputmode="decimal"></label>' +
             '<label>' + T('סטייה ב-⁦X⁩ (מ"מ)', 'Offset in X (mm)') + '<input data-ex="dx" type="number" value="0.08" step="0.01" inputmode="decimal"></label>' +
             '<label>' + T('סטייה ב-⁦Y⁩ (מ"מ)', 'Offset in Y (mm)') + '<input data-ex="dy" type="number" value="0.10" step="0.01" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('הבונוס שווה להתרחקות החור ממצב החומר המרבי, לפי ' + a('https://www.efunda.com/designstandards/gdt/2D_bonus_tol.cfm', 'eFunda, ⁦Bonus tolerance⁩') + '; קוטר אזור המיקום שנוצל = פעמיים המרחק של מרכז החור מהמיקום האמיתי.',
                 'bonus equals the hole\'s departure from MMC, per ' + a('https://www.efunda.com/designstandards/gdt/2D_bonus_tol.cfm', 'eFunda, Bonus tolerance') + '; the position zone used = twice the distance of the hole centre from true position.') + '</div>')
    if getattr(B, 'GD_EXTRA_EX', None):  # batch 15 worked example after the hole position example
        h.append(B.GD_EXTRA_EX())
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


# ================================================================ INSPECTION
def vernier_fig():
    W, H = 440, 170
    s = 7.6            # px per mm
    m0 = 22            # first mm shown
    X = lambda mm: 12 + (mm - m0) * s
    read = 25.38
    o = [svg_open(W, H, 'vn', T('קריאת קליבר בנוניוס ⁦0.02⁩', 'Reading a 0.02 vernier caliper'))]
    o.append('<rect class="m-work" x="8" y="30" width="424" height="44"/>')
    for mm in range(m0, m0 + 56):
        x = X(mm)
        if x > 430: break
        ln = 18 if mm % 10 == 0 else (13 if mm % 5 == 0 else 9)
        o.append('<line class="vn-t" x1="%s" y1="74" x2="%s" y2="%d"/>' % (f(x), f(x), 74 - ln))
        if mm % 10 == 0: o.append(text(x, 50, str(mm), 'dg-ax', 'middle'))
    o.append('<rect class="m-tool" x="%s" y="76" width="%s" height="40" opacity=".9"/>' % (f(X(read) - 6), f(49 * s + 12)))
    for k in range(51):
        x = X(read + 0.98 * k)
        ln = 14 if k % 5 == 0 else 9
        cls = 'vn-hit' if k == 19 else 'vn-t'
        o.append('<line class="%s" x1="%s" y1="76" x2="%s" y2="%d"/>' % (cls, f(x), f(x), 76 + ln))
        if k % 10 == 0: o.append(text(x, 104, str(k // 10 * 2) if k else '0', 'dg-lab dark', 'middle'))
    o.append('<line class="vn-hit" x1="%s" y1="60" x2="%s" y2="76"/>' % (f(X(44)), f(X(44))))
    o.append(text(X(read) - 4, 134, T('אפס הנוניוס אחרי ⁦25⁩', 'vernier zero past 25'), 'dg-lab'))
    o.append(text(X(44), 150, T('הקו ה-⁦19⁩ מתלכד', 'line 19 lines up'), 'dg-lab', 'middle'))
    o.append(text(W / 2, 166, T('⁦25 + 19 × 0.02 = 25.38⁩ מ"מ', '25 + 19 × 0.02 = 25.38 mm'), 'dg-name', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def micrometer_fig():
    W, H = 440, 170
    s = 30            # px per mm on the sleeve
    x0 = 40
    reading_mm = 7.5
    o = [svg_open(W, H, 'mc', T('קריאת מיקרומטר ⁦0.01⁩', 'Reading a 0.01 micrometer'))]
    o.append('<rect class="m-work" x="20" y="50" width="%d" height="60"/>' % (x0 + int(reading_mm * s) - 10))
    o.append('<line class="vn-t" x1="20" y1="80" x2="%d" y2="80"/>' % (x0 + int(reading_mm * s)))
    for mm in range(0, 8):
        x = x0 + mm * s
        o.append('<line class="vn-t" x1="%d" y1="80" x2="%d" y2="66"/>' % (x, x))
        if mm % 5 == 0: o.append(text(x, 62, str(mm), 'dg-ax', 'middle'))
        xh = x + s / 2
        if mm + 0.5 <= reading_mm: o.append('<line class="vn-t" x1="%s" y1="80" x2="%s" y2="92"/>' % (f(xh), f(xh)))
    xt = x0 + reading_mm * s
    o.append('<path class="m-tool" d="M%s,30 L%s,30 L%s,130 L%s,130 Z"/>' % (f(xt), f(xt + 120), f(xt + 120), f(xt)))
    # thimble graduations: 23 at the datum line (y=80); 1 division = 4.4 px
    for v in range(14, 33):
        y = 80 - (v - 23) * 5
        if 34 < y < 126:
            ln = 16 if v % 5 == 0 else 9
            o.append('<line class="%s" x1="%s" y1="%d" x2="%s" y2="%d"/>' % ('vn-hit' if v == 23 else 'vn-t', f(xt), y, f(xt + ln), y))
            if v % 5 == 0: o.append(text(xt + 22, y + 4, str(v), 'dg-lab dark'))
    o.append(text(xt + 44, 84, '← 23', 'dg-lab dark'))
    o.append(text(W / 2, 154, T('שרוול ⁦7.5⁩ + תוף ⁦23 × 0.01⁩ = ⁦7.73⁩ מ"מ', 'sleeve 7.5 + thimble 23 × 0.01 = 7.73 mm'), 'dg-name', 'middle'))
    o.append(text(30, 24, T('שרוול: מ"מ מעל הקו, חצאי מ"מ מתחתיו', 'sleeve: mm above the line, half mm below'), 'dg-ax'))
    o.append('</svg>')
    return ''.join(o)


def abbe_fig():
    o = [svg_open(440, 190, 'ab', T('עקרון אבה: קליבר מול מיקרומטר', 'Abbe principle: caliper vs micrometer'))]
    # caliper: scale on the beam (top), measurement down at the jaws
    o.append('<rect class="m-tool" x="20" y="30" width="190" height="16"/>')
    o.append('<rect class="m-tool" x="30" y="46" width="14" height="80"/><g transform="rotate(3 130 46)"><rect class="m-tool" x="120" y="46" width="14" height="80"/></g>')
    o.append('<rect class="m-work" x="44" y="96" width="78" height="24"/>')
    o.append('<line class="m-dim" x1="200" y1="38" x2="200" y2="108"/>')
    o.append(text(196, 76, 'h', 'dg-name', 'end'))
    o.append(text(115, 150, T('הסקאלה רחוקה מקו המדידה:', 'scale is offset from the measurement line:'), 'dg-lab', 'middle'))
    o.append(text(115, 168, T('הטיה קטנה של הלסת = שגיאה', 'a small jaw tilt = error'), 'dg-lab', 'middle'))
    # micrometer: everything on one line
    o.append('<path class="m-tool" d="M250,40 L250,120 Q250,140 270,140 L380,140 Q400,140 400,120 L400,104 L388,104 L388,120 Q388,128 380,128 L270,128 Q262,128 262,120 L262,40 Z"/>')
    o.append('<rect class="m-work" x="262" y="80" width="70" height="24"/><rect class="m-tool" x="332" y="84" width="60" height="16"/>')
    o.append('<line class="dg-dash" x1="240" y1="92" x2="420" y2="92"/>')
    o.append(text(330, 168, T('הסקאלה על קו המדידה', 'scale on the measurement line'), 'dg-lab', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def gonogo_fig():
    o = [svg_open(440, 170, 'gng', T('מד עובר-לא עובר לחור', 'Go/no-go plug gauge for a hole'))]
    o.append('<rect class="m-tool" x="40" y="62" width="120" height="46" rx="3"/>')
    o.append('<rect class="m-work" x="160" y="74" width="120" height="22" rx="4"/>')
    o.append('<rect class="m-tool" x="280" y="66" width="44" height="38" rx="3"/>')
    o.append(text(100, 50, T('עובר: ⁦20.000⁩, ארוך', 'GO: 20.000, long'), 'dg-lab', 'middle'))
    o.append(text(302, 50, T('לא עובר: ⁦20.021⁩, קצר', 'NO GO: 20.021, short'), 'dg-lab', 'middle'))
    o.append(text(220, 140, T('חור ⁦⌀20H7⁩ = ⁦20.000…20.021⁩', 'hole ⌀20H7 = 20.000…20.021'), 'dg-name', 'middle'))
    o.append(text(220, 160, T('הצד העובר בודק מצב חומר מרבי, הלא עובר בודק מצב חומר מזערי', 'GO checks maximum material, NO GO checks least material'), 'dg-ax', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def inspection_tab():
    h = ['<div id="insp-figs" class="insp-sec"><div class="dg-col">']
    h.append(card(T('קריאת קליבר בנוניוס', 'Reading a vernier caliper'), vernier_fig() +
        p('הסקאלה הראשית מחולקת למילימטרים. בנוניוס ⁦50⁩ שנתות על אורך ⁦49⁩ מ"מ, כך שכל שנתה קצרה ב-⁦0.02⁩ מ"מ ממילימטר. קוראים את המילימטרים השלמים לפני אפס הנוניוס, ומוסיפים את מספר השנתה שמתלכדת עם קו בסקאלה הראשית כפול ⁦0.02⁩.',
          'The main scale is in millimetres. The vernier has 50 divisions over 49 mm, so each is 0.02 mm shorter than a millimetre. Read the whole millimetres before the vernier zero, then add the number of the vernier line that lines up with a main-scale line times 0.02.') +
        src('⁦50⁩ שנתות על ⁦49⁩ מ"מ, הפרדה ⁦0.02⁩ ודוגמת ⁦25.38⁩ לפי ' + a('https://www.firgelliauto.com/blogs/mechanisms/vernier-caliper', 'Firgelli, ⁦Vernier caliper⁩') + '.',
            '50 divisions over 49 mm, 0.02 resolution and the 25.38 example per ' + a('https://www.firgelliauto.com/blogs/mechanisms/vernier-caliper', 'Firgelli, Vernier caliper') + '.')))
    h.append(card(T('קריאת מיקרומטר', 'Reading a micrometer'), micrometer_fig() +
        p('צעד הבורג ⁦0.5⁩ מ"מ, כך שסיבוב מלא של התוף מקדם ⁦0.5⁩ מ"מ. התוף מחולק ל-⁦50⁩, וכל שנתה היא ⁦0.01⁩ מ"מ. קוראים את השרוול עד קצה התוף, כולל חצי מילימטר אם הוא גלוי, ומוסיפים את השנתה בתוף שעל קו הייחוס.',
          'The screw pitch is 0.5 mm, so one turn of the thimble moves 0.5 mm. The thimble has 50 divisions of 0.01 mm. Read the sleeve up to the thimble edge, including a visible half millimetre, then add the thimble line on the datum line.') +
        src('צעד ⁦0.5⁩ מ"מ ו-⁦50⁩ שנתות, הפרדה ⁦0.01⁩, לפי ' + a('https://prepp.in/question/how-many-divisions-are-graduated-on-the-thimble-of-66151ff16c11d964bb838bf3', 'prepp, ⁦Micrometer thimble⁩') + '. קריאת ⁦7.73⁩ היא דוגמה.',
            '0.5 mm pitch and 50 divisions, 0.01 resolution, per ' + a('https://prepp.in/question/how-many-divisions-are-graduated-on-the-thimble-of-66151ff16c11d964bb838bf3', 'prepp, Micrometer thimble') + '. The 7.73 reading is an example.')))
    h.append(card(T('עקרון אבה', 'Abbe principle'), abbe_fig() +
        p('כשקו הסקאלה לא נמצא על קו המדידה, כל הטיה של הלסת מתורגמת לשגיאה, וגדלה עם המרחק ביניהם. במיקרומטר הסקאלה על קו המדידה, ולכן הוא מדויק יותר מקליבר. בקליבר מודדים קרוב ככל האפשר לסרגל.',
          'When the scale is not on the measurement line, any jaw tilt becomes an error that grows with the offset. A micrometer has its scale on the measurement line and is more accurate than a caliper. With a caliper, measure as close to the beam as you can.') +
        src('מיקרומטר מקיים את עקרון אבה וקליבר לא, לפי ' + a('https://www.keyence.com/ss/products/measure-sys/measurement-selection/basic/abbe-principle.jsp', 'Keyence, ⁦Abbe\'s principle⁩') + '; מדידה קרוב לסרגל לפי ' + a('https://mmsonline.com/articles/understanding-errors-in-hand-held-measuring-instruments', 'MMS') + '.',
            'a micrometer follows the Abbe principle and a caliper does not, per ' + a('https://www.keyence.com/ss/products/measure-sys/measurement-selection/basic/abbe-principle.jsp', 'Keyence, Abbe\'s principle') + '; measuring close to the beam per ' + a('https://mmsonline.com/articles/understanding-errors-in-hand-held-measuring-instruments', 'MMS') + '.')))
    h.append(card(T('מד עובר-לא עובר ועקרון טיילור', 'Go/no-go gauge and Taylor\'s principle'), gonogo_fig() +
        p('הצד העובר בנוי לגבול החומר המרבי (החור הקטן ביותר) ובצורה מלאה, ולכן הוא ארוך ובודק גודל וצורה יחד. הצד הלא עובר בנוי לגבול החומר המזערי ובודק תכונה אחת, ולכן הוא קצר. חלק תקין: העובר נכנס והלא עובר לא.',
          'The GO end is made to the maximum material limit (the smallest hole) in full form, so it is long and checks size and form together. The NO GO end is made to the least material limit and checks one feature, so it is short. A good part: GO enters, NO GO does not.') +
        src('עקרון טיילור ותפקיד כל צד לפי ' + a('https://organametrisis.gr/en/pages/gauges', 'organametrisis, ⁦Gauges⁩') + '; ⁦H7⁩ בקוטר ⁦18–30⁩ = ⁦+21/0 µm⁩ לפי טבלת ⁦IT⁩ (' + a('https://en.wikipedia.org/wiki/IT_Grade', 'ויקיפדיה') + '). המד בשרטוט בלי סבולת ייצור ובלאי של המד עצמו.',
            'Taylor\'s principle and the role of each end per ' + a('https://organametrisis.gr/en/pages/gauges', 'organametrisis, Gauges') + '; H7 at 18–30 = +21/0 µm per the IT table (' + a('https://en.wikipedia.org/wiki/IT_Grade', 'Wikipedia') + '). The gauge is drawn without its own manufacturing and wear tolerances.')))
    h.append('<div class="machine-card" data-fig="sine-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: גובה בלוקים לסרגל סינוס', 'Worked example: gauge block height for a sine bar') + '</div>' +
             p('סרגל הסינוס הוא היתר במשולש ישר זווית, ובלוקי המדידה הם הניצב שמול הזווית.', 'The sine bar is the hypotenuse of a right triangle and the gauge block stack is the side opposite the angle.') +
             '<div class="ex-in"><label>' + T('אורך הסרגל בין מרכזי הגלילים (מ"מ)', 'Sine bar length, roll centres (mm)') + '<select data-ex="L"><option value="100" selected>100</option><option value="200">200</option></select></label>' +
             '<label>' + T('זווית (מעלות)', 'Angle (degrees)') + '<input data-ex="ang" type="number" value="10" step="0.5" min="0" max="60" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦H = L · sin θ⁩ ואורכי ⁦100⁩ ו-⁦200⁩ מ"מ לפי ' + a('https://open-exam-prep.com/study-guides/asq-cqi/ch2/shop-trig-sine-bars', 'מדריך ⁦ASQ CQI⁩') + '; לבדיקה: ⁦10°⁩ בסרגל ⁦100⁩ = ⁦17.365⁩ מ"מ לפי ' + a('https://www.hoffmann-group.com/BG/en/Metrology/Gauges/Sine-bar-100-mm-HOLEX/p/483000', 'Hoffmann') + '.',
                 'H = L · sin θ and the 100 and 200 mm lengths per an ' + a('https://open-exam-prep.com/study-guides/asq-cqi/ch2/shop-trig-sine-bars', 'ASQ CQI guide') + '; check: 10° on a 100 bar = 17.365 mm per ' + a('https://www.hoffmann-group.com/BG/en/Metrology/Gauges/Sine-bar-100-mm-HOLEX/p/483000', 'Hoffmann') + '.') + '</div>')
    h.append('<div class="machine-card" data-fig="wire-ex"><div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: שיטת שלושת החוטים', 'Worked example: three-wire method') + '</div>' +
             p('שלושה חוטים זהים בתוך ההברגה, ומיקרומטר מודד מעליהם. מהמדידה מחשבים את קוטר הפסיעה.', 'Three equal wires sit in the thread and a micrometer measures over them. The pitch diameter is worked out from the reading.') +
             '<div class="ex-in"><label>' + T('קוטר נומינלי (מ"מ)', 'Nominal diameter (mm)') + '<input data-ex="d" type="number" value="10" step="1" min="2" inputmode="decimal"></label>' +
             '<label>' + T('צעד (מ"מ)', 'Pitch (mm)') + '<input data-ex="p" type="number" value="1.5" step="0.05" min="0.25" inputmode="decimal"></label>' +
             '<label>' + T('קוטר החוט (מ"מ, ריק = מיטבי)', 'Wire diameter (mm, empty = best)') + '<input data-ex="w" type="number" value="" step="0.001" placeholder="—" inputmode="decimal"></label></div>' +
             '<div data-ex="out" aria-live="polite"></div>' +
             src('⁦E = M + 0.866025·P − 3·W⁩ והחוט המיטבי ⁦W = 0.57735·P⁩ להברגות ⁦60°⁩ לפי ' + a('https://engineersedge.com/mechanical,045tolerances/measuring_pitch_diameters_14259.htm', 'Engineers Edge') + '; קוטר הפסיעה הבסיסי ⁦d − 0.649519·P⁩ לפי ' + a('https://en.wikipedia.org/wiki/ISO_metric_screw_thread', 'ויקיפדיה') + '. הנוסחה לא מתקנת את זווית הסליל.',
                 'E = M + 0.866025·P − 3·W and the best wire W = 0.57735·P for 60° threads per ' + a('https://engineersedge.com/mechanical,045tolerances/measuring_pitch_diameters_14259.htm', 'Engineers Edge') + '; basic pitch diameter d − 0.649519·P per ' + a('https://en.wikipedia.org/wiki/ISO_metric_screw_thread', 'Wikipedia') + '. The formula does not correct for the lead angle.') + '</div>')
    h.append('</div></div>')
    return B.svg_text_fix(''.join(h))


CSS3 = '''<style>
.m-hole{fill:var(--bg)}.m-hole2{fill:var(--bg);stroke:var(--muted)}.m-card{fill:var(--card)}
.jd-bolt{fill:none;stroke:var(--orange);stroke-width:2.6}.jd-part{fill:none;stroke:var(--blue);stroke-width:2.6}.jd-pt{fill:var(--text)}
.gd-env{fill:none;stroke:var(--blue);stroke-width:1.6;stroke-dasharray:6 3}.gd-zone{fill:var(--orange);opacity:.35;stroke:var(--orange)}
.gd-vc{fill:none;stroke:var(--green);stroke-width:2.2}.gd-pz{fill:var(--orange);opacity:.3;stroke:var(--orange)}
.gd-x{stroke:var(--red);stroke-width:2;fill:none}.gd-tg{fill:var(--card);stroke:var(--text)}
.vn-t{stroke:var(--text);stroke-width:1}.vn-hit{stroke:var(--red);stroke-width:2.2}
</style>'''


def pages():
    return [
        ('fasteners', '<button class="fst-tab" onclick="showFst(\'torque\',this)">', '<div id="fst-bolts" class="fst-sec', 'fst',
         lambda: '<button class="fst-tab" onclick="showFst(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמה', 'Drawings & example'), fasteners_tab),
        ('gdt', '<button class="gd-tab" onclick="show_gd(\'stackup\',this)">', '<div id="gd-symbols" class="gd-sec', 'gd',
         lambda: '<button class="gd-tab" onclick="show_gd(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמה', 'Drawings & example'), gdt_tab),
        ('inspection', '<button class="insp-tab" onclick="showInsp(\'optical\',this)">', '<div id="insp-gauges" class="insp-sec', 'insp',
         lambda: '<button class="insp-tab" onclick="showInsp(\'figs\',this)">📐 %s</button>' % T('שרטוטים ודוגמאות', 'Drawings & examples'), inspection_tab),
    ]
