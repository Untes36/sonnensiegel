// Sunseal · Tageszeiten: Morgenrot, Mittag, Abendrot, blaue Stunde und Nacht gehen weich ineinander über. Reine Optik.
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach wetter.js, vor start.js).
/* So geht es: Ein Tag hat DAYN (400) Schritte auf der Schrittuhr S.clk. Ob Nacht IST, entscheidet weiter isNight() (Schritt 200 bis 395);
   hier steht nur, wie es AUSSIEHT. tzTick() rechnet einmal je Bild alles aus und legt es in TZ ab, licht.js, wetter.js und welt.js lesen es dort:
   an = der Ort hat Tageszeiten, m/g/r = Morgenrot, goldenes Licht, Abendrot (0 bis 1), h = Sonnenstand (-1 geht links auf, 0 Mittag, 1 geht rechts unter),
   kx/ky = Richtung und Länge der Schatten, k = ihre Stärke, mond = das Licht kommt vom Mond.
   Kessel, Hügelgräber, Rückblenden und Tareks Tag haben ihr festes Licht. Neuer Ort im Freien: reicht, ihn in OUTDOOR und LI_ORT einzutragen. */

const TZ={an:false,uhr:0,m:0,g:0,r:0,ab:0,h:.6,kx:.72,ky:.4,k:1,mond:0,mh:0,liste:null,zuletzt:-1};
// Abendrot und Morgenrot; das goldene Licht dazwischen ist LI_ABEND aus licht.js
const TZ_ROT={t:['#ffc6a0','#9484c8'],strahl:['255,160,110',.5,9],sonne:['255,112,66',.5],see:['255,120,104,.6','84,58,150,.26']};
const TZ_MORGEN={t:['#ffdcd6','#b0a8e0'],strahl:['255,206,190',.42,8],sonne:['255,150,134',.44],see:['255,176,176,.5','120,116,200,.2'],kante:'255,204,184'};
const tzS=(a,b,x)=>{x=(x-a)/(b-a);return x<=0?0:x>=1?1:x*x*(3-2*x)};

/* ---------- Die Uhr ---------- */
// Die sichtbare Uhr gleitet der Schrittuhr nach, damit auch zwischen zwei Schritten nichts springt
const tzUhr=()=>{const c=S.clk||0;return Math.abs(c-TZ.uhr)>4?c:TZ.uhr};
// Dunkelheit 0 bis 1: am Umschlagpunkt von isNight() (Schritt 200 und 395) genau die Hälfte
const tzNacht=(c=tzUhr())=>{c=(c%DAYN+DAYN)%DAYN;return c>=100&&c<300?tzS(168,232,c):1-tzS(363,427,c<100?c+DAYN:c)};
// Orte, an denen man die Zeit vergehen sieht
const tzOrt=()=>!!S&&!S.tt&&!S.rb&&!IMMER_NACHT.has(S.map)&&(S.map==='unterstadt'?!auAktiv():OUTDOOR.has(S.map)&&!(S.map==='stadt'&&auAktiv()&&auN()===4));
function tzStand(){
  const c=(tzUhr()%DAYN+DAYN)%DAYN,d=c>300?c-DAYN:c;
  TZ.m=tzS(-34,-8,d)*(1-tzS(18,66,d));TZ.r=tzS(158,192,d)*(1-tzS(208,240,d));TZ.g=Math.max(tzS(106,162,d)*(1-tzS(205,232,d)),.5*tzS(4,24,d)*(1-tzS(44,88,d)));
  // In der Möwenbucht steht die Sonne auch mittags golden über dem Meer
  if(S.map==='bucht')TZ.g=Math.max(TZ.g,.55*(1-tzNacht()));
  TZ.ab=Math.max(TZ.g,TZ.r);TZ.h=Math.max(-1,Math.min(1,(d+14)/109-1));TZ.mond=d>=205||d<-15?1:0;TZ.mh=Math.max(-1,Math.min(1,(c-295)/90));
  if(TZ.mond){TZ.kx=TZ.mh*.72;TZ.ky=.36;TZ.k=.42*tzS(208,234,c)*(1-tzS(360,384,c))}
  else{TZ.kx=TZ.h*.92;TZ.ky=.32+.12*Math.abs(TZ.h);TZ.k=tzS(-14,6,d)*(1-tzS(190,205,d))}}
