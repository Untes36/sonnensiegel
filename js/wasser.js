// Sunseal · Wasser: Brandung am Strand, Wellen am Ufer, Spiegelbilder, Pfützen, Spritzer und Spuren im Sand. Reine Optik.
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach wetter.js, vor start.js).
/* So geht es: lsMalen (landschaft.js) ruft am Ende wsKarte auf. Dort bekommt jeder Punkt am Wasser seinen Abstand zum Ufer:
   auf dem Sand über 0, im Wasser unter 0. wsUfer malt daraus in jedem Bild die Wellen. Neue Karte am Meer oder See: nichts zu tun.
   Welche Karte Brandung hat, entscheidet lsWasserArt ('see'). Fließendes Wasser: Zeile in WS_FLUSS.
   Spiegelbilder: figLicht und dingLicht (licht.js) melden mit wsMerken, was sie gerade zeichnen; das nächste Bild spiegelt es in
   Wasser und Pfützen. Schritte: lfTakt (laufen.js) meldet mit wsTritt jeden aufgesetzten Fuß. */
const WS={alt:[],neu:[],ringe:[],tropfen:[],spuren:[],karte:null,sicht:0,ton:0,t:0,front:null};
const WS_HIMMEL=['190,170,255,.12','60,50,120,.1'];// Schimmer auf Wasser unter der Erde
const WS_FLUSS={klamm:-1,unterstadt:1};// -1 = fließt nach links, 1 = nach rechts

/* ---------- Die bewegte Fläche ---------- */
// Zwanzig Bilder von 64 x 64 Punkten, nahtlos in Raum und Zeit; doppelt breit, damit ein Fluss daran entlanggleiten kann
const WS_BILDER=20,WS_TAKT=130;
lsWelle=function(art){
  if(lsWellen[art])return lsWellen[art];const F=LS_WASSER[art],[a,b,c,d]=F.map(lsC),V=Math.PI*2;
  return lsWellen[art]=Array.from({length:WS_BILDER},(_,f)=>{
    const k=document.createElement('canvas');k.width=128;k.height=64;const t=k.getContext('2d'),D=t.createImageData(128,64),P=new Uint32Array(D.data.buffer),z=f/WS_BILDER*V;
    const set=(x,y,q)=>{x&=63;y&=63;P[y*128+x]=P[y*128+x+64]=q};
    for(let y=0;y<64;y++)for(let x=0;x<64;x++){const u=x/64*V,v=y/64*V,n=Math.sin(u+3*v+z)+Math.sin(2*u-3*v-z+1)+.8*Math.sin(3*u+4*v+z+2)+.6*Math.sin(-u+7*v-z+4);set(x,y,n>1.25?b:a)}
    // Lichtstriche wachsen, treiben ein Stück und vergehen
    for(let i=0;i<46;i++){const l=Math.sin(z+lsRnd(i,1,1401)*V);if(l<-.25)continue;const w=Math.round((2+lsRnd(i,2,1401)*6)*(.35+.65*Math.max(0,l))),y=i*64/46+lsRnd(i,3,1401)|0,x=Math.round(lsRnd(i,4,1401)*64+Math.sin(z+i)*2-w/2);
      for(let j=0;j<w;j++)set(x+j,y,c);if(l>.75&&i%3===0)for(let j=1;j<w-1;j++)set(x+j,y,d)}
    t.putImageData(D,0,0);return k})};
// Alle Wasserfelder im Bild (Aufruf aus landZeichnen); zählt mit, wie viele zu sehen sind
function wsFlaeche(ox,oy,L){
  WS.alt=WS.neu;WS.neu=[];WS.karte=L;WS.sicht=0;if(!L.nass.size)return;
  const b=L.wasser[Math.floor(now/WS_TAKT)%WS_BILDER],r=WS_FLUSS[S.map.replace(/^(tt|gs)_/,'')],s=r?Math.floor(now/75)%64:0,q=r>0?63-s:s;
  for(let y=Math.floor(oy/T);y<=(oy+H)/T;y++)for(let x=Math.max(0,Math.floor(ox/T));x<=(ox+W)/T&&x<L.mw;x++)if(L.nass.has(y*L.mw+x)){WS.sicht++;g.drawImage(b,(x&3)*16+q,(y&3)*16,16,16,x*T-ox,y*T-oy,16,16)}}

