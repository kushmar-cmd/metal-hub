/*! METAL HUB - "All topics" menu (menu.js). Adds a small button to the top bar that opens a clean list of every category.
 *  Self-contained, no dependencies. Works for Hebrew (RTL) and English (LTR) pages (detected from <html lang>).
 *  Safe by design: if anything is unexpected (no top bar, already added) it does nothing. */
(function () {
  'use strict';
  if (window.__mhMenu) { return; }
  window.__mhMenu = true;
  function run() { try { init(); } catch (e) { if (window.console && console.warn) { console.warn('[menu]', e); } } }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }

  function init() {
    var doc = document, html = doc.documentElement, tb = doc.getElementById('topbar');
    if (!tb || doc.getElementById('mh-menu-btn')) { return; }
    var cfg = window.MH_MENU || {};
    var HE = (html.getAttribute('lang') || 'he').toLowerCase().indexOf('he') === 0;
    var origin = cfg.origin || '';
    var base = origin + (HE ? '/' : '/en/');
    var cur = cfg.current || (function () { var m = location.pathname.match(/([^\/]+)\.html$/); return m ? m[1] : 'index'; })();
    var T = HE ? { btn: '\u05e0\u05d5\u05e9\u05d0\u05d9\u05dd', title: '\u05db\u05dc \u05d4\u05e0\u05d5\u05e9\u05d0\u05d9\u05dd', home: '\u05e2\u05de\u05d5\u05d3 \u05d4\u05d1\u05d9\u05ea', smart: '\u05d7\u05d9\u05e4\u05d5\u05e9 \u05d7\u05db\u05dd', part: '\u05d1\u05d7\u05d9\u05e8\u05ea \u05ea\u05d4\u05dc\u05d9\u05da \u05dc\u05d7\u05dc\u05e7', close: '\u05e1\u05d2\u05d9\u05e8\u05d4', newtab: ' (\u05e0\u05e4\u05ea\u05d7 \u05d1\u05dc\u05e9\u05d5\u05e0\u05d9\u05ea \u05d7\u05d3\u05e9\u05d4)' } : { btn: 'Topics', title: 'All topics', home: 'Home', smart: 'Smart Search', part: 'Process finder', close: 'Close', newtab: ' (opens in a new tab)' };
    var G = [
      { he: '\u05e1\u05e8\u05d8\u05d5\u05e0\u05d9 \u05d4\u05d3\u05e8\u05db\u05d4', en: 'Video Courses', v: 1, i: [
        ['gdt-video', '\ud83c\udfac', '\u05e1\u05d5\u05d1\u05dc\u05e0\u05d5\u05ea \u05d2\u05d9\u05d0\u05d5\u05de\u05d8\u05e8\u05d9\u05ea (GD&T)', 'Geometric Tolerancing (GD&T)', '/gdt-video/', '/en/gdt-video-en/'],
        ['manufacturing-course', '\ud83c\udfac', '\u05d8\u05db\u05e0\u05d5\u05dc\u05d5\u05d2\u05d9\u05d5\u05ea \u05d9\u05d9\u05e6\u05d5\u05e8 \u05d5\u05e2\u05d9\u05d1\u05d5\u05d3', 'Manufacturing Processes', '/manufacturing-course.html', '/en/manufacturing-course-en.html'],
        ['coatings-course', '\ud83c\udfac', '\u05e6\u05d9\u05e4\u05d5\u05d9\u05d9\u05dd, \u05d2\u05d9\u05de\u05d5\u05e8\u05d9\u05dd \u05d5\u05e6\u05d1\u05e2', 'Coatings, Finishes & Paint', '/coatings-course.html', '/en/coatings-course.html'],
        ['metallurgy-course', '\ud83c\udfac', '\u05d7\u05d5\u05de\u05e8\u05d9\u05dd \u05d5\u05de\u05d8\u05dc\u05d5\u05e8\u05d2\u05d9\u05d4', 'Materials & Metallurgy', '/metallurgy-course.html', '/en/metallurgy-course.html'],
        ['drawing-course', '\ud83c\udfac', '\u05e7\u05e8\u05d9\u05d0\u05ea \u05e9\u05e8\u05d8\u05d5\u05d8', 'Drawing Reading', '/drawing-course.html', '/en/drawing-course.html'],
        ['welding-course', '\ud83c\udfac', '\u05e8\u05d9\u05ea\u05d5\u05da', 'Welding', '/welding-course.html', '/en/welding-course.html'],
        ['heat-course', '\ud83c\udfac', '\u05d8\u05d9\u05e4\u05d5\u05dc\u05d9\u05dd \u05ea\u05e8\u05de\u05d9\u05d9\u05dd', 'Heat Treatment', '/heat-course.html', '/en/heat-course.html'],
        ['gears-course', '\ud83c\udfac', '\u05d2\u05dc\u05d2\u05dc\u05d9\u0020\u05e9\u05d9\u05e0\u05d9\u05d9\u05dd', 'Gears', '/gears-course.html', '/en/gears-course.html'],
        ['quality-course', '\ud83c\udfac', '\u05d1\u05e7\u05e8\u05ea \u05d0\u05d9\u05db\u05d5\u05ea', 'Quality Control', '/quality-course.html', '/en/quality-course.html']] },
      { he: '\u05de\u05db\u05d5\u05e0\u05d5\u05ea \u05d0\u05d9\u05e0\u05d8\u05e8\u05d0\u05e7\u05d8\u05d9\u05d1\u05d9\u05d5\u05ea', en: 'Interactive Machines', v: 1, i: [
        ['machines', '\ud83e\uddf0', '\u05d3\u05d2\u05de\u05d9 \u05de\u05db\u05d5\u05e0\u05d5\u05ea', 'All machines', '/machines.html', '/en/machines.html']] },
      { he: '\u05d9\u05d9\u05e6\u05d5\u05e8 \u05d5\u05e2\u05d9\u05d1\u05d5\u05d3', en: 'Manufacturing', i: [
        ['mfgtech', '\ud83c\udfed', '\u05d8\u05db\u05e0\u05d5\u05dc\u05d5\u05d2\u05d9\u05d5\u05ea \u05d9\u05d9\u05e6\u05d5\u05e8', 'Manufacturing Technologies'], ['machining', '\ud83d\udd27', '\u05e2\u05d9\u05d1\u05d5\u05d3 \u05de\u05db\u05e0\u05d9', 'Machining'],
        ['threads', '\ud83d\udd29', '\u05d4\u05d1\u05e8\u05d2\u05d5\u05ea', 'Threads'], ['welding', '\u26a1', '\u05e8\u05d9\u05ea\u05d5\u05da', 'Welding'], ['heat', '\ud83d\udd25', '\u05d8\u05d9\u05e4\u05d5\u05dc\u05d9 \u05d7\u05d5\u05dd', 'Heat Treatment'],
        ['coatings', '\ud83c\udfa8', '\u05e6\u05d9\u05e4\u05d5\u05d9\u05d9\u05dd', 'Coatings'], ['dfm', '\ud83c\udfd7\ufe0f', '\u05ea\u05db\u05df \u05dc\u05d9\u05d9\u05e6\u05d5\u05e8', 'Design for Manufacturing']] },
      { he: '\u05d7\u05d5\u05de\u05e8\u05d9\u05dd', en: 'Materials', i: [
        ['materials', '\ud83e\uddf1', '\u05d7\u05d5\u05de\u05e8\u05d9\u05dd', 'Materials Database'], ['metallurgy', '\ud83d\udd2c', '\u05de\u05d8\u05dc\u05d5\u05e8\u05d2\u05d9\u05d4', 'Metallurgy'],
        ['corrosion', '\u26a1', '\u05e7\u05d5\u05e8\u05d5\u05d6\u05d9\u05d4', 'Corrosion'], ['chem', '\ud83e\uddea', '\u05db\u05d9\u05de\u05d9\u05d4 \u05d4\u05e0\u05d3\u05e1\u05d9\u05ea', 'Engineering Chemistry']] },
      { he: '\u05e8\u05db\u05d9\u05d1\u05d9\u05dd \u05d5\u05ea\u05db\u05df', en: 'Components & Design', i: [
        ['bearings', '\u2699\ufe0f', '\u05de\u05e1\u05d1\u05d9\u05dd', 'Bearings'], ['gears', '\u2699\ufe0f', '\u05d2\u05dc\u05d2\u05dc\u05d9 \u05e9\u05d9\u05e0\u05d9\u05d9\u05dd', 'Gears'], ['powertrans', '\u26d3\ufe0f', '\u05d4\u05e2\u05d1\u05e8\u05ea \u05db\u05d5\u05d7', 'Power Transmission'],
        ['springs', '\ud83c\udf00', '\u05e7\u05e4\u05d9\u05e6\u05d9\u05dd', 'Springs'], ['seals', '\ud83d\udd35', '\u05d0\u05d8\u05de\u05d9\u05dd', 'Seals & Gaskets'], ['fasteners', '\ud83d\udd17', '\u05d7\u05d9\u05d1\u05d5\u05e8\u05d9\u05dd', 'Fasteners'],
        ['inserts', '\ud83d\udd29', '\u05e7\u05e9\u05d9\u05d7\u05d9\u05dd', 'Threaded Inserts'], ['hydraulics', '\ud83d\udca7', '\u05d4\u05d9\u05d3\u05e8\u05d0\u05d5\u05dc\u05d9\u05e7\u05d4', 'Hydraulics'], ['stress', '\ud83d\udcca', '\u05e0\u05d9\u05ea\u05d5\u05d7 \u05e2\u05d5\u05de\u05e1\u05d9\u05dd', 'Stress Analysis']] },
      { he: '\u05d0\u05d9\u05db\u05d5\u05ea, \u05de\u05d3\u05d9\u05d3\u05d4 \u05d5\u05ea\u05e7\u05e0\u05d9\u05dd', en: 'Quality & Standards', i: [
        ['gdt', '\u2295', 'GD&T', 'GD&T'], ['tol', '\ud83d\udccf', '\u05e1\u05d5\u05d1\u05dc\u05e0\u05d5\u05d9\u05d5\u05ea', 'Tolerances & Fits'], ['surface', '\u2726', '\u05d8\u05d9\u05d1 \u05e9\u05d8\u05d7', 'Surface Finish'],
        ['inspection', '\ud83d\udd0d', '\u05d1\u05d3\u05d9\u05e7\u05d4 \u05d5\u05d0\u05d9\u05db\u05d5\u05ea', 'Inspection & Quality'], ['pressure', '\ud83d\udd2c', '\u05d1\u05d3\u05d9\u05e7\u05d5\u05ea \u05dc\u05d7\u05e5', 'Pressure Testing'], ['fmea', '\u26a0\ufe0f', 'FMEA', 'FMEA'],
        ['changes', '\ud83d\udcc4', '\u05e0\u05d9\u05d4\u05d5\u05dc \u05e9\u05d9\u05e0\u05d5\u05d9\u05d9\u05dd', 'Change Management'], ['standards', '\ud83d\udccb', '\u05ea\u05e7\u05e0\u05d9\u05dd', 'Standards']] },
      { he: '\u05db\u05dc\u05d9 \u05e2\u05d1\u05d5\u05d3\u05d4', en: 'Work Tools', i: [
        ['tools', '\ud83e\uddf0', '\u05db\u05dc \u05db\u05dc\u05d9 \u05d4\u05e2\u05d1\u05d5\u05d3\u05d4', 'All Work Tools'], ['gcode-simulator', '\ud83d\udcbb', '\u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 G-code', 'G-code Simulator'], ['fai-as9102', '\ud83d\udccb', '\u05d8\u05d5\u05e4\u05e1 FAI \u05dc\u05e4\u05d9 AS9102', 'FAI Forms (AS9102)'], ['setup-sheet', '\ud83d\uddd2\ufe0f', '\u05d3\u05e3 \u05d4\u05db\u05e0\u05d4 \u05dc\u05de\u05db\u05d5\u05e0\u05d4', 'Setup Sheet'], ['stock-cutting', '\u2702\ufe0f', '\u05e4\u05e8\u05d9\u05e1\u05ea \u05d7\u05d5\u05de\u05e8 \u05d2\u05dc\u05dd', 'Cutting Stock'], ['gdt-3d', '\ud83e\uddca', 'GD&T \u05d1\u05ea\u05dc\u05ea-\u05de\u05de\u05d3', 'GD&T in 3D'], ['measuring-tools', '\ud83d\udcd0', '\u05db\u05dc\u05d9 \u05de\u05d3\u05d9\u05d3\u05d4 \u05d5\u05d9\u05e8\u05d8\u05d5\u05d0\u05dc\u05d9\u05d9\u05dd', 'Virtual Measuring Tools'], ['fixture-planner', '\ud83d\udddc\ufe0f', '\u05de\u05ea\u05db\u05e0\u05df \u05de\u05ea\u05e7\u05df 3-2-1', '3-2-1 Fixture Planner'], ['failure-cases', '\ud83d\udd0e', '\u05e1\u05e4\u05e8\u05d9\u05d9\u05ea \u05db\u05e9\u05dc\u05d9\u05dd', 'Failure Library'], ['cnc-alarms', '\ud83d\udea8', '\u05d0\u05d6\u05e2\u05e7\u05d5\u05ea \u05e9\u05dc \u05d1\u05e7\u05e8\u05d9 CNC', 'CNC Control Alarms'], ['ip-rating', '\ud83d\udca7', '\u05d3\u05d9\u05e8\u05d5\u05d2\u05d9 IP', 'IP Ratings'], ['drawing-compare', '\ud83c\udd9a', '\u05d4\u05e9\u05d5\u05d5\u05d0\u05ea \u05de\u05d4\u05d3\u05d5\u05e8\u05d5\u05ea \u05e9\u05dc \u05e9\u05e8\u05d8\u05d5\u05d8', 'Drawing Revision Compare'], ['material-cert', '\ud83d\udcdc', '\u05d1\u05d3\u05d9\u05e7\u05ea \u05ea\u05e2\u05d5\u05d3\u05ea \u05d7\u05d5\u05de\u05e8', 'Material Certificate Check']] },
      { he: '\u05db\u05dc\u05d9\u05dd \u05d5\u05de\u05d9\u05d3\u05e2', en: 'Tools & Reference', i: [
        ['calc', '\ud83e\uddee', '\u05de\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05dd', 'Calculators'], ['pricing', '\ud83d\udcb0', '\u05ea\u05de\u05d7\u05d9\u05e8', 'Pricing & Cost'], ['glossary', '\ud83d\udcd6', '\u05de\u05d9\u05dc\u05d5\u05df \u05de\u05d5\u05e0\u05d7\u05d9\u05dd', 'Glossary']] }
    ];

    var css = [
      '#mh-menu-btn{display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;background:var(--card,#1c2128);border:1px solid var(--border,#30363d);border-radius:8px;color:var(--text,#e6edf3);cursor:pointer;font:600 13px/1 var(--font,system-ui,sans-serif);padding:7px 11px}',
      '#mh-menu-btn:hover,#mh-menu-btn[aria-expanded="true"]{border-color:var(--blue,#58a6ff)}',
      '#mh-menu-btn .mhm-bars{font-size:16px;line-height:1}',
      '#mh-menu-btn:focus-visible,#mh-menu-panel a:focus-visible{outline:2px solid var(--blue,#58a6ff);outline-offset:2px}',
      '#mh-menu-panel{position:fixed;top:58px;inset-inline-start:12px;z-index:101;width:min(880px,calc(100vw - 24px));max-height:calc(100vh - 72px);overflow-y:auto;padding:12px 16px 14px;background:var(--surface,#161b22);color:var(--text,#e6edf3);border:1px solid var(--border,#30363d);border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.5);font-family:var(--font,system-ui,sans-serif)}',
      '#mh-menu-panel[hidden]{display:none!important}',
      '#mh-menu-panel ul{list-style:none;margin:0;padding:0}',
      '#mh-menu-panel .mhm-cols{column-width:200px;column-gap:20px;margin-top:8px}',
      '#mh-menu-panel .mhm-grp{break-inside:avoid;margin:0 0 14px}',
      '#mh-menu-panel .mhm-h{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted,#8b949e);margin:0 0 4px;padding:0 8px}',
      '#mh-menu-panel a{display:flex;align-items:center;gap:9px;padding:7px 8px;border-radius:8px;color:var(--text,#e6edf3);text-decoration:none;font-size:14px;line-height:1.25;border-inline-start:3px solid transparent}',
      '#mh-menu-panel a:hover{background:var(--card,#1c2128)}',
      '#mh-menu-panel a.mhm-cur{background:var(--card,#1c2128);border-inline-start-color:var(--blue,#58a6ff);font-weight:700}',
      '#mh-menu-panel .mhm-vid .mhm-h{color:var(--blue,#58a6ff)}',
      '#mh-menu-panel .mhm-ext{margin-inline-start:auto;color:var(--muted,#8b949e);font-size:12px}',
      '#mh-menu-panel .mhm-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
      '#mh-menu-panel .mhm-ic{width:28px;flex:0 0 28px;text-align:center;font-size:16px}',
      '#mh-menu-panel .mhm-ic svg{display:block;width:28px;height:28px;direction:ltr;pointer-events:none}',
      '#mh-menu-panel .mhm-top{display:flex;align-items:center;justify-content:space-between;gap:10px}',
      '#mh-menu-panel .mhm-home{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 auto}',
      '#mh-menu-panel .mhm-home li{flex:0 1 auto}',
      '#mh-menu-panel .mhm-home a{white-space:nowrap}',
      '#mh-menu-panel .mhm-x{flex:0 0 auto;width:34px;height:34px;border-radius:8px;border:1px solid var(--border,#30363d);background:var(--card,#1c2128);color:var(--text,#e6edf3);font-size:15px;line-height:1;cursor:pointer}',
      '#mh-menu-panel .mhm-x:hover{border-color:var(--blue,#58a6ff)}',
      '#mh-menu-panel .mhm-x:focus-visible{outline:2px solid var(--blue,#58a6ff);outline-offset:2px}',
      '@media(max-width:700px){#mh-menu-btn .mhm-tx{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}#mh-menu-btn{padding:7px 10px}#mh-menu-panel{inset-inline-start:8px;inset-inline-end:8px;width:auto;top:56px;padding:10px 10px 12px;max-height:calc(100vh - 124px)}#mh-menu-panel .mhm-cols{column-width:150px;column-gap:10px}#mh-menu-panel a{font-size:13px;padding:7px 6px;gap:7px}#mh-menu-panel .mhm-grp{margin-bottom:10px}}',
      '@media print{#mh-menu-btn,#mh-menu-panel{display:none!important}}'
    ].join('\n');
    var st = doc.createElement('style'); st.id = 'mh-menu-css'; st.appendChild(doc.createTextNode(css)); (doc.head || html).appendChild(st);

    function el(tag, attrs, text) { var e = doc.createElement(tag), k; if (attrs) { for (k in attrs) { if (Object.prototype.hasOwnProperty.call(attrs, k)) { e.setAttribute(k, attrs[k]); } } } if (text != null) { e.textContent = text; } return e; }
    function link(href, icon, label, key, ext) {
      var a = el('a', { href: href });
      var ic = el('span', { 'class': 'mhm-ic', 'aria-hidden': 'true' }), sym = /-(course|video)$/.test(key) ? 'course' : key === 'index' ? 'home' : key === 'part' ? 'dfm' : key;
      if (!origin && doc.createElementNS) {   /* the same isometric icons as the home page tiles; the emoji stays as the fallback on another origin */
        var NS = 'http://www.w3.org/2000/svg', sv = doc.createElementNS(NS, 'svg'), us = doc.createElementNS(NS, 'use');
        sv.setAttribute('focusable', 'false'); us.setAttribute('href', '/img/home-icons.svg?v=9e9580ce#hi-' + sym); sv.appendChild(us); ic.appendChild(sv);
      } else { ic.textContent = icon; }
      a.appendChild(ic);
      a.appendChild(el('span', null, label));
      if (ext) {   /* video courses open full screen in a new tab, like the existing "open in full window" buttons */
        a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener');
        a.appendChild(el('span', { 'class': 'mhm-ext', 'aria-hidden': 'true' }, '\u2197'));
        a.appendChild(el('span', { 'class': 'mhm-sr' }, T.newtab));
      }
      if (key === cur) { a.className = 'mhm-cur'; a.setAttribute('aria-current', 'page'); }
      return a;
    }

    var btn = el('button', { id: 'mh-menu-btn', type: 'button', 'aria-haspopup': 'true', 'aria-expanded': 'false', 'aria-controls': 'mh-menu-panel', title: T.title });
    btn.appendChild(el('span', { 'class': 'mhm-bars', 'aria-hidden': 'true' }, '\u2630'));
    btn.appendChild(el('span', { 'class': 'mhm-tx' }, T.btn));

    var panel = el('nav', { id: 'mh-menu-panel', 'aria-label': T.title, dir: HE ? 'rtl' : 'ltr' });   /* own direction: some pages set direction on <body> */
    panel.hidden = true;
    var topRow = el('div', { 'class': 'mhm-top' }), homeUl = el('ul', { 'class': 'mhm-home' }), homeLi = el('li');
    homeLi.appendChild(link(base, '\ud83c\udfe0', T.home, 'index')); homeUl.appendChild(homeLi);
    var smartLi = el('li'); smartLi.appendChild(link(base + 'explore.html', '\ud83e\udded', T.smart, 'explore')); homeUl.appendChild(smartLi);
    var partLi = el('li'); partLi.appendChild(link(base + 'explore.html#part', '\ud83e\udde9', T.part, 'part')); homeUl.appendChild(partLi); topRow.appendChild(homeUl);   /* the process finder lives inside the smart search */
    var xBtn = el('button', { type: 'button', 'class': 'mhm-x', 'aria-label': T.close }, '\u2715'); topRow.appendChild(xBtn); panel.appendChild(topRow);
    var cols = el('div', { 'class': 'mhm-cols' });
    G.forEach(function (g, gi) {
      var grp = el('div', { 'class': g.v ? 'mhm-grp mhm-vid' : 'mhm-grp' }), id = 'mhm-h' + gi;
      grp.appendChild(el('div', { 'class': 'mhm-h', id: id }, HE ? g.he : g.en));
      var ul = el('ul', { 'aria-labelledby': id });
      g.i.forEach(function (it) { if (it[4] && !HE && !it[5]) { return; } var li = el('li'); li.appendChild(link(it[4] ? origin + (HE ? it[4] : it[5]) : base + it[0] + '.html', it[1], HE ? it[2] : it[3], it[0], !!it[4])); ul.appendChild(li); });
      grp.appendChild(ul); cols.appendChild(grp);
    });
    panel.appendChild(cols);

    var logo = tb.querySelector('.logo');
    if (logo && logo.nextSibling) { tb.insertBefore(btn, logo.nextSibling); } else { tb.appendChild(btn); }
    doc.body.appendChild(panel);

    function openMenu() {
      panel.hidden = false; btn.setAttribute('aria-expanded', 'true');
      var c = panel.querySelector('.mhm-cur') || panel.querySelector('a');
      if (c) { try { c.scrollIntoView({ block: 'nearest' }); c.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }
    function closeMenu(refocus) { if (panel.hidden) { return; } panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (refocus) { btn.focus(); } }
    xBtn.addEventListener('click', function () { closeMenu(true); });
    panel.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a'); if (a && a.hash && a.pathname === location.pathname) { closeMenu(false); } });   /* a link to another part of the same page does not reload it */
    btn.addEventListener('click', function () { if (panel.hidden) { openMenu(); } else { closeMenu(true); } });
    doc.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) { closeMenu(false); } });
    doc.addEventListener('keydown', function (e) { if ((e.key === 'Escape' || e.key === 'Esc') && !panel.hidden) { closeMenu(true); } });
  }
})();

