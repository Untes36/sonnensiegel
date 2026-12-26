'use strict';
// Sunseal · Kaelas Rüstungen als Kleid mit Rüstungsteilen: kurzer Rock, Brustpanzer, Hüftplatten, Panzerhandschuhe
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach kaela.js und anime.js, vor bewegung.js).
// Davids Wahl vom 26.12.: Rock knapp über dem Knie, Strumpfhose und hohe Stiefel. Haare und Gesicht bleiben in kaela.js und anime.js.
// Die Vampirgestalt hat ihr eigenes Kleid (vampirbild.js). Kael trägt dieselben Rüstungen wie bisher.

/* ---------- Farben ---------- */
// [Stoff, Metall oder Leder, Zierkante]; Schlüssel ist ar.k, sonst die Art der Rüstung. Fehlt eine neue Rüstung, wird aus ihren Farben etwas Passendes
const KP_FARBE={kette:['#2b49b8','#b4bac8','#e8b23a'],orden:['#cfd9f2','#c4cad6','#e8b23a'],sonne:['#fbf4e2','#ecb93c','#e8b23a'],runen:['#3f7fb4','#8a9ab8','#bfe8ff'],
  leder:['#8a3a34','#7a5534','#d0a050'],nieten:['#4c6a3c','#5e4028','#d0a050'],nacht:['#4a2f86','#4a5070','#7a84a0'],drache:['#a02c20','#5a3030','#e8b23a'],mond:['#5a2f94','#5a5680','#c8ccf0'],blatt:['#3f7a38','#7a5632','#c8a050'],
  greif:['#9a2a2a','#c4b8a0','#e8b23a'],rsglied:['#2b3f86','#8e97aa','#c8ccd8'],glut:['#8a2e1c','#4a444e','#e08a3a'],gwpirsch:['#56763e','#6a4a2a','#c8a86a'],gwreise:['#3e5f94','#8a5a30','#e0b04a'],gwnacht:['#4a5a8c','#343a52','#8a96b8']};
const kpArt=ar=>ar.k&&KP_FARBE[ar.k]?ar.k:ar.gold?'sonne':ar.mond?'mond':ar.blatt?'blatt':ar.t==='leder'&&!ar.k?(ar.studs?'nieten':'leder'):ar.t==='kette'?'kette':ar.trim==='#bfe8ff'?'runen':ar.t==='platte'&&!ar.k&&ar.trim==='#2b49b8'?'orden':'';
const KP_F=new Map();
function kpFarben(ar){const a=kpArt(ar),key=a||[ar.c,ar.trim,ar.cape,ar.tab,ar.t].join();let f=KP_F.get(key);if(f)return f;
  const c=ar.c||'#8d86a0',[tuch,metall,zier]=KP_FARBE[a]||[ar.cape||ar.tab||(heHell(c)<.3?gbMix(c,'#6a5aa0',.5):'#2b49b8'),c,ar.trim||'#e8b23a'],orden=a==='orden';
  KP_F.set(key,f={orden,leder:ar.t==='leder',tuch,metall,zier,unter:orden?'#2b49b8':'#f4eef8',T:heRamp(tuch,'#140c38',ar.gold?'#ffffff':'#ffe8d8'),Me:heRamp(metall,'#1a1034','#ffffff'),Z:heRamp(zier,'#4a2010','#fffbe0'),U:heRamp(orden?'#3f62d0':'#efe8f2',orden?'#140c38':'#4a3a6a','#ffffff')});return f}
