// Sunseal · Spielstand, Eingabe, Oberfläche, Porträts, Welt und Wetter
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig.
/* ---------- Spielstand ---------- */
// Autospeicher (alter Schlüssel bleibt gültig) und drei feste Plätze
const SAVEKEY='sonnensiegel-v1',SVK=i=>i?'sonnensiegel-s'+i:SAVEKEY,NSLOT=3;
function wrSave(k){if(!S)return false;try{S.at=Date.now();
  // Während einer Rückblende wird der Ort am Lagerfeuer gespeichert, nicht der Hof der Erinnerung
  const o=S.rb&&S.rbRet?{...S,map:S.rbRet.map,x:S.rbRet.x,y:S.rbRet.y,dir:S.rbRet.dir,rb:0,rbF:null,rbRet:null}:S;
  localStorage.setItem(k,JSON.stringify(o));return true}catch(e){return false}}
// Aus welchen Speicherplätzen der laufende Durchgang stammt oder in welche er gespeichert wurde
const SVPLATZ=new WeakMap();
function svMerk(st,k){let q=SVPLATZ.get(st);if(!q)SVPLATZ.set(st,q=new Set());q.add(k)}
// Neue Schwierigkeit sofort in diese Plätze eintragen, sonst gilt nach dem Laden wieder die alte.
// Nur dieser eine Wert ändert sich: Ort, Fortschritt und Zeitpunkt bleiben, wie sie gespeichert wurden.
function setDiff(v){S.diff=v;if(S.auR)S.auR.diff=v;
  for(const k of SVPLATZ.get(S)||[])try{const st=JSON.parse(localStorage.getItem(k));if(!st||!st.party)continue;st.diff=v;if(st.auR)st.auR.diff=v;localStorage.setItem(k,JSON.stringify(st))}catch(e){}}
function rdSave(k){try{const s=localStorage.getItem(k);const st=s?JSON.parse(s):null;if(!st||!st.party)return null;svMerk(st,k);return st}catch(e){return null}}
function save(){try{achCheck()}catch(e){}try{if(typeof tbCheck==='function')tbCheck()}catch(e){}const ok=wrSave(SAVEKEY);if(ok)svMerk(S,SAVEKEY);return ok}
function saveSlot(i){const ok=wrSave(SVK(i));if(ok)svMerk(S,SVK(i));save();return ok}
function allSaves(){const a=[];for(let i=0;i<=NSLOT;i++){const st=rdSave(SVK(i));if(st)a.push({i,st})}return a}
function loadSave(){let b=null;for(const x of allSaves())if(!b||(x.st.at||0)>(b.st.at||0))b=x;return b?b.st:null}
function fmtPT(ms){const m=Math.floor((ms||0)/60000);return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')+' h'}
function fmtAt(t){if(!t)return'';const d=new Date(t),p=n=>String(n).padStart(2,'0');return`${p(d.getDate())}.${p(d.getMonth()+1)}. ${p(d.getHours())}:${p(d.getMinutes())}`}
function svDesc(st){return`Kap. ${st.chap} · ${MAPS[st.map]?MAPS[st.map].name:''} · Stufe ${st.party[0].lv}`}
function svItems(withAuto){
  const it=[];
  for(let i=withAuto?0:1;i<=NSLOT;i++){const st=rdSave(SVK(i)),nm=i?'Platz '+i:'Automatisch';
    it.push(st?{l:`${nm} · ${svDesc(st)}`,r:`${fmtPT(st.pt)} · ${fmtAt(st.at)}`,st}:{l:`${nm} · leer`,r:'',dis:!!withAuto})}
  return it;
}
const MAT={gel:'Schleimgel',seide:'Spinnenseide',knochen:'Altknochen',hfeder:'Schwungfeder',panzer:'Krabbenpanzer',holz:'Schratholz',splitter:'Golemsplitter',schuppe:'Wyrmschuppe',drachen:'Drachenschuppe'};
const MATDROP={wurzler:'holz',tinte:'gel',archivar:'knochen',kraehe:'hfeder',kraehenkoenigin:'hfeder',aschhund:'knochen',aschwurm:'schuppe',sternkoloss:'splitter',sturmkoenigin:'hfeder',arenawyrm:'schuppe',knochenbanner:'knochen',dornmutter:'holz',schleim:'gel',schlick:'gel',kroete:'gel',spinne:'seide',skelett:'knochen',flatter:'hfeder',harpyie:'hfeder',krabbe:'panzer',schrat:'holz',golem:'splitter',wyrm:'schuppe'};
const RECIPE={w:[{g:80,m:{gel:2,knochen:1}},{g:180,m:{splitter:2,hfeder:2}},{g:350,m:{schuppe:2,splitter:2}}],
 a:[{g:80,m:{seide:2,gel:1}},{g:180,m:{panzer:2,holz:2}},{g:350,m:{schuppe:2,panzer:2}}],
 h:[{g:60,m:{knochen:2}},{g:150,m:{hfeder:2,seide:1}},{g:300,m:{schuppe:1,panzer:2}}]};
const upOf=id=>(S&&S.up&&S.up[id])||0;
const eqN=(id,m)=>EQ[id]?eqName(id,m)+(upOf(id)?' +'+upOf(id):''):'—';
function stats(m){const b=BASE[m.id],l=m.lv-1,q=b.gr;const s={mhp:Math.round(b.hp+q[0]*l),mmp:Math.round(b.mp+q[1]*l),atk:Math.round(b.atk+q[2]*l),def:Math.round(b.def+q[3]*l),mag:Math.round(b.mag+q[4]*l),spd:Math.round(b.spd+q[5]*l)};
  const e=m.eq||DEF_EQ[m.id];for(const k in e){const it=EQ[e[k]];if(it){s.atk+=it.atk||0;s.def+=it.def||0;s.mag+=it.mag||0;s.spd+=it.spd||0;const u=upOf(e[k]);if(u){if(it.s==='w'){if((it.mag||0)>(it.atk||0))s.mag+=3*u;else s.atk+=3*u}else if(it.s==='a'){s.def+=2*u;s.mag+=u}else{s.def+=u;s.spd+=u>1?1:0}}}}if(S&&S.pq&&S.pq[m.id]===2){s.mhp=Math.round(s.mhp*1.1);s.atk+=3;s.mag+=3}const ac=EQ[e.r];if(ac&&ac.fx==='lp')s.mhp=Math.round(s.mhp*1.15);if(ac&&ac.fx==='mp')s.mmp=Math.round(s.mmp*1.2);return s}
// So viele Risse braucht das Siegel, bevor Kael es abnehmen kann (vorher 6, war zu schnell erreicht)
const RISS_N=22;// David: mindestens 22 Risse, bis Kael die Wahrheit sehen kann
// Pro Kapitel kann das Siegel nur so weit springen. Mehr Zweifel schiebt Kael weg, sie zählen im nächsten Kapitel.
const RISS_CAP=[0,5,11,17,22];
function rissRaw(){return(S.riss||[]).length}
function rissCap(){return RISS_CAP[S&&S.chap]??RISS_N}
function riss(){return Math.min(rissRaw(),rissCap())}
// Was Kael bei jedem einzelnen Riss denkt
const RISS_K={vogel:'Ein Kinderspielzeug. Auf einem Schlachtfeld. Warum?',puppe:'Schatten nähen keine Puppen.',seite:'Das ist eine Kinderschrift. Schatten schreiben nicht.',brot:'Mara hat mir Brot gegeben. Für wen eigentlich?',
 logbuch:'Der Turm hat Flüchtlinge gezählt. Nicht Schatten.',brief:'Jorin. Er hatte einen Namen.',urkunde:'Neue Siedler. Für Häuser, die eben noch bewohnt waren.',buch:'Ilsa hat Kräuter gesammelt. Für Fieber.',
 kette:'Der Koloss war angekettet. Wer kettet einen Dämon an?',muschel:'Hauke hat Kinder über das Meer gebracht.',karte:'Gunnar hat Wege eingezeichnet. Fluchtwege.',gebet:'Oda betet für mich. Warum betet sie für mich?',
 amulett:'Branns Schwester. Mira. Er hat sie nie vergessen.',banner:'Kessel. Der Orden war hier. Nicht die Schatten.',landbuch:'Es steht alles hier. Jeder Name. Jedes Dorf.',gerd:'Gerd. Der Bäcker. Ich kenne ihn.',
 heilerin:'Sie sagt, meine Augen sind krank. Sie hat keine Angst.',bericht:'Ich habe die Wahrheit geschrieben. Warum fühlt es sich an wie Verrat?',boot:'Ich habe sie gehen lassen. Und das Siegel hat gezuckt.',
 torf:'Torfstecher. Vier Köpfe. Ich habe für Köpfe bezahlt bekommen.',morla:'Morla lacht über mein Licht. Und ich kann nicht antworten.',kreisbrief:'Der Orden hat den Kreis erfunden. Als Feind. Für mich.',
 sigrun:'Sigrun zündet ein Feuer für die, die nicht mehr da sind.',tarek:'Tarek hat sein Siegel zerbrochen. Und er sieht Menschen.',severus:'Er wusste es. Er wusste es die ganze Zeit.',brann:'Kessel. Brann war acht.',oda:'Lyra lebt. Oda weint. Und ich stehe dazwischen.'};
// Ruf bei den drei Glaubensrichtungen (neue Werte, alte Spielstände starten bei 0)
const RUF={ruf_orden:['orden','Ruf beim Orden'],ruf_kreis:['kreis','Ruf beim Alten Kreis'],kontakt_daemmerung:['daemmerung','Kontakt zur Dämmerung']};
function ruf(k){return(S&&S.flags&&S.flags[k])||0}
function addRuf(k,n){if(!S||!RUF[k])return;S.flags[k]=ruf(k)+n;toast(`${RUF[k][1]} ${n>0?'+':''}${n}`);
  if(!S.flags.h_ruf){S.flags.h_ruf=1;hintLater(`<h3>Ruf bei den Glaubensrichtungen</h3><p>Deine Entscheidungen verändern, wie der Sonnenorden, der Alte Kreis und die Letzte Dämmerung über Kael denken. Die drei Zeichen im Menü zeigen deinen Ruf.</p><p>Der Ruf entscheidet mit, wer zu dir hält und welches Ende du erreichst.</p>`)}}
// Hinweis zeigen, sobald gerade nichts anderes läuft
function hintLater(html){const f=()=>info(html);if(busy){const o=pending;pending=o?async()=>{await o();await f()}:f}else run(f)}
// Wer gehört zu welcher Glaubensrichtung (für das Zeichen am Namen)
const FAC_OF={Aurelian:'orden','Aurelian, der Hohepriester':'orden',Erzbischof:'orden',Ordensritter:'orden',Inquisitor:'orden','Bruder Benedikt':'orden','Inquisitor Kasimir':'orden',Ausrufer:'orden',
 'Mutter Hedda':'kreis','Wurzelhändler':'kreis',
 'Novizin Clara':'orden','Knappe Tobi':'orden','Wäscherin Ute':'kreis','Witwe Gesa':'kreis','Kapuzengestalt':'daemmerung','König Severus':'orden',Palastwache:'orden','Imperia':'daemmerung','Dämmerkultist':'daemmerung','Dämmerkultistin':'daemmerung'};
function symTag(name){const k=FAC_OF[name];return k?`<img class="sym" src="${symURL(k)}" alt="">`:''}
let RISSFX=0;
async function addRiss(k){
  S.riss=S.riss||[];if(!S.seal||S.riss.includes(k))return;
  const vor=riss();S.riss.push(k);sfx('hit');RISSFX=now;
  await sealGlimpse();GL=now+700;
  if(riss()===vor){await Nar('Etwas will brechen. Kael schiebt den Gedanken weg. Noch nicht.');toast(`Verdrängt: ${rissRaw()-riss()}`);save();return}
  if(RISS_K[k])await K(RISS_K[k]);
  await Nar(riss()>=RISS_N?'Ein Knacken, leise wie brechendes Eis. Das Sonnensiegel ist von Rissen durchzogen. Kael könnte es jetzt abnehmen.':'Ein feiner Riss zieht sich durch das Sonnensiegel.');
  toast(`Risse im Siegel: ${Math.min(riss(),RISS_N)}/${RISS_N}`);
  if(!S.flags.h_riss){S.flags.h_riss=1;await info(`<h3>Risse im Siegel</h3><p>Jedes Mal, wenn Kael genauer hinsieht oder gegen das Siegel entscheidet, bekommt es einen Riss. Im Menü siehst du, wie viele es sind.</p><p>Mit vielen Rissen kann Kael das Siegel abnehmen und die Wahrheit sehen. Pro Kapitel springt es nur ein Stück weiter. Was darüber hinausgeht, schiebt Kael weg, bis das nächste Kapitel beginnt.</p>`)}
  save();
}
// Neues Kapitel: verdrängte Zweifel kehren zurück
async function rissZurueck(alt){
  if(!S.seal)return;const n=riss();if(n<=alt)return;
  sfx('hit');RISSFX=now;GL=now+700;
  await Nar(`Alles, was Kael weggeschoben hat, kommt zurück. Das Siegel bekommt ${n-alt} ${n-alt>1?'neue Risse':'neuen Riss'}.`);
  toast(`Risse im Siegel: ${n}/${RISS_N}`);save();
}
function drawRissFx(){
  const t=(now-RISSFX)/1200;if(!RISSFX||t>1)return;
  g.save();g.globalAlpha=(1-t)*.85;g.strokeStyle='#e8f6ff';g.lineWidth=1;
  let sd=Math.floor(RISSFX)%997+1;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let k=0;k<3;k++){let x=W*(.2+r()*.6),y=H*(.2+r()*.6);g.beginPath();g.moveTo(x,y);for(let i=0;i<7;i++){x+=(r()-.5)*60;y+=(r()-.5)*50;g.lineTo(x,y)}g.stroke()}
  g.fillStyle='#ffffff';g.globalAlpha=(1-t)*.25;g.fillRect(0,0,W,H);g.restore();
}
// Siegel-Moment: Für einen Herzschlag sieht Kael, was wirklich da ist
async function sealGlimpse(lk,text){
  if(!S||!S.seal)return;
  const red=matchMedia('(prefers-reduced-motion: reduce)').matches,km=S.party.find(m=>m.id==='kael')||mkMember('kael'),kl=lookOf(km);
  const sub=lk&&LK[lk]?(PFACE[lk]?{...LK[lk],fid:lk}:LK[lk]):null;
  const d=el('vision'+(sub?'':' solo'),'<canvas width="64" height="60"></canvas>'+(sub?'<canvas width="64" height="60"></canvas>':'')+(text?'<p></p>':''));
  const[ck,cs]=d.querySelectorAll('canvas');if(text)d.querySelector('p').textContent=gT(text);
  const set=t=>{d.classList.toggle('on',t);document.body.classList.toggle('truth',t);
    drawPort(ck,{...kl,seal:!t},t?'traurig':'ernst');if(sub)drawPortrait(cs,{o:sub,sh:!t},0,t?'traurig':'neutral')};
  set(false);try{audio();if(AC&&AC.state==='running'&&!muted&&OPT.sfx){const c=AC.currentTime;for(const[f,o]of[[1320,0],[990,.12],[660,.26]]){const os=AC.createOscillator(),gn=AC.createGain();os.type='sine';os.frequency.value=f;gn.gain.setValueAtTime(.0001,c+o);gn.gain.linearRampToValueAtTime(.07*VOL[OPT.sfx],c+o+.02);gn.gain.exponentialRampToValueAtTime(.0001,c+o+.9);os.connect(gn).connect(AC.destination);os.start(c+o);os.stop(c+o+1)}}}catch(e){}
  await sleep(350);
  if(!red)for(const ms of[90,140,70,200,60]){set(true);await sleep(ms);set(false);await sleep(110)}
  set(true);GL=now+600;
  if(text){await sleep(900);await new Promise(res=>{const h={on(a){if(a!=='ok'&&a!=='cancel')return;fin()}};const fin=()=>{const i=stack.indexOf(h);if(i>=0)stack.splice(i,1);d.removeEventListener('click',fin);res()};stack.push(h);d.addEventListener('click',fin)})}
  else await sleep(1100);
  if(!red){set(false);await sleep(80);set(true);await sleep(60)}
  set(false);await sleep(380);document.body.classList.remove('truth');d.remove();
}
function fixState(st){st.riss=st.riss||[];if(st.map==='rueck'||st.rb){const r=st.rbRet||{map:'burg',x:13,y:7,dir:0};st.map=r.map;st.x=r.x;st.y=r.y;st.dir=r.dir||0;st.rb=0;st.rbF=null;st.rbRet=null}if(typeof document!=='undefined')document.body.classList.remove('rb','rbn');for(const m of [...st.party,st.lyraM].filter(Boolean))for(const k of ['jit','flash','hurtT','ox','oy','rot','kx','ax','run','pose','cast','tr'])delete m[k];st.gear=st.gear||{};st.pt=st.pt||0;st.bes=st.bes||{};if(!st.fog){st.fog={};if(st.pt>0||st.chap>1)st.fogOld=1}if(!st.vis){const f=st.flags;st.vis=['burg',st.map];if(f.stadt)st.vis.push('stadt');if(f.hirte)st.vis.push('dorf');if(f.hauke)st.vis.push('bucht');if(f.oda)st.vis.push('kloster')}for(const m of st.party)if(!m.eq)m.eq={...DEF_EQ[m.id]};if((st.memo||[]).includes('gebet')&&!st.flags.odaStab){st.flags.odaStab=1;const w=[...st.party,st.lyraM].filter(Boolean).some(m=>m.eq&&m.eq.w==='morgensternstab');if(!w&&!st.gear.morgensternstab)st.gear.morgensternstab=1}if(!st.flags.wolf&&st.flags.intro&&!st.flags.wolfNein){st.flags.wolf=1;st.flags.wolfNeu=1;const lv=Math.max(1,(st.party[0]&&st.party[0].lv||2)-1),m={id:'wolf',n:BASE.wolf.n,lv,xp:0,eq:{...DEF_EQ.wolf}},s=stats(m);m.hp=s.mhp;m.mp=s.mmp;st.party.push(m)}return st}
const nextXp=l=>10*l*l+10;
function mkMember(id,lv=1){const ng=S&&S.ngLv;if(ng&&ng[id])lv=Math.max(lv,ng[id]);const m={id,n:BASE[id].n,lv,xp:0,eq:{...((S&&S.ngEq&&S.ngEq[id])||DEF_EQ[id])}};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp;return m}
function newState(){return{map:'burg',x:13,y:7,dir:0,gold:60,items:{trank:4,aether:1,feder:1},memo:[],gear:{},flags:{riss22:1},party:[mkMember('kael')],seal:true,chap:1,steps:0}}
const has=id=>S.party.some(m=>m.id===id);
const addMemo=k=>{if(!S.memo.includes(k))S.memo.push(k)};
function healAll(){for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}}

