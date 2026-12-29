// Sunseal · Die Sonnenseite: Karten, Häuser, Möbel, Figuren, Musik und das Bild der Laternenkrake
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach punkt.js, vor sonnenseite.js).
// Hier steht nur, was man sieht und hört. Die Geschichten der Häuser stehen in js/sonnenseite.js.

/* ---------- Karten ---------- */
// ł Dienstbotengasse · Ɓ Aussicht über die Stadt (nicht begehbar)
// Oben Rosenau, Hohenlicht und Goldacker, unten Lindenfels und Rabenau, ganz unten der Aussichtsbalkon
MAPS.sonnenseite={name:'Sonnenseite',bg:'stadt',lv:10,rows:[
  '############################',
  '#łłłłłłłłłłłłłłłłłłłłłłłłłł#',
  '#łłłłłłłłłłłłłłłłłłłłłłłłłł#',
  '#łRRRRR###RRRRRRRR###RRRRRł#',
  '#łHHHHH###HHHHHHHH###HHHHHł#',
  '#łHHDHH###HHHHDHHH###HHDHHł#',
  '#ffffffffffffffffffffffffff#',
  '#fffffffffff,,,,fffffffffff#',
  '#ff,,,,,,,,,,,,,,,,,,,,,,ff#',
  '#fffffffffff,,,,fffffffffff#',
  '#ffRRRRRfffF,,,,FfffRRRRRff#',
  '#ffHHHHHfffF,,,,FfffHHHHHff#',
  '#ffHHDHHfffF,,,,FfffHHDHHff#',
  '#ffffffffffff,,ffffffffffff#',
  '#ffffffffffff,,ffffffffffff#',
  '#ƁƁƁƁƁƁƁƁƁƁƁ#,,#ƁƁƁƁƁƁƁƁƁƁƁ#',
  '#ƁƁƁƁƁƁƁƁƁƁƁ#,,#ƁƁƁƁƁƁƁƁƁƁƁ#',
  '#############,,#############'],
  exits:[{x:13,y:17,to:'stadt',tx:19,ty:1},{x:14,y:17,to:'stadt',tx:19,ty:1},{x:5,y:13,to:'sslinden',tx:7,ty:11},{x:22,y:13,to:'ssraben',tx:8,ty:11},{x:4,y:6,to:'ssrose',tx:8,ty:11},{x:23,y:6,to:'ssgold',tx:7,ty:11}]};
// Ł Wand, ł Boden. Drei Reihen Mauer darüber und zwei darunter, damit der Raum mitten im Bild sitzt
const ssRaum=(b,t)=>[...Array(4).fill('Ł'.repeat(b)),...Array(8).fill('Ł'+'ł'.repeat(b-2)+'Ł'),'Ł'.repeat(t)+'ł'+'Ł'.repeat(b-t-1),...Array(2).fill('Ł'.repeat(b))];
MAPS.sslinden={name:'Haus Lindenfels',bg:'stadt',lv:10,rows:ssRaum(14,7),exits:[{x:7,y:12,to:'sonnenseite',tx:5,ty:14}]};
MAPS.ssraben={name:'Haus Rabenau',bg:'stadt',lv:10,rows:ssRaum(16,8),exits:[{x:8,y:12,to:'sonnenseite',tx:22,ty:14}]};
MAPS.ssrose={name:'Haus Rosenau',bg:'stadt',lv:10,rows:ssRaum(16,8),exits:[{x:8,y:12,to:'sonnenseite',tx:4,ty:7}]};
// Haus Goldacker: links der Salon, rechts hinter der Wand die Küche
MAPS.ssgold={name:'Haus Goldacker',bg:'stadt',lv:10,rows:ssRaum(19,7).map((z,y)=>y>3&&y<9?z.slice(0,12)+'Ł'+z.slice(13):z),exits:[{x:7,y:12,to:'sonnenseite',tx:23,ty:7}]};
// Der Leuchtturm in der Möwenbucht: unten die Stube, oben die Lampe. Rund, soweit das mit Feldern geht
MAPS.leuchtturm={name:'Leuchtturm, die Stube',bg:'bucht',lv:12,rows:[
  'ŁŁŁŁŁŁŁŁŁŁŁŁ','ŁŁŁŁŁŁŁŁŁŁŁŁ','ŁŁŁŁŁŁŁŁŁŁŁŁ','ŁŁŁŁŁŁŁŁŁŁŁŁ','ŁŁłłłłłłłłŁŁ','ŁłłłłłłłłłłŁ','ŁłłłłłłłłłłŁ','ŁłłłłłłłłłłŁ','ŁłłłłłłłłłłŁ','ŁłłłłłłłłłłŁ','ŁŁłłłłłłłłŁŁ','ŁŁŁłłłłłłŁŁŁ','ŁŁŁŁŁłŁŁŁŁŁŁ','ŁŁŁŁŁŁŁŁŁŁŁŁ','ŁŁŁŁŁŁŁŁŁŁŁŁ'],
  exits:[{x:5,y:12,to:'bucht',tx:19,ty:15}]};
MAPS.leuchtlampe={name:'Leuchtturm, die Lampe',bg:'leuchtturm',lv:12,rows:MAPS.leuchtturm.rows.map((z,y)=>y===12?'Ł'.repeat(12):z),exits:[]};
OUTDOOR.add('sonnenseite');for(const k of['sslinden','ssraben','ssrose','ssgold','leuchtturm','leuchtlampe'])ORT_IMMER.add(k);
Object.assign(SOLL_LV,{sonnenseite:10,sslinden:10,ssraben:10,ssrose:10,ssgold:10,leuchtturm:12,leuchtlampe:12});
Object.assign(KG_KARTE,{sonnenseite:'stadt',sslinden:'stadt',ssraben:'stadt',ssrose:'stadt',ssgold:'stadt',leuchtturm:'leuchtturm',leuchtlampe:'leuchtturm'});
Object.assign(WMN,{sonnenseite:'Sonnenseite',sslinden:'Haus Lindenfels',ssraben:'Haus Rabenau',ssrose:'Haus Rosenau',ssgold:'Haus Goldacker',leuchtturm:'Leuchtturm',leuchtlampe:'Leuchtturm'});
Object.assign(WELT_ZU,{sonnenseite:'stadt',sslinden:'stadt',ssraben:'stadt',ssrose:'stadt',ssgold:'stadt',leuchtturm:'bucht',leuchtlampe:'bucht'});
NO_TRAVEL.leuchtturm=NO_TRAVEL.leuchtlampe='Ringsum ist nur Wasser. Erst zurück mit dem Boot.';
GB_STIL.sonnenseite={dach:['blau'],wand:['#efe8d8','#cfc4ac','#ffffff'],balken:'#a88a4c',je:{2:'rot',10:'schiefer',21:'gruen',3:'blau',20:'braun'}};
LI_ORT.sonnenseite=LI_ORT.stadt;
LI_ORT.sslinden={art:'innen',t:['#ffeed4','#b4a8cc'],kante:['255,226,170',.6],strahl:['255,232,180',.16,4],radius:[88,'255,214,150',.4]};
LI_ORT.ssraben={...LI_ORT.sslinden,t:['#fff0d0','#b8b0c0'],radius:[96,'255,210,140',.45]};
LI_ORT.ssrose={...LI_ORT.sslinden,t:['#fff2e6','#c0b0cc'],radius:[96,'255,220,190',.4]};LI_ORT.ssgold={...LI_ORT.sslinden,t:['#fff0c8','#b8b098'],radius:[96,'255,214,120',.45]};
LI_ORT.leuchtturm={art:'innen',t:['#ffe6c0','#8c96c0'],kante:['200,216,255',.6],radius:[84,'255,206,130',.5]};
LI_ORT.leuchtlampe={art:'innen',t:['#e8ecff','#8a94c8'],kante:['180,204,255',.8],radius:[90,'200,214,255',.35]};
WE_ORT.sonnenseite={w:WE_TAL};

