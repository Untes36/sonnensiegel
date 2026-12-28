// Sunseal · Das Pfandhaus der Hexen im Irrmoor: Haus auf Stelzen, Laden und Keller, Einrichtung, Licht, Musik
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach nimmerstory.js, vor hexenstory.js und start.js). Leute: hexengegner.js, Geschichte: hexenstory.js
/* Das Haus steht ganz hinten im Moor in einem Tümpel, sobald Bertold besiegt ist (ab Kapitel 2).
   Oben ist der Laden, unten der überflutete Keller mit den Pfändern, die nie jemand abgeholt hat (ab Kapitel 5). */
const HZ_KARTEN=new Set(['pfandhaus','pfandkeller']),HZ_TUER=[4,8];
const hzHier=(m=S&&S.map)=>HZ_KARTEN.has(m);
const hzDa=()=>!!(waNormal()&&S.flags.bertold&&S.chap>=2&&!S.flags.endA&&!(S.flags.endB&&!S.flags.route));
// 1 verbrannt, 2 zurückgegeben, 3 behalten
const hzBuch=()=>S.flags.hzBuch||0;

/* ---------- Karten ---------- */
// Ŵ Regalwand voller Gläser, ŵ Dielen, Ẁ Kellerwand, ẁ knöcheltiefes Wasser, Ẃ tiefes Wasser, ẃ Bretterweg
MAPS.pfandhaus={name:'Das Pfandhaus',bg:'pfandkeller',lv:10,rows:[
  'ŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴ',
  'ŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴ',
  'ŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴ',
  'ŴŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŴ',
  'ŴŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŴ',
  'ŴŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŴ',
  'ŴŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŴ',
  'ŴŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŴ',
  'ŴŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŴ',
  'ŴŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŵŴ',
  'ŴŴŴŴŴŴŴŴŴŵŵŴŴŴŴŴŴŴŴŴ',
  'ŴŴŴŴŴŴŴŴŴŵŵŴŴŴŴŴŴŴŴŴ'],
  exits:[{x:9,y:11,to:'moor',tx:4,ty:9},{x:10,y:11,to:'moor',tx:4,ty:9}]};
MAPS.pfandkeller={name:'Keller der vergessenen Pfänder',bg:'pfandkeller',lv:18,rows:[
  'ẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀ',
  'ẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀ',
  'ẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀẀ',
  'ẀẂẂẁẁẁẁẁẁẁẁẁẁẁẁẂẂẀ',
  'ẀẂẂẁẁẁẁẁẁẁẁẁẁẁẁẂẂẀ',
  'ẀẂẂẂẁẁẁẁẁẁẁẁẁẁẂẂẂẀ',
  'ẀẂẂẂẂẂẂẂẃẃẂẂẂẂẂẂẂẀ',
  'ẀẁẁẁẁẂẂẂẃẃẂẂẂẁẁẁẁẀ',
  'ẀẁẁẁẁẃẃẃẃẃẃẃẃẁẁẁẁẀ',
  'ẀẁẁẁẁẂẂẂẃẃẂẂẂẁẁẁẁẀ',
  'ẀẂẂẂẂẂẂẂẃẃẂẂẂẂẂẂẂẀ',
  'ẀẂẂẂẂẂẂẂẃẃẂẂẂẂẂẂẂẀ',
  'ẀẀẀẀẀẀẀẀẃẃẀẀẀẀẀẀẀẀ'],
  exits:[{x:8,y:12,to:'pfandhaus',tx:17,ty:5},{x:9,y:12,to:'pfandhaus',tx:17,ty:5}]};
// Haustür und Kellertreppe sind Dinge zum Ansprechen; diese Ausgänge zeigen nur dem Zielpfeil den Weg
MAPS.moor.exits.push({x:HZ_TUER[0],y:HZ_TUER[1],to:'pfandhaus',tx:9,ty:9,deny:async()=>true});
MAPS.pfandhaus.exits.push({x:17,y:4,to:'pfandkeller',tx:8,ty:11,deny:async()=>true});
for(const k of HZ_KARTEN){ORT_IMMER.add(k);KG_KARTE[k]='pfandkeller'}
WELT_ZU.pfandhaus='moor';WELT_ZU.pfandkeller='moor';
NO_TRAVEL.pfandkeller='Aus dem Keller führt nur die Treppe hinauf.';

