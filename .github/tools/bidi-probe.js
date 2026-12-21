/* Bidi and overflow probe for a page, run inside the page in a browser (for example with the anatomy skill's drive.mjs at 540 px).
   It opens every tab, then returns JSON: rev = number runs that show reversed inside Hebrew text (measured with the position
   of their first and last character), ovf = text that is cut or sticks out of its card, sw = page width / window width.
   A clean page returns rev [] and ovf []. */
(function(){
  // show every tab/section so hidden content is measured too
  document.querySelectorAll('[class*="sec"],[id*="-sec"],[role="tabpanel"],.tab-content,.tab-pane').forEach(function(s){s.style.display='block';s.hidden=false;});
  document.querySelectorAll('[hidden]').forEach(function(s){ if(!s.closest('#mh-a11y-root,#mh-menu-panel,#gs-hint')) s.hidden=false; });
  document.querySelectorAll('details').forEach(function(d){d.open=true});
  var out={rev:[],ovf:[]}, seen={};
  var RE=/[0-9][0-9.,]*\s?(?:[-–~×x]\s?[0-9][0-9.,]*)+(?:\s?[A-Za-zµμ°%²³\/·]+[0-9²³]?)?|[0-9][0-9.,]*\s?(?:MPa|GPa|mm|μm|µm|bar|kN|Nm|°C|HRC|HB|HV|kW|m\/min|mm\/rev|mm²|N\/mm²|cSt|l\/min|L\/min|psi|rpm)/g;
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
  var n;
  function rect(node,a,b){var r=document.createRange();r.setStart(node,a);r.setEnd(node,b);var rs=r.getClientRects();return rs.length?rs[0]:null;}
  while((n=w.nextNode())){
    var p=n.parentElement; if(!p||p.closest('script,style,svg,#mh-a11y-root,#mh-menu-panel,select,option,textarea,input')) continue;
    if(getComputedStyle(p).direction!=='rtl') continue;
    var t=n.nodeValue, m; RE.lastIndex=0;
    while((m=RE.exec(t))){
      var mt=m[0].replace(/[\s.,\/·]+$/,''); if(/, |\s\/\s|×/.test(mt)) continue; var s=m.index,e=s+mt.length; if(mt.length<3) continue;
      var a=rect(n,s,s+1), b=rect(n,e-1,e); if(!a||!b||!a.width||!b.width) continue;
      if(Math.abs(a.top-b.top)<3 && a.left>b.left+1){ var k=m[0]+'|'+t.slice(Math.max(0,s-25),e+15); if(!seen[k]){seen[k]=1; out.rev.push(mt+'  ⟨'+t.slice(Math.max(0,s-25),e+15).replace(/\s+/g,' ')+'⟩');} }
    }
  }
  // text that sticks out of its card, or is cut by overflow:hidden
  document.querySelectorAll('.card,.machine-card,.mc,.spec-row,td,th,.xrow,.res').forEach(function(c){
    if(c.offsetParent===null) return;
    var cr=c.getBoundingClientRect(); if(!cr.width) return;
    var cs=getComputedStyle(c);
    if((cs.overflowX==='hidden'||cs.textOverflow==='ellipsis') && c.scrollWidth>c.clientWidth+2 && !c.querySelector('table')) out.ovf.push('CUT '+c.className+': '+c.textContent.trim().replace(/\s+/g,' ').slice(0,70));
  });
  document.querySelectorAll('.card').forEach(function(c){
    if(c.offsetParent===null) return; var cr=c.getBoundingClientRect();
    c.querySelectorAll('*').forEach(function(el){
      if(el.closest('table,svg,pre,code,.dg,[style*="overflow"]')) return;
      if(!el.childNodes.length) return;
      var hasText=[].some.call(el.childNodes,function(x){return x.nodeType===3&&x.nodeValue.trim()});
      if(!hasText) return;
      var r=el.getBoundingClientRect(); if(!r.width) return;
      if(r.right>cr.right+2||r.left<cr.left-2){ var k='O'+el.textContent.slice(0,40); if(!seen[k]){seen[k]=1; out.ovf.push('OUT '+el.tagName+'.'+el.className+' ['+Math.round(r.left-cr.left)+','+Math.round(r.right-cr.right)+']: '+el.textContent.trim().replace(/\s+/g,' ').slice(0,70));}}
    });
  });
  out.sw=document.documentElement.scrollWidth+'/'+innerWidth;
  return JSON.stringify(out);
})()
