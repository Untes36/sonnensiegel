// Sunseal · Unterstadt und Kornspeicher: Karten, Böden, Requisiten, Licht, Kampfhintergründe, Musik, Figuren und Gegner
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach atempause.js, vor aufstand.js und monsterbuch.js).
// Hier steht nur, was man sieht und hört. Die Geschichte dazu („Das Brot von Aurenhall“) steht in js/aufstand.js.

/* ---------- Karten ---------- */
// ø Stadtmauer, ñ Gassenpflaster, û Kanal, ù Brücke · Ü Kellerwand, Û Kellerboden · Ñ Speicherwand, Õ Dielen, Ø Kornberg
MAPS.unterstadt={name:'Unterstadt',bg:'unterstadt',lv:12,rows:[
  'øøøøøøøøøøøøøø,øøøøøøøøøøøøøøø',
  'øRRRRRñRRRRñññ,,ñRRRRñRRRRRñññ',
  'øHHHHHñHHHHñññ,,ñHHHHñHHHHHñññ',
  'øHDHHHñHHDHñññ,,ñHDHHñHHHDHñññ',
  'øñ,,,,,,,,,,,,,,,,,,,,,,,,,,ññ',
  'øñ,ññññññññññ,,,ññññññññññ,ñññ',
  'øñ,RRRRñRRRñ,~,,ññRRRñRRRñ,ñññ',
  'øñ,HHHHñHHHñ,,,,ññHHHñHHHñ,ñññ',
  'øñ,HDHHñHDHññ,,ñññHDHñHDHñ,ñññ',
  'øñ,,,,,,,,,,,,,,,,,,,,,,,,,,ññ',
  'øññ,ññññññññññ,ñññññññññññ,ñññ',
  'ûûûùûûûûûûûûûûùûûûûûûûûûûûùûûû',
  'ûûûùûûûûûûûûûûùûûûûûûûûûûûùûûû',
  'øññ,ññññññññññ,ñññññññññññ,ñññ',
  'øññ,ñRRRRñññññ,ñRRRRRRRRRñ,ñññ',
  'øññ,ñHHHHñññññ,ñHHHHHHHHHñ,ñññ',
  'øññ,ñHDHHñññññ,ñHHHHHHHHHñ,ñññ',
  'øññ,ñññññññññ,,ñHHHHHHHHHñ,ñññ',
  'øññ,,,,,,,,,,,,ñHHHHDHHHHñ,ñññ',
  'øñññññññ,ñññññ,,,,,,,,,,,,,ñññ',
  'øñññññññ,ñññññññññññññññññññññ',
  'øøøøøøøøøøøøøøøøøøøøøøøøøøøøøø'].map((r,y)=>y===11||y===12?r:r.slice(0,29)+'ø'),
  exits:[{x:14,y:0,to:'stadt',tx:13,ty:15}]};
MAPS.kornkeller={name:'Keller des Kornspeichers',bg:'kornkeller',lv:12,rows:[
  'ÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜ',
  'ÜÛÛÛÛÜÜÛÛÛÛÛÜÜÜÛÛÛÛÛÛÛÜÜ',
  'ÜÛÛÛÛÛÛÛÛÛÛÛÜÜÛÛÛÛÛÛÛÛÛÜ',
  'ÜÛÛÛÛÜÜÛÛÛÛÛÜÜÛÛÛÛÛÛÛÛÛÜ',
  'ÜÜÜÛÜÜÜÜÜÛÜÜÜÜÛÛÛÛÛÛÛÛÛÜ',
  'ÜÜÜÛÜÜÜÜÜÛÜÜÜÜÜÛÛÛÛÛÛÛÜÜ',
  'ÜÛÛÛÛÛÜÛÛÛÛÛÛÜÜÜÛÛÛÛÛÜÜÜ',
  'ÜÛØØÛÛÜÛÛÛØØÛÜÜÜÜÜÛÜÜÜÜÜ',
  'ÜÛÛÛÛÛÛÛÛÛÛÛÛÛÛÛÛÛÛÛÛÛÛÜ',
  'ÜÛÛÛÛÛÜÛÛÛÛÛÛÜÜÛÛÛÛÛÛÛÛÜ',
  'ÜÜÜÛÜÜÜÜÜÛÜÜÜÜÜÛÛØØÛÛÛÛÜ',
  'ÜÛÛÛÛÛÛÛÛÛÛÛÛÛÜÜÜÜÛÜÜÜÜÜ',
  'ÜÛÛÛÛÛÛÛÛÛÛØØÛÜÜÛÛÛÛÛÛÛÜ',
  'ÜÛÛÛÛÜÜÜÛÛÛØØÛÛÛÛÛÛÛÛÛÛÜ',
  'ÜÛÛÛÛÜÜÜÛÛÛÛÛÛÜÜÛÛÛÛØØÛÜ',
  'ÜÜÛÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜÜ'],
  exits:[{x:2,y:15,to:'unterstadt',tx:11,ty:18}]};
MAPS.korn={name:'Kornspeicher',bg:'korn',lv:13,rows:[
  'ÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑ',
  'ÑØØØÕÕÕÕÕÕÕÕÕÕÕÕÕÕØØØÑ',
  'ÑØØØØÕÕÕÕÕÕÕÕÕÕÕÕØØØØÑ',
  'ÑØØØÕÕÕÕÕÕÕÕÕÕÕÕÕÕØØØÑ',
  'ÑØØÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕØØÑ',
  'ÑÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÑ',
  'ÑÑÑÑÑÑÑÑÑÑÕÕÑÑÑÑÑÑÑÑÑÑ',
  'ÑØØØØÕÕÕÕÕÕÕÕÕÕÕÕØØØØÑ',
  'ÑØØØÕÕÕÕÕÕÕÕÕÕÕÕÕÕØØØÑ',
  'ÑØØØÕÕØØØÕÕÕÕØØØÕÕØØØÑ',
  'ÑÕÕÕÕÕØØØÕÕÕÕØØØÕÕÕÕÕÑ',
  'ÑÕÕÕÕÕØØØÕÕÕÕØØØÕÕÕÕÕÑ',
  'ÑØØØÕÕØØØÕÕÕÕØØØÕÕØØØÑ',
  'ÑØØØÕÕÕÕÕÕÕÕÕÕÕÕÕÕØØØÑ',
  'ÑØØØØÕÕÕÕÕÕÕÕÕÕÕÕØØØØÑ',
  'ÑÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÑ',
  'ÑÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÕÑ',
  'ÑÑÑÑÑÑÑÑÑÑÕÕÑÑÑÑÑÑÑÑÑÑ'],
  exits:[{x:10,y:17,to:'unterstadt',tx:20,ty:19},{x:11,y:17,to:'unterstadt',tx:20,ty:19}]};
const US_KARTEN=new Set(['unterstadt','kornkeller','korn']);
SOLL_LV.unterstadt=12;SOLL_LV.kornkeller=12;SOLL_LV.korn=13;
// Das Tor nach Süden liegt am unteren Rand von Aurenhall
{const r=MAPS.stadt.rows,um=(s,x,c)=>s.slice(0,x)+c+s.slice(x+1);r[16]=um(r[16],13,',');r[17]=um(r[17],13,',');
  MAPS.stadt.exits.push({x:13,y:17,to:'unterstadt',tx:14,ty:1,deny:()=>usDeny()})}
// Auf der Weltkarte gehören alle drei Orte zu Aurenhall (js/verfolgen.js)

