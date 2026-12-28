// Sunseal · Blutbild: das Aussehen aller Blutkünste der Vampirgestalt (Fledermäuse, Schwingen, flüssiges Blut, Lanzen, Blutmond)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach noxultimate.js, vor kampfhilfe.js).
// Nur Aussehen. Werte und Wirkung der Künste stehen in vampir.js, ebenso der Ablauf der Ultimate „Karmesinnacht“.
// Baut auf techniken.js (TK), kraftbild.js (Ballen, Funken, Licht) und kraftkunst.js (KF_BLUT, kfTreff) auf.

const VP_ROT='#ff3a50',VP_DUNKEL='#a00c28',VP_HELL='#ffd0d8',VP_GLUT=['#ff9aa4','#e0203c','#7a0a22','#22040c'],VP_DUNST=['#c02840','#7a1028','#3a0818','#140408'];
// Verlauf entlang einer Linie: F = [[Stelle, Farbe], ...]
const vpLauf=(x0,y0,x1,y1,...F)=>{const v=g.createLinearGradient(x0,y0,x1,y1);for(const[q,c]of F)v.addColorStop(q,c);return v};

/* ---------- Fledermäuse ---------- */
// Acht Stellungen des Flügelschlags, einmal gemalt: roter Lichtrand, dunkle Häute mit Fingerknochen, glühende Augen
const VP_MAUS=[];
function vpMausBild(n){if(VP_MAUS[n])return VP_MAUS[n];const c=VP_MAUS[n]=document.createElement('canvas');c.width=112;c.height=84;const x=c.getContext('2d'),f=Math.sin(n/8*6.283);x.translate(56,44);x.scale(4,4);x.lineCap=x.lineJoin='round';
  const fl=v=>{const h=[v*4.4,-4-f*3.4],s=[v*(12.4-Math.abs(f)*1.4),-2.6-f*5.4],m=[v*9.2,2.4-f*3.4],i=[v*5.2,3.6-f*1.4],P=new Path2D();P.moveTo(v*.6,-1.6);P.quadraticCurveTo(v*2,-2.6-f*2,...h);P.quadraticCurveTo(v*9,-5.4-f*5,...s);P.quadraticCurveTo(v*9.4,-.6-f*3.6,...m);P.quadraticCurveTo(v*6.6,.4-f*2,...i);P.quadraticCurveTo(v*3,.6,v*.6,3);P.closePath();return[P,h,[s,m,i]]};
  const L=[fl(-1),fl(1)],K=new Path2D('M-1.9 -1.6 L-2 -5.4 L-.7 -3.5 L.7 -3.5 L2 -5.4 L1.9 -1.6 C2 .6 1.4 3 0 4.4 C-1.4 3 -2 .6 -1.9 -1.6Z');
  x.strokeStyle=VP_ROT;for(const[b,a]of[[2.2,.16],[1,.55]]){x.globalAlpha=a;x.lineWidth=b;for(const[P]of L)x.stroke(P);x.stroke(K)}x.globalAlpha=1;
  for(const[P,h,Z]of L){const v=x.createLinearGradient(0,0,Z[0][0],Z[0][1]);v.addColorStop(0,'#14040e');v.addColorStop(.6,'#3c0a1c');v.addColorStop(1,'#7e1830');x.fillStyle=v;x.fill(P);x.strokeStyle='#0a0208';x.lineWidth=.5;for(const z of Z){x.beginPath();x.moveTo(...h);x.lineTo(...z);x.stroke()}x.strokeStyle='#e8506a';x.lineWidth=.35;x.beginPath();x.moveTo(0,-1.6);x.quadraticCurveTo(h[0]*.5,h[1]*.5-1.4,...h);x.quadraticCurveTo(h[0]*2,h[1]-1.2,...Z[0]);x.stroke()}
  x.fillStyle='#0e030a';x.fill(K);x.fillStyle='#ff6070';x.fillRect(-1.25,-2.3,.9,.7);x.fillRect(.35,-2.3,.9,.7);return c}
function vpMaus(x,y,s,ph,a=g.globalAlpha,w=0){const n=((now/42+ph*1.3)%8+8)%8|0;g.save();g.imageSmoothingEnabled=true;g.globalAlpha=a;g.translate(x,y);if(w)g.rotate(w);g.scale(s,s);g.drawImage(vpMausBild(n),-14,-11,28,21);g.restore()}
// Schwarm auf gekrümmter Bahn von a nach b, jede Fledermaus zieht einen Schatten hinter sich her
function vpSchwarm(a,b,n,ms,{breit=30,s=1,warten=0,hinten=0}={}){
  const L=tkRnd(n,()=>[rnd(0,.4),rnd(-1,1),rnd(.6,1.3),rnd(0,6),rnd(-1,1)]).sort((p,q)=>p[2]-q[2]);
  const O=(w,q,c,p)=>[a[0]+(b[0]-a[0])*w+Math.sin(w*9+p)*4,a[1]+(b[1]-a[1])*w+q*breit+Math.sin(w*Math.PI)*c*breit+Math.cos(w*7+p)*4];
  tkBild(ms,k=>{let i=0;for(const[t,q,z,p,c]of L){const w=(k-t)/.6;if(!kfDa(i++)||w<0||w>1)continue;const al=ulA(w,.12,.12),N=O(Math.min(1,w+.02),q,c,p),A=O(w,q,c,p),nei=Math.max(-.5,Math.min(.5,(N[1]-A[1])*.12));
    if(KF.q===1)for(const[d,f]of[[.07,.14],[.035,.3]])if(w>d)vpMaus(...O(w-d,q,c,p),z*s*.94,p-d*20,al*f,nei);vpMaus(...A,z*s,p,al,nei)}},{warten,hinten})}
