// Sunseal · Schmiede: alle Waffen, Helme und der Schmuck der besonderen Rüstungen, fein gezeichnet
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach bund.js). Alles selbst gezeichnet, Licht von links oben.
// Eine Waffe wird einmal groß gemalt (24x32-Raster, Hand bei 3.5/19.5). Karte und Menü leiten ihr kleines Bild davon ab.
// SW_BILD[v.k] = eigene Zeichnung einer Waffe, SW_ART[v.t] = Grundform einer Waffenart.
// Werte der neuen Stücke stehen ganz unten.

/* ---------- Werkzeug ---------- */
const smGold=heRamp('#e0a92c','#4a2010','#fffbe0'),smStahl=heRamp('#c0c6d4'),smHolz=heRamp('#6a4426','#1a0c14'),smBein=heRamp('#e8dcb8','#4a3420','#fffdf0');
const smR=(c,n,l)=>heRamp(c,n,l);
// schräge Achse einer Klingenwaffe: u läuft von der Hand zur Spitze (nach links oben), v quer dazu (nach rechts oben)
const smD=(u,v)=>[3.2+(v-u)*.7071,19.4-(u+v)*.7071];
const smZ=l=>l.map(([u,v,...r])=>[...smD(u,v),...r]);
function smPinsel(){
  const m=new Map(),M=hePinsel((x,y,c)=>m.set(x+','+y,[x,y,1,1,c]),(x,y)=>m.has(Math.round(x)+','+Math.round(y)));
  M.bild=()=>[...m.values()];
  // dieselben Pinsel auf der schrägen Achse
  M.ds=(l,r,o)=>M.s(smZ(l),r,o);M.dv=(l,r,o)=>M.v(smZ(l),r,o);M.dk=(u,v,a,b,r,o)=>{const[x,y]=smD(u,v);M.k(x,y,a,b,r,o)};
  M.dp=(u,v,c,w,h)=>{const[x,y]=smD(u,v);M.p(x,y,c,w,h)};M.dl=(a,b,c,d,f)=>M.ln(...smD(a,b),...smD(c,d),f);
  return M;
}
// Pinsel über einem fertigen Zeichner A(x,y,w,h,c), für Schmuck auf Rüstungen und Köpfen
const smAuf=A=>hePinsel((x,y,c)=>A(x,y,1,1,c),()=>true);
const smAufP=D=>hePinsel((x,y,c)=>D.P(x,y,c),()=>true);

/* ---------- Klingen ---------- */
// o: L Länge, hw halbe Breite, c Farbe, bis Farbe an der Spitze, form(q) Umriss, mitte(q,u) Biegung, spitz Beginn der Spitze, tx(u,e,q) Muster
function smKlinge(M,o){
  const u0=3.4,u1=o.L,r=smR(o.c),r2=o.bis&&smR(o.bis),hw=o.hw,sp=o.spitz==null?.8:o.spitz,ed=o.edge;
  for(let y=-26;y<26;y++)for(let x=-28;x<16;x++){
    const a=3.2-x,b=19.4-y,u=(a+b)*.7071,v=(b-a)*.7071,q=(u-u0)/(u1-u0);if(q<0||q>1)continue;
    const e=v-(o.mitte?o.mitte(q,u):0),w=hw*(o.form?o.form(q,u,e):1)*(q>sp?Math.max(0,1-(q-sp)/(1-sp)):1)+.28;if(Math.abs(e)>w)continue;
    let t=e>0?5:3;if(e>w-.72)t=6;else if(e<-w+.72)t=2;
    if(hw>1.35&&Math.abs(e)<.42&&q<.74&&q>.06&&!o.glatt)t=2;
    if(Math.abs(((u*.16)%1)-.5)<.07&&t>2)t=6;
    let c=(o.tx&&o.tx(u,e,q,w))||null;
    if(!c){c=ed&&t===6?ed:r2?gbMix(r[t],r2[t],Math.round(q*6)/6):r[t]}
    M.p(x,y,c)}
}
// Griff mit Wicklung und Knauf
function smGriff(M,c,knauf,lang=0){const r=smR(c||'#5a3a22','#1a0c14');
  M.ds([[-3.6-lang,0,1],[2.6,0,1]],r,{h:.52});for(let u=-3-lang;u<2.4;u+=1.45)M.dl(u,.8,u+.5,-.8,r[1]);
  M.dk(-4.8-lang,0,1.35,1.35,knauf,{rand:1,h:.6})}
const SM_HEFT={
  cross(M,g){M.ds([[3,-3.2,.7],[3,0,1],[3,3.2,.7]],g,{rand:1,h:.6});M.dk(3,-3.2,.9,.9,g,{h:.6});M.dk(3,3.2,.9,.9,g,{h:.7})},
  wide(M,g){M.ds([[4.8,-5,.6],[3.4,-3,.8],[2.9,0,1.1],[3.4,3,.8],[4.8,5,.6]],g,{rand:1,h:.6});M.dk(4.9,-5,.9,.9,g,{h:.62});M.dk(4.9,5,.9,.9,g,{h:.72})},
  ring(M,g){M.ds([[3,-2.6,.7],[3,0,1],[3,2.6,.7]],g,{rand:1,h:.6});M.ds([[3,2.6,.6],[.6,3.4,.6],[-2.4,2.6,.6],[-4.4,.6,.6]],g,{h:.62})},
  sun(M,g){for(const[a,b]of[[3.4,4.8],[3.4,-4.8],[6,3.6],[6,-3.6],[.6,3],[.6,-3]])M.ds([[3.2,0,1],[a,b,.5]],g,{h:.56});M.dk(3.2,0,2.5,2.5,g,{rand:1,h:.62});M.dk(3.4,0,1.2,1.2,smR('#fff0a0'),{h:.6})}
};
function smSchwert(M,v){
  const g=smR(v.g||'#c8a040','#3a1c14','#fffbe0'),L=v.L||12,U=4.6+L*1.42;
  smKlinge(M,{L:U,hw:{2:1,3:1.5,4:2.05}[v.th||3],c:v.c,bis:v.bis,edge:v.edge,spitz:v.th===2?.7:.82,
    mitte:v.wave?(q,u)=>Math.sin(u*1.15)*.62:v.cv?q=>v.cv*.75*q*q:null,
    tx:v.rune?(u,e,q)=>q<.8&&q>.1&&Math.abs(e)<.6&&Math.floor(u*.8)%3===0?v.rune:null:null});
  if(v.dorn)for(let u=6;u<U-3;u+=3.2){M.ds([[u,-1.4,.6],[u+1.4,-3,.4]],v.dorn);M.ds([[u+1.6,1.4,.6],[u+3,3,.4]],v.dorn)}
  if(v.mond){const m=smR(v.mond);M.ds([[9.4,-5.4,.4],[6,-5.8,.9],[3,-3.8,1.3],[2.2,0,1.5],[3,3.8,1.3],[6,5.8,.9],[9.4,5.4,.4]],m,{rand:1,h:.62})}
  else SM_HEFT[v.gs||'cross'](M,g);
  if(v.dorn){const l=smR('#5a9a3a');M.dk(3.6,-3.6,1.8,1,l,{rand:1,h:.62});M.dk(3.6,3.6,1.8,1,l,{rand:1,h:.7})}
  if(v.gem)M.dk(3,0,1,1,smR(v.gem),{h:.66});
  smGriff(M,v.grip,smR(v.gem||v.g||'#c8a040','#2a1020','#fffbe0'),L>17?1.4:0);
}

/* ---------- Schwere Waffen ---------- */
// Schaft auf der schrägen Achse, unten Kappe, oben Beschlag
function smStiel(M,bis,c='#6a4426',kappe=smStahl){const r=smR(c,'#1a0c14');M.ds([[-5,0,.95],[bis,0,.95]],r,{h:.54});for(const u of[-2.6,-1.2,1.6,3])M.dl(u,.8,u+.4,-.8,r[1]);M.dk(-5.4,0,1.2,1.2,kappe,{rand:1,h:.6})}
// Axtblatt zur Seite s (-1 vorn, 1 hinten): m Höhe am Stiel, b Ausladung, l halbe Länge der Schneide
function smBlatt(M,m,s,b,l,c,o={}){const r=smR(c),P=[[m-1.6,s*.6],[m-1.2,s*(b*.45)],[m-l,s*(b*.86)],[m-l*.55,s*b],[m,s*(b+.5)],[m+l*.55,s*b],[m+l,s*(b*.86)],[m+1.4,s*(b*.45)],[m+1.8,s*.6]];
  M.dv(P,r,{rand:1,h:.64,vx:.2,vy:.3,tx:o.tx});
  M.ds([[m-l*.9,s*(b*.88),.5],[m-l*.5,s*(b-.2),.55],[m,s*(b+.2),.6],[m+l*.5,s*(b-.2),.55],[m+l*.9,s*(b*.88),.5]],o.edge||r[6]);
  M.ds([[m-l*.45,s*(b*.62),.4],[m,s*(b*.7),.4],[m+l*.45,s*(b*.62),.4]],r[1])}
const SW_ART={
  schwert:(M,v)=>smSchwert(M,{L:11,...v}),
  lang:(M,v)=>smSchwert(M,{L:15,g:'#8a8c98',gs:'wide',...v}),
  sonne(M){smKlinge(M,{L:27,hw:1.75,c:'#ffe48a',edge:'#ffffff',tx:(u,e,q)=>Math.abs(e)<.5&&q<.8?'#e0901c':null});SM_HEFT.sun(M,smGold);smGriff(M,'#8a2a20',smGold)},
  klinge:smSchwert,
  beil(M,v){smStiel(M,14);smBlatt(M,11.6,-1,6.2,4.2,v.c);M.dv([[10.4,.6],[13,.6],[12.6,2.4],[10.8,2.4]],smR(v.c),{rand:1,h:.6})},
  axt(M,v){const b=v.big;smStiel(M,b?19:17.4,'#6a4426');smBlatt(M,b?15.2:14.4,-1,b?8.8:7.2,b?7:5.4,v.c,{edge:v.edge,tx:v.glut?(x,y)=>gbZ(x>>1,y)>.8?-.2:0:null});
    M.dv([[13,.6],[17,.6],[16.2,b?3.4:2.6],[14,b?3.4:2.6]],smR(v.c),{rand:1,h:.6});M.dk(b?15.2:14.4,0,.9,.9,smGold,{rand:1,h:.62});if(b)M.ds([[11.4,-.9,.5],[11.4,.9,.5]],smGold)},
  doppel(M,v){smStiel(M,19);smBlatt(M,15,-1,7.8,6.4,v.c);smBlatt(M,15,1,7.8,6.4,v.c);M.dk(15,0,1.3,1.3,smGold,{rand:1,h:.62});M.ds([[19,0,1],[22,0,.4]],smStahl,{h:.64})},
  hammer(M,v){const b=v.big,u=b?20:16.6,l=b?8:5.6,d=b?3.8:2.8,r=smR(v.c);smStiel(M,u+1,b?'#4a2e18':'#6a4426');
    M.dv([[u-d,-l],[u+d,-l],[u+d,l],[u-d,l]],r,{rand:1,h:.62});for(const s of[-1,1]){M.dv([[u-d-.8,s*l],[u+d+.8,s*l],[u+d+.8,s*(l-1.8)],[u-d-.8,s*(l-1.8)]],smR(gbMix(v.c,'#ffffff',.2)),{rand:1,h:.6})}
    M.ds([[u-d,-1.6,.5],[u+d,-1.6,.5]],smGold);M.ds([[u-d,1.6,.5],[u+d,1.6,.5]],smGold);M.dk(u,0,b?1.8:1.3,b?1.8:1.3,smGold,{rand:1,h:.62});if(b){M.dl(u-2,-4.6,u+2,-4.6,r[1]);M.dl(u-2,4.6,u+2,4.6,r[1])}},
  kolben(M,v){const r=smR(v.c);smStiel(M,15);for(const s of[-1,1])M.dv([[11.4,s*1],[12.6,s*4.4],[15.6,s*4.8],[18.4,s*2]],r,{rand:1,h:s<0?.54:.68});M.ds([[11.4,0,1.5],[15,0,2],[19,0,1]],r,{rand:1,h:.62});M.ds([[11,-1.4,.6],[11,1.4,.6]],smGold);M.dk(20,0,.9,.9,smGold)},
  morgen(M,v){const r=smR(v.c);smStiel(M,14);for(let i=0;i<8;i++){const a=i*Math.PI/4+.3;M.ds([[16+Math.cos(a)*3,Math.sin(a)*3,1],[16+Math.cos(a)*6.4,Math.sin(a)*6.4,.4]],smStahl,{rand:1,h:.66})}M.dk(16,0,3.8,3.8,r,{rand:1,h:.58});for(const[a,b]of[[15,1],[17,-1.4]])M.dk(a,b,.8,.8,smStahl,{h:.68});M.ds([[11.4,-1.3,.6],[11.4,1.3,.6]],smGold)},
  helle(M,v){smStiel(M,24);smBlatt(M,19.4,-1,7.4,5.4,v.c);M.dv([[18.4,.6],[20.6,.6],[21,4.8],[19.4,3]],smR(v.c),{rand:1,h:.66});M.ds([[22.4,0,1.2],[25.4,0,1.2],[30,0,.4]],smStahl,{rand:1,h:.62});M.ds([[16,-1,.7],[15,-3,.7],[12.6,-3.4,.5]],smR('#2b49b8'),{rand:1})},
  gabel(M){smSchaft(M,'#6a4426',0);for(const x of[0,3.5,7])M.s([[x,0,.6],[x,-4,.6],[x,-7,.4]],smStahl,{rand:1,h:.62});M.s([[0,.4,.7],[3.5,1.2,.9],[7,.4,.7]],smStahl,{rand:1,h:.6})},
  krumm(M){smSchaft(M,'#6a4426',0);M.s([[3.5,3,1],[3,-1,1],[-.4,-2.6,1],[-2.4,-.4,.9],[-1.4,2,.6]],smHolz,{rand:1,h:.6})},
  stock(M){M.s([[3.4,31,.9],[3.6,21,1],[3,19.6,1.2],[.6,19.4,.8]],smHolz,{rand:1,h:.58})},
  korb(M){M.s([[0,23,.6],[1,19,.6],[5,19,.6],[6,23,.6]],smHolz,{h:.6});M.k(3,24,3.8,3.2,smR('#b08a4a'),{rand:1,h:.6,tx:(x,y)=>(x+y)&1?-.12:.06});M.k(3,21.6,2.8,1.2,smR('#5a9a4a'),{rand:1,h:.62})},
  speer(M,v){smSchaft(M,'#6a4426',0,smStahl);smSpitze(M,3.5,1,-8,2.4,v.c&&v.c[0]==='#'?v.c:'#c0c6d4');M.s([[1.6,1.4,.7],[5.4,1.4,.7]],smGold,{rand:1});M.s([[2,3,.8],[0,5,.8],[-1,8,.5]],smR('#2b49b8'),{rand:1})},
  stab(M,v){smSchaft(M,v.c,1,smR(gbMix(v.c,'#e0a92c',.5)));(SM_KOPF[v.h]||SM_KOPF.kugel)(M,v,smR(v.o,'#1a1034','#ffffff'),smR(v.c))}
};
// senkrechter Schaft ab Zeile y0 mit Maserung, Wicklung an der Hand und Fuß
function smSchaft(M,c,y0,fuss){const r=smR(c,'#140c20');for(let y=Math.ceil(y0);y<32;y++){const k=(y*7)%11===0?1:0;M.p(3,y,r[5-k]);M.p(4,y,r[2-k])}
  for(const y of[17,18,21,22])M.p(3,y,y&1?r[1]:r[5],2,1);if(fuss){M.p(2,29,fuss[5],2,1);M.p(4,29,fuss[2],2,1);M.p(3,30,fuss[4],1,2);M.p(4,30,fuss[1],1,2)}}
// Blatt einer Stoßwaffe, Spitze oben
function smSpitze(M,x,y0,y1,b,c,o={}){const r=smR(c),h=y0-y1;for(let y=Math.floor(y1);y<=y0;y++){const q=(y-y1)/h,w=b*(o.form?o.form(q):q<.62?Math.sqrt(q/.62):1-(q-.62)*1.5)+.3;for(let i=Math.ceil(x-w);i<=x+w;i++){const e=i-x;M.p(i,y,e<-w+.9?r[6]:Math.abs(e)<.6&&q>.25?r[2]:e<0?r[5]:e>w-.9?r[1]:r[3])}}}