// Das Tor in Aurenhall: die schmale Gasse zwischen Kathedrale und Schloss
{const r=MAPS.stadt.rows;r[0]=r[0].slice(0,19)+'f'+r[0].slice(20)}

/* ---------- Böden und Wände ---------- */
SOLID.add('Ɓ');SOLID.add('Ł');
{
  const R=k=>k.map(lsC);
  // Aussicht: Dunst, darauf malt LS_NACH die Dächer
  lsArt('ssblick',1,(x,y)=>lsHell(lsC('#7d93b4'),.96+.08*lsRausch(x,y*2,20,971)),{ruhig:1});LS_BODEN['Ɓ']='ssblick';
  // Fischgrätparkett
  const pa=R(['#a8764a','#b48254','#9c6c42','#c08e5e']),pf=lsC('#6a4428');
  lsArt('ssparkett',1,(x,y)=>{const s=Math.floor(x/12),l=s&1?y+x%12:y-x%12,j=Math.floor(l/5);return ((l%5)+5)%5===4||x%12===11?pf:lsHell(pa[lsRnd(s,j,972)*4|0],.96+.08*lsRnd(x,y,973))});
  const da=R(['#74686a','#7e7274','#685c5e','#887a78']),df=lsC('#3c3438');
  lsArt('ssturmboden',1,(x,y)=>{const j=Math.floor(y/6),xx=x+(j%3)*11,i=Math.floor(xx/34);return y-j*6===5||xx-i*34===33?df:lsHell(da[lsRnd(i,j,974)*4|0],.95+lsRausch(x*.25,y*3,4,975)*.12)});
  // Tapete mit goldener Leiste, unten Täfelung
  const tapete=(name,F,m,sockel,s)=>{const f=R(F),mu=lsC(m),go=lsC('#d8aa48'),so=R(sockel);
    lsArt(name,9,(x,y)=>lsHell(lsC('#2e2432'),.9+.2*lsRausch(x,y,8,s)),{hoch:14,ruhig:1,wand:(x,y,t,h)=>t<1?go:t===9?go:t>9?x%16===0?so[1]:lsHell(so[0],1.05-.2*t/h):(x%8===4&&t%4===2)||(x%8===0&&t%4===0)?mu:lsHell(f[x%8<4?0:1],1.03-.12*t/h),lippe:'#e8c878'})};
  tapete('sswandl',['#5a7a9a','#628298'],'#a8c4d8',['#e4dccc','#b8ac98'],976);
  tapete('sswandr',['#8a4a50','#925258'],'#d89a88',['#6e4a34','#4a2e20'],977);
  tapete('sswandg',['#d8a0b0','#e0acba'],'#f8dce4',['#f4ece4','#ccb8b8'],986);
  tapete('sswandk',['#4e6a3c','#567444'],'#d8b848',['#5a3a22','#3a2416'],987);
  // Turm: weiß gekalkter Stein
  const st=R(['#d0ccd0','#c4c0c8','#dcd8da']),sf=lsC('#8e8a98');
  lsArt('sswandt',9,(x,y)=>lsHell(lsC('#2a2838'),.9+.2*lsRausch(x,y,8,978)),{hoch:14,ruhig:1,wand:(x,y,t,h)=>{const j=Math.floor(t/5),xx=x+(j&1)*6,i=Math.floor(xx/12);return t%5===4||xx-i*12===11?sf:lsHell(st[lsRnd(i,j+(y>>4)*3,979)*3|0],1.04-.26*t/h)},lippe:'#f0eef2'});
  LS_KARTE.sonnenseite={',':'pracht',F:'stein',ł:'gasse'};
  LS_KARTE.sslinden={Ł:'sswandl',ł:'ssparkett'};LS_KARTE.ssraben={Ł:'sswandr',ł:'ssparkett'};LS_KARTE.ssrose={Ł:'sswandg',ł:'ssparkett'};LS_KARTE.ssgold={Ł:'sswandk',ł:'ssparkett'};
  LS_KARTE.leuchtturm=LS_KARTE.leuchtlampe={Ł:'sswandt',ł:'ssturmboden'};
  // Teppiche
  const teppich=(x0,y0,b,h,F)=>t=>{t.fillStyle='#2a1420';t.fillRect(x0,y0,b,h);t.fillStyle=F[0];t.fillRect(x0+1,y0+1,b-2,h-2);t.fillStyle=F[1];t.fillRect(x0+3,y0+3,b-6,1);t.fillRect(x0+3,y0+h-4,b-6,1);t.fillRect(x0+3,y0+3,1,h-6);t.fillRect(x0+b-4,y0+3,1,h-6);
    for(let y=y0+7;y<y0+h-6;y+=6)for(let x=x0+7+((y-y0)%12===1?0:4);x<x0+b-7;x+=8){t.fillStyle=F[1];t.fillRect(x,y,2,2);t.fillStyle=F[2];t.fillRect(x+3,y+2,1,1)}
    for(let x=x0;x<x0+b;x+=3){t.fillStyle='#e8d8b0';t.fillRect(x,y0-1,1,1);t.fillRect(x,y0+h,1,1)}};
  LS_NACH.sslinden=teppich(80,100,82,54,['#38587c','#c8b070','#88a8c8']);
  LS_NACH.ssraben=teppich(80,108,98,50,['#7c2c38','#d8a848','#c86858']);
  LS_NACH.ssrose=teppich(80,100,98,58,['#a84a6a','#f4d8c0','#e89ab0']);
  // Goldacker: Teppich im Salon, blanke Steinfliesen in der Küche
  {const te=teppich(48,104,112,48,['#6a4a18','#e8c050','#a8842c']);LS_NACH.ssgold=t=>{te(t);for(let y=64;y<144;y+=8)for(let x=208;x<288;x+=8){t.fillStyle='#4a4448';t.fillRect(x,y,8,8);t.fillStyle=(x+y)/8%2?'#a89c90':'#978b82';t.fillRect(x,y,7,7);t.fillStyle='#bcb0a2';t.fillRect(x,y,7,1)}}}
  LS_NACH.sonnenseite=t=>{
    // Aurenhall von oben: Dach an Dach, nach unten hin im Dunst
    const D=[['#50689a','#7a94c4'],['#a45a50','#cc8474'],['#6a7896','#94a4c0'],['#8a6448','#b48c68']];
    for(const[a,b]of[[16,192],[256,432]])for(let z=0;z<5;z++)for(let x=a-6-(z%2)*9;x<b;x+=19){
      const v=lsRnd(x,z,981),w=15+(v*5|0),y=247+z*8,F=D[lsRnd(x,z,982)*4|0],R=(q,e,c,h,f)=>{const l=Math.max(a,q),m=Math.min(b,q+c);if(m>l){t.fillStyle=f;t.fillRect(l,e,m-l,h)}};
      if(v>.94){for(const[i,j]of[[2,0],[6,-3],[10,-1]]){R(x+i,y+j,6,6,'#3e6a48');R(x+i+1,y+j,3,2,'#6a9a5c')}continue}
      for(let j=0;j<6;j++)R(x+4-j*.8|0,y-4+j,w-8+j*1.6|0,1,j?F[0]:F[1]);R(x,y+2,w,1,'#2c2c48');R(x+1,y+3,w-2,6,'#dcd0ba');for(let i=3;i<w-3;i+=4)R(x+i,y+4,2,2,lsRnd(x+i,z,983)>.6?'#ffd878':'#4c5878');
      if(v>.5)R(x+w-6,y-7,2,4,'#7a4a40')}
    for(let y=240;y<272;y++){t.fillStyle=`rgba(168,186,214,${(.04+(y-240)*.011).toFixed(3)})`;t.fillRect(16,y,176,1);t.fillRect(256,y,176,1)}
    // Brüstung
    for(const[a,b]of[[16,208],[240,432]]){t.fillStyle='#4c4a5a';t.fillRect(a,236,b-a,8);t.fillStyle='#f2ecdc';t.fillRect(a,234,b-a,3);t.fillStyle='#a49a86';t.fillRect(a,237,b-a,1);for(let x=a+2;x<b-2;x+=6){t.fillStyle='#e2dbcb';t.fillRect(x,238,3,5);t.fillStyle='#a49a86';t.fillRect(x+2,238,1,5)}t.fillStyle='#cfc6b2';t.fillRect(a,243,b-a,2)}
  };
}
{const alt=paint;paint=function(t,ch,v){if(ch!=='Ɓ')return alt(t,ch,v);t.fillStyle='#7d93b4';t.fillRect(0,0,16,16)}}

