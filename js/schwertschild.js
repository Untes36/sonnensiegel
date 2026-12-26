'use strict';
// Sunseal · Kael mit Schwert und Schild: neue Rüstung, neues Haar, Schilde, Haltungen und fünf Techniken
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach bewegung.js und laufen.js, vor start.js).
/* Der Schild gehört zu Kael und kostet keinen Ausrüstungsplatz: Sein Aussehen richtet sich nach der Rüstung (KS_SCHILD).
   Darum passen alte Spielstände ohne Umbau. Kaela führt weiter die Sense (sense.js) und hat keinen Schild.
   Neue Rüstung für Kael: Farben in KS_FARBE und ein Schild in KS_SCHILD, der Test meldet, was fehlt. */

/* ---------- Farben ---------- */
// [Stoff, Metall oder Leder, Zierkante]
const KS_FARBE={...KP_FARBE,orden:['#2b49b8','#ccd2de','#e8b23a'],sonne:['#c8342c','#f0ead8','#e8b23a'],leder:['#a8a294','#8a5c38','#c8a050'],nieten:['#5a6a4c','#6a4a32','#c8ccd8'],
  blatt:['#3f7a38','#8a6238','#a8e07a'],greif:['#8a2a22','#cfc3aa','#e0a040']};
const KS_F=new Map();
function ksFarben(ar){const a=kpArt(ar),key=a||[ar.c,ar.trim,ar.cape,ar.tab,ar.t].join();let f=KS_F.get(key);if(f)return f;
  const c=ar.c||'#8d86a0',[tuch,metall,zier]=KS_FARBE[a]||[ar.cape||ar.tab||'#2b49b8',c,ar.trim||'#e8b23a'];
  KS_F.set(key,f={a,leder:ar.t==='leder',tuch,metall,zier,T:heRamp(tuch,'#140c38',ar.gold?'#ffe0a0':'#ffe8d8'),Me:heRamp(metall,'#1a1034','#ffffff'),Z:heRamp(zier,'#4a2010','#fffbe0')});return f}

/* ---------- Schilde ---------- */
// f Form (wappen, rund, drachen), c Feld, r Rand, w Wappen, wc Farbe des Wappens, fx Leuchten bei Techniken
const KS_SCHILD={
  '':{f:'wappen',c:'#2b49b8',r:'#c4cad6',w:'sonne',wc:'#ffd050'},
  leder:{f:'rund',c:'#a06a3a',r:'#8a90a0',w:'buckel',wc:'#c8ccd8'},
  nieten:{f:'rund',c:'#6a3a2a',r:'#5a5e6c',w:'nieten',wc:'#d8dce6'},
  kette:{f:'wappen',c:'#2b49b8',r:'#c4cad6',w:'kreuz',wc:'#ffd050'},
  orden:{f:'wappen',c:'#e8ecf6',r:'#2b49b8',w:'sonne',wc:'#e8a820'},
  sonne:{f:'wappen',c:'#c8342c',r:'#f0b83a',w:'sonne',wc:'#ffe27a',gr:1.06},
  runen:{f:'wappen',c:'#3a5a8c',r:'#aebcd6',w:'rune',wc:'#bff4ff',fx:'#8ae0ff'},
  mond:{f:'rund',c:'#2c2748',r:'#c8ccf0',w:'mond',wc:'#f0f2ff',gr:1.06,fx:'#a890ff'},
  blatt:{f:'rund',c:'#7a5632',r:'#5a9a3a',w:'blatt',wc:'#a8e07a',gr:1.06,fx:'#a8e07a'},
  greif:{f:'wappen',c:'#8a2a22',r:'#d8c8a4',w:'schwinge',wc:'#f4e2b0'},
  nacht:{f:'drachen',c:'#2c3044',r:'#7a84a0',w:'stein',wc:'#a070ff',fx:'#a070ff'},
  drache:{f:'drachen',c:'#8a2a24',r:'#d8a040',w:'schuppen',wc:'#ffb040',fx:'#ff9a2a'},
  rsglied:{f:'wappen',c:'#2b3f86',r:'#9aa4b8',w:'kreuz',wc:'#c8ccd8'},
  glut:{f:'drachen',c:'#3a343c',r:'#e08a3a',w:'stein',wc:'#ff8a3a',fx:'#ff9a4a'},
  gwpirsch:{f:'rund',c:'#56763e',r:'#7a5634',w:'buckel',wc:'#c8a86a'},
  gwreise:{f:'wappen',c:'#3e5f94',r:'#a87040',w:'sonne',wc:'#e0b04a'},
  gwnacht:{f:'rund',c:'#343a52',r:'#6a7490',w:'buckel',wc:'#a8b4d4'}
};
const ksVon=ar=>{const a=kpArt(ar||{});return{k:a,...(KS_SCHILD[a]||{...KS_SCHILD[''],c:ar.cape||ar.tab||'#2b49b8',r:ar.trim||ar.c||'#c4cad6'})}};
// In der Vampirgestalt wird auch der Schild dunkel und rot
const KS_VAMP={k:'vampir',f:'drachen',c:'#5a1022',r:'#3a3044',w:'stein',wc:'#ff5a6a',fx:'#ff6a7a'};
const KS_FORM={
  wappen:[[-4.7,-5.6],[0,-6.8],[4.7,-5.6],[4.9,-.6],[3.4,3.8],[0,7.4],[-3.4,3.8],[-4.9,-.6]],
  rund:Array.from({length:14},(_,i)=>[Math.cos(i*Math.PI/7+.2)*5.5,Math.sin(i*Math.PI/7+.2)*5.8]),
  drachen:[[-4.4,-4.6],[-2.6,-5.6],[0,-8],[2.6,-5.6],[4.4,-4.6],[5.2,-1.6],[3.2,3.4],[0,8.6],[-3.2,3.4],[-5.2,-1.6]]};
