// Sunseal · PC: großes Bild ohne Gehäuse, feines Bild, Tastenhinweise und Schnelltasten, Lichtstufe „Sehr schön"
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach licht.js, vor start.js).
// Am Handy bleibt alles wie vorher: PC.an ist nur mit Maus und genug Platz an.

/* ---------- Großes Bild ---------- */
// k = Feinheit der Zeichenfläche: 320x240 Spielpunkte werden mit k x k echten Punkten gemalt.
// grenze = höchste erlaubte Feinheit; sinkt von selbst, wenn das Bild ruckelt.
const PC={an:false,k:1,breit:320,ganz:true,grenze:9,avg:16,finger:false};
const PC_BREIT=440; // breitestes Bild: 60 Punkte mehr auf jeder Seite, so weit reichen auch die Bühnenbilder der Ultimates
const PC_LEISTE=30; // Höhe der Zeile mit den Tastenhinweisen
if(OPT.tast==null)OPT.tast=1;
const licht2=()=>PC.an&&OPT.licht===2;
const weiterText=()=>PC.an?'Weiter mit Enter':'Weiter mit A';
const pcPasst=()=>!PC.finger&&matchMedia('(hover:hover) and (pointer:fine)').matches&&innerWidth>=640&&innerHeight>=400;
function fitFS(){
  const b=document.body,sc=document.getElementById('screen');PC.an=pcPasst();b.classList.toggle('pc',PC.an);
  if(!PC.an){PC.k=1;breitSetzen(320);b.classList.remove('fein');['left','top','width','height'].forEach(v=>sc.style.removeProperty(v));return}
  // Beim ersten Start am PC gleich die schönste Einstellung wählen; wer das Licht auf „Einfach" hat, behält es
  if(!OPT.pcv){OPT.pcv=1;OPT.fsm=1;if(OPT.licht)OPT.licht=2;saveOpt()}
  const r=devicePixelRatio||1,bw=Math.round(innerWidth*r),bh=Math.round((innerHeight-(OPT.tast?PC_LEISTE:0))*r),voll=Math.min(bw/320,bh/H);
  // Erst die Breite in Spielpunkten (320 bis PC_BREIT), dann so groß wie möglich
  const st=Math.max(1,Math.floor(voll)),weit=q=>Math.max(320,Math.min(PC_BREIT,Math.floor(bw/q/2)*2));breitSetzen(weit(OPT.fsm?bh/H:st));
  const W=PC.breit,s=OPT.fsm?Math.min(bw/W,bh/H):st,ganz=Math.abs(s-Math.round(s))<.002,w=Math.round(W*s),h=Math.round(H*s);
  PC.k=OPT.licht===2||!ganz?Math.max(1,Math.min(6,PC.grenze,Math.ceil(s-.002))):1;PC.ganz=ganz;
  b.classList.toggle('fein',PC.k>1&&!(ganz&&Math.round(s)%PC.k===0));
  sc.style.left=Math.floor((bw-w)/2)/r+'px';sc.style.top=Math.floor((bh-h)/2)/r+'px';sc.style.width=w/r+'px';sc.style.height=h/r+'px';sc.style.setProperty('--q',s*3.2/r+'px');
}
// Breitbild: Beim Laufen ist W so breit wie das Bild. Im Kampf bleibt W = 320, damit alle Plätze und Effekte stimmen;
// das Feld sitzt dann in der Mitte, und alles, was die ganze Breite füllt, wächst um pcRand() auf jeder Seite.
const pcRand=()=>(PC.breit-W)/2;
const gRect=g.fillRect;
function pcFeld(kampf){
  const k=PC.k;W=kampf?320:PC.breit;const r=pcRand();g.setTransform(k,0,0,k,r*k,0);
  if(r&&kampf)g.fillRect=(x,y,w,h)=>{if(x<=0&&x+w>=320){const a=Math.min(x,-r),b=Math.max(x+w,320+r);x=a;w=b-a}gRect.call(g,x,y,w,h)};else if(g.fillRect!==gRect)delete g.fillRect;
}
function breitSetzen(b){
  if(PC.breit===b)return;PC.breit=b;W=b;NC.width=b;vgMalen();liFaecher.clear();WX.map=null;zNeu=true;
  KG_R=(b-320)/2;KG_W=b;kgFertig.clear();if(mode==='battle'&&B)W=320;
}
// Zu Beginn jedes Bildes (draw in start.js): Zeichenfläche in der richtigen Größe, gezeichnet wird weiter in 320x240
function pcBild(){
  const k=PC.k,b=PC.breit;if(cv.width!==b*k||cv.height!==H*k){cv.width=b*k;cv.height=H*k}pcFeld(mode==='battle'&&!!B);
  if(k<2||document.hidden)return;
  PC.avg=PC.avg*.98+Math.min(FDT,60)*.02;
  if(PC.avg>27){PC.avg=16;PC.grenze=Math.max(1,k>>1);fitFS()}
}
// Laptop mit Berührung: Wer den Finger nimmt, bekommt die Handytasten; mit der Tastatur kommt das große Bild zurück
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!PC.finger){PC.finger=true;fitFS()}},true);
addEventListener('keydown',e=>{if(PC.finger&&KEYS[e.code]){PC.finger=false;fitFS()}},true);
matchMedia('(hover:hover) and (pointer:fine)').addEventListener?.('change',()=>fitFS());
// Im Vollbild gehört Esc dem Spiel, wo der Browser das erlaubt (dann beendet F das Vollbild)
let pcEsc=false;
document.addEventListener('fullscreenchange',()=>{pcEsc=false;const t=navigator.keyboard;if(!t||!t.lock)return;if(document.fullscreenElement)t.lock(['Escape']).then(()=>{pcEsc=true}).catch(()=>{});else t.unlock()});
// Rechte Maustaste = zurück; der Mauszeiger verschwindet, wenn er ruht
document.querySelector('.shell').addEventListener('mousedown',e=>{if(PC.an&&e.button===2&&!e.target.closest('input,textarea')){e.preventDefault();act('cancel')}});
{let t=null;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;document.body.classList.remove('ruhe');clearTimeout(t);t=setTimeout(()=>document.body.classList.toggle('ruhe',PC.an),2500)})}

