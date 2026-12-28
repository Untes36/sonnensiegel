// Sunseal · Vharn, der Urdrache: das Aussehen seines Feuers als gerufener Wächter und als Gegner
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach aelis.js, vor waechter.js).
// Hier steckt nur das Aussehen. Stärke und Wirkungen stehen in js/waechterkampf.js (WA, WA_ENDE) und js/faehigkeiten.js (FAEH).

/* ---------- Das Maul ---------- */
// Lage des offenen Rachens in Malkoordinaten (js/waechterbilder.js), je Haltung samt Ruck des Kopfes. Wer den Kopf dort verschiebt, muss es hier auch tun
const VH_MAUL={strike:[85,6],cast:[78,-8],hurt:[79,2],idle:[83,-3]};
// Punkt im Kampfbild, der jeder Bewegung folgt: Haltung, Übergang, Biegung (js/bewegung.js), Sprung, Größe, Blickrichtung
function vhMaul(u){
  const l=u.bwL||{},P=p=>VH_MAUL[p]||VH_MAUL.idle,z=l.zw||{};let q=P(l.pose||u.pose||(u.cast?'cast':'idle'));if(z.v)q=bwMix(P(z.v),q,z.k);
  const b=bwBiege(z,40,60,1);if(b)q=b(...q);const x=q[0]-28,y=q[1]-29;
  return u.wm?[233+(u.ox||0)+(u.kx||0)+24-x,112+(u.oy||0)+y]:[u.x+(u.ox||0)+(u.kx||0)+(u.back?24-x:x)*u.s,u.y+(u.oy||0)+y*u.s];
}

/* ---------- Bausteine ---------- */
// Er holt Luft: Glut strömt von überall in seinen Rachen, darin wird es immer heller
function vhLuft(u,ms){const P=tkRnd(64,()=>[rnd(0,7),rnd(50,150),rnd(0,.62),rnd(.8,1.8)]);
  tkBild(ms,k=>{const[x,y]=vhMaul(u),h=EASE.i(ulK(k,.05,.95));for(const[w,r,d,b]of P){const q=ulK(k,d,d+.36);if(q<=0||q>=1)continue;const R=r*(1-q*q),W_=w+q*1.4,c=Math.cos(W_),s=Math.sin(W_)*.75;
    g.globalAlpha=Math.min(1,q*1.6);g.strokeStyle=q>.6?'#ffe9a0':'#ff7a20';g.lineWidth=b;g.beginPath();g.moveTo(x+c*R,y+s*R);g.lineTo(x+c*(R+5+q*13),y+s*(R+5+q*13));g.stroke()}
    tkSchein(x,y,10+h*30,'#ff8a20',h*.9);tkSchein(x,y,4+h*9,'#fff0b0',h)},{hell:1})}