// p = [Mitte x, y, Neigung in Grad, Breite 0..1 (1 = von vorn)]; kl verkleinert für die Karte
function ksSchild(M,s,p,kl=1){
  const[x,y,w,b]=p,q=(s.gr||1)*kl,c=Math.cos(w*Math.PI/180),n=Math.sin(w*Math.PI/180),T=(u,v)=>{u*=b*q;v*=q;return[x+u*c-v*n,y+u*n+v*c]},F=(k,dx=0)=>KS_FORM[s.f].map(([u,v])=>{const[a,e]=T(u*k,v*k);return[a+dx,e]});
  const R=heRamp(s.r),C=heRamp(s.c),W=heRamp(s.wc,'#4a2010','#ffffff'),P=(u,v,f,a=1,e=1)=>{const[X,Y]=T(u,v);M.p(X,Y,f,a,e)};
  M.v(F(1,1.3),heRamp('#5a3c26'),{rand:1,h:.3});M.v(F(1),R,{rand:1,h:.66});M.v(F(.76),C,{h:.6,tx:s.w==='schuppen'?HE_SCHUPPE:null});
  if(kl<.8){M.p(x,y-.4,W[5]);M.p(x-.6,y-1.4,W[6]);return}
  switch(s.w){
    case'sonne':{const[X,Y]=T(0,-.5).map(Math.round);M.p(X-1,Y-1,W[3],3,3);M.p(X,Y-1,W[5],1,2);M.p(X-1,Y,W[5]);M.p(X,Y,'#ffffff');for(const[i,j]of[[0,-3],[0,3],...(b>.7?[[-3,0],[3,0]]:[])])M.p(X+i,Y+j,W[4]);if(b>.7)for(const[i,j]of[[-2,-2],[2,-2],[-2,2],[2,2]])M.p(X+i,Y+j,W[2]);break}
    case'kreuz':{const[a,e]=T(0,-4.4),[f,h]=T(0,4),[i,j]=T(-3,-1.2),[k,l]=T(3,-1.2);M.ln(a,e,f,h,W[4]);M.ln(i,j,k,l,W[4]);M.p(...T(0,-1.2),W[6]);break}
    case'buckel':M.k(...T(0,0),1.9*Math.max(.7,b),1.9,W,{rand:1,h:.66});P(-.6,-.8,'#ffffff');{const[a,e]=T(-2.6,-3.6),[f,h]=T(-2.6,3.6),[i,j]=T(2.6,-3.6),[k,l]=T(2.6,3.6);M.ln(a,e,f,h,C[2]);M.ln(i,j,k,l,C[1])}break;
    case'nieten':M.k(...T(0,0),1.5,1.5,W,{rand:1,h:.66});for(let i=0;i<6;i++)P(Math.cos(i*1.047)*3.4,Math.sin(i*1.047)*3.4,W[5]);break;
    case'rune':{for(const[u,v]of[[0,-3.4],[0,-2],[0,-.6],[0,.8],[0,2.2],[-1.6,-2],[-2.4,-3],[1.6,-.6],[2.4,-1.8]])P(u,v,W[5]);break}
    case'mond':M.s([T(.8,-3),T(-1.8,-1.6),T(-1.8,1.6),T(.8,3)].map((e,i)=>[...e,i%3?1:.5]),W,{h:.7});P(1.6,0,W[6]);break;
    case'blatt':M.s([T(1.8,-3.2),T(0,-.4),T(-1.6,3)].map((e,i)=>[...e,i===1?1.7:.5]),W,{h:.62});{const[a,e]=T(1,-2.2),[f,h]=T(-1.4,2.8);M.ln(a,e,f,h,W[1])}break;
    case'schwinge':for(let i=0;i<3;i++)M.s([T(2.4,2.6-i*1.7),T(0,1-i*1.8),T(-2.6,-.4-i*1.3)].map((e,j)=>[...e,j===1?.9:.5]),W,{h:.7-i*.05});break;
    case'schuppen':for(const u of[-2.4,0,2.4])P(u,u?-3.4:-4.6,W[5]);M.k(...T(0,.4),1.3,1.6,W,{rand:1,h:.66});break;
    case'stein':M.k(...T(0,-.4),1.5*Math.max(.7,b),2,W,{rand:1,h:.62});P(-.5,-1.4,'#ffffff');for(const v of[-4.4,3.4])P(0,v,R[4]);break}
  const[a,e]=T(-3.9,-3.6),[f,h]=T(-4,-.6);M.ln(a,e,f,h,'#ffffff')
}

/* ---------- Haltungen ---------- */
// h Schwerthand, a Winkel der Klinge, s Schild (siehe ksSchild). Der Schild steht vorn, das Schwert liegt schlagbereit an der Seite.
const KS_POSE={
  idle:{h:[11.6,20.6],a:-26,s:[1.4,19.6,-5,.86]},run:{h:[12,20.4],a:-24,dx:-1,s:[1.6,19,-10,.8]},wind:{h:[14.4,9.6],a:-32,dx:1,s:[1,17.6,-6,.9]},strike:{h:[1.2,19.6],a:-198,dx:-2,s:[7.4,21,14,.6]},
  cast:{h:[3.4,11.6],a:-100,dx:-1,s:[5,22,8,.8]},victory:{h:[4,5.6],a:-90,s:[5,21,4,.9]},guard:{h:[13,19.6],a:-30,s:[1.6,16.4,0,1]},hurt:{h:[12,21],a:-10,dx:2,s:[3.6,20,16,.8]},kneel:{h:[12.4,21],a:52,dy:4,s:[3.4,20.6,-8,.95]},
  // Schildstoß: der Schild schnellt nach vorn, das Schwert bleibt hinten
  stoss:{h:[13.4,18.6],a:-24,dx:-3,s:[-4.4,17.4,-12,1]},
  // ohne Schild: Er ist gerade in der Luft
  wurf:{h:[13,20],a:-30,dx:-2,s:[-2,15,-30,.9]}};
{const alt=bwHaltung;bwHaltung=function(pose,t,u,lk,ge){
  if(!lk.sch&&!lk.ohneSch)return alt(pose,t,u,lk,ge);
  const k=KS_POSE[pose]||KS_POSE.idle,v=alt(pose==='stoss'||pose==='wurf'?'strike':pose,t,u,lk,ge),n=Math.sin(u/((ge||[1680])[0])*Math.PI*2-1),l=Math.sin(u/250*Math.PI*2);
  let[x,y,w,b]=k.s,d=0;
  if(pose==='idle'||!KS_POSE[pose]){v.h=[k.h[0]+.3*n,k.h[1]+.8*n];v.a=k.a+3*n;y+=.7*Math.sin(u/ge[0]*Math.PI*2-.5)}
  else if(pose==='run'){v.h=[k.h[0]+1.2*l,k.h[1]+.6*l];v.a=k.a+8*l;y+=.7*Math.sin(u/125*Math.PI*2)}
  else if(pose==='guard'||pose==='hurt'||pose==='kneel'||pose==='stoss'||pose==='wurf'){v.h=[...k.h];v.a=k.a;if(pose==='hurt')d=Math.exp(-t/130);if(pose==='stoss')d=-Math.exp(-t/160)*1.2}
  else if(pose==='cast'||pose==='victory')y+=.5*n;
  v.s=[x+d*2,y-(d>0?d:0),w+d*8,b];return v}}
