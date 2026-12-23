// Sunseal · Figuren, Gegner und Kulissen der Kopfgeldjagden (Ablauf und Texte in kopfgeld.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach aufstand.js, vor kopfgeld.js und monsterbuch.js).
/* Sieben Gesuchte. Vier davon macht erst das Siegel zu Ungeheuern (eigen + wahr, siehe unterstadt.js):
   kgghul Lambert, kgwurm Adele und neun Kinder, kgsack Eckhart mit seiner Tochter Rosalie, kgjaegerin Swantje.
   kgkeiler ist ein Keiler, kgfaehr ist wirklich ein Mörder, kghirsch ist älter als der Orden. */

/* ---------- Menschen ---------- */
Object.assign(LK,{
  kgfaehr:{hair:'#6a6a5a',hs:'short',beard:'#6a6a5a',skin:'#c8a888',a:{t:'leder',c:'#3a4a44',trim:'#7a8a6a'},h:{t:'hut',c:'#2e3a38'},w:{t:'schwert',k:'kgruder',c:'#7a5a3a'},cape:'#26322f',legs:'#22302e'},
  kglambert:{hair:'#b8b0a4',hs:'short',beard:'#b8b0a4',skin:'#d4ac8c',a:{t:'tunic',c:'#5a4c40',trim:'#8a7a64'},h:{t:'hut',c:'#3a322c'},w:{t:'stock',c:'#7a5a3a'},legs:'#3a322c'},
  kgadele:{hair:'#8a5a34',hs:'long',fem:1,skin:'#ecc4a0',a:{t:'robe',c:'#3a5a6a',trim:'#d8c8a0',sash:'#c8a868'},w:{t:'stock',c:'#7a5a3a'}},
  kgeckhart:{hair:'#5a3e28',hs:'short',beard:'#5a3e28',skin:'#d8a880',a:{t:'tunic',c:'#6a6a3a',trim:'#a89a5a'},legs:'#4a4030',w:{t:'stock',c:'#8a6a40'}},
  kgrosalie:{child:1,hair:'#8a5e3a',hs:'long',skin:'#f2ccac',a:{c:'#f0ece0'},legs:'#f0ece0'},
  kgswantje:{hair:'#d8b070',hs:'long',fem:1,skin:'#e4b890',a:{t:'leder',c:'#5a6a3e',trim:'#a88a50'},w:{t:'schwert',k:'kgbogen',c:'#8a5a30'},cape:'#3a4a30',legs:'#3a3226'}
});
Object.assign(NF,{
  kgfaehr:{f:'langm',bart:'stoppel',auge:'schmal',iris:'#8aa05a',alt:1,hut:'filz',schal:'#5a6a50',spott:1},
  kglambert:{f:'glatze',bart:'voll',auge:'weich',iris:'#6a7a8a',alt:2,hut:'filz',schal:'#7a6a54'},
  kgadele:{f:'dutt',auge:'klar',iris:'#5a7a5a',alt:1,schal:'#c86a4a'},
  kgeckhart:{f:'wirr',bart:'voll',auge:'weich',iris:'#6a5a3a',breit:1,schuerze:'#b8a06a'},
  kgrosalie:{f:'zoepfe',auge:'rund',iris:'#6a5a3a'},
  kgswantje:{f:'pferd',auge:'schmal',iris:'#5a8a6a',freck:1,schal:'#8a4a34'}
});
for(const id of['kgfaehr','kglambert','kgadele','kgeckhart','kgrosalie','kgswantje'])nfAnmelden(id);
Object.assign(PORT,{'Fährmann':'kgfaehr'});

// Stakruder: langer Schaft, breites Blatt
SW_BILD.kgruder=function(M,v){const h=smR(v.c,'#1a0c14');
  M.ds([[-6,0,.9],[15,0,.9]],h,{rand:1,h:.56});M.ds([[14,0,1.2],[17,0,2.5],[22,0,2.7],[25,0,1.7]],smR('#94744c','#1a0c14'),{rand:1,h:.6});M.dl(16,0,24,0,'#4a3222');M.dl(17,1.6,23,1.8,'#c8a878')};
// Jagdbogen mit aufgelegtem Pfeil
SW_BILD.kgbogen=function(M,v){const h=smR(v.c,'#1a0c14');
  M.ds([[-3,-10.5,.5],[2,-8.4,.9],[5,-4,1.2],[6,0,1.4],[5,4,1.2],[2,8.4,.9],[-3,10.5,.5]],h,{rand:1,h:.6});M.dl(-3,-10.5,-1.5,0,'#f0e8d8');M.dl(-3,10.5,-1.5,0,'#f0e8d8');
  M.dk(6,0,1.5,1.8,smR('#8a4a34'),{h:.56});M.dl(-1.5,0,14,0,'#e8d0a0');M.dv([[13,-1.6],[17,0],[13,1.6]],smStahl,{h:.7});M.dl(-1.5,-1.2,1.5,-1.2,'#c84a3a');M.dl(-1.5,1.2,1.5,1.2,'#c84a3a')};

/* ---------- Ungeheuer ---------- */
Object.assign(LK,{
  kgkeiler:{mon:'kgkeiler',dog:1,body:'#6a4a3a',dark:'#2a1a18'},
  kghirsch:{mon:'kghirsch',dog:1,body:'#e8ecf0',dark:'#8a94b0'},
  kgghul:{mon:'kgghul',dog:1,body:'#5a4a72',dark:'#1a1024',eigen:1,wahr:['kglambert']},
  kgwurm:{mon:'kgwurm',dog:1,body:'#4a3a78',dark:'#160c26',eigen:1,wahr:['kgadele']},
  kgsack:{mon:'kgsack',dog:1,body:'#3a2a52',dark:'#120a1e',eigen:1,wahr:['kgeckhart']}
});

// Der Borstenkönig: ein Berg von einem Keiler, im Kamm steckt ein Wagenrad
GB_BILD.kgkeiler=function(o,L,pose,fr,sw){
  const M=gbMal(1.08),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#6e4c3a','#1a0e18','#f8d8a8'),f=gbRamp('#4a3230','#140a16','#c89a80'),b=gbRamp('#3a2826','#0e0812','#d8a070'),za=gbRamp('#efe4c4','#5a3a28','#ffffff'),ho=gbRamp('#8a6034','#1a0c10','#ffd8a0'),t=GB_FELL,rn=(st||ru)&&fr?3:0,X=st?6:hu?-3:0,y=hu?2:q,ko=ca?-6:st?4:0;
  // Beine hinten
  M.kette([[26,46,5],[24+rn,53,3],[25+rn,59,2.4]],f);M.kette([[53,46,5],[55-rn,53,3],[55-rn,59,2.4]],f);
  M.ruck(X*.4,y*.5);M.kette([[13,34,1.6],[8,30-q,1.2],[7,35-q*2,1]],r);
  // Rad im Rücken
  M.k(27,13,11,11,ho);M.k(27,13,8,8,'#241420',null,0);for(let i=0;i<4;i++){const a=i*.785+.3;M.ln(27-Math.cos(a)*8,13-Math.sin(a)*8,27+Math.cos(a)*8,13+Math.sin(a)*8,ho[3],1.4)}M.k(27,13,2.6,2.6,ho);
  // Leib mit hohem Widerrist
  M.k(28,37,16.4,13.4,r,t);M.k(43,33,17,16.4,r,t,0);M.g(26,47,46,49,4,4.4,gbRamp('#8a6a54','#1a0e18','#ffe0b8'),t,0);
  // Borstenkamm
  for(let i=0;i<13;i++){const x=16+i*3.3,k=Math.sin((i+1)/14*3.14),h=24.6-k*8.4;M.kette([[x+2,h+3,1.8],[x-1,h-3-k*4,1.1],[x-4-(fr?1:0),h-6-k*7,.4]],b,null,0)}
  // Narben und ein alter Pfeil
  M.ln(24,34,30,39,'#c09080');M.ln(26,32,32,37,'#c09080');M.ln(38,40,33,29,'#c8a878',1.2);M.v([[33,29],[30,27],[33,25],[35,28]],'#c84a3a');
  // Beine vorn
  M.ruck(X*.4,0);M.kette([[23,45,5.6],[20-rn,53,3.2],[21-rn,58.4,2.6]],r,t);M.kette([[46,46,5.8],[46+rn,53,3.4],[47+rn,58.4,2.6]],r,t);for(const x of[21-rn,47+rn,25+rn,55-rn]){M.p(x-2,58.6,'#1a1016',5,2);M.p(x,58.6,'#5a4a44')}
  // Kopf
  M.ruck(X,y+ko);M.k(57,36,11,10.6,r,t);M.g(60,39,74,44,7,4.4,r,t);M.k(76,44,3.4,4.6,gbRamp('#c88078','#2a0c1c','#ffd8c8'));M.p(76,42,'#4a1820',1,2);M.p(78,42,'#4a1820',1,2);
  M.v([[50,28],[54,16],[59,27]],r);M.v([[52,26],[54.4,19],[57,26]],'#a06a60');M.v([[59,27],[65,18],[65,29]],f);
  if(st||ca){M.v([[61,46],[74,48],[69,54],[61,51]],'#4a1018');M.g(60,51,69,54,2,1.4,r)}else M.ln(62,47,74,48,r[0]);
  // Hauer
  M.kette([[66,48,2],[71,46,1.8],[73,40,1.4],[71,34,.5]],za);M.kette([[60,48,1.8],[62,44,1.6],[61,38,.5]],za);
  if(zu)M.ln(60,34,65,35,r[0]);else{M.k(62.6,34,2.4,2,'#1a080c',null,0);M.k(63,34,1.5,1.3,'#ffb030',null,0);M.p(62.6,33.4,'#ffffff')}M.ln(58,30.6,66,33,r[0],1.4);
  if(st||ca||fr)for(const[a,c]of[[82,42],[85,39],[84,46]])M.k(a+(fr?1:0),c,1.8,1.2,'#e8e4e0',null,0);
  return M.aus(L)};

