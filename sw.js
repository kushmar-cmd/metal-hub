/* METAL HUB service worker.
   Updates reach everyone who installed the app:
   - Pages, and files whose address has no ?v=: from the server first, checked against the server every time (a 304 costs almost nothing),
     so a change on the site shows on the next visit. A copy is kept, and without a connection the copy is shown.
   - Files whose address carries ?v= (a new version is a new address): the copy at once, refreshed from the server in the background.
   - This file (sw.js) is served with no-cache: the browser finds a new version on the next visit, and it takes over at once (skipWaiting + claim).
   - pwa.js checks the open page again when the app comes back to the screen, and reloads it if the page changed on the server.
   Videos (.mp4) are never stored: they play from the server, and need a connection.
   To change the rules, raise VERSION: the old copies are deleted when the new worker takes over. */
'use strict';
var VERSION = 'v2';
var PAGES = 'mh-pages-' + VERSION;
var ASSETS = 'mh-assets-' + VERSION;
var MAX_PAGES = 400, MAX_ASSETS = 600;
var SHELL = ['/', '/en/', '/manifest.webmanifest', '/en/manifest.webmanifest', '/img/app/icon-192.png', '/img/app/icon-512.png', '/favicon-192.png'];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(PAGES).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return /^mh-/.test(k) && k !== PAGES && k !== ASSETS; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function skip(req, url) {
  if (req.method !== 'GET') { return true; }
  if (url.origin !== self.location.origin) { return true; }
  if (req.headers.has('range')) { return true; }
  if (/\.(mp4|webm|mov|m4a|mp3)$/i.test(url.pathname)) { return true; }
  if (/^\/mcp\/?$/.test(url.pathname) || /\.php$/i.test(url.pathname)) { return true; }
  if (/^\/\.well-known\//.test(url.pathname)) { return true; }
  return false;
}

function trim(name, max) {
  return caches.open(name).then(function (c) {
    return c.keys().then(function (keys) {
      if (keys.length <= max) { return; }
      return Promise.all(keys.slice(0, keys.length - max).map(function (k) { return c.delete(k); }));
    });
  });
}

function offline(url) {
  var en = /^\/en(\/|$)/.test(url.pathname);
  var html = en
    ? '<!DOCTYPE html><html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline | METAL HUB</title></head><body style="margin:0;font:16px/1.6 system-ui,sans-serif;background:#0d1117;color:#e6edf3;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px"><div><h1 style="color:#fde047;font-size:22px">No connection</h1><p>This page has not been opened on this device yet, so it is not saved for offline use.</p><p><a style="color:#fde047" href="/en/">Home page</a></p></div></body></html>'
    : '<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>אין חיבור | METAL HUB</title></head><body style="margin:0;font:16px/1.6 system-ui,sans-serif;background:#0d1117;color:#e6edf3;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px"><div><h1 style="color:#fde047;font-size:22px">אין חיבור לרשת</h1><p>הדף הזה עוד לא נפתח במכשיר הזה, ולכן הוא לא שמור לשימוש בלי רשת.</p><p><a style="color:#fde047" href="/">לדף הבית</a></p></div></body></html>';
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

self.addEventListener('fetch', function (event) {
  var req = event.request, url = new URL(req.url);
  if (skip(req, url)) { return; }
  var isPage = req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') !== -1;
  if (isPage) {
    event.respondWith(fetch(req).then(function (res) {
      if (res && res.ok && res.type === 'basic') {
        var copy = res.clone();
        caches.open(PAGES).then(function (c) { return c.put(req, copy); }).then(function () { return trim(PAGES, MAX_PAGES); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: false }).then(function (hit) {
        return hit || caches.match(req, { ignoreSearch: true }).then(function (hit2) { return hit2 || offline(url); });
      });
    }));
    return;
  }
  var versioned = /[?&]v=/.test(url.search);
  if (!versioned) {
    // from the server, checked every time; the copy only without a connection
    event.respondWith(fetch(new Request(req, { cache: 'no-cache' })).then(function (res) {
      if (res && res.ok && res.type === 'basic') {
        var copy = res.clone();
        caches.open(ASSETS).then(function (c) { return c.put(req, copy); }).then(function () { return trim(ASSETS, MAX_ASSETS); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || Response.error(); });
    }));
    return;
  }
  // versioned: the copy at once, refreshed in the background
  event.respondWith(caches.open(ASSETS).then(function (c) {
    return c.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') { c.put(req, res.clone()).then(function () { return trim(ASSETS, MAX_ASSETS); }); }
        return res;
      });
      if (hit) { try { event.waitUntil(net.catch(function () {})); } catch (e) { /* the refresh still runs */ } return hit; }
      return net;
    });
  }));
});
