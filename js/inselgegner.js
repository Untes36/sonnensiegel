// Sunseal · Gegner der Inseln: Bilder, Werte, Fähigkeiten, die beiden Bosse und die Vorsängerin
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach inselbild.js, vor inseln.js).
/* klabauter     Kobold vom Schiff, stiehlt Gold · wrackkrebs  trägt ein halbes Ruderboot, erst muss das Boot zerbrechen
   galionsgeist  Galionsfigur, singt und schützt andere · nebelqualle  schwebt, lähmt, schwach gegen Blitz
   tangritter    nur mit Siegel: ein Ungeheuer aus Tang. In Wahrheit jemand aus Ilsabes Mannschaft
   innebel       Boss Ilsabe · inharms  Boss Harms mit zwei Matrosen · invorsaenger  der schwere Zusatzkampf */

Object.assign(LK,{
  klabauter:{mon:'klabauter',dog:1,body:'#7a9a6a',dark:'#24382c'},
  wrackkrebs:{mon:'wrackkrebs',dog:1,body:'#c8603c',dark:'#4a1a24'},
  wrackkrebs2:{mon:'wrackkrebs',dog:1,body:'#c8603c',dark:'#4a1a24',nackt:1},
  galionsgeist:{mon:'galionsgeist',dog:1,body:'#a8764a',dark:'#2c2438'},
  nebelqualle:{mon:'nebelqualle',dog:1,body:'#a8c0e8',dark:'#3a4a88'},
  tangritter:{mon:'tangritter',dog:1,body:'#3c5a40',dark:'#101c1c',eigen:1,wahr:['inboie']},
  innebel:{mon:'innebel',dog:1,body:'#3a5a58',dark:'#0c1820',eigen:1,wahr:['inilsabe']},
  invorsaenger:{mon:'sirene',dog:1,art:'mond',alt:1,body:'#3a6a74',dark:'#0c2430',hair:'#c8d4d8',haut:'#c8dcd8',kleid:'#2c4a5a',flosse:'#e0c070',iris:'#ffd870'}
});

/* ---------- Bilder ---------- */
const IN_TA=()=>[gbRamp('#3c5a34','#0c1614','#b8d080'),gbRamp('#54702e','#141c10','#dce890'),gbRamp('#2c4a40','#081014','#90c0a0')];
// Klabauter: knorriger Kobold auf einem Fass, Südwester, roter Tangbart, Holzhammer
GB_BILD.klabauter=function(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),ha=gbRamp('#8aa870','#1c2c28','#f0ffc0'),hu_=gbRamp('#e0a830','#5a2c14','#fff4a8'),ba=gbRamp('#b8442c','#3a0c18','#ffb078'),he=gbRamp('#e8e0d0','#5a4a5a','#ffffff'),ho=gbRamp('#8a5a34','#2a1418','#f0c088'),hs=gbRamp('#34507a','#0c1430','#a0c8f0'),X=st?6:hu?-4:0,Y=(hu?2:ca?-4:0)+q,wh=sw?1.4:0;
  M.k(38,59.6,17,2.4,'#181024',null,0);
  // das Fass, auf dem er tanzt
  M.v([[25,46],[51,46],[53,53],[51,60],[25,60],[23,53]],ho,(x,y)=>x%5===0?-.2:0);M.k(38,46,13,2.6,ho);for(const b of[49,57])M.g(24,b,52,b,1,1,gbRamp('#7a7a8a'),null,0);M.k(38,46,9,1.5,'#3a2018',null,0);
  M.ruck(X*.5,Y);
  // Beine, eines hüpft
  M.kette([[34,34,3.4],[31,40,3],[32,45-Y,2.6]],hs);M.kette([[42,34,3.4],[47,38-(st?4:0),3],[45,44-Y-(ca?6:0),2.6]],hs);for(const[a,b]of[[33,45-Y],[47,44-Y-(ca?6:0)]])M.k(a+1.4,b,4,2,gbRamp('#3a2a2c','#0c080c'));
  M.ruck(X,Y);
  // hinterer Arm mit einer Handvoll Münzen
  M.kette([[33,24,2.6],[25,22,2.3],[ca?21:20,ca?13:27,2]],ha);{const x=ca?20:19,y=ca?10:28;M.k(x,y,2.6,2.4,ha);for(const[a,b]of[[-2,-3],[1,-4],[2,-2]])M.k(x+a,y+b-(fr?1:0),1.4,1.2,'#ffd850',null,0);M.p(x-1,y-4,'#ffffff')}
  // Ringelhemd über dem Kugelbauch
  M.k(38,28,9.6,9,he,(x,y)=>y%5<2?-.45:0);M.g(30,35,46,35,1.7,1.7,gbRamp('#4a3028'));M.k(38,35,2,1.8,'#e0b850',null,0);
  // Kopf: breite Ohren, lange Nase, Grinsen
  M.ruck(X+(st?2:hu?-2:0),Y);M.v([[32,13],[20,5-wh],[23,14],[31,18]],ha);M.v([[33,13.6],[24,8.4-wh*.6],[26,13.6]],'#c87a70',null,0);
  M.k(40,14,9,8.4,ha,GB_HAUT);M.v([[46,12],[58,2-wh],[56,13],[48,18]],ha);M.v([[48,13],[55,6-wh],[53,12.4]],'#c87a70',null,0);
  for(const l of[[[34,18,2.6],[31,25,2.4],[33,31,1]],[[38,20,3.2],[37,28,3],[39,36,.8]],[[43,20,3],[44,28,2.6],[47+wh,34,.8]],[[47,18,2.2],[50,24,1.8],[53+wh,27,.6]]])M.kette(l,ba,(x,y)=>(x+(y>>1))%3===0?-.18:0);
  if(st||ca||hu){M.v([[36,17],[49,16],[47,21],[38,21.6]],'#2a0c14',null,0);for(const a of[38,41,44,47])M.p(a,17,'#fff4d0',1,2)}else{M.ln(36,18,42,20,'#2a0c14');M.ln(42,20,49,16.6,'#2a0c14');M.p(39,19,'#fff4d0',1,2);M.p(45,18,'#fff4d0',1,2)}
  M.kette([[43,13,2.4],[49,14.6,2.3],[52,16.4,1.8]],ha);
  if(zu){M.ln(36,11.6,39.6,12.4,'#1a1420',1.3);M.ln(45,12,48,11,'#1a1420',1.3)}else for(const[a,w]of[[38,2.5],[46.4,2.1]]){M.k(a,11.4,w,w,'#fffbe0',null,0);M.k(a+.8,11.6,1.1,1.3,'#d84020',null,0);M.p(a+1,11,'#1a0c14')}
  M.ln(35,8.4,40,9.6,ba[1],1.4);M.ln(44.6,9.4,49,7.8,ba[1],1.4);
  // Südwester
  M.v([[26,9],[31,6],[50,5],[58,8.6],[50,9],[32,10.4]],hu_);M.v([[31,7],[33,-1],[40,-4],[47,-1],[49,6.4]],hu_);M.ln(35,0,34,6,hu_[5]);M.g(31.6,6.4,49,5.6,.9,.9,gbRamp('#8a4a20'));M.v([[26,9],[22,14],[30,10]],hu_);
  // vorderer Arm mit dem Hammer
  M.ruck(X,Y);const H_=st?[60,28,.25]:ca?[54,8,-1.9]:[55,28+wh*.5,-.9],P=(l,n)=>[H_[0]+Math.cos(H_[2])*l-Math.sin(H_[2])*n,H_[1]+Math.sin(H_[2])*l+Math.cos(H_[2])*n];
  M.g(...P(-5,0),...P(13,0),1.2,1.2,ho);M.v([P(10,-7),P(18,-7),P(18,7),P(10,7)],ho,GB_RINDE);for(const n of[-5,5])M.ln(...P(10,n),...P(18,n),'#9a98a8',1.4);
  M.kette([[45,25,2.8],[52,(28+H_[1])/2,2.4],[H_[0],H_[1],2.2]],ha);M.k(H_[0],H_[1],2.9,2.7,ha);
  M.ruck();for(const[a,b]of[[66,46],[12,38],[70,14]])M.k(a,b-(fr?2:0),1.2,1.2,'#a8e0ff',null,0);
  return M.aus(L)};
