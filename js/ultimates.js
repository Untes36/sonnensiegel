// Sunseal · Ultimates: großer Einschub mit Porträt, eigene Bühnenbilder und Angriffe für jeden Helden
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach kampf.js, vor start.js).
// Nur das Aussehen steckt in den ul-Funktionen. Schaden, Heilung und Wirkungen stehen in LBK.

/* ---------- Bausteine ---------- */
// Leuchtfarbe und dunkle Farbe für den Einschub
const UL_FARBE={weltenbaum:['#a8e07a','#1e4a20'],ewigenacht:['#b8a0ff','#1c1048'],halbwolf:['#ff6a4a','#6a0c18'],kael:['#ffe07a','#9a4a08'],lyra:['#ffb090','#8a2c3c'],ivette:['#c0d8ff','#24387c'],morla:['#c890ff','#4a1468'],brann:['#ffb060','#6a3010'],sigrun:['#bfe8ff','#1e4a68'],cassian:['#ffd060','#7a1818'],wolf:['#c8c0ff','#28225c'],serana:['#ffd84a','#3a1420'],tarek:['#dce8ff','#2c3a68']};
// In der Wolfsgestalt und in der Vampirgestalt (vampir.js) haben Kael und Kaela eine eigene Ultimate
// und bei Altem Kreis und Letzter Dämmerung je eine der Fraktion (BUND_LB in bund.js)
const lbId=m=>m.wolfG&&m.id==='kael'?'halbwolf':m.vampG&&m.id==='kael'?'vampir':BUND_LB[kunstVon(m)]||m.id;
const UL_BODEN=86;// Höhe des Horizonts
// Wie eff(), folgt aber dem Kampftempo. hinten=1 zeichnet hinter die Figuren.
function ulBild(ms,draw,hinten,warten=0){if(B)B.eff.push({t0:T0()+warten*spdF(),ms:ms*spdF(),draw,h:hinten?1:0})}
const ulA=(k,ein=.1,aus=.15)=>Math.max(0,Math.min(1,k/ein,(1-k)/aus));
const ulK=(k,a,b)=>Math.max(0,Math.min(1,(k-a)/(b-a)));
const ulVoll=c=>{g.fillStyle=c;g.fillRect(-60,-60,W+120,H+120)};
function ulKreis(x,y,r,c,a=1){g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill()}
function ulVieleck(p,c){g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
// Bühne: ersetzt für die Dauer der Ultimate Himmel und Boden. mal(k,a) zeichnet die Einzelheiten.
function ulBuehne(ms,himmel,boden,mal){
  const verlauf=(y0,y1,f)=>{const v=g.createLinearGradient(0,y0,0,y1);f.forEach((c,i)=>v.addColorStop(i/(f.length-1),c));return v};
  ulBild(ms,k=>{const a=ulA(k,.09,.12);g.save();g.globalAlpha=a;
    g.fillStyle=verlauf(0,UL_BODEN,himmel);g.fillRect(-60,-60,W+120,UL_BODEN+60);
    g.save();g.beginPath();g.rect(-60,-60,W+120,UL_BODEN+60);g.clip();mal&&mal(k,a);g.restore();
    g.globalAlpha=a;g.fillStyle=verlauf(UL_BODEN,180,boden);g.fillRect(-60,UL_BODEN,W+120,H);
    g.restore()},1);
}
// Greller Blitz über das ganze Bild, der weich ausklingt
function ulBlitz(ms=420,col='#ffffff',st=.95){ulBild(ms,k=>{g.save();g.globalAlpha=st*(1-k)*(1-k);ulVoll(col);g.restore()})}
// Einschlag: erst nach hurt() aufrufen, sonst überschreibt der Volltreffer das Beben
function ulWucht(x,y,st=14,ms=800,z=.2){shake(st,ms*spdF());zoom(x,y,z,ms*.9*spdF())}
// Mitte und Fußpunkt einer Figur, egal ob Held oder Gegner (js/bossangriffe.js nutzt die Bausteine mit)
const ulPC=u=>{if(!B.en.includes(u))return pC(u);const[x,y]=eC(u);return[x+(u.ox||0),y+(u.oy||0)]},ulPF=u=>B.en.includes(u)?eF(u):pF(u);
// Kraft sammeln: Funken strömen zur Figur, eine Flamme aus Licht steigt auf
function ulAura(u,col,ms=900){
  const P=Array.from({length:46},()=>[rnd(0,7),rnd(34,92),rnd(0,.6),rnd(1,2.6)]);
  ulBild(ms,k=>{const[x,y]=ulPC(u),a=ulA(k,.15,.2),s=u.s||1;g.save();g.globalCompositeOperation='lighter';
    for(let i=0;i<7;i++){const h=(26+18*Math.abs(Math.sin(now/70+i*2.1)))*a*s,X=x+(i*5-15)*s;g.globalAlpha=a*.34;ulVieleck([[X-5*s,y+17*s],[X+5*s,y+17*s],[X+Math.sin(now/90+i)*3,y+15*s-h]],col)}
    ulKreis(x,y,24*s+Math.sin(now/60)*3,col,a*.22);
    for(const[w,r,d,s]of P){const q=(k-d)/.4;if(q<0||q>1)continue;const R=r*(1-q*q);g.globalAlpha=q;g.fillStyle=s>2?'#ffffff':col;g.fillRect(Math.round(x+Math.cos(w+q)*R),Math.round(y+Math.sin(w+q)*R*.8),s>2?2:1,s>2?2:1)}
    g.restore()});
  ulBild(ms,k=>{const[x,y]=ulPF(u),a=ulA(k,.15,.2);g.save();g.strokeStyle=col;for(let i=0;i<3;i++){const q=(k*2.4+i/3)%1;g.globalAlpha=a*(1-q);g.lineWidth=2;g.beginPath();g.ellipse(x+(u.ox||0),y,10+q*34,3+q*9,0,0,7);g.stroke()}g.restore()},1);
}
// Lichtsäule vom Himmel bis zum Boden, mit Glut am Fuß und aufsteigenden Ringen
function ulSaeule(x,y,w0,col,rand,ms=1000,st=1){
  ulBild(ms,k=>{const w=w0*(k<.1?k/.1:k<.6?1+.08*Math.sin(now/28):1-(k-.6)/.4);if(w<=0)return;g.save();g.globalCompositeOperation='lighter';
    for(const[f,c,a]of[[1.9,rand,.22],[1.35,rand,.4],[1,col,.75],[.5,'#ffffff',.95]]){g.globalAlpha=a*st;g.fillStyle=c;g.fillRect(x-w*f/2,-60,w*f,y+60);g.beginPath();g.ellipse(x,y,w*f*.5,w*f*.14+1,0,0,Math.PI);g.fill()}
    for(let i=0;i<4;i++){const q=(k*2+i/4)%1;g.globalAlpha=.8*(1-q);g.strokeStyle='#ffffff';g.lineWidth=1.5;g.beginPath();g.ellipse(x,y-q*y,w*.85,w*.2,0,0,7);g.stroke()}
    for(let i=0;i<10;i++){const q=(k*3+i*.37)%1;g.globalAlpha=1-q;g.fillStyle=i%2?'#ffffff':col;g.fillRect(Math.round(x+Math.sin(i*2.4+k*8)*w*.9),Math.round(y-q*80),2,3)}
    g.restore()});
  ulBild(ms*1.1,k=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.5*(1-k);g.fillStyle=rand;g.beginPath();g.ellipse(x,y,w0*(1+k*2.2),w0*(.3+k*.6),0,0,7);g.fill();g.restore()},1);
}
// Druckwelle flach über den Boden
function ulWelle(x,y,col,r=150,ms=700){
  ulBild(ms,k=>{const q=1-(1-k)*(1-k);g.save();for(const[d,c,l]of[[0,'#ffffff',5],[.1,col,9],[.24,col,3]]){const R=r*Math.max(0,q-d);g.globalAlpha=(1-k)*.9;g.strokeStyle=c;g.lineWidth=l*(1-k)+.5;g.beginPath();g.ellipse(x,y,R,R*.32,0,0,7);g.stroke()}g.restore()});
}
// Trümmer: fallen im Bogen auseinander
function ulTruemmer(x,y,n,cols,st=1){burst(x,y,n,cols,{vmin:70*st,vmax:240*st,ang:-Math.PI/2,spread:1.35,g:360,w:18,lmin:600,lmax:1200,sz:3});burst(x,y,n,cols,{vmin:40*st,vmax:190*st,ang:-Math.PI/2,spread:1.5,g:300,w:24,lmin:500,lmax:1000})}
// Leuchtende Risse im Boden, von einem Punkt aus
function ulRisse(x,y,ms,glut,n=11,r=120){
  const Z=Array.from({length:n},(_,i)=>{const w=i/n*Math.PI*2+rnd(-.2,.2),L=[[x,y]];let R=0,a=w;const m=r*rnd(.6,1);while(R<m){R+=rnd(9,18);a+=rnd(-.22,.22);L.push([x+Math.cos(a)*R,y+Math.sin(a)*R*.36])}return L});
  ulBild(ms,k=>{const q=Math.min(1,k*7),a=ulA(k,.02,.25);g.save();g.beginPath();g.rect(-60,UL_BODEN,W+120,H);g.clip();g.lineJoin='round';
    for(const[c,l,al]of[['#0c0608',6,1],[glut,3,1],['#fff0b0',1,.6+.4*Math.sin(now/90)]]){g.globalAlpha=a*al;g.strokeStyle=c;for(const L of Z){const m=Math.max(2,Math.ceil(L.length*q));g.beginPath();for(let i=0;i<m;i++){g.lineWidth=l*(1-i/L.length*.7);i?g.lineTo(...L[i]):g.moveTo(...L[i])}g.stroke()}}
    g.restore()},1);
}
// Felsnadel, die aus dem Boden bricht
function ulFels(x,y,h,b,ms,hinten,warten=0){
  const s=rnd(-.25,.25),z=[rnd(.3,.5),rnd(.55,.75)];
  ulBild(ms,k=>{const q=k<.09?EASE.o(k/.09):k>.78?1-ulK(k,.78,1):1,H_=h*q;if(H_<1)return;const X=x+s*H_,P=[X,y-H_];g.save();
    ulVieleck([[x-b-1,y+2],[x-b*.7-1,y-H_*z[0]-1],[P[0]-2,P[1]-2],[P[0]+2,P[1]-1],[x+b*.75+1,y-H_*z[1]],[x+b+1,y+2]],'#1a100c');
    ulVieleck([[x-b,y+1],[x-b*.7,y-H_*z[0]],P,[x+s*H_*.3,y+1]],'#a88460');ulVieleck([P,[x+b*.75,y-H_*z[1]+1],[x+b,y+1],[x+s*H_*.3,y+1]],'#5e4430');
    ulVieleck([[x-b,y+1],[x-b*.7,y-H_*z[0]],[x-b*.35,y-H_*z[0]*.8],[x-b*.5,y+1]],'#d0ac80');g.strokeStyle='#3a281c';g.lineWidth=1;g.beginPath();g.moveTo(x-b*.2,y-H_*.25);g.lineTo(x+b*.1,y-H_*.45);g.lineTo(x-b*.05,y-H_*.62);g.stroke();
    g.restore()},hinten,warten);
}
// Das ganze Bild wird entlang einer Linie zerschnitten und verschiebt sich
const UL_SC=document.createElement('canvas');
function ulSpalt(x0,y0,winkel,weite,ms,col){
  const s=UL_SC.getContext('2d'),c=Math.cos(winkel),n=Math.sin(winkel);
  ulBild(ms,k=>{const[x,y]=kaPunkt(x0,y0);const q=k<.12?EASE.o(k/.12):k<.6?1:1-EASE.io(ulK(k,.6,1)),d=weite*q,sp=d*.38;if(UL_SC.width!==cv.width||UL_SC.height!==cv.height){UL_SC.width=cv.width;UL_SC.height=cv.height}s.clearRect(0,0,UL_SC.width,UL_SC.height);s.drawImage(cv,0,0);
    g.save();g.setTransform(PC.k,0,0,PC.k,pcRand()*PC.k,0);g.globalAlpha=1;const band=(b,f)=>ulVieleck([[x-c*600-n*b,y-n*600+c*b],[x+c*600-n*b,y+n*600+c*b],[x+c*600+n*b,y+n*600-c*b],[x-c*600+n*b,y-n*600-c*b]],f);
    for(const v of[-1,1]){const dx=c*d*v-n*sp*v,dy=n*d*v+c*sp*v;g.save();g.beginPath();const X=x+dx,Y=y+dy;g.moveTo(X-c*600,Y-n*600);g.lineTo(X+c*600,Y+n*600);g.lineTo(X+c*600-n*600*v,Y+n*600+c*600*v);g.lineTo(X-c*600-n*600*v,Y-n*600+c*600*v);g.closePath();g.clip();g.drawImage(UL_SC,dx-pcRand(),dy,PC.breit,H);g.restore()}
    band(sp+1,col);g.globalAlpha=1-ulK(k,.1,.7);band(sp*.6+1,'#ffffff');g.restore()});
}
// Schnittlinie quer durchs Bild
function ulSchnitt(x,y,winkel,col,br=6,ms=420,warten=0){
  const c=Math.cos(winkel),n=Math.sin(winkel);
  ulBild(ms,k=>{const q=Math.min(1,k*5),b=br*(1-ulK(k,.25,1)),A=[x+c*230,y+n*230],E=[x+c*(230-460*q),y+n*(230-460*q)];g.save();g.globalCompositeOperation='lighter';
    for(const[f,cc,a]of[[2.6,col,.3],[1.3,col,.9],[.55,'#ffffff',1]]){g.globalAlpha=a;const h=b*f,M=[(A[0]+E[0])/2,(A[1]+E[1])/2];ulVieleck([A,[M[0]-n*h,M[1]+c*h],E,[M[0]+n*h,M[1]-c*h]],cc)}g.restore()},0,warten);
}
// Schwert aus Licht, Spitze in Richtung w
function ulKlinge(x,y,w,l,col,b=3){g.save();g.translate(x,y);g.rotate(w);ulVieleck([[0,0],[-l*.16,-b],[-l*.74,-b*.8],[-l*.74,b*.8],[-l*.16,b]],col);ulVieleck([[0,0],[-l*.16,-b*.45],[-l*.74,-b*.3],[-l*.74,b*.3],[-l*.16,b*.45]],'#ffffff');g.fillStyle=col;g.fillRect(-l*.78,-b*2.3,l*.06,b*4.6);g.fillRect(-l,-b*.4,l*.22,b*.8);g.restore()}
// Sonne mit Strahlenkränzen und dem Siegel in der Mitte
function ulSonne(x,y,r,a){
  g.save();g.globalCompositeOperation='lighter';for(const[f,al]of[[3.2,.1],[2.3,.14],[1.6,.22]])ulKreis(x,y,r*f+Math.sin(now/70)*2,'#ffb040',a*al);
  g.translate(x,y);for(const[n,l,v,c]of[[16,1.9,2600,'#ffb040'],[12,1.55,-1800,'#ffe07a']]){g.save();g.rotate(now/v);g.globalAlpha=a*.8;for(let i=0;i<n;i++){g.rotate(Math.PI*2/n);const L=r*l*(i%2?.8:1);ulVieleck([[-r*.13,-r*.9],[r*.13,-r*.9],[0,-L]],c)}g.restore()}g.restore();
  g.save();ulKreis(x,y,r,'#c86a10',a);ulKreis(x,y,r*.92,'#ffc040',a);ulKreis(x,y,r*.76,'#b85a0c',a);ulKreis(x,y,r*.7,'#ffe48a',a);
  g.translate(x,y);g.rotate(-now/1400);g.globalAlpha=a;for(let i=0;i<8;i++){g.rotate(Math.PI/4);ulVieleck([[-r*.12,-r*.2],[0,-r*.66],[r*.12,-r*.2]],i%2?'#e08a1c':'#b85a0c')}g.restore();ulKreis(x,y,r*.3,'#ffffff',a);g.globalAlpha=1;
}
function ulMond(x,y,r,a,farben){const[hell,fleck,hof]=farben;for(const[f,al]of[[1.9,.1],[1.5,.14],[1.2,.24]])ulKreis(x,y,r*f,hof,a*al);ulKreis(x,y,r,hell,a);for(const[dx,dy,q]of[[-.4,-.3,.2],[.3,.1,.26],[-.15,.45,.17],[.45,-.45,.12],[-.62,.2,.1]])ulKreis(x+dx*r,y+dy*r,q*r,fleck,a);g.globalAlpha=1}
// Mondsichel mit zwei spitzen Enden, w dreht sie
function ulSichel(x,y,r,w,c){const P=[];for(let i=0;i<=18;i++){const v=.62+(6.283-1.24)*i/18;P.push([Math.cos(v)*r,Math.sin(v)*r])}const[ex,ey]=P[18],m=r*.5,R=Math.hypot(ex-m,ey),a=Math.atan2(-ey,ex-m);for(let i=1;i<18;i++){const v=-a-(6.283-2*a)*i/18;P.push([m+Math.cos(v)*R,Math.sin(v)*R])}
  g.save();g.translate(x,y);g.rotate(w);ulVieleck(P,c);g.restore()}
