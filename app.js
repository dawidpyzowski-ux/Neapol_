(function(){
const view=document.getElementById('view'), tabs=document.getElementById('dayTabs');
let page='plan', dayIdx=0, foodCat=localStorage.getItem('foodCat')||'all', foodMode=localStorage.getItem('foodMode')||'hits', gfLvl='all', gfArea='all';
let mapMode=localStorage.getItem('mapMode')==='master'?'master':'day', masterSelected=null, masterGeo=null, masterGeoLoading=false, masterGeoError='';
let gfSort=localStorage.getItem('gfSort')||'default', gfRadius=localStorage.getItem('gfRadius')||'2';
let gfPlaceType=localStorage.getItem('gfPlaceType')||'all', gfFoodTag=localStorage.getItem('gfFoodTag')||'all';
let cafeMode=localStorage.getItem('cafeMode')||'guide', cafeArea=localStorage.getItem('cafeArea')||'all';
let moreMode=localStorage.getItem('moreMode')==='artecard'?'artecard':'all';
let pompeiiRouteId=localStorage.getItem('pompeiiRouteId')||'plan4';
let gfGeo=null, gfGeoLoading=false, gfGeoError='';
const maps=[];
const todayISO=new Date().toLocaleDateString('sv-SE');
const ti=DAYS.findIndex(d=>d.date===todayISO);
if(ti>=0) dayIdx=ti; else if(localStorage.getItem('dayIdx')) dayIdx=Math.min(+localStorage.getItem('dayIdx'),DAYS.length-1);

const enc=encodeURIComponent;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=v=>v==null?'':(v===0?'0 €':(Math.round(v*100)/100).toString().replace('.',',')+' €');
const gPlace=q=>`https://www.google.com/maps/search/?api=1&query=${enc(q)}`;
const gRoute=(q,mode)=>`https://www.google.com/maps/dir/?api=1&destination=${enc(q)}&travelmode=${mode}`;
const gRouteFrom=(from,to,mode)=>`https://www.google.com/maps/dir/?api=1&origin=${enc(from)}&destination=${enc(to)}&travelmode=${mode}`;
const aPlace=q=>`https://maps.apple.com/?q=${enc(q)}`;
const modeOf=it=>it.cat==='Transport'?'transit':'walking';
const LVL={"100":"100% bez glutenu","ded":"Osobny piec / kuchnia GF","opt":"Opcje GF – z ostrożnością"};
const AREA={all:"Wszędzie",centrum:"Centro Storico",toledo:"Toledo / Plebiscito",lungomare:"Lungomare",vomero:"Vomero",chiaia:"Chiaia / Posillipo",pompeje:"Pompeje",paestum:"Paestum",salerno:"Salerno",campania:"Kampania"};
const store=(k,def)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||def}catch(e){return def}};
const TT=window.NAPOLI_TRANSPORT||{meta:{},links:{},itemCards:{},sections:[]};
const GD=window.NAPOLI_GUIDES||{rows:[],positiveCount:0,checked:'',lookup:()=>({michelin:null,michelinStatus:'Niepotwierdzone',michelinUrl:'#',gaultStatus:'Brak danych',gaultUrl:'#'})};
const CD=window.NAPOLI_CAFES||{checked:'',ratingsNote:'',specialtyChecked:'',specialtyNote:'',areas:[],guide:[],specialty:[],homeCafes:[],nearby:[],salernoClosedTuesday:[]};
const plInt=n=>new Intl.NumberFormat('pl-PL').format(Number(n)||0);
function gmFor(g,all){
  const live=all&&all[g.id];
  if(live&&Number.isFinite(Number(live.rating))&&Number.isFinite(Number(live.count))) return live;
  if(Number.isFinite(Number(g.gmRating))&&Number.isFinite(Number(g.gmCount))) return {rating:Number(g.gmRating),count:Number(g.gmCount),uri:g.gmUrl,name:g.gmName,status:g.gmStatus,lat:g.lat,lng:g.lng};
  return null;
}
const gmHref=(g,r)=>r&&/^https?:\/\//i.test(r.uri||'')?r.uri:gPlace(g.q);
const gmClosed=r=>r&&r.status==='CLOSED_PERMANENTLY'?'⛔ Zamknięte na stałe':(r&&r.status==='CLOSED_TEMPORARILY'?'⏸ Tymczasowo zamknięte':'');
const oneDec=n=>Number(n).toLocaleString('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1});
function guideTagsHTML(name,address){
  const g=GD.lookup(name,address),m=g.michelin;
  const mic=m?`<a class="tag guide-tag michelin yes" target="_blank" rel="noopener" href="${esc(m.url)}" title="${esc(m.designation)}">${esc(m.label)}</a>`:`<span class="tag guide-tag michelin no" title="${esc(g.michelinStatus)}">MICHELIN – niepotwierdzone</span>`;
  const gm=`<a class="tag guide-tag gm" target="_blank" rel="noopener" href="${esc(g.gaultUrl)}" title="${esc(g.gaultStatus)}">G&M Italia – przewodnik od 01.2027</a>`;
  return mic+gm;
}
function guideAuditHTML(){
  const positives=GD.rows.filter(r=>r.michelin);
  const row=r=>`<tr><td><b>${esc(r.name)}</b><small>${esc(r.address)}</small></td><td>${esc(r.lists.join(', '))}</td><td class="${r.michelin?'confirmed':'unconfirmed'}">${r.michelin?`<a target="_blank" rel="noopener" href="${esc(r.michelinUrl)}">${esc(r.michelinStatus)}</a>`:esc(r.michelinStatus)}</td><td>${esc(r.gaultStatus)}</td><td><a target="_blank" rel="noopener" href="${esc(r.michelinUrl)}">Michelin</a> · <a target="_blank" rel="noopener" href="${esc(r.gaultUrl)}">Gault&amp;Millau</a></td></tr>`;
  return `<section class="guide-audit"><h1>🍽️ Michelin i Gault&amp;Millau Italia</h1>
   <div class="info i-gf"><b>Audyt list restauracji · ${esc(GD.checked)}</b>Sprawdzono 122 lokale „Bez glutenu”, ${HITS.length} „Kultowych miejsc” i TOP 20 Google. Potwierdzono ${positives.length} unikalnych lokali w bieżącym przewodniku Michelin. Brak plakietki lub status „niepotwierdzone” nie jest zgadywanym wynikiem negatywnym – oznacza, że w researchu nie znaleziono aktualnej karty lokalu. Gault&amp;Millau Italia nie opublikował jeszcze selekcji: pierwsza edycja jest zapowiedziana na styczeń 2027.</div>
   <div class="guide-legend"><span class="tag guide-tag michelin yes">MICHELIN – potwierdzone</span><span class="tag guide-tag michelin no">MICHELIN – niepotwierdzone</span><span class="tag guide-tag gm">G&amp;M – brak wydanej selekcji</span></div>
   <h2>Potwierdzone wpisy Michelin</h2><div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Lokal</th><th>Lista</th><th>Michelin</th><th>Gault&amp;Millau</th><th>Źródło</th></tr></thead><tbody>${positives.map(row).join('')}</tbody></table></div>
   <details class="box guide-full"><summary>Pełna tabela audytu – także wpisy niepotwierdzone (${GD.rows.length})</summary><div class="inner"><label class="field"><span>Filtruj tabelę</span><input id="guideFilter" type="search" placeholder="np. Sorbillo, Pompeje, Bib Gourmand"></label><div class="guide-table-wrap"><table class="guide-table" id="guideFullTable"><thead><tr><th>Lokal</th><th>Lista</th><th>Michelin</th><th>Gault&amp;Millau</th><th>Źródło</th></tr></thead><tbody>${GD.rows.map(row).join('')}</tbody></table></div></div></details>
  </section>`;
}

/* ---------- v18: Routard, nagrody GF i sygnały AFC-AIC ---------- */
const V18_AWARDS=[
 {match:(n,a)=>/gino e toto sorbillo/.test(n),kind:'routard',label:'Routard 2024',title:'Routard.com – rekomendacja redakcji 2024'},
 {match:(n,a)=>/pizzeria starita/.test(n),kind:'routard',label:'Routard 2024',title:'Routard.com – rekomendacja redakcji 2024'},
 {match:(n,a)=>/concettina ai tre santi/.test(n),kind:'routard',label:'Routard 2024',title:'Routard.com – rekomendacja redakcji 2024'},
 {match:(n,a)=>/di matteo/.test(n)&&/tribunali/.test(a),kind:'routard old',label:'Routard 2008',title:'Routard.com – historyczna wzmianka redakcyjna z 2008 r.'},
 {match:(n,a)=>/pasticceria scaturchio/.test(n)&&/san domenico/.test(a),kind:'routard old',label:'Routard 2008',title:'Routard.com – historyczna wzmianka redakcyjna z 2008 r.'},
 {match:(n,a)=>/pizzaioli veraci toledo/.test(n),kind:'aic',label:'AFC-AIC do potwierdzenia',title:'Mocny sygnał w źródłach wtórnych; bieżący status sprawdź w AIC Mobile'},
 {match:(n,a)=>/^mama eat/.test(n)&&/manzoni/.test(a),kind:'aic',label:'AFC-AIC do potwierdzenia',title:'Status konkretnej filii wymaga sprawdzenia w AIC Mobile'},
 {match:(n,a)=>/mascagni/.test(n)&&/mascagni/.test(a),kind:'aic',label:'AFC-AIC do potwierdzenia',title:'Mocny sygnał w źródłach wtórnych; bieżący status sprawdź w AIC Mobile'},
 {match:(n,a)=>/il colmo del pizzaiolo/.test(n),kind:'gfaward',label:'🏆 Nagroda GF 2026',title:'Federico Guardascione – 1. miejsce, Pizza senza glutine, Campionato Mondiale Pizza DOC 2026'}
];
function extraBadgesHTML(name,address){
  const n=fold(name),a=fold(address);
  return V18_AWARDS.filter(x=>x.match(n,a)).map(x=>`<span class="tag award-tag ${esc(x.kind)}" title="${esc(x.title)}">${esc(x.label)}</span>`).join('');
}
function awardAuditHTML(){
 return `<section class="award-audit"><h1>🏅 Routard, nagrody GF i AIC</h1>
  <div class="info i-gf"><b>Tylko potwierdzone ustalenia audytu</b>Routard oznacza rekomendację lub historyczną wzmiankę redakcyjną, nie formalną nagrodę. AFC-AIC jest programem szkoleniowo-kontrolnym; bieżący status lokalu trzeba sprawdzić w oficjalnej aplikacji AIC Mobile.</div>
  <div class="award-list">
   <div><span class="tag award-tag routard">Routard 2024</span><b>Aktualne rekomendacje redakcyjne:</b> Gino e Toto Sorbillo, Pizzeria Starita a Materdei, Concettina ai Tre Santi. <a target="_blank" rel="noopener" href="https://www.routard.com/fr/mag/reportage/a/naples-nos-coups-de-coeur">Źródło Routard</a></div>
   <div><span class="tag award-tag routard old">Routard 2008</span><b>Wzmianki historyczne:</b> Antica Pizzeria e Friggitoria Di Matteo, Pasticceria Scaturchio (Piazza San Domenico). <a target="_blank" rel="noopener" href="https://www.routard.com/fr/mag/reportage/a/au-coeur-de-naples">Źródło Routard</a></div>
   <div><span class="tag award-tag aic">AFC-AIC do potwierdzenia</span><b>Sprawdź w AIC Mobile:</b> Pizzaioli Veraci Toledo, Mama Eat – Napoli (Via A. Manzoni), Ristopizzeria Mascagni. <a target="_blank" rel="noopener" href="https://www.celiachia.it/dieta-senza-glutine/alimentazione-fuori-casa/">Program AFC-AIC</a></div>
   <div><span class="tag award-tag gfaward">🏆 Nagroda GF 2026</span><b>Il Colmo del Pizzaiolo:</b> Federico Guardascione – 1. miejsce w kategorii pizzy bezglutenowej, Campionato Mondiale Pizza DOC 2026. <a target="_blank" rel="noopener" href="http://www.agenfood.it/pizza/federico-guardascione-campione-del-mondo-nella-categoria-pizza-senza-glutine-alla-12a-edizione/">Źródło</a></div>
  </div></section>`;
}

/* ---------- v18: ważne informacje ---------- */
const V18_INFO={
 pharmacy:{name:'Farmacia del Duomo – Dott. Giancarlo Malfè',address:'Via Duomo 156, 80138 Napoli',q:'Farmacia del Duomo, Via Duomo 156, Napoli'},
 hospital:{name:'Ospedale dei Pellegrini – Pronto Soccorso',address:'Via Portamedina alla Pignasecca 41, Napoli',q:'Ospedale dei Pellegrini, Via Portamedina alla Pignasecca 41, Napoli'}
};
function criticalInfoHTML(){
 return `<section class="critical"><div class="section-title-row"><h1>🚨 Ważne informacje</h1><span class="version-pill">offline</span></div>
  <div class="critical-grid">
   <article class="critical-card home-card"><h2>🏠 Nocleg</h2><b>Largo Proprio d'Avellino 4</b><p>80138 Napoli</p><div class="btns"><a class="btn emergency-main" target="_blank" rel="noopener" href="${gRoute(HOME.q,'walking')}">🧭 Wracam do noclegu</a><a class="btn alt" target="_blank" rel="noopener" href="${aPlace(HOME.q)}">Apple Maps</a></div></article>
   <article class="critical-card"><h2>✈️ Loty</h2><div class="flight"><b>W4 1457 · WAW → NAP</b><span>Pt 11.12 · 20:20–22:45</span></div><div class="flight"><b>W4 1458 · NAP → WAW</b><span>Śr 16.12 · 17:25–19:45</span></div></article>
   <article class="critical-card danger"><h2>🆘 Alarm</h2><a class="call-112" href="tel:112">Zadzwoń 112</a><p>Europejski numer alarmowy. Podaj: Napoli, dokładne miejsce i rodzaj zdarzenia.</p></article>
   <article class="critical-card"><h2>💊 Najbliższa apteka</h2><b>${esc(V18_INFO.pharmacy.name)}</b><p>${esc(V18_INFO.pharmacy.address)} · praktycznie obok noclegu. Godziny i dyżur sprawdź przed wyjściem.</p><div class="btns"><a class="btn" target="_blank" rel="noopener" href="${gRoute(V18_INFO.pharmacy.q,'walking')}">Trasa</a><a class="btn alt" target="_blank" rel="noopener" href="https://farmaciadelduomonapoli.it/">Strona</a></div></article>
   <article class="critical-card"><h2>🏥 Szpital / pronto soccorso</h2><b>${esc(V18_INFO.hospital.name)}</b><p>${esc(V18_INFO.hospital.address)}. W stanie nagłym najpierw 112.</p><div class="btns"><a class="btn" target="_blank" rel="noopener" href="${gRoute(V18_INFO.hospital.q,'walking')}">Trasa</a><a class="btn alt" target="_blank" rel="noopener" href="https://www.aslnapoli1centro.it/it/pellegrini">ASL Napoli 1</a></div></article>
  </div></section>`;
}

/* ---------- v18: pogoda z pamięcią offline ---------- */
const WX_KEY='napoliWxV18';
const WX_CODES={0:'bezchmurnie',1:'przeważnie pogodnie',2:'częściowe zachmurzenie',3:'pochmurno',45:'mgła',48:'mgła osadzająca szadź',51:'lekka mżawka',53:'mżawka',55:'silna mżawka',61:'lekki deszcz',63:'deszcz',65:'silny deszcz',71:'lekki śnieg',73:'śnieg',75:'silny śnieg',80:'przelotny lekki deszcz',81:'przelotny deszcz',82:'silne przelotne opady',95:'burza',96:'burza z gradem',99:'silna burza z gradem'};
const wxNum=(v,u='')=>Number.isFinite(Number(v))?`${Math.round(Number(v))}${u}`:'—';
const wxDay=d=>new Date(d+'T12:00:00').toLocaleDateString('pl-PL',{weekday:'short',day:'2-digit',month:'2-digit'});
function weatherPanelHTML(){
 return `<section class="weather-v18"><div class="section-title-row"><div><h1>☁️ Pogoda i Wezuwiusz</h1><p>Prognoza na 11–16.12 + warunki na Gran Cono</p></div><button class="btn weather-refresh" id="weatherRefresh">↻ Odśwież</button></div>
  <div id="weatherBody" class="weather-body"><div class="weather-loading">Ładowanie prognozy…</div></div>
  <div class="weather-sources"><b>Porównaj 2 źródła:</b> <a target="_blank" rel="noopener" href="https://open-meteo.com/">Open-Meteo</a> · <a target="_blank" rel="noopener" href="https://www.windfinder.com/forecast/vesuvio">Windfinder Vesuvio</a><br><b>Komunikaty oficjalne:</b> <a target="_blank" rel="noopener" href="https://www.parconazionaledelvesuvio.it/categoria/alert-archivi/">Parco Nazionale del Vesuvio – alerty</a>. Przed wejściem zawsze sprawdź alert parku i komunikat przewoźnika.</div>
 </section>`;
}
function paintWeather(data,stale){
 const el=document.getElementById('weatherBody'); if(!el||!data) return;
 const n=data.naples.daily,v=data.vesuvius.hourly;
 const rows=n.time.map((date,i)=>`<div class="wx-day"><b>${esc(wxDay(date))}</b><span>${esc(WX_CODES[n.weather_code[i]]||'kod '+n.weather_code[i])}</span><strong>${wxNum(n.temperature_2m_max[i],'°')} / ${wxNum(n.temperature_2m_min[i],'°')}</strong><small>deszcz ${wxNum(n.precipitation_probability_max[i],'%')} · wiatr ${wxNum(n.wind_speed_10m_max[i],' km/h')}</small></div>`).join('');
 let vi=v.time.indexOf('2026-12-13T10:00'); if(vi<0) vi=v.time.findIndex(x=>x.startsWith('2026-12-13'));
 const vis=vi>=0&&Number.isFinite(Number(v.visibility[vi]))?`${(Number(v.visibility[vi])/1000).toLocaleString('pl-PL',{maximumFractionDigits:1})} km`:'—';
 const summit=vi>=0?`<div class="summit-card"><div><span>Nd 13.12 · ok. 10:00 · model dla szczytu</span><b>${esc(WX_CODES[v.weather_code[vi]]||'warunki zmienne')}</b></div><div class="summit-metrics"><span>🌡 ${wxNum(v.temperature_2m[vi],'°C')}</span><span>💨 ${wxNum(v.wind_speed_10m[vi],' km/h')}</span><span>🌬 porywy ${wxNum(v.wind_gusts_10m[vi],' km/h')}</span><span>👁 ${vis}</span><span>☁ ${wxNum(v.cloud_cover[vi],'%')}</span></div></div>`:'<div class="weather-error">Brak godziny 10:00 w bieżącej prognozie.</div>';
 el.innerHTML=`<h2>Neapol · prognoza dzienna</h2><div class="wx-days">${rows}</div><h2>Wezuwiusz · wiatr i widoczność</h2>${summit}<p class="wx-updated">Aktualizacja: ${esc(new Date(data.savedAt).toLocaleString('pl-PL'))}${stale?' · dane zapisane offline':''}</p>`;
}
async function refreshWeather(force){
 const el=document.getElementById('weatherBody'); if(!el) return;
 let cached=null; try{cached=JSON.parse(localStorage.getItem(WX_KEY)||'null')}catch(e){}
 if(cached) paintWeather(cached,true);
 if(!navigator.onLine&&!force){if(!cached)el.innerHTML='<div class="weather-error">Brak internetu i zapisanej prognozy. Połącz się z siecią i naciśnij „Odśwież”.</div>';return;}
 const btn=document.getElementById('weatherRefresh'); if(btn){btn.disabled=true;btn.textContent='…';}
 try{
  const naples='https://api.open-meteo.com/v1/forecast?latitude=40.8522&longitude=14.2588&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Europe%2FRome&start_date=2026-12-11&end_date=2026-12-16';
  const vesuvius='https://api.open-meteo.com/v1/forecast?latitude=40.8214&longitude=14.4265&elevation=1281&hourly=temperature_2m,weather_code,wind_speed_10m,wind_gusts_10m,visibility,cloud_cover&timezone=Europe%2FRome&start_date=2026-12-11&end_date=2026-12-16';
  const [a,b]=await Promise.all([fetch(naples,{cache:'no-store'}),fetch(vesuvius,{cache:'no-store'})]);
  if(!a.ok||!b.ok) throw new Error('HTTP');
  const data={naples:await a.json(),vesuvius:await b.json(),savedAt:new Date().toISOString()};
  localStorage.setItem(WX_KEY,JSON.stringify(data)); paintWeather(data,false);
 }catch(e){if(!cached)el.innerHTML='<div class="weather-error">Nie udało się pobrać prognozy. Użyj linków Open-Meteo / Windfinder poniżej.</div>';}
 finally{if(btn){btn.disabled=false;btn.textContent='↻ Odśwież';}}
}

/* ---------- v18: pełnoekranowa Karta Celiaka ---------- */
function setupCeliacCard(){
 if(document.getElementById('celiacFab')) return;
 document.body.insertAdjacentHTML('beforeend',`<button id="celiacFab" class="celiac-fab" aria-haspopup="dialog">🌾 Karta Celiaka</button>
 <div id="celiacModal" class="celiac-modal" role="dialog" aria-modal="true" aria-labelledby="celiacTitle" hidden>
  <div class="celiac-card"><div class="celiac-head"><div><span>DA MOSTRARE AL PERSONALE</span><h1 id="celiacTitle">Sono celiaca</h1></div><button id="celiacClose" aria-label="Zamknij">×</button></div>
   <p class="celiac-lead">Per me anche una piccola quantità di glutine o la contaminazione incrociata può causare una reazione.</p>
   <p>Per favore:</p><ul>
    <li>usate solo ingredienti certificati <b>senza glutine</b>;</li>
    <li>preparate il piatto su superfici pulite, con utensili e guanti puliti;</li>
    <li>per la pizza: usate impasto e <b>forno separati</b> (oppure una teglia/protezione dedicata) e attenzione alla farina di frumento nell’aria;</li>
    <li>per fritti e patate: usate una <b>friggitrice e olio esclusivamente senza glutine</b>;</li>
    <li>per la pasta: usate <b>acqua pulita, pentola e scolapasta separati</b>;</li>
    <li>non usate farina di frumento nei sughi, nelle salse, nel brodo o per infarinare;</li>
    <li>attenzione a pane, pangrattato, salsa di soia, birra e dessert.</li>
   </ul>
   <p class="celiac-question">Potete garantire che questo piatto sia preparato senza glutine e senza contaminazione? Se non siete sicuri, per favore ditemelo.</p>
   <p class="celiac-thanks">Grazie per l’attenzione.</p>
  </div></div>`);
 const modal=document.getElementById('celiacModal'),open=()=>{modal.hidden=false;document.body.classList.add('modal-open');document.getElementById('celiacClose').focus()},close=()=>{modal.hidden=true;document.body.classList.remove('modal-open');document.getElementById('celiacFab').focus()};
 document.getElementById('celiacFab').onclick=open; document.getElementById('celiacClose').onclick=close;
 modal.onclick=e=>{if(e.target===modal)close()}; document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close()});
}
const distanceKm=(a,b)=>{
  if(!a||!b) return null;
  const lat1=Number(a.lat),lng1=Number(a.lng),lat2=Number(b.lat),lng2=Number(b.lng);
  if(![lat1,lng1,lat2,lng2].every(Number.isFinite)) return null;
  const rad=Math.PI/180, dLat=(lat2-lat1)*rad, dLng=(lng2-lng1)*rad;
  const h=Math.sin(dLat/2)**2+Math.cos(lat1*rad)*Math.cos(lat2*rad)*Math.sin(dLng/2)**2;
  const safeH=Math.min(1,Math.max(0,h));
  return 6371*2*Math.atan2(Math.sqrt(safeH),Math.sqrt(1-safeH));
};
const fmtDistance=km=>km==null?'':(km<1?`${Math.round(km*1000)} m`:`${oneDec(km)} km`);
const numOrNull=v=>v==null||v===''?null:(Number.isFinite(Number(v))?Number(v):null);
function compareDesc(a,b,a2,b2){
  const av=numOrNull(a),bv=numOrNull(b);
  if(av==null&&bv==null) return a2===undefined&&b2===undefined?0:compareDesc(a2,b2);
  if(av==null) return 1;
  if(bv==null) return -1;
  return bv-av||(a2===undefined&&b2===undefined?0:compareDesc(a2,b2));
}
function sortGfRows(rows,mode){
  const out=rows.slice();
  out.sort((a,b)=>{
    let c=0;
    if(mode==='google-rating') c=compareDesc(a.r&&a.r.rating,b.r&&b.r.rating,a.r&&a.r.count,b.r&&b.r.count);
    else if(mode==='google-count') c=compareDesc(a.r&&a.r.count,b.r&&b.r.count,a.r&&a.r.rating,b.r&&b.r.rating);
    else if(mode==='fmgf-rating') c=compareDesc(a.g.fmStars,b.g.fmStars,a.g.fmCount,b.g.fmCount);
    else if(mode==='fmgf-count') c=compareDesc(a.g.fmCount,b.g.fmCount,a.g.fmStars,b.g.fmStars);
    else if(mode==='safety-rating') c=compareDesc(a.g.fmHearts,b.g.fmHearts,a.g.fmSafetyCount,b.g.fmSafetyCount);
    else if(mode==='safety-count') c=compareDesc(a.g.fmSafetyCount,b.g.fmSafetyCount,a.g.fmHearts,b.g.fmHearts);
    else if(mode==='distance'){
      if(a.dist==null&&b.dist==null) c=0;
      else if(a.dist==null) c=1;
      else if(b.dist==null) c=-1;
      else c=a.dist-b.dist;
    } else if(mode==='name') c=a.g.n.localeCompare(b.g.n,'pl',{sensitivity:'base'});
    return c||a.index-b.index;
  });
  return out;
}

