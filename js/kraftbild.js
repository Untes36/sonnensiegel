// Sunseal · Kraftbild: Bausteine für wuchtige Techniken (Feuer, Rauch, Eis, Fels, Sturm, Geisterwölfe) und sechs Techniken daraus
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach haselstory.js, vor kraftkunst.js).
// Ersetzt nur Einträge in TK (techniken.js) und SE_TK (sense.js). Schaden und Wirkung stehen weiter dort, wo sie waren.

/* ---------- Sparmodus ---------- */
// Kommt das Gerät nicht nach, zeichnen die Schwärme weniger Teilchen: 1 alle, .6 und .35 entsprechend weniger
const KF={z:16,q:1,w:-1e9};
function kfTakt(){KF.z+=(Math.min(60,FDT||16)-KF.z)*.012;KF.q=KF.z<23?1:KF.z<32?.6:.35}
const kfDa=i=>KF.q===1||i*.618%1<KF.q;
// Größe der Bilder an einem Gegner; bei Riesen gedeckelt
const kfS=t=>Math.min(1.9,.72+t.s*.32);

/* ---------- Bausteine ---------- */
// Ausgefranste Wolkenballen, einmal gerechnet und danach je Farbe eingefärbt
const KF_BALL=[],KF_FARBE=new Map();
function kfBallBauen(v){const n=64,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),I=x.createImageData(n,n),R=[];
  let s=v*7919+17;const z=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<4;i++){const m=4<<i;R.push([m,tkRnd((m+1)*(m+1),z)])}
  const weich=t=>t*t*(3-2*t),rausch=(m,F,a,b)=>{const X=a*m,Y=b*m,i=X|0,j=Y|0,u=weich(X-i),w=weich(Y-j),k=j*(m+1)+i;return(F[k]*(1-u)+F[k+1]*u)*(1-w)+(F[k+m+1]*(1-u)+F[k+m+2]*u)*w};
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=i/n,b=j/n,d=Math.hypot(a-.5,b-.5)*2;let q=0,g_=.5;for(const[m,F]of R){q+=rausch(m,F,a,b)*g_;g_*=.5}const al=Math.max(0,Math.min(1,(1-d)*1.7+(q-.5)*1.9-.12))*Math.min(1,(1-d)*4);I.data.set([255,255,255,Math.max(0,al)*255],(j*n+i)*4)}
  x.putImageData(I,0,0);return c}
function kfBall(v,col){const k=v+col;let c=KF_FARBE.get(k);if(c)return c;if(!KF_BALL[v])KF_BALL[v]=kfBallBauen(v);c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(KF_BALL[v],0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,64,64);KF_FARBE.set(k,c);return c}
function kfMal(v,col,x,y,r,w,a){if(a<=.01||r<.5)return;g.save();g.imageSmoothingEnabled=true;g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(w);g.drawImage(kfBall(v,col),-r,-r,r*2,r*2);g.restore()}
// Schwarm aus Ballen. P: {x,y,vx,vy,b Bremse,h Auftrieb,r0,r1,d Start ms,l Dauer ms,F Farben über die Zeit,a}
function kfBallen(ms,P,o){for(const p of P){p.v=Math.random()*4|0;p.w=rnd(0,6);p.dw=rnd(-1.4,1.4)}
  tkBild(ms,k=>{kfTakt();const T=k*ms;let n=0;for(const p of P){if(!kfDa(n++))continue;const t=T-(p.d||0);if(t<0||t>p.l)continue;const q=t/p.l,s=t/1000,b=p.b||3,z=(1-Math.exp(-b*s))/b,x=p.x+p.vx*z,y=p.y+p.vy*z-(p.h||0)*s*s,r=p.r0+(p.r1-p.r0)*EASE.o(q),i=q*(p.F.length-1),j=Math.min(p.F.length-2,i|0),f=i-j,a=(p.a||1)*Math.min(1,q*9)*(1-ulK(q,.55,1));
    kfMal(p.v,p.F[j],x,y,r,p.w+p.dw*s*2,a*(1-f*.6));kfMal(p.v,p.F[j+1],x,y,r,p.w+p.dw*s*2,a*f)}},o)}
// Funken als Leuchtstriche, die im Bogen fliegen
function kfFunken(x,y,n,F,{v0=80,v1=260,w=-Math.PI/2,st=Math.PI,g_=260,l0=380,l1=900,br=1.3,b=2.2}={}){const P=tkRnd(n,()=>{const a=w+rnd(-st,st),v=rnd(v0,v1);return[Math.cos(a)*v,Math.sin(a)*v,rnd(l0,l1),pick(F),rnd(.6,1.2)*br]});
  tkBild(l1,k=>{g.lineCap='round';const T=k*l1;let n=0;for(const[vx,vy,l,c,d]of P){if(!kfDa(n++)||T>l)continue;const O=t=>{t=Math.max(0,t)/1000;const z=(1-Math.exp(-b*t))/b;return[x+vx*z,y+vy*z+g_*t*t*.5]},A=O(T),E=O(T-46),q=T/l;for(const[f,cc,al]of[[3,c,.28],[1,c,1],[.5,'#ffffff',.9]]){g.globalAlpha=(1-q*q)*al;g.strokeStyle=cc;g.lineWidth=d*f*(1-q*.5);g.beginPath();g.moveTo(...E);g.lineTo(...A);g.stroke()}}},{hell:1})}