// Der Weiße Hirsch: Moos und kleine Lichter im Geweih
GB_BILD.kghirsch=function(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#e4e6ee','#3a4070','#ffffff'),f=gbRamp('#a8aecb','#262c5a','#e8f0ff'),ge=gbRamp('#a88a62','#2a1a20','#fff0c8'),mo=gbRamp('#6aa04a','#14301c','#d8ff9a'),rn=(st||ru)&&fr?4:0,X=st?5:hu?-3:0,ko=st?12:ca?-3:hu?3:q,t=(x,y)=>gbZ(x>>1,y>>2)>.86?-.1:0;
  const huf=(x,y)=>{M.p(x-1,y,'#5a4a5a',4,2);M.p(x-1,y,'#8a7a8a',2,1)};
  // Beine hinten
  M.kette([[25,41,3.6],[23+rn,48,1.9],[26+rn,58,1.2]],f);huf(26+rn,58);M.kette([[47,41,3],[49-rn,49,1.6],[48-rn,58,1.2]],f);huf(48-rn,58);
  M.ruck(X*.4,q*.5);M.kette([[17,33,2.4],[13,36,1.8],[13,40,.6]],r);
  M.kette([[24,34,7.6],[31,34.6,6.4],[38,35,7],[46,34,8.8]],r,t);M.k(24,35,8,8.4,r,t,0);M.k(47,36,8.4,9.6,r,t,0);M.k(45,29,5,4,r,t,0);for(const[a,c]of[[27,29],[32,30],[37,30],[22,31]])M.p(a,c,'#ffffff',2,1);for(const[a,c]of[[30,39],[35,40],[40,41]])M.p(a,c,r[2],3,1);
  M.ruck(X*.4,0);M.k(22,38,5.6,6.4,r,t,0);M.kette([[21,42,4],[18-rn,48.6,2],[21-rn,58,1.3]],r);M.k(21.6,39.6,4.6,4.4,r,t,0);huf(21-rn,58);M.kette([[47,43,3.4],[46.6+rn,50,1.8],[45+rn*1.4,58,1.4]],r);huf(45+rn*1.4,58);
  // Hals mit Mähne
  M.ruck(X,ko*.5);M.kette([[48,33,6.6],[54,24,4.8],[57,17,3.8]],r,t);for(const[a,c]of[[48,38],[52,35],[55,30],[57,25]])M.kette([[a-1,c-4,2],[a+1,c,1.6],[a,c+4,.5]],r,null,0);
  M.ruck(X,ko);
  // Geweih: zwei Stangen, darin Moos und Lichter
  const st1=(d,ra)=>{const P=(x,y)=>[56+(x-56)*d.s+d.x,y+d.y];M.kette([[...P(56,11),1.7],[...P(50,3),1.6],[...P(47,-7),1.4],[...P(51,-16),.6]],ra);for(const[a,b,c,e]of[[51,4,43,1],[48,-3,39,-7],[47.4,-8,41,-16],[53,6,58,-1],[48.6,-10,55,-13]])M.g(...P(a,b),...P(c,e),1.2,.5,ra)};
  st1({s:-1,x:3,y:1},gbRamp('#7a6448','#1c1220','#d8c098'));st1({s:1,x:0,y:0},ge);
  for(const[a,b,n]of[[50,2,2],[47,-6,2.2],[44,0,1.4],[62,3,1.8],[65,-6,2]]){M.k(a,b+1,n+.6,n*.8,mo);M.kette([[a,b+2,.9],[a+(sw?1:0),b+6,.4]],mo,null,0)}
  for(const[a,b,k]of[[43,0,0],[39,-8,1],[41,-17,0],[51,-17,1],[69,-9,0],[61,-15,1],[74,-7,1]]){M.k(a,b,(k===fr?2.5:1.9),(k===fr?2.5:1.9),'#7ab84a',null,0);M.k(a,b,1.3,1.3,'#f0ffb0',null,0);M.p(a,b,'#ffffff')}
  // Kopf
  M.v([[54,14],[46,12],[53,19]],r);M.k(58,16,5,4.8,r,t);M.g(60,17,69,21,3.4,2,r);M.k(69.4,21,1.8,1.6,gbRamp('#6a6480'));M.v([[56,12],[52,6],[59,11]],f);
  if(zu)M.ln(59,16,63,16.6,r[0]);else{M.k(61,15.6,1.9,2,'#1a2040',null,0);M.k(61.3,15.8,1.1,1.2,'#8ae0ff',null,0);M.p(60.4,14.8,'#ffffff')}
  if(ca||st)M.ln(64,22,69,23,'#4a3a5a');
  M.ruck();for(const[a,b]of[[16,58],[34,59],[60,58],[70,59]]){M.ln(a,b+1,a+(sw?1:0),b-3,mo[3]);M.k(a+(sw?1:0),b-4,1.2,1.1,a%4?'#ffe07a':'#ffffff',null,0)}
  return M.aus(L)};

// Der Knochensammler: ein krummer Ghul mit Spaten. Die Knochen auf seinem Rücken sind sauber gebündelt
GB_BILD.kgghul=function(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#6a5a84','#0c0618','#d8c0ff'),f=gbRamp('#463a60','#0a0514','#a890d8'),tu=gbRamp('#382848','#07030e','#8a70b0'),kn=gbRamp('#e0d8c0','#3a2c44','#ffffff'),ho=gbRamp('#6a4a34','#140a14','#e0b080'),ei=gbRamp('#8a90a8','#14142a','#ffffff'),X=st?6:hu?-4:0,y=hu?2:q,ff=fr?1:0;
  for(const[a,c]of[[14,8],[36,11],[58,8]])M.k(a,59,c,2.2,'#1c1228',null,0);
  // Bündel auf dem Rücken: Schädel und lange Knochen, mit Schnur verknotet
  M.ruck(X*.6,y);for(const[a,b,c,d]of[[24,30,5,2],[26,28,14,-5],[28,28,24,-8],[22,34,0,12]]){M.g(a,b,c,d,1.5,1.4,kn);for(const e of[-1,1])M.k(c+e*1.5,d-1,1.7,1.6,kn)}
  M.k(19,24,11,12.4,gbRamp('#8a7458','#1a0e1a','#f0d8a8'),(x,yy)=>(x+yy)%4===0?-.16:0);M.ln(10,20,29,28,'#3a2424',1.6);M.ln(13,32,25,15,'#3a2424',1.6);
  M.k(14,13,5,4.8,kn);M.k(12.8,13,1.2,1.4,'#1a0c20',null,0);M.k(16.4,13,1.2,1.4,'#1a0c20',null,0);M.ln(12,17,17,17,'#5a4a5a');
  // Beine
  M.ruck(X*.4,0);M.kette([[30,44,4.4],[24,50,3],[25,58,2.4]],f);M.g(24,59,31,59.4,1.8,1.2,f);M.kette([[41,44,4.4],[48,50,3],[45,58,2.4]],r);M.g(44,59,52,59.4,2,1.2,r);
  // krummer Leib in Lumpen
  M.ruck(X*.8,y);M.kette([[35,44,8],[36,34,9],[44,24,7.6]],r,GB_HAUT);for(let i=0;i<4;i++)M.ln(38+i*1.6,40-i*4.6,48+i*.6,37-i*4,f[1]);
  M.v([[26,30],[36,22],[42,30],[46,48],[41,45],[38,53],[33,47],[28,53],[25,44]],tu,(x,yy)=>(x+(yy>>1))%6===0?-.2:0);
  // Kopf: tief, lang, mit traurigen Ohren
  M.ruck(X+(st?3:0),y+(ca?-4:0));M.v([[46,16],[36,10],[45,22]],f);M.k(52,18,8.4,7.6,r,GB_HAUT);M.g(54,22,62,25,4.6,3,r);M.v([[50,13],[42,3],[54,11]],r);
  if(zu){M.ln(51,17,55,18,r[0]);M.ln(58,18,61,18.6,r[0])}else for(const a of[53,60]){M.k(a,17.4,2.4,2.2,'#0a0410',null,0);M.k(a+.2,17.6,1.4,1.3,'#ff3a5c',null,0);M.p(a,17,'#ffd0dc')}
  if(st||ca||hu){M.k(61,25.6,3.4,3.2,'#1a0410',null,0);for(const a of[58.6,61,63.2])M.v([[a-1,23],[a+1,23],[a,26]],'#f0e8d0')}else{M.ln(56,26.6,64,26,r[0]);for(const a of[58,61])M.p(a,25.6,'#f0e8d0',1,2)}
  // Arme und Spaten
  const sp=(a,b,c,d)=>{const n=Math.hypot(c-a,d-b),u=(c-a)/n,v=(d-b)/n,P=(l,s)=>[a+u*l-v*s,b+v*l+u*s];M.g(a,b,c,d,1.3,1.3,ho);M.g(...P(0,-3),...P(0,3),1.2,1.2,ho);M.v([P(n,-4.4),P(n,4.4),P(n+9,4),P(n+13,0),P(n+9,-4)],ei);M.ln(...P(n+1,0),...P(n+10,0),ei[1])},
    hd=(a,b)=>{M.k(a,b,2.6,2.4,r);for(const[d,e]of[[3,-2],[4,1],[2,3.4]])M.g(a,b,a+d,b+e,1,.5,kn)};
  if(st){sp(34,28,68,34);M.kette([[40,28,4],[48,36,3],[52,32,2.4]],r);hd(52,31)}
  else if(ca){sp(62,34,54,-6);M.kette([[42,28,4],[56,28,3],[59,18,2.4]],r);hd(59,17)}
  else{sp(58,8,62,46);M.kette([[42,28,4],[50,38,3],[60,30,2.4]],r);hd(60,29)}
  M.kette([[33,28,4],[28,40,3],[32,51+ff,2.2]],r);hd(33,52+ff);
  return M.aus(L)};

