// Sunseal · Kapitel 8: das Moordorf Schilfgrund, Haus Hohenlicht, die Siegelwerkstatt, Figuren, Musik und der Kampf im Festsaal
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach markt.js, vor vergabe.js).
// Hier steht nur, was man sieht und hört. Die Geschichte („Die Vergabe“) steht in js/vergabe.js.

/* ---------- Karten ---------- */
// Schilfgrund: Häuser auf Pfählen, dazwischen Bohlenwege (ù). Unten geht es zurück ins Irrmoor
MAPS.schilfgrund={name:'Schilfgrund',bg:'moor',lv:10,rows:[
  'TTTTTTTTTTTTTTTTTTTTTTTT',
  'TT~~~~qqq~~~~~~qq~~~~~TT',
  'T~~RRRRq~~~~~~~RRRR~~~~T',
  'T~~HHHH~~~~~~~~HHHH~~~~T',
  'T~~HDHH~~~qq~~~HHDH~~~~T',
  'T~~ùùùùùùùùùùùùùùùùùù~~T',
  'T~q~~~~~~~ùù~~~~~~~ù~~qT',
  'T~~~~~~~~qùù~~~~~~~ù~~~T',
  'T~RRRR~~..ùù..~~~~~ùù~~T',
  'T~HHHH~....,...~RRRRù~~T',
  'T~HHDH~....,...~HHHHù~~T',
  'T~ùùùùù....,...~HDHHù~~T',
  'T~~~~q.....,....ùùùùù~qT',
  'TT~~~~q....,...q~~~~~~~T',
  'T~~~~qqq...,..qq~~~~q~~T',
  'TTq~~~qq...,..qqq~~~~~TT',
  'TTTTTTTTTTT,TTTTTTTTTTTT'],
  exits:[{x:11,y:16,to:'moor',tx:16,ty:1}]};
OUTDOOR.add('schilfgrund');ORT_IMMER.add('schilfgrund');
GB_STIL.schilfgrund={dach:['moos'],wand:['#8a765a','#5e4e3a','#a08c6c'],balken:'#3a2c20',bretter:1};
LI_ORT.schilfgrund=LI_ORT.moor;WE_ORT.schilfgrund=WE_ORT.moor;
// Haus Hohenlicht: links hinter der Wand die Küche, rechts der Festsaal. Gäste kommen von vorn, Kael kommt von hinten
MAPS.hohenlicht={name:'Haus Hohenlicht',bg:'hohenlicht',lv:16,rows:ssRaum(26,4).map((z,y)=>y>3&&y<12&&y!==9?z.slice(0,8)+'Ł'+z.slice(9):z),exits:[{x:4,y:12,to:'sonnenseite',tx:16,ty:1}]};
MAPS.siegelwerk={name:'Siegelwerkstatt',bg:'stadt',lv:10,rows:ssRaum(17,8),exits:[{x:8,y:12,to:'domviertel',tx:13,ty:5}]};
for(const k of['hohenlicht','siegelwerk'])ORT_IMMER.add(k);
Object.assign(SOLL_LV,{schilfgrund:10,hohenlicht:16,siegelwerk:10});
Object.assign(KG_KARTE,{schilfgrund:'moor',hohenlicht:'hohenlicht',siegelwerk:'stadt'});
Object.assign(WMN,{schilfgrund:'Schilfgrund',hohenlicht:'Haus Hohenlicht',siegelwerk:'Siegelwerkstatt'});
Object.assign(WELT_ZU,{schilfgrund:'moor',hohenlicht:'stadt',siegelwerk:'stadt'});
NO_TRAVEL.hohenlicht='Erst hinaus aus dem Haus.';
LI_ORT.hohenlicht={art:'innen',t:['#ffe8c0','#b0a0c0'],kante:['255,220,150',.7],radius:[110,'255,214,140',.5]};
LI_ORT.siegelwerk={art:'innen',t:['#ffe4c0','#9c98b8'],kante:['255,206,140',.7],radius:[92,'255,206,130',.5]};