// Druckwelle, die das Bild dahinter wie durch heiße Luft verzerrt
const KF_SC=document.createElement('canvas');
function kfWelle(x,y,R,ms=460,st=.09,flach=1,warten=0){if(now-KF.w<90&&!warten)return;KF.w=now;tkBild(ms,k=>{if(KF.q<1)return;const q=EASE.o(k),M=g.getTransform(),r=R*q,b=Math.max(3,R*.26*(1-k*.6)),px=x*M.a+M.e,py=y*M.d+M.f,s=M.a,q0=Math.max(1,Math.floor(px-(r+b)*s*1.1)),q1=Math.max(1,Math.floor(py-(r+b)*s*flach*1.1)),w=Math.min(cv.width,Math.ceil(px+(r+b)*s*1.1))-q0,h=Math.min(cv.height,Math.ceil(py+(r+b)*s*flach*1.1))-q1;if(w<4||h<4)return;
  if(KF_SC.width<w)KF_SC.width=w;if(KF_SC.height<h)KF_SC.height=h;const c=KF_SC.getContext('2d');c.globalCompositeOperation='copy';c.drawImage(cv,q0,q1,w,h,0,0,w,h);g.setTransform(1,0,0,1,0,0);
  for(let i=0;i<3;i++){const a=r-b+i*b*.7,e=a+b*.7;if(e<=0)continue;const z=1+st*[.5,1,.5][i]*(1-k);g.save();g.beginPath();g.ellipse(px,py,e*s,e*s*flach,0,0,Math.PI*2);g.closePath();if(a>0){g.moveTo(px+a*s,py);g.ellipse(px,py,a*s,a*s*flach,0,Math.PI*2,0,true);g.closePath()}g.clip();g.translate(px,py);g.scale(z,z);g.translate(-px,-py);g.drawImage(KF_SC,0,0,w,h,q0,q1,w,h);g.restore()}},{warten})}
// Schein, der den Boden und alle Figuren in der Nähe mit beleuchtet
function kfLicht(x,y,r,col,ms=600,st=.8,ein=.06){tkBild(ms,k=>{const a=ulA(k,ein,.8)*st*(.9+.1*Math.sin(now/30));g.translate(x,y);g.scale(1,.36);tkSchein(0,0,r*1.5,col,a)},{hell:1,hinten:1});tkBild(ms,k=>tkSchein(x,y-r*.2,r,col,ulA(k,ein,.8)*st*.38),{hell:1})}
// Lichtstrahlen, die aus einem Punkt brechen
function kfStrahlen(x,y,r,col,ms=700,n=11){n=Math.max(5,Math.round((n||10)*KF.q));const L=tkRnd(n,i=>[i/n*6.283+rnd(-.25,.25),rnd(.6,1.15),rnd(.025,.085),rnd(-.45,.45)]);tkBild(ms,k=>{const q=EASE.o(Math.min(1,k*3));for(const[w,l,b,d]of L){const W_=w+d*k,R=r*l*q;if(R<4)continue;const v=g.createRadialGradient(x,y,1,x,y,R);v.addColorStop(0,'#ffffff');v.addColorStop(.3,col+'cc');v.addColorStop(1,col+'00');for(const[f,al]of[[1.9,.35],[1,.75]]){g.globalAlpha=(1-k)**1.4*al;ulVieleck([[x,y],[x+Math.cos(W_-b*f)*R,y+Math.sin(W_-b*f)*R],[x+Math.cos(W_+b*f)*R,y+Math.sin(W_+b*f)*R]],v)}}},{hell:1})}
// Staub, der flach über den Boden nach außen rollt
const kfStaub=(x,y,n,v,F,r=13,ms=1100)=>{const P=tkRnd(n,i=>{const w=i/n*6.283+rnd(-.2,.2),s=v*rnd(.6,1.15);return{x:x+Math.cos(w)*6,y:y+Math.sin(w)*3,vx:Math.cos(w)*s,vy:Math.sin(w)*s*.32-4,b:3,h:7,r0:r*.35,r1:r*rnd(.8,1.4),l:ms*rnd(.6,1),F,a:.62}});kfBallen(ms,P.filter(p=>p.vy<0),{hinten:1});kfBallen(ms,P.filter(p=>p.vy>=0))};
const KF_GLUT=['#fffbe0','#ffd860','#ff9426','#e0420e','#7a1c0c'],KF_RAUCH=['#5a2a1c','#3a2628','#241c26','#1a161e'];