// Wirbel aus Fledermäusen um einen Punkt, die hintere Hälfte fliegt hinter den Figuren
function vpWirbel(x,y,R,h,n,ms,warten=0,s=1){const L=tkRnd(n,i=>[i/n*6.283+rnd(-.3,.3),rnd(.7,1.15),rnd(0,1),rnd(.7,1.2),rnd(0,6)]);
  for(const vorn of[0,1])tkBild(ms,k=>{let i=0;const a=ulA(k,.16,.25),e=.35+.65*EASE.o(ulK(k,0,.35));for(const[w0,r,o,z,p]of L){if(!kfDa(i++))continue;const w=w0+k*ms/1000*5.4,S_=Math.sin(w);if((S_>0)!==!!vorn)continue;const q=(o+k*.7)%1,B_=R*r*e*(.6+.5*q);vpMaus(x+Math.cos(w)*B_,y-q*h+S_*B_*.3,s*z*(.86+S_*.2),p,a*Math.min(1,Math.sin(q*Math.PI)*2),Math.cos(w)*.25)}},{hinten:!vorn,warten})}

/* ---------- Flüssiges Blut ---------- */
// Ein zähes Band aus Blut, das im Bogen von a nach b fließt: dunkler Rand, satter Kern, Glanzlicht, Tropfen hinterher
function vpFaden(a,b,ms=700,warten=0,n=16){const f=typeof b==='function'?b:()=>b,h=rnd(14,34)*(Math.random()<.5?-1:1),l=.2+n*.018,d=n/16,p=rnd(0,6),T=tkRnd(5,()=>[rnd(.05,.3),rnd(-4,4),rnd(.6,1.5)]);
  tkBild(ms,k=>{const E=f(),kopf=k*(1+l),fuss=kopf-l,O=q=>[a[0]+(E[0]-a[0])*q,a[1]+(E[1]-a[1])*q-Math.sin(q*Math.PI)*h+Math.sin(q*12+now/90+p)*1.8],q0=Math.max(0,fuss),q1=Math.min(1,kopf),N=16;if(q1<=q0)return;
    const P=tkRnd(N+1,i=>{const q=q0+(q1-q0)*i/N,A=O(q),Z=O(q+.01),w=Math.atan2(Z[1]-A[1],Z[0]-A[0]),u=(q-fuss)/l;return[...A,-Math.sin(w),Math.cos(w),d*(.5+2.7*Math.max(0,u)**1.4*(1-ulK(u,.93,1)*.55)+.5*Math.sin(q*26-now/70+p)*u)]});
    const band=(m,o)=>P.map(([x,y,nx,ny,b])=>[x+nx*(b*m+o),y+ny*(b*m+o)]).concat([...P].reverse().map(([x,y,nx,ny,b])=>[x-nx*(b*m+o),y-ny*(b*m+o)]));
    g.globalAlpha=.9;ulVieleck(band(1,1),'#2a0410');g.globalAlpha=1;ulVieleck(band(1,0),'#c0102c');g.globalAlpha=.95;ulVieleck(P.map(([x,y,nx,ny,b])=>[x-nx*b*.1-.3,y-ny*b*.1-.5]).concat([...P].reverse().map(([x,y,nx,ny,b])=>[x-nx*b*.5-.3,y-ny*b*.5-.8])),'#ff8a96');
    const K=P[N];if(kopf<1){ulKreis(K[0],K[1],K[4]*1.25+1,'#2a0410',.9);ulKreis(K[0],K[1],K[4]*1.25,'#d81836');ulKreis(K[0]-.8,K[1]-1,K[4]*.45,VP_HELL)}
    for(const[v,o,r]of T){const q=fuss-v*.5;if(q>0&&q<1){const[x,y]=O(q);ulKreis(x,y+o,r+.5,'#2a0410',.8);ulKreis(x,y+o,r,VP_ROT,.95)}}
    g.globalCompositeOperation='lighter';tkSchein(K[0],K[1],13*d,'#ff2a48',.45)},{warten})}
// Spritzer: Tropfen ziehen sich in Flugrichtung lang und fallen
function vpTropfen(x,y,n=16,st=1){const P=tkRnd(n,()=>{const w=rnd(0,7),v=rnd(40,150)*st;return[Math.cos(w)*v,Math.sin(w)*v-46*st,rnd(.8,2.3),rnd(420,760)]}),ms=760;
  tkBild(ms,k=>{const T=k*ms;let i=0;for(const[vx,vy,r,l]of P){if(!kfDa(i++)||T>l)continue;const t=T/1000,X=x+vx*t,Y=y+vy*t+170*t*t,w=Math.atan2(vy+340*t,vx),v=Math.hypot(vx,vy+340*t),L=r*(1.2+v/70),R=r*(1-ulK(T/l,.7,1)*.8),c=Math.cos(w),s=Math.sin(w),Z=o=>[[X+c*(R+o),Y+s*(R+o)],[X-s*(R+o),Y+c*(R+o)],[X-c*(L+o),Y-s*(L+o)],[X+s*(R+o),Y-c*(R+o)]];
    g.globalAlpha=1;ulVieleck(Z(.7),'#2a0410');ulVieleck(Z(0),r>1.5?'#c8142e':VP_ROT);if(r>1.3){g.fillStyle=VP_HELL;g.fillRect(X-.6,Y-.8,.9,.9)}}})}
// Lache am Boden, in der sich Ringe ausbreiten
function vpLache(x,y,R,ms,warten=0){const p0=rnd(0,6),Z=tkRnd(48,i=>{const w=i/48*6.283;return 1+Math.sin(w*3+p0)*.05+Math.sin(w*5-p0)*.04+Math.sin(w*9+p0*2)*.018}),T=tkRnd(7,()=>[rnd(-.7,.7),rnd(-.6,.6),rnd(0,1)]);tkBild(ms,k=>{const q=EASE.o(ulK(k,0,.4)),a=ulA(k,.08,.25),r=R*q;if(r<2)return;g.translate(x,y);const P=m=>Z.map((z,i)=>[Math.cos(i/48*6.283)*r*z*m,Math.sin(i/48*6.283)*r*z*m*.34]);
    g.globalAlpha=a*.9;ulVieleck(P(1.03),'#1a020a');ulVieleck(P(1),vpLauf(0,-r*.34,0,r*.34,[0,'#6e0a20'],[.45,'#3a0412'],[1,'#a01230']));
    g.beginPath();P(1).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.clip();g.globalCompositeOperation='lighter';for(const[u,v,o]of T){const s=(k*3+o)%1;g.globalAlpha=a*(1-s)*.7;g.strokeStyle='#ff6478';g.lineWidth=1.1*(1-s)+.2;g.beginPath();g.ellipse(u*r,v*r*.34,s*r*.3,s*r*.1,0,0,7);g.stroke()}
    g.globalAlpha=a*.45;g.strokeStyle='#ff8a98';g.lineWidth=1.2;g.beginPath();g.ellipse(0,0,r*.88,r*.28,0,3.5,4.9);g.stroke()},{hinten:1,warten})}