// Wrackkrebs: Einsiedlerkrebs unter einem halben Ruderboot. o.nackt: Das Boot ist zerbrochen, darunter ist er weich
GB_BILD.wrackkrebs=function(o,L,pose,fr,sw){
  const M=gbMal(1,124,96,30,58),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#cc5c3a','#380c20','#ffd8a0'),r2=gbRamp('#96382e','#24081a','#f09a70'),w=gbRamp('#e8a898','#6a2c40','#fff4e8'),ho=gbRamp('#84583a','#20101a','#ecc08c'),hd=gbRamp('#523424','#120a10','#a87a54'),bl=gbRamp('#3a68a0','#101c40','#a8d4ff'),X=st?6:hu?-4:0,Y=hu?2:ca?-1:q,ff=fr?1.6:0,nk=o.nackt;
  const pa=(x,y)=>gbZ(x>>1,y>>1)>.84?-.16:gbZ(x>>2,y>>1)<.14?.12:0;
  M.k(36,59.6,31,2.6,'#141222',null,0);
  M.ruck(X*.4,0);for(const[a,b,s]of[[20,2,-1],[27,12,-.6],[46,58,.6],[52,68,1]])M.kette([[a,46+Y,2.6],[(a+b)/2+s*2,36+ff*s,2.3],[b,58.6,.8]],r2);
  M.ruck(X*.6,Y);
  if(nk){// weicher, eingerollter Hinterleib, darum ein paar Planken
    M.kette([[38,42,10],[26,36,9.4],[17,27,7.6],[17,16,5.4],[24,10,3.6],[29,13,2]],w,(x,y)=>(x+y*2)%7===0?-.14:0);for(const[a,b]of[[27,29],[19,21],[18,12]])M.k(a,b,2.6,1.8,w[6],null,0);
    for(const[a,b,c,d]of[[2,56,16,50],[8,60,24,57],[60,60,74,55]]){M.g(a,b,c,d,2.2,1.8,ho,GB_RINDE)}M.v([[-6,60],[-2,48],[2,60]],hd)}
  else{// das halbe Boot, Kiel nach oben, der Bruch zeigt nach vorn
    M.v([[-10,44],[-12,30],[-4,16],[12,5],[32,0],[50,4],[55,13],[51,20],[57,29],[52,37],[58,46],[34,50],[6,50]],ho,(x,y)=>{const u=y+x*.12;return Math.floor(u)%8===0?-.34:(x*3+y)%23===0?-.2:GB_RINDE(y,x)*.5});
    for(const[a,b,c,d]of[[-11,36,56,31],[-7,22,53,19]])M.ln(a,b,c,d,hd[0],1.2);M.ln(-11,42,56,41,bl[3],2.6);M.ln(-11,40.6,56,39.6,bl[5]);
    M.g(-6,14,34,-3,2.4,2.2,hd,GB_RINDE);M.g(34,-3,50,1,2.2,1.4,hd,GB_RINDE);
    M.k(18,25,5.4,4.8,'#0e0a16',null,0);M.ln(13,22,24,29,ho[2],1.6);for(const[a,b]of[[2,28],[30,12],[40,26],[8,38],[34,34],[46,10]]){M.k(a,b,1.9,1.7,gbRamp('#c8c8c0','#4a4a5a'));M.p(a,b,'#2a2430')}
    for(const[a,b,l]of[[-4,20,14],[8,11,9],[24,6,10],[42,6,12],[52,16,9]])M.kette([[a,b,1.6],[a-1+ff*.4,b+l*.5,1.5],[a+1-ff*.5,b+l,.6]],IN_TA()[a&1]);
    M.v([[50,14],[56,12],[53,21],[60,28],[54,36],[60,45],[50,46],[46,30]],'#0e0a16',null,0)}
  // vordere Beine und Leib
  M.ruck(X*.4,0);for(const[a,b,s]of[[30,20,-.6],[44,46,.2],[54,64,.8]]){M.kette([[a,50+Y,2.8],[(a+b)/2+s*4,41-ff*s,2.4],[b,59.4,.9]],r,pa)}
  M.ruck(X,Y);M.k(47,45,12,9,r,pa);M.k(56,43,8.4,7.6,r,pa);for(const a of[42,47,52])M.ln(a,37,a-2,46,r[1]);
  // Schere: g = Größe, au = wie weit offen
  const schere=(x,y,w,g,au,ra)=>{const P=(l,n)=>[x+Math.cos(w)*l-Math.sin(w)*n,y+Math.sin(w)*l+Math.cos(w)*n];M.k(...P(5*g,0),8*g,7*g,ra,pa);M.v([P(6*g,-6*g),P(14*g,(-9-au)*g),P(22*g,(-4-au)*g),P(24*g,(-au*.7)*g),P(15*g,(-3-au*.6)*g),P(9*g,0)],ra,pa);M.v([P(6*g,6*g),P(13*g,(7+au)*g),P(21*g,(3+au*.8)*g),P(14*g,(2+au*.4)*g),P(9*g,1)],ra,pa);for(const l of[13,17])M.p(...P(l*g,(-3-au*.6)*g),'#fff0d0');M.k(...P(4*g,-3*g),1.6*g,1.3*g,ra[6],null,0)};
  {const h=st?[72,28,.1]:ca?[66,14,-1]:[66,30,-.4];M.kette([[52,40,3.4],[60,36,3.2],[h[0],h[1],3]],r2);schere(h[0],h[1],h[2],.72,ca?3:sw?1.4:.4,r2)}
  // Stielaugen
  for(const[a,b,c,d]of[[54,38,51,27],[59,38,62,27]]){const s=hu?4:0;M.g(a,b,c-s*.4,d+s,1.6,1.4,r);if(zu)M.ln(c-2,d+s,c+2,d+s,'#1a0c18',1.4);else{M.k(c,d+s-1,3.2,3.2,'#fff8e0',null,0);M.k(c+1.2,d+s-.6,1.4,1.7,'#12101c',null,0);M.p(c,d+s-2.4,'#ffffff')}}
  for(const[a,b]of[[60,48],[56,50],[63,46]])M.kette([[a,b,1.5],[a+4,b+2+(fr?1:0),1.2],[a+3,b+5,.5]],r2);
  for(const s of[0,1])M.kette([[62,40+s,.8],[74,33+s*5+ff,.6],[84,34+s*8,.4]],r2,null,0);
  {const h=st?[76,44,.12]:ca?[70,38,-.6]:[66,49+(sw?1:0),-.08];M.kette([[50,48,4],[58,54,3.8],[h[0],h[1]+1,3.6]],r,pa);schere(h[0],h[1],h[2],1.08,st?2.4:ca?3.4:sw?1.6:.6,r)}
  return M.aus(L)};
// Galionsgeist: der abgebrochene Bug eines Schiffs, daran die hölzerne Frau, die einmal bemalt war
GB_BILD.galionsgeist=function(o,L,pose,fr,sw){
  const M=gbMal(1,124,96,32,58),{st,ca,hu,zu,q}=gbLage(o,pose,sw),ho=gbRamp('#8a5e3e','#1c1020','#f4cc98'),hd=gbRamp('#54382c','#120a14','#a8805c'),hau=gbRamp('#d8aa84','#5a3038','#fff0d4'),kl=gbRamp('#4a8a94','#102838','#c8f4f0'),go=gbRamp('#dcae48','#5a2c14','#fff6c0'),ge=gbRamp('#8ae0e0','#1c4a70','#f4ffff'),X=st?6:hu?-4:0,Y=(hu?2:ca?-3:0)+(sw?-1.6:0),wh=sw?2:0,ri=(x,y)=>(x*2+Math.round(Math.sin(y*.3)*2))%9===0?-.2:gbZ(x>>1,y>>2)>.9?.14:0;
  // Schein und Geisterwasser unter ihr
  M.k(34,59.4,28,2.6,'#1c4a70',null,0);M.k(34,59.4,19,1.6,'#8ae0e0',null,0);M.ruck(X,Y);
  for(const[a,b,c,d]of[[2,52,-10,58],[8,54,2,60],[18,55,14,60],[28,54,28,60]])M.kette([[a+8,b-8,4],[a+2-wh,b,2.6],[c-wh*2,d,.5]],ge);
  // der Bug mit gebrochenen Planken und Bugspriet
  M.g(18,16,66,-14,2.6,1.6,hd,GB_RINDE);M.ln(66,-14,54,10,'#c8b088');M.kette([[60,-9,1.4],[58,-2,2.4],[61-wh,5,.6]],IN_TA()[0]);
  M.v([[-12,20],[-5,13],[14,11],[30,16],[36,30],[32,44],[22,52],[6,53],[10,46],[-6,47],[0,39],[-14,38],[-4,30]],ho,(x,y)=>y%7===0?-.34:(x*3+y)%19===0?-.16:0);M.ln(-6,16,30,19,go[4],1.8);for(const[a,b]of[[2,25],[14,26],[8,36],[20,38]])M.p(a,b,hd[0],2,2);M.k(12,31,4,4,'#0c1424',null,0);M.k(12,31,2.4,2.4,'#8ae0e0',null,0);
  // Kleid: wächst aus dem Holz heraus
  M.v([[33,25],[47,24],[50,33],[48,42],[52,52],[43,47],[38,56],[32,47],[23,51],[27,38]],kl,ri);M.v([[36,34],[42,35],[40,51],[33,45]],kl[5],null,0);for(const[a,b]of[[30,40],[45,40],[36,50]])M.k(a,b,1.9,1.4,ho[3],null,0);
  // hinterer Arm
  const arm=(l,ra=hau)=>M.kette(l,ra,ri);
  if(ca)arm([[46,22,2.6],[56,14,2.1],[60,4,1.6]]);else if(st)arm([[46,22,2.6],[57,20,2.1],[69,15,1.6]]);else arm([[46,22,2.6],[55,24,2.1],[63,19,1.6]]);
  M.v([[33,20],[41,22],[48,19],[49,27],[45,34],[36,34],[32,27]],kl,ri);M.ln(33,20.6,41,24,go[4],1.4);M.ln(41,24,48,20,go[4],1.4);M.k(41,25,2,2,go);
  M.g(41,19,42,14,2.4,2.2,hau);
  // Kopf: geschnitztes Haar, die Farbe blättert
  M.k(39,5,8.8,8.8,ho,(x,y)=>(x+y)%4===0?-.22:0);for(const l of[[[33,4,5],[27,12,4.4],[26,21,3],[20-wh*.4,26,1]],[[34,10,4],[31,18,3.4],[33,25,1.4]]])M.kette(l,ho,(x,y)=>(x+y)%4===0?-.22:0);
  M.k(42,6.6,6.6,7,hau,ri,0);M.v([[37,9],[48.4,9],[46,14],[43,16],[40,14]],hau,null,0);M.v([[33,3],[36,-4],[44,-5],[50,1],[48,3],[43,0],[38,6]],ho,(x,y)=>(x+y)%4===0?-.22:0);
  M.ln(45,-1,46,5,'#4a2c30');M.ln(46,5,44,9,'#4a2c30');M.ln(44,9,46,13,'#4a2c30');// Riss im Gesicht
  if(zu){M.ln(38.6,7.4,42,8,'#24364a',1.2);M.ln(45.4,8,48,7.2,'#24364a',1.2)}else for(const[a,w]of[[39,3],[46,2]]){M.p(a,5,'#4a2c30',w,1);M.p(a,6,'#c8ffff',w,2);M.p(a+1,6,'#ffffff')}
  M.p(39,9.6,'#d87a70',2,1);if(ca||st||hu)M.k(44,12.4,1.7,2,'#182c40',null,0);else M.p(42,12,'#b84848',3,1);
  M.g(34,-.6,49,-2.6,1.2,1.1,go);M.k(42,-4,2.2,2.2,go);M.p(42,-5,'#ffffff');
  // vorderer Arm hält eine Schiffslaterne
  const h=st?[66,32]:ca?[27,1]:[57,34];arm([[35,23,2.8],[st?48:ca?28:45,ca?13:31,2.3],[h[0],h[1],1.8]]);M.k(h[0],h[1],2.2,2,hau);
  if(!ca){M.ln(h[0]+1,h[1],h[0]+2,h[1]+4,go[3]);M.v([[h[0]-2,h[1]+4],[h[0]+6,h[1]+4],[h[0]+7,h[1]+14],[h[0]-3,h[1]+14]],go);M.v([[h[0]-.6,h[1]+6],[h[0]+4.6,h[1]+6],[h[0]+5,h[1]+12],[h[0]-1,h[1]+12]],'#c8ffff',null,0);M.p(h[0]+1,h[1]+8,'#ffffff',2,3)}
  else for(const[a,b]of[[66,2],[74,14],[18,-6]]){M.k(a,b,1.6,1.3,'#c8ffff',null,0);M.ln(a+1.4,b,a+1.4,b-6,'#c8ffff');M.ln(a+1.4,b-6,a+4,b-4.6,'#c8ffff')}
  M.ruck();for(const[a,b]of[[-8,8],[70,44],[76,26]])M.p(a,b-(fr?2:0),'#c8ffff',1,2);
  return M.aus(L)};
