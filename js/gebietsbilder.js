// Sunseal · Bilder der Gebietsgegner: für jedes Gebiet ein eigenes Wesen
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach sirenen.js, vor gebietsgegner.js).
// Alles selbst gezeichnet, mit dem Pinsel gbMal aus gegnerbilder.js: Mitte x=40, Boden y=60, alle schauen nach rechts.

Object.assign(LK,{
  scheuche:{mon:'scheuche',dog:1,body:'#c8a468',dark:'#4a3020'},
  rostwache:{mon:'rostwache',dog:1,body:'#8a6a5a',dark:'#3a2428'},
  glutgeist:{mon:'glutgeist',dog:1,body:'#5a3c3c',dark:'#1c1018'},
  eisgeist:{mon:'eisgeist',dog:1,body:'#8ac4ec',dark:'#28407c'},
  moorhexe:{mon:'moorhexe',dog:1,body:'#4e5a34',dark:'#1c2418'},
  nebeleule:{mon:'nebeleule',dog:1,body:'#8a90a8',dark:'#343a58'},
  alraune:{mon:'alraune',dog:1,body:'#c09060',dark:'#4a2c24'},
  fangbluete:{mon:'fangbluete',dog:1,body:'#c83c68',dark:'#501438'},
  buchbeisser:{mon:'buchbeisser',dog:1,body:'#7a2c3c',dark:'#2c1020'},
  eisenjungfrau:{mon:'eisenjungfrau',dog:1,body:'#6a6e84',dark:'#20202e'},
  kristallskorpion:{mon:'kristallskorpion',dog:1,body:'#5a4868',dark:'#1e1630'},
  grabwicht:{mon:'grabwicht',dog:1,body:'#3c4a5c',dark:'#101828'},
  grottenolm:{mon:'grottenolm',dog:1,body:'#f0c4bc',dark:'#8a4a60'},
  marmorengel:{mon:'marmorengel',dog:1,body:'#dcdce8',dark:'#6a6a8c'}
});

/* ---------- Bausteine ---------- */
// Flamme: Zunge aus zwei Farben, die Spitze weht mit
const ggFlamme=(M,x,y,b,h,w,ra,kern)=>{M.v([[x-b,y],[x-b*.9,y-h*.35],[x-b*.2+w*.4,y-h*.62],[x+w,y-h],[x+b*.5+w*.3,y-h*.5],[x+b,y-h*.25],[x+b*.8,y]],ra,null,0);if(kern)M.v([[x-b*.5,y],[x-b*.4,y-h*.25],[x+w*.5,y-h*.6],[x+b*.5,y-h*.2],[x+b*.4,y]],kern,null,0)};
// Eiszapfen und Kristalle: schlanker Splitter von der Wurzel zur Spitze, eine helle und eine dunkle Seite
const ggSplitter=(M,x,y,a,b,d,ra)=>{const n=Math.hypot(a-x,b-y)||1,u=(a-x)/n,v=(b-y)/n,kx=x+u*n*.35,ky=y+v*n*.35;M.v([[x-v*d*.6,y+u*d*.6],[kx-v*d,ky+u*d],[a,b],[kx+v*d,ky-u*d],[x+v*d*.6,y-u*d*.6]],ra);M.v([[x,y],[kx,ky],[a,b],[kx+v*d*.8,ky-u*d*.8]],ra[5],null,0);M.ln(x,y,a,b,ra[6])};

/* ---------- Grenzweg: die Feldscheuche ---------- */
GB_BILD.scheuche=function(o,L,pose,fr,sw){
  const M=gbMal(1,112,94,30),{st,ca,hu,zu,q}=gbLage(o,pose,sw),sa=gbRamp('#c8a468','#3a2030','#fff0c0'),ro=gbRamp('#6a4a4e','#180c1c','#e0b090'),fl=gbRamp('#3e5a78','#0c1428','#b0d8f0'),st2=gbRamp('#d8b04c','#5a3014','#fff4b0'),ho=gbRamp('#6e5038','#1c1018','#e0b888'),ei=gbRamp('#9aa0b4','#1c1c34','#ffffff'),hut=gbRamp('#7a5a34','#20101a','#f0d090'),X=st?6:hu?-4:0,Y=hu?1:ca?-2:q*.8,wh=sw?2:0,kr=gbRamp('#2c2a40','#06040e','#8a90c8');
  const stoff=(x,y)=>(x+(y>>2))%5===0?-.14:(y+(x>>2))%6===0?.07:0,halm=(x,y,l)=>{for(const[a,b]of l)M.ln(x,y,x+a,y+b,st2[(Math.abs(a*3+b)|0)%3+3])};
  M.k(39,59.4,17,2.4,'#241828',null,0);for(const a of[26,31,50,54])halm(a,60,[[-2,-4],[1,-5],[3,-3]]);
  // Pfahl und Querholz
  M.g(40,60,40+X*.3,34,1.9,1.7,ho,GB_RINDE);
  M.ruck(X,Y);
  // hinterer Arm, weit ausgestreckt; darauf sitzt eine Krähe
  const ha=st?[14,20]:ca?[14,6]:[13,22];M.g(36,25,ha[0]-3,ha[1]-.5,1.2,1.1,ho);M.kette([[35,25,4.2],[25,(25+ha[1])/2+1,3.8],[ha[0]+2,ha[1],3.6]],ro,stoff);
  M.v([[ha[0]+1,ha[1]+1],[ha[0]+12,ha[1]+4],[ha[0]+7,ha[1]+13+wh],[ha[0]+5,ha[1]+8],[ha[0]+2,ha[1]+12+wh]],ro,stoff);halm(ha[0],ha[1],[[-6,-3],[-7,0],[-6,3],[-4,5],[-3,-5]]);
  // Leib: geflickte Jacke, unten Fetzen und Stroh
  halm(33,48,[[-4,7],[-1,9],[2,8]]);halm(44,48,[[-2,9],[2,8],[5,7]]);
  M.v([[33,20],[49,20],[52,33],[56+wh,50],[51,46],[49+wh,55],[44,48],[40+wh,57],[36,48],[31+wh,54],[29,47],[25+wh,50],[29,33]],ro,stoff);
  M.v([[43,30],[50,29],[51,37],[44,38]],fl,(x,y)=>(x+y)%3===0?.12:0);for(const[a,b]of[[43,31],[43,34],[45,38],[49,37],[51,33],[47,29]])M.p(a,b,'#f0e0b0',1,1);
  M.v([[31,39],[37,38],[38,45],[32,46]],gbRamp('#8a7a3a','#20180c'),(x,y)=>x%3===0?-.12:0);for(const[a,b]of[[31,40],[34,38],[38,42],[35,46]])M.p(a,b,'#f0e0b0');
  M.ln(41,22,41,46,ro[0]);for(const b of[26,33,40])M.k(41,b,1,1,st2,null,0);M.g(31,36,52,36,1.1,1.1,gbRamp('#b89058'));M.g(46,36,48+wh*.4,43,.9,.6,gbRamp('#b89058'));
  halm(41,21,[[-9,3],[-7,5],[-3,6],[2,6],[6,5],[9,2],[-10,0],[10,-1]]);
  // Kopf: Sack, zugebunden, mit genähtem Mund
  M.ruck(X+(st?3:hu?-2:0),Y+(sw?1:0));M.k(42,10,8.6,9,sa,(x,y)=>(x+y)%3===0?-.09:(x-y+90)%4===0?.05:0);M.g(38,19,46,19,1.5,1.4,gbRamp('#8a5a38'));
  M.ln(36,7,38,14,sa[1]);for(const b of[8,10,12])M.p(35.6+(b-8)*.3,b,sa[1],3,1);
  if(zu){M.ln(39.6,8.6,43,10.4,'#2a1020',1.4);M.ln(39.6,10.6,43,8.8,'#2a1020',1.4);M.ln(46,8.8,49,10.2,'#2a1020',1.4)}
  else for(const[a,w]of[[41.4,2.6],[47.6,2]]){M.v([[a-w,6.4],[a+w,8.6],[a+w*.6,11.4],[a-w*.7,11]],'#1c0814',null,0);M.k(a+.2,9.4,1.2,1.2,ca?'#ffe080':'#ff9a30',null,0);M.p(a,9,'#fff4c0')}
  M.v([[44,11],[46.4,14],[43.4,14]],'#4a2834',null,0);
  if(st||ca){M.v([[38,14.6],[50,14],[48,18.6],[41,18.8]],'#1c0814',null,0);for(const a of[40,43,46])M.ln(a,14,a+.6,18,sa[5])}else{M.ln(38,16,43,17,'#3a1822');M.ln(43,17,50,14.6,'#3a1822');for(const a of[39,41.4,44,46.4,48.6])M.ln(a,15,a+.4,18,'#3a1822')}
  // Strohhut mit breiter Krempe
  halm(36,4,[[-5,4],[-4,7],[-6,2]]);M.v([[22,3],[30,-1],[50,-3],[60,1],[56,4],[42,3.6],[30,6]],hut,(x,y)=>(x+y*2)%4===0?-.12:0);M.v([[32,1],[34,-9],[38,-14],[45,-15],[42,-10],[49,-2],[44,2]],hut,(x,y)=>(x+y*2)%4===0?-.12:0);M.g(33,-.6,48,-3,1.3,1.2,gbRamp('#a83c3c'));M.v([[37,-10],[41,-9],[39,-5]],'#2a1420',null,0);
  // vorderer Arm mit der Sichel
  M.ruck(X,Y);const s=st?[62,30]:ca?[58,8]:[59,31+wh*.5],w=st?.5:ca?-1.5:-.75,P=(l,n)=>[s[0]+Math.cos(w)*l-Math.sin(w)*n,s[1]+Math.sin(w)*l+Math.cos(w)*n];
  M.kette([[47,25,4.2],[52,(27+s[1])/2+3,3.8],[s[0]-4,s[1],3.4]],ro,stoff);halm(s[0]-2,s[1],[[4,-4],[5,-1],[5,3],[2,5]]);
  M.g(...P(-3,0),...P(6,0),1.2,1.2,ho);{const k=[];for(let i=0;i<=8;i++){const a=2.6-i*.42;k.push([...P(13+Math.cos(a)*8,-3+Math.sin(a)*8),2.1-i*.2])}M.kette(k,ei);for(let i=1;i<8;i+=2)M.p(k[i][0],k[i][1],'#ffffff')}
  // die Krähe hat keine Angst vor ihr
  const kx=ha[0]+9,ky=ha[1]-7-(fr?1:0);if(st||hu){M.k(kx,ky-6,3.6,2.8,kr);M.v([[kx-2,ky-6],[kx-9,ky-13],[kx+2,ky-9]],kr);M.v([[kx,ky-6],[kx+7,ky-13],[kx+4,ky-6]],kr)}else{M.k(kx,ky,4.2,3.4,kr);M.v([[kx-2,ky-1],[kx-9,ky+3],[kx-2,ky+3]],kr);M.v([[kx,ky+3],[kx,ky+3],[kx,ky+3]],kr,null,0)}
  const hy=st||hu?ky-9:ky-3.4;M.k(kx+3.4,hy,2.7,2.5,kr);M.v([[kx+5.4,hy-1],[kx+9,hy+.8],[kx+5.4,hy+1.4]],'#d0a050',null,0);M.p(kx+4,hy-.6,'#ff5a4a');
  return M.aus(L)};