// Der Lindwurm vom Pass: zehn Glieder, zwanzig Beine, und durch alle läuft dasselbe Seil
GB_BILD.kgwurm=function(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#54428a','#0a0518','#c8b8ff'),f=gbRamp('#382a62','#080412','#9080d8'),ba=gbRamp('#8a7ab8','#1a1030','#f0e8ff'),se=gbRamp('#d8b070','#3a1c18','#fff4c0'),ff=fr?1:0,X=st?6:hu?-4:0,ko=ca?-6:st?5:hu?3:q;
  for(let i=0;i<7;i++)M.k(-10+i*13,60,8,1.8,'#d8e4f8',null,0);
  // Glieder von hinten nach vorn; die hinteren sind klein und tragen Mützen
  const G=[[-13,50,5],[-5,46,5.4],[3,49,5.8],[11,43,6.2],[19,46,6.6],[27,39,7],[35,42,7.4],[42,35,7.8],[48,28,8]].map(([a,b,c],i)=>[a+X*i/9,b+((i+(sw?1:0))%2?1.4:-1)+(i>6?ko*(i-6)*.25:0),c]);
  G.forEach(([a,b,c],i)=>{const h=(i+ff)%2;for(const[d,ra]of[[2.4,f],[-2.4,r]])if(b+c<59)M.kette([[a+d,b+c*.5,1.9],[a+d*1.7+(h?1.6:-1),(b+c+59)/2,1.4],[a+d*1.6+(h?2.6:-1.6),59,1.1]],ra);
    M.k(a,b,c,c*.96,i%2?r:gbRamp('#4a3a80','#0a0518','#b8a8ff'),GB_HAUT);M.v([[a-2,b-c+1],[a+1.4,b-c+1],[a-1.4,b-c-4-(i%3)]],i%3===1?ba:f);
    if(i<7){if(zu)M.p(a+.6,b-.6,f[0],3,1);else{M.p(a,b-2,'#ff5a7a',2,2);M.p(a+3,b-2,'#ff5a7a',1,2)}}});
  // das Seil
  for(let i=0;i<G.length-1;i++){const[a,b,c]=G[i],[d,e,h]=G[i+1],mx=(a+d)/2,my=Math.max(b+c*.35,e+h*.35)+2.4;M.kette([[a,b+c*.45,.9],[mx,my,.8],[d,e+h*.45,.9]],se,null,0);M.k(a,b+c*.45,1.3,1.3,se,null,0)}
  // das letzte Glied winkt
  M.kette([[G[0][0]-3,G[0][1]-1,1.4],[G[0][0]-7,G[0][1]-6-ff*2,1.1],[G[0][0]-6-ff*2,G[0][1]-11,.9]],r);
  // Hals und Kopf
  M.ruck(X,ko);M.kette([[50,28,7.4],[54,18,6.4],[58,10,6]],r,GB_HAUT);for(const[a,b]of[[51,31],[55,24],[58,17]])M.k(a+3,b,3.4,2.4,ba,null,0);
  for(const[a,b,c,d]of[[54,4,44,-8],[59,2,54,-13]])M.kette([[a,b,2.2],[(a+c)/2-2,(b+d)/2,1.6],[c,d,.5]],ba);
  M.k(60,6,8.4,7.4,r,GB_HAUT);M.g(63,8,74,11,5,3.4,r);
  const m=st||ca||hu?1:0;if(m){M.v([[62,12],[76,13],[72,20],[62,18]],'#1a0410');M.g(61,18,71,20.4,2.4,1.4,r);for(const a of[66,69.6,73])M.v([[a-1.2,12.4],[a+1.2,12.4],[a,16]],'#f4ecd8')}else{M.ln(63,13.4,76,13,r[0]);for(const a of[67,72])M.v([[a-1,13],[a+1,13],[a,15.6]],'#f4ecd8')}
  if(zu)M.ln(60,5,66,6,r[0]);else{M.k(63,5,3,2.6,'#0a0410',null,0);M.k(63.4,5.2,1.9,1.7,'#ff3a5c',null,0);M.p(62.6,4,'#ffd0dc',2,1)}M.p(75,8.4,f[0],2,1);
  // ein Zopf, wo eine Mähne sein sollte
  M.kette([[53,6,3],[47,13,2.6],[45,21,1.8],[46+ff,26,.6]],gbRamp('#6a4a7a','#140820','#d8b0e8'));M.p(44,20,'#d8b070',3,2);
  return M.aus(L)};

// Der Sackmann: hoch und dürr, Finger wie Weidenruten. Den Sack trägt er mit beiden Händen
GB_BILD.kgsack=function(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#4a3468','#08030f','#c0a0f0'),f=gbRamp('#30204a','#06020c','#8a70c0'),h=gbRamp('#7a6298','#120820','#e8d0ff'),sa=gbRamp('#9a7e54','#241420','#ffe8b8'),ru=gbRamp('#8a6a3a','#1a0c14','#f0d088'),X=st?5:hu?-4:0,y=hu?2:q,ff=fr?1:0;
  for(const[a,c]of[[24,8],[42,10],[56,7]])M.k(a,59,c,2,'#140a20',null,0);
  M.ruck(X*.4,0);M.kette([[36,42,3.6],[32,50,2.6],[33,58,2]],f);M.g(32,59,39,59.4,1.8,1,f);M.kette([[46,42,3.6],[50,50,2.6],[49,58,2]],r);M.g(48,59,56,59.4,1.8,1,r);
  // langer Mantel aus geflochtenen Weiden und Fetzen
  M.ruck(X*.7,y);M.v([[36,12],[50,12],[54,30],[57,50],[52,46],[49,55],[44,48],[39,56],[35,47],[30,52],[32,30]],r,(x,yy)=>((x>>1)+(yy>>1))%4===0?-.17:((x>>1)-(yy>>1))%4===0?.08:0);M.ln(45,14,46,46,f[0]);
  // der Sack: rund, warm, oben eng gebunden. Eine kleine Beule wandert
  M.ruck(X*.9,y+(ca?-3:0));M.k(20,27,15.6,16.6,sa,(x,yy)=>(x*2+yy)%7===0?-.13:(x-yy)%9===0?.08:0);M.g(27,14,33,9,5,3,sa);M.k(34,7,4,3,sa);M.kette([[28,9,1],[31,13,1.1],[35,14,1]],gbRamp('#c84a3a','#2a0c14'));
  M.v([[10,33],[17,32],[18,39],[11,40]],gbRamp('#7a8a5a','#1a1c1a','#e0f0b0'));for(const[a,b]of[[10,32],[17,31],[18,39],[11,40]])M.p(a,b,'#f0e0c0',2,1);
  M.k(7+ff*1.6,23-ff,3.4,3.2,sa);M.ln(24,18,28,30,sa[1]);M.ln(14,15,9,22,sa[5]);
  // Kopf unter breitem Hut
  M.ruck(X,y);M.g(43,12,46,4,3,2.8,h);M.k(48,0,6,7.6,h);M.kette([[50,6,2],[52,12,1.6],[50,18,.5]],f);M.kette([[46,6,1.8],[46,13,1.4],[44,17,.5]],f);
  M.k(46.6,-7,13,2.8,f);M.v([[39,-8],[42,-19],[50,-20],[55,-8]],f);M.ln(40,-9,54,-9,'#8a6a3a',1.6);
  if(zu){M.ln(47,0,50,.4,r[0]);M.ln(52,.4,54,0,r[0])}else for(const a of[48.6,53]){M.k(a,0,2,2.1,'#08030f',null,0);M.k(a+.2,.2,1.2,1.3,'#ff3a5c',null,0);M.p(a,-.4,'#ffd0dc')}
  if(st||ca||hu)M.k(52,5,1.8,2.2,'#1a0410',null,0);else M.ln(50,5,54,4.6,h[0]);
  // Arme: einer hält immer den Sack
  const fi=(a,b,L)=>{M.k(a,b,2.2,2,h);for(const[c,d]of L)M.kette([[a,b,1.1],[a+c*.6,b+d*.5,.9],[a+c,b+d,.4]],ru)};
  M.kette([[37,15,3.6],[29,25,2.8],[25,35,2.2]],r);fi(24,36,[[-7,-2],[-8,2],[-5,6],[0,8]]);
  if(st){M.kette([[49,16,3.6],[60,20,2.8],[70,18,2.2]],r);fi(71,18,[[10,-6],[12,-1],[11,4],[7,8]])}
  else if(ca){M.kette([[49,16,3.6],[61,10,2.8],[64,-3,2.2]],r);fi(64,-4,[[-5,-10],[0,-12],[5,-10],[9,-5]])}
  else{M.kette([[49,16,3.6],[59,24,2.8],[58,34+ff,2.2]],r);fi(58,35+ff,[[-3,9],[1,11],[5,9],[8,5]])}
  return M.aus(L)};

