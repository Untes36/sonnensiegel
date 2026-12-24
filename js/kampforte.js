// Sunseal · Die Kampfhintergründe der einzelnen Orte, gemalt mit dem Werkzeug aus js/kampfgrund.js
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach kampfgrund.js, vor start.js).
// Neuer Ort: KG_BILD.name = (K, nacht) => {…}, in KG_KARTE eintragen, bei Bedarf Teilchen in KG_AMB.

/* ---------- Welche Karte zeigt welches Bild? ---------- */
const KG_KARTE={burg:'burg',stadt:'stadt',kloster:'kloster',klamm:'klamm',garten:'garten',wacht:'wacht',turm:'turm',kessel:'kessel',archiv:'archiv',thron:'thron',grab:'grab',mine:'mine',hoehle:'urhoehle',rueck:'burg',wurzelgrund:'wurzelgrund',glashalle:'glashalle'};
for(const k in KG_KARTE)if(MAPS[k])MAPS[k].bg=KG_KARTE[k];
Object.assign(KG_AMB,{
  urhoehle:{n:22,col:['#fff0c0','#c8f4ee'],vy:[-4,2],vx:[-3,3],sz:[1,1]},pass:{n:44,col:['#ffffff','#e8f0ff'],vy:[14,26],vx:[4,10],sz:[1,2]},kloster:{n:26,col:['#ffffff','#e8f0ff'],vy:[9,16],vx:[2,6],sz:[1,2]},
  mine:{n:16,col:['#b8a890','#8a7a66'],vy:[-3,3],vx:[-4,4],sz:[1,1]},kerker:{n:10,col:['#8a8a96'],vy:[-3,3],vx:[-3,3],sz:[1,1]},wacht:{n:14,col:['#e8dcb8','#b8a888'],vy:[-3,2],vx:[-3,3],sz:[1,1]},
  dom:{n:20,col:['#fff0c0','#ffe8a0'],vy:[-4,2],vx:[-3,3],sz:[1,1]},archiv:{n:16,col:['#ffe8b0','#c8b088'],vy:[-3,2],vx:[-3,3],sz:[1,1]},thron:{n:14,col:['#fff0c0','#ffe8a0'],vy:[-4,2],vx:[-3,3],sz:[1,1]},
  moor:{n:12,col:['#c8ffa0','#a8e080'],vy:[-6,-1],vx:[-4,4],sz:[1,1]},grab:{n:12,col:['#a8c8ff','#7a90d0'],vy:[-7,-2],vx:[-3,3],sz:[1,1]},turm:{n:22,col:['#ffffff','#a8c8ff','#ffe8a0'],vy:[-7,-1],vx:[-2,2],sz:[1,1]},
  feld:{n:12,col:['#ffffff','#f8f0b0'],vy:[-3,3],vx:[4,10],sz:[1,1]},wald:{n:12,col:['#d8f0a0','#f0e890'],vy:[-4,3],vx:[-4,4],sz:[1,1]},garten:{n:14,col:['#f0f0c0','#e8c8e8'],vy:[-4,3],vx:[-2,6],sz:[1,1]},klamm:{n:10,col:['#d8e8c0','#a8c080'],vy:[8,14],vx:[-6,4],sz:[1,2]},
  dorf:{n:16,col:['#ff9a40','#ffc860','#c85a30'],vy:[-14,-5],vx:[-3,6],sz:[1,1]},kessel:{n:18,col:['#8a8490','#6a6472','#c86a3a'],vy:[6,11],vx:[-5,3],sz:[1,1]},dorfneu:{n:8,col:['#ffffff','#f8f0b0'],vy:[-3,3],vx:[3,8],sz:[1,1]},
  bucht:{n:26,col:['#c4d6f4','#a8bce0'],vy:[190,250],vx:[-50,-40],sz:[1,1],lang:5},wurzelgrund:{n:20,col:['#7affc0','#c8ffe0'],vy:[-6,-1],vx:[-3,3],sz:[1,1]},glashalle:{n:16,col:['#c8b0ff','#8a68d8'],vy:[-5,-1],vx:[-2,2],sz:[1,1]}});

/* ---------- Farbreihen, dunkel nach hell ---------- */
const KGF={laub:['#1a3a24','#24502c','#316a34','#458540','#64a24c'],laubfern:['#2c5a4c','#3a6e58','#4c8464','#629a70'],nebellaub:['#0f2a20','#17382a','#214a32','#2f5f3a','#457644'],
  rinde:['#1c1210','#38241a','#523626','#6e4c34','#8c6646'],fels:['#262433','#3e3b4e','#57536a','#726d86','#928da6','#b4b0c4'],erdfels:['#241a1a','#43342e','#5e4a3e','#7a6250','#98806a','#b8a088'],
  nadel:['#14302c','#1c423a','#28584a','#387060'],wolke:['#a8bce0','#ccdaf0','#eaf2fc','#ffffff'],wolkenacht:['#1c2348','#262f5a','#333e6e','#46538a'],gras:['#2e6428','#4c8a3c','#78b452']};
const kgHimmel=(K,tag,y1=84)=>{if(K.nacht){K.himmel(0,y1,['#0c1030','#121840','#1a2352','#263264','#36457a','#4a5a8e']);K.sterne(70,y1-22,3);K.mond(118,18,8)}else K.himmel(0,y1,tag)};
const kgTagwolken=(K,n,y0,y1,v,s,g)=>K.wolken(n,y0,y1,K.nacht?KGF.wolkenacht:KGF.wolke,v,s,g);
// kleine Dinge auf einer Wiese; die Mitte bleibt ruhig, damit man die Figuren gut sieht
function kgWiese(K,n,s,farben,y0=88){for(let i=0;i<n;i++)for(const x of kgWdh(lsRnd(i,1,s)*320|0)){const y=y0+lsRnd(i,2,s)*(176-y0)|0,m=Math.hypot((x-165)/125,(y-134)/36);if(m<.95)continue;const h=3+(y-y0)/22;if(farben&&i%4===0)K.blume(x,y,farben[i/4%farben.length|0]);else K.gras(x,y,h+lsRnd(i,3,s)*2,KGF.gras,3)}}
const kgWeg=(dunkel='#a47d4f',mittel='#b9925f',hell='#caa676')=>{const F=[dunkel,mittel,mittel,hell].map(kgC);return(x,y)=>F[kgStufe(.2+lsRausch(x,y*2.2,14,61)*.6+(lsRnd(x>>1,y,62)-.5)*.22,4,x,y,.5)]};

/* ---------- Grenzweg ---------- */
KG_BILD.feld=K=>{
  kgHimmel(K,['#3f74cc','#5688d8','#719fe2','#90b8ea','#b2d0f0','#d2e4f4','#e8eede']);kgTagwolken(K,5,14,34,3,11);kgTagwolken(K,6,48,56,1.6,12,.5);
  K.berge([[30,50,70],[92,40,80],[150,54,60],[214,44,84],[290,48,76]],84,['#6f8fc0','#86a4ce','#9db8da','#b6cce6','#c6d8ee','#dce8f6','#f0f6fc'],21,7);
  // Die Sonnenburg in der Ferne
  {const D='#8a7ea8',M='#a89ab8',H='#c8bccc',r=(a,b,w,h,c)=>K.R(120+a,b,w,h,c);r(0,58,34,12,M);r(0,58,34,1,H);for(const[a,b,w]of[[-3,52,6],[8,46,7],[20,49,6],[31,53,6]]){r(a,b,w,70-b,M);r(a,b,2,70-b,H);r(a+w-1,b,1,70-b,D);for(let j=0;j<6;j++)r(a+w/2-j*.6-.5,b-6+j,j*1.2+1,1,j<2?'#b06a72':'#a05a6a')}r(14,62,6,8,D)}
  K.huegel(K.welle(71,9,60,31),84,['#5a8c78','#699c80','#7cae88','#94c294'],32,18);K.huegel(K.welle(77,7,44,35),86,['#457e4c','#549054','#66a25c','#86bc6c'],36);
  // Felder am Hang, dann Waldrand
  for(const[x,y,w,c]of[[196,74,30,'#d8b858'],[232,76,26,'#a8b858'],[40,75,24,'#d8b858']])for(let j=0;j<4;j++)K.R(x+j*2,y+j,w-j,1,j%2?c:kgMix(c,'#5a7a30',.3));
  for(let i=0;i<44;i++){const x=i*7.6+lsRnd(i,1,37)*5,r=4+lsRnd(i,2,37)*4.5;if(x>138&&x<172)continue;K.krone(x,82-r*.6,r,r*.95,KGF.laub,40+i)}
  K.boden(82,'gras',{s:3});
  const w=kgWeg();K.flaeche(0,82,320,136,(x,y)=>{const t=(y-82)/54,m=155+Math.sin(t*3.6)*16*(1-t)+t*10,b=2.5+t*t*30,d=Math.abs(x-m)/b+(lsRausch(x,y*2,7,64)-.5)*.35;return d>1?0:d>.84?'#8a7a44':w(x,y)});
  K.fleck(165,140,116,19,w,'#7c7a40',65);
  for(let i=0;i<16;i++){const a=lsRnd(i,1,66)*6.28,x=165+Math.cos(a)*(96+lsRnd(i,2,66)*24),y=140+Math.sin(a)*17;K.gras(x,y+2,4,KGF.gras,4)}
  kgWiese(K,120,67,['#ffffff','#f4d84c','#f08aa8','#a8a0f0']);
  for(const[x,y,r]of[[22,104,8],[300,98,6],[12,166,11]])K.stein(x,y,r,r*.62,KGF.fels,x);
  // Zaun links hinten, Baum am Rand
  for(let i=0;i<6;i++){const x=6+i*13;K.R(x-1,82,4,11,'#2a1c16');K.R(x,82,2,10,'#8a6440');K.R(x,82,1,10,'#b08858')}K.R(0,84,74,3,'#2a1c16');K.R(0,85,74,1,'#a07848');K.R(0,88,74,3,'#2a1c16');K.R(0,89,74,1,'#a07848');
  K.stamm(309,30,98,11,KGF.rinde,71);K.krone(312,24,34,26,KGF.laub,72);K.krone(290,36,17,12,KGF.laub,73);K.krone(318,44,20,12,KGF.laub,74)};

/* ---------- Weidenau: abends voller Rauch, später leer, nach der Besiedlung hell und bewohnt ---------- */
function kgDorf(K,art){
  const hell=art==='neu',leer=art==='leer',t=kgWeg(...(hell?[]:['#5c4638','#6e5644','#806650']));
  if(hell){kgHimmel(K,['#4a80d0','#6496dc','#82b0e6','#a4c8ec','#c6dcf0','#e4ecdc']);kgTagwolken(K,5,12,34,3,14)}
  else{if(K.nacht)kgHimmel(K);else K.himmel(0,84,['#1e1636','#2c1c44','#44264e','#662f52','#8c4250','#b25c4c','#d8804e','#eea860']);K.wolken(6,10,40,K.nacht?KGF.wolkenacht:['#2c1a3a','#42243f','#643444','#94504a'],2,15)}
  K.huegel(K.welle(68,10,58,81),84,hell?['#5a8c78','#699c80','#7cae88','#94c294']:['#3a2440','#46294a','#523050','#74405a'],82,18);
  for(let i=0;i<30;i++){const x=i*11.2+lsRnd(i,1,83)*6,r=5+lsRnd(i,2,83)*5;K.krone(x,79-r*.5,r,r,hell?KGF.laub:['#20162c','#2a1c34','#36243c','#463046'],84+i)}
  const licht=[],rauch=[],D=hell?null:['#2c1a3c',leer?.5:.36];
  for(const[z,w,h,tu,x,y]of[[5,3,2,1,4,84],[2,4,3,1,62,86],[9,3,2,0,138,82],[6,4,3,2,194,86],[12,3,2,1,274,85]]){const G=K.haus('dorf',z,w,h,tu,x,y,{dunst:D||undefined});licht.push(...G.licht.filter((q,i)=>lsRnd(q[0],q[1],85)>.45));rauch.push(G.rauch)}
  if(!leer)K.fenster(licht,hell&&!K.nacht?'#5a80b4':undefined);
  if(leer){// eingetretene Türen, dunkle Löcher im Dach
    for(const[x,y,r]of[[84,54,7],[218,56,8],[20,62,5],[290,60,6]])K.flaeche(x-r-2,y-r,x+r+2,y+r,(a,b)=>Math.hypot(a-x,(b-y)*1.2)+(lsRausch(a,b,3,86)-.5)*6<r?(lsRnd(a>>2,b,87)>.8?'#4a3430':'#120c18'):0)}
  if(leer)K.rauch([[86,50],[220,52]],['#3a2c44','#4a3850'],44,1.6);else K.rauch(rauch,hell?['#e8e8f0','#d0d4e0']:['#4a3850','#5c4458'],36,hell?1:1.5);
  K.boden(84,hell?'gras':(u,v)=>{const n=lsRausch(u,v,20,88)*.75+lsRausch(u,v,5,89)*.25,r=lsRnd(u,v,90);return kgC(r<.03?'#33262a':r>.975?'#7c6650':n<.4?'#4a3a36':n<.6?'#55433c':'#604c42')},{s:4});
  K.flaeche(0,86,320,136,(x,y)=>{const k=(y-86)/50,m=132+k*30,b=7+k*k*34,d=Math.abs(x-m)/b+(lsRausch(x,y*2,8,91)-.5)*.4;return d>1?0:t(x,y)});K.fleck(165,138,122,21,t,hell?'#7c7a40':'#44342e',92);
  // Zaun, Brunnen, Korn, Karren
  for(let i=0;i<5;i++){const x=i*12+1;if(leer&&i===3)continue;K.R(x-1,88,4,12,'#1c1218');K.R(x,88,2,11,hell?'#a07a50':'#6a4c3c')}K.R(0,91,leer?34:52,2,hell?'#8a6440':'#543a30');K.R(0,95,52,2,hell?'#8a6440':'#543a30');
  {const G=gbBrunnen(0,2);K.bild(G.c,176,78,{dunst:D||undefined})}
  if(hell)for(let i=0;i<150;i++){const x=262+lsRnd(i,1,93)*58,y=92+lsRnd(i,2,93)*12;K.R(x,y-5,1,6,i%3?'#d8a838':'#b0842c');K.px(x,y-6,'#f8dc78')}
  else{for(let i=0;i<9;i++)for(const x of kgWdh(lsRnd(i,1,94)*320)){const y=96+lsRnd(i,2,94)*78;K.schein(x,y,12+lsRnd(i,3,94)*12,'#181018',.55,5)}for(const[x,y]of[[34,112],[282,106],[24,160],[300,168]]){K.R(x-1,y-1,15,4,'#1a1016');K.R(x,y-1,13,2,'#4c362c');K.R(x+5,y-4,2,6,'#5c4234')}}
  if(hell)kgWiese(K,110,95,['#ffffff','#f4d84c','#f08aa8'],100);else for(let i=0;i<34;i++)for(const x of kgWdh(lsRnd(i,1,96)*320|0)){const y=94+lsRnd(i,2,96)*82|0;if(Math.hypot((x-165)/125,(y-136)/34)>1)K.gras(x,y,4+(y-94)/26,['#2e2a24','#4a4030','#6a5a3c'],3)}}
KG_BILD.dorf=K=>kgDorf(K,'');KG_BILD.dorfleer=K=>kgDorf(K,'leer');KG_BILD.dorfneu=K=>kgDorf(K,'neu');