// Wer trägt den Schild? Nur Kael als Mensch mit Waffe in der Hand; u.ohneS = der Schild fliegt gerade
const ksTraegt=m=>!!(m&&m.id==='kael'&&S&&!S.fem&&!m.wolfG);
{const alt=lookOf;lookOf=function(m){const l=alt(m);if(!ksTraegt(m)||l.pid!=='kael'||l.wolfX)return l;return m.ohneS?{...l,ohneSch:1}:{...l,sch:l.vampX?KS_VAMP:ksVon(l.a)}}}
{const alt=battle;battle=async function(ids,o){try{return await alt(ids,o)}finally{if(S&&S.party)for(const m of S.party)delete m.ohneS}}}

/* ---------- Kampffigur: Haar und Rüstung ---------- */
const ksPanzer={
  stoff:ar=>{const f=ksFarben(ar);return f.leder?f.T:f.Me},
  // Beinschienen mit Kniekachel; LG wie in helden.js
  bein(M,[,b],ar){const f=ksFarben(ar),hub=b[5]||0,x=b[4]+2.2,k=b[2]+1.4,y=27-hub*.7;
    M.s([[k,y,1.7],[x,29.6-hub,1.7]],f.Me,{rand:1,h:.6});M.k(k-.3,y-.6,1.9,1.5,f.Z,{rand:1,h:.62});M.p(k-1,y-1,f.Z[6])},
  leib(M,{w,q,kneel,ph},ar){const f=ksFarben(ar),{T,Me,Z,leder}=f,s=ph==null?0:Math.sin(ph)*.5*(1-q),un=kneel?25:28.4,tx=ar.t==='kette'?HE_KETTE:ar.t==='schuppe'||ar.k==='drache'?HE_SCHUPPE:null;
    // Beintaschen aus zwei Lagen
    for(const[x,b,h]of[[13.6,4,.44],[7.8,3.2,.6]]){M.v([[x,21.6],[x+b,21.6],[x+b+.9,24.4],[x+b*.5,26.4],[x-.5,24.4]],Me,{rand:1,h,tx});M.ln(x-.2,24,x+b+.4,24,Z[3])}
    // Waffenrock: hinten kurz, vorn eine lange Bahn mit Goldsaum
    M.v([[9.6,21.6],[13.8,21.6],[14.6+q*1.6+w*.3+s,un-.6],[12.2+q*1.4+w*.3+s,un+1],[9.4+q+s,un-.4]],T,{rand:1,h:.62,tx:(x,y)=>Math.sin((x-y*.16)*1.9)*.13});
    if(!kneel){M.ln(9.6+q+s,un-1,12+q*1.4+w*.3+s,un,Z[4]);M.ln(12+q*1.4+w*.3+s,un,14.4+q*1.6+w*.3+s,un-1.4,Z[3])}
    // Kürass mit Mittelgrat, darunter Kette oder Stoff
    M.v([[9,13.6],[16.6,13.6],[17.6,17],[16.4,22.4],[9.2,22.4],[8.2,17.6]],leder?T:Me,{h:.4,tx:leder?null:HE_KETTE});
    M.v([[8.8,14],[12,13.8],[16.2,14],[16.9,17],[15.4,20.6],[11.4,22],[8.9,20.4],[7.9,17]],Me,{rand:1,h:.62,glatt:!tx&&!leder,tx});
    if(!leder){M.ln(11,14.6,11,21,Me[6]);M.ln(12,14.6,12,21,Me[1]);M.p(9,15,'#ffffff',1,2);M.ln(9,20,11,21,Me[1]);M.ln(12,21,15,20,Me[1])}
    else{for(let y=15;y<21;y+=2){M.p(11,y,Z[5]);M.p(12,y+1,Me[1])}M.ln(14,14,9,19,Me[1])}
    if(ar.studs)for(const[x,y]of[[9,17],[14,16],[14,19],[10,20]])M.p(x,y,'#f0f0f8');
    M.ln(9,13.8,16,13.8,Z[5]);
    if(ar.gold){M.k(11.6,17.4,2,2,Z,{rand:1,h:.66});M.p(11,17,'#ffffff')}
    M.s([[8.8,22,.8],[12.4,22.6,.9],[16.8,21.8,.8]],heRamp('#5a3a24'),{h:.55});M.k(11.6,22.4,1.2,1.1,Z,{h:.66})},
  // Schulterstück aus drei Platten
  schulter(M,c,ar){const f=ksFarben(ar);
    if(f.leder){M.k(13.2,17,2.7,2.3,f.T,{rand:1,h:.6});M.k(13.4,15.2,3.5,2.3,f.Me,{rand:1,h:.64});M.s([[10.2,16.4,.5],[13.4,17.2,.6],[16.8,16.2,.5]],f.Z,{h:.6});return}
    const tx=ar.k==='drache'?HE_SCHUPPE:null;M.k(13.6,18,3.1,2,f.Me,{rand:1,h:.5,tx});M.k(13.6,16.4,3.9,2.4,f.Me,{rand:1,h:.56,tx});M.k(13.4,14.8,4.3,2.7,f.Me,{rand:1,h:.68,tx});
    M.s([[9.4,16,.55],[13.4,17.4,.65],[17.6,15.8,.55]],f.Z,{h:.64});M.p(11,13,'#ffffff',3,1)},
  stulpe(M,c,ar,[ax,ay],[hx,hy]){const f=ksFarben(ar),d=Math.hypot(hx-ax,hy-ay)||1,ux=(hx-ax)/d,uy=(hy-ay)/d,p=(q,a)=>[ax+(hx-ax)*q-uy*a,ay+(hy-ay)*q+ux*a];
    M.v([p(-.05,-2.2),p(1,-1.5),p(1,1.5),p(-.05,2.2)],f.Me,{rand:1,h:.64,glatt:1});M.ln(...p(0,-2),...p(0,2),f.Z[5])}
};
HELD.haar.kael.panzer=ksPanzer;
// Seiten kurz und dunkler, oben volles Haar: in breiten Büscheln nach hinten gekämmt, die Spitzen stehen hinten ab
HELD.haar.kael.hinten=(M,{h,w,z})=>{
  M.s([[15,7,2.2],[16.6+z*.3,11,1.6],[17.2+z*.8+w*.4,14.6-z*.4,.5]],h,{h:.34});};