/* ---------- Kampffigur ---------- */
const kpFalte=(x,y)=>Math.sin((x-12)*(1.9-(y-21)*.055))*.2;
const kpRuest={
  stoff:ar=>({arm:kpFarben(ar).T}),
  // hintere Rockbahn mit Unterrock
  hinten(M,{w,q,kneel,ph},ar){const f=kpFarben(ar),k=kneel?0:q,s=ph==null?0:Math.sin(ph)*.6*(1-k);
    const Q=bwMix([[11,20],[16.6,20],[20.4,23.6],[23+w*.6+s,28],[24+w+s,31],[14,32]],[[12,20],[17,20],[23,21.4+w],[29.6,23.4-w],[30,27.6],[16,30]],k).map(([x,y])=>[x>17?17+(x-17)*.72:x,20+(y-20)*.62]);
    M.v(Q.map(([x,y],i)=>i>2?[x+.4,y+.6]:[x,y]),f.U,{h:.5,tx:kpFalte});M.v(Q.map(([x,y],i)=>i>2?[x-.4,y-1.6]:[x,y]),f.T,{rand:1,h:.46,tx:kpFalte});
    M.ln(Q[3][0]-.4,Q[3][1]-1,Q[4][0]-.6,Q[4][1]-2,f.Z[4])},
  leib(M,{w,q,kneel,ph},ar){const f=kpFarben(ar),{T,Me,Z,U,leder}=f,k=kneel?0:q,s=ph==null?0:Math.sin(ph)*.5*(1-k),o=k*2.2,un=26.4-k*1.4;
    // Glocke: weißer Rüschenunterrock, darüber der Rock, vorn geteilt
    M.v([[9,21],[16.8,21],[19.4+o,Math.min(25,un-2)],[21.6+o+w*.6+s,un+.6],[5.2+k*1.4+s,un+1],[7,Math.min(25,un-2)]],U,{h:.7,tx:kpFalte});
    for(let x=Math.round(5.4+k*1.4);x<21+o;x++)M.p(x+s,un,U[x%3?6:4],1,2);
    M.v([[12.4,21],[17,21],[19.8+o,Math.min(25,un-2.4)],[22+o+w*.6+s,un-1.4],[17+o*.6+s,un],[13.4+k,un-1.4],[12.4,Math.min(25,un-2.4)]],T,{rand:1,h:.64,tx:kpFalte});
    M.v([[9,21],[11.4,21],[10,25],[8.4+k,un-3],[5.4+k*1.4+s,un-1.6],[7,25]],T,{rand:1,h:.7});
    // Goldsaum an den Kanten
    M.ln(12.4,24,13.4+k,un-2,Z[4]);M.ln(13.4+k,un-2,17+o*.6+s,un-1,Z[4]);M.ln(17+o*.6+s,un-1,21.4+o+w*.6+s,un-2,Z[3]);M.ln(10.2,25,8.6+k,un-3.4,Z[5]);M.ln(8.4+k,un-3.4,5.8+k*1.4+s,un-2.2,Z[4]);
    // Mieder: Stoff an den Seiten, Brustplatte oder Lederkorsett davor
    M.v([[9.2,13.4],[16.4,13.4],[17,16.6],[15.6,19.8],[16.6,22],[9,22],[9.8,19.8],[8.2,16.8]],T,{h:.56});
    const tx=ar.t==='kette'?HE_KETTE:ar.t==='schuppe'||ar.k==='drache'?HE_SCHUPPE:null;
    M.v([[8.8,15],[11.6,14.4],[15.6,15],[16,18],[15,20],[15.6,22],[11.6,24.4],[9,22],[9.8,19.8],[8.4,17]],Me,{rand:1,h:.6,glatt:!leder&&!tx,tx});
    M.k(10.2,16.9,2,1.8,Me,{h:.68,tx});M.k(14,17,2.3,2,Me,{h:.6,tx});if(!leder){M.p(9,16,'#ffffff');M.p(13,16,Me[6],2,1)}
    M.ln(9,14.6,11.6,15.4,Z[5]);M.ln(11.6,15.4,15.6,14.4,Z[4]);
    if(leder){for(let y=17;y<23;y+=2){M.p(11,y,U[6]);M.p(12,y+1,U[4])}}else{M.ln(12,17,12,23,Me[1]);M.ln(11,17,11,23,Me[6])}
    if(ar.studs)for(const[x,y]of[[9,21],[14,19],[14,21]])M.p(x,y,'#f0f0f8');
    // Hüftplatten
    for(const[x,b,h]of[[14,3.4,.62],[7.4,2.4,.7]]){M.v([[x,21],[x+b,20.8],[x+b+.8,23],[x+b*.5,24.6],[x-.5,23]],Me,{rand:1,h,tx});M.ln(x,24,x+b,24,Z[4])}
    M.s([[8.8,21.2,.8],[12,22.2,.9],[16.6,21,.8]],Z,{h:.6});
    if(ar.gold){M.k(11.6,17.4,1.6,1.6,Z,{rand:1,h:.66});M.p(11,17,'#ffffff')}else if(!leder)M.k(12,22,1.1,1.1,ar.glow||f.tuch,{})},
  kragen(M,c,ar){const f=kpFarben(ar);M.v([[9.6,12.6],[14.6,12.2],[15,14],[9.8,14.4]],f.leder?f.T:f.Me,{rand:1,h:.66});M.ln(10,12.6,14.4,12.4,f.Z[5]);if(f.leder)kaPelz(M,heRamp('#8a5a3a','#1e0810','#f0c8a0'),[[14,13.6,17.4,13],[13.4,14,17,15.4],[10,14,7.4,14.6]],.6)},
  // Puffärmel, darüber eine kleine Schulterplatte
  schulter(M,c,ar){const f=kpFarben(ar);M.k(13,17,2.9,2.5,f.T,{rand:1,h:.62,tx:x=>x%2?-.12:.06});M.s([[10.6,19,.6],[13,19.6,.7],[15.4,18.8,.6]],f.U,{h:.7});
    if(f.leder){M.k(13.2,15,2.8,1.6,f.Me,{rand:1,h:.64});M.p(12,15,f.Z[5]);return}
    M.k(13.4,14.8,3.5,2.3,f.Me,{rand:1,h:.66,tx:ar.t==='kette'?null:ar.k==='drache'?HE_SCHUPPE:null});M.s([[10.2,16.2,.6],[13.4,17,.7],[16.8,16,.6]],f.Z,{h:.64});M.p(11,13,'#ffffff',2,1)},
  // Panzerhandschuh mit ausgestellter Stulpe
  stulpe(M,c,ar,[ax,ay],[hx,hy]){const f=kpFarben(ar),d=Math.hypot(hx-ax,hy-ay)||1,ux=(hx-ax)/d,uy=(hy-ay)/d,p=(q,a)=>[ax+(hx-ax)*q-uy*a,ay+(hy-ay)*q+ux*a];
    M.v([p(-.05,-2.4),p(1,-1.4),p(1,1.4),p(-.05,2.4)],f.Me,{rand:1,h:.68,glatt:1});M.ln(...p(0,-2.2),...p(0,2.2),f.Z[5]);if(!f.leder)M.p(...p(.55,-.8),'#ffffff')}
};
/* ---------- Karte ---------- */
// Der Rock endet über dem Knie, darunter laufen die Beine aus laufen.js
function kpKarte(M,o,art,teil){
  if(teil==='hinten')return;
  const ar=o.a||{t:'tunic',c:'#777777'},{T,Me,Z,U}=kpFarben(ar),q=lfSchwung(o),w=lfWehen(o),tx=(x,y)=>Math.sin((x-7.5)*1.7)*.16;
  if(art==='seite'){
    M.v([[5,16],[10.6,16],[12.6+w,20.4],[3.4+q*.5,20.4]],T,{h:.62,tx});for(let x=Math.round(3.4+q*.5);x<12.4+w;x++)M.p(x,20,U[x&1?6:4]);M.ln(3.8+q*.5,19,12+w,19,Z[4]);
    M.v([[5,11],[10.4,11],[9.8,14],[10.4,17],[5,17],[5.4,14]],T,{h:.6});M.v([[4.8,12],[8,12],[7.6,16],[5,16]],Me,{h:.68});M.ln(5,16,10,16,Z[4]);
    M.p(6+q,13,T[4],2,2);M.p(6+q,14,U[5],2,1);M.p(5+q*2,15,Me[5],3,2);M.p(5+q*2,15,Z[5],3,1);M.k(7.4,11.6,1.8,1.3,Me,{rand:1,h:.7});M.p(6,12,Z[5],3,1);return}
  const vorn=art!=='rücken',frei=vorn&&o.seal?(x,y)=>!((x===7||x===8)&&(y===14||y===15)):null;// die vier Punkte des Siegels bleiben frei
  M.v([[4.6,16],[11,16],[13.2+q*.4,20.4],[2.4+q*.4,20.4]],T,{h:.52,tx});for(let x=3;x<13;x++)M.p(x+q*.4,20,U[x&1?6:4]);M.ln(3+q*.4,19,12+q*.4,19,Z[4]);
  if(vorn){M.p(7,17,U[5],2,3);M.p(6,18,Z[5]);M.p(9,18,Z[3])}
  M.v([[4,11],[11.6,11],[11,14],[11.4,16.6],[4.2,16.6],[4.6,14]],T,{h:.62,wo:frei});if(vorn)M.v([[5,12],[11,12],[10.4,16],[5.4,16]],Me,{h:.68,wo:frei});M.ln(4,16,11,16,Z[4]);
  if(vorn){M.p(5,13,Me[6],2,1);M.p(9,13,Me[5],2,1);M.ln(5,11,7,12,Z[5]);M.ln(8,12,10,11,Z[4])}
  for(const x of[4,10]){M.p(x,17,Me[5],2,1);M.p(x+(x<5?0:1),18,Me[3])}
  for(const x of[2.4,12.6]){M.k(x,11.8,1.9,1.4,Me,{rand:1,h:x<5?.72:.6});M.p(x-1,13,T[4],2,2);M.p(x-1,15,U[5],2,1)}
  const[l,re]=lfArme(o);M.p(1,16+l,Me[5],2,2);M.p(12,16+re,Me[4],2,2);M.p(1,16+l,Z[5],2,1);M.p(12,16+re,Z[4],2,1)}