/* ---------- Ruinen von Kessel: immer Nacht, Asche und schwarze Balken ---------- */
KG_BILD.kessel=K=>{
  K.himmel(0,84,['#141634','#1b1e42','#262850','#34345e','#46426a','#5c5274','#74627a']);K.sterne(60,54,5);K.mond(150,20,10);K.wolken(5,30,52,['#201e3e','#2c2a4e','#3c385e','#544c72'],2,17);
  K.berge([[40,58,80],[120,64,70],[200,56,90],[300,60,70]],86,['#2a2848','#302e50','#383558','#403c60'],101);
  for(const[x,h]of[[56,30],[150,26],[262,34]])kgKahl(K,x,86,h,['#17131f','#231d2c'],x);
  // Häuser ohne Dach: ausgefranste Mauern, leere Fenster
  const ruine=(X,Y,w,h,s)=>{const ob=x=>Y-h+(lsRausch(x,1,9,s)*h*.95)+(lsRnd(x>>1,2,s)*3)-(Math.abs(x-X-w/2)>w/2-6?h*.25:0);
    K.mauer(X,Y-h-12,X+w,Y,9,5,['#1c1824','#3a3440','#4a424e','#5c525c','#70646a'],s,0,(x,y)=>y>=ob(x));
    for(let x=X;x<X+w;x++){const t=Math.ceil(ob(x));K.px(x,t,'#8a7c80');K.px(x,t-1,'#120e1a')}K.R(X-1,Y-h*.5,1,h*.5,'#120e1a');K.R(X+w,Y-h*.5,1,h*.5,'#120e1a');
    for(let i=8;i<w-10;i+=16)K.flaeche(X+i,Y-h*.52,X+i+7,Y-h*.52+9,(x,y)=>y>ob(x)+1?'#0e0a16':0);
    if(s!==112)K.linie(X+4,Y-2,X+w*.6,Y-h-7,'#0e0a14',4);if(s!==112)K.linie(X+4,Y-3,X+w*.6,Y-h-8,'#3a2a28',2);K.linie(X+w-3,Y,X+w*.45,Y-h*.9,'#0e0a14',4);K.linie(X+w-3,Y-1,X+w*.45,Y-h*.9-1,'#32241f',2)};
  ruine(8,86,52,30,111);ruine(82,84,40,22,112);ruine(178,85,48,28,113);ruine(262,87,56,33,114);
  K.boden(84,(u,v)=>{const n=lsRausch(u,v,22,115)*.7+lsRausch(u,v,6,116)*.3,r=lsRnd(u,v,117);return kgC(r<.04?'#2c2832':r>.975?'#7a7076':n<.38?'#3c3640':n<.6?'#48414a':'#554c54')},{s:6});
  const weg=kgWeg('#4a4248','#5a5054','#6a5e60');K.fleck(165,138,120,20,weg,'#3a343e',118);
  for(let i=0;i<26;i++)for(const x of kgWdh(lsRnd(i,1,119)*320|0)){const y=92+lsRnd(i,2,119)*84|0;if(Math.hypot((x-165)/120,(y-136)/30)<1)continue;if(i%3)K.stein(x,y,3+lsRnd(i,3,119)*4,3,['#1a1620','#38323e','#4c444e','#62585e','#7a6e72'],i);else{K.R(x-1,y-2,14,4,'#110d16');K.R(x,y-2,12,2,'#30241f');K.px(x+3,y-2,'#c86a3a')}}
  // Der alte Brunnen und ein umgestürzter Wagen
  K.stein(38,120,13,8,['#1a1620','#38323e','#4c444e','#62585e','#7a6e72'],131);K.stein(296,112,11,8,['#1a1620','#38323e','#4c444e','#62585e','#7a6e72'],132);
  K.leuchten([[24,107,9,'#ff7a30',.5,4],[284,150,10,'#ff7a30',.5,4],[70,164,8,'#ff7a30',.45,4],[232,96,8,'#ff7a30',.4,3],[146,92,7,'#ff7a30',.35,3]],{ps:2300,pulse:[.25,1]});
  K.nebel(88,14,'#8088b0',.3);K.hauch({vx:5},t=>kgSchwaden(t,6,84,100,'150,156,196',.1));K.hauch({vx:11},t=>kgSchwaden(t,4,150,174,'150,156,196',.09))};
// Kahler Baum aus Ästen
function kgKahl(K,x,y,h,F,s,w=4){const ast=(a,b,r,l,d,n)=>{let p=a,q=b;for(let i=0;i<l;i++){p+=Math.cos(r);q+=Math.sin(r);r+=(lsRnd(i+l,n*7+d|0,s)-.5)*.34;const k=Math.max(1,Math.round(d*(1-i/l*.6)));K.R(p-k/2,q,k,k,F[0]);if(k>1)K.R(p-k/2,q,Math.max(1,k>>1),1,F[1])}if(n>0)for(let i=0;i<3;i++)ast(p,q,r+(i-1)*.62+(lsRnd(i,n,s+1)-.5)*.4,l*(.5+lsRnd(i,n,s+2)*.28),d*.55,n-1)};
  ast(x,y,-Math.PI/2,h*.52,w,3);for(let i=0;i<4;i++)K.R(x-w/2-1+i*.4,y-4+i,w+2,1,F[0])}
// Durchsichtige Nebelschwaden für bewegte Schichten, nahtlos
function kgSchwaden(t,n,y0,y1,rgb,a){for(let i=0;i<n;i++)for(const x of kgWdh(lsRnd(i,1,y0)*320|0)){const y=y0+lsRnd(i,2,y0)*(y1-y0)|0,w=46+lsRnd(i,3,y0)*60|0,h=6+lsRnd(i,4,y0)*6|0;t.fillStyle=`rgba(${rgb},${a*.6})`;for(let j=0;j<5;j++){const W1=Math.round(w*(1-j*.18)),H1=Math.max(1,Math.round(h*(1-j*.2))),v=Math.round((lsRnd(i,j,y1)-.5)*14);for(const d of[-320,0,320])t.fillRect(x+d+v-(W1>>1),y-(H1>>1),W1,H1)}}}

/* ---------- Nebelwald ---------- */
KG_BILD.wald=K=>{
  K.himmel(0,86,['#12322c','#1a4236','#265642','#386c50','#528462','#74a07a','#94b890']);
  // drei Reihen Stämme, hinten im Dunst
  for(let i=0;i<20;i++)K.stamm(i*17+lsRnd(i,1,141)*12,0,82,3+lsRnd(i,2,141)*2,['#4a7a62','#4e7e64','#568668','#5e8e6e'],142+i,0);K.nebel(74,22,'#b4d0ac',.5,6);
  for(let i=0;i<12;i++)K.stamm(i*28+lsRnd(i,1,143)*16,0,84,6+lsRnd(i,2,143)*4,['#1e3e34','#26483a','#305644','#3e664e'],160+i);
  for(let i=0;i<22;i++)K.busch(i*15+lsRnd(i,1,144)*8,86,8+lsRnd(i,2,144)*6,['#1e4434','#28543c','#356646','#477a52'],180+i);K.nebel(82,12,'#a8c8a4',.34,8);
  K.boden(84,(u,v)=>{const n=lsRausch(u,v,24,145)*.7+lsRausch(u,v,6,146)*.3,r=lsRnd(u,v,147);return kgC(r<.03?'#1c3820':r>.985?'#8a6a32':r>.965?'#5c8440':n<.38?'#28492a':n<.58?'#305632':n<.74?'#3a643a':'#4a6c3a')},{s:7});
  K.fleck(165,138,118,19,kgWeg('#40452c','#4e5032','#5e5c3a'),'#2c4a2a',148);
  // große Bäume vorn an den Rändern
  for(const[x,y,w]of[[18,100,20],[92,88,11],[206,87,10],[304,104,24]])K.stamm(x,0,y,w,KGF.rinde,x,1);
  for(const[x,y]of[[18,100],[304,104]])for(let i=0;i<7;i++){const s=i%2?1:-1;K.linie(x+s*6,y-5,x+s*(14+i*2.4),y+2+i%3*2,'#1c1210',4);K.linie(x+s*6,y-6,x+s*(13+i*2.4),y+1+i%3*2,'#523626',2)}
  for(const[x,y]of[[10,60],[25,40],[298,50],[312,72],[94,50]])K.krone(x,y,4,7,['#2a5a30','#3f7a3c','#64a04c'],x);
  // Blätterdach
  for(let i=0;i<17;i++)K.krone(i*21-6+lsRnd(i,1,149)*9,4+lsRnd(i,2,149)*7,22+lsRnd(i,3,149)*9,12+lsRnd(i,4,149)*8,KGF.nebellaub,200+i);
  for(const[x,l]of[[52,22],[132,14],[180,20],[250,26]])for(let j=0;j<l;j++){K.px(x+Math.sin(j*.4)*1.5,18+j,'#2f5f3a');if(j%3===0)K.R(x-1+Math.sin(j*.4)*1.5+(j%2?2:-1),18+j,2,1,'#457644')}
  // Farn, Pilze, Stämmchen
  for(let i=0;i<30;i++)for(const x of kgWdh(lsRnd(i,1,150)*320|0)){const y=94+lsRnd(i,2,150)*82|0;if(Math.hypot((x-165)/122,(y-136)/32)<1)continue;kgFarn(K,x,y,6+(y-90)/12,i)}
  for(const[x,y,s]of[[44,108,1],[52,111,.7],[276,112,1],[30,168,1.4],[292,164,1.3],[284,167,.8]])kgPilz(K,x,y,s,'#c8443c','#f0e4d0');
  {const x=236,y=98;K.R(x-1,y-6,32,9,'#1a1210');K.R(x,y-5,30,7,'#4c3424');K.R(x,y-5,30,2,'#5a8a44');K.R(x+26,y-5,4,7,'#a07c54');K.R(x+27,y-3,2,3,'#6e4c34')}
  K.strahlen([[70,120,5,24],[118,186,4,18],[196,250,6,26]],'#e0f4b0',.2);
  K.hauch({vx:6},t=>kgSchwaden(t,6,70,96,'214,232,214',.1));K.hauch({vx:13},t=>kgSchwaden(t,4,150,174,'214,232,214',.08))};
function kgFarn(K,x,y,h,s,F=['#1e4a28','#33703a','#58984a']){for(let i=-3;i<=3;i++){const l=h*(1.1-Math.abs(i)*.1);for(let j=0;j<l;j++){const k=j/l,a=x+i*k*l*.3,b=y-Math.sin(k*2.1)*l*.75;K.px(a,b,F[1]);if(j%2&&j<l-1){K.px(a-1,b+1,F[0]);K.px(a+1,b,k>.4?F[2]:F[1])}}}}
function kgPilz(K,x,y,s,c,w){const r=Math.round(4*s);K.R(x-1,y-r-1,Math.max(2,3*s),r+2,'#1a1018');K.R(x-(s>1?1:0),y-r,Math.max(1,2*s),r+1,w);for(let j=0;j<r;j++){const q=Math.round(Math.sqrt(1-((r-j)/r-.12)**2)*r*1.2)||1;K.R(x-q-1,y-r*1.9+j,q*2+3,1,'#1a1018');K.R(x-q,y-r*1.9+j,q*2+1,1,kgMix(c,j<r/2?'#ffffff':'#1a1018',j<r/2?.18:.12))}K.px(x-r*.5,y-r*1.4,'#fff4e8');K.px(x+r*.5,y-r*1.6,'#fff4e8')}

/* ---------- Kräutergarten im Nebel ---------- */
KG_BILD.garten=K=>{
  kgHimmel(K,['#5a8a86','#6e9c92','#86b0a0','#a2c4b0','#c0d8c2','#d8e6d2']);
  for(let i=0;i<18;i++)K.krone(i*19+lsRnd(i,1,221)*8,66-lsRnd(i,2,221)*10,14,20,['#5c8c7c','#689884','#76a48c','#86b096'],222+i);for(let i=0;i<20;i++)K.busch(i*17,86,11,['#6c9c84','#7aaa8c','#8ab896'],270+i);K.nebel(72,20,'#dcead8',.55,9);
  for(let i=0;i<14;i++)if(i<4||i>8)K.krone(i*25+lsRnd(i,1,223)*8,70,16,15,['#2c5e48','#3a7050','#4c845a','#649a66'],250+i);
  // Hütte mit Moosdach
  const G=K.haus('garten',3,4,3,1,112,86);K.fenster(G.licht);K.rauch([G.rauch],['#e0e8e0','#c8d6cc'],34);
  for(const[x,y,r]of[[108,86,9],[182,87,10],[196,88,7]])K.busch(x,y,r,KGF.laub,x);
  K.boden(84,'gras',{s:8});const w=kgWeg('#8c7450','#a0865c','#b49a6c');
  K.flaeche(0,86,320,136,(x,y)=>{const t=(y-86)/50,m=136+t*26,b=5+t*t*32,d=Math.abs(x-m)/b+(lsRausch(x,y*2,7,224)-.5)*.4;return d>1?0:w(x,y)});K.fleck(165,139,114,18,w,'#6c7440',225);
  // Kräuterbeete mit Flechtzaun
  const beet=(X,Y,w,c)=>{K.R(X-1,Y-2,w+2,15,'#2a1a18');K.R(X,Y-1,w,12,'#4e3828');for(let j=0;j<2;j++)for(let i=2;i<w-3;i+=6){const x=X+i+j*2,y=Y+4+j*5;K.gras(x,y,6,['#2a5c30','#4a8a40','#7ab458'],4);K.R(x,y-7,2,2,c[(i/6+j)%c.length|0]);K.px(x+3,y-5,c[(i/6+j+1)%c.length|0])}K.R(X-1,Y+10,w+2,4,'#2a1a18');K.R(X,Y+10,w,2,'#8a6844');for(let i=0;i<w;i+=6)K.R(X+i,Y+8,2,6,'#a88458')};
  beet(4,92,56,['#c89af0','#a878e0']);beet(262,94,56,['#f4d84c','#ffffff']);beet(16,162,50,['#f08aa8','#e85a7a']);beet(268,166,52,['#8ac0ff','#c8e0ff']);
  kgWiese(K,90,226,['#ffffff','#c89af0','#f4d84c'],112);for(const[x,y]of[[72,108],[248,112]])K.stein(x,y,6,4,KGF.fels,x,['#4c8a3c','#64a24c']);
  K.krone(6,14,34,24,KGF.laub,231);K.krone(316,10,34,26,KGF.laub,232);K.krone(286,2,24,12,KGF.laub,233);K.krone(40,0,24,11,KGF.laub,234);
  K.hauch({vx:5},t=>kgSchwaden(t,7,66,96,'228,240,226',.13));K.hauch({vx:-9},t=>kgSchwaden(t,5,146,174,'228,240,226',.1))};