/* ---------- Morla: Feuerball ---------- */
Object.assign(TK,{feuerball:{col:'#ff8a40',z:6,
  vor(z){const a=pC(z.u),x=a[0]-17,y=a[1]-14;tkGrund('#260a04',.62,1700);kfLicht(x,y+20,70,'#ff7a20',620,.8,.5);
    // Glut strömt in ihre Hand
    const P=tkRnd(34,()=>[rnd(0,7),rnd(26,62),rnd(0,.5)]);tkBild(560,k=>{for(const[w,r,d]of P){const q=ulK(k,d,d+.42);if(q<=0||q>=1)continue;const R=r*(1-q*q),W_=w+q*2.6;g.globalAlpha=q;g.strokeStyle=q>.6?'#fff0b0':'#ff8a30';g.lineWidth=1.3;g.beginPath();g.moveTo(x+Math.cos(W_)*R,y+Math.sin(W_)*R);g.lineTo(x+Math.cos(W_-.28)*(R+6),y+Math.sin(W_-.28)*(R+6));g.stroke()}kfKugel(x,y,3+9*EASE.o(k),1)},{hell:1});return 540},
  orb(a,b,q){const A=[a[0]-17,a[1]-14],p=q*q*.35+q*.65,F=KF_GLUT;
    for(let i=30;i>=0;i--){const v=p-i*.013;if(v<0)continue;const[x,y]=tkFlug(A,b,v,20),f=i/30;g.globalCompositeOperation=i>21?'source-over':'lighter';kfMal(i%4,i>21?'#3a2020':F[Math.min(4,f*6|0)],x+Math.sin(i*2.3+now/50)*f*5,y-f*f*9+Math.cos(i*1.7+now/60)*f*4,12-f*3+(i>21?3:0),i+now/160,(1-f*.75)*.62)}
    const[x,y]=tkFlug(A,b,p,20),f=A[1]+30+(b[1]+14-A[1]-30)*p;g.globalCompositeOperation='lighter';g.save();g.translate(x,f);g.scale(1,.3);tkSchein(0,0,54,'#ff7a20',.8);g.restore();kfKugel(x,y,12,1)},
  trifft(t,x,y){const f=eF(t)[1],s=kfS(t);tkGrund('#4a1404',.5,1100);kfWelle(x,y,96*s,480,.13);kfLicht(x,f,120*s,'#ff8a2a',1000,1);ulWucht(x,y,9,560,.15);
    tkBild(170,k=>{ulKreis(x,y,(16+34*k)*s,'#fff6d0',1-k)},{hell:1});
    // Rauch steigt zuerst dahinter auf, dann rollt das Feuer nach außen
    kfBallen(1500,tkRnd(16,()=>{const w=rnd(0,7),v=rnd(20,95)*s;return{x,y:y-4,vx:Math.cos(w)*v,vy:Math.sin(w)*v*.7-30,b:2.4,h:26,r0:9*s,r1:rnd(19,30)*s,d:rnd(60,260),l:rnd(800,1200),F:KF_RAUCH,a:.72}}));
    kfBallen(900,tkRnd(30,()=>{const w=rnd(0,7),v=rnd(30,170)*s;return{x,y,vx:Math.cos(w)*v,vy:Math.sin(w)*v*.8-22,b:4.2,h:34,r0:7*s,r1:rnd(12,21)*s,d:rnd(0,110),l:rnd(380,760),F:KF_GLUT,a:.85}}),{hell:1});
    kfFunken(x,y,34,['#ffb040','#ff7a20','#ffe08a'],{v1:300*s});tkRing(x,f,74*s,'#ff9a30',560,.32,6);
    // Der Boden glüht nach, kleine Flammen bleiben
    tkBild(1500,k=>{const a=1-ulK(k,.35,1);g.save();g.translate(x,f);g.scale(1,.32);g.globalAlpha=a*.7;kfMal(1,'#140806',0,0,46*s,.4,a*.9);g.globalCompositeOperation='lighter';kfMal(2,'#ff5a14',0,0,36*s*(1-k*.4),1,a*.7);g.restore()},{hinten:1});
    kfBallen(1400,tkRnd(30,i=>{const w=i*2.4;return{x:x+Math.cos(w)*rnd(6,26)*s,y:f+Math.sin(w)*rnd(1,8)*s,vx:rnd(-4,4),vy:rnd(-46,-22),b:1.5,h:14,r0:6*s,r1:1.5,d:rnd(120,900),l:rnd(280,480),F:KF_GLUT,a:.8}}),{hell:1})}}});
function kfKugel(x,y,r,a){g.save();g.globalCompositeOperation='lighter';tkSchein(x,y,r*3.2,'#ff6a18',a*.75);for(let i=0;i<4;i++)kfMal(i,['#ff7a1c','#ff9a30','#ffc050','#ffe9a0'][i],x,y,r*(1.7-i*.28),now/(130+i*40)*(i%2?1:-1),a*.8);ulKreis(x,y,r*.42,'#ffffff',a);g.restore()}

/* ---------- Lyra: Frostsiegel ---------- */
// Kristall mit drei Flächen, Lichtkante und Glanz
function kfKristall(X,y,h,b,nei,q,a){const H_=h*q;if(H_<2)return;g.save();g.translate(X,y);g.rotate(nei);const v=(A,E)=>{const G=g.createLinearGradient(0,0,0,-H_);G.addColorStop(0,A);G.addColorStop(1,E);return G},s=H_*.76;g.globalAlpha=a*.86;
  ulVieleck([[-b,2],[-b,-s],[-b*.25,-H_],[-b*.3,-s*.9],[-b*.3,3]],v('#5ab4e8','#e8fbff'));ulVieleck([[-b*.3,3],[-b*.3,-s*.9],[-b*.25,-H_],[b*.5,-s*.94],[b*.5,3]],v('#2f86c8','#a8e4ff'));ulVieleck([[b*.5,3],[b*.5,-s*.94],[-b*.25,-H_],[b,-s*.8],[b,2]],v('#174a86','#5aaede'));
  g.globalAlpha=a;g.strokeStyle='#ffffff';g.lineWidth=.8;g.beginPath();g.moveTo(-b,2);g.lineTo(-b,-s);g.lineTo(-b*.25,-H_);g.lineTo(b,-s*.8);g.moveTo(-b*.3,0);g.lineTo(-b*.3,-s*.9);g.lineTo(-b*.25,-H_);g.stroke();g.globalAlpha=a*.7;ulVieleck([[-b*.85,-s*.2],[-b*.85,-s*.8],[-b*.55,-s*.92],[-b*.55,-s*.36]],'#ffffff');g.restore()}
