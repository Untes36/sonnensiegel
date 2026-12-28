// Sunseal · Haus Morgensang: Karten, Möbel, Figuren, Kampfhintergrund, Musik und das Bild des Wiegenkinds
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach weidenau.js, vor morgensang.js).
// Hier steht nur, was man sieht und hört. Die Geschichte dazu („Drei Nächte“) steht in js/morgensang.js.

/* ---------- Karten ---------- */
MAPS.morgenhang={name:'Hang hinter den Gräbern',bg:'morgenhang',lv:15,rows:[
  'ZZZZZZZZZZZZZZZZZZZZ',
  'ZqqqqqqqqqqqqqqqqqqZ',
  'ZqqqqqRRRRRRRRqqqqqZ',
  'ZqZqqqHHHHHHHHqqqZqZ',
  'ZqqqqqHHHDHHHHqqqqqZ',
  'ZqqqqqqqqxqqqqqqqqqZ',
  'ZqqqqqqqqxqqqqqqqqqZ',
  'ZqZqqqqqqxqqqqqqqqqZ',
  'ZqqqqqqqqxqqqqqqqZqZ',
  'ZqqqqqqqqxqqqqqqqqqZ',
  'ZZqqqqqqqxqqqqqqqqqZ',
  'ZqqqqqqqqxqqqqqqqZZZ',
  'ZZqqZqqqqxqqqqqqqqqZ',
  'ZZZZZZZZZxZZZZZZZZZZ'],
  exits:[{x:9,y:13,to:'grab',tx:17,ty:2},{x:9,y:5,to:'morgensang',tx:9,ty:11}]};
// Ł Wand, ł Dielen. Drei Kammern nebeneinander, davor der Flur mit der Haustür
MAPS.morgensang={name:'Haus Morgensang',bg:'morgenhang',lv:15,rows:[
  'ŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁ',
  'ŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁŁ',
  'ŁłłłłłŁłłłłłłŁłłłłłŁ',
  'ŁłłłłłŁłłłłłłŁłłłłłŁ',
  'ŁłłłłłŁłłłłłłŁłłłłłŁ',
  'ŁłłłłłłłłłłłłłłłłłłŁ',
  'ŁłłłłłŁłłłłłłŁłłłłłŁ',
  'ŁłłłłłŁłłłłłłŁłłłłłŁ',
  'ŁŁŁŁŁŁŁłłłłłłŁŁŁŁŁŁŁ',
  'ŁŁŁŁŁŁŁłłłłłłŁŁŁŁŁŁŁ',
  'ŁŁŁŁŁŁŁłłłłłłŁŁŁŁŁŁŁ',
  'ŁŁŁŁŁŁŁłłłłłłŁŁŁŁŁŁŁ',
  'ŁŁŁŁŁŁŁŁŁłŁŁŁŁŁŁŁŁŁŁ'],
  exits:[{x:9,y:12,to:'morgenhang',tx:9,ty:6}]};
MAPS.tt_morgensang={name:'Haus Morgensang · vor zwanzig Jahren',bg:'morgenhang',lv:15,rows:MAPS.morgensang.rows,exits:[]};
OUTDOOR.add('morgenhang');IMMER_NACHT.add('morgenhang');ORT_IMMER.add('morgensang');ORT_IMMER.add('tt_morgensang');
for(const k of['morgenhang','morgensang','tt_morgensang']){SOLL_LV[k]=16;KG_KARTE[k]='morgenhang';WMN[k]=k==='morgenhang'?'Hang hinter den Gräbern':'Haus Morgensang'}
GB_STIL.morgenhang={dach:['schiefer'],wand:['#8a8494','#5c5668','#a8a2b4'],balken:'#2e2834',bretter:1};
LI_ORT.morgenhang={...LI_ORT.kessel,t:['#eaf0ff','#b4b8e4'],strahl:['170,190,255',.24,5],sonne:['190,200,255',.16],kante:['200,216,255',.8],radius:null};
LI_ORT.morgensang={art:'innen',t:['#c4cce8','#8a90bc'],kante:['180,204,255',.7],strahl:['170,196,255',.24,4],radius:[92,'190,206,255',.35]};
LI_ORT.tt_morgensang={art:'innen',t:['#ffe6c4','#a890b8'],kante:['255,206,140',.75],radius:[96,'255,206,140',.4]};
WE_ORT.morgenhang={immer:{nebel:.22},w:[[1,'nebel']]};WE_NEBEL.morgenhang='#a8b4d8';
NO_TRAVEL.morgensang='Erst hinaus aus dem Haus.';

