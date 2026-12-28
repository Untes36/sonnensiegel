// Sunseal · Hauptsitze der Fraktionen: Wurzelgrund (Alter Kreis) und die Halle unter Kessel (Letzte Dämmerung)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach bundrede.js, vor hauptziel.js).
// Hier stehen Karten, Kacheln, Requisiten, Licht und die Bewohner. Beitritt, Ziele und Enden: js/hauptziel.js.

/* ---------- Karten ---------- */
// ä Wurzelwand, ö Erdboden, ü Moosweg, ë leuchtendes Wasser · à Glaswand, é Glasboden, î Teppich, ô Kristallsäule
MAPS.wurzelgrund={name:'Wurzelgrund',bg:'wald',rows:[
  "ääääääääääääääääääääääää",
  "äääääöööääääääääöööäääää",
  "ääööööööääääääääööööööää",
  "äööööööööääääääööööööööä",
  "äööööööööüüüüüööööööööää",
  "ääööööööüüööööüüööööëööä",
  "äääöööööüööööööüöööëëëöä",
  "ääööööööüööööööüööëëëëöä",
  "äööööööüüööööööüüööëëööä",
  "äööüüüüüööööööööüüüööööä",
  "äöööööööüööööööüööööööää",
  "ääööööööüüööööüüööööööää",
  "ääööëëööööüüüüöööööööööä",
  "äööëëëëööööüüööööööööööä",
  "äööëëëööööööüüööööööööää",
  "ääööööäääööööüöäääöööäää",
  "ääääääääääääüüääääääääää",
  "ääääääääääääSäääääääääää"],
  exits:[{x:12,y:17,to:'wald',tx:12,ty:2}]};
MAPS.glashalle={name:'Halle unter Kessel',bg:'kerker',rows:[
  "àààààààààààààààààààààà",
  "àààààààààààààààààààààà",
  "àééééàéééîîééééàééééàà",
  "àééééàéééîîééééàéééééà",
  "àééééàéôéîîéôééàéééééà",
  "àééééàéééîîééééàéééééà",
  "ààéàààéééîîéééàààéàààà",
  "àééééôéééîîéééôééééééà",
  "àééééééééîîéééééééééàà",
  "àîîîîîîîîîîîîîîîîîîîîà",
  "àééééééééîîééééééééééà",
  "àééééôéééîîéééôééééééà",
  "àééééééééîîéééééééééàà",
  "àààéàààééîîéééàààéàààà",
  "àééééàéôéîîéôééàéééééà",
  "àééééàéééîîééééàéééééà",
  "àààààààààîîààààààààààà",
  "àààààààààSàààààààààààà"],
  exits:[{x:9,y:17,to:'kessel',tx:21,ty:3}]};

for(const c of'äëàô')SOLID.add(c);
{const alt=paint;paint=function(t,ch,v){
  if(!'äöüëàéîô'.includes(ch))return alt(t,ch,v);
  const R=(x,y,w,h,c)=>{t.fillStyle=c;t.fillRect(x,y,w,h)};
  let sd=(ch.charCodeAt(0)*977+v*7919+13)|0;const r=()=>((sd=(sd*1103515245+12345)&0x7fffffff)/0x7fffffff);
  const erde=()=>{R(0,0,16,16,'#5a4430');for(let i=0;i<11;i++)R(r()*15|0,r()*15|0,2,1,i%3?'#6a5238':'#4a3626');for(let i=0;i<2;i++){const x=r()*12|0,y=r()*13|0;R(x,y,3,1,'#7a8a48')}};
  switch(ch){
    case 'ä':// verflochtene Wurzeln, dazwischen dunkle Erde
      R(0,0,16,16,'#1e140e');for(const[a,b]of[[0,0],[7,5],[12,-3]]){for(let y=0;y<16;y++){const x=a+b*.15*y+Math.round(Math.sin((y+v*5)*.55+a)*2);R(x,y,4,1,'#5e4028');R(x,y,1,1,'#8a6240');R(x+3,y,1,1,'#3a2616')}}
      for(let i=0;i<2;i++){const y=(r()*12|0)+1;R(0,y,16,2,'#4c3320');R(0,y,16,1,'#74502f')}if(v===1)R(9,7,2,2,'#5fd6a0');return;
    case 'ö':erde();return;
    case 'ü':// ausgetretener Moosweg
      erde();for(let i=0;i<20;i++)R(r()*14|0,r()*15|0,3,2,i%3?'#4e7a40':'#68954e');for(let i=0;i<4;i++)R(r()*15|0,r()*15|0,1,1,'#a0c868');return;
    case 'ë':R(0,0,16,16,'#0f4a52');for(let i=0;i<4;i++){const y=2+i*4,x=(i*5+v*4)%12;R(x,y,5,1,'#2a9a94');R(x+2,y+1,3,1,'#1a6a6c')}R((v*5+3)%14,7,1,1,'#b8ffe8');return;
    case 'à':// schwarzes Glas in großen Bruchflächen
      R(0,0,16,16,'#0c0816');t.fillStyle='#1c1330';t.beginPath();t.moveTo(0,0);t.lineTo(9+v,0);t.lineTo(3,16);t.lineTo(0,16);t.fill();t.fillStyle='#2a1c48';t.beginPath();t.moveTo(9+v,0);t.lineTo(13,0);t.lineTo(8,11);t.lineTo(6,9);t.fill();
      R(13,3,1,8,'#4a3478');R(4,12,3,1,'#3a2860');if(v===2){R(10,12,2,2,'#7a5ac8');R(10,12,1,1,'#c8b0ff')}R(0,15,16,1,'#05030a');return;
    case 'é':// polierter Glasboden mit schwachem Mondglanz
      R(0,0,16,16,'#1d1830');R(0,0,16,1,'#2a2344');R(0,0,1,16,'#2a2344');for(let i=0;i<5;i++)R(3+i+v*2,10-i,1,1,'#3e3466');if(v===1)R(11,11,2,1,'#4c4080');if(v===2){R(4,3,1,1,'#8a78c8');R(12,8,1,1,'#5a4a90')}return;
    case 'î':R(0,0,16,16,'#4a1838');for(let y=1;y<16;y+=4)for(let x=(y>>2)%2*4+1;x<16;x+=8){R(x,y,2,2,'#6a2850');R(x,y,1,1,'#8a3a68')}return;
    case 'ô':// Säule aus violettem Kristall
      alt(t,'k',0);R(0,0,16,16,'#1d1830');R(1,13,15,3,'rgba(0,0,0,.45)');R(3,0,10,15,'#0a0614');R(4,0,8,14,'#4a2f88');R(4,0,3,14,'#8a68d8');R(5,0,1,14,'#d8c8ff');R(9,0,3,14,'#33205e');R(2,12,12,3,'#0a0614');R(3,12,10,2,'#6a4ab0');return;
  }}}