// Einmal je Bild, ganz am Anfang (drawWalk)
function tzTick(){
  const z=S.clk||0,d=z-TZ.uhr;TZ.uhr=Math.abs(d)>4?z:Math.abs(d)<.01?z:TZ.uhr+d*Math.min(1,Math.min(FDT,100)/260);
  if(TZ.an=tzOrt())tzStand();else TZ.m=TZ.g=TZ.r=TZ.ab=0}

/* ---------- Farben ---------- */
// f = Farbe des Ortes, i = 0 zur Sonne hin, 1 von ihr weg
const tzTon=(f,i,z=TZ)=>{for(const[k,q]of[[z.m,TZ_MORGEN],[z.g,LI_ABEND],[z.r,TZ_ROT]])if(k>.004)f=liHex(liMisch(f,q.t[i],k));return f};
const tzZahl=(a,b,k)=>a.split(',').map((v,i)=>+v+(b.split(',')[i]-v)*k);
// Himmel, der sich im Wasser spiegelt: [oben, unten, Deckkraft]
function tzSee(p){
  const na=Math.min(1,nightA()/.62),grau=1-WE.grau*.8;
  if(!TZ.an){const ab=p.mond?0:p.immerAbend?1:liAbend(p),q=ab>.5?LI_ABEND.see:p.see;return[`rgba(${q[0]})`,`rgba(${q[1]})`,(1-na*.75)*(ab>.5?.35+.65*ab:1)*grau]}
  const f=[0,1].map(i=>{let c=p.see[i].split(',').map(Number);for(const[k,q]of[[TZ.m,TZ_MORGEN],[TZ.g,LI_ABEND],[TZ.r,TZ_ROT]])if(k>.004)c=tzZahl(c.join(','),q.see[i],k);return`rgba(${c.slice(0,3).map(Math.round)},${c[3].toFixed(3)})`});
  return[f[0],f[1],(1-na*.75)*grau]}
// Farbe der Nacht: erst violett, dann blau
const tzNachtfarbe=a=>{const k=TZ.an?1-Math.min(1,a/.62):0;return`rgba(${Math.round(8+40*k)},${Math.round(12+14*k)},${Math.round(42+38*k)},${a})`};