// Hinter Grab sieben geht der Reif weiter. Der Weg nach Norden ist erst da, wenn Kael am Grab war.
{const R0=MAPS.grab.rows,R1=R0.map((z,y)=>y===0?z.slice(0,17)+'q'+z.slice(18):z),E0=MAPS.grab.exits,E1=[...E0,{x:17,y:0,to:'morgenhang',tx:9,ty:12}],da=()=>!!(S&&S.flags&&(S.flags.k7>=3||S.flags.k7End));
 Object.defineProperty(MAPS.grab,'rows',{configurable:true,enumerable:true,get:()=>da()?R1:R0});
 Object.defineProperty(MAPS.grab,'exits',{configurable:true,enumerable:true,get:()=>da()?E1:E0})}

/* ---------- Böden und Wände ---------- */
SOLID.add('Ł');
{
  const R=k=>k.map(lsC),di=R(['#6a5a56','#74625c','#5e504e','#7e6c64']),df=lsC('#352a30'),fl=lsC('#94a4c0');
  lsArt('mgdielen',1,(x,y)=>{const j=Math.floor(y/5),xx=x+(j%3)*13,i=Math.floor(xx/40);if(y-j*5===4||xx-i*40===39)return df;return lsHell(di[lsRnd(i,j,952)*4|0],.94+lsRausch(x*.25,y*3,4,953)*.13)});
  const pu=R(['#a8a0a8','#9c949e','#b2aab0']),ba=lsC('#3e3038'),bh=lsC('#64505a'),ho=R(['#54444c','#5e4c54','#4a3c46']);
  lsArt('mgwand',9,(x,y)=>lsHell(lsC('#2a2230'),.9+.2*lsRausch(x,y,8,951)),
    {hoch:13,ruhig:1,wand:(x,y,t,h)=>x%16<2?(x%16===0?bh:ba):t<2?bh:t>8?t===9?bh:lsHell(ho[lsRnd(x>>2,y>>4,954)*3|0],1.04-.25*t/h):lsHell(pu[lsRnd(x>>1,t,955)*3|0],1.04-.2*t/h),lippe:'#7a6470'});
  Object.assign(LS_BODEN,{Ł:'mgwand',ł:'mgdielen'});
  // Reif in den Ecken, nur heute
  LS_NACH.morgensang=(t,L)=>{for(let i=0;i<520;i++){const x=16+lsRnd(i,1,956)*288|0,y=30+lsRnd(i,2,956)*160|0;if(MAPS.morgensang.rows[y>>4][x>>4]!=='ł'||lsRausch(x,y,34,957)<.56)continue;t.fillStyle=i%4?'rgba(190,214,240,.55)':'#eef6ff';t.fillRect(x,y,i%3?2:1,1)}};
  // Vor dem Haus: Reif links und rechts der Spur
  LS_NACH.morgenhang=t=>{for(let i=0;i<900;i++){const y=74+lsRnd(i,1,958)*148|0,x=152+(lsRnd(i,2,958)-.5)*(34+(y-74)*.12)+Math.sin(y*.06)*5|0;t.fillStyle=i%4?'rgba(196,220,240,.5)':'#f0f8ff';t.fillRect(x,y,i%3?2:1,1)}};
}
{const alt=paint,F={Ł:'#2a2230',ł:'#6a5a56'};paint=function(t,ch,v){if(!F[ch])return alt(t,ch,v);t.fillStyle=F[ch];t.fillRect(0,0,16,16)}}

