// Sunseal · Nox’ Ultimates: „Mondgeheul“ auf vier Pfoten und „Mondbrecher“ als Werwolf
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach kraftkunst.js, vor start.js).
// Baut auf ultimates.js (Bühne, doLB) und kraftbild.js (Ballen, Funken, kfWolf) auf. Welche der beiden dran ist, entscheidet lbId.
LB.noxwolf={n:'Mondbrecher'};UL_FARBE.noxwolf=['#b0a4ff','#1a1244'];
const NU_NEBEL=['#e4e8ff','#8c98f0','#4448a8','#1c1c54'],NU_STEIN=['#f4f2ff','#c8c8e4','#8a88b4'];

/* ---------- Bausteine ---------- */
// Der Mond als Bild: Krater, Meere und Schatten am Rand, einmal gemalt
let NU_MOND=null;
function nuMondBild(){if(NU_MOND)return NU_MOND;const n=256,c=NU_MOND=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');let s=4711;const z=(a,b)=>a+(s=(s*16807)%2147483647)/2147483647*(b-a),kreis=(X,Y,r,f,a)=>{x.globalAlpha=a;x.fillStyle=f;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
  x.save();x.beginPath();x.arc(128,128,126,0,7);x.clip();x.fillStyle='#eceeff';x.fillRect(0,0,n,n);
  for(const[X,Y,r]of[[84,78,34],[118,92,28],[70,116,24],[158,64,20],[176,142,36],[148,168,26],[96,180,22],[200,108,18]])for(let i=0;i<7;i++)kreis(X+z(-r,r)*.6,Y+z(-r,r)*.6,r*z(.4,.8),'#a9b0dc',.17);
  for(let i=0;i<46;i++){const w=z(0,6.28),d=Math.sqrt(z(0,1))*116,r=i<7?z(9,16):z(2,6),X=128+Math.cos(w)*d,Y=128+Math.sin(w)*d;kreis(X-r*.14,Y-r*.14,r*1.16,'#ffffff',.6);kreis(X,Y,r,'#9098cc',.62);kreis(X+r*.2,Y+r*.22,r*.78,'#c2c8ee',.75)}
  const v=x.createRadialGradient(100,96,60,128,128,130);v.addColorStop(0,'#5a54b800');v.addColorStop(.7,'#5a54b822');v.addColorStop(1,'#3a3490b0');x.globalAlpha=1;x.fillStyle=v;x.fillRect(0,0,n,n);x.restore();return c}
function nuMond(x,y,r,a,hof=1){g.save();g.globalCompositeOperation='lighter';tkSchein(x,y,r*3.1,'#6a6af0',a*.5*hof);tkSchein(x,y,r*1.7,'#b8bcff',a*.55*hof);g.restore();g.save();g.globalAlpha=a;g.imageSmoothingEnabled=true;g.drawImage(nuMondBild(),x-r,y-r,r*2,r*2);g.restore()}
// Nacht mit Wolkenbänken, zwei Bergketten und einem Tannensaum
function nuNacht(a,zug=.012){ulSternhimmel(a);for(let i=0;i<9;i++)kfMal(i%4,i%2?'#1a1c56':'#2a2a78',((i*53+now*zug)%440)-60,16+(i*23)%46,34,i,a*.4)}
function nuWald(a){ulBerge('#10103a',32,2.7,a);g.globalAlpha=a;for(let i=0;i<52;i++){const x=i*10-96+(i*37%7),h=9+i*29%13;ulVieleck([[x-5,UL_BODEN+3],[x,UL_BODEN-h],[x+5,UL_BODEN+3]],'#06061c')}}
const nuZu=(u,px,py)=>async(x,y,ms,e)=>{const tx=x-(px+12),ty=y-(py+32),x0=u.ox||0,y0=u.oy||0;u.back=tx>x0+4;await anim(ms,k=>{u.ox=x0+(tx-x0)*k;u.oy=y0+(ty-y0)*k},e||EASE.io)};
// Geheul: Ringe aus Schall, die das Bild mitziehen
function nuGeheul(x,y,n=4,abst=190,R=230,strahl=0){for(let i=0;i<n;i++){tkRing(x,y,R,i%2?'#d8d4ff':'#8c88ff',1000,1,3.4,i*abst);tkSpaeter(i*abst,()=>kfWelle(x,y,R*.7,620,.08))}if(strahl)kfStrahlen(x,y,R*.62,'#8c90ff',n*abst+400,11)}
// Augenpaare, die im Dunkel des Waldes aufgehen
function nuAugen(ms){const P=tkRnd(19,i=>[i*21-28+rnd(-6,6),UL_BODEN-rnd(1,8),rnd(.05,.42),rnd(.75,1.25),rnd(0,6)]);tkBild(ms,k=>{const a=1-ulK(k,.82,1);for(const[x,y,d,s,p]of P){const q=EASE.o(ulK(k,d,d+.07))*(Math.sin(now/310+p)>.985?.1:1);if(q<=0)continue;for(const v of[-1,1]){tkSchein(x+v*2.6*s,y,6*s,'#ffa020',a*q*.8);g.globalAlpha=a;ulVieleck([[x+v*4.3*s,y-1.7*s*q],[x+v*1.1*s,y+.7*s*q],[x+v*3.4*s,y+1.1*s*q]],'#fff2a8')}}},{hell:1,hinten:1})}
// Der Große Wolf: Kopf und Mähne aus Nacht und Sternen, schaut nach links. m öffnet das Maul, der Ursprung liegt im Kiefergelenk
const nuZ=(i,n)=>{const v=Math.sin(i*12.9898+n*78.233)*43758.5453;return v-Math.floor(v)};
// Fellsträhnen vom Nacken bis zur Brust, von hinten nach vorn übereinander: Wurzel, Richtung, Länge, Breite, Welle, Farbe
const NU_HAAR=tkRnd(84,i=>{const t=i/83,v=nuZ(i,1)*2-1;return{x:112-94*t+nuZ(i,2)*8,y:(8-10*t)+v*(44-14*t),w:.16+v*(.62+.2*t)+(nuZ(i,3)-.5)*.24,l:(46+nuZ(i,4)*44)*(1-t*.35),b:7+nuZ(i,5)*6,p:nuZ(i,6)*6+t*5,c:v<-.35?2:nuZ(i,7)<.4?1:0,t}});
const NU_STERNE=tkRnd(70,i=>[-4+nuZ(i,8)*120,-44+nuZ(i,9)*92,i%7?.9:1.7,nuZ(i,10)*6]);
// Gesicht, Rand (nur vorn, hinten geht der Kopf ins Fell über) und Unterkiefer
const NU_VORN='M6 3 C-4 -1 -12 -2 -22 0 C-34 3 -44 2 -54 4 Q-62 6 -67 1 Q-70 -4 -66 -9 C-58 -14 -46 -15 -36 -18 C-27 -21 -23 -27 -15 -32 C-7 -37 0 -39 7 -41 Q10 -60 23 -78 Q32 -60 33 -41',
  NU_OBEN=NU_VORN+' C42 -38 47 -31 46 -22 L60 -17 L46 -9 L58 3 L42 5 L48 19 L31 16 L29 28 L16 15 Z',NU_UNTEN='M8 1 C-8 5 -24 8 -40 7 Q-52 5 -57 10 Q-55 17 -45 19 C-30 21 -20 24 -8 27 L-5 34 L5 29 L12 37 L20 29 L32 31 L28 12 Z',NU_KINN='M-24 6.4 Q-34 8 -40 7 Q-52 5 -57 10 Q-55 17 -45 19 C-30 21 -20 24 -8 27 L-5 34 L5 29 L12 37';
