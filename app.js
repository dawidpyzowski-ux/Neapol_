(function(){
const view=document.getElementById('view'), tabs=document.getElementById('dayTabs');
let gfSort='def', page='plan', dayIdx=0, foodCat=localStorage.getItem('foodCat')||'all', foodMode=localStorage.getItem('foodMode')||'hits', gfLvl='all', gfArea='all';
const maps=[];
const todayISO=new Date().toLocaleDateString('sv-SE');
const ti=DAYS.findIndex(d=>d.date===todayISO);
if(ti>=0) dayIdx=ti; else if(localStorage.getItem('dayIdx')) dayIdx=Math.min(+localStorage.getItem('dayIdx'),DAYS.length-1);

const enc=encodeURIComponent;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=v=>v==null?'':(v===0?'0 €':(Math.round(v*100)/100).toString().replace('.',',')+' €');
const gPlace=q=>`https://www.google.com/maps/search/?api=1&query=${enc(q)}`;
const gRoute=(q,mode)=>`https://www.google.com/maps/dir/?api=1&destination=${enc(q)}&travelmode=${mode}`;
const aPlace=q=>`https://maps.apple.com/?q=${enc(q)}`;
const modeOf=it=>it.cat==='Transport'?'transit':'walking';
const LVL={"100":"100% bez glutenu","ded":"Osobny piec / kuchnia GF","opt":"Opcje GF – z ostrożnością"};
const AREA={all:"Wszędzie",centrum:"Centro Storico",toledo:"Toledo / Plebiscito",lungomare:"Lungomare",vomero:"Vomero",chiaia:"Chiaia / Posillipo",pompeje:"Pompeje",paestum:"Paestum",salerno:"Salerno",napoli:"Neapol – poza centrum",region:"Kampania (poza trasą)"};
const LISTS={naples:"Naples",restaurants:"Restaurants",bakeries:"Bakeries",dedicated:"Dedicated facilities"};
function stars(v,ch){ if(v==null) return '—'; const f=Math.floor(v), h=(v-f)>=0.5; return ch.repeat(f)+(h?'½':''); }
function fmHTML(g){
  const f=g.fm; if(!f) return '';
  const v=x=>x==null?'—':x;
  const ranks=f.lists?Object.entries(f.lists).map(([l,r])=>typeof r==='number'?`${LISTS[l]||l} #${r}`:(LISTS[l]||l)).join(' · '):'';
  return `<div class="fmbox"><div class="fmhd">Find Me Gluten Free ${f.url?`<a href="${f.url}" target="_blank">profil ›</a>`:''}</div>
   <div class="fmgrid">
    <div><b>${f.stars!=null?f.stars.toFixed(1):'—'}</b><span>⭐ średnia</span></div>
    <div><b>${v(f.r)}</b><span>opinii</span></div>
    <div><b>${f.hearts!=null?f.hearts.toFixed(1):'—'}</b><span>❤️ bezpiecz.</span></div>
    <div><b>${f.s||'—'}</b><span>ocen bezp.</span></div>
   </div>
   <div class="fmrow"><span class="tag ${f.ded?'lvl-100':''}">${f.ded?'✅ Dedicated GF':'Nie dedicated'}</span>
    ${f.menu?`<span class="tag">${f.menu==='GF Menu'?'📋 Menu GF':'Brak menu GF'}</span>`:''}
    ${f.price?`<span class="tag">${esc(f.price)}</span>`:''}${f.cat?`<span class="tag">${esc(f.cat)}</span>`:''}</div>
   ${f.hlabel?`<div class="fmrow">❤️ ${esc(f.hlabel)}</div>`:''}
   ${f.items&&f.items.length?`<div class="fmrow"><b>Pozycje GF:</b> ${esc(f.items.join(', '))}</div>`:''}
   ${f.feat&&f.feat.length?`<div class="fmrow"><b>Zabezpieczenia:</b> ${esc(f.feat.join(', '))}</div>`:''}
   ${f.snip?`<div class="fmrow quote">💬 „${esc(f.snip)}”</div>`:''}
   ${ranks?`<div class="fmrow small">Listy FMGF: ${esc(ranks)}</div>`:''}
   ${f.bakeryMention?`<div class="fmrow small">Na liście piekarni, bo „bakery” pada w komentarzach</div>`:''}
   ${f.ded&&f.hearts==null?`<div class="fmrow small">Dla lokali dedicated FMGF nie pokazuje serduszek</div>`:''}
   ${f.note?`<div class="fmrow small">ℹ️ ${esc(f.note)}</div>`:''}</div>`;
}
const store=(k,def)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||def}catch(e){return def}};

/* =========================================================
   GEOKODOWANIE brakujących adresów (na telefonie, raz, zapis w pamięci)
   ========================================================= */