const KF_NEBEL=['#e8faff','#a8dcf8','#6aa8d8','#3a6a9a'];
TK.frost={col:'#8ad8ff',z:6,
  vor(z){const[x,f]=eF(z.t),a=pC(z.u);tkGrund('#04203e',.7,2500);ulBannkreis(x,f,36+z.t.s*8,'#8ad8ff',1700,6);kfLicht(x,f,60+z.t.s*10,'#4aa8f0',1500,.7,.3);
    tkBild(420,k=>{for(let i=0;i<6;i++){const w=i*1.047+k*5,r=26*(1-k)+3;tkSchneeflocke(a[0]-15+Math.cos(w)*r,a[1]-16+Math.sin(w)*r,5,k,w)}tkSchein(a[0]-15,a[1]-16,26*k,'#8ad8ff',.9)},{hell:1});return 400},
  orb(a,b,q){const A=[a[0]-15,a[1]-16];g.globalCompositeOperation='lighter';for(let i=26;i>=0;i--){const v=q-i*.017;if(v<0)continue;const[x,y]=tkFlug(A,b,v,18),f=i/26;kfMal(i%4,KF_NEBEL[Math.min(3,f*4|0)],x+Math.sin(i*2.1)*f*6,y+f*f*9,6+f*7,i+now/300,(1-f)*.5)}
    const[x,y]=tkFlug(A,b,q,18),w=tkWinkel(A,b,Math.min(.97,q),18);tkSchein(x,y,34,'#6ac0ff',.8);g.globalCompositeOperation='source-over';for(const d of[-.5,.5,0]){const l=d?15:25;g.save();g.translate(x,y);g.rotate(w+Math.PI/2+d);kfKristall(0,10,l,d?2.6:4.4,0,1,1);g.restore()}
    // Wo das Geschoss vorbeikommt, friert der Boden
    const e=tkAn();if(e){e.eis=e.eis||0;while(e.eis<7&&q>e.eis/7+.08){const p=e.eis++/7+.08,X=a[0]-20+(b[0]-a[0]+20)*p,Y=pF(e.u)[1]+(eF(e.t)[1]-pF(e.u)[1])*p;for(const d of[-5,4,0]){const h=rnd(9,17),n=rnd(-.4,.4);tkBild(1100,k=>kfKristall(X+d,Y+(d?0:3),h,2.4,n,EASE.o(Math.min(1,k*7)),1-ulK(k,.7,1)))}}}},
  trifft(t,x,y){const f=eF(t)[1],s=kfS(t),ms=820;kfWelle(x,y,74*s,420,.08);ulWucht(x,y,5,320,.12);tkGlanz(x,y,58*s,'#a8e8ff',380,.8);
    // Kristalle schließen den Gegner ein: hinten hohe, vorn niedrige
    const K=[];for(let i=0;i<7;i++){const v=i/3-1;K.push([x+v*19*s,f-5,(62-Math.abs(v)*24+rnd(-5,5))*s,5.6*s,v*.34,i%3*28,1])}for(let i=0;i<7;i++){const v=i/3-1;K.push([x+v*23*s,f+4+(1-Math.abs(v))*3,(30-Math.abs(v)*7+(i%2)*13)*s,4.8*s,v*.5+rnd(-.06,.06),50+i%3*34,0])}
    for(const[X,Y,h,b,n,w,hi]of K)tkBild(ms-w,k=>kfKristall(X+(k>.82?rnd(-.8,.8):0),Y,h,b,n,k<.16?EASE.o(k/.16):1,hi?.96:.88),{hinten:hi,warten:w});
    kfBallen(1700,tkRnd(20,i=>{const w=i*.7;return{x:x+Math.cos(w)*12*s,y:f+Math.sin(w)*4,vx:Math.cos(w)*rnd(24,62)*s,vy:Math.sin(w)*12-3,b:2,h:2,r0:7*s,r1:rnd(15,24)*s,l:rnd(900,1600),F:KF_NEBEL,a:.13}}),{hell:1});
    tkBild(900,k=>{const v=(ulK(k,.3,.75)*44-22)*s;g.globalAlpha=ulA(ulK(k,.3,.75),.35,.35)*.5;ulVieleck([[x+v-3,f+3],[x+v+3,f+3],[x+v*.7+4,f-40*s],[x+v*.7,f-40*s]],'#ffffff')},{hell:1});
    // Dann zerspringt alles
    tkSpaeter(ms,()=>{kfWelle(x,y,104*s,460,.12);shake(9,360*spdF());tkGlanz(x,y,58*s,'#bfeaff',300,.45);kfStrahlen(x,y,86*s,'#8ad8ff',460,9);sfx('hit');
      const S_=tkRnd(44,()=>{const w=rnd(0,7),v=rnd(40,230)*s;return[x+Math.cos(w)*14*s,f-rnd(6,50)*s,Math.cos(w)*v,-rnd(20,190)*s,rnd(2,7)*s,rnd(0,6),rnd(-12,12),Math.random()<.5]});
      tkBild(980,k=>{const T=k*.98;for(const[X,Y,vx,vy,r,w,d,h]of S_){const yy=Y+vy*T+300*T*T,xx=X+vx*T;if(yy>f+12)continue;g.save();g.globalAlpha=1-ulK(k,.7,1);g.translate(xx,yy);g.rotate(w+d*T);ulVieleck([[-r*.4,r],[-r*.5,-r*.4],[0,-r*1.3],[r*.5,-r*.2],[r*.3,r*.9]],h?'#cff2ff':'#5ab0e6');ulVieleck([[-r*.4,r],[-r*.5,-r*.4],[0,-r*1.3]],'#ffffff');g.restore()}});
      kfFunken(x,y,26,['#a8e8ff','#e8fbff'],{v1:240,g_:120});const F=tkRnd(16,()=>[rnd(-60,60),rnd(-46,6),rnd(3,6),rnd(0,6)]);tkBild(1500,k=>{for(const[a,b,r,p]of F)tkSchneeflocke(x+a+Math.sin(k*5+p)*6,y+b+k*40,r,(1-k)*.9,p+k*2)})})}};

