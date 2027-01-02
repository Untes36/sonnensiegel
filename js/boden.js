// Sunseal · Böden: Jede Gegend hat ihren eigenen Grund. Blumenwiesen, Laub, Moos, Heide, Fels, Trampelpfade …
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach siegespose.js, vor start.js).
/* So geht es: lsMalen (landschaft.js) fragt bodenPlan(), ob die Karte einen Eintrag in BO_ORT hat. Der Eintrag ändert nur, wie
   der Grund AUSSIEHT. Welche Kachel begehbar ist, wo Gras aufhört und Weg anfängt, bleibt unberührt. Gemalt wird einmal je Karte,
   danach kostet es nichts.
   BO_ORT[karte] = {
     grund: {gras: BO_GRUND-Name, weg: …},   Grundfarbe je Bodenart (Namen aus LS_ART)
     flecken: [[Art, Größe, Schwelle, Zufall, {baum, haus, weg, nass, sand, fels}, Bodenart]],  der erste passende gewinnt.
              Die Zahlen hinter baum, haus … machen den Fleck dort wahrscheinlicher (+) oder seltener (-). Bodenart: sonst gras
     pfade: [[Breite, [x, y], [x, y], …]],   ausgetretene Pfade durch die Wiese, in Feldern
     halm: {gras: [dunkel, mittel, hell], wiese: […]},  Farben der bewegten Halme
     dicht: 0 bis 1 = wie viele Halme stehen bleiben, blueten: Farben der Blumen auf F-Feldern }
   Neue Fleckenart: BO_ART. h = Höhe (wer höher liegt, wirft einen kleinen Schatten), kahl = hier wachsen keine Halme. */

/* ---------- Werkzeug ---------- */
// Zellen wie Pflastersteine ohne Raster: BZ.a = Abstand zur Mitte, BZ.r = Abstand zum Rand, BZ.n = Zufall je Zelle, BZ.x/y = Richtung zur Mitte
const BZ={a:0,r:0,n:0,x:0,y:0};
function boZelle(x,y,z,s){
  const a=Math.floor(x/z),b=Math.floor(y/z);let d1=1e9,d2=1e9;
  for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const X=(a+i+.15+.7*lsRnd(a+i,b+j,s))*z-x,Y=((b+j+.15+.7*lsRnd(a+i,b+j,s+1))*z-y)*1.25,d=X*X+Y*Y;
    if(d<d1){d2=d1;d1=d;BZ.x=X;BZ.y=Y;BZ.n=lsRnd(a+i,b+j,s+2)}else if(d<d2)d2=d}
  BZ.a=Math.sqrt(d1)/z;BZ.r=(Math.sqrt(d2)-Math.sqrt(d1))/z;return BZ}
const boF=l=>l.map(lsC);
// Grund mit drei Tönen, dunklen und hellen Tupfen und kurzen Halmen
function boGrund(farben,dunkel,hell,z,s){const f=lsTon(farben,z,s),d=lsC(dunkel),h=lsC(hell);return(x,y)=>{const r=lsRnd(x,y,s+5),q=lsRnd(x,y>>1,s+6);return q<.035?d:q>.97?h:r<.02?d:f(x,y)}}
// Runde Polster mit Licht von oben links: Moos, Heide, Torf
function boPolster(F,z,s){F=boF(F);return(x,y)=>{const c=boZelle(x,y,z,s),v=.5+(c.x*.5+c.y*.8)/z*.9+(c.n-.5)*.35+(lsRnd(x,y,s+7)-.5)*.22-(c.r<.1?.45:0);return F[Math.max(0,Math.min(F.length-1,v*F.length|0))]}}
// Kies und Platten: Steine mit Licht oben, Schatten unten, dunkle Fugen
function boSteine(F,fuge,z,s,eng=.13){F=boF(F);const k=lsC(fuge);return(x,y)=>{const c=boZelle(x,y,z,s);if(c.r<eng)return k;let q=F[c.n*F.length|0];if(c.r<eng+.16)q=lsHell(q,c.y>0?1.14:.84);return lsHell(q,.96+.08*lsRnd(x,y,s+7))}}

