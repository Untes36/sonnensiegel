'use strict';
// Sunseal · Helden im Kampf fein gezeichnet: größere Figuren mit längerem Körper, so fein wie die neuen Bosse
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach siegespose.js, vor start.js).
/* Die Maler in helden.js, schwertschild.js, kleidruestung.js, vampirbild.js … rechnen weiter im Raster 24x32.
   Für die Gruppe im Kampf (lk.fein=1) rechnet dieses Blatt jeden Punkt um: Der Kopf behält seine Größe, der Körper darunter wird
   länger und etwas breiter. Linien und Lichtpunkte bleiben einen Punkt stark, darum wird alles feiner. Die Füße bleiben bei y=32.
   Auf diesem Weg passen Haltungen, Rüstungen, Helme und Frisuren ohne eigene Maße. M.neu ist der Pinsel ohne Umrechnung,
   für alles, was eigens für die großen Figuren gemalt ist (Werte dann in neuen Punkten, hfP rechnet um). */
const HF_WAFFE=1.3;
let HF=null;
const hfY=y=>y<=12.5?y-12:y<=22?.5+(y-12.5)*1.37:y<=32?13.515+(y-22)*1.8485:y,hfS=y=>y<=9?1:y>=15?1.2:1+(y-9)/30,hfX=(x,y)=>12+(x-12)*hfS(y),hfP=(x,y)=>[hfX(x,y),hfY(y)];
const hfIY=y=>y<=.5?y+12:y<=13.515?12.5+(y-.5)/1.37:22+(y-13.515)/1.8485,hfIX=(x,y)=>12+(x-12)/hfS(hfIY(y));
// Verschiebung des Oberkörpers: Atmen bleibt ein Punkt, Knien geht tiefer
const hfDX=a=>Math.round((a||0)*1.2),hfDY=b=>Math.abs(b||0)<=1?b||0:Math.round(b*1.75);
// Muster aus einzelnen Punkten (Ketten, Schuppen) laufen im neuen Raster, Falten im alten
const hfMuster=f=>f&&f!==HE_KETTE&&f!==HE_SCHUPPE?(x,y)=>f(hfIX(x,y),hfIY(y)):f;
const hfO=o=>o&&(o.tx||o.wo)?{...o,tx:hfMuster(o.tx),...(o.wo?{wo:(x,y)=>o.wo(hfIX(x,y),hfIY(y))}:{})}:o;
function hfPinsel(M){
  const F=Object.create(M);F.neu=M;
  F.ruck=(a,b)=>M.ruck(hfDX(a),hfDY(b));
  F.schutz=f=>M.schutz(f?(x,y)=>f(hfIX(x,y),hfIY(y)):null);
  F.s=(pt,ra,o)=>M.s(pt.map(([x,y,r])=>[...hfP(x,y),r<=.5?r:r*hfS(y)]),ra,hfO(o));
  F.v=(pt,ra,o)=>M.v(pt.map(([x,y])=>hfP(x,y)),ra,hfO(o));
  F.k=(x,y,a,b,ra,o)=>{const s=hfS(y);M.k(...hfP(x,y),a*s,b*(s>1?1+(s-1)*1.4:1),ra,hfO(o))};
  F.ln=(a,b,c,d,f,t)=>M.ln(...hfP(a,b),...hfP(c,d),f,t);
  F.p=(x,y,c,w=1,h=1)=>{x=Math.round(x);y=Math.round(y);if(y<11||F.kopf&&y<14){M.p(x,y-12,c,w,h);return}
    const[a,b]=hfP(x,y),W=w<2?1:Math.round(w*hfS(y)),H_=h<2?1:Math.round(hfY(y+h)-hfY(y));M.p(a,y>30?31-(h>1?H_-1:0):b,c,W,H_)};
  return F}
// Wölfe: überall gleich vergrößert, Linien, Fell und Lichtpunkte bleiben einen Punkt stark
function hfWolfPinsel(M,k){
  const F=Object.create(M),X=x=>12+(x-12)*k,Y=y=>32+(y-32)*k,O=o=>o&&o.tx?{...o,tx:(x,y)=>o.tx(Math.round(x),Math.round(y))}:o;F.neu=M;
  F.ruck=(a=0,b=0)=>M.ruck(a*k,b*k);F.schutz=f=>M.schutz(f?(x,y)=>f(12+(x-12)/k,32+(y-32)/k):null);
  F.s=(pt,ra,o)=>M.s(pt.map(([x,y,r])=>[X(x),Y(y),r<=.5?r:r*k]),ra,O(o));F.v=(pt,ra,o)=>M.v(pt.map(([x,y])=>[X(x),Y(y)]),ra,O(o));F.k=(x,y,a,b,ra,o)=>M.k(X(x),Y(y),a*k,b*k,ra,O(o));
  F.ln=(a,b,c,d,f,t)=>M.ln(X(a),Y(b),X(c),Y(d),f,t);
  F.p=(x,y,c,w=1,h=1)=>{x=Math.round(x);y=Math.round(y);M.p(X(x),y>30?y:Y(y),c,w<2?1:y>30?w:Math.round(w*k),h<2?1:Math.round(h*k))};
  return F}
{const alt=heBlatt;heBlatt=function(L,ux=0,uy=0){
  if(L&&L.hfx&&!HF){const q=L.hfx,M=alt(L,q.u,q.v),F=hfPinsel(M);F.leeren=()=>{q.roh++;M.leeren();q.roh--};return F}
  if(!HF||L!==HF.P)return alt(L,ux,uy);
  if(HF.wolf){const M=alt(L,ux*HF.wolf,uy*HF.wolf),F=hfWolfPinsel(M,HF.wolf);F.leeren=()=>M.leeren();return F}
  const M=alt(L,hfDX(ux),hfDY(uy)),F=hfPinsel(M);F.leeren=()=>{HF.roh++;M.leeren();HF.roh--};return F}}
// Das Kinn gehört zum Kopf und wird nicht verbreitert, sonst reißen zwischen einzelnen Punkten Lücken auf (dunkle Striche unter dem Mund)
{const alt=heGesicht;heGesicht=function(M,...r){if(!M.neu)return alt(M,...r);M.kopf=1;try{return alt(M,...r)}finally{M.kopf=0}}}
// Liste, die Kästchen aus dem alten Raster beim Ablegen umrechnet
function hfListe(){const L=[],druck=Array.prototype.push,vorn=Array.prototype.unshift,um=e=>{
    if(HF.roh||e.hf)return e;const[u,v]=L.ho||[0,0],x=e[0]-u,y=e[1]-v,m=y+e[3]/2,s=hfS(m),a=Math.round(12+(x-12)*s),b=Math.round(y<12?y-12:hfY(y)),r=[...e];
    r[0]=a+hfDX(u);r[1]=b+hfDY(v);if(typeof e[4]==='string'&&e[4][0]==='#'){r[2]=Math.max(1,Math.round(12+(x+e[2]-12)*s)-a);r[3]=Math.max(1,Math.round(y+e[3]<12?y+e[3]-12:hfY(y+e[3]))-b)}return r};
  Object.defineProperty(L,'push',{value:(...a)=>{for(const e of a)druck.call(L,um(e))}});Object.defineProperty(L,'unshift',{value:(...a)=>vorn.apply(L,a.map(um))});return L}

/* ---------- Waffen ---------- */
// Dieselben Maler, aber im größeren Maßstab um die Hand herum gemalt
let hfWaffe=0;
{const alt=smPinsel;smPinsel=function(){const R_=alt();if(!hfWaffe)return R_;
  const k=HF_WAFFE,X=x=>3.5+(x-3.5)*k,Y=y=>19.5+(y-19.5)*k,M=Object.create(R_),O=o=>o&&o.tx?{...o,tx:(x,y)=>o.tx(Math.round(3.5+(x-3.5)/k),Math.round(19.5+(y-19.5)/k))}:o;M.neu=R_;
  M.s=(pt,ra,o)=>R_.s(pt.map(([x,y,r])=>[X(x),Y(y),r<=.45?r:r*k]),ra,O(o));M.v=(pt,ra,o)=>R_.v(pt.map(([x,y])=>[X(x),Y(y)]),ra,O(o));M.k=(x,y,a,b,ra,o)=>R_.k(X(x),Y(y),a*k,b*k,ra,O(o));
  M.ln=(a,b,c,d,f,t)=>R_.ln(X(a),Y(b),X(c),Y(d),f,t);
  M.p=(x,y,c,w=1,h=1)=>{x=Math.round(x);y=Math.round(y);const a=Math.round(X(x)),b=Math.round(Y(y));R_.p(a,b,c,Math.max(1,Math.round(X(x+w))-a),Math.max(1,Math.round(Y(y+h))-b))};
  M.ds=(l,r,o)=>M.s(smZ(l),r,o);M.dv=(l,r,o)=>M.v(smZ(l),r,o);M.dk=(u,v,a,b,r,o)=>{const[x,y]=smD(u,v);M.k(x,y,a,b,r,o)};
  M.dp=(u,v,c,w,h)=>{const[x,y]=smD(u,v);M.p(x,y,c,w,h)};M.dl=(a,b,c,d,f)=>M.ln(...smD(a,b),...smD(c,d),f);return M}}