// Der Bohlenweg im Norden des Irrmoors. Mit Siegel sieht Kael dort nur Schilf
// Der Weg ist da, sobald Kael ohne Siegel im Moor ist (nicht im Epilog, nicht auf dem Weg des Lichts)
function k8Moordorf(){if(!S||S.tt||S.rb||S.seal)return false;const f=S.flags;return S.chap>=2&&!f.lichtWeg&&!f.endA&&!(f.endB&&!f.route)}
{const R0=MAPS.moor.rows,R1=R0.map((z,y)=>y===0?z.slice(0,16)+'ù'+z.slice(17):z),E0=MAPS.moor.exits,E1=[...E0,{x:16,y:0,to:'schilfgrund',tx:11,ty:15}],da=()=>k8Moordorf();
 Object.defineProperty(MAPS.moor,'rows',{configurable:true,enumerable:true,get:()=>da()?R1:R0});
 Object.defineProperty(MAPS.moor,'exits',{configurable:true,enumerable:true,get:()=>da()?E1:E0})}

/* ---------- Böden und Wände ---------- */
{
  const R=k=>k.map(lsC),ma=R(['#e4dcd0','#dcd2c4','#c4b4a8','#bcaa9e']),mf=lsC('#a08e86'),ad=lsC('#d0c2b4');
  lsArt('hhboden',1,(x,y)=>{const i=x>>4,j=y>>4;if(x%16===15||y%16===15)return mf;if(lsRausch(x*2,y*2,26,1301)>.74)return ad;return ma[((i+j)&1)*2+(lsRnd(i,j,1302)>.5?1:0)]},{ruhig:1});
  // Weiße Wand mit goldenen Rahmen: alles hier ist hell, und nichts davon ist warm
  const w=R(['#f4eee2','#ece4d4']),go=lsC('#d8aa48'),gd=lsC('#a87c28'),so=R(['#d8ccb8','#b8a890']);
  lsArt('hhwand',9,(x,y)=>lsHell(lsC('#2e2432'),.9+.2*lsRausch(x,y,8,1303)),{hoch:14,ruhig:1,lippe:'#ffe48a',
    wand:(x,y,t,h)=>{const a=x%32;return t<1?go:t===10?go:t>10?a%16===0?so[1]:so[0]:(a===4||a===27)&&t>1&&t<9||(t===2||t===8)&&a>4&&a<27?(a===27||t===8?gd:go):lsHell(w[(x>>2)&1],1.03-.1*t/h)}});
  LS_KARTE.schilfgrund={',':'weg'};
  LS_KARTE.hohenlicht={Ł:'hhwand',ł:'hhboden'};LS_KARTE.siegelwerk={Ł:'sswandt',ł:'ssturmboden'};
  // Küchenfliesen links, langer roter Läufer unter der Tafel
  LS_NACH.hohenlicht=t=>{for(let y=64;y<192;y+=8)for(let x=16;x<128;x+=8){t.fillStyle='#4a4448';t.fillRect(x,y,8,8);t.fillStyle=(x+y)/8%2?'#a89c90':'#978b82';t.fillRect(x,y,7,7);t.fillStyle='#bcb0a2';t.fillRect(x,y,7,1)}
    t.fillStyle='#3a1018';t.fillRect(158,92,196,62);t.fillStyle='#8a1a2a';t.fillRect(159,93,194,60);t.fillStyle='#e0a92c';for(const y of[96,149])t.fillRect(162,y,188,1);for(const x of[162,349])t.fillRect(x,96,1,54);
    for(let x=170;x<344;x+=12)for(const y of[101,143]){t.fillStyle='#c84a50';t.fillRect(x,y,3,3);t.fillStyle='#e0a92c';t.fillRect(x+1,y+1,1,1)}};
}
OS_BODEN.schilfgrund=[];