const GEO_KEY='geo-v1';
const geoCache=store(GEO_KEY,{});
GF.forEach(g=>{ if(g.lat==null && geoCache[g.id]){ g.lat=geoCache[g.id][0]; g.lng=geoCache[g.id][1]; g.geoAuto=true; } });
let geoBusy=false, geoDone=0, geoFail=0;
const geoMissing=()=>GF.filter(g=>g.lat==null && !(geoCache[g.id]===0) && !(window.gmCache&&gmCache[g.id]&&gmCache[g.id].lat!=null));
function cleanAddr(g){
  let a=(g.a||'').replace(/\([^)]*\)/g,' ').replace(/\S+@\S+,?/g,' ').replace(/\b\d{1,2}°.*?E\b/g,' ').replace(/\s+/g,' ').trim();
  if(!/Ital/.test(a)) a+=', Italia';
  return a;
}
async function geocodeOne(q){
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  try{
    const r=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=it&accept-language=it&q='+enc(q),{headers:{'Accept':'application/json'}});
    if(r.ok){ const j=await r.json(); if(j[0]) return [+j[0].lat,+j[0].lon]; }
  }catch(e){}
  await sleep(300);
  try{
    const r=await fetch('https://photon.komoot.io/api/?limit=1&lat=40.85&lon=14.26&q='+enc(q));
    if(r.ok){ const j=await r.json(); const f=j.features&&j.features[0]; if(f) return [f.geometry.coordinates[1],f.geometry.coordinates[0]]; }
  }catch(e){}
  return null;
}
async function runGeocoder(){
  if(geoBusy||!navigator.onLine) return; geoBusy=true;
  const list=geoMissing();
  for(const g of list){
    let c=await geocodeOne(cleanAddr(g));
    if(!c && g.q) c=await geocodeOne(g.q.replace(/\([^)]*\)/g,' '));
    // odrzuć wyniki spoza Kampanii (ochrona przed błędnym trafieniem)
    if(c && (c[0]<40.0||c[0]>41.5||c[1]<13.7||c[1]>15.8)) c=null;
    if(c){ g.lat=c[0]; g.lng=c[1]; g.geoAuto=true; geoCache[g.id]=c; geoDone++; }
    else { geoFail++; }
    localStorage.setItem(GEO_KEY,JSON.stringify(geoCache));
    updateGeoStatus();
    if(page==='gf' && (geoDone%8===0)) refreshGfMap();
    await new Promise(r=>setTimeout(r,1100)); // limit Nominatim: 1 zapytanie / s
  }
  geoBusy=false; updateGeoStatus(); if(page==='gf') refreshGfMap();
}
function updateGeoStatus(){
  const el=document.getElementById('geostatus'); if(!el) return;
  const left=GF.filter(g=>g.lat==null).length;
  el.style.display=left||geoBusy?'block':'none';
  el.innerHTML=geoBusy?`📍 Ustalanie lokalizacji z adresów… pozostało ${left} (jednorazowo, wynik zapisuje się w telefonie)`:(left?`📍 ${left} lokali bez lokalizacji – <a href="#" id="georetry">spróbuj ponownie</a>`:'');
  const b=document.getElementById('georetry'); if(b) b.onclick=e=>{e.preventDefault(); runGeocoder();};
}
let refreshGfMap=()=>{};

/* =========================================================
   GOOGLE MAPS – średnia ocena i liczba ocen (Places API, klucz użytkownika)
   ========================================================= */
const GM_KEY='gm-v1';
const gmCache=store(GM_KEY,{}); window.gmCache=gmCache;
let gmBusy=false, gmErr='';
function gmApplyCoords(){ GF.forEach(g=>{ const c=gmCache[g.id]; if(c&&c.lat!=null&&(g.lat==null||g.geoAuto)){ g.lat=c.lat; g.lng=c.lng; g.geoAuto=false; g.geoGoogle=true; } }); }
gmApplyCoords();
function gmLoad(key){
  if(window.google&&google.maps&&google.maps.importLibrary) return Promise.resolve();
  return new Promise((res,rej)=>{ const s=document.createElement('script');
    s.src='https://maps.googleapis.com/maps/api/js?key='+enc(key)+'&v=weekly&loading=async&language=it&callback=__gmReady';
    window.__gmReady=()=>res(); window.gm_authFailure=()=>{gmErr='Google odrzucił klucz API (sprawdź klucz, ograniczenia i włączone „Places API (New)”).'; rej(new Error('auth'));};
    s.onerror=()=>rej(new Error('load')); document.head.appendChild(s); });
}
async function gmFetchAll(force){
  const key=localStorage.getItem('gmApiKey'); if(!key){ gmErr='Najpierw wpisz klucz Google API (zakładka Więcej).'; gmStatus(); return; }
  if(gmBusy) return; gmBusy=true; gmErr=''; gmStatus();
  try{
    await gmLoad(key);
    const {Place}=await google.maps.importLibrary('places');
    const todo=GF.filter(g=>force||!gmCache[g.id]);
    for(const g of todo){
      try{
        const {places}=await Place.searchByText({textQuery:g.q||(g.n+', '+g.a),fields:['displayName','rating','userRatingCount','googleMapsURI','location','businessStatus'],
          locationBias:{lat:g.lat||40.85,lng:g.lng||14.25},maxResultCount:1,language:'it',region:'it'});
        const p=places&&places[0];
        gmCache[g.id]=p?{rating:p.rating??null,count:p.userRatingCount??0,uri:p.googleMapsURI||null,name:p.displayName||'',status:p.businessStatus||'',lat:p.location?p.location.lat():null,lng:p.location?p.location.lng():null,ts:Date.now()}:{none:true,ts:Date.now()};
      }catch(e){ gmCache[g.id]={err:true,ts:Date.now()}; if(String(e).match(/REQUEST_DENIED|API key|billing/i)){ gmErr='Błąd Google: '+String(e.message||e).slice(0,140); break; } }
      localStorage.setItem(GM_KEY,JSON.stringify(gmCache)); gmStatus();
      await new Promise(r=>setTimeout(r,150));
    }
  }catch(e){ if(!gmErr) gmErr='Nie udało się połączyć z Google Maps ('+String(e.message||e).slice(0,80)+').'; }
  gmBusy=false; gmApplyCoords(); gmStatus(); if(page==='gf') render();
}
function gmStatus(){
  const done=GF.filter(g=>gmCache[g.id]&&gmCache[g.id].rating!=null).length;
  document.querySelectorAll('.gmstatus').forEach(el=>{
    el.innerHTML=gmBusy?`⏳ Pobieranie ocen Google… ${Object.keys(gmCache).length}/${GF.length}`:(gmErr?`⚠️ ${esc(gmErr)}`:(done?`✅ Oceny Google: ${done}/${GF.length} lokali`:`Brak ocen Google – wpisz klucz API w zakładce „Więcej”.`)); });
}
function gmHTML(g){
  const c=gmCache[g.id];
  if(!c) return `<div class="gmbox muted">Google Maps: brak danych (pobierz w zakładce „Więcej”)</div>`;
  if(c.none||c.err) return `<div class="gmbox muted">Google Maps: nie znaleziono lokalu</div>`;
  const closed=c.status==='CLOSED_PERMANENTLY'?' · <b style="color:#B00020">ZAMKNIĘTY NA STAŁE</b>':(c.status==='CLOSED_TEMPORARILY'?' · <b style="color:#B00020">tymczasowo zamknięty</b>':'');
  return `<div class="gmbox"><b>Google Maps</b> <span class="gmst">${c.rating!=null?'★ '+c.rating.toFixed(1):'—'}</span> · ${c.count||0} ocen${closed}${c.uri?` · <a href="${c.uri}" target="_blank">karta ›</a>`:''}${c.name&&c.name.toLowerCase().slice(0,6)!==g.n.toLowerCase().slice(0,6)?`<div class="small">dopasowano: „${esc(c.name)}” – sprawdź</div>`:''}</div>`;
}