/* ---------- Draußen ---------- */
OS_BODEN.sonnenseite=[osBeete('sonnenseite')];
NT_LAUB.gold=['#5a3410','#8a5418','#b87820','#dca030','#f4c84c','#ffe890'];
Object.assign(ORT_BILD,{
  // Goldlinde: Die Blätter sind echt, das Gold auch. Einzelne fallen trotzdem.
  goldlinde(R,x,y,e){const v=e.x%3+1,s=ntSorte('laub','gold',32,36,v);
    for(let j=-5;j<=5;j++)for(let i=-10;i<=10;i++){const d=i*i/100+j*j/27;if(d<=1)R(x+8+i,y+11+j,1,1,d>.8?'#4a4452':d>.52?(j>2?'#c8a860':'#f4e4b0'):'#4a3524')}
    ntBaumZeichnen({q:['laub','gold',32,36,v],x:e.x*16,y:e.y*16,s},x+8,y+12);
    for(let i=0;i<2;i++){const k=(now/5200+i*.5+e.x*.13)%1;if(k<.5){const q=k*2;R(x+4+i*8+Math.sin(q*9+e.x)*4|0,y-14+q*26|0,2,1,q%.2<.1?'#ffe890':'#dca030')}}},
  // Die hohe Hecke auf dem Balkon, genau vor der Unterstadt
  sshecke(R,x,y,e){const b=16*(e.b||1);R(x-1,y-21,b+2,36,'#101c14');R(x,y-20,b,34,'#24502c');for(let i=0;i<b*5;i++){const a=lsRnd(i,1,983)*(b-1)|0,q=lsRnd(i,2,983)*32|0;R(x+a,y-20+q,2,1,['#1a3c22','#2f6a34','#3f8440'][i%3])}R(x,y-20,b,2,'#4f9a48');R(x,y+12,b,2,'#142c1a')},
  // Wäscheleine in der Gasse, drei Felder breit
  sswaesche(R,x,y){R(x,y-14,2,30,'#5a3a22');R(x+46,y-14,2,30,'#5a3a22');for(let i=0;i<46;i++)R(x+1+i,y-13+Math.sin(i/46*3.14)*3,1,1,'#d8ccb0');const w=Math.sin(now/800)*1.4;
    for(const[a,b,h,c]of[[5,9,15,'#f4f0ea'],[17,8,12,'#e4e8f4'],[28,12,17,'#f8f4ea']])for(let j=0;j<h;j++){const d=Math.round(w*j/h);R(x+a+d-1,y-11+j,b+2,1,'#3a3448');R(x+a+d,y-11+j,b,1,j%5===4?'#ccc8d4':c)}},
  // Türschild mit Wappen, v: 0 Linde, 1 Rabe, 2 Rose, 3 Ähre, 4 Sonne
  sswappen(R,x,y,e){const F=[['#38587c','#a8d070'],['#3a3440','#e8e4f0'],['#c86a88','#ffe0e8'],['#4a7a3a','#ffd860'],['#e8b840','#fff8d8']][e.v||0];R(x+4,y-13,8,9,'#1a1020');R(x+5,y-12,6,6,F[0]);R(x+6,y-6,4,1,F[0]);R(x+7,y-11,2,4,F[1]);R(x+6,y-10,4,1,F[1])}
});
// Die beiden Torpfeiler in Aurenhall. Das Tor selbst steht offen, darüber eine goldene Sonne
osDing('sstor',[18,6,52,40],(R,v,Z)=>{for(const x of[-14,20]){Z.block(x,0,10,26,OS_HELL);R(x-1,-2,12,3,OS_HELL[2]);R(x-1,24,12,3,OS_HELL[0]);Z.kugel(x+5,-3,3,3,OS_GOLD);R(x+3,6,4,8,'#b83236');R(x+4,8,2,3,'#f0c850')}
  for(const[a,s]of[[-4,1],[19,-1]])for(let i=0;i<3;i++)R(a+i*2*s-(s<0?1:0),4+i,1,20-i*2,OS_GOLD[1])},{flach:1});
{const da=()=>!!S&&!S.tt&&!S.rb;OS_ZIER.stadt=[...(OS_ZIER.stadt||[]),['sstor',19,0,{wenn:da,tief:-.5}]];delete osZierBau.stadt}