/* ---------- Kleinigkeiten, die auf dem Boden liegen: (p, x, y, r) mit p = Punkt setzen, r = Zufall ---------- */
const boBlatt=F=>{F=boF(F);return(p,x,y,r)=>{const c=F[r(1)*F.length|0],d=lsHell(c,.68),q=r(2);if(q<.35){p(x,y,c);p(x+1,y,c);p(x+1,y+1,d)}else if(q<.7){p(x,y,c);p(x,y+1,d);p(x+1,y,lsHell(c,1.18))}else{p(x,y,lsHell(c,1.15));p(x+1,y+1,c);p(x+2,y+1,c);p(x+1,y+2,d)}}};
const boBluete=(F,mitte='#e8c850')=>{F=boF(F);const m=lsC(mitte),g=lsC('#2c6128');return(p,x,y,r)=>{const c=F[r(1)*F.length|0],q=r(2);if(q<.3){p(x,y,c);p(x,y+1,g)}else if(q<.58){p(x,y,c);p(x+1,y,lsHell(c,.84));p(x,y+1,g)}else{p(x,y-1,c);p(x-1,y,c);p(x+1,y,c);p(x,y+1,lsHell(c,.8));p(x,y,m);p(x,y+2,g)}}};
const boStein=F=>{F=boF(F);return(p,x,y,r)=>{const w=2+(r(1)*3|0);for(let i=0;i<w;i++){p(x+i,y,F[2]);p(x+i,y+1,F[1]);if(w>3&&i&&i<w-1)p(x+i,y-1,F[2]);p(x+i,y+2,F[0])}}};
const boStrich=(F,l=3)=>{F=boF(F);return(p,x,y,r)=>{const c=F[r(1)*F.length|0],d=r(2)<.5?1:-1,f=r(3)<.5;for(let i=0;i<l;i++)p(x+i*d,y+(f?i>>1:-(i>>1)),c)}};
const boBuesch=F=>{F=boF(F);return(p,x,y,r)=>{const h=2+(r(1)*2|0);for(let i=0;i<h;i++)p(x,y-i,F[i<1?0:1]);p(x-1,y-1,F[1]);p(x-2,y-2,F[2]);p(x+1,y-1,F[1]);p(x+2,y-2,F[2]);p(x,y-h,F[2])}};
const boKlee=(p,x,y,r)=>{const a=lsC(r(1)<.5?'#5aa64e':'#4c9646'),b=lsC('#7cc468'),d=lsC('#285a2a');p(x,y,a);p(x+2,y,a);p(x+1,y-1,b);p(x+1,y,d);p(x,y+1,d);p(x+2,y+1,d);p(x+1,y+1,a);if(r(2)<.1){const w=lsC(r(3)<.6?'#f4eef0':'#e8a4c0');p(x+1,y-2,w);p(x+2,y-2,w);p(x+1,y-3,lsC('#ffffff'))}};
const boZweig=(p,x,y,r)=>{const a=lsC('#4a3220'),b=lsC('#7a5a3c'),l=5+(r(1)*5|0),d=r(2)<.5?1:-1;for(let i=0;i<l;i++){p(x+i*d,y+(i>>2),b);p(x+i*d,y+1+(i>>2),a)}p(x+2*d,y-1,b);p(x+3*d,y-2,b)};
const boSchnecke=F=>{F=boF(F);return(p,x,y)=>{p(x,y,F[1]);p(x+1,y,F[1]);p(x,y+1,F[0]);p(x+1,y+1,F[1]);p(x+2,y+1,F[0])}};

