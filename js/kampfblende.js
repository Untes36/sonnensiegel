// Sunseal · Übergang in den Kampf: Ein Schwerthieb teilt das Bild, dahinter leuchtet das Sonnensiegel und gibt den Kampf frei
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach enden.js, vor start.js). Reine Optik.
// battle() in kampf.js ruft swirl() (Karte weg) und dann blendeAuf() (Kampf da). draw() in start.js ruft kbMalen().
// Mit Siegel: goldenes Licht und das Siegel, mit so vielen Rissen, wie es gerade hat. Ohne Siegel: nur der Hieb, in kaltem Licht.
// Bosse: rote Glut und etwas länger. Wer am Gerät weniger Bewegung wünscht, bekommt eine ruhige Überblendung.

let SW=null; // läuft gerade ein Übergang? Solange verschwindet auch die scharfe Schrift (zEnde in menue.js)
const KB_MS=660,KB_BOSS=880,KB_AUF=440,KB_HIEB=130,KB_LOS=60,KB_W=-1.02,KB_Y=100;// Winkel des Hiebs; Mitte des Siegels über den Kampffenstern
const KB_FARBE={ // Tiefe innen, außen; Licht, Glut, Strahlen
  siegel:['#26388c','#060818','#ffe9a8','#ff9a30','#f0b840'],nacht:['#1c2468','#04040e','#ffe9a8','#d87a28','#b88a3c'],
  boss:['#6a1424','#0c0208','#ffe0a0','#ff4a20','#e84a28'],kalt:['#34405c','#06080e','#f0f8ff','#6aa8e8']};
const kbK=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
let kbSiegelN=-1,kbSiegelB=null;
function kbSiegel(){const n=Math.min(riss(),RISS_N);if(n!==kbSiegelN){kbSiegelN=n;kbSiegelB=n?rfGerissen(n):rfSiegel()}return kbSiegelB}

function swirl(ms=KB_MS,boss=false){
  const art=!S||!S.seal?'kalt':boss?'boss':isNight()?'nacht':'siegel';
  const F=Array.from({length:boss?34:22},()=>({p:rnd(-1,1),v:rnd(24,95)*(Math.random()<.5?-1:1),l:rnd(-40,40),d:rnd(0,.25),g:Math.random()<.3?2:1}));
  SW={t0:performance.now(),ms,art,boss,F,ruhig:matchMedia('(prefers-reduced-motion: reduce)').matches,bild:null,auf:0};
  setTimeout(()=>sfx('hit'),SW.ruhig?0:KB_HIEB);
  return sleep(ms+30);
}
// Kehrt zurück, sobald die Figuren hereinlaufen können; der Rand des Lichts klingt darüber noch aus
function blendeAuf(){
  const s=SW;fade=s?0:fade;if(!s)return fadeTo(0,200);
  s.auf=performance.now();s.bild=null;setTimeout(()=>{if(SW===s)SW=null},KB_AUF);
  return new Promise(r=>setTimeout(r,170));
}

