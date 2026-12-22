// Sunseal · Mächtige Angriffe der Bosse: eigener Einschub und eigene Szene für jeden angekündigten Angriff
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach ultimates.js, vor start.js).
// Hier steckt nur das Aussehen. Schaden und Wirkungen stehen in js/faehigkeiten.js (FAEH, fTreffer).
//
// Neuer Boss: Eintrag in BA_BILD unter seiner Kennung, darin je angekündigtem Angriff (deutscher Name) eine Szene.
// Die Szene bekommt e (den Boss) und z:
//   z.ziele  getroffene Helden      z.t, z.tx, z.ty   erstes Ziel und sein Fußpunkt
//   z.mx, z.my  Mitte der Ziele am Boden      z.hit()  lässt den Angriff treffen (genau einmal, im Moment des Einschlags)
// Fehlt eine Szene, läuft der Angriff mit den einfachen Bildern aus js/faehigkeiten.js.

/* ---------- Ablauf ---------- */
// Leuchtfarbe und dunkle Farbe für den Einschub
const BA_FARBE={hirte:['#c89aff','#2a1244'],hexe:['#a8f07a','#1c4020'],lyra:['#ffe9a0','#8a4a10'],koloss:['#ffa050','#4a1c10'],hauke:['#8ad8ff','#0e3a66'],gunnar:['#d8f4ff','#2a5a86'],bertold:['#b8ff6a','#24401a'],
  kraehenkoenigin:['#ff9ad8','#2a1434'],aschwurm:['#ffa040','#5a1808'],archivar:['#c8b8ff','#2a1a50'],steinwaechter:['#ffd070','#4a4024'],minenwyrm:['#7af0ff','#3a2a20'],huegelkoenig:['#e8d08a','#3a2a18'],urdrache:['#ffb040','#7a1008'],
  arenawyrm:['#ffa050','#6a2010'],sternkoloss:['#cfe0ff','#1c2468'],sturmkoenigin:['#a8f8ff','#1a3a6a'],tarek:['#dce8ff','#2c3a68'],veit:['#ff9a5a','#5a1a10'],knochenbanner:['#a8f0d0','#1c3a30'],kasimir:['#ffd060','#8a2408'],
  dornmutter:['#ff8aa8','#2a1420'],benedikt:['#ffe07a','#7a5010'],ignacius:['#ff4a6a','#140a24'],wulfhart:['#e8ecf4','#3a3a48'],magnus:['#ffe07a','#7a1424'],aurelian:['#ff5a70','#140a20'],mondlose:['#d8d0ff','#120a28']};
// Ohne Siegel sieht Kael bei verkannten Menschen, was wirklich geschieht: Da gibt es keine Dämonenmagie zu zeigen
const bossBild=(e,f)=>f.gross&&BA_BILD[e.id]&&fName(e,f)===f.n[0]?BA_BILD[e.id][f.n[0]]:null;
// Tiefes Grollen beim Einschlag
function baGrollen(){
  sfx('hit');buzzL();if(muted||!OPT.sfx||!AC||AC.state!=='running')return;
  try{const o=AC.createOscillator(),v=AC.createGain(),c=AC.currentTime;o.type='sawtooth';o.frequency.setValueAtTime(95,c);o.frequency.exponentialRampToValueAtTime(28,c+.7);
    v.gain.setValueAtTime(.16*VOL[OPT.sfx],c);v.gain.exponentialRampToValueAtTime(.0001,c+.75);o.connect(v).connect(AC.destination);o.start(c);o.stop(c+.8)}catch(x){}
}
// Einschub wie bei den Helden, nur mit der Gestalt des Bosses und von der anderen Seite
async function baCut(e,f){
  const[c,d2]=BA_FARBE[e.id]||['#ff8a7a','#4a1020'],d=el('lbcut boss',`<canvas class="por" width="96" height="90"></canvas><div><small>${esc(gT(eName(e)))}</small><b>${esc(tr(fName(e,f)))}</b></div>`);
  d.style.setProperty('--uf',c);d.style.setProperty('--ud',d2);
  const lk={...e.lk,pose:'cast',fr:0,sw:0,eye:'open'},k=gbKasten(lk),s=2,flip=!lk.dog,x0=flip?24-k.x-k.w:k.x,ho=k.h*s;
  fig(lk,48-(x0+k.w/2)*s,(ho>88?3:88-ho)-k.y*s,s,{hd:1,flip,shadow:S.seal&&!trueF(e.d)&&!unveil(),ctx:d.querySelector('canvas').getContext('2d')});
  sfx('no');buzzL();ulBlitz(260,c,.5);await sleep(900);d.classList.add('out');setTimeout(()=>d.remove(),260);
}
async function bossZeig(e,f,t,bild){
  const ziele=f.a==='alle'?alivePa():[t],[mx,my]=ulMitteP(ziele),[tx,ty]=pF(ziele[0]);let fertig=0;
  const hit=()=>{if(fertig++)return;baGrollen();for(const m of ziele)if(m.hp>0){if(m.guard){const[x,y]=pC(m);fxDome(x,y,'#8ac8ff')}fTreffer(e,f,m)}};
  await baCut(e,f);
  // Ein Fehler im Bild darf den Kampf nie aufhalten: Der Treffer kommt trotzdem
  try{await bild(e,{f,t:ziele[0],ziele,mx,my,tx,ty,hit})}catch(x){console.error(x)}
  hit();for(const k of['cast','run','back','ox','oy','rot'])e[k]=0;e.pose=null;B.dimT=0;
}
const ulMitteP=l=>[l.reduce((a,m)=>a+pF(m)[0],0)/l.length,l.reduce((a,m)=>a+pF(m)[1],0)/l.length];

/* ---------- Bausteine ---------- */
// Kraft sammeln: der Boss leuchtet auf, der Boden zittert
async function baLaden(e,col,ms=900,pose){e.cast=pose?0:1;e.pose=pose||null;ulAura(e,col,ms);shake(3,ms*spdF());await sleep(ms*.8)}
// Der Boss bewegt sich so, dass seine Füße auf x,y stehen
async function baHin(e,x,y,ms,ease=EASE.io){const[a,b]=eF(e),x0=e.ox||0,y0=e.oy||0;await anim(ms,k=>{e.ox=x0+(x-a-x0)*k;e.oy=y0+(y-b-y0)*k},ease)}
async function baHeim(e,ms=360){const x0=e.ox||0,y0=e.oy||0,r0=e.rot||0;e.pose=null;e.cast=0;e.back=1;e.run=1;await anim(ms,k=>{e.ox=x0*(1-k);e.oy=y0*(1-k);e.rot=r0*(1-k)});e.back=0;e.run=0}
// Einschlag mit allem: Blitz, Treffer, Druckwelle, Beben, Trümmer
function baEin(z,x,y,col,tr_,st=16,blitz='#ffffff'){ulBlitz(460,blitz);z.hit();ulWelle(x,y,col,210,900);ulWucht(x,y-16,st,900);ulTruemmer(x,y-4,34,tr_)}
// Ranke mit Dornen, die aus dem Boden schießt
function baRanke(x,y,h,kr,b,F,ms,warte=0,hinten=0){
  const ph=rnd(0,6);ulBild(ms,k=>{const q=k<.16?EASE.o(k/.16):k>.8?1-ulK(k,.8,1):1,n=Math.ceil(h/4),m=Math.floor(n*q),P=i=>{const u=i/n;return[x+kr*u*u*h*.5+Math.sin(u*6.5+ph+now/420)*(4+h*.13)*u,y-i*4*(1-.25*u*Math.abs(kr))]};
    g.save();for(const[f,c]of[[1.35,F[0]],[1,F[1]],[.34,F[2]]]){g.fillStyle=c;for(let i=0;i<m;i++){const[X,Y]=P(i),w=Math.max(1,b*(1-i/n*.8)*f);g.fillRect(Math.round(X-w/2),Math.round(Y-4),Math.ceil(w),5)}}
    for(let i=2;i<m;i+=3){const[X,Y]=P(i),s=i%2?1:-1,w=b*(1-i/n*.8);ulVieleck([[X+s*w*.4,Y-3],[X+s*(w*.5+5),Y-6],[X+s*w*.4,Y+1]],F[3]||F[2])}g.restore()},hinten,warte);
}
// Glühender Brocken: stürzt schräg herab und schlägt bei x,y ein
function baMeteor(x,y,F,r=6,warte=0,ms=520){
  const s=rnd(.5,.9);ulBild(ms,k=>{const q=Math.min(1,k/.62),D=(1-q)*210,X=x-D*s,Y=y-D;g.save();if(q<1){g.globalCompositeOperation='lighter';for(const[f,c,l]of[[1.3,F[0],70],[.9,F[1],46],[.5,F[2],26]]){g.globalAlpha=.8;ulVieleck([[X-r*f,Y+r*f*.5],[X+r*f,Y-r*f*.5],[X-l*s,Y-l]],c);ulKreis(X,Y,r*f,c,.9)}}
    else{const p=ulK(k,.62,1);g.globalCompositeOperation='lighter';ulKreis(x,y-3,r*(1.4+p*2.6),F[1],(1-p)*.8);ulKreis(x,y-3,r*(1+p),F[2],1-p);g.globalAlpha=1-p;g.strokeStyle=F[1];g.lineWidth=2;g.beginPath();g.ellipse(x,y,r*(1+p*5),r*(.4+p*1.6),0,0,7);g.stroke()}g.restore()},0,warte);
}
// Verästelter Blitz von oben nach unten, flackert
function baStrahl(x0,y0,x1,y1,col,ms=420,warte=0,b=3){
  let L=[],t=0;const neu=(a,b_,c,d,w)=>{const P=[[a,b_]],n=9;for(let i=1;i<n;i++)P.push([a+(c-a)*i/n+rnd(-w,w),b_+(d-b_)*i/n+rnd(-3,3)]);P.push([c,d]);return P};
  ulBild(ms,k=>{if(now-t>55){t=now;const H_=neu(x0,y0,x1,y1,11);L=[[H_,b]];for(const i of[2,4,6]){const[a,c]=H_[i];L.push([neu(a,c,a+rnd(-55,55),c+rnd(18,46),6),b*.45])}}
    g.save();g.globalCompositeOperation='lighter';g.lineJoin='round';for(const[f,c,a]of[[4,col,.25],[2,col,.7],[.8,'#ffffff',1]]){g.globalAlpha=a*(1-ulK(k,.6,1));g.strokeStyle=c;for(const[P,w]of L){g.lineWidth=w*f;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}}g.restore()},0,warte);
}
// Glieder einer Kette entlang einer Linie
function baKette(ax,ay,bx,by,haeng,c='#8a8c98'){const n=Math.max(2,Math.round(Math.hypot(bx-ax,by-ay)/6));for(let i=0;i<=n;i++){const q=i/n,x=ax+(bx-ax)*q,y=ay+(by-ay)*q+Math.sin(q*Math.PI)*haeng;g.fillStyle='#1c1a22';g.fillRect(Math.round(x)-3,Math.round(y)-3,i%2?7:5,i%2?4:6);g.fillStyle=i%2?c:'#d0d4e0';g.fillRect(Math.round(x)-2,Math.round(y)-2,i%2?5:3,i%2?2:4)}}
// Felsbrocken
function baBrocken(x,y,r,w,F=['#1a100c','#6a5240','#a88460','#d0ac80']){g.save();g.translate(x,y);g.rotate(w);ulVieleck([[-r-1,-r*.3],[-r*.4,-r-1],[r*.6,-r*.9],[r+1,0],[r*.5,r+1],[-r*.6,r*.9]],F[0]);ulVieleck([[-r,-r*.3],[-r*.4,-r],[r*.6,-r*.9],[r,0],[r*.5,r],[-r*.6,r*.9]],F[1]);ulVieleck([[-r,-r*.3],[-r*.4,-r],[r*.6,-r*.9],[r*.1,-r*.1]],F[2]);ulVieleck([[-r*.4,-r],[r*.6,-r*.9],[0,-r*.6]],F[3]);g.restore()}
// Brocken fallen von der Decke auf die Punkte
function baSteinschlag(P,ms,F){P.forEach(([x,y,r,d])=>{const v=rnd(-4,4);ulBild(ms,k=>{const q=EASE.i(Math.min(1,k/.55)),p=ulK(k,.55,1);g.save();g.globalAlpha=1-ulK(k,.85,1);baBrocken(x+p*v*4,y-r-(1-q)*230-Math.sin(p*Math.PI)*9,r,v*(q+p*.4),F);g.restore()},0,d);setTimeout(()=>B&&burst(x,y,7,['#cbb89a','#8a7050'],{vmax:80,ang:-Math.PI/2,spread:1.3}),(d+ms*.55)*spdF())})}
// Krähe im Flug
function baKraehe(x,y,s,p,c='#0c0812'){const f=Math.sin(p)*7*s;if(s>1){ulVieleck([[x+8*s,y-.5],[x+3*s,y-2.4*s],[x-7*s,y-f-3*s-1.5],[x-10*s,y+s]],'#8a5a9a')}ulVieleck([[x+6*s,y],[x-5*s,y-2*s],[x-9*s,y+s],[x-4*s,y+2*s]],c);ulVieleck([[x+3*s,y-s],[x-3*s,y],[x-7*s,y-f-3*s],[x-2*s,y-f*.6-2*s]],c);ulVieleck([[x+3*s,y],[x-2*s,y+s],[x-5*s,y-f*.7]],'#241a30');g.fillStyle='#ff5a9a';g.fillRect(x+4*s,y-s,1,1)}
// Marschierendes Gerippe als Lichtgestalt
function baGerippe(x,y,s,t,c){const a=Math.sin(t)*3*s,R=(X,Y,w,h,f)=>{g.fillStyle=f;g.fillRect(Math.round(x+X*s),Math.round(y+Y*s),Math.ceil(w*s),Math.ceil(h*s))};R(-3,-24,7,6,c);R(0,-22,1,2,'#0a1410');R(2,-22,1,2,'#0a1410');R(-1,-18,4,1,c);R(0,-17,2,9,c);for(const i of[0,1,2])R(-3,-16+i*3,8,1,c);
  g.strokeStyle=c;g.lineWidth=1.6*s;g.beginPath();g.moveTo(x,y-8*s);g.lineTo(x+a,y);g.moveTo(x+2*s,y-8*s);g.lineTo(x+2*s-a,y);g.moveTo(x+3*s,y-15*s);g.lineTo(x+10*s,y-13*s+a*.4);g.stroke();g.strokeStyle='#f0fff8';g.lineWidth=1.4*s;g.beginPath();g.moveTo(x+9*s,y-12*s);g.lineTo(x+20*s,y-19*s);g.stroke()}