// Der Feuerstrom: tritt eng und weißglühend aus dem Rachen, wird breiter und röter, zuletzt Rauch.
// ziel(k) gibt den Punkt, auf den er im Augenblick k zielt; jeder Schwall behält die Richtung, in der er ausgestoßen wurde
function vhAtem(u,ziel,ms,{weit=1,weiter=1.3}={}){
  const T=.3,P=tkRnd(170,i=>[i/170*(1-T),rnd(-1,1),rnd(.75,1.25),Math.random()*4|0,rnd(0,6),i%7===0]).reverse();
  const ort=(p,s,q,v,Z)=>{const[x,y]=vhMaul(u),dx=(Z[0]-x)*weiter,dy=(Z[1]-y)*weiter,l=Math.hypot(dx,dy)||1,e=v*(1.35*q-.35*q*q),b=s*weit*(q*20+q*q*32);return[x+dx*e-dy/l*b,y+dy*e+dx/l*b-(q>.6?(q-.6)**2*70:0),l]};
  tkBild(ms,k=>{kfTakt();
    for(const hell of[0,1]){g.globalCompositeOperation=hell?'lighter':'source-over';
      P.forEach(([d,s,v,n,w,rauch],i)=>{const q=(k-d)/T;if(q<=0||q>=1||!kfDa(i))return;if(rauch&&hell)return;
        const[x,y]=ort(0,s,q,.8+v*.2,ziel(d)),r=(2.4+q*30*weit)*v,f=Math.min(3.99,q*4.4),j=f|0;
        if(rauch){if(q>.45)kfMal(n,KF_RAUCH[0],x,y-6,r*1.1,w+q*2,(q-.45)*1.3*(1-q)*2);return}
        kfMal(n,hell?KF_GLUT[j]:['#ff9a20','#f0600e','#c8340a','#7a1a08'][j],x,y,hell?r*.72:r,w+q*3,(hell?.62:.8)*(1-q**4))})}
    // weißglühender Kern, dicht am Rachen am schmalsten
    const a=ulA(k,.05,.28),Z=ziel(Math.max(0,k-.04)),[x,y]=vhMaul(u),dx=Z[0]-x,dy=Z[1]-y,l=Math.hypot(dx,dy)||1,L=Math.min(1,k*7),nx=-dy/l,ny=dx/l;
    for(const[f,c,al,m]of[[1,'#ff7a18',.35,.8],[.62,'#ffc850',.6,.62],[.3,'#fffbe8',.95,.46]]){const e=L*m*(.94+.06*Math.sin(now/24)),b=11*f*weit*(.9+.1*Math.sin(now/17)),h=1.5+f;g.globalAlpha=a*al;ulVieleck([[x+nx*h,y+ny*h],[x+dx*e*.7+nx*b,y+dy*e*.7+ny*b],[x+dx*e,y+dy*e],[x+dx*e*.7-nx*b,y+dy*e*.7-ny*b],[x-nx*h,y-ny*h]],c)}
    tkSchein(x,y,15*weit,'#ffb040',a*.75);
  });
  kfLicht(...ziel(.5),90*weit,'#ff7a20',ms,.9,.2);
}
// Feuersturm am Horizont: rollende Glutwolken, darüber fliegende Funken. a Deckkraft, h Höhe von 0 bis 1
const VH_WOLKE=tkRnd(22,i=>[i*21-70+rnd(-8,8),rnd(0,1),rnd(26,48),i%4,rnd(-1,1)]);
function vhHorizont(a,h){if(a<=0||h<=0)return;g.save();for(const[x,t,r,n,d]of VH_WOLKE){if(!kfDa(Math.round(x)))continue;const y=UL_BODEN+16-h*(18+t*46)+Math.sin(now/260+t*9)*3;g.globalCompositeOperation='source-over';kfMal(n,t>.6?'#5a1208':'#b82e08',x+Math.sin(now/700+t*7)*6,y,r*(.6+h*.5),now/900*d,a*.85);g.globalCompositeOperation='lighter';kfMal(n,t>.6?'#e0420e':'#ff9426',x,y+8,r*.7*h,-now/700*d,a*.6)}g.restore();g.globalAlpha=a}
const VH_FUNKEN=tkRnd(70,()=>[rnd(-90,410),rnd(0,1),rnd(.6,1.5),rnd(0,7)]);
function vhGlut(ms,st=1){tkBild(ms,k=>{const a=ulA(k,.12,.3)*st;VH_FUNKEN.forEach(([x,d,v,p],i)=>{if(!kfDa(i))return;const q=(k*2.2*v+d)%1;g.globalAlpha=a*Math.sin(q*Math.PI);g.fillStyle=i%3?'#ff8a28':'#ffe08a';const s=i%5?1.4:2.4;g.fillRect(x+Math.sin(q*6+p)*13,186-q*200,s,s)})},{hell:1})}
const VH_FEUER=['#ffe9a0','#ffb030','#f0600e','#a82808','#3a140c'];
// Einschlag: Feuerball, Rauchpilz, Druckwelle, brennender Boden. Erst nach hit() aufrufen
function vhKnall(x,y,st=1){
  tkBild(300,k=>{ulKreis(x,y-16,(26+k*120)*st,'#fff8dc',(1-k)**1.5);},{hell:1});
  kfWelle(x,y-14,190*st,720,.15);kfStrahlen(x,y-16,190*st,'#ffb040',900,15);kfLicht(x,y,190*st,'#ff7a1a',2100,1);
  // Rauchpilz: Stiel und Hut
  kfBallen(2300,tkRnd(22,i=>{const hut=i>9;return{x:x+rnd(-14,14)*st,y:y-6,vx:hut?rnd(-150,150)*st:rnd(-22,22),vy:hut?rnd(-250,-170)*st:rnd(-190,-40)*st,b:2,h:10,r0:9*st,r1:rnd(24,40)*st,d:rnd(80,360),l:rnd(1300,1900),F:KF_RAUCH,a:.8}}));
  kfBallen(1700,tkRnd(26,i=>{const w=i*2.4,v=rnd(20,120)*st;return{x,y:y-18,vx:Math.cos(w)*v,vy:Math.sin(w)*v*.8-26,b:2.6,h:16,r0:16*st,r1:rnd(26,40)*st,d:rnd(0,120),l:rnd(1000,1650),F:VH_FEUER,a:.95}}));
  kfBallen(1500,tkRnd(38,i=>{const w=rnd(0,7),v=rnd(30,250)*st,hut=i%3===0;return{x,y:y-10,vx:hut?rnd(-120,120)*st:Math.cos(w)*v,vy:hut?rnd(-240,-150)*st:-Math.abs(Math.sin(w)*v*.6)-10,b:2.8,h:30,r0:12*st,r1:rnd(20,38)*st,d:rnd(0,160),l:rnd(650,1300),F:i%2?KF_GLUT:VH_FEUER,a:i%2?.5:.9}}).sort((a,b)=>b.d-a.d));
  kfStaub(x,y+4,20,330*st,['#ffb040','#c84010','#4a1a10','#2a1410'],24*st,1300);
  kfFunken(x,y-14,60,['#ffb040','#ff7a20','#fff0b0'],{v0:110,v1:430*st,l1:1300,br:1.7});
  tkRing(x,y,250*st,'#ffb040',900,.32,13);tkRing(x,y,210*st,'#ff5a18',1100,.32,8,140);
  ulRisse(x,y,2600,'#ff6a14',17,200*st);ulTruemmer(x,y-4,44,['#2a120c','#ff8a30','#ffd060','#5a2a18'],1.2*st);
}
// Neue Gestalt ohne Ruck im Übergang; '' gibt ihm die gewohnte zurück
const vhGestalt=(u,zg)=>{u.lkX=zg?{zg}:null;u.bwS=u.bwL=null;u.bwW=0};

