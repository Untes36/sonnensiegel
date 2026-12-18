// Offline-Cache für Das Sonnensiegel
const C='sonnensiegel-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','fonts.css','fonts/CHylV-3HFUT7aC4iv1TxGDR9Jn0Eiw.woff2','fonts/CHylV-3HFUT7aC4iv1TxGDR9JnMEi1lR.woff2','fonts/CHylV-3HFUT7aC4iv1TxGDR9JnkEi1lR.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