/* ---------- Böden und Wände ---------- */
for(const c of'ŴẀẂ')SOLID.add(c);
const HZ_GLAS=[['#2c6a4c','#5ac88a','#c8ffdc'],['#2a5a72','#58b0d0','#d0f4ff'],['#6a4a1c','#d8a040','#fff0b0'],['#4c2c6a','#a070d8','#ecd8ff'],['#6a2434','#d85a70','#ffd0d4']];
{
  const R=k=>k.map(lsC),G=HZ_GLAS.map(R);
  // Regale bis unter die Decke, drei Bretter hoch. Die Gläser stehen ein wenig schief, wie alles in diesem Haus
  const brett=lsC('#8a6440'),brettd=lsC('#4a3020'),rueck=R(['#241a1e','#2a1e22']),deckel=lsC('#a88a5a'),leer=R(['#3a4648','#5a6a6c']);
  lsArt('hzregal',9,(x,y)=>lsHell(lsC('#17110f'),.9+.2*lsRausch(x,y,8,971)),{hoch:32,ruhig:1,lippe:'#6a4a30',
    wand:(x,y,t,h)=>{if(t<2)return t?brettd:brett;const s=Math.floor((t-2)/10),u=(t-2)%10;if(u>=8||t>=h-1)return u===8?brett:brettd;if(x%48<2)return x%48?brettd:brett;
      const X=x+s*3,i=X>>3,f=X&7,r=lsRnd(i,s,972),o=lsRnd(i,s,973)>.55?1:0,v=u-o;if(r<.1||f<1||f>6||v<0)return rueck[(x>>2)&1];
      if(v===0)return f>1&&f<6?deckel:rueck[0];const c=r>.86?null:G[lsRnd(i,s,974)*5|0];if(f===1)return c?c[2]:leer[1];if(!c)return leer[0];return v<2+(lsRnd(i,s,975)*2|0)?leer[0]:f>4?c[0]:lsHell(c[1],.72)}});
  const d=R(['#5a4230','#634936','#523b2b']),df=lsC('#33241a'),dl=lsC('#7a5c42'),fl=lsC('#3c5a44');
  lsArt('hzdiele',1,(x,y)=>{const j=Math.floor(y/7),v=y-j*7,q=x+j*23,i=Math.floor(q/41);if(v===6||q-i*41===40)return df;if(v===0)return dl;return lsRausch(x,y,10,976)>.88?fl:lsHell(d[lsRnd(i,j,977)*3|0],.93+.14*lsRausch(x,y*3,7,978))},{ruhig:1});
  const kw=R(['#2e3a38','#36443f','#283230']),kf=lsC('#141c1c'),mo=lsC('#4a6a44');
  lsArt('hzkellerw',9,(x,y)=>lsHell(lsC('#0c1212'),.9+.2*lsRausch(x,y,8,981)),{hoch:26,ruhig:1,lippe:'#5a6a5e',
    wand:(x,y,t,h)=>{const j=t>>2,q=x+(j&1)*7,i=Math.floor(q/14);if(lsRausch(x,t*2,9,982)>.8)return mo;return t%4===3||q-i*14===13?kf:lsHell(kw[lsRnd(i,j+(y>>4)*5,983)*3|0],1.12-.55*t/h)}});
  const w=lsTon(['#24443f','#2a4c46','#30564e'],20,984),wl=lsC('#5a8a78');
  lsArt('hzflach',1,(x,y)=>lsRausch(x,y*3,9,985)>.83?wl:w(x,y),{ruhig:1});
  const t=lsTon(['#0a1a1c','#0d2022','#102628'],24,986),tl=lsC('#1c3c3c');
  lsArt('hztief',1,(x,y)=>lsRausch(x,y*4,12,987)>.86?tl:t(x,y),{ruhig:1});
  const b=R(['#6a5238','#745a3e','#5e4832']),bf=lsC('#1c1a16'),bl=lsC('#947452');
  lsArt('hzsteg',2,(x,y)=>{const v=y%6;if(v===5)return bf;if(v===0)return bl;return lsHell(b[lsRnd(x>>4,Math.floor(y/6),988)*3|0],.92+.16*lsRausch(x*3,y,6,989))},{ruhig:1});
  Object.assign(LS_BODEN,{'Ŵ':'hzregal','ŵ':'hzdiele','Ẁ':'hzkellerw','ẁ':'hzflach','Ẃ':'hztief','ẃ':'hzsteg'});
}
{const alt=paint,F={'Ŵ':'#241a1e','ŵ':'#5a4230','Ẁ':'#2e3a38','ẁ':'#2a4c46','Ẃ':'#0d2022','ẃ':'#6a5238'};paint=function(t,ch,v){if(!F[ch])return alt(t,ch,v);t.fillStyle=F[ch];t.fillRect(0,0,16,16)}}

