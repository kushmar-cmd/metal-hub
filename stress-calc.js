/* METAL HUB — stress analysis calculators (stress.html, en/stress.html, index pages)
   Formulas: Shigley's Mechanical Engineering Design (Table A-18 sections; ch. 6 Marin factors, Goodman; ch. 3/8 pin joints). */
(function(){
  var HE = (document.documentElement.lang || 'he').toLowerCase().indexOf('he') === 0;
  function t(he, en){ return HE ? he : en; }
  function el(id){ return document.getElementById(id); }
  function num(id){ var e = el(id); var v = e ? parseFloat(e.value) : NaN; return isFinite(v) ? v : NaN; }
  function L(s){ return '<span dir="ltr" class="fx-m">' + s + '</span>'; }
  function row(label, val){ return '<div><b>' + label + ':</b> ' + val + '</div>'; }
  function f(n, d){ if(!isFinite(n)) return '—'; if(d === undefined) d = Math.abs(n) >= 100 ? 0 : (Math.abs(n) >= 10 ? 1 : 2); return n.toLocaleString('en-US', {maximumFractionDigits:d, minimumFractionDigits:d}); }
  function bad(id, msg){ el(id).innerHTML = msg; }

  var SH = {rect:['b','h'], circ:['d'], tube:['D','d'], rtube:['B','H','b','h'], ibeam:['B','H','tw','tf']};
  window.sxCalcS = function(){
    if(!el('sx1-sh')) return;
    var sh = el('sx1-sh').value, names = SH[sh], ids = ['a','b','c','d'], v = [];
    for(var i = 0; i < 4; i++){
      var lab = el('sx1-l' + (i + 1)), on = i < names.length;
      lab.textContent = on ? names[i] : '—';
      lab.parentNode.parentNode.style.display = on ? '' : 'none';
      v.push(num('sx1-' + ids[i]));
    }
    var A, I, c, J = null, ok = true;
    if(sh === 'rect'){ A = v[0]*v[1]; I = v[0]*Math.pow(v[1],3)/12; c = v[1]/2; }
    else if(sh === 'circ'){ A = Math.PI*v[0]*v[0]/4; I = Math.PI*Math.pow(v[0],4)/64; c = v[0]/2; J = 2*I; }
    else if(sh === 'tube'){ ok = v[1] < v[0]; A = Math.PI*(v[0]*v[0]-v[1]*v[1])/4; I = Math.PI*(Math.pow(v[0],4)-Math.pow(v[1],4))/64; c = v[0]/2; J = 2*I; }
    else if(sh === 'rtube'){ ok = v[2] < v[0] && v[3] < v[1]; A = v[0]*v[1]-v[2]*v[3]; I = (v[0]*Math.pow(v[1],3)-v[2]*Math.pow(v[3],3))/12; c = v[1]/2; }
    else { ok = v[2] < v[0] && 2*v[3] < v[1]; var hw = v[1]-2*v[3]; A = v[0]*v[1]-(v[0]-v[2])*hw; I = (v[0]*Math.pow(v[1],3)-(v[0]-v[2])*Math.pow(hw,3))/12; c = v[1]/2; }
    if(!ok || !(A > 0) || !(I > 0)) return bad('sx1-res', t('בדוק את המידות: המידות הפנימיות חייבות להיות קטנות מהחיצוניות.', 'Check the dimensions: inner dimensions must be smaller than outer ones.'));
    var h = row(t('שטח', 'Area') + ' ' + L('A'), L(f(A) + ' mm²')) +
      row(t('מומנט אינרציה', 'Moment of inertia') + ' ' + L('I'), '<span class="fx-big">' + L(f(I) + ' mm⁴') + '</span>') +
      row(t('מודול חתך', 'Section modulus') + ' ' + L('Z = I / c'), '<span class="fx-big">' + L(f(I/c) + ' mm³') + '</span>') +
      row(t('רדיוס אינרציה', 'Radius of gyration') + ' ' + L('r = √(I / A)'), L(f(Math.sqrt(I/A)) + ' mm'));
    if(J !== null) h += row(t('מומנט אינרציה פולרי', 'Polar moment of inertia') + ' ' + L('J'), L(f(J) + ' mm⁴'));
    el('sx1-res').innerHTML = h;
  };

  var FIN = {g:[1.58,-0.085], m:[4.51,-0.265], h:[57.7,-0.718], f:[272,-0.995]};
  window.sxCalcF = function(){
    if(!el('sx2-sut')) return;
    var Sut = num('sx2-sut'), d = num('sx2-d'), sa = num('sx2-sa'), sm = num('sx2-sm'), ld = el('sx2-ld').value;
    var ke = parseFloat(el('sx2-rel').value), fin = FIN[el('sx2-fin').value];
    if(!(Sut > 0) || !(sa >= 0) || !isFinite(sm)) return bad('sx2-res', t('הזן Sut, σa ו-σm.', 'Enter Sut, σa and σm.'));
    var Sep = Sut <= 1400 ? 0.5*Sut : 700;
    var ka = Math.min(1, fin[0]*Math.pow(Sut, fin[1]));
    var kb = 1, note = '';
    if(ld !== 'a'){
      if(!(d >= 2.79 && d <= 254)) return bad('sx2-res', t('הקוטר חייב להיות בין 2.79 ל-254 mm.', 'Diameter must be between 2.79 and 254 mm.'));
      kb = d <= 51 ? 1.24*Math.pow(d,-0.107) : 1.51*Math.pow(d,-0.157);
    }
    var kc = ld === 'b' ? 1 : (ld === 'a' ? 0.85 : 0.59);
    var Se = ka*kb*kc*ke*Sep;
    var h = row(L("Se' "), L(f(Sep) + ' MPa')) +
      row(L('ka · kb · kc · ke'), L(ka.toFixed(3) + ' · ' + kb.toFixed(3) + ' · ' + kc.toFixed(2) + ' · ' + ke.toFixed(3))) +
      row(t('גבול העייפות של החלק', 'Endurance limit of the part') + ' ' + L('Se'), '<span class="fx-big">' + L(f(Se) + ' MPa') + '</span>');
    if(sa > 0 || sm > 0){
      var inv = sa/Se + Math.max(sm,0)/Sut;
      h += row(t('מקדם בטיחות לפי Goodman', 'Goodman safety factor') + ' ' + L('n'), '<span class="fx-big">' + L(f(1/inv, 2)) + '</span>');
      if(1/inv < 1) h += '<div class="fx-warn" style="margin-top:8px">' + t('⚠️ מקדם הבטיחות קטן מ-1: לא צפויים חיים אינסופיים.', '⚠️ Safety factor below 1: infinite life is not expected.') + '</div>';
      if(sm < 0) h += '<div class="fx-note" style="margin-top:8px">' + t('מאמץ ממוצע בלחיצה: החישוב מתעלם ממנו (שמרני).', 'Compressive mean stress: the calculation ignores it (conservative).') + '</div>';
    }
    el('sx2-res').innerHTML = h;
  };

  window.sxCalcP = function(){
    if(!el('sx3-f')) return;
    var F = num('sx3-f'), d = num('sx3-d'), th = num('sx3-t'), w = num('sx3-w'), a = num('sx3-a'), n = parseInt(el('sx3-n').value, 10);
    if(!(F > 0 && d > 0 && th > 0 && a > 0) || !(w > d)) return bad('sx3-res', t('בדוק את הנתונים: רוחב האוזן חייב להיות גדול מקוטר הפין.', 'Check the inputs: the lug width must exceed the pin diameter.'));
    el('sx3-res').innerHTML =
      row(t('גזירת הפין', 'Pin shear') + ' ' + L('τ = F / (n·π·d² / 4)'), '<span class="fx-big">' + L(f(F/(n*Math.PI*d*d/4)) + ' MPa') + '</span>') +
      row(t('מעיכה', 'Bearing') + ' ' + L('σ = F / (d·t)'), '<span class="fx-big">' + L(f(F/(d*th)) + ' MPa') + '</span>') +
      row(t('מתיחה בחתך נטו', 'Net-section tension') + ' ' + L('σ = F / ((w − d)·t)'), L(f(F/((w-d)*th)) + ' MPa')) +
      row(t('קריעה החוצה', 'Tear-out') + ' ' + L('τ = F / (2·a·t)'), L(f(F/(2*a*th)) + ' MPa'));
  };

  window.sxInit = function(){ window.sxCalcS(); window.sxCalcF(); window.sxCalcP(); };
  document.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('.str-tab') : null;
    if(b) setTimeout(window.sxInit, 0);
  });
  // deep link: stress.html#sub=<tab> (the English page has no handler of its own)
  function sxHash(){
    var m = /(?:^|[#&])sub=([\w-]+)/.exec(location.hash || '');
    if(!m || typeof window.showStr !== 'function') return;
    var sec = el('str-' + m[1]);
    if(!sec || sec.classList.contains('active')) return;
    window.showStr(m[1], document.querySelector('.str-tab[onclick*="\'' + m[1] + '\'"]'));
    window.sxInit();
  }
  window.addEventListener('hashchange', sxHash);
  function late(){ setTimeout(function(){ sxHash(); window.sxInit(); }, 400); setTimeout(window.sxInit, 1500); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', late); else late();
})();
