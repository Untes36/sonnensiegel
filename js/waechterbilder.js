// Sunseal · Die acht Wächter (Bestia) und Rhovan: Kampfbilder
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gegnerbilder.js, vor waechterkampf.js und start.js).
// Gemalt mit dem Pinsel aus gegnerbilder.js, aber auf einem größeren Raster. Mitte ist x=40, der Boden y=60; alle schauen nach rechts.
// Jeder Wächter trägt sein Namenszeichen im Fell, in den Schuppen, im Stein oder im Gefieder. Der Orden hat es in den Hain-Steinen weggemeißelt, an ihnen selbst nicht.

const wbMal=()=>gbMal(1,170,144,80,84);
// Namenszeichen als Striche in einem Feld von 8 x 12 Punkten: kleine Bilder, bewusst keine echten Runen
// (Odal-, Sig- und Lebensrune sind als rechtsextreme Zeichen belastet und sollen hier nicht vorkommen)
const WB_RUNE={
  vharn:[[4,0,8,7],[8,7,6,11],[6,11,2,11],[2,11,0,7],[0,7,4,0],[4,6,4,9]],// Flamme
  odrun:[[1,3,1,11],[7,3,7,11],[0,2,8,2],[4,7,4,8]],// Steintor
  aelis:[[0,3,1,10],[1,10,7,10],[7,10,8,3],[8,3,6,6],[6,6,4,1],[4,1,2,6],[2,6,0,3]],// Krone
  linnar:[[4,0,8,4],[8,4,4,9],[4,9,0,4],[0,4,4,0],[4,4,4,12]],// Blatt
  marun:[[0,3,2,1],[2,1,4,3],[4,3,6,1],[6,1,8,3],[0,8,2,6],[2,6,4,8],[4,8,6,6],[6,6,8,8]],// Wellen
  ilvar:[[4,3,7,6],[7,6,4,9],[4,9,1,6],[1,6,4,3],[4,6,4,6],[4,-1,4,.4],[4,11.6,4,13],[-3,6,-1.6,6],[9.6,6,11,6],[-1,1,0,2],[9,1,8,2],[-1,11,0,10],[9,11,8,10]],// Sonne
  vesper:[[5,0,2,2],[2,2,1,6],[1,6,2,9],[2,9,5,11],[5,11,8,10],[8,10,5,8],[5,8,4,5],[4,5,5,0]],// Sichelmond
  ysmera:[[1,0,7,0],[7,0,1,11],[1,11,7,11],[7,11,1,0]]};// Sanduhr
// Wie das Zeichen im Körper sitzt: c Farbe, k Stärke, s Größe, d Drehung, b Wölbung, r Strichbreite, h Hof (Schein ringsum), t eingemeißelt
const WB_ZEICHEN={
  vharn:{c:'#ffc040',k:.8,s:1.5,d:.12,b:.02,r:.75,h:'#ff6a20'},// Glut zwischen den Schuppen
  odrun:{c:'#ffd060',k:.75,s:1.25,d:0,b:0,r:.8,h:'#e09030',t:1},// in die Panzerplatte gemeißelt, Licht aus dem Inneren
  aelis:{c:'#ffd870',k:.85,s:1.3,d:-.1,b:0,r:.75},// Stickerei auf dem Kleid
  linnar:{c:'#5a2c18',k:.75,s:1.7,d:.08,b:.01,r:1},// dunkle Fellzeichnung auf der hellen Brust
  marun:{c:'#f0ffe8',k:.88,s:2,d:-.2,b:.03,r:1,h:'#083458'},// helle Schuppen, wie Wellen um den Hals gelegt
  ilvar:{c:'#d04c14',k:.78,s:1.15,d:0,b:.008,r:.8},// Fellzeichnung in der Farbe der Mähne
  vesper:{c:'#ffe9a8',k:.88,s:1.15,d:.1,b:0,r:.8,h:'#1a1038'},// heller Pelz
  ysmera:{c:'#ffffff',k:.9,s:1.35,d:0,b:0,r:.75,h:'#6a1c50'}};// helle Brustfedern
function wbRune(M,id,x,y,hell){const z=WB_ZEICHEN[id],co=Math.cos(z.d),si=Math.sin(z.d),
    nah=(u,v)=>{let m=99;for(const[a,b,e,f]of WB_RUNE[id]){const p=e-a,q=f-b,l=p*p+q*q||1,t=Math.max(0,Math.min(1,((u-a)*p+(v-b)*q)/l));m=Math.min(m,Math.hypot(u-a-p*t,v-b-q*t))}return m*z.s};
  const ab=(x,y)=>{const v0=y+z.b*x*x,u=(x*co+v0*si)/z.s+4,v=(v0*co-x*si)/z.s+6;return nah(u,v)};
  M.faerbe(x,y,Math.ceil(10*z.s)+4,(a,b)=>{const d=ab(a,b);
    if(d<z.r)return[z.c,Math.min(1,z.k+(hell?.2:0)-(gbZ(a+40,b+40)>.8?.18:0))];
    if(z.t&&d<z.r+1)return ab(a+1,b+1)<z.r?['#140c1c',.6]:ab(a-1,b-1)<z.r?['#fff2c8',.35]:null;
    if(z.h&&d<z.r+(hell?3:1.8))return[z.h,(hell?.5:.32)*(1-(d-z.r)/(hell?3.2:2))];
    if(d<z.r+.8)return[z.c,.16]})}

/* ---------- Vharn, der Urdrache: Feuer ---------- */
GB_BILD.vharn=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#a8322c','#1c0610','#ffc070'),f=gbRamp('#6e1e24','#12040c','#e08050'),ba=gbRamp('#e0a458','#4a1410','#fff0b0'),ho=gbRamp('#4a3a44','#0e0810','#d8c0a8'),h1=gbRamp('#8a2028','#1a0610','#ff9050'),h2=gbRamp('#5a1420','#0e040a','#c85838'),
    t=(x,y)=>(y%3===0&&(x+(y%6?2:0))%4===0)?-.2:(y%3===1&&(x+(y%6>2?2:0))%4===1)?.08:0,X=st?7:hu?-4:0,Y=st?8:ca?-6:hu?4:q,fl=ca||st?-8:q*2;
  // hinterer Flügel
  M.v([[44,22],[60,-28+fl],[78,-36+fl],[84,-14+fl],[74,-8+fl],[72,8+fl],[62,6],[56,24]],h2);for(const[a,b]of[[78,-36+fl],[84,-14+fl],[72,8+fl]])M.g(47,22,a,b,1.6,.7,f);
  // Schwanz
  M.kette([[18,46,8],[4,52,6.4],[-10,54,5],[-22,49,3.8],[-27,39,2.8],[-22,31+q,2],[-15,29+q*2,1]],r,t);M.v([[-17,33+q],[-6,26+q*2],[-17,22+q]],ho);for(const[a,b]of[[-26,38],[-22,47],[-11,48],[2,45]])M.v([[a-3,b+1],[a+3,b+1],[a-2,b-6]],ho);
  // Beine hinten
  M.kette([[30,46,6],[34,53,4],[33,58,3]],f);M.kette([[58,42,5],[62,51,3.6],[62,58,2.8]],f);for(const a of[34,37,63,66])M.g(a,59,a+3,60,1.3,.7,ho);
  // Rumpf
  M.kette([[20,42,13],[34,37,14],[50,33,13]],r,t);M.k(21,43,13,13,r,t,0);
  for(let i=0;i<9;i++)M.g(29+i*3.6,51-i*1.5,33+i*3.4,48.6-i*1.8,2.6,2.2,ba,null,0);
  // Hals und Bauchplatten
  M.ruck(X*.4,Y*.4);M.kette([[50,32,11],[57,19,8.6]],r,t);M.ruck(X*.8,Y*.8);M.kette([[57,19,8.6],[60,6,7],[63,-5,6]],r,t,0);
  for(let i=0;i<9;i++)M.k(63+Math.sin(i*.35)*2.6-(i>6?1:0),34-i*4.4,3.6-i*.12,2.4,ba,null,1);
  M.ruck();for(const[a,b,n]of[[14,31,6],[22,27,7],[31,24,8],[39,20,8]])M.v([[a-4,b+2],[a+4,b+1],[a-4,b-n]],ho);
  M.ruck(X*.7,Y*.7);for(const[a,b]of[[47,14],[50,5],[53,-4]])M.v([[a-1,b+5],[a+4,b],[a-6,b-4]],ho);
  // Kopf
  M.ruck(X,Y);M.g(58,-12,42,-24,3,.7,ho);M.g(63,-13,50,-30,3,.7,ho);
  M.k(63,-9,8.4,7.4,r,t);if(st||ca){M.v([[63,-5],[84,-5],[80,3],[66,3]],'#5a0c10');M.k(76,-2,5,2.4,'#ff9a30',null,0);M.k(75,-2,3,1.4,'#fff0a0',null,0);M.g(63,0,80,4,3,1.8,r)}else M.g(63,-3,82,-1,3.2,2,r);
  M.g(66,-10,84,-7,5,3.2,r,t);M.k(85,-8,2.6,2.6,r);M.p(85,-10,'#1c0610',2,1);M.v([[80,-10],[85,-10],[82,-16]],ho);for(const a of[70,74,78,82])M.p(a,-4,'#fff4d8',1,3);
  M.v([[60,-13],[74,-12],[68,-16],[60,-17]],r);if(zu)M.ln(67,-10,72,-9,r[0]);else{M.k(69.4,-9.8,2.8,1.9,'#2a0808',null,0);M.k(69.6,-9.8,2.1,1.4,'#ffd040',null,0);M.p(70,-11,'#1a0408',1,3)}
  M.v([[56,-6],[60,-3],[50,2]],h1);
  M.ruck();
  // Vorderbeine
  M.kette([[20,48,8],[15,54,4.6],[19,58,3.4]],r,t);for(const a of[17,21,25])M.g(a,59,a+4,60,1.6,.8,ho);
  M.kette([[48,40,7.4],[49+(st?4:0),50,4.4],[48+(st?6:0),58,3.4]],r,t);for(const a of[47,51,55])M.g(a+(st?6:0),59,a+4+(st?6:0),60,1.6,.8,ho);
  // vorderer Flügel, weit offen
  M.v([[38,26],[20,-30+fl],[2,-48+fl],[-6,-28+fl],[-22,-24+fl],[-18,-6+fl],[-28,6+fl],[-12,12+fl*.5],[-6,24],[14,20],[30,32]],h1,(x,y)=>gbZ(x>>2,y>>2)>.8?-.08:0);
  for(const[a,b]of[[-22,-24+fl],[-28,6+fl],[-6,24]])M.kette([[20,-30+fl,1.4],[(20+a)/2-2,(-30+fl+b)/2,1.2],[a,b,.6]],r);
  M.kette([[39,27,4],[30,-2+fl*.5,3],[20,-30+fl,2.6],[2,-48+fl,.8]],r,t);M.g(20,-31+fl,24,-40+fl,1.6,.6,ho);
  // Glut zwischen den Schuppen
  for(const[a,b,c,d]of[[24,38,28,43],[34,33,37,38],[41,36,45,41],[16,44,19,49],[6,50,9,53]]){M.ln(a,b,c,d,'#c84018',1);M.p((a+c)/2,(b+d)/2,'#ffd060')}
  for(const[a,b]of[[-8,34],[2,28],[90,-18],[76,-24],[96,2]])M.p(a+(fr?2:0),b-(sw?3:0),b%4?'#ff9a40':'#ffe080',2,2);
  wbRune(M,'vharn',21,41,ca||st);
  return M.aus(L)};