/* ---------- Schein und Strahlen auf der Karte (lichtDrueber) ---------- */
// Alles wird erst klein gesammelt (halbe Größe, die Fächer haben ohnehin nicht mehr) und dann mit einem Strich aufgetragen, das spart viel Zeit.
// Zwei Strahlenfächer: links am Morgen, rechts am Abend. Mittags stehen beide schwach.
const[tzFl,tzFx]=liLein(160,120),[tzSl,tzSx]=liLein(40,30);
function tzSonne(p,tag){
  const h=TZ.h,X=W/2+(W/2+6)*Math.max(-1,Math.min(1,h*1.5)),tief=Math.abs(h),z=tzFx,w=Math.ceil(W/2);if(tzFl.width!==w)tzFl.width=w;
  z.setTransform(1,0,0,1,0,0);z.globalAlpha=1;z.globalCompositeOperation='copy';z.fillStyle='#000';z.fillRect(0,0,w,120);z.globalCompositeOperation='lighter';z.setTransform(.5,0,0,.5,0,0);let da=0;
  if(p.sonne&&tag>.03){const Y=-46+36*tzS(.2,.8,tief),s=(q,k)=>{if(k>.02){da=1;liLeuchte(z,X,Y,200,q[0],q[1]*tag*k*(.6+.4*tief))}};
    s(p.sonne,1-Math.max(TZ.m,TZ.ab));s(TZ_MORGEN.sonne,TZ.m);s(LI_ABEND.sonne,TZ.g*(1-TZ.r)*(1-TZ.m));s(TZ_ROT.sonne,TZ.r)}
  if(TZ.mond&&TZ.k>.02){da=1;liLeuchte(z,W/2-(W/2+6)*TZ.mh,-20,170,'150,176,255',.5*TZ.k*(1-WE.grau*.9))}
  if(p.strahl&&LI.stufe>1&&tag>.03){
    const re=tzS(-.3,.35,h),li=1-re,ruhig=.8+.2*tzS(.15,.7,tief),R=pcRand(),puls=.5+.5*Math.sin(now/3400);
    const f=(q,a,links)=>{a*=tag*ruhig;if(a<.02)return;da=1;const l=liStrahlen('k'+q.join(),W+46,-52,q[0],q[2],Math.PI*.58,Math.PI*.98,370);if(links)z.setTransform(-.5,0,0,.5,W/2,0);z.globalAlpha=a*(.35+.65*puls);z.drawImage(l[0],-R,0,W+R*2,H);z.globalAlpha=a*(1-.65*puls);z.drawImage(l[1],-R,0,W+R*2,H);if(links)z.setTransform(.5,0,0,.5,0,0)};
    const abend=p.strahl[1]+(LI_ABEND.strahl[1]-p.strahl[1])*TZ.ab;
    f(TZ_MORGEN.strahl,li*TZ.m*TZ_MORGEN.strahl[1],1);f(p.strahl,li*(1-TZ.m)*p.strahl[1],1);
    f(p.strahl,re*(1-TZ.ab)*p.strahl[1],0);f(LI_ABEND.strahl,re*TZ.ab*(1-TZ.r)*abend,0);f(TZ_ROT.strahl,re*TZ.r*abend,0)}
  if(da){g.globalAlpha=1;g.imageSmoothingEnabled=true;g.drawImage(tzFl,0,0,W,H);g.imageSmoothingEnabled=false}}
// Farbige Luft: Multiplizieren allein macht grüne Wiesen nur dunkel, nicht rot
function tzSchleier(k){
  const n=1-nightA()/.62*.75,z=tzSx;let da=0;z.clearRect(0,0,40,30);
  const R=(rgb,a,links)=>{a*=k*n;if(a<.01)return;da=1;const G=z.createLinearGradient(links?0:40,0,links?40:0,30);G.addColorStop(0,`rgba(${rgb},${a})`);G.addColorStop(1,`rgba(${rgb},${a*.45})`);z.fillStyle=G;z.fillRect(0,0,40,30)};
  R('255,150,160',.2*TZ.m,1);R('255,170,80',.13*TZ.g*(1-TZ.r),TZ.h<0);R('255,84,50',.27*TZ.r,0);
  if(da){g.globalCompositeOperation='source-over';g.globalAlpha=1;g.imageSmoothingEnabled=true;g.drawImage(tzSl,0,0,W,H);g.imageSmoothingEnabled=false}}
// Einstellung „Licht: Einfach": nur ein Farbschleier
function tzEinfach(){
  if(lichtAn()||!TZ.an||Math.max(TZ.m,TZ.ab)<.01)return;const n=nightA()/.62,G=g.createLinearGradient(0,0,W,0),a=liHex(liMisch(tzTon('#ffffff',0),'#ffffff',n*.6)),b=liHex(liMisch(tzTon('#ffffff',1),'#ffffff',.35+n*.4));
  G.addColorStop(0,TZ.h<0?a:b);G.addColorStop(1,TZ.h<0?b:a);g.save();g.globalCompositeOperation='multiply';g.fillStyle=G;g.fillRect(0,0,W,H);g.restore()}