/* ---------- Dornenklamm ---------- */
KG_BILD.klamm=K=>{
  kgHimmel(K,['#5c7ca0','#7492ac','#90aab8','#aec2c2','#ccd6cc','#e0e2d0'],90);kgTagwolken(K,4,8,20,3,19,.7);
  K.berge([[130,30,60],[176,40,50],[220,34,60]],90,['#8098a4','#8ca4ac','#9cb2b6','#b0c2c0'],241);
  // zwei Felswände, dazwischen fällt Wasser
  const li=y=>128-y*.24+(lsRausch(y,1,12,242)-.5)*18+(Math.floor(y/17)%2)*5,re=y=>204+y*.2+(lsRausch(y,2,12,243)-.5)*18-(Math.floor(y/19)%2)*5;
  K.fels(90,16,240,88,['#5a6068','#6c727a','#7c8288','#8e9498','#a4a8a8'],244,16,13,(x,y)=>y>26+lsRausch(x,3,14,245)*12);
  K.fels(0,0,150,92,KGF.erdfels,246,19,15,(x,y)=>x<li(y));K.fels(180,0,320,92,KGF.erdfels,247,19,15,(x,y)=>x>re(y));
  K.schleier(0,0,150,92,'#1a1424',(x,y)=>x<li(y)&&x>li(y)-9?.0:.0);K.schleier(190,0,320,92,'#1c1628',(x,y)=>x>re(y)?.3-(x-re(y))*.0012:0);
  // Moos auf den Kanten
  for(const[x,y]of[[96,18],[70,34],[104,50],[40,22],[86,70],[24,58],[226,24],[250,42],[222,58],[284,30],[300,62],[262,72]]){K.krone(x,y,13,4,['#2a5030','#3c6c3a','#58904a','#78ac5a'],x);for(let i=0;i<5;i++){const a=x-8+i*4,l=4+lsRnd(i,x,248)*8;for(let j=0;j<l;j++)K.px(a+(j%4>1?1:0),y+3+j,j%3?'#3c6c3a':'#58904a')}}
  K.schicht({f:4,ms:110},(q,i)=>q.flaeche(154,32,178,90,(x,y)=>{const b=8+(y-32)*.05,d=Math.abs(x-166)/b+(lsRnd(y>>2,x>158?1:0,249)-.5)*.25;if(d>1)return 0;const v=lsRausch(x*3,(y-i*4)*.55+4000,4,250)+((y-i*4+800)%16<2?.1:0);return v>.66?'#ffffff':v>.48?'#d0e6f0':v>.32?'#a4c8dc':'#7caac6'}));
  K.boden(86,(u,v)=>{const n=lsRausch(u,v,22,251)*.7+lsRausch(u,v,6,252)*.3,r=lsRnd(u,v,253);return kgC(r<.04?'#4a4238':r>.975?'#a49678':n<.34?'#4c6a38':n<.46?'#5c6e40':n<.66?'#746a50':'#82765a')},{s:9});
  // Wasserbecken und Bach
  const teich=(x,y,d)=>d>.84?'#c4dce4':['#2c5c78','#38708c','#4a88a4'][kgStufe(lsRausch(x,y*4,9,254),3,x,y)];K.fleck(166,91,46,6,teich,'#5c6450',255);
  K.schicht({f:3,ms:260},(q,i)=>{for(let k=0;k<12;k++){const x=130+((k*23+i*3)%72),y=88+(k*5%7);q.R(x,y,5,1,'#d8ecf4')}for(let k=0;k<9;k++)q.R(154+k*3,88+((k+i)%3),3,2,'#ffffff')});
  K.fleck(165,140,116,18,kgWeg('#6a5e48','#7c6e54','#908064'),'#4c5a36',256);
  // Dornenranken als Rahmen
  const ranke=(P,w,s)=>{const Z=[];for(let i=0;i<=90;i++){const k=i/90,f=n=>(1-k)**3*P[n]+3*(1-k)**2*k*P[n+2]+3*(1-k)*k*k*P[n+4]+k**3*P[n+6];Z.push([f(0),f(1),Math.max(2,Math.round(w*(1-k*.6)))])}
    for(const[a,b,q]of Z)K.R(a-q/2-1,b-q/2-1,q+2,q+2,'#160e14');for(const[a,b,q]of Z){K.R(a-q/2,b-q/2,q,q,'#4a3038')}Z.forEach(([a,b,q],i)=>{K.R(a-q/2,b-q/2,Math.max(1,q/2-1),Math.max(1,q/2-1),i%7<5?'#7c5458':'#62424a');
      if(i%9===4){const u=i%18===4?1:-1;K.linie(a+u*q/2,b,a+u*(q/2+3),b-4,'#160e14',2);K.px(a+u*(q/2+3),b-5,'#e0c8b0');K.px(a+u*(q/2+2),b-4,'#a88478')}if(i%14===8)K.krone(a,b-q/2,5,3.4,['#24482c','#3c6c3a','#58904a'],i+s)})};
  ranke([-6,58,40,10,60,70,96,2],7,1);ranke([-6,120,30,84,10,40,52,-6],6,2);ranke([326,70,286,20,262,66,226,-4],7,3);ranke([326,128,288,100,322,50,276,-6],6,4);ranke([-6,176,30,150,56,176,92,172],5,5);ranke([326,172,292,146,270,176,244,176],5,6);
  for(const[x,y,r]of[[30,110,12],[288,108,13],[70,98,6],[246,98,7]])K.stein(x,y,r,r*.65,KGF.erdfels,x,['#3c6c3a','#58904a']);kgWiese(K,46,257,null,98);
  K.hauch({vx:6},t=>kgSchwaden(t,4,78,92,'222,234,232',.1))};

/* ---------- Möwenbucht ---------- */
KG_BILD.bucht=K=>{
  if(K.nacht)kgHimmel(K);else K.himmel(0,58,['#5a74a0','#6e88b0','#86a0c0','#a2b8cc','#c0ccd4','#dcd8d0','#f0dcbc']);
  K.wolken(6,8,30,K.nacht?KGF.wolkenacht:['#7c8eac','#96a6be','#b4c0d0','#d4dae0'],5,281,1.2);K.wolken(7,46,54,K.nacht?KGF.wolkenacht:['#a4b4c8','#c0cad4','#dcdcd8'],2,282,.45);
  // Meer: hinten dunkel, vorn türkis
  K.flaeche(0,56,320,96,(x,y)=>{const t=(y-56)/34,n=lsRausch(x,y*5,14+t*14,283);return['#2a5484','#30608f','#3a709c','#4884a8','#5c9cb0','#7cb4b8'][kgStufe(t*.85+(n-.5)*.35,6,x,y)]});K.R(0,56,320,1,'#8ab0cc');
  // Klippe mit Fischerhäusern
  K.fels(0,20,92,92,KGF.erdfels,284,15,11,(x,y)=>y>50+x*.06+(lsRausch(x,1,9,285)-.5)*7&&x<72+(y-50)*.24+(lsRausch(y,1,8,286)-.5)*12);
  K.flaeche(0,40,90,62,(x,y)=>{const t=50+x*.06+(lsRausch(x,1,9,285)-.5)*7;return y>=t-2&&y<t+3+lsRnd(x,1,287)*4&&x<76?KGF.gras[y<t?2:y<t+2?1:0]:0});
  const G=K.haus('bucht',4,2,2,1,4,52,{dunst:['#86a0c0',.12]}),G2=K.haus('bucht',7,2,2,0,40,54,{dunst:['#86a0c0',.12]});K.fenster([...G.licht,...G2.licht]);
  for(const[x,y,a,b]of[[284,74,13,12],[302,76,9,8],[118,68,6,5]]){K.stein(x,y,a,b,['#2a2838','#4a4656','#666070','#848090','#a4a2ac'],x);K.R(x-a-3,y,a*2+6,1,'#e8f4f8')}
  // Wellen, Boot, Brandung
  K.schicht({f:4,ms:420},(q,i)=>{for(let k=0;k<74;k++){const t=lsRnd(k,1,288),y=59+t*t*26|0,w=3+t*9|0,x=(lsRnd(k,2,288)*340+Math.sin(i*1.57+k)*3)|0;if(x<92-(y<60?8:0)&&x<74+(y-50)*.4)continue;q.R(x,y,w,1,k%3?'#8cc0d4':'#d8ecf2')}});
  K.schicht({bob:1.4},q=>{const x=196,y=70;q.flaeche(x-22,y-6,x+24,y+3,(a,b)=>{const h=(b-(y-6))/8;return a>x-22+h*8&&a<x+23-h*7?(b<y-4?'#c89058':b<y-2?'#94603a':'#6a4028'):0});q.R(x-1,y-38,2,33,'#4a3022');q.R(x-1,y-38,1,33,'#8a6040');
    for(let j=0;j<26;j++){q.R(x+2,y-36+j,2+j*.68,1,j%7===6?'#cfc4ae':'#efe6d2');q.R(x+2+j*.4,y-36+j,1+j*.28,1,j%7===6?'#b4a894':'#d8ccb6');if(j<22)q.R(x-3-j*.5,y-32+j,j*.5+1,1,j%7===6?'#b4a894':'#dcd2bc')}q.R(x+1,y-41,7,4,'#a3443a');q.R(x+1,y-41,7,1,'#c4604e');for(let i=0;i<9;i++)q.R(x-20+i*5,y+3,4,1,'#dceef4')});
  const ufer=x=>87+Math.sin(x*.035)*2.4+(lsRausch(x,1,14,289)-.5)*3;
  K.boden(84,'sand',{s:10,innen:(x,y)=>y>ufer(x)});K.schleier(0,84,320,102,'#8c7448',(x,y)=>y>ufer(x)?.5-(y-ufer(x))*.05:0);
  K.schicht({f:6,ms:330},(q,i)=>{const s=[0,1.4,2.8,3.4,2.2,.8][i];for(let x=0;x<320;x++){const y=ufer(x)+s+(lsRausch(x+i*3,2,7,290)-.5)*2;q.R(x,y-1,1,2,'#ffffff');q.R(x,y-3.5,1,1,lsRnd(x>>2,i,291)>.4?'#e4f2f6':'#a8d0dc')}});
  K.fleck(165,140,118,19,(x,y)=>['#d4b880','#dcc28a','#e4cc98'][kgStufe(lsRausch(x,y*2.4,15,292),3,x,y)],'#c4a468',293);
  // Steg links, Boot am Strand, Strandgut
  for(const x of[6,30,54,76]){K.R(x-1,104,5,19,'#22161a');K.R(x,104,3,18,'#6a4a34');K.R(x,104,1,18,'#94704e')}K.R(0,103,86,9,'#22161a');for(let i=0;i<14;i++){K.R(i*6,104,5,6,i%3?'#94704e':'#a88460');K.R(i*6,104,5,1,'#c4a078');K.R(i*6,109,5,1,'#5e4230')}
  for(const x of[6,54]){K.R(x-2,94,6,11,'#22161a');K.R(x-1,95,4,10,'#7c583c');K.R(x-1,95,1,10,'#a88460')}K.linie(7,97,54,97,'#d8c8a0',1,6);
  {const x=274,y=112;K.schein(x+18,y,30,'#4a3a28',.5,5);K.flaeche(x-4,y-14,x+44,y+1,(a,b)=>{const h=(b-(y-14))/14,l=x-4+h*8,r=x+43-h*11;return a<l||a>r?0:a<l+1.4||a>r-1.4||b===y?'#22161a':b<y-11?'#d8a868':(b-y+14)%4===0?'#3c5a70':a<x+14?'#6c98b0':'#5684a0'});K.linie(x+2,y-15,x+34,y-22,'#8a6440',2)}
  for(let i=0;i<34;i++)for(const x of kgWdh(lsRnd(i,1,294)*320|0)){const y=98+lsRnd(i,2,294)*78|0;if(Math.hypot((x-165)/122,(y-138)/30)<1||x<90&&y<124)continue;if(i%4===0){K.R(x-2,y,5,1,'#c86a50');K.R(x,y-2,1,5,'#c86a50');K.px(x,y,'#f0a080')}else if(i%4===1){K.R(x,y,4,2,'#f4ece0');K.R(x,y+2,4,1,'#a88c64');K.px(x+1,y,'#d8a8a0')}else if(i%4===2){K.R(x-3,y,9,2,'#5e4a34');K.R(x-3,y,9,1,'#a08860')}else K.gras(x,y,7,['#7c8444','#a0a458','#c8c478'],5)}
  for(const[x,y]of[[132,14],[150,22],[240,30]])for(const s of[-1,1]){K.R(x+s*2-(s<0?2:0),y-1,3,1,'#f4f4f8');K.px(x+s*5,y-2,'#d0d4e0');K.px(x,y,'#f4f4f8')}};

/* ---------- Bergpass ---------- */
const KGF_EIS=['#4c5874','#64728e','#7e8ca6','#98a6bc','#c0d0e4','#dde8f4','#ffffff'];
const kgSchnee=(K,s)=>{K.boden(82,'schnee',{s,fleck:.14});for(let i=0;i<26;i++)for(const x of kgWdh(lsRnd(i,1,s)*320|0)){const y=90+lsRnd(i,2,s)*84|0,w=14+lsRnd(i,3,s)*30;for(let j=0;j<w;j++)if((j+y)%3){K.px(x+j,y-Math.sin(j/w*3.14)*2.4,'#ffffff');K.px(x+j,y+1-Math.sin(j/w*3.14)*2.4,'#bccbe0')}}};
KG_BILD.pass=K=>{
  kgHimmel(K,['#5c84c4','#7498d0','#90aedc','#aec4e6','#c8d8ee','#e0e8f2']);kgTagwolken(K,5,10,30,6,301);
  K.berge([[20,30,60],[78,14,74],[140,36,60],[196,8,80],[262,24,70],[318,18,60]],86,['#7088b4','#8098c0','#92a8cc','#a4b8d8','#c4d4ea','#dae6f4','#f0f6fc'],302,26);K.nebel(72,14,'#dce8f4',.55,11);
  K.berge([[-8,34,70],[112,54,50],[166,62,36],[330,30,82]],88,KGF_EIS,303,17);
  for(let i=0;i<30;i++){const x=i*11+lsRnd(i,1,304)*7,h=13+lsRnd(i,2,304)*13;if(x>146&&x<186)continue;K.tanne(x,86+lsRnd(i,3,304)*3,h,KGF.nadel,1)}
  kgSchnee(K,12);const w=(x,y)=>['#a4b2c6','#b6c2d2','#c6d0dc'][kgStufe(lsRausch(x,y*2.4,11,305)*.8+lsRnd(x>>1,y,306)*.2,3,x,y)];
  K.flaeche(0,84,320,134,(x,y)=>{const t=(y-84)/50,m=168-Math.sin(t*3.2)*14*(1-t),b=3+t*t*30,d=Math.abs(x-m)/b+(lsRausch(x,y*2,7,307)-.5)*.35;return d>1?0:d>.85?'#94a4bc':w(x,y)});K.fleck(165,139,118,19,w,'#94a4bc',308);
  for(const[x,y,r]of[[24,106,16],[50,110,8],[300,106,15],[276,110,7],[14,166,13],[308,168,12]])K.stein(x,y,r,r*.72,['#2c3448','#4c5874','#64728e','#7e8ca6','#a0aec4'],x,['#ffffff','#e4ecf6']);
  K.tanne(72,104,42,KGF.nadel,1);K.tanne(6,112,62,KGF.nadel,1);K.tanne(314,108,58,KGF.nadel,1);
  // Wegstange mit rotem Tuch
  K.R(211,62,4,32,'#2a1c18');K.R(212,63,2,30,'#8a6440');K.R(212,62,2,2,'#ffffff');for(let j=0;j<6;j++)K.R(214,65+j,11-j*1.3+(j%2),1,j<2?'#d05040':'#a03830');
  K.hauch({vx:16},t=>kgSchwaden(t,6,86,104,'240,246,255',.16));K.hauch({vx:28},t=>kgSchwaden(t,4,150,176,'240,246,255',.14))};