/* ---------- Zeichnen ---------- */
// Alles in Spielpunkten über die ganze Bildbreite; draw() hat vorher pcFeld(false) gesetzt
function kbSchein(x,y,r,c,a){if(a<=0||r<=0)return;const v=g.createRadialGradient(x,y,0,x,y,r);v.addColorStop(0,c);v.addColorStop(1,c+'00');g.globalAlpha=Math.min(1,a);g.fillStyle=v;g.fillRect(x-r,y-r,r*2,r*2)}
function kbGrund(f,cx,dreh,a,strahlen){
  const v=g.createRadialGradient(cx,KB_Y,8,cx,KB_Y,W*.62);v.addColorStop(0,f[0]);v.addColorStop(1,f[1]);g.fillStyle=v;g.fillRect(0,0,W,H);
  if(!strahlen)return;
  g.save();const l=g.createRadialGradient(cx,KB_Y,20,cx,KB_Y,190);l.addColorStop(0,f[4]);l.addColorStop(1,f[4]+'00');g.fillStyle=l;g.globalAlpha=.42*a;
  for(let i=0;i<16;i++){const w=dreh+i*Math.PI/8,b=i&1?.05:.09;g.beginPath();g.moveTo(cx,KB_Y);g.lineTo(cx+Math.cos(w-b)*300,KB_Y+Math.sin(w-b)*300);g.lineTo(cx+Math.cos(w+b)*300,KB_Y+Math.sin(w+b)*300);g.fill()}
  g.restore();
}
// Sonne mit 16 Strahlen als Pfad: die Öffnung, durch die der Kampf erscheint
function kbSonne(cx,r,dreh){for(let i=0;i<32;i++){const w=dreh+i*Math.PI/16,q=i&1?r*.8:i%4?r*1.08:r*1.28;g[i?'lineTo':'moveTo'](cx+Math.cos(w)*q,KB_Y+Math.sin(w)*q)}g.closePath()}
// Eine Hälfte des Bildes entlang des Hiebs; seite -1 = links, 1 = rechts. (0,0) liegt auf der Schnittlinie, x zeigt an ihr entlang.
function kbHaelfte(cx,seite,weg,malen){
  const c=Math.cos(KB_W),s=Math.sin(KB_W),lang=weg*seite*.5,quer=weg*seite;
  g.save();g.translate(c*lang-s*quer,s*lang+c*quer);
  g.beginPath();for(const[i,[a,q]]of[[-600,0],[600,0],[600,seite*600],[-600,seite*600]].entries())g[i?'lineTo':'moveTo'](cx+c*a-s*q,KB_Y+s*a+c*q);g.closePath();g.clip();malen();g.restore();
}
// Lichtkante des Hiebs von a bis b (Punkte entlang der Schnittlinie), in der Mitte am dicksten
function kbKlinge(cx,a,b,dick,f,al){
  if(b<=a||al<=0)return;g.save();g.translate(cx,KB_Y);g.rotate(KB_W);g.globalCompositeOperation='lighter';
  for(const[c,d,m]of[[f[3],3.4,.35],[f[2],1.5,.7],['#ffffff',.6,1]]){g.globalAlpha=al*m;g.fillStyle=c;g.beginPath();g.moveTo(a,0);g.quadraticCurveTo((a+b)/2,-dick*d,b,0);g.quadraticCurveTo((a+b)/2,dick*d,a,0);g.fill()}
  g.restore();
}
function kbKante(cx,seite,weg,f,al){
  const c=Math.cos(KB_W),s=Math.sin(KB_W),l=weg*seite*.5,q=weg*seite;g.save();g.translate(cx+c*l-s*q,KB_Y+s*l+c*q);g.rotate(KB_W);g.globalCompositeOperation='lighter';
  for(const[d,k,a]of[[5,f[3],.3],[1.5,f[2],.9]]){g.globalAlpha=al*a;g.fillStyle=k;g.fillRect(-400,seite>0?0:-d,800,d)}g.restore();
}
function kbSiegelMalen(cx,gr,dreh,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(cx,KB_Y);g.rotate(dreh);g.imageSmoothingEnabled=true;g.drawImage(kbSiegel(),-gr/2,-gr/2,gr,gr);g.restore()}