// Nebelqualle: schwebt, der Schirm voller Nebel, in den Fäden knistert es
GB_BILD.nebelqualle=function(o,L,pose,fr,sw){
  const M=gbMal(1,112,94,30),{st,ca,hu,zu,q}=gbLage(o,pose,sw),s=gbRamp('#98b0e4','#2c3478','#f8ffff'),i_=gbRamp('#c89ad8','#4a2c78','#fff0ff'),f=gbRamp('#7a90d0','#28306c','#e0f0ff'),X=st?7:hu?-4:0,Y=(hu?3:ca?-5:0)+(sw?-3:0),b=(sw?1:0)+(st?-2:0),t=now/330;
  M.k(40,59.6,15,2,'#1c2048',null,0);M.ruck(X,Y);
  // lange Fäden, hinten
  for(let i=0;i<7;i++){const x=22+i*6,k=Math.sin(t+i*1.3)*3,z=st?i*2.2:0;M.kette([[x,22,1.5],[x+k+z,34,1.2],[x-k*.8+z*2.2,46-z*.4,1],[x+k+z*3.4,(i%2?57:52)-z*1.2,.5]],f,null,0);if((i+fr)%3===0)M.k(x+k+z,34,1.5,1.5,'#ffffff',null,0)}
  // Rüschen
  for(const[a,l]of[[31,20],[40,26],[49,21]]){const k=Math.sin(t+a)*2;M.kette([[a,20,5],[a-3+k,27,4.4],[a+3-k,20+l*.62,3.6],[a+k,20+l,1]],i_,(x,y)=>(x+y)%4===0?-.2:(x-y)%5===0?.14:0)}
  // Schirm
  const w=23-b,h=20+b;M.k(40,16,w,h,s,(x,y)=>{const e=Math.abs(x-54);return e%7===0&&y>-6?-.12:gbZ(x>>1,y>>1)>.9?.14:0});
  M.k(40,14,w*.6,h*.62,gbMix('#98b0e4','#c89ad8',.5),null,0);M.k(38,12,w*.42,h*.44,'#d8c0f0',null,0);
  for(const[a,c,r]of[[33,8,3],[43,6,3.4],[39,15,3]]){M.k(a,c,r,r*.8,'#f4e0ff',null,0);M.k(a,c,r*.5,r*.4,'#b080d0',null,0)}
  M.k(31,3,5,3,'#ffffff',null,0);M.k(27,9,1.6,2.4,'#ffffff',null,0);
  // Saum aus Lappen mit Leuchtpunkten
  for(let i=0;i<9;i++){const x=40-w+2+i*(w*2-4)/8;M.k(x,24+(i%2)*1.4+(fr?.6:0),3.2,4,s);M.k(x,26+(i%2)*1.4,1.3,1.3,(i+fr)%2?'#ffffff':'#ffe48a',null,0)}
  // Augenflecken
  if(zu){M.ln(42,19,46,20,'#28306c',1.4);M.ln(51,20,55,19,'#28306c',1.4)}else for(const a of[44,53]){M.k(a,19,2.4,3,'#28306c',null,0);M.p(a,17.6,'#ffffff',1,2)}
  // Funken
  const bl=(l,c)=>{for(let i=1;i<l.length;i++)M.ln(...l[i-1],...l[i],c,1.2)};if(ca||st||fr)bl([[26,38],[30,42],[27,45],[33,50]],'#fff8a8');if(ca||st)bl([[52,34],[58,38],[55,42],[62,47],[60,51]],'#fff8a8');
  M.ruck();for(const[a,c,n]of[[8,30,4],[70,40,5],[12,52,6],[66,56,7]]){M.k(a+(sw?2:0),c,n,1.6,'#c8d4f0',null,0)}
  return M.aus(L)};
// Tangritter: ein Harnisch voller Tang, tropfend, statt des Gesichts ein Loch mit zwei Lichtern
GB_BILD.tangritter=function(o,L,pose,fr,sw){
  const M=gbMal(1,124,96,30,56),{st,ca,hu,zu,q}=gbLage(o,pose,sw),T_=IN_TA(),ei=gbRamp('#5e7078','#101820','#d0f0e8'),ro=gbRamp('#8a5a3a','#1c1010','#f0b880'),X=st?7:hu?-5:0,Y=hu?2:ca?-2:q,wh=sw?1.8:0,gl='#a8ff8a';
  const tang=(x,y)=>(x+(y>>2))%4===0?-.22:(x-(y>>1)+90)%5===0?.12:0,rost=(x,y)=>gbZ(x>>1,y>>1)>.82?-.24:0;
  const fetzen=(a,b,l,r,i)=>M.kette([[a,b,r],[a-1+wh*.5,b+l*.5,r*.9],[a+1-wh*.6,b+l,.5]],T_[i%3],tang);
  M.k(40,59.6,24,2.8,'#0c1a1c',null,0);M.k(56,60,8,1.4,'#3a6a70',null,0);M.k(24,60,7,1.2,'#3a6a70',null,0);
  // Schleppe aus Tang
  M.ruck(X*.6,Y);for(const[a,b,l,r,i]of[[26,22,34,5,2],[20,30,27,4,0],[32,26,32,5,2],[15,38,20,3,1]])fetzen(a,b,l,r,i);
  M.ruck(X*.4,Y*.5);M.kette([[34,42,5.4],[31,51,5],[30,58,4.4]],T_[2],tang);M.kette([[47,42,5.6],[51,50,5.2],[52,58,4.4]],T_[0],tang);M.k(51,50,4.4,4,ei,rost);M.v([[46,56],[60,56],[62,60.6],[46,60.6]],ei,rost);M.v([[25,56],[37,56],[39,60.6],[25,60.6]],ei,rost);
  M.ruck(X,Y);
  // hinterer Arm
  const hh=st?[68,20]:ca?[62,2]:[60,32];M.kette([[48,22,5],[57,(22+hh[1])/2+2,4.4],[hh[0],hh[1],3.8]],T_[2],tang);for(const[a,b]of[[5,-3],[6,1],[4,4]])M.g(hh[0],hh[1],hh[0]+a,hh[1]+b,1.6,.6,T_[1]);
  // Rumpf: verbeulter Harnisch, dahinter quillt es heraus
  M.k(38,30,15,15.6,T_[0],tang);M.v([[28,20],[40,23],[51,19],[53,31],[47,41],[34,42],[27,32]],ei,rost);M.ln(40,23,41,41,ei[1],1.2);M.ln(31,31,37,37,ro[3],1.4);M.k(47,28,2.4,2,ro[2],null,0);
  M.k(41,30,4.4,4.4,gbRamp('#c89a3a','#4a2414','#fff0a8'));M.k(41,30,2.2,2.2,'#2a1810',null,0);M.ln(38,27,44,34,'#2a1810');// das Siegel ist zerkratzt
  for(const[a,b,l,r,i]of[[29,36,16,2.8,1],[35,40,17,2.6,0],[43,40,15,2.6,1],[50,37,17,2.8,2],[46,21,10,2,0]])fetzen(a,b,l,r,i);
  for(const[a,b]of[[31,24],[48,35],[34,33]]){M.k(a,b,2,1.8,gbRamp('#d0ccc0','#4a4a58'));M.p(a,b,'#2a2430')}
  // Schultern
  M.k(30,20,8,6.4,ei,rost);M.k(50,19,6.6,5.6,ei,rost);for(const[a,b,c,d]of[[26,16,21,6],[31,14,30,4]])M.g(a,b,c,d,1.8,.6,ro);for(const[a,i]of[[24,0],[30,1],[36,2]])fetzen(a,22,13,2.4,i);
  // Kopf: Helm mit Loch, darin zwei Lichter; Tang als Haar
  M.ruck(X+(st?3:hu?-3:0),Y+(st?2:0));for(const l of[[[36,2,5],[27,8,4],[22-wh,18,2.6],[20-wh*1.6,28,.6]],[[38,-2,5],[28,-1,3.4],[19-wh,5,2.2],[13-wh*2,14,.5]]])M.kette(l,T_[1],tang);
  M.k(43,8,9.6,10,ei,rost);M.v([[37,3],[54,3],[53,15],[46,18],[39,15]],'#080c14',null,0);M.ln(45.4,-2,46,17,ei[4],2);M.v([[34,0],[42,-6],[52,-3],[55,3],[44,1.6]],ei,rost);
  if(zu){M.ln(40,9,43.4,9,'#4a7a48',1.3);M.ln(48.4,9,51.4,9,'#4a7a48',1.3)}else for(const a of[41.6,49.8]){M.k(a,8.6,2.6,2.2,'#2a6a3a',null,0);M.k(a,8.6,1.6,1.4,gl,null,0);M.p(a,8,'#ffffff')}
  for(const[a,l,i]of[[40,10,0],[44,13,1],[49,11,2],[52,8,0]])fetzen(a,13,l,1.6,i);if(ca||st)M.k(46,14,2.6,2,'#2a6a3a',null,0);
  M.k(35,-2,3.2,2.8,ro);for(const w of[-2.6,-1.9,-1.2,-.5,.2])M.g(35,-2,35+Math.cos(w)*6,-2+Math.sin(w)*6,1,.4,ro);
  // vorderer Arm mit rostigem Bootshaken
  M.ruck(X,Y);const H_=st?[60,33,.12]:ca?[32,4,-1.2]:[56,38+wh*.4,-1.05],P=(l,n)=>[H_[0]+Math.cos(H_[2])*l-Math.sin(H_[2])*n,H_[1]+Math.sin(H_[2])*l+Math.cos(H_[2])*n];
  M.g(...P(-20,0),...P(30,0),1.5,1.4,gbRamp('#6a4a34','#160c10','#d0a078'),GB_RINDE);M.g(...P(29,0),...P(39,-1),1.8,.6,ro);M.kette([[...P(30,0),1.7],[...P(35,6),1.6],[...P(30,10),1.3],[...P(26,8),.5]],ro);
  M.kette([[31,23,5.6],[st?46:ca?28:42,st?33:ca?14:36,5],[H_[0],H_[1],4.2]],T_[1],tang);M.k(H_[0],H_[1],4,3.8,ei,rost);for(const i of[0,1])fetzen(st?46:ca?28:40+i*6,(st?36:ca?17:38)+i,11,2.2,i);
  M.ruck();for(const[a,b]of[[30,48],[48,52],[62,44],[20,54]])M.p(a,b+(fr?3:0),'#a8e0e0',1,2);
  return M.aus(L)};
