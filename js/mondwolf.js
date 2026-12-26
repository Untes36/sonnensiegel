// Sunseal · Kampfbilder der Mondlosen und des Marschalls Wulfhart auf seinem Riesenwolf Grau
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach waechterbilder.js und zweitgestalt.js, vor bewegung.js).
// Gemalt auf demselben großen Raster wie die Wächter (zgMal): Mitte ist x=40, der Boden y=60, beide schauen nach rechts.
// Die zweite Gestalt (o.zg) malen die Bilder selbst mit; was davor und dahinter dazukommt, steht unten in ZG_BILD.

/* ---------- Die Mondlose ---------- */
// ein Toter in der Kapuze, klein und still, mit zwei Lichtpunkten
function mwToter(M,x,y,n,ra,au){M.v([[x-6*n,y],[x-5*n,y-12*n],[x-3*n,y-19*n],[x,y-21.4*n],[x+3.4*n,y-19*n],[x+5*n,y-12*n],[x+6.4*n,y]],ra);M.k(x+.6*n,y-15*n,2.6*n,3.4*n,'#05030c',null,0);M.p(x-.6*n,y-15.4*n,au);M.p(x+2*n,y-15.4*n,au)}
// weiche Haarsträhne: Bogen mit zwei Zugpunkten, dick an der Wurzel, dünn an der Spitze
function mwLocke(M,a,b,c,d,n,ra,tx){const l=[];for(let i=0;i<=8;i++){const k=i/8,e=1-k,f=j=>e*e*e*a[j]+3*e*e*k*b[j]+3*e*k*k*c[j]+k*k*k*d[j];l.push([f(0),f(1),Math.max(.5,n*(1-k*k*.92))])}M.kette(l,ra,tx)}
GB_BILD.mondlose=function(o,L,pose,fr,sw){
  const M=zgMal(),{st,ca,hu,zu,q}=gbLage(o,pose,sw),z2=!!o.zg,X=st?6:hu?-4:0,Y=(hu?3:ca?-5:0)+q*2-3,w=sw?2.4:-1.4,
    ha=gbRamp('#4c3a8c','#0b0720','#a894ee'),h2=gbRamp('#2e2260','#070414','#7a68c0'),kl=gbRamp('#5c4a98','#120c2c','#c0b0f4'),k2=gbRamp('#2c2158','#080516','#7a68b8'),k3=gbRamp('#7a66ba','#241a4c','#e0d4ff'),
    kh=gbRamp('#3c2e78','#090518','#9080d4'),hau=gbRamp('#d8cef0','#7a689e','#ffffff'),si=gbRamp('#d4d0f4','#4a4080','#ffffff'),mo=gbRamp('#a49ce0','#4a3e8c','#f4f0ff'),
    falte=(x,y)=>(x+(y>>3))%5===0?-.13:0,str=(x,y)=>(x+y*2)%7===0?.16:(x*2+y)%9===0?-.14:0;
  // Der schwarze Mond hinter ihrem Haupt, gefasst wie ein Kirchenfenster
  M.ruck(X*.4,Y*.5);const mx=42,my=-37,gl=ca||z2;
  M.k(mx,my,35,35,'#3a2f74',null,0);M.k(mx,my,33.6,33.6,'#6a5eb0',null,0);
  for(let i=0;i<14;i++){const a=i/14*6.283+.22,c=Math.cos(a),s=Math.sin(a);M.k(mx+c*27.4,my+s*27.4,4.9,4.9,mo,null,0);M.p(mx+c*32,my+s*32,'#e0dcff')}
  M.k(mx,my,22.6,22.6,gl?'#ffffff':'#cfc8f8',null,0);M.k(mx,my,20.8,20.8,'#05020c',null,0);
  // Die Toten, um die keiner weint, stehen hinter ihr
  M.ruck();const tot=gbRamp('#352a66','#0a0618','#6a5ab0'),au=gl?'#ffffff':'#c8c0ff';
  for(const[a,b,n]of[[-14,58,.95],[2,59,1.15],[14,57,.9],[72,57,.9],[84,59,1.15],[99,58,.95]])mwToter(M,a,b-(((a>>1)&1)===q?1:0),n,tot,au);
  // Langes Haar: weht nach beiden Seiten, beim Zauber steigt es, beim Hieb greift es nach vorn
  M.ruck(X,Y);
  for(let i=0;i<15;i++)for(const d of[-1,1]){const k=i/14,vor=st?d*8+6:0,auf=ca?-30*(1-k*.55):z2?-13*(1-k*.6):0,v=(i%2?w:-w),n=62-k*26+(i*7%5)*2.4;
    mwLocke(M,[42+d*5,-36+k*8],[42+d*(24-k*6),-34+k*24+auf*.2],[42+d*(n*.62)+vor*.5,2+k*52+auf+v],[42+d*n+vor,-24+k*74+auf*1.1-v*1.5+(i%3)*3],4.4-k*.6,[ha,h2,ha,kh][i%4],str)}
  // Schleppe und weites Kleid
  M.ruck(X*.6,Y);
  M.v([[36,6],[48,6],[58,26],[68,48+w*.5],[80,65],[66,63],[58,67],[48,64],[38,68],[27,64],[16,67],[4,64],[16,46-w*.5],[27,26]],k2,falte);
  M.v([[37,4],[47,4],[53,22],[59,44],[66,63],[56,62],[49,65],[40,63],[31,66],[22,62],[28,42],[32,22]],kl,falte);
  M.v([[40,4],[45,4],[49,30],[53,63],[47,64],[40,62],[35,64],[38,30]],k3,null,0);
  for(const l of[[[38,10],[32,34],[26,61]],[[41,10],[39,36],[36,62]],[[45,10],[49,36],[55,61]],[[43,14],[44,40],[46,62]]]){M.ln(...l[0],...l[1],kl[1]);M.ln(...l[1],...l[2],kl[1])}
  // Sternenstaub im Stoff, Silber am Saum
  for(const[a,b]of[[34,48],[28,56],[45,46],[56,54],[51,38],[38,54],[61,59],[42,30],[47,56]])M.p(a,b,(a+b+q)%2?'#ffffff':'#b8a8ff');
  for(const[a,b,c,d]of[[22,62,31,66],[31,66,40,63],[40,63,49,65],[49,65,56,62],[56,62,66,63]])M.ln(a,b,c,d,si[3]);
  // Oberkörper: schmales Mieder, freie Schultern
  M.ruck(X,Y);
  M.v([[34.6,-14],[49.4,-14],[49,-7],[46.4,0],[47.6,6],[36.4,6],[37.6,0],[35,-7]],kl);M.v([[39,-12],[46,-12],[45,0],[45.4,6],[39,6],[39.6,0]],k3,null,0);
  M.v([[37.4,-15],[47.4,-15],[46,-10.6],[42.4,-8.4],[38.6,-10.6]],hau,null,0);M.ln(35,-13,42,-8,si[4]);M.ln(42,-8,49,-13,si[4]);
  M.v([[36.2,4],[47.8,4],[48,6.4],[42,9.4],[36,6.4]],si);M.k(42,6.4,1.7,1.7,'#05020c',null,0);M.ln(42,9,41,24,si[3]);M.k(41,25,1.6,1.6,si,null,0);
  M.g(42.2,-15,42.6,-22,2.3,2.2,hau);
  // Kopf: schmales Gesicht zwischen langen, geteilten Strähnen
  M.k(43,-33,11.4,11.4,h2);M.k(43,-30,8.4,9,hau,null,0);M.v([[35,-28],[51,-28],[48.6,-21],[44.6,-17.4],[42,-17.4],[37.6,-21]],hau,null,0);
  M.v([[31.6,-20],[32,-36],[36.6,-43],[43.4,-45],[43.6,-40.4],[38.4,-37],[35.8,-31],[35,-20]],ha,str);M.v([[43.4,-45],[49.6,-43],[54.4,-36],[54.8,-20],[51.8,-20],[51,-31],[48.6,-37],[43.6,-40.4]],ha,str);
  M.kette([[33.4,-26,2.2],[32.6,-14,2.4],[33.4,0,2],[31.6,12+w*.3,1.4],[32.6,24,.5]],ha,str);M.kette([[53.2,-26,2.2],[54,-14,2.4],[53,0,2],[54.8,12-w*.3,1.4],[53.6,24,.5]],ha,str);
  // Augen, Brauen, schwarze Tränen, Mund
  const li='#1c1238';for(const[a,u]of[[37,1],[45,-1]]){
    if(zu){M.p(a,-29,li,5,1);M.p(u>0?a-1:a+5,-30,li)}
    else{M.p(u>0?a-1:a,-32,li,6,1);M.p(u>0?a-1:a+5,-31,li);M.p(a,-31,z2?'#ffffff':'#f4f0ff',5,1);M.p(a+(u>0?1:0),-30,z2?'#ffffff':'#f4f0ff',4,1);if(z2)M.p(a+1,-29,'#c8b8ff',3,1);else{M.p(a+1,-31,'#9a7af0',3,2);M.p(a+2,-31,'#2a1660',1,2);M.p(a+1,-31,'#ffffff');M.p(a+1,-29,hau[2],3,1)}}
    M.ln(u>0?a:a+4,-34,u>0?a+3:a+1,-35.4,h2[2]);const tx=u>0?a+1:a+3;M.p(tx,-27,z2?'#ffffff':li,1,z2?8:5+fr);M.p(tx,-22+fr,z2?'#ffffff':'#4a2a8a',1,z2?4:1)}
  M.p(43,-26,hau[3],1,2);M.p(43,-24,hau[2],2,1);M.p(42,-21,'#5a2a68',4,1);M.p(43,-20,ca||st?'#1c0a30':'#8a5a9a',2,1);
  // Mondreif mit liegender Sichel
  for(const[a,b,n]of[[34,-35,2],[36,-36,2],[38,-37,3],[41,-38,5],[46,-37,3],[49,-36,2],[51,-35,2]])M.p(a,b,si[5],n,1);for(const[a,b,n,h]of[[40,-43,1,2],[41,-41,1,2],[42,-40,3,2],[45,-41,1,2],[46,-43,1,2]])M.p(a,b,'#ffffff',n,h);M.p(43,-42,z2?'#ffffff':'#b8a8ff',1,1);
  // Arme mit weiten Ärmeln, offene Hände
  const arm=(a,b,c,d,la)=>{const u=c[0]>b[0]?1:-1;M.v([[a[0]-2.4*u,a[1]-2],[b[0],b[1]-3.4],[c[0],c[1]-2.4],[c[0]+2*u,c[1]+la*.6],[c[0]-3*u,c[1]+la+w],[c[0]-8*u,c[1]+la*.76],[b[0]-3*u,b[1]+la*.5],[a[0]-1*u,a[1]+7]],kl,falte);
    M.v([[c[0]-1.4*u,c[1]],[c[0]+.8*u,c[1]+la*.5],[c[0]-3*u,c[1]+la*.8+w],[c[0]-5*u,c[1]+la*.4]],k2);M.ln(c[0]+.6*u,c[1]-2,c[0]+2*u,c[1]+la*.6,si[4]);M.ln(c[0]+2*u,c[1]+la*.6,c[0]-3*u,c[1]+la+w,si[3]);
    const e=[c[0]+Math.cos(d)*4,c[1]+Math.sin(d)*4];M.g(c[0],c[1],...e,1.7,2,hau);for(const f of[-.62,-.2,.2,.66])M.kette([[e[0]+Math.cos(d+f)*1.4,e[1]+Math.sin(d+f)*1.4,.9],[e[0]+Math.cos(d+f)*5.6,e[1]+Math.sin(d+f)*5.6,.5]],hau,null,0)};
  if(st){arm([36,-12],[27,-3],[17,2],2.7,20);arm([48,-12],[60,-13],[73,-15],-.05,24)}
  else if(ca){arm([36,-12],[26,-22],[19,-38],-1.8,30);arm([48,-12],[59,-22],[67,-38],-1.3,30)}
  else{arm([36,-12],[27,0],[16,7],2.7,24);arm([48,-12],[59,-1],[70,5],.5,24)}
  // Schatten, die aus ihrer Hand schießen, oder Mondlicht zwischen den Händen
  const dk=gbRamp('#2a1e58','#05020c','#9a86e8');
  if(st)for(const[b,c,e]of[[-22,-30,-24],[-15,-14,-16],[-8,2,-6]]){M.kette([[80,-15,2.6],[92,b,3],[106,c+w,2],[118,e,.5]],dk);M.p(105,c+w-1,'#ffffff')}
  if(ca){for(const[a,b,n]of[[24,-50,2],[42,-60,3],[62,-50,2],[32,-57,1.4],[53,-57,1.4]])M.glut(a,b-q*2,n,'#c8b8ff')}
  M.ruck();for(const[a,b]of[[-6,20],[8,-18],[92,16],[80,-24],[100,-4],[-16,2]]){M.k(a,b-q*2,1.6,1.6,'#4a3e8c',null,0);M.p(a,b-q*2,'#ffffff')}
  return M.aus(L)};