/* =========================================================
   MAPY – ładowanie biblioteki z zapasem (lokalnie → CDN)
   ========================================================= */
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=()=>res();s.onerror=()=>rej(new Error(src));document.head.appendChild(s);setTimeout(()=>rej(new Error('timeout '+src)),8000);});}
function loadCss(href){const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.appendChild(l);}
const leafletReady=(async()=>{
  if(window.L&&window.L.map) return true;
  const cdns=[['https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js','https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css'],
              ['https://unpkg.com/leaflet@1.9.4/dist/leaflet.js','https://unpkg.com/leaflet@1.9.4/dist/leaflet.css']];
  for(const [js,css] of cdns){ try{ loadCss(css); await loadScript(js); if(window.L&&window.L.map) return true; }catch(e){} }
  throw new Error('Leaflet niedostępny');
})();

// Podkłady bez klucza API (CARTO wymaga teraz klucza – usunięte)
const TILES=[
  {url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',opt:{maxZoom:19,attribution:'© OpenStreetMap'}},
  {url:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',opt:{maxZoom:19,attribution:'© Esri, OpenStreetMap'}}
];
function destroyMaps(){ while(maps.length){const m=maps.pop(); try{m._ro&&m._ro.disconnect(); clearInterval(m._iv); m.remove();}catch(e){}} }
function mapHTML(id,big){return `<div class="mapwrap ${big?'big':''}" id="${id}wrap"><div class="map" id="${id}"></div><div class="maperr">⏳ Ładowanie mapy…</div><button class="mapbtn" data-refresh>⟳ Odśwież</button></div>`;}
function showErr(wrap,msg,small){const e=wrap&&wrap.querySelector('.maperr'); if(e){e.style.display='flex'; e.classList.toggle('small',!!small); e.innerHTML=msg;}}
function hideErr(wrap){const e=wrap&&wrap.querySelector('.maperr'); if(e) e.style.display='none';}

function makeMap(id,points,opts){
  const el=document.getElementById(id); if(!el) return;
  const wrap=el.parentElement;
  showErr(wrap,'⏳ Ładowanie mapy…');
  leafletReady.then(()=>{
    if(!el.isConnected) return;   // użytkownik zmienił zakładkę
    const L=window.L;
    hideErr(wrap);
    const m=L.map(el,{zoomControl:!!opts.interactive,attributionControl:true,tap:true});
    let ti=0, layer=null, loaded=0, errors=0;
    const setLayer=i=>{
      if(layer) m.removeLayer(layer);
      layer=L.tileLayer(TILES[i].url,Object.assign({keepBuffer:2},TILES[i].opt));
      loaded=0; errors=0;
      layer.on('tileload',()=>{loaded++; hideErr(wrap);});
      layer.on('tileerror',()=>{errors++; if(errors>=4&&loaded===0){ if(ti<TILES.length-1){ti++;setLayer(ti);} else showErr(wrap,'Brak podkładu mapy (internet?) – pinezki działają, „⟳ Odśwież” ponawia.',true); }});
      layer.addTo(m);
    };
    setLayer(0);
    const pts=[];
    points.forEach(p=>{ if(p.lat==null) return; pts.push([p.lat,p.lng]); L.marker([p.lat,p.lng],{icon:L.divIcon({className:'',html:`<div class="pin ${p.cls}">${p.label}</div>`,iconSize:[26,26],iconAnchor:[13,13],popupAnchor:[0,-12]})}).addTo(m).bindPopup(p.popup); });
    if(opts.line&&pts.length>1) L.polyline(pts,{color:'#1F3864',weight:2,opacity:.5,dashArray:'4 6'}).addTo(m);
    const fp=opts.fitPts&&opts.fitPts.length>1?opts.fitPts:pts;
    const fit=()=>{ try{ m.invalidateSize({pan:false}); if(fp.length>1) m.fitBounds(L.latLngBounds(fp).pad(0.15),{maxZoom:16,animate:false}); else if(fp.length) m.setView(fp[0],15); else m.setView([HOME.lat,HOME.lng],14);}catch(e){} };
    m._fit=fit; fit();
    requestAnimationFrame(()=>requestAnimationFrame(fit));
    setTimeout(fit,300); setTimeout(fit,1000);
    if('ResizeObserver' in window){ const ro=new ResizeObserver(()=>{try{m.invalidateSize({pan:false});}catch(e){}}); ro.observe(el); m._ro=ro; }
    // bezpiecznik: jeśli po 4 s nie ma żadnego kafelka – podpowiedź
    setTimeout(()=>{ if(el.isConnected && loaded===0 && errors===0){ layer.redraw(); fit(); } },4000);
    maps.push(m);
  }).catch(()=>{
    showErr(wrap,'Mapa niedostępna – nie udało się wczytać biblioteki map.<br>Sprawdź internet i naciśnij „⟳ Odśwież”.<br>Przyciski „📍 Miejsce” działają.');
  });
}
function refreshMaps(){ maps.forEach(m=>{ m._fit&&m._fit(); m.eachLayer(l=>l.redraw&&l.redraw()); }); }
function bindRefresh(){ view.querySelectorAll('[data-refresh]').forEach(b=>b.onclick=()=>{ if(!maps.length) render(); else refreshMaps(); }); }
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) setTimeout(refreshMaps,250); });
window.addEventListener('pageshow',()=>setTimeout(refreshMaps,250));
window.addEventListener('orientationchange',()=>setTimeout(()=>{sizeBig();refreshMaps();},400));
window.addEventListener('resize',()=>sizeBig());

