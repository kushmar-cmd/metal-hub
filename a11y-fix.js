/*! METAL HUB - accessibility fixes (a11y-fix.js): labels for form controls, landmarks, skip link, AI dialog semantics,
 *  contrast and target-size styles. Loaded on every page after a11y.js. Pure additions; safe to load twice. */
(function () {
  'use strict';
  if (window.__mhA11yFix) { return; } window.__mhA11yFix = true;
  var d = document, html = d.documentElement;
  var HE = (html.getAttribute('lang') || 'he').toLowerCase().indexOf('he') === 0;
  var TXT = HE ? { skip: '\u05d3\u05dc\u05d2 \u05dc\u05ea\u05d5\u05db\u05df \u05d4\u05e8\u05d0\u05e9\u05d9', aiTitle: '\u05db\u05e0\u05d9\u05e1\u05d4 \u05dc-AI', pwd: '\u05e1\u05d9\u05e1\u05de\u05d4' } : { skip: 'Skip to main content', aiTitle: 'AI sign in', pwd: 'Password' };

  /* ---------- 1. styles ---------- */
  var css = [
    /* accent colours: the dark-theme tints are too light on a light background */
    'body.light-mode,html.light-mode body{--blue:#0969da;--green:#16732f;--orange:#a64200;--red:#cf222e;--yellow:#835600;--purple:#7a4ad6;--teal:#116329}',
    /* --cyan was never defined: pages fell back to #67e8f9, unreadable on light backgrounds */
    'body.light-mode,html.light-mode body{--cyan:#0e7490}',
    /* video course panels: group colour (--c) as text, and as the chapter badge behind dark text */
    'body.light-mode .cc-gh h3,body.light-mode .crs-grp h3,body.light-mode .crs-gh h3,body.light-mode .crs-tile .n,body.light-mode .crs-pt .n{color:color-mix(in srgb,var(--c) 68%,#000)!important}',
    'body.light-mode .cc-th .num{background:color-mix(in srgb,var(--c) 40%,#fff)!important}',
    'body.light-mode .vc-gh h3,body.light-mode .vc-num,body.light-mode .vc-ch.seen h4::after{color:color-mix(in srgb,var(--c) 50%,#000)!important}',
    'body.light-mode .vc-ch.seen .vc-num{background:color-mix(in srgb,var(--c) 40%,#fff)!important;color:#0b0f16!important}',
    'body.light-mode .crs-btn{background:#09658d!important;color:#fff!important}',
    /* badges and chips: keep text readable on the accent backgrounds */
    'body.light-mode .mc-badge[style*="color:#000"]{color:#fff!important}',
    'body:not(.light-mode) .mc-badge[style*="background:var(--red)"]{color:#0d1117!important}',
    '.mc-badge.b-green{background:#1a7f37!important;color:#fff!important}',
    'body:not(.light-mode) .cat-chip.active{color:#0d1117!important}',
    'body.light-mode{--muted:#4b535c}',
    'body.light-mode [style*=";color:#aaa"],body.light-mode [style^="color:#aaa"]{color:#6a737d!important}',
    /* small muted labels were dimmed to 70% opacity, which breaks contrast */
    '[style*="opacity:0.7"],[style*="opacity: 0.7"],[style*="opacity:.7"]{opacity:1!important}',
    /* YouTube buttons: white text needs a darker red (4.5:1) */
    'a[href*="youtube.com"][style*="#ff0000"],a[href*="youtube.com"][style*="#f00"],a[href*="youtu.be"][style*="#ff0000"]{background:#c4001d!important}',
    /* minimum target size 24x24 (WCAG 2.2, 2.5.8) */
    '.mat-compare-btn,.copy-btn{min-height:24px;padding-top:4px;padding-bottom:4px}',
    'a.yt-btn{background:#c4001d!important}',
    'a[href*="youtube.com"]{min-height:24px;box-sizing:border-box}',
    '#topbar>a{display:inline-flex;align-items:center;min-height:24px}',
    /* the logo stays a plain text run (a flex box would split METAL and HUB into two items: reversed on RTL pages, and the space between them dropped) */
    '#topbar>.logo{display:inline-block;min-height:24px;direction:ltr;unicode-bidi:isolate}',
    /* a visible keyboard focus everywhere */
    'a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--blue,#58a6ff);outline-offset:2px}',
    '#main:focus{outline:none}',
    /* skip link */
    '.mh-skip{position:fixed;top:-80px;inset-inline-start:8px;z-index:100000;background:#0969da;color:#fff;padding:10px 16px;border-radius:0 0 8px 8px;font:600 14px system-ui,sans-serif;text-decoration:none}.mh-skip:focus{top:0;outline:2px solid #fff;outline-offset:-4px}',
    /* material group colours used as small text */
    'body:not(.light-mode) [style*=";color:#1a7f37" i],body:not(.light-mode) [style*="; color:#1a7f37" i],body:not(.light-mode) [style^="color:#1a7f37" i]{color:#21a146!important}',
    'body:not(.light-mode) [style*=";color:#1f6feb" i],body:not(.light-mode) [style*="; color:#1f6feb" i],body:not(.light-mode) [style^="color:#1f6feb" i]{color:#4e8def!important}',
    'body:not(.light-mode) [style*=";color:#495057" i],body:not(.light-mode) [style*="; color:#495057" i],body:not(.light-mode) [style^="color:#495057" i]{color:#838d97!important}',
    'body:not(.light-mode) [style*=";color:#6c757d" i],body:not(.light-mode) [style*="; color:#6c757d" i],body:not(.light-mode) [style^="color:#6c757d" i]{color:#868e96!important}',
    'body:not(.light-mode) [style*=";color:#8957e5" i],body:not(.light-mode) [style*="; color:#8957e5" i],body:not(.light-mode) [style^="color:#8957e5" i]{color:#a27aea!important}',
    'body:not(.light-mode) [style*=";color:#9b59b6" i],body:not(.light-mode) [style*="; color:#9b59b6" i],body:not(.light-mode) [style^="color:#9b59b6" i]{color:#b07cc6!important}',
    'body:not(.light-mode) [style*=";color:#cf222e" i],body:not(.light-mode) [style*="; color:#cf222e" i],body:not(.light-mode) [style^="color:#cf222e" i]{color:#e55e67!important}',
    'body.light-mode [style*=";color:#1a7f37" i],body.light-mode [style*="; color:#1a7f37" i],body.light-mode [style^="color:#1a7f37" i]{color:#187733!important}',
    'body.light-mode [style*=";color:#1f6feb" i],body.light-mode [style*="; color:#1f6feb" i],body.light-mode [style^="color:#1f6feb" i]{color:#1360d8!important}',
    'body.light-mode [style*=";color:#2ea043" i],body.light-mode [style*="; color:#2ea043" i],body.light-mode [style^="color:#2ea043" i]{color:#237832!important}',
    'body.light-mode [style*=";color:#2ea44f" i],body.light-mode [style*="; color:#2ea44f" i],body.light-mode [style^="color:#2ea44f" i]{color:#217438!important}',
    'body.light-mode [style*=";color:#2f9e44" i],body.light-mode [style*="; color:#2f9e44" i],body.light-mode [style^="color:#2f9e44" i]{color:#237733!important}',
    'body.light-mode [style*=";color:#3fb950" i],body.light-mode [style*="; color:#3fb950" i],body.light-mode [style^="color:#3fb950" i]{color:#287532!important}',
    'body.light-mode [style*=";color:#56b4e9" i],body.light-mode [style*="; color:#56b4e9" i],body.light-mode [style^="color:#56b4e9" i]{color:#1571a5!important}',
    'body.light-mode [style*=";color:#a5d8ff" i],body.light-mode [style*="; color:#a5d8ff" i],body.light-mode [style^="color:#a5d8ff" i]{color:#1864ab!important}',
    'body.light-mode [style*=";color:#58a6ff" i],body.light-mode [style*="; color:#58a6ff" i],body.light-mode [style^="color:#58a6ff" i]{color:#0062d2!important}',
    'body.light-mode [style*=";color:#6c757d" i],body.light-mode [style*="; color:#6c757d" i],body.light-mode [style^="color:#6c757d" i]{color:#636b72!important}',
    'body.light-mode [style*=";color:#74c0fc" i],body.light-mode [style*="; color:#74c0fc" i],body.light-mode [style^="color:#74c0fc" i]{color:#046cbe!important}',
    'body.light-mode [style*=";color:#80bfff" i],body.light-mode [style*="; color:#80bfff" i],body.light-mode [style^="color:#80bfff" i]{color:#0068d2!important}',
    'body.light-mode [style*=";color:#868e96" i],body.light-mode [style*="; color:#868e96" i],body.light-mode [style^="color:#868e96" i]{color:#636a72!important}',
    'body.light-mode [style*=";color:#8957e5" i],body.light-mode [style*="; color:#8957e5" i],body.light-mode [style^="color:#8957e5" i]{color:#7d45e2!important}',
    'body.light-mode [style*=";color:#8b949e" i],body.light-mode [style*="; color:#8b949e" i],body.light-mode [style^="color:#8b949e" i]{color:#626b75!important}',
    'body.light-mode [style*=";color:#98c379" i],body.light-mode [style*="; color:#98c379" i],body.light-mode [style^="color:#98c379" i]{color:#4c7132!important}',
    'body.light-mode [style*=";color:#9b59b6" i],body.light-mode [style*="; color:#9b59b6" i],body.light-mode [style^="color:#9b59b6" i]{color:#924dae!important}',
    'body.light-mode [style*=";color:#adb5bd" i],body.light-mode [style*="; color:#adb5bd" i],body.light-mode [style^="color:#adb5bd" i]{color:#5d6874!important}',
    'body.light-mode [style*=";color:#bc8cff" i],body.light-mode [style*="; color:#bc8cff" i],body.light-mode [style^="color:#bc8cff" i]{color:#8730ff!important}',
    'body.light-mode [style*=";color:#c0c0ff" i],body.light-mode [style*="; color:#c0c0ff" i],body.light-mode [style^="color:#c0c0ff" i]{color:#5050ff!important}',
    'body.light-mode [style*=";color:#cd7f32" i],body.light-mode [style*="; color:#cd7f32" i],body.light-mode [style^="color:#cd7f32" i]{color:#945b24!important}',
    'body.light-mode [style*=";color:#d29922" i],body.light-mode [style*="; color:#d29922" i],body.light-mode [style^="color:#d29922" i]{color:#835f15!important}',
    'body.light-mode [style*=";color:#d4d4d4" i],body.light-mode [style*="; color:#d4d4d4" i],body.light-mode [style^="color:#d4d4d4" i]{color:#696969!important}',
    'body.light-mode [style*=";color:#dda0dd" i],body.light-mode [style*="; color:#dda0dd" i],body.light-mode [style^="color:#dda0dd" i]{color:#a83ca8!important}',
    'body.light-mode [style*=";color:#e0e0e0" i],body.light-mode [style*="; color:#e0e0e0" i],body.light-mode [style^="color:#e0e0e0" i]{color:#6b6b6b!important}',
    'body.light-mode [style*=";color:#e8894f" i],body.light-mode [style*="; color:#e8894f" i],body.light-mode [style^="color:#e8894f" i]{color:#a74d16!important}',
    'body.light-mode [style*=";color:#e8a87c" i],body.light-mode [style*="; color:#e8a87c" i],body.light-mode [style^="color:#e8a87c" i]{color:#a4541d!important}',
    'body.light-mode [style*=";color:#f59f00" i],body.light-mode [style*="; color:#f59f00" i],body.light-mode [style^="color:#f59f00" i]{color:#8f5d00!important}',
    'body.light-mode [style*=";color:#ff6b6b" i],body.light-mode [style*="; color:#ff6b6b" i],body.light-mode [style^="color:#ff6b6b" i]{color:#d10000!important}',
    'body.light-mode [style*=";color:#ffa657" i],body.light-mode [style*="; color:#ffa657" i],body.light-mode [style^="color:#ffa657" i]{color:#a94f00!important}',
    'body.light-mode [style*=";color:#ffc078" i],body.light-mode [style*="; color:#ffc078" i],body.light-mode [style^="color:#ffc078" i]{color:#a15600!important}',
    /* wide tables scroll inside their own box (not the whole card or page), with a hint above them */
    '.mh-tscroll{display:block;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}',
    '.mh-tscroll>table{margin-top:0}',
    '.mh-thint{font-size:12px;line-height:1.5;color:var(--muted,#8b949e);margin:6px 0 4px}',
    /* the top search box keeps room for its magnifier on very narrow screens */
    /* the top bar fits a 360 px phone: tighter gaps, a smaller logo, and the search box keeps room for its magnifier */
    '@media (max-width:400px){#topbar{gap:3px!important;padding-left:5px!important;padding-right:5px!important}#topbar>.logo{font-size:12px!important}#topbar>a{padding-left:2px!important;padding-right:2px!important}#theme-btn{padding:4px!important}#wn-btn{padding:4px 5px!important}#gsearch{min-width:32px;padding-left:6px;padding-right:6px}}',
    /* two side-by-side tables stack on a phone */
    '@media (max-width:600px){div[style*="grid-template-columns:1fr 1fr"]:has(table){grid-template-columns:minmax(0,1fr)!important}}',
    /* topic banners fade from the card colour into a dark tint; in the light theme that left the title and subtitle on a half-dark background */
    'body.light-mode .card[style*="linear-gradient(135deg,var(--card),#"]{background:var(--card)!important}',
    ''
  ].join('\n');
  var st = d.createElement('style'); st.id = 'mh-a11y-fix-css'; st.textContent = css; (d.head || html).appendChild(st);

  function ready(fn) { if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', fn); } else { fn(); } }
  function txt(el) { return (el.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim(); }

  /* ---------- 2. names for form controls ---------- */
  function ctxTitle(c) { var card = c.closest ? c.closest('.machine-card,.card') : null, t = card && card.querySelector('.mc-title,.ctitle'); return t ? txt(t) : ''; }
  function labelOne(c) {
    var type = c.type;
    if (type === 'hidden' || type === 'submit' || type === 'button' || type === 'search' || type === 'checkbox' || type === 'radio' || c.id === 'gsearch') { return; }
    if ((c.labels && c.labels.length && txt(c.labels[0])) || c.getAttribute('aria-label') || c.getAttribute('aria-labelledby') || c.getAttribute('title')) { return; }
    var lbl = null, el = c.previousElementSibling, ls;
    while (el && !lbl) { if (el.tagName === 'LABEL' && !el.querySelector('input,select,textarea')) { lbl = el; } el = el.previousElementSibling; }
    if (!lbl && c.parentElement) { ls = c.parentElement.querySelectorAll(':scope > label'); if (ls.length === 1) { lbl = ls[0]; } }
    if (!lbl && c.parentElement && c.parentElement.parentElement) { ls = c.parentElement.parentElement.querySelectorAll(':scope > label'); if (ls.length === 1) { lbl = ls[0]; } }
    var t = lbl ? txt(lbl) : '', title = ctxTitle(c), name;
    if (t.length > 1) { name = (title ? title + ': ' : '') + t; }
    else if (t) { name = (title ? title + ': ' : '') + t; }
    else { name = (title ? title + ': ' : '') + (c.id ? c.id.split('-').pop() : c.tagName.toLowerCase()); }
    c.setAttribute('aria-label', name);
    if (lbl && c.id && !lbl.getAttribute('for')) { lbl.setAttribute('for', c.id); }
  }
  function labelAll() { var l = d.querySelectorAll('input,select,textarea'), i; for (i = 0; i < l.length; i++) { labelOne(l[i]); } }

  /* ---------- 3. landmarks and a skip link ---------- */
  function structure() {
    var main = d.getElementById('main');
    if (main && !d.querySelector('main,[role="main"]')) { main.setAttribute('role', 'main'); }
    if (main && !main.hasAttribute('tabindex')) { main.setAttribute('tabindex', '-1'); }
    var tb = d.getElementById('topbar'); if (tb && !tb.getAttribute('role')) { tb.setAttribute('role', 'banner'); }
    var f = d.querySelector('footer'); if (f && !f.getAttribute('role') && !(f.closest && f.closest('main,[role="main"]'))) { f.setAttribute('role', 'contentinfo'); }
    var kids = d.body.children, k, hasInfo = !!d.querySelector('footer,[role="contentinfo"]');
    for (k = 0; k < kids.length; k++) {   /* stray visible text blocks outside any landmark (footer-like lines) */
      var e = kids[k];
      if (e.tagName === 'DIV' && !e.id && !e.getAttribute('role') && !e.getAttribute('aria-live') && !/mh-/.test(String(e.className)) && e.offsetHeight > 0 && txt(e).length > 3 && txt(e).length < 200) {
        if (!hasInfo) { e.setAttribute('role', 'contentinfo'); hasInfo = true; } else { e.setAttribute('role', 'region'); e.setAttribute('aria-label', txt(e)); }
      }
    }
    if (main && !d.querySelector('.mh-skip')) {
      var a = d.createElement('a'); a.className = 'mh-skip'; a.href = '#main'; a.textContent = TXT.skip;
      a.addEventListener('click', function (e) { var m = d.getElementById('main'); if (m) { e.preventDefault(); m.focus(); if (m.scrollIntoView) { m.scrollIntoView(); } } });
      d.body.insertBefore(a, d.body.firstChild);
    }
  }

  /* ---------- 4. the AI sign-in window is a real dialog ---------- */
  function aiDialog() {
    var ov = d.getElementById('ai-lock-overlay'); if (!ov) { return; }
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    var h = ov.querySelector('h2'); if (h) { if (!h.id) { h.id = 'ai-lock-title'; } ov.setAttribute('aria-labelledby', h.id); } else { ov.setAttribute('aria-label', TXT.aiTitle); }
    var inp = d.getElementById('ai-pwd-input'); if (inp && !inp.getAttribute('aria-label')) { inp.setAttribute('aria-label', TXT.pwd); }
    var cn = d.getElementById('ai-pwd-cancel');
    if (cn) { cn.setAttribute('role', 'button'); cn.setAttribute('tabindex', '0'); cn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cn.click(); } }); }
    var last = null, was = false;
    d.addEventListener('focusin', function (e) { if (!ov.contains(e.target)) { last = e.target; } });
    new MutationObserver(function () { var open = ov.classList.contains('show'); if (was && !open && last && last.focus) { try { last.focus(); } catch (x) { /* ignore */ } } was = open; }).observe(ov, { attributes: true, attributeFilter: ['class'] });
    d.addEventListener('keydown', function (e) {
      if (!ov.classList.contains('show')) { return; }
      if (e.key === 'Escape') { e.preventDefault(); if (typeof window.closeAiLock === 'function') { window.closeAiLock(); } else { ov.classList.remove('show'); } }
      else if (e.key === 'Tab') {
        var f = [].slice.call(ov.querySelectorAll('input,button,[tabindex="0"]')).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) { return; }
        var first = f[0], lastEl = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); lastEl.focus(); } else if (!e.shiftKey && d.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- 5. text on accent backgrounds (tabs, chips, badges) gets the better of black or white ---------- */
  function rgb(c) { var m = /rgba?\(([^)]+)\)/.exec(c); if (!m) { return null; } var p = m[1].split(',').map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
  function lum(c) { function f(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); } return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); }
  function ratio(a, b) { var x = lum(a), y = lum(b), hi = Math.max(x, y), lo = Math.min(x, y); return (hi + 0.05) / (lo + 0.05); }
  function fixColour(el) {
    var tr = el.style.transition, marked = el.hasAttribute('data-mhc');
    el.style.transition = 'none';                                  /* read the final colour, not a value in the middle of a transition */
    if (marked) { el.style.color = el.getAttribute('data-mhc'); el.removeAttribute('data-mhc'); }
    if ((el.textContent || '').trim()) {
      var cs = getComputedStyle(el), bg = rgb(cs.backgroundColor), fg = rgb(cs.color);
      if (bg && fg && bg.a >= 0.95) {
        var need = (parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && parseInt(cs.fontWeight, 10) >= 700)) ? 3 : 4.5;
        if (ratio(fg, bg) < need) {
          var dark = { r: 13, g: 17, b: 23, a: 1 }, white = { r: 255, g: 255, b: 255, a: 1 };
          var pick = ratio(dark, bg) >= ratio(white, bg) ? '#0d1117' : '#ffffff';
          el.setAttribute('data-mhc', el.style.color || ''); el.style.setProperty('color', pick, 'important');
        }
      }
    }
    void el.offsetWidth; el.style.transition = tr;
  }
  function fixAllColours(root) {
    var l = (root || d).querySelectorAll('button,a,.mc-badge,[class*="chip"],[class*="tab"],[class*="badge"]'), i;
    for (i = 0; i < l.length; i++) { fixColour(l[i]); }
  }

  /* ---------- 6. names that contain the visible text ---------- */
  function cardNames() {
    var l = d.querySelectorAll('button[aria-label][class*="-card"],a[aria-label][class*="-card"],button.ch[aria-label]'), i;
    for (i = 0; i < l.length; i++) { if (txt(l[i]).length > 2) { l[i].removeAttribute('aria-label'); } }
    var f = d.querySelectorAll('footer'), j;
    for (j = 0; j < f.length; j++) { if (f[j].closest && f[j].closest('main,[role="main"]')) { f[j].setAttribute('role', 'none'); } }
  }

  /* ---------- 7. scrollable regions can be reached and scrolled with the keyboard ---------- */
  function scrollables() {
    var l = d.querySelectorAll('table,div,pre,section'), i, e, cs;
    for (i = 0; i < l.length; i++) {
      e = l[i]; if (e.hasAttribute('tabindex')) { continue; }
      if (e.scrollWidth <= e.clientWidth + 1 && e.scrollHeight <= e.clientHeight + 1) { continue; }
      cs = getComputedStyle(e);
      if (!/(auto|scroll)/.test(cs.overflowX + ' ' + cs.overflowY)) { continue; }
      if (e.querySelector('a[href],button,input,select,textarea,[tabindex]')) { continue; }
      e.setAttribute('tabindex', '0');
    }
  }
  /* ---------- 8. tables wider than their box get their own sideways scroll and a hint ---------- */
  var HINT = HE ? '\u2194 \u05d4\u05d7\u05dc\u05d9\u05e7\u05d5 \u05d0\u05ea \u05d4\u05d8\u05d1\u05dc\u05d4 \u05dc\u05e6\u05d3\u05d3\u05d9\u05dd \u05db\u05d3\u05d9 \u05dc\u05e8\u05d0\u05d5\u05ea \u05d0\u05ea \u05db\u05dc \u05d4\u05e2\u05de\u05d5\u05d3\u05d5\u05ea' : '\u2194 Swipe the table sideways to see every column';
  var REGION = HE ? '\u05d8\u05d1\u05dc\u05d4 \u05e8\u05d7\u05d1\u05d4, \u05d2\u05dc\u05d9\u05dc\u05d4 \u05dc\u05e6\u05d3\u05d3\u05d9\u05dd' : 'Wide table, scroll sideways';
  function wideTables() {
    var ts = d.querySelectorAll('table'), i, t, p, sc, hint;
    for (i = 0; i < ts.length; i++) {
      t = ts[i]; p = t.parentElement;
      if (!p || t.hasAttribute('data-mh-wide') || !t.offsetWidth || t.closest('svg')) { continue; }
      if (t.offsetWidth <= p.clientWidth + 2) { continue; }
      var pcs = getComputedStyle(p);
      if (/(auto|scroll)/.test(pcs.overflowX) && p.children.length === 1 && !/\bcard\b/.test(String(p.className))) { sc = p; }
      else {
        sc = d.createElement('div'); sc.className = 'mh-tscroll';
        sc.setAttribute('tabindex', '0'); sc.setAttribute('role', 'region'); sc.setAttribute('aria-label', REGION);
        p.insertBefore(sc, t); sc.appendChild(t);
      }
      hint = d.createElement('div'); hint.className = 'mh-thint'; hint.textContent = HINT;
      sc.parentNode.insertBefore(hint, sc);
      t.setAttribute('data-mh-wide', '1');
    }
    var hs = d.querySelectorAll('.mh-thint');
    for (i = 0; i < hs.length; i++) { sc = hs[i].nextElementSibling; if (sc && sc.clientWidth) { hs[i].style.display = sc.scrollWidth > sc.clientWidth + 16 ? '' : 'none'; } }
  }
  /* ---------- 9. the day/night button shows the mode a click switches to: ☀️ in the dark theme, 🌙 in the light one ---------- */
  function themeIcon() {
    var b = d.getElementById('theme-btn');
    if (!b || !/^(\u2600\ufe0f?|\ud83c\udf19)$/.test(txt(b))) { return; }   // only the emoji buttons; pages with a worded button keep their own
    var want = html.classList.contains('light-mode') ? '\ud83c\udf19' : '\u2600\ufe0f';
    if (b.textContent !== want) { b.textContent = want; }
  }

  ready(function () {
    themeIcon(); if (window.MutationObserver) { new MutationObserver(function () { setTimeout(themeIcon, 0); }).observe(html, { attributes: true, attributeFilter: ['class'] }); }
    wideTables(); setTimeout(wideTables, 900); var t4 = null; window.addEventListener('resize', function () { clearTimeout(t4); t4 = setTimeout(wideTables, 300); });
    d.addEventListener('click', function () { setTimeout(wideTables, 120); });
    structure(); labelAll(); aiDialog(); cardNames(); fixAllColours(); setTimeout(fixAllColours, 700);
    scrollables(); setTimeout(scrollables, 900); var t3 = null; window.addEventListener('resize', function () { clearTimeout(t3); t3 = setTimeout(scrollables, 300); });
    var t2 = null; function later() { clearTimeout(t2); t2 = setTimeout(function () { fixAllColours(); cardNames(); }, 420); }
    d.addEventListener('click', later);
    if (window.MutationObserver) {
      new MutationObserver(function (ms) { var k; for (k = 0; k < ms.length; k++) { if (ms[k].target === d.body || ms[k].target === html) { later(); return; } } }).observe(d.body, { attributes: true, attributeFilter: ['class'] });
      new MutationObserver(function (ms) { var k; for (k = 0; k < ms.length; k++) { var t = ms[k].target; if (t.nodeType === 1 && /tab|chip|badge|btn/.test(String(t.className))) { later(); return; } } }).observe(d.body, { attributes: true, attributeFilter: ['class'], subtree: true });
    }
    if (d.querySelector('.machine-card,.fma-sec,.grid2') && window.MutationObserver) {   /* pages that build fields later */
      var tm = null; new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(labelAll, 300); }).observe(d.body, { childList: true, subtree: true });
    }
  });
})();

