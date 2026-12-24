// Sunseal · Frauenchor im Titelmenü
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig.
/* Der Chor ist eine Tonaufnahme (musik/titelchor.mp3) und läuft im Takt über der Titelmusik T.title mit.
   Er singt zwei Durchgänge der Melodie: erst leise Akkorde, dann das ganze Lied. Wer T.title ändert, muss den Chor neu erzeugen.
   Die Aufnahme ist vorn und hinten um CHOR_RAND Sekunden verlängert, damit die Schleife auf jedem Gerät ohne Lücke läuft. */
const CHOR_LEN=128*60/76/2,CHOR_RAND=.4,CHOR_VOL=.76;
let CHOR=null,CHOR_BUF=null,CHOR_LAED=0; // CHOR = {q: Quelle, g: Lautstärke, mu: dazugehöriges Musikstück}
function chorLaden(){
  if(CHOR_LAED)return;CHOR_LAED=1;
  // Ohne Datei (zum Beispiel ohne Netz) bleibt es bei der Titelmusik; nach einer halben Minute neuer Versuch
  fetch('musik/titelchor.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ja,nein)=>AC.decodeAudioData(b,ja,nein))).then(b=>{CHOR_BUF=b}).catch(()=>setTimeout(()=>{CHOR_LAED=0},30000));
}
function chorTick(){
  const an=mode==='title'&&AC&&AC.state==='running'&&MU&&MU.name==='title';
  if(CHOR&&(!an||CHOR.mu!==MU)){const{q,g}=CHOR,t=AC.currentTime,v=g.gain.value;CHOR=null;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(v,t);g.gain.setTargetAtTime(0,t,.25);q.stop(t+2)}
  if(!an||CHOR||!musVol())return;
  if(!CHOR_BUF){chorLaden();return}
  const q=AC.createBufferSource(),g=AC.createGain(),t=Math.max(AC.currentTime+.05,MU.t0),seit=(t-MU.t0)%CHOR_LEN;
  q.buffer=CHOR_BUF;q.loop=true;q.loopStart=CHOR_RAND;q.loopEnd=CHOR_RAND+CHOR_LEN;
  g.gain.value=0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(CHOR_VOL,t+(seit>.5?1.5:.05));
  q.connect(g).connect(MB);q.start(t,CHOR_RAND+seit);CHOR={q,g,mu:MU};
}
{const alt=music;music=function(name){alt(name);try{chorTick()}catch(e){}}}