/* ---------- Brann: Wuchtschlag ---------- */
TK.wucht={anlauf(z){tkMit(z.u,'#ff9a40',640);const[x,f]=eF(z.t);tkBild(640,k=>{const a=ulK(k,.4,1);g.globalAlpha=a*.5;g.fillStyle='#000000';g.beginPath();g.ellipse(x,f+2,30*a,8*a,0,0,7);g.fill()},{hinten:1});
    // Glutspur der Axt beim Herabschlagen
    tkSpaeter(540,()=>{const[a,b]=eC(z.t);tkBogen(a+16,b-6,44,-2.6,.75,15,'#ff8a30',420);tkBogen(a+16,b-6,37,-2.5,.7,6,'#ffe0a0',360,30)})},
  trifft(t,x,y){const f=eF(t)[1],s=kfS(t);tkGrund('#2e1404',.55,1300);kfLicht(x,f,110*s,'#ff8a30',760,.9);kfWelle(x,f-8,150*s,620,.12,.5);ulWucht(x,f,15,760,.2);
    ulRisse(x,f,1700,'#ff8a2a',16,118*s);tkRing(x,f,120*s,'#ffc070',620,.32,8);tkStern(x,y+6,50*s,'#ffd898',10,320);
    // Bodenplatten klappen rings um den Einschlag hoch
    for(let i=0;i<11;i++){const w=i/11*6.283+rnd(-.12,.12),r=rnd(27,35)*s,X=x+Math.cos(w)*r,Y=f+Math.sin(w)*r*.36,h=rnd(15,27)*s*(1+Math.sin(w)*.12),b=rnd(7,11)*s,n=Math.cos(w)*.62;
      tkBild(1200,k=>{const q=(k<.07?EASE.o(k/.07)*1.12:1.12-.12*ulK(k,.07,.14))*(1-EASE.i(ulK(k,.8,1))),H_=h*q;if(H_<1)return;g.save();g.translate(X,Y+2);g.rotate(n);const L=Math.cos(w)<0;ulVieleck([[-b-1,3],[-b*.9,-H_*.7-1],[-b*.2,-H_-1.4],[b*.8,-H_*.6-1],[b+1,3]],'#120a06');ulVieleck([[-b,2],[-b*.8,-H_*.68],[-b*.2,-H_],[b*.05,-H_*.4],[-b*.1,2]],L?'#54463e':'#8e7866');ulVieleck([[-b*.1,2],[b*.05,-H_*.4],[-b*.2,-H_],[b*.7,-H_*.58],[b,2]],L?'#94806c':'#4c3e36');ulVieleck([[-b*.8,-H_*.68],[-b*.2,-H_],[b*.7,-H_*.58],[b*.1,-H_*.5]],'#bca890');g.globalCompositeOperation='lighter';g.globalAlpha=.7*(1-k);ulVieleck([[-b,2],[b,2],[b*.6,-H_*.28],[-b*.7,-H_*.2]],'#ff6a18');g.restore()},{hinten:Math.sin(w)<0,warten:rnd(0,50)})}
    // Brocken fliegen hoch, drehen sich und fallen
    const B_=tkRnd(24,i=>{const w=rnd(0,7),r=rnd(2,i<8?8:4)*s;return[Math.cos(w)*rnd(30,150)*s,-rnd(90,260),r,rnd(0,6),rnd(-9,9),tkRnd(7,j=>[Math.cos(j*.9)*rnd(.7,1.1),Math.sin(j*.9)*rnd(.7,1.1)]),rnd(-4,10)]});
    tkBild(1150,k=>{const T=k*1.15;for(const[vx,vy,r,w,d,P,e]of B_){const Y=f-4+vy*T+330*T*T;if(Y>f+e+4)continue;g.save();g.globalAlpha=1-ulK(k,.88,1);g.translate(x+vx*T,Y);g.rotate(w+d*T);g.scale(r,r);ulVieleck(P.map(([a,b])=>[a*1.25,b*1.25]),'#160c08');ulVieleck(P,'#7a5a3e');ulVieleck([P[3],P[4],P[5],P[6],[0,0]],'#c8a478');g.restore()}});
    kfStaub(x,f,22,150*s,['#e8cfa0','#b0906a','#7a6048','#4a3a30'],17*s,1300);kfBallen(1500,tkRnd(12,()=>({x:x+rnd(-16,16)*s,y:f,vx:rnd(-24,24),vy:rnd(-150,-60)*s,b:2.6,h:0,r0:6*s,r1:rnd(15,25)*s,l:rnd(800,1400),F:['#d8b888','#8a6e52','#4a3a32'],a:.5})));
    kfFunken(x,f-6,34,['#ffb050','#ff7a20','#ffe0a0'],{st:1.2,v0:120,v1:330})}};

