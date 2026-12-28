// Sunseal · Nimmertag, das Tal der Vampirfürstin Isaura: Dorf, Schloss und Keller, Einrichtung, Licht, Preise, der Aufpasser
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach zurufe.js, vor nimmerstory.js und start.js). Leute: nimmergegner.js, Geschichte: nimmerstory.js
/* Hinein führt die schwarze Kutsche am Grenzweg (ab Kapitel 2, Tag und Nacht). Im Tal ist immer Nacht, darum hat Vampirblut dort immer die volle Kraft.
   nmStand(): 2 willkommen (Vampirblut), 1 gern gesehen (Adalbert ist besiegt), 0 kühl (Vampir, der Ewald getötet hat), -1 geduldet
   Davon hängen Preise, Zimmer, Sätze und der Aufpasser Egmont ab. */
const NM_KARTEN=new Set(['nimmertag','nimmerschloss','nimmerkeller']),NM_KUTSCHE=[18,12],NM_AN=[13,19];
const nmHier=(m=S&&S.map)=>NM_KARTEN.has(m);
const nmDa=()=>!!(S&&!S.tt&&!S.rb&&S.flags.hirte&&S.chap>=2);
const nmStand=()=>vpBlut()?S.flags.nmJ===3?0:2:S.flags.nmZ>=4?1:-1;

for(const id of['adalbert','nmvinzenz','nmegmont','nmbalthas'])A_EXTRA[id]=A_EXTRA.vampir;

/* ---------- Karten ---------- */
// § Schlossgrund, Ð Schlosswand, ð Steinboden, þ Teppich, Þ Säule, Đ Kellerwand, đ Kellerboden
MAPS.nimmertag={name:'Nimmertag',bg:'moor',lv:12,rows:[
  'TTTTTTTT§§§§§§§§§§§§TTTTTTTT',
  'TTT...TT§§§§§§§§§§§§TT...TTT',
  'TT.....T§§§§§§§§§§§§T.....TT',
  'T.......§§§§§§§§§§§§.......T',
  'T.......§§§§§§§§§§§§.......T',
  'T.......§§§§§,,§§§§§.......T',
  'T............,,............T',
  'TT...........,,...........TT',
  'T..RRRR......,,......RRRR..T',
  'T..HHHH......,,......HHHH..T',
  'T..HDHH......,,......HHDH..T',
  'T...,.....,,,,,,,,.....,...T',
  'T...,,,,,,,,,,,,,,,,,,,,...T',
  'TT........,,~,,,,,........TT',
  'TT........,,,,,,,,MM.......T',
  'T..RRRRR.....,,......RRRR..T',
  'T..HHHHH.....,,......HHHH..T',
  'T..HHDHH.....,,......HDHH..T',
  'T....,.......,,.......,....T',
  'T....,,,,,,,,,,,,,,,,,,....T',
  'TTTT....TT...,,....TT...TTTT',
  'TTTTTTTTTTTTT,,TTTTTTTTTTTTT'],
  exits:[{x:13,y:21,to:'feld',tx:18,ty:13},{x:14,y:21,to:'feld',tx:18,ty:13},{x:13,y:5,to:'nimmerschloss',tx:11,ty:16},{x:14,y:5,to:'nimmerschloss',tx:12,ty:16}]};
MAPS.nimmerschloss={name:'Isauras Schloss',bg:'thron',lv:12,rows:[
  'ÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐ',
  'ÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐÐ',
  'ÐÐÐÐÐÐÐððþþþþþþððÐÐÐÐÐÐÐ',
  'ÐðððððÐððþþþþþþððÐðððððÐ',
  'ÐðððððÐððððþþððððÐðððððÐ',
  'ÐðððððÐðÞððþþððÞðÐðððððÐ',
  'ÐðððððÐððððþþððððÐðððððÐ',
  'ÐððððððððððþþððððððððððÐ',
  'ÐðððððÐððððþþððððÐðððððÐ',
  'ÐÐÐÐÐÐÐðÞððþþððÞðÐÐÐÐÐÐÐ',
  'ÐÐÐÐÐÐÐððððþþððððÐÐÐÐÐÐÐ',
  'ÐðððððÐððððþþððððÐðððððÐ',
  'ÐðððððÐððððþþððððÐðððððÐ',
  'ÐðððððððÞððþþððÞðððððððÐ',
  'ÐðððððÐððððþþððððÐðððððÐ',
  'ÐðððððÐððððþþððððÐðððððÐ',
  'ÐÐÐÐÐÐÐððððþþððððÐÐÐÐÐÐÐ',
  'ÐÐÐÐÐÐÐÐÐÐÐþþÐÐÐÐÐÐÐÐÐÐÐ'],
  exits:[{x:11,y:17,to:'nimmertag',tx:13,ty:6},{x:12,y:17,to:'nimmertag',tx:14,ty:6}]};
MAPS.nimmerkeller={name:'Der alte Keller',bg:'kerker',lv:14,rows:[
  'ĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐ',
  'ĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐĐ',
  'ĐĐđđđđĐđđđđđđĐđđđđĐĐ',
  'ĐĐđđđđĐđđđđđđĐđđđđĐĐ',
  'ĐĐđđđđĐđđđđđđĐđđđđĐĐ',
  'ĐĐđđđđđđđđđđđđđđđđĐĐ',
  'ĐĐđđđđđđđđđđđđđđđđĐĐ',
  'ĐĐđđđđđđđđđđđđđđđđĐĐ',
  'ĐĐđđđđđđđđđđđđđđđđĐĐ',
  'ĐĐđđđđđđđđđđđđđđđđĐĐ',
  'ĐĐĐĐĐĐĐĐđđđđĐĐĐĐĐĐĐĐ',
  'ĐĐĐĐĐĐĐĐđđđđĐĐĐĐĐĐĐĐ',
  'ĐĐĐĐĐĐĐĐđđđđĐĐĐĐĐĐĐĐ',
  'ĐĐĐĐĐĐĐĐĐđĐĐĐĐĐĐĐĐĐĐ'],
  exits:[{x:9,y:13,to:'nimmerschloss',tx:20,ty:13}]};