/* ---------- Das Haus von außen ---------- */
// Ein Glas mit Deckel: Fuß bei (x, y), Farbe f aus HZ_GLAS
function hzGlasMalen(R,x,y,b,h,f=0,voll=.7){const C=HZ_GLAS[f];R(x-1,y-h-1,b+2,h+2,'#120c14');R(x,y-h,b,h,'#4a5a5c');const v=Math.round(h*voll);R(x,y-v,b,v,C[0]);R(x+1,y-v,b-2,v-1,C[1]);R(x+1,y-v,Math.max(1,b-4),1,C[2]);R(x,y-h,1,h,'#d0e8e4');R(x-1,y-h-3,b+2,3,'#120c14');R(x,y-h-2,b,1,'#c8a468')}
osDing('hzhaus',[46,74,116,96],(R,v,Z)=>{const K='#120c10',P=['#2e2620','#4a3c2e','#665440','#8a7456'],D=['#1a2420','#2a3a32','#3c5244','#5a7458'],sch=y=>Math.round(-y*.1);
  // Stelzen im Wasser
  for(const[x,h]of[[-32,14],[-14,17],[24,17],[42,13]]){R(x-3,h-2,10,3,'#1a3634');R(x-1,2,6,h-2,K);R(x,2,4,h-3,P[1]);R(x,2,1,h-3,P[3]);Z.linie(x+2,4,x+(x<0?12:-8),h-4,2,P[0])}
  R(-39,0,92,6,K);R(-38,1,90,4,P[2]);R(-38,1,90,1,P[3]);for(let x=-36;x<52;x+=7)R(x,2,1,3,P[0]);
  // schiefe Bretterwand
  for(let y=-30;y<1;y++){const s=sch(y);R(-31+s,y,76,1,K);for(let i=0;i<74;i++){const q=(i+s*2)%8,n=i>>3;R(-30+s+i,y,1,1,q===7?P[0]:lsRnd(n,y>>3,991)>.86?P[0]:P[lsRnd(n,3,992)>.5?1:2])}R(-30+s,y,1,1,P[3])}
  // Dach: zwei Giebel, der größere kippt nach rechts
  const dach=(m,y0,b,h,k)=>{for(let j=0;j<h;j++){const w=(j/h)**.86*b/2+1,x=m+(h-j)*k;R(x-w-1,y0-h+j,w*2+2,1,K);for(let i=-Math.floor(w);i<w;i++){const r=j>>2,q=(i+(r&1)*3+90)%6;R(x+i,y0-h+j,1,1,j%4===3||q===5?D[0]:D[1+(lsRnd((i+90)/6|0,r,m+993)*2|0)+(i<-w*.35?1:0)])}}R(m-b/2-3,y0-1,b+6,3,K);R(m-b/2-2,y0,b+4,1,D[3])};
  dach(-12,-26,48,26,.12);dach(22,-28,58,38,.24);
  // Schornstein, Mond am First, Moos
  R(38,-66,10,20,K);for(let j=0;j<18;j++)R(39,-65+j,8,1,j%4===3?'#2a2a2c':'#5a5a58');R(37,-68,12,3,K);R(38,-67,10,1,'#8a8a84');for(const[x,y]of[[-20,-32],[2,-34],[30,-40],[10,-46]]){R(x,y,6,2,'#6a8a4c');R(x+1,y-1,3,1,'#94b46a')}
  // Fenster, dahinter Gläser
  for(const[x,y,f]of[[-22,-20,0],[30,-21,3]]){R(x-2,y-2,17,15,K);R(x-1,y-1,15,13,P[3]);R(x,y,13,11,'#1c2a22');for(let i=0;i<3;i++)hzGlasMalen(R,x+1+i*4,y+11,3,6,(f+i)%5,.8);R(x+6,y,1,11,P[2])}
  R(16,-46,10,10,K);R(17,-45,8,8,'#c8ffb0');R(17,-41,8,1,K);R(21,-45,1,8,K);
  // Tür mit Vordach
  R(0,-23,17,24,K);R(1,-22,15,22,'#5a2c3a');R(1,-22,4,22,'#7a4250');for(const x of[5,10])R(x,-22,1,22,'#3a1a26');R(12,-11,2,3,'#e0b050');R(3,-19,11,6,K);R(4,-18,9,4,'#e8ffc8');R(-3,-26,23,3,K);R(-2,-26,21,1,D[3]);
  // Pfandzeichen: drei Glaskugeln an einem Eisenarm
  R(-12,-27,12,2,K);R(-11,-27,10,1,'#8a8a92');for(const[x,y,c]of[[-11,-21,1],[-5,-21,1],[-8,-16,0]]){R(x+1,-26,1,y+24,'#8a8a92');Z.kugel(x+1,y,2.6,2.6,HZ_GLAS[c])}
  // Treppe zum Ufer
  for(let i=0;i<5;i++){R(0-i*.6,3+i*3,16+i*1.2,4,K);R(1-i*.6,3+i*3,14+i*1.2,2,P[3]);R(1-i*.6,5+i*3,14+i*1.2,1,P[0])}
  for(const x of[-3,18]){R(x,-6,2,20,K);R(x,-6,1,20,P[3])}},
  {roh:1,licht:[64,'160,255,170',8,-10,.75],leben:(R,x,y)=>{const f=.5+.5*Math.sin(now/420);for(const[a,b]of[[-16,-14],[36,-15],[8,-15]]){g.globalAlpha=.16+.1*f;g.fillStyle='#b0ffb8';g.beginPath();g.arc(x+a,y+b,9,0,7);g.fill()}g.globalAlpha=1;
    for(let i=0;i<4;i++){const k=(now/3600+i/4)%1;g.globalAlpha=.42*(1-k);R(x+41+Math.sin(k*7+i)*4+k*8,y-70-k*26,2+k*4,2+k*3,'#8ac890')}g.globalAlpha=1}});