// Klinge Punkt für Punkt im großen Maßstab: Schneide, Hohlkehle und Lichtflecken bleiben schmal
{const alt=smKlinge;smKlinge=function(M,o){if(!M.neu)return alt(M,o);
  const k=HF_WAFFE,u0=3.4,u1=o.L,r=smR(o.c),r2=o.bis&&smR(o.bis),hw=o.hw,sp=o.spitz==null?.8:o.spitz,ed=o.edge;
  for(let Y=-46;Y<30;Y++)for(let X=-46;X<22;X++){
    const x=3.5+(X-3.5)/k,y=19.5+(Y-19.5)/k,a=3.2-x,b=19.4-y,u=(a+b)*.7071,v=(b-a)*.7071,q=(u-u0)/(u1-u0);if(q<0||q>1)continue;
    const e=v-(o.mitte?o.mitte(q,u):0),w=hw*(o.form?o.form(q,u,e):1)*(q>sp?Math.max(0,1-(q-sp)/(1-sp)):1)+.24;if(Math.abs(e)>w)continue;
    let t=e>.3?4:e>0?5:3;if(e>w-.56)t=6;else if(e<-w+.56)t=2;
    if(hw>1.2&&Math.abs(e)<.36&&q<.74&&q>.06&&!o.glatt)t=1;
    if(Math.abs(((u*.16)%1)-.5)<.06&&t>2)t=6;
    let c=(o.tx&&o.tx(u,e,q,w))||null;if(!c){c=ed&&t===6?ed:r2?gbMix(r[t],r2[t],Math.round(q*8)/8):r[t]}
    M.neu.p(X,Y,c)}}}
{const alt=smWaffe;smWaffe=function(w){if(!HF)return alt(w);hfWaffe=1;try{return alt({...w,hf:1})}finally{hfWaffe=0}}}
{const alt=rotWeapon;rotWeapon=function(W,deg,H){if(!HF)return alt(W,deg,H);
  const[u,v]=HF.P.ho||[0,0],[x,y]=hfP(H[0]-u,H[1]-v),r=alt(W,deg,[x+hfDX(u),y+hfDY(v)]);for(const e of r)e.hf=1;return r}}

/* ---------- Körper in neuen Punkten: Schultern y 2, Gürtel y 13, Füße y 32, Mitte x 12 ---------- */
const hfFalten=(st=1.5,k=.17)=>(x,y)=>y<13?Math.sin(x*1.1+y*.22)*.06:Math.sin((x-12)/(1+(y-13)*.03)*st+.5)*k;
const HF_LEDER=heRamp('#6a4426','#1a0c14'),HF_GOLD=heRamp('#e0a92c','#4a2010','#fffbe0'),HF_EISEN=heRamp('#a4acbc','#141032','#ffffff');
const hfDunkel=(q,k=.32)=>q.map(e=>gbMix(e,'#140c28',k));
// Linienzug
const hfZug=(N,P,f)=>{for(let i=1;i<P.length;i++)N.ln(...P[i-1],...P[i],f)};
// Umhang: hängt nie ganz still, der Saum ist doppelt gefasst
function hfUmhang(M,cr,b,kneel,gold){heUmhang(M,cr,{...b,z:Math.max(b.z,kneel?.2:.75)},kneel,gold)}
/* Ein Bein: h Hüfte, k Knie, f Ferse. art: platte (Beinschiene), stiefel (hoher Lederstiefel), strumpf (Kaela) */
function hfBein(N,h,k,f,{hose,schuh,zier,art,schlank:g=0}){
  const mx=(h[0]+k[0])/2-.3,my=(h[1]+k[1])/2;
  N.s([[...h,2.9-g],[mx,my,2.6-g],[...k,2.1-g*.6]],hose,{rand:1,h:.52,tx:(x,y)=>(x*2+y*3)%7===0?-.13:0});
  const P=[[k[0]-2.2+g*.5,k[1]+.8],[k[0]+2.2-g*.5,k[1]+.8],[f[0]+2-g*.3,f[1]-3],[f[0]-1.9+g*.3,f[1]-3]];
  if(art==='platte'){
    N.v(P,schuh,{rand:1,h:.68,vy:.1,vx:.5});N.ln(k[0]-.8,k[1]+2,f[0]-.8,f[1]-4,schuh[6]);N.ln(k[0]-1.9,k[1]+4.4,k[0]+1.8,k[1]+4.8,HF_LEDER[1]);
    N.v([[f[0]-5.4,f[1]],[f[0]-4.6,f[1]-1.9],[f[0]-1.7,f[1]-3.4],[f[0]+2.4,f[1]-3.6],[f[0]+2.7,f[1]]],schuh,{rand:1,h:.64});N.ln(f[0]-5,f[1]-1,f[0]+2,f[1]-1,schuh[1]);N.p(f[0]-3,f[1]-2,schuh[1]);N.p(f[0]-1,f[1]-3,schuh[1],1,2);N.p(f[0]-4,f[1]-2,schuh[6]);N.ln(f[0]-2,f[1]-4,f[0]+2,f[1]-4,zier[4]);
    N.k(k[0]-.3,k[1],2.5-g*.5,2.1,schuh,{rand:1,h:.7});N.p(k[0]-1.6,k[1]-1,'#ffffff',2,1);N.ln(k[0]-2,k[1]+1.3,k[0]+1.5,k[1]+1.3,zier[4]);return}
  // Lederstiefel mit Stulpe, Riemen und Schnalle
  N.v([[k[0]-1.9+g*.5,k[1]+2.6],[k[0]+2-g*.5,k[1]+2.4],[f[0]+2-g*.3,f[1]-3],[f[0]-1.9+g*.3,f[1]-3]],schuh,{rand:1,h:.64,vx:.42});N.ln(k[0]-1,k[1]+4,f[0]-1,f[1]-4,schuh[5]);
  N.v([[f[0]-5.2+g,f[1]],[f[0]-4.6+g,f[1]-1.9],[f[0]-1.7,f[1]-3.3],[f[0]+2.3-g*.3,f[1]-3.6],[f[0]+2.5-g*.3,f[1]]],schuh,{rand:1,h:.62});N.ln(f[0]-4.6+g,f[1]-1,f[0]+2,f[1]-1,schuh[0]);N.p(f[0]-3,f[1]-3,schuh[6],2,1);
  N.ln(f[0]-2,f[1]-4,f[0]+1.8,f[1]-4,schuh[1]);N.p(f[0]-1,f[1]-4,zier[5]);
  N.v([[k[0]-2.5+g*.5,k[1]+1.4],[k[0]+2.5-g*.5,k[1]+1.2],[k[0]+2.2-g*.5,k[1]+3.4],[k[0]-2.2+g*.5,k[1]+3.6]],schuh.slice(1).concat(schuh[6]),{rand:1,h:.62});N.ln(k[0]-2,k[1]+3.6,k[0]+1.8,k[1]+3.4,zier[3])}
function hfBeine(M,{o,ar,LG,legC,boot,plate,robe,kneel,UX,UY,PZ,HA}){
  const N=M.neu,dx=hfDX(UX),dy=hfDY(UY);N.ruck(0,0);
  const zier=heRamp(ar.trim||'#c8a050','#4a2010','#fffbe0');
  if(robe){const x=(LG[1][4]-5)*.5;for(const[a,q]of[[13.4-x,hfDunkel(boot)],[5+x,boot]])N.v([[a,32],[a+.6,30],[a+2.6,29],[a+5,29],[a+5.4,32]],q,{rand:1,h:.64});return}
  let art='stiefel',hose=legC,schuh=boot,Zi=zier,g=HA.fem?.5:0;
  if(PZ){const f=ksFarben(ar);hose=heRamp(gbMix(gbMix(f.tuch,'#8a90b0',.3),'#1a1430',.5),'#0c0820','#a8b8f0');schuh=f.Me;Zi=f.Z;art=f.leder?'stiefel':'platte'}
  else if(HA.ruest&&HA.ruest.strumpf)return HA.ruest.strumpf(N,LG,ar,o,dx,dy,kneel);
  else if(plate){art='platte';schuh=heRamp(ar.c,'#141032','#ffffff')}
  else if(ar.t==='schuppe'){art='platte';schuh=heRamp(ar.c)}
  const st={hose,schuh,zier:Zi,art,schlank:g},du={...st,hose:hfDunkel(hose),schuh:hfDunkel(schuh),zier:hfDunkel(Zi)};
  hfStand(N,LG,dx,dy,kneel,du,st)}