HELD.haar.kael.vorn=(M,{h,w,z,o})=>{
  const d=heRamp(gbMix(o.hair,'#7a4a14',.42),'#3a1038','#fff0c0'),zu=(x,y,s=1)=>[x+(z*.7+w*.45)*s,y-Math.max(0,z)*.5*s];
  M.k(14.2,6.2,3.9,4.4,d,{h:.46,tx:(x,y)=>(x+y*2)%3===0?-.1:0});M.s([[12.8,6,1],[13,8.6,.8],[12.8,10,.5]],d,{h:.44});
  for(const[P,g]of[[[[12,4.8,1.2],[16,5,1.9],[18.8,7.6,1.5],[...zu(19.8,11.6),.5]],.12],[[[10.4,3.8,1.3],[15,2.4,2.1],[19.4,4.2,1.6],[...zu(21.8,7.8),.5]],.2],
    [[[8.2,3.2,1.3],[12.6,.2,2.2],[18,.8,1.7],[...zu(21.8,3),.5]],.28],[[[6.2,3.4,1.1],[7.6,-.6,1.9],[13.6,-2.2,1.8],[...zu(19,-1.4),.5]],.34]])M.s(P,h,{rand:1,h:.57,glanz:[.42,g,.16]});
  // eine lose Strähne in der Stirn
  M.s([[6.8,2.4,.8],[4.6,3.4,.7],[3.8,5.4,.6],[4.6,7,.5]],h,{h:.62});
};
// Beine und Stiefel in der Farbe der Rüstung
{const alt=HELD.kampf;HELD.kampf=function(o,...r){if(o.pid==='kael'&&o.a&&!o.vampX){const f=ksFarben(o.a);o={...o,legs:gbMix(f.tuch,'#1a1430',.62),boots:gbMix(f.metall,'#1a1034',.3)}}return alt.call(this,o,...r)}}

/* ---------- Karte ---------- */
// Schulterstücke, Waffenrock und Schild über der Figur aus build() und sideBuild(); das Schwert liegt darüber
HE_KARTE.kael={l:9,glatt:1,mehr(M,o,art){
  if(!o.a||o.vampX||o.wolfX)return;const f=ksFarben(o.a),{T,Me,Z}=f,q=lfSchwung(o),[la]=lfArme(o);
  if(art==='seite'){
    M.v([[5,16.6],[9,16.6],[9.6+q*.6,20.6],[4.8+q*.6,20.6]],T,{h:.62});M.ln(5+q*.6,20,9+q*.6,20,Z[4]);M.ln(5,17,10,17,Z[3]);
    M.k(6.8,12,2.3,1.8,Me,{rand:1,h:.68});M.ln(5,13,8,13,Z[5]);
    if(o.sch)ksSchild(M,o.sch,[8.8+q*.8,16.4,4*q,.84],.66);return}
  if(art!=='rücken'){
    M.v([[6,17],[10,17],[10+q*.4,20.8],[6+q*.4,20.8]],T,{h:.62});M.ln(6+q*.4,20,9+q*.4,20,Z[4]);
    M.p(5,13,Me[6],2,1);M.p(5,17,Z[4],6,1)}
  for(const x of[2.7,12.3]){M.k(x,12.2,2.2,1.7,Me,{rand:1,h:x<5?.72:.6});M.ln(x-1.4,13.4,x+1.4,13.4,Z[4])}
  if(o.sch)ksSchild(M,o.sch,[1.8,16.8+la*.6,0,.95],.7)}};
{const alt=heKarte;heKarte=function(o,...r){if(o.pid==='kael'&&o.a&&!o.vampX&&!o.wolfX){const f=ksFarben(o.a);o={...o,a:{...o.a,shield:null},legs:gbMix(f.tuch,'#1a1430',.62),boots:gbMix(f.metall,'#1a1034',.3)}}return alt.call(this,o,...r)}}

/* ---------- Porträt: Raster wie in anime.js ---------- */
const ksA=a=>{const f=ksFarben(a),me=aMix(f.metall,'#ffffff',.1);return{...f,me,g:(M,x0,y0,x1,y1,c=me)=>M.lin(x0,y0,x1,y1,[[0,aMix(c,'#ffffff',.7)],[.26,aMix(c,'#ffffff',.2)],[.5,aMix(c,'#1a1034',.28)],[.62,c],[.8,aMix(c,'#ffffff',.36)],[1,aMix(c,'#1a1034',.45)]]),
  t:(M,x0,y0,x1,y1,c=f.tuch)=>M.lin(x0,y0,x1,y1,[[0,aMix(c,'#ffffff',.3)],[.4,c],[1,aMix(c,'#140c38',.5)]])}};
