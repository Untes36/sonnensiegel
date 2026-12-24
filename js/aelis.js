// Sunseal · Aelis, die Königin des Sturms: das Aussehen ihrer Künste, ihrer Ultimate und ihrer mächtigen Angriffe als Gegnerin
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach waechterkampf.js, vor waechter.js).
// Hier steckt nur das Aussehen. Stärke und Wirkungen stehen in js/waechterkampf.js (WA, WA_ENDE) und js/faehigkeiten.js (FAEH).

/* ---------- Bausteine ---------- */
// Letzter großer Blitz: Er hellt für einen Moment Wolken, Regen und den nassen Boden auf
let aeHellT=-1e9;
const aeHell=()=>Math.max(0,1-(now-aeHellT)/260);
// Donner: ein harter Schlag, der dumpf ausrollt
function aeDonner(st=1){
  buzzL();if(muted||!OPT.sfx||!AC||AC.state!=='running')return;
  try{const c=AC.currentTime,d=1.1+st*.5,b=AC.createBuffer(1,Math.ceil(AC.sampleRate*d),AC.sampleRate),D=b.getChannelData(0);let v=0;
    for(let i=0;i<D.length;i++){v=v*.6+rnd(-1,1)*.4;D[i]=v*(.7+.3*Math.sin(i/2600))}
    const n=AC.createBufferSource(),f=AC.createBiquadFilter(),a=AC.createGain();n.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(3800,c);f.frequency.exponentialRampToValueAtTime(90,c+d*.7);
    a.gain.setValueAtTime(.4*st*VOL[OPT.sfx],c);a.gain.exponentialRampToValueAtTime(.0001,c+d);n.connect(f).connect(a).connect(AC.destination);n.start(c)}catch(x){}
}
// Zackenlinie von A nach E: wird immer wieder halbiert und verschoben
function aeWeg(x0,y0,x1,y1,w){let P=[[x0,y0],[x1,y1]];const l=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/l,ny=(x1-x0)/l;
  for(let i=0;i<5&&w>.8;i++,w*=.54){const N=[P[0]];for(let j=1;j<P.length;j++){const[a,b]=P[j-1],[c,d]=P[j],v=rnd(-w,w);N.push([(a+c)/2+nx*v,(b+d)/2+ny*v],[c,d])}P=N}return P}
const AE_SCHICHT=[[6.5,'#4a3cff',.14],[3.4,'#3a90ff',.34],[1.7,'#a8f8ff',.85],[.75,'#ffffff',1]];
function aeLinie(L,a){g.lineJoin='round';g.lineCap='round';for(const[f,c,al]of AE_SCHICHT){g.strokeStyle=c;g.globalAlpha=al*a;for(const[P,w]of L){g.lineWidth=Math.max(.5,w*f);g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}}}
// Schwerer Blitz: rast herab, verästelt sich, flackert und glüht nach
function aeBlitz(x0,y0,x1,y1,b=3,ms=520,warten=0,fuss=1){
  let L=[],t=0,erst=1;const l=Math.hypot(x1-x0,y1-y0);
  tkBild(ms,k=>{if(erst){erst=0;if(b>=2.4&&now-aeHellT>340)aeHellT=now}
    if(!t||now-t>65&&k<.6){t=now;const H_=aeWeg(x0,y0,x1,y1,l*.13);L=[[H_,b]];for(let i=4;i<H_.length-4;i+=rnd(4,8)|0){const[p,q]=H_[i],s=rnd(.18,.4)*l,w=Math.atan2(y1-y0,x1-x0)+(Math.random()<.5?-1:1)*rnd(.4,.95);L.push([aeWeg(p,q,p+Math.cos(w)*s,q+Math.sin(w)*s,s*.14),b*rnd(.22,.45)])}}
    const q=Math.min(1,k/.09),a=k<.5?1:(1-ulK(k,.5,1))**1.5,Z=q<1?[[L[0][0].slice(0,Math.max(2,Math.ceil(L[0][0].length*q))),b*.6]]:L;
    aeLinie(Z,a);if(fuss&&q>=1){tkSchein(x1,y1-4,b*11,'#a8f8ff',a*.8);g.globalAlpha=a*.5;g.fillStyle='#a8f8ff';g.beginPath();g.ellipse(x1,y1,b*9*(.6+k*.6),b*2.6*(.6+k*.6),0,0,7);g.fill()}},{hell:1,warten});
}
// Entladungen, die flach über den Boden kriechen
function aeBoden(x,y,r,n=8,ms=900,warten=0){let L=[],t=0;tkBild(ms,k=>{const R=r*EASE.o(Math.min(1,k*3));
  if(!t||now-t>75){t=now;L=tkRnd(n,i=>{const w=(i+rnd(-.35,.35))/n*6.283,s=R*rnd(.55,1),A=R*rnd(.05,.3);return[aeWeg(x+Math.cos(w)*A,y+Math.sin(w)*A*.34,x+Math.cos(w)*s,y+Math.sin(w)*s*.34,s*.14),rnd(.5,1.1)]})}
  g.beginPath();g.rect(-60,UL_BODEN,W+120,H);g.clip();aeLinie(L,ulA(k,.05,.5))},{hell:1,hinten:1,warten})}