let NU_P=null;
function nuGrosserWolf(x,y,s,m,a){
  if(a<=.01)return;const P=NU_P||(NU_P={o:new Path2D(NU_OBEN),v:new Path2D(NU_VORN),u:new Path2D(NU_UNTEN),k:new Path2D(NU_KINN)}),lin=(...f)=>{const G=g.createLinearGradient(...f.splice(0,4));f.forEach(([q,c])=>G.addColorStop(q,c));return G};
  g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';
  // Hals und Mähne: vorn dicht und dunkel, nach hinten zu Nebel verweht
  g.globalCompositeOperation='lighter';tkSchein(40,0,130,'#4a48d8',a*.55);g.globalCompositeOperation='source-over';g.globalAlpha=a;
  g.fillStyle=lin(10,0,165,20,[0,'#0c0a28'],[.45,'#141240'],[1,'#1c1a5400']);g.beginPath();g.moveTo(8,-40);g.bezierCurveTo(50,-58,110,-56,175,-44);g.lineTo(180,86);g.bezierCurveTo(110,76,40,54,6,20);g.fill();
  let nr=0;for(const h of NU_HAAR){if(!kfDa(nr++))continue;const v=Math.sin(now/260+h.p)*(3+7*(1-h.t)),c=Math.cos(h.w),n=Math.sin(h.w),E=[h.x+c*h.l,h.y+n*h.l+v],M=[h.x+c*h.l*.55+n*5,h.y+n*h.l*.4-5+v*.3],[f0,f1]=[['#0e0c2e','#3a38a0'],['#0a0824','#24226e'],['#1c1a56','#8a86f4']][h.c],f=(1-h.t)*.75;
    g.globalAlpha=a*(1-f*.55);g.fillStyle=lin(h.x,h.y,...E,[0,f0],[.55,f1],[1,f1+(h.t<.4?'30':'d0')]);g.beginPath();g.moveTo(h.x+n*h.b,h.y-c*h.b);g.quadraticCurveTo(M[0]+n*h.b,M[1]-c*h.b,...E);g.quadraticCurveTo(M[0]-n*h.b,M[1]+c*h.b,h.x-n*h.b,h.y+c*h.b);g.fill()}
  for(const[X,Y,r,p]of NU_STERNE){g.globalAlpha=a*Math.sin(now/300+p)**2*.9;g.fillStyle=r>1?'#ffffff':'#a8b0ff';g.fillRect(X+20,Y,r,r)}
  // Rachen: glüht aus der Tiefe
  const o=m*.38,dreh=(X,Y,w)=>[X*Math.cos(w)-Y*Math.sin(w),X*Math.sin(w)+Y*Math.cos(w)],A=dreh(-60,0,o),B_=dreh(-52,12,-m),R=g.createRadialGradient(2,4,1,2,4,58);R.addColorStop(0,'#e8e0ff');R.addColorStop(.18,'#8a70ff');R.addColorStop(.5,'#2c1070');R.addColorStop(1,'#0c0424');
  g.globalAlpha=a;g.fillStyle=R;g.beginPath();g.moveTo(12,2);g.lineTo(...A);g.quadraticCurveTo(-34,(A[1]+B_[1])/2,...B_);g.lineTo(12,14);g.fill();
  // Zunge
  g.save();g.rotate(-m*.8);g.fillStyle=lin(6,0,-44,8,[0,'#3a1470'],[1,'#a06ae0']);g.beginPath();g.moveTo(8,8);g.quadraticCurveTo(-20,-3,-42,3);g.quadraticCurveTo(-46,8,-38,10);g.lineTo(8,14);g.fill();g.restore();
  const zahn=(X,Y,l,b,v)=>{g.fillStyle=lin(0,Y,0,Y+l*v,[0,'#8a90d8'],[.35,'#ffffff'],[1,'#f4f2ff']);g.beginPath();g.moveTo(X-b,Y);g.quadraticCurveTo(X-b*.5,Y+l*.6*v,X+b*.7,Y+l*v);g.quadraticCurveTo(X+b*1.1,Y+l*.4*v,X+b,Y);g.fill()};
  const teil=(p,rand,w,mal,zaehne)=>{g.save();g.rotate(w);zaehne();g.globalAlpha=a;g.fillStyle=lin(-24,-60,14,44,[0,'#6462d8'],[.4,'#2a2876'],[.72,'#121036'],[1,'#08061c']);g.fill(p);g.save();g.clip(p);mal();g.restore();
    g.globalCompositeOperation='lighter';g.strokeStyle='#5a58ff';for(const[l,al]of[[9,.14],[4.5,.26]]){g.globalAlpha=a*al;g.lineWidth=l;g.stroke(rand)}g.globalCompositeOperation='source-over';g.globalAlpha=a*.95;g.strokeStyle='#cac6ff';g.lineWidth=1;g.stroke(rand);g.restore()};
  teil(P.u,P.k,-m,()=>{for(const X of[-34,-20,-6,8,20])ulVieleck([[X-3,34],[X+7,13],[X+8,36]],'#24226a')},()=>{g.globalAlpha=a;zahn(-49,8,-17,2.7,1);for(let i=0;i<5;i++)zahn(-39+i*7.4,9,-7+i*.4,2,1)});
  teil(P.o,P.v,o,()=>{
    // Ohr, Nasenrücken, Wangenfell, Falten beim Knurren
    ulVieleck([[12,-42],[22,-71],[29,-40]],'#0c0a2a');ulVieleck([[15,-43],[21.6,-63],[22,-41]],'#5c4694');
    ulVieleck([[-66,-9],[-36,-18],[-15,-32],[7,-41],[0,-34],[-15,-26],[-34,-14.6],[-62,-6.6]],'#8482ea');
    for(const[X,Y,l,w]of[[8,-36,20,.1],[-2,-14,20,.5],[14,-28,24,.25],[8,-8,24,.55],[24,-20,26,.4],[22,-2,24,.7],[34,-30,18,.3],[6,2,18,.8],[32,-10,24,.6]]){const c=Math.cos(w),n=Math.sin(w);ulVieleck([[X+n*3.6,Y-c*3.6],[X+c*l,Y+n*l],[X-n*3.6,Y+c*3.6]],'#0c0a2c');ulVieleck([[X+n*3.6,Y-c*3.6],[X+c*l,Y+n*l],[X+c*4,Y+n*4]],'#5450b8')}
    g.strokeStyle='#100e34';g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-50+i*8,-10-i*2);g.quadraticCurveTo(-46+i*8,-6-i,-49+i*8,-2.4);g.stroke()}
    g.fillStyle='#04030f';g.beginPath();g.ellipse(-66,-6,6,5,.3,0,7);g.fill();g.fillStyle='#b8b4ff';g.fillRect(-67,-9.5,4,1.4);
    ulVieleck([[-34,-15.4],[-10,-30],[3,-26],[-9,-19],[-28,-12]],'#080622')},
    ()=>{g.globalAlpha=a;zahn(-54,3,21,3.2,1);zahn(-61,3,8,1.9,1);for(let i=0;i<5;i++)zahn(-45+i*8,1.5,i===3?12:7.6,2.3,1)});
  // Auge, das eine Spur aus Glut zieht
  g.rotate(o);g.globalCompositeOperation='lighter';tkSchein(-18,-20,20,'#ff9a20',a*.85);const f=Math.sin(now/80)*2;g.globalAlpha=a*.8;ulVieleck([[-14,-23.6],[14,-32+f*.5],[44,-31+f*1.6],[14,-27+f*.6],[-10,-18.6]],lin(-12,-22,44,-31,[0,'#ffb040'],[1,'#ff6a1000']));g.globalCompositeOperation='source-over';g.globalAlpha=a;ulVieleck([[-29,-15.2],[-10,-26],[-11,-18.4],[-20,-14.6]],'#ffb428');ulVieleck([[-26,-16.2],[-12,-24],[-13,-18.6],[-20,-15.8]],'#fff8c8');ulVieleck([[-18.6,-20.6],[-16.6,-21.8],[-16.8,-15.8],[-18.4,-15.4]],'#1c0a04');
  g.restore()}