function hfStand(N,LG,dx,dy,kneel,du,st){
  if(kneel){ // ein Knie am Boden, der hintere Fuß liegt
    N.s([[14.6+dx,15+dy,2.8],[17,27,2.4],[17.6,29.6,2]],du.hose,{h:.48});N.s([[17.4,30,1.9],[22,30.4,1.8]],du.schuh,{h:.5});
    hfBein(N,[9.6+dx,15.6+dy],[3.6,22.6],[4.4,32],st);return}
  const[a,b]=LG,X=(x,k)=>12+(x-12)*k,bein=(l,hx,q)=>{const L=l[5]||0;hfBein(N,[hx+dx*.8,16+dy],[X(l[2]+1.5,1.35)-.2,22.6-L*1.1+Math.max(0,dy-1)*.3],[X(l[4]+2,1.35)+1.4,32-L*1.6],q)};
  bein(a,14.4,du);bein(b,10,st)}

/* ---------- Leib je Rüstungsart ---------- */
function hfLeib(M,{w,q,kneel,ph,UX,UY},ar,o,HA){
  const N=M.neu,c=ar.c||'#777777',r=heRamp(c),tr=ar.trim?heRamp(ar.trim,'#2a1430','#fffbe0'):heRamp(gbMix(c,'#1a1034',.4)),G=HF_GOLD,t=HA.fem?1.1:0,s=ph==null?0:Math.sin(ph)*.6*(1-q);
  const guertel=(l=HF_LEDER)=>{N.s([[7.8+t*.4,13.2,1],[12,14,1.1],[17-t*.4,13,1]],l,{rand:1,h:.56});N.ln(8.4,12.8,16,12.6,l[4]);N.v([[9.4,12.4],[11.6,12.4],[11.6,14.6],[9.4,14.6]],G,{rand:1,h:.7});N.p(10,13,l[0]);N.p(11,13,'#fff6c0');
    N.v([[15.2,13.6],[18.4,13.2],[18.7,16.6],[15.5,17]],l,{rand:1,h:.64});N.ln(15.6,14.6,18,14.3,l[5]);N.p(17,15,G[5])};
  const rumpf=[[8,1.8],[12,1.4],[16.6,2],[17.8,6],[16.8-t,11.4],[17-t*.3,14],[8+t*.3,14],[7.8+t,11.4],[6.8,6]];
  switch(ar.t){
    case'robe':{
      const un=kneel?32-hfDY(UY):31.4,bo=q*3,hell=heHell(c),inn=heRamp(hell>.6?gbMix(c,ar.trim||'#8a90b0',.22):gbMix(c,'#f0e8e0',.32)),sa=heRamp(ar.sash||gbMix(ar.trim||c,'#1a1034',.18)),L=4.4-q*.4+s*.4,R=20.8+bo+w*.5+s;
      // Rock: weit fallend, vorn offen über dem hellen Untergewand
      N.v([[8.6,12],[16.6,12],[18.4,18],[R,un],[L,un],[6.6,18]],r,{h:.66,vy:.16,vx:.32,tx:hfFalten(1.35,.19)});
      N.v([[9.2,13],[11.8,13],[13.6+bo*.3,un],[8.4-q*.4,un]],inn,{rand:1,h:.66,tx:hfFalten(2,.1)});
      hfZug(N,[[9,14],[8.4,21],[7.8-q*.4,un-1]],tr[5]);hfZug(N,[[12,14],[13,21],[14.2+bo*.3,un-1]],tr[3]);hfZug(N,[[13,14],[14,21],[15.2+bo*.3,un-1]],r[1]);
      // gestickter Saum
      const sm=(a,b)=>{for(let x=Math.ceil(a);x<b;x++){N.p(x,un-3,tr[4]);N.p(x,un-2,tr[x%4===0?6:x%4===2?1:2]);N.p(x,un-1,tr[3])}};sm(L+.3,8);sm(14.6+bo*.3,R-.6);for(let x=9;x<13.6+bo*.3;x+=2)N.p(x,un-2,tr[4]);
      // Oberteil mit Nähten und gekreuztem Ausschnitt
      N.v(rumpf,r,{h:.64,tx:hfFalten()});N.v([[9.2,2],[14,2],[11.4,8]],inn,{h:.66});hfZug(N,[[8.6,2.4],[11.4,8.6],[11.6,12]],tr[5]);hfZug(N,[[15,2],[11.8,8]],tr[4]);hfZug(N,[[15.8,2.4],[12.6,8.6],[12.6,12]],r[1]);
      N.p(8,8,r[5],1,3);N.p(15,9,r[1],1,3);
      // Schulterkragen mit Borte
      N.v([[7.4,2.4],[12,.6],[17.4,1.6],[19,5.4],[16,7.6],[13.6,5.6],[11.4,4.2],[9,5.4],[6.6,5]],r,{rand:1,h:.74});hfZug(N,[[6.8,5],[9,5.6],[11.4,4.2],[13.6,5.8],[16,7.8],[19,5.6]],tr[4]);for(const[x,y]of[[9,4],[14,4],[17,5]])N.p(x,y,tr[5]);
      N.k(11.4,4.4,1.5,1.5,G,{rand:1,h:.66});N.p(11,4,ar.glow||tr[6]);N.p(11,3,'#ffffff');
      // Schärpe mit Knoten und zwei Enden
      N.s([[8.2,12.4,1.1],[12,13.6,1.3],[16.6,12.2,1.1]],sa,{rand:1,h:.62});N.ln(9,12.8,15,13,sa[5]);
      N.s([[14.8,14,1],[16,18,1.2],[16+w*.7+s,23.4-(kneel?2:0),.9]],sa,{rand:1,h:.5});N.s([[14.2,14,1],[14.2,18,1.3],[13.6+w*.9+s,25.6-(kneel?3:0),1]],sa,{rand:1,h:.62});N.p(13+w*.9+s,26-(kneel?3:0),G[4],2,1);N.p(15+w*.7+s,24-(kneel?2:0),G[3],2,1);
      N.k(14.2,13.6,1.4,1.3,sa,{rand:1,h:.68});
      N.v([[16.6,14],[19,13.8],[19.2,16.8],[16.8,17]],HF_LEDER,{rand:1,h:.64});N.p(18,15,G[5]);break}
    case'platte':{const Me=heRamp(c,'#141032','#ffffff'),Z=heRamp(ar.trim||'#c4cad6','#2a1a30','#fffbe0');
      for(const[i,y]of[[1,16],[0,13.8]])for(const[x,b]of[[13.4,5],[7,4.4]]){N.v([[x+i*.3,y],[x+b+i*.6,y-.3],[x+b+1+i*.7,y+2.9],[x-.4+i*.2,y+3.2]],Me,{rand:1,h:x<9?.72:.6});N.ln(x,y+2.6,x+b+.6,y+2.2,i?Z[4]:Me[1])}
      N.v(rumpf,Me,{h:.48,vx:.42});N.k(10.4,6.6,4,4.2,Me,{h:.66});N.v([[7.8,10.4],[16.6,10],[16.4,13],[8.2,13.4]],Me,{h:.48});N.ln(10,2.4,9.6,12,'#ffffff');N.ln(11,2.4,10.6,12,Me[1]);N.ln(7.4,10,16.4,9.6,Me[1]);N.ln(8,11,16,10.8,Me[5]);N.ln(14,3,15.4,8,Me[1]);N.p(8,4,Me[6],1,3);
      hfZug(N,[[7.4,2.8],[10.4,4.6],[16,2.4]],Z[5]);hfZug(N,[[7.4,3.8],[10.4,5.6],[16,3.4]],Z[2]);
      if(ar.gold){N.k(10.6,7.4,2.4,2.4,G,{rand:1,h:.66});N.p(10,6,'#ffffff');for(const[x,y]of[[10,3],[7,7],[14,7],[10,11],[8,5],[13,5],[8,10],[13,10]])N.p(x,y,G[4])}
      guertel(gbMix(ar.trim||c,'#3a2a24',.5)[0]==='#'?heRamp(gbMix(ar.trim||c,'#3a2a24',.6)):HF_LEDER);break}
    case'kette':{const Me=heRamp(c,'#141032','#ffffff');
      N.v([[7.6,12],[17,12],[18.6,20.6],[6.6,20.6]],Me,{rand:1,h:.44,tx:HE_KETTE});N.v(rumpf,Me,{h:.58,tx:HE_KETTE});
      for(let x=7;x<18;x++)N.p(x,20+(x&1),Me[x&1?1:3]);
      if(ar.tab){const T=heRamp(ar.tab,'#0c0828','#a8c8ff'),un=kneel?20:25;
        N.v([[7.4,3],[10.4,4.4],[13.8,2.6],[14,12],[15+q+w*.3+s,un-1],[11.4+q*.8+s,un+1.2],[7.4+q*.4+s,un-.6],[7.8,12]],T,{rand:1,h:.66,vx:.3,tx:hfFalten(1.7,.16)});
        hfZug(N,[[13.4,4],[13.6,12],[14.4+q+w*.3+s,un-2]],tr[3]);hfZug(N,[[7.8+q*.4+s,un-1.6],[11.4+q*.8+s,un],[14.6+q+w*.3+s,un-2]],tr[5]);hfZug(N,[[7.8,3.6],[10.4,5],[13.4,3.2]],tr[4]);
        // Sonnenkreuz in Gold
        N.ln(10.4,16,10.4,22,G[4]);N.ln(8.4,18.4,12.6,18.4,G[4]);N.p(10,18,'#fff4c0');N.p(9,17,G[2]);N.p(12,17,G[2]);N.p(9,20,G[2]);N.p(12,20,G[2])}
      guertel();break}
    case'schuppe':{
      for(const[i,y]of[[2,18],[1,16],[0,13.8]]){N.v([[7.4-i*.3,y],[17+i*.4,y],[17.8+i*.5,y+3],[6.8-i*.3,y+3]],r,{rand:1,h:.56,tx:HE_SCHUPPE});N.ln(7-i*.2,y+2.6,17.4+i*.5,y+2.6,r[0])}
      N.v(rumpf,r,{h:.62,tx:HE_SCHUPPE});N.k(10,6.4,3.2,3.4,r,{h:.68,tx:HE_SCHUPPE});N.s([[7.6,3,1],[11,4.4,1.1],[16.4,2.6,1]],G,{rand:1,h:.56});N.ln(8,2.6,11,3.8,G[6]);guertel(heRamp('#3a2a18'));break}
    case'leder':default:{const dk=heHell(c)<.24,d=heRamp(gbMix(c,'#1a1034',dk?.2:.34)),l=dk?heRamp(gbMix(c,'#b8b0d8',.3)):heRamp(gbMix(c,'#e8c890',.3));
      // Schoß aus Lederlappen in zwei Lagen, mit Naht
      for(const[x,k]of[[8.8,0],[12.2,0],[15,0]])N.v([[x-.6,15],[x+3,15],[x+3.4,21.6],[x+1.4,23],[x-.8,21.6]],d,{rand:1,h:.54});
      for(const[x,h]of[[6.8,.7],[10.2,.64],[13.8,.56]]){N.v([[x+t*.3,14],[x+3.8,14],[x+4.2,19],[x+2,20.6],[x-.2,19]],r,{rand:1,h});N.p(x+1,18,l[5]);N.p(x+3,18,l[4]);N.p(x+2,19,l[5])}
      N.v(rumpf,r,{h:.66,vx:.3});N.v([[7.4,3],[13,3],[13,10],[11,12.6],[7.8,11.6],[7,6]],l,{rand:1,h:.66,vx:.3});
      // Seitenteile dunkler, Schnürung, Kragen
      N.v([[14.6,2.4],[16.8,2.4],[17.6,6],[16.6-t,12],[14,12.4],[13.4,7]],d,{rand:1,h:.6});
      N.ln(10.6,4,11,12,r[0]);for(let y=4;y<12;y+=2){N.p(9,y,l[6]);N.p(10,y+1,l[5]);N.p(11,y,l[6]);N.p(12,y+1,l[2])}
      N.v([[8,1.4],[11,3.4],[10.2,5.4],[7.6,3.6]],l,{rand:1,h:.66});N.v([[16,1.2],[11.2,3.6],[12.4,5.6],[16.8,3.6]],l,{rand:1,h:.56});
      N.ln(7.4,9,10,10.4,d[1]);
      if(ar.studs)for(const[x,y]of[[8,7],[8,10],[13,7],[13,10],[15,5],[15,8],[15,11],[8,16],[12,16],[16,16]]){N.p(x,y,'#f4f4fa');N.p(x,y+1,d[0])}
      // Schultergurt mit Schnalle
      N.s([[15.6,2.6,.9],[12,7.4,.9],[8.2,11.6,.9]],HF_LEDER,{rand:1,h:.6});N.k(11.8,7.6,1.3,1.3,G,{rand:1,h:.66});N.p(12,7,HF_LEDER[0]);guertel(heRamp('#3a2618'))}
  }
  const E=HF_EIGEN[o.pid];if(E)E(N,{w,q,s,kneel,ar,o,r})
}
// Kleinigkeiten, an denen man jeden erkennt
const HF_EIGEN={
  brann(N,{ar}){ // Fellkragen, breiter Kampfgurt
    if(ar.t==='robe'||ar.t==='platte')return;const f=heRamp('#8a6a4a','#1e0e10','#f0d8b0');for(const[a,b,x,y]of[[8,1.6,5.8,4.6],[9.6,2.8,8.2,6],[12,3,11.4,6.6],[14.4,2.8,14.8,6.4],[16.6,2,19,5]])N.s([[a,b,1.7],[(a+x)/2,(b+y)/2,1.3],[x,y,.5]],f,{rand:1,h:.6})},
  serana(N,{ar}){ // zwei Wurfmesser am Gurt, Kette
    if(ar.t==='robe')return;for(const x of[13,15]){N.p(x,16,'#3a2a38',1,2);N.p(x,18,'#eef2fa',1,3);N.p(x+1,18,'#8a90a8',1,2)}for(const[x,y]of[[8,15],[9,16],[10,16],[11,15]])N.p(x,y,HF_GOLD[x&1?5:3])},
  sigrun(N,{ar}){if(ar.t==='robe'||ar.t==='platte')return;const f=heRamp('#d8ccb8','#4a3430','#ffffff');for(const[a,b,x,y]of[[8.4,1.8,6.6,4.4],[10.6,2.8,10,5.6],[13.4,2.8,13.6,5.8],[16,2,18.2,4.8]])N.s([[a,b,1.5],[(a+x)/2,(b+y)/2,1.2],[x,y,.5]],f,{rand:1,h:.6})},
  levin(N,{w,q,s,kneel,ar,r}){ // offener Mantel, an der Kante hängen die sechs Steine
    if(ar.k!=='sechs')return;const t=heRamp(ar.trim,'#2a1430','#fffbe0'),b=q*3+w*.5+s,d=heRamp(gbMix(ar.c,'#0c0828',.3));
    N.v([[14,6],[17.4,4],[18.4,12],[19.4,18],[21.6+b,30.8],[16.6+b*.5,31.2],[14.8,18],[14,12]].map(([x,y])=>[x,kneel?Math.min(y,23):y]),d,{rand:1,h:.56,tx:hfFalten(1.4,.17)});hfZug(N,[[14,6],[14,12],[14.8,18],[16.4+b*.5,30.6]],t[4]);hfZug(N,[[16.6+b*.5,30.6],[21+b,30]],t[3]);
    LV_EL.forEach((e,i)=>{const f=LV_F[e],y=12.6+i*(kneel?1.7:2.7),x=16.4+i*.34+b*i*.08+(i%2)*1.5;N.p(x,y-1,t[5]);N.p(x,y,f[2]);N.p(x+1,y,f[1]);N.p(x,y+1,f[1]);N.p(x+1,y+1,f[0])});if(ar.glow)for(const[x,y]of[[18,8],[19,20],[17,27]])N.p(x,y,ar.glow)},
  cassian(N,{ar}){if(ar.t==='robe')return;N.s([[16.2,2.6,.7],[12,7,.8],[8,10.8,.7]],heRamp('#8a1a2a'),{rand:1,h:.62});N.k(13.8,5,1.2,1.2,HF_GOLD,{rand:1,h:.68})}
};