/* ---------- Wandernde Schatten von Häusern, Bäumen und Felsen ---------- */
// Der Sonnenweg hat Stufen (TZ_STUFE je Seite). Für jede wird das Schattenbild einmal gemalt, dazwischen wird überblendet.
// Die nächste Stufe entsteht vorab in kleinen Häppchen, damit beim Laufen nichts stockt.
const TZ_STUFE=8;
function*tzSchattenMaler(L,I,p,kx0,ky0){
  const[c,t]=liLein(L.w,L.h);t.imageSmoothingEnabled=false;let n=0;
  for(const d of I.ding){const f=d.f>40?Math.max(.45,40/d.f):1,kx=kx0*f,ky=ky0*f,F=d.y+d.f;t.setTransform(1,0,kx,-ky,d.x-kx*d.f,F+ky*d.f);t.drawImage(d.s,0,0,d.s.width,d.f,0,0,d.s.width,d.f);if(++n%12===0)yield}
  t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='destination-out';for(const d of I.ding)if(!d.bau){t.drawImage(d.s,d.x,d.y);if(++n%24===0)yield}
  t.globalCompositeOperation='source-in';t.fillStyle=p.s[3];t.fillRect(0,0,L.w,L.h);yield;return{c}}
function tzSchattenBild(L,I,p,key,kx,ky,vorab){
  let b=I.sch.get(key);if(!b){if(I.sch.size>3)for(const k of I.sch.keys()){if(I.sch.size<4)break;if(!TZ.braucht.includes(k))I.sch.delete(k)}I.sch.set(key,b={lauf:tzSchattenMaler(L,I,p,kx,ky)})}
  if(b.lauf){const bis=performance.now()+1.2;for(;;){const q=b.lauf.next();if(q.done){b.c=q.value.c;b.lauf=null;break}if(vorab&&performance.now()>bis)return null}}
  if(vorab&&licht2()&&!b.weich){liWeichBild(L,b);return null}
  return b}
// Liste [Schattenbild, Anteil] für den Augenblick
function tzSchatten(L,I,p){
  const s=p.s,ein=(key,kx,ky,v)=>tzSchattenBild(L,I,p,key,kx*s[0]/.72,ky*s[1]/.4,v);
  if(!TZ.an){TZ.braucht=['fest'];return[[tzSchattenBild(L,I,p,'fest',s[0],s[1]),1]]}
  const a=TZ.mond?'m':'s',h=TZ.mond?TZ.mh:TZ.h,x=h*TZ_STUFE,i=Math.floor(x),f=tzS(.2,.8,x-i),bild=(j,v)=>{const q=Math.max(-1,Math.min(1,j/TZ_STUFE));return ein(a+j,TZ.mond?q*.72:q*.92,TZ.mond?.36:.32+.12*Math.abs(q),v)};
  TZ.braucht=[a+i,a+(i+1),a+(i+2)];if(TZ.k<.01)return[];
  const l=[];if(f<.999)l.push([bild(i),1-f]);if(f>.001)l.push([bild(i+1),f]);if(x-i>.35&&i+2<=TZ_STUFE)bild(i+2,1);return l}

/* ---------- Lichter am Abend ---------- */
// Jedes Haus hat seine eigenen Gewohnheiten: Die Fenster gehen nacheinander an, spät in der Nacht nacheinander aus,
// ein paar brennen durch, und einzelne Frühaufsteher machen vor Sonnenaufgang wieder Licht. Ergebnis 0 bis 1.
const tzAnAus=(c,an,aus)=>{if(aus<an&&c<an-40)c+=DAYN;if(aus<an)aus+=DAYN;return tzS(an-.6,an+1.6,c)*(1-tzS(aus-.6,aus+1.6,c))};
function tzFenster(b,x,y){
  const R=lsRnd(x,y,321),haus=b.id==='haus';
  if(!TZ.an){const p=liOrt(S.map),n=nightA();return haus&&R<.35?0:n>.05?1:p.art==='aussen'&&!p.mond?liSprung((liAbend(p)-.35)/.5):0}
  if(haus&&R<.1)return 0;const c=(tzUhr()%DAYN+DAYN)%DAYN,H=lsRnd(b.x0,b.y0,1401),q=n=>lsRnd(x,y,n);let k;
  if(!haus)k=tzAnAus(c,168+H*10+q(1402)*14,8+q(1403)*8);
  else{k=tzAnAus(c,158+H*34+q(1402)*20,q(1403)<.34?4+q(1404)*20:262+q(1404)*100);if(q(1405)<.4)k=Math.max(k,tzAnAus(c,366+q(1406)*24,6+q(1404)*24))}
  // Zieht am Tag ein Gewitter auf, macht mancher schon früher Licht
  return R<.6?Math.max(k,tzS(.6,.95,WE.dunkel)*(1-tzS(.1,.5,tzNacht()))):k}