/* ---------- Wachturm: der Rostwächter, eine Rüstung ohne Mann ---------- */
GB_BILD.rostwache=function(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#8c7c84','#140c1c','#fff0d8'),d=gbRamp('#5e5260','#0c0814','#c8b8b8'),ro=gbRamp('#a85a34','#2c1018','#ffc080'),tu=gbRamp('#34508c','#0a0e28','#a0c8ff'),ho=gbRamp('#5a4030','#140a14','#c8a078'),ei=gbRamp('#9aa4b8','#181a30','#ffffff'),leer='#07050f',gl=zu?'#3a4a6a':'#8ae0ff',X=st?7:hu?-4:0,Y=hu?2:ca?-1:q*.8,wh=sw?2:0;
  const rost=(x,y)=>{const v=gbZ(x>>1,y>>1);return v>.8?-.24:v<.1?.1:0},fleck=l=>{for(const[a,b,w,h]of l){M.k(a,b,w,h,ro[2],null,0);M.p(a-w*.4,b-h*.4,ro[4],2,1)}};
  M.k(41,59.6,18,2.3,'#1a1226',null,0);
  // zerrissener Umhang der Grenzwacht
  M.ruck(X*.7,Y);M.v([[30,18],[42,16],[40,40],[36+wh,54],[32,47],[28+wh,57],[25,48],[19+wh*1.5,54],[22,36]],tu,(x,y)=>x%5===0?-.18:0);
  // Beine: Beinschienen, dazwischen Schwärze
  M.ruck(X*.3,0);M.g(35,42,32,51,3.2,2.6,leer);M.g(46,42,49,51,3.2,2.6,leer);
  M.g(35,42,33,48,4.4,3.8,d,rost);M.g(32,51,31,58,3.4,2.8,d,rost);M.k(32.4,50,3.6,2.8,d);M.v([[27,60],[29,56],[34,56],[38,60]],d);
  M.g(46,42,48,48,4.6,4,r,rost);M.g(49,51,49,58,3.6,3,r,rost);M.k(49.4,50,3.8,3,r);M.v([[45,60],[46,56],[52,56],[57,60]],r);fleck([[47,45,1.6,1],[50,55,1.4,1.2],[33,54,1.3,1]]);
  // hinterer Arm mit eingerissenem Schild? Nein: die leere Hand, sie hängt nur noch an einem Riemen
  M.ruck(X,Y);M.g(32,24,26,32,3,2.4,leer);M.k(30.6,23,5.6,5,d,rost);M.g(26.6,31,25+wh*.4,37,3,2.6,d,rost);M.g(27,29,26,31,.8,.8,ho);M.k(24.8+wh*.4,40,2.8,2.8,d);
  // Schurz und Harnisch, vorn klafft ein Riss
  M.v([[31,38],[50,38],[54,47],[47,45],[41,49],[35,45],[28,47]],d,rost);M.v([[33,20],[49,20],[52,29],[48,39],[34,39],[30,29]],r,rost);M.ln(41,21,41.4,38,r[1]);M.ln(33,34,48,34,r[1]);M.ln(34,36.6,48,36.6,r[2]);
  M.v([[44,24],[48,28],[45.4,30],[47,34],[43,30.6],[44.6,28]],leer,null,0);if(!zu)M.p(45,28,gl,1,2);M.k(37.4,27,3.6,3.8,gbRamp('#c89a44','#3a2014'),null,0);for(let i=0;i<8;i++)M.ln(37.4,27,37.4+Math.cos(i*.785)*5.4,27+Math.sin(i*.785)*5.4,'#c89a44');M.k(37.4,27,2,2,'#8a5a2c',null,0);
  fleck([[34,31,2,1.4],[47,22,1.8,1.2],[39,36,2,.9],[32,43,1.8,1],[49,43,1.6,1.1]]);for(const[a,b]of[[33,22],[32,23],[34,40],[35,41]])M.p(a,b,'#7a9a4a',2,1);
  // Helm mit Kamm; drinnen nur zwei Lichter
  M.ruck(X+(st?2:hu?-3:0),Y+(ca?-1:sw?1:0));M.k(41,17,5,3,leer,null,0);M.k(41.6,8.6,8,8.6,r,rost);M.v([[36,10],[50,9],[49,17],[44,19.6],[38,18]],r,rost);M.v([[39.4,6.6],[51,6],[50.4,10.6],[40,11]],leer,null,0);M.ln(39,5.6,51,5,r[5]);
  if(zu){M.p(42,8.6,gl,3,1);M.p(47,8.4,gl,2,1)}else{M.glut(43,8.6,1.2,gl);M.glut(48,8.3,1,gl)}for(const a of[42,45,48]){M.ln(a,13,a-.2,17,leer);M.p(a,15,r[5])}
  M.v([[33,8],[35,-3],[42,-7],[47,-3],[43,.6],[40,.8]],tu,(x,y)=>(x+y)%3===0?-.16:0);M.ln(41,.6,43,5,r[6]);fleck([[37,8,1.6,2],[45,2.4,1.8,1]]);
  // die Hellebarde
  M.ruck(X,Y);const A=st?[34,36,84,24]:ca?[50,50,62,-12]:[57,56,59+wh*.3,-2],n=Math.hypot(A[2]-A[0],A[3]-A[1]),u=(A[2]-A[0])/n,v=(A[3]-A[1])/n,P=(l,s)=>[A[0]+u*l-v*s,A[1]+v*l+u*s];
  M.g(A[0],A[1],A[2],A[3],1.3,1.3,ho,GB_RINDE);M.v([P(n-9,1),P(n-11,8),P(n-5,10.4),P(n+1,8),P(n-1,1)],ei,rost);M.v([P(n-7,-1),P(n-6,-6),P(n-3,-1)],ei);M.v([P(n-1,-2),P(n+10,0),P(n-1,2)],ei);M.ln(...P(n-10,8),...P(n-1,8.4),ei[6]);{const[a,b]=P(n-6,5);M.k(a,b,1.6,1.2,ro[3],null,0)}
  // vorderer Arm
  const h=P(st?n*.42:n*.45,0);M.g(48,24,(48+h[0])/2+1,(24+h[1])/2+3,3,2.6,leer);M.k(49.6,23,6.2,5.4,r,rost);M.ln(45,21,54,22,r[6]);M.g((48+h[0])/2+2,(24+h[1])/2+4,h[0]-1,h[1]+1,3.2,2.8,r,rost);M.k(h[0],h[1],3.1,3,r);for(const i of[-1,1])M.p(h[0]+i,h[1]-1,r[6]);fleck([[51,25,1.6,1]]);
  if(ca)for(const[a,b]of[[62,-13],[56,-7],[68,-6]])M.k(a,b,1.3,1.3,gl,null,0);
  return M.aus(L)};

/* ---------- Kessel: der Glutgeist, das Feuer unter dem Dorf ---------- */
GB_BILD.glutgeist=function(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),k=gbRamp('#4c3a40','#0c0610','#d08a68'),k2=gbRamp('#33262e','#080409','#8a5a50'),ro=gbRamp('#d83c1c','#5a0c18','#ff9a40'),or=gbRamp('#ff8a28','#a82410','#ffe080'),ge=gbRamp('#ffd050','#e86818','#fffbe0'),X=st?7:hu?-4:0,Y=(hu?2:ca?-4:0)+(sw?-2:0),w=sw?3:-2;
  const kohle=(x,y)=>{const v=gbZ(x>>1,y>>1);return v>.78?-.2:v<.14?.18:0},riss=(l,d=1)=>{for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],ro[4],d+1);for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],zu?or[3]:ge[4],d)};
  // glühender Boden
  M.k(40,59,24,3.2,'#4a1018',null,0);M.k(40,59,17,2.2,'#c83a18',null,0);M.k(41,59,9,1.4,'#ffb040',null,0);
  // unten ist er nur Feuer
  M.ruck(X*.4,0);for(const[a,b,h,z]of[[24,6,20,-1],[56,6,18,1],[32,7,28,-.6],[49,7,26,.6]])ggFlamme(M,a,60,b,h,w*z+w*.4,ro);
  for(const[a,b,h,z]of[[29,5,17,-.6],[52,5,16,.8],[40,8,26,.3]])ggFlamme(M,a,60,b,h,w*z,or,ge[4]);
  // Rücken und Haar aus Flammen
  M.ruck(X,Y);for(const[a,b,c,h,z]of[[30,24,6,26,-1.6],[36,14,6,28,-1.2],[43,10,6,25,-.4],[49,12,4,19,.4]])ggFlamme(M,a,b,c,h,w*1.4*z-4,ro);for(const[a,b,c,h,z]of[[34,16,4,21,-1.3],[40,10,5,20,-.8],[46,10,4,15,0]])ggFlamme(M,a,b,c,h,w*z-3,or,ge[4]);
  // hinterer Arm
  const ar=(l,ra)=>M.kette(l,ra,kohle),hand=(x,y,s)=>{M.k(x,y,3,2.8,k,kohle);for(const[a,b]of s)M.g(x,y,x+a,y+b,1.3,.7,k);M.k(x,y,1.3,1.2,ge[3],null,0)};
  ar(st?[[33,25,4.2],[24,30,3.4],[17,24,2.8]]:ca?[[33,25,4.2],[23,18,3.4],[20,6,2.8]]:[[33,25,4.2],[24,33,3.4],[21,42,2.8]],k2);{const h=st?[16,23]:ca?[19,4]:[20,44];M.k(h[0],h[1],2.8,2.6,k2);ggFlamme(M,h[0],h[1]+1,3,ca?12:7,w*.6,or,ge[4])}
  // Leib aus Kohle, in der Mitte glüht das Herz
  M.v([[35,38],[47,38],[45,48],[41,53],[37,48]],k2,kohle);M.k(40.6,28,10,10.4,k,kohle);M.k(33,23.4,5.4,4.6,k,kohle);M.k(49,23.4,5.2,4.6,k,kohle);M.g(41,36,41,43,5.4,3.8,k,kohle);
  M.k(42,29,4,4.4,ro[3],null,0);M.k(42,29,2.8,3.2,or[4],null,0);M.k(42,29,1.5,1.8,ge[6],null,0);
  riss([[42,25],[40,22],[41,19]]);riss([[38.6,30],[35,32],[33,30]]);riss([[45,31],[48,34],[47,37]]);riss([[42,33],[40,37],[42,41],[41,46]]);riss([[46,27],[49,25]]);riss([[37,26],[34,23]]);
  // Kopf
  M.ruck(X+(st?3:hu?-2:0),Y+(ca?-2:0));M.k(42.6,9.6,7.6,7.4,k,kohle);M.v([[37.6,12],[50,11.6],[48.6,18],[46,22.6],[42,21.6]],k,kohle);M.kette([[37,5,2.4],[31,0,1.9],[30,-7,.6]],k2);M.kette([[48,4,2.2],[53,-2,1.7],[53,-8,.5]],k2);
  if(zu){M.ln(41,11,45,12.4,or[3]);M.ln(47.6,12,50,11,or[3])}else{M.v([[38.6,6.6],[45.4,10.4],[44.6,13.6],[40,12.6]],'#1c0810',null,0);M.v([[51.4,6.6],[46.8,10.4],[47.4,13.6],[50.8,12.4]],'#1c0810',null,0);M.v([[40,8.6],[45,11],[43.6,12.8],[41,12]],ge[5],null,0);M.v([[51,8.6],[47.4,11],[48,12.8],[50.4,11.8]],ge[5],null,0);M.p(42.6,10.8,'#ffffff',2,1);M.p(49,10.8,'#ffffff')}
  if(st||ca||hu){M.v([[41.6,15.6],[50,15],[49,20.6],[43,20.8]],or[4],null,0);M.v([[43,17],[49,16.4],[48,19.4],[44,19.6]],ge[6],null,0);for(const a of[43,45.6,48])M.v([[a-.9,15],[a+.9,15],[a,17.4]],k[2],null,0)}else{M.ln(40.6,16.4,42.4,18,or[4]);M.ln(42.4,18,44.4,16.6,ge[4]);M.ln(44.4,16.6,46.4,18,ge[4]);M.ln(46.4,18,48.6,16.2,or[4])}
  riss([[39,6],[41,8],[40,14]],.6);
  // vorderer Arm
  M.ruck(X,Y);const v=st?[[50,24,4.4],[58,30,3.8],[67,25,3.2]]:ca?[[50,24,4.4],[60,19,3.8],[62,7,3.2]]:[[50,24,4.4],[56,33,3.8],[63,33,3.2]];ar(v,k);riss([[52,26],[55,29],[v[1][0],v[1][1]]],.7);const e=v[2];
  ggFlamme(M,e[0]+1,e[1]+(st?2:-1),st?4:4,st?14:ca?18:12,st?9:w*.6,ro);ggFlamme(M,e[0]+1,e[1]+(st?1:-1),2.8,st?9:ca?13:8,st?6:w*.4,or,ge[5]);hand(e[0],e[1],[[4,-2],[4.4,1],[2.6,3]]);
  // Funken
  for(const[a,b]of[[18,14],[27,-4],[58,-2],[68,10],[14,33],[70,44]])M.p(a,b-(fr?3:0),(a+fr)%2?ge[5]:or[4],2,2);
  return M.aus(L)};