/* ---------- Kulissen ---------- */
ORT_BILD.kgkahn=function(R,x,y){// flacher Kahn, darin elf Paar Stiefel
  const w=Math.round(Math.sin(now/800));y+=w;R(x-9,y+11,36,3,'rgba(10,20,24,.4)');R(x-10,y+3,37,8,'#160e10');R(x-9,y+4,35,6,'#5a4430');R(x-9,y+4,35,1,'#9a7a52');R(x-9,y+8,35,1,'#3a2a20');R(x-13,y+1,5,5,'#160e10');R(x-12,y+2,4,3,'#6a5038');R(x+25,y+1,5,5,'#160e10');R(x+25,y+2,4,3,'#6a5038');
  for(let i=0;i<8;i++){const a=x-6+i*4;R(a,y,3,5,i%3?'#2e2220':'#4a3428');R(a,y,3,1,'#8a6a54')}
  R(x+22,y-13,1,15,'#2a1c14');R(x+20,y-14,5,6,'#160e10');R(x+21,y-13,3,4,Math.sin(now/210)>.3?'#d8f07a':'#a8c84a');
};
ORT_BILD.kgkorb=function(R,x,y,e){// drei Kupfer auf einem Stein, eine Decke, ein Huhn im Korb
  R(x-9,y+12,34,3,'rgba(20,16,32,.35)');R(x-9,y+5,12,9,'#1a1420');R(x-8,y+6,10,7,'#8a8a94');R(x-8,y+6,10,2,'#b8b8c4');for(let i=0;i<3;i++){R(x-7+i*3,y+4,3,2,'#5a2a14');R(x-7+i*3,y+4,2,1,'#e08a4a')}
  R(x+5,y+8,11,6,'#1a1420');R(x+6,y+9,9,4,'#a83a34');R(x+6,y+10,9,1,'#e8d8b0');R(x+6,y+12,9,1,'#e8d8b0');
  if(e.leer)return;const h=Math.floor(now/600)%4===0?1:0;R(x+16,y+5,11,9,'#1a1420');R(x+17,y+6,9,7,'#b8884a');for(let i=0;i<4;i++)R(x+17+i*2+(i&1),y+7+i%2*3,2,1,'#7a5428');R(x+18,y+1+h,7,5,'#1a1420');R(x+19,y+2+h,5,4,'#f4ece0');R(x+22,y-1+h,3,4,'#f4ece0');R(x+22,y-2+h,2,1,'#d8342c');R(x+25,y+h,2,1,'#e8a030');R(x+23,y+h,1,1,'#1a1420');
};

