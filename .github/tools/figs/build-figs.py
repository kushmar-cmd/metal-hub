#!/usr/bin/env python3
"""Builds the drawings and worked examples that live inside topic pages, in Hebrew and English, and writes them
into the pages between markers, so running it again replaces what is there:

    <!--figs:NAME-->  ...  <!--/figs:NAME-->

Run from the repository root:   python3 .github/tools/figs/build-figs.py

Current figures
  heat.html       tab "diag"     Fe-C diagram (steel part), TTT of a eutectoid steel, Jominy
  machining.html  tab "pics"     chip formation, tool wear, chatter
  machining.html  tab "example"  worked turning example, from material and diameter to cycle time
  threads.html    tab "figs"     ISO profile, pitch/lead/starts, thread forms, how threads are made, tap drill example   (batch2.py)
  tol.html        tab "figs"     tolerance zones at Ø40, fit kinds, fit example, stack-up example                       (batch2.py)
  surface.html    tab "figs"     form/waviness/roughness with Ra and Rz, lay, symbol, roughness and scallop example     (batch2.py)
  fasteners.html  tab "figs"     heads, nuts, washers, pins, inserts, blind rivet, joint diagram, preload/torque example (batch3.py)
  gdt.html        tab "figs"     rule 1, virtual condition, projected zone, datum targets, position-at-MMC example      (batch3.py)
  inspection.html tab "figs"     vernier, micrometer, Abbe, go/no-go, sine bar and three-wire examples                  (batch3.py)
  machining.html  tab "geom"     cutting parameters, climb/conventional, tool angles, turning ops, insert code, models, chip thinning (batch4.py)
  mfgtech.html    tab "figs"     sand mould, forming processes, sheet bending, models, bend allowance example            (batch4.py)
  welding.html    tab "figs"     joints, fillet anatomy, edge preparations, welding symbol, models, heat input and CE     (batch4.py)
  bearings.html   tab "figs"     bearing types, clearance/preload, seals, fits/creep, Hertz, damage, Stribeck, tribometer,
                                 7205 BECBP check, regreasing interval, PV                                              (batch5.py)
  hydraulics.html tab "figs"     Pascal, line velocity, cylinder + cushioning, gear pump/cavitation, valves, accumulator,
                                 load sensing, hose, FRL, 5/2 valve + actuators, pneumatic cylinder example, venturi     (batch5.py)
  stress.html     tab "figs"     FBD, beams V/M, bending stress, I and Z, shear, Mohr + example, Kt, DIN 509 groove,
                                 buckling, Hooke/thermal + examples, shear centre, FEA, modes + frequency example        (batch5.py)
  fmea.html       tab "figs"     fault tree, fishbone, 5 whys, RPN, Pareto + example, 2² DOE + example                  (batch6.py)
  inspection.html tab "qfigs"    control chart and zones, Nelson/Western Electric rules, common/special cause, Cp/Cpk,
                                 capability example, six sigma, DPMO example, OC curve, sampling example, ballooned drawing (batch6.py)
  heat.html       tab "figs"     tempering/stress relief cycles, martempering/austempering, case hardening methods,
                                 carburizing + case depth example, nitriding layers and NHD, decarburization, ageing      (batch6.py)
  coatings.html   tab "figs"     anodizing cell and pores, hard anodize growth, WFT/DFT + example, adhesion tests,
                                 shot peening, electroplating + Faraday example, thermal spray, CVD/PVD, paint system, masking (batch6.py)
  corrosion.html  tab "figs"     galvanic cell, galvanic series + example, forms of corrosion, PREN example,
                                 faying surface sealant, cathodic protection, corrosion rate and allowance example         (batch6.py)
  inspection.html tab "mfigs"    hand instruments, runout/TIR, gauge blocks + example, air gauge, autocollimator,
                                 laser interferometer, ballbar, tracker/scanner/vision, traceability, GR&R, uncertainty
                                 and TUR, 20 °C reference examples                                                       (batch7.py)
  pressure.html   tab "figs"     hydrostatic test, MAWP example, helium leak, pressure decay + example, NDT methods,
                                 UT thickness example, Charpy, tensile test                                              (batch7.py)
  fasteners.html  tab "figs"     batch 8 cards appended to batch 3's tab (via FST_EXTRA): torque-angle/TTY, αA example,
                                 locking and marking, special fasteners, stripping, self-loosening, sequence, alignment,
                                 torque wrench, tensioner, elongation + example, key, taper bush, press fit + example,
                                 bearing heating + example, adhesive joints, clearance holes, bolt circle + example        (batch8.py)
  inserts.html    tab "figs"     screws and inserts, pull-out strength example                                           (batch8.py)
  gears.html      tab "figs"     tooth geometry and backlash, involute, contact ratio, undercut and profile shift, gear types,
                                 gear ratio, pair example, Lewis + example, planetary set + example                      (batch9.py)
  springs.html    tab "figs"     compression spring dimensions, rate and Wahl factor, buckling, spring types, spring example (batch9.py)
  seals.html      tab "figs"     O-ring gland and backup ring + example, lip seal, mechanical seal, labyrinth, ferrofluidic,
                                 rod and piston seals, V-ring, PTFE spring-energized, spiral wound, metal C-ring, gasket (batch10.py)
  drawing-course.html  section "dc-figs" under the chapter list: sheet and title block, first/third angle, line types,
                                 sections, isometric/detail/auxiliary views, exploded view, dimensioning methods, hole and
                                 thread callouts, mold lines, dimensioning symbols (batch11.py; no data/ copy of this page)

Each is written into the page, its English twin under en/, and the lazy-loaded copies under data/ and en/data/
(the old one-page home app loads those). The buttons work through /figs.js (no inline scripts, so they also work
in the lazy-loaded copies). Every number in a drawing has its source under it; a drawing without sourced values
says so ("schematic"). Text runs that mix Hebrew and Latin are wrapped in LRI/PDI; Hebrew labels inside an SVG
are wrapped in RLI/PDI so their parts stay in order.
"""
import json, math, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
LRI, RLI, PDI = '\u2066', '\u2067', '\u2069'
LANG = 'he'


def T(he, en):
    return he if LANG == 'he' else en


def lr(s):
    return LRI + s + PDI if LANG == 'he' else s


def f(x):
    return ('%.1f' % x).rstrip('0').rstrip('.')


def svg_text_fix(html):
    """Hebrew labels inside SVG text: isolate them right-to-left so mixed runs keep their order."""
    def fix(m):
        t = m.group(2)
        if re.search('[\u0590-\u05ff]', t) and not t.startswith(RLI):
            t = RLI + t + PDI
        return m.group(1) + t + m.group(3)
    return re.sub(r'(<text\b[^>]*>)([^<]*)(</text>)', fix, html)


def text(x, y, s, cls='dg-lab', anchor='start', extra=''):
    return '<text class="%s" x="%s" y="%s" text-anchor="%s"%s>%s</text>' % (cls, f(x), f(y), anchor, extra, s)


def a(href, label):
    return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (href, label)


