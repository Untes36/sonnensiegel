// Sunseal · Die Inseln vor der Möwenbucht: Karten, Boot, Dinge, Leute, Kampfhintergründe und Musik
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach vergabe.js, vor inselgegner.js).
// Hier steht nur, was man sieht und hört. Gegner und Bosse: js/inselgegner.js, Geschichte und Regeln: js/inseln.js.

/* ---------- Karten ---------- */
/* Ś offenes Wasser: Dort fährt Kael im Boot. Wer an Land geht, steigt aus, wer ins Wasser geht, steigt ein.
   Ŗ Ļ Ŭ Ď Strömung nach rechts, links, oben, unten: Sie trägt das Boot mit, bis es wieder in ruhigem Wasser liegt
   Ř Riff · Ķ Kreidefelsen · Ů Watt · Ĥ versunkenes Haus · Ĝ versunkene Kirche · Ţ Dach, das aus der Flut ragt */
const IN_SEE=new Set('ŚŖĻŬĎ'),IN_STROM={Ŗ:'right',Ļ:'left',Ŭ:'up',Ď:'down'},IN_KARTEN=['inselmeer','moewenholm','glockenholm','nebelholm'];
const IN_ROWS={
 inselmeer:[
  'ŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚĻĻĻĻĻĻĻĻĻĻŚŚ',
  'ŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŘŚŚŚŚŚŚŚŚŚŚ',
  'ŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŘŚŚŚŚŚsssŚŚ',
  'ŚŚŚŚŚŚŘŚŚŚŚĶĶĶŚŚŚŚŚŚŚŚŚŚŚŘŚŚŚŚpssssŚ',
  'ŚŚŚŚŚŚŚŘŚsĶĶĶĶĶsŚŚŚŚŚŘŘŚŚŘŚŚŚŚŚsssŚŬ',
  'ŚŚŚŚŚŚŚŚsĶĶĶĶĶĶĶsŚŚŚŚŚŚŚŚŘŘŚŚŚŚŚŚŚŚŬ',
  'ŚŚŚŘŚŚŚŚssĶĶĶĶĶssŚŚŚŚŚŚŚŚŚŚŘŘŘŘŘŘŘŘŬ',
  'ŚŚŘŚŚŚŚŚsssĶĶĶsssŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŬ',
  'ŚŚŚŚŚŚŚŚŚsssssssŚŚŚŘŘŚŚŚŚŚŘŘŘŘŘŘŘŚŚŬ',
  'ŚŚŚŚŚŘŚŚŚŚŚspsŚŚŚŚŚŚŘŚŚŚŚŘŘŚŚŚŚŚŘŘŚŬ',
  'ŚŚŚŚŚŚŘŘŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŘŚŚŚŚŚŚŚŘŚŬ',
  'ŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŖŖŖŖŖŖŖŖŚŘŚŚŚsssŚŚŚŘŬ',
  'ŚŚŚŚŚŚŚŚŚŚĎŚŚŚŚŚŚŚŚŚŚŚŚŚŘŚŚs...sŚŚŘŬ',
  'ŚŚŚŚŚŚŚŚŚŚĎŚŚŘŘŚŚŚŚŚŚŚŚŚŚŚps...sŚŚŘŬ',
  'ŚŚŚŚŚŚŚŚŚŚĎŚŚŚŘŚŚŚŚŚŚŚŚŚŘŚŚsssssŚŚŘŬ',
  'ŚŚŚŚŚŚŚŚŚŚĎŚŚŚŚŚŚŚŚŚŚŚŚŚŘŚŚŚsssŚŚŚŘŬ',
  'ŚŚŚŚŚŚŚŚŚŚĎŚŚŚŚŚŚŚŘŘŚŚŚŚŚŘŚŚŚŚŚŚŚŘŚŬ',
  'ŚŚŚŚŚŚŚŚŘŘŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŘŘŚŚŚŚŚŘŘŚŬ',
  'ŚŚŚŚŚŚŚŚŚŘŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŘŘŘŘŘŘŘŚŚŬ',
  'ŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŘŘŚŚŚŚŚŚŚŚŚŚŚŬ',
  'ŚŘŘĎŘŘŘŚŚŚŚŚŘŚŚŚŚpŚŚŚŚŚŘŚŚŚŚŚŚŚŚŚŚŚŬ',
  'ŘŘŘĎŘŘŘŚŚŚŚŘŚŚŚŚsssŚŚŚŚŚŖŖŖŖŖŖŖŖŖŖŖŬ',
  'ŚŚŚĎŚŚŚŘŚŚŚŘŚŚss...ssŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚ',
  'ŚŚŚŚŚŚŚŚŘŚŚŚŚŚss...ssŚŚŚŚŚŚŚŚŚŚŘŚŚŚŚ',
  'ŚŚŚŚpŚŚŚŘŚŚŚŚŚsssssssŚŚŚŚŚŚŚŚŚŘŚŚŚŚŚ',
  'ŚŚŚsssŚŚŘŚŚŚŚŚŚŚsssŚŚŚŚŚŚŘŘŚŚŚŚŚŚŚŚŚ',
  'ŚŚsssssŚŘŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŘŚŚŚŚŚŚŚŚŚ',
  'ŚŚŚsssŚŚŘŚŚŚŚŚŘŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŘŚŚ',
  'ŚŚŚŚŚŚŚŘŚŚŚŚŚŚŚŘŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚ',
  'ŚŖŖŖŖŖŖŖŖŖŖŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚŚ'],
 moewenholm:[
  'wwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwwwĶĶĶĶĶĶĶĶĶĶĶĶĶwwwwwwww',
  'wwwwwĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶwwwwww',
  'wwwwĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶwwwww',
  'wwwwĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶĶwwwww',
  'wwwssĶĶĶĶ.......F.ĶĶĶĶsswwww',
  'wwws...ĶĶ.F.......ĶĶ...swwww',
  'wwss.r...............r.sswww',
  'wws.r...,,,,,,........r.swww',
  'wss..........,..........swww',
  'wss..........,......F..sswww',
  'wwss.F.......,.........sswww',
  'wwsss........,....F...ssswww',
  'wwssss.F.....,,,,,,,,ssswwww',
  'wwwssss......,......sssswwww',
  'wwwwssssss...,....ssssswwwww',
  'wwwwwwssssssspsssssssswwwwww',
  'wwwwwwwsssssspsssssswwwwwwww',
  'wwwwwwwwwwssspsssswwwwwwwwww',
  'wwwwwwwwwwwwwpwwwwwwwwwwwwww'],
 glockenholm:[
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwŮŮŮŮŘŮŮŮŮwwwwwwwww',
  'wwwwwwwwwwŮŮŮŮŮŮŮŮŮĤĤĤĤwwwwwww',
  'wwwwwwwwŮŮŮŮĤĤĤĤŮŮŮĤĤĤĤŮŮwwwww',
  'wwwwwwwŮŮŮŮŮĤĤĤĤŮŮŮĤĤĤĤŮŮŘwwww',
  'wwwwwwŮŮŮŮŮŮĤĤĤĤŮŮŮŮŮŮŮŮŮŮŮwww',
  'wwwwwsŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮww',
  'wwss...ssŮŮŮŮŮŮŮŮŮĜĜĜĜĜŮĤĤĤŮww',
  'wss...,.ssŮŘŮŮŮŮŮŮĜĜĜĜĜŮĤĤĤŮŮw',
  'ws....,..sŮŮŮŮŮŘŮŮĜĜĜĜĜŮĤĤĤŮŮw',
  'ws....,..sŮŮŮŮŮŮŮŮĜĜĜĜĜŮŮŮŮŮŮw',
  'pps,,,,,,ssŮŮŮŮŮŮŮĜĜĜĜĜŮŮŮŮŮŮŮ',
  'ws.......sŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮŮ',
  'wss.....ssŮŮŮŮŮŮŮŮŮŮŮŮŮŮŘŮŮŮŮw',
  'wsss...sssŮĤĤĤĤŮŮŮŮŮŮŮŮŮŮŮŮŮŮw',
  'wwsssssssŮŮĤĤĤĤŮŮŮŮŮŮŮŮŮŮŮŮŮŮw',
  'wwwwwsŮŮŮŮŮĤĤĤĤŮŮĤĤĤĤŮŮŮŮŮŮŮww',
  'wwwwwŮŮŮŮŮŮŮŮŮŮŮŮĤĤĤĤŮŮŮŮŮŮŮww',
  'wwwwwwŮŮŮŮŮŮŮŮŮŮŮĤĤĤĤŮŮŮŮŮŮwww',
  'wwwwwwwwŮŮŘŮŮŮŮŮŮŮŮŮŮŮŘŮŮwwwww',
  'wwwwwwwwwŮŮŮŮŮŘŮŮŮŮŮŮŮŮwwwwwww',
  'wwwwwwwwwwwwŮŮŮŮŮŮŮŮwwwwwwwwww',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwww'],
 nebelholm:[
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwsTTsssTsswwwwwwwww',
  'wwwwwwwwwsss........ssswwwwwww',
  'wwwwwwwwss.F..........ssswwwww',
  'wwwwwwss................sswwww',
  'wwwwwsT..,,,,,,,,,,,,,...sswww',
  'wwwwss.........,..........swww',
  'wwwws..........,...........sww',
  'wwwss..........,.......F...ssw',
  'wwwss..........,...........ssw',
  'ppps,,,,,,,,,,,,,,,,,,,,...ssw',
  'wwwss..........,...........ssw',
  'wwwss..........,...........ssw',
  'wwwss...F......,.....F...T.ssw',
  'wwwwss.........,..........ssww',
  'wwwwwss........,..F.....Tsswww',
  'wwwwwssssT.............sssswww',
  'wwwwwwwsssss.........sssswwwww',
  'wwwwwwwwwssssssssssssssswwwwww',
  'wwwwwwwwwwwwssssssssswwwwwwwww',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwww'],
};
// Bei Flut steht das Wasser in den Gassen. Vom Haus bleibt das Dach (zwei Reihen), von der Kirche etwas mehr
IN_ROWS.flut=IN_ROWS.glockenholm.map((z,y,A)=>[...z].map((c,x)=>c==='Ů'?'Ś':c==='Ĥ'?(A[y+1][x]==='Ĥ'?'Ţ':'Ś'):c==='Ĝ'?(A[y+2][x]==='Ĝ'?'Ţ':'Ś'):c).join(''));
MAPS.inselmeer={name:'Vor den Inseln',bg:'inmeer',lv:13,rows:IN_ROWS.inselmeer,exits:[{x:0,y:13,to:'bucht',tx:22,ty:4},{x:12,y:9,to:'moewenholm',tx:13,ty:18},{x:17,y:20,to:'glockenholm',tx:1,ty:12},{x:26,y:13,to:'nebelholm',tx:1,ty:11}]};
MAPS.moewenholm={name:'Möwenholm',bg:'bucht',lv:13,rows:IN_ROWS.moewenholm,exits:[{x:13,y:19,to:'inselmeer',tx:12,ty:10}]};
MAPS.glockenholm={name:'Glockenholm',bg:'inwatt',lv:13,rows:IN_ROWS.glockenholm,exits:[{x:0,y:12,to:'inselmeer',tx:17,ty:19}]};
MAPS.nebelholm={name:'Nebelholm',bg:'bucht',lv:13,rows:IN_ROWS.nebelholm,exits:[{x:0,y:11,to:'inselmeer',tx:25,ty:13}]};
const inFlut=()=>!!(S&&S.flags&&S.flags.inFlut);
Object.defineProperty(MAPS.glockenholm,'rows',{enumerable:true,configurable:true,get:()=>inFlut()?IN_ROWS.flut:IN_ROWS.glockenholm});
Object.assign(SOLL_LV,{inselmeer:13,moewenholm:13,glockenholm:13,nebelholm:13});
Object.assign(KG_KARTE,{inselmeer:'inmeer',moewenholm:'bucht',glockenholm:'inwatt',nebelholm:'bucht'});
for(const k of IN_KARTEN){OUTDOOR.add(k);ORT_IMMER.add(k);WMN[k]=MAPS[k].name;WELT_ZU[k]='bucht';NO_TRAVEL[k]='Ringsum ist nur Wasser. Erst zurück mit dem Boot.';LI_ORT[k]=LI_ORT.bucht}
WE_ORT.inselmeer={w:[[.55,'klar'],[.8,'nebel'],[.95,'regen'],[1,'gewitter']]};WE_ORT.moewenholm={w:WE_TAL,nacht:.63};WE_ORT.glockenholm={w:[[.35,'klar'],[.85,'nebel'],[1,'regen']]};WE_ORT.nebelholm={w:[[.3,'klar'],[1,'nebel']]};
Object.assign(WE_NEBEL,{inselmeer:'#d8e4ec',glockenholm:'#c4d4d4',nebelholm:'#e4e8ee'});
Object.assign(STEPK,{Ů:'moor',Ţ:'holz'});

/* ---------- Böden ---------- */
for(const c of'ŘĶĤĜ')SOLID.add(c);
{
  for(const c of'ŚŖĻŬĎŘ')LS_BODEN[c]='wasser';
  const top=lsTon(['#4f8f42','#5a9c4a','#68aa54'],22,1501),td=lsC('#3e7436'),bl=lsC('#f4f0e0'),F=['#b8b0a8','#cfc8be','#e4ded4','#948c8c'].map(lsC);
  // Kreidefelsen: oben Gras, vorn helle Wand mit Bändern
  lsArt('inkreide',9,(x,y)=>{const r=lsRnd(x,y,1502);return r<.03?td:r>.992?bl:top(x,y)},{hoch:15,wand:(x,y,t,h)=>{const n=lsRausch(x,y*2.2,6,1503)*.6+lsRausch(x*.4,y*3.4,5,1504)*.4;return lsHell(t%5===3&&n>.42?F[3]:F[n<.38?0:n<.6?1:2],1.1-.38*t/h)},lippe:'#8cc46a'});
  LS_BODEN['Ķ']='inkreide';
  // Watt: nasser Schlick mit Rippeln und Prielen, in denen der Himmel steht
  const w=lsTon(['#6e6a62','#7c776c','#8a8478'],18,1505),wr=lsC('#5a5852'),wh=lsC('#a8a294'),wp=lsC('#7a94a4'),wt=lsC('#5c7484'),wg=lsC('#4a5e44');
  lsArt('inwatt',1,(x,y)=>{const p=lsRausch(x,y*1.6,24,1506);if(p>.76)return lsRnd(x>>1,y,1507)>.86?lsC('#b8ccd4'):p>.79?wp:wt;const v=Math.sin(y*.9+lsRausch(x,y,14,1508)*10);if(v>.88)return wh;if(v<-.93)return wr;return lsRnd(x>>1,y>>1,1509)>.988?wg:w(x,y)});
  LS_BODEN['Ů']='inwatt';LS_BODEN['Ĥ']='inwatt';LS_BODEN['Ĝ']='inwatt';
  const da=['#4c5668','#566076','#606c82'].map(lsC),df=lsC('#2c3444'),dg=lsC('#4e6e4c'),dh=lsC('#8290a4');
  // Schieferdach, vom Wasser grün
  lsArt('indach',6,(x,y)=>{const j=Math.floor(y/4),xx=x+(j&1)*4,i=Math.floor(xx/8);if(lsRausch(x,y,7,1510)>.72)return dg;return y%4===3||xx%8===7?df:y%4===0?dh:da[lsRnd(i,j,1511)*3|0]},{ruhig:1});
  LS_BODEN['Ţ']='indach';
  const watt={Ř:'inwatt'},tief={Ř:'wasser'};Object.defineProperty(LS_KARTE,'glockenholm',{enumerable:true,configurable:true,get:()=>inFlut()?tief:watt});
}
{const alt=paint;paint=function(t,ch,v){const c={Ś:'#1e4a8a',Ŗ:'#2456a0',Ļ:'#2456a0',Ŭ:'#2456a0',Ď:'#2456a0',Ř:'#3a3c4a',Ķ:'#e4ded4',Ů:'#7c776c',Ĥ:'#566076',Ĝ:'#566076',Ţ:'#566076'}[ch];if(!c)return alt(t,ch,v);t.fillStyle=c;t.fillRect(0,0,16,16)}}

/* ---------- Dinge auf See ---------- */
const IN_FELS=['#262a38','#454a5c','#6a7084','#959cae','#c8ccd8'],IN_TEER=['#2a1c18','#4a3024','#74492e','#a4703e'],IN_TUCH=['#a89c88','#d2c8b4','#f0e8d8','#ffffff'],IN_TANG=['#1c3828','#2c5238','#447048','#6a9458'];
osDing('inriff',[4,14,26,34],(R,v,Z)=>{const l=[[[7,4,6,8],[13,9,4,4]],[[9,2,5,11],[3,9,4,4]],[[6,8,7,5],[13,6,4,7]]][v%3];for(const[x,y,a,b]of l)Z.kugel(x,y,a,b,IN_FELS,.34);
  for(const[x,y,a,b]of l){for(let i=0;i<a;i++)R(x-a+i*2,y+b*.55+Z.rnd(i,x)*3,2,1,'#3c5a44');R(x-1,y-b+1,3,2,'#e4e8ee')}},
  {leben:(R,x,y,e)=>{const k=Math.sin(now/620+e.x*2+e.y);g.globalAlpha=.55+.35*k;R(x-3-k,y+13,8+k,1,'#eef8ff');R(x+7,y+14,10+k,1,'#eef8ff');R(x+1,y+15,9,1,'#bfe0f4');g.globalAlpha=1}});
// Wrack: Spanten und ein halber Mast. v 0 Heck, 1 Rippen, 2 Bug
osDing('inwrack',[10,34,38,52],(R,v,Z)=>{const T_=IN_TEER;
  if(v%3===1){for(let i=0;i<5;i++){const x=-5+i*6,h=16+[4,10,13,9,3][i];Z.linie(x,14,x-2+(i>2?4:0),14-h,2,T_[1]);Z.linie(x,14,x-3+(i>2?4:0),14-h,1,T_[3])}R(-8,10,32,4,T_[1]);R(-8,10,32,1,T_[3])}
  else{for(let j=0;j<17;j++){const a=v%3?j*.5:-j*.25,w=29-j*.55;R(-7+a,14-j,w,1,j%4===3?T_[0]:j%4===0?T_[3]:T_[2])}for(const[x,y]of[[1,6],[9,3],[16,8]]){R(x,y,4,4,'#120c14');R(x+1,y+3,3,1,T_[3])}R(v%3?17:-7,-6,5,5,T_[1])}
  Z.linie(8,2,v%3?17:1,-30,2,T_[2]);Z.linie(8,2,v%3?16:0,-30,1,T_[3]);for(let i=0;i<13;i++)R((v%3?12:-2)+Math.sin(i)*2+i*.3,-24+i*1.6,7-i*.35,1.6,i%3?IN_TUCH[0]:IN_TUCH[1]);for(let i=0;i<9;i++)R(-6+i*3.4,9+Z.rnd(i)*4,1,4+Z.rnd(i,2)*4,IN_TANG[1+i%3])},
  {leben:(R,x,y,e)=>{const k=Math.sin(now/700+e.x*3);g.globalAlpha=.6+.3*k;R(x-9,y+14,14+k*2,1,'#eef8ff');R(x+9,y+15,14-k*2,1,'#cfe8f8');g.globalAlpha=1}});
// Segelschiff, sechs Felder breit. v 0 der Kutter Lichtbringer (blaues Band), 1 Schiff der Ordensflotte (Sonne im Segel), 2 dasselbe auf Grund, 3 der Kutter hoch auf dem Strand ohne Segel
osDing('inschiff',[42,76,104,96],(R,v,Z)=>{const strand=v===3,k=v===2?1:0,X=x=>x,H_=strand?['#4a3a30','#6e5642','#9a7a58']:v?['#5a4434','#86684a','#b89668']:['#3a4a68','#566a90','#8aa0c4'];
  const Y=(x)=>k?-(x-8)*.16:strand?(x-8)*.1:0;
  for(let j=0;j<19;j++)for(let i=0;i<74-(j>9?(j-9)*3.4:j<4?0:0);i++){const x=-29+i+(j>9?(j-9)*1.5:0)-(j<5&&i>66?0:0),y=-5+j+Y(x);R(x,y,1,1,j===0?'#f0dca0':j===1?H_[2]:j===5?'#e0b84a':j%4===3?H_[0]:H_[1])}
  for(let j=0;j<8;j++)R(-33-j*0+j,-12+j+Y(-30),12-j,1,j?H_[1]:'#f0dca0');for(let i=0;i<18;i++)R(44+i*.9,-7-i*.55+Y(44),2,1,'#7a5636');
  for(const x of[-14,-2,10,22,32])if(!strand){R(x,3+Y(x),4,3,'#1a1018');if(v)R(x+1,3+Y(x),2,2,'#6a6a78')}
  const mast=(x,h,b)=>{for(let j=0;j<h;j++)R(x+(k?j*.16:strand?-j*.1:0),-6-j+Y(x),2,1,'#8a6240');if(strand){R(x-9,-6-h+8,18,2,'#7a5636');for(let i=0;i<5;i++)R(x-8+i*3.6,-6-h+10,1,3+i%2*2,'#d8ccb4');return}
    for(let j=0;j<h-14;j++){const w=b*(.62+.38*Math.sin(j/(h-14)*2.4+.4)),q=j/(h-14);R(x-w/2+1+(k?(h-j)*.16:0),-h-1+j+4+Y(x),w,1,q>.94?'#b8aa90':j%11===10?'#d8ccb4':'#f4ecdc');R(x-w/2+1+(k?(h-j)*.16:0),-h-1+j+4+Y(x),3,1,'#ffffff');R(x+w/2-3+(k?(h-j)*.16:0),-h-1+j+4+Y(x),4,1,'#cabda4')}
    const sy=-h+18+Y(x),sx=x+1+(k?h*.1:0);if(v){Z.kugel(sx,sy,5,5,['#c88a20','#f0b838','#ffe48a']);for(let i=0;i<8;i++)R(sx+Math.cos(i*.785)*8,sy+Math.sin(i*.785)*8,1,1,'#e0a030')}else R(x-b*.42,sy,b*.84,4,'#3a68b0');
    R(x+1+(k?h*.16:0),-h-8+Y(x),9,4,v?'#c83a38':'#3a68b0');R(x+1+(k?h*.16:0),-h-8+Y(x),9,1,v?'#f07858':'#7aa0e0')};
  mast(-12,48,26);mast(14,60,34);
  if(strand){for(let i=0;i<30;i++)R(-28+i*2.4,11+Z.rnd(i)*4+Y(-28+i*2.4),1,2,IN_TANG[1+i%3]);R(6,4,9,7,'#140c12')}},
  {leben:(R,x,y,e)=>{if(e.v===3)return;const k=Math.sin(now/760+e.x);g.globalAlpha=.6+.3*k;R(x-30-k*2,y+12,38,1,'#f0faff');R(x+2,y+14,36+k*2,1,'#cfe8f8');g.globalAlpha=1}});
// Treibgut. v 0 Kiste, 1 Fass, 2 Flasche mit Zettel
osDing('intreib',[2,6,20,22],(R,v)=>{if(v===0){R(1,2,13,9,'#7a5432');R(1,2,13,2,'#b48a56');R(1,6,13,1,'#4a3020');R(6,2,2,9,'#4a3020')}else if(v===1){R(1,4,14,8,'#8a5a34');R(1,4,14,2,'#c08a54');for(const x of[3,11])R(x,4,1,8,'#6a6a78')}else{R(5,3,5,8,'#4a8a6a');R(5,3,2,8,'#a8e0c0');R(6,0,3,3,'#c8a070');R(7,6,2,4,'#f4ecd0')}},
  {leben:(R,x,y,e)=>{const k=Math.sin(now/500+e.x*2);R(x-1-k,y+10,18+k*2,3,'rgba(30,74,138,.75)');g.globalAlpha=.7;R(x-1-k,y+10,6,1,'#e8f6ff');R(x+9+k,y+11,7,1,'#cfe8f8');g.globalAlpha=1;if((now/60|0)%60<8)R(x+11,y,1,1,'#ffffff')}});

/* ---------- Dinge an Land ---------- */
osDing('inzelt',[8,24,50,42],(R,v,Z)=>{for(let j=0;j<30;j++){const w=6+j*1.22;R(16-w/2,-17+j,w,1,j%9===8?IN_TUCH[0]:IN_TUCH[1]);R(16-w/2,-17+j,w*.4,1,j%9===8?IN_TUCH[1]:IN_TUCH[2])}for(let j=0;j<19;j++){const w=j*.55;R(17-w/2,-6+j,w+1,1,'#2a1c22')}R(4,-3,8,6,'#3a68b0');R(4,-3,8,1,'#7aa0e0');Z.linie(16,-20,16,-15,2,'#7a5432');for(const s of[-1,1])Z.linie(16+s*17,13,16+s*21,15,1,'#c8b088')},{fuss:[16,14,20],t:['Ein Zelt aus Segeltuch. Die Naht ist sehr gerade. Hier hat ein Segelmacher gewohnt, oder jemand, der viel Zeit hatte.','A tent made of sailcloth. The seam is very straight. A sailmaker lived here, or somebody with a lot of time.']});
// Die alte Flutglocke im Holzgestell. e.an: sie schwingt
osDing('inglocke0',[8,30,34,46],(R,v,Z)=>{for(const x of[-4,18]){R(x,-20,4,34,OS_HOLZ[1]);R(x,-20,1,34,OS_HOLZ[2]);R(x+3,-20,1,34,OS_HOLZ[0])}R(-6,-24,30,4,OS_HOLZ[1]);R(-6,-24,30,1,OS_HOLZ[2]);Z.linie(-3,8,4,14,1,OS_HOLZ[0]);R(-6,12,8,3,IN_FELS[2]);R(16,12,8,3,IN_FELS[2])},{fuss:[9,14,14]});
ORT_BILD.inglocke=(R,x,y,e)=>{ORT_BILD.inglocke0(R,x,y,{});const q=IN_LAEUT>now?Math.sin((IN_LAEUT-now)/170)*4*Math.min(1,(IN_LAEUT-now)/900):0;for(let j=0;j<15;j++){const w=j<3?6+j*2:j<11?12+(j>>2):15+(j-11),a=q*j/15;R(x+9-w/2+a-1,y-20+j,w+2,1,'#1a1020');R(x+9-w/2+a,y-20+j,w,1,j===13?'#4a8a78':'#8a6a2c');R(x+9-w/2+a,y-20+j,w*.35,1,j===13?'#8ad0b0':'#e0b458');R(x+9+w/2+a-2,y-20+j,2,1,'#5a3c18')}R(x+7+q*1.4,y-5,4,4,'#3a2a1c');R(x+8+q*1.4,y-1,1,10,'#c8b088')};
let IN_LAEUT=0;// so lange schwingt die Glocke
const inFenster=(R,x,y,w,h,an)=>{R(x-1,y-1,w+2,h+2,'#2a2c38');R(x,y,w,h,an?'#ffd070':'#141c28');if(!an)R(x,y,1,h,'#3c5464')};
// Versunkenes Haus bei Ebbe. v = Breite in Feldern, +10: mit offener Kellerluke, +20: Haus des Malers (Fische über der Tür)
osDing('inhaus',[4,56,76,76],(R,v,Z)=>{const b=(v%10)*16,W_=['#4c5058','#6c7076','#8c9094','#aab0b0'];
  for(let j=0;j<28;j++)for(let i=0;i<b-4;i++){const s=(j/6|0),q=(i+s%2*5)%11===10||j%6===5;R(2+i,-13+j,1,1,q?W_[0]:W_[1+(lsRnd((i+s%2*5)/11|0,s,1520+v)*2.4|0)])}
  for(let j=0;j<31;j++){const w=b+4-Math.max(0,20-j)*.9;for(let i=0;i<w;i++){const x=b/2-w/2+i,loch=v%2?0:Math.hypot(x-b*.7,j-15)<6+Z.rnd(i)*2;R(x,-43+j,1,1,loch?'#0e0c18':j%5===4||(i+(j/5|0)%2*4)%8===7?'#2c3444':j%5===0?'#76849a':'#4c586e')}}
  R(-1,-13,b+2,2,'#23283a');R(b/2-5,-1,10,16,'#1a1218');R(b/2-4,0,8,15,'#3c2c26');R(b/2-4,0,3,15,'#54403a');for(const x of[8,b-15])inFenster(R,x,-4,7,8,0);
  for(let i=0;i<b*.7;i++){const x=Z.rnd(i)*b,l=3+Z.rnd(i,2)*9;R(x,-13+Z.rnd(i,3)*14,1.6,l,IN_TANG[i%4])}for(let i=0;i<12;i++)Z.kugel(3+Z.rnd(i,5)*(b-6),8+Z.rnd(i,6)*6,1.6,1.4,['#8a929a','#c8ced0','#f0f4f0']);
  if(v>=20){for(const[x,c]of[[b/2-15,'#b8483c'],[b/2-5,'#c8a43c'],[b/2+5,'#5a8a4a']]){R(x,-10,7,4,c);R(x+7,-11,2,6,c);R(x+1,-9,1,1,'#ffffff')}}
  if(v>=10&&v<20){R(b/2-7,13,14,5,'#120c14');R(b/2-7,12,14,2,'#7a5a3c')}},{});
// Die versunkene Kirche bei Ebbe, fünf Felder breit
osDing('inkirche',[6,118,96,136],(R,v,Z)=>{const W_=['#50545e','#70747c','#92969a','#b4b8b8'],m=(x0,y0,w,h,s)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const r=(j/7|0),q=(i+r%2*6)%13===12||j%7===6;R(x0+i,y0+j,1,1,q?W_[0]:i<2?W_[3]:i>w-4?W_[0]:W_[1+(lsRnd((i+r%2*6)/13|0,r,s)*2.3|0)])}};
  m(2,-28,76,43,1531);for(let j=0;j<26;j++){const w=84-Math.max(0,16-j)*1.6;R(40-w/2,-52+j,w,1,j%5===4?'#2c3444':j%5===0?'#76849a':'#4c586e')}m(27,-88,26,62,1532);for(let j=0;j<24;j++){const w=2+j*1.25;R(40-w/2,-112+j,w,1,j%5===4?'#2c3444':'#5a687e');R(40-w/2,-112+j,Math.max(1,w*.3),1,'#8a9ab0')}
  R(39,-118,2,8,'#c8a050');R(36,-115,8,2,'#c8a050');R(33,-80,14,15,'#120e18');Z.kugel(40,-72,5,5,['#6a4c1c','#a8803a','#e0b85c']);R(33,-66,14,1,W_[3]);
  Z.kugel(40,-42,7,7,['#1c3040','#2c5468','#4a8898']);for(let i=0;i<6;i++)Z.linie(40,-42,40+Math.cos(i*1.05)*7,-42+Math.sin(i*1.05)*7,1,'#2a2c38');for(const x of[9,63]){for(let j=0;j<18;j++)R(x+(j<4?3-j:0),-20+j,8-(j<4?(3-j)*2:0),1,'#1c3444')}
  R(31,-10,18,25,'#1a1218');R(33,-8,14,23,'#3c2c26');R(39,-8,1,23,'#1a1218');for(let i=0;i<14;i++)Z.kugel(31+Z.rnd(i)*18,9+Z.rnd(i,1)*6,3,2,['#4c4a44','#6e6a62','#8a8478']);
  for(let i=0;i<70;i++){const x=2+Z.rnd(i,3)*76;R(x,-28+Z.rnd(i,4)*30,1.7,4+Z.rnd(i,5)*11,IN_TANG[i%4])}},{});
