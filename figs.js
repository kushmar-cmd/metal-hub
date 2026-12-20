/* Buttons and live calculations for the drawings built by .github/tools/figs/build-figs.py.
   Event delegation and no inline scripts, so the same code also works when a section is loaded later
   (the lazy-loaded copies under data/ that the old one-page home app inserts with innerHTML).
   - TTT diagram (heat.html, tab "diag"): the cooling-rate buttons highlight a curve and explain the result.
   - Worked turning example (machining.html, tab "example"): recalculates on every input.
   - Threads tap drill, Ø40 fit, stack-up and surface roughness examples (threads/tol/surface, tab "figs").
   - Bolt preload/torque, hole position at MMC, sine bar and three-wire examples (fasteners/gdt/inspection, tab "figs").
   - Chip thinning, heat input, carbon equivalent and bend allowance examples (machining tab "geom", welding/mfgtech tab "figs").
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
