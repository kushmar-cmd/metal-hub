/* METAL HUB — manufacturing calculators (machining.html, welding.html, threads.html, calc.html; he + en)
   1. Cycle time from features — Sandvik Coromant turning/milling/drilling formulas (n = vc·1000/(π·D), Tc = lm/(fn·n), vf = fz·n·zc, Tc = lm/vf).
   2. Tool deflection — cantilever δ = F·L³/(3·E·I), I = π·d⁴/64, effective diameter 0.7–0.8·D (Mitsubishi Materials).
   3. Fillet weld — EN 1993-1-8 4.5.3.3 simplified method, fvw,d = fu/(√3·βw·γM2), βw Table 4.1, fu EN 1993-1-1 Table 3.1;
      AWS D1.1 / AISC ASD allowable shear 0.30·FEXX on the effective throat a = 0.707·z.
   5. Lean — OEE = A·P·Q, takt = available time / demand (LEI), Little's law LT = WIP/TH.
   6. ISO 13849-1 Annex A risk graph for PLr.
   4. Thread engagement — Machinery's Handbook "Screw thread stress formulas" with basic ISO 724 dimensions. */
(function(){
  var HE = (document.documentElement.lang || 'he').toLowerCase().indexOf('he') === 0;
  if(!document.getElementById('mk-css')){ var st = document.createElement('style'); st.id = 'mk-css'; st.textContent = ".mk-m{unicode-bidi:isolate;direction:ltr;white-space:nowrap}.mk-card p{font-size:13px;line-height:1.8;margin:0 0 8px}.mk-card ul,.mk-card ol{font-size:13px;line-height:1.8;margin:0 0 8px;padding-inline-start:20px}.mk-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}.mk-tw table{min-width:520px}.mk-src{font-size:11.5px;color:var(--muted);border-top:1px dashed var(--border);padding-top:8px;margin-top:10px;line-height:1.8}.mk-src span{display:inline-block;max-width:100%}.mk-src a,.mk-card p a{color:var(--blue)}.mk-demo{font-size:11.5px;color:var(--orange)}.mk-dim{font-size:12px;color:var(--muted);margin-top:4px}.mk-pre{direction:ltr;text-align:left;unicode-bidi:isolate;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:8px 0;margin:0 0 8px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.75;overflow-x:auto}.mk-pre button{display:block;width:100%;text-align:left;background:none;border:0;border-inline-start:3px solid transparent;color:var(--text);font:inherit;padding:0 12px;cursor:pointer;white-space:pre}.mk-pre button:hover,.mk-pre button:focus-visible{background:var(--card);outline:none}.mk-pre button.on{border-inline-start-color:var(--blue);background:var(--card)}.mk-pre i{font-style:normal;color:var(--muted)}.mk-exp{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:10px 12px;font-size:13px;line-height:1.8;min-height:44px}.mk-cg{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-bottom:10px}.mk-cg label{display:block;font-size:11.5px;color:var(--muted);margin-bottom:3px}.mk-cg input,.mk-cg select{width:100%;box-sizing:border-box;background:var(--surface);border:1px solid var(--border);color:var(--text);border-radius:6px;padding:7px 8px;font-size:13px;font-family:inherit}.mk-ops{display:grid;gap:6px;margin-bottom:10px}.mk-op{display:grid;grid-template-columns:1.3fr repeat(6,1fr);gap:6px;align-items:end;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:6px}.mk-op label{display:block;font-size:10.5px;color:var(--muted);margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mk-op input,.mk-op select{width:100%;box-sizing:border-box;background:var(--card);border:1px solid var(--border);color:var(--text);border-radius:5px;padding:6px 5px;font-size:12.5px;font-family:inherit}@media (max-width:620px){.mk-op{grid-template-columns:repeat(3,1fr)}.mk-op>div:first-child{grid-column:1/-1}}.mk-res{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:12px;font-size:13px;line-height:1.9}.mk-hr{border:0;border-top:1px dashed var(--border);margin:8px 0}.mk-ok{color:var(--green)}.mk-bad{color:var(--red)}.mk-steps{counter-reset:mks;list-style:none;padding:0!important}.mk-steps li{counter-increment:mks;position:relative;padding-inline-start:30px;margin-bottom:6px}.mk-steps li::before{content:counter(mks);position:absolute;inset-inline-start:0;top:2px;width:21px;height:21px;border-radius:50%;background:var(--blue);color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center}.mk-pl{display:flex;flex-wrap:wrap;gap:8px;align-items:end;margin-bottom:8px}.mk-pl label{font-size:11.5px;color:var(--muted);display:block;margin-bottom:3px}.mk-pl select{background:var(--surface);border:1px solid var(--border);color:var(--text);border-radius:6px;padding:7px 8px;font-size:13px;font-family:inherit;max-width:100%}.mk-plr{font-size:15px;font-weight:700;padding:8px 12px;border-radius:8px;background:var(--surface);border:1px solid var(--border)}.mk-bar{height:10px;border-radius:5px;background:var(--surface);border:1px solid var(--border);overflow:hidden;margin:4px 0 8px}.mk-bar i{display:block;height:100%;background:var(--blue)}"; (document.head || document.documentElement).appendChild(st); }
  function t(he, en){ return HE ? he : en; }
  function el(id){ return document.getElementById(id); }
  function num(id, def){ var e = el(id); var v = e ? parseFloat(e.value) : NaN; return isFinite(v) ? v : def; }
  function L(s){ return '<span dir="ltr" class="mk-m">' + s + '</span>'; }
  function row(label, val){ return '<div><b>' + label + ':</b> ' + val + '</div>'; }
  function fmt(v, d){ return (isFinite(v) ? v : 0).toFixed(d); }
  function mmss(min){ if(!isFinite(min) || min < 0) min = 0; var s = Math.round(min * 60), m = Math.floor(s / 60); s -= m * 60; return m + ':' + (s < 10 ? '0' : '') + s; }

  // 1 — cycle time from features
  window.mkCycle = function(){
    if(!el('mk-ct-res')) return;
    var cut = 0, lines = [];
    for(var i = 1; i <= 5; i++){
      var ty = el('mk-ct-t' + i); if(!ty) continue;
      var k = ty.value, D = num('mk-ct-d' + i, 0), Ln = num('mk-ct-l' + i, 0), vc = num('mk-ct-v' + i, 0),
          f = num('mk-ct-f' + i, 0), z = Math.max(1, Math.round(num('mk-ct-z' + i, 1))), c = Math.max(1, Math.round(num('mk-ct-c' + i, 1)));
      var zw = el('mk-ct-zw' + i); if(zw) zw.style.visibility = k === 'mill' ? 'visible' : 'hidden';
      if(k === 'none' || !(D > 0) || !(vc > 0) || !(f > 0)) continue;
      var n = vc * 1000 / (Math.PI * D), tm = 0, name = '';
      if(k === 'turn'){ tm = Ln / (f * n) * c; name = t('חריטה', 'Turning'); }
      else if(k === 'face'){ tm = Math.PI * D * D / (4000 * vc * f) * c; name = t('הקצעת פנים', 'Facing'); }
      else if(k === 'drill'){ tm = Ln / (f * n) * c; name = t('קידוח', 'Drilling'); }
      else if(k === 'mill'){ var vf = f * z * n; tm = Ln / vf * c; name = t('כרסום', 'Milling'); }
      if(!isFinite(tm)) continue;
      cut += tm;
      lines.push('<div>' + (i) + '. ' + name + ': ' + L('n = ' + fmt(n, 0) + ' rpm') + ' · ' + L(mmss(tm)) + '</div>');
    }
    var allow = Math.max(0, num('mk-ct-al', 15)) / 100, tc = Math.max(0, num('mk-ct-tc', 0)), ts = Math.max(0, num('mk-ct-ts', 0)),
        lu = Math.max(0, num('mk-ct-lu', 0)), su = Math.max(0, num('mk-ct-su', 0)), q = Math.max(1, Math.round(num('mk-ct-q', 1))),
        rate = Math.max(0, num('mk-ct-r', 0));
    var noncut = cut * allow + tc * ts / 60 + lu, setupPer = su / q, part = cut + noncut + setupPer;
    var cost = part / 60 * rate;
    el('mk-ct-res').innerHTML = (lines.length ? lines.join('') : '<div>' + t('בחרו לפחות פעולה אחת', 'Pick at least one operation') + '</div>') +
      '<hr class="mk-hr">' +
      row(t('זמן חיתוך לחלק', 'Cutting time per part'), L(mmss(cut)) + ' ' + t('(דקות:שניות)', '(min:s)')) +
      row(t('זמן ללא חיתוך', 'Non-cutting time'), L(mmss(noncut)) + ' ' + t('(גישה ומעברים מהירים, החלפות כלי, טעינה)', '(approach and rapids, tool changes, loading)')) +
      row(t('הכנה (Setup) לחלק', 'Setup per part'), L(mmss(setupPer)) + ' (' + L(fmt(su, 0) + ' min / ' + q) + ')') +
      row(t('זמן לחלק', 'Time per part'), '<b>' + L(mmss(part)) + '</b>') +
      row(t('זמן לסדרה', 'Time per batch'), L(fmt(part * q / 60, 2) + ' h')) +
      row(t('עלות זמן מכונה לחלק', 'Machine-time cost per part'), '<b>' + L('₪' + fmt(cost, 2)) + '</b> ' + t('(לפי התעריף שהוזן)', '(at the rate entered)'));
  };

  // 2 — tool deflection
  window.mkDefl = function(){
    if(!el('mk-td-res')) return;
    var D = num('mk-td-d', 10), k = num('mk-td-k', 0.8), Lo = num('mk-td-l', 30), F = num('mk-td-f', 200), E = num('mk-td-e', 600);
    if(k > 1) k = 1; if(k < 0.5) k = 0.5;
    var d = D * k, I = Math.PI * Math.pow(d, 4) / 64, y = F * Math.pow(Lo, 3) / (3 * E * 1000 * I) * 1000, r = Lo / D;
    var note = r <= 3 ? t('בליטה קצרה יחסית לקוטר', 'Short overhang relative to diameter') :
      (r <= 5 ? t('בליטה בינונית: לבדוק את הסטייה מול הסובלנות', 'Medium overhang: check the deflection against the tolerance') :
      t('בליטה ארוכה: כל הארכה מגדילה את הסטייה בחזקת 3', 'Long overhang: every extra millimetre raises deflection to the third power'));
    el('mk-td-res').innerHTML =
      row(t('קוטר אפקטיבי', 'Effective diameter') + ' ' + L('d = k·D'), L(fmt(d, 2) + ' mm')) +
      row(t('מומנט אינרציה', 'Second moment of area') + ' ' + L('I = π·d⁴/64'), L(fmt(I, 1) + ' mm⁴')) +
      row(t('סטיית הקצה', 'Tip deflection') + ' ' + L('δ = F·L³/(3·E·I)'), '<b>' + L(fmt(y, 1) + ' µm') + '</b>') +
      row(t('יחס בליטה לקוטר', 'Overhang to diameter') + ' ' + L('L/D'), L(fmt(r, 1)) + ' — ' + note) +
      '<div class="mk-dim">' + t('הכפלת הבליטה: סטייה פי 8. הכפלת הקוטר: סטייה פי 1/16.', 'Twice the overhang: 8× the deflection. Twice the diameter: 1/16 of it.') + '</div>';
  };

  // 3 — fillet weld
  var EC = { 'S235': {fu:360, bw:0.8}, 'S275': {fu:430, bw:0.85}, 'S355': {fu:490, bw:0.9} };
  window.mkWeld = function(){
    if(!el('mk-wd-res')) return;
    var z = num('mk-wd-z', 6), Lw = num('mk-wd-l', 100), nw = Math.max(1, Math.round(num('mk-wd-n', 2))), F = num('mk-wd-f', 100), m = el('mk-wd-m').value;
    var a = 0.7071 * z, Ltot = Lw * nw, cap, lim, h;
    var gw = el('mk-wd-gw'), ew = el('mk-wd-ew'); if(gw) gw.style.display = m === 'ec' ? '' : 'none'; if(ew) ew.style.display = m === 'aws' ? '' : 'none';
    if(m === 'ec'){
      var g = EC[el('mk-wd-g').value] || EC.S235;
      lim = g.fu / (Math.sqrt(3) * g.bw * 1.25);
      cap = lim * a * Ltot / 1000;
      h = row(L('fvw,d = fu/(√3·βw·γM2)'), L(fmt(lim, 0) + ' MPa') + ' (' + L('fu = ' + g.fu + ', βw = ' + g.bw + ', γM2 = 1.25') + ')') +
          row(t('תסבולת תכן', 'Design resistance') + ' ' + L('Fw,Rd = fvw,d·a·L'), '<b>' + L(fmt(cap, 1) + ' kN') + '</b>');
    } else {
      var fe = num('mk-wd-fe', 482);
      lim = 0.30 * fe;
      cap = lim * a * Ltot / 1000;
      h = row(t('מאמץ גזירה מותר', 'Allowable shear') + ' ' + L('0.30·FEXX'), L(fmt(lim, 0) + ' MPa')) +
          row(t('עומס מותר', 'Allowable load') + ' ' + L('0.30·FEXX·a·L'), '<b>' + L(fmt(cap, 1) + ' kN') + '</b>');
    }
    var u = cap > 0 ? F / cap * 100 : 0;
    el('mk-wd-res').innerHTML =
      row(t('גרון אפקטיבי', 'Effective throat') + ' ' + L('a = 0.707·z'), L(fmt(a, 2) + ' mm')) +
      row(t('אורך ריתוך כולל', 'Total weld length'), L(fmt(Ltot, 0) + ' mm') + ' (' + L(nw + ' × ' + fmt(Lw, 0)) + ')') + h +
      row(t('ניצולת תחת העומס שהוזן', 'Utilisation under the load entered'), '<b class="' + (u > 100 ? 'mk-bad' : 'mk-ok') + '">' + L(fmt(u, 0) + '%') + '</b>');
  };

  // 4 — minimum thread engagement (basic dimensions)
  window.mkThread = function(){
    if(!el('mk-te-res')) return;
    var p = el('mk-te-s').value.split(','), D = parseFloat(p[0]), P = parseFloat(p[1]);
    var rmE = parseFloat(el('mk-te-c').value), rmI = num('mk-te-ri', 310);
    var D1 = D - 1.082532 * P, d2 = D - 0.649519 * P;
    var At = Math.PI / 4 * Math.pow(D - 0.9382 * P, 2);
    var Le = 2 * At / (Math.PI * D1 * (0.5 + 0.57735 * (d2 - D1) / P));
    var As = Math.PI * Le * D1 * (0.5 + 0.57735 * (d2 - D1) / P);
    var An = Math.PI * Le * D * (0.5 + 0.57735 * (D - d2) / P);
    var J = rmI > 0 ? (As * rmE) / (An * rmI) : 0, Q = J > 1 ? J * Le : Le;
    el('mk-te-res').innerHTML =
      row(t('שטח מאמץ', 'Stress area') + ' ' + L('At'), L(fmt(At, 1) + ' mm²')) +
      row(t('אורך הברגה מינימלי (אותו חוזק)', 'Minimum engagement (equal strength)') + ' ' + L('Le'), L(fmt(Le, 1) + ' mm')) +
      row(t('יחס חוזק', 'Strength ratio') + ' ' + L('J = As·Rm,s / (An·Rm,n)'), L(fmt(J, 2)) + ' ' + (J > 1 ? t('(החומר המוברג חלש יותר: מאריכים)', '(tapped material is weaker: lengthen)') : t('(מספיק Le)', '(Le is enough)'))) +
      row(t('אורך נדרש', 'Required length') + ' ' + L('Q'), '<b>' + L(fmt(Q, 1) + ' mm') + '</b> = ' + L(fmt(Q / D, 2) + '·D'));
  };


  // 5 — lean: OEE, takt, Little's law
  window.mkLean = function(){
    if(el('mk-oe-res')){
      var pt = num('mk-oe-pt', 480), dt = num('mk-oe-dt', 0), ic = num('mk-oe-ic', 60), tc = num('mk-oe-tc', 0), gc = num('mk-oe-gc', 0);
      var run = Math.max(0, pt - dt), A = pt > 0 ? run / pt : 0, P = run > 0 ? ic * tc / 60 / run : 0, Q = tc > 0 ? Math.min(gc, tc) / tc : 0, O = A * P * Q;
      function bar(v){ return '<div class="mk-bar"><i style="width:' + Math.max(0, Math.min(100, v * 100)).toFixed(1) + '%"></i></div>'; }
      el('mk-oe-res').innerHTML =
        row(t('זמינות', 'Availability') + ' ' + L('A'), L(fmt(A * 100, 1) + '%')) + bar(A) +
        row(t('ביצועים', 'Performance') + ' ' + L('P'), L(fmt(P * 100, 1) + '%') + (P > 1 ? ' — ' + t('מעל 100%: זמן המחזור האידיאלי שהוזן ארוך מהמציאות', 'over 100%: the ideal cycle time entered is longer than reality') : '')) + bar(P) +
        row(t('איכות', 'Quality') + ' ' + L('Q'), L(fmt(Q * 100, 1) + '%')) + bar(Q) +
        row('OEE', '<b>' + L(fmt(O * 100, 1) + '%') + '</b>') + bar(O);
    }
    if(el('mk-tk-res')){
      var at = num('mk-tk-at', 450) * Math.max(1, num('mk-tk-sh', 1)), dm = num('mk-tk-dm', 1), ct = num('mk-tk-ct', 0);
      var tk = dm > 0 ? at / dm : 0, need = tk > 0 ? Math.ceil(ct / tk - 1e-9) : 0;
      el('mk-tk-res').innerHTML =
        row(t('זמן זמין ביום', 'Available time per day'), L(fmt(at, 0) + ' min')) +
        row(t('זמן טאקט', 'Takt time'), '<b>' + L(fmt(tk, 2) + ' min') + '</b> (' + L(fmt(tk * 60, 0) + ' s') + ')') +
        row(t('מחזור מול טאקט', 'Cycle vs takt'), ct <= tk ? '<span class="mk-ok">' + t('המחזור קצר מהטאקט: התחנה עומדת בביקוש', 'Cycle is shorter than takt: the station meets demand') + '</span>' :
          '<span class="mk-bad">' + t('המחזור ארוך מהטאקט', 'Cycle is longer than takt') + '</span> — ' + t('נדרשות', 'needs') + ' ' + L(String(need)) + ' ' + t('מכונות במקביל, או קיצור המחזור', 'machines in parallel, or a shorter cycle'));
    }
    if(el('mk-lt-res')){
      var w = num('mk-lt-w', 0), th = num('mk-lt-t', 1), lt = th > 0 ? w / th : 0;
      el('mk-lt-res').innerHTML = row(t('זמן שהייה ממוצע', 'Average lead time') + ' ' + L('LT = WIP ÷ TH'), '<b>' + L(fmt(lt, 2) + ' h') + '</b>') +
        row(t('אם מקטינים את המלאי בחצי', 'If WIP is halved'), L(fmt(lt / 2, 2) + ' h') + ' ' + t('באותה תפוקה', 'at the same throughput'));
    }
  };

  // 6 — ISO 13849-1 PLr selector
  var PLR = {S1F1P1:'a', S1F1P2:'b', S1F2P1:'b', S1F2P2:'c', S2F1P1:'c', S2F1P2:'d', S2F2P1:'d', S2F2P2:'e'};
  function plUpdate(box){
    var v = {}; box.querySelectorAll('[data-mkpl]').forEach(function(s){ v[s.getAttribute('data-mkpl')] = s.value; });
    var r = PLR[(v.S || 'S1') + (v.F || 'F1') + (v.P || 'P1')] || 'a', o = box.querySelector('[data-mkplr]');
    if(o) o.innerHTML = '<span dir="ltr">PLr = ' + r + '</span>';
  }
  // 7 — tap-to-explain program listing
  function progInit(pre){
    var exp = pre.nextElementSibling;
    pre.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('button[data-mk]') : null; if(!b) return;
      pre.querySelectorAll('button.on').forEach(function(x){ x.classList.remove('on'); });
      b.classList.add('on');
      if(exp) exp.innerHTML = '<b dir="ltr" style="font-family:ui-monospace,Menlo,Consolas,monospace">' + b.textContent.replace(/[<>&]/g, '') + '</b><br>' + b.getAttribute('data-mk');
    });
  }
  function initUi(){
    document.querySelectorAll('[data-mkplbox]').forEach(function(box){
      if(box.getAttribute('data-mkdone')) return; box.setAttribute('data-mkdone', '1');
      box.addEventListener('change', function(){ plUpdate(box); }); plUpdate(box);
    });
    document.querySelectorAll('[data-mkprog]').forEach(function(pre){
      if(pre.getAttribute('data-mkdone')) return; pre.setAttribute('data-mkdone', '1'); progInit(pre);
    });
  }
  function init(){ try{ mkCycle(); }catch(e){} try{ mkDefl(); }catch(e){} try{ mkWeld(); }catch(e){} try{ mkThread(); }catch(e){} try{ mkLean(); }catch(e){} try{ initUi(); }catch(e){} }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  // content loaded later (home page lazy tabs): initialise once the new elements appear
  var mt = null;
  if(window.MutationObserver){ try{ new MutationObserver(function(){ if(mt) return; mt = setTimeout(function(){ mt = null;
    var fresh = document.querySelector('.mk-res:not([data-mkseen]), [data-mkplbox]:not([data-mkdone]), [data-mkprog]:not([data-mkdone])');
    if(fresh){ document.querySelectorAll('.mk-res').forEach(function(r){ r.setAttribute('data-mkseen', '1'); }); init(); } }, 150); }).observe(document.documentElement, {childList:true, subtree:true}); }catch(e){} }
})();
