// Sunseal · Geister früherer Helden: fein gemalte Statuen und Geister mit erwachsenen Körpern
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach geistgegner.js, vor geister.js).
/* Jede Figur wird aus Körperformen aufgebaut (Kugeln, Glieder, Tuch mit Falten). Jeder Punkt merkt sich, wohin seine Fläche zeigt,
   und bekommt daraus Licht und Schatten. So entstehen aus demselben Modell die Statue aus Marmor, der Geist und der Mensch von früher.
   Maße: Füße bei y=0, Scheitel etwa bei y=-62, Blick nach rechts. */

/* ---------- Maler ---------- */
function ehbMaler(w,h,ox,oy,k=1,sp=0){
  const N=w*h,mat=new Uint8Array(N),NX=new Float32Array(N),NY=new Float32Array(N),off=new Float32Array(N),grp=new Uint16Array(N),MN=[null],MI={};
  let G=0,T=null;const mi=m=>MI[m]||(MI[m]=MN.push(m)-1);
  // T: eigener Maßstab um einen Punkt (für den größeren Kopf der kleinen Figuren) und Verschiebung
  const X=(x,y)=>{if(T){x=T.x+(x-T.x)*T.s+T.dx;y=T.y+(y-T.y)*T.s+T.dy}return[ox+(sp?-x:x)*k,oy+y*k]},S=r=>r*k*(T?T.s:1);
  const setz=(x,y,m,nx,ny,o)=>{if(x<0||y<0||x>=w||y>=h)return;const i=y*w+x;mat[i]=m;NX[i]=nx;NY[i]=ny;off[i]=o;grp[i]=G};
  const neu=o=>{if(!(o&&o.mit))G++};
  const D={w,h,klein:k<.8,
    kopf(t){T=t},
    ball(x,y,rx,ry,m,o={}){neu(o);const[cx,cy]=X(x,y),a=S(rx),b=S(ry),r=(sp?-1:1)*(o.r||0),c=Math.cos(r),s=Math.sin(r),R=Math.max(a,b)+1,M=mi(m);
      for(let j=Math.floor(cy-R);j<=cy+R;j++)for(let i=Math.floor(cx-R);i<=cx+R;i++){const px=i+.5-cx,py=j+.5-cy,u=(px*c+py*s)/a,v=(-px*s+py*c)/b;if(u*u+v*v>1)continue;{const n=u*s+v*c;setz(i,j,M,u*c-v*s,n>0&&o.fl?n*o.fl:n,o.o||0)}}},
    glied(P,m,o={}){neu(o);const Q=P.map(([x,y,r])=>[...X(x,y),Math.max(.55,S(r))]),M=mi(m);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y,r]of Q){x0=Math.min(x0,x-r);y0=Math.min(y0,y-r);x1=Math.max(x1,x+r);y1=Math.max(y1,y+r)}
      for(let j=Math.floor(y0);j<=y1;j++)for(let i=Math.floor(x0);i<=x1;i++){const px=i+.5,py=j+.5;let be=1e9,nx=0,ny=0;
        for(let q=0;q<Q.length-1;q++){const A=Q[q],B=Q[q+1],dx=B[0]-A[0],dy=B[1]-A[1],l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((px-A[0])*dx+(py-A[1])*dy)/l)),r=A[2]+(B[2]-A[2])*t,ex=px-A[0]-dx*t,ey=py-A[1]-dy*t,d=Math.hypot(ex,ey)/r;if(d<be){be=d;nx=ex/r;ny=ey/r}}
        if(be<=1)setz(i,j,M,nx,ny,o.o||0)}},
    // Tuch zwischen zwei Rändern [x,y] von oben nach unten; n Falten
    tuch(L,R,m,o={}){neu(o);const A=L.map(p=>X(...p)),B=R.map(p=>X(...p)),M=mi(m),n=o.n||3,am=o.amp==null?.55:o.amp;
      const bei=(P,y)=>{if(y<=P[0][1])return P[0][0];for(let i=0;i<P.length-1;i++)if(y<=P[i+1][1]){const t=(y-P[i][1])/(P[i+1][1]-P[i][1]||1),e=o.eck?t:t*t*(3-2*t);return P[i][0]+(P[i+1][0]-P[i][0])*e}return P[P.length-1][0]};
      const ya=Math.min(A[0][1],B[0][1]),yb=Math.max(A[A.length-1][1],B[B.length-1][1]);
      for(let j=Math.floor(ya);j<=yb;j++){const y=j+.5;let a=bei(A,y),b=bei(B,y);if(a>b)[a,b]=[b,a];const v=(y-ya)/(yb-ya);
        for(let i=Math.floor(a+.5);i<b-.4;i++){let u=(i+.5-a)/(b-a);const f=Math.sin((sp?1-u:u)*n*6.283+(o.ph||0)+v*(o.dreh||0));
          // unten Zipfel im Takt der Falten
          if(o.saum&&y>yb-S(o.saum)*(.5-.5*f))continue;
          setz(i,j,M,Math.max(-.95,Math.min(.95,(u*2-1)*(o.rund==null?.6:o.rund)+f*am*Math.min(1,.25+v*1.3)*(sp?-1:1))),.05,(o.o||0)-(f<-.6?.5:0))}}},
    v(P,m,o={}){neu(o);const Q=P.map(p=>X(...p)),M=mi(m),ys=Q.map(p=>p[1]);
      for(let j=Math.floor(Math.min(...ys));j<=Math.max(...ys);j++){const y=j+.5,c=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];if((a[1]<=y)!==(b[1]<=y))c.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]))}c.sort((a,b)=>a-b);
        for(let q=0;q+1<c.length;q+=2)for(let i=Math.ceil(c[q]-.5);i+.5<=c[q+1];i++)setz(i,j,M,(sp?-1:1)*(o.nx||0),o.ny||0,o.o||0)}},
    // einzelne Punkte: Farbe m im Ton t (0 dunkel bis 7 hell), oder nur heller und dunkler
    p(x,y,m,t,b=1,hh=1){const[a,c]=X(x,y),M=mi(m);for(let j=0;j<hh;j++)for(let i=0;i<b;i++){const q=Math.floor(a)+(sp?-i:i),r=Math.floor(c)+j;if(q<0||r<0||q>=w||r>=h)continue;const z=r*w+q;mat[z]=M;NX[z]=9;off[z]=t;grp[z]=G}},
    d(x,y,t,b=1,hh=1){const[a,c]=X(x,y);for(let j=0;j<hh;j++)for(let i=0;i<b;i++){const q=Math.floor(a)+(sp?-i:i),r=Math.floor(c)+j;if(q>=0&&r>=0&&q<w&&r<h)off[r*w+q]+=t}},
    ln(x0,y0,x1,y1,m,t){const[a,b]=X(x0,y0),[c,e]=X(x1,y1),n=Math.ceil(Math.max(Math.abs(c-a),Math.abs(e-b)))||1,M=m&&mi(m);for(let i=0;i<=n;i++){const q=Math.floor(a+(c-a)*i/n),r=Math.floor(b+(e-b)*i/n);if(q<0||r<0||q>=w||r>=h)continue;const z=r*w+q;if(M){mat[z]=M;NX[z]=9;off[z]=t;grp[z]=G}else if(mat[z])off[z]+=t}},
    // kleines Muster aus Tönen, Mitte bei x,y
    stempel(x,y,Z,m){const[a,c]=X(x,y),M=mi(m),b=Z[0].length>>1;G++;Z.forEach((r,j)=>{for(let i=0;i<r.length;i++){if(r[i]===' ')continue;const q=Math.floor(a)-b+i,l=Math.floor(c)-(Z.length>>1)+j;if(q<0||l<0||q>=w||l>=h)continue;const z=l*w+q;mat[z]=M;NX[z]=9;off[z]=+r[i];grp[z]=G}})},
    // Farbe je Punkt; F[material]=acht Töne
    farben(F,li){const C=Array(N).fill(null),l=Math.hypot(...li),[a,b,c]=li.map(v=>v/l);
      for(let j=0;j<h;j++)for(let i=0;i<w;i++){const z=j*w+i;if(!mat[z])continue;let t;const R=F[MN[mat[z]]]||F.stoff;
        if(NX[z]===9)t=off[z];else{const nx=NX[z],ny=NY[z],nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny)),d=nx*a+ny*b+nz*c;t=1.1+6.2*Math.max(0,d)+off[z];
          for(const q of[z-1,z+1,z-w,z+w])if(q>=0&&q<N&&mat[q]&&grp[q]>grp[z]){t-=k<.8?1.3:1.9;break}}
        C[z]=R[Math.max(0,Math.min(7,Math.round(t)))]}
      return C}};
  return D}
