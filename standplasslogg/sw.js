// Offline: appen lagres på telefonen ved første besøk og virker uten dekning på standplass.
// Øk versjonen når index.html endres (og APPV i index.html til samme tall), så telefonene får varsel om ny utgave.
const V='standplasslogg-32';
const FILES=['./','index.html','live.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Nett først, så den nyeste utgaven brukes når det er dekning; lagret kopi ellers.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||/firebasedatabase\.app/.test(r.url))return;   // live-strømmen går rett til Firebase
  const same=new URL(r.url).origin===location.origin;
  e.respondWith(fetch(!same?r:r.mode==='navigate'?new Request(r.url,{cache:'no-cache',credentials:'same-origin'}):new Request(r,{cache:'no-cache'})).then(res=>{if(res.ok&&(same||/fonts\.(googleapis|gstatic)\.com/.test(r.url))){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