// Schwebende Kugel aus Blut: Wellen am Rand, Glanz, zwei Ringe aus Tropfen, die sie umkreisen
function vpKugel(x,y,r,a,t){if(r<1)return;g.save();g.save();g.globalCompositeOperation='lighter';tkSchein(x,y,r*3.2,'#ff2040',a*.7);g.restore();const O=o=>tkRnd(40,i=>{const w=i/40*6.283,R=r+o+Math.sin(w*3+t*1.7)*r*.05+Math.sin(w*5-t*2.3)*r*.035;return[x+Math.cos(w)*R,y+Math.sin(w)*R]}),ringe=v=>{for(let i=0;i<14;i++){const w=t*(i%2?1:-1.2)+i*.449,S_=Math.sin(w);if((S_>0)!==v)continue;const n=i%2?.45:-.45,X=Math.cos(w)*r*1.65,Y=S_*r*.4;ulKreis(x+X*Math.cos(n)-Y*Math.sin(n),y+X*Math.sin(n)+Y*Math.cos(n),1.2+(i%3)*.5+r*.02,i%3?VP_ROT:VP_HELL,a)}};
  ringe(false);g.globalAlpha=a;ulVieleck(O(1.4),'#22030c');const G=g.createRadialGradient(x-r*.35,y-r*.4,r*.05,x,y,r*1.08);G.addColorStop(0,'#ff8a98');G.addColorStop(.3,'#e01c3a');G.addColorStop(.75,'#8a0820');G.addColorStop(.93,'#4a0414');G.addColorStop(1,'#d83a50');ulVieleck(O(0),G);
  g.save();g.beginPath();g.arc(x,y,r*.92,0,7);g.clip();g.strokeStyle='#ff6a7c';g.lineWidth=Math.max(.5,r*.05);g.globalAlpha=a*.45;for(let i=0;i<4;i++){g.beginPath();for(let j=0;j<=12;j++)g.lineTo(x-r+j*r/6,y-r*.6+i*r*.42+Math.sin(j*.7+t*1.6+i*2)*r*.14);g.stroke()}g.restore();
  g.globalAlpha=a;g.fillStyle='#fff0f2';g.beginPath();g.ellipse(x-r*.42,y-r*.48,r*.24,r*.12,-.7,0,7);g.fill();ulKreis(x-r*.14,y-r*.66,r*.05,'#ffffff',a);ringe(true);g.restore()}

/* ---------- Schwingen, Schloss, Mond ---------- */
// Riesige Schwingen hinter einer Figur: Haut mit Verlauf und Adern, Fingerknochen, Krallen
function vpSchwingen(x,y,s,auf,a){for(const v of[-1,1]){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(v*s,s);g.lineCap=g.lineJoin='round';
  const w=[34*auf,-34-10*auf],F=[[92*auf,-52*auf-12],[108*auf,-14],[86*auf,26],[46*auf,38]],m=(p,q)=>[(p[0]+q[0])/2*.78+w[0]*.22,(p[1]+q[1])/2*.78+w[1]*.22],P=new Path2D();
  P.moveTo(0,4);P.quadraticCurveTo(w[0]*.4,w[1]*.2,...w);P.quadraticCurveTo((w[0]+F[0][0])/2,Math.min(w[1],F[0][1])-7,...F[0]);F.forEach((p,i)=>P.quadraticCurveTo(...m(p,F[i+1]||[0,12]),...(F[i+1]||[0,12])));P.closePath();
  g.strokeStyle='#ff3a58';for(const[b,al]of[[9,.1],[4,.3]]){g.globalAlpha=a*al;g.lineWidth=b;g.stroke(P)}g.globalAlpha=a;const G=g.createRadialGradient(...w,4,...w,96*Math.max(.3,auf));G.addColorStop(0,'#1c040e');G.addColorStop(.45,'#4e0a1e');G.addColorStop(.8,'#9c1834');G.addColorStop(1,'#e04058');g.fillStyle=G;g.fill(P);
  g.save();g.clip(P);g.strokeStyle='#ff6a78';g.lineWidth=.7;g.globalAlpha=a*.38;g.beginPath();F.forEach((p,i)=>{const q=F[i+1]||[0,12];for(const u of[.35,.6,.8]){const A=[w[0]+(p[0]-w[0])*u,w[1]+(p[1]-w[1])*u],E=[w[0]+(q[0]-w[0])*(u-.12),w[1]+(q[1]-w[1])*(u-.12)];g.moveTo(...A);g.quadraticCurveTo((A[0]+E[0])/2+3,(A[1]+E[1])/2+5,...E)}});g.stroke();g.restore();
  for(const[c,b,o]of[['#0e0208',3,0],['#a83a4c',.9,-.7]]){g.strokeStyle=c;for(const p of F){g.lineWidth=b;g.beginPath();g.moveTo(w[0],w[1]+o);g.quadraticCurveTo((w[0]+p[0])/2,(w[1]+p[1])/2-6+o,p[0],p[1]+o);g.stroke()}g.lineWidth=b*1.9;g.beginPath();g.moveTo(0,2+o);g.quadraticCurveTo(w[0]*.4,w[1]*.2+o,w[0],w[1]+o);g.stroke()}
  ulVieleck([[w[0]-2.6,w[1]],[w[0]-1,w[1]-11],[w[0]+2.6,w[1]-1]],'#f0dcd8');g.restore()}}