// Drei Wolkenfarben, jede von dunkel bis vom Blitz erhellt
const AE_WOLKE=[[14,19,50],[22,31,72],[34,47,98]].map(c=>tkRnd(7,i=>`rgb(${c.map((v,j)=>Math.round(v+([112,146,206][j]-v)*i/6*.8)).join()})`));
// Wolkenwirbel, von unten gesehen: a Deckkraft, auf wie weit das Auge offen ist
function aeWirbel(x,y,s,a,auf=1){const h=aeHell();g.save();g.lineCap='round';
  for(let i=19;i>=0;i--){const R=(16+i*12)*s,v=now/(420+i*95),d=(13+i*.7)*s;for(let j=0;j<3;j++){const w=v+j*2.09+i*.75;g.globalAlpha=a*(.75-i*.012);g.lineWidth=d;g.strokeStyle=AE_WOLKE[(i+j)%3][Math.round(h*6)];g.beginPath();g.ellipse(x,y,R,R*.3,0,w,w+1.75);g.stroke();
    if(i<9){g.globalAlpha=a*(.55-i*.05)*auf;g.lineWidth=1.2;g.strokeStyle='#a8d8ff';g.beginPath();g.ellipse(x,y-d*.2,R,R*.3,0,w+.2,w+1.3);g.stroke()}}}
  g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,.42);tkSchein(0,0,52*s*auf,'#a8f8ff',a*.95);g.restore()}