/* ---------- Werte ---------- */
Object.assign(EN,{
  kgkeiler:{boss:1,real:1,lvS:1,n:'Borstenkönig',tn:'Borstenkönig',look:'kgkeiler',hp:820,atk:26,def:14,mag:6,spd:9,xp:65,g:0,wk:'feuer',lines:['*schnaubt*','*scharrt mit den Hufen*','*Ein Wagenrad knarrt*']},
  kgfaehr:{boss:1,human:1,lvS:1,n:'Der Fährmann',tn:'Ruppert',look:'kgfaehr',hp:950,atk:27,def:11,mag:18,spd:12,xp:68,g:0,wk:'licht',lines:['Steigt ruhig ein, es ist nicht tief.','Schöne Stiefel habt Ihr da.','Bisher hat sich keiner beschwert.']},
  kgghul:{boss:1,lvS:1,n:'Knochensammler',tn:'Lambert',look:'kgghul',hp:980,atk:28,def:13,mag:18,spd:9,xp:72,g:0,wk:'licht',lines:['Nicht auf die Reihe treten!','Der hier war noch nicht dran.','Leise! Sie liegen doch gerade erst.']},
  kgwurm:{boss:1,lvS:1,n:'Lindwurm vom Pass',tn:'Adele',look:'kgwurm',hp:1080,atk:26,def:13,mag:23,spd:9,xp:76,g:0,wk:'feuer',rs:'eis',lines:['Festhalten! Alle festhalten!','Nicht stehen bleiben!','Wer ist der Letzte? Durchzählen!']},
  kgsack:{boss:1,lvS:1,n:'Der Sackmann',tn:'Eckhart',look:'kgsack',hp:1000,atk:30,def:12,mag:20,spd:12,xp:79,g:0,wk:'licht',lines:['Leise. Sie schläft.','Den Sack bekommt Ihr nicht!','Nur noch bis zum Waldrand!']},
  kghirsch:{boss:1,real:1,lvS:1,n:'Der Weiße Hirsch',tn:'Der Weiße Hirsch',look:'kghirsch',hp:1060,atk:26,def:13,mag:29,spd:14,xp:83,g:0,wk:'eis',rs:'licht',lines:['*Moos rieselt aus dem Geweih*','*Ein Atemzug, warm wie Sommer*','*Die kleinen Lichter flackern*']},
  kgjaegerin:{boss:1,lvS:1,n:'Schattenschützin',tn:'Swantje',look:'kgswantje',hp:1020,atk:31,def:12,mag:12,spd:16,xp:83,g:0,lines:['Du bist es wirklich.','Sie haben gesagt, du lächelst dabei.','Drei Kupfer. Mehr hatten sie nicht.']}
});
Object.assign(LORE,{
  kgkeiler:['Ein Keiler, so groß wie ein Heuwagen. Er greift alles an, was Räder hat.','Ein Keiler. Er mag Rüben und keine Zöllner. Mehr steckt nicht dahinter.'],
  kgfaehr:['Er bietet Reisenden im Irrmoor seinen Kahn an. Elf sind eingestiegen. Keiner kam drüben an.','Ruppert. Elf Reisende, elf Paar Stiefel. Auf diesem Aushang war jedes Wort wahr.'],
  kgghul:['Ein Ghul, der in Kessel die Toten ausgräbt und ihre Knochen forträgt.','Lambert, der Totengräber. Der Orden hat in Kessel eine Grube zugeschüttet. Lambert macht Gräber daraus, eines nach dem anderen.'],
  kgwurm:['Ein Wurm mit zwanzig Beinen. Er kriecht über den Bergpass und weint, um Mitleid zu wecken.','Adele, Lehrerin. Sie führte neun Kinder über den Pass, alle an einem Seil, damit keines im Schnee verloren geht.'],
  kgsack:['Er schleicht nachts in die Schlafsäle der Novizen und stopft Kinder in seinen Sack.','Eckhart, Korbmacher. In dem Sack war seine Tochter Rosalie. Der Orden hatte sie zuerst geholt.'],
  kghirsch:['Ein Dämon mit Moos im Geweih. Wo er schläft, verlieren Gebete ihre Kraft.','Ein Hirsch, älter als der Orden. Wo er schläft, wachsen die Kräuter nach. Der Alte Kreis hat ihm nie einen Namen gegeben. Das stand ihnen nicht zu.'],
  kgjaegerin:['Eine Schützin aus Schatten. Sie lauert Rittern des Ordens auf.','Swantje, Jägerin. Siebzehn Leute hatten zusammengelegt: drei Kupfer, ein Huhn und eine Decke. Den Dämon mit der Sonne hat sie gefunden.']
});
Object.assign(FAEH,{
  kgkeiler:[{gross:1,n:['Straßenräumer','Road Clearer'],a:'alle',m:1.4,fx:'staub',c:['#e0b080','#6a4a3a'],v:['scharrt. Der Boden bebt bis zum Wegrand.','paws the ground. The earth shakes all the way to the roadside.']},
    {n:['Hauer','Tusks'],a:'hieb',m:1.4,b:['mark',2],fx:'klaue',c:['#fff4d0']},
    {n:['Dreckfontäne','Mud Spray'],a:'wurf',m:.6,st:['blind',.7,2],fx:'staub',c:['#8a6a4a','#4a3424']},
    {n:['Dickes Fell','Thick Hide'],a:'selbst',b:['def',2],g:.6,c:['#c89a70']},
    {n:['Überrollen','Trample'],a:'alle',m:.8,ph:2,fx:'wucht',c:['#e0b080']}],
  kgfaehr:[{gross:1,n:['Letzte Überfahrt','Last Crossing'],a:'hieb',mag:1,m:2.2,fx:'flut',c:['#a8d86a','#1c4a44'],v:['stößt den Kahn vom Ufer ab und nickt jemandem zu.','pushes the boat off the bank and nods at someone.']},
    {n:['Ruderschlag','Oar Blow'],a:'hieb',m:1.35,b:['schwach',2],fx:'wucht',c:['#c8a878']},
    {n:['Falsches Licht','False Light'],a:'stat',alle:1,st:['blind',.4,2],fx:'nebel',c:['#d8f07a']},
    {n:['Taschen leeren','Empty the Pockets'],a:'hieb',m:.9,raub:1,fx:'hieb',c:['#ffe07a']},
    {n:['Moorgas','Bog Gas'],a:'alle',mag:1,m:.7,st:['gift',.35,1],ph:2,fx:'nebel',c:['#a8d86a']}],
  kgghul:[{gross:1,n:['Offenes Grab','Open Grave'],w:['Weit ausgeholter Spaten','Wide Swing of the Spade'],a:'alle',m:1.4,fx:'haende',c:['#c8b0ff','#3a2a52'],v:['stößt den Spaten in die Asche. Etwas klopft zurück.','drives the spade into the ash. Something knocks back.']},
    {n:['Knochenwurf','Bone Throw'],w:['Eine Handvoll Erde','A Handful of Dirt'],a:'wurf',m:1.1,st:['blind',.3,2],c:['#e0d8c0','#8a7a9a']},
    {n:['Grabeskälte','Chill of the Grave'],w:['Ein stilles Gebet','A Silent Prayer'],a:'heil',h:.09,max:2,c:['#c8b0ff']},
    {n:['Schaufelhieb','Shovel Strike'],w:['Spatenstiel','Spade Handle'],a:'hieb',m:1.35,fx:'wucht',c:['#c0c4d8']},
    {n:['Wache über den Knochen','Guarding the Bones'],w:['Sich vor die Gräber stellen','Standing Before the Graves'],a:'selbst',b:['def',2],g:.6,c:['#a890d8']}],
  kgwurm:[{gross:1,n:['Lawinenschrei','Avalanche Scream'],w:['Alle rufen um Hilfe','Everyone Calls for Help'],a:'alle',mag:1,m:1.4,fx:'eis',c:['#d8f0ff','#8a78d8'],v:['richtet sich auf. Alle Glieder holen gleichzeitig Luft.','rears up. Every segment draws breath at once.']},
    {n:['Zwanzig Beine','Twenty Legs'],w:['Treten und Strampeln','Kicking and Flailing'],a:'hieb',m:.7,mal:2,fx:'klaue',c:['#b8a8ff']},
    {n:['Umschlingen','Coil'],w:['Das Seil spannen','Pulling the Rope Tight'],a:'hieb',m:.9,b:['schwach',2],fx:'netz',c:['#d8b070']},
    {n:['Eishauch','Ice Breath'],w:['Ein Schneeball','A Snowball'],a:'wurf',mag:1,m:1.25,fx:'eis',c:['#d8f0ff']},
    {n:['Einrollen','Curl Up'],w:['Die Kleinen in die Mitte','Little Ones in the Middle'],a:'selbst',b:['def',2],g:.7,c:['#b8a8ff']}],
  kgsack:[{gross:1,n:['Ab in den Sack','Into the Sack'],w:['Mit aller Kraft stoßen','A Desperate Shove'],a:'hieb',m:2.3,fx:'finster',c:['#e8c888','#2a1840'],v:['öffnet den Sack einen Spaltbreit und sieht hinein.','opens the sack a crack and looks inside.']},
    {n:['Rutenfinger','Switch Fingers'],w:['Weidenruten','Willow Switches'],a:'hieb',m:1.3,b:['mark',2],fx:'klaue',c:['#d8b060']},
    {n:['Schlaflied aus dem Dunkel','Lullaby from the Dark'],w:['Er summt für seine Tochter','Humming for His Daughter'],a:'stat',alle:1,st:['schlaf',.35,2],fx:'noten',c:['#c8a8ff']},
    {n:['Schwarzer Mann','The Bogeyman'],w:['Lautes Geschrei','Shouting'],a:'alle',mag:1,m:.75,b:['schwach',2],fx:'finster',c:['#8a60c0']},
    {n:['Ins Unterholz','Into the Undergrowth'],w:['Sich vor den Sack stellen','Shielding the Sack'],a:'selbst',b:['def',2],g:.7,c:['#8aa05a']}],
  kghirsch:[{gross:1,n:['Hundert Sommer','A Hundred Summers'],a:'alle',mag:1,m:1.4,fx:'dorn',c:['#d8ff9a','#3a7a3a'],v:['senkt das Geweih. Unter Kaels Stiefeln wächst Gras.','lowers its antlers. Grass grows beneath Kael’s boots.']},
    {n:['Geweihstoß','Antler Thrust'],a:'hieb',m:1.35,fx:'wucht',c:['#fff0c8']},
    {n:['Irrlichter','Will-o’-the-Wisps'],a:'wurf',mag:1,m:.65,mal:2,c:['#f0ffb0','#7ab84a']},
    {n:['Blütenstaub','Pollen'],a:'stat',alle:1,st:['schlaf',.35,2],fx:'nebel',c:['#ffe8a0']},
    {n:['Morgentau','Morning Dew'],a:'heil',h:.09,max:2,ph:2,c:['#9fffb0']}],
  kgjaegerin:[{gross:1,n:['Siebzehn Namen','Seventeen Names'],w:['Ein ruhiger Schuss','One Steady Shot'],a:'hieb',m:2.3,fx:'hieb',c:['#fff0c0','#c84a34'],v:['legt einen Pfeil auf und spricht leise mit ihm.','nocks an arrow and speaks to it softly.']},
    {n:['Schwarzer Pfeil','Black Arrow'],w:['Gezielter Pfeil','Aimed Arrow'],a:'wurf',m:1.3,c:['#e8d0a0','#c84a3a']},
    {n:['Pfeilhagel','Hail of Arrows'],w:['Drei schnelle Pfeile','Three Quick Arrows'],a:'alle',m:.75,fx:'hieb',c:['#e8d0a0']},
    {n:['Fußangel','Snare'],w:['Hasenschlinge','Rabbit Snare'],a:'stat',b:['schwach',2],fx:'netz',c:['#c8b890']},
    {n:['Kalter Blick','Cold Stare'],w:['Den Wind prüfen','Testing the Wind'],a:'selbst',b:['atk',2],g:.6,c:['#d8e8c0']}]
});
Object.assign(PHASE,{
  kgkeiler:['Der Borstenkönig schüttelt sich. Das Wagenrad fliegt davon und rollt den ganzen Hang hinunter.'],
  kgfaehr:['Der Fährmann wischt sich den Mund ab. »Zwölf ist auch eine schöne Zahl.«'],
  kgghul:['Der Knochensammler legt sein Bündel vorsichtig ab. Erst dann hebt er wieder den Spaten.'],
  kgwurm:['Das Seil reißt fast. Der Kopf dreht sich um und zählt die Glieder nach.'],
  kgsack:['Der Sackmann bindet den Sack fester zu. Seine Rutenfinger zittern.'],
  kghirsch:['Der Hirsch atmet aus. Auf der ganzen Lichtung öffnen sich Blüten.'],
  kgjaegerin:['Die Schützin tritt einen Schritt zurück. Sie sieht noch einmal auf den Zettel, dann auf Kaels Brust.']});
Object.assign(BOSSRUF,{
  kgkeiler:['*ein Brüllen, das die Vögel aus den Bäumen wirft*','*grunzt, beinahe beleidigt*'],
  kgfaehr:['Wartet. Wir können doch über die Stiefel reden.','Ich habe eine kranke Mutter!'],
  kgghul:['Dreiundvierzig habe ich schon! Dreiundvierzig!','Wer macht denn dann weiter...'],
  kgwurm:['Eins! Zwei! Drei! Weiterzählen!','Neun... wo ist die Neun?'],
  kgsack:['Ihr habt sie doch nicht einmal vermisst! Ihr habt sie gezählt!','Lauf, Rosalie... wenn ich es sage... lauf...'],
  kghirsch:['*Irgendwo im Wald antwortet etwas*','*Er sieht Kael an, als würde er warten*'],
  kgjaegerin:['Kannst du dich überhaupt erinnern? An einen einzigen?','Dann sag ihnen... ich habe getroffen...']});
Object.assign(BA_FARBE,{kgkeiler:['#ffc890','#4a2418'],kgfaehr:['#d8f07a','#14322e'],kgghul:['#d8c0ff','#1e1230'],kgwurm:['#d8f0ff','#241a54'],kgsack:['#f0d088','#1c0e2e'],kghirsch:['#e0ffa8','#1c4a2c'],kgjaegerin:['#fff0c0','#4a1c1c']});