/* ---------- Dinge ---------- */
{const K='#1a1020';
const topf=(R,x,y,c,h)=>{R(x-1,y-1,8,7,K);R(x,y,6,5,c);R(x,y,2,5,h)};
Object.assign(ORT_BILD,{
  // Zwei Pfosten, dazwischen Laternen an einer Schnur, vier Felder breit. An jeder hängt ein Holztäfelchen mit einem Namen. e.aus: tagsüber
  mdlaternen(R,x,y,e){const n=e.nacht;R(x,y-18,4,33,K);R(x+1,y-17,2,31,'#7a5a3c');R(x+60,y-18,4,33,K);R(x+61,y-17,2,31,'#7a5a3c');
    for(let i=0;i<57;i++)R(x+4+i,y-16+Math.sin(i/57*3.14)*5,1,1,'#d8c8a0');
    for(let i=0;i<5;i++){const a=x+8+i*11,b=y-13+(Math.sin((i+.7)/5.4*3.14)*5|0),f=Math.floor(now/240+i*3)%6;R(a,b,7,8,K);R(a+1,b+1,5,6,n?(f?'#ffd070':'#ffe8a0'):'#8aa8a0');R(a+1,b+1,2,3,n?'#fff6d0':'#c0d8d0');R(a+1,b-1,5,1,'#5a4a3a');R(a,b+9,7,4,K);R(a+1,b+10,5,2,'#c89a62');if(n)hsSchein(a+3,b+4,13,'#ffc860',.2+.04*Math.sin(now/400+i))}},
  // Torf zum Trocknen
  mdtorf(R,x,y){R(x,y+13,17,3,'rgba(0,0,0,.3)');for(let j=0;j<4;j++)for(let i=0;i<4-(j>>1);i++){const a=x+(j&1)*2+i*4+(j>>1)*1,b=y+9-j*4;R(a-1,b-1,6,6,K);R(a,b,4,4,(i+j)%2?'#5a4030':'#6a4c38');R(a,b,4,1,'#8a6a50')}},
  // Aalreuse
  mdreuse(R,x,y){R(x,y+13,17,2,'rgba(0,0,0,.28)');for(let i=0;i<15;i++){const h=4+i*.45|0;R(x+i,y+9-h/2-1,1,h+2,K);R(x+i,y+9-h/2,1,h,i%3?'#b08a54':'#7a5a34')}R(x+14,y+4,2,10,'#d8b070');R(x+5,y+8,6,1,'#4a5a50')},
  // Ein gedeckter Tisch mit vier umgedrehten Schüsseln, zwei Felder
  mdtisch(R,x,y){R(x,y+13,32,3,'rgba(0,0,0,.3)');for(const a of[2,27]){R(x+a,y+5,4,10,K);R(x+a+1,y+5,2,9,'#6a4a30')}R(x-1,y-2,34,9,K);R(x,y-1,32,6,'#9a7048');R(x,y-1,32,1,'#c09468');for(let i=0;i<4;i++){R(x+3+i*7,y-4,7,5,K);R(x+4+i*7,y-3,5,3,'#c8b89a');R(x+5+i*7,y-4,3,1,'#e8dcc0')}},
  // Die Tafel im Festsaal, zehn Felder. e.gang 0 bis 4: was schon aufgetragen ist; 4 die Landkarte aus Marzipan. e.leer: nur noch der Rest danach
  hhtafel(R,x,y,e){const b=160,G=e.gang||0;R(x,y+13,b,4,'rgba(8,8,20,.4)');R(x-2,y-5,b+4,19,K);R(x-1,y-4,b+2,10,'#fbf8f2');R(x-1,y+6,b+2,7,'#d8d0dc');for(let i=0;i<b;i+=8){R(x+i,y+7,3,6,'#ece6f0');R(x+i+3,y+12,5,1,'#b8aec4')}R(x-1,y+5,b+2,1,'#e0a92c');
    for(const a of[0,1,2,4,6,8,9]){const X=x+a*16+4;R(X-1,y-4,10,5,K);R(X,y-3,8,3,'#e4e8f4');R(X,y-3,8,1,'#ffffff');
      const da=G>=1&&a<3||G>=2&&a>=2&&a<5||G>=3&&a>5;if(da&&!e.leer)R(X+2,y-3,4,2,a<2?'#d8a040':a<5?'#a8c0d0':'#8a4a2a');R(X+10,y-6,2,5,'#c8d0e4');R(X+10,y-7,2,2,'#8a2434')}
    for(const a of[54,104]){R(x+a,y-16,2,13,K);R(x+a-4,y-14,10,1,'#e0a92c');for(const d of[-4,0,5]){R(x+a+d,y-19,2,5,'#f8f4e8');R(x+a+d,y-21-(Math.floor(now/170+a+d)%2),2,2,'#ffc848')}R(x+a-3,y-4,8,2,'#c8901c');hsSchein(x+a+1,y-18,20,'#ffd080',.16)}
    if(G>=4){const X=x+62,Y=y-10;R(X-2,Y-1,38,15,K);R(X-1,Y,36,12,'#c8d0e4');R(X-1,Y,36,1,'#ffffff');R(X+1,Y+1,32,9,'#e8d8a0');
      if(!(e.weg&1)){R(X+2,Y+2,11,7,'#8ab058');R(X+3,Y+4,4,2,'#5a7a38');R(X+8,Y-1,3,4,'#d8a870');R(X+8,Y-2,3,1,'#7a4a2a')}
      if(!(e.weg&2)){R(X+14,Y+1,8,8,'#f4f0ec');R(X+16,Y-3,4,5,'#e4dce4');R(X+17,Y-5,2,3,'#ffffff')}
      if(!(e.weg&4)){R(X+23,Y+2,9,7,'#e4bca8');R(X+25,Y-2,5,5,'#f4e8dc');R(X+26,Y-4,3,2,'#b05a4a')}
      R(X+12,Y+8,3,2,'#6a4a30')}},
  // Anrichte in der Küche, drei Felder. e.n Teller stehen bereit
  hhanrichte(R,x,y,e){R(x,y+13,48,3,'rgba(8,8,20,.35)');R(x-1,y-3,50,18,K);R(x,y-2,48,6,'#d8cdbc');R(x,y-2,48,1,'#ffffff');R(x,y+4,48,10,'#7a4a2c');for(const a of[1,17,33]){R(x+a,y+5,14,8,'#a8703e');R(x+a+6,y+8,2,1,'#ffe48a')}
    for(let i=0;i<(e.n||0);i++){const a=x+3+i*11;R(a-1,y-6,11,6,K);R(a,y-5,9,4,'#e4e8f4');R(a+2,y-6,5,3,['#d8a040','#a8c0d0','#8a4a2a','#8ab058'][i])}},
  // Werkbank: winzige Siegel auf blauem Tuch, drei Felder
  swbank(R,x,y,e){R(x,y+13,48,3,'rgba(8,8,20,.35)');for(const a of[2,42]){R(x+a,y+4,4,11,K);R(x+a+1,y+4,2,10,'#6a4a30')}R(x-1,y-5,50,12,K);R(x,y-4,48,8,'#8a6440');R(x,y-4,48,1,'#c0925c');R(x+3,y-3,34,6,'#34466e');
    for(let j=0;j<2;j++)for(let i=0;i<8;i++){const a=x+5+i*4,b=y-3+j*3;R(a,b,2,2,'#c8d0e4');R(a,b,1,1,(now/120+i*3+j*5|0)%40===0?'#ffffff':'#f0f4ff')}R(x+40,y-7,2,6,'#c8ccd8');R(x+38,y-9,6,3,'#5a5c6c')},
  // Regal voll fertiger Siegel, drei Felder. e.halb: nur noch die Haken
  swregal(R,x,y,e){R(x-1,y-22,50,37,K);R(x,y-21,48,35,'#5a4230');for(let j=0;j<3;j++){const b=y-18+j*11;R(x+1,b+8,46,2,'#8a6440');for(let i=0;i<7;i++){const a=x+4+i*6;R(a+1,b-1,2,2,'#b8a080');if(e.halb)continue;const r=j===2?2:4;R(a,b+1,r+1,r+1,'#6a7086');R(a,b+1,r,r,'#d8e0f0');R(a+(r>>1)-1,b+(r>>1),1,1,'#e0a92c')}}},
  // Der Ofen mit dem Schmelztiegel, zwei Felder
  swofen(R,x,y){R(x,y+13,32,3,'rgba(8,8,20,.35)');R(x-1,y-20,34,35,K);R(x,y-19,32,33,'#7a7480');for(let j=0;j<6;j++)for(let i=0;i<4;i++)R(x+1+i*8-(j&1)*3+(j&1?3:0),y-18+j*5,7,4,(i+j)%3?'#8a8490':'#958f9c');R(x+6,y-6,20,17,K);const u=Math.floor(now/130)%3;R(x+8,y+2-u,16,8+u,'#ff7a28');R(x+11,y+4-u,10,6+u,'#ffd050');R(x+10,y-5,12,6,'#3a3844');R(x+11,y-5,10,2,'#f0f4ff');hsSchein(x+16,y+4,26,'#ff9a40',.2)},
  // Dienstbotentür an der Rückseite von Haus Hohenlicht
  k8hinten(R,x,y,e){R(x,y-13,17,29,K);R(x+1,y-12,15,27,'#8a8478');R(x+3,y-10,11,25,K);R(x+4,y-9,9,24,e.auf?'#ffd890':'#7a5030');if(!e.auf){for(const a of[3,6])R(x+4+a,y-9,1,24,'#5a3820');R(x+11,y+2,1,2,'#ffe48a')}else hsSchein(x+8,y+3,20,'#ffd080',.25);R(x+5,y-16,7,3,K);R(x+6,y-15,5,2,'#ffd070')},
  // Kisten mit den kleinen Siegeln, im Licht des Schachts
  swkisten(R,x,y){R(x,y+13,33,3,'rgba(8,8,20,.35)');for(const[a,b]of[[0,0],[16,0],[8,-13]]){R(x+a,y+b,16,15,K);R(x+a+1,y+b+1,14,13,'#a07848');R(x+a+1,y+b+1,14,2,'#c89a62');R(x+a+1,y+b+7,14,1,'#6a4a2c');R(x+a+5,y+b+4,6,6,'#e8dcc0');R(x+a+7,y+b+6,2,2,'#3a3040')}},
  // Severus' Liste auf dem Tisch
  k8liste(R,x,y,e){R(x+1,y-1,14,14,K);R(x+2,y,12,12,'#f6ecd0');for(let i=0;i<4;i++)R(x+4,y+2+i*2,i%2?6:8,1,'#7a6a5a');R(x+9,y+9,4,4,'#b82a34');R(x+10,y+10,1,1,'#ff8a80')}
});
for(const k of['mdlaternen','k8hinten','k8liste'])LI_FLACH.add(k);
Object.assign(LI_DING,{hhtafel:[90,'255,214,140',80,-14,.6],swofen:[60,'255,160,80',16,2,.5]});
}