/* ---------- Böden und Wände ---------- */
for(const c of'øûÜÑØ')SOLID.add(c);
{
  const R=k=>k.map(lsC);
  // Gasse: kleine, schiefe Steine, dazwischen Dreck und Pfützen
  const ga=R(['#7c7468','#867d70','#8f8678','#756c61']),gf=lsC('#544a40'),gd=lsC('#635648'),gp=lsC('#5a6a7a');
  lsArt('gasse',2,(x,y)=>{const j=Math.floor(y/4),xx=x+(j&1)*4+(lsRnd(j,1,601)*3|0),i=Math.floor(xx/7),n=lsRausch(x,y,22,602);
    if(n<.24)return lsRausch(x,y*2,9,603)>.62?gp:gd;if(y-j*4===3||xx-i*7===6)return gf;return ga[lsRnd(i,j,604)*4|0]});
  lsArt('lehm',1,(()=>{const f=lsTon(['#7a6248','#866c50','#927858'],14,611),d=lsC('#5e4a36'),h=lsC('#a68c68');return(x,y)=>{const r=lsRnd(x,y,612);return r<.05?d:r>.97?h:Math.abs((x%16)-5)<1&&lsRausch(x,y,11,613)>.5?d:f(x,y)}})());
  const be=R(['#8a6440','#96704a','#7e5a38']),bf=lsC('#4a3220');
  lsArt('steg',4,(x,y)=>{const j=Math.floor(y/4);return y%4===3?bf:x%16===2||x%16===13?lsC('#5e4028'):lsHell(be[lsRnd(j,x>>4,621)*3|0],.95+lsRausch(x*.3,y*3,4,622)*.12)});
  const zi=R(['#6e6a72','#787480','#66626c','#827e88']),zf=lsC('#48444e');
  lsArt('stadtmauer',9,(x,y)=>{const j=Math.floor(y/8),xx=x+(j&1)*8,i=Math.floor(xx/16);return y-j*8===7||xx-i*16===15?lsC('#5a5660'):lsHell(lsC('#6c6874'),.93+.12*lsRnd(i,j,631))},
    {hoch:13,ruhig:1,wand:(x,y,t,h)=>{const j=Math.floor(t/4),xx=x+(j&1)*5,i=Math.floor(xx/10);return t%4===3||xx-i*10===9?zf:lsHell(zi[lsRnd(i,j+(y>>4)*3,632)*4|0],1.05-.3*t/h)},lippe:'#98949e'});
  const kf=R(['#4e4a4c','#585256','#625c60','#48444a']),kg=lsC('#2e2a30'),km=lsC('#55604a');
  lsArt('kellerboden',1,(x,y)=>{const j=Math.floor(y/8),xx=x+(j&1)*6,i=Math.floor(xx/12);if(y-j*8===7||xx-i*12===11)return lsRausch(x,y,20,641)>.6?km:kg;const r=lsRnd(x,y,642);return r>.985?lsC('#d8b860'):lsHell(kf[lsRnd(i,j,643)*4|0],.96+.08*r)});
  const kw=R(['#5e5048','#6a5a50','#524640','#746458']),kh=lsC('#332a28');
  lsArt('kellerwand',9,(x,y)=>lsHell(lsC('#2a2426'),.9+.2*lsRausch(x,y,9,651)),{hoch:13,ruhig:1,wand:(x,y,t,h)=>{const j=Math.floor(t/3),xx=x+(j&1)*4,i=Math.floor(xx/8);return t%3===2||xx-i*8===7?kh:lsHell(kw[lsRnd(i,j+(y>>4)*5,652)*4|0],1.05-.3*t/h)},lippe:'#8a7a6c'});
  const di=R(['#9a7448','#a67e50','#8e6a40','#b0885a']),df=lsC('#5e4226'),dk=lsC('#e0c070');
  lsArt('dielen',1,(x,y)=>{const j=Math.floor(y/5),xx=x+(j%3)*13,i=Math.floor(xx/40),r=lsRnd(x,y,661);if(y-j*5===4||xx-i*40===39)return df;if(r>.985)return dk;return lsHell(di[lsRnd(i,j,662)*4|0],.95+lsRausch(x*.25,y*3,4,663)*.12)});
  const hw=R(['#6e4c2e','#7a5636','#624226']),hf=lsC('#3a2616');
  lsArt('speicherwand',9,(x,y)=>lsHell(lsC('#4a3220'),.9+.2*lsRausch(x,y,8,671)),{hoch:13,ruhig:1,wand:(x,y,t,h)=>x%8===7?hf:t<2?lsC('#b08850'):t===6?hf:lsHell(hw[lsRnd(x>>3,y>>4,672)*3|0],1.08-.3*t/h),lippe:'#c89a5c'});
  const ko=lsTon(['#d8a83c','#e4b84a','#f0c85c'],9,681),kd=lsC('#a87820'),kl=lsC('#fff0a8');
  lsArt('kornberg',8,(x,y)=>{const r=lsRnd(x,y,682);return r<.12?kd:r>.93?kl:ko(x,y)},{hoch:7,wand:(x,y,t,h)=>{const r=lsRnd(x,y,683);return lsHell(r<.2?kd:r>.95?kl:ko(x,y*2),1-.35*t/h)},lippe:'#ffe898'});
  Object.assign(LS_BODEN,{ø:'stadtmauer',ñ:'gasse',û:'wasser',ù:'steg',Ü:'kellerwand',Û:'kellerboden',Ñ:'speicherwand',Õ:'dielen',Ø:'kornberg'});
  LS_KARTE.unterstadt={',':'lehm'};LS_FLUR.add(LS_NR.gasse);
}
// Einzelne Kacheln braucht nur, wer eine Karte ohne die weichen Übergänge zeichnet
{const alt=paint,F={ø:'#6c6874',ñ:'#867d70',û:'#2c4a5a',ù:'#8a6440',Ü:'#2a2426',Û:'#585256',Ñ:'#4a3220',Õ:'#a67e50',Ø:'#e4b84a'};paint=function(t,ch,v){if(!F[ch])return alt(t,ch,v);t.fillStyle=F[ch];t.fillRect(0,0,16,16)}}
GB_STIL.unterstadt={dach:['braun','schiefer','stroh'],wand:['#b8a282','#8a765a','#ccb898'],balken:'#4a3424',bretter:1};