/* ---------- flags: Windows has no flag emoji (it shows the letters "IL", "GB", "US"), so draw them as small SVG pictures ---------- */
(function () {
  'use strict';
  if (window.__mhFlags) { return; } window.__mhFlags = true;
  var d = document, n = 0;
  var HE = (d.documentElement.getAttribute('lang') || 'he').toLowerCase().indexOf('he') === 0;
  var NAME = HE ? { IL: 'ישראל', GB: 'בריטניה', US: 'ארצות הברית' } : { IL: 'Israel', GB: 'United Kingdom', US: 'United States' };
  function svg(code) {
    var k = ++n, s;
    if (code === 'IL') {
      s = '<svg viewBox="0 0 220 160" preserveAspectRatio="xMidYMid slice"><rect width="220" height="160" fill="#fff"/><rect y="15" width="220" height="25" fill="#0038b8"/><rect y="120" width="220" height="25" fill="#0038b8"/>' +
          '<path d="M110 48 137.7 96H82.3ZM110 112 137.7 64H82.3Z" fill="none" stroke="#0038b8" stroke-width="5.5"/></svg>';
    } else if (code === 'GB') {
      s = '<svg viewBox="7.5 0 45 30" preserveAspectRatio="xMidYMid slice"><clipPath id="mhf' + k + '"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><rect width="60" height="30" fill="#012169"/>' +
          '<path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#mhf' + k + ')" stroke="#c8102e" stroke-width="4"/>' +
          '<path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/></svg>';
    } else if (code === 'US') {
      var st = '', r, c;
      for (r = 0; r < 13; r += 2) { st += '<rect y="' + (r * 10) + '" width="247" height="10" fill="#b22234"/>'; }
      st += '<rect width="98.8" height="70" fill="#3c3b6e"/>';
      for (r = 0; r < 9; r++) { for (c = 0; c < (r % 2 ? 5 : 6); c++) { st += '<circle cx="' + (8.2 + (r % 2 ? 8.2 : 0) + c * 16.4).toFixed(1) + '" cy="' + (7 + r * 7) + '" r="2.6" fill="#fff"/>'; } }
      s = '<svg viewBox="0 0 195 130" preserveAspectRatio="xMidYMid slice"><rect width="247" height="130" fill="#fff"/>' + st + '</svg>';
    } else { return null; }
    return '<span class="mh-flag" role="img" aria-label="' + NAME[code] + '">' + s + '</span>';
  }
  var st = d.createElement('style');
  st.textContent = '.mh-flag{display:inline-block;width:1.3em;height:.9em;vertical-align:-.1em;line-height:0;border-radius:2px;overflow:hidden;box-shadow:0 0 0 1px rgba(127,127,127,.35);flex:none}.mh-flag svg{width:100%;height:100%;display:block}';
  (d.head || d.documentElement).appendChild(st);
  var RE = /\uD83C([\uDDE6-\uDDFF])\uD83C([\uDDE6-\uDDFF])/g, TEST = /\uD83C[\uDDE6-\uDDFF]\uD83C[\uDDE6-\uDDFF]/;
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|TITLE|OPTION|NOSCRIPT|SELECT|INPUT)$/;
  function letter(ch) { return String.fromCharCode(ch.charCodeAt(0) - 0xDDE6 + 65); }
  function fixNode(t) {
    var p = t.parentNode; if (!p || SKIP.test(p.nodeName) || (p.closest && p.closest('svg,.mh-flag,[contenteditable="true"]'))) { return; }
    var txt = t.nodeValue; if (!TEST.test(txt)) { return; }
    var html = '', last = 0, m, any = false; RE.lastIndex = 0;
    var esc = function (x) { return x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    while ((m = RE.exec(txt))) { var f = svg(letter(m[1]) + letter(m[2])); if (!f) { continue; } html += esc(txt.slice(last, m.index)) + f; last = m.index + m[0].length; any = true; }
    if (!any) { return; }
    html += esc(txt.slice(last));
    var box = d.createElement('span'); box.innerHTML = html;
    while (box.firstChild) { p.insertBefore(box.firstChild, t); }
    p.removeChild(t);
  }
  function scan(root) {
    if (!root) { return; }
    if (root.nodeType === 3) { fixNode(root); return; }
    if (root.nodeType !== 1 || !TEST.test(root.textContent || '')) { return; }
    var w = d.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), l = [], x;
    while ((x = w.nextNode())) { if (TEST.test(x.nodeValue)) { l.push(x); } }
    for (x = 0; x < l.length; x++) { fixNode(l[x]); }
  }
  function start() {
    scan(d.body);
    if (window.MutationObserver) {
      new MutationObserver(function (ms) { var i, j; for (i = 0; i < ms.length; i++) { if (ms[i].type === 'characterData') { fixNode(ms[i].target); continue; } for (j = 0; j < ms[i].addedNodes.length; j++) { scan(ms[i].addedNodes[j]); } } })
        .observe(d.body, { childList: true, subtree: true, characterData: true });
    }
  }
  if (d.body) { start(); } else { d.addEventListener('DOMContentLoaded', start); }
})();