/* ---------- Eingabe ---------- */
const held=[];
const KEYS={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Enter:'ok',Space:'ok',KeyZ:'ok',KeyE:'ok',Escape:'cancel',KeyX:'cancel',Backspace:'cancel',KeyM:'menu',KeyK:'map'};
addEventListener('keydown',e=>{
  const a=KEYS[e.code];if(!a)return;
  if(e.target.closest&&e.target.closest('input,textarea'))return;
  e.preventDefault();
  const dir=['up','down','left','right'].includes(a);
  if(e.repeat&&!dir)return;// Gedrückt halten überspringt nichts: jeder Druck zählt einmal
  if(dir&&!held.includes(a))held.push(a);
  act(a);
});
addEventListener('keyup',e=>{const a=KEYS[e.code];const i=held.indexOf(a);if(i>=0)held.splice(i,1)});
addEventListener('blur',()=>held.length=0);
const buzzL=()=>{if(!OPT.vib)return;try{navigator.vibrate&&navigator.vibrate([30,40,60])}catch(e){}};
const buzz=()=>{if(!OPT.vib)return;try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
// Rundes Steuerkreuz: Daumen kann zwischen den Richtungen gleiten, in Menüs wiederholt Halten die Bewegung
{const dp=document.querySelector('.dpad');let pd=null,pid=null,rt=null;
 const setDir=d=>{if(d===pd)return;clearTimeout(rt);clearInterval(rt);
  if(pd){const i=held.indexOf(pd);if(i>=0)held.splice(i,1)}
  pd=d;if(d){dp.dataset.dir=d;if(!held.includes(d))held.push(d);buzz();act(d);
   rt=setTimeout(()=>{rt=setInterval(()=>{if(pd&&stack.length)act(pd)},115)},380)}
  else delete dp.dataset.dir};
 const dirAt=e=>{const r=dp.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
  if(Math.hypot(x,y)<r.width*.13)return pd;return Math.abs(x)>Math.abs(y)?(x>0?'right':'left'):(y>0?'down':'up')};
 dp.addEventListener('pointerdown',e=>{e.preventDefault();pid=e.pointerId;try{dp.setPointerCapture(pid)}catch(_){}setDir(dirAt(e))});
 dp.addEventListener('pointermove',e=>{if(e.pointerId===pid)setDir(dirAt(e))});
 const end=e=>{if(e.pointerId===pid){pid=null;setDir(null)}};
 for(const t of ['pointerup','pointercancel','lostpointercapture'])dp.addEventListener(t,end);
 dp.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});}
for(const b of document.querySelectorAll('.pad [data-k]')){
  const a=b.dataset.k,dir=['up','down','left','right'].includes(a);
  b.addEventListener('pointerdown',e=>{if(dir)return;e.preventDefault();b.classList.add('down');buzz();act(a)});
  const up=()=>{b.classList.remove('down');const i=held.indexOf(a);if(i>=0)held.splice(i,1)};
  b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);
  b.addEventListener('keydown',e=>{if(e.code==='Enter'||e.code==='Space')e.stopPropagation()});
  b.addEventListener('click',e=>{if(e.detail===0)act(a)});
}
// Handy: keine Textauswahl und kein Lupen-/Kontextmenü beim Gedrückthalten
{const sh=document.querySelector('.shell');
 for(const t of ['selectstart','contextmenu','dragstart'])sh.addEventListener(t,e=>e.preventDefault());
 for(const b of document.querySelectorAll('.pad button'))b.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
 sh.addEventListener('pointerdown',()=>{const s=getSelection();if(s&&s.rangeCount)s.removeAllRanges()});}
// Bildgröße am PC (fitFS): siehe pc.js
function toggleFS(){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}}
{const fb=document.getElementById('fsb');if(document.fullscreenEnabled)fb.hidden=false;fb.addEventListener('click',toggleFS);
 document.addEventListener('fullscreenchange',()=>{document.body.classList.toggle('fs',!!document.fullscreenElement);fitFS()});
 addEventListener('resize',()=>{if(typeof fitFS==='function')fitFS()});// pc.js lädt später
 addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!(e.target.closest&&e.target.closest('input,textarea'))&&document.fullscreenEnabled){e.preventDefault();toggleFS()}});}
{const mb=document.getElementById('mute');
 mb.addEventListener('pointerdown',()=>mb.classList.add('down'));for(const t of ['pointerup','pointerleave','pointercancel'])mb.addEventListener(t,()=>mb.classList.remove('down'));
 const setM=v=>{muted=v;mb.classList.toggle('off',muted);mb.querySelector('span').textContent=muted?'Ton aus':'Ton an';mb.querySelector('.wv').style.display=muted?'none':'';mb.querySelector('.x').style.display=muted?'':'none';
  if(MB)MB.gain.setTargetAtTime(musVol(),AC.currentTime,.05);try{localStorage.setItem('sonnensiegel-mute',muted?'1':'')}catch(e){}};
 mb.addEventListener('click',()=>setM(!muted));
 try{if(localStorage.getItem('sonnensiegel-mute'))setM(true)}catch(e){}}
const stack=[];
function act(a){
  if(stack.length){stack[stack.length-1].on(a);return}
  if(mode==='walk'&&!busy&&!P.moving){
    if(a==='ok')run(interact);
    else if(a==='menu'||a==='cancel')run(mainMenu);
    else if(a==='map')run(worldMap);
  }
}
async function run(fn){
  if(busy)return;busy=true;
  try{await fn()}catch(e){if(!e||!e.go)console.error(e)}
  finally{busy=false;if(mode==='walk'&&S&&!pending)save();if(pending){const p=pending;pending=null;setTimeout(()=>run(p),0)}}
}