/* ---------- Odrun, die Bergschildkröte: Schutz. Der Fels in der Klamm war die ganze Zeit ihr Panzer ---------- */
GB_BILD.odrun=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#7a7466','#1a1420','#f8ecc0'),h=gbRamp('#8a8a5c','#161c1c','#f0f0b0'),f=gbRamp('#5c6044','#0e1418','#c0c890'),mo=gbRamp('#5a9040','#122818','#d0f088'),fl=gbRamp('#94886e','#241a24','#fff4cc'),bh=gbRamp('#d8c088','#4a3428','#fffbe0'),gl='#ffd860',X=st?9:hu?-7:0,Y=st?2:ca?-7:hu?5:q,B=ca?-3:q*.5,
    haut=(x,y)=>gbZ(x>>1,y>>1)>.8?-.17:gbZ(x>>1,y>>1)<.13?.1:0;
  // Schwanz und Beine der abgewandten Seite
  M.kette([[-22,46,5],[-33,52,3.2],[-41,57,1.2]],f,haut);
  M.kette([[4,46,8],[6,58,6.4]],f,haut);M.kette([[66,44,8],[70,58,6.4]],f,haut);
  // Hals und Kopf
  M.ruck(X*.5,Y*.5+B);M.kette([[66,38,11],[78,32,9.4]],h,haut);M.ruck(X,Y+B);M.kette([[78,32,9.4],[90,22,8.4]],h,haut,0);for(let i=0;i<5;i++)M.ln(74+i*4,40-i*3,77+i*4,43-i*3.4,h[1]);
  M.k(95,17,11,9.4,h,haut);if(st||ca){M.v([[97,19],[111,19],[107,29],[98,28]],'#4a1420');M.g(96,28,107,28,3.2,2,h)}else M.g(96,24,108,23,3.6,2.4,h);
  M.g(98,15,107,17,6.6,5,h,haut);M.v([[106,12],[113,17],[111,25],[106,20]],bh);M.ln(97,22,108,21.6,h[0]);M.p(108,14,'#1a1420',2,1);
  M.v([[88,11],[104,10],[100,5],[89,6]],r,GB_STEIN);if(zu)M.ln(96,14,101,14.6,h[0]);else{M.k(98.6,14,3,2.3,'#1a1008',null,0);M.k(98.8,14,2.2,1.7,gl,null,0);M.p(99.4,13,'#2a1408',1,3);M.p(98,13,'#ffffff')}
  // Moosbart
  for(const[a,b,n]of[[88,25,11],[92,27,15],[96,29,13],[100,30,9]])M.kette([[a,b,2.6],[a-1+(sw?1:0),b+n*.55,1.8],[a+(sw?1:-1),b+n,.6]],mo,null,1);
  // Panzer: Rand, Bauch, dann ein Berg aus Platten
  M.ruck(0,B);M.v([[-24,42],[72,40],[66,51],[-14,53]],bh);
  M.v([[-32,40],[-29,24],[-18,8],[-2,-5],[18,-12],[36,-11],[54,-2],[68,13],[78,30],[80,40],[40,46],[-6,46]],r,GB_STEIN);
  const pl=[[[-26,36],[-24,22],[-14,12],[-4,20],[-6,36]],[[-2,18],[-10,8],[4,-3],[17,-7],[21,8],[13,19]],[[25,7],[22,-8],[37,-8],[51,0],[47,15],[34,17]],[[50,16],[55,3],[66,14],[74,29],[56,31]],[[-2,37],[0,23],[13,23],[21,31],[17,40]],[[24,40],[25,29],[34,21],[46,21],[52,33],[49,39]]];
  for(const e of pl){M.v(e.map(([a,b])=>[a,b+1.4]),r[0],null,0);M.v(e,fl,GB_STEIN);M.ln(...e[1],...e[2],fl[6]);const mx=e.reduce((a,b)=>a+b[0],0)/e.length,my=e.reduce((a,b)=>a+b[1],0)/e.length;M.v(e.map(([a,b])=>[mx+(a-mx)*.56,my+(b-my)*.56]),r,GB_STEIN)}
  M.kette([[-33,41,3.6],[-10,45,4],[20,46,4.2],[52,44,4],[80,39,3.2]],fl,(x,y)=>x%9<2?-.24:0);
  for(const[a,b,n]of[[-20,8,8],[-6,-3,7],[58,2,7],[70,18,6]])M.k(a,b,n,3,mo,GB_FELL);for(const[a,b,n]of[[-22,10,12],[-16,9,8],[60,4,10],[71,20,9],[-28,28,9]])M.kette([[a,b,1.6],[a+(sw?1:0),b+n,.6]],mo,null,1);
  // Steintor mit Namenszeichen auf dem Gipfel
  for(const a of[14,38])M.v([[a-5,-9],[a-4,-34],[a+4,-35],[a+5,-9]],r,GB_STEIN);M.v([[10,-41],[27,-44],[46,-40],[45,-33],[8,-33]],fl,GB_STEIN);M.v([[19,-10],[19,-32],[33,-32],[33,-10]],'#1a1430');M.v([[21,-10],[21,-30],[31,-30],[31,-10]],ca||st?'#ffe9a0':'#a87828');M.v([[23,-10],[24,-27],[28,-27],[29,-10]],ca||st?'#ffffff':'#ffd860');
  M.k(28,-43,13,2.6,mo,GB_FELL);M.kette([[12,-40,1.5],[11+(sw?1:0),-29,.6]],mo);M.kette([[42,-39,1.5],[43+(sw?1:0),-26,.6]],mo);
  // Bäume am Hang
  const bm=(x,y,n)=>{M.g(x,y,x+1,y-n*1.3,1.5,1.1,gbRamp('#6e4e34','#180e14','#d8a870'));for(const[a,b,c]of[[0,-1.7,.85],[-.7,-1.35,.62],[.75,-1.4,.6],[.1,-2.3,.6]])M.k(x+a*n,y+b*n,c*n,c*n*.78,mo,(u,v)=>gbZ(u>>1,v>>1)>.7?-.2:gbZ(u>>1,v>>1)<.14?.16:0)};if(!o.zg){bm(-2,-4,9);bm(54,0,8);bm(-17,9,6)}
  wbRune(M,'odrun',37,30,ca||st);
  // vordere Beine wie Säulen
  M.ruck(0,0);const v=st?6:0;for(const[a,ra]of[[-12,h],[52+v,h]]){M.kette([[a,45,9.4],[a+1,58,7.6]],ra,haut);M.k(a+2,59,9.6,3.4,ra);for(const c of[-5,0,5])M.k(a+4+c,60.4,2.2,1.7,bh);M.v([[a-7,44],[a+5,43],[a+7,50],[a-1,53],[a-8,50]],r,GB_STEIN)}
  if(ca||st)for(const a of[-34,28,86])M.k(a,61,8,1.6,gl,null,0);
  return M.aus(L)};

