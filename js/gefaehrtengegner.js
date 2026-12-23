// Sunseal · Figuren, Gegner und Kulissen zu den Kapiteln der Gefährten (Ablauf und Texte in gefaehrtenkapitel.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach reiterjagd.js, vor gefaehrtenkapitel.js).

/* ---------- Menschen ---------- */
Object.assign(LK,{
  almut:{hair:'#c8a070',hs:'long',fem:1,skin:'#d8a884',a:{t:'tunic',c:'#5a5238',trim:'#8a7a4a'},legs:'#3a3024'},
  runhild:{hair:'#a8522a',hs:'long',fem:1,skin:'#e6bc9a',a:{t:'leder',c:'#4a5648',trim:'#c0a060'},w:{t:'schwert',k:'gkarmbrust',c:'#8a5a34'},cape:'#5a3038',legs:'#2e2a26'},
  jutta:{hair:'#3a2a20',hs:'long',fem:1,skin:'#d8a47e',a:{t:'kette',c:'#8a92a4',trim:'#2b49b8',tab:'#2b49b8'},w:{t:'speer',c:'#c0c4d0'},legs:'#3a3444'},
  lennart:{hair:'#c07a3a',hs:'short',skin:'#f2c4a6',a:{t:'tunic',c:'#8a7a5a',trim:'#5a4a34'},legs:'#4a4238'},
  oskar:{hair:'#5a4638',hs:'short',beard:'#5a4638',skin:'#c8946c',a:{t:'leder',c:'#6a4a30',trim:'#a88a5a'},legs:'#3a3028'},
  grimbald:{hair:'#2a2628',hs:'short',beard:'#2a2628',skin:'#d0a488',a:{t:'leder',c:'#26222a',trim:'#6a5a4a'},w:{t:'axt',c:'#9aa0ac',big:1},cape:'#1a161c',legs:'#1e1a20'},
  feldschreiber:{hair:'#8a7a6a',hs:'short',skin:'#e8c4a4',a:{t:'robe',c:'#3a4a7a',trim:'#e0c070',sash:'#e0c070'}},
  balduin:{hair:'#7a5230',hs:'short',beard:'#7a5230',skin:'#e8b48e',a:{t:'robe',c:'#6a2a5a',trim:'#e0b040',sash:'#e0b040'},h:{t:'hut',c:'#4a1c40'},w:{t:'schwert',k:'gkgeldsack',c:'#a8804a'}},
  pia:{child:1,hair:'#d8a058',hs:'long',skin:'#f4d0b0',a:{c:'#f0ece0'},legs:'#f0ece0'},
  theda:{hair:'#9a96a0',hs:'long',fem:1,skin:'#e4c0a8',a:{t:'robe',c:'#e4e0d8',trim:'#7ab0e0',sash:'#4a78b0'},h:{t:'hut',c:'#e8e4dc'}}
});
Object.assign(NF,{
  almut:{f:'mittel',auge:'weich',iris:'#5a8a6a',alt:1,schal:'#7a5a3a'},
  runhild:{f:'pferd',auge:'schmal',iris:'#7a9a5a',narbe:1,schal:'#6a3a34',kette:'#e0a92c'},
  jutta:{f:'dutt',auge:'klar',iris:'#5a4a3a',freck:1},
  lennart:{f:'locken',auge:'rund',iris:'#5a90c0',freck:1},
  oskar:{f:'stoppel',bart:'voll',auge:'klein',iris:'#6a5a3a',breit:1},
  grimbald:{f:'glatze',bart:'schnauz',auge:'klein',iris:'#7a7a80',breit:2,braue:1.3,schal:'#c8a868'},
  feldschreiber:{f:'tonsur',auge:'klein',iris:'#5a5a7a',alt:1},
  balduin:{f:'locken',bart:'spitz',auge:'klein',iris:'#6a8a4a',breit:2,hut:'feder',feder:'#e0b040',band:'#e0b040',kette:'#ffd060',spott:1},
  pia:{f:'zoepfe',auge:'rund',iris:'#6a90c8'},
  theda:{f:'mittel',auge:'weich',iris:'#6a7a9a',alt:2,hut:'schleier',band:'#7ab0e0'}
});
for(const id of['almut','runhild','jutta','lennart','oskar','grimbald','feldschreiber','balduin','pia','theda'])nfAnmelden(id);
Object.assign(PORT,{'Runhild':'runhild','Reiterin Jutta':'jutta','Lennart':'lennart','Oskar':'oskar','Profos Grimbald':'grimbald','Feldschreiber':'feldschreiber','Balduin':'balduin','Pia':'pia','Schwester Theda':'theda','Lagerwache':'raeuber'});
// Das Heimweh und das Echo sprechen, ohne ins Bild zu laufen; die anderen bleiben nach dem Kampf stehen, weil die Szene weitergeht
AU_OHNE.add('Das Heimweh');
for(const id of['runhild','lennart','oskar','gkschatten1','gkschatten2','gkschatten3','theda','gkalmut'])AU_BLEIBT.add(id);
AU_WARTET.gkalmut='Ein Schatten. Er hat keine Augen';
AU_STICH.push(['Ein Schatten. Er hat keine Augen','',''],['Dann bläst der Schatten das Licht aus.','','#gkalmut:almut','geist'],['Dann geht er rückwärts ins Wasser','','#gkalmut:almut','geist'],
  ['Oskar nimmt sein Siegel ab','','#oskar:oskar,#lennart:lennart,#gkschatten1:fluechtling,#gkschatten2:mila,#gkschatten3:kind'],
  ['Balduin humpelt davon','','Balduin'],['Er hebt drei Stricke auf und geht nach hinten.','','Profos Grimbald'],['Sie geht an Brann vorbei. Er macht Platz.','','Runhild']);

// Armbrust: Schaft auf der schrägen Achse, davor der Bogen mit Sehne und Bolzen
SW_BILD.gkarmbrust=function(M,v){
  const h=smR(v.c,'#1a0c14'),s=smStahl;
  M.ds([[-5,0,1.5],[0,0,1.2],[13,0,1]],h,{rand:1,h:.56});M.ds([[-5,-.6,.9],[-7,-1.6,1.6]],h,{rand:1,h:.52});
  M.ds([[8.6,-9,.5],[11.4,-6,1],[12.8,0,1.4],[11.4,6,1],[8.6,9,.5]],s,{rand:1,h:.62});M.dl(8.6,-9,3.4,0,'#f0e8d8');M.dl(8.6,9,3.4,0,'#f0e8d8');
  M.dl(3.6,0,16,0,'#f4f0e0');M.dk(16.4,0,1,.8,s,{rand:1,h:.7});for(const e of[-1,1])M.dl(4,0,5.6,e*1.6,'#c84a3a');M.dk(2.4,1.4,.8,.8,smGold,{h:.6});
};
// Balduins Geldsack an einer Kette
SW_BILD.gkgeldsack=function(M,v){
  const r=smR(v.c,'#2a140c');for(let u=1;u<11;u+=2)M.dk(u,Math.sin(u)*.5,1,.8,smStahl,{rand:1,h:.6});
  M.dk(15.4,0,4.8,4.6,r,{rand:1,h:.56});M.ds([[11,-1.8,.7],[11.4,0,1],[11,1.8,.7]],smR('#c8342c'),{rand:1,h:.6});M.dl(14,-1.6,17,1.4,r[1]);
  for(const[a,b]of[[16.4,-2],[17.6,.4],[13.8,2]])M.dk(a,b,1.1,1,smGold,{rand:1,h:.66});
};

