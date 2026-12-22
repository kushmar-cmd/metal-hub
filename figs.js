/* Buttons and live calculations for the drawings built by .github/tools/figs/build-figs.py.
   Event delegation and no inline scripts, so the same code also works when a section is loaded later
   (the lazy-loaded copies under data/ that the old one-page home app inserts with innerHTML).
   - TTT diagram (heat.html, tab "diag"): the cooling-rate buttons highlight a curve and explain the result.
   - Worked turning example (machining.html, tab "example"): recalculates on every input.
   - Threads tap drill, Ø40 fit, stack-up and surface roughness examples (threads/tol/surface, tab "figs").
   - Bolt preload/torque, hole position at MMC, sine bar and three-wire examples (fasteners/gdt/inspection, tab "figs").
   - Chip thinning, heat input, carbon equivalent and bend allowance examples (machining tab "geom", welding/mfgtech tab "figs").
   - Bearing check, regreasing, PV, Hertz; Pascal, line velocity, pneumatic cylinder; Mohr, bar, thermal, cantilever frequency
     examples (bearings/hydraulics/stress, tab "figs").
   - Pareto, 2² DOE (fmea); Cp/Cpk, DPMO, acceptance sampling (inspection "qfigs"); case depth (heat); WFT/coverage, Faraday
     (coatings); galvanic pair, PREN, corrosion rate and allowance (corrosion) - batch 6.
   - Preheat by EN 1011-2 method B (welding tab "figs") - batch 12.
   - Tensile test, hardness, thermal expansion and heat flux, mass from density (metallurgy tab "figs") - batch 13.
   Formulas: Sandvik Coromant turning formulas and specific cutting force; kc1/mc from the Sandvik table
   quoted on Wikipedia "Cutting force (machining)". Vc ranges: the carbide turning column of the site's table. */