/* ---------- Figuren ---------- */
Object.assign(LK,{
  theodora:{hair:'#e4dccc',hs:'long',fem:1,skin:'#f4dcc8',a:{t:'robe',c:'#f0e6d4',trim:'#e0a92c',sash:'#8a1a2a'},w:{t:'schwert',c:'#e4ecf8'}},
  k8wache:{hair:'#5a4030',hs:'short',skin:'#ecc4a0',a:{t:'platte',c:'#e4dccc',tab:'#e0a92c',trim:'#8a1a2a'},h:{t:'helm',c:'#e8e0d0'},w:{t:'speer'},legs:'#4a3a40'},
  k8koechin:{hair:'#c86a3a',hs:'long',fem:1,skin:'#f0bc98',a:{t:'robe',c:'#7a8a9a',trim:'#f0ece4'}},
  k8silber:{hair:'#4a4048',hs:'short',beard:'#4a4048',skin:'#dcac84',a:{t:'leder',c:'#5a4a44'},legs:'#3a3440',w:{t:'hammer',c:'#c8ccd8'}},
  mdfenna:{hair:'#e8e4dc',hs:'long',fem:1,skin:'#dcb490',a:{t:'robe',c:'#5a6a4a',trim:'#c8b078',sash:'#8a5a3a'},w:{t:'stock',c:'#7a5a3c'}},
  mdonno:{hair:'#8a5a34',hs:'short',beard:'#8a5a34',skin:'#d8a47c',a:{t:'tunic',c:'#6a5a44',bare:1},legs:'#3a3a34'},
  mdtjark:{hair:'#3a3430',hs:'short',skin:'#cc9c78',a:{t:'tunic',c:'#3a5a5a'},legs:'#4a4438',h:{t:'hut',c:'#8a7a4a'}},
  mdimke:{hair:'#a85a34',hs:'long',fem:1,skin:'#f0c4a4',a:{t:'robe',c:'#7a5a6a',trim:'#d8c8a0'},w:{t:'korb'}},
  mdokko:{hair:'#c8c4c0',hs:'bald',beard:'#c8c4c0',skin:'#d8ac88',a:{t:'tunic',c:'#5a4a5a'},legs:'#3a3a44'},
  mdpelle:{child:1,hair:'#d8a050',hs:'short',skin:'#f0c8a4',a:{c:'#6a8a4a'},legs:'#4a3a2a'}});