function ksPortraet(M,F){
  const a=F.a,f=ksA(a),x=M.x,E=(P,c,w=3.4)=>{M.form(P,c);M.ink([...P,P[0]],w,M.INK,1,()=>1)},rand=(P,w=7,c=f.zier)=>{M.ink(P,w+3.4,M.INK,1,()=>1);M.ink(P,w,c,1,()=>1)};
  // Stoff, darüber der Kürass mit Mittelgrat
  E([[258,508],[176,528],[110,570],[120,680],[548,680],[558,570],[492,528],[410,508],[334,560]],f.t(M,150,510,520,680));
  const B=[[334,566],[262,540],[196,548],[180,600],[186,690],[482,690],[488,600],[472,548],[406,540]];E(B,f.leder?f.t(M,190,540,480,680,f.me):f.g(M,180,540,490,680),4);
  M.clip(B,()=>{M.ink([[334,566],[334,690]],4,M.INK,.75,()=>1);for(const s of[-1,1]){M.ink([[334+s*6,572],[334+s*7,690]],3,'#ffffff',.55,()=>1);x.fillStyle=M.rad(334+s*78-10,590,70,[[0,'rgba(255,255,255,.55)'],[1,'rgba(255,255,255,0)']]);x.fillRect(180,530,310,170)}
    if(a.t==='kette')for(const s of[-1,1])for(let r=0;r<9;r++)for(let i=0;i<8;i++){x.beginPath();x.arc(334+s*(72+i*11+(r%2)*5),548+r*9,5,.2,2.9);x.strokeStyle='rgba(40,40,74,.6)';x.lineWidth=2;x.stroke()}
    if(a.k==='drache'||a.t==='schuppe')for(let r=0;r<8;r++)for(let i=0;i<16;i++){x.beginPath();x.arc(180+i*21+(r%2?10:0),548+r*14,11,.05,3.09);x.strokeStyle=M.INK;x.lineWidth=2;x.stroke()}
    if(f.leder)for(let y=580;y<680;y+=22){M.ink([[316,y],[352,y+13]],4.4,'#f0e0bc',1,()=>1);M.ink([[352,y],[316,y+13]],4.4,'#f0e0bc',1,()=>1)}});
  rand([[196,550],[262,542],[334,568],[406,542],[472,550]],6);
  // Halsberge
  E([[246,474],[236,512],[334,560],[432,512],[422,472],[388,506],[334,524],[282,508]],f.leder?f.t(M,240,470,430,560):f.g(M,240,470,430,560));rand([[240,510],[334,555],[428,510]],4);
  // drei Platten je Schulter, die oberste mit Kamm
  for(const s of[-1,1]){const X=(u,v)=>[334+s*u,v];
    for(let i=2;i>=0;i--){const d=i*25,k=i*7,P=[X(106+k,536+d),X(140+k,506+d),X(206+k,502+d),X(258+k,536+d),X(280+k*.6,592+d),X(222+k,586+d),X(150+k,576+d)];
      E(P,f.leder?f.t(M,...X(110,505+d),...X(270,600+d),f.me):f.g(M,...X(s<0?250:110,505+d),...X(s<0?110:270,600+d)));rand([X(116+k,564+d),X(150+k,573+d),X(222+k,583+d),X(276+k*.6,589+d)],5)}
    if(!f.leder){M.ink([X(124,532),X(158,514),X(204,512)],5,'#ffffff',.85);E([X(112,520),X(128,486),X(164,472),X(158,500),X(140,524)],f.g(M,...X(110,480),...X(164,520)),3)}
    if(a.mond){const[u,v]=X(196,546);x.beginPath();x.arc(u,v,17,.6,5.4);x.arc(u+7,v-2,12,5.1,.9,true);x.closePath();x.fillStyle=a.mond;x.fill();x.lineWidth=2.2;x.strokeStyle=M.INK;x.stroke()}}
  aZier(M,a);if(a.blatt)for(const s of[-1,1])for(let i=0;i<6;i++)aBlatt(M,334+s*(100+i*24),516+i*i*1.6,s>0?.3+i*.12:2.84-i*.12,34);
  if(a.gold)aSiegel(M,334,600,15)}
ANIME.kael.kleid=ksPortraet;ANIME.kael.brauf='#7a4c14';
ANIME.kael.hinten=(M,q)=>{M.form([[212,330],[196,220],[226,112],[330,62],[436,108],[468,220],[448,340],[430,400],[238,400]],q.tief);
  for(const s of[-1,1])M.locks([[[334+s*104,230],[334+s*122,300],[334+s*120,356],[334+s*146,408],46],[[334+s*92,290],[334+s*104,350],[334+s*98,398],[334+s*118,440],42]],q,{h:1,n:9})};
ANIME.kael.vorn=(M,q,F)=>{
  aKappe(M,q,[[212,300],[194,226],[206,152],[250,107],[330,85],[410,97],[460,147],[474,226],[456,300],[442,244],[424,206],[388,182],[336,176],[282,184],[244,212],[226,256]]);
  // kurze Seiten vor den Ohren
  M.locks([[[222,210],[210,250],[216,290],[212,326],30],[[446,208],[458,250],[450,290],[456,326],30]],q,{n:7});
  // breite Bahnen, vom Ansatz schräg nach hinten über den Kopf gelegt
  const P={n:11,pr:t=>Math.min(1,.5+t*1.6)*Math.pow(1-t,.45)};
  M.locks([[[232,240],[202,206],[190,164],[214,117],46],[[250,214],[212,172],[214,120],[270,82],54]],q,P);
  if(!F||!F.h)M.locks([[[432,232],[462,214],[482,250],[474,318],40],[[420,212],[462,177],[492,206],[490,268],46],[[398,196],[440,147],[482,157],[494,214],54],[[368,188],[404,117],[456,115],[486,157],60],
    [[338,186],[350,100],[410,78],[464,110],64],[[306,190],[300,100],[352,60],[424,73],66],[[276,200],[250,120],[290,65],[366,53],64]],q,P);
  M.glanz(q,{y:200,ry:74,rx:104,a:1.12,b:.76,al:.7});
  // lose Strähnen in der Stirn
  M.locks([[[300,184],[262,200],[244,244],[252,300],28],[[306,182],[284,210],[276,244],[286,276],18]],q,{n:4,iw:2.2})};

/* ---------- Techniken: Kael lernt sie nach Stufe, gleich in welchem Bund ---------- */
Object.assign(SK,{
  schildstoss:{n:'Schildstoß',mp:5,t:'en',d:'Kael rammt den Gegner mit dem Schild. Schwächt seinen Angriff für 2 Runden und unterbricht angekündigte Angriffe doppelt so leicht.'},
  konterstellung:{n:'Konterstellung',mp:6,t:'self',d:'3 Runden lang erleidet Kael weniger Schaden und schlägt nach jedem Treffer zurück.'},
  schildwurf:{n:'Schildwurf',mp:11,t:'all',d:'Der Schild fliegt durch alle Gegner und trifft sie auf dem Rückweg noch einmal.'},
  bollwerk:{n:'Bollwerk',mp:12,t:'party',d:'3 Runden lang fängt Kael ein Drittel des Schadens der anderen ab. Seine Abwehr steigt.'},
  dreischlag:{n:'Schild und Klinge',mp:13,t:'en',d:'Hieb, Schildschlag, Hieb: drei Treffer ohne Pause.'}
});
SK_ART.hilfe.push('konterstellung','bollwerk');
const KS_LERN=[['schildstoss',3],['konterstellung',6],['schildwurf',9],['bollwerk',12],['dreischlag',15]];
{const alt=lernListe;lernListe=function(m){const L=alt(m);
  if(!m||m.id!=='kael'||!S||S.fem||!L)return L;
  return[...L,...KS_LERN].sort((a,b)=>(a[0]==='analyse')-(b[0]==='analyse')||a[1]-b[1])}}
