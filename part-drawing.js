/*! METAL HUB - drawing reader (part-drawing.js), loaded by part-finder.js only when a visitor picks a file.
 *  Everything runs in the browser: the file is never uploaded. PDF: the text layer (pdf.js), or OCR (tesseract.js) when the text is drawn as lines or scanned.
 *  Images: OCR. DXF: a small parser that reads dimensions, tolerances, geometric tolerances, texts and closed contours.
 *  MHDraw.open(file, opts) -> document (pages with a canvas and lines of text); MHDraw.parse(doc) -> characteristics, title block, notes. Lengths are returned in mm. */
(function () {
  'use strict';
  if (window.MHDraw) { return; }
  var V = '/vendor/', doc = document;
  var NUM = '(?:\\d{1,4}(?:\\.\\d+)?|\\.\\d+)';
  function lib(src) { return new Promise(function (ok, no) { var s = doc.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { no(new Error('load ' + src)); }; doc.head.appendChild(s); }); }
  function mk(w, h) { var c = doc.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

  // ---- text of GD&T fonts (AutoCAD gdt.shx / Autodesk AMGDT letters) and AutoCAD codes -------------------------------------------------------------------------
  var GDT = { a: '∠', b: '⊥', c: '⏥', d: '⌓', e: '○', f: '∥', g: '⌭', h: '↗', i: '⌯', j: '⌖', k: '⌒', l: 'Ⓛ', m: 'Ⓜ', n: 'Ø', o: '□', p: 'Ⓟ', r: '◎', s: 'Ⓢ', t: '⌰', u: '⏤', v: '⌴', w: '⌵', x: '↧' };
  var SYM = '∠⊥⟂⏥⌓○∥⌭↗⌯⌖⌒◎⌰⏤⫽⌱';
  function norm(s) {
    return s.replace(/%%c/gi, 'Ø').replace(/%%p/gi, '±').replace(/%%d/gi, '°').replace(/%%[uok]/gi, '').replace(/[⌀∅ϕφΦø⌽]/g, 'Ø').replace(/[−–—‒]/g, '-').replace(/\+\s*\/\s*-/g, '±').replace(/⟂/g, '⊥').replace(/[⫽]/g, '∥').replace(/[×✕]/g, 'x')
      .replace(/º|˚/g, '°').replace(/(\d),(\d{1,4})(?!\d)/g, '$1.$2').replace(/\u00a0|\u2009|\u202f/g, ' ').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim();
  }

  // ---- lines from loose text items (each item: s, x, y = baseline start in canvas pixels, w, fs, ang in degrees, conf) ------------------------------------------
  function toLines(items) {
    var by = {}, out = [];
    items.forEach(function (t) { if (!t.s || !t.s.trim()) { return; } var a = Math.round(t.ang / 5) * 5; (by[a] = by[a] || []).push(t); });
    Object.keys(by).forEach(function (k) {
      var a = +k * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
      var L = by[k].map(function (t) { return { t: t, u: t.x * ca + t.y * sa, v: -t.x * sa + t.y * ca }; });
      L.sort(function (p, q) { return p.v - q.v || p.u - q.u; });
      var used = [];
      L.forEach(function (p, i) {
        if (used[i]) { return; }
        var row = [p]; used[i] = 1;
        for (var j = i + 1; j < L.length && L[j].v - p.v < p.t.fs * 0.35; j++) { if (!used[j] && Math.abs(L[j].t.fs - p.t.fs) < p.t.fs * 0.25) { row.push(L[j]); used[j] = 1; } }
        row.sort(function (x, y) { return x.u - y.u; });
        var cur = null;
        row.forEach(function (r) {
          var g = cur ? r.u - cur.u2 : 0;
          if (cur && g < cur.fs * 0.95 && g > -cur.fs * 0.8) { cur.s += (g > cur.fs * 0.16 && !/\s$/.test(cur.s) ? ' ' : '') + r.t.s; cur.u2 = Math.max(cur.u2, r.u + r.t.w); cur.conf = Math.min(cur.conf, r.t.conf); }
          else { cur = { s: r.t.s, u: r.u, u2: r.u + r.t.w, v: r.v, fs: r.t.fs, ang: +k, conf: r.t.conf }; out.push(cur); }
        });
      });
    });
    out.forEach(function (l) {
      var a = l.ang * Math.PI / 180, mu = (l.u + l.u2) / 2, mv = l.v - l.fs * 0.35;
      l.raw = l.s; l.s = norm(l.s); l.x = mu * Math.cos(a) - mv * Math.sin(a); l.y = mu * Math.sin(a) + mv * Math.cos(a);
    });
    return out.filter(function (l) { return l.s; });
  }

  // ---- PDF ------------------------------------------------------------------------------------------------------------------------------------------------------
  var pdfP = null;
  function pdfjs() {
    if (!pdfP) { pdfP = import(V + 'pdfjs/pdf.min.js').then(function (m) { m.GlobalWorkerOptions.workerSrc = V + 'pdfjs/pdf.worker.min.js'; return m; }); }
    return pdfP;
  }
  function openPdf(buf, o) {
    return pdfjs().then(function (pj) {
      return pj.getDocument({ data: new Uint8Array(buf), isEvalSupported: false, standardFontDataUrl: V + 'pdfjs/fonts/', disableAutoFetch: true }).promise.then(function (pdf) {
        var n = Math.min(pdf.numPages, 6), pages = [], p = Promise.resolve();
        for (var i = 1; i <= n; i++) { (function (i) { p = p.then(function () { return page(pj, pdf, i, o); }).then(function (g) { pages.push(g); }); })(i); }
        return p.then(function () { return { kind: 'pdf', pages: pages, total: pdf.numPages, close: function () { pdf.destroy(); } }; });
      });
    });
  }
  function page(pj, pdf, i, o) {
    return pdf.getPage(i).then(function (pg) {
      var v1 = pg.getViewport({ scale: 1 }), sc = Math.min(4, 2000 / Math.max(v1.width, v1.height)), vp = pg.getViewport({ scale: sc }), c = mk(vp.width, vp.height), cx = c.getContext('2d');
      cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height);
      return pg.render({ canvasContext: cx, viewport: vp }).promise.then(function () { return pg.getTextContent(); }).then(function (tc) {
        var items = tc.items.filter(function (t) { return t.str && t.str.trim(); }).map(function (t) {
          var m = pj.Util.transform(vp.transform, t.transform), fs = Math.hypot(m[2], m[3]) || Math.hypot(m[0], m[1]), s = t.str, f = '';
          try { f = (pg.commonObjs.get(t.fontName) || {}).name || ''; } catch (e) { /* the font is not resolved */ }
          if (/gdt/i.test(f)) { s = s.split('').map(function (ch) { return GDT[ch.toLowerCase()] || ch; }).join(''); }
          return { s: s, x: m[4], y: m[5], w: t.width * sc, fs: fs, ang: Math.atan2(m[1], m[0]) * 180 / Math.PI, conf: 100 };
        });
        var chars = items.reduce(function (a, t) { return a + (t.s.match(/[0-9]/g) || []).length; }, 0);
        var g = { w: c.width, h: c.height, canvas: c, items: items, mm: 25.4 / 72 / sc, src: 'text' };
        if (chars >= 12) { g.lines = toLines(items); return g; }
        // the text is drawn as lines, or the page is a scan: read the picture
        var so = Math.min(6, 4200 / Math.max(v1.width, v1.height), Math.sqrt(15e6 / (v1.width * v1.height))), vo = pg.getViewport({ scale: so }), b = mk(vo.width, vo.height), bx = b.getContext('2d');
        bx.fillStyle = '#fff'; bx.fillRect(0, 0, b.width, b.height);
        return pg.render({ canvasContext: bx, viewport: vo }).promise.then(function () { return ocr(b, o); }).then(function (it) { return ocrPage(g, it, c.width / b.width); });
      });
    });
  }
  function ocrPage(g, it, k) {
    it.forEach(function (t) { t.x *= k; t.y *= k; t.w *= k; t.fs *= k; });
    g.src = 'ocr'; g.items = it; g.lines = toLines(it); return g;
  }

  // ---- pictures and OCR ----------------------------------------------------------------------------------------------------------------------------------------
  var tessP = null;
  function tess(o) {
    if (!tessP) {
      tessP = lib(V + 'tess/tesseract.min.js').then(function () {
        return window.Tesseract.createWorker('eng', 1, { workerPath: V + 'tess/worker.min.js', corePath: V + 'tess', langPath: V + 'tess', gzip: true, workerBlobURL: false });
      });
      tessP.catch(function () { tessP = null; });
    }
    return tessP;
  }
  // black and white, with the long straight lines (frames, dimension lines) taken out: they confuse the OCR
  function clean(src) {
    var w = src.width, h = src.height, c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0);
    var im = x.getImageData(0, 0, w, h), d = im.data, n = w * h, g = new Uint8Array(n), hist = new Uint32Array(256), i, k;
    for (i = 0; i < n; i++) { k = i * 4; g[i] = (d[k] * 77 + d[k + 1] * 150 + d[k + 2] * 29) >> 8; hist[g[i]]++; }
    var sum = 0, sb = 0, wb = 0, best = 0, th = 128; for (i = 0; i < 256; i++) { sum += i * hist[i]; }
    for (i = 0; i < 256; i++) { wb += hist[i]; if (!wb) { continue; } var wf = n - wb; if (!wf) { break; } sb += i * hist[i]; var mb = sb / wb, mf = (sum - sb) / wf, va = wb * wf * (mb - mf) * (mb - mf); if (va > best) { best = va; th = i; } }
    var b = new Uint8Array(n), dk = 0; for (i = 0; i < n; i++) { b[i] = g[i] <= th ? 1 : 0; dk += b[i]; }
    if (dk > n * 0.5) { for (i = 0; i < n; i++) { b[i] = 1 - b[i]; } }   /* white lines on a dark background */
    var run = Math.max(60, Math.round(Math.max(w, h) / 45)), kill = new Uint8Array(n), y, a, s;
    for (y = 0; y < h; y++) { s = -1; for (a = 0; a <= w; a++) { if (a < w && b[y * w + a]) { if (s < 0) { s = a; } } else if (s >= 0) { if (a - s > run) { for (i = s; i < a; i++) { kill[y * w + i] = 1; } } s = -1; } } }
    for (a = 0; a < w; a++) { s = -1; for (y = 0; y <= h; y++) { if (y < h && b[y * w + a]) { if (s < 0) { s = y; } } else if (s >= 0) { if (y - s > run) { for (i = s; i < y; i++) { kill[i * w + a] = 1; } } s = -1; } } }
    for (i = 0; i < n; i++) { k = i * 4; d[k] = d[k + 1] = d[k + 2] = b[i] && !kill[i] ? 0 : 255; d[k + 3] = 255; }
    x.putImageData(im, 0, 0); for (i = 0; i < n; i++) { if (kill[i]) { b[i] = 0; } } c.bits = b; return c;
  }
  // the pieces of ink, grouped into short lines of text: level ones and ones that read from bottom to top
  function regions(c) {
    var w = c.width, h = c.height, b = c.bits, seen = new Uint8Array(w * h), st = new Int32Array(w * h), C = [], i, n;
    for (i = 0; i < b.length; i++) {
      if (!b[i] || seen[i]) { continue; }
      var x0 = w, x1 = 0, y0 = h, y1 = 0, k = 0; n = 0; st[n++] = i; seen[i] = 1;
      while (n) { var q = st[--n], x = q % w, y = (q - x) / w; k++; if (x < x0) { x0 = x; } if (x > x1) { x1 = x; } if (y < y0) { y0 = y; } if (y > y1) { y1 = y; } for (var dy = -1; dy <= 1; dy++) { var yy = y + dy; if (yy < 0 || yy >= h) { continue; } for (var dx = -1; dx <= 1; dx++) { var xx = x + dx; if (xx < 0 || xx >= w) { continue; } var z = yy * w + xx; if (b[z] && !seen[z]) { seen[z] = 1; st[n++] = z; } } } }
      C.push({ x0: x0, x1: x1 + 1, y0: y0, y1: y1 + 1, w: x1 - x0 + 1, h: y1 - y0 + 1, k: k });
    }
    // the usual height of a character: the most common size among pieces shaped like characters
    var H = {}, best = 0, med = 24; C.forEach(function (o) { var a = Math.max(o.w, o.h), m = Math.min(o.w, o.h); if (a >= 9 && a <= 110 && m > a * 0.3 && o.k > a * 1.5) { var t = Math.round(a / 3); H[t] = (H[t] || 0) + 1; } });
    Object.keys(H).forEach(function (t) { var v = H[t] + (H[+t + 1] || 0) + (H[+t - 1] || 0); if (v > best) { best = v; med = t * 3; } });
    var ch = C.filter(function (o) { var a = Math.max(o.w, o.h), m = Math.min(o.w, o.h); return a <= med * 2.6 && a >= med * 0.45 && !(a > m * 7 && a > med * 1.35); }), dust = C.filter(function (o) { var a = Math.max(o.w, o.h); return a < med * 0.45 && a >= Math.max(2, med * 0.07); });
    function chain(L, v) {   /* v: along the vertical */
      var A = v ? 'y0' : 'x0', B = v ? 'y1' : 'x1', P = v ? 'x0' : 'y0', Q = v ? 'x1' : 'y1', S = L.slice().sort(function (p, q) { return p[A] - q[A]; }), G = [];
      S.forEach(function (o) {
        var t = o[Q] - o[P], g = null, bd = 1 / 0; G.forEach(function (e) { var th = e.th, ov = Math.min(o[Q], e[Q]) - Math.max(o[P], e[P]), gap = o[A] - e[B]; if (gap < th * 0.95 && gap > -th * 0.5 && ov > Math.min(t, th) * 0.55 && t < th * 1.6 && t > th * 0.62 && gap < bd) { bd = gap; g = e; } });
        if (g) { g.L.push(o); g[B] = Math.max(g[B], o[B]); g[A] = Math.min(g[A], o[A]); g[P] = Math.min(g[P], o[P]); g[Q] = Math.max(g[Q], o[Q]); g.th = Math.max(g.th, t); } else { g = { L: [o], th: t, v: v }; g[A] = o[A]; g[B] = o[B]; g[P] = o[P]; g[Q] = o[Q]; G.push(g); }
      });
      return G;
    }
    var HG = chain(ch, false), VG = chain(ch, true), own = new Map(); HG.forEach(function (g) { g.L.forEach(function (o) { own.set(o, g); }); });
    var up = VG.filter(function (g) { if (g.L.length < 2 || (g.y1 - g.y0) < (g.x1 - g.x0) * 1.15) { return false; } var hs = {}; var cnt = 0; g.L.forEach(function (o) { var q = own.get(o); if (q.L.length > 1) { cnt++; } hs[HG.indexOf(q)] = 1; }); return cnt < g.L.length * 0.5; });
    var inUp = new Set(); up.forEach(function (g) { g.L.forEach(function (o) { inUp.add(o); }); });
    var out = chain(ch.filter(function (o) { return !inUp.has(o); }), false).concat(up);
    // the minus sign, the decimal point and the degree sign are small: join them to the line they belong to
    dust.forEach(function (o) { out.forEach(function (g) { var t = g.th; if (g.v ? (o.x0 > g.x0 - t * 0.15 && o.x1 < g.x1 + t * 0.15 && o.y1 > g.y0 - t * 0.7 && o.y0 < g.y1 + t * 0.7) : (o.y0 > g.y0 - t * 0.15 && o.y1 < g.y1 + t * 0.15 && o.x1 > g.x0 - t * 0.7 && o.x0 < g.x1 + t * 0.7)) { (g.D = g.D || []).push(o); } }); });
    out.forEach(function (g) { (g.D || []).forEach(function (o) { g.x0 = Math.min(g.x0, o.x0); g.x1 = Math.max(g.x1, o.x1); g.y0 = Math.min(g.y0, o.y0); g.y1 = Math.max(g.y1, o.y1); }); });
    out.sort(function (a, z) { return z.L.length - a.L.length; });
    return out.slice(0, 320);
  }
  function fix(s) {
    return s.replace(/[|\[\]{}_~]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(\d+\s*[xX]\s*)?[@¢©®&Q](?=\s?\.?\d)/, '$1Ø').replace(/[£¥]\s*(?=\.?\d)/g, '±').replace(/(\d)\s?\+\s?(\d*\.\d+)$/, '$1 ±$2')
      .replace(/^MI(?=\d|$)/, 'M1').replace(/(\d)[oO](?=\.?\d)/g, '$10').replace(/(\d)[lI](?=[.\d])/g, '$11').replace(/\bRa\s*[oO]\./, 'Ra 0.').replace(/\bR[eo4]\s*(?=\d?\.\d)/, 'Ra ').replace(/^(Ø?\d+(?:\.\d+)?)\s(0\.\d+)$/, '$1 ±$2').replace(/^\+\s?(\d*\.\d+)$/, '±$1').replace(/(\d)\s*[+=)(.,'"*-]+$/, '$1');
  }
  function ocr(big, o) {
    if (o && o.noocr) { return Promise.resolve([]); }   /* only the picture is needed */
    var c = clean(big), L = regions(c), out = [], i = 0;
    return tess(o).then(function (w) {
      return w.setParameters({ tessedit_pageseg_mode: '7', user_defined_dpi: '300' }).then(function next() {
        if (i >= L.length) { return out; }
        var g = L[i++], gw = g.x1 - g.x0, gh = g.y1 - g.y0, long = g.v ? gh : gw, th = g.v ? gw : gh, k = 42 / Math.max(8, th), pd = 16, t = mk(long * k + 2 * pd, th * k + 2 * pd), x = t.getContext('2d');
        x.fillStyle = '#fff'; x.fillRect(0, 0, t.width, t.height); x.imageSmoothingQuality = 'high'; x.translate(pd, pd); x.scale(k, k);
        if (g.v) { x.translate(gh, 0); x.rotate(Math.PI / 2); }
        x.drawImage(c, g.x0, g.y0, gw, gh, 0, 0, gw, gh);
        if (o && o.progress && i % 5 === 0) { o.progress('ocr', i / L.length); }
        return w.recognize(t, {}, { text: true, blocks: false }).then(function (r) {
          var s = fix((r.data.text || '').replace(/\n+/g, ' ')), cf = r.data.confidence;
          if (s && cf >= 30 && /[0-9A-Za-zØ]/.test(s) && !(cf < 55 && !/\d/.test(s))) { out.push(g.v ? { s: s, x: g.x1 - gw * 0.12, y: g.y1, w: gh, fs: gw * 1.25, ang: -90, conf: cf } : { s: s, x: g.x0, y: g.y1 - gh * 0.12, w: gw, fs: gh * 1.25, ang: 0, conf: cf }); }
          return next();
        });
      });
    });
  }
  function openImg(file, o) {
    return new Promise(function (ok, no) { var u = URL.createObjectURL(file), im = new Image(); im.onload = function () { ok(im); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }; im.onerror = function () { no(new Error('image')); }; im.src = u; }).then(function (im) {
      var w = im.naturalWidth, h = im.naturalHeight, kb = Math.min(3, 4200 / Math.max(w, h), Math.sqrt(15e6 / (w * h))), kv = Math.min(1, 2000 / Math.max(w, h)), b = mk(w * kb, h * kb), c = mk(w * kv, h * kv);
      [b, c].forEach(function (q) { var x = q.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, q.width, q.height); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, q.width, q.height); });
      return ocr(b, o).then(function (it) { return { kind: 'img', total: 1, pages: [ocrPage({ w: c.width, h: c.height, canvas: c }, it, c.width / b.width)] }; });
    });
  }

  // ---- DXF ------------------------------------------------------------------------------------------------------------------------------------------------------
  function mtext(s) {
    var st = null;
    s = s.replace(/\{\\[fF]([^|;]*)[^;]*;([^{}]*)\}/g, function (_, f, t) { return /gdt/i.test(f) ? t.split('').map(function (c) { return GDT[c.toLowerCase()] || c; }).join('') : t; });
    s = s.replace(/\\S([^;]*);/g, function (_, t) { var p = t.split(/[\^\/#]/); if (p.length > 1) { st = p.map(function (q) { return q.trim(); }); return ' ' + p.join(' '); } return t; });
    s = s.replace(/\\[ACHQTWfFp][^;]*;/g, '').replace(/\\[PN]/g, '\n').replace(/\\~/g, ' ').replace(/\\[LlOoKk]/g, '').replace(/\\U\+([0-9A-Fa-f]{4})/g, function (_, h) { return String.fromCharCode(parseInt(h, 16)); }).replace(/[{}]/g, '').replace(/\\\\/g, '\\');
    return { s: s, st: st };
  }
  function openDxf(txt) {
    var L = txt.split(/\r\n|\r|\n/), P = [], i;
    for (i = 0; i + 1 < L.length; i += 2) { P.push([parseInt(L[i], 10), L[i + 1]]); }
    var sec = '', E = [], B = {}, cur = null, blk = null, sty = {}, stc = null, ins = 0, hv = '';
    for (i = 0; i < P.length; i++) {
      var c = P[i][0], v = P[i][1];
      if (c === 0) {
        v = v.trim(); cur = null;
        if (v === 'SECTION') { sec = (P[i + 1] || [])[1]; sec = (sec || '').trim(); continue; }
        if (v === 'ENDSEC') { sec = ''; continue; }
        if (sec === 'TABLES') { stc = v === 'DIMSTYLE' ? {} : null; continue; }
        if (sec === 'BLOCKS' && v === 'BLOCK') { blk = { E: [], x: 0, y: 0, n: '', head: 1 }; continue; }
        if (sec === 'BLOCKS' && v === 'ENDBLK') { if (blk) { B[blk.n] = blk; } blk = null; continue; }
        if (sec === 'ENTITIES' || (sec === 'BLOCKS' && blk)) { if (blk) { blk.head = 0; } cur = { t: v, g: [] }; (sec === 'ENTITIES' ? E : blk.E).push(cur); }
        continue;
      }
      if (sec === 'HEADER') { if (c === 9) { hv = v.trim(); } else if (hv === '$INSUNITS' && c === 70) { ins = parseInt(v, 10); } }
      else if (stc) { if (c === 2) { sty[v.trim()] = stc; } else { stc[c] = parseFloat(v); } }
      else if (blk && blk.head) { if (c === 2) { blk.n = v.trim(); } else if (c === 10) { blk.x = +v; } else if (c === 20) { blk.y = +v; } }
      else if (cur) { cur.g.push([c, v]); }
    }
    function G(e, c, d) { for (var j = 0; j < e.g.length; j++) { if (e.g[j][0] === c) { return e.g[j][1]; } } return d; }
    function N(e, c, d) { var x = parseFloat(G(e, c, NaN)); return isFinite(x) ? x : (d === undefined ? 0 : d); }
    var seg = [], tx = [];   /* seg: {p:[[x,y]..], closed, len}; tx: {s, x, y, h, a} */
    var I = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
    function ap(m, x, y) { return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; }
    function mul(m, n) { return { a: m.a * n.a + m.c * n.b, b: m.b * n.a + m.d * n.b, c: m.a * n.c + m.c * n.d, d: m.b * n.c + m.d * n.d, e: m.a * n.e + m.c * n.f + m.e, f: m.b * n.e + m.d * n.f + m.f }; }
    function arc(m, x, y, r, a0, a1, circ) { var n = Math.max(8, Math.ceil(Math.abs(a1 - a0) / 0.13)), p = []; for (var k = 0; k <= n; k++) { var a = a0 + (a1 - a0) * k / n; p.push(ap(m, x + r * Math.cos(a), y + r * Math.sin(a))); } seg.push({ p: p, circ: circ ? r * Math.hypot(m.a, m.b) : 0 }); }
    function walk(list, m, dep, lay) {
      list.forEach(function (e) {
        var t = e.t, D = Math.PI / 180, k, p, ly = String(G(e, 8, '0')).trim(), n0 = seg.length;
        if (t === 'LINE') { seg.push({ p: [ap(m, N(e, 10), N(e, 20)), ap(m, N(e, 11), N(e, 21))] }); }
        else if (t === 'CIRCLE') { arc(m, N(e, 10), N(e, 20), N(e, 40), 0, 2 * Math.PI, 1); }
        else if (t === 'ARC') { var a0 = N(e, 50) * D, a1 = N(e, 51) * D; if (a1 <= a0) { a1 += 2 * Math.PI; } arc(m, N(e, 10), N(e, 20), N(e, 40), a0, a1); }
        else if (t === 'ELLIPSE') { var ux = N(e, 11), uy = N(e, 21), q = N(e, 40), s0 = N(e, 41), s1 = N(e, 42, 2 * Math.PI); p = []; if (s1 <= s0) { s1 += 2 * Math.PI; } for (k = 0; k <= 48; k++) { var z = s0 + (s1 - s0) * k / 48; p.push(ap(m, N(e, 10) + ux * Math.cos(z) - uy * q * Math.sin(z), N(e, 20) + uy * Math.cos(z) + ux * q * Math.sin(z))); } seg.push({ p: p }); }
        else if (t === 'LWPOLYLINE') {
          var V2 = []; e.g.forEach(function (g) { if (g[0] === 10) { V2.push([+g[1], 0, 0]); } else if (g[0] === 20 && V2.length) { V2[V2.length - 1][1] = +g[1]; } else if (g[0] === 42 && V2.length) { V2[V2.length - 1][2] = +g[1]; } });
          var cl = (N(e, 70) & 1) === 1; p = [];
          V2.forEach(function (a, j) { var b = V2[j + 1] || (cl ? V2[0] : null); p.push(ap(m, a[0], a[1])); if (b && a[2]) { var th = 4 * Math.atan(a[2]), dx = b[0] - a[0], dy = b[1] - a[1], ch = Math.hypot(dx, dy), r = ch / (2 * Math.sin(th / 2)), h = r * Math.cos(th / 2), cxx = (a[0] + b[0]) / 2 - dy / ch * h, cyy = (a[1] + b[1]) / 2 + dx / ch * h, s = Math.atan2(a[1] - cyy, a[0] - cxx), nn = Math.max(4, Math.ceil(Math.abs(th) / 0.15)); for (var u = 1; u < nn; u++) { p.push(ap(m, cxx + Math.abs(r) * Math.cos(s + th * u / nn), cyy + Math.abs(r) * Math.sin(s + th * u / nn))); } } });
          if (cl && V2.length) { p.push(ap(m, V2[0][0], V2[0][1])); } if (p.length > 1) { seg.push({ p: p }); }
        }
        else if (t === 'SPLINE') { p = []; var fit = []; e.g.forEach(function (g) { if (g[0] === 10) { p.push([+g[1], 0]); } else if (g[0] === 20 && p.length) { p[p.length - 1][1] = +g[1]; } else if (g[0] === 11) { fit.push([+g[1], 0]); } else if (g[0] === 21 && fit.length) { fit[fit.length - 1][1] = +g[1]; } }); p = (fit.length > 2 ? fit : p).map(function (a) { return ap(m, a[0], a[1]); }); if (p.length > 1) { seg.push({ p: p }); } }
        else if (t === 'INSERT' && dep < 6) {
          var b = B[String(G(e, 2, '')).trim()]; if (b) { var r = N(e, 50) * D, sx = N(e, 41, 1) || 1, sy = N(e, 42, 1) || 1, mm = mul(m, mul({ a: Math.cos(r) * sx, b: Math.sin(r) * sx, c: -Math.sin(r) * sy, d: Math.cos(r) * sy, e: N(e, 10), f: N(e, 20) }, { a: 1, b: 0, c: 0, d: 1, e: -b.x, f: -b.y })); walk(b.E, mm, dep + 1, lay === 'dim' ? 'dim' : 'ins'); }
        }
        else if (t === 'TEXT' || t === 'ATTRIB' || t === 'MTEXT') {
          var s, a = N(e, 50), hh = N(e, 40, 2.5), q0 = ap(m, N(e, 10), N(e, 20));
          if (t === 'MTEXT') { s = mtext(e.g.filter(function (g) { return g[0] === 3 || g[0] === 1; }).map(function (g) { return g[1]; }).join('')).s; if (G(e, 11) !== undefined) { a = Math.atan2(N(e, 21), N(e, 11)) / D; } var at = N(e, 71, 1); if (at <= 3) { q0 = ap(m, N(e, 10), N(e, 20) - hh); } }
          else { s = G(e, 1, ''); }
          s.split('\n').forEach(function (z, j) { if (z.trim()) { tx.push({ s: z, x: q0[0], y: q0[1] - j * hh * 1.6, h: hh * Math.hypot(m.c, m.d), a: a + Math.atan2(m.b, m.a) / D }); } });
        }
        else if (t === 'TOLERANCE') { var f = mtext(G(e, 1, '')).s.replace(/%%v/g, ' ').replace(/\^J/g, ' '); q0 = ap(m, N(e, 10), N(e, 20)); tx.push({ s: f, x: q0[0], y: q0[1], h: 3, a: 0, fcf: 1 }); }
        else if (t === 'DIMENSION') {
          var ty = N(e, 70) & 7, me = N(e, 42, NaN), ov = G(e, 1, ''), S = Object.assign({}, sty[String(G(e, 3, '')).trim()] || {}), inD = 0, key = null;
          e.g.forEach(function (g) { if (g[0] === 1000 && /DSTYLE/.test(g[1])) { inD = 1; } else if (inD && g[0] === 1070 && key == null) { key = parseInt(g[1], 10); } else if (inD && key != null) { S[key] = parseFloat(g[1]); key = null; } });
          if (!isFinite(me) || me < 0) { var ax = N(e, 10), ay = N(e, 20), bx3 = N(e, 13), by3 = N(e, 23), cx4 = N(e, 14), cy4 = N(e, 24); if (ty === 3 || ty === 4) { me = Math.hypot(ax - N(e, 15), ay - N(e, 25)); } else if (ty === 1) { me = Math.hypot(cx4 - bx3, cy4 - by3); } else if (ty === 0) { var an = N(e, 50) * D; me = Math.abs((cx4 - bx3) * Math.cos(an) + (cy4 - by3) * Math.sin(an)); } }
          var o = mtext(ov), lf = Math.abs(S[144] || 1), base = ty === 2 || ty === 5 ? me / D : me * lf, dec = isFinite(S[271]) ? S[271] : 4, ms = isFinite(base) ? String(+base.toFixed(Math.max(0, Math.min(6, dec)))) : '';
          if (ty === 3 && !/Ø/.test(norm(o.s))) { ms = 'Ø' + ms; } if (ty === 4 && !/^R/.test(norm(o.s))) { ms = 'R' + ms; } if (ty === 2 || ty === 5) { ms += '°'; }
          var str = o.s && o.s.trim() ? o.s.replace(/<>/g, ms) : ms;
          if (S[71] && !/[±+]/.test(norm(str))) { var tp = S[47] || 0, tm = S[48] || 0; str += Math.abs(tp - tm) < 1e-9 ? ' ±' + tp : ' +' + tp + ' ' + (tm > 0 ? '-' : '+') + Math.abs(tm); }
          else if (S[72] && isFinite(base)) { str += ' ' + ((S[47] || 0) >= 0 ? '+' : '-') + Math.abs(S[47] || 0) + ' ' + ((S[48] || 0) > 0 ? '-' : '+') + Math.abs(S[48] || 0); }
          q0 = ap(m, N(e, 11, N(e, 10)), N(e, 21, N(e, 20))); if (str.trim()) { tx.push({ s: str.replace(/\n/g, ' '), x: q0[0], y: q0[1], h: 3, a: 0, dim: 1, mid: 1 }); }
          var bb = B[String(G(e, 2, '')).trim()]; if (bb) { var keep = tx.length; walk(bb.E, I, dep + 1, 'dim'); tx.length = keep; }
        }
        for (; n0 < seg.length; n0++) { if (!seg[n0].lay) { seg[n0].lay = lay || ly; } }
      });
    }
    walk(E, I, 0, '');
    var X0 = 1 / 0, Y0 = 1 / 0, X1 = -1 / 0, Y1 = -1 / 0;
    function ext(x, y) { X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); }
    seg.forEach(function (s) { s.p.forEach(function (q) { ext(q[0], q[1]); }); }); tx.forEach(function (t) { var hw = t.s.length * t.h * 0.42; ext(t.x - (t.mid ? hw : 0), t.y - t.h); ext(t.x + (t.mid ? hw : 2 * hw), t.y + t.h); });
    if (!(X1 > X0)) { throw new Error('empty'); }
    var W = X1 - X0, H = Math.max(Y1 - Y0, W * 0.05), sc = Math.min(1900 / W, 1500 / H), pad = 40, c2 = mk(W * sc + 2 * pad, H * sc + 2 * pad), x = c2.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, c2.width, c2.height); x.strokeStyle = '#1b1f24'; x.lineWidth = 1.2; x.fillStyle = '#0a3069';
    function px(q) { return [pad + (q[0] - X0) * sc, c2.height - pad - (q[1] - Y0) * sc]; }
    seg.forEach(function (s) { x.strokeStyle = s.lay === 'dim' ? '#8c959f' : '#1b1f24'; x.beginPath(); s.p.forEach(function (q, j) { var z = px(q); if (j) { x.lineTo(z[0], z[1]); } else { x.moveTo(z[0], z[1]); } }); x.stroke(); });
    var lines = tx.map(function (t) {
      var z = px([t.x, t.y]), f = Math.max(10, Math.min(60, t.h * sc)), s = norm(t.s); x.save(); x.translate(z[0], z[1]); x.rotate(-t.a * Math.PI / 180); x.font = f + 'px Arial,sans-serif'; var w = x.measureText(s).width; x.fillText(s, t.mid ? -w / 2 : 0, 0); x.restore();
      var a = -t.a * Math.PI / 180, ox = t.mid ? 0 : w / 2; return { s: s, raw: t.s, x: z[0] + ox * Math.cos(a), y: z[1] + ox * Math.sin(a) - f * 0.35, u: z[0], u2: z[0] + w, v: z[1], fs: f, ang: -t.a, conf: 100, whole: t.dim || t.fcf, dim: t.dim };
    });
    var u = ins === 1 ? 25.4 : 1;
    return { kind: 'dxf', total: 1, unit: ins === 1 ? 'in' : ins === 4 ? 'mm' : '', geo: loops(seg.filter(function (s) { return s.lay !== 'dim'; }), u), pages: [{ w: c2.width, h: c2.height, canvas: c2, lines: lines, src: 'dxf' }] };
  }
  // closed contours: the largest one is the outline of the part, the ones inside it are openings
  function loops(seg, u) {
    function len(p) { var s = 0; for (var i = 1; i < p.length; i++) { s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); } return s; }
    function area(p) { var s = 0; for (var i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; s += p[i][0] * q[1] - q[0] * p[i][1]; } return Math.abs(s / 2); }
    var eps = 0.02 / u, out = [], open = [];
    seg.forEach(function (s) { var a = s.p[0], b = s.p[s.p.length - 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < eps && s.p.length > 2) { out.push({ p: s.p, circ: s.circ }); } else { open.push(s.p.slice()); } });
    if (open.length > 4000) { return null; }
    while (open.length) {
      var p = open.pop(), go = 1;
      while (go) {
        go = 0; var e = p[p.length - 1];
        if (p.length > 2 && Math.hypot(p[0][0] - e[0], p[0][1] - e[1]) < eps) { out.push({ p: p }); break; }
        for (var i = 0; i < open.length; i++) { var q = open[i], a = q[0], b = q[q.length - 1]; if (Math.hypot(a[0] - e[0], a[1] - e[1]) < eps) { p = p.concat(q.slice(1)); open.splice(i, 1); go = 1; break; } if (Math.hypot(b[0] - e[0], b[1] - e[1]) < eps) { p = p.concat(q.slice().reverse().slice(1)); open.splice(i, 1); go = 1; break; } }
      }
    }
    if (!out.length) { return null; }
    out.forEach(function (o) { o.a = area(o.p) * u * u; o.l = len(o.p) * u; o.b = box(o.p); });
    function box(p) { var r = [1 / 0, 1 / 0, -1 / 0, -1 / 0]; p.forEach(function (q) { r[0] = Math.min(r[0], q[0]); r[1] = Math.min(r[1], q[1]); r[2] = Math.max(r[2], q[0]); r[3] = Math.max(r[3], q[1]); }); return r; }
    out.sort(function (a, b) { return b.a - a.a; });
    // a drawing frame is not a part: skip a rectangle that has another large contour with openings inside it is too fine a guess, so the visitor confirms the result
    var O = out[0], inn = out.slice(1).filter(function (o) { return o.b[0] >= O.b[0] - eps && o.b[1] >= O.b[1] - eps && o.b[2] <= O.b[2] + eps && o.b[3] <= O.b[3] + eps; });
    inn = inn.filter(function (o) { return !inn.some(function (q) { return q !== o && q.a > o.a && q.b[0] <= o.b[0] && q.b[1] <= o.b[1] && q.b[2] >= o.b[2] && q.b[3] >= o.b[3]; }); });
    return { w: (O.b[2] - O.b[0]) * u, h: (O.b[3] - O.b[1]) * u, cut: O.l + inn.reduce(function (s, o) { return s + o.l; }, 0), n: inn.length + 1, area: O.a - inn.reduce(function (s, o) { return s + o.a; }, 0), holes: inn.filter(function (o) { return o.circ; }).map(function (o) { return +(o.circ * 2 * u).toFixed(3); }) };
  }

  function open(file, o) {
    o = o || {}; var n = (file.name || '').toLowerCase(), ty = file.type || '';
    if (/\.dwg$/.test(n)) { return Promise.reject(new Error('dwg')); }
    if (/\.(step|stp|iges|igs|sldprt|sldasm|slddrw|x_t|catpart|catdrawing|ipt|idw|prt|stl)$/.test(n)) { return Promise.reject(new Error('cad')); }
    if (file.size > 60 * 1048576) { return Promise.reject(new Error('big')); }
    if (/\.dxf$/.test(n)) { return file.text().then(openDxf); }
    if (/\.pdf$/.test(n) || ty === 'application/pdf') { return file.arrayBuffer().then(function (b) { return openPdf(b, o); }); }
    if (/^image\//.test(ty) || /\.(png|jpe?g|webp|bmp|gif)$/.test(n)) { return openImg(file, o); }
    return Promise.reject(new Error('type'));
  }

  // ---- meaning -------------------------------------------------------------------------------------------------------------------------------------------------
  var LAB = {
    mat: /^(?:RAW\s+)?(?:MATERIAL|MAT'?L|MATL|MATERIAU|WERKSTOFF|חומר(?:\s*גלם)?)(?![A-Za-z\u0590-\u05FF])\s*[:\-.]?\s*(.*)$/i, scale: /^(?:SCALE|קנ["״']?מ|קנה[ -]מידה)(?![A-Za-z\u0590-\u05FF])\s*[:\-]?\s*(.*)$/i, mass: /^(?:MASS|WEIGHT|WT|משקל)(?![A-Za-z\u0590-\u05FF])\s*[:\-.]?\s*(.*)$/i,
    num: /^(?:DWG|DRAWING|DRG|PART|מס['׳]?|מספר)\s*\.?\s*(?:NO|NUMBER|NUM|#|N°|שרטוט|חלק)(?![A-Za-z\u0590-\u05FF])\s*[.:]?\s*(.*)$/i, rev: /^(?:REV(?:ISION)?|מהדורה|גרסה)(?![A-Za-z\u0590-\u05FF])\s*[.:]?\s*(.*)$/i, title: /^(?:TITLE|DESCRIPTION|PART\s+NAME|NAME|שם(?:\s*החלק)?|תיאור)(?![A-Za-z\u0590-\u05FF])\s*[:.]?\s*(.*)$/i,
    fin: /^(?:FINISH|SURFACE\s+(?:TREATMENT|FINISH)|COATING|TREATMENT|PLATING|גימור|ציפוי|טיפול\s*שטח)(?![A-Za-z\u0590-\u05FF])\s*[:.]?\s*(.*)$/i, qty: /^(?:QTY|QUANTITY|כמות)(?![A-Za-z\u0590-\u05FF])\.?\s*[:.]?\s*(\d+)?/i
  };
  var KW = [
    ['anod3', 'coat', /HARD\s*(?:COAT\s*)?ANODI[SZ]|ANODI[SZ]\w*[^.\n]{0,40}TYPE\s*(?:III|3)|TYPE\s*(?:III|3)[^.\n]{0,30}ANODI|אנודייז\s*קשה|אילגון\s*קשה/i], ['anod2', 'coat', /ANODI[SZ]|MIL-(?:A|PRF)-8625|אנודייז|אילגון/i], ['chem', 'coat', /ALODIN|CHEM(?:ICAL)?\s*(?:FILM|CONVERSION)|CHROMATE\s*CONV|MIL-(?:C|DTL)-5541|SURTEC\s*650|אלודיין/i],
    ['passiv', 'coat', /PASSIVAT|A967|AMS\s*2700|QQ-P-35|פסיבציה/i], ['en', 'coat', /ELECTROLESS\s*NICKEL|\bENP?\b\s*PLAT|AMS\s*2404|MIL-C-26074|B733|ניקל\s*(?:כימי|ללא)/i], ['zinc', 'coat', /\bZINC\b(?!\s*ALLOY)|GALVANI|B633|אבץ/i], ['cad', 'coat', /CADMIUM|QQ-P-416|AMS\s*2400|קדמיום/i], ['crom', 'coat', /HARD\s*CHROM|CHROM(?:E|IUM)\s*PLAT|QQ-C-320|AMS\s*2460|AMS\s*2406|כרום\s*קשה/i],
    ['blk', 'coat', /BLACK\s*OXIDE|MIL-(?:C|DTL)-13924|BURNISH(?:ED)?\s*BLACK|השחרה|שחרור/i], ['phos', 'coat', /PHOSPHAT|MIL-(?:P|DTL)-16232|פוספט/i], ['powder', 'coat', /POWDER\s*COAT|צביעה\s*(?:אלקטרוסטטית|באבקה)/i], ['paint', 'coat', /\bPAINT|PRIMER|EPOXY\s*(?:COAT|PRIM)|MIL-PRF-(?:23377|85285|85582)|CARC\b|צבע|צביעה/i], ['pvd', 'coat', /\bPVD\b|\bTIN\s*COAT|\bDLC\b|\bCRN\b/i], ['epol', 'coat', /ELECTRO-?POLISH|אלקטרופוליש/i], ['hvof', 'coat', /HVOF|THERMAL\s*SPRAY|PLASMA\s*SPRAY|WC-?CO/i],
    ['carb', 'ht', /CARBURI[SZ]|CASE\s*HARDEN|CASE\s*DEPTH|קרבוריזציה|צמנטציה|חיסום/i], ['nitr', 'ht', /NITRID|NITROCARB|ניטרוד|חנקור/i], ['ind', 'ht', /INDUCTION|FLAME\s*HARDEN|אינדוקצי/i], ['qt', 'ht', /QUENCH|TEMPER(?:ED|ING)|\bQ\s*&\s*T\b|HARDEN\s*(?:AND|&|TO)|HEAT\s*TREAT|THROUGH\s*HARDEN|הקשיה|טיפול\s*תרמי|טיפול\s*חום/i], ['age', 'ht', /\bH(?:900|925|1025|1075|1100|1150)\b|SOLUTION\s*(?:TREAT|HEAT)|PRECIPITATION|AMS\s*2770|AMS-?H-?6088|AGE\s*HARDEN/i], ['sr', 'ht', /STRESS\s*REL|שחרור\s*מאמצים|הפגת\s*מאמצים/i],
    ['pt', 'ndt', /PENETRANT|\bFPI\b|\bLPI\b|E1417|נוזל\s*חודר/i], ['mt', 'ndt', /MAGNETIC\s*PARTICLE|\bMPI\b|E1444|חלקיקים\s*מגנטיים/i], ['ut', 'ndt', /ULTRASONIC\s*(?:INSP|TEST)|AMS-?(?:STD-)?263[01]/i], ['rt', 'ndt', /RADIOGRAPH|X-?RAY|E1742|רנטגן/i], ['leak', 'ndt', /LEAK\s*TEST|HELIUM|PRESSURE\s*TEST|PROOF\s*TEST|בדיקת\s*(?:דליפה|לחץ|אטימות)/i],
    ['fai', 'q', /FIRST\s*ARTICLE|AS\s*9102|\bFAI\b/i], ['edge', 'q', /BREAK\s*(?:ALL\s*)?(?:SHARP\s*)?(?:EDGES|CORNERS)|DEBURR|REMOVE\s*(?:ALL\s*)?BURRS|ISO\s*13715|SHARP\s*EDGES|שפות\s*חדות|הסר\s*גרדים|קצוות\s*חד/i], ['mark', 'q', /LASER\s*(?:MARK|ETCH|ENGRAV)|ENGRAV|MARK\s*(?:PART|PER|WITH)|MIL-STD-130|סימון|חריטת\s*מק/i], ['weld', 'q', /\bWELD(?:ED|ING|S)?\b|ISO\s*5817|AWS\s*D|ריתוך/i], ['insert', 'q', /HELI-?COIL|\bINSERTS?\b|NASM?\s*33537|MS\s*21209|קשיח/i], ['cert', 'q', /MATERIAL\s*CERT|CERT(?:IFICATE)?\s*OF\s*CONF|EN\s*10204|\bCOC\b|תעודת\s*(?:חומר|התאמה)/i]
  ];
  function f(x) { return parseFloat(x); }
  function rev(s) { return s.split('').reverse().join(''); }

  function parse(d) {
    var R = { items: [], title: {}, kw: [], ra: [], unit: d.unit || '', gen: null, datUse: {}, datDef: {}, src: d.pages.map(function (p) { return p.src; }), lines: 0, text: '' }, all = [];
    d.pages.forEach(function (p, pi) { p.lines.forEach(function (l) { l.p = pi; if (/[\u0590-\u05FF]/.test(l.s)) { l.alt = rev(l.s); } all.push(l); }); });
    R.lines = all.length; var T = all.map(function (l) { return l.s; }).join('\n'), TA = T + '\n' + all.filter(function (l) { return l.alt; }).map(function (l) { return l.alt; }).join('\n'); R.text = TA;
    // units and general tolerances
    if (/DIMENSIONS?\s*(?:ARE\s*)?(?:IN\s*)?(?:MM|MILLIM)|ALL\s*DIM\w*\s*(?:ARE\s*)?(?:IN\s*)?MM|UNITS?\s*:?\s*MM|\bMILLIMET|מ["״]מ|\bMMGS\b/i.test(TA)) { R.unit = 'mm'; }
    else if (/DIMENSIONS?\s*(?:ARE\s*)?IN\s*INCH|UNITS?\s*:?\s*IN(?:CH)?|\bINCHES\b/i.test(TA)) { R.unit = 'in'; }
    var g = /ISO\s*2768\s*[-–: ]*\s*([fmcvFMCV])\s*[-–]?\s*([HKLhkl])?\b/.exec(TA); if (g) { R.gen = { std: 'ISO 2768-' + g[1].toLowerCase() + (g[2] ? g[2].toUpperCase() : ''), k: g[1].toLowerCase(), geo: g[2] ? g[2].toUpperCase() : '' }; }
    else if (/ISO\s*22081/i.test(TA)) { R.gen = { std: 'ISO 22081', k: '' }; }
    var blk = {}, m, rx = /(?:^|[\s(])(?:(?:0|X)?\.)?((?:X|0){1,4})(?![\dX.])\s*[:=]?\s*±\s*(\.?\d+(?:\.\d+)?)/gmi; while ((m = rx.exec(TA))) { if (/X/.test(m[1]) || /\./.test(m[0].slice(0, 4))) { blk[m[1].length] = f(m[2]); } }
    rx = /\bX\s*[:=]?\s*±\s*(\d*\.?\d+)/g; if ((m = rx.exec(TA))) { blk[0] = f(m[1]); }
    if (Object.keys(blk).length && !(R.gen && R.gen.k)) { R.gen = { std: '', dec: blk }; }
    if (!R.gen && (m = /(?:UNLESS\s*OTHERWISE|GENERAL\s*TOL|TOLERANCES?|סובלנות\s*כללית)[^±]{0,80}±\s*(\d*\.?\d+)/i.exec(TA.replace(/\n/g, ' ')))) { R.gen = { std: '', all: f(m[1]) }; }
    if (!R.unit) { var three = (T.match(/(?:^|\s)\d?\.\d{3}\b/gm) || []).length; R.unit = three > 6 && !/\bM\d/.test(T) ? 'in' : 'mm'; R.unitGuess = true; }
    var K = R.unit === 'in' ? 25.4 : 1;

    // title block: a label, and the value after it, beside it or under it
    var titleBox = {};
    all.forEach(function (l) {
      Object.keys(LAB).forEach(function (k) {
        var t = LAB[k].exec(l.s) || (l.alt && LAB[k].exec(l.alt)); if (!t) { return; }
        (titleBox[l.p] = titleBox[l.p] || []).push(l);
        if (R.title[k]) { return; }
        var v = (t[1] || '').trim();
        if (!v || /^[:\-.]+$/.test(v)) {
          var c = all.filter(function (q) { return q !== l && q.p === l.p && q.ang === l.ang && !Object.keys(LAB).some(function (z) { return LAB[z].test(q.s); }) && ((Math.abs(q.v - l.v) < l.fs * 1.2 && q.u >= l.u2 - l.fs && q.u - l.u2 < l.fs * 14) || (q.v > l.v && q.v - l.v < Math.max(l.fs, q.fs) * 3.2 && q.u < l.u2 + l.fs * 8 && q.u2 > l.u - l.fs)); });
          c.sort(function (a, b) { return (Math.abs(a.v - l.v) + Math.abs(a.u - l.u) * 0.25) - (Math.abs(b.v - l.v) + Math.abs(b.u - l.u) * 0.25); }); v = c.length ? c[0].s : '';
          if (c.length) { c[0].tb = 1; }
        }
        if (v && !/^[:\-.]*$/.test(v)) { R.title[k] = v; R.title[k + 'At'] = { p: l.p, x: l.x, y: l.y }; }
      });
    });
    if (!R.title.qty) { var qh = /(?:^|\n)\s*(\d{1,6})\s*:?\s*כמות|כמות\s*:?\s*(\d{1,6})/.exec(T); if (qh) { R.title.qty = qh[1] || qh[2]; } }
    if (R.title.mass) { var ms = /(\d+(?:\.\d+)?)\s*(KG|G|LBS?|GRAMS?|ק["״]ג|גרם)?/i.exec(R.title.mass); if (ms) { var mu = (ms[2] || 'KG').toUpperCase(); R.mass = f(ms[1]) * (/^LB/.test(mu) ? 0.45359 : /^G|גרם/.test(mu) ? 0.001 : 1); } }
    if (/THIRD\s*ANGLE/i.test(TA)) { R.proj = 3; } else if (/FIRST\s*ANGLE/i.test(TA)) { R.proj = 1; }
    // the area of the title block: numbers inside it are not dimensions
    var zones = {}; Object.keys(titleBox).forEach(function (p) { var L = titleBox[p], P = d.pages[p]; if (L.length < 2 || d.kind === 'dxf') { return; } L = L.filter(function (l) { return l.y > P.h * 0.5; }); if (L.length < 2) { return; } var x0 = Math.min.apply(0, L.map(function (l) { return l.x - (l.u2 - l.u) / 2; })), y0 = Math.min.apply(0, L.map(function (l) { return l.y; })); zones[p] = [x0 - 14, y0 - 14]; });
    function edge(l) { var P = d.pages[l.p]; return l.x < P.w * 0.035 || l.x > P.w * 0.965 || l.y < P.h * 0.035 || l.y > P.h * 0.965; }
    function inTitle(l) { var z = zones[l.p]; return l.tb || (z && l.x > z[0] && l.y > z[1]); }

    // notes: heat treatment, coatings, inspection
    var seen = {};
    all.forEach(function (l) { [l.s, l.alt].forEach(function (s) { if (!s || s.length < 3) { return; } KW.forEach(function (k) { if (k[2].test(s)) { if (k[0] === 'anod2' && seen.anod3) { return; } if (k[0] === 'qt' && (seen.carb || seen.nitr || seen.ind)) { return; } if (!seen[k[0]]) { seen[k[0]] = 1; R.kw.push({ id: k[0], k: k[1], q: s.slice(0, 140), p: l.p, x: l.x, y: l.y, w: l.u2 - l.u, ang: l.ang }); } } }); }); });
    var hr = /(?:HRC|RC|ROCKWELL\s*C)\s*(\d{2})(?:\s*(?:-|TO|÷|\/)\s*(\d{2}))?|(\d{2})\s*(?:(?:-|TO|÷|\/)\s*(\d{2})\s*)?(?:HRC|\bRC\b)/i.exec(T); if (hr) { R.hrc = [f(hr[1] || hr[3]), f(hr[2] || hr[4] || hr[1] || hr[3])]; }
    var hb = /(\d{3})\s*(?:-\s*(\d{3})\s*)?(?:HBW?|HB)\b|HB\s*(\d{3})/i.exec(T); if (hb) { R.hb = f(hb[1] || hb[3]); }

    // characteristics
    var used = [];
    function add(l, o) { if (!l.ang && l.u2 > l.u) { l.x = (l.u + l.u2) / 2; } o.p = l.p; o.x = l.x; o.y = l.y; o.w = Math.max(18, l.u2 - l.u); o.fs = l.fs; o.ang = l.ang; o.q = l.q || l.s; o.conf = l.conf; R.items.push(o); l.used = 1; }
    function near(l, right, dv) { return all.filter(function (q) { return q !== l && !q.used && q.p === l.p && q.ang === l.ang && q.u >= l.u2 - l.fs * 1.3 && q.u > l.u + l.fs * 0.5 && q.u - l.u2 < right && Math.abs(q.v - l.v) < dv; }); }
    if (R.unit === 'in') { all.forEach(function (l) { if (l.conf < 100) { l.s = l.s.replace(/^(\d+\s*[xX]\s*)?0(\d{1,3})(?=\s*[xX]\s*45|$)/, '$1.0$2'); } }); }
    // 1. geometric tolerances
    all.forEach(function (l) {
      if (l.used || l.whole === 1 && l.dim) { return; }
      var i = l.s.split('').findIndex(function (c) { return SYM.indexOf(c) >= 0; }); if (i < 0) { return; }
      var sy = l.s[i], rest = l.s.slice(i + 1).trim();
      if (!/\d/.test(rest)) { var r = near(l, l.fs * 3.5, l.fs * 0.6).sort(function (a, b) { return a.u - b.u; })[0]; if (r && /\d/.test(r.s)) { rest = r.s; r.used = 1; l.q = l.s + ' ' + r.s; l.u2 = r.u2; } }
      var t = /(S?Ø)?\s*(\d*\.\d+|\d+)\s*([ⓂⓁⓅⓈ]|\((?:M|L|P)\))?/.exec(rest); if (!t) { return; }
      var dt = rest.slice(t.index + t[0].length).replace(/[|\s\-ⓂⓁⓅⓈ]/g, ''), dat = dt.match(/[A-Z]/g) || [];
      if (!dat.length) { near(l, l.fs * 9, l.fs * 0.5).sort(function (a, b) { return a.u - b.u; }).forEach(function (q) { if (/^[A-Z](?:\s*[-|]?\s*[A-Z]){0,2}\s*[ⓂⓁ]?$/.test(q.s)) { dat = dat.concat(q.s.match(/[A-Z]/g)); q.used = 1; l.u2 = q.u2; } }); }
      dat.forEach(function (c) { R.datUse[c] = 1; }); add(l, { t: 'geo', sym: sy, v: f(t[2]) * K, dia: !!t[1], mod: t[3] || '', dat: dat.slice(0, 3), n: 1 });
    });
    // geometric tolerance whose symbol could not be read: a small number with datum letters beside it
    all.forEach(function (l) {
      if (l.used || inTitle(l)) { return; } var t = /^\|?\s*(Ø)?\s*(0?\.\d{1,4})\s*([ⓂⓁ])?\s*((?:[|\s]*[A-Z]){0,3})\s*\|?$/.exec(l.s); if (!t) { return; }
      var dat = (t[4].match(/[A-Z]/g) || []); if (!dat.length) { near(l, l.fs * 4, l.fs * 0.45).sort(function (a, b) { return a.u - b.u; }).forEach(function (q) { if (/^[A-Z](?:\s*[-|]?\s*[A-Z]){0,2}$/.test(q.s)) { dat = dat.concat(q.s.match(/[A-Z]/g)); q.used = 1; l.u2 = q.u2; l.q = (l.q || l.s) + ' ' + q.s; } }); }
      if (dat.length || f(t[2]) * K <= 0.25 && f(t[2]) > 0 && !stack(l)) { dat.forEach(function (c) { R.datUse[c] = 1; }); add(l, { t: 'geo', sym: '?', v: f(t[2]) * K, dia: !!t[1], mod: t[3] || '', dat: dat, n: 1 }); }
    });
    function stack(l) { return all.some(function (q) { return q !== l && q.p === l.p && q.ang === l.ang && Math.abs(q.v - l.v) < l.fs * 2 && l.u - q.u2 < l.fs * (l.conf < 100 ? 2.6 : 1.2) && l.u - q.u2 > -l.fs && /^\d*\s*[xX]?\s*[ØR]?\d/.test(q.s) && q.fs >= l.fs * 0.9; }); }
    // 2. roughness
    all.forEach(function (l) {
      if (l.used && !/Ra/.test(l.s)) { return; } var r2 = /\bR([az])\s*[≤<]?\s*(\d*\.?\d+)(?:\s*(?:µ|μ|u)?\s*(IN|M)?)?/i, t = r2.exec(l.s), nn = /(?:^|[^A-Z0-9])N(1[0-2]|[1-9])(?=$|[^0-9A-Z])/.exec(l.s), v = null, q = null;
      if (t && /^R[aAzZ]/.test(t[0])) { v = f(t[2]); if (/[zZ]/.test(t[1])) { q = 'Rz'; } if (v > 25 || /IN/i.test(t[3] || '') || (R.unit === 'in' && v >= 8)) { v = v * 0.0254; } } else if (nn && !inTitle(l) && l.s.length < 8) { v = 0.025 * Math.pow(2, +nn[1] - 1); } else if (R.unit === 'in' && /^(?:8|16|32|63|125|250|500)$/.test(l.s) && !inTitle(l) && !edge(l)) { v = +l.s * 0.0254; } else if ((t = /[√]\s*(\d*\.?\d+)|(\d*\.?\d+)\s*[√]/.exec(l.s))) { v = f(t[1] || t[2]); if (v > 25) { v *= 0.0254; } }
      if (v > 0 && v <= 50) { add(l, { t: 'ra', v: +v.toPrecision(3), rz: q === 'Rz', n: 1, gen: inTitle(l) || /UNLESS|ALL\s*(?:OVER|SURF)|GENERAL|כללי/i.test(l.s) }); }
    });
    // 3. threads, then sizes
    all.forEach(function (l) {
      if (l.used && !/\bM\d/.test(l.s)) { return; }
      var s = l.s, n = 1, t = /^(?:\(?(\d{1,3})\)?\s*(?:x|X|HOLES?|PLCS?|OFF)\s*)/.exec(s); if (t && !/^\d+\s*x\s*\d+\s*°/i.test(s)) { n = +t[1]; }
      var nh = /(\d{1,3})\s*(?:HOLES?|PLACES|PLCS?|חורים|מקומות)\b/i.exec(s); if (nh) { n = +nh[1]; }
      var dp = /(?:↧|DEPTH|DP\.?|עומק)\s*(\d*\.?\d+)|(\d+(?:\.\d+)?)\s*(?:DEEP|DP\b|MIN\s*DEPTH|עומק)/i.exec(s), dep = dp ? f(dp[1] || dp[2]) * K : null, thru = /THRU|THROUGH|עובר/i.test(s);
      var a = /(?:^|[^A-Z0-9.])M\s?(\d{1,3}(?:\.\d)?)(?:\s*[xX]\s*(\d(?:\.\d+)?))?(?![\d.])(?:\s*[xX]\s*(\d+(?:\.\d+)?))?(?:\s*-?\s*(\d[gGhH](?:\d[gGhH])?))?/.exec(s);
      if (a && f(a[1]) >= 1 && f(a[1]) <= 150 && !/MIL|ASME|ASTM|AMS|ISO/.test(s.slice(0, a.index + 1))) {
        var pr = f(a[2]), D = f(a[1]); if (a[2] && pr > 6.5) { dep = dep || pr; pr = NaN; } if (a[3]) { dep = dep || f(a[3]); }
        add(l, { t: 'thr', std: 'M', d: D, pitch: isFinite(pr) ? pr : null, cls: a[4] || '', n: n, dep: dep, thru: thru, int: a[4] ? /H/.test(a[4]) : null }); return;
      }
      a = /(\d{1,2}\s\d{1,2}\/\d{1,2}|\d{1,2}\/\d{1,2}|#\d{1,2}|\d?\.\d{2,4}|\b\d{1,2})\s*-\s*(\d{1,2})\s*(UNC|UNF|UNEF|UNJF|UNJC|UNS|UN|NPTF?|ACME)\b(?:\s*-?\s*([123][AB]))?/i.exec(s);
      if (a) { var nd = a[1], dv = nd[0] === '#' || (/^\d{1,2}$/.test(nd) && +nd >= 2 && /UN/i.test(a[3]) && +a[2] >= 20) ? 0.06 + 0.013 * parseInt(nd.replace('#', ''), 10) : nd.split(' ').reduce(function (z, q) { var y = q.split('/'); return z + (y[1] ? +y[0] / +y[1] : +q); }, 0); add(l, { t: 'thr', std: a[3].toUpperCase(), name: nd + '-' + a[2] + ' ' + a[3].toUpperCase(), d: +(dv * 25.4).toFixed(3), pitch: +(25.4 / +a[2]).toFixed(3), cls: a[4] || '', n: n, dep: dep, thru: thru, int: a[4] ? /B/.test(a[4].toUpperCase()) : null }); return; }
      a = /(?:^|\s)(G|Rp|Rc|R)\s?(\d\s\d\/\d|\d{1,2}\/\d{1,2}|[1-4])(?:\s*([AB]))?(?=$|\s)/.exec(s); if (a && (/\//.test(a[2]) || a[1] === 'G') && !inTitle(l)) { add(l, { t: 'thr', std: a[1], name: a[1] + a[2], d: null, pitch: null, cls: a[3] || '', n: n, dep: dep, thru: thru, int: null }); return; }
      if (l.used || inTitle(l)) { return; }
      size(l, s, n, dep, thru);
    });
    function tol(o, s) {
      var t; if ((t = /±\s*(\d*\.?\d+)/.exec(s))) { o.up = f(t[1]) * K; o.lo = -f(t[1]) * K; return true; }
      if ((t = /([+-])\s*(\d*\.?\d+)\s*[\/ ]?\s*([+-])\s*(\d*\.?\d+)/.exec(s))) { o.up = f(t[1] + t[2]) * K; o.lo = f(t[3] + t[4]) * K; }
      else if ((t = /([+-])\s*(\d*\.?\d+)\s*[\/ ]\s*0(?![.\d])/.exec(s)) || (t = /(?:^|[\s\/])0\s*[\/ ]?\s*([+-])\s*(\d*\.?\d+)/.exec(s))) { var v = f(t[1] + t[2]) * K; o.up = Math.max(v, 0); o.lo = Math.min(v, 0); }
      if (o.up != null && o.lo > o.up) { var z = o.up; o.up = o.lo; o.lo = z; } return o.up != null;
    }
    function size(l, s, n, dep, thru) {
      if (/^[±+\-]/.test(s) || /^0?\.?[X]{1,4}\b|\.[X]{2,4}\b/.test(s) || /TOLERANCE/i.test(s) || /^\d{1,2}\.$/.test(s) || /[A-Za-z]{4,}/.test(s.replace(/THRU|THROUGH|DEEP|DEPTH|HOLES?|PLACES|PLCS?|EQ\.?\s*SP\w*|TYP|MAX|MIN|REF|DRILL|REAM|BORE|CBORE|CSK|C'?BORE|C'?SINK|NEAR|SIDE|FAR|BOTH|SIDES/gi, ''))) { return; }
      if (/\d\s*[:\/]\s*\d{1,2}\s*[:\/.]\s*\d|\d{5,}|^\d+\s*:\s*\d+$|^\d+\s*\/\s*\d+$/.test(s)) { return; }
      var t, o;
      if ((t = /(\d*\.?\d+)\s*x\s*45\s*°|^\s*(?:\d+\s*x\s*)?C\s?(\d*\.?\d+)$/i.exec(s))) { add(l, { t: 'dim', k: 'chf', d: f(t[1] || t[2]) * K, n: n }); return; }
      if ((t = /(\d+(?:\.\d+)?)\s*°/.exec(s)) && !/Ø/.test(s)) { o = { t: 'dim', k: 'ang', d: f(t[1]), n: n }; var ta = /±\s*(\d*\.?\d+)/.exec(s); if (ta) { o.up = f(ta[1]); o.lo = -o.up; } add(l, o); return; }
      var body = s.replace(/^\(?\d{1,3}\)?\s*[xX]\s*(?=\S)/, '');
      var rx2 = new RegExp('(\\()?\\s*(S?Ø|SR|R|□)?\\s*(' + NUM + ')\\s*(?:([A-HJKMNPR-Z]{1,2}|[a-hjkmnpr-z]{1,2})(\\d{1,2})(?![\\d.]))?'), q = rx2.exec(body); if (!q) { return; }
      var bare = !q[2] && !q[4] && !/[±+]|\s-\s?\d*\.\d/.test(body), val = f(q[3]); if (!(val > 0)) { return; }
      if (bare && !new RegExp('^\\(?\\s*' + NUM + '\\s*\\)?\\s*(?:TYP\\.?|REF\\.?|MAX\\.?|MIN\\.?|THRU)?$', 'i').test(body)) { return; }
      if (bare && edge(l) && val < 13 && val % 1 === 0) { return; }   /* zone numbers in the border */
      o = { t: 'dim', k: /Ø/.test(q[2] || '') ? 'dia' : /R/.test(q[2] || '') ? 'rad' : 'len', d: +(val * K).toFixed(4), n: n, dep: dep, thru: thru, ref: !!q[1] && /\)/.test(body) || /\bREF\b/i.test(body) };
      if (q[4] && +q[5] <= 18) { o.fit = q[4] + q[5]; }
      if (/^[A-Z]/.test(o.fit || '')) { o.hole = true; } else if (o.fit) { o.hole = false; }
      if (thru || dep || /HOLE|DRILL|REAM|BORE|⌴|⌵/i.test(s)) { o.hole = true; }
      if (!tol(o, body.slice(q.index + q[0].length))) {
        // tolerance written beside the size, one above the other
        var c = all.filter(function (z) { return z !== l && !z.used && z.p === l.p && z.ang === l.ang && z.u >= l.u2 - l.fs * 0.5 && z.u - l.u2 < l.fs * 1.4 && Math.abs(z.v - l.v) < l.fs * 1.6 && /^[+\-±]?\s*\d*\.?\d+$/.test(z.s) && z.fs <= l.fs * 1.1; }).sort(function (a, b) { return a.v - b.v; });
        if (c.length >= 2 && c.some(function (z) { return /^[+-]/.test(z.s); })) { var a = f(c[0].s.replace(/\s/g, '')) * K, b = f(c[1].s.replace(/\s/g, '')) * K; o.up = Math.max(a, b); o.lo = Math.min(a, b); c[0].used = c[1].used = 1; l.q = l.s + ' ' + c[0].s + '/' + c[1].s; }
        else if (c.length === 1 && /^±/.test(c[0].s)) { o.up = f(c[0].s.slice(1)) * K; o.lo = -o.up; c[0].used = 1; l.q = l.s + ' ' + c[0].s; }
        else if (l.conf < 100 && !o.fit && (c = all.filter(function (z) { return z !== l && !z.used && z.p === l.p && z.ang === l.ang && Math.abs(z.v - l.v) < l.fs * 0.5 && z.u >= l.u2 - l.fs * 0.3 && z.u - l.u2 < l.fs * 2.6 && /^0?\.\d{1,4}$/.test(z.s) && f(z.s) < val * 0.03; })).length === 1) { o.up = f(c[0].s) * K; o.lo = -o.up; c[0].used = 1; l.q = l.s + ' ±' + c[0].s; l.conf = Math.min(l.conf, 50); }   /* OCR lost the plus-minus sign */
        else if (!o.fit) {   /* two limits, one above the other */
          var z = all.filter(function (y) { return y !== l && !y.used && y.p === l.p && y.ang === l.ang && Math.abs(y.fs - l.fs) < l.fs * 0.2 && y.v > l.v && y.v - l.v < l.fs * 1.7 && Math.abs(y.u2 - l.u2) < l.fs * 1.2 && /^Ø?\s*\d*\.\d+$/.test(y.s); })[0];
          if (z) { var v2 = f(z.s.replace(/Ø\s*/, '')) * K, df = Math.abs(v2 - o.d); if (df > 0 && df < Math.max(0.6, o.d * 0.02)) { var hi = Math.max(v2, o.d), lw = Math.min(v2, o.d), nom = +((hi + lw) / 2).toFixed(4); if (/Ø/.test(z.s)) { o.k = 'dia'; } o.lim = [lw, hi]; o.d = nom; o.up = hi - nom; o.lo = lw - nom; z.used = 1; l.q = l.s + ' / ' + z.s; } }
        }
      }
      if (/MAX/i.test(body) || /MIN/i.test(body)) { o.one = /MAX/i.test(body) ? 'max' : 'min'; }
      if (d.kind !== 'dxf' && bare && o.up == null && l.conf < 60) { return; }
      add(l, o);
    }
    all.forEach(function (l) { if (!l.used && l.conf > 85 && !inTitle(l) && /^-?\s*[A-HJ-NPR-Z]\s*-?$/.test(l.s)) { var P = d.pages[l.p]; if (l.x > P.w * 0.04 && l.x < P.w * 0.96 && l.y > P.h * 0.04 && l.y < P.h * 0.96) { R.datDef[l.s.replace(/[^A-Z]/g, '')] = 1; } } });
    // OCR sometimes reads the plus-minus sign as a 4: 20±0.1 becomes 2040.1, far above every other size
    var top = R.items.filter(function (o) { return o.t === 'dim' && o.k !== 'ang' && !/^\d+40\.\d+$/.test(o.q); }).reduce(function (a, o) { return Math.max(a, o.d); }, 0);
    R.items.forEach(function (o) { var z = o.conf < 100 && o.t === 'dim' && o.up == null && /^Ø?(\d+)4(0\.\d+)$/.exec(o.q); if (z && o.d > 1.8 * top) { o.d = f(z[1]) * K; o.up = f(z[2]) * K; o.lo = -o.up; o.conf = 40; } });
    // reading order: page, then rows from the top, right to left is not used on drawings
    R.items.sort(function (a, b) { return a.p - b.p || Math.round(a.y / 90) - Math.round(b.y / 90) || a.x - b.x; });
    R.items.forEach(function (o, i) { o.id = i + 1; o.on = true; if (o.t === 'geo' && o.dat.length === 2 && all.some(function (l) { return l.p === o.p && Math.abs(l.y - o.y) < l.fs && l.x > o.x && l.x - o.x < l.fs * 12 && /^[A-Z]\s*-\s*[A-Z]$/.test(l.s); })) { o.com = true; } });
    R.geo = d.geo || null; R.K = K; return R;
  }
  window.MHDraw = { open: open, parse: parse, _: { dxf: openDxf, norm: norm, lines: toLines, clean: clean } };
})();