/* ---------- Oberfläche ---------- */
function el(cls,html){const d=document.createElement('div');d.className='box '+cls;if(html!=null)d.innerHTML=html;UI.appendChild(d);return d}
/* ---------- Porträts der Hauptfiguren (64×60, eigens gezeichnet) ---------- */
// Augen: K Lidstrich, k untere Wimper, W Weiß, D Iris dunkel, I Iris, L Iris hell, P Pupille, H Glanzpunkt
const PEYE={
 sharp:['KKKKKKKK.','.WHDDDWKK','.WDPPDW..','.WIPPLW..','.kLIIIk..','..kkkk...'],
 lash: ['.KKKKKK.K','KKHDDDKKK','.WDPPDW..','.WIPPLW..','.kLIIIk..','..kkkk...'],
 round:['..KKKKK..','.KKDDDKKK','.WHDDDDW.','.WDPPPDW.','.WIPPPLW.','..LIIIL..','...kkk...'],
 small:['KKKKKKK.','.WHDDWK.','.WIPPW..','..kkk...'],
 sly:  ['KKKKKKKK.','KKKKKKKKK','.WHDPDW..','.WIPPLW..','..kkkk...']
};
const PFACE={
 kael: {eye:'sharp',iris:'#3f6fd8',hs:'back',ey:28,ex:7},
 kaela:{eye:'lash',iris:'#38c0dc',hs:'sweep',ey:28,ex:7,fem:1},
 lyra: {eye:'round',iris:'#3f9a5a',hs:'braid',ey:27,ex:7,fem:1,freck:1},
 brann:{eye:'small',iris:'#7a4a24',hs:'wild',ey:30,ex:8,jaw:2,scar:1},
 ivette:{eye:'round',iris:'#6a84b0',hs:'bob',ey:28,ex:7,fem:1},
 morla:{eye:'sly',iris:'#9a5ad8',hs:'witch',ey:28,ex:7,fem:1,smirk:1,mole:1},
 sigrun:{eye:'sharp',iris:'#8ab8d0',hs:'nordic',ey:28,ex:7,fem:1,jaw:1,nscar:1},
 magnus:{eye:'sharp',iris:'#3f6fd8',hs:'short',ey:29,ex:7,jaw:2,old:1,scar:1},
 cassian:{eye:'round',iris:'#5a7ab0',hs:'short',ey:28,ex:7},
 // Nebenfiguren
 aurel:{eye:'small',iris:'#8a9ab8',hs:'thin',ey:29,ex:7,jaw:1,old:1},
 hirte:{eye:'round',iris:'#6a4a2a',hs:'short',ey:28,ex:7,freck:1},
 wache:{eye:'small',iris:'#5a6a7a',hs:'short',ey:29,ex:8,jaw:2,stub:1},
 haendlerin:{eye:'lash',iris:'#7a8a3a',hs:'part',ey:28,ex:7,fem:1,ear:1,mole:1},
 haendler:{eye:'sly',iris:'#3a2a1a',hs:'short',ey:28,ex:7,jaw:1,ear:1},
 hexe:{eye:'small',iris:'#6a8a5a',hs:'part',ey:29,ex:7,fem:1,old:1},
 schmied:{eye:'small',iris:'#6a4a2a',hs:'thin',ey:29,ex:8,jaw:2},
 kapitaen:{eye:'small',iris:'#4a7ab0',hs:'short',ey:29,ex:7,jaw:1,old:1},
 bergfuehrer:{eye:'small',iris:'#7a8a9a',hs:'short',ey:29,ex:7,jaw:1},
 einsiedler:{eye:'small',iris:'#8a7a5a',hs:'part',ey:29,ex:7,old:1},
 severus:{eye:'sharp',iris:'#5a6a8a',hs:'short',ey:28,ex:7,jaw:1},
 oda:{eye:'round',iris:'#6a8ac8',hs:'part',ey:29,ex:7,fem:1,old:1},
 tarek:{eye:'sharp',iris:'#6a8a5a',hs:'sweep',ey:28,ex:7,jaw:1,scar:1,stub:1},
 imperia:{eye:'sly',iris:'#d02040',hs:'long',ey:28,ex:7,fem:1,smirk:1},
 wolf:{wolf:1},
 serana:{eye:'sly',iris:'#3f7fe0',hs:'part',ey:28,ex:7,fem:1,smirk:1}
};
const PEX=['neutral','freundlich','ernst','traurig','wuetend'];
function portMake(o,ex,talk,blink){
  if(HELD.port&&HELD.gesicht[heId(o)])return HELD.port(o,ex,talk,blink); // Helden: helden.js
  const F=PFACE[o.pid||o.fid],G=Array.from({length:60},()=>Array(64).fill(null)),cx=32;
  const P=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<64&&y>=0&&y<60)G[y][x]=c};
  const R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)};
  const E=(ex_,ey_,rx,ry,c,clip)=>{for(let y=Math.floor(ey_-ry);y<=ey_+ry;y++)for(let x=Math.floor(ex_-rx);x<=ex_+rx;x++){const d=((x-ex_)/rx)**2+((y-ey_)/ry)**2;if(d<=1&&(!clip||clip(x,y)))P(x,y,c)}};
  const T=(ax,ay,bx,by,qx,qy,c)=>{const x0=Math.floor(Math.min(ax,bx,qx)),x1=Math.ceil(Math.max(ax,bx,qx)),y0=Math.floor(Math.min(ay,by,qy)),y1=Math.ceil(Math.max(ay,by,qy));
    const s=(px,py,x1_,y1_,x2,y2)=>(px-x2)*(y1_-y2)-(x1_-x2)*(py-y2);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const px=x+.5,py=y+.5,d1=s(px,py,ax,ay,bx,by),d2=s(px,py,bx,by,qx,qy),d3=s(px,py,qx,qy,ax,ay);
      if(!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0)))P(x,y,c)}};
  const Ln=(x0,y0,x1,y1,c,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)R(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t,c)};
  if(F.wolf){P.G=G;return wolfPort(o,ex,talk,blink,P,R,E,T,Ln)}
  const sk=o.skin,skD=adj(sk,.84),skDD=adj(sk,.68),skL=adj(sk,1.12);
  const hb=o.hair,hs=adj(hb,.66),hh=adj(hb,1.45),hdk=adj(hb,.45);
  const fem=F.fem,jaw=F.jaw||0,style=F.hs,hv=o.h||null,cap=hv&&(hv.t==='helm'||hv.t==='kapuze');
  const D={P,R,E,T,Ln,G,o,F,ex,talk,blink,cx,sk,skD,skDD,skL,hb,hs,hh,hdk};
  const ar=o.a||{t:'tunic',c:'#777777'},ac=ar.c||'#777777',aD=adj(ac,.7),aL=adj(ac,1.3),trim=ar.trim||adj(ac,.55);
  // --- Kapuze hinten
  if(hv&&hv.t==='kapuze'){E(cx,27,23,24,adj(hv.c,.8))}
  // --- Umhang hinter den Schultern
  {const uh=ar.cape||o.cape;if(uh){R(2,50,60,10,uh);R(2,50,3,10,adj(uh,1.2));R(58,52,4,8,adj(uh,.75))}}
  // --- Haare hinten
  const back=()=>{
    if(style==='spiky'){E(cx,22,19,16,hb);
      T(15,14,16,30,4,22,hb);T(48,14,49,28,61,16,hb);T(16,12,28,6,10,1,hb);T(26,6,40,5,33,-3,hb);T(38,6,50,12,58,0,hb);
      E(cx+6,28,12,8,hs);T(48,18,49,28,60,17,hs);T(40,7,50,12,57,1,hs);Ln(16,9,22,6,hh);Ln(29,2,33,0,hh);}
    else if(style==='bob'){E(cx,21,19,15,hb);R(13,22,8,19,hb);R(43,22,8,19,hb);R(45,26,6,15,hs)}
    else if(style==='witch'){E(cx,22,20,17,hb);R(10,22,11,36,hb);R(43,22,12,36,hb);for(let y=26;y<58;y+=6){T(10,y,10,y+5,6,y+3,hb);T(54,y,54,y+5,58,y+2,hb)}R(46,28,8,30,hs)}
    else if(style==='nordic'){E(cx,20,18,14,hb);E(cx+6,26,10,6,hs);for(let i=0;i<7;i++)E(49+i*1.2,14+i*5,4-i*.3,3.2,i%2?hs:hb);R(47,12,6,3,'#6a3a2a')}
    else if(style==='part'){E(cx,21,19,15,hb);R(13,22,8,22,hb);R(43,22,8,22,hb);T(13,43,21,43,10,49,hb);T(43,43,51,43,54,49,hb);R(45,26,6,18,hs);T(43,43,51,43,54,49,hs)}
    else if(style==='tail'){E(cx,20,18,14,hb);E(cx+6,26,11,7,hs);R(44,26,6,10,hb);for(let i=0;i<6;i++)E(50+i*.8,34+i*4,3.5-i*.3,3,i%2?hs:hb);R(48,33,5,2,'#c8342c')}
    else if(style==='curl'){E(cx,20,17,14,hb);for(const[x,y,r]of[[16,21,4],[48,21,4],[16,28,4],[48,28,4],[23,8,4],[32,6,4],[41,8,4],[46,13,4],[18,13,4]])E(x,y,r,r,hb);for(const[x,y]of[[48,28],[48,21],[41,8]])E(x+1,y+1,2.5,2.5,hs);E(cx+6,27,10,6,hs)}
    else if(style==='short'){E(cx,20,18,13,hb);R(14,18,3,9,hb);R(47,18,3,9,hs);E(cx+6,25,9,5,hs)}
    else if(style==='thin'){R(13,20,5,16,hb);R(46,20,5,16,hs);R(15,34,3,4,hb)}
    else if(style==='back'){E(cx,20,18,14,hb);R(14,18,4,12,hb);R(46,18,4,12,hs);E(cx+6,27,10,6,hs)}
    else if(style==='sweep'){E(cx,22,19,16,hb);R(12,22,10,34,hb);R(42,22,10,34,hb);T(12,55,22,55,14,60,hb);T(42,55,52,55,50,60,hb);
      R(44,28,8,28,hs);R(12,40,3,16,hs)}
    else if(style==='braid'){E(cx,22,19,17,hb);R(13,24,9,26,hb);R(42,24,10,30,hb);T(42,53,52,53,48,59,hb);R(45,30,7,24,hs);R(13,38,3,10,hs)}
    else if(F.backF)F.backF(D);
    else if(style==='wild'){E(cx,21,18,14,hb);T(13,18,15,28,7,25,hb);T(51,18,49,28,57,23,hb);T(15,14,24,8,10,7,hb);T(23,8,31,7,25,3,hb);T(31,7,39,8,36,2,hb);T(39,8,48,13,53,6,hb);T(46,12,50,18,56,12,hb);E(cx+6,26,11,7,hs);T(39,8,48,13,52,7,hs)}
  };
  if(!(hv&&(hv.t==='helm'||hv.t==='kapuze'&&style==='curl')&&(style==='wild'||style==='curl'||style==='back')))back();
  // --- Hals und Kleidung
  R(26,42,12,10,sk);R(26,42,12,4,skDD);R(34,46,4,6,skD);
  const sw=y=>Math.min(31,9+(y-48)*5);
  for(let y=48;y<60;y++)R(cx-sw(y),y,sw(y)*2,1,ac);
  const coll=()=>{for(let y=48;y<60;y++){const w=Math.max(0,6-(y-48));R(cx-w,y,w*2,1,sk)}};
  switch(ar.t){
    case 'platte':E(13,54,10,6,ac);E(51,54,10,6,ac);E(12,52,6,2,aL);E(50,52,6,2,aL);R(4,57,18,1,trim);R(42,57,18,1,trim);
      R(24,47,16,5,adj(ac,.9));R(24,47,16,1,aL);R(31,52,2,8,aD);R(26,53,4,5,aL);if(ar.gold){R(24,51,16,1,'#e0a92c');R(30,54,4,4,'#e0a92c')}if(ar.mond)for(const x of[11,50]){R(x,51,4,1,ar.mond);R(x-1,52,2,3,ar.mond);R(x,55,4,1,ar.mond)}break;
    case 'kette':for(let y=49;y<60;y+=2)for(let x=cx-sw(y)+((y>>1)&1);x<cx+sw(y);x+=2)P(x,y,aD);
      if(ar.tab){for(let y=51;y<60;y++)R(25,y,14,1,ar.tab);R(25,51,1,9,trim);R(38,51,1,9,trim);R(25,51,14,1,trim);R(25,52,1,8,adj(ar.tab,1.25))}
      R(23,47,18,4,adj(ac,.85));R(23,47,18,1,aL);break;
    case 'leder':coll();R(cx-7,48,2,12,aD);R(cx+5,48,2,12,aD);for(let y=50;y<60;y+=2){P(cx-9,y,aL);P(cx+8,y,aL)}
      if(ar.studs)for(const[x,y]of[[12,54],[18,52],[44,52],[50,54],[16,57],[48,57]])P(x,y,'#e8e8f0');R(cx-1,56,2,2,'#c0a050');break;
    case 'schuppe':for(let y=49;y<60;y+=2)for(let x=cx-sw(y)+((y>>1)&1)*2;x<cx+sw(y);x+=4){R(x,y,3,1,aL);R(x,y+1,3,1,aD)}R(24,47,16,3,'#c0a050');if(ar.blatt)for(const[x,y]of[[6,53],[12,50],[18,49],[41,49],[47,50],[53,53]]){R(x,y,5,3,'#4a8a3a');R(x+1,y,2,1,'#a8e07a')}break;
    case 'robe':{coll();const t=trim;for(let y=48;y<60;y++){const w=Math.max(0,6-(y-48));P(cx-w-1,y,t);P(cx-w-2,y,t);P(cx+w,y,t);P(cx+w+1,y,t)}
      R(cx-sw(52),52,4,8,adj(ac,.9));if(ar.sash){R(cx-1,57,2,3,ar.sash)}break}
    default:coll();R(cx-sw(50),50,sw(50)*2,1,aL);
  }
  ERD(ar,'p',D,ar);
  if(o.scarf){const s=o.scarf,sd=adj(s,.7);E(cx,47,14,4,s);R(18,47,28,1,adj(s,1.25));E(cx,49,12,2,sd,(x,y)=>y>=49);R(17,50,5,9,s);R(17,50,2,9,adj(s,1.2));R(21,50,1,9,sd);R(17,58,5,1,'#e0a92c')}
  if(o.seal){E(cx,56,3,3,'#e8a820');P(cx-1,55,'#fff6c0');P(cx,57,'#b07010')}
  // --- Gesicht
  for(let y=13;y<=47;y++){const t=y<=34?(y<15?14-(15-y)*1.5:14+(jaw>1?1:0)):Math.max(2,14+(jaw>1?1:0)-Math.pow((y-34)/13,fem?1.35:1.7)*(fem?12:11-jaw));R(cx-Math.round(t),y,Math.round(t)*2,1,sk)}
  R(16,29,2,7,sk);R(46,29,2,7,sk);P(16,30,skD);P(47,31,skD);P(47,32,skD);
  for(let y=16;y<=44;y++){const row=G[y];let r=63;while(r>0&&row[r]!==sk)r--;if(r>cx){row[r]=skD;row[r-1]=skD;if(y>36)row[r-2]=skD}}
  R(21,14,22,2,skD);
  // Nase
  if(jaw>1){P(33,34,skD);P(33,35,skD);P(33,36,skDD);P(32,37,skDD);P(31,37,skD);P(34,37,skD)}else{P(33,35,skD);P(33,36,skD);P(32,37,skDD)}
  if(F.mole)P(40,40,'#6a3a3a');
  if(F.nscar){Ln(29,33,35,35,skDD);P(28,33,skD)}
  if(F.freck){for(const[x,y]of[[21,37],[23,38],[25,37],[39,37],[41,38],[43,37]])P(x,y,adj(sk,.8))}
  if(F.old){Ln(19,F.ey+5,21,F.ey+7,skD);Ln(45,F.ey+5,43,F.ey+7,skD);P(cx-12,F.ey+1,skD);P(cx+11,F.ey+1,skD);Ln(24,F.ey+9,26,F.ey+9,skD);Ln(38,F.ey+9,40,F.ey+9,skD)}
  if(F.stub){for(let y=38;y<=46;y++){const row=G[y];for(let x=18;x<46;x++)if(row[x]===sk&&(x+y)%2===0&&(y>40||Math.abs(x-cx)>8))row[x]=adj(sk,.86)}}
  if(F.ear){E(16,37,1.5,1.5,'#e0a92c');E(47,37,1.5,1.5,'#e0a92c');P(16,36,'#fff4c0')}
  if((fem||ex==='freundlich')&&!F.old){R(20,37,3,1,'#f0a0a0');R(41,37,3,1,'#f0a0a0')}
  // --- Augen
  const tpl=PEYE[F.eye],seal=o.seal,ir=seal?'#d08a18':F.iris;
  const iC={K:o.pid==='brann'?'#2a1810':'#2a1424',k:skDD,W:'#ffffff',D:adj(ir,.6),I:ir,L:adj(ir,1.35),P:seal?'#5a2a04':'#140c1a',H:'#ffffff'};
  const lidT=c=>ex==='ernst'?1:ex==='wuetend'?(c<3?2:1):ex==='traurig'?(c>4?2:1):0;
  const lidB=c=>ex==='freundlich'?1:0;
  const eye=(ax,dir)=>{ // ax: innerer Augenwinkel, dir 1 = nach rechts
    const H=tpl.length;
    if(blink){const w=tpl[0].length-1;for(let c=0;c<w;c++)P(ax+dir*c,F.ey+H-2-(c>0&&c<w-1?0:0)+(c===0||c===w-1?-1:0),iC.K);for(let c=1;c<w-1;c++)P(ax+dir*c,F.ey+H-1,iC.k);return}
    for(let r=0;r<H;r++)for(let c=0;c<tpl[r].length;c++){const ch=tpl[r][c];if(ch==='.')continue;
      const lt=lidT(c),lb=lidB(c);if(r<lt)continue;if(r>H-1-lb)continue;
      let col=r===lt&&lt>0?iC.K:r===H-1-lb&&lb>0&&ch!=='k'?iC.k:iC[ch];
      if(ex==='freundlich'&&r===H-1-lb)col=iC.k;
      P(ax+dir*c,F.ey+r,col)}
    if(ex==='traurig'&&dir<0)P(ax+dir*2,F.ey+H+1,'#9ad8ff');
  };
  eye(cx+3,1);eye(cx-4,-1);
  // Brauen
  const bc=o.pid==='brann'?hdk:hs,bt=o.pid==='brann'?2:1,by=F.ey-(o.pid==='brann'?3:3);
  const BR={neutral:[0,0],freundlich:[-1,-1],ernst:[1,0],traurig:[-2,1],wuetend:[2,-1]}[ex]||[0,0];
  Ln(cx+3,by+BR[0],cx+10,by+BR[1]+(F.eye==='round'?0:0),bc,bt);Ln(cx-4,by+BR[0],cx-11,by+BR[1],bc,bt);
  if(fem){P(cx+11,by+BR[1]+1,bc);P(cx-12,by+BR[1]+1,bc)}
  if(F.scar){Ln(cx-9,by-3,cx-6,by+6,adj(sk,.72));}
  // --- Mund
  const mC=adj(sk,.5),mI='#6a2232',tw='#fff8f0',my=F.ey+(o.pid==='lyra'?14:13);
  const M=(rows,ox)=>{rows.forEach((s,r)=>{for(let c=0;c<s.length;c++){const ch=s[c];if(ch!=='.')P(cx+ox+c,my+r,ch==='M'?mC:ch==='O'?mI:ch==='T'?tw:ch==='m'?skDD:ch==='r'?'#d07080':mC)}})};
  const MO={neutral:[['.mm.','MMMM'],-2],freundlich:[['m....m','.MMMM.'],-3],ernst:[['MMM'],-2],traurig:[['.MMMM.','m....m'],-3],wuetend:[['MMMMMM','MTTTTM','.MMMM.'],-3]};
  const MT={neutral:[['.MM.','MOOM','.MM.'],-2],freundlich:[['MMMMMM','MOOOOM','.MrrM.'],-3],ernst:[['.MM.','MOOM','.MM.'],-2],traurig:[['.MM.','MOOM','.MM.'],-2],wuetend:[['MMMMMM','MTTTTM','MOOOOM','.MMMM.'],-3]};
  if(F.smirk){MO.neutral=[['....m','MMMM.'],-2];MO.freundlich=[['m....m','.MMMMM','....m.'],-3]}
  const m=(talk?MT:MO)[ex]||MO.neutral;
  // --- Bart (Brann)
  if(o.beard){const bd=o.beard,bD=adj(bd,.7),bL=adj(bd,1.3);
    for(let y=36;y<=52;y++){const row=G[y];for(let x=14;x<50;x++){if(y<=47&&row[x]!==sk&&row[x]!==skD&&row[x]!==skDD)continue;if(y>47&&Math.abs(x-cx)>16-(y-47)*2)continue;
      const ins=Math.abs(x-cx)<=4&&y>=my-1&&y<=my+(talk?3:1);if(ins)continue;if(y<my-2&&Math.abs(x-cx)<9&&y<39)continue;row[x]=(x%3===0&&y%3!==1)?bD:(x<cx-6&&x%3===1&&y%2)?bL:bd}}
    R(cx-6,my-2,12,2,bd);R(cx-6,my-1,2,2,bd);R(cx+4,my-1,2,2,bd);R(cx-5,my-2,4,1,bL);R(cx+1,my-2,4,1,bD);}
  M(m[0],m[1]);
  // --- Haare vorne (Pony)
  const front=()=>{
    if(style==='spiky'){const s=[[15,13,24,12,17,27],[20,12,30,11,24,25],[26,11,37,11,31,27],[32,11,42,12,38,24],[38,12,48,14,45,27],[13,12,22,10,13,22],[42,10,50,13,50,22]];
      E(cx,13,18,6,hb,(x,y)=>y<=15);for(const t of s)T(...t,hb);
      T(30,12,37,11,33,26,hs);T(42,12,48,14,45,26,hs);T(25,12,30,11,26,22,hs);for(const[x,y,l]of[[20,9,4],[26,7,5],[33,8,4]])Ln(x,y,x+l,y-1,hh);R(17,16,2,4,hh);R(22,14,2,5,hh);P(28,15,hh);}
    else if(style==='bob'){E(cx,13,18,6,hb,(x,y)=>y<=15);R(15,13,34,6,hb);for(let x=16;x<48;x+=3)P(x,19,hb);R(13,16,5,25,hb);R(46,16,5,25,hs);for(const x of[22,30,38])Ln(x,14,x,18,hs);
      R(15,12,34,1,'#f4f1e6');R(15,11,34,1,'#d8d2c0');Ln(19,8,28,6,hh);Ln(33,6,40,7,hh);R(14,20,1,16,hh)}
    else if(style==='witch'){E(cx,13,18,6,hb,(x,y)=>y<=15);T(30,10,13,15,14,38,hb);T(34,10,51,15,50,36,hb);T(13,15,20,15,12,46,hb);T(44,15,51,15,53,44,hb);T(31,11,20,15,18,26,hs);
      Ln(30,12,24,24,hb);Ln(31,12,25,22,hs);Ln(22,9,28,8,hh);Ln(36,8,42,10,hh);R(15,18,1,14,hh)}
    else if(style==='nordic'){E(cx,13,18,5,hb,(x,y)=>y<=15);T(16,12,46,11,44,19,hb);T(16,12,26,12,15,20,hb);T(30,12,46,12,45,18,hs);Ln(20,10,32,7,hh);Ln(34,8,42,10,hh);
      for(let i=0;i<6;i++){R(14,17+i*3,4,3,i%2?hs:hb);P(14,17+i*3,hh)}R(14,35,4,2,'#6a3a2a');R(46,15,3,8,hs)}
    else if(style==='part'){E(cx,13,18,6,hb,(x,y)=>y<=15);T(24,10,50,14,46,27,hb);T(24,10,14,16,15,30,hb);T(24,11,36,12,26,20,hb);T(40,12,50,15,49,32,hs);T(30,12,44,13,42,22,hs);
      Ln(25,9,40,11,hh);Ln(27,11,42,15,hh);Ln(20,11,16,17,hh);P(24,10,hs);P(24,11,hs);R(13,24,3,14,hb);R(48,24,3,14,hs)}
    else if(style==='tail'){E(cx,13,18,6,hb,(x,y)=>y<=15);R(15,13,34,5,hb);for(let x=16;x<48;x+=4)T(x,17,x+4,17,x+2,20,hb);for(const x of[21,29,37,45])Ln(x,14,x,19,hs);R(15,18,3,10,hb);R(46,18,3,10,hs);Ln(19,9,30,7,hh);Ln(33,7,40,8,hh)}
    else if(style==='back'){E(cx,13,18,5,hb,(x,y)=>y<=15);R(17,13,30,2,hb);R(15,15,3,4,hb);R(46,15,3,4,hs);for(const[x,y]of[[20,12],[27,10],[34,10],[41,12]])Ln(x,y,x+5,y-5,hh);Ln(25,13,31,7,hs);Ln(38,13,43,8,hs);
      T(28,13,32,13,27,22,hb);P(28,15,hh);P(28,16,hh);T(30,13,32,13,29,19,hs)}
    else if(style==='short'){E(cx,13,18,5,hb,(x,y)=>y<=15);R(16,13,32,3,hb);for(let x=17;x<46;x+=5)T(x,15,x+5,15,x+(x<cx?1:4),19,hb);
      for(const x of[24,34,41])T(x,15,x+4,15,x+3,18,hs);R(15,15,3,11,hb);R(46,15,3,11,hs);Ln(20,10,27,8,hh);Ln(31,8,37,9,hh);P(18,16,hh);P(18,17,hh)}
    else if(style==='thin'){R(14,18,3,6,hb);R(47,18,3,6,hs)}
    else if(style==='curl'){for(const[x,y]of[[18,14],[24,12],[30,12],[36,12],[42,13],[47,17],[16,20],[48,23]]){E(x,y,4,3,hb);P(x-1,y-1,hh);P(x+1,y+2,hs);P(x+2,y+1,hs)}}
    else if(style==='sweep'){E(cx,13,18,6,hb,(x,y)=>y<=15);T(14,12,40,12,16,30,hb);T(28,11,48,13,44,24,hb);T(40,12,48,16,47,30,hb);
      R(14,20,5,24,hb);R(45,20,5,22,hb);T(14,43,19,43,15,50,hb);T(45,41,50,41,49,48,hb);T(26,13,40,12,24,24,hs);R(46,22,3,20,hs);
      Ln(17,10,27,7,hh);Ln(16,12,22,10,hh);R(15,22,1,14,hh);}
    else if(style==='braid'){E(cx,13,18,6,hb,(x,y)=>y<=15);T(31,10,14,14,15,36,hb);T(33,10,50,14,49,36,hb);T(14,14,22,14,14,44,hb);T(42,14,50,14,50,44,hb);
      T(31,11,20,15,17,30,hs);Ln(32,10,32,14,hs);Ln(24,9,30,8,hh);Ln(34,8,40,9,hh);R(16,20,1,12,hh);
      // Zopf über der Schulter
      for(let i=0;i<5;i++){const x=15-i*0.6,y=44+i*3.2;E(x,y,3,2,i%2?hs:hb);P(x-1,y-1,hh)}R(11,58,6,2,'#4f9b62');}
    else if(F.frontF)F.frontF(D);
    else if(style==='wild'){E(cx,13,17,5,hb,(x,y)=>y<=15);const s=[[16,13,24,12,18,20],[22,12,30,12,25,19],[29,12,36,12,33,20],[35,12,44,12,41,19],[42,12,48,15,47,21]];for(const t of s)T(...t,hb);
      T(29,12,36,12,33,19,hs);T(42,12,48,15,46,20,hs);Ln(20,8,26,6,hh);Ln(30,6,35,6,hh);P(19,14,hh);P(24,13,hh);}
  };
  // --- Kopfbedeckung
  const helm=()=>{const hc=hv.c,hk=adj(hc,.6),hL=adj(hc,1.3),gw=hv.wings;
    if(hv.mond){for(const s of[-1,1]){T(cx+s*4,5,cx+s*19,6,cx+s*21,0,gw);T(cx+s*4,5,cx+s*15,8,cx+s*19,6,gw);Ln(cx+s*8,5,cx+s*20,1,adj(gw,1.3))}}
    if(hv.geweih){const h=hv.geweih,b=adj(h,.7);for(const s of[-1,1])for(const d of[0,1,2]){const c=d===2?b:h;Ln(cx+s*15,12+d,cx+s*22,7+d,c);Ln(cx+s*(22+d*.5),8,cx+s*(27+d*.5),0,c);if(d<2){Ln(cx+s*22,7+d,cx+s*30,6+d,c);Ln(cx+s*(19+d),9,cx+s*(18+d),1,c)}}}
    if(gw&&!hv.mond&&!hv.geweih){T(12,16,14,6,2,0,gw);T(52,16,50,6,62,0,gw);T(10,10,13,6,4,2,adj(gw,1.25));T(54,10,51,6,60,2,adj(gw,1.25))}
    E(cx,20,19,16,hc,(x,y)=>y<=21);R(13,20,38,4,gw||hk);for(const x of[18,25,32,39,46])P(x,21,gw?'#fff4c0':hL);
    R(13,24,5,15,hc);R(46,24,5,15,hc);R(13,38,5,1,hk);R(46,38,5,1,hk);R(16,24,2,14,hk);
    R(31,24,3,10,hc);R(33,24,1,10,hk);E(24,10,6,3,hL,(x,y)=>y<=10);P(22,8,'#ffffff');Ln(38,6,46,14,hk);
    if(gw){E(cx,14,3,3,gw);P(cx,13,'#fff4c0')}};
  const hood=()=>{const hc=hv.c,hk=adj(hc,.6),hL=adj(hc,1.25);
    E(cx,22,21,18,hc,(x,y)=>y<=16);R(10,16,6,34,hc);R(48,16,6,34,hc);R(14,16,2,34,hk);R(48,16,2,34,hk);E(cx,16,17,3,hk,(x,y)=>y>=16&&y<=17);Ln(18,6,30,3,hL);};
  if(!(hv&&hv.t==='helm'))front();
  else{ // unter dem Helm: Strähnen und Haaransatz
    if(style==='spiky'){T(20,22,28,22,22,28,hb);T(36,22,44,22,42,28,hs);T(28,22,31,22,29,27,hb);T(48,22,51,22,52,32,hb);T(13,22,16,22,11,32,hb)}
    if(style==='bob'){R(18,22,28,2,hb);R(13,38,5,4,hb);R(46,38,5,4,hs)}
    if(style==='witch'){T(18,22,24,22,17,32,hb);R(11,38,7,20,hb);R(46,38,8,20,hs)}
    if(style==='nordic'){for(let i=0;i<5;i++)E(52+i*1.2,32+i*5,3.5-i*.3,3,i%2?hs:hb);R(14,38,4,6,hb)}
    if(style==='part'){T(36,22,46,22,44,29,hb);T(40,22,46,22,45,28,hs);R(13,38,5,8,hb);R(46,38,5,8,hs)}
    if(style==='tail'){R(19,22,26,2,hb);for(const x of[21,29,37])Ln(x,22,x,23,hs);for(let i=0;i<5;i++)E(51+i*.8,36+i*4,3-i*.3,3,i%2?hs:hb)}
    if(style==='back'){R(13,24,4,6,hb);R(47,24,4,6,hs);T(28,22,32,22,27,28,hb)}
    if(style==='short'){R(14,24,3,6,hb);R(47,24,3,6,hs)}
    if(style==='curl'){for(const[x,y]of[[19,23],[45,23],[14,40],[50,40]]){E(x,y,3,2,hb);P(x-1,y-1,hh)}}
    if(style==='sweep'||style==='braid'){R(18,22,5,6,hb);T(18,27,23,27,19,32,hb);R(41,22,5,6,hs);R(13,38,5,16,hb);R(46,38,5,14,hb)}
    if(style==='wild'){T(18,22,24,22,19,27,hb);T(40,22,46,22,45,26,hs);T(46,30,50,38,55,33,hb);T(14,30,18,38,9,33,hb)}
  }
  if(hv){if(hv.t==='helm')helm();else if(hv.t==='kapuze')hood();
    else if(hv.t==='krone'){const hc=hv.c,hk=adj(hc,.62),hL=adj(hc,1.35);R(15,10,34,6,hc);R(15,15,34,1,hk);R(15,10,34,1,hL);for(const[x0,h]of[[15,7],[23,9],[30,12],[38,9],[45,7]]){R(x0,10-h,4,h,hc);R(x0,10-h,1,h,hL);P(x0+1,9-h,hL)}E(cx,12,2,2,'#c8342c');E(22,12,1,1,'#6ad0ff');E(42,12,1,1,'#6ad0ff')}
    else if(hv.t==='reif'){Ln(14,16,cx,13,hv.c);Ln(cx,13,50,16,hv.c);E(cx,13,2,2,'#6ad0ff');P(cx-1,12,'#ffffff')}
    else if(hv.t==='hut'&&o.pid==='morla'){const hc=hv.c,hk=adj(hc,.6),hL=adj(hc,1.5);T(17,13,47,13,36,-6,hc);T(34,-4,40,-3,52,4,hc);T(44,1,50,2,56,8,hk);E(cx,13,27,4,hc);E(cx,15,24,2,hk,(x,y)=>y>=15);
      R(18,9,28,2,'#8a6ab0');P(34,9,'#e0c060');P(34,10,'#e0c060');Ln(24,8,30,0,hL);P(10,12,hL);P(11,12,hL)}
    else if(hv.t==='mitra'){const hc=hv.c,hk=adj(hc,.62),hL=adj(hc,1.35),wt='#f6f0dc';
      T(17,4,47,4,32,-12,wt);R(17,4,30,11,wt);R(40,2,7,13,'#d8d0bc');T(32,-12,47,4,40,0,'#d8d0bc');
      R(30,-2,5,16,hc);R(30,-2,1,16,hL);R(34,-2,1,16,hk);R(15,11,34,4,hc);R(15,11,34,1,hL);R(15,14,34,1,hk);
      E(32,6,3.5,3.5,hc);E(32,6,2,2,'#fff4c0');for(const[dx,dy]of[[0,-5],[0,5],[-5,0],[5,0]])P(32+dx,6+dy,hL);
      for(const x of[19,24,40,45])P(x,12,'#c8342c')}
    else if(hv.t==='hut'){E(cx,10,26,4,hv.c);E(cx,6,13,9,hv.c,(x,y)=>y<=10);R(cx-13,8,26,2,adj(hv.c,.6))}}
  EHD(hv,'p',D,hv);
  if(F.postF)F.postF(D);
  return portOutline(G);
}
function portOutline(G){
  const out=G.map(r=>r.slice());
  for(let y=0;y<60;y++)for(let x=0;x<64;x++)if(!G[y][x]){let n=null;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const v=G[y+dy]&&G[y+dy][x+dx];if(v){n=v;break}}if(n&&y<59)out[y][x]=adj(n,.34)}
  return out;
}
// Porträt des Wolfs: Kopf von vorn, schwarzes Fell, bernsteinfarbene Augen, Stirnplatte (h) und Halsberge (a) aus der Ausrüstung
function wolfPort(o,ex,talk,blink,P,R,E,T,Ln){
  const b='#2c2838',m='#3c3750',l='#5a5472',hl='#7e78a0',d='#15131c',cx=32,inn='#5a3446',nose='#06050a';
  const ar=o.a&&o.a.t==='wolf'?o.a:{},ac=ar.c||null,tr=ar.trim||'#e0a92c',hv=o.h||null;
  const sad=ex==='traurig',ang=ex==='wuetend',ser=ex==='ernst',fr=ex==='freundlich';
  // Brust und Halskrause
  E(cx,63,27,15,b);for(let x=9;x<56;x+=7)T(x,50,x+7,50,x+3,45,b);T(6,54,15,48,3,60,b);T(58,54,49,48,61,60,b);
  E(cx,60,9,8,m);for(const x of[18,46])Ln(x,51,x+(x<cx?-2:2),57,m);
  if(ac){const aL=adj(ac,1.3),aD=adj(ac,.68);E(cx,63,22,10,ac,(x,y)=>y>=52);R(10,52,44,1,tr);R(11,53,42,1,aL);for(const x of[17,47])P(x,56,aL);T(26,53,38,53,cx,60,tr);E(cx,55,2,2,'#ffe07a');P(cx-1,54,'#ffffff')}
  // Ohren (traurig: angelegt)
  const ey=sad?7:0,es=sad?-6:0;
  T(11+es,20,27,14,14+es*1.4,1+ey,b);T(53-es,20,37,14,50-es*1.4,1+ey,b);
  T(15+es,18,24,15,16+es*1.3,6+ey,inn);T(49-es,18,40,15,48-es*1.3,6+ey,inn);Ln(12+es,19,14+es*1.4,3+ey,l);Ln(52-es,19,50-es*1.4,3+ey,m);
  // Kopf, breite Wangen
  E(cx,25,16,13,b);T(17,22,8,46,26,40,b);T(47,22,56,46,38,40,b);
  T(10,34,18,30,5,44,b);T(54,34,46,30,59,44,b);
  Ln(19,16,28,13,l);Ln(36,13,44,15,m);Ln(10,40,16,45,m);Ln(12,36,17,41,l);Ln(48,41,54,45,d);
  // Stirn und Nasenrücken heller
  T(cx-7,18,cx+7,18,cx,38,m);T(cx-4,20,cx+3,20,cx-1,34,l);Ln(cx-1,21,cx-1,31,hl);
  // Schnauze
  E(cx,42,8,7,m);E(cx-2,40,4,2,l,(x,y)=>y<=40);E(cx,48,6,3,b,(x,y)=>y>=47);
  E(cx,39,3.5,2.4,nose);P(cx-1,38,'#8a84a8');P(cx-2,39,'#4a4660');
  // Maul
  if(ang){T(24,43,40,43,cx,50,'#3a0e14');for(const x of[26,30,34,38])T(x-1,43,x+1,43,x,46,'#f4f0e6');T(27,48,29,48,28,46,'#f4f0e6');T(35,48,37,48,36,46,'#f4f0e6');Ln(25,33,29,37,d);Ln(39,33,35,37,d);Ln(26,40,24,43,d);Ln(38,40,40,43,d)}
  else if(talk||fr){E(cx,46,4,talk?2.6:1.6,'#3a0e14');E(cx,48,2.4,2.2,'#d0606e',(x,y)=>y>=47);Ln(26,44,29,45,d);Ln(38,44,35,45,d)}
  else{Ln(27,45,cx,46,d);Ln(cx,46,37,45,d);Ln(cx,41,cx,46,d)}
  // Stirnplatte
  if(hv){const hc=hv.c||'#b8bcc8',hk=adj(hc,.62),hL=adj(hc,1.3);
    for(let y=11;y<=34;y++){const w=Math.round(5-(y-11)*.12);R(cx-w,y,w*2+1,1,y===11?hL:hc);P(cx+w,y,hk);P(cx-w,y,hL)}
    Ln(cx-5,11,cx-3,34,tr);Ln(cx+5,11,cx+3,34,tr);R(cx-1,4,3,8,tr);P(cx,4,'#fff4c0');E(cx,19,2,2,'#ffe07a');P(cx-1,18,'#ffffff');
    if(hv.mond)for(const s of[-1,1]){T(cx,11,cx+s*6,10,cx+s*9,3,hv.mond);T(cx,11,cx+s*4,7,cx+s*6,10,hv.mond)}
    if(hv.geweih)for(const s of[-1,1]){for(const q of[0,1])Ln(cx+s*(4+q),12,cx+s*(7+q),2,hv.geweih);Ln(cx+s*6,6,cx+s*11,4,hv.geweih);Ln(cx+s*7,3,cx+s*5,0,hv.geweih)}}
  // Augen, schräg wie beim Wolf
  for(const[x,s]of[[22,1],[42,-1]]){
    if(blink){Ln(x-3,28+s,x+3,28-s,d);continue}
    E(x,28,3.6,2.2,'#ffc83a');Ln(x-3*s,29,x-4*s,30,d);R(x-1,27,2,2,nose);P(x+(s>0?1:-1),27,'#fff6c0');
    if(ang||ser){R(x-3,26,7,1,b);if(ang)Ln(x-4*s,24,x+4*s,27,d);else Ln(x-4,25,x+4,25,d)}
    if(sad){Ln(x-4*s,26,x+4*s,24,d);R(x-3,30,7,1,b)}
  }
  return portOutline(P.G);
}
function portImg(o,ex){try{if(!o||!o.pid||!PFACE[o.pid])return'';const c=document.createElement('canvas');c.width=64;c.height=60;drawPort(c,o,ex);return`<img class="spor" alt="" src="${c.toDataURL()}">`}catch(e){return''}}
function drawPort(c,o,ex,talk,blink){
  const x=c.getContext('2d');x.clearRect(0,0,64,60);
  const G=portMake(o,ex||'neutral',talk,blink);
  for(let y=0;y<60;y++)for(let i=0;i<64;i++){const v=G[y][i];if(v){x.fillStyle=v;x.fillRect(i,y,1,1)}}
}