// Schloss am Horizont: Türme mit Spitzdächern, Licht am Rand und rote Spitzbogenfenster
function vpSchloss(x,y,a,s=1){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);const c='#0c030e',l='#7a1c3a',T=[[-46,12,34],[-28,16,48],[-6,20,66],[18,14,52],[36,12,30],[-34,5,58],[13,5,72]];
  ulVieleck([[-96,3],[-64,-9],[-50,-7],[50,-8],[70,-12],[98,3]],c);
  for(const[X,b,h]of T){const z=b*(b<8?2.6:1.6);ulVieleck([[X,2],[X,-h],[X+b,-h],[X+b,2]],c);ulVieleck([[X-2,-h],[X+b/2,-h-z],[X+b+2,-h]],c);g.strokeStyle=l;g.lineWidth=.8;g.beginPath();g.moveTo(X+.4,-2);g.lineTo(X+.4,-h);g.lineTo(X-1.6,-h);g.lineTo(X+b/2,-h-z);g.stroke();g.fillStyle=c;g.fillRect(X+b/2-.4,-h-z-5,.8,5)}
  ulVieleck([[-50,2],[-50,-18],[50,-18],[50,2]],c);g.fillStyle=c;for(let i=-50;i<50;i+=6)g.fillRect(i,-21,3.4,3.4);
  for(const[X,Y]of[[-41,-24],[-22,-38],[-20,-26],[2,-52],[6,-40],[2,-28],[24,-42],[26,-28],[41,-22],[14.4,-60]]){const f=a*(.65+.35*Math.sin(now/260+X));ulKreis(X+1.2,Y+2,5,'#ff2a40',f*.2);g.globalAlpha=f;ulVieleck([[X,Y+4.6],[X,Y+.8],[X+1.2,Y-1],[X+2.4,Y+.8],[X+2.4,Y+4.6]],'#ff6a5a')}g.restore()}
// Blutmond: der Mond aus noxultimate.js, rot eingefärbt. rot = 0 bis 1, so weit ist er schon vollgelaufen
let VP_MONDBILD=null;
function vpMond(x,y,r,a,rot=0){const bild=c=>{const n=document.createElement('canvas');n.width=n.height=256;const z=n.getContext('2d');z.drawImage(nuMondBild(),0,0);z.globalCompositeOperation='multiply';z.fillStyle=c;z.fillRect(0,0,256,256);z.globalCompositeOperation='destination-in';z.drawImage(nuMondBild(),0,0);return n},M=VP_MONDBILD||(VP_MONDBILD=[bild('#ffe2e6'),bild('#ff3448')]);
  g.save();g.globalCompositeOperation='lighter';tkSchein(x,y,r*3.4,'#c01838',a*.6);tkSchein(x,y,r*1.7,'#ff6a80',a*.5);g.restore();g.save();g.imageSmoothingEnabled=true;g.globalAlpha=a;g.drawImage(M[0],x-r,y-r,r*2,r*2);
  if(rot>0){const h=y+r-rot*r*2.1;g.beginPath();g.moveTo(x-r-2,y+r+2);for(let i=0;i<=16;i++)g.lineTo(x-r-2+i*(r+2)/8,h+Math.sin(i*.8+now/170)*1.2);g.lineTo(x+r+2,y+r+2);g.clip();g.drawImage(M[1],x-r,y-r,r*2,r*2)}g.restore()}
// Rote Wolkenbänke am Nachthimmel
const vpWolken=(a,y=18,st=.5)=>{for(let i=0;i<11;i++)if(kfDa(i))kfMal(i%4,i%2?'#5a1030':'#2a0820',((i*47+now*.014)%440)-60,y+(i*19)%44,34,i,a*st)};

/* ---------- Lanzen und Dornen ---------- */
// Blutlanze: geschliffener Kristall mit Widerhaken und heller Kante, Spitze bei (x, y)
function vpLanze(x,y,w,l,b=3){if(l<2)return;const a=g.globalAlpha,q=Math.min(1,l/30);g.save();g.translate(x,y);g.rotate(w);g.globalAlpha=a*.3;ulVieleck([[5,0],[-l*.26,-b*2.1],[-l-5,0],[-l*.26,b*2.1]],VP_ROT);g.globalAlpha=a;
  ulVieleck([[2,0],[-l*.24,-b-1],[-l-2,0],[-l*.24,b+1]],'#22030c');for(const v of[-1,1]){ulVieleck([[-l*.2,v*b*.7],[-l*.44,v*(b+3.6*q)],[-l*.36,v*b*.5]],'#22030c');ulVieleck([[-l*.22,v*b*.7],[-l*.42,v*(b+2.5*q)],[-l*.35,v*b*.5]],v<0?'#ff5a6c':'#a00c26')}
  ulVieleck([[0,0],[-l*.24,b],[-l,0]],vpLauf(0,0,-l,0,[0,'#f03048'],[.4,'#a00a24'],[1,'#3a0410']));ulVieleck([[0,0],[-l*.24,-b],[-l,0]],vpLauf(0,0,-l,0,[0,'#ffd0d8'],[.3,'#ff4a60'],[1,'#8a0a20']));ulVieleck([[-1,-.2],[-l*.24,-b*.75],[-l*.66,-.7],[-l*.24,-b*.3]],'#fff0f2');g.restore()}
// Dorn: wächst gebogen aus dem Boden, nei biegt die Spitze zur Seite
function vpDorn(X,y,h,b,nei,q,a){const H_=h*q;if(H_<2)return;const t=nei*H_,P=o=>{const p=new Path2D();p.moveTo(X-b-o,y+2+o);p.quadraticCurveTo(X-b*.8-o,y-H_*.55,X+t,y-H_-o*2);p.quadraticCurveTo(X+b*.9+o+t*.25,y-H_*.45,X+b+o,y+2+o);p.closePath();return p};
  g.save();g.globalAlpha=a*.28;g.fillStyle=VP_ROT;g.fill(P(3));g.globalAlpha=a;g.fillStyle='#22030c';g.fill(P(1));g.fillStyle=vpLauf(X,y,X+t,y-H_,[0,'#3a0410'],[.45,'#b00e2a'],[1,'#ff6a7c']);g.fill(P(0));
  g.fillStyle=vpLauf(X,y,X+t,y-H_,[0,'#7a0a20'],[.6,'#ff4a60'],[1,'#ffe0e4']);g.beginPath();g.moveTo(X-b,y+2);g.quadraticCurveTo(X-b*.8,y-H_*.55,X+t,y-H_);g.quadraticCurveTo(X-b*.1+t*.1,y-H_*.5,X-b*.25,y+2);g.fill();g.strokeStyle='#fff0f2';g.lineWidth=.8;g.globalAlpha=a*.85;g.beginPath();g.moveTo(X-b*.75,y-H_*.2);g.quadraticCurveTo(X-b*.6,y-H_*.6,X+t,y-H_);g.stroke();g.restore()}