/* ---------- Köpfe der Stäbe (Mitte bei x 3.5) ---------- */
const SM_KOPF={
  kugel(M,v,o,c){if(v.wing)for(const s of[-1,1])for(const[x,y,a]of[[5,-1,-5],[6.4,-2.4,-8],[4.4,1,-2]])M.s([[3.5+s*1.6,1.4,1],[3.5+s*(x-1.4),y,1.1],[3.5+s*x,a,.4]],c,{rand:1,h:s<0?.66:.52});
    // Krallenfassung
    for(const s of[-1,1])M.s([[3.5,3,1.1],[3.5+s*3.2,.6,.9],[3.5+s*3.4,-3,.5]],c,{rand:1,h:s<0?.62:.48});M.k(3.5,-1.8,2.7,2.7,o,{rand:1,h:.56});M.p(2,-4,'#ffffff',2,1);M.p(2,-3,'#ffffff');M.s([[2.2,3.4,.6],[5,3.4,.6]],smGold)},
  mond(M,v,o){M.s([[5.4,-9.4,.4],[1.6,-9,1.2],[-.8,-5.4,1.8],[.4,-1.4,1.5],[3.4,.4,1.1],[7,-.8,.4]],o,{rand:1,h:.62});M.k(4.6,-4.8,1.3,1.3,smR(v.o,'#3a2a70','#ffffff'),{rand:1,h:.7});M.p(4,-6,'#ffffff');M.s([[2,2.4,.7],[5,2.4,.7]],smGold)},
  kristall(M,v,o,c){for(const[x,y,a,b,w]of[[1.6,1,-1.2,-5,1.4],[5.4,1,8.2,-6,1.4],[3.5,1,3.5,-11,2]])M.v([[x-w,y],[x+w,y],[(x+a)/2+w+.4,(y+b)/2],[a,b],[(x+a)/2-w-.4,(y+b)/2]],o,{rand:1,h:.72,vx:.5});M.ln(3,-9,3,-1,'#ffffff');M.s([[1,1.8,.9],[3.5,2.4,1.1],[6,1.8,.9]],c,{rand:1,h:.6})},
  ring(M,v,o){for(let i=0;i<24;i++){const a=i*Math.PI/12;M.k(3.5+Math.cos(a)*4.4,-4.4+Math.sin(a)*4.4,.95,.95,o,{h:.62-Math.cos(a)*.1-Math.sin(a)*.18})}M.k(3.5,-4.4,1.4,1.4,smR('#fff0b0'),{rand:1,h:.62});M.s([[3.5,-9.6,.9],[3.5,-11,.4]],o,{rand:1});for(const s of[-1,1])M.s([[3.5+s*4.4,-2.4,.4],[3.5+s*5.4,1,.7],[3.5+s*5,3.4,.6]],o,{rand:1,h:.6})},
  bluete(M,v,o){M.s([[3.5,3,.7],[0,1.6,1],[-2,-.6,.4]],smR('#5aa04a'),{rand:1,h:.62});M.s([[3.5,4,.7],[7,2,1],[9,.4,.4]],smR('#5aa04a'),{rand:1,h:.5});for(let i=0;i<5;i++){const a=i*Math.PI*.4-1.57;M.k(3.5+Math.cos(a)*2.7,-3+Math.sin(a)*2.7,1.9,1.9,o,{rand:2,h:.6})}M.k(3.5,-3,1.3,1.3,smR('#ffd84a'),{rand:1,h:.64})},
  stern(M,v,o){for(const[a,l]of[[0,7.4],[90,5.4],[180,5],[270,5.4],[45,3.4],[135,3.4],[225,3.4],[315,3.4]]){const t=a*Math.PI/180,x=Math.sin(t),y=-Math.cos(t);M.s([[3.5,-4.4,1.6],[3.5+x*l*.5,-4.4+y*l*.5,.9],[3.5+x*l,-4.4+y*l,.4]],o,{h:.6})}M.k(3.5,-4.4,1.8,1.8,smR('#ffffff',v.o),{h:.6});M.s([[1.6,1.6,.8],[5.4,1.6,.8]],smGold,{rand:1})},
  baum(M,v,o,c){for(const[x,y]of[[-1,-3],[8,-3],[3.5,-6]])M.s([[3.5,2,1.2],[(3.5+x)/2,-1,.9],[x,y,.6]],c,{h:.56});for(const[x,y,a]of[[-.6,-5,3],[7.6,-5,3],[3.5,-8.4,3.6],[3.5,-4.6,2.6]])M.k(x,y,a,a*.86,o,{rand:1,h:.56,tx:(p,q)=>gbZ(p,q)>.74?-.16:gbZ(p,q)<.18?.14:0});for(const[x,y]of[[0,-5],[6,-7],[3,-9]])M.p(x,y,'#ffd84a');M.p(7,-4,'#ff9ac0')}
};

