// Sunseal · Das Pfandhaus: Auftritt, zweite Gestalt und große Angriffe des Gläubigers (Werte und Bild in hexengegner.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach pfandhaus.js, vor hexenstory.js).
BOA_ZEILE.hzglaeubiger=['Alles, was nie abgeholt wurde','Everything That Was Never Collected'];I18N_D[BOA_ZEILE.hzglaeubiger[0]]=BOA_ZEILE.hzglaeubiger[1];
ZF_ART.hzglaeubiger='schlamm';ZF_ART.hznamenlos='rauch';GG_BREIT.add('hznamenlos');
const HZ_PLATZ={s:1,x:74,y:110,hoch:40,breit:40};
/* Wer hier etwas versetzt hat, den kennt der Gläubiger schon: Jedes offene Pfand macht ihn stärker (HZ_JE).
   Und mit jeder Runde kommen Zinsen dazu (HZ_ZINS), höchstens HZ_MAX Mal. */
const HZ_JE=.07,HZ_ZINS=.03,HZ_MAX=8;
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(id==='hzglaeubiger'){Object.assign(e,HZ_PLATZ);const k=1+hzOffen().length*HZ_JE;for(const w of['atk','mag'])e.st[w]=Math.round(e.st[w]*k)}return e}}
{const alt=mittig;mittig=function(e){if(e.id==='hzglaeubiger'){e.x=HZ_PLATZ.x;e.y=HZ_PLATZ.y}else alt(e)}}
{const alt=roundEnd;roundEnd=async function(){const r=await alt();if(!r&&B)for(const e of aliveEn())if(e.id==='hzglaeubiger'&&(e.zins||0)<HZ_MAX){
  const a=1+(e.zins||0)*HZ_ZINS;e.zins=(e.zins||0)+1;const b=1+e.zins*HZ_ZINS;e.st.atk=e.st.atk/a*b;e.st.mag=e.st.mag/a*b;
  const[x,y]=eC(e);fx(x,y-44,'Zinsen ↑','#8affb0',0);if(e.zins===1){await bmsg('Der Gläubiger schreibt etwas auf. Mit jeder Runde schuldet ihr ihm mehr.',1300);quiet()}else await sleep(260)}return r}}
Object.assign(I18N_D,{'Zinsen ↑':'Interest ↑','Der Gläubiger schreibt etwas auf. Mit jeder Runde schuldet ihr ihm mehr.':'The Creditor writes something down. You owe it more with every round.'});

/* ---------- Bausteine ---------- */
// Ein Glas in der Luft, Mitte (x, y), Farbe aus HZ_GLAS, voll 0..1
function hzbGlas(x,y,s,f,a,w=0,voll=.7){const C=HZ_GLAS[f];g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(w);g.scale(s,s);ulVieleck([[-5,-6],[5,-6],[6,8],[-6,8]],'#0c1418');ulVieleck([[-4,-5],[4,-5],[5,7],[-5,7]],'#5a7a78');const h=12*voll;ulVieleck([[-4.6,7-h],[4.6,7-h],[5,7],[-5,7]],C[1]);g.fillStyle=C[2];g.fillRect(-4,7-h,8,1);g.fillStyle='#e8fff8';g.fillRect(-3.6,-4,1,9);g.fillStyle='#0c1418';g.fillRect(-5,-9,10,4);g.fillStyle='#a07848';g.fillRect(-4,-8,8,2);g.restore()}
// Zettel aus dem Schuldbuch
function hzbZettel(x,y,w,a,s=1){g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(w);g.scale(s,s);g.fillStyle='#ecdcb4';g.fillRect(-4,-5,8,10);g.fillStyle='#5a4838';for(let i=0;i<3;i++)g.fillRect(-2.6,-3+i*2.6,5-i,1);g.restore()}