// Bei Flut: Schornstein und Dachluke auf den Dächern, Kirchturm
osDing('inluke',[2,8,20,24],(R,v)=>{R(1,-4,14,16,'#23283a');R(2,-3,12,14,v?'#0e0c18':'#6a4a34');if(!v){for(const y of[0,4,8])R(2,y,12,1,'#3c2a20');R(11,3,2,2,'#d8a848')}else{R(2,-3,12,2,'#1c2434');R(-1,-5,5,14,'#7a5a40');R(-1,-5,1,14,'#a88058')}},{flach:1});
osDing('inschlot',[2,14,20,30],(R,v,Z)=>{Z.block(3,-8,10,20,['#4c5058','#7a7e84','#a8acb0']);R(2,-10,12,3,'#8c9094');for(let i=0;i<9;i++)R(3+Z.rnd(i)*9,4+Z.rnd(i,1)*5,1,4,IN_TANG[i%4]);if(v){R(5,-13,5,3,'#e8e0d0');R(8,-15,2,3,'#f4f0ea');R(10,-14,2,1,'#e0a030')}},{fuss:[8,12,7]});
osDing('inturm',[10,66,36,82],(R,v,Z)=>{const W_=['#50545e','#70747c','#92969a','#b4b8b8'];for(let j=0;j<38;j++)for(let i=0;i<26;i++){const r=(j/7|0),q=(i+r%2*6)%13===12||j%7===6;R(-5+i,-24+j,1,1,q?W_[0]:i<2?W_[3]:W_[1+(lsRnd((i+r%2*6)/13|0,r,1532)*2.3|0)])}
  for(let j=0;j<24;j++){const w=2+j*1.25;R(8-w/2,-48+j,w,1,j%5===4?'#2c3444':'#5a687e');R(8-w/2,-48+j,Math.max(1,w*.3),1,'#8a9ab0')}R(7,-54,2,8,'#c8a050');R(4,-51,8,2,'#c8a050');R(1,-17,14,15,'#120e18');Z.kugel(8,-9,5,5,['#6a4c1c','#a8803a','#e0b85c']);R(1,-3,14,1,W_[3]);for(let i=0;i<20;i++)R(-5+Z.rnd(i,3)*25,4+Z.rnd(i,4)*4,1.6,5,IN_TANG[i%4])},{});