/* ---------- Möbel und Zeichen ---------- */
const k7Nacht=()=>!!(S&&S.k7t);
// Ein Fenster, drei Felder breit. e.zu: vernagelt · e.tote: so viele Augenpaare stehen draußen · e.ruhig: sie haben die Augen zu · e.kerze: die Gestalt mit der Kerze
function k7Fenster(R,x,y,e){
  y+=13;R(x-2,y-29,52,27,'#1a1020');R(x-1,y-28,50,25,'#5e4a52');R(x+1,y-26,46,21,'#0c1024');
  for(let j=0;j<21;j++)R(x+1,y-26+j,46,1,j<6?'#141a3c':j<12?'#1a2248':j<17?'#222c58':'#10142c');
  for(const[a,b]of[[6,2],[14,5],[29,1],[40,4],[36,8]])R(x+a,y-26+b,1,1,'#c8d4ff');
  if(e.kerze){// nur das Haar und die Flamme sind zu erkennen
    const f=Math.floor(now/170)%2;g.save();g.globalAlpha=.3;g.fillStyle='#ffb060';for(const q of[11,7]){g.beginPath();g.arc(x+30,y-13,q,0,7);g.fill()}g.restore();
    R(x+19,y-18,9,13,'#0a0814');R(x+20,y-21,7,6,'#0a0814');R(x+19,y-22,9,3,'#b8503a');R(x+18,y-20,2,10,'#a8442f');R(x+27,y-20,2,9,'#d06a48');
    if(e.kerze>1){R(x+30,y-11,2,5,'#d8d0c0');R(x+30,y-12,1,1,'#4a4050')}else{R(x+30,y-11,2,5,'#f4ecd8');R(x+30,y-14-f,2,3+f,'#ffc040');R(x+30,y-13,1,1,'#fff6c0')}}
  for(let i=0;i<(e.tote||0);i++){const a=x+3+(i*47%43),b=y-14+(i*5)%7,bl=(Math.floor(now/900)+i)%8===0;R(a-1,b-2,7,12,'#0a0c1e');R(a,b-4,5,4,'#0a0c1e');
    if(b+10>y-5)R(a-1,y-5,7,2,'#5e4a52');if(e.ruhig||bl){R(a,b-1,2,1,'#5a6498');R(a+3,b-1,2,1,'#5a6498')}else{R(a,b-2,1,2,'#e8e4ff');R(a+3,b-2,1,2,'#e8e4ff')}}
  R(x+1,y-5,46,3,'#7a626c');R(x+24-1,y-26,2,21,'#5e4a52');R(x+1,y-16,46,1,'#5e4a52');
  if(e.zu)for(const[b,s]of[[-24,3],[-17,-2],[-10,2]]){g.save();g.translate(x+24,y+b);g.rotate(s*.02);R(-27,-2,54,6,'#1a1020');R(-26,-1,52,4,'#7e6048');R(-26,-1,52,1,'#a8846a');for(const a of[-23,21])R(a,0,1,1,'#d8d8e4');g.restore()}
  // Der Schein der Kerze fällt durch die Ritzen
  if(e.zu&&e.kerze===1){const f=Math.floor(now/170)%2;g.save();g.globalAlpha=.22;g.fillStyle='#ffb060';for(const q of[17,12,7]){g.beginPath();g.arc(x+30,y-13,q,0,7);g.fill()}g.restore();R(x+20,y-20,8,3,'#c85a40');R(x+30,y-14-f,2,4+f,'#ffd860')}
  if(e.reif)for(let i=0;i<22;i++)R(x+1+(i*13)%46,y-26+(i*i*3)%22,1+i%2,1,'#dcecff');
}
const K7_HO=['#3a2a2c','#6e4e40','#96705a','#b8907a'];
Object.assign(ORT_BILD,{
  k7fenster:k7Fenster,
  // Die Wiege; e.kind: ein Bündel liegt darin. Sie schaukelt, solange das Kind da ist.
  k7wiege(R,x,y,e){const w=e.kind?Math.sin(now/700)*.07:0;R(x+1,y+13,15,3,'rgba(8,8,20,.4)');g.save();g.translate(x+8,y+14);g.rotate(w);
    R(-9,-3,18,3,'#1a1020');R(-8,-3,16,2,K7_HO[1]);R(-9,-12,18,10,'#1a1020');R(-8,-11,16,8,K7_HO[1]);R(-8,-11,16,1,K7_HO[3]);for(const a of[-5,-1,3])R(a,-10,1,7,K7_HO[0]);
    R(-10,-18,6,15,'#1a1020');R(-9,-17,4,13,K7_HO[2]);R(-9,-17,4,1,K7_HO[3]);
    if(e.kind){R(-5,-15,13,5,'#1a1020');R(-4,-14,11,4,'#f0e8dc');R(-4,-14,4,4,'#f4ccb0');R(-2,-13,1,1,'#3a2a2c');R(1,-13,6,1,'#c8a0a8')}else{R(-4,-12,11,2,'#120c18');R(-3,-12,4,1,'#c8dcf0')}g.restore()},
  // Tisch, drei Felder breit, noch gedeckt
  k7tisch(R,x,y,e){R(x-1,y+12,50,4,'rgba(8,8,20,.4)');for(const a of[2,42]){R(x+a,y+6,5,9,'#1a1020');R(x+a+1,y+6,3,8,K7_HO[0])}R(x-1,y-3,50,12,'#1a1020');R(x,y-2,48,8,K7_HO[2]);R(x,y-2,48,1,K7_HO[3]);R(x,y+6,48,2,K7_HO[0]);
    for(const a of[5,33]){R(x+a,y-1,10,6,'#1a1020');R(x+a+1,y,8,4,'#d8d8e0');R(x+a+2,y,6,2,e.warm?'#b0682c':'#4a4650');R(x+a-3,y,1,5,'#c0c6d2');R(x+a+11,y,1,5,'#c0c6d2')}
    R(x+21,y-9,5,10,'#1a1020');R(x+22,y-6,3,6,'#f0e8d8');if(e.warm){const f=Math.floor(now/170)%2;R(x+22,y-10-f,2,4+f,'#ffc040');R(x+22,y-9,1,1,'#fff6c0')}
    if(!e.warm)for(let i=0;i<14;i++)R(x+(i*17)%47,y-2+(i*5)%7,2,1,'#d8e8fa')},
  // Zusammengelegte Decken aus vielen Dörfern
  k7decken(R,x,y,e){const F=['#8a4a52','#5a6a8a','#8a7a4e','#4e7060'];for(let i=0;i<(e.eine?1:4);i++){const h=y+11-i*4,d=[0,1,-1,1][i];R(x+1+d,h-1,14,6,'#120c16');R(x+2+d,h,12,4,F[i]);R(x+2+d,h,12,1,adj(F[i],1.35));R(x+5+d,h+1,1,3,'#d8ccb0');R(x+10+d,h+1,1,3,'#d8ccb0')}},
  k7brief(R,x,y){const p=.5+.5*Math.sin(now/400);R(x+2,y+3,12,9,'#1a1020');R(x+3,y+4,10,7,'#f0e4c4');for(const b of[5,7])R(x+4,y+b,7,1,'#8a7a60');R(x+9,y+8,4,4,'#9a1628');R(x+10,y+9,1,1,'#ffd0c0');g.save();g.globalAlpha=p;R(x+8,y-5,1,5,'#ffffff');R(x+6,y-3,5,1,'#ffffff');g.restore()},
  // Bett, zwei Felder breit
  k7bett(R,x,y,e){R(x,y+13,32,3,'rgba(8,8,20,.4)');R(x-1,y-20,34,35,'#1a1020');R(x,y-19,32,8,K7_HO[2]);R(x,y-19,32,1,K7_HO[3]);R(x+1,y-11,30,8,'#e8e4ec');for(const a of[3,18]){R(x+a,y-10,11,6,'#ffffff');R(x+a,y-5,11,1,'#b4b0c4')}
    R(x+1,y-4,30,15,e.warm?'#7a3a4a':'#5a5672');R(x+1,y-4,30,3,'#d8d0dc');R(x+1,y-1,3,12,e.warm?'#9a5262':'#747090');R(x,y+11,32,3,K7_HO[1]);
    if(!e.warm)for(let i=0;i<20;i++)R(x+1+(i*11)%29,y-9+(i*7)%19,2,1,'#e8f2ff')},
  k7truhe(R,x,y){R(x,y+13,16,2,'rgba(8,8,20,.4)');R(x,y,16,14,'#1a1020');R(x+1,y+1,14,5,K7_HO[2]);R(x+1,y+1,14,1,K7_HO[3]);R(x+1,y+7,14,6,K7_HO[1]);R(x+6,y+5,4,4,'#c8a050')},
  k7herd(R,x,y,e){R(x-1,y-22,34,37,'#1a1020');R(x,y-21,32,35,'#6a6470');for(let j=0;j<5;j++)for(let i=0;i<4;i++)R(x+1+i*8-(j%2)*3+(j%2?3:0),y-20+j*7,7,5,j%2?'#7a7480':'#746e7a');R(x+5,y-6,22,19,'#120c14');if(e.warm){const u=Math.floor(now/120)%3;R(x+9,y+2-u,6,9+u,'#ff7a20');R(x+16,y+u,6,10-u,'#ff9a30');R(x+13,y+5,5,6,'#ffd050')}else{R(x+8,y+9,16,3,'#3a3440');R(x+10,y+8,4,1,'#c8dcf0')}},
  // Abdruck einer Hand im Reif; e.an: hier wartet eine Erinnerung
  k7spur(R,x,y,e){const p=.5+.5*Math.sin(now/520);if(e.an){g.save();g.globalAlpha=.1+.12*p;g.fillStyle='#a8d8ff';for(const q of[15,10,6]){g.beginPath();g.arc(x+8,y+8,q,0,7);g.fill()}g.restore()}
    const c=e.an?'#f0f8ff':'#a8bcd8';R(x+5,y+7,6,5,c);for(const[a,b,h]of[[4,4,3],[6,2,5],[8,2,5],[10,3,4]])R(x+a,y+b,1,h,c);R(x+12,y+7,2,1,c);for(const[a,b]of[[1,11],[3,13],[13,13],[14,4],[1,3]])R(x+a,y+b,2,1,'#c8dcf0');
    if(e.an)for(let i=0;i<5;i++){const k=(now/2200+i*.31)%1;g.globalAlpha=.8*(1-k);R(x+3+i*2.6,y+8-k*18,1,1,'#ffffff')}g.globalAlpha=1}
});
osDing('k7reif',[4,2,24,20],(R,v,Z)=>{for(let i=0;i<26;i++){const x=-3+Z.rnd(i)*21,y=Z.rnd(i,1)*15;R(x,y,i%3?2:1,1,i%4?'#b8d0e4':'#f0f8ff')}if(v)for(const[a,b]of[[4,5],[9,10]]){R(a,b,3,2,'#e4f0fc');R(a+(v>1?-1:3),b,1,1,'#e4f0fc')}},{flach:1,roh:1});
// Vor jedem Fenster der Hauswand kreuzen sich Bretter; nur die Tür (Feld 3) bleibt frei
osDing('k7bretter',[0,32,128,34],(R,v,Z)=>{for(let i=0;i<8;i++)for(const y of[-24,-9]){if(i===3&&y===-9)continue;const x=i*16,d=(i+(y<-20?1:0))%2?1:-1;for(const[a,b]of[[-2,d],[3,-d]])for(let j=0;j<12;j++){const h=y+a+Math.round((j-6)*b*.3);R(x+2+j,h-1,1,4,'#120c16');R(x+2+j,h,1,2,'#7a6050');R(x+2+j,h,1,1,j===1||j===10?'#e0e0ea':'#a88a72')}}},{flach:1,roh:1,t:['Bretter vor jedem Fenster. Die Nägel sind krumm, als hätte jemand im Dunkeln gehämmert.','Boards over every window. The nails are bent, as if someone had been hammering in the dark.']});
OS_ZIER.morgenhang=[['k7bretter',6,5,{tief:-.5}]];
LI_FLACH.add('k7spur');LI_FLACH.add('k7fenster');
Object.assign(LI_DING,{k7spur:[30,'150,205,255',8,6,.6]});
{const da=()=>!!(S.flags.k7>=3||S.flags.k7End);OS_ZIER.grab=[...(OS_ZIER.grab||[]),...[[14,9],[15,8],[16,7],[16,6],[17,5],[17,4],[17,3],[17,2],[17,1]].map(([x,y],i)=>['k7reif',x,y,{v:i%3,wenn:da,tief:-1}])];delete osZierBau.grab}