/* ---------- Eigene Zeichnungen: Speere ---------- */
const SW_BILD={
  hauptmann(M){smSchaft(M,'#6a4426',0,smStahl);smSpitze(M,3.5,0,-10,2.6,'#cfd6e0');M.s([[1.4,.6,.8],[5.6,.6,.8]],smStahl,{rand:1});M.s([[2.4,2.4,1.2],[-.6,3.4,1.5],[-3.6,2.6,.9],[-5.4,4,.4]],smR('#b8242f'),{rand:1,h:.6});M.s([[2.4,4,.9],[0,5.6,.9],[-2,6.4,.4]],smR('#8a1626'),{rand:1})},
  falke(M){smSchaft(M,'#8a6a42',0,smR('#4a7a78'));smSpitze(M,3.6,-1,-13,1.7,'#a8d8d0');M.s([[3,-3,.9],[-.4,-4.4,.9],[-1.8,-7.6,.4]],smR('#a8d8d0'),{rand:1,h:.66});for(const[x,y,c]of[[-4,6.4,'#f0e6cc'],[-3,9,'#b07a42'],[-1,11,'#8a5a30']]){M.s([[3,1,.9],[(3+x)/2-.6,y*.5+.6,1.2],[x,y,.4]],smR(c),{rand:1,h:.6})}M.s([[1.6,0,.9],[5.4,0,.9]],smGold,{rand:1});for(const y of[9,14,25])M.p(2,y,smGold[4],4,1)},
  lanze(M){const w=smR('#f2ecdc'),r=smR('#b02434');for(let y=-15;y<14;y++){const h=.4+(y+15)*.095;for(let x=Math.ceil(3.5-h);x<=3.5+h;x++){const e=(x-3.5)/(h+.01),q=(((y+40+(x-3.5)*.9)/3.4)|0)%2;M.p(x,y,(q?r:w)[e<-.45?6:e<.3?4:e<.7?3:1])}}M.k(3.5,15,4.8,1.9,smStahl,{rand:1,h:.62});M.p(0,14,'#ffffff',3,1);M.s([[3.5,17,1.1],[3.5,24,1.1]],smR('#4a2e1a'),{h:.55});M.p(3,21,smGold[4],2,1);M.s([[3.5,24,1.5],[3.5,27,1.9]],smStahl,{rand:1,h:.6});M.k(3.5,28.6,1.4,1.2,smGold,{rand:1})},
  wacht(M){smSchaft(M,'#e8e2d0',-1,smR('#5a78b8'));const c=smR('#c8d4ea');M.v([[2,0],[5.4,0],[6.4,-4],[6,-9],[3,-14.6],[1,-12],[-1,-7],[-.6,-3]],c,{rand:1,h:.66});M.s([[2.6,-13.6,.5],[0,-9,.5],[-.6,-5,.5],[.6,-2,.4]],'#ffffff');M.s([[2.6,-8,.6],[2.6,-4,.6]],smR('#5a8af0'));M.s([[1,0,1],[6,0,1]],smGold,{rand:1});M.s([[2.4,2.4,1.1],[-.8,3.6,1.2],[-2.6,6.6,1.1],[-3.4,10,.4]],smR('#3a5ac0'),{rand:1,h:.62});M.s([[4.6,2,.9],[6.4,5,.8],[6,8,.4]],smR('#3a5ac0'),{rand:1});for(const y of[12,14,25])M.p(3,y,'#3a5ac0',2,1)},
  sonne(M){smSchaft(M,'#7a2a20',2,smGold);for(let y=-17;y<-4;y++){const q=(y+17)/13,m=3.5+Math.sin(y*.95)*.9*(1-q*.4),h=.3+q*1.5;for(let x=Math.ceil(m-h);x<=m+h;x++)M.p(x,y,x<m-h*.3?'#fff8d8':x<m+h*.4?'#ffd860':'#e08a1c')}
    for(let i=0;i<12;i++){const a=i*Math.PI/6,l=i&1?5.4:6.8;M.s([[3.5,-2,1.2],[3.5+Math.cos(a)*l,-2+Math.sin(a)*l,.4]],smGold,{h:.64})}M.k(3.5,-2,3.6,3.6,smGold,{rand:1,h:.6});M.k(3.2,-2.4,1.9,1.9,smR('#fff0a0'),{h:.62});M.p(2,-4,'#ffffff');for(const y of[8,14,24])M.p(2,y,smGold[4],4,1)},
  koenig(M){smSchaft(M,'#2a3a8a',2,smGold);for(let y=6;y<16;y+=3)M.p(3+(y%2),y,smGold[4]);for(let y=24;y<29;y+=2)M.p(3+(y%4?1:0),y,smGold[4]);smSpitze(M,3.5,-5,-18,3.1,'#f4dc94');for(const s of[-1,1]){M.s([[3.5+s*1.6,-4,1.2],[3.5+s*4.8,-6,1.1],[3.5+s*6,-10,.4]],smGold,{rand:1,h:s<0?.66:.54});M.s([[3.5+s*3.4,-4,.8],[3.5+s*3.8,-7,.4]],smGold)}
    M.v([[-.6,-4],[7.6,-4],[6.8,0],[.2,0]],smGold,{rand:1,h:.62});M.k(3.5,-2,1.4,1.4,smR('#e02038'),{rand:1,h:.62});M.s([[1.4,1,.9],[0,4,1.1],[-1.4,7.4,.4]],smR('#a8202f'),{rand:1,h:.6});M.s([[5.6,1,.8],[7,4,.8],[7,6,.4]],smR('#a8202f'),{rand:1,h:.5})},
  sturm(M,v){smSchaft(M,'#34466a',0,smR('#9fd8ff'));const b=smR('#8ab8e0');M.s([[-1.4,-11,.4],[-2,-6,1.1],[.6,-2,1.2],[3.5,-1.4,1.2],[6.4,-2,1.2],[9,-6,1.1],[8.4,-11,.4]],b,{rand:1,h:.62});for(const s of[-1,1])M.s([[3.5+s*5.4,-7,.8],[3.5+s*7,-5.4,.4]],b,{rand:1});smSpitze(M,3.5,-1,-16,1.6,'#b8d8f0');
    for(const[x,y]of[[1,-10],[0,-9],[1,-8],[1,-7],[0,-6],[1,-5],[7,-11],[6,-10],[7,-9],[6,-8],[6,-7],[7,-6],[6,-5]])M.p(x,y,v.glow);M.k(3.5,-.6,1.6,1.4,smR(v.glow),{rand:1,h:.6});for(const y of[5,10,15,25])M.p(3,y,v.glow,2,1)},
  wyrm(M,v){for(let y=30;y>-1;y-=3){M.k(3.6,y,2.1,1.3,smBein,{rand:1,h:.6});M.p(1,y+1,smBein[2]);M.p(6,y+1,smBein[1])}M.s([[3.4,-1,2.6],[4.6,-6,2.2],[4.4,-11,1.3],[1.8,-16,.4]],smBein,{rand:1,h:.62,glanz:[.4,.2,.15]});for(const[x,y]of[[1,-3],[2,-7],[2,-11]])M.v([[x+1,y-1.4],[x+1,y+1.4],[x-2.4,y-.4]],smBein,{rand:1,h:.7});for(const[x,y]of[[4,-3],[5,-5],[5,-7],[4,-9],[4,-11],[3,-13]])M.p(x,y,v.glow);
    M.s([[-3,-5,.4],[-1.6,-1,1],[3.5,.6,1.5],[8.4,-1,1],[9.6,-5,.4]],smR('#4a7a3a'),{rand:1,h:.6});M.p(3,0,v.glow,2,1)},
  ewig(M,v){smSchaft(M,'#2c2836',1,smGold);const m=smR('#6a7290');for(const s of[-1,1])M.s([[3.5+s*2,-14,.4],[3.5+s*6,-11.4,1.1],[3.5+s*7.4,-7,1.4],[3.5+s*6,-2.6,1.1],[3.5+s*2,0,.4]],m,{rand:1,h:s<0?.66:.5});smSpitze(M,3.5,-11,-20,1.6,'#dfe4f0');
    M.v([[.6,-11],[6.6,-11],[7.4,-3],[-.2,-3]],smGold,{rand:1,h:.56});M.k(3.5,-7,2.5,3,smR('#ffb838','#8a3a10','#ffffff'),{h:.7});M.p(3,-9,v.glow,2,4);M.p(3,-8,'#ffffff',1,2);M.ln(3.5,-11,-.4,-11,smGold[5]);M.s([[0,-11.4,.8],[7,-11.4,.8]],smGold,{rand:1});M.s([[0,-2.6,.9],[7,-2.6,.9]],smGold,{rand:1});for(const y of[6,12,25])M.p(2,y,smGold[4],4,1)},

/* ---------- Klingen ---------- */
  finster(M,v){smKlinge(M,{L:33,hw:2.3,c:'#3a2048',form:(q,u)=>1+(Math.floor(u*.7)%2?.16:0),tx:(u,e,q,w)=>e>w-.9?(Math.floor(u*.9)%3?'#ff8a2a':v.glow):e<-w+.9?'#e0501a':Math.abs(e)<.5&&Math.floor(u)%4===0?'#ff9a2a':null});
    for(let i=0;i<10;i++){const a=i*Math.PI/5;M.ds([[3.6,0,1],[3.6+Math.cos(a)*5.6,Math.sin(a)*5.6,.4]],smR('#ff9a2a','#7a2010'),{h:.62})}M.dk(3.6,0,3.7,3.7,smR('#ffb030','#8a2a10','#fff4c0'),{h:.62});M.dk(3.6,0,2.6,2.6,smR('#1c1026','#08040c','#7a5a9a'),{h:.5});smGriff(M,'#3a1e40',smR('#ff9a2a'))},
  himmel(M,v){smKlinge(M,{L:31,hw:1.9,c:'#4aa8ec',edge:'#ffffff',mitte:(q,u)=>[0,.7,1.4,.9,.1,-.7,-1.2,-.5][Math.floor(u*.8)%8],tx:(u,e)=>Math.abs(e)<.45?v.glow:null});M.ds([[7,-5.6,.4],[4,-3.6,1],[3,0,1.3],[4,3.6,1],[7,5.6,.4]],smR('#dfe8f4'),{rand:1,h:.62});M.dk(3.2,0,1.3,1.3,smR(v.glow),{rand:1,h:.64});smGriff(M,'#24406a',smR('#7ad8ff'))},
  walk(M,v){smKlinge(M,{L:30,hw:1.6,c:'#c8d8f0',edge:'#ffffff',tx:(u,e,q)=>Math.abs(e)<.5&&q<.7&&Math.floor(u)%3===0?v.glow:null});const f=smR('#e4ecfa','#3a4a7a','#ffffff');for(const s of[-1,1])for(const[a,b,l]of[[9.4,7,1],[6.6,7.4,1],[4,6.6,.9]])M.ds([[2.8,s*1,1],[(2.8+a)/2,s*b*.66,1.3],[a,s*b,.4]],f,{rand:1,h:s<0?.56:.68});M.dk(3,0,1.9,1.9,smGold,{rand:1,h:.62});M.dk(3,0,.9,.9,v.glow);smGriff(M,'#3a4a7a',smR('#6ab0ff'))},
  kessel(M,v){smKlinge(M,{L:31,hw:1.9,c:'#8e96a8',mitte:(q,u)=>[0,.5,-.3,.4,-.5][Math.floor(u/4.6)%5],tx:(u,e,q)=>q>.08&&((u+e*.7)%4.6+4.6)%4.6<1.1?v.glow:null});SM_HEFT.wide(M,smGold);M.dk(3.2,0,1.7,1.7,smR('#ffe9a0','#a06a10','#ffffff'),{rand:1,h:.6});M.dl(2.4,1,4.4,-.8,'#5a3a10');smGriff(M,'#4a3a30',smGold)},
  sichel(M,v){const r=smR('#b8bce8');M.ds([[3.4,0,1.1],[7,-3.4,1.8],[13,-6,2.2],[19,-4.6,1.8],[23,0,1.1],[24.6,4.6,.4]],r,{rand:1,h:.62,glanz:[.45,.22,.2]});M.ds([[7,-4.4,.5],[13,-7.4,.5],[19.4,-5.8,.5],[23.6,-.6,.4]],'#ffffff');for(const[u,w]of[[8,-3],[12,-4.6],[16,-4.6],[20,-2.6]])M.dp(u,w,v.glow);M.ds([[3,-2.6,.7],[3,0,1.2],[3,2.6,.7]],smR('#6a4a9a'),{rand:1,h:.62});M.dk(3,0,.9,.9,v.glow);smGriff(M,'#2a1a3a',smR('#c89aff'));M.ds([[-5,.4,.7],[-7,2,.8],[-9.6,1.4,.4]],smR('#8a5ad0'),{rand:1})},
  vulkan(M,v){smStiel(M,20,'#4a3028',smR('#ff6a1a'));const lava=(x,y)=>gbZ(x>>1,y)>.7?-.2:0;smBlatt(M,16,-1,10,8,'#5a4a54',{edge:'#ff8a2a',tx:lava});M.dv([[13.4,.6],[18.4,.6],[19.6,5.4],[16,3.4],[13.6,4.6]],smR('#5a4a54'),{rand:1,h:.62,tx:lava});for(const[a,b,c,d]of[[14,-1.6,12.4,-4.6],[12.4,-4.6,13.4,-7.4],[17.6,-2,19.4,-5],[19.4,-5,18.6,-7.6],[16,-3,16.4,-7.6],[16,1,17.4,3.4]])M.dl(a,b,c,d,v.glow);for(const[a,b]of[[12.4,-4.6],[19.4,-5],[16,-4]])M.dp(a,b,'#ffd060');M.dk(16,0,1.8,1.8,smR('#ff8a2a','#7a1a10','#fff0a0'),{rand:1,h:.62})},

/* ---------- Stäbe ---------- */
  phoenix(M,v){smSchaft(M,'#8a3a1a',0,smGold);const F=[['#e03a1a',-15,6.6],['#ff7a1a',-12.6,7.6],['#ffb030',-9,7.4]];for(const s of[-1,1])for(const[c,y,x]of F)M.s([[3.5+s*1.4,-3,1.2],[3.5+s*(x-1),y*.55,1.5],[3.5+s*x,y,.4]],smR(c,'#7a1a10','#fff4c0'),{rand:1,h:s<0?.64:.52});
    M.s([[3.5,1,1],[3.4,-3,2.3],[3.6,-8,1.6],[2.6,-11.6,1.5]],smR('#ff8a2a','#7a1a10','#fff4c0'),{rand:1,h:.62});M.v([[1.6,-12.4],[1.6,-10.6],[-1.2,-11]],smGold);M.p(2,-12,'#3a0a10');for(const[x,y]of[[4,-15],[6,-16],[3,-16]])M.s([[3.4,-12.6,.7],[x,y,.4]],smR('#ffd050'));M.p(3,-6,v.glow,2,2);M.s([[1,1.4,.8],[3.5,2.2,1],[6,1.4,.8]],smGold,{rand:1})},
  komet(M,v){smSchaft(M,'#26326e',1,smGold);for(let i=0;i<30;i++){const a=i*Math.PI/15;M.k(3.5+Math.cos(a)*6.2,-6+Math.sin(a)*5.6,.75,.75,smGold,{h:.66-Math.cos(a)*.12-Math.sin(a)*.2})}M.s([[4,-7,1.6],[8,-11.4,1.1],[12,-15,.4]],smR('#6ac8f8','#2a3a9a','#ffffff'),{h:.6});SM_KOPF.stern(M,{o:'#8ae0ff'},smR('#8ae0ff','#1a3a9a','#ffffff'));M.p(3,-5,v.glow,2,2);for(const y of[7,12,25])M.p(3,y,'#fff4c0')},
  rabe(M,v){smSchaft(M,'#30283c',0,smR('#a0a8c0'));const f=smR('#383064','#0a0614','#a8a0f0');M.s([[7,-7,1.6],[10,-3,1.4],[11.6,1.6,.5]],f,{rand:1,h:.44});M.k(4.6,-7.4,3.8,3.6,f,{rand:1,h:.56});M.s([[6,-9,1.4],[9,-6,1.7],[10,-1,.4]],f,{rand:1,h:.62,tx:(x,y)=>(x+y)%3===0?-.16:0});M.k(2,-11.4,2.7,2.5,f,{rand:1,h:.6});M.v([[0,-12.4],[0,-10.2],[-4,-10]],smR('#c0a050'),{rand:1,h:.66});M.p(1,-12,'#ff4060');M.k(3.5,-1.4,2.2,2.2,smR(v.glow,'#3a1a7a','#ffffff'),{rand:1,h:.58});for(const x of[2,5])M.s([[x,-4.6,.5],[x-.4,-2,.4]],smR('#c0a050'));for(const[x,y]of[[1,6],[6,12],[1,26]])M.s([[3.5,y+1,.7],[x,y-1,.4]],smR('#30283c'))},

/* ---------- Bekannte Waffen mit eigener Form ---------- */
  bruch(M,v){smKlinge(M,{L:21,hw:1.8,c:v.c,spitz:1,form:(q,u,e)=>q>.84?(Math.floor(e*1.3)&1?1:0):1,tx:(u,e,q)=>q>.45&&q<.5&&e>-.4?'#3a3a48':q>.62&&q<.67&&e<.6?'#3a3a48':null});SM_HEFT.wide(M,smR('#7a7468'));smGriff(M,'#4a3a30',smR('#7a7468'))},
  drachenzahn(M,v){smKlinge(M,{L:23,hw:2.1,c:'#ff7a4a',bis:'#ffe0b0',edge:'#fff4d8',mitte:q=>q*q*2.4,tx:(u,e)=>Math.abs(e)<.5&&Math.floor(u)%3===0?'#c02a1a':null});const r=smR('#8a2a24','#2a0810','#ffc090');for(const s of[-1,1])M.ds([[2.8,0,1.3],[3.6,s*3,1],[7,s*5,.4]],r,{rand:1,h:s<0?.56:.7});M.dk(3,0,1.4,1.4,smR('#ffb030','#7a1a10','#fff8d0'),{rand:1,h:.62});smGriff(M,'#4a1a1a',r)},
  drachenstab(M,v){smSchaft(M,'#6a2420',1,smR('#8a2a24'));const r=smR('#8a2a24','#2a0810','#ffc090');for(const s of[-1,1]){M.s([[3.5,2.6,1.3],[3.5+s*4,.4,1.2],[3.5+s*5.4,-4.4,.9],[3.5+s*3,-8.4,.4]],r,{rand:1,h:s<0?.66:.5});M.s([[3.5+s*4.6,-.6,.8],[3.5+s*7.6,-1.6,.4]],r,{rand:1})}M.k(3.5,-3,3,3.4,smR('#ff6a3a','#6a1010','#fff0b0'),{rand:1,h:.58});M.p(2,-5,'#ffffff',2,1);M.p(3,-2,'#ffd060',2,2)},
  bart(M,v){SW_ART.axt(M,v);M.dv([[8.6,-3.4],[8.8,-8.4],[12,-8.6],[13,-4]],smR(v.c),{rand:1,h:.6});M.dl(8.6,-8.4,12,-8.8,'#ffffff')},

/* ---------- Neue Waffen ---------- */
  greif(M){smKlinge(M,{L:23,hw:1.75,c:'#d4d8e0',spitz:.76});const f=smR('#c08a3a','#4a2010','#fff0b8');for(const s of[-1,1])for(const[a,b]of[[7.6,5.6],[5,6.4],[2.6,5.4]])M.ds([[2.8,s*.8,1],[(2.8+a)/2+.2,s*b*.6,1.1],[a,s*b,.4]],f,{rand:1,h:s<0?.56:.68});M.dk(3.2,0,1.6,1.6,smR('#f0e6cc'),{rand:1,h:.62});M.dp(3.8,0,'#3a1a10');smGriff(M,'#6a2a22',smR('#c08a3a'))},
  daemmer(M){smKlinge(M,{L:27,hw:1.6,c:'#ffa04a',bis:'#6a3ac0',edge:'#fff0d0'});M.ds([[5.6,-4.8,.5],[3.2,-2.6,.9],[2.8,0,1.2],[3.2,2.6,.9],[5.6,4.8,.5]],smR('#4a3a7a'),{rand:1,h:.62});M.dk(3,0,1.4,1.4,smR('#ffb050','#a03010','#fff8d0'),{rand:1,h:.64});smGriff(M,'#3a2a5a',smR('#ffa04a'))},
  richt(M,v){smKlinge(M,{L:27,hw:2.6,c:'#aab0c0',spitz:.95,form:q=>.86+q*.2,tx:(u,e,q)=>q>.1&&q<.5&&Math.abs(e)<.6?(Math.floor(u)%3?v.glow:'#7a1420'):null});SM_HEFT.wide(M,smR('#3a3442','#0c0814','#c0b8d0'));M.dk(3,0,1.5,1.5,smR('#d02838','#4a0a18','#ffc0c0'),{rand:1,h:.62});smGriff(M,'#5a1420',smR('#8a8c98'),1.6)},
  eisbrecher(M){smKlinge(M,{L:21,hw:2.2,c:'#8ec4e8',edge:'#ffffff',spitz:.7,form:(q,u)=>Math.floor(u*.62)%2?1.05:.78});SM_HEFT.cross(M,smR('#5a6a86'));for(const s of[-1,1])M.ds([[3.6,s*2,.8],[6.6,s*3.8,.4]],smR('#c8f0ff','#3a6aa8','#ffffff'),{rand:1,h:.68});smGriff(M,'#3a4a66',smR('#8ec4e8'))},
  nordlicht(M,v){smKlinge(M,{L:28,hw:1.7,c:'#58e0a8',bis:'#7a6af0',edge:'#f0fff8',mitte:(q,u)=>Math.sin(u*.5)*.5,tx:(u,e)=>Math.abs(e)<.4&&Math.floor(u*.7)%3===0?v.glow:null});M.ds([[6.4,-4.4,.4],[3.6,-3,.9],[2.8,0,1.2],[3.6,3,.9],[6.4,4.4,.4]],smR('#a8b4c8'),{rand:1,h:.62});M.dk(3,0,1.1,1.1,v.glow);smGriff(M,'#2a4a5a',smR('#58e0a8'))},
  asche(M,v){smKlinge(M,{L:28,hw:1.9,c:'#5a5660',form:(q,u)=>1-(gbZ(Math.floor(u*1.1),3)>.72?.34:0),tx:(u,e,q,w)=>gbZ(Math.floor(u*1.4),Math.floor(e*1.4))>.86?v.glow:e<-w+.7&&Math.floor(u)%4===0?'#ff9a4a':null});SM_HEFT.wide(M,smR('#6a625e'));M.dk(3,0,1.1,1.1,smR('#ff7a2a','#5a1410','#fff0a0'),{h:.62});smGriff(M,'#3a2a24',smR('#6a625e'))},
  stilett(M){smKlinge(M,{L:18,hw:.85,c:'#d8e0ea',edge:'#ffffff',spitz:.4});M.ds([[3,-2.4,.6],[3,2.4,.6]],smGold,{rand:1});M.dk(3,-2.6,.8,.8,smGold);M.dk(3,2.6,.8,.8,smGold);smGriff(M,'#7a1e34',smGold)},
  skorpion(M,v){const r=smR('#8a4a2a','#2a0c10','#ffd890');for(const[u,w,a]of[[5,.2,1.7],[8,-.8,1.7],[11,-1.4,1.6],[14,-1,1.5]])M.dk(u,w,a,a,r,{rand:1,h:.58});M.ds([[15,-.6,1.3],[18,1.6,1],[18.6,5.4,.4]],r,{rand:1,h:.64});M.dp(18.4,4.6,v.fx,1,1);M.dp(18.6,5.6,v.fx);M.ds([[5.4,-3.6,.4],[3.2,-2.4,.9],[3,0,1],[3.2,2.4,.9],[5.4,3.6,.4]],r,{rand:1,h:.6});smGriff(M,'#3a2420',r)},
  blutrose(M,v){smKlinge(M,{L:20,hw:1.25,c:'#d83a50',edge:'#ffd0d8',cv:0,mitte:q=>q*q*1.6});const l=smR('#4a8a3a');M.dk(4,-3.6,1.8,1.1,l,{rand:1,h:.62});M.dk(4,3.6,1.8,1.1,l,{rand:1,h:.7});const r=smR('#d02040','#4a0818','#ffb0b8');for(let i=0;i<5;i++){const a=i*Math.PI*.4;M.dk(3+Math.cos(a)*1.5,Math.sin(a)*1.5,1.4,1.4,r,{rand:2,h:.58})}M.dk(3,0,.9,.9,v.glow);smGriff(M,'#2a4a24',r)},
  koralle(M){smSchaft(M,'#c89a7a',1,smR('#4ac0c0'));const r=smR('#f07a6a','#7a1a3a','#ffe8d8');for(const l of[[[3.5,2,1.4],[2.6,-3,1.3],[3.6,-10,.8]],[[3,-1,1],[-.6,-3.4,.9],[-1.6,-7.4,.7]],[[3.4,-3,1],[6.8,-5,.9],[7.4,-9,.7]],[[-.8,-4,.7],[-3,-4.6,.6]],[[6.8,-5.4,.7],[9,-5.4,.6]]])M.s(l,r,{rand:1,h:.6});for(const[x,y]of[[4,-11],[-2,-8],[7,-10],[-4,-5],[9,-6]])M.k(x,y,1,1,r,{h:.72});M.k(4.6,-.2,1.6,1.6,smR('#f4f0ff','#8a7aa8','#ffffff'),{rand:1,h:.62})},
  hirsch(M){smSchaft(M,'#7a5a3a',1,smR('#5a9a4a'));for(const s of[-1,1])for(const l of[[[1,0,1.3],[4.4,-3,1.1],[5.4,-8,.8],[3.6,-12,.4]],[[4.6,-3.4,.8],[8,-5.4,.4]],[[5.4,-7,.7],[8.4,-10,.4]]])M.s(l.map(([x,y,w])=>[3.5+s*x,y,w]),smR('#d8c4a0','#4a2e1c','#fffbe8'),{rand:1,h:s<0?.64:.5});M.k(3.5,-3.6,2,2,smR('#7ae08a','#1a5a3a','#ffffff'),{rand:1,h:.6});M.p(2,-5,'#ffffff');for(const[x,y]of[[0,2],[7,2.6]])M.k(x,y,1.8,1,smR('#5a9a4a'),{rand:1,h:.62})},
  sonnenblume(M,v){smSchaft(M,'#5a8a3a',1,smR('#6a4426'));M.s([[3.5,7,.7],[0,5,1.3],[-2.6,6.6,.4]],smR('#5a9a3a'),{rand:1,h:.62});M.s([[3.5,10,.7],[7,8,1.3],[9.6,9.6,.4]],smR('#5a9a3a'),{rand:1,h:.5});for(let i=0;i<14;i++){const a=i*Math.PI/7;M.s([[3.5+Math.cos(a)*2,-5+Math.sin(a)*2,1.2],[3.5+Math.cos(a)*4.4,-5+Math.sin(a)*4.4,1.1],[3.5+Math.cos(a)*7,-5+Math.sin(a)*7,.4]],smR(i&1?'#ffc82a':'#f0a01c','#8a3a10','#fffbd0'),{h:.62})}M.k(3.5,-5,3,3,smR('#7a4420','#2a1010','#e8b060'),{rand:1,h:.56,tx:(x,y)=>(x+y)&1?-.14:.08});M.p(3,-6,v.glow,2,2)},
  eiszapfen(M){smSchaft(M,'#7a8aa8',1,smR('#c8e8ff'));for(const[x,a,b,w]of[[-1,-1.8,-6,1],[8,9,-7.4,1],[1.4,.6,-10,1.2],[5.6,6.4,-11.4,1.2],[3.5,3.5,-14,1.6]])M.v([[x-w,1],[x+w,1],[a,b]],smR('#a0dcf8','#2a5a9a','#ffffff'),{rand:1,h:.74,vx:.44});for(const s of[-1,1])M.s([[3.5+s*3.4,2,.8],[3.5+s*4,6,.4]],smR('#a0dcf8','#2a5a9a','#ffffff'),{rand:1,h:.62});M.s([[-1,1.6,1],[3.5,2.4,1.2],[8,1.6,1]],smR('#dfe8f4'),{rand:1,h:.62})},
  polar(M,v){smSchaft(M,'#e0e6f4',1,smR('#4a6ab8'));const r=smR('#bfe4ff','#2a4a9a','#ffffff');for(let i=0;i<6;i++){const a=i*Math.PI/3-1.571,x=Math.cos(a),y=Math.sin(a);M.s([[3.5,-6,.9],[3.5+x*7.4,-6+y*7.4,.5]],r,{h:.64});for(const s of[-1,1]){const b=a+s*.6;M.ln(3.5+x*4,-6+y*4,3.5+x*4+Math.cos(b)*2.6,-6+y*4+Math.sin(b)*2.6,r[5])}}M.k(3.5,-6,1.8,1.8,smR('#ffffff','#4a8ad8'),{h:.6});M.p(3,-7,v.glow,2,2);M.s([[1.4,2.4,.8],[5.6,2.4,.8]],smR('#4a6ab8'),{rand:1})},
  kroete(M){smSchaft(M,'#5a4a34',1,smR('#7a8a4a'));const r=smR('#7aa040','#1c2a1a','#f0ffb0');M.k(4,-2.6,4.6,3.6,r,{rand:1,h:.56,tx:(x,y)=>gbZ(x,y)>.82?-.2:0});M.k(1,-5.4,3.2,2.4,r,{rand:1,h:.62});for(const x of[-.4,3.2]){M.k(x,-7.6,1.4,1.4,r,{rand:1,h:.66});M.p(x,-8,'#ffd84a');M.p(x-1,-8,'#1a0c14')}M.ln(-2,-4,3,-4,'#24301a');M.k(.4,-2,2,1.4,smR('#d8d890'),{h:.6});for(const x of[.6,7])M.s([[x,-.4,1],[x-1,1.4,.9]],r,{rand:1});M.k(3.5,2.4,1.8,1.2,smR('#b070ff'),{rand:1,h:.62})},
  knochen(M,v){for(let y=31;y>4;y-=9){M.s([[3.6,y,1.2],[3.6,y-7,1.1]],smBein,{h:.56});M.k(2.8,y-8,1.2,1.1,smBein,{h:.62});M.k(4.6,y-8,1.2,1.1,smBein,{h:.5})}M.k(3.5,-4.4,4.2,3.9,smBein,{rand:1,h:.6});M.v([[1.4,-1.4],[5.8,-1.4],[5.2,2],[2,2]],smBein,{h:.56});for(const x of[3,4])M.p(x,0,smBein[1],1,2);for(const x of[1.4,5]){M.k(x,-4,1.3,1.3,'#1a0c20');M.p(x,-4,v.glow)}M.p(3,-2,'#1a0c20');for(const s of[-1,1])M.s([[3.5+s*3.4,-7,1.1],[3.5+s*6.4,-9.4,.9],[3.5+s*5.4,-13,.4]],smR('#6a5a5a'),{rand:1,h:s<0?.64:.5});for(const y of[7,8])M.p(2,y,'#7a3ac0',4,1)},
  spinne(M,v){smSchaft(M,'#2a2034',1,smR('#8a8ca8'));const n=smR('#a8a4c8');for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;M.ln(3.5,-6,3.5+Math.cos(a)*7,-6+Math.sin(a)*7,n[3])}for(const q of[3.4,6.6])for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,b=a+Math.PI/4;M.ln(3.5+Math.cos(a)*q,-6+Math.sin(a)*q,3.5+Math.cos(b)*q,-6+Math.sin(b)*q,q>5?n[5]:n[4])}
    const r=smR('#3a2450','#0a0414','#c8a0ff');for(const s of[-1,1])for(const[x,y,a,b]of[[3.4,-9,4.6,-12],[4.4,-7,6.4,-8],[4.4,-4.6,6,-2.6],[3,-3,4,0]])M.s([[3.5,-6,.6],[3.5+s*x,y,.5],[3.5+s*a,b,.4]],r[2]);M.k(3.5,-4.6,2.4,2.7,r,{rand:1,h:.56});M.k(3.5,-8,1.5,1.4,r,{rand:1,h:.62});M.p(3,-5,v.glow,2,1);M.p(3,-4,v.glow);M.p(2,-9,'#ff4060');M.p(4,-9,'#ff4060')},
  eber(M){smStiel(M,19,'#5a3a24',smBein);smBlatt(M,15,-1,8,6.2,'#a8acb8');M.dk(15,2,2.8,2.6,smR('#6a4a38','#1c0c10','#e8c8a0'),{rand:1,h:.58});M.dk(15,4.6,1.6,1.4,smR('#b07a6a'),{rand:1,h:.62});M.dp(15.6,5,'#3a1a1a');M.dp(17,2.6,'#ffd060');for(const u of[13,17])M.ds([[u,3.6,.8],[u+(u>15?2:-2),6,.4]],smBein,{rand:1,h:.68})},
  anker(M){const r=smR('#6a7486');smStiel(M,20,'#6a4a30',smR('#6a7486'));M.ds([[14,-8,.4],[17.6,-7,1.3],[20.4,-3,1.7],[21,0,1.8],[20.4,3,1.7],[17.6,7,1.3],[14,8,.4]],r,{rand:1,h:.6});for(const s of[-1,1])M.dv([[14,s*9.6],[17.4,s*8.8],[16.4,s*5.6]],r,{rand:1,h:s<0?.56:.7});M.ds([[11,-3.4,.9],[11,3.4,.9]],r,{rand:1,h:.62});M.dk(20.6,0,1.2,1.2,smR('#4ac0c0'),{rand:1,h:.62});for(const[u,w]of[[7,1.4],[5.6,-1.4],[4.2,1.4]])M.dk(u,w,.9,.9,smStahl,{rand:1,h:.6})},
  donner(M,v){SW_ART.hammer(M,{c:'#4a5a8a',big:1});for(const s of[-1,1])for(const[a,b,c,d]of[[17.6,2.6,20,4],[20,4,19.4,5.2],[19.4,5.2,22.4,6.6]])M.dl(a,s*b,c,s*d,v.glow);M.dk(20,0,1.7,1.7,smR(v.glow,'#6a5a10','#ffffff'),{rand:1,h:.6});for(const[a,b]of[[25.4,-4],[26.4,-3],[25.6,3],[27,4]])M.dp(a,b,v.glow)},
  loewe(M){smSchaft(M,'#7a3a24',0,smGold);smSpitze(M,3.5,-5,-15,2.3,'#d8dce6');for(const s of[-1,1])M.s([[3.5+s*2,-6,1],[3.5+s*5,-8,.9],[3.5+s*5.6,-11,.4]],smStahl,{rand:1,h:.62});for(let i=0;i<12;i++){const a=i*Math.PI/6;M.k(3.5+Math.cos(a)*3.2,-2+Math.sin(a)*3.2,1.4,1.4,smR(i&1?'#c8741c':'#e09a2c','#5a2010','#ffe8a0'),{h:.6})}M.k(3.5,-2,2.5,2.4,smR('#f0c050','#6a3010','#fff8d0'),{h:.62});M.p(2,-3,'#3a1a10');M.p(5,-3,'#3a1a10');M.p(3,-1,'#6a2a18',2,1);M.s([[2.6,2.6,1],[0,5,1.1],[-1.4,8.4,.4]],smR('#b8242f'),{rand:1,h:.6})},
  frostl(M,v){smSchaft(M,'#4a6a9a',0,smR('#c8f0ff'));M.v([[1,0],[6,0],[7.4,-6],[3.6,-18],[-.4,-7]],smR('#8accf4','#1c4a9a','#ffffff'),{rand:1,h:.76,vx:.5});M.ln(3,-15,3,-2,'#ffffff');M.ln(4,-12,5,-3,v.glow);for(const s of[-1,1])M.v([[3.5+s*1.6,.6],[3.5+s*2,-3],[3.5+s*7,-6]],smR('#a8e0fc','#1c4a9a','#ffffff'),{rand:1,h:.7});M.s([[1,1,1],[6,1,1]],smR('#dfe8f4'),{rand:1,h:.62});for(const x of[1,6])M.s([[x,2,.7],[x,5,.4]],smR('#c8f0ff'));for(const y of[9,14,25])M.p(3,y,v.glow,2,1)}
};