{const e=ERUEST.sechs,alt=e.b;e.b=(...a)=>{if(!HF)alt(...a)}}
/* ---------- Arme und Hände ---------- */
function hfArmHinten(M,{o,armC,plate,r,sk}){if(o.sch)return;const N=M.neu,A=hfDunkel(armC,.26);
  N.s([[15.8,4.6,2],[18,8.6,1.8],[16,12.4,1.5]],A,{rand:1,h:.5});N.s([[17.6,9.4,1.8],[16.2,12,1.6]],hfDunkel(HF_LEDER,.15),{h:.5});N.k(15.4,13.2,1.5,1.5,plate?hfDunkel(r,.3):sk,{rand:1,h:.44})}
// Schulter und Ellbogen für die Hand (hx, hy im alten Raster)
function hfArmlage([hx,hy],vorn){
  const[X,Y]=hfP(hx,hy),sx=vorn?Math.min(15,Math.max(9,8.4+X*.34)):14.4,sy=5,d=Math.hypot(X-sx,Y-sy),L=15.5,b=Math.sqrt(Math.max(0,L*L/4-d*d/4)),nx=(Y-sy)/(d||1),ny=-(X-sx)/(d||1),v=ny>0?1:-1;
  // der Ellbogen knickt nach unten
  return{X,Y,sx,sy,ex:(sx+X)/2+nx*b*v*.62,ey:(sy+Y)/2+ny*b*v*.62}}