function dayPoints(day){
  const pts=[{lat:HOME.lat,lng:HOME.lng,label:'🏠',cls:'home',popup:`<b>${esc(HOME.name)}</b><br><a href="${gPlace(HOME.q)}" target="_blank">📍 Otwórz miejsce</a>`}];
  day.items.forEach((it,k)=>pts.push({lat:it.lat,lng:it.lng,label:k+1,cls:'c-'+it.cat,popup:`<b>${k+1}. ${esc(it.title)}</b><br>${esc(it.from)}–${esc(it.to)}<br>${esc(it.place)}<br><a href="${gPlace(it.q||it.place)}" target="_blank">📍 Miejsce</a> · <a href="${gRoute(it.q||it.place,modeOf(it))}" target="_blank">🧭 Trasa</a>`}));
  return pts;
}

/* ---------- Nawigacja ---------- */
function renderTabs(){
  const show=page==='plan'||page==='map';
  tabs.style.display=show?'flex':'none';
  tabs.innerHTML=DAYS.map((d,i)=>`<button class="${i===dayIdx?'active':''} ${d.date===todayISO?'today':''}" data-i="${i}"><b>${d.short}</b>${d.label.split(' ')[1]}</button>`).join('');
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{dayIdx=+b.dataset.i;localStorage.setItem('dayIdx',dayIdx);render();});
  const a=tabs.querySelector('.active'); if(a&&show) a.scrollIntoView({inline:'center',block:'nearest'});
}
const nowMin=()=>{const n=new Date();return n.getHours()*60+n.getMinutes();};
const toMin=t=>{const m=/(\d\d):(\d\d)/.exec(t);return m?(+m[1])*60+(+m[2]):null;};