/* ---------- Schnelltasten ---------- */
const KURZ={
  KeyI:['I','Gegenstände',()=>itemMenu()],
  KeyR:['R','Ausrüstung',()=>equipMenu()],
  KeyT:['T','Tagebuch',()=>tagebuchMenu()],
  KeyG:['G','Gruppe',()=>info(statusHTML())],
  KeyN:['N','Ziele',()=>zieleMenu()],
  KeyB:['B','Monsterbuch',()=>besMenu()],
  KeyH:['H','Steuerung',()=>tastenHilfe()]};
let kurzOffen=null; // Taste, die das offene Fenster geöffnet hat: noch einmal gedrückt schließt sie es wieder
const kurzFrei=()=>mode==='walk'&&S&&!busy&&!stack.length&&!P.moving&&!pending;
function kurz(code){
  if(!kurzFrei())return;
  if(code!=='KeyH'&&(S.rb||S.tt)){toast(S.nk?'Ohne Kael gibt es hier kein Menü':'In einer Erinnerung gibt es kein Menü');return}
  kurzOffen=code;run(KURZ[code][2]);
}
// Schließt auch Fenster, die nacheinander aufgehen (erst ein Hinweis, dann die Liste)
async function kurzZu(){for(let i=0;i<6&&stack.length;i++){act('cancel');await new Promise(r=>setTimeout(r,0))}}
function tonUm(){document.getElementById('mute').click();toast(muted?'Ton aus':'Ton an')}
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest&&e.target.closest('input,textarea'))return;
  const c=e.code;if(!busy&&!stack.length)kurzOffen=null;
  if(kurzOffen===c&&stack.length){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)kurzZu();return}
  if((c==='KeyM'||c==='KeyK')&&kurzFrei()){kurzOffen=c;return}
  if(c==='KeyL'){if(!e.repeat)tonUm();return}
  if(KURZ[c]&&!e.repeat){kurz(c);return}
  // Lange Texte mit den Pfeilen verschieben
  if(c==='ArrowUp'||c==='ArrowDown'){const p=UI.lastElementChild;if(p&&p.matches('.panel:not(.mb)')&&!p.querySelector('.menu')&&p.scrollHeight>p.clientHeight+4)p.scrollBy({top:(c==='ArrowUp'?-1:1)*p.clientHeight*.3,behavior:'smooth'})}
},true);
function tastenHilfe(){
  const z=(t,n)=>`<span class="tz">${t.map(x=>`<kbd>${esc(gT(x))}</kbd>`).join(' ')} <i>${esc(gT(n))}</i></span>`;
  const el_=l=>`<div class="row tasten">${l.map(x=>z(...x)).join('')}</div>`;
  return info('<h3>Steuerung</h3>'+el_([[['Pfeile','WASD'],'Laufen und wählen'],[['Enter','Leertaste'],'Sprechen, OK'],[['Esc','X'],'Zurück'],[['Rechte Maustaste'],'Zurück']])+
    '<h3>Schnelltasten</h3>'+el_([[['M'],'Menü'],[['K'],'Karte'],...Object.values(KURZ).filter(k=>k[0]!=='H').map(k=>[[k[0]],k[1]]),[['Q'],'Kampftempo'],[['F'],'Vollbild'],[['L'],'Ton an/aus'],[['H'],'Steuerung']])+
    '<p>Dieselbe Taste noch einmal schließt das Fenster wieder.</p>');
}

