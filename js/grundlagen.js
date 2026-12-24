// Sunseal · Grundlagen: Zeichenfläche, kleine Helfer, Spielzustand, Einstellungen
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig.
const cv=document.getElementById('cv'),g=cv.getContext('2d');
const UI=document.getElementById('ui');
let W=320;const H=240,T=16; // W: am PC breiter (pc.js), im Kampf und am Handy immer 320
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const sleep=ms=>new Promise(r=>setTimeout(r,typeof spdF==='function'?ms*spdF():ms));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let now=0,S=null,mode='title',busy=false,pending=null,fade=0,B=null,GL=0,muted=false;
const OPT={mus:3,sfx:4,txt:1,fast:0,vib:1,wx:1,amb:1,fsm:0,uw:1};
try{Object.assign(OPT,JSON.parse(localStorage.getItem('sonnensiegel-opt')||'{}'))}catch(e){}
const VOL=[0,.25,.5,.75,1],musVol=()=>muted?0:VOL[OPT.mus]*.96,fastB=()=>mode==='battle'&&OPT.fast,spdF=()=>mode==='battle'?[1,.55,.33][OPT.fast]||1:1;
function saveOpt(){try{localStorage.setItem('sonnensiegel-opt',JSON.stringify(OPT))}catch(e){}if(MB&&AC)MB.gain.setTargetAtTime(musVol(),AC.currentTime,.05)}
const FL={};