/* ---------- Bergpass: der Eisgeist ---------- */
GB_BILD.eisgeist=function(o,L,pose,fr,sw){
  const M=gbMal(1,112,94,30),{st,ca,hu,zu,q}=gbLage(o,pose,sw),ei=gbRamp('#7cc0ec','#1c2c70','#f4ffff'),ti=gbRamp('#4a7cc8','#101a50','#c0f0ff'),ha=gbRamp('#94b8ea','#24388a','#ffffff'),hau=gbRamp('#dcecfa','#6880c4','#ffffff'),kl=gbRamp('#9cc8ee','#2c4490','#ffffff'),X=st?6:hu?-4:0,Y=(hu?2:ca?-3:0)+(sw?-1.6:0),wh=sw?2.4:0;
  const facette=(x,y)=>(x*2+y)%9<2?.14:(x-y+90)%7===0?-.14:0,str=(x,y)=>(x+(y>>1))%4===0?-.12:(x+(y>>1))%4===2?.08:0;
  M.k(40,59.4,20,2.4,'#b8d8f4',null,0);M.k(40,59.6,13,1.4,'#ffffff',null,0);for(const[a,b,c]of[[22,-1,8],[27,1,6],[55,1,9],[60,2,6]])ggSplitter(M,a,60,a+b,60-c,1.8,ei);
  // Haar weht hinter ihr als Schneefahne
  M.ruck(X,Y);for(const l of[[[37,6,5],[28-wh*.6,7,4],[19-wh*1.4,4,2.6],[9-wh*2.4,7,.5]],[[36,9,6],[27-wh,13,4.4],[17-wh*1.6,13,2.8],[6-wh*2.6,18,.5]],[[36,13,6],[28-wh,20,4.4],[19-wh*1.4,24,3],[8-wh*2.4,29,.5]],[[37,16,5.4],[30-wh*.8,27,4],[23-wh*1.4,34,2.6],[14-wh*2,40,.5]],[[38,18,4.6],[34-wh*.5,32,3.4],[29-wh,41,2],[23-wh*1.6,48,.5]]])M.kette(l,ha,str);for(const[a,b,c,d]of[[31,8,18,6],[29,14,14,15],[29,20,17,26],[31,26,22,36]])M.ln(a-wh*.6,b,c-wh*1.5,d,ha[6]);
  // hinterer Arm
  const arm=l=>M.kette(l,hau),krallen=(x,y,l)=>{M.k(x,y,1.9,1.8,hau);for(const[a,b]of l)ggSplitter(M,x,y,x+a,y+b,.9,ei)};
  if(st){arm([[47,24,2.4],[57,24,1.9],[66,18,1.5]]);krallen(67,17,[[7,-3],[8,0],[6,3]])}else if(ca){arm([[47,24,2.4],[57,17,1.9],[60,6,1.5]]);krallen(60,4,[[-3,-6],[1,-8],[5,-6]])}else{arm([[47,24,2.4],[55,30,1.9],[63,25,1.5]]);krallen(64,24,[[5,-4],[7,-1],[5,2]])}
  // Kleid aus Eisschollen, unten spitz, sie berührt den Boden nicht
  M.v([[34,36],[48,36],[53,45],[58+wh*.5,55],[51,51],[48,58],[43,51],[39,59],[35,51],[29,57],[29,48],[22-wh*.5,53],[29,43]],ti,facette);
  M.v([[35,35],[47,35],[51,43],[52,50],[46,46],[42,54],[38,46],[31,50],[32,42]],ei,facette);for(const[a,b,c,d]of[[36,37,33,48],[42,38,42,52],[46,37,51,48]])M.ln(a,b,c,d,ei[6]);
  M.v([[35,20],[41,22],[48,20],[49,28],[46,36],[36,36],[34,28]],kl,facette);M.v([[36,22],[42,25],[47.4,22],[45,30],[42,35],[38,30]],ei,null,0);M.ln(36,22,42,25,'#ffffff');M.ln(42,25,47.4,22,'#ffffff');
  if(zu)M.k(42,28,1.7,2,ti[3],null,0);else M.glut(42,28,1.8,'#a8f4ff');M.g(35,36,47.6,36,1.3,1.3,ha);for(const a of[37,40,43,46])ggSplitter(M,a,36.6,a-.4,41+(a%2),1.1,ei);
  // Schulterkranz aus Zapfen
  for(const[a,b,c,d]of[[36,21,24,13],[35,23,22,20],[34,25,25,27],[47,21,57,13],[48,23,58,20]])ggSplitter(M,a,b,c,d,2,ei);
  // Kopf
  M.ruck(X+(st?2:hu?-2:0),Y+(ca?-1:0));M.g(42,18,42,22,2.2,2.2,hau);M.k(41.4,8,8.4,8.4,ha,str);M.k(43.8,10.4,6.5,6.7,hau,null,0);M.v([[38.6,12],[50.2,12],[47.6,17],[45,19],[42,17]],hau,null,0);
  M.v([[36,11],[36,1],[45,-1],[51,4],[50.4,9],[47,4],[43,8],[39,16]],ha,str);M.kette([[37,10,2.6],[35,18,2.2],[37,26,1.6],[35-wh*.6,32,.6]],ha,str);
  if(zu){M.ln(40.6,11,43.8,11.6,'#20306c');M.ln(47,11.6,49.6,11,'#20306c')}else for(const[a,w]of[[41,3],[47,3]]){M.p(a-(a<45?1:0),8.4,'#1a2464',w+1,1);M.p(a,9.4,'#18a8f0',w,2);M.p(a+1,9.4,'#ffffff',1,1)}
  M.ln(40,6.8,43.6,7.4,'#7aa0d8');M.ln(47,7.4,50,6.6,'#7aa0d8');M.p(46,12.6,hau[2]);if(ca||st||hu){M.k(45.4,15.4,1.7,1.6,'#20306c',null,0)}else {M.p(43.6,15,'#3a58b8',4,1);M.p(44.6,16,'#8aa8e8',2,1)};for(const[a,b]of[[40,13],[41,14],[49,13]])M.p(a,b,'#ffffff');
  // Krone
  for(const[a,b,c,d,e]of[[37,2,31,-7,1.7],[40,0,37,-12,2],[44,-1,45,-16,2.3],[48,1,53,-10,1.9],[50,3,58,-4,1.5]])ggSplitter(M,a,b,c,d,e,ei);M.g(37,3,50,3,1.1,1.1,ha);M.k(44.4,2.6,1.5,1.5,'#38d8ff',null,0);
  // vorderer Arm
  M.ruck(X,Y);if(st){arm([[37,25,2.6],[46,32,2.1],[58,31,1.6]]);krallen(59,31,[[8,-1],[8,2],[5,5]])}else if(ca){arm([[37,25,2.6],[28,18,2.1],[25,6,1.6]]);krallen(25,4,[[-5,-6],[-1,-8],[3,-6]])}else{arm([[37,25,2.6],[36,34,2.1],[46,37,1.6]]);krallen(47,37,[[6,-2],[7,1],[4,4]])}
  // Schneeflocken
  for(const[a,b]of[[12,2],[70,38],[74,8],[16,46],[64,-6]]){const y=b+(fr?2:0);M.p(a-1,y,'#ffffff',3,1);M.p(a,y-1,'#ffffff',1,3)}
  return M.aus(L)};

/* ---------- Irrmoor: die Moorhexe ---------- */
GB_BILD.moorhexe=function(o,L,pose,fr,sw){
  const M=gbMal(1,112,94,30),{st,ca,hu,zu,q}=gbLage(o,pose,sw),ma=gbRamp('#4c5638','#0e1418','#c8d890'),mb=gbRamp('#343c30','#080c12','#90a070'),hau=gbRamp('#8ea474','#243030','#f0f8c0'),ha=gbRamp('#b4bca4','#3c4448','#ffffff'),hut=gbRamp('#3c3448','#0a0814','#b0a0c8'),ho=gbRamp('#6a5440','#181014','#d8c09a'),mo=gbRamp('#6e9040','#1c2c1c','#e0f890'),pi=gbRamp('#c8502c','#48101c','#ffc890'),li=ca?'#d8ff70':'#a8f060',X=st?5:hu?-4:0,Y=hu?2:ca?-2:q,wh=sw?2:0;
  const schilf=(x,y)=>(x+(y>>2))%4===0?-.2:(x+(y>>2))%4===2?.08:0;
  // Tümpel und Schilf
  M.k(38,59,27,3.4,'#1e2c28',null,0);M.k(38,59,20,2.2,'#38503a',null,0);for(const[a,b,c]of[[10,-2,16],[13,1,12],[66,2,15],[69,-1,11]]){M.g(a,60,a+b+wh*.4,60-c,.9,.6,mo);M.g(a+b+wh*.4,60-c,a+b+wh*.4,56-c,1.4,1.2,gbRamp('#6a4428'))}
  // Mantel aus Schilf und Lumpen
  M.ruck(X*.5,Y*.5);M.v([[30,24],[46,20],[54,34],[60,52],[55,50],[54,59],[47,54],[42,61],[36,54],[29,60],[26,53],[17,58],[20,42]],mb,schilf);
  M.ruck(X,Y);M.k(32,27,11,10,ma,schilf);M.v([[26,22],[46,20],[52,32],[54,46],[48,43],[45,52],[39,46],[33,54],[29,46],[21,50],[22,34]],ma,schilf);for(const[a,b,c]of[[25,24,3.4],[31,18.6,3.6],[21,32,2.6]]){M.k(a,b,c,c*.7,mo,GB_HAUT)}
  for(const[a,b,s]of[[24,19,1],[29,15,1.3]]){M.g(a,b,a-.4,b-4*s,1.1,.9,gbRamp('#e8dcc0'));M.k(a-.4,b-4.6*s,2.8*s,1.8*s,pi);M.p(a-1.4,b-5*s,'#ffffff');M.p(a+.6,b-4.4*s,'#ffffff')}
  // Kette aus Knöchelchen
  for(const[a,b]of[[41,30],[43.4,32],[46.4,32.6],[49,31]]){M.k(a,b,1.4,1.3,gbRamp('#e8dcc0','#4a3c48'),null,0)}M.k(46.4,35,2,2.1,gbRamp('#e8dcc0','#4a3c48'));M.p(45.6,34.6,'#1c1420');M.p(47.4,34.6,'#1c1420');
  // Haar hinter dem Gesicht
  M.ruck(X+(st?3:hu?-2:0),Y+(ca?-2:0));for(const l of[[[40,14,4],[36,24,3.2],[37,34,2.2],[34-wh,42,.7]],[[42,14,4],[41,26,2.8],[43,36,1.6],[41-wh,43,.6]]])M.kette(l,ha,(x,y)=>(x+(y>>1))%3===0?-.16:0);
  // Gesicht: lange Nase, spitzes Kinn
  M.k(48,17,6.8,7.2,hau,GB_HAUT);M.v([[45,20],[54,20],[57,27],[53,27.4],[47,24]],hau);M.k(56.4,26.6,1.8,1.6,hau,null,0);
  if(zu)M.ln(49,15.6,53,16.6,'#1c2418',1.4);else{M.k(51,15.6,2.3,2,'#1a1c14',null,0);M.k(51.4,15.7,1.5,1.5,'#ffe860',null,0);M.p(52,15.4,'#1a1c14',1,2);M.ln(48.4,12.4,53.4,14,ha[3],1.4)}
  M.v([[53,14.6],[62,20],[63.4,24],[59.4,22.6],[54,20.6]],hau);M.k(59,19.6,1.2,1.1,'#6a7a3a',null,0);
  if(ca||st||hu){M.v([[50,22.4],[56,22.4],[54.6,26],[51,25.4]],'#28101c',null,0);M.p(52,22.4,'#f0e8c0',1,2);M.p(54.6,24.4,'#f0e8c0',1,1)}else{M.ln(50,23.6,56,22.6,'#2c3a24');M.p(54,23,'#f0e8c0',1,2)}
  M.kette([[45,12,2.6],[43.6,20,2.2],[45,28,1.6],[44+wh*.4,34,.6]],ha,(x,y)=>(x+(y>>1))%3===0?-.16:0);
  // Hut: krumm, bemoost, daran hängt Tang
  M.v([[31,12],[38,7],[54,6],[65,11],[60,13],[48,11.4],[38,15]],hut,GB_HAUT);M.v([[38,9],[38,-3],[33,-10],[24,-13+wh*.4],[30,-15],[42,-12],[50,-3],[55,8],[47,10]],hut,(x,y)=>(x+y*2)%7===0?-.16:0);M.g(39,6,54,5.4,1.7,1.6,gbRamp('#7a5a34'));M.k(47,5.6,2.2,2.1,gbRamp('#c8a848','#4a2c14'));M.k(47,5.6,1,1,'#1c1420',null,0);
  M.k(36,9.6,3.4,1.8,mo,GB_HAUT);M.k(43,-6,3,2.2,mo,GB_HAUT);for(const[a,b,c]of[[33,12,6],[60,12.4,5],[37,13,4]])M.g(a,b,a+wh*.4,b+c,.9,.5,mo);M.k(24,-12+wh*.4,1.7,1.7,mo,null,0);
  // Stab aus Wurzelholz mit Glühkäfern im Käfig
  M.ruck(X,Y);const s=st?[56,46,76,8]:ca?[60,52,64,-8]:[63,60-Y,65+wh*.2,2];M.kette([[s[0],s[1],1.5],[(s[0]+s[2])/2+1.6,(s[1]+s[3])/2,1.7],[s[2],s[3],1.8]],ho,GB_RINDE);const sx=s[2],sy=s[3];M.kette([[sx,sy,1.8],[sx-5,sy-5,1.6],[sx-3,sy-11,1.3],[sx+3,sy-12,.9]],ho);M.kette([[sx,sy,1.6],[sx+6,sy-4,1.3],[sx+7,sy-9,.7]],ho);
  if(zu)M.k(sx+1,sy-5,3,3,gbMix(li,'#1c2418',.5),null,0);else{M.k(sx+1,sy-5,4.8,4.6,gbMix(li,'#1c3018',.6),null,0);M.k(sx+1,sy-5,3.2,3.1,li,null,0);M.k(sx+1,sy-5,1.4,1.4,'#ffffff',null,0)}
  for(const[a,b]of[[-8,-14],[9,-15],[12,2],[-6,4]])M.p(sx+a,sy+b+(fr?2:0),li,2,2);
  // Hände
  const hd=(x,y,l)=>{M.k(x,y,2.3,2.1,hau);for(const[a,b]of l)M.g(x,y,x+a,y+b,.9,.5,hau)};{const hx=(s[0]+s[2])/2+1.6,hy=(s[1]+s[3])/2;M.kette([[44,30,4],[50,36,3.6],[hx-3,hy+1,2.8]],ma,schilf);hd(hx,hy,[[2.6,-2],[3,0],[2.6,2]])}
  if(ca){M.kette([[28,28,4],[20,22,3.2],[17,14,2.6]],ma,schilf);hd(16,11,[[-3,-3],[0,-5],[3,-4],[4,-1]])}else{M.kette([[28,28,4],[27,37,3.4],[34,42,2.6]],ma,schilf);hd(36,42,[[4,-1],[4,1],[3,3]])}
  // Kröte auf der Schulter
  {const f=gbRamp('#8a8a3a','#24240f','#f8f0a0'),k=fr?1:0;M.k(35,22-k*.3,4.4,3.3,f,GB_HAUT);M.k(38,19.6,3,2.4,f);M.k(38.4,17.4,1.4,1.4,'#ffe860',null,0);M.p(38.6,17.2,'#1a1c14');M.k(39.4,22,2,1.2+k*.5,gbRamp('#d8d090'),null,0)}
  return M.aus(L)};