/* ---------- Aelis, die Sturmkönigin: Blitz ---------- */
GB_BILD.aelis=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,hu,zu,q}=gbLage(o,pose,sw),fl=ca?-9:st?5:q*2,Y=(hu?3:q*2)-8,X=st?7:hu?-4:0,wh=sw?2:0,
    fe=gbRamp('#5a78c8','#101440','#e0f8ff'),f2=gbRamp('#34488c','#0a0c30','#a8d0f8'),we=gbRamp('#d8e6fc','#4a5c98','#ffffff'),kl=gbRamp('#2c3c94','#0a0a2e','#90c0ff'),k2=gbRamp('#4c68c4','#141848','#d0f0ff'),ha=gbRamp('#e4ecfc','#545c9c','#ffffff'),hau=gbRamp('#f8dcd0','#9a5c68','#fffaf2'),go=gbRamp('#ecc050','#5a2c10','#fffbd0'),bz='#fffbc0',
    blitz=(l,w=1)=>{for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],'#58c0ff',w+1);for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],bz,w)};
  // Schwingen: geschwungene Federn in drei Lagen
  const fd=(x0,y0,w,n,d0,d1,ra,bieg)=>{const m=[x0+Math.cos(w)*n*.55,y0+Math.sin(w)*n*.55],e=[x0+Math.cos(w+bieg)*n,y0+Math.sin(w+bieg)*n];M.kette([[x0,y0,d0],[...m,d0],[...e,d1]],ra)};
  const flg=(d,a,b)=>{const sx=41+d*5,sy=6,W2=(w)=>d>0?w:Math.PI-w;M.kette([[sx,sy,4],[sx+d*16,sy-15+fl*.5,4],[sx+d*31,sy-24+fl,3]],a);
    for(let i=0;i<10;i++){const k=i/9,x=sx+d*(31-k*27),y=sy-24+fl*(1-k)+k*22;fd(x,y,W2(-1.12+k*2.35),40-k*10,3.2,.9,i%2?a:b,d*.22)}
    for(let i=0;i<8;i++){const k=i/7,x=sx+d*(29-k*25),y=sy-23+fl*(1-k)+k*20;fd(x,y,W2(-.85+k*2.1),23-k*4,2.8,1,i%2?fe:a,d*.2)}
    for(let i=0;i<7;i++){const k=i/6,x=sx+d*(28-k*24),y=sy-23+fl*(1-k)+k*18;fd(x,y,W2(-.6+k*1.9),11,2.4,1,we,d*.15)}};
  M.ruck(X*.6,Y);flg(1,f2,gbRamp('#283a78','#080a28','#88b0e8'));flg(-1,fe,f2);
  // langes Haar hinter dem Rücken
  M.ruck(X,Y);for(const l of[[[36,-14,5],[27-wh*.5,-4,4.6],[24-wh,10,3.8],[17-wh,22,2.6],[11-wh*2,27,.7]],[[37,-12,5],[31,0,4.4],[30-wh*.5,16,3.6],[25-wh,30,2.2],[21-wh*2,38,.6]],[[38,-10,4],[35,6,3.4],[35-wh*.5,20,2.4],[33-wh,30,.6]]])M.kette(l,ha,(x,y)=>(x+(y>>1))%4===0?-.14:0);
  // Kleid: schmal in der Taille, weit und lang im Wind
  M.v([[37,22],[47,22],[53,36],[63,54+wh*.4],[70,64],[58,61],[50,66],[40,62],[30,67],[24,61],[12,64],[25,48],[33,34]],kl);
  for(const l of[[[39,26],[33,44],[22,60]],[[42,26],[40,46],[38,61]],[[45,26],[49,46],[56,60]]]){M.ln(...l[0],...l[1],kl[1]);M.ln(...l[1],...l[2],kl[1])}
  M.v([[40,23],[46,23],[50,38],[55,60],[48,64],[42,60],[41,40]],k2);M.ln(43,28,46,58,k2[5]);
  for(const[a,b]of[[30,50],[24,57],[35,58],[58,55],[63,60],[31,40],[53,48]])M.p(a,b,(a+fr)%2?'#ffffff':'#a8e8ff');
  M.ln(12,63,24,60,go[4]);M.ln(24,60,30,66,go[4]);M.ln(30,66,40,61,go[4]);M.ln(40,61,50,65,go[4]);M.ln(50,65,58,60,go[4]);M.ln(58,60,70,63,go[4]);
  // Oberkörper im geschlossenen Mieder mit hohem Kragen
  M.v([[35,3],[49,3],[49,10],[46.5,17],[47.5,23],[36.5,23],[37.5,17],[35,10]],kl);M.v([[39,3],[46,3],[46,13],[44.6,22],[40,22],[39,13]],k2,null,0);M.ln(39,4,40,21,go[4]);M.ln(46,4,45,21,go[3]);M.v([[36.4,21],[47.6,21],[47.6,23],[42,25.4],[36.4,23]],go);M.k(42,23,1.2,1.2,'#7af0ff',null,0);
  wbRune(M,'aelis',45,44,ca||st);
  M.g(42.4,2,42.8,-4,2.3,2.2,hau);M.v([[38,3],[41,0],[45,0],[48,3],[43,6]],go);
  // Kopf: Dreiviertelansicht mit zwei großen Augen
  M.k(42,-13,8.6,8.6,ha);M.k(44,-11,6.6,6.9,hau,null,0);M.v([[38.6,-8],[50.2,-8],[47,-3.4],[44.6,-2.2],[42,-3.6]],hau,null,0);
  M.v([[37,-12],[38,-20],[46,-21],[51.4,-15],[50,-13],[46,-17],[42,-14],[39,-8]],ha);M.kette([[37,-12,2],[36.6,-4,1.7],[38,4,1.3],[36,11,.5]],ha);M.kette([[50.6,-14,1.3],[51.4,-7,1.1],[50.4,-1,.5]],ha);
  if(zu){M.ln(41,-10,43.4,-9.6,'#3a2058');M.ln(47,-9.6,49,-10,'#3a2058')}else{for(const[a,w]of[[41,3],[47,2]]){M.p(a,-12,'#2a1c58',w,1);M.p(a,-11,'#2a90e8',w,1);M.p(a,-10,'#80e8ff',w,1);M.p(a,-11,'#ffffff')}M.p(40,-12,'#2a1c58')}
  M.p(41,-13.6,ha[2],3,1);M.p(47,-13.6,ha[2],2,1);M.p(46,-7.6,hau[2]);M.p(44,-5.6,st||ca?'#a83858':'#d06a80',3,1);M.p(41,-7.6,'#f4b4b0',2,1);M.p(48.6,-7.6,'#f4b4b0');
  // Krone: schmaler Goldreif, darüber fünf feine Blitze
  M.ln(37,-17,42,-20,go[4],2);M.ln(42,-20,50,-17,go[3],2);for(const[a,b,n,d]of[[37,-18,7,-3],[40,-20,11,-2],[43.6,-21,15,0],[47,-20,11,2],[50,-18,7,3]])blitz([[a,b],[a+d*.3+1,b-n*.45],[a+d*.6-1,b-n*.5],[a+d,b-n-(fr?1:0)]]);M.k(43.6,-19,1.5,1.5,'#7af0ff',null,0);M.p(37,-6,go[5],1,2);
  // Arme mit langen Handschuhen
  const arm=(a,b,c)=>{M.kette([[...a,2.5],[...b,2]],hau);M.kette([[b[0],b[1],2.2],[...c,1.5]],k2);M.k(...c,1.5,1.5,hau);M.k(...b,2.2,1.3,go)};
  if(st){arm([36,6],[45,13],[56,10]);arm([48,6],[58,7],[69,3]);blitz([[70,3],[80,0],[78,-3],[104,-7]],2)}
  else if(ca){arm([36,6],[27,-3],[24,-15]);arm([48,6],[58,-3],[62,-15]);blitz([[62,-17],[58,-30],[64,-32],[60,-52]],2);blitz([[24,-17],[28,-29],[22,-31],[26,-50]],2)}
  else{arm([36,6],[31,15],[37,21]);arm([48,6],[56,13],[65,8]);blitz([[59,44],[66,26],[62,23],[70,3],[65,0],[72,-24]],2);M.k(65,8,1.6,1.6,hau)}
  M.k(35.6,5,3.4,2.8,go);M.k(48.6,5,3,2.6,go);
  // Wolke unter dem Saum
  M.ruck();for(const[a,b,n]of[[14,60,8],[28,61,10],[44,61,11],[60,61,9],[72,61,6]])M.k(a+(sw?1:0),b,n,3.4,gbRamp('#7c8cc0','#2a3068','#ffffff'),null,1);
  for(const[a,b]of[[4,34],[86,14],[78,50]])if(fr!==(a&2?1:0))blitz([[a,b],[a+3,b+5],[a,b+6],[a+4,b+13]]);
  return M.aus(L)};

/* ---------- Linnar, der Bär der ersten Linde: Wachstum. Er steht aufgerichtet, die Linde wächst ihm aus dem Rücken ---------- */
GB_BILD.linnar=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#7c4c2c','#160810','#ffcf8c'),f=gbRamp('#4e2e22','#0e060c','#b88858'),be=gbRamp('#c89868','#40221c','#fff2d0'),mo=gbRamp('#5f9c40','#12301a','#dcff98'),li=gbRamp('#84b848','#163c1e','#f4ffa8'),kr=gbRamp('#f4e8d0','#5a4034','#ffffff'),ho=gbRamp('#6a4632','#140a10','#d0a068'),ri=gbRamp('#6e5a48','#160e14','#dcc8a0'),
    t=(x,y)=>{const v=gbZ(x+(y>>1),y>>2);return v>.72?-.16:v<.18?.12:0},laub=(u,v)=>{const w=gbZ(u>>1,v>>1);return w>.68?-.24:w<.16?.18:0},
    b2=(x,y,c,n=2)=>{for(const[a,b]of[[0,-1],[1,-.3],[.6,.8],[-.6,.8],[-1,-.3]])M.k(x+a*n,y+b*n,n*.76,n*.76,c,null,0);M.k(x,y,n*.5,n*.5,'#ffd040',null,0)};
  const X=st?9:hu?-6:0,Y=st?5:ca?-4:hu?5:q,lb=(x,y,n)=>M.k(x,y,n,n*.78,li,laub),
    // Pranke mit vier Krallen in Richtung w