/* ---------- Requisiten ---------- */
const usLampe=(R,x,y,an)=>{R(x+5,y+13,7,3,'#1a1020');R(x+7,y-14,3,28,'#1a1020');R(x+8,y-14,1,27,'#6a6c7c');R(x+4,y-24,9,11,'#1a1020');R(x+5,y-22,7,8,an?'#ffc850':'#3a4250');if(an){const u=Math.floor(now/160+x)%2;R(x+7,y-20-u,3,5+u,'#fff0b0')}R(x+5,y-24,7,2,'#6a6c7c');R(x+7,y-26,3,2,'#6a6c7c')};
Object.assign(ORT_BILD,{
  gasslaterne(R,x,y,e){if(e.an)hsSchein(x+8,y-18,16,'#ffc850',.12+.03*Math.sin(now/300+x));usLampe(R,x,y,e.an)},
  // Barrikade: Karren, Fässer, Bretter und eine Fackel (3 Felder breit)
  barrikade(R,x,y,e){const b=y+16;R(x-4,b-2,56,4,'rgba(0,0,0,.35)');
    R(x-2,b-17,20,15,'#1a1020');R(x-1,b-16,18,13,'#7a5230');for(let i=0;i<3;i++)R(x-1,b-13+i*4,18,1,'#4a3020');R(x-1,b-16,18,1,'#a87a4a');
    R(x+3,b-9,11,11,'#1a1020');R(x+4,b-8,9,9,'#5e4026');R(x+8,b-8,1,9,'#a87a4a');R(x+4,b-4,9,1,'#a87a4a');
    for(const[a,h]of[[19,17],[35,15]]){R(x+a,b-h,13,h,'#1a1020');R(x+a+1,b-h+1,11,h-2,'#8a5c34');R(x+a+1,b-h+1,3,h-2,'#b07c4a');R(x+a+1,b-h+4,11,2,'#4a4c5a');R(x+a+1,b-6,11,2,'#4a4c5a')}
    g.save();g.translate(x+24,b-14);g.rotate(-.16);R(-27,-7,52,6,'#1a1020');R(-26,-6,50,4,'#9a7044');R(-26,-6,50,1,'#c89a62');g.rotate(.36);R(-20,-4,46,6,'#1a1020');R(-19,-3,44,4,'#865c36');R(-19,-3,44,1,'#b08050');g.restore();
    // gebrochene Sonnenfahne und ein leerer Kochtopf auf dem Pfahl
    R(x+45,b-34,2,32,'#1a1020');R(x+45,b-34,1,31,'#8a5c34');R(x+42,b-38,8,6,'#1a1020');R(x+43,b-37,6,4,'#8a8c9a');R(x+43,b-37,6,1,'#c0c4d0');
    if(e.brennt!==0){const u=Math.floor(now/110)%3;hsSchein(x+2,b-30,20,'#ff9030',.12);R(x+1,b-30,3,16,'#1a1020');R(x+2,b-29,1,14,'#8a5c34');R(x-1,b-37-u,7,8+u,'#ff7a28');R(x+1,b-35,3,5,'#ffe07a')}},
  barrikadeaus(R,x,y){const b=y+16;for(const[a,c,w,h]of[[-2,-4,16,3],[14,-7,20,3],[30,-3,18,3],[8,-2,9,2]]){R(x+a,b+c,w,h,'#1a1020');R(x+a+1,b+c,w-2,h-1,'#6a4a2e')}for(let i=0;i<9;i++)R(x+i*6-2,b-1-(i*5)%4,2,1,i%3?'#3a302c':'#a85a30')},
  kellerluke(R,x,y,e){R(x-1,y+1,34,16,'#1a1020');R(x,y+2,32,14,e.offen?'#0c080c':'#6a4a2e');if(e.offen){for(let i=0;i<4;i++)R(x+3,y+4+i*3,26,2,['#6a5a4a','#524438','#3a3028','#241e1a'][i]);R(x-6,y-9,18,11,'#1a1020');R(x-5,y-8,16,9,'#7e5a38');R(x-5,y-8,16,1,'#b0845a')}
    else{for(let i=0;i<4;i++)R(x+8*i,y+2,1,14,'#4a3020');R(x,y+5,32,2,'#4a4c5a');R(x,y+12,32,2,'#4a4c5a');R(x+14,y+7,5,4,'#1a1020');R(x+15,y+8,3,2,'#c8a040')}},
  // großes Tor des Speichers (3 Felder breit), auf der Hauswand
  speichertor(R,x,y,e){const c=x+8,b=y+16;R(c-17,b-25,34,26,'#1a1020');R(c-16,b-24,32,25,e.offen?'#1c120c':'#7a5230');
    if(e.offen){R(c-13,b-5,26,5,'#5e4026');hsSchein(c,b-9,13,'#ffc860',.2);R(c-10,b-9,20,5,'#d8a83c');R(c-6,b-12,12,4,'#f0c85c')}
    else{for(let i=-14;i<16;i+=5)R(c+i,b-24,1,25,'#4e3420');R(c-1,b-24,2,25,'#1a1020');for(const a of[-19,-8]){R(c-16,b+a,32,3,'#3a3c48');R(c-16,b+a,32,1,'#7a7c8c')}R(c-5,b-14,10,8,'#1a1020');R(c-4,b-13,8,6,'#e0a92c');R(c-2,b-12,4,4,'#fff0a0')}
    R(c-20,b-30,40,6,'#1a1020');R(c-19,b-29,38,4,'#9a1628');R(c-19,b-29,38,1,'#e8b838');R(c-3,b-33,6,8,'#e8b838');R(c-2,b-32,4,5,'#fff0a0')},
  suedtor(R,x,y,e){const c=x+8,b=y+18;R(c-20,b-34,40,34,'#1a1020');R(c-19,b-33,38,33,'#7c7884');for(let j=0;j<8;j++)for(let i=0;i<4;i++)R(c-18+i*10-(j%2)*4+4,b-32+j*4,8,3,'#8c8894');R(c-12,b-24,24,24,'#1a1020');
    if(e.offen){R(c-11,b-23,22,23,'#141a2c');R(c-11,b-6,22,6,'#4a5a4a')}else for(let i=0;i<5;i++){R(c-10+i*5,b-23,2,23,'#8a8c9a');R(c-11,b-20+i*5,22,1,'#5a5c6a')}
    for(const a of[-16,14]){const u=Math.floor(now/130+a)%2;R(c+a,b-20,2,5,'#4a2e18');R(c+a,b-24-u,2,4+u,'#ff9a30')}},
  mauerloch(R,x,y){R(x-10,y-6,18,23,'#1a1020');R(x-9,y-4,16,20,'#0a0a14');R(x-7,y-7,12,4,'#0a0a14');for(const[a,b,w]of[[-12,12,6],[2,13,7],[8,9,5],[-13,3,4],[6,-4,4]]){R(x+a,y+b,w,5,'#1a1020');R(x+a+1,y+b,w-2,4,'#827e88')}R(x-4,y-1,1,1,'#ffffff');R(x+1,y+4,1,1,'#ffffff')},
  // leerer Marktstand mit Äpfeln
  apfelstand(R,x,y){const c='#c84c40';R(x-3,y+12,24,4,'rgba(0,0,0,.35)');for(const a of[-4,18]){R(x+a,y-16,3,31,'#1a1020');R(x+a,y-16,2,30,'#8a6440')}R(x-5,y+2,28,12,'#1a1020');R(x-4,y+3,26,10,'#7e5434');R(x-4,y+3,26,2,'#b88450');
    for(let i=0;i<7;i++){R(x-3+i*4,y-1-(i%2),4,4,'#1a1020');R(x-2+i*4,y-(i%2),2,2,i%3?'#d84c3c':'#a03028')}for(let i=0;i<7;i++)R(x-7+i*4.6,y-21,5,8+(i%2),i%2?'#e8dcc8':c);R(x-7,y-21,32,1,'#fff0d8');R(x-7,y-13,32,1,'#1a1020')},
  kornsack(R,x,y){for(const[a,b]of[[0,5],[7,6],[4,-1]]){R(x+a,y+b,9,10,'#1a1020');R(x+a+1,y+b+1,7,8,'#d8c090');R(x+a+1,y+b+1,2,8,'#f0dcb0');R(x+a+3,y+b,3,2,'#a8804a');R(x+a+4,y+b+4,3,3,'#9a1628')}},
  schreibtisch(R,x,y){R(x,y+3,30,12,'#1a1020');R(x+1,y+2,28,6,'#9a7044');R(x+1,y+2,28,1,'#c89a62');R(x+3,y+8,3,7,'#5e4026');R(x+24,y+8,3,7,'#5e4026');R(x+5,y-1,11,5,'#1a1020');R(x+6,y,9,3,'#f0e8d0');R(x+7,y+1,7,1,'#8a7a6a');R(x+20,y-3,4,6,'#e8e4dc');R(x+21,y-6-Math.floor(now/170)%2,2,3,'#ffc040');R(x+17,y,2,3,'#2a3a6a')},
  gitterrost(R,x,y){R(x-1,y-14,18,30,'#120e16');for(let i=0;i<4;i++){R(x+1+i*4,y-13,2,28,'#7c7e8c');R(x+1+i*4,y-13,1,28,'#b4b8c4')}for(const a of[-9,3])R(x,y+a,16,2,'#5a5c6a');R(x+6,y-3,5,6,'#1a1020');R(x+7,y-2,3,4,'#c8a040')},
  rattennest(R,x,y,e){R(x-3,y+9,22,7,'#1a1020');R(x-2,y+8,20,7,'#6a5030');for(let i=0;i<14;i++)R(x-3+(i*7)%20,y+7+(i*5)%7,5,1,i%2?'#a8844a':'#8a6a38');for(const[a,b]of[[2,8],[9,9],[13,7]])if((now/900+a+x)%5>.4)R(x+a,y+b,2,1,'#ff5a4a');if(e.leer)R(x+3,y+10,9,3,'#2a2018')},
  treppeauf(R,x,y){R(x-1,y-9,18,25,'#1a1020');for(let i=0;i<6;i++){R(x+i*.7,y+12-i*4,16-i*1.4,3,['#9a7044','#8a6440','#7a5638','#6a4a30','#5a3e28','#4a3220'][i]);R(x+i*.7,y+12-i*4,16-i*1.4,1,'#c89a62')}},
  haferliste(R,x,y){R(x+1,y+3,14,11,'#1a1020');R(x+2,y+4,12,9,'#e8dcb8');for(let i=0;i<3;i++)R(x+4,y+6+i*2,i===1?6:8,1,'#7a6a50');const p=.5+.5*Math.sin(now/400);g.save();g.globalAlpha=p;R(x+12,y+1,1,3,'#ffffff');R(x+11,y+2,3,1,'#ffffff');g.restore()},
  asche(R,x,y){R(x-2,y+7,20,8,'#2a2426');R(x+1,y+5,13,4,'#3a3234');for(let i=0;i<5;i++)if((now/500+i*1.3)%4<2.6)R(x+i*4,y+7+(i*3)%5,1,1,'#ff8a40');for(let i=0;i<2;i++){const k=(now/2600+i/2+x*.01)%1;g.globalAlpha=.4*(1-k);R(Math.round(x+7+Math.sin(k*6)*3),Math.round(y+3-k*18),3,3,'#8a8490')}g.globalAlpha=1},
  schuhe(R,x,y){for(const[a,b]of[[2,8],[8,10]]){R(x+a,y+b,6,5,'#1a1020');R(x+a+1,y+b+1,4,3,'#7a5236');R(x+a+1,y+b+1,1,3,'#a87a4c')}}
});