// Der Ausgang am Grenzweg liegt unter der Kutsche. Er zeigt nur dem Zielpfeil den Weg, betreten kann man ihn nicht
MAPS.feld.exits.push({x:NM_KUTSCHE[0],y:NM_KUTSCHE[1],to:'nimmertag',tx:NM_AN[0],ty:NM_AN[1],deny:async()=>true});
MAPS.nimmerschloss.exits.push({x:22,y:11,to:'nimmerkeller',tx:9,ty:12,deny:async()=>!(S.flags.nmZ>=3)});
OUTDOOR.add('nimmertag');for(const k of NM_KARTEN)IMMER_NACHT.add(k);
ORT_IMMER.add('nimmertag');
Object.assign(KG_KARTE,{nimmertag:'grab',nimmerschloss:'glashalle',nimmerkeller:'nimmerkeller'});for(const k of NM_KARTEN)MAPS[k].bg=KG_KARTE[k];

/* ---------- Böden und Wände ---------- */
for(const c of'§ÐÞĐ')SOLID.add(c);
{
  const R=k=>k.map(lsC);
  const gr=lsTon(['#1e3a3c','#264648','#2e5250'],22,901),gd=lsC('#16302f'),gh=lsC('#4a7a70');
  lsArt('nmgras',5,(x,y)=>{const r=lsRnd(x,y,902);return r<.04?gd:r>.968?gh:gr(x,y)});LS_FLUR.add(LS_NR.nmgras);
  const p=R(['#4a4058','#524762','#5a4e6a','#443a50']),pf=lsC('#2a2338'),pl=lsC('#786a8c');
  lsArt('nmweg',2,(x,y)=>{const j=Math.floor(y/6),xx=x+(j&1)*6,i=Math.floor(xx/12);if(y-j*6===5||xx-i*12===11)return pf;if(y-j*6===0&&lsRnd(i,j,904)>.55)return pl;return p[lsRnd(i,j,903)*4|0]},{ruhig:1});
  const a=R(['#3a3044','#40354c']),b=R(['#5a4e62','#62566a']),f=lsC('#241c2e'),l=lsC('#7a6c84');
  lsArt('nmstein',1,(x,y)=>{const u=x&15,v=y&15;if(u===15||v===15)return f;const s=((x>>4)+(y>>4))&1;if(v===0&&u<11)return s?l:lsHell(b[0],.92);return lsHell((s?b:a)[lsRnd(x>>4,y>>4,905)*2|0],.95+.1*lsRausch(x,y*2,9,906))},{ruhig:1});
  const te=lsC('#6e1020'),td=lsC('#540a18'),tg=lsC('#c8963c');
  lsArt('nmteppich',2,(x,y)=>{const q=(x+y)%12,w=((x-y)%12+12)%12;return q===6&&w===6?tg:q===6||w===6?td:lsHell(te,.94+.1*lsRnd(x,y,907))});
  const wa=R(['#4a4058','#52465f','#443a50']),wf=lsC('#2c2438');
  lsArt('nmwand',9,(x,y)=>lsHell(lsC('#1c1626'),.9+.2*lsRausch(x,y,8,908)),{hoch:15,ruhig:1,lippe:'#8a7a9a',
    wand:(x,y,t,h)=>{if(t<2)return lsC(t?'#7a5a28':'#c8963c');if(t>h-4)return lsC(t===h-3?'#6a4a30':'#3a2418');const j=(t-2)>>2,i=Math.floor((x+(j&1)*5)/10);return(t-2)%4===3||(x+(j&1)*5)%10===9?wf:lsHell(wa[lsRnd(i,j+(y>>4)*7,909)*3|0],1.08-.3*t/h)}});
  const kb=lsTon(['#2c2830','#35303a','#3e3844'],14,911),kd=lsC('#1c1820'),kr=lsC('#5a1420');
  lsArt('nmkeller',1,(x,y)=>{const j=Math.floor(y/8),i=Math.floor((x+(j&1)*7)/15);if(y-j*8===7||(x+(j&1)*7)%15===14)return kd;return lsRausch(x,y,11,912)>.86?kr:lsHell(kb(x,y),.92+.16*lsRnd(i,j,913))},{ruhig:1});
  const kw=R(['#3a3440','#433c4a','#332d38']),kf=lsC('#1a161e');
  lsArt('nmkellerw',9,(x,y)=>lsHell(lsC('#141018'),.9+.2*lsRausch(x,y,8,914)),{hoch:14,ruhig:1,lippe:'#6a6070',wand:(x,y,t,h)=>{const j=t>>2,i=Math.floor((x+(j&1)*6)/12);return t%4===3||(x+(j&1)*6)%12===11?kf:lsHell(kw[lsRnd(i,j+(y>>4)*5,915)*3|0],1.1-.4*t/h)}});
  Object.assign(LS_BODEN,{'§':'nmgras','Ð':'nmwand','ð':'nmstein','þ':'nmteppich','Þ':'nmstein','Đ':'nmkellerw','đ':'nmkeller'});
  LS_KARTE.nimmertag={'.':'nmgras',T:'nmgras',',':'nmweg','~':'nmweg',M:'nmweg'};
}
{const alt=paint,F={'§':'#264648','Ð':'#1c1626','ð':'#4a4058','þ':'#6e1020','Þ':'#8a7a9a','Đ':'#141018','đ':'#35303a'};paint=function(t,ch,v){if(!F[ch])return alt(t,ch,v);t.fillStyle=F[ch];t.fillRect(0,0,16,16)}}

/* ---------- Dorfhäuser ---------- */
GB_DACH.wein=['#3a1424','#54203a','#7a3852','#200a16'];
GB_STIL.nimmertag={dach:['wein','schiefer'],je:{3:'wein',21:'schiefer'},wand:['#8a8094','#5e566c','#aaa0b2'],balken:'#241a28'};