/* ---------- Alte Stücke bekommen ihre eigene Form ---------- */
for(const[id,v]of Object.entries({hauptmannsspeer:{k:'hauptmann'},ritterlanze:{k:'lanze'},sonnenpike:{k:'sonne',fx:'#ffd050'},koenigsspeer:{k:'koenig',fx:'#ffe07a'},
  bruchklinge:{k:'bruch'},drachenzahn:{k:'drachenzahn',fx:'#ff8a4a'},drachenstab:{k:'drachenstab',fx:'#ff8a4a'},bartaxt:{k:'bart'},
  nordklinge:{g:'#5a8ac0',gem:'#9ae0ff'},kesselglut:{glut:1,c:'#b86a48',edge:'#ffd070'},baerentoeter:{c:'#a8786a',edge:'#ffe0d0'},zwoelfschwur:{gem:'#bfe8ff'}}))Object.assign(EQ[id].v,v);

/* ---------- Bild einer Waffe holen; kleine Ansichten für Karte und Menü ---------- */
const SM_C=new Map(),SM_HOCH=new Set(['speer','stab','gabel','krumm','stock','korb']);
function smWaffe(w){const key=JSON.stringify(w);let r=SM_C.get(key);if(r)return r;
  const f=SW_BILD[w.k]||SW_ART[w.t];if(!f)r=[];else{const M=smPinsel();f(M,w);r=M.bild()}
  SM_C.set(key,r);return r}
function smKlein(w,ansicht){
  const key=ansicht+JSON.stringify(w);let r=SM_C.get(key);if(r)return r;
  const m=new Map();for(const p of smWaffe(w))m.set(p[0]+','+p[1],p[4]);
  const hoch=SM_HOCH.has(w.t),s=hoch?.62:.68,[hx,hy]=ansicht==='s'?(hoch?[2.5,15.5]:[3.5,15.5]):[13.5,17.5],a=!hoch&&ansicht==='v'?-Math.PI/4:0,co=Math.cos(a),si=Math.sin(a);r=[];
  for(let ty=-12;ty<25;ty++)for(let tx=-18;tx<24;tx++){const z={};let n=0;
    for(let u=0;u<3;u++)for(let v=0;v<3;v++){const dx=(tx+(u+.5)/3-hx)/s,dy=(ty+(v+.5)/3-hy)/s,c=m.get(Math.floor(4+dx*co-dy*si)+','+Math.floor(19.5+dx*si+dy*co));if(c){z[c]=(z[c]||0)+1;n++}}
    if(n>=4){let b=null;for(const c in z)if(!b||z[c]>z[b])b=c;r.push([tx,ty,1,1,b])}}
  SM_C.set(key,r);return r}
function hdWeapon(A,w){for(const p of smWaffe(w))A(...p)}
function sideWeapon(A,w){for(const p of smKlein(w,'s'))A(...p)}
function weapon(A,w){for(const p of smKlein(w,'v'))A(...p)}

/* ---------- Helme und Kopfschmuck der Kampffigur ----------
   Kopf im Halbprofil nach links: Gesicht x 5..14, y 5..13, Kuppel um 12.8/2.8 */
function smKuppel(M,hv){
  const r=smR(hv.c),g=hv.wings?smR(hv.wings):hv.trim?smR(hv.trim):r;
  M.s([[16.6,5,2.4],[17.6,9,2],[17.2,12.6,1.4]],r,{rand:1,h:.46});
  M.k(12.8,3.2,7.2,7.4,r,{rand:1,h:.56,wo:(x,y)=>y<5});M.s([[7.4,1,.7],[9.4,-2,.8]],r[6]);
  M.s([[12.4,-3.6,.6],[14.6,-.6,.8],[14.8,3,.7]],r,{rand:1,h:.66});
  M.v([[12.4,5],[15.6,5],[15.4,10],[13.6,12.6],[12.6,10]],r,{rand:1,h:.6});M.p(14,7,r[6]);
  M.s([[5.6,4.6,.9],[12,5.2,1],[19.4,4.4,.9]],g,{rand:1,h:.62});for(const x of[8,11,14,17])M.p(x,4,g[6]);
  M.s([[5.6,5,.8],[5.2,8,.5]],r,{h:.66});
  return{r,g}
}
const smFluegel=(M,g,x,y,k=1)=>{for(const[a,b]of[[6,-1],[7,-4.6],[6.4,-8]])M.s([[x,y,1.4],[x+a*.55*k,y+b*.4,1.4],[x+a*k,y+b*k,.4]],g,{rand:1,h:.62})};
// Zusätze: hinten = hinter der Kuppel, vorn = darüber
const SM_HELM={
  schlicht:{},
  sonne:{vorn(M,hv,{g}){smFluegel(M,g,15.4,2);M.k(9.4,1.4,1.9,1.9,g,{rand:1,h:.64});M.p(9,1,'#ffffff')}},
  mond:{vorn(M,hv,{g}){M.s([[6,-7,.4],[6.4,-4,1],[10,-2.2,1.4],[14.6,-3,1.2],[17,-7.6,.4]],g,{rand:1,h:.62});M.k(10,1.6,1.3,1.3,smR('#b070ff'),{rand:1,h:.64})}},
  geweih:{hinten(M,hv){const q=smR(hv.geweih);M.s([[15,-2,1.2],[18.6,-5,1],[19.4,-9,.4]],q,{rand:1,h:.5});M.s([[18.4,-4.6,.8],[21.4,-6,.4]],q,{rand:1})},
    vorn(M,hv){const q=smR(hv.geweih);M.s([[10,-2,1.2],[7,-5.4,1],[7.4,-10,.4]],q,{rand:1,h:.64});M.s([[7.4,-4.8,.8],[4,-6.6,.4]],q,{rand:1,h:.64});M.s([[7,-7,.7],[9.6,-9.6,.4]],q,{rand:1});for(const[x,y]of[[8,2.6],[12,2.4],[16,2.8]])M.k(x,y,2.1,1.2,smR('#5a9a3a'),{rand:1,h:.62})}},
  drache:{hinten(M){M.s([[15.6,1,2],[20,-1.6,1.6],[22.6,-6,1],[22.6,-9.6,.4]],smBein,{rand:1,h:.62})},
    vorn(M,hv,{g}){for(const[x,y]of[[8.6,-3],[11.6,-4.4],[14.6,-3.8]])M.v([[x-1.4,y+1.6],[x+1.6,y+1.6],[x+1.4,y-3]],g,{rand:1,h:.68});M.v([[6.6,3.6],[11,3],[10.4,1.4]],hv.glow);M.p(8,3,'#fff0c0');for(const x of[7,10])M.p(x,6,'#fff8e0',1,2);M.s([[9.6,.4,1.2],[6.6,1,.9]],smBein,{rand:1})}},
  garde:{hinten(M,hv){M.s([[8.6,-5.4,1.4],[13.4,-7.4,2.6],[18.6,-4.6,2.8],[21,1.4,2.2],[20.6,7,.6]],smR(hv.busch),{rand:1,h:.6,tx:(x,y)=>(x+y*2)%4===0?-.16:0,glanz:[.35,.16,.2]})},
    vorn(M,hv,{g}){for(const x of[7,10.4,13.8,17.2])M.v([[x-1.4,3.6],[x+1.4,3.6],[x,.4]],g,{rand:1,h:.68});M.k(8.6,4.4,1.1,1.1,smR('#e02038'),{h:.62})}},
  nacht:{vorn(M,hv,{r}){M.v([[5,5],[13,5],[13.4,10.6],[8,12.4],[5.4,10.4]],r,{rand:1,h:.56});M.ln(5,7,11,7,hv.glow);M.p(5,7,'#ffffff',2,1);M.ln(7,9,7,11,r[0]);M.ln(9,9,9,11,r[0]);M.v([[11,-3],[14.6,-3],[14,-9.6]],smR('#8a94b4'),{rand:1,h:.68});M.v([[15.4,-2],[17.6,-.6],[18.4,-6]],smR('#8a94b4'),{rand:1,h:.56})}},
  walk:{hinten(M){smFluegel(M,smR('#d0dcf0','#3a4a7a','#ffffff'),16.6,2,.86)},vorn(M,hv,{g}){smFluegel(M,smR('#e8f0fc','#3a4a7a','#ffffff'),13.6,1.4,1.05);M.v([[7,4],[11.4,4],[9,0]],g,{rand:1,h:.66});M.k(9,2.8,1,1,hv.glow)}},
  greif:{vorn(M,hv,{g}){M.s([[12,-4,1.4],[7,-3.4,1.7],[3.6,-.6,1.2],[3.4,2.6,.4]],smR('#e8b040','#5a2810','#fff4c8'),{rand:1,h:.62});M.p(7,-3,'#3a1a10');for(const[a,b]of[[18,-6],[20,-2.6],[20.4,1]])M.s([[14,-3,1.4],[(14+a)/2+.6,(b-3)/2,1.3],[a,b,.4]],smR('#f0e6cc','#5a3a20','#ffffff'),{rand:1,h:.6})}},
  eber:{vorn(M,hv,{r}){for(let i=0;i<6;i++)M.s([[9+i*1.9,-3.4+Math.abs(i-2)*.7,1],[10.4+i*2.2,-7+Math.abs(i-2)*1.1,.4]],smR('#5a3a2a','#1a0a0c','#d8a878'),{rand:1,h:.6});for(const x of[6.4,12.4])M.s([[x+1,5,.9],[x-1,3.6,.9],[x-1.6,.6,.4]],smBein,{rand:1,h:.68});M.p(9,2,'#ffd060',2,1)}},
  frostwolf:{hinten(M){for(const[x,y]of[[21,8],[21.6,12],[19.6,15]])M.s([[16.4,6,2],[19,(6+y)/2,1.8],[x,y,.4]],smR('#c4d4e8','#2a3a5a','#ffffff'),{rand:1,h:.52})},
    vorn(M){const f=smR('#c4d4e8','#2a3a5a','#ffffff');M.s([[17,1,2],[13,-3,2.6],[8.6,-1.6,2.2],[5,1.8,1.4]],f,{rand:1,h:.6,tx:(x,y)=>gbZ(x,y>>1)>.78?-.14:0});for(const[x,y]of[[10.6,-9],[16,-8.4]]){M.v([[x-1.4,-3],[x+3,-3],[x,y]],f,{rand:1,h:.68})}M.p(3,1,'#1a1a2a',2,1);M.ln(7,0,9,-.6,'#6ae0ff');for(const x of[5,7])M.p(x,4,'#ffffff',1,2)}},
  asche:{vorn(M,hv,{r}){M.v([[5,5],[7.6,5],[7.4,11],[5.4,9.6]],r,{rand:1,h:.62});M.ln(9,-3,11,1,hv.glow);M.ln(11,1,10,3,hv.glow);M.ln(16,-1,17,3,'#ff9a4a');for(let i=0;i<4;i++)M.s([[14+i,-3+i*.6,1.1],[17+i*1.4,-7+i*2,.4]],smR('#4a4450','#120a14','#c0a8a0'),{rand:1,h:.56})}}
};
const SM_REIF={
  schlicht(M,hv){const r=smR(hv.c);M.s([[5.4,3.6,.7],[10,4.2,.8],[18.4,3,.7]],r,{rand:1,h:.66});M.k(7.4,3.4,1.3,1.4,smR('#4ac0f8','#102060'),{rand:1,h:.62});M.p(7,2,'#ffffff')},
  stern(M,hv){const r=smGold;M.s([[5.4,3.4,.8],[10,4,.9],[18.4,3,.8]],r,{rand:1,h:.62});for(const[x,y]of[[6,-1],[9,-4],[12.4,-6],[15.8,-3.6],[18,-.6]]){M.s([[x,3,.8],[x,y,.4]],r,{rand:1,h:.66});M.p(x,y-1,'#ffffff');M.p(x-1,y,hv.glow,3,1)}M.k(9,2.6,1.3,1.3,smR(hv.glow,'#1a3a7a','#ffffff'),{rand:1,h:.62})},
  bluete(M,hv){const l=smR('#5a9a4a');for(const x of[6,9,12,15,18])M.k(x,2.8+Math.abs(x-12)*.05,1.9,1.1,l,{rand:1,h:.6});for(const[x,y,c]of[[7,2,'#ff9ac0'],[11,1.4,'#ffffff'],[15,1.6,'#ffb0d0'],[18.4,3.4,'#ffe07a']]){const f=smR(c,'#7a2a5a','#ffffff');for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]])M.k(x+a,y+b,.9,.9,f,{h:.62});M.p(x,y,'#ffc82a')}M.s([[18.6,4,.7],[20,8,.6],[19.4,11,.4]],l,{rand:1})},
  eis(M,hv){const r=smR('#a0dcf8','#2a5a9a','#ffffff');M.s([[5.4,3.6,.8],[10,4.2,.9],[18.4,3,.8]],smR('#dfe8f4'),{rand:1,h:.62});for(const[x,y]of[[6.4,-1.4],[9,-4.4],[12.2,-8],[15.4,-4.4],[18,-1.4]])M.v([[x-2,3.4],[x+2,3.4],[x+.6,(y+3)/2],[x,y],[x-.8,(y+3)/2]],r,{rand:1,h:.74,vx:.45});M.p(9,2,hv.glow,2,2)},
  spinne(M,hv){M.v([[4.8,4],[12.6,4.6],[13,9],[9,8.4],[4.4,9]],smR('#3a2a50'),{h:.5,wo:(x,y)=>(x+y)%2===0||y<5});M.s([[5.4,3.4,.7],[10,4,.8],[18.6,3,.7]],smR('#8a8ca8'),{rand:1,h:.64});M.s([[17.6,3,1.6],[20,9,1.8],[20,16,1.4],[21,20,.4]],smR('#4a3468'),{rand:1,h:.52,tx:(x,y)=>(x+y)%3===0?.16:0});const r=smR('#3a2450','#0a0414','#c8a0ff');for(const s of[-1,1])for(const d of[1.4,3])M.ln(9+s,1.6,9+s*d*1.2,-1.6+d,r[3]);M.k(9,1.8,1.7,1.7,r,{rand:1,h:.6});M.p(9,2,hv.glow)}
};
SM_REIF.phoenix=(M,hv)=>{const f=smR('#ff8a2a','#7a1a10','#fff0a0');M.s([[5.4,3.6,.8],[10,4.2,.9],[18.4,3,.8]],smGold,{rand:1,h:.62});for(const[x,y,b]of[[6.6,-1,-1],[9.4,-5,-.6],[12.6,-8.4,.6],[15.6,-5,1.4],[18,-1,2]])M.s([[x,3,1.1],[x+b*.4,(y+3)/2,1.3],[x+b,y,.4]],f,{rand:1,h:.68});for(const[x,y]of[[9,-1],[12,-3],[15,-1]])M.p(x,y,'#ffe9a0',1,3);M.k(9,2.8,1.4,1.4,smR(hv.glow,'#a03010','#ffffff'),{rand:1,h:.62})};
// malt eine Kopfbedeckung; false heißt: hier gibt es keine neue Zeichnung
function smKopf(M,hv,o){
  if(hv.t==='helm'){const z=SM_HELM[hv.k||(hv.mond?'mond':hv.geweih?'geweih':hv.wings?'sonne':'schlicht')]||{};if(z.hinten)z.hinten(M,hv);const f=smKuppel(M,hv);if(z.vorn)z.vorn(M,hv,f);return true}
  if(hv.t==='reif'){(SM_REIF[hv.k]||SM_REIF.schlicht)(M,hv);return true}
  if(hv.t==='hut'&&hv.k==='rabe'){const f=smR('#383064','#0a0614','#a8a0f0');for(const[x,y]of[[23,-9],[25,-5],[24,-12]])M.s([[16,-1,1.2],[(16+x)/2+.6,(y-1)/2-1,1.5],[x,y,.4]],f,{rand:1,h:.6,tx:(a,b)=>(a+b)%3===0?-.14:0});heHexenhut(M,hv.c,0);M.ln(7,0,17,0,smR(hv.trim)[4]);M.k(10,-.4,1.6,1.6,smR(hv.glow,'#3a1a7a','#ffffff'),{rand:1,h:.62});return true}
  return false}