/* ---------- Licht ---------- */
const US_LICHT={barrikade:[52,.95,2,-14],speichertor:[36,.6,8,0],suedtor:[54,.85,8,-6],schreibtisch:[46,.95,20,-2],asche:[22,.5,8,8],kellerluke:[26,.6,16,4],treppeauf:[30,.6]};
{const alt=drawNight;drawNight=function(ox,oy){
  if(!S||!US_KARTEN.has(S.map))return alt(ox,oy);
  const keller=S.map==='kornkeller',a=keller?.7:S.map==='korn'?.42:nightA();if(a<=0)return;
  nc.globalCompositeOperation='source-over';nc.clearRect(0,0,W,H);nc.fillStyle=keller?`rgba(10,6,12,${a})`:S.map==='korn'?`rgba(26,12,6,${a})`:`rgba(12,10,40,${a})`;nc.fillRect(0,0,W,H);nc.globalCompositeOperation='destination-out';
  const loch=(x,y,r,k)=>{if(x<-r||x>W+r||y<-r||y>H+r)return;const G=nc.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(0,0,0,${k})`);G.addColorStop(.6,`rgba(0,0,0,${k*.6})`);G.addColorStop(1,'rgba(0,0,0,0)');nc.fillStyle=G;nc.beginPath();nc.arc(x,y,r,0,7);nc.fill()};
  loch(P.px-ox+8,P.py-oy+6,keller?62:54,.85);const warm=[];
  for(const e of ents()){const l=e.fire?[62,.95]:e.prop==='gasslaterne'?e.an&&[50,.9,8,-10]:(e.prop!=='ultuer'||e.offen)&&US_LICHT[e.prop];if(l){const x=e.x*T-ox+(l[2]||8),y=e.y*T-oy+(l[3]??8);loch(x,y,l[0]+Math.sin(now/150+e.x)*2,l[1]);if(e.fire||/barrikade$|gasslaterne|suedtor|kochkessel|tvtisch/.test(e.prop))warm.push([x,y,l[0]*.8])}}
  g.drawImage(NC,0,0);
  for(const[x,y,r]of warm){const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(255,150,60,${.24*Math.min(1,a/.6)})`);G.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=G;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  // Funken über der Unterstadt, Kornstaub im Speicher
  if(S.map!=='kornkeller'&&(S.map==='korn'||auNacht()))for(let i=0;i<18;i++){const k=(now/7000+i*.137)%1;g.globalAlpha=.6*Math.sin(k*Math.PI);g.fillStyle=S.map==='korn'?'#ffe8a0':i%3?'#ff9a40':'#ffd070';g.fillRect(Math.round((i*61+Math.sin(now/1300+i)*12+i*i*7)%W),Math.round(H-k*H),1,1)}g.globalAlpha=1;
}}