/* ---------- Abstand zum Ufer, einmal je Karte ---------- */
function wsKarte(L,Z,P,stadt,see){
  const{w,h}=L,WA=LS_NR.wasser,SA=LS_NR.sand,n=w*h,c=document.createElement('canvas');c.width=w;c.height=h;
  // Stege, Boote und alles andere, was schon gemalt ist, bleibt trocken. Gelesen wird aus einer Kopie, damit das Kartenbild schnell bleibt
  const t=c.getContext('2d',{willReadFrequently:true});t.drawImage(L.c,0,0);const B=new Uint32Array(t.getImageData(0,0,w,h).data.buffer);
  const frei=i=>Z[i]===WA?P[i]>>>24<255&&Math.abs((B[i]>>>24)-(P[i]>>>24))<3:B[i]===P[i];
  const weg=nass=>{const D=new Float32Array(n);for(let i=0;i<n;i++)D[i]=(Z[i]===WA)===nass?99:0;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let d=D[i];if(!d)continue;if(x)d=Math.min(d,D[i-1]+1);if(y){d=Math.min(d,D[i-w]+1);if(x)d=Math.min(d,D[i-w-1]+1.41);if(x<w-1)d=Math.min(d,D[i-w+1]+1.41)}D[i]=d}
    for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;let d=D[i];if(!d)continue;if(x<w-1)d=Math.min(d,D[i+1]+1);if(y<h-1){d=Math.min(d,D[i+w]+1);if(x)d=Math.min(d,D[i+w-1]+1.41);if(x<w-1)d=Math.min(d,D[i+w+1]+1.41)}D[i]=d}return D};
  const I=[],A=[],N=[],R=new Uint32Array(h+1),K=[],U=weg(true),O=see?weg(false):null,tief=see?-36:-13;
  for(let y=0;y<h;y++){R[y]=I.length;for(let x=0;x<w;x++){const i=y*w+x;
    if(Z[i]===WA){if(!frei(i))continue;if(y&&Z[i-w]===WA&&B[i-w]>>>24>250&&P[i-w]>>>24<255)K.push(i);if(!stadt&&U[i]<-tief){I.push(i);A.push(-U[i]);N.push(lsRausch(x,y,see?5:7,1402)*.8+lsRnd(x,y,1403)*.2)}}
    else if(see&&Z[i]===SA&&O[i]<18&&frei(i)){I.push(i);A.push(O[i]);N.push(lsRausch(x,y,5,1402)*.8+lsRnd(x,y,1403)*.2)}}}
  R[h]=I.length;const sand=see?new Int8Array(n):null;if(sand)for(let i=0;i<n;i++)sand[i]=Z[i]===SA?Math.min(99,O[i]):Z[i]===WA?-1:0;
  if(see)L.schaum=null;// die feste Schaumlinie weicht der Brandung
  const f=liRgb(LS_WASSER[lsWasserArt(L.key)][3]);
  L.ws={see,I:Uint32Array.from(I),A:Float32Array.from(A),N:Float32Array.from(N),R,K,sand,hell:(f[2]<<16|f[1]<<8|f[0])>>>0}}

/* ---------- Brandung ---------- */
/* Zwei Wellen lösen sich ab. u = 0..1 ist ihr Lauf: bis .42 rollt sie heran, bis .62 läuft sie den Sand hinauf, dann zieht sie sich zurück.
   Jede ist anders hoch und kommt nicht überall gleichzeitig an. Ergebnis je Zeile q entlang der Küste. */
