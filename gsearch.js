/* The search box at the top of every page sends the visitor to the smart search (explore.html), with the query already run there.
   Typing shows one suggestion under the box; Enter or a click on it opens the smart search. The old results window is switched off. */
(function () {
  var inp = document.getElementById("gsearch");
  if (!inp) { return; }
  var en = /^\/en\//.test(location.pathname) || document.documentElement.lang === "en";
  var base = en ? "/en/explore.html" : "/explore.html";
  inp.placeholder = en ? "🔍 Smart search — materials, terms, machines..." : "🔍 חיפוש חכם — חומרים, מונחים, מכונות...";
  inp.setAttribute("aria-label", en ? "Smart search" : "חיפוש חכם");
  inp.setAttribute("enterkeyhint", "search");
  var st = document.createElement("style");
  st.textContent = "#soverlay{display:none!important}" +
    "#gs-hint{position:fixed;z-index:120;display:none;box-sizing:border-box;padding:9px 12px;border-radius:8px;background:var(--card,#161b22);color:var(--text,#e6edf3);border:1px solid var(--blue,#58a6ff);font-size:13px;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.25);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    "#gs-hint b{color:var(--blue,#58a6ff)}#gs-hint:hover,#gs-hint:focus{outline:none;background:var(--bg,#0d1117)}";
  document.head.appendChild(st);
  var hint = document.createElement("a");
  hint.id = "gs-hint";
  hint.dir = en ? "ltr" : "rtl";
  document.body.appendChild(hint);
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var urlOf = function (v) { return base + "?q=" + encodeURIComponent(v); };
  function place() {
    var r = inp.getBoundingClientRect();
    hint.style.top = Math.round(r.bottom + 6) + "px";
    var w = Math.max(r.width, 220);
    hint.style.width = Math.min(w, window.innerWidth - 16) + "px";
    var left = en ? r.left : r.right - Math.min(w, window.innerWidth - 16);
    hint.style.left = Math.round(Math.max(8, Math.min(left, window.innerWidth - 8 - Math.min(w, window.innerWidth - 16)))) + "px";
  }
  function show() {
    var v = inp.value.replace(/^\s+|\s+$/g, "");
    if (!v) { hint.style.display = "none"; return; }
    hint.href = urlOf(v);
    hint.innerHTML = (en ? "Smart search: <b>" + esc(v) + "</b> ↵" : "חיפוש חכם: <b>" + esc(v) + "</b> ↵");
    place();
    hint.style.display = "block";
  }
  function go() {
    var v = inp.value.replace(/^\s+|\s+$/g, "");
    if (v) { location.href = urlOf(v); }
  }
  // listeners in the capture phase run before the page's own ones on the box, and stop them
  inp.addEventListener("input", function (e) { e.stopImmediatePropagation(); show(); }, true);
  inp.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); e.stopImmediatePropagation(); go(); }
    else if (e.key === "Escape") { inp.value = ""; hint.style.display = "none"; }
    else if (e.key === "ArrowDown" && hint.style.display === "block") { e.preventDefault(); hint.focus(); }
  }, true);
  inp.addEventListener("focus", show);
  inp.addEventListener("blur", function () { setTimeout(function () { if (document.activeElement !== hint) { hint.style.display = "none"; } }, 200); });
  hint.addEventListener("blur", function () { setTimeout(function () { if (document.activeElement !== inp) { hint.style.display = "none"; } }, 200); });
  window.addEventListener("resize", function () { if (hint.style.display === "block") { place(); } });
  window.addEventListener("scroll", function () { if (hint.style.display === "block") { place(); } }, { passive: true });
})();