/* ---------- Fleckenarten ---------- */
// zeug = [Abstand in Pixeln, Anteil, Maler]
const BO_ART={
  // ausgetretene Erde und Pfade: in der Mitte blank, am Rand noch Gras
  pfad:{h:0,kahl:1,farbe:boGrund(['#8a7a48','#9a8450','#a68c5a'],'#74683c','#b89e6c',11,1601),zeug:[[11,.3,boBuesch(['#3c6a30','#5a9246','#74ac56'])],[17,.35,boStein(['#6a5a3c','#94805a','#b8a47c'])]]},
  tritt:{h:0,kahl:1,farbe:boGrund(['#8c7046','#9a7c4e','#a68858'],'#785e38','#bc9e6e',15,1611),zeug:[[13,.34,boBuesch(['#3c6a30','#5a9246','#74ac56'])],[15,.4,boStein(['#6c5436','#927850','#bca276'])],[9,.1,boStrich(['#7a6038','#ccb080'])]]},
  // Blumenwiesen
  bunt:{h:2,licht:1,farbe:boGrund(['#468436','#50903e','#5c9e48'],'#3a702e','#7abc58',18,1621),zeug:[[5,.62,boBluete(['#f4e25c','#ffffff','#f08aa8','#e8503c','#8ab8f4'])],[9,.35,boBuesch(['#2f6a2b','#559c47','#8ecc66'])]]},
  mohn:{h:2,licht:1,farbe:boGrund(['#4c8438','#588f40','#689c4a'],'#3c6c2e','#92b85c',18,1623),zeug:[[5,.62,boBluete(['#e0402c','#e0402c','#f0684a','#c82c24','#5a80d8'],'#2a1a1a')],[9,.3,boBuesch(['#4a6a2a','#82a04a','#c0c874'])]]},
  massliebchen:{h:2,licht:1,farbe:boGrund(['#4a8c3a','#549642','#60a44c'],'#3e7832','#7cbc5c',18,1625),zeug:[[6,.5,boBluete(['#ffffff','#ffffff','#f6f0f4','#f4e25c'])]]},
  klee:{h:2,farbe:boGrund(['#2f6c30','#377836','#40843c'],'#255426','#5a9c48',12,1627),zeug:[[4,.62,boKlee]]},
  // Trockenes, hohes Gras, niedergelegt vom Wind
  stroh:{h:2,farbe:boGrund(['#8a9040','#9c9c4a','#b0aa58'],'#6e7834','#ccc474',14,1631),zeug:[[5,.5,boStrich(['#c8bc68','#78803a','#dcd082'],4)],[10,.35,boBuesch(['#78803a','#b4ac58','#e0d488'])]]},
  // Waldboden
  laub:{h:3,kahl:1,farbe:boGrund(['#5a4426','#68502c','#765a32'],'#443218','#8c6c3c',12,1641),zeug:[[3,.7,boBlatt(['#a8682c','#c08438','#8a5226','#d0a048','#6e7432','#9a4a24'])],[30,.45,boZweig]]},
  linde:{h:3,kahl:1,farbe:boGrund(['#708038','#808c40','#90984a'],'#58682c','#b0b058',13,1643),zeug:[[4,.66,boBlatt(['#e0b83c','#f0d060','#c8982c','#a8a840','#e8c44c'])]]},
  nadel:{h:1,kahl:1,farbe:boGrund(['#4e4028','#5a4a2e','#685636'],'#3a2e1c','#7e6a42',12,1645),zeug:[[3,.6,boStrich(['#8a6034','#6c4a2a','#a07a46','#3c3020'],3)],[22,.3,boZweig]]},
  moos:{h:3,kahl:1,farbe:boPolster(['#1e4a26','#2c6230','#3c7a36','#549440','#78b04e'],7,1651),zeug:[[13,.2,boBluete(['#d8e88c','#c87a3c'])]]},
  nebelmoos:{h:3,kahl:1,farbe:boPolster(['#1c443a','#28584a','#366e56','#4c8862','#74a878'],7,1653),zeug:[[12,.25,boBluete(['#bfe8e0','#8fc8d8'])]]},
  // Moor: Torfmoos in Rot und Ocker, blanker Torf
  torfmoos:{h:3,kahl:1,farbe:boPolster(['#54301e','#743e26','#925432','#aa7440','#c0984e'],6,1655),zeug:[[12,.22,boBuesch(['#4e5a2a','#82904a','#b0b466'])]]},
  sumpfmoos:{h:3,kahl:1,farbe:boPolster(['#465a24','#5e742c','#788e38','#96a648','#b6bc60'],6,1657),zeug:[[11,.2,boBluete(['#f4f0e4','#ffffff'],'#f4f0e4')]]},
  torf:{h:0,kahl:1,farbe:boGrund(['#382c20','#423426','#4e3e2c'],'#281e16','#6a563a',12,1659),zeug:[[13,.3,boZweig],[9,.3,boStrich(['#6a5438','#241a12'])]]},
  // Fels und Geröll
  kies:{h:0,kahl:1,farbe:boSteine(['#8c8678','#9c9484','#7e7a70','#a89e8a'],'#6a6454',5,1661),zeug:[[13,.25,boBuesch(['#566430','#80884a','#a8a868'])]]},
  platten:{h:1,kahl:1,farbe:boSteine(['#948c80','#a0968a','#8a847c','#aaa092'],'#5c564c',19,1663,.045),zeug:[[11,.35,boBluete(['#c8b85c','#a8b078','#d8a048'],'#a8b078')],[16,.3,boStrich(['#5e584e'],6)]]},
  // Küste
  duene:{h:1,kahl:1,farbe:boGrund(['#c4b078','#d0bc84','#dac892'],'#a8965e','#ecdcae',16,1671),zeug:[[8,.4,boBuesch(['#6e7c40','#98a45a','#c4c884'])],[17,.22,boSchnecke(['#c09c88','#f8f0e8'])]]},
  nelken:{h:2,licht:1,farbe:boGrund(['#5c8c50','#689858','#76a464'],'#4a7642','#90bc78',14,1673),zeug:[[5,.52,boBluete(['#f0a0c0','#e07aa8','#f8c4d8'],'#f8e0ea')]]},
  queller:{h:2,kahl:1,farbe:boPolster(['#4e5a3c','#66744a','#82724c','#a05848','#bc7460'],5,1675),zeug:[]},
  heide:{h:3,kahl:1,farbe:boPolster(['#3c3a34','#5a3e56','#7c4c78','#a0649a','#c48cba'],6,1677),zeug:[[6,.45,boBluete(['#dca4d0','#b878b0','#f0c8e4'],'#f0c8e4')],[14,.25,boBuesch(['#4a5a34','#6e8048','#94a060'])]]},
  // Gebirge
  enzian:{h:2,licht:1,farbe:boGrund(['#568a48','#629654','#70a460'],'#467a3c','#90bc78',15,1681),zeug:[[6,.42,boBluete(['#3c58d0','#4a74e8','#ffffff','#f4e25c','#3c58d0'],'#dce8ff')]]},
  eis:{h:0,farbe:(()=>{const f=lsTon(['#a4c4e0','#b4d0e8','#c6deef'],16,1683),w=lsC('#e8f6ff'),d=lsC('#88acd0');return(x,y)=>{const c=boZelle(x,y,22,1684);return c.r<.035?w:c.r<.07?d:lsRnd(x>>2,y,1685)>.985?w:f(x,y)}})(),zeug:[]},
  // Windrippen im Schnee
  wehe:{h:2,farbe:(()=>{const f=lsTon(['#e2eaf4','#ecf2f9','#f6f9fd'],24,1687),d=lsC('#c8d6e8'),h=lsC('#ffffff');return(x,y)=>{const v=Math.sin(y*.62+x*.1+lsRausch(x,y,22,1688)*9);return v>.84?d:v>.6?h:f(x,y)}})(),zeug:[]},
  geroell:{h:0,farbe:boSteine(['#7c8496','#8a92a4','#6c7486','#98a0b0'],'#4a5164',6,1689),zeug:[[10,.35,boStein(['#c4d2e4','#e6edf6','#ffffff'])],[13,.3,boBluete(['#b8a860','#98a078'],'#98a078')]]},
  // Gräber und Ruinen: fahles Gras, welkes Laub, rissige Erde, alte Platten
  fahl:{h:2,farbe:boGrund(['#565a3e','#626648','#707254'],'#444830','#8e9068',15,1691),zeug:[[6,.4,boBuesch(['#4a4e34','#7c8058','#a4a478'])]]},
  welk:{h:3,farbe:boGrund(['#3e3226','#4a3c2c','#564634'],'#2c241a','#6a563e',12,1693),zeug:[[4,.6,boBlatt(['#7a5636','#8c6840','#5e4632','#6e3e2c','#94805a'])]]},
  grabmoos:{h:3,farbe:boPolster(['#2c3a2a','#3a4c34','#4a5e3e','#60744a','#7c8c5c'],7,1695),zeug:[]},
  platte:{h:1,farbe:boSteine(['#5e5c60','#6a686a','#545258','#747072'],'#2e2c2e',13,1697,.07),zeug:[[12,.3,boBluete(['#66744a','#7c8c5c'],'#66744a')]]},
  riss:{h:0,farbe:boSteine(['#4a424c','#544a54','#423c48'],'#241e28',11,1699,.055),zeug:[]},
  glutasche:{h:2,farbe:boGrund(['#5c5660','#68626a','#767078'],'#484250','#8e8890',14,1701),zeug:[[16,.2,boStrich(['#2a242c','#3a323c'],4)],[30,.3,(p,x,y)=>{p(x,y,lsC('#d8642c'));p(x+1,y,lsC('#8a3820'));p(x,y+1,lsC('#4a2420'))}]]},
  // Bergwerk: Kohlenstaub und Abraum
  kohle:{h:0,farbe:boGrund(['#2e2a34','#38333e','#423c48'],'#1c1922','#5c5664',11,1703),zeug:[[7,.35,boStein(['#16131a','#2c2832','#6a6474'])]]},
  abraum:{h:1,farbe:boSteine(['#5e5668','#6c6476','#52495c','#786e80'],'#322c3a',6,1705),zeug:[[15,.25,(p,x,y,r)=>{const c=lsC(r(1)<.5?'#d89a48':'#8ab0c8');p(x,y,c);p(x+1,y,lsHell(c,1.3));p(x,y+1,lsHell(c,.6))}]]},
  // Nimmertag: Mondblumen und blaues Moos
  mond:{h:2,licht:1,farbe:boGrund(['#22464c','#285056','#305c60'],'#1a363e','#4a8084',16,1707),zeug:[[6,.45,boBluete(['#dce8ff','#a8c4f0','#c8a8e8','#ffffff'],'#fff4c0')]]},
  nachtmoos:{h:3,farbe:boPolster(['#14282e','#1c3a40','#264e52','#346864','#4e8a80'],7,1709),zeug:[]},
  nachtlaub:{h:3,farbe:boGrund(['#2c2838','#363042','#40394c'],'#1e1a28','#544a60',12,1711),zeug:[[4,.62,boBlatt(['#6a3c54','#844a5c','#4e3c60','#90605a','#3c4460'])]]}};