/* ---------- Kampfhintergründe ---------- */
KG_KARTE.unterstadt='unterstadt';KG_KARTE.kornkeller='kornkeller';KG_KARTE.korn='korn';
Object.assign(KG_AMB,{unterstadt:{n:14,col:['#ffb050','#ff8030','#8a8490'],vy:[-14,-5],vx:[-3,6],sz:[1,1]},kornkeller:{n:10,col:['#c8b080','#8a7a5a'],vy:[-3,3],vx:[-3,3],sz:[1,1]},korn:{n:26,col:['#ffe8a0','#e0b850'],vy:[-3,4],vx:[-4,4],sz:[1,1]}});
const usHaufen=(K,x,y,w,h,s)=>{K.schein(x,y,w*.7,'#1c1008',.5,5);K.flaeche(x-w,y-h,x+w,y+3,(a,b)=>{const d=1-Math.abs(a-x)/w,o=y-h*Math.sin(Math.max(0,d)*Math.PI/2)+(lsRausch(a,1,7,s)-.5)*4;if(b<o)return 0;if(b<o+1)return'#ffe898';const r=lsRnd(a,b,s+1);return r<.14?'#a87820':r>.93?'#fff0a8':['#c0902c','#d8a83c','#e8bc50','#f4d068'][kgStufe(.85-(b-o)/h*.6-(a-x)/w*.18+(lsRausch(a,b,6,s)-.5)*.3,4,a,b)]})};
KG_BILD.unterstadt=K=>{
  const brand=K.nacht;if(brand)K.himmel(0,86,['#120a1c','#221026','#3c182a','#662a2a','#9a4a2a','#c87034']);else kgHimmel(K,['#8aa0b8','#98acc0','#a8b8c8','#bcc6cc','#ccd0cc','#d8d4c8']);
  K.wolken(6,8,36,brand?['#1c1020','#30162a','#54222c','#80382c']:['#98a4b0','#b0b8c0','#c4c8cc','#d8d8d8'],2,701);
  K.R(0,84,320,6,brand?'#241420':'#6e6c74');
  // Aurenhalls Türme in der Ferne, oben auf dem Hügel
  for(const[x,w,h]of[[120,20,30],[142,14,44],[160,30,26],[186,12,40],[204,18,28]]){K.R(x,86-h,w,h,brand?'#2a1628':'#98a0b4');K.R(x,86-h,2,h,brand?'#7a3a34':'#b4bccc');for(let j=0;j<8;j++)K.R(x+w/2-(j+1)*w/16,86-h-8+j,(j+1)*w/8,1,brand?'#22101f':'#7c86a0')}
  const l=[];for(const[z,w,h,t,x]of[[3,4,4,1,-22],[7,3,4,1,46],[5,3,3,0,232],[11,4,4,2,274]])l.push(...K.haus('unterstadt',z,w,h,t,x,90,brand?{dunst:['#2a1424',.32]}:{}).licht);if(brand)K.fenster(l.filter((q,i)=>i%2));
  if(brand)K.rauch([[70,48],[252,50],[300,40]],['#2c1c28','#44283a'],46,1.8);
  K.boden(88,(u,v)=>LS_ART[LS_NR.gasse].farbe(u,v),{s:26,fleck:.2});K.fleck(165,140,118,18,(x,y)=>['#6a5642','#786249','#846e52','#927a5c'][kgStufe(lsRausch(x,y*2.2,12,702)*.9,4,x,y)],'#4e4032',703);
  for(const[x,y,a]of[[56,154,20],[270,120,16]])K.fleck(x,y,a,4,(i,j,d)=>d>.8?'#8a8a94':brand?'#6a3a34':'#5c6c80',0,x);
  // Barrikade rechts hinten, Wäscheleine links
  for(let i=0;i<9;i++)K.linie(236+lsRnd(i,1,704)*60,108-lsRnd(i,2,704)*8,250+lsRnd(i,3,704)*62,96-lsRnd(i,4,704)*16,i%2?'#5e4026':'#8a6440');
  for(const[x,y]of[[256,108],[290,106]]){K.R(x-7,y-17,15,18,'#1a1020');K.R(x-6,y-16,13,16,'#7e5434');K.R(x-6,y-16,4,16,'#a87a4a');K.R(x-6,y-12,13,2,'#3c3e4a');K.R(x-6,y-5,13,2,'#3c3e4a')}
  for(let x=20;x<92;x++)K.px(x,52+Math.sin((x-20)/72*Math.PI)*5,'#c8c0b0');[['#c8c0b0',30],['#8a5a4a',44],['#6a7a94',58],['#c8c0b0',72]].forEach(([c,x],i)=>{K.R(x-1,55,10,12+i%2*4,'#1a1020');K.R(x,56,8,10+i%2*4,c)});
  if(brand)kgFackeln(K,[[106,70],[222,70],[14,96],[308,92]])};
KG_BILD.kornkeller=K=>{
  K.mauer(0,0,320,88,14,7,['#241c1c','#52463e','#5e5048','#6a5c52','#7a6a5e'],711,['#38422c','#46523a','#56644a']);
  for(const m of[52,160,268]){K.flaeche(m-38,4,m+38,88,(x,y)=>!kgBogen(x,y,m,34,8,87)?0:kgBogen(x,y,m,28,14,87)?['#080508','#100a0e','#181016'][kgStufe(.8-(y-14)/90,3,x,y)]:(Math.floor(Math.atan2(y-42,x-m)*6)&1)?'#6e6054':'#5a4e44')}
  usHaufen(K,52,88,30,26,712);usHaufen(K,268,88,32,34,713);
  for(const[x,y]of[[150,58],[172,50],[40,46],[282,40]]){K.R(x,y,2,2,'#ff5a4a');K.R(x+5,y,2,2,'#ff5a4a')}
  kgFackeln(K,[[106,38],[214,38]]);K.boden(87,(u,v)=>LS_ART[LS_NR.kellerboden].farbe(u,v),{s:25});
  for(let i=0;i<120;i++){const x=lsRnd(i,1,714)*320,y=94+lsRnd(i,2,714)*78;K.R(x,y,2,1,i%3?'#c89a3c':'#f0c85c')}
  for(const[x,y]of[[22,116],[304,120],[14,168]]){K.R(x-9,y-16,19,18,'#1a1020');K.R(x-8,y-15,17,16,'#c8ac78');K.R(x-8,y-15,5,16,'#e4cc9c');K.R(x-3,y-18,8,4,'#8a6a40');K.R(x-1,y-9,5,5,'#9a1628')}};
KG_BILD.korn=K=>{
  for(let x=-9*Math.ceil(KG_R/9);x<KG_W-KG_R;x+=9){K.R(x,0,9,90,['#5a3e26','#644628','#6e4e30'][(x/9%3+3)%3]);K.R(x,0,1,90,'#2e1e12');K.R(x+1,0,1,90,'#80603c')}
  // Dachbalken, Luken mit Licht
  for(const y of[6,26]){K.R(0,y,320,8,'#2a1a10');K.R(0,y,320,6,'#8a6440');K.R(0,y,320,1,'#b88a58')}for(const x of[34,112,208,286]){K.R(x-6,0,13,90,'#2a1a10');K.R(x-5,0,11,90,'#7a5636');K.R(x-5,0,3,90,'#a87c50')}
  for(const x of[73,160,247]){K.R(x-15,36,30,24,'#1a1020');K.R(x-13,38,26,20,K.nacht?'#1c2448':'#ffe8b0');K.R(x-1,38,2,20,'#1a1020');K.R(x-13,47,26,2,'#1a1020')}
  if(K.nacht)K.leuchten([[73,48,26,'#ff9040',.4],[160,48,26,'#8a9ae0',.3],[247,48,26,'#ff9040',.4]]);
  usHaufen(K,30,94,52,48,721);usHaufen(K,292,94,56,54,722);usHaufen(K,160,90,46,20,723);
  K.boden(89,(u,v)=>LS_ART[LS_NR.dielen].farbe(u,v),{s:23,eng:.42});
  for(let i=0;i<170;i++){const x=lsRnd(i,1,724)*320,y=94+lsRnd(i,2,724)*80;K.R(x,y,2,1,i%3?'#d8a83c':'#ffe898')}
  usHaufen(K,6,176,40,34,725);usHaufen(K,316,176,38,28,726);
  for(const x of[112,208])K.R(x-1,28,3,12,'#1a1020');kgFackeln(K,[[112,46],[208,46]])};
for(const k of US_KARTEN)BBG[k]=BBG[k]||BBG.kerker;

