/*! METAL HUB - fixture-engine.js: statics and locating error of a 3-2-1 fixture. No page code: also runs in Node for tests.
 *  Part: a block from (0,0,0) to (L,W,H). Locators: three under it (z = 0), two at the side y = 0, one at the end x = 0. Lengths in mm, forces in N, torque in N m. */
(function (root) {
  'use strict';
  var LP = (root.MHLP || (typeof require !== 'undefined' && require('./mini3d.js'))).lp, S = 100;
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function locs(f) { return f.b.map(function (q) { return { p: [q.x, q.y, 0], n: [0, 0, 1] }; }).concat(f.s.map(function (q) { return { p: [q.x, 0, q.z], n: [0, 1, 0] }; }), [{ p: [0, f.e.y, f.e.z], n: [1, 0, 0] }]); }
  function clamp(f, c) { return c.k === 't' ? { p: [c.x, c.y, f.H], n: [0, 0, -1] } : c.k === 'y' ? { p: [c.x, f.W, c.z], n: [0, -1, 0] } : { p: [f.L, c.y, c.z], n: [-1, 0, 0] }; }
  function wr(p, v) { var m = cross(p, v); return [v[0], v[1], v[2], m[0] / S, m[1] / S, m[2] / S]; }
  function solve(A, B) { /* A n x n, B n x m */
    var n = A.length, M = A.map(function (r, i) { return r.concat(B[i]); }), i, j, k; for (i = 0; i < n; i++) { var p = i; for (j = i + 1; j < n; j++) { if (Math.abs(M[j][i]) > Math.abs(M[p][i])) { p = j; } } if (Math.abs(M[p][i]) < 1e-7) { return null; } var t = M[i]; M[i] = M[p]; M[p] = t; for (j = 0; j < n; j++) { if (j !== i) { var f = M[j][i] / M[i][i]; if (f) { for (k = i; k < M[j].length; k++) { M[j][k] -= f * M[i][k]; } } } } } return M.map(function (r, i) { return r.slice(n).map(function (v) { return v / r[i]; }); }); }
  /* how far point P moves when one locator is off by 1 */
  function gain(f, P) {
    var q = locs(f), A = q.map(function (c) { var m = cross(c.p, c.n); return c.n.concat(m.map(function (v) { return v / S; })); }), I = A.map(function (r, i) { return r.map(function (v, j) { return i === j ? 1 : 0; }); }), X = solve(A, I); if (!X) { return null; }
    return [0, 1, 2].map(function (k) { return [0, 1, 2, 3, 4, 5].map(function (i) { var w = [X[3][i] / S, X[4][i] / S, X[5][i] / S], r = cross(w, P); return X[k][i] + r[k]; }); }); }
  function err(f, P, t) { var g = gain(f, P); return g && { worst: g.map(function (r) { return r.reduce(function (a, v) { return a + Math.abs(v) * t; }, 0); }), rss: g.map(function (r) { return Math.sqrt(r.reduce(function (a, v) { return a + v * v * t * t; }, 0)); }) }; }
  function weight(f) { return f.L * f.W * f.H * 1e-9 * f.rho * 1000 * 9.81; }
  function dead(f, k, noW) { var w = noW ? [0, 0, 0, 0, 0, 0] : wr([f.L / 2, f.W / 2, f.H / 2], [0, 0, -weight(f)]); f.c.forEach(function (c) { var q = clamp(f, c), z = wr(q.p, q.n.map(function (v) { return v * c.F * k; })); w = w.map(function (v, i) { return v + z[i]; }); }); return w; }
  /* forces on the locators with no friction */
  function react(f, k) { var w = dead(f, k), A = [0, 1, 2, 3, 4, 5].map(function (i) { return locs(f).map(function (c) { return wr(c.p, c.n)[i]; }); }), X = solve(A, w.map(function (v) { return [-v]; })); return X && X.map(function (r) { return r[0]; }); }
  /* the cases to check: { p, w: wrench, d: direction in degrees or null } */
  function cases(f) { var o = f.op, a = []; if (o.k === 'drill') { var p = [(o.x0 + o.x1) / 2, (o.y0 + o.y1) / 2, f.H], w = wr(p, [0, 0, -o.Fv]); w[5] -= o.T * 1000 / S; a.push({ p: p, w: w, d: null }); return a; }
    [[o.x0, o.y0], [o.x1, o.y0], [o.x1, o.y1], [o.x0, o.y1]].forEach(function (q) { var p = [q[0], q[1], f.H - o.dz]; for (var i = 0; i < 8; i++) { var g = i * Math.PI / 4; a.push({ p: p, w: wr(p, [o.Fh * Math.cos(g), o.Fh * Math.sin(g), o.Fv]), d: i * 45 }); } }); return a; }
  /* limit analysis: can normal forces and friction balance the load. want = null: largest load factor; want = number: smallest scale of all the clamps for that factor */
  function limit(f, w, want) {
    var L = locs(f), C = f.c.map(function (c) { var q = clamp(f, c); q.F = c.F; return q; }), all = L.concat(C), m = 6 + all.length + (want == null ? 1 : 0), cols = [], c = [], U = Math.max(50, f.c.reduce(function (a, q) { return a + q.F; }, 0) / 4, Math.abs(w[0]), Math.abs(w[1]), Math.abs(w[2])); function col(e, v) { var r = new Array(m).fill(0); e.forEach(function (x, i) { r[i] = x; }); (v || []).forEach(function (x) { r[x[0]] = x[1]; }); cols.push(r); }
    L.forEach(function (q, i) { col(wr(q.p, q.n), [[6 + i, -f.mu]]); c.push(0); }); all.forEach(function (q, i) { [0, 1, 2].forEach(function (k) { if (q.n[k]) { return; } [1, -1].forEach(function (s) { var t = [0, 0, 0]; t[k] = s; col(wr(q.p, t), [[6 + i, 1]]); c.push(0); }); }); col([], [[6 + i, 1]]); c.push(0); });
    var b = new Array(m).fill(0), W = wr([f.L / 2, f.W / 2, f.H / 2], [0, 0, -weight(f)]), i;
    if (want == null) { var d = dead(f, 1); for (i = 0; i < 6; i++) { b[i] = -d[i] / U; } C.forEach(function (q, j) { b[12 + j] = f.mu * q.F / U; }); b[m - 1] = 20; col(w.map(function (v) { return v / U; }), [[m - 1, 1]]); c.push(1); col([], [[m - 1, 1]]); c.push(0); }
    else { for (i = 0; i < 6; i++) { b[i] = -(W[i] + want * w[i]) / U; } var cw = dead(f, 1, true).map(function (v) { return v / U; }); col(cw, C.map(function (q, j) { return [12 + j, -f.mu * q.F / U]; })); c.push(-1); }
    var r = LP(c, cols, b); return r.ok ? { ok: true, v: want == null ? r.v : -r.v } : { ok: false }; }
  function holds(f) { var worst = null; cases(f).forEach(function (q) { var r = limit(f, q.w, null), v = r.ok ? r.v : -1; if (!worst || v < worst.v - 1e-9) { worst = { v: v, c: q }; } }); return worst; }
  function need(f, sf) { var k = 0, ok = true; cases(f).forEach(function (q) { var r = limit(f, q.w, sf); if (!r.ok) { ok = false; } else { k = Math.max(k, r.v); } }); return ok ? k : null; }
  function area(f) { var a = f.b; return Math.abs((a[1].x - a[0].x) * (a[2].y - a[0].y) - (a[2].x - a[0].x) * (a[1].y - a[0].y)) / 2 / (f.L * f.W); }
  function inTri(f, x, y) { var a = f.b, s = [0, 1, 2].map(function (i) { var p = a[i], q = a[(i + 1) % 3]; return (q.x - p.x) * (y - p.y) - (q.y - p.y) * (x - p.x); }); return s.every(function (v) { return v >= -1e-6; }) || s.every(function (v) { return v <= 1e-6; }); }
  function toRect(o, x, y) { return Math.hypot(Math.max(o.x0 - x, 0, x - o.x1), Math.max(o.y0 - y, 0, y - o.y1)); }
  function clash(f, r) { /* a support under a through hole, or a strap in the cutter path */ var o = f.op, a = [], R = o.d / 2; if (o.k === 'drill' && o.thru) { var x = (o.x0 + o.x1) / 2, y = (o.y0 + o.y1) / 2; f.b.forEach(function (q, i) { if (Math.hypot(q.x - x, q.y - y) < R + 8) { a.push({ t: 'b', i: i }); } }); } f.c.forEach(function (c, i) { if (c.k === 't' && (o.k === 'drill' ? Math.hypot(c.x - (o.x0 + o.x1) / 2, c.y - (o.y0 + o.y1) / 2) : toRect(o, c.x, c.y)) < R + 10) { a.push({ t: 'c', i: i }); } }); return a; }
  /* a starting layout: supports near the corners, straps above them where the tool does not pass, otherwise side clamps */
  function suggest(f) {
    var g = JSON.parse(JSON.stringify(f)), L = f.L, W = f.W, H = f.H, mx = Math.min(20, L * 0.12), my = Math.min(20, W * 0.16), best = null, P = [(f.op.x0 + f.op.x1) / 2, (f.op.y0 + f.op.y1) / 2, H];
    var z = Math.max(4, H * 0.5); g.s = [{ x: mx, z: z }, { x: L - mx, z: z }]; g.e = { y: W / 2, z: z };
    [[[mx, my], [L - mx, my], [L / 2, W - my]], [[mx, W - my], [L - mx, W - my], [L / 2, my]], [[mx, my], [mx, W - my], [L - mx, W / 2]], [[L - mx, my], [L - mx, W - my], [mx, W / 2]]].forEach(function (T) { g.b = T.map(function (q) { return { x: q[0], y: q[1] }; }); g.c = []; var hit = clash(g).length, e = err(g, P, 1); g.c = g.b.map(function (q) { return { k: 't', x: q.x, y: q.y, F: 3000 }; }); var bad = clash(g).filter(function (q) { return q.t === 'c'; }).map(function (q) { return q.i; }); g.c = g.c.filter(function (c, i) { return bad.indexOf(i) < 0; }); var k = g.c.length > 1 ? need(g, f.sf) : null, s = hit * 1e6 + (k == null ? 1e4 : k) + (e ? e.worst[2] : 1e4) * 1e-3; if (!best || s < best.s - 1e-6) { best = { s: s, b: g.b, c: g.c }; } });
    g.b = best.b; g.c = best.c;
    if (g.c.length < 2) { g.c = [{ k: 'y', x: L / 2, z: z, F: 3000 }, { k: 'x', y: W / 2, z: z, F: 3000 }]; } var k1 = need(g, f.sf); if (k1 != null) { var h = Math.max(200, Math.ceil(k1 * 3000 / 100) * 100); g.c.forEach(function (c) { c.F = h; }); } return g; }
  root.MHFix = { locs: locs, clamp: clamp, gain: gain, err: err, weight: weight, react: react, cases: cases, limit: limit, holds: holds, need: need, area: area, inTri: inTri, clash: clash, suggest: suggest, toRect: toRect }; if (typeof module !== 'undefined' && module.exports) { module.exports = root.MHFix; }
})(typeof window !== 'undefined' ? window : globalThis);