// Riesige Faust aus Stein, Knöchel nach unten
function baFaust(x,y,s,F){g.save();g.translate(x,y);g.scale(s,s);ulVieleck([[-13,-70],[13,-70],[17,-26],[-17,-26]],F[0]);ulVieleck([[-11,-70],[4,-70],[6,-26],[-15,-26]],F[1]);ulVieleck([[-22,-28],[20,-28],[23,-8],[18,1],[-20,1],[-24,-10]],F[0]);ulVieleck([[-20,-26],[18,-26],[21,-9],[-22,-10]],F[1]);ulVieleck([[-20,-26],[18,-26],[14,-21],[-17,-21]],F[2]);
  for(let i=0;i<4;i++){g.fillStyle=F[0];g.fillRect(-21+i*10.5,-12,10,13);g.fillStyle=F[2];g.fillRect(-20+i*10.5,-11,8,4);g.fillStyle=F[1];g.fillRect(-20+i*10.5,-7,8,7)}ulVieleck([[16,-22],[27,-18],[26,-6],[15,-7]],F[0]);ulVieleck([[17,-20],[25,-17],[24,-8],[16,-9]],F[1]);g.strokeStyle=F[3];g.lineWidth=1.4;g.beginPath();g.moveTo(-6,-60);g.lineTo(-2,-46);g.lineTo(-8,-34);g.lineTo(0,-20);g.moveTo(6,-52);g.lineTo(9,-38);g.stroke();g.restore()}
// Dunkle Säule mit glühendem Rand
function baNacht(x,y,w0,rand,ms=1100,warte=0){
  ulBild(ms,k=>{const w=w0*(k<.1?k/.1:k<.6?1+.08*Math.sin(now/30):1-ulK(k,.6,1));if(w<=0)return;g.save();for(const[f,c,a]of[[1.7,rand,.25],[1.25,rand,.7],[1,'#0a0414',1],[.4,'#2c1a48',1]]){g.globalAlpha=a;g.fillStyle=c;g.fillRect(x-w*f/2,-60,w*f,y+60);g.beginPath();g.ellipse(x,y,w*f*.5,w*f*.15+1,0,0,Math.PI);g.fill()}
    for(let i=0;i<10;i++){const q=(k*3+i*.37)%1;g.globalAlpha=1-q;g.fillStyle=i%2?rand:'#e8d8ff';g.fillRect(Math.round(x+Math.sin(i*2.4+k*8)*w*.8),Math.round(y-q*100),2,4)}g.restore()},0,warte);
}
// Schwarze Scheibe mit loderndem Kranz
function baSchwarzmond(x,y,r,a,rand,hell){
  g.save();g.globalCompositeOperation='lighter';for(const[f,al]of[[2.6,.1],[1.9,.16],[1.4,.3]])ulKreis(x,y,r*f+Math.sin(now/90)*2,rand,a*al);g.globalAlpha=a*.8;g.translate(x,y);g.rotate(now/2600);for(let i=0;i<18;i++){g.rotate(Math.PI/9);ulVieleck([[-r*.13,-r*.9],[r*.13,-r*.9],[0,-r*(1.35+.25*Math.sin(now/110+i*2))]],i%2?rand:hell)}g.restore();
  g.save();ulKreis(x,y,r*1.05,hell,a);ulKreis(x,y,r,'#050209',a);g.restore()}
// Häuser am Horizont
function baHaeuser(c,a,brand){g.globalAlpha=a;for(const[x,b,h]of[[-4,26,18],[34,18,24],[64,28,14],[104,20,22],[140,16,32],[172,28,16],[212,20,24],[244,26,15],[284,22,22]]){if(brand)ulFlamme(x+b/2,UL_BODEN-h+2,b*.5,22+x%9,['#a02010','#ff7a20','#ffe07a'],x);g.fillStyle=c;g.fillRect(x,UL_BODEN-h,b,h+1);ulVieleck([[x-3,UL_BODEN-h],[x+b/2,UL_BODEN-h-10],[x+b+3,UL_BODEN-h]],c);if(brand){g.fillStyle='#ffb040';g.fillRect(x+5,UL_BODEN-h+6,3,4);g.fillRect(x+b-8,UL_BODEN-h+6,3,4)}}}
// Säulen und bunte Fenster
function baDom(a,wand,fenster,licht){for(let i=0;i<6;i++){const x=i*62-14;g.globalAlpha=a;g.fillStyle=wand;g.fillRect(x,-60,15,UL_BODEN+62);g.fillStyle='#ffffff18';g.fillRect(x+2,-60,3,UL_BODEN+62);const X=x+26;for(const[d,c]of[[2,'#0a0610'],[0,fenster[i%fenster.length]]]){g.fillStyle=c;g.fillRect(X-d,20-d,24+d*2,52+d*2);g.beginPath();g.arc(X+12,20,12+d,Math.PI,0);g.fill()}g.fillStyle='#0a0610';g.fillRect(X+11,8,2,64);for(const y of[24,40,56])g.fillRect(X,y,24,2);if(licht){g.globalAlpha=a*.16;ulVieleck([[X,8],[X+24,8],[X+64,UL_BODEN+110],[X+4,UL_BODEN+110]],licht)}}}
// Wolkenbänder, die vorbeiziehen
function baWolken(c,a,n=7,v=30,y0=8){for(let i=0;i<n;i++){const x=((i*71+now/v)%440+440)%440-60;g.globalAlpha=a*.6;g.fillStyle=c;g.beginPath();g.ellipse(x,y0+i%4*13,50,8,0,0,7);g.ellipse(x+18,y0-5+i%4*13,26,8,0,0,7);g.fill()}g.globalAlpha=a}
// Tropfsteine an der Decke
function baHoehle(c,a){g.globalAlpha=a;for(let i=0;i<17;i++){const h=14+(i*37%29);ulVieleck([[i*21-14,-60],[i*21+12,-60],[i*21+9,0],[i*21-2,h],[i*21-11,0]],c)}ulBerge(c,16,2.2,a)}
// Etwas streift in breiter Bahn durchs Bild: n Teilchen aus einem Punkt in Richtung der Gruppe
function baAtem(e,ox,oy,ziel,ms,F,weit=1){
  const P=Array.from({length:150},()=>[Math.random(),rnd(-1,1),rnd(5,13),pick(F)]);
  ulBild(ms,k=>{const[cx,cy]=ulPC(e),x0=cx+ox,y0=cy+oy,dx=ziel[0]+34-x0,dy=ziel[1]-14-y0;g.save();for(const[d,s,r,c]of P){const q=(k*3.2-d)%1;if(k*3.2<d||k*3.2-d>2.5)continue;const u=Math.abs(q);g.globalAlpha=(1-u*u)*.85;const X=x0+dx*u,Y=y0+dy*u+s*u*58*weit+Math.sin(u*9+d*20)*3,R=r*(.3+u*1.5);g.fillStyle=u<.25?'#fff6d0':c;g.beginPath();g.arc(X,Y,R,0,7);g.fill();if(u<.7){g.fillStyle='#ffe07a';g.globalAlpha*=.6;g.beginPath();g.arc(X,Y,R*.45,0,7);g.fill()}}g.restore()});
}
const BA_FEUER=['#c02a10','#ff6a1a','#ffa030'],BA_FLAMME=['#b02010','#ff7a20','#ffe890'];

