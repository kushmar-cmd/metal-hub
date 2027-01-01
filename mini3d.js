/*! METAL HUB - mini3d.js: a small linear programming solver (MHLP) and a small 3D view (MHV) for the work tools gdt-3d and fixture-planner.
 *  The solver has no page code, so it also runs in Node for tests. */
(function (root) {
  'use strict';
  /* maximise c.x with A x = b, x >= 0 (two phases, dense table). cols: array of columns (each of length m). Returns { ok, v, x, y } with y the shadow price of every row */
  function lp(c, cols, b) {
    var m = b.length, n = cols.length, N = n + m, sg = b.map(function (v) { return v < 0 ? -1 : 1; }), T = [], i, j, k, bas = [], EPS = 1e-10;
    for (i = 0; i < m; i++) { var r = new Float64Array(N + 1); for (j = 0; j < n; j++) { r[j] = sg[i] * cols[j][i]; } r[n + i] = 1; r[N] = sg[i] * b[i]; T.push(r); bas.push(n + i); }
    function phase(cost, lim) {
      var z = new Float64Array(N + 1); for (j = 0; j <= N; j++) { var s = j < N ? cost(j) : 0; for (i = 0; i < m; i++) { s -= cost(bas[i]) * T[i][j]; } z[j] = s; }
      for (var it = 0; it < 4000; it++) {
        var e = -1, bst = 1e-9; for (j = 0; j < lim; j++) { if (z[j] > bst) { e = j; if (it > 400) { break; } bst = z[j]; } } if (e < 0) { return { ok: true, z: z }; }
        var l = -1, q = Infinity; for (i = 0; i < m; i++) { if (T[i][e] > EPS) { var t = T[i][N] / T[i][e]; if (t < q - 1e-12 || (t < q + 1e-12 && l >= 0 && bas[i] < bas[l])) { q = t; l = i; } } } if (l < 0) { return { ok: false, un: true }; }
        var P = T[l], d = P[e]; for (j = 0; j <= N; j++) { P[j] /= d; } for (i = 0; i < m; i++) { if (i !== l && (k = T[i][e]) !== 0) { var R = T[i]; for (j = 0; j <= N; j++) { R[j] -= k * P[j]; } } } k = z[e]; for (j = 0; j <= N; j++) { z[j] -= k * P[j]; } bas[l] = e;
      }
      return { ok: false };
    }
    var a = phase(function (j) { return j >= n ? -1 : 0; }, N), inf = 0; for (i = 0; i < m; i++) { if (bas[i] >= n) { inf += T[i][N]; } } if (!a.ok || inf > 1e-7) { return { ok: false }; }
    for (i = 0; i < m; i++) { if (bas[i] >= n) { for (j = 0; j < n; j++) { if (Math.abs(T[i][j]) > 1e-8) { var D = T[i][j], P2 = T[i]; for (k = 0; k <= N; k++) { P2[k] /= D; } for (var h = 0; h < m; h++) { if (h !== i && T[h][j] !== 0) { var f = T[h][j]; for (k = 0; k <= N; k++) { T[h][k] -= f * P2[k]; } } } bas[i] = j; break; } } } }
    var w = phase(function (j) { return j >= n ? 0 : c[j]; }, n); if (!w.ok) { return { ok: false, un: w.un }; }
    var x = new Float64Array(n); for (i = 0; i < m; i++) { if (bas[i] < n) { x[bas[i]] = T[i][N]; } } return { ok: true, v: -w.z[N], x: x, y: sg.map(function (s, q) { return -w.z[n + q] * s; }) };
  }
  /* the narrowest band that holds every r[i] - A[i].p: returns { w, lo, hi, p }. With sym the band is centred on zero */
  function zone(r, A, sym) {
    var n = r.length, k = A && A.length ? A[0].length : 0, i, j;
    if (!k) { var lo = Infinity, hi = -Infinity; for (i = 0; i < n; i++) { lo = Math.min(lo, r[i]); hi = Math.max(hi, r[i]); } if (sym) { hi = Math.max(Math.abs(lo), Math.abs(hi)); lo = -hi; } return { w: hi - lo, lo: lo, hi: hi, p: [] }; }
    var c = [], cols = [], b = (sym ? [1] : [1, 1]).concat(A[0].map(function () { return 0; })); for (i = 0; i < n; i++) { c.push(r[i], -r[i]); cols.push((sym ? [1] : [1, 0]).concat(A[i]), (sym ? [1] : [0, 1]).concat(A[i].map(function (v) { return -v; }))); }
    var s = lp(c, cols, b); if (!s.ok) { return zone(r, null, sym); } var p = s.y.slice(sym ? 1 : 2), L = Infinity, H = -Infinity; for (i = 0; i < n; i++) { var v = r[i]; for (j = 0; j < k; j++) { v -= A[i][j] * p[j]; } L = Math.min(L, v); H = Math.max(H, v); } if (sym) { H = Math.max(Math.abs(L), Math.abs(H)); L = -H; } return { w: H - L, lo: L, hi: H, p: p };
  }
  root.MHLP = { lp: lp, zone: zone }; if (typeof module !== 'undefined' && module.exports) { module.exports = root.MHLP; return; }

  // ---- view -------------------------------------------------------------------------------------------------------------------------------------------------
  var doc = document;
  var CSS = '.m3{scroll-margin:62px 0 8px;position:relative;height:440px;border:1px solid var(--border);border-radius:12px;overflow:hidden;background:#0f151c;touch-action:pan-y}.light-mode .m3{background:#e9eef4}.m3 canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab}.m3 canvas:active{cursor:grabbing}.m3-b{position:absolute;inset-inline-start:10px;top:10px;display:flex;flex-wrap:wrap;gap:5px;max-width:70%}.m3-b .wk-btn{min-height:32px;padding:3px 10px;font-size:12px}.m3-l{position:absolute;inset:0;pointer-events:none;overflow:hidden}.m3-l span{position:absolute;left:0;top:0;font:700 12px/1 ui-sans-serif,system-ui,sans-serif;padding:4px 7px;border-radius:6px;background:rgba(13,17,23,.82);color:#fff;white-space:nowrap}.m3-l span.dt{background:#fff;color:#111;border:2px solid #111;border-radius:2px}.m3-no{position:absolute;left:16px;right:16px;top:42%;text-align:center;font-size:14px;color:var(--text)}@media(max-width:600px){.m3{height:330px}}';
  function MHV(box, o) {
    o = o || {}; if (!doc.getElementById('m3-css')) { var st = doc.createElement('style'); st.id = 'm3-css'; st.textContent = CSS; doc.head.appendChild(st); }
    var K = root.MHK, t = K.t; box.classList.add('m3'); box.innerHTML = '<canvas role="img" aria-label="' + K.esc(o.label || '') + '"></canvas><div class="m3-l" aria-hidden="true"></div><div class="m3-b"></div>';
    var cv = box.querySelector('canvas'), lay = box.querySelector('.m3-l'), gl = cv.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: false }), V = { az: o.az == null ? -35 : o.az, el: o.el == null ? 28 : o.el, z: 1, px: 0, py: 0, box: [[-50, -50, -50], [50, 50, 50]], labels: [], gl: !!gl }, S = [], W = 0, H = 0, dpr = 1, base = 1, dirty = false, hot = false, home = { az: V.az, el: V.el };
    box.querySelector('.m3-b').innerHTML = (o.views || [['iso', t('איזומטרי', 'Isometric')], ['top', t('מלמעלה', 'Top')], ['front', t('חזית', 'Front')]]).map(function (q) { return '<button type="button" class="wk-btn" data-m3="' + q[0] + '">' + q[1] + '</button>'; }).join('') + '<button type="button" class="wk-btn" data-m3="fit">' + t('איפוס תצוגה', 'Reset view') + '</button>';
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-m3]'); if (!b) { return; } var k = b.dataset.m3; V.z = 1; V.px = V.py = 0; if (k === 'top') { V.az = 0; V.el = 90; } else if (k === 'front') { V.az = 0; V.el = 0; } else if (k === 'side') { V.az = 90; V.el = 0; } else { V.az = home.az; V.el = home.el; } ask(); });
    if (!gl) { box.querySelector('.m3-b').hidden = true; cv.style.display = 'none'; var no = doc.createElement('div'); no.className = 'm3-no'; no.textContent = t('הדפדפן לא תומך בתצוגה התלת-ממדית. החישובים למטה פועלים.', 'This browser cannot show the 3D view. The results below still work.'); box.appendChild(no); V.set = function () {}; V.ask = function () {}; V.proj = function () { return [0, 0]; }; return V; }
    function prog(vs, fs) { var p = gl.createProgram(); [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (q) { var s = gl.createShader(q[0]); gl.shaderSource(s, '#version 300 es\nprecision highp float;\n' + q[1]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { throw new Error(gl.getShaderInfoLog(s)); } gl.attachShader(p, s); }); gl.linkProgram(p); return p; }
    var P1 = prog('layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 c;uniform mat4 M;uniform mat3 R;out vec3 N;out vec4 C;void main(){gl_Position=M*vec4(p,1.);N=R*n;C=c;}', 'in vec3 N;in vec4 C;out vec4 o;void main(){vec3 n=normalize(N);if(n.z<0.)n=-n;float d=.42+.5*max(0.,dot(n,normalize(vec3(-.35,.55,.75))))+.16*n.z;o=vec4(C.rgb*min(d,1.12),C.a);}');
    var P2 = prog('layout(location=0) in vec3 a;layout(location=1) in vec3 b;layout(location=2) in vec4 c;layout(location=3) in vec2 k;uniform mat4 M;uniform vec2 S;uniform float B;out vec4 C;void main(){vec4 A=M*vec4(a,1.),E=M*vec4(b,1.);vec2 d=(E.xy-A.xy)*S;float l=length(d);d=l>1e-4?d/l:vec2(1,0);int i=gl_VertexID;float s=(i&1)==0?-1.:1.,e=i<2?0.:1.;vec4 q=e<.5?A:E;q.xy+=(vec2(-d.y,d.x)*s+d*(e*2.-1.)*.5)*k.x/S;q.z-=B+k.y;gl_Position=q;C=c;}', 'in vec4 C;out vec4 o;void main(){o=C;}');
    var P3 = prog('layout(location=0) in vec3 p;layout(location=1) in vec4 c;uniform mat4 M;uniform float D;out vec4 C;void main(){gl_Position=M*vec4(p,1.);gl_Position.z-=.004;gl_PointSize=D;C=c;}', 'in vec4 C;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;o=vec4(r>.55?vec3(.05):C.rgb,C.a);}');
    function buf(d, T) { var b = gl.createBuffer(); gl.bindBuffer(T || gl.ARRAY_BUFFER, b); gl.bufferData(T || gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); return b; }
    function at(i, n, div) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 0, 0); if (div) { gl.vertexAttribDivisor(i, 1); } }
    /* items: { p, n, c (rgba per vertex), i } a mesh, { l: [[a, b, rgba, width, front], ...] } lines, { d: [[p, rgba], ...] } dots */
    V.set = function (items, labels) {
      S.forEach(function (s) { s.b.forEach(function (b) { gl.deleteBuffer(b); }); gl.deleteVertexArray(s.v); });
      S = items.filter(Boolean).map(function (q) { var s = { v: gl.createVertexArray(), b: [] }; gl.bindVertexArray(s.v);
        if (q.p) { s.k = 1; s.a = !!q.a; s.b.push(buf(new Float32Array(q.p))); at(0, 3); s.b.push(buf(new Float32Array(q.n))); at(1, 3); s.b.push(buf(new Float32Array(q.c))); at(2, 4); s.b.push(buf(new Uint32Array(q.i), gl.ELEMENT_ARRAY_BUFFER)); s.n = q.i.length; }
        else if (q.l) { s.k = 2; s.n = q.l.length; var A = [], B = [], C = [], D = []; q.l.forEach(function (x) { A.push.apply(A, x[0]); B.push.apply(B, x[1]); C.push.apply(C, x[2]); D.push(x[3] || 1.5, x[4] || 0); }); s.b.push(buf(new Float32Array(A))); at(0, 3, 1); s.b.push(buf(new Float32Array(B))); at(1, 3, 1); s.b.push(buf(new Float32Array(C))); at(2, 4, 1); s.b.push(buf(new Float32Array(D))); at(3, 2, 1); }
        else { s.k = 3; s.n = q.d.length; s.s = q.s || 9; var E = [], F = []; q.d.forEach(function (x) { E.push.apply(E, x[0]); F.push.apply(F, x[1]); }); s.b.push(buf(new Float32Array(E))); at(0, 3); s.b.push(buf(new Float32Array(F))); at(1, 4); } return s; });
      gl.bindVertexArray(null); V.labels = labels || []; lay.innerHTML = V.labels.map(function (q) { return '<span class="' + (q[2] || '') + '"></span>'; }).join(''); V.labels.forEach(function (q, i) { lay.children[i].textContent = q[1]; }); ask();
    };
    function ax() { var a = V.az * Math.PI / 180, e = V.el * Math.PI / 180; return [[Math.cos(a), Math.sin(a), 0], [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], [Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)]]; }
    function dt(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function ctr() { return [0, 1, 2].map(function (i) { return (V.box[0][i] + V.box[1][i]) / 2; }); }
    function fit() { var A = ax(), c = ctr(), x = 1, y = 1; for (var i = 0; i < 8; i++) { var q = [0, 1, 2].map(function (k) { return V.box[i >> k & 1][k] - c[k]; }); x = Math.max(x, Math.abs(dt(q, A[0]))); y = Math.max(y, Math.abs(dt(q, A[1]))); } base = Math.min((W / 2 - 22) / x, (H / 2 - (W < 600 ? 40 : 34)) / y); }
    function draw() {
      var r = box.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width - 2; H = r.height - 2; if (W < 10) { return; } if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); } dpr = d; fit();
      var A = ax(), c = ctr(), s = base * V.z, sx = 2 * s / W, sy = 2 * s / H, D = 900, u = A[0], v = A[1], n = A[2], M = new Float32Array([u[0] * sx, v[0] * sy, -n[0] / D, 0, u[1] * sx, v[1] * sy, -n[1] / D, 0, u[2] * sx, v[2] * sy, -n[2] / D, 0, -dt(u, c) * sx + 2 * V.px / W, -dt(v, c) * sy - 2 * V.py / H, dt(n, c) / D, 1]), R = new Float32Array([u[0], v[0], n[0], u[1], v[1], n[1], u[2], v[2], n[2]]);
      gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      function un(p, k) { return gl.getUniformLocation(p, k); }
      [0, 1].forEach(function (al) { gl.useProgram(P1); gl.uniformMatrix4fv(un(P1, 'M'), false, M); gl.uniformMatrix3fv(un(P1, 'R'), false, R); gl.depthMask(!al); if (!al) { gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1); } S.forEach(function (q) { if (q.k === 1 && !!q.a === !!al) { gl.bindVertexArray(q.v); gl.drawElements(gl.TRIANGLES, q.n, gl.UNSIGNED_INT, 0); } }); gl.disable(gl.POLYGON_OFFSET_FILL);
        if (!al) { gl.useProgram(P2); gl.uniformMatrix4fv(un(P2, 'M'), false, M); gl.uniform2f(un(P2, 'S'), cv.width / 2, cv.height / 2); gl.uniform1f(un(P2, 'B'), 0.0006); S.forEach(function (q) { if (q.k === 2) { gl.bindVertexArray(q.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, q.n); } }); } });
      gl.depthMask(true); gl.useProgram(P3); gl.uniformMatrix4fv(un(P3, 'M'), false, M); S.forEach(function (q) { if (q.k === 3) { gl.uniform1f(un(P3, 'D'), q.s * d); gl.bindVertexArray(q.v); gl.drawArrays(gl.POINTS, 0, q.n); } }); gl.bindVertexArray(null);
      V.proj = function (p) { var q = [p[0] - c[0], p[1] - c[1], p[2] - c[2]]; return [W / 2 + dt(q, u) * s + V.px, H / 2 - dt(q, v) * s + V.py]; };
      V.labels.forEach(function (q, i) { var w = V.proj(q[0]), e = lay.children[i]; e.style.transform = 'translate(' + Math.round(Math.max(2, Math.min(W - e.offsetWidth - 2, w[0] - e.offsetWidth / 2))) + 'px,' + Math.round(w[1] - e.offsetHeight / 2) + 'px)'; });
    }
    function ask() { if (!dirty) { dirty = true; requestAnimationFrame(function () { dirty = false; draw(); }); } } V.ask = ask; V.proj = function () { return [0, 0]; };
    var pt = {}, d0 = 0; doc.addEventListener('pointerdown', function (e) { if (e.target !== cv) { hot = false; } });
    cv.addEventListener('pointerdown', function (e) { hot = true; cv.setPointerCapture(e.pointerId); pt[e.pointerId] = [e.clientX, e.clientY]; d0 = 0; }); ['pointerup', 'pointercancel'].forEach(function (k) { cv.addEventListener(k, function (e) { delete pt[e.pointerId]; d0 = 0; }); });
    cv.addEventListener('pointermove', function (e) { var q = pt[e.pointerId]; if (!q) { return; } var dx = e.clientX - q[0], dy = e.clientY - q[1], ids = Object.keys(pt); pt[e.pointerId] = [e.clientX, e.clientY]; if (ids.length === 2) { var a = pt[ids[0]], b = pt[ids[1]], l = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) { V.z = Math.max(0.4, Math.min(12, V.z * l / d0)); } d0 = l; V.px += dx / 2; V.py += dy / 2; } else if (e.shiftKey || e.buttons === 2 || e.buttons === 4) { V.px += dx; V.py += dy; } else { V.az -= dx * 0.45; V.el = Math.max(-90, Math.min(90, V.el + dy * 0.4)); } ask(); });
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cv.addEventListener('wheel', function (e) { if (!e.ctrlKey && !hot) { return; } e.preventDefault(); V.z = Math.max(0.4, Math.min(12, V.z * Math.exp(-e.deltaY * 0.0014))); ask(); }, { passive: false });
    if (root.ResizeObserver) { new ResizeObserver(ask).observe(box); } else { addEventListener('resize', ask); }
    return V;
  }
  // ---- shapes -------------------------------------------------------------------------------------------------------------------------------------------------
  function shape() { return { p: [], n: [], c: [], i: [] }; }
  MHV.grid = function (nu, nv, f, col, alpha) { /* f(u, v) -> point, u and v from 0 to 1; col: rgba or function(u, v, point) */
    var s = shape(), i, j, P = []; for (j = 0; j <= nv; j++) { for (i = 0; i <= nu; i++) { var q = f(i / nu, j / nv); P.push(q); s.p.push(q[0], q[1], q[2]); var c = typeof col === 'function' ? col(i / nu, j / nv, q) : col; s.c.push(c[0], c[1], c[2], c[3] == null ? 1 : c[3]); } }
    function at(a, b) { return P[Math.max(0, Math.min(nv, b)) * (nu + 1) + Math.max(0, Math.min(nu, a))]; }
    for (j = 0; j <= nv; j++) { for (i = 0; i <= nu; i++) { var a = at(i - 1, j), b = at(i + 1, j), d = at(i, j - 1), e = at(i, j + 1), x = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], y = [e[0] - d[0], e[1] - d[1], e[2] - d[2]], n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(n[0], n[1], n[2]) || 1; s.n.push(n[0] / l, n[1] / l, n[2] / l); } }
    for (j = 0; j < nv; j++) { for (i = 0; i < nu; i++) { var k = j * (nu + 1) + i; s.i.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1); } } s.a = !!alpha; return s; };
  MHV.cyl = function (p, d, r, h, col, r2, alpha) { /* from p along the unit vector d */
    var a = Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], u = [d[1] * a[2] - d[2] * a[1], d[2] * a[0] - d[0] * a[2], d[0] * a[1] - d[1] * a[0]], l = Math.hypot(u[0], u[1], u[2]); u = u.map(function (q) { return q / l; }); var v = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]], R2 = r2 == null ? r : r2, c = function (q, e, z) { var x = Math.cos(q * 2 * Math.PI) * e, y = Math.sin(q * 2 * Math.PI) * e; return [0, 1, 2].map(function (k) { return p[k] + u[k] * x + v[k] * y + d[k] * z; }); };
    var s = [MHV.grid(28, 1, function (q, w) { return c(q, w ? R2 : r, w * h); }, col, alpha)]; if (!alpha) { s.push(MHV.grid(28, 1, function (q, w) { return c(q, w * r, 0); }, col), MHV.grid(28, 1, function (q, w) { return c(q, w * R2, h); }, col)); } return MHV.join(s, alpha); };
  MHV.join = function (a, alpha) { var s = shape(); a.forEach(function (q) { var b = s.p.length / 3; ['p', 'n', 'c'].forEach(function (k) { for (var i = 0; i < q[k].length; i++) { s[k].push(q[k][i]); } }); q.i.forEach(function (x) { s.i.push(x + b); }); }); s.a = !!alpha; return s; };
  MHV.quad = function (a, b, c, d, col, alpha) { return MHV.grid(1, 1, function (u, v) { return [0, 1, 2].map(function (k) { return (a[k] * (1 - u) + b[k] * u) * (1 - v) + (d[k] * (1 - u) + c[k] * u) * v; }); }, col, alpha); };
  MHV.boxOf = function (a, b, col, alpha) { var q = function (i, j, k) { return [i ? b[0] : a[0], j ? b[1] : a[1], k ? b[2] : a[2]]; }, F = [[q(0, 0, 0), q(1, 0, 0), q(1, 1, 0), q(0, 1, 0)], [q(0, 0, 1), q(1, 0, 1), q(1, 1, 1), q(0, 1, 1)], [q(0, 0, 0), q(1, 0, 0), q(1, 0, 1), q(0, 0, 1)], [q(0, 1, 0), q(1, 1, 0), q(1, 1, 1), q(0, 1, 1)], [q(0, 0, 0), q(0, 1, 0), q(0, 1, 1), q(0, 0, 1)], [q(1, 0, 0), q(1, 1, 0), q(1, 1, 1), q(1, 0, 1)]]; return MHV.join(F.map(function (f) { return MHV.quad(f[0], f[1], f[2], f[3], col, alpha); }), alpha); };
  MHV.edges = function (a, b, col, w) { var q = function (i) { return [i & 1 ? b[0] : a[0], i & 2 ? b[1] : a[1], i & 4 ? b[2] : a[2]]; }; return [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].map(function (e) { return [q(e[0]), q(e[1]), col, w || 1.5]; }); };
  root.MHV = MHV;
})(typeof window !== 'undefined' ? window : globalThis);