/* ---------- Grundfarben ---------- */
const BO_GRUND={
  dorfgras:boGrund(['#4e8c3c','#589644','#64a24e'],'#427a34','#80ba60',26,1721),
  waldgras:boGrund(['#2c6234','#34703a','#3e7e42'],'#225030','#5a9a50',22,1723),
  klammgras:boGrund(['#6a8240','#788e48','#889a54'],'#566c34','#a8b46c',24,1725),
  kuestengras:boGrund(['#5c9050','#6a9c5a','#7aa866'],'#4c7c44','#9cc080',24,1727),
  moorgras:boGrund(['#4a6434','#56703a','#647c44'],'#3a5028','#869a58',22,1729),
  gartengras:boGrund(['#348448','#3e9050','#4a9c58'],'#286c3a','#70b870',22,1731),
  almgras:boGrund(['#609450','#6ca05a','#7aac66'],'#4e8042','#9cc482',24,1733),
  hofgras:boGrund(['#6c8c44','#7a964c','#8aa258'],'#587638','#a4b86c',20,1735),
  lageras:boGrund(['#4c803c','#568a42','#62964c'],'#3e6c32','#7cac5c',24,1737),
  heidegras:boGrund(['#607c50','#6c885a','#7a9466'],'#4e6842','#98ac80',22,1739),
  // Wege
  waldweg:boGrund(['#80623c','#8e6e46','#9c7a50'],'#644a2e','#b49464',13,1741),
  steinweg:boGrund(['#948468','#a29274','#b0a082'],'#786a54','#c4b698',12,1743),
  moorweg:boGrund(['#6c583c','#7c6846','#8a7450'],'#504028','#a48c64',12,1745),
  inselweg:boGrund(['#b89c6c','#c4aa78','#d0b886'],'#9c8258','#e0cc9e',13,1747),
  gartenweg:boGrund(['#a89878','#b4a484','#c0b090'],'#8c7e60','#d4c6a6',9,1749)};