// Peitschender Regen
const AE_REGEN=tkRnd(120,()=>[rnd(0,460),rnd(0,260),rnd(.7,1.4)]);
function aeRegen(ms,st=1){tkBild(ms,k=>{const a=ulA(k,.1,.15);g.lineWidth=1;for(const v of[0,1]){g.globalAlpha=a*st*(v?.5:.26)*(1+aeHell());g.strokeStyle=v?'#d0ecff':'#7a9cd0';g.beginPath();AE_REGEN.forEach(([x,y,s],i)=>{if(i%2!==v)return;const Y=(y+now*.62*s)%260-30,X=((x-now*.2*s)%460+460)%460-70;g.moveTo(X,Y);g.lineTo(X-4*s,Y+13*s)});g.stroke()}})}
// Die Bühne: Orkanhimmel mit Wirbel, nasser Boden, der jeden Blitz spiegelt
function aeSturm(ms,x,s=1,regen=1){
  ulBuehne(ms,['#03040c','#111a40','#41629a'],['#1a2448','#04050e'],(k,a)=>{const h=aeHell();aeWirbel(x,20,s*(.55+.45*EASE.o(ulK(k,0,.25))),a,ulK(k,.05,.3));if(h>0){g.globalAlpha=a*h*.26;g.fillStyle='#c8f0ff';g.fillRect(-60,-60,W+120,UL_BODEN+60)}ulBerge('#070a1a',30,.5,a);ulBerge('#03050e',15,2.3,a)});
  tkBild(ms,k=>{const a=ulA(k,.1,.12),h=aeHell();g.translate(x,142);g.scale(1,.3);tkSchein(0,0,150,'#5a90e0',a*(.4+h*.6));},{hell:1,hinten:1});
  if(regen)aeRegen(ms,regen);
}
// Krone aus Blitzen: goldener Reif, jede Zacke zuckt. vorn=1 zeichnet nur die nahe Hälfte
function aeKrone(x,y,r,h,a,vorn,dreh=0){const n=12;g.save();g.globalCompositeOperation='lighter';
  for(const[l,c,al]of[[r*.16,'#3a70ff',.22],[r*.075,'#a8f8ff',.6],[r*.035,'#fff0b0',1]]){g.globalAlpha=a*al;g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.ellipse(x,y,r,r*.27,0,vorn?0:Math.PI,vorn?Math.PI:6.284);g.stroke()}
  for(let i=0;i<n;i++){const w=i/n*6.283+now/900+dreh,s=Math.sin(w);if((s>0)!==!!vorn)continue;const X=x+Math.cos(w)*r,Y=y+s*r*.27,H_=h*(i%2?.62:1)*(.88+.12*Math.sin(now/45+i*2)),b=r*.085,d=Math.sin(now/60+i*3)*b*.5,z=vorn?1:.65;
    const Z=(f,c,al)=>{g.globalAlpha=a*al*z;ulVieleck([[X-b*f,Y],[X-b*.9*f+d,Y-H_*.42],[X-b*.1*f,Y-H_*.4],[X-b*.5*f,Y-H_*.72],[X+d,Y-H_],[X+b*.75*f,Y-H_*.55],[X+b*.1*f,Y-H_*.57],[X+b*f,Y]],c)};Z(2,'#3a70ff',.22);Z(1.2,'#7ae0ff',.7);Z(.6,'#ffffff',.95)}
  g.restore()}
// Speer aus einem gefangenen Blitz, Spitze bei x,y in Richtung w
function aeSpeer(x,y,w,l,s=1,a=1){g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(w);const J=[];for(let i=0;i<=9;i++)J.push([-l*.2-l*.8*i/9,(i%2?1:-1)*rnd(1.2,3.4)*s*(1-i/14)]);
  for(const[f,c,al]of[[3,'#3a50ff',.2],[1.8,'#3aa0ff',.5],[1,'#a8f8ff',.95],[.45,'#ffffff',1]]){g.globalAlpha=al*a;ulVieleck([[4*f,0],[-l*.16,-6*s*f],[-l*.27,-1.5*s*f],[-l*.27,1.5*s*f],[-l*.16,6*s*f]],c);ulVieleck([[-l*.2,-2*s*f],[-l*.33,-7*s*f],[-l*.29,0],[-l*.33,7*s*f],[-l*.2,2*s*f]],c);g.strokeStyle=c;g.lineWidth=2.6*s*f;g.lineJoin='round';g.beginPath();J.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}g.restore()}
// Schwingen aus Licht hinter ihr
function aeSchwingen(u,ms,s=1,schlag=0){tkBild(ms,k=>{const[x,y]=ulPC(u),a=ulA(k,.15,.25),f=schlag?Math.max(0,Math.sin(ulK(k,.38,.62)*Math.PI)):0;for(const[r,c,al]of[[132,'#3a70ff',.5],[104,'#8ae0ff',.34]])ulFluegel(x-14,y-22+f*18,r*s,Math.max(.1,EASE.o(ulK(k,0,.3))*(1-f*.95)),c,a*al)},{hinten:1})}
// Windhose von unten bis in den Himmel, vorn=1 ist die nahe Hälfte
const AE_STAUB=tkRnd(110,()=>[rnd(0,1),rnd(0,7),rnd(.75,1.35),pick(['#ffffff','#a8d8f8','#5a7aa8','#7af0ff'])]);
function aeHose(X,Y,k,a,br,vorn){const h=Y+70,B_=u=>br*(.3+u*u*.85),s=u=>Math.sin(u*4+now/210)*br*.14*u;g.save();
  for(let i=0;i<30;i++){const u=i/29,w=B_(u),v=now/110+i*.8;g.globalAlpha=a*(vorn?.36:.62);g.strokeStyle=['#c8e8fa','#4a6694','#8ab4d8'][i%3];g.lineWidth=h/29*(vorn?.75:1.25);g.beginPath();g.ellipse(X+s(u),Y-u*h,w,w*.22,0,vorn?0:Math.PI,vorn?Math.PI:6.284);g.stroke();
    if(vorn){g.globalAlpha=a*.9;g.strokeStyle='#ffffff';g.lineWidth=1.1;const p=v%6.283;if(p<Math.PI){g.beginPath();g.ellipse(X+s(u),Y-u*h,w,w*.22,0,p,Math.min(Math.PI,p+.9));g.stroke()}}}
  for(const[u0,p,r,c]of AE_STAUB){const u=(u0+k*1.1)%1,q=p+now/75*(1.4-u*.8),S_=Math.sin(q);if((S_>0)!==!!vorn)continue;g.globalAlpha=a;g.fillStyle=c;g.fillRect(X+s(u)+Math.cos(q)*B_(u)*r,Y-u*h+S_*B_(u)*.22*r,3,2)}g.restore()}
