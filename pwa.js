/* METAL HUB as an installable app: registers the service worker (sw.js). The manifest and the icons are linked in each page's <head>. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) { return; }
  if (location.protocol !== 'https:' && location.hostname !== 'localhost') { return; }
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () { /* the site works without it */ });
  });
})();