BA_BILD.hzglaeubiger={
  // Das Regal wächst bis in den Himmel, jedes Glas redet. Dann fallen sie alle
  async 'Alles ist fällig'(e,z){
    const G=tkRnd(40,i=>[(i%10)*34-6+rnd(-3,3),8+(i/10|0)*26,i%5,rnd(0,6),rnd(0,.3)]);
    ulBuehne(4500,['#040c10','#0c2426','#1c4a44'],['#14302e','#050c0e'],(k,a)=>{const f=ulK(k,.62,.9);
      for(let j=0;j<4;j++){g.globalAlpha=a*(1-f);g.fillStyle='#3a2a1e';g.fillRect(-96,17+j*26,W+192,3);g.fillStyle='#7a5a3c';g.fillRect(-96,17+j*26,W+192,1)}
      for(const[x,y,c,p,d]of G){const an=Math.max(0,Math.sin(now/130+p)),q=EASE.i(ulK(f,d,d+.6)),Y=y+q*(UL_BODEN-y+20);if(q>=1)continue;tkSchein(x,Y,13,HZ_GLAS[c][1],a*an*.5);hzbGlas(x,Y,1,c,a,q*4+Math.sin(now/90+p)*.05*(k>.3?1:0),.7)}
      // aus jedem Glas ein Mund
      if(k>.25&&k<.66)for(const[x,y,c,p]of G){const m=Math.abs(Math.sin(now/110+p))*2.6;g.globalAlpha=a*.85;g.fillStyle='#08100f';g.beginPath();g.ellipse(x,y+3,2.6,m*.6+.3,0,0,7);g.fill()}});
    boaTon('glocke',.5);await baLaden(e,'#8affb0',1200,'cast');for(let i=0;i<4;i++){shake(2+i,260);boaTon('wind',.4+i*.15);await sleep(330)}
    e.pose='strike';ulBlitz(220,'#d8ffe8',.5);
    z.ziele.forEach((m,i)=>{const[x,y]=pC(m);for(let j=0;j<4;j++)tkBild(620,k=>{const q=EASE.i(k),X=x+(j-1.5)*13*(1-q*.6),Y=y-150*(1-q);hzbGlas(X,Y,1.1,(i+j)%5,1,q*5+j)},{warten:i*70+j*60})});
    await sleep(640);baEin(z,z.mx,z.my,'#8affb0',['#d8fff0','#5ac88a','#a070d8','#d8a040'],20,'#d8ffe8');z.ziele.forEach((m,i)=>{const[x,y]=pF(m);tkSpaeter(i*60,()=>tkSplitter(x,y-14,18,['#e8fff8','#5ac88a','#a070d8','#d85a70','#d8a040'],1.2))});baGrollen();
    await sleep(1150);e.pose=null;await baHeim(e,220)},
  // Eine lange Liste rollt sich aus, der Finger fährt bis zum letzten Namen
  async 'Der letzte Posten'(e,z){const t=z.t,[x,y]=pC(t);
    tkBild(3000,k=>{const a=ulA(k,.1,.12);g.globalAlpha=a*.82;ulVoll('#0c0410');const l=EASE.o(ulK(k,.05,.4))*150,X=x-46;g.globalAlpha=a;ulVieleck([[X-24,-20],[X+24,-20],[X+22,l-20],[X-22,l-20]],'#1a0c18');ulVieleck([[X-22,-20],[X+22,-20],[X+20,l-22],[X-20,l-22]],'#ecdcb4');
      g.fillStyle='#5a4838';for(let i=0;i<13;i++){const Y=-12+i*11;if(Y>l-28)break;g.globalAlpha=a*.8;g.fillRect(X-16,Y,20+lsRnd(i,1,1021)*8,2);g.fillRect(X+14,Y,4,2);if(ulK(k,.35,.62)*13>i){g.globalAlpha=a;g.fillStyle='#c02878';g.fillRect(X-18,Y+.5,38,1);g.fillStyle='#5a4838'}}
      const f=ulK(k,.35,.62),Y=-12+f*132;if(k>.3&&k<.74){g.globalAlpha=a;ulVieleck([[X-60,Y+14],[X-20,Y+1],[X-16,Y+2],[X-20,Y+5],[X-58,Y+24]],'#1a2a2c');ulVieleck([[X-58,Y+15],[X-21,Y+2],[X-18,Y+2.6],[X-22,Y+4],[X-56,Y+21]],'#a8c0b4')}
      if(k>.6){const q=EASE.o(ulK(k,.6,.72));tkSchein(x,y,34*q,'#ff9ad0',a*.6)}});
    e.cast=1;for(let i=0;i<5;i++){boaTon('schlag',.25+i*.06);await sleep(300)}await sleep(280);
    for(let i=0;i<3;i++)tkSpaeter(i*70,()=>tkKralle(x,y,1.5,'#ff9ad0',i%2?-1:1,460));await sleep(170);baEin(z,z.tx,z.ty,'#ff9ad0',['#ffd0ec','#c02878','#3a0c2c','#ecdcb4'],20,'#ffd0ec');
    ulBild(1100,k=>{for(let i=0;i<9;i++){const q=ulK(k,i*.05,.55+i*.05);if(q<=0||q>=1)continue;hzbZettel(x-q*(x-80)+Math.sin(q*6+i)*14,y-Math.sin(q*3.14)*40+i*3-10,q*7+i,1-q*.4)}});await sleep(1150)}};