/* ---------- Kampfhintergrund: der Hang bei Nacht, das Haus im Rücken ---------- */
LI_KAMPF.morgenhang={...LK_TAG,...LK_NACHT,schein:[[160,-10,190,'150,180,255',.22]],strahl:null};
KG_AMB.morgenhang={n:20,col:['#e8f4ff','#a8c4f0'],vy:[-9,-3],vx:[-4,4],sz:[1,1]};
KG_BILD.morgenhang=K=>{
  K.himmel(0,84,['#060818','#0a0e26','#101636','#182048','#222c5a','#2e3a6c']);K.sterne(80,60,961);
  K.huegel(K.welle(62,12,70,962),88,['#0c1024','#12182e','#182038','#202a46'],963,18);
  for(const[x,h,s]of[[14,52,1],[44,40,2],[276,44,3],[306,56,4]])kgKahl(K,x,92,h,['#07060e','#1a1626','#2a2438','#3a3450'],964+s,5);
  // Das Haus: dunkle Fenster, von außen vernagelt
  const R=K.R;R(96,38,128,50,'#0a0812');K.flaeche(98,46,222,88,(x,y)=>(y-46)%7===6?'#2a2434':lsRnd(x>>3,(y/7)|0,966)>.6?'#4a4458':'#423c50');
  for(let j=0;j<30;j++){const b=72-j*.9;R(160-b,44-j,b*2,1,'#0a0812');R(161-b,44-j,b*2-2,1,j%5===4?'#1c2036':'#2c3250')}
  R(150,60,20,28,'#0a0812');R(152,62,16,26,'#2a1e26');R(164,74,2,2,'#a89060');
  for(const x of[106,128,178,200]){R(x,56,17,17,'#0a0812');R(x+1,57,15,15,'#0e1228');for(const b of[59,64,69]){R(x-3,b,23,3,'#0a0812');R(x-2,b,21,2,'#6a5444')}}
  K.boden(86,'moor' in LS_NR?'moor':'gras',{s:12});K.schleier(0,86,320,180,'#1a2450',()=>.38);
  K.fleck(160,140,104,20,(x,y)=>lsRausch(x,y*2,9,967)>.5?'#8ea6c8':'#6a80a8','#40507a',968);
  for(let i=0;i<150;i++){const x=lsRnd(i,1,969)*320|0,y=92+lsRnd(i,2,969)*84|0;K.px(x,y,i%3?'#a8c0e0':'#f0f8ff')}
  for(const[x,y]of[[34,112],[62,150],[262,108],[292,146],[20,166],[306,170]])K.blume(x,y,'#ffffff');
  K.nebel(92,12,'#8a9ccc',.35,970)};