Object.assign(WK,{wehr:{n:'Konterstellung',gut:1,i:'konter'},bollwerk:{n:'Kael schützt',gut:1,i:'bollwerk'}});
Object.assign(WK_B,{
  konter:['w.......w','hw.....wh','.hw...wh.','..hw.wh..','...hwh...','..gwhwg..','.gg...gg.','G.g...g.G','G.......G'],
  bollwerk:['ggggggggg','gbbbwbbBg','gbbbwbbBg','gwwwwwwwg','gbbbwbbBg','.gbbwbBg.','..gbwBg..','...gwg...','....g....']});
const KS_WEHR=.7,KS_WALL=1/3;
{const alt=bufM;bufM=function(u,t,mag){return alt(u,t,mag)*(t.buf&&t.buf.wehr?KS_WEHR:1)}}
// Bollwerk: Ein Drittel des Schadens geht auf Kael. Wer schon von Nox bewacht wird, bekommt nicht beides.
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(B&&!isEnemy&&dmg>2&&!o.poison&&!o.treu&&t.buf&&t.buf.bollwerk&&!t.buf.treu){const k=B.pa.find(m=>m.id==='kael'&&m.hp>0&&m!==t);
    if(k){const h=Math.round(dmg*KS_WALL);dmg-=h;hurt(k,Math.max(1,Math.round(h*(k.buf&&k.buf.def?.6:1))),0,{treu:1});if(!B)return}}
  return alt(t,dmg,isEnemy,o)}}
// Konterstellung: Gegenschlag nach dem Zug des Angreifers; ein Schmuckstück mit Gegenangriff löst dann nicht zusätzlich aus
{const alt=konter;konter=async function(e){
  const m=B&&B.pa.find(m=>m.hp>0&&m.buf&&m.buf.wehr&&m.hitT===B.tid&&!(m.sts&&m.sts.schlaf));
  if(m&&e.hp>0){m.hitT=null;note(`${m.n}: Gegenangriff!`);
    await meleeP(m,e,async()=>{ksGegenhieb(m,e);hurt(e,phys(m,e,1.1).d,1)});quiet();await afterHit(e);if(!B)return}
  return alt(e)}}
// Der Auto-Knopf: ein angekündigter Angriff wird mit dem Schild gestört
{const alt=autoCmd;autoCmd=function(m){const c=alt(m);
  return c&&c.type==='atk'&&c.t&&c.t.plan&&m.id==='kael'&&ksTraegt(m)&&!m.vampG&&m.mp>=SK.schildstoss.mp&&skillsOf(m).includes('schildstoss')?{type:'sk',k:'schildstoss',t:c.t}:c}}

/* ---------- Der Schild als Bild: im Flug und als Lichtgestalt ---------- */
const ksSchildVon=u=>u&&u.vampG?KS_VAMP:ksVon(u&&u.eq&&EQ[u.eq.a]||null),ksFx=u=>ksSchildVon(u).fx||'#9ad0ff',KS_BILD=new Map();
// 32x32, Mitte des Schilds auf 16/16
function ksBild(s){const key=JSON.stringify(s);let c=KS_BILD.get(key);if(c)return c;
  c=document.createElement('canvas');c.width=c.height=32;const z=c.getContext('2d'),L=[],M=heBlatt(L);ksSchild(M,s,[12,16,0,1]);M.leeren();
  for(const[x,y,w,h,f]of L){z.fillStyle=f;z.fillRect(Math.round(x+4),Math.round(y),w,h)}
  KS_BILD.set(key,c);return c}
// Fliegt den Weg weg(q) = [x, y] entlang und dreht sich dabei wie eine Scheibe
async function ksFlug(ms,weg,u,{je=null,ease=EASE.l,dreh=5}={}){if(!B)return;const s=ksSchildVon(u),bild=ksBild(s),col=ksFx(u),alt=[];
  const e={t0:T0(),ms:1e6,draw(){if(!e.p)return;g.save();g.globalCompositeOperation='lighter';
    for(let i=1;i<alt.length;i++){const[a,b]=alt[i-1],[x,y]=alt[i],q=i/alt.length;for(const[f,c,al]of[[15,col,.16],[8,col,.38],[2.4,'#ffffff',.6]]){g.globalAlpha=q*al;g.strokeStyle=c;g.lineCap='round';g.lineWidth=f*q+.3;g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke()}}
    tkSchein(e.p[0],e.p[1],24,col,.6);g.restore();
    g.save();g.translate(e.p[0],e.p[1]);g.rotate(e.q*dreh*Math.PI*2);g.scale(1.5,1.5);g.imageSmoothingEnabled=false;g.drawImage(bild,-16,-16);g.restore()}};
  B.eff.push(e);try{await anim(ms,q=>{e.q=q;e.p=weg(q);alt.push(e.p);if(alt.length>14)alt.shift();if(je)je(q,e.p)},ease)}finally{e.ms=0}}
// Großer Schild aus Licht in der Form des getragenen Schilds
function ksGeist(s,x,y,k,a,col){if(a<=0)return;const F=f=>KS_FORM[s.f].map(([u,v])=>[u*k*f,v*k*f]);g.save();g.translate(x,y);
  g.globalAlpha=a*.3;ulVieleck(F(1.16),col);g.globalAlpha=a*.85;ulVieleck(F(1),col);g.globalAlpha=a*.7;ulVieleck(F(.84),'#16204a');g.globalAlpha=a*.45;ulVieleck(F(.76),col);
  g.globalAlpha=a;ulVieleck([[-.7*k,-4.4*k],[.7*k,-4.4*k],[.5*k,4.8*k],[-.5*k,4.8*k]],'#ffffff');ulVieleck([[-3.2*k,-1.9*k],[3.2*k,-1.9*k],[3.2*k,-.7*k],[-3.2*k,-.7*k]],'#ffffff');g.restore()}