/* ---------- Dinge im Laden ---------- */
// Die Theke ist neun Felder breit: Schuldbuch, Waage, Kerzen und ein paar Gläser
osDing('hztheke',[3,20,150,38],(R,v,Z)=>{const K='#120c10';R(-1,-3,146,18,K);R(0,2,144,12,'#4a3226');for(let i=0;i<9;i++){R(i*16+2,4,12,9,'#33211a');R(i*16+3,5,10,7,'#5e4030');R(i*16+3,5,10,1,'#8a6448')}R(-1,-2,146,4,'#8a6040');R(-1,-2,146,1,'#d0a070');R(-1,2,146,1,'#33211a');
  // das Schuldbuch, dick wie ein Brot, an der Kette
  if(!v){R(26,-9,24,8,K);R(27,-8,11,6,'#e8dcb8');R(38,-8,11,6,'#d8c8a0');R(27,-2,22,1,'#6a1c2a');for(let i=0;i<2;i++){R(29,-6+i*2,7,1,'#5a4a3a');R(40,-6+i*2,7,1,'#5a4a3a')}R(37,-9,2,8,'#6a1c2a');Z.linie(50,-3,58,6,1,'#9a9aa8')}
  // Griets Waage
  R(105,-17,2,15,K);R(105,-17,1,15,'#e0b050');R(102,-3,8,2,'#c8963c');Z.linie(96,-14,116,-17,1,'#e0b050');for(const[x,y]of[[97,-14],[115,-17]]){R(x-3,y+7,7,2,'#e0b050');R(x-3,y+1,1,6,'#8a6a30');R(x+3,y+1,1,6,'#8a6a30')}
  for(const[x,h,f]of[[6,9,0],[14,7,2],[122,7,1],[131,9,4]])hzGlasMalen(R,x,-2,6,h,f);
  for(const x of[64,72,78]){R(x,-7-(x%3)*2,3,6+(x%3)*2,'#dce8c8');R(x,-7-(x%3)*2,1,6+(x%3)*2,'#ffffff')}},
  {licht:[70,'170,255,180',72,-8,.8],leben:(R,x,y)=>{for(const a of[64,72,78]){const h=-7-(a%3)*2,f=Math.sin(now/110+a);R(x+a+1,y+h-4-(f>0?1:0),1,4,'#8aff9a');R(x+a+1,y+h-2,1,2,'#f0ffe8')}hsSchein(x+73,y-12,15,'#7aff9a',.13+.03*Math.sin(now/300))}});