BBG.morgenhang=BBG.kerker;

/* ---------- Musik ---------- */
/* morgensang  das Wiegenlied, langsam und mit Lücken
   wiegenkind  dasselbe Lied als Spieluhr, die nicht aufhört, darunter ein schaukelnder Bass */
{const alt=mkTracks;mkTracks=function(){
  const TR_=alt(),c=chs('Dm:6 Bb:6 Gm:6 Dm:6 Dm:6 F:6 A:6 Dm:6'),lied='A4:2 D5:1 F5:2 E5:1 D5:4 .:2 Bb4:2 G4:1 Bb4:2 D5:1 A4:4 .:2 A4:2 D5:1 F5:2 G5:1 A5:4 F5:2 G5:2 F5:1 E5:2 C#5:1 D5:4 .:2';
  TR_.morgensang={bpm:72,loop:1,v:[V('lead',{w:'triangle',vol:.09,fx:1,vib:1},sq(lied)),V('pad',{vol:.02,cut:520,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.1},bassV(c,'0:6'))]};
  TR_.morgenhang=TR_.tt_morgensang=TR_.morgensang;
  TR_.wiegenkind={bpm:126,loop:1,v:[V('lead',{w:'sine',vol:.09,fx:1},sq(lied,12)),V('brass',{vol:.026,cut:900},sq(lied,-12)),V('pad',{vol:.022,cut:800,fx:1},padV(c)),V('bass',{w:'sawtooth',vol:.055,cut:420},bassV(c,'0:2 7:1 0:2 7:1')),V('arp',{w:'triangle',vol:.045,fx:1},arpV(c,'0 2 3 2 1 2',5)),V('drum',{vol:.7},drV('K..h.hS..h.h'))]};
  return TR_}}
{const alt=bossMus;bossMus=function(ids){return ids.includes('wiegenkind')?'wiegenkind':alt(ids)}}