const WS_WELLE=6400;
function wsWelle(q,j,t){
  const z=t/WS_WELLE+j*.5+lsRausch(q,j*50,46,1411)*.3,n=Math.floor(z),u=z-n;
  const hoch=n=>(4+9*lsRnd(n&1023,j,1412))*(.72+.5*lsRausch(q,(n&255)*40,17,1413)),a=hoch(n);
  const f=u<.42?-33*Math.pow(1-u/.42,.85):u<.62?a*Math.sin((u-.42)/.2*Math.PI/2):a-(a+5)*Math.pow((u-.62)/.38,1.7);
  // nasser Sand: vom letzten Höchststand, trocknet langsam
  return[f,u,u>.62?a:0,u>.62?1-(u-.62)/1.3:0,hoch(n-1),Math.max(0,1-(u+.38)/1.3)]}
let wsBild=null,wsLein=null;
function wsUfer(ox,oy,L){
  const s=L.ws;if(!s||!WS.sicht)return;const y0=Math.max(0,oy),y1=Math.min(L.h,oy+H),von=s.R[y0]||0,bis=s.R[y1]||0;if(bis<=von&&!s.K.length)return;
  if(!wsLein||wsLein.width!==W){wsLein=document.createElement('canvas');wsLein.width=W;wsLein.height=H;wsBild=wsLein.getContext('2d').createImageData(W,H)}
  const P=new Uint32Array(wsBild.data.buffer),w=L.w;P.fill(0);const sturm=1+(WE.wind||0)*.35;
  if(s.see){
    const F=WS.front=WS.front&&WS.front.length===L.h+80?WS.front:new Array(L.h+80);for(let q=y0;q<Math.min(F.length,y1+80);q++)F[q]=[wsWelle(q,0,now),wsWelle(q,1,now)];
    const lz=now/520,W0=0xfff8ee,W1=0xf0dcc0,FI=0xd09a50,NA=0x28405e,DU=0x5c2c10,HE=0xe6b878;// Farben B G R
    for(let k=von;k<bis;k++){const i=s.I[k],y=i/w|0,x=i-y*w,X=x-ox;if(X<0||X>=W)continue;const d=s.A[k],n=s.N[k],wl=F[y+(x>>3)];if(!wl)continue;let c=0,al=0;
      if(d>0){// Sand
        let film=-99;for(const e of wl){const f=e[0]*sturm;if(e[1]>.4&&f>film)film=f}const t=film-d+(n-.5)*3;
        if(t>0){const spitze=t<1.7,ab=wl[0][1]>.62&&wl[0][0]>=wl[1][0]||wl[1][1]>.62&&wl[1][0]>wl[0][0];
          if(spitze){c=W0;al=ab?170:245}else if(t<6&&Math.abs(Math.sin(n*9+lz+d*.5))<.26){c=W1;al=170}else{c=FI;al=132}}
        else{let v=0;for(const e of wl)v=Math.max(v,d<e[2]*sturm+(n-.5)*3?e[3]:0,d<e[4]*sturm+(n-.5)*3?e[5]:0);if(v>.04){c=NA;al=v*118}}}
      else for(const e of wl){const u=e[1],f=e[0]*sturm;
        if(u<.42){const nah=u/.42,t=f-d+(n-.5)*4;// t > 0: hinter dem Kamm
          if(t>-1.2&&t<=.9&&n+nah*.95>.92){c=W0;al=90+160*nah}else if(t>.9&&t<4+nah*3&&al<120*nah){c=HE;al=110*nah}else if(t<=-1.2&&t>-4.5&&al<80*nah){c=DU;al=90*nah}}
        else{// Schaumnetz bleibt auf dem Wasser stehen und löst sich auf
          const v=1-(u-.42)/.58,t=-d;if(t<13*v+2&&al<200*v){const m=Math.abs(Math.sin(n*11+lz*.6+t*.35));if(m<.34*v){c=W0;al=215*v}else if(t<4&&al<70){c=HE;al=70*v}}}}
      if(al>3)P[(y-oy)*W+X]=(Math.min(255,al)<<24|c)>>>0}}
  else{// Teich, Moor, Fluss: feine Ringe ziehen vom Ufer aufs Wasser hinaus
    const t=now/900;for(let k=von;k<bis;k++){const i=s.I[k],y=i/w|0,X=i-y*w-ox;if(X<0||X>=W)continue;const d=-s.A[k],n=s.N[k],v=Math.sin(d*.95-t*1.7+n*5);if(v<.8||d<1.2)continue;const br=.5+.5*Math.sin((i-y*w)*.13+y*.17+t*.7+n*3);if(br<.42)continue;
      P[(y-oy)*W+X]=(Math.round(135*sturm*(1-d/14)*(v-.6)*2.2*br)<<24|s.hell)>>>0}}
  // Heller Saum, wo das Wasser an Stege, Boote und Mauern schlägt
  for(const i of s.K){const y=i/w|0,x=i-y*w,X=x-ox,Y=y-oy;if(X<0||Y<0||X>=W||Y>=H)continue;const v=Math.sin(now/480+x*.55+y*.9);if(v>-.1)P[Y*W+X]=(Math.round(60+130*v)<<24|(s.see?0xfff4e4:s.hell))>>>0}
  wsLein.getContext('2d').putImageData(wsBild,0,0);g.drawImage(wsLein,0,0)}