const ehbTon=(c,n='#120e2a',l='#fff4d8')=>[gbMix(c,n,.82),gbMix(c,n,.64),gbMix(c,n,.44),gbMix(c,n,.22),c,gbMix(c,l,.24),gbMix(c,l,.5),gbMix(c,l,.8)];

/* ---------- Farben ---------- */
const EHB_MENSCH={
  alrun:{haut:'#eebc9a',haar:'#8a5430',stoff:'#8a4a34',stoff2:'#e8d0a0',mantel:'#5a4a3a',saum:'#d8a040',stahl:'#a89a80',leder:'#6a4426'},
  walram:{haut:'#d8a88a',haar:'#9a8a78',stoff:'#d8ccb4',stoff2:'#ece4d0',mantel:'#d8d0c0',saum:'#d8a838',stahl:'#a8a8b0',leder:'#5a4030'},
  isolde:{haut:'#f2c6a6',haar:'#b8482c',stoff:'#8a2a34',stoff2:'#c0444a',mantel:'#6a2430',saum:'#e0a838',stahl:'#aeb0ba',leder:'#5a4030'},
  rainald:{haut:'#eebe98',haar:'#c8923c',stoff:'#5a6a48',stoff2:'#d8c890',mantel:'#8a8a8e',saum:'#c0b080',stahl:'#a8a8b0',leder:'#6a4426'}};
const EHB_F={};
function ehbFarben(id,art){return EHB_F[id+art]||(EHB_F[id+art]=(()=>{const F={};
  if(art==='stein'){// Marmor: kühle Schatten, warmes Licht; das Siegel ist vergoldet
    const S=c=>['#2b2740','#4a4662','#6c6884','#908ca4','#b2aebe','#d2ced6','#ece8e6','#fffaf0'].map(x=>c?gbMix(x,c,.22):x);
    Object.assign(F,{haut:S(),haar:S('#ffffff'),stoff:S('#8a86a8'),stoff2:S(),mantel:S('#6e6a90'),saum:S('#ffffff'),stahl:S(),klinge:S('#ffffff'),leder:S('#5a5678'),holz:S('#6e6a90'),auge:S('#5a5678')});
    F.gold=ehbTon('#e0a830','#3a1c10');F.licht=F.gold;return F}
  if(art==='geist'){// kaltes Licht: helle Kanten, tiefe blaue Schatten
    const S=c=>ehbTon(c,'#0c1e58','#f8fdff');Object.assign(F,{haut:S('#b4d0f2'),haar:S('#cfe2fa'),stoff:S('#7ea2da'),stoff2:S('#b8d2f4'),mantel:S('#5c82c4'),saum:S('#d8ebff'),stahl:S('#9cbce8'),klinge:S('#dcefff'),leder:S('#5a78b4'),holz:S('#6a88c0'),auge:S('#e8faff')});
    F.gold=ehbTon('#ffd460','#7a4a20');F.licht=ehbTon('#ffe9a0','#a87830','#ffffff');return F}
  const M=EHB_MENSCH[id];for(const k in M)F[k]=ehbTon(M[k]);F.klinge=ehbTon('#ccd4e0');F.holz=ehbTon('#7a5636');F.gold=ehbTon('#e8b038','#4a2410');F.licht=ehbTon('#ffe08a','#a86a20');F.auge=ehbTon('#4a7a5a');return F})())}

/* ---------- Körperteile ---------- */
const EHB_L=(a,b,k)=>a+(b-a)*k;
// Bein mit Stiefel; platte: Beinschienen mit Kniebuckel
function ehbBein(D,h,k,f,m,o={}){const fu=o.fuss||1;D.glied([[...h,3.5],[...k,2.7]],m,{o:o.o});D.glied([[...k,2.7],[k[0]*.4+f[0]*.6-.3,k[1]*.45+f[1]*.55,2.6],[f[0],f[1]-3,1.9]],o.schuh||m,{o:o.o});
  D.glied([[f[0]-.6,f[1]-2,2.1],[f[0]+3.6*fu,f[1]-1.2,1.35]],o.schuh||m,{o:o.o});if(o.platte){D.ball(k[0]+.3,k[1],2.7,2.5,m,{o:(o.o||0)+.4});D.ln(f[0]-2,f[1]-5,f[0]+2,f[1]-5,'saum',o.o?3:5)}else D.ln(k[0]-2.4,k[1]+3,k[0]+2.6,k[1]+3,null,-1.6)}
function ehbArm(D,s,e,h,m,o={}){D.glied([[...s,o.dick||2.7],[...e,(o.dick||2.7)*.86]],m,{o:o.o});D.glied([[...e,2.35],[...h,1.8]],o.unten||m,{o:o.o});if(o.platte)D.ball(...e,2.2,2.1,'stahl',{o:(o.o||0)+.5});if(o.stulpe){const x=EHB_L(e[0],h[0],.55),y=EHB_L(e[1],h[1],.55);D.glied([[x,y,2.7],[h[0],h[1],2]],o.stulpe,{o:o.o})}D.ball(...h,2,1.9,o.hand||'haut',{o:o.o})}
function ehbSchulter(D,x,y,r,o={}){D.ball(x,y+1.2,r*.92,r*.9,'stahl',{o:(o.o||0)-.7});D.ball(x,y,r,r*.82,'stahl',{o:o.o});D.ball(x,y-.6,r*.5,r*.4,'stahl',{o:(o.o||0)+.8,mit:1});}
// Brustpanzer mit Taille
function ehbBrust(D,m,fem){D.glied([[0,-43,fem?5.7:6.7],[.2,-37,fem?4.4:5.4],[0,-32,fem?4.9:5.2]],m);if(fem){D.ball(-1.9,-42,3,2.7,m,{o:.3});D.ball(3.3,-42,2.7,2.7,m,{o:.3})}else{D.ball(-2.4,-43.2,4.2,3.6,m,{o:.2});D.ball(3.6,-43.2,3.5,3.5,m,{o:.2})}
  D.ln(1,-40,1,-33,null,-1.2);D.ln(-3.6,-38,-1,-36.6,null,-1);D.ln(3,-36.6,5,-38,null,-1)}
