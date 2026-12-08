/* METAL HUB — fasteners category calculators (fasteners.html, en/fasteners.html, index pages)
   Data: ISO 898-1 (Rm min, Sp), EN 1993-1-8 Table 3.4 (alpha_v, k2, gamma_M2),
   Shigley Table 8-15 (K), NASA RP-1228 Table VII (preload scatter). */
(function(){
  var HE = (document.documentElement.lang || 'he').toLowerCase().indexOf('he') === 0;
  function t(he, en){ return HE ? he : en; }
  // ISO 898-1: rm = min tensile [MPa], sp = stress under proof load [MPa]; EN 1993-1-8: fub nominal, av
  var CLS = {
    '4.6':  {rm:[400,400],   sp:[225,225], fub:400,  av:0.6},
    '5.8':  {rm:[520,520],   sp:[380,380], fub:500,  av:0.5},
    '8.8':  {rm:[800,830],   sp:[580,600], fub:800,  av:0.6},
    '10.9': {rm:[1040,1040], sp:[830,830], fub:1000, av:0.5},
    '12.9': {rm:[1220,1220], sp:[970,970], fub:null, av:null}
  };
  function el(id){ return document.getElementById(id); }
  function num(id, def){ var e = el(id); var v = e ? parseFloat(e.value) : NaN; return isFinite(v) ? v : def; }
  function size(id){ var p = el(id).value.split(','); return {d:parseFloat(p[0]), P:parseFloat(p[1])}; }
  function stressArea(d, P){ return Math.PI/4 * Math.pow(d - 0.9382*P, 2); }
  function cls(id, d){ var c = CLS[el(id).value]; var i = d > 16 ? 1 : 0; return {rm:c.rm[i], sp:c.sp[i], fub:c.fub, av:c.av, name:el(id).value}; }
  function kN(n){ return (n/1000).toFixed(n < 10000 ? 2 : 1); }
  function L(s){ return '<span dir="ltr" class="fx-m">' + s + '</span>'; }
  function row(label, val){ return '<div><b>' + label + ':</b> ' + val + '</div>'; }

  // 1 — torque from preload
  window.fxCalcT = function(){
    if(!el('fx1-size')) return;
    var s = size('fx1-size'), c = cls('fx1-cls', s.d);
    var pct = Math.min(Math.max(num('fx1-pct', 75), 1), 100) / 100;
    var kSel = el('fx1-k').value, K = kSel === 'c' ? num('fx1-kc', 0.2) : parseFloat(kSel);
    el('fx1-kc-wrap').style.display = kSel === 'c' ? '' : 'none';
    if(!(K > 0)) K = 0.2;
    var sc = parseFloat(el('fx1-m').value) / 100;
    var As = stressArea(s.d, s.P), Fp = As * c.sp, Fi = Fp * pct, T = K * Fi * s.d / 1000;
    var lo = Fi * (1 - sc), hi = Fi * (1 + sc);
    var h = row(t('שטח מאמץ', 'Stress area') + ' ' + L('As'), L(As.toFixed(1) + ' mm²')) +
      row(t('עומס הוכחה', 'Proof load') + ' ' + L('Fp = As·Sp'), L(kN(Fp) + ' kN') + ' (' + L('Sp = ' + c.sp + ' MPa') + ')') +
      row(t('preload יעד', 'Target preload') + ' ' + L('Fi'), L(kN(Fi) + ' kN')) +
      row(t('מומנט הידוק', 'Tightening torque') + ' ' + L('T = K·Fi·d'), '<span class="fx-big">' + L(T.toFixed(T < 10 ? 2 : 1) + ' N·m') + '</span>') +
      row(t('טווח ה-preload הצפוי בשיטה הזו', 'Expected preload range with this method'), L(kN(lo) + ' – ' + kN(hi) + ' kN'));
    if(hi > Fp) h += '<div class="fx-warn" style="margin-top:8px">' + t('⚠️ בקצה העליון של הפיזור ה-preload עובר את עומס ההוכחה. הורד את אחוז ה-preload או עבור לשיטת הידוק מדויקת יותר.', '⚠️ At the upper end of the scatter the preload exceeds the proof load. Lower the preload percentage or use a more accurate tightening method.') + '</div>';
    el('fx1-res').innerHTML = h;
  };

  // 2 — static capacity
  window.fxCalcC = function(){
    if(!el('fx2-size')) return;
    var s = size('fx2-size'), c = cls('fx2-cls', s.d);
    var n = Math.max(1, Math.round(num('fx2-n', 1)));
    var thr = el('fx2-pl').value === 't';
    var As = stressArea(s.d, s.P), A = Math.PI/4 * s.d * s.d;
    var h = row(t('שטח מאמץ', 'Stress area') + ' ' + L('As'), L(As.toFixed(1) + ' mm²')) +
      row(t('עומס הוכחה', 'Proof load') + ' ' + L('As·Sp'), L(kN(As * c.sp) + ' kN')) +
      row(t('עומס שבר מינימלי במתיחה', 'Minimum ultimate tensile load') + ' ' + L('As·Rm,min'), L(kN(As * c.rm) + ' kN'));
    if(c.fub){
      var Ft = 0.9 * c.fub * As / 1.25;
      var av = thr ? c.av : 0.6, Av = thr ? As : A;
      var Fv = av * c.fub * Av / 1.25 * n;
      h += row(t('תסבולת תכן במתיחה', 'Design tension resistance') + ' ' + L('Ft,Rd'), '<span class="fx-big">' + L(kN(Ft) + ' kN') + '</span>') +
        row(t('תסבולת תכן בגזירה', 'Design shear resistance') + ' ' + L('Fv,Rd (αv = ' + av + ', n = ' + n + ')'), '<span class="fx-big">' + L(kN(Fv) + ' kN') + '</span>');
    } else {
      h += '<div class="fx-note" style="margin-top:8px">' + t('דרגה 12.9 אינה כלולה בטבלה 3.4 של EN 1993-1-8, ולכן לא מוצגת תסבולת תכן.', 'Class 12.9 is not covered by Table 3.4 of EN 1993-1-8, so no design resistance is shown.') + '</div>';
    }
    el('fx2-res').innerHTML = h;
  };

  // 3 — minimum thread engagement (simplified)
  window.fxCalcE = function(pre){
    if(!el('fx3-size')) return;
    if(pre){ var pv = el('fx3-pre').value; if(pv !== 'c') el('fx3-rm').value = pv; }
    var s = size('fx3-size'), c = cls('fx3-cls', s.d);
    var rmi = num('fx3-rm', 0);
    if(!(rmi > 0)){ el('fx3-res').innerHTML = t('הזן חוזק מתיחה של חומר ההברגה הפנימית.', 'Enter the tensile strength of the internal-thread material.'); return; }
    var As = stressArea(s.d, s.P), d2 = s.d - 0.64952 * s.P;
    var Le0 = 2 * As / (0.5 * Math.PI * d2);
    var J = c.rm / rmi, Le = Le0 * Math.max(1, J);
    var h = row(t('אורך לחומרים בחוזק שווה', 'Length for equal-strength materials') + ' ' + L('Le0'), L(Le0.toFixed(1) + ' mm = ' + (Le0 / s.d).toFixed(2) + '·d')) +
      row(t('יחס החוזק', 'Strength ratio') + ' ' + L('J') + ' (' + t('Rm של הבורג חלקי Rm של החומר', 'bolt Rm over material Rm') + ')', L(J.toFixed(2))) +
      row(t('אורך אחיזה מינימלי', 'Minimum thread engagement'), '<span class="fx-big">' + L(Le.toFixed(1) + ' mm = ' + (Le / s.d).toFixed(2) + '·d') + '</span>');
    el('fx3-res').innerHTML = h;
  };

  window.fxInit = function(){ window.fxCalcT(); window.fxCalcC(); window.fxCalcE(); };
  document.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('.fst-tab') : null;
    if(b) setTimeout(window.fxInit, 0);
  });
  // deep link: fasteners.html#sub=<tab> (the English page has no handler of its own)
  function fxHash(){
    var m = /(?:^|[#&])sub=([\w-]+)/.exec(location.hash || '');
    if(!m || typeof window.showFst !== 'function') return;
    var sec = el('fst-' + m[1]);
    if(!sec || sec.classList.contains('active')) return;
    window.showFst(m[1], document.querySelector('.fst-tab[onclick*="\'' + m[1] + '\'"]'));
    window.fxInit();
  }
  window.addEventListener('hashchange', fxHash);
  function late(){ setTimeout(function(){ fxHash(); window.fxInit(); }, 400); setTimeout(window.fxInit, 1500); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', late); else late();
})();