/* ---------- Als gerufener Wächter ---------- */
WA_KUNST.feueratem=async function(u,t,ts){
  const[mx,my]=ulMitte(ts),P=ts.map(eF).sort((a,b)=>b[1]-a[1]),A=P[0],E=P[P.length-1];tkGrund('#240602',.6,2500);
  u.cast=1;vhLuft(u,560);ulAura(u,'#ff8a40',560);await sleep(520);u.cast=0;u.pose='strike';await sleep(110);baGrollen();shake(8,1200*spdF());
  vhAtem(u,k=>[A[0]+(E[0]-A[0])*k,A[1]+(E[1]-A[1])*k-16],1350,{weit:1.05});await sleep(560);
  for(const e of ts){const[x,y]=eF(e);tkFeuer(x,y,20,50,1000);waSchaden(u,e,1.18,{mag:1,el:'feuer'});await sleep(70)}
  vhGlut(1100,.8);await sleep(700)};
// So brannte die Welt, bevor es Namen gab: Vharn wird, was er am Anfang war, und atmet den Himmel in Brand
WA_ULT.vharn=async function(q){
  const u=q.u,{mx,my,P,r}=q,hoch=(h,ms)=>{const y0=u.oy||0;return anim(ms,k=>{u.oy=y0+(h-y0)*k},EASE.io)};
  // k: 0 bis .3 Nacht, dann fängt der Horizont Feuer, ab .52 steht der ganze Himmel in Flammen
  ulBuehne(7600,['#030001','#1c0403','#5a1206'],['#34100a','#0c0201'],(k,a)=>{const m=ulK(k,.24,.52);
    if(m>0){g.globalAlpha=a*m;const v=g.createLinearGradient(0,-20,0,UL_BODEN);for(const[s,c]of[[0,'#2a0402'],[.45,'#a01e06'],[.8,'#ff7a18'],[1,'#ffd870']])v.addColorStop(s,c);g.fillStyle=v;g.fillRect(-96,-60,W+192,UL_BODEN+60)}
    vhHorizont(a,m);ulBerge('#1c0503',46,.9,a);ulBerge('#0a0101',24,2.1,a)});
  tkBild(6200,k=>{const a=ulA(k,.25,.2);g.translate(160,150);g.scale(1,.3);tkSchein(0,0,230,'#ff5a10',a*(.55+.1*Math.sin(now/70)))},{hell:1,hinten:1,warten:1300});
  vhGlut(7000);
  try{
    // Der Atemzug
    u.cast=1;kaAuf(u,1.4,900);vhLuft(u,1500);ulAura(u,'#ff8a40',1500);shake(3,1300*spdF());await sleep(1240);
    // Er zeigt seine erste Gestalt
    const[cx,cy]=ulPC(u);ulBlitz(420,'#ffe0a0',.9);vhGestalt(u,'urdrache3');baGrollen();sfx('lvl');kfWelle(cx,cy,130,560,.12);tkRing(cx,cy-6,120,'#ffb040',620,1,7);kfFunken(cx,cy,40,['#ffb040','#ffe08a','#ff6a18'],{v1:300});ulRisse(cx,pF(u)[1],5200,'#ff6a14',13,150);
    tkBild(4300,k=>{const[x,y]=ulPC(u);ulFluegel(x-r*8,y-20,150,EASE.o(ulK(k,0,.14))*(.94+.06*Math.sin(now/130)),'#ff6a18',ulA(k,.08,.2)*.75)},{hinten:1});
    shake(7,900*spdF());hoch(-13,520);await sleep(640);
    // Der Himmel antwortet: Brocken aus Glut
    kaWeit(650);for(let i=0;i<20;i++){const p=P[i%P.length];baMeteor(p[0]+rnd(-62,62),p[1]+rnd(-12,12),['#c02a10','#ff8a30','#fff0b0'],rnd(5,13),i*95,560)}
    vhLuft(u,520);await sleep(480);
    // Der Atem fegt über alle hinweg und wieder zurück
    u.cast=0;u.pose='strike';await sleep(120);baGrollen();shake(11,1900*spdF());
    const xs=P.map(p=>p[0]),li=Math.min(...xs)-14,re=Math.max(...xs)+14;
    vhAtem(u,k=>{const s=.5+.5*Math.cos(k*Math.PI*2);return[li+(re-li)*(r<0?s:1-s),my-12-s*8]},2000,{weit:1.6,weiter:1.4});
    await sleep(420);for(const[x,y]of P)tkFeuer(x,y+4,24,64,2700);await sleep(1060);
    // Alles wird still und weiß, dann bricht die Welt auf
    tkBild(420,k=>{const R=70*(1-EASE.i(k))+4;tkSchein(mx,my-16,R*1.8,'#ffb040',.9);ulKreis(mx,my-16,6+k*13,'#ffffff',1);g.globalAlpha=k;g.strokeStyle='#fff0b0';g.lineWidth=2.5;g.beginPath();g.arc(mx,my-16,R,0,7);g.stroke()},{hell:1});await sleep(400);
    // der Himmel wird davor dunkel, damit der Feuerball leuchtet
    ulBlitz(620,'#fff4d0',1);q.hit();tkGrund('#140200',.72,2500);for(const[x,y]of P)ulSaeule(x,y,26,'#ffc050','#ff3a08',760,.9);vhKnall(mx,my,1.5);ulWucht(mx,my-16,24,1500,.26);
    await sleep(1500);hoch(0,500);await sleep(620);u.pose=null;ulBlitz(300,'#ff9a40',.35);
  }finally{vhGestalt(u,'')}
  await sleep(320)};