/* ---------- Porträt: Raster wie in anime.js ---------- */
const kpA=a=>{const f=kpFarben(a),me=aMix(f.metall,'#ffffff',.12),g=(M,x0,y0,x1,y1,c=me)=>M.lin(x0,y0,x1,y1,[[0,aMix(c,'#ffffff',.72)],[.28,aMix(c,'#ffffff',.2)],[.5,aMix(c,'#1a1034',.3)],[.62,c],[.8,aMix(c,'#ffffff',.42)],[1,aMix(c,'#1a1034',.45)]]),t=(M,x0,y0,x1,y1,c=f.tuch)=>M.lin(x0,y0,x1,y1,[[0,aMix(c,'#ffffff',.3)],[.4,c],[1,aMix(c,'#140c38',.5)]]);return{...f,me,g,t}};
// Schulterstück aus drei Platten; s = -1 links, 1 rechts
function kpSchulter(M,F,a,s){const f=kpA(a),X=(u,v)=>[334+s*u,v];
  const E=(P,c)=>{M.form(P,c);M.ink([...P,P[0]],3.4,M.INK,1,()=>1)};
  // Puffärmel
  E([X(168,560),X(238,556),X(272,620),X(262,692),X(206,716),X(158,680)],f.t(M,...X(150,560),...X(270,700)));for(const[u,v]of[[186,196],[212,222],[238,248]])M.ink([X(u,590),X(v,640),X(u,704)],2.4,M.INK,.5);
  for(let i=2;i>=0;i--){const d=i*26;E([X(120+d*.5,520+d),X(176+d*.6,500+d),X(236+d*.45,528+d),X(262+d*.2,580+d),X(214+d*.3,590+d),X(150+d*.3,572+d)],f.g(M,...X(120,500+d),...X(262,600+d)));
    M.ink([X(258+d*.2,578+d),X(214+d*.3,588+d),X(152+d*.3,570+d)],7,f.zier,1,()=>1);M.ink([X(258+d*.2,582+d),X(214+d*.3,592+d),X(152+d*.3,574+d)],2,M.INK,1,()=>1)}
  M.ink([X(140,524),X(180,511),X(220,530)],5,'#ffffff',.8)}