/* ---------- Drinnen ---------- */
const SS_HO=['#4a2a1c','#7a4a2c','#a8703e','#d8a464'];
Object.assign(ORT_BILD,{
  // Hohes Fenster mit Vorhang, zwei Felder. e.v: Farbe, e.meer: draußen ist die See
  ssfenster(R,x,y,e){y+=9;const n=nightA(),F=[['#4a6a94','#6a8cb8'],['#8a3440','#b85058'],['#4a4458','#6a6480'],['#b05a78','#d888a0'],['#7a5a14','#c89a30']][e.v||0];R(x+1,y-34,30,32,'#1a1020');R(x+2,y-33,28,30,'#e8dcc0');R(x+5,y-31,22,26,e.meer?'#1c2c54':n>.3?'#1e2a50':'#9cc4e8');
    if(e.meer){for(let i=0;i<5;i++)R(x+5+(i*9+now/300|0)%20,y-15+i*2,3,1,'#5a78b0');R(x+5,y-17,22,1,'#34508a')}else if(n<=.3){R(x+7,y-27,9,2,'#e4f0fa');R(x+14,y-22,10,2,'#d4e6f6')}else for(const[a,b]of[[8,4],[15,8],[22,3]])R(x+a,y-32+b,1,1,'#ffffff');
    R(x+15,y-31,2,26,'#e8dcc0');R(x+5,y-19,22,1,'#e8dcc0');if(e.kahl)return;for(const s of[0,1])for(let j=0;j<32;j++){const b=j<20?7-(j>>3):5+(j-20>>2);R(s?x+31-b:x+1,y-35+j,b,1,F[(j>>1)%5===0?0:1])}R(x-1,y-37,34,3,'#8a5c10');R(x-1,y-37,34,1,'#ffe48a')},
  // Schrank für das Silber, zwei Felder. e.leer: Haus Lindenfels hat keines genommen. e.v: Gravuren zu lesen
  sssilber(R,x,y,e){R(x-1,y-21,34,37,'#1a1020');R(x,y-20,32,34,SS_HO[1]);R(x,y-20,32,2,SS_HO[3]);R(x+2,y-17,28,20,'#1c1428');for(const b of[-10,-3])R(x+2,y+b+6,28,1,SS_HO[2]);
    if(!e.leer){for(let i=0;i<4;i++){R(x+4+i*7,y-15,5,8,'#8a90a4');R(x+4+i*7,y-15,2,8,'#f0f4ff');R(x+3+i*7,y-15,7,1,'#c8d0e0');R(x+4+i*7,y-3+i%2,5,4,'#c8d0e0');R(x+4+i*7,y-3+i%2,1,3,'#ffffff')}
      if(e.v){const p=.5+.5*Math.sin(now/500);for(let i=0;i<4;i++)R(x+5+i*7,y-11,3,1,p>.5?'#4a3a6a':'#6a5a8a')}else{const p=(now/40|0)%90;if(p<28)R(x+2+p,y-15,1,6,'#ffffff')}}
    else R(x+8,y+1,3,1,'#6a6478');
    R(x+1,y+5,14,8,SS_HO[2]);R(x+17,y+5,14,8,SS_HO[2]);R(x+13,y+8,1,2,'#ffe48a');R(x+18,y+8,1,2,'#ffe48a')},
  // Kamin mit Uhr, drei Felder
  sskamin(R,x,y,e){R(x-1,y-24,50,40,'#1a1020');R(x,y-23,48,38,'#ddd4c4');R(x,y-23,48,3,'#ffffff');R(x+2,y-20,44,1,'#a49a86');R(x+10,y-9,28,24,'#1a1020');R(x+12,y-7,24,21,'#2a1a1c');
    if(e.an!==0){for(const[a,h]of[[15,8],[20,12],[26,10],[30,7]]){const u=Math.floor(now/120+a)%3;R(x+a,y+12-h-u,4,h+u,'#ff7a28');R(x+a+1,y+14-h-u+3,2,Math.max(2,h-4),'#ffd050')}hsSchein(x+24,y+6,20,'#ff9a40',.12)}
    R(x+13,y+11,22,3,'#4a2e22');R(x+20,y-32,8,9,'#8a5c10');R(x+21,y-31,6,7,'#ffe48a');R(x+23,y-29,2,3,'#3a2414');for(const a of[4,40])R(x+a,y-18,4,31,'#c0b6a4')},
  // Teetisch, drei Felder. e.tee: eingegossen, e.v: 1 Karten statt Tassen
  sstee(R,x,y,e){R(x,y+13,48,3,'rgba(8,8,20,.35)');for(const a of[4,40]){R(x+a,y+6,4,9,'#1a1020');R(x+a+1,y+6,2,8,SS_HO[1])}R(x-1,y-3,50,12,'#1a1020');R(x,y-2,48,9,'#f4f0ea');R(x,y+5,48,3,'#d0c8d0');for(let i=0;i<48;i+=4)R(x+i,y+8,2,1,'#f4f0ea');
    if(e.v){for(let i=0;i<7;i++){R(x+5+i*6,y-1+(i*3)%4,5,5,'#1a1020');R(x+6+i*6,y+(i*3)%4,3,3,i%2?'#ffffff':'#c84a50')}return}
    for(const a of[5,33]){R(x+a,y+1,9,4,'#c8c0d0');R(x+a+2,y-2,5,5,'#1a1020');R(x+a+3,y-1,3,3,e.tee?'#a86a30':'#ffffff')}
    R(x+19,y-7,11,9,'#1a1020');R(x+20,y-6,9,7,'#c8d0e0');R(x+20,y-6,3,7,'#ffffff');R(x+23,y-9,3,3,'#c8d0e0');R(x+30,y-5,3,2,'#c8d0e0');
    if(e.tee)for(let i=0;i<3;i++){const k=(now/1500+i/3)%1;g.globalAlpha=.5*(1-k);R(x+24+Math.sin(k*6+i)*2,y-10-k*12,1,2,'#ffffff')}g.globalAlpha=1},
  sssofa(R,x,y,e){const F=[['#38587c','#5478a0','#88a8cc'],['#7a2c38','#a04450','#cc7078'],['#a85870','#d08898','#f0b8c4'],['#6a5a1c','#94802c','#c4ac4c']][e.v||0];R(x,y+13,32,3,'rgba(8,8,20,.35)');R(x-1,y-9,34,24,'#1a1020');R(x,y-8,32,12,F[1]);R(x,y-8,32,2,'#d8aa48');for(const a of[6,16,26])R(x+a,y-3,1,1,F[0]);R(x,y+2,4,10,F[0]);R(x+28,y+2,4,10,F[0]);R(x+4,y+3,24,7,F[2]);R(x+4,y+9,24,3,F[1])},
  // Bild eines Mannes; e.v 1: umgedreht aufgehängt
  ssbild(R,x,y,e){y+=5;R(x,y-22,16,20,'#8a5c10');R(x+1,y-21,14,18,'#ffe48a');R(x+2,y-20,12,16,e.v?'#8a6a48':'#3a4a5c');if(e.v){R(x+3,y-14,10,1,'#6a4a30');R(x+7,y-19,1,14,'#6a4a30');return}R(x+5,y-17,6,6,'#eac8a8');R(x+5,y-18,6,3,'#c8c4cc');R(x+5,y-12,6,2,'#c8c4cc');R(x+4,y-10,8,6,'#28384c');R(x+7,y-10,2,4,'#e8e4ea')},
  // Schreibpult mit einem Stapel Briefe, zwei Felder
  sspult(R,x,y,e){R(x,y+13,32,3,'rgba(8,8,20,.35)');for(const a of[2,26]){R(x+a,y+6,4,9,'#1a1020');R(x+a+1,y+6,2,8,SS_HO[1])}R(x-1,y-1,34,9,'#1a1020');R(x,y,32,6,SS_HO[2]);R(x,y,32,1,SS_HO[3]);
    const n=e.n===undefined?6:e.n;for(let i=0;i<n;i++){R(x+3+(i%2),y-1-i*2,12,3,'#3a3040');R(x+4+(i%2),y-1-i*2,10,2,'#f4ecd4')}if(n)R(x+8,y-n*2,2,2,'#c0303c');
    R(x+20,y-2,8,5,'#f8f2e0');R(x+21,y-1,5,1,'#8a8098');R(x+21,y+1,4,1,'#8a8098');R(x+28,y-8,1,8,'#e8e4f0');R(x+27,y-1,3,3,'#28304c')},
  // Der Efeu, drei Felder breit. e.v: 0 wild, 1 geschnitten, dahinter eine Tür, 2 Tür offen, 3 kahl
  ssefeu(R,x,y,e){y+=9;const v=e.v||0;
    if(v){R(x+15,y-31,18,30,'#1a1020');R(x+16,y-30,16,29,v>=2?'#140e18':'#6a4a34');if(v===1){for(const a of[4,8,12])R(x+16+a,y-30,1,29,'#4a3020');R(x+29,y-16,2,2,'#d8aa48');const p=(now/1400)%1;if(p<.5){g.globalAlpha=.25*(1-p*2);R(x+17+p*6,y-3,12,1,'#ffffff');g.globalAlpha=1}}else if(v===2){hsSchein(x+24,y-10,13,'#ffc060',.3);R(x+22,y-8,4,6,'#ffd070')}}
    if(v===3)return;const w=Math.sin(now/1300);for(let i=0;i<50;i++){const h=v?(i<14||i>34?30:0):36+lsRnd(i,5,984)*9|0,o=lsRnd(i,6,984)*6|0;R(x+i-1,y-40+o,1,v&&!h?6:h-o,'#1a3a22')}
    for(let i=0;i<(v?200:420);i++){const a=lsRnd(i,1,984)*50-1|0,q=lsRnd(i,2,984)*(v?26+(a<14||a>34?12:-14):42)|0;if(v&&a>13&&a<34&&q>4)continue;const c=['#1c4024','#2a5c30','#3c7a3c','#5a9c4c'][lsRnd(i,3,984)*4|0];R(x+a+(i%5===0?Math.round(w):0),y-38+q,3,2,'#12281a');R(x+a+(i%5===0?Math.round(w):0),y-38+q,2,2,c)}
    if(!v)for(const[a,h]of[[4,7],[20,10],[38,6],[45,9]])for(let j=0;j<h;j++)R(x+a+Math.round(Math.sin(j*.6+w)),y+3+j,2,1,j%2?'#2a5c30':'#3c7a3c')},
  // Wandschirm, drei Felder; dahinter wird geschnitten
  ssschirm(R,x,y){const w=Math.floor(now/260)%5===0?1:0;R(x-3,y+13,56,3,'rgba(8,8,20,.35)');for(let i=0;i<4;i++){const a=x-3+i*14+w,h=i&1?2:0;R(a,y-24+h,14,38,'#1a1020');R(a+1,y-23+h,12,36,i&1?'#d8c49c':'#e8d8b4');R(a+1,y-23+h,12,1,'#ffe48a');for(const[b,c,q]of[[3,8,'#c86a88'],[7,15,'#38587c'],[4,24,'#c86a88']]){R(a+b,y-23+h+c,3,3,q);R(a+b+1,y-20+h+c,1,4,'#4a7a3a')}}
    const p=(now/2300)%1;if(p>.8)R(x+20+(p-.8)*60,y-27-(p-.8)*40,3,2,'#3c7a3c')},
  ssgruenabfall(R,x,y){for(let i=0;i<30;i++)R(x+lsRnd(i,1,985)*22-3,y+5+lsRnd(i,2,985)*9,3,1,['#2a5c30','#3c7a3c','#1c4024'][i%3])},
  // Das Fenster für Kaels Sieg, drei Felder breit, im Holzrahmen. e.v: 0 leer mit Kreidestrichen, 1 der Sieg, 2 der Sieg ohne Siegel gesehen,
  // 3 neu vorgezeichnet, 4 mit den Menschen von Weidenau, 5 eingeschlagen. e.klein: ein handgroßer Schatten in der Ecke
  ssglas(R,x,y,e){const v=e.v||0,X=x-1,Y=y-42,P=(a,b,w,h,c)=>R(X+a,Y+b,w,h,c),B='#141020';
    R(x-3,y+13,56,3,'rgba(8,8,20,.35)');for(const a of[2,42]){R(x+a-1,y+4,6,11,'#1a1020');R(x+a,y+4,4,10,SS_HO[1]);R(x+a,y+4,1,10,SS_HO[2])}
    P(-3,-3,56,54,'#1a1020');P(-2,-2,54,52,SS_HO[2]);P(-2,-2,54,1,SS_HO[3]);P(-1,-1,52,50,B);
    if(v===0||v===3){P(0,0,50,48,'#cdd8e4');for(let i=0;i<48;i+=3)P(4+i/3,i,1,2,'#e4ecf4');for(const a of[16,33])P(a,0,1,48,'#8a94a8');P(0,24,50,1,'#8a94a8');const c='#5a6684';
      if(v===0){for(let i=0;i<14;i++)P(25+Math.cos(i*.45)*7|0,9+Math.sin(i*.45)*6|0,1,1,c);P(24,20,2,18,c);P(18,26,14,1,c);P(33,10,1,18,c)}
      else for(const[a,h]of[[7,14],[15,18],[23,17],[30,11],[36,19],[43,15]]){P(a-2,43-h,4,1,c);P(a-2,47-h,4,1,c);P(a-3,43-h,1,4,c);P(a+2,43-h,1,4,c);P(a-3,48-h,1,h-2,c);P(a+2,48-h,1,h-2,c)}
      return}
    if(v===5){P(0,0,50,48,'#d8a0b0');for(let j=0;j<48;j+=6)P(0,j,50,1,'#c890a2');for(const[a,b,w,h,c]of[[0,0,11,5,'#3a7ac8'],[0,5,6,8,'#4a8ad8'],[38,0,12,4,'#ffd860'],[45,4,5,9,'#3a7ac8'],[0,40,9,8,'#2a2028'],[9,44,8,4,'#2a2028'],[41,42,9,6,'#2a2028'],[30,45,8,3,'#5a8a4a']]){P(a-1,b,w+2,h+1,B);P(a,b,w,h,c);P(a,b,w,1,'#ffffff')}
      for(let i=0;i<16;i++)R(x+lsRnd(i,1,996)*50-2,y+9+lsRnd(i,2,996)*6,2,1,['#3a7ac8','#ffd860','#2a2028','#ffffff'][i%4]);return}
    // Himmel und Sonne
    const b=['#3a7ac8','#4a8ad8','#5c9ae0','#3470b8'];for(let j=0;j<4;j++)for(let i=0;i<5;i++){P(i*10,j*9,10,9,B);P(i*10,j*9,9,8,b[(i*3+j*2)%4]);P(i*10+1,j*9+1,3,1,'#9cc8f8')}
    const so=(a,q,r)=>{for(let j=-r;j<=r;j++){const w=Math.sqrt(r*r-j*j)|0;P(a-w,q+j,w*2,1,j<-1?'#fff0a0':'#ffc838')}for(let i=0;i<8;i++){const k=i*.785;for(let d=r+1;d<r+5;d++)P(a+Math.cos(k)*d,q+Math.sin(k)*d,1,1,'#ffe070')}};
    if(v===4){so(42,7,4);P(0,34,50,14,B);P(0,35,50,13,'#5a8a4a');for(let i=0;i<50;i+=10)P(i,35,1,13,B);
      // ein Haus, in dessen Fenster das Glas mit dem Stern sitzt
      P(1,15,17,21,B);P(2,24,15,12,'#c89a68');for(let j=0;j<8;j++)P(9-j,16+j,1+j*2,1,'#a84a3c');P(6,26,7,7,B);P(7,27,5,5,'#8a7a5c');P(9,27,1,5,'#fff4c0');P(7,29,5,1,'#fff4c0');
      for(const[a,h,c,k,l]of[[21,15,'#c84a50','#7a4a2a',1],[27,18,'#3a5a9a','#3a2a24',0],[33,17,'#d8a040','#d8d4dc',1],[38,10,'#7a5aa0','#a86a30',0],[43,16,'#4a7a5a','#5a3a24',0],[24,8,'#e8e0d0','#d8a860',1]]){const q=46-h;P(a-3,q-1,7,h+2,B);P(a-2,q+5,5,h-5,c);P(a-2,q+5,1,h-5,'#ffffff');P(a-1,q+1,3,4,'#f0c8a0');P(a-1,q,3,1,k);if(l){P(a-2,q+1,1,4,k);P(a+2,q+1,1,4,k)}}
      P(46,27,1,20,'#8a5c30');P(45,26,3,1,'#ffe070')}
    else{so(25,9,6);P(0,38,50,10,B);P(0,39,50,9,'#c84a3a');for(let i=0;i<50;i+=8){P(i,39,1,9,B);if(i<46)P(i+2,40,3,1,'#ff9a50')}
      const S_=v===2?['#3a2a26','#6a4c3a']:['#181420','#2c2438'];
      for(const[a,h,s]of[[5,23,1],[13,17,1],[37,18,-1],[44,24,-1]]){for(let j=0;j<h;j++){const w=2+j*.22|0;P(a-w,47-h+j,w*2,1,S_[0]);P(a-w+1,47-h+j,1,1,S_[1])}P(a+s*4,47-h+7,3,2,S_[0]);if(v===1){P(a-1,49-h,1,1,'#ff3a3a');P(a+1,49-h,1,1,'#ff3a3a')}}
      if(e.klein){P(30,38,4,9,'#ff9a50');P(31,40,3,7,S_[0]);P(32,39,1,1,S_[0]);P(33,43,2,1,S_[0]);if(v===1)P(32,41,1,1,'#ff3a3a')}
      // Kael in Gold, das Schwert erhoben
      P(20,16,11,31,B);{const h=S&&S.fem?['#c86a2c','#e89a50']:['#e0b040','#f8dc80'];P(20,15,11,S&&S.fem?14:8,B);P(21,16,9,S&&S.fem?12:6,h[0]);P(21,16,9,2,h[1]);P(23,18,5,5,'#f0c8a0');P(24,19,1,1,B);P(26,19,1,1,B);P(24,21,3,1,'#a84a3c')}P(17,25,4,3,B);P(18,25,3,2,'#ffd860');P(21,24,9,13,'#ffd860');P(21,24,3,13,'#fff4c0');P(24,27,3,3,'#ffffff');P(22,37,3,10,'#c8963c');P(26,37,3,10,'#c8963c');P(30,22,4,5,B);P(30,23,3,3,'#ffd860');if(S&&S.fem){P(33,2,1,36,'#8a5c30');P(34,2,1,36,B);for(let i=0;i<12;i++)P(33+i,2+(i*i/22|0),2,2,'#ffffff')}else{P(32,3,3,18,B);P(33,4,1,16,'#ffffff');P(31,20,5,1,'#c8963c')}
      if(v===2){const p=.5+.5*Math.sin(now/420);for(const[a,q]of[[0,0],[-1,0],[1,0],[0,-1],[0,1]])P(44+a,32+q,1,1,p>.4?'#ffe8c0':'#b89878')}}
    P(0,0,1,48,'rgba(255,255,255,.25)');g.save();g.globalAlpha=.1+.02*Math.sin(now/700);for(let i=0;i<3;i++){g.fillStyle=[ '#4a8ad8','#ffd860',v===4?'#5a8a4a':'#c84a3a'][i];g.fillRect(x+i*16-4,y+15,18,14)}g.restore()},
  // Eine Glasscherbe auf dem Boden. e.v: 0 blau, 1 schwarz
  ssscherbe(R,x,y,e){const F=e.v?['#120e16','#4a4048','#a89890']:['#1c3a70','#4a90e0','#d0ecff'],p=(now/60|0)%40;R(x+3,y+12,11,2,'rgba(8,8,20,.35)');R(x+4,y+5,8,7,F[0]);R(x+6,y+3,4,10,F[0]);R(x+5,y+6,6,5,F[1]);R(x+7,y+4,2,2,F[1]);R(x+6,y+6,2,2,F[2]);if(p<8){const a=x+8,b=y+4;R(a,b-3,1,7,'#ffffff');R(a-3,b,7,1,'#ffffff')}},
  // Hutständer. e.v: Farben, e.leer: verkauft
  sshut(R,x,y,e){R(x+2,y+13,12,2,'rgba(8,8,20,.35)');R(x+3,y+11,10,3,'#1a1020');R(x+4,y+11,8,2,SS_HO[1]);R(x+7,y-19,3,31,'#1a1020');R(x+8,y-19,1,30,SS_HO[2]);for(const b of[-17,-7,3])R(x+3,y+b+3,10,1,SS_HO[2]);if(e.leer)return;
    const F=[['#c84a6a','#ffe070'],['#4a7ab8','#ffffff'],['#e8c04a','#c84a50'],['#7a5aa8','#a8e0a0'],['#4a8a5a','#ffb0c8'],['#f0e8e0','#c84a6a']];for(let i=0;i<3;i++){const[c,f]=F[((e.v||0)*3+i)%6],b=y-17+i*10,s=i%2?-1:1;R(x-1,b,18,4,'#1a1020');R(x,b+1,16,2,c);R(x+3,b-5,10,6,'#1a1020');R(x+4,b-4,8,5,c);R(x+4,b-1,8,1,f);R(x+(s>0?11:2),b-7,3,5,f);R(x+(s>0?13:1),b-8,2,3,f)}},
  // Frisiertisch mit Spiegel, zwei Felder
  ssputz(R,x,y){R(x-1,y-1,34,16,'#1a1020');R(x,y,32,14,'#f0e4dc');R(x,y,32,2,'#ffffff');R(x+2,y+4,12,8,'#dcc8c0');R(x+18,y+4,12,8,'#dcc8c0');R(x+7,y+7,2,1,'#c8963c');R(x+23,y+7,2,1,'#c8963c');R(x+7,y-24,18,24,'#8a5c10');R(x+8,y-25,16,24,'#ffe48a');R(x+10,y-22,12,19,'#a8c8e0');R(x+11,y-21,3,10,'#e4f4ff');for(const[a,c]of[[2,'#c84a6a'],[27,'#7a5aa8']]){R(x+a,y-5,4,5,'#1a1020');R(x+a+1,y-4,2,4,c)}},
  // Werktisch des Glasmalers, zwei Felder. e.b, e.g, e.s: das blaue, goldene und schwarze Glas liegt da
  ssglastisch(R,x,y,e){R(x,y+13,32,3,'rgba(8,8,20,.35)');for(const a of[2,26]){R(x+a,y+5,4,10,'#1a1020');R(x+a+1,y+5,2,9,SS_HO[1])}R(x-1,y-3,34,10,'#1a1020');R(x,y-2,32,7,'#a88a68');R(x,y-2,32,1,'#d0b48c');for(const[a,c]of[[2,'#c84a3a'],[6,'#5a8a4a']]){R(x+a,y-1,4,4,'#1a1020');R(x+a+1,y,2,2,c)}
    for(const[k,a,c,h]of[[e.b,11,'#4a8ad8','#bce0ff'],[e.g,17,'#ffc838','#fff4c0'],[e.s,23,'#2a2028','#7a6a60']])if(k){R(x+a,y-3,6,6,'#1a1020');R(x+a+1,y-2,4,4,c);R(x+a+1,y-2,2,1,h)}R(x+29,y-7,2,7,'#1a1020');R(x+29,y-8,2,2,'#e8e0d0')},
  // Schrank mit den Taufbechern, zwei Felder. e.n: wie viele, e.v: Gravuren zu lesen
  ssbecher(R,x,y,e){R(x-1,y-25,34,41,'#1a1020');R(x,y-24,32,38,SS_HO[1]);R(x,y-24,32,2,SS_HO[3]);R(x+2,y-21,28,32,'#20182c');const p=.5+.5*Math.sin(now/500),gl=(now/45|0)%110;for(let i=0;i<12;i++){const a=x+4+(i%4)*7,b=y-18+(i/4|0)*10;if(i%4===0)R(x+2,b+6,28,2,SS_HO[2]);if(i===5&&(e.n||12)<12){R(a,b+5,5,1,'#4a3a5a');continue}R(a,b,5,4,'#8a90a4');R(a,b,2,4,'#f0f4ff');R(a+1,b+4,3,1,'#6a7086');R(a,b+5,5,1,'#c8d0e0');if(e.v)R(a+1,b+2,3,1,p>.5?'#4a3a6a':'#7a6a9a');else if(gl===i*3)R(a+1,b-1,2,3,'#ffffff')}R(x+14,y+11,4,3,'#ffe48a')},
  // Landkarte mit goldenen Nadeln, zwei Felder
  sskarte(R,x,y){y+=15;R(x,y-31,32,26,'#1a1020');R(x+1,y-30,30,24,'#8a5c10');R(x+2,y-29,28,22,'#e8d8b0');for(const[a,b,w,h,c]of[[4,-27,9,6,'#a8c088'],[14,-25,8,8,'#c8b878'],[6,-18,10,7,'#b8a870'],[19,-17,9,8,'#a8c088'],[24,-27,5,7,'#88b0c8']])R(x+a,y+b,w,h,c);for(const[a,b]of[[7,-24],[10,-16],[16,-22],[19,-20],[21,-14],[25,-12],[13,-14]]){R(x+a,y+b,2,2,'#8a5c10');R(x+a,y+b-1,2,2,'#ffd040')}},
  // Kupferpfannen an der Wand, zwei Felder
  sspfannen(R,x,y){y+=21;R(x,y-28,32,2,'#3a2416');for(const[a,r]of[[2,8],[13,6],[22,8]]){R(x+a+r/2-1,y-27,2,6,'#3a2416');R(x+a,y-22,r+1,r,'#1a1020');R(x+a+1,y-21,r-1,r-2,'#c8703c');R(x+a+1,y-21,2,2,'#ffc090')}},
  // Mehlfass. e.auf: der Deckel liegt schief, im Mehl steckt etwas
  ssmehl(R,x,y,e){R(x,y+12,17,3,'rgba(8,8,20,.35)');R(x,y-5,16,20,'#1a1020');R(x+1,y-4,14,18,SS_HO[2]);for(const a of[4,8,12])R(x+a,y-1,1,15,SS_HO[1]);R(x+1,y,14,1,'#6a6a78');R(x+1,y+9,14,1,'#6a6a78');R(x+2,y-5,12,4,'#f8f4ea');if(e.auf){R(x+8,y-7,4,4,'#8a90a4');R(x+8,y-7,1,4,'#f0f4ff')}for(const[a,b]of[[-2,13],[3,15],[15,13]])R(x+a,y+b,3,1,'#f0ece0')},
  // Wendeltreppe im Turm. e.ab: führt hinunter
  sstreppe(R,x,y,e){R(x-2,y-18,20,33,'#1a1020');if(e.ab){R(x-1,y-2,18,16,'#0c0a16');for(let i=0;i<4;i++)R(x+i*2,y+i*4,16-i*3,2,'#5a5468');R(x-1,y-4,18,2,'#a49a86');return}for(let i=0;i<8;i++){R(x-1+i*.8,y+11-i*4,18-i*1.6,3,['#8e8898','#7e7888'][i&1]);R(x-1+i*.8,y+11-i*4,18-i*1.6,1,'#c8c4d0')}R(x+8,y-18,2,32,'#5a5468')},
  // Regal mit Jahrbüchern und Gläsern, zwei Felder
  ssregal(R,x,y){R(x-1,y-21,34,37,'#1a1020');R(x,y-20,32,34,'#4a3a3c');for(const b of[-10,0,10]){R(x+1,y+b,30,2,'#8a6a50');for(let i=0;i<9;i++){const h=5+(i*5+b+20)%3;R(x+2+i*3.3,y+b-h,3,h,['#6a3a34','#3a5a6a','#6a6a3a','#8a7a5a'][(i*3+b+20)%4]);R(x+2+i*3.3,y+b-h,1,h,'rgba(255,255,255,.25)')}}},
  // Die große Lampe: e.an brennt, e.ei: zwischen den Gläsern liegt ein Gelege
  sslampe(R,x,y,e){R(x-3,y+12,22,4,'rgba(8,8,20,.4)');R(x-2,y+3,20,12,'#1a1020');R(x-1,y+4,18,10,'#5c5a6a');R(x-1,y+4,18,2,'#9a98a8');R(x-3,y-23,22,27,'#1a1020');R(x-2,y-22,20,25,e.an?'#ffe48a':'#3a4a6a');for(let j=0;j<5;j++)R(x-2,y-20+j*5,20,1,e.an?'#fff8dc':'#6a80a8');for(const a of[-2,4,10,17])R(x+a,y-22,1,25,'#8a5c10');R(x-4,y-26,24,4,'#8a5c10');R(x-4,y-26,24,1,'#ffe48a');R(x+5,y-30,6,4,'#8a5c10');
    if(e.an){const p=Math.sin(now/300)*.03;hsSchein(x+8,y-9,54,'#ffe08a',.14+p);R(x+5,y-14,6,12,'#ffffff')}if(e.ei)for(const[a,b]of[[1,0],[6,1],[11,0],[4,-4],[9,-3]]){R(x+a-1,y+b-5,5,6,'#2a2040');R(x+a,y+b-4,3,4,'#e8a8c0');R(x+a,y+b-4,1,2,'#ffe4ee')}}
});
for(const k of['ssfenster','sswappen','ssbild','ssefeu','ssgruenabfall','sskarte','sspfannen','ssscherbe'])LI_FLACH.add(k);
Object.assign(LI_DING,{sslampe:[70,'255,220,130',8,-9,.6]});
// Solange oben etwas auf der Lampe sitzt, und wenn der Wärter fort ist, bleibt der Leuchtturm dunkel (ssLicht: sonnenseite.js)
{const A=OS_ART.leuchtturm;osDing('leuchtturmaus',A.mass,(R,v,Z)=>{A.malen(R,v,Z);R(3,-53,12,13,'#26304c');for(const x of[3,7,11,14])R(x,-53,1,13,'#4a3a40');R(5,-51,1,5,'#5a6c94')},{rand:'#1a1424'});
 const da=()=>ssLicht();OS_ZIER.bucht=OS_ZIER.bucht.map(z=>z[0]==='leuchtturm'?['leuchtturm',z[1],z[2],{...z[3],wenn:da}]:z);OS_ZIER.bucht.push(['leuchtturmaus',23,16,{wenn:()=>!ssLicht()}]);delete osZierBau.bucht}

