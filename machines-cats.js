/* Machines index (he + en): category tiles, and one page per category.
   The page itself keeps every machine card in its <section class="mx-sec"> (that is what the wiring script edits).
   This script turns it into: machines.html → a grid of category tiles · machines.html?c=<key> → only that category's machines.
   A category that is not in CATS below still gets a tile, with the general icon. Without JavaScript the page shows all machines. */
(function () {
  var en = document.documentElement.lang === "en";
  var A = "#d9822b"; // accent: the tool, the beam, the heat
  var S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  var F = 'fill="#e9ecef" stroke="currentColor" stroke-width="2" stroke-linejoin="round"';
  var T = 'fill="#fff3e0" stroke="' + A + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  var L = 'fill="none" stroke="' + A + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  var ICON = {
    // end mill cutting a slot in a block
    milling: '<path ' + F + ' d="M8 42h20v8h14v-8h14v14H8z"/><path ' + T + ' d="M29 8h12v34H29z"/><path ' + L + ' d="M29 18l12-6M29 27l12-6M29 36l12-6"/><path ' + S + ' d="M35 4v4"/>',
    // chuck, bar and a turning insert
    turning: '<path ' + F + ' d="M6 14h12v36H6z"/><path ' + S + ' d="M18 20h6v8h-6M18 36h6v8h-6"/><path ' + F + ' d="M24 25h32v14H24z"/><path ' + S + ' d="M40 25v14"/><path ' + T + ' d="M44 44l6 6-6 6-6-6z"/><path ' + L + ' d="M44 39v5"/>',
    // a bar in the chuck with a milling cutter working on it
    millturn: '<path ' + F + ' d="M6 26h10v30H6z"/><path ' + F + ' d="M16 34h40v14H16z"/><path ' + T + ' d="M32 6h10v22H32z"/><path ' + L + ' d="M32 14l10-5M32 22l10-5"/><path ' + S + ' d="M30 34v6h14v-6"/><path ' + S + ' d="M50 30a12 12 0 0 1 0 22"/>',
    // twist drill going into a block
    drilling: '<path ' + F + ' d="M8 40h20v14h8V40h20v18H8z"/><path ' + T + ' d="M27 6h10v40l-5 6-5-6z"/><path ' + L + ' d="M27 16l10 6M27 26l10 6M27 36l10 6"/>',
    // a gear
    gear: '<path ' + F + ' d="M32 9l4 1 1 6 4 2 5-3 4 4-3 5 2 4 6 1v6l-6 1-2 4 3 5-4 4-5-3-4 2-1 6h-6l-1-6-4-2-5 3-4-4 3-5-2-4-6-1v-6l6-1 2-4-3-5 4-4 5 3 4-2 1-6z"/><circle ' + T + ' cx="32" cy="32" r="7"/>',
    // grinding wheel on a flat part, with sparks
    grinding: '<path ' + F + ' d="M6 48h52v8H6z"/><circle ' + T + ' cx="30" cy="29" r="19"/><circle ' + S + ' cx="30" cy="29" r="5"/><path ' + L + ' d="M49 44l7-3M50 48l8 1M47 41l5-6"/>',
    // band-saw blade through a round bar
    sawing: '<circle ' + F + ' cx="32" cy="38" r="17"/><path ' + S + ' d="M22 38h0M32 38h0"/><path ' + T + ' d="M27 4h10v40l-2.5 3-2.5-3-2.5 3-2.5-3z"/><path ' + L + ' d="M27 12l3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3"/><path ' + S + ' d="M8 58h48"/>',
    // punch and V-die bending a sheet
    sheet: '<path ' + T + ' d="M22 6h20v12l-10 14-10-14z"/><path ' + F + ' d="M8 58V40h14l10 12 10-12h14v18z"/><path ' + S + ' stroke-width="3" d="M6 26l26 22 26-22" style="stroke-width:3"/>',
    // wire through a block, with a spark
    edm: '<path ' + F + ' d="M8 22h48v26H8z"/><path ' + L + ' d="M32 4v56"/><path ' + S + ' d="M26 4h12M26 60h12"/><path ' + T + ' d="M40 28l-5 7h6l-5 8"/><path ' + S + ' d="M32 22v26" style="stroke:#fff;stroke-width:5"/><path ' + L + ' d="M32 22v26"/>',
    // ladle pouring into a mould
    casting: '<path ' + F + ' d="M8 34h18v6h12v-6h18v24H8z"/><path ' + T + ' d="M26 34h12v6H26z"/><path ' + F + ' d="M30 6h22l-4 16H34z"/><path ' + L + ' d="M34 22c-3 2-2 6-2 12"/><path ' + S + ' d="M52 8h6"/>',
    // a part built layer by layer under a laser
    additive: '<path ' + F + ' d="M6 50h52v8H6z"/><path ' + F + ' d="M16 44h32v6H16zM20 38h24v6H20zM24 32h16v6H24z"/><path ' + L + ' d="M32 4v24"/><path ' + T + ' d="M32 24l-4 6h8z"/><path ' + S + ' d="M26 4h12"/>',
    // torch, arc and a weld bead between two plates
    welding: '<path ' + F + ' d="M4 42h24l4 6 4-6h24v12H4z"/><path ' + T + ' d="M28 42h8l-4 6z"/><path ' + F + ' d="M40 6l8 6-12 18-6-4z"/><path ' + L + ' d="M32 32v6M24 30l3 5M40 30l-3 5M20 36l4 2M44 36l-4 2"/>',
    // rivet through two plates
    joining: '<path ' + F + ' d="M4 26h40v8H4z"/><path ' + F + ' d="M20 34h40v8H20z"/><path ' + T + ' d="M22 20a10 6 0 0 1 20 0v2H22z"/><path ' + T + ' d="M28 22h8v22h-8z"/><path ' + T + ' d="M22 44h20v2a10 6 0 0 1-20 0z"/>',
    // furnace with its door and a flame
    heat: '<path ' + F + ' d="M8 10h48v46H8z"/><path ' + S + ' d="M16 20h32v28H16z"/><path ' + T + ' d="M32 24c6 6 8 9 8 14a8 8 0 0 1-16 0c0-3 2-5 4-7 0 3 1 4 2 4 1-3 0-7 2-11z"/><path ' + S + ' d="M8 56v4M56 56v4"/>',
    // touch probe coming down on a part
    measure: '<path ' + F + ' d="M8 44h48v12H8z"/><path ' + S + ' d="M14 44v-6M22 44v-3M30 44v-6M38 44v-3M46 44v-6"/><path ' + F + ' d="M26 4h12v14H26z"/><path ' + S + ' d="M32 18v12"/><circle ' + T + ' cx="32" cy="33" r="4"/>',
    // vibratory bowl: media stones round a part, and the bowl shakes
    finishing: '<path ' + F + ' d="M6 24h52v10c0 12-11.6 20-26 20S6 46 6 34z"/><path ' + F + ' d="M24 25h16v9H24z"/><circle ' + T + ' cx="14" cy="32" r="3.5"/><circle ' + T + ' cx="20" cy="40" r="3.5"/><circle ' + T + ' cx="29" cy="43" r="3.5"/><circle ' + T + ' cx="38" cy="42" r="3.5"/><circle ' + T + ' cx="46" cy="38" r="3.5"/><circle ' + T + ' cx="50" cy="30" r="3.5"/><path ' + L + ' d="M2 16l4 4M62 16l-4 4M14 60c3-2 6 2 9 0s6 2 9 0 6 2 9 0 6 2 9 0"/>',
    // a part hung in a tank: below the bath line it carries the coating
    coating: '<path ' + F + ' d="M6 30h52v28H6z"/><path ' + S + ' d="M32 3v8M24 11h16"/><path ' + F + ' d="M25 11h14v27H25z"/><path ' + T + ' d="M23 38h18v13H23z"/><path ' + L + ' d="M6 38h17M41 38h17"/><path ' + S + ' d="M12 46h6M46 46h6M14 52h4M47 52h4"/>',
    // tensile specimen pulled apart between two grips
    testing: '<path ' + F + ' d="M18 3h28v11H18zM18 50h28v11H18z"/><path ' + T + ' d="M24 14h16v6l-4 5v14l4 5v6H24v-6l4-5V25l-4-5z"/><path ' + S + ' d="M22 7h4M38 7h4M22 57h4M38 57h4"/><path ' + L + ' d="M55 28V12M51 16l4-4 4 4M55 36v16M51 48l4 4 4-4"/>',
    // anything else: a machine outline
    other: '<path ' + F + ' d="M8 44h48v12H8z"/><path ' + F + ' d="M14 12h14v32H14z"/><path ' + T + ' d="M28 18h22v10H28z"/><path ' + L + ' d="M40 28v8"/>',
  };
  var CATS = [
    ["milling", "כרסום", "Milling"], ["turning", "חריטה", "Turning"], ["millturn", "חריטה-כרסום רב-משימתית", "Multi-tasking turn-mill"], ["drilling", "קידוח", "Drilling"],
    ["gear", "חיתוך גלגלי שיניים", "Gear cutting"], ["grinding", "השחזה", "Grinding"], ["sawing", "ניסור", "Sawing"], ["sheet", "עיבוד פחים", "Sheet metal"],
    ["edm", "עיבוד בניצוץ (EDM)", "Electrical discharge machining (EDM)"], ["casting", "יציקה ועיצוב", "Casting and forming"], ["additive", "ייצור תוספתי", "Additive manufacturing"],
    ["welding", "ריתוך", "Welding"], ["joining", "חיבור מכני", "Mechanical joining"], ["heat", "טיפולי חום", "Heat treatment"], ["finishing", "גימור פני שטח", "Surface finishing"], ["coating", "ציפויים", "Coatings"],
    ["measure", "מדידה ובקרת איכות", "Measurement and inspection"], ["testing", "בדיקות חומר ובדיקות לא הורסות", "Materials testing and NDT"],
  ];
  var TXT = en
    ? { one: "1 machine", many: " machines", back: "← All categories", pick: "Choose a category to see its machines.", none: "This category was not found." }
    : { one: "מכונה אחת", many: " מכונות", back: "→ כל הקטגוריות", pick: "בחרו קטגוריה כדי לראות את המכונות שבה.", none: "הקטגוריה לא נמצאה." };

  var css = ".mx-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px;margin-top:22px}"
    + ".mx-tile{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:22px 12px 18px;border-radius:14px;background:var(--anatomy-card);box-shadow:inset 0 0 0 1px var(--cn-ring),var(--anatomy-lift);color:var(--anatomy-strong);text-decoration:none;transition:transform 160ms var(--anatomy-ease),box-shadow 160ms var(--anatomy-ease)}"
    + ".mx-tile:hover,.mx-tile:focus-visible{transform:translateY(-2px);box-shadow:inset 0 0 0 2px #d9822b;outline:none}"
    + ".mx-tile svg{width:116px;height:116px;color:#343a40}"
    + ".mx-tile b{font-size:16px;font-weight:700;line-height:1.3}"
    + ".mx-tile small{font-size:13px;color:var(--anatomy-muted)}"
    + ".mx-back{display:inline-block;margin:0 0 10px;font-size:14px;font-weight:600;color:#1971c2;text-decoration:none}.mx-back:hover{text-decoration:underline}"
    + ".mx-js .mx-sec.mx-on{display:block;margin-top:8px}.mx-js .mx-sec.mx-on .mx-cat{display:none}"
    + "@media(max-width:480px){.mx-tiles{grid-template-columns:repeat(2,1fr);gap:10px}.mx-tile{padding:16px 8px 14px}.mx-tile svg{width:92px;height:92px}.mx-tile b{font-size:14px}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var secs = [].slice.call(document.querySelectorAll("section.mx-sec"));
  var list = secs.map(function (sec, i) {
    var name = (sec.querySelector(".mx-cat") || {}).textContent || "";
    var hit = CATS.filter(function (c) { return c[1] === name || c[2] === name; })[0];
    return { sec: sec, name: name, key: hit ? hit[0] : "c" + (i + 1), icon: ICON[hit ? hit[0] : "other"], n: sec.querySelectorAll(".mx-card").length };
  });
  var want = (/[?&]c=([^&#]+)/.exec(location.search) || [])[1];
  var top = document.querySelector("header.cn-top");
  if (!top || !secs.length) { document.documentElement.className = document.documentElement.className.replace(/\bmx-js\b/, ""); return; }
  var h1 = top.querySelector("h1"), p = top.querySelector("p");
  var esc = function (s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); };

  if (want) {
    var cur = list.filter(function (c) { return c.key === decodeURIComponent(want); })[0];
    var back = document.createElement("a"); back.className = "mx-back"; back.href = location.pathname; back.textContent = TXT.back;
    top.insertBefore(back, h1);
    if (cur) {
      cur.sec.className += " mx-on";
      document.title = cur.name + " | " + document.title;
      if (h1) h1.textContent = cur.name;
      if (p) p.textContent = cur.n === 1 ? TXT.one : cur.n + TXT.many;
      return;
    }
    if (p) p.textContent = TXT.none;
  } else if (p) p.textContent += " " + TXT.pick;

  var grid = document.createElement("nav"); grid.className = "mx-tiles"; grid.setAttribute("aria-label", en ? "Machine categories" : "קטגוריות המכונות");
  grid.innerHTML = list.map(function (c) {
    return '<a class="mx-tile" href="?c=' + encodeURIComponent(c.key) + '"><svg viewBox="0 0 64 64" aria-hidden="true">' + c.icon + "</svg><b>" + esc(c.name) + "</b><small>" + (c.n === 1 ? TXT.one : c.n + TXT.many) + "</small></a>";
  }).join("");
  top.parentNode.insertBefore(grid, top.nextSibling);
})();