// Das Siegel: eine kleine goldene Sonne, Punkt für Punkt
const EHB_SONNE=['   5   ',' 4 6 4 ','  677  ','5677753','  665  ',' 3 5 3 ','   3   '],EHB_SONNE_K=[' 6 ','676',' 4 '];
const ehbSiegel=(D,x=.9,y=-42.4)=>D.stempel(x,y,D.klein?EHB_SONNE_K:EHB_SONNE,'gold');
// Gesicht im Dreiviertelprofil. w: Ausdruck (ernst, sanft, streng), zu: geschlossene Augen, auf: Mund offen
function ehbKopf(D,o={}){const f=o.fem;D.glied([[-.6,-51,2.4],[-.8,-46.5,2.6]],'haut',{o:-1.4});
  D.ball(.2,-55.8,5.1,5.9,'haut',{o:.3});D.glied([[1.2,-53,f?3.7:4.1],[2.4,-50.6,f?1.7:2.5]],'haut',{mit:1,o:.3});
  D.d(-3,-52.6,-1,4,1);D.d(-2,-51.6,-1,3,1);
  // auf der Karte ist das Gesicht nur wenige Punkte groß: Augen und Wangen genügen
  if(D.klein){const l=o.leer;for(const[x,b]of[[-2.4,2],[2.6,1]]){D.p(x,-55.4,o.zu?'haut':'leder',0,b);if(!o.zu)D.p(x,-54.3,l?'klinge':'auge',l?7:1,b)}if(!o.bart)D.p(.8,-51,'haut',2,2);return}
  // Brauen, Augen, Nase, Mund
  const b=o.leer?3:1;D.p(-2.4,-56.4,'haar',b,3);D.p(2.6,-56.4,'haar',b,2);if(o.streng){D.p(.6,-55.6,'haar',b);D.p(2.2,-55.6,'haar',b)}
  if(o.zu){D.p(-2,-54.2,'haut',0,3);D.p(2.6,-54.2,'haut',0,2)}else{D.p(-2,-55.2,'leder',0,3);D.p(2.6,-55.2,'leder',0,2);D.p(-2,-54.2,'auge',7);D.p(-1,-54.2,'auge',o.leer?7:1);D.p(0,-54.2,'auge',o.leer?6:7);D.p(2.6,-54.2,'auge',o.leer?7:1);D.p(3.6,-54.2,'auge',7);D.p(-1.6,-53.2,'haut',3,2)}
  D.p(1.6,-54,'haut',6);D.p(1.8,-53,'haut',7);D.p(1.4,-52,'haut',2,2);
  if(o.auf)D.p(.4,-50.8,'haut',0,3,2);else{D.p(.2,-50.6,'haut',f?2:1,3);D.p(.8,-49.6,'haut',f?6:5,2)}}
const ehbStr=(D,P,o)=>D.glied(P,'haar',o);