/* ---------- Kloster Morgenstein ---------- */
KG_BILD.kloster=K=>{
  kgHimmel(K,['#7088b8','#8aa0c8','#a8b8d6','#c8cede','#e4dce0','#f6e4d0']);kgTagwolken(K,5,10,26,3,311);
  K.berge([[40,26,80],[130,38,60],[230,20,90],[310,34,60]],86,['#8094bc','#90a4c8','#a2b4d2','#b2c2dc','#ccd8ea','#e0e8f4','#f4f8fc'],312,22);K.nebel(74,14,'#e8e8f0',.5,13);
  for(let i=0;i<26;i++){const x=i*13+lsRnd(i,1,313)*7;if(x<94||x>228)K.tanne(x,85,16+lsRnd(i,2,313)*16,KGF.nadel,1)}
  const G=gbKirche('kloster',0,2,9,4,4),l=[];{const dx=162-G.mitte,dy=88-96;K.bild(G.c,G.x0+dx,G.y0+dy);for(const[a,b,c,d]of G.licht)l.push([a+dx,b+dy,c,d]);
    for(let x=80;x<246;x++)for(let y=0;y<60;y++){const q=y*KG_W+x+KG_R,c=K.P[q];if(c===kgC(GB_DACH.schiefer[2])||c===kgC(GB_DACH.schiefer[1])&&lsRnd(x>>1,y,314)>.45)K.P[q]=kgC(lsRnd(x,y,315)>.3?'#f4f8fc':'#ccd8e8')}}
  K.leuchten(l.map(([x,y,w,h])=>[x+w/2,y+h/2,12,'#ffd070',.5]));
  // Klostermauer mit Schneehaube
  for(const[a,b]of[[0,86],[238,320]]){K.R(a,72,b-a,17,'#262433');K.mauer(a,74,b,88,11,5,['#4a4a5c','#767688','#8a8a9c','#a0a0b0','#b8b8c4'],316);for(let x=a;x<b;x++)K.R(x,71-lsRausch(x,1,9,317)*3,1,4,x%7?'#ffffff':'#dce6f2')}
  kgSchnee(K,14);const w=(x,y)=>['#a8aabc','#babccb','#cccfd9'][kgStufe(lsRausch(x,y*2.4,11,318),3,x,y)];
  K.flaeche(0,86,320,134,(x,y)=>{const t=(y-86)/48,b=9+t*t*28,d=Math.abs(x-163)/b+(lsRausch(x,y*2,7,319)-.5)*.3;return d>1?0:w(x,y)});K.fleck(165,139,118,19,w,'#98a2b8',320);
  for(const s of[-1,1]){const x=163+s*62;K.R(x-3,84,8,22,'#1a1020');K.R(x-2,85,6,20,'#9c9eaa');K.R(x-2,85,2,20,'#cfd0d4');K.R(x-4,80,10,6,'#1a1020');K.R(x-3,80,8,3,'#ffffff');K.R(x-3,83,8,2,'#8488a0')}
  K.feuer([[102,80,4],[226,80,4]]);K.leuchten([[102,76,20,'#ffb040',.5],[226,76,20,'#ffb040',.5]],{fl:1,ps:900});
  for(const[x,y,r]of[[16,108,10],[302,112,10],[26,168,9],[298,170,9]])K.busch(x,y,r,['#a4b8cc','#c8d8e8','#e4eef8','#ffffff'],x)};

/* ---------- Irrmoor ---------- */
KG_BILD.moor=K=>{
  kgHimmel(K,['#1e2c2a','#283a34','#34493e','#465d4a','#5e7658','#7a8e68','#98a67c']);
  for(let i=0;i<12;i++)K.krone(i*29+lsRnd(i,1,331)*10,78,20,11,['#4c6450','#546e56','#5e785e'],332+i);
  for(const[x,h,w]of[[36,52,3],[84,44,2],[136,56,3],[180,40,2],[226,50,3],[276,46,2]])kgKahl(K,x,84,h,['#36483c','#42564a'],x,w);K.nebel(76,18,'#a8b890',.5,15);
  for(const[x,y,h]of[[14,96,86],[304,98,92]])kgKahl(K,x,y,h,['#161412','#40362a'],x+7,11);
  K.boden(84,(u,v)=>{const n=lsRausch(u,v,22,333)*.7+lsRausch(u,v,6,334)*.3,r=lsRnd(u,v,335);return kgC(r<.04?'#26281c':r>.975?'#7c7c4c':n<.36?'#2e3a24':n<.56?'#3e4229':n<.74?'#4c4c30':'#5a5638')},{s:16});
  // Tümpel mit Spiegelung
  const T=[[62,106,46,8],[250,104,44,7],[36,152,40,9],[292,150,34,9],[150,95,34,4]];
  for(const[x,y,a,b]of T)K.fleck(x,y,a,b,(i,j,d)=>d>.8?'#1c2620':['#1a3232','#223e3c','#305048','#4c6c5a'][kgStufe(.75-(j-y+b)/(b*2)*.6+(lsRausch(i,j*5,12,336)-.5)*.5,4,i,j)],'#161c16',x+y);
  K.schicht({f:3,ms:520},(q,i)=>{T.forEach(([x,y,a,b],n)=>{for(let k=0;k<6;k++){const u=(lsRnd(k,n,337)-.5)*a*1.2,v=(lsRnd(n,k,338)-.5)*b;q.R(x+u+i*2,y+v,4+k%3*2,1,k%2?'#6a8c74':'#48685a')}})});
  K.fleck(165,138,96,17,kgWeg('#444028','#514b30','#5e573a'),'#2e3220',339);
  // Rohrkolben, Seerosen, Moospolster
  const rohr=(x,y,h,n)=>{for(let i=0;i<n;i++){const a=x+i*4-n*2,l=h*(.7+lsRnd(i,x,340)*.4);for(let j=0;j<l;j++)K.px(a+Math.sin(j*.06+i)*2,y-j,j%4?'#5a6a38':'#7c8c4a');K.R(a+Math.sin(l*.06+i)*2-1,y-l-6,3,7,'#1c1410');K.R(a+Math.sin(l*.06+i)*2-1,y-l-5,2,5,'#6c4628');K.gras(a+1,y,h*.6,['#2e3c20','#54683a','#80904c'],3)}};
  rohr(28,112,24,5);rohr(98,110,16,4);rohr(222,108,16,4);rohr(288,110,24,5);rohr(12,166,28,5);rohr(310,164,26,4);
  for(const[x,y]of[[52,106],[76,108],[244,104],[262,106],[42,154],[24,150],[286,152]]){K.R(x-3,y,7,2,'#3a6a3c');K.R(x-3,y,5,1,'#64964c');if(x%4===0){K.R(x-1,y-2,3,2,'#f0d0e0');K.px(x,y-2,'#ffffff')}}
  for(const[x,y,r]of[[100,92,8],[206,92,7],[290,122,8]])K.stein(x,y,r,r*.6,['#1c1e1a','#3a3e34','#50564a','#6a7060','#848a74'],x,['#4a6a34','#68884a']);
  // Irrlichter
  K.leuchten([[92,74,16,'#b0ff90',.8],[212,70,14,'#a0f0c0',.7]],{ps:2700,pulse:[.1,1]});K.leuchten([[44,92,14,'#a0f0c0',.7],[266,88,16,'#b0ff90',.8],[158,72,10,'#b0ff90',.6]],{ps:3900,pulse:[.05,1]});
  K.hauch({vx:6},t=>kgSchwaden(t,7,70,96,'196,212,176',.11));K.hauch({vx:14},t=>kgSchwaden(t,5,146,176,'196,212,176',.1))};

/* ---------- Hügelgräber ---------- */
KG_BILD.grab=K=>{
  K.himmel(0,88,['#12162c','#191f3a','#222b4a','#2f3a5a','#40506a','#586a78','#76887e']);K.sterne(40,40,7);K.mond(158,24,12,['#e8f0f0','#ccd8dc','#a8b8c4']);K.wolken(5,18,48,['#1e2640','#2a3450','#3c4a64','#5c6c80'],3,351);
  K.huegel(K.welle(74,10,60,352),88,['#28384a','#2e4050','#364a58','#48606a'],353,18);
  // Hügel mit steinernen Eingängen
  const huegel=(X,Y,a,b,tor)=>{K.flaeche(X-a,Y-b-2,X+a,Y+1,(x,y)=>{const u=(x-X)/a,t=Y-b*Math.sqrt(Math.max(0,1-u*u))+(lsRausch(x,X,7,354)-.5)*3;if(y<t)return 0;return['#1c2a28','#26382e','#324a36','#425e40','#5c7a50'][y<t+1.6?4:kgStufe(.62-u*.3-(y-t)/b*.45+(lsRausch(x,y*2,6,355)-.5)*.6,4,x,y)]});
    if(tor){const F=['#141420','#3a3c4c','#50546a','#6c7084','#8c90a0'];K.R(X-9,Y-19,18,19,'#0a0a14');K.stein(X-10,Y+1,5,12,F,X);K.stein(X+10,Y+1,5,12,F,X+1);K.stein(X,Y-17,16,5,F,X+2,['#425e40','#5c7a50'])}};
  huegel(150,87,40,20,0);huegel(40,92,62,38,1);huegel(268,92,66,42,1);K.leuchten([[40,84,13,'#70a8ff',.55],[268,84,13,'#70a8ff',.55]],{ps:3300,pulse:[.25,1]});
  K.boden(88,(u,v)=>{const n=lsRausch(u,v,22,356)*.7+lsRausch(u,v,6,357)*.3,r=lsRnd(u,v,358);return kgC(r<.04?'#1e2622':r>.975?'#5e7050':n<.36?'#26362c':n<.58?'#2e4032':n<.74?'#384a38':'#46543c')},{s:18});
  K.fleck(165,139,116,18,kgWeg('#383c38','#444840','#52554a'),'#222c26',359);
  // Hinkelsteine und schiefe Grabsteine
  const F=['#14141e','#3a3c4a','#525668','#6e7284','#9094a2'];for(const[x,y,a,b]of[[104,98,6,17],[206,97,6,15],[14,122,9,24],[306,122,9,24]])K.stein(x,y,a,b,F,x,['#3e5a3e','#587650']);
  for(const[x,y,s]of[[74,112,-1],[238,110,1],[34,166,1],[290,168,-1]]){for(let j=0;j<15;j++){const d=Math.round(j*.18*s),q=j>12?j-12:0;K.R(x+d-6+q,y-j,13-q*2,1,'#14141e');if(j&&j<14)K.R(x+d-5+q,y-j,11-q*2,1,j%5===4?'#50546a':'#6c7084');if(j&&j<14)K.R(x+d-5+q,y-j,2,1,'#9094a2')}K.R(x-1+s*2,y-11,2,7,'#3a3c4a');K.R(x-3+s*2,y-9,6,2,'#3a3c4a');K.gras(x-6,y+1,5,['#1c2a22','#3a5236','#5c7a50'],3);K.gras(x+4,y+1,5,['#1c2a22','#3a5236','#5c7a50'],3)}
  kgKahl(K,140,92,48,['#10121c','#2c2c38'],361,5);for(let i=0;i<60;i++)for(const x of kgWdh(lsRnd(i,1,362)*320|0)){const y=94+lsRnd(i,2,362)*82|0;if(Math.hypot((x-165)/122,(y-137)/31)>1)K.gras(x,y,4+(y-90)/18,['#1c2a22','#3a5236','#5c7a50'],3)}
  K.hauch({vx:5},t=>kgSchwaden(t,7,84,104,'150,176,206',.13));K.hauch({vx:-9},t=>kgSchwaden(t,5,150,176,'150,176,206',.1))};

/* ---------- Bausteine für Innenräume ---------- */
// Steinplatten in Flucht: jede mit eigenem Ton, Fuge, heller Kante und ab und zu einem Sprung
function kgFliesen(K,y0,b,F,s,o={}){const C=F.map(kgC);K.platten(y0,b,(i,j,u,v,du,dv,x,y)=>{if(u<du||v<dv)return C[0];const t=lsRnd(i,j,s);let c=o.schach?C[(i+j)&1?1:3]:C[1+Math.floor(t*(F.length-1))];if(o.schach&&t>.7)c=lsHell(c,.95);if(v<dv*2||u<du*2)c=lsHell(c,1.1);else if(u>1-du||v>1-dv)c=lsHell(c,.88);
  if(t>.86&&Math.abs(u-.5+(lsRausch(v*20,i,4,s)-.5)*.7)<du*.6&&v>t-.6)c=C[0];const n=lsRnd(x,y,s+1);return n>.975?lsHell(c,1.1):n<.03?lsHell(c,.9):c},o.yh)}
// Teppich in Flucht, m = Mitte, b = halbe Breite hinten und vorn
function kgTeppich(K,y0,m,b0,b1,F,s){K.flaeche(0,y0,320,180,(x,y)=>{const t=(y-y0)/(180-y0),b=b0+(b1-b0)*t,d=Math.abs(x-m)/b;if(d>1)return 0;const c=d>.95?F[0]:d>.86?F[4]:d>.82?F[0]:d>.78?F[4]:lsRnd(x,y,s)>.93?F[3]:F[kgStufe(.25+lsRausch(x,y*3,9,s+1)*.5+(t<.1?-.2:0),3,x,y)];return lsHell(kgC(c),1-Math.max(0,t-.6)*.35)})}
// Fackel an der Wand
function kgFackeln(K,l){for(const[x,y]of l){K.schein(x,y-2,34,'#d07030',.5);K.R(x-3,y,7,3,'#16101a');K.R(x-2,y,5,2,'#8a8c98');K.R(x-1,y+2,3,11,'#16101a');K.R(x,y+2,1,10,'#7a5232');K.R(x-2,y+7,5,2,'#5c5e6a')}K.feuer(l.map(([x,y])=>[x,y,5]));K.leuchten(l.map(([x,y])=>[x,y-3,44,'#ff9a40',.5]),{fl:1,ps:900})}
// Runde Säule mit Sockel und Kapitell
function kgSaeule(K,x,y0,y1,w,F,gold){const r=(a,b,c,d,f)=>K.R(a,b,c,d,f);r(x-w/2-1,y0,w+2,y1-y0,F[0]);K.flaeche(x-w/2,y0,x+w/2,y1,(a,b)=>{const u=(a-x+w/2)/w,k=Math.sin(u*w*1.05)*.08;return F[1+kgStufe(.95-Math.abs(u-.28)*1.35+k,F.length-1,a,b,.4)]});
  for(const[a,h,q]of[[y0,5,4],[y1-5,5,4]]){r(x-w/2-q-1,a-1,w+q*2+2,h+2,F[0]);r(x-w/2-q,a,w+q*2,h,F[3]);r(x-w/2-q,a,w+q*2,1,F[F.length-1]);r(x-w/2-q,a+h-1,w+q*2,1,F[1])}if(gold){r(x-w/2-4,y0+6,w+8,2,'#a8741c');r(x-w/2-4,y0+6,w+8,1,'#ffe28a');r(x-w/2-3,y1-8,w+6,2,'#a8741c');r(x-w/2-3,y1-8,w+6,1,'#ffe28a')}}
// Spitzbogen: innen ja/nein
const kgBogen=(x,y,m,b,oben,unten)=>{const d=Math.abs(x-m);if(d>b||y>unten||y<oben)return false;const k=y-oben;return k>b*1.3||d<b*Math.sqrt(Math.max(0,1-Math.pow(1-k/(b*1.3),2)))};
// Banner mit Sonne
function kgBanner(K,x,y,w,h,F,sonne='#f0c050'){K.R(x-w/2-2,y-2,w+4,3,'#1a1020');K.R(x-w/2-2,y-2,w+4,1,'#e0a92c');K.flaeche(x-w/2-1,y,x+w/2+1,y+h,(a,b)=>{const d=Math.abs(a+.5-x),z=(b-y)>h-w/2&&(b-y)-(h-w/2)>w/2-Math.abs(d-w/4)*2+2;if(z)return 0;if(d>w/2)return '#1a1020';return d>w/2-1.6?'#e0a92c':F[kgStufe(.5+Math.sin((a-x)*.9)*.24-(b-y)/h*.25,3,a,b,.4)]});if(sonne){const q=y+h*.36;for(let i=0;i<8;i++)K.R(x-.5+Math.cos(i*.785)*w*.31,q+Math.sin(i*.785)*w*.31,1.4,1.4,sonne);K.flaeche(x-w*.2,q-w*.2,x+w*.2+1,q+w*.2+1,(a,b)=>Math.hypot(a-x,b-q)<w*.19?sonne:0)}}
const kgStein=['#16131c','#2c2836','#393444','#474152','#575064'];