function hfArm(M,{o,ar,HC,HA,PZ,r,tr,sk,armC,robe,plate,gold},H){
  const N=M.neu,{X,Y,sx,sy,ex,ey}=hfArmlage(H,o.sch),P=q=>[ex+(X-ex)*q,ey+(Y-ey)*q],d=Math.hypot(X-ex,Y-ey)||1,ux=(X-ex)/d,uy=(Y-ey)/d,Q=(q,a)=>{const[x,y]=P(q);return[x-uy*a,y+ux*a]};
  if(robe){ // weiter Ärmel, der am Handgelenk tief fällt
    const tx=(x,y)=>Math.sin(x*.9+y*1.1)*.1;N.s([[sx,sy,2.8],[ex,ey,2.5]],r,{rand:1,h:.62,tx});
    const u=uy>-.55?1:.35,c=P(.86);N.v([Q(-.1,-2.5),Q(.84,-2.3),[c[0]+.6,c[1]+2.6],[c[0]+2,c[1]+4.6*u+1],[ex+1.6,ey+3.4*u+.6],Q(-.15,2.3)],r,{rand:1,h:.66,tx});
    N.s([[...Q(.84,-2.1),.7],[c[0]+.5,c[1]+2.4,.8],[c[0]+1.9,c[1]+4.4*u+.9,.7]],tr,{h:.62});N.p(c[0]+.4,c[1],tr[6]);return}
  const kette=ar.t==='kette'&&!HA.ruest,tx=kette?HE_KETTE:ar.t==='schuppe'&&!HA.ruest?HE_SCHUPPE:null,A=PZ?ksFarben(ar).leder?ksFarben(ar).T:ksFarben(ar).Me:armC;
  N.s([[sx,sy,2.4],[ex,ey,2]],A,{rand:1,h:.58,tx});N.s([[ex,ey,2],[...P(.9),1.6]],A,{rand:1,h:.6,tx});
  if(armC===sk){N.s([[sx-.6,sy+1,.6],[(sx+ex)/2-.6,(sy+ey)/2,.9],[ex-.4,ey-.8,.5]],sk[5]);if(o.pid==='brann'){N.p((sx+ex)/2,(sy+ey)/2,sk[1],2,1)}}
  // Armschiene mit Riemen, oben ausgestellt
  const metall=plate||PZ||HA.ruest||o.pid==='cassian'||ar.t==='schuppe';
  const s=PZ?ksFarben(ar).Me:HA.ruest&&HA.ruest.schiene?HA.ruest.schiene(ar):plate?heRamp(ar.c,'#141032','#ffffff'):heRamp(o.pid==='serana'?'#4a3a5c':o.pid==='cassian'?'#8a92a4':'#7a5230'),z=PZ?ksFarben(ar).Z:HA.ruest&&HA.ruest.saum?HA.ruest.saum(ar):ar.trim?heRamp(ar.trim,'#4a2010','#fffbe0'):gold;
  if(HA.ruest&&!HA.ruest.schiene){HA.ruest.stulpe(M,HC,ar,[hfIX(ex,ey),hfIY(ey)],H);return}
  N.v([Q(.02,-2.7),Q(.94,-1.9),Q(.94,1.9),Q(.02,2.7)],s,{rand:1,h:.68,glatt:1});if(metall)N.ln(...Q(.06,-2.3),...Q(.06,2.3),z[4]);else N.ln(...Q(.24,-2),...Q(.24,2),s[1]);N.ln(...Q(.2,-.9),...Q(.86,-.6),s[6]);N.ln(...Q(.6,-1.9),...Q(.6,1.9),s[1]);N.p(...Q(.6,.2),z[5]);
  if(plate||PZ&&!ksFarben(ar).leder){N.k(ex,ey,1.8,1.8,s,{rand:1,h:.7});N.p(ex-1,ey-1,'#ffffff')}}
// Faust um den Griff: Daumen und drei Finger
function hfFaust(M,{o,ar,HA,PZ,r,sk,plate},H,w){
  const N=M.neu,[X,Y]=hfP(...H),x=Math.round(X),y=Math.round(Y);if(w&&w.t==='klaue')return;
  const h=PZ?HF_LEDER:plate?heRamp(gbMix(ar.c,'#1a1034',.2)):HA.ruest&&HA.ruest.hand?HA.ruest.hand(ar):sk;
  N.k(X,Y,2.1,1.9,h,{rand:1,h:.64});N.p(x-2,y-1,h[5],2,1);N.p(x-2,y,h[2],2,1);N.p(x-1,y+1,h[4],1,1);N.p(x,y-1,h[1]);M.leeren()}
function hfSchulter(M,{o,ar,r,tr,c,gold}){const N=M.neu;
  if(ar.t==='robe')return;
  if(ar.t==='platte'){const Me=heRamp(c,'#141032','#ffffff'),Z=heRamp(ar.trim||'#c4cad6','#2a1a30','#fffbe0');
    N.k(14.6,9.2,2.8,2,Me,{rand:1,h:.5});N.ln(12.2,10.4,17,10.4,Z[3]);N.k(14.6,7,3.6,2.5,Me,{rand:1,h:.58});N.ln(11.4,8.6,18,8.6,Z[3]);N.k(14.6,4.2,4.4,3.3,Me,{rand:1,h:.68});N.s([[10.6,5.4,.6],[14.6,7,.7],[18.8,5,.6]],Z,{h:.64});N.p(12,2,'#ffffff',3,1);N.p(11,3,'#ffffff',2,1);N.p(15,4,Z[5]);N.p(15,5,Me[1]);return}
  if(ar.t==='kette'||ar.t==='schuppe'){const e=o.pid==='cassian'?HF_EISEN:r,t=ar.t==='schuppe'?HE_SCHUPPE:o.pid==='cassian'?null:HE_KETTE;N.k(14.4,7,3.2,2.6,e,{rand:1,h:.54,tx:t});N.k(14.4,4.8,3.9,3,e,{rand:1,h:.66,tx:t});N.s([[11,6.4,.6],[14.4,7.6,.7],[18,6,.6]],o.pid==='cassian'?gold:tr,{h:.6});if(!t)N.p(12,3,'#ffffff',3,1);
    if(o.pid==='cassian'){for(let i=0;i<4;i++)N.p(12+i*2,8+(i%2),gold[4],1,2)}return}
  const d=heRamp(gbMix(c,'#1a1034',.2));N.k(14.4,6.2,3,2.2,d,{rand:1,h:.54});N.k(14.2,4.2,3.5,2.6,r,{rand:1,h:.68});N.s([[11,5.6,.5],[14.2,6.8,.6],[17.6,5.4,.5]],d,{h:.3});N.p(14,4,gold[5]);N.p(14,5,d[0]);N.p(12,3,r[6],2,1)}