/* ---------- Die Gegenden ---------- */
const BO_ORT={
  feld:{grund:{},flecken:[['mohn',50,.55,1801,{weg:-.25,nass:-.3,baum:-.1}],['bunt',46,.58,1803,{weg:-.15}],['klee',34,.66,1805,{nass:.22,weg:-.2}],['stroh',44,.66,1807,{nass:-.4,fels:.18,weg:-.1}],['laub',20,.78,1809,{baum:.42,weg:-.5}]],
    pfade:[[5,[3.5,14],[5,12.3],[9,11.4],[11,10.6],[14,11],[17,9.8],[19,8.5]],[4.5,[8.5,8.3],[7.6,6.5],[7.8,4.5],[10,2.6],[13,2.4],[15.3,3.2]],[4.5,[22.3,11],[24,12.6],[26.5,12.8],[28.5,14]],[4,[15.4,5.6],[18,5.4],[19,7],[22,7.6]]]},
  dorf:{grund:{gras:'dorfgras'},flecken:[['tritt',18,.92,1811,{haus:.5,weg:.1}],['massliebchen',40,.52,1813,{weg:-.3,haus:-.3}],['klee',30,.68,1815,{haus:-.2}],['laub',18,.8,1817,{baum:.42}]],
    pfade:[[6,[4.5,4],[5,5.2],[7.6,7],[8.5,8.3]],[6,[16.5,4],[16,4.8],[13.9,6.4],[12.6,8.3]],[6,[5.5,14],[7.6,14.3],[9,12],[10.4,9.6]],[6,[17.5,14],[13.4,14.3],[12.6,12],[12.4,9.6]]],halm:{gras:['#3a7832','#62a44e','#9cd070']},dicht:.6},
  wald:{grund:{gras:'waldgras',weg:'waldweg'},flecken:[['moos',22,.6,1821,{baum:.1,weg:-.3}],['laub',26,.52,1823,{baum:.16,weg:.1}],['nadel',24,.6,1825,{baum:.24}],['massliebchen',30,.74,1827,{baum:-.8}],['laub',16,.74,1829,{},'weg']],
    pfade:[[4,[3,7.4],[4,8.6],[5.4,8.5],[6.5,9.5],[6.6,10.4],[9,10.5],[12,10.5],[12.4,8],[12.5,6.6]],[4,[3.6,7.4],[3.6,5.6],[6.4,5.5],[6.6,7.4],[12,7.5]],[4,[5.5,12.5],[5.3,15],[5.5,16.5],[12,16.5]]],
    halm:{gras:['#1e5228','#3c8040','#70b058'],wiese:['#1e5228','#468a46','#8cc46c']},dicht:.5,blueten:['#ffffff','#c8b0f0','#9ad0ff']},
  klamm:{grund:{gras:'klammgras',weg:'steinweg'},flecken:[['platten',34,.7,1831,{fels:.12,weg:-.2,nass:-.1}],['kies',24,.7,1833,{fels:.2,nass:.2,weg:-.05}],['stroh',40,.6,1835,{}],['moos',18,.74,1837,{nass:.4,fels:.1}],['kies',18,.7,1839,{},'weg']],
    pfade:[],halm:{gras:['#566a30','#8c9a4c','#c4c078'],wiese:['#6a7236','#a8a854','#e0d48c']},dicht:.5,blueten:['#f4e25c','#e8a04c','#c89aff']},
  bucht:{grund:{gras:'kuestengras'},flecken:[['duene',20,.66,1841,{sand:.62,haus:-.1}],['tritt',18,.95,1843,{haus:.48,weg:.1}],['nelken',34,.5,1845,{weg:-.2,haus:-.25}],['klee',30,.72,1847,{baum:.1}],['stroh',34,.7,1849,{sand:.3}]],
    pfade:[[5,[8.5,4],[10,4.2],[11.3,4.5]],[5,[4.5,8],[4.3,11.4],[6,15.5],[8.5,15.3],[10.5,15.2],[11.5,13.6]],[5,[12,14.5],[14,15],[16.4,14.6]]],halm:{gras:['#4a7644','#84ac62','#c8d898'],wiese:['#5c7c44','#a0b868','#e4e0a0']},dicht:.65,blueten:['#f0a0c0','#ffffff','#f4e25c']},
  moor:{grund:{gras:'moorgras',weg:'moorweg'},flecken:[['torfmoos',26,.66,1851,{weg:-.3}],['sumpfmoos',28,.6,1853,{nass:.1}],['torf',26,.66,1855,{baum:.12,nass:.1}],['laub',18,.8,1857,{baum:.3}],['sumpfmoos',18,.72,1859,{},'schlamm'],['torfmoos',18,.74,1861,{},'schlamm']],
    pfade:[[4,[5.4,5.4],[6.4,7.6],[7,8.8],[10.6,7.5]],[4,[18.5,10.5],[17,13],[12.5,11.4],[10,14],[11.5,17]]],dicht:.75},
  garten:{grund:{gras:'gartengras',weg:'gartenweg'},flecken:[['nebelmoos',24,.7,1871,{baum:.2,nass:.2,weg:-.3}],['bunt',30,.56,1873,{weg:-.1,haus:-.2}],['klee',28,.56,1875,{weg:-.1}],['laub',18,.76,1877,{baum:.36}]],
    pfade:[[4.5,[11.4,7.6],[8.6,7.2],[7.6,3.6],[5.5,4.4],[3.5,6]],[4.5,[13.5,7.2],[14.6,4.6],[17,3.8]],[4.5,[12.4,10],[14,12.6],[18,13]]],halm:{gras:['#246a38','#4aa058','#98d888'],wiese:['#246a38','#54a85c','#acdc94']},dicht:.5},
  pass:{grund:{},flecken:[['geroell',22,.72,1881,{fels:.3,baum:-.2,weg:-.1},'schnee'],['eis',30,.7,1883,{weg:-.3,fels:-.1},'schnee'],['wehe',46,.44,1885,{weg:-.15},'schnee'],['geroell',16,.74,1887,{fels:.1},'schneeweg']],pfade:[]},
  grab:{grund:{},flecken:[['platte',26,.67,1891,{fels:.2},'schlamm'],['welk',28,.58,1893,{baum:.24},'schlamm'],['grabmoos',24,.58,1895,{fels:.28},'schlamm'],['fahl',34,.5,1897,{baum:-.1},'schlamm'],['riss',22,.66,1899,{},'brand']],pfade:[]},
  kessel:{grund:{},flecken:[['riss',30,.62,1901,{weg:.1},'russ'],['glutasche',26,.64,1903,{},'russ'],['welk',20,.64,1905,{baum:.2},'totgras'],['riss',24,.66,1907,{},'totgras']],pfade:[]},
  mine:{grund:{},flecken:[['kohle',26,.56,1911,{},'hoehlenboden'],['abraum',18,.66,1913,{fels:.12},'hoehlenboden']],pfade:[]},
  rueck:{grund:{gras:'hofgras'},flecken:[['tritt',26,.68,1921,{weg:.2,haus:.2,baum:-.2}],['stroh',34,.66,1923,{}],['laub',18,.72,1925,{baum:.4}],['massliebchen',26,.66,1927,{}]],
    pfade:[[6,[11.5,7],[15,7.6],[18,10],[13.5,12]]],halm:{gras:['#56742e','#86a04c','#c0cc78']},dicht:.45},
  bergheim:{grund:{gras:'almgras',weg:'steinweg'},flecken:[['enzian',34,.54,1931,{weg:-.2,haus:-.2}],['kies',20,.7,1933,{fels:.34}],['moos',18,.72,1935,{baum:.25,fels:.1}],['massliebchen',28,.66,1937,{}]],
    pfade:[[4.5,[10.4,7.4],[7.5,5.4],[5.4,3.6]],[4.5,[18.5,5.2],[19.6,8.4],[16,10.5],[10.4,10.6]]],halm:{gras:['#4a7a40','#80b064','#c4e098'],wiese:['#4a7a40','#8cb468','#d8e4a0']},dicht:.5,blueten:['#4a74e8','#ffffff','#f4e25c']},
  lindenanger:{grund:{gras:'dorfgras'},flecken:[['linde',26,.6,1941,{baum:.34,weg:-.1}],['massliebchen',34,.54,1943,{weg:-.1}],['klee',28,.62,1945,{}]],
    pfade:[[5,[11.5,4.3],[10.6,7],[11,10],[9,13]]],dicht:.45},
  rastplatz:{grund:{gras:'lageras'},flecken:[['tritt',26,.76,1951,{weg:.34,baum:-.3}],['nadel',24,.68,1953,{baum:.24}],['moos',18,.66,1955,{baum:.2}],['klee',28,.64,1957,{}],['massliebchen',28,.66,1959,{}]],
    pfade:[[5,[9,10],[6.5,8],[5.4,5.6]],[5,[16.6,9.6],[19,8],[20.6,5.6]],[5,[16,12],[19,13.4],[21,13]]],halm:{gras:['#3a702e','#5e9c48','#94c868']},dicht:.8},
  schilfgrund:{grund:{gras:'moorgras',weg:'moorweg'},flecken:[['sumpfmoos',22,.56,1961,{nass:.14}],['torf',20,.64,1963,{haus:.3,weg:.1}],['klee',24,.62,1965,{}],['sumpfmoos',18,.64,1967,{},'schlamm']],pfade:[],dicht:.7},
  moewenholm:{grund:{gras:'kuestengras',weg:'inselweg'},flecken:[['duene',18,.72,1971,{sand:.5,weg:-.3}],['nelken',30,.5,1973,{weg:-.1}],['kies',18,.72,1975,{fels:.3}],['stroh',26,.66,1977,{}]],
    pfade:[[4.5,[8.4,8.4],[9.6,6.6],[12,6]],[4.5,[19.4,13],[21.4,11.4],[20.6,8.4]]],halm:{gras:['#4a7644','#84ac62','#c8d898'],wiese:['#5c7c44','#a0b868','#e4e0a0']},dicht:.6,blueten:['#f0a0c0','#ffffff','#f4e25c']},
  glockenholm:{grund:{gras:'heidegras',weg:'inselweg'},flecken:[['queller',20,.58,1981,{sand:.2}],['nelken',26,.64,1983,{}],['kies',18,.66,1985,{}]],pfade:[],halm:{gras:['#566a48','#8a9a6c','#c0c898'],wiese:['#5e6c48','#9aa46c','#d0d09c']},dicht:.6},
  nebelholm:{grund:{gras:'heidegras',weg:'inselweg'},flecken:[['duene',18,.74,1991,{sand:.5,weg:-.3}],['heide',30,.54,1993,{weg:-.16,sand:-.1}],['nebelmoos',24,.62,1995,{baum:.3}],['platten',26,.7,1997,{weg:-.1}]],
    pfade:[[4,[6.5,11],[8.5,8.6],[12,8.4],[15.3,9.5]],[4,[16,14],[19.5,14.8],[23,13.4],[24,11.4]]],halm:{gras:['#4e6844','#84986a','#c0c89c'],wiese:['#56684a','#98a070','#d4d0a4']},dicht:.5,blueten:['#dca4d0','#ffffff','#c89aff']},
  inselmeer:{grund:{gras:'kuestengras'},flecken:[['nelken',20,.56,2001,{}],['duene',14,.6,2003,{sand:.3}]],pfade:[]},
  morgenhang:{grund:{},flecken:[['grabmoos',24,.58,2011,{weg:.2},'schlamm'],['welk',24,.56,2013,{baum:.3},'schlamm'],['fahl',30,.48,2015,{},'schlamm']],pfade:[]},
  nimmertag:{grund:{},flecken:[['nachtlaub',22,.68,2021,{baum:.28,weg:-.1},'nmgras'],['mond',34,.58,2023,{haus:-.2},'nmgras'],['nachtmoos',26,.58,2025,{},'nmgras']],pfade:[]}};