/* ---------- Nebelwald: die Nebeleule ---------- */
GB_BILD.nebeleule=function(o,L,pose,fr,sw){
  const M=gbMal(.88),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#8088a4','#181c38','#f8faff'),f=gbRamp('#585f82','#10122a','#c0c8e8'),ba=gbRamp('#d4d6e4','#5a608c','#ffffff'),sc=gbRamp('#f0eef0','#7a80a8','#ffffff'),kr=gbRamp('#d8a448','#4a2418','#fff0b0'),au=ca?'#ffb030':'#ffd848',X=st?7:hu?-4:0,Y=(hu?3:st?2:0)+(sw?2:0)-3,fl=st?-1:ca?1:hu?-.4:sw?.55:-.15;
  const feder=(x,y)=>(y%4===0&&(x+(y>>2)*2)%4<2?-.2:y%4===1&&(x+(y>>2)*2)%4===1?.12:0),punkt=(x,y)=>y%5===0&&(x+(y%10?2:0))%5<2?-.3:0;
  // Nebel am Boden, aus dem sie kommt
  for(const[a,b,c]of[[14,58,12],[34,59,15],[58,58,13],[72,59,8]])M.k(a+(sw?2:0),b,c,3.2,'#7c88ac',null,0);for(const[a,b,c]of[[18,57,9],[42,58,12],[62,58,9]])M.k(a-(sw?1:0),b,c,2,'#b8c4e0',null,0);
  M.ruck(X,Y);
  // Schwanz
  M.v([[34,42],[46,42],[48,53],[43,51],[40,56],[36,51],[31,53]],f,feder);
  // Flügel: Schwungfedern als Fächer, darüber die Decken
  const flg=(v,sx,ra,rb)=>{const y=k=>24-fl*k;for(let i=6;i>=0;i--){const t=i/6,x=sx+v*(13+t*20),yy=y(6+t*17)+t*4;M.kette([[sx+v*(6+t*9),y(3+t*8)+2,3],[x-v*3,yy+10-t*3,2.9],[x+v*2,yy+22-t*12,.9]],ra,(a,b)=>(a+b)%5===0?-.16:0)}
    M.kette([[sx,25,6],[sx+v*12,y(7)+1,5.6],[sx+v*24,y(15)+2,4],[sx+v*33,y(20)+5,1.2]],rb,feder)};
  flg(-1,33,f,r);flg(1,48,f,r);
  // Leib
  M.k(40.6,33,12,14,r,feder);M.k(41.6,35,8.6,11,ba,punkt);
  // Fänge
  {const h=st?[60,46]:null;for(const[a,b]of h?[[50,48],[60,45]]:[[35,49],[46,49]]){M.g(a-(h?9:0),45,a,b,3.2,2,ba,feder);for(const[c,d]of[[-3,3.6],[0,4.8],[3,3.6]])M.kette([[a,b,1.5],[a+c+(h?2:0),b+d*.7,1.1],[a+c*1.3+(h?4:0),b+d+1,.5]],kr)}}
  // Kopf: Schleier wie zwei helle Teller
  M.ruck(X+(st?4:hu?-2:0),Y+(ca?-2:sw?1:0));M.k(41,13,13,11.6,r,feder);M.v([[30,8],[24,-7],[36,3]],r,feder);M.v([[52,8],[59,-6],[46,3]],r,feder);M.v([[31,5],[27,-3],[34,3]],f[2],null,0);M.v([[51,5],[56,-3],[48,3]],f[2],null,0);
  M.k(35.6,14,7,7.4,sc,(x,y)=>(x+y)%4===0?-.12:0);M.k(47.4,14,7,7.4,sc,(x,y)=>(x+y)%4===0?-.12:0);M.v([[36,4],[41.4,9],[47,4],[43,13],[40,13]],f,feder,0);
  for(const a of[36,47]){if(zu){M.ln(a-3.6,14,a,15.4,'#2a2c4c',1.4);M.ln(a,15.4,a+3.6,14,'#2a2c4c',1.4)}else{M.k(a,13.6,4.7,4.7,'#1c1c38',null,0);M.k(a,13.6,3.9,3.9,gbMix(au,'#c84a10',.35),null,0);M.k(a,13.4,3,3,au,null,0);M.k(a+.5,13.6,1.7,1.9,'#0c0a18',null,0);M.p(a-1,12,'#ffffff',2,1)}}
  M.v([[39.4,16],[43.6,16],[42.4,21],[41.2,22.6],[40.2,20]],kr);if(st||ca||hu)M.v([[40.4,21],[43,21],[42,24.4]],'#6a1c2c',null,0);
  M.ln(31,7.6,38.6,10.6,f[1],1.6);M.ln(52,7.6,44.6,10.6,f[1],1.6);
  // Nebelfetzen ziehen durchs Gefieder
  M.ruck();for(const[a,b,c]of[[4,34,6],[80,30,6],[22,49,7],[62,50,7]])M.g(a+(sw?3:0),b,a+c+(sw?3:0),b-1,1.3,.6,'#c8d2ea');
  return M.aus(L)};

/* ---------- Kräutergarten: die Alraune ---------- */
GB_BILD.alraune=function(o,L,pose,fr,sw){
  const M=gbMal(1,112,94,30),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#c49464','#38202c','#fff0c0'),f=gbRamp('#94683e','#261420','#e8b880'),bl=gbRamp('#4a8a3c','#10281e','#d0f080'),b2=gbRamp('#2e6438','#0a1c1c','#90d070'),bt=gbRamp('#8a5ad0','#2c1450','#f0d0ff'),ed=gbRamp('#5a3c2c','#1a0e14','#b08a60'),X=st?6:hu?-4:0,Y=hu?2:ca?-2:q,wh=sw?2:0;
  const ring=(x,y)=>y%5===0?-.2:gbZ(x>>1,y>>1)>.86?-.14:0;
  // aufgeworfene Erde
  M.k(40,59.4,22,3,ed,GB_STEIN);for(const[a,b,c]of[[22,57,3.4],[29,58,2.6],[53,57.6,3.2],[60,58.6,2.2]])M.k(a,b,c,c*.7,ed);
  // Beine sind verdrehte Wurzeln
  M.ruck(X*.4,0);M.kette([[35,46,5],[29,52,3.4],[25,58,2],[18,60,.8]],f,ring);M.kette([[31,55,1.6],[34,59,1],[37,60,.5]],f);M.kette([[45,46,5.2],[50,52,3.6],[49,58,2.4],[57,60,.9]],r,ring);M.kette([[50,56,1.7],[45,60,1],[42,60,.5]],r);
  // Blattschopf hinten
  M.ruck(X+(st?2:0),Y);const blatt=(a,b,c,d,n,ra)=>{M.kette([[a,b,1.6],[(a+c)/2,(b+d)/2-2,n],[c-(c-a)*.12,d-(d-b)*.12,n*.7],[c,d,.6]],ra,(x,y)=>(x+y)%4===0?-.12:0);M.ln(a,b,(a+c)/2,(b+d)/2-2,ra[5]);M.ln((a+c)/2,(b+d)/2-2,c,d,ra[5])};
  for(const[c,d,n]of[[17-wh,-2,4.4],[27-wh,-11,4.4],[60+wh,-4,4.4],[52+wh,-12,4.2]])blatt(40,7,c,d+(hu?4:0),n,b2);
  // hinterer Arm
  {const l=st?[[32,30,3.6],[24,34,2.8],[17,29,2]]:ca?[[32,30,3.6],[23,24,2.8],[19,13,2]]:[[32,30,3.6],[24,36,2.8],[20,44,2]],e=l[2];M.kette(l,f,ring);for(const[a,b]of[[-5,-3],[-6,1],[-3,4],[1,-5]])M.kette([[e[0],e[1],1.4],[e[0]+a,e[1]+b,.5]],f)}
  // Leib: dicke Rübe
  M.k(40,38,11.6,11.4,r,ring);M.k(40.6,24,11.4,12.4,r,ring);M.k(43,41,6,5.6,gbRamp('#d8b080','#5a3040'),ring,0);for(const[a,b,c,d]of[[30,40,26,42],[33,47,29,49],[49,46,53,48],[29,22,25,20]])M.kette([[a,b,1],[c,d,.4]],f);
  M.ln(34,33,39,34,r[1]);M.ln(46,33.6,50,32,r[1]);
  // Gesicht: sie schreit
  M.ruck(X+(st?3:hu?-2:0),Y+(ca?-1:0));const auf=st||ca||hu;
  if(zu){M.ln(35.6,18,41,21,'#2c1020',1.6);M.ln(36,21.6,41,20.6,'#2c1020',1.4);M.ln(46,21,50.6,18,'#2c1020',1.6)}else for(const[a,w]of[[38.6,3.4],[48,2.9]]){M.k(a,19.6,w,3.5,'#200c18',null,0);M.k(a+.3,20,w*.42,1.5,'#c8ff70',null,0);M.p(a,19,'#ffffff')}
  M.ln(34,14.6,40.6,17,r[0],1.6);M.ln(52,14.6,46.4,17,r[0],1.6);
  const mh=ca?6.6:auf?5:3.2;M.k(43.6,28+(auf?1:0),ca?5.4:4.6,mh,'#200c18',null,0);M.k(44,30+(auf?1.6:0),2.8,mh*.42,'#a83848',null,0);for(const a of[40.8,43.4,46])M.v([[a-1,24.6+(ca?-2:0)],[a+1.2,24.6+(ca?-2:0)],[a,27.4+(ca?-2:0)]],'#f0e4c0',null,0);
  M.kette([[36,23,.9],[35,28,.8],[36.4,32,.5]],r[1],null,0);
  // Blätter und Blüten vorn
  for(const[c,d,n]of[[24-wh,8,4],[57+wh,7,4],[36-wh*.5,-14,4],[45+wh*.5,-15,3.8]])blatt(40.6,10,c,d+(hu?4:0),n,bl);M.k(40.6,11,6,3,bl,null,0);
  for(const[a,b]of[[31,5],[41,0],[51,4]]){for(let i=0;i<5;i++){const w=i*1.257-.6;M.k(a+Math.cos(w)*2.7,b+Math.sin(w)*2.5,1.9,1.8,bt,null,0)}M.k(a,b,1.4,1.4,'#ffe070',null,0)}
  // vorderer Arm
  M.ruck(X,Y);{const l=st?[[49,31,3.8],[59,33,3],[69,27,2.2]]:ca?[[49,31,3.8],[60,26,3],[64,14,2.2]]:[[49,31,3.8],[57,38,3],[63,36,2.2]],e=l[2];M.kette(l,r,ring);for(const[a,b]of[[5,-4],[7,-1],[6,3],[2,5]])M.kette([[e[0],e[1],1.6],[e[0]+a*.6,e[1]+b*.6,1.1],[e[0]+a,e[1]+b,.4]],r)}
  if(ca)for(const[a,b]of[[60,4],[68,10],[72,20]])M.kette([[a,b,.9],[a+3,b+4,1],[a+2,b+9,.6]],'#fff0b0',null,0);
  return M.aus(L)};

