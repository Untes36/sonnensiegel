// Sunseal · Das Domviertel: Karte, Durchgang, Siegelwerkstatt von außen, Kerzen, Novizengarten, Figuren und Musik
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach handwerk.js, vor domviertel.js).
// Hier steht nur, was man sieht und hört. Die Geschichte vom Zettel steht in js/domviertel.js.

/* ---------- Karte ---------- */
// Oben in der Mitte die Siegelwerkstatt, links das Kerzenhaus, rechts die Pilgerherberge. Links unten der Novizengarten, davor der Lichtschacht zum Schlafsaal. Unten geht es in die Stadt
MAPS.domviertel={name:'Domviertel',bg:'stadt',lv:10,rows:[
  '############################',
  '#ffffffffRRRRRRRRRffffffFFf#',
  '#fRRRRRffHHHHHHHHHffRRRRRff#',
  '#fHHHHHffHHHHHHHHHffHHHHHff#',
  '#fHHDHHffHHHHDHHHHffHHDHHff#',
  '#ffffffffffff,,ffffffffffff#',
  '#ffffffffffff,,ffffffffffff#',
  '#ff,,,,,,,,,,,,,,,,,,,,,,ff#',
  '#ff,,,,,,,,,,,,,,,,,,,,,,ff#',
  '#ffffffffffff,,ffffffffffff#',
  '#fF......Ffff,,ffFFFFFFFfff#',
  '#f........fff,,ffffffffffff#',
  '#f........fff,,ffffffffffff#',
  '#fF......Ffff,,ffFFFFFFFfff#',
  '#ffffffffffff,,ffffffffffff#',
  '#ffffffffffff,,ffffffffffff#',
  '#ffffffffffff,,ffffffffffff#',
  '#############,,#############'],
  exits:[{x:13,y:17,to:'stadt',tx:5,ty:1},{x:14,y:17,to:'stadt',tx:6,ty:1}]};
OUTDOOR.add('domviertel');SOLL_LV.domviertel=10;KG_KARTE.domviertel='stadt';WMN.domviertel='Domviertel';WELT_ZU.domviertel='stadt';
GB_STIL.domviertel={dach:['schiefer'],je:{2:'blau',9:'schiefer',20:'blau'},wand:['#dcdae0','#aeaab8','#f4f2f6'],balken:'#6a6478',stein:1};
LI_ORT.domviertel=LI_ORT.stadt;WE_ORT.domviertel={w:WE_TAL};LS_KARTE.domviertel={',':'pracht',F:'stein'};
LS_NACH.domviertel=osBeete('domviertel');// diese Karte kommt erst nach ortsbild.js dazu, darum ohne OS_BODEN

/* ---------- Der Durchgang in Aurenhall ---------- */
// Zwischen dem Torbogen der Handwerker und dem Turm der Kathedrale führt ein schmaler Weg nach hinten
{const r=MAPS.stadt.rows;r[0]='##ff#ff#'+r[0].slice(8);for(const y of[1,2])r[y]=r[y].slice(0,7)+'##'+r[y].slice(9);
 for(const k of['gs_stadt','lichterfest'])if(MAPS[k].rows!==r)for(const y of[0,1,2])MAPS[k].rows[y]=r[y]}
osDing('dvtor',[6,42,64,62],(R,v,Z)=>{
  // Zwei helle Steinpfosten, dazwischen ein eiserner Bogen mit einer kleinen Sonne
  for(const x of[-3,33]){Z.block(x,-10,8,26,OS_HELL);R(x-1,-12,10,3,OS_HELL[2]);R(x-1,13,10,3,OS_HELL[0])}
  for(let i=0;i<=36;i++){const y=-12-Math.sin(i/36*Math.PI)*8|0;R(1+i,y-1,1,3,'#1a1020');R(1+i,y,1,1,'#7a7690')}
  Z.kugel(19,-20,5,5,OS_GOLD);for(let i=0;i<8;i++){const a=i*Math.PI/4;R(19+Math.cos(a)*7|0,-20+Math.sin(a)*7|0,1,1,'#f0c850')}
},{flach:1});
Object.assign(ORT_BILD,{
  dvtorlicht(R,x,y){for(const a of[-1,35]){const u=Math.floor(now/170+a)%2;R(x+a,y-17,3,5,'#f6ecd0');R(x+a,y-19-u,2,3,'#ffc040');R(x+a+1,y-20-u,1,1,'#fff4c0');hsSchein(x+a+1,y-17,12,'#ffc860',.16)}}
});
for(const k of['stadt','gs_stadt','lichterfest']){OS_ZIER[k]=[...(OS_ZIER[k]||[]),['dvtor',5,2,{tief:.5}],['dvtorlicht',5,2,{tief:.52}]];delete osZierBau[k]}