// Einschlag eines schweren Blitzes am Boden
function aeEin(x,y,st=1){ulRisse(x,y,1300,'#5ad8ff',8+st*4|0,70+st*50);aeBoden(x,y,60+st*42,7+st*3|0,900);ulWelle(x,y,'#7ae8ff',110+st*80,760);tkSplitter(x,y-6,12+st*10|0,['#ffffff','#a8f8ff','#50a0ff','#38407a'],.9+st*.3);tkFunken(x,y-8,20+st*16|0,['#ffffff','#a8f8ff','#7af0ff'],{vmin:50,vmax:150+st*70,g:120,lmin:400,lmax:950})}
const aeHoch=async(u,h,ms)=>{const y0=u.oy||0;await anim(ms,k=>{u.oy=y0+(h-y0)*k},EASE.io)};
// Ihre erhobene Hand und die ausgestreckte Hand
const aeHand=u=>[ulPC(u)[0]-14,ulPC(u)[1]-62],aeFaust=u=>[ulPC(u)[0]-68,ulPC(u)[1]-42];

/* ---------- Die Künste ---------- */
Object.assign(WA_KUNST,{
  // Sie fängt Blitze aus dem Himmel, wirft sie als einen Speer, und der Himmel schlägt hinterher
  async blitzspeer(u,t){
    const b=eC(t),f=eF(t);tkGrund('#04071c',.78,2700);tkBild(2700,k=>{aeWirbel(b[0]+20,-6,.8,ulA(k,.15,.2)*.9,ulK(k,.1,.4))},{hinten:1});
    u.cast=1;ulAura(u,'#a8f8ff',900);aeHoch(u,-16,380);await sleep(300);
    let los=0,W_=0,T=null;const l=118;
    // Der Speer: wächst in ihrer Hand, fliegt, bleibt im Ziel stecken
    tkBild(1350,k=>{const[hx,hy]=aeHand(u);W_=Math.atan2(b[1]-hy,b[0]-hx);const q=EASE.o(ulK(k,0,.25)),c=Math.cos(W_),s=Math.sin(W_),A=[hx+c*l*.55*q,hy+s*l*.55*q];
      if(!los){tkSchein(hx,hy,40*q,'#7af0ff',.8);aeSpeer(A[0],A[1],W_,l*q,1.15);return}
      if(!T)T=[...A];const d=Math.min(1,(now-los)/(150*spdF())),v=EASE.i(d),X=T[0]+(b[0]+c*14-T[0])*v,Y=T[1]+(b[1]+s*14-T[1])*v,a=1-ulK(k,.82,1);
      if(d<1)for(let i=4;i>0;i--)aeSpeer(X-c*i*22,Y-s*i*22,W_,l,1.1,.18);aeSpeer(X,Y,W_,l*(d<1?1:.8),1.15,a)},{hell:1});
    for(let i=0;i<3;i++){const h=aeHand(u);aeBlitz(h[0]+rnd(-70,60),-30,h[0],h[1],1.5+i*.5,260,i*120,0)}sfx('blip');shake(3,420*spdF());await sleep(480);
    u.cast=0;u.pose='strike';los=now;const h=aeHand(u);tkRing(h[0],h[1],46,'#a8f8ff',360,1,4);await sleep(150);
    tkStern(b[0],b[1],44,'#a8f8ff',10,300);tkRing(b[0],b[1],40,'#7af0ff',340,1,4);shake(6,200);sfx('hit');await sleep(190);
    // Der Himmel antwortet
    aeBlitz(b[0]+34,-40,f[0],f[1],6.5,760);aeBlitz(b[0]-46,-40,f[0]-8,f[1],2.4,420,70);await sleep(50);
    ulBlitz(300,'#d8f8ff',.8);ulSaeule(f[0],f[1],17,'#c8ffff','#3a80ff',620,.8);aeDonner(1);baGrollen();waSchaden(u,t,1.35,{mag:1,krit:.9});aeEin(f[0],f[1],1);ulWucht(b[0],b[1],13,620,.16);
    await sleep(620);u.pose=null;await aeHoch(u,0,240)},
  // Ein Flügelschlag, und eine Windhose reißt alle Gegner in die Luft
  async sturmboee(u,t,ts){
    const[mx,my]=ulMitte(ts),br=Math.max(66,...ts.map(e=>Math.abs(eF(e)[0]-mx)+34));tkGrund('#081028',.74,3000);tkBild(3000,k=>aeWirbel(mx,-4,.9,ulA(k,.15,.2)*.9,.6),{hinten:1});aeRegen(2900,.7);
    aeSchwingen(u,1500,1,1);u.cast=1;aeHoch(u,-18,420);
    // Der Wind strömt zu ihr
    const P=tkRnd(44,()=>[rnd(0,.5),rnd(-190,40),rnd(-70,60),rnd(12,34)]);tkBild(620,k=>{const[x,y]=pC(u);for(const[d,dx,dy,l]of P){const q=ulK(k,d,d+.5);if(q<=0||q>=1)continue;const v=1-q*q;g.globalAlpha=Math.sin(q*Math.PI)*.8;g.fillStyle='#c8ecff';g.fillRect(x+dx*v,y-16+dy*v,l*v+2,1)}},{hell:1});
    await sleep(520);u.cast=0;u.pose='strike';u.oy+=6;shake(9,1500*spdF());aeDonner(.55);sfx('hit');
    // Drei Sicheln aus Wind
    for(let i=0;i<3;i++)tkBild(560,k=>{const X=196-EASE.i(k)*330,Y=96+(i-1)*10,R=58+i*12+k*24;for(const[f,c,al]of[[1.5,'#4a90ff',.3],[1,'#a8e0ff',.8],[.4,'#ffffff',1]]){const A=[],I=[];for(let j=0;j<=14;j++){const w=2.05+j/14*2.2,b=15*f*Math.sin(j/14*Math.PI);A.push([X+Math.cos(w)*R*.6,Y+Math.sin(w)*R]);I.unshift([X+Math.cos(w)*(R*.6-b),Y+Math.sin(w)*(R-b*.4)])}g.globalAlpha=al*ulA(k,.1,.3);ulVieleck(A.concat(I),c)}},{hell:1,warten:i*110});
    await sleep(240);
    // Die Windhose: hintere Hälfte hinter, vordere vor den Gegnern
    for(const v of[0,1])tkBild(1300,k=>aeHose(mx+Math.sin(k*9)*7,my+8,k,ulA(k,.16,.24),br*EASE.o(ulK(k,0,.3)),v),{hinten:!v});
    const hub=e=>e.s>=3||e.hoch?7:46/Math.max(1,e.s);
    try{
      for(let i=0;i<4;i++)aeBlitz(mx+rnd(-.6,.6)*br,-30,mx+rnd(-.7,.7)*br,my-rnd(20,60),1.7,240,160+i*130,0);
      await anim(720,(_,k)=>{for(const[i,e]of ts.entries()){const q=EASE.o(k),h=hub(e);e.oy=-h*q;e.ox=Math.sin(k*13+i*2)*h*.32*q;e.rot=e.s>=3||e.hoch?0:Math.sin(k*10+i)*.4*q}},EASE.l);
      const S_=ts.map(e=>[e.oy,e.ox,e.rot]);await anim(110,k=>{ts.forEach((e,i)=>{e.oy=S_[i][0]*(1-k);e.ox=S_[i][1]*(1-k);e.rot=S_[i][2]*(1-k)})},EASE.i);
    }finally{for(const e of ts)e.ox=e.oy=e.rot=0}
    ulBlitz(260,'#d8f4ff',.55);aeDonner(.9);
    for(const e of ts){const[x,y]=eF(e);aeBlitz(x+rnd(-50,50),-40,x,y,3,480);ulWelle(x,y,'#a8e8ff',78,560);fxDust(x,y);waSchaden(u,e,1.12,{mag:1});await sleep(60)}
    aeEin(mx,my,1);ulWucht(mx,my-16,12,620,.12);await sleep(560);u.pose=null;await aeHoch(u,0,240)},
  // Das Auge des Sturms öffnet sich über ihr und gibt ihr alles
  async aufladen(u){
    const[x,y]=pC(u),X=x-14,fy=y+44;tkGrund('#050920',.74,2300);tkBild(2300,k=>aeWirbel(X,2,.85,ulA(k,.12,.2),EASE.o(ulK(k,.05,.45))),{hinten:1});
    u.cast=1;ulAura(u,'#a8f8ff',1500);aeHoch(u,-14,600);tkBild(1500,k=>{const w=34*(k<.12?k/.12:1+.06*Math.sin(now/28))*(1-ulK(k,.7,1));for(const[f,c,a]of[[2.6,'#3a60ff',.22],[1.7,'#3a90ff',.4],[1,'#a8f8ff',.7],[.5,'#ffffff',.8]]){g.globalAlpha=a;g.fillStyle=c;g.fillRect(X-w*f/2,-60,w*f,fy+60);g.beginPath();g.ellipse(X,fy,w*f*.5,w*f*.14,0,0,Math.PI);g.fill()}},{hell:1,hinten:1});
    for(let i=0;i<6;i++)aeBlitz(X+rnd(-90,90),-40,X+rnd(-7,7),y-68,1.6+i*.45,300,140+i*140,0);shake(5,1100*spdF());
    // Ringe aus Strom ziehen sich um sie zusammen
    tkBild(1150,k=>{const[a,b]=pC(u);for(let i=0;i<4;i++){const q=ulK(k,i*.16,i*.16+.5);if(q<=0||q>=1)continue;const R=110*(1-q)+16;g.globalAlpha=Math.sin(q*Math.PI);for(const[l,c]of[[5,'#3a80ff'],[1.6,'#ffffff']]){g.strokeStyle=c;g.lineWidth=l*(1-q)+.6;g.beginPath();g.ellipse(a-14,b-10,R,R*.34,(i%2?1:-1)*.3,0,7);g.stroke()}}},{hell:1});
    sfx('blip');await sleep(460);aeDonner(.4);await sleep(560);
    ulBlitz(320,'#c8f8ff',.6);aeBlitz(X+20,-40,X,y-66,6,560,0,0);aeSchwingen(u,1000,1.05);aeBoden(x,fy,130,13,1000);ulWelle(x,fy,'#7ae8ff',170,800);tkRing(X,y-20,96,'#a8f8ff',620,1,6);tkFunken(X,y-20,46,['#ffffff','#a8f8ff','#7af0ff'],{vmin:70,vmax:230,g:0,lmin:300,lmax:800});ulWucht(X,y-20,9,520,.12);
    u.laden=1;aeDonner(1);fx(x,y-40,'Aufgeladen','#a8f8ff');sfx('lvl');await sleep(560);await aeHoch(u,0,240)}
});
// Solange sie aufgeladen ist, springt der Strom sichtbar über ihren Körper
{const alt=waMalen;waMalen=function(m){alt(m);if(m.wm!=='aelis'||m.hp<=0||!(m.laden||m.doppelt)||m.al!=null&&m.al<1)return;
  const[x,y]=pC(m),X=x-12;if(!m.aeT||now-m.aeT>90){m.aeT=now;m.aeL=tkRnd(4,i=>{const w=rnd(0,7),v=w+rnd(.7,1.6);return[aeWeg(X+Math.cos(w)*rnd(26,48),y-12+Math.sin(w)*rnd(30,50),X+Math.cos(v)*rnd(26,48),y-12+Math.sin(v)*rnd(30,50),7),rnd(.5,1)]})}
  g.save();g.globalCompositeOperation='lighter';aeLinie(m.aeL,.8);for(let i=0;i<3;i++){const w=now/300+i*2.09;tkSchein(X+Math.cos(w)*46,y-8+Math.sin(w)*13,8,'#7af0ff',.9);ulKreis(X+Math.cos(w)*46,y-8+Math.sin(w)*13,1.8,'#ffffff',1)}g.restore()}}