/* ---------- Figuren ---------- */
Object.assign(LK,{k7livia:{hair:'#4a3e48',hs:'long',fem:1,skin:'#ecd4c2',a:{t:'robe',c:'#d8d4e4',trim:'#8a90c0',sash:'#6a70a0'},legs:'#d8d4e4',boots:'#5a4a50'},
  k7magnus:{...RB_MANN,w:null,cape:null,a:{t:'tunic',c:'#7a2a34',trim:'#e0c070'},legs:'#4a3a40'},wiegenkind:{mon:'wiegenkind',dog:1,body:'#4a4a6c',dark:'#0a0a18'}});
NF.k7magnus={...NF.magnusjung,hermelin:0};nfAnmelden('k7magnus');
Object.assign(PORT,{'Junge Livia':'livia','Junger Magnus':'k7magnus','Das Wiegenkind':'wiegenkind','Viele Kinder':'wiegenkind'});
BASE.livia={n:'Livia',hp:80,mp:10,atk:1,def:4,mag:8,spd:7,gr:[4,1,0,.6,1,.4]};DEF_EQ.livia={w:null,a:null,h:null};LEARN.livia=LEARN.livia||[];
{const alt=lookOf;lookOf=function(m){return m&&m.id==='livia'?{...LK.k7livia}:alt(m)}}