const ksGegenhieb=(m,e)=>{const[x,y]=eC(e),c=ksFx(m);tkHieb(x,y,-.6,34,c,5,380);tkStern(x,y,26,'#ffffff',6,320);tkFunken(x,y,16,['#ffffff',c],{vmax:160,g:80})};
const ksSchritt=(u,p,ms,von,bis,r=0)=>{u.pose=p;const x0=u.ox||0,r0=u.rot||0;return anim(ms,k=>{u.ox=x0+von+(bis-von)*k;u.rot=r0+(r-r0)*k},EASE.o)};

/* ---------- Wirkungen ---------- */
Object.assign(HK_PSK,{
  async schildstoss(u,c){const t=retarget(c.t);if(!t)return;u.run=1;await lbHin(u,eF(t)[0]+t.s*13+20,eF(t)[1],280);u.run=0;
    await ksSchritt(u,'guard',150,0,9,.1);await sleep(60);await ksSchritt(u,'stoss',75,0,-22,-.12);
    const{d,c:cr}=phys(u,t,.8),v=d?d+Math.round(u.st.def*.6*(t.guard?.5:1)):0;hurt(t,v,1,{crit:cr,heavy:1});
    if(v&&t.hp>0){planTreffer(t,v);const[x,y]=eC(t);setBuf(t,'schwach',2);fx(x,y-t.s*10-8,'Angriff ↓','#d0c0ff')}
    await sleep(320);await lbHeim(u);quiet();await afterHit(t)},
  async konterstellung(u){await castP(u,ksFx(u));u.pose='guard';const[x,y]=pC(u);setBuf(u,'wehr',3);fx(x,y-20,'Konterstellung','#cfe4ff');sfx('heal');await sleep(620);await uncastP(u);u.pose=null;quiet()},
  async schildwurf(u){const ts=aliveEn().sort((a,b)=>eC(b)[0]-eC(a)[0]);await ksSchritt(u,'guard',200,0,12,.16);await sleep(90);
    u.pose='wurf';u.ohneS=1;sfx('blip');anim(90,k=>{u.ox=12-26*k;u.rot=.16-.34*k},EASE.i);
    const h=pC(u),a=[h[0]-14,h[1]-2],P=[a,...ts.map(eC),[-26,eC(ts[ts.length-1])[1]-12]],L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
    const G=L[L.length-1],Q=L.map(l=>l/G),ort=q=>{let i=1;while(i<P.length-1&&q>Q[i])i++;const f=(q-Q[i-1])/Math.max(.001,Q[i]-Q[i-1]);return[P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f]};
    let n=0;const schlag=t=>{if(t.hp>0){shake(4,150);hurt(t,phys(u,t,.62).d,1,{heavy:1})}};
    await ksFlug(480+ts.length*70,ort,u,{je:q=>{while(n<ts.length&&q>=Q[n+1])schlag(ts[n++])}});while(n<ts.length)schlag(ts[n++]);
    // Er prallt am Rand ab und kommt durch die Reihen zurück
    const R=ts.slice().reverse(),E=P[P.length-1];n=0;tkRing(4,E[1],26,ksFx(u),320,1,3);sfx('hit');anim(260,k=>{u.rot=-.18*(1-k)});
    await ksFlug(560+ts.length*40,q=>[E[0]+(a[0]-E[0])*q,E[1]+(a[1]-E[1])*q+Math.sin(q*Math.PI)*16],u,{dreh:-5,je:(q,p)=>{while(n<R.length&&p[0]>=eC(R[n])[0])schlag(R[n++])}});while(n<R.length)schlag(R[n++]);
    delete u.ohneS;u.pose='guard';sfx('ok');tkRing(a[0],a[1],20,ksFx(u),320,1,3);tkStern(a[0],a[1],16,'#ffffff',5,260);await sleep(200);await lbHeim(u,200);quiet();await kuAlle(ts)},
  async bollwerk(u){await castP(u,ksFx(u));u.pose='guard';
    for(const m of alivePa()){const[x,y]=pC(m);if(m===u)setBuf(m,'def',3);else setBuf(m,'bollwerk',3);fx(x,y-20,m===u?'Abwehr ↑':'Kael schützt','#cfe4ff');await sleep(90)}
    sfx('heal');await sleep(560);await uncastP(u);u.pose=null;quiet()},
  async dreischlag(u,c){const t=retarget(c.t);if(!t)return;
    await meleeP(u,t,async()=>{hurt(t,phys(u,t,.75).d,1);await sleep(150);
      if(t.hp>0){await ksSchritt(u,'guard',80,0,6,.1);await ksSchritt(u,'stoss',60,0,-14,-.1);hurt(t,phys(u,t,.85).d,1,{heavy:1});await sleep(170)}
      if(t.hp>0){await ksSchritt(u,'wind',130,0,12,.16);await sleep(70);await ksSchritt(u,'strike',60,0,-14,-.2);zoom(...eC(t),.18,480);shake(8,360);hurt(t,phys(u,t,1.1).d,1,{heavy:1})}},{hold:380});quiet();await afterHit(t)}
});

