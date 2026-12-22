/* METAL HUB — top search for the English sub-pages (mirror of the Hebrew inline search) */
(function(){
  var inp=document.getElementById('gsearch'), ov=document.getElementById('soverlay');
  if(!inp||!ov) return;
  var st=document.createElement('style');
  st.textContent='#soverlay{display:none;position:fixed;top:52px;left:0;right:0;bottom:0;background:rgba(13,17,23,.97);z-index:90;padding:20px;overflow-y:auto}'+
    '#soverlay.active{display:block}'+
    '.sri{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:8px}'+
    '.sri:hover{border-color:var(--blue)}';
  document.head.appendChild(st);

  var PAGE_FOR_TAB={mfgtech:'mfgtech.html',materials:'materials.html',coatings:'coatings.html',heat:'heat.html',gdt:'gdt.html',inspection:'inspection.html',pricing:'pricing.html',tol:'tol.html',surface:'surface.html',threads:'threads.html',welding:'welding.html',machining:'machining.html',fasteners:'fasteners.html',inserts:'inserts.html',standards:'standards.html',bearings:'bearings.html',gears:'gears.html',seals:'seals.html',springs:'springs.html',corrosion:'corrosion.html',hydraulics:'hydraulics.html',stress:'stress.html',fmea:'fmea.html',changes:'changes.html',chem:'chem.html',dfm:'dfm.html',pressure:'pressure.html',calc:'calc.html',glossary:'glossary.html'};
  var SEARCH_INDEX=[];
  fetch('/en/search-index.json?v=31').then(function(r){return r.json();}).then(function(d){SEARCH_INDEX=d;if(inp.value.trim()) run();}).catch(function(e){console.error('search index load failed',e);});
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

  function run(){
    var q=inp.value.trim().toLowerCase();
    if(!q){ov.classList.remove('active');return;}
    ov.classList.add('active');
    var results=SEARCH_INDEX.filter(function(item){
      var full=(item.he+' '+(item.en||'')+' '+(item.def||'')+' '+(item.cat||'')).toLowerCase();
      return full.indexOf(q)>=0;
    }).slice(0,40);
    if(!results.length){
      ov.innerHTML='<div style="color:var(--muted);text-align:center;padding:40px;font-size:15px">No results found for "<b style="color:var(--text)">'+esc(inp.value)+'</b>"<br><span style="font-size:12px">Try a different term</span></div>';
      return;
    }
    ov.innerHTML='<div style="margin-bottom:12px;font-size:12px;color:var(--muted)">Found '+results.length+' results for "<b style="color:var(--text)">'+esc(inp.value)+'</b>" — click a result to navigate</div>'+
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px">'+
      results.map(function(r){
        var href='/en/'+(PAGE_FOR_TAB[r.tab]||'');
        if(r.matId) href+='#mat='+r.matId;
        else if(r.tab==='glossary') href+='#term='+encodeURIComponent(r.he);
        else if(r.sub) href+='#sub='+encodeURIComponent(r.sub);
        return '<a class="sri" style="display:block;text-decoration:none;color:inherit" href="'+href+'">'+
          '<div style="display:flex;align-items:center;gap:6px;margin-bottom:3px">'+
          '<span style="font-size:15px">'+r.icon+'</span>'+
          '<span style="font-size:10px;color:var(--blue)">'+r.cat+'</span></div>'+
          '<div style="font-weight:700;font-size:13px">'+r.he+'</div>'+
          (r.en?'<div style="font-size:11px;color:var(--muted)">'+r.en+'</div>':'')+
          '<div style="font-size:11px;color:var(--muted);margin-top:4px">'+(r.def||'').slice(0,100)+'</div>'+
          '</a>';
      }).join('')+'</div>';
  }
  inp.addEventListener('input',run);
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){ov.classList.remove('active');inp.value='';}
  });
})();
