// Offline: appen lagres på telefonen ved første besøk og virker uten dekning på standplass.
// Øk versjonen når index.html endres, så telefonene henter den nye utgaven.
const V='standplasslogg-10';
const FILES=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Nett først, så den nyeste utgaven brukes når det er dekning; lagret kopi ellers.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const same=new URL(r.url).origin===location.origin;
  e.respondWith(fetch(r).then(res=>{if(res.ok&&(same||/fonts\.(googleapis|gstatic)\.com/.test(r.url))){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