// Katzenohren auf der Kapuze
function smOhren(M,hv){if(hv.k==='schatten'){// Mondsichel und Saum aus violettem Licht
  M.s([[7.4,0,.5],[8.6,2.4,.9],[11,2.6,.5]],smR(hv.glow,'#3a1a5a','#ffffff'),{rand:1,h:.66});M.p(18,2,hv.glow);M.p(19,6,hv.glow);M.p(19,10,hv.glow)}
 if(hv.k!=='katze')return;const r=smR(hv.c);for(const[x,y,h]of[[9,-1.4,.7],[15.4,-2,.56]]){M.v([[x-1.8,y+1],[x+2.6,y+1],[x+.2,y-5.4]],r,{rand:1,h});M.v([[x-.6,y],[x+1.4,y],[x+.4,y-3]],'#c07a8a')}M.p(7,4,hv.glow);M.p(10,3,hv.glow)}

/* ---------- Schmuck der besonderen Rüstungen ----------
   h: hinter dem Körper, b: Brust, s: Schulter (Kampffigur); p: Porträt. Brust etwa x 9..17, y 14..26, Schulter um 13/15 */
const smFell=(M,c,l,h=.56)=>{const r=Array.isArray(c)?c:smR(c,'#1e0c10','#fff0d8');for(const[a,b,x,y]of l)M.s([[a,b,1.5],[(a+x)/2,(b+y)/2,1.2],[x,y,.4]],r,{rand:1,h})};
const smSeiten=f=>{for(const e of[-1,1])f(d=>32+e*d,e<0?.62:.5,e)};
const smBrosche=(M,c,g=smGold)=>{M.k(32,55,3.4,3.4,g,{rand:1,h:.62});M.k(32,55,2,2,smR(c,'#2a1040','#ffffff'),{h:.6});M.p(31,54,'#ffffff')};
const SM_RUEST={
 drache:{b(M,a){M.v([[9,14],[16.4,14],[16.6,21],[9.4,21]],smR(a.c),{h:.6,tx:HE_SCHUPPE});M.k(10.6,16.4,1.6,1.8,smR(a.glow,'#5a1010','#fff8d0'),{rand:1,h:.62});for(const x of[9.6,13,16.4])M.v([[x-.8,23.6],[x+1,23.6],[x,26.6]],smBein,{rand:1,h:.66})},
  s(M,a){M.k(13.4,15.2,4.4,3.4,smR(a.c),{rand:1,h:.62,tx:HE_SCHUPPE});M.s([[9.6,17.6,.7],[13.4,18.6,.8],[17.4,17.4,.6]],smGold,{rand:1});M.s([[15.4,12.8,1.3],[18.4,10,1],[19.4,5.6,.4]],smBein,{rand:1,h:.64});M.s([[12.4,12.6,1.1],[13.4,9,.4]],smBein,{rand:1,h:.66})},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),56,11,7,smR(a.c),{rand:1,h,tx:(x,y)=>{const e=(y-47)>>2;return((x+(e&1)*3)%6+6)%6===0?-.2:((y-47)&3)*-.05+.06}});M.s([[X(19),50,2.4],[X(25),45,2],[X(29),36,.5]],smBein,{rand:1,h});M.s([[X(14),51,1.6],[X(17),44,.5]],smBein,{rand:1,h});M.s([[X(11),59,.9],[X(21),62,1],[X(30),58,.8]],smGold,{rand:1,h})});smBrosche(M,a.glow)}},
 garde:{h(M){M.v([[13,24],[20,25],[23,30],[14,30.6]],smR('#f6f2ea'),{rand:1,h:.62,tx:(x,y)=>(x*3+y*5)%9===0?-.4:0})},
  b(M,a){M.s([[10.6,14.6,.7],[10.6,22,.7]],smGold,{h:.64});M.s([[8.8,17.4,.7],[14.4,17.4,.7]],smGold,{h:.64});M.k(10.6,17.4,1.3,1.3,smGold,{rand:1,h:.66});M.ln(9,24,17,24,smGold[4]);M.ln(12,25,12,27,smGold[3])},
  s(M,a){M.s([[9,12.6,1.1],[13,13.2,1.3],[17.6,12,1.1]],smR('#f6f2ea'),{rand:1,h:.6,tx:x=>x%4===0?-.5:0});M.k(13.2,16,3.9,3,smGold,{rand:1,h:.62});M.k(12.6,16.2,1.5,1.4,smR('#c07a1c','#4a1c10','#fff0b0'),{rand:1,h:.62});M.p(12,16,'#4a1c10');M.p(13,16,'#4a1c10');for(let x=10;x<17;x+=2)M.p(x,19,smGold[4],1,2)},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),55.4,10,6.4,smGold,{rand:1,h});for(let i=0;i<10;i++){const t=i*Math.PI/5;M.k(X(20)+Math.cos(t)*4.4,54.6+Math.sin(t)*3.8,1.7,1.7,smR('#c07a1c','#4a1c10','#ffe8a0'),{h})}M.k(X(20),54.6,3.4,3.2,smGold,{rand:1,h:.64});M.p(X(20)-2,54,'#3a1610');M.p(X(20)+1,54,'#3a1610');M.p(X(20)-1,56,'#6a2a18',2,1)});M.s([[21,49,2.2],[27,51.4,2.6],[32,52,2.6],[37,51.4,2.6],[43,49,2.2]],smR('#f6f2ea'),{rand:1,h:.6});for(const[x,y]of[[22,49],[27,51],[32,53],[37,51],[42,49]])M.p(x,y,'#241c22',1,2);M.s([[32,55,.9],[32,60,.9]],smGold)}},
 nacht:{b(M,a){M.v([[9,14],[13.6,14],[12.4,20],[10,21]],smR(a.trim),{h:.5});M.ln(10,15,10,20,a.glow);M.ln(12,16,11.4,20,a.glow);for(const x of[9,13])M.p(x,23,a.glow,1,2)},
  s(M,a){M.k(13.2,15.6,4.2,3.2,smR(a.c,'#08060f','#a8b0d8'),{rand:1,h:.66});M.v([[13,13.4],[17,14],[21.4,7.6]],smR('#8a94b4'),{rand:1,h:.7});M.v([[10.4,13],[13.4,12.8],[14.8,8]],smR('#8a94b4'),{rand:1,h:.64});M.ln(10,16,15,16,a.glow);M.s([[9.8,18,.6],[16.8,18,.6]],smR(a.trim),{rand:1})},
  p(M,a){smSeiten((X,h,e)=>{M.k(X(21),56,11,7,smR(a.c,'#08060f','#a8b0d8'),{rand:1,h:h+.06});M.v([[X(15),52],[X(24),53],[X(31),39]],smR('#8a94b4'),{rand:1,h:h+.1});M.v([[X(11),53],[X(17),53],[X(19),44]],smR('#8a94b4'),{rand:1,h:h+.06});M.s([[X(14),57,.6],[X(27),57,.6]],a.glow);M.ln(X(4),53,X(6),60,a.glow)});M.ln(32,54,32,60,a.glow)}},
 walk:{h(M){const f=smR('#e4ecfa','#3a4a7a','#ffffff');for(const[x,y]of[[25,12],[25.6,16],[23.6,20]])M.s([[15,15,1.4],[(15+x)/2,(15+y)/2-.6,1.7],[x,y,.4]],f,{rand:1,h:.52})},
  b(M,a){M.v([[9,14.4],[12.6,14.4],[12.6,21],[10.6,23],[9,21]],smR(a.tab),{rand:1,h:.64});M.k(10.8,17,1.2,1.2,a.glow);M.p(10,16,'#ffffff');M.s([[9,22.4,.7],[16.6,22.4,.7]],smGold,{rand:1});M.v([[10,24],[13,24],[11.4,28]],smR(a.tab),{rand:1,h:.62})},
  s(M,a){M.k(13,15.6,3.9,3,smR(a.c),{rand:1,h:.68});const f=smR('#e8f0fc','#3a4a7a','#ffffff');for(const[x,y]of[[20,9.6],[20.6,12.8],[19.4,15.6]])M.s([[13,14.4,1],[(13+x)/2,(14.4+y)/2-.4,1.2],[x,y,.4]],f,{rand:1,h:.66});M.k(12.4,15.4,1.2,1.2,smR(a.glow,'#1a3a7a','#ffffff'),{rand:1,h:.62});M.s([[9.8,18,.6],[16,18.2,.6]],smGold,{rand:1})},
  p(M,a){smSeiten((X,h)=>{for(const[d,y]of[[31,38],[31,45],[29,51]])M.s([[X(13),54,2],[X((13+d)/2+1),(54+y)/2,2.6],[X(d),y,.5]],smR('#e4ecfa','#3a4a7a','#ffffff'),{rand:1,h});M.k(X(20),57,9,5.6,smR(a.c),{rand:1,h:h+.08});M.s([[X(12),60,.8],[X(28),60,.8]],smGold,{rand:1})});M.v([[27,52],[37,52],[38,61],[26,61]],smR(a.tab),{rand:1,h:.62});smBrosche(M,a.glow)}},
 baer:{h(M,a){smFell(M,a.fell,[[15,14,20,15],[17,16,22,20],[17,20,22,25],[15,22,19,28],[14,20,16,28]],.48)},
  b(M,a){for(const[x,y]of[[9.6,16],[11.6,17],[13.6,16.6]])M.v([[x-.8,y-1],[x+1,y-1],[x,y+2.6]],smBein,{rand:1,h:.68});M.k(12,22.4,1.4,1.3,smGold,{rand:1,h:.62})},
  s(M,a){const f=smR(a.fell,'#2a1a14','#fff4e0');M.k(13,14.4,4.8,2.8,f,{rand:1,h:.56});smFell(M,f,[[9.6,15,7.4,18.6],[11.6,16,10.6,20],[13.8,16,14,20.4],[15.8,15.6,17.6,19.4],[16.6,14,20,16]],.56);M.k(11.4,12.8,1.6,1.3,f,{rand:1,h:.66});M.k(15.8,12.6,1.4,1.2,f,{rand:1,h:.58});M.p(11,15,'#2a1a14');M.p(14,15,'#2a1a14')},
  p(M,a){const f=smR(a.fell,'#2a1a14','#fff4e0');smSeiten((X,h)=>{M.k(X(20),54,13,7,f,{rand:1,h:h-.04,tx:(x,y)=>gbZ(x,y>>1)>.76?-.12:0});for(const[d,y,x,b]of[[8,52,7,59],[12,53,12,61],[17,52,18,60],[22,52,25,60],[27,53,31,60],[16,49,19,44],[22,49,27,45]])M.s([[X(d),y,2],[X((d+x)/2),(y+b)/2,1.6],[X(x),b,.5]],f,{rand:1,h})});for(const x of[24,28,36,40])M.v([[x-1.6,53],[x+1.6,53],[x,60]],smBein,{rand:1,h:.66})}},
 schatten:{h(M,a){M.v([[13,14],[18,14],[22,22],[23.6,30],[20.6,28],[19,31],[16.6,28],[14,30]],smR(a.tuch,'#0a0614','#b8a0e0'),{rand:1,h:.5,tx:(x,y)=>Math.sin((x-y*.3)*1.4)*.16})},
  b(M){M.s([[9,21,.6],[12,18,.7],[15.6,15,.6]],smR('#8a6ab0'),{rand:1});for(const[x,y]of[[10,20],[13,17]])M.p(x,y,'#e8ecf4',1,2)},
  s(M,a){const t=smR(a.tuch,'#0a0614','#b8a0e0');M.s([[8.6,14,1.2],[12.6,15,2.4],[17.4,13.6,1.8]],t,{rand:1,h:.6});M.s([[13,16,2.2],[13.6,19.4,1.4],[12.6,22,.4]],t,{rand:1,h:.54});M.k(11.6,14.6,1.3,1.3,smStahl,{rand:1,h:.62});M.p(11,14,a.glow)},
  p(M,a){const t=smR(a.tuch,'#0a0614','#b8a0e0');smSeiten((X,h)=>M.s([[X(29),60,5],[X(20),54,6],[X(8),52.4,4.4]],t,{rand:1,h:h-.02,tx:(x,y)=>Math.sin((x+y*.6)*.8)*.09}));M.s([[18,49,1],[32,55,1.6],[46,49,1]],t,{rand:1,h:.64});smBrosche(M,a.glow,smStahl)}},
 phoenix:{h(M){for(const[x,y,c]of[[24,17,'#ff8a2a'],[25,23,'#e03a1a'],[23,29,'#ffb030']])M.s([[14,16,1.4],[(14+x)/2+1,(16+y)/2,1.9],[x,y,.4]],smR(c,'#6a1410','#fff4c0'),{rand:1,h:.54})},
  b(M,a){for(const[x,y]of[[6.6,27],[9,25],[11.6,26.6],[14,24.6],[16.6,26.6]])M.s([[x,31.4,1.3],[x+.6,(31+y)/2,.9],[x,y,.4]],smR('#ffb030','#c03010','#fff4b0'),{h:.64});M.k(11,16.6,1.5,1.5,smR(a.glow,'#c04a10','#ffffff'),{rand:1,h:.6})},
  s(M){for(const[x,y,c]of[[20.4,8.4,'#ffc040'],[20.4,12.4,'#ff8a2a'],[19,16,'#e03a1a']])M.s([[12,14.6,1.4],[(12+x)/2,(14.6+y)/2-.4,1.5],[x,y,.4]],smR(c,'#6a1410','#fff4c0'),{rand:1,h:.62});M.k(12.4,14.8,2.8,1.8,smR('#ff8a2a','#6a1410','#fff4c0'),{rand:1,h:.62});M.s([[10,16.4,.6],[15,16.6,.6]],smGold)},
  p(M,a){smSeiten((X,h)=>{for(const[d,y,c]of[[31,37,'#ffc040'],[31,45,'#ff8a2a'],[29,52,'#e03a1a']])M.s([[X(12),55,2.2],[X((12+d)/2+1),(55+y)/2+1,3],[X(d),y,.5]],smR(c,'#6a1410','#fff4c0'),{rand:1,h});M.k(X(18),58,9,4,smR('#ff8a2a','#6a1410','#fff4c0'),{rand:1,h})});smBrosche(M,a.glow)}},
 stern:{h(M,a){M.s([[14.6,14,1.4],[18.4,10,1.5],[19.4,5,.4]],smR(a.c,'#080a24','#90a8f0'),{rand:1,h:.56});M.ln(17,12,19,6,smGold[4])},
  b(M,a){for(const[x,y]of[[13,17],[15,20],[8,25],[15,24],[17,28],[11,28],[13,25]])M.p(x,y,a.glow);for(const[x,y]of[[8,28],[15,26]]){M.p(x-1,y,a.glow,3,1);M.p(x,y-1,a.glow,1,3);M.p(x,y,'#ffffff')}},
  s(M,a){M.k(12.8,14.6,4,2.4,smR(a.c,'#080a24','#90a8f0'),{rand:1,h:.62});M.s([[9,16,.7],[13,17.2,.8],[17,15.6,.7]],smGold,{rand:1});M.p(11,14,a.glow,3,1);M.p(12,13,a.glow,1,3);M.p(12,14,'#ffffff')},
  p(M,a){smSeiten((X,h)=>{M.s([[X(12),54,2.4],[X(17),47,2],[X(19),38,.5]],smR(a.c,'#080a24','#90a8f0'),{rand:1,h});M.k(X(21),56,11,6,smR(a.c,'#080a24','#90a8f0'),{rand:1,h:h+.04});M.s([[X(11),59.6,.8],[X(21),62,.9],[X(31),58,.8]],smGold,{rand:1});M.p(X(21)-2,55,a.glow,5,1);M.p(X(21),53,a.glow,1,5);M.p(X(21),55,'#ffffff');M.p(X(14),56,a.glow);M.p(X(27),53,a.glow)});smBrosche(M,a.glow)}},
 rabe:{h(M){const f=smR('#383064','#0a0614','#a8a0f0');for(const[x,y]of[[23,18],[24.6,23],[23.6,28],[20,30]])M.s([[14.6,14,1.4],[(14.6+x)/2+1,(14+y)/2,2],[x,y,.4]],f,{rand:1,h:.5})},
  b(M,a){M.s([[9,21.6,.6],[16.6,21.6,.6]],smR(a.trim),{rand:1});M.k(11.6,16,1.2,1.2,a.glow);for(const x of[6,9,12,15,18])M.s([[x+.6,28,.9],[x,31,.4]],smR('#26203e','#0a0614','#8078c8'),{rand:1})},
  s(M){const f=smR('#383064','#0a0614','#a8a0f0');for(const[a,b,x,y]of[[15,15,20,17.6],[13,16,16.4,20],[11,16,12,20],[9.6,15,8,18.6],[15,13.4,20,12],[12.6,13.6,17.6,10]])M.s([[a,b,1.4],[(a+x)/2,(b+y)/2,1.3],[x,y,.4]],f,{rand:1,h:.62});M.k(12.6,14,3,1.5,f,{rand:1,h:.62})},
  p(M,a){const f=smR('#383064','#0a0614','#a8a0f0');smSeiten((X,h)=>{for(let z=2;z>=0;z--)for(let i=0;i<5;i++){const d=9+i*5+z*1.6,y=48+z*3.4+i*.6;M.s([[X(d),y,2.2],[X(d+1),y+3,2],[X(d+2),y+7,.5]],f,{rand:1,h:h-.02})}for(const[d,y]of[[25,41],[30,44]])M.s([[X(16),50,1.4],[X(d),y,.5]],f,{rand:1,h})});smBrosche(M,a.glow,smR(a.trim))}},