/* ---------- Das Schloss: einmal ins Kartenbild gemalt ---------- */
function nmSchlossMalen(t){
  const R=(x,y,w,h,c)=>{t.fillStyle=c;t.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},K='#0c0812',ST=['#2c2438','#3a3048','#463a56','#574a68','#7a6c8c'],F=95;
  t.fillStyle='rgba(6,4,14,.4)';t.beginPath();t.ellipse(224,F+2,98,8,0,0,7);t.fill();
  const mauer=(x,y,w,h)=>{R(x-1,y-1,w+2,h+2,K);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const r=j>>2,q=(i+(r&1)*4)>>3,k=i/w;let c=lsRnd(x+q,y+r,921);c=(j%4===3||(i+(r&1)*4)%8===7)?ST[0]:ST[1+(c*2|0)+(k<.18?1:0)-(k>.8?1:0)];R(x+i,y+j,1,1,c)}R(x,y,1,h,ST[4])};
  const spitz=(m,y,b,h,c=['#2a1020','#4a1c34','#7a3450'])=>{for(let j=0;j<h;j++){const w=(j/h)**1.25*b/2;R(m-w-1,y-h+j,w*2+2,1,K);R(m-w,y-h+j,w*2,1,j%5===4?c[0]:c[1]);R(m-w,y-h+j,Math.max(1,w*.4),1,c[2])}R(m-b/2-2,y-1,b+4,2,K);R(m,y-h-5,1,6,'#c8963c');R(m-1,y-h-3,3,1,'#c8963c')};
  const fenster=(x,y,h,an=1)=>{R(x-1,y-2,6,h+3,K);R(x,y-1,4,h+1,an?'#a81c30':'#1a1424');R(x+1,y-2,2,1,K);if(an){R(x,y,1,h,'#ff6a5a');R(x+1,y+1,1,h-2,'#ffb080')}R(x,y+(h>>1),4,1,K)};
  const zinnen=(x,y,w)=>{for(let i=0;i<w;i+=7){R(x+i-1,y-4,6,5,K);R(x+i,y-3,4,4,ST[3]);R(x+i,y-3,4,1,ST[4])}};
  // hintere Türme, Flügel, Ecktürme, Torturm
  mauer(182,30,16,40);spitz(190,31,20,26);mauer(250,24,16,46);spitz(258,25,20,24);fenster(188,40,8);fenster(256,34,8);
  mauer(140,52,168,F-52);zinnen(140,52,168);
  for(const x of[130,292]){mauer(x,34,26,F-34);spitz(x+13,35,32,30);fenster(x+11,46,9);fenster(x+11,68,9,x<200)}
  for(const x of[166,180,258,272])fenster(x,64,13);
  mauer(202,28,44,F-28);spitz(224,29,52,27);
  // Rosette, Banner, Tor mit Stufen
  for(let r=9;r>0;r--){t.fillStyle=r===9?K:r===8?'#c8963c':r%3?'#8a1428':'#ff6a5a';t.beginPath();t.arc(224,44,r,0,7);t.fill()}for(let i=0;i<6;i++){const a=i*Math.PI/6;for(let r=-7;r<8;r++)R(224+Math.cos(a)*r,44+Math.sin(a)*r,1,1,K)}
  for(const x of[206,236]){R(x-1,56,8,22,K);R(x,56,6,20,'#8a1428');R(x,56,2,20,'#b82a40');R(x+1,76,2,2,'#8a1428');R(x+4,76,2,2,'#8a1428');R(x+2,61,2,5,'#e8c060');R(x+1,63,4,1,'#e8c060')}
  for(let j=0;j<32;j++){const w=j<10?Math.sqrt(1-((10-j)/10)**2)*13:13;R(224-w-2,64+j,w*2+4,1,'#c8963c');R(224-w-1,64+j,w*2+2,1,K);R(224-w,64+j,w*2,1,'#180c18')}
  for(let j=0;j<20;j++)R(224-9+j*.1,76+j,18-j*.2,1,j%3?'#3a1420':'#4e1c2a');t.fillStyle='rgba(255,120,90,.22)';t.fillRect(213,78,22,18);
  for(let j=0;j<3;j++)R(206-j*2,F-1+j*2,36+j*4,2,['#8a7a9a','#6a5c7a','#4e4260'][j])}
// Säulen im Saal: dunkler Stein mit goldenem Fuß
function nmSaeulen(t,L,R){MAPS.nimmerschloss.rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='Þ')return;const X=x*16,Y=y*16;R(X-1,Y+12,18,5,'rgba(6,4,14,.4)');R(X+1,Y-22,14,37,'#0c0812');R(X+2,Y-21,12,35,'#3a3048');R(X+2,Y-21,3,35,'#8a7a9a');R(X+5,Y-21,2,35,'#5e5270');R(X+11,Y-21,3,35,'#241c30');for(const y0 of[-22,11]){R(X,Y+y0,16,5,'#0c0812');R(X+1,Y+y0+1,14,3,'#c8963c');R(X+1,Y+y0+1,14,1,'#f0d088')}}))}

/* ---------- Dinge ---------- */
const NM_ROT=['#3a0a14','#8a1428','#d83a4a'];
// Die schwarze Kutsche: Pferd nach rechts, vier Felder breit; das Feld der Tür ist x
osDing('nmkutsche',[20,34,86,54],(R,v,Z)=>{const K='#0c0812',S_='#1c1626',H_='#4a4058';
  for(const x of[-8,14]){Z.kugel(x,8,7,7,['#241c30','#3a3048']);Z.kugel(x,8,5,5,['#120c18','#1c1424']);for(let i=0;i<4;i++){const a=i*Math.PI/4;Z.linie(x-Math.cos(a)*5,8-Math.sin(a)*5,x+Math.cos(a)*5,8+Math.sin(a)*5,1,'#8a7a9a')}Z.kugel(x,8,1.6,1.6,['#c8963c','#f0d088'])}
  // Kasten mit geschwungenem Boden, Dach und Vorhang
  for(let j=0;j<24;j++){const e=j>17?(j-17)*1.2:0;R(-14+e,-18+j,34-e*2,1,j<2?H_:j%9===8?K:S_)}R(-14,-18,2,18,H_);R(-16,-22,38,4,K);R(-15,-21,36,2,'#3a3048');R(-15,-21,36,1,'#7a6c8c');for(const x of[-15,3,20])R(x-1,-25,2,4,'#c8963c');
  R(-3,-16,11,20,K);R(-2,-15,9,18,'#2a2036');R(-1,-14,7,8,'#6a0c20');R(-1,-14,2,8,'#a82038');R(5,-4,1,3,'#f0d088');for(const x of[-11,11]){R(x-1,-15,8,10,K);R(x,-14,6,8,'#6a0c20');R(x,-14,2,8,'#a82038')}R(0,1,5,2,'#c8963c');
  // Bock mit Kutscher
  R(20,-8,9,3,K);R(21,-7,7,1,'#6a0c20');R(20,-6,3,12,S_);
  // Pferd
  const P=['#0e0a14','#1c1624','#2e263a'];Z.kugel(40,-2,10,6,P);R(31,1,3,13,P[1]);R(35,2,2,12,P[0]);R(45,1,3,13,P[1]);R(42,2,2,12,P[0]);for(const x of[31,35,42,45])R(x,13,3,2,'#5a4e6a');
  Z.linie(46,-5,51,-14,5,P[1]);Z.kugel(54,-15,5,3.4,P);R(56,-15,4,4,P[1]);R(50,-20,2,4,P[1]);R(55,-16,1,1,'#ff5a5a');for(let i=0;i<6;i++)R(45+i,-7-i*2,2,4,'#3a2c4a');Z.linie(30,-4,27,8,2,'#3a2c4a');R(50,-23,2,4,'#c02038');Z.linie(29,-6,50,-12,1,'#c8963c')},
  {fuss:[22,15,34],licht:[40,'255,90,70',-12,-14,.7],leben:(R,x,y)=>{const f=.6+.4*Math.sin(now/240);for(const a of[-17,22]){R(x+a-1,y-17,5,7,'#0c0812');R(x+a,y-16,3,5,f>.7?'#ff8a6a':'#e8503c');R(x+a+1,y-15,1,2,'#ffe0b0')}const k=(now/2600)%1;if(k<.4){g.globalAlpha=.3*(1-k/.4);R(x+61+k*14,y-13-k*4,3,2,'#c8d0e0');g.globalAlpha=1}}});