/* ---- deep links: page.html#sub=<tab>&f=<title> opens the tab, scrolls to the matching card and marks it.
   Used by the smart search and the top search. Links without "f" behave as before. ---- */
(function(){
  if(window.mhFocus) return;
  function norm(s){ return (s || '').toLowerCase().replace(/[^0-9a-z֐-׿Ѐ-ӿ]+/g, ' ').trim(); }
  function strip(s){ return norm(s).replace(/^(\d+\s+)+/, '').trim(); }
  function vis(e){ return !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length); }
  function find(text, root){
    var q = strip(text); if(q.length < 2) return null;
    var qt = q.split(' ').filter(function(w){ return w.length >= 3; });
    var best = null, bs = 0;
    root.querySelectorAll('.mc-title,.ctitle,.fx-h,h2,h3,h4,summary,th,td,b,strong').forEach(function(e){
      if(!vis(e)) return;
      var t = strip(e.textContent); if(!t || t.length > 160) return;
      var s = 0;
      if(t === q) s = 100;
      else if(t.length >= 4 && t.indexOf(q) >= 0) s = 80 - Math.min(20, (t.length - q.length) / 4);
      else {
        if(t.length >= 4 && (' ' + q + ' ').indexOf(' ' + t + ' ') >= 0) s = 35 + 20 * t.length / q.length;
        if(qt.length){
          var tt = t.split(' '), hit = qt.filter(function(w){ return tt.indexOf(w) >= 0; }).length, sc = hit / qt.length;
          if(hit && sc >= 0.6) s = Math.max(s, 50 * sc + Math.min(8, hit * 2));
        }
      }
      if(!s) return;
      if(/mc-title|ctitle/.test(e.className || '')) s += 8; else if(/^H\d$/.test(e.tagName)) s += 5;
      if(s > bs){ bs = s; best = e; }
    });
    return bs >= 30 ? best : null;
  }
  function mark(e){
    var c = e.closest('.machine-card') || e.closest('tr') || e.closest('details') || e.closest('.card') || e;
    var d = e.closest('details'); if(d && !d.open) d.open = true;
    if(!document.getElementById('mh-focus-css')){
      var st = document.createElement('style'); st.id = 'mh-focus-css';
      st.textContent = '.mh-focus{outline:3px solid #e3b341 !important;outline-offset:3px;border-radius:8px}';
      document.head.appendChild(st);
    }
    c.classList.add('mh-focus');
    try{ c.scrollIntoView({behavior:'smooth', block:'center'}); }catch(x){ c.scrollIntoView(); }
    setTimeout(function(){ c.classList.remove('mh-focus'); }, 4000);
    return c;
  }
  function secOf(sub){
    if(!sub) return null;
    var l = document.querySelectorAll('[id$="-' + sub.replace(/[^\w-]/g, '') + '"]');
    for(var i = 0; i < l.length; i++){ if(/-sec\b|\bsec\b|section/.test(l[i].className || '')) return l[i]; }
    return null;
  }
  function openTab(sub){
    var sec = secOf(sub); if(!sec || sec.classList.contains('active')) return;
    var b = document.querySelector('button[onclick*="\'' + sub.replace(/[^\w-]/g, '') + '\'"]');
    if(b) b.click();
  }
  var timer = null;
  function go(sub, text, rootFn){
    if(timer) clearInterval(timer);
    var n = 0;
    timer = setInterval(function(){
      n++;
      if(sub) openTab(sub);
      if(text){
        var sec = sub ? secOf(sub) : null;
        var root = (sec && vis(sec)) ? sec : (rootFn ? rootFn() : (document.getElementById('main') || document.body));
        var e = null, tl = [].concat(text);
        for(var ti = 0; ti < tl.length && root && !e; ti++){ if(tl[ti]) e = find(tl[ti], root); }
        if(e){ clearInterval(timer); timer = null; mark(e); return; }
      }
      if(n >= (text ? 16 : 2)){ clearInterval(timer); timer = null; }
    }, 250);
  }
  window.mhFocus = function(text, sub){ go(sub || '', text, null); };
  function fromHash(){
    var h = (location.hash || '').slice(1); if(!h || h.indexOf('=') < 0) return;
    var p; try{ p = new URLSearchParams(h); }catch(x){ return; }
    var sub = p.get('sub') || '', f = p.get('f') || '';
    if(sub || f) setTimeout(function(){ go(sub, f, null); }, 350);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromHash); else fromHash();
  window.addEventListener('hashchange', fromHash);
  // top search: carry the clicked result's title along
  document.addEventListener('click', function(ev){
    var a = ev.target && ev.target.closest ? ev.target.closest('.sri') : null; if(!a) return;
    var te = a.querySelector('.sri-he') || a.querySelector('[style*="font-weight:700"]'); var title = te ? te.textContent.trim() : ''; if(!title) return;
    var t2 = a.querySelector('.sri-en'); t2 = t2 ? t2.textContent.trim() : '';
    if(a.tagName === 'A'){
      var h = a.getAttribute('href') || '';
      if(h.indexOf('#sub=') >= 0 && h.indexOf('&f=') < 0) a.setAttribute('href', h + '&f=' + encodeURIComponent(title));
    } else {
      var oc = /navigateToResult\(\s*'[^']*'\s*,\s*'([^']*)'/.exec(a.getAttribute('onclick') || ''), sub = oc ? oc[1] : '';
      setTimeout(function(){ go(sub, [title, t2], function(){ return document.querySelector('.section.active') || document.body; }); }, 500);
    }
  }, true);
})();