/* neue Stücke */
 greif:{b(M,a){M.s([[13.6,15,.7],[10.6,17,.9],[9.4,20,.4]],smR('#e8b040','#5a2810','#fff4c8'),{rand:1,h:.62});M.s([[14,18,.6],[11.6,20,.8],[11,22,.4]],smR('#e8b040','#5a2810','#fff4c8'),{rand:1});M.ln(9,24,17,24,smGold[4])},
  s(M){const f=smR('#f0e6cc','#5a3a20','#ffffff');M.k(13,15.6,3.9,2.8,smR('#c08a3a','#4a2010','#fff0b8'),{rand:1,h:.62});for(const[x,y]of[[8.6,18],[11.6,19.6],[14.8,19.6],[18,18]])M.s([[13,13.6,1.2],[(13+x)/2,(13.6+y)/2,1.4],[x,y,.4]],f,{rand:1,h:.6});M.k(13.4,13.2,2.4,1.3,f,{rand:1,h:.64})},
  v(A){for(const x of[1,11]){A(x,11,4,2,'#f0e6cc',1);A(x,13,4,1,'#c08a3a')}},q(A){A(6,10,4,2,'#f0e6cc',1);A(6,12,4,1,'#c08a3a')},
  p(M){const f=smR('#f0e6cc','#5a3a20','#ffffff');smSeiten((X,h)=>{M.k(X(21),57,10,6,smR('#c08a3a','#4a2010','#fff0b8'),{rand:1,h});for(const[d,x]of[[27,31],[22,24],[17,17],[12,10]])M.s([[X(d-1),50,2.4],[X((d+x)/2),54,2.4],[X(x),60,.5]],f,{rand:1,h})});smBrosche(M,'#ffb030')}},
 loewe:{b(M,a){M.s([[9,15,.7],[12.6,15,.7]],smGold);const l=smR('#ffd050','#8a3a10','#fff8d0');M.k(10.6,18.4,1.5,1.5,l,{h:.62});M.s([[11.4,19.4,.9],[12.4,22,.8]],l);M.s([[12.4,20.6,.5],[14,19,.4]],l);M.ln(8,26,13,26,smGold[4])},
  s(M){M.k(13,15.6,3.7,2.9,smR('#a4acbc'),{rand:1,h:.64});M.k(12.6,15.4,2.1,2,smR('#d0821c','#5a2010','#ffe8a0'),{rand:1,h:.6});M.k(12.6,15.4,1.2,1.1,smR('#ffd050'),{h:.62});M.s([[9.8,17.8,.6],[16.6,17.8,.6]],smGold,{rand:1})},
  v(A,a,r){for(const x of[1,11])A(x,11,4,3,'#a4acbc',1);if(!r){A(7,14,2,3,'#ffd050');A(6,15,1,1,'#ffd050')}},q(A){A(6,10,4,3,'#a4acbc',1)},
  p(M){smSeiten((X,h)=>{M.k(X(21),56,10.6,6.6,smR('#a4acbc'),{rand:1,h:h+.04});for(let i=0;i<9;i++){const t=i*Math.PI/4.5;M.k(X(21)+Math.cos(t)*3.8,55.6+Math.sin(t)*3.4,1.5,1.5,smR('#d0821c','#5a2010','#ffe8a0'),{h})}M.k(X(21),55.6,2.8,2.6,smR('#ffd050'),{h:.62});M.p(X(21)-1,55,'#4a1c10');M.p(X(21)+1,55,'#4a1c10')})}},
 eber:{h(M){smFell(M,'#6a4a38',[[15,13,20,12],[16,15,21,17],[16,18,20,23]],.5)},
  b(M){M.v([[9.4,15],[15.6,15],[15,21],[10,21]],smR('#8a8c98'),{rand:1,h:.62});for(const[x,y]of[[10,16],[14,16],[10,20],[14,20]])M.p(x,y,'#ffffff');for(const s of[-1,1])M.s([[12.4,19.4,.8],[12.4+s*2,18.6,.7],[12.4+s*2.6,16.4,.4]],smBein,{rand:1,h:.66})},
  s(M){M.k(13,15.6,3.9,3,smR('#8a8c98'),{rand:1,h:.62});smFell(M,'#6a4a38',[[10,14,8,12],[12,13.6,11.6,10.4],[14,13.6,15.4,10.4],[16,14.4,19.4,12.4]],.6);M.s([[12,16,.9],[9.4,15.4,.9],[8.4,12.8,.4]],smBein,{rand:1,h:.68})},
  v(A){for(const x of[0,12]){A(x,11,4,3,'#8a8c98',1);A(x,10,4,1,'#6a4a38')}},q(A){A(6,10,5,3,'#8a8c98',1);A(6,9,5,1,'#6a4a38')},
  p(M){smSeiten((X,h)=>{M.k(X(21),57,10.6,6,smR('#8a8c98'),{rand:1,h:h+.04});smFell(M,'#6a4a38',[[X(12),51,X(10),46],[X(16),50.6,X(17),44],[X(21),50.6,X(24),44.6],[X(25),52,X(31),47]],h);M.s([[X(16),57,1.4],[X(23),56,1.3],[X(26),50,.5]],smBein,{rand:1,h:h+.06})})}},
 frostwolf:{h(M){const f=smR('#c4d4e8','#2a3a5a','#ffffff');M.s([[16,14,2],[20,19,2.4],[21.6,25,1.9],[20.4,30,.5]],f,{rand:1,h:.5,tx:(x,y)=>gbZ(x,y>>1)>.76?-.14:0});smFell(M,f,[[18,17,23,18],[20,21,24.6,23]],.54)},
  b(M,a){for(const[x,y]of[[10,16],[13,17.6]])M.v([[x-1,y-1],[x+1.2,y-1],[x,y+3]],'#e8f4ff');M.k(12,22.4,1.3,1.2,smR('#6ae0ff','#1a3a7a','#ffffff'),{rand:1,h:.62})},
  s(M){const f=smR('#c4d4e8','#2a3a5a','#ffffff');M.k(13,14.6,4.3,2.6,f,{rand:1,h:.6});smFell(M,f,[[9.6,15,7.4,18],[11.6,16,11,19.6],[14,16,14.6,19.8],[16,15,18.6,18.4],[12,13,10.4,10],[15.4,13,16.6,9.6]],.62)},
  v(A,a,r){for(const x of[0,11]){A(x,10,5,3,'#c4d4e8',1);A(x+1,13,1,1,'#ffffff')}if(r)A(5,12,6,8,'#c4d4e8',1)},q(A){A(5,10,6,3,'#c4d4e8',1);A(10,13,3,6,'#a4b4cc',1)},
  p(M){const f=smR('#c4d4e8','#2a3a5a','#ffffff');smSeiten((X,h)=>{M.k(X(20),54,12.4,6.4,f,{rand:1,h:h-.02});for(const[d,y,x,b]of[[9,52,7,59],[13,53,13,61],[18,53,20,61],[24,53,28,60],[15,49,17,43],[21,49,26,44],[25,51,32,48]])M.s([[X(d),y,2],[X((d+x)/2),(y+b)/2,1.6],[X(x),b,.5]],f,{rand:1,h})});for(const x of[26,32,38])M.v([[x-1.6,54],[x+1.6,54],[x,60]],'#e8f4ff')}},
 asche:{b(M,a){M.ln(10,14,11,17,a.glow);M.ln(11,17,10,20,a.glow);M.ln(14,15,13,18,'#ff9a4a');M.ln(13,18,14,21,a.glow);M.p(11,17,'#ffe08a');for(const x of[9,12,15])M.p(x,25,a.glow)},
  s(M,a){M.v([[9,17.6],[9.6,13.6],[13,12],[17.4,13.4],[18,17],[15.6,16.6],[14.4,19],[12.4,17.4],[10.8,19]],smR(a.c),{rand:1,h:.66});M.ln(11,14,13,16,a.glow);M.ln(13,16,15,14,'#ff9a4a');M.p(13,16,'#ffe08a')},
  v(A,a,r){for(const x of[1,11])A(x+1,12,2,1,a.glow);if(!r){A(6,13,1,2,a.glow);A(7,15,1,2,a.glow)}},q(A,a){A(7,11,2,1,a.glow);A(5,14,1,2,a.glow)},
  p(M,a){smSeiten((X,h)=>{M.v([[X(9),61],[X(11),52],[X(20),48.6],[X(30),52],[X(33),61],[X(27),58],[X(23),62],[X(18),58],[X(13),62]],smR(a.c),{rand:1,h:h+.04});M.ln(X(14),53,X(19),56,a.glow);M.ln(X(19),56,X(26),53,'#ff9a4a');M.p(X(19),56,'#ffe08a');M.ln(X(5),54,X(8),59,a.glow)});smBrosche(M,a.glow,smR('#6a625e'))}},
 kessel:{b(M,a){for(const[x,y]of[[9,16],[13,15],[11,19],[15,19]])M.ln(x,y,x+2,y+1,a.glow);M.k(11.4,17.2,1.5,1.5,smR('#ffe9a0','#a06a10','#ffffff'),{rand:1,h:.62});M.ln(9,24,17,24,smGold[4])},
  s(M,a){M.k(13.2,15.4,4.2,3.2,smR(a.c),{rand:1,h:.64});M.s([[9.6,18,.7],[13.4,18.8,.8],[17.4,17.8,.7]],smGold,{rand:1});M.ln(11,14,14,16,a.glow);M.ln(14,16,16,14,a.glow);M.v([[14.6,12.8],[17.8,13.4],[18.4,8.6]],smGold,{rand:1,h:.66})},
  v(A,a,r){for(const x of[1,11]){A(x,11,4,1,'#e0a92c');A(x+1,12,2,1,a.glow)}if(!r)A(7,14,2,2,a.glow)},q(A,a){A(6,10,4,1,'#e0a92c');A(5,14,1,3,a.glow)},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),56,11,7,smR(a.c),{rand:1,h:h+.04});M.s([[X(11),59.6,.9],[X(21),62,1],[X(31),58,.8]],smGold,{rand:1});M.v([[X(16),51],[X(24),52],[X(26),41]],smGold,{rand:1,h});M.ln(X(14),55,X(20),57,a.glow);M.ln(X(20),57,X(27),54,a.glow)});smBrosche(M,a.glow)}},
 katze:{b(M){M.s([[9,15,.5],[15,20.6,.6]],smR('#c07a8a'),{rand:1});M.k(10.6,16.6,1,1,smGold,{h:.64});M.p(10,18,smGold[4])},
  s(M,a){const f=smR('#4a4048','#120a14','#d0c0c8');smFell(M,f,[[11,13.6,8.6,15.4],[12,14,11,17],[14,14,14.4,17.4],[15.4,13.6,18,15.6]],.6);M.k(13,13.4,2.8,1.3,f,{rand:1,h:.62})},
  v(A){A(3,11,10,1,'#4a4048',1)},q(A){A(5,10,6,2,'#4a4048',1)},
  p(M){const f=smR('#4a4048','#120a14','#d0c0c8');smSeiten((X,h)=>{for(const[d,y,x,b]of[[8,51,7,57],[13,51,14,58],[18,51,21,58],[23,52,28,57],[14,49,17,44]])M.s([[X(d),y,2.2],[X((d+x)/2),(y+b)/2,1.7],[X(x),b,.5]],f,{rand:1,h})});M.k(32,55.4,2.2,2.2,smGold,{rand:1,h:.62});M.ln(31,57,33,57,'#4a2010')}},
 nebel:{h(M,a){for(const[x,y]of[[23,19],[25,25],[22,30]])M.s([[14,14,1.6],[(14+x)/2+1.4,(14+y)/2,2.1],[x,y,.4]],smR('#9ab0c8','#2a3450','#ffffff'),{rand:1,h:.52,glanz:[.5,.18,.2]})},
  b(M,a){M.s([[9,20.6,.6],[12.6,18,.8],[16,14.6,.6]],smR('#c8d8e8','#4a5a7a','#ffffff'),{rand:1,h:.62});for(const[x,y]of[[10,24],[14,25]])M.p(x,y,a.glow)},
  s(M,a){M.s([[8.8,14,1.2],[12.8,14.6,2.2],[17.6,13,1.8]],smR('#9ab0c8','#2a3450','#ffffff'),{rand:1,h:.62});M.s([[14,16,1.4],[17,18.6,1.1],[20,18,.4]],smR('#c8d8e8','#4a5a7a','#ffffff'),{rand:1,h:.6});M.k(11.4,14.6,1.2,1.2,smR(a.glow,'#1a4a6a','#ffffff'),{rand:1,h:.62})},
  v(A,a,r){A(2,11,12,2,'#9ab0c8',1);if(r)A(4,13,8,8,'#9ab0c8',1)},q(A){A(5,10,7,2,'#9ab0c8',1);A(9,12,4,8,'#9ab0c8',1)},
  p(M,a){const t=smR('#9ab0c8','#2a3450','#ffffff');smSeiten((X,h)=>{M.s([[X(30),60,5],[X(20),54,5.6],[X(8),52.4,4]],t,{rand:1,h,tx:(x,y)=>Math.sin((x-y)*.6)*.09});M.s([[X(18),50,1.4],[X(25),46,1.2],[X(31),47,.5]],t,{rand:1,h})});smBrosche(M,a.glow,smStahl)}},
 bluete:{b(M,a){for(const[x,y,c]of[[7,29,'#ff9ac0'],[11,28,'#ffffff'],[15,29,'#ffb0d0'],[18,27,'#ffe07a'],[14,25,'#ff9ac0']]){M.p(x-1,y,c,3,1);M.p(x,y-1,c,1,3);M.p(x,y,'#ffc82a')}},
  s(M,a){const l=smR('#6ab05a');M.k(10.4,15.6,2.4,1.4,l,{rand:1,h:.62});M.k(15.6,15.4,2.4,1.4,l,{rand:1,h:.54});const f=smR('#ff9ac0','#8a2a5a','#ffffff');for(let i=0;i<5;i++){const t=i*Math.PI*.4-1.57;M.k(13+Math.cos(t)*1.7,14+Math.sin(t)*1.7,1.3,1.3,f,{rand:2,h:.62})}M.k(13,14,.9,.9,'#ffc82a')},
  v(A,a,r){for(const[x,y,c]of[[2,12,'#ff9ac0'],[12,12,'#ff9ac0'],[5,20,'#ffb0d0'],[9,21,'#ffe07a']])A(x,y,2,1,c)},q(A){A(6,11,3,2,'#ff9ac0',1);A(6,20,1,1,'#ffe07a');A(9,21,1,1,'#ff9ac0')},
  p(M){smSeiten((X,h)=>{for(const[d,y]of[[14,54],[27,55]])M.k(X(d),y,4.4,2,smR('#6ab05a'),{rand:1,h});const f=smR('#ff9ac0','#8a2a5a','#ffffff');for(let i=0;i<5;i++){const t=i*Math.PI*.4-1.57;M.k(X(20.4)+Math.cos(t)*3.2,53+Math.sin(t)*3,2.4,2.3,f,{rand:2,h:h+.04})}M.k(X(20.4),53,1.6,1.6,smR('#ffc82a'),{rand:1,h:.62})})}},
 schnee:{b(M,a){for(const[x,y]of[[8,27],[14,28],[11,25],[17,26]]){M.p(x-1,y,'#ffffff',3,1);M.p(x,y-1,'#ffffff',1,3);M.p(x,y,a.glow)}},
  s(M,a){const f=smR('#eef4ff','#4a5a8a','#ffffff');M.k(12.8,14.4,4.2,2.3,f,{rand:1,h:.6});smFell(M,f,[[10,15,8.4,17.4],[12.4,15.6,12.4,18.4],[15,15,16.8,17.6]],.62);M.k(10.6,14.4,1.2,1.2,smR(a.glow,'#1a4a8a','#ffffff'),{rand:1,h:.62})},
  v(A,a){A(2,11,12,2,'#eef4ff',1);A(4,21,8,1,'#eef4ff')},q(A){A(5,10,6,2,'#eef4ff',1);A(4,21,8,1,'#eef4ff')},
  p(M,a){const f=smR('#eef4ff','#4a5a8a','#ffffff');smSeiten((X,h)=>{for(const[d,y]of[[29,56],[24,54],[19,52.4],[14,51.6],[9,52.6]])M.k(X(d),y,4,3.4,f,{rand:2,h:h+.02})});smBrosche(M,a.glow,smStahl)}},
 spinne:{h(M){M.v([[13,14],[18,14],[22,22],[24,30.6],[14,30.6]],smR('#4a3468'),{rand:1,h:.5,tx:(x,y)=>(x+y)%4===0||(x-y+80)%5===0?.2:0})},
  b(M,a){const n='#a8a4c8';M.ln(7,29,13,23,n);M.ln(12,30,13,23,n);M.ln(18,28,13,23,n);M.ln(9,27,12,27,n);M.ln(12,27,16,26,n);M.k(12,16.4,1.3,1.4,smR('#3a2450','#0a0414','#c8a0ff'),{rand:1,h:.6});M.p(12,16,a.glow)},
  s(M,a){M.k(12.8,14.8,3.9,2.6,smR('#4a3468'),{rand:1,h:.6});for(const[x,y]of[[9,17],[11,18.4],[15,18.4],[17,17]])M.ln(13,12.4,x,y,'#c8c4e0');M.s([[9.6,16.4,.4],[13,17.2,.4],[16.6,16.2,.4]],'#c8c4e0')},
  v(A,a,r){for(const x of[1,12]){A(x,12,3,1,'#c8c4e0');A(x+1,13,1,2,'#c8c4e0')}if(r)A(5,13,6,1,'#c8c4e0')},q(A){A(5,11,5,1,'#c8c4e0');A(7,12,1,3,'#c8c4e0')},
  p(M,a){const n='#b8b4d4';smSeiten((X,h)=>{M.k(X(21),56,11.4,6.6,smR('#4a3468'),{rand:1,h});for(const d of[10,16,22,29])M.ln(X(16),49,X(d),61,n);for(const y of[53,57])M.s([[X(11),y,.5],[X(18),y+1.4,.5],[X(26),y-.6,.5]],n)});smBrosche(M,a.glow,smR('#8a8ca8'))}}
};
for(const k in SM_RUEST){const z=SM_RUEST[k],e=ERUEST[k]||(ERUEST[k]={});for(const t of['h','b','s'])if(z[t])e[t]=(A,a)=>z[t](smAuf(A),a);if(z.p)e.p=(D,a)=>z.p(smAufP(D),a);if(z.v)e.v=z.v;if(z.q)e.q=z.q}