/* ---------- Kampfhintergrund: oben im Leuchtturm, ringsum die See bei Nacht ---------- */
LI_KAMPF.leuchtturm={...LK_TAG,...LK_NACHT,schein:[[160,40,150,'255,214,130',.2]],strahl:null};
KG_AMB.leuchtturm={n:16,col:['#c8dcf8','#8ab0e0'],vy:[8,20],vx:[-14,-6],sz:[1,1]};
KG_BILD.leuchtturm=K=>{
  K.himmel(0,70,['#0a1028','#101a3a','#18264c','#22345e','#2e4470']);K.sterne(46,52,991);
  const R=K.R;K.flaeche(0,64,320,96,(x,y)=>lsRausch(x,y*4,14,992)>.6?'#3a5a8c':(y-64)%7===0?'#2c4674':'#1c3058');
  for(let i=0;i<26;i++){const x=lsRnd(i,1,993)*310|0,y=66+lsRnd(i,2,993)*28|0;R(x,y,6+i%5,1,'#7a9cc8')}
  // Rahmen der großen Fenster
  for(const x of[0,62,124,186,248,310]){R(x,0,10,98,'#120e1c');R(x+2,0,6,98,'#7a5a24');R(x+2,0,2,98,'#d8aa48')}
  R(0,0,320,9,'#120e1c');R(0,2,320,5,'#7a5a24');R(0,2,320,1,'#ffe48a');R(0,90,320,14,'#120e1c');R(0,92,320,9,'#8e8a98');R(0,92,320,2,'#d8d4dc');
  K.flaeche(0,104,320,180,(x,y)=>{const j=(y-104)/9|0;return(y-104)%9===8?'#2c2630':(x+j*37)%58===57?'#2c2630':lsRnd((x+j*37)/58|0,j,994)>.5?'#5e5460':'#665c66'});
  for(let i=0;i<40;i++){const x=lsRnd(i,3,995)*316|0,y=108+lsRnd(i,4,995)*68|0;R(x,y,5+i%6,2,'#4a5e80');R(x+1,y,2,1,'#a8c4e8')}};