/* ---------- Verlassene Mine ---------- */
KG_BILD.mine=K=>{
  K.fels(0,0,320,90,['#120e14','#2c2428','#3e3334','#524440','#68564e','#806a5e'],401,17,13);
  // Stollen in die Tiefe
  const F=[[160,37,16],[160,25,30],[160,15,42]],D=['#1c161a','#120e14','#08060c'];F.forEach(([m,b,o],i)=>K.flaeche(m-b-3,o,m+b+3,88,(x,y)=>{const d=Math.abs(x-m)+(lsRausch(y,i,7,402)-.5)*6;return d<b&&y>o+Math.pow(d/b,3)*12?D[i]:0}));
  const balken=(m,b,o,u,w,dunst)=>{const c=(h,k)=>dunst?kgMix(h,'#120e14',dunst):h;for(const s of[-1,1]){K.R(m+s*b-w/2-1,o,w+2,u-o,'#0c080c');K.flaeche(m+s*b-w/2,o,m+s*b+w/2,u,(x,y)=>c(KGF.rinde[1+kgStufe(.7-(x-m-s*b)/w*.7+(lsRausch(x*3,y*.4,4,403)-.5)*.8,4,x,y,.3)]));}K.R(m-b-w,o-w,b*2+w*2,w+2,'#0c080c');K.flaeche(m-b-w+1,o-w+1,m+b+w-1,o+1,(x,y)=>c(KGF.rinde[1+kgStufe(.8-(y-o+w)/w*.7+(lsRausch(x*.4,y*3,4,404)-.5)*.8,4,x,y,.3)]));for(const s of[-1,1])K.R(m+s*b-1,o-w/2,2,2,c('#a0a4b0'))};
  balken(160,17,40,80,4,.6);balken(160,28,28,84,6,.3);balken(160,44,18,92,9,0);
  balken(20,18,14,96,10,0);balken(300,18,14,96,10,0);
  // Erzadern und Kristalle
  for(let i=0;i<46;i++){const g0=i%2,x=(g0?56:238)+lsRnd(i,1,405)*28+Math.sin(i)*4,y=22+lsRnd(i,2,405)*52;K.R(x-1,y,4,3,'#120e14');K.R(x,y,2,2,i%3?'#d8a030':'#fff0a0');K.px(x+2,y+1,'#8a5a1c')}
  K.boden(86,(u,v)=>{const n=lsRausch(u,v,20,406)*.7+lsRausch(u,v,5,407)*.3,r=lsRnd(u,v,408);return kgC(r<.05?'#2c2220':r>.97?'#8a745e':n<.36?'#40332e':n<.58?'#4e3f37':n<.76?'#5c4b40':'#6a574a')},{s:20});
  // Gleise aus dem Stollen nach vorn
  const sp=(t,s)=>160+t*t*54+s*(6+t*30),y=t=>84+t*98;for(let i=0;i<17;i++){const t=Math.pow(i/16,1.35);K.R(sp(t,-1)-4-t*8,y(t),(6+t*30)*2+8+t*16,2+t*4,'#1c1412');K.R(sp(t,-1)-3-t*8,y(t),(6+t*30)*2+6+t*16,1+t*3,'#5a4030');K.R(sp(t,-1)-3-t*8,y(t),(6+t*30)*2+6+t*16,1,'#7a5a42')}
  for(let i=0;i<260;i++){const t=i/260;for(const s of[-1,1]){const w=1+t*3;K.R(sp(t,s)-w/2-1,y(t)-1,w+2,2,'#1a161c');K.R(sp(t,s)-w/2,y(t)-1-t,w,1+t,'#8c8e9c');K.px(sp(t,s)-w/2,y(t)-1-t,'#c4c8d4')}}
  // Lore, Steine, Spitzhacke
  {const x=262,u=112;K.schein(x+18,u+2,30,'#0a060a',.7,6);K.flaeche(x-1,u-25,x+38,u-3,(a,b)=>{const e=(b-u+25)*.22,l=x+e,r=x+37-e;return a<l||a>r?0:a<l+1||a>r-1||b===u-25||b===u-4?'#120e14':b<u-21?'#a4a8b4':(a-x)%12===6?'#3c3e4a':['#4e505e','#5e606e','#70727f'][kgStufe(.8-(a-x)/40,3,a,b)]});for(let i=0;i<9;i++)K.stein(x+5+i*3.6,u-24-(i%3)*2,4,3,['#120e14','#5a4a42','#7a6456','#96806c'],i,i%3?0:['#f0c040','#fff0a0']);for(const w of[8,28]){K.krone(x+w,u-1,5,5,['#120e14','#4a4c58','#7a7c88'],1);K.R(x+w-1,u-2,2,2,'#c4c8d4')}}
  for(const[x,yy,r]of[[34,112,11],[52,114,6],[18,168,10],[300,166,10],[84,98,6]])K.stein(x,yy,r,r*.66,['#120e14','#3e3334','#524440','#68564e','#806a5e'],x);
  K.linie(56,104,72,88,'#120e14',4);K.linie(56,103,72,87,'#8c6646',2);K.linie(64,82,78,96,'#120e14',4);K.linie(65,83,77,95,'#a4a8b4',2);
  // Laternen
  for(const[x,yy]of[[104,32],[216,32]]){K.schein(x,yy,46,'#c87a30',.55);K.R(x,yy-16,1,11,'#16101a');K.R(x-4,yy-6,9,13,'#16101a');K.R(x-3,yy-5,7,2,'#8a6a3a');K.R(x-3,yy-3,7,7,'#ffb040');K.R(x-1,yy-2,3,5,'#fff0b0');K.R(x-3,yy+4,7,2,'#8a6a3a')}
  K.leuchten([[104,32,50,'#ffa040',.55],[216,32,50,'#ffa040',.55]],{ps:2100,fl:1})};

/* ---------- Kerker ---------- */
const kgKette=(K,x,l)=>{for(let j=0;j<l;j+=4){K.R(x-1,j,3,4,'#120e16');K.R(j%8?x:x-1,j,j%8?1:3,3,'#7c7e8c');K.px(x,j,'#b4b8c4')}K.R(x-3,l,7,7,'#120e16');K.R(x-2,l+1,5,5,'#7c7e8c');K.R(x-1,l+2,3,3,'#1c1822')};
KG_BILD.kerker=K=>{
  K.mauer(0,0,320,88,18,9,kgStein,411,['#24302a','#35493a','#46604a']);
  for(const m of[36,160,284]){const b=26,o=14,u=80;K.flaeche(m-b-6,o-7,m+b+7,u+4,(x,y)=>kgBogen(x,y,m,b+5,o-6,u+3)?(kgBogen(x,y,m,b,o,u)?['#08060c','#0e0a14','#16121e'][kgStufe((y-o)/90+(lsRausch(x,y,12,412)-.5)*.3,3,x,y)]:(Math.floor(Math.atan2(y-o-20,x-m)*5)&1)?'#5c5668':'#4a4556'):0);
    // Stroh, Eimer, Augen im Dunkeln
    for(let i=0;i<30;i++)K.R(m-b+3+lsRnd(i,m,413)*(b*2-10),u-1-lsRnd(i,1,m)*5,5,1,i%2?'#6a5428':'#8a7038');if(m===160){K.R(m-7,48,3,2,'#ffd860');K.R(m+1,48,3,2,'#ffd860')}
    for(let x=m-b+3;x<m+b;x+=7)for(let y=o;y<u;y++)if(kgBogen(x,y,m,b,o,u)){K.px(x-1,y,'#0a080e');K.px(x,y,'#b0b4c4');K.px(x+1,y,'#787c8c');K.px(x+2,y,'#3c3e4a')}
    for(const y of[34,60]){K.R(m-b,y-1,b*2+1,5,'#0a080e');K.R(m-b,y,b*2+1,3,'#6a6c7a');K.R(m-b,y,b*2+1,1,'#a4a8b8')}K.R(m+9,52,9,11,'#0a080e');K.R(m+10,53,7,9,'#7c6a3a');K.R(m+10,53,7,1,'#c8a858');K.R(m+13,56,1,3,'#0a080e')}
  K.schleier(0,0,320,88,'#0c0814',(x,y)=>.42-y*.006);
  for(const[x,l]of[[76,40],[118,28],[204,46],[244,24]])kgKette(K,x,l);
  kgFackeln(K,[[98,36],[222,36]]);K.R(0,85,320,4,'#120e16');K.R(0,85,320,1,'#575064');
  kgFliesen(K,88,17,['#1a1720','#37323f','#403a48','#494251','#524b5a'],414);
  for(const[x,y,a,b]of[[54,152,26,5],[262,118,24,4],[128,100,18,3]])K.fleck(x,y,a,b,(i,j,d)=>d>.85?'#5a6478':['#1c2434','#28344a','#3c4c66'][kgStufe(.7-(j-y)/b*.4,3,i,j)],0,x);
  for(let i=0;i<60;i++){const s=i<30,x=(s?0:270)+lsRnd(i,1,415)*50,y=100+lsRnd(i,2,415)*16;K.linie(x,y,x+6,y+(lsRnd(i,3,415)-.5)*5,i%3?'#7a6230':'#a08444')}
  for(const[x,y]of[[24,160],[298,156]]){K.R(x-5,y-7,11,8,'#120e16');K.krone(x,y-6,5,4,['#8a8470','#b8b098','#dcd4bc'],x);K.R(x-3,y-6,2,2,'#120e16');K.R(x+1,y-6,2,2,'#120e16');K.R(x+7,y-1,10,2,'#b8b098')}
  K.schicht({f:6,ms:260},(q,i)=>{if(i<4)q.R(262,60+i*14,1,3,'#8ab0d0');else{q.R(257-i,117,3,1,'#8ab0d0');q.R(264+i,117,3,1,'#8ab0d0')}})};

/* ---------- Wachturm ---------- */
KG_BILD.wacht=K=>{
  K.mauer(0,0,320,88,17,9,['#3a3230','#665a50','#786a5c','#8a7a6a','#9e8e7a'],421,['#4a4e38','#5e6644','#748052']);
  for(const m of[70,160,250]){const b=m===160?15:8,o=14,u=64;K.flaeche(m-b-6,o-7,m+b+7,u+6,(x,y)=>!kgBogen(x,y,m,b+5,o-6,u+5)?0:kgBogen(x,y,m,b,o,u)?['#6c94c8','#8cb0d8','#b0cce4','#d8e4e4','#8cb080','#5c8a58'][y>56?5:y>50?4:kgStufe((y-o)/38,4,x,y)]:y>u?'#b8a68e':x<m?'#a8967e':'#5c5046')}
  K.R(159,14,3,51,'#2a1c18');K.R(145,38,31,3,'#2a1c18');K.R(160,14,1,51,'#8a6440');
  // Deckenbalken mit Netz und Krähennest
  for(const y of[0,8]){K.R(0,y,320,y?3:7,y?'#1c1416':'#4c3424')}K.R(0,5,320,2,'#2a1c18');for(let x=24;x<320;x+=54){K.R(x-1,0,12,12,'#1c1416');K.R(x,0,10,11,'#6e4c34');K.R(x,0,3,11,'#8c6646')}
  {const x=112,y=14;for(let i=0;i<26;i++)K.linie(x-13+lsRnd(i,1,422)*20,y+lsRnd(i,2,422)*5,x-7+lsRnd(i,3,422)*20,y+3+lsRnd(i,4,422)*4,i%2?'#3a2820':'#6e5238');K.R(x-4,y-3,8,5,'#141220');K.R(x+3,y-5,4,4,'#141220');K.R(x+7,y-4,3,1,'#c89a40');K.px(x+5,y-4,'#ffd860')}
  kgBanner(K,114,30,20,42,['#5a1c24','#7c2830','#9c3c3c']);kgBanner(K,206,26,20,42,['#5a1c24','#7c2830','#9c3c3c']);
  K.boden(86,(u,v)=>{const j=Math.floor(v/11),w=46,xx=u+(j%3)*17,i=Math.floor(xx/w),f=v-j*11;if(f<1||xx-i*w<1)return kgC('#2c1e1a');const n=lsRausch(u*.3,v*2.4,4,423+i+j*7);return lsHell(kgC(n>.7?'#a47c54':n>.45?'#8c6646':n>.25?'#7a583c':'#684a34'),.88+lsRnd(i,j,424)*.24+(f<2.2?.1:0))},{s:22,eng:.4});K.R(0,84,320,3,'#2c2422');
  // Waffenständer, Kisten, Fässer
  {const x=14;K.R(x-2,66,40,4,'#1c1416');K.R(x-1,67,38,2,'#8c6646');for(let i=0;i<4;i++){const a=x+4+i*9;K.R(a-1,34+i%2*4,3,60,'#1c1416');K.R(a,40+i%2*4,1,54,'#a07850');for(let j=0;j<8;j++)K.R(a-Math.min(2,j*.4),32+j+i%2*4,1+Math.min(4,j*.8),1,j<3?'#f0f4fc':'#a8b0c4')}K.R(x-2,90,40,5,'#1c1416');K.R(x-1,91,38,3,'#6e4c34')}
  const kiste=(x,y,w)=>{K.schein(x+w/2,y,w*.8,'#140c0c',.6,4);K.R(x-1,y-w*.8-1,w+2,w*.8+2,'#1c1416');K.flaeche(x,y-w*.8,x+w,y,(a,b)=>['#6a4a30','#7e5a3a','#946c48'][kgStufe(.7-(a-x)/w*.3+(lsRausch(a*.4,b*3,4,425)-.5)*.7,3,a,b,.3)]);K.R(x,y-w*.8,w,2,'#b08860');K.R(x,y-3,w,2,'#54392a');K.linie(x+1,y-3,x+w-2,y-w*.8+2,'#54392a',2);for(const a of[x,x+w-3])K.R(a,y-w*.8,3,w*.8,'#a07a52')};
  const fass=(x,y,r)=>{K.schein(x,y,r*1.8,'#140c0c',.6,4);K.flaeche(x-r-2,y-r*2.6,x+r+3,y+1,(a,b)=>{const k=(b-y+r*1.3)/(r*1.3),q=r*(1.05-k*k*.16),d=(a-x)/q;if(Math.abs(d)>1)return 0;if(Math.abs(d)>.9||b===y)return'#1c1416';return Math.abs(Math.abs(k)-.55)<.09?(d<0?'#a4a8b4':'#5c5e6a'):['#54392a','#7a5638','#946c48','#ac8258'][kgStufe(.8-Math.abs(d+.35)*.7-((a-x+40)%4===0?.25:0),4,a,b,.3)]})};
  kiste(274,102,24);kiste(296,106,24);kiste(284,84,19);fass(250,100,8);fass(12,170,10);fass(304,172,10);
  for(let i=0;i<34;i++)for(const x of kgWdh(lsRnd(i,1,426)*320)){const y=94+lsRnd(i,2,426)*80;if(Math.hypot((x-165)/120,(y-137)/30)>1)K.linie(x,y,x+5,y+(lsRnd(i,3,426)-.5)*4,i%2?'#c8a860':'#a08444')}for(const[x,y]of[[76,104],[218,108],[96,168]]){K.linie(x,y,x+7,y-2,'#141220',2);K.px(x+7,y-3,'#3c3c58')}
  K.strahlen([[70,122,6,20],[160,206,13,40],[250,290,6,20]],'#fff0c8',.22)};