// Steht jemand vor dem Fenster?
const tzVerdeckt=(b,x,y,w,h,ox,oy)=>!!TZ.liste&&TZ.liste.some(e=>{if(e.bau||e.flach||e.zier&&!e.prop)return false;const X=e.player?P.px:e.x*T,Y=e.player?P.py:e.y*T;return Y>b.y&&Math.abs(X+8-x-w/2)<(e.emblem?8+w/2:11)&&Y-12<y+h&&Y+14>y});
// Alle Fenster im Bild, die gerade leuchten: [x, y, w, h, wie hell, Gebäude]
function tzFensterListe(ox,oy){
  const l=[];if(HS_ORTE.has(S.map))return l;
  for(const b of gebaeude(S.map)){if(!b.licht.length||!gbBewohnt(b.key)||b.x0-ox>W||b.x0+b.c.width<ox||b.y0-oy>H||b.y0+b.c.height<oy)continue;
    b.licht.forEach(([x,y,w,h],i)=>{const k=tzFenster(b,x,y);if(k>.01&&!tzVerdeckt(b,x,y,w,h,ox,oy))l.push([x-ox,y-oy,w,h,k,b,i])})}
  return l}
function tzFensterMalen(l,na){
  for(const[x,y,w,h,k,b,i]of l){g.globalAlpha=k*(.8+.05*Math.sin(now/300+i*2));g.fillStyle=b.id==='kirche'?'#ffd890':'#ffc058';g.fillRect(x,y,w,h);g.fillStyle='#ffe8a8';g.fillRect(x,y,w,1);if(b.id==='haus'){g.fillStyle='#6a4020';g.fillRect(x+(w>>1)-1,y,1,h)}
    if(na>.02){g.globalAlpha=k*na*.13;g.fillStyle='#ffb040';g.fillRect(x-3,y-2,w+6,h+5)}}
  g.globalAlpha=1}
// Straßenlaternen gehen eine nach der anderen an (nur die, die der Tag steuert; die Laternen am Kai brennen immer)
function tzLaternen(list){
  TZ.liste=list;if(!TZ.an||S.map==='bucht'||S.map==='unterstadt')return;const c=(tzUhr()%DAYN+DAYN)%DAYN;
  for(const e of list)if(e.prop==='gasslaterne'){const k=tzAnAus(c,174+lsRnd(e.x,e.y,1411)*18,3+lsRnd(e.x,e.y,1412)*9);e.an=k>.3?1:0;e.hell=k}}
// Löcher in der Dunkelheit: Fenster und Laternen beleuchten den Boden davor (drawNight in welt.js)
function tzLoecher(nc,l,ox,oy){
  const loch=(x,y,rx,ry,k)=>{nc.globalAlpha=k;nc.drawImage(liSchein('0,0,0'),x-rx,y-ry,rx*2,ry*2)};
  for(const[x,y,w,h,k,b]of l)loch(x+w/2,y+h+(b.id==='haus'?5:2),b.id==='haus'?24:20,18,.75*k);
  for(const e of TZ.liste||[])if(e.prop==='gasslaterne'&&e.an)loch(e.x*T-ox+8,e.y*T-oy+2,50,40,.95*(e.hell??1));
  nc.globalAlpha=1}