/* ---------- Die Siegelwerkstatt ---------- */
// Das große Siegel aus Stein über der Tür. Daneben zwei Halbsäulen
osDing('dvsiegel',[52,30,120,50],(R,v,Z)=>{
  for(const x of[-10,18]){Z.block(x,-16,6,32,OS_HELL);R(x-1,-18,8,3,OS_HELL[2]);R(x-1,13,8,3,OS_HELL[0])}
  // flache Scheibe: Steinrand, Goldring, Sonne mit zwölf Strahlen, in der Mitte das Auge des Siegels
  for(let y=-11;y<=11;y++)for(let x=-11;x<=11;x++){const d=Math.hypot(x,y);if(d>11.2)continue;const w=(Math.atan2(y,x)/Math.PI*6+24)%1,s=Math.abs(w-.5)*2;
    const c=d>9.4?(y<-2?OS_HELL[2]:y>5?OS_HELL[0]:OS_HELL[1]):d>8.2?'#8a5c10':d<2?'#fff4c0':d<3.6?'#a86a10':d<4.6?'#ffe48a':s>.15+(d-4.6)*.24?'#5a4a78':'#f0c850';R(8+x,-11+y,1,1,c)}
},{flach:1});
Object.assign(ORT_BILD,{
  // Hinter den Fenstern brennt immer Licht. Alle paar Sekunden schlägt dort jemand auf Silber
  dvlicht(R,x,y,e){const schlag=Math.max(0,1-(now%2600)/420);
    for(let j=1;j<4;j++)for(let i=0;i<9;i++){if(i>2&&i<6&&j>1)continue;const o=j===3?3:5,a=x+i*16+5,b=y+j*16+o,k=.62+.12*Math.sin(now/430+i*2+j)+(i%3===1?schlag*.3:0);
      g.globalAlpha=Math.min(1,k);R(a,b,6,5,i%3===1&&schlag>.2?'#ffe8b0':'#f0a848');g.globalAlpha=1;R(a+2,b,1,5,'#6a6478');R(a,b+2,6,1,'#6a6478')}
    for(const i of[1,7])hsSchein(x+i*16+8,y+56,24,'#ffb860',.09+.08*schlag)},
  // Kerzenbank, zwei Felder. e.v: wie viele brennen (0 bis 7)
  dvkerzen(R,x,y,e){R(x-1,y+13,34,3,'rgba(0,0,0,.3)');R(x,y+4,32,10,'#1a1020');R(x+1,y+5,30,8,'#8a8698');R(x+1,y+5,30,2,'#cfccd8');const n=e.v??7;
    for(let i=0;i<7;i++){const h=3+i*5%4,u=Math.floor(now/160+i)%2,an=i*3%7<n;R(x+2+i*4,y+3-h,4,h+2,'#1a1020');R(x+3+i*4,y+4-h,2,h+1,'#f6ecd0');if(an){R(x+3+i*4,y+2-h-u,2,2,'#ffc040');R(x+3+i*4,y+1-h-u,1,1,'#fff4c0')}else R(x+3+i*4,y+3-h,1,1,'#3a3040')}
    if(n)hsSchein(x+16,y,20,'#ffc860',.03+.02*n)},
  // Große Sanduhr: eine Stunde Licht
  dvuhr(R,x,y){const k=(now/60000)%1;R(x,y+13,17,3,'rgba(0,0,0,.3)');R(x+1,y-14,14,29,'#1a1020');for(const a of[-13,11])R(x+2,y+a,12,3,'#b07c4a');for(const a of[-13,11])R(x+2,y+a,12,1,'#d8a468');for(const a of[2,12])R(x+a,y-10,2,21,'#8a5c34');
    for(let j=0;j<21;j++){const b=Math.max(1,Math.round(Math.abs(j-10)/10*4));R(x+8-b,y-10+j,b*2,1,j<10?(j>2+k*8?'#f0d080':'#a8c4d8'):(j>20-(1-Math.abs(1-k))*8?'#f0d080':'#a8c4d8'))}R(x+8,y-1,1,11,'#f0d080')},
  // Lichtschacht zum Schlafsaal der Novizen, zwei Felder. e.w: jemand steht darunter
  dvschacht(R,x,y,e){R(x-1,y,34,16,'#1a1020');R(x,y+1,32,14,'#b8b4c4');R(x,y+1,32,2,'#e4e0ec');R(x+3,y+4,26,9,'#1a1020');R(x+4,y+5,24,7,'#141c38');g.globalAlpha=.35+.1*Math.sin(now/900);R(x+6,y+8,20,4,'#5a80d8');g.globalAlpha=1;
    if(e.w){const z=now%4200<140,q=Math.sin(now/1700)>.6?1:0;R(x+12+q,y+6,8,6,'#e8c8a0');R(x+12+q,y+5,8,2,'#a8763e');if(!z){R(x+13+q,y+8,2,2,'#1a1020');R(x+17+q,y+8,2,2,'#1a1020')}else{R(x+13+q,y+9,2,1,'#1a1020');R(x+17+q,y+9,2,1,'#1a1020')}}
    for(let i=0;i<5;i++)R(x+7+i*5,y+4,1,9,'#7c7884');hsSchein(x+16,y+8,18,'#7a9cf0',.1)},
  // Die Gans im Korb. Sie heißt Prior
  dvgans(R,x,y,e){const h=Math.floor(now/900+e.x)%5===0?1:0,l=e.lang?6:0;R(x-1,y+13,19,3,'rgba(0,0,0,.3)');R(x+1,y+3,14,12,'#1a1020');R(x+2,y+4,12,10,'#a87444');for(let j=0;j<10;j+=3)R(x+2,y+4+j,12,1,'#7a4c2a');R(x+3,y-1,11,6,'#1a1020');R(x+4,y,9,5,'#f6f4f0');R(x+9,y+2,4,3,'#d4d0d8');
    R(x+2-l/2,y-10+h-l/2,5,12+l/2,'#1a1020');R(x+3-l/2,y-9+h-l/2,3,11+l/2,'#f6f4f0');R(x+1-l/2,y-12+h-l/2,6,5,'#1a1020');R(x+2-l/2,y-11+h-l/2,4,3,'#ffffff');R(x-1-l/2,y-10+h-l/2,3,2,'#f09030');R(x+3-l/2,y-10+h-l/2,1,1,'#1a1020')},
  // Schild über einer Tür. v 0: Kerze, 1: Muschel
  dvschild(R,x,y,e){R(x+2,y-15,12,11,'#1a1020');R(x+3,y-14,10,9,e.v?'#38587c':'#7a4c2a');R(x+3,y-14,10,1,'#ffffff55');if(e.v){R(x+5,y-12,6,4,'#f4e4c0');R(x+6,y-8,4,1,'#f4e4c0');for(const a of[6,8,10])R(x+a,y-12,1,4,'#c89a60')}else{R(x+7,y-10,2,4,'#f6ecd0');R(x+7,y-12,2,2,'#ffc040')}}
});
for(const k of['dvlicht','dvschild','dvtorlicht','dvschacht'])LI_FLACH.add(k);
OS_ZIER.domviertel=[['dvsiegel',13,4,{tief:-1}],['dvlicht',9,1,{tief:4.02}]];