// Steht das Wasser an diesem Punkt gerade auf dem Sand? null = kein Strand
function wsNass(x,y){const L=WS.karte,s=L&&L.ws;if(!s||!s.sand||x<0||y<0||x>=L.w||y>=L.h||!WS.front)return null;const d=s.sand[y*L.w+x];if(!d)return null;const w=WS.front[y+(x>>3)];if(!w)return null;return d<0||w.some(e=>e[1]>.4&&e[0]*(1+(WE.wind||0)*.35)>d)}

/* ---------- Spiegelbilder ---------- */
// b = Umriss aus licht.js, x, y = wo die Figur gerade auf dem Bildschirm gezeichnet wird
function wsMerken(b,x,y,a=1){if(mode==='walk'&&b&&!b.leer&&!b.klotz&&a>.1&&WS.neu.length<120)WS.neu.push({b,x:x+NT.ox+b.x,f:y+NT.oy+b.y+b.h,a})}
const wsStreif=(t,x,y,b,rgb,a)=>{t.fillStyle=`rgba(${rgb},${a})`;t.fillRect(x-b/2|0,y,Math.max(1,b|0),1)};
// Wie stark sieht man Lampen im Wasser? Tags kaum, abends und in Höhlen gut
const wsLampe=()=>LI.p&&LI.p.art!=='aussen'?1:Math.max(LI.na,LI.p&&LI.p.immerAbend?.55:LI.ab*.55,.12);
// Zwischen Wasser und Ufer (Aufruf aus lichtWasser): was in Wellen zittert, liegt unter dem gemalten Land
function wsSpiegel(ox,oy,L,p,welle){
  const na=p.mond?.8:Math.min(1,nightA()/.62),grau=1-WE.grau*.85,nass=(x,y)=>x>=0&&x<L.w&&L.nass.has((y>>4)*L.mw+(x>>4));
  // Wolken ziehen über das Wasser
  if(p.art==='aussen'&&na<.7){g.globalAlpha=(p.irrlicht?.1:.2)*(1-na)*grau;weTeppich(g,weNebelBild('#ffffff'),ox*.55-now/170,oy*.55-now/600,W,H,256,96)}
  // Auf dem Meer glitzert die Bahn der Sonne, nachts die des Mondes
  if(L.ws&&L.ws.see&&grau>.3){const c=na>.4?'206,222,255':'255,206,140',m=W*.86;g.globalCompositeOperation='lighter';g.globalAlpha=1;
    for(let y=0;y<H;y+=2){const k=(y+oy)*.9,s=Math.sin(k*1.7+now/300)+Math.sin(k*.63-now/470);if(s<-.3)continue;wsStreif(g,m+Math.sin(k*.4+now/800)*5+Math.sin(k*2.3)*4,y,(5+y/H*20)*(.35+.4*(s+.3)),c,.34*grau*(.5+.25*s))}
    g.globalCompositeOperation='source-over'}
  // Figuren und Dinge am Ufer, kopfüber und in Streifen
  for(const e of WS.alt){const b=e.b,x=e.x-ox,F=e.f-oy-1;if(x<-60||x>W+20||F>H||F+b.h<0)continue;const m=e.x+b.w/2|0;let da=false;for(let j=2;j<b.h+8&&!da;j+=8)da=nass(m,e.f+j)||nass(m-7,e.f+j)||nass(m+7,e.f+j);if(!da)continue;
    for(let j=0;j<b.h&&F+j<H;j++){g.globalAlpha=.5*e.a*(1-j/b.h*.45);g.drawImage(b.c,0,b.h-1-j,b.w,1,x+welle(F+j+oy)*Math.min(1,.4+j/9),F+j,b.w,1)}}
  // Feuer und Laternen werfen lange zitternde Bahnen
  const st=wsLampe();g.globalCompositeOperation='lighter';g.globalAlpha=1;
  for(const[lx,ly,r,c,a]of LI.lampen){const l=Math.min(74,r*1.15);if(lx<-10||lx>W+10||ly>H)continue;const X=lx+ox|0,Y=ly+oy|0;if(![12,26,40,54].some(j=>j<l&&(nass(X,Y+j)||nass(X-8,Y+j)||nass(X+8,Y+j))))continue;
    for(let j=6;j<l;j++){const y=ly+j|0,k=y+oy,s=.55+.45*Math.sin(k*1.35+now/210);wsStreif(g,lx+Math.sin(k*.5+now/330)*2.2,y,(3+j*.12)*s+2,c,st*a*.62*(1-j/l)*(.4+.6*s))}}
  g.globalCompositeOperation='source-over';g.globalAlpha=1}

