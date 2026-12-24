// Sunseal · Die sieben Wächter (Bestia): Entwurf der Kampfbilder
// Teil der Spieldatei, noch nicht in index.html eingetragen. Gehört nach kopfgeldgegner.js und vor start.js.
// Gemalt mit dem Pinsel aus gegnerbilder.js, aber auf einem größeren Raster. Mitte ist x=40, der Boden y=60; alle schauen nach rechts.
// Jeder Wächter trägt sein Namenszeichen in Gold auf dem Leib. Der Orden hat es in den Hain-Steinen weggemeißelt, an ihnen selbst nicht.

const wbMal=()=>gbMal(1,170,124,60,84);
// Namenszeichen als Striche in einem Feld von 8 x 12 Punkten: kleine Bilder, bewusst keine echten Runen
// (Odal-, Sig- und Lebensrune sind als rechtsextreme Zeichen belastet und sollen hier nicht vorkommen)
const WB_RUNE={
  vharn:[[4,0,8,7],[8,7,6,11],[6,11,2,11],[2,11,0,7],[0,7,4,0],[4,6,4,9]],// Flamme
  odrun:[[1,3,1,11],[7,3,7,11],[0,2,8,2],[4,7,4,8]],// Steintor
  aelis:[[0,3,1,10],[1,10,7,10],[7,10,8,3],[8,3,6,6],[6,6,4,1],[4,1,2,6],[2,6,0,3]],// Krone
  linnar:[[4,0,8,4],[8,4,4,9],[4,9,0,4],[0,4,4,0],[4,4,4,12]],// Blatt
  marun:[[0,3,2,1],[2,1,4,3],[4,3,6,1],[6,1,8,3],[0,8,2,6],[2,6,4,8],[4,8,6,6],[6,6,8,8]],// Wellen
  ilvar:[[4,3,7,6],[7,6,4,9],[4,9,1,6],[1,6,4,3],[4,0,4,0],[4,12,4,12],[-2,6,-2,6],[10,6,10,6]],// Sonne
  vesper:[[5,0,2,2],[2,2,1,6],[1,6,2,9],[2,9,5,11],[5,11,8,10],[8,10,5,8],[5,8,4,5],[4,5,5,0]]};// Sichelmond
function wbRune(M,id,x,y,hell,c='#ffd860'){const r=WB_RUNE[id],d=gbMix(c,'#1c0a08',.78);x-=2;y-=1;
  for(const[a,b,e,f]of r)M.ln(x+a-1,y+b-1,x+e-1,y+f-1,d,3);for(const[a,b,e,f]of r)M.ln(x+a,y+b,x+e,y+f,hell?'#fffbe0':c)}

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
  wbRune(M,'vharn',30,37,ca||st);
  return M.aus(L)};