// Hütte aus einem umgedrehten Schiffsrumpf, drei Felder breit. v 0 bewohnt, 1 verlassen
osDing('inrumpf',[6,34,62,54],(R,v,Z)=>{const T_=v?['#2a2420','#443830','#5e5044','#7a6a5a']:['#2a1c18','#5a3a28','#86583a','#b88454'];for(let j=0;j<32;j++){const w=52*Math.sqrt(1-Math.pow((31-j)/33,2)*.92);R(24-w/2,-22+j,w,1,j%5===4?T_[0]:j%5===0?T_[3]:T_[2]);R(24+w/2-7,-22+j,7,1,j%5===4?T_[0]:T_[1])}
  R(2,-24,44,3,T_[1]);R(2,-24,44,1,T_[3]);R(0,10,48,5,T_[1]);R(0,10,48,1,T_[3]);R(18,-3,12,18,'#1a1018');R(19,-2,10,17,v?'#120c14':'#8a5a34');if(!v){R(19,-2,3,17,'#b07a4a');R(27,6,1,2,'#ffe48a')}else{Z.linie(17,0,31,9,2,'#7a6a5a');Z.linie(17,10,31,2,2,'#7a6a5a')}for(const x of[6,36])inFenster(R,x,-1,7,6,!v);R(38,-30,4,9,'#5c5a6a');R(38,-30,4,1,'#9a98a8');if(!v)for(const[x,c]of[[3,'#c84a50'],[12,'#e8c04a'],[33,'#4a7ab8'],[43,'#c84a50']])R(x,8,3,3,c)},{fuss:[24,14,27],leben:(R,x,y,e)=>{if(!e.v)osRauch(x+40,y-31,e.x)}});