/* ---------- Musik ---------- */
/* unterstadt        am Tag: ein müdes Lied in A-Moll, Drehleier und Zupfbass
   unterstadt_nacht  dieselbe Melodie in der Nacht der Fackeln, über Trommeln
   kornkeller        leise, tief, mit huschenden Tönen
   korn              hoher Raum, wenige Töne
   hungerkoenigin    Bosskampf: Dortes Lied, laut und verzweifelt */
{const alt=mkTracks;mkTracks=function(){
  const TR_=alt();
  let c=chs('Am:6 G:6 Am:6 Em:6 F:6 C:6 Dm:6 E:6 Am:6 G:6 F:6 C:6 Dm:6 Am:6 E:6 Am:6');
  const lied='A4:3 C5:1 B4:1 A4:1 G4:3 D5:3 C5:2 B4:1 A4:3 E4:4 .:2 F4:2 A4:1 C5:3 E5:2 D5:1 C5:3 D5:2 C5:1 A4:3 B4:4 .:2 '
    +'A4:3 C5:1 D5:1 E5:1 D5:3 B4:3 A4:2 C5:1 F5:3 E5:4 .:2 D5:2 C5:1 A4:3 C5:2 B4:1 A4:3 G#4:2 B4:1 E4:3 A4:5 .:1';
  TR_.unterstadt={bpm:104,loop:1,v:[V('lead',{w:'sawtooth',vol:.028,fx:1,vib:1,cut:1500},sq(lied)),V('lead',{w:'triangle',vol:.08,fx:1},sq(lied)),
    V('pad',{vol:.012,cut:650,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.16},bassV(c,'0:3 7:3')),V('arp',{w:'triangle',vol:.04,fx:1},arpV(c,'. 1 2 . 2 1',4)),V('drum',{vol:.28},drV('k.....m...k.k.....m.....'))]};
  const nt='K..k.kS..k.kK..k.kS.kkkk';
  TR_.unterstadt_nacht={bpm:126,loop:1,v:[V('brass',{vol:.034,cut:1300},sq(lied,-12)),V('lead',{w:'sawtooth',vol:.02,fx:1,cut:1800},sq(lied)),V('pad',{vol:.02,cut:800,fx:1},padV(c)),V('bass',{w:'sawtooth',vol:.06,cut:480},bassV(c,'0:1 .:1 0:1 0:1 .:1 7:1')),V('drum',{vol:.8},drV(nt))]};
  c=chs('Am:8 F:8 Dm:8 E:8 Am:8 Bb:8 Dm:8 E:8');
  TR_.kornkeller={bpm:76,loop:1,v:[V('lead',{w:'sine',vol:.09,fx:1},sq('.:4 E4:1 F4:1 E4:2 .:6 C5:1 B4:1 .:4 A4:1 G#4:1 A4:2 .:5 B4:1 G#4:1 E4:1 .:4 E5:1 F5:1 E5:2 .:6 D5:1 Bb4:1 .:4 F4:1 E4:1 D4:2 .:5 G#4:1 B4:1 E5:1')),
    V('pad',{vol:.016,cut:420,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.17},bassV(c,'0:5 .:1 0:1 1:1')),V('drum',{vol:.3},drV('k.........m.....'))]};
  c=chs('F:8 C:8 Dm:8 Am:8 Bb:8 F:8 Gm:8 E:8');
  TR_.korn={bpm:66,loop:1,v:[V('lead',{w:'triangle',vol:.12,fx:1,vib:1},sq('A4:4 C5:4 G4:6 .:2 F4:4 A4:4 E4:6 .:2 D5:4 F5:2 D5:2 C5:6 .:2 Bb4:4 G4:4 G#4:6 .:2')),V('pad',{vol:.02,cut:700,fx:1,slow:1},padV(c,3)),V('bass',{w:'triangle',vol:.14},bassV(c,'0:8')),V('arp',{w:'sine',vol:.03,fx:1},arpV(c,'0 . 2 . 3 . 2 .',5))]};
  c=chs('Am:6 G:6 Am:6 Em:6 F:6 C:6 Dm:6 E:6 Am:6 G:6 F:6 C:6 Dm:6 Am:6 E:6 Am:6');
  const ht='K.hS.hK.hSkk';
  TR_.hungerkoenigin={bpm:172,loop:1,v:[V('lead',{w:'square',vol:.04,fx:1,vib:1,cut:2400},sq(lied,12)),V('brass',{vol:.034,cut:1300},sq(lied)),V('pad',{vol:.018,cut:1200,fx:1},padV(c)),V('bass',{w:'sawtooth',vol:.07,cut:600},bassV(c,'0 0 7 0 12 7')),V('arp',{w:'triangle',vol:.05,fx:1},arpV(c,'0 1 2 3 2 1',5)),V('drum',{vol:.9},drV('C'+ht.slice(1)+ht.repeat(6)+'K.SK.SSSSSSS'))]};
  return TR_;
}}
{const alt=wantMusic;wantMusic=function(){const m=alt();return m==='unterstadt'&&auNacht()?'unterstadt_nacht':m==='stadt'&&auNacht()?'unterstadt_nacht':m}}
{const alt=bossMus;bossMus=function(ids){return ids.includes('hungerkoenigin')?'hungerkoenigin':ids.includes('schattenpaar')?'trauer':ids.includes('torhauptmann')?'orden':alt(ids)}}

/* ---------- Figuren ---------- */
Object.assign(LK,{
  wendel:{hair:'#6a4a2a',hs:'short',beard:'#6a4a2a',skin:'#e4b890',a:{t:'tunic',c:'#4a5a7a'},legs:'#3a3228',h:{t:'hut',c:'#3a3040'},w:{t:'stock',c:'#8a6440'}},
  grit:{hair:'#6a4a2a',hs:'braid',fem:1,skin:'#ecc49c',a:{t:'robe',c:'#8a5a3a',trim:'#e8d8b0'}},
  hannes:{hair:'#c8c0b4',hs:'bald',beard:'#c8c0b4',skin:'#dcb490',a:{t:'robe',c:'#4a4438',trim:'#a89a7a'}},
  trine:{hair:'#e0dcd8',hs:'long',fem:1,skin:'#e0bc9c',a:{t:'robe',c:'#5a4a5a',trim:'#a89aa8'},w:{t:'stock',c:'#7a5a3a'}},
  taglohn:{hair:'#4a3426',hs:'short',beard:'#4a3426',skin:'#d8a47c',a:{t:'tunic',c:'#7a6244',bare:1},legs:'#4a4034',w:{t:'gabel'}},
  waeschfrau:{hair:'#c08a4a',hs:'long',fem:1,skin:'#f0ccaa',a:{t:'robe',c:'#6a7a8a',trim:'#d8d0c0'},w:{t:'stock',c:'#7a5230'}},
  torhauptmann:{hair:'#3a2a22',hs:'short',beard:'#3a2a22',skin:'#d8a884',a:{t:'platte',c:'#6a6e80',tab:'#8a1a2a',trim:'#e0b040'},h:{t:'helm',c:'#7a7e90'},w:{t:'lang',c:'#d8dce8'},cape:'#6a1424',legs:'#2e2a34'},
  rattenkoenig:{mon:'rattenkoenig',dog:1,body:'#6e5a50',dark:'#3a2c2a'},
  // Diese beiden sind schon als Schatten gemalt. Ohne Siegel und beim Flackern sieht man, wer dort wirklich steht (wahr).
  hungerkoenigin:{mon:'hungerkoenigin',dog:1,body:'#4b206b',dark:'#1a0a28',eigen:1,wahr:['haendlerin']},
  schattenpaar:{mon:'schattenpaar',dog:1,body:'#3c2a68',dark:'#160c26',eigen:1,wahr:['wendel','grit']}
});
Object.assign(NF,{
  wendel:{f:'wirr',bart:'kurz',auge:'rund',iris:'#6a7a9a',schal:'#b8782a',hut:'filz'},grit:{f:'zoepfe',auge:'klar',iris:'#7a8a5a',schal:'#b8782a',freck:1},
  hannes:{f:'glatze',bart:'kurz',auge:'klein',iris:'#7a7a6a',alt:2,schal:'#5a4a3a'},trine:{f:'dutt',auge:'klein',iris:'#7a7aa0',alt:2,schal:'#8a7a9a'},
  taglohn:{f:'kurz',bart:'kurz',auge:'klein',iris:'#5a4a3a',stoppel:1},waeschfrau:{f:'offen',auge:'klar',iris:'#5a7a9a',schuerze:'#c8c0b0'},torhauptmann:{f:'kurz',bart:'voll',auge:'schmal',iris:'#5a6a7a',breit:2,narbe2:1}
});
for(const k of['wendel','grit','hannes','trine','taglohn','waeschfrau','torhauptmann']){if(!NF_HAAR[NF[k].f])NF[k].f=LK[k].fem?'mittel':'kurz';nfAnmelden(k)}
Object.assign(PORT,{Dorte:'haendlerin',Wendel:'wendel',Grit:'grit','Schreiber Hannes':'hannes','Alte Trine':'trine','Hafenarbeiter Kuno':'taglohn','Wäscherin Jule':'waeschfrau','Hauptmann Gernot':'torhauptmann'});