/* ---------- Kael: Rüstung, Schildarm, Schild ---------- */
const hfPanzer={...ksPanzer,
  leib(M,{w,q,kneel,ph},ar){const N=M.neu,f=ksFarben(ar),{T,Z,leder}=f,Me=leder?f.Me:heRamp(f.metall,'#141032','#ffffff'),s=ph==null?0:Math.sin(ph)*.6*(1-q),tx=ar.k==='drache'||ar.t==='schuppe'?HE_SCHUPPE:null,un=kneel?19:24,o=q*2;
    N.v([[7.4,13],[17.2,13],[18.4,18.8],[7.2,18.8]],leder?f.T:Me,{rand:1,h:.38,tx:leder?null:HE_KETTE});
    // Waffenrock mit Goldsaum und kleiner Sonne
    N.v([[8.4,13],[13.4,13],[14+o*.4,18],[14.8+o+w*.4+s,un-.6],[12+o*.8+w*.4+s,un-1.8],[9.4+o*.5+s,un],[8.2,18]],T,{rand:1,h:.62,tx:(x,y)=>Math.sin((x-y*.2)*1.5)*.17});
    hfZug(N,[[9.4+o*.5+s,un-1],[12+o*.8+w*.4+s,un-2.6],[14.4+o+w*.4+s,un-1.6]],Z[4]);N.p(11,17,Z[5],1,4);N.p(10,18,Z[4],3,1);N.p(11,18,'#ffffff');
    for(const[i,y]of[[1,15.8],[0,13.6]]){N.v([[13.6+i*.5,y],[18+i*.7,y-.4],[19.4+i*.8,y+2.8],[14+i*.5,y+3.4]],Me,{rand:1,h:.62,tx});N.ln(14+i*.5,y+2.6,19+i*.8,y+2,i?Z[4]:Me[1])}
    // Kürass mit Grat und Bauchplatten
    N.v([[7.6,2],[16.6,1.6],[18,7],[16.8,13.4],[8,13.6],[6.6,8]],Me,{h:.5,vx:.42,vy:.16,tx});N.k(10.2,7,3.9,4,Me,{h:.66,tx});N.v([[7.4,10.6],[16.8,10.2],[16.2,13],[8,13.4]],Me,{h:.46,tx});
    if(!leder){N.ln(10,3,9.4,12,'#ffffff');N.ln(11,3,10.4,12,Me[2]);N.ln(13,4,14.6,9,Me[1]);N.ln(14,4,15.6,9,Me[4])}else{for(let y=4;y<12;y+=2){N.p(10,y,Z[5]);N.p(11,y+1,Me[1])}N.ln(15,3,9,11,Me[1])}
    N.ln(7,10,16.6,10,Me[1]);N.ln(7.4,11,16,11,Me[5]);for(const y of[5,7,9])N.p(16,y,Me[5]);N.p(8,5,Me[6],1,3);
    if(ar.studs)for(const[x,y]of[[8,8],[13,5],[13,8],[9,12],[15,12],[15,6]])N.p(x,y,'#f4f4fa');
    N.s([[7.4,3.6,.7],[10.4,5.4,.8],[15.6,3.4,.7]],Z,{h:.62});
    if(ar.gold){N.k(11.4,7.8,2.2,2.2,Z,{rand:1,h:.68});N.p(11,7,'#ffffff')}
    N.s([[7.6,13.6,1],[12,14,1.1],[17.2,13.4,1]],HF_LEDER,{rand:1,h:.56});N.v([[9.4,12.6],[11.8,12.6],[11.8,14.8],[9.4,14.8]],Z,{rand:1,h:.7});N.p(10,13,HF_LEDER[0]);N.p(11,13,'#fff6c0');
    N.v([[15.4,13.6],[18.8,13.2],[19,16.6],[15.6,17]],HF_LEDER,{rand:1,h:.62});N.ln(15.6,14.4,18.6,14.2,HF_LEDER[5]);N.p(17,15,Z[5])},
  // Arm am Schild mit drei Schulterplatten
  schildarm(M,c,ar,p){const N=M.neu,f=ksFarben(ar),{Z,leder}=f,Me=leder?f.Me:heRamp(f.metall,'#141032','#ffffff'),tx=ar.k==='drache'?HE_SCHUPPE:null;
    let[X,Y]=hfP(p[0],p[1]);X+=4.4;Y-=1;const ex=Math.max(13,Math.min(17,15.4+(X-7)*.25)),ey=Math.max(8.4,Math.min(13,11.6+(Y-13)*.4));
    N.s([[16,8,2],[ex,ey,1.9]],Me,{rand:1,h:.46,tx:leder?null:HE_KETTE});if(Math.hypot(X-ex,Y-ey)>2.5){N.s([[ex,ey,2],[X,Y,1.7]],Me,{rand:1,h:.62});N.ln(ex-1,ey-1,X,Y-1.4,Me[6]);N.ln(ex-1.4,ey-1.4,ex-.6,ey+1.6,Z[4])}N.k(ex+.2,ey,1.7,1.7,Me,{rand:1,h:.7});
    if(leder){N.k(16,7,2.9,2.4,f.T,{rand:1,h:.58});N.k(16,4.6,3.7,2.8,f.Me,{rand:1,h:.66});N.s([[12.6,5.8,.6],[16,7,.7],[19.4,5.4,.6]],Z,{h:.62});return}
    N.k(16.4,9,2.5,2,Me,{rand:1,h:.5,tx});N.ln(14.6,10.2,18,10.4,Z[3]);N.k(16.4,7,3.2,2.4,Me,{rand:1,h:.56,tx});N.ln(13.6,8.4,19,8.6,Z[3]);N.k(16,4.4,3.9,3,Me,{rand:1,h:.66,tx});N.s([[12.4,5.4,.6],[16,6.8,.7],[19.6,5,.6]],Z,{h:.64});N.p(14,2,'#ffffff',3,1);N.p(13,3,'#ffffff',2,1);N.p(16,4,Z[5]);N.p(16,5,Z[2])}
};
// Schild in neuen Punkten: Holzkante, Metallrand mit Nieten, gewölbtes Feld, Wappen
{const alt=ksSchild;ksSchild=function(M,s,p,kl=1){
  if(!M.neu||kl<.8||!HF)return alt(M,s,p,kl);
  const N=M.neu,[u,v,w,b]=p,[X,Y]=hfP(u,v),q=(s.gr||1)*1.27,c=Math.cos(w*Math.PI/180),n=Math.sin(w*Math.PI/180),T=(x,y)=>{x*=b*q;y*=q;return[X+x*c-y*n,Y-1+x*n+y*c]},F=(k,dx=0)=>KS_FORM[s.f].map(([x,y])=>{const[a,e]=T(x*k,y*k);return[a+dx,e]});
  const R=heRamp(s.r,'#141032','#ffffff'),C=heRamp(s.c,'#0c0830',s.w==='nieten'||s.f==='rund'?undefined:'#a8d0ff'),W=heRamp(s.wc,'#4a2010','#ffffff'),P=(x,y,f,a,e)=>{const[i,j]=T(x,y);N.p(i,j,f,a,e)},L=(x,y,x2,y2,f)=>N.ln(...T(x,y),...T(x2,y2),f),S=(l,o)=>N.s(l.map(([x,y,r])=>[...T(x,y),r]),W,{rand:1,...o}),K=(x,y,a,e,o)=>N.k(...T(x,y),a*Math.max(.7,b),e,W,{rand:1,...o});
  N.v(F(1,1.5),heRamp('#5a3c26'),{rand:1,h:.34});N.v(F(1),R,{rand:1,h:.72,vx:.42});N.v(F(.82),R[0]);N.v(F(.74),C,{h:.74,vx:.4,vy:.34,tx:s.w==='schuppen'?HE_SCHUPPE:s.f==='rund'&&s.w!=='mond'?(x,y)=>(x+(y>>2))%4===0?-.14:0:null});
  switch(s.w){
    case'sonne':for(let i=0;i<8;i++){const a=i*Math.PI/4,l=i%2?2.6:3.6;S([[Math.cos(a)*1.2,Math.sin(a)*1.2-.4,.8],[Math.cos(a)*l,Math.sin(a)*l-.4,.5]],{h:i%2?.44:.6,rand:0})}K(0,-.4,2,2,{h:.68});P(-.6,-1,'#ffffff');break;
    case'kreuz':L(-.2,-4.3,-.2,4.4,W[4]);L(.6,-4.3,.6,3.9,W[2]);L(-3,-1.4,3,-1.4,W[5]);L(-3,-.6,3,-.6,W[2]);K(0,-1,1.8,1.8,{rand:0,h:.72});P(-.4,-1.4,'#ffffff',2,1);break;
    case'buckel':L(-2.8,-3.6,-2.8,3.6,C[1]);L(0,-4.2,0,4.4,C[1]);L(2.8,-3.6,2.8,3.6,C[1]);K(0,0,2.5,2.5,{h:.68});P(-.7,-.9,'#ffffff',2,1);break;
    case'nieten':for(let i=0;i<8;i++){P(Math.cos(i*.785)*3.2,Math.sin(i*.785)*3.2,W[5]);P(Math.cos(i*.785)*3.2,Math.sin(i*.785)*3.2+.8,C[0])}K(0,0,2,2,{h:.68});P(-.5,-.7,'#ffffff');break;
    case'rune':L(0,-4,0,3.6,W[5]);L(0,-2,-2.4,-3.4,W[4]);L(0,-.4,2.6,-2,W[5]);L(0,1,-2,2.4,W[3]);P(0,-.4,'#ffffff');break;
    case'mond':S([[1.2,-3.2,.6],[-1.4,-2.2,1.3],[-2.2,0,1.7],[-1.4,2.2,1.3],[1.2,3.2,.6]],{h:.7});P(1.6,-.4,W[6]);P(2.6,1.2,W[4]);P(2.4,-2,W[4]);break;
    case'blatt':S([[2.2,-3.4,.6],[.2,-.6,2.3],[-1.8,3,.6]],{h:.62});L(1.6,-2.6,-1.8,3.2,W[1]);L(.4,-.8,-1.4,-1.2,W[2]);L(.2,-.2,1.6,.8,W[2]);break;
    case'schwinge':for(let i=0;i<4;i++)S([[2.6,2.8-i*1.5,.6],[.2,1.2-i*1.5,1],[-2.8,-.2-i*1.1,.6]],{h:.72-i*.05});break;
    case'schuppen':for(const x of[-2.4,0,2.4])P(x,x?-3.4:-4.6,W[5]);K(0,.4,1.7,2.1,{h:.66});P(-.4,-.6,'#ffffff');break;
    case'stein':K(0,-.4,2,2.7,{h:.64});P(-.6,-1.6,'#ffffff',1,2);P(.6,.8,W[5]);for(const y of[-4.6,3.6])P(0,y,R[5]);break}
  L(-4,-4.4,-4.2,-1,'#ffffff');P(-3.6,-5,'#ffffff',2,1);for(const[x,y]of[[3.9,-4.4],[4.2,0],[2.4,4.2],[-2.6,4.2]])P(x,y,R[6]);P(1.6,3.2,C[1]);P(2.2,2.4,C[1]);P(2.2,3.2,C[5])}}