/* ---------- Die Ultimate ---------- */
// Der Himmel dreht sich, ihre Krone wächst darin zur Größe eines Berges. Jede Zacke schlägt ein, dann stürzt die ganze Krone herab
WA_ULT.aelis=async function(q){
  const u=q.u,{mx,my}=q,X=Math.max(84,Math.min(W-84,mx));aeSturm(7000,X,1.1);u.cast=1;ulAura(u,'#a8f8ff',1500);aeSchwingen(u,5200,1.1);aeHoch(u,-22,700);aeDonner(.4);
  // K: Lage der Krone, wird unten bewegt
  const K={y:-30,r:20,h:14,a:0,d:0},R0=78,Y0=44;let aus=0;for(const v of[0,1])tkBild(6600,()=>{if(K.a>0&&!aus)aeKrone(X,K.y,K.r,K.h,K.a,v,K.d)},{hinten:!v});
  await sleep(650);for(let i=0;i<4;i++)aeBlitz(aeHand(u)[0],aeHand(u)[1],X+rnd(-60,60),20,1.8,260,i*110,0);
  await anim(720,k=>{K.a=Math.min(1,k*2);K.y=-30+(Y0+30)*k;K.r=20+(R0-20)*k;K.h=14+22*k;K.d=(1-k)*5},EASE.o);tkRing(X,Y0,150,'#a8f8ff',620,.3,5);shake(6,2300*spdF());aeDonner(.6);await sleep(220);
  // Acht Zacken, immer schneller und schwerer
  for(let i=0;i<8;i++){const p=q.zap();if(!p)break;const w=rnd(.2,2.9);aeBlitz(X+Math.cos(w)*K.r,K.y+Math.sin(w)*K.r*.27,p[0],p[1],2.6+i*.4,430);aeBoden(p[0],p[1],38+i*5,6,420);tkSplitter(p[0],p[1]-6,8,['#ffffff','#a8f8ff','#50a0ff'],.8);tkStern(p[0],p[1]-14,34,'#c8ffff',8,320);aeDonner(.35+i*.05);await sleep(290-i*14)}
  // Stille: nur die Krone leuchtet noch
  tkBild(560,k=>{g.globalAlpha=.86*ulA(k,.35,.08);ulVoll('#01020a')},{hinten:1});await anim(480,k=>{K.y=Y0-14*k;K.r=R0+10*k;K.h=36+26*k;K.d=k*2},EASE.io);
  u.cast=0;u.pose='strike';await anim(150,k=>{K.y=Y0-14+(my-Y0+14)*k;K.r=R0+10+16*k;K.d=2+k},EASE.i);
  // Einschlag: der neunte Treffer
  q.zap();aeBlitz(X+30,-50,mx,my,10,1000);for(const[i,p]of q.P.entries())aeBlitz(p[0]+(i%2?-70:70),-40,p[0],p[1],4.5,720,40+i*50);for(const d of[-1,1])aeBlitz(X+d*120,-40,X+d*K.r,my+4,3.5,620,120);
  ulBlitz(420,'#e8fcff',.9);aeDonner(1.4);baGrollen();for(const[x,y]of q.P)ulSaeule(x,y,20,'#a8f0ff','#3a70ff',900,.6);
  aeEin(mx,my,2);ulWelle(mx,my,'#a8f8ff',270,1100);tkBild(900,k=>tkSchein(mx,my-20,150*(.5+k*.5),'#a8f8ff',(1-k)**2),{hell:1});ulTruemmer(mx,my-4,44,['#ffffff','#a8f8ff','#50a0ff','#2a3870'],1.15);ulWucht(mx,my-16,21,1300,.24);
  // Die Krone steht noch einen Moment um die Gegner und zerspringt dann
  await anim(760,k=>{K.h=62*(1-k*.35);K.a=1-k*k;K.r=K.r+.25;K.d+=.03},EASE.l);aus=1;tkFunken(X,my-24,50,['#ffffff','#a8f8ff','#fff0b0'],{w:80,h:14,vmin:10,vmax:60,vy:-30,g:-10,lmin:500,lmax:1200});
  await sleep(300);u.pose=null;await aeHoch(u,0,300);
};