// Weitere Fassungen derselben Orte
BO_ORT.urteilsplatz=BO_ORT.dorf;BO_ORT.rb_markt={...BO_ORT.dorf,pfade:[[5,[7.4,8],[10,7],[14,6.6],[15.4,8.4]]]};
const boOrt=k=>BO_ORT[k]||BO_ORT[k.replace(/^(tt|gs)_/,'')];

/* ---------- Plan: welcher Fleck gehört zu welchem Pixel? (Aufruf aus lsMalen) ---------- */
function bodenPlan(key,Z,w,h,mw,mh,at,rand){
  const O=boOrt(key);if(!O)return null;
  // Nähe zu Bäumen, Häusern, Wegen …: je Feld 0 bis 1, dazwischen weich
  const SA='s',G={baum:'TYZ',haus:'RHD',weg:',vxŮ',nass:'~wpë',sand:SA,fels:'JGWrĶg'},N={},nah={};
  for(const k in G){const F=new Float32Array(mw*mh);for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){let n=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(G[k].includes(at(x+a,y+b)))n+=a||b?a&&b?.12:.2:.5;F[y*mw+x]=Math.min(1,n)}N[k]=F}
  const weich=(F,x,y)=>{const X=x/16-.5,Y=y/16-.5,a=Math.floor(X),b=Math.floor(Y),u=X-a,v=Y-b,a0=Math.max(0,a),a1=Math.min(mw-1,a+1),b0=Math.max(0,b)*mw,b1=Math.min(mh-1,b+1)*mw;return(F[b0+a0]*(1-u)+F[b0+a1]*u)*(1-v)+(F[b1+a0]*(1-u)+F[b1+a1]*u)*v};
  const typen=[null],nr=k=>{let i=typen.indexOf(BO_ART[k]);if(i<0){i=typen.length;typen.push(BO_ART[k])}return i};
  const je=[];for(const[k,z,ab,s,n={},art='gras']of O.flecken)(je[LS_NR[art]]||(je[LS_NR[art]]=[])).push({t:nr(k),z,ab,s,n:Object.entries(n).map(([q,f])=>[N[q],f])});
  // Trampelpfade: eine weiche Linie durch die Punkte, mal schmaler, mal breiter
  const V=new Uint8Array(w*h),PF=nr('pfad'),GR=LS_NR.gras;
  if(!rand)for(const[br,...pk]of O.pfade){const q=i=>pk[Math.max(0,Math.min(pk.length-1,i))];
    for(let i=0;i<pk.length-1;i++)for(let t=0;t<1;t+=.02){const[a,b,c,d]=[q(i-1),q(i),q(i+1),q(i+2)],f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t)*16,X=f(0),Y=f(1);
      for(let y=Math.max(0,Y-9|0);y<Y+9&&y<h;y++)for(let x=Math.max(0,X-9|0);x<X+9&&x<w;x++){const j=y*w+x;if(V[j]||Z[j]!==GR)continue;if(Math.hypot(x-X,(y-Y)*1.15)<br*(.55+.75*lsRausch(x,y,13,1591))+(lsRnd(x,y,1592)-.5)*1.6)V[j]=PF}}}
  const merk=new Float32Array(16),hat=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,L=je[Z[i]];if(!L||V[i])continue;
    for(const e of L){let v=lsRausch(x,y,e.z,e.s)*.72+lsRausch(x,y,e.z/3.3,e.s+1)*.28+(lsRnd(x,y,e.s)-.5)*.07;for(const[F,f]of e.n)v+=weich(F,x,y)*f;if(v>e.ab){V[i]=e.t;break}}}
  const GF=[];for(const k in O.grund)GF[LS_NR[k]]=BO_GRUND[O.grund[k]];
  const H=t=>t?typen[t].h:2;
  return{V,O,
    farbe(i,x,y,m,a){const t=V[i];return t?typen[t].farbe(x,y):GF[m]?GF[m](x,y):a.farbe(x,y)},
    kahl:(x,y)=>{const t=V[Math.min(h-1,y|0)*w+(x|0)];return!!t&&!!typen[t].kahl},
    licht:(x,y)=>{const t=V[Math.min(h-1,y|0)*w+(x|0)];return!!t&&!!typen[t].licht},
    // Nach den Farben: Ränder zwischen den Flecken, dann Blätter, Blüten und Steine
    fertig(P){
      for(let y=h-1;y>0;y--)for(let x=0;x<w;x++){const i=y*w+x,t=V[i],o=V[i-w];if(t===o||Z[i]!==Z[i-w])continue;const a=H(t),b=H(o);if(b>a)P[i]=lsHell(P[i],.74);else if(a>b)P[i]=lsHell(P[i],1.14)}
      typen.forEach((a,t)=>{if(a)(a.zeug||[]).forEach(([z,n,malen],j)=>{const s=2101+t*7+j;
        for(let b=0;b*z<h;b++)for(let c=0;c*z<w;c++){if(lsRnd(c,b,s)>n)continue;const x=c*z+(lsRnd(c,b,s+1)*z|0),y=b*z+(lsRnd(c,b,s+2)*z|0);if(y>=h||x>=w||V[y*w+x]!==t)continue;const m=Z[y*w+x];
          malen((X,Y,f)=>{if(X<0||Y<0||X>=w||Y>=h)return;const i=Y*w+X;if(Z[i]===m&&(V[i]===t||(z<7&&H(V[i])<=a.h)))P[i]=f},x,y,k=>lsRnd(c*5+k,b*3+k*7,s+3))}})})}}}

/* ---------- Halme in den Farben der Gegend (Aufruf aus naturPflanzen) ---------- */
for(const k in BO_ORT){const H=BO_ORT[k].halm;if(H)for(const n in H)if(nhNr(n+'_'+k,0)<0)for(const s of NH_SORTEN.filter(s=>s.name===n))NH_SORTEN.push({...s,name:n+'_'+k,c:H[n]});
  for(const a of BO_ORT[k].blueten||[])if(nhNr('blume'+a,0)<0)NH_SORTEN.push({...NH_SORTEN.find(s=>s.bluete),name:'blume'+a,v:0,bluete:[a,'#e8c850']})}
function bodenHalm(key){
  const O=boOrt(key);if(!O)return null;const k=Object.keys(BO_ORT).find(q=>BO_ORT[q].halm===O.halm&&O.halm);
  return{name:n=>O.halm&&O.halm[n]?n+'_'+k:n,dicht:O.dicht==null?1:O.dicht,blueten:O.blueten}}
