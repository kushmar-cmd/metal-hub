/* METAL HUB — calculators copied from the category pages into the calculators category.
   Generated: the functions below are the same ones the category pages use; copies run them with "cx-" prefixed ids. */
(function(){
  if(window.cxR) return;
  var REG = {};
  window.cxReg = function(k, f){ try{ REG[k] = f(); }catch(e){ if(window.console) console.warn('[cx]', k, e); } };
  function fix(blk){
    blk.querySelectorAll('[id]').forEach(function(e){ if(e.id.indexOf('cx-') !== 0) e.id = 'cx-' + e.id; });
    ['input','change','click'].forEach(function(t){
      blk.querySelectorAll('[on' + t + ']').forEach(function(e){
        var a = e.getAttribute('on' + t);
        if(a.indexOf('cxR(') !== 0){ e.setAttribute('data-cx-' + t, a); e.setAttribute('on' + t, 'cxR(this,event)'); }
      });
    });
  }
  function run(el, expr, ev){
    var blk = el.closest ? el.closest('.cx-blk') : null;
    var s = (blk && REG[blk.getAttribute('data-cx-s')]) || {};
    var g = document.getElementById;
    document.getElementById = function(id){
      var e = g.call(document, 'cx-' + id);
      if(!e && blk){ try{ e = blk.querySelector('[id="' + id + '"]'); }catch(x){} }
      return e || g.call(document, id);
    };
    try{ Function('__s', 'event', 'with(__s){' + expr + '}').call(el, s, ev); }
    finally{ document.getElementById = g; if(blk) fix(blk); }
  }
  window.cxR = function(el, ev){ var x = el.getAttribute('data-cx-' + (ev && ev.type)); if(x) run(el, x, ev); };
  window.cxRun = run;
  function initAll(){
    document.querySelectorAll('.cx-blk:not([data-cx-done])').forEach(function(b){
      b.setAttribute('data-cx-done', '1');
      (b.getAttribute('data-cx-init') || '').split(';;').forEach(function(x){ if(x){ try{ run(b, x, null); }catch(e){} } });
    });
  }
  var tm = null;
  function later(){ if(tm) return; tm = setTimeout(function(){ tm = null; initAll(); }, 120); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later); else later();
  window.addEventListener('load', function(){ setTimeout(initAll, 300); });
  if(window.MutationObserver){ try{ new MutationObserver(later).observe(document.documentElement, {childList:true, subtree:true}); }catch(e){} }
  // ---- new surface finish calculators (calculators category only)
  var HE = (document.documentElement.lang || 'he').toLowerCase().indexOf('he') === 0;
  function T(a, b){ return HE ? a : b; }
  function v(id){ var e = document.getElementById(id); var x = e ? parseFloat(e.value) : NaN; return isFinite(x) ? x : NaN; }
  function out(id, h){ var e = document.getElementById(id); if(e) e.innerHTML = h; }
  function L(x){ return '<span dir="ltr" style="unicode-bidi:isolate">' + x + '</span>'; }
  function big(x){ return '<b style="color:var(--green);font-size:16px">' + L(x) + '</b>'; }
  window.cxnRa = function(){
    if(!document.getElementById('cxn-ra-fn')) return;
    var f = v('cxn-ra-fn'), r = v('cxn-ra-r');
    if(!(f > 0 && r > 0)) return out('cxn-ra-res', T('הזן הזנה ורדיוס חיוביים.', 'Enter a positive feed and radius.'));
    var ra = f * f / (32 * r) * 1000, rz = f * f / (8 * r) * 1000;
    out('cxn-ra-res', T('Ra תיאורטי', 'Theoretical Ra') + ': ' + big(ra.toFixed(2) + ' μm') + '<br>' + T('Rz תיאורטי (שיא לעמק)', 'Theoretical Rz (peak to valley)') + ': <b>' + L(rz.toFixed(2) + ' μm') + '</b>');
  };
  window.cxnFeed = function(){
    if(!document.getElementById('cxn-fd-ra')) return;
    var ra = v('cxn-fd-ra'), r = v('cxn-fd-r');
    if(!(ra > 0 && r > 0)) return out('cxn-fd-res', T('הזן Ra ורדיוס חיוביים.', 'Enter a positive Ra and radius.'));
    var f = Math.sqrt(32 * r * ra / 1000);
    out('cxn-fd-res', T('הזנה מרבית', 'Maximum feed') + ': ' + big(f.toFixed(3) + ' mm/rev') + '<br>' + T('Rz תיאורטי בהזנה הזו', 'Theoretical Rz at this feed') + ': <b>' + L((f * f / (8 * r) * 1000).toFixed(2) + ' μm') + '</b>');
  };
  window.cxnScallop = function(){
    if(!document.getElementById('cxn-sc-d')) return;
    var D = v('cxn-sc-d'), ae = v('cxn-sc-ae'), h = v('cxn-sc-h'), R = D / 2;
    if(!(D > 0 && ae > 0) || ae >= D) return out('cxn-sc-res', T('הצעד הצידי חייב להיות חיובי וקטן מקוטר הכלי.', 'The stepover must be positive and smaller than the tool diameter.'));
    var hh = (R - Math.sqrt(R * R - ae * ae / 4)) * 1000, o = T('גובה השיא', 'Scallop height') + ': ' + big(hh.toFixed(2) + ' μm');
    if(h > 0 && h / 1000 < R){ var hm = h / 1000; o += '<br>' + T('צעד צידי מרבי לגובה הנדרש', 'Maximum stepover for the required height') + ': <b>' + L((2 * Math.sqrt(2 * R * hm - hm * hm)).toFixed(3) + ' mm') + '</b>'; }
    out('cxn-sc-res', o);
  };
  function newInit(){ window.cxnRa(); window.cxnFeed(); window.cxnScallop(); }
  setInterval(function(){ var e = document.getElementById('cxn-ra-res'); if(e && e.textContent === '—') newInit(); }, 800);
})();