/* ---------- Haare ---------- */
const EHB_HAAR={
  alrun:{hinten(D,w=0){ehbStr(D,[[-1,-58,6],[-3-w*.4,-50,5.6],[-4-w,-42,4.4],[-4.6-w*1.6,-35,1.6]],{o:-1.2})},
    vorn(D,w=0){D.ball(-.8,-60.2,5.6,3,'haar',{fl:.4,o:.3});ehbStr(D,[[1.6,-61.4,1.6],[-2.6,-59.6,2.6],[-5,-55.6,2.1],[-5.2-w*.3,-49,2.3],[-4.4-w*.6,-43,1.9],[-5-w,-37.5,.7]],{o:.3});ehbStr(D,[[1.4,-61.4,1.5],[4.4,-60,1.7],[5.6,-56,1.2],[5.8,-50,1.5],[5-w*.3,-46,1.2],[5.4-w*.6,-42.5,.6]],{o:.3});
      D.ln(-3.6,-59.6,-5.6,-54,null,-1.5);D.ln(-5.4,-53,-5-w*.5,-42,null,-1.6);D.ln(5.6,-53,5.2-w*.3,-47,null,-1.5);D.ln(-4.6,-58.2,-6.4,-52,null,1.2)}},
  walram:{hinten(D){ehbStr(D,[[-2,-58,4.8],[-3.6,-53,3.4],[-3.8,-49.4,1.8]],{o:-1})},
    vorn(D){D.ball(-.9,-60,5.5,2.9,'haar',{fl:.4,o:.2});ehbStr(D,[[-3.4,-59,2.4],[-5,-56.4,1.6],[-5,-53,1]],{o:.1});for(const[a,b]of[[3.6,0],[1.4,-.6],[-1,-.8],[-3,-.2]])D.ln(a,-59.8+b,a-3.4,-60.8-b*.2,null,-1.7);D.ln(2.6,-61.6,-1.6,-62.2,null,1);D.p(-3.6,-54.6,'haut',4,1,2);D.p(-3.6,-55.4,'haut',2);
      // Bart
      ehbStr(D,[[1.6,-49,1.7],[2.2,-47,1.1],[2.4,-45.4,.6]],{});D.p(-.6,-51.4,'haar',5,5);D.p(-1.2,-50.4,'haar',3);D.p(4,-50.4,'haar',3);D.p(.4,-50.4,'haut',1,3)}},
  isolde:{hinten(D){D.ball(-1.4,-56.6,6,6,'haar',{o:-1})},
    vorn(D,w=0){D.ball(-.8,-60.2,5.6,3.1,'haar',{fl:.4,o:.3});ehbStr(D,[[1.6,-61.2,1.4],[-3,-59.4,2.4],[-5.2,-55,1.7],[-5.2,-51,1.1]],{o:.2});ehbStr(D,[[1.4,-61.2,1.4],[4.4,-59.8,1.5],[5.7,-56,1]],{o:.2});for(const a of[-1.6,.6,2.8])ehbStr(D,[[a+.4,-60.6,1],[a,-58.4,.6]],{o:.3});
      // zwei Zöpfe über die Schultern
      for(const[x,n,s]of[[-5,6,1],[5.4,4,.86]])for(let i=0;i<n;i++)D.ball(x+(i%2?.55:-.55)*s-w*i*.14+(x>0?-i*.12:i*.14),-50+i*2.4,1.75*s-(i>n-2?.4:0),1.7,'haar',{o:i%2?.2:-.3});
      for(const[x,y]of[[-4.4-w,-35.8],[5-w*.7,-40.8]]){D.p(x-1,y,'saum',5,3);D.p(x-.4,y+1,'haar',3,2,2)}
      // Stirnreif
      D.ln(-5,-57.6,5,-58.4,'saum',6);D.p(2,-59,'gold',7,1,2)}},
  rainald:{hinten(D,w=0){for(const[a,b,r]of[[-7.4,-52,1],[-6.6,-48.6,1],[-3.4,-47.4,1]])ehbStr(D,[[-1.4,-57,4.6],[(a-1.4)/2-.6,-53,3.2],[a-w*.5,b,r*.6]],{o:-1})},
    vorn(D){D.ball(-.6,-59.8,5.7,3.2,'haar',{fl:.4,o:.3});for(const[x,y,a,b,r]of[[-2,-61,-6.6,-63,2],[.4,-61.6,-1.6,-65,2],[2.4,-61,4.6,-64,1.8],[3.8,-60,7,-60.6,1.5],[-4,-59,-8.4,-58.6,2],[-4.8,-56.6,-8,-53.6,1.8],[-4.8,-54.6,-6.6,-49.6,1.5],[4.6,-59,6.4,-54.6,1.2]])ehbStr(D,[[x,y,r],[a,b,.55]],{o:.2});
      for(const[x,y,a,b]of[[-2.2,-60.6,-3.8,-56.4],[.6,-61,-.8,-57.6],[2.8,-60.8,3.6,-57.4]])ehbStr(D,[[x,y,1.5],[a,b,.6]],{o:.4});D.ln(-3,-61,-6,-62.6,null,1);D.ln(-1,-62,-2,-64.6,null,1)}},
  // Kael: volles Haar, nach hinten gestrichen
  kael:{hinten(D){for(const[a,b,r]of[[-9,-54,1.6],[-8.4,-50.4,1.6],[-5.4,-48,1.3]])ehbStr(D,[[-1.4,-58,4.6],[(a-1.4)/2-.8,-54.6,3.2],[a,b,r*.5]],{o:-.9})},
    vorn(D){D.ball(-.8,-60.2,5.7,3.2,'haar',{fl:.4,o:.3});for(const[x,y,c,d,a,b,r]of[[2.6,-60.8,-1,-65,-6.6,-64.6,2],[3.6,-60.4,1.6,-64.4,-3,-66.2,1.8],[1,-61,-4.4,-63,-9.6,-61,2.1],[-2,-59.6,-6,-59.6,-10,-56.8,1.9],[-3.6,-57.6,-6.4,-56,-8,-52.6,1.5]])ehbStr(D,[[x,y,r],[c,d,r*.9],[a,b,.55]],{o:.2});
      ehbStr(D,[[2,-61.4,1.5],[4.6,-60.6,1.5],[6.2,-57.4,.6]],{o:.4});ehbStr(D,[[.8,-61.2,1.4],[1.6,-59.2,1.1],[3.2,-57.4,.5]],{o:.3});ehbStr(D,[[-3.6,-58.6,1.3],[-4.4,-55,.6]],{o:.1});D.ln(-2,-62.6,-7,-62.6,null,1);D.ln(1,-63.4,-2.4,-64.8,null,1)}},
  // Kaela: langes glattes Haar mit Flechtkranz
  kaela:{hinten(D){ehbStr(D,[[-1,-58,5.8],[-3.6,-50,5],[-5.6,-40,4.2],[-8,-30,2.6],[-9.4,-24,.8]],{o:-.9});D.ln(-4,-52,-7.6,-31,null,-1.5);D.ln(-6,-50,-9,-33,null,1.2)},
    vorn(D){D.ball(-.8,-60,5.6,3.1,'haar',{fl:.4,o:.3});ehbStr(D,[[1.8,-61.2,1.4],[-2.8,-59.6,2.3],[-5,-55.4,1.6],[-5.2,-49,1.4],[-4.8,-44,.6]],{o:.2});ehbStr(D,[[1.6,-61.2,1.4],[4.6,-59.8,1.5],[5.6,-55.6,1.1],[5.6,-49.6,1],[5.2,-46,.5]],{o:.2});for(const a of[-2,0,2.2])ehbStr(D,[[a+.6,-60.6,1.1],[a,-58,.6]],{o:.3});
      for(let i=0;i<6;i++)D.ball(-5+i*1.9,-60.6-Math.sin(i/5*3.14)*2.4,1.25,1.15,'haar',{o:i%2?.6:0})}}};

/* ---------- Schwert, Laterne, Banner ----------
   Griff in der Hand, w: Winkel in Grad (0 = nach rechts, -90 = nach oben) */
function ehbSchwert(D,h,w,l=30,b=2.1,o={}){const a=w*Math.PI/180,c=Math.cos(a),s=Math.sin(a),P=(u,v)=>[h[0]+c*u-s*v,h[1]+s*u+c*v],g=o.griff||3.4;
  D.glied([[...P(-g-1.6,0),.9],[...P(g*.7,0),.9]],'leder');D.ball(...P(-g-2,0),1.5,1.5,'gold');
  const hell=c>0?1:-1;D.v([P(g+1,-b),P(l-b*2,-b*.86),P(l,0),P(g+1,0)],'klinge',{o:hell>0?1.2:-1.2});D.v([P(g+1,b),P(l-b*2,b*.86),P(l,0),P(g+1,0)],'klinge',{o:hell>0?-1.2:1.2,mit:1});D.ln(...P(g+2,0),...P(l*.72,0),null,-1.3);
  D.glied([[...P(g+.6,-b*2.1),1],[...P(g,0),1.25],[...P(g+.6,b*2.1),1]],'gold')}
function ehbLaterne(D,x,y){D.ln(x,y,x,y+2,'stahl',3);D.v([[x-2.8,y+3.6],[x,y+1],[x+3,y+3.6]],'stahl',{o:.6});D.v([[x-2.4,y+3.6],[x+2.6,y+3.6],[x+2.6,y+9.4],[x-2.4,y+9.4]],'licht',{o:1.4});D.p(x-1,y+5,'licht',7,2,3);D.ln(x-2.6,y+3.6,x-2.6,y+9,'stahl',3);D.ln(x+2.4,y+3.6,x+2.4,y+9,'stahl',2);D.ln(x-3,y+9.6,x+3,y+9.6,'stahl',4);D.ln(x-2,y+10.4,x+2,y+10.4,'stahl',1)}

/* ---------- Die vier ----------
   J: Haltung mit Gelenken, z: {w: Wehen des Mantels, a: Atem, statue, zu, auf} */