// Rattenkönig: ein fetter Leib auf einem Kornberg, um ihn mehrere Ratten, deren Schwänze verknotet sind
function gbRattenkoenig(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#6e5a50'),f=gbRamp('#4c3c3a'),b=gbRamp('#a08a74'),ro=gbRamp('#d08a90'),ko=gbRamp('#d8a83c','#4a2c10','#fff6c0'),go=gbRamp('#d8a838','#3a1a10','#fff8c0'),t=GB_FELL,X=st?6:hu?-3:0,y=ca?-3:hu?2:q;
  // Kornberg
  M.v([[4,60],[16,53],[30,50],[52,50],[66,54],[78,60]],ko,(x,yy)=>gbZ(x,yy)>.7?-.2:gbZ(x,yy)<.12?.2:0);
  // Knoten aus Schwänzen und kleine Ratten dahinter
  for(const[a,c,d]of[[8,44,-1],[17,36,-1],[70,46,1]])M.kette([[38,46,2],[(38+a)/2,c+6-q,1.6],[a+d*2,c+3,1.2]],ro);
  const klein=(x,yy,d,F)=>{M.k(x,yy,6.4,4.6,F,t);M.k(x+d*6,yy-2,3.8,3.2,F,t);M.g(x+d*7,yy-1.5,x+d*11,yy-.4,1.8,.8,F);M.k(x+d*4.4,yy-5.4,1.7,1.9,ro,null,0);M.p(x+d*7,yy-3,zu?F[0]:'#ff6a4a',2,1);for(const a of[-3,2])M.p(x+a,yy+4,ro[3],3,1)};
  klein(11,49-q,-1,f);klein(18,38+q,-1,gbRamp('#5c4a48'));klein(69,51-q,1,f);
  // Leib
  M.ruck(X*.4,y*.6);M.g(26,55,22,59,4,2.2,f);M.g(50,55,54,59,4,2.2,f);M.k(37,42,18,15.5,r,t);M.k(41,46,12,11,b,(x,yy)=>(yy%4===0?-.12:0));for(let i=0;i<4;i++)M.ln(32+i*5,37+i%2,31+i*5,34+i%2,r[1]);
  // Arme: einer hält eine Kornähre wie ein Zepter
  M.ruck(X,y);const h=ca?-14:st?-4:0;M.kette([[26,34,5],[17,38+h*.6,4],[13,32+h,3]],r,t);M.g(13,46+h,12,14+h,.9,.8,gbRamp('#c89a3c'));for(let i=0;i<5;i++)for(const d of[-1,1])M.g(12,25+h-i*3,12+d*3.4,22+h-i*3,1.4,.8,ko,null,0);
  M.kette([[50,34,5],[st?64:58,38+(st?-4:0),3.8],[st?72:60,st?36:45,3]],r,t);for(let i=0;i<3;i++)M.ln((st?73:59)+i*2,(st?36:47)+i,(st?78:60)+i*2,(st?35:51)+i,'#f0e4c8');
  // Kopf mit Krone aus Löffeln und Münzen
  M.k(40,21,11,10,r,t);M.k(30,12,5.4,6,r);M.k(30,12.4,3.4,4,ro,null,0);M.k(48,10,5,5.6,r);M.k(48,10.4,3.2,3.8,ro,null,0);
  M.g(45,24,58,28,6.6,3,r,t);M.k(60,28,2.4,2,ro);for(const a of[-3,0,3])M.ln(56,28+a*.4,68,26+a*1.6,r[5]);
  if(st||ca||hu){M.v([[46,29],[59,31],[54,38],[46,35]],'#4a1018');M.g(47,36,54,38,1.4,1,r)}
  M.v([[54,30],[58,31],[57,37],[55,37]],'#fff4d0');M.ln(56,31,56,36,'#c8b480');
  if(zu)M.ln(42,20,48,21,r[0]);else{M.k(45,20,2.6,2.2,'#2a0c10',null,0);M.k(45.4,20,1.6,1.4,'#ffb030',null,0);M.p(45,19,'#ffffff');M.k(36,20.4,1.8,1.6,'#ffb030',null,0)}M.ln(41,16,48,18,r[0]);
  M.v([[30,13],[28,3],[33,8],[36,0],[40,7],[45,1],[46,9],[50,6],[49,14]],go);M.k(36,8.4,1.6,1.6,'#c8303a',null,0);M.k(44,8.6,1.4,1.4,'#4a80d8',null,0);
  return M.aus(L)}
GB_BILD.rattenkoenig=gbRattenkoenig;