// Haar: kurze dunklere Seiten, oben breite Büschel nach hinten, eine lose Strähne
function hfKaelHaar(M,{h,w,z,o}){const N=M.neu,d=heRamp(gbMix(o.hair,'#8a5416',.5),'#2e0e20','#fff0c0'),hr=heRamp(o.hair,'#5a2408','#fffbe0'),zu=Math.max(0,z)*1.1;
  N.v([[12.6,-9],[18,-8],[18.4,-3],[17,.4],[15.8,0],[16,-5],[13,-6],[12.8,-3.6],[12,-4]],d,{h:.5,tx:(x,y)=>(x+y*2)%3===0?-.14:0});N.s([[16.6,-4,1.6],[18+zu*.3,-.6,1.3],[19.4+zu+w*.4,2-zu*.4,.5]],d,{rand:1,h:.44});
  const B=[[[12.8,-6.4,1],[16.2,-5.6,1.7],[18.8,-2,1.3],[19.6,2,.5]],[[11.6,-7.4,1.2],[17,-7.6,2],[20.8,-3.8,1.4],[22.6,.4,.5]],[[9,-8.2,1.3],[15.4,-10,2.3],[21,-7.4,1.7],[24.4,-3,.5]],[[5.8,-8.2,1.1],[9.4,-11.4,2],[17,-11.6,1.9],[23.6,-8.8,.5]]];
  for(let[a,b,c,e]of B){c=[c[0]+zu*.4,c[1]-zu*.3,c[2]];e=[e[0]+zu+w*.6,e[1]-zu*1.2,.5];
    N.s([a,b,c,e],hr,{rand:1,h:.5,glanz:[.3,.2,.16]});N.s([[(a[0]+b[0])/2,(a[1]+b[1])/2,.5],[b[0]+.6,b[1]+b[2]*.5,.5],[c[0]-.4,c[1]+c[2]*.5,.5]],hr[2]);N.s([[b[0]-2.4,b[1]-b[2]*.1,.5],[b[0],b[1]-b[2]*.45,.5],[b[0]+2,b[1]-b[2]*.2,.5]],hr[6])}
  for(const[x,y]of[[7,-8],[9,-7],[11,-7]])N.p(x,y,hr[1]);N.s([[6.8,-9.6,.9],[4.4,-8.8,.8],[3.2,-6.4,.7],[3.8,-4,.5]],hr,{rand:1,h:.62});N.p(4,-9,hr[6])}
/* ---------- Kaela: Kleid mit Rüstungsteilen ---------- */
const hfRock=(y0=14)=>(x,y)=>Math.sin((x-12)/(1+Math.max(0,y-y0)*.055)*1.75+.4)*.2;
const hfKleid={...kpRuest,
  schiene:ar=>{const f=kpFarben(ar);return f.leder?f.Me:heRamp(f.metall,'#141032','#ffffff')},saum:ar=>kpFarben(ar).Z,hand:ar=>{const f=kpFarben(ar);return f.leder?f.Me:heRamp(gbMix(f.metall,'#1a1034',.12),'#141032','#ffffff')},
  // lange Beine in Strumpfhose, hohe Panzerstiefel bis übers Knie
  strumpf(N,LG,ar,o,dx,dy,kneel){const f=kpFarben(ar),Me=f.leder?f.Me:heRamp(f.metall,'#141032','#ffffff'),H=heRamp(o.legs,'#0c0820','#b8b0e8'),st={hose:H,schuh:Me,zier:f.Z,art:f.leder?'stiefel':'platte',schlank:.9};
    hfStand(N,LG,dx,dy,kneel,{...st,hose:hfDunkel(H),schuh:hfDunkel(Me),zier:hfDunkel(f.Z)},st)},
  hinten(M,{w,q,kneel,ph},ar){const N=M.neu,f=kpFarben(ar),k=kneel?0:Math.max(q,.12),s=ph==null?0:Math.sin(ph)*.7*(1-k),un=kneel?-1.8:-1.2;
    // hintere Bahn: Unterrock mit Rüschen, darüber der Rock, oben eine Schleife
    const Q=bwMix([[11,13],[17,13],[20,16.4],[23.4+w*.7+s,21.6],[21+w*.6+s,23.6],[13,23.4]],[[12,13],[17.4,13],[23,14.6+w],[30.4,17-w],[30,22],[16,22.6]],k).map(([x,y])=>[x,y>20?y+un:y]);
    N.v(Q.map(([x,y],i)=>i>2?[x+.5,y+1.4]:[x,y]),f.U,{h:.52,tx:hfRock()});N.v(Q,f.T,{rand:1,h:.46,tx:hfRock()});hfZug(N,Q.slice(3),f.Z[4]);
    for(const[a,b]of[[[21.6+k*2,14.6+w*.3],.58],[[20.4+k*2.4+w*.4,19.4-k],.5]])N.s([[17,13.6,.8],[(17+a[0])/2+.6,(13.6+a[1])/2-.4,1.5],[...a,.6]],f.unter==='#2b49b8'?f.U:f.T,{rand:1,h:b})},
  leib(M,{w,q,kneel,ph},ar){const N=M.neu,f=kpFarben(ar),{T,Z,U,leder}=f,Me=leder?f.Me:heRamp(f.metall,'#141032','#ffffff'),k=kneel?0:q,s=ph==null?0:Math.sin(ph)*.6*(1-k),o=k*2.6,un=kneel?20.2:21,tx=ar.t==='kette'?HE_KETTE:ar.t==='schuppe'||ar.k==='drache'?HE_SCHUPPE:null,R=21.4+o+w*.6+s,L=3.8+k*1.2+s;
    // Unterrock mit Rüschen, darüber der Rock, vorn geteilt
    N.v([[9,13],[16,13],[19.4+o*.5,17],[R,un],[L,un+.4],[5.8,17]],U,{h:.74,tx:hfRock()});for(let x=Math.ceil(L);x<R;x++){const t=(x-L)/(R-L),y=un-.6+Math.sin(t*Math.PI)*1.3;N.p(x,y,U[x%3?6:4],1,2);N.p(x,y+(x%3?2:1),U[x%3===1?5:2])}
    N.v([[11.4,13],[16.6,13],[20+o*.5,17],[R+.4,un-2],[17+o*.6+s,un-.6],[12.6+k*.6+s,un-2.4],[11.2,17]],T,{rand:1,h:.66,tx:hfRock()});
    N.v([[9,13],[11,13],[9.8,17.4],[8+s,un-3.4],[L-.3,un-2],[5.6,17]],T,{rand:1,h:.74,tx:hfRock()});
    const a=[[12.6+k*.6+s,un-3],[17+o*.6+s,un-1.4],[R,un-2.8]],b=[[L,un-2.8],[8+s,un-4.2]];hfZug(N,a,Z[4]);hfZug(N,b,Z[5]);hfZug(N,a.map(([x,y])=>[x,y-2]),T[1]);hfZug(N,[[11.4,15],[11.2,17],[12.4+s,un-4]],Z[3]);hfZug(N,[[10.6,14],[9.8,17.4],[8.2+s,un-4.4]],Z[5]);
    // Mieder: schmale Taille, Brustplatte mit Goldkante
    N.v([[8.4,1.8],[16,1.6],[17.2,5],[15.2,10],[16.2,14],[8.8,14],[9.4,10],[7.2,5.4]],T,{h:.56});
    N.v([[7.8,4],[11.2,3],[16,3.6],[16.4,7],[14.8,10],[15.4,13],[11.4,15.8],[8.8,13],[9.4,10],[7.4,7]],Me,{rand:1,h:.6,glatt:!leder&&!tx,tx});
    N.k(9.6,6.4,2.4,2.3,Me,{h:.7,tx});N.k(13.9,6.5,2.8,2.5,Me,{h:.6,tx});N.s([[7.6,8.4,.5],[9.8,9.2,.5],[11.6,8.2,.5],[14,9.4,.5],[16,8.2,.5]],Me[1]);
    if(!leder){N.p(8,5,'#ffffff',2,1);N.p(13,5,'#ffffff',2,1);N.ln(11.4,8.6,11.4,14.6,Me[1]);N.ln(10.4,9.4,10.4,14,Me[6]);N.ln(14,10,14.4,13,Me[2])}
    hfZug(N,[[7.6,4.2],[11.4,5.4],[16,3.6]],Z[5]);hfZug(N,[[8,5],[11.4,6.2],[15.6,4.6]],Z[2]);
    if(leder){for(let y=8;y<14;y+=2){N.p(10,y,U[6]);N.p(11,y+1,U[5]);N.p(12,y,U[6])}}
    if(ar.studs)for(const[x,y]of[[9,11],[14,11],[14,13],[9,13]])N.p(x,y,'#f4f4fa');
    // Hüftplatten in zwei Lagen und Gürtel
    for(const[i,y]of[[1,15.6],[0,13.6]])for(const[x,b,h]of[[13.8,3.6,.62],[6.4,2.8,.74]]){N.v([[x-(x<9?i*.4:0),y],[x+b+(x>9?i*.5:0),y-.2],[x+b+(x>9?1+i*.5:.2),y+2.2],[x+b*.5,y+3.4],[x-.6-(x<9?i*.4:0),y+2.2]],Me,{rand:1,h,tx});N.ln(x-.2,y+2.2,x+b*.5,y+3,Z[4]);N.ln(x+b*.5,y+3,x+b+.6,y+2,Z[3])}
    N.s([[8.4,12.8,.9],[12,14,1],[16.4,12.8,.9]],Z,{rand:1,h:.62});
    if(ar.gold){N.k(11.4,7,1.9,1.9,Z,{rand:1,h:.68});N.p(11,6,'#ffffff')}else{N.k(11.6,13.8,1.5,1.5,Z,{rand:1,h:.68});N.p(11,13,ar.glow||gbMix(f.tuch,'#ffffff',.4),2,1);N.p(11,14,f.tuch)}},
  kragen(M,c,ar){const N=M.neu,f=kpFarben(ar);N.v([[9,.6],[14.4,0],[15,2.6],[9.4,3.2]],f.leder?f.T:f.Me,{rand:1,h:.68});N.ln(9.4,.6,14.2,.2,f.Z[5]);N.ln(9.8,3,14.4,2.6,f.Z[3]);if(f.leder)kaPelz(M,heRamp('#8a5a3a','#1e0810','#f0c8a0'),[[14,13.6,17.4,13],[13.4,14,17,15.4],[10,14,7.4,14.6]],.6)},
  // Puffärmel, darüber zwei kleine Platten
  schulter(M,c,ar){const N=M.neu,f=kpFarben(ar),Me=f.leder?f.Me:heRamp(f.metall,'#141032','#ffffff'),tx=ar.k==='drache'?HE_SCHUPPE:null;
    N.k(14.2,6.6,3.1,2.9,f.T,{rand:1,h:.64,tx:x=>x%2?-.12:.06});N.s([[11.6,9,.6],[14.2,9.8,.8],[16.8,8.8,.6]],f.U,{rand:1,h:.74});
    if(f.leder){N.k(14.2,4,3.2,2,Me,{rand:1,h:.66});N.s([[11.4,5,.5],[14.2,6,.6],[17,4.8,.5]],f.Z,{h:.62});return}
    N.k(14.4,5.4,3,1.9,Me,{rand:1,h:.58,tx});N.k(14.3,3.8,3.5,2.3,Me,{rand:1,h:.7,tx});N.s([[11.2,4.8,.5],[14.3,6,.6],[17.6,4.6,.5]],f.Z,{h:.66});N.p(12,2,'#ffffff',3,1);N.p(14,4,f.Z[5])}
};
// eigene Haar- und Rüstungsmaler während des feinen Malens; einmal angelegt, damit frisuren.js sie wiedererkennt
const HF_HAAR={};
function hfHaar(id){const alt=HELD.haar[id];let e=HF_HAAR[id];if(!e||e.alt!==alt){const n={...alt};if(id==='kael'){n.panzer=hfPanzer;n.hinten=()=>{};n.vorn=hfKaelHaar}if(id==='kaela')n.ruest=hfKleid;e=HF_HAAR[id]={alt,n}}return e.n}

