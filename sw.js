// Offline-Cache für Sunseal
// Bei jedem Release beide Zahlen hochzählen: C hier und ?v= in index.html (Spielteile und stil.css)
<<<<<<< HEAD
const C='sonnensiegel-v153',V='?v=153';
const TEILE=['grundlagen','texte','klang','figuren','daten','waffen','karten','welt','kampf','faehigkeiten','story','tagebuch','gefaehrten','ende','mutter','fraktion','saat','aurelian','tarektag','neufiguren','nachtwesen','wolfsritter','abspann','grossfiguren','gegnerbilder','helden','kaela','werwolf','orte','bund','schmiede','schmelze','wolfsgestalt','heilkunst','bundrede','hauptsitz','hauptziel','landschaft','natur','gebaeude','finalhoehle','kampfgrund','kampforte','menue','verfolgen','nebenfiguren','auftritt','herkunft','imperia','ultimates','bossangriffe','techniken','kuenste','wirkungen','noxwolf','lagerfeuer','reiterjagd','gefaehrtengegner','gefaehrtenkapitel','atempause','unterstadt','aufstand','ortswandel','kopfgeldgegner','kopfgeld','waechterbilder','waechterkampf','aelis','waechter','rhovan','taverne','klosterleben','silbergilde','weissdorngilde','gildenruestung','gilden','gildenwerk','gildenhand','gildenfaehrte','gildenhandel','gildenschluss','stadtplatz','monsterbuch','sense','unterwegs','fraktionsmusik','titelchor','anime','rhovanbild','licht','pc','kapitel','vampirbild','vampir','hasel','haselstory','kampfhilfe','update','offeneaugen','elemente','start'].map(n=>'js/'+n+'.js'+V);
=======
const C='sonnensiegel-v154',V='?v=154';
const TEILE=['grundlagen','texte','klang','figuren','daten','waffen','karten','welt','kampf','faehigkeiten','story','tagebuch','gefaehrten','ende','mutter','fraktion','saat','aurelian','tarektag','neufiguren','nachtwesen','wolfsritter','abspann','grossfiguren','gegnerbilder','helden','kaela','werwolf','orte','bund','schmiede','schmelze','wolfsgestalt','heilkunst','bundrede','hauptsitz','hauptziel','landschaft','gebaeude','finalhoehle','kampfgrund','kampforte','menue','verfolgen','nebenfiguren','auftritt','herkunft','imperia','ultimates','bossangriffe','techniken','kuenste','wirkungen','noxwolf','lagerfeuer','reiterjagd','gefaehrtengegner','gefaehrtenkapitel','atempause','unterstadt','aufstand','ortswandel','kopfgeldgegner','kopfgeld','waechterbilder','waechterkampf','aelis','waechter','rhovan','taverne','klosterleben','silbergilde','weissdorngilde','gildenruestung','gilden','gildenwerk','gildenhand','gildenfaehrte','gildenhandel','gildenschluss','monsterbuch','sense','unterwegs','fraktionsmusik','titelchor','anime','rhovanbild','licht','pc','kapitel','vampirbild','vampir','hasel','haselstory','kampfhilfe','update','offeneaugen','elemente','start'].map(n=>'js/'+n+'.js'+V);
>>>>>>> origin/main
const FILES=['./','index.html','neues.json'+V,'stil.css'+V,...TEILE,'musik/titelchor.mp3','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','icon-192.png'+V,'apple-touch-icon.png'+V,'fonts.css','fonts/CHylV-3HFUT7aC4iv1TxGDR9Jn0Eiw.woff2','fonts/CHylV-3HFUT7aC4iv1TxGDR9JnMEi1lR.woff2','fonts/CHylV-3HFUT7aC4iv1TxGDR9JnkEi1lR.woff2','fonts/XRXV3I6Li01BKofINeaB.woff2','fonts/XRXV3I6Li01BKofIO-aBXso.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>f==='./'||f==='index.html'?new Request(f,{cache:'reload'}):f))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // Nachsehen, ob es eine neue Version gibt (js/update.js): immer direkt ins Netz, nie merken
  if(new URL(e.request.url).searchParams.has('neu')||e.request.cache==='reload')return;
  const put=res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res};
  // Seite selbst: zuerst aus dem Netz (damit Updates ankommen), sonst aus dem Cache
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(put).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(put)));
});