/* ---------- PLAN ---------- */
function guideHTML(d){
  const g=d.guide; if(!g) return '';
  const open=localStorage.getItem('guideOpen')==='1';
  return `<details class="box guide" id="guideBox" ${open?'open':''}><summary>📖 Przewodnik dnia – co nas czeka</summary><div class="inner">
   <div class="chips"><div class="chip">👣 <b>Kroki:</b> ${esc(g.steps)} <span style="color:#888">(szacunek)</span></div><div class="chip">🧥 <b>Ubiór:</b> ${esc(g.wear)}</div></div>
   ${g.sections.map(([h,t])=>h.startsWith('🌾')?`<div class="gfsec"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`:`<h3>${esc(h)}</h3><p>${esc(t)}</p>`).join('')}
  </div></details>`;
}
function renderPlan(){
  const d=DAYS[dayIdx], total=d.items.reduce((s,i)=>s+(i.price||0),0), isToday=d.date===todayISO, nm=nowMin();
  view.className='';
  view.innerHTML=`<h1>${esc(d.label)} – ${esc(d.title)}</h1>
   <div class="cost">Koszt dnia ok. ${fmt(total)} / os. · ${fmt(total*2)} za 2 os.</div>
   ${guideHTML(d)}
   <div class="info i-walk"><b>🚶 Wyjście z noclegu</b>${esc(d.walk)}</div>
   <div class="info i-ac"><b>🎟 Artecard dziś</b>${esc(d.artecard)}</div>
   <details class="box"><summary>📌 Pamiętaj i ☁ pogoda</summary><div class="inner">
     <div class="info i-rem"><b>📌 Pamiętaj</b>${esc(d.remember)}</div>
     <div class="info i-wx"><b>☁ Pogoda</b>${esc(d.weather)}</div></div></details>
   ${mapHTML('minimap',false)}
   ${d.items.map((it,k)=>{
     const f=toMin(it.from),t=toMin(it.to);
     const now=isToday&&f!=null&&t!=null&&nm>=f&&nm<(t<f?t+1440:t);
     const q=it.q||it.place;
     return `<div class="item ${now?'now':''}">
      <div class="num c-${it.cat}">${k+1}</div>
      <div class="body">
       <div class="time">${esc(it.from)} – ${esc(it.to)} · ${esc(it.cat)}${now?' · 🔴 TERAZ':''}</div>
       <div class="title">${esc(it.title)}</div>
       <div class="place">📍 ${esc(it.place)}</div>
       <div class="tags">
        ${it.price!=null?`<span class="tag">💶 ${fmt(it.price)} / os.</span>`:''}
        ${it.acText?`<span class="tag ac-${it.ac}">🎟 ${esc(it.acText)}</span>`:''}
        ${it.res&&/^(TAK|NIE kupuj|Zalecana|Bilet)/.test(it.res)?`<span class="tag res">${esc(it.res)}</span>`:''}
        ${it.rating?`<span class="tag">⭐ ${esc(it.rating)}</span>`:''}
       </div>
       ${it.how&&it.how!=='–'?`<div class="how">${esc(it.how)}</div>`:''}
       ${it.notes?`<div class="notes">ℹ️ ${esc(it.notes)}</div>`:''}
       ${it.gf?`<div class="gfline">🌾 Dla żony: ${esc(it.gf)} · <a href="${gPlace(it.gfq||it.gf)}" target="_blank">mapa ›</a></div>`:''}
       ${it.desc?`<button class="more">▸ Dlaczego warto</button><div class="desc">${esc(it.desc)}</div>`:''}
       <div class="btns">
        <a class="btn" target="_blank" href="${gPlace(q)}">📍 Miejsce</a>
        <a class="btn" target="_blank" href="${gRoute(q,modeOf(it))}">🧭 Trasa</a>
        <a class="btn alt" target="_blank" href="${aPlace(q)}">Apple Maps</a>
        ${it.link?`<a class="btn alt" target="_blank" href="${it.link}">🎟 Bilety / info</a>`:''}
       </div></div></div>`;}).join('')}`;
  view.querySelectorAll('.more').forEach(b=>b.onclick=()=>{const it=b.closest('.item');it.classList.toggle('open');b.textContent=(it.classList.contains('open')?'▾':'▸')+' Dlaczego warto';});
  const gb=document.getElementById('guideBox'); if(gb) gb.addEventListener('toggle',()=>localStorage.setItem('guideOpen',gb.open?'1':'0'));
  makeMap('minimap',dayPoints(d),{interactive:false,line:true});
  bindRefresh();
  const n=view.querySelector('.item.now'); if(n) setTimeout(()=>n.scrollIntoView({block:'center'}),300);
}
function sizeBig(){ const w=document.getElementById('bigmapwrap'); if(w) w.style.top=document.getElementById('top').getBoundingClientRect().bottom+'px'; }
function renderMap(){
  view.className='mapmode';
  view.innerHTML=mapHTML('bigmap',true);
  sizeBig();
  makeMap('bigmap',dayPoints(DAYS[dayIdx]),{interactive:true,line:true});
  bindRefresh();
}