pranke=(x,y,w,ra)=>{M.k(x,y,9.6,8.8,ra,t);for(let i=0;i<4;i++){const a=w+(i-1.5)*.46,c=Math.cos(a),d=Math.sin(a);M.k(x+c*7.4,y+d*7.4,3,2.8,ra,t);M.kette([[x+c*9.4,y+d*9.4,2],[x+Math.cos(a+.12)*13,y+Math.sin(a+.12)*13,1.4],[x+Math.cos(a+.26)*16,y+Math.sin(a+.26)*16,.5]],kr)}};
  // Linde hinter dem Rücken: Stamm, drei Äste, breite Krone
  M.ruck(X*.5,Y*.6);M.kette([[16,14,6],[8,-6,5],[4,-22,4]],ho,GB_RINDE);for(const[a,b,c,d]of[[7,-8,-12,-24],[4,-20,16,-40],[4,-20,-6,-44],[10,-2,28,-30]])M.g(a,b,c,d,2.8,1.2,ho);
  for(const[a,b,n]of[[-22,-22,13],[-12,-38,14],[24,-42,13],[4,-34,15],[8,-54,14],[-26,-10,9],[34,-32,9]])lb(a+(sw&&n<13?1:0),b,n);
  for(const[a,b]of[[-24,-24],[-12,-42],[4,-56],[14,-48],[26,-44],[-2,-34],[-16,-30],[8,-38]])M.p(a,b,'#fff6b0',2,2);
  // Beine wie Baumstämme
  M.ruck();M.kette([[56,36,14],[64,48,10],[62,57,8]],f,t);M.k(66,58,11,4.6,f);for(const a of[68,72,76])M.g(a,59,a+4,61,1.6,.6,kr);
  M.ruck(X*.5,Y*.4);M.k(-6,42,6,5.4,r,t);
  // Rumpf: breite Brust über schwerem Bauch
  M.kette([[28,38,21],[34,18,25],[42,2,22]],r,t);M.k(28,40,22,18,r,t,0);
  M.kette([[46,42,11],[52,26,14],[56,10,11]],be,t,0);
  M.ruck();M.kette([[12,42,15],[8,50,11.6],[10,57,9]],r,t);M.k(14,58,12.6,5,r,t);for(const a of[15,20,25])M.g(a,59.4,a+4,61.4,1.8,.6,kr);
  // Arm der abgewandten Seite: hoch erhoben
  M.ruck(X,Y);if(st){M.kette([[64,2,11],[80,4,8.6],[92,14,7.6]],f,t);pranke(96,17,.7,f)}else{const h=ca?-14:0;M.kette([[62,0,11],[80,-8+h*.4,8.6],[88,-26+h,7.6]],f,t);pranke(89,-31+h,-1.25,f)}
  // Nacken und Schulterbuckel
  M.kette([[30,-2,17],[46,-14,15]],r,t,0);
  // Rindenplatten als Rüstung, Moos und Blüten
  for(const l of[[[4,14],[10,-4],[24,-12],[30,0],[22,14],[10,20]],[[24,-12],[36,-22],[48,-22],[44,-8],[30,-2]]])M.v(l,ri,GB_RINDE);
  M.ln(12,2,24,-4,ri[1]);M.ln(12,10,24,4,ri[1]);M.ln(34,-16,44,-16,ri[1]);
  for(const[a,b,n]of[[8,0,8],[24,-13,10],[40,-24,8]])M.k(a,b,n,3.6,mo,GB_FELL);for(const[a,b,n]of[[2,2,15],[9,2,10],[18,-10,12],[30,-11,14],[4,14,10]])M.kette([[a,b,1.9],[a+(sw?1:0),b+n,.6]],mo,null,1);b2(12,-3,'#ffb8d0',2);b2(28,-15,'#fffaf0',2);
  // Kopf: breiter Schädel, offener Rachen
  M.k(47,-31,5.6,5.8,r,t);M.k(47,-30.4,3,3.2,f,null,0);M.k(64,-33,4.8,5,f);
  M.k(58,-19,15,13.4,r,t);M.kette([[46,-12,7],[50,-2,5],[48,6,1.6]],r,t,0);M.kette([[54,-8,7],[60,2,5],[59,10,1.4]],r,t,0);
  const mu=st||ca?4:0;M.v([[62,-14],[84,-15],[81,-3+mu],[64,-3+mu]],'#4c0c14');M.g(66,-6+mu,79,-6+mu,2.4,1.6,'#e06a78');M.g(62,-3+mu,80,-2+mu,4.6,3.2,r,t);M.g(67,-1+mu,79,0+mu,2,1.4,be,null,0);
  M.g(65,-19,81,-18,8,5.6,be);M.g(64,-24,78,-22.4,4.4,3,r,t,0);M.v([[78,-25],[88,-24],[87,-18],[81,-18]],'#1e0c16');M.p(80,-24,'#8a6478',4,1);
  for(const[a,n]of[[70,3.4],[82,7]])M.v([[a-1.6,-14],[a+1.8,-14],[a+.4,-14+n]],'#fffaf0');M.v([[78,-4+mu],[81.4,-4+mu],[80,-11+mu]],'#fffaf0');M.v([[68,-4+mu],[70.4,-4+mu],[69.4,-8+mu]],'#fffaf0');
  for(const a of[72,75,78])M.ln(a,-20,a+1,-17,be[2]);
  if(zu)M.ln(63,-26,69,-25,r[0]);else{M.k(66.4,-25.4,3.8,2.9,gbMix('#a8ff50','#160810',.6),null,0);M.k(66.6,-25.4,2.6,1.9,'#a8ff50',null,0);M.p(67,-26,'#ffffff',2,1)}M.v([[58,-31],[73,-27],[72,-25],[59,-28]],r);
  // alte Narben über Auge und Schnauze
  M.ln(61,-33,65,-28.6,'#e8b098');M.ln(67,-22,70,-17,'#e8b098');
  // Zeichen in der Fellzeichnung der Brust
  M.ruck(X*.5,Y*.4);wbRune(M,'linnar',52,27,ca||st);
  // vorderer Arm: schwer, mit offener Pranke
  M.ruck(X,Y);if(st){M.kette([[22,10,14],[46,20,11],[72,18,9.6]],r,t);pranke(80,17,.1,r)}
  else if(ca){M.kette([[20,8,14],[6,-8,11],[0,-28,9.4]],r,t);pranke(-1,-34,-1.8,r)}
  else{M.kette([[18,10,14.6],[10,28,11.4],[26,38,9.6]],r,t);pranke(33,39,.45,r)}
  if(!ca)M.k(12,7,9,3.4,mo,GB_FELL);
  M.ruck();for(const[a,c]of[[-22,'#ffb8d0'],[38,'#fffaf0'],[46,'#ffb8d0'],[88,'#fffaf0']]){M.ln(a,61,a,57,mo[2]);b2(a,56,c,1.8)}
  for(const[a,b]of[[-34,8],[50,-50],[-26,30],[100,30],[72,-46]])M.k(a+(sw?1:0),b+(sw?2:0),1.4,1.1,'#d8ff9a',null,0);
  return M.aus(L)};