/* ---------- Die Szenen ---------- */
const BA_BILD={
  hirte:{
    // Unter dem Blutmond starren hundert Augen, ein riesiger Schattenstab fällt herab
    async 'Schattenhieb'(e,z){
      const A=Array.from({length:34},(_,i)=>[(i*47)%330-4,58+(i*29)%30,i*.9]);
      ulBuehne(3300,['#08040f','#2a0f3c','#6a2450'],['#2a1838','#0a0612'],(k,a)=>{ulMond(236,34,24,a,['#ff7a8a','#d04a66','#ff4a6a']);ulBerge('#120820',26,1.1,a);for(const[x,y,p]of A){if(Math.sin(now/600+p)>.92)continue;g.globalAlpha=a*ulK(k,.05,.25);g.fillStyle='#ff3a5c';g.fillRect(x,y,2,2);g.fillRect(x+5,y,2,2)}});
      await baLaden(e,'#c060ff',1000);
      ulBild(1250,k=>{const q=EASE.i(ulK(k,.3,.55)),w=-1.15+q*1.75,a=ulA(k,.15,.25);g.save();g.globalAlpha=a;g.translate(z.tx-86,z.ty+34);g.rotate(w);for(const[c,l]of[['#c060ff',13],['#1a0a28',9],['#4b206b',3]]){g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(0,30);g.lineTo(0,-78);g.arc(17,-78,17,Math.PI,Math.PI*2.35);g.stroke()}g.restore()});
      e.pose='wind';await sleep(420);e.pose='strike';await sleep(265);
      baEin(z,z.tx,z.ty,'#c060ff',['#1a0a28','#4b206b','#ff3a5c','#c060ff'],16,'#e0b0ff');ulRisse(z.tx,z.ty,1300,'#c040ff');await sleep(900)}},
  hexe:{
    // Der Nebelwald erwacht: Ranken so dick wie Bäume brechen unter der Gruppe hervor
    async 'Dornenranken'(e,z){
      const F=['#0c180a','#2c5424','#6aa85a','#d8f0a0'];
      ulBuehne(3700,['#06140c','#1c4030','#6a9a5a'],['#2a4020','#0a140a'],(k,a)=>{ulMond(60,30,17,a,['#e8ffc0','#b0d890','#8aff7a']);g.strokeStyle='#081208';g.lineCap='round';const ast=(x,y,w,l,d)=>{const X=x+Math.cos(w)*l,Y=y+Math.sin(w)*l;g.lineWidth=d;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();if(d>1.2){ast(X,Y,w-.5,l*.7,d*.6);ast(X,Y,w+.6,l*.66,d*.6)}};for(const[x,l,w]of[[14,28,-1.5],[104,20,-1.7],[168,30,-1.45],[226,22,-1.7],[298,30,-1.6]])ast(x,UL_BODEN+3,w,l,7);baWolken('#a8d0a0',a*.35,6,22,46)});
      await baLaden(e,'#8aff7a',1000);ulRisse(z.mx,z.my,2200,'#5aff5a',11,110);shake(9,700*spdF());await sleep(380);
      for(let i=0;i<9;i++){const x=196+i*15+rnd(-4,4);baRanke(x,96+i%3*4,rnd(60,92),rnd(-.7,.7),14,F,1900,i*30,1)}
      z.ziele.forEach((m,i)=>{const[x,y]=pF(m);baRanke(x-15,y+4,rnd(62,84),.75,12,F,1700,160+i*60);baRanke(x+14,y+2,rnd(56,76),-.8,12,F,1700,220+i*60)});
      await sleep(520);baEin(z,z.mx,z.my,'#8ad07a',['#3a6a2a','#8ad07a','#5a3a1a','#d8f0a0'],15,'#d8ffc0');await sleep(1150)}},
  lyra:{
    // Der Himmel reißt auf, Lyra breitet die Flügel aus, eine Säule aus Licht verbrennt ihr Ziel
    async 'Heiliges Licht'(e,z){
      ulBuehne(3900,['#7a4a7a','#ffb070','#fff0c0'],['#c08a50','#4a2a30'],(k,a)=>{const q=EASE.o(ulK(k,.05,.5));g.save();g.globalCompositeOperation='lighter';g.translate(z.tx,-20);g.rotate(Math.sin(now/2400)*.06);for(let i=-6;i<=6;i++){g.save();g.rotate(i*.17);g.globalAlpha=a*q*.24;ulVieleck([[0,0],[-11,230],[11,230]],'#fff0b0');g.restore()}g.restore();ulBerge('#8a5060',26,1.2,a);baWolken('#fff0d8',a*.7,7,50)});
      ulBild(3300,k=>{const[x,y]=ulPC(e);ulFluegel(x,y-14,104,EASE.o(ulK(k,.03,.3)),'#ffd070',ulA(k,.1,.25))},1,300);
      ulFedern('#fff4d0',46,3000);await baLaden(e,'#ffe9a0',1300);
      await fxOrb(ulPC(e),[z.tx,16],'#fff4c0',420,9);
      ulSaeule(z.tx,z.ty,46,'#ffe07a','#ff9a30',1300);await sleep(190);baEin(z,z.tx,z.ty,'#ffe07a',['#ffffff','#ffe07a','#ffb040'],16);ulRisse(z.tx,z.ty,1200,'#ffc040');await sleep(1100)}},
  koloss:{
    // Zwei glühende Ketten wirbeln durch die ganze Schmiede und fegen durch die Gruppe
    async 'Kettenschwung'(e,z){
      ulBuehne(3500,['#140806','#3c140c','#a83c14'],['#4a2418','#120806'],(k,a)=>{for(const x of[40,250]){ulKreis(x,UL_BODEN-6,34,'#ff6a1a',a*.2);ulFlamme(x,UL_BODEN+2,20,46,BA_FLAMME,x)}g.globalAlpha=a;g.fillStyle='#100604';for(let i=0;i<7;i++)g.fillRect(i*52-6,-60,9,UL_BODEN+62);for(let i=0;i<8;i++)baKette(i*46+8,-10,i*46+14+Math.sin(now/500+i)*4,28+i*17%30,0,'#5a4a48')});
      await baLaden(e,'#ff8a40',850);const[x,y]=eC(e);let dreh=0;
      ulBild(1500,k=>{dreh=k*k*17;const R=36+EASE.o(ulK(k,0,.5))*150;g.save();g.globalAlpha=ulA(k,.05,.15);for(const o of[0,Math.PI]){for(let n=3;n>=0;n--){const w=dreh+o-n*.13,X=x+Math.cos(w)*R,Y=y+10+Math.sin(w)*R*.34;g.globalAlpha=ulA(k,.05,.15)*(n?.18:1);if(n){g.strokeStyle='#ff8a40';g.lineWidth=8;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}else{baKette(x,y,X,Y,-8,'#ff9a50');ulKreis(X,Y,9,'#1c1010');ulKreis(X,Y,7,'#ff7a30');ulKreis(X-2,Y-2,3,'#ffe0a0')}}}g.restore()});
      e.pose='strike';anim(1300,k=>{e.rot=Math.sin(k*28)*.12});await sleep(880);
      for(const m of z.ziele){const[a,b]=pC(m);fxImpact(a,b,'#ffb060',true);fxSlash(a,b,'#ffd080',true)}baEin(z,z.mx,z.my,'#ff8a40',['#ffd060','#ff8a40','#c0c4d0','#ffffff'],15,'#ffe0b0');await sleep(950)}},
  hauke:{
    // Das Meer erhebt sich hinter ihm und rollt über das ganze Bild
    async 'Flutwelle'(e,z){
      ulBuehne(4000,['#06101e','#1a3a5a','#5a8aa0'],['#1c4a6a','#06121e'],(k,a)=>{baWolken('#0a1828',a,9,16);g.save();for(let j=0;j<4;j++){g.globalAlpha=a*.8;g.fillStyle=['#2a5a7a','#22506e','#1a4460','#143852'][j];for(let x=-10;x<W+10;x+=6)g.fillRect(x,UL_BODEN-14+j*5+Math.sin(x*.06+now/300+j*2)*3,6,30)}g.restore()});
      await baLaden(e,'#8ad8ff',1100);shake(6,1500*spdF());
      ulBild(1900,k=>{const q=EASE.i(ulK(k,0,.62)),X=-110+q*470,h=40+EASE.o(ulK(k,0,.4))*128;g.save();g.globalAlpha=1-ulK(k,.82,1);const P=[[-80,200],[-80,176-h*.5]];for(let i=0;i<=12;i++){const u=i/12;P.push([-80+(X+80)*u,176-h*(.5+.5*u*u)+Math.sin(u*14-now/90)*3])}P.push([X+34,176-h*.9],[X+44,176-h*.68],[X+24,176-h*.72],[X+8,176-h*.42],[X+22,200]);
        ulVieleck(P,'#1a5a8a');g.globalAlpha*=.75;ulVieleck(P.map(([a,b])=>[a-14,b+14]),'#2f86bc');ulVieleck(P.map(([a,b])=>[a-34,b+40]),'#1c639a');g.globalAlpha=1-ulK(k,.82,1);
        for(let i=0;i<46;i++){const u=i/46,x=-60+(X+92)*u,y=176-h*(.5+.45*u*u);ulKreis(x+Math.sin(now/60+i*3)*3,y+Math.cos(now/80+i)*3,2.5+u*5,i%3?'#e8f8ff':'#a8dcf4',.9)}for(let i=0;i<14;i++){g.fillStyle='#ffffff';g.fillRect(X+20+Math.sin(i*4+now/50)*26,176-h+i*7+Math.cos(i*7+now/70)*9,2,3)}g.restore()});
      await sleep(930);baEin(z,z.mx,z.my,'#8ad8ff',['#ffffff','#cff0ff','#4a9ad8'],15,'#d8f4ff');burst(z.mx,z.my,60,['#ffffff','#cff0ff','#4a9ad8'],{vmin:80,vmax:260,ang:-Math.PI/2,spread:1.1,g:420,w:40,lmax:1100,sz:3});await sleep(1200)},
    // Der Anker wächst zu Schiffsgröße, kreist über ihm und kracht herab
    async 'Ankerwurf'(e,z){
      ulBuehne(3300,['#0a1626','#24506a','#8ab0b8'],['#4a4a48','#121416'],(k,a)=>{baWolken('#142a3c',a,8,20);g.globalAlpha=a;for(const[x,h]of[[28,60],[196,74],[276,56]]){g.fillStyle='#0c1a26';g.fillRect(x,UL_BODEN-h,4,h);g.fillRect(x-16,UL_BODEN-h*.75,36,2);ulVieleck([[x-14,UL_BODEN-h*.73],[x+18,UL_BODEN-h*.73],[x+13,UL_BODEN-h*.3],[x-10,UL_BODEN-h*.3]],'#1c3446');ulVieleck([[x-24,UL_BODEN-8],[x+28,UL_BODEN-8],[x+18,UL_BODEN+3],[x-16,UL_BODEN+3]],'#0c1a26')}});
      const[x,y]=eC(e),anker=(X,Y,w,s)=>{g.save();g.translate(X,Y);g.rotate(w);g.scale(s,s);for(const[c,l]of[['#10141c',8],['#6a7080',5],['#c8d0dc',1.5]]){g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(0,-26);g.lineTo(0,18);g.moveTo(-10,-17);g.lineTo(10,-17);g.moveTo(-20,4);g.quadraticCurveTo(-15,19,0,20);g.quadraticCurveTo(15,19,20,4);g.stroke();g.beginPath();g.arc(0,-31,5,0,7);g.stroke()}ulVieleck([[-26,8],[-20,-6],[-13,7]],'#c8d0dc');ulVieleck([[26,8],[20,-6],[13,7]],'#c8d0dc');g.restore()};
      e.pose='wind';ulAura(e,'#8ad8ff',1100);
      ulBild(1700,k=>{g.save();if(k<.62){const w=k*k*42,s=.6+k*1.5,X=x+Math.cos(w)*62,Y=y-48+Math.sin(w)*18;baKette(x+8,y-14,X,Y,-6);for(let n=2;n;n--){g.globalAlpha=.25;anker(x+Math.cos(w-n*.25)*62,y-48+Math.sin(w-n*.25)*18,w+1.6,s)}g.globalAlpha=1;anker(X,Y,w+1.6,s)}else{const q=EASE.i(ulK(k,.62,.76)),X=x+(z.tx-x)*q,Y=y-60+(z.ty-22-y+60)*q-Math.sin(q*Math.PI)*50;g.globalAlpha=1-ulK(k,.92,1);baKette(x+8,y-14,X,Y-34,12);anker(X,Y,q*.35,1.6)}g.restore()});
      await sleep(1060);e.pose='strike';await sleep(232);baEin(z,z.tx,z.ty,'#c8d0dc',['#8a8c98','#5a442e','#ffffff','#c0a080'],19);ulRisse(z.tx,z.ty,1300,'#8ad8ff');await sleep(950)}},
  gunnar:{
    // Der halbe Berg kommt herunter
    async 'Eislawine'(e,z){
      const S_=Array.from({length:70},()=>[rnd(0,1),rnd(-1,1),rnd(9,23),rnd(0,6)]),R=Array.from({length:13},()=>[rnd(0,.5),rnd(-.8,.8),rnd(6,13),rnd(3,9)]),FL=Array.from({length:80},()=>[rnd(0,360),rnd(0,190),rnd(.6,1.5)]);
      ulBuehne(4000,['#2a4a72','#7ab0d8','#e0f0fa'],['#c8dcec','#5a7a9a'],(k,a)=>{g.globalAlpha=a;ulVieleck([[-60,88],[-30,-20],[20,-46],[70,4],[110,36],[170,88]],'#4a6e94');ulVieleck([[-30,-20],[20,-46],[70,4],[44,2],[24,20],[4,-4],[-16,12]],'#f4faff');ulVieleck([[130,88],[210,14],[250,40],[310,88]],'#5c82a6');ulVieleck([[210,14],[250,40],[226,38],[212,48],[188,36]],'#f4faff')});
      ulBild(3700,k=>{g.save();g.fillStyle='#ffffff';g.globalAlpha=ulA(k)*.9;for(const[x,y,v]of FL)g.fillRect((x+now*.16*v)%350-10,(y+now*.08*v)%190,v>1?2:1,v>1?2:1);g.restore()});
      await baLaden(e,'#cff0ff',1000);shake(9,1500*spdF());
      ulBild(2100,k=>{g.save();const al=1-ulK(k,.78,1);for(const[d,s,r,p]of S_){const q=ulK(k,d*.32,d*.32+.42);if(q<=0)continue;const X=-50+q*(250+d*120)+s*16,Y=-46+q*(172+s*42)+Math.sin(q*12+p)*5;ulKreis(X+2,Y+4,r*(.6+q*.6),'#9ac0dc',al*.8);ulKreis(X,Y,r*(.6+q*.6),d>.5?'#ffffff':'#e4f2fc',al*.95)}for(const[d,s,r,v]of R){const q=ulK(k,d*.4,d*.4+.42);if(q<=0)continue;g.globalAlpha=al;baBrocken(-30+q*300,-40+q*(170+s*40)-Math.abs(Math.sin(q*13))*12,r,q*v,['#2a4a6a','#7ab0d8','#d0ecff','#ffffff'])}g.restore()});
      await sleep(900);baEin(z,z.mx,z.my,'#cff0ff',['#ffffff','#cff0ff','#8ad8ff'],18);for(const m of z.ziele){const[x,y]=pF(m);for(const d of[-13,13])ulBild(1100,k=>{const q=k<.12?k/.12:1-ulK(k,.75,1);g.save();g.globalAlpha=.9;ulVieleck([[x+d-6,y+2],[x+d*.8,y-34*q],[x+d+6,y+2]],'#8ad8ff');ulVieleck([[x+d-6,y+2],[x+d*.8,y-34*q],[x+d,y+2]],'#f0fcff');g.restore()})}await sleep(1250)}},
  bertold:{
    // Das Moor atmet Gas aus, die Laterne entzündet es, grünes Feuer rollt über das Bild
    async 'Faulgas'(e,z){
      const BL=Array.from({length:44},()=>[rnd(0,W),rnd(100,180),rnd(3,11),rnd(0,.7)]);
      ulBuehne(4000,['#060c08','#1c3420','#5a7a3a'],['#2c3c1c','#080e08'],(k,a)=>{ulMond(258,30,14,a,['#f0ffd0','#c0d8a0','#a0ff7a']);baWolken('#8aa870',a*.5,8,26,40);g.globalAlpha=a;for(let i=0;i<26;i++){const x=i*13-4,h=12+i*17%18;g.fillStyle='#0a140a';g.fillRect(x+Math.sin(now/700+i)*1.5,UL_BODEN-h,1,h+2);g.fillRect(x-1+Math.sin(now/700+i)*1.5,UL_BODEN-h-4,3,6)}});
      e.cast=1;ulAura(e,'#9aff6a',1300);
      ulBild(1900,k=>{g.save();for(const[x,y,r,d]of BL){const q=ulK(k,d*.6,d*.6+.4);if(q<=0||q>=1)continue;ulKreis(x+Math.sin(q*8+r)*4,y-q*34,r*Math.min(1,q*2),'#8ad04a',.55);ulKreis(x-r*.3,y-q*34-r*.3,r*.3,'#e8ffb0',.8)}for(let i=0;i<9;i++){g.globalAlpha=ulA(k,.4,.1)*.3;g.fillStyle='#8ad04a';g.beginPath();g.ellipse(i*42+Math.sin(now/400+i)*9,152-i%3*18,40,13,0,0,7);g.fill()}g.restore()});
      await sleep(1450);const[x,y]=ulPC(e);await fxOrb([x+16,y],[190,150],'#ffffff',240,4);ulBlitz(300,'#e8ffb0',.9);
      for(let i=0;i<12;i++){const X=170+i*13;ulBild(1300,k=>{g.save();g.globalAlpha=.9;ulFlamme(X,118+i*37%50,13,(58+i%4*15)*ulA(k,.1,.4),['#1c6a1c','#7ae03a','#f0ffb0'],i);g.restore()},i%2,i*38)}
      await sleep(330);baEin(z,z.mx,z.my,'#9aff6a',['#7ae03a','#f0ffb0','#5a4a2a','#ffd060'],17,'#e8ffb0');await sleep(1200)}},
  kraehenkoenigin:{
    // Hunderte Krähen und Federn stürzen als schwarzer Wirbel durch das Bild
    async 'Federsturm'(e,z){
      const V=Array.from({length:115},()=>[rnd(0,.55),rnd(-60,190),rnd(1,2.5),rnd(0,6),rnd(-30,30)]),FE=Array.from({length:70},()=>[rnd(0,.6),rnd(0,180),rnd(0,6),pick(['#1a1224','#4a2a5a','#c04a8a'])]);
      ulBuehne(3700,['#0e0818','#3a1c48','#a05070'],['#3a2438','#0e0812'],(k,a)=>{ulMond(70,34,24,a,['#ffd8e8','#d8a0b8','#ff8ac0']);baWolken('#1a0e26',a,8,14);g.globalAlpha=a;g.fillStyle='#0c0614';g.fillRect(222,UL_BODEN-62,34,64);for(let i=0;i<5;i++)g.fillRect(220+i*8,UL_BODEN-68,5,7);for(let i=0;i<12;i++)baKraehe((i*61+now/20)%380-30,14+i*13%50,.55,now/80+i)});
      await baLaden(e,'#ff8ad0',950);shake(6,1500*spdF());
      ulBild(1800,k=>{g.save();for(const[d,y,p,c]of FE){const q=(k-d)/.4;if(q<0||q>1)continue;g.save();g.translate(-20+q*380,y+Math.sin(q*9+p)*16);g.rotate(q*9+p);g.fillStyle=c;g.beginPath();g.ellipse(0,0,7,2,0,0,7);g.fill();g.restore()}for(const[d,y,s,p,v]of V){const q=(k-d)/.4;if(q<0||q>1)continue;baKraehe(-30+q*400,y+q*v+Math.sin(q*8+p)*12,s,now/45+p)}g.restore()});
      await sleep(850);for(const m of z.ziele){const[x,y]=pC(m);fxClaw(x,y,'#ff9ad8');fxSlash(x,y,'#ffd0f0',true)}baEin(z,z.mx,z.my,'#ff8ad0',['#1a1224','#4a2a5a','#c04a8a','#ffffff'],14,'#ffd8f0');await sleep(1100)}},
  aschwurm:{
    // Er speit Glut in den Himmel, und der Himmel fällt als Feuerregen zurück
    async 'Glutregen'(e,z){
      ulBuehne(4000,['#140604','#4a140a','#c0481a'],['#4a2418','#140806'],(k,a)=>{baWolken('#1c0a08',a,10,18);ulBerge('#200c08',30,1.4,a);for(const x of[60,214])ulKreis(x,UL_BODEN-14,20,'#ff6a20',a*.3)});
      await baLaden(e,'#ff8a40',900);const[x,y]=ulPC(e);
      for(let i=0;i<12;i++)ulBild(520,k=>{g.save();g.globalCompositeOperation='lighter';const X=x+18+i%5*4*k*5,Y=y-22-EASE.o(k)*150;ulKreis(X,Y,7,'#ff6a1a',.8);ulKreis(X,Y,4,'#ffe090',1);ulVieleck([[X-5,Y],[X+5,Y],[X-3,Y+34]],'#ff8a30');g.restore()},0,i*45);
      shake(5,600*spdF());await sleep(780);
      for(let i=0;i<22;i++)baMeteor(188+i*41%128,96+i*29%78,BA_FEUER.slice(0,2).concat('#fff0b0'),rnd(5,9),i*48);
      z.ziele.forEach((m,i)=>{const[a,b]=pF(m);baMeteor(a,b,['#ff4a10','#ffa030','#fff6d0'],11,480+i*50)});
      await sleep(850);baEin(z,z.mx,z.my,'#ff8a40',['#ff8a40','#ffd060','#ff4020','#3a2018'],16,'#ffe0a0');ulRisse(z.mx,z.my,1300,'#ff6a20');await sleep(1200)}},
  archivar:{
    // Ein Buch, so groß wie das Archiv, klappt auf. Seiten wirbeln, und die Toten greifen aus ihnen heraus
    async 'Buch der Toten'(e,z){
      const SE=Array.from({length:46},()=>[rnd(0,.6),rnd(0,7),rnd(30,150),rnd(6,11)]);
      ulBuehne(4200,['#0a0614','#241a40','#4a3a70'],['#2c2038','#0a0610'],(k,a)=>{g.globalAlpha=a;for(let r=0;r<4;r++){for(let x=-6;x<W+6;x+=5){const h=11+(x*7+r*5)%6;g.fillStyle=['#3a1c2a','#1c2a44','#2a3a24','#4a3418'][(x+r*3)&3];g.fillRect(x,r*22+18-h,4,h)}g.fillStyle='#140c1c';g.fillRect(-60,r*22+18,W+120,4)}
        const o=EASE.o(ulK(k,.12,.32)),X=196,Y=78;g.save();ulKreis(X,Y-18,84,'#8a6aff',a*.2*o);for(const v of[-1,1]){const b=74*o*v;g.globalAlpha=a;ulVieleck([[X,Y+8],[X+b*1.05,Y-2],[X+b*1.05,Y-66],[X,Y-56]],'#12081c');ulVieleck([[X,Y+4],[X+b,Y-6],[X+b,Y-62],[X,Y-52]],v<0?'#d8d0b8':'#efe8d0');g.fillStyle='#5a4a80';for(let i=0;i<8;i++)for(let j=1;j<11;j++)if((i*7+j*5)%4){const q=j/11.5;g.fillRect(X+b*q,Y-46+i*6-q*10,Math.abs(b)*.06,2)}}g.restore()});
      await baLaden(e,'#a88aff',1250);
      ulBild(2100,k=>{g.save();for(const[d,w,r,s]of SE){const q=(k-d*.6)/.6;if(q<0||q>1)continue;const W_=w+q*6,X=196+(z.mx-196)*q+Math.cos(W_)*r*(.3+q*.5),Y=50+(z.my-60)*q+Math.sin(W_)*r*.4;g.save();g.translate(X,Y);g.rotate(W_*2);g.globalAlpha=ulA(q);g.fillStyle='#efe8d0';g.fillRect(-s/2,-s*.7*Math.abs(Math.cos(W_)),s,s*1.4*Math.abs(Math.cos(W_))+1);g.fillStyle='#5a4a80';g.fillRect(-s*.3,-1,s*.6,1);g.restore()}g.restore()});
      await sleep(560);ulBannkreis(z.mx,z.my,86,'#a88aff',1900,9);await sleep(300);
      z.ziele.forEach((m,i)=>{const[x,y]=pF(m);for(let j=0;j<5;j++){const dx=(j-2)*11,h=rnd(36,62),s=dx>0?-1:1;ulBild(1500,k=>{const q=k<.18?EASE.o(k/.18):1-ulK(k,.72,1),H_=h*q,X=x+dx+s*q*6,Y=y+5;g.save();g.globalAlpha=.92;ulVieleck([[x+dx-4,Y],[X-3,Y-H_],[X+3,Y-H_],[x+dx+4,Y]],'#1a1230');ulVieleck([[x+dx-2,Y],[X-2,Y-H_],[X+2,Y-H_],[x+dx+2,Y]],'#cfc4f4');g.fillStyle='#e8e0ff';g.fillRect(X-4,Y-H_-4,8,6);for(let f=0;f<4;f++)g.fillRect(X-4+f*2.4,Y-H_-10-f%2*2,1.6,8);g.fillRect(X+s*5,Y-H_-4,2,5);g.restore()},j%2,i*60+j*35)}});
      await sleep(430);baEin(z,z.mx,z.my,'#a88aff',['#efe8d0','#a88aff','#2a1a50','#ffffff'],14,'#d8c8ff');await sleep(1150)}},
  steinwaechter:{
    // Beide Fäuste krachen auf den Boden, eine Reihe Felsnadeln bricht bis zur Gruppe durch
    async 'Erdbeben'(e,z){
      ulBuehne(3900,['#1c1c14','#5a5030','#c0a060'],['#6a5a3a','#1c1610'],(k,a)=>{ulBerge('#6a5c3c',46,.8,a);ulBerge('#3a3222',24,2.5,a);g.globalAlpha=a;for(const[x,h]of[[22,44],[52,30],[206,50],[240,36],[292,44]]){g.fillStyle='#2a2418';g.fillRect(x,UL_BODEN-h,13,h+1);g.fillStyle='#4a4430';g.fillRect(x,UL_BODEN-h,4,h)}});
      ulAura(e,'#ffd070',900);e.pose='wind';await anim(620,k=>{e.oy=-34*k},EASE.o);await anim(130,k=>{e.oy=-34*(1-k)},EASE.i);e.pose='strike';baGrollen();
      const[x,y]=eF(e);shake(15,1500*spdF());ulBlitz(260,'#ffe8b0',.7);ulWelle(x,y,'#ffd070',160,700);ulRisse(x+20,y,2100,'#ffb030',14,170);ulRisse(z.mx,z.my,2000,'#ffb030',10,100);
      for(let i=0;i<8;i++){const q=(i+1)/8,X=x+24+(z.mx-x-24)*q,Y=y+(z.my-y)*q;ulFels(X-4,Y-10+i%2*20,24+i*4,8,1500-i*50,i%2,i*62);ulFels(X+7,Y+4-i%2*18,20+i*4,7,1450-i*50,1-i%2,i*62+30)}
      await sleep(520);z.ziele.forEach((m,i)=>{const[a,b]=pF(m);ulFels(a-13,b+2,rnd(38,54),9,1300,1,i*40);ulFels(a+13,b+4,rnd(28,42),8,1300,0,i*40+30)});
      await sleep(130);baEin(z,z.mx,z.my,'#ffd070',['#8a6a4a','#5a442e','#c0a080','#8aa05a'],19,'#fff0c8');await sleep(1150);await baHeim(e,100)},
    // Eine Faust aus Fels bricht durch die Wolken
    async 'Felsfaust'(e,z){
      ulBuehne(3200,['#1c1a18','#5a5444','#b0a078'],['#5a5040','#181410'],(k,a)=>{baWolken('#2a2620',a,10,26);ulBerge('#3a3428',34,1.8,a)});
      ulAura(e,'#ffd070',900);e.pose='wind';await sleep(760);
      ulBild(1500,k=>{g.save();const q=EASE.i(ulK(k,0,.2));g.globalAlpha=.55*q*(1-ulK(k,.8,1));g.fillStyle='#000000';g.beginPath();g.ellipse(z.tx,z.ty+1,42*q,13*q,0,0,7);g.fill();g.restore()},1);
      ulBild(1500,k=>{const q=EASE.i(ulK(k,.04,.2)),r=EASE.i(ulK(k,.72,1));g.save();g.globalAlpha=.97*(1-ulK(k,.8,1));baFaust(z.tx,z.ty+4-(1-q)*230-r*120,1.45,['#1a1610','#6a624e','#a89c7c','#ffb030']);g.restore()});
      e.pose='strike';await sleep(290);baEin(z,z.tx,z.ty,'#ffd070',['#8a6a4a','#5a442e','#c0a080','#ffffff'],22);ulRisse(z.tx,z.ty,1600,'#ffb030',13,130);await sleep(1150)}},
  minenwyrm:{
    // Die Stützbalken brechen, die Decke kommt herunter
    async 'Stolleneinsturz'(e,z){
      let bruch=0;ulBuehne(4000,['#0c0806','#2a1c14','#4a3424'],['#4a3828','#100a08'],(k,a)=>{baHoehle('#140c08',a);for(let i=0;i<14;i++){g.globalAlpha=a*(.5+.5*Math.sin(now/300+i*2));g.fillStyle='#7af0ff';g.fillRect(i*71%320,24+i*31%54,3,3)}
        const b=bruch?Math.min(1,(now-bruch)/500):0;g.globalAlpha=a;for(const x of[36,132,228,310]){g.fillStyle='#5a3a1c';g.fillRect(x-5,14,10,UL_BODEN-12);g.fillStyle='#8a5c30';g.fillRect(x-5,14,3,UL_BODEN-12);for(const v of[-1,1]){g.save();g.translate(x+v*48,12);g.rotate(v*b*.55);g.fillStyle='#6a4622';g.fillRect(v<0?0:-48,-4+b*8,48,9);g.fillStyle='#9a6a38';g.fillRect(v<0?0:-48,-4+b*8,48,3);g.restore()}}});
      await baLaden(e,'#7af0ff',650,'wind');e.pose='strike';await anim(150,k=>{e.ox=-46*k;e.rot=-.12*k},EASE.i);baGrollen();bruch=now;shake(13,1900*spdF());ulBlitz(200,'#ffe0b0',.5);burst(20,70,30,['#8a7050','#cbb89a'],{vmax:180});
      const P=[];for(let i=0;i<20;i++)P.push([184+i*47%134,96+i*31%80,rnd(5,12),i*45]);z.ziele.forEach((m,i)=>{const[a,b]=pF(m);P.push([a,b,14,380+i*50])});P.sort((a,b)=>a[1]-b[1]);baSteinschlag(P,1050);
      ulBild(2300,k=>{g.save();for(let i=0;i<12;i++)ulKreis(170+i*15,150-i%4*16-k*14,20+k*16,'#a08a6a',ulA(k,.35,.45)*.32);g.restore()},0,350);
      await sleep(960);baEin(z,z.mx,z.my,'#cbb89a',['#8a7050','#cbb89a','#5a3a1c','#7af0ff'],19,'#fff0d8');await sleep(1200);await baHeim(e)}},
  huegelkoenig:{
    // Aus dem Grabhügel steigt ein Schwert, so alt wie das Land, und richtet
    async 'Urteil des Königs'(e,z){
      ulBuehne(3700,['#0a0e14','#2a3a40','#7a9080'],['#3a4030','#0c100c'],(k,a)=>{ulMond(z.tx,28,22,a,['#e8fff0','#b0d8c0','#9ad8c0']);g.globalAlpha=a;ulVieleck([[20,88],[50,58],[104,44],[160,56],[196,88]],'#1a241e');for(const x of[6,40,176,214,262,300]){const h=12+x%11;g.fillStyle='#10181a';g.fillRect(x,UL_BODEN-h,9,h+2);g.fillRect(x-3,UL_BODEN-h+4,15,3)}baWolken('#a8c8b8',a*.35,7,34,56)});
      await baLaden(e,'#9ad8c0',900);
      ulBild(2100,k=>{const h=EASE.o(ulK(k,0,.28)),q=EASE.i(ulK(k,.38,.47)),a=ulA(k,.12,.25);g.save();g.globalAlpha=a;const Y=z.ty+2-(1-q)*(112-h*14),w=Math.PI/2+(1-h)*2.4;
        g.globalCompositeOperation='lighter';ulKreis(z.tx,Y-70,46,'#9ad8c0',a*.18);g.globalCompositeOperation='source-over';g.globalAlpha=a;g.translate(z.tx,Y);g.rotate(w);const L=190,b=13;ulVieleck([[2,0],[-20,-b-2],[-L*.76,-b-1],[-L*.76,b+1],[-20,b+2]],'#0c1412');ulVieleck([[0,0],[-20,-b],[-L*.76,-b+1],[-L*.76,0],[-10,0]],'#c8a878');ulVieleck([[0,0],[-10,0],[-L*.76,0],[-L*.76,b-1],[-20,b]],'#7a5438');
        g.fillStyle='#e8fff0';g.globalAlpha=a*.7;for(let i=0;i<8;i++)g.fillRect(-36-i*13,-1,7,2);g.globalAlpha=a;g.fillStyle='#8a6a20';g.fillRect(-L*.8,-26,9,52);g.fillStyle='#e8d08a';g.fillRect(-L*.8,-26,3,52);g.fillStyle='#3a2a18';g.fillRect(-L,-4,L*.2,8);g.restore()});
      e.pose='wind';await sleep(860);e.pose='strike';await sleep(135);baEin(z,z.tx,z.ty,'#9ad8c0',['#c07a4a','#e8d08a','#e8fff0','#3a4030'],20,'#e8fff0');ulRisse(z.tx,z.ty,1500,'#9ad8c0',13,130);await sleep(1250)}},
  urdrache:{
    // Ein Meer aus Flammen bricht aus seinem Rachen
    async 'Feueratem'(e,z){
      ulBuehne(4200,['#100404','#5a100a','#ff6a1a'],['#5a2010','#1a0604'],(k,a)=>{ulBerge('#2a0a08',58,.9,a);ulBerge('#140504',26,2.1,a);for(let i=0;i<16;i++){const q=(k*1.6+i*.19)%1;g.globalAlpha=a*(1-q);g.fillStyle=i%2?'#ffb040':'#ff6a20';g.fillRect(i*43%320,UL_BODEN-q*80,2,2)}});
      await baLaden(e,'#ff8a40',1200);e.cast=0;e.pose='strike';shake(9,1700*spdF());baGrollen();
      baAtem(e,26,-28,[z.mx,z.my],1750,BA_FEUER,1.15);
      await sleep(620);for(let i=0;i<9;i++){const X=192+i*15;ulBild(1500,k=>{g.save();g.globalAlpha=.92;ulFlamme(X,104+i*31%66,15,(62+i%3*20)*ulA(k,.12,.4),BA_FLAMME,i*2);g.restore()},i%2,i*28)}
      await sleep(260);baEin(z,z.mx,z.my,'#ff8a40',['#ff8a40','#ffd060','#ff4020','#ffffff'],19,'#ffe8b0');await sleep(1350)},
    // Der Schweif fegt quer durchs Bild
    async 'Schwanzhieb'(e,z){
      ulBuehne(3100,['#140605','#5a1c10','#d86a2a'],['#5a3020','#180a08'],(k,a)=>{ulBerge('#30100a',50,1.9,a);baWolken('#1c0806',a,8,22)});
      await baLaden(e,'#ff8a40',700,'wind');const[x,y]=eF(e);
      // Hinter den Figuren gemalt, damit der Ansatz am Leib verschwindet
      ulBild(1150,k=>{const q=EASE.io(ulK(k,.1,.5)),w=-2.7+q*3.1,a=1-ulK(k,.75,1),L=Math.hypot(z.tx-x,40)+46,P=[];for(let i=0;i<=40;i++){const u=i/40,v=w-u*u*1.1*(1-q)+Math.sin(u*4)*.12,R=u*L;P.push([x+Math.cos(v)*R,y-20+Math.sin(v)*R*.62+(z.ty-y+10)*u*q,15-u*12.5])}g.save();
        for(const[X,Y,r]of P)ulKreis(X,Y,r+2,'#2a0a0a',a);P.forEach(([X,Y,r],i)=>{ulKreis(X,Y,r,i%3?'#a83430':'#7a2220',a);ulKreis(X,Y-r*.35,r*.45,'#d0503c',a);if(i%3===0){g.fillStyle='#e8b868';g.fillRect(X-r*.5,Y+r*.55,r,r*.35)}});for(let i=3;i<39;i+=3){const[X,Y,r]=P[i];ulVieleck([[X-3,Y-r+2],[X-2,Y-r-8+i*.12],[X+4,Y-r+2]],'#3a1a1a')}
        const[X,Y]=P[40];ulVieleck([[X-6,Y],[X+4,Y-9],[X+15,Y],[X+4,Y+9]],'#3a1a1a');g.restore()},1);
      e.pose='strike';await sleep(480);baEin(z,z.tx,z.ty,'#ffb060',['#8a6a4a','#c0a080','#ff8a40'],20);ulSchnitt(z.tx,z.ty-14,-.12,'#ff8a40',7,520);await sleep(900)},
    // Weiße Glut sammelt sich, dann ein einziger Strahl
    async 'Urfeuer'(e,z){
      ulBuehne(4200,['#000000','#2a0404','#a01c08'],['#3a0c06','#0a0202'],(k,a)=>{const q=ulK(k,.05,.4);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const w=i/14*7+now/2400;g.globalAlpha=a*q*.2;ulVieleck([[124,64],[124+Math.cos(w)*280,64+Math.sin(w)*280],[124+Math.cos(w+.14)*280,64+Math.sin(w+.14)*280]],'#ff6a20')}g.restore();ulBerge('#0c0202',40,.9,a)});
      const kugel=[132,56];e.cast=1;ulAura(e,'#ffb040',1500);
      ulBild(1650,k=>{const q=EASE.i(ulK(k,.05,.9));g.save();g.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const p=(k*2.6+i*.137)%1,w=i*2.4,R=(1-p)*120;g.globalAlpha=p;g.fillStyle=i%2?'#ffe090':'#ff8a30';g.fillRect(kugel[0]+Math.cos(w)*R,kugel[1]+Math.sin(w)*R,2,2)}for(const[f,c,a]of[[2.4,'#ff4a10',.3],[1.6,'#ff9a30',.5],[1,'#ffffff',1]])ulKreis(kugel[0],kugel[1],(3+q*17)*f+Math.sin(now/35),c,a*Math.min(1,k*6));g.restore()});
      shake(6,1500*spdF());await sleep(1480);e.cast=0;e.pose='strike';
      ulBild(1050,k=>{const b=24*(k<.08?k/.08:1-ulK(k,.55,1))*(1+.12*Math.sin(now/22)),dx=z.tx-kugel[0],dy=z.ty-14-kugel[1],l=Math.hypot(dx,dy),n=[-dy/l,dx/l],E=[kugel[0]+dx*2,kugel[1]+dy*2];g.save();g.globalCompositeOperation='lighter';for(const[f,c,a]of[[2.1,'#ff3a08',.35],[1.4,'#ff8a20',.7],[.75,'#ffe090',1],[.4,'#ffffff',1]]){g.globalAlpha=a;const h=b*f*.5;ulVieleck([[kugel[0]+n[0]*h*.7,kugel[1]+n[1]*h*.7],[E[0]+n[0]*h*1.3,E[1]+n[1]*h*1.3],[E[0]-n[0]*h*1.3,E[1]-n[1]*h*1.3],[kugel[0]-n[0]*h*.7,kugel[1]-n[1]*h*.7]],c)}g.restore()});
      await sleep(130);baEin(z,z.tx,z.ty,'#ffb040',['#ffffff','#ffe090','#ff8a30','#ff4a10'],22);ulSaeule(z.tx,z.ty,34,'#ffb040','#ff4a10',1100,.8);ulRisse(z.tx,z.ty,1500,'#ff6a10',13,150);await sleep(1300)}},
  arenawyrm:{
    // Eine Wand aus Feuer rollt durch die Arena
    async 'Flammenwalze'(e,z){
      ulBuehne(4000,['#1c0a10','#6a2418','#e08a3a'],['#a07040','#3a2014'],(k,a)=>{g.globalAlpha=a;for(let r=0;r<4;r++){g.fillStyle=['#2a1418','#3a1c1c','#4a2420','#5a2c24'][r];g.fillRect(-60,20+r*16,W+120,20);for(let x=(r%2)*5-4;x<W+8;x+=10){const j=Math.abs(Math.sin(now/130+x*1.7+r*2))*3;g.fillStyle=['#c08a6a','#8a5a4a','#d0a080','#6a4a5a'][(x+r)&3];g.fillRect(x,14+r*16-j,5,5);g.fillStyle=['#5a2430','#2a3a5a','#6a5a24','#3a2a4a'][(x*3+r)&3];g.fillRect(x-1,19+r*16-j,7,5)}}g.fillStyle='#2a1410';g.fillRect(-60,UL_BODEN-5,W+120,6)});
      await baLaden(e,'#ff8a40',1000);e.cast=0;e.pose='strike';shake(9,1500*spdF());baGrollen();
      ulBild(1900,k=>{const X=130+EASE.io(ulK(k,0,.8))*230;g.save();for(let r=0;r<4;r++)for(let i=0;i<6;i++){const x=X-i*17-r*5;if(x<146)continue;g.globalAlpha=(1-ulK(k,.8,1))*(1-i*.13);ulFlamme(x,102+r*24,19-i*1.5,(98-i*12)*Math.min(1,k*6),BA_FLAMME,r*3+i)}g.restore()});
      await sleep(760);baEin(z,z.mx,z.my,'#ff8a40',['#ff8a40','#ffd060','#ff4020'],18,'#ffe8b0');ulRisse(z.mx,z.my,1300,'#ff6a20');await sleep(1250)}},
  sternkoloss:{
    // Die Sternbilder lösen sich vom Himmel und stürzen herab
    async 'Sternensturz'(e,z){
      const F=['#4060ff','#a8c8ff','#ffffff'];ulBuehne(4400,['#02030f','#101a50','#4a4aa0'],['#20285a','#060818'],(k,a)=>{ulSternhimmel(a);const q=ulK(k,.1,.45);for(let i=0;i<7;i++){const x=20+i*46,y=18+i*29%44,r=1+q*5;g.globalAlpha=a*(1-ulK(k,.42,.5));ulVieleck([[x-r*3,y],[x,y-1],[x+r*3,y],[x,y+1]],'#ffffff');ulVieleck([[x,y-r*3],[x-1,y],[x,y+r*3],[x+1,y]],'#ffffff');ulKreis(x,y,r,'#cfe0ff',g.globalAlpha)}ulBerge('#0a0e30',24,3,a)});
      await baLaden(e,'#cfe0ff',1500);shake(7,1500*spdF());
      for(let i=0;i<24;i++)baMeteor(178+i*43%138,92+i*31%84,F,rnd(4,9),i*46);z.ziele.forEach((m,i)=>{const[x,y]=pF(m);baMeteor(x,y,F,13,560+i*50,600)});
      await sleep(1000);baEin(z,z.mx,z.my,'#a8c8ff',['#ffffff','#cfe0ff','#6080ff','#ffe9a0'],19,'#e8f0ff');for(const m of z.ziele){const[x,y]=pF(m);ulSaeule(x,y,18,'#cfe0ff','#4060ff',900,.7)}await sleep(1200)},
    // Der Koloss springt ins All und kehrt als Komet zurück
    async 'Kometenfaust'(e,z){
      ulBuehne(3500,['#02030f','#18206a','#6a5ac0'],['#28306a','#080a1e'],(k,a)=>{ulSternhimmel(a);ulBerge('#0c1038',30,1.4,a)});
      ulAura(e,'#cfe0ff',750);e.pose='wind';await sleep(640);const[x,y]=eF(e);fxImpact(x,y,'#cfe0ff',true);shake(6,300);await anim(330,k=>{e.oy=-240*k},EASE.o);
      ulBild(620,k=>{g.save();g.globalAlpha=.2+.45*k;g.fillStyle='#000000';g.beginPath();g.ellipse(z.tx,z.ty,10+44*k,3+12*k,0,0,7);g.fill();g.restore()},1);
      for(let i=0;i<5;i++)baMeteor(z.tx+rnd(-60,40),z.ty+rnd(-14,14),['#4060ff','#a8c8ff','#ffffff'],4,i*80);await sleep(430);e.pose='strike';const zx=z.tx-26-x;e.ox=zx-150;
      ulBild(270,()=>{const X=x+e.ox,Y=y-34+e.oy;g.save();g.globalCompositeOperation='lighter';for(const[b,l,c]of[[42,170,'#3050ff'],[30,130,'#80a8ff'],[17,90,'#ffffff']]){g.globalAlpha=.65;ulVieleck([[X-b*.7,Y+b*.6],[X+b*.7,Y-b*.6],[X-l*.6,Y-l]],c);ulKreis(X,Y,b,c,.45)}g.restore()});
      await anim(260,k=>{e.ox=zx-150*(1-k);e.oy=z.ty-y-240*(1-k)},EASE.i);
      baEin(z,z.tx,z.ty,'#a8c8ff',['#ffffff','#cfe0ff','#6080ff','#3a3a70'],22,'#e8f0ff');ulRisse(z.tx,z.ty,1500,'#80a8ff',13,140);await sleep(900);await baHeim(e,420)}},
  sturmkoenigin:{
    // Der ganze Himmel entlädt sich in einem Punkt
    async 'Zepterblitz'(e,z){
      let hell=0;ulBuehne(3700,['#04060f','#1a2448','#4a6a90'],['#2a3450','#080a14'],(k,a)=>{if(Math.random()<.07)hell=now;const h=Math.max(0,1-(now-hell)/160);baWolken('#0a0e20',a,12,9);if(h){g.globalAlpha=a*h*.5;g.fillStyle='#c8ffff';g.fillRect(-60,-60,W+120,UL_BODEN+60)}ulBerge('#0a0e1e',28,.5,a)});
      ulBild(3400,k=>{g.save();g.globalAlpha=ulA(k)*.5;g.strokeStyle='#a8c8e8';g.lineWidth=1;g.beginPath();for(let i=0;i<60;i++){const x=(i*53+now*.25)%360-20,y=(i*37+now*.6)%200;g.moveTo(x,y);g.lineTo(x+3,y+9)}g.stroke();g.restore()});
      e.cast=1;ulAura(e,'#a8f8ff',1300);const[x,y]=ulPC(e);for(let i=0;i<6;i++)baStrahl(rnd(10,310),-10,x+14,y-44,'#7af0ff',240,i*170,1.6);shake(4,1200*spdF());await sleep(1200);
      e.cast=0;e.pose='strike';for(const d of[-26,28])baStrahl(z.tx+d*3,-20,z.tx+d,z.ty,'#7af0ff',520,60,2.4);baStrahl(z.tx-30,-20,z.tx,z.ty,'#a8f8ff',760,0,6);ulSaeule(z.tx,z.ty,15,'#c8ffff','#50a0ff',760,.8);await sleep(70);
      baEin(z,z.tx,z.ty,'#a8f8ff',['#ffffff','#a8f8ff','#fff6a0','#50a0ff'],20);ulRisse(z.tx,z.ty,1300,'#7af0ff',12,120);await sleep(330);ulBlitz(220,'#c8ffff',.7);baStrahl(z.tx+50,-20,z.tx+6,z.ty,'#a8f8ff',300,0,3);await sleep(850)},
    // Erst Stille, dann ein Wirbelsturm so hoch wie der Himmel
    async 'Auge des Sturms'(e,z){
      const P=Array.from({length:90},()=>[rnd(0,1),rnd(0,7),rnd(.7,1.3),pick(['#ffffff','#a8d8e8','#5a7088','#8a7a5a'])]);
      ulBuehne(4500,['#0a1220','#34506a','#90b0b8'],['#3a4a54','#0c1218'],(k,a)=>{baWolken('#142030',a,12,ulK(k,0,.3)<1?60:7);ulBerge('#141e2a',24,1.6,a)});
      e.cast=1;ulAura(e,'#a8f8ff',1100);await sleep(1050);shake(8,2100*spdF());
      const wo=k=>40+EASE.io(ulK(k,0,.45))*(z.mx-40),br=u=>12+u*u*74;
      for(const vorn of[0,1])ulBild(2500,k=>{const X=wo(k),Y=z.my+8,a=ulA(k,.12,.2);g.save();for(let i=0;i<26;i++){const u=i/25,w=br(u),sw=Math.sin(u*4+now/260)*9*u;g.globalAlpha=a*(vorn?.3:.55);g.strokeStyle=i%3?'#c8e4ec':'#6a8a9a';g.lineWidth=5+u*4;g.beginPath();g.ellipse(X+sw,Y-u*190,w,w*.24,0,vorn?0:Math.PI,vorn?Math.PI:Math.PI*2);g.stroke()}
        for(const[u0,p,r,c]of P){const u=(u0+k*.8)%1,q=p+now/90*(1.4-u),s=Math.sin(q);if((s>0)!==!!vorn)continue;g.globalAlpha=a;g.fillStyle=c;g.fillRect(X+Math.cos(q)*br(u)*r,Y-u*190+s*br(u)*.24*r,3,2)}g.restore()},!vorn);
      await sleep(1180);baEin(z,z.mx,z.my,'#a8f8ff',['#ffffff','#a8d8e8','#8a7a5a'],18,'#e0fcff');for(let i=0;i<4;i++)baStrahl(z.mx+rnd(-60,60),-20,z.mx+rnd(-44,44),z.my,'#7af0ff',300,i*190,2.4);await sleep(1450)}},
  tarek:{
    // Stille. Ein Schritt. Ein Schnitt
    async 'Klingenstoß'(e,z){
      ulBuehne(3300,['#060812','#1c2a4a','#7a90b0'],['#2a3448','#080a12'],(k,a)=>{ulMond(196,36,26,a,['#f0f6ff','#c8d4ec','#a8c0ff']);baHaeuser('#0c1424',a);baWolken('#1a2640',a*.7,6,60)});
      ulAura(e,'#dce8ff',850);e.pose='wind';await baHin(e,58,z.ty,480);await sleep(420);
      ulBild(420,k=>{g.save();g.globalAlpha=.5*ulA(k,.3,.3);ulVoll('#02030a');const[x,y]=ulPC(e),s=22*Math.sin(k*Math.PI);g.globalAlpha=1;g.fillStyle='#ffffff';g.fillRect(x+12-s,y,s*2,1);g.fillRect(x+12,y-s*.6,1,s*1.2);g.restore()});await sleep(400);
      e.run=1;e.pose='strike';for(let i=0;i<5;i++)ulBild(380,k=>{g.save();g.globalAlpha=(1-k)*.7;g.fillStyle=i%2?'#ffffff':'#8ab0ff';g.fillRect(40,z.ty-10-i*7,270*(1-k*.4),1.5);g.restore()});await baHin(e,z.tx+30,z.ty,130,EASE.i);e.run=0;await sleep(220);
      ulSchnitt(z.tx,z.ty-16,-.16,'#a8c8ff',7,700);await sleep(170);ulSpalt(z.tx,z.ty-16,-.16,8,800,'#a8c8ff');baEin(z,z.tx,z.ty,'#dce8ff',['#ffffff','#a8c8ff','#c8ccd8'],13,'#e8f0ff');await sleep(900);await baHeim(e,400)}},
  veit:{
    // Kessel brennt wieder. Er schlägt zu wie damals
    async 'Befehl: Vernichten'(e,z){
      ulBuehne(3600,['#0c0406','#4a100c','#e0581c'],['#4a2418','#120806'],(k,a)=>{baWolken('#1a0808',a,9,24);baHaeuser('#180a0a',a,1);for(let i=0;i<20;i++){const q=(k*2+i*.17)%1;g.globalAlpha=a*(1-q);g.fillStyle='#ffb040';g.fillRect(i*37%320+Math.sin(q*6+i)*5,UL_BODEN-q*86,2,2)}});
      await baLaden(e,'#ff7a40',850,'wind');await baHin(e,z.tx-40,z.ty,300,EASE.i);await anim(260,k=>{e.oy=z.ty-eF(e)[1]-46*k},EASE.o);
      const X=z.tx-24,Y=z.ty-26;ulBild(620,k=>{const q=Math.min(1,k*3.6),a=1-ulK(k,.35,1);g.save();g.globalCompositeOperation='lighter';for(const[r,l,c,al]of[[62,26,'#c02a10',.5],[60,16,'#ff7a30',.8],[58,6,'#fff0d0',1]]){g.globalAlpha=a*al;g.strokeStyle=c;g.lineWidth=l*(1-k*.6);g.beginPath();g.arc(X-12,Y+4,r,-2.1,-2.1+q*2.9);g.stroke()}g.restore()});
      e.pose='strike';await anim(110,k=>{e.oy=z.ty-eF(e)[1]-46*(1-k)},EASE.i);baEin(z,z.tx,z.ty,'#ff9a50',['#ff8a40','#ffd060','#8a6a4a','#ffffff'],20,'#ffe0c0');ulRisse(z.tx,z.ty,1500,'#ff5a1a',13,140);for(let i=0;i<5;i++)ulBild(1100,k=>{g.save();g.globalAlpha=.9;ulFlamme(z.tx-36+i*18,z.ty+4-i%2*8,8,(30+i%2*16)*ulA(k,.15,.5),BA_FLAMME,i);g.restore()},i%2,i*40);await sleep(950);await baHeim(e,420)}},
  knochenbanner:{
    // Ein Heer von Gerippen marschiert durch die Reihen
    async 'Marsch der Toten'(e,z){
      const H_=Array.from({length:26},(_,i)=>[(i*8.5+rnd(0,16))%220,98+i*37%26*3.2,1+(i*37%26)*.02,rnd(0,6)]).sort((a,b)=>a[1]-b[1]),HB=Array.from({length:24},(_,i)=>i*15);
      ulBuehne(4400,['#04100c','#16382e','#5a8a6a'],['#2a3a2c','#060e0a'],(k,a)=>{ulMond(60,32,20,a,['#e0fff0','#a8d8c0','#7affc0']);baWolken('#0e2a20',a*.8,7,30);g.save();g.globalAlpha=a*.75;for(const x of HB)baGerippe((x*1.0+k*50)%360-20,UL_BODEN+3,1.05,now/110+x,'#6aa088');for(let i=0;i<5;i++){const x=(i*78+k*50)%360-20;g.fillStyle='#3a6a56';g.fillRect(x,UL_BODEN-36,1,38);g.fillRect(x+1,UL_BODEN-36,11+Math.sin(now/150+i)*2,9)}g.restore()});
      await baLaden(e,'#9ad8c0',1000);shake(7,2000*spdF());
      ulBild(2200,k=>{g.save();for(const[d,y,s,p]of H_){const x=-30-d+EASE.l(k)*(W+290);if(x<-30||x>W+30)continue;g.globalAlpha=.88;baGerippe(x,y-Math.abs(Math.sin(now/90+p))*3,s*1.25,now/70+p,'#c8f0dc')}g.restore()});
      await sleep(1150);for(const m of z.ziele){const[x,y]=pC(m);fxSlash(x,y,'#d8fff0',true);fxSlash(x-5,y+4,'#9ad8c0',true)}baEin(z,z.mx,z.my,'#9ad8c0',['#e8e0d0','#d8fff0','#9ad8c0'],16,'#d8fff0');await sleep(1350)}},
  kasimir:{
    // Eine brennende Sonne auf dem Boden, darüber ein Turm aus Flammen
    async 'Heiliges Feuer'(e,z){
      ulBuehne(4000,['#1c0a10','#5a1c18','#c06a28'],['#5a3428','#180c0a'],(k,a)=>{baDom(a,'#2a1218',['#c04020','#e09030','#a02a3a'],'#ffb050')});
      await baLaden(e,'#ffd060',1000);ulBannkreis(z.mx,z.my,92,'#ffb030',2700,8);ulRisse(z.mx,z.my,2600,'#ff8a20',12,96);await sleep(480);
      for(let i=0;i<14;i++){const w=i/14*Math.PI*2,X=z.mx+Math.cos(w)*66,Y=z.my+Math.sin(w)*30;ulBild(1900,k=>{g.save();g.globalAlpha=.92;ulFlamme(X,Y,10,(38+i%3*12)*ulA(k,.12,.3),BA_FLAMME,i);g.restore()},Math.sin(w)<.2,i*30)}
      await sleep(620);z.ziele.forEach((m,i)=>{const[x,y]=pF(m);ulBild(1250,k=>{g.save();g.globalAlpha=.86;ulFlamme(x,y+4,17,112*ulA(k,.1,.4),['#d04010','#ffb030','#fffbe0'],i*2);g.restore()});ulSaeule(x,y,13,'#ffe07a','#ff7a20',900,.55)});await sleep(110);
      baEin(z,z.mx,z.my,'#ffd060',['#ffffff','#ffe07a','#ff8a40'],17,'#fff0c0');await sleep(1300)}},
  dornmutter:{
    // Eine Flut schwarzer Dornen wälzt sich heran, rote Blüten öffnen sich
    async 'Dornenmeer'(e,z){
      const F=['#12080e','#4a2438','#8a4a60','#e0a0b0'];ulBuehne(4100,['#12060e','#4a1a30','#c05a6a'],['#3a1c28','#10080c'],(k,a)=>{ulMond(240,34,22,a,['#ffb0c0','#e07a90','#ff5a80']);g.save();g.globalAlpha=a;for(let i=0;i<22;i++)ulVieleck([[i*16-8,UL_BODEN+3],[i*16+Math.sin(now/600+i)*4,UL_BODEN-18-i*23%36],[i*16+6,UL_BODEN+3]],'#1c0a14');g.restore()});
      await baLaden(e,'#ff6a8a',1000);shake(8,1500*spdF());
      for(let r=0;r<7;r++)for(let i=0;i<3;i++)baRanke(158+r*22+i*5,98+i*30+r%2*9,42+r*6+rnd(0,16),rnd(.1,.7),8,F,1900-r*70,r*75+i*20,i===0);
      const BL=z.ziele.flatMap(m=>{const[x,y]=pF(m);return[[x-17,y-18],[x+16,y-34],[x+4,y+3]]});
      ulBild(1500,k=>{g.save();for(const[x,y]of BL){const r=7*EASE.o(ulK(k,.05,.35))*(1-ulK(k,.85,1));for(let i=0;i<5;i++){const w=i/5*7+.4;ulKreis(x+Math.cos(w)*r*.7,y+Math.sin(w)*r*.7,r*.6,'#e03a60',.95)}ulKreis(x,y,r*.45,'#ffe07a',1)}g.restore()},0,640);
      await sleep(820);baEin(z,z.mx,z.my,'#ff6a8a',['#4a2438','#ff6a8a','#ffc0d0','#2a1a10'],16,'#ffd0dc');await sleep(1300)}},
  benedikt:{
    // Zwölf Glockenschläge, zwölf Säulen aus Licht
    async 'Zwölftes Gebet'(e,z){
      ulBuehne(4700,['#3a2410','#a06a20','#ffe090'],['#a07a40','#3a2410'],(k,a)=>{baDom(a,'#6a4418',['#ffd060','#ff9a50','#fff0a0'],'#fff0b0');const s=Math.sin(now/170)*.35*ulA(k,.2,.2);g.save();g.globalAlpha=a;g.translate(176,-6);g.rotate(s);g.fillStyle='#4a2a08';g.fillRect(-2,0,4,14);ulVieleck([[-9,14],[9,14],[15,46],[22,54],[-22,54],[-15,46]],'#4a2a08');ulVieleck([[-8,15],[7,15],[13,46],[19,52],[-20,52],[-13,46]],'#e0a92c');ulVieleck([[-5,16],[-1,16],[-4,46],[-10,46]],'#fff0a0');ulKreis(-s*24,57,5,'#8a5a10',a);g.restore()});
      ulAura(e,'#ffe07a',1000);e.cast=1;await sleep(800);
      for(let i=0;i<11;i++){const X=180+i*47%134,Y=92+i*29%80;ulSaeule(X,Y,9+i*.6,'#ffe07a','#ffa030',620,.7);shake(3+i*.5,120);if(i%2===0)sfx('heal');await sleep(125-i*4)}
      await sleep(200);for(const m of z.ziele){const[x,y]=pF(m);ulSaeule(x,y,28,'#ffe890','#ff9a30',1200)}ulFedern('#fff4d0',36,1700);await sleep(130);
      baEin(z,z.mx,z.my,'#ffe07a',['#ffffff','#ffe07a','#ffb040'],18);await sleep(1300)}},
  ignacius:{
    // Kerze um Kerze erlischt, dann öffnen sich in der Finsternis die Augen
    async 'Ewige Nacht'(e,z){
      const KE=Array.from({length:12},(_,i)=>[14+i*27,UL_BODEN-7-i%3*9]),AU=Array.from({length:40},()=>[rnd(4,312),rnd(10,176),rnd(3,9),rnd(0,.5),rnd(0,6)]);
      ulBuehne(4600,['#05030a','#160c24','#30183a'],['#1c1226','#050308'],(k,a)=>{baDom(a*.9,'#0e0816',['#2a1438','#3a1428']);KE.forEach(([x,y],i)=>{g.globalAlpha=a;g.fillStyle='#d8d0c0';g.fillRect(x,y,4,UL_BODEN+2-y);if(k<.07+i*.018){ulKreis(x+2,y-4,13+Math.sin(now/70+i),'#ff9a40',a*.25);g.globalAlpha=a;ulVieleck([[x-1,y-1],[x+2,y-10-Math.sin(now/60+i)*2],[x+5,y-1]],'#ffb050');ulVieleck([[x+1,y-1],[x+2,y-6],[x+3,y-1]],'#fff6d0')}else{g.globalAlpha=a*.4;g.fillStyle='#a8a0b0';g.fillRect(x+2+Math.sin(now/200+i)*2,y-10,1,8)}})});
      e.cast=1;ulAura(e,'#d02040',1200);await sleep(1300);
      ulBild(2500,k=>{const f=ulA(k,.14,.18);g.save();g.globalAlpha=f*.9;ulVoll('#030108');for(const[x,y,s,d,p]of AU){const o=ulK(k,.12+d*.5,.2+d*.5)*(1-ulK(k,.8,.88))*(Math.sin(now/500+p)>.95?.1:1);if(o<=0)continue;g.globalAlpha=1;ulVieleck([[x-s,y],[x-s*.3,y-s*.5*o],[x+s*.4,y-s*.45*o],[x+s,y],[x+s*.3,y+s*.45*o],[x-s*.4,y+s*.4*o]],'#ff2a4a');g.fillStyle='#ffe0a0';g.fillRect(x-1,y-s*.35*o,2,s*.7*o)}g.restore()});
      await sleep(1250);for(let i=0;i<4;i++){ulSchnitt(z.mx-24+i*16,z.my-28,2.2,'#ff2a4a',6,520,i*28)}await sleep(130);
      baEin(z,z.mx,z.my,'#d02040',['#ff2a4a','#5a4a90','#1e1830','#ffffff'],17,'#ff8aa0');for(const m of z.ziele){const[x,y]=pF(m);baNacht(x,y,18,'#d02040',900)}await sleep(1300)}},
  wulfhart:{
    // Der Geist des Rudels stürmt mit ihm
    async 'Wolfsansturm'(e,z){
      ulBuehne(3700,['#0a0c14','#343a4c','#9aa0ac'],['#5a5a60','#14141a'],(k,a)=>{ulMond(150,34,24,a,['#ffffff','#c8ccd8','#c8d0ff']);baWolken('#1c202c',a*.9,8,20);ulBerge('#161a24',30,.7,a)});
      ulAura(e,'#e8ecf4',850);e.pose='wind';await baHin(e,46,z.ty,460);shake(6,1300*spdF());
      const R=Array.from({length:8},(_,i)=>[i*41%130,98+i*10,1.2+i*.07,rnd(0,6)]);
      ulBild(1100,k=>{for(const[d,y,s,p]of R){g.save();g.translate(-40-d+k*(W+250),y-Math.abs(Math.sin(k*17+p))*6);g.scale(-1,1);schattenWolf(0,0,k*46+p,s);g.restore()}});await sleep(430);
      ulBild(900,k=>{const q=EASE.i(ulK(k,0,.46)),x=-90+(z.tx+62)*q;g.save();g.translate(x,0);g.scale(-1,1);ulWolfskopf(0,z.ty-30,1.35,.5*(1-ulK(k,.42,.5)),k<.55?Math.min(.92,k*8):.92*(1-ulK(k,.55,1)));g.restore()});
      await sleep(270);e.run=1;e.pose='strike';await baHin(e,z.tx-22,z.ty,170,EASE.i);e.run=0;
      baEin(z,z.tx,z.ty,'#e8ecf4',['#ffffff','#c8ccd8','#8a6a4a','#ff6a5a'],20);for(const d of[-13,0,13])ulSchnitt(z.tx+d,z.ty-18,2.15,'#c8d0ff',5,560);ulRisse(z.tx,z.ty,1200,'#c8d0ff',10,100);await sleep(950);await baHeim(e,420)}},
  magnus:{
    // Sein Schwert wird zu einer Klinge aus Sonnenlicht, die bis an die Wolken reicht
    async 'Feldherrnhieb'(e,z){
      ulBuehne(4000,['#2a0a10','#9a2418','#ffc050'],['#7a3a20','#240c0c'],(k,a)=>{ulSonne(118,58,24+ulK(k,0,.4)*8,a);ulBerge('#3a0e10',18,1.3,a);for(const x of[18,52,196,232,286])ulBanner(x,UL_BODEN+3,46,x,a)});
      ulAura(e,'#ffe07a',1500);e.pose='wind';await sleep(500);const[x,y]=ulPC(e);
      ulBild(1900,k=>{const l=60+EASE.o(ulK(k,0,.4))*170,q=EASE.i(ulK(k,.5,.6)),zw=Math.atan2(z.ty-14-(y-22),z.tx-x-10),w=-Math.PI/2-.15+(zw+Math.PI/2+.15)*q,a=1-ulK(k,.72,1),ox=e.ox||0;g.save();g.globalCompositeOperation='lighter';g.translate(x+10+ox,y-22);g.rotate(w);for(const[f,c,al]of[[2.6,'#ff7a10',.3],[1.7,'#ffb030',.6],[1,'#ffe890',1],[.45,'#ffffff',1]]){const b=7*f;g.globalAlpha=a*al;ulVieleck([[0,-b*.6],[l*.9,-b],[l*1.05,0],[l*.9,b],[0,b*.6]],c)}
        if(q>0&&q<1){g.globalAlpha=.4;g.fillStyle='#ffb030';g.beginPath();g.moveTo(0,0);g.arc(0,0,l,-1.2*q,0);g.fill()}g.restore()});
      shake(5,900*spdF());await sleep(960);e.pose='strike';await sleep(190);
      baEin(z,z.tx,z.ty,'#ffe07a',['#ffffff','#ffe07a','#ffb040','#8a1a2a'],22);const w=Math.atan2(z.ty-14-(y-22),z.tx-x-10);ulSpalt(z.tx,z.ty-14,w,8,850,'#ffb030');ulRisse(z.tx,z.ty,1500,'#ff9a20',14,150);await sleep(1300)}},
  aurelian:{
    // Die Sonne im Domfenster wird schwarz, Säulen aus Nacht fallen auf die Gruppe
    async 'Schwarzes Urteil'(e,z){
      ulBuehne(4700,['#050208','#200c26','#6a1428'],['#24122a','#060308'],(k,a)=>{baDom(a,'#0e0714',['#5a1424','#3a1a4a','#7a1c20'],'#d02040');const q=ulK(k,.05,.35);baSchwarzmond(132,40,12+EASE.o(q)*22,a,'#d02040','#ffd0a0');for(let i=0;i<9;i++){const x=8+i*38;g.globalAlpha=a;g.fillStyle='#c8c0c8';g.fillRect(x,UL_BODEN-13,4,15);ulVieleck([[x-1,UL_BODEN-14],[x+2,UL_BODEN-27-Math.sin(now/70+i)*3],[x+5,UL_BODEN-14]],'#d02040');ulVieleck([[x,UL_BODEN-14],[x+2,UL_BODEN-22],[x+4,UL_BODEN-14]],'#08040c')}});
      ulBild(4000,k=>{const[x,y]=ulPC(e);ulFluegel(x,y-16,96,EASE.o(ulK(k,.05,.3)),'#a01838',ulA(k,.1,.2))},1,200);
      await baLaden(e,'#ff3a5a',1450);shake(6,1400*spdF());
      const SP=Array.from({length:20},(_,i)=>[180+i*6.8+rnd(-4,4),92+i*47%83]).sort(()=>Math.random()-.5);SP.forEach(([x,y],i)=>ulBild(1300-i*20,k=>{const q=Math.min(1,k/.14),D=(1-q)*190;g.save();g.globalAlpha=ulA(k,.02,.2);for(const[b,c]of[[4.4,'#ff3a5a'],[2.8,'#0a0414']])ulVieleck([[x,y-D+1],[x-b,y-D-14],[x-b*.5,y-D-52],[x+b*.5,y-D-52],[x+b,y-D-14]],c);g.restore()},0,i*38));
      await sleep(960);for(const m of z.ziele){const[x,y]=pF(m);baNacht(x,y,34,'#ff2a4a',1300)}ulRisse(z.mx,z.my,1500,'#ff2a4a',13,130);await sleep(170);
      baEin(z,z.mx,z.my,'#ff3a5a',['#0a0414','#ff3a5a','#5a4a90','#ffe07a'],20,'#ff9aa8');await sleep(1350)}},
  mondlose:{
    // Ein schwarzer Mond senkt sich herab, saugt alles Licht ein und zerspringt
    async 'Schwarzer Mond'(e,z){
      const L=Array.from({length:110},()=>[rnd(0,7),rnd(60,230),rnd(0,.6),pick(['#e8e0ff','#a890ff','#ffffff'])]);
      ulBuehne(5000,['#020106','#120a2c','#3a2a6a'],['#1a1434','#040208'],(k,a)=>{ulSternhimmel(a*(1-ulK(k,.15,.5)));ulBerge('#0a0618',34,2.9,a)});
      const wo=k=>[z.mx-26,-50+EASE.io(ulK(k,0,.75))*(z.my-6)],gr=k=>22+EASE.io(ulK(k,0,.8))*26;
      e.cast=1;ulAura(e,'#c8b8ff',1300);await sleep(700);
      ulBild(2300,k=>{const[x,y]=wo(k),r=gr(k)*(1-EASE.i(ulK(k,.9,1))*.9);g.save();for(const[w,R,d,c]of L){const q=(k*1.5-d*.7)%1;if(q<=0||k>.92)continue;const s=R*(1-q*q)+r*.6,v=w+q*2.6;g.globalAlpha=q;g.fillStyle=c;g.fillRect(x+Math.cos(v)*s,y+Math.sin(v)*s*.8,2,2)}baSchwarzmond(x,y,r,Math.min(1,k*5),'#6a4ac8','#e8e0ff');g.restore()});
      ulBild(2300,k=>{g.save();g.globalAlpha=ulK(k,0,.8)*.42*(1-ulK(k,.94,1));ulVoll('#020008');g.restore()},1);
      shake(7,2200*spdF());await sleep(2230);const X=z.mx-26,Y=z.my-46;
      for(let i=0;i<3;i++)ulBild(900,k=>{g.save();g.globalAlpha=(1-k)*.9;g.strokeStyle=i%2?'#ffffff':'#a890ff';g.lineWidth=9*(1-k)+1;g.beginPath();g.arc(X,Y,6+EASE.o(k)*250,0,7);g.stroke();g.restore()},0,i*110);
      baEin(z,z.mx,z.my,'#a890ff',['#0a0414','#a890ff','#e8e0ff','#ffffff'],23,'#e8e0ff');for(const m of z.ziele){const[x,y]=pF(m);baNacht(x,y,22,'#a890ff',1000)}ulRisse(z.mx,z.my,1500,'#a890ff',14,150);await sleep(1500)}}
};