/* ---------- Das Echo: Nebel und Schilf, überall Münder ---------- */
LK.gkecho={mon:'gkecho',dog:1,body:'#5a8a80',dark:'#1a3a3c'};
GB_BILD.gkecho=function(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#58897f','#0c1a2c','#e0fff0'),f=gbRamp('#35605e','#081424','#a8e8d8'),sch=gbRamp('#7a8a4a','#14200e','#f0f0b0'),ne=['#a8d8d0','#7ab0ac'],lip=gbRamp('#b85a6a','#2a0c20','#ffd0c8'),k='#0a0612',ff=fr?1:0,X=st?5:hu?-3:0,w=sw?1.6:-1.4,auf=st||ca?1:0;
  const mund=(x,y,a,b,z=1)=>{const h=b*(zu?.25:1);M.k(x,y,a+1.3,h+1.3,lip);M.k(x,y,a,h,k,null,0);if(!zu&&z){for(let i=-1;i<=1;i++){M.p(x+i*a*.5-.4,y-h+.4,'#f8f0dc',1,h>2.4?2:1);if(h>3)M.p(x+i*a*.45,y+h-1.4,'#e0d4b8',1,1)}if(h>3)M.k(x+.6,y+h*.45,a*.5,h*.3,'#c84a62',null,0)}};
  // Nebel am Boden
  for(const[a,b,c]of[[12,57,3],[24,59,3.4],[38,60,3],[54,59,3.2],[66,57,2.4]])M.k(a+w,b,c*2.4,c*.8,ne[a%4?1:0],null,0);
  // Schilf im Rücken
  for(const[a,b,c,d]of[[25,44,14,12],[28,40,19,2],[31,38,27,-4],[24,48,9,24]]){M.kette([[a,b,1.6],[(a+c)/2+w,(b+d)/2,1.2],[c+w*1.5,d,.7]],sch);M.g(c+w*1.5,d,c+w*1.5-1,d+7,1.6,1.4,gbRamp('#7a4a2a','#1a0c10','#f0c080'))}
  // hinterer Arm aus nassem Tuch
  M.ruck(X*.5,q);if(ca)M.kette([[46,28,3.6],[58,20,2.8],[63,6,1.8]],f);else M.kette([[46,28,3.6],[57,36,2.8],[62,46,1.6]],f);
  {const[a,b]=ca?[63,6]:[62,46],s=ca?-1:1;for(const d of[-4,0,4])M.kette([[a,b,1.3],[a+d*.7,b+s*4,1],[a+d*1.2,b+s*9,.4]],f)}
  // Leib: eine Säule, die sich nach vorn neigt
  M.ruck(X*.4,0);M.v([[26,30],[48,26],[56,44],[60,59],[16,59],[22,44]],r,(x,y)=>(x+Math.round(Math.sin(y*.3)*3))%7===0?-.2:(x+y)%11===0?.1:0);
  for(const x of[20,29,38,47,55])M.kette([[x,56,2.6],[x-3+w,60,1.4],[x-7-ff*2+w,61,.5]],x%2?f:r,null,0);
  M.ruck(X*.7,q);M.k(37,28,12.4,10.6,r,GB_HAUT);M.kette([[42,24,8],[47,14,7],[50,6,6.6]],r,GB_HAUT);
  // viele kleine Münder, jeder singt für sich
  mund(30,50,3.2,1.4+ff*1.4);mund(43,53,2.6,2.6-ff*1.2);mund(34,37,3.8,2.2+ff);mund(47,42,3,1.8+(sw?1.4:0));mund(28,27,2.4,1.4+(sw?0:1.2));mund(23,56,2,1.2);
  // Kopf: nur ein riesiger Mund, darüber Haar aus Algen
  M.ruck(X,q+(ca?-3:0));for(const[a,b]of[[36,10],[34,18],[38,26],[42,30]])M.kette([[48,-2,3],[(48+a)/2-3,(b-2)/2,2.2],[a-ff+w*.6,b,.6]],gbRamp('#3a5a34','#0a180e','#b0d880'),null,0);
  M.k(53,4,10,10.4,r,GB_HAUT);M.kette([[45,-3,2],[53,-7,2.4],[61,-3,1.4]],gbRamp('#3a5a34','#0a180e','#b0d880'));
  const g=auf?8:4.4+ff*1.2;M.k(57,5,7.4,g+1.6,lip);M.k(57.6,5,5.8,g,k,null,0);
  if(!zu){for(let i=-2;i<=2;i++){M.v([[56.6+i*2.1,5-g*Math.sqrt(1-(i/3.2)**2)],[58.8+i*2.1,5-g*Math.sqrt(1-(i/3.2)**2)],[57.7+i*2.1,8-g]],'#f8f0dc');M.p(57+i*2,3.4+g*Math.sqrt(1-(i/3.2)**2),'#e4d8bc',1,2)}M.k(58,6+g*.5,3.6,g*.34,'#c84a62',null,0);M.p(57,5+g*.4,'#ff9aa8',3,1);
    // im Rachen noch ein Mund, ganz klein: Er singt Lyras Lied
    if(auf){M.k(58,3.4,2,1.6,lip,null,0);M.k(58,3.4,1.2,.9,k,null,0)}}
  // Schallringe
  if(auf)for(const[a,c]of[[8,'#d8fff0'],[13,'#8ae0d0'],[18,'#5aa8a8']])for(let t=-6;t<=6;t++)if((t+ff)%2)M.p(64+Math.cos(t*.13)*a,5+Math.sin(t*.13)*a*1.1,c);
  // vorderer Arm, die Hand am Ohr, das nicht da ist
  M.ruck(X,q);if(st){M.kette([[33,26,4],[48,33,3.2],[64,30,2.2]],r);for(const d of[-5,-1,3,7])M.kette([[64,30,1.5],[70,29+d*.8,1.1],[76,30+d*1.3,.4]],r)}
  else{M.kette([[32,25,4],[26,16,3.2],[36,3,2]],r);for(const d of[-3,0,3])M.kette([[36,3,1.4],[40+d*.3,1+d,1],[44,-1+d*1.5,.5]],r)}
  return M.aus(L);
};