function exprOf(t){
  const s=(t||'').toLowerCase();
  if(/(haha|danke|gut gemacht|freu|schön|lach|lächel|willkommen|endlich wieder)/.test(s))return'freundlich';
  if(/!/.test(s)&&/(nein|genug|stirb|verräter|schweig|monster|brut|verflucht|verdammt|weg da|beiseite|lügner|niemals|bestie|ketzer)/.test(s))return'wuetend';
  if(/(tot\b|tote|weint|weinen|tut mir leid|verzeih|vermiss|verloren|allein|nie wieder|vergib|angst)/.test(s))return'traurig';
  if(/^(\.\.\.|…)/.test(s)||/(vorsicht|pass auf|still|schwör|wir müssen|gefahr)/.test(s))return'ernst';
  return'neutral';
}
const SHADOW_NAMES=new Set(['Schatten','Schattenkind','Schattenklinge']);
const PORT={Palastwache:'wache',Marktfrau:'haendlerin',Bauer:'bauer',Siedler:'siedler',Siedlerin:'siedlerin',Schattenklinge:'tarek',Tarek:'tarek',Schatten:'fluechtling',Schattenkind:'kind',Imperia:'imperia','Novizin Clara':'nonne','Wäscherin Ute':'baeuerin','Witwe Gesa':'gesa','Knappe Tobi':'ritter','Alter Fischer':'fischer','Kapuzengestalt':'kultist','Bruder Benedikt':'benedikt','Mutter Hedda':'hedda','Wurzelhändler':'wurzelh','Dämmerkultist':'kultist','Dämmerkultistin':'kultistin','Feldherr Magnus':'magnus',Magnus:'magnus','Königlicher Ritter':'koenigsritter','König Severus':'severus',Severus:'severus',Ausrufer:'ausrufer',Wanderhändler:'haendler',Gunnar:'bergfuehrer',Bertold:'einsiedler',Hauke:'kapitaen',Ansgar:'schmied',Jorin:'hirte',Ilsa:'hexe',Hohepriester:'aurel','Aurelian, der Hohepriester':'aurel','Mutter Oda':'oda','Schwester Agnes':'nonne',Hehler:'hehler',Flüchtling:'fluechtling',Flüchtende:'fluechtlingin',Ordensritter:'ritter',Inquisitor:'inquis',Aurelian:'aurel',Mara:'mara',Wirt:'wirt',Wache:'wache',Tomek:'tomek',Mila:'mila',Hanne:'hanne','Bürger':'buerger',Junge:'kind',Schattenhirte:'hirte',Nebelhexe:'hexe','Händlerin':'haendlerin'};
function portraitLook(name){
  if(!name||!S)return null;
  const m=S.party.find(x=>x.n===name);if(m)return{o:lookOf(m)};
  if(name==='Lyra'&&S.lyraM)return{o:lookOf(S.lyraM)};
  if(BASE[name.toLowerCase()])return{o:lookOf(mkMember(name.toLowerCase()))};
  if(name===BASE.wolf.n)return{o:lookOf(mkMember('wolf'))};
  const k=PORT[name];if(!k||!LK[k])return null;
  return{o:PFACE[k]?{...LK[k],fid:k}:LK[k],sh:(k==='hirte'||k==='hexe'||SHADOW_NAMES.has(name))&&S.seal};
}
function drawPortrait(c,pl,blink,ex,talk){
  if((pl.o.pid&&PFACE[pl.o.pid]||pl.o.fid)&&!pl.sh){drawPort(c,pl.o,ex,talk,blink);return}
  const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,c.width,c.height);
  const o={...pl.o,w:null,eye:blink?'blink':pl.o.eye};
  fig(o,0,o.child?-22:3,4,{ctx:x,shadow:pl.sh});
}
function gT(s){return gG(tr(s))}
function gG(s){if(typeof s!=='string')return s;const f=!!(S&&S.fem);s=s.replace(/\{([^|{}]*)\|([^{}]*)\}/g,(_,a,b)=>f?b:a);if(f)s=s.replace(/Kael(?!a)/g,'Kaela').replace(/KAEL(?!A)/g,'KAELA');return s}
function say(name,text,o={}){
  const rn=name,gn=gG(name),tx0=text;name=gT(name);text=gT(text);
  return new Promise(res=>{
    const pl=!o.narr&&portraitLook(gn);
    const d=el('dlg'+(o.narr?' narr':'')+(pl?' pt':'')+' typing',(name?`<b>${symTag(rn)}${esc(name)}</b>`:'')+(pl?'<canvas class="por" width="64" height="60"></canvas>':'')+'<p class="nt"></p><i>▼</i>');
    const p=d.querySelector('p');let i=0,done=false,bl=null;if(!o.narr)mumStart(rn);else MUM=null;
    if(pl){const c=d.querySelector('.por'),ex=o.ex||exprOf(rn===name?text:tx0);drawPortrait(c,pl,0,ex,1);let k=0;bl=setInterval(()=>{k++;drawPortrait(c,pl,k%17===0||k%43===0,ex,!done&&k%2===1)},120)}
    const sp=[[1,34],[2,22],[4,16],[999,1]][OPT.txt]||[2,22];
    if(OPT.txt>=3&&!o.narr)mumBurst(rn,text);
    const tick=setInterval(()=>{const i0=i;i+=sp[0];p.textContent=text.slice(0,i);if(i<=text.length)mumble(text[i-1],text[i]);if(i>=text.length)finish()},sp[1]);
    function finish(){clearInterval(tick);p.textContent=text;done=true;d.classList.remove('typing')}
    const h={on(a){if(a!=='ok'&&a!=='cancel')return;if(!done){finish();return}close()}};
    function close(){clearInterval(bl);MUM=null;stack.splice(stack.indexOf(h),1);d.remove();sfx('blip');res()}
    d.addEventListener('click',()=>h.on('ok'));
    stack.push(h);
  });
}
function menu(items,o={}){
  const cls=o.cls||'center',cancel=o.cancel!==false;
  return new Promise(res=>{
    const d=o.host?(()=>{const x=document.createElement('div');x.className='box menu';o.host.appendChild(x);return x})():el('menu '+cls);
    let i=o.start!=null?o.start:Math.max(0,items.findIndex(x=>!x.dis));
    // Reiter (o.reiter=[{a,l,items}], o.ri): links/rechts oder Antippen wechselt die Liste
    const reiter=n=>{const R=o.reiter;if(R.length<2||n===o.ri)return;o.ri=(n+R.length)%R.length;items=R[o.ri].items;i=Math.max(0,items.findIndex(x=>!x.dis));d.scrollTop=0;draw();sfx('blip')};
    const sicht=()=>{const on=d.querySelector('button.on[data-j]');if(on&&d.scrollHeight>d.clientHeight){const t=on.offsetTop-(o.reiter?d.querySelector('.mr').offsetHeight:0),b=on.offsetTop+on.offsetHeight;if(t<d.scrollTop)d.scrollTop=t-4;else if(b>d.scrollTop+d.clientHeight)d.scrollTop=b-d.clientHeight+4}};
    const draw=()=>{const st=d.scrollTop,B0=items[0]&&items[0].ic&&d.querySelectorAll('button');
      if(B0&&B0.length)B0.forEach((b,j)=>b.classList.toggle('on',j===i));// Symbole stehen lassen, sonst flackern sie
      else d.innerHTML=(o.title?`<div class="mt">${esc(o.title)}</div>`:'')+(o.reiter?`<div class="mr" role="tablist">${o.reiter.map((x,j)=>`<button role="tab" data-r="${j}" aria-label="${esc(x.l)}" aria-selected="${j===o.ri}"${j===o.ri?' class="on"':''}><img src="${miURL('art_'+x.a)}" alt="">${j===o.ri?`<b>${esc(x.l)}</b>`:''}</button>`).join('')}</div>`:'')+items.map((x,j)=>`${x.kopf?`<div class="mk">${esc(x.kopf)}</div>`:''}<button data-j="${j}" class="${j===i?'on':''}${x.dis?' dis':''}">${x.ic?`<img class="mi" src="${x.ic}" alt="">`:''}${x.el!=null?elBild(x.el):''}<span>${esc(x.l)}</span>${x.r!=null?`<em>${esc(x.r)}</em>`:''}</button>`).join('');d.scrollTop=st;sicht();requestAnimationFrame(sicht);o.move&&o.move(i)};// zweimal: Die englischen Texte kommen erst danach und können länger sein
    draw();
    const h={on(a){
      if(a==='up'||a==='down'){const n=items.length;let k=i;for(let s=0;s<n;s++){k=(k+(a==='up'?-1:1)+n)%n;if(!items[k].dis||o.allowDis)break}i=k;draw();sfx('blip')}
      else if((a==='left'||a==='right')&&o.reiter)reiter(o.ri+(a==='right'?1:-1));
      else if((a==='left'||a==='right')&&o.lr){if(o.lr(i,a==='right'?1:-1)!==false){draw();sfx('blip')}}
      else if(a==='ok'){if(items[i].dis&&!o.allowDis){sfx('no');return}if(o.lr&&o.lr(i,1)!==false){draw();sfx('ok');return}done(i)}
      else if(a==='cancel'&&cancel)done(-1);
    }};
    d.addEventListener('click',e=>{const q=o.reiter&&e.target.closest('[data-r]');if(q){reiter(+q.dataset.r);return}const b=e.target.closest('button');if(!b)return;const j=+b.dataset.j;if(items[j].dis&&!o.allowDis){sfx('no');return}i=j;if(o.lr&&o.lr(j,1)!==false){draw();sfx('ok');return}done(j)});
    d.addEventListener('pointermove',e=>{const b=e.target.closest('button[data-j]');if(b&&+b.dataset.j!==i){i=+b.dataset.j;draw()}});
    function done(r){stack.splice(stack.indexOf(h),1);d.remove();sfx(r<0?'back':'ok');res(r)}
    stack.push(h);
  });
}
// Erst übersetzen, dann Kael/Kaela und {er|sie} einsetzen. Umgekehrt fand die Übersetzung Texte mit „Kaela“ nicht.
function trHtml(html){
  if(!isEN())return gG(html);
  const d=document.createElement('div');d.innerHTML=html;
  const w=document.createTreeWalker(d,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);
  for(const n of ns){const v=n.nodeValue;if(v&&v.trim())n.nodeValue=gG(tr(v))}
  return d.innerHTML;
}
function info(html){
  html=trHtml(html);
  return new Promise(res=>{
    const d=el('panel',html+`<p class="hint">${weiterText()}</p>`);
    const h={on(a){if(a==='ok'||a==='cancel'){stack.splice(stack.indexOf(h),1);d.remove();sfx('back');res()}}};
    d.addEventListener('click',()=>h.on('ok'));stack.push(h);
  });
}
async function ask(text,opts,name=''){
  const rn=name;text=gT(text);name=gT(name);opts=opts.map(gT);mumBurst(rn,text);
  const d=el('dlg',(name?`<b>${esc(name)}</b>`:'')+`<p>${esc(text)}</p>`);
  const r=await menu(opts.map(l=>({l})),{cls:'choice',cancel:false});
  d.remove();return r;
}
function toast(t){const d=el('toast',esc(gT(t)));setTimeout(()=>d.remove(),1600)}
const K=t=>say('Kael',t),Ly=t=>say('Lyra',t),Br=t=>say('Brann',t),Nar=t=>say('',t,{narr:1});
function fadeTo(v,ms=250){const f0=fade,t0=performance.now();return new Promise(r=>{const st=()=>{const k=Math.min(1,(performance.now()-t0)/ms);fade=f0+(v-f0)*k;k<1?requestAnimationFrame(st):r()};st()})}