osDing('nmlaterne',[6,24,28,42],(R,v,Z)=>{R(7,-12,2,25,'#2a2234');R(7,-12,1,25,'#5e5270');R(5,12,6,2,'#2a2234');R(8,-15,7,2,'#2a2234');R(12,-13,1,3,'#5e5270');R(9,-10,7,9,NM_ROT[1]);R(9,-10,2,9,NM_ROT[2]);R(10,-11,5,1,'#c8963c');R(10,-1,5,1,'#c8963c');R(12,-8,2,5,'#ffc890')},{licht:[60,'255,96,80',12,-5,.85],fuss:[8,14,5],
  leben:(R,x,y,e)=>{const a=.14+.05*Math.sin(now/300+e.x);hsSchein(x+12,y-5,13,'#ff5a4a',a)},t:['Eine rote Laterne. In diesem Tal löscht sie nie jemand.','A red lantern. In this valley, nobody ever puts them out.']});
osDing('nmgrab',[4,12,26,30],(R,v,Z)=>{const F=[['#4a4458','#6a6278','#8c849a'],['#3e4854','#5a6674','#7c8a98']][v%2];for(let j=0;j<16;j++){const e=j<4?4-j:0;R(2+e,-3+j,12-e*2,1,F[1]);R(2+e,-3+j,2,1,F[2]);R(12-e,-3+j,2,1,F[0])}R(5,2,6,1,F[0]);R(6,5,4,1,F[0]);R(4,8,8,1,F[0]);if(v>1){R(7,-9,2,6,F[1]);R(5,-7,6,2,F[1])}},{fuss:[8,14,8],t:['Ein altes Grab. Der Name ist gepflegt, das Gras ist geschnitten.','An old grave. The name is well kept, the grass is trimmed.']});
osDing('nmgrablinnea',[10,16,38,34],(R,v,Z)=>{const F=['#8a8298','#b4acc0','#e0dae8'];for(let j=0;j<18;j++){const e=j<5?5-j:0;R(1+e,-6+j,14-e*2,1,F[1]);R(1+e,-6+j,3,1,F[2]);R(12-e,-6+j,3,1,F[0])}R(4,0,8,1,F[0]);R(5,3,6,1,F[0]);for(let i=0;i<9;i++){const x=-7+i*3.6,y=9+(i*5)%4;R(x,y,1,4,'#3a6a5a');R(x-1,y-1,3,2,'#f4eefc');R(x,y-2,1,1,'#ffffff')}},{fuss:[8,14,12],licht:[24,'200,200,255',8,8,.4]});
osDing('nmblumen',[2,6,20,20],(R,v)=>{for(let i=0;i<6;i++){const x=lsRnd(i,v,931)*14,y=lsRnd(v,i,932)*9;R(x+1,y,1,4,'#3a6a5a');R(x,y-1,3,2,v%2?'#e8dcf8':'#c8303e');R(x+1,y-2,1,1,v%2?'#ffffff':'#ff8a80')}},{flach:1,roh:1});
osDing('nmbank',[2,8,24,26],(R,v,Z)=>{R(0,0,16,3,'#5e5270');R(0,0,16,1,'#8a7a9a');R(0,5,16,3,'#4a4058');R(0,5,16,1,'#8a7a9a');for(const x of[1,13])R(x,3,2,11,'#2a2234')},{fuss:[8,13,9],t:['Eine Bank mit Blick auf den Mond. Er steht hier immer an derselben Stelle.','A bench with a view of the moon. Here it always hangs in the same place.']});
// Schloss innen
osDing('nmthron',[10,44,54,62],(R,v,Z)=>{const K='#120a14';R(-2,8,36,7,'#4a4058');R(-2,8,36,2,'#8a7a9a');for(let j=0;j<44;j++){const e=j<10?(10-j)*1.1:0;R(3+e,-36+j,26-e*2,1,j<2?'#f0d088':'#2a1c2c')}for(const x of[3,27]){R(x,-30,2,40,'#c8963c');R(x,-30,1,40,'#f0d088')}for(let j=0;j<24;j++)R(7,-26+j,18,1,j%6===5?'#6a0c20':'#8a1428');R(7,-26,4,24,'#b82a40');R(6,-3,20,6,'#a01c34');R(6,-3,20,2,'#d83a4a');R(5,3,22,6,'#3a2030');for(const x of[1,26]){R(x,-6,5,14,'#3a2434');R(x,-6,5,2,'#f0d088')}
    Z.kugel(16,-34,4,4,['#8a1428','#d83a4a','#ff9a90']);for(const[x,y]of[[5,-34],[27,-34]]){R(x,y-6,1,8,'#c8963c');R(x-1,y-7,3,2,'#f0d088')}},{fuss:[16,14,18]});