/* ---------- BEZ GLUTENU ---------- */
function renderGF(){
  view.className='';
  const st=store('gfdone',{});
  let list=GF.filter(g=>(gfLvl==='all'||(gfLvl==='fmded'?(g.fm&&g.fm.ded):g.lvl===gfLvl))&&(gfArea==='all'||g.area===gfArea));
  const F=g=>g.fm||{};
  const G=g=>gmCache[g.id]||{};
  if(gfSort==='google') list=list.slice().sort((a,b)=>(G(b).rating||0)-(G(a).rating||0)||((G(b).count||0)-(G(a).count||0)));
  if(gfSort==='gcount') list=list.slice().sort((a,b)=>(G(b).count||0)-(G(a).count||0));
  if(gfSort==='rev') list=list.slice().sort((a,b)=>(F(b).r||0)-(F(a).r||0));
  if(gfSort==='safe') list=list.slice().sort((a,b)=>((F(b).ded?6:F(b).hearts||0)-(F(a).ded?6:F(a).hearts||0))||((F(b).s||0)-(F(a).s||0)));
  if(gfSort==='stars') list=list.slice().sort((a,b)=>(F(b).stars||0)-(F(a).stars||0)||((F(b).r||0)-(F(a).r||0)));
  const areas=['all',...['centrum','toledo','lungomare','vomero','chiaia','napoli','pompeje','paestum','salerno','region'].filter(a=>GF.some(g=>g.area===a))];
  const sorts=[['def','Polecane'],['safe','❤️ Bezpieczeństwo'],['google','G ★ Google'],['gcount','G Liczba ocen'],['rev','FMGF opinie'],['stars','FMGF ⭐']];
  view.innerHTML=`<h1>🌾 Bez glutenu – dla żony</h1>
   <div class="cost">${GF.length} miejsc · ${GF.filter(g=>g.lvl==='100').length}× 100% GF · ${GF.filter(g=>g.lvl==='ded').length}× osobny piec / kuchnia · ${GF.filter(g=>g.fm).length} z danymi FMGF</div>
   <details class="box"><summary>Jak powstała lista i jak zamawiać</summary><div class="inner">${GF_INTRO.map(t=>`<p class="d" style="margin:0 0 8px">${esc(t)}</p>`).join('')}</div></details>
   <div class="cats">${[['all','Wszystkie'],['100','100% GF'],['ded','Osobny piec'],['opt','Opcje GF'],['fmded','FMGF dedicated']].map(([k,n])=>`<button data-l="${k}" class="${gfLvl===k?'active':''}">${n}</button>`).join('')}</div>
   <div class="cats">${areas.map(a=>`<button data-a="${a}" class="${gfArea===a?'active':''}">📍 ${esc(AREA[a]||a)}</button>`).join('')}</div>
   <div class="cats">${sorts.map(([k,n])=>`<button data-s="${k}" class="${gfSort===k?'active':''}">${n}</button>`).join('')}</div>
   <div class="cost">Pokazano: ${list.length} · na mapie: ${list.filter(g=>g.lat!=null).length}</div>
   <div class="info i-wx" id="geostatus" style="display:none"></div>
   <div class="info i-gf gmstatus"></div>
   ${mapHTML('gfmap',false)}
   ${list.length?'':'<div class="ac-row">Brak miejsc dla tego filtra.</div>'}
   ${list.map(g=>`<div class="gfcard ${st[g.id]?'done':''}">
     <div class="hd"><input type="checkbox" data-id="${g.id}" ${st[g.id]?'checked':''} aria-label="Byliśmy">
      <div style="flex:1;min-width:0"><div class="title">${esc(g.n)}</div><div class="place">${esc(g.t)} · 📍 ${esc(g.a)}</div>
      <div class="tags"><span class="tag lvl-${g.lvl}">${LVL[g.lvl]}</span>${g.new?'<span class="tag">🆕 z FMGF</span>':''}${g.when?`<span class="tag">🗓 ${esc(g.when)}</span>`:''}</div></div></div>
     <div class="d">${esc(g.d)}</div>
     ${gmHTML(g)}
     ${fmHTML(g)}
     <div class="meta">🕒 <b>Godziny:</b> ${esc(g.h)}${g.tel?`<br>📞 <b>Tel.:</b> <a href="tel:${g.tel.replace(/\s/g,'')}">${esc(g.tel)}</a>`:''}<br>🔎 <b>Źródła:</b> ${esc(g.src)}</div>
     ${g.warn?`<div class="warn">⚠️ ${esc(g.warn)}</div>`:''}
     ${g.lat==null?`<div class="notes">📍 Lokalizacja zostanie ustalona z adresu (wymaga internetu).</div>`:(g.geoAuto?`<div class="notes">📍 Pinezka ustalona automatycznie z adresu – może być przesunięta o kilkadziesiąt metrów.</div>`:'')}
     <div class="btns"><a class="btn g" target="_blank" href="${(gmCache[g.id]&&gmCache[g.id].uri)||gPlace(g.q)}">📍 Google Maps</a>${g.fm&&g.fm.url?`<a class="btn alt" target="_blank" href="${g.fm.url}">FMGF ›</a>`:''}<a class="btn" target="_blank" href="${gRoute(g.q,'walking')}">🧭 Trasa</a><a class="btn alt" target="_blank" href="${aPlace(g.q)}">Apple Maps</a></div>
    </div>`).join('')}
   <h2>⛔ Uwaga – NIE dla celiaka</h2>
   ${GF_AVOID.map(([n,t])=>`<div class="ac-row"><b>${esc(n)}</b><br><span class="d">${esc(t)}</span></div>`).join('')}
   <h2>💬 Praktyczne wskazówki</h2>
   <div class="ac-row"><ul class="tips">${GF_TIPS.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
   <div class="btns"><a class="btn alt" target="_blank" href="${LINKS.aic}">AIC – Associazione Italiana Celiachia</a></div></div>`;
  view.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{gfLvl=b.dataset.l;render();});
  view.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{gfArea=b.dataset.a;render();});
  view.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{gfSort=b.dataset.s;render();});
  view.querySelectorAll('.gfcard input').forEach(c=>c.onchange=()=>{ if(c.checked) st[c.dataset.id]=1; else delete st[c.dataset.id]; localStorage.setItem('gfdone',JSON.stringify(st)); c.closest('.gfcard').classList.toggle('done',c.checked); });
  const mkPts=()=>[{lat:HOME.lat,lng:HOME.lng,label:'🏠',cls:'home',popup:`<b>${esc(HOME.name)}</b>`}].concat(list.filter(g=>g.lat!=null).map(g=>{const f=g.fm||{};return {lat:g.lat,lng:g.lng,label:'🌾',cls:(g.lvl==='100'?'gf':(g.lvl==='ded'?'gfded':'gfopt'))+(g.geoAuto?' auto':''),
    popup:`<b>${esc(g.n)}</b><br>${esc(LVL[g.lvl])}${gmCache[g.id]&&gmCache[g.id].rating!=null?`<br>Google ★ ${gmCache[g.id].rating.toFixed(1)} (${gmCache[g.id].count})`:''}${f.stars!=null?`<br>⭐ ${f.stars.toFixed(1)} (${f.r})`:''}${f.hearts!=null?` · ❤️ ${f.hearts.toFixed(1)}`:''}${f.ded?' · ✅ dedicated':''}<br>${esc(g.a)}${g.geoAuto?'<br><i>lokalizacja ustalona z adresu (przybliżona)</i>':''}<br><a href="${gPlace(g.q)}" target="_blank">📍 Google Maps</a>${f.url?` · <a href="${f.url}" target="_blank">FMGF</a>`:''}`};}));
  const CITY=['centrum','toledo','lungomare','vomero','chiaia','napoli'];
  const fitFor=()=>gfArea==='all'?list.filter(g=>g.lat!=null&&CITY.includes(g.area)).map(g=>[g.lat,g.lng]).concat([[HOME.lat,HOME.lng]]):null;
  makeMap('gfmap',mkPts(),{interactive:true,line:false,fitPts:fitFor()});
  refreshGfMap=()=>{ if(page!=='gf'||!document.getElementById('gfmap')) return; destroyMaps(); const wrap=document.getElementById('gfmapwrap'); const fresh=document.createElement('div'); fresh.className='map'; fresh.id='gfmap'; wrap.replaceChild(fresh,document.getElementById('gfmap')); makeMap('gfmap',mkPts(),{interactive:true,line:false,fitPts:fitFor()}); const c=view.querySelector('.cost+.cost'); };
  bindRefresh();
  updateGeoStatus(); gmStatus();
  if(geoMissing().length) runGeocoder();
}