/* ---------- Sigrun: Sturmhieb ---------- */
TK.sturm={anlauf(z){tkGrund('#081a34',.72,2300);tkMit(z.u,'#cfe8ff',800);const[x,f]=eF(z.t),br=22+z.t.s*7;
    // Wind zieht sich um den Gegner zusammen, bevor die Klinge fällt
    const P=tkRnd(46,()=>[rnd(0,7),rnd(50,120),rnd(0,.5),rnd(-50,6),rnd(.5,1.2)]);tkBild(720,k=>{g.lineCap='round';for(const[w,r,d,h,v]of P){const q=ulK(k,d,d+.5);if(q<=0||q>=1)continue;const O=e=>{const R=r*(1-e*.8),W_=w+e*4*v;return[x+Math.cos(W_)*R,f+h+Math.sin(W_)*R*.3]};g.globalAlpha=Math.sin(q*Math.PI)*.8;g.strokeStyle='#cfeaff';g.lineWidth=1.2;g.beginPath();for(let j=0;j<=4;j++)g.lineTo(...O(Math.max(0,q-j*.035)));g.stroke()}},{hell:1});
    for(const v of[0,1])tkBild(1250,k=>{g.beginPath();g.rect(-60,f-128,W+120,150);g.clip();aeHose(x,f+2,k,ulA(k,.3,.35)*.75,br*EASE.o(ulK(k,0,.4)),v)},{hinten:!v,warten:330})},
  trifft(t,x,y){const f=eF(t)[1],s=kfS(t);kfWelle(x,y,120*s,520,.12);ulWucht(x,y,9,520,.17);
    // Zwei gewaltige Windsicheln kreuzen sich
    const sichel=(w,d,ms,warten)=>tkBild(ms,k=>{const q=EASE.o(Math.min(1,k*2.6)),a=1-ulK(k,.4,1);g.translate(x,y);g.rotate(w);for(const[b,c,al]of[[24,'#2a70d8',.3],[15,'#6ac0ff',.55],[8,'#c8eeff',.85],[3.4,'#ffffff',1]]){const A=[],I=[],R=66*s;for(let i=0;i<=22;i++){const u=i/22*q,v=-1.25+u*2.5,B_=b*s*Math.sin(Math.PI*i/22)**.8*(1-k*.5);A.push([Math.cos(v)*R*.5*d-R*.25*d,Math.sin(v)*R]);I.unshift([Math.cos(v)*(R*.5-B_)*d-R*.25*d,Math.sin(v)*(R-B_*.2)])}g.globalAlpha=al*a;ulVieleck(A.concat(I),c)}},{hell:1,warten});
    sichel(.62,1,620,0);sichel(-.62,-1,620,110);aeBlitz(x+34,-40,x,y,4.4,560,120,0);aeBlitz(x-30,-40,x-4,f,2.2,380,210);aeBoden(x,f,72*s,8,800,130);
    kfLicht(x,f,100*s,'#5ab0ff',720,.9);tkSpaeter(130,()=>{ulBlitz(200,'#cfeaff',.45);kfStrahlen(x,y,80*s,'#8ad0ff',420,8);shake(8,380*spdF())});ulWelle(x,f,'#a8dcff',110*s,680);
    kfFunken(x,y,34,['#ffffff','#a8e0ff','#5ab0ff'],{v0:110,v1:330,g_:60,b:3});kfStaub(x,f,14,140*s,['#c8e0f8','#7a9cc0','#3a5478'],14*s,1000)}};