osDing('hzkerze',[4,16,24,32],(R)=>{R(4,10,8,4,'#5a5a62');R(4,10,8,1,'#a0a0a8');R(7,-4,2,14,'#5a5a62');for(const[x,h]of[[2,6],[7,9],[12,5]]){R(x-1,-4,5,1,'#8a8a92');R(x,-4-h,3,h,'#dce8c8');R(x,-4-h,1,h,'#ffffff')}},
  {fuss:[8,14,6],licht:[52,'160,255,170',8,-8,.7],leben:(R,x,y,e)=>{for(const[a,h]of[[2,6],[7,9],[12,5]]){const f=Math.sin(now/120+a+e.x);R(x+a+1,y-8-h-(f>0?1:0),1,4,'#8aff9a');R(x+a+1,y-6-h,1,2,'#f0ffe8')}hsSchein(x+8,y-12,12,'#7aff9a',.12)},t:['Die Flammen sind grün und kalt. Sie rußen nicht. Sie hören zu.','The flames are green and cold. They leave no soot. They are listening.']});
osDing('hzglaeser',[2,20,22,38],(R,v)=>{R(-1,2,18,13,'#120c10');R(0,3,16,11,'#5e4030');R(0,3,16,2,'#a07850');R(2,7,12,1,'#33211a');hzGlasMalen(R,1,2,6,9,v%5);hzGlasMalen(R,9,2,6,12,(v+2)%5);hzGlasMalen(R,5,3,5,6,(v+4)%5,.5)},{fuss:[8,14,9],licht:[30,'180,240,210',8,-4,.4]});
osDing('hzspiegel',[4,30,26,46],(R,v)=>{R(-1,-27,18,38,'#120c10');for(let j=0;j<34;j++){const e=j<6?6-j:0;R(e*.8,-26+j,16-e*1.6,1,'#a07840');R(2+e*.7,-25+j*.97,12-e*1.4,1,v?'#5a7478':'#b0d0d4')}for(let i=0;i<12;i++)R(4+i*.7,-10-i,1,1,'#ffffff');R(1,9,3,6,'#5a4020');R(12,9,3,6,'#5a4020')},{fuss:[8,14,8]});
osDing('hzhocker',[2,6,20,24],(R)=>{R(2,1,12,4,'#120c10');R(3,2,10,2,'#b08858');for(const x of[3,11]){R(x,5,2,9,'#6a4a30')}R(4,9,8,1,'#6a4a30')},{fuss:[8,14,7],t:['Ein hoher Hocker. Die Beine sind abgewetzt, wo jemand mit den Füßen dagegenschlägt.','A tall stool. The legs are worn where somebody has been kicking their feet against them.']});
osDing('hztreppe',[2,10,38,30],(R,v)=>{R(-1,-6,18,21,'#120c10');for(let i=0;i<6;i++)R(1,12-i*3,14,3,['#7a5c42','#5e4634','#443226','#30241c','#1e1814','#0e0c0c'][i]);if(!v){for(let y=-4;y<14;y+=4){R(0,y,16,2,'#9a9aa8');R(0,y+1,16,1,'#4a4a56')}for(const x of[2,8,13])R(x,-6,2,20,'#8a8a96');R(6,3,5,6,'#e0b050');R(8,5,1,2,'#3a2410')}else{R(4,9,8,1,'#8ac8a8')}},{flach:1});
// Zwei holzgeschnitzte Enten und mehr: was Jorrit abends macht
osDing('hzenten',[2,6,22,22],(R,v)=>{for(let i=0;i<=Math.min(4,v);i++){const x=(i%3)*6-1,y=5+(i/3|0)*5;R(x,y,6,4,'#120c10');R(x+1,y+1,5,2,'#c89858');R(x+4,y-2,3,3,'#a87838');R(x+7,y-1,1,1,'#e8a030');R(x+5,y-1,1,1,'#120c10')}},{t:['Kleine Enten aus Holz, eine neben der anderen.','Little wooden ducks, one next to the other.']});

