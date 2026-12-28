// Sunseal · Nimmertag: Auftritt, zweite Gestalt und großer Angriff von Adalbert (Werte in nimmergegner.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach nimmertag.js, vor nimmerstory.js).
BOA_ZEILE.adalbert=['Der dritte Stifter des Sonnenordens','Third Founder of the Sun Order'];
AU_BLEIBT.add('adalbert');ZF_BLEIBT.add('adalbert');

/* ---------- Kirchenfenster ---------- */
// Spitzbogen aus rotem Glas, Mitte unten bei (x, y). leer: in der Mitte steht nur ein Umriss, an = wie hell
function nmFenster(x,y,s,a,an=1,leer=1){
  const bogen=(b,h,c)=>{const P=[[-b,0],[-b,-h*.6]];for(let i=0;i<=8;i++){const w=i/8;P.push([-b+b*w,-h*.6-Math.sin(w*1.57)*h*.4])}for(let i=1;i<=8;i++){const w=i/8;P.push([b*w,-h*.6-Math.cos(w*1.57)*h*.4])}P.push([b,0]);ulVieleck(P,c)};
  g.save();g.globalAlpha*=a;g.translate(x,y);g.scale(s,s);bogen(27,104,'#0c0610');bogen(25,100,'#8a7a94');bogen(22,95,'#12060e');
  g.save();g.globalAlpha*=an;bogen(21,92,'#8a1428');
  for(let i=0;i<12;i++){const w=i/12*6.283+.26;ulVieleck([[0,-52],[Math.cos(w)*60,-52+Math.sin(w)*60],[Math.cos(w+.26)*60,-52+Math.sin(w+.26)*60]].map(([p,q])=>[Math.max(-20,Math.min(20,p)),Math.max(-78,Math.min(-1,q))]),i%3?'#c02038':'#e86a4a')}
  ulKreis(0,-52,17,'#f0c860',1);ulKreis(0,-52,14,'#ffe8a8',1);g.restore();
  // Der Heilige in der Mitte: ein Loch in Menschenform
  if(leer){ulKreis(0,-50,6,'#07030a',1);ulVieleck([[-5,-45],[5,-45],[11,-34],[12,-2],[-12,-2],[-11,-34]],'#07030a')}
  g.strokeStyle='#1a0c14';g.lineWidth=1.4;for(const u of[-11,11]){g.beginPath();g.moveTo(u,0);g.lineTo(u,-80);g.stroke()}for(const v of[-22,-66]){g.beginPath();g.moveTo(-21,v);g.lineTo(21,v);g.stroke()}g.restore()}