/* ---------- Marun, die Flut: Wasser und Eis ---------- */
GB_BILD.marun=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#1f7c94','#04142c','#a0fff0'),f=gbRamp('#175468','#030e22','#58c0c8'),ba=gbRamp('#c4e8d8','#1c5468','#ffffff'),fi=gbRamp('#5ad0d8','#0c3c60','#f0ffff'),ei=gbRamp('#b0e8ff','#3068a0','#ffffff'),wa=gbRamp('#2c78b8','#081c48','#c8f8ff'),X=st?12:hu?-4:0,Y=st?14:ca?-6:hu?4:q,
    t=(x,y)=>(y%4===0&&(x+(y%8?3:0))%5<2)?-.2:(y%4===2&&(x+(y%8>3?3:0))%5===1)?.1:0;
  // Schlingen hinter dem Wasser
  const bogen=(cx,cy,w,h,d,ra)=>{const l=[];for(let i=0;i<=10;i++){const k=Math.PI*(1-i/10);l.push([cx+Math.cos(k)*w,cy-Math.sin(k)*h,d*(1-.12*Math.abs(i-5)/5)])}M.kette(l,ra,t)};
  M.kette([[-22,60,5],[-27,46,4],[-22,36+q,2.8],[-26,28+q,1.6]],r,t);M.v([[-25,31+q],[-40,20+q],[-33,18+q],[-27,24+q],[-22,14+q],[-15,18+q],[-21,30+q]],fi);
  bogen(72,62,15,27+q,7,f);for(let i=0;i<4;i++)M.v([[63+i*5,38-(i%3?3:0)+q*-1],[69+i*5,38-(i%3?3:0)],[62+i*5,29-(i%3?3:0)]],fi);
  bogen(2,62,18,36-q,9.5,r);for(let i=0;i<5;i++){const k=2.5-i*.42;M.v([[2+Math.cos(k)*25-3,62-Math.sin(k)*44],[2+Math.cos(k)*25+4,62-Math.sin(k)*44],[Math.cos(k)*31-4,61-Math.sin(k)*54]],fi)}
  // Hals: ein großes S
  const n=[[36,64,12],[29,46,12],[31,29,11.4],[41,15,10.4],[46,1,9.2],[43,-13,8.2]].map(([a,b,d],i)=>[a+X*i/6,b+Y*i/6,d]);
  for(let i=1;i<6;i++){const[a,b,d]=n[i];M.v([[a-d+2,b+6],[a-d+3,b-7],[a-d-11,b-9+(sw&&i%2?1:0)]],fi)}
  M.kette(n,r,t);for(let i=0;i<22;i++){const k=i/21*5,j=Math.min(4,Math.floor(k)),u=k-j,a=n[j][0]+(n[j+1][0]-n[j][0])*u,b=n[j][1]+(n[j+1][1]-n[j][1])*u,d=n[j][2]+(n[j+1][2]-n[j][2])*u;M.k(a+d*.62,b+1,d*.36,2.4,ba,null,1)}
  // Kopf mit Flossenkragen
  M.ruck(X,Y);M.v([[42,-14],[24,-34],[27,-22],[17,-24],[24,-14],[14,-9],[26,-6],[22,3],[40,-4]],fi);for(const[a,b]of[[24,-34],[17,-24],[14,-9],[22,3]])M.g(42,-12,a,b,1,.5,wa);
  M.k(48,-20,10,8.4,r,t);if(st||ca){M.v([[50,-15],[76,-15],[72,-3],[56,-6]],'#1c1030');M.g(52,-10,72,-3,3.4,2,r);M.g(56,-10,70,-6,1.4,.8,'#e06a88')}else M.g(50,-14,73,-12,3.6,2.2,ba);
  M.g(52,-21,74,-17,6.4,3.6,r,t);M.k(76,-18,3,3,r);M.p(76,-20,'#04142c',2,1);for(const a of[60,65,70,74])M.v([[a,-15],[a+3,-15],[a+1.4,-10]],'#f4fff8');
  M.g(45,-26,36,-42,2.6,.6,ei);M.g(51,-27,47,-46,2.8,.6,ei);M.g(57,-26,58,-38,2,.6,ei);
  M.v([[50,-25],[64,-23],[60,-27],[50,-29]],r);if(zu)M.ln(56,-21,61,-20,r[0]);else{M.k(59,-20.6,3,2.4,'#04142c',null,0);M.k(59.2,-20.6,2.2,1.8,'#ffe890',null,0);M.p(60,-22,'#04142c',1,3)}
  M.kette([[72,-14,1],[80,-6+q,.9],[78,4+q,.5]],fi);M.kette([[66,-10,1],[68,0+q,.9],[64,8+q,.5]],fi);
  M.ruck(X*.35,Y*.35);wbRune(M,'marun',29,29,ca||st);
  // Wasser und Eis vorn
  M.ruck();const wl=(x,v)=>Math.sin(x*.22+v+(sw?1:0))*2+Math.sin(x*.09+v)*1.6;
  const flut=(y0,ra,v)=>{const l=[];for(let x=-38;x<=110;x+=4)l.push([x,y0+wl(x,v)]);M.v([...l,[106,64],[-34,64]],ra,null,0);for(let i=0;i<l.length-1;i++)if((i+(v>1?1:0))%4<2)M.ln(...l[i],...l[i+1],'#e8ffff')};
  flut(52,gbRamp('#1c5a98','#06143c','#90e0f8'),0);flut(57,wa,2.4);
  for(const[a,b,h]of[[52,58,16],[58,59,11],[-6,59,10],[88,59,13],[94,60,8]]){M.v([[a-4,b+2],[a-1,b-h],[a+4,b+2]],ei);M.ln(a-1,b-h+3,a-2,b,'#ffffff')}
  for(const[a,b]of[[18,8],[8,18],[88,-8],[82,26],[-12,14],[30,-46]])M.k(a,b-(sw?2:0),1.3,1.5,'#d8ffff',null,0);
  return M.aus(L)};

/* ---------- Ilvar, der Sonnenlöwe: Licht. o.kette: so sieht Kael ihn ohne Siegel, grau und gefesselt ---------- */
GB_BILD.ilvar=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),ke=!!o.kette,r=ke?gbRamp('#8c8478','#1e1a28','#e0d8c8'):gbRamp('#e4a83c','#4a1c14','#fff6c0'),f=ke?gbRamp('#625c5c','#14121e','#b0a8a0'):gbRamp('#b47428','#341010','#f8d080'),ma=ke?gbRamp('#5e5658','#120f1a','#a8a0a0'):gbRamp('#f07c20','#5a1010','#ffe860'),m2=ke?gbRamp('#787070','#1a1622','#c0b8b0'):gbRamp('#ffc030','#8a2c10','#ffffd8'),
    ch=gbRamp('#c0d0e8','#28305a','#ffffff'),t=ke?GB_FELL:null,rn=(st||ru)&&fr?5:0,X=st?7:hu?-4:0,Y=st?5:ke?9:ca?-6:hu?4:q,bm=ke?-2:0;
  const pf=(x,ra)=>{M.k(x+2,57.6,5,2.8,ra);for(const a of[2,5])M.ln(x+a,57,x+a,59,ra[0]);M.p(x+7,59,'#f8f0e0',1,1)};
  // Sonnenkranz
  if(!ke){M.ruck(X,Y);for(let i=0;i<20;i++){const w=i/20*6.283+(sw?.08:0),a=i%2?39:33;M.v([[60+Math.cos(w-.09)*29,8+Math.sin(w-.09)*29],[60+Math.cos(w)*a,8+Math.sin(w)*a],[60+Math.cos(w+.09)*29,8+Math.sin(w+.09)*29]],i%2?'#ffd040':'#ffec90')}M.ruck()}
  // Schwanz
  M.kette(ke?[[10,34,2.6],[0,44,2],[-8,53,1.7],[-16,56,1.4]]:[[10,32,2.8],[-2,29,2.2],[-12,18+q,1.9],[-10,6+q*2,1.5]],r);const sx=ke?-18:-9,sy=ke?56:2+q*2;for(const[a,b,n]of ke?[[-18,56,3.6]]:[[-9,2,5],[-7,-4,3.8],[-13,0,3.4]])M.k(a,b+(ke?0:q*2),n,n,ma);
  // hintere Beine
  M.kette([[22,38,6.4],[17+rn,47,3.6],[21+rn,56,2.8]],f);pf(21+rn,f);M.kette([[56,40,5.6],[59-rn,49,3.6],[58-rn,56,3]],f);pf(58-rn,f);
  // Rumpf
  M.ruck(X*.4,q*.5);M.kette([[16,34,10+bm],[32,35,9.4+bm*2],[48,32,12+bm]],r,t);M.k(16,35,10+bm,10.4+bm,r,t,0);if(ke)for(let i=0;i<4;i++)M.ln(27+i*4,30,26+i*4,41,r[1]);
  M.ruck(X*.4,0);M.kette([[15,39,7.4+bm*.5],[9-rn,48,4],[13-rn,56,3]],r,t);pf(13-rn,r);const vb=ca?-6:0;M.kette([[48,38,7],[48+rn+(st?6:0),48,4.4],[47+rn+(st?9:0),56,3.4]],r,t);pf(47+rn+(st?9:0),r);
  // Mähne in Flammenzungen
  M.ruck(X,Y);const mz=(n,ri,ra,c,v)=>{for(let i=0;i<n;i++){const w=i/n*6.283+v,l=ra+(i%3)*2+(sw&&i%2?1.4:0);M.kette([[58+Math.cos(w)*ri,8+Math.sin(w)*ri*1.06,5],[58+Math.cos(w+.16)*(ri+l)*.8,8+Math.sin(w+.16)*(ri+l)*.86,3.4],[58+Math.cos(w+.36)*(ri+l),8+Math.sin(w+.36)*(ri+l)*1.06+(ke?4:0),.7]],c)}};
  mz(17,14,ke?8:13,ma,0);M.k(58,9,18,18.6,ma,null,0);mz(14,9,ke?6:9,m2,.2);M.k(59,8,13,13,m2,null,0);
  // Gesicht
  M.k(53,-4,4,4.2,r);M.k(53,-3.6,2.2,2.4,'#7a3a30',null,0);M.k(67,-5,3.6,3.8,f);
  M.k(62,6,10.4,10,r,t);M.g(65,11,74,13,6,4.6,gbRamp(ke?'#a8a098':'#f8dca0',ke?'#2a2430':'#8a4a20','#ffffff'));M.v([[60,2],[70,1],[76,9],[70,10]],r);M.v([[71,7],[78,7],[76,11],[73,11]],'#4a1c20');M.p(73,7,'#a86060',2,1);
  if(st||ca){M.v([[66,15],[78,14],[76,23],[68,23]],'#5a1018');M.g(65,22,75,24,3,2.2,r);for(const a of[69,75])M.v([[a,14],[a+2.4,14],[a+1,19]],'#fffaf0');M.p(71,20,'#e87080',4,2)}else{M.ln(74,12,73,15,'#4a1c20');M.ln(67,17,73,15,'#4a1c20')}
  if(zu)M.ln(62,4,67,5,r[0]);else{M.k(65,4,2.8,2,'#2a1010',null,0);M.k(65.2,4.2,1.9,1.4,ke?'#a8b8c8':'#7af0ff',null,0);M.p(66,3.4,'#ffffff')}M.ln(60,ke?2:0,68,ke?0:1.6,r[0],1.4);for(const a of[67,69,71])M.p(a,12+(a%2),'#6a3420');
  if(!ke)M.k(62,-2,1.8,1.8,'#fffbe0',null,0);
  // Rune oder Kette aus Mondsilber
  if(ke){M.ruck(X,Y);const g1=(x,y,w)=>{M.k(x,y,w?3:2.2,w?2.2:3,ch,null,1);M.k(x,y,w?1.5:.9,w?.8:1.5,'#28305a',null,0)};for(let i=0;i<9;i++)g1(42+i*3.8,20+Math.sin(i/8*3.14)*10,i%2);M.k(57,33,4.2,4.4,ch);M.k(57,33,2.2,2.4,'#ffd860',null,0);M.p(56,32,'#ffffff',2,2);
    M.ruck();for(let i=0;i<9;i++)g1(38-i*4.4,38+Math.sin(i/8*1.6)*20,i%2);for(let i=0;i<4;i++)g1(46+(i%2?4:0)-i*.4,49+i*.4,i%2);M.k(0,59,4,2.6,gbRamp('#6a6a7a'))
  }else{M.ruck(X*.4,q*.5);wbRune(M,'ilvar',19,34,ca||st);M.ruck();for(const[a,b]of[[2,14],[22,4],[96,30],[90,46],[30,-14]])M.k(a,b-(sw?2:0),1.4,1.4,'#fff0a0',null,0)}
  return M.aus(L)};