osDing('nmfenster',[2,32,22,48],(R)=>{for(let j=0;j<34;j++){const e=j<8?(8-j)*.9:0;R(1+e,-28+j,14-e*2,1,'#1a1428');if(j>1&&j<32)R(3+e,-28+j,10-e*2,1,j<18?'#8aa0d8':'#5a70b0')}R(4,-16,3,3,'#e8eeff');R(7,-25,1,31,'#1a1428');for(const y of[-14,-4])R(3,y,10,1,'#1a1428');for(const[x,y]of[[4,-9],[10,-20],[11,-1]])R(x,y,2,3,'#c0304a')},{flach:1,licht:[40,'150,170,255',8,-8,.4]});
osDing('nmbanner',[2,28,22,40],(R)=>{R(1,-24,14,2,'#c8963c');for(let j=0;j<26;j++)R(2,-22+j,12,1,j>21&&(j%2)?'#6a0c20':'#8a1428');R(2,-22,3,26,'#b82a40');for(let j=0;j<10;j++){const w=Math.sqrt(25-(j-4.5)**2)|0;R(8-w,-16+j,w*2,1,'#f0d088');R(10-w,-17+j,w*2-1,1,'#8a1428')}},{flach:1});
// Das Bild: Isaura mit ihrer Tochter. v 0 ohne Gesicht, 1 mit Gesicht
osDing('nmbild',[4,34,42,46],(R,v)=>{R(-1,-30,34,34,'#c8963c');R(0,-29,32,32,'#f0d088');R(1,-28,30,30,'#6a4a20');R(2,-27,28,28,'#2a2438');for(let i=0;i<12;i++)R(3+lsRnd(i,1,941)*24,-26+lsRnd(i,2,941)*12,2,1,'#3a3450');
    R(7,-13,11,14,'#6a0c20');R(8,-13,3,14,'#9a1c34');R(9,-22,8,10,'#ece6f2');R(10,-21,6,8,'#e8d4d8');R(11,-18,1,1,'#7a2a3a');R(14,-18,1,1,'#7a2a3a');R(12,-15,2,1,'#a04050');R(9,-25,8,2,'#e0b040');for(const x of[9,12,16])R(x,-26,1,2,'#e0b040');
    R(18,-5,9,6,'#e8e0d0');R(19,-13,7,8,'#d8a860');R(20,-12,5,6,v?'#f0d0c0':'#8a8290');if(v){R(21,-10,1,1,'#4a6a4a');R(23,-10,1,1,'#4a6a4a');R(21,-8,3,1,'#c06060');R(22,-8,1,1,'#ffffff')}else{R(20,-11,5,1,'#a09aa8');R(21,-9,3,1,'#746c7c')}R(16,-4,3,2,'#e8d4d8')},{flach:1,licht:[30,'255,200,140',16,-12,.4]});
osDing('nmbett',[4,30,42,48],(R)=>{R(-1,-24,34,3,'#3a1420');R(-1,-24,34,1,'#c8963c');R(0,-21,32,14,'#4a0e1e');R(0,-21,4,14,'#7a1c30');for(const x of[-1,30]){R(x,-21,3,36,'#3a2434');R(x,-21,1,36,'#7a5a6a')}R(2,-7,28,8,'#e8e0ec');for(const x of[4,18]){R(x,-6,10,6,'#ffffff');R(x,-1,10,1,'#b8b0c4')}R(2,1,28,12,'#8a1428');R(2,1,28,3,'#d8c8d8');R(2,4,4,9,'#b82a40');for(let i=0;i<4;i++)R(9+i*6,7,2,2,'#c8963c');R(1,12,30,2,'#3a2434')},{fuss:[16,14,18]});
osDing('nmregal',[2,22,36,40],(R)=>{R(-1,-18,34,33,'#3a2430');R(-1,-18,34,2,'#7a5a4a');for(const y of[-9,0,9]){R(0,y,32,2,'#6a4a3c');let x=1;for(let i=0;x<30;i++){const w=2+(lsRnd(i,y+9,951)*2|0),h=5+(lsRnd(y+9,i,952)*3|0);if(lsRnd(i,y+9,953)>.1){R(x,y-h,w,h,['#8a2436','#3a5a6a','#6a5a2a','#4a3a6a','#7a6a5a'][lsRnd(i,y+9,954)*5|0]);R(x,y-h+1,w,1,'#d8b060')}x+=w+(i%4===3?1:0)}}},{t:['Bücher über das Licht, dreihundert Jahre alt. Am Rand steht oft: „Stimmt nicht.“','Books about the Light, three hundred years old. The margins often say: “Not true.”']});
osDing('nmsarg',[2,12,38,28],(R,v)=>{R(0,0,32,12,'#2a1c22');R(2,-2,28,12,v?'#120a10':'#5a3a34');if(v){R(3,-1,26,9,'#6a0c20');R(4,0,8,5,'#d8c8d8');R(2,10,30,4,'#5a3a34');R(2,10,30,1,'#8a5e50')}else{R(2,-2,28,2,'#8a5e50');R(14,0,3,7,'#c8963c');R(12,2,7,2,'#c8963c')}},{fuss:[16,12,18],t:['Ein Sarg mit einem Namensschild. Innen ist er ordentlich gemacht wie ein Bett.','A coffin with a nameplate. Inside, it is made up as neatly as a bed.']});
osDing('nmkaefig',[2,20,22,36],(R)=>{R(0,-16,16,2,'#8a8294');R(0,12,16,2,'#8a8294');for(let x=0;x<16;x+=3)R(x,-15,1,28,'#a8a0b4')},{roh:1});
osDing('nmtreppe',[4,10,40,28],(R,v)=>{R(-1,-6,34,20,'#4a4058');R(-1,-6,34,1,'#8a7a9a');R(1,-4,30,17,'#0a0610');for(let i=0;i<5;i++)R(2+i*2,11-i*3,28-i*4,2,['#6a5c7a','#54485f','#3e344a','#2a2234','#1a1422'][i]);if(v)for(let x=2;x<30;x+=4){R(x,-7,1,20,'#8a8294')}},{flach:1});
osDing('nmtuer',[2,16,22,34],(R)=>{for(let j=0;j<27;j++){const e=j<5?5-j:0;R(0+e*.8,-13+j,16-e*1.6,1,j%7===6?'#3a2018':'#6a3c2a')}R(2,-11,1,24,'#8a5a40');R(12,1,2,3,'#f0d088');for(const y of[-6,7])R(0,y,9,2,'#2a2234')});
osDing('nmkerben',[2,14,16,30],(R)=>{R(4,-10,6,24,'#6a4a30');R(4,-10,2,24,'#9a7450');R(9,-10,1,24,'#4a3020');for(const[y,w]of[[9,3],[6,4],[2,3],[-1,4],[-5,4]])R(5,y,w,1,'#241408')},{fuss:[7,14,6]});
// Kleiner Tisch mit Bechern vor dem Wirtshaus heißt tvtisch (taverne.js), der hohe Kerzenständer leuchter (orte.js)