/* ---------- Typ lokalu, oferta i „z czego słynie” ---------- */
const GF_PLACE_TYPES=[
  ['all','Wszystkie rodzaje'],['pizzeria','Pizzeria'],['restaurant','Restauracja / trattoria'],
  ['cafe','Kawiarnia / brunch'],['pastry','Cukiernia / desery'],['bakery','Piekarnia'],
  ['gelato','Lodziarnia'],['street','Street food / na wynos'],['bar','Bar / pub'],
  ['store','Sklep GF'],['healthy','Healthy / vegan / bowl'],['lodging','Nocleg z opcją GF'],['other','Inne']
];
const GF_FOOD_TAGS=[
  ['all','Wszystko'],['pizza','Pizza GF'],['pasta','Makaron / risotto'],['sweets','Słodkie / wypieki'],
  ['gelato','Lody'],['bread','Pieczywo / focaccia'],['fried','Fritti / smażone'],['coffee','Kawa'],
  ['beer','Piwo GF'],['breakfast','Śniadanie / brunch'],['seafood','Owoce morza'],
  ['sandwiches','Kanapki / burgery'],['healthy','Bowle / sałatki']
];
const fold=s=>String(s||'').toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function gfPlaceTypes(g){
  const x=fold([g.t,g.n].join(' ')),out=[],add=k=>{if(!out.includes(k))out.push(k)};
  if(/pizza|pizzeria/.test(x)) add('pizzeria');
  if(/restaurant|restaurac|ristorante|trattoria|osteria|bistrot|mediterranean|italian|seafood/.test(x)) add('restaurant');
  if(/cafe|caffe|coffee|espresso|brunch/.test(x)) add('cafe');
  if(/cukier|confectionery|pastry|pasticceria|dessert|cake shop|dolci/.test(x)) add('pastry');
  if(/piekarn|bakery|\bforno\b|laboratorio/.test(x)) add('bakery');
  if(/gelat|ice cream|lodziarn|\blody\b/.test(x)) add('gelato');
  if(/rosticceria|takeout|street food|sandwich shop|friggitoria/.test(x)) add('street');
  if(/\bbar\b|pub|wine bar|cocktail/.test(x)) add('bar');
  if(/grocery|convenience|health food store|gluten free shop|celi shop|market/.test(x)||fold(g.t).trim()==='store') add('store');
  if(/health food restaurant|vegan|brunch|acai|rice bowl|poke|healthy/.test(x)) add('healthy');
  if(/hotel|bed & breakfast/.test(x)) add('lodging');
  return out.length?out:['other'];
}
function gfFoodTags(g){
  const x=fold([g.t,g.n,g.d].join(' ')),out=[],add=k=>{if(!out.includes(k))out.push(k)};
  if(/pizza|calzone/.test(x)) add('pizza');
  if(/pasta|makaron|gnocchi|ravioli|lasagn|risotto|noodles/.test(x)) add('pasta');
  if(/dessert|cake|tiramisu|croissant|donut|cookie|biscuit|pastr|sfogliat|baba|pastiera|zeppol|graffa|cannoli|cupcake|tart|crepe|pancake|waffle|ciast|slodk/.test(x)) add('sweets');
  if(/gelat|ice cream|frozen yogurt|\blody\b/.test(x)) add('gelato');
  if(/bread|bun|focaccia|pieczyw|chleb|toast/.test(x)) add('bread');
  if(/fries|frit|arancini|crocc|croquett|calamari|fish & chips/.test(x)) add('fried');
  if(/coffee|espresso|cafe|caffe|kawa/.test(x)) add('coffee');
  if(/beer|piwo/.test(x)) add('beer');
  if(/breakfast|croissant|pancake|waffle|french toast|brunch|sniadan/.test(x)) add('breakfast');
  if(/seafood|calamari|\bfish\b|owocami morza|pesce/.test(x)) add('seafood');
  if(/sandwich|panini|burger|hot dog/.test(x)) add('sandwiches');
  if(/salad|acai|rice bowl|poke|vegan|healthy/.test(x)) add('healthy');
  return out;
}
const GF_KNOWN_FOR={
  zzg:'domowy chleb i makaron, neapolitańskie fritti, parmigiana oraz makarony z owocami morza',
  leo:'sfogliatella riccia i frolla, babà, pastiera, pizzette, crocchè, panini i pieczywo na wynos',
  infante:'słodkie i słone wypieki, mała pizza, ciasta oraz lody',
  siani:'pieczywo i bezglutenowe słodkości',gaiangos:'torty, ciasta i wypieki',
  arienzo:'pączki GF, słone wypieki ze szpinakiem i ricottą oraz pieczywo na wynos',
  antonio:'klasyczna pizza neapolitańska GF z osobnego pieca',
  vitagliano:'nowoczesna pizza z wysokim rantem oraz pełne menu przygotowywane w osobnym boxie GF',
  veraci:'pizza, pizza fritta, calzone, fritti, makarony i piwo GF',
  mascagni:'pizza z pieca opalanego drewnem, fritti, makarony i pastiera GF',
  mamaeat:'crocchè maxi, rotoloni, domowy chleb oraz pełne menu bez glutenu i laktozy',
  cascella:'pizza oraz fritti GF: arancino, crocchè i frittatine',
  marem:'duże pizze i calzone GF z widokiem na Zatokę Neapolitańską',
  bellillo:'pizza, makaron, arancini, tiramisù i piwo GF',
  munaciello:'pizza GF z własnego ciasta i osobnego pieca',vesi:'pizza i fritto GF',
  leocroce:'zapakowane wypieki GF z laboratorium Leopoldo',
  rossopomodoro:'pizza neapolitańska GF w centralnej lokalizacji',
  grom:'lody oraz bezglutenowe wafelki',gelatosita:'lody z naturalnie bezglutenowych składników',
  suisse:'pizza, makaron, lasagne i desery GF przy wejściu do Pompejów',
  varnelli:'pizza i makarony GF',ventuno:'pizza GF, makaron i tiramisù',
  alleria:'wysoko oceniana pizza GF przygotowywana w wydzielonej przestrzeni',
  peppino:'domowy makaron i chleb GF oraz szeroka karta AIC',
  oasi:'pizza, makaron, desery i piwo GF w pobliżu świątyń Paestum',
  salerno:'pizza i fritto GF blisko trasy Luci d’Artista',
  scimmia:'gelato i desery lodowe',vitabagnoli:'pizza GF w lokalu Diego Vitagliano w Bagnoli',
  fm013184:'kuchnia neapolitańska w formule trattorii i pizzerii',
  fm808640:'wino i oferta baru',fm468224:'wyroby cukiernicze i desery',
  fm798016:'nocleg ze zgłaszaną opcją bezglutenową'
};
const GF_MENU_PL={
  'pasta':'makaron','bread/buns':'pieczywo i bułki','dessert':'desery','salad':'sałatki','cakes':'ciasta',
  'croissants':'rogaliki','breakfast sandwiches':'kanapki śniadaniowe','pancakes':'pancakes','acai bowls':'bowle açai',
  'avocado toast':'tost z awokado','pizza':'pizza','beer':'piwo GF','tiramisu':'tiramisù','croquettes':'crocchè',
  'rice bowls':'bowle ryżowe','poke':'poke','risotto':'risotto','calamari':'kalmary','arancini':'arancini',
  'crepes':'naleśniki','cookies':'ciastka','muffins':'muffiny','biscuits':'herbatniki','tarts':'tarty',
  'pastries':'wypieki','ice cream':'lody','ice cream cones':'wafelki do lodów','gelato':'lody','donuts':'pączki',
  'cupcakes':'babeczki','waffles':'gofry','sandwiches':'kanapki','pies':'tarty','fish & chips':'fish & chips',
  'fries':'frytki','seafood':'owoce morza','focaccia':'focaccia','frozen yogurt':'mrożony jogurt',
  'cocktails':'koktajle','calzones':'calzone','lasagna':'lasagne','gnocchi':'gnocchi','ravioli':'ravioli',
  'burgers':'burgery','veggie burgers':'burgery warzywne','hot dogs':'hot dogi','steak':'steki','bruschetta':'bruschetta',
  'noodles':'makaron','cannoli':'cannoli','omelets':'omlety','eggplant parmesan':'parmigiana z bakłażana',
  'beer (gluten-reduced)':'piwo o obniżonej zawartości glutenu','cheesecake':'sernik','french toast':'tosty francuskie','toast':'tosty'
};
function gfKnownFor(g){
  if(GF_KNOWN_FOR[g.id]) return GF_KNOWN_FOR[g.id];
  const m=/Zgłaszane pozycje GF:\s*([^.]*)/i.exec(g.d||'');
  if(m){
    const items=m[1].replace(/\s*& more\s*$/i,'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,5)
      .map(x=>GF_MENU_PL[fold(x)]||x).filter((x,i,a)=>a.indexOf(x)===i);
    if(items.length) return `w zapisanych danych Find Me Gluten Free wskazano: ${items.join(', ')}`;
  }
  return `brak konkretnego hitu w zapisanych danych; profil miejsca: ${g.t}`;
}

/* =========================================================
   MAPY – ładowanie biblioteki z zapasem (lokalnie → CDN)
   ========================================================= */
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');let done=false;const finish=(ok,err)=>{if(done)return;done=true;clearTimeout(timer);ok?res():rej(err)};s.src=src;s.async=true;s.onload=()=>finish(true);s.onerror=()=>finish(false,new Error(src));document.head.appendChild(s);const timer=setTimeout(()=>finish(false,new Error('timeout '+src)),8000);});}
function loadCss(href){if(document.querySelector(`link[href="${href}"]`))return;const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.appendChild(l);}
const leafletReady=(async()=>{
  if(window.L&&window.L.map) return true;
  // Najpierw ponawiamy bibliotekę dołączoną do paczki. CDN-y są dopiero zapasem.
  const cdns=[['leaflet.js?v=12-map-fix','leaflet.css?v=12-map-fix'],
              ['https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js','https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css'],
              ['https://unpkg.com/leaflet@1.9.4/dist/leaflet.js','https://unpkg.com/leaflet@1.9.4/dist/leaflet.css']];
  for(const [js,css] of cdns){ try{ loadCss(css); await loadScript(js); if(window.L&&window.L.map) return true; }catch(e){} }
  throw new Error('Leaflet niedostępny');
})();

const TILES=[
  // Bezpłatne podkłady bez klucza API. Usunięto CARTO, które zwracało kafelki „API KEY REQUIRED”.
  {url:'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',opt:{maxZoom:19,subdomains:'abc',attribution:'© OpenStreetMap contributors'}},
  {url:'https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png',opt:{maxZoom:19,attribution:'© OpenStreetMap contributors, Tiles style by HOT'}}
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
    points.forEach(p=>{
      const lat=Number(p.lat),lng=Number(p.lng);
      if(!Number.isFinite(lat)||!Number.isFinite(lng)) return;
      pts.push([lat,lng]);
      if(Number.isFinite(Number(p.radius))&&Number(p.radius)>0) L.circle([lat,lng],{radius:Number(p.radius),color:'#1473E6',weight:1,opacity:.55,fillColor:'#65A9FF',fillOpacity:.13,interactive:false}).addTo(m);
      L.marker([lat,lng],{zIndexOffset:p.cls==='me'?1000:0,icon:L.divIcon({className:'trip-div-icon',html:`<div class="pin ${esc(p.cls||'')}">${esc(p.label)}</div>`,iconSize:[26,26],iconAnchor:[13,13],popupAnchor:[0,-12]})}).addTo(m).bindPopup(p.popup);
    });
    if(opts.line&&pts.length>1) L.polyline(pts,{color:'#1F3864',weight:2,opacity:.5,dashArray:'4 6'}).addTo(m);
    const fit=()=>{ try{ m.invalidateSize({pan:false}); if(pts.length>1) m.fitBounds(L.latLngBounds(pts).pad(0.15),{maxZoom:16,animate:false}); else if(pts.length) m.setView(pts[0],15); else m.setView([HOME.lat,HOME.lng],14);}catch(e){} };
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

/* ---------- v22: MASTER MAPA WSZYSTKICH ISTNIEJĄCYCH PUNKTÓW ---------- */
const MASTER_CATEGORIES=[
  ['home','🏠','Nocleg'],
  ['attraction','🏛️','Atrakcje'],
  ['cafe','☕','Kawiarnie'],
  ['restaurant','🍕','Restauracje'],
  ['gf','🌾','Bez glutenu'],
  ['bakery','🥐','Piekarnie'],
  ['transport','🚆','Transport i logistyka']
];
const masterCategory=id=>MASTER_CATEGORIES.find(x=>x[0]===id)||['other','•','Inne'];
const masterNorm=s=>fold(String(s||'').replace(/\b(napoli|naples|italia|italy)\b/gi,'')).replace(/[^a-z0-9]+/g,' ').trim();
const masterDistance=(a,b)=>distanceKm({lat:a.lat,lng:a.lng},{lat:b.lat,lng:b.lng});
const V23_APPROX_QUERIES=new Set([
  'Via dei Tribunali, Napoli',
  'Funicolare Centrale Augusteo, Napoli',
  'Gran Cono del Vesuvio, Ercolano',
  'Piazza Esedra, Pompei',
  'Scavi di Pompei ingresso Piazza Esedra',
  'Via Magna Grecia, Capaccio Paestum',
  'Corso Umberto I, Vietri sul Mare',
  'Corso Vittorio Emanuele, Salerno'
].map(masterNorm));
function masterInitialSelection(){
  if(masterSelected) return masterSelected;
  const allowed=MASTER_CATEGORIES.map(x=>x[0]);
  try{
    const saved=JSON.parse(localStorage.getItem('masterMapFiltersV22')||'null');
    masterSelected=new Set(Array.isArray(saved)?saved.filter(x=>allowed.includes(x)):allowed);
  }catch(e){masterSelected=new Set(allowed);}
  return masterSelected;
}
function masterSaveSelection(){localStorage.setItem('masterMapFiltersV22',JSON.stringify([...masterInitialSelection()]));}
function masterPointLabel(p){
  const order=['home','gf','bakery','cafe','restaurant','attraction','transport'];
  const id=order.find(x=>p.categories.has(x))||[...p.categories][0]||'other';
  return masterCategory(id);
}
function masterBuildPoints(){
  const result=[],byQuery=new Map(),byCoord=new Map(),gmAll=store('gm-v1',{});
  const add=raw=>{
    const lat=Number(raw.lat),lng=Number(raw.lng); if(!Number.isFinite(lat)||!Number.isFinite(lng)) return;
    const name=String(raw.name||raw.q||'Punkt'),q=String(raw.q||raw.name||''),nk=masterNorm(name),qk=masterNorm(q);
    const coordKey=`${lat.toFixed(5)},${lng.toFixed(5)}`;
    let p=(qk&&byQuery.get(qk))||byCoord.get(coordKey)||null;
    if(!p&&nk){
      p=result.find(x=>x._nameKey===nk&&masterDistance(x,{lat,lng})<0.18)||null;
    }
    if(!p){
      p={lat,lng,name,q,href:raw.href||gPlace(q),address:raw.address||'',categories:new Set(),sources:new Set(),coordinateApprox:V23_APPROX_QUERIES.has(qk),_nameKey:nk};
      result.push(p); byCoord.set(coordKey,p);
    }
    if(qk) byQuery.set(qk,p);
    (raw.categories||[]).forEach(x=>p.categories.add(x));
    if(raw.source) p.sources.add(raw.source);
    if(V23_APPROX_QUERIES.has(qk)) p.coordinateApprox=true;
    if(!p.address&&raw.address) p.address=raw.address;
    if((!p.q||p.q===p.name)&&q) p.q=q;
    if(raw.href&&(!p.href||p.href===gPlace(p.q))) p.href=raw.href;
  };
  add({lat:HOME.lat,lng:HOME.lng,name:HOME.name,q:HOME.q,address:"Largo Proprio d'Avellino 4, Napoli",categories:['home'],source:'Nocleg'});
  GF.forEach(g=>{
    const types=gfPlaceTypes(g),cats=['gf'];
    if(types.includes('bakery')||types.includes('pastry')) cats.push('bakery');
    if(types.includes('cafe')) cats.push('cafe');
    if(types.some(x=>['restaurant','pizzeria','street','bar','healthy'].includes(x))) cats.push('restaurant');
    add({lat:g.lat,lng:g.lng,name:g.n,q:g.q,address:g.a,categories:cats,source:'Bez glutenu',href:gmHref(g,gmFor(g,gmAll))});
  });
  const addCafe=(p,cat,source)=>add({lat:p.lat,lng:p.lng,name:p.n,q:p.q,address:p.address,categories:[cat],source});
  (CD.guide||[]).forEach(p=>addCafe(p,'cafe','Kawa – przewodnik'));
  (CD.specialty||[]).forEach(p=>addCafe(p,'cafe','Kawa specialty'));
  (CD.homeCafes||[]).forEach(p=>addCafe(p,'cafe','Kawiarnie blisko noclegu'));
  (CD.nearby||[]).forEach(p=>addCafe(p,'bakery','Poranne piekarnie'));
  HITS.forEach(h=>{
    const text=fold(`${h.cat} ${h.n}`),cats=/kaw|cukiern|pasticcer|caffe|cafe/.test(text)?['cafe']:(/piek|forno|bakery/.test(text)?['bakery']:['restaurant']);
    add({lat:h.lat,lng:h.lng,name:h.n,q:h.q,address:h.a,categories:cats,source:'Kultowe miejsca'});
  });
  GOOGLE_TOP20.forEach(h=>add({lat:h.lat,lng:h.lng,name:h.n,q:h.q,address:h.a,categories:['restaurant'],source:'TOP 20 Google'}));
  DAYS.forEach(d=>d.items.forEach(it=>{
    let cat='attraction';
    if(['Transport','Lot','Logistyka'].includes(it.cat)) cat='transport';
    else if(it.cat==='Jedzenie') cat=/caff|cafe|kaw|pasticcer|sfogliat|cukiern|bar\b/i.test(`${it.title} ${it.place}`)?'cafe':'restaurant';
    const placeName=String(it.place||it.title).split(',')[0].trim()||it.title;
    add({lat:it.lat,lng:it.lng,name:placeName,q:it.q||it.place,address:it.place,categories:[cat],source:`Plan: ${d.short}`});
  }));
  return result.sort((a,b)=>a.name.localeCompare(b.name,'pl',{sensitivity:'base'}));
}
function masterPopup(p){
  const cats=[...p.categories].map(id=>{const c=masterCategory(id);return `${c[1]} ${c[2]}`;}).join(' · ');
  const sources=[...p.sources].join(', ');
  return `<b>${esc(p.name)}</b>${p.address?`<br>${esc(p.address)}`:''}<br>${esc(cats)}${sources?`<br><small>W aplikacji: ${esc(sources)}</small>`:''}${p.coordinateApprox?'<br><small>⚠️ Współrzędne przybliżone – sprawdź bieżący punkt w mapie.</small>':''}<br><a href="${esc(p.href||gPlace(p.q))}" target="_blank" rel="noopener">📍 Google Maps</a> · <a href="${gRoute(p.q,'walking')}" target="_blank" rel="noopener">🧭 Trasa</a>`;
}
function mapModeSwitchHTML(floating){
  return `<div class="map-mode-switch ${floating?'floating':''}"><button data-map-mode="day" class="${mapMode==='day'?'active':''}">📅 Mapa dnia</button><button data-map-mode="master" class="${mapMode==='master'?'active':''}">🧭 Master mapa</button></div>`;
}
function bindMapModeSwitch(){view.querySelectorAll('[data-map-mode]').forEach(b=>b.onclick=()=>{mapMode=b.dataset.mapMode;localStorage.setItem('mapMode',mapMode);render();window.scrollTo(0,0);});}
function locateMaster(){
  if(!navigator.geolocation){masterGeoError='Ta przeglądarka nie udostępnia lokalizacji.';render();return;}
  if(window.isSecureContext===false&&location.hostname!=='localhost'){masterGeoError='Lokalizacja działa tylko przez bezpieczne połączenie HTTPS.';render();return;}
  masterGeoLoading=true;masterGeoError='';render();
  navigator.geolocation.getCurrentPosition(pos=>{
    masterGeo={lat:pos.coords.latitude,lng:pos.coords.longitude,accuracy:pos.coords.accuracy,timestamp:pos.timestamp};
    masterGeoLoading=false;masterGeoError='';render();
  },err=>{
    masterGeoLoading=false;
    masterGeoError=err.code===1?'Brak zgody na lokalizację. Włącz ją dla Safari / przeglądarki.':(err.code===2?'Nie udało się ustalić pozycji. Sprawdź GPS i internet.':(err.code===3?'Ustalanie pozycji trwało zbyt długo. Spróbuj ponownie.':'Nie udało się pobrać lokalizacji.'));
    render();
  },{enableHighAccuracy:true,timeout:15000,maximumAge:60000});
}
function renderMasterMap(){
  view.className='mastermapmode';
  const selected=masterInitialSelection(),all=masterBuildPoints(),visible=all.filter(p=>[...p.categories].some(x=>selected.has(x)));
  const categoryCount=id=>all.filter(p=>p.categories.has(id)).length;
  view.innerHTML=`<div class="master-map-head"><div><h1>🧭 Master mapa</h1><p>Wszystkie punkty z istniejących danych aplikacji – bez dodawania nowych współrzędnych.</p></div></div>
   ${mapModeSwitchHTML(false)}
   <section class="master-controls">
    <div class="master-actions"><button data-master-all>Zaznacz wszystko</button><button data-master-none>Wyczyść</button><span><b>${visible.length}</b> z ${all.length} punktów</span></div>
    <div class="master-filters">${MASTER_CATEGORIES.map(([id,icon,label])=>`<button data-master-cat="${id}" class="${selected.has(id)?'active':''}" aria-pressed="${selected.has(id)}"><span>${icon}</span>${esc(label)} <small>${categoryCount(id)}</small></button>`).join('')}</div>
    <div class="master-location"><button class="btn locate" data-master-locate ${masterGeoLoading?'disabled':''}>${masterGeoLoading?'⏳ Ustalam lokalizację…':(masterGeo?'◎ Odśwież moją lokalizację':'◎ Pokaż moją lokalizację')}</button>${masterGeo?`<button class="clear-loc" data-master-clear>Ukryj lokalizację</button>`:''}</div>
    ${masterGeo?`<div class="nearby-result">Pozycja znaleziona z dokładnością ok. ${Math.round(masterGeo.accuracy||0)} m.</div>`:''}
    ${masterGeoError?`<div class="geo-error">⚠️ ${esc(masterGeoError)}</div>`:''}
   </section>
   ${mapHTML('mastermap',false)}
   <div class="master-legend">${MASTER_CATEGORIES.map(([id,icon,label])=>`<span class="legend-${id}">${icon} ${esc(label)}</span>`).join('')}</div>`;
  const pts=visible.map(p=>{const c=masterPointLabel(p);return {lat:p.lat,lng:p.lng,label:c[1],cls:`master-${c[0]}`,popup:masterPopup(p)};});
  if(masterGeo) pts.unshift({lat:masterGeo.lat,lng:masterGeo.lng,radius:masterGeo.accuracy,label:'●',cls:'me',popup:`<b>Twoja lokalizacja</b><br>Dokładność: ok. ${Math.round(masterGeo.accuracy||0)} m`});
  makeMap('mastermap',pts,{interactive:true,line:false});bindRefresh();bindMapModeSwitch();
  view.querySelectorAll('[data-master-cat]').forEach(b=>b.onclick=()=>{selected.has(b.dataset.masterCat)?selected.delete(b.dataset.masterCat):selected.add(b.dataset.masterCat);masterSaveSelection();render();});
  view.querySelector('[data-master-all]').onclick=()=>{masterSelected=new Set(MASTER_CATEGORIES.map(x=>x[0]));masterSaveSelection();render();};
  view.querySelector('[data-master-none]').onclick=()=>{masterSelected=new Set();masterSaveSelection();render();};
  view.querySelector('[data-master-locate]').onclick=locateMaster;
  const clear=view.querySelector('[data-master-clear]');if(clear)clear.onclick=()=>{masterGeo=null;masterGeoError='';render();};
}

/* ---------- Nawigacja ---------- */
function renderTabs(){
  const show=page==='plan'||(page==='map'&&mapMode==='day');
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
const morningSpeech={
  token:0,chunks:[],index:0,paused:false,root:null,utterance:null,
  supported(){return 'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;},
  setState(state,message){
    if(!this.root)return;
    const status=this.root.querySelector('[data-speech-status]');if(status)status.textContent=message||'';
    const read=this.root.querySelector('[data-speech-read]'),pause=this.root.querySelector('[data-speech-pause]'),resume=this.root.querySelector('[data-speech-resume]'),stop=this.root.querySelector('[data-speech-stop]');
    if(read)read.disabled=state==='speaking'||state==='paused';
    if(pause)pause.disabled=state!=='speaking';
    if(resume)resume.disabled=state!=='paused';
    if(stop)stop.disabled=state!=='speaking'&&state!=='paused';
  },
  stop(showStatus=true){
    this.token++;this.paused=false;this.chunks=[];this.index=0;this.utterance=null;
    if(this.supported())window.speechSynthesis.cancel();
    if(showStatus)this.setState('idle','Zatrzymano.');
    this.root=null;
  },
  start(text,root,voice,rate){
    this.stop(false);this.root=root;this.chunks=speechChunks(text);this.index=0;this.paused=false;this.token++;
    this.voice=voice||null;this.rate=rate||1;this.setState('speaking',`Czytam 1 z ${this.chunks.length}…`);this.speakNext(this.token);
  },
  speakNext(token){
    if(token!==this.token||!this.root)return;
    if(this.index>=this.chunks.length){this.setState('idle','Zakończono czytanie.');this.root=null;return;}
    const u=new SpeechSynthesisUtterance(this.chunks[this.index]);this.utterance=u;u.lang=(this.voice&&this.voice.lang)||'pl-PL';u.rate=this.rate;u.pitch=1;if(this.voice)u.voice=this.voice;
    u.onend=()=>{if(token!==this.token||this.paused)return;this.index++;this.setState('speaking',this.index<this.chunks.length?`Czytam ${this.index+1} z ${this.chunks.length}…`:'Kończę…');this.speakNext(token);};
    u.onerror=e=>{if(token!==this.token||e.error==='canceled'||e.error==='interrupted')return;this.setState('idle','Nie udało się uruchomić głosu. Użyj nagrania MP3 poniżej.');this.root=null;};
    window.speechSynthesis.speak(u);
  },
  pause(){if(!this.supported()||!this.root||this.paused)return;window.speechSynthesis.pause();this.paused=true;this.setState('paused','Pauza.');},
  resume(){if(!this.supported()||!this.root||!this.paused)return;window.speechSynthesis.resume();this.paused=false;this.setState('speaking',`Czytam ${this.index+1} z ${this.chunks.length}…`);}
};
function speechChunks(text){
  const sentences=String(text||'').replace(/\s+/g,' ').trim().match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[];
  const out=[];let part='';
  const add=s=>{s=s.trim();if(!s)return;if((part+' '+s).trim().length<=220){part=(part+' '+s).trim();return;}if(part){out.push(part);part='';}while(s.length>220){let cut=s.lastIndexOf(' ',220);if(cut<80)cut=220;out.push(s.slice(0,cut).trim());s=s.slice(cut).trim();}part=s;};
  sentences.forEach(add);if(part)out.push(part);return out;
}
function polishSpeechVoices(){return window.speechSynthesis.getVoices().filter(v=>/^pl([_-]|$)/i.test(v.lang)||/polsk/i.test(v.lang));}
function speechVoiceScore(v){const n=`${v.name} ${v.voiceURI}`.toLowerCase();let s=/zosia/.test(n)?100:0;if(/rozszerz|enhanced|premium/.test(n))s+=40;if(v.default)s+=5;return s;}
function preferredSpeechVoice(voices){return voices.slice().sort((a,b)=>speechVoiceScore(b)-speechVoiceScore(a)||a.name.localeCompare(b.name,'pl'))[0]||null;}
function audioGuideHTML(d){
  const a=window.V24&&V24.audio&&V24.audio[d.id]; if(!a) return '';
  const savedRate=Number(localStorage.getItem('morningSpeechRate'))||1;
  return `<section class="morning-audio" data-speech-day="${esc(d.id)}">
    <div class="audio-title"><div><span class="audio-kicker">🎧 PORANNE NASTROJENIE</span><h2>${esc(a.title)}</h2></div><span class="audio-duration">${esc(a.duration)}</span></div>
    <p>Historia, ciekawostki, rytm dnia i rzeczy, na które warto zwrócić uwagę.</p>
    <div class="iphone-speech">
      <button type="button" class="speech-read" data-speech-read>🔊 Czytaj głosem iPhone'a</button>
      <div class="speech-settings"><label>Polski głos<select data-speech-voice><option value="">Ładowanie głosów…</option></select></label><label>Tempo <span><input data-speech-rate type="range" min="0.75" max="1.35" step="0.05" value="${savedRate}"><output data-speech-rate-value>${String(savedRate).replace('.',',')}×</output></span></label></div>
      <div class="speech-controls"><button type="button" data-speech-pause disabled>⏸ Pauza</button><button type="button" data-speech-resume disabled>▶ Wznów</button><button type="button" data-speech-stop disabled>⏹ Stop</button></div>
      <p class="speech-status" data-speech-status aria-live="polite">Wybierz głos i naciśnij „Czytaj”.</p>
      <p class="speech-help" data-speech-help hidden></p>
    </div>
    <div class="mp3-fallback"><b>MP3 – zapas offline</b><audio controls preload="metadata" src="${esc(a.file)}">Twoja przeglądarka nie obsługuje odtwarzacza audio.</audio>
    <div class="audio-actions"><label>Tempo MP3 <select data-audio-speed><option value="0.9">0,9×</option><option value="1" selected>1×</option><option value="1.15">1,15×</option><option value="1.3">1,3×</option></select></label><a href="${esc(a.file)}" download>Pobierz MP3</a></div></div>
    <details><summary>📝 Tekst nagrania</summary><div class="audio-transcript"><p>${esc(a.text).replace(/\n+/g,'</p><p>')}</p></div></details>
  </section>`;
}
function currentPompeiiRoute(){
  const routes=(window.V24&&V24.pompeii&&V24.pompeii.routes)||[];
  return routes.find(r=>r.id===pompeiiRouteId)||routes[0];
}
function pompeiiRoutesHTML(d){
  if(d.id!=='nd'||!window.V24||!V24.pompeii) return '';
  const p=V24.pompeii,r=currentPompeiiRoute(); if(!r) return '';
  return `<section class="pompeii-addon"><div class="section-title-row"><div><span class="audio-kicker">🗺️ DODATEK</span><h2>Trasy zwiedzania Pompejów</h2></div><span class="version-pill">offline</span></div>
    <p class="pompeii-note">${esc(p.note)}</p>
    <div class="pompeii-route-tabs">${p.routes.map(x=>`<button data-pompeii-route="${esc(x.id)}" class="${x.id===r.id?'active':''}">${x.recommended?'★ ':''}${esc(x.name)}<small>${esc(x.time)}</small></button>`).join('')}</div>
    <div class="pompeii-route-summary"><b>${esc(r.name)} · ${esc(r.time)}</b>${esc(r.summary)}${r.official?`<a target="_blank" rel="noopener" href="${esc(r.url)}">Oficjalny opis trasy ›</a>`:'<span>Wariant ułożony pod wasz plan; nie jest oficjalną trasą parku.</span>'}</div>
    ${mapHTML('pompeiiRouteMap',false)}
    <ol class="pompeii-stops">${r.stops.map((s,i)=>`<li><span>${i+1}</span>${esc(s[0])}</li>`).join('')}</ol>
    <h3>Dwa odległe rozszerzenia – wybierz jedno</h3><div class="pompeii-extensions">${p.extensions.map(x=>`<div><b>${esc(x.name)} · ${esc(x.time)}</b><span>${esc(x.stops.map(s=>s[0]).join(' → '))}</span><small>${esc(x.note)}</small></div>`).join('')}</div>
    <div class="btns"><a class="btn" target="_blank" rel="noopener" href="${esc(p.source)}">Oficjalne trasy parku</a></div>
  </section>`;
}
function bindV24Plan(d){
  const root=view.querySelector('.morning-audio'),audio=root&&root.querySelector('audio'),speed=root&&root.querySelector('[data-audio-speed]');
  if(audio&&speed) speed.onchange=()=>{audio.playbackRate=Number(speed.value)||1;};
  if(root){
    const read=root.querySelector('[data-speech-read]'),voiceSelect=root.querySelector('[data-speech-voice]'),rate=root.querySelector('[data-speech-rate]'),rateValue=root.querySelector('[data-speech-rate-value]'),help=root.querySelector('[data-speech-help]');
    const populateVoices=()=>{
      if(!morningSpeech.supported()){read.disabled=true;voiceSelect.disabled=true;rate.disabled=true;root.querySelector('[data-speech-status]').textContent='Synteza mowy nie jest dostępna w tej przeglądarce. Użyj MP3 poniżej.';return;}
      const voices=polishSpeechVoices(),saved=localStorage.getItem('morningSpeechVoice'),best=voices.find(v=>v.voiceURI===saved)||preferredSpeechVoice(voices);
      voiceSelect.innerHTML=voices.length?voices.map(v=>`<option value="${esc(v.voiceURI)}" ${best&&v.voiceURI===best.voiceURI?'selected':''}>${esc(v.name)}${v.lang?` (${esc(v.lang)})`:''}</option>`).join(''):'<option value="">Brak polskiego głosu</option>';
      read.disabled=!voices.length;
      const name=best?`${best.name} ${best.voiceURI}`:'';
      if(!voices.length){help.hidden=false;help.textContent='Pobierz głos: Ustawienia → Dostępność → Treść mówiona → Głosy → Polski → Zosia (rozszerzony).';}
      else if(!/zosia/i.test(name)){help.hidden=false;help.textContent='Głos premium Zosia nie jest dostępny. Pobierz go: Ustawienia → Dostępność → Treść mówiona → Głosy → Polski → Zosia (rozszerzony).';}
      else if(!/rozszerz|enhanced|premium/i.test(name)){help.hidden=false;help.textContent='Wybrano Zosię. Safari może nie pokazywać wariantu jakości. Jeśli głos brzmi podstawowo: Ustawienia → Dostępność → Treść mówiona → Głosy → Polski → Zosia (rozszerzony).';}
      else help.hidden=true;
    };
    populateVoices();if(morningSpeech.supported()){window.speechSynthesis.onvoiceschanged=populateVoices;setTimeout(populateVoices,300);setTimeout(populateVoices,1200);}
    voiceSelect.onchange=()=>{localStorage.setItem('morningSpeechVoice',voiceSelect.value);morningSpeech.stop();populateVoices();};
    rate.oninput=()=>{rateValue.textContent=rate.value.replace('.',',')+'×';localStorage.setItem('morningSpeechRate',rate.value);morningSpeech.rate=Number(rate.value)||1;};
    read.onclick=()=>{audio.pause();const voices=polishSpeechVoices(),voice=voices.find(v=>v.voiceURI===voiceSelect.value)||preferredSpeechVoice(voices);if(!voice){populateVoices();return;}localStorage.setItem('morningSpeechVoice',voice.voiceURI);morningSpeech.start(V24.audio[d.id].text,root,voice,Number(rate.value)||1);};
    root.querySelector('[data-speech-pause]').onclick=()=>morningSpeech.pause();
    root.querySelector('[data-speech-resume]').onclick=()=>morningSpeech.resume();
    root.querySelector('[data-speech-stop]').onclick=()=>morningSpeech.stop();
    audio.onplay=()=>morningSpeech.stop(false);
  }
  view.querySelectorAll('[data-pompeii-route]').forEach(b=>b.onclick=()=>{pompeiiRouteId=b.dataset.pompeiiRoute;localStorage.setItem('pompeiiRouteId',pompeiiRouteId);render();});
  if(d.id==='nd'){
    const r=currentPompeiiRoute();
    if(r) makeMap('pompeiiRouteMap',r.stops.map((s,i)=>({lat:s[1],lng:s[2],label:i+1,cls:'pompei-route',popup:`<b>${i+1}. ${esc(s[0])}</b><br><a target="_blank" href="${gPlace(s[0]+', Pompei Scavi')}">📍 Google Maps</a>`})),{interactive:true,line:true});
  }
}
function transportKeyFor(it){
  const t=it.title||'';
  if(t.includes('Funikular Centrale')) return 'vomeroUp';
  if(t.includes('Metro L1 Vanvitelli')) return 'vomeroDown';
  if(t.includes('Circumvesuviana 7:30')) return 'circumvesuviana';
  if(t.includes('Autobus EAV 808 powrót')) return 'bus808Down';
  if(t.includes('Autobus EAV 808')) return 'bus808Up';
  if(t.includes('Napoli Centrale → Paestum')) return 'trainPaestum';
  if(t.includes('Paestum → Vietri')) return 'trainPaestumVietri';
  if(t.includes('Vietri sul Mare → Salerno')) return 'trainVietriSalerno';
  if(t.includes('Salerno → Napoli Centrale')) return 'trainSalernoNapoli';
  if(t.includes('L2 Piazza Garibaldi → Campi Flegrei')) return 'stadiumOut';
  if(t.includes('L2 Campi Flegrei → Piazza Garibaldi')) return 'stadiumBack';
  if(t.includes('Wyjazd na lotnisko')) return 'alibus';
  return '';
}
function transportCardHTML(key,compact){
  const c=TT.itemCards[key]; if(!c) return '';
  const live=TT.links[c.liveKey]||'#',source=TT.links[c.sourceKey]||live,buy=c.buyKey?TT.links[c.buyKey]:'';
  const svc=c.service||{};
  return `<details class="transport-card ${compact?'compact':''}"><summary>🚦 ${esc(c.label)} <span>${esc(c.status)}</span></summary><div class="transport-body">
    ${c.lines.map(x=>`<div class="transport-line">${esc(x)}</div>`).join('')}
    <div class="transport-times"><b>Plan / konkretne godziny:</b> ${esc(c.times)}</div>
    <div class="service-grid"><div><b>Dzień powszedni</b>${esc(svc.weekday||'Sprawdź źródło')}</div><div><b>Weekend / święto</b>${esc(svc.weekend||'Sprawdź źródło')}</div></div>
    <div class="ticket-how"><b>🎟 Bilet:</b> ${esc(c.buy||'Kup przed wejściem.')}</div>
    <div class="transport-actions"><a class="transport-live" href="${esc(live)}" target="_blank" rel="noopener">🔴 ${esc(c.liveLabel||'Odjazdy na żywo')}</a>${buy?`<a class="transport-buy" href="${esc(buy)}" target="_blank" rel="noopener">🎟 Kup / wyszukaj bilet</a>`:''}<a class="transport-source" href="${esc(source)}" target="_blank" rel="noopener">Źródło rozkładu</a></div>
  </div></details>`;
}
function transportAllHTML(){
  if(!TT.sections.length) return '';
  return `<section class="transport-assistant"><div class="transport-head"><div><h1>🚆 Transport Assistant</h1><p>Rozkłady zapisane offline + linki do bieżącego statusu.</p></div><span class="version-pill">${esc(TT.meta.appVersion||'v18')}</span></div>
   <div class="transport-warning">⚠️ ${esc(TT.meta.warning||'Sprawdź kurs przed wyjściem.')}</div>
   ${TT.sections.map(s=>`<details class="transport-section" ${s.id==='vomero'?'open':''}><summary>${esc(s.icon)} ${esc(s.title)}</summary><div class="transport-grid">${s.cards.map(k=>transportCardHTML(k,false)).join('')}</div></details>`).join('')}
   <div class="transport-meta">Dane transportowe sprawdzone: ${esc(TT.meta.dataChecked||'09.12.2026')} · tryb: ${esc(TT.meta.mode||'offline')}</div></section>`;
}
function renderPlan(){
  const d=DAYS[dayIdx], total=d.items.reduce((s,i)=>s+(i.price||0),0), isToday=d.date===todayISO, nm=nowMin();
  view.className='';
  view.innerHTML=`<h1>${esc(d.label)} – ${esc(d.title)}</h1>
   <div class="cost">Koszt dnia ok. ${fmt(total)} / os. · ${fmt(total*2)} za 2 os.</div>
   ${audioGuideHTML(d)}
   ${guideHTML(d)}
   ${pompeiiRoutesHTML(d)}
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
        ${transportCardHTML(transportKeyFor(it),true)}
       <div class="btns">
        <a class="btn" target="_blank" href="${gPlace(q)}">📍 Miejsce</a>
        <a class="btn" target="_blank" href="${gRoute(q,modeOf(it))}">🧭 Trasa</a>
        <a class="btn alt" target="_blank" href="${aPlace(q)}">Apple Maps</a>
        ${it.link?`<a class="btn alt" target="_blank" href="${it.link}">🎟 Bilety / info</a>`:''}
       </div></div></div>`;}).join('')}`;
  view.querySelectorAll('.more').forEach(b=>b.onclick=()=>{const it=b.closest('.item');it.classList.toggle('open');b.textContent=(it.classList.contains('open')?'▾':'▸')+' Dlaczego warto';});
  const gb=document.getElementById('guideBox'); if(gb) gb.addEventListener('toggle',()=>localStorage.setItem('guideOpen',gb.open?'1':'0'));
  makeMap('minimap',dayPoints(d),{interactive:false,line:true});
  bindV24Plan(d);
  bindRefresh();
  const n=view.querySelector('.item.now'); if(n) setTimeout(()=>n.scrollIntoView({block:'center'}),300);
}
function sizeBig(){ const w=document.getElementById('bigmapwrap'); if(w) w.style.top=document.getElementById('top').getBoundingClientRect().bottom+'px'; }
function renderMap(){
  if(mapMode==='master'){renderMasterMap();return;}
  view.className='mapmode';
  view.innerHTML=mapHTML('bigmap',true);
  document.getElementById('bigmapwrap').insertAdjacentHTML('beforeend',mapModeSwitchHTML(true));
  sizeBig();
  makeMap('bigmap',dayPoints(DAYS[dayIdx]),{interactive:true,line:true});
  bindRefresh();bindMapModeSwitch();
}

/* ---------- BEZ GLUTENU ---------- */
function locateGF(){
  if(!navigator.geolocation){gfGeoError='Ta przeglądarka nie udostępnia lokalizacji.';render();return;}
  if(window.isSecureContext===false&&location.hostname!=='localhost'){gfGeoError='Lokalizacja działa tylko przez bezpieczne połączenie HTTPS.';render();return;}
  gfGeoLoading=true; gfGeoError=''; render();
  navigator.geolocation.getCurrentPosition(pos=>{
    gfGeo={lat:pos.coords.latitude,lng:pos.coords.longitude,accuracy:pos.coords.accuracy,timestamp:pos.timestamp};
    gfGeoLoading=false; gfGeoError=''; gfSort='distance';
    localStorage.setItem('gfSort',gfSort); render();
  },err=>{
    gfGeoLoading=false;
    gfGeoError=err.code===1?'Brak zgody na lokalizację. Na iPhonie włącz ją w Ustawienia → Prywatność i ochrona → Usługi lokalizacji → Safari.':(err.code===2?'Nie udało się ustalić pozycji. Sprawdź GPS i internet.':(err.code===3?'Ustalanie pozycji trwało zbyt długo. Spróbuj ponownie.':'Nie udało się pobrać lokalizacji.'));
    render();
  },{enableHighAccuracy:true,timeout:15000,maximumAge:60000});
}
function clearGFLocation(){
  gfGeo=null; gfGeoError=''; gfGeoLoading=false;
  if(gfSort==='distance'){gfSort='default';localStorage.setItem('gfSort',gfSort);}
  render();
}
function renderGF(){
  view.className='';
  const st=store('gfdone',{}), gmAll=store('gm-v1',{});
  const sortOptions=[
    ['default','Kolejność polecana'],['google-rating','Ocena Google – malejąco'],['google-count','Liczba opinii Google – malejąco'],
    ['fmgf-rating','Ocena FMGF – malejąco'],['fmgf-count','Liczba ocen FMGF – malejąco'],
    ['safety-rating','Bezpieczeństwo FMGF – malejąco'],['safety-count','Liczba ocen bezpieczeństwa – malejąco'],
    ['distance','Najbliżej mnie'],['name','Nazwa A–Z']
  ];
  if(!sortOptions.some(([k])=>k===gfSort)) gfSort='default';
  if(!['all','0.5','1','2','5','10','25'].includes(gfRadius)) gfRadius='2';
  if(!GF_PLACE_TYPES.some(([k])=>k===gfPlaceType)) gfPlaceType='all';
  if(!GF_FOOD_TAGS.some(([k])=>k===gfFoodTag)) gfFoodTag='all';
  const hasGeo=!!(gfGeo&&[gfGeo.lat,gfGeo.lng].every(Number.isFinite));
  if(gfSort==='distance'&&!hasGeo&&!gfGeoLoading){gfSort='default';localStorage.setItem('gfSort',gfSort);}
  const filtered=GF.map((g,index)=>{
    const r=gmFor(g,gmAll), point={lat:r&&numOrNull(r.lat)!=null?Number(r.lat):g.lat,lng:r&&numOrNull(r.lng)!=null?Number(r.lng):g.lng};
    const placeTypes=gfPlaceTypes(g),foodTags=gfFoodTags(g);
    return {g,r,index,point,placeTypes,foodTags,knownFor:gfKnownFor(g),dist:hasGeo?distanceKm(gfGeo,point):null};
  }).filter(x=>(gfLvl==='all'||x.g.lvl===gfLvl)&&(gfArea==='all'||x.g.area===gfArea)
    &&(gfPlaceType==='all'||x.placeTypes.includes(gfPlaceType))&&(gfFoodTag==='all'||x.foodTags.includes(gfFoodTag)));
  const within=hasGeo&&gfRadius!=='all'?filtered.filter(x=>x.dist!=null&&x.dist<=Number(gfRadius)):filtered;
  const cardData=sortGfRows(within,gfSort==='distance'&&!hasGeo?'default':gfSort);
  const areas=['all',...new Set(GF.map(g=>g.area))];
  view.innerHTML=`<h1>🌾 Bez glutenu – dla żony</h1>
    <div class="cost">${GF.length} miejsc · ${GF.filter(g=>g.lvl==='100').length}× 100% GF · ${GF.filter(g=>g.lvl==='ded').length}× osobny piec / kuchnia · wyświetlono ${cardData.length}</div>
    <details class="box"><summary>Jak powstała lista i jak zamawiać</summary><div class="inner">${GF_INTRO.map(t=>`<p class="d" style="margin:0 0 8px">${esc(t)}</p>`).join('')}</div></details>
    <div class="cats">${[['all','Wszystkie'],['100','100% GF'],['ded','Osobny piec'],['opt','Opcje GF']].map(([k,n])=>`<button data-l="${k}" class="${gfLvl===k?'active':''}">${n}</button>`).join('')}</div>
    <div class="cats">${areas.map(a=>`<button data-a="${a}" class="${gfArea===a?'active':''}">📍 ${esc(AREA[a]||a)}</button>`).join('')}</div>
    <div class="gf-tools">
     <label class="field"><span>Sortuj lokale</span><select id="gfSort">${sortOptions.map(([k,n])=>`<option value="${k}" ${gfSort===k?'selected':''} ${k==='distance'&&!hasGeo?'disabled':''}>${esc(n)}</option>`).join('')}</select></label>
     <div class="gf-filter-grid">
      <label class="field"><span>Rodzaj miejsca</span><select id="gfPlaceType">${GF_PLACE_TYPES.map(([k,n])=>`<option value="${k}" ${gfPlaceType===k?'selected':''}>${esc(n)}</option>`).join('')}</select></label>
      <label class="field"><span>Na co mamy ochotę?</span><select id="gfFoodTag">${GF_FOOD_TAGS.map(([k,n])=>`<option value="${k}" ${gfFoodTag===k?'selected':''}>${esc(n)}</option>`).join('')}</select></label>
     </div>
     <div class="filter-note">Filtry rodzaju i jedzenia działają łącznie z poziomem GF, obszarem, sortowaniem i promieniem. Wyróżniki lokali pochodzą z istniejącego researchu i pozycji menu zgłaszanych w FMGF; zapisany eksport Google zawiera oceny i liczbę opinii, ale nie treść recenzji.</div>
     <div class="nearby-head"><div><b>📍 Restauracje obok mnie</b><span>${gfGeoLoading?'Ustalam Twoją pozycję…':(hasGeo?`Pozycja znaleziona z dokładnością ok. ${Math.round(gfGeo.accuracy||0)} m.`:'Lokalizacja nie jest zapisywana i służy tylko do obliczenia odległości.')}</span></div><button class="btn locate" data-locate ${gfGeoLoading?'disabled':''}>${gfGeoLoading?'⏳ Szukam…':(hasGeo?'⟳ Odśwież pozycję':'◎ Pokaż moją lokalizację')}</button></div>
     ${gfGeoError?`<div class="geo-error">⚠️ ${esc(gfGeoError)}</div>`:''}
     <div class="nearby-controls"><label class="field"><span>Pokaż w promieniu</span><select id="gfRadius" ${hasGeo?'':'disabled'}>${[['0.5','500 m'],['1','1 km'],['2','2 km'],['5','5 km'],['10','10 km'],['25','25 km'],['all','Bez limitu']].map(([k,n])=>`<option value="${k}" ${gfRadius===k?'selected':''}>${n}</option>`).join('')}</select></label>${hasGeo?'<button class="clear-loc" data-clear-loc>Wyłącz lokalizację</button>':''}</div>
     ${hasGeo?`<div class="nearby-result">Znaleziono <b>${cardData.length}</b> miejsc ${gfRadius==='all'?'po zastosowaniu filtrów':`w promieniu ${esc(gfRadius==='0.5'?'500 m':gfRadius+' km')}`}.</div>`:''}
    </div>
    ${mapHTML('gfmap',false)}
    ${cardData.length?'':'<div class="ac-row">Brak miejsc dla wybranych filtrów lub promienia. Zwiększ promień albo wybierz „Bez limitu”.</div>'}
    ${cardData.map(({g,r,dist,knownFor})=>`<div class="gfcard ${st[g.id]?'done':''}">
      <div class="hd"><input type="checkbox" data-id="${g.id}" ${st[g.id]?'checked':''} aria-label="Byliśmy">
       <div style="flex:1;min-width:0"><div class="title">${esc(g.n)}</div><div class="place">${esc(g.t)} · 📍 ${esc(g.a)}</div>
       <div class="tags"><span class="tag lvl-${g.lvl}">${LVL[g.lvl]}</span>${dist!=null?`<span class="tag distance">◎ ${fmtDistance(dist)}</span>`:''}${g.when?`<span class="tag">🗓 ${esc(g.when)}</span>`:''}${r?`<span class="tag">⭐ Google ${oneDec(r.rating)} (${plInt(r.count)})</span>`:''}${g.fmStars!=null?`<span class="tag fm">⭐ FMGF ${oneDec(g.fmStars)} (${plInt(g.fmCount)})</span>`:''}${g.fmHearts!=null?`<span class="tag fm">❤️ ${oneDec(g.fmHearts)} (${plInt(g.fmSafetyCount)})</span>`:''}${guideTagsHTML(g.n,g.a)}${extraBadgesHTML(g.n,g.a)}</div></div></div>
      <div class="d">${esc(g.d)}</div>
      <div class="known-for"><b>🍽️ Z czego słynie / co warto sprawdzić</b>${esc(knownFor)}</div>
      <div class="meta">🕒 <b>Godziny:</b> ${esc(g.h)}${g.tel?`<br>📞 <b>Tel.:</b> <a href="tel:${g.tel.replace(/\s/g,'')}">${esc(g.tel)}</a>`:''}<br>🔎 <b>Źródła:</b> ${esc(g.src)}${g.fmUrl?' + Find Me Gluten Free':''}</div>
      ${gmClosed(r)?`<div class="warn">${esc(gmClosed(r))} — sprawdź status przed wyjściem.</div>`:''}
      ${g.warn?`<div class="warn">⚠️ ${esc(g.warn)}</div>`:''}
      <div class="btns"><a class="btn g" target="_blank" rel="noopener" href="${esc(gmHref(g,r))}">📍 Google Maps</a><a class="btn" target="_blank" rel="noopener" href="${gRoute(g.q,'walking')}">🧭 Trasa</a>${g.fmUrl?`<a class="btn alt" target="_blank" rel="noopener" href="${esc(g.fmUrl)}">FMGF</a>`:''}<a class="btn alt" target="_blank" rel="noopener" href="${aPlace(g.q)}">Apple Maps</a></div>
     </div>`).join('')}
    <h2>⛔ Uwaga – NIE dla celiaka</h2>
    ${GF_AVOID.map(([n,t])=>`<div class="ac-row"><b>${esc(n)}</b><br><span class="d">${esc(t)}</span></div>`).join('')}
    <h2>💬 Praktyczne wskazówki</h2>
    <div class="ac-row"><ul class="tips">${GF_TIPS.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
    <div class="btns"><a class="btn alt" target="_blank" href="${LINKS.aic}">AIC – Associazione Italiana Celiachia</a></div></div>`;
  view.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{gfLvl=b.dataset.l;render();});
  view.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{gfArea=b.dataset.a;render();});
  const sortSel=document.getElementById('gfSort'); if(sortSel) sortSel.onchange=()=>{gfSort=sortSel.value;localStorage.setItem('gfSort',gfSort);render();};
  const typeSel=document.getElementById('gfPlaceType'); if(typeSel) typeSel.onchange=()=>{gfPlaceType=typeSel.value;localStorage.setItem('gfPlaceType',gfPlaceType);render();};
  const foodSel=document.getElementById('gfFoodTag'); if(foodSel) foodSel.onchange=()=>{gfFoodTag=foodSel.value;localStorage.setItem('gfFoodTag',gfFoodTag);render();};
  const radiusSel=document.getElementById('gfRadius'); if(radiusSel) radiusSel.onchange=()=>{gfRadius=radiusSel.value;localStorage.setItem('gfRadius',gfRadius);render();};
  const locateBtn=view.querySelector('[data-locate]'); if(locateBtn) locateBtn.onclick=locateGF;
  const clearBtn=view.querySelector('[data-clear-loc]'); if(clearBtn) clearBtn.onclick=clearGFLocation;
  view.querySelectorAll('.gfcard input').forEach(c=>c.onchange=()=>{ if(c.checked) st[c.dataset.id]=1; else delete st[c.dataset.id]; localStorage.setItem('gfdone',JSON.stringify(st)); c.closest('.gfcard').classList.toggle('done',c.checked); });
  const pts=(hasGeo?[{lat:gfGeo.lat,lng:gfGeo.lng,radius:gfGeo.accuracy,label:'●',cls:'me',popup:`<b>Twoja lokalizacja</b><br>Dokładność: ok. ${Math.round(gfGeo.accuracy||0)} m`}]:[{lat:HOME.lat,lng:HOME.lng,label:'🏠',cls:'home',popup:`<b>${esc(HOME.name)}</b>`}]).concat(cardData.map(({g,r,point,dist})=>({lat:point.lat,lng:point.lng,label:'🌾',cls:g.lvl==='100'?'gf':(g.lvl==='ded'?'gfded':'gfopt'),popup:`<b>${esc(g.n)}</b><br>${esc(LVL[g.lvl])}${dist!=null?`<br>◎ ${fmtDistance(dist)} od Ciebie`:''}${r?`<br>⭐ Google ${oneDec(r.rating)} · ${plInt(r.count)} opinii`:''}${g.fmStars!=null?`<br>⭐ FMGF ${oneDec(g.fmStars)} · ${plInt(g.fmCount)} ocen`:''}${g.fmHearts!=null?`<br>❤️ Bezpieczeństwo ${oneDec(g.fmHearts)} · ${plInt(g.fmSafetyCount)} ocen`:''}<br><a href="${esc(gmHref(g,r))}" target="_blank" rel="noopener">📍 Google Maps</a>${g.fmUrl?` · <a href="${esc(g.fmUrl)}" target="_blank" rel="noopener">FMGF</a>`:''}`})));
  makeMap('gfmap',pts,{interactive:true,line:false});
  bindRefresh();
}

/* ---------- v20: KAWA, WYPIEKI, MAPA I OCENY GOOGLE ---------- */
function googleRatingHTML(p){
  if(p.rating==null||p.reviews==null) return `<div class="google-rating google-unconfirmed"><b>⭐ Google Maps:</b> brak potwierdzonego snapshotu średniej i liczby opinii (${esc(p.ratingChecked||CD.checked||'brak daty')}). Otwórz kartę lokalu, aby sprawdzić aktualny wynik.</div>`;
  const src=p.ratingSource?` · <a target="_blank" rel="noopener" href="${esc(p.ratingSource)}">źródło oceny</a>`:'';
  return `<div class="google-rating"><b>⭐ Google ${oneDec(p.rating)}</b><span>💬 ${plInt(p.reviews)} opinii</span><small>snapshot ${esc(p.ratingChecked||CD.checked)}${src}</small></div>`;
}
function coffeeCard(p,st){
  return `<article class="coffee-card ${st[p.id]?'done':''}">
   <div class="coffee-head"><input type="checkbox" data-cafe-id="${esc(p.id)}" ${st[p.id]?'checked':''} aria-label="Odwiedzone">
    <div><div class="title">${p.iconic?'⭐ ':''}${esc(p.n)}</div><div class="place">${esc(p.kind)} · 📍 ${esc(p.address)}</div></div></div>
   <div class="tags"><span class="tag coffee-hours">🕒 ${esc(p.hours)}</span>${p.iconic?'<span class="tag coffee-iconic">kultowe / wyróżniające się</span>':'<span class="tag coffee-practical">praktyczny przystanek</span>'}</div>
    ${googleRatingHTML(p)}
    <div class="known-for"><b>☕ Z czego słynie</b>${esc(p.known)}</div>
   <div class="coffee-fit"><b>Jak pasuje do planu:</b> ${esc(p.fit)}</div>
   <div class="btns"><a class="btn" target="_blank" rel="noopener" href="${gPlace(p.q)}">📍 Google Maps</a><a class="btn alt" target="_blank" rel="noopener" href="${gRoute(p.q,'walking')}">🧭 Trasa</a><a class="btn alt" target="_blank" rel="noopener" href="${esc(p.source)}">Źródło / godziny</a></div>
  </article>`;
}
function nearbyBakeryCard(p,st){
  return `<article class="coffee-card bakery-card ${st[p.id]?'done':''}">
   <div class="coffee-head"><input type="checkbox" data-cafe-id="${esc(p.id)}" ${st[p.id]?'checked':''} aria-label="Odwiedzone">
    <div><div class="title">${esc(p.n)}</div><div class="place">📍 ${esc(p.address)}</div><div class="coffee-priority">${esc(p.priority)}</div></div></div>
   <div class="walk-from-home">🚶 <b>Od noclegu:</b> ${esc(p.walk)}</div>
    <div class="meta">🕒 <b>Godziny:</b> ${esc(p.hours)}</div>
    ${googleRatingHTML(p)}
   <div class="bakery-products"><div><b>🥐 Słodkie</b>${esc(p.sweet)}</div><div><b>🥨 Wytrawne</b>${esc(p.savory)}</div></div>
   <div class="btns"><a class="btn" target="_blank" rel="noopener" href="${gPlace(p.q)}">📍 Google Maps</a><a class="btn alt" target="_blank" rel="noopener" href="${gRouteFrom(HOME.q,p.q,'walking')}">🏠 Trasa z noclegu</a><a class="btn alt" target="_blank" rel="noopener" href="${esc(p.source)}">Źródło / godziny</a></div>
  </article>`;
}
function homeCafeCard(p,st){
  return `<article class="coffee-card home-cafe-card ${st[p.id]?'done':''}">
    <div class="coffee-head"><input type="checkbox" data-cafe-id="${esc(p.id)}" ${st[p.id]?'checked':''} aria-label="Odwiedzone">
     <div><div class="title">${p.iconic?'⭐ ':''}${esc(p.n)}</div><div class="place">${esc(p.kind)} · 📍 ${esc(p.address)}</div></div></div>
    <div class="walk-from-home">🚶 <b>Od noclegu:</b> ${esc(p.walk)}</div>
    <div class="meta">🕒 <b>Godziny:</b> ${esc(p.hours)}</div>
    ${googleRatingHTML(p)}
    <div class="known-for"><b>☕ Z czego słynie</b>${esc(p.known)}</div>
    <div class="coffee-fit"><b>Dlaczego na liście:</b> ${esc(p.fit)}</div>
    <div class="btns"><a class="btn" target="_blank" rel="noopener" href="${gPlace(p.q)}">📍 Google Maps</a><a class="btn alt" target="_blank" rel="noopener" href="${gRouteFrom(HOME.q,p.q,'walking')}">🏠 Trasa z noclegu</a><a class="btn alt" target="_blank" rel="noopener" href="${esc(p.source)}">Źródło / godziny</a></div>
  </article>`;
}
function specialtyCafeCard(p,st){
  const methodClass=p.filterStatus==='confirmed'?'pour-confirmed':'pour-generic';
  const extraSources=[p.methodsSource?`<a class="btn alt" target="_blank" rel="noopener" href="${esc(p.methodsSource)}">Źródło metody</a>`:'',p.hoursSource?`<a class="btn alt" target="_blank" rel="noopener" href="${esc(p.hoursSource)}">Źródło godzin</a>`:''].join('');
  return `<article class="coffee-card specialty-card ${st[p.id]?'done':''}">
    <div class="coffee-head"><input type="checkbox" data-cafe-id="${esc(p.id)}" ${st[p.id]?'checked':''} aria-label="Odwiedzone">
     <div><div class="title">🫘 ${esc(p.n)}</div><div class="place">specialty coffee · 📍 ${esc(p.address)}</div><div class="coffee-priority">${esc(p.priority)}</div></div></div>
    <div class="walk-from-home">🚶 <b>Od noclegu:</b> ${esc(p.walk)}</div>
    <div class="meta">🕒 <b>Godziny:</b> ${esc(p.hours)}</div>
    ${googleRatingHTML(p)}
    <div class="specialty-about"><b>🫘 Dlaczego specialty</b>${esc(p.specialty)}</div>
    <div class="pour-over ${methodClass}"><b>💧 Kawa przelewowa</b>${esc(p.filter)}<div class="method-tags">${(p.methods||[]).map(m=>`<span>${esc(m)}</span>`).join('')}</div></div>
    <div class="coffee-fit"><b>Jak pasuje do planu:</b> ${esc(p.fit)}</div>
    <div class="btns"><a class="btn" target="_blank" rel="noopener" href="${gPlace(p.q)}">📍 Google Maps</a><a class="btn alt" target="_blank" rel="noopener" href="${gRouteFrom(HOME.q,p.q,'walking')}">🏠 Trasa z noclegu</a><a class="btn alt" target="_blank" rel="noopener" href="${esc(p.source)}">${esc(p.sourceLabel||'Źródło')}</a>${extraSources}</div>
  </article>`;
}
function bindCoffeeChecks(box,st){
  box.querySelectorAll('[data-cafe-id]').forEach(c=>c.onchange=()=>{
    if(c.checked) st[c.dataset.cafeId]=1; else delete st[c.dataset.cafeId];
    localStorage.setItem('cafesDone',JSON.stringify(st));
    c.closest('.coffee-card').classList.toggle('done',c.checked);
  });
}
function renderCoffee(){
  const box=document.getElementById('foodBody'),st=store('cafesDone',{});
  if(!CD.guide.length&&!CD.nearby.length&&!(CD.homeCafes||[]).length&&!(CD.specialty||[]).length){box.innerHTML='<div class="info i-rem">Brak danych kawiarni w tej paczce.</div>';return;}
  const switcher=`<div class="coffee-switch"><button data-cm="guide" class="${cafeMode==='guide'?'active':''}">☕ Kultowe kawiarnie</button><button data-cm="specialty" class="${cafeMode==='specialty'?'active':''}">🫘 Specialty i przelew</button><button data-cm="nearby" class="${cafeMode==='nearby'?'active':''}">🥐 Rano koło domu</button><button data-cm="home" class="${cafeMode==='home'?'active':''}">📍 Kawiarnie obok</button></div>`;
  if(cafeMode==='nearby'){
    box.innerHTML=`<h1>🥐 Poranne wypieki na wynos</h1>
      <div class="info i-gf"><b>Nocleg: Largo Proprio d'Avellino 4</b>Najbardziej praktyczne: <b>Ciorfito</b> na kawę + słodkie + prostą pizzę, <b>Coppola</b> po wytrawne pieczywo i <b>Capparelli</b> po klasyczne słodkości. Czasy i metry są wyraźnie oznaczonym szacunkiem z punktów adresowych; przycisk trasy uruchamia aktualny routing pieszy z noclegu.<br><b>Oceny:</b> ${esc(CD.ratingsNote||'sprawdź datę na karcie')} Jeśli snapshotu nie udało się potwierdzić, karta mówi o tym wprost.</div>
      ${switcher}${mapHTML('nearbyBakeryMap',false)}${CD.nearby.map(p=>nearbyBakeryCard(p,st)).join('')}`;
    bindCoffeeChecks(box,st);
    const pts=[{lat:HOME.lat,lng:HOME.lng,label:'🏠',cls:'home',popup:`<b>${esc(HOME.name)}</b>`}].concat(CD.nearby.filter(p=>p.lat!=null&&p.lng!=null).map(p=>({lat:p.lat,lng:p.lng,label:'🥐',cls:'bakery',popup:`<b>${esc(p.n)}</b><br>${esc(p.address)}${p.rating!=null?`<br>⭐ Google ${oneDec(p.rating)} · ${plInt(p.reviews)} opinii`:''}<br><a href="${gPlace(p.q)}" target="_blank">📍 Google Maps</a>`})));
    makeMap('nearbyBakeryMap',pts,{interactive:true,line:false}); bindRefresh();
  }else if(cafeMode==='specialty'){
    const list=(CD.specialty||[]);
    box.innerHTML=`<h1>🫘 Specialty coffee i kawa przelewowa</h1>
      <div class="cost">${list.length} sprawdzonych miejsc · ${list.filter(p=>p.filterStatus==='confirmed').length} z potwierdzoną konkretną metodą przelewową</div>
      <div class="info i-gf"><b>Najprostszy wybór:</b> <b>Diaz Microtorrefazione</b> jest kilka minut od noclegu i ma potwierdzone V60. <b>Caffè Sansone</b> ma najszerszą potwierdzoną listę metod, a <b>Ventimetriquadri</b> najlepiej połączyć z sobotą na Vomero.<br><b>Weryfikacja:</b> ${esc(CD.specialtyNote||'dostępność metody sprawdź na miejscu')} Oceny Google są pokazane tylko tam, gdzie udało się potwierdzić średnią i liczbę opinii ze wskazanym źródłem i datą.</div>
      ${switcher}${mapHTML('specialtyCafeMap',false)}${list.map(p=>specialtyCafeCard(p,st)).join('')}`;
    bindCoffeeChecks(box,st);
    const pts=[{lat:HOME.lat,lng:HOME.lng,label:'🏠',cls:'home',popup:`<b>${esc(HOME.name)}</b>`}].concat(list.map(p=>({lat:p.lat,lng:p.lng,label:'🫘',cls:'specialty',popup:`<b>${esc(p.n)}</b><br>${esc(p.address)}<br>${p.rating!=null?`⭐ Google ${oneDec(p.rating)} · ${plInt(p.reviews)} opinii<br>`:''}💧 ${esc((p.methods||[]).join(' · '))}<br>${esc(p.walk)}<br><a href="${gPlace(p.q)}" target="_blank">📍 Google Maps</a>`})));
    makeMap('specialtyCafeMap',pts,{interactive:true,line:false}); bindRefresh();
  }else if(cafeMode==='home'){
    const list=(CD.homeCafes||[]).slice().sort((a,b)=>(b.reviews||0)-(a.reviews||0));
    box.innerHTML=`<h1>📍 Dobra kawa blisko domu</h1>
      <div class="cost">${list.length} miejsc · Google ≥ 4,2 · kolejność wg liczby opinii</div>
      <div class="info i-gf"><b>Jak wybrano:</b> tylko miejsca w krótkim spacerze od Largo Proprio d'Avellino 4, ze średnią Google co najmniej 4,2 i potwierdzoną liczbą opinii. To kompromis „blisko i dobrze”, a nie ranking całego Neapolu. <b>Ciorfito</b> i <b>Bar Nilo</b> są najlepsze na bardzo wczesny start; <b>Intra Moenia</b> dopiero od 10:00.<br><b>Dane:</b> ${esc(CD.ratingsNote||'sprawdź datę na karcie')}</div>
      ${switcher}${mapHTML('homeCafeMap',false)}${list.map(p=>homeCafeCard(p,st)).join('')}`;
    bindCoffeeChecks(box,st);
    const pts=[{lat:HOME.lat,lng:HOME.lng,label:'🏠',cls:'home',popup:`<b>${esc(HOME.name)}</b>`}].concat(list.map(p=>({lat:p.lat,lng:p.lng,label:'☕',cls:'coffee',popup:`<b>${esc(p.n)}</b><br>⭐ Google ${oneDec(p.rating)} · ${plInt(p.reviews)} opinii<br>${esc(p.walk)}<br><a href="${gPlace(p.q)}" target="_blank">📍 Google Maps</a>`})));
    makeMap('homeCafeMap',pts,{interactive:true,line:false}); bindRefresh();
  }else{
    const areas=CD.areas.length?CD.areas:[['all','Wszystkie']];
    const list=cafeArea==='all'?CD.guide:CD.guide.filter(p=>p.area===cafeArea);
    box.innerHTML=`<h1>☕ Kawa i kultowe kawiarnie</h1>
      <div class="cost">${CD.guide.length} sprawdzonych punktów · dane i godziny: ${esc(CD.checked)}</div>
      <div class="info i-gf"><b>Co tu jest, a czego nie ma</b>Lista łączy miejsca kultowe z uczciwie oznaczonymi punktami praktycznymi w Pompejach, Paestum i Salerno. Jeśli źródła godzin się różnią, karta pokazuje rozbieżność zamiast zgadywać. Przed dłuższym objazdem otwórz Google Maps.<br><b>Oceny:</b> ${esc(CD.ratingsNote||'sprawdź datę na karcie')} Niepotwierdzone wyniki nie są zgadywane.</div>
     ${switcher}<div class="cats coffee-areas">${areas.map(([k,v])=>`<button data-ca="${esc(k)}" class="${cafeArea===k?'active':''}">${esc(v)}</button>`).join('')}</div>
     ${mapHTML('coffeeMap',false)}${list.map(p=>coffeeCard(p,st)).join('')}
     ${cafeArea==='salerno'&&CD.salernoClosedTuesday.length?`<div class="info i-rem"><b>We wtorek nie planuj:</b>${CD.salernoClosedTuesday.map(x=>`<br>• ${esc(x)}`).join('')}</div>`:''}`;
    bindCoffeeChecks(box,st);
    const pts=[{lat:HOME.lat,lng:HOME.lng,label:'🏠',cls:'home',popup:`<b>${esc(HOME.name)}</b>`}].concat(list.map(p=>({lat:p.lat,lng:p.lng,label:'☕',cls:p.iconic?'coffee':'coffee-practical',popup:`<b>${esc(p.n)}</b><br>${esc(p.address)}${p.rating!=null?`<br>⭐ Google ${oneDec(p.rating)} · ${plInt(p.reviews)} opinii`:'<br>⭐ Google: brak potwierdzonego snapshotu'}<br>${esc(p.hours)}<br><a href="${gPlace(p.q)}" target="_blank">📍 Google Maps</a>`})));
    makeMap('coffeeMap',pts,{interactive:true,line:false}); bindRefresh();
  }
  box.querySelectorAll('[data-cm]').forEach(b=>b.onclick=()=>{cafeMode=b.dataset.cm;localStorage.setItem('cafeMode',cafeMode);render();});
  box.querySelectorAll('[data-ca]').forEach(b=>b.onclick=()=>{cafeArea=b.dataset.ca;localStorage.setItem('cafeArea',cafeArea);render();});
}

/* ---------- JEDZENIE: kultowe miejsca + kawa + smaki ---------- */
function renderFood(){
  view.className='';
  view.innerHTML=`<div class="seg food-seg"><button data-m="hits" class="${foodMode==='hits'?'active':''}">🏆 Kultowe</button><button data-m="google" class="${foodMode==='google'?'active':''}">📈 Top 20</button><button data-m="coffee" class="${foodMode==='coffee'?'active':''}">☕ Kawa</button><button data-m="taste" class="${foodMode==='taste'?'active':''}">✅ Smaki</button></div><div id="foodBody"></div>`;
  view.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{foodMode=b.dataset.m;localStorage.setItem('foodMode',foodMode);render();});
  if(foodMode==='hits') renderHits(); else if(foodMode==='google') renderGoogleTop20(); else if(foodMode==='coffee') renderCoffee(); else renderTaste();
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
      <div class="tags"><span class="tag">⭐ ${esc(h.score)}</span><span class="tag ${h.gfok?'gfok':(h.gfstatus?'gfopt':'gfno')}">${esc(h.gfstatus||(h.gfok?'🌾 Żona też zje':'Tylko dla Ciebie'))}</span>${guideTagsHTML(h.n,h.a)}${extraBadgesHTML(h.n,h.a)}</div></div></div>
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
function renderGoogleTop20(){
  const box=document.getElementById('foodBody'), st=store('googleTop20Done',{});
  const fmtReviews=h=>(h.exact?'': '≈')+new Intl.NumberFormat('pl-PL').format(h.reviews);
  const gfClass=h=>h.gf==='ded'?'lvl-ded':(h.gf==='avoid'?'gfno':'gfunknown');
  const gfLabel=h=>h.gf==='ded'?'🌾 GF: osobny piec / kuchnia':(h.gf==='avoid'?'⚠️ GF: niepotwierdzone / nie dla celiaka':'❔ GF: brak danych w aplikacji');
  const done=GOOGLE_TOP20.filter(h=>st[h.id]).length;
  box.innerHTML=`<h1>📈 TOP 20 – najwięcej opinii Google</h1>
   <div class="cost">Odwiedzone: <b>${done}</b> z ${GOOGLE_TOP20.length} · ranking wg liczby opinii malejąco</div>
   <div class="info i-gf"><b>Snapshot: 08.12.2026</b>Dokładne liczby pochodzą z eksportu Google Places zapisanego w aplikacji; znak ≈ oznacza wartość zaokrągloną z publicznego rankingu opartego na Google Maps. Status GF pochodzi wyłącznie z istniejącej bazy aplikacji – „brak danych” nie oznacza, że lokal jest bezpieczny.</div>
   ${mapHTML('googlemap',false)}
   ${GOOGLE_TOP20.map(h=>`<div class="gfcard ${st[h.id]?'done':''}">
     <div class="hd"><input type="checkbox" data-id="${h.id}" ${st[h.id]?'checked':''} aria-label="Byłem">
      <div class="rank">${h.rank}</div><div style="flex:1;min-width:0"><div class="title">${esc(h.n)}</div><div class="place">📍 ${esc(h.a)}</div>
      <div class="tags"><span class="tag">⭐ ${esc(h.rating)}</span><span class="tag">💬 ${fmtReviews(h)} opinii</span><span class="tag ${gfClass(h)}">${gfLabel(h)}</span>${guideTagsHTML(h.n,h.a)}${extraBadgesHTML(h.n,h.a)}</div></div></div>
     <div class="gfstatus ${gfClass(h)}">${esc(h.gfText)}</div>
     <div class="btns"><a class="btn" target="_blank" href="${gPlace(h.q)}">📍 Google Maps</a><a class="btn alt" target="_blank" href="${gRoute(h.q,'walking')}">🧭 Trasa</a><a class="btn alt" target="_blank" href="${aPlace(h.q)}">Apple Maps</a></div>
    </div>`).join('')}
   <div class="ac-row"><b>Kontrola granicy TOP 20:</b><br><span class="d">Pizzeria Trianon ma 6 272 opinie w eksporcie i pozostaje tuż poza rankingiem, za Pizzerią Porzio (≈6,3 tys.). Pozycje 19–20 mogą zamienić się wraz z nowymi opiniami.</span></div>`;
  box.querySelectorAll('.gfcard input').forEach(c=>c.onchange=()=>{ if(c.checked) st[c.dataset.id]=1; else delete st[c.dataset.id]; localStorage.setItem('googleTop20Done',JSON.stringify(st)); c.closest('.gfcard').classList.toggle('done',c.checked); });
  const pts=[{lat:HOME.lat,lng:HOME.lng,label:'🏠',cls:'home',popup:`<b>${esc(HOME.name)}</b>`}].concat(GOOGLE_TOP20.filter(h=>h.lat!=null).map(h=>({lat:h.lat,lng:h.lng,label:h.rank,cls:h.gf==='ded'?'gfded':(h.gf==='avoid'?'hit':'top'),popup:`<b>#${h.rank} ${esc(h.n)}</b><br>⭐ ${esc(h.rating)} · ${fmtReviews(h)} opinii<br>${esc(gfLabel(h))}<br><a href="${gPlace(h.q)}" target="_blank">📍 Google Maps</a>`})));
  makeMap('googlemap',pts,{interactive:true,line:false});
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
function moreModeSwitchHTML(){
  return `<div class="more-mode-switch"><button data-more-mode="all" class="${moreMode==='all'?'active':''}">✅ Wszystko</button><button data-more-mode="artecard" class="${moreMode==='artecard'?'active':''}">🎟 Artecard – pewność</button></div>`;
}
function v24StatusClass(status){return status==='free'||status==='included'?'ok':(status==='discount'?'discount':(status==='out'?'out':'unknown'));}
function artecardV24HTML(){
  const a=window.V24&&V24.artecard; if(!a) return '<div class="info i-rem">Brak danych Artecard v24.</div>';
  const row=x=>`<article class="arte-proof ${v24StatusClass(x.status)}"><div class="arte-proof-head"><span>${esc(x.day)}</span><b>${esc(x.label)}</b></div><h3>${esc(x.route||x.name)}</h3><p>${esc(x.note)}</p></article>`;
  return `<section class="artecard-v24">
    <div class="arte-hero"><span>ZWERYFIKOWANE ${esc(V24.checked)}</span><h1>🎟 ${esc(a.name)}</h1><p>${esc(a.price)} · ${esc(a.valid)}</p></div>
    <div class="arte-activation"><b>Aktywacja zgodna z planem</b>${esc(a.activation)}</div>
    <div class="arte-rules">${a.rules.map(r=>`<div><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join('')}</div>
    <h2>🚆 Jakie przejazdy obejmuje karta</h2>
    <div class="arte-two-col"><div class="arte-list included"><h3>✓ Środki objęte</h3><ul>${a.transportIncluded.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="arte-list excluded"><h3>✕ Wyłączone wprost</h3><ul>${a.transportExcluded.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
    <div class="arte-warning"><b>Ważny warunek oficjalny</b>Transport jest ważny wyłącznie w celu dotarcia do miejsc objętych Artecard. Dlatego poniżej oddzielono przejazdy pewne od niepotwierdzonych.</div>
    <h2>Wasze przejazdy – dzień po dniu</h2><div class="arte-proof-grid">${a.plannedRides.map(row).join('')}</div>
    <h2>Wasze atrakcje – co jest za 0 €, ze zniżką i poza kartą</h2><div class="arte-proof-grid">${a.attractions.map(row).join('')}</div>
    <div class="arte-legend"><span class="ok">potwierdzone / za 0 €</span><span class="discount">zniżka lub dopłata</span><span class="unknown">niepotwierdzone</span><span class="out">poza kartą</span></div>
    <details class="box arte-sources" open><summary>Oficjalne źródła</summary><div class="inner"><p>Niepotwierdzone elementy są oznaczone zamiast zgadywania. Przy kasie lub w pojeździe pokaż tę kartę tylko jako notatkę – dokumentem przejazdu pozostaje QR w aplikacji Artecard.</p>${a.sources.map(s=>`<a target="_blank" rel="noopener" href="${esc(s[1])}">${esc(s[0])} ›</a>`).join('')}</div></details>
  </section>`;
}
function renderMore(){
  view.className='';
  if(moreMode==='artecard'){
    view.innerHTML=moreModeSwitchHTML()+artecardV24HTML()+`<p class="d version-v24">Wersja aplikacji: v25 · źródła sprawdzone ${esc(V24.checked)}.</p>`;
    view.querySelectorAll('[data-more-mode]').forEach(b=>b.onclick=()=>{moreMode=b.dataset.moreMode;localStorage.setItem('moreMode',moreMode);render();});
    return;
  }
  const st=store('todo',{}); TODO.filter(t=>t.done&&st[t.id]===undefined).forEach(t=>st[t.id]=true); localStorage.setItem('todo',JSON.stringify(st));
  view.innerHTML=moreModeSwitchHTML()+criticalInfoHTML()+weatherPanelHTML()+`<h1>Do zrobienia przed wyjazdem</h1>`+TODO.map(t=>`
   <label class="todo ${st[t.id]?'done':''}"><input type="checkbox" data-id="${t.id}" ${st[t.id]?'checked':''}>
    <div><div class="t">${esc(t.t)}</div><div class="d">${esc(t.d)}</div><a href="${t.l}" target="_blank">Otwórz ›</a></div></label>`).join('')+
   transportAllHTML()+
   `<h1 style="margin-top:22px">🎟 Campania Artecard 3 giorni</h1>
   <div class="legend"><span class="tag ac-free">DARMOWE</span><span class="tag ac-discount">ZNIŻKA</span><span class="tag ac-transport">W cenie</span><span class="tag ac-out">Poza kartą</span></div>`+
   ARTECARD.map(r=>`<div class="ac-row"><b>${esc(r[0])}</b><br>${esc(r[1])}</div>`).join('')+
    `<div class="btns"><a class="btn" target="_blank" href="${LINKS.artecard}">Strona Artecard</a></div>
     ${awardAuditHTML()}
     ${guideAuditHTML()}
       <p class="d" style="margin-top:20px;color:#888">Wersja aplikacji: v25 · baza: pełna v24 · poranne teksty czytane polskim głosem iPhone'a z wyborem głosu, regulacją tempa i sterowaniem pauza/wznów/stop; 6 nagrań MP3 pozostaje jako zapas offline · zweryfikowana karta „Artecard – pewność” · mapy tras Pompejów · zweryfikowane współrzędne wszystkich punktów · Master mapa wszystkich istniejących punktów z filtrami, rozróżnieniem ikon, linkami do Google Maps i przyciskiem lokalizacji · 122 lokale GF · karta „Kawa”: specialty coffee i potwierdzone metody przelewowe, kultowe kawiarnie, snapshoty ocen Google, mapa porannych piekarni i dobre kawiarnie blisko noclegu · Karta Celiaka · ważne informacje · pogoda i Wezuwiusz · Routard / nagrody GF / AIC · Transport Assistant · Michelin i Gault&amp;Millau · stadion · Vietri sul Mare · wszystkie wcześniejsze filtry, mapy, oceny i dane zachowane.</p>`;
  view.querySelectorAll('[data-more-mode]').forEach(b=>b.onclick=()=>{moreMode=b.dataset.moreMode;localStorage.setItem('moreMode',moreMode);render();});
  view.querySelectorAll('.todo input').forEach(c=>c.onchange=()=>{st[c.dataset.id]=c.checked;localStorage.setItem('todo',JSON.stringify(st));c.closest('.todo').classList.toggle('done',c.checked);});
  const guideFilter=document.getElementById('guideFilter'); if(guideFilter) guideFilter.oninput=()=>{const q=fold(guideFilter.value);document.querySelectorAll('#guideFullTable tbody tr').forEach(r=>r.hidden=q&&!fold(r.textContent).includes(q));};
  const weatherRefresh=document.getElementById('weatherRefresh'); if(weatherRefresh) weatherRefresh.onclick=()=>refreshWeather(true);
  refreshWeather(false);
}

function render(){
  morningSpeech.stop(false);
  destroyMaps();
  renderTabs();
  ({plan:renderPlan,map:renderMap,gf:renderGF,food:renderFood,more:renderMore})[page]();
  document.querySelectorAll('.bottom button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
}
document.querySelectorAll('.bottom button').forEach(b=>b.onclick=()=>{page=b.dataset.page;render();window.scrollTo(0,0);});
setupCeliacCard();
render();
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
