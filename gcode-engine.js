/*! METAL HUB - G-code interpreter (gcode-engine.js). No page code: text in, tool path, times, tools and findings out. Used by gcode-sim.js and setup-sheet.js; also runs in Node for tests.
 *  MHG.run(text, {mode:'mill'|'lathe', tools:{1:{d,type}}, rapid, tc, home, comp}) -> { moves, lines, tools, warn, time, box, unsup }
 *  A move: { k:'r'|'f', a:[x,y,z], b:[x,y,z], ln:line, t:tool, f:feed mm/min, s:rpm, dt:seconds, c:kind }. Lengths in mm. In lathe mode x is the diameter and y stays 0.
 *  Rules follow the sources listed on the page: LinuxCNC G-code reference (arcs, canned cycles), Haas lathe and mill manuals (G71, G76, G50/G96). */
(function (root) {
  'use strict';
  var IN = 25.4, PI = Math.PI;
  function r3(x) { return Math.round(x * 1000) / 1000; }

  // ---- text -> blocks ------------------------------------------------------------------------------------------------------------------------------------
  function lex(text) {
    return String(text).replace(/\r\n?/g, '\n').split('\n').map(function (raw, i) {
      var b = { n: i, raw: raw, w: [], com: '', skip: false, macro: false, bad: '' }, s = raw;
      s = s.replace(/\(([^)]*)\)?/g, function (_, c) { b.com += (b.com ? ' ' : '') + c; return ' '; }).replace(/;(.*)$/, function (_, c) { if (c.trim()) { b.com += (b.com ? ' ' : '') + c.trim(); } return ' '; });
      if (/^\s*%/.test(s)) { b.pct = true; return b; }
      if (/^\s*\//.test(s)) { b.skip = true; s = s.replace(/^\s*\/\d?/, ''); }
      s = s.toUpperCase();
      if (/[#\[\]=]|\b(?:IF|WHILE|GOTO|END\d|DO\d|THEN)\b/.test(s)) { b.macro = true; return b; }
      if (/\b(?:CYCL|TOOL (?:CALL|DEF)|BEGIN PGM|BLK FORM|FMAX)\b|^\s*\d+\s+(?:L|CC|C)\s/.test(s)) { b.conv = true; return b; }
      var rx = /([A-Z])\s*([+-]?\s*(?:\d+\.?\d*|\.\d+))/g, m, last = 0, rest = '';
      while ((m = rx.exec(s))) { rest += s.slice(last, m.index); last = rx.lastIndex; var v = m[2].replace(/\s/g, ''); b.w.push([m[1], parseFloat(v), v.indexOf('.') >= 0]); }
      rest = (rest + s.slice(last)).replace(/[\s:,]/g, ''); if (rest) { b.bad = rest.slice(0, 20); }
      return b;
    });
  }
  function W(b) { var o = { G: [], M: [] }; b.w.forEach(function (w) { if (w[0] === 'G' || w[0] === 'M') { o[w[0]].push(w[1]); } else { o[w[0]] = w[1]; } }); return o; }

  // ---- tools: what the comments say ------------------------------------------------------------------------------------------------------------------------
  function guessTool(c, lathe) {
    var s = ' ' + String(c || '').toUpperCase() + ' ', o = { name: String(c || '').trim() }, m;
    if (/CENTER\s*DRILL|CENTRE\s*DRILL|SPOT|מקדח\s*מרכוז/.test(s)) { o.type = 'spot'; } else if (/TAP\b|מברז/.test(s)) { o.type = 'tap'; } else if (/DRILL|DRL|מקדח/.test(s)) { o.type = 'drill'; } else if (/REAM|מקדד/.test(s)) { o.type = 'ream'; }
    else if (/THREAD|THD|הברגה/.test(s)) { o.type = lathe ? 'thread' : 'mill'; } else if (/GROOV|חריץ/.test(s)) { o.type = 'groove'; } else if (/PART\s*-?\s*OFF|CUT\s*-?\s*OFF|PARTING|חיתוך/.test(s)) { o.type = 'part'; }
    else if (lathe && /BOR(?:E|ING)|INTERNAL|\bID\b|פנימי/.test(s)) { o.type = 'bore'; } else if (/BALL|כדורי/.test(s)) { o.type = 'ball'; } else if (/CHAMF|פאזה/.test(s)) { o.type = 'chamfer'; } else if (/BOR(?:E|ING)/.test(s)) { o.type = 'borebar'; } else if (lathe) { o.type = 'turn'; } else if (/MILL|כרסום|FACE/.test(s)) { o.type = 'mill'; }
    if ((m = /\bM(\d+(?:\.\d+)?)\b/.exec(s)) && o.type === 'tap') { o.d = +m[1]; }
    else if ((m = /(?:\bD|Ø|DIA\.?\s*|קוטר\s*)=?\s*(\d*\.?\d+)/.exec(s)) || (m = /(\d*\.?\d+)\s*(?:MM|מ"מ)/.exec(s))) { o.d = +m[1]; }
    if ((m = /\bW\s*=?\s*(\d*\.?\d+)/.exec(s))) { o.w = +m[1]; }
    return o;
  }

  // ---- cutter compensation: a polyline moved sideways by r. left: +1 (G41), -1 (G42). Outside corners get an arc, inside corners the crossing point ------------------------
  function offset(P, r, left) {
    var n = P.length, out = []; if (n < 2 || !r) { return P.slice(); }
    function nrm(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l * left, dx / l * left]; }
    var S = []; for (var e = 0; e < n - 1; e++) { S.push(Math.hypot(P[e + 1][0] - P[e][0], P[e + 1][1] - P[e][1]) > 1e-9 ? nrm(P[e], P[e + 1]) : null); }   /* a move in Z only takes the side of its neighbour */
    for (e = 1; e < S.length; e++) { S[e] = S[e] || S[e - 1]; } for (e = S.length - 2; e >= 0; e--) { S[e] = S[e] || S[e + 1]; } if (!S[0]) { return P.slice(); }
    for (var i = 0; i < n; i++) {
      var N1 = i ? S[i - 1] : null, N2 = i < n - 1 ? S[i] : null, p = P[i], z = p[2];
      if (!N1 || !N2) { var N = N1 || N2; out.push([p[0] + N[0] * r, p[1] + N[1] * r, z, p[3]]); continue; }
      var cr = N1[0] * N2[1] - N1[1] * N2[0], dt = N1[0] * N2[0] + N1[1] * N2[1];
      if (Math.abs(cr) < 1e-6 && dt > 0) { out.push([p[0] + N2[0] * r, p[1] + N2[1] * r, z, p[3]]); continue; }
      if (cr * left < 0) {   /* outside corner */
        var a0 = Math.atan2(N1[1], N1[0]), a1 = Math.atan2(N2[1], N2[0]), d = a1 - a0; while (d > PI) { d -= 2 * PI; } while (d < -PI) { d += 2 * PI; }
        var k = Math.max(1, Math.ceil(Math.abs(d) / 0.35)); for (var j = 0; j <= k; j++) { var a = a0 + d * j / k; out.push([p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r, z, p[3]]); }
      } else { var q = r / Math.max(0.15, 1 + dt); out.push([p[0] + (N1[0] + N2[0]) * q, p[1] + (N1[1] + N2[1]) * q, z, p[3]]); }
    }
    return out;
  }

  // ---- the run ---------------------------------------------------------------------------------------------------------------------------------------------
  function run(text, opt) {
    opt = opt || {}; var lathe = opt.mode === 'lathe', B = lex(text), R = { moves: [], lines: B, tools: {}, warn: [], unsup: {}, mode: lathe ? 'lathe' : 'mill', time: { cut: 0, rapid: 0, dwell: 0, tc: 0, total: 0 }, len: { cut: 0, rapid: 0 }, ntc: 0, wcs: {}, order: [] };
    var rapid = (opt.rapid || 25) * 1000, TC = opt.tc == null ? 5 : opt.tc, HOME = opt.home || 150, MAX = opt.max || 400000;
    var S = { p: [0, 0, 0], mot: 0, pl: 17, u: 1, abs: true, fm: lathe ? 'rev' : 'min', f: 0, fr: 0, s: 0, css: 0, smax: 0, dir: 0, t: 0, tnext: 0, h: null, cool: false, comp: 0, dreg: 0, ret: 98, cyc: null, wcs: '', unitSet: false, zi: 0, known: [false, false, false] };
    var subs = {}, seen = {}, steps = 0, ended = false, first = {}, nodec = [], cb = [], cbStart = null;
    if (lathe) { S.p = [opt.x0 || 200, 0, opt.z0 || 100]; } else { S.p = [0, 0, HOME]; }

    function warn(sev, code, ln, d) { var k = code + '|' + (d && d.key != null ? d.key : ln); if (seen[k]) { return; } seen[k] = 1; R.warn.push({ sev: sev, code: code, ln: ln, d: d || {} }); }
    function tool() { var t = R.tools[S.t]; if (!t) { var g = (opt.tools || {})[S.t] || {}; t = R.tools[S.t] = { t: S.t, name: g.name || '', type: g.type || '', d: g.d, w: g.w, s: [], f: [], vc: [], cut: 0, len: 0, minz: Infinity, h: null, dr: null, cool: false, ln: 0 }; R.order.push(S.t); } return t; }
    function rpm(dia) { if (!S.css) { return S.s; } var v = S.css * (S.u === IN ? 304.8 : 1000) / (PI * Math.max(0.01, Math.abs(dia))); return S.smax ? Math.min(v, S.smax) : Math.min(v, opt.smax || 1e9); }
    function feed(dia) { return S.fm === 'rev' ? S.fr * rpm(dia) : S.f; }
    function push(k, a, b, ln, kind, fOv) {
      if (++steps > MAX) { ended = true; warn('e', 'big', ln, { key: '' }); return; }
      var dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], ex = lathe ? dx / 2 : dx, L = Math.hypot(ex, dy, dz); if (L < 1e-9) { return; }
      var m = { k: k, a: a.slice(), b: b.slice(), ln: ln, t: S.t, L: L, c: kind || '' };
      if (k === 'r') { m.f = rapid; m.dt = Math.max(Math.abs(ex), Math.abs(dy), Math.abs(dz)) / rapid * 60; if (S.fake) { m.home = true; } R.time.rapid += m.dt; R.len.rapid += L; }
      else {
        var t = tool(), dia = (Math.abs(a[0]) + Math.abs(b[0])) / 2, F = fOv || feed(lathe ? dia : 0); m.f = F; m.s = lathe ? rpm(dia) : S.s; m.dt = F > 0 ? L / F * 60 : 0; R.time.cut += m.dt; R.len.cut += L; t.cut += m.dt; t.len += L; t.minz = Math.min(t.minz, a[2], b[2]);
        if (F > 0) { var fv = S.fm === 'rev' ? S.fr : F; t.f.push(fv); t.fm = S.fm; } var sv = S.css ? S.css : S.s; t.s.push(sv); t.css = !!S.css;
        if (!(F > 0)) { warn('e', 'nofeed', ln, { key: S.t }); } if (!S.dir) { warn('e', 'nospin', ln, { key: S.t }); } else if (!(S.css || S.s > 0)) { warn('e', 'nospeed', ln, { key: S.t }); } if (!S.cool) { warn('i', 'nocool', ln, { key: S.t, t: S.t }); } else { t.cool = true; }
        if (!S.wcs) { warn('i', 'nowcs', ln, { key: '' }); } if (S.css && !S.smax) { warn('w', 'css', ln, { key: '' }); }
        if (!lathe && S.h == null && S.t && !opt.noh) { warn('e', 'noh', ln, { key: S.t, t: S.t }); }
      }
      R.moves.push(m);
    }
    function dwell(sec, ln) { if (sec > 0) { R.time.dwell += sec; R.moves.push({ k: 'd', a: S.p.slice(), b: S.p.slice(), ln: ln, t: S.t, dt: sec, L: 0, c: '' }); } }
    function go(k, q, ln, kind, fOv) { push(k, S.p, q, ln, kind, fOv); S.p = q.slice(); }
    // compensated contours are collected and written when the compensation ends
    function flush(ln) {
      if (!cb.length) { return; } var r = S.cr, left = S.comp, L = cb; cb = [];
      var P = [L[0].a.concat(0)]; L.forEach(function (m, i) { P.push(m.b.concat(i)); });
      // first move: the lead-in ends square to the next one; last move (G40) leaves to the programmed point
      var body = P.slice(1), off = offset(body.map(function (p) { return p; }), r, left), at = L[0].a; off.forEach(function (q) { var m = L[Math.max(0, Math.min(L.length - 1, q[3]))]; push(m.k, at, [q[0], q[1], q[2]], m.ln, m.c, m.F); at = [q[0], q[1], q[2]]; }); S.p = at; S.real = at;
    }
    function seg(k, q, ln, kind) {
      if (S.comp && S.cr > 0 && !lathe) { cb.push({ k: k, a: S.p.slice(), b: q.slice(), ln: ln, c: kind, F: k === 'f' ? feed(0) : 0 }); S.p = q.slice(); return; }
      go(k, q, ln, kind);
    }
    function arcPts(ln, w, q, cw) {
      var ax = S.pl === 18 ? [2, 0, 1] : S.pl === 19 ? [1, 2, 0] : [0, 1, 2], a = S.p, h = lathe ? 2 : 1, u = function (v, i) { return i === 0 && lathe ? v / 2 : v; };
      if (lathe) { ax = [2, 0, 1]; }
      var x0 = u(a[ax[0]], ax[0]), y0 = u(a[ax[1]], ax[1]), x1 = u(q[ax[0]], ax[0]), y1 = u(q[ax[1]], ax[1]), cx, cy, r, IJ = [w.I, w.J, w.K], full = Math.hypot(x1 - x0, y1 - y0) < 1e-4, kk = S.u;
      if (w.R != null && IJ[ax[0]] == null && IJ[ax[1]] == null) {
        r = Math.abs(w.R * kk); var d = Math.hypot(x1 - x0, y1 - y0); if (full) { warn('e', 'arcfull', ln); return [q]; }
        if (d > 2 * r + 1e-9) { if (d > 2 * r + 0.01) { warn('e', 'arcr', ln, { r: r3(r), d: r3(d) }); } r = d / 2; }
        var hh = Math.sqrt(Math.max(0, r * r - d * d / 4)), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, sg = (cw ? 1 : -1) * (w.R < 0 ? -1 : 1); cx = mx + sg * hh * (y1 - y0) / d; cy = my - sg * hh * (x1 - x0) / d;
      } else {
        var i = IJ[ax[0]], j = IJ[ax[1]]; if (i == null && j == null) { warn('e', 'arcno', ln); return [q]; }
        cx = x0 + (i || 0) * kk; cy = y0 + (j || 0) * kk; r = Math.hypot(x0 - cx, y0 - cy); var r1 = Math.hypot(x1 - cx, y1 - cy), df = Math.abs(r - r1); if (!full && (df > 0.5 || (df > 0.005 && df > r * 0.001))) { warn('e', 'arcend', ln, { a: r3(r), b: r3(r1) }); }
      }
      var A0 = Math.atan2(y0 - cy, x0 - cx), A1 = Math.atan2(y1 - cy, x1 - cx), da = A1 - A0; if (cw) { while (da >= -1e-9) { da -= 2 * PI; } } else { while (da <= 1e-9) { da += 2 * PI; } } if (!full && Math.abs(Math.abs(da) - 2 * PI) < 1e-7) { da = 0; }
      var n = Math.max(2, Math.min(180, Math.ceil(Math.abs(da) / Math.min(0.2, 2 * Math.acos(Math.max(0, 1 - 0.01 / Math.max(r, 0.02))))))), P = [], lin = ax[2], l0 = a[lin], l1 = q[lin];
      for (var z = 1; z <= n; z++) { var t = z / n, g = A0 + da * t, p = [0, 0, 0]; p[ax[0]] = (cx + r * Math.cos(g)) * (ax[0] === 0 ? h : 1); p[ax[1]] = (cy + r * Math.sin(g)) * (ax[1] === 0 ? h : 1); p[lin] = l0 + (l1 - l0) * t; P.push(p); }
      P[n - 1] = q.slice(); if (S.comp && S.cr > r + 1e-6 && (S.comp > 0) !== cw) { warn('e', 'comprad', ln, { r: r3(r), c: r3(S.cr) }); } return P;
    }
    function target(w) {
      var q = S.p.slice(), k = S.u; if (S.comp && cb.length) { q = cb[cb.length - 1].b.slice(); }
      ['X', 'Y', 'Z'].forEach(function (a, i) { if (w[a] != null) { q[i] = S.abs || lathe ? w[a] * k : q[i] + w[a] * k; S.known[i] = true; } });
      if (lathe) { if (w.U != null) { q[0] += w.U * k; } if (w.W != null) { q[2] += w.W * k; } q[1] = 0; }
      return q;
    }
    // ---- canned cycles of a mill, and the Z cycles of a lathe ----
    function hole(w, ln) {
      var c = S.cyc, k = S.u, q = S.p.slice(), n = Math.max(1, Math.round(w.L != null ? w.L : w.K != null && c.g !== 76 ? w.K : 1)), dz = c.z, r = c.r; if (w.K === 0 || w.L === 0) { return; }
      for (var i = 0; i < n; i++) {
        if (w.X != null) { q[0] = S.abs || lathe ? w.X * k : q[0] + w.X * k; } if (w.Y != null && !lathe) { q[1] = S.abs ? w.Y * k : q[1] + w.Y * k; }
        var z0 = c.zi, R0 = r, Z = dz; go('r', [q[0], q[1], S.p[2]], ln); if (S.p[2] < R0) { go('r', [q[0], q[1], R0], ln); } if (S.p[2] > R0) { go('r', [q[0], q[1], R0], ln); }
        var b = function (z) { return [q[0], q[1], z]; }, F;
        if (Z >= R0) { warn('e', 'cycz', ln, { r: r3(R0), z: r3(Z) }); return; }
        if ((c.g === 83 || c.g === 73) && c.q > 0) { var d = R0; while (d > Z + 1e-6) { var nx = Math.max(Z, d - c.q); go('f', b(nx), ln, 'hole'); if (c.p) { dwell(c.p, ln); } if (nx > Z + 1e-6) { if (c.g === 83) { go('r', b(R0), ln, 'peck'); go('r', b(nx + 0.254), ln, 'peck'); } else { go('r', b(nx + 0.254), ln, 'peck'); } } d = nx; } }
        else if (c.g === 84 || c.g === 74) { F = feed(0); go('f', b(Z), ln, 'tap'); if (c.p) { dwell(c.p, ln); } go('f', b(R0), ln, 'tap'); }
        else { go('f', b(Z), ln, 'hole'); if (c.p) { dwell(c.p, ln); } if (c.g === 85 || c.g === 89) { go('f', b(R0), ln, 'hole'); } }
        var up = S.ret === 99 ? R0 : Math.max(z0, R0); if (S.p[2] < up) { go('r', b(up), ln); }
        R.holes = (R.holes || 0) + 1;
      }
    }
    function setCycle(g, w, ln) {
      var k = S.u, c = S.cyc || { g: g, zi: S.p[2], r: S.p[2], z: null, q: 0, p: 0 }; if (!S.cyc) { c.zi = S.p[2]; } c.g = g;
      if (w.R != null) { c.r = S.abs || lathe ? w.R * k : c.zi + w.R * k; } if (w.Z != null) { c.z = S.abs || lathe ? w.Z * k : c.r + w.Z * k; } if (w.Q != null) { c.q = Math.abs(w.Q * k) * (qInt && Math.abs(w.Q) >= 100 ? 0.001 : 1); } if (w.P != null) { c.p = w.P >= 20 ? w.P / 1000 : w.P; }
      if (c.z == null) { warn('e', 'cycno', ln); return false; } if ((g === 83 || g === 73) && !c.q) { warn('w', 'cycq', ln, { g: g }); } S.cyc = c; S.mot = 80; return true;
    }
    var qInt = false; function um(v) { return Math.abs(v) * (S.u === IN ? 0.00254 : 0.001); }   /* whole numbers in least input increments */
    // ---- lathe roughing: G71 along Z, then G70 ----
    function contour(p, q, ln) {   /* the blocks from N p to N q as points [x,z]; the state is restored after */
      var i0 = -1, i1 = -1; B.forEach(function (b) { b.w.forEach(function (w) { if (w[0] === 'N') { if (w[1] === p && i0 < 0) { i0 = b.n; } if (w[1] === q) { i1 = b.n; } } }); }); if (i0 < 0 || i1 < i0) { warn('e', 'g71n', ln, { p: p, q: q }); return null; }
      var sv = JSON.stringify(S), P = [], mot = 0, keep = R.warn.length; for (var i = i0; i <= i1; i++) { var w = W(B[i]); w.G.forEach(function (g) { if (g < 4) { mot = g; } }); if (w.X == null && w.Z == null && w.U == null && w.W == null) { continue; } var t = target(w); if (mot < 2) { P.push([t[0], t[2], mot, i]); S.p = t; } else { arcPts(i, w, t, mot === 2).forEach(function (z) { P.push([z[0], z[2], 1, i]); }); S.p = t; } }
      var s2 = JSON.parse(sv); Object.keys(s2).forEach(function (k) { S[k] = s2[k]; }); R.warn.length = Math.max(keep, R.warn.length); return { P: P, i0: i0, i1: i1 };
    }
    function g71(w, ln) {
      var C = contour(w.P, w.Q, ln), k = S.u; if (!C || C.P.length < 2) { return null; } var st = S.p.slice(), D = (w.D != null ? w.D * k : S.g71d || 2), ux = w.U != null ? w.U * k : 0, wz = w.W != null ? w.W * k : 0, P = C.P, ext = P[P.length - 1][0] >= P[0][0], re = S.g71r || 0.5;
      if (D > 50) { D = D / 1000; }
      var f0 = S.fr, f1 = S.f; if (w.F != null) { if (S.fm === 'rev') { S.fr = w.F * k; } else { S.f = w.F * k; } }
      var xs = st[0], lim = ext ? Math.min.apply(0, P.map(function (p) { return p[0]; })) + ux : Math.max.apply(0, P.map(function (p) { return p[0]; })) + ux, sg = ext ? -1 : 1, x = xs, guard = 0;
      function zAt(X) {   /* where the contour (with the allowance) meets this diameter, from the front */
        for (var i = 1; i < P.length; i++) { var a = P[i - 1], b = P[i], ax = a[0] + ux, bx = b[0] + ux; if (ext ? (ax <= X + 1e-9 && bx >= X - 1e-9) : (ax >= X - 1e-9 && bx <= X + 1e-9)) { if (Math.abs(bx - ax) < 1e-9) { if (i < P.length - 1) { continue; } return b[1] + wz; } return a[1] + (b[1] - a[1]) * (X - ax) / (bx - ax) + wz; } } return P[P.length - 1][1] + wz;
      }
      while (guard++ < 500) { x = x + sg * 2 * D; if (ext ? x < lim : x > lim) { x = lim; } var z = zAt(x); if (z < st[2] - 1e-6) { go('r', [x, 0, st[2]], ln); go('f', [x, 0, z], ln, 'rough'); go('r', [x - sg * 2 * re, 0, z + re], ln); go('r', [x - sg * 2 * re, 0, st[2]], ln); } if (Math.abs(x - lim) < 1e-9) { break; } }
      go('r', [P[0][0] + ux, 0, st[2]], ln); P.forEach(function (p, i) { go(i ? 'f' : (p[2] ? 'f' : 'r'), [p[0] + ux, 0, p[1] + wz], ln, 'rough'); }); go('r', [xs, 0, S.p[2]], ln); go('r', [xs, 0, st[2]], ln); S.fr = f0; S.f = f1; S.p = st.slice(); return C.i1;
    }
    function g70(w, ln) { var C = contour(w.P, w.Q, ln), k = S.u, st = S.p.slice(); if (!C) { return; } if (w.F != null) { if (S.fm === 'rev') { S.fr = w.F * k; } else { S.f = w.F * k; } } var f = null; C.P.forEach(function (p, i) { var ww = W(B[p[3]]); if (ww.F != null && w.F == null) { if (S.fm === 'rev') { S.fr = ww.F * k; } else { S.f = ww.F * k; } } go(p[2] ? 'f' : 'r', [p[0], 0, p[1]], p[3], 'fin'); }); go('r', [st[0], 0, S.p[2]], ln); go('r', st, ln); }
    function thread(xe, ze, H, first1, lead, ln, tp) {
      var st = S.p.slice(), ext = xe < st[0], sg = ext ? -1 : 1, X0 = xe - sg * 2 * H, n = Math.max(1, Math.ceil(Math.pow(H / Math.max(first1, 0.01), 2))); n = Math.min(n, 60);
      for (var i = 1; i <= n; i++) { var x = X0 + sg * 2 * Math.min(H, first1 * Math.sqrt(i)); if (i === n) { x = xe; } go('r', [x, 0, st[2]], ln); go('f', [x + (tp || 0), 0, ze], ln, 'thread', lead * rpm(x)); go('r', [st[0], 0, ze], ln); go('r', st, ln); } tool().passes = n;
    }

    function exec(i, depth) {
      var b = B[i], ln = i; if (b.macro) { R.unsup.macro = (R.unsup.macro || []).concat(ln); return; } if (b.conv) { R.unsup.conv = (R.unsup.conv || []).concat(ln); return; } if (b.skip && opt.skip) { return; }
      if (b.bad) { R.unsup[b.bad] = (R.unsup[b.bad] || []).concat(ln); } if (!b.w.length) { return; }
      var w = W(b), G = w.G, k, mg = null, nonm = null, cyc = null; b.w.forEach(function (x) { if (/[XYZIJKRUW]/.test(x[0]) && !x[2] && x[1] !== 0) { nodec.push(ln); } });
      qInt = b.w.some(function (x) { return x[0] === 'Q' && !x[2]; });
      G.forEach(function (g) {
        if (g === 0 || g === 1 || g === 2 || g === 3) { mg = g; } else if (g === 17 || g === 18 || g === 19) { S.pl = g; } else if (g === 20 || g === 70 && !lathe) { S.u = IN; S.unitSet = true; } else if (g === 21 || g === 71 && !lathe) { S.u = 1; S.unitSet = true; }
        else if (g === 90 && !lathe) { S.abs = true; } else if (g === 91 && !lathe) { S.abs = false; } else if (g === 92 && lathe && w.S != null && w.X == null) { S.smax = w.S; w.S = null; } else if (g === 91 || g === 90 && lathe || g === 92 && lathe || g === 94 && lathe || g === 32 || g === 33 || g === 76 && lathe || (lathe && (g === 70 || g === 71 || g === 74 || g === 75))) { nonm = g; }
        else if (g === 94) { S.fm = 'min'; } else if (g === 95) { S.fm = 'rev'; } else if (g === 98) { if (lathe) { S.fm = 'min'; } else { S.ret = 98; } } else if (g === 99) { if (lathe) { S.fm = 'rev'; } else { S.ret = 99; } }
        else if (g === 96) { S.cssOn = true; } else if (g === 97) { S.cssOn = false; S.css = 0; } else if (g === 50 || g === 92) { if (w.S != null) { S.smax = w.S; w.S = null; } else if (g === 92 || lathe) { R.unsup['G' + g] = (R.unsup['G' + g] || []).concat(ln); w.X = w.Y = w.Z = null; } }
        else if (g === 4) { nonm = 4; } else if (g === 28 || g === 30 || g === 53) { nonm = g; } else if (g === 40) { nonm = nonm || 40; } else if (g === 41 || g === 42) { if (!lathe) { if (!S.comp) { S.t && (tool().dr = w.D != null ? w.D : null); S.newcomp = g === 41 ? 1 : -1; } } else { S.lcomp = g; } } else if (g === 43 || g === 44) { S.h = w.H != null ? w.H : S.t; tool().h = S.h; if (w.H != null && S.t && w.H !== S.t) { warn('w', 'hdiff', ln, { h: w.H, t: S.t }); } if (w.H == null) { warn('i', 'hnone', ln, { key: S.t, t: S.t }); } } else if (g === 49) { S.h = null; }
        else if (g >= 54 && g < 60) { S.wcs = 'G' + g; R.wcs[S.wcs] = 1; } else if (g === 154) { S.wcs = 'G154 P' + w.P; R.wcs[S.wcs] = 1; w.P = null; } else if (g === 80) { S.cyc = null; S.mot = 0; } else if ((g === 73 || g === 74 || g === 76) && !lathe || g >= 81 && g <= 89) { cyc = g; }
        else if ([9, 10, 15, 61, 61.1, 64, 69, 40.1, 80.1, 187, 103, 5.1, 8, 50.1].indexOf(g) < 0) { R.unsup['G' + g] = (R.unsup['G' + g] || []).concat(ln); }
      });
      if (w.S != null) { if (S.cssOn) { S.css = w.S; } else { S.s = w.S; S.css = 0; } } else if (S.cssOn && !S.css) { S.css = S.s; }
      if (w.F != null && nonm !== 76 && nonm !== 71 && nonm !== 70 && nonm !== 92) { var F = w.F * S.u; if (S.fm === 'rev') { S.fr = F; } else { S.f = F; } }
      // tools
      if (lathe && w.T != null) { var tn = Math.floor(w.T >= 100 ? w.T / 100 : w.T); S.tcom = b.com; change(tn, ln); } else if (w.T != null) { S.tnext = Math.round(w.T); if (b.com) { first[S.tnext] = b.com; } }
      w.M.forEach(function (m) {
        if (m === 3 || m === 4 || m === 13) { S.dir = m === 4 ? -1 : 1; if (m === 13) { S.cool = true; } } else if (m === 5) { S.dir = 0; } else if (m === 7 || m === 8 || m === 88 || m === 50) { S.cool = true; } else if (m === 9 || m === 89) { S.cool = false; } else if (m === 6) { if (!lathe) { change(S.tnext, ln); } }
        else if (m === 30 || m === 2) { S.end = true; } else if (m === 0 || m === 1) { R.stops = (R.stops || 0) + 1; } else if (m === 98 || m === 97) { S.call = [m, w.P, w.L || 1]; } else if (m === 99) { S.retn = true; } else if (m !== 19 && m !== 29 && m !== 60 && m !== 10 && m !== 11 && m !== 12 && m !== 41 && m !== 42 && m !== 43 && m !== 48 && m !== 49) { R.unsup['M' + m] = (R.unsup['M' + m] || []).concat(ln); }
      });
      // motion
      if (S.newcomp && !S.comp) { flush(ln); var tt = tool(), D = tt.d; if (w.D == null) { warn('w', 'dnone', ln, { t: S.t }); } else if (S.t && w.D !== S.t) { warn('i', 'ddiff', ln, { d: w.D, t: S.t }); } S.comp = S.newcomp; S.newcomp = 0; S.cr = opt.comp === false ? 0 : (D || 0) / 2; if (opt.comp !== false && !D) { warn('w', 'dtool', ln, { key: S.t, t: S.t }); } tt.comp = true; }
      if (nonm === 40 || G.indexOf(40) >= 0) { if (S.comp) { var l = S.p; if (cb.length) { l = cb[cb.length - 1].b; flush(ln); } S.comp = 0; S.prog = l; } }
      if (nonm === 4) { var sec = w.P != null ? (b.w.some(function (x) { return x[0] === 'P' && x[2]; }) ? w.P : w.P / 1000) : w.X != null ? w.X : w.U != null ? w.U : 0; dwell(sec, ln); }
      else if (nonm === 28 || nonm === 30 || nonm === 53) {
        flush(ln); S.comp = 0; if (S.cyc) { S.cyc = null; } var q = S.p.slice(); S.fake = true; if (lathe) { if (w.U != null || w.X != null) { q[0] = Math.max(q[0], opt.x0 || 200); } if (w.W != null || w.Z != null) { q[2] = Math.max(q[2], opt.z0 || 100); } if (w.X == null && w.Z == null && w.U == null && w.W == null) { q = [opt.x0 || 200, 0, opt.z0 || 100]; } }
        else if (w.Z != null || (w.X == null && w.Y == null)) { q[2] = Math.max(q[2], HOME); } go('r', q, ln, 'home'); S.fake = false; if (!S.abs) { S.g91 = ln; }
      }
      else if (lathe && nonm === 71) { if (w.P == null) { if (w.U != null) { S.g71d = w.U * S.u; } if (w.R != null) { S.g71r = w.R * S.u; } } else { var nx = g71(w, ln); if (nx != null) { S.jump = nx + 1; } } }
      else if (lathe && nonm === 70) { if (w.P != null) { g70(w, ln); } }
      else if (lathe && nonm === 76) {
        if (w.X == null && w.U == null) { S.g76 = { q: w.Q, r: w.R }; } else { var hq = w.K != null ? w.K * S.u : w.P != null ? um(w.P) : 1, d1 = w.D != null ? w.D * S.u : w.Q != null ? um(w.Q) : hq / 3, T = target(w); thread(T[0], T[2], hq, d1, (w.F || 0) * S.u, ln); }
      }
      else if (lathe && nonm === 92) { var T2 = w.X != null || w.Z != null ? target(w) : null; if (T2) { S.mot = 92; S.m92 = { z: T2[2], f: (w.F != null ? w.F * S.u : (S.m92 || {}).f) }; one92(T2, ln); } }
      else if (lathe && (nonm === 90 || nonm === 94)) { S.mot = nonm; S.m90 = { z: S.p[2], x: S.p[0] }; var T3 = target(w); S.m90.q = T3; one90(nonm, T3, ln); }
      else if (lathe && nonm === 75 && (w.X != null || w.U != null)) { var g = S.p.slice(), T4 = target(w); go('f', [T4[0], 0, g[2]], ln, 'groove'); go('r', g, ln); if (w.Z != null || w.W != null) { var stp = w.K != null ? w.K * S.u : w.Q != null ? um(w.Q) : 0, zz = g[2], dr = T4[2] < zz ? -1 : 1; while (stp > 0 && Math.abs(T4[2] - zz) > 1e-6 && steps < MAX) { zz = dr < 0 ? Math.max(T4[2], zz - stp) : Math.min(T4[2], zz + stp); go('r', [g[0], 0, zz], ln); go('f', [T4[0], 0, zz], ln, 'groove'); go('r', [g[0], 0, zz], ln); } go('r', g, ln); } }
      else if (lathe && nonm === 74 && (w.Z != null || w.W != null)) { S.cyc = { g: 73, zi: S.p[2], r: S.p[2], z: target(w)[2], q: w.K != null ? w.K * S.u : w.Q != null ? um(w.Q) : 0, p: 0 }; hole({}, ln); S.cyc = null; }
      else if (cyc) { flush(ln); var had = S.cyc; if (setCycle(cyc, w, ln)) { if (!had && (w.X != null || w.Y != null) && false) { S.cyc.zi = S.p[2]; } hole(w, ln); } }
      else if (S.cyc && mg == null && (w.X != null || w.Y != null)) { setCycle(S.cyc.g, w, ln); hole(w, ln); }
      else if (lathe && mg == null && S.mot === 92 && (w.X != null || w.U != null)) { one92([target(w)[0], 0, S.m92.z], ln); }
      else if (lathe && mg == null && (S.mot === 90 || S.mot === 94) && (w.X != null || w.U != null || w.Z != null)) { var T5 = S.m90.q.slice(); if (w.X != null) { T5[0] = w.X * S.u; } if (w.Z != null) { T5[2] = w.Z * S.u; } S.m90.q = T5; one90(S.mot, T5, ln); }
      else {
        if (mg != null) { if (S.cyc) { S.cyc = null; } S.mot = mg; }
        if (w.X != null || w.Y != null || w.Z != null || (lathe && (w.U != null || w.W != null)) || ((S.mot === 2 || S.mot === 3) && mg != null && (w.I != null || w.J != null || w.K != null))) {
          if (S.g91 != null && !S.abs) { warn('e', 'g91', ln, { from: S.g91 + 1, key: S.g91 }); }
          var q2 = target(w); if (S.prog && !S.comp) { for (k = 0; k < 3; k++) { if (w['XYZ'[k]] == null) { q2[k] = S.prog[k]; } } S.prog = null; }
          if (S.mot === 0) { seg('r', q2, ln); } else if (S.mot === 1) { seg('f', q2, ln, 'line'); } else if (S.mot === 2 || S.mot === 3) { arcPts(ln, w, q2, S.mot === 2).forEach(function (p) { seg('f', p, ln, 'arc'); }); } else if (S.mot === 32 || S.mot === 33 || nonm === 32 || nonm === 33) { seg('f', q2, ln, 'thread'); }
        } else if (S.prog) { S.p = S.real || S.p; }
      }
      if (S.abs) { S.g91 = null; }
    }
    function one92(q, ln) { var st = S.p.slice(), f = S.m92.f || 0; if (!f) { warn('e', 'nofeed', ln, { key: S.t }); } go('r', [q[0], 0, st[2]], ln); go('f', [q[0], 0, q[2]], ln, 'thread', f * rpm(q[0])); go('r', [st[0], 0, q[2]], ln); go('r', st, ln); tool().passes = (tool().passes || 0) + 1; }
    function one90(g, q, ln) { var st = S.p.slice(); if (g === 90) { go('r', [q[0], 0, st[2]], ln); go('f', [q[0], 0, q[2]], ln, 'line'); go('f', [st[0], 0, q[2]], ln, 'line'); go('r', st, ln); } else { go('r', [st[0], 0, q[2]], ln); go('f', [q[0], 0, q[2]], ln, 'line'); go('f', [q[0], 0, st[2]], ln, 'line'); go('r', st, ln); } }
    function change(t, ln) {
      if (lathe && t === S.t) { return; } flush(ln); if (!t) { warn('w', 'not', ln); return; } if (S.comp) { warn('w', 'compon', ln, {}); S.comp = 0; } if (S.cyc) { warn('w', 'cycon', ln, {}); S.cyc = null; }
      S.t = t; S.h = null; var g = tool(), c = first[t] || S.tcom || '', near = [B[ln], B[ln + 1], B[ln - 1], B[ln - 2]].map(function (b) { return b && b.com; }).filter(Boolean), txt = c || (near[0] || ''), o = sc(guessTool(txt, lathe)), list = LIST[t]; if (!list && txt) { list = o; } if (list) { ['name', 'type', 'd', 'w'].forEach(function (k) { if (g[k] == null || g[k] === '') { g[k] = list[k]; } }); }
      if (!g.ln) { g.ln = ln + 1; } R.ntc++; R.time.tc += TC; R.moves.push({ k: 't', a: S.p.slice(), b: S.p.slice(), ln: ln, t: t, dt: TC, L: 0, c: '' }); if (!lathe) { S.dir = 0; } first[t] = ''; S.tcom = '';
    }
    // tool list in the header comments: (T1 D10 END MILL)
    var LIST = {}, inch = B.some(function (b) { return b.w.some(function (w) { return w[0] === 'G' && w[1] === 20; }); }); function sc(o) { if (inch) { ['d', 'w'].forEach(function (k) { if (o[k]) { o[k] *= IN; } }); } return o; }
    B.forEach(function (b) { var m = /^\s*T0?(\d{1,3})(?:\d\d)?\b\s*[-=:|]?\s*(.+)$/i.exec(b.com); if (m && !b.w.length) { var n = +m[1]; if (!LIST[n]) { LIST[n] = sc(guessTool(m[2], lathe)); } } });
    // subprograms in the same text
    var heads = []; B.forEach(function (b) { var o = b.w[0]; if (o && o[0] === 'O') { heads.push([o[1], b.n]); } }); heads.forEach(function (h, i) { subs[h[0]] = [h[1], i < heads.length - 1 ? heads[i + 1][1] : B.length]; });
    function play(from, to, depth) {
      for (var i = from; i < to && !ended; i++) {
        S.call = null; S.retn = false; exec(i, depth); if (S.jump != null) { i = Math.max(i, S.jump - 1); S.jump = null; }
        if (S.call) { var c = S.call, s = null; if (c[0] === 98) { s = subs[c[1]]; if (!s && c[1] >= 10000) { s = subs[c[1] % 10000]; if (s) { c[2] = Math.floor(c[1] / 10000); } } } else { B.some(function (b) { if (b.w.some(function (w) { return w[0] === 'N' && w[1] === c[1]; })) { s = [b.n, B.length]; return true; } return false; }); } if (!s) { warn('w', 'nosub', i, { p: c[1] }); } else if (depth > 8) { warn('e', 'deep', i); return; } else { for (var n = 0; n < Math.min(c[2], 999) && !ended; n++) { play(s[0], s[1], depth + 1); S.end = false; } } }
        if (S.end && !depth) { ended = true; R.endLn = i; } if (S.retn) { S.retn = false; if (depth) { return; } ended = true; R.endLn = i; }
      }
    }
    play(0, heads.length > 1 ? heads[1][1] > heads[0][1] && subs[heads[0][0]] ? subs[heads[0][0]][1] : B.length : B.length, 0); flush(B.length - 1);
    var last = B.length - 1; while (last > 0 && !B[last].w.length) { last--; }
    if (S.comp) { warn('w', 'compon', last, {}); } if (!S.end && R.endLn == null && R.moves.length) { warn('w', 'noend', last, { key: '' }); } if (S.dir && !S.end) { warn('w', 'spinon', last, { key: '' }); }
    if (!S.unitSet && R.moves.length) { warn('i', 'nounit', 0, { key: '' }); }
    if (nodec.length) { warn('i', 'nodec', nodec[0], { key: '', n: nodec.length }); }
    Object.keys(R.tools).forEach(function (t) { var g = R.tools[t]; if (+t === 0) { if (!g.len) { delete R.tools[t]; R.order = R.order.filter(function (x) { return x; }); } else { warn('w', 'not0', 0, { key: '' }); } } if (!g.type) { g.type = lathe ? 'turn' : 'mill'; g.ga = true; } });
    // box of the cuts, and of all programmed positions
    function box(f) { var a = [Infinity, Infinity, Infinity], b = [-Infinity, -Infinity, -Infinity]; R.moves.forEach(function (m) { if (!f(m)) { return; } for (var i = 0; i < 3; i++) { a[i] = Math.min(a[i], m.a[i], m.b[i]); b[i] = Math.max(b[i], m.a[i], m.b[i]); } }); return b[0] >= a[0] ? { a: a, b: b } : null; }
    R.box = box(function (m) { return m.k === 'f'; }); R.env = box(function (m) { return (m.k === 'f' || m.k === 'r') && !m.home && m.a[2] < HOME - 1e-6 && m.b[2] < HOME - 1e-6; }) || R.box;
    R.time.total = R.time.cut + R.time.rapid + R.time.dwell + R.time.tc; R.units = S.u === IN ? 'in' : 'mm'; return R;
  }

  // ---- stock that is cut: a height map for a mill -------------------------------------------------------------------------------------------------------------------
  function Mill(st, tools, res) {   /* st: {x,y,z (min corner), dx,dy,dz} */
    var n = res || 260, c = Math.max(st.dx, st.dy) / n, nx = Math.max(8, Math.round(st.dx / c)), ny = Math.max(8, Math.round(st.dy / c)), H = new Float32Array(nx * ny), top = st.z + st.dz, cx = st.dx / nx, cy = st.dy / ny, me = this;
    me.nx = nx; me.ny = ny; me.H = H; me.st = st; me.cx = cx; me.cy = cy; me.top = top; me.tools = tools; me.tint = new Uint8Array(nx * ny); H.fill(top); me.vol = 0;
  }
  Mill.prototype.reset = function () { this.H.fill(this.top); this.tint.fill(0); };
  Mill.prototype.stamp = function (x, y, z, t, dry, idx) {   /* returns the deepest overlap of the tool with the stock */
    var g = this.tools[t] || {}, r = Math.max((g.d || 10) / 2, 0.05), st = this.st, H = this.H, hit = 0; if (z >= this.top - 1e-6) { return 0; }
    var i0 = Math.max(0, Math.floor((x - r - st.x) / this.cx)), i1 = Math.min(this.nx - 1, Math.ceil((x + r - st.x) / this.cx)), j0 = Math.max(0, Math.floor((y - r - st.y) / this.cy)), j1 = Math.min(this.ny - 1, Math.ceil((y + r - st.y) / this.cy)), ty = g.type, tip = ty === 'drill' ? 0.3 : ty === 'spot' || ty === 'chamfer' ? 1 : 0, any = false; if (dry) { r = Math.max(0.05, r - Math.max(this.cx, this.cy)); }
    for (var j = j0; j <= j1; j++) { var dy = st.y + (j + 0.5) * this.cy - y; for (var i = i0; i <= i1; i++) { var dx = st.x + (i + 0.5) * this.cx - x, d2 = dx * dx + dy * dy; if (d2 > r * r) { continue; } var zz = z; if (tip) { zz += Math.sqrt(d2) * tip; } else if (ty === 'ball') { zz += r - Math.sqrt(Math.max(0, r * r - d2)); } if (zz < st.z) { zz = st.z - 0.001; } var k = j * this.nx + i, o = H[k] - zz; if (o > 0) { any = true; if (o > hit) { hit = o; } if (!dry) { H[k] = zz; this.tint[k] = idx || 1; } } } }
    if (!any && r < Math.max(this.cx, this.cy)) { i0 = Math.floor((x - st.x) / this.cx); j0 = Math.floor((y - st.y) / this.cy); if (i0 >= 0 && j0 >= 0 && i0 < this.nx && j0 < this.ny) { var q = j0 * this.nx + i0; if (H[q] > z) { hit = H[q] - z; if (!dry) { H[q] = Math.max(z, st.z - 0.001); this.tint[q] = idx || 1; } } } }
    return hit;
  };
  Mill.prototype.move = function (m, f0, f1, dry, idx) { var s = Math.min(this.cx, this.cy), L = Math.hypot(m.b[0] - m.a[0], m.b[1] - m.a[1]), n = Math.max(1, Math.ceil(L * (f1 - f0) / s / 0.9)), hit = 0, at = 0; for (var i = 0; i <= n; i++) { var t = f0 + (f1 - f0) * i / n, h = this.stamp(m.a[0] + (m.b[0] - m.a[0]) * t, m.a[1] + (m.b[1] - m.a[1]) * t, m.a[2] + (m.b[2] - m.a[2]) * t, m.t, dry, idx); if (h > hit) { hit = h; at = t; } } this.at = at; return hit; };
  Mill.prototype.removed = function () { var s = 0, H = this.H; for (var i = 0; i < H.length; i++) { s += this.top - Math.max(H[i], this.st.z); } return s * this.cx * this.cy; };

  // ---- stock on a lathe: outer and inner radius along Z ----------------------------------------------------------------------------------------------------------------------
  function Lathe(st, tools, res) { var n = res || 1400; this.n = n; this.st = st; this.tools = tools; this.c = st.l / n; this.O = new Float32Array(n); this.I = new Float32Array(n); this.reset(); }   /* st: {d, id, z0 (chuck end), l} */
  Lathe.prototype.reset = function () { this.th = {}; this.O.fill(this.st.d / 2); this.I.fill((this.st.id || 0) / 2); };
  Lathe.prototype.move = function (m, f0, f1, dry) {
    var st = this.st, c = this.c, g = this.tools[m.t] || {}, ty = g.type || 'turn', za = m.a[2] + (m.b[2] - m.a[2]) * f0, zb = m.a[2] + (m.b[2] - m.a[2]) * f1, ra = (m.a[0] + (m.b[0] - m.a[0]) * f0) / 2, rb = (m.a[0] + (m.b[0] - m.a[0]) * f1) / 2, hit = 0, O = this.O, I = this.I, n = this.n, zL = Math.min(za, zb), zH = Math.max(za, zb), w = 0, NT = m.c === 'thread', hole = /drill|spot|tap|ream/.test(ty) || m.c === 'hole' || m.c === 'tap';
    if (NT) { if (!dry) { this.th = this.th || {}; this.th[m.t + '|' + Math.round(m.b[2])] = { z0: zL, z1: Math.min(zH, st.z0 + st.l), r: Math.min(ra, rb), t: m.t }; } return 0; }
    if (hole) { if (Math.max(Math.abs(ra), Math.abs(rb)) > st.d) { return 0; } var R = (g.d || 10) / 2; for (var i = Math.max(0, Math.floor((zL - st.z0) / c)); i < n; i++) { var z = st.z0 + (i + 0.5) * c; if (z < zL) { continue; } var rr = ty === 'drill' ? Math.min(R, (z - zL) * 1.7) : R; if (O[i] > I[i] && I[i] < rr - 1e-4) { hit = Math.max(hit, rr - I[i]); if (!dry) { I[i] = Math.min(rr, O[i]); } } } return hit; }
    if (ty === 'groove' || ty === 'part') { w = g.w || 3; }
    var face = Math.abs(zb - za) < 1e-6 && ty === 'turn', i0 = Math.max(0, Math.floor((zL - st.z0) / c)), i1 = face ? n - 1 : Math.min(n - 1, Math.floor((zH + w - st.z0) / c));
    for (var j = i0; j <= i1; j++) {
      var zz = st.z0 + (j + 0.5) * c; if (zz < zL) { continue; } var r; if (face || w) { r = Math.min(ra, rb); if (w && Math.abs(zb - za) > 1e-6) { r = Math.min(ra, rb); } } else { var t = Math.abs(zb - za) < 1e-9 ? 1 : Math.max(0, Math.min(1, (zz - za) / (zb - za))); r = ra + (rb - ra) * t; }
      r = Math.max(0, r); if (O[j] <= I[j] + 1e-5) { continue; }
      if (ty === 'bore') { if (r > I[j] + 1e-4) { hit = Math.max(hit, Math.min(r, O[j]) - I[j]); if (!dry) { I[j] = Math.min(r, O[j]); } } }
      else if (r < O[j] - 1e-4) { hit = Math.max(hit, O[j] - Math.max(r, I[j])); if (!dry) { O[j] = Math.max(r, 0); if (O[j] < I[j]) { O[j] = I[j]; } } }
    } return hit;
  };

  function autoStock(R, lathe) {
    var b = R.box; if (!b) { return lathe ? { d: 50, id: 0, z0: -80, l: 82 } : { x: 0, y: 0, z: -20, dx: 100, dy: 60, dz: 20 }; }
    if (lathe) { var d = 0, zmin = b.a[2], zf = 0; R.moves.forEach(function (m) { if (m.k === 'f') { d = Math.max(d, Math.abs(m.a[0]), Math.abs(m.b[0])); } }); d = Math.ceil(d / 5 - 0.2) * 5 || 5; zf = 2; return { d: d, id: 0, z0: Math.floor(zmin - 15), l: zf - Math.floor(zmin - 15) }; }
    // the tool centre is inside the stock for most paths: the box of the cuts below the top, less the radius on paths that go round the part
    var lo = [Infinity, Infinity], hi = [-Infinity, -Infinity], z0 = 0; R.moves.forEach(function (m) { if (m.k !== 'f' || Math.min(m.a[2], m.b[2]) > 0.001) { return; } var r = ((R.tools[m.t] || {}).d || 10) / 2; [m.a, m.b].forEach(function (p) { for (var i = 0; i < 2; i++) { lo[i] = Math.min(lo[i], p[i] + r); hi[i] = Math.max(hi[i], p[i] - r); } }); z0 = Math.min(z0, m.a[2], m.b[2]); });
    if (!(hi[0] > lo[0]) || !(hi[1] > lo[1])) { lo = [b.a[0] - 5, b.a[1] - 5]; hi = [b.b[0] + 5, b.b[1] + 5]; }
    // a side of the part is where the tool runs along it; short lead-in and lead-out moves do not count
    var deep = R.moves.filter(function (m) { return m.k === 'f' && Math.max(m.a[2], m.b[2]) < -0.01; });
    [0, 1].forEach(function (i) { var o = 1 - i, span = Math.max(1, hi[o] - lo[o]), A = {}, Z = {}; deep.forEach(function (m) { if (Math.abs(m.a[i] - m.b[i]) > 1e-4) { return; } var l = Math.abs(m.a[o] - m.b[o]), r = ((R.tools[m.t] || {}).d || 10) / 2; if (l < 1e-6) { return; } var a = (m.a[i] + r).toFixed(2), z = (m.a[i] - r).toFixed(2); A[a] = (A[a] || 0) + l; Z[z] = (Z[z] || 0) + l; });
      function pick(H, f) { var k = Object.keys(H).filter(function (x) { return H[x] >= 0.45 * span; }).map(Number); return k.length ? f.apply(0, k) : null; } var a = pick(A, Math.min), z = pick(Z, Math.max); if (a != null && z != null && z > a) { lo[i] = a; hi[i] = z; } });
    return { x: r3(Math.floor(lo[0])), y: r3(Math.floor(lo[1])), z: r3(Math.floor(z0)), dx: Math.ceil(hi[0]) - Math.floor(lo[0]), dy: Math.ceil(hi[1]) - Math.floor(lo[1]), dz: -Math.floor(z0) || 10 };
  }
  // rapid moves that touch the stock, and cuts below its bottom
  function check(R, stock) {
    var la = R.mode === 'lathe', sim = la ? new Lathe(stock, R.tools, 900) : new Mill(stock, R.tools, 200), out = [], tol = la ? 0.05 : 0.05, tc = {}; for (var i = 0; i < R.moves.length; i++) { var m = R.moves[i]; if (m.k === 'r') { if (m.c === 'peck' || m.home) { continue; } var h = sim.move(m, 0, 1, true); if (h > tol && out.length < 200) { out.push({ i: i, ln: m.ln, h: h }); m.hit = true; } } else if (m.k === 'f') { sim.move(m, 0, 1, false); } }
    return { hits: out, sim: sim };
  }


  // ---- sample programs, written for this page -------------------------------------------------------------------------------------------------------------------------------------
  var SAMPLES = {
    mill: { mode: 'mill', stock: { x: -2, y: -2, z: -20, dx: 104, dy: 64, dz: 21 }, text: ['%', 'O1001 (PLATE 100X60X20 AL 6061)', '(T1 D50 FACE MILL)', '(T2 D12 END MILL)', '(T3 D5 DRILL)', '(T4 M6 TAP)', 'G21 G17 G40 G49 G80 G90', '(FACE)', 'T1 M6', 'G54 S2500 M3', 'G43 H1 G0 X-30. Y15. Z50. M8', 'Z5.', 'G1 Z0. F1200.', 'X130.', 'G0 Y45.', 'G1 X-30.', 'G0 Z50.', '(OUTSIDE CONTOUR, 2 DEPTHS)', 'T2 M6', 'G54 S5300 M3', 'G43 H2 G0 X-20. Y-12. Z50. M8', 'Z5.', 'G1 Z-6. F1300.', 'M98 P1002', 'G1 Z-12. F1300.', 'M98 P1002', 'G0 Z5.', '(POCKET 50X30)', 'G0 X50. Y30.', 'G1 Z0.5 F1300.', 'G2 I4. Z-3. F500.', 'G2 I4. Z-6.', 'G2 I4. Z-8.', 'G2 I4. F900.', 'G1 X40. Y24. F900.', 'X60.', 'Y36.', 'X40.', 'Y30.', 'G41 D2 X50. Y22.', 'G3 X57. Y15. R7.', 'G1 X68.', 'G3 X75. Y22. R7.', 'G1 Y38.', 'G3 X68. Y45. R7.', 'G1 X32.', 'G3 X25. Y38. R7.', 'G1 Y22.', 'G3 X32. Y15. R7.', 'G1 X57.', 'G3 X64. Y22. R7.', 'G40 G1 X50. Y30.', 'G0 Z50.', '(DRILL 4 X D5)', 'T3 M6', 'G54 S5000 M3', 'G43 H3 G0 X10. Y10. Z50. M8', 'G99 G83 Z-18. R2. Q5. F600.', 'X90.', 'Y50.', 'G98 X10.', 'G80', '(TAP 4 X M6X1)', 'T4 M6', 'G54 S500 M3', 'G43 H4 G0 X10. Y10. Z50. M8', 'G99 G84 Z-13. R4. F500.', 'X90.', 'Y50.', 'G98 X10.', 'G80', 'M9', 'G91 G28 Z0.', 'G90', 'M30', 'O1002 (CONTOUR)', 'G41 D2 G1 X0. F1300.', 'Y54.', 'G2 X6. Y60. R6.', 'G1 X94.', 'G2 X100. Y54. R6.', 'G1 Y6.', 'G2 X94. Y0. R6.', 'G1 X6.', 'G2 X0. Y6. R6.', 'G1 Y20.', 'G40 X-20.', 'G0 Y-12.', 'M99', '%'].join('\n') },
    bad: { mode: 'mill', stock: { x: 0, y: 0, z: -20, dx: 80, dy: 50, dz: 20 }, text: ['O1003 (PROGRAM WITH 10 MISTAKES)', '(T1 D10 END MILL)', '(T2 D8 DRILL)', 'G90 G54', 'T1 M6', 'G0 X-10. Y10. S4000 M3', 'Z5.', 'G1 Z-4. F400.', 'X30.', 'G2 X40. Y20. I12. J0.', 'G1 Y40.', 'G0 X70.', 'Z20.', 'G91 G28 Z0.', 'T2 M6', 'G43 H1 G0 X20. Y25. Z50.', 'G83 Z-15. R2. Q3. F300.', 'X60', 'G80', 'G0 Z50.'].join('\n') },
    lathe: { mode: 'lathe', stock: { d: 50, id: 0, z0: -95, l: 97 }, text: ['%', 'O2001 (SHAFT FROM D50 BAR)', '(T1 TURN 80 DEG)', '(T2 D12 DRILL)', '(T3 FINISH TURN 35 DEG)', '(T4 GROOVE W3)', '(T5 THREAD 60 DEG)', '(T6 PART OFF W3)', 'G21 G40 G99', 'G28 U0. W0.', '(FACE AND ROUGH)', 'T0101', 'G54 G50 S3000', 'G96 S200 M3', 'G0 X54. Z0. M8', 'G1 X-1.6 F0.2', 'G0 X52. Z2.', 'G71 U2. R0.5', 'G71 P100 Q110 U0.5 W0.1 F0.3', 'N100 G0 X23.', 'G1 Z0. F0.12', 'X29.8 Z-3.4', 'Z-30.', 'X38.', 'X40. Z-31.', 'Z-55.', 'G2 X46. Z-58. R3.', 'N110 G1 Z-80.', 'G28 U0. W0.', '(DRILL D12)', 'T0202', 'G97 S1300 M3', 'G0 X0. Z5. M8', 'G83 Z-35. R2. Q6. F0.18', 'G80', 'G28 U0. W0.', '(FINISH)', 'T0303', 'G50 S3000', 'G96 S250 M3', 'G0 X52. Z2. M8', 'G70 P100 Q110', 'G28 U0. W0.', '(GROOVE 3 X D26)', 'T0404', 'G97 S1000 M3', 'G0 X42. Z-30. M8', 'G1 X26. F0.08', 'G4 P200', 'G0 X54.', 'G28 U0. W0.', '(THREAD M30X2)', 'T0505', 'G97 S1000 M3', 'G0 X34. Z6. M8', 'G76 P020060 Q100 R0.05', 'G76 X27.546 Z-28. P1227 Q300 F2.', 'G28 U0. W0.', '(PART OFF)', 'T0606', 'G50 S2000', 'G96 S120 M3', 'G0 X54. Z-78. M8', 'G1 X10. F0.08', 'G0 X54.', 'G28 U0. W0.', 'M30', '%'].join('\n') }
  };

  var API = { samples: SAMPLES, run: run, lex: lex, Mill: Mill, Lathe: Lathe, autoStock: autoStock, check: check, guessTool: guessTool, offset: offset };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; } else { root.MHG = API; }
})(typeof window !== 'undefined' ? window : this);
