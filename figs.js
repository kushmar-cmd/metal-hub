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
    a: [T('קירור באוויר (נרמול)', 'Air cooling (normalizing)'), T('העקומה חוצה את אזור הפרליט בטמפרטורה בינונית: פרליט דק, חזק וקשה יותר מאחרי אניל.',
      'The curve crosses the pearlite region at a middle temperature: fine pearlite, stronger and harder than after annealing.')],
    fu: [T('קירור בתנור (אניל מלא)', 'Furnace cooling (full annealing)'), T('הקירור האיטי חוצה את העקומות קרוב ל-A1: פרליט גס, המבנה הרך ביותר, נוח לעיבוד שבבי.',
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
    s235: { name: T('S235, פלדת פחמן', 'S235, carbon steel'), kc1: 1500, mc: 0.25, vlo: 80, vhi: 120 },
    ss304: { name: T('נירוסטה 304/316', 'Stainless 304/316'), kc1: 2800, mc: 0.21, vlo: 40, vhi: 70 }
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
      '<p>' + T('הקידוח המקורב גדול מקוטר הליבה הבסיסי, כך שהברז לא חותך את מלוא עומק השן. זה מקל על ההברזה ומשאיר חוזק מספיק.', 'The approximate drill is larger than the basic minor diameter, so the tap does not cut the full thread depth: easier tapping, enough strength.') + '</p></div>' +
      '<div class="ex-step"><h4>' + T('הליכה', 'Lead') + '</h4>' + fl('', 'L = n·P = ' + n + '·' + r(P, 3) + ' = ' + r(lead, 3) + ' mm/rev') + '</div>';
  };
  var FITS = { H7: [25, 0], g6: [-9, -25], h6: [0, -16], k6: [18, 2], p6: [42, 26] };
  CALC['fit-ex'] = function (c) {
    var out = c.querySelector('[data-ex="out"]'), k = c.querySelector('[data-ex="fit"]').value, H = FITS.H7, S = FITS[k], D = 40;
    var hU = D + H[0] / 1000, hL = D + H[1] / 1000, sU = D + S[0] / 1000, sL = D + S[1] / 1000;
    var cmax = H[0] - S[1], cmin = H[1] - S[0];
    var kind = cmin >= 0 ? T('כוננות חופשית: תמיד יש מרווח', 'clearance fit: always a gap') : (cmax <= 0 ? T('כוננות לחץ: תמיד יש לחץ', 'interference fit: always interference') : T('כוננות מעבר: לפעמים מרווח ולפעמים לחץ', 'transition fit: sometimes a gap, sometimes interference'));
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
      '<p class="ex-res">L10h ≈ ' + L(r(L10h, 0)) + T(' שעות', ' h') + '</p>' +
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
        '<p class="ex-res">n = ' + L(isFinite(n) ? r(n, 2) : '∞') + '</p>' + para('אותה תוצאה מ-⁦√(σx² − σx·σy + σy² + 3·τxy²)⁩, בלי לחשב קודם את המאמצים הראשיים.', 'The same result comes from √(σx² − σx·σy + σy² + 3·τxy²) without first finding the principal stresses.'));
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
      '<p class="ex-res">f1 ≈ ' + L(r(fr[0], 1) + ' Hz') + '</p>' +
      '<p class="ex-demo">' + T('הכפלת האורך מורידה את התדר פי ⁦4⁩. מסה בקצה (כלי, חיישן) מורידה אותו עוד, והנוסחה כאן לא כוללת אותה.', 'Doubling the length lowers the frequency 4 times. A mass at the tip (a tool, a sensor) lowers it further, and this formula does not include it.') + '</p>';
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
  if (window.MutationObserver) {   // sections inserted later (lazy tabs)
    var t = null;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(initAll, 50); }).observe(document.body || document.documentElement, { childList: true, subtree: true });
  }
})();