// Die Nebelfürstin: haushoch, der Mantel aus Tang und Nebel, die Krone aus Spanten, in der Hand eine Ankerkette mit Laterne
GB_BILD.innebel=function(o,L,pose,fr,sw){
  const M=gbMal(1,170,152,88,84),{st,ca,hu,zu,q}=gbLage(o,pose,sw),T_=IN_TA(),kl=gbRamp('#2c5058','#060e18','#a8e0d8'),kd=gbRamp('#1a3440','#040810','#6aa8a8'),hau=gbRamp('#a8c8c4','#2c4a5c','#ffffff'),ha=gbRamp('#4c7a74','#0a1c24','#d0fff0'),ho=gbRamp('#7a563e','#180c14','#e8b88c'),go=gbRamp('#c8a04a','#3a1c14','#fff4b8'),ne=['#5a7a90','#8aa8b8','#c0d4dc'],X=st?8:hu?-5:0,Y=(hu?3:ca?-3:0)+q,wh=sw?2.4:0,t=now/700;
  const falte=(x,y)=>(x+(y>>3))%7===0?-.2:(x-(y>>2)+200)%9===0?.1:0,tang=(x,y)=>(x+(y>>2))%4===0?-.2:0;
  const fetzen=(a,b,l,r,i)=>M.kette([[a,b,r],[a-2+wh*.6,b+l*.5,r*.9],[a+1-wh,b+l,.5]],T_[i%3],tang);
  M.k(40,59.6,46,3.4,'#0a1420',null,0);
  // Nebel hinter ihr
  for(const[a,b,r,i]of[[4,42,15,0],[76,44,14,0],[-6,54,15,1],[88,54,13,1],[18,54,13,1],[62,56,14,1]])M.k(a+Math.sin(t+a)*2,b,r,r*.42,ne[i],null,0);
  M.ruck(X*.6,Y);
  // Mantel
  M.v([[24,-34],[40,-38],[56,-34],[64,-14],[70,10],[80,38],[90+wh,57],[74,53],[66,60],[54,55],[42,61],[30,55],[16,60],[8,53],[-10-wh,57],[2,38],[12,10],[17,-14]],kd,falte);
  for(const[a,b,l,r,i]of[[20,-20,40,4.4,0],[14,0,40,4.4,2],[8,20,34,4,1],[60,-20,40,4.4,2],[66,0,40,4.4,0],[73,22,32,4,1],[26,-26,36,3.6,1],[55,-26,34,3.6,0]])fetzen(a,b,l,r,i);
  // Leib und Rock
  M.v([[31,-28],[50,-28],[52,-12],[48,2],[56,26],[62,58],[41,60],[20,57],[27,26],[33,2],[29,-12]],kl,falte);M.v([[38,4],[45,4],[50,56],[34,56]],kl[4],null,0);for(let i=0;i<6;i++)M.ln(39-i*.6,10+i*8,46+i*.6,8+i*8,kd[2]);
  M.v([[31,-27],[41,-23],[50,-27],[51,-14],[47,-2],[34,-2],[30,-14]],gbRamp('#3a6478','#0a1626','#c0ecf4'),falte);M.g(33,-1,48,-1,2.4,2.4,ho);M.k(41,-1,3.6,3.4,go);M.k(41,-1,1.6,1.5,'#1a1018',null,0);for(const b of[-20,-14,-8]){M.k(38,b,1.2,1.2,go[5],null,0);M.k(45,b,1.2,1.2,go[5],null,0)}
  for(const[a,b]of[[24,30],[52,40],[30,48],[58,30],[14,44],[70,46]]){M.k(a,b,2.4,2,gbRamp('#d8d4c8','#4a5260'));M.p(a,b,'#26303c')}
  // hinterer Arm
  const arm=l=>M.kette(l,hau),hand=(x,y,l)=>{M.k(x,y,3,2.8,hau);for(const[a,b]of l)M.g(x,y,x+a,y+b,1.3,.5,hau)};
  if(st){arm([[52,-26,4.2],[68,-22,3.4],[82,-28,2.8]]);hand(84,-28,[[7,-4],[9,0],[7,4]])}else if(ca){arm([[52,-26,4.2],[66,-38,3.4],[70,-56,2.8]]);hand(70,-58,[[-4,-7],[1,-9],[6,-6]])}else{arm([[52,-26,4.2],[64,-14,3.4],[74,-20,2.8]]);hand(76,-21,[[6,-5],[8,-1],[6,3]])}
  // Schulterstücke: Bugspitzen mit Seepocken
  for(const d of[-1,1]){const P=(x,y)=>[41+d*x,y];M.v([P(6,-34),P(18,-38),P(30,-32),P(22,-24),P(10,-24)],ho,GB_RINDE);M.g(...P(18,-34),...P(32,-46),2.2,.6,ho,GB_RINDE);M.ln(...P(8,-27),...P(25,-31),go[4],1.4);for(let i=0;i<3;i++)fetzen(41+d*(11+i*5),-25,16+i*3,2.6,i)}
  // Haar: schwebt wie unter Wasser
  M.ruck(X*.8+(st?2:hu?-3:0),Y);for(const[a,b,c,d]of[[-1,-60,-22,-52],[-1,-54,-24,-38],[1,-60,20,-54],[1,-54,24,-40],[-1,-48,-18,-24],[1,-48,18,-26]]){const k=Math.sin(t+b+a)*3;M.kette([[41+a*4,b,5],[41+c*.5,(b+d)/2-5+k,4.4],[41+c*.9,d+k*.6,3],[41+c*1.25,d+9-k,.6]],ha,tang)}
  M.g(41,-40,41,-30,3.4,3.6,hau);M.k(41,-52,11.4,12,ha,tang);M.k(43,-50,8.8,9.8,hau,null,0);M.v([[35,-48],[51.4,-48],[48,-41],[44.6,-37.6],[40,-41]],hau,null,0);
  M.v([[32,-46],[33,-60],[42,-65],[51,-60],[53,-51],[48,-58],[42,-55],[37,-47]],ha,tang);
  if(zu){M.ln(38,-49,42.4,-48,'#12303c',1.5);M.ln(46.6,-48,50.4,-49,'#12303c',1.5)}else for(const[a,w]of[[40,2.6],[48.4,2.2]]){M.k(a,-49.4,w,2.2,'#12303c',null,0);M.k(a,-49,w-.8,1.4,'#c8fff0',null,0);M.p(a,-50,'#ffffff')}
  M.ln(36.4,-53.4,42,-52.4,ha[1],1.4);M.ln(46.6,-52.4,51,-53.8,ha[1],1.4);for(const b of[-46,-44,-42])M.p(39,b,'#e8ffff');if(ca||st||hu)M.k(45,-42.6,2.4,2,'#12303c',null,0);else M.ln(43,-42.6,47.4,-42.8,'#4a6a80',1.3);
  // Krone aus Schiffsrippen, in der Mitte ein Anker
  for(const[a,b,c]of[[30,20,-74],[34,29,-82],[48,53,-82],[52,62,-74]])M.kette([[a,-60,2.2],[(a+b)/2+(a<41?-3:3),(-60+c)/2,1.8],[b,c,.6]],ho,GB_RINDE);M.g(30,-59,53,-59,2,2,ho);M.g(41.4,-60,41.4,-79,1.4,1.2,go);M.g(37,-75,46,-75,1.1,1.1,go);M.kette([[34.6,-66,.6],[37,-62,1.5],[41.4,-60.4,1.7],[46,-62,1.5],[48.4,-66,.6]],go);M.k(41.4,-80,2.2,2.2,go);
  // vorderer Arm: Ankerkette mit Laterne
  M.ruck(X,Y);const h=st?[70,-4]:ca?[14,-52]:[22,-2];arm(st?[[32,-26,4.6],[50,-8,3.8],[70,-4,3]]:ca?[[32,-26,4.6],[20,-36,3.8],[14,-52,3]]:[[32,-26,4.6],[21,-14,3.8],[22,-2,3]]);hand(h[0],h[1],[[4,2],[3,4],[0,4]]);
  const K=st?[[70,-2],[84,2],[96,14],[100,28]]:ca?[[14,-54],[2,-62],[-10,-56],[-16,-44]]:[[22,0],[20,12],[21,24],[19,34]];let p=K[0];for(let i=1;i<K.length;i++)for(let j=1;j<=4;j++){const x=K[i-1][0]+(K[i][0]-K[i-1][0])*j/4,y=K[i-1][1]+(K[i][1]-K[i-1][1])*j/4;M.g(p[0],p[1],x,y,j%2?1.5:.9,j%2?.9:1.5,gbRamp('#7a8088','#141820','#e0e8f0'));p=[x,y]}
  {const[x,y]=K[3];M.k(x,y+8,9,9,'#3a6a70',null,0);M.v([[x-5,y+1],[x+5,y+1],[x+6,y+15],[x-6,y+15]],go);M.v([[x-3.4,y+3],[x+3.4,y+3],[x+4,y+13],[x-4,y+13]],'#d8ffe8',null,0);M.p(x-1,y+6,'#ffffff',2,5);M.ln(x-4,y+8,x+4,y+8,go[2])}
  // Nebel zieht vorn um den Saum
  M.ruck();for(const[a,b,r,i]of[[0,60,14,2],[24,61,13,1],[48,61,15,2],[74,60,14,1],[92,61,10,2]])M.k(a+Math.sin(t*1.3+a)*3,b,r,2.6,ne[i],null,0);
  return M.aus(L)};
// Die Vorsängerin: Bild der Sirenen, dazu eine Krone aus Glocken und Seetang im Haar, denn sie ist alt
{const alt=GB_BILD.sirene;GB_BILD.sirene=function(o,L,pose,fr,sw){const r=alt(o,L,pose,fr,sw);if(!o.alt)return r;
  const M=gbMal(1,124,96,32,58),{st,ca,hu}=gbLage(o,pose,sw),go=gbRamp('#d8a848','#4a2814','#fff6c0'),T_=IN_TA(),X=(st?6:hu?-3:0)+(hu?-1:0),Y=(hu?2:ca?-2:sw?1:0)+(ca?-1:0);M.ruck(X,Y);
  for(const[a,b,n]of[[34,-7,2.6],[40,-12,3.2],[47,-12,3.2],[53,-6,2.6]]){M.g(43,0,a,b,.9,.7,go);M.v([[a-n*.7,b-1],[a+n*.7,b-1],[a+n*1.2,b+n*1.9],[a-n*1.2,b+n*1.9]],go);M.p(a,b+n*2,'#fff6c0')}
  for(const[a,l]of[[35,26],[38,32],[34,18]])M.kette([[a,8,1.4],[a-2,8+l*.5,1.4],[a-(sw?3:1),8+l,.5]],T_[a%3]);for(const b of[11,12.4])M.p(41,b,'#7a9a98',2,1);
  M.aus(L);return r}}