/* ---------- Tastenhinweise unter dem Bild ---------- */
const tastenEl=document.createElement('div');tastenEl.id='tasten';tastenEl.setAttribute('aria-hidden','true');document.querySelector('.shell').appendChild(tastenEl);
// Was die Bestätigen-Taste vor Kael gerade tun würde
function vorKael(){
  const[dx,dy]=Object.values(DV)[S.dir|0]||[0,0],e=entAt(S.x+dx,S.y+dy);if(!e)return null;if(e.foe)return'Kämpfen';if(!e.talk)return null;
  if(e.chest)return'Öffnen';if(e.sign||e.board)return'Lesen';if(e.item)return'Aufheben';if(e.fire)return'Rasten';
  return(e.look||e.lk)&&!e.shadow?'Sprechen':'Ansehen'}
// Liste aus [Tasten, Bedeutung, was ein Klick auslöst]
function tastenListe(){
  const zur=[document.fullscreenElement&&!pcEsc?'X':'Esc','Zurück','cancel'];
  if(stack.length){if(UI.querySelector('.kh'))return[['Enter','Weiter','ok']];const l=[],m=UI.querySelector('.menu'),pan=UI.lastElementChild;
    if(m){l.push(['↑↓','Wählen']);if(m.querySelector('.mr'))l.push(['←→','Seite wechseln']);else if(m.querySelector('.on em')&&m.querySelector('.on em').textContent.includes('◂'))l.push(['←→','Ändern']);l.push(['Enter','OK','ok']);if(mode!=='title'||UI.querySelector('.menu .mt'))l.push(zur)}
    else if(pan&&pan.matches('.panel'))l.push(['Enter','Weiter','ok'],zur);else l.push(['Enter','Weiter','ok']);
    if(mode==='battle'&&B&&B.spdEl)l.push(['Q','Tempo','tempo']);return l}
  if(mode==='battle')return B&&B.spdEl?[['Q','Tempo','tempo']]:[];
  if(mode!=='walk'||!S||busy)return null;
  const v=vorKael(),l=v?[['Enter',v,'ok']]:[['Pfeile','Laufen']];
  if(S.rb||S.tt)return l;
  l.push(['M','Menü','menu']);for(const k of['KeyI','KeyR','KeyT'])l.push([KURZ[k][0],KURZ[k][1],k]);
  l.push(['K','Karte','map'],['F','Vollbild','voll'],['H','Steuerung','KeyH']);return l}
let tastenAlt='',tastenZeit=0;
function tastenTick(){
  if(!PC.an||now-tastenZeit<90)return;tastenZeit=now;document.body.classList.toggle('hinweise',!!OPT.tast);
  if(!OPT.tast)return;
  const l=tastenListe();if(!l)return; // Zwischen zwei Sätzen und beim Gehen in Szenen bleibt die Zeile stehen
  const k=JSON.stringify(l)+OPT.lang;if(k===tastenAlt)return;tastenAlt=k;
  tastenEl.innerHTML=l.map(([t,n,a])=>`<span${a?` data-a="${a}"`:''}><kbd>${esc(gT(t))}</kbd>${esc(gT(n))}</span>`).join('');
}
tastenEl.addEventListener('click',e=>{const s=e.target.closest('[data-a]');if(!s)return;const a=s.dataset.a;
  if(KURZ[a])kurz(a);else if(a==='voll')toggleFS();else if(a==='tempo'){if(B&&B.spdEl)spdCycle()}else act(a)});