/* ---------- Dornenklamm: die Fangblüte ---------- */
GB_BILD.fangbluete=function(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),bl=gbRamp('#d03c6c','#40102c','#ffc0c8'),bi=gbRamp('#8e2050','#280820','#f08098'),gr=gbRamp('#4e8a3e','#10261e','#d8f088'),g2=gbRamp('#33623a','#0a1a1c','#98c868'),ge=gbRamp('#e8c058','#6a2c18','#fff8c0'),X=st?12:hu?-6:0,Y=st?6:hu?4:ca?-4:sw?1.6:0,wh=sw?2:0,auf=st||ca?1:hu?.7:sw?.5:.35;
  const ader=(x,y)=>(x+y)%5===0?-.14:0,dorn=(x,y,a,b)=>M.v([[x-1.4,y],[x+1.4,y],[x+a,y+b]],ge);
  M.k(38,59.4,24,2.8,'#1e2a24',null,0);
  // Ranken mit Dornen, sie tasten umher
  const ranke=(l,ra)=>{M.kette(l,ra,ader);for(let i=1;i<l.length-1;i++)dorn(l[i][0],l[i][1]-l[i][2]*.6,i%2?-1.6:1.6,-4)};
  ranke([[34,58,3.4],[20,54,2.8],[10,44-wh,2.3],[8,32-wh,1.7],[14,26-wh,.6]],g2);ranke(st?[[42,58,3],[56,57,2.6],[70,52,2],[80,54,.6]]:ca?[[42,58,3],[60,52,2.6],[70,38,2],[68,26,.6]]:[[42,58,3],[58,56,2.6],[68,48+wh,2],[75,50+wh,.6]],g2);
  // Blattrosette am Boden
  for(const[a,b,n]of[[14,57,4],[26,51,4.4],[62,57,4],[52,51,4.2]]){M.kette([[38,58,2.4],[(38+a)/2,(58+b)/2-3,n],[a+(38-a)*.12,b,n*.6],[a,b+1,.6]],gr,ader);M.ln(38,57,(38+a)/2,(58+b)/2-3,gr[5]);M.ln((38+a)/2,(58+b)/2-3,a,b,gr[5])}
  // Stängel im Bogen
  M.kette([[38,58,4.6],[31+X*.1,48,4.2],[27+X*.3,37+Y*.4,3.9],[30+X*.7,26+Y*.8,3.8],[37+X,20+Y,4.4]],gr,ader);for(const[a,b,c]of[[30,50,-5],[25+X*.3,39+Y*.4,-5],[26+X*.6,30+Y*.7,-5]])dorn(a,b,c,-1.6);
  // Blütenkopf: Kelch, Blätterkranz, dann zwei Kiefer
  M.ruck(X,Y);const bb=(w,l,n,ra)=>{const c=Math.cos(w),s=Math.sin(w);M.kette([[41,18,3],[41+c*l*.5,18+s*l*.5,n],[41+c*l*.85,18+s*l*.85,n*.8],[41+c*l,18+s*l,.8]],ra,ader)};
  for(const w of[-2.7,-2.1,-1.5,-.95,2.75,2.15,1.6,1.05])bb(w+(sw?.05:0),24,5.2,bi);for(const w of[-2.4,-1.8,-1.2,2.45,1.85,1.3])bb(w-(sw?.04:0),18,4.8,bl);
  M.k(38,19,7.4,7.6,gr,ader);
  // Rachen
  const o1=[45,17],kl=(u,l,s)=>[o1[0]+Math.cos(u)*l+s*0,o1[1]+1+Math.sin(u)*l],wo=-.62*auf-.05,wu=.6*auf+.1;
  M.v([[42,12],kl(wo,24,0),kl(wo*.4,17,0),kl(wu*.4,17,0),kl(wu,23,0),[42,24]],'#2c0818',null,0);M.k(46,18.6,4.4,4.4*Math.max(.6,auf),'#6a1030',null,0);
  // Zunge mit Nektartropfen
  M.kette([[46,19,2.6],[55,20+(sw?1:0),2.2],[62+(st?6:0),18+auf*2,1.6],[67+(st?9:0),22+auf*2,.9]],gbRamp('#f07a90','#7a1838'),null,0);
  // Oberkiefer und Unterkiefer als dicke Blätter mit Zähnen
  const kiefer=(w,s,ra)=>{const P=(l,n)=>[o1[0]+Math.cos(w)*l-Math.sin(w)*n*s,o1[1]+1+Math.sin(w)*l+Math.cos(w)*n*s];M.v([P(-5,-1),P(2,8.6),P(13,9.4),P(23,4),P(27,0),P(20,-.6),P(8,-1)],ra,ader);M.ln(...P(1,5),...P(20,4),ra[5]);for(const l of[5,9.4,13.8,18,22]){const h=l>20?3.6:l>16?6:5;M.v([P(l-1.6,0),P(l+1.6,0),P(l+.4,-h)],'#fff4d8',null,0);M.ln(...P(l-.8,0),...P(l+.2,-h+1),'#e0b8a0')}for(const l of[4,10,16]){const[a,b]=P(l,6.4);M.k(a,b,1.5,1.2,'#ffd8a0',null,0)}};
  // s kehrt die Seite um: oben zeigt der Rücken nach oben
  kiefer(wo,-1,bl);kiefer(wu,1,bl);
  // Tautropfen und Pollen
  for(const[a,b]of[[70,30],[64,34]])M.k(a+(st?9:0),b+(fr?2:0),1.2,1.6,'#d8ff80',null,0);if(ca)for(const[a,b]of[[66,-2],[74,4],[58,-8],[78,14]])M.p(a,b-(fr?2:0),'#ffe880',2,2);
  return M.aus(L)};

/* ---------- Archiv: der Buchbeißer ---------- */
GB_BILD.buchbeisser=function(o,L,pose,fr,sw){
  const M=gbMal(.94),{st,ca,hu,zu,q}=gbLage(o,pose,sw),le=gbRamp('#8a2c40','#1e0818','#ffb0a0'),l2=gbRamp('#5a1c34','#14060f','#d08088'),pa=gbRamp('#ecdcb4','#6a4a48','#ffffff'),go=gbRamp('#e0ac44','#5a2810','#fff8c8'),ei=gbRamp('#8088a4','#14142a','#ffffff'),X=st?10:hu?-6:0,Y=(hu?3:ca?-5:st?2:0)+(sw?-2.4:0),auf=st?.62:ca?.5:hu?.22:sw?.42:.34;
  const narbe=(x,y)=>gbZ(x>>1,y>>1)>.84?-.14:0;
  // Schatten; daneben liegen herausgebissene Seiten
  M.k(42,59.6,17+(sw?1:0),2,'#1a1024',null,0);for(const[a,b,c]of[[18,59,-2],[62,59.6,2]])M.v([[a-5,b],[a+3,b-2+c*.3],[a+6,b+.6],[a-2,b+1.6]],pa);
  M.ruck(X,Y);const R=[26,31],P=(w,l,n)=>[R[0]+Math.cos(w)*l-Math.sin(w)*n,R[1]+Math.sin(w)*l+Math.cos(w)*n],wo=-auf-.12,wu=auf*.75+.02;
  // die gerissene Kette, die es im Regal hielt
  for(let i=0;i<7;i++){const a=22-i*3.1-(sw?i*.3:0),b=36+i*2.6+Math.sin(i*1.1+(sw?.6:0))*2;if(i%2)M.k(a,b,2.4,1.6,ei);else M.k(a,b,1.7,2.3,ei);M.p(a,b,'#14142a')}
  // Rachen
  M.v([R,P(wo,34,0),P(wo*.3,30,0),P(wu*.4,30,0),P(wu,34,0)],'#1c0614',null,0);M.k(33,31,6,Math.max(3,auf*13),'#5a1028',null,0);
  // unterer Deckel und unterer Seitenblock
  const deckel=(w,s,ra)=>M.v([P(w,-3,4*s),P(w,-1,10.6*s),P(w,41,12.4*s),P(w,42,8.6*s),P(w,3,7*s)],ra,narbe),block=(w,s)=>{M.v([P(w,0,0),P(w,38,0),P(w,38.6,8.4*s),P(w,1,7.4*s)],pa);for(const n of[2,4,6])M.ln(...P(w,3,n*s),...P(w,37.6,(n+.6)*s),pa[2])},
    zahn=(w,s,off)=>{for(let l=9+off;l<38;l+=5.6)M.v([P(w,l-2.2,.6*s),P(w,l+2.2,.6*s),P(w,l+.6,-(l>30?7.4:5.6)*s)],'#fff6dc',null,0);for(let l=9+off;l<38;l+=5.6)M.ln(...P(w,l+1.6,0),...P(w,l+.6,-4.6*s),'#d8b890')};
  deckel(wu,1,l2);block(wu,1);zahn(wu,1,0);
  // Lesezeichen als Zunge
  M.kette([[34,32,2.6],[46,32+(sw?1.4:0),2.5],[58+(st?4:0),34+auf*4,2.3],[66+(st?8:0),40+auf*6+(sw?2:0),2]],gbRamp('#d83048','#4a0818','#ff9a90'),null,0);{const a=66+(st?8:0),b=40+auf*6+(sw?2:0);M.v([[a-1,b-2],[a+6,b+2],[a+2,b+2.6],[a+3,b+7],[a-2,b+2]],gbRamp('#d83048','#4a0818','#ff9a90'),null,0)}
  // oberer Block und Deckel
  block(wo,-1);deckel(wo,-1,le);zahn(wo,-1,2.6);
  // Rücken mit Bünden
  M.g(...P(wo,-2,-7),...P(wu,-2,7),5,5,le,narbe);for(const t of[.2,.5,.8]){const a=P(wo,-5,-7),b=P(wu,-5,7);M.k(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,2.4,1.6,go)}
  // Beschläge und das Auge auf dem Deckel
  M.ruck(X,Y);for(const l of[4,38]){const[a,b]=P(wo,l,-10.6);M.k(a,b,3,2.4,go);M.p(a-1,b-1,'#ffffff')}for(const l of[38]){const[a,b]=P(wu,l,10.6);M.k(a,b,3,2.2,go)}
  {const[a,b]=P(wo,20,-13);M.k(a,b,8.4,6.6,go);M.k(a,b,6.8,5,l2,null,0);
    if(zu){M.ln(a-5,b,a,b+2,go[5],1.4);M.ln(a,b+2,a+5,b,go[5],1.4)}else{M.k(a,b,5.8,4.3,'#fff4dc',null,0);M.k(a+1.6,b+.4,3.1,3.2,'#d88a18',null,0);M.k(a+1.8,b+.4,1.5,2.6,'#1a0810',null,0);M.p(a,b-1.4,'#ffffff',2,1);M.ln(a-6,b-2,a,b-5,l2[0],1.4);M.ln(a,b-5,a+6.4,b-1.4,l2[0],1.4)}}
  // Seiten fliegen, Buchstaben fallen heraus
  M.ruck();for(const[a,b,c]of[[10,8,1],[74,4,-1]]){const y=b+(sw?-2:0);M.v([[a-5,y+c],[a+3,y-3],[a+6,y+4],[a-2,y+7]],pa);M.ln(a-2,y+1.6,a+3,y,pa[1]);M.ln(a-1,y+4,a+4,y+2.4,pa[1])}
  for(const[a,b]of[[62,50],[70,20],[52,54],[78,34]]){const y=b+(fr?2:0);M.p(a,y,'#c8b8ff',1,3);M.p(a+1,y,'#c8b8ff',2,1);M.p(a+1,y+2,'#c8b8ff',1,1)}
  return M.aus(L)};

