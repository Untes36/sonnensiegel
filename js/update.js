// Sunseal · Hinweis auf eine neue Version: kleiner Knopf im Titelbild und auf der Karte
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach vampir.js, vor start.js).
/* Die eigene Nummer steht hinter ?v= am eigenen Dateinamen. Nachgesehen wird in der index.html im Netz, denn genau die kommt beim Neuladen.
   Der Knopf zeigt sich nur, wenn gerade nichts läuft. Neu geladen wird nur, wenn der Spielstand vorher sicher gespeichert ist.
   sw.js lässt Anfragen mit ?neu= durch, damit hier nie eine gemerkte Antwort ankommt. */
const VNR=+(/[?&]v=(\d+)/.exec(document.currentScript&&document.currentScript.src||'')||[0,0])[1];
const UPD={neu:0,zuletzt:-1e9,ruhe:0,offen:false,el:null,an:false};
const UPD_ALLE=10*60e3,UPD_MIN=60e3,UPD_SPAETER=30*60e3;
const updSeite=()=>location.pathname;
const updNr=t=>+(/js\/update\.js\?v=(\d+)/.exec(t)||[0,0])[1];
// Liegt im Netz eine höhere Nummer? Ohne Verbindung passiert einfach nichts.
async function updPruefen(){
  if(!VNR||!location.protocol.startsWith('http')||performance.now()-UPD.zuletzt<UPD_MIN)return;
  UPD.zuletzt=performance.now();
  try{const r=await fetch(updSeite()+'?neu='+Date.now(),{cache:'no-store'});if(!r.ok)return;
    const n=updNr(await r.text());if(n>VNR&&n>UPD.neu){UPD.neu=n;UPD.ruhe=0}}catch(e){}
}
const updDa=()=>UPD.neu>VNR;
function updFrei(){
  if(UPD.offen||fade>.05)return false;
  if(mode==='title'){const t=UI.querySelector('.card.ttl');return stack.length===1&&!!t&&t.style.visibility!=='hidden'}
  return mode==='walk'&&!!S&&!busy&&!stack.length&&!P.moving&&!S.rb&&!S.tt;
}
// Läuft in jedem Bild (Aufruf in js/start.js). Beim Laufen bleibt der Knopf stehen, damit er nicht flackert.
function updTick(){
  if(!updDa())return;
  const an=performance.now()>=UPD.ruhe&&(updFrei()||UPD.an&&mode==='walk'&&P.moving&&!busy&&!stack.length);
  if(!UPD.el){
    const b=UPD.el=document.createElement('button');b.type='button';b.className='neuv nt';
    b.addEventListener('pointerdown',e=>e.stopPropagation());
    b.addEventListener('click',e=>{e.stopPropagation();b.blur();updOeffnen()});
    document.getElementById('screen').appendChild(b);
  }
  if(an===UPD.an)return;
  UPD.an=an;if(an)UPD.el.innerHTML=`<i aria-hidden="true">↻</i>${esc(gT('Neue Version'))}${PC.an?' <kbd>U</kbd>':''}`;
  UPD.el.classList.toggle('an',an);
}
function updOeffnen(){
  if(!updDa()||!updFrei())return;
  if(mode==='walk')run(updFrage);else updFrage();
}
async function updFrage(){
  const t=mode==='title'&&UI.querySelector('.card.ttl');
  UPD.offen=true;if(t)t.style.visibility='hidden';
  try{
    if(await ask('Eine neue Version des Spiels ist da. Dein Spielstand bleibt erhalten.',['Jetzt aktualisieren','Später'])===0)await updLaden();
    else UPD.ruhe=performance.now()+UPD_SPAETER;
  }finally{UPD.offen=false;if(t)t.style.visibility=''}
}
async function updLaden(){
  // Im Titelbild läuft kein Spiel, dort darf auch nichts überschrieben werden
  if(mode==='walk'&&!save())return say('','Speichern ist in diesem Browser nicht möglich.');
  let n=0;
  // Holt die neue Seite schon jetzt und ersetzt damit die gemerkte alte
  try{const r=await fetch(updSeite(),{cache:'reload'});if(r.ok)n=updNr(await r.text())}catch(e){}
  if(n<=VNR){UPD.ruhe=performance.now()+UPD_MIN*5;return say('','Die neue Version lässt sich gerade nicht laden. Versuche es in ein paar Minuten noch einmal.')}
  try{sessionStorage.setItem('sonnensiegel-neu',n)}catch(e){}
  location.reload();
  await new Promise(()=>{});// bis die Seite neu lädt, bleibt alles angehalten
}
// Nach dem Neuladen kurz bestätigen
try{if(sessionStorage.getItem('sonnensiegel-neu')){sessionStorage.removeItem('sonnensiegel-neu');setTimeout(()=>toast(`Aktualisiert auf Version ${VNR}`),900)}}catch(e){}
setTimeout(updPruefen,3000);
setInterval(()=>{if(!document.hidden)updPruefen()},UPD_ALLE);
// Am iPhone bleibt die App oft tagelang im Hintergrund offen: beim Zurückkommen gleich nachsehen
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updPruefen()});
addEventListener('pageshow',e=>{if(e.persisted)updPruefen()});
addEventListener('online',updPruefen);
addEventListener('keydown',e=>{if(e.code!=='KeyU'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||!UPD.an||!updFrei())return;e.preventDefault();updOeffnen()});
Object.assign(I18N_D,{'Neue Version':'New version','Eine neue Version des Spiels ist da. Dein Spielstand bleibt erhalten.':'A new version of the game is ready. Your save will be kept.','Jetzt aktualisieren':'Update now','Später':'Later',
 'Die neue Version lässt sich gerade nicht laden. Versuche es in ein paar Minuten noch einmal.':'The new version can’t be loaded right now. Please try again in a few minutes.',
 [`Aktualisiert auf Version ${VNR}`]:`Updated to version ${VNR}`});