/* ---------- Werte ---------- */
Object.assign(EN,{
  klabauter:{real:1,n:'Klabauter',tn:'Klabauter',look:'klabauter',hp:92,atk:18,def:7,mag:12,spd:17,xp:36,g:52,lines:['„Hihi! Schöner Beutel. War das deiner?“','*Er klopft mit dem Hammer gegen die Bordwand*','„Dein Boot hat ein Loch. Noch nicht. Aber gleich!“']},
  wrackkrebs:{real:1,n:'Wrackkrebs',tn:'Wrackkrebs',look:'wrackkrebs',hp:150,atk:21,def:26,mag:8,spd:5,xp:46,g:30,lines:['*Holz knirscht*','*Er zieht sich unter sein Boot zurück*','*Klack, klack*']},
  galionsgeist:{real:1,n:'Galionsgeist',tn:'Galionsgeist',look:'galionsgeist',hp:112,atk:14,def:9,mag:20,spd:9,xp:42,g:34,lines:['„Land in Sicht. Seht ihr es nicht?“','*Sie singt die Namen einer Mannschaft*','*Farbe blättert von ihrer Wange*']},
  nebelqualle:{real:1,n:'Nebelqualle',tn:'Nebelqualle',look:'nebelqualle',hp:86,atk:13,def:5,mag:19,spd:10,xp:34,g:8,lines:['*Es knistert leise*','*Der Schirm füllt sich mit Nebel*','*Sie treibt näher, ohne sich zu bewegen*']},
  tangritter:{n:'Tangritter',tn:'Ein Matrose der „Lichtbringer“',look:'tangritter',hp:168,atk:20,def:12,mag:14,spd:8,xp:52,g:0,lines:['Leg das ab, Junge! Es tut nicht weh!','Wir wollen dir nichts tun!','Ich war einer von euch!']},
  innebel:{boss:1,n:'Die Nebelfürstin',tn:'Ilsabe Varn',look:'innebel',hp:1080,atk:25,def:13,mag:24,spd:12,xp:460,g:0,lines:['Umkehren! Alle Schiffe! Das ist ein Befehl!','Da drin schlafen Kinder, Kael.','Ich habe dir den Tisch gedeckt.']},
  inharms:{boss:1,human:1,n:'Großkapitän Harms',tn:'Großkapitän Harms',look:'inharms',hp:920,atk:22,def:14,mag:19,spd:11,xp:460,g:380,lines:['Ordnung an Deck!','Ich führe eine Liste. Euer Name steht jetzt darauf.','Das ist nichts Persönliches. Das ist Schifffahrt.']},
  inmatrose:{human:1,n:'Ordensmatrose',tn:'Ordensmatrose',look:'inmatrose',hp:120,atk:14,def:10,mag:8,spd:9,xp:30,g:24,lines:['Befehl ist Befehl!','Ich will nur nach Hause.','Für den Großkapitän!']},
  invorsaenger:{boss:1,real:1,lvS:1,n:'Die Vorsängerin',tn:'Die Vorsängerin',look:'invorsaenger',hp:2050,atk:30,def:13,mag:38,spd:17,xp:620,g:0,lines:['„Du hörst nur dich.“','*Unter dem Wasser läuten Glocken*','„Dieses Lied hat hundert Namen. Ich kenne sie alle.“']}
});
Object.assign(BOSS_LV,{innebel:14,inharms:14,invorsaenger:17});
Object.assign(LORE,{
  klabauter:['Ein Schiffskobold. Er bringt Unglück, stiehlt und lacht dabei. Der Orden lässt jedes neue Schiff gegen ihn segnen.','Ein Klabauter. Solange er an Bord ist, sinkt kein Schiff. Er geht erst, wenn die Mannschaft ihn nicht mehr verdient. Das Gold ist Lohn, den er sich selbst auszahlt.'],
  wrackkrebs:['Ein Krebs, so groß wie ein Ochse. Er bricht Boote auf und wohnt darin.','Ein Einsiedlerkrebs. Früher trug er Schneckenhäuser. Seit die Flotte des Ordens hier fährt, gibt es genug Wracks.'],
  galionsgeist:['Eine besessene Galionsfigur. Sie lockt Schiffe auf die Riffe.','Die Galionsfigur eines Flüchtlingsschiffs. Sie singt die Namen der Leute, die an Bord waren, damit sie jemand kennt.'],
  nebelqualle:['Ein Klumpen Nebel mit Gift darin. Wer sie berührt, kann sich nicht mehr rühren.','Eine Qualle. Sie weiß nicht, dass es uns gibt.'],
  tangritter:['Ein Ertrunkener, den das Meer nicht behalten wollte. Er schleift Lebende zu seiner Herrin.','Steuermann Boie und die anderen von der „Lichtbringer“. Sie trugen Ölzeug, einen Topf Suppe und ein Seil. Sie wollten nur Jesper holen.'],
  innebel:['Die Nebelfürstin. Sie hat die „Lichtbringer“ verschlungen und die Seelen der Ritter behalten.','Ilsabe Varn, Kapitänin der „Lichtbringer“. Sie nahm ihr Siegel ab und sah, wen sie gejagt hatte. Nachts zählt sie die Betten.'],
  inharms:['Großkapitän Reimund Harms führt die Flotte des Ordens. Ein höflicher Mann mit sauberen Listen.','Großkapitän Reimund Harms. In seinen Listen zählen Kinder halb, weil sie weniger Platz brauchen. Er hat sich nie verrechnet.'],
  inmatrose:['Ein Matrose der Ordensflotte. Er fährt, wohin man ihn schickt.','Ein Matrose der Ordensflotte. Er fährt, wohin man ihn schickt, und fragt lieber nicht, was unter Deck ist.'],
  invorsaenger:['Die älteste der Sirenen. Ihr Gesang hat ein ganzes Dorf ins Meer gezogen.','Die Vorsängerin. Sie hat das Dorf nicht versenkt. Sie kam nach der Flut und ist geblieben, damit jemand für die Kinder von Glockenholm singt.']
});
Object.assign(FAEH,{
  klabauter:[{n:['Lange Finger','Sticky Fingers'],a:'hieb',m:.75,raub:1,sprung:1,fx:'hieb',c:['#ffe07a']},
    {n:['Hammer auf den Zeh','Hammer to the Toe'],a:'hieb',m:1.2,b:['mark',2],fx:'wucht',c:['#f0c088','#ffffff']},
    {n:['Auslachen','Mockery'],a:'stat',b:['schwach',2],fx:'noten',c:['#ffe07a']},
    {gross:1,n:['Loch im Boot','A Hole in the Boat'],a:'alle',m:1.15,el:'eis',fx:'flut',c:['#6ac8f0','#ffffff'],v:['kniet sich hin und beginnt zu klopfen. Klopf, klopf, klopf.','kneels down and starts knocking. Knock, knock, knock.']}],
  wrackkrebs:[{n:['Große Schere','Big Claw'],a:'hieb',m:1.25,fx:'wucht',c:['#ff9a60','#ffffff']},
    {n:['Unter das Boot','Under the Boat'],a:'selbst',b:['def',2],c:['#ecc08c']},
    {gross:1,n:['Rammstoß','Ramming Charge'],a:'hieb',m:2.1,sprung:1,fx:'wucht',c:['#ecc08c','#ffffff'],v:['geht rückwärts. Das Boot auf seinem Rücken knarrt.','backs up. The boat on its back creaks.']}],
  galionsgeist:[{n:['Namen einer Mannschaft','Names of a Crew'],a:'stat',alle:1,b:['schwach',2],fx:'noten',c:['#c8ffff']},
    {n:['Schutz der Bugfrau','Ward of the Figurehead'],a:'selbst',freunde:1,b:['def',3],c:['#8ae0e0'],g:1.4},
    {n:['Kaltes Licht','Cold Light'],a:'wurf',mag:1,m:1.1,el:'dunkel',c:['#8ae0e0','#ffffff']},
    {gross:1,n:['Auf Grund','Run Aground'],a:'alle',mag:1,m:1.2,el:'dunkel',st:['blind',.25,2],fx:'flut',c:['#8ae0e0','#1c4a70'],v:['hebt die Laterne. Alle Kompasse drehen sich.','raises her lantern. Every compass spins.']}],
  nebelqualle:[{n:['Nesselfaden','Stinging Thread'],a:'hieb',mag:1,m:.9,st:['schlaf',.45,1],fx:'welle',c:['#fff8a8','#ffffff']},
    {n:['Nebel ablassen','Release Mist'],a:'stat',alle:1,st:['blind',.35,2],fx:'nebel',c:['#d8e0f8']},
    {gross:1,n:['Knistern','Crackle'],a:'alle',mag:1,m:1.15,el:'blitz',st:['schlaf',.25,1],fx:'welle',c:['#fff8a8','#c89ad8'],v:['leuchtet auf. Die Luft riecht nach Gewitter.','lights up. The air smells of thunder.']}],
  tangritter:[{n:['Bootshaken','Boat Hook'],w:['Halt suchen','Reaching for a Hold'],a:'hieb',m:1.25,fx:'hieb',c:['#a8ff8a','#ffffff']},
    {n:['Tang um die Beine','Kelp Around the Legs'],w:['Das Seil werfen','Throwing the Rope'],a:'wurf',m:.8,b:['schwach',2],fx:'dorn',c:['#54702e','#b8d080']},
    {gross:1,n:['In die Tiefe ziehen','Drag into the Deep'],w:['Alle zusammen!','All Together Now!'],a:'alle',m:1.2,el:'eis',fx:'flut',c:['#54702e','#8ad8ff'],v:['breitet die Arme aus und kommt näher.','spreads his arms and comes closer.']}],
  innebel:[{gross:1,n:['Flotte der Ertrunkenen','Fleet of the Drowned'],w:['Alle Segel zwischen euch und das Dorf','Every Sail Between You and the Village'],a:'alle',mag:1,m:1.4,el:'eis',st:['blind',.25,2],fx:'flut',c:['#8ae0d8','#ffffff'],v:['hebt die Laterne. Im Nebel läuten Schiffsglocken.','raises the lantern. Ships’ bells ring in the mist.']},
    {n:['Ankerkette','Anchor Chain'],w:['Säbelhieb','Saber Cut'],a:'hieb',m:1.25,b:['mark',2],fx:'wucht',c:['#e0e8f0','#8ae0d8']},
    {n:['Sog','Undertow'],w:['Zurück! Zurück!','Back! Get Back!'],a:'wurf',mag:1,m:.6,mal:2,el:'eis',c:['#8ae0d8','#ffffff']},
    {n:['Mantel aus Nebel','Cloak of Mist'],w:['Vor die Einfahrt','Across the Entrance'],a:'selbst',b:['def',2],c:['#c0d4dc']},
    {n:['Dein Name im Wasser','Your Name in the Water'],w:['Ich kenne dein Lied','I Know Your Song'],a:'stat',st:['schlaf',.6,2],fx:'noten',c:['#c8fff0'],ph:2},
    {n:['Lohn der Tiefe','Wages of the Deep'],w:['Ein Schluck Tee','A Sip of Tea'],a:'heil',eigen:1,h:.08,max:2,c:['#c8fff0'],ph:2}],
  inharms:[{gross:1,n:['Breitseite','Broadside'],a:'alle',m:1.1,el:'feuer',fx:'feuer',c:['#ffc060','#ffffff'],v:['hebt den Säbel. Zwölf Kanonen drehen sich.','raises his saber. Twelve cannons turn.']},
    {n:['Vorschrift','Regulation'],a:'hieb',m:1.3,fx:'hieb',c:['#ffe48a','#ffffff']},
    {n:['Zählung','Head Count'],a:'stat',alle:1,b:['schwach',2],fx:'runen',c:['#ffe48a']},
    {n:['Haltung!','Stand Straight!'],a:'selbst',freunde:1,b:['atk',2],c:['#ffe48a']},
    {n:['Mann an Deck','All Hands'],a:'ruf',wer:['inmatrose'],max:1,g:.7,c:['#ffe48a'],ph:2},
    {n:['Aus der Liste gestrichen','Struck off the List'],a:'wurf',m:.55,mal:3,c:['#ffe48a','#c83a38'],ph:2}],
  inmatrose:[{n:['Enterhaken','Grappling Hook'],a:'wurf',m:1,b:['mark',2],c:['#c0c4d0','#ffffff']},{n:['Stoß mit der Pike','Pike Thrust'],a:'hieb',m:1.2,fx:'hieb',c:['#ffffff']}],
  invorsaenger:[{gross:1,n:['Das Lied von Glockenholm','The Song of Glockenholm'],a:'alle',mag:1,m:1.45,el:'eis',st:['schlaf',.35,1],fx:'flut',c:['#ffd870','#6ac8f0'],v:['breitet die Arme aus. Alle Glocken des Dorfes beginnen zu läuten.','spreads her arms. Every bell in the village begins to ring.']},
    {n:['Hoher Ton','High Note'],a:'wurf',mag:1,m:1.2,el:'blitz',c:['#ffd870','#ffffff']},
    {n:['Wellenschlag','Breaking Wave'],a:'wurf',mag:1,m:.6,mal:2,el:'eis',c:['#8ad8ff','#e8ffff']},
    {n:['Schlaft jetzt','Sleep Now'],a:'stat',alle:1,st:['schlaf',.4,2],fx:'noten',c:['#ffd870']},
    {n:['Alles vergessen','Forget Everything'],a:'stat',weg:1,b:['schwach',2],fx:'noten',c:['#c8dcd8']},
    {n:['Atem holen','Drawing Breath'],a:'heil',eigen:1,h:.07,max:3,c:['#8ad8ff']}]
});
Object.assign(PHASE,{innebel:['Der Mantel reißt. Darunter ist kein Leib, nur eine Uniformjacke des Ordens. »Ich zähle sie jede Nacht, Kael. Jede Nacht!«'],
  inharms:['Harms zieht die Handschuhe aus und faltet sie. »Nun gut. Dann also ohne Protokoll.«'],invorsaenger:['Das Wasser steigt bis an die Glockenstube. Jetzt singt nicht mehr nur sie.']});
