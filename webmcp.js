/*! METAL HUB - WebMCP tools for in-browser AI agents (navigator.modelContext).
 *  search_metal_hub: search the site index; open_page: go to a METAL HUB page.
 *  Does nothing in browsers without WebMCP. */
(function () {
  'use strict';
  // Agents may inject navigator.modelContext after this script runs: retry for a few seconds.
  var tries = 0;
  (function waitForModelContext() {
    if (navigator.modelContext) { init(navigator.modelContext); return; }
    if (++tries <= 20) { setTimeout(waitForModelContext, 250); }
  })();
  function init(mc) {
  if (window.__mhWebMCP) { return; }
  window.__mhWebMCP = true;
  var EN = location.pathname.indexOf('/en/') === 0;
  var PRE = EN ? '/en/' : '/';
  var idx = null;
  function loadIndex() {
    if (!idx) { idx = fetch('/search-index.json').then(function (r) { return r.json(); }); }
    return idx;
  }
  function text(o) { return { content: [{ type: 'text', text: typeof o === 'string' ? o : JSON.stringify(o, null, 2) }] }; }
  var tools = [
    {
      name: 'search_metal_hub',
      description: 'Search the METAL HUB mechanical engineering knowledge base (Hebrew and English): materials, glossary terms, GD&T, tolerances, threads, welding, heat treatment, machining. Returns entries with a short summary and a page link.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Search text in Hebrew or English, e.g. "Ti-6Al-4V", "H7/g6", "true position".' },
          limit: { type: 'integer', minimum: 1, maximum: 25, description: 'Maximum results (default 10).' }
        },
        required: ['query']
      },
      annotations: { readOnlyHint: true },
      execute: function (args) {
        var q = String((args && args.query) || '').toLowerCase().trim();
        var limit = Math.max(1, Math.min(25, parseInt(args && args.limit, 10) || 10));
        if (!q) { return Promise.resolve(text('query is required')); }
        var terms = q.split(/\s+/);
        return loadIndex().then(function (data) {
          var hits = [];
          data.forEach(function (e) {
            var name = ((e.he || '') + ' ' + (e.en || '')).toLowerCase();
            var all = name + ' ' + ((e.cat || '') + ' ' + (e.def || '') + ' ' + (e.sub || '')).toLowerCase();
            var s = 0;
            for (var i = 0; i < terms.length; i++) {
              if (all.indexOf(terms[i]) < 0) { return; }
              s += name.indexOf(terms[i]) >= 0 ? 3 : 1;
            }
            if (name.indexOf(q) >= 0) { s += 5; }
            hits.push([s, e]);
          });
          hits.sort(function (a, b) { return b[0] - a[0]; });
          return text({ query: q, results: hits.slice(0, limit).map(function (h) {
            var e = h[1];
            return { name_he: e.he, name_en: e.en, category: e.cat, summary: e.def,
                     url: location.origin + PRE + (e.tab ? e.tab + '.html' : '') };
          }) });
        });
      }
    },
    {
      name: 'open_page',
      description: 'Open a METAL HUB page in this tab, e.g. "materials", "gdt", "tol", "calc", "glossary", "threads", "welding", "machines", or a path such as "materials/1-2312-p20-s-mold-steel.html".',
      inputSchema: {
        type: 'object',
        properties: { page: { type: 'string', description: 'Page name or site-relative path.' } },
        required: ['page']
      },
      execute: function (args) {
        var p = String((args && args.page) || '').trim().replace(/^\/+/, '').replace(/^en\//, '');
        if (!/^[a-z0-9\-\/]+(\.html)?$/i.test(p) || p.indexOf('..') >= 0) { return Promise.resolve(text('Invalid page name')); }
        if (!/\.html$/.test(p)) { p += '.html'; }
        var url = PRE + p;
        setTimeout(function () { location.href = url; }, 50);
        return Promise.resolve(text('Opening ' + location.origin + url));
      }
    }
  ];
  try {
    if (typeof mc.registerTool === 'function') { tools.forEach(function (t) { mc.registerTool(t); }); }
    else if (typeof mc.provideContext === 'function') { mc.provideContext({ tools: tools }); }
  } catch (err) { /* ignore: agent support is optional */ }
  }
})();