/* ---------- Pfützen ---------- */
let wsMasken=null;const[wsPf,wsPfx]=[0].map(()=>{const c=document.createElement('canvas');c.width=48;c.height=24;return[c,c.getContext('2d')]})[0];
// Liegt der Kartenpunkt in der Pfütze [x, y, Bild]?
function wsInPfuetze(p,x,y){
  wsMasken=wsMasken||wePfuetzenBilder().map(c=>{const t=liLein(c.width,c.height,true)[1];t.drawImage(c,0,0);return{w:c.width,h:c.height,d:t.getImageData(0,0,c.width,c.height).data}});
  const m=wsMasken[p[2]],a=Math.round(x)-p[0]+(m.w>>1),b=Math.round(y)-p[1]+(m.h>>1);return a>=0&&b>=0&&a<m.w&&b<m.h&&m.d[(b*m.w+a)*4+3]>60}
// Eine Pfütze mit allem, was sich darin spiegelt. Häuser und Bäume stehen fest und werden nur einmal gemalt
function wsPfuetze(L,nr,ox,oy,k){
  const p=L.pfuetzen[nr],c0=wePfuetzenBilder()[p[2]],bw=c0.width,bh=c0.height,x0=p[0]-(bw>>1),y0=p[1]-(bh>>1),X=x0-ox,Y=y0-oy;g.globalAlpha=k;
  if(!lichtAn()||LI.stufe<1||!LI.p){g.drawImage(c0,X,Y);return}
  const I=liKarte(L,S.map),fest=I.pf||(I.pf=[]);let c=fest[nr];
  if(!c){let t;[c,t]=liLein(bw,bh);t.drawImage(c0,0,0);t.globalCompositeOperation='source-atop';t.globalAlpha=.42;
    for(const d of I.ding){const F=d.y+d.f;if(F>y0+bh||F+d.f<y0||d.x>x0+bw||d.x+d.c.width<x0)continue;t.setTransform(1,0,0,-1,-x0,F*2-y0);t.drawImage(d.c,0,0,d.c.width,d.f,d.x,F-d.f,d.c.width,d.f)}
    fest[nr]=c}
  const nah=WS.alt.filter(e=>e.f<y0+bh&&e.f+e.b.h>y0&&e.x<x0+bw&&e.x+e.b.w>x0),st=wsLampe(),licht=st>.3?LI.lampen.filter(l=>Math.abs(l[0]-X-bw/2)<bw/2+3&&l[1]<Y+bh&&l[1]+l[2]*1.2>Y):[];
  if(!nah.length&&!licht.length){g.drawImage(c,X,Y);return}
  const t=wsPfx,unruhe=WS.ringe.some(r=>r.p===p)?1.6:WE.regen>.1?.8:.35;t.globalCompositeOperation='copy';t.globalAlpha=1;t.drawImage(c,0,0);t.globalCompositeOperation='source-atop';
  for(const e of nah){const b=e.b;t.globalAlpha=.62*e.a;for(let y=Math.max(0,e.f-y0-1);y<bh;y++){const j=y+y0-e.f+1;if(j>=b.h)break;t.drawImage(b.c,0,b.h-1-j,b.w,1,Math.round(e.x-x0+Math.sin(y*1.3+now/150)*unruhe),y,b.w,1)}}
  t.globalAlpha=1;for(const[lx,ly,r,q,a]of licht)for(let y=0;y<bh;y++){const j=y+Y-ly;if(j<2)continue;wsStreif(t,lx-X+Math.sin(y*1.1+now/260)*1.4,y,5+Math.sin(y*1.7+now/190)*2,q,st*a*.75*Math.max(0,1-j/(r*1.2)))}
  g.drawImage(wsPf,X,Y)}