/* ---------- Vesper, der Nachtfalter: Schatten ---------- */
GB_BILD.vesper=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,hu,zu,q}=gbLage(o,pose,sw),k=st?.72:ca?1.06:hu?.85:q?.93:1,Y=(hu?4:q*2)-8,X=st?8:hu?-4:0,fa=gbRamp('#3c2c6c','#07040f','#a890e8'),f2=gbRamp('#291d50','#05030c','#7860b8'),sa=gbRamp('#7c6cb8','#1a1038','#f0e8ff'),pe=gbRamp('#8c80b8','#1c1434','#ffffff'),mi='#c8b8ff',
    P=(x,y)=>[42+(x-42)*k,y+(1-k)*(x<42?42-x:x-42)*-.15];
  M.ruck(X,Y);
  const st2=(x,y)=>gbZ(x>>1,y>>1)>.88?.14:gbZ(x,y)>.93?.3:0;
  for(const d of[-1,1]){const S=(x,y)=>P(42+d*x,y),V=(l,...a)=>M.v(l.map(e=>S(...e)),...a);
    // hinterer Flügel mit langem Schweif, vorderer Flügel darüber
    V([[4,14],[26,16],[38,26],[36,38],[28,42],[29,54],[24,66],[21,52],[16,46],[8,36]],f2,st2);V([[8,20],[24,21],[32,28],[29,37],[20,38],[10,30]],gbRamp('#54408c','#0c0820','#b8a0f0'),st2);
    V([[3,4],[14,-16],[34,-36],[56,-44],[68,-38],[66,-26],[60,-20],[62,-8],[52,-2],[50,10],[36,14],[18,17],[5,14]],fa,st2);
    V([[7,3],[18,-12],[36,-29],[54,-36],[58,-28],[51,-18],[50,-7],[40,1],[20,10],[7,9]],gbRamp('#5a4898','#100a26','#c8b0ff'),st2,0);
    for(const[a,b]of[[56,-44],[66,-26],[62,-8],[50,10]])M.g(...S(4,6),...S(a,b),1,.5,fa,null,0);
    for(const[a,b]of[[60,-39],[63,-31],[57,-15],[56,-6],[46,6],[36,10],[33,37],[25,57]])M.k(...S(a,b),1.4,1.4,mi,null,0);
    // Gesichter der Toten in den Flügeln, still und schlafend
    for(const[a,b,n,h]of[[36,-15,7.4,1],[20,-1,5,0],[49,-26,4.6,0],[23,29,5,1]]){const[x,y]=S(a,b);M.k(x,y,(n+2)*Math.max(.8,k),n+2.4,'#1a1034',null,0);M.k(x,y,n*Math.max(.8,k),n+.6,h?gbRamp('#d0c4f4','#4a3a80','#ffffff'):gbRamp('#9484cc','#2c2058','#e8e0ff'),null,0);const e=n*.42*Math.max(.8,k);
      for(const u of[-e,e]){M.ln(x+u-1.4,y-.5,x+u+1.4,y-.5,'#2a1c50');M.p(x+u,y+.6,'#2a1c50')}M.p(x-.6,y+n*.5,'#5a4a90',2,1)}
  }
  // Leib mit Pelzkragen
  M.kette([[42,14,6],[42,26,5.4],[42,38,4],[42,48,1.6]],sa,(x,y)=>(y%5===0?-.3:0));for(const y of[24,30,36,42])M.ln(38,y,46,y,sa[1]);
  for(const[a,b,c]of[[34,12,20],[37,16,22],[50,12,20],[47,16,22]])M.g(42,b-6,a,c,3,.8,sa);
  for(const[a,b]of[[33,4],[31,9],[51,4],[53,9],[36,14],[48,14],[42,16]])M.kette([[42,4,5],[a,b,2.8],[a+(a<42?-3:a>42?3:0),b+4,.7]],pe);M.k(42,4,8,6.6,pe,GB_FELL);
  wbRune(M,'vesper',42,27,ca||st);
  // Beine
  for(const d of[-1,1]){M.kette([[42+d*4,14,1.3],[42+d*12,20,1],[42+d*10,28,.6]],sa);M.kette([[42+d*4,18,1.3],[42+d*13,28,1],[42+d*9,37,.6]],sa)}
  // Kopf und Fühler
  M.k(43,-7,6.6,6,sa);if(zu){M.ln(38,-7,41,-7,'#0a0618');M.ln(46,-7,49,-7,'#0a0618')}else for(const a of[39.4,47.4]){M.k(a,-7.4,3.2,3.4,'#0a0618',null,0);M.k(a,-7.4,2.3,2.5,'#fff0b0',null,0);M.p(a,-8.4,'#ffffff',1,1)}
  for(const d of[-1,1]){const l=[[43+d*2,-12],[43+d*7,-20],[43+d*14,-25],[43+d*21,-25+q]];for(let i=0;i<3;i++)M.g(...l[i],...l[i+1],1.1,.8,pe);for(let i=1;i<9;i++){const u=i/9*3,j=Math.min(2,Math.floor(u)),v=u-j,x=l[j][0]+(l[j+1][0]-l[j][0])*v,y=l[j][1]+(l[j+1][1]-l[j][1])*v;M.ln(x,y,x+d*1,y+4,pe[4]);M.ln(x,y,x-d*1,y-4,pe[4])}}
  // Mondstaub: die Seelen, die er heimträgt
  M.ruck();for(const[a,b,n]of[[-18,40,1.8],[-6,52,1.4],[96,34,1.8],[88,50,1.4],[62,56,1.2],[20,54,1.3],[104,8,1.3],[-26,10,1.4]]){M.k(a,b-(sw?2:0),n+1.2,n+1.2,'#6a58b0',null,0);M.k(a,b-(sw?2:0),n,n,'#f0e8ff',null,0)}
  return M.aus(L)};