function kbMalen(){
  const z=SW,f=KB_FARBE[z.art],cx=W/2,jetzt=performance.now(),gold=z.art!=='kalt';
  g.save();if(z.auf)kbOeffnen(z,f,cx,Math.min(1,(jetzt-z.auf)/KB_AUF),gold);else kbSchliessen(z,f,cx,jetzt-z.t0,gold);g.restore();
}
function kbSchliessen(z,f,cx,t,gold){
  // Das Bild der Karte bleibt stehen, sobald der Übergang beginnt
  if(!z.bild){z.bild=document.createElement('canvas');z.bild.width=cv.width;z.bild.height=cv.height;z.bild.getContext('2d').drawImage(cv,0,0)}
  const karte=()=>{const q=z.ruhig?1:1+.07*EASE.o(kbK(t,0,300)),w=W*q,h=H*q;g.drawImage(z.bild,cx-w/2,KB_Y-KB_Y*q,w,h);
    const v=g.createRadialGradient(cx,KB_Y,50,cx,KB_Y,W*.6);v.addColorStop(0,f[1]+'00');v.addColorStop(1,f[1]);g.save();g.globalAlpha=.75*kbK(t,0,220);g.fillStyle=v;g.fillRect(0,0,W,H);g.restore()};
  if(z.ruhig){const k=kbK(t,0,z.ms*.7);g.globalAlpha=k;kbGrund(f,cx,0,k,gold);g.globalAlpha=1;if(gold)kbSiegelMalen(cx,96,0,k);return}
  const los=KB_HIEB+KB_LOS,k=kbK(t,los,z.ms*.9),weg=EASE.io(k)*(W*.62+60),da=EASE.o(kbK(t,los,los+260)),dreh=t*.0005;
  if(t<los)karte();
  else{
    kbGrund(f,cx,dreh,da,gold);
    if(gold){kbSchein(cx,KB_Y,96,f[4],.75*da);g.globalAlpha=1;kbSiegelMalen(cx,60+44*da+(t-los)*.012,dreh-.12,da)}
    if(k<1)for(const s of[-1,1]){kbHaelfte(cx,s,weg,karte);kbKante(cx,s,weg,f,1-k*.6)}
  }
  // Der Hieb fährt von unten links nach oben rechts, Funken stieben von der Schnittlinie
  const h=kbK(t,KB_HIEB-60,KB_HIEB+70);kbKlinge(cx,-230+300*h*h*h,-230+470*EASE.o(h),z.boss?6:4.5,f,h>0?1-kbK(t,los,los+190):0);
  const q=(t-KB_HIEB)/1000;if(q>0){g.save();g.globalCompositeOperation='lighter';const c=Math.cos(KB_W),s=Math.sin(KB_W);
    for(const p of z.F){const u=q-p.d*.4;if(u<=0||u>.6)continue;const a=p.p*190+p.l*u,b=p.v*u*1.4;g.globalAlpha=1-u/.6;g.fillStyle=p.g>1?f[2]:f[3];g.fillRect(Math.round(cx+c*a-s*b),Math.round(KB_Y+s*a+c*b+90*u*u),p.g,p.g)}g.restore()}
}
function kbOeffnen(z,f,cx,k,gold){
  if(z.ruhig){g.globalAlpha=1-k;kbGrund(f,cx,0,1-k,gold);if(gold)kbSiegelMalen(cx,96,0,1-k);return}
  if(!gold){const weg=EASE.io(k)*(W*.62+60);if(k<1)for(const s of[-1,1]){kbHaelfte(cx,s,weg,()=>kbGrund(f,cx,0,1,false));kbKante(cx,s,weg,f,1-k)}return}
  // Das Siegel wächst und vergeht, und der Kampf erscheint in einer Öffnung in Form der Sonne
  const e=k*k*(1.6-.6*k),r=8+e*(W*.72+40),dreh=z.ms*.0005+k*.3;
  g.save();g.beginPath();g.rect(0,0,W,H);kbSonne(cx,r,dreh);g.clip('evenodd');kbGrund(f,cx,dreh,1,true);kbSchein(cx,KB_Y,96+r,f[4],.75);g.restore();
  g.save();g.globalCompositeOperation='lighter';g.lineJoin='round';for(const[d,c,a]of[[9,f[3],.28],[3,f[2],.8]]){g.globalAlpha=a*(1-k*.7);g.strokeStyle=c;g.lineWidth=d;g.beginPath();kbSonne(cx,r,dreh);g.stroke()}g.restore();
  kbSiegelMalen(cx,104+(z.ms-KB_HIEB-KB_LOS)*.012+r*1.1,dreh-.12,1-kbK(k,.05,.5));
}