const ulSterne=Array.from({length:90},(_,i)=>[(i*73+11)%340-10,(i*47+5)%92,i%7===0?2:1,i*1.7]);
function ulSternhimmel(a){for(const[x,y,s,p]of ulSterne){g.globalAlpha=a*(.45+.55*Math.sin(now/300+p)**2);g.fillStyle=s>1?'#ffffff':'#c8d4ff';g.fillRect(x,y,s,s)}g.globalAlpha=a}
// Bergkette am Horizont
function ulBerge(c,h,ph,a){g.globalAlpha=a;const P=[[-60,UL_BODEN+2]];for(let x=-60;x<=W+60;x+=12)P.push([x,UL_BODEN-h*(.45+.55*Math.abs(Math.sin(x*.031+ph)*Math.cos(x*.013+ph*2)))]);P.push([W+60,UL_BODEN+2]);ulVieleck(P,c)}
// Zauberkreis flach auf dem Boden
function ulBannkreis(x,y,r,col,ms,zacken=7){
  ulBild(ms,k=>{const a=ulA(k,.12,.18),R=r*EASE.o(Math.min(1,k*5)),P=(i,q)=>{const w=i/zacken*Math.PI*2+now/1500;return[x+Math.cos(w)*R*q,y+Math.sin(w)*R*q*.36]};g.save();g.globalCompositeOperation='lighter';g.strokeStyle=col;
    g.globalAlpha=a*.2;g.fillStyle=col;g.beginPath();g.ellipse(x,y,R,R*.36,0,0,7);g.fill();
    for(const[q,l]of[[1,2.5],[.9,1],[.5,1.5]]){g.globalAlpha=a;g.lineWidth=l;g.beginPath();g.ellipse(x,y,R*q,R*q*.36,0,0,7);g.stroke()}
    g.lineWidth=1.5;g.beginPath();for(let i=0;i<=zacken;i++){const p=P(i*3%zacken,.9);i?g.lineTo(...p):g.moveTo(...p)}g.stroke();
    for(let i=0;i<zacken*2;i++){const p=P(i/2,.95);g.fillStyle=i%2?'#ffffff':col;g.fillRect(Math.round(p[0])-1,Math.round(p[1])-2,3,4)}g.restore()},1);
}
// Flügel aus Licht: Federfächer links und rechts
function ulFluegel(x,y,s,auf,col,a){
  g.save();g.globalCompositeOperation='lighter';for(const v of[-1,1])for(let i=0;i<9;i++){const w=(-1.25+i*.21)*auf+.5*(1-auf),l=s*(1-i*.065)*(.55+.45*auf);g.save();g.translate(x+v*4,y);g.scale(v,1);g.rotate(w);g.globalAlpha=a*.55;g.fillStyle=col;g.beginPath();g.ellipse(l*.55,0,l*.5,s*.075,0,0,7);g.fill();g.globalAlpha=a*.8;g.fillStyle='#fff6e0';g.beginPath();g.ellipse(l*.5,0,l*.4,s*.025,0,0,7);g.fill();g.restore()}g.restore();
}
// Mitte der Gegnergruppe am Boden
function ulMitte(ens){return[ens.reduce((a,e)=>a+eF(e)[0],0)/ens.length,ens.reduce((a,e)=>a+eF(e)[1],0)/ens.length]}

/* ---------- Einschub mit Porträt ---------- */
async function lbCut(u){
  const[c,d2]=UL_FARBE[lbId(u)]||UL_FARBE.kael,d=el('lbcut',`<canvas class="por" width="64" height="60"></canvas><div><small>${esc(gT(u.n))}</small><b>${esc(gT(LB[lbId(u)].n))}</b></div>`);
  d.style.setProperty('--uf',c);d.style.setProperty('--ud',d2);
  if(!lebendig(d.querySelector('canvas'),{o:lookOf(u)},{ex:'wuetend',stark:1,ruf:1}))drawPortrait(d.querySelector('canvas'),{o:lookOf(u)},0,'wuetend');sfx('lvl');buzzL();ulBlitz(260,c,.6);
  await sleep(1150);d.classList.add('out');setTimeout(()=>d.remove(),260);
}

/* ---------- Bewegung und Werte ---------- */
const lbd=(u,t,m)=>Math.max(1,Math.round((u.st.atk*m*rnd(.92,1.08)-t.st.def*.5)*bufM(u,t)));
const setBuf=(t,k,n)=>{t.buf=t.buf||{};t.buf[k]=n};
async function lbHin(u,x,y,ms){const i=B.pa.indexOf(u),[px,py]=pPos(i),x0=u.ox||0,y0=u.oy||0,dx=x-(px+12),dy=Math.max(-60,Math.min(60,y-(py+32)));await anim(ms,k=>{u.ox=x0+(dx-x0)*k;u.oy=y0+(dy-y0)*k},EASE.io)}
// Heiler treten für ihren großen Moment in die Mitte und schweben dort
async function lbVor(u){u.cast=1;await lbHin(u,188,128,420);const y0=u.oy;u.schwebt=1;ulBild(3000,k=>{if(u.schwebt)u.oy=y0-10*Math.sin(Math.min(1,k*3)*Math.PI/2)-Math.sin(now/260)*2});}
async function lbHeim(u,ms=360){const x0=u.ox||0,y0=u.oy||0,r0=u.rot||0;u.pose=null;u.run=1;u.back=1;await anim(ms,k=>{u.ox=x0*(1-k);u.oy=y0*(1-k);u.rot=r0*(1-k)});u.ox=0;u.oy=0;u.rot=0;u.run=0;u.back=0}
// Schattenwolf als Silhouette, läuft nach links
function schattenWolf(x,y,t,s=1){const a=Math.sin(t)*3|0;g.save();g.translate(Math.round(x),Math.round(y));g.scale(s,s);
  for(const[d,c]of[[1,'#a89cff'],[0,'#1c1638']]){g.fillStyle=c;g.fillRect(0,-10-d,18,6);g.fillRect(-5,-14-d,8,6);g.fillRect(-9,-11-d,5,3);g.fillRect(-3,-17-d,2,4);g.fillRect(1,-16-d,2,3);g.fillRect(17,-13-d,7,3)}
  for(const[o,q]of[[1,a],[4,-a],[12,-a],[15,a]])g.fillRect(o+q,-5,2,5);g.fillStyle='#ffd84a';g.fillRect(-4,-13,2,1);g.restore()}