/* ---------- Wo steht was? ---------- */
const nmBoden={nimmertag:[nmSchlossMalen],
  nimmerschloss:[nmSaeulen,['nmbanner',7,1,{dy:14}],['nmbanner',16,1,{dy:14}],['nmfenster',8,1,{dy:14}],['nmfenster',15,1,{dy:14}],['nmfenster',1,2,{dy:14}],['nmfenster',5,2,{dy:14}],['nmfenster',19,2,{dy:14}],['nmfenster',22,2,{dy:14}],['nmbanner',21,10,{dy:14}],['nmbanner',18,10,{dy:14}]]};
for(const k of NM_KARTEN)LS_NACH[k]=(t,L,R)=>{for(const e of nmBoden[k]||[]){if(typeof e==='function'){e(t,L,R);continue}const[n,x,y,o={}]=e,m=OS_ART[n].mass;t.drawImage(osMal(n,o.v|0),x*16+(o.dx|0)-m[0],y*16+(o.dy|0)-m[1])}};
OS_DINGE.nimmertag=[[11,18],[16,18],[9,13],[18,11],[11,7],[16,7],[6,11],[21,11],[7,18],[20,18]].map(([x,y])=>['nmlaterne',x,y]).concat(
  [['nmgrab',21,3],['nmgrab',25,3,{v:1}],['nmgrab',25,5,{v:2}],['nmgrab',21,5,{v:3}],['nmbank',10,10],['nmbank',17,10],['nmbank',5,6]]);
OS_ZIER.nimmertag=[];
OS_DINGE.nimmerschloss=[['leuchter',9,4],['leuchter',14,4],['leuchter',7,8],['leuchter',16,8],['leuchter',7,15],['leuchter',16,15],['leuchter',2,8],['leuchter',18,3],['leuchter',5,11],['ruestung',9,16,{t:['Eine alte Rüstung mit einer Sonne auf der Brust. Jemand hat sie zugehängt.','An old suit of armor with a sun on its chest. Somebody has hung a cloth over it.']}],['ruestung',14,16,{t:['Eine alte Rüstung. Sie ist so klein, dass sie einem Kind gepasst hätte.','An old suit of armor. It is so small that it would have fitted a child.']}]];
OS_DINGE.nimmerkeller=[['tvfass',2,9],['tvfass',3,9],['tvfass',2,8],['tvfass',17,9],['tvfass',16,9],['tvfass',17,8],['mondkerze',7,2],['mondkerze',12,2],['mondkerze',7,9],['mondkerze',12,9],['mondkerze',6,5],['mondkerze',13,5]];
OS_LEBEN.nimmertag=(x,y)=>{OS_TIER.funken(x,y,[[3,5],[6,8],[22,4],[24,8],[4,13],[23,13],[12,8],[17,17]],'255,120,110',1);OS_TIER.nebel(x,y,5,'120,120,170',.1);
  for(let i=0;i<4;i++){const t=now/1000*(.35+i*.06)+i*1.7,X=224+Math.cos(t)*(70+i*14)-x|0,Y=26+Math.sin(t*1.3)*16+i*5-y|0,u=(now/90+i|0)%2;if(X<-8||Y<-8||X>W+8||Y>H)continue;g.fillStyle='#08050e';g.fillRect(X-1,Y,3,2);g.fillRect(X-4,Y-(u?2:-1),3,1);g.fillRect(X+2,Y-(u?2:-1),3,1)}};

/* ---------- Licht, Wetter, Klang, Karte ---------- */
LI_ORT.nimmertag={...LI_ORT.kessel,t:['#ffffff','#c8c4ee'],strahl:['170,176,255',.22,5],sonne:['190,170,255',.16],kante:['196,196,255',.75],radius:null};
LI_ORT.nimmerschloss={art:'innen',t:['#ffe8dc','#a89ac8'],kante:['255,170,150',.65],strahl:['170,180,255',.22,5],radius:[86,'255,180,150',.35]};
LI_ORT.nimmerkeller={art:'innen',t:['#c8b8c8','#8a80a8'],kante:['255,120,110',.7],radius:[80,'230,180,190',.45]};
WE_ORT.nimmertag={immer:{nebel:.18},w:[[.6,'klar'],[1,'nebel']]};WE_NEBEL.nimmertag='#a8a4cc';
WM.nimmertag=[330,62];WMN.nimmertag='Nimmertag';WK_LAND.nimmertag='nimmer';WK_FARBE.nimmer=['#8a84a0','#7c7694'];
WK_ZEICHEN.nimmer=R=>{R(5,9,2,3,'#3a2c3a');R(2,5,8,4,'#4a4a6a');R(3,3,6,2,'#5e5e82');R(4,1,3,2,'#5e5e82')};
WK_MALE.nimmertag=R=>{wkTurm(R,5,23,5,12,'#6a5c7c','#4a3e5a');wkTurm(R,24,23,5,12,'#6a5c7c','#4a3e5a');R(9,14,16,9,'#5a4c6a');R(20,14,5,9,'#443852');wkTurm(R,13,18,8,13,'#7a6a8e','#54466a');R(15,18,4,5,'#1a101c');for(const[a,b]of[[7,15],[26,15],[16,9],[11,17],[22,17]])R(a,b,2,2,'#e83a44');R(28,0,4,4,'#f4ecd8');R(27,0,3,3,'#8a84a0')};
TRAVEL.push(['nimmertag',NM_AN[0],NM_AN[1],nmDa]);NO_TRAVEL.nimmerkeller='Aus dem Keller führt nur die Treppe hinaus.';
SVC_ID.nmrufina='h';SVC_ID.nmvinzenz='g';