/* ---------- Das Heimweh: ein gebeugter Riese aus blauem Glas und Tränen ---------- */
LK.heimweh={mon:'heimweh',dog:1,body:'#5a9ae0',dark:'#1c3a80'};
GB_BILD.heimweh=function(o,L,pose,fr,sw){
  const M=gbMal(1.04),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#5a98de','#101a4c','#f0fcff'),f=gbRamp('#3a68b4','#0c1240','#b8e0ff'),gl=gbRamp('#a8d8f8','#2a4a90','#ffffff'),tr=['#d8f4ff','#8ac8f8'],ff=fr?1:0,X=st?4:hu?-3:0,w=sw?1:-1,
    glas=(x,y)=>{const v=(x*2+y)%19;return v===0?.26:v===1?.16:v===9?-.14:0};
  // Tränensee
  for(const[a,b,c]of[[14,59,8],[34,60.4,13],[56,60,12],[70,59,5]])M.k(a,b,c,1.8,'#4a88d0',null,0);for(const[a,b,c]of[[12,58.6,4],[36,60,7],[58,59.4,6]])M.k(a+w,b,c,.7,tr[0],null,0);
  // Rücken mit Scherben der zersprungenen Gläser
  M.ruck(X*.4,q);for(const[a,b,c,d]of[[17,26,8,12],[22,16,15,1],[30,9,27,-7],[14,37,4,29]]){M.v([[a-3,b+3],[c,d],[a+4,b-1]],gl);M.ln(a,b,c+1,d+2,'#ffffff')}
  // hinterer Arm, eine winzige Kinderhand daran
  const hand=(x,y,ra,s=1)=>{M.k(x,y,2.6,2.4,ra);for(const[a,b]of[[2,-2.2],[3.2,-.4],[2.8,1.6]])M.g(x+s,y,x+a*s+s,y+b,.9,.8,ra)};
  if(ca){M.kette([[46,28,5],[60,22,4],[66,8,2.6]],f,glas);hand(66,5,f)}else{M.kette([[46,30,5],[60,38,4],[64,49,2.6]],f,glas);hand(65,51,f)}
  // Beine: Es sitzt wie ein Kind auf dem Boden
  M.kette([[40,50,7],[56,46,6],[60,57,4]],f,glas);M.k(63,58,5,2.6,f);
  // großer runder Leib
  M.k(33,40,18.6,19.4,r,glas);M.k(30,25,15,12.6,r,glas,0);M.kette([[36,54,7.4],[52,51,6.4],[55,58,4]],r,glas);M.k(58,59,5.6,2.6,r);M.p(61,58,r[1],1,2);
  // das erleuchtete Fenster in der Brust, darin jemand, der wartet
  const p=ff?'#ffe08a':'#ffd060';M.k(37,38,10,10.4,gbMix('#5a98de','#ffd890',.35),null,0);M.v([[30,30],[37,25],[44,30],[44,46],[30,46]],gbRamp('#5a4a6a','#140c2c','#c8a8c8'));M.v([[31.4,31],[37,27],[42.8,31],[42.8,44.6],[31.4,44.6]],p);
  M.v([[31.4,40],[42.8,40],[42.8,44.6],[31.4,44.6]],'#ffb04a');M.k(37,35.6,2,2.2,'#7a4a3a',null,0);M.v([[34.4,44.6],[35,38.4],[39,38.4],[39.8,44.6]],'#7a4a3a');M.ln(37,27,37,34,'#5a4a6a');M.ln(31.4,35,34,35,'#5a4a6a');M.ln(40,35,43,35,'#5a4a6a');M.p(33,29.6,'#fff8d8',2,1);
  // Kopf: gesenkt, viel zu groß, ein Kindergesicht
  M.ruck(X,q+(ca?-4:0));M.k(48,13,13.6,12.8,r,glas);M.kette([[38,4,3],[47,-1,3.4],[57,3,2]],gl);for(const[a,b]of[[41,-1],[47,-4],[53,-2]])M.kette([[a,b+3,1.8],[a-2-ff*.5,b-3,.5]],gl);
  M.k(40,17,2.6,3.2,f);
  // Augen voller Wasser, ein zitternder Mund
  if(zu){M.ln(48,13,52,14,r[0]);M.ln(56,14,60,13,r[0])}else for(const x of[50,58]){M.k(x,13,3,3.6,'#0e1a4a',null,0);M.k(x,14.4,2.2,1.8,'#6ab8ff',null,0);M.p(x-1.6,10.8,'#ffffff',2,2);M.p(x+1,15,tr[0])}
  M.ln(46.4,8.4,50,7,r[1]);M.ln(57,7,60.4,8.6,r[1]);
  if(st||ca){M.k(54.6,21,3.2,3,'#0e1a4a',null,0);M.k(55,22.4,1.8,1.1,'#c86a8a',null,0)}else M.kette([[52,21.4,.6],[54.4,20.2,.7],[57,21.4,.6]],r[0],null,0);
  // Tränen
  for(const[x,y]of[[49,18],[59,18],[48.4,24+ff*3],[60,26-ff*3],[47.6,33+ff*2]])M.k(x,y,1.2,1.8,tr[0],null,0);M.ln(49,16,48,30,tr[1]);M.ln(59,16,60,28,tr[1]);
  // vorderer Arm
  M.ruck(X,q);if(st){M.kette([[26,30,6],[44,40,5],[66,34,3]],r,glas);hand(69,34,r)}else if(ca){M.kette([[24,28,6],[16,14,4.6],[24,0,3]],r,glas);hand(25,-3,r);M.glut(40,-14+w,2.4+ff*.6,'#8ac8ff')}else{M.kette([[24,30,6],[22,46,5],[38,52,3]],r,glas);hand(41,52,r)}
  return M.aus(L);
};

/* ---------- Kulissen auf der Karte ---------- */
ORT_BILD.gksteg=function(R,x,y,e){
  // Bretter führen vom Ufer ins Wasser; nachts brennt eine Laterne
  for(const a of[1,12]){R(x+a,y+2,3,20,'#1a120e');R(x+a+1,y+2,1,18,'#6a5a44')}
  for(let i=0;i<5;i++){R(x-1,y-4+i*4,18,4,'#1a120e');R(x,y-4+i*4,16,3,i===2?'#a88458':i%2?'#7c7468':'#8a8276');R(x,y-4+i*4,16,1,i===2?'#c8a070':'#a8a094');R(x+2+i*3,y-3+i*4,2,1,'#4a4438')}
  R(x+14,y-10,2,9,'#1a120e');R(x+13,y-14,5,6,'#1a120e');const an=e.an,p=Math.sin(now/200)>.4;R(x+14,y-13,3,4,an?(p?'#ffe9a0':'#ffc84a'):'#3a4048');
  if(an){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.16;for(const r of[9,16,24]){g.fillStyle='#ffb040';g.beginPath();g.arc(x+15,y-11,r,0,7);g.fill()}g.restore()}
};
ORT_BILD.gkaushang=function(R,x,y){
  R(x+1,y+2,2,13,'#1a100c');R(x+13,y+2,2,13,'#1a100c');R(x-2,y-10,20,15,'#1a100c');R(x-1,y-9,18,13,'#7a5434');R(x-1,y-9,18,1,'#a87a4c');
  R(x+1,y-7,5,6,'#d8ccb0');R(x+11,y-7,4,7,'#c8bca0');R(x+2,y-5,3,1,'#6a5a4a');R(x+12,y-5,2,1,'#6a5a4a');
  // das Blatt ohne Stempel
  R(x+5,y-6,7,9,'#f8f0dc');R(x+6,y-4,5,1,'#3a2a24');R(x+6,y-2,4,1,'#3a2a24');R(x+6,y,5,1,'#b03028');R(x+8,y-7,1,2,'#c0c4d0');
  const p=.5+.5*Math.sin(now/500);g.save();g.globalAlpha=p;R(x+13,y-11,1,3,'#ffffff');R(x+12,y-10,3,1,'#ffffff');g.restore();
};
ORT_BILD.gkkreuze=function(R,x,y){
  // drei Reihen kleiner Kreuze; eines steht abseits
  for(let j=0;j<3;j++)for(let i=0;i<8;i++){const X=x-18+i*5+(j%2)*2,Y=y-4+j*7;R(X-1,Y+5,4,1,'#a8b8d0');R(X,Y-1,2,7,'#2a1a14');R(X-1,Y,4,2,'#2a1a14');R(X,Y-1,1,6,(i+j)%3?'#a87a4c':'#8a623a');R(X-1,Y,3,1,'#c89a68')}
  const w=gkW('brann')===1&&gkN('brann')>=4;R(x+30,y+10,5,1,'#a8b8d0');R(x+31,y+1,3,9,'#2a1a14');R(x+29,y+3,7,3,'#2a1a14');R(x+32,y+1,1,8,w?'#e0b880':'#7a5030');R(x+30,y+4,5,1,w?'#f0d0a0':'#a87a4c');
};
ORT_BILD.gkstand=function(R,x,y,e){
  // Tisch über zwei Felder, gestreiftes Dach
  R(x-1,y+13,36,3,'rgba(20,16,32,.35)');for(const a of[0,31]){R(x+a,y-16,3,31,'#1a100c');R(x+a+1,y-16,1,30,'#8a6238')}
  R(x-1,y+3,36,10,'#1a100c');R(x,y+4,34,8,'#7a4a30');R(x,y+4,34,2,'#b07a4a');
  for(let i=0;i<9;i++){R(x-3+i*4.5,y-22,5,8,'#1a100c');R(x-3+i*4.5,y-21,4.5,6,i%2?'#e8dcc0':'#7a2a5a');R(x-3+i*4.5+1,y-15,3,2,i%2?'#c8bca0':'#5a1c44')}R(x-3,y-22,41,1,'#1a100c');
  if(e.leer){for(let i=0;i<11;i++)R(x+3+i*2.6,y+4,1,2,'#3a1c14');R(x+26,y+12,4,2,'#5a3a2a');return}
  R(x+3,y-1,1,5,'#d8dce6');R(x+2,y-3,3,3,'#f0f4fa');R(x+7,y-1,1,5,'#d8dce6');R(x+6,y-3,3,3,'#f0f4fa');       // Löffel
  R(x+11,y+1,4,3,'#8a4a34');R(x+16,y+1,4,3,'#8a4a34');R(x+11,y,2,1,'#c87a5a');R(x+16,y,2,1,'#c87a5a');          // Kinderschuhe
  R(x+22,y+3,9,1,'#1a100c');R(x+23,y-1,6,3,'#d8a860');R(x+28,y-4,3,4,'#d8a860');R(x+30,y-3,1,1,'#1a100c');R(x+22,y-2,2,3,'#7a4a2a');R(x+24,y+2,1,2,'#a87a3a');R(x+28,y+2,1,2,'#a87a3a'); // Schaukelpferd
};
ORT_BILD.gkkisten=function(R,x,y){
  const k=(X,Y,w,h)=>{R(X-1,Y-1,w+2,h+2,'#1a100c');R(X,Y,w,h,'#a8804e');R(X,Y,w,1,'#d0a870');R(X,Y+h-2,w,2,'#7a5630');for(let i=3;i<w;i+=4)R(X+i,Y+1,1,h-2,'#7a5630');R(X+2,Y+3,w-4,3,'#e8dcc0');R(X+3,Y+4,w-7,1,'#3a2a24')};
  R(x-10,y+13,38,3,'rgba(20,16,32,.35)');k(x-9,y+2,14,12);k(x+8,y+2,16,12);k(x-2,y-10,15,11);
  R(x+12,y-13,14,14,'#1a100c');R(x+13,y-12,12,12,'#4a6a7a');R(x+13,y-12,12,2,'#7a9aa8');R(x+16,y-8,1,8,'#34505e');R(x+21,y-8,1,8,'#34505e');
  const p=.5+.5*Math.sin(now/500);g.save();g.globalAlpha=p;R(x+4,y-14,1,3,'#ffffff');R(x+3,y-13,3,1,'#ffffff');g.restore();
};
ORT_BILD.gkglaeser=function(R,x,y){
  R(x-1,y-20,18,35,'#120a1c');for(let j=0;j<4;j++){R(x,y-19+j*8.5,16,7,'#241834');R(x,y-13+j*8.5,16,2,'#5a4434');
    for(let i=0;i<4;i++){const p=.55+.45*Math.sin(now/500+i*1.7+j*2.3);R(x+1+i*4,y-17+j*8.5,3,4,'#2a4a90');g.save();g.globalAlpha=p;R(x+1+i*4,y-16+j*8.5,3,3,(i+j)%4?'#6ab8ff':'#ffd890');g.restore();R(x+1+i*4,y-17+j*8.5,1,1,'#ffffff')}}
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.1+.03*Math.sin(now/600);for(const r of[14,24,34]){g.fillStyle='#4a90ff';g.beginPath();g.arc(x+8,y-3,r,0,7);g.fill()}g.restore();
};