/* ---------- Kerker: die Eiserne Jungfrau ---------- */
GB_BILD.eisenjungfrau=function(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),ei=gbRamp('#74788e','#12101e','#f0f0ff'),e2=gbRamp('#4c4c62','#0a0814','#a8a8c8'),ro=gbRamp('#9a5030','#2a0e14','#ffb878'),go=gbRamp('#b08c4c','#34180c','#fff0b0'),ke=gbRamp('#8a8ea4','#181828','#ffffff'),rot='#e82c3c',X=st?5:hu?-4:0,Y=hu?1:q*.5,tu=st?1:ca?1.1:hu?.7:sw?.72:.6;
  const rost=(x,y)=>{const v=gbZ(x>>1,y>>1);return v>.84?-.2:v<.07?.12:0};
  M.k(40,59.6,20,2.3,'#160e1e',null,0);
  // Ketten als Arme, mit Haken am Ende
  const kette=(l)=>{for(let i=0;i<l.length;i++){const[a,b]=l[i];if(i%2)M.k(a,b,2.6,1.7,ke);else M.k(a,b,1.8,2.5,ke);M.p(a,b,'#12101e')}const[a,b]=l[l.length-1];M.kette([[a+1,b+2,1.4],[a+3,b+6,1.6],[a+8,b+7,1.4],[a+10,b+3,.6]],ei)};
  const bogen=(x0,y0,x1,y1,h,n)=>Array.from({length:n},(_,i)=>{const t=i/(n-1);return[x0+(x1-x0)*t,y0+(y1-y0)*t+Math.sin(t*Math.PI)*h]});
  M.ruck(X,Y);kette(st?bogen(28,24,8,14,6,7):ca?bogen(28,24,12,2,5,8):bogen(28,24,11,44+(sw?-3:0),5,8));
  // Kasten: unten breit, oben schulterschmal
  M.v([[27,20],[33,16],[49,16],[54,20],[57,40],[55,58],[26,58],[23,40]],e2,rost);
  // Innenraum glüht rot, mit Dornen
  M.v([[33,22],[50,22],[52,40],[51,55],[33,55],[31,40]],'#1c0410',null,0);M.v([[36,26],[48,26],[49,40],[48,52],[36,52],[35,40]],zu?'#2c0814':'#5a0c1c',null,0);if(!zu)M.k(42,38,3.6,8,'#9a1828',null,0);
  for(const b of[26,32,38,44,50])for(const a of[36,41,46])M.v([[a-1.3,b],[a+1.3,b],[a+3.6,b+1.6]],e2[5],null,0);
  // rechte Tür steht offen, innen voller Stacheln
  const t0=[53,20],t1=[56,56],d=9+tu*12;M.v([[t0[0],t0[1]],[t0[0]+d,t0[1]-3+tu*2],[t1[0]+d+2,t1[1]+1],[t1[0],t1[1]]],ei,rost);M.v([[t0[0]+2,t0[1]+3],[t0[0]+d-2,t0[1]+1+tu*2],[t1[0]+d-1,t1[1]-3],[t1[0]+1,t1[1]-3]],e2,rost,0);
  for(const b of[.16,.39,.62,.85])for(const a of[.44,.92]){const x=t0[0]+(t1[0]-t0[0])*b+d*a,y=t0[1]+(t1[1]-t0[1])*b;M.v([[x-1.4,y-2.6],[x-1.4,y+2.6],[x-8,y+.4]],'#e4e6f4',null,0);M.ln(x-1.4,y+2,x-6,y+.8,'#8a8ea8');M.p(x-7.6,y,b>.3&&b<.7?rot:'#ffffff',3,1)}
  // linke Tür, einen Spalt offen: Rippen und Nieten, ein Frauenleib nur angedeutet
  M.v([[26,20],[33,16.4],[37,17],[38+(1-tu)*4,30],[39+(1-tu)*4,44],[37+(1-tu)*4,58],[25,58],[22,40]],ei,rost);for(const b of[25,33,41,49]){M.g(24.6-(b>30?1:0),b,36+(1-tu)*4,b+1,1.2,1.2,e2);for(const a of[26,31,35])M.p(a,b,ei[6])}M.k(34+(1-tu)*4,38,1.6,2.4,go);M.p(34+(1-tu)*4,38,'#120810',1,2);
  M.v([[23,55],[57,55],[60,60],[20,60]],e2,rost);M.ln(22,56,57,56,e2[5]);
  for(const[a,b,w,h]of[[28,45,1.8,2.6],[31,28,1.4,1.8],[54,52,1.6,1]]){M.k(a,b,w,h,ro[2],null,0);M.p(a,b-1,ro[4])}M.ln(37,46,36,56,'#7a1422');
  // Kopf: eine eiserne Maske, ruhig wie eine Heilige
  M.ruck(X+(st?2:hu?-2:0),Y+(ca?-1:0));M.v([[33,17],[50,17],[47,12],[36,12]],e2,rost);M.k(41.4,4,11.4,11.4,e2,rost);M.v([[30,4],[53,4],[56,19],[48,16],[36,16],[27,19]],e2,rost,0);M.ln(31,6,29,17,e2[5]);M.k(43,5.4,7.6,8.6,ei,rost);M.v([[36.4,8],[50,8],[46.8,15.6],[43,16.2]],ei,rost,0);
  M.ln(43.8,4,44.6,9,ei[1]);M.ln(43,9.6,46,9.6,ei[1]);if(zu){M.ln(38,6,42,6.8,'#120810',1.2);M.ln(46,6.8,49.4,6,'#120810',1.2)}else{M.v([[37.6,5],[42.4,4.4],[42,7.4],[38.6,7.4]],'#120810',null,0);M.v([[46,4.4],[50,5],[49,7.4],[46,7.4]],'#120810',null,0);M.p(40,5.4,rot,2,1);M.p(47,5.4,rot,2,1);M.p(41,5.4,'#ffb0a0')}
  // Rostspuren wie Tränen, lächelnder Mund
  M.ln(39.4,8,39,13,ro[2]);M.ln(48,8,48,12.4,ro[2]);M.ln(41.6,12,44,13,'#28141c');M.ln(44,13,47.4,11.8,'#28141c');
  M.g(33,-1,51,-1,1.4,1.4,go);for(let i=0;i<7;i++){const w=-2.75+i*.4;M.v([[42+Math.cos(w-.09)*10,2+Math.sin(w-.09)*9],[42+Math.cos(w+.09)*10,2+Math.sin(w+.09)*9],[42+Math.cos(w)*16.4,2+Math.sin(w)*15]],go,null,1)}M.k(42.4,-1,1.8,1.8,rot,null,0);
  // vordere Kette
  M.ruck(X,Y);kette(st?bogen(54,24,82,20,7,8):ca?bogen(54,24,74,-1,5,8):bogen(55,20,80,34+(sw?3:0),3,8));
  return M.aus(L)};

/* ---------- Mine: der Kristallskorpion ---------- */
GB_BILD.kristallskorpion=function(o,L,pose,fr,sw){
  const M=gbMal(.92,112,86,22),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#8a6a98','#1a0c30','#ffe0f4'),f=gbRamp('#4a3a68','#0c0618','#a890d8'),kr=gbRamp('#58d8e8','#1a3c8a','#f4ffff'),k2=gbRamp('#c878f0','#401c80','#ffe8ff'),X=st?6:hu?-5:0,Y=hu?2:ca?-1:q,ff=fr?1.6:0;
  const panz=(x,y)=>gbZ(x>>1,y>>1)>.86?-.15:0;
  M.k(38,59.6,28,2.4,'#181024',null,0);for(const[a,b,c]of[[4,-2,8],[9,2,6],[80,2,7]])ggSplitter(M,a,60,a+b,60-c,1.8,k2);
  // hintere Beine
  M.ruck(X*.4,0);for(const[a,b,s]of[[24,10,-1],[32,24,-.4],[44,50,.6],[50,62,1]])M.kette([[a,46+Y,2.6],[(a+b)/2+s*3,36+ff*s,2.2],[b,58,.8]],f);
  // Schwanz: Glieder im großen Bogen über den Rücken, vorn der Kristallstachel
  M.ruck(X*.6,Y);const w=sw?1.4:0,T=st?[[17,42,6],[10,34,5.6],[8,24,5.2],[12,13,4.8],[22,5,4.4],[35,2,4],[49,4,3.6]]:ca?[[17,42,6],[9,35,5.6],[5,25,5.2],[6,13,4.8],[12,3,4.4],[22,-4,4],[33,-6,3.6]]:[[17,42,6],[9,35,5.6],[6,25,5.2],[9+w,14,4.8],[17+w,6,4.4],[28+w,3,4],[38+w,7,3.6]];
  T.forEach(([a,b,c],i)=>{if(i){const[p,s]=T[i-1];M.g(p,s,a,b,c*.7,c*.6,f)}});T.forEach(([a,b,c],i)=>{M.k(a,b,c,c*.92,r,panz);if(i%2===1&&i<6){const[p,s]=T[i-1],n=Math.hypot(a-p,b-s),u=(b-s)/n,v=-(a-p)/n;ggSplitter(M,a+u*c*.7,b+v*c*.7,a+u*(c+7),b+v*(c+7),1.8,i===3?k2:kr)}});
  {const[a,b]=T[6];M.k(a+1,b+1,4.8,4.6,k2);M.k(a,b,1.6,1.4,'#ffffff',null,0);const z=st?[a+20,b+13]:ca?[a+10,b-9]:[a+9,b+13];ggSplitter(M,a+2,b+2,z[0],z[1],3,kr);if(ca){M.k(z[0],z[1],3.4,3.4,'#58d8e8',null,0);M.k(z[0],z[1],1.7,1.7,'#ffffff',null,0)}}
  // Leib: Rückenplatten, daraus wachsen Kristalle
  M.ruck(X,Y);for(const[a,b,c,d,e,z]of[[24,40,17,24,3,0],[30,38,28,18,3.6,1],[36,37,39,20,3.2,0],[42,38,48,26,2.6,1]])ggSplitter(M,a,b,c,d,e,z?k2:kr);
  for(const[a,b,c,d]of[[22,46,9,7.4],[31,45,10,8.4],[41,45,10.4,8.6]])M.k(a,b,c,d,r,panz);for(const a of[26,35.6])M.ln(a,38,a-1.6,52,r[0],1.4);M.g(18,52,46,53,2,2.4,gbRamp('#a8849c','#2c1430'),null,0);
  // vordere Beine
  M.ruck(X*.4,0);for(const[a,b,s]of[[20,2,-1],[27,16,-.6],[38,43,.4],[45,58,.9]]){M.kette([[a,50+Y,2.4],[(a+b)/2+s*4,42-ff*s,2.1],[b,59,.8]],f,panz);M.k((a+b)/2+s*4,42-ff*s,2.2,2,r)}
  // hintere Schere
  const schere=(x,y,w,g,ra,au)=>{const P=(l,n)=>[x+Math.cos(w)*l-Math.sin(w)*n,y+Math.sin(w)*l+Math.cos(w)*n];M.k(...P(4,0),6.4*g,5.6*g,ra,panz);M.v([P(5*g,-5*g),P(12*g,(-7-au)*g),P(19*g,(-2.6-au)*g),P(12*g,(-2-au*.6)*g),P(7*g,0)],ra,panz);M.v([P(5*g,5*g),P(11*g,(6+au)*g),P(17*g,(2+au)*g),P(11*g,(1.6+au*.6)*g),P(7*g,0)],ra,panz);ggSplitter(M,...P(3,-3*g),...P(1,-11*g),1.8,kr)};
  M.ruck(X,Y);const hs=st?[70,26,-.1]:ca?[63,18,-.9]:[62,30,-.35];M.kette([[46,42,3],[55,38,2.8],[hs[0],hs[1],2.6]],f);schere(hs[0],hs[1],hs[2],.84,f,ca?2.6:sw?1.4:.4);
  // Kopf
  M.ruck(X+(st?2:0),Y);M.k(51.4,42.6,8.6,7.8,r,panz);M.v([[44,37],[53,33.6],[61,40],[55,38.4]],f);for(const[a,b,n]of[[53.6,41,2.2],[58,41.6,1.8],[49.4,39.6,1.2]])if(zu)M.ln(a-1.4,b,a+1.4,b,r[0],1.2);else{M.k(a,b,n+.9,n+.9,'#0c0618',null,0);M.k(a,b,n,n,'#7af0ff',null,0);M.p(a,b-1,'#ffffff')}
  for(const[a,b]of[[57,48.6],[54,50.4]])M.kette([[a,b,1.7],[a+4,b+1.6+(fr?1:0),1.3],[a+3,b+5,.6]],f);
  // vordere Schere
  M.ruck(X,Y);const vs=st?[74,42,.05]:ca?[66,34,-.7]:[66,46+(sw?1:0),-.1];M.kette([[45,49,3.4],[56,53,3.2],[vs[0],vs[1]+2,3]],r,panz);schere(vs[0],vs[1],vs[2],1.06,r,ca?2.8:sw?1.6:.5);
  for(const[a,b]of[[24,28],[40,24],[33,20]])M.p(a+(fr?1:0),b,'#ffffff',1,3);
  return M.aus(L)};

