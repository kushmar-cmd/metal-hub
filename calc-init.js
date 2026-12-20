/* METAL HUB - calculators show a result as soon as the page loads: for every result box that is still empty ("—"),
   fire the calculator once with the default values already in its fields. Nothing changes once the visitor types. */
(function () {
  var EMPTY = /^\s*[—–-]?\s*$/;
  var isRes = function (el) { return /(res|result)\d*$/i.test(el.id) && el.id !== 'xresults'; };
  var fire = function (el, type) { try { el.dispatchEvent(new Event(type, { bubbles: true })); } catch (e) {} };
  function boxOf(el) {
    var b = el.parentElement;
    for (var i = 0; b && i < 5; i++, b = b.parentElement) { if (b.querySelector('input:not([type=search]):not([type=hidden]),select')) { return b; } }
    return null;
  }
  function run() {
    var list = Array.prototype.filter.call(document.querySelectorAll('[id]'), function (el) { return isRes(el) && EMPTY.test(el.textContent); });
    list.forEach(function (el) {
      if (!EMPTY.test(el.textContent)) { return; }
      var box = boxOf(el); if (!box) { return; }
      var fields = Array.prototype.slice.call(box.querySelectorAll('input:not([type=search]):not([type=hidden]),select'));
      for (var i = 0; i < fields.length && EMPTY.test(el.textContent); i++) { fire(fields[i], 'input'); }
      for (i = 0; i < fields.length && EMPTY.test(el.textContent); i++) { fire(fields[i], 'change'); }
    });
  }
  var go = function () { setTimeout(run, 60); };
  if (document.readyState === 'complete') { go(); } else { window.addEventListener('load', go); }
})();