function vpDornen(t,x,f,s,n,h,ms=900,warten=0){for(let i=0;i<n;i++){const v=n>1?i/(n-1)*2-1:0,hi=i%2;tkBild(ms,k=>vpDorn(x+v*22*s,f+(hi?-5:4),(h-Math.abs(v)*h*.42)*(hi?1.12:.86),4.4*s,v*.34,k<.13?EASE.o(k/.13)*1.06:1.06-.06*ulK(k,.13,.2)-ulK(k,.74,1),1-ulK(k,.88,1)),{hinten:hi,warten:warten+Math.abs(v)*70+i*8})}}

/* ---------- Zähne und Augen ---------- */
// Zwei lange Fangzähne mit Zahnfleisch schlagen zu, unten kommen zwei kurze entgegen
function vpBiss(x,y,s,ms=620){tkBild(ms,k=>{const zu=k<.24?EASE.i(k/.24):1,a=ulA(k,.1,.4),o=(1-zu)*22*s;g.translate(x,y);
    const zahn=(X,Y,l,b,v,n)=>{const P=e=>{const p=new Path2D();p.moveTo(X-b-e,Y-v*e);p.quadraticCurveTo(X-b*.7-e,Y+v*l*.6,X+n,Y+v*(l+e*1.6));p.quadraticCurveTo(X+b*.9+e,Y+v*l*.5,X+b+e,Y-v*e);p.closePath();return p};g.fillStyle='#22040e';g.fill(P(1.1));g.fillStyle=vpLauf(0,Y,0,Y+v*l,[0,'#d8a8a8'],[.3,'#ffffff'],[.72,'#fff2f2'],[1,'#ff5068']);g.fill(P(0));g.fillStyle='#ffffff';g.globalAlpha=a*.9;g.fillRect(X-b*.5,Y+v*l*.18-(v<0?l*.4:0),b*.36,l*.4);g.globalAlpha=a};
    for(const v of[1,-1]){const Y=-v*(9*s+o);g.globalAlpha=a*.85;g.fillStyle=vpLauf(0,Y-v*16*s,0,Y+v*3*s,[0,'#5a041800'],[.5,'#5a0418'],[1,'#c01838']);g.beginPath();g.moveTo(-25*s,Y-v*3*s);g.quadraticCurveTo(0,Y-v*24*s,25*s,Y-v*3*s);g.quadraticCurveTo(13*s,Y+v*4*s,0,Y+v*1.6*s);g.quadraticCurveTo(-13*s,Y+v*4*s,-25*s,Y-v*3*s);g.fill();g.globalAlpha=a;
      for(const X of[-17,-6,-2,2,6,17])zahn(X*s,Y+v*1.4*s,(Math.abs(X)<8?5:4)*s,2*s,v,0);for(const e of[-1,1])zahn(e*11.4*s,Y+v*1.2*s,(v>0?23:12)*s,3.5*s,v,-e*2*s)}})}
// Ein Auge: q öffnet das Lid, sp spiegelt es, die Iris hat Fasern und eine Schlitzpupille
function vpAuge(x,y,s,q,sp,a){if(q<=.02)return;g.save();g.translate(x,y);g.scale(sp*s,s);const L=(o,u)=>{const p=new Path2D();p.moveTo(-17-o,3+o*.5);p.quadraticCurveTo(-4,(-15-o)*q,20+o,-7-o*.6);p.quadraticCurveTo(10,(9+o)*q*u,-17-o,3+o*.5);p.closePath();return p};
  g.save();g.globalCompositeOperation='lighter';tkSchein(1,-1,38,'#d01030',a*q*.7);g.restore();g.globalAlpha=a;g.fillStyle='#0c0208';g.fill(L(3,1));g.fillStyle=vpLauf(0,-10,0,8,[0,'#1c0410'],[.6,'#5a0c20'],[1,'#8a1a30']);const I=L(0,1);g.fill(I);g.save();g.clip(I);
  const z=8.4,G=g.createRadialGradient(2,-2,1,2,-2,z);G.addColorStop(0,'#ffe8b0');G.addColorStop(.3,'#ff5a3a');G.addColorStop(.7,'#e01030');G.addColorStop(1,'#4a0212');g.fillStyle=G;g.beginPath();g.arc(2,-2,z,0,7);g.fill();g.strokeStyle='#ffc090';g.lineWidth=.5;g.globalAlpha=a*.55;g.beginPath();for(let i=0;i<18;i++){const w=i*.349+Math.sin(now/600)*.1;g.moveTo(2+Math.cos(w)*3.4,-2+Math.sin(w)*3.4);g.lineTo(2+Math.cos(w)*z*.86,-2+Math.sin(w)*z*.86)}g.stroke();g.globalAlpha=a;
  const p=1.7+Math.sin(now/130)*.4;g.fillStyle='#080106';g.beginPath();g.moveTo(2,-2-z*.84);g.quadraticCurveTo(2+p*1.5,-2,2,-2+z*.84);g.quadraticCurveTo(2-p*1.5,-2,2,-2-z*.84);g.fill();ulKreis(5,-5,1.5,'#ffffff',a);ulKreis(-.6,1,.8,'#ffd0d0',a*.8);g.restore();
  g.globalAlpha=a;g.lineCap='round';g.strokeStyle='#ff4a60';g.lineWidth=1.3;g.beginPath();g.moveTo(-17,3);g.quadraticCurveTo(-4,-15*q,21,-8);g.stroke();for(const[u,l]of[[.62,5],[.78,7],[.94,8]]){const X=(1-u)**2*-17+2*(1-u)*u*-4+u*u*20,Y=(1-u)**2*3+2*(1-u)*u*-15*q-u*u*7;ulVieleck([[X-1.6,Y],[X+l*.8,Y-l*q],[X+1.6,Y+.6]],'#0c0208')}g.restore()}