BA_BILD.adalbert={
  // Ein Kirchenfenster geht auf, in dem niemand mehr steht. Es zerspringt, und die Scherben fliegen
  async 'Das leere Fenster'(e,z){
    ulBuehne(4000,['#0a0410','#2a0614','#5a0c20'],['#1a0a12','#060208'],(k,a)=>{
      const q=EASE.o(ulK(k,.06,.3)),br=ulK(k,.6,.64);g.globalAlpha=a;
      for(const[x,s,v]of[[34,.62,.1],[206,.62,.14]])nmFenster(x,106,s*(.8+.2*EASE.o(ulK(k,v,v+.2))),ulK(k,v,v+.15)*(1-br*.7),.5);
      if(br<1)nmFenster(120,118-(1-q)*30,1.06,q*(1-br),.35+.65*ulK(k,.3,.58))});
    boaTon('glocke',.6);await baLaden(e,'#ff4a5a',1100);baGrollen();
    // rotes Licht fällt durch das Fenster, der Umriss wirft einen Schatten auf die Gruppe
    ulBild(1300,k=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=ulA(k,.3,.3)*.34;ulVieleck([[98,30],[142,30],[z.mx+54,z.my+16],[z.mx-60,z.my+16]],'#ff4a5a');g.restore();g.save();g.globalAlpha=ulA(k,.35,.3)*.5;ulVieleck([[115,60],[125,60],[z.mx+16,z.my+14],[z.mx-20,z.my+14]],'#07030a');g.restore()});
    await sleep(1150);e.pose='strike';ulBlitz(200,'#ffd0d0',.5);
    const S_=tkRnd(44,i=>[rnd(-22,22),rnd(-90,-4),rnd(0,.3),rnd(2.5,6.5),rnd(-9,9),rnd(-46,46),rnd(-30,14),i]);
    ulBild(900,k=>{for(const[x,y,t,n,d,tx,ty,i]of S_){const q=EASE.i(ulK(k,t,t+.6));if(q>=1)continue;const X=120+x+(z.mx+tx-120-x)*q,Y=118+y+(z.my+ty-118-y)*q;g.save();g.translate(X,Y);g.rotate(d*q);ulVieleck([[-n,-n*.4],[n*.2,-n],[n,n*.3],[-n*.2,n*.6]],['#c02038','#e86a4a','#f0c860','#ff9a90'][i%4]);ulVieleck([[-n*.6,-n*.3],[n*.1,-n*.8],[0,0]],'#ffe8e0');g.restore()}});
    await sleep(620);baEin(z,z.mx,z.my,'#ff4a5a',['#ffd0d0','#c02038','#2a0610'],18,'#ffb0b0');shake(9,420);vpTropfen(z.mx,z.my-14,22,1.2);
    await sleep(950);e.pose=null;await baHeim(e,220)}};

/* ---------- Auftritt: Fledermäuse, dann geht hinter ihm das Fenster an ---------- */
BOA_SZENE.adalbert=async(e,z)=>{
  boaHimmel(z,4300,'#1a040c',.9);z.bild(4100,(k,a)=>{g.globalAlpha=a;nmFenster(z.x,z.y-6,1,ulK(k,0,.14),EASE.o(ulK(k,.34,.5)))},1);
  boaTon('wind',.7);for(const[x,y]of[[-30,20],[260,10],[90,-30]])vpSchwarm([x,y],[z.x,z.my],16,1300,{breit:34});
  await z.w(1000);await z.schemen(900,'#1a040c');boaTon('glocke',.9);z.wucht(9,['#2a0610','#8a1428','#ff4a5a']);z.name();await z.pose('cast',560)};

/* ---------- Zweite Gestalt: alte, zerrissene Schwingen ---------- */
ZG_MENSCH.adalbert={hinten(M,z){M.ruck(z.X,z.Y);const k=z.q?2:-1,H_=gbRamp('#6a1024','#1e040c','#c03a4a'),K_=gbRamp('#3a1420','#0e0408','#7a3a48');
    for(const d of[-1,1]){const p=(x,y)=>[41+d*x,y];
      M.v([p(4,40),p(17,18-k),p(37,15-k*2),p(33,26-k),p(39,34-k),p(30,37),p(34,49),p(24,45),p(23,57),p(15,48),p(6,54)],H_);
      for(const[a,b]of[[36,16-k*2],[38,34-k],[33,48],[23,56]])M.kette([[...p(17,19-k),1.5],[...p((17+a)/2,(19+b)/2-2),1],[...p(a,b),.5]],K_);
      M.kette([[...p(4,40),2.4],[...p(10,28),2],[...p(17,18-k),1.6]],K_);M.kette([[...p(17,18-k),1.4],[...p(18,12-k),.4]],'#e8e0d8',null,0)}},
  vorn(M,z){zgSchramme(M,z);M.ruck(z.X,z.Y);for(const x of[39,43])M.kette([[x,38,.7],[x,40.6,.3]],'#ffffff',null,0);M.ruck();zgFunken(M,[[16,60,.8],[66,58,.8],[24,22,.8],[58,20,.8]],ZG_F.blut,z.q)}};
ZG.adalbert={mensch:1,lk:{...LK.adalbert,cape:null},c:ZG_F.blut};
wrEN({'Stifterklinge':'Founder’s Blade'});