/* ---------- Gegner ---------- */
Object.assign(EN,{
  gkecho:{boss:1,real:1,lvS:1,n:'Das Echo',tn:'Das Echo',look:'gkecho',hp:820,atk:22,def:10,mag:25,spd:11,xp:380,g:0,wk:'feuer',rs:'eis',lines:['Komm ins Bett, es ist spät... spät... spät...','Bist du das, Lyra? Bist du das, Lyra?','Hierher! Hierher! Hierher!']},
  runhild:{boss:1,human:1,lvS:1,n:'Runhild',tn:'Runhild',look:'runhild',hp:860,atk:28,def:11,mag:8,spd:15,xp:400,g:0,lines:['Hinter Euch ist Platz. Hinter uns war keiner.','Sieben Löcher im Gürtel. Ich zähle immer noch.','Steht still. Das könnt Ihr doch so gut!']},
  grimbald:{boss:1,human:1,lvS:1,n:'Profos Grimbald',tn:'Profos Grimbald',look:'grimbald',hp:900,atk:28,def:14,mag:6,spd:8,xp:420,g:0,wk:'feuer',lines:['Ich habe noch fünf Seile übrig.','Ordnung muss sein. Meine Ordnung.','Zwanzig Jahre, Hauptmann. Keiner hat je nachgezählt.']},
  balduin:{boss:1,human:1,lvS:1,n:'Balduin',tn:'Balduin',look:'balduin',hp:900,atk:28,def:11,mag:18,spd:10,xp:380,g:0,wk:'eis',lines:['Vorsicht, das ist Ware!','Alles hat seinen Preis, junge Dame!','Ich habe niemandem etwas getan! Ich habe nur aufgeräumt!']},
  heimweh:{boss:1,real:1,lvS:1,n:'Das Heimweh',tn:'Das Heimweh',look:'heimweh',hp:1040,atk:23,def:12,mag:31,spd:9,xp:440,g:0,wk:'feuer',rs:'eis',lines:['Wann holt ihr mich ab?','Ich war auch brav.','Ist Mama schon da?']}
});
Object.assign(LORE,{
  gkecho:['Ein Dämon des Irrmoors. Er lockt Reisende mit den Stimmen ihrer Lieben ins Wasser.','Ein Wesen ohne eigene Stimme. Es sammelt, was über das Moor gerufen wird. Die meisten haben ihre Kinder gerufen.'],
  runhild:['Eine Kopfgeldjägerin mit der Marke des Ordens. Zuverlässig, teuer, wortkarg.','Runhild aus Erlenbruch. Sie war elf, als die Brücke gesperrt war. Sie ist geschwommen.'],
  grimbald:['Der Profos der Sonnenburg. Er sorgt für Zucht und Recht im Heer des Königs.','Grimbald. Seine Urteile brauchten drei Unterschriften. Er hat zwanzig Jahre lang nur seine eigene abgegeben.'],
  balduin:['Ein angesehener Händler aus Aurenhall. Er versorgt die Siedler mit günstigem Hausrat.','Balduin räumte die Häuser leer, nachdem der Orden dort war. Er hat alles sauber aufgeschrieben. Nur gefragt hat er nie.'],
  heimweh:['Eine Schwäche der Novizen. Das Licht nimmt sie am ersten Tag von ihnen.','Vierzig Kinder und alles, was sie vermissen. Schwester Theda hat es in Gläser gefüllt, damit nachts Ruhe ist.']
});
Object.assign(FAEH,{
  gkecho:[{gross:1,n:['Hundert Stimmen','A Hundred Voices'],a:'alle',mag:1,m:1.35,fx:'welle',c:['#b8fff0','#4a9a98'],v:['holt mit allen Mündern Luft.','draws breath with every mouth.']},
    {n:['Gestohlenes Lied','Stolen Song'],a:'stat',alle:1,st:['schlaf',.35,2],fx:'noten',c:['#c8fff0']},
    {n:['Nachhall','Reverberation'],a:'wurf',mag:1,m:.7,mal:2,fx:'welle',c:['#8ae0d0','#d8fff0']},
    {n:['Nasser Griff','Wet Grip'],a:'hieb',m:1.2,b:['schwach',2],fx:'haende',c:['#58897f']},
    {n:['Stimme verschlucken','Swallow the Voice'],a:'wurf',mag:1,m:.9,sauge:.4,ph:2,c:['#ff9aa8','#4a9a98']}],
  runhild:[{gross:1,n:['Vierunddreißig Bolzen','Thirty-Four Bolts'],a:'alle',m:1.4,fx:'hieb',c:['#ffd890','#c84a3a'],v:['spannt die Armbrust und flüstert Namen.','winds her crossbow and whispers names.']},
    {n:['Gezielter Schuss','Aimed Shot'],a:'wurf',m:1.35,c:['#f4f0e0','#c84a3a']},
    {n:['Netz und Haken','Net and Hook'],a:'stat',b:['schwach',2],fx:'netz',c:['#c8b890']},
    {n:['Das Ziel im Blick','Eyes on the Mark'],a:'selbst',b:['atk',2],g:.6,c:['#ffd890']},
    {n:['Brandbolzen','Fire Bolt'],a:'wurf',m:1.1,st:['blind',.35,2],ph:2,fx:'feuer',c:['#ff8a40','#ffe07a']}],
  grimbald:[{gross:1,n:['Kurzer Prozess','Summary Justice'],a:'hieb',m:2.3,fx:'wucht',c:['#e8d8b0','#3a2a2a'],v:['misst mit den Augen einen Hals.','measures a neck with his eyes.']},
    {n:['Strick um die Beine','Rope Around the Legs'],a:'hieb',m:.8,b:['schwach',2],fx:'hieb',c:['#c8a868']},
    {n:['Beilhieb','Axe Blow'],a:'hieb',m:1.35,fx:'wucht',c:['#c0c4d0']},
    {n:['Die Hand am Gesetz','A Hand on the Law'],a:'selbst',b:['def',2],g:.6,c:['#8a8090']},
    {n:['Alle in einem Zug','All in One Go'],a:'alle',m:.8,ph:2,fx:'hieb',c:['#e8d8b0']}],
  balduin:[{gross:1,n:['Alles muss raus','Everything Must Go'],a:'alle',m:1.35,fx:'wucht',c:['#ffd060','#a8804a'],v:['zieht die Plane von den Kisten.','pulls the tarp off the crates.']},
    {n:['Schwerer Geldsack','Heavy Purse'],a:'hieb',m:1.3,fx:'wucht',c:['#ffd060']},
    {n:['Asche aus der Wiege','Ash from the Cradle'],a:'wurf',m:.6,st:['blind',.8,2],fx:'staub',c:['#8a8488','#4a4448']},
    {n:['Kleiner Nachlass','A Small Discount'],a:'heil',h:.1,max:2,c:['#9fff9f']},
    {n:['Aushilfen rufen','Call the Help'],a:'ruf',wer:['bandit'],max:1,ph:2,g:2,c:['#8a6a4a']}],
  heimweh:[{gross:1,n:['Wann holt ihr mich ab?','When Are You Coming?'],a:'alle',mag:1,m:1.4,fx:'flut',c:['#8ac8ff','#2a4a90'],v:['holt tief Luft und fängt an zu weinen.','takes a deep breath and starts to cry.']},
    {n:['Kleine Hände','Little Hands'],a:'hieb',m:1.25,b:['schwach',2],fx:'haende',c:['#8ac8ff']},
    {n:['Scherbenregen','Rain of Glass'],a:'alle',m:.75,fx:'eis',c:['#d8f4ff','#8ac8ff']},
    {n:['Gutenachtlied','Good-Night Song'],a:'stat',alle:1,st:['schlaf',.35,2],fx:'noten',c:['#ffe8b0']},
    {n:['Licht im Fenster','Light in the Window'],a:'heil',h:.09,max:2,ph:2,c:['#ffd890']}]
});
Object.assign(PHASE,{
  gkecho:['Das Echo schluckt den Nebel. Jetzt singen alle Münder dasselbe Lied, jeder ein bisschen später.'],
  runhild:['Runhild wirft den Mantel ab. »Elf Jahre alt war ich! Steht mir gefälligst im Weg!«'],
  grimbald:['Grimbald spuckt aus und legt die Marke ab. »Jetzt ganz ohne Papier.«'],
  balduin:['Balduin kippt eine Kiste um. Kinderschuhe rollen über den Sand. »Seht Ihr, was Ihr anrichtet?«'],
  heimweh:['Das Licht im Fenster flackert. Das Heimweh umklammert seine Knie und wird größer statt kleiner.']});
