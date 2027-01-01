/*! METAL HUB - cutting stock calculations (stock-engine.js): bars on a lathe, a cutting list for a saw, rectangles and circles on a sheet. No page code; also runs in Node for tests. Lengths in mm. */
(function (root) {
  'use strict';
  var E = 1e-6;
  /* one part from a bar on a lathe. Each part takes its length, the facing allowance and the cut-off width; the bar loses the end that cannot be fed and the trim of the front */
  function turn(o) {
    var step = o.part + (o.face || 0) + (o.cut || 0), use = o.bar - (o.end || 0) - (o.trim || 0), n = step > 0 ? Math.max(0, Math.floor(use / step + E)) : 0, need = Math.ceil(o.qty * (1 + (o.scrap || 0) / 100) - E), bars = n ? Math.ceil(need / n) : Infinity;
    return { step: step, n: n, need: need, bars: bars, left: use - n * step, lost: o.bar - n * o.part, use: n * o.part / o.bar, last: n ? need - (bars - 1) * n : 0 };
  }
  // ---- cutting list ------------------------------------------------------------------------------------------------------------------------------------------------------
  /* stocks: [{L, q (Infinity when free)}], items: [{L, q}], kerf, trim (both ends together) */
  function bars(o) {
    var k = o.kerf || 0, tr = o.trim || 0, IT = o.items.map(function (x, i) { return { i: i, w: x.L + k, L: x.L, q: Math.round(x.q) }; }).filter(function (x) { return x.L > 0 && x.q > 0; }).sort(function (a, b) { return b.w - a.w; }), ST = o.stocks.filter(function (s) { return s.L > 0 && !(s.q <= 0); }).map(function (s, i) { return { i: i, L: s.L, c: s.L - tr + k, q: s.q > 0 ? s.q : Infinity }; }).sort(function (a, b) { return b.L - a.L; });
    if (!IT.length || !ST.length) { return null; } var big = IT.filter(function (x) { return !ST.some(function (s) { return x.w <= s.c + E; }); }); if (big.length) { return { err: 'long', items: big.map(function (x) { return x.i; }) }; }
    var tot = IT.reduce(function (s, x) { return s + x.L * x.q; }, 0), totw = IT.reduce(function (s, x) { return s + x.w * x.q; }, 0), best = null, t0 = Date.now(), lim = o.ms || 500, seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function fill(c, left, noise) {   /* a full bar: depth-first search for the fullest combination of what is left */
      var bst = -1, take = null, cur = new Array(IT.length).fill(0), cnt = 0; (function go(j, r, used) { if (used > bst + E) { bst = used; take = cur.slice(); } if (r < E || cnt++ > 6000 || bst >= c - E) { return; } for (var i = j; i < IT.length; i++) { if (!left[i] || IT[i].w > r + E) { continue; } var mx = Math.min(left[i], Math.floor(r / IT[i].w + E)); if (noise && rnd() < noise) { mx = Math.ceil(mx * rnd()); } for (var m = mx; m >= 1; m--) { cur[i] = m; go(i + 1, r - m * IT[i].w, used + m * IT[i].w); cur[i] = 0; if (bst >= c - E || cnt > 6000) { return; } } } })(0, c, 0); return { u: bst, t: take };
    }
    function attempt(mode) {
      var left = IT.map(function (x) { return x.q; }), sq = ST.map(function (s) { return s.q; }), out = [], rem = left.reduce(function (a, b) { return a + b; }, 0);
      while (rem > 0) {
        var pick = null, sum = 0; IT.forEach(function (x, i) { sum += x.w * left[i]; });
        ST.forEach(function (s, si) { if (!sq[si]) { return; } var r; if (mode === 0) { var c = s.c, t = IT.map(function (x, i) { var m = Math.min(left[i], Math.floor(c / x.w + E)); c -= m * x.w; return m; }); r = { u: s.c - c, t: t }; } else { r = fill(s.c, left, mode === 1 ? 0 : 0.25); } if (!r.t || r.u <= 0) { return; } var sc = sum <= r.u + E ? 1e6 - s.L : r.u / s.L * (mode === 2 ? 0.9 + 0.2 * rnd() : 1); if (!pick || sc > pick.sc) { pick = { sc: sc, r: r, si: si }; } });
        if (!pick) { return null; } sq[pick.si]--; pick.r.t.forEach(function (m, i) { left[i] -= m; rem -= m; }); out.push({ s: pick.si, t: pick.r.t, u: pick.r.u });
      } var len = out.reduce(function (a, b) { return a + ST[b.s].L; }, 0); return { out: out, len: len, n: out.length, tail: Math.max.apply(0, out.map(function (b) { return ST[b.s].c - b.u; })) };
    }
    function keep(a) { if (a && (!best || a.len < best.len - E || (a.len < best.len + E && a.tail > best.tail + E))) { best = a; } }
    keep(attempt(0)); keep(attempt(1)); var cap = Math.max.apply(0, ST.map(function (s) { return s.c; })), lb = Math.ceil(totw / cap - E), i = 0; while (Date.now() - t0 < lim && i++ < 400 && best && !(ST.length === 1 && best.n <= lb && i > 20)) { keep(attempt(2)); }
    if (!best) { return { err: 'stock' }; } var G = {}; best.out.forEach(function (b) { var key = b.s + '|' + b.t.join(','); if (!G[key]) { G[key] = { L: ST[b.s].L, n: 0, left: ST[b.s].c - b.u, cuts: [] }; b.t.forEach(function (m, i) { if (m) { G[key].cuts.push({ i: IT[i].i, L: IT[i].L, n: m }); } }); } G[key].n++; });
    var g = Object.keys(G).map(function (q) { var x = G[q]; x.left = Math.max(0, x.left); return x; }).sort(function (a, b) { return a.left - b.left || b.n - a.n; }), by = {}; best.out.forEach(function (b) { by[ST[b.s].L] = (by[ST[b.s].L] || 0) + 1; }); return { bars: best.n, len: best.len, parts: tot, use: tot / best.len, lb: lb, opt: ST.length === 1 && best.n === lb, one: ST.length === 1, pat: g, by: by };
  }
  // ---- one rectangle on a sheet: blocks of straight and turned parts -----------------------------------------------------------------------------------------------------------------
  function rect(o) {
    var g = o.gap || 0, W = o.W - 2 * (o.edge || 0) + g, H = o.H - 2 * (o.edge || 0) + g, a = o.a + g, b = o.b + g, memo = {}; if (!(o.a > 0 && o.b > 0)) { return null; }
    function grid(w, h) { var n1 = Math.max(0, Math.floor(w / a + E)), m1 = Math.max(0, Math.floor(h / b + E)), r = { n: n1 * m1, B: [[0, 0, n1, m1, 0]] }; if (o.rot !== false) { var n2 = Math.max(0, Math.floor(w / b + E)), m2 = Math.max(0, Math.floor(h / a + E)); if (n2 * m2 > r.n) { r = { n: n2 * m2, B: [[0, 0, n2, m2, 1]] }; } } return r; }
    function sh(r, x, y) { return r.B.map(function (q) { return [q[0] + x, q[1] + y, q[2], q[3], q[4]]; }); }
    function best(w, h, d) {
      var key = d + '|' + w.toFixed(3) + '|' + h.toFixed(3); if (memo[key]) { return memo[key]; } var r = grid(w, h), ub = Math.floor(w * h / (a * b) + E); if (d && o.rot !== false && r.n < ub) { [[a, 0], [b, 0], [b, 1], [a, 1]].forEach(function (q) { var L = q[1] ? h : w, mx = Math.min(400, Math.floor(L / q[0] + E)); for (var i = 1; i <= mx && r.n < ub; i++) { var c = i * q[0], p = q[1] ? grid(w, c) : grid(c, h), z = q[1] ? best(w, h - c, d - 1) : best(w - c, h, d - 1); if (p.n + z.n > r.n) { r = { n: p.n + z.n, B: p.B.concat(q[1] ? sh(z, 0, c) : sh(z, c, 0)) }; } } }); } return memo[key] = r;
    }
    var r = best(W, H, 2), P = [], e = o.edge || 0; r.B.forEach(function (q) { for (var i = 0; i < q[2]; i++) { for (var j = 0; j < q[3]; j++) { var x = q[4] ? b : a, y = q[4] ? a : b; P.push([e + q[0] + i * x, e + q[1] + j * y, x - g, y - g]); } } }); return { n: r.n, P: P, straight: grid(W, H).n };
  }
  function circ(o) {
    var g = o.gap || 0, e = o.edge || 0, d = o.d, p = d + g, W = o.W - 2 * e, H = o.H - 2 * e, out = [], s = Math.sqrt(3) / 2; if (!(d > 0)) { return null; }
    function add(k, P) { out.push({ k: k, n: P.length, P: P }); } var i, j, P = [], nx = Math.floor((W - d) / p + 1 + E), ny = Math.floor((H - d) / p + 1 + E); for (j = 0; j < ny; j++) { for (i = 0; i < nx; i++) { P.push([e + d / 2 + i * p, e + d / 2 + j * p]); } } add('sq', P);
    [0, 1].forEach(function (t) { var w = t ? H : W, h = t ? W : H, rows = Math.floor((h - d) / (p * s) + 1 + E), Q = []; for (var j = 0; j < rows; j++) { var of = j % 2 ? p / 2 : 0, n = Math.floor((w - d - of) / p + 1 + E); for (var i = 0; i < n; i++) { var x = e + d / 2 + of + i * p, y = e + d / 2 + j * p * s; Q.push(t ? [y, x] : [x, y]); } } add('hex', Q); });
    out.sort(function (a, b) { return b.n - a.n; }); return { n: out[0].n, k: out[0].k, P: out[0].P, sq: out.filter(function (x) { return x.k === 'sq'; })[0].n };
  }
  // ---- several rectangles on sheets ----------------------------------------------------------------------------------------------------------------------------------------------------------
  /* items: [{a, b, q}]; guil: only cuts from edge to edge */
  function sheets(o) {
    var g = o.gap || 0, e = o.edge || 0, W = o.W - 2 * e + g, H = o.H - 2 * e + g, rot = o.rot !== false, L = [], t0 = Date.now(), best = null, seed = 11, ar = 0; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    o.items.forEach(function (x, i) { for (var k = 0; k < Math.round(x.q); k++) { L.push({ i: i, a: x.a + g, b: x.b + g }); } ar += x.a * x.b * Math.round(x.q); }); if (!L.length) { return null; } if (L.length > 3000) { return { err: 'many' }; } var bad = L.filter(function (x) { return !((x.a <= W + E && x.b <= H + E) || (rot && x.b <= W + E && x.a <= H + E)); }); if (bad.length) { return { err: 'big', items: [bad[0].i] }; }
    function pack(list, rule) {
      var S = []; list.forEach(function (x) {
        var bs = null; for (var s = 0; s < S.length && !bs; s++) { S[s].F.forEach(function (f, fi) { [[x.a, x.b, 0], [x.b, x.a, 1]].forEach(function (q) { if (q[2] && (!rot || Math.abs(x.a - x.b) < E)) { return; } if (q[0] <= f[2] + E && q[1] <= f[3] + E) { var d1 = f[2] - q[0], d2 = f[3] - q[1], sc = rule === 0 ? Math.min(d1, d2) : rule === 1 ? f[2] * f[3] - q[0] * q[1] : f[1] * 1e4 + f[0]; if (!bs || sc < bs.sc) { bs = { sc: sc, s: s, f: f, fi: fi, q: q }; } } }); }); }
        if (!bs) { S.push({ F: [[0, 0, W, H]], P: [] }); var f0 = S[S.length - 1].F[0], q0 = x.a <= W + E && x.b <= H + E ? [x.a, x.b, 0] : [x.b, x.a, 1]; if (rot && q0[2] === 0 && x.b <= W + E && x.a <= H + E && rule === 2 && x.b > x.a) { q0 = [x.b, x.a, 1]; } bs = { s: S.length - 1, f: f0, fi: 0, q: q0 }; }
        var sh = S[bs.s], f = bs.f, w = bs.q[0], h = bs.q[1]; sh.P.push([f[0], f[1], w, h, x.i, bs.q[2]]);
        if (o.guil) { sh.F.splice(bs.fi, 1); var r = f[2] - w, d = f[3] - h, hor = rule === 1 ? r > d : r <= d; if (hor) { sh.F.push([f[0] + w, f[1], r, h], [f[0], f[1] + h, f[2], d]); } else { sh.F.push([f[0] + w, f[1], r, f[3]], [f[0], f[1] + h, w, d]); } sh.F = sh.F.filter(function (z) { return z[2] > E && z[3] > E; }); }
        else { var N = []; sh.F.forEach(function (z) { var X = f[0], Y = f[1]; if (X >= z[0] + z[2] - E || X + w <= z[0] + E || Y >= z[1] + z[3] - E || Y + h <= z[1] + E) { N.push(z); return; } if (X > z[0] + E) { N.push([z[0], z[1], X - z[0], z[3]]); } if (X + w < z[0] + z[2] - E) { N.push([X + w, z[1], z[0] + z[2] - X - w, z[3]]); } if (Y > z[1] + E) { N.push([z[0], z[1], z[2], Y - z[1]]); } if (Y + h < z[1] + z[3] - E) { N.push([z[0], Y + h, z[2], z[1] + z[3] - Y - h]); } }); sh.F = N.filter(function (z, i) { return !N.some(function (y, j) { return i !== j && y[0] <= z[0] + E && y[1] <= z[1] + E && y[0] + y[2] >= z[0] + z[2] - E && y[1] + y[3] >= z[1] + z[3] - E && (j < i || y[2] * y[3] > z[2] * z[3] + E); }); }); }
      }); var last = S[S.length - 1], lu = last.P.reduce(function (a, p) { return Math.max(a, p[0] + p[2]); }, 0); return { S: S, n: S.length, last: last.P.reduce(function (a, p) { return a + p[2] * p[3]; }, 0), lu: lu };
    }
    var K = [function (x) { return x.a * x.b; }, function (x) { return Math.max(x.a, x.b); }, function (x) { return Math.min(x.a, x.b); }, function (x) { return x.a + x.b; }, function (x) { return x.b; }, function (x) { return x.a; }]; function keep(r) { if (!best || r.n < best.n || (r.n === best.n && (r.last < best.last - E || (r.last < best.last + E && r.lu < best.lu - E)))) { best = r; } }
    K.forEach(function (k) { var s = L.slice().sort(function (p, q) { return k(q) - k(p) || p.i - q.i; }); [0, 1, 2].forEach(function (r) { if (Date.now() - t0 < 2500) { keep(pack(s, r)); } }); }); var lb = Math.ceil(ar / ((o.W - 2 * e) * (o.H - 2 * e)) - E), c = 0; while (Date.now() - t0 < (o.ms || 700) && best.n > 1 && best.n > lb && c++ < 500) { var kk = K[Math.floor(rnd() * K.length)], s2 = L.map(function (x) { return [kk(x) * (0.75 + 0.5 * rnd()), x]; }).sort(function (p, q) { return q[0] - p[0]; }).map(function (x) { return x[1]; }); keep(pack(s2, Math.floor(rnd() * 3))); }
    return { n: best.n, lb: lb, area: ar, use: ar / (best.n * o.W * o.H), S: best.S.map(function (s) { return s.P.map(function (p) { return [e + p[0], e + p[1], p[2] - g, p[3] - g, p[4], p[5]]; }); }) };
  }
  /* cut-off blade width by diameter: Machinery's Handbook 31, inches turned into mm */
  function blade(d) { return d <= 6.35 ? 1.14 : d <= 9.53 ? 1.57 : d <= 15.88 ? 2.36 : d <= 25.4 ? 3.18 : d <= 38.1 ? 3.96 : null; }
  /* extra material for bar ends and scrap by length of part + cut-off: PMPA */
  function extra(l) { return l < 50.8 ? 5 : l <= 76.2 ? 6.5 : l < 101.6 ? 8.5 : 10; }
  function area(s, a, b) { return s === 'round' ? Math.PI * a * a / 4 : s === 'hex' ? Math.sqrt(3) / 2 * a * a : s === 'square' ? a * a : s === 'flat' ? a * b : s === 'tube' ? Math.PI * (a * a - Math.pow(Math.max(0, a - 2 * b), 2)) / 4 : 0; }
  var API = { turn: turn, bars: bars, rect: rect, circ: circ, sheets: sheets, blade: blade, extra: extra, area: area }; if (typeof module !== 'undefined' && module.exports) { module.exports = API; } else { root.MHS = API; }
})(typeof window !== 'undefined' ? window : this);