const EHB={
  alrun(D,J,z){const w=z.w,a=z.a;
    D.tuch([[-7,-48],[-9-w*.4,-30],[-11-w,-1]],[[6,-48],[8,-30],[10-w*.3,-1]],'mantel',{n:4,o:-1.5,saum:z.statue?0:3,ph:.8});
    EHB_HAAR.alrun.hinten(D,w);
    // langes Gewand bis zum Boden
    D.glied([[3,-1.6,1.9],[6,-1.1,1.2]],'leder');D.tuch([[-4.6,-34],[-6,-22],[-8-w*.3,-.4]],[[4.8,-34],[6,-22],[8-w*.2,-.4]],'stoff',{n:3.5,ph:.4,dreh:.8,amp:.6});
    D.tuch([[-.6,-33],[-1,-18],[-1.6-w*.2,-2]],[[3.4,-33],[3.8,-18],[4.4-w*.2,-2]],'stoff2',{n:1,amp:.3,rund:.4});for(const y of[-24,-15,-6])D.ln(-.6,y,3.4,y,null,-1.1);D.ln(-7.6,-2.6,7.4,-2.6,'saum',5);
    D.kopf({x:0,y:-46,s:1,dx:0,dy:a*.5});ehbBrust(D,'stoff',1);D.kopf(null);
    D.glied([[-4.6,-34,1.3],[0,-33,1.4],[4.8,-34,1.3]],'saum');D.glied([[1.6,-33,.9],[2.4,-26,.8],[2-w*.2,-21,.6]],'saum');
    // Schultertuch
    D.v([[-7.6,-45],[-5,-48.6],[5,-48.6],[7.4,-45],[4,-42.6],[.8,-40.8],[-3,-42.4]],'mantel',{ny:-.3,o:.3});D.ln(-7,-44.6,-3,-42.6,'saum',5);D.ln(-3,-42.6,.8,-41,'saum',5);D.ln(.8,-41,4,-42.8,'saum',5);D.ln(4,-42.8,7,-45,'saum',4);
    ehbSiegel(D,.9,-43.6);
    // Ärmel weit und fallend; die vordere Hand hebt die Laterne
    const arm=(s,e,h,o)=>{D.glied([[...s,2.7],[...e,3]],'stoff',{o});D.glied([[...e,2.8],[h[0]*.8+e[0]*.2,h[1]*.8+e[1]*.2,3.1]],'stoff',{o});D.v([[e[0]-1.6,e[1]+.6],[h[0]-.4,h[1]+1],[EHB_L(e[0],h[0],.35)-w*.3,Math.max(e[1],h[1])+5.6]],'stoff',{o:(o||0)-1.2});D.ball(...h,1.8,1.8,'haut',{o:.3})};
    arm([6,-46],J.e2,J.h2,-.4);if(!z.ohne)ehbLaterne(D,J.h2[0],J.h2[1]+1);D.ball(...J.h2,1.7,1.6,'haut',{o:.4});
    z.kopf(D);ehbKopf(D,{fem:1,...z});EHB_HAAR.alrun.vorn(D,w);D.kopf(null);
    arm([-6.4,-46],J.e1,J.h1,.2)},
  walram(D,J,z){const w=z.w,a=z.a;
    D.tuch([[-8,-48],[-11-w*.5,-28],[-13-w*1.4,-2]],[[4,-48],[5,-28],[7-w*.8,-2]],'mantel',{n:3.5,o:-1.3,saum:z.statue?0:4,ph:.4});
    EHB_HAAR.walram.hinten(D);
    ehbBein(D,[3,-29],J.k2,J.f2,'stahl',{platte:1,o:-.9});ehbBein(D,[-3,-29],J.k1,J.f1,'stahl',{platte:1});
    // Waffenrock
    D.kopf({x:0,y:-30,s:1,dx:J.dx||0,dy:J.dy||0});
    D.tuch([[-5.4,-34],[-6.2-w*.2,-19]],[[5.6,-34],[6.6-w*.4,-19]],'stoff',{n:2.5,amp:.5,ph:1});D.tuch([[-1.6,-34],[-2-w*.2,-15.6]],[[4,-34],[4.6-w*.3,-15.6]],'stoff2',{n:1,amp:.3});D.ln(-1.6-w*.2,-17,4-w*.3,-17,'saum',5);D.ln(-5.6,-20.4,-2.6,-20.4,'saum',4);
    ehbBrust(D,'stahl');D.glied([[-5.2,-33,1.4],[0,-32,1.5],[5.4,-33,1.4]],'leder');D.ball(1,-32,1.6,1.5,'gold');
    ehbSiegel(D);
    // Der Arm auf der abgewandten Seite
    ehbArm(D,[7,-45],J.e2,J.h2,'stahl',{platte:1,hand:'stahl',stulpe:'stahl',o:-.7});ehbSchulter(D,7.4,-46.4,3.9,{o:-.4});
    if(J.vor&&J.s!=null)ehbSchwert(D,J.h1,J.s,J.l||34,2.3,{griff:3.8});
    D.glied([[-5,-47.6,1.8],[0,-46.6,2],[5.6,-47.6,1.8]],'stahl',{o:.6});
    z.kopf(D,J);ehbKopf(D,{streng:1,bart:1,...z});EHB_HAAR.walram.vorn(D);D.kopf({x:0,y:-30,s:1,dx:J.dx||0,dy:J.dy||0});
    if(!J.vor&&J.s!=null)ehbSchwert(D,J.h1,J.s,J.l||34,2.3,{griff:3.8});
    ehbArm(D,[-7,-45],J.e1,J.h1,'stahl',{platte:1,hand:'stahl',stulpe:'stahl',o:.1});ehbSchulter(D,-7.4,-46.2,4.6,{o:.3});D.ln(-11,-44.4,-4,-44,'saum',5);if(J.beide)D.ball(...J.h2,2,1.9,'stahl');D.kopf(null)},
  isolde(D,J,z){const w=z.w;
    if(J.ban){const x=J.ban;D.glied([[x,-1,.95],[x,-77,.95]],'holz',{o:-.2});D.v([[x-1.8,-77],[x,-83],[x+1.9,-77]],'gold',{o:1});D.glied([[x-1,-75,.9],[x+15,-75,.9]],'holz');
      // Banner mit Sonne
      D.tuch([[x+1,-74],[x+1.5,-60],[x,-47]],[[x+15,-74],[x+14,-60],[x+15.6,-45]],'stoff2',{n:2,amp:.4,saum:4,ph:2});D.ball(x+8,-62,3,3,'saum');for(let i=0;i<8;i++){const q=i*.785;D.ln(x+8+Math.cos(q)*4.2,-62+Math.sin(q)*4.2,x+8+Math.cos(q)*5.6,-62+Math.sin(q)*5.6,'saum',6)}}
    D.tuch([[-6.6,-48],[-9-w*.5,-28],[-11-w*1.3,-3]],[[3,-48],[4,-28],[6-w*.8,-3]],'mantel',{n:3.5,o:-1.4,saum:z.statue?0:3});
    EHB_HAAR.isolde.hinten(D);
    ehbBein(D,[2.8,-29],J.k2,J.f2,'stahl',{platte:1,o:-.9});ehbBein(D,[-2.6,-29],J.k1,J.f1,'stahl',{platte:1});
    D.tuch([[-4.4,-34],[-7.4-w*.3,-16]],[[4.8,-34],[7-w*.4,-17]],'stoff',{n:3,amp:.6,ph:.6});D.ln(-7-w*.3,-17.4,6.6-w*.4,-18,'saum',5);
    D.v([[-5.4,-32.6],[-1.4,-32.6],[-2.6,-26.4],[-6.8,-27.6]],'stahl',{nx:-.4});D.v([[2,-32.6],[5.6,-32.6],[7,-27.6],[3.4,-26.4]],'stahl',{nx:.5});D.ln(-6.4,-28.4,-2.6,-27.4,'saum',4);D.ln(3.4,-27.4,6.6,-28.4,'saum',3);
    ehbBrust(D,'stahl',1);D.glied([[-4.4,-33.4,1.1],[0,-32.6,1.2],[4.8,-33.4,1.1]],'leder');D.ln(-3.6,-39.4,-1,-38.6,'saum',5);D.ln(-1,-38.6,4,-39.4,'saum',5);
    ehbSiegel(D,.9,-43);
    ehbArm(D,[6.2,-45.4],J.e2,J.h2,'stahl',{dick:2.3,hand:'stahl',stulpe:'stahl',o:-.6});ehbSchulter(D,6.6,-46.4,3.2,{o:-.3});
    D.glied([[-4,-47.4,1.4],[0,-46.6,1.6],[4.6,-47.4,1.4]],'stahl',{o:.6});
    z.kopf(D);ehbKopf(D,{fem:1,...z});EHB_HAAR.isolde.vorn(D,w);D.kopf(null);
    ehbArm(D,[-6.2,-45.2],J.e1,J.h1,'stahl',{dick:2.3,hand:'stahl',stulpe:'stahl',o:.1});ehbSchulter(D,-6.6,-46.2,3.7,{o:.3});D.ln(-9.6,-44.8,-4,-44.4,'saum',5)},
  rainald(D,J,z){const w=z.w;
    D.tuch([[-6,-47],[-12-w*.8,-30],[-17-w*1.8,-8]],[[3,-48],[2,-28],[3-w*1.2,-5]],'mantel',{n:3.5,o:-1.2,saum:z.statue?2:5,ph:.3});
    EHB_HAAR.rainald.hinten(D,w);
    if(J.fels){D.ball(8.4,-2.4,6,4.4,'leder',{o:.6});D.ball(4.6,-1.6,4,2.6,'leder',{o:-.2});D.d(6,-5,1.4,4)}
    ehbBein(D,[2.8,-29],J.k2,J.f2,'leder',{o:-.6});ehbBein(D,[-2.8,-29],J.k1,J.f1,'leder',{o:.3});
    if(J.s!=null&&J.hinten)ehbSchwert(D,J.h2,J.s,31,1.8);
    // Wams mit offenem Kragen, Schoß bis zum halben Schenkel
    D.tuch([[-4.8,-34],[-6.4-w*.2,-21.6]],[[5,-34],[6.6-w*.3,-21.6]],'stoff',{n:3,amp:.5});D.ln(-6-w*.2,-22.6,6-w*.3,-22.6,'saum',5);
    D.glied([[0,-43,6],[.2,-37,5],[0,-32,4.9]],'stoff');D.ln(1,-46,1.2,-34,'saum',5);for(const y of[-39.6,-36.8])D.p(0,y,'saum',6,3);D.ln(-4,-41,-3,-35,null,-1);D.ln(-5.2,-33,5.4,-33,'leder',2);D.ln(-5.2,-32,5.4,-32,'leder',4);D.p(.4,-33,'gold',6,2,2);
    ehbArm(D,[6.2,-45],J.e2,J.h2,'stoff',{dick:2.6,o:-.5,stulpe:'leder'});
    ehbSiegel(D,.9,-42.8);
    // Mantelkragen mit Schließe
    D.glied([[-6.8,-45.6,2.4],[-3,-47.4,2.4],[1,-46.4,1.9],[5.6,-47,2.1]],'mantel',{o:.5});D.ball(2.6,-46.4,1.4,1.3,'gold');
    z.kopf(D);ehbKopf(D,z);EHB_HAAR.rainald.vorn(D);D.kopf(null);
    if(J.s!=null&&!J.hinten)ehbSchwert(D,J.h1,J.s,31,1.8);
    ehbArm(D,[-6.4,-44.6],J.e1,J.h1,'stoff',{dick:2.7,o:.2,stulpe:'leder'});
    // die drei Bolzen mit dem weißen Ring
    if(z.bolzen&&D.klein)for(const[x,y]of[[-2,-39],[4,-35.6]]){D.ln(x,y,x+7,y-1.6,'leder',1);D.p(x+4,y-2,'klinge',7)}else if(z.bolzen)for(const[x,y]of[[-3,-40.4],[3.6,-38.4],[-.4,-34.6]]){D.ln(x,y+1,x+6,y,'leder',0);D.ln(x,y,x+6,y-1,'holz',6);D.p(x+3,y-1,'klinge',7,1,2);D.p(x+6,y-2.4,'leder',2,2);D.p(x+6,y,'leder',1,2)}},
  // Das Standbild unter dem Tuch: Kael mit Schwert und Schild, Kaela mit der Sense
  kael(D,J,z){D.tuch([[-8,-48],[-12,-28],[-14,-1]],[[4,-48],[6,-28],[9,-1]],'mantel',{n:4,o:-1.4,ph:.4});EHB_HAAR.kael.hinten(D);
    ehbSchwert(D,J.h1,J.s,35,2.2);
    ehbBein(D,[3,-29],J.k2,J.f2,'stahl',{platte:1,o:-.8});ehbBein(D,[-3,-29],J.k1,J.f1,'stahl',{platte:1});
    D.tuch([[-5.2,-34],[-6.6,-19]],[[5.4,-34],[7,-19]],'stoff',{n:3,amp:.55,ph:.8});D.ln(-6.2,-20.2,6.6,-20.2,'saum',5);
    ehbBrust(D,'stahl');D.glied([[-5,-33,1.4],[0,-32,1.5],[5.2,-33,1.4]],'leder');D.ball(1,-32,1.6,1.5,'gold');ehbSiegel(D);
    ehbSchulter(D,7.2,-46.4,3.9,{o:-.4});
    // Schild mit Sonne
    const sch=(k,m,o)=>D.v([[-6.6,-7],[0,-9],[6.6,-7],[6.2,2],[3.4,8],[0,11],[-3.4,8],[-6.2,2]].map(([a,b])=>[9+a*k,-33+b*k]),m,o);sch(1,'saum',{ny:-.4});sch(.8,'stoff',{o:.6});D.ln(9,-40,9,-25,'saum',5);D.ln(4,-34.4,14,-34.4,'saum',5);D.ball(9,-34.4,2.7,2.7,'gold');
    // Halstuch
    D.glied([[-6,-46.6,2.2],[-2,-47.2,2.4],[2,-46,2],[5.4,-47,2]],'stoff2',{o:.4});
    z.kopf(D);ehbKopf(D,{streng:1,...z});EHB_HAAR.kael.vorn(D);D.kopf(null);
    ehbArm(D,[-7,-45],J.e1,J.h1,'stahl',{platte:1,hand:'stahl',stulpe:'stahl',o:.1});ehbSchulter(D,-7.4,-46.2,4.5,{o:.3});D.ln(-11,-44.4,-4,-44,'saum',5)},
  kaela(D,J,z){EHB_HAAR.kaela.hinten(D);
    // Sense hinter ihr, das Blatt über dem Kopf
    const x=J.h1[0];D.glied([[x+1,-1,1.05],[x,-40,1.05],[x-.6,-72,1.05]],'holz');D.v([[x-2,-70],[x-1,-73.6],[x+8,-75.4],[x+16,-73],[x+22,-66.4],[x+15,-70],[x+7,-71],[x,-69]],'klinge',{ny:-.5,o:.6});D.ln(x+1,-70.4,x+15,-70.6,null,-1.6);D.ball(x-.6,-71.4,1.9,1.9,'gold');
    ehbBein(D,[2.8,-27],J.k2,J.f2,'haut',{o:-.7,schuh:'stahl'});ehbBein(D,[-2.6,-27],J.k1,J.f1,'haut',{schuh:'stahl'});
    D.tuch([[-4,-34],[-6.4,-28],[-9.6,-19]],[[4.4,-34],[6.8,-28],[10,-19]],'stoff',{n:4.5,amp:.7,ph:.5,saum:1.6});D.tuch([[-4.2,-34],[-7,-26]],[[-1,-34],[-1.6,-24.6]],'stahl',{n:.5,amp:.2});D.tuch([[2,-34],[3,-24.6]],[[4.8,-34],[7.4,-26]],'stahl',{n:.5,amp:.2,o:-.4});
    ehbBrust(D,'stahl',1);D.glied([[-4.2,-33.6,1.1],[0,-32.8,1.2],[4.6,-33.6,1.1]],'leder');D.ln(-3.4,-39.2,-.6,-38.4,'saum',5);D.ln(-.6,-38.4,4,-39.2,'saum',5);ehbSiegel(D,.9,-43);
    ehbArm(D,[6,-45.2],J.e2,J.h2,'haut',{dick:2,hand:'stahl',stulpe:'stahl',o:-.5});ehbSchulter(D,6.4,-46.4,2.9,{o:-.3});
    z.kopf(D);ehbKopf(D,{fem:1,...z});EHB_HAAR.kaela.vorn(D);D.kopf(null);
    ehbArm(D,[-6,-45],J.e1,J.h1,'haut',{dick:2.1,hand:'stahl',stulpe:'stahl',o:.1});ehbSchulter(D,-6.4,-46.2,3.4,{o:.3})}
};
/* ---------- Haltungen ---------- */
const EHB_J={
  alrun:{statue:{e1:[-9,-39],h1:[-1.6,-38.4],e2:[11,-46],h2:[13,-55]},idle:{e1:[-9,-38.6],h1:[-3,-35],e2:[9.6,-39],h2:[13.4,-41]},cast:{e1:[-10,-42],h1:[-9,-51],e2:[10.6,-48],h2:[13,-57]}},
  walram:{
    statue:{k1:[-4.2,-15],f1:[-5,0],k2:[4.2,-15],f2:[4.6,0],e1:[-9.4,-37],h1:[1.4,-33.6],e2:[10,-37.4],h2:[2.6,-34],s:90,l:33.4,beide:1},
    leer:{k1:[-4.2,-15],f1:[-5,0],k2:[4.2,-15],f2:[4.8,0],e1:[-10,-37],h1:[-9,-28.6],e2:[10,-37],h2:[9.4,-28.6]},
    idle:{k1:[-4.4,-15],f1:[-6.4,0],k2:[5,-15.4],f2:[6,0],e1:[-9.6,-37.6],h1:[-1,-32.4],e2:[9.6,-38],h2:[5.6,-31.4],s:-38,l:36},
    wind:{dx:-1.6,k1:[-5,-15],f1:[-8.4,0],k2:[4.6,-15.4],f2:[6.4,0],e1:[-12,-48],h1:[-8,-56],e2:[2,-51],h2:[-5,-56.6],s:-128,l:36,vor:1},
    strike:{dx:4,dy:1.6,k1:[-3.4,-14.6],f1:[-11,0],k2:[8.6,-15.6],f2:[10,0],e1:[-2,-37],h1:[7,-34],e2:[11,-39],h2:[9.4,-33],s:18,l:37},
    cast:{k1:[-4.2,-15],f1:[-5.4,0],k2:[4.4,-15],f2:[5.4,0],e1:[-6,-37],h1:[8.6,-40],e2:[12,-39],h2:[9.6,-37],s:-84,l:38},
    guard:{dx:-.6,dy:1.2,k1:[-5,-14.6],f1:[-7.4,0],k2:[5.6,-15],f2:[6.6,0],e1:[-8.6,-37.6],h1:[4.6,-37.4],e2:[11,-39],h2:[8,-39.6],s:-68,l:36},
    hurt:{dx:-3.4,dy:1.4,k1:[-3.6,-14.6],f1:[-8,0],k2:[5.4,-14.4],f2:[4.6,0],e1:[-12,-38],h1:[-10,-30],e2:[8.6,-37],h2:[3,-35],s:58,l:34}},
  isolde:{statue:{k1:[-3.4,-15],f1:[-4.6,0],k2:[4.4,-15],f2:[5,0],e1:[-11,-38.6],h1:[-5.4,-32.4],e2:[11.4,-41],h2:[12.4,-49],ban:12.6},idle:{k1:[-3.2,-15],f1:[-3.8,0],k2:[3.6,-15],f2:[4.2,0],e1:[-9.4,-38],h1:[-1,-41],e2:[9,-37.6],h2:[8.4,-29.6]},cast:{k1:[-3.4,-15],f1:[-5,0],k2:[4,-15],f2:[5,0],e1:[-9.4,-38],h1:[-1,-41],e2:[11,-45],h2:[17,-49]}},
  rainald:{statue:{fels:1,k1:[-4,-15],f1:[-5.4,0],k2:[8,-19.4],f2:[8,-6],e1:[-10.6,-39],h1:[-6.4,-32.4],e2:[11,-52],h2:[12.6,-60],s:-78,hinten:1},idle:{k1:[-3.4,-15],f1:[-4,0],k2:[3.6,-15],f2:[6,0],e1:[-10,-38],h1:[-6.6,-31.6],e2:[9,-37.4],h2:[9.6,-29.4]},cast:{k1:[-4,-15],f1:[-6,0],k2:[5,-15],f2:[6.6,0],e1:[-10,-39],h1:[-8,-31.6],e2:[12,-44],h2:[18,-47]}}};