Object.assign(BOSSRUF,{innebel:['Boie... die Laterne... mach sie aus...','Nicht wecken... sie schlafen doch...'],inharms:['Das... steht so nicht im Protokoll.'],invorsaenger:['*Der letzte Ton hängt noch lange in der Luft*','„Du bist stark. Das ist nicht dasselbe wie still.“']});
Object.assign(BA_FARBE,{innebel:['#8ae0d8','#0c1820'],inharms:['#ffd070','#1c2848'],invorsaenger:['#ffd870','#0c2430']});
Object.assign(BOA_ZEILE,{innebel:['Herrin über Nebel und Wracks','Mistress of Mist and Wrecks','Nachts zählt sie die Betten','At night she counts the beds'],inharms:['Seine Listen stimmen immer','His Lists Are Always Correct'],invorsaenger:['Hundert Jahre dasselbe Lied','A Hundred Years, the Same Song']});
Object.assign(ZF_ART,{wrackkrebs:'panzer',klabauter:'tier',galionsgeist:'rauch',nebelqualle:'schaum',invorsaenger:'schaum'});
for(const k of['innebel','inharms','invorsaenger'])ZF_BLEIBT.add(k);for(const k of['innebel','inharms','invorsaenger'])AU_BLEIBT.add(k);
for(const k of['wrackkrebs','galionsgeist','nebelqualle','klabauter','tangritter'])GG_BREIT.add(k);
Object.assign(MB_ECHT,{klabauter:{ab:5,ok:1},wrackkrebs:{ab:5,ok:1},galionsgeist:{ab:7,r:['boot']},nebelqualle:{ab:5,ok:1},invorsaenger:{ab:10},inharms:{ab:9},inmatrose:{ab:9}});
Object.assign(MB_OPFER,{tangritter:{k:3,r:[],z:[['Er hat das Seil geworfen, wie man es einem Ertrinkenden zuwirft.','He threw the rope the way you throw one to a drowning man.'],['Es roch nach Fischsuppe.','It smelled of fish soup.']]},
  innebel:{k:3,r:['boot'],z:[['Sie stand immer zwischen uns und der Einfahrt.','She always stood between us and the entrance.'],['Unter dem Mantel trug sie unsere Farben.','Beneath the cloak she wore our colors.']]}});
{const E={klabauter:['feuer','eis'],wrackkrebs:['blitz','natur'],galionsgeist:['feuer','dunkel'],nebelqualle:['blitz','eis'],tangritter:['feuer','natur'],innebel:['feuer','eis'],inharms:['blitz','licht'],inmatrose:['blitz'],invorsaenger:['blitz','eis dunkel']};
 for(const id in E){EL_GEGNER[id]=E[id];EN[id].wk=elListe(E[id][0]);EN[id].rs=elListe(E[id][1])}}
Object.assign(GG_AUF,{
  klabauter:['Jemand klopft von unten gegen die Planken. Ein Klabauter!','Someone is knocking on the planks from below. A klabauter!'],
  wrackkrebs:['Ein altes Ruderboot steht auf und geht. Darunter sitzt etwas!','An old rowboat gets up and walks. There is something under it!'],
  galionsgeist:['Aus dem Dunst schiebt sich ein Bug ohne Schiff!','A prow without a ship pushes out of the haze!'],
  nebelqualle:['Der Nebel hat Fäden!','The mist has threads!'],
  tangritter:['Der Tang am Ufer richtet sich auf. Er hat Augen!','The kelp on the shore rises up. It has eyes!']});

/* ---------- Der Wrackkrebs: Erst muss das Boot zerbrechen ---------- */
const IN_BRUCH=.55;
{const alt=hurt;hurt=function(t,...r){const e=alt(t,...r);if(B&&t&&t.id==='wrackkrebs'&&!t.nackt&&t.hp>0&&t.hp<t.mhp*IN_BRUCH){t.nackt=1;t.lk=LK.wrackkrebs2;t.st.def=Math.round(t.st.def*.2);t.st.spd+=6;const[x,y]=eC(t);
  tkSplitter(x-6,y-6,26,['#84583a','#ecc08c','#3a68a0','#523424'],1.2);tkWolke(x,y,26,['#4a3a30','#8a7a68','#c8baa4'],700,8);boaTon('schlag',.7);shake(6,260);fx(x,y-34,'Das Boot bricht!','#ffe07a',1)}return e}}

/* ---------- Aufstellung ---------- */
const IN_PLATZ={s:1,x:74,y:114,hoch:40,breit:40};
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(id==='innebel')Object.assign(e,IN_PLATZ);if(id==='inharms'&&n>1){e.x=64;e.y=58}if(id==='inmatrose'&&n===3){e.x=i===1?26:112;e.y=i===1?108:104}if(id==='inmatrose')e.s=1.4;if(id==='invorsaenger')Object.assign(e,{s:1.5});return e}}
{const alt=mittig;mittig=function(e){if(e.id==='innebel'){e.x=IN_PLATZ.x;e.y=IN_PLATZ.y}else alt(e)}}

/* ---------- Große Angriffe ---------- */
// Ein Schiff als Schattenriss, Mitte des Rumpfs (x, y), s = Größe, c = Farbe, seg = Segelfarbe
function inbSchiff(x,y,s,c,seg,w=0){g.save();g.translate(x,y);g.rotate(w);g.scale(s,s);ulVieleck([[-44,-6],[-36,-14],[-26,-8],[40,-8],[50,-14],[42,8],[34,14],[-30,14],[-38,6]],c);g.fillStyle=c;for(const[a,h]of[[-18,58],[14,70]]){g.fillRect(a,-h,2.4,h);g.fillRect(a-16,-h+9,34,1.6)}
  for(const[a,h,b]of[[-17,48,17],[15,59,21]]){ulVieleck([[a-b*.8,-h],[a+b*.9,-h],[a+b*1.15,-h+20],[a+b,-h+40],[a-b*.95,-h+40],[a-b*.7,-h+20]],seg)}g.restore()}
const inbMeer=(a,y0=UL_BODEN-12,F=['#2a5a6a','#224c5c','#1a3e50','#123044'])=>{for(let j=0;j<4;j++){g.globalAlpha=a*.85;g.fillStyle=F[j];for(let x=-96;x<W+96;x+=6)g.fillRect(x,y0+j*5+Math.sin(x*.05+now/300+j*2)*3,6,34)}};
const inbNebel=(a,n,y0,h,c)=>{for(let i=0;i<n;i++){g.globalAlpha=a*.16;g.fillStyle=c;const x=((i*83+now/(26+i%5*6))%(W+240))-120;g.beginPath();g.ellipse(x,y0+(i*29%h),62,12,0,0,7);g.fill()}};
BA_BILD.innebel={
  // Der Nebel wird zur Flotte: Drei Geisterschiffe fahren durch das Bild, das letzte rammt die Gruppe
  async 'Flotte der Ertrunkenen'(e,z){
    ulBuehne(4300,['#081018','#1c3a44','#6a9a9c'],['#16323e','#060e14'],(k,a)=>{ulMond(250,34,17,a,['#e8fff4','#b8e0d8','#8ae0d8']);inbNebel(a,14,20,70,'#c0d4dc');
      for(const[x,s,v,d]of[[-60,.55,150,.05],[380,.7,-190,.15],[-90,.85,170,.3]]){const q=ulK(k,d,d+.6);g.globalAlpha=a*.85;inbSchiff(x+v*q*1.4,UL_BODEN-14+Math.sin(now/400+x)*2,s,'#0e2028','#8ac0bc',Math.sin(now/500+d*9)*.03)}inbMeer(a)});
    for(let i=0;i<3;i++)tkSpaeter(i*420,()=>boaTon('glocke',.4+i*.15));await baLaden(e,'#8ae0d8',1200,'cast');shake(5,1200*spdF());
    ulBild(1500,k=>{const q=EASE.i(ulK(k,0,.6)),x=-130+q*(z.mx+150),s=1.3+q*.7;g.save();g.globalAlpha=ulA(k,.12,.3)*.9;inbSchiff(x,z.my-6,s,'#0a1a20','#b8f0e4',-.08+q*.05);g.globalAlpha*=.8;for(let i=0;i<20;i++)ulKreis(x+38*s+Math.sin(i*5+now/60)*16,z.my+12-i*2+Math.cos(i*3+now/70)*6,2+i%4,i%3?'#e8fff8':'#8ae0d8',.8*(1-ulK(k,.7,1)));g.restore()});
    await sleep(900);baEin(z,z.mx,z.my,'#8ae0d8',['#ffffff','#c0fff0','#4a8a8c','#7a563e'],17,'#d8fff4');burst(z.mx,z.my,60,['#ffffff','#c0fff0','#4a9ab8'],{vmin:80,vmax:260,ang:-Math.PI/2,spread:1.1,g:420,w:40,lmax:1100,sz:3});await sleep(1150);e.pose=null;await baHeim(e,220)}};