Object.assign(NF,{
  theodora:{f:'dutt',auge:'schmal',iris:'#8a9ab8',alt:1,krause:'#ffffff',kette:'#e0a92c'},
  k8wache:{f:'kurz',auge:'klar',iris:'#5a6a7a',breit:1},
  k8koechin:{f:'dutt',auge:'klar',iris:'#4a7a5a',breit:2,freck:1,schuerze:'#f6f0e4'},
  k8silber:{f:'kurz',bart:'kurz',auge:'klein',iris:'#5a4a3a',breit:1,schuerze:'#8a6a4a'},
  mdfenna:{f:'mittel',auge:'klar',iris:'#5a8a6a',alt:2,hut:'kopftuch'},
  mdonno:{f:'wirr',bart:'voll',auge:'rund',iris:'#6a5a3a',breit:2},
  mdtjark:{f:'kurz',auge:'schmal',iris:'#4a6a6a',stoppel:1},
  mdimke:{f:'zoepfe',auge:'rund',iris:'#6a8a4a',freck:1,schuerze:'#d8ccb0'},
  mdokko:{f:'glatze',bart:'lang',auge:'klein',iris:'#7a8a9a',alt:2},
  mdpelle:{f:'wirr',auge:'rund',iris:'#5a7a4a',freck:1}});