EHB_J.kael={statue:{k1:[-4.6,-15],f1:[-6.6,0],k2:[4.8,-15],f2:[6,0],e1:[-12.4,-39],h1:[-10.6,-31],s:-98}};
EHB_J.kaela={statue:{k1:[-3,-14.6],f1:[-4.4,0],k2:[4,-14.6],f2:[5.6,0],e1:[-11,-40],h1:[-12.6,-46],e2:[10.4,-38],h2:[6,-31.4]}};
const ehbHalt=(id,p)=>EHB_J[id][p]||EHB_J[id][{strike:'cast',guard:'cast'}[p]]||EHB_J[id].idle;
function ehbMisch(a,b,k){if(k>=1)return b;const J={...b};for(const n in b)if(a[n]!=null){if(Array.isArray(b[n]))J[n]=b[n].map((v,i)=>EHB_L(a[n][i],v,k));else if(typeof b[n]==='number'&&n!=='vor'&&n!=='beide')J[n]=EHB_L(a[n],b[n],k)}for(const n of['dx','dy'])J[n]=EHB_L(a[n]||0,b[n]||0,k);return J}
// Eine Figur malen. o: {art, J, k Maßstab, kk Kopfgröße, sp spiegeln, w, a, ...}
function ehbMal(id,o){const k=o.k||1,w=o.b||Math.round(78*k),h=o.h||Math.round(92*k),D=ehbMaler(w,h,o.x!=null?o.x:w/2,h-2,k,o.sp),kk=o.kk||1;
  EHB[id](D,o.J,{w:o.w||0,a:o.a||0,statue:o.art==='stein',leer:o.art==='stein'||o.art==='geist',bolzen:id==='rainald'&&o.art!=='stein',zu:o.zu,auf:o.auf,ohne:o.ohne,kopf:(D,J={})=>D.kopf({x:0,y:-47,s:kk,dx:(J.dx||0)*1.15,dy:(J.dy||0)+(o.a||0)*.6})});
  return{D,C:D.farben(ehbFarben(id,o.art),o.li||(o.sp&&o.art==='stein'?[-.12,-.66,.72]:[-.42,-.66,.62]))}}