/* ---------- Hügelgräber: der Grabwicht ---------- */
GB_BILD.grabwicht=function(o,L,pose,fr,sw){
  const M=gbMal(1,112,94,30),{st,ca,hu,zu,q}=gbLage(o,pose,sw),tu=gbRamp('#34445c','#060a18','#98d0e0'),t2=gbRamp('#222c44','#04060f','#6a98b8'),kn=gbRamp('#c8d0b8','#283044','#ffffff'),br=gbRamp('#a88444','#2a1810','#ffe8a0'),ho=gbRamp('#7a5038','#1c0e14','#e0b080'),ei=gbRamp('#7a94a0','#101a2c','#e8ffff'),ge=gbRamp('#58d8b8','#0c3450','#f0fff0'),gl=zu?'#1c4a50':'#7affd8',X=st?7:hu?-4:0,Y=(hu?2:ca?-3:0)+(sw?-1.4:0),wh=sw?2.4:0;
  const web=(x,y)=>(x+(y>>2))%5===0?-.17:0,gruen=(x,y)=>gbZ(x>>1,y>>1)>.8?-.18:0;
  // kalter Schein; unten löst er sich in Nebel auf
  M.k(40,59.4,22,2.6,'#0c2430',null,0);for(const[a,c]of[[24,9],[42,12],[58,8]])M.k(a+(sw?2:0),58.6,c,2.2,'#2c6a70',null,0);
  M.ruck(X*.6,Y*.6);for(const[a,b,c,d]of[[26,40,16-wh,58],[33,42,28+wh,61],[41,42,41-wh,62],[49,42,55+wh,61],[53,38,65-wh,57]])M.kette([[a,b,6],[(a+c)/2,(b+d)/2,4.6],[c,d,.8]],t2,web);
  for(const[a,b,c,d]of[[30,44,23+wh,60],[45,44,49-wh,60]])M.kette([[a,b,3],[(a+c)/2,(b+d)/2,2],[c,d,.5]],ge,null,0);
  // Fellkragen und Umhang
  M.ruck(X,Y);M.v([[28,20],[52,19],[57,34],[59,49],[52,44],[47,53],[41,45],[34,54],[30,45],[21,51],[23,33]],tu,web);
  // Schild auf der abgewandten Seite
  const sx=st?20:ca?16:22,sy=st?32:ca?24:35;M.k(sx,sy,11.6,12.4,ho,(x,y)=>x%4===0?-.16:0);M.k(sx,sy,11.6,12.4,ho,(x,y)=>x%4===0?-.16:0);for(let i=0;i<12;i++){const w=i*.524;M.k(sx+Math.cos(w)*10.6,sy+Math.sin(w)*11.4,1.5,1.5,br,null,0)}
  for(let i=0;i<14;i++){const w=i*.42,n=8.4-i*.42;M.p(sx+Math.cos(w)*n,sy+Math.sin(w)*n,i%2?ge[4]:br[4],2,1)}M.k(sx,sy,3.6,3.6,br);M.p(sx-1,sy-2,'#ffffff',2,1);M.ln(sx+4,sy-11,sx+7,sy-4,'#14101c',1.6);
  // Brust: Rippen unter Bronzeschuppen
  M.v([[34,22],[48,22],[49,38],[42,42],[35,38]],'#081018',null,0);for(const b of[26,30,34]){M.kette([[41.6,b,1.1],[37,b+.6,1.2],[35,b+3,.7]],kn,null,0);M.kette([[42,b,1.1],[47,b+.6,1.2],[48.6,b+3,.7]],kn,null,0)}M.g(41.8,23,41.8,38,1.2,1.2,kn);if(!zu)M.k(42,31,2,2.6,ge[4],null,0);
  M.v([[32,37],[51,37],[53,45],[42,49],[31,45]],br,(x,y)=>(x+(y>>1)*2)%4===0?-.22:0);M.g(31.6,37,51.4,37,1.6,1.6,ho);M.k(42,37,2.6,2.4,br);
  for(const[a,b,c]of[[30,21,5],[36,20,4.6],[43,20.6,4.4],[50,21,4.8]])M.k(a,b,c,3.8,gbRamp('#5a5464','#0e0c1a','#c8c8e0'),GB_FELL);M.k(33,22,2.2,2.2,br);M.k(49,22,2.2,2.2,br);M.kette([[33,23,.8],[41,27,.8],[49,23,.8]],br,null,0);
  // Schädel unter dem Hörnerhelm
  M.ruck(X+(st?3:hu?-2:0),Y+(ca?-2:0));M.k(42.6,10,7.4,7.6,kn,GB_HAUT);M.v([[38,13],[50,13],[49,19],[45,21],[40,19]],kn);M.kette([[38,16,3],[35,24,2.4],[36,31,1.2],[34-wh,37,.5]],gbRamp('#8a98a0','#1c2438'),(x,y)=>(x+y)%3===0?-.18:0);
  for(const a of[41,47.4])M.k(a,11,2.2,2.3,'#04080f',null,0);if(!zu){M.k(41.3,11,1.4,1.4,gl,null,0);M.k(47.6,11,1.2,1.4,gl,null,0);M.p(41,10.4,'#ffffff');M.p(47,10.4,'#ffffff');M.kette([[40,9,.9],[36,5,.7],[33,4+(fr?1:0),.4]],ge,null,0)}
  M.v([[44,13.6],[46,13.6],[45,16]],'#04080f',null,0);if(st||ca||hu)M.v([[41,17.4],[49,17],[47.6,20.6],[42.4,20.8]],'#04080f',null,0);for(const a of[41.6,43.6,45.6,47.6]){M.ln(a,16.8,a,18.4,'#e8f0d8');M.p(a+1,17,'#283044',1,2)}
  M.v([[34,9],[35,1],[41,-4],[48,-3],[52,3],[52,8],[46,6.6],[45,11],[43.4,6.8]],br,gruen);M.ln(43.4,-3.6,44.6,6,br[6]);M.g(34,8,52,7,1.3,1.3,br);for(const a of[36,40,48])M.p(a,6.4,'#fff0b0');
  for(const l of[[[35,2,3],[28,1,2.6],[23,-6,2],[24,-14,.6]],[[50,1,3],[57,-1,2.6],[61,-8,2],[59,-16,.6]]]){M.kette(l,gbRamp('#b8a88c','#2c2030','#fff8e0'),(x,y)=>(x+y)%5===0?-.18:0);M.k(l[0][0],l[0][1],3.2,3,br)}
  // Schwert, alt wie der Hügel, darauf glimmen Zeichen
  M.ruck(X,Y);const s=st?[62,30,.02]:ca?[60,18,-1.75]:[61,36,-1.05],P=(l,n)=>[s[0]+Math.cos(s[2])*l-Math.sin(s[2])*n,s[1]+Math.sin(s[2])*l+Math.cos(s[2])*n],kl=st?30:34;
  M.v([P(3,-2.8),P(kl-6,-2.4),P(kl,0),P(kl-6,2.4),P(3,2.8)],ei,gruen);M.ln(...P(4,0),...P(kl-4,0),ei[1]);for(const l of[7,12,17,22]){const[a,b]=P(l,0);M.k(a,b,1.2,1.2,zu?ge[1]:ge[5],null,0)}M.v([P(14,-2.6),P(17,-2.4),P(15.6,-.6)],t2[1],null,0);
  M.g(...P(2,-5),...P(2,5),1.6,1.6,br);M.g(...P(-6,0),...P(1,0),1.3,1.3,ho);M.k(...P(-7,0),2.2,2.1,br);
  // Knochenhand
  const h=P(-2,0);M.kette([[50,25,4],[(50+h[0])/2+1,(25+h[1])/2+4,3.2],[h[0]-3,h[1]+1,2.6]],tu,web);M.k(h[0],h[1],2.4,2.2,kn);for(const n of[-1.6,.2,2])M.p(h[0]+n,h[1]-1,kn[6],1,2);M.g(h[0]-5,h[1]+2,h[0]-3,h[1]+1,2.8,2.6,br);
  for(const[a,b]of[[14,14],[70,6],[74,48],[8,42]])M.k(a,b-(fr?2:0),1.2,1.7,ge[4],null,0);
  return M.aus(L)};