Object.assign(BOSSRUF,{
  gkecho:['Mama? ... Mama? ... Mama?','...nur bis morgen... morgen... morgen...'],
  runhild:['Meine Mutter hatte Euch einen Ring angeboten!','Dann geht doch vorbei... Alle gehen immer vorbei...'],
  grimbald:['Das Gesetz bin ich, sobald der Hauptmann wegsieht!','Ihr... Ihr habt wirklich nachgezählt...'],
  balduin:['Dreihundert Löffel! Wisst Ihr, wie lange man daran putzt?','Nicht das Buch! Nehmt alles, nur nicht das Buch!'],
  heimweh:['Ich will nicht hierbleiben!','Es riecht... nach Zuhause...']});
Object.assign(BA_FARBE,{gkecho:['#b8fff0','#0e3238'],runhild:['#ffc878','#4a1c1c'],grimbald:['#e8d8b0','#1c161c'],balduin:['#ffd060','#4a1c40'],heimweh:['#a8d8ff','#14225a']});

/* ---------- Szenen der angekündigten Angriffe ---------- */
const gkRing=(x,y,r,c,a,b=3)=>{if(r<=0||a<=0)return;g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.ellipse(x,y,r,r*.62,0,0,7);g.stroke()};
Object.assign(BA_BILD,{
  gkecho:{
    // Im Nebel öffnen sich Münder über das ganze Bild. Die Schallwellen laufen in der Mitte der Gruppe zusammen
    async 'Hundert Stimmen'(e,z){
      const P=Array.from({length:26},(_,i)=>[(i*61)%330-4,8+(i*37)%78,5+(i*13)%6,i*.7]);
      const mund=(x,y,r,o)=>{ulVieleck(Array.from({length:14},(_,i)=>[x+Math.cos(i*.449)*(r+2),y+Math.sin(i*.449)*(r*o+2)]),'#a84a5c');ulVieleck(Array.from({length:14},(_,i)=>[x+Math.cos(i*.449)*r,y+Math.sin(i*.449)*r*o]),'#0a0612');if(o>.3){g.fillStyle='#f4ecd8';for(let i=-1;i<2;i++)g.fillRect(Math.round(x+i*r*.5-1),Math.round(y-r*o*.86),2,2)}};
      ulBuehne(4000,['#04100f','#123a3c','#4a8a80'],['#1c3a30','#06120e'],(k,a)=>{ulMond(52,26,15,a,['#d8fff0','#9ad0c0','#6ae0c8']);baWolken('#5a9a90',a*.5,9,18,20);
        for(const[x,y,r,p]of P){const q=ulK(k,.06+p*.012,.2+p*.012);if(q<=0)continue;g.globalAlpha=a*q*.95;mund(x,y,r*q,k<.42?.12+.1*Math.sin(now/300+p):.75+.25*Math.sin(now/70+p))}g.globalAlpha=a});
      await baLaden(e,'#b8fff0',1150);const[cx,cy]=ulPC(e);
      for(let i=0;i<7;i++)ulBild(900,k=>{g.save();g.globalCompositeOperation='lighter';const q=EASE.i(k),x=cx+18+(z.mx-cx)*q,y=cy-14+(z.my-10-cy)*q;gkRing(x,y,10+q*44,i%2?'#ffffff':'#8ae8d8',ulA(k,.1,.2)*.9,4-q*2);g.restore()},0,i*105);
      for(let i=0;i<14;i++)ulBild(700,k=>{const[x,y]=P[i],q=EASE.i(k);g.save();g.globalCompositeOperation='lighter';gkRing(x+(z.mx-x)*q,y+(z.my-20-y)*q,5+(1-q)*9,'#b8fff0',ulA(k,.15,.15)*.7,2);g.restore()},0,300+i*30);
      shake(5,900*spdF());await sleep(960);baEin(z,z.mx,z.my,'#b8fff0',['#ffffff','#8ae8d8','#4a9a98'],17,'#d8fff4');
      for(let i=0;i<4;i++)ulBild(850,k=>{g.save();g.globalCompositeOperation='lighter';gkRing(z.mx,z.my-14,EASE.o(k)*(150-i*18),'#8ae8d8',(1-k)*.8,5-i);g.restore()},0,i*110);
      ulRisse(z.mx,z.my,1100,'#6ae0c8',9,110);await sleep(1150)}},
  runhild:{
    // Eine Brücke im Abendrot, darauf Menschen, die nicht hinüberkommen. Für jeden fliegt ein Bolzen
    async 'Vierunddreißig Bolzen'(e,z){
      ulBuehne(4200,['#1a0c18','#7a2c30','#f09a50'],['#3a4a6a','#101828'],(k,a)=>{ulBerge('#3a1c28',30,.7,a);g.globalAlpha=a;const y0=UL_BODEN-22;
        g.fillStyle='#1a0e14';g.fillRect(-60,y0,W+120,5);for(let x=-10;x<W+20;x+=46){g.fillRect(x,y0,6,24);ulVieleck([[x+6,y0+5],[x+18,y0+5],[x+6,y0+16]],'#1a0e14')}for(let x=-20;x<W+20;x+=11)g.fillRect(x,y0-8,1,8);g.fillRect(-60,y0-9,W+120,1);
        for(let i=0;i<17;i++){const h=i%4===2?6:10,x=22+i*9+Math.sin(now/260+i*2),y=y0-h-(Math.floor(now/200+i)%2);g.fillStyle='#120810';g.fillRect(Math.round(x),Math.round(y),4,h);g.fillRect(Math.round(x),Math.round(y-4),4,4);g.fillStyle='#ffb060';g.fillRect(Math.round(x),Math.round(y-4),1,h+2)}
        g.fillStyle='#0a060c';g.fillRect(196,y0-19,11,19);g.fillRect(198,y0-25,7,6);g.fillRect(190,y0-17,24,4);// einer steht im Weg
        for(let i=0;i<8;i++){g.globalAlpha=a*.4;g.fillStyle='#ffb070';g.fillRect((i*47+now/30)%340-10,UL_BODEN+8+i%4*9,20,1)}g.globalAlpha=a});
      await baLaden(e,'#ffc878',1000,'wind');e.pose='strike';const[cx,cy]=ulPC(e);
      const bolz=(x0,y0,x1,y1,ms,w)=>ulBild(ms,k=>{const q=EASE.i(Math.min(1,k*1.5)),v=Math.atan2(y1-y0,x1-x0);g.save();g.translate(x0+(x1-x0)*q,y0+(y1-y0)*q);g.rotate(v);g.globalAlpha=1-ulK(k,.8,1);if(q<1){g.fillStyle='#ffd89066';g.fillRect(-46,-1,34,2)}g.fillStyle='#2a1410';g.fillRect(-13,-2,16,4);g.fillStyle='#e8c890';g.fillRect(-12,-1,14,2);ulVieleck([[2,-3],[9,0],[2,3]],'#f4f8ff');g.fillStyle='#d8483a';g.fillRect(-14,-3,4,2);g.fillRect(-14,1,4,2);g.restore()},0,w);
      for(let i=0;i<34;i++){const h=i%3;bolz(h?cx+16:-20+i*5,h?cy-6:-30,z.mx-34+(i*29%72),z.my-34+(i*17%42),440,i*26);if(i%6===0)setTimeout(()=>{if(B)sfx('hit')},(i*26+250)*spdF())}
      await sleep(640);shake(6,600*spdF());await sleep(420);baEin(z,z.mx,z.my,'#ffc878',['#ffd890','#c84a3a','#8a5a34','#ffffff'],15,'#ffe8c0');
      for(let i=0;i<11;i++)ulBild(1200,k=>{const x=z.mx-42+i*8.4,y=z.my-4+(i*7%14);g.save();g.globalAlpha=1-ulK(k,.7,1);g.translate(x,y);g.rotate(-.5+(i*.37%1));g.fillStyle='#2a1410';g.fillRect(-2,-17,4,17);g.fillStyle='#e8c890';g.fillRect(-1,-16,2,16);g.fillStyle='#d8483a';g.fillRect(-3,-17,2,4);g.fillRect(1,-17,2,4);g.restore()},i%2);
      await sleep(1150)}},
  grimbald:{
    // Der Richtplatz im Morgengrauen: Drei Unterschriften leuchten auf, zwei davon reißt er mittendurch
    async 'Kurzer Prozess'(e,z){
      ulBuehne(4100,['#0c0a10','#3a3038','#a89080'],['#4a4038','#14100e'],(k,a)=>{baWolken('#1c181e',a*.8,8,40);ulBerge('#1a161c',18,2,a);g.globalAlpha=a;g.fillStyle='#0c080c';g.fillRect(30,18,5,UL_BODEN-18);g.fillRect(150,18,5,UL_BODEN-18);g.fillRect(24,14,138,5);
        for(let i=0;i<5;i++){const x=48+i*22,s=Math.sin(now/700+i)*4,l=26+i%2*4;g.strokeStyle='#c8a868';g.lineWidth=1.6;g.beginPath();g.moveTo(x,19);g.lineTo(x+s,19+l);g.stroke();g.beginPath();g.ellipse(x+s,25+l,3.6,6,0,0,7);g.stroke()}
        // das Urteil
        const q=EASE.o(ulK(k,.06,.2)),r=ulK(k,.36,.5);if(q>0&&r<1){g.save();g.globalAlpha=a*(1-ulK(k,.44,.52));for(const s of[-1,1]){g.save();g.translate(232+s*r*26,44+r*r*40);g.rotate(s*r*.5);g.scale(q,q);g.beginPath();g.rect(s<0?-40:0,-40,40,90);g.clip();g.fillStyle='#1a100c';g.fillRect(-27,-33,54,66);g.fillStyle='#f0e4c8';g.fillRect(-25,-31,50,62);g.fillStyle='#8a7a64';for(let i=0;i<6;i++)g.fillRect(-19,-24+i*5,30+i*7%9,1);g.strokeStyle='#5a1420';g.lineWidth=1.4;for(let i=0;i<3;i++)if(k>.14+i*.05){g.globalAlpha*=i?.45:1;g.beginPath();g.moveTo(-18,10+i*7);for(let j=1;j<9;j++)g.lineTo(-18+j*4,10+i*7+(j%2?-3:2));g.stroke()}g.restore()}g.restore()}g.globalAlpha=a});
      await baLaden(e,'#e8d8b0',1500,'wind');
      // der Strick fliegt, dann das Beil
      const[cx,cy]=ulPC(e);ulBild(900,k=>{const q=EASE.o(ulK(k,0,.4)),x=cx+(z.tx-cx)*q,y=cy+(z.ty-20-cy)*q-Math.sin(q*3.1)*26;g.save();g.globalAlpha=1-ulK(k,.86,1);for(const[c,b]of[['#2a1a10',4],['#d8b878',2]]){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.moveTo(cx+10,cy-4);g.quadraticCurveTo((cx+x)/2,(cy+y)/2+24*(1-q)-20,x,y);g.stroke();g.beginPath();g.ellipse(x,y+4,9-q*2,5,0,0,7);g.stroke()}g.restore()});
      await sleep(430);await baHin(e,z.tx-36,z.ty,240,EASE.i);await anim(280,k=>{e.oy=z.ty-eF(e)[1]-40*k},EASE.o);
      ulBild(560,k=>{const q=Math.min(1,k*3.4),a=1-ulK(k,.4,1);g.save();g.globalCompositeOperation='lighter';for(const[l,c,al]of[[24,'#7a2020',.5],[13,'#e8d8b0',.8],[5,'#ffffff',1]]){g.globalAlpha=a*al;g.strokeStyle=c;g.lineWidth=l*(1-k*.6);g.beginPath();g.arc(z.tx-34,z.ty-26,58,-1.9,-1.9+q*2.7);g.stroke()}g.restore()});
      e.pose='strike';await anim(110,k=>{e.oy=z.ty-eF(e)[1]-40*(1-k)},EASE.i);baEin(z,z.tx,z.ty,'#e8d8b0',['#e8d8b0','#c8a868','#5a4a40','#ffffff'],20,'#fff0d8');ulRisse(z.tx,z.ty,1300,'#e8c080',11,120);
      ulBild(1300,k=>{g.save();for(let i=0;i<14;i++){g.globalAlpha=(1-k)*.95;const x=z.tx-60+i*9+Math.sin(k*9+i)*9,y=z.ty-86+k*(70+i*6%30);g.translate(x,y);g.rotate(k*6+i);g.fillStyle='#f0e4c8';g.fillRect(-2,-3,5,6);g.rotate(-k*6-i);g.translate(-x,-y)}g.restore()});await sleep(950);await baHeim(e,420)}},
  balduin:{
    // Die Plane fliegt fort: Hausrat aus vielen Dörfern türmt sich auf und stürzt über die Gruppe
    async 'Alles muss raus'(e,z){
      const D=[(x,y)=>{g.fillStyle='#d8dce6';g.fillRect(x-1,y-2,2,12);ulKreis(x,y-4,4,'#f4f8ff',g.globalAlpha)},// Löffel
        (x,y)=>{ulVieleck([[x-7,y-2],[x-3,y-6],[x,y-1],[x+7,y+1],[x+7,y+5],[x-7,y+5]],'#8a4a34');g.fillStyle='#d88a5a';g.fillRect(x-6,y-3,4,2)},// Schuh
        (x,y)=>{ulVieleck([[x-11,y-4],[x+11,y-4],[x+8,y+6],[x-8,y+6]],'#7a5230');g.fillStyle='#c89a60';g.fillRect(x-10,y-4,20,2);g.strokeStyle='#4a2e1a';g.lineWidth=2;g.beginPath();g.arc(x,y-1,11,.5,2.64);g.stroke()},// Wiege
        (x,y)=>{ulVieleck([[x-6,y-8],[x+6,y-8],[x+7,y+7],[x-7,y+7]],'#a8804e');g.fillStyle='#e8dcc0';g.fillRect(x-4,y-3,8,4)},// Kiste
        (x,y)=>{ulKreis(x,y,6,'#c87a3a',g.globalAlpha);g.fillStyle='#ffd8a0';g.fillRect(x-4,y-4,3,2);g.strokeStyle='#5a3018';g.lineWidth=1.5;g.beginPath();g.arc(x,y-6,5,Math.PI,0);g.stroke()}];// Kessel
      ulBuehne(4000,['#100a1c','#3a2450','#c88a58'],['#8a7450','#2a1e18'],(k,a)=>{baHaeuser('#140c1c',a);const q=EASE.o(ulK(k,.08,.3));for(let i=0;i<30;i++){const r=i%10,l=Math.floor(i/10),x=20+r*15+l*7,y=UL_BODEN+4-l*13-r%3*3+(1-q)*90;g.globalAlpha=a*(k>.42?1-ulK(k,.42,.5):1);D[(i*7)%5](x,y)}g.globalAlpha=a});
      const[cx,cy]=ulPC(e);ulBild(900,k=>{const q=EASE.o(k);g.save();g.globalAlpha=1-ulK(k,.7,1);g.translate(cx+10-q*70,cy-30-q*70);g.rotate(-q*1.1);const w=Math.sin(now/60)*4;ulVieleck([[-34,-8+w],[0,-14],[34,-6-w],[28,16+w],[0,10],[-30,18-w]],'#4a6a7a');ulVieleck([[-34,-8+w],[0,-14],[34,-6-w],[30,-1],[0,-6],[-30,0]],'#8ab0c0');g.restore()},0,150);
      await baLaden(e,'#ffd060',1250);e.pose='strike';shake(7,1100*spdF());
      for(let i=0;i<34;i++){const x1=z.mx-46+(i*31%96),y1=z.my-2+(i*11%16)-6,f=D[i%5],v=(i%2?1:-1)*(4+i%5);ulBild(900,k=>{const q=EASE.i(Math.min(1,k/.6)),p=ulK(k,.6,1),x=x1-110*(1-q)+p*v*4,y=y1-190*(1-q)-Math.sin(p*3.14)*14;g.save();g.globalAlpha=1-ulK(k,.88,1);g.translate(x,y);g.rotate((q*2+p)*v*.3);f(0,0);g.restore()},0,i*28)}
      await sleep(800);baEin(z,z.mx,z.my,'#ffd060',['#a8804e','#e8dcc0','#ffd060','#8a4a34'],18,'#fff0c8');await sleep(1250)}},
  heimweh:{
    // Nacht im Schlafsaal: vierzig Betten, ein Fenster mit Licht, das immer weiter wegrückt. Dann steigt die Flut
    async 'Wann holt ihr mich ab?'(e,z){
      ulBuehne(4500,['#04061c','#14265c','#3a6ab0'],['#2a4a80','#081030'],(k,a)=>{ulSternhimmel(a*.7);const q=EASE.io(ulK(k,.02,.5)),s=1.9-q*1.45,x=236,y=46;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);for(const r of[40,28,18])ulKreis(0,0,r,'#ffc860',a*.12);g.globalAlpha=a;ulVieleck([[-17,30],[-17,-14],[0,-27],[17,-14],[17,30]],'#2a1c30');ulVieleck([[-13,16],[-13,-11],[0,-21],[13,-11],[13,16]],'#ffe08a');g.fillStyle='#8a5040';ulKreis(0,-2,4,'#8a5040',a);g.fillRect(-5,2,10,14);g.fillStyle='#2a1c30';g.fillRect(-1,-21,1,15);g.fillRect(-13,-6,8,1);g.fillRect(5,-6,8,1);g.restore();
        for(let j=0;j<2;j++)for(let i=0;i<11;i++){const X=-8+i*30+j*14,Y=UL_BODEN-7+j*8;g.globalAlpha=a*.95;g.fillStyle='#0a1030';g.fillRect(X,Y-9,3,14);g.fillRect(X,Y-1,22,6);g.fillStyle=j?'#c8d8f8':'#8aa4d8';g.fillRect(X+3,Y-3,18,4);ulKreis(X+7,Y-4,2.6,'#e8c8a8',a);if(k>.3){const t=(now/500+i*.37+j*.5)%1;g.globalAlpha=a*(1-t);g.fillStyle='#d8f4ff';g.fillRect(X+8,Math.round(Y-3+t*8),1,2)}}g.globalAlpha=a});
      await baLaden(e,'#a8d8ff',1700);
      // Tränen fallen, dann rollt die Welle
      const[cx,cy]=ulPC(e);for(let i=0;i<22;i++)ulBild(560,k=>{const x=cx-16+(i*17%44),y=cy-22+EASE.i(k)*62;g.save();g.globalAlpha=1-ulK(k,.8,1);ulKreis(x,y,2.6,'#d8f4ff',g.globalAlpha);ulVieleck([[x-2,y-1],[x+2,y-1],[x,y-8]],'#d8f4ff');g.restore()},0,i*26);
      await sleep(520);shake(8,1300*spdF());
      for(const[d,c,h,v]of[[0,'#1c3a80',64,0],[60,'#4a8ad8',52,1],[120,'#a8dcff',38,2]])ulBild(1500,k=>{const q=EASE.io(ulK(k,0,.72)),X=cx-60+(W+110-cx)*q,a=.82*(1-ulK(k,.78,1));g.save();g.globalAlpha=a;const P=[[-60,H+60],[-60,UL_BODEN+22]];for(let x=-60;x<=X;x+=8){const u=Math.max(0,1-(X-x)/120);P.push([x,UL_BODEN+22-h*u*u-Math.sin(x*.09+now/110+v)*4])}P.push([X+16,UL_BODEN+22-h*1.06],[X+20,UL_BODEN+22-h*.7],[X+8,UL_BODEN+22-h*.5],[X+4,H+60]);ulVieleck(P,c);if(v===2)for(let i=0;i<14;i++)ulKreis(X+12-i*7,UL_BODEN+20-h*(1.05-i*.055)+Math.sin(now/70+i)*3,3.4-i*.16,'#ffffff',a);g.restore()},0,d);
      await sleep(820);baEin(z,z.mx,z.my,'#a8d8ff',['#ffffff','#a8dcff','#4a8ad8'],17,'#d8f0ff');
      for(let i=0;i<5;i++)ulBild(1100,k=>{g.save();g.globalAlpha=(1-k)*.9;const x=z.mx-40+i*20,y=z.my-10-k*40;ulVieleck([[x-4,y+4],[x-4,y-3],[x,y-7],[x+4,y-3],[x+4,y+4]],'#ffe08a');g.fillStyle='#8a5040';g.fillRect(x-1,y-2,2,6);g.restore()},0,i*70);await sleep(1200)}}
});