/* ---------- Als Gegner ---------- */
Object.assign(BA_BILD.urdrache,{
  // Ein Meer aus Flammen bricht aus seinem Rachen
  async 'Feueratem'(e,z){
    ulBuehne(4900,['#100303','#5a100a','#ff6a1a'],['#5a2010','#1a0604'],(k,a)=>{vhHorizont(a,ulK(k,.28,.6));ulBerge('#2a0a08',58,.9,a);ulBerge('#140504',26,2.1,a)});vhGlut(4700);
    vhLuft(e,1150);await baLaden(e,'#ff8a40',1200);e.cast=0;e.pose='strike';await sleep(110);shake(10,1800*spdF());baGrollen();
    // von vorn nach hinten durch die ganze Gruppe
    const L=z.ziele.map(m=>pF(m)),A=L[0],E=L[L.length-1];vhAtem(e,k=>{const s=.5-.5*Math.cos(Math.min(1,k*1.3)*Math.PI);return[A[0]+(E[0]-A[0])*s,A[1]+(E[1]-A[1])*s-16]},1900,{weit:1.35});
    await sleep(560);for(let i=0;i<9;i++){const X=192+i*15;ulBild(1600,k=>{g.save();g.globalAlpha=.92;ulFlamme(X,104+i*31%66,15,(62+i%3*20)*ulA(k,.12,.4),BA_FLAMME,i*2);g.restore()},i%2,i*28)}
    await sleep(480);ulBlitz(460,'#ffe8b0');z.hit();vhKnall(z.mx,z.my,.85);ulWucht(z.mx,z.my-16,20,1000);await sleep(1500)},
  // Weiße Glut sammelt sich vor seinem Rachen, dann ein einziger Strahl
  async 'Urfeuer'(e,z){
    ulBuehne(4500,['#000000','#2a0404','#a01c08'],['#3a0c06','#0a0202'],(k,a)=>{const q=ulK(k,.05,.4),[x,y]=vhMaul(e);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const w=i/14*7+now/2400;g.globalAlpha=a*q*.2;ulVieleck([[x,y],[x+Math.cos(w)*320,y+Math.sin(w)*320],[x+Math.cos(w+.14)*320,y+Math.sin(w+.14)*320]],'#ff6a20')}g.restore();vhHorizont(a*.8,ulK(k,.36,.6)*.7);ulBerge('#0c0202',40,.9,a)});vhGlut(4300);
    e.cast=1;ulAura(e,'#ffb040',1500);vhLuft(e,1450);let los=0;
    // Die Kugel hängt vor dem Maul und wächst nach vorn, damit das Gesicht frei bleibt
    ulBild(1650,k=>{const q=EASE.i(ulK(k,.05,.9)),r=2+q*11,[x,y]=vhMaul(e);if(los&&now-los>140)return;g.save();g.globalCompositeOperation='lighter';for(const[f,c,a]of[[2.2,'#ff4a10',.3],[1.5,'#ff9a30',.5],[1,'#ffffff',1]])ulKreis(x+r+2,y,r*f+Math.sin(now/35),c,a*Math.min(1,k*6));g.restore()});
    shake(6,1500*spdF());await sleep(1480);e.cast=0;e.pose='strike';await sleep(110);los=now;
    tkBild(1150,k=>{const[x,y]=vhMaul(e),b=24*(k<.08?k/.08:1-ulK(k,.55,1))*(1+.12*Math.sin(now/22)),dx=z.tx-x,dy=z.ty-14-y,l=Math.hypot(dx,dy),c=dx/l,s=dy/l,L=420;
      // eng am Rachen, dann voll: So kommt der Strahl sichtbar aus dem Maul
      for(const[f,F,a]of[[1.7,'#ff3a08',.3],[1.15,'#ff9a30',.6],[.7,'#ffe890',.9],[.4,'#ffffff',1]]){const w=b*f,m=Math.min(w,1.5+f*2.5);g.globalAlpha=a;ulVieleck([[x-s*m,y+c*m],[x+c*30-s*w*.7,y+s*30+c*w*.7],[x+c*62-s*w,y+s*62+c*w],[x+c*L-s*w,y+s*L+c*w],[x+c*L+s*w,y+s*L-c*w],[x+c*62+s*w,y+s*62-c*w],[x+c*30+s*w*.7,y+s*30-c*w*.7],[x+s*m,y-c*m]],F)}
      tkSchein(x,y,18,'#ffd060',ulA(k,.05,.3))},{hell:1});
    await sleep(110);ulSaeule(z.tx,z.ty,30,'#ffb040','#ff4a10',1100,1);ulBlitz(620,'#fff0c0');z.hit();vhKnall(z.tx,z.ty,.8);ulWucht(z.tx,z.ty-16,22,1100,.24);await sleep(1600)}
});