function kpBrust(M,F,a){const f=kpA(a),x=M.x,E=(P,c,w=3.4)=>{M.form(P,c);M.ink([...P,P[0]],w,M.INK,1,()=>1)};
  // Stoff unter dem Panzer, hoch bis zum Hals
  E([[278,506],[212,524],[150,556],[168,640],[190,720],[478,720],[500,640],[520,556],[458,522],[390,504],[334,548]],f.t(M,200,500,470,720));
  // Rüschen am Ausschnitt
  for(const s of[-1,1]){const P=[];for(let i=0;i<=8;i++)P.push([334+s*(8+i*16),592-i*4.4-(i%2?9:0)]);M.ink(P,11,M.INK,1,()=>1);M.ink(P,7,'#fffafc',1,()=>1)}
  // Brustplatte
  const B=[[334,604],[262,574],[190,582],[178,650],[204,720],[228,790],[222,850],[334,910],[446,850],[440,790],[464,720],[490,650],[478,582],[406,574]];
  E(B,f.g(M,180,570,490,860),4);
  M.clip(B,()=>{for(const s of[-1,1]){x.fillStyle=M.rad(334+s*72-12,640,90,[[0,'rgba(255,255,255,.62)'],[.5,'rgba(255,255,255,.12)'],[1,'rgba(255,255,255,0)']]);x.fillRect(150,560,370,220);M.ink([[334+s*8,716],[334+s*76,738],[334+s*140,690]],7,M.INK,.34);M.ink([[334+s*70,770],[334+s*74,830],[334+s*54,890]],4,M.INK,.4)}
    if(a.t==='kette')for(let y=0;y<34;y++)for(let i=0;i<26;i++){x.beginPath();x.arc(176+i*13+(y%2)*6.5,580+y*10,5.4,.2,Math.PI-.2);x.strokeStyle='rgba(40,34,70,.55)';x.lineWidth=2.4;x.stroke()}
    if(f.leder)for(const s of[-1,1])M.ink([[334+s*34,600],[334+s*26,760],[334+s*22,900]],3,M.INK,.7,()=>1)});
  M.ink([[186,584],[262,576],[334,606],[406,576],[482,584]],11,M.INK,1,()=>1);M.ink([[186,584],[262,576],[334,606],[406,576],[482,584]],7,f.zier,1,()=>1);
  if(f.leder)for(let y=640;y<880;y+=34){M.ink([[306,y],[362,y+22]],5,'#f4e4c0',1,()=>1);M.ink([[362,y],[306,y+22]],5,'#f4e4c0',1,()=>1)}
  else{M.ink([[334,612],[334,900]],3,M.INK,.7,()=>1);for(const s of[-1,1])M.ink([[334+s*6,760],[334+s*46,742],[334+s*84,768],[334+s*64,800],[334+s*46,780]],6,f.zier,1)}
  // Halsberge
  E([[272,474],[280,532],[334,566],[392,530],[398,470],[384,478],[374,510],[334,532],[294,510],[284,480]],f.leder?f.t(M,270,470,400,560):f.g(M,270,470,400,560));M.ink([[272,474],[284,480],[294,510],[334,532],[374,510],[384,478],[398,470]],5,f.zier,1,()=>1);
  if(!F.seal)a.gold||f.orden?aSiegel(M,334,650,a.gold?34:26):aStein(M,334,598,13,a.glow||({kette:'#4a8aff',leder:'#5ad08a'})[a.t]||'#ff5a6a')}