/* ---------- Einbau ---------- */
const HF_HELD=new Set(['kael','kaela','lyra','brann','cassian','ivette','morla','sigrun','serana','hasel','levin','tarek']);
{const alt=HELD.kampf;HELD.kampf=function(o,P,...r){
  if(!o.fein||HF||!HF_HELD.has(o.pid))return alt.call(this,o,P,...r);
  const L=hfListe(),id=o.pid,HA=HELD.haar[id];HF={P:L,roh:0,o};
  // Ohne fließende Bewegung (Sparstufe, am Boden) gilt ein festes Bild der Haltung
  if(!o.bw){const p=r[0]==='ko'?'idle':r[0],t=p==='run'?60+(r[1]?125:0):300;o={...o,bw:{...bwStufe(bwZiel(p,t,t,o),!!(o.w&&o.w.t==='sense')),...(o.wa||{})}}}
  if(o.sch&&!o.bw.s)o={...o,bw:{...o.bw,s:KS_POSE.idle.s}};
  if(o.sch&&o.bw&&(r[0]==='idle'||r[0]==='run'||r[0]==='hurt'||r[0]==='guard'))o={...o,bw:{...o.bw,h:[o.bw.h[0]-2.4,o.bw.h[1]+.9]}};
  try{HELD.haar[id]=hfHaar(id);alt.call(this,o,L,...r)}finally{HF=null;HELD.haar[id]=HA}
  for(const e of L)P.push(e);const[u,v]=L.ho||[0,0];P.ho=[hfDX(u),hfDY(v)-12];return hfNach(P)}}
// Was spätere Maler noch auf die fertige Figur legen (Flügel, Schweif, Ohren, Klauen), rechnet ebenfalls um.
// Diese Maler geben ihre Punkte mit P.ho an; neben heißt: in eine eigene Liste, die später hinter die Figur kommt
function hfNach(P,neben){
  const[a,b]=P.ho||[0,0],L=neben?[]:P,q={u:a,v:b+12,roh:0};Object.defineProperty(L,'hfx',{value:q,enumerable:false,configurable:true});if(neben)return L;
  const um=e=>{if(q.roh||!Array.isArray(e))return e;const x=e[0]-a,y=e[1]-b,m=y+e[3]/2,s=hfS(m),X=Math.round(12+(x-12)*s),Y=Math.round(hfY(y)),n=[...e];n[0]=X+q.u;n[1]=Y+q.v;
      n[2]=e[2]<2?e[2]:Math.max(1,Math.round(12+(x+e[2]-12)*s)-X);n[3]=e[3]<2?e[3]:Math.max(1,Math.round(hfY(y+e[3]))-Y);return n},
    druck=Array.prototype.push,vorn=Array.prototype.unshift;
  Object.defineProperty(P,'push',{configurable:true,value:(...l)=>{for(const e of l)druck.call(P,um(e));return P.length}});return P}
// Beim Knien hängen Mantel, Schweif und Flügel sonst in den Boden; nur Waffen dürfen tiefer reichen
{const alt=hdMake;hdMake=function(o){const P=alt(o);if(!o.fein||!P.hfx)return P;let n=0;for(const e of P)if(e.hf||e[1]<=32)P[n++]=e;P.length=n;return P}}
// Nox: als Wolf deutlich größer, als Werwolf überragt er die anderen wie bisher
{const alt=HELD.wolf;HELD.wolf=function(o,A,P,pose,fr,sw){if(!o.fein||HF)return alt(o,A,P,pose,fr,sw);
  const L=[];HF={P:L,roh:0,o,wolf:o.werwolf?1.2:1.28};try{alt(o,A,L,pose,fr,sw)}finally{HF=null}for(const e of L)P.push(e);return P}}
// Nur die Gruppe im Kampf ist fein gemalt; Gegner und Leute auf der Karte behalten ihr Maß
const hfFein=lk=>lk&&(HF_HELD.has(lk.pid)||lk.pid==='wolf')?{...lk,fein:1}:lk;
{const alt=bwHeld;bwHeld=function(m,lk){return alt(m,hfFein(lk))}}