/* ---------- Lichtstufe „Sehr schön" ---------- */
// Weicher Schatten: am Fuß scharf, zum Kopf hin immer weicher. Ohne Weichzeichner im Browser bleibt er nur geglättet.
const LW_Q=2,LW_R=5;
function liWeich(b){
  if(b.w2)return b.w2;const w=(b.w+LW_R*2)*LW_Q,h=(b.h+LW_R*2)*LW_Q,mal=(blur,oben)=>{const[c,t]=liLein(w,h);if('filter'in t)t.filter=`blur(${blur}px)`;t.drawImage(b.s,LW_R*LW_Q,LW_R*LW_Q,b.w*LW_Q,b.h*LW_Q);if('filter'in t)t.filter='none';
    t.globalCompositeOperation='destination-in';const G=t.createLinearGradient(0,0,0,h);G.addColorStop(.1,`rgba(0,0,0,${oben})`);G.addColorStop(.85,`rgba(0,0,0,${1-oben})`);t.fillStyle=G;t.fillRect(0,0,w,h);return c};
  const c=mal(4,1),t=c.getContext('2d');t.globalCompositeOperation='lighter';t.drawImage(mal(1.2,0),0,0);return b.w2=c}
function liSil(b){
  if(!licht2()){g.drawImage(b.s,0,0);return}
  g.imageSmoothingEnabled=true;g.drawImage(liWeich(b),-LW_R,-LW_R,b.w+LW_R*2,b.h+LW_R*2);g.imageSmoothingEnabled=false}
// Schatten von Häusern und Bäumen: einmal je Karte weichgezeichnet
const liWeichBild=(L,I)=>{const[c,t]=liLein(L.w*2,L.h*2);if('filter'in t)t.filter='blur(2.2px)';t.drawImage(I.c,0,0,L.w*2,L.h*2);I.weich=c};
function liWeichKarte(I,L,sx,sy,sw,sh,x,y){
  if(!I.weich)liWeichBild(L,I);
  g.imageSmoothingEnabled=true;g.drawImage(I.weich,sx*2,sy*2,sw*2,sh*2,x,y,sw,sh);g.imageSmoothingEnabled=false}
// Wolkenschatten: ein Muster, das sich nahtlos wiederholt
let lsWolke=null;
function wolkenBild(){
  if(lsWolke)return lsWolke;const[c,t]=liLein(256,256);
  for(let i=0;i<16;i++){const x=lsRnd(i,1,611)*256,y=lsRnd(i,2,611)*256,r=26+lsRnd(i,3,611)*40;for(const a of[-256,0,256])for(const b of[-256,0,256]){const G=t.createRadialGradient(x+a,y+b,0,x+a,y+b,r);G.addColorStop(0,'rgba(16,14,48,.5)');G.addColorStop(.6,'rgba(16,14,48,.26)');G.addColorStop(1,'rgba(16,14,48,0)');t.fillStyle=G;t.fillRect(x+a-r,y+b-r,r*2,r*2)}}
  return lsWolke=c}
const rest=(a,n)=>(a%n+n)%n;
function karteSchoen(ox,oy,p,na,tag,aussen){
  if(LI.stufe<1)return;g.imageSmoothingEnabled=true;
  if(aussen&&!p.mond&&na<.9&&S.map!=='wald'){g.globalCompositeOperation='source-over';g.globalAlpha=.3*(1-na);const c=wolkenBild(),X=-rest(ox-now/110,256),Y=-rest(oy-now/260,256);for(let x=X;x<W;x+=256)for(let y=Y;y<H;y+=256)g.drawImage(c,x,y)}
  g.globalCompositeOperation='lighter';
  // Weiter Hof um jede Lampe, dazu Funken über den Feuern
  for(const[x,y,r,c,a]of LI.lampen){const hell=aussen&&na<.3&&LI.ab<.5&&!p.immerAbend?.35:1;liLeuchte(g,x,y,r*1.6*(1+.03*Math.sin(now/210+x)),c,a*.16*hell);
    if(c===LI_FEUER)for(let i=0;i<5;i++){const k=rest(now/1900+i*.21+x*.013,1);liLeuchte(g,x+Math.sin(now/330+i*2.4)*5*k+(i-2)*2,y-k*34,1.6,'255,190,90',(1-k)*.95)}}
  // Tags schwebt Blütenstaub im Licht, nachts leuchten Glühwürmchen
  if(wxOn()&&!WX.p.length&&S.map!=='kessel'){
    if(aussen&&na>.4)for(let i=0;i<16;i++){const k=.5+.5*Math.sin(now/700+i*1.9);if(k>.25)liLeuchte(g,rest(i*83+Math.sin(now/2300+i)*22-ox,W+40)-20,rest(i*59+Math.cos(now/1900+i*2)*16-oy,H+40)-20,3.6,'200,255,120',k*.8*na)}
    else if(tag>.3)for(let i=0;i<22;i++){const k=rest(now/15000+i*.0713,1),r=1.1+lsRnd(i,5,612)*2.2;liLeuchte(g,rest(i*71+Math.sin(now/2600+i*2)*16-k*50-ox*.7,W+20)-10,rest(i*47+k*70-oy*.7,H+20)-10,r,p.kante[0],.5*tag*Math.sin(k*Math.PI))}}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false}