/* ---------- Odrun, der Steinwächter: Schutz ---------- */
GB_BILD.odrun=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#7c8474','#151a24','#f4f0c8'),f=gbRamp('#525c58','#0e121c','#c0c8b0'),mo=gbRamp('#5a9040','#122818','#d0f088'),ho=gbRamp('#6e4e34','#180e14','#d8a870'),gl='#ffd860',t=GB_STEIN,Y=hu?3:q,X=hu?-3:st?4:0,ar=ca?-20:st?-8:0;
  // hinterer Arm, hinteres Bein
  M.ruck(X,Y);M.v([[62,4],[76,4],[84,14],[80,28],[66,28]],f,t);M.v([[70,26+ar],[86,24+ar],[94,34+ar],[92,50+ar],[78,55+ar],[68,44+ar]],f,t);M.ln(80,53+ar,80,46+ar,f[0]);M.ln(87,51+ar,87,44+ar,f[0]);
  M.ruck();M.v([[46,38],[62,37],[66,48],[70,60],[44,60],[44,48]],f,t);M.ln(46,49,66,49,f[0]);
  M.v([[14,38],[32,38],[36,49],[38,60],[8,60],[12,48]],r,t);M.ln(12,49,35,49,r[0]);for(const x of[14,21,28])M.ln(x,57,x,60,r[0]);
  // Hain-Steine auf dem Rücken
  M.ruck(X,Y);for(const[a,b,h,w]of[[8,0,26,6],[22,-8,30,7],[62,-4,22,6]]){M.v([[a-w,b+10],[a-w+1,b-h+13],[a,b-h+7],[a+w-1,b-h+12],[a+w,b+10]],f,t);M.ln(a-1,b-h+16,a-1,b-h+22,gl);M.ln(a-1,b-h+18,a+2,b-h+20,gl)}
  // Rumpf
  M.v([[20,32],[58,32],[56,43],[38,47],[20,43]],f,t);
  M.v([[6,4],[24,-7],[52,-8],[68,2],[70,18],[60,34],[20,36],[6,22]],r,t);
  for(const[a,b,c,d]of[[24,-7,20,8],[20,8,26,18],[54,-7,56,6],[56,6,68,10],[8,20,22,24],[22,24,24,35],[58,32,54,22],[54,22,66,18]])M.ln(a,b,c,d,r[0]);
  M.ln(9,5,22,-4,r[6]);M.ln(23,25,30,30,r[5]);
  // Kern mit Rune
  M.v([[31,5],[48,5],[53,15],[46,27],[33,27],[27,15]],r[0]);M.v([[33,7],[46,7],[50,15],[45,25],[34,25],[30,15]],gbMix(gl,'#1c1408',.74),null,0);
  for(const[a,b,c,d]of[[29,12,20,8],[52,12,59,6],[34,27,30,33],[46,27,50,33]])M.ln(a,b,c,d,ca||st?gl:gbMix(gl,'#2a1a10',.4));
  wbRune(M,'odrun',37,11,ca||st);
  // Kopf
  M.ruck(X+(st?3:0),Y+(ca?-3:0)+(hu?2:0));M.v([[38,-24],[52,-27],[62,-20],[63,-8],[57,1],[42,1],[35,-10]],r,t);M.v([[36,-17],[65,-18],[65,-12],[38,-11]],r,t);
  M.v([[44,-10],[61,-11],[60,-5],[46,-5]],'#0c1018');if(zu){M.ln(48,-8,52,-8,gl);M.ln(56,-8,59,-8,gl)}else for(const a of[49.5,57.5]){M.k(a,-8,2.6,1.8,'#a86a18',null,0);M.k(a,-8,1.8,1.2,gl,null,0);M.p(a,-8,'#ffffff')}
  M.ln(48,-2,58,-2,r[0]);M.ln(50,1,48,8,mo[2],2);M.ln(55,1,54,10,mo[3],2);M.ln(45,0,43,6,mo[1],2);
  M.k(48,-25,10,3.4,mo,GB_FELL);M.g(40,-24,37,-16,2,1,mo);
  M.ruck(X,Y);
  // Bäumchen auf der Schulter
  M.kette([[13,2,2.4],[11,-10,1.8],[14,-22,1.4]],ho);M.g(12,-12,3,-20,1.2,.7,ho);for(const[a,b,n]of[[14,-28,9],[4,-24,7],[22,-23,6],[10,-35,6]])M.k(a,b,n,n*.78,mo,(x,y)=>gbZ(x>>1,y>>1)>.7?-.22:gbZ(x>>1,y>>1)<.14?.16:0);
  for(const[a,b]of[[10,-32],[20,-26],[2,-26],[15,-22]])M.p(a,b,'#fff0f4',2,2);
  M.k(14,3,11,4,mo,GB_FELL);M.g(6,4,4,14,1.8,.8,mo);M.g(20,4,21,11,1.6,.8,mo);M.k(62,2,8,3,mo,GB_FELL);M.g(67,3,68,11,1.6,.8,mo);
  // vorderer Arm
  const a0=st?14:0;M.v([[-2,6],[14,5],[20,16],[14,29],[0,28],[-6,17]],r,t);M.v([[-4+a0,27+ar],[14+a0,26+ar],[22+a0,38+ar],[19+a0,53+ar],[2+a0,58+ar],[-9+a0,46+ar],[-9+a0,35+ar]],r,t);
  for(const x of[2,9,15])M.ln(x+a0,56+ar-(x>12?2:0),x+a0,47+ar,r[0]);M.ln(-6+a0,40+ar,18+a0,38+ar,r[1]);M.k(0+a0,28+ar,8,2.6,mo,GB_FELL);M.ln(5+a0,33+ar,5+a0,38+ar,gl);M.ln(5+a0,35+ar,9+a0,33+ar,gl);
  M.ruck();for(const[a,b]of[[4,58],[42,59],[74,59]]){M.k(a,b+1,4,1.8,mo,null,0);M.p(a+1,b-2,'#ffe07a',2,2)}
  return M.aus(L)};