/* ---------- Alte Höhle: der Grottenolm ---------- */
GB_BILD.grottenolm=function(o,L,pose,fr,sw){
  const M=gbMal(.9),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#ecc0bc','#4a2450','#ffffff'),f=gbRamp('#c08c98','#341840','#ffe0e0'),ba=gbRamp('#f8e4dc','#8a5a78','#ffffff'),ki=gbRamp('#e84860','#50102c','#ffc0b0'),wa=gbRamp('#3a6a94','#0a1838','#c8f0ff'),X=st?9:hu?-5:0,Y=hu?3:st?4:ca?-5:q,wh=sw?2:0,auf=st||ca||hu;
  const glanz=(x,y)=>(x+y*2)%11===0?.12:gbZ(x>>1,y>>1)>.9?-.1:0;
  // Wasserlache
  M.k(38,59,30,3.2,wa,null,0);for(const[a,b,c]of[[16,58.6,8],[52,59.6,10],[34,60.6,7]])M.ln(a-c/2+wh,b,a+c/2+wh,b,'#a8e0ff');
  // Schwanz mit Flossensaum
  M.kette([[26,46,8],[14,48,6.4],[4,44,4.6],[-3,36-wh,3],[-2,28-wh,1.4]],r,glanz);M.v([[22,40],[12,41],[2,37],[-6,27-wh],[-4,40],[4,49],[14,53],[8,46],[14,44]],f,(x,y)=>x%3===0?-.12:0,0);M.kette([[26,46,7],[14,47.4,5],[4,43.6,3.4],[-2.6,36-wh,2],[-2,28-wh,.8]],r,glanz,0);
  // abgewandte Beine
  const bein=(l,ra,z)=>{M.kette(l,ra,glanz);const[a,b]=l[l.length-1];for(const[c,d]of z)M.g(a,b,a+c,b+d,1,.6,ra)};
  bein([[32,49,3.6],[29,55,2.4],[33+(fr?1:0),58,1.6]],f,[[3,1],[4,-.4],[1,1.6]]);bein([[49,44+Y*.4,3.6],[55,51,2.4],[59,57-(fr?1:0),1.6]],f,[[3,1],[4,-.6],[1,2]]);
  // langer Leib, der Hals hebt sich
  const hx=62+X,hy=20+Y;M.kette([[24,47,8.6],[35,45,10],[45,42,10],[53+X*.4,34+Y*.4,8.6],[57+X*.7,26+Y*.7,7.4]],r,glanz);M.kette([[28,53,3.4],[40,52,4],[50+X*.2,46,4],[59+X*.5,36+Y*.5,3.6]],ba,null,0);
  for(const[a,b]of[[24,42],[30,38.6],[37,36.6],[44,33.6]]){M.ln(a,b+2,a+2,b+12,r[2]);M.ln(a+1,b+2,a+3,b+11,r[5])}
  // Kiemenbüschel: rote Federn am Hals
  M.ruck(X,Y);const kieme=(x,y,l)=>l.forEach(([a,b])=>{const c=a-wh;M.kette([[x,y,1.8],[x+c*.6,y+b*.6-1,1.4],[x+c,y+b,.7]],ki);for(let i=1;i<6;i++){const t=i/5.4,p=x+c*t,s=y+b*t-(t<.7?1:0);M.ln(p,s,p-3-(i%2),s-3.4,ki[4]);M.ln(p,s,p-3.4,s+2.6,ki[2+(i%2)*2])}});
  kieme(54,21,[[-15,-15],[-19,-6],[-17,4]]);
  // Kopf: breit, blind, mit einem Lächeln voller kleiner Zähne
  M.k(61,18,10,8.6,r,glanz);M.g(62,19,76,21+(auf?-3:0),8,5.6,r,glanz);
  if(auf){M.v([[60,22],[80,18.6],[79,26],[72,31],[62,29]],'#3a0c28',null,0);M.g(60,27.6,75,31,3.8,3,ba);M.g(63,27,73,28.6,1.8,1.4,'#d8586c',null,0);for(let a=65;a<80;a+=2.6)M.v([[a-.9,22.4-(a-65)*.16],[a+.9,22.2-(a-65)*.16],[a,25-(a-65)*.12]],'#ffffff',null,0);for(let a=65;a<76;a+=2.6)M.v([[a-.8,28.4+(a-65)*.12],[a+.8,28.6+(a-65)*.12],[a,26.4+(a-65)*.12]],'#ffffff',null,0)}
  else{M.g(62,25,77,25.4,3,2.4,ba);M.ln(60,23.6,70,25.6,'#7a3454');M.ln(70,25.6,81,23.2,'#7a3454');for(let a=64;a<80;a+=3)M.v([[a-.9,24.2],[a+.9,24.2],[a,26.4]],'#ffffff',null,0)}
  // wo Augen wären, ist nur Haut
  for(const[a,b]of[[66,14.6],[74,16]]){M.k(a,b-(auf?1.6:0),2,1.4,r[2],null,0);M.p(a-1,b-(auf?2:0),r[5],2,1)}M.p(79,18.6-(auf?2:0),'#7a3454',1,1);M.ln(57,12,63,10,r[6]);
  kieme(56,22,[[-10,-19],[-15,-10],[-15,0]]);
  // nahe Beine
  M.ruck();bein([[28,49,4.4],[22,54,3],[25-(fr?1:0),58.6,2]],r,[[4,1],[5,-.6],[2,2]]);bein(st?[[48,44,4.4],[57,45,3],[65,50,2]]:[[48,44,4.4],[47,53,3],[52+(fr?1:0),58.6,2]],r,[[4,1],[5,-.6],[2,2]]);
  // Tropfen
  for(const[a,b]of[[70,40],[74,34],[20,32]])M.k(a+X,b+(fr?3:0),1,1.6,'#b8ecff',null,0);if(ca)for(const n of[5,9,13]){M.ln(83+n*.5,20-n,86+n,20-n*.3,'#c8f0ff');M.ln(86+n,20-n*.3,86+n,24+n*.3,'#c8f0ff');M.ln(86+n,24+n*.3,83+n*.5,24+n,'#c8f0ff')}
  return M.aus(L)};

/* ---------- Kathedrale: der Marmorengel ---------- */
GB_BILD.marmorengel=function(o,L,pose,fr,sw){
  const M=gbMal(1,112,94,30),{st,ca,hu,zu,q}=gbLage(o,pose,sw),ma=gbRamp('#d4d2e0','#34305c','#ffffff'),m2=gbRamp('#a4a2bc','#242048','#e8e8f8'),go=gbRamp('#e8b84c','#6a3414','#fffbd8'),li=zu?'#a88a4c':'#fff0a0',X=st?6:hu?-4:0,Y=hu?2:ca?-2:q*.6,fl=st?.2:ca?1:sw?.55:.4;
  const ader=(x,y)=>{const v=Math.sin(x*.31+y*.23+Math.sin(y*.4)*1.4);return v>.94?-.16:gbZ(x>>2,y>>2)>.88?-.07:0},falte=(x,y)=>(x+(y>>3))%5===0?-.17:(x+(y>>3))%5===2?.07:0,gold=l=>{for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],li,1.2)};
  // Sockel
  M.v([[24,54],[56,54],[60,60],[20,60]],m2,GB_STEIN);M.v([[27,51],[53,51],[55,55],[25,55]],ma,ader);gold([[30,60],[33,56],[31,53]]);
  // Flügel aus Stein, ein Stück fehlt
  M.ruck(X*.7,Y);const flg=(v,sx,n,ra,rb)=>{for(let i=n-1;i>=0;i--){const t=i/6,x=sx+v*(6+t*22),y=22-t*(8+fl*16);M.kette([[sx+v*(4+t*9),22-t*(5+fl*7),2.8],[x-v*1,y+12-t*2,2.8],[x+v*3,y+25-t*10,1]],ra,(a,b)=>(a-b+99)%6===0?-.15:0)}M.kette([[sx,23,4.4],[sx+v*11,21-fl*9,4.4],[sx+v*22,15-fl*15,3.4],[sx+v*(n>6?28:25),12-fl*18,1.4]],rb,ader)};
  flg(-1,35,7,m2,ma);flg(1,48,5,m2,ma);gold([[24,18-fl*8],[27,23-fl*6],[25,28-fl*5]]);
  // Gewand bis zum Boden
  M.ruck(X*.5,Y*.4);M.v([[34,34],[49,34],[53,46],[56,54],[27,54],[31,45]],ma,falte);for(const[a,b,c,d]of[[37,37,33,53],[42,37,41,53],[47,37,50,53]])M.ln(a,b,c,d,ma[1]);M.k(38,54,3.4,1.8,ma);M.k(47,54,3.4,1.8,ma);
  // hinterer Arm
  M.ruck(X,Y);if(ca){M.kette([[35,25,3.8],[26,19,3],[23,8,2.4]],m2,ader);M.k(23,6,2.4,2.4,m2);for(const[a,b]of[[-2,-4],[0,-5],[2,-4]])M.g(23,5,23+a,5+b,.9,.6,m2)}
  // Brustpanzer
  M.v([[33,21],[50,21],[51,29],[48,37],[35,37],[32,29]],ma,ader);M.k(42,29,4.6,4.6,go);for(let i=0;i<8;i++)M.ln(42,29,42+Math.cos(i*.785)*7.4,29+Math.sin(i*.785)*7.4,go[4]);M.k(42,29,2.6,2.6,zu?go[1]:'#fff8d0',null,0);if(!zu)M.k(42,29,1.2,1.2,'#ffffff',null,0);M.g(34.6,37,48.4,37,1.6,1.6,go);
  gold([[46,31],[48,35],[46,38],[49,44],[48,49]]);gold([[37,22],[35,26],[37,29]]);
  // Kopf
  M.ruck(X+(st?2:hu?-2:0),Y+(ca?-1:0));M.g(42,17,42,21,2.6,2.8,ma);M.k(41.4,8,8.6,8.6,m2,(x,y)=>(x+(y>>1))%4===0?-.18:0);M.k(43.8,10.4,6.6,6.8,ma,null,0);M.v([[38.6,12],[50.4,12],[48,17],[45,19],[42,17]],ma,null,0);
  for(const[a,b,n]of[[37,4,3],[41,1,3],[46,1.4,3],[50,4.6,2.4],[35.6,9,3],[35.6,14,2.8],[37,18.4,2.4]]){M.k(a,b,n,n,m2);M.p(a,b,m2[1])}
  if(st||ca){for(const a of[41,47]){M.p(a,9.4,li,3,2);M.p(a+1,9.4,'#ffffff')}}else{M.ln(40.6,10.4,43.6,11,'#3a3658',1.2);M.ln(47,11,49.8,10.4,'#3a3658',1.2)}M.ln(40,7.4,43.6,8,m2[2]);M.ln(47,8,50,7.2,m2[2]);M.ln(45.6,10,46.4,13,m2[3]);M.ln(43.4,15.8,47,15.6,'#6a6488');
  // goldene Träne
  M.ln(42,11.6,41.6,16,li);M.k(41.6,16.4,1.1,1.3,li,null,0);gold([[37,2],[39,5],[37.6,7]]);
  // Strahlenkranz
  M.ruck(X+(st?2:hu?-2:0),Y+(ca?-3:0)-(sw?1:0));for(let i=0;i<20;i++){const w=i*.3142;M.k(42+Math.cos(w)*10,-5+Math.sin(w)*3.2,1.2,1.1,go,null,0)}for(const[a,b]of[[33,-8],[42,-9.6],[51,-8]])M.ln(a,b,42+(a-42)*1.4,b-4,li);
  // Schwert: gesenkt, im Angriff waagerecht
  M.ruck(X,Y);const s=st?[62,28,.04]:ca?[59,12,-1.5]:[57,29,1.42],P=(l,n)=>[s[0]+Math.cos(s[2])*l-Math.sin(s[2])*n,s[1]+Math.sin(s[2])*l+Math.cos(s[2])*n],kl=st?31:ca?26:29;
  M.v([P(3,-2.6),P(kl-6,-2.2),P(kl,0),P(kl-6,2.2),P(3,2.6)],ma,ader);M.ln(...P(4,0),...P(kl-3,0),zu?go[3]:li,1.4);M.g(...P(2,-6),...P(2,6),1.7,1.7,go);M.g(...P(-6,0),...P(1,0),1.4,1.4,m2);M.k(...P(-7,0),2.2,2.2,go);
  M.k(49.6,24,4.8,4.4,ma,ader);M.kette([[49.6,25,3.8],[(50+s[0])/2+2,(25+s[1])/2+4,3.2],[...P(-2,0),2.6]],ma,ader);M.k(...P(-2,0),2.8,2.6,ma);if(!ca){const h=st?[52,33]:P(-4.4,1);M.kette([[35,25,3.8],[40,34,3.2],[h[0]-1,h[1]+1,2.4]],ma,ader);M.k(h[0],h[1]+1,2.5,2.3,ma)}
  for(const[a,b]of[[12,8],[70,2],[74,40],[16,46]]){const y=b-(fr?2:0);M.p(a-1,y,li,3,1);M.p(a,y-1,li,1,3)}
  return M.aus(L)};
