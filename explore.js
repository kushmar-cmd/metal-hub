/*! METAL HUB - smart search and concept links (explore.js) - search engine v3 (site page items, topic files).
 *  Loaded by /explore.html and /en/explore.html together with the data file (explore-data.js). Self-contained.
 *  Language comes from <html lang>. Every link between concepts is computed here from the existing texts. */
(function () {
  'use strict';
  if (window.__mhExplore) { return; }
  window.__mhExplore = true;
  function run() { try { init(); } catch (e) { if (window.console && console.warn) { console.warn('[explore]', e); } } }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }

  function init() {
    var D = window.MH_EXPLORE, root = document.getElementById('xroot');
    if (!D || !root) { return; }
    var MATS = D.mats, GLOS = D.glos, CALCS = D.calcs || [], CTABS = D.ctabs || {}, LEARN = window.MH_LEARN || {}, lastRandom = -1, ITEMS = D.items || [], REL = D.rel || { t: [], i: [], m: [] };
    function learnOf(i) { var g = GLOS[i]; return g ? LEARN[g.he] : null; }
    var HE = (document.documentElement.getAttribute('lang') || 'he').toLowerCase().indexOf('he') === 0;
    var P = HE ? '/' : '/en/';
    var L = HE ? {
      noRes: '\u05dc\u05d0 \u05e0\u05de\u05e6\u05d0\u05d5 \u05ea\u05d5\u05e6\u05d0\u05d5\u05ea. \u05e0\u05e1\u05d4 \u05de\u05d9\u05dc\u05d4 \u05d0\u05d7\u05e8\u05ea, \u05d0\u05d5 \u05d0\u05ea \u05d4\u05ea\u05e8\u05d2\u05d5\u05dd \u05e9\u05dc\u05d4.', found: function (n) { return '\u05e0\u05de\u05e6\u05d0\u05d5 ' + n + ' \u05ea\u05d5\u05e6\u05d0\u05d5\u05ea. \u05de\u05d5\u05e6\u05d2\u05d5\u05ea \u05d4\u05d8\u05d5\u05d1\u05d5\u05ea \u05d1\u05d9\u05d5\u05ea\u05e8 \u05de\u05db\u05dc \u05e1\u05d5\u05d2.'; },
      gMat: '\u05d7\u05d5\u05de\u05e8\u05d9\u05dd', gTerm: '\u05de\u05d5\u05e0\u05d7\u05d9\u05dd', gCat: '\u05e0\u05d5\u05e9\u05d0\u05d9\u05dd \u05d1\u05d0\u05ea\u05e8', catSub: '\u05d4\u05d3\u05e3 \u05d1\u05d0\u05ea\u05e8 (\u05e0\u05e4\u05ea\u05d7 \u05d1\u05dc\u05e9\u05d5\u05e0\u05d9\u05ea \u05d7\u05d3\u05e9\u05d4)', hint: '\u05d1\u05d7\u05e8 \u05ea\u05d5\u05e6\u05d0\u05d4 \u05db\u05d3\u05d9 \u05dc\u05e8\u05d0\u05d5\u05ea \u05d0\u05ea \u05d4\u05db\u05e8\u05d8\u05d9\u05e1 \u05e9\u05dc\u05d4 \u05d5\u05d4\u05e7\u05e9\u05e8\u05d9\u05dd \u05e9\u05dc\u05d4.',
      trail: '\u05e0\u05ea\u05d9\u05d1 \u05d4\u05dc\u05d9\u05de\u05d5\u05d3:', panel: '\u05de\u05e7\u05d5\u05e9\u05e8 \u05dc...', none: '\u05d0\u05d9\u05df \u05e2\u05d3\u05d9\u05d9\u05df \u05e7\u05e9\u05e8\u05d9\u05dd \u05dc\u05e4\u05e8\u05d9\u05d8 \u05d4\u05d6\u05d4.',
      eq: '\u05e9\u05e7\u05d9\u05dc\u05d5\u05ea \u05d1\u05ea\u05e7\u05e0\u05d9\u05dd (\u05dc\u05d7\u05e5 \u05db\u05d3\u05d9 \u05dc\u05d7\u05e4\u05e9 \u05d0\u05ea \u05d4\u05e1\u05d9\u05de\u05d5\u05df)', stds: '\u05ea\u05e7\u05e0\u05d9\u05dd: ', topics: '\u05e0\u05d5\u05e9\u05d0\u05d9\u05dd \u05e7\u05e9\u05d5\u05e8\u05d9\u05dd \u05d1\u05d0\u05ea\u05e8', heat: '\u05d8\u05d9\u05e4\u05d5\u05dc \u05d7\u05d5\u05dd', weld: '\u05e8\u05d9\u05ea\u05d5\u05da', mach: '\u05e2\u05d9\u05d1\u05d5\u05d3 \u05de\u05db\u05e0\u05d9', corr: '\u05e7\u05d5\u05e8\u05d5\u05d6\u05d9\u05d4', coat: '\u05e6\u05d9\u05e4\u05d5\u05d9\u05d9\u05dd', std: '\u05ea\u05e7\u05e0\u05d9\u05dd',
      termsIn: '\u05de\u05d5\u05e0\u05d7\u05d9\u05dd \u05e9\u05de\u05d5\u05e4\u05d9\u05e2\u05d9\u05dd \u05d1\u05d7\u05d5\u05de\u05e8', similar: '\u05d7\u05d5\u05de\u05e8\u05d9\u05dd \u05d3\u05d5\u05de\u05d9\u05dd', videos: '\u05e1\u05e8\u05d8\u05d5\u05e0\u05d9 \u05d4\u05d3\u05e8\u05db\u05d4', calc: '\u05de\u05d7\u05e9\u05d1\u05d5\u05df \u05de\u05d4\u05d9\u05e8 \u05e2\u05dd \u05e0\u05ea\u05d5\u05e0\u05d9 \u05d4\u05d7\u05d5\u05de\u05e8', calcNote: '(Vc \u05de\u05d4\u05e8\u05e9\u05d5\u05de\u05d4: ', calcFull: '\u05d4\u05de\u05d7\u05e9\u05d1\u05d5\u05df \u05d4\u05de\u05dc\u05d0 \u05d1\u05d0\u05ea\u05e8',
      seeAlso: '\u05e8\u05d0\u05d4 \u05d2\u05dd (\u05de\u05d5\u05e9\u05d2\u05d9\u05dd \u05e9\u05d4\u05d4\u05d2\u05d3\u05e8\u05d4 \u05e0\u05e9\u05e2\u05e0\u05ea \u05e2\u05dc\u05d9\u05d4\u05dd)', inDefs: '\u05de\u05d5\u05e4\u05d9\u05e2 \u05d1\u05d4\u05d2\u05d3\u05e8\u05d5\u05ea \u05e9\u05dc', matsMention: '\u05d7\u05d5\u05de\u05e8\u05d9\u05dd \u05e9\u05de\u05d5\u05d6\u05db\u05e8 \u05d1\u05d4\u05dd', topicOf: '\u05e0\u05d5\u05e9\u05d0 \u05d1\u05d0\u05ea\u05e8 (', pageOf: ' \u2014 \u05d4\u05d3\u05e3 \u05d1\u05d0\u05ea\u05e8',
      learn: '\u05d8\u05d9\u05e4\u05ea \u05dc\u05d9\u05de\u05d5\u05d3', lWhy: '\ud83d\udca1 \u05dc\u05de\u05d4 \u05d6\u05d4 \u05d7\u05e9\u05d5\u05d1', lEx: '\ud83e\uddee \u05d3\u05d5\u05d2\u05de\u05d4', lMis: '\u26a0\ufe0f \u05d8\u05e2\u05d5\u05ea \u05e0\u05e4\u05d5\u05e6\u05d4', lNote: '\u05e0\u05d5\u05e1\u05d7 \u05d1\u05e2\u05d6\u05e8\u05ea AI \u05d5\u05e0\u05d1\u05d3\u05e7 \u05de\u05d5\u05dc \u05de\u05e7\u05d5\u05e8\u05d5\u05ea. \u05dc\u05e4\u05e0\u05d9 \u05d9\u05d9\u05e9\u05d5\u05dd \u05d1\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8 \u05d1\u05d3\u05d5\u05e7 \u05de\u05d5\u05dc \u05d4\u05ea\u05e7\u05df \u05d0\u05d5 \u05d4\u05e0\u05d5\u05d4\u05dc \u05e9\u05dc\u05da.', lRand: '\ud83c\udfb2 \u05e2\u05d5\u05d3 \u05db\u05e8\u05d8\u05d9\u05e1 \u05dc\u05d9\u05de\u05d5\u05d3', lBar: '\u05dc\u05de\u05d9\u05d3\u05d4:', galBtn: function (n) { return '\ud83d\udca1 \u05db\u05e8\u05d8\u05d9\u05e1\u05d9 \u05dc\u05d9\u05de\u05d5\u05d3 (' + n + ')'; }, randBtn: '\ud83c\udfb2 \u05d4\u05e4\u05ea\u05e2 \u05d0\u05d5\u05ea\u05d9', galTitle: function (n) { return '\ud83d\udca1 \u05db\u05e8\u05d8\u05d9\u05e1\u05d9 \u05dc\u05d9\u05de\u05d5\u05d3 (' + n + ')'; }, galSub: '\u05dc\u05d7\u05e5 \u05e2\u05dc \u05de\u05d5\u05e9\u05d2 \u05db\u05d3\u05d9 \u05dc\u05e4\u05ea\u05d5\u05d7 \u05d0\u05ea \u05d4\u05db\u05e8\u05d8\u05d9\u05e1 \u05e9\u05dc\u05d5.',
      more: function (n) { return '\u05d4\u05e6\u05d2 \u05e2\u05d5\u05d3 (' + n + ')'; }, weak: function (n) { return '\u05d4\u05e6\u05d2 \u05d2\u05dd ' + n + ' \u05d4\u05ea\u05d0\u05de\u05d5\u05ea \u05d7\u05dc\u05e9\u05d5\u05ea \u05d9\u05d5\u05ea\u05e8 (\u05d4\u05de\u05d9\u05dc\u05d4 \u05de\u05d5\u05e4\u05d9\u05e2\u05d4 \u05e8\u05e7 \u05d1\u05ea\u05d5\u05da \u05d4\u05d8\u05e7\u05e1\u05d8)'; }, gCalc: '\u05de\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05dd', gVid: '\u05e1\u05e8\u05d8\u05d5\u05e0\u05d9 \u05d4\u05d3\u05e8\u05db\u05d4', calcSub: '\u05de\u05d7\u05e9\u05d1\u05d5\u05df \u05d1\u05d0\u05ea\u05e8 (\u05e0\u05e4\u05ea\u05d7 \u05d1\u05dc\u05e9\u05d5\u05e0\u05d9\u05ea \u05d7\u05d3\u05e9\u05d4)', vidSub: '\u05e1\u05d3\u05e8\u05ea \u05d4\u05d3\u05e8\u05db\u05d4 (\u05e0\u05e4\u05ea\u05d7\u05ea \u05d1\u05dc\u05e9\u05d5\u05e0\u05d9\u05ea \u05d7\u05d3\u05e9\u05d4)', relaxed: '\u05dc\u05d0 \u05e0\u05de\u05e6\u05d0\u05d4 \u05d4\u05ea\u05d0\u05de\u05d4 \u05de\u05dc\u05d0\u05d4 \u05dc\u05db\u05dc \u05d4\u05de\u05d9\u05dc\u05d9\u05dd. \u05de\u05d5\u05e6\u05d2\u05d5\u05ea \u05d4\u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05d4\u05e7\u05e8\u05d5\u05d1\u05d5\u05ea \u05d1\u05d9\u05d5\u05ea\u05e8.', didYou: '\u05d4\u05d0\u05dd \u05d4\u05ea\u05db\u05d5\u05d5\u05e0\u05ea \u05dc:', noneHelp: '\u05e0\u05e1\u05d4 \u05de\u05d9\u05dc\u05d4 \u05d0\u05d7\u05e8\u05ea, \u05d0\u05d5 \u05d0\u05d7\u05ea \u05de\u05d4\u05d3\u05d5\u05d2\u05de\u05d0\u05d5\u05ea.',
      eqIs: '\u05e9\u05e7\u05d5\u05dc \u05dc-', eqOpen: '\u05e4\u05ea\u05d7 \u05d0\u05ea \u05d4\u05db\u05e8\u05d8\u05d9\u05e1', eqNote: '\u05dc\u05e4\u05d9 \u05e0\u05ea\u05d5\u05e0\u05d9 \u05d4\u05d0\u05ea\u05e8. \u05dc\u05e4\u05e0\u05d9 \u05e9\u05d9\u05de\u05d5\u05e9 \u05d1\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8 \u05d1\u05d3\u05d5\u05e7 \u05de\u05d5\u05dc \u05d4\u05ea\u05e7\u05df.', cmpVs: ' \u05de\u05d5\u05dc ', cmpNote: '\u05d4\u05e2\u05e8\u05db\u05d9\u05dd \u05d4\u05dd \u05d8\u05d5\u05d5\u05d7\u05d9\u05dd \u05d5\u05ea\u05dc\u05d5\u05d9\u05d9\u05dd \u05d1\u05de\u05e6\u05d1 \u05d4\u05d8\u05d9\u05e4\u05d5\u05dc. \u05de\u05d5\u05d3\u05d2\u05e9 = \u05d4\u05e2\u05e8\u05da \u05d4\u05d2\u05d1\u05d5\u05d4 \u05d9\u05d5\u05ea\u05e8.', cmpGroup: '\u05e1\u05d5\u05d2', cmpEq: '\u05e9\u05e7\u05d9\u05dc\u05d5\u05d9\u05d5\u05ea', cmpUse: '\u05e9\u05d9\u05de\u05d5\u05e9', cmpStd: '\u05ea\u05e7\u05e0\u05d9\u05dd', cmpOpen: '\u05e4\u05ea\u05d7 \u05d0\u05ea \u05d4\u05db\u05e8\u05d8\u05d9\u05e1 \u05e9\u05dc ',
      fltTitle: '\u05e1\u05d9\u05e0\u05d5\u05df \u05dc\u05e4\u05d9 \u05ea\u05db\u05d5\u05e0\u05d4', fltCount: function (n, shown) { return '\u05e0\u05de\u05e6\u05d0\u05d5 ' + n + ' \u05d7\u05d5\u05de\u05e8\u05d9\u05dd' + (n > shown ? ' (\u05de\u05d5\u05e6\u05d2\u05d9\u05dd ' + shown + ')' : ''); }, fltMore: '\u05d4\u05d8\u05d5\u05d5\u05d7 \u05e9\u05dc \u05d4\u05d7\u05d5\u05de\u05e8 \u05de\u05d2\u05d9\u05e2 \u05dc\u05e4\u05d7\u05d5\u05ea \u05dc-', fltLess: '\u05d4\u05d8\u05d5\u05d5\u05d7 \u05e9\u05dc \u05d4\u05d7\u05d5\u05de\u05e8 \u05de\u05ea\u05d7\u05d9\u05dc \u05dc\u05db\u05dc \u05d4\u05d9\u05d5\u05ea\u05e8 \u05d1-', fltNone: '\u05d0\u05d9\u05df \u05d7\u05d5\u05de\u05e8 \u05e9\u05e2\u05d5\u05e0\u05d4 \u05e2\u05dc \u05d4\u05ea\u05e0\u05d0\u05d9.', cmpBtn: '\u21c4 \u05d4\u05e9\u05d5\u05d5\u05d4: ',
      mach2: '\u05e2\u05d9\u05d1\u05d5\u05d3\u05d9\u05d5\u05ea', weld2: '\u05e8\u05d9\u05ea\u05d5\u05db\u05d9\u05d5\u05ea', fullp: '\u05dc\u05d3\u05e3 \u05d4\u05d7\u05d5\u05de\u05e8 \u05d4\u05de\u05dc\u05d0 \u2190', ph: '\u05d7\u05e4\u05e9 \u05d7\u05d5\u05de\u05e8, \u05de\u05d5\u05e0\u05d7 \u05d0\u05d5 \u05e0\u05d5\u05e9\u05d0... (\u05dc\u05de\u05e9\u05dc: C45, \u05de\u05e1\u05d1, 4140 \u05e8\u05d9\u05ea\u05d5\u05da)',
      pl: { RM: '\u05d7\u05d5\u05d6\u05e7 \u05de\u05ea\u05d9\u05d7\u05d4', Rp0: '\u05d2\u05d1\u05d5\u05dc \u05db\u05e0\u05d9\u05e2\u05d4', HB: '\u05e7\u05e9\u05d9\u05d5\u05ea HB', E: '\u05de\u05d5\u05d3\u05d5\u05dc E', A: '\u05d4\u05ea\u05d0\u05e8\u05db\u05d5\u05ea', rho: '\u05e6\u05e4\u05d9\u05e4\u05d5\u05ea', '\u03c1': '\u05e6\u05e4\u05d9\u05e4\u05d5\u05ea' }
    } : {
      noRes: 'No results. Try another word, or its translation.', found: function (n) { return n + ' results. The best of each type are shown.'; },
      gMat: 'Materials', gTerm: 'Terms', gCat: 'Topics on the site', catSub: 'Page on the site (opens in a new tab)', hint: 'Pick a result to see its card and its links.',
      trail: 'Learning trail:', panel: 'Linked to...', none: 'No links for this item yet.',
      eq: 'Equivalents in other standards (click to search the designation)', stds: 'Standards: ', topics: 'Related topics on the site', heat: 'Heat treatment', weld: 'Welding', mach: 'Machining', corr: 'Corrosion', coat: 'Coatings', std: 'Standards',
      termsIn: 'Terms that appear in this material', similar: 'Similar materials', videos: 'Video courses', calc: 'Quick calculator fed by the material', calcNote: '(Vc from the record: ', calcFull: 'Full calculator on the site',
      seeAlso: 'See also (concepts the definition relies on)', inDefs: 'Appears in the definitions of', matsMention: 'Materials that mention it', topicOf: 'Topic on the site (', pageOf: ' \u2014 page on the site',
      learn: 'Learning card', lWhy: '\ud83d\udca1 Why it matters', lEx: '\ud83e\uddee Example', lMis: '\u26a0\ufe0f Common mistake', lNote: 'Drafted with AI and checked against sources. Before using in a project, verify against your standard or procedure.', lRand: '\ud83c\udfb2 Another learning card', lBar: 'Learn:', galBtn: function (n) { return '\ud83d\udca1 Learning cards (' + n + ')'; }, randBtn: '\ud83c\udfb2 Surprise me', galTitle: function (n) { return '\ud83d\udca1 Learning cards (' + n + ')'; }, galSub: 'Click a term to open its card.',
      more: function (n) { return 'Show more (' + n + ')'; }, weak: function (n) { return 'Also show ' + n + ' weaker matches (the word appears only inside the text)'; }, gCalc: 'Calculators', gVid: 'Video courses', calcSub: 'Calculator on the site (opens in a new tab)', vidSub: 'Video series (opens in a new tab)', relaxed: 'No exact match for all the words. Showing the closest results.', didYou: 'Did you mean:', noneHelp: 'Try another word, or one of the examples.',
      eqIs: 'is equivalent to ', eqOpen: 'Open the card', eqNote: 'Per the site data. Check against the standard before using in a project.', cmpVs: ' vs ', cmpNote: 'Values are ranges and depend on the heat-treatment condition. Bold = the higher value.', cmpGroup: 'Type', cmpEq: 'Equivalents', cmpUse: 'Use', cmpStd: 'Standards', cmpOpen: 'Open the card of ',
      fltTitle: 'Filter by property', fltCount: function (n, shown) { return n + ' materials found' + (n > shown ? ' (showing ' + shown + ')' : ''); }, fltMore: 'the material range reaches at least ', fltLess: 'the material range starts at or below ', fltNone: 'No material meets the condition.', cmpBtn: '\u21c4 Compare: ',
      mach2: 'Machinability', weld2: 'Weldability', fullp: 'Full material page \u2192', ph: 'Search a material, term or topic... (e.g. C45, bearing, 4140 welding)',
      pl: { RM: 'Tensile strength', Rp0: 'Yield strength', HB: 'Hardness HB', E: 'Modulus E', A: 'Elongation', rho: 'Density', '\u03c1': 'Density' }
    };
    var L2 = HE ? {
      gCh: 'פרקים בקורסי הווידאו', chSub: function (c, n) { return 'קורס ' + c + ' · פרק ' + n + ' (נפתח בלשונית חדשה)'; }, gItem: 'בעמודי האתר', openDos: 'פתח תיק נושא', inGloss: 'פתח במילון', expandAll: 'הצג את כל ההרחבות', collapseAll: 'סגור את כל ההרחבות',
      dPre: 'כדאי להכיר קודם', dPreS: 'מושגים שההגדרה נשענת עליהם', dSim: 'מושגים קשורים', dSimS: 'לחץ על מושג כדי לקרוא עליו כאן',
      dNext: 'הצעד הבא', dNextS: 'מושגים שנשענים על המושג הזה', dItems: 'בעמודי האתר', dItemsS: 'טבלאות, ערכים ופרטים מהעמודים המקצועיים',
      dMats: 'חומרים קשורים', dMatsS: '', dTools: 'כלים, עמודים וסרטונים', dCat: 'עוד בקטגוריה: ', dCatS: function (n) { return '(' + n + ' מושגים)'; },
      dTerms: 'מושגים מהמילון', dTermsS: 'ההגדרות שמסבירות את הפריט', dSame: 'עוד באותו נושא', openPage: 'פתח בעמוד באתר', quick: 'תשובה מהירה'
    } : {
      gCh: 'Video course chapters', chSub: function (c, n) { return c + ' course · chapter ' + n + ' (opens in a new tab)'; }, gItem: 'On the site pages', openDos: 'Open topic file', inGloss: 'Open in glossary', expandAll: 'Show all expansions', collapseAll: 'Hide all expansions',
      dPre: 'Good to know first', dPreS: 'concepts the definition relies on', dSim: 'Related concepts', dSimS: 'click a concept to read about it here',
      dNext: 'Next step', dNextS: 'concepts that build on this one', dItems: 'On the site pages', dItemsS: 'tables, values and details from the topic pages',
      dMats: 'Related materials', dMatsS: '', dTools: 'Tools, pages and videos', dCat: 'More in category: ', dCatS: function (n) { return '(' + n + ' concepts)'; },
      dTerms: 'Glossary concepts', dTermsS: 'definitions that explain this item', dSame: 'More on the same topic', openPage: 'Open on the site page', quick: 'Quick answer'
    };
    (function () { var k; for (k in L2) { if (L2.hasOwnProperty(k)) { L[k] = L2[k]; } } })();
    var CATS = [
      ['mfgtech', '\ud83c\udfed', '\u05d8\u05db\u05e0\u05d5\u05dc\u05d5\u05d2\u05d9\u05d5\u05ea \u05d9\u05d9\u05e6\u05d5\u05e8', 'Manufacturing Technologies', 'cnc \u05d9\u05e6\u05d9\u05e7\u05d4 \u05d7\u05d9\u05e9\u05d5\u05dc \u05d7\u05d9\u05ea\u05d5\u05da \u05db\u05d9\u05e4\u05d5\u05e3 edm \u05ea\u05dc\u05ea\u05de\u05d9\u05de\u05d3 casting forging'],
      ['machining', '\ud83d\udd27', '\u05e2\u05d9\u05d1\u05d5\u05d3 \u05de\u05db\u05e0\u05d9', 'Machining', '\u05d7\u05e8\u05d9\u05d8\u05d4 \u05db\u05e8\u05e1\u05d5\u05dd \u05de\u05d4\u05d9\u05e8\u05d5\u05ea turning milling cutting feed rpm'],
      ['threads', '\ud83d\udd29', '\u05d4\u05d1\u05e8\u05d2\u05d5\u05ea', 'Threads', '\u05d4\u05d1\u05e8\u05d2\u05d4 \u05de\u05d1\u05e8\u05d6 thread tap metric unc unf bsp npt'],
      ['welding', '\u26a1', '\u05e8\u05d9\u05ea\u05d5\u05da', 'Welding', 'weld mig tig stick'],
      ['heat', '\ud83d\udd25', '\u05d8\u05d9\u05e4\u05d5\u05dc\u05d9 \u05d7\u05d5\u05dd', 'Heat Treatment', '\u05d4\u05e7\u05e9\u05d9\u05d4 \u05e8\u05d9\u05db\u05d5\u05da \u05d0\u05e0\u05d9\u05dc\u05d9\u05e0\u05d2 hardening annealing tempering'],
      ['coatings', '\ud83c\udfa8', '\u05e6\u05d9\u05e4\u05d5\u05d9\u05d9\u05dd', 'Coatings', '\u05d0\u05e0\u05d5\u05d3\u05d9\u05d9\u05d6 \u05e6\u05d1\u05e2 coating anodize plating pvd'],
      ['dfm', '\ud83c\udfd7\ufe0f', '\u05ea\u05db\u05df \u05dc\u05d9\u05d9\u05e6\u05d5\u05e8', 'Design for Manufacturing', 'dfm dfa'],
      ['materials', '\ud83e\uddf1', '\u05d7\u05d5\u05de\u05e8\u05d9\u05dd', 'Materials', '\u05d7\u05d5\u05de\u05e8\u05d2\u05dc\u05dd \u05e4\u05dc\u05d3\u05d4 \u05d0\u05dc\u05d5\u05de\u05d9\u05e0\u05d9\u05d5\u05dd material steel aluminum'],
      ['metallurgy', '\ud83d\udd2c', '\u05de\u05d8\u05dc\u05d5\u05e8\u05d2\u05d9\u05d4', 'Metallurgy', '\u05e4\u05d0\u05d6\u05d5\u05ea \u05d2\u05d1\u05d9\u05e9\u05d9 phase diagram grain'],
      ['corrosion', '\u26a1', '\u05e7\u05d5\u05e8\u05d5\u05d6\u05d9\u05d4', 'Corrosion', '\u05d7\u05dc\u05d5\u05d3\u05d4 galvanic'],
      ['chem', '\ud83e\uddea', '\u05db\u05d9\u05de\u05d9\u05d4 \u05d4\u05e0\u05d3\u05e1\u05d9\u05ea', 'Engineering Chemistry', '\u05d3\u05d1\u05e7 chemistry adhesive loctite'],
      ['bearings', '\u2699\ufe0f', '\u05de\u05e1\u05d1\u05d9\u05dd', 'Bearings', 'bearing'],
      ['gears', '\u2699\ufe0f', '\u05d2\u05dc\u05d2\u05dc\u05d9 \u05e9\u05d9\u05e0\u05d9\u05d9\u05dd', 'Gears', '\u05d2\u05d9\u05e8 gear'],
      ['powertrans', '\u26d3\ufe0f', '\u05d4\u05e2\u05d1\u05e8\u05ea \u05db\u05d5\u05d7', 'Power Transmission', '\u05d7\u05d2\u05d5\u05e8\u05d4 \u05e9\u05e8\u05e9\u05e8\u05ea belt chain coupling'],
      ['springs', '\ud83c\udf00', '\u05e7\u05e4\u05d9\u05e6\u05d9\u05dd', 'Springs', 'spring'],
      ['seals', '\ud83d\udd35', '\u05d0\u05d8\u05de\u05d9\u05dd', 'Seals & Gaskets', 'seal oring gasket'],
      ['fasteners', '\ud83d\udd17', '\u05d7\u05d9\u05d1\u05d5\u05e8\u05d9\u05dd', 'Fasteners', '\u05d1\u05d5\u05e8\u05d2 \u05d0\u05d5\u05dd \u05e4\u05d9\u05df fastener bolt nut rivet'],
      ['inserts', '\ud83d\udd29', '\u05e7\u05e9\u05d9\u05d7\u05d9\u05dd', 'Threaded Inserts', 'helicoil insert keensert'],
      ['hydraulics', '\ud83d\udca7', '\u05d4\u05d9\u05d3\u05e8\u05d0\u05d5\u05dc\u05d9\u05e7\u05d4', 'Hydraulics', '\u05e4\u05e0\u05d0\u05d5\u05de\u05d8\u05d9\u05e7\u05d4 hydraulic pneumatic'],
      ['stress', '\ud83d\udcca', '\u05e0\u05d9\u05ea\u05d5\u05d7 \u05e2\u05d5\u05de\u05e1\u05d9\u05dd', 'Stress Analysis', '\u05de\u05d0\u05de\u05e5 \u05e2\u05d9\u05d9\u05e4\u05d5\u05ea stress fatigue beam'],
      ['gdt', '\u2295', 'GD&T', 'GD&T', '\u05e1\u05d5\u05d1\u05dc\u05e0\u05d5\u05ea\u05d2\u05d9\u05d0\u05d5\u05de\u05d8\u05e8\u05d9\u05ea datum position'],
      ['tol', '\ud83d\udccf', '\u05e1\u05d5\u05d1\u05dc\u05e0\u05d5\u05d9\u05d5\u05ea \u05d5\u05d4\u05ea\u05d0\u05de\u05d5\u05ea', 'Tolerances & Fits', 'tolerance fit iso286'],
      ['surface', '\u2726', '\u05d8\u05d9\u05d1 \u05e9\u05d8\u05d7', 'Surface Finish', '\u05d7\u05e1\u05e4\u05d5\u05e1 roughness ra'],
      ['inspection', '\ud83d\udd0d', '\u05d1\u05d3\u05d9\u05e7\u05d4 \u05d5\u05d0\u05d9\u05db\u05d5\u05ea', 'Inspection & Quality', '\u05de\u05d3\u05d9\u05d3\u05d4 cmm spc quality'],
      ['pressure', '\ud83d\udd2c', '\u05d1\u05d3\u05d9\u05e7\u05d5\u05ea \u05dc\u05d7\u05e5', 'Pressure Testing', 'pressure test'],
      ['fmea', '\u26a0\ufe0f', 'FMEA', 'FMEA', '\u05ea\u05e7\u05dc\u05d5\u05ea failure mode'],
      ['changes', '\ud83d\udcc4', '\u05e0\u05d9\u05d4\u05d5\u05dc \u05e9\u05d9\u05e0\u05d5\u05d9\u05d9\u05dd', 'Change Management', 'eco'],
      ['standards', '\ud83d\udccb', '\u05ea\u05e7\u05e0\u05d9\u05dd', 'Standards', 'standard iso asme din'],
      ['calc', '\ud83e\uddee', '\u05de\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05dd', 'Calculators', 'calculator'],
      ['pricing', '\ud83d\udcb0', '\u05ea\u05de\u05d7\u05d9\u05e8', 'Pricing & Cost', '\u05de\u05d7\u05d9\u05e8 \u05e2\u05dc\u05d5\u05ea cost quote'],
      ['gcode-simulator', '\ud83d\udcbb', '\u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 G-code', 'G-code Simulator', '\u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 \u05e1\u05d9\u05de\u05d5\u05dc\u05e6\u05d9\u05d4 \u05ea\u05d5\u05db\u05e0\u05d9\u05ea CNC \u05de\u05e1\u05dc\u05d5\u05dc \u05db\u05dc\u05d9 backplot tool path toolpath simulation verify \u05d6\u05de\u05df \u05de\u05d7\u05d6\u05d5\u05e8 cycle time \u05d4\u05ea\u05e0\u05d2\u05e9\u05d5\u05ea crash G43 G54 G0 G1 \u05e7\u05d5\u05d3 G gcode \u05d2\u0027\u05d9 \u05e7\u05d5\u05d3 \u05d1\u05d3\u05d9\u05e7\u05ea \u05ea\u05d5\u05db\u05e0\u05d9\u05ea \u05d0\u05dc\u05d0\u05e8\u05dd Fanuc Haas nc viewer'],
      ['fai-as9102', '\ud83d\udccb', '\u05d8\u05d5\u05e4\u05e1 FAI \u05dc\u05e4\u05d9 AS9102', 'FAI Forms (AS9102)', 'AS9102 9102 FAIR FAI first article inspection \u05e4\u05e8\u05d9\u05d8 \u05e8\u05d0\u05e9\u05d5\u05df \u05d7\u05dc\u05e7 \u05e8\u05d0\u05e9\u05d5\u05df \u05d3\u05d5\u05d7 \u05d1\u05d3\u05d9\u05e7\u05d4 \u05d8\u05d5\u05e4\u05e1 1 \u05d8\u05d5\u05e4\u05e1 2 \u05d8\u05d5\u05e4\u05e1 3 form 3 \u05d1\u05dc\u05d5\u05e0\u05d9\u05dd balloon ballooned \u05d0\u05e7\u05e1\u05dc excel'],
      ['setup-sheet', '\ud83d\uddd2\ufe0f', '\u05d3\u05e3 \u05d4\u05db\u05e0\u05d4 \u05dc\u05de\u05db\u05d5\u05e0\u05d4', 'Setup Sheet', 'setup sheet \u05e1\u05d8\u05d0\u05e4 \u05e1\u05d8 \u05d0\u05e4 \u05d4\u05e2\u05de\u05d3\u05d4 \u05d4\u05db\u05e0\u05ea \u05de\u05db\u05d5\u05e0\u05d4 \u05d3\u05e3 \u05db\u05dc\u05d9\u05dd tool list \u05e8\u05e9\u05d9\u05de\u05ea \u05db\u05dc\u05d9\u05dd \u05d0\u05e4\u05e1 \u05e2\u05d1\u05d5\u05d3\u05d4 work offset \u05de\u05e4\u05e2\u05d9\u05dc operator'],
      ['stock-cutting', '\u2702\ufe0f', '\u05e4\u05e8\u05d9\u05e1\u05ea \u05d7\u05d5\u05de\u05e8 \u05d2\u05dc\u05dd', 'Cutting Stock', 'nesting \u05e0\u05e1\u05d8\u05d9\u05e0\u05d2 \u05e4\u05e8\u05d9\u05e1\u05d4 \u05e4\u05d7\u05ea scrap \u05de\u05d5\u05d8 \u05de\u05d5\u05d8\u05d5\u05ea bar \u05dc\u05d5\u05d7 \u05e4\u05d7 sheet \u05db\u05de\u05d4 \u05d7\u05dc\u05e7\u05d9\u05dd parts per bar cutting list \u05e8\u05e9\u05d9\u05de\u05ea \u05d7\u05d9\u05ea\u05d5\u05da \u05de\u05e1\u05d5\u05e8 saw \u05e9\u05d0\u05e8\u05d9\u05ea remnant \u05d4\u05d6\u05de\u05e0\u05ea \u05d7\u05d5\u05de\u05e8 yield'],
      ['gdt-3d', '\ud83e\uddca', 'GD&T \u05d1\u05ea\u05dc\u05ea-\u05de\u05de\u05d3', 'GD&T in 3D', 'GD&T \u05ea\u05dc\u05ea \u05de\u05de\u05d3 3D \u05de\u05e2\u05d1\u05d3\u05d4 lab \u05d0\u05d6\u05d5\u05e8 \u05e1\u05d5\u05d1\u05dc\u05e0\u05d5\u05ea tolerance zone \u05e9\u05d8\u05d7\u05d9\u05d5\u05ea \u05de\u05e7\u05d1\u05d9\u05dc\u05d9\u05d5\u05ea \u05e0\u05d9\u05e6\u05d1\u05d5\u05ea \u05d6\u05d5\u05d5\u05d9\u05ea\u05d9\u05d5\u05ea \u05e2\u05d2\u05d5\u05dc\u05d9\u05d5\u05ea \u05d2\u05dc\u05d9\u05dc\u05d9\u05d5\u05ea \u05de\u05d9\u05e7\u05d5\u05dd \u05e4\u05e8\u05d5\u05e4\u05d9\u05dc \u05d6\u05e8\u05d9\u05e7\u05d4 runout flatness parallelism perpendicularity circularity cylindricity position profile MMC \u05d1\u05d5\u05e0\u05d5\u05e1 bonus datum \u05d9\u05d9\u05d7\u05d5\u05e1 \u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8'],
      ['measuring-tools', '\ud83d\udcd0', '\u05db\u05dc\u05d9 \u05de\u05d3\u05d9\u05d3\u05d4 \u05d5\u05d9\u05e8\u05d8\u05d5\u05d0\u05dc\u05d9\u05d9\u05dd', 'Virtual Measuring Tools', '\u05e7\u05e8\u05d9\u05d0\u05ea \u05e7\u05dc\u05d9\u05d1\u05e8 \u05d6\u05d7\u05d5\u05df \u05de\u05d9\u05e7\u05e8\u05d5\u05de\u05d8\u05e8 \u05e9\u05e2\u05d5\u05df \u05de\u05d3\u05d9\u05d3\u05d4 \u05e9\u05e2\u05d5\u05df \u05de\u05e0\u05d5\u05e3 \u05de\u05d3 \u05e7\u05d3\u05d7\u05d9\u05dd \u05d5\u05e8\u05e0\u05d9\u05d9\u05d4 \u05e0\u05d5\u05e0\u05d9\u05d5\u05e1 vernier caliper micrometer dial indicator test indicator bore gauge reading \u05ea\u05e8\u05d2\u05d5\u05dc \u05e7\u05e8\u05d9\u05d0\u05d4 \u05e1\u05e7\u05d0\u05dc\u05d4 cosine error \u05e9\u05d2\u05d9\u05d0\u05ea \u05e7\u05d5\u05e1\u05d9\u05e0\u05d5\u05e1 \u05e9\u05d2\u05d9\u05d0\u05ea \u05d0\u05e4\u05e1 zero error'],
      ['fixture-planner', '\ud83d\udddc\ufe0f', '\u05de\u05ea\u05db\u05e0\u05df \u05de\u05ea\u05e7\u05df 3-2-1', '3-2-1 Fixture Planner', '3-2-1 321 fixture jig \u05d2\u0027\u05d9\u05d2 \u05de\u05ea\u05e7\u05df \u05d6\u05d9\u05d5\u05d5\u05d3 \u05ea\u05d5\u05de\u05db\u05d9\u05dd \u05de\u05d4\u05d3\u05e7\u05d9\u05dd locators clamps \u05db\u05d5\u05d7 \u05d4\u05d9\u05d3\u05d5\u05e7 clamping force \u05d0\u05d7\u05d9\u05d6\u05d4 workholding \u05d3\u05e8\u05d2\u05d5\u05ea \u05d7\u05d5\u05e4\u05e9 locating error \u05e9\u05d2\u05d9\u05d0\u05ea \u05de\u05e7\u05d5\u05dd'],
      ['failure-cases', '\ud83d\udd0e', '\u05e1\u05e4\u05e8\u05d9\u05d9\u05ea \u05db\u05e9\u05dc\u05d9\u05dd', 'Failure Library', '\u05db\u05e9\u05dc \u05e9\u05d1\u05e8 \u05e2\u05d9\u05d9\u05e4\u05d5\u05ea \u05e9\u05d1\u05e8 \u05e4\u05e8\u05d9\u05da \u05e4\u05e8\u05d9\u05db\u05d5\u05ea \u05de\u05d9\u05de\u05df \u05e7\u05d5\u05e8\u05d5\u05d6\u05d9\u05d4 \u05e9\u05d7\u05d9\u05e7\u05d4 \u05e2\u05d5\u05de\u05e1 \u05d9\u05ea\u05e8 \u05e7\u05d5\u05d5\u05d9 \u05d7\u05d5\u05e3 fracture failure analysis fatigue brittle ductile hydrogen embrittlement beach marks chevron case study \u05ea\u05d0\u05d5\u05e0\u05d4 \u05d7\u05e7\u05d9\u05e8\u05d4 \u05d1\u05d5\u05e8\u05d2 \u05e0\u05e9\u05d1\u05e8 \u05e6\u05d9\u05e8 \u05e0\u05e9\u05d1\u05e8 fractography'],
      ['cnc-alarms', '\ud83d\udea8', '\u05d0\u05d6\u05e2\u05e7\u05d5\u05ea \u05e9\u05dc \u05d1\u05e7\u05e8\u05d9 CNC', 'CNC Control Alarms', '\u05d0\u05d6\u05e2\u05e7\u05d4 \u05ea\u05e7\u05dc\u05d4 \u05e7\u05d5\u05d3 \u05e9\u05d2\u05d9\u05d0\u05d4 \u05d1\u05e7\u05e8 fanuc haas siemens sinumerik alarm alarms error code overtravel servo battery SV0401 SV0410 SV0411 OT0500 OT0506 PS0010 PS0033 PS0041 102 103 107 120 10720 10751 14040 25050 25201 3000'],
      ['ip-rating', '\ud83d\udca7', '\u05d3\u05d9\u05e8\u05d5\u05d2\u05d9 IP', 'IP Ratings', 'IP67 IP65 IP68 IP69K IP54 IP66 \u05d0\u05d8\u05d9\u05de\u05d5\u05ea \u05de\u05d9\u05dd \u05d0\u05d1\u05e7 \u05e2\u05de\u05d9\u05d3 \u05d1\u05de\u05d9\u05dd \u05d3\u05d9\u05e8\u05d5\u05d2 \u05d4\u05d2\u05e0\u05d4 ingress protection waterproof dust tight IEC 60529 NEMA enclosure gland \u05d7\u05d9\u05d9\u05e9\u05df \u05d0\u05e8\u05d5\u05df \u05d7\u05e9\u05de\u05dc'],
      ['tools', '\ud83e\uddf0', '\u05db\u05dc\u05d9 \u05e2\u05d1\u05d5\u05d3\u05d4', 'Work Tools', '\u05db\u05dc\u05d9\u05dd \u05dc\u05e1\u05d3\u05e0\u05d4 \u05dc\u05d9\u05d3 \u05d4\u05de\u05db\u05d5\u05e0\u05d4 \u05d1\u05d9\u05e7\u05d5\u05e8\u05ea tools workshop shop floor toolbox simulator calculator \u05d0\u05e4\u05dc\u05d9\u05e7\u05e6\u05d9\u05d5\u05ea \u05db\u05dc \u05d4\u05db\u05dc\u05d9\u05dd'],
      ['drawing-compare', '\ud83c\udd9a', '\u05d4\u05e9\u05d5\u05d5\u05d0\u05ea \u05de\u05d4\u05d3\u05d5\u05e8\u05d5\u05ea \u05e9\u05dc \u05e9\u05e8\u05d8\u05d5\u05d8', 'Drawing Revision Compare', '\u05d4\u05e9\u05d5\u05d5\u05d0\u05d4 \u05d4\u05d1\u05d3\u05dc\u05d9\u05dd \u05d1\u05d9\u05df \u05e9\u05e8\u05d8\u05d5\u05d8\u05d9\u05dd \u05de\u05d4\u05d3\u05d5\u05e8\u05d4 \u05d7\u05d3\u05e9\u05d4 \u05d2\u05e8\u05e1\u05d4 \u05d9\u05e9\u05e0\u05d4 \u05de\u05d4 \u05d4\u05e9\u05ea\u05e0\u05d4 \u05e9\u05d9\u05e0\u05d5\u05d9 rev revision compare diff overlay drawing PDF DXF ECN ECO change'],
      ['material-cert', '\ud83d\udcdc', '\u05d1\u05d3\u05d9\u05e7\u05ea \u05ea\u05e2\u05d5\u05d3\u05ea \u05d7\u05d5\u05de\u05e8', 'Material Certificate Check', '\u05ea\u05e2\u05d5\u05d3\u05d4 \u05ea\u05e2\u05d5\u05d3\u05ea \u05d0\u05d9\u05db\u05d5\u05ea \u05ea\u05e2\u05d5\u05d3\u05ea \u05d7\u05d5\u05de\u05e8 \u05d4\u05e8\u05db\u05d1 \u05db\u05d9\u05de\u05d9 \u05d4\u05d9\u05ea\u05d5\u05da \u05de\u05e1\u05e4\u05e8 \u05d4\u05d9\u05ea\u05d5\u05da mill test certificate MTC MTR CoC heat number chemical composition EN 10204 3.1 3.2 2.2 tensile yield'],
      ['glossary', '\ud83d\udcd6', '\u05de\u05d9\u05dc\u05d5\u05df \u05de\u05d5\u05e0\u05d7\u05d9\u05dd', 'Glossary', 'term'],
      ['courses', '\ud83c\udfac', '\u05e7\u05d5\u05e8\u05e1\u05d9 \u05d5\u05d9\u05d3\u05d0\u05d5', 'Video Courses', '\u05e7\u05d5\u05e8\u05e1 \u05e7\u05d5\u05e8\u05e1\u05d9\u05dd \u05e1\u05e8\u05d8\u05d5\u05df \u05e1\u05e8\u05d8\u05d5\u05e0\u05d9\u05dd \u05d5\u05d9\u05d3\u05d0\u05d5 \u05d4\u05d3\u05e8\u05db\u05d4 course courses video training']
    ].map(function (c) { return { k: c[0], i: c[1], he: c[2], en: c[3], kw: c[4] }; });
    var VIDS = [
      { he: '\u05e1\u05d5\u05d1\u05dc\u05e0\u05d5\u05ea \u05d2\u05d9\u05d0\u05d5\u05de\u05d8\u05e8\u05d9\u05ea (GD&T)', en: 'Geometric Tolerancing (GD&T)', u: ['/gdt-video/', '/en/gdt-video-en/'], pages: ['gdt', 'tol'], kw: 'gdt gd&t \u05e1\u05d5\u05d1\u05dc\u05e0\u05d5\u05ea \u05d2\u05d9\u05d0\u05d5\u05de\u05d8\u05e8\u05d9\u05ea tolerancing datum' },
      { he: '\u05d8\u05db\u05e0\u05d5\u05dc\u05d5\u05d2\u05d9\u05d5\u05ea \u05d9\u05d9\u05e6\u05d5\u05e8 \u05d5\u05e2\u05d9\u05d1\u05d5\u05d3', en: 'Manufacturing Processes', u: ['/manufacturing-course.html', '/en/manufacturing-course-en.html'], pages: ['mfgtech', 'machining', 'welding', 'threads', 'dfm'], kw: '\u05d9\u05d9\u05e6\u05d5\u05e8 \u05e2\u05d9\u05d1\u05d5\u05d3 manufacturing processes cnc machining' },
      { he: '\u05e6\u05d9\u05e4\u05d5\u05d9\u05d9\u05dd, \u05d2\u05d9\u05de\u05d5\u05e8\u05d9\u05dd \u05d5\u05e6\u05d1\u05e2', en: 'Coatings, Finishes & Paint', u: ['/coatings-course.html', '/en/coatings-course.html'], pages: ['coatings', 'surface', 'corrosion'], kw: '\u05e6\u05d9\u05e4\u05d5\u05d9\u05d9\u05dd \u05e6\u05d1\u05e2 \u05d2\u05d9\u05de\u05d5\u05e8 coatings paint finish anodize' },
      { he: '\u05d7\u05d5\u05de\u05e8\u05d9\u05dd \u05d5\u05de\u05d8\u05dc\u05d5\u05e8\u05d2\u05d9\u05d4', en: 'Materials & Metallurgy', u: ['/metallurgy-course.html', '/en/metallurgy-course.html'], pages: ['materials', 'metallurgy', 'heat', 'corrosion'], kw: '\u05d7\u05d5\u05de\u05e8\u05d9\u05dd \u05de\u05d8\u05dc\u05d5\u05e8\u05d2\u05d9\u05d4 metallurgy materials steel' },
      { he: '\u05e7\u05e8\u05d9\u05d0\u05ea \u05e9\u05e8\u05d8\u05d5\u05d8', en: 'Drawing Reading', u: ['/drawing-course.html', '/en/drawing-course.html'], pages: ['inspection', 'standards', 'tol', 'gdt'], kw: '\u05e9\u05e8\u05d8\u05d5\u05d8 \u05e7\u05e8\u05d9\u05d0\u05ea drawing reading blueprint' },
      { he: '\u05e8\u05d9\u05ea\u05d5\u05da', en: 'Welding', u: ['/welding-course.html', '/en/welding-course.html'], pages: ['welding'], kw: '\u05e8\u05d9\u05ea\u05d5\u05da \u05e8\u05ea\u05da welding weld mig mag tig' },
      { he: '\u05d8\u05d9\u05e4\u05d5\u05dc\u05d9\u05dd \u05ea\u05e8\u05de\u05d9\u05d9\u05dd', en: 'Heat Treatment', u: ['/heat-course.html', '/en/heat-course.html'], pages: ['heat', 'metallurgy', 'materials'], kw: '\u05d8\u05d9\u05e4\u05d5\u05dc \u05d7\u05d5\u05dd \u05d8\u05d9\u05e4\u05d5\u05dc\u05d9\u05dd \u05ea\u05e8\u05de\u05d9\u05d9\u05dd \u05d4\u05e7\u05e9\u05d9\u05d4 \u05d4\u05e8\u05e4\u05d9\u05d4 \u05e6\u05de\u05e0\u05d8\u05e6\u05d9\u05d4 \u05e0\u05d9\u05d8\u05e8\u05e6\u05d9\u05d4 \u05e8\u05d9\u05db\u05d5\u05da \u05e0\u05e8\u05de\u05d5\u05dc \u05db\u05d9\u05d1\u05d5\u05d9 \u05d0\u05d9\u05e0\u05d3\u05d5\u05e7\u05e6\u05d9\u05d4 heat treatment hardening tempering carburizing nitriding annealing normalizing quenching induction' },
      { he: '\u05d2\u05dc\u05d2\u05dc\u05d9 \u05e9\u05d9\u05e0\u05d9\u05d9\u05dd', en: 'Gears', u: ['/gears-course.html', '/en/gears-course.html'], pages: ['gears', 'powertrans'], kw: '\u05d2\u05dc\u05d2\u05dc\u05d9 \u05e9\u05d9\u05e0\u05d9\u05d9\u05dd \u05d2\u05dc\u05d2\u05dc \u05e9\u05d9\u05e0\u05d9\u05d9\u05dd \u05d2\u05d9\u05e8 \u05d2\u05d9\u05e8\u05d9\u05dd \u05ea\u05de\u05e1\u05d5\u05e8\u05ea \u05e4\u05dc\u05e0\u05d8\u05e8\u05d9 \u05de\u05d5\u05d3\u05d5\u05dc \u05ea\u05d5\u05dc\u05e2\u05ea \u05e7\u05d5\u05e0\u05d9 gears gear gearbox spur helical bevel worm hobbing planetary module involute' },
      { he: '\u05d1\u05e7\u05e8\u05ea \u05d0\u05d9\u05db\u05d5\u05ea', en: 'Quality Control', u: ['/quality-course.html', '/en/quality-course.html'], pages: ['inspection'], kw: '\u05d1\u05e7\u05e8\u05ea \u05d0\u05d9\u05db\u05d5\u05ea \u05d1\u05d9\u05e7\u05d5\u05e8\u05ea \u05d0\u05d9\u05db\u05d5\u05ea \u05de\u05d3\u05d9\u05d3\u05d4 \u05d1\u05d3\u05d9\u05e7\u05d4 \u05db\u05d9\u05d5\u05dc \u05d3\u05d2\u05d9\u05de\u05d4 \u05d0\u05d9 \u05d4\u05ea\u05d0\u05de\u05d4 \u05d7\u05e7\u05e8 \u05e9\u05d5\u05e8\u05e9 \u05e7\u05dc\u05d9\u05d1\u05e8 \u05de\u05d9\u05e7\u05e8\u05d5\u05de\u05d8\u05e8 quality control inspection measurement cmm ndt spc msa aql fai calibration nonconformance root cause' }
    ];
    /* course chapters for the video chips: [n, he title, en title, keywords ('*' = prefix)].
       A chip opens the chapter whose most specific keyword appears in the item's name; with no name match, a strong match in the definition is used; otherwise the whole course. */
    var VK = ['gdt', 'mfg', 'coat', 'met', 'drw', 'wld', 'heat', 'gear', 'qc'];
    var VCH = {"gdt":[[0,"מבוא","Introduction",["סובלנות גיאומטרית","geometric tolerancing","geometric dimensioning"]],[1,"מסגרת בקרת התכונה","Feature Control Frame",["מסגרת בקרה","מסגרת בקרת","feature control frame","fcf"]],[2,"משטחי ייחוס","Datums",["משטח ייחוס","משטחי ייחוס","ייחוס","datum","datums"]],[3,"כלל המעטפת","The Envelope Rule",["כלל המעטפת","עקרון המעטפת","מעטפת","envelope rule","rule #1","envelope"]],[4,"ישרות","Straightness",["ישרות","straightness"]],[5,"שטיחות","Flatness",["שטיחות","flatness"]],[6,"עיגוליות","Circularity",["עיגוליות","circularity","roundness"]],[7,"גליליות","Cylindricity",["גליליות","cylindricity"]],[8,"מקבילות","Parallelism",["מקבילות","parallelism"]],[9,"ניצבות","Perpendicularity",["ניצבות","perpendicularity","squareness"]],[10,"זוויתיות","Angularity",["זוויתיות","angularity"]],[11,"מיקום","Position",["מיקום","מיקום אמיתי","סובלנות מיקום","true position","position tolerance","position"]],[12,"מצב חומר מקסימלי ובונוס","MMC and Bonus",["מצב חומר מקסימלי","מצב חומר מינימלי","maximum material","least material","mmc","lmc","בונוס","bonus tolerance","virtual condition","מצב וירטואלי","rfs","regardless of feature size"]],[13,"פרופיל של קו","Profile of a Line",["פרופיל של קו","profile of a line","line profile"]],[14,"פרופיל של משטח","Profile of a Surface",["פרופיל של משטח","profile of a surface","surface profile"]],[15,"זריקה מעגלית","Circular Runout",["זריקה מעגלית","circular runout","זריקה רדיאלית","radial runout","זריקה","runout"]],[16,"זריקה כוללת","Total Runout",["זריקה כוללת","total runout"]],[17,"מירכוזיות","Concentricity",["מירכוזיות","קונצנטריות","concentricity","coaxiality"]],[18,"סימטריות","Symmetry",["סימטריות","symmetry"]],[19,"סיכום","Summary",[]]],"mfg":[[0,"מבוא: המפה","Introduction: the map",["תהליכי ייצור","manufacturing process","process selection"]],[1,"יציקה","Casting",["יציקה","יציקת","יצוק","יצוקה","casting","die casting","investment casting","sand casting"]],[2,"חישול","Forging",["חישול בתבנית","חישול חם","forging","forged","drop forging"]],[3,"שיחול","Extrusion",["שיחול","extrusion","extruded","אקסטרוזיה"]],[4,"חריטה","Turning",["חריטה","מחרטה","turning","lathe"]],[5,"כרסום","Milling",["כרסום","כרסם","כרסומת","milling","end mill","face mill","מרכז עיבוד","machining center"]],[6,"קידוח","Drilling",["קידוח","מקדח","drilling","drill","reamer","reaming","רימר","ריימר","בורינג","boring","שיקוע","counterbore","countersink"]],[7,"הברגה","Threading",["הברגה","תבריג","מברז","tapping","threading","thread milling","גלגול הברגה","thread rolling"]],[8,"השחזה","Grinding",["השחזה","grinding","אבן השחזה","grinding wheel","dressing","דרסינג"]],[9,"ברוצ'ינג (חיטוט)","Broaching",["ברוצ'ינג","ברוצינג","חיטוט","broach","broaching","חריץ שגם","keyway","ספליין","spline"]],[10,"גלגלי שיניים","Gears",["גלגל שיניים","גלגלי שיניים","gear","gears","hobbing","gear shaping"]],[11,"זיווד","Sheet metal fabrication",["זיווד","sheet metal","עיבוד פח"]],[12,"ניקוב","Punching",["ניקוב","punching","punch press","turret","nibbling"]],[13,"כיפוף","Bending",["כיפוף","bending","press brake","מכבש כיפוף","springback","קפיצה חוזרת","air bending"]],[14,"ערגול","Plate rolling",["ערגול","plate rolling","roll bending","4-roll","3-roll"]],[15,"כבישה והטבעה","Stamping",["כבישה","הטבעה","stamping","progressive die","deep drawing","משיכה עמוקה","coining"]],[16,"EDM חוט","EDM wire",["wire edm","edm חוט","חיתוך בחוט","wedm","edm","electrical discharge","ניצוץ"]],[17,"EDM שיקוע","EDM sinker",["sinker edm","edm שיקוע","die sinking","ram edm"]],[18,"לייזר","Laser",["לייזר","laser"]],[19,"חיתוך במים","Waterjet cutting",["חיתוך במים","waterjet","water jet","abrasive jet","garnet"]],[20,"פלזמה","Plasma",["פלזמה","plasma"]],[21,"כרסום 5 צירים","5-axis milling",["5 צירים","חמישה צירים","five-axis","5-axis","3+2","simultaneous"]],[22,"מחרטה מכרסמת ו-Swiss type","Mill-turn and Swiss-type",["swiss","mill-turn","מחרטה מכרסמת","live tool","ציר נגדי","sub-spindle","מחרטה שוויצרית"]],[23,"הונינג ולאפינג","Honing and lapping",["הונינג","לאפינג","honing","lapping","השחזת קדח"]],[24,"ייצור תוספתי","Additive manufacturing",["ייצור תוספתי","laser sintering","sls","הדפסת תלת","הדפסה תלת","additive","3d print","powder bed","dmls","slm","binder jet","wire arc additive"]]],"coat":[[0,"מפת עולם הציפויים","The Map of Coatings",["סוגי ציפויים","coating types","הגנה מקורוזיה","corrosion protection"]],[1,"ניקוי והכנת שטח","Cleaning and Surface Preparation",["ניקוי","הסרת שומנים","פיקלינג","degreas*","pickling","cleaning","הכנת שטח","surface preparation"]],[2,"התזה וגימור מכני","Blasting and Mechanical Finishing",["התזה","התזת","blasting","blast","grit","shot peen","sandblast","פרופיל שטח","surface profile","sa 2.5","גימור מכני","mechanical finish","tumbling","ויברציה","הברשה","brushing"]],[3,"אלקטרופוליש ופסיבציה","Electropolishing and Passivation",["אלקטרופוליש","electropolish*","פסיבציה","passivat*","astm a967"]],[4,"פוספטיזציה והשחרה","Phosphating and Black Oxide",["פוספט","פוספטיזציה","phosphat*","השחרה","black oxide","parkerizing"]],[5,"ציפוי המרה לאלומיניום","Aluminum Conversion Coatings",["ציפוי המרה","conversion coating","chromate","כרומט","alodine","אלודין","iridite","mil-dtl-5541","trivalent","תלת-ערכי"]],[6,"אנודיזציה","Anodizing",["אנודיז","אנודייז","אילגון","anodiz*","anodic","hard coat","mil-a-8625","mil-prf-8625"]],[7,"ציפוי חשמלי","Electroplating",["ציפוי חשמלי","ציפוי גלווני","electroplat*","plating","faraday","strike"]],[8,"אבץ, אבץ-ניקל וקדמיום","Zinc, Zinc-Nickel and Cadmium",["ציפוי אבץ","zinc plating","אבץ","zinc","zinc-nickel","אבץ-ניקל","zn-ni","קדמיום","cadmium","sacrificial"]],[9,"ניקל, כרום קשה, כסף וזהב","Nickel, Hard Chrome, Silver and Gold",["ניקל","nickel","כרום קשה","hard chrome","chrome","כרום","silver","כסף","זהב","gold"]],[10,"ניקל כימי","Electroless Nickel",["ניקל כימי","electroless","electroless nickel","ni-p","ניקל-זרחן","astm b733"]],[11,"גילוון בטבילה חמה","Hot-Dip Galvanizing",["גילוון","galvaniz*","hot-dip","hot dip","טבילה חמה","iso 1461","astm a123"]],[12,"עקרונות הצבע","Paint Principles",["צבע","צביעה","paint","painting","dft","עובי יבש","iso 12944","primer","פריימר","שכבת יסוד","topcoat"]],[13,"צבע נוזלי","Liquid Paint",["צבע נוזלי","liquid paint","hvlp","airless","spray painting","ריסוס צבע","electrostatic","אלקטרוסטט","קלייה","baking"]],[14,"צביעה באבקה","Powder Coating",["צביעה באבקה","צבע אבקה","powder coating","powder coat","tribo","קורונה","corona"]],[15,"צבע אלקטרופורטי · e-coat","Electrocoat (e-coat)",["e-coat","ecoat","electrocoat","electrophoretic","אלקטרופורטי","cathodic dip"]],[16,"ריסוס תרמי","Thermal Spray",["ריסוס תרמי","thermal spray","hvof","plasma spray","flame spray","arc spray","metallizing"]],[17,"PVD ו-CVD","PVD and CVD",["pvd","cvd","altin","ticn","tialn","crn","dlc","thin film"]],[18,"ציפויים מיוחדים","Special Coatings",["ptfe","טפלון","teflon","xylan","סיכה יבשה","dry film","dry lubricant","zinc flake","פתיתי אבץ","geomet","dacromet","mos2"]],[19,"בדיקות ותקנים","Testing and Standards",["ריסוס מלח","salt spray","astm b117","הדבקה","adhesion","cross-cut","עובי ציפוי","coating thickness","thickness gauge","מיקרו-קשיות","microhardness","שבירות מימן","hydrogen embrittlement"]],[20,"תכנון ובחירה","Design and Selection",["בחירת ציפוי","coating selection","ציפוי בשרטוט","coating callout"]]],"met":[[0,"מפת עולם החומרים","Map of the World of Materials",["אתילן-אקרילי","ethylene acrylic","vamac","אלומיניום אוקסיניטריד","aluminum oxynitride","פולימר","polymer","fluoropolymer","polyamide","homopolymer","copolymer","cast nylon 6","ניילון 6 יצוק","ניילון","פוליאמיד","פוליפתלאמיד","stanyl","ppe","kevlar","aramid","קבלר","polyphthalamide","nylon","acetal","vinyl","cpvc","pvc","peek","ptfe","foam","קצף","graphite","גרפיט","למינט","laminate","פלסטיק","plastic","קרמיקה","קרמיקות","ceramic","מרוכב","מרוכבים","composite","אלסטומר","elastomer","גומי","rubber","זכוכית","glass","ספיר","sapphire"]],[1,"מבנה גבישי וגרעינים","Crystal Structure and Grains",["מבנה גבישי","crystal structure","גרעין","גרעינים","grain","grains","bcc","fcc","hcp","נקע","נקעים","dislocation","lattice","סריג"]],[2,"תכונות מכניות ובדיקות","Mechanical Properties and Testing",["מתיחה","tensile","קשיות","hardness","הלם","impact","charpy","עייפות","fatigue","זחילה","creep","rockwell","brinell","vickers","גבול כניעה","yield strength","התארכות","elongation","קשיחות שבר","fracture toughness"]],[3,"סגסוגות ודיאגרמות פאזה","Alloys and Phase Diagrams",["פאזה","phase","דיאגרמת","diagram","אוטקטי","eutectic","תמיסה מוצקה","solid solution","ברזל-פחמן","iron-carbon","פריט","ferrite","פרליט","pearlite","צמנטיט","cementite","אוסטניט","austenite"]],[4,"מנגנוני חיזוק","Strengthening Mechanisms",["מנגנוני חיזוק","strengthening","עיבוד קר","cold work","cold working","work hardening","הקשחת משקע","precipitation hardening","הזדקנות","aging","age hardening","מרטנזיט","martensite","עידון גרעין","grain refinement"]],[5,"פלדות פחמן","Carbon Steels",["פלדת פחמן","פלדות פחמן","carbon steel","פלדת מבנה","פלדה מבנה","structural steel","פחמן נמוך","פחמן בינוני","פחמן גבוה","low carbon","medium carbon","high carbon","pipeline","צינורות נפט","a516"]],[6,"טיפולי חום בפלדה","Heat Treatment of Steel",["טיפול חום","טיפולי חום","heat treatment","heat treat","חישול רך","annealing","anneal","ריכוך","נרמול","normaliz*","הקשיה","hardening","quenching","quench","הרפיה","tempering","השבחה","quench and temper","שיורי","retained austenite","cryogenic","קריוגני","sub-zero","קירור עמוק"]],[7,"הקשיית פני שטח","Surface Hardening",["הקשיית פני שטח","פלדת חיסום","case-hardening steel","carburizing steel","surface hardening","case hardening","case harden","צמנטציה","carburiz*","carburis*","פחמון","ניטרידציה","nitrid*","nitrocarburiz*","ניטרו-פחמון","ferritic nitrocarburizing","חנקור","אינדוקציה","induction hardening","הקשיה בלהבה","flame hardening","עומק שכבה","case depth"]],[8,"פלדות סגסוגת","Alloy Steels",["פלדת סגסוגת","a387","פלדת שריון","armor steel","פלדות סגסוגת","alloy steel","פלדה cr-mo","פלדת cr-mo","cr-mo steel","ni-cr-mo steel","cr-ni-mo steel","פלדת ni-cr-mo","פלדת קפיצים","spring steel","cr-v","פלדת מסבים","bearing steel","maraging","מרג׳ינג","aermet","naval steel","פלדת חיל הים","4140","4340","4130","יכולת הקשיה","hardenability","cr-mo","ni-cr-mo","cr-ni-mo","cr-mo-v","jominy","ג׳ומיני"]],[9,"פלדות כלים","Tool Steels",["פלדת כלים","water hardening","פלדות כלים","tool steel","פלדת תבניות","mold steel","פלדת מהירות","hss","פלדה מהירה","high-speed steel","high speed steel","cpm","d2","h13"]],[10,"פלדות אל חלד","Stainless Steels",["נירוסטה ph","אוסטניטי","נירוסטה מרטנסיטית","נירוסטה אוסטניטית","נירוסטה פריטית","נירוסטה דופלקס","martensitic stainless","austenitic stainless","ferritic stainless","duplex stainless","ph stainless","stainless steel","נירוסטה","stainless","אל חלד","אל-חלד","אוסטניטית","austenitic","פריטית","ferritic","מרטנזיטית","martensitic","דופלקס","duplex","pren"]],[11,"ברזל יצוק","Cast Iron",["ברזל יצוק","ברזל יציקה","cast iron","ברזל כדורי","ductile iron","ברזל אפור","gray iron","grey iron","nodular","נודולרי","cgi","ni-resist","malleable","ni-hard"]],[12,"אלומיניום","Aluminum",["אלומיניום","aluminum","aluminium"]],[13,"נחושת וסגסוגותיה","Copper and Its Alloys",["copper-chromium-zirconium","נחושת מוקשית","nickel silver","כסף-ניקל","ארד","ברונזה אלומיניום","ברונזת אלומיניום","aluminum bronze","nickel aluminum bronze","נחושת","copper","פליז","brass","ברונזה","bronze","בריליום","beryllium"]],[14,"טיטניום","Titanium",["טיטניום","titanium"]],[15,"סגסוגות ניקל ומתכות מיוחדות","Nickel Alloys and Special Metals",["טנטלום-טונגסטן","tantalum-tungsten","רניום","rhenium","ניקל-כרום","ניקל-נחושת","ניקל-ברזל","nickel-copper","nickel-chromium","nickel-iron","סגסוגת ניקל","nickel alloy","סגסוגת קובלט","cobalt alloy","co-cr-ni-mo","co-ni-cr-mo","ni-cr","co-ni","ni-fe","fe-ni","feni*","low-expansion","incoloy","haynes","nimonic","waspaloy","udimet","nb-*","זיכרון צורה","shape memory","refractory","molybdenum","מוליבדן","tzm","זירקוניום","zirconium","ניוביום","niobium","טנטלום","tantalum","ניקל","nickel","inconel","אינקונל","monel","מונל","hastelloy","invar","kovar","קובלט","cobalt","stellite","מגנזיום","magnesium","superalloy","סגסוגת-על","סגסוגות-על"]],[16,"טונגסטן","Tungsten",["טונגסטן טהור","pure tungsten","טונגסטן","tungsten","סרמט","cermet","wolfram","קרביד צמנטי","cemented carbide","tungsten carbide","heavy alloy","wc-co"]],[17,"קורוזיה","Corrosion",["קורוזיה","corrosion","גלוונית","galvanic","נקודתית","pitting","סדיקת מאמץ","stress corrosion","שבירות מימן","hydrogen embrittlement","חלודה","rust","crevice"]],[18,"בלאי וחיכוך","Wear and Friction",["בלאי","wear","שחיקה","abrasion","abrasive wear","חיכוך","friction","סיכה","lubrication","lubricant","galling","tribolog*"]],[19,"עיבודיות","Machinability",["עיבודיות","machinability","חומר כלי חיתוך","חומר לכלי חיתוך","cutting tool material","שבב","שבבים","chip","chips","נוזל קירור","coolant","חומרי כלים","tool material"]],[20,"ריתוך והשפעתו על החומר","Welding and Its Effect on the Material",["ריתוך","welding","weld","haz","אזור מושפע חום","פחמן שקול","carbon equivalent"]],[21,"צורות אספקה","Supply Forms",["צורות אספקה","supply form","supply forms","bar stock","stock sizes"]],[22,"תקנים, תעודות ובדיקות קבלה","Standards, Certificates and Receiving Inspection",["תעודת חומר","תעודת בדיקה","certificate","en 10204","mill certificate","mill cert","עקיבות","traceability","בדיקת קבלה","receiving inspection"]],[23,"בחירת חומר","Material Selection",["בחירת חומר","material selection","ashby","מטריצת החלטה","decision matrix","עלות כוללת","total cost"]]],"drw":[[0,"השרטוט כחוזה","The Drawing as a Contract",["שרטוט כחוזה","engineering drawing","technical drawing"]],[1,"מערכות היטל","Projection Systems",["היטל","projection","first angle","third angle","זווית ראשונה","זווית שלישית"]],[2,"חתכים מתקדמים","Advanced Sections",["חתך","חתכים","section view","cross-section","cross section","half section"]],[3,"מוסכמות ופישוטים","Conventions and Simplifications",["מוסכמות","convention","conventions","פישוט","simplified","קו שבר","break line","קו נסתר","hidden line"]],[4,"פילוסופיית המידות","Dimensioning Philosophy",["מימוד","dimensioning","מידה","מידות","dimension","dimensions","baseline dimension","chain dimension"]],[5,"סבולות ברירת מחדל","Default Tolerances",["סבולת כללית","סבולות כלליות","general tolerance","general tolerances","iso 2768","default tolerance"]],[6,"עקרון המעטפת מול עקרון העצמאות","Envelope versus Independency",["עקרון העצמאות","independency","iso 8015","envelope requirement","עקרון המעטפת"]],[7,"התאמות ISO 286","Fits · ISO 286",["התאמות","fit","fits","iso 286","התאמה","clearance fit","interference fit","press fit","transition fit"]],[8,"שרשרת סבולות","Tolerance Stack-ups",["שרשרת סבולות","tolerance stack","stack-up","stack up","worst case","rss"]],[9,"מערכת המשטחים","The Datum Reference Frame",["מערכת ייחוס","datum reference frame","drf","ייחוס","datum"]],[10,"גאומטריה ומידות יחד","Geometric Tolerances and Dimensions Together",["סובלנות גיאומטרית","geometric tolerance","מסגרת בקרה"]],[11,"מרקם פני שטח","Surface Texture",["מרקם פני שטח","surface texture","surface finish","surface roughness","חספוס","roughness","ra","rz","גימור משטח","גימור פני שטח"]],[12,"סימוני ריתוך","Welding Symbols",["סמל ריתוך","סימון ריתוך","סימוני ריתוך","welding symbol","weld symbol"]],[13,"חומר, טיפול חום וציפוי","Material, Heat Treatment and Coating",["ציון חומר","הערת חומר","material callout","heat treatment note","coating callout"]],[14,"הברגות לעומק","Threads in Depth",["הברגה","הברגות","תבריג","thread","threads","threaded","tapped hole","unc","unf","פסיעה","pitch"]],[15,"אלמנטים מיוחדים","Special Features",["אלמנט מיוחד","special feature","knurl","knurling","פאזה","chamfer","undercut","חריץ שחרור","relief groove","center hole"]],[16,"אזור הכותרת וההערות","The Title Block and the Notes",["אזור הכותרת","טבלת כותרת","title block","הערות כלליות","general notes","revision block"]],[17,"שרטוטי הרכבה","Assembly Drawings",["שרטוט הרכבה","assembly drawing","bom","רשימת חלקים","parts list","balloon"]],[18,"יציקה, חישול, פח ופלסטיק","Casting, Forging, Sheet Metal, Plastics",["זווית שליפה","draft angle","parting line","קו חלוקה","שרטוט יציקה","casting drawing","sheet metal drawing","שרטוט פח"]],[19,"מאפיינים קריטיים ובדיקה","Critical Characteristics and Inspection",["מאפיין קריטי","מאפיינים קריטיים","critical characteristic","key characteristic","first article","fai","בדיקת פריט ראשון","cmm","מכונת מדידה"]],[20,"הגדרה מבוססת מודל · MBD","Model-Based Definition · MBD",["mbd","model-based","model based","pmi","מבוסס מודל","הגדרה מבוססת מודל"]],[21,"ניהול שינויים","Change Management",["ניהול שינויים","ecn","eco","engineering change","change management","revision","רוויזיה","שינוי הנדסי"]],[22,"קריאה מעיני היצרן","Reading Through the Manufacturer's Eyes",["ייצוריות","manufacturability","dfm","מעיני היצרן"]],[23,"סדנת אבחון","Diagnostic Workshop",["שגיאות בשרטוט","drawing errors","אבחון"]],[24,"פרוטוקול קריאה מלא","A Complete Reading Protocol",["פרוטוקול קריאה","reading protocol","רשימת תיוג","checklist"]]],"wld":[[0,"פתיחה","Introduction",[]],[1,"יסודות הריתוך","Welding Fundamentals",["יסודות הריתוך","welding fundamentals","welding basics","welding processes","תהליכי ריתוך"]],[2,"הקשת החשמלית ומקורות ההספק","The Electric Arc and Power Sources",["קשת חשמלית","electric arc","מקור הספק","מקור כוח","power source","זרם ריתוך","welding current","duty cycle","מחזור עבודה","קשת"]],[3,"חיבורים, הכנת קצוות ותנוחות","Joints, Edge Preparation and Positions",["הכנת קצוות","הכנת קצה","edge preparation","bevel","groove","שיפוע","תנוחת ריתוך","welding position","סוג חיבור","butt joint","lap joint","t-joint","corner joint","ריתוך פינה","fillet weld","ריתוך קת","butt weld"]],[4,"ריתוך באלקטרודה מצופה","Covered Electrode Welding",["אלקטרודה מצופה","covered electrode","smaw","stick welding","mma","e7018","e6013"]],[5,"ריתוך MIG/MAG","MIG/MAG Welding",["mig","mag","gmaw","gas metal arc","mig/mag"]],[6,"ריתוך בחוט מלית","Flux-Cored Arc Welding",["חוט מלית","חוט עם ליבה","fcaw","flux-cored","flux cored"]],[7,"ריתוך TIG","TIG Welding",["tig","gtaw","gas tungsten arc","אלקטרודת טונגסטן"]],[8,"ריתוך פלזמה","Plasma Arc Welding",["ריתוך פלזמה","plasma arc welding","paw"]],[9,"ריתוך תת-אבקתי","Submerged Arc Welding",["תת-אבקתי","תת אבקתי","submerged arc","saw welding"]],[10,"ריתוך התנגדות","Resistance Welding",["ריתוך התנגדות","resistance welding","ריתוך נקודתי","spot welding","spot weld","seam welding","projection welding"]],[11,"ריתוך לייזר","Laser Beam Welding",["ריתוך לייזר","laser welding","laser beam welding"]],[12,"ריתוך בקרן אלקטרונים","Electron Beam Welding",["קרן אלקטרונים","electron beam","ebw"]],[13,"ריתוך בחיכוך","Friction Welding",["ריתוך בחיכוך","friction welding","friction stir","fsw","inertia welding"]],[14,"הלחמה רכה וקשה","Soldering and Brazing",["הלחמה","soldering","brazing","solder","braze","הלחמה קשה","הלחמה רכה"]],[15,"ריתוך רובוטי ואוטומציה","Robotic Welding and Automation",["רובוט","robot","robotic","אוטומציה","automation","automated welding","cobot"]],[16,"מטלורגיה של הריתוך","Welding Metallurgy",["מטלורגיה של הריתוך","welding metallurgy","haz","heat affected zone","אזור מושפע חום","פחמן שקול","carbon equivalent","חימום מקדים","preheat","preheating","pwht","post-weld heat","interpass","בין-מעברים","בין מעברים","סדיקה קרה","cold cracking","hydrogen cracking"]],[17,"ריתוך פלדות","Welding Steels",["ריתוך פלדה","ריתוך פלדות","welding steel","פלדת","פלדה","steel","נירוסטה","stainless"]],[18,"אלומיניום וטיטניום","Aluminum and Titanium",["אלומיניום","aluminum","aluminium","טיטניום","titanium"]],[19,"עיוותים ומאמצים","Distortion and Stress",["עיוות","עיוותים","distortion","מאמץ שיורי","מאמצים שיוריים","residual stress","התכווצות","shrinkage"]],[20,"סימוני ריתוך בשרטוט","Welding Symbols on Drawings",["סמל ריתוך","סימון ריתוך","סימוני ריתוך","welding symbol","weld symbol","קו ייחוס","reference line","צד החץ","arrow side","ריתוך שדה","field weld","weld all around","ריתוך מסביב"]],[21,"חישוב תפרים וחוזק","Weld Calculation and Strength",["גרון","גרון התפר","throat","חישוב תפר","חישוב תפרים","weld size","רגל התפר","leg length","חוזק ריתוך","weld strength","אורך תפר"]],[22,"פגמי ריתוך","Weld Defects",["פגם","פגמי ריתוך","weld defect","defect","defects","porosity","נקבוביות","undercut","חתירה","סדק","crack","spatter","ניתזים","lack of fusion","חוסר היתוך","incomplete penetration","חוסר חדירה","slag inclusion","כלילות"]],[23,"בדיקות ריתוך","Weld Inspection",["בדיקת ריתוך","בדיקות ריתוך","weld inspection","ndt","בדיקה לא הורסת","radiograph","radiography","רנטגן","רדיוגרפיה","ultrasonic","על-קולית","magnetic particle","חלקיקים מגנטיים","penetrant","חודר","visual inspection","בדיקה חזותית"]],[24,"נהלים והסמכות","Procedures and Qualification",["נוהל ריתוך","wps","pqr","wpq","הסמכה","qualification","certification","aws d1.1","iso 15614","iso 9606"]],[25,"עלויות ריתוך","Welding Costs",["עלות ריתוך","עלויות ריתוך","welding cost","deposition rate","קצב שיקוע"]]],"heat":[[0,"מה זה טיפול חום","What Is Heat Treatment",["טיפול חום","טיפול תרמי","heat treatment","heat treat*"]],[1,"מה קורה בחימום","What Happens on Heating",["אוסטניט","austenite","austenitiz*","דיאגרמת ברזל פחמן","iron-carbon","iron carbon diagram","ac1","ac3"]],[2,"מה קורה בקירור","What Happens on Cooling",["מרטנזיט","martensite","בייניט","bainite","פרליט","pearlite","ttt","cct","קצב קירור","cooling rate"]],[3,"קשיות מול יכולת הקשיה","Hardness Versus Hardenability",["יכולת הקשיה","hardenability","jominy","קשיות","hardness"]],[4,"ריכוך","Annealing",["ריכוך","annealing","anneal*","ספרואידיזציה","spheroidiz*","מרוכך"]],[5,"נרמול","Normalizing",["נרמול","normaliz*","מנורמל"]],[6,"שחרור מאמצים","Stress Relieving",["שחרור מאמצים","stress reliev*","מאמצים שיוריים","residual stress"]],[7,"הקשיה: חימום לאוסטניט","Hardening: Heating to Austenite",["הקשיה","hardening","through hardening","מוקשה","quench and temper","q&t"]],[8,"אמצעי כיבוי","Quenching Media",["כיבוי","quench*","quenchant","מרווה"]],[9,"הרפיה","Tempering",["הרפיה","tempering","tempered","מורפה","שבירות הרפיה","temper embrittlement"]],[10,"מרטמפרינג, אוסטמפרינג וטיפול תת אפסי","Martempering, Austempering and Sub-Zero Treatment",["מרטמפרינג","martempering","אוסטמפרינג","austempering","טיפול תת אפסי","sub-zero","subzero","cryogenic","קריוגני","adi"]],[11,"הקשיה באינדוקציה ובלהבה","Induction and Flame Hardening",["אינדוקציה","induction","הקשיה באינדוקציה","induction hardening","הקשיה בלהבה","flame hardening"]],[12,"צמנטציה וקרבוניטרידציה","Carburizing and Carbonitriding",["צמנטציה","carburiz*","case hardening","קרבוניטרידציה","carbonitrid*","פלדת צמנטציה"]],[13,"ניטרידציה וניטרוקרבורציה","Nitriding and Nitrocarburizing",["ניטרידציה","ניטרציה","nitriding","nitrided","ניטרוקרבורציה","nitrocarburiz*","tufftride","qpq"]],[14,"לייזר, קרן אלקטרונים ובורידינג","Laser, Electron Beam and Boriding",["הקשיית לייזר","laser hardening","קרן אלקטרונים","electron beam","בורידינג","boriding","boronizing"]],[15,"פלדות כלים","Tool Steels",["פלדת כלים","פלדות כלים","tool steel","d2","h13","m2","o1","a2","s7","hss","פלדה מהירה"]],[16,"פלדות אל חלד","Stainless Steels",["נירוסטה","פלדת אל חלד","פלדות אל חלד","stainless","17-4","17-4ph","precipitation hardening","solution anneal*"]],[17,"אלומיניום","Aluminum",["אלומיניום","aluminum","aluminium","t6","t651","t73","הזדקנות","aging","solution treat*"]],[18,"טיטניום, נחושת בריליום וסגסוגות על","Titanium, Beryllium Copper and Superalloys",["טיטניום","titanium","ti-6al-4v","נחושת בריליום","beryllium copper","סגסוגות על","superalloy","inconel","אינקונל","hastelloy","waspaloy"]],[19,"ברזל יצוק","Cast Iron",["ברזל יצוק","cast iron","ductile iron","gray iron","grey iron","ברזל נודולרי","ברזל אפור"]],[20,"תנורים ואווירות","Furnaces and Atmospheres",["תנור","furnace","אווירה מגינה","protective atmosphere","vacuum furnace","תנור ואקום","endotherm*","אמבט מלח","salt bath"]],[21,"עיוות, סדקים ותכנון לטיפול חום","Distortion, Cracking and Design",["עיוות","distortion","סדקי כיבוי","quench crack*","warpage"]],[22,"בדיקות ובקרה","Testing and Control",["רוקוול","rockwell","ברינל","brinell","ויקרס","vickers","hrc","עומק שכבה","case depth","מטלוגרפיה","metallograph*","ams 2750","ams2750","pyrometry"]],[23,"מפרטים ושרטוט","Specifications and the Drawing",["מפרט","specification","ams 2759","ams2759","nadcap"]],[24,"מה מייקר טיפול חום","What Drives the Cost of Heat Treatment",["עלות טיפול חום","heat treatment cost"]]],"gear":[[0,"מה גלגל שיניים עושה","What a Gear Does",["גלגל שיניים","גלגלי שיניים","gear ratio","יחס העברה","תמסורת","gearbox"]],[1,"סוגי גלגלי שיניים","Types of Gears",["סוגי גלגלי שיניים","gear types","שיניים ישרות","spur","spur gear","helical","helical gear","שיניים משופעות","גלגל פנימי","internal gear","rack","מוט שיניים","herringbone"]],[2,"שפת השן","The Language of the Tooth",["מודול","module","זווית לחץ","pressure angle","involute","אבולבנטה","קוטר חלוקה","pitch diameter","pitch circle","backlash","מרחק צירים","center distance","addendum","dedendum"]],[3,"תיקוני פרופיל","Profile Shift",["תיקון פרופיל","profile shift","חיתוך תחתי","undercut","addendum modification"]],[4,"מערכות פלנטריות","Planetary Systems",["פלנטרי","פלנטרית","planetary","sun gear","planet gear","ring gear","carrier","כוכבית","epicyclic"]],[5,"תקלות וכשלים","Gear Failures",["pitting","spalling","scuffing","micropitting","שבר שן","tooth fracture","tooth breakage","שחיקת שיניים","gear failure"]],[6,"חישוב חוזק שן","Tooth Strength",["lewis","agma","iso 6336","חוזק שן","tooth strength","bending strength","contact stress","לחץ מגע","hertz"]],[7,"שימון","Lubrication",["שימון גלגלי שיניים","gear oil","gear lubrication","שמן תמסורת","ep additive","iso vg","צמיגות","viscosity"]],[8,"חומרים וחומר גלם","Materials and Raw Stock",["gear steel","8620","9310","4140","4340","17crnimo6","18crnimo7-6","ברונזה","bronze"]],[9,"חיתוך שיניים: hobbing","Hobbing",["hobbing","hob","gear hobbing"]],[10,"שאר שיטות החיתוך","Other Cutting Methods",["shaping","gear shaping","power skiving","skiving","broaching","ברוטש","gear milling","wire edm"]],[11,"ייצור גלגלים קוניים וגלגלי תולעת","Bevel and Worm Gears",["bevel","קוני","קוניים","גלגל קוני","spiral bevel","hypoid","היפואיד","worm","תולעת","worm gear","גלגל תולעת"]],[12,"טיפול חום","Heat Treatment",["צמנטציה","carburiz*","ניטרציה","nitriding","induction hardening","אינדוקציה","case depth","עומק שכבה"]],[13,"גימור השיניים","Tooth Finishing",["השחזת שיניים","gear grinding","shaving","honing","gear honing","superfinish*","lapping"]],[14,"דרגות דיוק ותקנים","Accuracy Grades and Standards",["דרגת דיוק","accuracy grade","iso 1328","agma 2015","din 3962","quality grade"]],[15,"מדידה ובדיקה","Measurement and Inspection",["מדידת גלגל","gear measurement","span measurement","מידה מעל שיניים","over pins","מעל פינים","gear inspection","double flank","single flank","master gear","גלגל אב"]],[16,"שרטוט של גלגל שיניים","The Gear Drawing",["שרטוט גלגל","gear drawing","gear data table","טבלת נתוני גלגל"]],[17,"מה מייקר גלגל שיניים, וסיכום","What Drives Gear Cost",["עלות גלגל","gear cost"]]],"qc":[[0,"מהי בקרת איכות","What Quality Control Is",["בקרת איכות","הבטחת איכות","quality control","quality assurance","cost of quality"]],[1,"יסודות המדידה","Measurement Fundamentals",["יסודות המדידה","הדירות","רזולוציה","repeatability","resolution","abbe","cosine error","שגיאת קוסינוס"]],[2,"דרישות האיכות מהשרטוט","Quality Requirements from the Drawing",["תוכנית ביקורת","תכנית ביקורת","מאפיינים קריטיים","inspection plan","ballooned drawing","key characteristic"]],[3,"קליבר ומד גובה","Caliper and Height Gauge",["קליבר","זחון","מד גובה","ורנייה","caliper","vernier","height gauge"]],[4,"מיקרומטרים ומדי קדח","Micrometers and Bore Gauges",["מיקרומטר","מד קדח","micrometer","bore gauge","bore gage"]],[5,"שעוני מדידה, שולחן גרניט ובלוקי מדידה","Dial Indicators, Surface Plate and Gauge Blocks",["שעון מדידה","אינדיקטור","שולחן גרניט","בלוקי מדידה","סרגל סינוס","dial indicator","surface plate","gauge block","gage block","sine bar"]],[6,"מדידי go / no go ומדידת הברגות","Go / No-Go Gauges and Thread Measurement",["go/no go","go no go","go / no go","עובר לא עובר","מדיד פקק","מדיד טבעת","פיני מדידה","plug gauge","ring gauge","pin gauge","taylor principle","thread gauge"]],[7,"טיב שטח","Surface Roughness",["טיב שטח","חספוס","פרופילומטר","surface roughness","profilometer","roughness tester"]],[8,"CMM: מבנה ועקרונות","The CMM: Structure and Principles",["cmm","מכונת מדידה","coordinate measuring","touch probe","ראש מדידה"]],[9,"CMM בפועל","The CMM in Practice",["תוכנית מדידה","cmm program","alignment","יישור החלק","stylus"]],[10,"מדידה אופטית וללא מגע","Optical and Non-Contact Measurement",["מדידה אופטית","פרופיל קומפרטור","פרופיל פרויקטור","סריקה תלת ממדית","optical comparator","profile projector","vision system","3d scan*","structured light","אור מובנה"]],[11,"סבולות גיאומטריות בפועל","Geometric Tolerances in Practice",["מדידת שטיחות","מדידת עיגוליות","מדידת זריקה","measuring flatness","measuring runout","measuring roundness"]],[12,"קשיות ובדיקות חומר","Hardness and Material Testing",["בדיקת קשיות","רוקוול","ברינל","ויקרס","hardness test*","rockwell","brinell","vickers","tensile test","בדיקת מתיחה"]],[13,"NDT","NDT",["ndt","בדיקות ללא הרס","בדיקות לא הרסניות","נוזל חודר","חלקיקים מגנטיים","זרמי מערבולת","אולטרסאונד","רנטגן","penetrant","magnetic particle","eddy current","ultrasonic","radiograph*"]],[14,"ביקורת קבלה","Incoming Inspection",["ביקורת קבלה","קבלת סחורה","incoming inspection","receiving inspection","תעודת חומר","material certificate"]],[15,"ביקורת בתהליך","In-Process Inspection",["ביקורת בתהליך","ביקורת סיור","in-process inspection","in process inspection","patrol inspection","on-machine probing"]],[16,"FAI","FAI",["fai","as9102","first article","חלק ראשון","ביקורת חלק ראשון"]],[17,"ביקורת סופית ודגימה","Final Inspection and Sampling",["aql","דגימה","תוכנית דגימה","תכנית דגימה","ביקורת סופית","sampling plan","final inspection","iso 2859","c=0","squeglia","zero acceptance"]],[18,"MSA ואי ודאות","MSA and Uncertainty",["msa","gage r&r","gauge r&r","r&r","אי ודאות","measurement uncertainty","measurement system analysis"]],[19,"SPC","SPC",["spc","תרשים בקרה","בקרה סטטיסטית","כושר תהליך","control chart","cpk","process capability","statistical process control"]],[20,"ניהול כיול","Calibration Management",["כיול","עקיבות","calibration","traceability","iso 17025"]],[21,"אי התאמות","Nonconformances",["אי התאמה","אי התאמות","ncr","mrb","ועדת חריגים","nonconformance","non-conformance","nonconforming","rework","עיבוד חוזר","use as is"]],[22,"חקר שורש","Root Cause Analysis",["חקר שורש","סיבת שורש","פעולה מתקנת","עצם הדג","8d","root cause","corrective action","5 whys","five whys","fishbone","ishikawa","capa"]],[23,"מערכות איכות ותיעוד","Quality Systems and Documentation",["iso 9001","as9100","as 9100","מערכת ניהול איכות","מבדק","תעודת התאמה","quality management system","qms","internal audit","certificate of conformance","coc"]],[24,"מה מייקר את הבדיקה, וסיכום","Cost Drivers, and Summary",["עלות הבדיקה","עלות בדיקה","inspection cost","cost of inspection"]]]};
    var KWRE = {};
    function kwHit(txt, k) {
      if (!txt) { return false; }
      if (/^[\x00-\x7f]+$/.test(k)) {
        var re = KWRE[k];
        if (!re) { var pre = k.charAt(k.length - 1) === '*', b = (pre ? k.slice(0, -1) : k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); re = KWRE[k] = new RegExp('(^|[^a-z0-9])' + b + (pre ? '' : '($|[^a-z0-9])')); }
        return re.test(txt);
      }
      return txt.indexOf(k) >= 0;
    }
    function chOf(vi, ctx) {
      var L = VCH[VK[vi]], best = null, bn = 0, bs = 0;
      if (!L || !ctx || (ctx.m && VK[vi] === 'coat')) { return null; }
      L.forEach(function (c) {
        var nl = 0, s = 0;
        c[3].forEach(function (k) { var len = k.replace(/\*$/, '').length, f = 1 + len / 8; if (kwHit(ctx.n, k)) { nl = Math.max(nl, len); s += 3 * f; } if (kwHit(ctx.c, k)) { s += f; } if (kwHit(ctx.d, k)) { s += f; } });
        if (nl > bn || (nl === bn && s > bs)) { bn = nl; bs = s; best = c; }
      });
      return bn > 0 || bs >= 4 ? best : null;
    }
    function ctxOf(n, c, d) { return { n: String(n || '').toLowerCase(), c: String(c || '').toLowerCase(), d: String(d || '').toLowerCase() }; }
    function termCtx(t) { return ctxOf([t.he, t.en, t.abbr].join(' | '), t.cat, t.def); }
    function itemCtx(it) { return ctxOf(it.he, it.cat, (it.def || '') + ' ' + (it.en || '')); }
    function matCtx(m) { var c = ctxOf(m.name + ' | ' + m.group, '', ''); c.m = true; return c; }

    /* ---------- helpers ---------- */
    var FIN = { '\u05da': '\u05db', '\u05dd': '\u05de', '\u05df': '\u05e0', '\u05e3': '\u05e4', '\u05e5': '\u05e6' };
    function norm(s) {
      s = String(s == null ? '' : s).toLowerCase().replace(/<[^>]*>/g, ' ').replace(/&/g, '').replace(/[\u0591-\u05C7]/g, '');
      s = s.replace(/([\u05D0-\u05EA])["'\u05F3\u05F4]([\u05D0-\u05EA])/g, '$1$2');   /* Hebrew acronyms keep together: \u05e1\u05dc"\u05d3, \u05d8"\u05d7 */
      s = s.replace(/[\u05da\u05dd\u05df\u05e3\u05e5]/g, function (c) { return FIN[c]; });
      return s.replace(/[^a-z0-9\u05D0-\u05EA.]+/g, ' ').replace(/(^|\s)\.+|\.+(\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
    }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function strip(h) { return String(h || '').replace(/<br\s*\/?>/gi, ' \u00b7 ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
    function lev(a, b, max) {
      if (Math.abs(a.length - b.length) > max) { return max + 1; }
      var prev = [], cur = [], i, j, rowMin, t;
      for (j = 0; j <= b.length; j++) { prev[j] = j; }
      for (i = 1; i <= a.length; i++) {
        cur[0] = i; rowMin = cur[0];
        for (j = 1; j <= b.length; j++) {
          cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1));
          if (cur[j] < rowMin) { rowMin = cur[j]; }
        }
        if (rowMin > max) { return max + 1; }
        t = prev; prev = cur; cur = t;
      }
      return prev[b.length];
    }
    function byKey(k) { for (var i = 0; i < CATS.length; i++) { if (CATS[i].k === k) { return CATS[i]; } } return null; }
    function cname(c) { return HE ? c.he : c.en; }
    function pageUrl(k) { return P + k + '.html'; }
    function $(id) { return document.getElementById(id); }

    /* ---------- index ---------- */
    var DOCS = [];
    /* names that mean the same thing (search-syn.js): a doc whose name holds one of a group's words is found by the others too.
       sf = other names of the doc's whole name, sp = other names of a part of it, s1 / s2 = their words (from one-word / longer names) */
    var SYNG = (window.MH_SYN || []).map(function (g) { var o = []; g.forEach(function (x) { var n = norm(x); if (n && o.indexOf(n) < 0) { o.push(n); } }); return o; });
    var SYNI = {};   /* first word of each name -> [group number, name], so a doc is compared only with names that can match it */
    SYNG.forEach(function (g, gi) { g.forEach(function (w) { var f = w.split(' ')[0]; (SYNI.hasOwnProperty(f) ? SYNI[f] : (SYNI[f] = [])).push([gi, w]); }); });
    function addSyn(d, names) {
      var hit = {};   /* group number -> 2 whole name, 1 part of it */
      d.sf = []; d.sp = []; d.s1 = []; d.s2 = [];
      names.forEach(function (a) {
        var pa = ' ' + a + ' ';
        a.split(' ').forEach(function (t) {
          if (SYNI.hasOwnProperty(t)) { SYNI[t].forEach(function (e) { if (a === e[1]) { hit[e[0]] = 2; } else if (!hit[e[0]] && pa.indexOf(' ' + e[1] + ' ') >= 0) { hit[e[0]] = 1; } }); }
        });
      });
      Object.keys(hit).forEach(function (gi) {
        var g = SYNG[gi], full = hit[gi] === 2;
        g.forEach(function (w) {
          var t = w.split(' '); (full ? d.sf : d.sp).push(w);
          if (t.length === 1) { if (d.s1.indexOf(w) < 0) { d.s1.push(w); } }
          else { t.forEach(function (x) { if (x.length > 1 && d.s2.indexOf(x) < 0) { d.s2.push(x); } }); }
        });
      });
    }
    function useOf(det) { var m = /<b>(?:\u05e9\u05d9\u05de\u05d5\u05e9|Use|Uses|Applications?)[^<]*:<\/b>\s*([^<]*)/i.exec(det || ''); return m ? m[1] : ''; }
    function addDoc(d) {
      d.an = d.aliases.map(norm).filter(Boolean);
      d.at = []; d.an.forEach(function (a) { a.split(' ').forEach(function (t) { if (t) { d.at.push(t); } }); });
      d.st = norm(d.secondary || '').split(' ').filter(Boolean);
      d.tx = ' ' + norm(d.text || '') + ' ';
      d.us = d.use ? ' ' + norm(d.use) + ' ' : '';
      if (d.type !== 'cat' && d.type !== 'vid') { addSyn(d, d.type === 'mat' ? d.an.concat(norm(d.secondary)) : d.an); }
      DOCS.push(d);
    }
    MATS.forEach(function (m, i) {
      var al = [m.name, m.id], k;
      if (m.equiv) { for (k in m.equiv) { if (m.equiv.hasOwnProperty(k)) { al.push(m.equiv[k]); al.push(k + ' ' + m.equiv[k]); } } }
      String(m.stds || '').split(/\s*[\/\u00b7,;]\s*/).forEach(function (x) { if (x) { al.push(x); } });
      addDoc({ type: 'mat', ref: i, aliases: al, secondary: m.group, use: useOf(m.det), text: strip(m.det) + ' ' + m.stds + ' ' + m.forms + ' ' + m.makers });
    });
    GLOS.forEach(function (g, i) { addDoc({ type: 'term', ref: i, aliases: [g.he, g.en, g.abbr], secondary: g.cat, text: (g.def || '') + ' ' + (g.expand || '') }); });
    CATS.forEach(function (c, i) { addDoc({ type: 'cat', ref: i, aliases: [c.he, c.en].concat(c.kw.split(' ')), secondary: '', text: '' }); });
    /* interactive machine models carry extra search words (al) and a small boost, so a model is not buried under glossary-style pages */
    ITEMS.forEach(function (it, i) { addDoc({ type: 'item', ref: i, aliases: [it.he, it.en].concat(it.al ? String(it.al).split(' ') : []), secondary: it.cat, text: (it.def || '') + ' ' + (it.kw || ''), boost: it.al ? 25 : 0, nt: norm(HE ? it.he : it.en).split(' ').filter(Boolean) }); });
    CALCS.forEach(function (c, i) { addDoc({ type: 'calc', ref: i, aliases: [c.t], secondary: CTABS[c.s] || '', text: c.d || '' }); });
    VIDS.forEach(function (v, i) { if (v.heOnly && !HE) { return; } addDoc({ type: 'vid', ref: i, aliases: [v.he, v.en].concat(v.kw.split(' ')), secondary: '', text: '' }); });

    /* every course chapter is a result of its own: found by its titles, its keywords (VCH) and their other names, and opens the course at that chapter */
    var CHS = [];
    VK.forEach(function (k, vi) {
      var v = VIDS[vi]; if (!v || (v.heOnly && !HE)) { return; }
      VCH[k].forEach(function (c) {
        CHS.push({ v: vi, n: c[0], t: HE ? c[1] : c[2], u: v.u[HE ? 0 : 1] + (k === 'gdt' ? '#' : '#ch=') + c[0] });
        addDoc({ type: 'ch', ref: CHS.length - 1, key: k + ':' + c[0], aliases: [c[1], c[2]], secondary: '', text: '' });
        var d = DOCS[DOCS.length - 1], kws = c[3].map(function (x) { return norm(x.replace(/\*$/, '')); }).filter(Boolean);
        addSyn(d, d.an.concat(kws));
        kws.forEach(function (w) {
          d.sf.push(w); if (w.indexOf(' ') < 0) { d.s1.push(w); } else { w.split(' ').forEach(function (x) { if (x.length > 1) { d.s2.push(x); } }); }
        });
        d.kw = kws; d.cw = norm(v.he + ' ' + v.en + ' ' + v.kw).split(' ');
      });
    });

    /* bilingual expansion learned from the glossary itself (Hebrew <-> English <-> abbreviation) */
    var EXP = {}, EXPP = {};
    function addExp(a, b) {
      if (!a || !b || a === b) { return; }
      if (b.indexOf(' ') < 0 && a.indexOf(' ') < 0) { EXP[a] = EXP[a] || []; if (EXP[a].indexOf(b) < 0) { EXP[a].push(b); } }
      if (!EXPP[a]) { EXPP[a] = b; }
    }
    GLOS.forEach(function (g) {
      var he = norm(g.he), en = norm(g.en), ab = norm(g.abbr);
      addExp(he, en); addExp(en, he); if (ab) { addExp(ab, en); addExp(en, ab); addExp(ab, he); addExp(he, ab); }
    });
    CATS.forEach(function (c) { var he = norm(c.he), en = norm(c.en); addExp(he, en); addExp(en, he); });

    /* curated synonyms and Hebrew transliterations of material, application and property words */
    var SYNSRC = [
      /* words the site used to use, so a search with the old word still finds the new one */
      ['גלגורת', 'גלילים'], ['כוננות', 'התאמה'], ['כוננויות', 'התאמות'], ['גיר', 'גלגל'], ['גירים', 'גלגלים'], ['כוכבית', 'פלנטרית', 'פלנטרי', 'planetary'],
      ['טמפרינג', 'הרפיה', 'tempering'], ['אניל', 'ריכוך', 'annealing'], ['אטמוספרה', 'אווירה'], ['כרסמת', 'כרסומת'], ['תשלובת', 'קשיח'], ['תשלובות', 'קשיחים'],
      ['inconel', '\u05d0\u05d9\u05e0\u05e7\u05d5\u05e0\u05dc'], ['hastelloy', '\u05d4\u05e1\u05d8\u05dc\u05d5\u05d9', '\u05d4\u05d0\u05e1\u05d8\u05dc\u05d5\u05d9'], ['monel', '\u05de\u05d5\u05e0\u05dc'], ['titanium', '\u05d8\u05d9\u05d8\u05e0\u05d9\u05d5\u05dd', '\u05d8\u05d9\u05d8\u05d0\u05e0\u05d9\u05d5\u05dd'], ['aluminum', 'aluminium', '\u05d0\u05dc\u05d5\u05de\u05d9\u05e0\u05d9\u05d5\u05dd', '\u05d0\u05dc\u05d5\u05de\u05e0\u05d9\u05d5\u05dd'],
      ['stainless', '\u05e0\u05d9\u05e8\u05d5\u05e1\u05d8\u05d4', '\u05e0\u05d9\u05e8\u05d5\u05e1\u05d8\u05d0', 'inox'], ['brass', '\u05e4\u05dc\u05d9\u05d6'], ['bronze', '\u05d1\u05e8\u05d5\u05e0\u05d6\u05d4'], ['copper', '\u05e0\u05d7\u05d5\u05e9\u05ea'], ['steel', '\u05e4\u05dc\u05d3\u05d4', '\u05e4\u05dc\u05d3\u05ea'], ['iron', '\u05d1\u05e8\u05d6\u05dc'], ['cast', '\u05d9\u05e6\u05d9\u05e7\u05d4', '\u05d9\u05e6\u05d5\u05e7', '\u05d9\u05e6\u05d5\u05e7\u05d4'],
      ['nylon', '\u05e0\u05d9\u05d9\u05dc\u05d5\u05df'], ['delrin', '\u05d3\u05dc\u05e8\u05d9\u05df', 'pom', 'acetal', '\u05d0\u05e6\u05d8\u05dc'], ['peek', '\u05e4\u05d9\u05e7'], ['ptfe', 'teflon', '\u05d8\u05e4\u05dc\u05d5\u05df'], ['ultem', '\u05d0\u05d5\u05dc\u05d8\u05dd', 'pei'], ['kevlar', '\u05e7\u05d1\u05dc\u05e8', '\u05e7\u05d5\u05d5\u05dc\u05e8'],
      ['carbon', '\u05e4\u05d7\u05de\u05df', '\u05e7\u05e8\u05d1\u05d5\u05df'], ['fiber', 'fibre', '\u05e1\u05d9\u05d1\u05d9\u05dd', '\u05e1\u05d9\u05d1'], ['composite', '\u05de\u05e8\u05d5\u05db\u05d1', '\u05e7\u05d5\u05de\u05e4\u05d5\u05d6\u05d9\u05d8'], ['ceramic', '\u05e7\u05e8\u05de\u05d9\u05e7\u05d4', '\u05e7\u05e8\u05de\u05d9'], ['tungsten', '\u05d8\u05d5\u05e0\u05d2\u05e1\u05d8\u05df'], ['carbide', '\u05e7\u05e8\u05d1\u05d9\u05d3'],
      ['magnesium', '\u05de\u05d2\u05e0\u05d6\u05d9\u05d5\u05dd'], ['beryllium', '\u05d1\u05e8\u05d9\u05dc\u05d9\u05d5\u05dd'], ['nickel', '\u05e0\u05d9\u05e7\u05dc'], ['zinc', '\u05d0\u05d1\u05e5', '\u05e6\u05d9\u05e0\u05e7'], ['zamak', '\u05d6\u05de\u05e7', '\u05d6\u05d0\u05de\u05e7'], ['maraging', '\u05de\u05e8\u05d2\u05d9\u05e0\u05d2'], ['duplex', '\u05d3\u05d5\u05e4\u05dc\u05e7\u05e1'], ['stellite', '\u05e1\u05d8\u05dc\u05d9\u05d9\u05d8'],
      ['spring', 'springs', '\u05e7\u05e4\u05d9\u05e5', '\u05e7\u05e4\u05d9\u05e6\u05d9\u05dd'], ['bearing', 'bearings', '\u05de\u05e1\u05d1', '\u05de\u05e1\u05d1\u05d9\u05dd'], ['gear', 'gears', '\u05d2\u05d9\u05e8', '\u05d2\u05d9\u05e8\u05d9\u05dd'], ['shaft', 'shafts', '\u05e6\u05d9\u05e8', '\u05e6\u05d9\u05e8\u05d9\u05dd'], ['bolt', 'bolts', 'screw', 'screws', 'fastener', '\u05d1\u05d5\u05e8\u05d2', '\u05d1\u05e8\u05d2\u05d9\u05dd'],
      ['nut', 'nuts', '\u05d0\u05d5\u05dd'], ['seal', 'seals', '\u05d0\u05d8\u05dd', '\u05d0\u05d8\u05de\u05d9\u05dd'], ['pipe', 'pipes', 'tube', 'tubes', '\u05e6\u05d9\u05e0\u05d5\u05e8', '\u05e6\u05d9\u05e0\u05d5\u05e8\u05d5\u05ea', '\u05e6\u05e0\u05e8\u05ea'], ['tank', 'vessel', '\u05de\u05d9\u05db\u05dc', '\u05de\u05d9\u05db\u05dc\u05d9\u05dd'], ['mold', 'mould', 'die', '\u05ea\u05d1\u05e0\u05d9\u05ea', '\u05ea\u05d1\u05e0\u05d9\u05d5\u05ea', '\u05d3\u05e4\u05d5\u05e1'],
      ['medical', 'implant', 'implants', '\u05e8\u05e4\u05d5\u05d0\u05d9', '\u05e9\u05ea\u05dc', '\u05e9\u05ea\u05dc\u05d9\u05dd'], ['aerospace', 'aircraft', 'aviation', '\u05de\u05d8\u05d5\u05e1', '\u05ea\u05e2\u05d5\u05e4\u05d4', '\u05ea\u05e2\u05d5\u05e4\u05ea\u05d9'], ['marine', 'naval', '\u05d9\u05de\u05d9', '\u05e1\u05e4\u05d9\u05e0\u05d4'], ['automotive', '\u05e8\u05db\u05d1'],
      ['pump', 'pumps', '\u05de\u05e9\u05d0\u05d1\u05d4', '\u05de\u05e9\u05d0\u05d1\u05d5\u05ea'], ['valve', 'valves', '\u05e9\u05e1\u05ea\u05d5\u05dd', '\u05e9\u05e1\u05ea\u05d5\u05de\u05d9\u05dd'], ['knife', 'knives', '\u05e1\u05db\u05d9\u05df', '\u05e1\u05db\u05d9\u05e0\u05d9\u05dd'], ['cutting', '\u05d7\u05d9\u05ea\u05d5\u05da'],
      ['rpm', '\u05e1\u05dc\u05d3'], ['strength', '\u05d7\u05d5\u05d6\u05e7'], ['hardness', '\u05e7\u05e9\u05d9\u05d5\u05ea'], ['yield', '\u05db\u05e0\u05d9\u05e2\u05d4'], ['density', '\u05e6\u05e4\u05d9\u05e4\u05d5\u05ea'], ['weight', '\u05de\u05e9\u05e7\u05dc'], ['welding', 'weld', 'welds', 'weldability', '\u05e8\u05d9\u05ea\u05d5\u05da', '\u05e8\u05d9\u05ea\u05d5\u05db\u05d9\u05d5\u05ea'],
      ['machining', 'machinability', '\u05e2\u05d9\u05d1\u05d5\u05d3', '\u05e2\u05d9\u05d1\u05d5\u05d3\u05d9\u05d5\u05ea'], ['corrosion', '\u05e7\u05d5\u05e8\u05d5\u05d6\u05d9\u05d4', '\u05d7\u05dc\u05d5\u05d3\u05d4', 'rust'], ['wear', '\u05e9\u05d7\u05d9\u05e7\u05d4', '\u05d1\u05dc\u05d0\u05d9'], ['fatigue', '\u05e2\u05d9\u05d9\u05e4\u05d5\u05ea'], ['creep', '\u05d6\u05d7\u05d9\u05dc\u05d4'], ['tolerance', '\u05e1\u05d5\u05d1\u05dc\u05e0\u05d5\u05ea'],
      ['thread', 'threads', '\u05d4\u05d1\u05e8\u05d2\u05d4', '\u05d4\u05d1\u05e8\u05d2\u05d5\u05ea'], ['standard', 'standards', '\u05ea\u05e7\u05df', '\u05ea\u05e7\u05e0\u05d9\u05dd'], ['casting', '\u05d9\u05e6\u05d9\u05e7\u05d4'], ['forging', 'forged', '\u05e4\u05d5\u05e8\u05d2']
    ];
    var SYN = {};
    SYNSRC.forEach(function (set) {
      var n = set.map(norm).filter(function (x) { return x && x.indexOf(' ') < 0; });
      n.forEach(function (a) { SYN[a] = SYN[a] || []; n.forEach(function (b) { if (b !== a && SYN[a].indexOf(b) < 0) { SYN[a].push(b); } }); });
    });
    function nre(src) { return new RegExp(src.replace(/[\u05da\u05dd\u05df\u05e3\u05e5]/g, function (c) { return FIN[c]; })); }
    var PFX = '(?:^| )[\u05d1\u05dc\u05d4\u05d5\u05db\u05de\u05e9]?';
    var PHRASES = [
      { re: nre(PFX + '\u05d2\u05dc\u05d2\u05dc(?:\u05d9)? \u05e9\u05d9\u05e0\u05d9\u05d9\u05dd(?= |$)'), alts: ['\u05e9\u05d9\u05e0\u05d9\u05d9\u05dd', 'gear', 'gears', '\u05d2\u05d9\u05e8'] },
      { re: nre(PFX + '(?:\u05e2\u05de\u05d9\u05d3\\S* (?:\u05d1|\u05dc)?\u05e7\u05d5\u05e8\u05d5\u05d6\u05d9\\S*|corrosion resist\\S*|resist\\S* (?:to )?corrosion|anti corrosion)'), alts: ['stainless', '\u05e0\u05d9\u05e8\u05d5\u05e1\u05d8\u05d4', 'titanium', '\u05d8\u05d9\u05d8\u05e0\u05d9\u05d5\u05dd', 'inconel', 'hastelloy', 'duplex', 'monel', 'corrosion', '\u05e7\u05d5\u05e8\u05d5\u05d6\u05d9\u05d4'] },
      { re: nre(PFX + '(?:\u05e2\u05de\u05d9\u05d3\\S* (?:\u05d1|\u05dc)?(?:\u05d7\u05d5\u05dd|\u05d8\u05de\u05e4\u05e8\u05d8\u05d5\u05e8\\S*)|heat resist\\S*|high temp\\S*)'), alts: ['inconel', 'hastelloy', 'titanium', 'tungsten', 'ceramic', 'stellite', 'refractory', 'superalloy', '\u05d8\u05de\u05e4\u05e8\u05d8\u05d5\u05e8\u05d4', '\u05e1\u05d5\u05e4\u05e8'] },
      { re: nre(PFX + '(?:\u05e2\u05de\u05d9\u05d3\\S* (?:\u05d1|\u05dc)?(?:\u05e9\u05d7\u05d9\u05e7\\S*|\u05d1\u05dc\u05d0\u05d9)|wear resist\\S*)'), alts: ['wear', '\u05e9\u05d7\u05d9\u05e7\u05d4', '\u05d1\u05dc\u05d0\u05d9', 'carbide', 'tungsten', 'stellite', 'hardened'] },
      { re: nre(PFX + '(?:\u05e7\u05dc(?= |$)|lightweight|light weight)'), alts: ['aluminum', 'magnesium', 'titanium', 'composite', '\u05d0\u05dc\u05d5\u05de\u05d9\u05e0\u05d9\u05d5\u05dd', '\u05de\u05d2\u05e0\u05d6\u05d9\u05d5\u05dd', '\u05d8\u05d9\u05d8\u05e0\u05d9\u05d5\u05dd', '\u05de\u05e8\u05d5\u05db\u05d1'] }
    ];
    PHRASES.forEach(function (p) { p.alts = p.alts.map(norm); });
    function setOf(map, words, val) { words.split(' ').forEach(function (w) { var n = norm(w); if (n) { map[n] = val === undefined ? 1 : val; } }); }
    var STOP = {}, HINT = {}, EQW = {}, DESIG = {}, CMPSEP = {}, MORE = {}, LESS = {}, PROPW = {};
    setOf(STOP, '\u05de\u05d4 \u05de\u05d9 \u05d0\u05d9\u05da \u05dc\u05de\u05d4 \u05d0\u05d9\u05d6\u05d4 \u05d0\u05d9\u05d6\u05d5 \u05d0\u05d9\u05e4\u05d4 \u05db\u05de\u05d4 \u05e9\u05dc \u05e2\u05dc \u05e2\u05dd \u05d1\u05d9\u05df \u05d0\u05ea \u05d6\u05d4 \u05d6\u05d5 \u05d6\u05d0\u05ea \u05d4\u05d5\u05d0 \u05d4\u05d9\u05d0 \u05d4\u05dd \u05dc\u05d9 \u05d0\u05e0\u05d9 \u05d9\u05e9 \u05d4\u05d0\u05dd \u05d0\u05d5 \u05d2\u05dd \u05db\u05dc \u05dc\u05e4\u05d9 \u05d0\u05dd \u05d0\u05d1\u05dc \u05db\u05d9 \u05e6\u05e8\u05d9\u05da \u05d0\u05e4\u05e9\u05e8 \u05d1\u05d5\u05d7\u05e8\u05d9\u05dd \u05d1\u05d5\u05d7\u05e8 \u05dc\u05d1\u05d7\u05d5\u05e8 \u05d4\u05d1\u05d3\u05dc \u05d4\u05d4\u05d1\u05d3\u05dc \u05d4\u05e9\u05d5\u05d5\u05d4 what whats how is are the of for a an to and or in on which between difference best can do does i my with be compare');
    setOf(HINT, '\u05d7\u05d5\u05de\u05e8 \u05d7\u05d5\u05de\u05e8\u05d9\u05dd material materials', 'mat'); setOf(HINT, '\u05de\u05d5\u05e0\u05d7 \u05de\u05d5\u05e0\u05d7\u05d9\u05dd term terms', 'term'); setOf(HINT, '\u05de\u05d7\u05e9\u05d1\u05d5\u05df \u05de\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05dd calculator calculators calc \u05d7\u05d9\u05e9\u05d5\u05d1 \u05d7\u05e9\u05d1 calculate calculation compute', 'calc'); setOf(HINT, '\u05e1\u05e8\u05d8\u05d5\u05df \u05e1\u05e8\u05d8\u05d5\u05e0\u05d9\u05dd video videos \u05e7\u05d5\u05e8\u05e1 course \u05e4\u05e8\u05e7 \u05e4\u05e8\u05e7\u05d9\u05dd chapter chapters', 'vid');
    setOf(EQW, '\u05e9\u05e7\u05d5\u05dc \u05e9\u05e7\u05d5\u05dc\u05d9\u05dd \u05e9\u05e7\u05d9\u05dc\u05d5\u05ea \u05e9\u05e7\u05d5\u05dc\u05d4 equivalent equivalents equal equals equivalence');
    setOf(DESIG, 'din en jis bs astm ams sae aisi iso mil gb uns gost');
    setOf(CMPSEP, '\u05de\u05d5\u05dc vs versus \u05dc\u05e2\u05d5\u05de\u05ea against');
    setOf(MORE, '\u05de\u05e2\u05dc \u05dc\u05e4\u05d7\u05d5\u05ea \u05d2\u05d3\u05d5\u05dc \u05d2\u05d3\u05d5\u05dc\u05d4 \u05d2\u05d1\u05d5\u05d4 \u05d2\u05d1\u05d5\u05d4\u05d4 \u05d9\u05d5\u05ea\u05e8 above over least greater higher more'); setOf(LESS, '\u05de\u05ea\u05d7\u05ea \u05e2\u05d3 \u05e7\u05d8\u05df \u05e7\u05d8\u05e0\u05d4 \u05e0\u05de\u05d5\u05da \u05e0\u05de\u05d5\u05db\u05d4 \u05e4\u05d7\u05d5\u05ea below under less most lower max maximum');
    var PROPORDER = ['Rp0', 'HB', '\u03c1', 'E', 'A', 'RM'];
    setOf(PROPW, '\u05db\u05e0\u05d9\u05e2\u05d4 yield rp0 rp02', 'Rp0'); setOf(PROPW, 'hb \u05d1\u05e8\u05d9\u05e0\u05dc brinell \u05e7\u05e9\u05d9\u05d5\u05ea hardness', 'HB'); setOf(PROPW, '\u05e6\u05e4\u05d9\u05e4\u05d5\u05ea density', '\u03c1'); setOf(PROPW, '\u05de\u05d5\u05d3\u05d5\u05dc modulus', 'E'); setOf(PROPW, '\u05d4\u05ea\u05d0\u05e8\u05db\u05d5\u05ea elongation', 'A'); setOf(PROPW, '\u05d7\u05d5\u05d6\u05e7 \u05de\u05ea\u05d9\u05d7\u05d4 tensile strength rm uts', 'RM');
    var UNITW = {}; setOf(UNITW, 'mpa gpa mm kg g cm3 \u05d2\u05e8\u05dd \u05e1\u05de');

    function alts(t) {
      var set = {}, u; set[t] = 1;
      (SYN[t] || []).forEach(function (x) { set[x] = 1; }); (EXP[t] || []).forEach(function (x) { set[x] = 1; });
      var px = null;
      if (/^[\u05d1\u05dc\u05d4\u05d5\u05db\u05de\u05e9][\u05D0-\u05EA]{3,}/.test(t)) { u = t.slice(1); if (!set[u] && u.length < 4) { px = {}; px[u] = 1; } set[u] = 1; (SYN[u] || []).forEach(function (x) { set[x] = 1; }); (EXP[u] || []).forEach(function (x) { set[x] = 1; }); }
      /* a 3-letter word left after taking off a prefix letter scores fully only as a whole word; as the start of a longer word it scores low
         (\u05de\u05d1\u05e8\u05d6 is a tap, not \u05de+\u05d1\u05e8\u05d6 at the start of \u05d1\u05e8\u05d6\u05dc) */
      var out = Object.keys(set); if (px) { out.px = px; } return out;
    }
    function prepTokens(tokens, hasPhrase) {
      var out = [], hint = null, eq = false, soft = [], hard = [];
      tokens.forEach(function (t) {
        var b = (t.length >= 4 && /^[\u05d1\u05dc\u05d4\u05d5\u05db\u05de\u05e9]/.test(t)) ? t.slice(1) : t;
        if (EQW[t] || EQW[b]) { eq = true; return; }
        if (HINT[t] || HINT[b]) { hint = hint || HINT[t] || HINT[b]; return; }
        if (STOP[t] || (t.length < 2 && !/^[0-9]$/.test(t))) { return; }
        out.push(t);
      });
      if (!out.length && !hasPhrase) { out = tokens.filter(function (t) { return !EQW[t]; }); hint = null; }
      out.forEach(function (t) { if (DESIG[t] && out.length > 1) { soft.push(t); } else { hard.push(t); } });
      if (!hard.length && !hasPhrase) { hard = out; soft = []; }
      return { hard: hard, soft: soft, hint: hint, eq: eq };
    }
    function numRange(str) {
      var m = String(str || '').replace(/(\d),(\d{3})/g, '$1$2').match(/[0-9]+(?:\.[0-9]+)?/g);
      if (!m) { return null; } var a = parseFloat(m[0]), b = parseFloat(m[m.length - 1]); return [Math.min(a, b), Math.max(a, b)];
    }
    function parseQuery(q) {
      var raw = String(q || '').replace(/>=|\u2265/g, ' \u05dc\u05e4\u05d7\u05d5\u05ea ').replace(/<=|\u2264/g, ' \u05e2\u05d3 ').replace(/>/g, ' \u05de\u05e2\u05dc ').replace(/</g, ' \u05de\u05ea\u05d7\u05ea ');
      var n = norm(raw); if (!n) { return null; }
      var phrase = []; PHRASES.forEach(function (p) { if (p.re.test(n)) { n = n.replace(p.re, ' ').replace(/\s+/g, ' ').trim(); phrase.push({ alts: p.alts, rank: p.rank }); } });
      var tokens = n.split(' ').filter(Boolean), i, j;
      var P = { n: norm(q), tokens: tokens, phrase: phrase, compare: null, filter: null, eq: false, hint: null, groups: [], soft: [] };
      for (i = 1; i < tokens.length - 1; i++) { if (CMPSEP[tokens[i]]) { P.compare = { a: tokens.slice(0, i), b: tokens.slice(i + 1) }; break; } }
      var use = tokens;
      if (!P.compare) {
        var prop = null, cmp = null, num = null;
        for (j = 0; j < PROPORDER.length && !prop; j++) { for (i = 0; i < tokens.length; i++) { if (PROPW[tokens[i]] === PROPORDER[j]) { prop = PROPORDER[j]; break; } } }
        for (i = 0; i < tokens.length; i++) { if (MORE[tokens[i]]) { cmp = 'more'; } else if (LESS[tokens[i]]) { cmp = 'less'; } if (num === null && /^[0-9]+(\.[0-9]+)?$/.test(tokens[i])) { num = parseFloat(tokens[i]); } }
        if (prop && cmp && num !== null) {
          P.filter = { prop: prop, cmp: cmp, num: num };
          use = tokens.filter(function (t) { return !PROPW[t] && !MORE[t] && !LESS[t] && !UNITW[t] && !/^[0-9]+(\.[0-9]+)?$/.test(t); });
        }
      }
      var pp = prepTokens(use, phrase.length > 0); P.eq = pp.eq; P.hint = pp.hint; P.soft = pp.soft;
      P.groups = pp.hard.map(function (t) { return { alts: alts(t), t: t }; }).concat(phrase);
      return P;
    }

    /* ---------- search ---------- */
    function synScore(d, t) {
      var b = 0, i, a;
      if (!d.s1) { return 0; }
      for (i = 0; i < d.s1.length; i++) {
        a = d.s1[i]; if (a === t) { return 92; }
        if (t.length >= 3 && a.indexOf(t) === 0) { b = Math.max(b, 62); }
        else if (t.length >= 5 && b < 40 && a.charAt(0) === t.charAt(0) && lev(t, a, 1) <= 1) { b = 40; }
      }
      for (i = 0; b < 55 && i < d.s2.length; i++) { a = d.s2[i]; if (a === t) { b = 55; } }
      if (!b && d.cw && d.cw.indexOf(t) >= 0) { b = 20; }   /* the course a chapter belongs to */
      return b;
    }
    function tokScore(d, t) { var s = nameScore(d, t); return s >= 92 ? s : Math.max(s, synScore(d, t)); }
    function nameScore(d, t) {
      var best = 0, i, a, isNum = /^[0-9.]+$/.test(t);
      for (i = 0; i < d.at.length; i++) {
        a = d.at[i];
        if (a === t) { return 100; }
        if (a.indexOf(t) === 0 && t.length >= 2) { best = Math.max(best, 70); }
        else if (t.length >= 3 && a.indexOf(t) > 0) { best = Math.max(best, isNum ? 55 : 38); }
      }
      if (best >= 70) { return best; }
      for (i = 0; i < d.st.length; i++) { a = d.st[i]; if (a === t) { best = Math.max(best, 60); } else if (t.length >= 3 && a.indexOf(t) === 0) { best = Math.max(best, 42); } }
      if (best >= 42) { return best; }
      if (d.us && t.length >= 2 && d.us.indexOf(' ' + t) >= 0) { best = Math.max(best, 30); }
      if (t.length >= 4 && !isNum) {
        var max = t.length >= 8 ? 2 : 1, dd;
        for (i = 0; i < d.at.length; i++) { a = d.at[i]; if (Math.abs(a.length - t.length) <= max && a.charAt(0) === t.charAt(0)) { dd = lev(t, a, max); if (dd <= max) { best = Math.max(best, 46 - dd * 6); } } }
        if (best >= 34) { return best; }
      }
      if (best >= 30) { return best; }
      if (d.tx.indexOf(' ' + t) >= 0) { best = Math.max(best, 12); } else if (t.length >= 4 && d.tx.indexOf(t) >= 0) { best = Math.max(best, 8); }
      return best;
    }
    function groupBest(d, g) { var b = 0, k, s, px = g.alts.px; for (k = 0; k < g.alts.length; k++) { s = px && px[g.alts[k]] ? Math.min(tokScore(d, g.alts[k]), d.at.indexOf(g.alts[k]) >= 0 ? 100 : d.st.indexOf(g.alts[k]) >= 0 ? 60 : 30) : tokScore(d, g.alts[k]); if (s > b) { b = s; } } return b; }
    var WEAK = false;
    function cutResults(out) {
      out.sort(function (a, b) { return b.s - a.s; });
      var top = 0; out.forEach(function (r) { if (r.d.type !== 'ch') { top = Math.max(top, r.s - (r.sy || 0)); } });   /* chapters and other names do not raise the bar for the rest */
      if (!WEAK && out.length && out[0].s >= 70) { var cut = Math.max(15, top * 0.25), kept = out.filter(function (r) { return r.s >= cut; }); kept.hidden = out.length - kept.length; return kept; }
      out.hidden = 0; return out;
    }
    function runGroups(groups, soft, hint, onlyType, nq, relaxed) {
      var softG = soft.map(function (t) { return { alts: alts(t) }; }), out = [], i, d, gi, b, tot, sy, matched, need = relaxed ? Math.max(1, Math.ceil(groups.length * 0.5)) : groups.length, seen = [];
      for (gi = 0; gi < groups.length; gi++) { seen[gi] = false; }
      for (i = 0; i < DOCS.length; i++) {
        d = DOCS[i]; if (onlyType && d.type !== onlyType) { continue; }
        tot = 0; matched = 0; sy = 0;
        for (gi = 0; gi < groups.length; gi++) { b = groupBest(d, groups[gi]); if (b > 0) { matched++; tot += b; seen[gi] = true; } else if (!relaxed) { break; } }
        if (matched < need) { continue; }
        if (relaxed) { tot = tot * matched / groups.length; }
        softG.forEach(function (g) { if (groupBest(d, g) >= 70) { tot += 15; } });
        if (d.type === 'mat' && d.st.length && groups.some(function (g) { return g.alts.indexOf(d.st[0]) >= 0; })) { tot += 30; }
        /* a model whose own name holds the query word comes before models that only carry it as a search word */
        if (d.nt && d.boost && groups.length && groups.every(function (g) { return g.alts.some(function (a) { return a.length >= 3 && d.nt.some(function (t) { return t.indexOf(a) === 0; }); }); })) { tot += 20; }
        if (hint && d.type === hint) { tot += 150; }
        if (nq && d.an.indexOf(nq) >= 0) { tot += 60; }
        else if (nq && d.sf && d.sf.indexOf(nq) >= 0) { tot += 55; sy = 55; }
        else if (nq && d.sp && d.sp.indexOf(nq) >= 0) { tot += 25; sy = 25; }
        if (d.type === 'ch') { if (hint === 'vid') { tot += 150; } else if (tot < 40 * groups.length) { continue; } var ki = nq ? d.kw.indexOf(nq) : -1; if (ki >= 0) { tot += Math.max(0, 10 - ki); } }   /* a chapter's first keywords are its main ones */
        if (tot > 0) { out.push({ d: d, s: tot, sy: sy }); }
      }
      out = relaxed ? (function (o) { o.sort(function (a, b2) { return b2.s - a.s; }); return o.length ? o.filter(function (r) { return r.s >= o[0].s * 0.4; }) : o; })(out) : cutResults(out);
      /* machine models that match by name or search word move up, three at most, after the cut so nothing else is dropped */
      var up = out.filter(function (r) { return r.d.boost && r.s >= 70 * Math.max(1, groups.length); }).slice(0, 3);
      if (up.length) { var hid = out.hidden; up.forEach(function (r) { r.s += r.d.boost; }); out.sort(function (a, b2) { return b2.s - a.s; }); out.hidden = hid; }
      out.seen = seen; return out;
    }
    function topMat(tokens) {
      var pp = prepTokens(tokens, false); if (!pp.hard.length) { return null; }
      var res = runGroups(pp.hard.map(function (t) { return { alts: alts(t), t: t }; }), pp.soft, null, 'mat', null, false); return res.length ? res[0].d : null;
    }
    var VOCAB = null;
    function vocab() { if (VOCAB) { return VOCAB; } VOCAB = {}; DOCS.forEach(function (d) { d.at.concat(d.s1 || []).forEach(function (t) { if (t.length >= 4 && /^[a-z\u05D0-\u05EA]+$/.test(t)) { VOCAB[t] = (VOCAB[t] || 0) + 1; } }); }); return VOCAB; }
    function nearest(t) {
      var V = vocab(), best = null, bd = 99, k, d, lim = t.length >= 6 ? 2 : 1;
      for (k in V) { if (V.hasOwnProperty(k) && Math.abs(k.length - t.length) <= lim) { d = lev(t, k, lim); if (d < bd || (d === bd && best && V[k] > V[best])) { bd = d; best = k; } } }
      return bd <= lim ? best : null;
    }
    function suggest(P) {
      var changed = false, words = P.groups.map(function (g) {
        if (!g.t || g.t.length < 4) { return g.t || ''; }
        var any = false, i; for (i = 0; i < DOCS.length && !any; i++) { if (tokScore(DOCS[i], g.t) > 0) { any = true; } }
        if (any) { return g.t; } var n = nearest(g.t); if (n) { changed = true; return n; } return g.t;
      });
      return changed ? words.join(' ') : '';
    }
    function pval(m, k) { return numRange(m.props && m.props[k]); }
    function eqAnswer(P, res, q) {
      if (!res.length || res[0].d.type !== 'mat') { return null; }
      var m = MATS[res[0].d.ref], k, via = false;
      if (!m.equiv) { return null; }
      if (P.n !== norm(m.name) && P.n !== norm(m.id)) { for (k in m.equiv) { if (m.equiv.hasOwnProperty(k) && (P.n === norm(m.equiv[k]) || P.n === norm(k + ' ' + m.equiv[k]))) { via = true; } } }
      if (!P.eq && !via) { return null; }
      var parts = []; for (k in m.equiv) { if (m.equiv.hasOwnProperty(k)) { parts.push(k + ': <b>' + esc(m.equiv[k]) + '</b>'); } }
      return '<div class="xans">\ud83d\udd01 ' + (via ? '<b>' + esc(String(q).trim()) + '</b> ' + L.eqIs + '<b>' + esc(m.name) + '</b>' : '<b>' + esc(m.name) + '</b>') + ' \u00b7 ' + esc(m.group) + '<div class="xansl">' + parts.join(' \u00b7 ') + '</div>' +
        '<div class="xchips" style="margin-top:8px"><button type="button" class="xchip mat" data-act="open" data-type="mat" data-ref="' + res[0].d.ref + '">\ud83d\udd29 ' + L.eqOpen + '</button></div><div class="xnote">' + L.eqNote + '</div></div>';
    }
    function searchFull(q) {
      var P = parseQuery(q); if (!P) { return null; }
      var R = { results: [], answer: null, compare: null, filter: null, note: '', suggestion: '', mode: 'strict', P: P };
      if (P.compare) {
        var a = topMat(P.compare.a), b = topMat(P.compare.b);
        if (a && b && a.ref !== b.ref) { R.compare = { a: a.ref, b: b.ref }; R.results = [{ d: a, s: 300 }, { d: b, s: 300 }]; R.mode = 'compare'; return R; }
      }
      if (P.filter) {
        var base = P.groups.length ? runGroups(P.groups, P.soft, null, 'mat', null, false) : null, list = [], F = P.filter;
        MATS.forEach(function (m, i) {
          var r = pval(m, F.prop); if (!r) { return; }
          if (base && !base.some(function (x) { return x.d.ref === i; })) { return; }
          if (F.cmp === 'more' ? r[1] >= F.num : r[0] <= F.num) { list.push({ i: i, r: r }); }
        });
        var famOf = function (i) { var d = DOCS[i]; return d.st.length && P.groups.some(function (g) { return g.alts.indexOf(d.st[0]) >= 0; }) ? 1 : 0; };
        list.forEach(function (x) { x.f = P.groups.length ? famOf(x.i) : 0; });
        list.sort(function (x, y) { return (y.f - x.f) || (F.cmp === 'more' ? y.r[1] - x.r[1] : x.r[0] - y.r[0]); });
        R.filter = { prop: F.prop, cmp: F.cmp, num: F.num, count: list.length, items: list.slice(0, 60) };
        R.results = list.slice(0, 60).map(function (x) { return { d: DOCS[x.i], s: 200 }; }); R.mode = 'filter'; return R;
      }
      var res = runGroups(P.groups, P.soft, P.hint, null, P.n, false), hiddenCount = res.hidden || 0;
      if (!res.length && P.groups.length > 1) { res = runGroups(P.groups, P.soft, P.hint, null, P.n, true); if (res.length) { R.mode = 'relaxed'; R.note = L.relaxed; hiddenCount = 0; } }
      else if (res.length && res.length < 5 && P.groups.length > 1) {
        var extra = runGroups(P.groups, P.soft, P.hint, null, P.n, true).filter(function (r) { return (r.d.type === 'calc' || r.d.type === 'vid') && !res.some(function (x) { return x.d === r.d; }); });
        res = res.concat(extra.slice(0, 4));
      }
      if (!res.length) { R.mode = 'none'; R.suggestion = suggest(P); }
      if (res.length && P.phrase.some(function (p) { return p.rank; })) {
        var mm = res.filter(function (r) { return r.d.type === 'mat' && pval(MATS[r.d.ref], '\u03c1'); });
        mm.sort(function (x, y) { return pval(MATS[x.d.ref], '\u03c1')[0] - pval(MATS[y.d.ref], '\u03c1')[0]; });
        mm.forEach(function (r, i) { r.s = 500 - i; });
        res = mm.concat(res.filter(function (r) { return mm.indexOf(r) < 0; }));
      }
      R.hidden = hiddenCount; R.results = res; R.answer = eqAnswer(P, res, q);
      return R;
    }
    function search(q) { var R = searchFull(q); return R === null ? null : R.results; }
    function hl(text, q) {
      var out = esc(text);
      norm(q).split(' ').filter(function (t) { return t.length >= 2; }).forEach(function (t) {
        try { out = out.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); } catch (e) { /* ignore */ }
      });
      return out;
    }

    /* ---------- links between concepts (built once from the existing text) ---------- */
    var SIGS = [], GTX = [], MTX = [], MENT = [], DF = [], RMENT = [], MATS_OF = [], built = false;
    function build() {
      if (built) { return; } built = true;
      GLOS.forEach(function (g, i) {
        var seen = {};
        [g.he, g.en, g.abbr].forEach(function (s) {
          var n = norm(s); if (!n || seen[n]) { return; } seen[n] = 1;
          var lat = /^[a-z0-9. ]+$/.test(n);
          if (/^[0-9. ]+$/.test(n)) { return; }
          if (n.length < 4 && !(lat && n.length >= 3 && String(s) === String(s).toUpperCase())) { return; }
          SIGS.push({ i: i, sig: n, lat: lat });
        });
        GTX[i] = ' ' + norm((g.def || '') + ' ' + (g.expand || '')) + ' '; MENT[i] = []; DF[i] = 0; RMENT[i] = []; MATS_OF[i] = [];
      });
      function has(txt, s) { return s.lat ? txt.indexOf(' ' + s.sig) >= 0 : txt.indexOf(s.sig) >= 0; }
      GLOS.forEach(function (g, i) {
        var found = {};
        SIGS.forEach(function (s) { if (s.i !== i && !found[s.i] && has(GTX[i], s)) { found[s.i] = 1; MENT[i].push(s.i); DF[s.i]++; RMENT[s.i].push(i); } });
      });
      MATS.forEach(function (m, mi) {
        MTX[mi] = ' ' + norm(strip(m.det) + ' ' + m.group) + ' ';
        var found = {}; SIGS.forEach(function (s) { if (!found[s.i] && has(MTX[mi], s)) { found[s.i] = 1; MATS_OF[s.i].push(mi); } });
      });
    }
    function genLimit() { return Math.max(25, Math.round(GLOS.length * 0.03)); }
    function isGeneric(j) { return DF[j] > genLimit(); }
    function mentionsOf(i, n) { return MENT[i].filter(function (j) { return !isGeneric(j); }).sort(function (a, b) { return DF[a] - DF[b]; }).slice(0, n); }
    function mentionedIn(i, n) { var c = GLOS[i].cat; return RMENT[i].slice().sort(function (a, b) { return (GLOS[b].cat === c) - (GLOS[a].cat === c); }).slice(0, n); }
    function matTerms(mi, n) { var out = [], j; for (j = 0; j < GLOS.length; j++) { if (!isGeneric(j) && MATS_OF[j].indexOf(mi) >= 0) { out.push(j); } } return out.sort(function (a, b) { return DF[a] - DF[b]; }).slice(0, n); }
    function numRM(m) { var x = String((m.props && m.props.RM) || '').match(/[0-9]+(\.[0-9]+)?/); return x ? parseFloat(x[0]) : 0; }
    function similar(mi, n) {
      var m = MATS[mi], fam = m.group.split(' ')[0], rm = numRM(m), codes = {}, out = [], k;
      if (m.equiv) { for (k in m.equiv) { if (m.equiv.hasOwnProperty(k)) { codes[norm(m.equiv[k])] = 1; } } }
      MATS.forEach(function (o, oi) {
        if (oi === mi) { return; } var s = 0, k2, d, r2;
        if (o.equiv) { for (k2 in o.equiv) { if (o.equiv.hasOwnProperty(k2) && codes[norm(o.equiv[k2])]) { s += 50; break; } } }
        if (o.group === m.group) { s += 30; } else if (o.group.split(' ')[0] === fam) { s += 10; }
        r2 = numRM(o); if (rm && r2) { d = Math.abs(Math.log(rm / r2)); s += Math.max(0, 20 * (1 - Math.min(1, d / 0.4))); }
        if (s >= 28) { out.push({ i: oi, s: s }); }
      });
      out.sort(function (a, b) { return b.s - a.s; }); return out.slice(0, n).map(function (x) { return x.i; });
    }
    function vcOf(m) {
      var d = strip(m.det), x = d.match(/Vc\s*=\s*(\d+)\s*[-\u2013]\s*(\d+)/);
      if (x) { return { lo: +x[1], hi: +x[2], mid: Math.round((+x[1] + +x[2]) / 2) }; }
      x = d.match(/Vc\s*=\s*(\d+)/); return x ? { lo: +x[1], hi: +x[1], mid: +x[1] } : null;
    }
    function vidChip(v, ctx) {
      var vi = VIDS.indexOf(v), c = chOf(vi, ctx), href = v.u[HE ? 0 : 1], lab = esc(HE ? v.he : v.en);
      if (c) { href += (VK[vi] === 'gdt' ? '#' : '#ch=') + c[0]; lab += ': ' + (HE ? '\u05e4\u05e8\u05e7 ' : 'chapter ') + c[0] + ' ' + esc(HE ? c[1] : c[2]); }
      return chipLink(href, '\ud83c\udfac ' + lab, 'vid');
    }
    function videosFor(keys, n) { var out = []; VIDS.forEach(function (v) { if (v.heOnly && !HE) { return; } if (keys.some(function (k) { return v.pages.indexOf(k) >= 0; })) { out.push(v); } }); return out.slice(0, n || 2); }

    /* ---------- rendering ---------- */
    var trail = [];
    function chipOpen(type, ref, label, cls) { return '<button type="button" class="xchip ' + (cls || type) + '" data-act="open" data-type="' + type + '" data-ref="' + ref + '">' + (type === 'mat' ? '\ud83d\udd29 ' : type === 'item' ? '\ud83d\uddc2\ufe0f ' : '\ud83d\udcd6 ') + esc(label) + '</button>'; }
    function chipSearch(q, label) { return '<button type="button" class="xchip mat" data-act="search" data-q="' + esc(q) + '">' + esc(label || q) + '</button>'; }
    function chipLink(url, label, cls) { return '<a class="xchip ' + (cls || 'cat') + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + label + '</a>'; }
    function group(title, html, note) { if (!html) { return ''; } return '<div class="xrelg"><h4>' + title + (note ? ' <span class="xnote">' + note + '</span>' : '') + '</h4><div class="xchips">' + html + '</div></div>'; }
    function relMat(mi) {
      var m = MATS[mi], txt = strip(m.det), g = '', count = 0, pages = [], k;
      var eq = ''; if (m.equiv) { for (k in m.equiv) { if (m.equiv.hasOwnProperty(k)) { eq += chipSearch(m.equiv[k], k + ': ' + m.equiv[k]); count++; } } }
      g += group(L.eq, eq, m.stds ? L.stds + esc(m.stds) : '');
      var ch = '';
      if (/\u05d8"\u05d7|Q&T|Case Hard|Nitrid|Induction|\u05d4\u05e7\u05e9\u05d9\u05d4|Anneal|\u05d0\u05e0\u05d9\u05dc\u05d9\u05e0\u05d2|HRC|Heat Treat/i.test(txt)) { pages.push('heat'); ch += chipLink(pageUrl('heat'), '\ud83d\udd25 ' + L.heat, 'cat'); count++; }
      pages.push('welding'); ch += chipLink(pageUrl('welding'), '\u26a1 ' + L.weld + ': ' + esc(m.weld || ''), 'cat'); count++;
      pages.push('machining'); ch += chipLink(pageUrl('machining'), '\ud83d\udd27 ' + L.mach + ': ' + esc(m.mach || ''), 'cat'); count++;
      if (/\u05e7\u05d5\u05e8\u05d5\u05d6\u05d9\u05d4|PREN|Pitting|\u05e0\u05d9\u05e8\u05d5\u05e1\u05d8\u05d4|\u05d7\u05dc\u05d5\u05d3\u05d4|Galvanic|\u05d2\u05dc\u05d5\u05d5\u05df|corrosion|stainless|rust|galvaniz/i.test(txt + ' ' + m.group)) { pages.push('corrosion'); ch += chipLink(pageUrl('corrosion'), '\u26a1 ' + L.corr, 'cat'); count++; }
      if (/\u05d0\u05e0\u05d5\u05d3\u05d9\u05d9\u05d6|\u05e6\u05d9\u05e4\u05d5\u05d9|PVD|Passiv|\u05e6\u05d1\u05d9\u05e2\u05d4|anodiz|coating|paint/i.test(txt)) { pages.push('coatings'); ch += chipLink(pageUrl('coatings'), '\ud83c\udfa8 ' + L.coat, 'cat'); count++; }
      pages.push('standards'); ch += chipLink(pageUrl('standards'), '\ud83d\udccb ' + L.std, 'cat'); count++;
      g += group(L.topics, ch);
      g += group(L.termsIn, matTerms(mi, 6).map(function (j) { count++; return chipOpen('term', j, HE ? GLOS[j].he : GLOS[j].en); }).join(''));
      var sims = similar(mi, 5), simHtml = sims.map(function (j) { count++; return chipOpen('mat', j, MATS[j].name); }).join('');
      if (sims.length) { count++; simHtml += chipSearch(m.name + L.cmpVs + MATS[sims[0]].name, L.cmpBtn + MATS[sims[0]].name); }
      g += group(L.similar, simHtml);
      g += group(L.videos, videosFor(pages, 2).map(function (v) { count++; return vidChip(v, matCtx(m)); }).join(''));
      var vc = vcOf(m);
      if (vc) {
        g += '<div class="xrelg"><h4>' + L.calc + ' <span class="xnote">' + L.calcNote + vc.lo + (vc.hi !== vc.lo ? '\u2013' + vc.hi : '') + ' m/min)</span></h4>' +
          '<div class="xcalc" data-vc="1">Vc <input class="vc" type="number" value="' + vc.mid + '" aria-label="Vc"> m/min &nbsp; \u2300 <input class="dia" type="number" value="50" aria-label="diameter"> mm &nbsp;=&nbsp; <output>\u2014</output> RPM ' +
          '<a class="xchip cat" href="' + pageUrl('machining') + '" target="_blank" rel="noopener">\ud83d\udd17 ' + L.calcFull + '</a></div></div>';
      }
      g += group(L.dItems, ((REL.m[mi] && REL.m[mi].i) || []).map(function (k) { count++; return chipOpen('item', k, itemTitle(ITEMS[k])); }).join(''));
      return { html: g, count: count };
    }
    function relTerm(i) {
      var t = GLOS[i], g = '', count = 0, pages = [];
      function nm(j) { return HE ? GLOS[j].he : GLOS[j].en; }
      g += group(L.seeAlso, mentionsOf(i, 6).map(function (j) { count++; return chipOpen('term', j, nm(j)); }).join(''));
      g += group(L.inDefs, mentionedIn(i, 6).map(function (j) { count++; return chipOpen('term', j, nm(j)); }).join(''));
      g += group(L.matsMention, MATS_OF[i].slice(0, 5).map(function (j) { count++; return chipOpen('mat', j, MATS[j].name); }).join(''));
      var c = t.pk ? byKey(t.pk) : null, cl = '';
      if (c) { pages.push(t.pk); cl += chipLink(pageUrl(t.pk), c.i + ' ' + esc(cname(c)) + L.pageOf, 'cat'); count++; }
      g += group(L.topicOf + esc(t.cat) + ')', cl);
      g += group(L.videos, videosFor(pages, 2).map(function (v) { count++; return vidChip(v, termCtx(t)); }).join(''));
      return { html: g, count: count };
    }
    function panel(r) {
      if (!r.count) { return '<div class="xnote" style="margin-top:12px">' + L.none + '</div>'; }
      return '<details class="xrel" open><summary>' + L.panel + ' (' + r.count + ')</summary>' + r.html + '</details>';
    }
    function renderMat(mi) {
      var m = MATS[mi], p = m.props || {}, rows = '', k;
      for (k in p) { if (p.hasOwnProperty(k)) { rows += '<div><b>' + esc(L.pl[k] || k) + '</b><bdi>' + esc(p[k]) + '</bdi></div>'; } }
      rows += '<div><b>' + L.mach2 + '</b><bdi>' + esc(m.mach || '') + '</bdi></div><div><b>' + L.weld2 + '</b><bdi>' + esc(m.weld || '') + '</bdi></div>';
      return '<div class="xcard"><h2>\ud83d\udd29 ' + esc(m.name) + '</h2><div class="xsub">' + esc(m.group) + (m.forms ? ' \u00b7 ' + esc(m.forms) : '') + '</div><div class="xprops">' + rows + '</div><div class="xdet">' + m.det + '</div>' + ((window.MH_MAT_URL && m.id && MH_MAT_URL(m.id, HE ? 'he' : 'en')) ? '<p style="margin:10px 0 0"><a href="' + MH_MAT_URL(m.id, HE ? 'he' : 'en') + '" style="font-weight:700">\ud83d\udcc4 ' + L.fullp + '</a></p>' : '') + panel(relMat(mi)) + '</div>';
    }
    function learnBlock(i) {
      var c = learnOf(i); if (!c) { return ''; }
      return '<div class="xlearn"><div class="xlh">\ud83d\udca1 ' + L.learn + '</div>' +
        '<div class="xlr"><b>' + L.lWhy + '</b>' + esc(c.w) + '</div><div class="xlr"><b>' + L.lEx + '</b>' + esc(c.e) + '</div><div class="xlr"><b>' + L.lMis + '</b>' + esc(c.m) + '</div>' +
        '<div class="xchips" style="margin-top:8px"><button type="button" class="xchip" data-act="random">' + L.lRand + '</button></div><div class="xnote">' + L.lNote + '</div></div>';
    }
    function itemTitle(it) { return HE ? it.he : (it.en || it.he); }
    function itemUrl(it) { if (it.pg) { return pageUrl(it.pg); } var f = encodeURIComponent((HE ? it.he : (it.en || it.he)) || ''); return pageUrl(it.tab) + (it.sub ? '#sub=' + encodeURIComponent(it.sub) + '&f=' + f : '#f=' + f); }
    function pageLabel(tab) { var c = byKey(tab); return c ? c.i + ' ' + esc(cname(c)) : ''; }
    function termCard(j) {
      var t = GLOS[j], a = HE ? t.he : t.en, b = HE ? t.en : t.he;
      return '<details class="xmini"><summary><span class="xmt"><bdi>' + esc(a) + '</bdi>' + (learnOf(j) ? ' 💡' : '') + '</span> <span class="xalt">· <bdi>' + esc(b) + (t.abbr ? ' (' + esc(t.abbr) + ')' : '') + '</bdi></span><span class="xmd">' + esc(t.def) + '</span></summary>' +
        (t.expand ? '<div class="xexp">' + esc(t.expand) + '</div>' : '') +
        '<div class="xchips"><button type="button" class="xchip term" data-act="open" data-type="term" data-ref="' + j + '">📚 ' + L.openDos + '</button></div></details>';
    }
    function itemCard(k) {
      var it = ITEMS[k];
      return '<div class="xitem"><span class="xic">' + esc(it.icon || '📄') + '</span><span><button type="button" class="xlink" data-act="open" data-type="item" data-ref="' + k + '">' + esc(itemTitle(it)) + '</button>' +
        (it.def ? '<br><span class="xs">' + esc(it.def) + '</span>' : '') + '<br><a class="xnote" href="' + esc(itemUrl(it)) + '" target="_blank" rel="noopener">' + pageLabel(it.tab) + ' ↗</a></span></div>';
    }
    function sect(title, sub, body, cls) { if (!body) { return ''; } return '<section class="xsec' + (cls ? ' ' + cls : '') + '"><h3>' + title + (sub ? ' <span class="xnote">' + sub + '</span>' : '') + '</h3>' + body + '</section>'; }
    function vidChips(pages, ctx) { return videosFor(pages, 2).map(function (v) { return vidChip(v, ctx); }).join(''); }
    function renderItem(k) {
      var it = ITEMS[k], r = REL.i[k] || {}, h = '', tools = '';
      h += '<div class="xcard"><h2>' + esc(it.icon || '📄') + ' ' + esc(itemTitle(it)) + '</h2><div class="xsub">' + pageLabel(it.tab) + (it.cat ? ' · ' + esc(it.cat) : '') + '</div>' +
        (it.def ? '<div class="xdef">' + esc(it.def) + '</div>' : '') +
        '<div class="xchips" style="margin-top:10px"><a class="xchip cat" href="' + esc(itemUrl(it)) + '" target="_blank" rel="noopener">↗ ' + L.openPage + '</a>' +
        ((r.t || []).length ? '<button type="button" class="xchip" data-act="expandall">' + L.expandAll + '</button>' : '') + '</div></div><div class="xdos">';
      h += sect('📖 ' + L.dTerms, L.dTermsS, (r.t || []).map(termCard).join(''));
      h += sect('🗂️ ' + L.dSame, '', (r.i || []).map(itemCard).join(''));
      tools = chipLink(pageUrl(it.tab), pageLabel(it.tab) + L.pageOf, 'cat') + vidChips([it.tab], itemCtx(it));
      h += sect('🧰 ' + L.dTools, '', '<div class="xchips">' + tools + '</div>');
      return h + '</div>';
    }
    function quickAnswer(i, as) {   /* as = the word that was typed, when the glossary uses another name for it */
      var t = GLOS[i];
      return '<div class="xans"><div class="xnote">' + L.quick + (as ? ' \u00b7 <b>' + esc(as) + '</b> = <b>' + esc(HE ? t.he : t.en) + '</b>' : '') + '</div><h3 class="xcmph">📖 ' + esc(HE ? t.he : t.en) + ' <span class="xalt">· ' + esc(HE ? t.en : t.he) + '</span></h3><div class="xansl">' + esc(t.def) + '</div>' +
        '<div class="xchips" style="margin-top:8px"><button type="button" class="xchip term" data-act="open" data-type="term" data-ref="' + i + '">📚 ' + L.openDos + '</button></div></div>';
    }
    function renderTerm(i) {
      var t = GLOS[i], r = REL.t[i] || {}, main = HE ? t.he : t.en, other = HE ? t.en : t.he, h = '', tools = '', any = (r.p || []).length + (r.s || []).length + (r.n || []).length;
      h += '<div class="xcard"><h2>📖 ' + esc(main) + ' <span class="xalt">· ' + esc(other) + (t.abbr ? ' (' + esc(t.abbr) + ')' : '') + '</span></h2><div class="xsub">' + esc(t.cat) + '</div><div class="xdef">' + esc(t.def) + '</div>' +
        (t.expand ? '<div class="xexp">' + esc(t.expand) + '</div>' : '') + learnBlock(i) +
        '<div class="xchips" style="margin-top:10px"><a class="xchip term" href="' + P + 'glossary.html#term=' + encodeURIComponent(t.he) + '" target="_blank" rel="noopener">📖 ' + L.inGloss + '</a>' +
        (any ? '<button type="button" class="xchip" data-act="expandall">' + L.expandAll + '</button>' : '') + '</div></div><div class="xdos">';
      h += sect('🧱 ' + L.dPre, L.dPreS, (r.p || []).map(termCard).join(''));
      h += sect('🔗 ' + L.dSim, L.dSimS, (r.s || []).map(termCard).join(''));
      h += sect('➡️ ' + L.dNext, L.dNextS, (r.n || []).map(termCard).join(''));
      h += sect('🗂️ ' + L.dItems, L.dItemsS, (r.i || []).map(itemCard).join(''));
      var mc = (r.m || []).map(function (j) { return chipOpen('mat', j, MATS[j].name); }).join('');
      h += sect('🔩 ' + L.dMats, L.dMatsS, mc ? '<div class="xchips">' + mc + '</div>' : '');
      (r.c || []).forEach(function (k) { var c = CALCS[k]; tools += chipLink(calcUrl(c), '🧮 ' + esc(c.t), 'cat'); });
      if (t.pk && byKey(t.pk)) { tools += chipLink(pageUrl(t.pk), pageLabel(t.pk) + L.pageOf, 'cat') + vidChips([t.pk], termCtx(t)); }
      h += sect('🧰 ' + L.dTools, '', tools ? '<div class="xchips">' + tools + '</div>' : '');
      var sib = []; GLOS.forEach(function (g, j) { if (j !== i && g.cat === t.cat) { sib.push(j); } });
      h += sect('📚 ' + L.dCat + esc(t.cat), L.dCatS(sib.length), sib.length ? '<details class="xcatall"><summary>' + L.more(sib.length) + '</summary><div class="xchips">' + sib.map(function (j) { return chipOpen('term', j, HE ? GLOS[j].he : GLOS[j].en); }).join('') + '</div></details>' : '');
      return h + '</div>';
    }
    function labelOf(type, ref) { return type === 'mat' ? MATS[ref].name : type === 'item' ? itemTitle(ITEMS[ref]) : (HE ? GLOS[ref].he : GLOS[ref].en); }
    function renderTrail() {
      var h = ''; trail.forEach(function (s, i) {
        h += (i ? '<span class="xsep">\u2039</span>' : '<span>' + L.trail + '</span>') + '<button type="button" class="xchip ' + (s.type === 'mat' ? 'mat' : s.type === 'item' ? 'cat' : 'term') + (i === trail.length - 1 ? ' xcur' : '') + '" data-act="trail" data-i="' + i + '">' + esc(labelOf(s.type, s.ref)) + '</button>';
      });
      $('xtrail').innerHTML = h;
    }
    function calcAll() {
      var c = document.querySelector('.xcalc[data-vc]'); if (!c) { return; }
      var vc = parseFloat(c.querySelector('.vc').value), dia = parseFloat(c.querySelector('.dia').value), o = c.querySelector('output');
      o.textContent = (vc > 0 && dia > 0) ? Math.round(1000 * vc / (Math.PI * dia)).toLocaleString('en-US') : '\u2014';
    }
    function openItem(type, ref, fromTrail) {
      build();
      if (fromTrail === undefined) { trail.push({ type: type, ref: ref }); if (trail.length > 9) { trail.shift(); } } else { trail = trail.slice(0, fromTrail + 1); }
      $('xdetail').innerHTML = type === 'mat' ? renderMat(ref) : type === 'item' ? renderItem(ref) : renderTerm(ref);
      $('xresults').innerHTML = ''; $('xstatus').textContent = '';
      renderTrail(); calcAll();
      var d = $('xdetail'); if (d.scrollIntoView) { d.scrollIntoView({ block: 'nearest' }); }
    }

    /* ---------- result cards ---------- */
    function useText(m) { return strip(useOf(m.det)); }
    function eqStr(m) { var p = [], k; if (m.equiv) { for (k in m.equiv) { if (m.equiv.hasOwnProperty(k)) { p.push(k + ': ' + m.equiv[k]); } } } return esc(p.join(' \u00b7 ')); }
    function renderCompare(ai, bi) {
      var A = MATS[ai], B = MATS[bi], rows = '';
      function mid(m, k) { var r = pval(m, k); return r ? (r[0] + r[1]) / 2 : null; }
      function hi(va, vb) { if (va === null || vb === null || isNaN(va) || isNaN(vb) || va === vb) { return null; } return va > vb ? ['xhi', ''] : ['', 'xhi']; }
      function row(label, ta, tb, cls) { rows += '<tr><th>' + label + '</th><td class="' + (cls ? cls[0] : '') + '"><bdi>' + ta + '</bdi></td><td class="' + (cls ? cls[1] : '') + '"><bdi>' + tb + '</bdi></td></tr>'; }
      row(L.cmpGroup, esc(A.group), esc(B.group));
      ['RM', 'Rp0', 'HB', 'E', 'A', '\u03c1'].forEach(function (k) {
        var pa = A.props && A.props[k], pb = B.props && B.props[k]; if (!pa && !pb) { return; }
        row(esc(L.pl[k] || k), esc(pa || '-'), esc(pb || '-'), k === '\u03c1' ? null : hi(mid(A, k), mid(B, k)));
      });
      row(L.mach2, esc(A.mach || ''), esc(B.mach || ''), hi(parseFloat(A.mach), parseFloat(B.mach)));
      row(L.weld2, esc(A.weld || ''), esc(B.weld || ''));
      row(L.cmpEq, eqStr(A), eqStr(B)); row(L.cmpStd, esc(A.stds || ''), esc(B.stds || '')); row(L.cmpUse, esc(useText(A)), esc(useText(B)));
      return '<div class="xans"><h3 class="xcmph">\u21c4 ' + esc(A.name) + L.cmpVs + esc(B.name) + '</h3><div class="xscroll"><table class="xcmp"><thead><tr><th></th><th>' + esc(A.name) + '</th><th>' + esc(B.name) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<div class="xnote">' + L.cmpNote + '</div><div class="xchips" style="margin-top:8px"><button type="button" class="xchip mat" data-act="open" data-type="mat" data-ref="' + ai + '">\ud83d\udd29 ' + L.cmpOpen + esc(A.name) + '</button><button type="button" class="xchip mat" data-act="open" data-type="mat" data-ref="' + bi + '">\ud83d\udd29 ' + L.cmpOpen + esc(B.name) + '</button></div></div>';
    }
    function renderFilter(F) {
      var lab = L.pl[F.prop] || F.prop, cond = (F.cmp === 'more' ? L.fltMore : L.fltLess) + F.num;
      var h = '<div class="xans"><h3 class="xcmph">' + L.fltTitle + ': ' + esc(lab) + '</h3><div class="xnote" style="margin:0 0 8px">' + esc(cond) + ' \u00b7 ' + L.fltCount(F.count, Math.min(F.count, 12)) + '</div>';
      if (!F.items.length) { return h + '<div class="xempty">' + L.fltNone + '</div></div>'; }
      F.items.forEach(function (x, ix) {
        var m = MATS[x.i];
        h += '<button type="button" class="xrow' + (ix >= 12 ? ' xhid' : '') + '" data-act="open" data-type="mat" data-ref="' + x.i + '" data-idx="' + ix + '"><span class="xic" style="color:' + esc(m.color || '#adb5bd') + '">\u25cf</span><span><span class="xt">' + esc(m.name) + '</span><br><span class="xs">' + esc(m.group) + ' \u00b7 ' + esc(lab) + ': <bdi>' + esc((m.props && m.props[F.prop]) || '') + '</bdi></span></span></button>';
      });
      if (F.items.length > 12) { h += '<button type="button" class="xchip xmorebtn" data-act="more">' + L.more(F.items.length - 12) + '</button>'; }
      return h + '</div>';
    }
    function calcUrl(c) { return P + 'calc.html#sub=' + c.s + '&f=' + encodeURIComponent(c.t || ''); }

    function learnIds() { var out = []; GLOS.forEach(function (g, i) { if (learnOf(i)) { out.push(i); } }); return out; }
    function showGallery() {
      var ids = learnIds(), by = {}, order = [], html;
      ids.forEach(function (i) { var c = GLOS[i].cat; if (!by[c]) { by[c] = []; order.push(c); } by[c].push(i); });
      html = '<div class="xans"><h3 class="xcmph">' + L.galTitle(ids.length) + '</h3><div class="xnote" style="margin:0 0 6px">' + L.galSub + '</div>';
      order.forEach(function (c) { html += '<div class="xrelg"><h4>' + esc(c) + '</h4><div class="xchips">' + by[c].map(function (i) { return chipOpen('term', i, HE ? GLOS[i].he : GLOS[i].en); }).join('') + '</div></div>'; });
      $('xresults').innerHTML = html + '</div>'; $('xstatus').textContent = '';
    }
    function openRandom() {
      var ids = learnIds(), id; if (!ids.length) { return; }
      do { id = ids[Math.floor(Math.random() * ids.length)]; } while (ids.length > 1 && id === lastRandom);
      lastRandom = id; openItem('term', id);
    }

    /* ---------- results list ---------- */
    var activeIdx = -1, showWeak = false;
    function catRow(d, ix, hid) { var c = CATS[d.ref]; return '<a class="xrow' + (hid ? ' xhid' : '') + '" data-idx="' + ix + '" href="' + pageUrl(c.k) + (TDEEP && TDEEP[0] === c.k ? '#' + encodeURIComponent(TDEEP[1]).replace('q%3D', 'q=') : '') + '" target="_blank" rel="noopener"><span class="xic">' + c.i + '</span><span><span class="xt">' + esc(cname(c)) + '</span><br><span class="xs">' + L.catSub + '</span></span></a>'; }
    /* a query that names a topic page shows that page first: the whole name, or each word as its start
       (מסב → מסבים, gear → Gears, גלגל שיניים → גלגלי שיניים), or without its last letter (סובלנות → סובלנויות). Only the best kind of match is kept, at most two pages. */
    /* a control alarm (SV0410, alarm 410) and an IP code (IP67) open their tool on that value */
    var TDEEP = null;
    function toolCode(q) {
      var s = String(q || '').trim(), m;
      if ((m = /^(?:(?:alarm|alm|\u05d0\u05d6\u05e2\u05e7\u05d4|\u05d0\u05d6\u05e2\u05e7\u05ea|fanuc|haas|siemens|sinumerik)\s+)+((?:PS|OT|SV|SP|DS|OH)?\s?\d{2,7}|\d{1,2}\.\d{3})$/i.exec(s)) || (m = /^((?:PS|OT|SV|SP|DS|OH)\s?0\d{3}|(?:SV|OT)\s?\d{3,4})$/i.exec(s))) { return ['cnc-alarms', 'q=' + m[1]]; }
      if (/^ip\s?[0-6x][0-9x]k?(?:\s?\/\s?(?:ip)?[0-6x]?[0-9x]k?)?$/i.test(s)) { return ['ip-rating', s.toUpperCase().replace(/\s/g, '')]; }
      return null;
    }
    /* other words that name a tool page */
    var TALT = {
      'tools': ["\u05db\u05dc\u05d9 \u05e2\u05d1\u05d5\u05d3\u05d4", "\u05db\u05dc\u05d9\u05dd \u05dc\u05e1\u05d3\u05e0\u05d4", "\u05db\u05dc \u05d4\u05db\u05dc\u05d9\u05dd", "work tools", "shop tools"],
      'drawing-compare': ["\u05d4\u05e9\u05d5\u05d5\u05d0\u05ea \u05e9\u05e8\u05d8\u05d5\u05d8\u05d9\u05dd", "\u05d4\u05e9\u05d5\u05d5\u05d0\u05ea \u05de\u05d4\u05d3\u05d5\u05e8\u05d5\u05ea", "\u05de\u05d4 \u05d4\u05e9\u05ea\u05e0\u05d4 \u05d1\u05e9\u05e8\u05d8\u05d5\u05d8", "\u05de\u05d4\u05d3\u05d5\u05e8\u05d4 \u05d7\u05d3\u05e9\u05d4", "\u05e9\u05d9\u05e0\u05d5\u05d9 \u05d1\u05e9\u05e8\u05d8\u05d5\u05d8", "drawing compare", "compare drawings", "drawing revision", "new revision"],
      'material-cert': ["\u05ea\u05e2\u05d5\u05d3\u05ea \u05d7\u05d5\u05de\u05e8", "\u05ea\u05e2\u05d5\u05d3\u05ea 3.1", "\u05ea\u05e2\u05d5\u05d3\u05ea \u05d0\u05d9\u05db\u05d5\u05ea", "\u05de\u05e1\u05e4\u05e8 \u05d4\u05d9\u05ea\u05d5\u05da", "\u05d4\u05e8\u05db\u05d1 \u05db\u05d9\u05de\u05d9", "EN 10204", "mill certificate", "mill test report", "material certificate", "heat number", "MTR", "MTC"],
      'cnc-alarms': ["\u05d0\u05d6\u05e2\u05e7\u05d4", "\u05d0\u05d6\u05e2\u05e7\u05d5\u05ea", "\u05e7\u05d5\u05d3 \u05ea\u05e7\u05dc\u05d4", "\u05ea\u05e7\u05dc\u05d4 \u05d1\u05d1\u05e7\u05e8", "\u05d0\u05d6\u05e2\u05e7\u05ea fanuc", "\u05d0\u05d6\u05e2\u05e7\u05ea haas", "\u05d0\u05d6\u05e2\u05e7\u05ea siemens", "alarm", "alarms", "fanuc alarm", "haas alarm", "siemens alarm", "sinumerik alarm", "error code", "overtravel", "battery low"],
      'failure-cases': ["\u05db\u05e9\u05dc", "\u05db\u05e9\u05dc\u05d9\u05dd", "\u05e0\u05d9\u05ea\u05d5\u05d7 \u05db\u05e9\u05dc", "\u05e9\u05d1\u05e8", "\u05e1\u05d5\u05d2\u05d9 \u05e9\u05d1\u05e8", "\u05e7\u05d5\u05d5\u05d9 \u05d7\u05d5\u05e3", "\u05d7\u05e7\u05d9\u05e8\u05ea \u05db\u05e9\u05dc", "failure", "failure analysis", "fracture", "fractography", "beach marks", "case study"],
      'ip-rating': ["\u05d3\u05d9\u05e8\u05d5\u05d2 IP", "\u05d0\u05d8\u05d9\u05de\u05d5\u05ea \u05dc\u05de\u05d9\u05dd", "\u05e2\u05de\u05d9\u05d3 \u05d1\u05de\u05d9\u05dd", "\u05d4\u05d2\u05e0\u05d4 \u05de\u05de\u05d9\u05dd \u05d5\u05d0\u05d1\u05e7", "IP67", "IP65", "ip rating", "ingress protection", "waterproof", "nema", "IEC 60529"],
      'fixture-planner': ["\u05de\u05ea\u05e7\u05df", "\u05d2'\u05d9\u05d2", "\u05de\u05ea\u05e7\u05df \u05e2\u05d9\u05d1\u05d5\u05d3", "\u05db\u05d5\u05d7 \u05d4\u05d9\u05d3\u05d5\u05e7", "3-2-1", "fixture", "jig", "clamping force", "workholding"],
      'measuring-tools': ["\u05e7\u05dc\u05d9\u05d1\u05e8", "\u05d6\u05d7\u05d5\u05df", "\u05de\u05d9\u05e7\u05e8\u05d5\u05de\u05d8\u05e8", "\u05e7\u05e8\u05d9\u05d0\u05ea \u05e7\u05dc\u05d9\u05d1\u05e8", "\u05e7\u05e8\u05d9\u05d0\u05ea \u05de\u05d9\u05e7\u05e8\u05d5\u05de\u05d8\u05e8", "\u05e9\u05e2\u05d5\u05df \u05de\u05d3\u05d9\u05d3\u05d4", "\u05de\u05d3 \u05e7\u05d3\u05d7\u05d9\u05dd", "caliper", "micrometer", "dial indicator", "bore gauge"],
      'gdt-3d': ["\u05d0\u05d6\u05d5\u05e8 \u05e1\u05d5\u05d1\u05dc\u05e0\u05d5\u05ea", "\u05d1\u05d5\u05e0\u05d5\u05e1 \u05e1\u05d5\u05d1\u05dc\u05e0\u05d5\u05ea", "tolerance zone", "bonus tolerance"],
      'gcode-simulator': ["\u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8", "\u05e1\u05d9\u05de\u05d5\u05dc\u05e6\u05d9\u05d4", "simulator", "backplot"],
      'setup-sheet': ["\u05d3\u05e3 \u05d4\u05db\u05e0\u05d4", "setup sheet"],
      'stock-cutting': ["\u05e0\u05e1\u05d8\u05d9\u05e0\u05d2", "\u05e8\u05e9\u05d9\u05de\u05ea \u05d7\u05d9\u05ea\u05d5\u05da", "nesting", "cutting list"],
      'fai-as9102': ["\u05d1\u05d3\u05d9\u05e7\u05ea \u05e4\u05e8\u05d9\u05d8 \u05e8\u05d0\u05e9\u05d5\u05df", "first article inspection", "AS9102"]
    };
    function topicHits(q) {
      var qw = norm(q).split(' ').filter(Boolean), out = [], best = 9, i, n, k;
      TDEEP = toolCode(q); if (TDEEP) { for (i = 0; i < CATS.length; i++) { if (CATS[i].k === TDEEP[0]) { return [i]; } } }
      if (!qw.length || qw.join('').length < 3) { return out; }
      for (i = 0; i < CATS.length; i++) {
        var names = [CATS[i].he, CATS[i].en].concat(TALT[CATS[i].k] || []), top = 9;
        for (n = 0; n < names.length; n++) {
          var nw = norm(names[n]).split(' ').filter(Boolean), sc = 0, ok = qw.length <= nw.length;
          for (k = 0; ok && k < qw.length; k++) {
            var w = qw[k], t = nw[k];
            if (t === w) { continue; }
            if (w.length >= 3 && t.indexOf(w) === 0) { sc = Math.max(sc, 1); }
            else if (w.length >= 4 && t.indexOf(w.slice(0, -1)) === 0) { sc = Math.max(sc, 2); }
            else { ok = false; }
          }
          if (ok && sc < top) { top = sc; }
        }
        if (top < best) { best = top; out = [i]; } else if (top === best && top < 9) { out.push(i); }
      }
      return out.slice(0, 2);
    }
    function runSearch(q, keepWeak) {
      if (!keepWeak) { showWeak = false; }
      WEAK = showWeak;
      var R = searchFull(q), box = $('xresults'), st = $('xstatus');
      if (R === null) { box.innerHTML = ''; st.textContent = ''; return; }
      var html = '', idx = 0, by = { mat: [], term: [], item: [], cat: [], calc: [], vid: [], ch: [] };
      if (R.answer) { html += R.answer; }
      if (R.mode === 'compare') { html += renderCompare(R.compare.a, R.compare.b); }
      else if (R.mode === 'filter') { html += renderFilter(R.filter); }
      else {
        R.results.forEach(function (r) { (by[r.d.type] || (by[r.d.type] = [])).push(r); });
        var nq = norm(q).trim(), qa = -1, qs = '';
        by.term.forEach(function (r) { var g = GLOS[r.d.ref]; if (qa < 0 && nq && [g.he, g.en, g.abbr].some(function (x) { return x && norm(x).trim() === nq; })) { qa = r.d.ref; } });
        if (qa < 0 && nq) { by.term.forEach(function (r) { if (qa < 0 && r.d.sf.indexOf(nq) >= 0) { qa = r.d.ref; qs = q.trim(); } }); }
        var tops = topicHits(q), topSet = {};
        if (tops.length) { html += '<div class="xgrp"><h3>' + L.gCat + '</h3>'; tops.forEach(function (ci) { topSet[ci] = 1; html += catRow({ ref: ci }, idx++, false); }); html += '</div>'; }
        if (qa >= 0) { html += quickAnswer(qa, qs); }
        var section = function (title, arr, lim, render) {
          if (!arr.length) { return; }
          html += '<div class="xgrp"><h3>' + title + ' <span class="xnote">(' + arr.length + ')</span></h3>';
          arr.forEach(function (r, i) { html += render(r.d, idx++, i >= lim); });
          if (arr.length > lim) { html += '<button type="button" class="xchip xmorebtn" data-act="more">' + L.more(arr.length - lim) + '</button>'; }
          html += '</div>';
        };
        section(L.gMat, by.mat, 6, function (d, ix, hid) { var m = MATS[d.ref]; return '<button type="button" class="xrow' + (hid ? ' xhid' : '') + '" data-act="open" data-type="mat" data-ref="' + d.ref + '" data-idx="' + ix + '"><span class="xic" style="color:' + esc(m.color || '#adb5bd') + '">\u25cf</span><span><span class="xt">' + hl(m.name, q) + '</span><br><span class="xs">' + esc(m.group) + ' \u00b7 <bdi>' + esc((m.props && m.props.RM) || '') + '</bdi></span></span></button>'; });
        section(L.gTerm, by.term, 6, function (d, ix, hid) { var g = GLOS[d.ref], a = HE ? g.he : g.en, b = HE ? g.en : g.he; return '<button type="button" class="xrow' + (hid ? ' xhid' : '') + '" data-act="open" data-type="term" data-ref="' + d.ref + '" data-idx="' + ix + '"><span class="xic">\ud83d\udcd6</span><span><span class="xt">' + hl(a, q) + (learnOf(d.ref) ? ' \ud83d\udca1' : '') + ' <span class="xalt">\u00b7 ' + hl(b, q) + (g.abbr ? ' (' + hl(g.abbr, q) + ')' : '') + '</span></span><br><span class="xs">' + esc(g.cat) + ' \u00b7 ' + esc((g.def || '').slice(0, 70)) + '\u2026</span></span></button>'; });
        section(L.gCh, by.ch, 3, function (d, ix, hid) { var c = CHS[d.ref], v = VIDS[c.v]; return '<a class="xrow' + (hid ? ' xhid' : '') + '" data-idx="' + ix + '" href="' + c.u + '" target="_blank" rel="noopener"><span class="xic">\ud83c\udfac</span><span><span class="xt">' + hl(c.t, q) + '</span><br><span class="xs">' + L.chSub(esc(HE ? v.he : v.en), c.n) + '</span></span></a>'; });
        section(L.gItem, by.item, 6, function (d, ix, hid) { var it = ITEMS[d.ref]; return '<button type="button" class="xrow' + (hid ? ' xhid' : '') + '" data-act="open" data-type="item" data-ref="' + d.ref + '" data-idx="' + ix + '"><span class="xic">' + esc(it.icon || '\ud83d\udcc4') + '</span><span><span class="xt">' + hl(itemTitle(it), q) + '</span><br><span class="xs">' + pageLabel(it.tab) + (it.def ? ' \u00b7 ' + esc(it.def.slice(0, 90)) : '') + '</span></span></button>'; });
        section(L.gCalc, by.calc, 4, function (d, ix, hid) { var c = CALCS[d.ref]; return '<a class="xrow' + (hid ? ' xhid' : '') + '" data-idx="' + ix + '" href="' + calcUrl(c) + '" target="_blank" rel="noopener"><span class="xic">\ud83e\uddee</span><span><span class="xt">' + hl(c.t, q) + '</span><br><span class="xs">' + esc(CTABS[c.s] || '') + (c.d ? ' \u00b7 ' + esc(c.d) : '') + '</span></span></a>'; });
        section(L.gVid, by.vid, 3, function (d, ix, hid) { var v = VIDS[d.ref]; return '<a class="xrow' + (hid ? ' xhid' : '') + '" data-idx="' + ix + '" href="' + v.u[HE ? 0 : 1] + '" target="_blank" rel="noopener"><span class="xic">\ud83c\udfac</span><span><span class="xt">' + esc(HE ? v.he : v.en) + '</span><br><span class="xs">' + L.vidSub + '</span></span></a>'; });
        section(L.gCat, by.cat.filter(function (r) { return !topSet[r.d.ref]; }), 3, catRow);
        if (R.hidden > 0 && !showWeak) { html += '<div class="xgrp"><button type="button" class="xchip" data-act="weak">' + L.weak(R.hidden) + '</button></div>'; }
        if (!R.results.length) {
          html += '<div class="xempty">' + L.noRes + ' ' + L.noneHelp + (R.suggestion ? '<div style="margin-top:10px">' + L.didYou + ' <button type="button" class="xchip" data-act="search" data-q="' + esc(R.suggestion) + '">' + esc(R.suggestion) + '</button></div>' : '') + '</div>';
        }
      }
      box.innerHTML = html;
      st.textContent = (R.mode === 'compare' || R.mode === 'filter') ? '' : (R.results.length ? (R.note ? R.note + ' ' : '') + L.found(R.results.length) : '');
      activeIdx = -1;
    }
    function setActive(n) {
      var rows = document.querySelectorAll('#xresults .xrow:not(.xhid)'); if (!rows.length) { return; }
      activeIdx = (n + rows.length) % rows.length; Array.prototype.forEach.call(rows, function (r, i) { r.classList.toggle('xact', i === activeIdx); });
      if (rows[activeIdx].scrollIntoView) { rows[activeIdx].scrollIntoView({ block: 'nearest' }); }
    }

    /* ---------- wiring ---------- */
    var q = $('xq'); q.placeholder = L.ph;
    $('xdetail').innerHTML = '<div class="xhint">' + L.hint + '</div>';
    /* the address bar follows the query (?q=), so a search can be shared, and Back returns to the previous one */
    function readQ() { try { var m = /[?&]q=([^&]*)/.exec(location.search); return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : ''; } catch (e) { return ''; } }
    function syncUrl(v, push) {
      try {
        v = (v || '').trim(); if (v === readQ() || !window.history || !history.replaceState) { return; }
        var rest = location.search.replace(/^\?/, '').split('&').filter(function (p) { return p && !/^q=/.test(p); });
        if (v) { rest.unshift('q=' + encodeURIComponent(v)); }
        history[push ? 'pushState' : 'replaceState']({ xq: v }, '', location.pathname + (rest.length ? '?' + rest.join('&') : '') + location.hash);
      } catch (e) { /* ignore */ }
    }
    var urlT = 0;
    q.addEventListener('input', function () { runSearch(q.value); clearTimeout(urlT); urlT = setTimeout(function () { syncUrl(q.value, false); }, 700); });
    window.addEventListener('popstate', function () { var v = readQ(); if (v !== q.value.trim()) { q.value = v; runSearch(v); } });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(activeIdx + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(activeIdx - 1); }
      else if (e.key === 'Enter') { var rows = document.querySelectorAll('#xresults .xrow:not(.xhid)'), r = rows[activeIdx >= 0 ? activeIdx : 0]; if (r) { r.click(); } }
      else if (e.key === 'Escape') { q.value = ''; runSearch(''); clearTimeout(urlT); syncUrl('', false); }
    });
    function onAct(e) {
      var el = e.target.closest ? e.target.closest('[data-act]') : null; if (!el) { return; } var a = el.getAttribute('data-act');
      if (a === 'open') { openItem(el.getAttribute('data-type'), +el.getAttribute('data-ref')); }
      else if (a === 'search') { q.value = el.getAttribute('data-q'); runSearch(q.value); clearTimeout(urlT); syncUrl(q.value, true); q.focus(); window.scrollTo(0, 0); }
      else if (a === 'more') { var grp = el.parentNode, hid = grp.querySelectorAll('.xhid'), k; for (k = 0; k < hid.length && k < 20; k++) { hid[k].classList.remove('xhid'); } var left = grp.querySelectorAll('.xhid').length; if (left) { el.textContent = L.more(left); } else { grp.removeChild(el); } }
      else if (a === 'weak') { showWeak = true; runSearch(q.value, true); }
      else if (a === 'expandall') { var ds = $('xdetail').querySelectorAll('details.xmini'), open = false, k; for (k = 0; k < ds.length; k++) { if (!ds[k].open) { open = true; break; } } for (k = 0; k < ds.length; k++) { ds[k].open = open; } el.textContent = open ? L.collapseAll : L.expandAll; }
      else if (a === 'gallery') { showGallery(); }
      else if (a === 'random') { openRandom(); }
      else if (a === 'trail') { var s = trail[+el.getAttribute('data-i')]; if (s) { openItem(s.type, s.ref, +el.getAttribute('data-i')); } }
    }
    ['xresults', 'xdetail', 'xtrail'].forEach(function (id) { $(id).addEventListener('click', onAct); });
    $('xdetail').addEventListener('input', function (e) { if (e.target.closest && e.target.closest('.xcalc')) { calcAll(); } });
    var EX = HE ? ['C45', '\u05d0\u05d9\u05e0\u05e7\u05d5\u05e0\u05dc', '\u05e4\u05dc\u05d3\u05d4 \u05dc\u05e6\u05d9\u05e8', '4140 \u05de\u05d5\u05dc 4340', '\u05d7\u05d5\u05d6\u05e7 \u05de\u05e2\u05dc 800', '\u05de\u05d4 \u05d4\u05e9\u05e7\u05d5\u05dc \u05e9\u05dc 316L', '\u05d7\u05d9\u05e9\u05d5\u05d1 \u05e1\u05dc"\u05d3', 'DIN 1.7225', 'HRC', '1018'] : ['C45', 'inconel', 'steel for shaft', '4140 vs 4340', 'tensile over 800', 'equivalent of 316L', 'rpm calculator', 'DIN 1.7225', 'HRC', '1018'];
    var exEl = $('xex');
    EX.forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.className = 'xchip'; b.textContent = x; b.addEventListener('click', function () { q.value = x; runSearch(x); clearTimeout(urlT); syncUrl(x, true); q.focus(); }); exEl.appendChild(b); });
    /* deep link: /explore.html?q=C45 */
    try { var m = /[?&]q=([^&]*)/.exec(location.search); if (m) { var v = decodeURIComponent(m[1].replace(/\+/g, ' ')); if (v) { q.value = v; runSearch(v); } } } catch (e) { /* ignore */ }
    if (learnIds().length) {
      var bar = document.createElement('div'); bar.className = 'xex'; bar.id = 'xlearnbar';
      bar.innerHTML = '<small>' + L.lBar + '</small><button type="button" class="xchip" data-act="gallery">' + L.galBtn(learnIds().length) + '</button><button type="button" class="xchip" data-act="random">' + L.randBtn + '</button>';
      exEl.parentNode.insertBefore(bar, exEl.nextSibling); bar.addEventListener('click', onAct);
    }
    setTimeout(build, 50);
    window.__mhExploreApi = { chOf: chOf, VCH: VCH, termCtx: termCtx, itemCtx: itemCtx, matCtx: matCtx, ITEMS: ITEMS, REL: REL, learnOf: learnOf, renderItem: renderItem, LEARN: LEARN, learnIds: learnIds, CALCS: CALCS, VIDS: VIDS, CHS: CHS, DOCS: DOCS, CATS: CATS, search: search, searchFull: searchFull, parseQuery: parseQuery, openItem: openItem, build: build, MATS: MATS, GLOS: GLOS, mentionsOf: mentionsOf, isGeneric: isGeneric, similar: similar, vcOf: vcOf };
  }
})();