/* ---------- Aelis, die Sturmkönigin: Blitz ---------- */
GB_BILD.aelis=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,hu,zu,q}=gbLage(o,pose,sw),fl=ca?-10:st?6:q*3,Y=(hu?3:q*2)-6,X=st?8:hu?-4:0,fe=gbRamp('#3c4f98','#0a0c28','#c8f0ff'),f2=gbRamp('#26316a','#070820','#88b0e8'),we=gbRamp('#a8bce8','#26305e','#ffffff'),kl=gbRamp('#2e3a86','#0a0a26','#a8d0ff'),ha=gbRamp('#ccd4f4','#3a3c74','#ffffff'),hau=gbRamp('#f0d4c8','#6a3c50','#fff8ec'),go=gbRamp('#e8b440','#4a2010','#fff8c0'),bz='#fff6a0',
    blitz=(l,w=1)=>{for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],'#6ac8ff',w+1);for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],bz,w)};
  // Flügel aus langen Federn: Reihe für Reihe
  const flg=(sx,sy,d,a,b)=>{for(let i=9;i>=0;i--){const w=(-1.95+i*.235),n=54-i*3.1,ex=sx+d*Math.cos(w+1.1)*n*.95,ey=sy+Math.sin(w)*n*.92+fl*(1-i*.08);M.g(sx+d*(6-i*.3),sy-8+i*2,ex,ey,4.2,1.6,i%2?a:b);M.k(ex,ey,1.6,1.8,we,null,0)}
    for(let i=6;i>=0;i--){const w=(-1.8+i*.3),n=30-i*2;M.g(sx+d*3,sy-5+i*2,sx+d*Math.cos(w+1.1)*n,sy+Math.sin(w)*n+fl*.6,3.8,2,a)}
    for(let i=4;i>=0;i--){const w=(-1.7+i*.36),n=17;M.g(sx+d,sy-3+i*2,sx+d*Math.cos(w+1.1)*n,sy+Math.sin(w)*n+fl*.3,3.4,2.2,we)}};
  M.ruck(X*.6,Y);flg(50,14,1,f2,f2);flg(32,14,-1,fe,f2);
  // Schweiffedern
  for(const[a,b]of[[8,52],[14,58],[22,61]])M.g(33,34,a,b+q,4,1.6,fe);for(const[a,b]of[[8,52],[14,58],[22,61]])M.k(a,b+q,1.7,1.7,we);
  // Vogelbeine
  M.ruck(X*.7,Y*.7);for(const[a,c,ra]of[[46,50,f2],[38,38,fe]]){M.kette([[a,38,5.4],[c-1,47,3]],ra,GB_FELL);M.kette([[c-1,48,1.6],[c+1,57,1.4]],go);for(const[d,e]of[[7,60],[3,62],[-4,60]])M.g(c+1,57,c+1+d,e,1.3,.6,go)}
  // Gewand und Leib
  M.ruck(X,Y);M.v([[35,18],[48,18],[51,30],[55,42],[47,40],[43,46],[38,40],[30,43],[33,30]],kl);for(const[a,b,c,d]of[[37,26,34,40],[42,26,42,43],[47,26,51,39]])M.ln(a,b,c,d,kl[1]);
  M.v([[34,4],[49,4],[50,14],[47,21],[36,21],[33,13]],go);M.ln(41.5,5,41.5,20,go[1]);M.v([[35,19],[48,19],[48,23],[35,23]],go);
  wbRune(M,'aelis',39,8,ca||st,'#fff0a0');
  // Hals, Kopf, Haar
  M.g(42,3,43,-2,2.8,2.6,hau);const wh=sw?2:0;for(const[a,b,c,d]of[[35,-10,17-wh,-14],[34,-6,14-wh,-5],[35,-2,17-wh,5],[36,1,22-wh,13]])M.kette([[38,-9,4],[a-5,b,3.4],[c,d,.7]],ha);
  M.k(41,-10,7.6,8,ha);M.k(44.4,-8,5.8,6.4,hau,null,0);M.v([[37,-15],[45,-18],[51,-12],[46,-12],[42,-9],[40,-3],[37,-4]],ha);
  if(zu)M.ln(46,-8,49,-8,'#3a2050');else{M.p(45,-9,'#2a1c50',4,1);M.p(46,-8,'#38c8ff',3,2);M.p(48,-8,'#ffffff',1,1)}M.p(47,-4,st||ca?'#6a1c38':'#b86a78',2,1);M.p(50,-6,hau[2]);
  // Krone aus Blitzen
  M.v([[36,-15],[50,-17],[50,-14],[37,-12]],go);for(const[a,b,n]of[[37,-15,9],[41,-16,14],[45,-17,17],[49,-17,11]])blitz([[a,b],[a-2,b-n*.45],[a+1,b-n*.5],[a-1,b-n-(fr?1:0)]]);M.k(44,-15,1.4,1.4,'#7af0ff',null,0);
  // Arme: Schultern in Gold, der Blitz als Zepter
  if(st){M.kette([[36,7,3],[44,12,2.4],[58,10,2]],hau);blitz([[52,14],[66,9],[63,6],[92,4]],2)}
  else if(ca){M.kette([[36,7,3],[28,-4,2.4],[25,-18,2]],hau);M.kette([[49,7,3],[58,-4,2.4],[62,-18,2]],hau);blitz([[62,-20],[58,-32],[64,-34],[59,-52]],2);blitz([[25,-20],[29,-31],[23,-33],[27,-48]],2)}
  else{M.kette([[36,7,3],[33,17,2.4],[41,23,2]],hau);M.kette([[49,7,3],[57,15,2.4],[64,11,2]],hau);blitz([[60,40],[66,24],[62,21],[70,2],[65,-1],[72,-20]],2);M.k(64,11,2.2,2.2,hau)}
  M.k(35,6,4,3.2,go);M.k(49.4,6,3.6,3,go);
  M.ruck();M.k(41,60,26,2.4,'#5a6a9a',null,0);M.k(41,59.6,18,1.6,'#a8bce8',null,0);for(const[a,b]of[[6,30],[82,-2],[74,48]])if(fr!==(a&2?1:0))blitz([[a,b],[a+3,b+5],[a,b+6],[a+4,b+13]]);
  return M.aus(L)};