// fertiges Bild mit Umriss; auslauf: unten löst sich der Geist in Nebel auf
const EHB_C=new Map();
function ehbBild(id,o){const key=id+JSON.stringify(o);let r=EHB_C.get(key);if(r)return r;if(EHB_C.size>160)EHB_C.clear();
  const{D,C}=ehbMal(id,o),ge=o.art==='geist',c=ehbLeinwand(D,C,o.art==='stein'?'#1c1830':ge?'#28488e':'#1a1020',ge&&!o.voll);EHB_C.set(key,c);return c}
function ehbLeinwand({w,h},C,ra,auslauf){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),I=x.createImageData(w,h),d=I.data;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const z=j*w+i;let f=C[z];if(!f&&((i&&C[z-1])||(i<w-1&&C[z+1])||(j&&C[z-w])||(j<h-1&&C[z+w])))f=ra;if(!f)continue;const n=parseInt(f.slice(1),16),q=z*4;d[q]=n>>16;d[q+1]=n>>8&255;d[q+2]=n&255;
    let a=1;if(auslauf){const v=(h-2-j)/(h*.4);a=Math.max(0,Math.min(1,v+.12+.14*Math.sin(i*1.1+j*.35)))}d[q+3]=Math.round(a*255)}
  x.putImageData(I,0,0);return c}