const kpPortraet=function(M,F){for(const s of[-1,1])kpSchulter(M,F,F.a,s);kpBrust(M,F,F.a);aZier(M,F.a);if(kpA(F.a).leder&&!A_ZIER[F.a.k])for(const s of[-1,1])aPelz(M,s<0?250:414,511,s,'#8a5a3a',120,2);
  if(F.a.blatt)for(const s of[-1,1])for(let i=0;i<6;i++)aBlatt(M,334+s*(100+i*22),522+i*i*1.6,s>0?.3+i*.12:2.84-i*.12,32)};

/* ---------- Einbau ---------- */
HELD.haar.kaela.ruest=kpRuest;HE_KARTE.kaela.kleid=kpKarte;ANIME.kaela.kleid=kpPortraet;
// Schulter- und Gürtelschmuck der besonderen Rüstungen ist für Kaels breite Schultern gemalt: bei ihr kleiner, damit das Kleid zu sehen bleibt
let kpKlein=0;
const kpSchmal=(mal,k,cx,cy)=>function(A,...r){
  if(!kpKlein)return mal(A,...r);
  const B=new Map();mal((x,y,w,h,c)=>{x=Math.round(x);y=Math.round(y);for(let j=0;j<h;j++)for(let i=0;i<w;i++)B.set((x+i)+','+(y+j),c)},...r);
  for(let y=-4;y<36;y++)for(let x=-6;x<34;x++){const c=B.get(Math.round(cx+(x-cx)/k)+','+Math.round(cy+(y-cy)/k));if(c)A(x,y,1,1,c)}};
for(const k of Object.keys(ERUEST)){const e=ERUEST[k];if(e.s)e.s=kpSchmal(e.s,.7,13.2,14.4);if(e.b&&/^gw/.test(k))e.b=kpSchmal(e.b,.72,12,20)}
// Strumpfhose und Stiefel in der Farbe der Rüstung
{const alt=HELD.kampf;HELD.kampf=function(o,...r){if(heId(o)==='kaela'&&!o.vampX&&HELD.haar.kaela.ruest===kpRuest&&o.a){const f=kpFarben(o.a);o={...o,legs:gbMix(f.tuch,'#1a1430',f.orden||o.a.gold?.86:.68),boots:f.leder||o.a.t==='schuppe'?gbMix(f.metall,'#1a1034',.2):f.metall};kpKlein=1;try{return alt.call(this,o,...r)}finally{kpKlein=0}}return alt.call(this,o,...r)}}
{const alt=heKarte;heKarte=function(o,...r){if(heId(o)==='kaela'&&!o.vampX&&o.a){const f=kpFarben(o.a);o={...o,legs:gbMix(f.tuch,'#1a1430',f.orden||o.a.gold?.86:.68),boots:gbMix(f.metall,'#1a1034',.12)}}return alt.call(this,o,...r)}}