function kampfSchoen(p){
  if(LI.stufe<1)return;g.globalCompositeOperation='lighter';g.imageSmoothingEnabled=true;
  p.schein.forEach(([x,y,r,c,a],i)=>{if(r<80)for(let j=0;j<4;j++){const k=rest(now/2100+j*.25+i*.4,1);liLeuchte(g,x+Math.sin(now/400+j*3+i)*7*k,y-k*30,1.5,c,(1-k)*.9)}});
  for(let i=0;i<20;i++){const k=rest(now/11000+i*.0813,1),v=lsRnd(i,6,613);liLeuchte(g,rest(i*53+Math.sin(now/2100+i*2)*12-k*36,W+20)-10,24+lsRnd(i,7,613)*130+k*22,1+v*2.4,p.k[0],.5*Math.sin(k*Math.PI))}
  g.imageSmoothingEnabled=false;g.globalAlpha=1}
// Helle Stellen strahlen weich aus: Bild klein rechnen, Dunkles wegdrücken, weich darüberlegen
const[glA,glAx]=liLein(160,120),[glB,glBx]=liLein(80,60),[glC,glCx]=liLein(40,30);
const GLANZ={pass:.2,kloster:.2};
function glanz(){
  if(LI.stufe<1||fade>=1)return;
  glAx.globalCompositeOperation='copy';glAx.imageSmoothingEnabled=true;glAx.drawImage(cv,0,0,160,120);
  glBx.globalCompositeOperation='copy';glBx.drawImage(glA,0,0,80,60);glBx.globalCompositeOperation='multiply';glBx.drawImage(glA,0,0,80,60);glBx.drawImage(glA,0,0,80,60);glBx.drawImage(glA,0,0,80,60);
  glCx.globalCompositeOperation='copy';glCx.drawImage(glB,0,0,40,30);
  g.save();g.globalCompositeOperation='screen';g.imageSmoothingEnabled=true;const a=S&&mode!=='title'&&GLANZ[S.map]||.42;g.globalAlpha=a;g.drawImage(glB,0,0,W,H);g.globalAlpha=a*.9;g.drawImage(glC,0,0,W,H);g.restore()}

Object.assign(I18N_D,{'Sehr schön':'Stunning','Bildgröße':'Picture size','Ganze Pixel':'Whole pixels','Fenster füllen':'Fill window','Tastenhinweise':'Key hints','Weiter mit Enter':'Press Enter to continue',
  'Leertaste':'Space','Pfeile':'Arrows','Rechte Maustaste':'Right-click','Gruppe':'Party','Schnelltasten':'Shortcuts','Steuerung':'Controls','Laufen und wählen':'Move and select','Sprechen, OK':'Talk, OK','Kampftempo':'Battle speed','Ton an/aus':'Sound on/off','Ton an':'Sound on','Ton aus':'Sound off',
  'Dieselbe Taste noch einmal schließt das Fenster wieder.':'Press the same key again to close the window.','Kämpfen':'Fight','Öffnen':'Open','Lesen':'Read','Aufheben':'Pick up','Rasten':'Rest','Sprechen':'Talk','Ansehen':'Look','Laufen':'Move','Wählen':'Select','Ändern':'Change','Seite wechseln':'Switch tab','Weiter':'Continue','Tempo':'Speed'});
fitFS();