for(const k of['theodora','k8wache','k8koechin','k8silber','mdfenna','mdonno','mdtjark','mdimke','mdokko','mdpelle'])nfAnmelden(k);
Object.assign(PORT,{'Herzogin Theodora':'theodora',Hauswache:'k8wache','Köchin Hildburg':'k8koechin',Silberschmied:'k8silber',Fenna:'mdfenna',Onno:'mdonno',Tjark:'mdtjark',Imke:'mdimke',Okko:'mdokko',Pelle:'mdpelle',Almut:'almut'});

/* ---------- Kampfhintergrund: der Festsaal ---------- */
LI_KAMPF.hohenlicht={...LK_TAG,schein:[[160,20,170,'255,220,140',.24]],strahl:null};
KG_AMB.hohenlicht={n:12,col:['#fff0c0','#e8d0a0'],vy:[3,8],vx:[-3,3],sz:[1,1]};
KG_BILD.hohenlicht=K=>{
  const R=K.R;K.flaeche(0,0,320,98,(x,y)=>y<4?'#e0a92c':x%64<3?'#e0a92c':(x%64===8||x%64===58)&&y>12&&y<78?'#d8aa48':(y===12||y===78)&&x%64>8&&x%64<58?'#d8aa48':lsRausch(x,y,30,1311)>.6?'#efe6d6':'#e8decc');
  for(const x of[74,202]){R(x,14,44,66,'#1a1020');R(x+2,16,40,62,'#1c2850');R(x+21,16,2,62,'#e8dcc0');R(x+2,44,40,2,'#e8dcc0');for(let i=0;i<9;i++)R(x+4+lsRnd(i,x,1312)*36|0,18+lsRnd(i,x,1313)*50|0,1,1,'#ffffff');R(x-5,10,10,72,'#8a1a2a');R(x+39,10,10,72,'#8a1a2a');R(x-3,10,2,72,'#c04a54');R(x+41,10,2,72,'#c04a54')}
  R(0,82,320,16,'#d0c2ac');R(0,82,320,2,'#e0a92c');R(0,96,320,3,'#7a6a58');
  // Kronleuchter
  R(159,0,2,14,'#8a5c10');R(136,14,48,3,'#e0a92c');for(let i=0;i<7;i++){R(137+i*7,8,3,6,'#f8f4e8');R(138+i*7,5,1,3,'#ffc848')}
  K.flaeche(0,99,320,185,(x,y)=>{const t=(y-94)/86,v=Math.floor(Math.log(1+(y-98)*.16)*4),u=Math.floor((x-160)/(18+t*34)+50);return(u+v)&1?'#c4b4a8':'#e4dcd0'});
  // umgestürzte Tafel ganz hinten
  R(18,90,86,13,'#1a1020');R(19,91,84,8,'#fbf8f2');R(19,99,84,3,'#c8bccc');for(let i=0;i<5;i++)R(26+i*16,88,8,3,'#c8d0e4')};