/* Hebrew pages: a number with a Latin unit after a space ("4-8 bar", "600 GPa", "0.004 mm") and a range with an en dash
   ("0.1–0.3mm", "2–4 שבועות") show reversed inside Hebrew text ("bar 4-8", "0.3mm–0.1"), because the space or the dash takes
   the paragraph's right-to-left direction. Each such run is put in an isolated left-to-right span, also in results that
   calculators write later. */
(function () {
  'use strict';
  var d = document;
  if (!/^he/i.test(d.documentElement.getAttribute('lang') || '')) { return; }
  var N = '\\d[\\d.,]*[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*';
  var RE = new RegExp('(^|[^\\w.\\u2066\\u2068])((?:[±≈<>~×₪⌀−]\\s?)?' + N + '(?:\\s?[-–~]\\s?' + N + ')*(?: ?[×x] ?' + N + ')*(?:[A-Za-zµμΩ°%²³]+[A-Za-z0-9µμΩ°%²³]*(?:/[A-Za-z0-9]+)*|/[A-Za-z]+)?)(?: ([A-Za-zµμΩ°%][A-Za-z0-9µμΩ°%²³·&\\-]*(?:/[A-Za-z0-9]+)*))?', 'g');
  var TEST = /\d \S|\d\s?–\s?\d/;
  var SKIP = 'script,style,textarea,input,select,option,svg,code,pre,[dir="ltr"],.mh-ltr,[contenteditable="true"]';
  function fix(t) {
    var p = t.parentNode, txt = t.nodeValue;
    if (!p || p.nodeType !== 1 || !TEST.test(txt) || txt.indexOf('\u2066') >= 0) { return; }
    if (p.closest && p.closest(SKIP)) { return; }
    RE.lastIndex = 0;
    var m, last = 0, parts = [];
    while ((m = RE.exec(txt))) {
      var s = m.index + m[1].length, e = m.index + m[0].length;
      if (!m[3] && !/\d\s?–\s?\d/.test(m[2])) { continue; }   /* only a Latin unit after a space, or an en-dash range, turns around */
      if (/[A-Za-z]/.test(txt.charAt(e))) { continue; }
      parts.push([s, e]);
    }
    if (!parts.length) { return; }
    try { if (getComputedStyle(p).direction !== 'rtl') { return; } } catch (x) { return; }
    var frag = d.createDocumentFragment(), k;
    for (k = 0; k < parts.length; k++) {
      if (parts[k][0] > last) { frag.appendChild(d.createTextNode(txt.slice(last, parts[k][0]))); }
      var sp = d.createElement('span'); sp.className = 'mh-ltr'; sp.dir = 'ltr'; sp.textContent = txt.slice(parts[k][0], parts[k][1]);
      frag.appendChild(sp); last = parts[k][1];
    }
    if (last < txt.length) { frag.appendChild(d.createTextNode(txt.slice(last))); }
    p.replaceChild(frag, t);
  }
  function scan(root) {
    if (!root) { return; }
    if (root.nodeType === 3) { fix(root); return; }
    if (root.nodeType !== 1 || (root.closest && root.closest(SKIP)) || !TEST.test(root.textContent || '')) { return; }
    var w = d.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), l = [], x;
    while ((x = w.nextNode())) { if (TEST.test(x.nodeValue)) { l.push(x); } }
    for (x = 0; x < l.length; x++) { fix(l[x]); }
  }
  function start() {
    scan(d.body);
    if (window.MutationObserver) {
      new MutationObserver(function (ms) {
        var i, j;
        for (i = 0; i < ms.length; i++) {
          if (ms[i].type === 'characterData') { fix(ms[i].target); continue; }
          for (j = 0; j < ms[i].addedNodes.length; j++) { var a = ms[i].addedNodes[j]; if (!(a.nodeType === 1 && a.className === 'mh-ltr')) { scan(a); } }
        }
      }).observe(d.body, { childList: true, subtree: true, characterData: true });
    }
  }
  if (d.body) { start(); } else { d.addEventListener('DOMContentLoaded', start); }
})();
