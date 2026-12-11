// Podnieś VERSION po każdej zmianie plików (np. napoli-v5), aby iPhone pobrał nową wersję.
const VERSION='napoli-v24-artecard-audio-pompeii';
const TILE_CACHE='tiles-v5';
const MAX_TILES=1500;
const REQUIRED=['./','./index.html','./style.css?v=24-arte-audio-pompeii','./app.js?v=24-arte-audio-pompeii','./v24.js?v=24-arte-audio-pompeii','./cafes.js?v=23-coordinates','./data.js?v=23-coordinates','./guides.js?v=18-safety-weather-awards','./transport.js?v=18-safety-weather-awards','./places.js?v=23-coordinates','./leaflet.js?v=12-map-fix','./leaflet.css?v=12-map-fix','./manifest.json?v=10','./gm-export.js?v=2','./gm-import.js?v=10','./audio/pt.mp3','./audio/sb.mp3','./audio/nd.mp3','./audio/pn.mp3','./audio/wt.mp3','./audio/sr.mp3'];
// Ikony nie sa czescia paczki v24: pozostaja bez zmian w repozytorium.
const OPTIONAL=['./icons/neapol-icon-180-v10.png','./icons/neapol-icon-192-v10.png','./icons/neapol-icon-512-v10.png'];
self.addEventListener('install',e=>{
  self.skipWaiting();
  // Brak krytycznego pliku (w tym transport.js) blokuje instalacje niepelnej wersji.
  // Brak ikony nie blokuje aktualizacji, bo uzytkownik pozostawia istniejace ikony w repo.
  e.waitUntil(caches.open(VERSION).then(c=>c.addAll(REQUIRED).then(()=>Promise.all(OPTIONAL.map(u=>c.add(u).catch(()=>{}))))));
});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==TILE_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
const isTile=u=>/tile\.openstreetmap\.org|tile\.openstreetmap\.fr/.test(u.hostname);
const isLib=u=>/cdn\.jsdelivr\.net|unpkg\.com/.test(u.hostname);
async function trim(){const c=await caches.open(TILE_CACHE);const k=await c.keys();for(let i=0;i<k.length-MAX_TILES;i++) await c.delete(k[i]);}
function timeout(ms,p){return new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);p.then(v=>{clearTimeout(t);res(v)},e=>{clearTimeout(t);rej(e)});});}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const url=new URL(e.request.url);
  if(isTile(url)){
    e.respondWith(caches.open(TILE_CACHE).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{ if(res&&(res.ok||res.type==='opaque')){c.put(e.request,res.clone()); trim();} return res; }))));
    return;
  }
  if(isLib(url)){
    e.respondWith(caches.open(VERSION).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{ if(res&&res.ok) c.put(e.request,res.clone()); return res; }))));
    return;
  }
  if(url.origin!==location.origin) return;
  e.respondWith(timeout(3000,fetch(e.request)).then(res=>{ if(res&&res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put(e.request,copy));} return res; })
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