/* ---------- Ysmera, der Phönix: Anfang und Ende. Nur im Neuen Spiel+ ---------- */
GB_BILD.ysmera=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,hu,zu,q}=gbLage(o,pose,sw),fl=ca?-10:st?12:q*4,Y=(hu?4:q*2)-6,X=st?8:hu?-4:0,ta=gbRamp('#f08028','#6a1018','#fff0a0'),t2=gbRamp('#ffc040','#a03018','#ffffe0'),t3=gbRamp('#fff0b0','#d07020','#ffffff'),na=gbRamp('#4a3ca0','#0c0828','#c0b8ff'),n2=gbRamp('#7a70d8','#1c1458','#f0f0ff'),n3=gbRamp('#d8dcff','#5058a8','#ffffff'),go=gbRamp('#f0c050','#6a3010','#fffbd0');
  const fd=(x0,y0,w,n,d0,d1,ra,bg)=>{M.kette([[x0,y0,d0],[x0+Math.cos(w)*n*.55,y0+Math.sin(w)*n*.55,d0*1.05],[x0+Math.cos(w+bg)*n,y0+Math.sin(w+bg)*n,d1]],ra)};
  // Sonne und Mond im Rücken
  M.ruck(X*.3,Y);for(let i=0;i<48;i++){const w=i/48*6.283-1.57,n=42,tag=Math.cos(w)<0;M.ln(41+Math.cos(w)*n,2+Math.sin(w)*n,41+Math.cos(w)*(n+(i%4===0?7:2)),2+Math.sin(w)*(n+(i%4===0?7:2)),tag?'#ffd860':'#a8a8ff',i%4===0?1.6:1)}
  // Schweif: links Tag, rechts Nacht
  for(const[d,a,b,c]of o.zg?[[-1,na,n2,n3],[1,ta,t2,t3]]:[[-1,ta,t2,t3],[1,na,n2,n3]])for(const[u,v,n]of[[5,60,4],[14,58,3.6],[25,52,3.2]]){const x=41+d*u,ex=41+d*(u*1.5+4)+(sw?d:0);M.kette([[41+d*2,30,n],[x,44,n*.9],[ex,v,1.6]],n>3.8?b:a);M.k(ex,v,3.4,4,b);M.k(ex,v,1.8,2.2,c,null,0)}
  // Schwingen
  for(const[d,a,b,c]of o.zg?[[1,ta,t2,t3],[-1,na,n2,n3]]:[[1,na,n2,n3],[-1,ta,t2,t3]]){const sx=41+d*6,sy=8,W2=w=>d>0?w:Math.PI-w;M.kette([[sx,sy,5],[sx+d*17,sy-16+fl*.5,4.6],[sx+d*34,sy-28+fl,3]],a);
    for(let i=0;i<11;i++){const k=i/10,x=sx+d*(34-k*29),y=sy-28+fl*(1-k)+k*28;fd(x,y,W2(-1.1+k*2.3),37-k*9+(i%2?2:0),3.4,.8,i%2?a:b,-d*.25)}
    for(let i=0;i<9;i++){const k=i/8,x=sx+d*(32-k*27),y=sy-27+fl*(1-k)+k*26;fd(x,y,W2(-.8+k*2),20-k*3,3,.9,i%2?b:a,-d*.2)}
    for(let i=0;i<7;i++){const k=i/6,x=sx+d*(30-k*25),y=sy-26+fl*(1-k)+k*23;fd(x,y,W2(-.5+k*1.8),10,2.5,.9,c,-d*.15)}}
  // Leib: links Glut, rechts Sternennacht
  M.ruck(X,Y);M.kette([[41,30,6],[41,18,9.4],[42,6,8]],t2,GB_FELL);
  M.v([[42,0],[49,3],[51,14],[48,27],[42,35]],n2,GB_FELL,0);for(const[a,b]of[[46,8],[48,16],[45,22],[46,29]])M.p(a,b,'#ffffff');for(const[a,b]of[[35,10],[34,16],[36,22],[38,28]])M.ln(a,b,a+2,b+2,t3[5]);
  wbRune(M,'ysmera',42,18,ca||st);
  // Beine
  for(const[a,ra]of[[36,go],[46,go]]){M.g(a,34,a,41,1.5,1.2,ra);for(const c of[-3,0,3])M.g(a,41,a+c,44,1.1,.5,ra)}
  // Hals und Kopf
  M.kette([[42,4,6],[45,-7,4.8],[47,-15,4.6]],t2,GB_FELL);M.v([[45,-10],[51,-13],[50,-2],[47,4],[43,2]],n2,null,0);
  for(const[a,b,c,ra]of[[40,-33,2,t2],[34,-28,1.8,ta],[46,-36,1.8,n2],[30,-20,1.5,ta]]){M.kette([[46,-19,2],[(46+a)/2-1,(b-19)/2-1,1.4],[a,b,.8]],ra);M.k(a,b,c+.6,c+1.2,ra);M.p(a,b,'#ffffff')}
  M.k(48,-17,6.4,5.8,t2);M.k(50,-16,4,4,t3,null,0);M.v([[53,-19],[53,-13],[64,-14+(st||ca?-2:0)],[60,-18]],go);if(st||ca)M.v([[53,-13],[60,-10],[53,-10]],go);
  if(zu)M.ln(49,-18,52,-17,ta[0]);else{M.k(50.4,-18,2.1,1.9,'#2a0c28',null,0);M.k(50.6,-18,1.4,1.3,'#ff70c8',null,0);M.p(50,-19,'#ffffff')}
  // Funken und Sterne
  M.ruck();for(const[a,b,n]of[[-24,34,2],[-32,14,1.5],[-14,50,1.6],[6,58,1.4]]){M.k(a,b-(sw?2:0),n,n+.5,'#ff9a30',null,0);M.p(a,b-(sw?2:0),'#fff8c0')}for(const[a,b]of[[104,34],[112,12],[94,50],[76,58]]){M.ln(a-2,b,a+2,b,'#c8c8ff');M.ln(a,b-2-(sw?1:0),a,b+2,'#ffffff')}
  return M.aus(L)};