// Danach der warme Schein auf Boden und Wand
function tzWarm(l,ox,oy,a){
  g.save();g.globalCompositeOperation='lighter';const k0=Math.min(1,a/.62);
  for(const[x,y,w,h,k,b]of l)if(b.id==='haus')liLeuchte(g,x+w/2,y+h+7,19,'255,160,70',.26*k*k0,11);
  for(const e of TZ.liste||[])if(e.prop==='gasslaterne'&&e.an)liLeuchte(g,e.x*T-ox+8,e.y*T-oy+12,36,'255,180,90',.3*k0*(e.hell??1),20);
  g.restore()}

/* ---------- Kampf ---------- */
// Die Uhr steht im Kampf still, darum wird die Stimmung einmal je Kampf festgehalten
function tzKampf(){
  if(B.tz)return B.tz;const an=tzOrt()&&weKampfOrt(kgOrt())&&!['kessel','grab'].includes(kgOrt()),vor={...TZ};if(an)tzStand();
  const z=B.tz=an?{an,m:TZ.m,g:TZ.g,r:TZ.r,n:Math.min(1,nightA()/.62)}:{an:false,m:0,g:0,r:0,n:1};Object.assign(TZ,vor);
  for(const k of'mgr')z[k]=Math.round(z[k]*8)/8;z.stark=Math.max(z.m,z.g*.7,z.r);z.key=z.an&&z.stark?'|'+z.m+z.g+z.r:'';return z}
const weKampfOrt=ort=>WE_DRAUSSEN.has(ort);
// Lichtfarben des Kampfortes zur Tageszeit (liKampf in licht.js)
const tzKampfLicht=new Map();
function tzKampfFarben(ort,p){
  const z=tzKampf();if(!z.key||B.night)return p;const key=ort+z.key;let q=tzKampfLicht.get(key);if(q)return q;if(tzKampfLicht.size>20)tzKampfLicht.clear();
  // Die Bucht ist schon im Abendlicht gemalt
  const w=ort==='bucht'?.35:.8,z2={m:z.m*w,g:z.g*w,r:z.r*w},f=(z.r>=.5?TZ_ROT:z.m>.2&&z.m>=z.g?TZ_MORGEN:LI_ABEND),st=Math.min(1,z.stark);
  q={...p,t:p.t.map((c,i)=>tzTon(c,i===3?1:0,z2)),k:st>.4?[f===TZ_MORGEN?TZ_MORGEN.kante:'255,184,110',p.k[1]]:p.k,
    schein:[...p.schein.map(s=>[...s]),[ort==='bucht'?152:p.q[0][0],20,200,f.sonne[0],f.sonne[1]*.8*st]],strahl:p.strahl&&st>.4&&ort!=='bucht'?[f.strahl[0],p.strahl[1],...p.strahl.slice(2)]:p.strahl};
  tzKampfLicht.set(key,q);return q}
// Himmel im Kampfbild einfärben (drawBG, vor dem Wetter). offen = das Bild hat einen freien Himmel
function tzHimmel(ort,offen){
  const z=tzKampf();if(!z.key)return;const R=pcRand(),st=z.stark*(1-WE.grau*.9)*(ort==='bucht'?.35:1)*(B.night?.95:1),yu=offen?98:84;if(st<.03)return;
  const mix=(a,b,k)=>liHex(liMisch(a,b,k)),v=z.m/(z.m+z.g+z.r||1),r=z.r/(z.g+z.r||1),F=[['#5c74c4','#6e9ad6','#54509c'],['#c49ac8','#d8c0b8','#c0608c'],['#ffb4a0','#ffd68c','#ff8c54'],['#ffe2b0','#ffecb4','#ffc868']].map(([m,g_,r_])=>mix(mix(g_,r_,r),m,v));
  const G=g.createLinearGradient(0,0,0,yu),A=B.night?[.12,.55,.9,.9]:offen?[.8,.84,.88,.8]:[.3,.34,.36,0];[0,.42,.76,1].forEach((k,i)=>{const c=liRgb(F[i]);G.addColorStop(k,`rgba(${c},${(A[i]*st).toFixed(3)})`)});
  g.fillStyle=G;g.fillRect(-R,0,W+R*2,yu)}