BBG.hohenlicht=BBG.dom;

/* ---------- Musik ---------- */
/* schilfgrund  drei Töne auf einem Rohr, dazwischen viel Luft
   hohenlicht   das Menuett der Sonnenseite, ohne die falsche Note. Es klingt dadurch schlimmer */
{const alt=mkTracks;mkTracks=function(){const T_=alt(),c=chs('Dm:8 F:8 C:8 Dm:8 Bb:8 F:8 Gm:8 Dm:8'),m='D5:3 F5:1 E5:2 D5:2 C5:3 A4:1 C5:4 E5:3 G5:1 E5:2 C5:2 D5:6 .:2 F5:3 D5:1 Bb4:4 A4:3 C5:1 F5:4 G5:2 F5:2 D5:2 E5:2 D5:6 .:2';
  T_.schilfgrund={bpm:76,loop:1,v:[V('lead',{w:'sine',vol:.1,fx:1,vib:1},sq(m)),V('arp',{w:'triangle',vol:.026,fx:1},arpV(c,'0 2 1 2',4)),V('pad',{vol:.014,cut:620,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.1},bassV(c,'0:8'))]};
  const d=chs('Dm:6 A:6 Bb:6 F:6 Gm:6 Dm:6 A:6 Dm:6'),h='D5:2 F5:1 A5:1 G5:1 F5:1 E5:2 A5:2 E5:2 F5:2 D5:1 F5:1 Bb5:1 A5:1 A5:2 F5:2 C5:2 Bb4:2 D5:1 G5:1 F5:2 E5:2 F5:1 E5:1 D5:2 C#5:2 E5:1 A5:1 G5:1 E5:1 D5:4 .:2';
  T_.hohenlicht={bpm:92,loop:1,v:[V('lead',{w:'triangle',vol:.085,fx:1},sq(h)),V('arp',{w:'square',vol:.014,fx:1},arpV(d,'0 2 4 2 4 2',4)),V('bass',{w:'triangle',vol:.11},bassV(d,'0:2 7:2 7:2')),V('pad',{vol:.014,cut:800,fx:1},padV(d))]};
  T_.siegelwerk=T_.domviertel||T_.stadt;return T_}}