// Der lange Tisch, sechs Felder. v 0 gedeckt, 1 umgeworfen und leer
osDing('intafel',[4,12,106,32],(R,v,Z)=>{if(v){Z.linie(2,10,60,2,6,'#6e5642');Z.linie(2,8,60,0,1,'#9a7a58');for(const[x,y]of[[70,8],[80,11],[26,13]]){R(x,y,6,3,'#8a7a68');R(x,y,6,1,'#c8baa4')}return}
  for(const x of[4,46,88]){R(x,6,5,9,'#4a3020')}R(-2,-4,100,11,'#9a6a40');R(-2,-4,100,2,'#d0a070');R(-2,5,100,3,'#5e3c26');for(let i=0;i<11;i++){const x=3+i*8.8,y=i%2?-2:1;R(x,y,6,3,'#c8baa4');R(x+1,y,4,1,i%3?'#e0a050':'#d87848')}R(44,-9,8,6,'#5c5a6a');R(45,-8,6,2,'#e0a050');for(const x of[20,74]){R(x,-7,2,5,'#f4ecd0');R(x,-9,2,2,'#ffd860')}},{leben:(R,x,y,e)=>{if(e.v)return;for(let i=0;i<4;i++){const k=(now/1700+i*.25)%1;g.globalAlpha=.4*(1-k);R(x+46+Math.sin(k*6+i)*3,y-11-k*14,2,2,'#ffffff')}g.globalAlpha=1}});