// Riesiger Geisterwolf: Kopf im Profil nach links, das Maul öffnet sich um den Winkel m
// Farben: Rand, Kopf, Ohr, Wange, Schnauze, Auge
const UL_WOLF_NACHT=['#b8b0ff','#1c1640','#4a3f8c','#2c2460','#3a3074','#ffd84a'],UL_WOLF_GOLD=['#ffc850','#3a1810','#a85a20','#5a2814','#7a3c18','#ff4a2a'];
function ulWolfskopf(x,y,s,m,a,F=UL_WOLF_NACHT){
  g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
  const oben=[[112,-20],[86,-24],[62,-30],[52,-54],[38,-34],[16,-28],[-2,-17],[-34,-10],[-42,-4],[-40,3],[-10,5],[12,9],[70,24],[98,30],[86,16],[116,12],[92,2],[122,-6],[92,-12]],unten=[[14,6],[-8,8],[-32,9],[-35,14],[-10,20],[18,30],[60,40],[92,46],[80,32],[104,28],[78,10]];
  const teil=(P,r)=>{g.save();g.translate(14,6);g.rotate(r);g.translate(-14,-6);g.lineJoin='round';g.strokeStyle=F[0];g.lineWidth=3;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();ulVieleck(P,F[1]);};
  teil(unten,-m);for(let i=0;i<5;i++)ulVieleck([[-31+i*8,10],[-26+i*8,10],[-29+i*8,i?3:-1]],'#f4f0ff');g.restore();
  teil(oben,m*.4);ulVieleck([[52,-46],[42,-32],[56,-28]],F[2]);ulVieleck([[60,-20],[80,-10],[84,14],[40,0]],F[3]);ulVieleck([[-34,-9],[-2,-15],[14,-24],[4,-12],[-30,-5]],F[4]);
  for(let i=0;i<5;i++)ulVieleck([[-38+i*8,2],[-32+i*8,2],[-36+i*8,i?9:14]],'#ffffff');ulVieleck([[6,-18],[20,-19],[12,-12]],F[5]);g.fillStyle='#ffffff';g.fillRect(11,-18,3,3);g.fillStyle='#0a0618';g.fillRect(-43,-6,6,4);g.restore();
  g.restore();
}
// Ritterbanner mit Krone
function ulBanner(x,y,h,ph,a){
  g.globalAlpha=a;g.fillStyle='#3a2410';g.fillRect(x-1,y-h,3,h);g.fillStyle='#ffd060';g.fillRect(x-2,y-h-4,5,4);
  const w=22,t=Math.min(34,h*.7);for(let i=0;i<w;i++){const d=Math.round(Math.sin(now/130+i*.3+ph)*2.4*(i/w)),hh=t-(i%11<6?i%11:11-i%11);g.fillStyle=i<2||i>w-3?'#ffd060':Math.cos(now/130+i*.3+ph)>0?'#c8342c':'#96201f';g.fillRect(x+2+i,y-h+2+d,1,hh)}
  if(h<30)return;const d=Math.round(Math.sin(now/130+3.3+ph)*1.2);g.fillStyle='#ffd060';g.fillRect(x+8,y-h+14+d,10,4);for(const q of[0,4,8])g.fillRect(x+8+q,y-h+10+d,2,4);
}
// Lichtgestalt der Vergessenen mit Laterne
function ulGeist(x,y,s,i,a){
  const Y=Math.round(y+Math.sin(now/500+i)*1),b=s>1?9:7,h=s>1?16:12,X=Math.round(x);g.globalAlpha=a*.2;g.fillStyle='#a8c4ff';g.fillRect(X-2,Y-h-9,b+4,h+10);
  g.globalAlpha=a*.85;g.fillStyle='#9ab4ec';g.fillRect(X,Y-h,b,h);g.fillRect(X-1,Y-h*.45|0,b+2,h*.45|0);g.fillStyle='#e4eeff';g.fillRect(X+1,Y-h,2,h-2);g.fillRect(X+(b>>1)-2,Y-h-6,5,5);g.fillStyle=i%3?'#7088c8':'#e4eeff';g.fillRect(X+(b>>1)-2,Y-h-7,5,2);if(i%3===1)g.fillRect(X+(b>>1)+2,Y-h-6,2,6);
  if(i%2){g.globalAlpha=a;g.fillStyle='#ffe9a0';g.fillRect(X-4,Y-h+4,3,4);ulKreis(X-2.5,Y-h+6,6+Math.sin(now/120+i),'#ffd870',a*.25)}
}
// Hexe auf dem Besen, fliegt nach links
function ulHexe(x,y,s){g.save();g.translate(Math.round(x),Math.round(y));g.scale(s,s);const f='#0c0312',w=Math.sin(now/90+s*9)*1.5;
  g.fillStyle=f;g.fillRect(-13,3,24,1.5);ulVieleck([[10,3.5],[19,-1],[21,4],[19,8]],f);            // Besen
  ulVieleck([[-3,-6],[2,-6],[6,4],[-5,4]],f);ulVieleck([[1,-6],[12,-7+w],[15,-2+w],[8,1],[4,2]],f);  // Kleid und Umhang
  ulVieleck([[-3,-4],[-9,2],[-8,4],[-1,-1]],f);ulVieleck([[-4,3],[0,3],[-3,9],[-6,9]],f);          // Arm und Bein
  g.beginPath();g.arc(-1.5,-8.5,3,0,7);g.fill();ulVieleck([[-8,-10],[5,-11],[5,-10],[-8,-9]],f);ulVieleck([[-5,-10],[3,-11],[5,-19]],f);
  g.fillStyle='#c8ff5a';g.fillRect(-4,-9,1.2,1.2);g.restore()}