// Fließender roter Nebel
const vpDunst=(n,ms,O,F=VP_DUNST,a=.5,hinten=0,warten=0)=>kfBallen(ms,tkRnd(n,i=>({b:1.4,h:4,l:ms*rnd(.55,.9),d:rnd(0,ms*.2),r0:8,r1:rnd(18,28),vx:0,vy:0,F,a,...O(i)})),{hinten,warten});
const vpHeilt=(m,x,y)=>{kfSegnen(x,y,VP_GLUT);kfFunken(x,y+4,12,['#ff9aa8','#ff3a50'],{v0:20,v1:90,g_:-60,l1:800});tkRing(x,y+17,24,VP_ROT,700,.32,3)};

/* ---------- Blutkünste ---------- */
Object.assign(TK,{
  // Die Fänge schlagen zu, das Blut strömt in dicken Bändern zurück
  blutbiss:{anlauf(z){tkMit(z.u,VP_ROT,760);tkGrund('#1a0208',.66,2100)},
    trifft(t,x,y,n,z){const s=kfTreff(t,x,y,VP_GLUT,1,{still:1,g:300});vpBiss(x,y-4,.85*s+.25);
      tkSpaeter(150,()=>{kfWelle(x,y,80*s,420,.11);ulWucht(x,y,8,420,.16);vpTropfen(x-9*s,y+4,15,1.1);vpTropfen(x+9*s,y+4,15,1.1);kfStoss(x,y,VP_GLUT,10,90*s,15*s);tkRing(x,y,46*s,VP_ROT,480,1,4)});
      for(let i=0;i<5;i++)vpFaden([x+rnd(-9,9),y+rnd(-5,6)],()=>pC(z.u),820,230+i*75,18)},heilt:vpHeilt},
  // Ein Strom aus Fledermäusen bricht vor dem Mond hervor und schließt sich als Wirbel um die Gegner
  fledermaus:{col:VP_ROT,z:6,vor(z){tkGrund('#0c0208',.78,2300);const[mx,my]=ulMitte(z.ts),[x,y]=pC(z.u);tkBild(2200,k=>{const a=ulA(k,.15,.25);vpMond(200,32,20,a,.35);vpWolken(a,16,.55)},{hinten:1});
      kfStoss(x,y,VP_DUNST,10,90,16,{dunkel:1});vpSchwarm([x,y-8],[mx,my-10],30,1250,{breit:40,s:1.1});vpSchwarm([W+30,14],[mx-150,my-14],18,1300,{breit:34,s:1.9,warten:160});vpWirbel(mx,my+20,72,74,30,1500,420,1.15);return 560},
    trifft(t,x,y,n){const s=kfS(t);for(let i=0;i<3;i++)kfHieb(x+rnd(-9,9)*s,y+rnd(-9,9)*s,rnd(-1.1,1.1)+(i&1?1.5:0),24*s,VP_GLUT,4.4,320,i*60);vpTropfen(x,y,11);kfFunken(x,y,8,['#ff9aa8','#ff3a50'],{v1:200});if(n>=2)kfStoss(x,y,VP_DUNST,6,70*s,13*s,{dunkel:1})}},
  // Hinter dem Gegner öffnen sich zwei riesige Augen, ihr Blick zieht ihn in den Schlaf
  bannblick:{col:VP_ROT,z:3,vor(z){const[x,y]=eC(z.t),b=30+z.t.s*9,Y=Math.max(30,y-z.t.s*9-6),f=eF(z.t)[1];tkGrund('#080106',.86,1900);tkBild(1850,k=>vpWolken(ulA(k,.2,.25),6,.7),{hinten:1});
      tkBild(1800,k=>{const zw=k>.5&&k<.56?.12:1,q=EASE.o(ulK(k,.06,.26))*(1-EASE.i(ulK(k,.84,1)))*zw,a=ulA(k,.1,.12),r=1.15+.1*Math.sin(k*9);for(const v of[-1,1])vpAuge(x+v*b,Y,r,q,v,a)});
      // Zwei Blickstrahlen treffen den Gegner, Ringe laufen auf ihn zu
      tkBild(1150,k=>{const q=EASE.o(ulK(k,0,.3)),a=ulA(k,.15,.4)*.55;for(const v of[-1,1]){const A=[x+v*b,Y-2],E=[A[0]+(x-A[0])*q,A[1]+(y+4-A[1])*q];g.globalAlpha=a;ulVieleck([[A[0],A[1]-2],[A[0],A[1]+2],[E[0]-v*3,E[1]+9],[E[0]+v*3,E[1]-9]],vpLauf(...A,...E,[0,'#ff3a50'],[1,'#ff3a5000']))}},{hell:1,warten:360});
      for(let i=0;i<5;i++)tkBild(900,k=>{const q=EASE.io(k),r=(52-40*q)*(1+z.t.s*.06);g.globalAlpha=Math.sin(k*Math.PI)*.85;g.strokeStyle=i%2?'#ff8a98':VP_ROT;g.lineWidth=2.2*(1-k)+.5;g.beginPath();for(let j=0;j<=48;j++){const w=j/48*6.283,R=r*(1+.05*Math.sin(w*6+k*8));g.lineTo(x+Math.cos(w)*R,y+Math.sin(w)*R*.62)}g.stroke()},{hell:1,warten:330+i*130});
      tkSpaeter(420,()=>{vpDunst(12,1300,i=>({x:x+Math.cos(i*.52)*20,y:f+Math.sin(i*.52)*5,vx:-Math.cos(i*.52)*8,vy:rnd(-26,-8)}),VP_GLUT,.24);kfLicht(x,f,60+z.t.s*12,VP_ROT,1100,.8,.3)});return 760}},
  // Kael löst sich in Nebel und Fledermäuse auf, nur der Umriss der Schwingen bleibt stehen
  nebelgestalt:{col:'#c8a0b8',z:5,vor(z){const[x,y]=pC(z.u),F=['#fff0f4','#d8a8bc','#7a4a62','#2a1420'];tkGrund('#140a14',.55,1900);kfLicht(x,y+17,60,'#ffa0b8',1500,.7,.2);
      tkBild(1500,k=>{const q=EASE.o(ulK(k,0,.4));vpSchwingen(x,y-3,.36+.16*q,.4+.6*q,ulA(k,.15,.55)*.6)},{hinten:1});
      for(const h of[1,0])kfBallen(1800,tkRnd(15,i=>{const w=i/15*6.283+(h?3.14:0);return{x:x+Math.cos(w)*rnd(6,17),y:y+18-rnd(0,8),vx:-Math.sin(w)*34,vy:rnd(-40,-8),b:1.1,h:4,r0:6,r1:rnd(11,18),d:i*38,l:rnd(760,1150),F,a:h?.65:.5}}),{hinten:h});
      kfBand(x,y,['#ffffff','#ffc0d0','#c06a88'],1300,3);vpWirbel(x,y+14,26,44,9,1500,120,.62);tkRing(x,y+17,38,'#ffc0d0',800,.32,4);tkRing(x,y+17,26,'#ffffff',900,.32,2,160);return 240}},
  // Ein Herz aus Blut schlägt über Kael, mit jedem Schlag strömt es zum Verbündeten
  blutpakt:{col:VP_ROT,z:4,vor(z){const[a,b]=pC(z.u),Y=b-34;tkGrund('#1a0208',.6,2000);
      tkBild(1500,k=>{const p=k*1500%430/430,s=(EASE.o(ulK(k,0,.16))*(1-EASE.i(ulK(k,.8,1))))*(1+.26*Math.max(0,1-p*3.4)),al=ulA(k,.06,.1);if(s<.03)return;g.translate(a,Y);g.save();g.globalCompositeOperation='lighter';tkSchein(0,0,34*s,'#ff2040',al*.8);g.restore();g.scale(s,s);
        const H_=o=>{const q=new Path2D();q.moveTo(0,11+o);q.bezierCurveTo(-6-o,6,-12-o,1,-11-o,-5);q.bezierCurveTo(-10-o,-11-o,-3,-11-o,0,-5-o*.6);q.bezierCurveTo(3,-11-o,10+o,-11-o,11+o,-5);q.bezierCurveTo(12+o,1,6+o,6,0,11+o);return q};g.globalAlpha=al;g.fillStyle='#22030c';g.fill(H_(1.4));const G=g.createRadialGradient(-4,-5,1,0,0,14);G.addColorStop(0,'#ff8a98');G.addColorStop(.35,'#e01c3a');G.addColorStop(1,'#6a0418');g.fillStyle=G;g.fill(H_(0));g.fillStyle='#fff0f2';g.beginPath();g.ellipse(-5.6,-5.6,2.6,1.4,-.7,0,7);g.fill();g.strokeStyle='#ff9aa8';g.lineWidth=.6;g.beginPath();g.moveTo(1,-4);g.quadraticCurveTo(4,0,1,7);g.moveTo(3,0);g.lineTo(7,-1);g.stroke()});
      for(let i=0;i<3;i++){tkRing(a,Y,30,VP_ROT,430,1,3,90+i*430);for(let j=0;j<3;j++)vpFaden([a+rnd(-3,3),Y+6],()=>pC(z.t),760,110+i*300+j*55,17)}vpTropfen(a,b-4,10,.7);return 300},heilt:vpHeilt},
  // Blut steigt aus dem Boden, gerinnt zur Lanze und sprengt den Gegner mit Dornen von innen auf
  blutlanze:{col:VP_ROT,z:7,vor(z){const[x,y]=pC(z.u),f=pF(z.u)[1];tkGrund('#160208',.76,2200);vpLache(x-6,f,30,1500);kfLicht(x-14,f,60,VP_ROT,700,.8,.4);
      for(let i=0;i<7;i++){const w=i*.9;vpFaden([x-8+Math.cos(w)*24,f+Math.sin(w)*7],[x-22,y-16],420,i*24,9)}
      tkBild(560,k=>{const q=EASE.o(k);g.save();g.globalCompositeOperation='lighter';tkSchein(x-26,y-16,44*q,'#ff2040',.75);g.restore();g.globalAlpha=1;vpLanze(x-22-q*24,y-16+Math.sin(now/40)*.6,Math.PI,62*q+2,5.4*q+.4)});return 480},
    orb(a,b,q){const x=a[0]-46+(b[0]-a[0]+38)*q,y=a[1]-16+(b[1]-a[1]+16)*q,w=Math.atan2(b[1]-a[1]+16,b[0]-a[0]+38),c=Math.cos(w),n=Math.sin(w);g.save();g.globalCompositeOperation='lighter';for(let i=14;i>0;i--)kfMal(i%4,i<5?'#ff5a70':i<9?'#c01838':'#5a0820',x-c*(34+i*7),y-n*(34+i*7)+Math.sin(i*2+now/40)*2.4,11-i*.3,i+now/120,.62-i*.036);tkSchein(x,y,40,'#ff3a50',.8);g.restore();
      g.globalAlpha=.7;for(let i=0;i<3;i++){const u=(now/90+i/3)%1,X=x-c*u*58,Y=y-n*u*58;g.strokeStyle='#ff9aa8';g.lineWidth=1.4*(1-u)+.3;g.beginPath();g.ellipse(X,Y,3+u*3,8+u*10,w,0,7);g.stroke()}g.globalAlpha=1;vpLanze(x,y,w,66,5.6)},
    trifft(t,x,y){const f=eF(t)[1],s=kfTreff(t,x,y,VP_GLUT,1.25,{w:0,st:1.3,g:220});ulWucht(x,y,13,640,.2);kfStrahlen(x,y,96*s,VP_ROT,560,12);tkStern(x,y,54*s,VP_ROT,12,460);tkRing(x,y,64*s,'#ff8a98',560,1,5);vpTropfen(x,y,34,1.5);
      tkBild(700,k=>{g.globalAlpha=1-ulK(k,.5,1);vpLanze(x-14*s,y+3,Math.atan2(16,-90)+Math.sin(k*40)*.03*(1-k),58,5.4)});
      // Dornen brechen in alle Richtungen aus der Wunde
      tkSpaeter(130,()=>{sfx('hit');kfWelle(x,y,110*s,460,.12);for(let i=0;i<9;i++){const w=i/9*6.283+rnd(-.15,.15),l=rnd(26,44)*s;tkBild(620,k=>{const q=k<.16?EASE.o(k/.16):1-ulK(k,.6,1);g.globalAlpha=1-ulK(k,.75,1);vpLanze(x+Math.cos(w)*l*q,y+Math.sin(w)*l*q*.8,w,l*q*1.1,3)},{warten:i*12,hinten:i%2})}});vpLache(x,f,34*s,1300,120)}},
  // Roter Nebel wälzt sich über den Boden, darin zucken Blicke, und Blut regnet herab
  blutnebel:{col:'#c02038',z:8,vor(z){tkGrund('#24030e',.8,2600);const[mx,my]=ulMitte(z.ts),lx=Math.max(20,mx-100),b=210;tkBild(2500,k=>vpWolken(ulA(k,.2,.25),4,.85),{hinten:1});
      for(const h of[1,0])vpDunst(h?26:20,2300,i=>({x:mx+110+rnd(-20,60),y:my+(h?rnd(-26,14):rnd(8,40)),vx:-rnd(90,330),vy:rnd(-9,3),r0:16,r1:rnd(26,42)}),h?VP_DUNST:['#e04058','#9a1430','#4a0a1e','#1c0408'],h?.75:.5,h);
      const R=tkRnd(44,()=>[rnd(0,1),rnd(0,1),rnd(.7,1.4)]);tkBild(1900,k=>{const a=ulA(k,.2,.3);g.lineCap='round';let i=0;for(const[u,v,s]of R){if(!kfDa(i++))continue;const q=(v+k*3.4*s)%1,X=lx+u*b-q*16,Y=-10+q*(my+34);g.globalAlpha=a*.7;g.strokeStyle=u>.5?'#d02040':'#ff6a7a';g.lineWidth=s;g.beginPath();g.moveTo(X,Y);g.lineTo(X+2.4,Y-11*s);g.stroke()}},{warten:240});
      const A=tkRnd(7,i=>[mx-86+i*28+rnd(-7,7),my+rnd(-26,30),rnd(.1,.55),rnd(.24,.36)]);tkBild(2000,k=>{for(const[X,Y,d,s]of A){const q=Math.sin(Math.PI*ulK(k,d,d+.32));for(const v of[-1,1])vpAuge(X+v*22*s,Y,s,q,v,q*.8)}},{warten:200});return 560},
    trifft(t,x,y){const s=kfTreff(t,x,y,VP_GLUT,.9,{still:1,g:60});vpTropfen(x,y,9,.8);tkRing(x,eF(t)[1],46*s,VP_ROT,560,.32,4);kfStoss(x,y,VP_DUNST,10,80*s,20*s,{dunkel:1,a:.6})}},
  // Der Blutmond ist das Zifferblatt: Er läuft voll, die Zeiger rasen auf Zwölf, dann brechen Dornen aus der Blutlache
  rotestunde:{col:VP_ROT,z:9,vor(z){tkGrund('#120106',.9,3000);const[mx,my]=ulMitte(z.ts),X=Math.max(56,Math.min(170,mx+14)),Y=36,R=25;tkBild(2900,k=>vpWolken(ulA(k,.12,.2),10,.6),{hinten:1});
      tkBild(2850,k=>{const a=ulA(k,.1,.18),v=EASE.io(ulK(k,.04,.29));vpMond(X,Y,R,a,v);const voll=ulK(k,.29,.33);g.translate(X,Y);
        g.strokeStyle='#2a0410';g.globalAlpha=a;for(const[r,b,c]of[[R+3.4,4.6,'#1c030a'],[R+3.4,2.6,'#c8963c'],[R+3.8,.8,'#ffe6a8']]){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
        for(let i=0;i<12;i++){g.save();g.rotate(i*.5236);const g0=i%3===0;ulVieleck([[-(g0?1.5:.8),-R+1],[g0?1.5:.8,-R+1],[g0?.7:.5,-R+(g0?7:4)],[g0?-.7:-.5,-R+(g0?7:4)]],voll>0?'#ffe6a8':'#3a0614');g.restore()}
        for(const[n,l,b]of[[4,R*.52,2.6],[1,R*.78,1.8]]){g.save();g.rotate((v-1)*6.283*n*(n===4?.5:3));for(const[o,c]of[[.9,'#1a0208'],[0,voll>0?'#fff0c8':'#4a0818']])ulVieleck([[-b-o,2+o],[0,5+o],[b+o,2+o],[b*.5+o,-l*.6],[0,-l-o*2],[-b*.5-o,-l*.6]],c);g.restore()}ulKreis(0,0,2,'#ffe6a8',a);
        if(voll>0&&k<.6){g.globalCompositeOperation='lighter';tkSchein(0,0,R*3,'#ff3a50',a*(1-ulK(k,.33,.6)))}},{hinten:1});
      vpLache(mx,my+16,104,2700,120);kfLicht(mx,my+18,120,VP_ROT,2500,.6,.3);const T=tkRnd(16,()=>[rnd(-80,80),rnd(-18,20),rnd(0,.6)]);tkBild(1000,k=>{let i=0;for(const[u,v,d]of T){const q=ulK(k,d,d+.4);if(!kfDa(i++)||q<=0||q>=1)continue;const h=Math.sin(q*Math.PI)*16;ulKreis(mx+u,my+16+v-h,2.1,'#22030c',.9);ulKreis(mx+u,my+16+v-h,1.5,VP_ROT,1)}},{warten:280});
      tkSpaeter(840,()=>{ulBlitz(260,'#ff5a70',.45);tkRing(X,Y,120,VP_ROT,620,1,6);ulRisse(mx,my+16,1500,VP_ROT,12,100)});return 900},
    trifft(t,x,y,n){const f=eF(t)[1],s=kfS(t);if(!n){const[mx,my]=ulMitte(aliveEn());kfWelle(mx,my+10,150,620,.12,.5)}vpDornen(t,x,f,s,9,(46+t.s*16)*(.75+s*.2),1000,n*26);vpTropfen(x,y,22,1.4);kfFunken(x,f-4,16,['#ff9aa8','#ff3a50','#ffd0d8'],{st:.9,v0:100,v1:300});tkRing(x,f,62*s,VP_ROT,620,.32,5);kfStoss(x,y,VP_GLUT,8,100*s,15*s);
      alivePa().forEach((m,i)=>vpFaden([x,y],()=>pC(m),860,400+i*70,18))},heilt:vpHeilt}
});