/* ---------- Welt ---------- */
const P={px:0,py:0,moving:false,tx:0,ty:0,fx:0,fy:0};
function placePlayer(x,y){S.x=x;S.y=y;P.px=x*T;P.py=y*T;P.moving=false;P.fx=x;P.fy=y;if(S.flags&&S.flags.wolfNeu&&typeof wolfNeu==='function')setTimeout(wolfNeu,700)}
const tileAt=(m,x,y)=>{const r=m.rows[y];return r&&r[x]?r[x]:'#'};
function ents0(){
  const f=S.flags,sl=S.seal;
  switch(S.map){
    case 'burg':
      if(f.route)return[
        {id:'shop',x:3,y:5,look:'haendlerin',talk:()=>shop('Händlerin','Ich... ich verkaufe an jeden. Gold ist Gold.')},
        {id:'wirt',x:22,y:5,look:'wirt',talk:inn},
        {id:'mara',x:4,y:14,look:'mara',talk:talkMaraRoute},
        {id:'wache',x:24,y:7,look:'wache',talk:()=>say('Wache','Ihr tragt das Siegel nicht mehr... Geht. Ich habe Euch nicht gesehen.')}];
      if(f.endA)return[
        {id:'aurel',x:13,y:5,look:'aurel',talk:null},{id:'mara',x:10,y:9,look:'mara'},{id:'b1',x:16,y:9,look:'buerger'},{id:'b2',x:11,y:6,look:'wache'},{id:'b3',x:15,y:6,look:'wache'},{id:'kind',x:12,y:10,look:'kind'},{id:'brann',x:14,y:8,lk:lookOf(S.party.find(m=>m.id==='brann')||mkMember('brann'))}];
      return[
        {id:'em1',x:11,y:3,emblem:'orden'},{id:'em2',x:14,y:3,emblem:'orden'},
        !f.koenig&&!f.intro&&{id:'severus',x:15,y:5,look:'severus'},
        f.jost&&!f.cassian&&!f.route&&!f.endB&&{id:'cassian',x:16,y:7,lk:lookOf(mkMember('cassian')),talk:()=>cassianJoin(1)},
        S.away&&S.away.cassian&&bund()!=='daemmerung'&&!(bund()==='kreis'&&((S.bond&&S.bond.cassian)||0)<CASSIAN_VERTRAUEN)&&{id:'cassianW',x:16,y:7,lk:lookOf(S.away.cassian),talk:async()=>{await say('Cassian','Ihr seid zurück. Dann reite ich wieder mit Euch, Kael.');awayBack('cassian');save()}},
        {id:'aurel',x:13,y:5,look:'aurel',talk:talkAurel},
        {id:'shop',x:3,y:5,look:'haendlerin',talk:()=>shop('Händlerin','Tränke und Federn für die Helden des Ordens!')},
        {id:'wirt',x:22,y:5,look:'wirt',talk:inn},
        {id:'mara',x:4,y:14,look:'mara',talk:talkMara},
        {id:'kind',x:21,y:14,look:'kind',talk:talkKind},
        {id:'buerger',x:8,y:10,look:'buerger',talk:talkBuerger},
        {id:'benedikt',x:9,y:6,look:'benedikt',talk:talkBenedikt},
        {id:'tobi',x:17,y:8,look:'ritter',talk:talkKnappe},
        {id:'ausrufer',x:15,y:10,look:'ausrufer',talk:talkAusrufer},
        {id:'wache',x:24,y:7,look:'wache',talk:()=>say('Wache',S.chap<3?'Gute Jagd, {Herr|Herrin} Kael. Möge das Licht Eure Klinge führen.':'Man hört, Ihr habt den Nebelwald gesäubert. Die Siedler packen schon ihre Wagen.')}].filter(Boolean);
    case 'feld':return[
      {id:'bauerS',x:14,y:4,look:'bauer',talk:talkBauerStimmung},
      isNight()&&S.chap>=2&&!f.route&&{id:'kapuze',x:10,y:12,look:'kultist',talk:talkKapuze},{id:'haendler',x:3,y:7,look:'haendler',talk:()=>shop('Wanderhändler','Ordenswaren, frisch aus der Sonnenburg! Bald wächst hier Ordensweizen, sagt man.')},
      !f.fc1&&{id:'fc1',x:27,y:2,chest:1,talk:()=>chestGear('fc1','beschlagen')},
      !f.fc2&&{id:'fc2',x:2,y:17,chest:1,talk:()=>chestGear('fc2','kapuze')},
      {id:'feuer',x:6,y:6,fire:1,talk:campfire},
      f.jost?{id:'feuer2',x:23,y:3,fire:1,talk:campfire}:{id:'jost',x:24,y:4,look:'jost',talk:bossJost},
      f.cassian&&!f.route&&{id:'kr1',x:25,y:3,look:'koenigsritter',talk:talkKRitter},f.cassian&&!f.route&&{id:'kr2',x:22,y:4,look:'koenigsritter',talk:talkKRitter},
      !f.jost&&{id:'jb',x:22,y:3,look:'bandit',talk:()=>say('Wegelagerer','Red mit dem Boss, Blechkopf.')}].filter(Boolean);
    case 'dorf':return[
      !f.puppe&&{id:'puppe',x:4,y:4,item:1,talk:pickPuppe},
      !f.seite&&{id:'seite',x:16,y:4,item:1,talk:pickSeite},
      !f.dc1&&{id:'dc1',x:20,y:2,chest:1,talk:()=>chestGear('dc1','bartaxt')},
      !f.f1&&{id:'f1',x:7,y:5,look:'bauer',shadow:sl,foe:['laeufer','laeuferin'],flag:'f1'},
      !f.f2&&{id:'f2',x:18,y:9,look:'baeuerin',shadow:sl,foe:['laeuferin','laeufer'],flag:'f2'},
      !f.f3&&{id:'f3',x:8,y:15,look:'alter',shadow:sl,foe:['grau','laeufer'],flag:'f3'},
      {id:'feuer',x:21,y:10,fire:1,talk:campfire},
      !f.hirte&&{id:'hirte',x:12,y:10,look:'hirte',shadow:sl,talk:bossHirte},
      !f.hirte&&!f.tarek1&&{id:'tarek1',x:20,y:15,look:'tarek',shadow:sl,talk:tarekWeidenau},
      !f.hirte&&!f.tarek1&&{id:'tarek1a',x:21,y:15,look:'kind',shadow:sl,talk:tarekWeidenau},
      !f.hirte&&!f.tarek1&&{id:'tarek1b',x:20,y:16,look:'kind',shadow:sl,talk:tarekWeidenau},
      f.hirte&&{id:'gesa',x:13,y:4,look:'gesa',talk:talkWitwe},
      S.chap>=3&&{id:'dsied',x:9,y:8,look:'siedler',talk:talkDorfSiedler},S.chap>=3&&{id:'dsied2',x:18,y:15,look:'siedlerin',talk:talkDorfSiedler},
      S.chap>=3&&{id:'dfah1',x:5,y:3,emblem:'orden',torn:S.chap>=4},S.chap>=3&&{id:'dfah2',x:16,y:12,emblem:'orden',torn:S.chap>=4},f.hirte&&{id:'em4',x:15,y:3,emblem:'kreis'}].filter(Boolean);
    case 'wald':return[
      !f.c1&&{id:'c1',x:5,y:13,chest:1,talk:()=>chest('c1','aether',2)},
      !f.c2&&{id:'c2',x:21,y:13,chest:1,talk:()=>chestGear('c2','kriegshammer')},
      !f.c4&&{id:'c4',x:20,y:5,chest:1,talk:()=>chest('c4','feder',2)},
      !f.c3&&{id:'c3',x:3,y:5,chest:1,talk:()=>chestGear('c3','schuppen')},
      {id:'feuer',x:21,y:17,fire:1,talk:campfire},
      !f.hexe&&spuren()>=3&&{id:'hexe',x:12,y:2,look:'hexe',shadow:sl&&now>GL,talk:bossHexe}].filter(Boolean);
    case 'klamm':return[
      !has('morla')&&!f.morlaGone&&{id:'morla',x:13,y:4,lk:lookOf(mkMember('morla')),talk:talkMorla},
      {id:'feuer',x:8,y:4,fire:1,talk:campfire},
      !f.kc3&&{id:'kc3',x:31,y:1,chest:1,talk:()=>chest('kc3','aether',3)},
      !f.kc4&&{id:'kc4',x:2,y:18,chest:1,talk:()=>chest('kc4','feder',2)},
      !f.kc5&&{id:'kc5',x:30,y:13,chest:1,talk:()=>chest('kc5','trank',5)},
      !f.kc6&&{id:'kc6',x:21,y:21,chest:1,talk:()=>chest('kc6','feuerfl',4)},
      !f.kf3&&{id:'kf3',x:16,y:8,look:'golem',foe:['golem','harpyie'],flag:'kf3'},
      !f.kf4&&{id:'kf4',x:10,y:13,look:'harpyie',foe:['harpyie','harpyie','harpyie'],flag:'kf4'},
      !f.kf5&&{id:'kf5',x:14,y:17,look:'schrat',foe:['schrat','spinne','spinne'],flag:'kf5'},
      !f.stein&&{id:'stein',x:20,y:20,look:'golemb',talk:bossStein},
      {id:'ru1',x:12,y:13,rune:1,lit:!!f.runes||(f.rseq||'').includes('a'),talk:()=>touchRune('a')},
      {id:'ru2',x:9,y:15,rune:1,lit:!!f.runes||(f.rseq||'').includes('b'),talk:()=>touchRune('b')},
      {id:'ru3',x:7,y:4,rune:1,lit:!!f.runes||(f.rseq||'').includes('c'),talk:()=>touchRune('c')},
      !f.stein&&{id:'tafel',x:19,y:19,sign:1,stone:1,talk:()=>Nar('Eine verwitterte Steintafel: „Wasser weckt den Stein. Holz gibt ihm Kraft. Feuer öffnet ihm die Augen.“')}].filter(Boolean);
    case 'hoehle':return[
      !f.endB&&{id:'feuer',x:7,y:4,fire:1,talk:campfire},
      (f.ch3&&!f.route)&&{id:'lyra',x:11,y:13,lk:lookOf(S.lyraM||mkMember('lyra')),talk:f.endB?talkLyraEnd:null},
      f.ch3&&{id:'mila',x:9,y:15,look:'mila',shadow:sl,talk:f.endB?()=>say('Mila','Bist du jetzt wieder {ein guter Ritter|eine gute Ritterin}? Lyra sagt, man kann es wieder werden. Stimmt das?'):null},
      f.ch3&&{id:'tomek',x:11,y:15,look:'tomek',shadow:sl,talk:f.endB?()=>say('Tomek','Du hast meinen Papa mit der Mistgabel... ich will nicht mit dir reden.'):null},
      f.ch3&&{id:'hanne',x:13,y:15,look:'hanne',shadow:sl,talk:f.endB?()=>say('Hanne','Hast du meinen Holzvogel gesehen? Er hat einen kaputten Flügel.'):null}].filter(Boolean);
    case 'stadt':return[
      !f.route&&!f.lichtWeg&&{id:'bischof',x:13,y:5,look:'bischof',talk:talkBischof},
      !has('sigrun')&&!f.sigrunGone&&{id:'sigrun',x:17,y:9,lk:lookOf(mkMember('sigrun')),talk:talkSigrun},
      {id:'hehler',x:5,y:10,look:'hehler',talk:talkHehler},
      f.route&&!f.rf1&&{id:'rf1',x:12,y:6,look:'ritter',foe:['ritter','inquis'],flag:'rf1'},
      f.route&&!f.rf2&&{id:'rf2',x:13,y:6,look:'ritter',foe:['ritter','ritter'],flag:'rf2'},
      {id:'schreiber',x:18,y:5,look:'schreiber',talk:talkSchreiber},
      {id:'schmiedin',x:4,y:15,look:'schmiedin',talk:async()=>{const r=await ask('Klingen, Rüstungen und Verbesserungen. Was darf es sein?',['Waren ansehen','Ausrüstung verbessern','Alte Rüstungen einschmelzen','Nichts'],'Schmiedin');if(r===0)await shop('Schmiedin','Hier gibt es alles, was der Orden je geschmiedet hat.',{cats:[0,1],wide:1});if(r===1)await smithMenu();if(r===2)await schmelzMenu()}},
      {id:'apo',x:23,y:15,look:'apothekerin',talk:()=>shop('Apothekerin','Tees, Tränke und Flaschen voller Feuer. Für die Feinde des Lichts.',{cats:[2],city:1})},
      !f.route&&{id:'ausrufer',x:9,y:7,look:'ausrufer',talk:talkAusrufer},{id:'em1',x:11,y:3,emblem:'orden'},{id:'em2',x:16,y:3,emblem:'orden'},
      {id:'clara',x:10,y:5,look:'nonne',talk:talkNovizin},
      {id:'ute',x:7,y:13,look:'baeuerin',talk:talkWaescherin},
      predigerDa()&&{id:'praed',x:2,y:9,look:'imperia',talk:talkPrediger},
      {id:'markt',x:19,y:9,look:'haendlerin',talk:talkMarktfrau},
      {id:'s1',x:7,y:9,look:'siedler',talk:talkSiedler},
      {id:'s2',x:20,y:10,look:'siedlerin',talk:talkSiedlerin},
      {id:'skind',x:16,y:11,look:'kind',talk:()=>say('Junge','Mama sagt, in Weidenau bekomme ich ein eigenes Zimmer! Mit einem Fenster und einem Holzpferd, das schon da ist!')},
      {id:'brett',x:15,y:7,board:1,talk:questBoard},
      {id:'sw',x:26,y:7,look:'wache',talk:()=>say('Wache','Willkommen in Aurenhall, {Herr Ritter|Frau Ritterin}. Die Stadt betet jeden Abend für Euren Feldzug.')},
      !f.sc1&&{id:'sc1',x:1,y:16,chest:1,talk:()=>chest('sc1','tee',3)}].filter(Boolean);
    case 'kerker':return[
      !f.kc1&&{id:'kc1',x:1,y:2,chest:1,talk:()=>chest('kc1','feuerfl',3)},
      !f.kc2&&{id:'kc2',x:22,y:2,chest:1,talk:()=>chest('kc2','feder',2)},
      {id:'p1',x:2,y:8,look:'gefangener',shadow:sl,talk:talkGefangener},
      {id:'p2',x:22,y:8,look:'heilerin',shadow:sl,talk:talkHeilerin},
      !f.kf1&&{id:'kf1',x:17,y:3,look:'gefangener',shadow:sl,foe:['gefangen','ratte'],flag:'kf1'},
      !f.kf2&&{id:'kf2',x:6,y:3,look:'ratte',shadow:sl,foe:['ratte','ratte','fluester'],flag:'kf2'},
      {id:'feuer',x:9,y:11,fire:1,talk:campfire},
      !f.koloss&&!f.kgate&&{id:'g1',x:11,y:9,gate:1,talk:()=>Nar('Ein schweres Eisengitter versperrt das untere Gewölbe. Irgendwo müssen Hebel sein.')},
      !f.koloss&&!f.kgate&&{id:'g2',x:12,y:9,gate:1,talk:()=>Nar('Ein schweres Eisengitter versperrt das untere Gewölbe. Irgendwo müssen Hebel sein.')},
      !f.koloss&&!f.kgate&&{id:'g3',x:13,y:9,gate:1,talk:()=>Nar('Ein schweres Eisengitter versperrt das untere Gewölbe. Irgendwo müssen Hebel sein.')},
      !f.koloss&&!f.kgate&&{id:'kins',x:13,y:4,sign:1,stone:1,talk:()=>Nar('In die Wand geritzt: „Wo die Sonne sinkt. Wo sie aufgeht. Wo sie am höchsten steht.“')},
      !f.koloss&&{id:'kl1',x:2,y:7,lever:1,on:!!f.kgate||(f.kseq||'').includes('a'),talk:()=>pullLever('a')},
      !f.koloss&&{id:'kl2',x:21,y:7,lever:1,on:!!f.kgate||(f.kseq||'').includes('b'),talk:()=>pullLever('b')},
      !f.koloss&&{id:'kl3',x:11,y:2,lever:1,on:!!f.kgate||(f.kseq||'').includes('c'),talk:()=>pullLever('c')},
      !f.koloss&&{id:'koloss',x:12,y:12,look:'schmied',shadow:sl,talk:bossKoloss}].filter(Boolean);
    case 'bucht':return[
      !f.bc1&&{id:'bc1',x:2,y:15,chest:1,talk:()=>chest('bc1','eissp',3)},
      !f.bc2&&{id:'bc2',x:17,y:1,chest:1,talk:()=>chestGear('bc2','morgenroete')},
      !f.bf1&&{id:'bf1',x:12,y:5,look:'fischer',shadow:sl,foe:['netz','gischt'],flag:'bf1'},
      !f.bf2&&{id:'bf2',x:13,y:12,look:'bootsbauer',shadow:sl,foe:['salz','netz'],flag:'bf2'},
      !f.bf3&&{id:'bf3',x:4,y:4,look:'fischerin',shadow:sl,foe:['gischt','gischt'],flag:'bf3'},
      {id:'feuer',x:8,y:15,fire:1,talk:campfire},
      !f.hauke&&{id:'hauke',x:24,y:8,look:'kapitaen',shadow:sl,talk:bossHauke},
      f.hauke&&{id:'altf',x:10,y:9,look:'fischer',talk:talkFischer}].filter(Boolean);
    case 'pass':return[
      !f.pc1&&{id:'pc1',x:1,y:8,chest:1,talk:()=>chestGear('pc1','runenpanzer')},
      !f.pc2&&{id:'pc2',x:23,y:13,chest:1,talk:()=>chest('pc2','feder',2)},
      !f.pf1&&{id:'pf1',x:6,y:11,look:'fluechtling',shadow:sl,foe:['schnee','schnee'],flag:'pf1'},
      !f.pf2&&{id:'pf2',x:20,y:8,look:'golem',foe:['golem','harpyie'],flag:'pf2'},
      {id:'feuer',x:21,y:17,fire:1,talk:campfire},
      !f.gunnar&&{id:'gunnar',x:12,y:2,look:'bergfuehrer',shadow:sl,talk:bossGunnar}].filter(Boolean);
    case 'kloster':return[
      {id:'oda',x:11,y:4,look:'oda',talk:talkOda},
      {id:'agnes',x:4,y:7,look:'nonne',talk:()=>shop('Schwester Agnes','Kräuter, Tränke und Federn. Wir teilen, was wir haben.',{cats:[2],city:1})},
      {id:'fl1',x:16,y:8,look:'fluechtling',shadow:sl,talk:()=>talkFluecht(0)},
      {id:'fl2',x:18,y:9,look:'fluechtlingin',shadow:sl,talk:()=>talkFluecht(1)},
      {id:'fl3',x:7,y:10,look:'kind',shadow:sl,talk:()=>talkFluecht(2)},
      !f.klc1&&{id:'klc1',x:19,y:13,chest:1,talk:()=>chest('klc1','aether',3)}].filter(Boolean);
    case 'moor':return[
      !f.mc1&&{id:'mc1',x:17,y:1,chest:1,talk:()=>chestGear('mc1','nordklinge')},
      !f.mc2&&{id:'mc2',x:2,y:15,chest:1,talk:()=>chest('mc2','tee',3)},
      !f.mf1&&{id:'mf1',x:14,y:7,look:'torf',shadow:sl,foe:['moorleiche','sumpfhexe'],flag:'mf1'},
      !f.mf2&&{id:'mf2',x:22,y:14,look:'korb',shadow:sl,foe:['sumpfhexe','irrlicht2'],flag:'mf2'},
      {id:'feuer',x:22,y:8,fire:1,talk:campfire},
      !f.bertold&&{id:'bertold',x:5,y:3,look:'einsiedler',shadow:sl,talk:bossBertold}].filter(Boolean);
    case 'wacht':return[
      {id:'rudger',x:9,y:8,look:'rudger',talk:talkRudger},
      {id:'wsold',x:4,y:10,look:'wache',talk:talkWSold},
      {id:'wbuch',x:16,y:7,sign:1,talk:readLogbuch},
      {id:'feuer',x:16,y:11,fire:1,talk:campfire},
      !f.wc1&&{id:'wc1',x:1,y:1,chest:1,talk:()=>chest('wc1','trank',3)},
      !f.wc2&&{id:'wc2',x:18,y:1,chest:1,talk:()=>chest('wc2','tee',2)},
      !f.wf1&&{id:'wf1',x:3,y:2,look:'kraehe',foe:['kraehe','kraehe'],flag:'wf1'},
      !f.wf2&&{id:'wf2',x:16,y:2,look:'kraehe',foe:['kraehe','spinne','kraehe'],flag:'wf2'},
      !(f.wf1&&f.wf2)&&{id:'wg1',x:9,y:5,gate:1,talk:wGate},
      !(f.wf1&&f.wf2)&&{id:'wg2',x:10,y:5,gate:1,talk:wGate},
      !f.wk&&{id:'wk',x:9,y:2,look:'kraeheb',talk:bossKraehen},
      f.wsignal?{id:'signal',x:10,y:1,fire:1,talk:()=>Nar('Das Signalfeuer lodert hoch über dem Grenzweg.')}:{id:'signal',x:10,y:1,brazier:1,talk:lightSignal}].filter(Boolean);
    case 'mine':return[
      {id:'feuer',x:19,y:14,fire:1,talk:campfire},
      !f.minc1&&{id:'minc1',x:1,y:1,chest:1,talk:()=>chestGear('minc1','runenpanzer')},
      !f.minc2&&{id:'minc2',x:20,y:9,chest:1,talk:()=>chest('minc2','feder',3)},
      !f.mc3&&{id:'mc3',x:1,y:12,chest:1,talk:()=>chest('mc3','aether',3)},
      !f.minenwyrm&&{id:'minenwyrm',x:18,y:2,look:'minenwyrm',talk:bossMinenwyrm}].filter(Boolean);
    case 'grab':return[
      {id:'feuer',x:15,y:16,fire:1,talk:campfire},
      !f.grabc1&&{id:'grabc1',x:1,y:1,chest:1,talk:()=>chestGear('grabc1','zweihaender')},
      !f.grabc2&&{id:'grabc2',x:24,y:1,chest:1,talk:()=>chestGear('grabc2','sternenzepter')},
      !f.gc3&&{id:'gc3',x:1,y:16,chest:1,talk:()=>chest('gc3','trank',6)},
      !f.huegelkoenig&&{id:'huegelkoenig',x:13,y:2,look:'huegelk',talk:bossHuegel}].filter(Boolean);
    case 'kessel':return[
      {id:'ktafel',x:13,y:1,sign:1,talk:kTafel},
      {id:'khaus',x:4,y:8,spot:1,talk:kHaus},
      {id:'kgrab',x:12,y:13,spot:1,talk:kGrab},
      {id:'kdaem',x:17,y:3,emblem:'daemmerung',talk:kDaemmer},
      S.away&&S.away.brann&&!(bund()==='orden'&&riss()<11)&&{id:'brannW',x:10,y:8,lk:lookOf(S.away.brann),talk:async()=>{await Br('Na endlich. Ich dachte schon, ich müsste die Ruinen allein bewachen.');awayBack('brann');save()}},
      f.kdaem&&!f.ef4&&{id:'ef4',x:14,y:5,look:'kultist',foe:['kultist','kultistin','schatten'],flag:'ef4'},
      {id:'kbrunnen',x:11,y:6,spot:1,talk:kBrunnen},
      !f.tarek2&&{id:'tarek2',x:8,y:11,look:'tarek',shadow:sl,talk:tarekKessel},
      !f.kbanner&&{id:'kbanner',x:20,y:4,item:1,talk:kBanner},
      {id:'feuer',x:22,y:15,fire:1,talk:campfire},
      !f.ksc1&&{id:'ksc1',x:24,y:1,chest:1,talk:kesselKiste},
      !f.ksc2&&{id:'ksc2',x:1,y:15,chest:1,talk:()=>chest('ksc2','feder',2)},
      !f.ef1&&{id:'ef1',x:8,y:12,look:'aschhund',foe:['aschhund','aschhund'],flag:'ef1'},
      !f.ef2&&{id:'ef2',x:20,y:8,look:'kraehe',foe:['kraehe','aschhund','kraehe'],flag:'ef2'},
      !f.ef3&&{id:'ef3',x:14,y:2,look:'aschhund',foe:['aschhund','skelett','aschhund'],flag:'ef3'}].filter(Boolean);
    case 'garten':return[
      !f.gs1&&{id:'gs1',x:5,y:3,item:1,talk:spurSchuh},
      {id:'gs2',x:9,y:12,spot:1,talk:spurKreide},
      {id:'hedda',x:7,y:4,look:'hedda',talk:talkHedda},
      {id:'quelle',x:7,y:8,spot:1,talk:kreisQuelle},
      f.hedda&&{id:'wurzelh',x:19,y:6,look:'wurzelh',talk:()=>shop('Wurzelhändler','Kräuter aus dem Wurzelgarten. Für jeden, der Hilfe braucht, auch für Ritter.',{cats:[2],city:1})},
      {id:'em3',x:11,y:5,emblem:'kreis'},
      {id:'gs3',x:11,y:6,spot:1,talk:spurVersteck},
      f.hexe&&!f.tarek3&&{id:'tarek3',x:13,y:9,look:'tarek',shadow:sl,talk:tarekGarten},
      f.hexe&&!f.tarek3&&{id:'tarek3a',x:14,y:9,look:'kind',shadow:sl,talk:tarekKind},
      f.hexe&&!f.tarek3&&{id:'tarek3b',x:14,y:10,look:'kind',shadow:sl,talk:tarekKind},
      {id:'feuer',x:14,y:13,fire:1,talk:campfire},
      !f.gc1&&{id:'gc1',x:2,y:1,chest:1,talk:()=>chest('gc1','aether',2)},
      !f.gc2&&{id:'gc2',x:21,y:13,chest:1,talk:()=>chest('gc2','tee',3)},
      !f.gf1&&{id:'gf1',x:18,y:3,look:'wurzler',foe:['wurzler','spinne'],flag:'gf1'},
      !f.gf2&&{id:'gf2',x:3,y:12,look:'schrat',foe:['schrat','wurzler'],flag:'gf2'},
      !f.gf3&&{id:'gf3',x:19,y:10,look:'wurzler',foe:['wurzler','wurzler'],flag:'gf3'}].filter(Boolean);
    case 'archiv':return[
      {id:'apriester',x:12,y:11,look:'nonne',talk:talkArchivPriester},
      {id:'landbuch',x:10,y:1,sign:1,talk:readLandbuch},
      !f.archivar&&{id:'archivar',x:10,y:2,look:'archivar',talk:bossArchivar},
      !f.ac1&&{id:'ac1',x:1,y:2,chest:1,talk:()=>chest('ac1','aether',3)},
      !f.ac2&&{id:'ac2',x:20,y:10,chest:1,talk:()=>chest('ac2','feder',2)},
      !f.af1&&{id:'af1',x:3,y:4,look:'tinte',foe:['tinte','flatter'],flag:'af1'},
      !f.af2&&{id:'af2',x:17,y:6,look:'skelett',foe:['skelett','tinte'],flag:'af2'},
      !f.af3&&{id:'af3',x:8,y:8,look:'tinte',foe:['tinte','tinte','flatter'],flag:'af3'}].filter(Boolean);
    case 'thron':return[
      {id:'severus',x:9,y:2,wx:8,look:'severus',talk:talkSeverusThron},{id:'severus_r',x:10,y:2,spot:1,talk:talkSeverusThron},
      {id:'pw1',x:7,y:5,look:'koenigsritter',talk:()=>say('Königlicher Ritter','Haltung, Ritter. Ihr steht vor dem Sonnenkönig.')},
      {id:'pw2',x:12,y:5,look:'koenigsritter',talk:()=>say('Königlicher Ritter',S.chap>=4?'Man sagt, in den Grenzlanden reißen sie die Sonnenfahnen herunter.':'Seine Majestät hat heute gute Laune. Das ist selten.')},
      {id:'tem1',x:5,y:14,emblem:'orden'},{id:'tem2',x:14,y:14,emblem:'orden'}].filter(Boolean);
    case 'dom':return[
      !f.dch1&&{id:'dch1',x:1,y:1,chest:1,talk:()=>chest('dch1','feder',3)},
      !f.dch2&&{id:'dch2',x:20,y:1,chest:1,talk:()=>chest('dch2','aether',3)},
      !f.df1&&{id:'df1',x:5,y:12,look:'ritter',foe:['ritter','inquis'],flag:'df1'},
      !f.df2&&{id:'df2',x:16,y:12,look:'waechter',foe:['waechter','ritter'],flag:'df2'},
      !f.df3&&{id:'df3',x:10,y:9,look:'inquis',foe:['inquis','ritter','inquis'],flag:'df3'},
      !f.df4&&{id:'df4',x:11,y:9,look:'waechter',foe:['waechter','inquis'],flag:'df4'},
      !f.aurelBoss&&{id:'aurel',x:10,y:2,look:'aurel',talk:bossAurelian}].filter(Boolean);
  }
  return[];
}
function ents(){if(S.map==='rueck')return S.rb?extraEnts():[];const a=ents0();a.push(...extraEnts());
  if(S.pq)for(const id in PQ){const q=PQ[id];if(q.map!==S.map)continue;
    if(S.pq[id]===1&&has(id))a.push({id:'pq_'+id,x:q.x,y:q.y,look:q.look,pq:1,talk:()=>pqRun(id)});
    if(id==='sigrun'&&S.pq[id]===2)a.push({id:'feuerS',x:q.x,y:q.y,fire:1,talk:campfire})}
  if(S.map==='stadt')a.push({id:'arena',x:24,y:9,look:'wache',talk:arenaMenu});
  if(S.map==='pass'&&(S.flags.hirte||S.flags.route)){a.push({id:'turmtor',x:4,y:13,tower:1,lit:true,talk:turmEnter});for(const[x,y]of[[3,13],[5,13],[3,12],[4,12],[5,12],[3,11],[4,11],[5,11],[3,10],[4,10],[5,10]])a.push({id:'tw'+x+'_'+y,x,y,spot:1,talk:turmEnter})}
  if(S.map==='turm')a.push(...turmEnts());
  return a}