/* ---------- Schritte: Spritzer, Ringe, Spuren ---------- */
// Ein Fuß setzt auf. x, y = linke obere Ecke der Figur auf der Karte, dx, dy = Laufrichtung, seite 0/1, renn = schnell
function wsTritt(id,x,y,dx,dy,seite,renn){
  const L=WS.karte;if(!L||mode!=='walk'||L!==lsSpeicher.get(S.map))return;const quer=Math.abs(dx)>Math.abs(dy),r=dx>0?1:-1,fx=Math.round(x+8+(quer?r*2:seite?2:-2)),fy=Math.round(y+15+(quer?0:dy>0?1:-1));
  if(fx<NT.ox-20||fx>NT.ox+W+20||fy<NT.oy-20||fy>NT.oy+H+20)return;
  if(WE.nass>.25&&L.pfuetzen){const p=L.pfuetzen.find(p=>Math.abs(p[0]-fx)<18&&Math.abs(p[1]-fy)<9&&wsInPfuetze(p,fx,fy));if(p){wsPlatsch(fx,fy,renn?1:.6,p,dx,dy);if(id==='_p')wsTon(1);return}}
  const n=wsNass(fx,fy);if(n===null)return;
  if(n){wsPlatsch(fx,fy,renn?.7:.45,null,dx,dy);if(id==='_p')wsTon(.7)}
  else if(WS.karte.ws.sand[fy*L.w+fx]>0){if(WS.spuren.length>90)WS.spuren.shift();WS.spuren.push({x:fx-(quer?r:0),y:fy+(quer?seite?0:-1:0),quer,t:now,L})}}
function wsPlatsch(x,y,st,p,dx,dy){
  WS.ringe.push({x,y,t:now,p,st});if(WS.ringe.length>40)WS.ringe.shift();if(WS.tropfen.length>90)return;const n=Math.round(5+st*7);
  for(let i=0;i<n;i++){const w=i/n*Math.PI*2+Math.random(),v=(12+Math.random()*24)*st;WS.tropfen.push({x,y,z:0,vx:Math.cos(w)*v+Math.sign(dx)*10*st,vy:Math.sin(w)*v*.42+Math.sign(dy)*5*st,vz:(32+Math.random()*40)*(.45+st*.6),g:Math.random()<.35?2:1,h:Math.random()<.5})}}