/* Kampfhintergrund: Gewölbe mit Fässern und zwölf Nischen, eine rote Rosette in der Mitte */
KG_AMB.nimmerkeller={n:14,col:['#ff8a90','#8a3040'],vy:[-4,-1],vx:[-2,2],sz:[1,1]};
KG_BILD.nimmerkeller=K=>{
  K.fels(0,0,320,90,['#0c080e','#1a141e','#28202e','#382e40','#4a3e54','#5e5068'],961,26,18);
  K.schein(160,44,70,'#a01c34',.5,50);
  for(const m of[34,80,240,286])K.flaeche(m-17,16,m+17,88,(x,y)=>!kgBogen(x,y,m,15,20,90)?0:!kgBogen(x,y,m,12,24,90)?'#6a5c74':y>44&&Math.abs(x-m)<8?(Math.abs(x-m)>6||y<47?'#8a5e50':'#4a2c2c'):'#0a060c');
  K.flaeche(126,8,195,86,(x,y)=>{if(!kgBogen(x,y,160,32,14,90))return 0;if(!kgBogen(x,y,160,28,19,90))return'#8a7a94';const d=Math.hypot(x-160,y-42);if(d<20){if(d>18)return'#c8963c';const w=((Math.atan2(y-42,x-160)/6.283+.5)*12)%1;return Math.abs(w-.5)>.44||Math.abs(d-10)<.7?'#1a0a10':d<4?'#ffb0a0':d<10?'#d8384a':'#8a1428'}return y>66?'#1c1218':'#140c14'});
  K.leuchten([[160,42,50,'#ff4a5a',.5]],{ps:3600,pulse:[.6,1]});
  for(const x of[58,104,216,262])kgSaeule(K,x,0,95,13,['#0c080e','#2c2434','#443a50','#5e5270','#8a7a9a'],1);
  kgFliesen(K,90,20,['#0c080e','#2a222e','#302734','#382e3e','#403546'],962);kgTeppich(K,90,161,18,52,['#2a0610','#4a0c1a','#5e1022','#8a2034','#c8963c'],963);
  for(const[x,y]of[[14,112],[36,106],[284,106],[306,112]]){K.schein(x,y,13,'#08040a',.6,4);K.R(x-11,y-26,22,27,'#0c080e');for(let j=0;j<25;j++){const e=Math.abs(j-12)*.22;K.R(x-10+e,y-25+j,20-e*2,1,j%8===3?'#8a8294':'#5a3a34');K.R(x-10+e,y-25+j,4,1,j%8===3?'#c0b8c8':'#7e5446')}K.R(x-1,y-14,3,3,'#c8963c');K.R(x,y-11,1,12,'#a01c34')}
  K.feuer([[58,92,4],[262,92,4]]);K.leuchten([[58,84,36,'#ff8a60',.45],[262,84,36,'#ff8a60',.45]],{fl:1,ps:1100})};
LI_KAMPF.nimmerkeller={t:['#f0c8cc','#e0b0b8','#d8b0b8','#8a6a88'],q:[[58,86],[262,86],[160,42]],s:[.44,'#0c0410'],k:['255,140,130',.95],schein:[[160,42,80,'255,70,90',.4],[58,86,60,LI_FEUER,.4],[262,86,60,LI_FEUER,.4]]};
BBG.nimmerkeller=BBG.kerker;

/* ---------- Musik: ein stiller Walzer in d-Moll, im Schloss derselbe mit Cembalo ---------- */
{const alt=mkTracks;mkTracks=function(){const T=alt(),c=chs('Dm:6 A:6 Dm:6 F:6 Gm:6 Dm:6 A:6 Dm:6 F:6 C:6 Gm:6 Dm:6 A#:6 Gm:6 A:6 Dm:6'),
  l='A4:4 D5:2 C#5:4 E5:2 D5:3 F5:3 E5:2 C5:4 D5:2 A#4:4 A4:6 G4:2 E4:2 C#4:2 D4:5 .:1 C5:4 F5:2 E5:4 G5:2 F5:2 D5:2 A#4:2 A4:5 .:1 A#4:2 D5:2 F5:2 G5:4 D5:2 E5:2 C#5:2 A4:2 D5:5 .:1';
  T.nimmertag={bpm:104,loop:1,v:[V('lead',{w:'sine',vol:.13,fx:1,vib:1},sq(l)),V('lead',{w:'triangle',vol:.03,fx:1},sq(l,12)),V('pad',{vol:.014,cut:650,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.15},bassV(c,'0:2 .:4')),V('arp',{w:'triangle',vol:.045,fx:1},arpV(c,'. . 1 2 1 2',4))]};
  T.nimmerschloss={bpm:92,loop:1,v:[V('lead',{w:'triangle',vol:.12,fx:1,vib:1},sq(l)),V('pad',{vol:.016,cut:800,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.15},bassV(c,'0:2 .:4')),V('arp',{w:'sawtooth',vol:.014,fx:1,cut:2400},arpV(c,'0 2 3 4 3 2',5))]};
  T.nimmerkeller={bpm:58,loop:1,v:[V('lead',{w:'sine',vol:.09,fx:1,vib:1},sq(l,-12)),V('pad',{vol:.02,cut:420,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.17},bassV(c,'0:6')),V('drum',{vol:.3},drV('k.....'+'.'.repeat(18)))]};
  return T}}

/* ---------- Preise und besondere Waren ---------- */
const NM_PREIS={2:.8,1:1,0:1.15,'-1':1.3};
const nmFaktor=()=>NM_PREIS[nmStand()];// aufgerufen von rfFaktor (ortsruf.js)
// nm:1 gibt es nur bei Hanne unter dem Ladentisch (shop in story.js)
Object.assign(EQ,{
  nmnachtseide:{n:'Schal aus Nachtseide',s:'r',nm:1,p:520,who:FQ_ALLE,mag:5,spd:2},
  nmblutrubin:{n:'Blutrubin',s:'r',nm:1,p:640,who:FQ_ALLE,atk:5,mag:3},
  nmsargnagel:{n:'Glücklicher Sargnagel',s:'r',nm:1,p:380,who:FQ_ALLE,def:7,spd:-1},
  nmfledermaus:{n:'Fledermausbrosche',s:'r',nm:1,p:700,who:['kael','serana'],atk:4,spd:5}});
for(const k of['nmnachtseide','nmblutrubin','nmsargnagel','nmfledermaus'])RZ_NO.add(k);

/* ---------- Egmont, der Aufpasser ---------- */
// Wer nur geduldet ist, wird begleitet: Egmont geht in Kaels Fußstapfen, drei Schritte dahinter. Er steht nie im Weg
const NM_SPUR={map:'',l:[],t0:0};
const nmFolgt=()=>nmDa()&&nmHier()&&S.map!=='nimmerkeller'&&S.flags.nm&&nmStand()<0;
function nmSpur(){
  if(NM_SPUR.map!==S.map){NM_SPUR.map=S.map;NM_SPUR.l=[[S.x,S.y]];return}
  const a=NM_SPUR.l[0];if(!a||a[0]!==S.x||a[1]!==S.y){NM_SPUR.l.unshift([S.x,S.y]);NM_SPUR.l.length=Math.min(NM_SPUR.l.length,5);NM_SPUR.t0=now}}