/* ---------- JEDZENIE: kultowe miejsca + smaki ---------- */
function renderFood(){
  view.className='';
  view.innerHTML=`<div class="seg"><button data-m="hits" class="${foodMode==='hits'?'active':''}">🏆 Kultowe miejsca</button><button data-m="taste" class="${foodMode==='taste'?'active':''}">✅ Do spróbowania</button></div><div id="foodBody"></div>`;
  view.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{foodMode=b.dataset.m;localStorage.setItem('foodMode',foodMode);render();});
  if(foodMode==='hits') renderHits(); else renderTaste();
}
function renderHits(){
  const box=document.getElementById('foodBody'), st=store('hitsdone',{});
  const cats=['Wszystkie',...new Set(HITS.map(h=>h.cat))];
  const sel=localStorage.getItem('hitCat')||'Wszystkie';
  const list=sel==='Wszystkie'?HITS:HITS.filter(h=>h.cat===sel);
  const done=HITS.filter(h=>st[h.id]).length;
  box.innerHTML=`<h1>🏆 Kultowe miejsca – dla Ciebie</h1>
   <div class="cost">Odwiedzone: <b>${done}</b> z ${HITS.length} · zielony znacznik = żona też zje bezpiecznie</div>
   <div class="info i-gf">Źródła: TasteAtlas („najbardziej ikoniczne” miejsca i liczba ocen), ranking 50 Top Pizza, Gambero Rosso, Tripadvisor, Napolike. Liczby ocen – orientacyjne, stan na 12.2026.</div>
   <div class="cats">${cats.map(c=>`<button data-c="${esc(c)}" class="${sel===c?'active':''}">${esc(c)}</button>`).join('')}</div>
   ${mapHTML('hitmap',false)}
   ${list.map(h=>`<div class="gfcard ${st[h.id]?'done':''}">
     <div class="hd"><input type="checkbox" data-id="${h.id}" ${st[h.id]?'checked':''} aria-label="Byłem">
      <div style="flex:1;min-width:0"><div class="title">${esc(h.n)}</div><div class="place">${esc(h.cat)}${h.since?` · od ${esc(h.since)}`:''} · 📍 ${esc(h.a)}</div>
      <div class="tags"><span class="tag">⭐ ${esc(h.score)}</span><span class="tag ${h.gfok?'gfok':'gfno'}">${h.gfok?'🌾 Żona też zje':'Tylko dla Ciebie'}</span></div></div></div>
     <div class="d">${esc(h.why)}</div>
     <div class="meta">🕒 <b>Godziny:</b> ${esc(h.h)}<br>💡 ${esc(h.tip)}</div>
     <div class="btns"><a class="btn" target="_blank" href="${gPlace(h.q)}">📍 Google Maps</a><a class="btn alt" target="_blank" href="${gRoute(h.q,'walking')}">🧭 Trasa</a><a class="btn alt" target="_blank" href="${aPlace(h.q)}">Apple Maps</a></div>
    </div>`).join('')}`;
  box.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{localStorage.setItem('hitCat',b.dataset.c);render();});
  box.querySelectorAll('.gfcard input').forEach(c=>c.onchange=()=>{ if(c.checked) st[c.dataset.id]=1; else delete st[c.dataset.id]; localStorage.setItem('hitsdone',JSON.stringify(st)); c.closest('.gfcard').classList.toggle('done',c.checked); });
  const pts=[{lat:HOME.lat,lng:HOME.lng,label:'🏠',cls:'home',popup:`<b>${esc(HOME.name)}</b>`}].concat(list.map(h=>({lat:h.lat,lng:h.lng,label:'★',cls:h.gfok?'gf':'hit',popup:`<b>${esc(h.n)}</b><br>${esc(h.cat)}<br><a href="${gPlace(h.q)}" target="_blank">📍 Google Maps</a>`})));
  makeMap('hitmap',pts,{interactive:true,line:false});
  bindRefresh();
}
function renderTaste(){
  const box=document.getElementById('foodBody'), st=store('food',{});
  const all=FOOD.flatMap(c=>c.items), done=all.filter(i=>st[i.id]).length;
  const cats=foodCat==='all'?FOOD:FOOD.filter(c=>c.id===foodCat);
  box.innerHTML=`<h1>Lokalne smaki</h1>
   <div class="cost">Spróbowane: <b>${done}</b> z ${all.length}</div>
   <div class="progress"><div style="width:${Math.round(done/all.length*100)}%"></div></div>
   <div class="info i-gf" style="margin-top:8px">🌾 Dla żony klasyki (pizza, sfogliatella, babà, fritto) tylko w wersji GF – patrz zakładka „Bez glutenu”.</div>
   <div class="cats"><button data-c="all" class="${foodCat==='all'?'active':''}">Wszystko</button>${FOOD.map(c=>{const n=c.items.filter(i=>st[i.id]).length;return `<button data-c="${c.id}" class="${foodCat===c.id?'active':''}">${c.icon} ${esc(c.name)} ${n}/${c.items.length}</button>`;}).join('')}</div>
   ${cats.map(c=>`<h2>${c.icon} ${esc(c.name)}</h2>`+c.items.map(i=>`
    <label class="food ${st[i.id]?'done':''}"><input type="checkbox" data-id="${i.id}" ${st[i.id]?'checked':''}>
     <div><div class="t">${esc(i.n)}</div><div class="d">${esc(i.d)}</div>
      <div class="w">📍 Gdzie: ${esc(i.w)} · <a href="${gPlace(i.q)}" target="_blank">mapa ›</a></div>
      ${st[i.id]?`<div class="when">Spróbowane ${esc(st[i.id])}</div>`:''}</div></label>`).join('')).join('')}`;
  box.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{foodCat=b.dataset.c;localStorage.setItem('foodCat',foodCat);render();});
  box.querySelectorAll('.food input').forEach(c=>c.onchange=()=>{
    if(c.checked){const n=new Date();st[c.dataset.id]=n.toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit'})+' '+n.toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'});}
    else delete st[c.dataset.id];
    localStorage.setItem('food',JSON.stringify(st)); const y=window.scrollY; render(); window.scrollTo(0,y);
  });
}