cxReg('machining',function(){
function calcMchSpeedFeed(){
  const Vc=parseFloat(document.getElementById('mc-vc').value)||150;
  const D=parseFloat(document.getElementById('mc-d').value)||10;
  const fz=parseFloat(document.getElementById('mc-fz').value)||0.08;
  const z=parseFloat(document.getElementById('mc-z').value)||4;
  const ap=parseFloat(document.getElementById('mc-ap').value)||3;
  const ae=parseFloat(document.getElementById('mc-ae').value)||5;
  const n = (Vc*1000)/(Math.PI*D);
  const Vf = fz*z*n;
  const MRR = (ae*ap*Vf)/1000;
  document.getElementById('mc-result').innerHTML=
    `RPM (n): <b style="color:var(--blue)">${n.toFixed(0)}</b> rev/min<br>`+
    `Table Feed (Vf): <b style="color:var(--blue)">${Vf.toFixed(0)}</b> mm/min<br>`+
    `Material Removal Rate (MRR): <b style="color:var(--green)">${MRR.toFixed(1)}</b> cm³/min`;
}
return {calcMchSpeedFeed:calcMchSpeedFeed};
});
cxReg('surface',function(){
const SC_NGRADE = [
  {n:'N1',ra:0.025},{n:'N2',ra:0.05},{n:'N3',ra:0.1},{n:'N4',ra:0.2},
  {n:'N5',ra:0.4},{n:'N6',ra:0.8},{n:'N7',ra:1.6},{n:'N8',ra:3.2},
  {n:'N9',ra:6.3},{n:'N10',ra:12.5},{n:'N11',ra:25},{n:'N12',ra:50},
];
function scUpdateInput(){
  const from=document.getElementById('sc-from').value;
  const wrap=document.getElementById('sc-input-wrap');
  if(from==='ngrade'){
    wrap.innerHTML='<label>N-Grade</label><select id="sc-value" onchange="calcSurfConv()">'+
      SC_NGRADE.map(g=>`<option value="${g.ra}">${g.n} (Ra ${g.ra}μm)</option>`).join('')+
      '</select>';
  }else{
    const defaults={ra_um:'1.6',ra_uin:'63',rz:'8.8',rq:'1.78'};
    wrap.innerHTML='<label>Value</label><input id="sc-value" type="number" value="'+(defaults[from]||'1.6')+'" step="0.05" oninput="calcSurfConv()">';
  }
  calcSurfConv();
}
function calcSurfConv(){
  const from=document.getElementById('sc-from').value;
  const val=parseFloat(document.getElementById('sc-value').value)||1.6;
  const ratio=parseFloat(document.getElementById('sc-ratio').value)||5.5;

  let ra_um;
  if(from==='ra_um') ra_um=val;
  else if(from==='ra_uin') ra_um=val/39.37;
  else if(from==='rz') ra_um=val/ratio;
  else if(from==='rq') ra_um=val/1.11;
  else if(from==='ngrade') ra_um=val;

  const ra_uin=ra_um*39.37;
  const rz=ra_um*ratio;
  const rq=ra_um*1.11;

  let nearest=SC_NGRADE[0];
  let minDiff=Infinity;
  SC_NGRADE.forEach(g=>{
    const diff=Math.abs(Math.log(g.ra)-Math.log(ra_um));
    if(diff<minDiff){minDiff=diff;nearest=g;}
  });

  document.getElementById('sc-result').innerHTML=
    `<table style="width:100%;font-size:12px;border-collapse:collapse">`+
    `<tr><td style="padding:4px 8px;color:var(--muted)">Ra (μm)</td><td style="padding:4px 8px"><b>${ra_um.toFixed(3)}</b></td></tr>`+
    `<tr><td style="padding:4px 8px;color:var(--muted)">Ra (μin)</td><td style="padding:4px 8px"><b>${ra_uin.toFixed(1)}</b></td></tr>`+
    `<tr><td style="padding:4px 8px;color:var(--muted)">Rz (μm)</td><td style="padding:4px 8px"><b>${rz.toFixed(2)}</b></td></tr>`+
    `<tr><td style="padding:4px 8px;color:var(--muted)">Rq / RMS (μm)</td><td style="padding:4px 8px"><b>${rq.toFixed(3)}</b></td></tr>`+
    `<tr><td style="padding:4px 8px;color:var(--muted)">Nearest N-Grade</td><td style="padding:4px 8px"><b style="color:var(--green)">${nearest.n}</b> (Ra ${nearest.ra}μm)</td></tr>`+
    `</table>`;
}
return {calcSurfConv:calcSurfConv,scUpdateInput:scUpdateInput};
});
cxReg('stress',function(){
function calcBeam(){
  const type=document.getElementById('bm-type').value;
  const P=parseFloat(document.getElementById('bm-p').value)||1000;
  const L=parseFloat(document.getElementById('bm-l').value)||500;
  const sec=document.getElementById('bm-sec').value;
  const b=parseFloat(document.getElementById('bm-b').value)||30;
  const h=parseFloat(document.getElementById('bm-h').value)||50;
  let M,I,c,delta_coef;
  if(type==='ss'){M=P*L/4;delta_coef=P*L**3/48;}
  else if(type==='cant'){M=P*L;delta_coef=P*L**3/3;}
  else{M=P*L/8;delta_coef=P*L**3/192;}
  if(sec==='rect'){I=b*h**3/12;c=h/2;}
  else if(sec==='circle'){I=Math.PI*b**4/64;c=b/2;}
  else{I=Math.PI*(b**4-h**4)/64;c=b/2;}
  const sigma=M*c/I;
  const E=200000;
  const delta=delta_coef/(E*I);
  document.getElementById('bm-result').innerHTML=
    `M_max=<b>${(M/1000).toFixed(2)} N·m</b> · σ=<b>${sigma.toFixed(1)} MPa</b> · δ_max=<b>${delta.toFixed(3)} mm</b><br><small style="color:var(--muted)">I=${I.toFixed(0)} mm⁴ · c=${c.toFixed(1)} mm (E=200GPa)</small>`;
}
function calcShaft(){
  const T=parseFloat(document.getElementById('sh-t').value)||100;
  const D=parseFloat(document.getElementById('sh-d').value)||40;
  const di=parseFloat(document.getElementById('sh-di').value)||0;
  const M=parseFloat(document.getElementById('sh-m').value)||50;
  const J=Math.PI*(D**4-di**4)/32;
  const I=Math.PI*(D**4-di**4)/64;
  const r=D/2;
  const tau=(T*1000*r)/J;
  const sigma=(M*1000*r)/I;
  const vonM=Math.sqrt(sigma**2+3*tau**2);
  document.getElementById('sh-result').innerHTML=
    `τ=<b>${tau.toFixed(1)} MPa</b> · σ_bending=<b>${sigma.toFixed(1)} MPa</b> · Von Mises=<b>${vonM.toFixed(1)} MPa</b><br><small style="color:var(--muted)">J=${J.toFixed(0)} mm⁴ · SF (Sy=600MPa) = ${(600/vonM).toFixed(2)}</small>`;
}
function calcStrBuckling(){
  const E=(parseFloat(document.getElementById('bk-e').value)||200)*1000;
  const D=parseFloat(document.getElementById('bk-d').value)||20;
  const L=parseFloat(document.getElementById('bk-l').value)||800;
  const K=parseFloat(document.getElementById('bk-k').value)||1;
  const I=Math.PI*Math.pow(D,4)/64;
  const A=Math.PI*Math.pow(D/2,2);
  const r=Math.sqrt(I/A);
  const slenderness=(K*L)/r;
  const Pcr=(Math.PI**2*E*I)/Math.pow(K*L,2);
  const regime = slenderness>100 ? 'Euler (stiffness governs)' : 'Intermediate (also check material strength!)';
  document.getElementById('bk-result').innerHTML=
    `Pcr (critical load): <b style="color:var(--red)">${Pcr.toFixed(0)}</b> N<br>`+
    `Slenderness Ratio (KL/r): <b>${slenderness.toFixed(1)}</b><br>`+
    `Regime: <b style="color:var(--blue)">${regime}</b>`;
}
function calcVonMises(){
  const s=parseFloat(document.getElementById('vm-s').value)||0;
  const t=parseFloat(document.getElementById('vm-t').value)||0;
  const Sy=parseFloat(document.getElementById('vm-sy').value)||350;
  const sv=Math.sqrt(s*s+3*t*t);
  const SF=Sy/sv;
  const sfColor = SF>=2?'var(--green)':(SF>=1.2?'var(--yellow)':'var(--red)');
  document.getElementById('vm-result').innerHTML=
    `Von Mises Stress (σv): <b>${sv.toFixed(1)}</b> MPa<br>`+
    `Safety Factor (SF): <b style="color:${sfColor}">${isFinite(SF)?SF.toFixed(2):'∞'}</b>${SF<1?' ⚠️ Failure!':''}`;
}
return {calcVonMises:calcVonMises,calcStrBuckling:calcStrBuckling,calcShaft:calcShaft,calcBeam:calcBeam};
});
cxReg('threads',function(){
const PITCH={2:.4,2.5:.45,3:.5,4:.7,5:.8,6:1,8:1.25,10:1.5,12:1.75,14:2,16:2,20:2.5,24:3,27:3,30:3.5,33:3.5,36:4,39:4,42:4.5,45:4.5,48:5,52:5,56:5.5,60:5.5,64:6};
function getP(d){const ks=Object.keys(PITCH).map(Number).sort((a,b)=>a-b);return PITCH[ks.reduce((a,b)=>Math.abs(b-d)<Math.abs(a-d)?b:a)]||1.75;}
function calcTh(){
  const D=parseFloat(document.getElementById('th-d').value),P=parseFloat(document.getElementById('th-p').value)||getP(D);
  if(!D)return;
  document.getElementById('th-r').innerHTML=`<b>M${D}×${P}</b> · d2(pitch)=${(D-0.6495*P).toFixed(3)}mm · d1(minor)=${(D-1.2269*P).toFixed(3)}mm · <b>Tap Drill: ⌀${(D-P).toFixed(2)}mm</b>`;
}
return {calcTh:calcTh,getP:getP};
});
cxReg('powertrans',function(){
function calcPTRatio(){
  const d1=parseFloat(document.getElementById('pt-d1').value)||100;
  const d2=parseFloat(document.getElementById('pt-d2').value)||250;
  const n1=parseFloat(document.getElementById('pt-n1').value)||1450;
  const ratio=d2/d1;
  const n2=n1/ratio;
  document.getElementById('pt-ratio-r').innerHTML=`<b>Ratio:</b> ${ratio.toFixed(3)}:1<br><b>Driven RPM (N2):</b> ${n2.toFixed(1)} RPM`;
}
function calcPTPower(){
  const p=parseFloat(document.getElementById('pt-p').value)||5.5;
  const rpm=parseFloat(document.getElementById('pt-rpm').value)||1450;
  const torque=(p*9550)/rpm;
  document.getElementById('pt-power-r').innerHTML=`<b>Torque:</b> ${torque.toFixed(2)} N·m<br><span style="color:var(--muted);font-size:11px">T[N·m] = P[kW]×9550/RPM</span>`;
}
function calcPTKey(){
  const t=parseFloat(document.getElementById('pt-t').value)||50;
  const d=parseFloat(document.getElementById('pt-sd').value)||25;
  const w=parseFloat(document.getElementById('pt-kw').value)||8;
  const h=parseFloat(document.getElementById('pt-kh').value)||7;
  const l=parseFloat(document.getElementById('pt-kl').value)||30;
  const F=(t*1000)/(d/2);
  const tauShear=F/(l*w);
  const sigBearing=F/(l*(h/2));
  document.getElementById('pt-key-r').innerHTML=`<b>Transmitted Force:</b> ${F.toFixed(0)} N<br><b>Shear Stress:</b> ${tauShear.toFixed(1)} MPa<br><b>Bearing Stress:</b> ${sigBearing.toFixed(1)} MPa<br><span style="color:var(--muted);font-size:11px">Compare to allowable shear (~0.4×Sy) and bearing (~0.9×Sy) for the key material.</span>`;
}
function calcPTEnergy(){
  const I=parseFloat(document.getElementById('pt-i').value)||0.05;
  const rpm=parseFloat(document.getElementById('pt-erpm').value)||1450;
  const omega=rpm*2*Math.PI/60;
  const E=0.5*I*omega*omega;
  document.getElementById('pt-energy-r').innerHTML=`<b>Kinetic Energy per Engagement:</b> ${E.toFixed(1)} J<br><span style="color:var(--muted);font-size:11px">E = ½×I×ω² — check against manufacturer's thermal duty-cycle rating, not just torque rating.</span>`;
}
return {calcPTEnergy:calcPTEnergy,calcPTKey:calcPTKey,calcPTPower:calcPTPower,calcPTRatio:calcPTRatio};
});
cxReg('gears',function(){
function calcGear(){
  const m=parseFloat(document.getElementById('gr-m').value)||2;
  const z=parseInt(document.getElementById('gr-z').value)||20;
  const a=parseFloat(document.getElementById('gr-a').value)||20;
  const b=parseFloat(document.getElementById('gr-b').value)||30;
  const aRad=a*Math.PI/180;
  const dp=m*z, da=dp+2*m, df=dp-2.5*m, db=dp*Math.cos(aRad);
  const h=2.25*m, p=Math.PI*m;
  document.getElementById('gr-result').innerHTML=
    `dp=<b>${dp.toFixed(2)}mm</b> · da=<b>${da.toFixed(2)}mm</b> · df=<b>${df.toFixed(2)}mm</b> · db=<b>${db.toFixed(2)}mm</b><br>Tooth height h=<b>${h.toFixed(2)}mm</b> · Pitch p=<b>${p.toFixed(3)}mm</b> · b/m=<b>${(b/m).toFixed(1)}</b>`;
}
function calcGearPair(){
  const m=parseFloat(document.getElementById('gp-m').value)||2;
  const z1=parseInt(document.getElementById('gp-z1').value)||18;
  const z2=parseInt(document.getElementById('gp-z2').value)||54;
  const n1=parseFloat(document.getElementById('gp-n1').value)||1450;
  const i=z2/z1, a=m*(z1+z2)/2, n2=n1/i;
  const dp1=m*z1, dp2=m*z2;
  document.getElementById('gp-result').innerHTML=
    `Gear ratio i=<b>${i.toFixed(3)}</b> · Center distance a=<b>${a.toFixed(1)}mm</b> · n₂=<b>${n2.toFixed(0)} RPM</b><br>dp₁=<b>${dp1}mm</b> · dp₂=<b>${dp2}mm</b>`;
}
function calcGearLewis(){
  const m=parseFloat(document.getElementById('gl-m').value)||2;
  const b=parseFloat(document.getElementById('gl-b').value)||30;
  const Ft=parseFloat(document.getElementById('gl-ft').value)||2000;
  const Y=parseFloat(document.getElementById('gl-y').value)||0.308;
  const Kv=parseFloat(document.getElementById('gl-kv').value)||1.3;
  const sigma=Ft*Kv/(b*m*Y);
  const status = sigma<200?'<span style="color:var(--green)">✅ Safe</span>':sigma<350?'<span style="color:var(--yellow)">⚠️ Borderline</span>':'<span style="color:var(--red)">❌ Exceeds limit!</span>';
  document.getElementById('gl-result').innerHTML=
    `Bending stress: <b>${sigma.toFixed(1)} MPa</b> ${status}<br><small style="color:var(--muted)">σ = Ft×Kv / (b×m×Y) = ${Ft}×${Kv} / (${b}×${m}×${Y})</small>`;
}
function calcRack(){
  const m=parseFloat(document.getElementById('rp-m').value)||2;
  const z=parseInt(document.getElementById('rp-z').value)||20;
  const n=parseFloat(document.getElementById('rp-n').value)||100;
  const dp=m*z;
  const v=Math.PI*dp*n/60000;
  const travel_per_rev=Math.PI*dp;
  document.getElementById('rp-result').innerHTML=
    `Pinion dp=<b>${dp}mm</b> · Linear speed=<b>${v.toFixed(3)} m/s</b> · Travel/rev=<b>${travel_per_rev.toFixed(2)}mm</b>`;
}
function calcPlanetary(){
  const zS=parseInt(document.getElementById('pl-zs').value)||20;
  const zP=parseInt(document.getElementById('pl-zp').value)||20;
  const n=parseFloat(document.getElementById('pl-n').value)||1450;
  const zR=zS+2*zP;
  const i=1+zR/zS;
  const n_out=n/i;
  document.getElementById('pl-result').innerHTML=
    '<b>Ring zR =</b> '+zR+' teeth<br>'+
    '<b>Gear ratio i =</b> <span style="color:var(--green);font-size:16px;font-weight:800">'+i.toFixed(2)+':1</span><br>'+
    '<b>n_out =</b> '+n_out.toFixed(1)+' RPM<br>'+
    '<small style="color:var(--muted)">Ring fixed, Sun=input, Carrier=output</small>';
}
return {calcPlanetary:calcPlanetary,calcRack:calcRack,calcGearLewis:calcGearLewis,calcGearPair:calcGearPair,calcGear:calcGear};
});
cxReg('bearings',function(){
function decodeBearingNum(num,targetId){
  const el=document.getElementById(targetId||'br-decode');
  if(!num||num.length<3){el.innerHTML='Enter a bearing number';return;}
  let out=[];
  const boreCode=num.replace(/[^0-9]/g,'').slice(-2);
  const boreNum=parseInt(boreCode);
  let bore='?';
  if(boreNum<=3){bore=['10','12','15','17'][boreNum]+'mm';}
  else{bore=(boreNum*5)+'mm';}
  let type='?';
  const first=num[0];
  if(first==='6')type='Deep Groove Ball';
  else if(first==='7')type='Angular Contact Ball';
  else if(first==='1')type='Self-Aligning Ball';
  else if(first==='2')type='Spherical Roller';
  else if(first==='3')type='Tapered Roller';
  else if(first==='5')type='Thrust Ball';
  else if(num.startsWith('NU'))type='Cylindrical Roller (NU — no axial)';
  else if(num.startsWith('NJ'))type='Cylindrical Roller (NJ — partial axial)';
  else if(num.startsWith('NA'))type='Needle Roller (with inner ring)';
  else if(num.startsWith('NK'))type='Needle Roller (without inner ring)';
  let series='?';
  const s=num.replace(/[^0-9]/g,'')[0];
  if(s==='0'||s==='1')series='Extra Light';
  else if(s==='2')series='Light';
  else if(s==='3')series='Medium';
  else if(s==='4')series='Heavy';
  let seals='-';
  if(num.includes('2RS'))seals='Rubber seals both sides (2RS)';
  else if(num.includes('RS'))seals='Rubber seal one side';
  else if(num.includes('ZZ'))seals='Metal shield both sides (ZZ)';
  else if(num.includes('Z'))seals='Metal shield one side (Z)';
  let cl='CN (Normal)';
  if(num.includes('C3'))cl='C3 (large clearance)';
  else if(num.includes('C4'))cl='C4 (very large clearance)';
  else if(num.includes('C2'))cl='C2 (small clearance)';
  let angle='';
  if(num.includes('B'))angle=' | Angle: 40°';
  else if(num.includes('AC'))angle=' | Angle: 25°';
  else if(num.includes('C')&&type.includes('Angular'))angle=' | Angle: 15°';
  out=[
    '<b style="color:var(--orange)">'+num+'</b>',
    '📐 <b>Type:</b> '+type,
    '📏 <b>Bore:</b> '+bore,
    '📊 <b>Series:</b> '+series+angle,
    '🛡️ <b>Protection:</b> '+seals,
    '⚙️ <b>Clearance:</b> '+cl
  ];
  el.innerHTML=out.join('<br>');
}
function calcBearing(){
  const C=parseFloat(document.getElementById('br-c').value)||0;
  const Fr=parseFloat(document.getElementById('br-fr').value)||0;
  const Fa=parseFloat(document.getElementById('br-fa').value)||0;
  const e=parseFloat(document.getElementById('br-e').value)||0.3;
  const Y=parseFloat(document.getElementById('br-y').value)||1.8;
  const n=parseFloat(document.getElementById('br-n').value)||1450;
  const p=parseFloat(document.getElementById('br-type').value)||3;
  const P = Fa/Fr > e ? 0.56*Fr + Y*Fa : Fr;
  const ratio = (C*1000)/P;
  const L10rev = Math.pow(ratio, p) * 1e6;
  const L10h = L10rev / (60*n);
  const el = document.getElementById('br-result');
  if(!(P>0) || !(C>0)){ el.innerHTML = 'Enter a load (Fr or Fa) and a load rating C greater than 0.'; return; }
  el.innerHTML = `Equivalent load P = <b>${P.toFixed(0)} N</b> · L10 = <b>${Math.round(L10h).toLocaleString()} hours</b> · C/P = <b>${ratio.toFixed(2)}</b><br><small style="color:var(--muted)">L10 (million revolutions) = ${(L10rev/1e6).toFixed(1)}M</small>`;
}
function calcBearFull(){
  const C=parseFloat(document.getElementById('bc-c').value)||25.5;
  const Fr=parseFloat(document.getElementById('bc-fr').value)||5000;
  const Fa=parseFloat(document.getElementById('bc-fa').value)||1000;
  const e=parseFloat(document.getElementById('bc-e').value)||0.30;
  const Y=parseFloat(document.getElementById('bc-y').value)||1.8;
  const n=parseFloat(document.getElementById('bc-n').value)||1450;
  const p=parseFloat(document.getElementById('bc-type').value)||3;
  const X=Fa/Fr>e?0.56:1.0;
  const Yf=Fa/Fr>e?Y:0;
  const P=(X*Fr+Yf*Fa)/1000;
  const L10=Math.pow(C/P,p);
  const L10h=L10*1e6/(60*n);
  const col=L10h>20000?'var(--green)':L10h>5000?'var(--orange)':'var(--red)';
  document.getElementById('bc-result').innerHTML=
    '<b>P =</b> '+P.toFixed(2)+'kN &nbsp;|&nbsp; <b>L10 =</b> '+L10.toFixed(0)+'M revolutions<br>'+
    '<b>L10h =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+Math.round(L10h).toLocaleString()+'</span> hours<br>'+
    '<small style="color:var(--muted)">X='+X+' Y='+Yf.toFixed(1)+' p='+p+'</small>';
}
function decodeBearing(){
  const num = document.getElementById('br-num').value.trim().toUpperCase();
  const el = document.getElementById('br-decode');
  let type='', series='', bore='', note='';
  const match = num.match(/^([A-Z]*)(\d)(\d)(\d{2})(.*)$/);
  if(!match){el.innerHTML='<span style="color:var(--red)">Format not recognized</span>';return;}
  const prefix=match[1], w=match[2], d=match[3], boreCode=match[4], suffix=match[5];
  const types={'6':'Deep Groove Ball','7':'Angular Contact Ball','1':'Self-Aligning Ball','2':'Spherical Roller','3':'Tapered Roller (first row)','N':'Cylindrical Roller NU','NU':'Cylindrical NU','NJ':'Cylindrical NJ','51':'Thrust Ball'};
  const series2={'0':'Extra Light Width','1':'Extra Light','2':'Light','3':'Medium','4':'Heavy'};
  const boreN=parseInt(boreCode);
  if(boreN<=03) bore=['10mm','12mm','15mm','17mm'][boreN]||boreCode;
  else bore=(boreN*5)+'mm';
  const fullType=prefix||w;
  const suffixMap={ZZ:'two metal shields',RS:'one rubber seal','2RS':'two rubber seals',C3:'large clearance (C3)',C4:'very large clearance',B:'40° contact angle',P5:'P5 precision',P6:'P6 precision'};
  const suffixDesc=Object.entries(suffixMap).filter(([k])=>suffix.includes(k)).map(([,v])=>v).join(' · ')||'Standard';
  el.innerHTML=`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
      <div><b style="color:var(--blue)">Type:</b> ${types[fullType]||types[w]||'—'}</div>
      <div><b style="color:var(--orange)">Series:</b> ${series2[d]||d}</div>
      <div><b style="color:var(--green)">Inner Diameter:</b> ${bore}</div>
      <div><b style="color:var(--purple)">Suffixes:</b> ${suffixDesc}</div>
    </div>`;
}
function calcNdm(){
  const d=parseFloat(document.getElementById('ndm-d').value)||25;
  const D=parseFloat(document.getElementById('ndm-D').value)||52;
  const n=parseFloat(document.getElementById('ndm-n').value)||12000;
  const dm=(d+D)/2;
  const ndm=n*dm;
  const status=ndm<500000?'✅ Grease suitable':ndm<750000?'⚠️ Special grease / oil':' ❌ Oil mandatory!';
  const col=ndm<500000?'var(--green)':ndm<750000?'var(--orange)':'var(--red)';
  document.getElementById('ndm-result').innerHTML=
    '<b>dm =</b> '+dm+'mm &nbsp;|&nbsp; <b>n×dm =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+Math.round(ndm).toLocaleString()+'</span> — '+status;
}
function decodeBearFull(){
  const num=document.getElementById('bc-num').value.trim().toUpperCase();
  decodeBearingNum(num,'bc-decode');
}
return {decodeBearFull:decodeBearFull,decodeBearingNum:decodeBearingNum,calcNdm:calcNdm,calcBearFull:calcBearFull,calcBearing:calcBearing,decodeBearing:decodeBearing};
});
cxReg('springs',function(){
function calcSpringFull(){
  const d=parseFloat(document.getElementById('sp-d').value)||3;
  const D=parseFloat(document.getElementById('sp-D').value)||25;
  const n=parseFloat(document.getElementById('sp-n').value)||8;
  const G=parseFloat(document.getElementById('sp-G').value)||80;
  const F=parseFloat(document.getElementById('sp-f').value)||100;
  const C=D/d;
  const Kw=(4*C-1)/(4*C-4)+0.615/C;
  const k=G*1000*Math.pow(d,4)/(8*Math.pow(D,3)*n);
  const delta=F/k;
  const tau=Kw*8*F*D/(Math.PI*Math.pow(d,3));
  const col=tau<700?'var(--green)':tau<1000?'var(--orange)':'var(--red)';
  document.getElementById('sp-result').innerHTML=
    '<b>C =</b> '+C.toFixed(2)+' &nbsp;|&nbsp; <b>Kw =</b> '+Kw.toFixed(3)+'<br>'+
    '<b>k =</b> '+k.toFixed(2)+' N/mm &nbsp;|&nbsp; <b>δ =</b> '+delta.toFixed(2)+' mm<br>'+
    '<b>τ =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+tau.toFixed(0)+'</span> MPa<br>'+
    '<small style="color:var(--muted)">'+((C<4||C>12)?'⚠️ C='+C.toFixed(1)+' outside the 4-12 range!':'✅ C is ideal')+'</small>';
}
function calcTorsionSpr(){
  const d=parseFloat(document.getElementById('st-d').value)||3;
  const D=parseFloat(document.getElementById('st-D').value)||25;
  const n=parseFloat(document.getElementById('st-n').value)||8;
  const E=parseFloat(document.getElementById('st-E').value)||207;
  const T=parseFloat(document.getElementById('st-T').value)||500;
  const C=D/d;
  const Ki=(4*C*C-C-1)/(4*C*(C-1));
  const k_theta=E*1000*Math.pow(d,4)/(10.8*D*n);
  const theta=T/k_theta;
  const sigma=Ki*32*T/(Math.PI*Math.pow(d,3));
  const col=sigma<600?'var(--green)':sigma<900?'var(--orange)':'var(--red)';
  document.getElementById('st-result').innerHTML=
    '<b>Ki =</b> '+Ki.toFixed(3)+' &nbsp;|&nbsp; <b>k_θ =</b> '+k_theta.toFixed(2)+' N·mm/°<br>'+
    '<b>θ =</b> '+theta.toFixed(1)+'° &nbsp;|&nbsp; '+
    '<b>σ =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+sigma.toFixed(0)+'</span> MPa';
}
return {calcTorsionSpr:calcTorsionSpr,calcSpringFull:calcSpringFull};
});
cxReg('inspection',function(){
function calcAQL(){
  // ISO 2859-1 / MIL-STD-105E, single sampling, normal inspection (table II-A). Letters A..R without I and O.
  var en='en'==='en';
  var N=parseInt(document.getElementById('aql-n').value)||100;
  var aql=document.getElementById('aql-val').value, key=String(parseFloat(aql));
  var level=document.getElementById('aql-level').value;
  var L='ABCDEFGHJKLMNPQR'.split('');
  var size=[2,3,5,8,13,20,32,50,80,125,200,315,500,800,1250,2000];
  var top=[8,15,25,50,90,150,280,500,1200,3200,10000,35000,150000,500000,Infinity];
  var codes={I:'AABCCDEFGHJKLMN',II:'ABCDEFGHJKLMNPQ',III:'BCDEFGHJKLMNPQR'}[level];
  var zero={'0.065':10,'0.25':7,'1':4,'0.1':9,'0.15':8,'0.4':6,'0.65':5,'1.5':3,'2.5':2,'4':1,'6.5':0}[key]; // letter whose plan has Ac = 0
  var acs=[1,2,3,5,7,10,14,21];
  var r=0; while(N>top[r]) r++;
  var code=codes[r], i=L.indexOf(code), k=i-zero, j, ac;
  if(k<=1){ j=zero; ac=0; }                 // arrow to the Ac = 0 plan
  else if(k===2){ j=zero+3; ac=1; }         // arrow down to the Ac = 1 plan
  else if(k<=10){ j=i; ac=acs[k-3]; }
  else { j=zero+10; ac=21; }                // arrow up to the last plan
  var n=size[j], all=n>=N, moved=j!==i;
  var G='<span style="color:var(--green);font-size:16px;font-weight:800">';
  var h='<b>'+(en?'Code letter:':'אות קוד:')+'</b> '+code;
  if(all){ h+='<br>'+G+(en?'Inspect all '+N+' parts':'בודקים את כל '+N+' החלקים')+'</span><br>'+(en?'The plan needs a sample as large as the lot.':'התוכנית דורשת מדגם בגודל המנה.'); }
  else {
    h+=' &nbsp;|&nbsp; <b>'+(en?'Sample size:':'גודל המדגם:')+'</b> '+G+'\u2066n = '+n+'\u2069</span><br>'+
      '<b>'+(en?'Accept':'מקבלים')+'</b> '+(en?(ac===0?'only with no defectives':'with up to '+ac+' defective'):(ac===0?'רק בלי פגומים':ac===1?'עד פגום אחד':'עד '+ac+' פגומים'))+' &nbsp;|&nbsp; <b>'+(en?'Reject':'דוחים')+'</b> '+(en?'from '+(ac+1):'מ-'+(ac+1)+' ומעלה');
    if(moved) h+='<br><small>'+(en?'The table arrow points to the plan of letter '+L[j]+'.':'חץ בטבלה מפנה לתוכנית של האות '+L[j]+'.')+'</small>';
  }
  h+='<br><small style="color:var(--muted)">'+(en?'Single sampling, normal inspection, ISO 2859-1. ':'דגימה יחידה, בדיקה רגילה, לפי \u2066ISO 2859-1\u2069. ')+'\u2066AQL '+key+'%\u2069, '+(en?'level ':'רמה ')+'\u2066'+level+'\u2069, \u2066N = '+N+'\u2069. '+(en?'Confirm against the edition in your contract.':'מאמתים מול המהדורה שבחוזה.')+'</small>';
  document.getElementById('aql-result').innerHTML=h;
}

function calcSineBar(){
  var L=parseFloat(document.getElementById('sb-l').value)||200;
  var theta=parseFloat(document.getElementById('sb-angle').value)||15;
  var H=L*Math.sin(theta*Math.PI/180);
  var H_floor=Math.floor(H*1000)/1000;
  document.getElementById('sb-result').innerHTML=
    '<b>H = L × sin(θ) =</b> '+L+' × sin('+theta+'°) = <span style="color:var(--green);font-size:16px;font-weight:800">'+H.toFixed(3)+'mm</span><br>'+
    '<small style="color:var(--muted)">Build a Gauge Block Stack of '+H.toFixed(3)+'mm · Nominal: '+H_floor+'mm + '+(H-H_floor).toFixed(3)+'mm</small>';
}
function calcCpk(){
  var usl=parseFloat(document.getElementById('cpk-usl').value);
  var lsl=parseFloat(document.getElementById('cpk-lsl').value);
  var mu=parseFloat(document.getElementById('cpk-mean').value);
  var sigma=parseFloat(document.getElementById('cpk-sigma').value);
  if(!sigma||sigma<=0){document.getElementById('cpk-result').innerHTML='❌ σ must be positive';return;}
  var cp=(usl-lsl)/(6*sigma);
  var cpu=(usl-mu)/(3*sigma);
  var cpl=(mu-lsl)/(3*sigma);
  var cpk=Math.min(cpu,cpl);
  var status=cpk>=1.67?'✅ Excellent (aerospace/medical)':cpk>=1.33?'✅ Good (industrial)':cpk>=1.0?'⚠️ Minimum':' ❌ Not capable!';
  var col=cpk>=1.33?'var(--green)':cpk>=1.0?'var(--orange)':'var(--red)';
  document.getElementById('cpk-result').innerHTML=
    '<b>Cp =</b> '+cp.toFixed(3)+' &nbsp;|&nbsp; <b>Cpk =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+cpk.toFixed(3)+'</span> — '+status+'<br>'+
    '<small style="color:var(--muted)">CPU='+cpu.toFixed(3)+' | CPL='+cpl.toFixed(3)+' | σ='+sigma+'</small>';
}
function calcGRR(){
  var tol=parseFloat(document.getElementById('grr-tol').value);
  var sig=parseFloat(document.getElementById('grr-sigma').value);
  if(!tol||tol<=0) return;
  var grr_pct=(5.15*sig/tol)*100;
  var status=grr_pct<10?'✅ Acceptable':grr_pct<30?'⚠️ Improvement recommended':'❌ Not acceptable!';
  var col=grr_pct<10?'var(--green)':grr_pct<30?'var(--orange)':'var(--red)';
  document.getElementById('grr-result').innerHTML=
    '<b>%GR&R =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+grr_pct.toFixed(1)+'%</span> — '+status+'<br>'+
    '<small style="color:var(--muted)">GR&R range='+( 5.15*sig).toFixed(4)+'mm | Tol='+tol+'mm | 5.15σ method</small>';
}
function calcTUR(){
  var tol=parseFloat(document.getElementById('tur-tol').value)||0.1;
  var u=parseFloat(document.getElementById('tur-u').value)||0.008;
  var tur=tol/(2*u);
  var status=tur>=10?'✅ Excellent (defense/aerospace)':tur>=4?'✅ Acceptable (ANSI Z540.3)':tur>=2?'⚠️ Consider Guard Banding':'❌ Not acceptable!';
  var col=tur>=4?'var(--green)':tur>=2?'var(--orange)':'var(--red)';
  document.getElementById('tur-result').innerHTML=
    '<b>TUR =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+tur.toFixed(1)+':1</span> — '+status+'<br>'+
    '<small style="color:var(--muted)">Tolerance='+tol+'mm | U='+u+'mm | TUR=T/(2U)</small>';
}
function calcDPMO(){
  var total=parseInt(document.getElementById('dpm-total').value)||1000;
  var def=parseInt(document.getElementById('dpm-def').value)||5;
  var opp=parseInt(document.getElementById('dpm-opp').value)||1;
  var dpmo=(def/(total*opp))*1000000;
  var fpy=((total-def)/total*100);
  var sigma_levels=[[3.4,6.0],[233,5.0],[6210,4.0],[66807,3.0],[308538,2.0],[691462,1.0]];
  var sigma=0;
  for(var s of sigma_levels){if(dpmo>=s[0]){sigma=s[1];break;}}
  document.getElementById('dpm-result').innerHTML=
    '<b>DPMO =</b> '+Math.round(dpmo).toLocaleString()+' &nbsp;|&nbsp; <b>FPY =</b> '+fpy.toFixed(2)+'%<br>'+
    '<b>Sigma Level ≈</b> <span style="color:var(--green);font-size:16px;font-weight:800">'+sigma+'σ</span><br>'+
    '<small style="color:var(--muted)">'+def+' defects / '+total+' units / '+opp+' opportunities</small>';
}
return {calcSineBar:calcSineBar,calcDPMO:calcDPMO,calcTUR:calcTUR,calcGRR:calcGRR,calcCpk:calcCpk,calcAQL:calcAQL};
});
cxReg('fmea',function(){
function calcFMEA(){
  const S=parseInt(document.getElementById('fm-s').value)||5;
  const O=parseInt(document.getElementById('fm-o').value)||3;
  const D=parseInt(document.getElementById('fm-d').value)||4;
  const RPN=S*O*D;
  const color=RPN>=200?'var(--red)':RPN>=100?'var(--orange)':RPN>=50?'var(--yellow)':'var(--green)';
  const status=RPN>=200?'❌ Immediate action required!':RPN>=100?'⚠️ Action required':RPN>=50?'⚠️ Borderline — review':' ✅ Acceptable';
  document.getElementById('fm-result').innerHTML=
    `RPN = <b style="color:${color};font-size:22px">${RPN}</b> ${status}<br><small style="color:var(--muted)">S(${S}) × O(${O}) × D(${D}) = ${RPN}</small>`;
}
return {calcFMEA:calcFMEA};
});
cxReg('pricing',function(){
function loadPreset(p){
  const presets={
    pin:{wt:0.05,btf:1.1,mat:15,setup:15,mach:3,rate:300,qty:100,coat:0,ht:0,insp:0,deb:0,oh:25,margin:15,
         desc:'12L14 Pin ⌀8×40, CNC lathe, 100 units'},
    bracket:{wt:0.25,btf:1.5,mat:38,setup:40,mach:18,rate:350,qty:30,coat:12,ht:0,insp:15,deb:8,oh:30,margin:20,
         desc:'Al 6061 Bracket, VMC 3-axis, 2 OPs, 30 units'},
    shaft:{wt:0.8,btf:1.2,mat:18,setup:45,mach:35,rate:300,qty:15,coat:0,ht:15,insp:40,deb:8,oh:30,margin:20,
         desc:'4140 Shaft ⌀30×120, CNC lathe, Q&T, 15 units'},
    housing:{wt:2.5,btf:2.0,mat:55,setup:90,mach:75,rate:450,qty:10,coat:18,ht:0,insp:100,deb:15,oh:35,margin:25,
         desc:'SS 304 Housing, large VMC 3-axis, 3 OPs, CMM, 10 units'},
    aero:{wt:1.2,btf:4.0,mat:58,setup:120,mach:90,rate:700,qty:5,coat:25,ht:0,insp:100,deb:15,oh:40,margin:25,
         desc:'7075 Aerospace Bracket, 5-axis Sim, FAI+Anodize, 5 units'},
    pocket:{wt:0.4,btf:1.8,mat:38,setup:50,mach:30,rate:350,qty:25,coat:12,ht:0,insp:15,deb:8,oh:30,margin:20,
         desc:'Al 6061 Internal Pocket, VMC 3-axis, 1 OP, anodize, 25 units'},
    plate:{wt:1.8,btf:1.5,mat:55,setup:60,mach:45,rate:350,qty:15,coat:10,ht:0,insp:40,deb:8,oh:30,margin:20,
         desc:'SS 304 Plate with holes and margins, VMC 3-axis, 15 units'},
    mold:{wt:5.0,btf:2.2,mat:18,setup:120,mach:180,rate:550,qty:1,coat:0,ht:25,insp:100,deb:30,oh:35,margin:25,
         desc:'3D Mold from 4140, VMC 5-axis, ball mill, 1 unit'},
    swiss:{wt:0.008,btf:1.15,mat:120,setup:90,mach:2,rate:450,qty:500,coat:10,ht:0,insp:15,deb:0,oh:30,margin:20,
         desc:'17-4PH Medical Screw, Swiss-Type, 500 units'}
  };
  const d=presets[p]; if(!d) return;
  document.getElementById('pc-wt').value=d.wt;
  const btfSel=document.getElementById('pc-btf');
  for(let o of btfSel.options){if(parseFloat(o.value)==d.btf||Math.abs(parseFloat(o.value)-d.btf)<0.2){o.selected=true;break;}}
  const matSel=document.getElementById('pc-mat');
  for(let o of matSel.options){if(parseFloat(o.value)==d.mat){o.selected=true;break;}}
  document.getElementById('pc-setup').value=d.setup;
  document.getElementById('pc-mach').value=d.mach;
  const rateSel=document.getElementById('pc-rate');
  for(let o of rateSel.options){if(parseFloat(o.value)==d.rate){o.selected=true;break;}}
  document.getElementById('pc-qty').value=d.qty;
  const coatSel=document.getElementById('pc-coat');
  for(let o of coatSel.options){if(parseFloat(o.value)==d.coat){o.selected=true;break;}}
  const htSel=document.getElementById('pc-ht');
  for(let o of htSel.options){if(parseFloat(o.value)==d.ht){o.selected=true;break;}}
  const inspSel=document.getElementById('pc-insp');
  for(let o of inspSel.options){if(parseFloat(o.value)==d.insp){o.selected=true;break;}}
  const debSel=document.getElementById('pc-deb');
  for(let o of debSel.options){if(parseFloat(o.value)==d.deb){o.selected=true;break;}}
  document.getElementById('pc-oh').value=d.oh;
  document.getElementById('pc-margin').value=d.margin;
  calcFullPrice();
}
function calcFullPrice(){
  const wt=parseFloat(document.getElementById('pc-wt').value)||0.3;
  const btf=parseFloat(document.getElementById('pc-btf').value)||1.3;
  const matPrice=parseFloat(document.getElementById('pc-mat').value)||38;
  const setupMin=parseFloat(document.getElementById('pc-setup').value)||45;
  const machMin=parseFloat(document.getElementById('pc-mach').value)||25;
  const rate=parseFloat(document.getElementById('pc-rate').value)||350;
  const qty=parseInt(document.getElementById('pc-qty').value)||20;
  const coat=parseFloat(document.getElementById('pc-coat').value)||0;
  const ht=parseFloat(document.getElementById('pc-ht').value)||0;
  const insp=parseFloat(document.getElementById('pc-insp').value)||15;
  const deb=parseFloat(document.getElementById('pc-deb').value)||8;
  const oh=(parseFloat(document.getElementById('pc-oh').value)||30)/100;
  const margin=(parseFloat(document.getElementById('pc-margin').value)||20)/100;
  
  const matCost=wt*btf*matPrice;
  const setupCost=(setupMin/60)*rate/qty;
  const machCost=(machMin/60)*rate;
  const finishCost=coat+ht+insp+deb;
  const directCost=matCost+setupCost+machCost+finishCost;
  const overheadAmt=directCost*oh;
  const fullCost=directCost+overheadAmt;
  const sellPrice=fullCost*(1+margin);
  const profitAbs=sellPrice-fullCost;
  
  document.getElementById('pc-r1').innerHTML=
    '<b>Material:</b> '+wt+'kg × '+btf+' (BTF) × '+matPrice+'₪/kg = <b style="color:var(--green)">'+matCost.toFixed(0)+'₪</b>';
  document.getElementById('pc-r2').innerHTML=
    '<b>Setup/part:</b> '+(setupMin)+' min × '+rate+'₪/hr ÷ '+qty+' = '+setupCost.toFixed(0)+'₪ · '+
    '<b>Machine:</b> '+machMin+' min × '+rate+'₪/hr = '+machCost.toFixed(0)+'₪ · '+
    '<b style="color:var(--green)">Total '+(setupCost+machCost).toFixed(0)+'₪</b>';
  document.getElementById('pc-r3').innerHTML=
    'Coating '+coat+'₪ + heat '+ht+'₪ + inspection '+insp+'₪ + deburr '+deb+'₪ = <b style="color:var(--green)">'+finishCost.toFixed(0)+'₪</b>';
  
  document.getElementById('pc-summary').innerHTML=
    '<table style="width:100%;font-size:12px">'+
    '<tr><td>Raw material</td><td style="text-align:right">'+matCost.toFixed(0)+'₪</td></tr>'+
    '<tr><td>Setup / part</td><td style="text-align:right">'+setupCost.toFixed(0)+'₪</td></tr>'+
    '<tr><td>Machine time</td><td style="text-align:right">'+machCost.toFixed(0)+'₪</td></tr>'+
    '<tr><td>Finish + inspection</td><td style="text-align:right">'+finishCost.toFixed(0)+'₪</td></tr>'+
    '<tr style="border-top:1px solid var(--border)"><td><b>Direct cost</b></td><td style="text-align:right"><b>'+directCost.toFixed(0)+'₪</b></td></tr>'+
    '<tr><td>Overhead '+(oh*100).toFixed(0)+'%</td><td style="text-align:right">'+overheadAmt.toFixed(0)+'₪</td></tr>'+
    '<tr style="border-top:1px solid var(--border)"><td><b>Full cost</b></td><td style="text-align:right"><b>'+fullCost.toFixed(0)+'₪</b></td></tr>'+
    '<tr><td>Profit: '+(margin*100).toFixed(0)+'% markup on cost, '+(profitAbs/sellPrice*100).toFixed(1)+'% of the price</td><td style="text-align:right">'+profitAbs.toFixed(0)+'₪</td></tr>'+
    '</table>'+
    '<div style="margin-top:10px;padding:12px;background:var(--bg);border-radius:6px;text-align:center">'+
    '<div style="font-size:28px;font-weight:900;color:var(--green)">₪'+sellPrice.toFixed(0)+' / part</div>'+
    '<div style="font-size:12px;color:var(--muted);margin-top:4px">'+qty+' units × ₪'+sellPrice.toFixed(0)+' = total order ₪'+(sellPrice*qty).toFixed(0)+'</div>'+
    '</div>';
}
return {calcFullPrice:calcFullPrice,loadPreset:loadPreset};
});
cxReg('hydraulics',function(){
function calcHydro(){
  var p=parseFloat(document.getElementById('hy-p').value)||200;
  var D=parseFloat(document.getElementById('hy-d').value)||63;
  var d=parseFloat(document.getElementById('hy-rod').value)||36;
  var q=parseFloat(document.getElementById('hy-q').value)||40;
  var Aext=Math.PI*D*D/4;
  var Aret=Math.PI*(D*D-d*d)/4;
  var Fext=p*0.1*Aext;
  var Fret=p*0.1*Aret;
  var vExt=(q*1000000/60)/Aext;
  var vRet=(q*1000000/60)/Aret;
  var pwr=p*q/600;
  var r=document.getElementById('hy-result');
  if(r){
    r.innerHTML='<table style="font-size:12px;width:100%">'+
    '<tr><td><b>Extend Force (Push)</b></td><td>'+(Fext/1000).toFixed(1)+' kN</td></tr>'+
    '<tr><td><b>Retract Force (Pull)</b></td><td>'+(Fret/1000).toFixed(1)+' kN</td></tr>'+
    '<tr><td><b>Extend Speed</b></td><td>'+vExt.toFixed(0)+' mm/s</td></tr>'+
    '<tr><td><b>Retract Speed</b></td><td>'+vRet.toFixed(0)+' mm/s</td></tr>'+
    '<tr><td><b>Required Power</b></td><td>'+pwr.toFixed(2)+' kW</td></tr>'+
    '</table>';
  }
}
function calcHydroPower(){
  var p=parseFloat(document.getElementById('hy-p2').value)||180;
  var q=parseFloat(document.getElementById('hy-q2').value)||60;
  var eff=parseFloat(document.getElementById('hy-eff').value)||90;
  var hydKw=p*q/600;
  var motorKw=hydKw/(eff/100);
  var motorHp=motorKw*1.341;
  var r=document.getElementById('hy-result2');
  if(r){
    r.innerHTML='<table style="font-size:12px;width:100%">'+
    '<tr><td><b>Hydraulic Power</b></td><td>'+hydKw.toFixed(2)+' kW</td></tr>'+
    '<tr><td><b>Required Motor Power</b></td><td>'+motorKw.toFixed(2)+' kW ('+motorHp.toFixed(1)+' HP)</td></tr>'+
    '<tr><td colspan="2" style="font-size:10px;color:var(--muted)">Choose a motor ~10-15% larger than the calculation as a reserve</td></tr>'+
    '</table>';
  }
}
function calcBuckling(){
  var d=parseFloat(document.getElementById('hy-bd').value)||36;
  var L=parseFloat(document.getElementById('hy-bl').value)||800;
  var K=parseFloat(document.getElementById('hy-bk').value)||1;
  var F=parseFloat(document.getElementById('hy-bf').value)||30;
  var E=210000;
  var I=Math.PI*Math.pow(d,4)/64;
  var Le=K*L;
  var Pcr=(Math.PI*Math.PI*E*I)/(Le*Le);
  var PcrKn=Pcr/1000;
  var SF=PcrKn/F;
  var ok=SF>=3;
  var r=document.getElementById('hy-result3');
  if(r){
    r.innerHTML='<table style="font-size:12px;width:100%">'+
    '<tr><td><b>Critical Force (Euler)</b></td><td style="color:'+(ok?'var(--green)':'var(--red)')+'">'+PcrKn.toFixed(1)+' kN</td></tr>'+
    '<tr><td><b>Safety Factor</b></td><td style="color:'+(ok?'var(--green)':'var(--red)')+'"><b>'+SF.toFixed(2)+'x</b></td></tr>'+
    '</table>'+
    '<div style="margin-top:8px;padding:8px;background:var(--bg);border-radius:6px;font-size:11px">'+
    (ok?'<span style="color:var(--green);font-weight:700">✅ Stable — SF≥3</span>':'<span style="color:var(--red);font-weight:700">⚠️ Buckling risk! Increase rod diameter or reduce stroke</span>')+
    '</div>';
  }
}
function calcAccumulator(){
  var P1=parseFloat(document.getElementById('hy-p1').value)||200;
  var P2=parseFloat(document.getElementById('hy-p2b').value)||150;
  var dV=parseFloat(document.getElementById('hy-dv').value)||2;
  var P0=parseFloat(document.getElementById('hy-p0').value)||135;
  var V0=dV/((P0/P2)-(P0/P1));
  var r=document.getElementById('hy-result4');
  if(r){
    if(V0<=0||!isFinite(V0)){
      r.innerHTML='<div style="color:var(--red)">Check the data — P0 must be lower than P2</div>';
      return;
    }
    r.innerHTML='<table style="font-size:12px;width:100%">'+
    '<tr><td><b>Required Accumulator Volume</b></td><td><b>'+V0.toFixed(2)+' L</b></td></tr>'+
    '<tr><td colspan="2" style="font-size:10px;color:var(--muted)">Approximate isothermal calculation — add 20-30% for fast action</td></tr>'+
    '</table>';
  }
}
return {calcAccumulator:calcAccumulator,calcBuckling:calcBuckling,calcHydroPower:calcHydroPower,calcHydro:calcHydro};
});
cxReg('seals',function(){
function calcOring(){
  const d2=parseFloat(document.getElementById('or-d2').value)||3.53;
  const h=parseFloat(document.getElementById('or-h').value)||2.95;
  const w=parseFloat(document.getElementById('or-w').value)||4.8;
  const type=document.getElementById('or-type').value;
  const squeeze=((d2-h)/d2*100);
  const glandArea=h*w;
  const orArea=Math.PI*(d2/2)**2;
  const fill=(orArea/glandArea*100);
  const isStatic = type.indexOf('static')===0;
  const sqR = ({static_internal:[18,25],static_face:[20,30],dynamic_axial:[10,20],dynamic_rotary:[0,10]})[type] || [10,20];   // squeeze ranges per Marco Rubber (see the squeeze card)
  const sqOk = squeeze>=sqR[0] && squeeze<=sqR[1];
  const oid=parseFloat(document.getElementById('or-id').value)||25;
  const gid=parseFloat(document.getElementById('or-gid').value)||25.5;
  const stretch=(gid-oid)/oid*100;
  const stOk = stretch>=1&&stretch<=5;
  const fillOk = fill<=80;
  const sqColor = sqOk?'var(--green)':'var(--red)';
  const fillColor = fillOk?'var(--green)':'var(--red)';
  document.getElementById('or-result').innerHTML=
    `Squeeze: <b style="color:${sqColor}">${squeeze.toFixed(1)}%</b> ${sqOk?'✅':'⚠️'} · Fill: <b style="color:${fillColor}">${fill.toFixed(1)}%</b> ${fillOk?'✅':'⚠️'}<br>Groove depth h=<b>${h}mm</b> · Cord d₂=<b>${d2}mm</b><br>Stretch: <b style="color:${stOk?'var(--green)':'var(--red)'}">${stretch.toFixed(1)}%</b> ${stOk?'✅':'⚠️'} <small style="color:var(--muted)">(recommended ${sqR[0]}–${sqR[1]}% squeeze, 1–5% stretch, per the tables on the seals page)</small>`;
}
return {calcOring:calcOring};
});
cxReg('chem',function(){
function calcAdhesive(){
  var l=parseFloat(document.getElementById('adh-l').value)||0;
  var w=parseFloat(document.getElementById('adh-w').value)||0;
  var t=parseFloat(document.getElementById('adh-t').value)||0.2;
  var rho=parseFloat(document.getElementById('adh-type').value)||1.2;
  var vol=(l*w*t)/1000; // cm³
  var mass=vol*rho;
  document.getElementById('adh-result').innerHTML=
    '<b>Volume:</b> '+vol.toFixed(3)+' cm³<br>'+
    '<b>Adhesive weight:</b> '+mass.toFixed(2)+' grams<br>'+
    '<b>+ 20% waste:</b> '+(mass*1.2).toFixed(2)+' grams';
}
function calcLoctite(){
  var d=parseFloat(document.getElementById('ltk-d').value)||8, use=document.getElementById('ltk-use').value, en='en'==='en', L=function(x){return '\u2066'+x+'\u2069'};
  var N={222:['סגול, חוזק נמוך, עד \u2066M6\u2069','purple, low strength, up to M6','--purple'],243:['כחול, חוזק בינוני, \u2066M6–M20\u2069','blue, medium strength, M6–M20','--blue'],263:['אדום, חוזק גבוה, עד אינץ\u2019 אחד. פירוק בחימום','red, high strength, up to 1 in. Heat to remove','--red'],271:['אדום, חוזק גבוה, עד \u2066M25\u2069. פירוק בחימום','red, high strength, up to M25. Heat to remove','--red'],277:['אדום, חוזק גבוה, לברגים מעל \u2066M20\u2069','red, high strength, for bolts above M20','--red'],290:['ירוק, חודר להברגה שכבר הודקה','green, wicks into a tightened thread','--green']};
  var k=use==='wicking'?290:use==='micro'?(d<=6?222:0):use==='perm'?(d<6?0:d<=25?271:277):(d<6?222:d<=20?243:d<=25?263:277);
  var h=k?'<b>'+(en?'Suggestion:':'הצעה:')+'</b> <b style="color:var('+N[k][2]+')">'+L('Loctite '+k)+'</b>, '+N[k][en?1:0]:(use==='micro'?(en?'Above M6 choose another application.':'מעל \u2066M6\u2069 בוחרים יישום אחר.'):(en?'High strength on a bolt below M6 can break it on removal. Consider 222.':'חוזק גבוה בבורג קטן מ-\u2066M6\u2069 עלול לשבור אותו בפירוק. שוקלים \u2066222\u2069.'));
  document.getElementById('ltk-result').innerHTML=h+'<br><small style="color:var(--muted)">'+L('M'+d)+'. '+(en?'Per the Henkel guides. Confirm in the TDS.':'לפי מדריכי \u2066Henkel\u2069. מאמתים ב-\u2066TDS\u2069.')+'</small>';
}
function calcFaraday(){
  var g=function(id){return parseFloat(document.getElementById(id).value)}, i=g('far-i'), t=g('far-t')*60, a=g('far-a');
  var s=document.getElementById('far-metal').value.split(','), M=parseFloat(s[0]), n=parseFloat(s[1]), rho=parseFloat(s[2]), en='en'==='en', out=document.getElementById('far-result');
  if(!(i>0&&t>0&&a>0)){ out.innerHTML=en?'Enter current, time and area above zero.':'מזינים זרם, זמן ושטח גדולים מאפס.'; return; }
  var m=(M*i*t)/(n*96485), thk=m/rho/(a*100)*10000, L=function(x){return '\u2066'+x+'\u2069'};
  out.innerHTML='<b>'+(en?'Deposited mass:':'מסה מושקעת:')+'</b> '+L(m.toFixed(2)+' g')+'<br><b>'+(en?'Average thickness:':'עובי ממוצע:')+'</b> '+L(thk.toFixed(1)+' µm')+'<br><b>'+(en?'Current density:':'צפיפות זרם:')+'</b> '+L((i/a).toFixed(2)+' A/dm²')+
    '<br><small style="color:var(--muted)">'+(en?'Assumes 100% current efficiency. In practice less is deposited, and in chrome far less. Edges and corners get more, recesses less.':'החישוב מניח נצילות זרם של \u2066100%\u2069. בפועל שוקעת פחות מתכת, ובכרום הרבה פחות. בפינות העובי גדול יותר, ובשקעים קטן יותר.')+'<br>'+L('M = '+M+', n = '+n+', ρ = '+rho+' g/cm³')+'</small>';
}
return {calcFaraday:calcFaraday,calcLoctite:calcLoctite,calcAdhesive:calcAdhesive};
});
cxReg('inserts',function(){
function calcInsDrill(){
  const vals=(document.getElementById('ins-size').value||'6,1.0,6.3').split(',');
  const d=parseFloat(vals[0]),pitch=parseFloat(vals[1]),sti=parseFloat(vals[2]);
  const mult=parseFloat(document.getElementById('ins-depth-mult').value)||1.5;
  const depth=(d*mult).toFixed(1);
  const std=(d-pitch).toFixed(2);
  document.getElementById('ins-result').innerHTML=
    '<b>M'+d+'×'+pitch+'</b><br>'+
    '🔩 <b>STI Drill:</b> <span style="color:var(--green);font-size:16px;font-weight:800">'+sti+'mm</span><br>'+
    '📏 <b>Standard Drill:</b> <span style="color:var(--muted)">'+std+'mm (not for STI!)</span><br>'+
    '📐 <b>Depth '+mult+'D:</b> <span style="color:var(--blue);font-weight:700">'+depth+'mm</span><br>'+
    '<small style="color:var(--muted)">STI Tap only! A Standard Tap will not fit</small>';
}
function calcRivetNut(){
  const vals=(document.getElementById('rn-size').value||'5,7.1').split(',');
  const size=parseInt(vals[0]),hole=parseFloat(vals[1]);
  const type=document.getElementById('rn-type').value;
  const thick=parseFloat(document.getElementById('rn-thick').value)||2.0;
  const grips={'3':[0,2],'4':[0,3],'5':[0,3.5],'6':[0,4],'8':[0,5],'10':[0,6],'12':[0,6.5]};
  const g=grips[size]||[0,4];
  const ok=thick>=g[0]&&thick<=g[1];
  const col=ok?'var(--green)':'var(--red)';
  document.getElementById('rn-result').innerHTML=
    (type==='hex'?'<b>Hole:</b> hex, sized per the manufacturer<br>':'<b>Hole Diameter:</b> <span style="color:var(--green);font-size:16px;font-weight:800">'+hole+'mm</span><br>')+
    '<b>Type:</b> '+type+'<br>'+
    '<b>Thickness '+thick+'mm:</b> <span style="color:'+col+';font-weight:700">'+(ok?'✅ In range ('+g[0]+'-'+g[1]+'mm)':'❌ Out of range!')+'</span><br>'+
    '<small style="color:var(--muted)">Check the Pull Force per the manufacturer</small>';
}
return {calcRivetNut:calcRivetNut,calcInsDrill:calcInsDrill};
});
cxReg('tol',function(){
function calcFit(){
  const nom=parseFloat(document.getElementById('ft-nom').value)||50;
  const ES=parseFloat(document.getElementById('ft-es').value)||0;
  const EI=parseFloat(document.getElementById('ft-ei').value)||0;
  const es=parseFloat(document.getElementById('ft-esh').value)||0;
  const ei=parseFloat(document.getElementById('ft-eih').value)||0;
  const holeMax=nom+ES/1000, holeMin=nom+EI/1000;
  const shaftMax=nom+es/1000, shaftMin=nom+ei/1000;
  const clearMax=holeMax-shaftMin, clearMin=holeMin-shaftMax;
  const isClearance = clearMin>=0;
  const isInterference = clearMax<=0;
  const fitType = isClearance?'Clearance':(isInterference?'Interference':'Transition');
  const fitColor = isClearance?'var(--green)':(isInterference?'var(--red)':'var(--blue)');
  document.getElementById('ft-result').innerHTML=
    `Hole: <b>⌀${holeMin.toFixed(3)} – ${holeMax.toFixed(3)}mm</b> · Shaft: <b>⌀${shaftMin.toFixed(3)} – ${shaftMax.toFixed(3)}mm</b><br>`+
    `Fit range: <b>${clearMin>=0?'+':''}${(clearMin*1000).toFixed(0)}μm to ${clearMax>=0?'+':''}${(clearMax*1000).toFixed(0)}μm</b><br>`+
    `Fit type: <b style="color:${fitColor}">${fitType}</b>`;
}
function calcStackup(){
  const vals=[1,2,3,4,5].map(i=>parseFloat(document.getElementById('su-'+i).value)||0).filter(v=>v!==0);
  if(!vals.length){document.getElementById('su-result').innerHTML='Enter at least one value';return;}
  const wc=vals.reduce((a,b)=>a+Math.abs(b),0);
  const rss=Math.sqrt(vals.reduce((a,b)=>a+b*b,0));
  const savings=((wc-rss)/wc*100);
  document.getElementById('su-result').innerHTML=
    `Links used: <b>${vals.length}</b><br>`+
    `Worst Case: <b style="color:var(--red)">±${wc.toFixed(3)}mm</b><br>`+
    `RSS (statistical): <b style="color:var(--green)">±${rss.toFixed(3)}mm</b><br>`+
    `Tolerance width savings: <b>${savings.toFixed(0)}%</b>`;
}
return {calcStackup:calcStackup,calcFit:calcFit};
});