/* ---------- Rhovan, der letzte Hainwächter: der Werwolf vom Waldrand (js/rhovan.js) ---------- */
// Speer, Wurzelkranz und das zerrissene Grün des Alten Kreises. Im Hain wird sein Fell silbern wie der Mond
GB_BILD.rhovan=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#5c6c98','#0a0c24','#dcecff'),f=gbRamp('#3a466e','#070818','#90a8d8'),nah=gbRamp('#6c7ca8','#0c1028','#e8f4ff'),mä=gbRamp('#c2cce4','#2a3464','#ffffff'),m2=gbRamp('#8e9cc4','#1a2250','#f0f8ff'),be=gbRamp('#d4dcee','#4a5688','#ffffff'),
    kr=gbRamp('#f4ecd8','#5a5060','#ffffff'),gr=gbRamp('#3f7650','#0c2220','#c8f0a8'),wu=gbRamp('#8a6038','#22120e','#e8c890'),le=gbRamp('#5a3c30','#140a10','#c89a70'),ho=gbRamp('#7a5a3c','#1c100e','#e0bc88'),si=gbRamp('#c8dcf4','#3a5490','#ffffff'),bl='#8ab8ff',au='#ffc83a',
    t=(x,y)=>{const v=gbZ(x+(y>>1),y>>2);return v>.74?-.15:v<.16?.12:0};
  const X=st?9:hu?-6:0,Y=st?6:ca?-3:hu?4:q,ge=ru&&fr?6:0,w=sw?1.5:0;
  const zotte=(l,ra)=>M.kette(l,ra,t);
  const pranke=(x,y,a,ra,n=1)=>{M.k(x,y,6*n,5.6*n,ra,t);for(let i=0;i<4;i++){const v=a+(i-1.5)*.42,c=Math.cos(v),d=Math.sin(v);M.k(x+c*5*n,y+d*5*n,2.1*n,2*n,ra);M.kette([[x+c*6.4*n,y+d*6.4*n,1.5*n],[x+Math.cos(v+.12)*10*n,y+Math.sin(v+.12)*10*n,1.1*n],[x+Math.cos(v+.28)*13*n,y+Math.sin(v+.28)*13*n,.5]],kr)}};
  // Speer: Schaft, Lederwicklung, silberne Spitze, zwei Federn
  const speer=(x0,y0,x1,y1)=>{const n=Math.hypot(x1-x0,y1-y0),u=(x1-x0)/n,v=(y1-y0)/n,P=(l,s)=>[x1+u*l-v*s,y1+v*l+u*s];
    M.g(x0,y0,x1,y1,1.7,1.5,ho,GB_RINDE);M.g(...P(-9,0),...P(-1,0),2.3,2.3,le);for(const l of[-8,-5,-2])M.ln(...P(l,-2),...P(l,2),gr[4]);
    for(const[s,c]of[[-1,m2],[-1.6,gr]])M.kette([[...P(-6,0),1],[...P(-11,s*4),1.7],[...P(-17-w,s*5.4),.5]],c);
    if(ca||st){M.k(...P(8,0),9,9,gbMix(bl,'#0a0c24',.55),null,0);M.k(...P(8,0),7,7,gbMix(bl,'#0a0c24',.25),null,0)}
    M.v([P(0,-2.6),P(5,-5),P(21,0),P(5,5),P(0,2.6)],si);M.ln(...P(1,0),...P(18,0),'#ffffff')};
  // Rute: lang und hell gerandet
  zotte([[28,20,5],[14,24+q,7],[0,20+q*2,7.4],[-12,8+q*2,5.4],[-15,-3+q*3,1]],r);for(const[a,b,c,d]of[[8,26,-2,33],[-2,24,-13,27],[-10,14,-21,12],[-12,5,-20,-3]])M.kette([[a,b+q*2,2.8],[c,d+q*2,.6]],m2,null,1);
  // abgewandtes Bein
  M.kette([[46,22,10],[61-ge,34,8]],f,t);M.kette([[61-ge,34,6.6],[54-ge*1.4,47,4.4]],f,t);M.kette([[54-ge*1.4,47,4.4],[60-ge*1.4,57,4.4]],f);M.k(62-ge*1.4,58,6.4,3.2,f);for(const a of[63,66,69])M.g(a-ge*1.4,59,a+3-ge*1.4,60.6,1.4,.6,kr);
  // abgewandter Arm mit Speer
  M.ruck(X,Y);
  if(st){M.kette([[60,-16,8.6],[70,-6,6.6],[80,-8,5]],f,t);speer(22,2,90,-10);M.k(81,-8,5.2,4.8,f);for(const a of[-3,0,3])M.g(81+a,-11,82+a,-5,1.4,1.2,r)}
  else if(ca){M.kette([[60,-16,8.6],[78,-26,6.6],[86,-44,5]],f,t);speer(80,18,90,-55);M.k(86,-46,5.2,4.8,f);for(const a of[-3,0,3])M.g(82,-46+a,90,-45+a,1.4,1.2,r)}
  else{M.kette([[60,-16,8.6],[76,-4,6.6],[88,-10,5]],f,t);speer(86,60-Y,92,-52);M.k(89,-12,5.2,4.8,f);for(const a of[-3,0,3])M.g(85,-12+a,93,-11+a,1.4,1.2,r)}
  // Rumpf: schmale Hüfte, tiefe Brust, runder Rücken
  M.ruck(X*.4,Y*.5);M.kette([[36,22,11],[38,8,12.4]],r,t);M.ruck(X*.8,Y);M.kette([[38,8,12.4],[45,-13,19]],r,t,0);
  M.kette([[56,-16,10.6],[53,-2,9],[46,12,6],[42,20,4]],be,null,0);
  for(const[a,b,c,d]of[[44,12,49,13],[42,16,46,17]])M.ln(a,b,c,d,be[2]);
  // zugewandtes Bein
  M.ruck();M.kette([[34,24,12.4],[46+ge,37,9]],r,t);M.kette([[46+ge,37,7.6],[34+ge*1.6,49,5]],r,t);M.kette([[34+ge*1.6,49,5],[40+ge*1.6,57,5]],r,t);M.k(43+ge*1.6,58,8,3.6,r,t);for(const a of[44,48,52])M.g(a+ge*1.6,59.4,a+4+ge*1.6,61,1.7,.6,kr);zotte([[33+ge*1.6,48,3],[25+ge*1.6,43,.6]],m2);
  for(const a of[0,3])M.ln(35+ge*1.4,49+a,40+ge*1.4,47+a,le[4],1.6);
  // grünes Tuch des Kreises über der Hüfte, zerrissen
  M.ruck(X*.4,Y*.5);M.v([[23,15],[48,16],[53,26],[53,40],[49,33],[46,46+w],[41,34],[36,44],[33,33],[26,42],[25,31],[17,36-w],[20,23]],gr,(x,y)=>(x+(y>>2))%6===0?-.16:0);M.kette([[23,17,1.8],[36,20,2],[49,17,1.8]],wu,GB_RINDE);M.k(38,20,3.2,3.2,wu);M.k(38,20,1.5,1.5,si,null,0);for(const[a,b]of[[27,24],[34,28],[44,26]])M.ln(a,b,a+1,b+8,gr[1]);
  // Mähne: silberne Büschel vom Scheitel bis zum Kreuz
  M.ruck(X,Y);
  for(const[a,b,c,d,n]of[[50,-42,27,-52,6.4],[42,-37,16,-39,7.4],[36,-29,8,-25,8],[31,-19,6,-9,8],[28,-9,8,5,7.4],[29,1,13,17,6]])M.kette([[a+5,b+3,n],[a*.6+c*.4,b*.72+d*.28-1,n*.86],[a*.22+c*.78,b*.3+d*.7,n*.5],[c-w,d+w,.6]],n>7.6?m2:mä,t,1);
  for(const[a,b,c,d]of[[46,-40,31,-44],[38,-32,20,-30],[33,-22,15,-14],[30,-10,17,3]])M.kette([[a,b,3],[(a+c)/2,(b+d)/2-1,2.4],[c-w,d+w,.5]],be,null,0);
  // Kopf
  const kx=st?3:0,ky=st?4:ca?-2:0;M.ruck(X+kx,Y+ky);
  M.v([[62,-46],[71,-45],[72,-63]],f);
  M.kette([[50,-26,13],[58,-36,10.6]],r,t,0);
  for(const l of[[[50,-34,7],[46,-20,6],[43,-6,.8]],[[56,-28,7],[55,-14,5.6],[54,0,.8]],[[63,-28,5],[64,-17,4],[63,-7,.6]]])zotte(l,mä);
  M.k(63,-38,10.4,9.6,r,t);
  if(ca){// heult den Mond an
    M.v([[66,-36],[78,-47],[84,-58],[72,-52]],'#5a1426');M.kette([[66,-32,5],[76,-38,3.4],[83,-45,1.8]],r,t);M.g(72,-41,80,-48,1.8,1,'#e07088');M.kette([[66,-44,7],[74,-54,4.8],[80,-63,3]],r,t);M.k(81,-65,2.6,2.2,'#0c0a18',null,0);for(const[a,b]of[[77,-51],[80,-56],[76,-41],[80,-45]])M.p(a,b,'#fffaf0',2,3)}
  else{const mu=st?6:1.4;M.v([[68,-33],[88,-33],[86,-29+mu],[70,-29+mu]],'#5a1426');if(st)M.g(72,-28+mu*.6,84,-27+mu*.6,2,1.2,'#e07088');
    M.kette([[64,-31,5],[75,-28+mu,3.6],[85,-28.6+mu,2]],r,t);M.kette([[64,-39,7],[76,-37.4,5.4],[87,-36,3.6]],r,t);M.kette([[68,-42,2],[84,-39.4,1.4]],be,null,0);
    for(const a of[74,79,85])M.v([[a-1.6,-33],[a+1.6,-33],[a+.4,-28]],'#fffaf0');for(const a of[77,82])M.v([[a-1.3,-28+mu],[a+1.3,-28+mu],[a,-32.4+mu]],'#fffaf0');
    M.k(90,-38,2.8,2.4,'#0c0a18',null,0);M.p(89,-40,'#8a90b8',2,1);for(const a of[79,82])M.ln(a,-41,a+2,-38.6,r[1])}
  // Auge, Braue, zwei Narben
  if(zu)M.ln(66,-42,72,-40.6,'#0c0a18',1.6);else{M.k(69,-42,3.8,2.7,'#0c0a18',null,0);M.k(69.4,-42,2.7,1.8,au,null,0);M.p(70,-43,'#2a0c04',1,3);M.p(68,-43,'#ffffff')}
  M.v([[61,-48],[75,-43.6],[74,-41.8],[62,-45]],mä);M.ln(64,-50,68,-45,'#f0c8c8');M.ln(70,-39,73,-34,'#f0c8c8');
  // Ohr mit Kerbe
  M.v([[52,-44],[62,-47],[53,-68],[51,-60],[53,-57]],r,t);M.v([[55,-47],[60,-48],[54.6,-61]],'#8a5a70');
  zotte([[56,-42,3.6],[51,-49,2.4],[49,-56,.6]],mä);
  // Wurzelkranz um den Hals, mit Blättern und einem Mondstein
  M.ruck(X,Y);M.kette([[41,-23,2],[47,-13,2.2],[57,-8,2.2],[67,-12,2],[71,-21,1.6]],wu,GB_RINDE);M.kette([[43,-19,1.2],[52,-12,1.3],[62,-11,1.2],[69,-17,1]],gbRamp('#b08850','#2a180e','#ffe0a8'));
  for(const[a,b,d]of[[44,-16,-1],[50,-9,-1],[64,-8,1],[69,-14,1]]){M.v([[a,b],[a+d*5,b+1],[a+d*3,b+6]],gr);M.ln(a,b,a+d*3,b+4,gr[5])}
  M.k(57,-6,3.6,3.8,gbMix(bl,'#0a0c24',.4),null,0);M.k(57,-6,2.6,2.8,'#c8e0ff',null,0);M.p(56,-8,'#ffffff',2,2);
  // Sein Zeichen im hellen Brustfell: eine Pfote
  for(const[a,b,c,d]of[[51,6,3.2,2.6],[46.4,2,1.4,1.9],[49.6,-1,1.4,2],[53.4,-.8,1.4,2],[56,2.6,1.3,1.8]]){if(ca||st)M.k(a,b,c+1,d+1,bl,null,0);M.k(a,b,c,d,'#26356c',null,0)}
  // zugewandter Arm
  if(st){M.kette([[36,-14,12],[54,0,8.6],[74,6,7]],nah,t);zotte([[50,2,4],[43,14,.8]],m2);pranke(80,7,.1,nah,1.2)}
  else if(ca){M.kette([[34,-14,12],[20,-2,8.4],[12,-20,7]],nah,t);zotte([[20,1,4],[12,9,.8]],m2);pranke(11,-26,-1.7,nah,1.15)}
  else{M.kette([[35,-14,12],[29,8,8.6],[42,20,7]],nah,t);zotte([[27,8,4.4],[17,15,.8]],m2);pranke(47,24,.6,nah,1.15)}
  // Armschiene aus Leder und blasse Mondzeichen auf der Schulter
  const[ax,ay,bx,by]=st?[60,1.6,69,4.4]:ca?[17,-7,13.6,-15]:[31.5,10,38.5,16.6];const n=Math.hypot(bx-ax,by-ay),u=(bx-ax)/n,v=(by-ay)/n;M.v([[ax+v*8.6,ay-u*8.6],[bx+v*7.8,by-u*7.8],[bx-v*7.8,by+u*7.8],[ax-v*8.6,ay+u*8.6]],le);for(const k of[.1,.5,.9]){const a=ax+(bx-ax)*k,b=ay+(by-ay)*k;M.ln(a+v*7,b-u*7,a-v*7,b+u*7,gr[4])}
  for(const[a,b,c,d]of[[27,-19,35,-23],[27,-14,38,-18],[29,-9,38,-12]])M.ln(a,b,c,d,ca||st?'#ffffff':'#a8ccff',1.4);
  // Mondlicht um ihn herum
  M.ruck();for(const[a,b,c]of[[-24,-20,1.6],[4,-52,1.3],[104,20,1.5],[110,-34,1.2],[-10,48,1.3],[80,-74,1.2]]){M.k(a,b-(sw?2:0),c+1,c+1,'#3a4a90',null,0);M.k(a,b-(sw?2:0),c,c,'#d8e8ff',null,0)}
  return M.aus(L)};

Object.assign(LK,Object.fromEntries(['vharn','odrun','aelis','linnar','marun','ilvar','vesper','ysmera','rhovan'].map(k=>[k,{mon:k,dog:1,body:'#888888',dark:'#444444'}])),{ilvarkette:{mon:'ilvar',dog:1,body:'#888888',dark:'#444444',kette:1}});