// Hungerkönigin: hoch, dürr, Krone aus Ähren, darüber gebunden eine saubere weiße Schürze mit einem gestickten Apfel
function gbHungerkoenigin(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#4b206b','#07020d','#c090ff'),f=gbRamp('#341650','#07020d','#9a60d8'),h=gbRamp('#7a5a94','#140820','#e0c8ff'),ko=gbRamp('#c89a3c','#2a1420','#fff0a0'),sz=gbRamp('#e8e0d8','#5a4a6a','#ffffff'),X=st?5:hu?-4:0,y=hu?2:q,w=q?1:0;
  // Rauch am Boden, zerfetzter Rock
  for(const[a,c,d]of[[14,57,5],[24,58,7],[56,58,7],[66,57,4]])M.k(a+w,c,d,2.6,f,null,0);
  M.ruck(X*.4,y*.4);M.v([[33,26],[47,26],[54,40],[60,55],[56,53],[53,60],[48,54],[44,60],[39,54],[34,60],[30,54],[24,59],[23,52],[18,55],[27,38]],r,(x,yy)=>(x+(yy>>2))%7===0?-.2:0);
  // lange Arme mit Krallen
  M.ruck(X,y);const arm=(P,kr)=>{M.kette(P,r);const[a,c]=P[P.length-1];for(const[d,e]of kr)M.ln(a,c,a+d,c+e,'#d8b8ff',1.2)};
  if(ca){arm([[32,20,3.4],[20,12,2.6],[16,-3,2]],[[-4,-6],[-1,-8],[3,-7]]);arm([[48,20,3.4],[60,12,2.6],[64,-3,2]],[[-3,-7],[1,-8],[4,-6]])}
  else if(st){arm([[32,20,3.4],[22,28,2.6],[20,40,2]],[[-3,6],[0,7],[3,6]]);arm([[48,20,3.4],[62,19,2.6],[74,24,2.2]],[[7,-2],[8,2],[6,6]])}
  else{arm([[32,20,3.4],[23,30,2.6],[19,44+w,2]],[[-3,6],[0,8],[3,6]]);arm([[48,20,3.4],[57,30,2.6],[60,42-w,2]],[[-2,7],[1,8],[4,6]])}
  // Brust, Hals
  M.v([[31,15],[49,15],[48,30],[42,34],[38,34],[32,30]],r);for(const a of[20,24,28]){M.ln(34,a,39,a+1.4,f[1]);M.ln(46,a,41,a+1.4,f[1])}M.g(40,15,41,9,2.6,2.4,h);
  // Dortes Schürze
  M.v([[34,20],[46,20],[47,31],[52,47+w],[46,45],[41,49],[36,45],[29,47-w],[33,31]],sz);M.ln(34,20,37,14,sz[2]);M.ln(46,20,44,14,sz[2]);M.ln(32,31,48,31,'#c84038',1.4);M.k(40.6,38,3.4,3.2,'#c8342c',null,0);M.k(39.6,37,1,1,'#ff9a88',null,0);M.ln(40.6,35,41.4,33.4,'#5a3a1a');M.p(42,34,'#5a9a3a',2,1);M.p(48,42,sz[1],3,2);
  // Kopf: hohl, mit müden Augen
  M.k(41,3,7,8.4,h);M.v([[36,8],[47,8],[44,14],[39,14]],h);M.k(38.4,4,2,2.4,'#0a0410',null,0);M.k(44.6,4,2,2.4,'#0a0410',null,0);
  if(!zu){M.k(38.6,4.2,1.1,1.1,'#ff3a5c',null,0);M.k(44.6,4.2,1.1,1.1,'#ff3a5c',null,0);M.p(38,3.6,'#ffd0dc');M.p(44.4,3.6,'#ffd0dc')}
  if(st||ca||hu)M.k(41.6,10.4,2.4,2.8,'#1a0410',null,0);else M.ln(39.6,10.6,44,10.6,h[0]);
  for(const[a,c]of[[33,20],[31,14],[35,24],[49,18],[50,12]])M.kette([[a<41?35:46,0,2],[a+w*.5,c*.55,1.6],[a-(a<41?2:-2),c+4,.6]],f,null,0);
  // Ährenkrone
  if(!o.zg)M.kette([[33,-1,1.4],[41,-4,1.6],[49,-1,1.4]],ko);if(!o.zg)for(const[a,c]of[[33,-13],[37,-17],[41,-20],[45,-17],[49,-13]]){const x0=37+(a-33)*.6;M.g(x0,-3,a,c,.8,.6,ko);for(let i=0;i<4;i++){const k=.5+i*.16,x=x0+(a-x0)*k,yy=-3+(c+3)*k;M.g(x,yy,x-2,yy-2,1,.6,ko,null,0);M.g(x,yy,x+2,yy-2,1,.6,ko,null,0)}}
  return M.aus(L)}
GB_BILD.hungerkoenigin=gbHungerkoenigin;

// Schatten mit zwei Köpfen: ein Leib, zwei Hälse, eine Leiter als Speer und eine brennende Laterne
function gbSchattenpaar(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu:zu0,q}=gbLage(o,pose,sw),r=gbRamp('#3c2a68','#07020d','#b0a0ff'),f=gbRamp('#2a1c4c','#07020d','#8a78d8'),h=gbRamp('#5a4a8a','#0c0618','#d0c8ff'),ho=gbRamp('#8a5c34','#1a0c18','#ffd8a0'),X=st?5:hu?-4:0,y=hu?2:q;
  for(const[a,c,d]of[[14,57,5],[24,58,8],[54,58,8],[64,57,4]])M.k(a,c,d,2.6,f,null,0);
  M.ruck(X*.4,y*.4);for(const[a,c]of[[24,18],[34,33],[46,47],[56,62]])M.g(a+4,44,c+1,59,5,3,r);
  M.v([[22,18],[58,18],[62,34],[56,48],[40,52],[24,48],[18,34]],r,(x,yy)=>(x*2+yy)%9===0?-.18:0);M.ln(40,20,40,50,f[0]);M.kette([[24,32,1.6],[40,35,1.8],[56,32,1.6]],gbRamp('#b8782a','#1a0c18','#ffe0a0'));
  // Leiter
  M.ruck(X,y);const l=st?[[20,40],[78,20]]:ca?[[14,44],[24,-12]]:[[16,54],[12,-6]],dx=l[1][0]-l[0][0],dy=l[1][1]-l[0][1],n=Math.hypot(dx,dy),u=[-dy/n*4,dx/n*4];
  for(let i=1;i<8;i++){const k=i/8,a=l[0][0]+dx*k,c=l[0][1]+dy*k;M.g(a-u[0],c-u[1],a+u[0],c+u[1],.9,.9,ho,null,0)}for(const s of[-1,1])M.g(l[0][0]+u[0]*s,l[0][1]+u[1]*s,l[1][0]+u[0]*s,l[1][1]+u[1]*s,1.3,1.3,ho);
  M.kette([[26,24,5],[18,32,3.8],[st?32:16,st?36:26,3]],r);
  // Laterne
  const lx=st?58:ca?66:64,ly=st?40:ca?2:34;M.kette([[54,24,5],[62,ca?16:30,3.8],[lx,ly-4,2.8]],r);M.ln(lx,ly-3,lx,ly+3,'#c8b070');M.v([[lx-4,ly+3],[lx+4,ly+3],[lx+5,ly+13],[lx-5,ly+13]],gbRamp('#4a4c5a'));M.k(lx,ly+8,3,3.8,zu0?'#8a6020':'#ffb030',null,0);M.k(lx,ly+8.4,1.5,2.2,'#fff4c0',null,0);
  // zwei Köpfe, einander zugewandt
  for(const[a,c,d,hut]of[[29,6-q*.6,1,1],[o.zg?56:52,(o.zg?21:9)+q*.6,-1,0]]){const zu=o.zg&&!hut||zu0;M.g(a+d*3,22,a,c+6,4,3,r);M.k(a,c,7.4,8,h);M.v([[a-5,c-5],[a-9,c-15],[a-1,c-7]],h);M.v([[a+5,c-5],[a+9,c-15],[a+1,c-7]],h);
    if(hut){M.v([[a-10,c-4],[a+10,c-4],[a+7,c-7],[a-7,c-7]],f);M.v([[a-6,c-6],[a+6,c-6],[a+4,c-13],[a-4,c-13]],f)}else for(const s of[-1,1])M.kette([[a+s*6,c-2,2.2],[a+s*9,c+6,1.8],[a+s*8,c+13,1]],f);
    if(!zu)for(const s of[-1,1]){M.k(a+s*2.8+1,c+.4,1.7,1.5,'#ff3a5c',null,0);M.p(a+s*2.8+1,c,'#ffd0dc')}
    if(st||ca||hu)M.k(a+1,c+5,2.2,2,'#12040c',null,0);else M.ln(a-1,c+5,a+3,c+5,h[0])}
  return M.aus(L)}
GB_BILD.schattenpaar=gbSchattenpaar;
{const alt=fig;fig=function(o,x,y,s,opt={}){
  if(!o.eigen)return alt(o,x,y,s,opt);
  if(opt.shadow)return alt(o,x,y,s,{...opt,shadow:false});
  [x,y,s]=zgMenschPlatz(o,x,y,s);
  const n=o.wahr.length;o.wahr.forEach((k,i)=>alt({...LK[k],pose:o.pose,eye:o.eye,fr:o.fr,sw:o.sw},Math.round(x+(n>1?(i-.5)*20*s:0)),Math.round(y),s,{...opt,flip:!opt.flip}));
}}