/* ---------- Auftritt: Erst reden nur die Stimmen, dann steht das Wasser auf ---------- */
BOA_SZENE.hzglaeubiger=async(e,z)=>{
  boaHimmel(z,5200,'#04100f',.95);z.bild(3000,(k,a)=>{for(let i=0;i<13;i++){const q=ulK(k,i*.05,i*.05+.1);if(q<=0)continue;const x=z.re-88+(i*37%150),y=z.ob+18+(i*23%70)+Math.sin(now/300+i)*3;tkSchein(x,y,15,HZ_GLAS[i%5][1],a*q*.55);hzbGlas(x,y,.9,i%5,a*q)}});
  for(let i=0;i<4;i++){boaTon('glocke',.2+i*.08);await z.w(330)}boaTon('wind',.8);
  z.bild(2600,(k,a)=>{for(let i=0;i<6;i++){const q=(k*2.2+i/6)%1;g.globalAlpha=a*(1-q)*.8;g.strokeStyle='#6ab8a0';g.lineWidth=1.4;g.beginPath();g.ellipse(z.x,z.y,6+q*78,2+q*15,0,0,7);g.stroke()}},1);await z.w(420);
  await z.schemen(900,'#081816');z.wucht(14,['#3a5c50','#8affb0','#5a4230','#ecdcb4']);boaTon('bruell');z.bild(1700,(k,a)=>{for(let i=0;i<16;i++){const w=i*2.4+k*3,r=20+k*90;hzbZettel(z.x+Math.cos(w)*r,z.y-34+Math.sin(w)*r*.5-k*20,w*2,a)}});z.name();await z.pose('cast',620)};

/* ---------- Zweite Gestalt: Das Glas ist gesprungen, im Wasser stehen noch mehr Hände ---------- */
ZG.hzglaeubiger={c:['#5a1c4a','#ff8ad0','#ffe8f8']};ZG_LAGE.hzglaeubiger=[6,-5,3,-3,2,1];
ZG_BILD.hzglaeubiger={ton:c=>zgHell(c)>.86||zgWarm(c)>60?c:zgTon('#0c0414','#4a2848','#e0a0d0',.42)(c),
  hinten(M,z){const h=gbRamp('#6a5a78','#140a1c','#f0c8e8');M.ruck(z.X*.3,0);for(const[x,l,b,n]of[[-34,30,-8,0],[-22,54,6,1],[92,50,-5,2],[104,28,8,3],[-10,72,-4,1],[84,74,5,0]]){const k=(z.q?2:-2)*(n%2?1:-1),X=x+b+k,Y=60-l;M.kette([[x,60,3.6],[x+b*.3,60-l*.5,3],[X,Y,2.2]],h);M.k(X,Y-2,3,3,h);for(let i=0;i<4;i++){const u=-2.4+i*.52;M.g(X+Math.cos(u)*2,Y-2+Math.sin(u)*2,X+Math.cos(u)*8,Y-2+Math.sin(u)*9,1.1,.5,h)}M.k(x,60,7,1.6,'#2a1030',null,0)}},
  vorn(M,z){M.ruck(z.X,z.Y);const P=['#5a1c4a','#ff8ad0','#ffffff'];zgRiss(M,[[30,-62],[34,-54],[30,-48],[37,-42],[34,-34]],P,2);zgRiss(M,[[54,-46],[48,-42],[50,-34]],P,2);M.ruck();zgFunken(M,[[-16,20],[88,2],[2,-46],[72,-58],[60,58]],P,z.q)}};