/* ---------- Linnar, der Weiße Hirsch: Heilung. Dieselbe Zeichnung wie bei der Kopfgeldjagd, jetzt erwacht ---------- */
GB_BILD.linnar=function(o,L,pose,fr,sw){
  const M=wbMal(),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),X=st?5:hu?-3:0,ko=st?12:ca?-3:hu?3:q,gd=gbRamp('#e8c060','#5a3010','#fffbe0'),mo=gbRamp('#6aa04a','#14301c','#d8ff9a'),
    bl=(x,y,c,n=2)=>{for(const[a,b]of[[0,-1],[1,-.3],[.6,.8],[-.6,.8],[-1,-.3]])M.k(x+a*n,y+b*n,n*.72,n*.72,c,null,0);M.k(x,y,n*.5,n*.5,'#ffe07a',null,0)};
  // Lichtkranz hinter dem Geweih
  M.ruck(X,ko);for(let i=0;i<28;i++){const w=i/28*6.283,n=i%2?30:27;M.ln(56+Math.cos(w)*n,-3+Math.sin(w)*n,56+Math.cos(w)*(n+(i%2?5:2)),-3+Math.sin(w)*(n+(i%2?5:2)),i%2?'#e8f8a8':'#a8d878')}
  M.ruck();M.aus(L);GB_BILD.kghirsch(o,L,pose,fr,sw);
  const N=wbMal();const M2=N;M2.ruck(X,ko);const rosa='#ffb8d0',weis='#fffaf0';
  const b2=(x,y,c,n=2)=>{for(const[a,b]of[[0,-1],[1,-.3],[.6,.8],[-.6,.8],[-1,-.3]])M2.k(x+a*n,y+b*n,n*.76,n*.76,c,null,0);M2.k(x,y,n*.5,n*.5,'#ffd040',null,0)};
  for(const[a,b,c]of[[47,-7,weis],[52,5,rosa],[66,-7,rosa],[61,4,weis]])b2(a,b,c,1.8);
  // goldene Ranken an Hals und Flanke, Rune auf der Brust
  M2.ruck(X,ko*.5);for(let i=0;i<8;i++){const a=44+i*2.2,b=35+Math.sin(i*.55)*4-i*1.2;M2.k(a,b,1.8,1.4,mo,null,0);if(i%3===1)b2(a,b-.6,i%2?rosa:weis,1.8)}
  M2.ruck(X*.4,q*.5);M2.kette([[22,31,.7],[28,34,.7],[34,31,.7],[40,34,.7]],'#e8c060',null,0);for(const[a,b]of[[28,36],[34,29],[24,30]])M2.k(a,b,1.3,1,'#a8d868',null,0);
  wbRune(M2,'linnar',28,35,ca||st);
  M2.ruck();for(const[a,b,c]of[[8,57,rosa],[24,59,weis],[41,58,rosa],[56,59,weis],[76,57,rosa],[84,59,weis]]){M2.ln(a,60,a,b,mo[2]);b2(a,b-1,c,1.9)}
  for(const[a,b]of[[6,22],[14,6],[84,26],[90,8],[74,40],[30,12]])M2.k(a+(sw?1:0),b-(sw?2:0),1.3,1.3,'#d8ff9a',null,0);
  return M2.aus(L)};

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
  M.ruck(X*.35,Y*.35);wbRune(M,'marun',29,20,ca||st);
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
  }else{M.ruck(X*.4,q*.5);wbRune(M,'ilvar',20,30,ca||st,'#fffbe0');M.ruck();for(const[a,b]of[[2,14],[22,4],[96,30],[90,46],[30,-14]])M.k(a,b-(sw?2:0),1.4,1.4,'#fff0a0',null,0)}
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
  wbRune(M,'vesper',40,22,ca||st);
  // Beine
  for(const d of[-1,1]){M.kette([[42+d*4,14,1.3],[42+d*12,20,1],[42+d*10,28,.6]],sa);M.kette([[42+d*4,18,1.3],[42+d*13,28,1],[42+d*9,37,.6]],sa)}
  // Kopf und Fühler
  M.k(43,-7,6.6,6,sa);if(zu){M.ln(38,-7,41,-7,'#0a0618');M.ln(46,-7,49,-7,'#0a0618')}else for(const a of[39.4,47.4]){M.k(a,-7.4,3.2,3.4,'#0a0618',null,0);M.k(a,-7.4,2.3,2.5,'#fff0b0',null,0);M.p(a,-8.4,'#ffffff',1,1)}
  for(const d of[-1,1]){const l=[[43+d*2,-12],[43+d*7,-20],[43+d*14,-25],[43+d*21,-25+q]];for(let i=0;i<3;i++)M.g(...l[i],...l[i+1],1.1,.8,pe);for(let i=1;i<9;i++){const u=i/9*3,j=Math.min(2,Math.floor(u)),v=u-j,x=l[j][0]+(l[j+1][0]-l[j][0])*v,y=l[j][1]+(l[j+1][1]-l[j][1])*v;M.ln(x,y,x+d*1,y+4,pe[4]);M.ln(x,y,x-d*1,y-4,pe[4])}}
  // Mondstaub: die Seelen, die er heimträgt
  M.ruck();for(const[a,b,n]of[[-18,40,1.8],[-6,52,1.4],[96,34,1.8],[88,50,1.4],[62,56,1.2],[20,54,1.3],[104,8,1.3],[-26,10,1.4]]){M.k(a,b-(sw?2:0),n+1.2,n+1.2,'#6a58b0',null,0);M.k(a,b-(sw?2:0),n,n,'#f0e8ff',null,0)}
  return M.aus(L)};

Object.assign(LK,Object.fromEntries(['vharn','odrun','aelis','linnar','marun','ilvar','vesper'].map(k=>[k,{mon:k,dog:1,body:'#888888',dark:'#444444'}])),{ilvarkette:{mon:'ilvar',dog:1,body:'#888888',dark:'#444444',kette:1}});