// Flamme aus drei Farbschichten, Spalte für Spalte mit züngelnden Spitzen
function ulFlamme(x,y,b,h,F,ph){const t=now/1000;
  for(const[f,c]of[[1,F[0]],[.72,F[1]],[.4,F[2]]]){const B_=b*f;g.fillStyle=c;
    for(let d=-Math.ceil(B_);d<=B_;d+=2){const q=d/B_,zunge=.7+.2*Math.sin(d*.34+t*9+ph)+.1*Math.sin(d*.8-t*15+ph*2),H_=h*f*(1-q*q)*zunge*1.1+3;
      for(let e=0;e<H_;e+=4){const wx=Math.sin(e*.05-t*11+ph)*b*.2*(e/h);g.fillRect(Math.round(x+d+wx),Math.round(y-e-4+q*q*-2),2,4)}}}
  for(let i=0;i<5;i++){const q=(t*1.3+i*.21+ph)%1;g.fillStyle=F[1+i%2];g.fillRect(Math.round(x+Math.sin(i*2.3+q*5)*b*.8),Math.round(y-h*(.5+q*.8)),2,2)}
}
/* ---------- Die Ultimates ---------- */
const LBK={
  // Sonnenurteil: Eine riesige Sonne mit dem Siegel geht auf, Schwerter aus Licht regnen, dann verbrennt alles im Strahl.
  async kael(u){
    ulBuehne(4300,['#1c0826','#6a1c1c','#e87820'],['#6a3010','#1c0a10'],(k,a)=>{const q=EASE.o(ulK(k,.04,.4)),r=10+q*24+ulK(k,.42,.52)*8;
      g.save();g.globalCompositeOperation='lighter';g.translate(104,118-q*70);g.rotate(now/5000);for(let i=0;i<14;i++){g.rotate(Math.PI/7);g.globalAlpha=a*.16;ulVieleck([[0,0],[-22,-260],[22,-260]],'#ffd070')}g.restore();
      ulSonne(104,118-q*70,r,a);ulBerge('#2a0c14',20,.6,a)});
    ulAura(u,'#ffe07a',1100);await castP(u,'#ffe07a');await sleep(420);
    const ens=aliveEn(),S_=[];ens.forEach(t=>{const[x,y]=eF(t);for(let i=0;i<5;i++)S_.push([x+rnd(-20,20)*Math.max(1,t.s*.7),y+rnd(-5,6)])});for(let i=0;i<9;i++)S_.push([rnd(8,190),rnd(104,166)]);
    S_.sort(()=>Math.random()-.5).forEach(([x,y],i)=>{ulBild(1500-i*26,k=>{const q=Math.min(1,k/.13),D=(1-q)*190,w=1.95;g.save();g.globalAlpha=ulA(k,.02,.2);if(q<1){g.globalAlpha=.5;ulVieleck([[x,y-D],[x+34,y-D-86],[x+38,y-D-84]],'#ffd070')}ulKlinge(x+D*.4,y-D,w,34,'#ffc040',2.6);if(q>=1&&k<.24){g.globalAlpha=1-ulK(k,.13,.24);g.strokeStyle='#fff4c0';g.lineWidth=2;g.beginPath();g.ellipse(x,y,k*70,k*22,0,0,7);g.stroke()}g.restore()},0,i*34)});
    shake(4,1000*spdF());await sleep(1080);
    ulBlitz(300,'#fff0b0',.7);for(const t of ens){const[x,y]=eF(t);ulSaeule(x,y-2,26+t.s*14,'#ffd050','#ff8a20',1200)}ulRisse(...ulMitte(ens),1500,'#ff9a30');
    await sleep(260);const[mx,my]=ulMitte(ens);
    for(const t of aliveEn())hurt(t,Math.round((u.st.atk*1.6+u.st.mag*1.6)*rnd(.95,1.05)),1,{heavy:1,el:'licht',crit:1});
    ulBlitz(520);ulWelle(mx,my,'#ffc040',210,900);ulWucht(mx,my-20,16,900);ulTruemmer(mx,my,34,['#ffffff','#ffe07a','#ffb040','#ff7a20']);
    await sleep(750);await uncastP(u);await sleep(520)},
  // Ewige Nacht (Letzte Dämmerung): Ein schwarzer Mond schiebt sich vor die Sonne, Sicheln aus Mondlicht regnen herab,
  // dann zerteilt eine einzige riesige Sichel das Bild. Schwächt alle Gegner.
  async ewigenacht(u){
    const ens=aliveEn(),[mx,my]=ulMitte(ens),MX=128,MY=40;
    ulBuehne(4900,['#02010a','#140a3a','#3c2478'],['#1a1238','#04020c'],(k,a)=>{const q=EASE.io(ulK(k,.05,.34)),tag=1-q;
      if(tag>0){g.globalAlpha=a*tag;const v=g.createLinearGradient(0,0,0,UL_BODEN);v.addColorStop(0,'#8a4a38');v.addColorStop(1,'#ffc070');g.fillStyle=v;g.fillRect(-60,-60,W+120,UL_BODEN+60)}
      ulSternhimmel(a*q);
      // Strahlenkranz, der erst bei voller Finsternis aufflammt
      g.save();g.globalCompositeOperation='lighter';g.translate(MX,MY);g.rotate(now/6000);for(let i=0;i<20;i++){g.rotate(Math.PI/10);g.globalAlpha=a*q*.16;ulVieleck([[0,0],[-12,-(150+40*Math.sin(now/200+i*2))],[12,-(150+40*Math.sin(now/200+i*2))]],i%2?'#8a60ff':'#5a3ac0')}g.restore();
      ulKreis(MX,MY,44,'#7a50e0',a*q*.25);ulKreis(MX,MY,27+Math.sin(now/90)*q,q>.9?'#efe8ff':'#ffe08a',a);
      g.save();g.beginPath();g.rect(-60,-60,W+120,UL_BODEN+60);g.clip();ulKreis(MX+64*(1-q),MY-34*(1-q),25.5,'#04020a',a*Math.min(1,q*4));g.restore();
      ulBerge('#0a0620',26,1.9,a)});
    ulAura(u,'#a080ff',1300);await castP(u,'#a080ff');await sleep(820);
    // Sichelregen
    const SI=[];for(const t of ens){const[x,y]=eF(t);for(let i=0;i<4;i++)SI.push([x+rnd(-22,22)*Math.max(1,t.s*.7),y+rnd(-6,6)])}for(let i=0;i<8;i++)SI.push([rnd(10,190),rnd(104,166)]);
    SI.sort(()=>Math.random()-.5).forEach(([x,y],i)=>ulBild(1000,k=>{const q=Math.min(1,k/.26),D=(1-q)*180,w=q<1?now/60+i:.5+i;g.save();g.globalAlpha=ulA(k,.03,.35);
      if(q<1){g.globalAlpha=.4;ulVieleck([[x+D*.5-3,y-8-D],[x+D*.5+42,y-8-D-80],[x+D*.5+46,y-8-D-76]],'#8a60ff');g.globalAlpha=1}
      ulSichel(x+D*.5,y-8-D,13,w,'#7a50e0');ulSichel(x+D*.5-Math.cos(w)*.8,y-8-D-Math.sin(w)*.8,11,w,'#f0eaff');g.restore();
      if(q>=1&&k<.5){g.save();g.globalAlpha=1-ulK(k,.26,.5);g.strokeStyle='#c8b0ff';g.lineWidth=2;g.beginPath();g.ellipse(x,y,(k-.26)*90,(k-.26)*28,0,0,7);g.stroke();g.restore()}},0,i*36));
    shake(4,900*spdF());await sleep(1080);await uncastP(u);
    // Alles wird schwarz, nur der Ring des Mondes bleibt
    u.pose='wind';ulBild(620,k=>{g.save();g.globalAlpha=ulA(k,.2,.06)*.95;ulVoll('#020108');const a=ulA(k,.15,.06);g.globalCompositeOperation='lighter';for(const[r,l,al]of[[29,9,.25],[27,4,.6],[26,1.5,1]]){g.globalAlpha=a*al;g.strokeStyle=l<2?'#ffffff':'#a080ff';g.lineWidth=l;g.beginPath();g.arc(MX,MY,r,0,7);g.stroke()}g.restore()});
    await sleep(560);u.pose='strike';u.run=1;await lbHin(u,Math.max(24,mx-84),my,110);u.run=0;
    // Die große Sichel
    ulBild(720,k=>{const kopf=EASE.o(Math.min(1,k*3.2)),fuss=EASE.io(ulK(k,.28,1)),N=26,R=118,a0=-2.75,a1=.75;g.save();g.globalCompositeOperation='lighter';
      for(const[f,c,al]of[[1.7,'#5a3ac0',.35],[1,'#a080ff',.9],[.45,'#ffffff',1]]){const A=[],I=[];for(let i=0;i<=N;i++){const w=a0+(a1-a0)*(fuss+(kopf-fuss)*i/N),b=34*f*Math.sin(Math.PI*Math.pow(i/N,1.5)),X=mx-14,Y=my+6;A.push([X+Math.cos(w)*(R+b*.4),Y+Math.sin(w)*(R+b*.4)*.92]);I.unshift([X+Math.cos(w)*(R-b),Y+Math.sin(w)*(R-b)*.92])}g.globalAlpha=al*(1-ulK(k,.6,1));ulVieleck(A.concat(I),c)}g.restore()});
    await sleep(150);ulSpalt(mx,my-22,-.5,12,900,'#a080ff');ulBlitz(420,'#d8c8ff',.85);
    const n=isNight()?1.1:1;
    for(const t of aliveEn()){const[x,y]=eC(t);hurt(t,Math.round((u.st.atk*1.6+u.st.mag*1.6)*n*rnd(.95,1.05)),1,{heavy:1,crit:1});if(t.hp>0){setBuf(t,'schwach',3);fx(x,y-t.s*10-8,'Angriff ↓','#d0c0ff')}}
    ulWelle(mx,my,'#a080ff',220,900);ulWucht(mx,my-20,16,900);ulTruemmer(mx,my-8,36,['#1a0e30','#8a5ad0','#ece8ff','#5a3aa0']);
    await sleep(950);await lbHeim(u);await sleep(250)},
  // Weltenbaum (Alter Kreis): Ein uralter Baum wächst in den Himmel, seine Wurzeln brechen unter den Gegnern hervor,
  // dann fallen Blüten auf die Gruppe und heilen sie.
  async weltenbaum(u){
    const ens=aliveEn(),[mx,my]=ulMitte(ens),BX=170,AE=[];
    // Äste: [Anfang, Ende, Dicke, Zeitpunkt]
    const ast=(x,y,w,l,d,z)=>{const X=x+Math.cos(w)*l,Y=y+Math.sin(w)*l;AE.push([x,y,X,Y,d,z]);if(z<5){ast(X,Y,w-rnd(.34,.6)*(z?.8:1.5),l*rnd(.8,.98),d*.62,z+1);ast(X,Y,w+rnd(.34,.6)*(z?.8:1.5),l*rnd(.8,.98),d*.62,z+1)}};ast(BX,UL_BODEN-14,-1.57,24,19,0);
    const LB_=AE.filter(e=>e[5]>=3).map(e=>[e[2],Math.min(46,e[3]),rnd(9,16),rnd(0,6)]).sort((a,b)=>b[1]-a[1]);
    ulBuehne(5300,['#0c2a30','#2a6a4a','#d8e890'],['#3a6a30','#10240c'],(k,a)=>{const q=ulK(k,.05,.42);
      g.save();g.globalCompositeOperation='lighter';g.translate(BX,40);g.rotate(Math.sin(now/3000)*.08);for(let i=0;i<16;i++){g.rotate(Math.PI/8);g.globalAlpha=a*q*.13;ulVieleck([[0,0],[-16,-300],[16,-300]],i%2?'#e8ffb0':'#8ae08a')}g.restore();
      ulBerge('#1c4a38',30,3.4,a);g.globalAlpha=a;g.fillStyle='#143424';for(let i=0;i<30;i++){const x=i*13-20,h=9+(i*7%11);ulVieleck([[x-6,UL_BODEN+2],[x,UL_BODEN-h],[x+6,UL_BODEN+2]],'#143424')}
      // Krone hinten, Stamm und Äste, Krone vorn
      const laub=(c,d,f)=>LB_.forEach(([x,y,r,p],i)=>{const w=ulK(q,.5+(i%9)*.035,.8+(i%9)*.02);if(w>0)ulKreis(x+d+Math.sin(now/500+p),y+d*.6,r*w*f,c,a)});
      laub('#123c22',4,1.2);g.globalAlpha=a;g.lineCap='round';for(const[c,s,o]of[['#24140a',3,0],['#6a4424',0,0],['#a87a48',-.7,-1.2]])for(const[x,y,X,Y,d,z]of AE){const w=ulK(q,z*.11,z*.11+.2);if(w<=0||s<0&&d<2)continue;g.strokeStyle=c;g.lineWidth=Math.max(.8,(s<0?d*.3:d+s)*Math.min(1,.4+q));g.beginPath();g.moveTo(x+o,y);g.lineTo(x+(X-x)*w+o,y+(Y-y)*w);g.stroke()}
      const b=Math.min(1,q*3);ulVieleck([[BX-46*b,UL_BODEN+3],[BX-20*b,UL_BODEN-5],[BX-12*b,UL_BODEN-16*b],[BX-9*b,UL_BODEN-34*b],[BX+9*b,UL_BODEN-34*b],[BX+12*b,UL_BODEN-16*b],[BX+21*b,UL_BODEN-5],[BX+48*b,UL_BODEN+3]],'#5a3a20');for(const[d,c]of[[-7,'#a87a48'],[-2,'#7a5230'],[4,'#3a2412'],[8,'#3a2412']])ulVieleck([[BX+d*2.6*b,UL_BODEN+3],[BX+d*b,UL_BODEN-14*b],[BX+d*.9*b,UL_BODEN-36*b],[BX+(d*.9+1.4)*b,UL_BODEN-36*b],[BX+(d+1.8)*b,UL_BODEN-14*b],[BX+(d*2.6+4)*b,UL_BODEN+3]],c);
      LB_.forEach(([x,y,r,p],i)=>{const w=ulK(q,.5+(i%9)*.035,.8+(i%9)*.02);if(w<=0)return;const X=x+Math.sin(now/500+p);for(const[f,c,o]of[[.92,'#1c5a2c',0],[.72,'#2f7a34',1.6],[.42,'#5aa844',3.4]])ulKreis(X-o,y-o,r*w*f,c,a)});LB_.forEach(([x,y,r,p],i)=>{if(i%2)return;const w=ulK(q,.85,1);g.globalAlpha=a*w*(.6+.4*Math.sin(now/200+p));g.fillStyle=i%4?'#ffd0e0':'#fff8c0';g.fillRect(Math.round(x+Math.sin(p)*5),Math.round(y+Math.cos(p)*5),2,2)})});
    ulAura(u,'#a8e07a',1300);await castP(u,'#8ad06a');shake(3,1200*spdF());
    // Blätter im Wind
    const BL=Array.from({length:60},()=>[rnd(-20,340),rnd(0,.6),rnd(.7,1.3),rnd(0,6)]);
    ulBild(4000,k=>{g.save();for(const[x,d,v,p]of BL){const q=(k-d)/.4*v;if(q<0||q>1)continue;g.save();g.globalAlpha=Math.sin(q*Math.PI);g.translate(x-q*70+Math.sin(q*7+p)*8,q*180);g.rotate(q*7+p);ulVieleck([[0,-4],[2,0],[0,4],[-2,0]],p>4.4?'#ffc8dc':p>2?'#8ad85a':'#4a9a3a');g.restore()}g.restore()});
    await sleep(1250);
    // Wurzeln laufen durch den Boden auf die Gegner zu
    ulRisse(mx,my,1900,'#8ae05a',12,120);ens.forEach((t,i)=>{const[x,y]=eF(t);tkRanke(q=>[BX+10+(x-BX-10)*q,UL_BODEN+6+(y-UL_BODEN-6)*q+Math.sin(q*9+i)*7],1700,{br:5,hinten:1,warten:i*60})});
    shake(6,500*spdF());await sleep(620);
    for(const t of ens){const[x,y]=eF(t);for(let i=0;i<5;i++){const v=(i-2)*9*Math.max(1,t.s*.7),h=(74-Math.abs(i-2)*15)*(1+t.s*.1);tkRanke(q=>[x+v*(1.3-q*.9)+Math.sin(q*5+i)*5,y+4-q*h],1500,{br:6.4-Math.abs(i-2)*.8,warten:i*30,hinten:i%2})}}
    await sleep(260);ulBlitz(380,'#e8ffd0',.8);
    for(const t of aliveEn())hurt(t,Math.round((u.st.atk*1.35+u.st.mag*1.35)*rnd(.95,1.05)),1,{heavy:1,crit:1});
    ulWelle(mx,my,'#a8e07a',210,900);ulWucht(mx,my-20,15,900);ulTruemmer(mx,my,38,['#5a3a20','#8a6238','#8ad85a','#d8f0a0']);
    await sleep(700);
    for(const m of alivePa()){const v=Math.min(stats(m).mhp-m.hp,Math.round(stats(m).mhp*.25)),[x,y]=pC(m);delete m.sts;tkHeilung(x,y,'#8ad86a','#f0ffd8','blatt');tkHeilung(x,y,'#ffb8d0','#ffffff','bluete',1150,0);if(v>0)m.hp+=v;healFx(m,Math.max(0,v));await sleep(90)}
    await sleep(700);await uncastP(u);await sleep(300)},
  // Blutmond (Wolfsgestalt): Ein Sprung vor den roten Mond, ein Geheul, dann jagt der Halbwolf durch die Reihen
  // und reißt mit einem Hieb das ganze Bild auf. Ein Teil des Schadens heilt.
  async halbwolf(u){
    const ens=aliveEn(),[mx,my]=ulMitte(ens),[px,py]=pPos(B.pa.indexOf(u)),bei=(x,y)=>[x-(px+12),y-(py+32)],D=ens.map(t=>[t,lbd(u,t,2.2)]);let sum=0;
    const zu=async(x,y,ms,e)=>{const[tx,ty]=bei(x,y),x0=u.ox||0,y0=u.oy||0;u.back=tx>x0;await anim(ms,k=>{u.ox=x0+(tx-x0)*k;u.oy=y0+(ty-y0)*k},e||EASE.io)};
    const treffer=(t,d,o)=>{if(t.hp<=0)return;const h=t.hp;hurt(t,Math.max(1,Math.round(d)),1,o);sum+=h-t.hp};
    ulBuehne(5900,['#080204','#4a0812','#b82a1c'],['#4a1014','#0c0406'],(k,a)=>{const r=20+EASE.o(ulK(k,.02,.3))*30+Math.sin(now/240)*1.2;
      g.save();g.globalCompositeOperation='lighter';g.translate(166,50);g.rotate(now/7000);for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.globalAlpha=a*.13;ulVieleck([[0,0],[-24,-280],[24,-280]],'#ff3a28')}g.restore();
      ulMond(166,50,r,a,['#ff5a40','#b01c20','#ff3020']);for(let i=0;i<6;i++){const x=(i*79+now/26)%430-55;g.globalAlpha=a*.55;g.fillStyle='#160308';g.beginPath();g.ellipse(x,14+i*13,48,3.5,0,0,7);g.fill()}
      ulBerge('#200509',34,.9,a);g.globalAlpha=a;ulVieleck([[-60,UL_BODEN+2],[-60,58],[18,66],[36,78],[52,UL_BODEN+2]],'#120306');ulVieleck([[270,UL_BODEN+2],[286,70],[312,60],[380,50],[380,UL_BODEN+2]],'#120306')});
    const GL=Array.from({length:60},()=>[rnd(-10,330),rnd(0,1),rnd(.6,1.5)]);
    ulBild(5700,k=>{const a=ulA(k,.1,.12);g.save();for(const[x,d,v]of GL){const q=(d+now/2600*v)%1;g.globalAlpha=a*Math.sin(q*Math.PI);g.fillStyle=v>1?'#ffb050':'#ff4a28';g.fillRect(Math.round(x+Math.sin(q*7+x)*8),Math.round(178-q*180),v>1.2?2:1,2)}g.restore()});
    ulAura(u,'#ff5a30',1000);u.pose='wind';await sleep(700);
    // Sprung vor den Mond
    fxImpact(px+12,py+30,'#ff8a40',true);ulWelle(px+12,py+32,'#ff5a30',90,500);shake(5,240);u.run=1;u.pose=null;await zu(166,70,380,EASE.o);u.run=0;u.back=0;u.pose='cast';
    const rufe=x=>ulBild(900,k=>{g.save();g.globalAlpha=(1-k)*.85;g.strokeStyle=x%2?'#ffd080':'#ff5a40';g.lineWidth=5*(1-k)+.5;g.beginPath();g.arc(162,46,8+k*220,0,7);g.stroke();g.restore()},0,x*150);
    for(let i=0;i<5;i++)rufe(i);shake(7,900*spdF());sfx('blip');await sleep(850);
    // Jagd: von Seite zu Seite durch die Reihen, dreimal
    ulBlitz(240,'#ff5a30',.55);u.pose='strike';
    for(let n=0;n<6;n++){const t=ens[n%ens.length],[x,y]=eC(t),li=n%2,Y=Math.max(70,Math.min(176,my+[-34,14,-10,26,-26,6][n]));
      await zu(li?mx+92:mx-84,Y,95,EASE.l);ulSchnitt(mx,Y-14,(li?-1:1)*rnd(.08,.4),n%2?'#ffb040':'#ff3a28',4,300);fxPranke(x,y,n%2?'#f0b020':'#ff3a28',li?-1:1,1+t.s*.25);wgFell(x,y,10);
      if(n%2)for(const[e,d]of D){const[ex,ey]=eC(e);if(e.hp>0)burst(ex,ey,8,['#ff3a28','#ffb040','#ffffff'],{vmin:50,vmax:160});treffer(e,d*.15,{})}shake(5,140);await sleep(45)}
    // Stille, zwei Augen im Dunkeln, dann der letzte Hieb
    u.pose='wind';await zu(mx+104,Math.min(150,my),150);u.back=0;
    ulBild(620,k=>{g.save();g.globalAlpha=ulA(k,.18,.06)*.95;ulVoll('#050102');const q=EASE.o(ulK(k,.2,.5));g.globalAlpha=ulA(k,.25,.06);for(const s of[-1,1]){g.save();g.translate(178+s*62,72);g.scale(s*1.7,1.7);ulVieleck([[-26,9*q],[-8,-4*q],[24,-15*q],[14,6*q],[-6,11*q]],'#ff3a18');ulVieleck([[-18,6*q],[-4,-3*q],[18,-10*q],[10,4*q]],'#ffc040');ulVieleck([[-2,-7*q],[3,0],[-1,8*q],[-5,0]],'#200404');g.restore()}g.restore()});
    await sleep(600);u.pose='strike';await zu(Math.max(18,mx-88),Math.min(172,my+8),90,EASE.l);
    ulKlauenriss(Math.max(110,mx+16),82,1350,'#ff2a18');ulBlitz(360,'#ffe0c0',.9);ulRisse(mx,my,1500,'#ff3a20',12,130);
    for(const[t,d]of D){const[x,y]=eC(t);wgFell(x,y,16);treffer(t,d*.55,{heavy:1,crit:1})}
    ulWelle(mx,my,'#ff5a30',230,900);ulWucht(mx,my-20,18,1000,.2);ulTruemmer(mx,my-10,40,['#ff3a28','#ffb040','#ffffff','#7a0c18']);
    await sleep(950);u.pose=null;await lbHeim(u);
    const v=Math.min(u.st.mhp-u.hp,Math.round(sum*.15));if(u.hp>0&&v>0){u.hp+=v;const[x,y]=pC(u);fxHeal(x,y,'#ff9aa8');healFx(u,v)}
    await sleep(450)},
  // Morgenröte: Die Nacht reißt auf, die Sonne steigt über den Bergen, Lyra breitet Flügel aus Licht aus.
  async lyra(u){
    ulBuehne(4700,['#3a2a6a','#d85a72','#ffd890'],['#a05048','#3a1c34'],(k,a)=>{const q=EASE.o(ulK(k,.06,.5)),y=UL_BODEN+30-q*42;g.globalAlpha=a*(1-q);g.fillStyle='#0a0820';g.fillRect(-60,-60,W+120,H);ulSternhimmel(a*(1-q));
      g.save();g.globalCompositeOperation='lighter';g.translate(130,y);g.rotate(Math.sin(now/3000)*.1);for(let i=0;i<18;i++){g.rotate(Math.PI/9);g.globalAlpha=a*q*.17;ulVieleck([[0,0],[-15,-280],[15,-280]],i%2?'#ffe0a0':'#ff9a90')}g.restore();
      for(const[r,c,al]of[[46,'#ffb070',.3],[34,'#ffd890',.6],[26,'#fff4d0',1]])ulKreis(130,y,r,c,a*al);
      for(let i=0;i<6;i++){const x=(i*67+now/70)%400-40;g.globalAlpha=a*.4*q;g.fillStyle=i%2?'#ffd0c0':'#ff9aa0';g.beginPath();g.ellipse(x,16+i*9,34,3,0,0,7);g.fill()}
      ulBerge('#6a2c50',34,1.2,a);ulBerge('#40183c',18,2.4,a)});
    ulBild(2750,k=>{const[x,y]=pC(u);ulFluegel(x,y-4,84,EASE.o(ulK(k,.02,.3))*(1+.05*Math.sin(now/200)),'#ffb090',ulA(k,.08,.25))},1,900);
    ulAura(u,'#ffc0a0',1100);await castP(u,'#ffc0a0');await lbVor(u);await sleep(520);
    ulFedern('#ffe0d0',44,2300);ulBlitz(700,'#fff0d8',.8);await lbSegen(u,['#ffb090','#ffe07a','#ffffff'],'#ffc090','#ff7a60');
    await sleep(1450);u.cast=0;delete u.schwebt;await lbHeim(u);B.dimT=0},
  // Sternenmantel: Der Nachthimmel öffnet sich, Sternbilder leuchten auf, Sterne hüllen die Gruppe ein.
  async ivette(u){
    const SB=[[40,58],[66,30],[98,42],[128,20],[158,38],[192,26],[222,50],[256,24],[286,44]],SN=Array.from({length:16},()=>[rnd(20,340),rnd(-50,20),rnd(0,.7)]);
    ulBuehne(4700,['#050820','#16246a','#5a4aa8'],['#28306a','#0a0c24'],(k,a)=>{ulSternhimmel(a);
      g.save();g.globalCompositeOperation='lighter';for(let j=0;j<3;j++)for(let x=-10;x<W+10;x+=4){const y=34+j*12+Math.sin(x*.02+now/900+j)*13,h=20+Math.sin(x*.05+now/500+j*2)*9;g.globalAlpha=a*.15;g.fillStyle=['#50ffc8','#60a8ff','#c080ff'][j];g.fillRect(x,y-h/2,4,h);g.globalAlpha=a*.2;g.fillRect(x,y+h*.2,4,4)}g.restore();
      const q=ulK(k,.12,.42)*(SB.length-1);g.save();g.globalAlpha=a*.9;g.strokeStyle='#cfe0ff';g.lineWidth=1;g.beginPath();SB.forEach(([x,y],i)=>{if(i>q+1)return;const f=Math.min(1,q-i+1),p=SB[i-1];i?g.lineTo(p[0]+(x-p[0])*f,p[1]+(y-p[1])*f):g.moveTo(x,y)});g.stroke();SB.forEach(([x,y],i)=>{if(i>q)return;const s=5+Math.sin(now/110+i)*2;g.fillStyle='#ffffff';g.fillRect(x-s,y,s*2+1,1);g.fillRect(x,y-s,1,s*2+1);ulKreis(x+.5,y+.5,2.5,'#ffffff',a)});g.restore();
      for(const[x,y,d]of SN){const f=(k-d)/.14;if(f<0||f>1)continue;g.globalAlpha=a*(1-f);ulVieleck([[x-f*110,y+f*80],[x-f*110+40,y+f*80-31],[x-f*110+42,y+f*80-28]],'#e0ecff')}
      ulBerge('#0c1238',22,3.1,a)});
    ulAura(u,'#c0d8ff',1100);await castP(u,'#c0d8ff');await lbVor(u);await sleep(420);
    // Ein Mantel aus Sternen kreist um jeden Verbündeten
    ulBild(2300,k=>{const a=ulA(k,.1,.25);g.save();g.globalCompositeOperation='lighter';for(const m of B.pa){const[x,y]=pC(m);ulKreis(x,y,19,'#4060d0',a*.24);for(let i=0;i<26;i++){const w=i*.95+now/330,h=(i/26)*46-26,r=20-Math.abs(h)*.24,v=Math.sin(w);g.globalAlpha=a*(.6+.4*v);g.fillStyle=i%3?'#a8c4ff':'#ffffff';const X=Math.round(x+Math.cos(w)*r),Y=Math.round(y+h+v*4);g.fillRect(X,Y,2,2);if(i%5===0){g.fillRect(X-2,Y,6,1);g.fillRect(X,Y-2,1,6)}}}g.restore()});
    ulBlitz(650,'#d8e4ff',.75);await lbSegen(u,['#c0d8ff','#e8f0ff','#8aa8ff'],'#c0d8ff','#5070e0');
    await sleep(1450);u.cast=0;delete u.schwebt;await lbHeim(u);B.dimT=0},
  // Walpurgisnacht: Blutmond, Hexen auf Besen, ein Bannkreis unter den Gegnern und ein Meer aus Hexenfeuer.
  async morla(u){
    const HX=Array.from({length:6},(_,i)=>[i*.07,[30,58,20,46,66,34][i],rnd(.9,1.35),i]);
    ulBuehne(4400,['#0c0414','#3c0c40','#8a2450'],['#3a1040','#0c0414'],(k,a)=>{ulMond(110,42,30+ulK(k,0,.3)*6,a,['#ff7a6a','#d04a50','#ff4a6a']);
      for(let i=0;i<7;i++){const x=(i*61+now/38)%420-50;g.globalAlpha=a*.5;g.fillStyle='#1c0824';g.beginPath();g.ellipse(x,18+i*10,40,4,0,0,7);g.fill()}
      g.globalAlpha=a;for(const[d,y,s,i]of HX){const q=(k-d)/.6;if(q<0||q>1)continue;ulHexe(W+30-q*(W+70),y+Math.sin(q*9+i)*7,s)}
      g.globalAlpha=a;g.strokeStyle='#0c0410';g.lineCap='round';const ast=(x,y,w,l,d)=>{const X=x+Math.cos(w)*l,Y=y+Math.sin(w)*l;g.lineWidth=d;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();if(d>.8){ast(X,Y,w-.5,l*.72,d*.62);ast(X,Y,w+.62,l*.66,d*.62)}};for(const[x,l,w]of[[8,17,-1.5],[62,10,-1.7],[176,12,-1.45],[214,19,-1.65],[262,13,-1.4],[306,20,-1.6]])ast(x,UL_BODEN+2,w,l,4.5)});
    const ens=aliveEn(),[mx,my]=ulMitte(ens);
    ulAura(u,'#b070ff',1100);await castP(u,'#b070ff');ulBannkreis(mx,my,104,'#c060ff',3100);await sleep(800);
    for(const t of ens){const[x,y]=eF(t);for(let i=0;i<4;i++){const dx=(i-1.5)*13*Math.max(1,t.s*.8),h=rnd(46,78)*(1+t.s*.14),F=i%2?['#5a18a0','#c050ff','#ffd0ff']:['#187a30','#7aff5a','#f0ffc0'];ulBild(1500,k=>{g.save();g.globalAlpha=.85;ulFlamme(x+dx,y+3+(i%2)*3,9+t.s*2,h*ulA(k,.15,.3),F,i+x);g.restore()},!(i%2),i*70)}shake(6,300);await sleep(110)}
    await sleep(480);
    // Das Feuer schlägt zu einer einzigen Säule zusammen
    ulBild(1150,k=>{const q=ulA(k,.12,.4);g.save();g.globalAlpha=.92;for(const[dx,h,F]of[[-34,104,['#187a30','#7aff5a','#f0ffc0']],[34,110,['#a02860','#ff6a40','#ffe0a0']],[0,150,['#5a18a0','#c050ff','#ffe8ff']]])ulFlamme(mx+dx,my+6,28*q,h*q,F,dx);g.restore()});
    ulBlitz(420,'#f0c0ff',.8);await sleep(230);
    for(const t of aliveEn()){hurt(t,Math.round(u.st.mag*3.2*rnd(.95,1.05)),1,{heavy:1,el:'feuer',crit:1});if(t.hp>0)addSt(t,'gift',1,1)}
    ulWelle(mx,my,'#c060ff',200,900);ulWucht(mx,my-20,16,900);ulTruemmer(mx,my-10,34,['#c060ff','#7aff5a','#ff8a40','#ffffff']);
    await sleep(850);await uncastP(u);await sleep(450)},
  // Bergbrecher: Brann springt aus dem Bild, stürzt wie ein Komet herab, Felsnadeln brechen aus dem Boden.
  // Trifft alle, bricht ihre Deckung, kann betäuben.
  async brann(u){
    const ens=aliveEn(),[cx,cy]=ulMitte(ens),[px,py]=pPos(B.pa.indexOf(u)),dx=cx+14-(px+12),dy=Math.max(-50,Math.min(50,cy-(py+32)));let auf=0;
    ulBuehne(3900,['#281410','#7a3418','#f0a050'],['#7a5030','#24140e'],(k,a)=>{ulBerge('#8a4424',46,1.9,a);
      // Der große Berg im Hintergrund bricht beim Einschlag entzwei
      const o=auf?Math.min(1,(now-auf)/500)*16:0;for(const v of[-1,1]){g.save();g.translate(150+v*o,UL_BODEN+o*.4);g.rotate(v*o*.012);g.globalAlpha=a;ulVieleck(v<0?[[0,4],[-92,4],[-60,-30],[-36,-44],[-16,-70],[0,-78],[4,-50],[-5,-26]]:[[0,4],[-5,-26],[4,-50],[0,-78],[14,-64],[34,-50],[52,-22],[86,4]],v<0?'#5a2c1c':'#3c1a14');ulVieleck(v<0?[[0,-78],[-16,-70],[-26,-56],[-12,-60],[2,-62]]:[[0,-78],[14,-64],[24,-57],[12,-60],[2,-62]],'#ffe0c0');g.restore()}
      if(o){g.save();g.globalAlpha=a*.8;g.globalCompositeOperation='lighter';ulVieleck([[150-o,UL_BODEN],[152,UL_BODEN-66],[150+o,UL_BODEN]],'#ff9a30');g.restore()}ulBerge('#2c140e',14,.4,a)});
    ulAura(u,'#ffb060',650);u.pose='wind';await sleep(560);
    fxImpact(px+12,py+30,'#ffd080',true);shake(5,260);u.run=1;
    await anim(330,k=>{u.ox=dx*.55*k;u.oy=-230*k;u.rot=-.45*k},EASE.o);
    // Schatten am Boden wächst, dann der Sturz
    ulBild(620,k=>{g.save();g.globalAlpha=.2+.5*k;g.fillStyle='#000000';g.beginPath();g.ellipse(cx,cy,10+44*k,3+13*k,0,0,7);g.fill();g.restore()},1);await sleep(430);
    u.pose='strike';
    ulBild(230,()=>{const x=px+12+(u.ox||0),y=py+16+(u.oy||0);g.save();g.globalCompositeOperation='lighter';for(const[b,l,c]of[[26,130,'#ff5a10'],[17,100,'#ffa030'],[9,70,'#fff0b0']]){g.globalAlpha=.7;ulVieleck([[x-b,y],[x+b,y],[x+l*.22,y-l]],c);g.beginPath();g.arc(x,y,b,0,Math.PI);g.fill()}g.restore()});
    await anim(230,k=>{u.ox=dx*(.55+.45*k);u.oy=dy-230*(1-k);u.rot=-.45+.9*k},EASE.i);
    auf=now;ulBlitz(480,'#fff0d0');ulRisse(cx,cy,2100,'#ff7a20',13,150);ulWelle(cx,cy,'#ffb060',230,900);
    for(let i=0;i<9;i++){const w=i/9*Math.PI*2+.3,r=rnd(44,72);ulFels(cx+Math.cos(w)*r,cy+Math.sin(w)*r*.4,rnd(34,64),rnd(7,12),1700,Math.sin(w)<.35,60+i*22)}
    ens.forEach((t,i)=>{const[x,y]=eF(t);ulFels(x-t.s*9,y+1,30+t.s*14,8+t.s*2,1500,1,40+i*40);ulFels(x+t.s*9,y-3,38+t.s*14,8+t.s*2,1500,1,70+i*40)});
    for(const t of ens){hurt(t,lbd(u,t,2.4),1,{heavy:1,crit:1});if(t.hp>0){setBuf(t,'mark',3);const[x,y]=eC(t);fx(x,y-t.s*10-8,'Deckung bricht','#ffd080');if(Math.random()<.45)addSt(t,'schlaf',1,1)}}
    ulTruemmer(cx,cy,40,['#8a6a4a','#5a442e','#c0a080','#ff9a40'],1.1);ulWucht(cx,cy-10,18,1000,.22);
    await sleep(1050);await lbHeim(u,400);await sleep(200)},
  // Klingensturm: sieben Hiebe zwischen den Gegnern, um sie herum ein Wirbel aus Klingen, zuletzt ein Kreuzschnitt durchs ganze Bild. Vergiftet.
  async sigrun(u){
    const[mx,my]=ulMitte(aliveEn()),RG=Array.from({length:70},()=>[rnd(-20,360),rnd(0,200),rnd(.7,1.4)]);
    ulBuehne(3700,['#060c1c','#1c4460','#7ab0c8'],['#28485a','#0a1420'],(k,a)=>{for(let i=0;i<9;i++){const x=(i*53-now/14*(1+i%3*.4))%440;g.globalAlpha=a*.55;g.fillStyle=i%2?'#122c40':'#0a1a2a';g.beginPath();g.ellipse((x+440)%440-50,8+i*7,48,9,0,0,7);g.fill()}ulBerge('#0c2030',26,2.2,a)});
    ulBild(3500,k=>{const a=ulA(k,.1,.15);g.save();g.globalAlpha=a*.4;g.strokeStyle='#d0ecff';g.lineWidth=1;g.beginPath();for(const[x,y,v]of RG){const X=(x-now*.5*v%380+760)%380-20;g.moveTo(X,y);g.lineTo(X+16*v,y-3)}g.stroke();g.restore()});
    // Wirbel: hintere Klingen hinter den Gegnern, vordere davor
    for(const vorn of[0,1])ulBild(2350,k=>{const a=ulA(k,.15,.12),r=66+8*Math.sin(now/200);g.save();for(let i=0;i<14;i++){const w=i/14*Math.PI*2-now/170,s=Math.sin(w);if((s>0)!==!!vorn)continue;g.globalAlpha=a*(.6+.4*s);ulKlinge(mx+Math.cos(w)*r,my-22+s*r*.34-(i%3)*13,w-Math.PI/2+(Math.cos(w)>0?.2:-.2),24+s*6,'#8ad0ff',2.4)}g.restore()},!vorn,250);
    ulAura(u,'#bfe8ff',700);u.pose='wind';await sleep(620);u.run=1;u.pose='strike';
    for(let n=0;n<7;n++){const ens=aliveEn();if(!ens.length)break;const t=ens[n%ens.length],[x,y]=eC(t),[fx_,fy]=eF(t),li=n%2,w=[-.7,.6,-.2,.9,-1.1,.25,-.8][n];
      if(n===6){u.pose='wind';await lbHin(u,mx+66,my,160);await sleep(300);u.pose='strike';await lbHin(u,mx-78,my,110);
        ulSchnitt(mx,my-22,.62,'#8ad8ff',5,620);ulSchnitt(mx,my-22,-.62,'#ffffff',5,620,70);await sleep(190);ulSpalt(mx,my-22,-.62,9,800,'#8ad8ff');ulBlitz(420,'#e8f8ff')}
      else{await lbHin(u,fx_+(li?-1:1)*(t.s*9+8),fy,85);ulSchnitt(x,y,w,'#8ad0ff',4,300)}
      fxSlash(x+rnd(-5,5),y+rnd(-6,6),n%3?'#cfe8ff':'#ffffff',true);fxArc(x,y,'#9ad0ff',true,li?-1:1);burst(x,y,14,['#cfe8ff','#ffffff','#7ad04a'],{vmin:50,vmax:180});
      hurt(t,lbd(u,t,n===6?1.2:.65),1,{heavy:n===6,crit:n===6});if(t.hp>0&&Math.random()<.35)addSt(t,'gift',1,1);
      if(n===6){ulWucht(mx,my-20,14,800,.16);ulTruemmer(mx,my-14,24,['#cfe8ff','#ffffff','#8ad0ff'])}else shake(4,140);await sleep(70)}
    await sleep(700);await lbHeim(u)},
  // Königsschwur: Banner steigen auf und eine Krone aus Licht krönt die Gruppe. Sie wird gestärkt und geheilt,
  // dann reitet eine riesige Lanze aus Licht mit Cassian auf den stärksten Gegner.
  async cassian(u){
    ulBuehne(4900,['#2a0a18','#8a2418','#ffc860'],['#8a4a20','#2a1010'],(k,a)=>{g.save();g.globalCompositeOperation='lighter';g.translate(236,92);g.rotate(now/6000);for(let i=0;i<16;i++){g.rotate(Math.PI/8);g.globalAlpha=a*.15;ulVieleck([[0,0],[-20,-330],[20,-330]],'#ffd880')}g.restore();
      // Burg am Horizont
      g.globalAlpha=a;g.fillStyle='#4a141c';for(const[x,b,h]of[[14,16,30],[34,26,20],[62,14,44],[78,34,24],[114,16,38],[132,24,16]]){g.fillRect(x,UL_BODEN-h,b,h);for(let i=0;i<b;i+=6)g.fillRect(x+i,UL_BODEN-h-3,3,3)}g.fillStyle='#ffd880';for(const[x,y]of[[68,62],[21,66],[121,58],[92,72]])g.fillRect(x,y,2,4)});
    ulBild(4500,k=>{const a=ulA(k,.03,.12);g.save();for(let i=0;i<6;i++){const q=EASE.o(ulK(k,.03+i*.025,.16+i*.025));ulBanner(176+i*25,UL_BODEN+8+(i%2)*8,(58+(i%2)*10)*q+1,i*1.3,a)}g.restore()},1);
    ulAura(u,'#ffd060',1100);await castP(u,'#e0a92c');shake(4,400);
    // Krone über der Gruppe
    ulBild(2200,k=>{const a=ulA(k,.15,.2),x=250,y=34-EASE.o(ulK(k,0,.3))*10+Math.sin(now/300)*2;g.save();ulKreis(x,y+6,34,'#ffd060',a*.22);g.globalAlpha=a;ulVieleck([[x-23,y+15],[x-27,y-9],[x-13,y+1],[x,y-15],[x+13,y+1],[x+27,y-9],[x+23,y+15]],'#6a3408');ulVieleck([[x-21,y+13],[x-24,y-5],[x-12,y+4],[x,y-11],[x+12,y+4],[x+24,y-5],[x+21,y+13]],'#ffc840');g.fillStyle='#fff0a0';g.fillRect(x-20,y+8,40,2);g.fillStyle='#e03a30';for(const d of[-13,-1,11])g.fillRect(x+d,y+4,3,3);for(const[d,e]of[[-26,-10],[-1,-16],[24,-10]]){g.fillStyle='#ffffff';g.fillRect(x+d,y+e,3,3)}g.restore()});
    await sleep(520);
    for(const t of alivePa()){const s=stats(t),v=Math.min(Math.round(s.mhp*.25),s.mhp-t.hp),[x,y]=pC(t);ulSaeule(x,y+16,16,'#ffd060','#e08020',900,.4);fxRing(x,y,'#e0a92c');setBuf(t,'atk',4);setBuf(t,'def',4);fx(x,y-20,'Angriff ↑ Abwehr ↑','#e0a92c');if(v>0){t.hp+=v;healFx(t,v)}await sleep(90)}
    await sleep(650);await uncastP(u);
    const t=aliveEn().sort((a,b)=>b.hp-a.hp)[0];if(!t)return;const[x,y]=eC(t),[fx_,fy]=eF(t);
    u.pose='wind';const lz={l:0};ulBild(900,k=>{const X=px()-8,Y=pC(u)[1]-2,L=lz.l;g.save();g.globalCompositeOperation='lighter';for(const[b,c,al]of[[17,'#ff8a20',.35],[10,'#ffd060',.8],[4,'#ffffff',1]]){g.globalAlpha=al*ulA(k,.05,.12);ulVieleck([[X-L,Y],[X-L*.55,Y-b*.6],[X+18,Y-b],[X+18,Y+b],[X-L*.55,Y+b*.6]],c)}g.restore()});
    function px(){return pC(u)[0]}
    burst(...pC(u),24,['#ffe07a','#ffffff'],{vmax:90,g:0});await anim(330,k=>{lz.l=96*k;u.ox=10*k});
    u.run=1;u.pose='strike';await lbHin(u,fx_+t.s*13+4,fy,210);
    ulSchnitt(x,y,0,'#ffc840',11,560);ulSaeule(x,fy-2,34+t.s*12,'#ffd060','#ff8a20',1100);fxStar(x,y,1,'#fff4c0');ulBlitz(480,'#fff4d0');ulWelle(x,fy,'#ffd060',190,850);ulRisse(x,fy,1200,'#ffb040',9,90);
    hurt(t,lbd(u,t,2.6),1,{heavy:1,crit:1,el:'licht'});ulWucht(x,y,16,850);ulTruemmer(x,fy-8,32,['#ffe07a','#ffffff','#ff9a30']);
    await sleep(820);await lbHeim(u)},
  // Mondgeheul: Der Vollmond füllt den Himmel, ein Rudel jagt durch die Reihen, dann schnappt der große Geisterwolf zu.
  // Schwächt alle und setzt eine Fährte.
  async wolf(u){
    const ens=aliveEn(),[mx,my]=ulMitte(ens);
    ulBuehne(4500,['#04040f','#141444','#4a4690'],['#1e1c48','#06060f'],(k,a)=>{ulSternhimmel(a);ulMond(150,82-EASE.o(ulK(k,0,.28))*42,37,a,['#f0f2ff','#c4cae8','#a0a8ff']);
      for(let i=0;i<5;i++){const x=(i*91+now/45)%430-55;g.globalAlpha=a*.4;g.fillStyle='#0c0c28';g.beginPath();g.ellipse(x,26+i*13,46,4,0,0,7);g.fill()}ulBerge('#0a0a24',30,2.7,a);
      // Heulender Wolf auf dem Felsen, mitten vor dem Mond
      g.globalAlpha=a;g.save();g.translate(152,64);ulVieleck([[-34,24],[-26,8],[-12,2],[14,0],[24,9],[44,24]],'#0a0a24');
      ulVieleck([[12,2],[15,-8],[10,-19],[2,-25],[-3,-32],[-12,-41],[-14,-39],[-9,-31],[-8,-25],[-9,-14],[-8,2],[-4,2],[-3,-7],[2,-3],[2,2]],'#0a0a24');ulVieleck([[-4,-31],[5,-33],[1,-25]],'#0a0a24');ulVieleck([[-10,-31],[-18,-36],[-17,-34],[-9,-27]],'#0a0a24');ulVieleck([[10,1],[20,2],[27,-5],[23,4],[12,5]],'#0a0a24');g.restore()});
    ulAura(u,'#c0b8e8',1000);await castP(u,'#c0b8e8');
    const[hx,hy]=pC(u);u.rot=-.25;for(let i=0;i<4;i++)ulBild(900,k=>{g.save();g.globalAlpha=(1-k)*.8;g.strokeStyle='#c8c0ff';g.lineWidth=4*(1-k)+.5;g.beginPath();g.arc(hx-8,hy-8,8+k*200,0,7);g.stroke();g.restore()},0,i*170);shake(5,800*spdF());await sleep(850);u.rot=0;
    const R=Array.from({length:9},(_,i)=>[(i*67)%150,102+i*9.5,1.15+i*.08,rnd(0,6)]);
    ulBild(1150,k=>{for(const[d,y,s,p]of R)schattenWolf(W+30+d-k*(W+290),y-Math.abs(Math.sin(k*17+p))*6,k*46+p,s)});
    await sleep(520);
    for(const t of ens){const[x,y]=eC(t);fxClaw(x,y,'#d0d0ff');fxSlash(x+3,y+2,'#8a84a8',true);burst(x,y,18,['#2c2838','#8a84a8','#ffffff'],{vmax:140,g:150})}shake(8,500);await sleep(420);
    // Der Geisterwolf stürzt sich auf die Gegner
    ulBild(1000,k=>{const q=EASE.i(ulK(k,0,.42)),x=350-(350-(mx-18))*q;ulWolfskopf(x,my-32,1.45,.5*(1-ulK(k,.4,.47)),k<.55?Math.min(.94,k*8):.94*(1-ulK(k,.55,1)))});
    await sleep(455);ulBlitz(420,'#e0dcff');for(const[d,w]of[[-24,.92],[0,.98],[24,1.04]])ulSchnitt(mx+d,my-24,Math.PI-w,'#a89cff',6,640);
    for(const t of ens){const[x,y]=eC(t);hurt(t,lbd(u,t,1.9),1,{heavy:1});if(t.hp>0){setBuf(t,'schwach',3);setBuf(t,'mark',3);fx(x,y-t.s*10-8,'Angriff ↓ Fährte','#d0c0ff')}}
    ulWelle(mx,my,'#a89cff',190,850);ulTruemmer(mx,my-10,28,['#2c2838','#8a84d8','#ffffff']);ulWucht(mx,my-20,16,850);
    await sleep(950);await uncastP(u)},
  // Goldener Schnitt: Alles wird schwarz, ein einziger Schnitt teilt das ganze Bild, dann regnet es Gold. Trifft den stärksten Gegner.
  async serana(u){
    const t=aliveEn().sort((a,b)=>b.hp-a.hp)[0];if(!t)return;const[x,y]=eC(t),[fx_,fy]=eF(t),w=-.56;
    ulBuehne(3300,['#020104','#0c0510','#2a1018'],['#160a10','#020104'],(k,a)=>{g.save();ulMond(230,36,17,a,['#ffe48a','#e0b040','#ffc840']);g.restore()});
    ulAura(u,'#ffd84a',620);u.pose='wind';await sleep(540);
    // Funkeln überall, dann Finsternis
    const F=Array.from({length:16},()=>[rnd(20,300),rnd(16,168),rnd(0,.7)]);
    ulBild(900,k=>{g.save();g.globalAlpha=ulA(k,.3,.08)*.93;ulVoll('#020104');g.globalAlpha=1;for(const[a,b,d]of F){const q=(k-d)/.24;if(q<0||q>1)continue;const s=9*Math.sin(q*Math.PI);g.fillStyle='#ffd84a';g.fillRect(a-s,b,s*2+1,1);g.fillRect(a,b-s,1,s*2+1);g.fillStyle='#ffffff';g.fillRect(a-1,b-1,3,3)}g.restore()});
    u.run=1;await lbHin(u,fx_-t.s*13-12,fy,420);u.run=0;u.pose='strike';
    await sleep(330);ulSchnitt(x,y,w,'#ffd84a',5,900);await sleep(300);
    ulSpalt(x,y,w,17,1250,'#ffc830');ulBlitz(420,'#fff4c0');
    hurt(t,lbd(u,t,5),1,{heavy:1,crit:1});ulWucht(x,y,12,700,.12);ulTruemmer(x,y,36,['#ffd84a','#fff4c0','#e8a020']);
    // Münzregen
    const M=Array.from({length:60},()=>[rnd(0,W),rnd(0,.5),rnd(.8,1.3),rnd(0,6)]);
    ulBild(1700,k=>{g.save();for(const[a,d,v,p]of M){const q=(k-d)/.5*v;if(q<0||q>1)continue;const b=Math.abs(Math.cos(now/70+p))*3+1,Y=q*185-8,X=Math.round(a);g.fillStyle='#8a5a10';g.fillRect(X-b/2-.5,Y-1,b+1,6);g.fillStyle='#ffc830';g.fillRect(X-b/2,Y,b,4);g.fillStyle='#fff4c0';g.fillRect(X-b/2,Y,1,2)}g.restore()},0,250);
    const gd=aliveEn().concat(t.hp>0?[]:[t]).length*15*S.chap;S.gold+=gd;await sleep(1150);await lbHeim(u);await bmsg(`+${gd} Gold`,600)},
  // Für die Vergessenen: Die Toten stehen mit Laternen am Horizont, heilen die Gruppe,
  // und ihre Lichter sammeln sich zu einem Stern, der auf die Gegner fällt.
  async tarek(u){
    const GE=Array.from({length:30},(_,i)=>[i<17?i*20-4:(i-17)*26+4,i<17?UL_BODEN+3:UL_BODEN+15,i<17?1:2,i]),LI=Array.from({length:120},()=>[rnd(0,W),rnd(80,178),rnd(0,.5),rnd(40,100),Math.random()<.3]);
    const ens=aliveEn(),[mx,my]=ulMitte(ens);
    ulBuehne(5200,['#04081a','#16285c','#6a86c0'],['#2a3c70','#080c1c'],(k,a)=>{ulSternhimmel(a);ulBerge('#0e1a40',30,4.2,a);g.globalAlpha=a;g.fillStyle='#0a1230';for(const[x,b,h]of[[20,20,14],[58,16,18],[96,24,12],[190,18,16],[226,24,13],[270,18,18]]){g.fillRect(x,UL_BODEN-h,b,h);ulVieleck([[x-3,UL_BODEN-h],[x+b/2,UL_BODEN-h-9],[x+b+3,UL_BODEN-h]],'#0a1230')}});
    ulBild(4900,k=>{g.save();for(const[x,y,s,i]of GE)ulGeist(x,y,s,i,ulA(ulK(k,.02+(i*7%30)*.006,1),.12,.2));g.restore()},1);
    ulBild(3000,k=>{g.save();for(const[x,y,d,v,b]of LI){const q=(k-d)/.5;if(q<0||q>1)continue;g.globalAlpha=Math.sin(q*Math.PI);g.fillStyle=b?'#ffe9a0':'#dce8ff';g.fillRect(Math.round(x+Math.sin(q*6+x)*4),Math.round(y-q*v),b?2:1,b?3:2)}g.restore()});
    ulAura(u,'#c8dcff',1100);await castP(u,'#c8dcff');await sleep(900);
    for(const m of B.pa){const s=stats(m),[x,y]=pC(m);if(m.hp<=0){m.hp=Math.ceil(s.mhp*.3);m.koMsg=0;anim(400,q=>m.koR=1-q);healFx(m,m.hp)}else{const v=Math.min(Math.round(s.mhp*.35),s.mhp-m.hp);delete m.sts;if(v>0){m.hp+=v;healFx(m,v)}}ulSaeule(x,y+16,16,'#c8dcff','#6080d0',900,.4);fxFeathers(x,y,'#dce8ff');await sleep(80)}
    await sleep(350);
    // Die Lichter fliegen zum Stern zusammen
    const ZU=Array.from({length:70},()=>[rnd(0,W),rnd(70,150),rnd(0,.45)]);
    ulBild(1250,k=>{const X=mx,Y=26,r=2+EASE.i(ulK(k,.1,.95))*17;g.save();g.globalCompositeOperation='lighter';for(const[a,b,d]of ZU){const q=EASE.i(ulK(k,d,d+.5));if(q<=0||q>=1)continue;const x=a+(X-a)*q,y=b+(Y-b)*q;g.globalAlpha=1;g.fillStyle='#ffe9a0';g.fillRect(x,y,2,2);g.globalAlpha=.4;g.fillRect(x+(a-X)*.05,y+(b-Y)*.05,2,2)}
      for(const[f,c,al]of[[2.6,'#6090ff',.25],[1.6,'#a8c8ff',.5],[1,'#ffffff',1]])ulKreis(X,Y,r*f+Math.sin(now/40),c,al);g.fillStyle='#ffffff';const s=r*3.4;g.globalAlpha=.8;ulVieleck([[X-s,Y],[X,Y-2],[X+s,Y],[X,Y+2]],'#ffffff');ulVieleck([[X,Y-s],[X-2,Y],[X,Y+s],[X+2,Y]],'#ffffff');g.restore()});
    await sleep(1200);
    ulBlitz(360,'#e8f0ff',.8);for(const t of ens){const[x,y]=eF(t);ulSaeule(x,y-2,24+t.s*13,'#dce8ff','#5a80e0',1200)}ulRisse(mx,my,1500,'#8ab0ff');await sleep(240);
    for(const t of ens)hurt(t,lbd(u,t,1.8),1,{heavy:1,crit:1});
    ulBlitz(500);ulWelle(mx,my,'#a8c8ff',210,900);ulWucht(mx,my-20,16,900);ulTruemmer(mx,my-8,32,['#dce8ff','#ffffff','#ffe9a0','#8ab0ff']);
    await sleep(1000);await uncastP(u)}
};
// Vier riesige Klauenrisse reißen das ganze Bild auf, dahinter glüht es
function ulKlauenriss(x,y,ms,glut){
  const R=[-54,-18,18,54].map((d,i)=>{const L=[],Z=[];for(let j=0;j<=16;j++){L.push(rnd(-2.2,2.2));Z.push(rnd(-2.2,2.2))}return{d,l:i%3?1:.82,L,Z}});
  ulBild(ms,k=>{const auf=EASE.o(ulK(k,0,.13)),br=(1-EASE.i(ulK(k,.5,1)))*(1+.1*Math.sin(now/45));g.save();g.lineJoin='round';
    for(const{d,l,L,Z}of R){const n=Math.max(2,Math.round(16*auf)),P=[],Q=[];for(let j=0;j<=n;j++){const t=j/16,b=Math.sin(Math.min(1,t+.02)*Math.PI)*11*br,X=x+d+(92-184*t)*l+Math.sin(t*Math.PI)*16,Y=y+(-104+208*t)*l;P.push([X-b+L[j]*br,Y-b*.4]);Q.unshift([X+b+Z[j]*br,Y+b*.4])}
      const G=P.concat(Q);g.globalAlpha=.45;g.strokeStyle=glut;g.lineWidth=9*br+1;g.beginPath();G.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.stroke();
      g.globalAlpha=1;g.strokeStyle='#fff0c8';g.lineWidth=2.5;g.stroke();ulVieleck(G,k<.12?'#ffffff':'#5a0410');
      g.save();g.beginPath();G.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.clip();for(let i=0;i<14;i++){const q=(now/900+i*.37)%1;g.globalAlpha=1-q;g.fillStyle=i%2?'#ff8a30':'#ff3a28';g.fillRect(x+d+Math.sin(i*4.1)*80,y+90-q*190,5,12)}g.restore()}
    g.restore()});
}
// Lichtfedern über das ganze Bild
function ulFedern(col,n,ms){const F=Array.from({length:n},()=>[rnd(0,W),rnd(0,.5),rnd(0,6)]);ulBild(ms,k=>{g.save();for(const[x,d,p]of F){const q=(k-d)/.5;if(q<0||q>1)continue;const X=Math.round(x+Math.sin(q*6+p)*9),Y=Math.round(q*175-6);g.globalAlpha=Math.sin(q*Math.PI);g.fillStyle=col;g.fillRect(X,Y,2,6);g.fillRect(X-1,Y+1,4,3);g.fillStyle='#ffffff';g.fillRect(X,Y,1,4)}g.restore()})}
// Volle Heilung für alle (Morgenröte und Sternenmantel)
async function lbSegen(u,funken,col,rand){
  for(const t of B.pa){const s2=stats(t);const[x,y]=pC(t);if(t.hp<=0){t.hp=Math.ceil(s2.mhp/2);anim(400,q=>t.koR=1-q);t.koMsg=0}else t.hp=s2.mhp;t.mp=Math.min(s2.mmp,t.mp+Math.round(s2.mmp*.3));delete t.sts;ulSaeule(x,y+16,20,col,rand,1300,.38);burst(x,y+10,30,funken,{w:12,vy:-60,g:-20,stag:15});healFx(t,s2.mhp)}
  const[x,y]=pF(u);ulWelle(x,y,col,170,900);
}
async function doLB(u){
  u.lb=0;updPanel();B.dimT=1;quiet();await lbCut(u);
  if(LBK[lbId(u)])await LBK[lbId(u)](u);
  B.dimT=0;quiet();
  for(const t of B.en)if(t.hp<=0&&!t.dMsg){t.dMsg=1}
}

/* ---------- Englisch ---------- */
I18N_D['Die Ultimate ist bereit. Mit „Zurück“ bleibt sie aufgeladen.']='The Ultimate is ready. Choose “Back” to keep it charged.';
