/* The search box at the top of every page sends the visitor to the smart search (explore.html), with the query already run there.
   Typing shows up to 7 suggestions (topic pages, materials, terms, course chapters, machine models, site items, from suggest.json, built by
   .github/tools/build-suggest.py) and, last, a line that runs the smart search on what was typed.
   A topic page whose name matches comes first and opens the page itself.
   Arrow keys move through the list, Enter opens the marked line (or the smart search when nothing is marked).
   The suggestion list is loaded the first time the box gets focus. The old results window is switched off. */
(function () {
  var inp = document.getElementById("gsearch");
  if (!inp) { return; }
  var en = /^\/en\//.test(location.pathname) || document.documentElement.lang === "en";
  var base = en ? "/en/explore.html" : "/explore.html";
  var PH_FULL = en ? "🔍 Smart search — materials, terms, machines..." : "🔍 חיפוש חכם — חומרים, מונחים, מכונות...";
  var PH_STEPS = en ? ["🔍 Smart search", "🔍 Search", "🔍"] : ["🔍 חיפוש חכם", "🔍 חיפוש", "🔍"];
  inp.placeholder = PH_FULL;
  inp.setAttribute("aria-label", en ? "Smart search" : "חיפוש חכם");
  inp.setAttribute("enterkeyhint", "search");
  inp.setAttribute("autocomplete", "off");
  inp.setAttribute("role", "combobox");
  inp.setAttribute("aria-autocomplete", "list");
  inp.setAttribute("aria-expanded", "false");
  inp.setAttribute("aria-controls", "gs-hint");

  // a placeholder that does not fit the box is replaced by a shorter one, so it is never cut in the middle of a word
  var meas = null;
  function fitPh() {
    var w = inp.clientWidth;
    if (!w) { return; }
    var cs = getComputedStyle(inp);
    meas = meas || document.createElement("canvas").getContext("2d");
    meas.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    var room = w - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - 4;
    var L = [PH_FULL].concat(PH_STEPS), i = 0;
    while (i < L.length - 1 && meas.measureText(L[i]).width > room) { i++; }
    inp.placeholder = L[i];
  }

  var st = document.createElement("style");
  st.textContent = "#soverlay{display:none!important}" +
    "#gs-hint{position:fixed;z-index:120;display:none;box-sizing:border-box;margin:0;padding:4px;list-style:none;border-radius:8px;background:var(--card,#161b22);color:var(--text,#e6edf3);border:1px solid var(--blue,#58a6ff);font-size:13px;box-shadow:0 6px 18px rgba(0,0,0,.25);max-height:70vh;overflow-y:auto}" +
    "#gs-hint a{display:flex;align-items:baseline;gap:8px;padding:7px 8px;border-radius:6px;color:inherit;text-decoration:none;min-height:24px}" +
    "#gs-hint a .gs-i{flex:none;width:1.4em;text-align:center}" +
    "#gs-hint a .gs-t{flex:1 1 auto;min-width:0}" +
    "#gs-hint a .gs-l{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    "#gs-hint a .gs-s{display:block;font-size:11px;color:var(--muted,#8b949e);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    "#gs-hint a.gs-go{border-top:1px solid var(--border,#30363d);border-radius:0 0 6px 6px;margin-top:2px}" +
    "#gs-hint a.gs-go:first-child{border-top:0;margin-top:0;border-radius:6px}" +
    "#gs-hint b{color:var(--blue,#58a6ff)}" +
    "#gs-hint a:hover,#gs-hint a.gs-on{background:var(--bg,#0d1117);outline:none}" +
    "#gs-hint a.gs-on{box-shadow:inset 0 0 0 1px var(--blue,#58a6ff)}";
  document.head.appendChild(st);
  var box = document.createElement("div");
  box.id = "gs-hint";
  box.setAttribute("role", "listbox");
  box.dir = en ? "ltr" : "rtl";
  document.body.appendChild(box);

  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  var urlOf = function (v) { return base + "?q=" + encodeURIComponent(v); };
  var ICON = { m: "🧱", t: "📘", x: "⚙️", i: "📄", p: "📂", c: "🎬" };
  var KIND = en ? { m: "Material", t: "Term", x: "Machine model", i: "On the site", p: "Topic page", c: "Video course chapter" } : { m: "חומר", t: "מונח", x: "דגם מכונה", i: "בעמודי האתר", p: "עמוד נושא", c: "פרק בקורס וידאו" };

  // the same letters match with or without niqqud, final letters, hyphens and case
  var FIN = { "ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ" };
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[\u0591-\u05c7]/g, "").replace(/[ךםןףץ]/g, function (c) { return FIN[c]; })
      .replace(/[-\u2010-\u2014_]/g, "");
  }
  function words(s) { return norm(s).split(/[\s,\/()·;:"'״׳+|.]+/).filter(Boolean); }

  var DATA = null, loading = false;
  function load() {
    if (DATA || loading || !window.fetch) { return; }
    loading = true;
    fetch(en ? "/en/suggest.json?v=11" : "/suggest.json?v=11").then(function (r) { return r.ok ? r.json() : []; }).then(function (L) {
      DATA = L.map(function (e) {
        var lw = words(e[0]), nm = /[tcx]/.test(e[2]) ? String(e[3] || "").split("||")[0].split("|").map(function (x) { return words(x).join(" "); }).filter(Boolean) : [];   // nm: the other names of the whole name
        return { nm: nm, l: e[0], s: e[1] || "", k: e[2], u: e[4] || "", ic: e[5] || "", nl: norm(e[0]), lw: lw, w: lw.concat(e[2] === "p" ? [] : words(e[1]), words(e[3] || "")) };
      });
      loading = false;
      if (document.activeElement === inp) { show(); }
    }).catch(function () { loading = false; });
  }

  var RANK = { p: -1, m: 0, x: 0, t: 1, c: 2, i: 3 };
  function find(v) {
    if (!DATA) { return []; }
    var q = norm(v).replace(/^\s+|\s+$/g, ""), qw = words(v), qj = qw.join(" ");
    if (!qw.length) { return []; }
    var res = [], i, j, d, sc;
    for (i = 0; i < DATA.length; i++) {
      d = DATA[i];
      sc = -1;
      if (d.nm.indexOf(qj) >= 0) { sc = d.k === "t" ? -0.5 : 0; }   // another name for the same thing: אנודייז is אילגון in the glossary
      else if (d.nl.indexOf(q) === 0) { sc = 0; }
      else {
        var all = true, inLabel = true, exact = qw.length === 1;
        for (j = 0; j < qw.length && all; j++) {
          var w = qw[j], hitL = false, hit = false, k;
          for (k = 0; k < d.lw.length; k++) { if (d.lw[k].indexOf(w) === 0) { hitL = true; if (exact && d.lw[k] !== w) { exact = d.lw.indexOf(w) >= 0; } break; } }
          if (hitL) { hit = true; } else { for (k = 0; k < d.w.length; k++) { if (d.w[k].indexOf(w) === 0) { hit = true; break; } } }
          if (!hit) { all = false; }
          if (!hitL) { inLabel = false; }
        }
        if (all) { sc = inLabel ? (exact ? 1 : 2) : 3; }
        else if (q.length >= 3 && d.nl.indexOf(q) > 0) { sc = 4; }
      }
      if (sc > -1) { res.push({ d: d, sc: sc, ix: d.k === "c" ? Math.max(0, d.nm.indexOf(qj)) : 0 }); }   // ix: a chapter's first keywords are its main ones
    }
    // a topic page that matches by its name comes first; then whole-label and label-word matches: the shortest name first;
    // matches in the second line only: materials and machines first
    // chapters stand after the other lines of the same rank
    res.forEach(function (r) { if (r.d.k === "c") { r.sc += 0.5; } });
    res.forEach(function (r) { if (r.d.k === "p" && r.sc <= 2) { r.sc = -1; } });
    res.sort(function (a, b) { return a.sc - b.sc || (a.d.k === "c" && b.d.k === "c" ? a.ix - b.ix : 0) || (a.sc < 2.5 ? a.d.l.length - b.d.l.length || RANK[a.d.k] - RANK[b.d.k] : RANK[a.d.k] - RANK[b.d.k] || a.d.l.length - b.d.l.length); });
    // at most two chapters, and the best one is always among the seven lines
    var out = [], nc = 0, first = null;
    res.forEach(function (r) { if (r.d.k === "c") { if (r.sc > 1.5) { return; } first = first || r.d; if (++nc > 2) { return; } } out.push(r.d); });
    if (first && out.indexOf(first) > 6) { out.splice(out.indexOf(first), 1); out.splice(6, 0, first); }
    return out.slice(0, 7);
  }

  var on = -1;
  function links() { return box.querySelectorAll("a"); }
  function mark(n) {
    var L = links(), i;
    on = n;
    for (i = 0; i < L.length; i++) { L[i].classList.toggle("gs-on", i === n); L[i].setAttribute("aria-selected", i === n ? "true" : "false"); }
    if (n >= 0 && L[n]) { inp.setAttribute("aria-activedescendant", L[n].id); if (L[n].scrollIntoView) { L[n].scrollIntoView({ block: "nearest" }); } }
    else { inp.removeAttribute("aria-activedescendant"); }
  }
  function place() {
    var r = inp.getBoundingClientRect();
    box.style.top = Math.round(r.bottom + 6) + "px";
    var w = Math.min(Math.max(r.width, 300), window.innerWidth - 16);
    box.style.width = w + "px";
    var left = en ? r.left : r.right - w;
    box.style.left = Math.round(Math.max(8, Math.min(left, window.innerWidth - 8 - w))) + "px";
  }
  function hide() { box.style.display = "none"; inp.setAttribute("aria-expanded", "false"); on = -1; inp.removeAttribute("aria-activedescendant"); }
  function show() {
    var v = inp.value.replace(/^\s+|\s+$/g, "");
    if (!v) { hide(); return; }
    load();
    var L = find(v), h = "", i;
    for (i = 0; i < L.length; i++) {
      h += '<a id="gs-o' + i + '" role="option" href="' + esc(L[i].u || urlOf(L[i].l)) + '" title="' + esc(KIND[L[i].k]) + '"><span class="gs-i" aria-hidden="true">' + (L[i].ic || ICON[L[i].k]) + '</span><span class="gs-t"><span class="gs-l">' + esc(L[i].l) + '</span>' +
        (L[i].s ? '<span class="gs-s">' + esc(L[i].s) + '</span>' : '') + '</span></a>';
    }
    h += '<a id="gs-o' + L.length + '" role="option" class="gs-go" href="' + esc(urlOf(v)) + '"><span class="gs-i" aria-hidden="true">🔍</span><span class="gs-t"><span class="gs-l">' +
      (en ? "Smart search: <b>" + esc(v) + "</b> ↵" : "חיפוש חכם: <b>" + esc(v) + "</b> ↵") + '</span></span></a>';
    box.innerHTML = h;
    on = -1;
    place();
    box.style.display = "block";
    inp.setAttribute("aria-expanded", "true");
  }
  function go() {
    var L = links();
    if (on >= 0 && L[on]) { location.href = L[on].href; return; }
    var v = inp.value.replace(/^\s+|\s+$/g, "");
    if (v) { location.href = urlOf(v); }
  }
  // listeners in the capture phase run before the page's own ones on the box, and stop them
  inp.addEventListener("input", function (e) { e.stopImmediatePropagation(); show(); }, true);
  inp.addEventListener("keydown", function (e) {
    var open = box.style.display === "block", n = links().length;
    if (e.key === "Enter") { e.preventDefault(); e.stopImmediatePropagation(); go(); }
    else if (e.key === "Escape") { if (open) { hide(); } else { inp.value = ""; } }
    else if (e.key === "ArrowDown" && open && n) { e.preventDefault(); mark(on < n - 1 ? on + 1 : 0); }
    else if (e.key === "ArrowUp" && open && n) { e.preventDefault(); mark(on > 0 ? on - 1 : n - 1); }
  }, true);
  inp.addEventListener("focus", function () { load(); show(); });
  inp.addEventListener("blur", function () { setTimeout(function () { if (!box.contains(document.activeElement)) { hide(); } }, 200); });
  box.addEventListener("mousedown", function (e) { e.preventDefault(); });   // a click on a line does not blur the box first
  box.addEventListener("focusout", function () { setTimeout(function () { if (document.activeElement !== inp && !box.contains(document.activeElement)) { hide(); } }, 200); });
  var tR = null;
  window.addEventListener("resize", function () { clearTimeout(tR); tR = setTimeout(fitPh, 150); if (box.style.display === "block") { place(); } });
  window.addEventListener("scroll", function () { if (box.style.display === "block") { place(); } }, { passive: true });
  fitPh();
  if (document.readyState !== "complete") { window.addEventListener("load", fitPh); }
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(fitPh); }
})();