/* ---------- Nox: Rudelsturm ---------- */
// Laufender Geisterwolf nach links, p ist die Lage im Galopp
function kfWolf(x,y,s,p,a,F=['#7a9cff','#141232','#3a3a86']){const S_=Math.sin(p),C=Math.cos(p);g.save();g.translate(x,y-Math.max(0,C)*3*s);g.scale(s,s);g.rotate(S_*.07);g.lineJoin=g.lineCap='round';
  const bein=(X,Y,w,k_,d,c)=>{const kx=X+Math.sin(w)*7,ky=Y+Math.cos(w)*6.4,ex=kx+Math.sin(w+k_)*6.6,ey=ky+Math.cos(w+k_)*6.2;g.strokeStyle=c;g.lineWidth=4.8+d;g.beginPath();g.moveTo(X,Y);g.lineTo(kx,ky);g.stroke();g.lineWidth=2.9+d;g.beginPath();g.moveTo(kx,ky);g.lineTo(ex,ey);g.lineTo(ex-2,ey+.6);g.stroke()};
  const rumpf=(c,d)=>{g.fillStyle=g.strokeStyle=c;g.lineWidth=d;const P=new Path2D(`M-14 -22 L-9 -26.5 L-8 -24.5 L-3 -26 L-3 -24 C3 -${23+S_*1.5} 8 -23 13 -21 C18 -19 19 -13 16 -9.5 C10 -9 6 -13.5 0 -10.5 L-3 -8 L-4 -9.4 L-8 -6 L-9 -8 L-13 -7 C-16 -10 -17 -15 -14 -22Z`),K=new Path2D('M-8 -24 L-13 -28.4 L-14 -34 L-17.6 -29.8 L-19.6 -33.4 L-21 -28 L-24.6 -24.4 L-31 -22.4 L-31.6 -20 L-29.6 -19 L-24 -18.6 L-29 -16.6 L-28 -15.4 L-20 -15 L-17 -12.6 L-16.6 -10 L-13 -11 L-11 -7.6 L-8 -10Z'),Q=new Path2D(`M13 -20 C20 -${25-S_*3} 27 -${25-S_*5} 36 -${17-S_*7} L30 -${16-S_*5} L31 -${13-S_*5} L25 -${13-S_*3} L24 -10 C20 -10 16 -11 13 -13Z`);for(const q of[Q,P,K]){g.fill(q);if(d)g.stroke(q)}};
  const L=c=>[[-9,-12,-.95*S_-.35,-.5-.5*C],[10,-13,.95*S_+.2,.75*C-.25]].map(v=>[...v,c]),R_=[[-7,-12,-.95*Math.sin(p-.7)-.35,-.5-.5*Math.cos(p-.7)],[12,-13,.95*Math.sin(p-.7)+.2,.75*Math.cos(p-.7)-.25]];
  g.globalCompositeOperation='lighter';g.globalAlpha=a*.2;for(const v of[...L(),...R_])bein(...v.slice(0,4),5,F[0]);rumpf(F[0],7);g.globalAlpha=a*.32;for(const v of[...L(),...R_])bein(...v.slice(0,4),1.6,F[0]);rumpf(F[0],2);
  g.globalCompositeOperation='source-over';g.globalAlpha=a*.95;for(const v of R_)bein(...v,-.4,F[2]);for(const v of L())bein(...v.slice(0,4),0,F[1]);rumpf(F[1],0);
  g.globalAlpha=a*.8;g.strokeStyle='#b8c8ff';g.lineWidth=.9;g.beginPath();g.moveTo(-9,-26);g.lineTo(-8,-24.2);g.lineTo(-3,-25.6);g.lineTo(-3,-23.6);g.quadraticCurveTo(6,-22.6,13,-20.4);g.quadraticCurveTo(22,-24+S_*3,34,-17+S_*7);g.moveTo(-31,-22);g.lineTo(-24.6,-24.2);g.lineTo(-21,-27.8);g.stroke();g.fillStyle='#ffffff';for(const X of[-29.4,-27.2,-25])ulVieleck([[X,-19],[X+1.3,-19],[X+.6,-17.2]],'#ffffff');
  g.globalCompositeOperation='lighter';g.globalAlpha=a;ulKreis(-21.4,-24,2.6,'#ffb020',a*.45);g.fillStyle='#fff0a0';ulVieleck([[-23.4,-24],[-20.4,-25],[-20.6,-23.4]],'#fff0a0');g.restore()}
TK.rudel={col:'#a8b0ff',z:6,vor(z){tkGrund('#080a2c',.8,2500);const[mx,my]=ulMitte(z.ts);tkBild(2300,k=>{const a=ulA(k,.15,.25);g.save();g.globalCompositeOperation='lighter';tkSchein(196,30,84,'#6a80e0',a*.7);g.restore();ulMond(196,30,20,a,['#f0f2ff','#c0c8f0','#90a0ff']);for(let i=0;i<9;i++)kfMal(i%4,'#1a2050',((i*53+now*.012)%420)-50,24+(i*17)%34,30,i,a*.55)},{hinten:1});
    // Nachtnebel, aus dem das Rudel bricht
    kfBallen(2300,tkRnd(30,i=>({x:W+rnd(-10,60),y:rnd(96,172),vx:rnd(-460,-190),vy:rnd(-8,4),b:1.5,h:3,r0:12,r1:rnd(24,40),d:rnd(0,650),l:rnd(900,1500),F:['#8090e0','#4a58b0','#28306a','#141a40'],a:.2})),{hell:1});
    const R=tkRnd(8,i=>[[0,122],[34,150],[78,104],[112,166],[150,134],[190,112],[214,158],[262,140]][i].concat([rnd(0,6),1.12+i%3*.15]));
    for(const h of[1,0])tkBild(1500,k=>{for(const[d,y,p,s]of R){if((y<my)!==!!h)continue;const X=W+44+d-k*(W+390),P=k*46+p;g.save();for(let j=1;j<6;j++)kfMal(j%4,'#3a48b0',X+16*s+j*10,y-14*s+Math.sin(j*2+P)*3,11*s-j,j+k*4,.3-j*.045);g.restore();g.save();g.globalAlpha=.35;g.fillStyle='#000010';g.beginPath();g.ellipse(X,y+1,20*s,3.4*s,0,0,7);g.fill();g.restore();kfWolf(X,y,s,P,ulA(k,.03,.05));if(Math.random()<.16)kfStaub(X+12,y,3,30,['#8a94c8','#4a5488','#242a50'],6,480)}},{hinten:h});return 560},
  trifft(t,x,y,n){const f=eF(t)[1],s=kfS(t);kfWelle(x,y,70*s,380,.09);kfLicht(x,f,70*s,'#6a80ff',620,.8);ulWucht(x,y,6,340,.08);
    // Drei Krallenzüge mit leuchtendem Rand, dann reißt der Nebel auf
    for(const[v,w]of[[1,0],[-1,120]])tkBild(620,k=>{const q=EASE.o(Math.min(1,k*4)),a=1-ulK(k,.4,1);for(let i=-1;i<=1;i++)for(const[b,c,al]of[[7,'#3a50e8',.4],[3.8,'#a8b8ff',.9],[1.5,'#ffffff',1]]){const A=[],I=[],l=34*s;for(let j=0;j<=10;j++){const u=j/10*q*2-1,X=x+v*(u*l*.72+i*9*s-u*u*6),Y=y+u*l,B_=b*s*Math.sin(j/10*Math.PI);A.push([X-B_*.5,Y]);I.unshift([X+B_*.5,Y])}g.globalAlpha=a*al;ulVieleck(A.concat(I),c)}},{hell:1,warten:w});
    kfBallen(800,tkRnd(12,()=>{const w=rnd(0,7),v=rnd(40,130);return{x,y,vx:Math.cos(w)*v-40,vy:Math.sin(w)*v*.7,b:3.4,h:10,r0:5*s,r1:rnd(12,20)*s,l:rnd(420,760),F:['#e0e6ff','#7a8cf0','#3a46a0','#181e50'],a:.55}}),{hell:1});kfFunken(x,y,20,['#c8d4ff','#7a90ff'],{w:Math.PI,st:.9,v1:280,g_:80})}};

