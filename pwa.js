/* METAL HUB as an installable app: registers the service worker (sw.js) and keeps an installed app up to date.
   The manifest and the icons are linked in each page's <head>.
   An installed app can stay open in the background for days. When it comes back to the screen after 30 s or more:
   - it asks the browser to look for a new sw.js;
   - in the installed app only (not in a browser tab), it asks the server whether this page changed since it was loaded
     (ETag / Last-Modified), and reloads it if so. A page that did not change is left as it is. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) { return; }
  if (location.protocol !== 'https:' && location.hostname !== 'localhost') { return; }
  var reg = null, first = null, hiddenAt = 0, busy = false;
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  function stamp() {
    return fetch(location.pathname + location.search, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      if (!r.ok) { return null; }
      var s = (r.headers.get('etag') || '') + '|' + (r.headers.get('last-modified') || '');
      return s === '|' ? null : s;
    }).catch(function () { return null; });
  }
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).then(function (r) { reg = r; }).catch(function () { /* the site works without it */ });
    if (standalone) { stamp().then(function (s) { first = s; }); }
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); return; }
    if (!hiddenAt || Date.now() - hiddenAt < 30000) { hiddenAt = 0; return; }
    hiddenAt = 0;
    if (reg) { reg.update().catch(function () {}); }
    if (!standalone || busy || first === null) { return; }
    busy = true;
    stamp().then(function (s) {
      busy = false;
      if (s && s !== first) { location.reload(); }
    });
  });
})();