BBG.leuchtturm=BBG.kerker;

/* ---------- Musik ---------- */
/* sonnenseite  ein Menuett: höflich, ein bisschen steif, mit einer falschen Note, die alle überhören
   leuchtturm   dieselbe Melodie, allein und langsam */
{const alt=mkTracks;mkTracks=function(){const T_=alt(),c=chs('F:6 C:6 Dm:6 Bb:6 F:6 Gm:6 C:6 F:6'),m='C5:2 F5:1 A5:1 G5:1 F5:1 E5:2 G5:2 C5:2 D5:2 F5:1 A5:1 G5:1 F5:1 D5:2 F5:2 Bb4:2 C5:2 F5:1 A5:1 C6:2 Bb5:1 A5:1 G5:2 D5:2 E5:1 F#5:1 G5:1 E5:1 C5:2 F5:4 .:2';
  T_.sonnenseite={bpm:104,loop:1,v:[V('lead',{w:'triangle',vol:.085,fx:1},sq(m)),V('arp',{w:'square',vol:.016,fx:1},arpV(c,'0 2 4 2 4 2',4)),V('bass',{w:'triangle',vol:.11},bassV(c,'0:2 7:2 7:2')),V('pad',{vol:.012,cut:900,fx:1},padV(c))]};
  T_.sslinden=T_.ssraben=T_.ssrose=T_.ssgold=T_.sonnenseite;
  T_.leuchtturm={bpm:60,loop:1,v:[V('lead',{w:'sine',vol:.09,fx:1,vib:1},sq(m)),V('pad',{vol:.018,cut:480,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.09},bassV(c,'0:6'))]};T_.leuchtlampe=T_.leuchtturm;return T_}}