/* ---------- Sternenturm ---------- */
KG_BILD.turm=K=>{
  K.mauer(0,0,320,88,20,10,['#12142c','#23284e','#2c325c','#363e6c','#444e80'],431);
  // hohe Bogenfenster in den Sternenhimmel
  const F=[[58,30],[160,44],[262,30]];for(const[m,b]of F){const o=b>40?3:12,u=74;K.flaeche(m-b-7,o-8,m+b+8,u+7,(x,y)=>{if(!kgBogen(x,y,m,b+6,o-7,u+6))return 0;if(!kgBogen(x,y,m,b,o,u))return y>u?(y<u+3?'#aab4dc':'#6a76a8'):kgBogen(x,y,m,b+2,o-3,u)?'#1a1e3c':(Math.floor(Math.atan2(y-o-b,x-m)*7)&1)?'#7482b4':'#8a98c8';
      const n=lsRausch(x+y*.8,y-x*.3,26,432)*.7+lsRausch(x,y,8,433)*.3,q=['#0a0c28','#10123a','#1a1a50','#2e2468','#4c3480','#7a4c98'][kgStufe((n-.25)*1.35,6,x,y,.9)];return lsRnd(x,y,434)>.985?'#ffffff':lsRnd(x,y,435)>.975?'#8a9ae0':q});
    K.R(m-1,o,3,u-o,'#1a1e3c');K.R(m-1,o,1,u-o,'#7482b4');K.R(m-b,40,b*2+1,3,'#1a1e3c');K.R(m-b,40,b*2+1,1,'#7482b4')}
  // Sternbild im mittleren Fenster, Funkeln
  const G=[[132,34],[144,24],[156,30],[170,20],[184,28],[176,50],[150,54]];for(let i=0;i<6;i++)K.linie(...G[i],...G[i+1],'#5a6ac0');for(const[x,y]of G){K.R(x-1,y,3,1,'#ffffff');K.R(x,y-1,1,3,'#ffffff')}
  for(const h of[0,1])K.schicht({pulse:[0,1],ps:1900+h*800},q=>{for(let i=h;i<16;i+=2){const[m,b]=F[i%3],x=m+(lsRnd(i,1,436)-.5)*b*1.4|0,y=18+lsRnd(i,2,436)*50|0;q.R(x-2,y,5,1,'#c8d4ff');q.R(x,y-2,1,5,'#c8d4ff');q.px(x,y,'#ffffff')}});
  for(const x of[106,214])kgSaeule(K,x,0,90,14,['#12142c','#3c4678','#5562a0','#7886c0','#a4b0dc','#d0d8f4'],1);
  kgFliesen(K,88,19,['#141632','#262c54','#2e3560','#373f6e','#414a7c'],437);
  // Sternkreis im Boden
  const ring=(r0,c,w=1)=>{for(let i=0;i<720;i++){const a=i*Math.PI/360;K.R(162+Math.cos(a)*r0,139+Math.sin(a)*r0*.27,w,1,c)}};K.schein(162,139,118,'#5a6ad0',.4,34);ring(104,'#141632',3);ring(103,'#c8a040',2);ring(96,'#e8d080');ring(64,'#c8a040',2);
  const P=[...Array(8)].map((_,i)=>[162+Math.cos(i*Math.PI/4)*94,139+Math.sin(i*Math.PI/4)*25.4]);for(let i=0;i<8;i++)K.linie(...P[i],...P[(i+3)%8],'#a8b8f0');for(const[x,y]of P){K.R(x-2,y-1,5,3,'#c8a040');K.R(x-1,y-1,3,1,'#fff0a8')}
  // vier Kristalle auf Sockeln
  const kr=[[24,112],[296,112],[14,170],[306,170]];for(const[x,y]of kr){K.schein(x,y,20,'#0a0c20',.6,5);K.R(x-9,y-8,19,9,'#12142c');K.R(x-8,y-7,17,7,'#5562a0');K.R(x-8,y-7,17,2,'#a4b0dc');K.flaeche(x-7,y-38,x+8,y-8,(a,b)=>{const k=(b-y+38)/30,w=k<.35?k/.35*7:7-(k-.35)/.65*4,d=(a-x)/w;return Math.abs(d)>1?0:Math.abs(d)>.84||k<.04?'#1a3c6c':d<-.3?'#d8f4ff':d<.2?'#8cc8f4':'#4c88d0'})}
  K.leuchten(kr.map(([x,y])=>[x,y-24,30,'#80c8ff',.6]),{ps:3100});K.leuchten([[162,139,104,'#a8b8ff',.3,30]],{ps:4700,pulse:[.2,1]});K.strahlen([[160,166,30,70]],'#a8b8ff',.16)};

/* ---------- Kathedrale des Lichts ---------- */
const KGF_MARMOR=['#4c4258','#a89c94','#c4b8a8','#dcd2c0','#ece4d4','#fbf6e8'],KGF_ROT=['#5a1020','#7c1828','#98242f','#b43c40','#e0a92c'];
// Buntglasfenster: Spitzbogen mit Rauten und einer Sonne
function kgGlas(K,m,b,o,u,F,s){K.flaeche(m-b-5,o-6,m+b+6,u+6,(x,y)=>{if(!kgBogen(x,y,m,b+4,o-5,u+4))return 0;if(!kgBogen(x,y,m,b,o,u))return x<m?'#e4dac8':'#a89c94';if(!kgBogen(x,y,m,b-1,o+1,u-1))return'#1c1428';
  const q=o+b*1.35,d=Math.hypot(x-m,y-q),r=b*.62;if(d<r*.42)return d<r*.2?'#fff8d0':'#ffd860';if(d<r){const w=(Math.atan2(y-q,x-m)/6.283+.5)*12;return d>r-1.2||Math.abs(w%1-.5)>.42?'#1c1428':(w|0)&1?'#f0a030':'#e86038'}
  const a=(x-m+y+400)/7,c=(x-m-y+400)/7;if(a%1<.16||c%1<.16)return'#1c1428';const t=lsRnd(a|0,c|0,s);return lsHell(kgC(F[t*F.length|0]),.85+lsRnd(x>>1,y>>1,s+1)*.35)})}
KG_BILD.dom=K=>{
  K.mauer(0,0,320,88,22,11,['#544a62','#6a5e76','#786c82','#867a8e','#968a9a'],441);
  // Gewölbebögen
  const S_=[4,82,240,318];for(const[m,b]of[[43,39],[161,79],[279,39]])K.flaeche(m-b,0,m+b,40,(x,y)=>{const u=Math.abs(x-m)/b,t=u*u*34-2;return y<t-5?['#2c2440','#3a3050'][kgStufe(lsRausch(x,y,14,442),2,x,y)]:y<t-3?'#e0a92c':y<t?'#dcd2c0':y<t+2?'#4c4258':0});
  const G=['#c8443c','#3a68c8','#3f9a5a','#8a4ab8','#2c4c98'];kgGlas(K,43,19,16,72,G,443);kgGlas(K,279,19,16,72,G,444);kgGlas(K,112,13,18,70,G,445);kgGlas(K,210,13,18,70,G,446);
  // Altar mit dem Sonnensiegel
  K.schein(161,38,50,'#ffd880',.6);for(let i=0;i<16;i++){const a=i*Math.PI/8;K.linie(161+Math.cos(a)*15,34+Math.sin(a)*15,161+Math.cos(a)*(i%2?20:25),34+Math.sin(a)*(i%2?20:25),'#e0a92c',i%2?1:2)}K.flaeche(144,17,179,52,(x,y)=>{const d=Math.hypot(x-161,y-34);return d<15?d>13.6?'#7a5214':d>12?'#ffe28a':d>10?'#c88a24':d<4?'#fff4c0':d<6?'#a8741c':(x+y)%5<1?'#e0a92c':'#f0c050':0});
  K.R(140,84,43,6,'#4c4258');K.R(130,86,63,5,'#4c4258');K.R(141,84,41,3,'#ece4d4');K.R(131,87,61,3,'#dcd2c0');K.R(143,66,37,19,'#4c4258');K.R(144,67,35,18,'#dcd2c0');K.R(144,67,35,2,'#fbf6e8');K.R(144,69,35,9,'#98242f');K.R(144,77,35,1,'#e0a92c');K.R(158,71,6,5,'#e0a92c');
  for(const x of[147,152,170,175]){K.R(x-1,59,3,8,'#4c4258');K.R(x,60,1,7,'#fbf6e8')}K.feuer([[147,59,2],[152,58,2],[170,58,2],[175,59,2]]);
  for(const x of S_)kgSaeule(K,x,0,92,18,KGF_MARMOR,1);
  K.R(0,88,320,3,'#4c4258');K.R(0,88,320,1,'#dcd2c0');for(const x of S_){K.R(x-14,84,29,8,'#4c4258');K.R(x-13,85,27,6,'#c4b8a8');K.R(x-13,85,27,1,'#fbf6e8')}
  kgFliesen(K,91,17,['#8c8080','#c0b4a6','#c0b4a6','#dcd2c2'],447,{schach:1});kgTeppich(K,91,161,18,54,KGF_ROT,448);
  // Kerzenständer
  for(const[x,y]of[[62,110],[262,110]]){K.schein(x,y,12,'#2a1c30',.5,3);K.R(x-1,y-34,4,34,'#3a2414');K.R(x,y-34,2,33,'#e0a92c');K.R(x-5,y-2,12,3,'#a8741c');K.R(x-9,y-34,20,3,'#3a2414');K.R(x-8,y-34,18,1,'#ffe28a');for(const a of[-8,0,8]){K.R(x+a,y-41,2,7,'#fbf6e8')}}
  const k=[];for(const x of[62,262])for(const a of[-8,0,8])k.push([x+a,68,2.4]);K.feuer(k);K.leuchten([[63,66,32,'#ffb850',.45],[263,66,32,'#ffb850',.45],[161,56,40,'#ffd070',.4]],{fl:1,ps:1100});
  // buntes Licht auf dem Boden
  K.hauch({pulse:[.4,1],ps:5400},t=>{[[86,130],[236,130]].forEach(([x,y],n)=>{for(let i=0;i<70;i++){const u=(lsRnd(i,1,449+n)-.5)*50,v=(lsRnd(i,2,449+n)-.5)*20;if((u/25)**2+(v/10)**2>1)continue;const c=['220,80,70','90,130,230','90,190,110','240,190,80'][i%4];t.fillStyle=`rgba(${c},.13)`;t.fillRect(x+u+v|0,y+v|0,9,2)}})});
  K.strahlen([[43,84,12,26],[112,132,8,20],[210,206,8,20],[279,246,12,26]],'#fff0c0',.2)};

/* ---------- Archiv ---------- */
KG_BILD.archiv=K=>{
  K.mauer(0,0,320,92,22,11,['#2c2430','#403442','#4c3e4c','#584858','#665464'],451);kgGlas(K,160,17,6,66,['#c89a40','#a87838','#3a5a98','#8a4a3a'],452);
  const regal=(x0,x1,s)=>{K.R(x0-1,0,x1-x0+2,93,'#140c10');K.flaeche(x0,0,x1,92,(x,y)=>['#38221a','#4a2e20','#5e3c28'][kgStufe(lsRausch(x*2,y*.4,4,453),3,x,y,.4)]);
    for(let r=0;r<5;r++){const y=r*18-2;K.R(x0+3,y+2,x1-x0-6,14,'#120a0e');let x=x0+4;while(x<x1-6){const i=x*7+r*31,w=2+(lsRnd(i,1,s)*3|0),h=8+lsRnd(i,2,s)*5|0,c=['#8a2a2a','#2a4a8a','#3a6a3a','#9a7230','#5a2a5a','#6a4a34','#2a6a6a'][lsRnd(i,3,s)*7|0];if(lsRnd(i,4,s)>.9){x+=4;continue}
        if(lsRnd(i,5,s)>.9){for(let k=0;k<3;k++){K.R(x,y+15-k*4,9,3,'#d8c8a0');K.R(x,y+15-k*4,9,1,'#f4e8c8');K.R(x+4,y+15-k*4,1,3,'#a83a30')}x+=11;continue}
        K.R(x,y+16-h,w,h,c);K.R(x,y+16-h,1,h,lsHell(kgC(c),1.4));K.R(x,y+18-h,w,1,'#d8b050');if(h>10)K.R(x,y+12,w,1,'#d8b050');x+=w+(lsRnd(i,6,s)>.8?1:0)}
      K.R(x0,y+16,x1-x0,3,'#140c10');K.R(x0,y+16,x1-x0,2,'#7c5236');K.R(x0,y+16,x1-x0,1,'#a07048')}for(const x of[x0,x1-4]){K.R(x,0,4,92,'#6a4630');K.R(x,0,1,92,'#94663f')}};
  regal(2,66,454);regal(70,134,455);regal(186,250,456);regal(254,318,457);
  K.schleier(0,0,320,92,'#140a18',(x,y)=>.5-y*.004);
  // Leiter
  for(const a of[0,13]){K.linie(206+a,94,214+a,0,'#140c10',4);K.linie(206+a,94,214+a,0,'#b08450',2)}for(let i=0;i<9;i++){const x=206+i*.93;K.R(x+1,88-i*10.5,13,3,'#140c10');K.R(x+1,88-i*10.5,13,1,'#c89a60')}
  K.R(0,90,320,3,'#1c1420');kgFliesen(K,92,18,['#4c4248','#7c7070','#8a7e7a','#988c86','#a69a92'],458);K.flaeche(50,118,280,162,(x,y)=>{const d=Math.hypot((x-165)/112,(y-140)/20);return d>1?0:d>.97?'#241638':d>.86&&d<.93?'#d8b050':['#38245a','#432c68','#503678'][kgStufe(lsRausch(x,y*3,8,459),3,x,y)]});
  // Lesepult, Bücherstapel, lose Seiten
  for(const x of[22,292]){const y=118;K.schein(x+2,y,24,'#1c1018',.6,5);K.R(x-18,y-20,40,6,'#140c10');K.R(x-17,y-19,38,4,'#8c5c38');K.R(x-17,y-19,38,1,'#b88450');for(const a of[-15,15]){K.R(x+a-1,y-15,5,16,'#140c10');K.R(x+a,y-15,3,15,'#6a4630')}K.R(x-9,y-24,17,5,'#140c10');K.R(x-8,y-24,7,3,'#f4e8c8');K.R(x,y-24,7,3,'#e4d4ac');K.R(x+12,y-29,3,9,'#fbf6e8');K.R(x-16,y-26,6,6,'#8a2a2a');K.R(x-16,y-26,6,1,'#c85a4a');K.R(x-15,y-28,6,2,'#2a4a8a')}
  K.feuer([[35,88,2.6],[305,88,2.6]]);K.leuchten([[35,86,40,'#ffb850',.5],[305,86,40,'#ffb850',.5]],{fl:1,ps:1100});
  const stapel=(x,y,n)=>{for(let i=0;i<n;i++){const c=['#8a2a2a','#2a4a8a','#9a7230','#3a6a3a'][(i+x)%4],a=x+(lsRnd(i,x,461)-.5)*5;K.R(a-1,y-i*4-4,17,5,'#140c10');K.R(a,y-i*4-3,15,3,c);K.R(a+1,y-i*4-2,14,1,'#f0e4c4')}};stapel(60,104,5);stapel(246,106,4);stapel(8,172,4);stapel(296,174,5);
  for(let i=0;i<20;i++){const x=lsRnd(i,1,462)*310,y=98+lsRnd(i,2,462)*76;if(Math.hypot((x-165)/118,(y-140)/24)<1)continue;K.R(x,y,8,4,'#5a4a4a');K.R(x,y,7,3,'#f0e4c4');K.R(x+1,y+1,4,1,'#8a7a6a')}
  K.strahlen([[160,176,14,50]],'#ffe8b0',.2)};