/* ---------- Kopfschmuck im Porträt und auf der Karte ---------- */
const SM_KP={
 drache:{p(M,h){smSeiten((X,k)=>{M.s([[X(14),16,3],[X(22),11,2.4],[X(28),-1,.5]],smBein,{rand:1,h:k});M.v([[X(11),17],[X(3),19],[X(9),13]],h.glow)});for(const y of[3,8,13])M.v([[28.6,y+3],[35.4,y+3],[32,y-5]],smR(h.trim),{rand:1,h:.66});for(const x of[20,27,37,44])M.v([[x-1.6,23],[x+1.6,23],[x,28]],smBein,{h:.7})}},
 garde:{p(M,h){const b=smR(h.busch);M.s([[24,6,2.6],[32,1,4.4],[42,2,5],[50,9,4.4],[53,19,2.6],[52,27,.6]],b,{rand:1,h:.58,tx:(x,y)=>(x*2+y)%5===0?-.14:0,glanz:[.35,.14,.2]});for(const x of[17,24.6,32,39.4,47])M.v([[x-3,21],[x+3,21],[x,12-(x===32?3:0)]],smR(h.trim),{rand:1,h:.66});M.s([[13.6,21.4,1.6],[32,22.6,1.8],[50.4,21.4,1.6]],smR(h.trim),{rand:1,h:.6});M.k(32,18,2,2.2,smR('#e02038'),{rand:1,h:.62})}},
 nacht:{p(M,h){const r=smR(h.c,'#08060f','#a8b0d8');M.v([[28,13],[36,13],[32,-7]],smR('#8a94b4'),{rand:1,h:.68});smSeiten((X,k)=>{M.v([[X(12),11],[X(18),16],[X(21),2]],smR('#8a94b4'),{rand:1,h:k});M.v([[X(18),23],[X(4),24.6],[X(6),26.6],[X(16),26.6]],r,{rand:1,h:k});M.ln(X(5),26,X(15),24,h.glow);M.v([[X(18),30],[X(12),32],[X(7),45],[X(14),48],[X(18),40]],r,{rand:1,h:k})})}},
 walk:{p(M,h){const f=smR('#e4ecfa','#3a4a7a','#ffffff');smSeiten((X,k)=>{for(const[d,y]of[[31,15],[31,7],[28,-1]])M.s([[X(14),19,2],[X((14+d)/2+1),(19+y)/2+1,2.6],[X(d),y,.5]],f,{rand:1,h:k})});M.v([[26,21],[38,21],[32,9]],smR(h.trim),{rand:1,h:.64});M.k(32,17.6,2.2,2.4,smR(h.glow,'#1a3a7a','#ffffff'),{rand:1,h:.62})}},
 stern:{p(M,h){for(const[d,y]of[[-14,7],[-7,2],[0,-3],[7,2],[14,7]]){M.s([[32+d,16-Math.abs(d)*-.08,1.4],[32+d,y,.5]],smGold,{rand:1,h:.64});M.p(32+d-1,y,h.glow,3,1);M.p(32+d,y-1,h.glow,1,3);M.p(32+d,y,'#ffffff')}M.k(32,14.4,2.6,2.8,smR(h.glow,'#1a3a7a','#ffffff'),{rand:1,h:.62})}},
 rabe:{p(M,h){const f=smR('#383064','#0a0614','#a8a0f0');for(const[x,y]of[[58,-1],[60,5],[52,-4]])M.s([[42,9,2],[(42+x)/2+1,(9+y)/2-1,2.6],[x,y,.5]],f,{rand:1,h:.58,tx:(a,b)=>(a+b)%4===0?-.12:0});M.s([[19,9.4,1.2],[32,10.8,1.4],[45,9.4,1.2]],smR(h.trim),{rand:1,h:.6});M.k(29,8.6,3,3,smR(h.glow,'#3a1a7a','#ffffff'),{rand:1,h:.6})}},
 greif:{v(A){A(6,-1,4,3,'#e8b040',1);A(7,2,2,1,'#c08a3a');A(3,0,2,3,'#f0e6cc');A(11,0,2,3,'#f0e6cc')},q(A){A(3,1,3,2,'#e8b040',1);A(2,3,1,1,'#c08a3a');A(9,-1,4,2,'#f0e6cc',1)},
  p(M){const f=smR('#f0e6cc','#5a3a20','#ffffff');smSeiten((X,k)=>{for(const[d,y]of[[27,16],[28,8],[23,0]])M.s([[X(11),13,2.4],[X((11+d)/2+1),(13+y)/2,2.6],[X(d),y,.5]],f,{rand:1,h:k})});M.s([[32,1,3],[32,9,3.6],[32,16,2.4],[32,23,.6]],smR('#e8b040','#5a2810','#fff4c8'),{rand:1,h:.62});for(const x of[29,34])M.p(x,9,'#3a1a10',2,1)}},
 eber:{v(A){A(6,-1,4,2,'#5a3a2a',1);for(const x of[4,11])A(x,2,1,3,'#e8dcb8')},q(A){A(6,-1,6,2,'#5a3a2a',1);A(3,2,1,3,'#e8dcb8')},
  p(M){for(let i=0;i<7;i++)M.s([[23+i*3,7-Math.sin(i*.52)*3,1.6],[21+i*3.7,-1-Math.sin(i*.52)*4,.5]],smR('#5a3a2a','#1a0a0c','#d8a878'),{rand:1,h:.6});smSeiten((X,k)=>M.s([[X(9),22,2],[X(14),19,1.8],[X(16),11,.5]],smBein,{rand:1,h:k+.06}));for(const x of[26,36])M.p(x,14,'#ffd060',2,1)}},
 frostwolf:{v(A){A(3,-1,3,3,'#c4d4e8',1);A(10,-1,3,3,'#c4d4e8',1);A(3,2,10,2,'#c4d4e8',1)},q(A){A(4,1,8,3,'#c4d4e8',1);A(7,-2,2,3,'#c4d4e8',1);A(10,4,3,7,'#a4b4cc',1)},
  p(M){const f=smR('#c4d4e8','#2a3a5a','#ffffff');smSeiten((X,k)=>{M.s([[X(16),16,4],[X(20),28,3.6],[X(19),40,2.6],[X(21),48,.6]],f,{rand:1,h:k-.04});M.v([[X(4),7],[X(16),11],[X(14),-6]],f,{rand:1,h:k+.06});M.v([[X(8),6],[X(13),8],[X(12.6),-1]],smR('#7a6a88'),{h:.5})});M.k(32,11,17,9,f,{rand:1,h:.56,tx:(x,y)=>gbZ(x>>1,y>>1)>.8?-.1:0});M.s([[32,10,4],[32,17,3.4],[32,21,2]],f,{rand:1,h:.66});M.k(32,21.6,2.2,1.4,smR('#2a2a3a'),{h:.6});smSeiten(X=>{M.ln(X(6),13,X(11),11,'#2a3a5a');M.p(X(8),13,'#6ae0ff',2,1);M.v([[X(7)-1.4,21],[X(7)+1.4,21],[X(7),26]],'#ffffff')})}},
 asche:{v(A,h){A(6,2,1,2,h.glow);A(9,3,1,2,'#ff9a4a')},q(A,h){A(6,2,1,2,h.glow);A(8,1,1,2,'#ff9a4a')},
  p(M,h){for(const[a,b,c,d]of[[22,8,26,13],[26,13,24,18],[40,6,38,12],[38,12,42,17]])M.ln(a,b,c,d,h.glow);M.p(26,13,'#ffe08a');M.p(38,12,'#ffe08a');for(let i=0;i<4;i++)M.s([[36+i*3,5+i*2,1.8],[41+i*4,-3+i*3,.5]],smR('#4a4450','#120a14','#c0a8a0'),{rand:1,h:.54})}},
 katze:{v(A,h){for(const x of[3,10]){A(x,-1,3,2,h.c,1);A(x+1,0,1,1,'#c07a8a')}},q(A,h){A(6,-2,2,3,h.c,1);A(9,-1,2,2,h.c,1)},
  p(M,h){const r=smR(h.c);smSeiten((X,k)=>{M.v([[X(4),6],[X(17),12],[X(16),-6]],r,{rand:1,h:k+.06});M.v([[X(8.6),5],[X(14),8],[X(14),-1]],smR('#c07a8a'),{h:.6});M.p(X(6),13,h.glow,2,1)})}},
 bluete:{v(A){A(4,2,8,1,'#5a9a4a');for(const[x,c]of[[4,'#ff9ac0'],[7,'#ffffff'],[10,'#ffe07a']])A(x,1,2,2,c)},q(A){A(5,2,7,1,'#5a9a4a');A(5,1,2,2,'#ff9ac0');A(9,1,2,2,'#ffe07a')},
  p(M){for(let i=0;i<9;i++){const d=-17+i*4.2;M.k(32+d,13.6+d*d*.016,3,1.7,smR('#5a9a4a'),{rand:1,h:.62})}for(const[d,c]of[[-14,'#ffe07a'],[-7,'#ff9ac0'],[0,'#ffffff'],[7,'#ff9ac0'],[14,'#ffe07a']]){const f=smR(c,'#8a3a5a','#ffffff'),y=12.6+d*d*.016;for(let j=0;j<5;j++){const t=j*Math.PI*.4-1.57;M.k(32+d+Math.cos(t)*2,y+Math.sin(t)*2,1.5,1.5,f,{rand:2,h:.62})}M.k(32+d,y,1,1,'#e09a1c')}}},
 eis:{v(A){for(const[x,y]of[[4,0],[7,-3],[11,0]])A(x,y,x===7?2:1,3-y,'#a0dcf8')},q(A){for(const[x,y]of[[5,0],[8,-3],[11,0]])A(x,y,1,3-y,'#a0dcf8')},
  p(M,h){for(const[d,y]of[[-14,6],[-7.4,0],[7.4,0],[14,6],[0,-7]])M.v([[32+d-3,16+Math.abs(d)*.06],[32+d+3,16+Math.abs(d)*.06],[32+d,y]],smR('#a0dcf8','#2a5a9a','#ffffff'),{rand:1,h:.76,vx:.45});M.k(32,14.6,2.2,2.4,smR(h.glow,'#1a4a8a','#ffffff'),{rand:1,h:.62})}},
 spinne:{v(A,h,r){A(4,3,8,1,'#8a8ca8');if(r)A(4,5,8,8,'#4a3468',1);else A(7,2,2,2,h.glow)},q(A,h){A(5,3,7,1,'#8a8ca8');A(10,4,3,10,'#4a3468',1);A(6,2,1,2,h.glow)},
  p(M,h){smSeiten((X,k)=>M.s([[X(15),15,1.6],[X(20),26,3],[X(22),42,3.4],[X(25),58,2]],smR('#4a3468'),{rand:1,h:k-.06,tx:(x,y)=>(x+y)%5===0||(x-y+90)%6===0?.2:0}));const r=smR('#3a2450','#0a0414','#c8a0ff');smSeiten(X=>{for(const[a,b,c,d]of[[2,12,6,8],[6,8,9,11],[2,14,6,13],[6,13,8,17]])M.ln(X(a),b,X(c),d,r[4])});M.k(32,14,2.8,3,r,{rand:1,h:.6});M.k(32,10.4,1.8,1.6,r,{rand:1,h:.64});M.p(31,14,h.glow,2,1);M.p(31,10,'#ff4060');M.p(33,10,'#ff4060')}}
};
SM_KP.phoenix={v(A,h){A(4,3,8,1,'#e0a92c');for(const[x,y]of[[4,1],[6,-1],[7,-3],[9,-1],[11,1]])A(x,y,x===7?2:1,3-y,'#ff8a2a');A(7,2,2,1,h.glow)},q(A,h){A(5,3,7,1,'#e0a92c');for(const[x,y]of[[5,1],[7,-2],[9,-3],[11,0]])A(x,y,1,3-y,'#ff8a2a');A(6,2,1,1,h.glow)},
 p(M,h){for(const[d,y]of[[-15,5],[-8,-1],[8,-1],[15,5],[0,-8]])M.s([[32+d*.9,16,2],[32+d*1.05,(16+y)/2,2.4],[32+d*1.2,y,.5]],smR('#ff8a2a','#7a1a10','#fff0a0'),{rand:1,h:.66});M.k(32,14.6,2.4,2.6,smR(h.glow,'#a03010','#ffffff'),{rand:1,h:.62})}};