// Das fünfte Standbild unter dem Tuch: Kopf, Schultern und Schild zeichnen sich ab
const EHB_TUCH=[];
function ehbVerhuellt(w=0){const k=w*2+4;if(EHB_TUCH[k])return EHB_TUCH[k];const D=ehbMaler(96,112,48,110,1.15);
  D.tuch([[-4,-64],[-7,-60],[-7.4,-53],[-12,-46],[-13,-34],[-15-w,-14],[-18-w,0]],[[3,-64],[6,-60],[6.6,-53],[11.6,-46],[15,-38],[16-w,-14],[18-w,0]],'tuch',{n:4.5,amp:.62,rund:.75,ph:.6,dreh:.5,eck:1});
  D.ball(-.4,-58.4,6.6,6.8,'tuch',{mit:1,fl:.3,o:.3});D.ball(-8,-44.6,4.4,3.6,'tuch',{mit:1,fl:.2,o:.4});D.ball(7.6,-45,4,3.4,'tuch',{mit:1,fl:.2});
  // Falten, die von Kopf und Schultern fallen
  for(const[a,b,c,d,o]of[[-4,-54,-6,-36,-1.8],[-3,-54,-5,-36,1],[3.4,-54,4.4,-32,-2],[4.4,-53,5.6,-32,1],[0,-51,-1,-24,-1.6],[1,-51,0,-24,.9],[-10,-42,-12,-8,-1.6],[-9,-42,-11,-8,1],[10,-42,12,-6,-1.8],[-5,-34,-8-w,-4,-1.4],[6,-30,8-w,-3,-1.6],[7,-30,9-w,-3,.9]])D.ln(a,b,c,d,null,o);
  // Kordel um die Mitte und goldener Saum
  D.glied([[-13.4,-27,1.1],[-6,-24.6,1.2],[2,-24.2,1.2],[10,-25,1.2],[15.4,-27.4,1.1]],'gold',{o:.2});D.glied([[-6,-24.4,1],[-7.4,-16,1],[-7-w*.4,-12.6,1.7]],'gold');D.glied([[-5.4,-24.4,1],[-3.6,-15,1],[-3.4-w*.4,-10.8,1.7]],'gold');
  D.ln(-17-w,-2.4,17-w,-2.4,'gold',5);D.ln(-17.4-w,-1.4,17.4-w,-1.4,'gold',3);
  return EHB_TUCH[k]=ehbLeinwand(D,D.farben({tuch:ehbTon('#9a2438','#1c0a24','#ffc8a8'),gold:ehbTon('#e0a830','#3a1c10')},[-.42,-.66,.62]),'#1a0c1e')}
/* ---------- Auf der Karte ---------- */
const EHB_KARTE={k:.6,kk:1.45,b:44,x:22,h:46};
// Geist oder Mensch auf seinem Feld: schwebt, der Mantel weht, schaut zu Kael
function ehbKarte(id,x,y,o={}){const men=o.art==='mensch',t=men?0:Math.round(now/420)%6,w=men?0:Math.sin(t/6*6.283)*1.1,h=men?0:Math.round(Math.sin(now/800)*1.4)-2;
  const c=ehbBild(id,{...EHB_KARTE,art:o.art||'geist',J:ehbHalt(id,o.pose||'idle'),w:Math.round(w*10)/10,sp:o.links?1:0,zu:now%4300<130?1:0});
  g.save();g.globalAlpha*=o.alpha==null?1:o.alpha;
  if(o.nach);else if(!men){g.fillStyle='rgba(120,170,255,.16)';g.beginPath();g.ellipse(x+8,y+14,11,3.4,0,0,7);g.fill()}else{g.fillStyle='rgba(20,16,40,.3)';g.beginPath();g.ellipse(x+8,y+14,9,3,0,0,7);g.fill()}
  g.drawImage(c,x+8-22,y+15-45+h);g.restore()}