/* ---------- Szenen der angekündigten Angriffe ---------- */
Object.assign(BA_BILD,{
  kgkeiler:{async 'Straßenräumer'(e,z){
    // Eine Straße voller Karren. Danach eine Straße ohne Karren
    ulBuehne(3900,['#2a1c34','#a85a40','#f8c070'],['#9a7444','#3a2418'],(k,a)=>{ulBerge('#5a3038',26,1.3,a);g.globalAlpha=a;
      for(let i=0;i<4;i++){const x=70+i*66,q=EASE.o(ulK(k,.3+i*.045,.55+i*.045)),y=UL_BODEN-6-Math.sin(q*3.1)*70;g.save();g.translate(x+q*70,y);g.rotate(q*(5+i));g.fillStyle='#2a1410';g.fillRect(-14,-9,28,11);g.fillStyle='#a87444';g.fillRect(-13,-8,26,9);g.fillStyle='#e8d8b0';g.fillRect(-11,-15,22,7);for(const d of[-8,8]){ulKreis(d,4,5,'#2a1410',a);ulKreis(d,4,2.6,'#c89a5a',a)}g.restore()}g.globalAlpha=a});
    await baLaden(e,'#ffc890',900);baGrollen();shake(8,1200*spdF());e.pose='strike';e.run=1;
    for(let i=0;i<16;i++)ulBild(900,k=>{const x=e.x+(e.ox||0)+10-i*3,y=z.my+6-(i*13%20);ulKreis(x-k*30,y-k*22,4+k*11,'#e0b888',(1-k)*.55)},i%2,i*55);
    await baHin(e,z.mx-30,z.my,620,EASE.i);e.run=0;baEin(z,z.mx,z.my,'#ffc890',['#a87444','#e8d8b0','#6a4a3a','#ffffff'],22,'#ffe8c0');ulRisse(z.mx,z.my,1200,'#ffb060',12,130);
    ulBild(1300,k=>{const x=z.mx+k*150,y=z.my-20-Math.abs(Math.sin(k*8))*36*(1-k);g.save();g.translate(x,y);g.rotate(k*16);ulKreis(0,0,13,'#2a1410',1-ulK(k,.8,1));ulKreis(0,0,11,'#a87444',g.globalAlpha);ulKreis(0,0,8,'#3a2018',g.globalAlpha);g.fillStyle='#c89a5a';g.fillRect(-9,-1,18,2);g.fillRect(-1,-9,2,18);g.restore()});
    await sleep(950);await baHeim(e,420)}},
  kgfaehr:{async 'Letzte Überfahrt'(e,z){
    // Nacht auf dem Moorsee. Elf Hüte schwimmen auf dem Wasser, dann greift es nach dem zwölften
    ulBuehne(4200,['#040c10','#12302e','#3a6a50'],['#1c4a44','#040e10'],(k,a)=>{ulMond(250,28,14,a,['#e8f8b0','#b8d08a','#a8d86a']);baWolken('#4a7a64',a*.5,8,24,26);g.globalAlpha=a;
      for(let i=0;i<11;i++){const x=14+i*28,y=UL_BODEN+2+(i%3)*9+Math.sin(now/420+i)*1.5,q=ulK(k,.04+i*.022,.12+i*.022);g.globalAlpha=a*q;g.fillStyle='#0a1414';g.fillRect(x-8,y,16,3);g.fillRect(x-4,y-5,8,6);g.fillStyle='#8a9a5a';g.fillRect(x-4,y-1,8,1)}
      g.globalAlpha=a;const X=90+Math.sin(now/900)*4,Y=UL_BODEN-3;ulVieleck([[X-44,Y-8],[X+44,Y-8],[X+34,Y+4],[X-34,Y+4]],'#0a0e10');g.fillRect(X-4,Y-38,9,31);g.fillRect(X-9,Y-40,19,3);g.fillRect(X-4,Y-46,9,7);g.fillRect(X+14,Y-44,2,50);ulKreis(X-32,Y-18,5+Math.sin(now/120),'#d8f07a',a*.9);ulKreis(X-32,Y-18,14,'#d8f07a',a*.18);g.globalAlpha=a});
    await baLaden(e,'#d8f07a',1600);const{tx,ty}=z;
    ulBild(1900,k=>{const q=EASE.o(ulK(k,0,.3)),a=1-ulK(k,.8,1);g.save();g.globalAlpha=a*.9;g.fillStyle='#0a2422';g.beginPath();g.ellipse(tx,ty+2,46*q,13*q,0,0,7);g.fill();for(let i=0;i<4;i++){g.globalAlpha=a*.7;g.strokeStyle=i%2?'#a8d86a':'#4a9a84';g.lineWidth=1.5;g.beginPath();g.ellipse(tx,ty+2,(12+i*10)*q,(3.4+i*2.8)*q,0,now/200+i,now/200+i+4.6);g.stroke()}g.restore()},1);
    await sleep(420);
    for(let i=0;i<11;i++)ulBild(1100,k=>{const w=i/11*6.28,x=tx+Math.cos(w)*34,y=ty+4+Math.sin(w)*9,h=EASE.o(ulK(k,0,.35))*(34+i%3*7),n=EASE.i(ulK(k,.35,.6)),X=x+(tx-x)*n*.7,a=1-ulK(k,.75,1);g.save();g.globalAlpha=a;g.lineCap='round';for(const[b,c]of[[7,'#06120f'],[4,i%2?'#5a8a72':'#4a7a68']]){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-3,y-h*.6,X,y-h);g.stroke();for(const d of[-3,0,3]){g.lineWidth=b*.4;g.beginPath();g.moveTo(X,y-h);g.lineTo(X+d+(tx-X)*.12,y-h-6);g.stroke()}}g.restore()},i%2,i*24);
    await sleep(700);baEin(z,tx,ty,'#a8d86a',['#a8d86a','#4a9a84','#d8f8e0'],17,'#d8f0b0');for(let i=0;i<12;i++)ulBild(800,k=>ulKreis(tx-24+i*4.4,ty-k*(50+i*7%30),2.6-k,'#c8f0a0',1-k),0,i*30);await sleep(1050)}},
  kgghul:{async 'Offenes Grab'(e,z){
    // Asche über Kessel. Ein Grab nach dem anderen geht auf, bis der Boden unter der Gruppe fehlt
    ulBuehne(4100,['#0a0612','#2c1e40','#6a4a70'],['#4a4054','#100a18'],(k,a)=>{ulMond(58,30,15,a,['#e8dcf8','#b8a8d0','#c8a8ff']);baHaeuser('#0e0818',a);g.globalAlpha=a;for(let i=0;i<14;i++){const x=10+i*23,y=UL_BODEN+4+(i%2)*13,q=EASE.o(ulK(k,.05+i*.026,.16+i*.026));g.fillStyle='#0a0510';g.beginPath();g.ellipse(x,y,9*q,3.4*q,0,0,7);g.fill();if(q>.4){g.fillStyle='#5a4c64';g.fillRect(x-9,y+3,18*q,2);g.fillStyle='#a89ab8';g.fillRect(x-1,y-13*q,3,10);g.fillRect(x-4,y-10*q,9,3)}}
      for(let i=0;i<20;i++){g.globalAlpha=a*.5;g.fillStyle='#c8bcd0';g.fillRect((i*37+now/40)%330-5,(i*23+now/60)%110,2,1)}g.globalAlpha=a});
    await baLaden(e,'#d8c0ff',1450);e.pose='strike';baGrollen();shake(5,900*spdF());
    ulBild(2000,k=>{const q=EASE.o(ulK(k,0,.3)),a=1-ulK(k,.82,1),b=58*q,t=20*q;g.save();g.globalAlpha=a;ulVieleck([[z.mx-b-5,z.my-t],[z.mx+b+5,z.my-t],[z.mx+b+9,z.my+t+4],[z.mx-b-9,z.my+t+4]],'#6a5a74');ulVieleck([[z.mx-b,z.my-t+3],[z.mx+b,z.my-t+3],[z.mx+b+4,z.my+t],[z.mx-b-4,z.my+t]],'#06030a');ulVieleck([[z.mx-b,z.my-t+3],[z.mx+b,z.my-t+3],[z.mx+b-3,z.my-t+11],[z.mx-b+3,z.my-t+11]],'#2c1e34');g.restore()},1);
    for(let i=0;i<9;i++)ulBild(1200,k=>{const x=z.mx-52+i*13,h=EASE.o(ulK(k,0,.4))*(26+i*7%15),a=1-ulK(k,.76,1),y=z.my+8+(i%2)*6;g.save();g.globalAlpha=a;g.lineCap='round';for(const[b,c]of[[6,'#1a0c20'],[3.4,'#e0d8c8']]){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(k*9+i)*3,y-h);g.stroke();for(const d of[-4,-1.4,1.4,4]){g.lineWidth=b*.42;g.beginPath();g.moveTo(x+Math.sin(k*9+i)*3,y-h);g.lineTo(x+d+Math.sin(k*9+i)*3,y-h-7);g.stroke()}}g.restore()},i%2,260+i*40);
    await sleep(820);baEin(z,z.mx,z.my,'#d8c0ff',['#e0d8c8','#8a7a9a','#5a4c64'],19,'#e8dcff');await sleep(1150)}},
  kgwurm:{async 'Lawinenschrei'(e,z){
    // Zehn Stimmen rufen, der Berg antwortet
    ulBuehne(4300,['#101a3a','#4a5a94','#c8d8f4'],['#e8f0ff','#6a7ab0'],(k,a)=>{const w=k>.3&&k<.6?Math.sin(now/22)*1.6:0;g.save();g.translate(w,0);ulBerge('#5a6aa4',62,.4,a);ulBerge('#e4ecff',40,2.1,a);ulBerge('#a8b8e4',22,3.3,a);g.restore();g.globalAlpha=a;
      for(let i=0;i<10;i++){const x=36+i*13,h=i===9?15:8+(i*5%3),y=UL_BODEN+2;g.fillStyle='#241848';g.fillRect(x,y-h,5,h);ulKreis(x+2.5,y-h-1,i===9?4:3,'#241848',a);if(i){g.strokeStyle='#d8b070';g.lineWidth=1;g.beginPath();g.moveTo(x-9,y-6);g.quadraticCurveTo(x-4,y-2,x+1,y-6);g.stroke()}if(k>.1&&k<.4){const q=(k*9+i*.31)%1;g.globalAlpha=a*(1-q);g.strokeStyle='#ffffff';g.beginPath();g.arc(x+2,y-h-3,3+q*13,-2.4,-.7);g.stroke();g.globalAlpha=a}}
      for(let i=0;i<34;i++){g.globalAlpha=a*.8;g.fillStyle='#ffffff';g.fillRect((i*31+now/14)%336-8,(i*19+now/22)%120,2,2)}g.globalAlpha=a});
    await baLaden(e,'#d8f0ff',1300);baGrollen();shake(8,1700*spdF());
    ulBild(1900,k=>{const q=EASE.i(ulK(k,0,.55)),a=1-ulK(k,.8,1),X=-110+q*(z.mx+150);g.save();g.globalAlpha=a;for(const[c,d,n]of[['#7a8ac4',16,1],['#c0d0f4',8,2],['#ffffff',0,3]])for(let i=0;i<13;i++){const x=X-i*22+Math.sin(now/70+i*n)*4,y=24+q*96-i*9+d+(i*17*n%26);ulKreis(x,y,26-(i%4)*4-d*.4,c,a)}g.restore()});
    for(let i=0;i<13;i++)ulBild(900,k=>{const q=EASE.i(k);baBrocken(-30+q*(z.mx+50+i*6),-20+q*(z.my+10)-Math.abs(Math.sin(k*9+i))*18,5+i%4*2,k*9+i,['#3a4a84','#a8b8e8','#e0e8ff','#ffffff'])},0,i*55);
    await sleep(1020);baEin(z,z.mx,z.my,'#d8f0ff',['#ffffff','#c0d0f4','#8a9ad4'],21,'#f0f8ff');for(let i=0;i<9;i++)ulBild(1200,k=>ulKreis(z.mx-56+i*14,z.my+4-k*26,15+k*9,'#f0f6ff',(1-k)*.6),i%2,i*30);await sleep(1200)}},
  kgsack:{async 'Ab in den Sack'(e,z){
    // Ein Schlafsaal bei Nacht. Eine lange Hand am Fenster, dann wird es überall Sackleinen
    const{tx,ty}=z;
    ulBuehne(4200,['#06040e','#1e1438','#4a3468'],['#3a2a3c','#0c0814'],(k,a)=>{for(let i=0;i<4;i++){const x=22+i*80;g.globalAlpha=a;g.fillStyle='#0c0818';g.fillRect(x-2,10,38,56);g.fillStyle='#7a8ad8';g.fillRect(x+1,13,32,50);g.fillStyle='#c8d4ff';g.fillRect(x+1,13,32,3);g.fillStyle='#0c0818';g.fillRect(x+16,13,2,50);g.fillRect(x+1,36,32,2)}
      const q=EASE.io(ulK(k,.06,.34));g.globalAlpha=a*q;g.lineCap='round';for(let i=0;i<5;i++){g.strokeStyle='#0a0612';g.lineWidth=5-i*.4;g.beginPath();g.moveTo(330,20);g.quadraticCurveTo(260-i*10,6+i*8,238-q*70-i*4,18+i*11);g.stroke()}
      for(let i=0;i<8;i++){const x=-4+i*42;g.globalAlpha=a;g.fillStyle='#140c20';g.fillRect(x,UL_BODEN-12,30,16);g.fillStyle=i===4&&k>.32?'#2a1c38':'#d8d0e8';g.fillRect(x+3,UL_BODEN-9,24,5);if(!(i===4&&k>.32))ulKreis(x+8,UL_BODEN-11,3.4,'#e8c0a0',a)}g.globalAlpha=a});
    await baLaden(e,'#f0d088',1500);await baHin(e,tx-54,ty,300,EASE.i);e.pose='strike';
    ulBild(1500,k=>{const q=EASE.i(ulK(k,0,.4)),p=ulK(k,.46,.56),a=1-ulK(k,.86,1),y=ty-128+q*104,b=(34-p*8)*(.7+q*.3);g.save();g.globalAlpha=a;const S=(d,c)=>ulVieleck([[tx-b*.5-d,y-34-d],[tx+b*.5+d,y-34-d],[tx+b+d,y-6],[tx+b*1.04+d,y+26+d],[tx-b*1.04-d,y+26+d],[tx-b-d,y-6]],c);S(2,'#1a0c14');S(0,'#9a7e54');g.fillStyle='#7a6040';for(let i=-3;i<=3;i++)g.fillRect(Math.round(tx+i*b*.28),Math.round(y-26),2,48);g.fillStyle='#c8a878';g.fillRect(Math.round(tx-b*.8),Math.round(y-8),4,24);
      if(p<1&&q<1){g.fillStyle='#08040c';g.beginPath();g.ellipse(tx,y+26,b,8,0,0,7);g.fill()}if(p>0){const t=Math.sin(now/38)*5*(1-ulK(k,.7,.9));ulKreis(tx+t,y+4,12,'#b8986a',a);ulKreis(tx-t*1.4,y+14,9,'#b8986a',a);g.globalAlpha=a;g.fillStyle='#c84a3a';g.fillRect(tx-b*.5,y-34,b,4)}g.restore()});
    await sleep(720);baEin(z,tx,ty,'#f0d088',['#9a7e54','#e8d0a0','#c8a8ff'],18,'#fff0d0');await sleep(950);await baHeim(e,420)}},
  kghirsch:{async 'Hundert Sommer'(e,z){
    // Hundert Jahre in einem Atemzug: Gras, Blüten, Bäume, und die Zeit geht mitten durch die Gruppe
    ulBuehne(4500,['#1c3a4a','#6ab88a','#fff0a8'],['#5a9a4a','#1c4a2c'],(k,a)=>{const t=ulK(k,.04,.6);for(let i=0;i<5;i++){const w=(t*5+i/5)%1;ulSonne(-20+w*360,96-Math.sin(w*3.14)*84,9,a*.55*Math.sin(w*3.14))}
      for(let i=0;i<9;i++){const x=12+i*38,h=EASE.o(ulK(k,.08+i*.03,.55+i*.02))*(54+(i*23%28));g.globalAlpha=a;g.fillStyle='#3a2a28';g.fillRect(x-3,UL_BODEN+4-h,6,h);for(const[d,u,s]of[[0,1,17],[-11,.8,12],[11,.76,12],[0,.62,13]])ulKreis(x+d*h/70,UL_BODEN+4-h*u,s*h/70,i%2?'#3a8a44':'#4aa050',a);ulKreis(x-4,UL_BODEN-h,6*h/70,'#a8e07a',a*.8)}
      for(let i=0;i<44;i++){const x=(i*23)%324,h=EASE.o(ulK(k,.03+i%7*.02,.22+i%7*.02))*(7+i%5*3);g.globalAlpha=a;g.fillStyle=i%2?'#a8e06a':'#5ab84a';g.fillRect(x,UL_BODEN+6-h,1,h);if(i%4===0)ulKreis(x,UL_BODEN+5-h,2,['#ffffff','#ffd84a','#ff9ab8'][i%3],a)}g.globalAlpha=a});
    await baLaden(e,'#e0ffa8',1900);baGrollen();shake(6,1100*spdF());
    for(let i=0;i<9;i++)baRanke(z.mx-60+i*15,z.my+8+(i%2)*6,54+(i*19%34),i%2?18:-18,5,['#14301c','#4a8a3a','#a8e06a'],1500,i*42,i%2);
    await sleep(620);baEin(z,z.mx,z.my,'#e0ffa8',['#ffffff','#a8e06a','#ffd84a','#ff9ab8'],18,'#f8ffd8');
    for(let i=0;i<26;i++)ulBild(1300,k=>{const x=z.mx-64+i*5+Math.sin(k*7+i)*7,y=z.my+6-k*(50+i*13%60);ulKreis(x,y,2.4,['#ffffff','#ffe07a','#ff9ab8','#d8ff9a'][i%4],1-k)},0,i*18);await sleep(1300)}},
  kgjaegerin:{async 'Siebzehn Namen'(e,z){
    // Siebzehn Lichter am Himmel. Eines nach dem anderen fällt auf die Pfeilspitze
    const{tx,ty}=z,[cx,cy]=ulPC(e);
    ulBuehne(4300,['#0a0812','#2a1830','#8a3a34'],['#2a2024','#0a060c'],(k,a)=>{baHaeuser('#0c060c',a*.95,k>.1?1:0);g.globalAlpha=a;for(let i=0;i<17;i++){const x=20+i*17.5,y=16+(i*29)%44,q=EASE.i(ulK(k,.14+i*.017,.3+i*.017)),X=x+(cx+24-x)*q,Y=y+(cy-12-y)*q;ulKreis(X,Y,6*(1-q*.5),'#ffd890',a*.25);ulKreis(X,Y,2.4,'#fff4d0',q>=1?0:a)}g.globalAlpha=a});
    await baLaden(e,'#fff0c0',1750);e.pose='strike';
    ulBild(520,k=>{g.save();g.globalCompositeOperation='lighter';ulKreis(cx+24,cy-12,6+k*20,'#fff0c0',.8*(1-k));ulKreis(cx+24,cy-12,5,'#ffffff',1);g.restore()});await sleep(480);
    ulBild(420,k=>{const q=EASE.i(Math.min(1,k*1.5)),x0=cx+24,y0=cy-12,x=x0+(tx-x0)*q,y=y0+(ty-26-y0)*q,v=Math.atan2(ty-26-y0,tx-x0);g.save();g.globalCompositeOperation='lighter';for(const[b,c,al]of[[13,'#c84a34',.4],[6,'#ffc070',.7],[2,'#ffffff',1]]){g.globalAlpha=al*(1-ulK(k,.7,1));g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.moveTo(x0+(x-x0)*.2,y0+(y-y0)*.2);g.lineTo(x,y);g.stroke()}g.globalCompositeOperation='source-over';if(q<1){g.globalAlpha=1;g.translate(x,y);g.rotate(v);g.fillStyle='#fff8e0';g.fillRect(-24,-1,24,3);ulVieleck([[0,-5],[13,.5],[0,6]],'#ffffff')}g.restore()});
    await sleep(270);baEin(z,tx,ty-8,'#fff0c0',['#ffffff','#ffd890','#c84a34'],20,'#fff4d8');ulRisse(tx,ty,1200,'#ffb060',10,100);
    for(let i=0;i<17;i++)ulBild(1200,k=>{const w=i/17*6.28,r=10+EASE.o(k)*54;ulKreis(tx+Math.cos(w)*r,ty-24+Math.sin(w)*r*.7-k*20,2.2,'#ffe8b0',1-k)});await sleep(1150)}}
});
{const alt=bossMus;bossMus=function(ids){return ids.some(i=>['kgghul','kgwurm','kgsack','kghirsch','kgjaegerin'].includes(i))?'trauer':alt(ids)}}