(function () {
  var EN = document.documentElement.lang === 'en' || /^\/en\//.test(location.pathname);
  var LRI = '\u2066', PDI = '\u2069';
  function L(s) { return EN ? String(s) : LRI + s + PDI; }
  function T(he, en) { return EN ? en : he; }

  /* ---------- TTT cooling buttons ---------- */
  var COOL = {
    w: [T('כיבוי במים', 'Water quench'), T('הקירור מהיר מספיק כדי לעבור משמאל לאף של עקומת ההתחלה, והאוסטניט הופך למרטנזיט מתחת ל-Ms: מבנה קשה ושביר, ואחריו חייבים הרפיה.',
      'Cooling is fast enough to pass left of the nose of the start curve, and the austenite turns to martensite below Ms: hard and brittle, so tempering must follow.')],
    o: [T('כיבוי בשמן', 'Oil quench'), T('בפלדת פחמן אאוטקטואידית העקומה נוגעת באף: חלק מהאוסטניט הופך לפרליט דק והשאר למרטנזיט. פלדות מסוגסגות מזיזות את האף ימינה, ולכן מתקשות גם בשמן.',
      'In a plain eutectoid steel the curve touches the nose: some austenite turns to fine pearlite and the rest to martensite. Alloy steels move the nose to the right, so they harden in oil too.')],
    a: [T('קירור באוויר (נרמול)', 'Air cooling (normalizing)'), T('העקומה חוצה את אזור הפרליט בטמפרטורה בינונית: פרליט דק, חזק וקשה יותר מאחרי ריכוך.',
      'The curve crosses the pearlite region at a middle temperature: fine pearlite, stronger and harder than after annealing.')],
    fu: [T('קירור בתנור (ריכוך מלא)', 'Furnace cooling (full annealing)'), T('הקירור האיטי חוצה את העקומות קרוב ל-A1: פרליט גס, המבנה הרך ביותר, נוח לעיבוד שבבי.',
      'The slow cooling crosses the curves close to A1: coarse pearlite, the softest structure, easy to machine.')]
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-fig="ttt"] .dg-btn') : null;
    if (!b) { return; }
    var box = b.closest('.machine-card'), k = b.getAttribute('data-c');
    box.querySelectorAll('.dg-btn').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    box.querySelectorAll('.dg-cool').forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-c') === k); });
    var out = box.querySelector('[data-fig="ttt-out"]');
    if (out && COOL[k]) { out.innerHTML = '<b>' + COOL[k][0] + ':</b> ' + COOL[k][1]; }
  });

  /* ---------- worked turning example ---------- */
  var MATS = {
    s235: { name: T('S235, פלדת פחמן', 'S235, carbon steel'), kc1: 1500, mc: 0.25, vlo: 200, vhi: 330 },
    ss304: { name: T('נירוסטה 304/316', 'Stainless 304/316'), kc1: 2800, mc: 0.21, vlo: 130, vhi: 220 }
  };
  function r(x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function fl(lb, f) { return '<div class="ex-fl">' + (lb ? '<span class="ex-lb">' + lb + '</span>' : '') + '<span class="ex-f">' + f + '</span></div>'; }
  function calc(card) {
    var q = function (k) { return card.querySelector('[data-ex="' + k + '"]'); };
    var m = MATS[q('mat').value], D0 = +q('d0').value, D1 = +q('d1').value, Lc = +q('l').value, out = q('out');
    if (!(D0 > D1 && D1 > 0 && Lc > 0)) { out.innerHTML = '<p class="dg-p">' + T('קוטר הגלם צריך להיות גדול מהקוטר הסופי, וכל הערכים חיוביים.', 'The stock diameter must be larger than the final diameter, and all values positive.') + '</p>'; return; }
    var la = 2, kr = 95, eta = 0.8, tLoad = 30, tRapid = 10, tTool = 5, fin = 0.5;      // demo values
    var stock = (D0 - D1) / 2, finAp = Math.min(fin, stock), roughTot = Math.max(stock - fin, 0);
    var np = roughTot > 0 ? Math.ceil(roughTot / 3) : 0, apR = np ? roughTot / np : 0;
    var lm = Lc + la, sk = Math.sin(kr * Math.PI / 180);
    function op(vc, ap, fn, Dm) {
      var n = vc * 1000 / (Math.PI * Dm), hm = fn * sk, kc = m.kc1 * Math.pow(hm, -m.mc);
      var Pc = vc * ap * fn * kc / 60000;
      return { vc: vc, ap: ap, fn: fn, Dm: Dm, n: n, hm: hm, kc: kc, Q: vc * ap * fn, Pc: Pc, Pm: Pc / eta, Tc: lm / (fn * n) };
    }
    var vR = (m.vlo + m.vhi) / 2, vF = m.vhi, R = [], Dcur = D0, i;
    for (i = 0; i < np; i++) { Dcur -= 2 * apR; R.push(op(vR, apR, 0.25, Dcur)); }
    var F = op(vF, finAp, 0.10, D1), a = R[0] || F;
    var cut = R.reduce(function (s, o) { return s + o.Tc; }, 0) + F.Tc;
    var tools = R.length ? 2 : 1, non = tLoad + tRapid + tTool * tools, cyc = cut * 60 + non;
    var maxPm = Math.max.apply(null, R.map(function (o) { return o.Pm; }).concat([F.Pm]));
    var passes = np > 1 ? T('מעברים', 'passes') : T('מעבר', 'pass');
    var h = '';
    h += '<div class="ex-step"><h4>' + T('1. החלק והחומר', '1. Part and material') + '</h4><p>' + m.name + '. ' +
      T('גלם ' + L('Ø' + r(D0, 1)) + ' לקוטר ' + L('Ø' + r(D1, 1)) + ' באורך ' + L(r(Lc, 0)) + ' מ"מ. הסרה רדיאלית: ' + L(r(stock, 2)) + ' מ"מ, מהם ' + L(r(finAp, 2)) + ' לגימור' + (np ? ' ו-' + L(r(roughTot, 2)) + ' לחספוס ב-' + np + ' ' + passes : '') + '.',
        'Stock Ø' + r(D0, 1) + ' to Ø' + r(D1, 1) + ', ' + r(Lc, 0) + ' mm long. Radial stock: ' + r(stock, 2) + ' mm, of which ' + r(finAp, 2) + ' for finishing' + (np ? ' and ' + r(roughTot, 2) + ' for roughing in ' + np + ' ' + passes : '') + '.') + '</p></div>';
    h += '<div class="ex-step"><h4>' + T('2. מהירות חיתוך Vc', '2. Cutting speed Vc') + '</h4><p>' +
      T('לקרביד בחומר הזה הטבלה נותנת ' + L(m.vlo + '–' + m.vhi) + ' מ\'/דקה. לחספוס לוקחים את האמצע (' + L(r(vR, 0)) + '), לגימור את הקצה העליון (' + L(r(vF, 0)) + ').',
        'For carbide in this material the table gives ' + m.vlo + '–' + m.vhi + ' m/min. Roughing takes the middle (' + r(vR, 0) + '), finishing the top (' + r(vF, 0) + ').') + '</p></div>';
    var rough = T('חספוס', 'Roughing'), finish = T('גימור', 'Finishing');
    h += '<div class="ex-step"><h4>' + T('3. סל"ד', '3. Spindle speed') + '</h4>' + fl('', 'n = Vc·1000 / (π·Dm)') +
      (R.length ? fl(rough, r(a.vc, 0) + '·1000 / (π·' + r(a.Dm, 1) + ') = ' + r(a.n, 0) + ' rpm') : '') +
      fl(finish, r(F.vc, 0) + '·1000 / (π·' + r(F.Dm, 1) + ') = ' + r(F.n, 0) + ' rpm') + '<p>' + T('Dm הוא הקוטר אחרי המעבר.', 'Dm is the diameter after the pass.') + '</p></div>';
    h += '<div class="ex-step"><h4>' + T('4. הזנה ועומק', '4. Feed and depth') + '</h4><p>' +
      T('חספוס: הזנה ' + L('0.25') + ' מ"מ לסיבוב. גימור: ' + L('0.10') + ' מ"מ לסיבוב (ערכי הדגמה). זווית כניסה κr = ' + L(kr + '°') + '.',
        'Roughing: feed 0.25 mm/rev. Finishing: 0.10 mm/rev (demo values). Entering angle κr = ' + kr + '°.') + '</p></div>';
    h += '<div class="ex-step"><h4>' + T('5. עובי שבב ולחץ חיתוך', '5. Chip thickness and specific cutting force') + '</h4>' + fl('', 'hm = fn·sin κr') +
      fl('', 'kc = kc1·hm^−mc   (kc1 = ' + m.kc1 + ' N/mm², mc = ' + m.mc + ')') +
      (R.length ? fl(rough, 'hm = ' + r(a.hm, 3) + ' mm → kc = ' + r(a.kc, 0) + ' N/mm²') : '') +
      fl(finish, 'hm = ' + r(F.hm, 3) + ' mm → kc = ' + r(F.kc, 0) + ' N/mm²') +
      '<p>' + T('שבב דק יותר דורש לחץ גבוה יותר לכל מ"מ², ולכן kc בגימור גבוה יותר.', 'A thinner chip needs more force per mm², so kc is higher when finishing.') + '</p></div>';
    function row(k, fn) { return '<tr><td class="k">' + k + '</td>' + (R.length ? '<td>' + fn(a) + '</td>' : '') + '<td>' + fn(F) + '</td></tr>'; }
    var head = '<tr><th></th>' + (R.length ? '<th>' + rough + (np > 1 ? T(' (מעבר 1 מתוך ' + np + ')', ' (pass 1 of ' + np + ')') : '') + '</th>' : '') + '<th>' + finish + '</th></tr>';
    h += '<div class="ex-step"><h4>' + T('6–8. נפח שבבים, הספק וזמן חיתוך', '6–8. Metal removal, power and cutting time') + '</h4>' +
      fl(T('נפח', 'Removal'), 'Q = Vc·ap·fn   [cm³/min]') + fl(T('הספק', 'Power'), 'Pc = Vc·ap·fn·kc / (60·10³)   [kW]') + fl(T('זמן', 'Time'), 'Tc = lm / (fn·n)   [min]') +
      '<p>' + T('lm הוא אורך החריטה ועוד ' + L(la) + ' מ"מ גישה: ' + L(r(lm, 0)) + ' מ"מ.', 'lm is the turned length plus ' + la + ' mm approach: ' + r(lm, 0) + ' mm.') + '</p>' +
      '<table class="ex-t">' + head + row(T('עומק ap (מ"מ)', 'Depth ap (mm)'), function (o) { return r(o.ap, 2); }) +
      row(T('Q (סמ"ק לדקה)', 'Q (cm³/min)'), function (o) { return r(o.Q, 1); }) + row(T('Pc (קו"ט)', 'Pc (kW)'), function (o) { return r(o.Pc, 2); }) +
      row(T('הספק במנוע, נצילות ' + L('80%') + ' (קו"ט)', 'Motor power at 80% efficiency (kW)'), function (o) { return r(o.Pm, 2); }) +
      row(T('זמן חיתוך (שניות)', 'Cutting time (s)'), function (o) { return r(o.Tc * 60, 1); }) + '</table></div>';
    h += '<div class="ex-step"><h4>' + T('9. זמן מחזור', '9. Cycle time') + '</h4>' +
      fl(T('חיתוך', 'Cutting'), (R.length ? R.length + '×' + r(a.Tc * 60, 1) + ' + ' : '') + r(F.Tc * 60, 1) + ' = ' + r(cut * 60, 1) + ' s') +
      fl(T('בלי חיתוך', 'Non-cutting'), tLoad + ' + ' + tRapid + ' + ' + tools + '×' + tTool + ' = ' + non + ' s') +
      '<p>' + T('טעינה ' + L(tLoad + ' s') + ', תנועות מהירות ' + L(tRapid + ' s') + ', החלפת כלי ' + L(tTool + ' s') + ' לכל כלי (ערכי הדגמה).', 'Loading ' + tLoad + ' s, rapid moves ' + tRapid + ' s, tool change ' + tTool + ' s per tool (demo values).') + '</p>' +
      '<p class="ex-res">' + T('זמן מחזור ≈ ' + L(r(cyc, 0) + ' s') + ' (' + L(r(cyc / 60, 2)) + ' דקות)', 'Cycle time ≈ ' + r(cyc, 0) + ' s (' + r(cyc / 60, 2) + ' min)') + '</p>' +
      '<p class="ex-demo">' + T('ההספק הגבוה ביותר: ' + L(r(maxPm, 2)) + ' קו"ט במנוע. בודקים שהוא קטן מהספק הציר של המחרטה.', 'Highest power: ' + r(maxPm, 2) + ' kW at the motor. Check that it is below the lathe\'s spindle power.') + '</p></div>';
    out.innerHTML = h;
  }
  document.addEventListener('input', function (e) {
    var c = e.target.closest ? e.target.closest('[data-fig="ex"]') : null;
    if (c) { calc(c); }
  });
  document.addEventListener('change', function (e) {
    var c = e.target.closest ? e.target.closest('[data-fig="ex"]') : null;
    if (c) { calc(c); }
  });
  /* ---------- batch 2: threads, fits, stack-up, surface ---------- */
  function num(card, k) { var el = card.querySelector('[data-ex="' + k + '"]'); return el && el.value !== '' ? +el.value : NaN; }
  function bad(out, he, en) { out.innerHTML = '<p class="dg-p">' + T(he, en) + '</p>'; }
  var CALC = {};
  CALC['thr-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), D = num(c, 'd'), tpi = num(c, 'tpi'), P = tpi > 0 ? 25.4 / tpi : num(c, 'p'), n = Math.max(1, Math.round(num(c, 'n') || 1));
    if (!(D > 0 && P > 0 && P < D)) { bad(out, 'צריך קוטר וצעד חיוביים, והצעד קטן מהקוטר.', 'Enter a positive diameter and pitch, the pitch smaller than the diameter.'); return; }
    var drill = D - P, minor = D - 1.0825 * P, depth = 0.54125 * P, lead = n * P;
    out.innerHTML =
      (tpi > 0 ? '<div class="ex-step"><h4>' + T('1. צעד מתוך TPI', '1. Pitch from TPI') + '</h4>' + fl('', 'P = 25.4 / ' + r(tpi, 0) + ' = ' + r(P, 4) + ' mm') + '</div>' : '') +
      '<div class="ex-step"><h4>' + T('קוטר קידוח מקורב', 'Approximate tap drill') + '</h4>' + fl('', 'D − P = ' + r(D, 2) + ' − ' + r(P, 3) + ' = ' + r(drill, 2) + ' mm') + '</div>' +
      '<div class="ex-step"><h4>' + T('קוטר ליבה בסיסי ועומק שן', 'Basic minor diameter and thread depth') + '</h4>' + fl('', 'D − 1.0825·P = ' + r(minor, 3) + ' mm') + fl('', '0.54125·P = ' + r(depth, 3) + ' mm') +
      '<p>' + T('הקידוח המקורב גדול מקוטר הליבה הבסיסי, כך שהמברז לא חותך את מלוא עומק השן. זה מקל על ההברזה ומשאיר חוזק מספיק.', 'The approximate drill is larger than the basic minor diameter, so the tap does not cut the full thread depth: easier tapping, enough strength.') + '</p></div>' +
      '<div class="ex-step"><h4>' + T('הליכה', 'Lead') + '</h4>' + fl('', 'L = n·P = ' + n + '·' + r(P, 3) + ' = ' + r(lead, 3) + ' mm/rev') + '</div>';
  };
  var FITS = { H7: [25, 0], g6: [-9, -25], h6: [0, -16], k6: [18, 2], p6: [42, 26] };
  CALC['fit-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), k = c.querySelector('[data-ex="fit"]').value, H = FITS.H7, S = FITS[k], D = 40;
    var hU = D + H[0] / 1000, hL = D + H[1] / 1000, sU = D + S[0] / 1000, sL = D + S[1] / 1000;
    var cmax = H[0] - S[1], cmin = H[1] - S[0];
    var kind = cmin >= 0 ? T('התאמה חופשית: תמיד יש מרווח', 'clearance fit: always a gap') : (cmax <= 0 ? T('התאמת לחץ: תמיד יש לחץ', 'interference fit: always interference') : T('התאמת מעבר: לפעמים מרווח ולפעמים לחץ', 'transition fit: sometimes a gap, sometimes interference'));
    function um(v) { return (v > 0 ? '+' : '') + v + ' µm'; }
    out.innerHTML =
      '<div class="ex-step"><h4>' + T('גבולות', 'Limits') + '</h4>' + fl(T('חור H7', 'Hole H7'), r(hL, 3) + ' … ' + r(hU, 3) + ' mm') + fl(T('ציר ', 'Shaft ') + k, r(sL, 3) + ' … ' + r(sU, 3) + ' mm') + '</div>' +
      '<div class="ex-step"><h4>' + T('מרווח מרבי ומזערי', 'Maximum and minimum clearance') + '</h4>' + fl(T('מרבי', 'Max'), H[0] + ' − (' + S[1] + ') = ' + um(cmax)) + fl(T('מזערי', 'Min'), H[1] + ' − (' + S[0] + ') = ' + um(cmin)) +
      '<p class="ex-res">' + kind + '</p><p class="ex-demo">' + T('מספר שלילי הוא לחץ (הציר גדול מהחור).', 'A negative number is interference (shaft larger than hole).') + '</p></div>';
  };
  CALC['stack-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), v = {};
    ['l', 'tl', 'a', 'ta', 'b', 'tb', 'c', 'tc'].forEach(function (k) { v[k] = num(c, k); });
    if (Object.keys(v).some(function (k) { return !isFinite(v[k]) || v[k] < 0; })) { bad(out, 'כל הערכים צריכים להיות מספרים חיוביים.', 'All values must be positive numbers.'); return; }
    var g = v.l - v.a - v.b - v.c, wc = v.tl + v.ta + v.tb + v.tc, rss = Math.sqrt(v.tl * v.tl + v.ta * v.ta + v.tb * v.tb + v.tc * v.tc);
    function rng(t) { return r(g - t, 3) + ' … ' + r(g + t, 3) + ' mm'; }
    out.innerHTML =
      '<div class="ex-step"><h4>' + T('מרווח נומינלי', 'Nominal gap') + '</h4>' + fl('', 'L − A − B − C = ' + r(v.l, 2) + ' − ' + r(v.a, 2) + ' − ' + r(v.b, 2) + ' − ' + r(v.c, 2) + ' = ' + r(g, 3) + ' mm') + '</div>' +
      '<div class="ex-step"><h4>' + T('המקרה הגרוע ביותר', 'Worst case') + '</h4>' + fl('', '±(' + [v.tl, v.ta, v.tb, v.tc].map(function (x) { return r(x, 2); }).join(' + ') + ') = ±' + r(wc, 3) + ' mm') + fl(T('טווח', 'Range'), rng(wc)) + '</div>' +
      '<div class="ex-step"><h4>RSS</h4>' + fl('', '±√(' + [v.tl, v.ta, v.tb, v.tc].map(function (x) { return r(x, 2) + '²'; }).join(' + ') + ') = ±' + r(rss, 3) + ' mm') + fl(T('טווח', 'Range'), rng(rss)) +
      '<p class="ex-res">' + (g - wc < 0 ? T('במקרה הגרוע החלקים עלולים לא להיכנס (מרווח שלילי).', 'In the worst case the parts may not fit (negative gap).') : T('גם במקרה הגרוע המרווח חיובי.', 'Even in the worst case the gap stays positive.')) + '</p></div>';
  };
  CALC['srf-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), fz = num(c, 'f'), rr = num(c, 'r'), R = num(c, 'R'), ae = num(c, 'ae');
    if (!(fz > 0 && rr > 0 && R > 0 && ae > 0)) { bad(out, 'כל הערכים צריכים להיות חיוביים.', 'All values must be positive.'); return; }
    var rz = fz * fz / (8 * rr) * 1000;
    var h = ae < 2 * R ? (R - Math.sqrt(R * R - ae * ae / 4)) * 1000 : NaN, hap = ae * ae / (8 * R) * 1000;
    out.innerHTML =
      '<div class="ex-step"><h4>' + T('חריטה: חספוס תיאורטי', 'Turning: theoretical roughness') + '</h4>' + fl('', 'Rz ≈ f² / (8·r) = ' + r(fz, 3) + '² / (8·' + r(rr, 2) + ') = ' + r(rz, 2) + ' µm') +
      '<p>' + T('בפועל החספוס שווה לערך הזה או גדול ממנו. הכפלת ההזנה מכפילה את Rz פי ארבעה.', 'In practice the roughness equals or exceeds this value. Doubling the feed quadruples Rz.') + '</p></div>' +
      '<div class="ex-step"><h4>' + T('כרסום כדורי: גובה גלים', 'Ball-nose milling: scallop height') + '</h4>' +
      (isFinite(h) ? fl('', 'h = R − √(R² − (ae/2)²) = ' + r(h, 2) + ' µm') + fl(T('קירוב', 'Approx.'), 'ae² / (8·R) = ' + r(hap, 2) + ' µm') : '<p>' + T('הצעד גדול מקוטר הכרסומת.', 'The stepover is larger than the ball diameter.') + '</p>') + '</div>';
  };
  /* ---------- batch 3: fasteners, GD&T, inspection ---------- */
  function sel(c, k) { var el = c.querySelector('[data-ex="' + k + '"]'); return el ? el.value : ''; }
  CALC['bolt-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), sz = sel(c, 'size').split('|'), d = +sz[0], P = +sz[1], cls = sel(c, 'cls'), K = +sel(c, 'k'), u = +sel(c, 'use');
    var Sp = cls === '8.8' ? (d <= 16 ? 580 : 600) : (cls === '10.9' ? 830 : 970);
    var As = 0.7854 * Math.pow(d - 0.9382 * P, 2), Fp = As * Sp, Fi = u * Fp, Tq = K * (d / 1000) * Fi;
    out.innerHTML =
      '<div class="ex-step"><h4>' + T('1. שטח מאמץ', '1. Stress area') + '</h4>' + fl('', 'As = 0.7854·(' + d + ' − 0.9382·' + P + ')² = ' + r(As, 1) + ' mm²') + '</div>' +
      '<div class="ex-step"><h4>' + T('2. עומס הוכחה', '2. Proof load') + '</h4>' + fl('', 'Fp = As·Sp = ' + r(As, 1) + '·' + Sp + ' = ' + r(Fp / 1000, 1) + ' kN') + '</div>' +
      '<div class="ex-step"><h4>' + T('3. כוח הידוק מומלץ', '3. Recommended preload') + '</h4>' + fl('', 'Fi = ' + u + '·Fp = ' + r(Fi / 1000, 1) + ' kN') + '</div>' +
      '<div class="ex-step"><h4>' + T('4. מומנט הידוק משוער', '4. Estimated tightening torque') + '</h4>' + fl('', 'T = K·d·Fi = ' + K + '·' + d + 'mm·' + r(Fi / 1000, 1) + 'kN = ' + r(Tq, 0) + ' N·m') +
      '<p class="ex-res">' + T('המומנט רק מעריך את כוח ההידוק. שינוי במקדם החיכוך משנה אותו מאוד.', 'Torque only estimates the preload. A change in friction changes it a lot.') + '</p></div>';
  };
  CALC['gdpos-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), sz = num(c, 'size'), dx = num(c, 'dx'), dy = num(c, 'dy');
    if (!isFinite(sz) || !isFinite(dx) || !isFinite(dy)) { bad(out, 'צריך שלושה מספרים.', 'Enter three numbers.'); return; }
    var lo = 10.0, hi = 10.2, tol = 0.2, pos = 2 * Math.sqrt(dx * dx + dy * dy);
    if (sz < lo || sz > hi) {
      out.innerHTML = '<div class="ex-step"><h4>' + T('קוטר החור', 'Hole size') + '</h4>' + fl('', lo.toFixed(1) + ' … ' + hi.toFixed(1) + ' mm') +
        '<p class="ex-res">' + T('החור מחוץ לסבולת הגודל, והחלק נפסל עוד לפני בדיקת המיקום.', 'The hole is outside its size tolerance, so the part fails before position is checked.') + '</p></div>'; return;
    }
    var bonus = sz - lo, allow = tol + bonus, ok = pos <= allow + 1e-9;
    out.innerHTML =
      '<div class="ex-step"><h4>' + T('1. בונוס', '1. Bonus') + '</h4>' + fl('', r(sz, 3) + ' − ' + lo.toFixed(3) + ' = ' + r(bonus, 3) + ' mm') + '</div>' +
      '<div class="ex-step"><h4>' + T('2. סבולת מיקום מותרת', '2. Allowed position tolerance') + '</h4>' + fl('', '⌀' + tol.toFixed(2) + ' + ' + r(bonus, 3) + ' = ⌀' + r(allow, 3) + ' mm') + '</div>' +
      '<div class="ex-step"><h4>' + T('3. מיקום בפועל', '3. Actual position') + '</h4>' + fl('', '⌀ = 2·√(' + r(dx, 3) + '² + ' + r(dy, 3) + '²) = ⌀' + r(pos, 3) + ' mm') +
      '<p class="ex-res">' + (ok ? T('תקין: המיקום בתוך הסבולת המותרת.', 'Pass: position is within the allowed tolerance.') : T('לא תקין: המיקום חורג מהסבולת המותרת.', 'Fail: position exceeds the allowed tolerance.')) + '</p>' +
      '<p class="ex-demo">' + T('המצב הווירטואלי לא משתנה: ⁦⌀9.8⁩. כך המד הפונקציונלי נשאר אותו פין.', 'The virtual condition does not change: ⌀9.8. That is why the functional gauge stays the same pin.') + '</p></div>';
  };
  /* True Position calculator in the gdt.html position tab */
  CALC['tp-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), feat = sel(c, 'feat'), mod = sel(c, 'mod');
    var lo = num(c, 'lo'), hi = num(c, 'hi'), tol = num(c, 'tol'), sz = num(c, 'size'), dx = num(c, 'dx'), dy = num(c, 'dy');
    if (![lo, hi, tol, sz, dx, dy].every(isFinite) || !(hi > lo) || !(tol >= 0)) { bad(out, 'צריך מידה מינימלית קטנה מהמקסימלית, וסבולת לא שלילית.', 'The minimum size must be below the maximum, and the tolerance not negative.'); return; }
    var hole = feat === 'hole', mmc = hole ? lo : hi, lmc = hole ? hi : lo, pos = 2 * Math.sqrt(dx * dx + dy * dy);
    if (sz < lo - 1e-9 || sz > hi + 1e-9) {
      out.innerHTML = '<div class="ex-step"><h4>' + T('גבולות המידה', 'Size limits') + '</h4>' + fl('', r(lo, 3) + ' … ' + r(hi, 3) + ' mm') +
        '<p class="ex-res">' + T('המידה שנמדדה מחוץ לגבולות, והחלק נפסל עוד לפני בדיקת המיקום.', 'The measured size is outside its limits, so the part fails before position is checked.') + '</p></div>'; return;
    }
    var bonus = mod === 'mmc' ? Math.abs(sz - mmc) : mod === 'lmc' ? Math.abs(lmc - sz) : 0, allow = tol + bonus, ok = pos <= allow + 1e-9;
    var bt = mod === 'rfs' ? T('בלי סימן במסגרת אין בונוס: הסבולת זהה בכל גודל.', 'With no modifier there is no bonus: the tolerance is the same at any size.')
      : fl('', '|' + r(sz, 3) + ' − ' + r(mod === 'mmc' ? mmc : lmc, 3) + '| = ' + r(bonus, 3) + ' mm');
    var vc = mod === 'mmc' ? (hole ? mmc - tol : mmc + tol) : mod === 'lmc' ? (hole ? lmc + tol : lmc - tol) : NaN;
    out.innerHTML =
      '<div class="ex-step"><h4>' + T('1. בונוס', '1. Bonus') + '</h4>' + (mod === 'rfs' ? '<p>' + bt + '</p>' : bt) + '</div>' +
      '<div class="ex-step"><h4>' + T('2. סבולת מיקום מותרת', '2. Allowed position tolerance') + '</h4>' + fl('', '⌀' + r(tol, 3) + ' + ' + r(bonus, 3) + ' = ⌀' + r(allow, 3) + ' mm') + '</div>' +
      '<div class="ex-step"><h4>' + T('3. מיקום בפועל', '3. Actual position') + '</h4>' + fl('', '⌀ = 2·√(' + r(dx, 3) + '² + ' + r(dy, 3) + '²) = ⌀' + r(pos, 3) + ' mm') +
      '<p class="ex-res">' + (ok ? T('תקין: המיקום בתוך הסבולת המותרת.', 'Pass: position is within the allowed tolerance.') : T('לא תקין: המיקום חורג מהסבולת המותרת.', 'Fail: position exceeds the allowed tolerance.')) + '</p>' +
      (isFinite(vc) ? '<p class="ex-demo">' + T('המצב הווירטואלי: ', 'Virtual condition: ') + '⌀' + r(vc, 3) + ' mm</p>' : '') + '</div>';
  };
  CALC['sine-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), L = +sel(c, 'L'), A = num(c, 'ang');
    if (!(A >= 0 && A <= 60)) { bad(out, 'זווית בין 0 ל-60 מעלות.', 'Angle between 0 and 60 degrees.'); return; }
    var Hh = L * Math.sin(A * Math.PI / 180);
    out.innerHTML = '<div class="ex-step"><h4>' + T('גובה הבלוקים', 'Block stack height') + '</h4>' + fl('', 'H = ' + L + '·sin(' + r(A, 2) + '°) = ' + r(Hh, 3) + ' mm') +
      '<p>' + T('את הגובה בונים מבלוקי מדידה: מתחילים בבלוק שמבטל את הספרה האחרונה, וממשיכים כלפי מעלה.', 'Build the height from gauge blocks: start with the block that clears the last digit, then work up.') + '</p></div>';
  };
  CALC['wire-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), d = num(c, 'd'), P = num(c, 'p'), w = num(c, 'w');
    if (!(d > 0 && P > 0 && P < d)) { bad(out, 'צריך קוטר וצעד חיוביים.', 'Enter a positive diameter and pitch.'); return; }
    var best = 0.57735 * P; if (!(w > 0)) w = best;
    var E = d - 0.649519 * P, M = E - 0.866025 * P + 3 * w;
    out.innerHTML =
      '<div class="ex-step"><h4>' + T('1. קוטר החוט', '1. Wire diameter') + '</h4>' + fl(T('מיטבי', 'best'), '0.57735·' + r(P, 3) + ' = ' + r(best, 4) + ' mm') + (Math.abs(w - best) > 1e-9 ? fl(T('בשימוש', 'used'), r(w, 4) + ' mm') : '') + '</div>' +
      '<div class="ex-step"><h4>' + T('2. קוטר פסיעה בסיסי', '2. Basic pitch diameter') + '</h4>' + fl('', 'E = ' + r(d, 3) + ' − 0.649519·' + r(P, 3) + ' = ' + r(E, 4) + ' mm') + '</div>' +
      '<div class="ex-step"><h4>' + T('3. המדידה הצפויה מעל החוטים', '3. Expected reading over wires') + '</h4>' + fl('', 'M = E − 0.866025·P + 3·W = ' + r(M, 4) + ' mm') +
      '<p>' + T('בהברגה אמיתית משווים את ⁦M⁩ שנמדד לגבולות קוטר הפסיעה של הסבולת, ולא לערך הבסיסי.', 'On a real thread, compare the measured M with the pitch-diameter limits of the tolerance class, not the basic value.') + '</p></div>';
  };
  /* ---------- batch 4: machining, welding, manufacturing ---------- */
  CALC['chip-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), D = num(c, 'D'), ae = num(c, 'ae'), kr = +sel(c, 'kr'), hex = num(c, 'hex'), z = num(c, 'z'), vc = num(c, 'vc');
    if (!(D > 0 && ae > 0 && ae <= D && hex > 0 && z >= 1 && vc > 0)) { bad(out, 'צריך ערכים חיוביים, ועומק רדיאלי שלא גדול מהקוטר.', 'Enter positive values, with a radial depth no larger than the diameter.'); return; }
    var rad = ae < D / 2 ? Math.sqrt(1 - Math.pow(1 - 2 * ae / D, 2)) : 1, sk = Math.sin(kr * Math.PI / 180);
    var fz = hex / (rad * sk), n = 1000 * vc / (Math.PI * D), vf = fz * z * n;
    out.innerHTML =
      '<div class="ex-step"><h4>' + T('1. גורם דילול רדיאלי', '1. Radial thinning factor') + '</h4>' + (ae < D / 2 ? fl('', '√(1 − (1 − 2·' + r(ae, 2) + '/' + r(D, 1) + ')²) = ' + r(rad, 3)) : '<p>' + T('⁦ae⁩ לפחות חצי קוטר: אין דילול רדיאלי (גורם ⁦1⁩).', 'ae is at least half the diameter: no radial thinning (factor 1).') + '</p>') + '</div>' +
      '<div class="ex-step"><h4>' + T('2. הזנה לשן נדרשת', '2. Required feed per tooth') + '</h4>' + fl('', 'fz = hex / (' + r(rad, 3) + '·sin ' + kr + '°) = ' + r(hex, 3) + ' / ' + r(rad * sk, 3) + ' = ' + r(fz, 3) + ' mm') + '</div>' +
      '<div class="ex-step"><h4>' + T('3. סל"ד ומהירות הזנה', '3. Speed and feed rate') + '</h4>' + fl('', 'n = 1000·' + r(vc, 0) + ' / (π·' + r(D, 1) + ') = ' + r(n, 0) + ' rpm') + fl('', 'vf = ' + r(fz, 3) + '·' + z + '·' + r(n, 0) + ' = ' + r(vf, 0) + ' mm/min') +
      '<p class="ex-demo">' + T('בדקו שההזנה לשן לא חורגת מגבול הכלי שבקטלוג.', 'Check that the feed per tooth does not exceed the tool limit in the catalogue.') + '</p></div>';
  };
  CALC['heat-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), k = parseFloat(sel(c, 'k')), U = num(c, 'u'), I = num(c, 'i'), v = num(c, 'v');
    if (!(U > 0 && I > 0 && v > 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var E = U * I * 60 / (v * 1000), Q = k * E;
    out.innerHTML =
      '<div class="ex-step"><h4>' + T('1. אנרגיית קשת', '1. Arc energy') + '</h4>' + fl('', 'E = ' + r(U, 1) + '·' + r(I, 0) + '·60 / (' + r(v, 0) + '·1000) = ' + r(E, 3) + ' kJ/mm') + '</div>' +
      '<div class="ex-step"><h4>' + T('2. הספק חום', '2. Heat input') + '</h4>' + fl('', 'Q = k·E = ' + k + '·' + r(E, 3) + ' = ' + r(Q, 3) + ' kJ/mm') +
      '<p>' + T('הספק חום גבוה מאט את הקירור. בפלדות רגישות זה מפחית התקשות, אבל מגדיל את האזור המושפע ואת העיוות.', 'High heat input slows cooling. In sensitive steels that reduces hardening but widens the affected zone and the distortion.') + '</p></div>';
  };
  CALC['ce-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), v = {};
    ['c', 'mn', 'cr', 'mo', 'vv', 'ni', 'cu'].forEach(function (k) { v[k] = num(c, k); });
    if (Object.keys(v).some(function (k) { return !(v[k] >= 0); })) { bad(out, 'כל האחוזים צריכים להיות מספרים לא שליליים.', 'All percentages must be non-negative numbers.'); return; }
    var ce = v.c + v.mn / 6 + (v.cr + v.mo + v.vv) / 5 + (v.ni + v.cu) / 15;
    var band = ce <= 0.35 ? T('מצוינת', 'excellent') : ce <= 0.40 ? T('טובה מאוד', 'very good') : ce <= 0.45 ? T('טובה', 'good') : ce <= 0.50 ? T('סבירה', 'fair') : T('גרועה', 'poor');
    out.innerHTML = '<div class="ex-step"><h4>' + T('שווה ערך פחמן', 'Carbon equivalent') + '</h4>' +
      fl('', 'CE = ' + r(v.c, 2) + ' + ' + r(v.mn, 2) + '/6 + (' + r(v.cr, 2) + '+' + r(v.mo, 2) + '+' + r(v.vv, 2) + ')/5 + (' + r(v.ni, 2) + '+' + r(v.cu, 2) + ')/15 = ' + r(ce, 3)) +
      '<p class="ex-res">' + T('יכולת ריתוך לפי הטבלה: ', 'Weldability by the table: ') + band + '</p>' +
      '<p class="ex-demo">' + T('את טמפרטורת החימום המוקדם קובעים לפי תקן (למשל ⁦EN 1011-2⁩) עם העובי, הספק החום והמימן, ולא לפי ⁦CE⁩ לבד.', 'Set the preheat from a standard (such as EN 1011-2) with thickness, heat input and hydrogen, not from CE alone.') + '</p></div>';
  };
  CALC['bend-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), t = num(c, 't'), R = num(c, 'r'), A = num(c, 'ang'), m = +sel(c, 'mat'), la = num(c, 'la'), lb = num(c, 'lb');
    if (!(t > 0 && R >= 0 && A > 0 && A < 180 && la > 0 && lb > 0)) { bad(out, 'צריך ערכים חיוביים וזווית בין 0 ל-180.', 'Enter positive values and an angle between 0 and 180.'); return; }
    var row = R <= t ? 0 : (R <= 3 * t ? 1 : 2), KT = [[0.33, 0.38, 0.40], [0.40, 0.43, 0.45], [0.50, 0.50, 0.50]], K = KT[row][m];
    var BA = Math.PI * A * (R + K * t) / 180, BD = 2 * (R + t) * Math.tan(A * Math.PI / 360) - BA, L = la + lb - BD;
    var rowTxt = [T('⁦R⁩ עד ⁦T⁩', 'R up to T'), T('⁦R⁩ בין ⁦T⁩ ל-⁦3T⁩', 'R between T and 3T'), T('⁦R⁩ מעל ⁦3T⁩', 'R above 3T')][row];
    out.innerHTML =
      '<div class="ex-step"><h4>' + T('1. מקדם ⁦K⁩ מהטבלה', '1. K factor from the table') + '</h4><p>' + rowTxt + ' → K = ' + K.toFixed(2) + '</p></div>' +
      '<div class="ex-step"><h4>' + T('2. תוספת כיפוף', '2. Bend allowance') + '</h4>' + fl('', 'BA = π·' + r(A, 0) + '·(' + r(R, 2) + ' + ' + K.toFixed(2) + '·' + r(t, 2) + ')/180 = ' + r(BA, 3) + ' mm') + '</div>' +
      '<div class="ex-step"><h4>' + T('3. ניכוי כיפוף ואורך פרישה', '3. Bend deduction and flat length') + '</h4>' + fl('', 'BD = 2·(' + r(R, 2) + '+' + r(t, 2) + ')·tan(' + r(A / 2, 1) + '°) − BA = ' + r(BD, 3) + ' mm') + fl('', 'L = ' + r(la, 1) + ' + ' + r(lb, 1) + ' − ' + r(BD, 3) + ' = ' + r(L, 2) + ' mm') + '</div>';
  };
  /* ---------- batch 5: bearings, hydraulics and pneumatics, strength ---------- */
  function step(h, body) { return '<div class="ex-step"><h4>' + h + '</h4>' + body + '</div>'; }
  function para(he, en) { return '<p>' + T(he, en) + '</p>'; }
  CALC['bear-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), Fr = num(c, 'fr'), Fa = num(c, 'fa'), n = num(c, 'n');
    if (!(Fr > 0 && Fa >= 0 && n > 0)) { bad(out, 'צריך עומס רדיאלי ומהירות חיוביים, ועומס צירי לא שלילי.', 'Enter a positive radial load and speed, and a non-negative axial load.'); return; }
    var C = 15600, C0 = 10000, dm = (25 + 52) / 2, ratio = Fa / Fr, P = ratio <= 1.14 ? Fr : 0.35 * Fr + 0.57 * Fa;
    var L10 = Math.pow(C / P, 3), L10h = L10 * 1e6 / (60 * n), P0 = Math.max(0.5 * Fr + 0.26 * Fa, Fr), s0 = C0 / P0, ndm = n * dm;
    out.innerHTML =
      step(T('1. פענוח הסימון', '1. Reading the designation'), para('⁦7⁩ = מסב כדורים במגע זוויתי, ⁦2⁩ = סדרה קלה, ⁦05⁩ = קדח ⁦5·5 = 25⁩ מ"מ, ⁦B⁩ = זווית מגע ⁦40°⁩. שאר האותיות: תכנון פנימי, התאמה לזוגות וכלוב, לפי הקטלוג.', '7 = angular contact ball bearing, 2 = light series, 05 = bore 5·5 = 25 mm, B = 40° contact angle. The other letters: internal design, pairing and cage, per the catalogue.')) +
      step(T('2. עומס שקול', '2. Equivalent load'), fl('', 'Fa/Fr = ' + r(Fa, 0) + '/' + r(Fr, 0) + ' = ' + r(ratio, 2) + (ratio <= 1.14 ? ' ≤ 1.14 → P = Fr = ' + r(P, 0) + ' N' : ' > 1.14')) +
        (ratio > 1.14 ? fl('', 'P = 0.35·' + r(Fr, 0) + ' + 0.57·' + r(Fa, 0) + ' = ' + r(P, 0) + ' N') : '')) +
      step(T('3. חיי מסב', '3. Rating life'), fl('', 'L10 = (C/P)³ = (' + r(C, 0) + '/' + r(P, 0) + ')³ = ' + r(L10, 1) + ' × 10⁶ rev') + fl('', 'L10h = L10·10⁶ / (60·' + r(n, 0) + ') = ' + r(L10h, 0) + ' h')) +
      step(T('4. בדיקה סטטית', '4. Static check'), fl('', 'P0 = max(0.5·Fr + 0.26·Fa, Fr) = ' + r(P0, 0) + ' N') + fl('', 's0 = C0/P0 = ' + r(C0, 0) + '/' + r(P0, 0) + ' = ' + r(s0, 2))) +
      step(T('5. פרמטר מהירות', '5. Speed parameter'), fl('', 'dm = (25 + 52)/2 = ' + r(dm, 1) + ' mm') + fl('', 'n·dm = ' + r(ndm, 0) + ' mm/min')) +
      '<p class="ex-res">' + L('L10h ≈ ' + (r(L10h, 0))) + T(' שעות', ' h') + '</p>' +
      '<p class="ex-demo">' + T('משווים לחיים הנדרשים בטבלה שבלשונית "חיי מסב" (למשל ⁦20,000–30,000⁩ שעות לתעשייה במשמרת אחת). את ⁦n·dm⁩ משווים לגבול המהירות שבקטלוג ולסוג הסיכה.', 'Compare with the required life in the "Bearing life" tab table (for example 20,000–30,000 h for single-shift industry). Compare n·dm with the catalogue speed limit and the lubrication type.') + '</p>';
  };
  CALC['relube-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), n = num(c, 'n'), d = num(c, 'd'), K = +sel(c, 'ft') * +sel(c, 'fc') * +sel(c, 'fp') * +sel(c, 'fb');
    if (!(n > 0 && d > 0)) { bad(out, 'צריך מהירות וקוטר חיוביים.', 'Enter a positive speed and bore.'); return; }
    var base = 14e6 / (n * Math.sqrt(d)) - 4 * d;
    if (base <= 0) { bad(out, 'במהירות ובקוטר האלה הנוסחה נותנת מרווח שלילי: המסב מהיר מדי לסיכה בגריז לפי הנוסחה הזאת. פנו להנחיות היצרן.', 'At this speed and bore the formula gives a negative interval: too fast for grease by this formula. Use the maker\'s guidance.'); return; }
    var Tt = K * base;
    out.innerHTML =
      step(T('1. מרווח בסיס', '1. Base interval'), fl('', '14,000,000/(' + r(n, 0) + '·√' + r(d, 0) + ') − 4·' + r(d, 0) + ' = ' + r(base, 0) + ' h')) +
      step(T('2. מקדמי התנאים', '2. Condition factors'), fl('', 'K = ' + [sel(c, 'ft'), sel(c, 'fc'), sel(c, 'fp'), sel(c, 'fb')].join('·') + ' = ' + r(K, 3))) +
      step(T('3. מרווח חידוש', '3. Regreasing interval'), fl('', 'T = ' + r(K, 3) + '·' + r(base, 0) + ' = ' + r(Tt, 0) + ' h') +
        '<p class="ex-res">' + T('לחדש גריז כל ' + L(r(Tt, 0)) + ' שעות עבודה', 'Regrease every ' + r(Tt, 0) + ' operating hours') + '</p>' +
        (Tt > 30000 ? para('המרווח ארוך מ-⁦30,000⁩ שעות, ו-⁦SKF⁩ לא ממליצה על מרווח ארוך כזה לחידוש גריז.', 'The interval is over 30,000 h; SKF does not advise a regreasing interval that long.') : ''));
  };
  CALC['pv-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), F = num(c, 'f'), d = num(c, 'd'), l = num(c, 'l'), n = num(c, 'n'), lim = num(c, 'lim'), mu = num(c, 'mu');
    if (!(F > 0 && d > 0 && l > 0 && n >= 0 && lim > 0 && mu >= 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var P = F / (d * l), V = Math.PI * d * n / 60000, PV = P * V, pct = PV / lim * 100, Ff = mu * F, Pw = Ff * V;
    out.innerHTML =
      step(T('1. לחץ על השטח המוטל', '1. Pressure on the projected area'), fl('', 'P = F/(d·L) = ' + r(F, 0) + '/(' + r(d, 1) + '·' + r(l, 1) + ') = ' + r(P, 2) + ' MPa')) +
      step(T('2. מהירות החלקה', '2. Sliding speed'), fl('', 'V = π·d·n/60000 = ' + r(V, 3) + ' m/s')) +
      step(T('3. ערך ⁦PV⁩', '3. PV value'), fl('', 'PV = ' + r(P, 2) + '·' + r(V, 3) + ' = ' + r(PV, 3) + ' MPa·m/s') +
        '<p class="ex-res">' + T(L(r(pct, 0) + '%') + ' מהגבול', r(pct, 0) + '% of the limit') + (pct > 100 ? T(' — חורג', ' — exceeds it') : '') + '</p>') +
      step(T('4. חיכוך וחום', '4. Friction and heat'), fl('', 'Ff = μ·F = ' + r(mu, 2) + '·' + r(F, 0) + ' = ' + r(Ff, 0) + ' N') + fl('', 'Pf = Ff·V = ' + r(Pw, 1) + ' W') +
        para('זה ההספק שהופך לחום בתותב. בתותב בלי סיכה בדרך כלל זה מה שמגביל.', 'This is the power turned into heat in the bushing. In a dry bushing it is usually what limits.'));
  };
  CALC['hertz-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), D = num(c, 'd'), F = num(c, 'f'), E = num(c, 'e'), nu = num(c, 'nu');
    if (!(D > 0 && F > 0 && E > 0 && nu >= 0 && nu < 0.5)) { bad(out, 'צריך ערכים חיוביים ומקדם פואסון מתחת ל-⁦0.5⁩.', 'Enter positive values and a Poisson ratio below 0.5.'); return; }
    var R = D / 2, Es = E * 1000 / (2 * (1 - nu * nu)), a = Math.cbrt(3 * F * R / (4 * Es)), p0 = 3 * F / (2 * Math.PI * a * a), pm = F / (Math.PI * a * a);
    out.innerHTML =
      step(T('1. מודול אפקטיבי', '1. Effective modulus'), fl('', 'E* = E / (2·(1 − ν²)) = ' + r(Es, 0) + ' MPa') + para('שני הגופים מאותו חומר, ולכן שני האיברים בנוסחה שווים.', 'Both bodies are the same material, so the two terms of the formula are equal.')) +
      step(T('2. רדיוס המגע', '2. Contact radius'), fl('', 'a = (3·F·R / (4·E*))^(1/3) = (3·' + r(F, 0) + '·' + r(R, 2) + ' / (4·' + r(Es, 0) + '))^(1/3) = ' + r(a, 4) + ' mm')) +
      step(T('3. לחצים', '3. Pressures'), fl(T('ממוצע', 'mean'), 'F/(π·a²) = ' + r(pm, 0) + ' MPa') + fl(T('מרבי', 'peak'), 'p0 = 3·F/(2·π·a²) = ' + r(p0, 0) + ' MPa')) +
      step(T('4. גזירה מתחת לפני השטח', '4. Shear below the surface'), fl('', 'τmax ≈ 0.3·p0 = ' + r(0.3 * p0, 0) + ' MPa') + fl(T('עומק', 'depth'), '0.48·a = ' + r(0.48 * a * 1000, 1) + ' µm')) +
      '<p class="ex-demo">' + T('הלחץ גבוה בהרבה מגבול הכניעה הרגיל, ובכל זאת המסב עובד: החומר סביב המגע מרסן אותו, ופלדת מסבים מוקשית. הכשל הוא עייפות, בעומק שבו הגזירה מרבית.', 'The pressure is far above an ordinary yield strength and the bearing still works: the surrounding material confines the contact, and bearing steel is hardened. The failure mode is fatigue, at the depth of maximum shear.') + '</p>';
  };
  CALC['pascal-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), F1 = num(c, 'f1'), d1 = num(c, 'd1'), d2 = num(c, 'd2'), s1 = num(c, 's1');
    if (!(F1 >= 0 && d1 > 0 && d2 > 0 && s1 >= 0)) { bad(out, 'צריך קטרים חיוביים וכוח ומהלך לא שליליים.', 'Enter positive diameters and a non-negative force and stroke.'); return; }
    var A1 = Math.PI * d1 * d1 / 4, A2 = Math.PI * d2 * d2 / 4, p = F1 / A1, F2 = p * A2, s2 = s1 * A1 / A2;
    out.innerHTML =
      step(T('1. שטחים', '1. Areas'), fl('A1', 'π·' + r(d1, 1) + '²/4 = ' + r(A1, 1) + ' mm²') + fl('A2', 'π·' + r(d2, 1) + '²/4 = ' + r(A2, 1) + ' mm²')) +
      step(T('2. לחץ', '2. Pressure'), fl('', 'p = F1/A1 = ' + r(F1, 0) + '/' + r(A1, 1) + ' = ' + r(p, 3) + ' MPa = ' + r(p * 10, 2) + ' bar')) +
      step(T('3. כוח ומהלך בבוכנה הגדולה', '3. Force and stroke at the large piston'), fl('', 'F2 = p·A2 = ' + r(F2, 0) + ' N (' + r(F2 / Math.max(F1, 1e-9), 1) + '×)') + fl('', 's2 = s1·A1/A2 = ' + r(s2, 2) + ' mm') +
        para('הכוח גדל פי יחס השטחים, והמהלך קטן באותו יחס.', 'The force grows by the area ratio and the stroke shrinks by the same ratio.'));
  };
  CALC['pipe-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), Q = num(c, 'q'), d = num(c, 'd'), vmax = +sel(c, 'line');
    if (!(Q > 0 && d > 0)) { bad(out, 'צריך ספיקה וקוטר חיוביים.', 'Enter a positive flow and diameter.'); return; }
    var v, dmin;
    v = (Q / 60000) / (Math.PI * d * d / 4e6); dmin = Math.sqrt(4 * (Q / 60000) / (Math.PI * vmax)) * 1000;
    out.innerHTML =
      step(T('1. מהירות', '1. Velocity'), fl('', 'v = Q/A = (' + r(Q, 1) + '/60000) / (π·' + r(d, 1) + '²/4·10⁻⁶) = ' + r(v, 2) + ' m/s')) +
      step(T('2. השוואה לגבול', '2. Against the limit'), fl(T('גבול', 'limit'), r(vmax, 2) + ' m/s') + fl(T('קוטר מזערי', 'min. bore'), '√(4·Q/(π·vmax)) = ' + r(dmin, 1) + ' mm') +
        '<p class="ex-res">' + (v <= vmax ? T('בתוך הגבול', 'within the limit') : T('מהיר מדי: צריך צינור בקוטר ' + L(r(dmin, 1)) + ' מ"מ לפחות', 'too fast: needs at least ' + r(dmin, 1) + ' mm bore')) + '</p>');
  };
  CALC['pneu-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), p = num(c, 'p'), D = num(c, 'd'), dr = num(c, 'r'), s = num(c, 's'), n = num(c, 'n');
    if (!(p > 0 && D > 0 && dr >= 0 && dr < D && s > 0 && n >= 0)) { bad(out, 'צריך ערכים חיוביים, ומוט דק מהבוכנה.', 'Enter positive values, with the rod thinner than the bore.'); return; }
    var A = Math.PI * D * D / 4, a = Math.PI * dr * dr / 4, Fp = p * 0.1 * A, Fr = p * 0.1 * (A - a), V1 = A * s / 1e6, V2 = (A - a) * s / 1e6, k = (p + 1.013) / 1.013, Q = (V1 + V2) * n * k;
    out.innerHTML =
      step(T('1. כוח תיאורטי', '1. Theoretical force'), fl(T('דחיפה', 'push'), 'F = ' + r(p, 1) + ' bar·' + r(A, 0) + ' mm² = ' + r(Fp, 0) + ' N') + fl(T('משיכה', 'pull'), 'F = ' + r(p, 1) + ' bar·' + r(A - a, 0) + ' mm² = ' + r(Fr, 0) + ' N') +
        para('הכוח בפועל נמוך יותר בגלל חיכוך האטמים, ובמשיכה הוא קטן יותר בגלל שטח המוט.', 'The real force is lower because of seal friction, and the pull is smaller because of the rod area.')) +
      step(T('2. נפח למחזור', '2. Volume per cycle'), fl('', 'A·s + (A − a)·s = ' + r(V1, 3) + ' + ' + r(V2, 3) + ' = ' + r(V1 + V2, 3) + ' L')) +
      step(T('3. צריכת אוויר חופשי', '3. Free air consumption'), fl('', 'Q = ' + r(V1 + V2, 3) + '·' + r(n, 0) + '·(' + r(p, 1) + ' + 1.013)/1.013 = ' + r(Q, 1) + ' NL/min'));
  };
  CALC['mohr-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), sx = num(c, 'sx'), sy = num(c, 'sy'), t = num(c, 't'), Sy = num(c, 'sy0');
    if (!(isFinite(sx) && isFinite(sy) && isFinite(t) && Sy > 0)) { bad(out, 'צריך מספרים, וגבול כניעה חיובי.', 'Enter numbers and a positive yield strength.'); return; }
    var C = (sx + sy) / 2, R = Math.sqrt(Math.pow((sx - sy) / 2, 2) + t * t), s1 = C + R, s2 = C - R, th = 0.5 * Math.atan2(2 * t, sx - sy) * 180 / Math.PI;
    var vm = Math.sqrt(s1 * s1 - s1 * s2 + s2 * s2), n = vm > 0 ? Sy / vm : Infinity;
    out.innerHTML =
      step(T('1. מרכז ורדיוס', '1. Centre and radius'), fl('C', '(σx + σy)/2 = ' + r(C, 1) + ' MPa') + fl('R', '√(((σx − σy)/2)² + τxy²) = ' + r(R, 1) + ' MPa')) +
      step(T('2. מאמצים ראשיים', '2. Principal stresses'), fl('σ1', 'C + R = ' + r(s1, 1) + ' MPa') + fl('σ2', 'C − R = ' + r(s2, 1) + ' MPa') + fl('τmax', 'R = ' + r(R, 1) + ' MPa') + fl('θp', '½·atan(2τxy/(σx − σy)) = ' + r(th, 1) + '°')) +
      step(T('3. פון מיזס ומקדם ביטחון', '3. Von Mises and safety factor'), fl('', 'σvm = √(σ1² − σ1·σ2 + σ2²) = ' + r(vm, 1) + ' MPa') + fl('', 'n = Sy/σvm = ' + r(Sy, 0) + '/' + r(vm, 1) + ' = ' + (isFinite(n) ? r(n, 2) : '∞')) +
        '<p class="ex-res">' + L('n = ' + (isFinite(n) ? r(n, 2) : '∞')) + '</p>' + para('אותה תוצאה מ-⁦√(σx² − σx·σy + σy² + 3·τxy²)⁩, בלי לחשב קודם את המאמצים הראשיים.', 'The same result comes from √(σx² − σx·σy + σy² + 3·τxy²) without first finding the principal stresses.'));
  };
  CALC['rod-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), F = num(c, 'f'), d = num(c, 'd'), l = num(c, 'l'), E = num(c, 'e'), Sy = num(c, 'sy');
    if (!(F >= 0 && d > 0 && l > 0 && E > 0 && Sy > 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var A = Math.PI * d * d / 4, s = F / A, e = s / (E * 1000), dl = e * l, n = s > 0 ? Sy / s : Infinity;
    out.innerHTML =
      step(T('1. שטח ומאמץ', '1. Area and stress'), fl('', 'A = π·' + r(d, 1) + '²/4 = ' + r(A, 1) + ' mm²') + fl('', 'σ = F/A = ' + r(F, 0) + '/' + r(A, 1) + ' = ' + r(s, 1) + ' MPa')) +
      step(T('2. עיבור והתארכות', '2. Strain and elongation'), fl('', 'ε = σ/E = ' + r(s, 1) + '/' + r(E * 1000, 0) + ' = ' + r(e * 1e6, 0) + ' µε') + fl('', 'δ = ε·L = ' + r(dl, 3) + ' mm')) +
      step(T('3. מקדם ביטחון', '3. Safety factor'), fl('', 'n = Sy/σ = ' + (isFinite(n) ? r(n, 2) : '∞')) + (s > Sy ? para('המאמץ מעל גבול הכניעה: המוט ייכנע, והחישוב האלסטי כבר לא תקף.', 'The stress is above yield: the bar yields and the elastic calculation no longer applies.') : ''));
  };
  CALC['thermal-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), dT = num(c, 'dt'), E = num(c, 'e'), al = num(c, 'a'), l = num(c, 'l');
    if (!(isFinite(dT) && E > 0 && al >= 0 && l > 0)) { bad(out, 'צריך ערכים חיוביים ושינוי טמפרטורה.', 'Enter positive values and a temperature change.'); return; }
    var eps = al * 1e-6 * dT, dl = eps * l, s = E * 1000 * eps;
    out.innerHTML =
      step(T('1. התארכות חופשית', '1. Free expansion'), fl('', 'δ = α·ΔT·L = ' + r(al, 1) + '·10⁻⁶·' + r(dT, 0) + '·' + r(l, 0) + ' = ' + r(dl, 3) + ' mm')) +
      step(T('2. מאמץ כשההתארכות חסומה', '2. Stress when expansion is blocked'), fl('', 'σ = E·α·ΔT = ' + r(E * 1000, 0) + '·' + r(al, 1) + '·10⁻⁶·' + r(dT, 0) + ' = ' + r(s, 1) + ' MPa') +
        '<p class="ex-res">' + (dT >= 0 ? T('לחיצה', 'compression') : T('מתיחה', 'tension')) + ' ' + L(r(Math.abs(s), 1) + ' MPa') + '</p>' +
        para('המאמץ לא תלוי באורך: מוט קצר ומוט ארוך מקבלים אותו מאמץ. במוט דחוס ארוך בודקים גם קריסה.', 'The stress does not depend on length: short and long bars get the same stress. In a long compressed bar also check buckling.'));
  };
  CALC['freq-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), b = num(c, 'b'), h = num(c, 'h'), l = num(c, 'l'), E = num(c, 'e'), rho = num(c, 'rho');
    if (!(b > 0 && h > 0 && l > 0 && E > 0 && rho > 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var I = b * h * h * h / 12, A = b * h, EI = E * 1e9 * I * 1e-12, mu = rho * A * 1e-6, Lm = l / 1000, base = Math.sqrt(EI / mu) / (2 * Math.PI * Lm * Lm);
    var BL = [1.8751, 4.6941, 7.8548], fr = BL.map(function (x) { return x * x * base; });
    out.innerHTML =
      step(T('1. קשיחות ומסה ליחידת אורך', '1. Stiffness and mass per length'), fl('I', 'b·h³/12 = ' + r(I, 1) + ' mm⁴') + fl('EI', r(EI, 2) + ' N·m²') + fl('ρA', r(mu, 3) + ' kg/m')) +
      step(T('2. תדרים עצמיים', '2. Natural frequencies'), fl('', 'f = (βL)²/(2π) · √(EI/(ρA·L⁴))') + fl('f1', r(fr[0], 1) + ' Hz') + fl('f2', r(fr[1], 1) + ' Hz') + fl('f3', r(fr[2], 1) + ' Hz')) +
      '<p class="ex-res">' + L('f1 ≈ ' + (r(fr[0], 1) + ' Hz')) + '</p>' +
      '<p class="ex-demo">' + T('הכפלת האורך מורידה את התדר פי ⁦4⁩. מסה בקצה (כלי, חיישן) מורידה אותו עוד, והנוסחה כאן לא כוללת אותה.', 'Doubling the length lowers the frequency 4 times. A mass at the tip (a tool, a sensor) lowers it further, and this formula does not include it.') + '</p>';
  };
  /* ---------- batch 6: quality tools, SPC, heat treatment, coatings, corrosion ---------- */
  function erfc(x) {   // Numerical Recipes erfcc, fractional error below 1.2e-7
    var z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    var v = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? v : 2 - v;
  }
  function tailN(z) { return 0.5 * erfc(z / Math.SQRT2); }   // P(Z > z)
  function invN(p) {   // Acklam's inverse normal
    var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00],
      b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01],
      c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00],
      d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00], pl = 0.02425, q, rr;
    if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - pl) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - 0.5; rr = q * q;
    return (((((a[0] * rr + a[1]) * rr + a[2]) * rr + a[3]) * rr + a[4]) * rr + a[5]) * q / (((((b[0] * rr + b[1]) * rr + b[2]) * rr + b[3]) * rr + b[4]) * rr + 1);
  }
  function sig(x, n) { if (x === 0) { return '0'; } var dgt = Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(x)))); return r(x, Math.min(dgt, 6)); }
  CALC['pareto-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), rows = [], tot = 0, okv = true;
    c.querySelectorAll('input[data-ex^="c"]').forEach(function (el) {
      var v = el.value === '' ? NaN : +el.value, nm = el.parentNode.firstChild.textContent.replace(/\s*\((כמות|count)\)\s*$/, '');
      if (!(v >= 0)) { okv = false; } rows.push([nm, v]); tot += v;
    });
    if (!okv || !(tot > 0)) { bad(out, 'צריך כמויות של אפס ומעלה, ולפחות פגם אחד.', 'Enter counts of zero or more, with at least one defect.'); return; }
    rows.sort(function (x, y) { return y[1] - x[1]; });
    var cum = 0, vital = [], vc = 0, h = '<table class="ex-t"><tr><th>' + T('סוג', 'Type') + '</th><th>' + T('כמות', 'Count') + '</th><th>%</th><th>' + T('מצטבר', 'Cumulative') + '</th></tr>';
    rows.forEach(function (x) {
      var before = 100 * cum / tot; cum += x[1];
      var isV = before < 80; if (isV) { vital.push(x[0]); vc = 100 * cum / tot; }
      h += '<tr><td class="k">' + (isV ? '<b>' + x[0] + '</b>' : x[0]) + '</td><td>' + x[1] + '</td><td>' + r(100 * x[1] / tot, 1) + '</td><td>' + r(100 * cum / tot, 1) + '%</td></tr>';
    });
    out.innerHTML = step(T('1. ממיינים ומצטברים', '1. Sort and accumulate'), h + '</table>') +
      step(T('2. המעטים החשובים', '2. The vital few'), para('הסוגים עד שהמצטבר עובר את ⁦80%⁩ (בהדגשה):', 'The types until the cumulative passes 80% (in bold):') + '<p class="ex-res">' + vital.join(' · ') + '</p>' +
        '<p class="ex-demo">' + T(vital.length + ' מתוך ' + rows.length + ' סוגים הם ', vital.length + ' of ' + rows.length + ' types make up ') + L(r(vc, 1) + '%') + T(' מהפגמים. שם מתחילים.', ' of the defects. Start there.') + '</p>');
  };
  CALC['doe-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), y1 = num(c, 'y1'), y2 = num(c, 'y2'), y3 = num(c, 'y3'), y4 = num(c, 'y4');
    if (![y1, y2, y3, y4].every(isFinite)) { bad(out, 'צריך ארבעה מספרים.', 'Enter four numbers.'); return; }
    var m = (y1 + y2 + y3 + y4) / 4, A = (y2 + y4) / 2 - (y1 + y3) / 2, Bf = (y3 + y4) / 2 - (y1 + y2) / 2, AB = (y1 + y4) / 2 - (y2 + y3) / 2;
    var big = [['A', A], ['B', Bf], ['AB', AB]].sort(function (x, y) { return Math.abs(y[1]) - Math.abs(x[1]); })[0];
    out.innerHTML =
      step(T('1. ממוצע כללי', '1. Grand mean'), fl('ȳ', '(y1 + y2 + y3 + y4)/4 = ' + r(m, 3))) +
      step(T('2. אפקטים ראשיים', '2. Main effects'), fl('A', '(y2 + y4)/2 − (y1 + y3)/2 = ' + r(A, 3)) + fl('B', '(y3 + y4)/2 − (y1 + y2)/2 = ' + r(Bf, 3)) +
        para('אפקט חיובי: הרמה הגבוהה מעלה את התוצאה. שלילי: מורידה.', 'A positive effect: the high level raises the response. Negative: it lowers it.')) +
      step(T('3. אינטראקציה', '3. Interaction'), fl('AB', '(y1 + y4)/2 − (y2 + y3)/2 = ' + r(AB, 3)) + fl('', 'A @ B−: y2 − y1 = ' + r(y2 - y1, 3)) + fl('', 'A @ B+: y4 − y3 = ' + r(y4 - y3, 3)) +
        para('⁦AB⁩ הוא חצי מההפרש בין שני האפקטים של ⁦A⁩. אם הוא קרוב לאפס, הקווים בגרף מקבילים.', 'AB is half the difference between the two effects of A. If it is close to zero, the lines in the plot are parallel.')) +
      '<p class="ex-res">' + T('האפקט הגדול ביותר: ', 'Largest effect: ') + L(big[0] + ' = ' + r(big[1], 3)) + '</p>';
  };
  CALC['cpk-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), lo = num(c, 'lsl'), up = num(c, 'usl'), mu = num(c, 'mu'), sw = num(c, 'sw'), so = num(c, 'so');
    if (!(up > lo && sw > 0 && so > 0 && isFinite(mu))) { bad(out, 'הגבול העליון צריך להיות גדול מהתחתון, וסטיות התקן חיוביות.', 'The upper limit must exceed the lower one, and the standard deviations must be positive.'); return; }
    var W = up - lo, du = up - mu, dl = mu - lo, cp = W / (6 * sw), cpk = Math.min(du, dl) / (3 * sw), pp = W / (6 * so), ppk = Math.min(du, dl) / (3 * so);
    var pu = tailN(du / so), plo = tailN(dl / so), ppm = (pu + plo) * 1e6;
    var verdict = cpk >= 1.5 ? T('⁦Cpk⁩ עומד גם בערך המומלץ לתהליך חדש (⁦1.50⁩).', 'Cpk also meets the value recommended for a new process (1.50).') :
      cpk >= 1.33 ? T('⁦Cpk⁩ עומד בערך המומלץ לתהליך קיים (⁦1.33⁩).', 'Cpk meets the value recommended for an existing process (1.33).') :
      T('⁦Cpk⁩ מתחת ל-⁦1.33⁩: צריך להקטין פיזור או למרכז.', 'Cpk is below 1.33: reduce the scatter or centre the process.');
    out.innerHTML =
      step(T('1. יכולת קצרת טווח', '1. Short-term capability'), fl('Cp', '(USL − LSL)/(6σ) = ' + sig(W, 4) + '/(6 × ' + sig(sw, 4) + ') = ' + r(cp, 2)) +
        fl('Cpk', 'min(USL − μ, μ − LSL)/(3σ) = ' + sig(Math.min(du, dl), 4) + '/(3 × ' + sig(sw, 4) + ') = ' + r(cpk, 2))) +
      step(T('2. ביצועים ארוכי טווח', '2. Long-term performance'), fl('Pp', sig(W, 4) + '/(6 × ' + sig(so, 4) + ') = ' + r(pp, 2)) + fl('Ppk', sig(Math.min(du, dl), 4) + '/(3 × ' + sig(so, 4) + ') = ' + r(ppk, 2))) +
      step(T('3. פסולים צפויים (התפלגות נורמלית, ⁦σ⁩ כללי)', '3. Expected rejects (normal distribution, overall σ)'), fl('> USL', 'z = ' + r(du / so, 2) + ' → ' + sig(pu * 1e6, 3) + ' ppm') + fl('< LSL', 'z = ' + r(dl / so, 2) + ' → ' + sig(plo * 1e6, 3) + ' ppm')) +
      '<p class="ex-res">' + L('Cpk = ' + (r(cpk, 2))) + ' · ' + L('Ppk = ' + (r(ppk, 2))) + ' · ' + L(sig(ppm, 3) + ' ppm') + '</p><p class="ex-demo">' + verdict + '</p>';
  };
  CALC['dpmo-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), D = num(c, 'd'), U = num(c, 'u'), O = num(c, 'o');
    if (!(D >= 0 && U > 0 && O > 0)) { bad(out, 'צריך מספר פגמים אפס ומעלה, ויחידות והזדמנויות חיוביים.', 'Enter zero or more defects, and positive units and opportunities.'); return; }
    var dpmo = 1e6 * D / (U * O);
    if (dpmo >= 1e6) { bad(out, 'יותר פגמים מהזדמנויות: בדקו את הנתונים.', 'More defects than opportunities: check the data.'); return; }
    var y = 1 - dpmo / 1e6, body = step(T('1. פגמים למיליון הזדמנויות', '1. Defects per million opportunities'), fl('DPMO', '10⁶ × ' + D + '/(' + U + ' × ' + O + ') = ' + sig(dpmo, 4)) + fl(T('תפוקה', 'Yield'), '1 − DPMO/10⁶ = ' + r(100 * y, 4) + '%'));
    if (D === 0) { out.innerHTML = body + para('לא נמצאו פגמים, ולכן אי אפשר להעריך רמת סיגמא מהמדגם הזה.', 'No defects were found, so the sigma level cannot be estimated from this sample.'); return; }
    var z = invN(y);
    out.innerHTML = body + step(T('2. רמת סיגמא', '2. Sigma level'), fl('z', 'Φ⁻¹(' + r(y, 6) + ') = ' + r(z, 2)) + fl('', T('רמת סיגמא = z + 1.5 = ', 'sigma level = z + 1.5 = ') + r(z + 1.5, 2))) +
      '<p class="ex-res">' + L(sig(dpmo, 4) + ' DPMO · ' + r(z + 1.5, 2) + 'σ') + '</p><p class="ex-demo">' + T('בדיקה: ⁦3.4⁩ פגמים למיליון נותנים ⁦6.0σ⁩. ההוספה של ⁦1.5⁩ היא הנחת ההזזה של השיטה.', 'Check: 3.4 DPMO gives 6.0σ. Adding 1.5 is the method\'s shift assumption.') + '</p>';
  };
  function paBin(n, c, p) {
    if (p <= 0) { return 1; } if (p >= 1) { return c >= n ? 1 : 0; }
    var t = Math.exp(n * Math.log(1 - p)), s = t;
    for (var d = 0; d < c; d++) { t *= (n - d) / (d + 1) * p / (1 - p); s += t; }
    return Math.min(1, s);
  }
  function pAt(n, c, target) { var lo = 0, hi = 1; for (var i = 0; i < 60; i++) { var mid = (lo + hi) / 2; if (paBin(n, c, mid) > target) { lo = mid; } else { hi = mid; } } return (lo + hi) / 2; }
  CALC['aql-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), n = num(c, 'n'), cc = num(c, 'c'), pc = num(c, 'p');
    if (!(n >= 1 && cc >= 0 && cc < n && n % 1 === 0 && cc % 1 === 0 && pc >= 0 && pc < 100)) { bad(out, 'צריך ⁦n⁩ ו-⁦c⁩ שלמים, ⁦c⁩ קטן מ-⁦n⁩, ואחוז פגומים בין ⁦0⁩ ל-⁦100⁩.', 'Enter whole n and c, c below n, and a percent defective from 0 to 100.'); return; }
    var p = pc / 100, pa = paBin(n, cc, p), p95 = pAt(n, cc, 0.95), p10 = pAt(n, cc, 0.10);
    out.innerHTML =
      step(T('1. הסתברות קבלה', '1. Probability of acceptance'), fl('Pa', 'Σ C(' + n + ',d)·' + r(p, 4) + 'ᵈ·' + r(1 - p, 4) + '^(' + n + '−d), d = 0…' + cc + ' = ' + r(pa, 3))) +
      step(T('2. נקודות על עקומת ⁦OC⁩', '2. Points on the OC curve'), fl('Pa = 0.95', 'p = ' + r(100 * p95, 2) + '%') + fl('Pa = 0.10', 'p = ' + r(100 * p10, 2) + '%') +
        para('מנות עם פחות פגומים מהנקודה הראשונה מתקבלות כמעט תמיד; מנות עם יותר מהשנייה נדחות כמעט תמיד. ביניהן התוכנית לא מבחינה טוב.', 'Lots better than the first point are almost always accepted; lots worse than the second are almost always rejected. In between the plan does not discriminate well.')) +
      '<p class="ex-res">' + L('Pa = ' + (r(100 * pa, 1) + '%')) + '</p>';
  };
  CALC['chd-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), D = [0.1, 0.3, 0.5, 0.7, 0.9, 1.1, 1.3], H = [], lim = num(c, 'lim'), i;
    for (i = 0; i < 7; i++) { H.push(num(c, 'h' + (i + 1))); }
    if (!(lim > 0) || !H.every(function (x) { return x > 0; })) { bad(out, 'צריך קשיות חיובית בכל השדות.', 'Enter a positive hardness in every field.'); return; }
    if (H[0] < lim) { bad(out, 'כבר במדידה הראשונה הקשיות מתחת לגבול: השכבה רדודה מ-⁦0.1⁩ מ"מ, או שהגבול לא מתאים.', 'Already at the first reading the hardness is below the limit: the case is shallower than 0.1 mm, or the limit does not fit.'); return; }
    for (i = 0; i < 6; i++) { if (H[i] >= lim && H[i + 1] < lim) { break; } }
    if (i === 6) { bad(out, 'הקשיות לא יורדת מתחת לגבול עד ⁦1.3⁩ מ"מ: השכבה עמוקה יותר, או שצריך למדוד עמוק יותר.', 'Hardness does not fall below the limit by 1.3 mm: the case is deeper, or readings are needed further in.'); return; }
    var d = D[i] + (H[i] - lim) * (D[i + 1] - D[i]) / (H[i] - H[i + 1]);
    out.innerHTML =
      step(T('1. מוצאים את המעבר', '1. Find the crossing'), fl('', D[i] + ' mm: ' + H[i] + ' HV ≥ ' + lim) + fl('', D[i + 1] + ' mm: ' + H[i + 1] + ' HV < ' + lim)) +
      step(T('2. אינטרפולציה ליניארית', '2. Linear interpolation'), fl('', 'CHD = d1 + (H1 − HL)·(d2 − d1)/(H1 − H2)') + fl('', '= ' + D[i] + ' + (' + H[i] + ' − ' + lim + ') × ' + r(D[i + 1] - D[i], 1) + '/(' + H[i] + ' − ' + H[i + 1] + ') = ' + r(d, 3) + ' mm')) +
      '<p class="ex-res">' + L('CHD ≈ ' + (r(d, 2) + ' mm')) + '</p><p class="ex-demo">' + T('צפיפות המדידות קובעת את הדיוק: מודדים צפוף יותר ליד הגבול.', 'The reading spacing sets the accuracy: measure more closely near the limit.') + '</p>';
  };
  CALC['dft-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), dft = num(c, 'dft'), vs = num(c, 'vs'), th = num(c, 'th');
    if (!(dft > 0 && vs > 0 && vs <= 100 && th >= 0)) { bad(out, 'צריך עובי חיובי, מוצקים בין ⁦0⁩ ל-⁦100%⁩, ומדלל אפס ומעלה.', 'Enter a positive thickness, volume solids from 0 to 100%, and zero or more thinner.'); return; }
    var wft = dft * (100 + th) / vs, rate = 10 * vs / dft, rmix = rate * 100 / (100 + th);
    out.innerHTML =
      step(T('1. עובי רטוב נדרש', '1. Required wet thickness'), fl('WFT', 'DFT × (100 + ' + r(th, 0) + ')/VS = ' + r(dft, 0) + ' × ' + r(100 + th, 0) + '/' + r(vs, 0) + ' = ' + r(wft, 0) + ' µm')) +
      step(T('2. כיסוי תיאורטי', '2. Theoretical coverage'), fl('', '10 × VS/DFT = 10 × ' + r(vs, 0) + '/' + r(dft, 0) + ' = ' + r(rate, 2) + ' m²/L') + fl('', T('לליטר תערובת עם מדלל: ', 'per litre of thinned mix: ') + r(rmix, 2) + ' m²/L')) +
      '<p class="ex-res">' + L('WFT ≈ ' + (r(wft, 0) + ' µm')) + '</p><p class="ex-demo">' + T('בודקים במסרק עובי רטוב בזמן הצביעה, ובמד עובי יבש אחרי הייבוש.', 'Check with a wet film comb while painting, and with a dry film gauge after curing.') + '</p>';
  };
  var METAL = { ni: [58.693, 2, 8.908], cu: [63.546, 2, 8.96], zn: [65.38, 2, 7.14], ag: [107.868, 1, 10.49] };
  CALC['faraday-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), mt = METAL[sel(c, 'm')], j = num(c, 'j'), A = num(c, 'a'), tm = num(c, 't'), e = num(c, 'e');
    if (!(mt && j > 0 && A > 0 && tm > 0 && e > 0 && e <= 100)) { bad(out, 'צריך ערכים חיוביים ונצילות עד ⁦100%⁩.', 'Enter positive values and an efficiency up to 100%.'); return; }
    var I = j * A, ts = tm * 60, m = I * ts * mt[0] * (e / 100) / (mt[1] * 96485), V = m / mt[2], th = V / (A * 100) * 1e4, rate = th / (tm / 60);
    out.innerHTML =
      step(T('1. מטען', '1. Charge'), fl('I', 'j × A = ' + r(j, 2) + ' × ' + r(A, 2) + ' = ' + r(I, 2) + ' A') + fl('Q', 'I × t = ' + r(I, 2) + ' × ' + r(ts, 0) + ' = ' + r(I * ts, 0) + ' C')) +
      step(T('2. מסה', '2. Mass'), fl('m', 'Q·M·η/(z·F) = ' + r(I * ts, 0) + ' × ' + mt[0] + ' × ' + r(e / 100, 2) + '/(' + mt[1] + ' × 96485) = ' + r(m, 3) + ' g')) +
      step(T('3. עובי ממוצע', '3. Average thickness'), fl('', 'm/(ρ·A) = ' + r(m, 3) + '/(' + mt[2] + ' × ' + r(A * 100, 0) + ' cm²) = ' + r(th, 1) + ' µm')) +
      '<p class="ex-res">' + L(r(th, 1) + ' µm') + ' · ' + L(r(rate, 1) + ' µm/h') + '</p>';
  };
  var GALV = { au: 0, ag: 0.15, ni: 0.30, cu: 0.35, br: 0.40, ss18: 0.50, ss12: 0.60, pb: 0.70, al2: 0.75, st: 0.85, al: 0.90, cd: 0.95, gz: 1.20, zn: 1.25, mg: 1.75 };
  CALC['galv-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), ka = sel(c, 'a'), kb = sel(c, 'b'), va = GALV[ka], vb = GALV[kb], lim = +sel(c, 'env');
    var na = c.querySelector('[data-ex="a"]').selectedOptions[0].textContent, nb = c.querySelector('[data-ex="b"]').selectedOptions[0].textContent;
    if (!(isFinite(va) && isFinite(vb) && lim > 0)) { return; }
    var dv = Math.abs(va - vb), an = va > vb ? na : nb;
    var res = dv === 0 ? T('אותה קבוצה: אין פער.', 'Same group: no gap.') : (an + T(' היא האנודה ותיאכל.', ' is the anode and will corrode.'));
    out.innerHTML =
      step(T('1. פער באינדקס האנודי', '1. Anodic index gap'), fl('', na + ': ' + r(va, 2) + ' V') + fl('', nb + ': ' + r(vb, 2) + ' V') + fl('ΔV', r(dv, 2) + ' V')) +
      step(T('2. מי האנודה', '2. Which is the anode'), para(res, res)) +
      '<p class="ex-res">' + (dv <= lim ? T('מתאים לסביבה הזו', 'Compatible for this environment') : T('הפער גדול מהמותר', 'The gap exceeds the limit')) + ' (' + L(r(dv, 2) + ' V ' + (dv <= lim ? '≤' : '>') + ' ' + r(lim, 2) + ' V') + ')</p>' +
      (dv > lim ? '<p class="ex-demo">' + T('אפשר לבודד בין המתכות, לאטום את המגע, לצפות את הקתודה, או לבחור זוג קרוב יותר בסדרה.', 'Insulate the metals from each other, seal the contact, coat the cathode, or choose a pair closer in the series.') + '</p>' : '');
  };
  CALC['pren-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), cr = num(c, 'cr'), mo = num(c, 'mo'), w = num(c, 'w'), n = num(c, 'n');
    if (!(cr >= 0 && mo >= 0 && w >= 0 && n >= 0)) { bad(out, 'צריך אחוזים של אפס ומעלה.', 'Enter percentages of zero or more.'); return; }
    var p16 = cr + 3.3 * (mo + 0.5 * w) + 16 * n, p30 = cr + 3.3 * (mo + 0.5 * w) + 30 * n;
    var v = p16 >= 40 ? T('מעל ⁦40⁩: הערך שמקובל לדרוש לשירות במי ים, כי גם קורוזיה בסדקים היא סיכון.', 'Above 40: the value usually specified for seawater service, since crevice corrosion is also a risk.') :
      p16 >= 32 ? T('בין ⁦32⁩ ל-⁦40⁩: עמידות מועילה במי ים רק בתנאים אופטימליים.', '32 to 40: useful resistance in seawater only under optimal conditions.') :
      T('מתחת ל-⁦32⁩: לא מספיק למי ים לפי הספים האלה.', 'Below 32: not enough for seawater by these thresholds.');
    out.innerHTML =
      step(T('1. החישוב', '1. The calculation'), fl('', 'Cr + 3.3·(Mo + 0.5·W) + 16·N') + fl('', r(cr, 2) + ' + 3.3 × (' + r(mo, 2) + ' + 0.5 × ' + r(w, 2) + ') + 16 × ' + r(n, 3) + ' = ' + r(p16, 1)) + fl(T('עם ⁦30·N⁩', 'with 30·N'), r(p30, 1))) +
      '<p class="ex-res">' + L('PREN ≈ ' + (r(p16, 1))) + '</p><p class="ex-demo">' + v + '</p>';
  };
  CALC['corrate-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), w = num(c, 'w'), d = num(c, 'd'), A = num(c, 'a'), t = num(c, 't'), life = num(c, 'life');
    if (!(w >= 0 && d > 0 && A > 0 && t > 0 && life >= 0)) { bad(out, 'צריך ערכים חיוביים (איבוד משקל אפס ומעלה).', 'Enter positive values (mass loss zero or more).'); return; }
    var cr = 8.76e4 * (w / 1000) / (A * t * d), ca = cr * life;
    out.innerHTML =
      step(T('1. קצב קורוזיה', '1. Corrosion rate'), fl('CR', '8.76×10⁴ × W/(A·T·D) = 8.76×10⁴ × ' + r(w / 1000, 4) + '/(' + r(A, 1) + ' × ' + r(t, 0) + ' × ' + r(d, 2) + ') = ' + r(cr, 4) + ' mm/y')) +
      step(T('2. תוספת קורוזיה', '2. Corrosion allowance'), fl('CA', 'CR × ' + T('חיים', 'life') + ' = ' + r(cr, 4) + ' × ' + r(life, 0) + ' = ' + r(ca, 2) + ' mm') + fl(T('עם מקדם ⁦2⁩', 'with a factor of 2'), r(2 * ca, 2) + ' mm')) +
      '<p class="ex-res">' + L('CR ≈ ' + (r(cr * 1000, 1) + ' µm/y')) + ' · ' + L('CA ≈ ' + (r(ca, 2) + ' mm')) + '</p><p class="ex-demo">' + T('הקצב הוא ממוצע על כל השטח; בקורוזיה נקודתית החור עמוק בהרבה.', 'The rate is an average over the whole area; with pitting the pits go much deeper.') + '</p>';
  };
  // ---- batch 7: metrology, pressure tests
  CALC['gblock-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), l = num(c, 'l');
    var u = Math.round(l * 10000);
    if (!(l > 0) || Math.abs(l * 10000 - u) > 1e-6 || u % 5 !== 0) { bad(out, 'צריך מידה חיובית בקפיצות של ⁦0.0005⁩ מ"מ.', 'Enter a positive length in steps of 0.0005 mm.'); return; }
    var used = [], rest = u, ok = true, steps = '';
    function mm(x) { return r(x / 10000, x % 10 ? 4 : (x % 100 ? 3 : (x % 1000 ? 2 : (x % 10000 ? 1 : 0)))); }
    function take(b, he, en) { if (rest - b < 0) { ok = false; return; } steps += fl(T(he, en), mm(rest) + ' − ' + mm(b) + ' = ' + mm(rest - b)); rest -= b; used.push(b); }
    if (rest % 10 === 5) { take(10005, 'ספרת העשרות-אלפיות', 'Ten-thousandths digit'); }
    var d3 = ok ? (rest % 100) / 10 : 0;
    if (ok && d3) { take(10000 + d3 * 10, 'ספרת האלפיות', 'Thousandths digit'); }
    var c2 = ok ? rest % 5000 : 0;
    if (ok && c2) { take(10000 + c2, 'מביאים לכפולה של ⁦0.5⁩', 'Bring to a multiple of 0.5'); }
    if (ok) {
      var big = [1000000, 750000, 500000, 250000], best = null;
      for (var m = 0; m < 16; m++) {
        var s = 0, n = 0, set = [];
        for (var i = 0; i < 4; i++) { if (m & (1 << i)) { s += big[i]; n++; set.push(big[i]); } }
        var R = rest - s;
        if (R < 0 || !(R === 0 || (R >= 5000 && R <= 245000))) { continue; }
        n += R ? 1 : 0;
        if (!best || n < best.n || (n === best.n && s > best.s)) { best = { n: n, s: s, set: set, R: R }; }
      }
      if (!best) { ok = false; }
      else {
        if (best.R) { take(best.R, 'בלוק מסדרת ⁦0.5⁩', 'Block from the 0.5 series'); }
        best.set.forEach(function (b) { take(b, 'בלוק מסדרת ⁦25⁩', 'Block from the 25 series'); });
      }
    }
    if (!ok || rest !== 0) { bad(out, 'אי אפשר לבנות את המידה הזאת מהסט בבלוקים שונים (המידה קצרה מדי או ארוכה מ-⁦278⁩ בערך).', 'This length cannot be built from the set with distinct blocks (too short, or longer than about 278).'); return; }
    out.innerHTML = step(T('הבלוקים לפי הסדר', 'The blocks, in order'), steps) +
      '<p class="ex-res">' + L(used.map(mm).join(' + ') + ' = ' + mm(u)) + ' · ' + (used.length === 1 ? T('בלוק אחד', '1 block') : T(used.length + ' בלוקים', used.length + ' blocks')) + '</p>';
  };
  CALC['grr-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), ev = num(c, 'ev'), av = num(c, 'av'), pv = num(c, 'pv'), tol = num(c, 'tol');
    if (!(ev >= 0 && av >= 0 && pv > 0 && tol > 0 && ev + av > 0)) { bad(out, 'צריך סטיות תקן חיוביות וסבולת חיובית.', 'Enter positive standard deviations and a positive tolerance.'); return; }
    var g = Math.sqrt(ev * ev + av * av), tv = Math.sqrt(g * g + pv * pv), pg = 100 * g / tv, pt = 100 * 6 * g / tol, ndc = Math.max(1, Math.floor(1.41 * pv / g));
    function verdict(x) { return x < 10 ? T('טוב', 'good') : (x <= 30 ? T('תלוי בשימוש', 'depends on the use') : T('צריך לשפר', 'needs improvement')); }
    out.innerHTML =
      step(T('1. מערכת המדידה', '1. The measurement system'), fl('σGRR', '√(' + sig(ev, 3) + '² + ' + sig(av, 3) + '²) = ' + sig(g, 3) + ' mm') + fl('σTV', '√(' + sig(g, 3) + '² + ' + sig(pv, 3) + '²) = ' + sig(tv, 3) + ' mm')) +
      step(T('2. אחוזים', '2. Percentages'), fl('%GRR', '100 × ' + sig(g, 3) + '/' + sig(tv, 3) + ' = ' + r(pg, 1) + '% · ' + verdict(pg)) + fl('%Tol', '100 × 6 × ' + sig(g, 3) + '/' + sig(tol, 3) + ' = ' + r(pt, 1) + '% · ' + verdict(pt))) +
      step(T('3. מספר קטגוריות נבדלות', '3. Number of distinct categories'), fl('ndc', '1.41 × ' + sig(pv, 3) + '/' + sig(g, 3) + ' → ' + ndc + (ndc >= 5 ? T(' · מספיק', ' · enough') : T(' · פחות מ-⁦5⁩', ' · below 5')))) +
      '<p class="ex-res">%GRR ' + L(r(pg, 1) + '%') + ' · %Tol ' + L(r(pt, 1) + '%') + ' · ndc ' + L(ndc) + '</p>';
  };
  CALC['unc-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), uc0 = num(c, 'ucal'), res = num(c, 'res'), rep = num(c, 'rep'), tp = num(c, 'temp'), tol = num(c, 'tol');
    if (!(uc0 >= 0 && res >= 0 && rep >= 0 && tp >= 0 && tol > 0 && uc0 + res + rep + tp > 0)) { bad(out, 'צריך ערכים של אפס ומעלה וסבולת חיובית.', 'Enter values of zero or more and a positive tolerance.'); return; }
    var u1 = uc0 / 2, u2 = res / Math.sqrt(12), u3 = rep, u4 = tp / Math.sqrt(3), uc = Math.sqrt(u1 * u1 + u2 * u2 + u3 * u3 + u4 * u4), U = 2 * uc, tur = tol / (2 * U);
    out.innerHTML =
      step(T('1. רכיבים כסטיות תקן', '1. Components as standard deviations'),
        fl(T('כיול', 'Calibration'), r(uc0, 2) + '/2 = ' + r(u1, 3) + ' µm') + fl(T('רזולוציה', 'Resolution'), r(res, 2) + '/√12 = ' + r(u2, 3) + ' µm') +
        fl(T('חזרות', 'Repeats'), r(u3, 3) + ' µm') + fl(T('טמפרטורה', 'Temperature'), r(tp, 2) + '/√3 = ' + r(u4, 3) + ' µm')) +
      step(T('2. משלבים ומרחיבים', '2. Combine and expand'), fl('uc', '√(' + [u1, u2, u3, u4].map(function (x) { return r(x, 3) + '²'; }).join(' + ') + ') = ' + r(uc, 3) + ' µm') + fl('U', '2 × ' + r(uc, 3) + ' = ' + r(U, 2) + ' µm')) +
      step(T('3. יחס אי-ודאות לבדיקה', '3. Test uncertainty ratio'), fl('TUR', r(tol, 1) + '/(2 × ' + r(U, 2) + ') = ' + r(tur, 2) + (tur >= 4 ? T(' · עומד ב-⁦4:1⁩', ' · meets 4:1') : T(' · פחות מ-⁦4:1⁩', ' · below 4:1')))) +
      '<p class="ex-res">' + L('U ≈ ' + ('±' + r(U, 1) + ' µm')) + ' (k=2) · ' + L('TUR ≈ ' + (r(tur, 1) + ':1')) + '</p>';
  };
  CALC['temp-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), l = num(c, 'l'), t = num(c, 't'), ap = num(c, 'ap'), ag = num(c, 'ag');
    if (!(l > 0 && t > -50 && t < 100 && ap >= 0 && ag >= 0)) { bad(out, 'צריך מידה חיובית, טמפרטורה סבירה ומקדמים של אפס ומעלה.', 'Enter a positive size, a sensible temperature and coefficients of zero or more.'); return; }
    var dT = t - 20, corr = -l * (ap - ag) * 1e-6 * dT, l20 = l + corr;
    out.innerHTML =
      step(T('1. הפרש מטמפרטורת הייחוס', '1. Difference from the reference'), fl('ΔT', r(t, 1) + ' − 20 = ' + r(dT, 1) + ' K')) +
      step(T('2. תיקון', '2. Correction'), fl('ΔL', '−' + r(l, 3) + ' × (' + r(ap, 1) + ' − ' + r(ag, 1) + ') × 10⁻⁶ × ' + r(dT, 1) + ' = ' + r(corr * 1000, 1) + ' µm')) +
      '<p class="ex-res">' + L('L₂₀ ≈ ' + (r(l20, 4) + ' mm')) + '</p><p class="ex-demo">' + T('בלי התיקון הטעות היא ⁦' + r(Math.abs(corr) * 1000, 1) + '⁩ מיקרון.', 'Without the correction the error is ' + r(Math.abs(corr) * 1000, 1) + ' µm.') + '</p>';
  };
  CALC['mawp-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), s = num(c, 's'), e = num(c, 'e'), t = num(c, 't'), R = num(c, 'r'), lsr = num(c, 'lsr');
    if (!(s > 0 && e > 0 && e <= 1 && t > 0 && R > 0 && lsr >= 1)) { bad(out, 'צריך ערכים חיוביים, ⁦E⁩ עד ⁦1⁩, ויחס מאמצים של ⁦1⁩ ומעלה.', 'Enter positive values, E up to 1, and a stress ratio of 1 or more.'); return; }
    var P = s * e * t / (R + 0.6 * t), lim = 0.385 * s * e, ph = 1.3 * P * lsr, pp = 1.1 * P * lsr;
    var valid = t <= R / 2 && P <= lim;
    out.innerHTML =
      step(T('1. לחץ עבודה מרבי מותר', '1. Maximum allowable working pressure'), fl('P', r(s, 0) + ' × ' + r(e, 2) + ' × ' + r(t, 1) + '/(' + r(R, 0) + ' + 0.6 × ' + r(t, 1) + ') = ' + r(P, 3) + ' MPa')) +
      step(T('2. תנאי התוקף', '2. Validity'), fl('t ≤ R/2', r(t, 1) + ' ≤ ' + r(R / 2, 1) + (t <= R / 2 ? ' ✓' : ' ✗')) + fl('P ≤ 0.385SE', r(P, 3) + ' ≤ ' + r(lim, 2) + (P <= lim ? ' ✓' : ' ✗'))) +
      step(T('3. לחץ הבדיקה', '3. Test pressure'), fl(T('הידרוסטטית', 'Hydrostatic'), '1.3 × ' + r(P, 3) + ' × ' + r(lsr, 2) + ' = ' + r(ph, 2) + ' MPa') + fl(T('פנאומטית', 'Pneumatic'), '1.1 × ' + r(P, 3) + ' × ' + r(lsr, 2) + ' = ' + r(pp, 2) + ' MPa')) +
      '<p class="ex-res">' + L('MAWP ≈ ' + (r(P, 2) + ' MPa (' + r(P * 10, 1) + ' bar)')) + ' · ' + T('בדיקה', 'test') + ' ≈ ' + L(r(ph, 2) + ' MPa') + '</p>' +
      (valid ? '' : '<p class="ex-demo">' + T('מחוץ לתחום התוקף של הנוסחה: צריך את נוסחת הדופן העבה של התקן.', 'Outside the formula\'s range: the code\'s thick-wall formula is needed.') + '</p>');
  };
  CALC['decay-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), v = num(c, 'v'), dp = num(c, 'dp'), dt = num(c, 'dt'), pg = num(c, 'pg'), tc = num(c, 'tc');
    if (!(v > 0 && dp >= 0 && dt > 0 && pg >= 0 && tc > -50 && tc < 150)) { bad(out, 'צריך נפח וזמן חיוביים, ירידה ולחץ של אפס ומעלה.', 'Enter a positive volume and time, and a drop and pressure of zero or more.'); return; }
    var Q = v * dp / dt, pabs = (pg + 1.01325) * 1000, perK = pabs / (tc + 273.15);
    out.innerHTML =
      step(T('1. קצב דליפה', '1. Leak rate'), fl('Q', r(v, 3) + ' × ' + r(dp, 3) + '/' + r(dt, 1) + ' = ' + sig(Q, 3) + ' mbar·l/s') + fl('', '≈ ' + sig(Q * 60, 3) + ' sccm')) +
      step(T('2. השפעת הטמפרטורה', '2. Temperature effect'), fl(T('לחץ מוחלט', 'Absolute pressure'), '(' + r(pg, 2) + ' + 1.013) × 1000 = ' + r(pabs, 0) + ' mbar') +
        fl(T('שינוי לכל מעלה', 'Change per kelvin'), r(pabs, 0) + '/' + r(tc + 273.15, 2) + ' = ' + r(perK, 2) + ' mbar/K')) +
      '<p class="ex-res">' + L('Q ≈ ' + (sig(Q, 2) + ' mbar·l/s')) + '</p><p class="ex-demo">' + T('שינוי של ⁦' + sig(dp / perK, 2) + '⁩ מעלות באוויר שבתוך החלק נותן אותה ירידת לחץ, ולכן מחכים לייצוב.', 'A change of ' + sig(dp / perK, 2) + ' K in the air inside the part gives the same drop, which is why the test waits to settle.') + '</p>';
  };
  CALC['ut-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), V = { steel: 5900, al: 6320, cu: 4660 }[sel(c, 'mat')] || 5900, t = num(c, 'tus');
    if (!(t > 0)) { bad(out, 'צריך זמן חיובי.', 'Enter a positive time.'); return; }
    var d = V * t / 2000;
    out.innerHTML = step(T('עובי', 'Thickness'), fl('d', r(V, 0) + ' × ' + r(t, 2) + ' × 10⁻⁶ / 2 = ' + r(d / 1000, 5) + ' m')) +
      '<p class="ex-res">' + L('d ≈ ' + (r(d, 2) + ' mm')) + '</p>';
  };
  // ---- batch 8: fasteners, assembly, inserts
  function asOf(d, P) { return 0.7854 * Math.pow(d - 0.9382 * P, 2); }
  CALC['alpha-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), mv = sel(c, 'm'), aA = parseFloat(mv), fmin = num(c, 'fmin'), sz = sel(c, 'size').split('|'), d = +sz[0], P = +sz[1], Rp = +sel(c, 'cls');
    if (!(fmin > 0)) { bad(out, 'צריך כוח הידוק מזערי חיובי.', 'Enter a positive minimum preload.'); return; }
    var As = asOf(d, P), fmax = aA * fmin, lim = 0.9 * Rp * As / 1000, ok = fmax <= lim;
    out.innerHTML =
      step(T('1. הכוח המרבי שהשיטה עלולה לתת', '1. The highest preload the method may give'), fl('Fmax', r(aA, 1) + ' × ' + r(fmin, 1) + ' = ' + r(fmax, 1) + ' kN')) +
      step(T('2. גבול השוואה לבורג', '2. Comparison limit for the bolt'), fl('As', '0.7854·(' + d + ' − 0.9382·' + P + ')² = ' + r(As, 1) + ' mm²') + fl('0.9·Rp0.2·As', '0.9 × ' + Rp + ' × ' + r(As, 1) + ' = ' + r(lim, 1) + ' kN')) +
      '<p class="ex-res">' + L('Fmax ≈ ' + (r(fmax, 1) + ' kN')) + (ok ? T(' · בתוך הגבול', ' · within the limit') : T(' · מעל הגבול: בורג גדול יותר, דרגה גבוהה יותר או שיטה מדויקת יותר', ' · over the limit: a larger bolt, a higher class or a more accurate method')) + '</p>';
  };
  CALC['stretch-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), F = num(c, 'f'), sz = sel(c, 'size').split('|'), d = +sz[0], P = +sz[1], Lf = num(c, 'l'), E = num(c, 'e');
    if (!(F > 0 && Lf > 0 && E > 0)) { bad(out, 'צריך כוח, אורך ומודול חיוביים.', 'Enter a positive force, length and modulus.'); return; }
    var As = asOf(d, P), dl = F * 1000 * Lf / (E * 1000 * As), sg = F * 1000 / As;
    out.innerHTML =
      step(T('1. שטח מאמץ', '1. Stress area'), fl('As', '0.7854·(' + d + ' − 0.9382·' + P + ')² = ' + r(As, 1) + ' mm²')) +
      step(T('2. התארכות', '2. Elongation'), fl('ΔL', r(F * 1000, 0) + ' × ' + r(Lf, 0) + ' / (' + r(E * 1000, 0) + ' × ' + r(As, 1) + ') = ' + r(dl, 4) + ' mm')) +
      step(T('3. מאמץ בבורג', '3. Bolt stress'), fl('σ', r(F * 1000, 0) + ' / ' + r(As, 1) + ' = ' + r(sg, 0) + ' MPa')) +
      '<p class="ex-res">' + L('ΔL ≈ ' + (r(dl * 1000, 0) + ' µm')) + '</p>';
  };
  CALC['press-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), d = num(c, 'd'), D = num(c, 'dd'), Lc = num(c, 'l'), dl = num(c, 'dl'), E = num(c, 'e'), mu = num(c, 'mu');
    if (!(d > 0 && D > d && Lc > 0 && dl > 0 && E > 0 && mu > 0)) { bad(out, 'צריך ערכים חיוביים וקוטר רכזת גדול מקוטר הציר.', 'Enter positive values and a hub diameter larger than the shaft.'); return; }
    var p = E * 1000 * (dl / 1000) * (D * D - d * d) / (2 * d * D * D), F = Math.PI * d * Lc * mu * p, Tq = F * d / 2 / 1000;
    out.innerHTML =
      step(T('1. לחץ מגע', '1. Contact pressure'), fl('p', r(E * 1000, 0) + ' × ' + r(dl / 1000, 3) + ' × (' + r(D, 0) + '² − ' + r(d, 0) + '²) / (2 × ' + r(d, 0) + ' × ' + r(D, 0) + '²) = ' + r(p, 1) + ' MPa')) +
      step(T('2. כוח לחיצה', '2. Press force'), fl('F', 'π × ' + r(d, 0) + ' × ' + r(Lc, 0) + ' × ' + r(mu, 2) + ' × ' + r(p, 1) + ' = ' + r(F / 1000, 1) + ' kN')) +
      step(T('3. מומנט שהחיבור מעביר', '3. Torque the joint carries'), fl('T', r(F / 1000, 1) + ' kN × ' + r(d / 2, 1) + ' mm = ' + r(Tq, 0) + ' N·m')) +
      '<p class="ex-res">' + L('F ≈ ' + (r(F / 1000, 1) + ' kN')) + ' · ' + L('T ≈ ' + (r(Tq, 0) + ' N·m')) + '</p>';
  };
  CALC['bheat-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), d = num(c, 'd'), dl = num(c, 'dl'), ta = num(c, 'ta'), al = num(c, 'al'), lim = +sel(c, 'kind');
    if (!(d > 0 && dl >= 0 && al > 0 && ta > -30 && ta < 60)) { bad(out, 'צריך קוטר ומקדם חיוביים, חפיפה של אפס ומעלה וטמפרטורת חדר סבירה.', 'Enter a positive diameter and coefficient, an interference of zero or more and a sensible room temperature.'); return; }
    var dT = (dl / 1000) / (al * 1e-6 * d), Tt = ta + dT + 30;
    out.innerHTML =
      step(T('1. עלייה שמבטלת את החפיפה', '1. Rise that cancels the interference'), fl('ΔT', r(dl / 1000, 3) + ' / (' + r(al, 1) + '×10⁻⁶ × ' + r(d, 0) + ') = ' + r(dT, 0) + ' K')) +
      step(T('2. עם מרווח ביטחון', '2. With the safety margin'), fl('T', r(ta, 0) + ' + ' + r(dT, 0) + ' + 30 = ' + r(Tt, 0) + ' °C')) +
      '<p class="ex-res">' + L('T ≈ ' + (r(Tt, 0) + ' °C')) + (Tt <= lim ? T(' · בתוך המגבלה', ' · within the limit') : T(' · מעל המגבלה של ⁦' + lim + '°C⁩: לבדוק שוב את החפיפה או לבחור שיטה אחרת', ' · over the ' + lim + ' °C limit: recheck the fit or use another method')) + '</p>';
  };
  CALC['bcd-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), D = num(c, 'bcd'), n = Math.round(num(c, 'n')), a0 = num(c, 'a0');
    if (!(D > 0 && n >= 2 && n <= 24)) { bad(out, 'צריך קוטר חיובי ומספר חורים בין ⁦2⁩ ל-⁦24⁩.', 'Enter a positive diameter and 2 to 24 holes.'); return; }
    var R = D / 2, rows = '';
    for (var i = 0; i < n; i++) {
      var a = (a0 + 360 * i / n) * Math.PI / 180, x = R * Math.cos(a), y = R * Math.sin(a);
      rows += fl(T('חור ', 'hole ') + (i + 1), 'X = ' + r(Math.abs(x) < 5e-4 ? 0 : x, 3) + ' · Y = ' + r(Math.abs(y) < 5e-4 ? 0 : y, 3));
    }
    var ch = D * Math.sin(Math.PI / n);
    out.innerHTML = step(T('קואורדינטות מהמרכז (מ"מ)', 'Coordinates from the centre (mm)'), rows) +
      '<p class="ex-res">' + T('בין חורים סמוכים', 'Between adjacent holes') + ' ' + L(r(ch, 3) + ' mm') + '</p>';
  };
  CALC['pull-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), d = num(c, 'd'), P = num(c, 'p'), le = num(c, 'le'), tau = num(c, 'tau'), sz = sel(c, 'size').split('|'), db = +sz[0], Pb = +sz[1], Rm = +sel(c, 'cls');
    if (!(d > 0 && P > 0 && le > 0 && tau > 0 && d > 0.65 * P)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var Ath = 0.5 * Math.PI * le * (d - 0.6495 * P), Fs = tau * Ath / 1000, As = asOf(db, Pb), Fb = Rm * As / 1000, need = le * Fb / Fs;
    out.innerHTML =
      step(T('1. תלישת ההברגה', '1. Thread stripping'), fl('Ath', '0.5 × π × ' + r(le, 1) + ' × (' + r(d, 2) + ' − 0.6495 × ' + r(P, 2) + ') = ' + r(Ath, 1) + ' mm²') + fl('Fs', r(tau, 0) + ' × ' + r(Ath, 1) + ' = ' + r(Fs, 1) + ' kN')) +
      step(T('2. קריעת הבורג', '2. Bolt fracture'), fl('As', r(As, 1) + ' mm²') + fl('Fb', r(Rm, 0) + ' × ' + r(As, 1) + ' = ' + r(Fb, 1) + ' kN')) +
      '<p class="ex-res">' + (Fs > Fb ? T('הבורג ייקרע לפני שההברגה תיתלש', 'The bolt breaks before the thread strips') : T('ההברגה תיתלש לפני שהבורג ייקרע', 'The thread strips before the bolt breaks')) + '</p>' +
      '<p class="ex-demo">' + T('אורך ההברגה שבו שני הכוחות שווים: ⁦' + r(need, 1) + '⁩ מ"מ.', 'Engagement at which the two forces are equal: ' + r(need, 1) + ' mm.') + '</p>';
  };
  CALC['pair-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), m = num(c, 'm'), z1 = Math.round(num(c, 'z1')), z2 = Math.round(num(c, 'z2')), ad = +sel(c, 'al'), n1 = num(c, 'n1');
    if (!(m > 0 && z1 >= 6 && z2 >= 6 && ad > 0 && n1 >= 0)) { bad(out, 'צריך מודול חיובי ולפחות ⁦6⁩ שיניים בכל גלגל.', 'Enter a positive module and at least 6 teeth on each gear.'); return; }
    var al = ad * Math.PI / 180, d1 = z1 * m, d2 = z2 * m, a = (z1 + z2) * m / 2, i = z2 / z1;
    var ra1 = d1 / 2 + m, ra2 = d2 / 2 + m, rb1 = d1 / 2 * Math.cos(al), rb2 = d2 / 2 * Math.cos(al);
    var g = Math.sqrt(ra1 * ra1 - rb1 * rb1) + Math.sqrt(ra2 * ra2 - rb2 * rb2) - a * Math.sin(al), pb = Math.PI * m * Math.cos(al), e = g / pb;
    var row = function (lb, v1, v2) { return fl(lb, r(v1, 3) + ' · ' + r(v2, 3) + ' mm'); };
    var warn = '';
    if (ad === 20 && Math.min(z1, z2) < 17) { warn += '<p class="ex-demo">' + T('פחות מ-⁦17⁩ שיניים ב-⁦20°⁩: צפוי חיתוך תחתי. שקלו הסטת פרופיל.', 'Fewer than 17 teeth at 20°: undercut is expected. Consider profile shift.') + '</p>'; }
    out.innerHTML =
      step(T('1. קטרים (קטן · גדול)', '1. Diameters (pinion · gear)'), row('d = z·m', d1, d2) + row('da = d + 2m', d1 + 2 * m, d2 + 2 * m) + row('df = d − 2.5m', d1 - 2.5 * m, d2 - 2.5 * m) + row('db = d·cos α', 2 * rb1, 2 * rb2)) +
      step(T('2. מרחק מרכזים ויחס', '2. Centre distance and ratio'), fl('a', '(' + z1 + ' + ' + z2 + ') × ' + r(m, 2) + ' / 2 = ' + r(a, 3) + ' mm') + fl('i', z2 + ' / ' + z1 + ' = ' + r(i, 3)) + fl('n₂', r(n1, 0) + ' / ' + r(i, 3) + ' = ' + r(n1 / i, 1) + T(' סל"ד', ' rpm'))) +
      step(T('3. יחס מגע', '3. Contact ratio'), fl(T('אורך המגע', 'path of contact'), '√(' + r(ra1, 2) + '² − ' + r(rb1, 2) + '²) + √(' + r(ra2, 2) + '² − ' + r(rb2, 2) + '²) − ' + r(a, 2) + ' × sin ' + ad + '° = ' + r(g, 3) + ' mm') + fl('εα', r(g, 3) + ' / ' + r(pb, 3) + ' = ' + r(e, 3))) +
      '<p class="ex-res">' + L('εα ≈ ' + (r(e, 2))) + (e >= 1.4 ? T(' · מעל ⁦1.4⁩', ' · above 1.4') : e >= 1.15 ? T(' · בין ⁦1.15⁩ ל-⁦1.4⁩: רק במקרים קיצוניים', ' · between 1.15 and 1.4: extreme cases only') : T(' · נמוך מדי', ' · too low')) + '</p>' + warn;
  };
  CALC['lewis-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), t = num(c, 't'), n = num(c, 'n'), m = num(c, 'm'), b = num(c, 'b'), yz = sel(c, 'y').split('|'), Y = +yz[0], z = +yz[1], kv = sel(c, 'kv'), sa = num(c, 'sa');
    if (!(t > 0 && n >= 0 && m > 0 && b > 0 && sa > 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var d = z * m, Ft = 2000 * t / d, V = Math.PI * d * n / 60000, K, kf;
    if (kv === 'cast') { K = (3.05 + V) / 3.05; kf = '(3.05 + ' + r(V, 2) + ') / 3.05'; }
    else if (kv === 'cut') { K = (6.1 + V) / 6.1; kf = '(6.1 + ' + r(V, 2) + ') / 6.1'; }
    else if (kv === 'hob') { K = (3.56 + Math.sqrt(V)) / 3.56; kf = '(3.56 + √' + r(V, 2) + ') / 3.56'; }
    else { K = Math.sqrt((5.56 + Math.sqrt(V)) / 5.56); kf = '√((5.56 + √' + r(V, 2) + ') / 5.56)'; }
    var s = K * Ft / (b * m * Y);
    out.innerHTML =
      step(T('1. קוטר וכוח משיקי', '1. Diameter and tangential force'), fl('d', z + ' × ' + r(m, 2) + ' = ' + r(d, 1) + ' mm') + fl('Ft', '2000 × ' + r(t, 1) + ' / ' + r(d, 1) + ' = ' + r(Ft, 0) + ' N')) +
      step(T('2. מהירות היקפית ומקדם מהירות', '2. Pitch-line speed and velocity factor'), fl('V', 'π × ' + r(d, 1) + ' × ' + r(n, 0) + ' / 60000 = ' + r(V, 2) + ' m/s') + fl('Kv', kf + ' = ' + r(K, 3))) +
      step(T('3. מאמץ לפי לואיס', '3. Lewis stress'), fl('σ', r(K, 3) + ' × ' + r(Ft, 0) + ' / (' + r(b, 1) + ' × ' + r(m, 2) + ' × ' + r(Y, 3) + ') = ' + r(s, 1) + ' MPa')) +
      '<p class="ex-res">' + L('σ ≈ ' + (r(s, 0) + ' MPa')) + (s <= sa ? T(' · מתחת למותר (מקדם ⁦' + r(sa / s, 2) + '⁩)', ' · below the allowable (factor ' + r(sa / s, 2) + ')') : T(' · מעל המותר: להגדיל מודול או רוחב', ' · above the allowable: increase the module or width')) + '</p>';
  };
  CALC['plan-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), zs = Math.round(num(c, 'zs')), zp = Math.round(num(c, 'zp')), N = Math.round(num(c, 'np')), fx = sel(c, 'fix'), n = num(c, 'n');
    if (!(zs >= 6 && zp >= 6 && N >= 2 && N <= 8 && n >= 0)) { bad(out, 'צריך לפחות ⁦6⁩ שיניים בשמש ובפלנטה, ובין ⁦2⁩ ל-⁦8⁩ פלנטות.', 'Enter at least 6 teeth on the sun and planet, and 2 to 8 planets.'); return; }
    var zr = zs + 2 * zp, i, f, dir;
    if (fx === 'ring') { i = 1 + zr / zs; f = '1 + ' + zr + ' / ' + zs; dir = T('אותו כיוון', 'same direction'); }
    else if (fx === 'sun') { i = 1 + zs / zr; f = '1 + ' + zs + ' / ' + zr; dir = T('אותו כיוון', 'same direction'); }
    else { i = zr / zs; f = zr + ' / ' + zs; dir = T('כיוון הפוך', 'opposite direction'); }
    var asm = (zs + zr) / N, okA = Math.abs(asm - Math.round(asm)) < 1e-9, lhs = zp + 2, rhs = (zs + zp) * Math.sin(Math.PI / N), okB = lhs < rhs;
    out.innerHTML =
      step(T('1. טבעת', '1. Ring'), fl('zR', zs + ' + 2 × ' + zp + ' = ' + zr)) +
      step(T('2. יחס ומהירות יציאה', '2. Ratio and output speed'), fl('i', f + ' = ' + r(i, 3)) + fl(T('יציאה', 'output'), r(n, 0) + ' / ' + r(i, 3) + ' = ' + r(n / i, 1) + T(' סל"ד, ', ' rpm, ') + dir)) +
      step(T('3. בדיקות הרכבה', '3. Assembly checks'), fl(T('פיזור שווה', 'equal spacing'), '(' + zs + ' + ' + zr + ') / ' + N + ' = ' + r(asm, 2) + (okA ? ' ✓' : T(' · לא שלם ✗', ' · not whole ✗'))) +
        fl(T('שכנות', 'adjacency'), (zp + 2) + ' < (' + zs + ' + ' + zp + ') × sin(180°/' + N + ') = ' + r(rhs, 2) + (okB ? ' ✓' : ' ✗'))) +
      '<p class="ex-res">' + L('i = ' + (r(i, 3))) + (okA && okB ? '' : T(' · הפלנטות לא נכנסות כך: שנו מספרי שיניים או מספר פלנטות', ' · the planets do not fit like this: change the tooth counts or the number of planets')) + '</p>';
  };
  CALC['spring-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), d = num(c, 'd'), D = num(c, 'D'), na = num(c, 'na'), l0 = num(c, 'l0'), F = num(c, 'f'), G = num(c, 'g'), ends = sel(c, 'ends'), al = +sel(c, 'alpha'), ta = num(c, 'ta');
    if (!(d > 0 && D > d && na > 0 && l0 > 0 && F >= 0 && G > 0 && ta > 0)) { bad(out, 'צריך ערכים חיוביים, וקוטר ממוצע גדול מקוטר החוט.', 'Enter positive values, with the mean diameter larger than the wire.'); return; }
    var C = D / d, Kw = (4 * C - 1) / (4 * C - 4) + 0.615 / C, k = G * Math.pow(d, 4) / (8 * Math.pow(D, 3) * na), dl = F / k, tau = Kw * 8 * F * D / (Math.PI * Math.pow(d, 3));
    var nt = ends === 'pg' ? na + 1 : ends === 'p' ? na : na + 2, ls = (ends === 'cg' || ends === 'pg') ? d * nt : d * (nt + 1), lsf = (ends === 'cg' || ends === 'pg') ? 'd × Nt' : 'd × (Nt + 1)';
    var tr = l0 - ls;
    if (!(tr > 0)) { bad(out, 'האורך החופשי קצר מהאורך המוצק (⁦' + r(ls, 1) + '⁩ מ"מ).', 'The free length is shorter than the solid length (' + r(ls, 1) + ' mm).'); return; }
    var Fs = k * tr, ts = Kw * 8 * Fs * D / (Math.PI * Math.pow(d, 3)), lim = 2.63 / al, sl = l0 / D;
    var notes = [];
    if (C < 4 || C > 12) { notes.push(T('האינדקס מחוץ לתחום ⁦4–12⁩.', 'The index is outside 4–12.')); }
    if (dl >= tr) { notes.push(T('הכוח בעבודה דוחס את הקפיץ עד המוצק.', 'The working force compresses the spring to solid.')); }
    if (ts > ta) { notes.push(T('במוצק המאמץ ⁦' + r(ts, 0) + '⁩ מגה-פסקל, מעל המותר: אם הקפיץ יכול להגיע למוצק הוא עלול לקבל שקיעה קבועה.', 'At solid the stress is ' + r(ts, 0) + ' MPa, above the allowable: if the spring can reach solid it may take a set.')); }
    out.innerHTML =
      step(T('1. אינדקס ומקדם ⁦Wahl⁩', '1. Index and Wahl factor'), fl('C', r(D, 1) + ' / ' + r(d, 2) + ' = ' + r(C, 2)) + fl('Kw', '(4×' + r(C, 2) + ' − 1)/(4×' + r(C, 2) + ' − 4) + 0.615/' + r(C, 2) + ' = ' + r(Kw, 3))) +
      step(T('2. קבוע ושקיעה', '2. Rate and deflection'), fl('k', r(G, 0) + ' × ' + r(d, 2) + '⁴ / (8 × ' + r(D, 1) + '³ × ' + r(na, 1) + ') = ' + r(k, 3) + ' N/mm') + fl('δ', r(F, 0) + ' / ' + r(k, 3) + ' = ' + r(dl, 2) + ' mm')) +
      step(T('3. מאמץ בעבודה', '3. Working stress'), fl('τ', r(Kw, 3) + ' × 8 × ' + r(F, 0) + ' × ' + r(D, 1) + ' / (π × ' + r(d, 2) + '³) = ' + r(tau, 0) + ' MPa')) +
      step(T('4. אורך מוצק ומהלך', '4. Solid length and travel'), fl('Nt', r(nt, 1)) + fl('Ls', lsf + ' = ' + r(ls, 1) + ' mm') + fl(T('מהלך עד מוצק', 'travel to solid'), r(l0, 1) + ' − ' + r(ls, 1) + ' = ' + r(tr, 1) + ' mm')) +
      step(T('5. קריסה', '5. Buckling'), fl('L0/D', r(l0, 1) + ' / ' + r(D, 1) + ' = ' + r(sl, 2) + (sl < lim ? ' < ' + r(lim, 2) + T(' · יציב', ' · stable') : ' ≥ ' + r(lim, 2) + T(' · צריך מוט מוביל או שרוול', ' · needs a guide rod or sleeve')))) +
      '<p class="ex-res">' + L('k ≈ ' + r(k, 2) + ' N/mm') + ' · ' + L('τ ≈ ' + r(tau, 0) + ' MPa') + (tau <= ta ? '' : T(' · מעל המותר', ' · above the allowable')) + '</p>' +
      (notes.length ? '<p class="ex-demo">' + notes.join(' ') + '</p>' : '');
  };
  CALC['oring-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), kind = sel(c, 'kind'), cs = num(c, 'cs'), id = num(c, 'id'), gd = num(c, 'gd'), h = num(c, 'h'), w = num(c, 'w'), p = num(c, 'p'), sh = sel(c, 'sh'), gap = num(c, 'gap');
    if (!(cs > 0 && id > 0 && gd > 0 && h > 0 && w > 0 && p >= 0 && gap >= 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var st = (gd - id) / id * 100, stMax = kind === 'face' ? 2 : 5;
    var R = [1, 0.989, 0.983, 0.976, 0.972, 0.966], sc = Math.max(0, Math.min(5, st)), i0 = Math.floor(sc), fr = sc - i0, ratio = i0 >= 5 ? R[5] : R[i0] + (R[i0 + 1] - R[i0]) * fr;
    var cs2 = st > 0 ? cs * ratio : cs, sq = cs2 - h, sqp = sq / cs2 * 100, fill = Math.PI * cs2 * cs2 / 4 / (h * w) * 100;
    var lim = kind === 'face' ? [10, 25, 35] : [5, 20, 30];
    var PR = [34.5, 51.7, 68.9, 86.2, 103.4], G = { '70': [0.38, 0.28, 0.20, 0.10, 0.05], '80': [0.51, 0.41, 0.30, 0.23, 0.18], '90': [0.64, 0.58, 0.46, 0.38, 0.30] }, row = -1;
    for (var k = 0; k < PR.length; k++) { if (p <= PR[k] + 1e-9) { row = k; break; } }
    var ok = function (b) { return b ? ' ✓' : ' ✗'; };
    var gapTxt = row < 0 ? T('מעל ⁦103⁩ בר הטבלה נגמרת: לפנות ליצרן, ולרוב להוסיף טבעת גיבוי.', 'Above 103 bar the table ends: ask the maker, and usually add a backup ring.')
      : T('מותר עד ⁦' + r(G[sh][row], 2) + '⁩ מ"מ ב-⁦' + r(PR[row], 0) + '⁩ בר', 'allowed up to ' + r(G[sh][row], 2) + ' mm at ' + r(PR[row], 0) + ' bar') + ok(gap <= G[sh][row]);
    out.innerHTML =
      step(T('1. מתיחה', '1. Stretch'), fl(T('מתיחה', 'stretch'), '(' + r(gd, 2) + ' − ' + r(id, 2) + ') / ' + r(id, 2) + ' = ' + r(st, 1) + '%' + (st < 0 ? T(' · הטבעת גדולה מהחריץ', ' · the ring is larger than the groove') : ok(st <= stMax) + T(' (עד ⁦' + stMax + '%⁩)', ' (max ' + stMax + '%)'))) + fl(T('חתך אחרי מתיחה', 'section after stretch'), r(cs, 2) + ' × ' + r(st > 0 ? ratio : 1, 3) + ' = ' + r(cs2, 2) + ' mm')) +
      step(T('2. לחיצה', '2. Squeeze'), fl(T('לחיצה', 'squeeze'), r(cs2, 2) + ' − ' + r(h, 2) + ' = ' + r(sq, 2) + ' mm' + ok(sq > 0.1)) + fl('%', r(sq, 2) + ' / ' + r(cs2, 2) + ' = ' + r(sqp, 1) + '%' + ok(sqp >= lim[0] && sqp <= lim[2]) + T(' (⁦' + lim[0] + '–' + lim[2] + '%⁩, יעד ⁦' + lim[1] + '%⁩)', ' (' + lim[0] + '–' + lim[2] + '%, target ' + lim[1] + '%)'))) +
      step(T('3. מילוי', '3. Gland fill'), fl(T('מילוי', 'fill'), 'π × ' + r(cs2, 2) + '² / 4 / (' + r(h, 2) + ' × ' + r(w, 2) + ') = ' + r(fill, 1) + '%' + ok(fill >= 65 && fill <= 85) + T(' (⁦65–85%⁩, יעד ⁦75%⁩)', ' (65–85%, target 75%)'))) +
      step(T('4. שחילה', '4. Extrusion'), fl(T('רווח ⁦' + r(gap, 2) + '⁩ מ"מ', 'gap ' + r(gap, 2) + ' mm'), gapTxt)) +
      '<p class="ex-res">' + T('לחיצה ', 'Squeeze ') + L(r(sqp, 1) + '%') + ' · ' + T('מילוי ', 'fill ') + L(r(fill, 0) + '%') + '</p>';
  };
  /* ---------- batch 12: preheat by EN 1011-2 method B (CET), as given by Dillinger ---------- */
  CALC['preheat-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), v = {};
    ['c', 'mn', 'mo', 'cr', 'cu', 'ni', 'd', 'hd', 'q'].forEach(function (k) { v[k] = num(c, k); });
    if (['c', 'mn', 'mo', 'cr', 'cu', 'ni'].some(function (k) { return !(v[k] >= 0); }) || !(v.d > 0 && v.hd > 0 && v.q > 0)) { bad(out, 'צריך אחוזים לא שליליים ועובי, מימן והספק חום חיוביים.', 'Enter non-negative percentages and positive thickness, hydrogen and heat input.'); return; }
    var cet = v.c + (v.mn + v.mo) / 10 + (v.cr + v.cu) / 20 + v.ni / 40;
    var a1 = 697 * cet, a2 = 160 * Math.tanh(v.d / 35), a3 = 62 * Math.pow(v.hd, 0.35), a4 = (53 * cet - 32) * v.q, tp = a1 + a2 + a3 + a4 - 328;
    var warn = [];
    if (cet < 0.2 || cet > 0.5) { warn.push(T('⁦CET⁩ מחוץ לתחום ⁦0.2–0.5%⁩', 'CET outside 0.2–0.5%')); }
    if (v.d < 10 || v.d > 90) { warn.push(T('העובי מחוץ לתחום ⁦10–90⁩ מ"מ', 'thickness outside 10–90 mm')); }
    if (v.hd < 1 || v.hd > 20) { warn.push(T('המימן מחוץ לתחום ⁦1–20⁩', 'hydrogen outside 1–20')); }
    if (v.q < 0.5 || v.q > 4) { warn.push(T('הספק החום מחוץ לתחום ⁦0.5–4.0⁩', 'heat input outside 0.5–4.0')); }
    var res = tp <= 0 ? T('לפי הנוסחה לא נדרש חימום מוקדם (התוצאה ⁦' + r(tp, 0) + '°C⁩)', 'By the formula no preheat is needed (result ' + r(tp, 0) + ' °C)')
      : T('חימום מוקדם מזערי: ', 'Minimum preheat: ') + L(r(tp, 0) + ' °C');
    out.innerHTML =
      step(T('1. שווה ערך פחמן ⁦CET⁩', '1. Carbon equivalent CET'), fl('', 'CET = ' + r(v.c, 2) + ' + (' + r(v.mn, 2) + '+' + r(v.mo, 2) + ')/10 + (' + r(v.cr, 2) + '+' + r(v.cu, 2) + ')/20 + ' + r(v.ni, 2) + '/40 = ' + r(cet, 3) + '%')) +
      step(T('2. ארבעת האיברים', '2. The four terms'),
        fl(T('הרכב', 'composition'), '697 × ' + r(cet, 3) + ' = ' + r(a1, 1)) +
        fl(T('עובי', 'thickness'), '160 × tanh(' + r(v.d, 0) + '/35) = ' + r(a2, 1)) +
        fl(T('מימן', 'hydrogen'), '62 × ' + r(v.hd, 1) + '^0.35 = ' + r(a3, 1)) +
        fl(T('הספק חום', 'heat input'), '(53 × ' + r(cet, 3) + ' − 32) × ' + r(v.q, 2) + ' = ' + r(a4, 1))) +
      step(T('3. טמפרטורת חימום מוקדם', '3. Preheat temperature'), fl('', 'Tp = ' + r(a1, 1) + ' + ' + r(a2, 1) + ' + ' + r(a3, 1) + ' + (' + r(a4, 1) + ') − 328 = ' + r(tp, 0) + ' °C')) +
      '<p class="ex-res">' + res + '</p>' +
      (warn.length ? '<p class="ex-demo">' + T('מחוץ לתחום התוקף של הנוסחה: ', 'Outside the formula\'s validity range: ') + warn.join(' · ') + '</p>' : '') +
      '<p class="ex-demo">' + T('ככל שה-⁦CET⁩, העובי או המימן עולים, צריך יותר חימום. הספק חום גבוה מאט את הקירור ולכן מוריד את הדרישה.', 'Higher CET, thickness or hydrogen need more preheat. Higher heat input slows cooling and so lowers the requirement.') + '</p>';
  };
  /* ---------- batch 13: materials (metallurgy tab "figs") ---------- */
  var MAT13 = { st: [T('פלדה ⁦1018⁩', '1018 steel'), 7.87, 11.7, 51.9], al: [T('אלומיניום ⁦6061-T6⁩', '6061-T6 aluminium'), 2.70, 23.6, 167], ti: [T('⁦Ti-6Al-4V⁩', 'Ti-6Al-4V'), 4.43, 8.6, 6.7], cu: [T('נחושת ⁦Cu-OF⁩', 'Cu-OF copper'), 8.92, 17, 394] };
  CALC['tensile-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), d0 = num(c, 'd0'), l0 = num(c, 'l0'), fp = num(c, 'fp'), fm = num(c, 'fm'), lu = num(c, 'lu'), df = num(c, 'df'), dl = num(c, 'dl');
    if (!(d0 > 0 && l0 > 0 && fp > 0 && fm > 0 && lu > 0 && df > 0 && dl > 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var S0 = Math.PI * d0 * d0 / 4, rp = fp * 1000 / S0, rm = fm * 1000 / S0, A = (lu - l0) / l0 * 100, E = (df * 1000 / S0) / (dl / l0), k = l0 / Math.sqrt(S0);
    out.innerHTML =
      step(T('1. שטח החתך', '1. Cross-section'), fl('S0', 'π × ' + r(d0, 2) + '² / 4 = ' + r(S0, 2) + ' mm²') + fl(L('L0/√S0'), r(l0, 1) + ' / ' + r(Math.sqrt(S0), 3) + ' = ' + r(k, 2) + T(' (אורך פרופורציוני: ⁦5.65⁩)', ' (proportional: 5.65)'))) +
      step(T('2. גבול זרימה וחוזק מתיחה', '2. Yield and tensile strength'), fl('Rp0.2', r(fp * 1000, 0) + ' / ' + r(S0, 2) + ' = ' + r(rp, 0) + ' MPa') + fl('Rm', r(fm * 1000, 0) + ' / ' + r(S0, 2) + ' = ' + r(rm, 0) + ' MPa') + fl(L('Rp0.2/Rm'), r(rp / rm, 2))) +
      step(T('3. התארכות בשבר', '3. Elongation at break'), fl('A', '(' + r(lu, 1) + ' − ' + r(l0, 1) + ') / ' + r(l0, 1) + ' × 100 = ' + r(A, 1) + '%')) +
      step(T('4. מודול אלסטיות', "4. Young's modulus"), fl('E', '(' + r(df * 1000, 0) + ' / ' + r(S0, 2) + ') / (' + r(dl, 3) + ' / ' + r(l0, 1) + ') = ' + r(E / 1000, 0) + ' GPa')) +
      '<p class="ex-res">' + T('גבול זרימה ', 'Rp0.2 ') + L(r(rp, 0) + ' MPa') + T(' · חוזק מתיחה ', ' · Rm ') + L(r(rm, 0) + ' MPa') + T(' · התארכות ', ' · A ') + L(r(A, 1) + '%') + '</p>';
  };
  CALC['hard-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), bf = num(c, 'bf'), bd = num(c, 'bd'), bdd = num(c, 'bdd'), vf = num(c, 'vf'), v1 = num(c, 'v1'), v2 = num(c, 'v2'), rh = num(c, 'rh');
    if (!(bf > 0 && bd > 0 && bdd > 0 && bdd < bd && vf > 0 && v1 > 0 && v2 > 0 && rh >= 0)) { bad(out, 'צריך ערכים חיוביים, וקוטר השקע קטן מקוטר הכדור.', 'Enter positive values, with the dent smaller than the ball.'); return; }
    var root = Math.sqrt(bd * bd - bdd * bdd), hb = 0.102 * 2 * bf / (Math.PI * bd * (bd - root)), ratio = 0.102 * bf / (bd * bd);
    var dv = (v1 + v2) / 2, hv = 0.1891 * vf / (dv * dv), hrc = 100 - rh / 0.002;
    out.innerHTML =
      step(T('1. ברינל', '1. Brinell'), fl('HBW', '0.102 × 2 × ' + r(bf, 0) + ' / (π × ' + r(bd, 2) + ' × (' + r(bd, 2) + ' − ' + r(root, 3) + ')) = ' + r(hb, 0)) + fl(L('0.102·F/D²'), r(ratio, 1))) +
      step(T('2. ויקרס', '2. Vickers'), fl('d', '(' + r(v1, 3) + ' + ' + r(v2, 3) + ') / 2 = ' + r(dv, 3) + ' mm') + fl('HV', '0.1891 × ' + r(vf, 1) + ' / ' + r(dv, 3) + '² = ' + r(hv, 0))) +
      step(T('3. רוקוול ⁦C⁩', '3. Rockwell C'), fl('HRC', '100 − ' + r(rh, 3) + ' / 0.002 = ' + r(hrc, 1))) +
      '<p class="ex-res">' + L(r(hb, 0) + ' HBW') + ' · ' + L(r(hv, 0) + ' HV') + ' · ' + L(r(hrc, 1) + ' HRC') + '</p>' +
      '<p class="ex-demo">' + T('שלוש המדידות עצמאיות. המרה בין סולמות נעשית רק לפי טבלת המרה של התקן ולחומר המתאים.', 'The three measurements are independent. Converting between scales is done only with the standard\'s conversion table, for the right material.') + '</p>';
  };
  CALC['therm-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), m = sel(c, 'm'), l = num(c, 'l'), dt = num(c, 'dt'), t = num(c, 't'), M = MAT13[m];
    if (!M || !(l > 0 && t > 0) || isNaN(dt)) { bad(out, 'צריך אורך ועובי חיוביים ושינוי טמפרטורה.', 'Enter a positive length and thickness and a temperature change.'); return; }
    var dL = M[2] * 1e-6 * l * dt, q = M[3] * dt / (t / 1000);
    var rows = Object.keys(MAT13).map(function (k) { var X = MAT13[k]; return '<tr' + (k === m ? ' style="font-weight:700"' : '') + '><td class="k">' + X[0] + '</td><td>' + r(X[2], 1) + '</td><td>' + r(X[2] * 1e-6 * l * dt, 3) + '</td><td>' + r(X[3], 1) + '</td><td>' + r(X[3] * dt / (t / 1000) / 1000, 1) + '</td></tr>'; }).join('');
    out.innerHTML =
      step(T('1. התארכות', '1. Expansion'), fl('ΔL', r(M[2], 1) + '×10⁻⁶ × ' + r(l, 0) + ' × ' + r(dt, 0) + ' = ' + r(dL, 3) + ' mm')) +
      step(T('2. שטף חום דרך הדופן', '2. Heat flux through the wall'), fl('q', r(M[3], 1) + ' × ' + r(dt, 0) + ' / ' + r(t / 1000, 4) + ' = ' + r(q / 1000, 1) + ' kW/m²')) +
      '<table class="ex-t"><tr><th>' + T('חומר', 'Material') + '</th><th>α (10⁻⁶/K)</th><th>ΔL (mm)</th><th>k (W/m·K)</th><th>q (kW/m²)</th></tr>' + rows + '</table>' +
      '<p class="ex-res">' + T('התארכות ', 'ΔL = ') + L(r(dL, 3) + ' mm') + T(' · שטף חום ', ' · q = ') + L(r(q / 1000, 1) + ' kW/m²') + '</p>';
  };
  CALC['dens-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), a = num(c, 'a'), b = num(c, 'b'), h = num(c, 'c'), n = num(c, 'n'), hd = num(c, 'hd'), m = sel(c, 'm'), M = MAT13[m];
    if (!M || !(a > 0 && b > 0 && h > 0 && n >= 0 && hd >= 0)) { bad(out, 'צריך מידות חיוביות.', 'Enter positive dimensions.'); return; }
    var V0 = a * b * h, Vh = n * Math.PI * hd * hd / 4 * h, V = V0 - Vh;
    if (!(V > 0)) { bad(out, 'החורים גדולים מהגוש.', 'The holes are larger than the block.'); return; }
    var rows = Object.keys(MAT13).map(function (k) { var X = MAT13[k]; return '<tr' + (k === m ? ' style="font-weight:700"' : '') + '><td class="k">' + X[0] + '</td><td>' + r(X[1], 2) + '</td><td>' + r(V / 1000 * X[1], 0) + '</td></tr>'; }).join('');
    out.innerHTML =
      step(T('1. נפח', '1. Volume'), fl(T('גוש', 'block'), r(a, 0) + ' × ' + r(b, 0) + ' × ' + r(h, 0) + ' = ' + r(V0, 0) + ' mm³') + fl(T('חורים', 'holes'), r(n, 0) + ' × π × ' + r(hd, 1) + '² / 4 × ' + r(h, 0) + ' = ' + r(Vh, 0) + ' mm³') + fl('V', r(V, 0) + ' mm³ = ' + r(V / 1000, 1) + ' cm³')) +
      step(T('2. מסה', '2. Mass'), fl('m', r(V / 1000, 1) + ' cm³ × ' + r(M[1], 2) + ' g/cm³ = ' + r(V / 1000 * M[1], 0) + ' g')) +
      '<table class="ex-t"><tr><th>' + T('חומר', 'Material') + '</th><th>ρ (g/cm³)</th><th>' + T('מסה (גרם)', 'mass (g)') + '</th></tr>' + rows + '</table>' +
      '<p class="ex-res">' + T('מסה ', 'm = ') + L(r(V / 1000 * M[1] / 1000, 3) + ' kg') + '</p>';
  };
  CALC['mrr-ex'] = function (c) {   // batch 14: material removal rate (Sandvik formulas)
    var out = c.querySelector('[data-ex="out"]'), m = sel(c, 'm'), vc = num(c, 'vc'), ap = num(c, 'ap'), fn = num(c, 'fn'), ae = num(c, 'ae'), D = num(c, 'D'), z = num(c, 'z'), fz = num(c, 'fz'), V = num(c, 'V');
    if (!(vc > 0 && ap > 0 && V > 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var Q, h = '';
    if (m === 't') {
      if (!(fn > 0)) { bad(out, 'צריך הזנה לסיבוב חיובית.', 'Enter a positive feed per revolution.'); return; }
      Q = vc * ap * fn;
      h = step(T('1. קצב הסרה בחריטה', '1. Turning removal rate'), fl('Q', 'vc · ap · fn = ' + r(vc, 0) + ' × ' + r(ap, 2) + ' × ' + r(fn, 3) + ' = ' + r(Q, 1) + ' cm³/min'));
    } else {
      if (!(ae > 0 && D > 0 && z >= 1 && fz > 0)) { bad(out, 'צריך ⁦ae⁩, ⁦D⁩, ⁦z⁩ ו-⁦fz⁩ חיוביים.', 'Enter positive ae, D, z and fz.'); return; }
      if (ae > D) { bad(out, '⁦ae⁩ לא יכול להיות גדול מהקוטר.', 'ae cannot exceed the diameter.'); return; }
      var n = 1000 * vc / (Math.PI * D), vf = fz * z * n;
      Q = ap * ae * vf / 1000;
      h = step(T('1. סל"ד והזנת שולחן', '1. Spindle speed and table feed'), fl('n', '1000 · ' + r(vc, 0) + ' / (π · ' + r(D, 1) + ') = ' + r(n, 0) + ' rpm') + fl('vf', r(fz, 3) + ' × ' + r(z, 0) + ' × ' + r(n, 0) + ' = ' + r(vf, 0) + ' mm/min')) +
          step(T('2. קצב הסרה בכרסום', '2. Milling removal rate'), fl('Q', 'ap · ae · vf / 1000 = ' + r(ap, 2) + ' × ' + r(ae, 2) + ' × ' + r(vf, 0) + ' / 1000 = ' + r(Q, 1) + ' cm³/min'));
    }
    var t = V / Q;
    out.innerHTML = h + step(T((m === 't' ? '2' : '3') + '. זמן להסרת הנפח', (m === 't' ? '2' : '3') + '. Time to remove the volume'), fl('t', r(V, 1) + ' / ' + r(Q, 1) + ' = ' + r(t, 2) + ' min')) +
      '<p class="ex-res">' + L('Q = ' + (r(Q, 1) + ' cm³/min')) + ' · ' + T('זמן ', 't = ') + L(r(t, 2) + ' min') + '</p>' +
      '<p class="ex-demo">' + T('זמן חיתוך תאורטי בלבד.', 'Theoretical cutting time only.') + '</p>';
  };
  CALC['defl-ex'] = function (c) {   // batch 14: cantilever deflection of an end mill (Mitsubishi Materials)
    var out = c.querySelector('[data-ex="out"]'), D = num(c, 'D'), Lh = num(c, 'L'), F = num(c, 'F'), E = +sel(c, 'E');
    if (!(D > 0 && Lh > 0 && F > 0 && E > 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var Em = E * 1000, rows = [0.8, 0.7].map(function (k) { var De = k * D, I = Math.PI * Math.pow(De, 4) / 64, y = F * Math.pow(Lh, 3) / (3 * Em * I); return [k, De, I, y]; });
    var y2 = F * Math.pow(Lh / 2, 3) / (3 * Em * Math.PI * Math.pow(0.8 * D, 4) / 64);
    out.innerHTML =
      step(T('1. קוטר שקול ומומנט התמד', '1. Equivalent diameter and second moment'), rows.map(function (q) { return fl(T('ב-', 'at ') + r(q[0] * 100, 0) + '%', 'D = ' + r(q[1], 2) + ' mm, I = π·D⁴/64 = ' + r(q[2], 1) + ' mm⁴'); }).join('')) +
      step(T('2. כפיפה בקצה', '2. Tip deflection'), fl('δ', 'F·L³ / (3·E·I), E = ' + r(E, 0) + ' GPa = ' + r(Em, 0) + ' N/mm²') + rows.map(function (q) { return fl(r(q[0] * 100, 0) + '%', r(F, 0) + ' × ' + r(Lh, 0) + '³ / (3 × ' + r(Em, 0) + ' × ' + r(q[2], 1) + ') = ' + r(q[3] * 1000, 1) + ' µm'); }).join('')) +
      step(T('3. אם מקצרים את הבליטה בחצי', '3. Halving the overhang'), fl('δ', r(y2 * 1000, 1) + ' µm') + '<p>' + T('פי ⁦8⁩ פחות, כי הכפיפה תלויה ב-⁦L³⁩.', '8 times less, because deflection goes with L³.') + '</p>') +
      '<p class="ex-res">' + L('δ ≈ ' + (r(rows[0][3] * 1000, 0) + '–' + r(rows[1][3] * 1000, 0) + ' µm')) + '</p>';
  };
  CALC['runout-ex'] = function (c) {   // batch 14: two-flute chip load with runout (geometry)
    var out = c.querySelector('[data-ex="out"]'), fz = num(c, 'fz'), t = num(c, 'tir');
    if (!(fz > 0 && t >= 0)) { bad(out, 'צריך הזנה חיובית וזריקה לא שלילית.', 'Enter a positive feed and a non-negative runout.'); return; }
    var hi = fz + t, lo = fz - t, cut = lo > 0;
    if (!cut) { hi = 2 * fz; lo = 0; }
    out.innerHTML =
      step(T('1. עומס כל שן', '1. Load on each tooth'), fl(T('ארוכה', 'long'), (cut ? r(fz, 3) + ' + ' + r(t, 3) + ' = ' : '2 × ' + r(fz, 3) + ' = ') + r(hi, 3) + ' mm') +
        fl(T('קצרה', 'short'), cut ? r(fz, 3) + ' − ' + r(t, 3) + ' = ' + r(lo, 3) + ' mm' : '<span dir="' + (EN ? 'ltr' : 'rtl') + '">' + T('לא חותכת (⁦TIR ≥ fz⁩)', 'does not cut (TIR ≥ fz)') + '</span>')) +
      step(T('2. השוואה לכלי בלי זריקה', '2. Against a tool with no runout'), fl(T('שן ארוכה', 'long tooth'), r(hi / fz * 100, 0) + '% ' + T('מ-⁦fz⁩', 'of fz')) +
        (cut ? fl(T('יחס', 'ratio'), r(hi / lo, 2) + ' : 1') : '')) +
      '<p class="ex-res">' + T('השן הארוכה נושאת ', 'The long tooth carries ') + L(r(hi / (hi + lo) * 100, 0) + '%') + T(' מהעבודה', ' of the work') + '</p>';
  };
  CALC['g83-ex'] = function (c) {   // batch 14: G83 peck sequence (Haas)
    var out = c.querySelector('[data-ex="out"]'), z = num(c, 'z'), R = num(c, 'r'), q = num(c, 'q'), F = num(c, 'f'), d = num(c, 'd');
    if (!(z > 0 && R >= 0 && q > 0 && F > 0 && d >= 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    if (d >= q) { bad(out, 'מרווח החזרה צריך להיות קטן מעומק הניקור.', 'The return clearance must be smaller than the peck depth.'); return; }
    var depths = [], zz = R;
    while (zz > -z + 1e-9 && depths.length < 200) { zz = Math.max(zz - q, -z); depths.push(zz); }
    if (depths.length >= 200) { bad(out, 'יותר מדי ניקורים. הגדל את ⁦Q⁩.', 'Too many pecks. Increase Q.'); return; }
    var n = depths.length, feed = (R + z) + (n - 1) * d, moves = 1 + n + (n - 1) * 2 + 1;
    var g = function (x) { var t = String(+(+x).toFixed(3)); return t.indexOf('.') < 0 ? t + '.' : t; };
    var list = depths.map(function (v) { return 'Z' + g(v); }).join('  ');
    out.innerHTML =
      step(T('1. השורה בתוכנית', '1. The program line'), fl('', 'G98 G83 Z-' + g(z) + ' R' + g(R) + ' Q' + g(q) + ' F' + r(F, 0))) +
      step(T('2. עומק כל ניקור', '2. Depth of each peck'), fl('n = ' + n, list)) +
      step(T('3. אורך וזמן בהזנה', '3. Feed length and time'), fl(T('אורך', 'length'), '(' + r(R, 2) + ' + ' + r(z, 2) + ') + (' + n + ' − 1) × ' + r(d, 2) + ' = ' + r(feed, 2) + ' mm') +
        fl(T('זמן', 'time'), r(feed, 2) + ' / ' + r(F, 0) + ' = ' + r(feed / F * 60, 1) + ' s')) +
      step(T('4. כמה תנועות השורה מחליפה', '4. How many moves the line replaces'), '<p>' + T('ירידה ל-⁦R⁩, ', 'rapid to R, ') + L(n) + T(' קידוחים, ', ' feeds, ') + L(2 * (n - 1)) + T(' נסיגות וחזרות וחזרה סופית: ', ' retracts and returns, and a final return: ') + L(moves) + T(' תנועות', ' moves') + '</p>') +
      '<p class="ex-res">' + L(n) + T(' ניקורים · ', ' pecks · ') + L(r(feed / F * 60, 1) + ' s') + T(' בהזנה', ' at feed') + '</p>';
  };
  CALC['dshift-ex'] = function (c) {   // batch 15: datum shift at MMB (Eng-Tips example)
    var out = c.querySelector('[data-ex="out"]'), k = sel(c, 'k'), mmc = num(c, 'mmc'), t = num(c, 't'), act = num(c, 'act');
    if (!(mmc > 0 && t >= 0 && act > 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var hole = k !== 's', mmb = hole ? mmc - t : mmc + t, sh = hole ? act - mmb : mmb - act;
    if (hole && act < mmc - 1e-9) { bad(out, 'קדח קטן ממצב החומר המרבי שלו נפסל במידה.', 'A hole smaller than its maximum material size fails on size.'); return; }
    if (!hole && act > mmc + 1e-9) { bad(out, 'פין גדול ממצב החומר המרבי שלו נפסל במידה.', 'A pin larger than its maximum material size fails on size.'); return; }
    out.innerHTML =
      step(T('1. גבול החומר המרבי', '1. Maximum material boundary'), fl('MMB', (hole ? r(mmc, 3) + ' − ' + r(t, 3) : r(mmc, 3) + ' + ' + r(t, 3)) + ' = Ø' + r(mmb, 3) + ' mm') +
        '<p>' + T('זה הקוטר של ' + (hole ? 'פין' : 'תותב') + ' המדמה.', 'That is the diameter of the simulator ' + (hole ? 'pin' : 'bushing') + '.') + '</p>') +
      step(T('2. ההזזה המותרת', '2. Allowed shift'), fl(T('קוטר', 'diameter'), (hole ? r(act, 3) + ' − ' + r(mmb, 3) : r(mmb, 3) + ' − ' + r(act, 3)) + ' = Ø' + r(sh, 3) + ' mm') +
        fl(T('לכל כיוון', 'each way'), r(sh, 3) + ' / 2 = ' + r(sh / 2, 3) + ' mm')) +
      step(T('3. מה זה לא', '3. What it is not'), '<p>' + T('זה לא בונוס: הסבולת של החורים בדוגמה לא גדלה. כל הדוגמה זזה יחד ביחס ל-⁦Datum B⁩.', 'Not a bonus: the pattern holes\' tolerance does not grow. The whole pattern moves together relative to datum B.') + '</p>') +
      '<p class="ex-res">' + T('הזזה ', 'Shift ') + L('Ø' + r(sh, 3) + ' mm') + '</p>';
  };
  CALC['btf-ex'] = function (c) {   // batch 16: buy-to-fly ratio
    var out = c.querySelector('[data-ex="out"]'), a = num(c, 'a'), b = num(c, 'b'), h = num(c, 'c'), M = MAT13[sel(c, 'm')], mp = num(c, 'mp'), pr = num(c, 'pr');
    if (!M || !(a > 0 && b > 0 && h > 0 && mp > 0 && pr >= 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var V = a * b * h / 1000, mr = V * M[1] / 1000;
    if (mp >= mr) { bad(out, 'החלק כבד מחומר הגלם. בדקו את המידות.', 'The part is heavier than the blank. Check the sizes.'); return; }
    var rt = mr / mp, ch = mr - mp;
    out.innerHTML =
      step(T('1. משקל הגלם', '1. Blank mass'), fl('V', r(a, 0) + ' × ' + r(b, 0) + ' × ' + r(h, 0) + ' = ' + r(V, 0) + ' cm³') + fl('m', r(V, 0) + ' × ' + r(M[1], 2) + ' g/cm³ = ' + r(mr, 2) + ' kg')) +
      step(T('2. היחס', '2. The ratio'), fl('B/F', r(mr, 2) + ' / ' + r(mp, 2) + ' = ' + r(rt, 1))) +
      step(T('3. שבבים', '3. Chips'), fl(T('משקל', 'mass'), r(ch, 2) + ' kg = ' + r(ch / mr * 100, 0) + '%') + fl(T('עלות', 'cost'), r(ch, 2) + ' × ' + r(pr, 0) + ' = ' + r(ch * pr, 0) + ' ₪')) +
      '<p class="ex-res">' + T('יחס ', 'Ratio ') + L(r(rt, 1) + ' : 1') + '</p>';
  };
  CALC['rma-ex'] = function (c) {   // batch 16: raw casting size per ISO 8062
    var out = c.querySelector('[data-ex="out"]'), k = sel(c, 'k'), F = num(c, 'F'), A = num(c, 'rma'), C = num(c, 'ct');
    if (!(F > 0 && A >= 0 && C >= 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    var R, f;
    if (k === 'int2') { R = F - 2 * A - C / 2; f = 'F − 2·RMA − CT/2 = ' + r(F, 2) + ' − 2×' + r(A, 2) + ' − ' + r(C, 2) + '/2'; }
    else if (k === 'ext1') { R = F + A + C / 2; f = 'F + RMA + CT/2 = ' + r(F, 2) + ' + ' + r(A, 2) + ' + ' + r(C, 2) + '/2'; }
    else { R = F + 2 * A + C / 2; f = 'F + 2·RMA + CT/2 = ' + r(F, 2) + ' + 2×' + r(A, 2) + ' + ' + r(C, 2) + '/2'; }
    if (!(R > 0)) { bad(out, 'התוצאה לא חיובית. בדקו את הערכים.', 'The result is not positive. Check the values.'); return; }
    out.innerHTML =
      step(T('1. גודל היציקה', '1. Raw casting size'), fl('R', f + ' = ' + r(R, 2) + ' mm')) +
      step(T('2. הסבולת על היציקה', '2. Tolerance on the casting'), fl('R', r(R, 2) + ' ± ' + r(C / 2, 2) + ' mm')) +
      '<p class="ex-res">' + T('גודל היציקה ', 'R = ') + L(r(R, 2) + ' mm') + '</p>';
  };
  var KT16 = { air: { soft: [0.33, 0.40, 0.50], med: [0.38, 0.43, 0.50], hard: [0.40, 0.45, 0.50] },
               bot: { soft: [0.42, 0.46, 0.50], med: [0.44, 0.47, 0.50], hard: [0.46, 0.48, 0.50] },
               coin: { soft: [0.38, 0.44, 0.50], med: [0.41, 0.46, 0.50], hard: [0.44, 0.47, 0.50] } };
  CALC['kfac-ex'] = function (c) {   // batch 16: bend allowance and flat length (METU table, SOLIDWORKS formula)
    var out = c.querySelector('[data-ex="out"]'), t = num(c, 't'), R = num(c, 'r'), A = num(c, 'ang'), l1 = num(c, 'l1'), l2 = num(c, 'l2'), km = num(c, 'km');
    if (!(t > 0 && R >= 0 && A > 0 && A < 180 && l1 > 0 && l2 > 0)) { bad(out, 'צריך ערכים חיוביים וזווית בין ⁦0⁩ ל-⁦180⁩.', 'Enter positive values and an angle between 0 and 180.'); return; }
    var row = KT16[sel(c, 'meth')][sel(c, 'mat')], q = R / t, ki = q <= 1 ? 0 : (q <= 3 ? 1 : 2), K = row[ki], man = km >= 0 && km <= 1 && String(c.querySelector('[data-ex="km"]').value) !== '';
    if (man) K = km;
    var BA = Math.PI * (R + K * t) * A / 180, OS = Math.tan(A * Math.PI / 360) * (R + t), BD = 2 * OS - BA, Lf = l1 + l2 - BD;
    if (!(Lf > 0)) { bad(out, 'השפות קצרות מדי לכיפוף הזה.', 'The flanges are too short for this bend.'); return; }
    var rng = [T('עד ⁦T⁩', 'up to T'), T('בין ⁦T⁩ ל-⁦3T⁩', 'T to 3T'), T('מעל ⁦3T⁩', 'over 3T')][ki];
    out.innerHTML =
      step(T('1. מקדם ⁦K⁩', '1. K-factor'), fl('R/T', r(R, 2) + ' / ' + r(t, 2) + ' = ' + r(q, 2)) + '<p>' + (man ? T('⁦K⁩ שהוזן ידנית.', 'K entered by hand.') : T('מהטבלה, טווח ', 'from the table, range ') + rng + '.') + '</p>' + fl('K', r(K, 2))) +
      step(T('2. תוספת הכיפוף', '2. Bend allowance'), fl('BA', 'π·(' + r(R, 2) + ' + ' + r(K, 2) + '×' + r(t, 2) + ')·' + r(A, 0) + '/180 = ' + r(BA, 2) + ' mm')) +
      step(T('3. ניכוי הכיפוף', '3. Bend deduction'), fl('OSSB', 'tan(' + r(A / 2, 1) + '°)·(' + r(R, 2) + ' + ' + r(t, 2) + ') = ' + r(OS, 2) + ' mm') + fl('BD', '2×' + r(OS, 2) + ' − ' + r(BA, 2) + ' = ' + r(BD, 2) + ' mm')) +
      step(T('4. אורך הפריסה', '4. Flat length'), fl('L', r(l1, 1) + ' + ' + r(l2, 1) + ' − ' + r(BD, 2) + ' = ' + r(Lf, 2) + ' mm')) +
      '<p class="ex-res">' + T('אורך פריסה ', 'Flat length ') + L(r(Lf, 2) + ' mm') + '</p>';
  };
  CALC['pct-ex'] = function (c) {   // batch 17: percentage of thread (Sandvik Coromant, cutting tap)
    var out = c.querySelector('[data-ex="out"]'), D = num(c, 'd'), P = num(c, 'p'), dr = num(c, 'dr'), pc = num(c, 'pc');
    if (!(D > 0 && P > 0 && dr > 0 && pc > 0)) { bad(out, 'צריך ערכים חיוביים.', 'Enter positive values.'); return; }
    if (dr >= D) { bad(out, 'הקדח גדול מהקוטר הנומינלי.', 'The drill is larger than the nominal diameter.'); return; }
    var pct = 76.98 * (D - dr) / P, dt = D - pc * P / 76.98, d1 = D - 1.0825 * P;
    var note = pct > 100 ? T('מעל ⁦100%⁩: הקדח קטן מדי, והמברז יחתוך יותר מהשן המלאה.', 'Over 100%: the drill is too small and the tap cuts beyond the full tooth.') : '';
    out.innerHTML =
      step(T('1. אחוז עומק החוט', '1. Percentage of thread'), fl('%', '76.98 × (' + r(D, 2) + ' − ' + r(dr, 2) + ') / ' + r(P, 2) + ' = ' + r(pct, 1) + '%') + (note ? '<p>' + note + '</p>' : '')) +
      step(T('2. קדח לאחוז הרצוי', '2. Drill for the target'), fl(T('קדח', 'drill'), r(D, 2) + ' − ' + r(pc, 0) + ' × ' + r(P, 2) + ' / 76.98 = ' + r(dt, 2) + ' mm')) +
      step(T('3. להשוואה', '3. For comparison'), fl('D₁', r(D, 2) + ' − 1.0825 × ' + r(P, 2) + ' = ' + r(d1, 3) + ' mm') + fl(T('אחוז ב-⁦D₁⁩', '% at D₁'), r(76.98 * 1.0825, 1) + '%')) +
      '<p class="ex-res">' + T('אחוז עומק החוט ', 'Percentage of thread ') + L(r(pct, 1) + '%') + '</p>';
  };
  CALC['roll-ex'] = function (c) {   // batch 17: rolling blank close to the pitch diameter
    var out = c.querySelector('[data-ex="out"]'), d = num(c, 'd'), P = num(c, 'p');
    if (!(d > 0 && P > 0 && P < d / 2)) { bad(out, 'צריך קוטר וצעד חיוביים, וצעד קטן מחצי הקוטר.', 'Enter a positive diameter and a pitch under half of it.'); return; }
    var d2 = d - 0.6495 * P, d1 = d - 1.0825 * P;
    out.innerHTML =
      step(T('1. קוטר הפסיעה', '1. Pitch diameter'), fl('d₂', r(d, 2) + ' − 0.6495 × ' + r(P, 2) + ' = ' + r(d2, 3) + ' mm')) +
      step(T('2. הגלם', '2. The blank'), '<p>' + T('בגלגול: קרוב ל-⁦' + r(d2, 2) + '⁩ מ"מ, ומכוונים בניסיון. בחריטה: ⁦' + r(d, 2) + '⁩ מ"מ.', 'Rolling: close to ' + r(d2, 2) + ' mm, tuned by trial. Cutting: ' + r(d, 2) + ' mm.') + '</p>' + fl('d − d₂', r(d - d2, 3) + ' mm')) +
      step(T('3. קוטר הליבה', '3. Minor diameter'), fl('d₁', r(d, 2) + ' − 1.0825 × ' + r(P, 2) + ' = ' + r(d1, 3) + ' mm')) +
      '<p class="ex-res">' + T('גלם לגלגול ≈ ', 'Rolling blank ≈ ') + L(r(d2, 2) + ' mm') + '</p>';
  };
  CALC['eng-ex'] = function (c) {   // batch 17: minimum engagement length (RoyMech; ISO 898-1 stress area)
    var out = c.querySelector('[data-ex="out"]'), D = num(c, 'd'), P = num(c, 'p'), m = sel(c, 'm');
    if (!(D > 0 && P > 0 && P < D / 2)) { bad(out, 'צריך קוטר וצעד חיוביים, וצעד קטן מחצי הקוטר.', 'Enter a positive diameter and a pitch under half of it.'); return; }
    var k = { st: 1, ci: 1.5, al: 2 }[m] || 1, At = 0.7854 * Math.pow(D - 0.9382 * P, 2), d2 = D - 0.64952 * P, Le = 2 * At / (0.5 * Math.PI * d2), Lr = k * D, Lm = Math.max(Le, Lr);
    out.innerHTML =
      step(T('1. שטח המאמץ של הבורג', '1. Bolt stress area'), fl('At', '0.7854 × (' + r(D, 2) + ' − 0.9382 × ' + r(P, 2) + ')² = ' + r(At, 1) + ' mm²')) +
      step(T('2. אורך שבו הגזירה כפולה מהמתיחה', '2. Length for twice the shear area'), fl('d₂', r(D, 2) + ' − 0.64952 × ' + r(P, 2) + ' = ' + r(d2, 3) + ' mm') + fl('Le', '2 × ' + r(At, 1) + ' / (0.5 × π × ' + r(d2, 3) + ') = ' + r(Le, 1) + ' mm')) +
      step(T('3. כלל האצבע לחומר', '3. Rule of thumb for the material'), fl('Le', r(k, 1) + ' × ' + r(D, 2) + ' = ' + r(Lr, 1) + ' mm')) +
      '<p class="ex-res">' + T('אורך השקעה מומלץ ', 'Recommended engagement ') + L(r(Lm, 1) + ' mm') + '</p>';
  };
  function ils(x) { return r(x, x >= 100 ? 0 : 2) + ' ₪'; }   // batch 18 money format
  CALC['lc-ex'] = function (c) {   // batch 18: learning curve, unit (Crawford) model
    var out = c.querySelector('[data-ex="out"]'), t1 = num(c, 't1'), rr = num(c, 'r'), n = Math.round(num(c, 'n'));
    if (!(t1 > 0 && rr > 0 && rr <= 100 && n >= 1 && n <= 100000)) { bad(out, 'צריך זמן חיובי, שיעור בין ⁦1⁩ ל-⁦100⁩ ומספר יחידה עד ⁦100,000⁩.', 'Enter a positive time, a rate from 1 to 100 and a unit number up to 100,000.'); return; }
    var b = Math.log(rr / 100) / Math.LN2, tn = t1 * Math.pow(n, b), tot = 0;
    for (var i = 1; i <= n; i++) { tot += t1 * Math.pow(i, b); }
    out.innerHTML =
      step(T('1. שיפוע העקומה', '1. Curve slope'), fl('b', 'log(' + r(rr / 100, 2) + ') / log 2 = ' + r(b, 4))) +
      step(T('2. זמן היחידה', '2. Unit time'), fl('Tn', r(t1, 2) + ' × ' + n + '^' + r(b, 4) + ' = ' + r(tn, 2) + ' h')) +
      step(T('3. זמן כולל וממוצע', '3. Total and average'), fl('Σ', r(tot, 1) + ' h') + fl(T('ממוצע', 'average'), r(tot, 1) + ' / ' + n + ' = ' + r(tot / n, 2) + ' h')) +
      '<p class="ex-res">' + T('יחידה ⁦' + n + '⁩: ', 'Unit ' + n + ': ') + L(r(tn, 2) + ' h') + '</p>';
  };
  CALC['quote-ex'] = function (c) {   // batch 18: quote breakdown with overhead and profit
    var out = c.querySelector('[data-ex="out"]'), m = num(c, 'mat'), S = num(c, 'set'), cy = num(c, 'cyc'), R = num(c, 'rate'), fi = num(c, 'fin'), ins = num(c, 'insp'), oh = num(c, 'oh'), pr = num(c, 'pr'), q = Math.round(num(c, 'q'));
    if (!(m >= 0 && S >= 0 && cy >= 0 && R >= 0 && fi >= 0 && ins >= 0 && oh >= 0 && pr >= 0 && q >= 1)) { bad(out, 'צריך ערכים לא שליליים וכמות של לפחות ⁦1⁩.', 'Enter non-negative values and a quantity of at least 1.'); return; }
    var mach = cy / 60 * R, sq = S / q, iq = ins / q, d = m + sq + mach + fi + iq, full = d * (1 + oh / 100), price = full * (1 + pr / 100);
    if (!(price > 0)) { bad(out, 'כל הרכיבים אפס.', 'All items are zero.'); return; }
    var pc = function (x) { return r(x / price * 100, 0) + '%'; };
    out.innerHTML =
      step(T('1. עלות ישירה ליחידה', '1. Direct cost per part'), fl(T('העמדה', 'setup'), r(S, 0) + ' / ' + q + ' = ' + ils(sq)) + fl(T('מכונה', 'machine'), r(cy, 1) + '/60 × ' + r(R, 0) + ' = ' + ils(mach)) + fl(T('בדיקה', 'inspection'), r(ins, 0) + ' / ' + q + ' = ' + ils(iq)) +
        fl(T('ישירה', 'direct'), r(m, 2) + ' + ' + r(sq, 2) + ' + ' + r(mach, 2) + ' + ' + r(fi, 2) + ' + ' + r(iq, 2) + ' = ' + ils(d))) +
      step(T('2. תקורה ורווח', '2. Overhead and profit'), fl(T('מלאה', 'full'), r(d, 2) + ' × ' + r(1 + oh / 100, 2) + ' = ' + ils(full)) + fl(T('מחיר', 'price'), r(full, 2) + ' × ' + r(1 + pr / 100, 2) + ' = ' + ils(price))) +
      step(T('3. חלק כל רכיב במחיר', '3. Share of each item'), '<p>' + T('חומר ', 'Material ') + L(pc(m * (1 + oh / 100) * (1 + pr / 100))) + T(', העמדה ', ', setup ') + L(pc(sq * (1 + oh / 100) * (1 + pr / 100))) + T(', מכונה ', ', machine ') + L(pc(mach * (1 + oh / 100) * (1 + pr / 100))) + T(' (כולל תקורה ורווח).', ' (with overhead and profit).') + '</p>') +
      '<p class="ex-res">' + T('מחיר ליחידה ', 'Unit price ') + L(ils(price)) + T(', להזמנה ', ', order ') + L(ils(price * q)) + '</p>';
  };
  CALC['pb-ex'] = function (c) {   // batch 18: price breaks, unit = (F/Q + v)(1 + profit)
    var out = c.querySelector('[data-ex="out"]'), F = num(c, 'F'), v = num(c, 'v'), pr = num(c, 'pr');
    if (!(F >= 0 && v >= 0 && pr >= 0 && F + v > 0)) { bad(out, 'צריך ערכים לא שליליים.', 'Enter non-negative values.'); return; }
    var Q = [1, 10, 50, 100, 500], rows = '', p1 = (F + v) * (1 + pr / 100);
    Q.forEach(function (q) { var u = (F / q + v) * (1 + pr / 100); rows += fl('Q = ' + q, '(' + r(F, 0) + '/' + q + ' + ' + r(v, 2) + ') × ' + r(1 + pr / 100, 2) + ' = ' + ils(u) + '  (' + r(u / p1 * 100, 0) + '%)'); });
    var u500 = (F / 500 + v) * (1 + pr / 100);
    out.innerHTML = step(T('1. מחיר יחידה לכל מדרגה', '1. Unit price per tier'), rows) +
      step(T('2. הגבול התחתון', '2. The floor'), '<p>' + T('בכמות גדולה מאוד המחיר מתקרב ל-⁦' + ils(v * (1 + pr / 100)) + '⁩: העלות המשתנה עם הרווח.', 'At very large quantities the price approaches ' + ils(v * (1 + pr / 100)) + ': the variable cost with profit.') + '</p>') +
      '<p class="ex-res">' + T('מ-⁦1⁩ ל-⁦500⁩: ', 'From 1 to 500: ') + L(ils(p1) + ' → ' + ils(u500)) + '</p>';
  };
  CALC['amort-ex'] = function (c) {   // batch 18: tooling amortization
    var out = c.querySelector('[data-ex="out"]'), C = num(c, 'C'), S = num(c, 'S'), N = Math.round(num(c, 'N')), v = num(c, 'v');
    if (!(C > 0 && S >= 0 && S < C && N >= 1 && v >= 0)) { bad(out, 'צריך עלות כלי חיובית, ערך שייר קטן ממנה ולפחות חלק אחד.', 'Enter a positive tool cost, a salvage value below it and at least one part.'); return; }
    var a = (C - S) / N, u = v + a;
    out.innerHTML =
      step(T('1. הפחתה לחלק', '1. Amortization per part'), fl(T('הפחתה', 'per part'), '(' + r(C, 0) + ' − ' + r(S, 0) + ') / ' + N + ' = ' + ils(a))) +
      step(T('2. עלות יחידה', '2. Unit cost'), fl(T('יחידה', 'unit'), r(v, 2) + ' + ' + r(a, 2) + ' = ' + ils(u)) + '<p>' + T('הכלי הוא ⁦' + r(a / u * 100, 0) + '%⁩ מעלות היחידה. כשמכפילים את הכמות, החלק שלו יורד לחצי.', 'The tool is ' + r(a / u * 100, 0) + '% of the unit cost. Double the quantity and its share halves.') + '</p>') +
      '<p class="ex-res">' + T('עלות יחידה ', 'Unit cost ') + L(ils(u)) + '</p>';
  };
  CALC['mhr-ex'] = function (c) {   // batch 18: machine hour rate (aPriori components, Symestic energy)
    var out = c.querySelector('[data-ex="out"]'), P = num(c, 'P'), S = num(c, 'S'), Ly = num(c, 'L'), i = num(c, 'i'), A = num(c, 'A'), ac = num(c, 'ac'), m = num(c, 'm'), kw = num(c, 'kw'), e = num(c, 'e'), h = num(c, 'h');
    if (!(P > 0 && S >= 0 && S < P && Ly > 0 && i >= 0 && A >= 0 && ac >= 0 && m >= 0 && kw >= 0 && e >= 0 && h > 0)) { bad(out, 'צריך מחיר חיובי, ערך שייר קטן ממנו ושעות חיוביות.', 'Enter a positive price, a salvage value below it and positive hours.'); return; }
    var dep = (P - S) / Ly, int = (P + S) / 2 * i / 100, sp = A * ac, mt = P * m / 100, en = kw * h * e, tot = dep + int + sp + mt + en, rate = tot / h;
    var row = function (lb, f, x) { return fl(lb, f + ' = ' + r(x, 0) + ' ₪'); };
    out.innerHTML =
      step(T('1. עלויות שנתיות', '1. Annual costs'),
        row(T('פחת', 'depreciation'), '(' + r(P, 0) + ' − ' + r(S, 0) + ') / ' + r(Ly, 0), dep) + row(T('ריבית', 'interest'), '(' + r(P, 0) + ' + ' + r(S, 0) + ')/2 × ' + r(i, 1) + '%', int) +
        row(T('מקום', 'space'), r(A, 0) + ' × ' + r(ac, 0), sp) + row(T('תחזוקה', 'maintenance'), r(P, 0) + ' × ' + r(m, 1) + '%', mt) + row(T('אנרגיה', 'energy'), r(kw, 1) + ' × ' + r(h, 0) + ' × ' + r(e, 2), en) + row(T('סה"כ', 'total'), T('סכום', 'sum'), tot)) +
      step(T('2. התעריף', '2. The rate'), fl(T('תעריף', 'rate'), r(tot, 0) + ' / ' + r(h, 0) + ' = ' + r(rate, 1) + ' ₪/h') + '<p>' + T('בלי שכר המפעיל. פחת וריבית הם ⁦' + r((dep + int) / tot * 100, 0) + '%⁩ מהעלות, ולכן כל שעה יצרנית נוספת מורידה את התעריף.', 'Without operator wages. Depreciation and interest are ' + r((dep + int) / tot * 100, 0) + '% of the cost, so every extra productive hour lowers the rate.') + '</p>') +
      '<p class="ex-res">' + T('תעריף שעת מכונה ', 'Machine hour rate ') + L(r(rate, 1) + ' ₪/h') + '</p>';
  };
  CALC['oh-ex'] = function (c) {   // batch 18: predetermined overhead rate
    var out = c.querySelector('[data-ex="out"]'), O = num(c, 'O'), H = num(c, 'H'), j = num(c, 'j');
    if (!(O >= 0 && H > 0 && j >= 0)) { bad(out, 'צריך שעות שנתיות חיוביות.', 'Enter positive annual hours.'); return; }
    var rt = O / H;
    out.innerHTML =
      step(T('1. שיעור התקורה', '1. Overhead rate'), fl(T('שיעור', 'rate'), r(O, 0) + ' / ' + r(H, 0) + ' = ' + r(rt, 2) + ' ₪/h')) +
      step(T('2. תקורה לעבודה', '2. Overhead on the job'), fl(T('מועמסת', 'applied'), r(rt, 2) + ' × ' + r(j, 2) + ' = ' + ils(rt * j))) +
      '<p class="ex-res">' + T('תקורה לעבודה ', 'Overhead on the job ') + L(ils(rt * j)) + '</p>';
  };
  CALC['scrap-ex'] = function (c) {   // batch 18: scrap rate and quantity to start
    var out = c.querySelector('[data-ex="out"]'), n = Math.round(num(c, 'n')), s = Math.round(num(c, 's')), g = Math.round(num(c, 'g')), cc = num(c, 'c');
    if (!(n >= 1 && s >= 0 && s < n && g >= 1 && cc >= 0)) { bad(out, 'צריך פסולת קטנה מהייצור, ולפחות חלק תקין אחד.', 'Enter scrap below production and at least one good part.'); return; }
    var sr = s / n, st = g / (1 - sr), stc = Math.ceil(st - 1e-9);
    out.innerHTML =
      step(T('1. שיעור הפסולת', '1. Scrap rate'), fl('%', s + ' / ' + n + ' = ' + r(sr * 100, 2) + '%')) +
      step(T('2. כמות להתחלה', '2. Quantity to start'), fl('N', g + ' / (1 − ' + r(sr, 4) + ') = ' + r(st, 1) + ' → ' + stc)) +
      step(T('3. עלות הפסולת', '3. Cost of scrap'), fl(T('עד עכשיו', 'so far'), s + ' × ' + r(cc, 2) + ' = ' + ils(s * cc)) + fl(T('בהזמנה הבאה', 'next order'), (stc - g) + ' × ' + r(cc, 2) + ' = ' + ils((stc - g) * cc))) +
      '<p class="ex-res">' + T('שיעור פסולת ', 'Scrap rate ') + L(r(sr * 100, 2) + '%') + T(', להתחיל ', ', start ') + L(String(stc)) + '</p>';
  };
  CALC['mob-ex'] = function (c) {   // batch 18: make or buy break-even
    var out = c.querySelector('[data-ex="out"]'), F = num(c, 'F'), vm = num(c, 'vm'), vb = num(c, 'vb'), q = Math.round(num(c, 'q'));
    if (!(F >= 0 && vm >= 0 && vb >= 0 && q >= 1)) { bad(out, 'צריך ערכים לא שליליים וכמות חיובית.', 'Enter non-negative values and a positive quantity.'); return; }
    var Tm = F + vm * q, Tb = vb * q, be = vb > vm ? F / (vb - vm) : Infinity;
    var dec = Tm < Tb ? T('לייצר', 'make') : (Tm > Tb ? T('לקנות', 'buy') : T('שווה', 'equal'));
    out.innerHTML =
      step(T('1. עלות כוללת', '1. Total cost'), fl(T('ייצור', 'make'), r(F, 0) + ' + ' + r(vm, 2) + ' × ' + q + ' = ' + ils(Tm)) + fl(T('רכש', 'buy'), r(vb, 2) + ' × ' + q + ' = ' + ils(Tb))) +
      step(T('2. כמות האיזון', '2. Break-even quantity'), isFinite(be) ? fl('Q*', r(F, 0) + ' / (' + r(vb, 2) + ' − ' + r(vm, 2) + ') = ' + r(be, 0)) : '<p>' + T('מחיר הרכש לא גבוה מעלות הייצור המשתנה, ולכן הרכש זול בכל כמות.', 'The purchase price is not above the variable making cost, so buying is cheaper at any quantity.') + '</p>') +
      '<p class="ex-res">' + T('בכמות ⁦' + q + '⁩: ', 'At ' + q + ': ') + L(dec) + T(', הפרש ', ', difference ') + L(ils(Math.abs(Tm - Tb))) + '</p>';
  };
  CALC['rmw-ex'] = function (c) {   // batch 18: raw material weight (MAT13 densities)
    var out = c.querySelector('[data-ex="out"]'), M = MAT13[sel(c, 'm')], sh = sel(c, 'sh'), aa = num(c, 'a'), bb = num(c, 'b'), Lp = num(c, 'L'), fa = num(c, 'fa'), k = num(c, 'k'), q = Math.round(num(c, 'q'));
    if (!M || !(aa > 0 && Lp > 0 && fa >= 0 && k >= 0 && q >= 1 && (sh === 'rb' || bb > 0))) { bad(out, 'צריך מידות חיוביות ותוספות לא שליליות.', 'Enter positive sizes and non-negative allowances.'); return; }
    var Lc = Lp + 2 * fa, A = sh === 'rb' ? Math.PI / 4 * aa * aa : aa * bb, V = A * Lc / 1000, m = V * M[1] / 1000, Lb = (Lc + k) * q / 1000, mb = A * (Lc + k) * q * M[1] / 1e6;
    out.innerHTML =
      step(T('1. אורך החיתוך', '1. Cut length'), fl('Lc', r(Lp, 1) + ' + 2 × ' + r(fa, 2) + ' = ' + r(Lc, 2) + ' mm')) +
      step(T('2. משקל הגלם לחלק', '2. Blank mass per part'), fl('A', (sh === 'rb' ? 'π/4 × ' + r(aa, 1) + '²' : r(aa, 1) + ' × ' + r(bb, 1)) + ' = ' + r(A, 1) + ' mm²') + fl('V', r(A, 1) + ' × ' + r(Lc, 2) + ' / 1000 = ' + r(V, 2) + ' cm³') + fl('m', r(V, 2) + ' × ' + r(M[1], 2) + ' g/cm³ = ' + r(m * 1000, 0) + ' g')) +
      step(T('3. להזמנה', '3. For the order'), fl(T('אורך מוט', 'bar length'), '(' + r(Lc, 2) + ' + ' + r(k, 2) + ') × ' + q + ' = ' + r(Lb, 2) + ' m') + fl(T('משקל', 'mass'), r(mb, 2) + ' kg')) +
      '<p class="ex-res">' + T('גלם לחלק ', 'Blank per part ') + L(r(m, 3) + ' kg') + T(', להזמנה ', ', order ') + L(r(mb, 1) + ' kg') + '</p>';
  };
  CALC['shr-ex'] = function (c) {   // batch 20: pattern size from shrinkage allowance (MIT 2.008, Scribd table)
    var out = c.querySelector('[data-ex="out"]'), Lp = num(c, 'L'), ma = num(c, 'ma'), m = sel(c, 'm'), smv = String(c.querySelector('[data-ex="sm"]').value).trim(), sm = num(c, 'sm');
    var s = { al: 1.3, gi: 1.0, st: 2.0 }[m] || 1.3, man = smv !== '' && sm >= 0 && sm < 10;
    if (man) { s = sm; }
    if (!(Lp > 0 && ma >= 0)) { bad(out, 'צריך מידה חיובית ותוספת לא שלילית.', 'Enter a positive size and a non-negative allowance.'); return; }
    var Lc = Lp + 2 * ma, P = Lc * (1 + s / 100);
    out.innerHTML =
      step(T('1. מידת היציקה', '1. Casting size'), fl(T('יציקה', 'casting'), r(Lp, 2) + ' + 2 × ' + r(ma, 2) + ' = ' + r(Lc, 2) + ' mm')) +
      step(T('2. מידת הדגם', '2. Pattern size'), '<p>' + (man ? T('שיעור שהוזן ידנית.', 'Rate entered by hand.') : T('השיעור מהטבלה.', 'Rate from the table.')) + '</p>' + fl(T('דגם', 'pattern'), r(Lc, 2) + ' × ' + r(1 + s / 100, 4) + ' = ' + r(P, 2) + ' mm') + fl(T('הפרש', 'difference'), r(P - Lc, 2) + ' mm')) +
      '<p class="ex-res">' + T('מידת הדגם ', 'Pattern size ') + L(r(P, 2) + ' mm') + '</p>';
  };
  CALC['sch-ex'] = function (c) {   // batch 21: pipe size and weight (ASME B36.10M via Project Materials, HT Pipe)
    var out = c.querySelector('[data-ex="out"]'), n = sel(c, 'n'), sc = sel(c, 's'), Lm = num(c, 'L');
    var tb = { '0.5': [21.3, 2.77, 3.73], '1': [33.4, 3.38, 4.55], '2': [60.3, 3.91, 5.54], '4': [114.3, 6.02, 8.56], '6': [168.3, 7.11, 10.97] }[n];
    if (!tb || !(Lm >= 0)) { bad(out, 'צריך אורך לא שלילי.', 'Enter a non-negative length.'); return; }
    var D = tb[0], t = sc === '80' ? tb[2] : tb[1], d = D - 2 * t, A = Math.PI * d * d / 4, w = Math.PI * (D - t) * t * 7.85 / 1000;
    out.innerHTML =
      step(T('1. מהטבלה', '1. From the table'), fl('OD', r(D, 1) + ' mm') + fl('t', r(t, 2) + ' mm')) +
      step(T('2. קוטר פנימי ושטח זרימה', '2. Bore and flow area'), fl('ID', r(D, 1) + ' − 2 × ' + r(t, 2) + ' = ' + r(d, 2) + ' mm') + fl('A', 'π × ' + r(d, 2) + '² / 4 = ' + r(A, 0) + ' mm²')) +
      step(T('3. משקל', '3. Weight'), fl('w', 'π × (' + r(D, 1) + ' − ' + r(t, 2) + ') × ' + r(t, 2) + ' × 7.85 / 1000 = ' + r(w, 2) + ' kg/m') + fl(T('משקל כולל', 'total'), r(w, 2) + ' × ' + r(Lm, 2) + ' = ' + r(w * Lm, 1) + ' kg')) +
      '<p class="ex-res">' + T('קוטר פנימי ', 'Bore ') + L(r(d, 2) + ' mm') + T(', משקל ', ', weight ') + L(r(w, 2) + ' kg/m') + '</p>';
  };
  CALC['wh-ex'] = function (c) {   // batch 21: Joukowsky water hammer (Wikipedia, SimScale, COMSOL)
    var out = c.querySelector('[data-ex="out"]'), v = num(c, 'v'), a = num(c, 'a'), rho = num(c, 'rho'), Lp = num(c, 'L'), tc = num(c, 'tc');
    if (!(v > 0 && a > 0 && rho > 0 && Lp > 0 && tc >= 0)) { bad(out, 'צריך ערכים חיוביים וזמן סגירה לא שלילי.', 'Enter positive values and a non-negative closure time.'); return; }
    var tcr = 2 * Lp / a, dp = rho * a * v, fast = tc <= tcr;
    out.innerHTML =
      step(T('1. זמן הסגירה הקריטי', '1. Critical closure time'), fl('2L/a', '2 × ' + r(Lp, 1) + ' / ' + r(a, 0) + ' = ' + r(tcr, 3) + ' s')) +
      step(T('2. קפיצת הלחץ המלאה', '2. Full pressure jump'), fl('Δp', r(rho, 0) + ' × ' + r(a, 0) + ' × ' + r(v, 2) + ' = ' + r(dp / 1e6, 3) + ' MPa = ' + r(dp / 1e5, 1) + ' bar')) +
      step(T('3. בדיקה', '3. Check'), '<p>' + (fast ? T('זמן הסגירה קצר מ-⁦2L/a⁩, ולכן הקפיצה המלאה חלה.', 'Closure is shorter than 2L/a, so the full jump applies.') : T('זמן הסגירה ארוך מ-⁦2L/a⁩. הקפיצה בפועל קטנה יותר, והערך כאן הוא רק גבול עליון.', 'Closure is longer than 2L/a. The real jump is smaller; the value here is only an upper bound.')) + '</p>') +
      '<p class="ex-res">' + (fast ? T('קפיצת לחץ ', 'Pressure jump ') : T('גבול עליון ', 'Upper bound ')) + L(r(dp / 1e5, 1) + ' bar') + '</p>';
  };
  CALC['hf-ex'] = function (c) {   // batch 22: H7/f6 fit (Simply Bearings, ISO 286)
    var out = c.querySelector('[data-ex="out"]'), b = sel(c, 'b'), d = num(c, 'd');
    var tb = { '10': [10, 18, 18, -16, -27], '18': [18, 30, 21, -20, -33], '30': [30, 40, 25, -25, -41], '50': [50, 65, 30, -30, -49] }[b];
    if (!tb || !(d > tb[0] && d <= tb[1])) { bad(out, 'הקוטר צריך להיות בתוך התחום שבחרתם (מעל הגבול התחתון ועד העליון).', 'The size must be inside the chosen band (above the lower limit, up to the upper).'); return; }
    var Hu = tb[2], fu = tb[3], fl6 = tb[4], cmin = 0 - fu, cmax = Hu - fl6, mm = function (um) { return r(d + um / 1000, 3); };
    out.innerHTML =
      step(T('1. גבולות החור ⁦H7⁩', '1. H7 hole limits'), fl('max', r(d, 3) + ' + ' + r(Hu / 1000, 3) + ' = ' + mm(Hu) + ' mm') + fl('min', r(d, 3) + ' mm')) +
      step(T('2. גבולות הציר ⁦f6⁩', '2. f6 shaft limits'), fl('max', r(d, 3) + ' − ' + r(-fu / 1000, 3) + ' = ' + mm(fu) + ' mm') + fl('min', r(d, 3) + ' − ' + r(-fl6 / 1000, 3) + ' = ' + mm(fl6) + ' mm')) +
      step(T('3. מרווח', '3. Clearance'), fl('min', mm(0) + ' − ' + mm(fu) + ' = ' + r(cmin, 0) + ' µm') + fl('max', mm(Hu) + ' − ' + mm(fl6) + ' = ' + r(cmax, 0) + ' µm')) +
      '<p class="ex-res">' + T('מרווח ', 'Clearance ') + L(r(cmin, 0) + '–' + r(cmax, 0) + ' µm') + '</p>';
  };
  CALC['it-ex'] = function (c) {   // batch 22: IT grade from the tolerance unit (Engineers Edge, Scribd table 15.1A)
    var out = c.querySelector('[data-ex="out"]'), b = String(sel(c, 'b')).split('-'), g = parseInt(sel(c, 'g'), 10);
    var k = { 5: 7, 6: 10, 7: 16, 8: 25, 9: 40, 10: 64, 11: 100 }[g], D1 = parseFloat(b[0]), D2 = parseFloat(b[1]);
    if (!k || !(D1 > 0 && D2 > D1)) { bad(out, 'בחרו תחום ודרגה.', 'Pick a band and a grade.'); return; }
    var D = Math.sqrt(D1 * D2), i = 0.45 * Math.cbrt(D) + 0.001 * D, IT = k * i;
    out.innerHTML =
      step(T('1. ממוצע הנדסי של התחום', '1. Geometric mean of the band'), fl('D', '√(' + r(D1, 0) + ' × ' + r(D2, 0) + ') = ' + r(D, 2) + ' mm')) +
      step(T('2. יחידת הסובלנות', '2. Tolerance unit'), fl('i', '0.45 × ∛' + r(D, 2) + ' + 0.001 × ' + r(D, 2) + ' = ' + r(i, 3) + ' µm')) +
      step(T('3. רוחב הסובלנות', '3. Tolerance width'), fl('IT' + g, r(k, 0) + ' × ' + r(i, 3) + ' = ' + r(IT, 1) + ' µm')) +
      '<p class="ex-res">IT' + g + T(' בתחום ', ' in band ') + L(r(D1, 0) + '–' + r(D2, 0) + ' mm') + ': ' + L('≈ ' + r(IT, 0) + ' µm') + '</p>';
  };
  CALC['iso2768-ex'] = function (c) {   // batch 22: ISO 2768-1 linear general tolerances (Engineers Edge, AmesWeb)
    var out = c.querySelector('[data-ex="out"]'), Lm = num(c, 'L'), cl = sel(c, 'c');
    var up = [3, 6, 30, 120, 400, 1000, 2000, 4000];
    var tb = { f: [0.05, 0.05, 0.1, 0.15, 0.2, 0.3, 0.5, null], m: [0.1, 0.1, 0.2, 0.3, 0.5, 0.8, 1.2, 2], c: [0.2, 0.3, 0.5, 0.8, 1.2, 2, 3, 4], v: [null, 0.5, 1, 1.5, 2.5, 4, 6, 8] }[cl];
    if (!tb || !(Lm >= 0.5 && Lm <= 4000)) { bad(out, 'הטבלה מכסה מידות מ-⁦0.5⁩ עד ⁦4000⁩ מ"מ.', 'The table covers sizes from 0.5 to 4000 mm.'); return; }
    var j = 0; while (Lm > up[j]) { j++; }
    var t = tb[j];
    if (t === null) { bad(out, 'בתחום הזה המחלקה לא מגדירה סובלנות. בחרו מחלקה אחרת או רשמו סובלנות ליד המידה.', 'This class gives no tolerance in this band. Pick another class or write a tolerance next to the dimension.'); return; }
    out.innerHTML =
      step(T('1. התחום בטבלה', '1. Band in the table'), fl(T('תחום', 'band'), (j ? up[j - 1] + ' < L ≤ ' + up[j] : '0.5 ≤ L ≤ 3') + ' mm') + fl(T('מחלקה', 'class'), cl)) +
      step(T('2. הגבולות', '2. Limits'), fl('max', r(Lm, 2) + ' + ' + r(t, 2) + ' = ' + r(Lm + t, 2) + ' mm') + fl('min', r(Lm, 2) + ' − ' + r(t, 2) + ' = ' + r(Lm - t, 2) + ' mm')) +
      '<p class="ex-res">' + L(r(Lm, 2) + ' ± ' + r(t, 2) + ' mm') + '</p>';
  };
  CALC['shrink-ex'] = function (c) {   // batch 22: shrink fit heating (Engineering ToolBox, Autodesk)
    var out = c.querySelector('[data-ex="out"]'), d = num(c, 'd'), dl = num(c, 'dl'), v = num(c, 'v'), m = sel(c, 'm'), t0 = num(c, 't0');
    var al = { st: 11.7, al: 23.1 }[m] || 11.7;
    if (!(d > 0 && dl >= 0 && v >= 0 && dl + v > 0 && isFinite(t0))) { bad(out, 'צריך קוטר חיובי, לחץ ומרווח לא שליליים.', 'Enter a positive diameter and non-negative interference and clearance.'); return; }
    var need = (dl + v) / 1000, dT = need / (al * 1e-6 * d);
    out.innerHTML =
      step(T('1. כמה הקדח צריך לגדול', '1. How much the bore must grow'), fl('δ + V', r(dl, 0) + ' + ' + r(v, 0) + ' = ' + r(dl + v, 0) + ' µm = ' + r(need, 3) + ' mm')) +
      step(T('2. הפרש הטמפרטורה', '2. Temperature rise'), fl('ΔT', r(need, 3) + ' / (' + r(al, 1) + '×10⁻⁶ × ' + r(d, 1) + ') = ' + r(dT, 0) + ' °C')) +
      step(T('3. טמפרטורת החימום', '3. Heating temperature'), fl('T', r(t0, 0) + ' + ' + r(dT, 0) + ' = ' + r(t0 + dT, 0) + ' °C')) +
      '<p class="ex-res">' + T('לחמם את הרכזת עד בערך ', 'Heat the hub to about ') + L(r(t0 + dT, 0) + ' °C') + '</p>';
  };
  CALC['cc-ex'] = function (c) {   // batch 24: cryogenic contraction (Edeskuty & Stewart; arXiv 2204.08111)
    var out = c.querySelector('[data-ex="out"]'), Lm = num(c, 'L'), A = sel(c, 'a'), Bm = sel(c, 'b');
    var k = { al77: 0.393, al4: 0.415, fe: 0.3, si: 0.023 }, nm = { al77: 'Al 77 K', al4: 'Al 4 K', fe: 'Fe', si: 'Si 77 K' };
    if (!(Lm > 0) || !(A in k) || !(Bm in k)) { bad(out, 'צריך אורך חיובי.', 'Enter a positive length.'); return; }
    var dA = Lm * k[A] / 100, dB = Lm * k[Bm] / 100;
    out.innerHTML =
      step(T('1. כיווץ חומר א', '1. Material A contraction'), fl(nm[A], r(Lm, 1) + ' × ' + r(k[A], 3) + '% = ' + r(dA, 3) + ' mm')) +
      step(T('2. כיווץ חומר ב', '2. Material B contraction'), fl(nm[Bm], r(Lm, 1) + ' × ' + r(k[Bm], 3) + '% = ' + r(dB, 3) + ' mm')) +
      step(T('3. הפרש', '3. Difference'), fl('Δ', r(dA, 3) + ' − ' + r(dB, 3) + ' = ' + r(dA - dB, 3) + ' mm')) +
      '<p class="ex-res">' + T('הפרש בין החלקים ', 'Mismatch ') + L(r(Math.abs(dA - dB), 2) + ' mm') + '</p>';
  };
  CALC['taylor-ex'] = function (c) {   // batch 25: Taylor tool life (Machinery's Handbook; KSU example)
    var out = c.querySelector('[data-ex="out"]'), v1 = num(c, 'v1'), t1 = num(c, 't1'), n = num(c, 'n'), v2 = num(c, 'v2');
    if (!(v1 > 0 && t1 > 0 && n > 0 && n < 1 && v2 > 0)) { bad(out, 'צריך מהירויות וזמן חיוביים, ו-⁦n⁩ בין ⁦0⁩ ל-⁦1⁩.', 'Enter positive speeds and time, and n between 0 and 1.'); return; }
    var C = v1 * Math.pow(t1, n), t2 = Math.pow(C / v2, 1 / n);
    out.innerHTML =
      step(T('1. הקבוע ⁦C⁩', '1. The constant C'), fl('C', r(v1, 0) + ' × ' + r(t1, 2) + '^' + r(n, 2) + ' = ' + r(C, 1) + ' m/min')) +
      step(T('2. חיי הכלי במהירות החדשה', '2. Tool life at the new speed'), fl('T2', '(' + r(C, 1) + ' / ' + r(v2, 0) + ')^(1/' + r(n, 2) + ') = ' + r(t2, 1) + ' min')) +
      step(T('3. השוואה', '3. Comparison'), fl('T2/T1', r(t2 / t1, 2))) +
      '<p class="ex-res">' + T('חיי כלי ', 'Tool life ') + L(r(t2, 1) + ' min') + '</p>';
  };
  function runFig(cd) { var k = cd.getAttribute('data-fig'); if (CALC[k]) { CALC[k](cd); } }
  ['input', 'change'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var cd = e.target.closest ? e.target.closest('[data-fig]') : null;
      if (cd && CALC[cd.getAttribute('data-fig')]) { runFig(cd); }
    });
  });
  function initAll() {
    document.querySelectorAll('[data-fig="ex"]').forEach(function (c) { if (!c.dataset.done) { c.dataset.done = '1'; calc(c); } });
    Object.keys(CALC).forEach(function (k) { document.querySelectorAll('[data-fig="' + k + '"]').forEach(function (c) { if (!c.dataset.done) { c.dataset.done = '1'; runFig(c); } }); });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', initAll); } else { initAll(); }
  (function () {   // drawing course page: #sub=figs scrolls to the drawings section
    var go = function () { var el = document.getElementById('dc-figs'); if (el && /(^|[#&])sub=figs/.test(location.hash)) { el.scrollIntoView({ block: 'start' }); } };
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 300); }); } else { setTimeout(go, 300); }
  })();
  if (window.MutationObserver) {   // sections inserted later (lazy tabs)
    var t = null;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(initAll, 50); }).observe(document.body || document.documentElement, { childList: true, subtree: true });
  }
})();