/* ---------- Dinge im Keller ---------- */
osDing('hzhaufen',[6,20,40,40],(R,v,Z)=>{const K='#0c1012';if(v%4===0){// Truhen und Mäntel
    R(-3,0,20,14,K);R(-2,1,18,12,'#5a4230');R(-2,1,18,3,'#8a6848');R(6,5,3,4,'#c8963c');R(12,-10,16,24,K);for(let j=0;j<22;j++)R(13+Math.abs(11-j)*.15,-9+j,13,1,j%5?'#4a3a5a':'#3a2c48');R(13,-9,3,22,'#6a5a7c');R(4,-6,8,7,'#8a5a3a');R(4,-6,8,2,'#b88858')}
  else if(v%4===1){// Uhren und eine Wiege
    R(-2,-14,11,28,K);R(-1,-13,9,26,'#6a4a30');R(0,-12,7,7,'#e8e0c8');R(3,-11,1,4,K);R(3,-8,3,1,K);R(2,-3,3,9,'#2a1c14');R(3,2,1,3,'#e0b050');R(11,3,18,9,K);R(12,4,16,6,'#7a5a3c');R(12,4,16,1,'#b08a5c');R(14,1,12,4,'#c8c0b8');Z.linie(11,12,20,14,1,'#7a5a3c');Z.linie(20,14,29,12,1,'#7a5a3c')}
  else if(v%4===2){// Spielzeug und Stiefel
    R(0,2,12,8,K);R(1,3,9,5,'#a83a3a');R(9,-2,5,7,'#a83a3a');R(12,-1,1,1,'#ffffff');for(const x of[1,8])Z.kugel(x+1,11,2.5,2.5,['#5a4230','#c89858']);R(18,-2,5,14,K);R(19,-1,3,12,'#4a3828');R(19,9,7,3,'#4a3828');R(25,2,4,10,'#5a4634');R(25,9,6,3,'#5a4634');Z.kugel(6,-4,3.4,3.4,['#4a6a8a','#8ab0d0'])}
  else{// Instrument, Spiegel, Bücher
    Z.kugel(4,6,6,6,['#5a2c1c','#8a4a2a','#c07a4a']);Z.kugel(4,-2,4,4,['#8a4a2a','#c07a4a']);R(3,-16,2,14,'#3a2018');R(3,6,2,3,K);R(14,-8,13,18,K);R(15,-7,11,16,'#c8963c');R(16,-6,9,14,'#5a7a80');for(let i=0;i<6;i++)R(18+i,-1-i,1,1,'#e0f4f4');for(let i=0;i<3;i++)R(13+i,10+i*0,14,4,['#6a2434','#2c4a5a','#5a5a2c'][i])}
  // jedes Pfand hat einen Zettel
  R(8,-3,5,4,'#f0e4c0');R(9,-2,3,1,'#5a4a3a');R(20,6,5,4,'#f0e4c0');R(21,7,3,1,'#5a4a3a')},{fuss:[12,14,18],t:['Pfänder mit Zetteln daran. Auf den meisten hat das Wasser die Namen geholt.','Pledges with tickets tied to them. On most of them, the water has taken the names.']});
osDing('hzsockel',[2,26,20,42],(R,v)=>{R(1,1,14,14,'#0c1012');R(2,2,12,12,'#5a6a62');R(2,2,12,2,'#8a9a8c');R(2,2,3,12,'#74847a');if(v)hzGlasMalen(R,3,1,10,14,3,.75)},{fuss:[8,14,9]});
osDing('hzpult',[2,14,20,30],(R,v)=>{R(5,4,6,11,'#0c1012');R(6,4,4,10,'#6a4a30');R(-1,-5,18,10,'#0c1012');R(0,-4,8,7,'#e8dcb8');R(8,-4,8,7,'#d8c8a0');R(0,3,16,2,'#6a1c2a');for(let i=0;i<3;i++){R(1,-3+i*2,6,1,'#5a4a3a');R(10,-3+i*2,5,1,'#5a4a3a')}},{fuss:[8,14,8],licht:[36,'255,210,140',8,-4,.5]});