SM_KP.schatten={v(A,h){A(6,2,1,2,h.glow);A(7,4,2,1,h.glow)},q(A,h){A(5,3,1,1,h.glow);A(6,4,2,1,h.glow)},p(M,h){M.s([[27,8,.6],[30,12,1.4],[36,12,.6]],smR(h.glow,'#3a1a5a','#ffffff'),{rand:1,h:.64})}};
for(const k in SM_KP){const z=SM_KP[k],e=EHELM[k]||(EHELM[k]={});e.p=(D,h)=>z.p(smAufP(D),h);if(z.v)e.v=z.v;if(z.q)e.q=z.q}

/* ---------- Nox: Schmuck auf dem Harnisch und der Stirnplatte ---------- */
const SM_NOX={
  frost(M,y,ar){for(const[x,a,b]of[[10.4,9,6],[13.8,13.4,5],[17.6,18,7]])M.v([[x-1.4,14+y],[x+1.8,14+y],[a,b+y]],smR('#a0dcf8','#2a5a9a','#ffffff'),{rand:1,h:.76,vx:.45});M.p(14,15+y,ar.glow);M.p(10,16+y,ar.glow);M.p(18,15+y,ar.glow)},
  drache(M,y,ar){for(const[x,a,b]of[[10,8.4,7],[13.6,13.4,6],[17.2,18.6,7.6]])M.s([[x,14+y,1.3],[(x+a)/2+.4,11+y,.9],[a+1,b+y,.4]],smBein,{rand:1,h:.66});for(const x of[11,15,18])M.p(x,16+y,ar.glow)}
};
const SM_STIRN={drache(M){M.s([[5.4,7,1],[4,3.4,.9],[5.4,-.4,.4]],smBein,{rand:1,h:.66});M.s([[8.6,7,1],[10.6,3.6,.9],[13.6,1.6,.4]],smBein,{rand:1,h:.56});M.p(5,8,'#ff9a2a',2,1)}};

/* ---------- Neue Stücke: Werte ---------- */
const NEUWARE={
 greifenschwert:{n:'Greifenschwert',s:'w',who:['kael'],atk:12,spd:1,p:290,ch:2,v:{t:'klinge',k:'greif',c:'#d4d8e0',fx:'#ffe0a0'}},
 daemmerklinge:{n:'Dämmerklinge',s:'w',who:['kael'],atk:15,mag:3,p:440,ch:3,v:{t:'klinge',k:'daemmer',c:'#ffa04a',fx:'#c080ff'}},
 richtschwert:{n:'Richtschwert',s:'w',who:['kael'],atk:25,def:3,spd:-1,drop:4,v:{t:'klinge',k:'richt',c:'#aab0c0',fx:'#ff5a6a',glow:'#ff4a5a'}},
 eisbrecher:{n:'Eisbrecher',s:'w',who:['sigrun'],atk:13,spd:1,p:270,ch:2,v:{t:'klinge',k:'eisbrecher',c:'#8ec4e8',fx:'#bfe8ff'}},
 nordlicht:{n:'Nordlicht',s:'w',who:['sigrun'],atk:19,spd:3,p:480,ch:3,v:{t:'klinge',k:'nordlicht',c:'#58e0a8',fx:'#7affc8',glow:'#b8ffe8'}},
 aschenklinge:{n:'Aschenklinge',s:'w',who:['tarek'],atk:20,spd:2,p:430,ch:3,v:{t:'klinge',k:'asche',c:'#5a5660',fx:'#ff9a4a',glow:'#ff6a2a'}},
 stilett:{n:'Stilett',s:'w',who:['serana'],atk:15,spd:3,p:230,ch:2,v:{t:'klinge',k:'stilett',c:'#d8e0ea',fx:'#ffffff'}},
 skorpionstachel:{n:'Skorpionstachel',s:'w',who:['serana'],atk:20,spd:4,p:450,ch:3,v:{t:'klinge',k:'skorpion',c:'#8a4a2a',fx:'#c8f05a'}},
 blutrose:{n:'Blutrose',s:'w',who:['serana'],atk:27,mag:4,spd:3,drop:4,v:{t:'klinge',k:'blutrose',c:'#d83a50',fx:'#ff6a8a',glow:'#ff8aa0'}},
 korallenstab:{n:'Korallenstab',s:'w',who:['lyra'],atk:2,mag:10,def:2,p:240,ch:2,v:{t:'stab',k:'koralle',c:'#c89a7a',o:'#f07a6a',fx:'#8af0f0'}},
 hirschstab:{n:'Hirschstab',s:'w',who:['lyra'],atk:3,mag:16,def:1,p:390,ch:3,v:{t:'stab',k:'hirsch',c:'#7a5a3a',o:'#7ae08a',fx:'#a8ffb0'}},
 sonnenblumenstab:{n:'Sonnenblumenstab',s:'w',who:['lyra'],atk:4,mag:23,def:4,drop:4,v:{t:'stab',k:'sonnenblume',c:'#5a8a3a',o:'#ffc82a',fx:'#ffe07a',glow:'#ffe48a'}},
 eiszapfenstab:{n:'Eiszapfenstab',s:'w',who:['ivette'],atk:2,mag:12,p:250,ch:2,v:{t:'stab',k:'eiszapfen',c:'#7a8aa8',o:'#a0dcf8',fx:'#c8f0ff'}},
 polarstern:{n:'Polarstern',s:'w',who:['ivette'],atk:3,mag:17,spd:1,p:420,ch:3,v:{t:'stab',k:'polar',c:'#e0e6f4',o:'#bfe4ff',fx:'#bfe4ff',glow:'#e8fbff'}},
 kroetenstab:{n:'Krötenstab',s:'w',who:['morla'],atk:3,mag:11,def:1,p:240,ch:2,v:{t:'stab',k:'kroete',c:'#5a4a34',o:'#7aa040',fx:'#b0e060'}},
 knochenstab:{n:'Knochenstab',s:'w',who:['morla'],atk:4,mag:17,p:410,ch:3,v:{t:'stab',k:'knochen',c:'#e8dcb8',o:'#8aff9a',fx:'#8aff9a',glow:'#8aff9a'}},
 spinnenstab:{n:'Spinnenstab',s:'w',who:['morla'],atk:4,mag:25,spd:2,drop:4,v:{t:'stab',k:'spinne',c:'#2a2034',o:'#c89aff',fx:'#d8c8ff',glow:'#c89aff'}},
 eberaxt:{n:'Eberaxt',s:'w',who:['brann'],atk:14,p:270,ch:2,v:{t:'axt',k:'eber',c:'#a8acb8',fx:'#ffc080'}},
 ankerhammer:{n:'Ankerhammer',s:'w',who:['brann'],atk:20,spd:-1,p:470,ch:3,v:{t:'hammer',k:'anker',c:'#6a7486',fx:'#8ad8e0'}},
 donnerhammer:{n:'Donnerhammer',s:'w',who:['brann'],atk:28,mag:4,spd:-2,drop:4,v:{t:'hammer',k:'donner',big:1,c:'#4a5a8a',fx:'#fff08a',glow:'#fff08a'}},
 loewenpartisane:{n:'Löwenpartisane',s:'w',who:['cassian'],atk:13,def:1,p:270,ch:2,v:{t:'speer',k:'loewe',c:'#d8dce6',fx:'#ffd050'}},
 frostlanze:{n:'Frostlanze',s:'w',who:['cassian'],atk:17,def:2,spd:1,p:470,ch:3,v:{t:'speer',k:'frostl',c:'#8accf4',fx:'#c8f0ff',glow:'#d8f8ff'}},
 eiskrallen:{n:'Eiskrallen',s:'w',who:['wolf'],atk:15,spd:2,p:380,ch:3,v:{t:'kralle',c:'#a0dcf8',fx:'#c8f0ff'}},
 drachenkrallen:{n:'Drachenkrallen',s:'w',who:['wolf'],atk:22,mag:3,p:720,ch:4,v:{t:'kralle',c:'#c8482c',fx:'#ff9a4a',glow:'#ffb060'}},

 greifenruestung:{n:'Greifenrüstung',s:'a',who:['kael'],def:13,atk:1,p:480,ch:3,v:{t:'platte',k:'greif',c:'#c4b8a0',trim:'#c08a3a',cape:'#8a2a22'}},
 loewenrock:{n:'Löwenrock',s:'a',who:['cassian'],def:10,mag:1,p:240,ch:2,v:{t:'kette',k:'loewe',c:'#a0a6b2',tab:'#a8202f',trim:'#e0a92c'}},
 bluetenkleid:{n:'Blütenkleid',s:'a',who:['lyra'],def:6,mag:5,p:210,ch:2,v:{t:'robe',k:'bluete',c:'#f8e4ec',trim:'#6ab05a',sash:'#ff9ac0'}},
 schneerobe:{n:'Schneerobe',s:'a',who:['ivette'],def:7,mag:5,p:230,ch:2,v:{t:'robe',k:'schnee',c:'#a8c4ec',trim:'#eef4ff',sash:'#4a6ab8',glow:'#8ae8ff'}},
 spinnenseide:{n:'Spinnenseide',s:'a',who:['morla'],def:7,mag:8,p:440,ch:3,v:{t:'robe',k:'spinne',c:'#3a2a50',trim:'#a8a4c8',sash:'#7a3a8a',glow:'#c89aff'}},
 eberpanzer:{n:'Eberpanzer',s:'a',who:['brann'],def:14,atk:1,p:460,ch:3,v:{t:'leder',k:'eber',c:'#6a4a34'}},
 katzenleder:{n:'Katzenleder',s:'a',who:['serana'],def:7,spd:2,p:220,ch:2,v:{t:'leder',k:'katze',c:'#5a3a4a'}},
 nebelkleid:{n:'Nebelkleid',s:'a',who:['serana'],def:14,spd:4,p:690,ch:4,v:{t:'leder',k:'nebel',c:'#4a5a78',glow:'#a8f0ff'}},
 frostwolfpanzer:{n:'Frostwolfpanzer',s:'a',who:['sigrun'],def:12,spd:2,p:450,ch:3,v:{t:'schuppe',k:'frostwolf',c:'#6a86a8'}},
 aschenpanzer:{n:'Aschenpanzer',s:'a',who:['tarek'],def:13,spd:1,p:450,ch:3,v:{t:'platte',k:'asche',c:'#5a5660',trim:'#8a7a6a',glow:'#ff6a2a'}},
 kesselpanzer:{n:'Rüstung der 212',s:'a',who:['tarek'],def:17,mag:2,p:740,ch:4,v:{t:'platte',k:'kessel',c:'#7a8296',trim:'#e0a92c',glow:'#ffe9a0'}},
 frostharnisch:{n:'Frostharnisch',s:'a',who:['wolf'],def:12,spd:1,p:420,ch:3,v:{t:'wolf',k:'frost',c:'#7aa4d0',trim:'#e8f4ff',glow:'#d8f8ff'}},
 drachenharnisch:{n:'Drachenharnisch',s:'a',who:['wolf'],def:16,atk:2,p:700,ch:4,v:{t:'wolf',k:'drache',c:'#8a2a24',trim:'#e0a92c',glow:'#ff9a2a'}},

 greifenhelm:{n:'Greifenhelm',s:'h',who:['kael'],def:6,atk:1,p:310,ch:3,v:{t:'helm',k:'greif',c:'#c4b8a0',trim:'#c08a3a'}},
 bluetenkranz:{n:'Blütenkranz',s:'h',who:['lyra','hasel'],def:1,mag:4,p:130,ch:2,v:{t:'reif',k:'bluete',c:'#5a9a4a'}},
 eiskrone:{n:'Eiskrone',s:'h',who:['ivette'],def:3,mag:5,p:300,ch:3,v:{t:'reif',k:'eis',c:'#dfe8f4',glow:'#8ae8ff'}},
 spinnenschleier:{n:'Spinnenschleier',s:'h',who:['morla'],def:2,mag:6,p:300,ch:3,v:{t:'reif',k:'spinne',c:'#8a8ca8',glow:'#c89aff'}},
 katzenkapuze:{n:'Katzenkapuze',s:'h',who:['serana'],def:3,spd:2,p:150,ch:2,v:{t:'kapuze',k:'katze',c:'#5a3a4a',glow:'#ffe07a'}},
 phoenixreif:{n:'Phönixreif',s:'h',who:['lyra'],def:3,mag:6,p:400,ch:4,v:{t:'reif',k:'phoenix',c:'#e8a030',glow:'#ffe9a0'}},
 schattenkapuze:{n:'Schattenkapuze',s:'h',who:['serana'],def:5,spd:3,p:310,ch:3,v:{t:'kapuze',k:'schatten',c:'#2e2638',glow:'#c89aff'}},
 eberhelm:{n:'Eberhelm',s:'h',who:['brann'],def:7,p:300,ch:3,v:{t:'helm',k:'eber',c:'#8a8c98'}},
 frostwolfhelm:{n:'Frostwolfhelm',s:'h',who:['sigrun'],def:5,spd:2,p:310,ch:3,v:{t:'helm',k:'frostwolf',c:'#6a86a8'}},
 aschenhelm:{n:'Aschenhelm',s:'h',who:['tarek'],def:6,atk:1,p:300,ch:3,v:{t:'helm',k:'asche',c:'#5a5660',trim:'#8a7a6a',glow:'#ff6a2a'}},
 drachenstirn:{n:'Drachenstirnplatte',s:'h',who:['wolf'],def:7,atk:1,p:380,ch:4,v:{t:'stirn',k:'drache',c:'#8a2a24'}}
};
Object.assign(EQ,NEUWARE);
Object.assign(I18N_D,{
 'Greifenschwert':'Griffin Sword','Dämmerklinge':'Twilight Blade','Richtschwert':'Executioner’s Sword','Eisbrecher':'Icebreaker','Nordlicht':'Northern Light','Aschenklinge':'Ashen Blade','Stilett':'Stiletto','Skorpionstachel':'Scorpion Sting','Blutrose':'Blood Rose',
 'Korallenstab':'Coral Staff','Hirschstab':'Stag Staff','Sonnenblumenstab':'Sunflower Staff','Eiszapfenstab':'Icicle Staff','Polarstern':'Pole Star','Krötenstab':'Toad Staff','Knochenstab':'Bone Staff','Spinnenstab':'Spider Staff',
 'Eberaxt':'Boar Axe','Ankerhammer':'Anchor Hammer','Donnerhammer':'Thunder Hammer','Löwenpartisane':'Lion Partisan','Frostlanze':'Frost Lance','Eiskrallen':'Ice Claws','Drachenkrallen':'Dragon Claws',
 'Greifenrüstung':'Griffin Armor','Löwenrock':'Lion Surcoat','Blütenkleid':'Blossom Dress','Schneerobe':'Snow Robe','Spinnenseide':'Spider Silk','Eberpanzer':'Boar Armor','Katzenleder':'Cat Leathers','Nebelkleid':'Mist Garb','Frostwolfpanzer':'Frostwolf Armor','Aschenpanzer':'Ashen Armor','Rüstung der 212':'Armor of the 212','Frostharnisch':'Frost Barding','Drachenharnisch':'Dragon Barding',
 'Greifenhelm':'Griffin Helm','Blütenkranz':'Flower Wreath','Eiskrone':'Ice Crown','Spinnenschleier':'Spider Veil','Katzenkapuze':'Cat Hood','Phönixreif':'Phoenix Circlet','Schattenkapuze':'Shadow Hood','Eberhelm':'Boar Helm','Frostwolfhelm':'Frostwolf Helm','Aschenhelm':'Ashen Helm','Drachenstirnplatte':'Dragon Brow Plate'
});