/* ---------- Englisch ---------- */
for(const id of['gkecho','runhild','grimbald','balduin','heimweh'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
wrEN({
 'Das Echo':'The Echo',
 'Komm ins Bett, es ist spät... spät... spät...':'Come to bed, it’s late... late... late...','Bist du das, Lyra? Bist du das, Lyra?':'Is that you, Lyra? Is that you, Lyra?','Hierher! Hierher! Hierher!':'Over here! Over here! Over here!',
 'Hinter Euch ist Platz. Hinter uns war keiner.':'You have room behind you. We had none.','Sieben Löcher im Gürtel. Ich zähle immer noch.':'Seven holes in that belt. I’m still counting.','Steht still. Das könnt Ihr doch so gut!':'Stand still. You’re so good at it!',
 'Ich habe noch fünf Seile übrig.':'I’ve still got five ropes left.','Ordnung muss sein. Meine Ordnung.':'There must be order. My order.','Zwanzig Jahre, Hauptmann. Keiner hat je nachgezählt.':'Twenty years, Captain. Nobody ever counted.',
 'Vorsicht, das ist Ware!':'Careful, that’s merchandise!','Alles hat seinen Preis, junge Dame!':'Everything has its price, young lady!','Ich habe niemandem etwas getan! Ich habe nur aufgeräumt!':'I never hurt anyone! I only tidied up!',
 'Wann holt ihr mich ab?':'When are you coming to get me?','Ich war auch brav.':'I was good, too.','Ist Mama schon da?':'Is Mama here yet?',
 'Ein Dämon des Irrmoors. Er lockt Reisende mit den Stimmen ihrer Lieben ins Wasser.':'A demon of the Misty Bog. It lures travelers into the water with the voices of their loved ones.',
 'Ein Wesen ohne eigene Stimme. Es sammelt, was über das Moor gerufen wird. Die meisten haben ihre Kinder gerufen.':'A creature with no voice of its own. It gathers whatever is called across the bog. Most were calling their children.',
 'Eine Kopfgeldjägerin mit der Marke des Ordens. Zuverlässig, teuer, wortkarg.':'A bounty hunter who carries the Order’s badge. Reliable, expensive, a woman of few words.',
 'Runhild aus Erlenbruch. Sie war elf, als die Brücke gesperrt war. Sie ist geschwommen.':'Runhild of Erlenbruch. She was eleven when the bridge was blocked. She swam.',
 'Der Profos der Sonnenburg. Er sorgt für Zucht und Recht im Heer des Königs.':'The provost of Sunhold Castle. He keeps discipline and law in the King’s army.',
 'Grimbald. Seine Urteile brauchten drei Unterschriften. Er hat zwanzig Jahre lang nur seine eigene abgegeben.':'Grimbald. His sentences needed three signatures. For twenty years, he only ever gave his own.',
 'Ein angesehener Händler aus Aurenhall. Er versorgt die Siedler mit günstigem Hausrat.':'A respected dealer from Aurenhall. He supplies the settlers with affordable household goods.',
 'Balduin räumte die Häuser leer, nachdem der Orden dort war. Er hat alles sauber aufgeschrieben. Nur gefragt hat er nie.':'Balduin emptied the houses after the Order had been there. He wrote it all down neatly. He just never asked.',
 'Eine Schwäche der Novizen. Das Licht nimmt sie am ersten Tag von ihnen.':'A weakness of novices. The Light takes it from them on the first day.',
 'Vierzig Kinder und alles, was sie vermissen. Schwester Theda hat es in Gläser gefüllt, damit nachts Ruhe ist.':'Forty children and everything they miss. Sister Theda put it in vials so that the nights would be quiet.',
 'Das Echo schluckt den Nebel. Jetzt singen alle Münder dasselbe Lied, jeder ein bisschen später.':'The Echo swallows the mist. Now every mouth sings the same song, each a little later than the last.',
 'Runhild wirft den Mantel ab. »Elf Jahre alt war ich! Steht mir gefälligst im Weg!«':'Runhild throws off her cloak. “I was eleven years old! Go on, stand in my way!”',
 'Grimbald spuckt aus und legt die Marke ab. »Jetzt ganz ohne Papier.«':'Grimbald spits and takes off his badge. “Now without any paperwork.”',
 'Balduin kippt eine Kiste um. Kinderschuhe rollen über den Sand. »Seht Ihr, was Ihr anrichtet?«':'Balduin tips over a crate. Children’s shoes tumble across the sand. “Do you see what you’re doing?”',
 'Das Licht im Fenster flackert. Das Heimweh umklammert seine Knie und wird größer statt kleiner.':'The light in the window flickers. The Homesickness hugs its knees and grows larger instead of smaller.',
 'Mama? ... Mama? ... Mama?':'Mama? ... Mama? ... Mama?','...nur bis morgen... morgen... morgen...':'...only until tomorrow... tomorrow... tomorrow...',
 'Meine Mutter hatte Euch einen Ring angeboten!':'My mother offered you her ring!','Dann geht doch vorbei... Alle gehen immer vorbei...':'Go past, then... Everyone always goes past...',
 'Das Gesetz bin ich, sobald der Hauptmann wegsieht!':'I am the law, as soon as the captain looks away!','Ihr... Ihr habt wirklich nachgezählt...':'You... you really did count...',
 'Dreihundert Löffel! Wisst Ihr, wie lange man daran putzt?':'Three hundred spoons! Do you know how long it takes to polish those?','Nicht das Buch! Nehmt alles, nur nicht das Buch!':'Not the book! Take anything, just not the book!',
 'Ich will nicht hierbleiben!':'I don’t want to stay here!','Es riecht... nach Zuhause...':'It smells... like home...'
});