# ------------------------------------------------------------------ Fe-C
def fe_c():
    W, H = 440, 330
    x0, x1, yb, yt = 54, 424, 296, 22
    X = lambda c: x0 + c / 2.2 * (x1 - x0)
    Y = lambda t: yb - (t - 500) / 1100 * (yb - yt)
    pl = lambda pts: ' '.join('%s,%s' % (f(X(c)), f(Y(t))) for c, t in pts)
    A3 = lambda c: 912 - (912 - 727) * c / 0.76
    Acm = lambda c: 727 + (1147 - 727) * (c - 0.76) / (2.14 - 0.76)
    o = ['<svg class="dg" viewBox="0 0 %d %d" role="img" aria-labelledby="fe-t-%s"><title id="fe-t-%s">%s</title>'
         % (W, H, LANG, LANG, T('דיאגרמת ברזל־פחמן, אזור הפלדות', 'Iron-carbon diagram, steel region'))]
    for t in range(500, 1601, 100):
        o.append('<line class="dg-grid" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (x0, f(Y(t)), x1, f(Y(t))))
        o.append(text(x0 - 5, Y(t) + 4, str(t), 'dg-ax', 'end'))
    for c in (0, 0.4, 0.8, 1.2, 1.6, 2.0):
        o.append('<line class="dg-grid" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(X(c)), yt, f(X(c)), yb))
        o.append(text(X(c), yb + 15, f(c), 'dg-ax', 'middle'))
    o.append('<rect class="dg-frame" x="%s" y="%s" width="%s" height="%s"/>' % (x0, yt, x1 - x0, yb - yt))
    o.append(text((x0 + x1) / 2, H - 4, T('פחמן (% משקלי)', 'Carbon (wt%)'), 'dg-ax', 'middle'))
    o.append(text(14, (yt + yb) / 2, T('טמפרטורה (°C)', 'Temperature (°C)'), 'dg-ax', 'middle', ' transform="rotate(-90 14 %s)"' % f((yt + yb) / 2)))
    # heat treatment lines
    o.append('<polyline class="dg-ht dg-an" points="%s"/>' % pl([(0, A3(0) + 50), (0.76, 777), (2.2, 777)]))
    o.append('<polyline class="dg-ht dg-no" points="%s"/>' % pl([(0, A3(0) + 55), (0.76, 782), (1.4, Acm(1.4) + 55)]))
    # phase lines (Callister points; curves between points are drawn as straight segments)
    for pts, cls in (([(0, 912), (0.76, 727)], ''), ([(0.76, 727), (2.14, 1147)], ''), ([(0.022, 727), (2.2, 727)], ''),
                     ([(0, 1538), (0.51, 1493), (2.2, 1493 - (1493 - 1147) * (2.2 - 0.51) / (4.30 - 0.51))], ''),
                     ([(0.16, 1493), (2.14, 1147), (2.2, 1147)], ''), ([(0.09, 1493), (0.51, 1493)], ''),
                     ([(0, 1394), (0.09, 1493)], ''), ([(0, 1394), (0.16, 1493)], ''), ([(0.022, 727), (0, 600)], ' thin')):
        o.append('<polyline class="dg-ln%s" points="%s"/>' % (cls, pl(pts)))
    o.append('<line class="dg-dash" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(X(0.76)), f(Y(727)), f(X(0.76)), yb))
    for c, t, lab, anc, dx, dy in ((0.76, 727, '727°C · 0.76%', 'start', 6, 15), (0, 912, '912°C', 'start', 6, -4),
                                   (2.14, 1147, '1147°C · 2.14%', 'end', 4, -8), (0.51, 1493, '1493°C', 'start', 8, -5),
                                   (0, 1538, '1538°C', 'start', 6, -5)):
        o.append('<circle class="dg-pt" cx="%s" cy="%s" r="3"/>' % (f(X(c)), f(Y(t))))
        o.append(text(X(c) + dx, Y(t) + dy, lab, 'dg-lab', anc))
    o.append(text(X(0.5) + 6, Y(A3(0.5)) - 4, 'A3', 'dg-name'))
    o.append(text(X(1.25) - 6, Y(Acm(1.25)) - 4, 'Acm', 'dg-name', 'end'))
    o.append(text(X(1.9), Y(727) - 5, 'A1', 'dg-name'))
    for c, t, he, en in ((1.0, 980, 'γ אוסטניט', 'γ austenite'), (0.25, 770, 'α+γ', 'α+γ'), (1.75, 860, 'γ + צמנטיט', 'γ + cementite'),
                         (0.38, 610, 'פריט + פרליט', 'ferrite + pearlite'), (1.5, 610, 'פרליט + צמנטיט', 'pearlite + cementite'),
                         (1.55, 1470, 'L נוזל', 'L liquid'), (1.05, 1330, 'L + γ', 'L + γ')):
        o.append(text(X(c), Y(t), T(he, en), 'dg-reg', 'middle'))
    o.append(text(X(0.05), Y(1450), 'δ', 'dg-reg small', 'middle'))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ TTT
def ttt():
    W, H = 440, 330
    x0, x1, yb, yt = 46, 424, 290, 22
    TY = lambda t: yb - t / 800 * (yb - yt)
    TX = lambda u: x0 + u * (x1 - x0)

    def cpath(shift):
        pts = []
        for t in list(range(715, 239, -10)) + [240]:
            if t >= 540:
                u = 0.10 + shift + 0.58 * ((t - 540) / (715 - 540)) ** 2.2
            else:
                u = 0.10 + shift + 0.55 * ((540 - t) / (540 - 240)) ** 1.6
            pts.append((u, t))
        return pts
    tpl = lambda pts: ' '.join('%s,%s' % (f(TX(u)), f(TY(t))) for u, t in pts)
    o = ['<svg class="dg" viewBox="0 0 %d %d" role="img" aria-labelledby="ttt-t-%s"><title id="ttt-t-%s">%s</title>'
         % (W, H, LANG, LANG, T('דיאגרמת TTT לפלדה אאוטקטואידית', 'TTT diagram of a eutectoid steel'))]
    for t in range(0, 801, 100):
        o.append('<line class="dg-grid" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (x0, f(TY(t)), x1, f(TY(t))))
        o.append(text(x0 - 5, TY(t) + 4, str(t), 'dg-ax', 'end'))
    o.append('<rect class="dg-frame" x="%s" y="%s" width="%s" height="%s"/>' % (x0, yt, x1 - x0, yb - yt))
    o.append(text((x0 + x1) / 2, yb + 18, T('זמן (סקאלה לוגריתמית) →', 'Time (log scale) →'), 'dg-ax', 'middle'))
    o.append(text(12, (yt + yb) / 2, T('טמפרטורה (°C)', 'Temperature (°C)'), 'dg-ax', 'middle', ' transform="rotate(-90 12 %s)"' % f((yt + yb) / 2)))
    o.append('<line class="dg-dash" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (x0, f(TY(727)), x1, f(TY(727))))
    o.append(text(x1 - 4, TY(727) - 5, 'A1 · 727°C', 'dg-lab', 'end'))
    o.append('<line class="dg-ln" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (x0, f(TY(230)), x1, f(TY(230))))
    o.append(text(x1 - 4, TY(230) - 5, 'Ms ≈ 230°C', 'dg-lab', 'end'))
    o.append('<line class="dg-dash" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (x0, f(TY(110)), x1, f(TY(110))))
    o.append(text(x1 - 4, TY(110) - 5, 'Mf', 'dg-lab', 'end'))
    o.append('<polyline class="dg-ln" points="%s"/>' % tpl(cpath(0.0)))
    o.append('<polyline class="dg-ln" points="%s"/>' % tpl(cpath(0.17)))
    o.append('<line class="dg-dash" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(TX(0.07)), f(TY(540)), f(TX(0.1)), f(TY(540))))
    o.append(text(TX(0.065), TY(540) + 4, '540°C', 'dg-lab', 'end'))
    for u, t, he, en in ((0.04, 650, 'A', 'A'), (0.88, 685, 'P גס', 'coarse P'), (0.62, 575, 'P דק', 'fine P'),
                         (0.66, 380, 'B ביניט', 'B bainite'), (0.55, 150, 'M מרטנזיט', 'M martensite')):
        o.append(text(TX(u), TY(t), T(he, en), 'dg-reg', 'middle'))
    o.append(text(TX(0.29), TY(650), T('התחלה', 'start'), 'dg-lab', 'end'))
    o.append(text(TX(0.35), TY(470), T('סיום', 'finish'), 'dg-lab', 'start'))
    for key, k in (('w', 60), ('o', 14), ('a', 4.2), ('fu', 1.6)):
        pts = [(i / 60 * 0.98 + 0.005, min(25 + 825 * math.exp(-k * i / 60), 800)) for i in range(61)]
        o.append('<polyline class="dg-cool" data-c="%s" points="%s"/>' % (key, tpl(pts)))
    o.append('</svg>')
    return ''.join(o)


# ------------------------------------------------------------------ Jominy
def jominy():
    W, H = 440, 300
    bx, bw, btop, blen = 360, 30, 30, 150
    o = ['<svg class="dg" viewBox="0 0 %d %d" role="img" aria-labelledby="jo-t-%s"><title id="jo-t-%s">%s</title>'
         % (W, H, LANG, LANG, T('בדיקת ג׳ומיני: מתקן ועקומת קשיות', 'Jominy test: rig and hardness curve'))]
    o.append('<rect class="dg-fix" x="%s" y="%s" width="%s" height="14" rx="2"/>' % (bx - 22, btop - 14, bw + 44))
    o.append('<rect class="dg-bar" x="%s" y="%s" width="%s" height="%s"/>' % (bx, btop, bw, blen))
    for i in range(10):
        o.append('<line class="dg-tick" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (bx + bw, btop + blen - 6 - i * 14, bx + bw + 5, btop + blen - 6 - i * 14))
    for dx in (-9, 0, 9):
        o.append('<line class="dg-jet" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(bx + bw / 2 + dx * 0.4), btop + blen + 32, f(bx + bw / 2 + dx), btop + blen + 6))
    o.append('<rect class="dg-fix" x="%s" y="%s" width="12" height="40"/>' % (f(bx + bw / 2 - 6), btop + blen + 32))
    o.append(text(bx - 6, btop + 40, 'Ø25.4 × 102', 'dg-lab', 'end'))
    o.append(text(bx + bw / 2, btop + blen + 88, T('סילון מים', 'water jet'), 'dg-lab', 'middle'))
    o.append(text(bx - 6, btop + blen - 2, T('קצה מקורר', 'quenched end'), 'dg-lab', 'end'))
    gx0, gx1, gyb, gyt = 40, 300, 250, 30
    o.append('<rect class="dg-frame" x="%s" y="%s" width="%s" height="%s"/>' % (gx0, gyt, gx1 - gx0, gyb - gyt))
    o.append(text((gx0 + gx1) / 2, gyb + 18, T('מרחק מהקצה המקורר →', 'Distance from quenched end →'), 'dg-ax', 'middle'))
    o.append(text(14, (gyt + gyb) / 2, T('קשיות', 'Hardness'), 'dg-ax', 'middle', ' transform="rotate(-90 14 %s)"' % f((gyt + gyb) / 2)))

    def jc(drop, mid):
        return ' '.join('%s,%s' % (f(gx0 + u * (gx1 - gx0)), f(gyb - (0.18 + 0.74 / (1 + math.exp((u - mid) / drop))) * (gyb - gyt)))
                        for u in [i / 40 for i in range(41)])
    o.append('<polyline class="dg-j1" points="%s"/>' % jc(0.045, 0.12))
    o.append('<polyline class="dg-j2" points="%s"/>' % jc(0.16, 0.62))
    o.append(text(gx0 + 70, gyb - 56, T('פלדת פחמן', 'carbon steel'), 'dg-lab j1'))
    o.append(text(gx0 + 150, gyt + 48, T('פלדה מסוגסגת', 'alloy steel'), 'dg-lab j2'))
    o.append(text((gx0 + gx1) / 2, gyt - 8, T('צורה סכמטית, בלי ערכים', 'Schematic shape, no values'), 'dg-note', 'middle'))
    o.append('</svg>')
    return ''.join(o)


def heat_tab():
    leg = ('<div class="dg-leg"><span><i style="color:var(--red)"></i>' +
           T('ריכוך מלא והקשחה: כ-' + lr('50°C') + ' מעל A3, ומעל A1 בפלדה שמעל ' + lr('0.76%'),
             'Full annealing and hardening: about 50°C above A3, above A1 for steel over 0.76%') +
           '</span><span><i style="color:var(--green)"></i>' +
           T('נרמול: כ-' + lr('55°C') + ' מעל A3 או Acm', 'Normalizing: about 55°C above A3 or Acm') + '</span></div>')
    src_fe = T('מקורות: ', 'Sources: ') + T(
        'נקודות הדיאגרמה (' + lr('727°C') + ', ' + lr('0.76%') + ', ' + lr('1147°C') + ', ' + lr('2.14%') + ', ' + lr('912°C') + ') לפי Callister, Materials Science and Engineering, פרק 9 (' +
        a('https://www3.nd.edu/~amoukasi/CBE30361/Lecture_Phase_Diagram_2014.pdf', 'סיכום הרצאה, Notre Dame') + '); ' + lr('1493°C') + ' ו-' + lr('1538°C') + ' לפי ' +
        a('https://www.slideshare.net/slideshow/fe-cdiagram/28397100', 'MANIT') + ' ו-' + a('https://swh.princeton.edu/~maelabs/hpt/materials/mater_39.htm', 'Princeton') + '. ריכוך מלא: ' +
        a('https://www.nuclear-power.com/nuclear-engineering/metals-what-are-metals/heat-treatment-of-metals/thermal-annealing/annealing-thermal-cycle-annealing-temperature', 'nuclear-power.com') +
        '; נרמול: ' + a('https://static.asminternational.org/amp/202303/57/', 'ASM, Heat Treat Basics') + '; טמפרטורת הקשחה כמו בריכוך: ' + a('https://www.totalmateria.com/articles/annealing/', 'Total Materia') +
        '. קווי הנוזל והמוצק בין הנקודות, ואזור δ, משורטטים כצורה בלבד.',
        'diagram points (727°C, 0.76%, 1147°C, 2.14%, 912°C) per Callister, Materials Science and Engineering, chapter 9 (' +
        a('https://www3.nd.edu/~amoukasi/CBE30361/Lecture_Phase_Diagram_2014.pdf', 'lecture summary, Notre Dame') + '); 1493°C and 1538°C per ' +
        a('https://www.slideshare.net/slideshow/fe-cdiagram/28397100', 'MANIT') + ' and ' + a('https://swh.princeton.edu/~maelabs/hpt/materials/mater_39.htm', 'Princeton') + '. Full annealing: ' +
        a('https://www.nuclear-power.com/nuclear-engineering/metals-what-are-metals/heat-treatment-of-metals/thermal-annealing/annealing-thermal-cycle-annealing-temperature', 'nuclear-power.com') +
        '; normalizing: ' + a('https://static.asminternational.org/amp/202303/57/', 'ASM, Heat Treat Basics') + '; hardening temperature as for annealing: ' + a('https://www.totalmateria.com/articles/annealing/', 'Total Materia') +
        '. Liquidus and solidus between the points, and the δ region, are drawn as shape only.')
    cool = [('w', T('כיבוי במים', 'Water quench')), ('o', T('כיבוי בשמן', 'Oil quench')), ('a', T('קירור באוויר (נרמול)', 'Air cooling (normalizing)')), ('fu', T('קירור בתנור (ריכוך מלא)', 'Furnace cooling (full annealing)'))]
    btns = ''.join('<button class="dg-btn" type="button" data-c="%s" aria-pressed="false">%s</button>' % (k, n) for k, n in cool)
    src_ttt = T('מקורות: ', 'Sources: ') + T(
        'A1 ' + lr('725–727°C') + ' והאף ב-' + lr('540°C') + ' לפי ' + a('https://sistemas.eel.usp.br/docentes/arquivos/3577649/PPGEMDF/PhaseDiagrams_UnderstandingtheBasics_ch15.pdf', 'ASM, Phase Diagrams: Understanding the Basics, פרק 15') +
        '; Ms ≈ ' + lr('230°C') + ' לפלדת פחמן אאוטקטואידית לפי ' + a('https://www.phase-trans.msm.cam.ac.uk/2012/Manna/Part2.pdf', 'Manna, Cambridge') +
        '. ציר הזמן וצורת העקומות סכמטיים. עקומות קירור רציף על דיאגרמת TTT הן קירוב מקובל להסבר. החישוב המדויק נעשה על דיאגרמת CCT של הפלדה.',
        'A1 725–727°C and the nose at 540°C per ' + a('https://sistemas.eel.usp.br/docentes/arquivos/3577649/PPGEMDF/PhaseDiagrams_UnderstandingtheBasics_ch15.pdf', 'ASM, Phase Diagrams: Understanding the Basics, chapter 15') +
        '; Ms ≈ 230°C for a plain eutectoid steel per ' + a('https://www.phase-trans.msm.cam.ac.uk/2012/Manna/Part2.pdf', 'Manna, Cambridge') +
        '. The time axis and the curve shapes are schematic. Continuous cooling curves on a TTT diagram are a common teaching approximation; the exact answer comes from the steel\'s CCT diagram.')
    src_jo = T('מקורות: ', 'Sources: ') + T(
        'מידות המוט, טמפרטורת האוסטניט והשוואת פלדת פחמן לפלדה מסוגסגת לפי ' + a('https://www.doitpoms.ac.uk/tlplib/jominy/printall.php', 'DoITPoMS, University of Cambridge') +
        '. הגרף מראה צורה בלבד. לערכים של פלדה מסוימת משתמשים ברצועת ההקשיות שלה לפי SAE J1268.',
        'bar size, austenitizing temperature and the carbon vs alloy steel comparison per ' + a('https://www.doitpoms.ac.uk/tlplib/jominy/printall.php', 'DoITPoMS, University of Cambridge') +
        '. The graph shows shape only; for a given steel use its hardenability band per SAE J1268.')
    h = ['<div id="ht-diag" class="ht-sec"><div class="dg-col">']
    h.append('<p class="dg-p">' + T('שלוש הדיאגרמות שעליהן נשען כל טיפול חום בפלדה: <b>ברזל־פחמן</b> אומרת לאיזו טמפרטורה לחמם, <b>TTT</b> אומרת מה יקרה בקירור, ו<b>ג׳ומיני</b> אומרת עד איזה עומק הפלדה תתקשה.',
                                     'The three diagrams behind every steel heat treatment: <b>iron-carbon</b> says how hot to heat, <b>TTT</b> says what happens on cooling, and <b>Jominy</b> says how deep the steel will harden.') + '</p>')
    h.append('<div class="machine-card"><div class="mc-title" style="color:var(--orange)">' + T('דיאגרמת ברזל־פחמן (אזור הפלדות)', 'Iron-carbon diagram (steel region)') + '</div>' + fe_c() + leg +
             '<p class="dg-p">' + T('מתחת ל-' + lr('727°C') + ' (A1) אין אוסטניט. פלדה עם ' + lr('0.76%') + ' פחמן עוברת ישר מאוסטניט לפרליט. בפלדות מסוגסגות הקווים זזים, ולכן הטמפרטורה המדויקת נלקחת מדף הנתונים של הפלדה.',
                                    'Below 727°C (A1) there is no austenite. A steel with 0.76% carbon goes straight from austenite to pearlite. Alloying moves the lines, so the exact temperature comes from the steel\'s data sheet.') +
             '</p><div class="dg-src">' + src_fe + '</div></div>')
    h.append('<div class="machine-card"><div class="mc-title" style="color:var(--orange)">' + T('דיאגרמת TTT, פלדה אאוטקטואידית (' + lr('1080') + ')', 'TTT diagram, eutectoid steel (1080)') + '</div>' + ttt() +
             '<div class="dg-btns" data-fig="ttt">' + btns + '</div><div class="dg-out" data-fig="ttt-out" aria-live="polite">' + T('בחרו קצב קירור כדי לראות איזה מבנה מתקבל.', 'Pick a cooling rate to see which structure forms.') + '</div>'
             '<p class="dg-p" style="margin-top:6px">' + T('A אוסטניט · P פרליט · B ביניט · M מרטנזיט. האף של עקומת ההתחלה הוא הנקודה שבה ההתמרה מהירה ביותר. כדי לקבל מרטנזיט צריך לעבור משמאל לאף.',
                                                          'A austenite · P pearlite · B bainite · M martensite. The nose of the start curve is where transformation is fastest; to get martensite the cooling must pass to the left of it.') +
             '</p><div class="dg-src">' + src_ttt + '</div></div>')
    h.append('<div class="machine-card"><div class="mc-title" style="color:var(--orange)">' + T('בדיקת ג׳ומיני: עד איזה עומק הפלדה תתקשה', 'Jominy test: how deep the steel hardens') + '</div>' + jominy() +
             '<p class="dg-p">' + T('מוט בקוטר ' + lr('25.4') + ' מ"מ ובאורך ' + lr('102') + ' מ"מ מחומם לאוסטניט (בדרך כלל ' + lr('800–900°C') + ') ומקורר בסילון מים מהקצה התחתון בלבד. הקצה מתקרר הכי מהר ולכן הכי קשה. ככל שמתרחקים, הקירור איטי יותר והקשיות יורדת. מודדים קשיות לאורך המוט.',
                                    'A bar 25.4 mm in diameter and 102 mm long is austenitized (usually 800–900°C) and cooled by a water jet on its lower end only. That end cools fastest and is hardest; further up the cooling is slower and the hardness drops. Hardness is measured along the bar.') + '</p>'
             '<p class="dg-p">' + T('<b>מה רואים בגרף:</b> בפלדת פחמן הקשיות נופלת כבר מילימטרים ספורים מהקצה. בפלדה מסוגסגת (' + lr('Cr, Ni, Mo') + ') היא נשארת גבוהה לאורך המוט, ולכן חלק עבה יתקשה גם במרכזו.',
                                    '<b>What the graph shows:</b> in a carbon steel the hardness falls within a few millimetres of the end. In an alloy steel (Cr, Ni, Mo) it stays high along the bar, so a thick part hardens through to its core.') +
             '</p><div class="dg-src">' + src_jo + '</div></div>')
    h.append('</div></div>')
    return svg_text_fix(''.join(h))


# ------------------------------------------------------------------ machining pictures
def chip():
    lab = lambda he, en: T(he, en)
    return ('<svg class="dg" viewBox="0 0 440 300" role="img" aria-labelledby="ch-t-%s"><title id="ch-t-%s">%s</title>' % (LANG, LANG, lab('יצירת שבב בחיתוך אורתוגונלי', 'Chip formation in orthogonal cutting')) +
            '<polygon class="m-work" points="20,150 236,150 300,180 430,180 430,280 20,280"/><polyline class="m-old" points="236,150 430,150"/>'
            '<path class="m-chip" d="M236,150 L300,180 L314,100 Q318,58 284,46 Q250,38 244,70 Q246,90 262,94 L252,124 Z"/>'
            '<line class="m-shear" x1="300" y1="180" x2="236" y2="150"/><polygon class="m-tool" points="300,180 323,50 430,50 430,166"/>'
            '<line class="m-ref" x1="300" y1="180" x2="300" y2="60"/><path class="m-ang" d="M300,120 A60,60 0 0,1 310.4,121"/>'
            '<line class="m-ref" x1="300" y1="180" x2="430" y2="180"/><path class="m-ang" d="M370,180 A70,70 0 0,0 369.6,172.7"/>'
            '<line class="m-dim" x1="40" y1="150" x2="40" y2="180"/><line class="m-dim" x1="34" y1="150" x2="46" y2="150"/><line class="m-dim" x1="34" y1="180" x2="46" y2="180"/>' +
            text(52, 170, 'h') + text(140, 235, lab('חומר העבודה', 'workpiece'), 'dg-reg', 'middle') + text(390, 112, lab('כלי', 'tool'), 'dg-reg dark', 'middle') +
            text(278, 30, lab('שבב', 'chip'), 'dg-reg', 'middle') + text(228, 196, lab('מישור גזירה φ', 'shear plane φ'), 'dg-lab', 'end') +
            '<line class="m-lead" x1="232" y1="190" x2="262" y2="166"/>' + text(318, 132, 'γ', 'dg-lab dark') + text(380, 197, 'α') +
            '<path class="m-arrow" d="M150,120 L90,120"/><path class="m-arrowhead" d="M90,120 l9,-5 v10z"/>' +
            text(120, 112, lab('תנועת הכלי', 'tool motion'), 'dg-lab', 'middle') + '</svg>')


def mini(kind):
    b = {'cont': '<path class="m-chip" d="M10,48 L40,48 L46,30 Q50,10 70,12 Q86,16 80,32 Q76,42 66,38 Q58,34 64,26"/>',
         'seg': '<path class="m-chip" d="M10,48 L40,48 L44,40 L50,42 L48,34 L54,35 L52,27 L58,28 L56,20 L62,21 L60,13 L66,14 L70,8 L64,34 Z"/>',
         'bue': '<path class="m-chip" d="M10,48 L40,48 L52,22 L60,8 L66,10 L56,34 Z"/><circle class="m-bue" cx="52" cy="46" r="6"/>',
         'disc': '<path class="m-chip" d="M10,48 L40,48 L46,40 L38,38 Z"/><path class="m-chip" d="M48,32 l8,-4 l2,7 l-8,3z"/><path class="m-chip" d="M58,18 l7,-3 l2,6 l-7,2z"/>'}[kind]
    return ('<svg class="dg-mini" viewBox="0 0 96 60" aria-hidden="true"><rect class="m-work" x="2" y="48" width="92" height="10"/>' + b +
            '<polygon class="m-tool" points="56,48 62,20 94,20 94,46"/></svg>')


def wear():
    return ('<svg class="dg" viewBox="0 0 440 250" role="img" aria-labelledby="wr-t-%s"><title id="wr-t-%s">%s</title>' % (LANG, LANG, T('סוגי בלאי בפינת להב', 'Wear types on an insert corner')) +
            '<polygon class="m-tool2" points="70,90 250,90 330,40 150,40"/><polygon class="m-tool" points="70,90 250,90 250,200 70,200"/>'
            '<polygon class="m-tool3" points="250,90 330,40 330,150 250,200"/><rect class="m-vb" x="70" y="90" width="180" height="20"/>'
            '<path class="m-notch" d="M200,90 l6,22 l6,-22z"/><ellipse class="m-crater" cx="175" cy="68" rx="62" ry="9"/>'
            '<path class="m-chipping" d="M96,90 l5,7 l5,-4 l4,6 l5,-9z"/>'
            '<line class="m-dim" x1="58" y1="90" x2="58" y2="110"/><line class="m-dim" x1="52" y1="90" x2="64" y2="90"/><line class="m-dim" x1="52" y1="110" x2="64" y2="110"/>' +
            text(48, 105, 'VB', 'dg-name', 'end') +
            '<line class="m-lead" x1="175" y1="68" x2="236" y2="22"/>' + text(240, 20, T('בלאי מכתש (KT) על פני החיתוך', 'crater wear (KT) on the rake face')) +
            '<line class="m-lead" x1="150" y1="104" x2="150" y2="150"/>' + text(150, 166, T('בלאי צד על פני הפינוי', 'flank wear on the clearance face'), 'dg-lab dark', 'middle') +
            '<line class="m-lead" x1="206" y1="108" x2="240" y2="232"/>' + text(244, 236, T('חריץ בקו עומק החיתוך', 'notch at the depth-of-cut line')) +
            '<line class="m-lead" x1="103" y1="96" x2="40" y2="232"/>' + text(36, 236, T('שבירת להב', 'edge chipping')) + '</svg>')


def wear_graph():
    return ('<svg class="dg" viewBox="0 0 440 230" role="img" aria-labelledby="wg-t-%s"><title id="wg-t-%s">%s</title>' % (LANG, LANG, T('בלאי צד לפי זמן', 'Flank wear over time')) +
            '<rect class="dg-frame" x="50" y="20" width="370" height="170"/>'
            '<path class="m-curve" d="M50,190 C60,150 80,140 110,138 L330,96 C370,88 395,60 410,25"/>'
            '<line class="m-lim" x1="50" y1="80" x2="420" y2="80"/><line class="dg-dash" x1="386" y1="80" x2="386" y2="190"/>' +
            text(56, 74, T('גבול הבלאי שנבחר', 'chosen wear limit')) + text(386, 204, T('אורך חיי הכלי', 'tool life'), 'dg-lab', 'middle') +
            text(80, 182, T('הרצה', 'break-in'), 'dg-ax', 'middle') + text(220, 140, T('בלאי יציב', 'steady wear'), 'dg-ax', 'middle') +
            text(372, 122, T('בלאי מואץ', 'rapid wear'), 'dg-ax', 'end') + text(235, 222, T('זמן חיתוך →', 'cutting time →'), 'dg-ax', 'middle') +
            text(18, 105, 'VB', 'dg-ax', 'middle', ' transform="rotate(-90 18 105)"') + '</svg>')


def chatter():
    lobes = 'M50,150 C70,150 80,175 100,175 C125,175 130,95 150,95 C170,95 175,165 205,165 C235,165 245,70 270,70 C295,70 300,150 335,150 C370,150 385,45 420,45'
    marks = ('<svg class="dg" viewBox="0 0 440 90" role="img" aria-labelledby="mk-t-%s"><title id="mk-t-%s">%s</title>' % (LANG, LANG, T('פני שטח עם סימני רטט ובלעדיהם', 'Surface with and without chatter marks')) +
             '<rect class="m-work" x="20" y="10" width="190" height="70" rx="4"/><rect class="m-work" x="230" y="10" width="190" height="70" rx="4"/>' +
             ''.join('<line class="m-feedmark" x1="%d" y1="14" x2="%d" y2="76"/>' % (240 + i * 9, 240 + i * 9) for i in range(20)) +
             ''.join('<path class="m-chatmark" d="M%d,14 q6,8 0,16 q-6,8 0,16 q6,8 0,16 q-6,8 0,14"/>' % (30 + i * 9) for i in range(20)) + '</svg>')
    # the boxes are drawn left to right; in Hebrew the first legend item sits on the right
    left, right = T('עם רטט: גלים לא סדירים', 'With chatter: irregular waves'), T('בלי רטט: סימני הזנה אחידים', 'Without chatter: even feed marks')
    leg = '<div class="dg-leg" style="justify-content:space-around"><span>%s</span><span>%s</span></div>' % ((right, left) if LANG == 'he' else (left, right))
    lob = ('<svg class="dg" viewBox="0 0 440 240" role="img" aria-labelledby="cht-t-%s"><title id="cht-t-%s">%s</title>' % (LANG, LANG, T('דיאגרמת יציבות סכמטית', 'Schematic stability lobe diagram')) +
           '<rect class="dg-frame" x="50" y="20" width="370" height="180"/>'
           '<path class="m-stable" d="M50,200 L' + lobes[1:] + ' L420,200 Z"/><path class="m-lobe" d="' + lobes + '"/>'
           '<circle class="m-bad" cx="205" cy="120" r="6"/>' + text(214, 116, T('A רטט', 'A chatter')) +
           '<circle class="m-good" cx="270" cy="105" r="6"/>' + text(279, 101, T('B יציב', 'B stable')) + '<path class="m-arrow" d="M213,124 L262,108"/>' +
           text(120, 190, T('יציב', 'stable'), 'dg-reg', 'middle') + text(150, 50, T('לא יציב (רטט)', 'unstable (chatter)'), 'dg-reg bad', 'middle') +
           text(235, 218, T('סל"ד הציר →', 'spindle speed →'), 'dg-ax', 'middle') +
           text(18, 110, T('עומק חיתוך', 'depth of cut'), 'dg-ax', 'middle', ' transform="rotate(-90 18 110)"') +
           text(235, 14, T('צורה סכמטית, בלי ערכים', 'Schematic shape, no values'), 'dg-note', 'middle') + '</svg>')
    return marks + leg + lob


def mch_pics_tab():
    types = [('cont', T('שבב רציף', 'Continuous chip'), T('חומר רקיע (פלדה רכה, אלומיניום), מהירות גבוהה וזווית חיתוך חיובית. גימור טוב, אבל צריך שובר שבבים.', 'Ductile material (mild steel, aluminium), high speed and positive rake. Good finish, but needs a chip breaker.')),
             ('seg', T('שבב מקוטע', 'Segmented chip'), T('חומר שמוליך חום גרוע או חומר מוקשה (טיטניום, פלדה מוקשית): הגזירה מתרכזת ברצועות.', 'Poor heat conductors or hardened material (titanium, hardened steel): shear concentrates in bands.')),
             ('bue', T('הצטברות על הלהב (BUE)', 'Built-up edge (BUE)'), T('מהירות נמוכה וחומר דביק: חומר נצמד לקצה, משנה את הגאומטריה ופוגע בגימור. מעלים מהירות או מחליפים ציפוי.', 'Low speed and sticky material: metal welds to the edge, changes the geometry and spoils the finish. Raise the speed or change the coating.')),
             ('disc', T('שבב שבור', 'Discontinuous chip'), T('חומר פריך (ברזל יציקה אפור, פליז): השבב נשבר לבד לחתיכות קטנות.', 'Brittle material (grey cast iron, brass): the chip breaks into small pieces by itself.'))]
    leg = ('<div class="dg-leg"><span><b>γ</b> ' + T('זווית החיתוך (rake)', 'rake angle') + '</span><span><b>α</b> ' + T('זווית הפינוי (clearance)', 'clearance angle') +
           '</span><span><b>φ</b> ' + T('זווית מישור הגזירה', 'shear plane angle') + '</span><span><b>h</b> ' + T('עובי השבב לפני החיתוך', 'uncut chip thickness') + '</span></div>')
    src = T('מקורות: ', 'Sources: ') + T(
        'סוגי השבב והגורמים להם לפי Kalpakjian & Schmid, Manufacturing Engineering and Technology, פרק 21. בלאי צד כקריטריון לאורך חיי כלי, וגבול שנבחר מראש לפי סוג העבודה (למשל ' + lr('0.25, 0.4, 0.6, 0.8') +
        ' מ"מ), לפי ' + a('https://online.flippingbook.com/view/954192180/1348', 'Machinery\'s Handbook, מהדורה 31') + '; שיטת הבדיקה: ISO 3685. דיאגרמת היציבות סכמטית, לפי Altintas, Manufacturing Automation. האיורים מסבירים צורה ולא מידות.',
        'chip types and their causes per Kalpakjian & Schmid, Manufacturing Engineering and Technology, chapter 21. Flank wear as the tool-life criterion, with a limit chosen in advance for the job (for example 0.25, 0.4, 0.6, 0.8 mm), per ' +
        a('https://online.flippingbook.com/view/954192180/1348', 'Machinery\'s Handbook, 31st edition') + '; test method: ISO 3685. The stability diagram is schematic, after Altintas, Manufacturing Automation. The drawings explain shape, not dimensions.')
    h = ['<div id="mch-pics" class="mch-sec"><div class="dg-col">']
    h.append('<div class="machine-card"><div class="mc-title" style="color:var(--orange)">' + T('איך נוצר שבב', 'How a chip forms') + '</div>' + chip() + leg +
             '<p class="dg-p">' + T('הכלי לא "חותך" כמו סכין: הוא דוחף את החומר, והחומר נגזר לאורך מישור הגזירה והופך לשבב שמחליק על פני החיתוך. זווית חיתוך חיובית מקטינה את הכוח. זווית פינוי מונעת מהכלי להתחכך במשטח שכבר נחתך.',
                                    'The tool does not slice like a knife: it pushes the material, which shears along the shear plane and becomes a chip sliding up the rake face. A positive rake angle lowers the force; the clearance angle keeps the tool from rubbing the cut surface.') +
             '</p><div class="ct-grid">' + ''.join('<div class="ct">%s<b>%s</b>%s</div>' % (mini(k), n, d) for k, n, d in types) + '</div></div>')
    h.append('<div class="machine-card"><div class="mc-title" style="color:var(--orange)">' + T('בלאי כלי: איפה ואיך', 'Tool wear: where and how') + '</div>' + wear() + wear_graph() +
             '<p class="dg-p">' + T('<b>בלאי צד (VB)</b> הוא הבלאי שמודדים כדי להחליט מתי להחליף להב: הוא גדל מהר בהתחלה, לאט ובקצב קבוע רוב הזמן, ואז מואץ. מחליפים לפני האזור המואץ. <b>מכתש</b> נוצר מחום ודיפוזיה בפני החיתוך במהירות גבוהה. <b>חריץ</b> נוצר בקו עומק החיתוך, בעיקר בנירוסטה ובסגסוגות ניקל. <b>שבירת להב</b> נובעת מהלם, רטט או להב פריך מדי.',
                                    '<b>Flank wear (VB)</b> is what you measure to decide when to change the insert: it grows fast at first, then slowly and steadily most of the time, then speeds up. Change before the rapid zone. <b>Crater wear</b> comes from heat and diffusion on the rake face at high speed. A <b>notch</b> forms at the depth-of-cut line, mostly in stainless steel and nickel alloys. <b>Chipping</b> comes from shock, vibration or a grade that is too brittle.') + '</p></div>')
    h.append('<div class="machine-card"><div class="mc-title" style="color:var(--orange)">' + T('רטט (Chatter)', 'Chatter') + '</div>' + chatter() +
             '<p class="dg-p">' + T('רטט עצמי מתחיל כשהגל שהכלי השאיר בסיבוב הקודם משנה את עובי השבב בסיבוב הבא, וזה מגביר את התנודה. בדיאגרמת היציבות, מתחת לקו העבודה יציבה. בנקודה <b>A</b> יש רטט. מעבר ל-<b>B</b>, סל"ד בכיס שבין שתי אונות, מאפשר אותו עומק בלי רטט. דרכים נוספות: לקצר את בליטת הכלי, להקטין עומק או רוחב, ולהגדיל את קשיחות הקיבוע.',
                                    'Self-excited chatter starts when the wave left by the previous pass changes the chip thickness on the next pass, which feeds the vibration. Below the line in the stability diagram the cut is stable. Point <b>A</b> chatters; moving to <b>B</b>, a spindle speed in the pocket between two lobes, allows the same depth without chatter. Other remedies: shorter tool overhang, smaller depth or width, stiffer fixturing.') +
             '</p><div class="dg-src">' + src + '</div></div>')
    h.append('</div></div>')
    return svg_text_fix(''.join(h))


def mch_example_tab():
    mats = [('s235', T('S235, פלדת פחמן', 'S235, carbon steel')), ('ss304', T('נירוסטה 304/316', 'Stainless 304/316'))]
    src = T('מקורות: ', 'Sources: ') + T(
        'הנוסחאות ל-n, Q, Pc ו-Tc לפי ' + a('https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions', 'Sandvik Coromant, Turning formulas') +
        '; kc = kc1·hm<sup>−mc</sup> ו-kc1 תקף לזווית חיתוך ' + lr('0°') + ' לפי ' + a('https://www.sandvik.coromant.com/en-gb/knowledge/materials/specific-cutting-force', 'Sandvik Coromant, Specific cutting force') +
        '; ערכי kc1 ו-mc מטבלת Sandvik שמובאת ב-' + a('https://en.wikipedia.org/wiki/Cutting_force_(machining)', 'ויקיפדיה, Cutting force') +
        '. טווח Vc לקרביד מטבלת מהירויות החיתוך בדף הזה. ההזנה, עומק הגימור, זווית הכניסה, נצילות המכונה והזמנים בלי חיתוך הם ערכי הדגמה. בפועל לוקחים אותם מיצרן הכלי ומהמכונה.',
        'formulas for n, Q, Pc and Tc per ' + a('https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions', 'Sandvik Coromant, Turning formulas') +
        '; kc = kc1·hm<sup>−mc</sup>, with kc1 valid for a 0° rake angle, per ' + a('https://www.sandvik.coromant.com/en-gb/knowledge/materials/specific-cutting-force', 'Sandvik Coromant, Specific cutting force') +
        '; kc1 and mc from the Sandvik table quoted in ' + a('https://en.wikipedia.org/wiki/Cutting_force_(machining)', 'Wikipedia, Cutting force') +
        '. The carbide Vc range comes from the cutting speed table on this page. Feed, finishing depth, entering angle, machine efficiency and non-cutting times are demo values; in practice they come from the tool maker and the machine.')
    h = ('<div id="mch-example" class="mch-sec"><div class="dg-col"><div class="machine-card" data-fig="ex">'
         '<div class="mc-title" style="color:var(--orange)">' + T('דוגמה פתורה: פין מחריטה, מהחומר ועד זמן המחזור', 'Worked example: a turned pin, from material to cycle time') + '</div>'
         '<p class="dg-p">' + T('חלק אחד, שני מעברים (חספוס וגימור), וכל צעד עם הנוסחה, המספרים והתוצאה. אפשר לשנות את הנתונים והחישוב מתעדכן.', 'One part, two passes (roughing and finishing), each step with the formula, the numbers and the result. Change the inputs and the calculation updates.') + '</p>'
         '<div class="ex-in"><label>' + T('חומר', 'Material') + '<select data-ex="mat">' + ''.join('<option value="%s">%s</option>' % m for m in mats) + '</select></label>'
         '<label>' + T('קוטר גלם D₀ (מ"מ)', 'Stock diameter D₀ (mm)') + '<input data-ex="d0" type="number" value="50" step="1" min="5" inputmode="decimal"></label>'
         '<label>' + T('קוטר סופי D₁ (מ"מ)', 'Final diameter D₁ (mm)') + '<input data-ex="d1" type="number" value="46" step="0.5" min="2" inputmode="decimal"></label>'
         '<label>' + T('אורך חריטה (מ"מ)', 'Turned length (mm)') + '<input data-ex="l" type="number" value="120" step="1" min="1" inputmode="decimal"></label></div>'
         '<div data-ex="out" aria-live="polite"><noscript>' + T('החישוב דורש JavaScript.', 'The calculation needs JavaScript.') + '</noscript></div>'
         '<div class="dg-src">' + src + '</div></div></div></div>')
    return h


CSS = '''<style>
.dg-col{display:grid;gap:14px;max-width:720px;margin:0 auto}
.dg{display:block;width:100%;max-width:620px;height:auto;margin:6px auto 4px;font-family:inherit;direction:ltr}
.dg text{fill:var(--text)}.dg .dg-ax{font-size:11px;fill:var(--muted)}
.dg-mini text{fill:var(--text)}.dg-mini .dg-ax{fill:var(--muted)}.dg-mini .dg-name{fill:var(--orange);font-weight:800}.dg-mini .dg-lab{font-weight:600}.dg-mini .dg-lab.dark{fill:#10161d}.dg .dg-lab{font-size:11px;font-weight:600}
.dg .dg-reg{font-size:12.5px;font-weight:700;fill:var(--blue)}.dg .dg-reg.small{font-size:11px}.dg .dg-name{font-size:12px;font-weight:800;fill:var(--orange)}
.dg .dg-reg.dark,.dg .dg-lab.dark{fill:#10161d}.dg .dg-reg.bad{fill:var(--red)}
.dg .dg-note{font-size:10.5px;fill:var(--muted);font-style:italic}
.dg-grid{stroke:var(--border);stroke-width:.6;opacity:.6}.dg-frame{fill:none;stroke:var(--muted);stroke-width:1}
.dg-ln{fill:none;stroke:var(--text);stroke-width:2;stroke-linejoin:round}.dg-ln.thin{stroke-width:1.2}
.dg-dash{stroke:var(--muted);stroke-width:1;stroke-dasharray:4 3}.dg-pt{fill:var(--orange)}
.dg-ht{fill:none;stroke-width:2.2;stroke-dasharray:7 4}.dg-an{stroke:var(--red)}.dg-no{stroke:var(--green)}
.dg-cool{fill:none;stroke:var(--muted);stroke-width:1.6;opacity:.35;stroke-dasharray:5 3;transition:opacity .2s}
.dg-cool.on{opacity:1;stroke-width:2.6;stroke-dasharray:none;stroke:var(--orange)}
.dg-bar{fill:var(--surface);stroke:var(--text);stroke-width:1.5}.dg-fix{fill:var(--muted)}.dg-tick{stroke:var(--muted)}
.dg-jet{stroke:var(--blue);stroke-width:2;stroke-linecap:round}
.dg-j1{fill:none;stroke:var(--red);stroke-width:2.4}.dg-j2{fill:none;stroke:var(--blue);stroke-width:2.4}.dg .j1{fill:var(--red)}.dg .j2{fill:var(--blue)}
.dg-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;color:var(--muted);margin:4px 0 6px}
.dg-leg i{display:inline-block;width:22px;height:0;border-top:2.5px dashed;vertical-align:middle;margin-inline-end:5px}
.dg-src{font-size:11px;color:var(--muted);line-height:1.7;margin-top:8px;border-top:1px solid var(--border);padding-top:6px}.dg-src a{color:var(--blue)}
.dg-btns{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.dg-btn{padding:6px 12px;border:1px solid var(--border);border-radius:16px;background:var(--surface);color:var(--text);font:600 12px inherit;font-family:inherit;cursor:pointer;min-height:32px}
.dg-btn[aria-pressed="true"]{border-color:var(--orange);box-shadow:inset 0 0 0 1px var(--orange)}
.dg-out{font-size:13px;line-height:1.7;background:var(--surface);border-radius:8px;padding:8px 12px;min-height:3em}
.dg-p{font-size:13px;line-height:1.8;color:var(--muted);margin:0 0 6px}.dg-p b{color:var(--text)}
.m-work{fill:var(--surface);stroke:var(--muted);stroke-width:1.2}.m-old{stroke:var(--muted);stroke-width:1;stroke-dasharray:4 3}
.m-tool{fill:#8b98a9;stroke:var(--text);stroke-width:1.4}.m-tool2{fill:#b8c2cf;stroke:var(--text);stroke-width:1.2}.m-tool3{fill:#6e7b8c;stroke:var(--text);stroke-width:1.2}
.m-chip{fill:var(--orange);stroke:var(--text);stroke-width:1;opacity:.9}.m-shear{stroke:var(--red);stroke-width:2.2;stroke-dasharray:5 3}
.m-ref{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3}.m-ang{fill:none;stroke:var(--blue);stroke-width:1.6}
.m-dim{stroke:var(--text);stroke-width:1.2}.m-lead{stroke:var(--muted);stroke-width:1}
.m-arrow{fill:none;stroke:var(--blue);stroke-width:2}.m-arrowhead{fill:var(--blue)}
.m-vb{fill:var(--orange);opacity:.75}.m-crater{fill:#3d2a14;opacity:.55;stroke:var(--orange)}.m-notch{fill:var(--red)}.m-chipping{fill:var(--card);stroke:var(--red);stroke-width:1.2}
.m-bue{fill:var(--red);opacity:.85}.m-curve{fill:none;stroke:var(--orange);stroke-width:2.6}.m-lim{stroke:var(--red);stroke-width:1.6;stroke-dasharray:7 4}
.m-stable{fill:var(--green);opacity:.16}.m-lobe{fill:none;stroke:var(--text);stroke-width:2}.m-bad{fill:var(--red)}.m-good{fill:var(--green)}
.m-feedmark{stroke:var(--muted);stroke-width:1}.m-chatmark{fill:none;stroke:var(--muted);stroke-width:1.2}
.dg-mini{display:block;width:100%;max-width:150px;height:auto;margin:0 auto 4px}
.ct-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:8px}
.ct{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:8px;font-size:12px;line-height:1.6;color:var(--muted)}.ct b{display:block;color:var(--text);font-size:13px;margin-bottom:2px}
.ex-in{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:8px 0 10px}
.ex-in label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--muted)}
.ex-in input,.ex-in select{font:inherit;font-size:14px;padding:6px 8px;border-radius:6px;border:1px solid var(--border);background:var(--surface);color:var(--text);min-width:0}
.ex-step{border-inline-start:3px solid var(--orange);padding:6px 10px;margin:8px 0;background:var(--surface);border-radius:0 6px 6px 0}
.ex-step h4{margin:0 0 4px;font-size:13.5px;color:var(--text)}.ex-step p{margin:0;font-size:12.5px;color:var(--muted);line-height:1.7}
.ex-fl{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;margin:3px 0}.ex-lb{font-size:12px;color:var(--muted);min-width:3.5em}
.ex-f{display:block;direction:ltr;text-align:left;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px;color:var(--text);white-space:pre-wrap;word-break:break-word}
.ex-t{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:4px}.ex-t th,.ex-t td{border:1px solid var(--border);padding:5px 6px;text-align:center}
.ex-t th{background:var(--card);color:var(--muted);font-weight:600}.ex-t td.k{text-align:start;color:var(--muted)}
.ex-res{font-size:15px;font-weight:800;color:var(--orange)}.ex-demo{font-size:11px;color:var(--muted)}
html.light-mode .m-crater{fill:#a5672a}
@media (prefers-reduced-motion:reduce){.dg-cool{transition:none}}
</style>'''


def put(path, name, content, anchor, before=True):
    """Write content between markers; first time, insert it before/after the anchor (which must occur once)."""
    s = open(path, encoding='utf8').read()
    a_, b_ = '<!--figs:%s-->' % name, '<!--/figs:%s-->' % name
    block = a_ + content + b_
    if a_ in s:
        i, j = s.index(a_), s.index(b_) + len(b_)
        s = s[:i] + block + s[j:]
    else:
        assert s.count(anchor) == 1, (path, name, s.count(anchor))
        i = s.index(anchor)
        s = s[:i] + block + s[i:] if before else s[:i + len(anchor)] + block + s[i + len(anchor):]
    open(path, 'w', encoding='utf8').write(s)


def main():
    global LANG
    for LANG in ('he', 'en'):
        p = '' if LANG == 'he' else 'en/'
        heat_btn = '<button class="ht-tab" onclick="show_ht(\'diag\',this)">&#128200; %s</button>' % T('דיאגרמות', 'Diagrams')
        mch_btn = ('<button class="mch-tab" onclick="showMch(\'pics\',this)">🖼️ %s</button><button class="mch-tab" onclick="showMch(\'example\',this)">🧮 %s</button>'
                   % (T('שבב, בלאי ורטט', 'Chip, wear & chatter'), T('דוגמה פתורה', 'Worked example')))
        for path in (p + 'heat.html', p + 'data/heat.html'):
            path = os.path.join(ROOT, path)
            put(path, 'ht-btn', heat_btn, '<button class="ht-tab" onclick="show_ht(\'compare\',this)">')
            put(path, 'ht-diag', CSS + heat_tab(), '<div id="ht-anneal" class="ht-sec')
        for path in (p + 'machining.html', p + 'data/machining.html'):
            path = os.path.join(ROOT, path)
            put(path, 'mch-btn', mch_btn, '<button class="mch-tab" onclick="showMch(\'tools\',this)">')
            put(path, 'mch-tabs', CSS + mch_pics_tab() + mch_example_tab(), '<div id="mch-vc"')
        import importlib.util as _u
        _spec = _u.spec_from_file_location('batch2', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch2.py'))
        b2 = _u.module_from_spec(_spec); _spec.loader.exec_module(b2); b2.B = sys.modules[__name__]
        _spec3 = _u.spec_from_file_location('batch3', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch3.py'))
        b3 = _u.module_from_spec(_spec3); _spec3.loader.exec_module(b3); b3.B = sys.modules[__name__]
        _spec4 = _u.spec_from_file_location('batch4', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch4.py'))
        b4 = _u.module_from_spec(_spec4); _spec4.loader.exec_module(b4); b4.B = sys.modules[__name__]
        _spec5 = _u.spec_from_file_location('batch5', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch5.py'))
        b5 = _u.module_from_spec(_spec5); _spec5.loader.exec_module(b5); b5.B = sys.modules[__name__]
        _spec6 = _u.spec_from_file_location('batch6', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch6.py'))
        b6 = _u.module_from_spec(_spec6); _spec6.loader.exec_module(b6); b6.B = sys.modules[__name__]
        _spec7 = _u.spec_from_file_location('batch7', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch7.py'))
        b7 = _u.module_from_spec(_spec7); _spec7.loader.exec_module(b7); b7.B = sys.modules[__name__]
        _spec8 = _u.spec_from_file_location('batch8', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch8.py'))
        b8 = _u.module_from_spec(_spec8); _spec8.loader.exec_module(b8); b8.B = sys.modules[__name__]
        _spec9 = _u.spec_from_file_location('batch9', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch9.py'))
        b9 = _u.module_from_spec(_spec9); _spec9.loader.exec_module(b9); b9.B = sys.modules[__name__]
        _spec10 = _u.spec_from_file_location('batch10', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch10.py'))
        b10 = _u.module_from_spec(_spec10); _spec10.loader.exec_module(b10); b10.B = sys.modules[__name__]
        _spec11 = _u.spec_from_file_location('batch11', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch11.py'))
        b11 = _u.module_from_spec(_spec11); _spec11.loader.exec_module(b11); b11.B = sys.modules[__name__]
        _spec13 = _u.spec_from_file_location('batch13', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch13.py'))
        b13 = _u.module_from_spec(_spec13); _spec13.loader.exec_module(b13); b13.B = sys.modules[__name__]
        _spec12 = _u.spec_from_file_location('batch12', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch12.py'))
        b12 = _u.module_from_spec(_spec12); _spec12.loader.exec_module(b12); b12.B = sys.modules[__name__]
        _spec14 = _u.spec_from_file_location('batch14', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch14.py'))
        b14 = _u.module_from_spec(_spec14); _spec14.loader.exec_module(b14); b14.B = sys.modules[__name__]
        _spec15 = _u.spec_from_file_location('batch15', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch15.py'))
        b15 = _u.module_from_spec(_spec15); _spec15.loader.exec_module(b15); b15.B = sys.modules[__name__]
        _spec16 = _u.spec_from_file_location('batch16', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch16.py'))
        b16 = _u.module_from_spec(_spec16); _spec16.loader.exec_module(b16); b16.B = sys.modules[__name__]
        _spec17 = _u.spec_from_file_location('batch17', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch17.py'))
        b17 = _u.module_from_spec(_spec17); _spec17.loader.exec_module(b17); b17.B = sys.modules[__name__]
        _spec18 = _u.spec_from_file_location('batch18', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch18.py'))
        b18 = _u.module_from_spec(_spec18); _spec18.loader.exec_module(b18); b18.B = sys.modules[__name__]
        _spec19 = _u.spec_from_file_location('batch19', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch19.py'))
        b19 = _u.module_from_spec(_spec19); _spec19.loader.exec_module(b19); b19.B = sys.modules[__name__]
        _spec20 = _u.spec_from_file_location('batch20', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch20.py'))
        b20 = _u.module_from_spec(_spec20); _spec20.loader.exec_module(b20); b20.B = sys.modules[__name__]
        _spec21 = _u.spec_from_file_location('batch21', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch21.py'))
        b21 = _u.module_from_spec(_spec21); _spec21.loader.exec_module(b21); b21.B = sys.modules[__name__]
        _spec22 = _u.spec_from_file_location('batch22', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch22.py'))
        b22 = _u.module_from_spec(_spec22); _spec22.loader.exec_module(b22); b22.B = sys.modules[__name__]
        global TOL_EXTRA_FIGS
        TOL_EXTRA_FIGS = b22.tol_extra_figs   # batch 22 cards inside batch 2's tolerance tab
        _spec23 = _u.spec_from_file_location('batch23', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch23.py'))
        b23 = _u.module_from_spec(_spec23); _spec23.loader.exec_module(b23); b23.B = sys.modules[__name__]
        global SRF_EXTRA_FIGS
        SRF_EXTRA_FIGS = b23.srf_extra_figs   # batch 23 cards inside batch 2's surface tab
        _spec24 = _u.spec_from_file_location('batch24', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch24.py'))
        b24 = _u.module_from_spec(_spec24); _spec24.loader.exec_module(b24); b24.B = sys.modules[__name__]
        global PRS_EXTRA_FIGS
        PRS_EXTRA_FIGS = b24.prs_extra_figs   # batch 24 cards inside batch 7's pressure tab
        _spec25 = _u.spec_from_file_location('batch25', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch25.py'))
        b25 = _u.module_from_spec(_spec25); _spec25.loader.exec_module(b25); b25.B = sys.modules[__name__]
        global MCH_EXTRA_FIGS2
        MCH_EXTRA_FIGS2 = b25.mch_extra_figs2   # batch 25 cards inside batch 4's machining tab
        _spec26 = _u.spec_from_file_location('batch26', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch26.py'))
        b26 = _u.module_from_spec(_spec26); _spec26.loader.exec_module(b26); b26.B = sys.modules[__name__]
        global INS_EXTRA_FIGS
        INS_EXTRA_FIGS = b26.ins_extra_figs   # batch 26 LVDT inside batch 7's inspection tab
        _spec27 = _u.spec_from_file_location('batch27', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch27.py'))
        b27 = _u.module_from_spec(_spec27); _spec27.loader.exec_module(b27); b27.B = sys.modules[__name__]
        _spec28 = _u.spec_from_file_location('batch28', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch28.py'))
        b28 = _u.module_from_spec(_spec28); _spec28.loader.exec_module(b28); b28.B = sys.modules[__name__]
        _spec29 = _u.spec_from_file_location('batch29', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'batch29.py'))
        b29 = _u.module_from_spec(_spec29); _spec29.loader.exec_module(b29); b29.B = sys.modules[__name__]
        global GD_EXTRA_FIGS2
        GD_EXTRA_FIGS2 = b29.gd_extra_figs2   # batch 29 cards inside batch 3's GD&T tab
        global HY_EXTRA_FIGS
        HY_EXTRA_FIGS = b21.hy_extra_figs   # batch 21 cards inside batch 5's hydraulics tab
        global MFG_EXTRA_FIGS2
        MFG_EXTRA_FIGS2 = b20.mfg_extra_figs2   # batch 20 cards inside batch 4's mfgtech tab
        global MFG_EXTRA_FIGS
        MFG_EXTRA_FIGS = b19.mfg_extra_figs   # batch 19 cards inside batch 4's mfgtech tab
        global THR_EXTRA_FIGS, THR_EXTRA_EX
        THR_EXTRA_FIGS = b17.thr_extra_figs   # batch 17 cards inside batch 2's threads tab
        THR_EXTRA_EX = b17.thr_extra_ex
        global GD_EXTRA_FIGS, GD_EXTRA_EX
        GD_EXTRA_FIGS = b15.gd_extra_figs   # batch 15 cards inside batch 3's GD&T tab
        GD_EXTRA_EX = b15.gd_extra_ex
        global MCH_EXTRA_FIGS, MCH_EXTRA_EX
        MCH_EXTRA_FIGS = b14.mch_extra_figs   # batch 14 cards inside batch 4's machining tab
        MCH_EXTRA_EX = b14.mch_extra_ex
        global WLD_EXTRA_FIGS, WLD_EXTRA_EX
        WLD_EXTRA_FIGS = b12.wld_extra_figs   # batch 12 cards inside batch 4's welding tab
        WLD_EXTRA_EX = b12.wld_extra_ex
        global FST_EXTRA
        FST_EXTRA = lambda: b8.fst_extra(b6.CSS6 + b7.CSS7)  # batch 8 cards inside batch 3's fasteners tab
        for mod, extra_css in ((b2, b2.CSS2), (b3, b2.CSS2 + b3.CSS3), (b4, b2.CSS2 + b3.CSS3 + b4.CSS4), (b5, b2.CSS2 + b3.CSS3 + b4.CSS4 + b5.CSS5),
                              (b6, b2.CSS2 + b3.CSS3 + b4.CSS4 + b5.CSS5 + b6.CSS6), (b7, b2.CSS2 + b3.CSS3 + b4.CSS4 + b5.CSS5 + b6.CSS6 + b7.CSS7),
                              (b8, b2.CSS2 + b3.CSS3 + b4.CSS4 + b5.CSS5 + b6.CSS6 + b7.CSS7 + b8.CSS8),
                              (b9, b2.CSS2 + b3.CSS3 + b4.CSS4 + b5.CSS5 + b6.CSS6 + b7.CSS7 + b9.CSS9),
                              (b10, b2.CSS2 + b3.CSS3 + b4.CSS4 + b5.CSS5 + b6.CSS6 + b7.CSS7 + b10.CSS10),
                              (b11, b11.CSS11), (b13, b13.CSS13), (b14, b14.CSS14), (b16, b16.CSS16), (b18, b18.CSS18), (b26, ''), (b27, ''), (b28, '')):
            for page, btn_anchor, sec_anchor, key, btn, build in mod.pages():
                for path in (p + page + '.html', p + 'data/' + page + '.html'):
                    path = os.path.join(ROOT, path)
                    if not os.path.exists(path):
                        continue
                    put(path, key + '-btn', btn(), btn_anchor)
                    put(path, key + '-figs', CSS + extra_css + b2.bidi_he(build()), sec_anchor)
        print(LANG, 'ok')


if __name__ == '__main__':
    main()