/* ---------- Kaela: Lichthieb mit der Sense ---------- */
SE_TK.licht={anlauf(z){tkMit(z.u,'#ffd050',700);tkGrund('#3a1c02',.62,2000);const t=z.t,[x,f]=eF(t);seHalme(x,f,30+t.s*9,1500,.46,['#ffb820','#fff2b0'],25);kfLicht(x,f,70+t.s*14,'#ffb030',1100,.7,.5)},
  trifft(t,x,y){const f=eF(t)[1],s=kfS(t);kfWelle(x,y,110*s,520,.1);ulWucht(x,y,8,520,.17);
    // Die Mahd: ein Band aus Licht fegt flach um den Gegner, der hintere Teil liegt hinter ihm
    for(const vorn of[0,1])tkBild(760,k=>{const kopf=-.5+EASE.o(Math.min(1,k*2.2))*5.6,fuss=-.5+EASE.io(ulK(k,.22,1))*5.6,R=62*s;for(const[b,c,al]of[[25,'#ff7a10',.28],[17,'#ffb020',.55],[9,'#ffe890',.9],[3.6,'#ffffff',1]])for(let i=0;i<34;i++){const q=i/34,w=fuss+(kopf-fuss)*q,e=fuss+(kopf-fuss)*(i+1.15)/34,S_=Math.sin((w+e)/2);if((S_>0)!==!!vorn)continue;const B_=u=>b*s*Math.sin(Math.PI*Math.min(1,u)**1.8)*(.62+.38*S_),O=(u,r)=>[x+Math.cos(u)*(R+r),y+6+Math.sin(u)*(R+r)*.36-Math.cos(u)*7];g.globalAlpha=al*(1-ulK(k,.6,1));ulVieleck([O(w,B_(q)*.45),O(e,B_(q+.03)*.45),O(e,-B_(q+.03)),O(w,-B_(q))],c)}},{hell:1,hinten:!vorn});
    // Aus dem Schnitt bricht Sonnenlicht
    tkSpaeter(150,()=>{ulSaeule(x,f-2,(11+t.s*3),'#fff0b0','#ff9a20',820,.75);kfStrahlen(x,y,120*s,'#ffc040',900,15);tkBild(900,k=>{const q=EASE.o(ulK(k,0,.4));g.translate(x,y-4);g.rotate(k*.9);const z=(1+q*1.5)*s;g.scale(z,z);g.globalAlpha=(1-ulK(k,.35,1))*.95;tkSonnenwappen('#ffd050','#ffffff')()},{hell:1})});
    kfLicht(x,f,130*s,'#ffb030',1000,1);ulWelle(x,f,'#ffd060',120*s,760);kfFunken(x,y,40,['#ffd050','#fff0b0','#ff9a30'],{w:Math.PI,st:1.5,v0:90,v1:330,g_:90,b:2.6});
    // Halme und Körner aus Licht wehen davon
    const P=tkRnd(40,()=>[rnd(-34,34)*s,rnd(-26,4),rnd(0,.35),rnd(0,6),rnd(.6,1.3)]);tkBild(1500,k=>{for(const[a,b,d,p,v]of P){const q=ulK(k,d,d+.62);if(q<=0||q>=1)continue;g.save();g.globalAlpha=Math.sin(q*Math.PI);g.translate(x+a-q*70*v+Math.sin(q*6+p)*5,f+b-q*58*v);g.rotate(p+q*7);ulVieleck([[-3.6,0],[0,-1.4],[3.6,0],[0,1.4]],p>3?'#ffe890':'#ffb830');g.restore()}},{hell:1})}};