BA_BILD.inharms={
  // Hinter ihm dreht die ganze Flotte bei, zwölf Kanonen feuern der Reihe nach
  async 'Breitseite'(e,z){const K=tkRnd(12,i=>[22+i*24,i]);
    ulBuehne(4300,['#2a3456','#a8685a','#ffcf90'],['#3a4a68','#121828'],(k,a)=>{baWolken('#5a4a5a',a*.7,8,26);const v=EASE.o(ulK(k,0,.25));
      g.globalAlpha=a;inbSchiff(56-(1-v)*160,UL_BODEN-18,.7,'#1a1c30','#e8d8bc');inbSchiff(280+(1-v)*160,UL_BODEN-18,.7,'#1a1c30','#e8d8bc');
      g.globalAlpha=a;g.fillStyle='#22223a';g.fillRect(-96,UL_BODEN-26,W+192,30);g.fillStyle='#e8b840';g.fillRect(-96,UL_BODEN-26,W+192,2);g.fillStyle='#34344e';g.fillRect(-96,UL_BODEN-24,W+192,3);
      for(const[x,i]of K){const f=ulK(k,.36+i*.022,.5+i*.022);g.fillStyle='#0c0a16';g.fillRect(x-7,UL_BODEN-19,15,13);const r=f>0&&f<.3?5:0;g.fillStyle='#4a4a5a';g.fillRect(x-3-r*.4,UL_BODEN-15+r*.2,8,6);if(f>0&&f<1){tkSchein(x,UL_BODEN-12,26*(1-f),'#ffc060',a*(1-f));ulKreis(x,UL_BODEN-12-f*8,4+f*12,'#d8ccc4',a*(1-f)*.7)}}});
    await baLaden(e,'#ffd070',1000,'cast');e.pose='strike';
    for(const[x,i]of K)tkSpaeter(i*85,()=>{boaTon('schlag',.35);shake(4,140);const tx=z.mx+rnd(-52,46),ty=z.my+rnd(-26,26);tkBild(420,k=>{const q=EASE.i(k),X=x+(tx-x)*q,Y=UL_BODEN-12+(ty-UL_BODEN+12)*q-Math.sin(q*3.14)*34;for(let j=4;j>=0;j--)ulKreis(X-(tx-x)*.03*j,Y-j*2,(2+q*5)*(1-j*.12),j?'#8a7a74':'#0e0c16',j?.25:1);ulKreis(X-1,Y-1.4,1+q*1.4,'#8a8a9a',1)});tkSpaeter(400,()=>tkKnall(tx,ty,17))});
    await sleep(1150);baEin(z,z.mx,z.my,'#ffc060',['#fff0c0','#ffb040','#4a3a3a','#d8ccc4'],17,'#ffe8b8');await sleep(1200);e.pose=null;await baHeim(e,220)}};
BA_BILD.invorsaenger={
  // Das Dorf unter Wasser: Alle Glocken schwingen, Fenster gehen an, dann steigt die Flut
  async 'Das Lied von Glockenholm'(e,z){const G=[[36,26,1],[92,14,1.4],[160,8,1.9],[226,16,1.4],[286,28,1]];
    const glo=(x,y,s,w,a)=>{g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(w);g.scale(s,s);g.fillStyle='#5a3c18';g.fillRect(-1,-12,2,12);ulVieleck([[-3,0],[3,0],[6,6],[7,15],[10,19],[-10,19],[-7,15],[-6,6]],'#6a4a1c');ulVieleck([[-2,1],[2,1],[4,7],[5,15],[7,18],[-8,18],[-6,14],[-4,6]],'#d8a848');ulVieleck([[-2,2],[0,2],[-2,16],[-6,16]],'#fff0a8');ulKreis(0,20,2.4,'#5a3c18',a);g.restore()};
    ulBuehne(4500,['#04121e','#0c3044','#2a6a78'],['#10303c','#040c12'],(k,a)=>{
      for(const[x,w,h]of[[10,40,30],[62,30,24],[108,34,34],[196,40,26],[250,30,34],[290,40,24]]){g.globalAlpha=a;g.fillStyle='#061822';g.fillRect(x,UL_BODEN-h*.6,w,h);ulVieleck([[x-4,UL_BODEN-h*.6],[x+w*.3,UL_BODEN-h*1.2],[x+w*.7,UL_BODEN-h*1.2],[x+w+4,UL_BODEN-h*.6]],'#0a2432');if(k>.2+x/1400){g.fillStyle='#ffd870';g.fillRect(x+w*.3,UL_BODEN-h*.4,4,5);g.fillRect(x+w*.65,UL_BODEN-h*.4,4,5)}}
      G.forEach(([x,y,s],i)=>{const w=Math.sin(now/240+i*1.3)*.4*ulK(k,.08,.3);tkSchein(x,y+12*s,30*s,'#ffd870',a*.35*Math.abs(Math.sin(now/240+i*1.3)));glo(x,y,s,w,a)});for(let i=0;i<34;i++){g.globalAlpha=a*.5;g.fillStyle='#a8e8f0';const y=UL_BODEN-((i*37+now/22)%(UL_BODEN+40));g.fillRect((i*61)%330,y,2,2)}});
    for(let i=0;i<5;i++)tkSpaeter(i*330,()=>{boaTon('glocke',.35+i*.12);shake(2+i,200)});await baLaden(e,'#ffd870',1500,'cast');
    ulBild(1500,k=>{const h=EASE.io(ulK(k,0,.55))*150,a=ulA(k,.05,.35);g.save();for(const[d,c,o]of[[0,'#12465c',.75],[10,'#2a7a94',.5],[22,'#5ab4c8',.3]]){g.globalAlpha=a*o;g.fillStyle=c;for(let x=-96;x<W+96;x+=5){const y=H-20-h+d+Math.sin(x*.05+now/170+d)*5;g.fillRect(x,y,5,H)}}g.globalAlpha=a;g.fillStyle='#f0ffff';for(let x=-96;x<W+96;x+=5)g.fillRect(x,H-20-h+Math.sin(x*.05+now/170)*5,5,2);g.restore()});
    await sleep(820);baEin(z,z.mx,z.my,'#ffd870',['#ffffff','#a8f0ff','#ffd870'],18,'#e8ffff');z.ziele.forEach((m,i)=>{const[x,y]=pC(m);tkNoten([x-20,y+10],[x+20,y-40],['#ffd870','#ffffff'],5,1100)});await sleep(1250);e.pose=null;await baHeim(e,220)}};

/* ---------- Auftritte ---------- */
// Ilsabe: Nebel, Schiffsglocken, eine Laterne kommt näher, dann richtet sie sich auf
BOA_SZENE.innebel=async(e,z)=>{boaHimmel(z,5000,'#0a1a20',.92,(k,a)=>ulMond(250,38,18,a,['#e8fff4','#b8e0d8','#8ae0d8']));boaTon('wind',1);
  z.bild(4200,(k,a)=>inbNebel(a,20,z.ob+10,110,'#c0d4dc'));z.bild(2300,(k,a)=>{const q=EASE.io(k),x=z.re-60+(z.mx-z.re+60)*q,y=z.my-20+Math.sin(now/260)*4;tkSchein(x,y,14+q*26,'#d8ffe8',a);ulKreis(x,y,2+q*2,'#ffffff',a)});for(let i=0;i<3;i++){boaTon('glocke',.3+i*.12);await z.w(560)}
  boaAugen(z,[[z.mx-6,z.my-30],[z.mx+8,z.my-30]],900,'#c8fff0');await z.w(420);await z.schemen(1000,'#081820');z.wucht(13,['#8ae0d8','#c0d4dc','#54702e','#7a563e']);boaTon('kette',.9);z.name();await z.pose('cast',640)};
// Harms: Trommelwirbel, zwei Banner, er kommt im Gleichschritt
BOA_SZENE.inharms=async(e,z)=>{z.bild(3600,(k,a)=>{for(const x of[z.x-64,z.x+64]){g.save();g.globalAlpha=a*EASE.o(ulK(k,0,.2));ulBanner(x,z.y-4,96*EASE.o(ulK(k,0,.25)),x,1);g.restore()}},1);
  for(let i=0;i<6;i++){boaTon('schlag',.3+i*.05);shake(1+i*.4,90);await z.w(130)}await z.gehen(1200,-150,0,0);boaTon('kette',.5);tkHieb(z.mx,z.my-6,-.7,34,'#ffe48a',4,420);z.wucht(6,['#ffe48a','#ffffff','#3a68b0']);z.name();await z.pose('strike',560)};
// Die Vorsängerin: erst nur ein Ton, Ringe im Wasser, Glocken, dann steht sie da
BOA_SZENE.invorsaenger=async(e,z)=>{boaHimmel(z,5000,'#04141c',.94);z.bild(3400,(k,a)=>{for(let i=0;i<7;i++){const q=(k*2+i/7)%1;g.globalAlpha=a*(1-q)*.8;g.strokeStyle=i%2?'#ffd870':'#8ad8ff';g.lineWidth=1.4;g.beginPath();g.ellipse(z.x,z.y,6+q*88,2+q*17,0,0,7);g.stroke()}},1);
  for(let i=0;i<4;i++){boaTon('glocke',.2+i*.13);tkNoten([z.x-50+i*30,z.y],[z.x+20-i*14,z.y-80],['#ffd870','#c8f8ff'],5,1300);await z.w(420)}await z.schemen(1000,'#0c2430');z.wucht(9,['#ffd870','#8ad8ff','#ffffff']);boaTon('schrei',.5);z.name();await z.pose('cast',640)};
BOA_MENSCH.innebel=['#ffe0a0',['#e8f0f4','#c0d4dc'],[-30,4]];

/* ---------- Zweite Gestalt ---------- */
LK.inilsabe_z=zgWund(LK.inilsabe,{zgm:'schramme',cape:null});
ZG.innebel={lk:{wahr:['inilsabe_z']},c:['#1c5a5a','#8affe0','#ffffff']};ZG_LAGE.innebel=[8,-5,0,-3,3,1];
ZG_BILD.innebel={ton:c=>zgHell(c)>.86||zgWarm(c)>50?c:zgTon('#04080c','#12424c','#8affe0',.42)(c),
  // Hinter ihr steht jetzt das Schiff: Rippen links und rechts, Laternen daran
  hinten(M,z){const h=gbRamp('#4a3a34','#0c080c','#b08a68'),k=z.q?1.6:-1.6;M.ruck(z.X*.4,0);for(const d of[-1,1])for(const[a,b,c]of[[14,52,-14],[22,66,-40],[26,80,-64]])M.kette([[41+d*a,58,4],[41+d*b,20+c*.3,3.6],[41+d*(b-4),c*.6-6,2.8],[41+d*(b-22),c-10,1]],h,GB_RINDE);
    for(const[a,b]of[[-16,-20],[98,-18],[-2,-54],[84,-54]]){M.k(a+k,b+8,7,7,'#1c5a5a',null,0);M.g(a+k*.5,b-4,a+k,b+3,.7,.7,'#7a8088');M.v([[a+k-3,b+3],[a+k+3,b+3],[a+k+4,b+12],[a+k-4,b+12]],'#c8fff0',null,0);M.p(a+k-1,b+5,'#ffffff',2,4)}},
  vorn(M,z){const P=['#1c5a5a','#8affe0','#ffffff'];M.ruck(z.X,z.Y);zgRiss(M,[[36,-26],[42,-18],[38,-10],[45,-2],[40,12],[47,26]],P,2);zgRiss(M,[[40,-56],[44,-51],[41,-46]],P,1);
    M.v([[34,-26],[48,-26],[46,-14],[36,-14]],gbRamp('#34507a','#101830','#a0c8f0'));M.ln(36,-26,40,-16,'#e8b840',1.4);M.ln(46,-26,42,-16,'#e8b840',1.4);M.ruck();zgFunken(M,[[-12,20],[92,8],[6,-40],[74,-50],[60,58],[20,54]],P,z.q)}};