/* ---------- Figuren ---------- */
Object.assign(LK,{
  ssphilippa:{hair:'#7a4a2a',hs:'long',fem:1,skin:'#f0d0b4',a:{t:'robe',c:'#38587c',trim:'#a8c4d8',sash:'#a8c4d8'}},
  sskonstanze:{hair:'#5a5a64',hs:'long',fem:1,skin:'#f2d4bc',a:{t:'robe',c:'#4a6a44',trim:'#d8c070',sash:'#d8c070'}},
  ssottmar:{hair:'#d0ccd4',hs:'short',skin:'#e0b898',beard:'#d0ccd4',a:{t:'robe',c:'#28384c',trim:'#8a90a0',sash:'#8a6a3a'}},
  ssgaertner:{hair:'#8a6a3a',hs:'short',skin:'#d8a880',a:{t:'tunic',c:'#5a7a3a',trim:'#d8c878'},legs:'#5a4630',h:{t:'hut',c:'#d8b868'}},
  sswasch:{hair:'#6a4a3a',hs:'long',fem:1,skin:'#e4bc98',a:{t:'robe',c:'#7a6a5a',trim:'#d8d0c0',sash:'#e8e4dc'}},
  sskutscher:{hair:'#3a3030',hs:'short',skin:'#dcb090',a:{t:'tunic',c:'#5a3a34',trim:'#c8a050'},legs:'#3a3438',h:{t:'hut',c:'#3a3440'}},
  ssdiener:{hair:'#b8b4bc',hs:'short',skin:'#ecccb0',a:{t:'robe',c:'#4a3050',trim:'#f0d0dc',sash:'#f0d0dc'}},
  ssferdinand:{hair:'#c8a878',hs:'short',skin:'#f0c8a8',a:{t:'robe',c:'#7a5a1c',trim:'#ffe48a',sash:'#5a2a34'}},
  ssglasmaler:{hair:'#5a5058',hs:'short',skin:'#dcb498',a:{t:'tunic',c:'#4a5a7a',trim:'#c8b088'},legs:'#3a3444'},
  ssminna:{hair:'#c88a4a',hs:'long',fem:1,skin:'#f0ccac',a:{t:'robe',c:'#6a7a5a',trim:'#e8e4dc',sash:'#f0ece4'}},
  ssbertha:{hair:'#4a3a34',hs:'long',fem:1,skin:'#e4bc9c',a:{t:'robe',c:'#6a7a5a',trim:'#e8e4dc',sash:'#f0ece4'}},
  laternenkrake:{mon:'laternenkrake',dog:1,body:'#a84a5c',dark:'#3a1430'}});