/* ---------- Requisiten ---------- */
const hsSchein=(x,y,r,c,a)=>{g.save();g.globalAlpha=a;g.fillStyle=c;for(const q of[r,r*.62]){g.beginPath();g.arc(x,y,q,0,7);g.fill()}g.restore()};
Object.assign(ORT_BILD,{
  // Eingang im Nebelwald: zwei Wurzeln, die sich zu einem Tor verflechten
  wurzeltor(R,x,y){const c=x+8,b=y+16,p=.5+.5*Math.sin(now/700);
    R(c-22,b-2,44,4,'rgba(16,20,12,.4)');
    for(let i=0;i<=48;i++){const a=Math.PI*i/48,w=5+Math.round(3*Math.abs(Math.cos(a))),px=Math.round(c+Math.cos(a)*17),py=Math.round(b-4-Math.sin(a)*29);R(px-(w>>1)-1,py-1,w+2,5,'#1a1020')}
    R(c-13,b-24,26,24,'#0a1410');for(let i=0;i<5;i++)R(c-12+i,b-23+i*4,24-i*2,4,i%2?'#0e241c':'#123024');
    for(let i=0;i<=48;i++){const a=Math.PI*i/48,w=5+Math.round(3*Math.abs(Math.cos(a))),px=Math.round(c+Math.cos(a)*17),py=Math.round(b-4-Math.sin(a)*29);R(px-(w>>1),py,w,3,i%5===2?'#5e4028':'#7a5636');R(px-(w>>1),py,2,2,'#a07a4c')}
    for(const s of[-1,1]){R(c+s*21-3,b-4,7,4,'#6a4a2c');R(c+s*26-2,b-2,5,2,'#5e4028');for(let j=0;j<4;j++)R(c+s*(15+j%2*3),b-9-j*6,3,2,'#5a8a44')}
    for(let j=0;j<4;j++)R(c-10+j,b-3-j*4,20-j*2,2,'#6a5238');
    hsSchein(c,b-10,13,'#5fe0a8',.12+.08*p);for(const[a,d]of[[-9,-26],[3,-32],[12,-20],[-17,-12]]){R(c+a,b+d,2,2,'#7affc0');R(c+a,b+d,1,1,'#e8fff4')}},
  // Eingang in Kessel: gesplitterte Glasplatten, dazwischen eine Treppe
  glastreppe(R,x,y){const p=.5+.5*Math.sin(now/600);R(x-4,y+13,40,5,'rgba(0,0,0,.4)');
    R(x-1,y-2,34,18,'#05030a');for(let i=0;i<5;i++)R(x+3+i,y+12-i*3,26-i*2,2,['#6a58a0','#54458a','#3e3270','#2c2254','#1a1438'][i]);
    for(const[a,h,w]of[[-6,24,7],[1,15,5],[31,27,7],[26,17,5],[13,9,4]]){g.fillStyle='#05030a';g.beginPath();g.moveTo(x+a-1,y+16-(a===13?18:0));g.lineTo(x+a+w*.6,y+14-h-(a===13?8:0));g.lineTo(x+a+w+1,y+16-(a===13?18:0));g.fill();
      g.fillStyle='#241840';g.beginPath();g.moveTo(x+a,y+15-(a===13?18:0));g.lineTo(x+a+w*.6,y+16-h-(a===13?8:0));g.lineTo(x+a+w,y+15-(a===13?18:0));g.fill();R(Math.round(x+a+w*.45),y+19-h-(a===13?8:0),1,Math.round(h*.45),'#9a80e0')}
    hsSchein(x+16,y+4,15,'#8a5af0',.1+.09*p)},
  // die erste Wurzel: ein Stamm, der von oben durch die Decke kommt (4 Felder breit)
  erstewurzel(R,x,y){const c=x+32,b=y+16,p=.5+.5*Math.sin(now/900);
    hsSchein(c,b-26,46,'#5fe0a8',.06+.04*p);R(x-6,b-3,76,5,'rgba(0,0,0,.35)');
    for(let i=0;i<70;i++){const k=i/70,w=Math.round(13+19*Math.pow(1-k,4)+5*Math.pow(k,3));R(c-w-1,b-1-i,w*2+2,1,'#1a1020')}
    for(let i=0;i<70;i++){const k=i/70,w=Math.round(13+19*Math.pow(1-k,4)+5*Math.pow(k,3));R(c-w,b-1-i,w*2,1,'#6e4c30');for(let j=0;j<5;j++){const q=c-w+Math.round((j+.4)*w*.4+Math.sin(i*.17+j*2)*1.6);R(q,b-1-i,2,1,j%2?'#8a6440':'#523620')}R(c-w,b-1-i,2,1,'#a88052');R(c+w-3,b-1-i,3,1,'#412a18')}
    for(const[a,w]of[[-34,16],[20,18],[-22,10]]){R(c+a,b-6,w,6,'#1a1020');R(c+a+1,b-5,w-2,4,'#7a5636');R(c+a+1,b-5,w-2,1,'#a07a4c')}
    // Adern, durch die Licht nach oben zieht
    for(let j=0;j<3;j++)for(let i=0;i<9;i++){const k=((now/2600+i/9+j*.3)%1);R(Math.round(c-9+j*8+Math.sin(k*9+j)*2),Math.round(b-6-k*58),1,2,k>.8?'#3a8a68':'#8affc8')}},
  wurzelhaus(R,x,y,e){const c=x+24,b=y+16;R(x+2,b-2,46,4,'rgba(0,0,0,.35)');
    for(let i=0;i<32;i++){const w=Math.round(Math.sqrt(1-Math.pow(i/34,2))*23);R(c-w-1,b-1-i,w*2+2,1,'#1a1020');R(c-w,b-1-i,w*2,1,i%6===5?'#3e5a30':i>20?'#5e8a48':'#6a4c32');R(c-w,b-1-i,3,1,i>20?'#8ab868':'#94704a');if(i<21&&i%4===0)R(c-w+4,b-1-i,w*2-8,1,'#573c26')}
    R(c-6,b-17,12,17,'#1a1020');R(c-5,b-16,10,16,'#3a2616');R(c-5,b-16,10,2,'#8a6440');R(c+2,b-8,1,2,'#e8c860');
    for(const s of[-15,10]){R(c+s,b-16,6,6,'#1a1020');R(c+s+1,b-15,4,4,(e.x+Math.floor(now/900))%7?'#ffd070':'#ffe8a0')}
    R(c+7,b-37,4,7,'#1a1020');R(c+8,b-36,2,6,'#8a7a68');for(let i=0;i<3;i++){const k=(now/2400+i/3+e.x*.1)%1;g.globalAlpha=.35*(1-k);R(Math.round(c+8+Math.sin(k*5+i)*2),Math.round(b-38-k*14),2,2,'#c8d0c8')}g.globalAlpha=1},
  leuchtpilz(R,x,y,e){const f=e.x%2?['#4ad8b0','#c8fff0','#2a8a78']:['#8a9aff','#e0e6ff','#4a58b0'];hsSchein(x+8,y+7,13,f[0],.12+.05*Math.sin(now/500+e.x));for(const[a,b,s]of[[2,6,7],[9,9,5],[7,2,4]]){R(x+a+(s>>1)-1,y+b+2,2,13-b,'#d8d0c0');R(x+a-1,y+b-1,s+2,4,'#1a1020');R(x+a,y+b,s,2,f[0]);R(x+a+1,y+b-1,s-2,1,f[1]);R(x+a,y+b+2,s,1,f[2])}},
  haengematte(R,x,y){for(const a of[0,29]){R(x+a,y-8,3,24,'#1a1020');R(x+a+1,y-8,1,23,'#8a6440')}for(let i=0;i<26;i++){const d=Math.round(Math.sin(i/26*Math.PI)*8);R(x+3+i,y-5+d,1,5,'#1a1020');R(x+3+i,y-4+d,1,3,i%5?'#b89a6a':'#8a6a44')}R(x+8,y+1,14,3,'#7a4a5a');R(x+8,y+1,14,1,'#a06a7a')},
  beet(R,x,y){for(let k=0;k<3;k++){R(x+k*16,y+1,15,13,'#2e2014');R(x+k*16+1,y+2,13,3,'#5a3e28');R(x+k*16+1,y+8,13,3,'#5a3e28');for(let j=0;j<3;j++){const q=x+k*16+2+j*4;R(q,y-1,3,4,'#5a9a48');R(q+1,y-2,1,2,'#90c868');R(q+1,y+5,3,4,'#4a8a40');R(q+1,y+4,2,2,k===1?'#e86a6a':'#f0e0ff')}}},
  kochkessel(R,x,y){const u=Math.floor(now/140)%3;R(x+2,y+13,12,3,'#1a1020');for(const a of[3,6,9])R(x+a,y+11-(a+u)%3,2,4,'#ff9a3a');R(x+1,y+2,14,10,'#1a1020');R(x+2,y+3,12,8,'#4a4a58');R(x+3,y+3,2,7,'#7a7a8c');R(x+2,y+2,12,2,'#c8a868');for(let i=0;i<3;i++){const k=(now/1500+i/3)%1;g.globalAlpha=.5*(1-k);R(Math.round(x+5+i*2+Math.sin(k*6)),Math.round(y-k*12),2,2,'#e8e8f0')}g.globalAlpha=1},
  // Kreis für die drei alten Siegelsteine. e.n = wie viele schon liegen, e.an = Ritual vollbracht
  steinkreis(R,x,y,e){const c=x+16,p=.5+.5*Math.sin(now/500);g.save();g.fillStyle='#3a2c20';g.beginPath();g.ellipse(c,y+8,25,12,0,0,7);g.fill();g.strokeStyle='#8a7458';g.lineWidth=2;g.stroke();g.strokeStyle=e.an?'#8affc8':'#5a4a38';g.lineWidth=1;g.beginPath();g.ellipse(c,y+8,17,7,0,0,7);g.stroke();g.restore();
    if(e.an)hsSchein(c,y+4,24,'#5fe0a8',.12+.08*p);
    for(const[i,a,b]of[[0,-18,6],[1,0,-5],[2,18,6]]){const X=c+a,Y=y+b;R(X-5,Y+3,10,4,'#1a1020');R(X-4,Y+3,8,3,'#5a4a3c');if(e.n>i)hsStein(R,X-4,Y-6,e.an)}},
  siegelstein(R,x,y){hsSchein(x+8,y+4,13,'#5fe0a8',.12+.07*Math.sin(now/400));R(x+3,y+12,10,3,'rgba(0,0,0,.4)');hsStein(R,x+4,y+2,1)},
  // Mondfenster: hohes Rund aus Glas in der Rückwand (6 Felder breit)
  mondfenster(R,x,y,e){const c=x+48,m=y-6,voll=e.voll;g.save();
    g.fillStyle='#05030a';g.beginPath();g.arc(c,m,31,0,7);g.fill();const G=g.createRadialGradient(c,m,4,c,m,29);G.addColorStop(0,'#3a2a78');G.addColorStop(1,'#120c28');g.fillStyle=G;g.beginPath();g.arc(c,m,29,0,7);g.fill();
    for(let i=0;i<16;i++){const a=i*2.4,d=8+(i*7)%20;if((now/700+i)%4>.5)R(Math.round(c+Math.cos(a)*d),Math.round(m+Math.sin(a)*d),1,1,'#e8e0ff')}
    g.fillStyle='#f0eaff';g.beginPath();g.arc(c,m-2,13,0,7);g.fill();g.fillStyle='#d0c4f0';for(const[a,b,q]of[[-4,-5,3],[4,1,2],[-2,5,2]]){g.beginPath();g.arc(c+a,m-2+b,q,0,7);g.fill()}
    if(voll){g.fillStyle='#08040e';g.beginPath();g.arc(c+1,m-2,12.2,0,7);g.fill()}else{g.fillStyle='#1c1440';g.beginPath();g.arc(c+7,m-6,11,0,7);g.fill()}
    g.strokeStyle='#7a5ac8';g.lineWidth=1;for(let i=0;i<6;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(c+Math.cos(a)*29,m+Math.sin(a)*29);g.lineTo(c+Math.cos(a)*17,m+Math.sin(a)*17);g.moveTo(c-Math.cos(a)*29,m-Math.sin(a)*29);g.lineTo(c-Math.cos(a)*17,m-Math.sin(a)*17);g.stroke()}
    g.lineWidth=2;g.beginPath();g.arc(c,m,30,0,7);g.stroke();
    const L=g.createLinearGradient(0,m+20,0,m+110);L.addColorStop(0,'rgba(190,170,255,.2)');L.addColorStop(1,'rgba(190,170,255,0)');g.fillStyle=L;g.beginPath();g.moveTo(c-18,m+26);g.lineTo(c+18,m+26);g.lineTo(c+40,m+110);g.lineTo(c-40,m+110);g.fill();g.restore()},
  glasaltar(R,x,y,e){const n=e.n||0;R(x-1,y+12,34,4,'rgba(0,0,0,.4)');R(x,y,32,14,'#05030a');R(x+1,y+1,30,5,'#5a4490');R(x+1,y+1,30,1,'#b8a0f0');R(x+1,y+6,30,7,'#241840');R(x+14,y+8,4,3,'#d02040');
    // drei Schalen: solange ein Sonnenfeuer brennt, glimmt seine Schale golden
    for(let i=0;i<3;i++){const X=x+3+i*10;R(X,y-3,7,4,'#05030a');R(X+1,y-3,5,2,'#8a78b8');if(i<n){hsSchein(X+3,y-5,5,'#8a5af0',.25);R(X+2,y-6,3,3,'#a880ff');R(X+3,y-7,1,2,'#e8dcff')}else{const u=Math.floor(now/150+i)%2;R(X+2,y-6-u,3,4+u,'#ffb040');R(X+3,y-5,1,2,'#fff0b0')}}},
  namenswand(R,x,y){R(x,y-14,48,28,'#05030a');R(x+1,y-13,46,26,'#1c1430');R(x+1,y-13,46,1,'#6a58a0');for(let j=0;j<8;j++)for(let i=0;i<4;i++){const w=5+(i*3+j*5)%5;R(x+3+i*11,y-11+j*3,w,1,(i+j*4+Math.floor(now/500))%19===0?'#ffffff':'#8a7ac0')}},
  mondkerze(R,x,y,e){const u=Math.floor(now/170+e.x)%2;hsSchein(x+8,y+3,12,'#a060ff',.12);for(const[a,h]of[[3,6],[7,10],[11,5]]){R(x+a-1,y+14-h,4,h+1,'#05030a');R(x+a,y+15-h,2,h-1,'#d8d0e8');R(x+a,y+12-h-u,2,2+u,'#b478ff');R(x+a,y+13-h,1,1,'#ffffff')}},
  kristall(R,x,y,e){hsSchein(x+8,y+4,14,'#8a5af0',.1+.05*Math.sin(now/600+e.x));for(const[a,h,w]of[[1,11,5],[6,18,6],[11,9,4]]){g.fillStyle='#05030a';g.beginPath();g.moveTo(x+a-1,y+16);g.lineTo(x+a-1,y+16-h*.7);g.lineTo(x+a+w/2,y+14-h);g.lineTo(x+a+w+1,y+16-h*.7);g.lineTo(x+a+w+1,y+16);g.fill();g.fillStyle='#6a48c0';g.beginPath();g.moveTo(x+a,y+15);g.lineTo(x+a,y+16-h*.68);g.lineTo(x+a+w/2,y+15.5-h);g.lineTo(x+a+w,y+16-h*.68);g.lineTo(x+a+w,y+15);g.fill();R(x+a,Math.round(y+17-h*.68),2,Math.round(h*.6),'#b89aff')}},
  nachtlager(R,x,y){R(x,y+3,32,12,'#05030a');R(x+1,y+4,30,10,'#3a2a58');R(x+1,y+4,30,2,'#5a4488');R(x+2,y+5,7,7,'#c8c0d8');R(x+10,y+9,20,1,'#241840')},
  // Sonnenfeuer: Altarlicht in der Burg und ewige Lampe im Archiv. e.aus = gelöscht
  sonnenlicht(R,x,y,e){R(x+2,y+13,12,3,'#1a1020');R(x+3,y+13,10,2,'#c8901c');R(x+6,y+3,4,11,'#1a1020');R(x+7,y+3,2,10,'#e8b838');R(x+1,y-3,14,7,'#1a1020');R(x+2,y-2,12,5,'#e8b838');R(x+2,y-2,12,1,'#fff0a0');
    if(e.aus){R(x+4,y-4,8,2,'#2a2030');for(let i=0;i<2;i++){const k=(now/2200+i/2)%1;g.globalAlpha=.4*(1-k);R(Math.round(x+7+Math.sin(k*6)*2),Math.round(y-6-k*12),2,2,'#a8a0b0')}g.globalAlpha=1}
    else{const u=Math.floor(now/110)%3;hsSchein(x+8,y-7,17,'#ffc040',.16+.05*Math.sin(now/200));R(x+4,y-9-u,8,7+u,'#ff9a30');R(x+5,y-8,6,6,'#ffd060');R(x+7,y-6,2,4,'#fffbe0')}},
  glasgitter(R,x,y){for(let i=0;i<4;i++){R(x+i*4,y-6,3,22,'#05030a');R(x+i*4+1,y-5,1,20,'#8a68d8')}R(x,y-2,16,2,'#4a3478');R(x,y+8,16,2,'#4a3478');R(x+6,y+2,4,5,'#d02040')}
});
function hsStein(R,x,y,an){R(x,y,9,10,'#1a1020');R(x+1,y+1,7,8,'#8a9088');R(x+1,y+1,2,8,'#b8beb4');R(x+6,y+2,2,7,'#626860');const c=an?(Math.floor(now/300)%2?'#8affc8':'#d0ffe8'):'#4a8a70';R(x+3,y+3,3,1,c);R(x+3,y+3,1,4,c);R(x+5,y+4,1,3,c);R(x+4,y+6,2,1,c)}