// Ein Fischernetz, darin hängen elf goldene Siegel. v 1: leer
osDing('insiegel',[3,18,40,36],(R,v,Z)=>{for(const x of[0,30]){R(x,-14,3,29,OS_HOLZ[1]);R(x,-14,1,29,OS_HOLZ[2])}for(let j=0;j<22;j++)for(let i=0;i<27;i++)if((i+j)%5===0||(i-j+50)%5===0)R(3+i,-12+j+Math.sin(i/27*Math.PI)*3,1,1,'#b8a880');if(!v)for(let i=0;i<11;i++){const x=6+(i%4)*6+(i>7?3:0),y=-7+(i/4|0)*7;Z.kugel(x,y,2.4,2.4,['#a87820','#e8b838','#fff0a0']);R(x,y,1,1,'#7a5010')}},{leben:(R,x,y,e)=>{if(e.v)return;const p=(now/90|0)%44;if(p<22)R(x+5+p,y-8+(p*7)%16,1,1,'#ffffff')}});
osDing('infarbe',[2,6,20,22],(R,v,Z)=>{Z.block(4,2,9,10,['#1c3c8a','#2e62c8','#6aa0f0']);R(3,1,11,2,'#c8c0b0');R(5,-1,7,3,'#2e62c8');R(6,-1,3,1,'#a0d0ff');Z.linie(10,-4,13,1,1,'#a87848')},{fuss:[8,12,6]});
osDing('inkoje',[1,10,20,28],(R,v)=>{R(0,-4,16,18,'#5a3a24');R(1,-3,14,16,v?'#e8e0d0':'#4a6a8a');R(1,-3,14,5,'#f4f0ea');if(!v){R(1,4,14,1,'#7a9aba');R(1,8,14,1,'#38587a')}else{R(5,3,6,4,'#c84a50');R(6,2,4,1,'#e88088')}},{});
for(const k of['inluke'])LI_FLACH.add(k);
Object.assign(LI_DING,{intafel:[74,'255,206,120',46,-6,.35],inrumpf:[46,'255,196,110',24,2,.4]});
// Riffe stehen genau dort, wo Ř in der Karte steht
const inRiffe=k=>IN_ROWS[k].flatMap((z,y)=>[...z].flatMap((c,x)=>c==='Ř'?[['inriff',x,y,{v:(x*5+y*3)%3,dy:0}]]:[]));
OS_ZIER.inselmeer=inRiffe('inselmeer').map(e=>{// Der Ring um Nebelholm besteht aus Wracks
  const d=Math.hypot(e[1]-29,e[2]-13);if(d>4.4&&d<6.4&&(e[1]+e[2]*2)%2===0)return['inwrack',e[1],e[2],{v:(e[1]+e[2])%3}];return e});