/* ---------- Marschall Wulfhart auf Grau ---------- */
GB_BILD.wolfreiter=function(o,L,pose,fr,sw){
  const M=zgMal(),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),z2=!!o.zg,X=st?9:hu?-6:0,Y=st?2:hu?3:q,w=sw?1.8:-1,
    r=gbRamp('#80849a','#12121f','#eef2fc'),f=gbRamp('#4a4c60','#0a0a14','#a0a6bc'),mä=gbRamp('#b8bccc','#2e3044','#ffffff'),m2=gbRamp('#64677e','#0e0e1a','#c8cede'),be=gbRamp('#d6d6de','#5a5868','#ffffff'),kr=gbRamp('#f0e6d0','#5a5060','#ffffff'),
    ru_=gbRamp(z2?'#4e5470':'#8894b0','#0c0e1c','#f8fcff'),rd=gbRamp('#565e78','#0a0c18','#c8d4ec'),si=gbRamp('#dce4f0','#4a5470','#ffffff'),ro=gbRamp('#a42434','#22060e','#ff8a80'),r2=gbRamp('#701626','#160408','#d05a5a'),le=gbRamp('#5a3a28','#140a08','#c09068'),ho=gbRamp('#74563c','#1a0e0a','#d8b484'),bart=gbRamp('#e4e4ec','#6a6a80','#ffffff'),hau=gbRamp('#dcaa84','#5a3028','#ffe4c4'),
    ey=z2?'#ff3a3a':'#ffc83a',t=(x,y)=>{const v=gbZ(x+(y>>1),y>>2);return v>.74?-.15:v<.16?.12:0};
  const zotte=(l,ra)=>M.kette(l,ra,t),tatze=(x,y,ra)=>{M.k(x+2,y,6.4,3.6,ra,t);for(const a of[2,5.4,8.4])M.g(x+a,y+1.4,x+a+3,y+3,1.5,.6,kr)};
  // Rute
  M.ruck(X*.4,0);zotte([[8,12,6],[-8,14+q,8],[-22,24+q*2,8.4],[-34,36+q*2,6],[-42,42+q*3,1]],r);for(const[a,b,c,d]of[[-10,18,-20,33],[-20,27,-31,45],[-14,10,-26,13],[-27,24,-39,30]])M.kette([[a,b+q*2,3.4],[c,d+q*2,.6]],m2,t,1);
  // abgewandte Beine
  if(st){M.kette([[14,22,11],[4,36,7],[-8,46,4.6],[-12,55,4]],f,t);tatze(-12,57,f);M.ruck(X,Y);M.kette([[64,22,9],[80,27,6.4],[93,22,4.6]],f,t);M.k(96,21,5.6,4,f);for(const a of[18,21,24])M.g(99,a,103,a+1,1.4,.6,kr)}
  else{M.kette([[17,22,11],[27,36,7.4],[20,48,4.8],[25,56,4.4]],f,t);tatze(25,57,f);M.ruck(X,Y);M.kette([[64,22,9],[72,38,6],[70,55-Y,4.8]],f,t);tatze(X?71:71,57-Y,f)}
  // Umhang hinter dem Rücken des Reiters
  M.ruck(X,Y+(ca?-4:0));M.v([[27,-26],[40,-26],[36,-6],[22,12],[12,8+w],[6,18],[-3,10-w],[-10,19+w],[-19,8],[-6,-4+w],[8,-14]],ro,(x,y)=>(x+(y>>1))%8<2?-.15:0);M.v([[27,-24],[31,-22],[16,2],[4,10+w],[-8,8],[4,-4]],r2,null,0);
  // Leib des Wolfes: starke Brust, schmale Lende
  M.ruck(X*.7,Y);M.kette([[10,18,14.6],[30,16,13.4],[52,16,17.4]],r,t);M.kette([[14,29,3],[30,28,4],[46,31,5]],be,t,0);for(const[a,b]of[[20,24],[27,26],[34,25],[41,27]])M.kette([[a,b,2.4],[a-6,b+7,.5]],be,null,0);
  // zugewandtes Hinterbein
  M.ruck(X*.4,0);if(st){M.kette([[8,22,13.4],[-2,37,9]],r,t);M.kette([[-2,37,7.4],[-17,45,5],[-22,55,4.4]],r,t);tatze(-22,57,r)}
  else{M.kette([[8,22,13.4],[17,38,9]],r,t);M.kette([[17,38,7.4],[4,48,5],[9,56,4.8]],r,t);tatze(10,57,r)}
  zotte([[2,30,4],[-5,36,2.6],[-7,41,.6]],m2);for(const[a,b,c,d]of[[2,16,-4,22],[8,24,3,31],[14,26,11,33]])M.ln(a,b,c,d,r[1]);
  // Hals und Mähne
  M.ruck(X,Y);const hx=st?5:0,hy=st?9:ca?-2:hu?4:0;
  M.kette([[54,12,17],[66,0+hy*.5,14],[76+hx,-10+hy,11]],r,t,0);
  for(const[a,b,c,d,n]of[[70,-20,54,-31,5],[62,-14,46,-22,5.6],[58,-5,43,-8,5.6]])zotte([[a+hx*.5,b+hy*.5,n],[(a+c)/2+1,(b+d)/2-1+hy*.3,n*.8],[c-w,d+w,.6]],m2);
  for(const l of[[[78,-4,6],[76,12,6],[70,29,.8]],[[70,2,7],[66,18,6],[58,34,.8]],[[86,-4,5],[86,8,4.4],[82,20,.7]]])zotte(l.map(([a,b,n],i)=>[a+hx*(1-i*.4),b+hy*(1-i*.4)-(ca?4*(1-i*.5):0),n]),mä);
  // zugewandtes Vorderbein mit Schulter
  if(st){M.kette([[56,18,12],[72,32,8],[90,34,5.6]],r,t);M.k(94,34,6.8,5,r,t);for(const a of[30.6,34,37.4])M.g(98,a,104,a+1.4,1.7,.6,kr);zotte([[66,34,4],[56,42,.8]],m2)}
  else{M.kette([[56,18,12.6],[58,36,8],[55,55-Y,5.4]],r,t);tatze(56,57-Y,r);zotte([[53,38,3],[47,43,.7]],m2)}
  // Brustpanzer des Wolfes mit Silberrand und Stacheln
  M.v([[51,2],[62,-3],[72,6],[71,20],[62,29],[52,24],[48,12]],ru_);M.kette([[51,2,1],[62,-3,1],[72,6,1],[71,20,1],[62,29,1],[52,24,1],[48,12,1],[51,2,1]],si,null,0);
  M.k(61,12,5,5,si);M.k(61,12,3.6,3.6,z2?'#ff3a3a':'#7a1420',null,0);M.p(60,11,'#ffffff',2,1);for(const[a,b]of[[54,7],[67,7],[55,20],[67,21]])M.p(a,b,si[6],2,2);
  if(z2)for(const[a,b,c,d]of[[52,3,44,-8],[60,-2,57,-15],[70,5,78,-3],[70,20,81,22]])zgZacke(M,a,b,c,d,2,si);
  // Satteldecke mit silbernem Wolfskopf, Sattel
  M.v([[18,0],[46,0],[48,14],[46,30],[40,36],[34,30],[28,37],[22,30],[16,32],[15,14]],ro,(x,y)=>(x+(y>>2))%7===0?-.12:0);for(const[a,b,c,d]of[[17,27,22,27],[22,27,28,33],[28,33,34,27],[34,27,40,32],[40,32,46,27]])M.ln(a,b,c,d,si[4],1.4);
  M.v([[23,24],[21,12],[25,16],[28,15],[31,9],[32,17],[36,21],[31,23],[28,28]],si);M.p(28,19,'#7a1420',2,1);
  M.kette([[17,-1,4],[30,3,4],[44,-2,4]],le);M.kette([[15,-7,2],[17,-2,2.6]],le);
  // Kopf des Wolfes
  M.ruck(X+hx,Y+hy);
  M.v([[84,-20],[93,-20],[93,-36]],f);M.k(83,-13,11,10,r,t);
  zotte([[76,-10,5],[72,0,4],[72,9,.6]],mä);
  if(ca){M.v([[87,-12],[99,-24],[105,-36],[93,-29]],'#5a1426');M.kette([[87,-7,5],[98,-14,3.6],[106,-22,1.8]],r,t);M.g(93,-17,102,-25,1.9,1,'#e07088');M.kette([[87,-19,7],[96,-31,5],[103,-41,3]],r,t);M.k(104,-43,2.8,2.4,'#0c0a18',null,0);for(const[a,b]of[[99,-28],[102,-33],[97,-17],[102,-21]])M.p(a,b,'#fffaf0',2,3)}
  else{const mu=st?7:z2?4.6:2.4;M.v([[89,-7],[110,-7],[108,-3+mu],[90,-3+mu]],'#5a1426');if(mu>3)M.g(93,-2+mu*.6,105,-1+mu*.6,2,1.2,'#e07088');
    M.kette([[84,-5,5.4],[96,-2+mu,3.8],[107,-2.6+mu,2]],r,t);M.kette([[85,-14,7.4],[98,-12,5.6],[109,-10.6,3.8]],r,t);M.kette([[90,-17,2],[106,-14,1.4]],be,null,0);
    for(const a of[95,100,107])M.v([[a-1.7,-7],[a+1.7,-7],[a+.4,-1.6]],'#fffaf0');for(const a of[98,104])M.v([[a-1.4,-2+mu],[a+1.4,-2+mu],[a,-6.6+mu]],'#fffaf0');
    M.k(112,-12.6,3,2.6,'#0c0a18',null,0);M.p(111,-14.6,'#8a90b8',2,1);for(const a of[100,103.4])M.ln(a,-15.6,a+2,-13,r[1])}
  if(zu)M.ln(86,-16.4,92,-15,'#0c0a18',1.6);else{M.k(89,-16.4,4,2.9,'#0c0a18',null,0);M.k(89.4,-16.4,2.9,2,ey,null,0);M.p(90,-17.4,'#2a0c04',1,3);M.p(88,-17.4,'#ffffff');if(z2)for(const[a,b,c,d]of[[86,-18,78,-23],[86,-16,77,-18]])M.ln(a,b,c,d,'#ff3a3a')}
  // Stirnplatte mit Silberkante, Ohr mit Kerbe
  M.v([[78,-23],[88,-25],[95,-20],[ca?93:104,ca?-27:-17],[ca?90:100,ca?-20:-14.6],[92,-18.4],[82,-19]],ru_);M.ln(79,-19.4,92,-18.4,si[4]);M.ln(88,-25,ca?93:104,ca?-27:-17,si[5]);M.v([[84,-23],[87,-33],[89,-24]],si);
  M.v([[72,-18],[82,-22],[72,-43],[71,-34],[73.4,-31]],r,t);M.v([[75,-22],[80,-23],[74,-36]],'#8a5a62');zotte([[76,-17,3.6],[70,-24,2.4],[68,-31,.6]],mä);
  // Reiter: Bein am Wolf, Harnisch, Waffenrock
  M.ruck(X,Y);const ry=ca?-3:hu?2:0,rx=st?5:hu?-3:0;
  M.kette([[33,-3,6.4],[46,3,5.4]],ru_);M.kette([[46,3,5],[43,18,3.8]],ru_);M.k(46.6,3,4.6,4.4,si);M.k(46.6,3,2.6,2.4,ru_,null,0);M.v([[39,17],[47,17],[54,22],[53,24.4],[40,24]],rd);M.ln(39,17,47,17,si[4]);M.ln(39,25.6,53,25.6,le[4],1.4);M.ln(45,4,45,25,le[2]);
  M.ruck(X+rx,Y+ry);M.v([[25,-6],[43,-6],[46,5],[40,8],[35,4],[28,8],[23,4]],ro);M.ln(23,4,28,8,si[3]);
  M.v([[25,-26],[44,-26],[46,-17],[42,-5],[27,-5],[23,-17]],ru_);M.v([[34,-25],[42,-25],[44,-17],[40,-7],[35,-7]],gbRamp(z2?'#626a8a':'#a0acc6','#1c2038','#ffffff'),null,0);M.ln(34.6,-25,34.6,-7,rd[2]);
  M.kette([[25,-6,1.9],[43,-6,1.9]],le);M.k(37,-6,2.2,2.2,si);
  // Wolfspelz über den Schultern
  for(const[a,b,c,d,n]of[[28,-27,17,-19,4],[32,-27,25,-16,4],[38,-27,35,-17,3.6],[43,-27,46,-18,3.4]])zotte([[a,b,n],[(a+c)/2,(b+d)/2,n*.8],[c,d+w*.4,.6]],m2);M.kette([[26,-28,3.6],[35,-30,3.4],[45,-28,3]],mä,t);
  // Kopf: Bart, Gesicht, Wolfshelm
  M.k(37,-37,7.4,8,rd);M.v([[36,-40],[45,-40],[45.6,-33],[43,-29],[37,-31]],hau,null,0);
  if(z2){// das Visier ist zu: ein stählerner Wolfsrachen
    M.v([[34,-44],[46,-42],[55,-37],[54,-34],[46,-33],[43,-28],[34,-30]],ru_);M.ln(44,-33,54,-34,'#05050c',1.4);for(const a of[46,49,52])M.v([[a-1,-34],[a+1,-34],[a,-31]],'#ffffff');M.k(43.4,-38,2.6,1.6,'#05050c',null,0);if(!zu)M.p(42,-38.4,'#ff3a3a',3,1);M.kette([[38,-29,2.4],[41,-23,1.8],[42,-17,.6]],bart)}
  else{M.p(42,-38,zu?hau[1]:'#1a1420',2,1);if(!zu)M.p(43,-38,'#ffffff');M.ln(40.6,-40,44.6,-39.4,bart[3]);M.v([[45,-38],[47.4,-35],[45,-34.6]],hau,null,0);
    M.v([[35,-36],[38,-34],[46,-34],[46.6,-29],[44,-20+w*.3],[41,-15],[38,-21],[34,-28]],bart,(x,y)=>(x*2+(y>>1))%5===0?-.2:0);M.ln(42,-33,46,-33,'#8a8a9c')}
  M.v([[28.6,-34],[29,-44],[35,-48.6],[42,-47],[47,-42.6],[z2?48:53,-41],[z2?48:52,-39],[43,-40.6],[37,-41],[35.6,-31],[30,-29]],ru_);M.kette([[36,-41,1],[43,-41,1],[z2?48:52,-39.6,.8]],si,null,0);M.p(z2?47:51,-41,'#0c0a18',2,1);
  M.v([[29,-44],[36,-47],[29.6,-58],[28,-51]],ru_);M.v([[31,-46],[34,-47.4],[30.6,-54]],'#a42434');M.v([[38,-47.4],[43,-46.4],[42,-57]],rd);M.ln(31,-42,34,-32,si[3]);M.p(40,-44,'#ff5a5a',2,1);
  // Kampflanze mit rotem Wimpel und silberner Klinge
  const glut=z2?'#ff4a4a':null,lanze=(a,b,c,d)=>{const n=Math.hypot(c-a,d-b),u=(c-a)/n,v=(d-b)/n,P=(l,s)=>[a+u*l-v*s,b+v*l+u*s];
    M.v([P(n-3,0),P(n-5,-9),P(n-13,-13-w),P(n-12,-8),P(n-22,-11+w),P(n-19,-4),P(n-20,0)],ro);M.g(a,b,c,d,1.8,1.6,ho,GB_RINDE);M.g(...P(n-22,0),...P(n-19,0),2.4,2.4,si);M.g(...P(n-4,0),...P(n,0),2.6,2.8,si);
    if(glut)M.v([P(n,-4.6),P(n+7,-7.6),P(n+26,0),P(n+7,7.6),P(n,4.6)],gbMix(glut,'#14060c',.45),null,0);M.v([P(n,-2.8),P(n+6,-5.4),P(n+23,0),P(n+6,5.4),P(n,2.8)],si);M.ln(...P(n+1,0),...P(n+20,0),glut||'#ffffff')};
  const hand=(x,y)=>{M.k(x,y,3.6,3.4,rd);for(const d of[-1.6,.6])M.p(x-1,y+d,si[4],3,1)},schulter=()=>{M.k(29,-23,6.8,6,ru_);M.kette([[23.4,-21,1],[29,-17.4,1],[35,-21,1]],si,null,0);M.v([[24,-27],[28,-28],[22,z2?-41:-34]],si)};
  if(st){lanze(-8,-5,90,-27);M.kette([[30,-21,5],[26,-10,4.4],[38,-13,3.6]],ru_);hand(40,-15.6)}
  else if(ca){lanze(46,-2,58,-54);M.kette([[30,-21,5],[40,-19,4.4],[50,-26,3.6]],ru_);hand(52,-28)}
  else{lanze(26,6,64,-50);M.kette([[30,-21,5],[31,-9,4.4],[41,-13,3.6]],ru_);hand(40.4,-15)}
  schulter();
  // Zügel
  M.ruck();const zx=X+hx,zy=Y+hy;M.ln(X+rx+44,Y+ry-8,76+zx,-2+zy,le[4]);if(!ca)M.ln(76+zx,-2+zy,98+zx,-8+zy,le[4]);
  if(st||ca)for(const[a,b]of ca?[[110,-48],[114,-56],[108,-58]]:[[116,2],[120,8]])M.k(a+X,b+q,2,1.4,'#e0ecff',null,0);
  return M.aus(L)};