/* ---------- Musik ---------- */
// Die ersten drei Töne sind der Pfiff: hoch, tief, ganz hoch
const DV_PFIFF=[659,494,784];
function dvPfeif(n=3){
  if(muted||!OPT.sfx)return;
  try{if(!audio())return;const c=AC.currentTime+.02;DV_PFIFF.slice(0,n).forEach((f,i)=>{const o=AC.createOscillator(),v=AC.createGain(),t=c+i*.24;o.type='sine';o.frequency.setValueAtTime(f*2*.97,t);o.frequency.linearRampToValueAtTime(f*2,t+.05);
    v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.09*VOL[OPT.sfx],t+.03);v.gain.exponentialRampToValueAtTime(.0001,t+(i===2?.42:.2));o.connect(v).connect(AC.destination);o.start(t);o.stop(t+.45)})}catch(e){}
}
{const alt=mkTracks;mkTracks=function(){const T_=alt(),c=chs('Em:4 C:4 G:4 D:4 Em:4 Am:4 C:4 D:4'),m='E5:1 B4:1 G5:2 E5:2 C5:2 D5:1 B4:1 D5:2 A4:3 .:1 E5:1 B4:1 G5:2 A5:2 E5:2 G5:1 E5:1 C5:2 D5:3 .:1';
  T_.domviertel={bpm:84,loop:1,v:[V('lead',{w:'triangle',vol:.075,fx:1,vib:1},sq(m)),V('arp',{w:'triangle',vol:.02,fx:1},arpV(c,'0 1 2 1',2)),V('bass',{w:'triangle',vol:.09},bassV(c,'0:4')),V('pad',{vol:.02,cut:900,fx:1},padV(c))]};return T_}}