Object.assign(NF,{ssphilippa:{f:'dutt',auge:'klar',iris:'#4a7a5a',krause:'#e8eef4'},sskonstanze:{f:'dutt',auge:'schmal',iris:'#4a6a4a',alt:1,kette:'#7ab070'},ssottmar:{f:'kurz',auge:'klein',iris:'#5a7a94',bart:'voll',alt:2},
  ssgaertner:{f:'wirr',auge:'rund',iris:'#6a5a2a',stoppel:1},sswasch:{f:'dutt',auge:'klar',iris:'#5a5a6a',schuerze:'#f0ece4'},sskutscher:{f:'kurz',auge:'schmal',iris:'#5a4030',bart:'schnauz'},ssdiener:{f:'seite',auge:'schmal',iris:'#7a6a8a',alt:2,krause:'#f4f0f8'},
  ssferdinand:{f:'seite',auge:'klein',iris:'#7a6a3a',bart:'schnauz',alt:1,krause:'#f8f0dc'},ssglasmaler:{f:'wirr',auge:'schmal',iris:'#4a6a8a',stoppel:1,alt:1},ssminna:{f:'dutt',auge:'rund',iris:'#5a7a4a',schuerze:'#f0ece4'},ssbertha:{f:'dutt',auge:'klar',iris:'#5a4a3a',schuerze:'#f0ece4'}});
for(const k of['ssphilippa','sskonstanze','ssottmar','ssgaertner','sswasch','sskutscher','ssdiener','ssferdinand','ssglasmaler','ssminna','ssbertha'])nfAnmelden(k);
Object.assign(PORT,{Philippa:'ssphilippa','Gräfin Konstanze':'sskonstanze','Graf Ottmar':'ssottmar','Gärtner Florin':'ssgaertner','Waschfrau Burga':'sswasch','Kutscher Alois':'sskutscher','Diener Eusebius':'ssdiener','Graf Ferdinand':'ssferdinand','Meister Hieronymus':'ssglasmaler',Minna:'ssminna',Küchenmädchen:'ssbertha','Inquisitor Leberecht':'inquis','Die Laternenkrake':'laternenkrake'});

// Die Laternenkrake: hält die zerbrochene Laterne im Arm wie ein Ei. Darin brennt noch ein Rest Licht.
GB_BILD.laternenkrake=function(o,L,pose,fr,sw){
  const M=gbMal(1.02),{st,ca,hu,zu,q}=gbLage(o,pose,sw),h=gbRamp('#b04e62','#24102c','#ffd0b8'),d=gbRamp('#7c3450','#180a22','#e098a0'),go=gbRamp('#c8963c','#3a1c10','#fff0b0'),X=st?5:hu?-4:0,w=Math.sin(now/520)*1.8,li=ca?'#fffbe0':'#ffe48a';
  const haut=(x,y)=>gbZ(x>>1,y>>1)>.82?-.16:gbZ(x>>2,y>>2)<.14?.12:0;
  const arm=(p,r)=>{M.kette(p,r,haut);for(let i=1;i<p.length;i++){const[a,b,c]=p[i],[a0,b0]=p[i-1];for(const k of[.35,.8])M.p(a0+(a-a0)*k,b0+(b-b0)*k+c*.55,'#ffd8d0',c>2.4?2:1,1)}};
  M.v([[4,60],[16,55],[40,53],[66,55],[78,60],[60,63],[20,63]],'#120a1e',null,0);
  // hintere Arme
  M.ruck(X*.4,q);arm([[30,44,5],[16,46,4],[6,38+w,3],[2,28+w,2]],d);arm([[50,44,5],[66,48,4],[76,42-w,3],[78,32-w,2]],d);arm([[34,48,5],[22,56,4],[10,58,2.6],[4,54,1.6]],d);
  // Kopf: weicher Sack, nach hinten gefallen
  M.ruck(X*.8,q);M.v([[24,40],[18,26],[20,10],[32,0],[46,-1],[58,8],[60,24],[54,40],[40,46]],h,haut);M.k(38,16,18,17,h,haut,0);for(const[a,b,r]of[[26,12,2.2],[33,5,1.6],[46,6,2.4],[53,16,1.6],[24,22,1.4]])M.k(a,b,r,r*.8,d,null,0);
  // Augen mit waagrechten Pupillen
  for(const a of[33,50]){M.k(a,30,5.2,4.4,d);if(zu)M.ln(a-4,30,a+4,31,'#24102c',1.4);else{M.k(a,30,3.8,3.2,'#ffd860',null,0);M.p(a-2.4,30,'#1a0a18',5,2);M.p(a-2,28.6,'#ffffff',1,1)}}
  // Die Laterne, fest an sich gedrückt
  M.ruck(X,q);M.v([[32,42],[50,42],[52,58],[30,58]],go);M.v([[34,44],[48,44],[49,56],[33,56]],li,null,0);for(const a of[37,41,45])M.ln(a,43,a,57,'#8a5c10');M.p(38,47,'#ffffff',4,6);M.ln(46,44,42,51,'#8a5c10');M.v([[34,42],[41,36],[48,42]],go);
  for(const[a,b]of[[36,53],[40,54],[44,53]]){M.k(a,b,2,2.2,gbRamp('#e8a0b8','#5a2040','#fff0f4'))}
  // vordere Arme: einer hält, einer schlägt
  arm([[28,42,5],[24,52,4.4],[34,57,3.6],[44,55,2.2]],h);
  if(st)arm([[54,40,5.4],[68,34,4.6],[80,30,3.6],[90,34,2.4]],h);else if(ca){arm([[54,40,5.4],[68,26,4.4],[70,10+w,3.2],[62,0+w,2]],h);arm([[26,40,5],[12,26,4],[10,10-w,3],[18,2-w,1.8]],h)}
  else arm([[54,40,5.4],[66,50,4.6],[76,56,3.4],[84,52+w,2]],h);
  arm([[46,46,5],[56,56,4],[64,60,2.8],[70,58,1.8]],h);
  if(sw||ca)for(const[a,b]of[[41,40],[30,50],[53,49]])M.p(a,b,'#ffffff',2,2);
  return M.aus(L)};