const entAt=(x,y)=>ents().find(e=>e.x===x&&e.y===y);
function solidAt(x,y){const m=MAPS[S.map];if(x<0||y<0||y>=m.rows.length||x>=m.rows[0].length)return true;return SOLID.has(tileAt(m,x,y))||!!entAt(x,y)}
const DV={up:[0,-1,0],right:[1,0,1],down:[0,1,2],left:[-1,0,3]};
function tryMove(d){
  const[dx,dy,di]=DV[d];S.dir=di;
  const nx=S.x+dx,ny=S.y+dy,e=entAt(nx,ny);
  if(e&&e.foe){run(()=>fightFoe(e));return}
  if(solidAt(nx,ny))return;
  P.fx=S.x;P.fy=S.y;P.tx=nx;P.ty=ny;P.moving=true;
}
async function interact(){
  const[dx,dy]=Object.values(DV)[S.dir];
  const e=entAt(S.x+dx,S.y+dy);
  if(!e)return;
  if(e.foe)return fightFoe(e);
  if(e.talk)await e.talk();
}
async function onStep(){
  const m=MAPS[S.map];
  if(S.flags.endB&&!S.flags.route&&S.map==='hoehle'&&S.y===0)return hoehleExit();
  const ex=m.exits.find(e=>e.x===S.x&&e.y===S.y);
  if(ex){if(ex.deny&&await ex.deny())return;return go(ex.to,ex.tx,ex.ty)}
  if(await trig(S.x,S.y))return;
  const encL=S.flags.endB?(S.flags.route?(S.map==='dom'?m.enc:ROUTE_ENC[S.map]):null):m.enc;
  const wasN=isNight();S.clk=(S.clk||0)+1;
  if(OUTDOOR.has(S.map)&&isNight()!==wasN)toast(isNight()?'Die Nacht bricht herein. Andere Kreaturen erwachen.':'Der Morgen graut.');
  if(encL&&await nwNacht())return;
  if(encL){S.steps++;if(S.steps>7&&Math.random()<(isNight()&&OUTDOOR.has(S.map)?1/10:1/13)){S.steps=0;
    if(riderOk()&&Math.random()<RIDER_P*(S.flags.rjW===1?RIDER_ALT:1)*(1+ruf('kontakt_daemmerung')*DAEMMER_RIDER)){await riderAmbush()}
    else if(inqOk()&&Math.random()<INQ_P){await inqAmbush()}
    else if(isNight()&&OUTDOOR.has(S.map)&&!S.flags.route&&S.chap>=2&&Math.random()<.12){await battle(pick([['kultist','schatten'],['kultistin','kultist'],['kultist','kultistin','schattenhund']]),{intro:'Dämmerkultisten tauchen aus der Dunkelheit auf!'})}
    else if(isNight()&&OUTDOOR.has(S.map)&&!S.flags.route&&Math.random()<.4){ESC=Math.max(.45,Math.min(1.6,avgLv()/18));try{await battle(pick(S.map==='bucht'&&Math.random()<SI_NACHT_P?SI_NACHT:NIGHT_ENC),{intro:'Kreaturen der Nacht greifen an!'})}finally{ESC=null}if(!S.flags.nacht1&&mode==='walk')await firstNight()}
    else if(typeof wrJagdOk==='function'&&wrJagdOk())await wrJagd()
    else if(nwTagOk())await nwTagKampf()
    else{const E=pick(encL);if(!gwLeise(E))await battle(E)}}}
}
const OUTDOOR=new Set(['garten','kessel','feld','dorf','wald','klamm','bucht','pass','moor','stadt','burg','kloster']);
const DAYN=400;
// In Kessel ist immer Nacht, egal wie spät es anderswo ist
const IMMER_NACHT=new Set(['kessel']);
function nightA(){if(!S||!OUTDOOR.has(S.map))return 0;if(IMMER_NACHT.has(S.map))return .62;const c=(S.clk||0)%DAYN;if(c<190)return 0;if(c<210)return (c-190)/20*.62;if(c<390)return .62;return (DAYN-c)/10*.62}
const isNight=()=>{if(!S)return false;if(IMMER_NACHT.has(S.map))return true;const c=(S.clk||0)%DAYN;return c>=200&&c<395};
const NIGHT_ENC=[['schatten','schatten'],['schattenhund','schattenhund','schattenhund'],['schatten','schattenhund'],['nachtmahr'],['schatten','schatten','schattenhund'],['nachtmahr','schatten'],['skelett','flatter']];
// Schattenreiter: selten, nur nachts draußen, erst ab Kapitel 2
// Je mehr Kontakt zur Dämmerung, desto öfter rufen ihre Leute die Reiter
const RIDER_P=.04,RIDER_ALT=.25,DAEMMER_RIDER=.5;
// Inquisition: kommt, wenn der Ruf beim Orden so tief ist oder Kael dem Alten Kreis geholfen hat
const INQ_RUF=-2,INQ_P=.05;
const inqOk=()=>S&&S.chap>=2&&!isNight()&&OUTDOOR.has(S.map)&&!S.flags.route&&S.seal&&(ruf('ruf_orden')<=INQ_RUF||S.flags.kreisHilfe);
const riderOk=()=>S&&S.chap>=2&&isNight()&&OUTDOOR.has(S.map)&&!S.flags.route;// rjW 1: Roderichs Reiter haben Ruhe gefunden, nur ganz selten kommt noch ein älterer allein (js/reiterjagd.js)
const NC=document.createElement('canvas');NC.width=320;NC.height=240;const nc=NC.getContext('2d');
function drawNight(ox,oy){
  const a=nightA();if(a<=0)return;
  nc.globalCompositeOperation='source-over';nc.clearRect(0,0,W,H);nc.fillStyle=`rgba(8,12,42,${a})`;nc.fillRect(0,0,W,H);
  nc.globalCompositeOperation='destination-out';
  const hole=(x,y,r,k)=>{const gr=nc.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(0,0,0,${k})`);gr.addColorStop(.6,`rgba(0,0,0,${k*.6})`);gr.addColorStop(1,'rgba(0,0,0,0)');nc.fillStyle=gr;nc.beginPath();nc.arc(x,y,r,0,7);nc.fill()};
  hole(P.px-ox+8,P.py-oy+6,54,.8);
  const fires=ents().filter(e=>e.fire||(e.rune&&e.lit));
  for(const e of fires)hole(e.x*T-ox+8,e.y*T-oy+8,e.fire?62+Math.sin(now/140+e.x)*3:26,e.fire?.95:.6);
  g.drawImage(NC,0,0);
  for(const e of fires)if(e.fire){const x=e.x*T-ox+8,y=e.y*T-oy+8,gr=g.createRadialGradient(x,y,0,x,y,50);gr.addColorStop(0,`rgba(255,150,60,${.22*a/.62})`);gr.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,50,0,7);g.fill()}
  if(a>.3){g.fillStyle='rgba(255,255,230,.7)';for(let i=0;i<14;i++){const sx=(i*97+13)%W,sy=(i*53+7)%70;if((now/600+i)%5>.6)g.fillRect(sx,sy,1,1)}}
}
/* ---------- Wetter auf der Karte: Schnee, Regen, Bodennebel ---------- */
// Partikel liegen im Bildschirmraum und wandern beim Laufen leicht mit (Tiefe d), damit es nicht am Bild klebt.
const WXMAP={garten:{fog:4},kessel:{fog:2},pass:{snow:64,fog:4},kloster:{snow:30},wald:{fog:5},moor:{fog:3},bucht:{rain:54}};
const WX={map:null,p:[],fog:[],wisp:[],ox:0,oy:0,avg:16,cap:1};
const wxOn=()=>OPT.wx!==0;
function wxSnow(p,top){p.d=.5+Math.random()*.8;p.x=Math.random()*W;p.y=top?-2-Math.random()*20:Math.random()*H;p.vy=7+11*p.d;p.ph=Math.random()*7;p.sz=p.d>1.05?2:1;return p}
function wxRain(p,top){p.d=.6+Math.random()*.6;p.x=Math.random()*(W+40);p.y=top?-8-Math.random()*40:Math.random()*H;p.vy=170+90*p.d;p.gy=20+Math.random()*(H-20);p.sp=0;return p}
function wxInit(){
  const c=WXMAP[S.map]||{},k=WX.cap;WX.map=S.map;WX.p=[];WX.fog=[];WX.wisp=[];
  for(let i=0;i<Math.round((c.snow||0)*k);i++)WX.p.push(wxSnow({t:'s'}));
  for(let i=0;i<Math.round((c.rain||0)*k);i++)WX.p.push(wxRain({t:'r'}));
  for(let i=0;i<(c.fog||0);i++)WX.fog.push({x:Math.random()*(W+160)-80,y:30+Math.random()*(H-30),w:70+Math.random()*60,h:10+Math.random()*8,vx:3+Math.random()*6,d:.6+Math.random()*.5});
}
function drawWeather(ox,oy,dt){
  if(!wxOn()){WX.map=null;return}
  // Wenn es ruckelt: Partikelzahl automatisch halbieren (höchstens zweimal)
  WX.avg=WX.avg*.97+Math.min(dt,60)*.03;
  if(WX.avg>27&&WX.cap>.3){WX.cap*=.5;WX.avg=16;WX.map=null}
  if(WX.map!==S.map){wxInit();WX.ox=ox;WX.oy=oy}
  const dx=ox-WX.ox,dy=oy-WX.oy;WX.ox=ox;WX.oy=oy;const s=dt/1000;
  const big=Math.abs(dx)+Math.abs(dy)>40;// Szenenwechsel: nicht mitziehen
  if(WX.fog.length){
    for(const f of WX.fog){
      f.x+=f.vx*s-(big?0:dx*f.d);f.y-=big?0:dy*f.d;
      if(f.x-f.w/2>W+20)f.x=-f.w/2-20;if(f.x+f.w/2<-20)f.x=W+f.w/2+20;
      if(f.y>H+20)f.y-=H+40;if(f.y<-20)f.y+=H+40;
      const x=Math.round(f.x),y=Math.round(f.y);g.fillStyle='rgba(214,226,230,.075)';
      // gestufte Pixel-Wolke statt weicher Ellipse
      for(let j=0;j<3;j++){const w=Math.round(f.w*(1-j*.28)),h=Math.round(f.h*(1-j*.3));g.fillRect(x-(w>>1),y-(h>>1),w,h)}
    }
  }
  const na=nightA();
  for(const p of WX.p){
    if(!big){p.x-=dx*p.d;p.y-=dy*p.d}
    if(p.t==='s'){
      p.y+=p.vy*s;p.x+=(Math.sin(now/900+p.ph)*7+4)*p.d*s;
      if(p.y>H+2)wxSnow(p,true);if(p.x<-3)p.x+=W+6;else if(p.x>W+3)p.x-=W+6;if(p.y<-30)p.y+=H+30;
      const x=Math.round(p.x),y=Math.round(p.y);g.globalAlpha=(.5+.45*(p.d-.5)/.8)*(1-na*.5);g.fillStyle='#7f90ac';g.fillRect(x,y+p.sz,p.sz,1);g.fillStyle='#ffffff';g.fillRect(x,y,p.sz,p.sz);
    }else{
      if(p.sp){// Spritzer am Boden
        const k=(now-p.sp)/140;if(k>=1){wxRain(p,true);continue}
        g.globalAlpha=.5*(1-k);g.fillStyle='#cfe0ff';const x=Math.round(p.x),y=Math.round(p.y);g.fillRect(x-1-Math.round(k*2),y,1,1);g.fillRect(x+1+Math.round(k*2),y,1,1);g.fillRect(x,y-1-Math.round(k*2),1,1);continue}
      p.y+=p.vy*s;p.x-=p.vy*.22*s;
      if(p.y>=p.gy){p.sp=now;continue}
      if(p.x<-6)p.x+=W+40;else if(p.x>W+40)p.x-=W+40;if(p.y<-60)p.y+=H+60;
      const x=Math.round(p.x),y=Math.round(p.y),l=Math.round(2+2.5*p.d);
      g.globalAlpha=.42+.3*(p.d-.6)/.6;g.fillStyle='#c4d6f4';g.fillRect(x,y-l,1,l);g.fillRect(x+1,y-2*l,1,l);
    }
  }
  if(WXMAP[S.map]&&WXMAP[S.map].rain){g.globalAlpha=1;g.fillStyle='rgba(30,40,70,.14)';g.fillRect(0,0,W,H)}
  g.globalAlpha=1;
}
// Siegel-Effekt auf der Karte: Schatten-Dorfbewohner geben dunkle Schwaden ab; beim Flackern kurz ein Doppelbild
function mapWisp(x,y){if(!wxOn()||WX.wisp.length>40||Math.random()>.05)return;WX.wisp.push({x:x+3+Math.random()*10,y:y+Math.random()*14,t0:now,life:700+Math.random()*500,col:pick(['#2a1040','#4b206b','#6c3399'])})}
function drawWisps(ox,oy){
  if(!WX.wisp.length)return;
  WX.wisp=WX.wisp.filter(w=>{const k=(now-w.t0)/w.life;if(k>=1)return false;g.globalAlpha=.7*(1-k);g.fillStyle=w.col;g.fillRect(Math.round(w.x-ox+Math.sin(k*6+w.life)*1.5),Math.round(w.y-oy-k*14),1,1);return true});
  g.globalAlpha=1;
}
// Vignette und kapitelweise Farbtönung (einmal vorgezeichnet)
const VG=document.createElement('canvas');
function vgMalen(){VG.width=W;VG.height=H;const v=VG.getContext('2d'),gr=v.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,H*.95*W/320);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(6,2,16,.42)');v.fillStyle=gr;v.fillRect(0,0,W,H)}
vgMalen();
const CHT=[null,null,'rgba(255,168,96,.045)','rgba(70,86,150,.07)','rgba(120,130,150,.06)'];
function drawGrade(){
  const c=S&&CHT[S.chap];if(c){g.fillStyle=c;g.fillRect(0,0,W,H)}
  // Je mehr Risse im Siegel, desto kühler und blasser wirkt die Welt
  if(S&&S.seal&&riss()>0){g.fillStyle=`rgba(96,104,140,${Math.min(riss(),RISS_N)/RISS_N*.15})`;g.fillRect(0,0,W,H)}
  g.drawImage(VG,0,0);drawRissFx();
}
const ROUTE_ENC={feld:[['ritter'],['inquis'],['ritter','inquis'],['schleim','schleim'],['bandit','banditin']],dorf:[['ritter'],['inquis','ritter'],['schatten','schatten']],stadt:[['ritter'],['inquis']]};
// Auf dem Weg zum Ende: Hügelgräber, Pass und Turm haben ihre eigenen Gegner
for(const k of ['grab','pass','mine'])Object.defineProperty(ROUTE_ENC,k,{get:()=>MAPS[k].enc,enumerable:true});
Object.defineProperty(ROUTE_ENC,'turm',{get:()=>MAPS.turm.enc,enumerable:true});
async function stepBack(){placePlayer(P.fx,P.fy)}
async function go(map,x,y){
  await fadeTo(1,220);
  S.map=map;placePlayer(x,y);S.steps=0;mode='walk';S.vis=S.vis||[];if(!S.vis.includes(map))S.vis.push(map);
  await fadeTo(0,220);
  toast(MAPS[map].name);
  await onEnter();
}