// Zwei Reihen riesiger Fänge schlagen über den Gegnern zusammen
function nuBiss(x,y,ms){const Z=[[-92,44,12],[-68,78,15],[-42,46,12],[-20,38,10],[0,36,10],[20,38,10],[42,46,12],[68,78,15],[92,44,12]];
  tkBild(ms,k=>{const zu=k<.3?EASE.i(k/.3):1,a=1-ulK(k,.62,1),b=k>.3&&k<.55?rnd(-1.6,1.6):0;g.globalAlpha=a*.72*Math.min(1,k*8);ulVoll('#030212');
    for(const v of[-1,1]){const Y=y+b+v*(6+150*(1-zu));for(const[d,h,br]of Z){const X=x+(d+(v>0?10:0))*1.08,H_=h*(v>0?.86:1),wz=Y+v*(H_-14)+v*(d*d*.0022),sp=wz-v*H_,G=g.createLinearGradient(0,wz,0,sp);G.addColorStop(0,'#2a2680');G.addColorStop(.4,'#a8a6f4');G.addColorStop(.75,'#ffffff');G.addColorStop(1,'#ffffff');
      for(const[f,c,al]of[[1.5,'#6a60ff',.3],[1,G,1]]){g.globalAlpha=a*al;g.fillStyle=c;g.beginPath();g.moveTo(X-br*f,wz);g.quadraticCurveTo(X-br*.7*f,wz-v*H_*.6,X+br*.2,sp-v*(f-1)*6);g.quadraticCurveTo(X+br*.9*f,wz-v*H_*.5,X+br*f,wz);g.fill()}
      g.globalAlpha=a*.5;ulVieleck([[X+br*.3,wz],[X+br*.25,sp+v*4],[X+br*.95,wz]],'#5a56c0')}
      const W_=(d,h)=>Y+v*(h*(v>0?.86:1)-22+d*d*.0022),L=[[x-330,Y+v*60],[x-130,Y+v*46],...Z.map(([d,h])=>[x+(d+(v>0?10:0))*1.08,W_(d,h)]),[x+140,Y+v*46],[x+400,Y+v*60]];g.globalAlpha=a;g.beginPath();g.moveTo(...L[0]);for(let i=1;i<L.length-1;i++)g.quadraticCurveTo(...L[i],(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2-v*5);g.lineTo(...L[L.length-1]);g.strokeStyle='#6a5cff';g.lineWidth=2;g.stroke();g.lineTo(x+400,Y+v*300);g.lineTo(x-330,Y+v*300);g.fillStyle='#0a0624';g.fill()}})}

/* ---------- Mondgeheul ---------- */
// Nox springt vor den Mond und heult. Im Wald gehen Augen auf, das Rudel kreist die Gegner ein und wird zu einem einzigen Großen Wolf,
// der über ihnen zuschnappt. Schwächt alle und setzt eine Fährte. Werte wie zuvor.
LBK.wolf=async function(u){
  const ens=aliveEn(),[mx,my]=ulMitte(ens),[px,py]=pPos(B.pa.indexOf(u)),zu=nuZu(u,px,py),MX=172,MY=44;let puls=0;
  ulBuehne(7300,['#03030e','#10103e','#4240a0'],['#1c1a4c','#05050f'],(k,a)=>{nuNacht(a);const q=EASE.o(ulK(k,0,.16)),p=Math.max(0,1-(now-puls)/420);nuMond(MX,MY+60*(1-q),38+p*3,a,1+p*.8);nuWald(a);
    g.globalAlpha=a;ulVieleck([[MX-52,UL_BODEN+4],[MX-40,UL_BODEN-5],[MX-24,UL_BODEN-9],[MX-15,UL_BODEN-18],[MX+13,UL_BODEN-19],[MX+22,UL_BODEN-11],[MX+42,UL_BODEN-7],[MX+58,UL_BODEN+4]],'#04040f');g.strokeStyle='#8c8cf0';g.lineWidth=1;g.beginPath();g.moveTo(MX-24,UL_BODEN-9);g.lineTo(MX-15,UL_BODEN-18);g.lineTo(MX+13,UL_BODEN-19);g.lineTo(MX+22,UL_BODEN-11);g.stroke()});
  const nebel=(ms,n,al)=>kfBallen(ms,tkRnd(n,()=>({x:rnd(-60,W+60),y:rnd(94,176),vx:rnd(-46,46),vy:rnd(-5,3),b:.8,h:2,r0:16,r1:rnd(28,46),d:rnd(0,ms*.45),l:rnd(1100,ms*.55),F:NU_NEBEL,a:al})),{hell:1});nebel(5200,26,.13);
  ulAura(u,'#a8a0ff',700);u.pose='wind';await sleep(520);
  // Sprung auf den Felsen vor dem Mond
  kfStaub(px+12,py+32,8,70,NU_NEBEL,9,700);u.pose=null;u.run=1;await zu(MX+2,UL_BODEN-17,430,EASE.o);u.run=0;u.back=0;await sleep(130);
  u.pose='cast';sfx('blip');puls=now;const[hx,hy]=pC(u);nuGeheul(hx-8,hy-8,4,210);zoom(MX,66,.16,1100*spdF());shake(5,1000*spdF());nuAugen(3300);for(const i of[1,2,3])tkSpaeter(i*210,()=>{puls=now});await sleep(1150);
  // Das Rudel bricht aus dem Wald und kreist die Gegner ein, immer schneller und enger
  sfx('hit');const N=9,ms=1950,R=tkRnd(N,i=>[i/N*6.283,rnd(0,6),rnd(.88,1.14),rnd(-5,5)]),lage=(k,w0)=>{const w=w0+k*2.4+k*k*8.6,r=k<.34?300-(300-112)*EASE.o(k/.34):k<.7?112-22*ulK(k,.34,.7):90*(1-EASE.i(ulK(k,.7,1)));return[mx+Math.cos(w)*r,my+6+Math.sin(w)*r*.4,Math.sin(w)]};
  for(const vorn of[0,1])tkBild(ms,k=>{const a=ulA(k,.05,.06);for(const[w0,p,s,d]of R){const[x,y,t]=lage(k,w0);if((t>0)!==!!vorn)continue;const S_=s*(1.05+t*.2)*(1-.5*EASE.i(ulK(k,.8,1))),li=t>0?-1:1;g.save();for(let j=1;j<7;j++){const[a1,b1]=lage(Math.max(0,k-j*.011),w0);kfMal(j%4,j<3?'#8088f0':'#3a3ca8',a1,b1+d-13*S_,(12-j*1.1)*S_,j+k*5,a*(.4-j*.05))}g.globalAlpha=a*.4;g.fillStyle='#000010';g.beginPath();g.ellipse(x,y+d+1,20*S_,3.6*S_,0,0,7);g.fill();g.translate(x,y+d);g.scale(-li,1);kfWolf(0,0,S_,k*40+p,a);g.restore()}},{hinten:!vorn});
  shake(3,1500*spdF());
  for(let n=0;n<2;n++){await sleep(n?430:760);ens.forEach((t,i)=>tkSpaeter(i*70,()=>{const[x,y]=eC(t);tkKralle(x,y,1.3+t.s*.12,n?'#ffffff':'#9c98ff',n?-1:1,480);kfFunken(x,y,9,['#c8d0ff','#8078ff'],{v1:190})}))}
  await sleep(700);
  // Aus dem Rudel wird einer
  tkBild(520,k=>tkSchein(mx+20*k,my-14,110,'#8c88ff',(1-k)**2*.9),{hell:1});kfWelle(mx,my-10,120,460,.12);kfBallen(1100,tkRnd(26,()=>{const v=rnd(60,210);return{x:mx+rnd(-30,60),y:my+rnd(-14,10),vx:v,vy:-v*rnd(.1,.7),b:1.8,h:8,r0:9,r1:rnd(20,34),d:rnd(0,160),l:rnd(600,950),F:NU_NEBEL,a:.2}}),{hell:1});
  const GX=mx+122,GY=82,ZX=mx+44,ZY=my-20;
  tkBild(1720,k=>{const da=EASE.o(ulK(k,0,.24)),vor=EASE.i(ulK(k,.66,.82)),aus=ulK(k,.24,.62),m=k<.24?.08:k<.66?.08+.68*EASE.io(ulK(k,.26,.42))+Math.sin(now/38)*.025*aus:.8*(1-EASE.i(ulK(k,.76,.84))),z=EASE.io(ulK(k,.55,.66))*(1-vor);
    nuGrosserWolf(GX+(ZX-GX)*vor+z*22,GY+34*(1-da)+(ZY-GY)*vor-z*6,(.94+.16*da+.46*vor),m,da*(1-ulK(k,.86,1)))});
  await sleep(500);sfx('hit');nuGeheul(GX-34,GY+10,3,130,190,1);shake(9,620*spdF());await sleep(720);
  nuBiss(mx,my-18,760);await sleep(225);
  ulBlitz(420,'#e4e0ff',.95);sfx('hit');kfWelle(mx,my-18,190,620,.14);kfStrahlen(mx,my-18,170,'#a8a4ff',820,17);
  for(const t of aliveEn()){const[x,y]=eC(t);hurt(t,lbd(u,t,1.9),1,{heavy:1});kfFunken(x,y,14,['#ffffff','#b8b4ff','#6a60ff'],{v0:110,v1:340});if(t.hp>0){setBuf(t,'schwach',3);setBuf(t,'mark',3);tkSpaeter(520,()=>fx(x,y-t.s*10-20,'Angriff ↓ Fährte','#d0c0ff'))}}
  kfLicht(mx,my+8,190,'#7a70ff',1000,1);ulRisse(mx,my+8,1500,'#9a90ff',14,150);ulWelle(mx,my+8,'#a89cff',230,950);kfStaub(mx,my+8,22,190,NU_NEBEL,20,1300);ulTruemmer(mx,my-6,30,['#1c1a50','#8a84f0','#ffffff']);ulWucht(mx,my-20,19,1000,.22);
  // Der Große Wolf zerfällt zu Sternen, die zum Mond steigen
  const S_=tkRnd(70,()=>[mx+rnd(-70,120),my+rnd(-60,16),rnd(0,.45),rnd(0,6),Math.random()<.25]);tkBild(1700,k=>{for(const[x,y,d,p,b]of S_){const q=ulK(k,d,d+.55);if(q<=0||q>=1)continue;const e=EASE.i(q);g.globalAlpha=Math.sin(q*Math.PI);g.fillStyle=b?'#ffffff':'#a8b0ff';const s=b?2.4:1.4;g.fillRect(x+(MX-x)*e+Math.sin(q*6+p)*7,y+(MY-y)*e,s,s)}},{hell:1});
  await sleep(1050);u.pose=null;await lbHeim(u);await sleep(200)};

/* ---------- Mondbrecher ---------- */
// Bruchstücke des Mondes: Kern, innerer und äußerer Kranz; gemeinsame Ecken, damit alles lückenlos zusammenpasst
let NU_BRUCH=null;
function nuBruch(){if(NU_BRUCH)return NU_BRUCH;let s=90210;const z=(a,b)=>a+(s=(s*16807)%2147483647)/2147483647*(b-a),n=8,E=[.36,.72,1.12].map((r,j)=>tkRnd(n,i=>{const w=(i+z(-.26,.26)+j*.3)/n*6.283,R=r*(j<2?z(.84,1.16):1);return[Math.cos(w)*R,Math.sin(w)*R]})),L=[E[0]];
  for(let j=0;j<2;j++)for(let i=0;i<n;i++){const h=(i+1)%n;L.push([E[j][i],E[j+1][i],E[j+1][h],E[j][h]])}
  return NU_BRUCH=L.map((p,i)=>{const r=Math.min(1,1/Math.max(...p.map(q=>Math.hypot(...q)))),m=[p.reduce((a,q)=>a+q[0],0)/p.length*r,p.reduce((a,q)=>a+q[1],0)/p.length*r];return{p,m,d:z(-1,1),v:z(.7,1.35),i}})}
// Ein Stück, um seine Mitte gedreht: dunkle Bruchkante dahinter, Mondfläche, glühender Rand
function nuStueck(b,x,y,r,w,a,glut=1){if(a<=.01)return;g.save();g.translate(x,y);g.rotate(w);g.scale(r,r);g.translate(-b.m[0],-b.m[1]);const weg=()=>{g.beginPath();b.p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath()};
  g.beginPath();g.arc(0,0,1,0,7);g.clip();g.save();g.translate(.05,.07);g.globalAlpha=a;g.fillStyle='#4a3cb0';weg();g.fill();g.restore();
  g.save();weg();g.clip();g.globalAlpha=a;g.imageSmoothingEnabled=true;g.drawImage(nuMondBild(),-1,-1,2,2);g.restore();
  g.globalCompositeOperation='lighter';weg();for(const[l,c,al]of[[.13,'#5a40f0',.3],[.034,'#c0b4ff',.85]]){g.globalAlpha=a*al*glut;g.strokeStyle=c;g.lineWidth=l;g.stroke()}g.restore()}
// Fallendes Bruchstück mit Schweif. Schlägt nach ms ein und ruft dann ein(x,y) auf
function nuMeteor(b,A,E,r,ms,ein){const w0=rnd(0,6),d=rnd(-5,5),L=Math.hypot(E[0]-A[0],E[1]-A[1])||1,cx=(E[0]-A[0])/L,cy=(E[1]-A[1])/L;tkBild(ms,k=>{const q=EASE.i(k),x=A[0]+(E[0]-A[0])*q,y=A[1]+(E[1]-A[1])*q,l=Math.min(110,L*q);g.save();g.globalCompositeOperation='lighter';for(const[f,c,al]of[[1.25,'#4a3cff',.35],[.8,'#a49cff',.6],[.34,'#ffffff',.9]]){const G=g.createLinearGradient(x,y,x-cx*l,y-cy*l);G.addColorStop(0,c);G.addColorStop(1,c+'00');g.globalAlpha=al;ulVieleck([[x-cy*r*f,y+cx*r*f],[x+cy*r*f,y-cx*r*f],[x-cx*l,y-cy*l]],G)}tkSchein(x,y,r*3,'#8a80ff',.7);g.restore();nuStueck(b,x,y,r*1.9,w0+d*k,1)});tkSpaeter(ms,()=>ein(...E))}
function nuEinschlag(x,y,s){tkGlanz(x,y-6,34*s,'#c8c4ff',320,.9);tkRing(x,y,46*s,'#a49cff',480,.34,5);kfFunken(x,y-4,Math.round(12*s),['#ffffff','#b8b0ff','#6a5cff'],{st:1.2,v0:90,v1:260});tkSplitter(x,y-4,Math.round(8*s),NU_STEIN,.9*s);kfStaub(x,y,7,80*s,NU_NEBEL,9*s,700);ulRisse(x,y,900,'#a49cff',6,40*s)}
// Der Werwolf springt vor den Mond, schlägt ihn mit drei Hieben in Stücke, lässt sie auf die Gegner regnen
// und kommt auf dem größten Brocken selbst herunter. Reißt die Deckung auf; gewöhnliche Gegner taumeln manchmal.
LBK.noxwolf=async function(u){
  const ens=aliveEn(),[mx,my]=ulMitte(ens),D=ens.map(t=>[t,lbd(u,t,2)]),[px,py]=pPos(B.pa.indexOf(u)),zu=nuZu(u,px,py),MX=160,MY=48,MR=43,BR=nuBruch(),M={r:0,riss:[],z:0,ab:new Set(),t:0,puls:-1e9};
  const treffer=(t,d,o)=>{if(t.hp>0)hurt(t,Math.max(1,Math.round(d)),1,o)};
  ulBuehne(8600,['#030208','#150c3c','#4a34a0'],['#1c1444','#050410'],(k,a)=>{nuNacht(a,.02);M.r=MR*(.45+.55*EASE.o(ulK(k,0,.14)));const y=MY+70*(1-EASE.o(ulK(k,0,.1))),j=now-M.puls<260?rnd(-2.4,2.4):0;
    if(!M.t){nuMond(MX+j,y+j*.6,M.r,a);
      // Klauenspuren glühen in der Mondfläche
      g.save();g.beginPath();g.arc(MX+j,y+j*.6,M.r,0,7);g.clip();for(const[w,t0]of M.riss){const q=EASE.o(Math.min(1,(now-t0)/150)),c=Math.cos(w),n=Math.sin(w);for(const o of[-13,0,13])for(const[f,cc,al]of[[3.4,'#2a1470',.9],[1.9,'#8a70ff',1],[.8,'#ffffff',1]]){g.globalAlpha=a*al;const A=[MX-c*46-n*o,y-n*46+c*o],E=[A[0]+c*92*q,A[1]+n*92*q],m=[(A[0]+E[0])/2+n*5,(A[1]+E[1])/2-c*5];ulVieleck([A,[m[0]-n*f,m[1]+c*f],E,[m[0]+n*f,m[1]-c*f]],cc)}}g.restore()}
    else{const T=(now-M.t)/spdF(),q=EASE.o(Math.min(1,T/900)),gl=1-ulK(k,.8,1);g.save();g.globalCompositeOperation='lighter';tkSchein(MX,y,M.r*(2.4+q),'#6a40f0',a*.6*gl);tkSchein(MX,y,M.r*(1-q*.35),'#d0b8ff',a*.6*(1-q*.5)*gl);g.restore();
      for(const b of BR){if(M.ab.has(b.i))continue;const f=1+q*.62*b.v+Math.sin(now/500+b.i)*.03;nuStueck(b,MX+b.m[0]*M.r*f,y+b.m[1]*M.r*f,M.r,b.d*(q*.7+T/5200),a)}}
    nuWald(a)});
  // Kraft sammeln, der Boden gibt nach
  ulAura(u,'#a490ff',900);u.pose='wind';ulRisse(px+12,py+32,1300,'#9a86ff',9,64);shake(3,700*spdF());await sleep(760);
  kfStaub(px+12,py+32,14,130,NU_NEBEL,13,900);ulWelle(px+12,py+32,'#a490ff',100,560);kfWelle(px+12,py+26,70,420,.1);sfx('blip');
  u.pose=null;u.run=1;await zu(MX+48,MY+34,330,EASE.o);u.run=0;u.back=0;
  // Drei Hiebe in den Mond, jeder von der anderen Seite
  for(const[i,[x,y,w]]of[[MX-40,MY+30,2.5],[MX+44,MY+26,.62],[MX+2,MY+26,1.62]].entries()){
    u.pose='wind';await sleep(i?90:150);u.pose='strike';await zu(x,y,i<2?130:170,EASE.i);M.riss.push([w,now]);M.puls=now;sfx('hit');tkSchnittNu(MX,MY,w,i);
    kfFunken(MX,MY,18+i*8,['#ffffff','#c8c0ff','#7a68ff'],{v0:110,v1:300+i*60,g_:200});tkSplitter(MX,MY,8+i*5,NU_STEIN,1+i*.25);kfWelle(MX,MY,80+i*26,380,.1);shake(6+i*3,230);await sleep(190)}
  // Einen Atemzug lang hält er noch, dann zerspringt er
  u.pose='cast';u.back=0;await zu(MX+62,MY+58,240,EASE.o);tkBild(520,k=>{g.globalAlpha=.55*ulA(k,.3,.05);ulVoll('#030210')},{hinten:1});tkBild(520,k=>{for(let i=0;i<9;i++){const w=i*.698+.3,l=MR*(1.1+EASE.i(k)*2.4);const G=g.createRadialGradient(MX,MY,1,MX,MY,l);G.addColorStop(0,'#ffffff');G.addColorStop(.35,'#a890ffcc');G.addColorStop(1,'#8a70ff00');g.globalAlpha=k*.9;ulVieleck([[MX,MY],[MX+Math.cos(w-.07)*l,MY+Math.sin(w-.07)*l],[MX+Math.cos(w+.07)*l,MY+Math.sin(w+.07)*l]],G)}},{hell:1});await sleep(500);
  M.t=now;ulBlitz(460,'#efeaff',.95);sfx('hit');kfWelle(MX,MY,210,700,.15);kfStrahlen(MX,MY,190,'#a890ff',900,17);tkRing(MX,MY,190,'#c8c0ff',800,1,8);kfFunken(MX,MY,44,['#ffffff','#c8c0ff','#7a68ff'],{v0:120,v1:400,g_:140});tkSplitter(MX,MY,26,NU_STEIN,1.6,1000);ulWucht(MX,MY,14,700,.12);await sleep(640);
  // Trümmerregen: vier Salven, jede trifft alle
  const V=BR.filter(b=>b.i>0).sort((a,b)=>b.m[1]-a.m[1]);
  for(let n=0;n<4;n++){
    const Z=aliveEn().map(t=>{const[x,y]=eF(t);return[x+rnd(-7,7),y+rnd(-2,3),t]});while(Z.length<3)Z.push([mx+rnd(-74,84),my+rnd(-14,26),null]);
    Z.forEach(([x,y,t],i)=>{const b=V[(n*3+i)%V.length],neu=!M.ab.has(b.i);M.ab.add(b.i);const A=neu?[MX+b.m[0]*MR*1.6,MY+b.m[1]*MR*1.6]:[MX+rnd(-20,70),-34];
      nuMeteor(b,A,[x,y-4],t?10+Math.min(6,t.s*2):9,330+i*45,(X,Y)=>{nuEinschlag(X,Y+4,t?1.1:.8);const e=D.find(q=>q[0]===t);if(e)treffer(t,e[1]*.1,{})})});
    shake(6,260*spdF());await sleep(n===3?200:255)}
  // Der letzte Brocken: Nox steht darauf und reitet ihn in die Tiefe
  await sleep(330);const K=BR[0],r=40,oben=()=>[L.x+4,L.y-r*.7],L={x:MX,y:MY,w:0,z:.5},SX=mx+100,SY=86;let unten=0,weg=0;M.ab.add(0);
  tkBild(3000,k=>{if(weg)return;if(L.los&&!unten){const cx=.62,cy=.78;g.save();g.globalCompositeOperation='lighter';for(const[f,c,al]of[[1.05,'#4a3cff',.4],[.72,'#a49cff',.6],[.34,'#ffffff',.85]]){const G=g.createLinearGradient(L.x,L.y,L.x+cx*170,L.y-cy*170);G.addColorStop(0,c);G.addColorStop(1,c+'00');g.globalAlpha=al;ulVieleck([[L.x-cy*r*.62*f,L.y-cx*r*.62*f],[L.x-cx*r*.5*f,L.y+cy*r*.5*f],[L.x+cy*r*.62*f,L.y+cx*r*.62*f],[L.x+cx*190,L.y-cy*190]],G)}tkSchein(L.x,L.y,r*2.2,'#8a7aff',.8);g.restore()}
    nuStueck(K,L.x,L.y,r*2.3*L.z,L.w,1,unten?1.4+Math.sin(now/40)*.4:1)},{hinten:1});
  await anim(260,k=>{L.x=MX+(SX-MX)*k;L.y=MY+(SY-MY)*k;L.z=.5+.5*k;L.w=-1.3*(1-k)},EASE.io);
  u.run=1;const O=oben();await zu(O[0],O[1]-26,190,EASE.o);await zu(...O,110,EASE.i);u.run=0;u.back=0;sfx('hit');shake(5,180);kfFunken(...O,12,['#ffffff','#c8c0ff'],{st:1.2,v1:190});u.pose='wind';zoom(SX,SY-10,.14,520*spdF());await sleep(330);
  tkBild(330,k=>{g.globalAlpha=.4*EASE.i(k);g.fillStyle='#000008';g.beginPath();g.ellipse(mx,my+6,20+58*k,5+15*k,0,0,7);g.fill()},{hinten:1});
  u.pose='strike';L.los=1;const x0=L.x,y0=L.y,tx=mx+4,ty=my-16;await anim(330,k=>{L.y=y0-10*Math.sin(Math.min(1,k*4)*Math.PI)+(ty-y0)*k;L.x=x0+(tx-x0)*k;L.w=-.5*k;const[a,b]=oben();u.ox=a-(px+12);u.oy=b-(py+32)},EASE.i);
  unten=1;ulBlitz(420,'#e8e2ff',.85);sfx('hit');
  for(const[t,d]of D){const[x,y]=eC(t);if(t.hp<=0)continue;treffer(t,d*.6,{heavy:1,crit:1});if(t.hp>0){setBuf(t,'mark',3);const w=!t.d.boss&&Math.random()<NX_TAUMEL;if(w)t.taumel=1;tkSpaeter(520,()=>fx(x,y-t.s*10-20,w?'Taumelt':'Deckung ↓',w?'#ffe07a':'#ffb070'))}}
  kfWelle(mx,my,230,760,.16,.7);kfLicht(mx,my+8,200,'#7a60f0',1300,.7);ulSaeule(mx,my+4,34,'#a89cff','#4a34c0',700,.3);ulRisse(mx,my+8,1900,'#a890ff',18,190);ulWelle(mx,my+8,'#b0a4ff',270,1100);kfStaub(mx,my+8,30,250,NU_NEBEL,25,1500);ulTruemmer(mx,my,40,['#ffffff','#c8c8e4','#8a78ff','#2a2060'],1.2);kfFunken(mx,my-6,46,['#ffffff','#c0b8ff','#7a68ff'],{st:1.4,v0:140,v1:430});ulWucht(mx,my-16,23,1200,.24);
  // Er brüllt auf dem Brocken, dann zerfällt der zu Licht
  await sleep(430);u.pose='cast';nuGeheul(...pC(u),2,190,180);await sleep(620);
  weg=1;tkGlanz(L.x,L.y,80,'#c8c0ff',460,.9);tkSplitter(L.x,L.y,30,NU_STEIN,1.7,1000);kfFunken(L.x,L.y,30,['#ffffff','#c8c0ff'],{v0:60,v1:240,g_:-40});kfBallen(1000,tkRnd(16,()=>{const w=rnd(0,7),v=rnd(30,130);return{x:L.x,y:L.y,vx:Math.cos(w)*v,vy:Math.sin(w)*v*.6-20,b:2.4,h:16,r0:9,r1:rnd(18,32),l:rnd(600,1000),F:NU_NEBEL,a:.45}}),{hell:1});
  u.pose=null;await lbHeim(u,420);await sleep(350)};
// Drei gleichlaufende Krallenbahnen quer über den Mond
function tkSchnittNu(x,y,w,n){const c=Math.cos(w),s=Math.sin(w);for(const o of[-13,0,13])tkHieb(x-s*o,y+c*o,w,64+n*8,n%2?'#d8d0ff':'#9a86ff',5+n,380,Math.abs(o))}

I18N_D['Mondbrecher']='Moonbreaker';