/* ---------- Thronsaal im Schloss von Aurenhall ---------- */
KG_BILD.thron=K=>{
  K.mauer(0,0,320,94,22,11,['#5c4c50','#a08c78','#b09c86','#c0ac94','#d0bea6'],471);K.schleier(0,0,320,94,'#3a1c3c',(x,y)=>.34-y*.003);
  for(const[m,b]of[[58,18],[262,18]])K.flaeche(m-b-5,6,m+b+6,72,(x,y)=>!kgBogen(x,y,m,b+4,8,70)?0:!kgBogen(x,y,m,b,13,66)?(x<m?'#f4e8d0':'#a08c78'):(x-m+90)%9===0||y%11===0?'#5c4030':['#5c94d8','#84b4e8','#b4d4f0','#e4ecf0'][kgStufe((y-13)/56,4,x,y)]);
  for(const x of[104,220])kgBanner(K,x,10,26,58,['#5a1020','#8a1c2c','#ac3038']);for(const x of[20,300])kgBanner(K,x,10,22,58,['#16285a','#24407c','#38589c']);
  // Baldachin und Sonnenthron auf Stufen
  K.R(130,0,62,90,'#3a0c1c');K.flaeche(131,0,191,88,(x,y)=>KGF_ROT[kgStufe(.5+Math.sin((x-161)*.62)*.36-Math.abs(x-161)*.006,4,x,y,.4)]);for(let x=128;x<194;x++){const h=9+Math.abs(Math.sin((x-128)*.19))*5;K.R(x,0,1,h,'#8a1c2c');K.R(x,h,1,2,'#e0a92c');K.R(x,h+2,1,1,'#5a3a10')}
  K.schein(161,36,42,'#ffd060',.55);for(let i=0;i<13;i++){const a=Math.PI+i*Math.PI/12;K.linie(161+Math.cos(a)*14,34+Math.sin(a)*14,161+Math.cos(a)*(i%2?21:27),34+Math.sin(a)*(i%2?20:25),'#5a3a10',4);K.linie(161+Math.cos(a)*14,34+Math.sin(a)*14,161+Math.cos(a)*(i%2?20:26),34+Math.sin(a)*(i%2?19:24),'#f0c050',2)}
  K.flaeche(141,18,182,82,(x,y)=>{const d=Math.abs(x-161),o=Math.hypot(x-161,y-34)<16||y>=34&&d<16;if(!o)return y>54&&y<78&&d<21?(d>19.5||y<56?'#5a3a10':y<59?'#ffe28a':'#c88a24'):0;const i=Math.hypot(x-161,y-34)<11.5||y>=34&&d<11.5;return i?y>62?(y<65?'#d85058':'#98242f'):KGF_ROT[kgStufe(.5+Math.sin(x*.8)*.14-Math.sin(y*.8)*.14,3,x,y)+0]:d>14.6||y<20?'#7a5214':x<161?'#ffe28a':'#e0a92c'});
  for(const[y,w]of[[78,30],[83,40],[88,50]]){K.R(161-w-1,y-1,w*2+2,7,'#4c4258');K.R(161-w,y,w*2,5,'#c4b8a8');K.R(161-w,y,w*2,1,'#fbf6e8');K.R(161-14-(y-78)*.4,y,28+(y-78)*.8,5,'#98242f');K.R(161-14-(y-78)*.4,y,28+(y-78)*.8,1,'#d85058')}
  for(const x of[84,238])kgSaeule(K,x,0,95,17,KGF_MARMOR,1);for(const x of[-2,322])kgSaeule(K,x,0,95,17,KGF_MARMOR,1);
  kgFliesen(K,93,19,['#6c6070','#9c90a0','#9c90a0','#c8bcc0'],472,{schach:1});kgTeppich(K,93,161,22,58,KGF_ROT,473);
  // Feuerschalen
  for(const[x,y]of[[50,112],[276,112]]){K.schein(x,y,14,'#1c1024',.55,4);for(const a of[-6,0,6])K.linie(x+a*.4,y-20,x+a,y,'#3a2414',2);K.flaeche(x-11,y-26,x+12,y-17,(a,b)=>Math.abs(a-x)<11-(b-y+26)*.8?b<y-24?'#ffe28a':b<y-20?'#e0a92c':'#a8741c':0)}
  K.feuer([[50,86,6],[276,86,6]]);K.leuchten([[50,80,48,'#ffa040',.5],[276,80,48,'#ffa040',.5],[161,40,36,'#ffe080',.4]],{fl:1,ps:1000});K.strahlen([[58,108,12,30],[262,214,12,30]],'#fff0c8',.2)};

/* ---------- Sonnenburg: Hof vor dem Tor ---------- */
KG_BILD.burg=K=>{
  kgHimmel(K,['#4478cc','#5c8cd8','#78a4e2','#98bcea','#bcd4f0','#dce8f0']);kgTagwolken(K,5,8,30,3,481);
  const F=['#4a4458','#a89a88','#bcae98','#cec0a8','#e0d4bc','#f0e8d4'],licht=[];
  // hinterer Turm, Mauer, zwei Tortürme
  const dach=(m,b,y,h)=>{for(let j=0;j<h;j++){const r=Math.round((j+1)*b/h);K.R(m-r-1,y-h+j,r*2+2,1,'#2a1024');K.R(m-r,y-h+j,r*2,1,j%4===3?'#7a2a24':'#a3443a');K.R(m-r,y-h+j,Math.max(1,r*.6),1,j%4===3?'#a3443a':'#c4604e');K.R(m+r-r*.4,y-h+j,Math.max(1,r*.4),1,'#7a2a24')}K.R(m-b-2,y-1,b*2+4,2,'#2a1024');K.R(m-1,y-h-8,1,9,'#2a1024');K.R(m,y-h-8,9,5,'#e0a92c');K.R(m,y-h-8,9,1,'#ffe28a')};
  const turm=(m,b,o,u,s)=>{K.R(m-b-1,o,b*2+2,u-o,F[0]);K.mauer(m-b,o,m+b,u,10,6,[F[1],...F.slice(1)],s);K.schleier(m+b*.3,o,m+b,u,'#5c4c70',()=>.3);K.R(m-b-2,o+8,b*2+4,3,F[0]);K.R(m-b-1,o+8,b*2+2,2,F[5]);
    for(let y=o+17;y<u-16;y+=22){K.R(m-3,y-1,7,12,F[0]);K.R(m-2,y,5,10,'#28406a');K.R(m-2,y,2,5,'#5a80b4');licht.push([m-2,y,5,10])}};
  turm(112,13,18,80,482);dach(112,15,19,17);turm(214,12,24,80,483);dach(214,14,25,16);
  K.R(0,46,320,42,F[0]);K.mauer(0,48,320,88,13,7,[F[1],...F.slice(1)],484,['#8a8a68','#8c9c64','#a4b478']);for(let x=0;x<320;x+=14){K.R(x-1,38,10,11,F[0]);K.R(x,39,8,10,F[4]);K.R(x,39,8,2,F[5]);K.R(x+6,41,2,8,F[2])}K.R(0,48,320,2,F[5]);K.R(0,50,320,1,F[1]);
  for(const m of[126,198]){turm(m,16,24,90,485+m);dach(m,19,25,22)}
  // Tor
  K.flaeche(139,42,186,90,(x,y)=>!kgBogen(x,y,162,20,46,90)?0:!kgBogen(x,y,162,16,50,90)?(Math.floor(Math.atan2(y-64,x-162)*5)&1)?F[5]:F[2]:(x-146)%6<2?'#4a2c18':(y===62||y===78)?'#8a8c98':['#6a4024','#7e5030','#94623c'][kgStufe(lsRausch(x*2,y*.4,4,486),3,x,y)]);K.R(161,50,2,40,'#2a1608');K.R(157,70,2,3,'#ffe28a');K.R(165,70,2,3,'#ffe28a');
  for(const x of[126,198])kgBanner(K,x,56,16,28,['#16285a','#24407c','#38589c']);for(const x of[36,72,256,292])kgBanner(K,x,54,15,27,['#5a1020','#8a1c2c','#ac3038']);
  if(K.nacht)K.fenster(licht);
  K.boden(88,(u,v)=>LS_ART[LS_NR.stein].farbe(u,v),{s:25,fleck:.16});K.fleck(165,140,116,18,kgWeg('#a0865c','#b09468','#c0a678'),'#8c8068',487);
  // Übungspuppen, Strohballen, Beete
  for(const x of[30,60]){const y=112;K.schein(x,y,12,'#1c1424',.5,3);K.R(x-2,y-28,5,28,'#2a1c18');K.R(x-1,y-28,3,28,'#8a6440');K.R(x-12,y-22,25,5,'#2a1c18');K.R(x-11,y-21,23,3,'#a07850');K.R(x-7,y-24,15,16,'#2a1c18');K.R(x-6,y-23,13,14,'#c8a050');for(let i=0;i<9;i++)K.R(x-5+i*4%11,y-22+i*5%12,2,1,'#e8c878');K.krone(x,y-30,5,5,['#a07c38','#c8a050','#e0c070'],x);K.R(x-6,y-16,13,2,'#7a2a24')}
  {const x=272,y=112;K.schein(x+18,y,28,'#1c1424',.5,4);for(const[a,b]of[[0,0],[20,0],[10,-13]]){K.R(x+a-1,y+b-14,21,15,'#5e4418');K.flaeche(x+a,y+b-13,x+a+19,y+b,(i,j)=>lsRnd(i>>1,j,488)>.75?'#f0d488':lsRnd(i>>1,j,489)>.7?'#a47c34':'#cca24c');K.R(x+a+5,y+b-13,1,13,'#7a5420');K.R(x+a+13,y+b-13,1,13,'#7a5420')}}
  for(const[x,y]of[[4,170],[316,170]]){K.busch(x,y,22,KGF.laub,x);for(let i=0;i<8;i++)K.R(x-14+lsRnd(i,x,490)*28,y-16+lsRnd(i,1,490)*12,2,2,['#f08aa8','#ffffff','#f4d84c'][i%3])}};

/* ---------- Aurenhall: Platz vor der Kathedrale ---------- */
KG_BILD.stadt=K=>{
  kgHimmel(K,['#4a7cce','#6290da','#80a8e4','#a2c0ec','#c4d8f0','#e6eae8']);kgTagwolken(K,5,8,30,3,491);
  for(const[x,h,w]of[[60,40,16],[92,48,12],[228,46,14],[262,38,18],[300,44,12]]){K.R(x-w/2,86-h,w,h,'#a8b4d0');K.R(x-w/2,86-h,3,h,'#bcc8de');for(let j=0;j<12;j++)K.R(x-(j+1)*w/24-1,74-h+j,(j+1)*w/12+2,1,'#8094bc')}
  const l=[];{const G=gbKirche('stadt',0,2,10,4,5),dx=161-G.mitte,dy=88-96;K.bild(G.c,G.x0+dx,G.y0+dy);for(const[a,b,c,d]of G.licht)l.push([a+dx,b+dy,c,d])}
  const f=[];for(const[z,w,h,t,x]of[[2,3,3,1,-14],[6,3,3,1,38],[3,3,3,1,238],[9,3,3,1,290]])f.push(...K.haus('stadt',z,w,h,t,x,88).licht);
  if(K.nacht){K.fenster(f.filter((q,i)=>i%3));K.leuchten(l.map(([x,y,w,h])=>[x+w/2,y+h/2,13,'#ffd070',.6]))}
  K.boden(87,(u,v)=>LS_ART[LS_NR.stein].farbe(u,v),{s:26,fleck:.16});K.flaeche(0,88,320,134,(x,y)=>{const t=(y-88)/46,b=12+t*t*26,d=Math.abs(x-162)/b+(lsRausch(x,y*2,7,492)-.5)*.25;return d>1?0:kgStadtweg(x,y)});K.fleck(165,140,118,18,kgStadtweg,'#8c8068',493);
  // Marktstände
  const stand=(x,y,c)=>{K.schein(x+19,y,28,'#1c1424',.5,4);for(const a of[0,35]){K.R(x+a-1,y-30,4,31,'#1a1020');K.R(x+a,y-30,2,30,'#8a6440')}K.R(x-2,y-14,42,15,'#1a1020');K.R(x-1,y-13,40,13,'#7e5434');K.R(x-1,y-13,40,2,'#b88450');for(let i=0;i<7;i++)K.R(x+5*i+4,y-11,1,11,'#5a3a24');for(let i=0;i<13;i++){const q=['#d84c3c','#f0b030','#6aa840','#e87830'][i>>2&3];K.R(x+1+i*3,y-16-(i%2),3,3,'#1a1020');K.R(x+1+i*3,y-16-(i%2),2,2,q)}
    for(let i=0;i<7;i++){const q=i%2?'#f4ece0':c;for(let j=0;j<9;j++)K.R(x-4+i*6.7+(3-i)*(9-j)*.12,y-40+j,7,1,j>7?'#1a1020':j<2?lsHell(kgC(q),1.15):q);K.R(x-3+i*6.7,y-32,5,2,q)}};
  stand(12,116,'#c84c40');stand(270,116,'#3c68b0');
  for(const[x,y]of[[72,108],[250,108]]){K.schein(x,y,8,'#1c1424',.5,2);K.R(x-1,y-34,4,34,'#1a1020');K.R(x,y-34,2,33,'#5c5e70');K.R(x-3,y-2,8,3,'#1a1020');K.R(x-4,y-43,10,11,'#1a1020');K.R(x-3,y-41,8,7,K.nacht?'#ffd060':'#b8d0e0');K.R(x-3,y-43,8,2,'#5c5e70')}
  if(K.nacht)K.leuchten([[73,70,34,'#ffb850',.6],[251,70,34,'#ffb850',.6]]);
  for(const[x,y]of[[6,172],[314,172]]){K.R(x-15,y-8,30,12,'#1a1020');K.R(x-14,y-7,28,10,'#a8a0b0');K.R(x-14,y-7,28,2,'#d0cad8');K.busch(x,y-7,14,KGF.laub,x);for(let i=0;i<7;i++)K.R(x-10+lsRnd(i,x,494)*20,y-17+lsRnd(i,1,494)*9,2,2,['#f08aa8','#ffffff','#f4d84c'][i%3])}};
const kgStadtweg=kgWeg('#a0865c','#b4986c','#c4aa7c');