OS_ZIER.glockenholm=[...inRiffe('glockenholm'),...[[12,4,24],[19,3,4],[11,15,14],[17,17,4],[24,8,3]].map(([x,y,v])=>['inhaus',x,y+2,{v,wenn:()=>!inFlut()}]),['inkirche',18,12,{wenn:()=>!inFlut()}],['inturm',20,8,{wenn:inFlut}],['inschlot',22,3,{wenn:inFlut}],['inschlot',12,15,{wenn:inFlut,v:1}],['inschlot',26,8,{wenn:inFlut}]];
OS_ZIER.moewenholm=[['inschiff',23,14,{v:3}],['boje',24,18]];
OS_DINGE.moewenholm=[['netzgest',9,12],['reuse',8,15],['anker',18,15],['tvfass',17,9],['kisten',18,9],['ruderboot',10,16,{v:1}],['holz',10,7]];
OS_DINGE.nebelholm=[['netzgest',6,14],['reuse',5,13],['tvfass',23,13],['ruderboot',5,8],['ruderboot',5,9,{v:1}],['kuebel',13,13,{v:2}],['kuebel',17,13,{v:1}],['holz',22,6]];
OS_BODEN.moewenholm=[['strand',6,14,{v:2}],['strand',19,16,{v:0}],['strand',9,17,{v:3}],['strand',4,12,{v:1}]];OS_BODEN.nebelholm=[['strand',8,18,{v:2}],['strand',20,18,{v:0}],['strand',26,12,{v:3}]];
{const F={ruhe:1,c:['#b8c0d0','#f6f6fa','#8a92a8','#f0b040']};
 OS_LEBEN.moewenholm=(x,y)=>OS_TIER.kreisen(x,y,[[12,4,80,40,.42],[18,8,60,56,-.36],[8,6,50,48,.5],[13,14,90,64,-.3],[21,12,40,70,.55]],F);
 OS_LEBEN.inselmeer=(x,y)=>{OS_TIER.fische(x,y,[[6,14],[15,17],[28,24],[21,6],[10,26]]);OS_TIER.kreisen(x,y,[[12,6,70,44,.4],[12,5,44,60,-.5],[17,22,60,50,.34]],F)};
 OS_LEBEN.nebelholm=(x,y)=>OS_TIER.kreisen(x,y,[[15,7,90,60,.3]],F)}