/* ---------- Englisch ---------- */
for(const id of['kgkeiler','kgfaehr','kgghul','kgwurm','kgsack','kghirsch','kgjaegerin'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.w)I18N_D[f.w[0]]??=f.w[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
wrEN({
 'Borstenkönig':'Bristle King','Der Fährmann':'The Ferryman','Fährmann':'Ferryman','Knochensammler':'Bone Collector','Lindwurm vom Pass':'Wyrm of the Pass','Der Sackmann':'The Sack Man','Der Weiße Hirsch':'The White Stag','Schattenschützin':'Shadow Archer',
 '*schnaubt*':'*snorts*','*scharrt mit den Hufen*':'*paws the ground*','*Ein Wagenrad knarrt*':'*A cartwheel creaks*',
 'Steigt ruhig ein, es ist nicht tief.':'Go on, climb in. It isn’t deep.','Schöne Stiefel habt Ihr da.':'Fine boots you’ve got there.','Bisher hat sich keiner beschwert.':'No one has complained so far.',
 'Nicht auf die Reihe treten!':'Don’t step on the row!','Der hier war noch nicht dran.':'I hadn’t got to this one yet.','Leise! Sie liegen doch gerade erst.':'Quiet! They’ve only just been laid to rest.',
 'Festhalten! Alle festhalten!':'Hold on! Everyone hold on!','Nicht stehen bleiben!':'Keep moving!','Wer ist der Letzte? Durchzählen!':'Who’s last? Count off!',
 'Leise. Sie schläft.':'Quiet. She’s asleep.','Den Sack bekommt Ihr nicht!':'You’re not getting the sack!','Nur noch bis zum Waldrand!':'Just to the edge of the woods!',
 '*Moos rieselt aus dem Geweih*':'*Moss drifts from its antlers*','*Ein Atemzug, warm wie Sommer*':'*A breath as warm as summer*','*Die kleinen Lichter flackern*':'*The little lights flicker*',
 'Du bist es wirklich.':'It really is you.','Sie haben gesagt, du lächelst dabei.':'They said you smile while you do it.','Drei Kupfer. Mehr hatten sie nicht.':'Three coppers. It was all they had.',
 'Ein Keiler, so groß wie ein Heuwagen. Er greift alles an, was Räder hat.':'A boar the size of a hay cart. It attacks anything with wheels.','Ein Keiler. Er mag Rüben und keine Zöllner. Mehr steckt nicht dahinter.':'A boar. It likes turnips and dislikes toll collectors. There’s no more to it than that.',
 'Er bietet Reisenden im Irrmoor seinen Kahn an. Elf sind eingestiegen. Keiner kam drüben an.':'He offers travelers in the Misty Bog a ride in his boat. Eleven have climbed in. None reached the other side.','Ruppert. Elf Reisende, elf Paar Stiefel. Auf diesem Aushang war jedes Wort wahr.':'Ruppert. Eleven travelers, eleven pairs of boots. Every word on this poster was true.',
 'Ein Ghul, der in Kessel die Toten ausgräbt und ihre Knochen forträgt.':'A ghoul that digs up the dead in Kessel and carries off their bones.','Lambert, der Totengräber. Der Orden hat in Kessel eine Grube zugeschüttet. Lambert macht Gräber daraus, eines nach dem anderen.':'Lambert, the gravedigger. In Kessel, the Order filled in a pit. Lambert is turning it into graves, one at a time.',
 'Ein Wurm mit zwanzig Beinen. Er kriecht über den Bergpass und weint, um Mitleid zu wecken.':'A wyrm with twenty legs. It crawls across the Mountain Pass, weeping to stir pity.','Adele, Lehrerin. Sie führte neun Kinder über den Pass, alle an einem Seil, damit keines im Schnee verloren geht.':'Adele, a teacher. She was leading nine children over the pass, all on one rope, so that none would be lost in the snow.',
 'Er schleicht nachts in die Schlafsäle der Novizen und stopft Kinder in seinen Sack.':'He creeps into the novices’ dormitories at night and stuffs children into his sack.','Eckhart, Korbmacher. In dem Sack war seine Tochter Rosalie. Der Orden hatte sie zuerst geholt.':'Eckhart, a basket maker. In the sack was his daughter, Rosalie. The Order took her first.',
 'Ein Dämon mit Moos im Geweih. Wo er schläft, verlieren Gebete ihre Kraft.':'A demon with moss in its antlers. Where it sleeps, prayers lose their power.','Ein Hirsch, älter als der Orden. Wo er schläft, wachsen die Kräuter nach. Der Alte Kreis hat ihm nie einen Namen gegeben. Das stand ihnen nicht zu.':'A stag, older than the Order. Where it sleeps, the herbs grow back. The Old Circle never gave it a name. They felt it wasn’t their place.',
 'Eine Schützin aus Schatten. Sie lauert Rittern des Ordens auf.':'An archer made of shadow. She lies in wait for knights of the Order.','Swantje, Jägerin. Siebzehn Leute hatten zusammengelegt: drei Kupfer, ein Huhn und eine Decke. Den Dämon mit der Sonne hat sie gefunden.':'Swantje, a hunter. Seventeen people had pooled what they had: three coppers, a chicken and a blanket. She found the demon with the sun.',
 'Der Borstenkönig schüttelt sich. Das Wagenrad fliegt davon und rollt den ganzen Hang hinunter.':'The Bristle King shakes itself. The cartwheel flies off and rolls all the way down the slope.','Der Fährmann wischt sich den Mund ab. »Zwölf ist auch eine schöne Zahl.«':'The Ferryman wipes his mouth. “Twelve’s a nice number, too.”','Der Knochensammler legt sein Bündel vorsichtig ab. Erst dann hebt er wieder den Spaten.':'The Bone Collector sets his bundle down with care. Only then does he raise the spade again.','Das Seil reißt fast. Der Kopf dreht sich um und zählt die Glieder nach.':'The rope nearly snaps. The head turns and counts the segments.','Der Sackmann bindet den Sack fester zu. Seine Rutenfinger zittern.':'The Sack Man ties the sack tighter. His switch fingers are trembling.','Der Hirsch atmet aus. Auf der ganzen Lichtung öffnen sich Blüten.':'The stag breathes out. All across the clearing, flowers open.',
 'Die Schützin tritt einen Schritt zurück. Sie sieht noch einmal auf den Zettel, dann auf Kaels Brust.':'The archer takes a step back. She looks at the paper once more, then at Kael’s chest.',
 '*ein Brüllen, das die Vögel aus den Bäumen wirft*':'*a roar that shakes the birds from the trees*','*grunzt, beinahe beleidigt*':'*grunts, almost offended*','Wartet. Wir können doch über die Stiefel reden.':'Wait. We can talk about the boots.','Ich habe eine kranke Mutter!':'I have a sick mother!','Dreiundvierzig habe ich schon! Dreiundvierzig!':'I’ve done forty-three already! Forty-three!','Wer macht denn dann weiter...':'Then who will carry on...','Eins! Zwei! Drei! Weiterzählen!':'One! Two! Three! Keep counting!','Neun... wo ist die Neun?':'Nine... where’s number nine?','Ihr habt sie doch nicht einmal vermisst! Ihr habt sie gezählt!':'You never even missed her! You counted her!','Lauf, Rosalie... wenn ich es sage... lauf...':'Run, Rosalie... when I say so... run...',
 '*Irgendwo im Wald antwortet etwas*':'*Somewhere in the forest, something answers*','*Er sieht Kael an, als würde er warten*':'*It looks at Kael as if it were waiting*','Kannst du dich überhaupt erinnern? An einen einzigen?':'Do you even remember them? A single one?','Dann sag ihnen... ich habe getroffen...':'Then tell them... I hit my mark...'
});
// Die drei Hochgewachsenen stehen im Kampf etwas kleiner, sonst stoßen Hut, Hörner und Geweih oben an
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(n===1&&e.s===2&&['kgwurm','kgsack','kghirsch'].includes(id)){e.s=1.75;e.y=100;e.x+=id==='kgwurm'?-8:6}return e}}
