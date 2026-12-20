/* Buttons and live calculations for the drawings built by .github/tools/figs/build-figs.py.
   Event delegation and no inline scripts, so the same code also works when a section is loaded later
   (the lazy-loaded copies under data/ that the old one-page home app inserts with innerHTML).
   - TTT diagram (heat.html, tab "diag"): the cooling-rate buttons highlight a curve and explain the result.
   - Worked turning example (machining.html, tab "example"): recalculates on every input.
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
  function initAll() { document.querySelectorAll('[data-fig="ex"]').forEach(function (c) { if (!c.dataset.done) { c.dataset.done = '1'; calc(c); } }); }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', initAll); } else { initAll(); }
  if (window.MutationObserver) {   // sections inserted later (lazy tabs)
    var t = null;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(initAll, 50); }).observe(document.body || document.documentElement, { childList: true, subtree: true });
  }
})();