// Striche im Wasser zeigen, wohin die Strömung zieht
LS_LEBEN.inselmeer=(ox,oy)=>{const r=IN_ROWS.inselmeer;for(let y=Math.max(0,oy>>4);y<=Math.min(29,(oy+H)>>4);y++)for(let x=Math.max(0,ox>>4);x<=Math.min(35,(ox+W)>>4);x++){const d=IN_STROM[r[y][x]];if(!d)continue;const[a,b]=DV[d];
  for(let i=0;i<3;i++){const k=(now/900+i/3+lsRnd(x+a*0,y,1540+i)*.4)%1,q=k*16,s=(i*5+3+((x*7+y*3)%4))%15,X=x*16-ox+(a?(a>0?q:16-q):s),Y=y*16-oy+(b?(b>0?q:16-q):s);g.globalAlpha=.75*Math.sin(k*Math.PI);g.fillStyle=i%2?'#a8d4f4':'#e8f6ff';g.fillRect(X-(a?3:0),Y-(b?3:0),a?7:1,b?7:1)}}g.globalAlpha=1};
// Nebelbänke über der See: Man sieht erst, was darin liegt, wenn man nah heran ist
const IN_NEBEL=[[29,13,118,100],[32,2,64,40],[4,25,62,48],[21,3,44,26]];
OS_DUNKEL.inselmeer=(ox,oy)=>{const px=P.px-ox+8,py=P.py-oy+8;for(const[x,y,a,b]of IN_NEBEL){const frei=x===29&&S.flags.inBuch,X=x*16+8-ox,Y=y*16+8-oy;if(X<-a-60||X>W+a+60||Y<-b-50||Y>H+b+50)continue;
  for(let i=0;i<26;i++){const w=i*2.4,r=Math.sqrt((i+.5)/26),t=now/4200+i,qx=X+Math.cos(w)*a*r+Math.sin(t)*7,qy=Y+Math.sin(w)*b*r+Math.cos(t*.8)*4,d=Math.hypot(qx-px,(qy-py)*1.1),k=Math.max(0,Math.min(1,(d-26)/46))*(frei?.42:.8);if(k<.04)continue;g.globalAlpha=k*.5;g.fillStyle=nightA()>.2?'#5a688a':'#dfe8f0';g.beginPath();g.ellipse(qx,qy,30,13,0,0,7);g.fill()}}g.globalAlpha=1};