/* ---------- WIĘCEJ ---------- */
function renderMore(){
  view.className='';
  const st=store('todo',{});
  view.innerHTML=`<h1>Do zrobienia przed wyjazdem</h1>`+TODO.map(t=>`
   <label class="todo ${st[t.id]?'done':''}"><input type="checkbox" data-id="${t.id}" ${st[t.id]?'checked':''}>
    <div><div class="t">${esc(t.t)}</div><div class="d">${esc(t.d)}</div><a href="${t.l}" target="_blank">Otwórz ›</a></div></label>`).join('')+
   `<h1 style="margin-top:22px">🎟 Campania Artecard 3 giorni</h1>
   <div class="legend"><span class="tag ac-free">DARMOWE</span><span class="tag ac-discount">ZNIŻKA</span><span class="tag ac-transport">W cenie</span><span class="tag ac-out">Poza kartą</span></div>`+
   ARTECARD.map(r=>`<div class="ac-row"><b>${esc(r[0])}</b><br>${esc(r[1])}</div>`).join('')+
   `<div class="btns"><a class="btn" target="_blank" href="${LINKS.artecard}">Strona Artecard</a></div>
   <h1 style="margin-top:22px">⭐ Oceny z Google Maps</h1>
   <div class="ac-row"><div class="d">Aplikacja pobiera średnią ocenę i liczbę ocen z Google Maps dla każdego lokalu bezglutenowego (Places API). Potrzebny jest Twój klucz Google API – zapisuje się tylko w tym telefonie, nie trafia na GitHuba. Instrukcja w README.</div>
    <input id="gmkey" type="password" placeholder="Klucz Google API (AIza…)" value="${esc(localStorage.getItem('gmApiKey')||'')}" style="width:100%;margin-top:8px;padding:9px;border:1px solid #ccd;border-radius:9px;font-size:14px">
    <div class="btns"><button class="btn" id="gmsave">Zapisz i pobierz oceny</button><button class="btn alt" id="gmforce">Odśwież wszystkie</button><button class="btn alt" id="gmclear">Usuń klucz</button></div>
    <div class="info i-gf gmstatus" style="margin-top:8px"></div></div>
   <p class="d" style="margin-top:20px;color:#888">Wersja aplikacji: v9 · jeśli coś wygląda staro, zamknij i otwórz aplikację ponownie.</p>`;
  document.getElementById('gmsave').onclick=()=>{ const k=document.getElementById('gmkey').value.trim(); if(k){localStorage.setItem('gmApiKey',k); gmFetchAll(false);} };
  document.getElementById('gmforce').onclick=()=>gmFetchAll(true);
  document.getElementById('gmclear').onclick=()=>{ localStorage.removeItem('gmApiKey'); document.getElementById('gmkey').value=''; };
  gmStatus();
  view.querySelectorAll('.todo input').forEach(c=>c.onchange=()=>{st[c.dataset.id]=c.checked;localStorage.setItem('todo',JSON.stringify(st));c.closest('.todo').classList.toggle('done',c.checked);});
}

function render(){
  destroyMaps();
  renderTabs();
  ({plan:renderPlan,map:renderMap,gf:renderGF,food:renderFood,more:renderMore})[page]();
  document.querySelectorAll('.bottom button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
}
document.querySelectorAll('.bottom button').forEach(b=>b.onclick=()=>{page=b.dataset.page;render();window.scrollTo(0,0);});
render();
setTimeout(()=>{ if(geoMissing().length) runGeocoder(); },4000);
window.addEventListener('online',()=>runGeocoder());
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