function wsTon(st){
  if(muted||!OPT.sfx||!OPT.amb||now-WS.ton<120)return;WS.ton=now;
  try{if(!audio()||AC.state!=='running')return;const c=AC.currentTime,v=VOL[OPT.sfx]*.9*st,h=.85+Math.random()*.3,s=AC.createBufferSource(),f=AC.createBiquadFilter(),a=AC.createGain();
    s.buffer=NZ;f.type='bandpass';f.Q.value=.9;f.frequency.setValueAtTime(2300*h,c);f.frequency.exponentialRampToValueAtTime(700*h,c+.13);a.gain.setValueAtTime(.0001,c);a.gain.linearRampToValueAtTime(.1*v,c+.012);a.gain.exponentialRampToValueAtTime(.0001,c+.17);s.connect(f).connect(a).connect(AC.destination);s.start(c,Math.random()*.8);s.stop(c+.2);
    const o=AC.createOscillator(),b=AC.createGain();o.frequency.setValueAtTime(420*h,c+.03);o.frequency.exponentialRampToValueAtTime(980*h,c+.09);b.gain.setValueAtTime(.0001,c+.03);b.gain.linearRampToValueAtTime(.022*v,c+.045);b.gain.exponentialRampToValueAtTime(.0001,c+.1);o.connect(b).connect(AC.destination);o.start(c+.03);o.stop(c+.12)}catch(e){}}
// Unter den Figuren: Fußspuren im Sand und Ringe (Aufruf aus drawWalk)
function wsBoden(ox,oy){
  const L=WS.karte;if(WS.spuren.length){WS.spuren=WS.spuren.filter(s=>s.L===L&&now-s.t<9000&&!wsNass(s.x,s.y));for(const s of WS.spuren){g.globalAlpha=.62*Math.min(1,(9000-now+s.t)/3000);const X=s.x-ox-1,Y=s.y-oy-1,b=s.quer?3:2,h=s.quer?2:3;g.fillStyle='#6a4422';g.fillRect(X,Y,b,h);g.fillStyle='#fff0c8';g.fillRect(X,Y+h,b,1)}}
  if(WS.ringe.length){WS.ringe=WS.ringe.filter(r=>now-r.t<(r.p?900:420));
    for(const r of WS.ringe)for(const v of r.p?[0,.22]:[0]){const k=(now-r.t)/(r.p?900:420)-v;if(k<0||k>1)continue;const R=1.5+k*(r.p?11:5)*(.6+r.st*.5),n=Math.ceil(R*5);g.globalAlpha=(1-k)*.85;g.fillStyle='#eaf4ff';let ax=1e9,ay=0;
      for(let i=0;i<n;i++){const w=i/n*Math.PI*2,x=Math.round(r.x+Math.cos(w)*R),y=Math.round(r.y+Math.sin(w)*R*.42);if(x===ax&&y===ay||r.p&&!wsInPfuetze(r.p,x,y))continue;ax=x;ay=y;g.fillRect(x-ox,y-oy,1,1)}}}
  g.globalAlpha=1}
// Über den Figuren: fliegende Tropfen
function wsVorn(ox,oy){
  const dt=Math.min(50,Math.max(0,now-WS.t))/1000;WS.t=now;if(!WS.tropfen.length)return;
  for(const p of WS.tropfen){p.vz-=230*dt;p.z+=p.vz*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}WS.tropfen=WS.tropfen.filter(p=>p.z>0);
  g.globalAlpha=.95;for(const p of WS.tropfen){const x=Math.round(p.x-ox),y=Math.round(p.y-p.z-oy);g.fillStyle=p.h?'#f4faff':'#a8c8ec';g.fillRect(x,y,1,p.g);if(p.vz>30&&p.g>1)g.fillRect(x,y+2,1,1)}g.globalAlpha=1}
