/* METAL HUB · opening animation of the installed app only.
   Loaded from the head of index.html and en/index.html only when the page runs as an installed app
   (display-mode: standalone, or navigator.standalone on iPhone) and the animation has not run yet in this launch (sessionStorage).
   A raw steel bar end is faced on a lathe, chips curl off, the logo appears in the metal, the coin turns to the viewer
   and the name breaks out on both sides, as in the site header: METAL ◉ HUB. About 4 s; a tap skips it;
   with reduced motion it shows the end frame for a moment. Canvas 2D, no libraries. */
function mhSplash() {
/* METAL HUB splash: a raw steel bar end is faced on a lathe, chips curl off, and the logo appears in the metal;
   the coin turns to the viewer and the name breaks out on both sides, as in the site header: METAL ◉ HUB.
   About 4 s; a tap skips it; with reduced motion it shows the end frame for a moment. Canvas 2D, no libraries. */
(function () {
  'use strict';
  var css = document.createElement('style');
  css.textContent = '#mh-splash{position:fixed;inset:0;z-index:2147483647;background:radial-gradient(ellipse at 50% 45%,#161d27 0%,#0d1117 70%);transition:opacity .45s ease}#mh-splash canvas{display:block;width:100%;height:100%}#mh-splash.out{opacity:0;pointer-events:none}';
  document.head.appendChild(css);
  var root = document.createElement('div'); root.id = 'mh-splash'; root.setAttribute('aria-hidden', 'true');
  var cv = document.createElement('canvas'); root.appendChild(cv);
  // outside <body>: some pages rebuild their body after loading, which would remove the splash with it
  document.documentElement.appendChild(root);
  var ctx = cv.getContext('2d');
  var logo = new Image(); logo.src = '/favicon-512.png';
  var LANG = (document.documentElement.lang || 'he').slice(0, 2) === 'en' ? 'en' : 'he', TAG = { he: 'הנדסת מכונות · חומרים · תהליכי ייצור', en: 'Mechanical engineering · Materials · Manufacturing' };
  var W, H, DPR, t0, raf, chips = [], sparks = [], done = false, onEnd = null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function size() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = cv.clientWidth || window.innerWidth; H = cv.clientHeight || window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  }
  window.addEventListener('resize', size);

  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  var ease = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var out3 = function (x) { return 1 - Math.pow(1 - x, 3); };
  var back = function (x) { var c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

  // ---- timeline (ms) -------------------------------------------------------------------------------------------------------------
  var T = { in: 350, cutA: 350, cutB: 1950, turnA: 1950, turnB: 2650, burst: 2650, wordsB: 3300, tagA: 3150, tagB: 3700, end: 4300 };

  // ---- the faced bar end, the logo, the tool ---------------------------------------------------------------------------------------------
  function stock(r, alpha) {
    // raw steel end face with turning marks
    if (r < 1.5) return;
    var g = ctx.createRadialGradient(-r * .25, -r * .3, r * .05, 0, 0, r);
    g.addColorStop(0, '#d5dbe1'); g.addColorStop(.55, '#9aa3ad'); g.addColorStop(1, '#6c757d');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.rotate(alpha * .15);
    ctx.lineWidth = 1;
    for (var k = 4; k < r; k += 3.2) { ctx.strokeStyle = 'rgba(255,255,255,' + (0.05 + 0.06 * Math.sin(k * 1.7)) + ')'; ctx.beginPath(); ctx.arc(0, 0, k, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 0, r - .8, Math.PI * 1.05, Math.PI * 1.75); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.arc(0, 0, r - .8, Math.PI * .05, Math.PI * .8); ctx.stroke();
  }
  function rim(R, tilt, depth, gold) {
    // the cylindrical edge of the coin, seen below the face when tilted: raw steel first, gold once the face is cut
    var d = depth * Math.sin(tilt), cy = Math.cos(tilt);
    if (d < .5) return;
    var band = function () { ctx.beginPath(); ctx.ellipse(0, d, R, R * cy, 0, 0, Math.PI); ctx.lineTo(-R, 0); ctx.ellipse(0, 0, R, R * cy, 0, Math.PI, 0, true); ctx.closePath(); };
    var st = ctx.createLinearGradient(-R, 0, R, 0);
    st.addColorStop(0, '#4b5258'); st.addColorStop(.35, '#aab3bc'); st.addColorStop(.5, '#e9edf1'); st.addColorStop(.7, '#8e979f'); st.addColorStop(1, '#3d4348');
    ctx.fillStyle = st; band(); ctx.fill();
    var g = ctx.createLinearGradient(-R, 0, R, 0);
    g.addColorStop(0, '#7a6510'); g.addColorStop(.35, '#e8c931'); g.addColorStop(.5, '#fff1a6'); g.addColorStop(.7, '#c9a81c'); g.addColorStop(1, '#5c4b08');
    ctx.save(); ctx.globalAlpha *= gold; ctx.fillStyle = g; band(); ctx.fill(); ctx.restore();
    // knurl on the edge
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, d, R, R * cy, 0, 0, Math.PI); ctx.lineTo(-R, 0); ctx.ellipse(0, 0, R, R * cy, 0, Math.PI, 0, true); ctx.closePath(); ctx.clip();
    ctx.strokeStyle = 'rgba(60,45,0,.35)'; ctx.lineWidth = 1;
    for (var a = 0; a < Math.PI; a += Math.PI / 60) { var x = Math.cos(a) * R, y = Math.sin(a) * R * cy; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + d); ctx.stroke(); }
    ctx.restore();
  }
  function tool(x, y, s) {
    // a turning insert in its holder, coming from the right
    ctx.save(); ctx.translate(x, y);
    var hg = ctx.createLinearGradient(0, -14 * s, 0, 14 * s); hg.addColorStop(0, '#495057'); hg.addColorStop(.5, '#343a40'); hg.addColorStop(1, '#212529');
    ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(10 * s, -12 * s); ctx.lineTo(160 * s, -12 * s); ctx.lineTo(160 * s, 14 * s); ctx.lineTo(16 * s, 14 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9a227'; ctx.strokeStyle = '#6b5410'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(22 * s, -12 * s); ctx.lineTo(28 * s, 4 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#212529'; ctx.beginPath(); ctx.arc(18 * s, -3 * s, 2.6 * s, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // ---- chips: short helical curls, heat-tinted, thrown off the cutting edge -------------------------------------------------------------
  var TINTS = ['#c0c7ce', '#d9b45a', '#b7864a', '#7d8fd6', '#9aa3ad', '#e0c27a'];
  function addChip(x, y, s) {
    var a = -Math.PI / 2 + (Math.random() - .3) * 1.6;
    var v = (240 + Math.random() * 320) * s;
    chips.push({ x: x, y: y, vx: Math.cos(a) * v * .8 + 60 * s, vy: Math.sin(a) * v, r: (2.2 + Math.random() * 3.2) * s, turns: 1.6 + Math.random() * 2.2,
      rot: Math.random() * 6.28, w: (Math.random() - .5) * 26, life: 1, decay: .75 + Math.random() * .6, c: TINTS[(Math.random() * TINTS.length) | 0], st: (Math.random() - .5) * 1.4 });
  }
  function drawChip(c) {
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.globalAlpha = clamp(c.life * 1.4, 0, 1);
    ctx.strokeStyle = c.c; ctx.lineWidth = Math.max(1, c.r * .45); ctx.lineCap = 'round'; ctx.beginPath();
    var n = 26;
    for (var i = 0; i <= n; i++) { var u = i / n, a = u * c.turns * Math.PI * 2, rr = c.r * (1 - .25 * u); var px = Math.cos(a) * rr + u * c.r * 3 * c.st, py = Math.sin(a) * rr * .55 + u * c.r * 2.2; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
    ctx.stroke(); ctx.restore();
  }
  function addSpark(x, y, s, big) {
    var a = Math.random() * Math.PI * 2, v = (big ? 260 + Math.random() * 520 : 120 + Math.random() * 260) * s;
    sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (big ? 0 : 120 * s), life: 1, decay: 1.4 + Math.random() * 1.2, c: Math.random() < .5 ? '#fde047' : '#ffa657' });
  }

  // ---- one frame -------------------------------------------------------------------------------------------------------------------
  var alpha = 0, last = 0, landFrom = null, acc = 0;
  function frame(now) {
    if (!t0) { t0 = now; last = now; acc = 0; }
    // the clock counts drawn frames (at most 50 ms each), not wall time: when the page is busy loading
    // (the smart search parses about 2 MB of data), the animation waits instead of skipping the raw bar and the cut
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    acc += dt * 1000;
    var t = acc;
    if (reduce) t = T.end - 600;
    // the size is checked every frame: on some pages the first measure comes before the layout settles (a 300 × 150 canvas)
    if (cv.clientWidth !== W || cv.clientHeight !== H) size();
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.direction = 'ltr'; ctx.textAlign = 'left'; // the page is RTL; the name is laid out left to right
    var s = clamp(Math.min(W, H) / 700, .55, 1.4);
    var cx = W / 2, cy = H / 2 - 10 * s;

    // coin size and pose
    var R0 = 120 * s * (W < 520 ? 1.3 : 1), Rend = 46 * s;
    var turn = ease(seg(t, T.turnA, T.turnB));
    var shrink = ease(seg(t, T.burst, T.wordsB));
    var R = R0 + (Rend - R0) * shrink;
    var tilt = (1.0 - 1.0 * turn);               // rad: 57° while cutting, face-on at the end
    var depth = 22 * s * (1 - .6 * shrink);
    var appear = out3(seg(t, 0, T.in));

    // spin: fast while cutting, then lands upright
    if (t < T.turnA) { alpha += dt * 16; landFrom = null; }
    else { if (landFrom === null) { landFrom = alpha; var k = Math.ceil(alpha / (Math.PI * 2)) + 1; landTo = k * Math.PI * 2; } alpha = landFrom + (landTo - landFrom) * out3(turn); }

    // where the tool is: the faced radius goes from the edge to the centre
    var cut = ease(seg(t, T.cutA, T.cutB));
    var rc = R0 * (1 - cut);

    // ---- names burst out (behind the coin) ----
    var wb = seg(t, T.burst, T.wordsB);
    var fs = 64 * s;
    ctx.font = '800 ' + fs + "px 'Segoe UI',system-ui,sans-serif";
    var wM = ctx.measureText('METAL').width, wH = ctx.measureText('HUB').width, gap = 16 * s;
    var total = wM + gap + 2 * Rend + gap + wH;
    var coinX = cx - total / 2 + wM + gap + Rend;
    var ccx = cx + (coinX - cx) * shrink;
    if (wb > 0) {
      var p = back(wb);
      var xM = ccx - R - gap - wM * (p - 1) - wM, xH = ccx + R + gap - wH + wH * p; // slide out from behind the coin's edges
      var a1 = clamp(wb * 3, 0, 1);
      ctx.textBaseline = 'middle';
      var clipSide = function (left) { ctx.beginPath(); if (left) ctx.rect(0, 0, ccx, H); else ctx.rect(ccx, 0, W - ccx, H); ctx.clip(); };
      // trails
      for (var tr = 3; tr >= 1; tr--) {
        ctx.globalAlpha = a1 * .12 * (1 - wb) * (4 - tr);
        ctx.save(); clipSide(true); ctx.fillStyle = '#58a6ff'; ctx.fillText('METAL', xM + tr * 22 * s * (1 - wb), cy); ctx.restore();
        ctx.save(); clipSide(false); ctx.fillStyle = '#ffa657'; ctx.fillText('HUB', xH - tr * 22 * s * (1 - wb), cy); ctx.restore();
      }
      ctx.globalAlpha = a1;
      var gM = ctx.createLinearGradient(0, cy - fs / 2, 0, cy + fs / 2); gM.addColorStop(0, '#a5d0ff'); gM.addColorStop(.55, '#58a6ff'); gM.addColorStop(1, '#2f6fbf');
      var gH = ctx.createLinearGradient(0, cy - fs / 2, 0, cy + fs / 2); gH.addColorStop(0, '#ffd0a0'); gH.addColorStop(.55, '#ffa657'); gH.addColorStop(1, '#c46a1c');
      ctx.save(); clipSide(true); ctx.fillStyle = gM; ctx.fillText('METAL', xM, cy); ctx.restore();
      ctx.save(); clipSide(false); ctx.fillStyle = gH; ctx.fillText('HUB', xH, cy); ctx.restore();
      // a light sweep across the letters
      var sw = seg(t, T.wordsB - 200, T.end - 300);
      if (sw > 0 && sw < 1) {
        ctx.save(); ctx.globalCompositeOperation = 'source-atop';
        var sx = cx - total / 2 + (total + 200 * s) * sw - 100 * s;
        var gs = ctx.createLinearGradient(sx - 60 * s, 0, sx + 60 * s, 0); gs.addColorStop(0, 'rgba(255,255,255,0)'); gs.addColorStop(.5, 'rgba(255,255,255,.75)'); gs.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gs; ctx.fillRect(cx - total, cy - fs, total * 2, fs * 2); ctx.restore();
      }
      ctx.globalAlpha = 1;
    }

    // ---- the coin ----
    ctx.save(); ctx.translate(ccx, cy); ctx.globalAlpha = appear; var sc = .85 + .15 * appear; ctx.scale(sc, sc);
    // shadow on the floor
    ctx.fillStyle = 'rgba(0,0,0,' + (.35 * (1 - shrink)).toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(0, R * Math.cos(tilt) + depth * Math.sin(tilt) + 14 * s, R * .9, R * .12 + 4, 0, 0, Math.PI * 2); ctx.fill();
    rim(R, tilt, depth, ease(seg(t, T.cutA + 300, T.turnB)));
    ctx.save(); ctx.scale(1, Math.cos(tilt)); ctx.rotate(alpha);
    // the logo only where the face is already cut: the ring outside the faced radius (nothing at the start, also while fading in)
    if (logo.complete && logo.naturalWidth && rc < R - .5) {
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); if (rc > .5) ctx.arc(0, 0, rc, 0, Math.PI * 2, true); ctx.clip('evenodd');
      ctx.drawImage(logo, -R, -R, 2 * R, 2 * R); ctx.restore();
    }
    // the raw stock still standing inside the faced radius
    if (rc > .5) stock(rc, alpha);
    ctx.restore();
    // face lighting while it turns to the viewer
    var gl = seg(t, T.turnA + 200, T.turnB + 250);
    if (gl > 0 && gl < 1) {
      ctx.save(); ctx.scale(1, Math.cos(tilt)); ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.clip();
      var gx = -R * 1.6 + R * 3.2 * gl, gg = ctx.createLinearGradient(gx - R * .4, -R, gx + R * .4, R);
      gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.5, 'rgba(255,255,255,.45)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gg; ctx.fillRect(-R, -R, 2 * R, 2 * R); ctx.restore();
    }
    ctx.restore();

    // ---- the tool and the chips while facing ----
    var toolIn = out3(seg(t, 150, T.cutA + 150)), toolOut = ease(seg(t, T.cutB, T.cutB + 450));
    if (toolOut < 1) {
      var tipX = ccx + rc * sc + (1 - toolIn) * 200 * s + toolOut * 260 * s, tipY = cy - 2 * s;
      ctx.globalAlpha = 1 - toolOut;
      tool(tipX, tipY, s);
      ctx.globalAlpha = 1;
      if (t > T.cutA && t < T.cutB) { var n = Math.random() < .5 ? 2 : 1; for (var i = 0; i < n; i++) addChip(tipX, tipY, s); if (Math.random() < .25) addSpark(tipX, tipY, s, false); }
    }
    // burst sparks when the name breaks out
    if (t > T.burst && t < T.burst + 120) for (var j = 0; j < 14; j++) addSpark(ccx, cy, s, true);

    // particles
    for (var q = chips.length - 1; q >= 0; q--) { var c = chips[q]; c.vy += 900 * s * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.w * dt; c.life -= c.decay * dt; if (c.life <= 0) chips.splice(q, 1); else drawChip(c); }
    for (var z = sparks.length - 1; z >= 0; z--) {
      var p2 = sparks[z]; p2.vy += 500 * s * dt; var x0 = p2.x, y0 = p2.y; p2.x += p2.vx * dt; p2.y += p2.vy * dt; p2.life -= p2.decay * dt;
      if (p2.life <= 0) { sparks.splice(z, 1); continue; }
      ctx.globalAlpha = p2.life; ctx.strokeStyle = p2.c; ctx.lineWidth = 1.6 * s; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(p2.x, p2.y); ctx.stroke(); ctx.globalAlpha = 1;
    }

    // ---- the line under the name ----
    var tg = seg(t, T.tagA, T.tagB);
    if (tg > 0) {
      ctx.globalAlpha = tg; ctx.fillStyle = '#aab4bf'; ctx.font = '500 ' + Math.max(12, Math.round(16 * s)) + "px 'Segoe UI',system-ui,sans-serif"; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.direction = LANG === 'he' ? 'rtl' : 'ltr';
      var ty = cy + Math.max(fs * .62, Rend) + 14 * s;
      ctx.fillText(TAG[LANG], cx, ty + 12 * s + (1 - out3(tg)) * 10 * s);
      // a thin yellow rule
      ctx.fillStyle = '#fde047'; var rw = 120 * s * out3(tg); ctx.fillRect(cx - rw / 2, ty, rw, 2 * s);
      ctx.textAlign = 'left'; ctx.direction = 'ltr'; ctx.globalAlpha = 1;
    }

    if (t >= T.end) { finish(); return; }
    raf = requestAnimationFrame(frame);
  }
  var landTo = 0;
  function finish() {
    if (done) return; done = true; cancelAnimationFrame(raf);
    root.classList.add('out');
    document.documentElement.classList.remove('mh-splash-on');
    setTimeout(function () { if (root.parentNode) root.parentNode.removeChild(root); if (onEnd) onEnd(); }, 460);
  }
  function start() {
    done = false; t0 = 0; alpha = 0; landFrom = null; chips = []; sparks = [];
    root.classList.remove('out'); size(); raf = requestAnimationFrame(frame);
  }
  root.addEventListener('pointerdown', finish);
  // start when the logo is in, or after 700 ms without it
  var go = false, begin = function () { if (!go) { go = true; start(); } };
  if (logo.complete && logo.naturalWidth) begin(); else { logo.onload = begin; logo.onerror = begin; setTimeout(begin, 700); }
})();
}
if (document.body) { mhSplash(); } else { document.addEventListener("DOMContentLoaded", mhSplash); }