/* ---------- Als Gegnerin auf dem Sternenturm ---------- */
BA_BILD.sturmkoenigin={
  // Der ganze Himmel läuft in ihr Zepter und entlädt sich in einem Punkt
  async 'Zepterblitz'(e,z){
    aeSturm(4300,z.tx,1.05);e.cast=1;ulAura(e,'#a8f8ff',1500);const[x,y]=ulPC(e);for(let i=0;i<7;i++)aeBlitz(rnd(0,320),-40,x+14,y-44,1.5+i*.3,280,i*170,0);aeBoden(eF(e)[0],eF(e)[1],110,10,1400);shake(5,1300*spdF());aeDonner(.5);await sleep(1250);
    tkBild(420,k=>{g.globalAlpha=.8*ulA(k,.3,.1);ulVoll('#01020a')},{hinten:1});tkBild(420,k=>{const q=EASE.i(k);tkSchein(x+14,y-44,10+34*q,'#a8f8ff',1);ulKreis(x+14,y-44,3+6*q,'#ffffff',1)},{hell:1});await sleep(400);
    e.cast=0;e.pose='strike';aeBlitz(z.tx-44,-50,z.tx,z.ty,11,900);for(const d of[-1,1])aeBlitz(z.tx+d*90,-40,z.tx+d*30,z.ty+3,3.4,600,60);await sleep(60);
    aeDonner(1.3);baEin(z,z.tx,z.ty,'#a8f8ff',['#ffffff','#a8f8ff','#fff6a0','#50a0ff'],20,'#e8fcff');ulSaeule(z.tx,z.ty,24,'#c8ffff','#3a70ff',900,.85);aeEin(z.tx,z.ty,1.6);await sleep(420);aeBlitz(z.tx+60,-40,z.tx+8,z.ty,4,460);aeDonner(.5);await sleep(950)},
  // Erst Stille, dann eine Windhose, die bis in das Auge am Himmel reicht
  async 'Auge des Sturms'(e,z){
    const br=Math.max(62,...z.ziele.map(m=>Math.abs(pF(m)[0]-z.mx)+30));aeSturm(5000,z.mx,1.15,.8);e.cast=1;ulAura(e,'#a8f8ff',1200);await sleep(1050);shake(9,2300*spdF());aeDonner(.7);
    const wo=k=>40+EASE.io(ulK(k,0,.45))*(z.mx-40);for(const v of[0,1])tkBild(2700,k=>aeHose(wo(k),z.my+8,k,ulA(k,.1,.18),br*(.6+.5*ulK(k,0,.5)),v),{hinten:!v});
    for(let i=0;i<5;i++)aeBlitz(60+i*26,-40,60+i*30,z.my-rnd(0,40),2,300,240+i*170,0);await sleep(1260);
    aeDonner(1.1);baEin(z,z.mx,z.my,'#a8f8ff',['#ffffff','#a8d8e8','#8a7a5a'],18,'#e0fcff');z.ziele.forEach((m,i)=>{const[x,y]=pF(m);aeBlitz(x+rnd(-60,60),-40,x,y,3.6,520,i*110)});aeEin(z.mx,z.my,1.5);await sleep(1650)}
};
