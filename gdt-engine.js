/*! METAL HUB - gdt-engine.js: what a measured surface gives for every geometric characteristic. No page code: also runs in Node for tests.
 *  Lengths in mm, deviations and results in micrometres. The zone of a characteristic is the narrowest one that holds all the points (linearised: deviations are tiny against the part). */
(function (root) {
  'use strict';
  var Z = (root.MHLP || (typeof require !== 'undefined' && require('./mini3d.js'))).zone, PI = Math.PI;
  /* X, Y in -1..1. Every shape has the full range of its own value: a bow of 20 alone is a flatness of 20 */
  function plane(e, X, Y) { return (e.off || 0) + (e.tx || 0) * X / 2 + (e.ty || 0) * Y / 2 + (e.bow || 0) * (0.5 - (X * X + Y * Y) / 2) + (e.tw || 0) * X * Y / 2 + (e.wv || 0) * Math.sin(2.5 * PI * X) / 2; }
  function shaft(e, f, s) { /* s: -1..1 along the axis; radial deviation from the nominal radius, about the datum axis A */
    var c = (e.ecc || 0) / 2 + (e.tilt || 0) * s / 4 + (e.bend || 0) * (0.5 - s * s) / 2;
    return (e.size || 0) / 2 + c * Math.cos(f) + (e.oval || 0) * Math.cos(2 * f) / 2 + (e.lobe || 0) * Math.cos(3 * f + 0.4) / 2 + (e.taper || 0) * s / 2 + (e.barrel || 0) * (0.5 - s * s); }
  var CURVE = { a: 18, k: PI / 130 };
  function curve(x) { var z = CURVE.a * Math.cos(CURVE.k * x), d = -CURVE.a * CURVE.k * Math.sin(CURVE.k * x), l = Math.hypot(1, d); return { z: z, nx: -d / l, nz: 1 / l }; }
  function curved(e, X, Y) { return (e.off || 0) + (e.tx || 0) * X / 2 + (e.tw || 0) * X * Y / 2 + (e.wv || 0) * Math.sin(3 * PI * X + 0.5) / 2; }
  function lin(n, m) { if (n === 1) { return [0]; } var a = [], k = m == null ? 1 : m; for (var i = 0; i < n; i++) { a.push(-k + 2 * k * i / (n - 1)); } return a; }
  function round(n) { var a = []; for (var i = 0; i < n; i++) { a.push(2 * PI * i / n); } return a; }
  /* groups of points, each judged alone; the worst one is the result */
  function worst(G, fit, sym) { var b = null; G.forEach(function (g, i) { var z = Z(g.r, g.A && fit ? g.A : null, sym); z.g = i; if (!b || z.w > b.w + 1e-9) { b = z; } }); return b; }
  function face(e, o) { /* block top or sloped face. o: { nx, ny, ang } points and the basic angle (null: parallel to A) */
    var m = o.all ? 1 : 0.9, X = lin(o.nx, m), Y = lin(o.ny, m), all = { r: [], P: [] }, rows = []; Y.forEach(function (y, j) { var g = { r: [], A: [], j: j, y: y }; X.forEach(function (x) { var d = plane(e, x, y); all.r.push(d); all.P.push([x, y]); g.r.push(d); g.A.push([x]); }); rows.push(g); });
    var R = { pts: all.P, r: all.r, rows: rows }; R.straight = worst(rows, true); R.flat = Z(all.r, all.P); if (o.ang == null) { R.par = Z(all.r); } else { R.ori = Z(all.r, all.P.map(function (p) { return [p[0]]; })); }   /* the turn about the line square to A is free */
    R.prof = Z(all.r, null, true); var q = Z(all.r); R.size = { lo: q.lo, hi: q.hi }; return R; }
  function turned(e, o) {
    var F = round(o.nf), S = lin(o.ns, o.all ? 1 : 0.85), all = { r: [], A: [], P: [] }, sec = [], ln = F.map(function (f) { return { r: [], A: [], f: f }; });
    S.forEach(function (s) { var g = { r: [], A: [], s: s }; F.forEach(function (f, i) { var d = shaft(e, f, s), c = Math.cos(f), n = Math.sin(f); g.r.push(d); g.A.push([c, n]); all.r.push(d); all.A.push([c, n, c * s, n * s]); all.P.push([f, s]); ln[i].r.push(d); ln[i].A.push([s]); }); sec.push(g); });
    var R = { pts: all.P, r: all.r, sec: sec, lines: ln }; R.circ = worst(sec, true); R.cyl = Z(all.r, all.A); R.run = worst(sec, false); R.total = Z(all.r); R.straight = worst(ln, true);
    var lo = Infinity, hi = -Infinity; lin(21).forEach(function (s) { round(36).forEach(function (f) { var d = shaft(e, f, s) + shaft(e, f + PI, s); lo = Math.min(lo, d); hi = Math.max(hi, d); }); }); R.size = { lo: lo, hi: hi }; return R; }
  function hole(e, o) { /* axis of a hole: shift and lean in micrometres, diameters in mm. o: { tol, mod, min, max, one } */
    var T = [(e.dx || 0) + (e.lx || 0) / 2, (e.dy || 0) + (e.ly || 0) / 2], B = [(e.dx || 0) - (e.lx || 0) / 2, (e.dy || 0) - (e.ly || 0) / 2], dt = Math.hypot(T[0], T[1]), db = Math.hypot(B[0], B[1]), R = { top: T, bot: B }; R.pos = 2 * (o.one ? dt : Math.max(dt, db)); R.at = dt >= db || o.one ? 'top' : 'bot'; R.perp = o.one ? 0 : Math.hypot(e.lx || 0, e.ly || 0);
    var d = e.d; R.sizeOk = d >= o.min - 1e-9 && d <= o.max + 1e-9; R.bonus = o.mod === 'M' ? Math.max(0, (d - o.min) * 1000) : o.mod === 'L' ? Math.max(0, (o.max - d) * 1000) : 0; R.allow = o.tol + R.bonus; R.vc = o.mod === 'M' ? o.min - o.tol / 1000 : o.mod === 'L' ? o.max + o.tol / 1000 : null; return R; }
  function form(e, o) {
    var m = o.all ? 1 : 0.9, X = lin(o.nx, m), Y = lin(o.ny, m), all = { r: [], A: [], P: [] }, rows = []; Y.forEach(function (y) { var g = { r: [], A: [], y: y }; X.forEach(function (x) { var c = curve(50 * x), d = curved(e, x, y) + (e.sx || 0) * c.nx, zc = c.z - CURVE.a; all.r.push(d); all.P.push([x, y]); all.A.push([c.nx, c.nz, (zc * c.nx - 50 * x * c.nz) / 50, y * c.nz, -y * c.nx]); g.r.push(d); g.A.push([c.nx, c.nz, (zc * c.nx - 50 * x * c.nz) / 50]); }); rows.push(g); });
    return { pts: all.P, r: all.r, rows: rows, surf: Z(all.r, null, true), free: Z(all.r, all.A, true), line: worst(rows, true, true) }; }
  root.MHG3 = { plane: plane, shaft: shaft, curve: curve, curved: curved, face: face, turned: turned, hole: hole, form: form, CURVE: CURVE }; if (typeof module !== 'undefined' && module.exports) { module.exports = root.MHG3; }
})(typeof window !== 'undefined' ? window : globalThis);
