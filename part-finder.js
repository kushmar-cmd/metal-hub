/*! METAL HUB - process finder ("איזה תהליך מתאים לחלק שלי?"), a mode of the smart search page (part-finder.js).
 *  The visitor describes the part (alloy, shape, size, quantity, and a separate requirement for every precise feature) or picks a drawing; the page suggests processes,
 *  the operation each feature needs, a full route, and a cost estimate. Data and sources: part-data.js. Alloys: part-mats.json. Drawing report and cost: part-cost.js (loaded when needed).
 *  Hebrew (RTL) and English (LTR) pages, detected from <html lang>. */
(function () {
  'use strict';
  if (window.__mhPart) { return; }
  window.__mhPart = true;
  var D = window.MH_PART, VER = '3', MATV = '1';
  var doc = document, HE = (doc.documentElement.getAttribute('lang') || 'he').toLowerCase().indexOf('he') === 0, BASE = HE ? '/' : '/en/';
  function t(he, en) { return HE ? he : en; }
  function L(o) { return HE ? o.he : o.en; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function bdi(s) { return '<bdi' + (/[\u0590-\u05FF]/.test(s) ? '' : ' dir="ltr"') + '>' + esc(s) + '</bdi>'; }
  function has(a, v) { return !!a && a.indexOf(v) >= 0; }
  function num(v) { var x = parseFloat(String(v).replace(',', '.')); return isFinite(x) ? x : NaN; }
  function fmt(x, d) { return (+(+x).toFixed(d == null ? 3 : d)).toLocaleString('en-US', { maximumFractionDigits: 6 }); }

  var OPT = {
    mat: [['steel', 'פלדת פחמן וסגסוגת', 'Carbon and alloy steel'], ['stain', 'נירוסטה', 'Stainless steel'], ['alu', 'אלומיניום', 'Aluminium'], ['ti', 'טיטניום', 'Titanium'], ['ni', 'ניקל וקובלט', 'Nickel and cobalt'], ['cu', 'נחושת, פליז וברונזה', 'Copper, brass, bronze'],
      ['ci', 'ברזל יצוק', 'Cast iron'], ['mg', 'מגנזיום', 'Magnesium'], ['zn', 'אבץ', 'Zinc'], ['hard', 'פלדה מוקשית', 'Hardened steel'], ['plas', 'פלסטיק', 'Plastic'], ['cer', 'קרמיקה וזכוכית', 'Ceramic and glass']],
    shape: [['rot', 'סיבובי', 'Rotational', 'גל, פין, תותב', 'shaft, pin, bush'], ['pris', 'פריזמטי', 'Prismatic', 'בלוק, גוף, תושבת', 'block, housing, bracket'], ['flat', 'פח שטוח', 'Flat sheet part', 'חיתוך מתאר וחורים', 'outline and holes'],
      ['bent', 'פח מכופף', 'Bent sheet part', 'תעלה, קופסה, תושבת', 'channel, box, bracket'], ['cup', 'כוס מפח', 'Cup from sheet', 'כוס, כיפה, קונוס', 'cup, dome, cone'], ['tube', 'צינור, טבעת או גוף חלול', 'Tube, ring or hollow body', 'דופן, קדח, תותב ארוך', 'wall, bore, long sleeve'],
      ['bend', 'צינור מכופף', 'Bent tube or rod', 'קו צנרת, מסגרת', 'pipe run, frame'], ['c3d', 'מורכב תלת-ממדי', 'Complex 3D', 'משטחים חופשיים, חללים פנימיים', 'free-form faces, inner cavities'], ['prof', 'פרופיל ארוך', 'Long profile', 'חתך קבוע לאורך', 'constant section'],
      ['gear', 'גלגל שיניים או ספליין', 'Gear or spline', 'שיניים חיצוניות או פנימיות', 'external or internal teeth'], ['spring', 'קפיץ מחוט', 'Wire spring', 'קפיץ לחיצה', 'compression spring'], ['weld', 'מכלל מרותך או מולחם', 'Welded or brazed assembly', 'כמה חלקים שמחוברים', 'several joined parts'], ['die', 'חלל בחומר קשה', 'Cavity in hard material', 'תבנית, כלי', 'mould, die']],
    ra: ['12.5', '6.3', '3.2', '1.6', '0.8', '0.4', '0.2', '0.1', '0.05'],
    kind: [['hole', 'קדח', 'Hole'], ['od', 'קוטר חיצוני', 'Outside diameter'], ['len', 'אורך, עובי או משטח', 'Length, thickness or face'], ['prof', 'מתאר או חריץ', 'Contour or slot']],
    flags: [['side', 'פאות, חריצים או חורים מהצד', 'Flats, slots or holes from the side'], ['free', 'משטחים בזווית או חופשיים', 'Angled or free-form faces'], ['seam', 'בלי תפר ריתוך', 'No weld seam'], ['str', 'חוזק ועייפות גבוהים (זרימת סיבים)', 'High strength and fatigue (grain flow)']]
  };
  var FAM = { mach: ['עיבוד שבבי', 'Machining'], edm: ['עיבוד לא קונבנציונלי', 'Non-conventional'], sheet: ['פח וחיתוך', 'Sheet and cutting'], form: ['עיצוב', 'Forming'], cast: ['יציקה', 'Casting'], am: ['ייצור תוספתי', 'Additive'], plas: ['פלסטיק', 'Plastics'], weld: ['חיבור', 'Joining'], fin: ['גמר', 'Finishing'] };
  var COAT = {
    anod2: ['אנודייז Type II', 'Anodizing Type II', ['alu'], 'machine-anodizing-line'], anod3: ['אנודייז קשה Type III', 'Hard anodizing Type III', ['alu'], 'machine-anodizing-line'], chem: ['ציפוי המרה (Alodine)', 'Conversion coating (Alodine)', ['alu', 'mg'], 'machine-conversion-coating-line'], passiv: ['פסיבציה', 'Passivation', ['stain'], 'machine-passivation-line'],
    epol: ['אלקטרופוליש', 'Electropolishing', ['stain'], 'machine-electropolishing'], zinc: ['אבץ', 'Zinc plating', ['steel', 'ci'], 'machine-electroplating-line'], en: ['ניקל כימי (EN)', 'Electroless nickel (EN)', ['steel', 'stain', 'alu', 'cu', 'ci'], 'machine-electroplating-line'], crom: ['כרום קשה', 'Hard chrome', ['steel', 'stain'], 'machine-electroplating-line'], cad: ['קדמיום', 'Cadmium', ['steel'], 'machine-electroplating-line'],
    blk: ['השחרה (Black Oxide)', 'Black oxide', ['steel', 'ci'], 'machine-black-oxide-line'], phos: ['פוספט', 'Phosphating', ['steel', 'ci'], ''], powder: ['צביעה באבקה', 'Powder coating', null, 'machine-powder-coating'], paint: ['צבע רטוב', 'Wet paint', null, 'machine-wet-paint-line'], pvd: ['PVD', 'PVD', ['steel', 'stain', 'ti', 'hard'], 'machine-pvd-coating'], hvof: ['HVOF', 'HVOF spray', ['steel', 'stain', 'ni', 'ti'], 'machine-hvof-spray-cell']
  };
  var HT = {
    qt: ['הקשיה והרפיה', 'Harden and temper', 'machine-heat-treat-furnace'], carb: ['קרבוריזציה', 'Carburizing', 'machine-pit-carburizing-furnace'], nitr: ['ניטרוד', 'Nitriding', 'machine-plasma-nitriding-furnace'], ind: ['הקשיה אינדוקטיבית', 'Induction hardening', 'machine-induction-hardening'], vac: ['הקשיה בוואקום', 'Vacuum hardening', 'machine-vacuum-hardening-furnace'],
    age: ['טיפול המסה או הזדקנות', 'Solution treatment or ageing', 'machine-heat-treat-furnace'], sr: ['הפגת מאמצים', 'Stress relieving', 'machine-heat-treat-furnace']
  };
  var NDT = { pt: ['נוזל חודר (PT)', 'Penetrant (PT)', 'machine-penetrant-inspection'], mt: ['חלקיקים מגנטיים (MT)', 'Magnetic particle (MT)', 'machine-magnetic-particle-bench'], ut: ['אולטרסוני (UT)', 'Ultrasonic (UT)', 'machine-ultrasonic-immersion-tank'], rt: ['רדיוגרפיה או CT', 'Radiography or CT', 'machine-industrial-ct'], leak: ['לחץ או דליפה', 'Pressure or leak test', 'machine-helium-leak-test'], fai: ['FAI לפי AS9102', 'FAI to AS9102', 'machine-cmm'] };

  // ---- ISO 286-1: standard tolerance unit and grades (IT5–IT16 from the unit; IT3 and IT4 from the table, up to 500 mm); ISO 2768-1; ISO 8062 -------------------------
  var R = [3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150];
  var IT3 = [2, 2.5, 2.5, 3, 4, 4, 5, 6, 8, 10, 12, 13, 15], IT4 = [3, 4, 4, 5, 6, 7, 8, 10, 12, 14, 16, 18, 20], MULT = { 5: 7, 6: 10, 7: 16, 8: 25, 9: 40, 10: 64, 11: 100, 12: 160, 13: 250, 14: 400, 15: 640, 16: 1000 };
  function rangeOf(d) { for (var k = 0; k < R.length; k++) { if (d <= R[k]) { return k; } } return -1; }
  function itTol(g, d) {   // µm
    var k = rangeOf(d); if (k < 0) { return null; }
    if (g === 3) { return k < 13 ? IT3[k] : null; } if (g === 4) { return k < 13 ? IT4[k] : null; } if (!MULT[g]) { return null; }
    var lo = k === 0 ? 1 : R[k - 1], hi = R[k], dg = Math.sqrt(lo * hi), i = d <= 500 ? 0.45 * Math.cbrt(dg) + 0.001 * dg : 0.004 * dg + 2.1; return MULT[g] * i;
  }
  function gradeOf(d, band) {   // band in mm; the loosest grade whose tolerance still fits inside the band
    if (!(d > 0) || !(band > 0) || rangeOf(d) < 0) { return null; }
    for (var g = 16; g >= 3; g--) { var x = itTol(g, d); if (x != null && x <= band * 1000 * 1.02 + 0.05) { return g; } } return 2;
  }
  var G2 = { f: [.05, .05, .1, .15, .2, .3, .5], m: [.1, .1, .2, .3, .5, .8, 1.2, 2], c: [.2, .3, .5, .8, 1.2, 2, 3, 4], v: [1, .5, 1, 1.5, 2.5, 4, 6, 8] }, G2R = [3, 6, 30, 120, 400, 1000, 2000, 4000];
  function gen2768(k, d) { var a = G2[k]; if (!a) { return null; } for (var i = 0; i < G2R.length; i++) { if (d <= G2R[i]) { return a[Math.min(i, a.length - 1)]; } } return a[a.length - 1]; }
  var CTD = [10, 16, 25, 40, 63, 100, 160, 250, 400, 630, 1000], CT = { 4: [.26, .28, .3, .32, .36, .4, .44, .5, .56, .64, .64], 5: [.36, .38, .42, .46, .5, .56, .62, .7, .78, .9, 1], 6: [.52, .54, .58, .64, .7, .78, .88, 1, 1.1, 1.2, 1.4], 7: [.74, .78, .82, .9, 1, 1.1, 1.2, 1.4, 1.6, 1.8, 2], 9: [1.5, 1.6, 1.7, 1.8, 2, 2.2, 2.5, 2.8, 3.2, 3.6, 4], 13: [6, 6, 6, 7, 8, 9, 10, 11, 12, 14, 16] };
  function ctTol(g, d) { for (var i = 0; i < CTD.length; i++) { if (d <= CTD[i]) { return CT[g][i]; } } return CT[g][CTD.length - 1]; }
  // "H7", "±0.01", "0.01" (= ±0.01), "+0.02/-0.01", "0/-0.2" -> total width in mm
  function bandOf(s, d) {
    s = String(s || '').replace(/\s/g, '').replace(/,/g, '.').replace(/[−–]/g, '-'); if (!s) { return null; } var m;
    if ((m = /^([A-Za-z]{1,2})(\d{1,2})$/.exec(s))) { if (/^it$/i.test(m[1]) || /^[A-Za-z]+$/.test(m[1])) { var x = itTol(+m[2], d); return x ? x / 1000 : null; } }
    if ((m = /^(?:±|\+\/?-)?(\d*\.?\d+)$/.exec(s))) { return 2 * (+m[1]); }
    if ((m = /^([+-]?\d*\.?\d+)\/([+-]?\d*\.?\d+)$/.exec(s))) { return Math.abs(+m[1] - +m[2]); } return null;
  }

  // ---- state ---------------------------------------------------------------------------------------------------------------------------------------------------
  function fresh() { return { mat: '', al: '', shape: '', L: '', W: '', H: '', T: '', kg: '', q: '', hrc: '', reqs: [{ k: '', d: '', tol: '', ra: '', n: '1' }], feat: {}, flags: {}, ht: {}, coat: {}, ndt: {}, cp: '' }; }
  var S = fresh(), MATS = null, DRAW = null;
  function alloy() { return MATS && S.al ? MATS.filter(function (m) { return m[0] === S.al; })[0] : null; }
  function aname(m) { return HE ? m[1] : m[2]; }
  function loadMats() { if (!loadMats.p) { loadMats.p = fetch('/part-mats.json?v=' + MATV).then(function (r) { return r.json(); }).then(function (j) { MATS = j; return j; }).catch(function () { loadMats.p = null; return []; }); } return loadMats.p; }
  function list(o) { return Object.keys(o).filter(function (k) { return o[k]; }); }
  function readHash() {
    var h = location.hash.replace(/^#/, ''); if (h.indexOf('part') !== 0) { return false; }
    S = fresh(); var o = {}; h.split('&').slice(1).forEach(function (kv) { var p = kv.split('='); try { o[p[0]] = decodeURIComponent(p[1] || ''); } catch (e) { /* a broken link */ } });
    ['mat', 'al', 'shape', 'L', 'W', 'H', 'T', 'kg', 'q', 'hrc', 'cp'].forEach(function (k) { if (o[k]) { S[k] = o[k]; } });
    [['f', 'feat'], ['x', 'flags'], ['ht', 'ht'], ['co', 'coat'], ['nd', 'ndt']].forEach(function (p) { (o[p[0]] || '').split(',').forEach(function (x) { if (x) { S[p[1]][x] = 1; } }); });
    if (o.r) { S.reqs = o.r.split(';').slice(0, 12).map(function (x) { var a = x.split('~'); return { k: a[0] || '', d: a[1] || '', tol: a[2] || '', ra: a[3] || '', n: a[4] || '1' }; }); }
    else if (o.d || o.pm || o.ra) { S.reqs = [{ k: S.shape === 'rot' ? 'od' : 'len', d: o.d || '', tol: o.pm ? '±' + o.pm : '', ra: o.ra || '', n: '1' }]; }   /* links of the first version */
    if (o.qty && !S.q) { S.q = { 0: '5', 1: '100', 2: '5000', 3: '20000' }[o.qty] || ''; }
    if (o.size && !S.L) { S.L = { s: '40', m: '200', l: '800' }[o.size] || ''; }
    return true;
  }
  function live(r) { return r.d || r.tol || r.ra; }
  function hashOf() {
    var a = ['part']; ['mat', 'al', 'shape', 'L', 'W', 'H', 'T', 'kg', 'q', 'hrc', 'cp'].forEach(function (k) { if (S[k]) { a.push(k + '=' + encodeURIComponent(S[k])); } });
    var r = S.reqs.filter(live); if (r.length) { a.push('r=' + encodeURIComponent(r.map(function (x) { return [x.k, x.d, x.tol, x.ra, x.n].join('~'); }).join(';'))); }
    [['f', 'feat'], ['x', 'flags'], ['ht', 'ht'], ['co', 'coat'], ['nd', 'ndt']].forEach(function (p) { var l = list(S[p[1]]); if (l.length) { a.push(p[0] + '=' + l.join(',')); } }); return '#' + a.join('&');
  }
  function dims() {   /* D and L of a round part, or L, W, H */
    var l = num(S.L), w = num(S.W), h = num(S.H), rd = S.shape === 'rot' || S.shape === 'tube' || S.shape === 'gear' || S.shape === 'cup', a = [l, w, h].filter(function (x) { return x > 0; });
    return { round: rd, L: l, W: w, H: h, D: rd ? w : NaN, T: num(S.T), max: a.length ? Math.max.apply(0, a) : NaN };
  }
  function sizeKey() { var m = dims().max; return !(m > 0) ? '' : m <= 50 ? 's' : m <= 500 ? 'm' : 'l'; }
  function qBand(q) { return !(q > 0) ? null : q <= 10 ? 0 : q <= 1000 ? 1 : q <= 10000 ? 2 : 3; }
  function reqOf(r) {
    var d = num(r.d), b = d > 0 ? bandOf(r.tol, d) : null, k = r.k || (dims().round ? 'od' : 'len');
    return { src: r, k: k, d: d, band: b, it: b ? gradeOf(d, b) : null, ra: r.ra ? num(r.ra) : null, n: Math.max(1, parseInt(r.n, 10) || 1) };
  }

  // ---- the logic -----------------------------------------------------------------------------------------------------------------------------------------------
  function opFits(o, q, mat) {   // 0 no, 1 at the limit, 2 usual
    if (!has(o.mats, mat)) { return 0; } if (o.dmax && q.d > o.dmax || o.dmin && q.d < o.dmin) { return 0; }
    var lv = 2;
    if (q.band) { if (o.tl) { if (q.band < 2 * o.tl) { return 0; } } else if (q.it < o.it[0]) { return 0; } }
    if (q.ra) { if (q.ra < o.ra[2] - 1e-9) { return 0; } if (q.ra < o.ra[0] - 1e-9) { lv = 1; } } return lv;
  }
  function baseFits(p, q) {   // the process itself, without a further operation
    var lv = 2, un = false;
    if (q.band) {
      if (p.ct) { if (q.band < ctTol(p.ct[0], q.d)) { return 0; } if (q.band < ctTol(p.ct[1], q.d)) { lv = 1; } }
      else if (p.tl) { if (q.band < 2 * (p.tl[0] + p.tl[1] * q.d)) { return 0; } }
      else if (p.it) { if (q.it < p.it[0]) { return 0; } }
      else if (q.it <= 11) { return 0; } else { un = true; }
    }
    if (q.ra) { if (p.ra) { if (q.ra < p.ra[2] - 1e-9) { return 0; } if (q.ra < p.ra[0] - 1e-9) { lv = 1; } } else if (q.ra <= 1.6) { return 0; } else { un = true; } }
    return un ? 3 : lv;
  }
  function choose(p, q) {
    var hd = S.mat === 'hard' || (num(S.hrc) >= 45 && ((q.it && q.it <= 8) || (q.ra && q.ra <= 0.8))), mat = hd ? 'hard' : S.mat, mach = p.fam === 'mach';
    if (!q.band && !q.ra) { return null; }
    if (p.spec && p.id === 'diam') { return opFits(p, q, S.mat) ? { op: p, lv: 2, base: 1 } : { op: null }; }
    if (!mach) { var b = baseFits(p, q); if (b) { return { op: p, lv: b, base: 1 }; } }
    var A = D.OPS[q.k] || D.OPS.len, best = null;
    A.forEach(function (o) { var v = opFits(o, q, mat); if (!v) { return; } if (!best || (best.lv === 1 && v === 2 && !o.x && !best.op.x) || (best.lv === 1 && v === 2 && q.ra && q.ra < best.op.ra[0] / 2)) { best = { op: o, lv: v, hd: hd }; } });
    return best || { op: null };
  }
  function evaluate() {
    var qs = S.reqs.map(reqOf), q = num(S.q), band = qBand(q), dm = dims(), sz = sizeKey(), al = alloy(), out = [], no = [], w = weights();
    D.P.forEach(function (p) {
      if (p.fin) { return; } if (p.feat && !S.feat[p.feat]) { return; }
      function bad(s) { no.push([p, s]); }
      if (!has(p.mats, S.mat)) { return bad(t('החומר לא מתאים לתהליך', 'the material does not suit the process')); }
      if (!has(p.shapes, S.shape)) { return bad(t('הצורה לא מתאימה לתהליך', 'the shape does not suit the process')); }
      if (sz && p.size && !has(p.size, sz)) { return bad(t('הגודל לא מתאים לתהליך', 'the size does not suit the process')); }
      if (p.dmax && dm.D > p.dmax) { return bad(t('הקוטר גדול מהתחום הנפוץ של המכונה, עד כ-', 'the diameter is above the common range of the machine, about ') + bdi('Ø' + p.dmax)); }
      if (p.tmax && dm.T > p.tmax[0]) { return bad(t('העובי מעל ', 'the thickness is over ') + bdi(p.tmax[0] + ' mm')); }
      if (p.kg && w.part > 0 && (w.part > p.kg[1] || w.part < p.kg[0] * 0.5)) { return bad(t('המשקל מחוץ לתחום ', 'the weight is outside ') + bdi(p.kg[0] + '–' + p.kg[1] + ' kg')); }
      if (S.flags.seam && (p.id === 'roll' || p.fam === 'weld')) { return bad(t('נשאר תפר ריתוך', 'a weld seam remains')); }
      if (p.id === 'die' && al && S.mat === 'alu' && !/380|360|413|383|390|Die|AM |ADC|SI1[02]|AlSi/i.test(al[1] + al[6].join(' '))) { return bad(t('הסגסוגת שנבחרה אינה סגסוגת ליציקת לחץ', 'the chosen alloy is not a die casting alloy')); }
      if (p.spec && p.id === 'diam' && !qs.some(function (x) { return x.ra && x.ra <= 0.1; })) { return bad(t('נחוץ רק לחספוס של מאיות מיקרון', 'needed only for a roughness of hundredths of a micrometre')); }
      var r = { p: p, score: 0, ops: [], ext: {}, notes: [] };
      r.q = band == null ? null : p.q[band]; if (r.q != null && p.eq) { if (q < p.eq[0] / 5) { r.q = 0; } else if (q < p.eq[0]) { r.q = Math.min(r.q, 1); } else { r.q = 2; } }
      r.score += r.q == null ? 10 : r.q * 10;
      qs.forEach(function (x) { var c = choose(p, x); if (!c) { return; } c.q = x; r.ops.push(c); if (!c.op) { r.beyond = 1; return; } if (c.op.x) { r.ext[c.op.x] = c.op; } else if (!c.base && p.fam !== 'mach') { r.ext.cnc = c.op; } });
      var n = Object.keys(r.ext).length; r.st = r.beyond ? 'beyond' : n ? 'fin' : r.ops.some(function (o) { return o.lv === 3; }) ? 'unk' : r.ops.some(function (o) { return o.lv === 1; }) ? 'tight' : r.ops.length ? 'ok' : 'na';
      r.score += { ok: 12, tight: 9, unk: 6, na: 6, fin: 8 - 3 * n, beyond: -20 }[r.st];
      if (S.flags.side) { r.score += { millturn: 9, turn: -6, multi: -4, swiss: 4 }[p.id] || 0; } else if (p.id === 'millturn') { r.score -= 3; }
      if (S.flags.free) { r.score += { mill5: 9, mill3: -9 }[p.id] || 0; } else if (p.id === 'mill5' && S.shape === 'pris') { r.score -= 5; }
      if (p.id === 'swiss') { r.score += dm.D > 0 && dm.L / dm.D > 4 ? 5 : -2; }
      if (S.shape === 'flat' && p.fam === 'mach' && !(dm.T > 20)) { r.score -= 8; } if (p.id === 'wedm' && S.mat !== 'hard' && S.shape !== 'die' && !r.ops.some(function (o) { return o.q.k === 'prof' && o.q.it && o.q.it <= 8; })) { r.score -= 7; } if (p.id === 'sedm' && S.shape === 'c3d' && S.mat !== 'hard') { r.score -= 8; }
      if (S.flags.str && has(['forge', 'ff', 'rring'], p.id)) { r.score += 8; } if (S.flags.seam && has(['draw', 'ff', 'spin', 'ext', 'rring'], p.id)) { r.score += 2; }
      if (dm.round && dm.D > 0 && dm.L / dm.D > 8 && p.host === 'turn' && p.id !== 'swiss') { r.notes.push(t('חלק ארוך ודק: ', 'A long, slender part: ') + bdi('L/D = ' + fmt(dm.L / dm.D, 1)) + t('. צריך תמיכה בצנטר או בלינטה כדי שהחלק לא יתכופף.', '. It needs a tailstock or a steady rest so that it does not bend.')); }
      if (S.flags.side && p.id === 'turn') { r.notes.push(t('הפאות, החריצים והחורים מהצד דורשים גם כרסומת, או מחרטה עם כלים מסתובבים.', 'The flats, slots and side holes also need a mill, or a lathe with live tools.')); }
      out.push(r);
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return { qs: qs, ok: out.filter(function (r) { return !r.beyond; }), bad: out.filter(function (r) { return r.beyond; }), no: no };
  }
  // envelope and weight; f = the part of the envelope that stays in the finished part
  function weights() {
    var d = dims(), al = alloy(), rho = (al && al[4]) || { steel: 7.85, stain: 7.9, alu: 2.7, ti: 4.43, ni: 8.3, cu: 8.6, ci: 7.2, mg: 1.8, zn: 6.6, hard: 7.85, plas: 1.4, cer: 3.9 }[S.mat] || 0, env = 0, f;
    if (d.round) { env = Math.PI / 4 * d.D * d.D * d.L; f = S.shape === 'tube' ? .4 : .75; } else if (S.shape === 'flat' || S.shape === 'bent') { env = d.L * d.W * d.T; f = .85; } else { env = d.L * d.W * d.H; f = .5; }
    env = env > 0 ? env / 1000 : 0;   /* cm³ */ var kg = num(S.kg), full = env * rho / 1000;
    if (kg > 0) { f = full ? kg / full : f; } return { env: env, rho: rho, f: f, given: kg > 0, part: kg > 0 ? kg : full * f, full: full };
  }

  // ---- the route: raw material -> process -> operations -> heat treatment -> finishing -> coating -> inspection ------------------------------------------------------
  function qLabel(q) { return (q.d > 0 ? (q.k === 'hole' || q.k === 'od' ? 'Ø' : '') + fmt(q.d) + (q.src.tol ? ' ' + q.src.tol : '') : '') + (q.ra ? (q.d > 0 ? ' · ' : '') + 'Ra ' + q.ra : ''); }
  function route(r) {
    var p = r.p, st = [], rd = dims().round, hrc = num(S.hrc);
    function add(he, en, d, m) { st.push({ he: he, en: en, d: d || '', m: m || [] }); }
    if (p.fam === 'mach' || p.fam === 'edm') { add('חומר גלם וניסור', 'Raw material and sawing', rd ? t('מוט, צינור או חישול', 'bar, tube or forging') : t('לוח, בלוק או חישול', 'plate, block or forging'), [rd ? 'machine-cold-saw' : 'machine-vertical-band-saw']); }
    if (p.id === 'brake') { add('חיתוך הפריסה', 'Cutting the flat blank', t('בלייזר, או בניקוב כשיש הרבה חורים', 'by laser, or by punching when there are many holes'), ['machine-laser-cutter', 'machine-turret-punch']); }
    add(p.he, p.en, '', p.m);
    if (p.fam === 'am' && p.id !== 'bj') { add('הפגת מאמצים והורדה מהפלטה', 'Stress relief and removal from the plate', t('ב-EDM חוט או במסור', 'by wire EDM or a saw'), ['machine-wire-edm']); }
    if (p.id === 'bj' || p.id === 'mim') { add('הסרת קושר וסינטור', 'Debinding and sintering', t('החלק מתכווץ, ולכן המידות מפוצות מראש', 'the part shrinks, so its sizes are compensated in advance'), []); }
    var inn = r.ops.filter(function (o) { return o.op && !o.op.x && !o.base; }), names = {};
    if (inn.length) { inn.forEach(function (o) { var n = L(o.op); (names[n] = names[n] || []).push(qLabel(o.q)); }); var dt = Object.keys(names).map(function (n) { return esc(n) + ': ' + names[n].map(bdi).join(', '); }).join('; '); if (p.fam === 'mach') { add('פעולות מדויקות באותה מכונה', 'Precise operations on the same machine', dt, []); } else { add('עיבוד שבבי של המשטחים המדויקים', 'Machining of the precise faces', dt, [rd ? 'machine-lathe' : 'machine-vmc-3axis']); } }
    D.FEAT.forEach(function (f) { if (!S.feat[f.id] || f.id === 'hole' || f.id === 'corner') { return; } var o = f.ops.filter(function (x) { return has(x.mats, S.mat); }); if (o.length) { add(f.he, f.en, o.map(L).map(esc).join(t(' או ', ' or ')), o[0].m); } });
    list(S.ht).forEach(function (h) { if (HT[h]) { add(HT[h][0], HT[h][1], hrc ? bdi('HRC ' + S.hrc) : '', [HT[h][2]]); } }); if (!list(S.ht).length && hrc >= 45 && S.mat !== 'hard') { add('הקשיה', 'Hardening', bdi('HRC ' + S.hrc), ['machine-vacuum-hardening-furnace']); }
    r.ops.filter(function (o) { return o.op && o.op.x; }).forEach(function (o) { var e = st.filter(function (s) { return s.id === o.op.id; })[0]; if (e) { e.d += ', ' + bdi(qLabel(o.q)); } else { add(o.op.he, o.op.en, bdi(qLabel(o.q)), o.op.m); st[st.length - 1].id = o.op.id; } });
    add('הסרת גרדים וניקוי', 'Deburring and cleaning', '', num(S.q) >= 50 ? ['machine-vibratory-finishing', 'machine-ultrasonic-cleaning-line'] : ['machine-ultrasonic-cleaning-line']);
    list(S.coat).forEach(function (c) { if (COAT[c]) { add(COAT[c][0], COAT[c][1], COAT[c][2] && !has(COAT[c][2], S.mat) ? '<span class="pf-warn">' + t('לא מתאים בדרך כלל לחומר שנבחר', 'usually not for the chosen material') + '</span>' : /anod3|en|crom|zinc|cad|hvof/.test(c) ? t('הציפוי משנה מידה: מוודאים אם הסובלנות לפני או אחרי הציפוי', 'the coating changes the size: check whether the tolerance is before or after it') : '', COAT[c][3] ? [COAT[c][3]] : []); } });
    var im = ['machine-cmm']; if (S.reqs.some(function (x) { return x.ra && num(x.ra) <= 1.6; })) { im.push('machine-contour-roughness-tester'); } add('בדיקה', 'Inspection', list(S.ndt).map(function (n) { return NDT[n] ? esc(t(NDT[n][0], NDT[n][1])) : ''; }).join(', '), im.concat(list(S.ndt).map(function (n) { return NDT[n] && NDT[n][2]; }).filter(function (m, i, a) { return m && im.indexOf(m) < 0 && a.indexOf(m) === i; })));
    return st;
  }

  // ---- rendering -----------------------------------------------------------------------------------------------------------------------------------------------
  function srcRef(k) { var i = Object.keys(D.SRC).indexOf(k) + 1; return i ? '<a class="pf-ref" href="#pf-src-' + k + '" title="' + esc(L(D.SRC[k])) + '">[' + i + ']</a>' : ''; }
  function mname(s) { var n = D.NAMES[s]; return n ? (HE ? n[0] : n[1]) : s; }
  function mlinks(m) { return m.filter(function (s) { return D.NAMES[s]; }).map(function (s) { return '<a href="' + BASE + s + '.html">' + esc(mname(s)) + '</a>'; }).join(' · '); }
  function termsOf(x) { return HE ? x : x.filter(function (y) { return !/[\u0590-\u05FF]/.test(y); }); }
  function links(p) {
    var h = '<div class="pf-links">', more = [];
    if (p.m && p.m.length) { h += '<div><b>' + t('דגם אינטראקטיבי', 'Interactive model') + ':</b> ' + mlinks(p.m) + '</div>'; }
    if (p.ch != null) { more.push('<a href="' + (HE ? '/manufacturing-course.html' : '/en/manufacturing-course-en.html') + '#ch=' + p.ch + '">🎬 ' + t('פרק בקורס', 'Course chapter') + '</a>'); }
    if (p.sub) { more.push('<a href="' + BASE + 'mfgtech.html#sub=' + p.sub + '">📖 ' + t('בעמוד הטכנולוגיות', 'On the technologies page') + '</a>'); }
    if (more.length) { h += '<div>' + more.join(' · ') + '</div>'; }
    if (p.t && termsOf(p.t).length) { h += '<div><b>' + t('מושגים', 'Terms') + ':</b> ' + termsOf(p.t).map(function (x) { return '<a href="' + BASE + 'explore.html?q=' + encodeURIComponent(x) + '">' + bdi(x) + '</a>'; }).join(' · ') + '</div>'; }
    return h + '</div>';
  }
  function dataLine(p) {
    var a = [], ts = p.ts;
    if (p.ct) { a.push(bdi('ISO 8062 CT' + p.ct[0] + '–CT' + p.ct[1]) + srcRef(ts) + srcRef('ct')); }
    else if (p.tl) { a.push(bdi('±' + p.tl[0] + (p.tl[1] ? ' + ' + p.tl[1] * 100 + '%' : '') + ' mm') + srcRef(ts)); }
    else if (p.it) { a.push(bdi('IT' + p.it[0] + '–' + p.it[1]) + srcRef('mh') + srcRef(ts || 'xo')); }
    if (p.ra) { a.push(bdi('Ra ' + (p.ra[0] === p.ra[1] ? p.ra[0] : p.ra[0] + '–' + p.ra[1]) + ' µm') + srcRef(p.rs || 'ra')); }
    if (p.eq && D.SRC[p.eq[1]]) { a.push(t('כדאי בערך מ-', 'worthwhile from about ') + bdi(p.eq[0].toLocaleString('en-US')) + srcRef(p.eq[1])); }
    if (p.tmax) { a.push(t('עובי עד ', 'thickness up to ') + bdi(p.tmax[0] + ' mm') + srcRef(p.tmax[1])); }
    return a.length ? '<div class="pf-data"><b>' + t('נתונים', 'Data') + ':</b> ' + a.join(' · ') + '</div>' : '';
  }
  function chip(c, s) { return '<li class="pf-c-' + c + '">' + s + '</li>'; }
  var LV = { 2: ['ok', t('בתנאים רגילים', 'under normal conditions')], 1: ['mid', t('בגבול היכולת', 'at the limit')], 3: ['unk', t('לא צוין במקורות', 'not given in the sources')] };
  function costable(p) { return has(['turn', 'swiss', 'millturn', 'mill3', 'mill5', 'laser', 'wj', 'brake', 'wedm'], p.id) && !(p.id === 'laser' && S.shape !== 'flat'); }
  function card(r, i) {
    var p = r.p, h = '<article class="pf-card" id="pf-p-' + p.id + '"><div class="pf-head"><span class="pf-n">' + (i + 1) + '</span><h3>' + esc(L(p)) + '</h3><span class="pf-fam">' + t(FAM[p.fam][0], FAM[p.fam][1]) + '</span></div><p class="pf-why">' + esc(L(p.why)) + '</p><ul class="pf-chips">';
    if (r.q != null) { h += r.q === 2 ? chip('ok', t('כמות: מתאים', 'Quantity: suits')) : r.q === 1 ? chip('mid', t('כמות: אפשרי', 'Quantity: possible')) : chip('bad', t('כמות: לא כלכלי', 'Quantity: not economical')); }
    var x = Object.keys(r.ext).length; if (r.ops.length) { h += r.st === 'ok' ? chip('ok', t('כל הדרישות במכונה אחת', 'All requirements on one machine')) : r.st === 'tight' ? chip('mid', t('במכונה אחת, בגבול היכולת', 'On one machine, at the limit')) : r.st === 'fin' ? chip('mid', x === 1 ? t('צריך עוד מכונה אחת', 'Needs one more machine') : t('צריך עוד ' + x + ' מכונות', 'Needs ' + x + ' more machines')) : chip('unk', t('חלק מהדרישות לא צוינו במקורות', 'Some requirements are not in the sources')); }
    h += '</ul>';
    if (r.ops.length) { h += (i ? '<details class="pf-rt"><summary>' + t('איך מגיעים לכל דרישה', 'How every requirement is reached') + '</summary>' : '') + '<table class="pf-ops"><thead><tr><th>' + t('דרישה', 'Requirement') + '</th><th>' + t('דרגה', 'Grade') + '</th><th>' + t('איך מגיעים אליה', 'How it is reached') + '</th></tr></thead><tbody>' + r.ops.map(function (o) { return '<tr><td>' + esc(t.apply(0, kindName(o.q.k))) + ' ' + bdi(qLabel(o.q)) + '</td><td>' + (o.q.it ? bdi(o.q.it < 3 ? '< IT3' : 'IT' + o.q.it) : '–') + '</td><td>' + (o.base && o.op ? t('בתהליך עצמו', 'in the process itself') : esc(L(o.op))) + ' <small class="pf-c-' + LV[o.lv][0] + '">' + LV[o.lv][1] + '</small></td></tr>'; }).join('') + '</tbody></table>' + (i ? '</details>' : ''); }
    r.notes.forEach(function (n) { h += '<p class="pf-caut">⚠️ ' + n + '</p>'; });
    h += '<details class="pf-rt"' + (i === 0 ? ' open' : '') + '><summary>' + t('מסלול ייצור מוצע', 'Suggested route') + '</summary><ol>' + route(r).map(function (s) { return '<li><b>' + esc(L(s)) + '</b>' + (s.d ? ' <span>' + s.d + '</span>' : '') + (s.m.length ? '<small>' + mlinks(s.m) + '</small>' : '') + '</li>'; }).join('') + '</ol></details>';
    h += dataLine(p) + links(p); if (costable(p)) { h += '<button type="button" class="pf-btn pf-cost" data-cost="' + p.id + '">💰 ' + t('תמחיר לתהליך הזה', 'Cost estimate for this process') + '</button>'; }
    return h + '</article>';
  }
  function kindName(k) { var o = OPT.kind.filter(function (x) { return x[0] === k; })[0]; return [o[1], o[2]]; }
  function render() {
    var box = doc.getElementById('pf-out'); if (!box) { return; }
    try { history.replaceState(null, '', location.pathname + location.search + (DRAW ? '#part' : hashOf())); } catch (e) { /* ignore */ }   /* values read from a drawing stay out of the address */
    paintForm(); var h = '';
    if (!S.mat || !S.shape) { box.innerHTML = '<p class="pf-need">' + t('כדי לקבל המלצות, בוחרים חומר וצורה.', 'Pick a material and a shape to get suggestions.') + '</p>' + sources(); costBox(null); return; }
    var ev = evaluate(), top = ev.ok;
    h += '<h2 class="pf-h">' + t('תהליכים מתאימים', 'Processes that fit') + '</h2>';
    if (!top.length) { h += '<p class="pf-need">' + t('לא נמצא תהליך שמתאים לכל הדרישות. אפשר לשנות את הצורה, את החומר או את הסובלנות.', 'No process fits all the requirements. Try another shape, material or tolerance.') + '</p>'; }
    var nt = Math.min(4, Math.max(1, top.filter(function (r) { return r.q !== 0; }).length)); top.slice(0, nt).forEach(function (r, i) { h += card(r, i); });
    if (top.length > nt) { h += '<details class="pf-more"><summary>' + (top.length - nt === 1 ? t('עוד תהליך אפשרי אחד, פחות מתאים', 'One more possible process, less suitable') : t('עוד ' + (top.length - nt) + ' תהליכים אפשריים, פחות מתאימים', (top.length - nt) + ' more possible processes, less suitable')) + '</summary>' + top.slice(nt).map(function (r, i) { return card(r, i + nt); }).join('') + '</details>'; }
    var fs = D.FEAT.filter(function (f) { return S.feat[f.id]; });
    if (fs.length) { h += '<h2 class="pf-h">' + t('פעולות למאפיינים שבחרת', 'Operations for the features you picked') + '</h2>'; fs.forEach(function (f) { var ops = f.ops.filter(function (o) { return has(o.mats, S.mat); }); h += '<article class="pf-card pf-feat"><div class="pf-head"><h3>' + esc(L(f)) + '</h3></div>' + (ops.length ? ops.map(function (o) { return '<div class="pf-op"><b>' + esc(L(o)) + '</b>' + dataLine(o) + links(o) + '</div>'; }).join('') : '<p class="pf-why">' + t('החומר לא מתאים לתהליך', 'the material does not suit the process') + '</p>') + '</article>'; }); }
    var bad = ev.bad.map(function (r) { var o = r.ops.filter(function (x) { return !x.op; })[0]; return [r.p, t('לא מגיע לדרישה ', 'does not reach ') + bdi(qLabel(o.q)) + (o.q.it ? ' (' + bdi(o.q.it < 3 ? '< IT3' : 'IT' + o.q.it) + ')' : '')]; }).concat(ev.no);
    if (bad.length) { h += '<details class="pf-more pf-no"><summary>' + t('תהליכים שלא מתאימים', 'Processes that do not fit') + ' (' + bad.length + ')</summary><ul>' + bad.map(function (b) { return '<li><b>' + esc(L(b[0])) + '</b>: ' + b[1] + '</li>'; }).join('') + '</ul></details>'; }
    box.innerHTML = h + '<p class="pf-note">' + t('המלצה ראשונית לפי טבלאות כלליות. היכולת בפועל תלויה בגודל, בחומר, בקיבוע ובמצב הכלי. ההתאמה לכמות היא הערכה של הדף לפי עלות הכלי, אלא אם מופיע לידה מקור.', 'A first suggestion from general tables. The real capability depends on the size, the material, the workholding and the tool. The fit to the quantity is the page\'s judgement from the cost of the tooling, unless a source is shown next to it.') + ' ' + srcRef('xo') + srcRef('cam') + '</p>' + sources();
    costBox(ev);
  }
  function sources() { return '<details class="pf-src"><summary>' + t('מקורות', 'Sources') + '</summary><ol>' + Object.keys(D.SRC).map(function (k) { var u = D.SRC[k].u, own = u[0] === '/'; return '<li id="pf-src-' + k + '"><a href="' + (own && !HE ? '/en' + u : u) + '"' + (own ? '' : ' target="_blank" rel="noopener"') + '>' + esc(L(D.SRC[k])) + '</a></li>'; }).join('') + '</ol></details>'; }

  // ---- the cost estimate and the drawing report live in part-cost.js --------------------------------------------------------------------------------------------------
  var API = { D: D, HE: HE, BASE: BASE, t: t, L: L, esc: esc, bdi: bdi, num: num, fmt: fmt, has: has, list: list, COAT: COAT, HT: HT, NDT: NDT, OPT: OPT, itTol: itTol, gradeOf: gradeOf, bandOf: bandOf, gen2768: gen2768, dims: dims, weights: weights, alloy: alloy, aname: aname, reqOf: reqOf, evaluate: evaluate, qLabel: qLabel, srcRef: srcRef, mlinks: mlinks, costable: costable, loadMats: loadMats, render: function () { render(); }, get S() { return S; }, set S(v) { S = v; }, fresh: fresh, get MATS() { return MATS; }, get DRAW() { return DRAW; }, set DRAW(v) { DRAW = v; }, refill: function () { fill(); render(); } };
  window.MHPart = API;
  function script(u) { return new Promise(function (ok, no) { var s = doc.createElement('script'); s.src = u; s.onload = ok; s.onerror = function () { s.remove(); no(new Error(u)); }; doc.head.appendChild(s); }); }
  function need(k) { need[k] = need[k] || script('/' + k + '.js?v=' + VER).catch(function (e) { need[k] = null; throw e; }); return need[k]; }
  var lastEv = null;
  function costBox(ev) { lastEv = ev; var b = doc.getElementById('pf-costbox'); if (!b) { return; } if (!ev) { b.innerHTML = ''; return; } need('part-cost').then(function () { if (lastEv === ev) { window.MHCost.paint(b, ev); } }).catch(function () { b.innerHTML = '<p class="pf-need">' + t('התמחיר לא נטען. בודקים את החיבור ומרעננים.', 'The estimate did not load. Check the connection and refresh.') + '</p>'; }); }
  function takeFile(f) {
    var b = doc.getElementById('pf-dwg'); if (!f || !b) { return; }
    b.hidden = false; b.innerHTML = '<p class="pf-need" role="status">⏳ ' + t('קורא את השרטוט במכשיר שלך…', 'Reading the drawing on your device…') + ' <span id="pf-prog"></span></p>';
    function prog(k, v) { var e = doc.getElementById('pf-prog'); if (e) { e.innerHTML = t('זיהוי טקסט ', 'reading text ') + bdi(Math.round(v * 100) + '%'); } }
    Promise.all([need('part-drawing'), need('part-cost'), loadMats()]).then(function () { return window.MHDraw.open(f, { progress: prog }); }).then(function (d) { DRAW = { name: f.name, doc: d, r: window.MHDraw.parse(d) }; window.MHCost.fromDrawing(); fill(); render(); window.MHCost.report(b); b.scrollIntoView({ block: 'start', behavior: 'smooth' }); }).catch(function (e) {
      var m = String(e && e.message || e), T = { dwg: t('קובץ DWG הוא פורמט סגור שהדפדפן לא יכול לקרוא. שומרים אותו בתוכנת השרטוט כ-PDF או כ-DXF ומעלים שוב.', 'DWG is a closed format that a browser cannot read. Save it from the CAD program as PDF or DXF and try again.'), cad: t('זה קובץ מודל ולא שרטוט. מייצאים ממנו שרטוט כ-PDF או כ-DXF.', 'This is a model file, not a drawing. Export the drawing as PDF or DXF.'), big: t('הקובץ גדול מ-60MB.', 'The file is larger than 60 MB.'), type: t('הכלי קורא PDF, DXF ותמונות (PNG, JPG, WebP).', 'The tool reads PDF, DXF and pictures (PNG, JPG, WebP).') };
      b.innerHTML = '<p class="pf-need pf-err" role="alert">' + (T[m] || (/password/i.test(m) ? t('הקובץ מוגן בסיסמה.', 'The file is protected by a password.') : t('לא הצלחתי לקרוא את הקובץ. אפשר לנסות PDF שיוצא ישירות מתוכנת השרטוט.', 'The file could not be read. Try a PDF exported directly from the CAD program.'))) + '</p>'; if (window.console && !T[m]) { console.warn('[part]', e); }
    });
  }

  // ---- the form ------------------------------------------------------------------------------------------------------------------------------------------------
  function group(key, title, opts, cls) { return '<fieldset class="pf-f ' + (cls || '') + '"><legend>' + title + '</legend><div class="pf-opts">' + opts.map(function (o) { return '<button type="button" class="pf-o" data-k="' + key + '" data-v="' + o[0] + '" aria-pressed="false"><span>' + esc(HE ? o[1] : o[2]) + '</span>' + (o[3] ? '<small>' + esc(HE ? o[3] : o[4]) + '</small>' : '') + '</button>'; }).join('') + '</div></fieldset>'; }
  function inp(id, lab, ph) { return '<label data-f="' + id + '"><span>' + lab + '</span><input type="text" inputmode="decimal" dir="ltr" autocomplete="off" data-in="' + id + '"' + (ph ? ' placeholder="' + ph + '"' : '') + '></label>'; }
  function checks(key, o, nm) { return Object.keys(o).map(function (k) { return '<label class="pf-chk"><input type="checkbox" data-set="' + key + '" value="' + k + '"> ' + esc(nm(o[k])) + '</label>'; }).join(''); }
  function form() {
    var two = function (a) { return t(a[0], a[1]); }, h = '<p class="pf-intro">' + t('מתארים את החלק, או מעלים שרטוט, ומקבלים תהליכים מתאימים, מסלול ייצור מלא ותמחיר. כל דרישת דיוק נבדקת לבד: קדח, קוטר חיצוני, משטח או מתאר.', 'Describe the part, or pick a drawing, and get the processes that fit, a full route and a cost estimate. Every precise feature is checked on its own: hole, outside diameter, face or contour.') + '</p>';
    h += '<div class="pf-drop" id="pf-drop"><div><b>📐 ' + t('יש שרטוט? הכלי יקרא אותו וינתח', 'Have a drawing? The tool reads and analyses it') + '</b><p>' + t('PDF, DXF או תמונה. הקובץ נקרא במכשיר שלך בלבד ולא נשלח לשום שרת.', 'PDF, DXF or a picture. The file is read only on your device and is never sent to a server.') + '</p></div><div class="pf-dropb"><label class="pf-btn pf-main" for="pf-file">' + t('בחירת קובץ', 'Choose a file') + '</label><input type="file" id="pf-file" class="pf-sr" accept=".pdf,.dxf,.dwg,image/*"><button type="button" class="pf-btn" id="pf-demo">' + t('ניסיון עם שרטוט לדוגמה', 'Try a sample drawing') + '</button></div></div><section id="pf-dwg" hidden></section>';
    h += '<div class="pf-form">' + group('mat', t('חומר', 'Material'), OPT.mat, 'pf-wide');
    h += '<fieldset class="pf-f"><legend>' + t('סגסוגת (לא חובה)', 'Alloy (optional)') + '</legend><div class="pf-tol"><label><span>' + t('שם או מספר תקן', 'Name or standard number') + '</span><input type="text" id="pf-al" list="pf-als" autocomplete="off" placeholder="4140, 42CrMo4, 6061…"></label></div><datalist id="pf-als"></datalist><output id="pf-alo" class="pf-itout"></output></fieldset>';
    h += '<fieldset class="pf-f"><legend>' + t('כמות', 'Quantity') + '</legend><div class="pf-tol">' + inp('q', t('יחידות בהזמנה', 'Parts per order')) + '</div><div class="pf-opts pf-mt">' + ['1', '10', '100', '1000', '10000'].map(function (q) { return '<button type="button" class="pf-o" data-k="q" data-v="' + q + '" aria-pressed="false">' + (+q).toLocaleString('en-US') + '</button>'; }).join('') + '</div></fieldset>';
    h += group('shape', t('צורת החלק', 'Shape of the part'), OPT.shape, 'pf-wide');
    h += '<fieldset class="pf-f pf-wide"><legend>' + t('מידות כלליות (מ"מ)', 'Overall size (mm)') + '</legend><div class="pf-tol">' + inp('L', t('אורך', 'Length')) + inp('W', '') + inp('H', t('גובה', 'Height')) + inp('T', t('עובי', 'Thickness')) + inp('kg', t('משקל החלק (ק"ג, אם ידוע)', 'Part weight (kg, if known)')) + '</div><output id="pf-wt" class="pf-itout"></output></fieldset>';
    h += '<fieldset class="pf-f pf-wide"><legend>' + t('דרישות דיוק: שורה לכל מאפיין', 'Accuracy: one line for every feature') + '</legend><p class="pf-hint">' + t('סובלנות: ', 'Tolerance: ') + bdi('H7') + ' · ' + bdi('±0.01') + ' · ' + bdi('+0.02/-0.01') + '</p><div id="pf-reqs"></div><button type="button" class="pf-btn" id="pf-addr">+ ' + t('עוד דרישה', 'Another requirement') + '</button></fieldset>';
    h += '<fieldset class="pf-f pf-wide"><legend>' + t('מאפיינים ודרישות נוספות', 'Features and other requirements') + '</legend><div class="pf-opts">' + D.FEAT.map(function (f) { return '<label class="pf-chk"><input type="checkbox" data-set="feat" value="' + f.id + '"> ' + esc(L(f)) + '</label>'; }).join('') + OPT.flags.map(function (o) { return '<label class="pf-chk"><input type="checkbox" data-set="flags" value="' + o[0] + '"> ' + esc(HE ? o[1] : o[2]) + '</label>'; }).join('') + '</div></fieldset>';
    h += '<details class="pf-f pf-wide pf-det" id="pf-post"><summary>' + t('טיפול תרמי, ציפוי ובדיקות', 'Heat treatment, coating and inspection') + '</summary><div class="pf-tol">' + inp('hrc', t('קשיות סופית (HRC)', 'Final hardness (HRC)')) + '</div><div class="pf-opts pf-mt">' + checks('ht', HT, two) + '</div><div class="pf-opts pf-mt">' + checks('coat', COAT, two) + '</div><div class="pf-opts pf-mt">' + checks('ndt', NDT, two) + '</div></details>';
    h += '</div><div class="pf-bar"><button type="button" class="pf-btn" id="pf-share">🔗 ' + t('קישור לבחירה הזו', 'Link to this choice') + '</button><button type="button" class="pf-btn" id="pf-reset">' + t('איפוס', 'Reset') + '</button><span id="pf-msg" aria-live="polite"></span></div><div id="pf-out" aria-live="polite"></div><section id="pf-costbox"></section>';
    return h;
  }
  function reqRow(r, i) {
    return '<div class="pf-req1" data-i="' + i + '"><label><span>' + t('מאפיין', 'Feature') + '</span><select data-r="k"><option value="">' + t('בחירה', 'Pick') + '</option>' + OPT.kind.map(function (k) { return '<option value="' + k[0] + '"' + (r.k === k[0] ? ' selected' : '') + '>' + t(k[1], k[2]) + '</option>'; }).join('') + '</select></label><label><span>' + t('מידה (מ"מ)', 'Size (mm)') + '</span><input type="text" inputmode="decimal" dir="ltr" data-r="d" value="' + esc(r.d) + '"></label><label><span>' + t('סובלנות', 'Tolerance') + '</span><input type="text" dir="ltr" autocomplete="off" data-r="tol" value="' + esc(r.tol) + '" placeholder="H7 / ±0.05"></label><label><span>Ra (µm)</span><select data-r="ra"><option value="">–</option>' + OPT.ra.map(function (x) { return '<option' + (r.ra === x ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></label><label class="pf-nn"><span>' + t('כמה', 'Count') + '</span><input type="text" inputmode="numeric" dir="ltr" data-r="n" value="' + esc(r.n) + '"></label><output></output>' + (S.reqs.length > 1 ? '<button type="button" class="pf-x" data-del="' + i + '" aria-label="' + t('מחיקת הדרישה', 'Delete the requirement') + '">✕</button>' : '') + '</div>';
  }
  function fill() {   /* the state into the inputs */
    var root = doc.getElementById('xpart'); if (!root || !root.dataset.ready) { return; }
    root.querySelectorAll('[data-in]').forEach(function (e) { e.value = S[e.dataset.in]; }); doc.getElementById('pf-reqs').innerHTML = S.reqs.map(reqRow).join(''); var a = alloy(); doc.getElementById('pf-al').value = a ? aname(a) : '';
    if (list(S.ht).length || list(S.coat).length || list(S.ndt).length || S.hrc) { doc.getElementById('pf-post').open = true; }
  }
  function paintForm() {
    var root = doc.getElementById('xpart'); if (!root) { return; } var rd = dims().round, sh = S.shape === 'flat' || S.shape === 'bent';
    root.querySelectorAll('.pf-o').forEach(function (b) { b.setAttribute('aria-pressed', String(S[b.dataset.k] === b.dataset.v)); });
    root.querySelectorAll('[data-set]').forEach(function (c) { c.checked = !!S[c.dataset.set][c.value]; });
    var W = root.querySelector('[data-f="W"]'); W.querySelector('span').textContent = rd ? t('קוטר חיצוני', 'Outside diameter') : t('רוחב', 'Width'); root.querySelector('[data-f="H"]').hidden = rd || sh || S.shape === 'spring'; root.querySelector('[data-f="T"]').hidden = !sh;
    root.querySelectorAll('.pf-req1').forEach(function (e) { var q = S.reqs[+e.dataset.i]; if (!q) { return; } var z = reqOf(q); e.querySelector('output').innerHTML = z.it ? bdi((z.it < 3 ? '< IT3' : z.band * 1000 > (itTol(16, z.d) || 0) * 1.6 ? '> IT16' : 'IT' + z.it) + ' · ' + fmt(z.band * 1000, 0) + ' µm') : q.tol && q.d ? t('סובלנות לא מובנת', 'tolerance not understood') : ''; });
    var w = weights(), a = alloy(); doc.getElementById('pf-wt').innerHTML = w.full && S.mat ? t('חומר מלא: ', 'Full stock: ') + bdi(fmt(w.full, w.full < 1 ? 3 : 2) + ' kg') + (w.given ? '' : t(' · הערכה לחלק: ', ' · estimate for the part: ') + bdi(fmt(w.part, w.part < 1 ? 3 : 2) + ' kg')) : '';
    doc.getElementById('pf-alo').innerHTML = a ? bdi((a[4] ? a[4] + ' g/cm³' : '')) + (a[7] ? ' · <a href="' + BASE + 'materials/' + a[7] + '.html">' + t('דף החומר', 'Material page') + '</a>' : '') : '';
  }
  function matchAlloy(s) { s = s.trim().toUpperCase(); if (!s || !MATS) { return null; } var f = function (fn) { return MATS.filter(fn)[0]; }; return f(function (m) { return aname(m).toUpperCase() === s; }) || f(function (m) { return m[6].some(function (x) { return x === s || x.replace(/^(AISI|AL|EN|UNS|ASTM)\s+/, '') === s; }); }) || f(function (m) { return s.length > 2 && (m[1] + ' ' + m[2]).toUpperCase().split(/[\s\/(),]+/).indexOf(s) >= 0; }) || f(function (m) { return s.length > 3 && (m[1] + m[2]).toUpperCase().indexOf(s) >= 0; }); }
  API.matchAlloy = matchAlloy;
  function wire(root) {
    root.addEventListener('click', function (e) {
      var b = e.target.closest('.pf-o:not([data-cost])'); if (b) { var k = b.dataset.k; S[k] = S[k] === b.dataset.v ? '' : b.dataset.v; if (k === 'q') { root.querySelector('[data-in="q"]').value = S.q; } if (k === 'mat') { var a = alloy(); if (a && a[3] !== S.mat && !(S.mat === 'hard' && a[3] === 'steel')) { S.al = ''; doc.getElementById('pf-al').value = ''; } alloys(); } render(); return; }
      b = e.target.closest('[data-del]'); if (b) { S.reqs.splice(+b.dataset.del, 1); doc.getElementById('pf-reqs').innerHTML = S.reqs.map(reqRow).join(''); render(); return; }
      b = e.target.closest('[data-cost]'); if (b) { var inT = b.closest('#pf-cmp'); S.cp = b.dataset.cost; render(); need('part-cost').then(function () { ((inT && doc.querySelector('.pf-dh')) || doc.getElementById('pf-costbox')).scrollIntoView({ block: 'start', behavior: 'smooth' }); }, function () { /* shown in the box */ }); }
    });
    root.addEventListener('change', function (e) { var c = e.target; if (c.dataset.set) { S[c.dataset.set][c.value] = c.checked ? 1 : 0; render(); } else if (c.id === 'pf-file') { takeFile(c.files[0]); c.value = ''; } });
    root.addEventListener('input', function (e) {
      var c = e.target; if (c.dataset.in) { S[c.dataset.in] = c.dataset.in === 'q' ? c.value.replace(/[^\d]/g, '') : c.value.trim(); render(); }
      else if (c.dataset.r) { S.reqs[+c.closest('.pf-req1').dataset.i][c.dataset.r] = c.value.trim(); render(); }
      else if (c.id === 'pf-al') { var m = matchAlloy(c.value); S.al = m ? m[0] : ''; if (m && m[3] !== 'x' && !(S.mat === 'hard' && m[3] === 'steel')) { S.mat = m[3]; } render(); }
    });
    doc.getElementById('pf-al').addEventListener('focus', function () { loadMats().then(alloys); });
    doc.getElementById('pf-addr').addEventListener('click', function () { S.reqs.push({ k: '', d: '', tol: '', ra: '', n: '1' }); doc.getElementById('pf-reqs').innerHTML = S.reqs.map(reqRow).join(''); render(); var a = root.querySelectorAll('.pf-req1 select[data-r="k"]'); a[a.length - 1].focus(); });
    doc.getElementById('pf-reset').addEventListener('click', function () { S = fresh(); DRAW = null; if (window.MHCost) { window.MHCost.clear(); } var b = doc.getElementById('pf-dwg'); b.innerHTML = ''; b.hidden = true; doc.getElementById('pf-post').open = false; fill(); render(); });
    doc.getElementById('pf-demo').addEventListener('click', function () { fetch('/img/part-sample.pdf').then(function (r) { if (!r.ok) { throw new Error('sample'); } return r.blob(); }).then(function (b) { takeFile(new File([b], 'demo-shaft.pdf', { type: 'application/pdf' })); }).catch(function () { takeFile(new File([''], 'demo.pdf')); }); });
    var dz = doc.getElementById('pf-drop'); ['dragover', 'dragleave', 'drop'].forEach(function (n) { dz.addEventListener(n, function (e) { e.preventDefault(); dz.classList.toggle('pf-over', n === 'dragover'); if (n === 'drop' && e.dataTransfer.files[0]) { takeFile(e.dataTransfer.files[0]); } }); });
    doc.getElementById('pf-share').addEventListener('click', function () { var u = location.origin + location.pathname + hashOf(), m = doc.getElementById('pf-msg'); var done = function () { m.textContent = t('הקישור הועתק', 'Link copied'); setTimeout(function () { m.textContent = ''; }, 2500); }; if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(u).then(done, function () { m.textContent = u; }); } else { m.textContent = u; } });
  }
  function alloys() { var d = doc.getElementById('pf-als'); if (!d || !MATS) { return; } d.innerHTML = MATS.filter(function (m) { return m[3] !== 'x' && (!S.mat || m[3] === S.mat || (S.mat === 'hard' && m[3] === 'steel')); }).map(function (m) { return '<option value="' + esc(aname(m)) + '">'; }).join(''); }

  // ---- the mode switch on the smart search page ----------------------------------------------------------------------------------------------------------------
  var CSS = [

    '.pf-switch{display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 12px}',
    '.pf-switch button{flex:1 1 220px;font:inherit;font-size:15px;font-weight:700;padding:12px 14px;border-radius:12px;border:2px solid var(--border);background:var(--card);color:var(--text);cursor:pointer}',
    '.pf-switch button[aria-selected="true"]{border-color:var(--blue);background:var(--surface);box-shadow:inset 0 -3px 0 var(--blue)}',
    '.pf-switch button:focus-visible,.pf-o:focus-visible,.pf-btn:focus-visible{outline:2px solid var(--blue);outline-offset:2px}',
    '#xpart{margin-top:4px}', '.pf-intro{color:var(--muted);font-size:14px;line-height:1.8;margin:0 0 12px}',
    '.pf-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px}',
    '.pf-f{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:10px 12px;margin:0;min-width:0}', '.pf-wide{grid-column:1/-1}',
    '.pf-f legend{font-weight:800;font-size:14px;padding:0 6px;color:var(--text)}',
    '.pf-opts{display:flex;flex-wrap:wrap;gap:6px}',
    '.pf-o{font:inherit;font-size:13px;padding:7px 10px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:start;line-height:1.3}',
    '.pf-o small{font-size:11px;color:var(--muted)}', '.pf-o[aria-pressed="true"]{border-color:var(--blue);background:var(--blue);color:#fff}', '.pf-o[aria-pressed="true"] small{color:#fff;opacity:.85}',
    '.pf-tol{display:flex;gap:10px;flex-wrap:wrap}', '.pf-tol label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--muted);flex:1 1 110px}',
    '.pf-tol input{font:inherit;font-size:15px;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);width:100%;box-sizing:border-box}',
    '.pf-itout{display:block;margin-top:6px;font-weight:800;color:var(--blue)}',
    '.pf-chk{display:flex;align-items:center;gap:6px;font-size:13px;padding:5px 8px;border:1px solid var(--border);border-radius:10px;background:var(--surface);cursor:pointer}',
    '.pf-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}', '.pf-btn{font:inherit;font-size:13px;padding:7px 12px;border-radius:10px;border:1px solid var(--border);background:var(--card);color:var(--text);cursor:pointer}',
    '#pf-msg{font-size:12px;color:var(--muted);word-break:break-all}',
    '.pf-req{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.9;margin:6px 0}',
    '.pf-need{color:var(--muted);font-size:14px;margin:12px 0}', '.pf-h{font-size:18px;font-weight:800;margin:16px 0 8px;color:var(--text)}',
    '.pf-card{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin:0 0 10px}',
    '.pf-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}', '.pf-head h3{font-size:16px;font-weight:800;margin:0;color:var(--text)}',
    '.pf-n{width:26px;height:26px;border-radius:50%;background:var(--blue);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex:0 0 26px}',
    '.pf-fam{font-size:11px;color:var(--muted);border:1px solid var(--border);border-radius:999px;padding:2px 8px}',
    '.pf-why{font-size:13px;line-height:1.8;color:var(--text);margin:6px 0}',
    '.pf-chips{list-style:none;padding:0;margin:6px 0;display:flex;flex-wrap:wrap;gap:6px}', '.pf-chips li{font-size:12px;padding:3px 8px;border-radius:999px;border:1px solid var(--border)}',
    '.pf-c-ok{border-color:var(--green)!important;color:var(--green)}', '.pf-c-mid{border-color:var(--orange)!important;color:var(--orange)}', '.pf-c-bad{border-color:var(--red)!important;color:var(--red)}', '.pf-c-unk{color:var(--muted)}',
    '.pf-route{font-size:13px;margin:6px 0;padding:6px 10px;border-inline-start:3px solid var(--blue);background:var(--surface);border-radius:6px}',
    '.pf-data{font-size:12px;color:var(--muted);margin:4px 0}', '.pf-links{font-size:13px;line-height:1.9;margin-top:6px}', '.pf-links a,.pf-req a,.pf-src a{color:var(--blue);text-decoration:none}', '.pf-links a:hover{text-decoration:underline}',
    '.pf-ref{font-size:11px;color:var(--blue);text-decoration:none;vertical-align:super}',
    '.pf-finl{margin-top:6px;font-size:13px}', '.pf-finl summary,.pf-more summary,.pf-src summary{cursor:pointer;font-weight:700;color:var(--text)}',
    '.pf-more,.pf-src{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:10px 12px;margin:10px 0}', '.pf-more>.pf-card{margin-top:10px}',
    '.pf-no ul,.pf-src ol{margin:8px 0 0;padding-inline-start:20px;font-size:13px;line-height:1.8}', '.pf-op{border-top:1px dashed var(--border);padding-top:8px;margin-top:8px}', '.pf-op:first-of-type{border-top:0;margin-top:4px;padding-top:0}',
    '.pf-note{font-size:12px;color:var(--muted);line-height:1.8;margin:10px 0}',
    '@media(max-width:520px){.pf-switch button{font-size:14px;padding:10px}.pf-o{font-size:12.5px}}',
    '.pf-sr{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden}', '.pf-drop:has(#pf-file:focus-visible){outline:2px solid var(--blue);outline-offset:2px}', '#xpart [hidden]{display:none!important}',
    '.pf-drop{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;border:2px dashed var(--blue);border-radius:14px;padding:14px 16px;margin:0 0 12px;background:var(--card)}', '.pf-drop b{font-size:16px;color:var(--text)}', '.pf-drop p{margin:4px 0 0;font-size:13px;line-height:1.7;color:var(--muted)}', '.pf-dropb{display:flex;gap:8px;flex-wrap:wrap}', '.pf-over{background:var(--surface);border-style:solid}',
    '#pf-dwg,#pf-costbox,.pf-card{scroll-margin-top:76px}', '.pf-itout a,.pf-facts a{color:var(--blue)}', '.pf-main{background:var(--blue);border-color:var(--blue);color:#fff;font-weight:700}', '#pf-dwg{margin:0 0 14px}', '.pf-mt{margin-top:8px}', '.pf-hint{font-size:12px;color:var(--muted);margin:0 0 8px}', '.pf-det>summary{cursor:pointer;font-weight:800;font-size:14px;color:var(--text)}', '.pf-det[open]>summary{margin-bottom:10px}',
    '.pf-req1{display:grid;grid-template-columns:minmax(120px,1.5fr) minmax(74px,1fr) minmax(96px,1.3fr) minmax(74px,.8fr) 58px minmax(96px,auto) 34px;gap:8px;align-items:end;padding:8px 0;border-top:1px dashed var(--border)}', '.pf-req1:first-child{border-top:0;padding-top:0}', '.pf-req1 label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--muted);min-width:0}', '.pf-req1 input,.pf-req1 select,.pf-cst input{font:inherit;font-size:15px;padding:8px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);width:100%;box-sizing:border-box;min-width:0}', '.pf-req1 output{font-weight:800;font-size:13px;color:var(--blue);padding-bottom:9px}', '.pf-x{font:inherit;border:1px solid var(--border);background:var(--card);color:var(--muted);border-radius:10px;height:38px;cursor:pointer}',
    '.pf-ops{width:100%;border-collapse:collapse;font-size:13px;margin:6px 0}', '.pf-ops th{text-align:start;font-size:12px;color:var(--muted);font-weight:700;padding:4px 6px;border-bottom:1px solid var(--border)}', '.pf-ops td{padding:6px;border-bottom:1px solid var(--border);color:var(--text);vertical-align:top}', '.pf-ops small{display:block;font-size:11.5px;border:0!important}',
    '.pf-caut{font-size:13px;line-height:1.7;color:var(--text);background:var(--surface);border-inline-start:3px solid var(--orange);border-radius:6px;padding:6px 10px;margin:6px 0}', '.pf-warn{color:var(--orange);font-weight:700}', '.pf-err{color:var(--red)}', '.pf-rt{margin:8px 0;font-size:13px}', '.pf-rt summary{cursor:pointer;font-weight:700;color:var(--text)}', '.pf-rt ol{margin:8px 0 0;padding-inline-start:22px;line-height:1.7}', '.pf-rt li{margin-bottom:6px;color:var(--text)}', '.pf-rt li span{color:var(--muted)}', '.pf-rt small{display:block;font-size:12px}', '.pf-rt a{color:var(--blue);text-decoration:none}', '.pf-cost{margin-top:8px}',
    '@media(max-width:640px){.pf-req1{grid-template-columns:repeat(6,1fr)}.pf-req1 label:nth-of-type(1){grid-column:1/6}.pf-req1 label:nth-of-type(2),.pf-req1 label:nth-of-type(3){grid-column:span 3}.pf-req1 label:nth-of-type(4),.pf-req1 label:nth-of-type(5){grid-column:span 2}.pf-req1 output{grid-column:span 2;grid-row:auto;align-self:end}.pf-x{grid-column:6;grid-row:1}}'
  ].join('\n');
  function setMode(part, root, sw) {
    sw.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-selected', String(i === (part ? 1 : 0))); b.tabIndex = (i === (part ? 1 : 0)) ? 0 : -1; });
    var xp = doc.getElementById('xpart');
    Array.prototype.forEach.call(root.children, function (n) { if (n !== sw && n !== xp) { if (part) { n.dataset.pfHid = '1'; n.style.setProperty('display', 'none', 'important'); } else if (n.dataset.pfHid) { n.style.removeProperty('display'); delete n.dataset.pfHid; } } });
    xp.hidden = !part;
    if (part) { if (!xp.dataset.ready) { xp.innerHTML = form(); wire(xp); xp.dataset.ready = '1'; } fill(); render(); loadMats().then(function () { alloys(); fill(); render(); }); }
    else { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ } }
  }
  function init() {
    var root = doc.getElementById('xroot'); if (!root || doc.getElementById('xpart')) { return; }
    var st = doc.createElement('style'); st.id = 'pf-css'; st.textContent = CSS; (doc.head || doc.documentElement).appendChild(st);
    var sw = doc.createElement('div'); sw.className = 'pf-switch'; sw.setAttribute('role', 'tablist');
    sw.innerHTML = '<button type="button" role="tab" id="pf-tab-s" aria-controls="xroot">🔎 ' + t('חיפוש לפי מושג', 'Search by term') + '</button><button type="button" role="tab" id="pf-tab-p" aria-controls="xpart">🧩 ' + t('איזה תהליך מתאים לחלק שלי?', 'Which process suits my part?') + '</button>';
    root.insertBefore(sw, root.firstChild);
    var xp = doc.createElement('div'); xp.id = 'xpart'; xp.setAttribute('role', 'tabpanel'); xp.setAttribute('aria-labelledby', 'pf-tab-p'); xp.hidden = true;
    root.appendChild(xp);
    var b = sw.querySelectorAll('button');
    b[0].addEventListener('click', function () { setMode(false, root, sw); });
    b[1].addEventListener('click', function () { setMode(true, root, sw); });
    sw.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { var i = b[0] === doc.activeElement ? 1 : 0; b[i].focus(); b[i].click(); e.preventDefault(); } });
    var part = readHash();
    setMode(part, root, sw);
    addEventListener('hashchange', function () {
      if (location.hash.indexOf('#part') !== 0 || location.hash === hashOf()) { return; }
      readHash();
      setMode(true, root, sw);
    });
  }
  function run() { try { init(); } catch (e) { if (window.console && console.warn) { console.warn('[part]', e); } } }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();