/* ---------- Wo steht was? ---------- */
OS_DINGE.pfandhaus=[['hzkerze',1,3],['hzkerze',18,3],['hzkerze',1,9],['hzkerze',18,9],['hzglaeser',4,3,{v:1,t:['Ein Schild: „Nicht schütteln. Es erinnert sich.“','A sign: “Do not shake. It remembers.”']}],['hzglaeser',15,3,{v:3}],['hzglaeser',7,9,{v:2}],['hzglaeser',12,9,{v:4}],['hzglaeser',18,6,{v:0}]];
I18N_D['Ein Schild: „Nicht schütteln. Es erinnert sich.“']='A sign: “Do not shake. It remembers.”';
OS_DINGE.pfandkeller=[['hzhaufen',1,7],['hzhaufen',3,9,{v:1}],['hzhaufen',13,7,{v:2}],['hzhaufen',15,9,{v:3}],['mondkerze',4,3],['mondkerze',13,3]];
// Manche Gläser leuchten auf und flüstern. Ist das Schuldbuch verbrannt, sind alle leer
OS_LEBEN.pfandhaus=(ox,oy)=>{if(hzBuch()===1)return;
  for(let i=0;i<44;i++){const q=lsRnd(i,1,1001)*39|0,s=i%3,y=20+s*10-oy,p=Math.sin(now/(900+i*37)+i*2.1);if(p<.2)continue;const x=q*8+3-s*3-ox;if(x<-8||x>W+8||y<-8||y>H)continue;const c=HZ_GLAS[i%5];g.globalAlpha=(p-.2)*.8;g.fillStyle=c[1];g.fillRect(x|0,y|0,4,4);g.fillStyle=c[2];g.fillRect(x+1|0,y+1|0,1,1);g.globalAlpha=(p-.2)*.22;g.beginPath();g.arc(x+2,y+2,7,0,7);g.fill()}
  for(let i=0;i<5;i++){const k=(now/5200+i/5)%1,x=(lsRnd(i,2+Math.floor(now/5200+i/5),1002)*300|0)+10-ox+Math.sin(k*8)*3,y=44-k*20-oy;g.globalAlpha=Math.sin(k*Math.PI)*.5;g.fillStyle='#d8ffe0';for(let j=0;j<3;j++)g.fillRect(x+j*3|0,y|0,1,1)}};
OS_LEBEN.pfandkeller=(ox,oy)=>{for(let i=0;i<14;i++){const p=3000+i*430,n=Math.floor((now+i*900)/p),k=((now+i*900)%p)/1500;if(k>1)continue;const x=16+lsRnd(i,n,1003)*250-ox,y=56+lsRnd(n,i,1004)*130-oy;g.globalAlpha=(1-k)*.5;g.strokeStyle='#8ac8b0';g.lineWidth=1;g.beginPath();g.ellipse(x,y,2+k*9,1+k*3,0,0,7);g.stroke()}
  g.globalAlpha=1;OS_TIER.tropfen(ox,oy,[[3,4],[6,7],[11,4],[14,6],[8,9]]);OS_TIER.nebel(ox,oy,4,'120,170,150',.08)};