// Harms: ohne Hut und Umhang, hinter ihm das Steuerrad als Heiligenschein
ZG.inharms={mensch:1,lk:{...LK.inharms,cape:null,h:null},c:ZG_F.gold};
ZG_MENSCH.inharms={hinten(M,z){const w0=z.q?.13:0,ho=gbRamp('#8a5a34','#2a1418','#f0c088');M.ruck(z.X,z.Y);for(let i=0;i<8;i++){const w=i*.785+w0;M.g(41+Math.cos(w)*4,32+Math.sin(w)*4,41+Math.cos(w)*25,32+Math.sin(w)*25,1.3,1.5,ho);M.k(41+Math.cos(w)*26,32+Math.sin(w)*26,2.2,2.2,gbRamp('#e8b840','#5a2c14','#fff6c0'))}
    for(let i=0;i<36;i++){const w=i*.1745;M.k(41+Math.cos(w)*19,32+Math.sin(w)*19,2.1,2.1,ho,null,0)}zgRing(M,41,32,16,ZG_F.gold,30,.21)},
  vorn(M,z){zgSchramme(M,z);M.ruck();for(const[a,h]of[[26,8],[33,10],[50,9],[57,7]])zgZunge(M,a,62,h,2,ZG_F.gold,z.q);zgFunken(M,[[16,30,.8],[66,26,.8]],ZG_F.gold,z.q)}};
// Die Vorsängerin: Rings um sie schwingen die Glocken des Dorfes
ZG.invorsaenger={c:['#8a5a14','#ffd870','#ffffff']};ZG_LAGE.invorsaenger=[6,-3,0,-2,2,1];
ZG_BILD.invorsaenger={ton:c=>zgWarm(c)>40?c:zgTon('#041018','#1c5668','#c8fff8',.3)(c),
  hinten(M,z){const go=gbRamp('#d8a848','#4a2814','#fff6c0'),k=z.q?2:-2;M.ruck(z.X*.4,0);zgRing(M,40,14,36,['#8a5a14','#ffd870','#fff8d0'],44,.143);[[6,2],[16,-18],[40,-26],[64,-18],[74,2]].forEach(([a,b],i)=>{const s=1+(i===2?.5:0),d=(i%2?1:-1)*k;M.g(a,b-6*s,a+d*.4,b,1,.8,go);M.v([[a+d*.4-2.4*s,b],[a+d*.4+2.4*s,b],[a+d+5*s,b+9*s],[a+d-5*s,b+9*s]],go);M.g(a+d-6*s,b+9.6*s,a+d+6*s,b+9.6*s,1.2,1.2,go);M.k(a+d*1.6,b+12*s,1.4,1.4,'#fff6c0',null,0)})},
  vorn(M,z){M.ruck();const w=gbRamp('#3a90b8','#0c2c58','#d8fbff');for(const[a,h]of[[-2,16],[8,9],[66,10],[76,18]])M.kette([[a,60,4],[a+(z.q?2:-2),60-h*.6,3],[a+(z.q?-1:3),60-h,.8]],w);zgFunken(M,[[4,34],[78,34],[20,-14],[62,-14]],['#8a5a14','#ffd870','#ffffff'],z.q)}};

/* ---------- Belohnungen ---------- */
Object.assign(EQ,{
  insaebel:{n:'Ilsabes Säbel',s:'w',who:['kael'],atk:25,spd:4,v:{t:'klinge',k:'insaebel',c:'#a8bccc',fx:'#8ae0d8',glow:'#8ae0d8'}},
  inglocke:{n:'Kleine Glocke von Nebelholm',s:'r',who:FQ_ALLE,def:5,mag:5,spd:1},
  introddel:{n:'Perle der Vorsängerin',s:'r',who:FQ_ALLE,mag:8,spd:3},
  inknoten:{n:'Jespers Knoten',s:'r',who:FQ_ALLE,def:4,spd:3},
  inmuschel:{n:'Ring aus Strandgold',s:'r',who:FQ_ALLE,atk:4,def:3}});
for(const k of['inglocke','introddel','inknoten','inmuschel'])RZ_NO.add(k);
SW_BILD.insaebel=function(M,v){smKlinge(M,{L:28,hw:1.9,c:v.c,edge:'#ffffff',bis:'#6a8aa0',mitte:(q,u)=>q*q*2.6,tx:(u,e,q)=>q>.12&&q<.7&&Math.abs(e+.3)<.4?v.glow:null});const s=smR('#d8a848','#4a2414','#fff6c0');SM_HEFT.wide(M,s);M.ds([[3,2,.8],[-2,4.4,.9],[-6,2.6,.7]],s,{rand:1,h:.6});smGriff(M,'#24344e',s)};
SENSE.insaebel={v:{c:'#a8bccc',edge:'#ffffff',bis:'#6a8aa0',l:23,b:5,s:'#24344e',g:'S',gem:'#8ae0d8',fx:'#8ae0d8',dorn:0}};

/* ---------- Englisch ---------- */
for(const id of['klabauter','wrackkrebs','galionsgeist','nebelqualle','tangritter','innebel','inharms','inmatrose','invorsaenger']){if(GG_AUF[id])I18N_D[GG_AUF[id][0]]=GG_AUF[id][1];if(BOA_ZEILE[id]){const b=BOA_ZEILE[id];I18N_D[b[0]]=b[1];if(b[2])I18N_D[b[2]]=b[3]}
  for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.w)I18N_D[f.w[0]]??=f.w[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}}
{const E={
 klabauter:['A ship’s goblin. He brings bad luck, steals, and laughs about it. The Order has every new ship blessed against him.','A klabauter. As long as he is on board, no ship goes down. He only leaves when the crew no longer deserves him. The gold is his wages. He pays himself.'],
 wrackkrebs:['A crab the size of an ox. It cracks boats open and lives in them.','A hermit crab. It used to wear snail shells. Since the Order’s fleet started sailing here, there have been plenty of wrecks.'],
 galionsgeist:['A possessed figurehead. She lures ships onto the reefs.','The figurehead of a refugee ship. She sings the names of the people who were on board, so that somebody knows them.'],
 nebelqualle:['A lump of mist with poison inside. Whoever touches it can no longer move.','A jellyfish. It doesn’t know we exist.'],
 tangritter:['A drowned man the sea didn’t want to keep. He drags the living to his mistress.','Boie the helmsman and the others from the “Lichtbringer.” They had oilskins, a pot of soup and a rope. They only wanted to bring Jesper home.'],
 innebel:['The Mist Queen. She swallowed the “Lichtbringer” and kept the souls of its knights.','Ilsabe Varn, captain of the “Lichtbringer.” She took off her seal and saw whom she had been hunting. At night she counts the beds.'],
 inharms:['Grand Captain Reimund Harms commands the Order’s fleet. A polite man with tidy lists.','Grand Captain Reimund Harms. In his lists, children count as half, because they take up less room. He has never once miscounted.'],
 inmatrose:['A sailor of the Order’s fleet. He goes where he is sent.','A sailor of the Order’s fleet. He goes where he is sent and prefers not to ask what is below deck.'],
 invorsaenger:['The oldest of the sirens. Her song pulled a whole village into the sea.','The First Singer. She didn’t sink the village. She came after the flood and stayed, so that somebody would sing for the children of Glockenholm.']};
 for(const id in E)LORE[id].forEach((t,i)=>I18N_D[t]=E[id][i])}
wrEN({
 Klabauter:'Klabauter',Wrackkrebs:'Wreck Crab',Galionsgeist:'Figurehead Ghost',Nebelqualle:'Mist Jelly',Tangritter:'Kelp Knight','Ein Matrose der „Lichtbringer“':'A Sailor of the “Lichtbringer”','Die Nebelfürstin':'The Mist Queen',Nebelfürstin:'Mist Queen','Großkapitän Harms':'Grand Captain Harms',Ordensmatrose:'Order Sailor','Die Vorsängerin':'The First Singer','Das Boot bricht!':'The boat breaks!',
 '„Hihi! Schöner Beutel. War das deiner?“':'“Hee hee! Nice purse. Was that yours?”','*Er klopft mit dem Hammer gegen die Bordwand*':'*He taps his hammer against the hull*','„Dein Boot hat ein Loch. Noch nicht. Aber gleich!“':'“Your boat has a hole. Not yet. But any second now!”',
 '*Holz knirscht*':'*Wood creaks*','*Er zieht sich unter sein Boot zurück*':'*It retreats under its boat*','*Klack, klack*':'*Clack, clack*',
 '„Land in Sicht. Seht ihr es nicht?“':'“Land ahead. Can’t you see it?”','*Sie singt die Namen einer Mannschaft*':'*She sings the names of a crew*','*Farbe blättert von ihrer Wange*':'*Paint flakes from her cheek*',
 '*Es knistert leise*':'*A faint crackle*','*Der Schirm füllt sich mit Nebel*':'*Its bell fills with mist*','*Sie treibt näher, ohne sich zu bewegen*':'*It drifts closer without moving*',
 'Leg das ab, Junge! Es tut nicht weh!':'Take it off, lad! It doesn’t hurt!','Wir wollen dir nichts tun!':'We don’t want to hurt you!','Ich war einer von euch!':'I was one of you!',
 'Umkehren! Alle Schiffe! Das ist ein Befehl!':'Turn back! All ships! That is an order!','Da drin schlafen Kinder, Kael.':'There are children asleep in there, Kael.','Ich habe dir den Tisch gedeckt.':'I set a place for you at our table.',
 'Ordnung an Deck!':'Order on deck!','Ich führe eine Liste. Euer Name steht jetzt darauf.':'I keep a list. Your name is on it now.','Das ist nichts Persönliches. Das ist Schifffahrt.':'It’s nothing personal. It’s seamanship.',
 'Befehl ist Befehl!':'Orders are orders!','Ich will nur nach Hause.':'I just want to go home.','Für den Großkapitän!':'For the Grand Captain!',
 '„Du hörst nur dich.“':'“You only hear yourself.”','*Unter dem Wasser läuten Glocken*':'*Bells ring beneath the water*','„Dieses Lied hat hundert Namen. Ich kenne sie alle.“':'“This song has a hundred names in it. I know them all.”',
 'Der Mantel reißt. Darunter ist kein Leib, nur eine Uniformjacke des Ordens. »Ich zähle sie jede Nacht, Kael. Jede Nacht!«':'The cloak tears. Beneath it is no body, only a uniform coat of the Order. »I count them every night, Kael. Every night!«',
 'Harms zieht die Handschuhe aus und faltet sie. »Nun gut. Dann also ohne Protokoll.«':'Harms takes off his gloves and folds them. »Very well. Off the record, then.«','Das Wasser steigt bis an die Glockenstube. Jetzt singt nicht mehr nur sie.':'The water rises to the belfry. She is no longer the only one singing.',
 'Boie... die Laterne... mach sie aus...':'Boie... the lantern... put it out...','Nicht wecken... sie schlafen doch...':'Don’t wake them... they’re asleep...','Das... steht so nicht im Protokoll.':'That... is not what the record says.','*Der letzte Ton hängt noch lange in der Luft*':'*The last note hangs in the air for a long time*','„Du bist stark. Das ist nicht dasselbe wie still.“':'“You are strong. That is not the same as quiet.”',
 'Ilsabes Säbel':'Ilsabe’s Saber','Kleine Glocke von Nebelholm':'Little Bell of Nebelholm','Perle der Vorsängerin':'Pearl of the First Singer','Jespers Knoten':'Jesper’s Knot','Ring aus Strandgold':'Beach-Gold Ring'
});
// Fundsätze des Monsterbuchs
for(const id of['tangritter','innebel'])for(const z of MB_OPFER[id].z)I18N_D[z[0]]=z[1];