OS_DUNKEL.nebelholm=(ox,oy)=>OS_TIER.nebel(ox,oy,7,nightA()>.2?'120,134,170':'235,240,246',.1);
OS_DUNKEL.glockenholm=(ox,oy)=>OS_TIER.nebel(ox,oy,6,nightA()>.2?'90,110,140':'206,222,224',.09);

/* ---------- Das Boot ---------- */
const inImBoot=(x=S.x,y=S.y)=>IN_KARTEN.includes(S.map)&&IN_SEE.has(tileAt(MAPS[S.map],x,y));
const IN_SPUR=[];// Kielwasser
// Malt Kael im Boot (Aufruf aus drawWalk). Rückgabe true: er sitzt im Boot und wird nicht mehr als Fußgänger gemalt
function inKahn(ox,oy){
  if(!S||S.tt||S.rb||!IN_KARTEN.includes(S.map))return false;
  const ziel=P.moving?[P.tx,P.ty]:[S.x,S.y];if(!inImBoot(...ziel)&&!(P.moving&&inImBoot()&&Math.hypot(P.tx*T-P.px,P.ty*T-P.py)>7)){IN_SPUR.length=0;return false}
  const l=IN_SPUR[IN_SPUR.length-1];if(P.moving&&(!l||Math.hypot(P.px-l[0],P.py-l[1])>4)){IN_SPUR.push([P.px,P.py,now]);if(IN_SPUR.length>16)IN_SPUR.shift()}
  for(const[a,b,t]of IN_SPUR){const k=(now-t)/1500;if(k>1)continue;g.globalAlpha=.6*(1-k);g.fillStyle='#e8f6ff';const X=Math.round(a-ox+8),Y=Math.round(b-oy+12),w=2+k*7;g.fillRect(X-w-3|0,Y,3,1);g.fillRect(X+w|0,Y+1,3,1)}g.globalAlpha=1;
  const seite=S.dir===1||S.dir===3,re=S.dir===1,wi=Math.round(Math.sin(now/520)*1.1),x=Math.floor(P.px+.001)-ox,y=Math.floor(P.py+.001)-oy+wi,R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+Math.round(a),y+Math.round(b),Math.round(w),Math.round(h))},H_=IN_TEER,ru=P.moving?Math.sin(now/130):Math.sin(now/900)*.25;
  const mit=S.party[1],leute=(m,dx,dy,ich)=>figLicht({...lookOf(m),fr:0,eye:(now+(ich?0:900))%3600<110?'blink':'open'},x+dx,y+dy,1,{back:S.dir===0,side:seite,flip:re,ich});
  g.fillStyle='rgba(8,20,50,.35)';g.beginPath();g.ellipse(x+8,y+15,seite?21:12,seite?5:9,0,0,7);g.fill();
  if(seite){const f=re?1:-1,X=a=>re?a:15-a;const Q=(a,b,w,h,c)=>R(re?a:16-a-w,b,w,h,c);
    Q(-11,5,37,4,H_[0]);Q(-10,6,34,3,'#2a1a18');Q(22,2,5,4,H_[1]);// hintere Bordwand
    if(mit)leute(mit,-8*f+(re?0:0),-12);leute(S.party[0],4*f,-13,1);
    g.strokeStyle='#caa070';g.lineWidth=1.6;g.beginPath();g.moveTo(x+X(9),y+4);g.lineTo(x+X(1-ru*7),y+17+ru);g.stroke();R(X(1-ru*7)-2,15+ru,4,3,'#8a5a34');
    for(let j=0;j<9;j++){const e=j>4?(j-4)*2.2:0;Q(-12+e,7+j,40-e*1.9,1,j===0?'#d8a870':j===1?H_[3]:j===5?H_[1]:j===8?H_[0]:H_[2])}Q(25,4,4,4,H_[3]);Q(26,2,3,3,H_[2]);Q(-12,5,3,3,H_[3]);Q(-6,9,24,1,'#3a68b0')}
  else{const vor=S.dir===2;for(let j=0;j<27;j++){const u=(j-13)/13.5,w=20*Math.sqrt(Math.max(0,1-u*u*(((j<13)!==vor)?.96:.55)));R(8-w/2-1,-8+j,w+2,1,H_[0]);R(8-w/2,-8+j,w,1,H_[2]);if(j>3&&j<23)R(8-w/2+3,-8+j,w-6,1,j%5===0?H_[1]:'#3a261e')}
    if(!vor&&mit){leute(S.party[0],0,-17,1);leute(mit,0,-8)}else{if(mit)leute(mit,0,-19);leute(S.party[0],0,-10,1)}
    for(const s of[-1,1]){g.strokeStyle='#caa070';g.lineWidth=1.6;g.beginPath();g.moveTo(x+8+s*7,y+5);g.lineTo(x+8+s*18,y+7+ru*5);g.stroke();R(8+s*18-2,6+ru*5,4,3,'#8a5a34')}
    for(let j=16;j<27;j++){const u=(j-13)/13.5,w=20*Math.sqrt(Math.max(0,1-u*u*(((j<13)!==vor)?.96:.55)));R(8-w/2,-8+j,w,1,j===16?'#d8a870':j===17?H_[3]:j>24?H_[1]:H_[2])}}
  g.globalAlpha=.7;R(seite?-13:-4,seite?16:18,9,1,'#eef8ff');R(seite?16:12,seite?16:17,9,1,'#cfe8f8');g.globalAlpha=1;
  return true}