// Das Wiegenkind: ein Bündel aus geflickten Decken, viel zu groß für jede Wiege. Aus den Falten schauen Augen.
GB_BILD.wiegenkind=function(o,L,pose,fr,sw){
  const M=gbMal(1.04),{st,ca,hu,zu,q}=gbLage(o,pose,sw),s=gbRamp('#2c2c50','#05050f','#7a80b8'),F=[gbRamp('#8a8ab0','#1c1c34','#dcdcf4'),gbRamp('#a07888','#2a1826','#e4c0cc'),gbRamp('#6c8c9c','#14242e','#bcdce4'),gbRamp('#b8a888','#2e2820','#f0e4c8')],X=st?5:hu?-3:0,w=Math.sin(now/620)*1.6,li='#eef4ff';
  const stoff=(x,y)=>(x+y)%6===0?-.12:(x-y+600)%6===0?.08:0,streif=(x,y)=>y%5===0?-.16:0,punkt=(x,y)=>x%5===0&&y%5===0?.26:0;
  const auge=(x,y,g_,i)=>{const z=zu||(Math.floor(now/640)+i*3)%11===0;if(z){M.p(x,y+1,'#8a94c4',g_>1?3:2,1)}else{M.p(x,y,li,g_,g_);if(g_>1)M.p(x,y,'#ffffff',1,1)}};
  const hand=(x,y,r)=>{M.k(x,y,2.6,2.2,r);for(const a of[-2,0,2])M.p(x+a,y+2,r[4],1,2)};
  // Schatten unter dem Bündel
  M.v([[6,60],[14,54],[40,52],[68,54],[76,60],[60,64],[22,64]],s,null);
  // hinten: ein Tuch, das wie ein Verdeck übersteht
  M.ruck(X*.4+w*.4,q);M.v([[12,54],[12,28],[22,8],[42,0],[60,8],[70,28],[70,54]],s);
  M.v([[10,40],[14,20],[26,4],[42,-3],[58,4],[68,20],[72,40],[62,26],[42,14],[20,26]],F[0],stoff);
  // im Dunkeln darunter: ihre Gesichter sind nur Augen
  for(const[a,b,g_,i]of[[30,20,2,0],[36,20,2,0],[46,18,2,1],[52,18,2,1],[24,28,1,2],[27,28,1,2],[56,27,1,3],[59,27,1,3],[40,27,2,4],[45,27,2,4],[33,33,1,5],[36,33,1,5],[50,34,1,6],[53,34,1,6]])auge(a,b,ca?Math.max(2,g_):g_,i);
  // vorne: viele Decken übereinander, jede aus einem anderen Haus
  M.ruck(X*.8+w*.2,q);
  M.v([[8,58],[8,40],[20,34],[34,40],[38,60]],F[2],punkt);M.v([[74,58],[74,40],[62,34],[48,40],[44,60]],F[3],streif);
  M.v([[18,61],[20,44],[32,38],[50,38],[62,44],[64,61]],F[1],stoff);
  M.v([[28,61],[30,50],[41,46],[52,50],[54,61]],F[0],punkt);
  // Nähte, mit Garn geflickt
  for(let i=0;i<7;i++){M.ln(20+i*6.6,43-(i%2)*2,22+i*6.6,45-(i%2)*2,'#f0ecdc')}
  for(let i=0;i<4;i++)M.ln(31+i*6,52+(i%2),33+i*6,50+(i%2),'#2a2438');
  // kleine Hände halten den Saum fest
  const h=ca?-6:0;hand(19,38+h,s);hand(28,37+h*.5,s);hand(55,37+h*.5,s);hand(64,38+h,s);
  // ein Zipfel greift nach vorn
  M.ruck(X,q);if(st){M.kette([[62,44,6],[74,40,5],[84,42,3.4]],F[0],stoff);hand(86,43,s)}
  else if(ca){M.kette([[14,40,5],[8,24,4],[12,8+w,2.6]],F[0],stoff);M.kette([[68,40,5],[76,24,4],[72,8-w,2.6]],F[3],streif)}
  else{M.kette([[66,48,5],[74,54,4],[80,59,2.4]],F[0],stoff);M.kette([[14,48,5],[6,54,4],[1,59,2.4]],F[1],stoff)}
  // ein Holzvogel, den eines festhält
  M.p(40,43,'#1a1020',7,4);M.p(41,44,'#b8906a',5,2);M.p(45,43,'#b8906a',2,2);
  return M.aus(L);
};