/* ---------- Wurzelgrund ---------- */
KG_BILD.wurzelgrund=K=>{
  K.flaeche(0,0,320,90,(x,y)=>['#140e10','#1e1614','#2a1e1a','#382a22'][kgStufe(lsRausch(x,y,24,501)*.7+lsRausch(x,y,6,502)*.35-.08,4,x,y)]);
  K.schein(160,70,110,'#2c8a78',.5,60);
  // dicke Wurzeln in zwei Lagen
  const wurzel=(x,y,w,dx,s,F)=>{const Z=[];let a=x,b=y;for(let i=0;i<120&&b<94;i++){a+=dx+(lsRausch(i,s,14,s)-.5)*2.2;b+=.95;Z.push([a,b,Math.max(2,w*(1-i/190))])}for(const[a,b,q]of Z)K.R(a-q/2-1,b-1,q+2,3,'#0e080a');for(const[a,b,q]of Z)K.flaeche(a-q/2,b,a+q/2,b+1,(i,j)=>F[kgStufe(.9-(i-a+q/2)/q*.85+(lsRausch(i*2,j*.4,4,s)-.5)*.6,F.length,i,j,.3)])};
  const H=['#241814','#32221a','#402c20','#4e3828'],V=['#38241a','#523626','#6e4c34','#8c6646','#a88058'];
  for(let i=0;i<14;i++)wurzel(i*25+lsRnd(i,1,503)*10,-4,6+lsRnd(i,2,503)*5,(lsRnd(i,3,503)-.5)*.9,504+i,H);K.nebel(74,18,'#4aa890',.3,21);
  for(const[x,w,d]of[[-4,20,.12],[36,13,-.22],[76,10,.28],[112,7,-.2],[214,7,.24],[248,10,-.26],[288,14,.2],[326,20,-.12]])wurzel(x,-4,w,d,520+x+9,V);
  K.boden(86,(u,v)=>{const n=lsRausch(u,v,22,531)*.7+lsRausch(u,v,6,532)*.3,r=lsRnd(u,v,533);return kgC(r<.04?'#2e2018':r>.975?'#8aa858':n<.34?'#3e5c34':n<.44?'#4c6a3a':n<.66?'#4c3a28':'#5a4632')},{s:27});
  const T=[[46,106,50,9],[284,108,48,9]],teich=(x,y)=>['#0f4a52','#14626a','#1c8484','#3cb0a4'][kgStufe(lsRausch(x,y*4,11,534)*.9,4,x,y)];for(const[x,y,a,b]of T)K.fleck(x,y,a,b,(i,j,d)=>d>.82?'#8af0e0':teich(i,j),'#241a14',x);
  K.schicht({f:3,ms:480},(q,i)=>{for(const[x,y,a,b]of T)for(let k=0;k<9;k++){const u=(lsRnd(k,x,535)-.5)*a*1.2,v=(lsRnd(k,y,536)-.5)*b*1.1;q.R(x+u+i*2,y+v,4+k%4,1,k%3?'#5ad8c8':'#c8fff0')}});
  K.fleck(165,139,114,18,(x,y)=>['#4a6c3a','#588046','#6a9450','#84ac5c'][kgStufe(.1+lsRausch(x,y*2.4,12,537)*.7,4,x,y)],'#33482a',538);
  // Leuchtpilze, Ranken, Laternen
  const P=[[16,96,1.6],[30,99,1],[88,94,1.2],[232,94,1.2],[298,97,1.7],[312,100,1],[20,168,2],[36,172,1.3],[300,170,2]];for(const[x,y,s]of P){K.schein(x,y-4*s,16*s,'#3cb0a4',.5);kgPilz(K,x,y,s,'#3cc0a8','#d8f0dc')}K.leuchten(P.map(([x,y,s])=>[x,y-6*s,15*s,'#6affd0',.6]),{ps:3300,pulse:[.45,1]});
  for(let i=0;i<13;i++){const x=12+i*25+lsRnd(i,1,539)*10,l=12+lsRnd(i,2,539)*24;for(let j=0;j<l;j++){K.px(x+Math.sin(j*.3+i)*1.6,j,'#3f6a3a');if(j%4===0)K.R(x-1+(j%8?2:-1),j,3,2,'#68954e')}K.R(x-1+Math.sin(l*.3+i)*1.6,l,2,2,'#7affc0')}
  const L=[[98,34],[160,24],[224,36]];for(const[x,y]of L){K.R(x,0,1,y-6,'#8a6a44');K.R(x-5,y-6,11,14,'#140c0e');K.R(x-4,y-5,9,2,'#a07848');K.R(x-4,y-3,9,8,'#ffc050');K.R(x-1,y-2,3,6,'#fff4c0');K.R(x-4,y+5,9,2,'#a07848')}K.leuchten(L.map(([x,y])=>[x,y,40,'#ffb050',.55]),{ps:2700});
  for(let i=0;i<20;i++)for(const x of kgWdh(lsRnd(i,1,540)*320|0)){const y=96+lsRnd(i,2,540)*80|0;if(Math.hypot((x-165)/120,(y-137)/30)>1)kgFarn(K,x,y,6+(y-90)/14,i)}};

/* ---------- Halle unter Kessel ---------- */
KG_BILD.glashalle=K=>{
  // Wand aus großen Glasbrüchen
  K.fels(0,0,320,90,['#05030a','#120c22','#1c1330','#2a1c48','#3a2860','#4a3478'],551,34,30);for(let i=0;i<40;i++)for(const x of kgWdh(lsRnd(i,1,552)*320|0)){const y=lsRnd(i,2,552)*80|0,l=4+lsRnd(i,3,552)*9;for(let j=0;j<l;j++)K.px(x+j*.6,y+j,j<l*.4?'#8a78c8':'#4a3a80')}
  // Mondfenster aus Glas in der Mitte
  K.schein(160,40,90,'#6a4ab0',.55,64);K.flaeche(118,0,203,80,(x,y)=>{const d=Math.hypot(x-160,y-38);if(d>38)return 0;if(d>35)return d>37?'#05030a':'#8a78c8';if(d>32)return'#2a1c48';const w=(Math.atan2(y-38,x-160)/6.283+.5)*12;if(d>15&&Math.abs(w%1-.5)>.47||Math.abs(d-24)<.6)return'#120c22';if(d<13)return Math.hypot(x-165,y-36)<11?(d>11?'#4a3478':'#0a0614'):'#f0e8ff';return lsHell(kgC(['#3a2470','#4c3290','#6444ac','#32205e'][(w+(d>24?2:0)|0)%4]),.9+lsRnd(x>>1,y>>1,553)*.25)});
  K.leuchten([[152,38,56,'#b090ff',.4]],{ps:4300});
  const kr=[[24,96,86,13],[74,92,70,10],[246,92,70,10],[296,96,86,13]];for(const[x,y,h,b]of kr){K.schein(x,y-h/2,42,'#6a3cc0',.45,54);K.R(x-b-4,y-6,b*2+9,8,'#05030a');K.R(x-b-3,y-5,b*2+7,6,'#4a2f88');K.R(x-b-3,y-5,b*2+7,1,'#a890f0');K.flaeche(x-b-1,y-h-20,x+b+2,y-4,(a,q)=>{const k=(q-y+h+20)/20,w=(k<1?Math.max(0,k):1)*b*(.9+lsRausch(q,x,20,554)*.16),d=(a-x)/w;if(!(Math.abs(d)<=1))return 0;if(Math.abs(d)>.9)return'#0a0614';return lsHell(kgC(d<-.55?'#8a68d8':d<-.4?'#e8dcff':d<.12?'#6a4ab8':d<.55?'#4a2f88':'#33205e'),.9+lsRausch(a*.5,q-a*.7,9,555)*.3)})}
  K.leuchten(kr.map(([x,y,h])=>[x,y-h/2,34,'#9a70f0',.42,50]),{ps:3700,pulse:[.45,1]});
  K.R(0,88,320,4,'#05030a');K.R(0,89,320,1,'#5a48a0');kgFliesen(K,91,20,['#0c0818','#1d1830','#221c38','#282142','#2e264a'],556);
  // Spiegelung der Kristalle im Glasboden, Teppich
  for(const[x,y,h,b]of kr)K.schleier(x-b,92,x+b,150,'#7a58d0',(a,q)=>(.5-(q-92)/110)*(1-Math.abs(a-x)/b)*((q>>1)%3?1:.5));
  kgTeppich(K,91,161,18,52,['#38102a','#4a1838','#5c2248','#8a3a68','#a884d8'],557);
  for(const[x,y]of[[50,112],[272,112],[14,172],[308,172]])for(const[a,h,w]of[[-7,13,5],[0,22,7],[7,11,5]])K.flaeche(x+a-w,y-h,x+a+w,y+1,(i,j)=>{const k=(j-y+h)/h,q=Math.min(1,k*2.4)*w*.5,d=(i-x-a)/q;return Math.abs(d)<=1?Math.abs(d)>.75?'#0a0614':d<-.1?'#c8b0ff':d<.3?'#8a68d8':'#4a2f88':0});
  // Kerzen der Dämmerung
  const k=[];for(let i=0;i<14;i++){const s=i%2?1:-1,x=161+s*(58+(i>>1)*15),y=98+(i*7%9);if(Math.abs(x-160)<150){K.R(x-1,y-5,4,6,'#05030a');K.R(x,y-5-(i%3),2,5+(i%3),'#c8c0d8');k.push([x,y-6-(i%3),1.8])}}K.feuer(k,['#5a3ac0','#9a70f0','#d8c0ff','#ffffff']);K.leuchten(k.map(([x,y])=>[x,y,13,'#a880ff',.45]),{ps:1500,fl:1})};

/* ---------- Die alte Höhle im Finale ---------- */
KG_BILD.urhoehle=K=>{const R=(x,y,w,h,c)=>K.R(x,y,w,h,c);
  K.fels(0,0,320,88,['#14162a','#2a2e4a','#363a58','#434868','#525a7e','#666e94'],561,30,20);K.schleier(0,0,320,88,'#101226',(x,y)=>.5-y*.006-Math.abs(x-160)*-.0008);
  // Malerei quer über die geglättete Wand
  K.schleier(20,20,300,64,'#5a6084',(x,y)=>.5*(1-Math.pow(Math.abs(y-42)/22,3))*(1-Math.pow(Math.abs(x-160)/140,6)));fhMalerei((x,y,w,h,c)=>R(24+x*1.25,28+y*1.9,Math.max(1,w*1.25),Math.max(1,h*1.9),c),0,0);
  K.boden(84,(u,v)=>LS_ART[LS_NR.urboden].farbe(u,v),{s:29});
  // Steinkreis der Kinder mit Moos und Blumen
  for(let i=0;i<30;i++){const a=i*Math.PI/15;K.stein(168+Math.cos(a)*116,143+Math.sin(a)*24,10,5,['#1c1f34','#4a4f6c','#626886','#8088a6','#a4acc6'],i)}
  K.fleck(168,140,102,17,(x,y)=>['#474c68','#525874','#5e6480'][kgStufe(lsRausch(x,y*2.4,12,562),3,x,y)],0,563);
  for(let i=0;i<260;i++){const a=lsRnd(i,1,564)*6.28,d=Math.sqrt(lsRnd(i,2,564)),x=168+Math.cos(a)*d*98,y=140+Math.sin(a)*d*16;R(x,y,3,1,i%3?'#4e8a5c':'#6aa870');if(i%17===0)K.blume(x,y,'#f4f0e0')}
  for(const[x,l,d,s]of[[8,86,10,1],[24,60,6,2],[44,34,4,3],[300,90,10,4],[284,58,6,5],[262,32,4,6],[150,14,4,7],[180,18,4,8]])fhWurzel(R,x,-4,x<160?.12:-.12,1,l,d,s+20);
  for(const[x,h]of[[70,22],[98,14],[124,20],[206,16],[232,26],[250,13]])for(let j=0;j<h;j++){const w=Math.max(1,Math.round((h-j)*.3));R(x-w-1,j,w*2+2,1,'#0e0f1c');R(x-w,j,w*2,1,'#363c5c');R(x-w,j,w,1,'#666e94')}
  // Kristalle: ihre Farbe hängt am Siegel, darum je Zustand eine eigene Schicht
  for(const mit of[true,false]){const nur=()=>!!S.seal===mit;K.hauch({nur},c=>{const k0=S.seal;S.seal=mit;c.imageSmoothingEnabled=false;
    for(const[x,y,n,z]of[[34,92,3,2],[66,90,2,1],[290,94,3,2],[258,90,2,1],[312,112,2,2],[8,120,2,2],[142,87,1,1],[200,87,1,1]]){const q=26*z,G=fhSchein(fhFarbe()[4],42);c.drawImage(G,x-q,y-10*z-q,q*2,q*2);c.drawImage(fhKristall(n),x-14*z,y-29*z,28*z,30*z)}S.seal=k0})}
  K.strahlen([[150,176,16,54],[158,196,6,22]],'#fff4ce',.24,{ps:5600,pulse:[.55,1]})};

/* ---------- Breitbild am PC: was links (x < 0) und rechts (x > 320) dazukommt ---------- */
// Flächen, Himmel und Boden laufen von selbst weiter; hier stehen nur die Dinge. Ohne Eintrag bleibt die Seite schlicht.
const KG_SEITE={};
{const zaun=(K,a,b,y,d='#2a1c16',h='#8a6440')=>{for(let x=a;x<b;x+=13){K.R(x-1,y,4,11,d);K.R(x,y,2,10,h)}};
 const dorf=K=>{K.kopie(270,30,326,85,-328);K.kopie(0,30,56,85,324)};
 KG_SEITE.feld=K=>{K.kopie(60,70,120,85,-120);K.kopie(200,72,260,85,120);zaun(K,-59,0,82);K.stein(-34,150,9,6,KGF.fels,3);K.busch(352,92,13,KGF.laub,77);K.busch(371,96,10,KGF.laub,78)};
 KG_SEITE.dorf=KG_SEITE.dorfleer=K=>{dorf(K);zaun(K,-58,0,88,'#1c1218','#6a4c3c')};KG_SEITE.dorfneu=K=>{dorf(K);zaun(K,-58,0,88,'#1c1218','#a07a50');K.kopie(262,84,320,105,58)};
 KG_SEITE.kessel=K=>{K.kopie(80,56,124,85,-136);K.kopie(176,52,228,86,152)};
 KG_SEITE.wald=K=>{K.kopie(110,0,172,83,-172);K.kopie(128,0,190,83,192);K.stamm(-38,0,96,17,KGF.rinde,141);K.stamm(360,0,94,15,KGF.rinde,142);for(const[x,y]of[[-52,6],[-28,2],[-8,8],[330,6],[352,3],[374,8]])K.krone(x,y,20,13,KGF.nebellaub,143+x)};
 KG_SEITE.garten=K=>{K.kopie(8,40,62,84,-68);K.kopie(268,40,322,84,68);K.krone(-50,10,26,20,KGF.laub,151);K.krone(372,8,24,20,KGF.laub,152)};
 KG_SEITE.bucht=K=>{K.kopie(2,0,38,47,-44);K.kopie(4,90,64,110,-64)};
 KG_SEITE.pass=K=>{for(const[x,y,h]of[[-52,84,20],[-38,83,15],[-20,84,18],[334,83,16],[350,84,22],[368,83,17],[-44,104,42],[362,108,46]])K.tanne(x,y,h,KGF.nadel,1)};
 KG_SEITE.kloster=K=>{for(const[x,y,h]of[[-50,76,17],[-34,75,13],[-14,76,16],[332,76,15],[350,75,19],[370,76,14]])K.tanne(x,y,h,KGF.nadel,1);K.stein(-36,120,9,6,KGF.fels,9,['#ffffff','#dce8f4'])};
 KG_SEITE.moor=K=>{kgKahl(K,-34,84,34,['#101a18','#1a2622'],161,3);kgKahl(K,356,84,36,['#101a18','#1a2622'],162,3);K.gras(-46,120,11,['#3a4a26','#5a6e34','#86984a'],5);K.gras(350,128,11,['#3a4a26','#5a6e34','#86984a'],5)};
 KG_SEITE.grab=K=>{K.stein(-34,104,8,13,KGF.fels,171);K.stein(354,102,8,13,KGF.fels,172)};
 KG_SEITE.archiv=K=>{K.kopie(2,0,62,88,-62);K.kopie(258,0,318,88,62)};
 KG_SEITE.burg=K=>{K.kopie(8,30,68,50,-68);K.kopie(250,30,310,50,68);K.kopie(84,50,112,84,-128)};
 KG_SEITE.stadt=K=>{K.kopie(232,0,284,85,-292,-60,-20);K.kopie(-19,0,17,85,363,342)};
 KG_SEITE.unterstadt=K=>{K.kopie(226,0,262,86,-286,-60,-26);K.kopie(-26,0,14,86,368,342)}}