/* ---------- Aussehen ---------- */
Object.assign(TK,{
  schildstoss:{start(){tkGrund('#0c1838',.4,1300)},
    trifft(t,x,y,n,z){const s=ksSchildVon(z.u),c=ksFx(z.u),f=eF(t)[1],k=2.1+t.s*.5;kfWelle(x,y,92*kfS(t),460,.1);
      tkBild(560,q=>ksGeist(s,x+12-EASE.o(q)*16,y,k*(.6+.7*EASE.o(Math.min(1,q*2.4))),1-ulK(q,.35,1),c),{hell:1});
      for(let i=0;i<3;i++)tkBild(420,q=>{g.globalAlpha=1-q;g.strokeStyle=i?c:'#ffffff';g.lineWidth=5*(1-q)+.4;g.beginPath();g.ellipse(x+6-i*12-q*16,y,(6+q*10)*(1-i*.1),(14+q*30)*(1+t.s*.1),0,0,7);g.stroke()},{hell:1,warten:i*50});
      tkRing(x,f,54,'#ffffff',520,.32,5);kfStaub(x,f,Math.round(10*KF.q),90,['#8a7a68','#c8b8a0','#4a4038'],14);tkStern(x,y,46,'#ffffff',9,400);kfFunken(x,y,26,['#ffffff',c,'#ffe9a0'],{w:Math.PI,st:.9})}},
  konterstellung:{z:6,vor(z){const u=z.u,[x,y]=pC(u),c=ksFx(u),s=ksSchildVon(u);tkGrund('#0c1430',.5,1700);kfHuelle(x,y,['#ffffff',c,'#2a4a9a'],1350);
      // Zwei Klingen kreuzen sich hinter dem Schild
      tkBild(1350,k=>{const q=EASE.o(ulK(k,.04,.26)),a=ulA(k,.1,.25);for(const v of[-1,1]){g.save();g.translate(x-2,y-34);g.rotate(v*(.75+(1-q)*1.6));g.globalAlpha=a;ulVieleck([[-1.8,13],[-1.5,-15],[0,-20],[1.5,-15],[1.8,13]],c);ulVieleck([[-.7,12],[-.5,-14],[0,-18],[.5,-14],[.7,12]],'#ffffff');ulVieleck([[-5.4,11],[5.4,11],[5.4,13],[-5.4,13]],'#ffd050');g.restore()}
        ksGeist(s,x-2,y-34,1.15*q,a*.95,c)},{});
      tkSpaeter(330,()=>{tkStern(x-2,y-34,34,'#ffffff',8,420);tkFunken(x-2,y-34,16,['#ffffff',c,'#ffd050'],{vmax:130,g:60})});return 520}},
  schildwurf:{start(){tkGrund('#0c1838',.45,2300)},
    trifft(t,x,y,n,z){const c=ksFx(z.u),r=n>=z.ts.length;tkHieb(x,y,r?.3:-.12,38,c,5,380);tkBogen(x,y,20+t.s*4,r?-2.4:.7,r?2.4:-4.1,8,c,360);tkRing(x,y,32,'#ffffff',360,1,3);tkStern(x,y,32,'#ffffff',7,340);kfFunken(x,y,16,['#ffffff',c,'#ffe9a0'],{w:r?0:Math.PI,st:.9});if(!r)kfWelle(x,y,58,380,.07)}},
  bollwerk:{z:8,vor(z){const u=z.u,s=ksSchildVon(u),c=ksFx(u),L=alivePa().map(pF),Y0=Math.min(...L.map(p=>p[1])),Y1=Math.max(...L.map(p=>p[1])),X0=Math.min(...L.map(p=>p[0])),X1=Math.max(...L.map(p=>p[0]));tkGrund('#0c1430',.6,2200);
      const N=4,P=i=>[X0-26+(X1-X0)*i/(N-1),Y0-14+(Y1-Y0)*i/(N-1)];
      tkBild(1900,k=>{const a=ulA(k,.1,.22);g.globalAlpha=a*.35;const[A,E]=[P(0),P(N-1)],h=44*EASE.o(ulK(k,.1,.35));ulVieleck([[A[0]-10,A[1]+18],[A[0]-10,A[1]+18-h],[E[0]+10,E[1]+18-h],[E[0]+10,E[1]+18]],c)},{hell:1});
      for(let i=0;i<N;i++)tkBild(1800,k=>{const[x,y]=P(i),q=EASE.o(ulK(k,0,.16)),f=1-q;ksGeist(s,x,y-f*70+Math.sin(now/240+i)*.8,2.3,ulA(k,.1,.22)*.95,c)},{warten:i*85});
      for(let i=0;i<N;i++)tkSpaeter(150+i*85,()=>{const[x,y]=P(i);tkRing(x,y+18,30,c,460,.32,4);tkFunken(x,y+16,10,['#ffffff',c,'#ffd050'],{ang:-Math.PI/2,spread:1.2,vmin:40,vmax:130,g:160});shake(3,120)});return 760}},
  dreischlag:{anlauf(z){tkMit(z.u,ksFx(z.u));tkGrund('#101a44',.5,1900)},
    trifft(t,x,y,n,z){const s=ksSchildVon(z.u),c=ksFx(z.u),f=eF(t)[1];
      if(n===0){kfSichel(x,y,.5,1,['#ffffff','#ffe9a0',c],kfS(t)*.8,520);tkHieb(x,y,.75,40,'#ffe9a0',6,460);kfFunken(x,y,16,['#ffffff','#ffd050'],{});return}
      if(n===1){tkBild(480,q=>ksGeist(s,x+8-EASE.o(q)*12,y,(1.7+t.s*.45)*(.7+.5*EASE.o(Math.min(1,q*2.4))),1-ulK(q,.3,1),c),{hell:1});tkRing(x,y,44,c,420,1,5);tkStern(x,y,36,'#ffffff',8,360);kfWelle(x,y,70*kfS(t),400,.08);return}
      kfSichel(x,y,-.6,-1,['#ffffff','#ffd050','#ff9a30'],kfS(t)*1.1,680);tkHieb(x,y,-.75,58,'#ffd050',9,680);tkHieb(x,y,.75,46,c,5,520,70);kfWelle(x,y,110*kfS(t),520,.11);kfLicht(x,f,84,'#ffd050',760,.8);tkRing(x,f,66,'#ffe9a0',640,.32,6);tkStern(x,y,56,'#fff4d0',11,520);kfFunken(x,y,40,['#ffffff','#ffd050',c],{v1:320})}}
});

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
  'Schildstoß':'Shield Bash','Kael rammt den Gegner mit dem Schild. Schwächt seinen Angriff für 2 Runden und unterbricht angekündigte Angriffe doppelt so leicht.':'Kael rams the enemy with his shield. Lowers its attack for 2 rounds and is twice as good at interrupting announced attacks.',
  'Konterstellung':'Counter Stance','3 Runden lang erleidet Kael weniger Schaden und schlägt nach jedem Treffer zurück.':'For 3 rounds, Kael takes less damage and strikes back whenever he is hit.',
  'Schildwurf':'Shield Throw','Der Schild fliegt durch alle Gegner und trifft sie auf dem Rückweg noch einmal.':'The shield flies through all enemies and hits them again on its way back.',
  'Bollwerk':'Bulwark','3 Runden lang fängt Kael ein Drittel des Schadens der anderen ab. Seine Abwehr steigt.':'For 3 rounds, Kael takes a third of the damage meant for the others. His defense rises.',
  'Schild und Klinge':'Shield and Blade','Hieb, Schildschlag, Hieb: drei Treffer ohne Pause.':'Slash, shield strike, slash: three hits without a pause.',
  'Kael schützt':'Kael guards'
});