function nmEgmont(){
  nmSpur();const l=NM_SPUR.l;if(l.length<4)return null;const p=l[3],v=l[4]||p,k=Math.min(1,(now-NM_SPUR.t0)/220);
  if(p[0]===S.x&&p[1]===S.y)return null;
  return{id:'nmegmont',look:'nmegmont',geist:1,x:p[0],y:p[1],...(k<1?{wx:(v[0]-p[0])*T*(1-k),wy:(v[1]-p[1])*T*(1-k),geh:{x:p[0]-v[0],y:p[1]-v[1]}}:{})}}
{const alt=solidAt;solidAt=function(x,y){if(!alt(x,y))return false;const e=nmHier()&&entAt(x,y);return!(e&&e.geist&&!SOLID.has(tileAt(MAPS[S.map],x,y)))}}

/* ---------- Leute im Dorf ---------- */
// w = zu Vampiren, g = zu Geduldeten, f = zu gern Gesehenen, k = nach Ewalds Tod zu Kael
{const alt=siedlerText;siedlerText=function(s){return s.nm?s.nm[{2:'w',1:'f',0:'k','-1':'g'}[nmStand()]]||s.nm.g:alt(s)}}
SIEDLER.nimmertag=[
 {id:'nmfriede',x:22,y:6,look:'nmfriede',w:1,n:['Alte Friede','Old Friede'],nm:{
  w:[['Ach, ein Neues. Du bist ja noch ganz warm, Kind. Das gibt sich.','Oh, a new one. You’re still quite warm, child. That passes.'],['Ich gebe seit fünfzig Jahren drei Tropfen im Monat. Früher habe ich dem Orden den Zehnten gegeben. Das tat mehr weh.','I’ve given three drops a month for fifty years. I used to give the Order its tithe. That hurt more.']],
  g:[['Du riechst nach Sonne. Manche hier mögen das nicht. Ich setze mich gern daneben.','You smell of sunshine. Some folks here don’t like that. I rather like to sit beside it.'],['Uns zwingt keiner. Die Kutsche fährt in beide Richtungen. So hat die Fürstin es versprochen.','Nobody makes us stay. The coach runs both ways. The Queen promised us that.']],
  f:[['Quirin backt wieder. Hörst du? Im ganzen Tal ist es laut. So schön laut.','Quirin is baking again. Hear that? The whole valley is loud. So wonderfully loud.'],['Vor Jahren war eine Lioba hier. Sie wollte nachts bei den Kranken wachen und bat um das Blut. Isaura hat Nein gesagt. Adalbert nicht.','Years ago, there was a Lioba here. She wanted to watch over the sick at night, and she asked for the blood. Isaura said no. Adalbert didn’t.']],
  k:[['Ewald hat mir das Holz gebracht. Jeden Montag.','Ewald used to bring me my firewood. Every Monday.']]}},
 {id:'nmjuli',x:9,y:16,look:'nmjuli',w:2,flott:1,n:['Juli','Juli'],nm:{
  w:[['Kannst du schon fliegen? Balthas sagt, das dauert. Balthas fällt immer runter.','Can you fly yet? Balthas says it takes a while. Balthas always falls down.'],['Ich bin hier geboren. Ich habe noch nie einen Schatten gehabt. Du?','I was born here. I’ve never had a shadow. Have you?']],
  g:[['Stimmt es, dass die Sonne warm ist? Und dass sie einfach so da oben hängt? Und dass sie keiner anzünden muss?','Is it true the sun is warm? And it just hangs up there? And nobody has to light it?'],['Hinter dir geht Egmont. Er denkt, du merkst es nicht.','Egmont is walking behind you. He thinks you haven’t noticed.']],
  f:[['Du hast Quirin zurückgebracht! Er hat mir ein Brot gebacken, das aussieht wie du. Ich habe zuerst den Kopf gegessen.','You brought Quirin back! He baked me a loaf that looks like you. I ate the head first.']],
  k:[['*geht rückwärts, bis sie eine Hauswand im Rücken hat*','*walks backward until she has a wall behind her*']]}},
 {id:'nmkaspar',x:5,y:13,look:'nmkaspar',w:1,n:['Holzfäller Kaspar','Woodcutter Kaspar'],nm:{
  w:[['Guten Abend. Sagt man das noch, wenn immer Abend ist? Ihr werdet es ja jetzt auch lernen.','Good evening. Do you still say that when it’s always evening? I suppose you’ll be learning too now.'],['Die Bäume hier brauchen kein Licht. Fragt mich nicht, was sie sonst brauchen.','The trees here don’t need light. Don’t ask me what they need instead.']],
  g:[['Seht Euch um, kauft was, fahrt heim. So machen es die meisten.','Have a look around, buy something, go home. That’s what most people do.'],['Ich hatte draußen einen Hof. Dann kam der Orden mit einer Liste. Hier gibt es keine Listen.','I had a farm out there. Then the Order came with a list. We don’t have lists here.']],
  f:[['Setzt Euch. Nein, wirklich. Der Stuhl ist sauber, und Ihr habt ihn Euch verdient.','Sit down. No, really. The chair is clean, and you’ve earned it.']],
  k:[['Ich habe nichts gesagt. Ich gehe jetzt nach Hause und mache die Tür zu.','I haven’t said a word. I’m going home now, and I’m closing the door.']]}},
 {id:'nmfremd',x:24,y:13,look:'bauer',sch:1,n:['Mann aus Weidenau','Man from Weidenau'],nm:{
  g:[['Ihr. ...Setzt Euch nicht zu mir. Aber Ihr könnt da stehen bleiben. Der Abend ist lang.','You. ...Don’t sit with me. But you can stand there. It’s a long evening.'],['Die Vampirin hat gefragt, wie meine Frau hieß. Ihr habt das nie gefragt.','The vampire asked what my wife’s name was. You never did.']]}}
];
for(const s of SIEDLER.nimmertag)s.t=s.nm;siedlerAnmelden(SIEDLER.nimmertag);
Object.assign(I18N_D,{'Wenn du mich suchst: Am Grenzweg steht eine schwarze Kutsche. Sie fährt auch am Tag. Und sie fährt jeden, ob er mein Blut trägt oder nicht.':'If you’re looking for me: a black coach waits on the Border Road. It runs by day, too. And it takes anyone, whether they carry my blood or not.','Isauras Schloss':'Isaura’s Castle','Der alte Keller':'The Old Cellar','Nimmertag':'Nevermorn','Aus dem Keller führt nur die Treppe hinaus.':'The stairs are the only way out of the cellar.',
 'Schal aus Nachtseide':'Nightsilk Scarf','Blutrubin':'Blood Ruby','Glücklicher Sargnagel':'Lucky Coffin Nail','Fledermausbrosche':'Bat Brooch'});