/* ---------- Zweite Gestalt: was dahinter und davor dazukommt ---------- */
Object.assign(ZG_BILD,{
  mondlose:{ton:c=>zgHell(c)>.72?c:zgTon('#050210','#33216c','#cfc6ff',.3)(c),
    hinten(M,z){// der Mond zerspringt: Splitter wie Strahlen, riesige Haarsträhnen
      M.ruck(z.X*.4,z.Y*.5);for(let i=0;i<16;i++){const a=i/16*6.283+(z.q?.05:0),n=i%2?47:56;zgZacke(M,42+Math.cos(a)*30,-37+Math.sin(a)*30,42+Math.cos(a)*n,-37+Math.sin(a)*n*.86,3.4,gbRamp(i%2?'#7a6ad0':'#d8d0ff','#2a1e5a','#ffffff'))}
      M.ruck(z.X,z.Y);const h=gbRamp('#2c2064','#05020c','#8a78d8'),k=z.q?2.4:-2.4;for(let i=0;i<7;i++)for(const d of[-1,1])mwLocke(M,[42+d*5,-30+i*4],[42+d*34,-60+i*12],[42+d*(50-i*2),-6+i*10+k*(i%2?1:-1)],[42+d*(76-i*2),-46+i*17-k],5,h)},
    vorn(M,z){// Hände der Toten greifen aus dem Boden
      M.ruck();const r=gbRamp('#6a5cb0','#120c28','#e8e0ff');for(const[a,h,d]of[[-8,17,1],[18,13,-1],[60,13,1],[88,17,-1]]){const y=62-h-(z.q?1.6:0);M.kette([[a,63,2.4],[a+d*1.6,62-h*.5,2],[a+d*2,y,2]],r);for(const f of[-.9,-.4,.1,.6])M.kette([[a+d*2,y,1],[a+d*2+Math.sin(f)*5.4,y-Math.cos(f)*5.4,.5]],r,null,0)}
      zgFunken(M,[[-14,-10,1.4],[96,-14,1.4],[6,-44,1.2],[82,-48,1.2],[42,-84,1.6]],ZG_F.mond,z.q)}},
  wulfhart:{ton:c=>zgWarm(c)>50?c:zgTon('#06060e','#474a60','#dfe8fa',.34)(c),
    hinten(M,z){// der Umhang zerreißt zu einem Rudel aus rotem Schatten
      M.ruck(z.X,z.Y);const r=gbRamp('#8a1a2c','#1a0410','#ff8a78'),k=z.q?2.4:-2.4;for(const[a,b,n]of[[-24,-54,.92],[-36,-30,1.1],[-34,0,.92]]){const y=b+k*(n>1?1:-1),P=(u,v)=>[a+u*n,y+v*n];
        mwLocke(M,[28,-16],[16,-34+b*.1],[a-20*n,y+22*n],P(-4,4),7*n,r,(x,y)=>gbZ(x>>1,y>>1)>.7?-.14:0);for(const[u,v]of[[-12,5],[-10,12]])M.kette([[...P(u+7,v+3),3.4*n],[...P(u-6,v-3),.5]],r);
        M.v([P(0,4),P(13,5),P(11,9),P(1,8)],'#1c0208');M.v([P(-7,-6),P(-1,-9),P(6,-6),P(17,-2),P(18,1),P(16,3.4),P(4,4),P(1,10),P(12,9.4),P(10,12.4),P(-1,14),P(-8,9)],r);for(const u of[8,12,15])M.v([P(u-1,3),P(u+1,3),P(u,6.4)],'#ffe8d8');
        for(const u of[-6,0]){M.v([P(u-2,-5),P(u+5,-7),P(u-1,-19)],r);M.v([P(u,-7),P(u+3,-8),P(u,-15)],'#3a0810')}M.ln(...P(3,-2.6),...P(7,-1.4),'#fff0a0',1.6)}
      for(const[a,b,h]of[[-6,16,20],[6,8,22],[14,4,18]])zgZunge(M,a,b,h,4,ZG_F.blut,z.q,-.4)},
    vorn(M,z){M.ruck(z.X,z.Y);for(const l of[[[2,14],[6,20],[4,26],[10,32]],[[22,38],[26,33],[25,29]],[[12,8],[16,12]]])zgRiss(M,l,ZG_F.blut);const e=gbRamp('#c8d0e0','#2a3048','#ffffff');for(const[a,b,c,d]of[[2,6,-8,-5],[10,4,4,-9]])zgZacke(M,a,b,c,d,2,e);M.ruck();zgFunken(M,[[-30,20,1.2],[100,26,1.2],[88,-52,1.2],[112,10,1]],ZG_F.blut,z.q)}}
});
Object.assign(ZG_LAGE,{mondlose:[6,-4,-3,-8,0,2,-3],wolfreiter:[9,-6,2,0,3,1]});

// Beide sind auf großem Raster gemalt: einfache Größe, dafür höher und breiter (wie die Wächter in waechter.js).
// Sie stehen tiefer und weiter links als andere, damit Mond und Lanze unter der Kopfzeile bleiben und die Gruppe Platz hat
const MW_PLATZ={mondlose:{s:1,x:86,y:118,hoch:34,breit:30},wolfreiter:{s:1,x:80,y:120,hoch:30,breit:52}};
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n),m=e.lk&&MW_PLATZ[e.lk.mon];return m?Object.assign(e,m):e}}
{const alt=mittig;mittig=function(e){const m=e.lk&&MW_PLATZ[e.lk.mon];if(m){e.x=m.x;e.y=m.y}else alt(e)}}