/* ---------- Licht, Karte ---------- */
const HS_ORTE=new Set(['wurzelgrund','glashalle']);
// Dämmerlicht unter der Erde; Lichtkreise um Feuer, Pilze, Kerzen und Kristalle
const HS_LICHT={leuchtpilz:[30,.8],kochkessel:[38,.9],erstewurzel:[70,.75,32,-14],steinkreis:[44,.7,16,0],wurzelhaus:[42,.7,24,0],mondkerze:[34,.85],kristall:[32,.75],mondfenster:[92,.85,48,16],glasaltar:[44,.8,16,0],glastreppe:[34,.7,16,0],wurzeltor:[34,.7]};
{const alt=drawNight;drawNight=function(ox,oy){
  if(!S||!HS_ORTE.has(S.map))return alt(ox,oy);
  const glas=S.map==='glashalle';
  nc.globalCompositeOperation='source-over';nc.clearRect(0,0,W,H);nc.fillStyle=glas?'rgba(6,2,22,.55)':'rgba(8,16,14,.46)';nc.fillRect(0,0,W,H);nc.globalCompositeOperation='destination-out';
  const loch=(x,y,r,k)=>{if(x<-r||x>W+r||y<-r||y>H+r)return;const G=nc.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(0,0,0,${k})`);G.addColorStop(.6,`rgba(0,0,0,${k*.6})`);G.addColorStop(1,'rgba(0,0,0,0)');nc.fillStyle=G;nc.beginPath();nc.arc(x,y,r,0,7);nc.fill()};
  loch(P.px-ox+8,P.py-oy+6,54,.8);
  for(const e of ents()){const l=e.fire?[62,.95]:HS_LICHT[e.prop];if(l)loch(e.x*T-ox+(l[2]||8),e.y*T-oy+(l[3]??8),l[0],l[1])}
  g.drawImage(NC,0,0);
  // schwebende Funken: grüne Sporen im Wurzelgrund, violetter Glasstaub in der Halle
  for(let i=0;i<16;i++){const k=(now/9000+i*.137)%1,x=(i*61+Math.sin(now/1500+i)*9+i*i*7)%W,y=H-k*H;g.globalAlpha=.55*Math.sin(k*Math.PI);g.fillStyle=glas?(i%3?'#a884ff':'#ffffff'):(i%3?'#8affc0':'#e8ffd0');g.fillRect(Math.round(x),Math.round(y),1,1)}g.globalAlpha=1;
}}
WM.wurzelgrund=[232,28];WM.glashalle=[150,240];
WMN.wurzelgrund='Wurzelgrund';WMN.glashalle='Glashalle';
TRAVEL.push(['wurzelgrund',12,15],['glashalle',9,15]);
SVC_ID.hswurzel='a';SVC_ID.hsglas='h';

/* ---------- Bewohner ---------- */
Object.assign(LK,{
 hainwacht:{hair:'#6a3a1a',hs:'long',fem:1,skin:'#d8a47c',a:{t:'leder',c:'#4a6a3a',trim:'#8a6a3a'},h:{t:'kapuze',c:'#3a5a2a'},cape:'#2e4a24',w:{t:'speer',c:'#c8b890'},legs:'#4a3a2a'},
 hainwart:{hair:'#2e2018',hs:'short',beard:'#2e2018',skin:'#b98660',a:{t:'leder',c:'#5a5a34',trim:'#8a6a3a'},cape:'#3a5a2a',w:{t:'speer',c:'#c8b890'},legs:'#3a3226'},
 hainheilerin:{hair:'#a85a2a',hs:'long',fem:1,skin:'#f0c8a0',a:{t:'robe',c:'#7a9a6a',trim:'#f0e8d0',sash:'#c8a060'},w:{t:'korb'}},
 steinhauer:{hair:'#c0b8a8',hs:'short',beard:'#c0b8a8',skin:'#c89468',a:{t:'leder',c:'#6a5a4a'},legs:'#4a4038',w:{t:'hammer',c:'#8a8a94'}},
 witwe:{hair:'#4a4048',hs:'long',fem:1,skin:'#dcc0b0',a:{t:'robe',c:'#1c1828',trim:'#6a5a90'},h:{t:'kapuze',c:'#141020'}},
 rachejunge:{hair:'#7a3a1a',hs:'short',skin:'#ecc4a0',a:{t:'tunic',c:'#2a1c3c'},cape:'#5a1a2c',legs:'#1c1828',kid:1},
 glashaendler:{hair:'#1c1c24',hs:'short',beard:'#1c1c24',skin:'#caa080',a:{t:'robe',c:'#3a2458',trim:'#c0a0ff'},h:{t:'hut',c:'#241840'}},
 mondwache:{hair:'#d8d8e8',hs:'short',skin:'#d8c0b0',a:{t:'platte',c:'#3a3654',tab:'#1a1028',trim:'#a890e8',mond:'#c8b8ff'},h:{t:'helm',c:'#2e2a48'},cape:'#2a1440',w:{t:'speer',c:'#c8b8ff'},legs:'#1c1828'}
});
Object.assign(PORT,{'Wächterin Runa':'hainwacht','Wächter Odo':'hainwart','Heilerin Iris':'hainheilerin','Steinhauer Ruprecht':'steinhauer','Witwe Adela':'witwe','Junge Till':'rachejunge','Glashändler':'glashaendler','Mondwache':'mondwache','Bäuerin':'baeuerin','Alter Mann':'alter','Mädchen':'kind','Gefangener Siedler':'siedler','Gefangene Siedlerin':'siedlerin'});

/* Kurze Szenen: Reihen aus [Figur, deutsch, englisch, Bedingung]. '' erzählt, 'K' ist Kael. */
const SZ={};
function szNeu(o){for(const k in o){SZ[k]=o[k];for(const r of o[k])I18N_D[r[1]]=r[2]}}
async function sz(k){for(const[w,t,,wenn]of SZ[k]){if(wenn&&!wenn())continue;await(w===''?Nar(t):w==='K'?K(t):say(w,t))}}
// Beim ersten Mal die erste Szene, danach reihum die weiteren
async function szReihe(id,ks){const c=S.hs=S.hs||{},n=c[id]||0;await sz(ks[Math.min(n,ks.length-1)]);if(n<ks.length-1){c[id]=n+1;save()}}
const hsSieht=()=>!S.seal,hsBlind=()=>!!S.seal;

szNeu({
 // --- Wurzelgrund, solange Kael das Siegel trägt: Flüchtlinge sind Schatten ---
 runa:[['Wächterin Runa','Halt. Wurzelgarn zeigen. ...Gut. Es ist noch grün.','Halt. Show me your root yarn. ...Good. It’s still green.',()=>bund()==='kreis'],
  ['Wächterin Runa','Hedda sagt, du darfst herein. Hedda sagt nicht, dass ich dich mögen muss.','Hedda says you may come in. Hedda didn’t say I had to like you.',()=>bund()!=='kreis'],
  ['Wächterin Runa','Ich stehe zwischen dir und den Leuten da hinten. Nur damit du es weißt.','I’m standing between you and the people back there. Just so you know.',hsBlind]],
 runa2:[['Wächterin Runa','Mein Bruder war in Weidenau, als du kamst. Er lebt. Frag mich nicht, wie viele Finger er noch hat.','My brother was in Weidenau when you came. He’s alive. Don’t ask me how many fingers he has left.'],
  ['K','Ich habe dort keinen Menschen gesehen, Runa.','I didn’t see a single person there, Runa.'],
  ['Wächterin Runa','Ja. Genau das ist es ja.','No. That’s exactly it.']],
 runa3:[['Wächterin Runa','Der Eingang ist sicher. Sorg du dafür, dass er es bleibt.','The entrance is safe. You make sure it stays that way.']],
 runaFrei:[['Wächterin Runa','Deine Augen sind anders. Du siehst mich an und nicht durch mich hindurch.','Your eyes are different. You’re looking at me now, not through me.'],
  ['Wächterin Runa','Ich mag dich immer noch nicht. Aber ich habe aufgehört, die Hand am Speer zu lassen.','I still don’t like you. But I’ve stopped keeping my hand on the spear.']],
 odo:[['Wächter Odo','Wir haben zwölf Speere und elf Leute, die wissen, welches Ende vorne ist.','We’ve got twelve spears and eleven people who know which end goes in front.'],
  ['Wächter Odo','Der Orden hat dreitausend. Darum wohnen wir unter einem Baum.','The Order has three thousand. That’s why we live under a tree.'],
  ['Wächter Odo','Ein Siegel tragen davon nur die Ritter. Dreihundert vielleicht. Den anderen sagt man, was sie zu sehen haben.','Only the knights among them wear a seal. Three hundred, maybe. The rest are told what they’re supposed to see.']],
 odo2:[['Wächter Odo','Früher haben die Steine in jeder Kirche gelegen. Dann kam Aurelian und hat Gold darüber gegossen.','The stones used to lie in every church. Then Aurelian came along and poured gold over them.']],
 odo3:[['Wächter Odo','Seit die Steine wieder hier sind, schlafen die Leute durch. Sogar ich. Und ich habe Nachtwache.','Since the stones came home, people sleep through the night. Even me. And I’m on night watch.']],
 iris:[['Heilerin Iris','Verbrennungen, Hunger, schlechte Träume. In dieser Reihenfolge. Wen soll ich dir zuerst zeigen?','Burns, hunger, bad dreams. In that order. Whom should I show you first?'],
  ['K','Ich sehe hier nur Schatten auf den Lagern.','All I see are shadows on those beds.',hsBlind],
  ['Heilerin Iris','Dann hör zu. Schatten husten nicht.','Then listen. Shadows don’t cough.',hsBlind]],
 iris2:[['Heilerin Iris','Setz dich. Ihr kommt alle hierher und tut, als hättet ihr nichts. Zeig den Arm.','Sit down. You all come in here pretending nothing’s wrong. Show me that arm.']],
 veit:[['Steinhauer Ruprecht','Ich habe die ersten Siegel noch gekannt. Grauer Stein, faustgroß, kein Gold daran.','I knew the first seals. Gray stone, the size of a fist, no gold on them.'],
  ['Steinhauer Ruprecht','Man legte die Hand darauf und sah seine Toten. Nicht, um sie zu fürchten. Um ihnen gute Nacht zu sagen.','You laid your hand on one and saw your dead. Not to fear them. To wish them good night.'],
  ['K','Und der Orden hat daraus das hier gemacht.','And the Order turned them into this.'],
  ['Steinhauer Ruprecht','Der Orden hat sie umgedreht. Jetzt siehst du die Lebenden und hältst sie für tot.','The Order turned them around. Now you look at the living and take them for dead.']],
 veit2:[['Steinhauer Ruprecht','Drei Steine fehlen dem Kreis. Drei Löcher im Boden. Ich fege sie jeden Morgen aus, falls einer zurückkommt.','The circle is missing three stones. Three holes in the ground. I sweep them out every morning, in case one comes back.',()=>!(S.flags.hk>=2)],
  ['Steinhauer Ruprecht','Hörst du? Sie summen wieder. Den Ton hat mein Vater gepfiffen, wenn er den Meißel ansetzte.','Hear that? They’re humming again. My father used to whistle that note when he set his chisel.',()=>S.flags.hk>=2]],
 // Flüchtlinge
 fl1:[['Schatten','...ist das {der Ritter|die Ritterin}? Der mit dem Feuer?','...is that the knight? The one with the fire?'],
  ['','Der Schatten drückt sich an die Wand. In seinen Armen hält er etwas Kleines, das leise wimmert.','The shadow presses itself against the wall. In its arms it holds something small that whimpers softly.'],
  ['K','Ich tue dir nichts.','I won’t hurt you.'],
  ['Schatten','Das haben sie in Weidenau auch gerufen.','That’s what they shouted in Weidenau, too.']],
 fl1b:[['Bäuerin','Du siehst mich jetzt, oder? Ich merke das. Du schaust mir ins Gesicht.','You can see me now, can’t you? I can tell. You’re looking at my face.'],
  ['Bäuerin','Das ist Lene. Sie ist in einem Graben zur Welt gekommen, in der Nacht, als du kamst.','This is Lene. She was born in a ditch, the night you came.'],
  ['K','Es tut mir leid. Das ist ein kleiner Satz.','I’m sorry. That’s such a small thing to say.'],
  ['Bäuerin','Ja. Aber halt sie mal. Mir schlafen die Arme ein.','It is. But hold her a moment. My arms are going numb.']],
 fl2:[['Schatten','Sag dem Ding, es soll nicht so nah an mein Beet treten.','Tell that thing not to stand so close to my vegetable patch.'],
  ['K','Es redet von Rüben. Ein Schatten, der von Rüben redet.','It’s talking about turnips. A shadow, talking about turnips.',hsBlind],
  ['Schatten','Von Steckrüben! Rüben! Was glaubt der denn, was wir hier essen?','Swedes, not turnips! What does he think we eat down here?',()=>!S.fem],
  ['Schatten','Von Steckrüben! Rüben! Was glaubt die denn, was wir hier essen?','Swedes, not turnips! What does she think we eat down here?',()=>!!S.fem]],
 fl2b:[['Alter Mann','Steckrüben. Ich habe es dir schon einmal erklärt, da warst du noch blind.','Swedes. I explained it to you once already, when you were still blind.'],
  ['Alter Mann','Mein Hof liegt oben in Weidenau. Jetzt pflügt ihn ein Mann namens Bertram. Er pflügt krumm.','My farm’s up in Weidenau. A man named Bertram plows it now. He plows crooked.']],
 fl3:[['Schattenkind','Fang mich, Schattenritter!','Catch me, shadow knight!'],
  ['','Ein kleiner Schatten rennt dreimal um Kael herum und lacht. Es klingt genau wie ein Kind.','A small shadow runs three circles around Kael, laughing. It sounds exactly like a child.'],
  ['K','...','...']],
 fl3b:[['Mädchen','Du hast Sommersprossen! Das wusste ich gar nicht. Vorher war da immer nur das Leuchten.','You’ve got freckles! I never knew. Before, there was only the glow.'],
  ['K','Und du hast eine Zahnlücke.','And you’ve got a gap in your teeth.'],
  ['Mädchen','Die ist neu.','It’s new.']],
 // --- Halle unter Kessel ---
 wache1:[['Mondwache','Die Halle öffnet sich nur für Geladene. Sprich mit der Predigerin. Oben am Fenster.','The hall opens only to those who are invited. Speak with the preacher. Up by the window.',()=>bund()!=='daemmerung'],
  ['Mondwache','{Mondritter|Mondritterin}. Die Nacht ist lang. Zum Glück.','Moon Knight. The night is long. Fortunately.',()=>bund()==='daemmerung']],
 wache1b:[['Mondwache','Früher war ich Türsteher in Aurenhall. Hier frieren mir wenigstens nicht die Füße.','I used to guard doors in Aurenhall. At least my feet don’t freeze down here.']],
 adela:[['Witwe Adela','Nummer hundertvierundvierzig. Korbmacher Wieland. Er hat beim Arbeiten gesungen, immer falsch.','Number one hundred and forty-four. Wieland the basket maker. He sang while he worked, always off key.'],
  ['Witwe Adela','Zweihundertzwölf Namen, {Ritter|Ritterin}. Ich schreibe sie jeden Monat neu, damit das Glas sie nicht vergisst.','Two hundred and twelve names, knight. I write them anew every month, so the glass won’t forget them.'],
  ['K','Wen haben Sie in Kessel verloren?','Whom did you lose in Kessel?'],
  ['Witwe Adela','Nummer eins bis sechs.','Numbers one through six.']],
 adela2:[['Witwe Adela','Imperia will, dass die Sonne dafür bezahlt. Ich will nur, dass jemand die Namen liest.','Imperia wants the sun to pay for it. I just want somebody to read the names.']],
 adela3:[['Witwe Adela','Jetzt ist es überall dunkel. Ich dachte, es würde sich leichter anfühlen.','It’s dark everywhere now. I thought it would feel lighter than this.']],
 adela4:[['Witwe Adela','Unter Nummer zweihundertzwölf ist das Glas glatt gescheuert. Das macht Imperia selbst, jedes Jahr. Fragt sie nicht, wer da stehen sollte. Ich habe es einmal getan.','Below number two hundred and twelve, the glass has been rubbed smooth. Imperia does that herself, every year. Don’t ask her whose name belongs there. I did, once.']],
 till:[['Junge Till','Ich bin der Jüngste, der je das schwarze Glas berührt hat. Es hat nicht mal wehgetan. Fast nicht.','I’m the youngest ever to touch the black glass. It didn’t even hurt. Hardly.'],
  ['Junge Till','Wenn ich groß bin, zünde ich Aurenhall an. Alle Häuser. Auch die mit den Kindern drin.','When I grow up, I’ll burn Aurenhall down. Every house. Even the ones with children in them.'],
  ['K','Till. So hat es bei uns auch angefangen.','Till. That’s how it started for us, too.',()=>riss()>=8],
  ['K','Das ist Gerechtigkeit für dich?','Is that justice to you?',()=>riss()<8],
  ['Junge Till','Na und? Euch hat auch keiner aufgehalten.','So what? Nobody stopped you, either.']],
 till2:[['Junge Till','Nyra sagt, ich soll lesen lernen statt hassen. Sie ist langweilig geworden.','Nyra says I should learn to read instead of learning to hate. She’s gotten boring.']],
 till3:[['Junge Till','Es ist jetzt immer Nacht. Aber... wann stehen wir dann auf?','It’s always night now. But... when do we get up?']],
 haendler:[['Glashändler','Lampenöl, Tränke, ehrliche Ware. Bezahlt wird in Gold. Auch hier unten, ja.','Lamp oil, potions, honest goods. Payment in gold. Yes, even down here.']],
 kult1:[['Dämmerkultist','Tagsüber bin ich Bäcker in Aurenhall. Nachts bete ich. Schlafen tue ich sonntags.','By day I’m a baker in Aurenhall. By night I pray. I sleep on Sundays.']],
 kult2:[['Dämmerkultist','Hinter dem Gitter dort lagern wir Öl. Nur Öl. Warum fragst du?','We store oil behind that grate. Just oil. Why do you ask?']],
 kult3:[['Dämmerkultist','Mein Ofen geht nicht mehr richtig an, seit es dunkel ist. Der Teig auch nicht. Komisch, oder?','My oven won’t light properly since it got dark. The dough won’t rise, either. Funny, isn’t it?']],
 kammer0:[['','Ein Gitter aus schwarzem Glas. Dahinter atmet jemand.','A grate of black glass. Behind it, someone is breathing.'],
  ['Dämmerkultist','Weitergehen, bitte. Das sind nur die Vorräte.','Move along, please. Those are just the supplies.']],
 kammer:[['','Der Splitter des schwarzen Glases in Kaels Rüstung wird warm. Das Gitter gleitet zur Seite.','The shard of black glass in Kael’s armor grows warm. The grate slides aside.'],
  ['','Dahinter sitzen Menschen auf dem nackten Boden. Kael sieht sie ganz deutlich. Es sind Siedler des Ordens.','Behind it, people are sitting on the bare floor. Kael sees them quite clearly. They are settlers of the Order.']],
 siedler:[['Gefangene Siedlerin','Ihr tragt das Siegel! Dem Licht sei Dank, holt uns hier raus!','You wear the seal! Thank the Light, get us out of here!',hsBlind],
  ['Gefangene Siedlerin','Seid Ihr einer von denen? Oder seid Ihr hier, um uns zu holen?','Are you one of them? Or have you come to get us out?',hsSieht],
  ['Gefangener Siedler','Wir wollten nur Land. Man hat uns gesagt, es gehört niemandem. Und dann kamen nachts die Kutten.','All we wanted was land. They told us it belonged to nobody. And then the robes came in the night.'],
  ['K','Wozu halten sie euch fest?','What are they holding you for?'],
  ['Gefangener Siedler','Die Predigerin sagt, die Nacht hat Hunger.','The preacher says the night is hungry.']],
 siedlerFrei:[['','Kael lässt das Gitter offen und zeigt ihnen die Treppe. Sie laufen, ohne sich umzudrehen.','Kael leaves the grate open and shows them the stairs. They run without looking back.'],
  ['Gefangene Siedlerin','Wir gehen nicht nach Weidenau. Nirgendwohin, wo schon ein Bett gemacht war.','We’re not going to Weidenau. We’re not going anywhere the beds were already made.']],
 siedlerBleib:[['','Kael zieht das Gitter wieder zu. Niemand ruft {ihm|ihr} nach. Das ist das Schlimmste daran.','Kael pulls the grate shut again. Nobody calls after {him|her}. That is the worst part.']]
});
Object.assign(I18N_D,{'Wurzelgrund':'Rootdeep','Halle unter Kessel':'Hall Beneath Kessel','Glashalle':'Glass Hall',
 'Wächterin Runa':'Warden Runa','Wächter Odo':'Warden Odo','Heilerin Iris':'Healer Iris','Steinhauer Ruprecht':'Rupert the Stonecutter','Witwe Adela':'Widow Adela','Junge Till':'Till','Glashändler':'Glass Merchant','Mondwache':'Moon Guard','Alter Mann':'Old Man','Mädchen':'Girl','Bäuerin':'Farmer','Gefangener Siedler':'Captive Settler','Gefangene Siedlerin':'Captive Settler',
 'Alles, was der Orden nicht findet. Nimm dir Zeit.':'Everything the Order can’t find. Take your time.',
 'Die Gruppe ist geheilt.':'The party has been healed.',
 'Kael steht vor den Gefangenen.':'Kael stands before the captives.','Sie freilassen':'Set them free','Das Gitter schließen':'Close the grate',
 'Das sind Siedler. Bauern mit Blasen an den Händen. Auf beiden Seiten sitzen dieselben Leute hinter Gittern.':'They’re settlers. Farmers with blisters on their hands. It’s the same people behind bars on both sides.'});

// Requisiten: [Bild, x, y, Breite, Höhe (gesperrte Felder), deutsch, englisch]
const HS_DEKO={wurzelgrund:[
  ['erstewurzel',10,3,4,1,'Die erste Wurzel. Sie kommt von oben durch die Decke und reicht tiefer, als jemand gegraben hat. Sie ist warm.','The First Root. It comes down through the ceiling and reaches deeper than anyone has ever dug. It is warm.'],
  ['wurzelhaus',2,3,3,1,'Ein Haus aus lebenden Wurzeln. Drinnen klappert Geschirr.','A house of living roots. Dishes clatter inside.'],
  ['wurzelhaus',18,3,3,1,'Ein Haus aus lebenden Wurzeln. An der Tür hängen acht Paar Schuhe, keines passt zum anderen.','A house of living roots. Eight pairs of shoes hang by the door, and no two match.'],
  ['beet',2,7,3,1,'Ein Beet unter Pilzlicht. Steckrüben, Kresse und Mondblumen.','A vegetable patch under mushroom light. Swedes, cress and moonflowers.'],
  ['haengematte',18,12,2,1,'Eine Hängematte aus alten Kornsäcken. „Weidenau“ steht noch darauf.','A hammock made of old grain sacks. You can still read “Weidenau” on them.'],
  ['haengematte',18,14,2,1,'Eine Hängematte. Jemand hat ein Holzpferd hineingelegt.','A hammock. Somebody has tucked a wooden horse into it.'],
  ['kochkessel',16,10,1,1,'Suppe für alle, die hier wohnen. Sie riecht nach Lauch und ein wenig nach Rauch.','Soup for everyone who lives here. It smells of leek, and faintly of smoke.'],
  ...[[6,2],[17,2],[1,10],[7,13],[22,8],[17,6],[21,11],[9,13],[7,5]].map(([x,y])=>['leuchtpilz',x,y,1,1,'Pilze, die im Dunkeln leuchten. Die Kinder haben ihnen Namen gegeben.','Mushrooms that glow in the dark. The children have given them names.'])],
 glashalle:[
  ['namenswand',1,2,3,1,'Zweihundertzwölf Namen, in schwarzes Glas geritzt. Ganz oben ist das Glas vom vielen Berühren matt.','Two hundred and twelve names, scratched into black glass. Near the top, the glass has gone dull from being touched.'],
  ['nachtlager',1,14,2,1,'Eine Strohmatte mit dunkler Decke. Darunter liegt eine Bäckerschürze.','A straw mat with a dark blanket. A baker’s apron is hidden underneath.'],
  ['nachtlager',18,14,2,1,'Eine Strohmatte. An der Wand hat jemand Tage gezählt und dann aufgehört.','A straw mat. Somebody was counting days on the wall, and then stopped.'],
  ...[[8,2],[13,2],[4,5],[1,8],[19,8],[1,12],[19,12]].map(([x,y])=>['mondkerze',x,y,1,1,'Kerzen mit violetter Flamme. Sie werfen Schatten, aber keine Wärme.','Candles with violet flames. They cast shadows, but no warmth.']),
  ...[[6,2],[6,8],[13,12],[6,15],[14,15]].map(([x,y])=>['kristall',x,y,1,1,'Violetter Kristall. Kaels Spiegelbild trägt kein Siegel.','Violet crystal. Kael’s reflection wears no seal.'])]};
for(const m in HS_DEKO)for(const d of HS_DEKO[m])I18N_D[d[5]]=d[6];

function hsEnts(){
  const a=[],f=S.flags,m=S.map,sl=S.seal;
  if(m==='wurzelgrund'){
    const weiter=(f.hk||0)>=2;
    a.push({id:'runa',x:10,y:14,look:'hainwacht',talk:()=>S.seal?szReihe('runa',['runa','runa2','runa3']):sz('runaFrei')},
     {id:'odo',x:15,y:14,look:'hainwart',talk:()=>weiter?sz('odo3'):szReihe('odo',['odo','odo2'])},
     {id:'iris',x:20,y:10,look:'hainheilerin',talk:async()=>{await szReihe('iris',['iris','iris2']);healAll();sfx('heal');toast(gT('Die Gruppe ist geheilt.'))}},
     {id:'veit',x:7,y:10,look:'steinhauer',talk:()=>szReihe('veit',['veit','veit2'])},
     {id:'hswurzel',x:4,y:10,look:'wurzelh',talk:()=>shop('Wurzelhändler','Alles, was der Orden nicht findet. Nimm dir Zeit.',{cats:[2],city:1})},
     {id:'hsfl1',x:21,y:4,look:'baeuerin',shadow:sl,talk:()=>sz(S.seal?'fl1':'fl1b')},
     {id:'hsfl2',x:5,y:7,look:'alter',shadow:sl,talk:()=>sz(S.seal?'fl2':'fl2b')},
     {id:'hsfl3',x:17,y:8,look:'kind',shadow:sl,talk:()=>sz(S.seal?'fl3':'fl3b')},
     {id:'hsfeuer',x:6,y:12,fire:1,talk:campfire},
     {id:'hskreis',x:11,y:8,prop:'steinkreis',b:2,n:weiter?3:0,an:weiter,talk:hsKreisTafel},{id:'hskreis2',x:12,y:8,spot:1,talk:hsKreisTafel});
    if(!hsKreisZu())a.push({id:'hedda',x:11,y:5,look:'hedda',talk:hsHedda})}
  if(m==='glashalle'){
    const dunkel=(f.hd||0)>=2,tot=f.hsIgn;
    a.push({id:'hsmond',x:7,y:1,prop:'mondfenster',voll:dunkel&&!tot},
     {id:'hsaltar',x:9,y:2,prop:'glasaltar',n:dunkel?3:hsFeuerN(),b:2,talk:hsAltarTafel},{id:'hsaltar2',x:10,y:2,spot:1,talk:hsAltarTafel},
     {id:'hswache',x:8,y:14,look:'mondwache',talk:()=>szReihe('wache1',['wache1','wache1b'])},
     {id:'adela',x:3,y:4,look:'witwe',talk:()=>dunkel?sz('adela3'):szReihe('adela',['adela','adela2','adela4'])},
     {id:'till',x:17,y:11,look:'rachejunge',talk:()=>dunkel?sz('till3'):szReihe('till',['till','till2'])},
     {id:'hsglas',x:3,y:11,look:'glashaendler',talk:async()=>{await sz('haendler');await shop('Glashändler','Alles, was der Orden nicht findet. Nimm dir Zeit.',{cats:[2],city:1})}},
     {id:'hskult1',x:4,y:7,look:'kultist',talk:()=>dunkel?sz('kult3'):sz('kult1')},
     {id:'hskult2',x:18,y:8,look:'kultist',talk:()=>sz('kult2')},
     {id:'hsfeuer',x:4,y:15,fire:1,talk:campfire},
     f.hsKammer?null:{id:'hsgitter',x:17,y:6,prop:'glasgitter',talk:hsKammer});
    if(!f.hsSiedlerFrei)a.push({id:'hssied1',x:18,y:3,look:'siedlerin',talk:hsSiedler},{id:'hssied2',x:17,y:2,look:'siedler',talk:hsSiedler},{id:'hssied3',x:19,y:4,look:'kind',talk:hsSiedler});
    if(!tot)a.push({id:'ignacius',x:9,y:4,look:'imperia',talk:hsImperia});
    a.push({id:'nyra',x:12,y:5,look:'nyra',talk:hsNyra})}
  const L=HS_DEKO[m];if(L){const da=new Set(a.filter(Boolean).map(e=>e.x+','+e.y));dekoEnts(L.filter(d=>!da.has(d[1]+','+d[2])),a)}
  return a.filter(Boolean);
}
if(!LK.nyra)LK.nyra=LK.kultistin;
{const alt=ents;ents=function(){if(S&&!S.rb&&HS_ORTE.has(S.map))return hsEnts();const a=alt();return S&&!S.rb&&!S.tt?hsWelt(a):a}}
// Hinter dem Gitter: Siedler des Ordens. Das Siegel zeigt sie als Menschen, denn für sie wurde es gemacht.
async function hsKammer(){
  const f=S.flags;if((f.hd||0)<1)return sz('kammer0');
  await sz('kammer');f.hsKammer=1;await addRiss('kammer');save();
}
async function hsSiedler(){
  const f=S.flags;await sz('siedler');
  if(await ask('Kael steht vor den Gefangenen.',['Sie freilassen','Das Gitter schließen'])===0){f.hsSiedlerFrei=1;await sz('siedlerFrei')}
  else{delete f.hsKammer;placePlayer(17,7);S.dir=0;await sz('siedlerBleib')}
  save();
}
RISS_K.kammer='Das sind Siedler. Bauern mit Blasen an den Händen. Auf beiden Seiten sitzen dieselben Leute hinter Gittern.';