/* ---------- Figuren ---------- */
Object.assign(LK,{
  dvwendelin:{child:1,hair:'#c89858',hs:'short',skin:'#f4d0ae',a:{c:'#7a8a58'},legs:'#5a4634'},
  dvwendelin2:{child:1,hair:'#c89858',hs:'short',skin:'#f4d0ae',a:{c:'#f0ece0'},legs:'#f0ece0'},
  dvemmeline:{child:1,hair:'#4a3024',hs:'long',fem:1,skin:'#e8c09c',a:{c:'#f0ece0'},legs:'#f0ece0'},
  dvjakob:{child:1,hair:'#a8482a',hs:'short',skin:'#f6d4b4',a:{c:'#f0ece0'},legs:'#f0ece0'},
  dvmechthild:{hair:'#8a8088',hs:'long',fem:1,skin:'#ecc8ac',a:{t:'robe',c:'#8a94ac',trim:'#e4e0d4'},h:{t:'kapuze',c:'#e4e0d4'}},
  dvkunigunde:{hair:'#a8a0a8',hs:'long',fem:1,skin:'#e8c0a0',a:{t:'leder',c:'#4c5468',trim:'#e0b84a'},legs:'#3a3a48'},
  dvlukas:{hair:'#6a4a30',hs:'short',skin:'#f0c8a4',a:{t:'robe',c:'#f2ead6',trim:'#e0a92c',sash:'#a83a3a'}},
  dvursel:{hair:'#d8d4d8',hs:'long',fem:1,skin:'#e4bc9c',a:{t:'robe',c:'#6a5a7a',trim:'#b0a0b8'},w:{t:'stock'}},
  dvtilman:{hair:'#7a5a34',hs:'short',beard:'#7a5a34',skin:'#dca880',a:{t:'tunic',c:'#5a7a6a'},cape:'#6a5a44',h:{t:'hut',c:'#8a6a44'},legs:'#4a4038'},
  dvapollonia:{hair:'#b86a34',hs:'long',fem:1,skin:'#f0c4a0',a:{t:'robe',c:'#a85a4a',trim:'#f0d8a0',sash:'#5a7a4a'}}});
Object.assign(NF,{
  dvwendelin:{f:'wirr',auge:'rund',iris:'#5a8a6a',freck:1},dvwendelin2:{f:'glatt',auge:'rund',iris:'#5a8a6a',freck:1},
  dvemmeline:{f:'zoepfe',auge:'klar',iris:'#6a4a3a'},dvjakob:{f:'kurz',auge:'rund',iris:'#4a7ab0',freck:1},
  dvmechthild:{f:'mittel',auge:'schmal',iris:'#5a6a8a',alt:1,hut:'schleier',band:'#8a94ac'},
  dvkunigunde:{f:'dutt',auge:'klar',iris:'#7a6a40',alt:1,schuerze:'#6a4a34'},
  dvlukas:{f:'tonsur',auge:'weich',iris:'#6a5a3a',breit:1},
  dvursel:{f:'dutt',auge:'klein',iris:'#6a7a9a',alt:2},dvtilman:{f:'kurz',auge:'weich',iris:'#5a4a3a',bart:'voll',hut:'filz'},
  dvapollonia:{f:'locken',auge:'rund',iris:'#4a7a5a',breit:1}});
for(const k of['dvwendelin','dvwendelin2','dvemmeline','dvjakob','dvmechthild','dvkunigunde','dvlukas','dvursel','dvtilman','dvapollonia'])nfAnmelden(k);
Object.defineProperty(PORT,'Wendelin',{configurable:true,enumerable:true,get:()=>dvNeu()?'dvwendelin2':'dvwendelin'});// ab dem nächsten Morgen in Weiß
Object.assign(PORT,{Emmeline:'dvemmeline',Jakob:'dvjakob','Schwester Mechthild':'dvmechthild','Schwester Kunigunde':'dvkunigunde','Bruder Lukas':'dvlukas',Ursel:'dvursel',Tilman:'dvtilman',Apollonia:'dvapollonia'});

/* ---------- Licht bei Nacht ---------- */
Object.assign(LI_DING,{dvkerzen:[50,'255,200,110',16,0,.75],dvschacht:[30,'130,160,255',16,8,.5],dvtorlicht:[40,'255,206,130',18,-14,.6]});