/* ---------- Licht, Karte, Klang ---------- */
LI_ORT.pfandhaus={art:'innen',t:['#eaffea','#93a89c'],kante:['160,255,180',.65],radius:[92,'200,255,200',.34]};
LI_ORT.pfandkeller={art:'innen',t:['#c4dcd4','#74908c'],kante:['130,240,190',.7],radius:[78,'180,240,210',.45]};
LI_KAMPF.pfandkeller={t:['#d0ece0','#b0d0c4','#a8c8c0','#5e807c'],q:[[40,70],[284,66],[160,48]],s:[.46,'#040c0c'],k:['150,255,190',.95],schein:[[40,70,60,'120,255,170',.35],[284,66,60,'120,255,170',.35],[160,48,70,'200,160,255',.25]]};
KG_AMB.pfandkeller={n:14,col:['#8af0b0','#4a8a70'],vy:[-5,-2],vx:[-2,2],sz:[1,1]};
BBG.pfandkeller=BBG.kerker;
/* Kampfhintergrund: Gewölbe unter dem Haus, Regale voll vergessener Pfänder, schwarzes Wasser */
KG_BILD.pfandkeller=K=>{
  K.mauer(0,0,320,92,15,9,['#080e0e','#16201e','#1e2c28','#283832','#34463e','#42564a'],1011,['#1a2a1c','#2c442c','#40603c']);
  for(const m of[48,160,272])K.flaeche(m-44,4,m+45,90,(x,y)=>{if(!kgBogen(x,y,m,40,24,92))return 0;if(!kgBogen(x,y,m,36,29,92))return'#4e6256';const r=(y-8)%19;if(r>=16)return r===16?'#8a6a48':'#3a2a1e';
    const i=Math.floor((x+(y>46?5:0))/9),f=(x+(y>46?5:0))-i*9,j=Math.floor((y-8)/19),v=lsRnd(i,j+m,1012),h=5+v*9;if(v<.16||f<1||f>7||16-r>h)return'#0c1412';const C=HZ_GLAS[lsRnd(j,i,1013)*5|0];if(16-r>h-2)return f>1&&f<7?'#a08050':'#0c1412';return f===1?C[2]:f>5?C[0]:16-r<h*.65?C[1]:'#30403e'});
  for(const x of[104,216])kgSaeule(K,x,0,95,14,['#080e0e','#1e2c28','#2e4038','#42564a','#6a7e6c'],1);
  K.boden(90,(u,v)=>{const n=lsRausch(u*.6,v*3,16,1014),r=lsRausch(u,v*4,6,1015);return kgC(n*.7+r*.3>.64?'#3a6458':n>.52?'#1c3a38':n>.36?'#142c2c':'#0e2022')},{s:24});
  // der Steg, auf dem die Gruppe steht
  K.fleck(232,132,92,30,(x,y)=>{const q=y%8;return q===7?'#1a140e':q===0?'#a08058':lsRnd(x>>4,y>>3,1016)>.5?'#6a5238':'#5c4630'},'#1a140e',1017);
  for(const[x,y,w]of[[18,118,18],[60,160,22],[120,104,14],[146,168,20]]){K.schein(x,y+4,w,'#040a0a',.6,5);K.R(x-w/2,y-9,w,12,'#0c1012');K.R(x-w/2+1,y-8,w-2,10,'#5a4230');K.R(x-w/2+1,y-8,w-2,2,'#8a6848');K.R(x-1,y-5,3,4,'#c8963c');K.R(x+w/2-5,y-3,5,4,'#f0e4c0')}
  K.leuchten([[40,70,40,'#8affb0',.5],[284,66,40,'#8affb0',.5]],{ps:3100,pulse:[.55,1]});K.leuchten([[160,48,46,'#b088ff',.45]],{ps:4300,pulse:[.3,1]});
  K.hauch({vx:7},t=>kgSchwaden(t,6,96,120,'150,210,180',.1));K.hauch({vx:-9},t=>kgSchwaden(t,4,150,176,'150,210,180',.09))};

// Musik: eine verstimmte Spieluhr in e-Moll, im Keller nur noch ihr Schatten
{const alt=mkTracks;mkTracks=function(){const T=alt(),c=chs('Em:6 B:6 Em:6 C:6 Am:6 Em:6 F#m:6 B:6 G:6 D:6 Am:6 Em:6 C:6 Am:6 B:6 Em:6'),
  l='B4:2 E5:2 D#5:2 F#5:3 B4:3 G5:2 F#5:2 E5:2 C5:5 .:1 A4:2 C5:2 E5:2 B4:4 G4:2 A4:2 C#5:2 E5:2 D#5:5 .:1 G5:4 F#5:2 D5:4 A4:2 C5:2 B4:2 A4:2 G4:5 .:1 E5:2 C5:2 G4:2 A4:3 C5:3 B4:2 D#5:2 F#5:2 E5:5 .:1';
  T.pfandhaus={bpm:112,loop:1,v:[V('lead',{w:'triangle',vol:.1,fx:1},sq(l,12)),V('lead',{w:'sine',vol:.05,fx:1,vib:1},sq(l)),V('pad',{vol:.013,cut:600,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.14},bassV(c,'0:2 .:4')),V('arp',{w:'sine',vol:.05,fx:1},arpV(c,'. 1 2 . 2 1',5))]};
  T.pfandkeller={bpm:60,loop:1,v:[V('lead',{w:'sine',vol:.08,fx:1,vib:1},sq(l,-12)),V('pad',{vol:.02,cut:380,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.17},bassV(c,'0:6'))]};
  return T}}
