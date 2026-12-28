// Sunseal · Tiere auf der Karte: Hunde, Katzen, Rehe, Hühner und Ziege leben frei und reagieren auf die Spielfigur (Bilder: js/tierbild.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach tierbild.js, vor start.js).
/* Tiere sind keine Figuren aus ents(): Sie laufen auf den Punkt genau statt von Feld zu Feld und versperren nie einen Weg.
   TI_ORT[karte] = [{art, x, y (Heimatfeld), r Auslauf in Feldern, scheu, name, text, wenn: () => ja/nein}]
   Ist das Heimatfeld belegt, sucht sich das Tier das nächste freie. Nichts davon steht im Spielstand. */
const TI={map:null,l:[],fx:[],t:0,px:0,py:0,still:0,ton:0,zu:new Set(),neu:0};
const tiBewohnt=()=>gbBewohnt(S.map);
const TI_ORT={
  burg:[{art:'wachhund',x:16,y:9,r:5},{art:'katzegrau',x:8,y:12,r:3}],
  stadt:[{art:'katzerot',x:5,y:9,r:3},{art:'katzeschwarz',x:8,y:14,r:3,scheu:1},{art:'katzeweiss',x:19,y:13,r:3},{art:'hundgold',x:16,y:12,r:6}].map(e=>({...e,wenn:()=>!auAktiv()})).concat({art:'kriegswolfjung',x:2,y:7,r:2,zahm:1,wenn:()=>S.chap>=3,text:'Ein junger Kriegswolf. Er kaut auf einem Lederriemen und tut so, als würde er dich nicht bemerken.'}),
  dorf:[{art:'huhnweiss',x:7,y:10,r:2},{art:'huhnbraun',x:9,y:9,r:2},{art:'hahn',x:8,y:10,r:2},{art:'huhnbunt',x:19,y:14,r:2},{art:'huhnweiss',x:20,y:15,r:2},{art:'hundbunt',x:16,y:9,r:6},{art:'katzegrau',x:21,y:9,r:3}].map(e=>({...e,wenn:tiBewohnt})),
  unterstadt:[{art:'katzegrau',x:26,y:14,r:3},{art:'katzerot',x:10,y:16,r:3},{art:'katzeschwarz',x:17,y:8,r:3,scheu:1}].map(e=>({...e,wenn:()=>!/nacht|brand/.test(ulLage())})),
  bucht:[{art:'katzerot',x:14,y:10,r:3},{art:'katzeschwarz',x:3,y:15,r:3,scheu:1},{art:'hundbraun',x:7,y:9,r:6,wenn:tiBewohnt}],
  feld:[{art:'reh',x:8,y:11,r:2},{art:'kitz',x:9,y:12,r:2},{art:'rehbock',x:6,y:13,r:2},{art:'reh',x:10,y:2,r:2},{art:'kitz',x:11,y:3,r:2}],
  wald:[{art:'reh',x:4,y:14,r:1},{art:'kitz',x:6,y:13,r:1},{art:'rehbock',x:22,y:14,r:1}],
  garten:[{art:'reh',x:17,y:12,r:2},{art:'kitz',x:18,y:11,r:2},{art:'rehbock',x:5,y:5,r:2}],
  klamm:[{art:'reh',x:8,y:9,r:2},{art:'reh',x:23,y:9,r:2},{art:'rehbock',x:25,y:10,r:2}],
  kloster:[{art:'ziege',x:15,y:13,r:2,wer:'klziege'},{art:'huhnbraun',x:6,y:7,r:2,name:'Klosterhuhn'},{art:'huhnweiss',x:3,y:7,r:2,name:'Klosterhuhn'},{art:'katzeweiss',x:12,y:10,r:3}]
};
// Früher standen Hühner und Ziege als Figuren auf ihren Feldern; jetzt laufen sie frei
HUHN.length=0;
const TI_BERTHA=SIEDLER.kloster.find(s=>s.id==='klziege');
SIEDLER.kloster=SIEDLER.kloster.filter(s=>s.prop!=='klziege'&&s.prop!=='huhn');
// Das Huhn aus der Kopfgeldjagd bleibt im Bild stehen, sieht aber aus wie die anderen
ORT_BILD.huhn=(R,x,y,e)=>{const z=(now/1000+e.x)%4;g.drawImage(tbBild('huhnbraun',{a:'s',g:'steh',k:z<1.2?TI_PICK[(z*6|0)%TI_PICK.length]:0}).c,x+7-TB_X,y+15-TB_Y)};
const TI_PICK=[1,3,4,3,4,2,0];
const TI_TEMPO={hund:[24,58,112],katze:[17,40,108],reh:[16,44,128],ziege:[15,40,74],huhn:[13,30,72]};
const tiZ=a=>TB_HENNE[a.art]?'huhn':TB_ART[a.art].z;
// Hunde wittern, wenn Kael kein gewöhnlicher Mensch mehr ist. Der Hund von Weidenau traut ihm nicht, solange er dort die „Schatten“ jagt
const tiFurcht=()=>!!(S.flags.halbwolf||S.flags.vampir||bundVon(S)==='daemmerung'||S.map==='dorf'&&!besiedelt('dorf'));

/* ---------- Stimmen ---------- */
function tiStimme(k,laut=1){
  if(muted||!OPT.sfx||laut<.05)return;
  try{if(!audio()||AC.state!=='running')return;const c=AC.currentTime,V0=VOL[OPT.sfx]*laut;
    const ton=(w,fs,d,v,fq,ab=0)=>{const o=AC.createOscillator(),f=AC.createBiquadFilter(),q=AC.createGain();o.type=w;f.type='lowpass';f.frequency.value=fq;o.frequency.setValueAtTime(fs[0],c+ab);fs.slice(1).forEach((x,i)=>o.frequency.linearRampToValueAtTime(x,c+ab+d*(i+1)/(fs.length-1)));
      q.gain.setValueAtTime(.0001,c+ab);q.gain.linearRampToValueAtTime(v*V0,c+ab+Math.min(.03,d*.2));q.gain.exponentialRampToValueAtTime(.0001,c+ab+d);o.connect(f).connect(q).connect(AC.destination);o.start(c+ab);o.stop(c+ab+d+.02)};
    if(k==='wuff'){ton('sawtooth',[300,420,170],.11,.16,1100);ton('sawtooth',[280,390,150],.12,.14,1000,.19)}
    else if(k==='knurr')for(let i=0;i<9;i++)ton('sawtooth',[78,62],.06,.09,420,i*.055);
    else if(k==='miau')ton('triangle',[560,860,820,480],.42,.11,1800);
    else if(k==='schnurr')for(let i=0;i<22;i++)ton('sawtooth',[58,48],.04,.05+(i%11<6?.03:0),300,i*.05);
    else if(k==='gack'){ton('square',[620,480],.06,.035,1500);ton('square',[640,500],.06,.035,1500,.11);ton('square',[700,980,560],.16,.045,1700,.22)}
    else if(k==='maeh'){const f=[];for(let i=0;i<15;i++)f.push(i&1?455:395);ton('sawtooth',f,.5,.075,1300)}
  }catch(e){}}
const tiLaut=a=>Math.max(0,1-Math.hypot(a.x-TI.px,a.y-TI.py)/150);
// Von selbst melden sich Tiere nur ab und zu
function tiRuf(a,k,pause=5000){if(now<TI.ton)return;TI.ton=now+pause;tiStimme(k,tiLaut(a)*.7)}

/* ---------- Bewegung ---------- */
const tiReh=a=>a.z==='reh';
const tiKachel=(x,y)=>{const m=MAPS[S.map],r=m.rows;return x<0||y<0||y>=r.length||x>=r[0].length?null:tileAt(m,x,y)};
function tiFrei(a,x,y){
  for(const d of a.z==='huhn'||a.z==='katze'?[-4,4]:[-6,6]){const tx=Math.floor((x+d)/16),ty=Math.floor((y-2)/16),c=tiKachel(tx,ty);if(c===null)return false;
    if(SOLID.has(c)&&!(c==='T'&&tiReh(a)&&(a.tun==='flucht'||a.tun==='heim')))return false;if(TI.zu.has(tx+','+ty))return false}
  return true}
const tiWald=(x,y)=>{const a=Math.floor(x/16),b=Math.floor((y-2)/16);if(tiKachel(a,b)!=='T')return false;let n=0;for(const[c,d]of RING){const k=tiKachel(a+c,b+d);if(k==='T'||k===null)n++}return n>=4};
// Schritt auf ein Ziel zu; an Hindernissen gleitet das Tier entlang. true = angekommen
function tiGeh(a,zx,zy,v,dt){
  const dx=zx-a.x,dy=zy-a.y,d=Math.hypot(dx,dy);if(d<1.5)return true;
  a.v+=(v-a.v)*Math.min(1,dt/(v>a.v?130:90));const w=Math.min(d,a.v*dt/1000);let nx=a.x+dx/d*w,ny=a.y+dy/d*w;
  if(!tiFrei(a,nx,ny)){const w1=Math.sign(dx)*w,w2=Math.sign(dy)*w;if(Math.abs(dx)>1&&tiFrei(a,a.x+w1,a.y)){nx=a.x+w1;ny=a.y}else if(Math.abs(dy)>1&&tiFrei(a,a.x,a.y+w2)){nx=a.x;ny=a.y+w2}else{a.fest+=dt;a.v*=.8;return false}}
  a.fest=Math.max(0,a.fest-dt*.5);a.x=nx;a.y=ny;return false}
const tiBlick=(a,x,y)=>{if(Math.abs(x-a.x)>3)a.r=x<a.x?1:0};
function tiZiel(a,r=a.r0){for(let i=0;i<14;i++){const x=a.hx+rnd(-r,r)*16,y=a.hy+rnd(-r,r)*11;if(Math.hypot(x-a.x,y-a.y)>8&&tiFrei(a,x,y))return[x,y]}return null}
// Weg von Kael: die Richtung mit dem meisten Platz, Rehe wollen in den Wald
function tiFlucht(a,weit){
  let best=null,bk=-1e9;const w0=Math.atan2(a.y-TI.py,a.x-TI.px);
  for(let i=0;i<16;i++){const w=i*Math.PI/8,ux=Math.cos(w),uy=Math.sin(w);let d=0,wald=0;for(let s=8;s<=weit;s+=8){if(!tiFrei(a,a.x+ux*s,a.y+uy*s))break;d=s;if(tiReh(a)&&tiWald(a.x+ux*s,a.y+uy*s)){wald=1;break}}
    const k=d+Math.cos(w-w0)*weit*.75+(wald?60:0)+rnd(0,8);if(d>10&&k>bk){bk=k;best=[a.x+ux*d,a.y+uy*d]}}
  return best}

/* ---------- Verhalten ---------- */
function tiTu(a,tun,ms,ziel){a.tun=tun;a.bis=now+ms;a.ab=now;a.ziel=ziel||null;a.fest=0}
function tiFlieh(a,weit,ms){const alt=a.tun;a.tun='flucht';const z=tiFlucht(a,weit);if(!z){a.tun=alt;return false}tiTu(a,'flucht',ms,z);return true}
const tiFx=(k,x,y,o={})=>{if(TI.fx.length<40)TI.fx.push({k,x,y,t0:now,s:Math.random(),...o})};
const tiHerz=a=>{for(let i=0;i<3;i++)tiFx('herz',a.x+(i-1)*5,a.y-12,{t0:now+i*170})};
function tiRuhe(a){// Was tut es, wenn niemand stört?
  const n=nightA()>.35,z=Math.random(),zi=()=>tiZiel(a);let k;
  if(a.z==='huhn'){if(n)return tiTu(a,'sitz',4000);if(z<.5)return tiTu(a,'pick',rnd(700,2200));if(z<.85&&(k=zi()))return tiTu(a,'geh',5000,k);return tiTu(a,'steh',rnd(500,1500))}
  if(a.z==='reh'){if(z<.55)return tiTu(a,'gras',rnd(2600,6000));if(z<.72)return tiTu(a,'steh',rnd(900,2200));if(z<.8)return tiTu(a,'lieg',rnd(5000,9000));if(k=zi())return tiTu(a,'geh',7000,k);return tiTu(a,'gras',3000)}
  if(a.z==='ziege'){if(z<.45)return tiTu(a,'gras',rnd(2000,5000));if(z<.62)return tiTu(a,'lieg',rnd(5000,9000));if(k=zi())return tiTu(a,'geh',6000,k);return tiTu(a,'steh',2000)}
  if(a.z==='katze'){if(z<(n?.05:.24))return tiTu(a,'schlaf',rnd(8000,16000));if(z<.45)return tiTu(a,'putz',rnd(2500,5000));if(z<.62)return tiTu(a,'sitz',rnd(2500,6000));if(z<.72)return tiTu(a,'lieg',rnd(4000,8000));if(k=zi())return tiTu(a,'geh',8000,k);return tiTu(a,'sitz',2000)}
  if(a.zahm&&z>.45&&z<.8)return tiTu(a,'kau',rnd(4000,8000));
  if(z<(n?.55:.25))return tiTu(a,'schlaf',rnd(7000,13000));if(z<.45)return tiTu(a,'lieg',rnd(4000,8000));if(z<.6)return tiTu(a,'sitz',rnd(2000,5000));if(k=zi())return tiTu(a,'geh',7000,k);return tiTu(a,'steh',1500)}
function tiReagiert(a,pd){
  const lauf=P.moving,still=TI.still;
  if(a.tun==='flucht'||a.tun==='weg'||a.tun==='kommt')return;
  if(a.z==='huhn'){if(pd<(lauf?24:13))tiScheuch(a);return}
  if(a.z==='reh'){
    if(pd<(lauf?68:36)||TI.l.some(b=>b!==a&&tiReh(b)&&b.tun==='flucht'&&now-b.ab>120&&now-b.ab<500&&Math.hypot(b.x-a.x,b.y-a.y)<60)){if(tiFlieh(a,170,2600))tiFx('ruf',a.x,a.y-26);return}
    if(pd<112&&lauf&&a.tun!=='wach')return tiTu(a,'wach',rnd(1600,2600));
    return}
  if(a.tun==='kraul')return;
  if(a.zahm)return;// tut so, als würde er Kael nicht bemerken
  if(a.z==='hund'){
    if(tiFurcht()&&!a.treu){if(pd<52){if(a.tun!=='duck'||now>a.neu){a.neu=now+600;const z=tiFluchtDuck(a);tiTu(a,'duck',1500,z);tiRuf(a,'knurr',7000)}}else if(pd<92&&a.tun!=='duck')tiTu(a,'duck',1400);return}
    if(a.tun!=='freund'&&pd<72&&now>a.pause){tiTu(a,'freund',rnd(15000,24000));a.gruss=0;tiRuf(a,'wuff')}return}
  if(a.z==='katze'){
    if(a.scheu){if(pd<(lauf?38:17)){if(tiFlieh(a,96,1500))return}if(still>3200&&pd<92&&pd>34&&a.tun!=='naeher')tiTu(a,'naeher',5000);return}
    if(a.tun==='schmus'){if(lauf&&pd>40)tiTu(a,'sitz',2500);return}
    if(lauf&&pd<15&&a.tun!=='geh'){const z=tiFlucht(a,26);if(z)tiTu(a,'husch',500,z);return}
    if(still>650&&pd<56&&now>a.pause){tiTu(a,'schmus',rnd(6000,9000));tiRuf(a,'miau')}return}
  if(a.z==='ziege'&&still>1100&&pd<60&&now>a.pause&&a.tun!=='stups')tiTu(a,'stups',5000)}
function tiFluchtDuck(a){const w=a.tun;a.tun='duck';const z=tiFlucht(a,34);a.tun=w;return z}
function tiScheuch(a){
  if(!tiFlieh(a,58,rnd(550,900)))return;for(let i=0;i<3;i++)tiFx('feder',a.x+rnd(-4,4),a.y-6,{c:TB_HENNE[a.art].c[2]});tiRuf(a,'gack',2600);
  for(const b of TI.l)if(b!==a&&b.z==='huhn'&&b.tun!=='flucht'&&Math.hypot(b.x-a.x,b.y-a.y)<22)tiFlieh(b,50,rnd(400,700))}
// Ein Zeitschritt für ein Tier. o = Bild: Gangart, Kopf, Schweif
function tiSchritt(a,dt,wach){
  const pd=Math.hypot(a.x-TI.px,(a.y-TI.py)*1.15),V=TI_TEMPO[a.z],x0=a.x,y0=a.y,o={g:'steh',k:0,w:0,m:0,d:0},heim=Math.hypot(a.x-a.hx,a.y-a.hy);
  if(wach)tiReagiert(a,pd);
  const T0=now-a.ab,wedel=Math.round(2*Math.sin(now/62)),leicht=Math.round(1.4*Math.sin(now/620+a.i*2));o.w=leicht;let hin=null,v=V[0];
  switch(a.tun){
    case'geh':hin=a.ziel;break;
    case'pick':o.k=TI_PICK[(T0/105|0)%TI_PICK.length];break;
    case'gras':{const n=a.z==='reh'?4:4;o.k=Math.min(n,T0/70|0);const r=a.bis-now;if(r<280)o.k=Math.max(0,r/70|0);else if(o.k===n&&(now/260+a.i|0)%3===0)o.k=3;if((now/900+a.i|0)%5===0)o.w=1;break}
    case'wach':o.m=0;tiBlick(a,TI.px,TI.py);o.w=(now/160|0)%4===0?1:0;break;
    case'sitz':case'putz':case'lieg':case'schlaf':o.g=a.tun;if(pd<60&&wach&&a.tun!=='schlaf')tiBlick(a,TI.px,TI.py);break;
    case'flucht':hin=a.ziel;v=V[2];
      if(tiReh(a)){if(tiWald(a.x,a.y)){a.al-=dt/260;if(a.al<=0){a.al=0;tiTu(a,'weg',rnd(12000,22000));return}}else if(!hin||Math.hypot(hin[0]-a.x,hin[1]-a.y)<6||a.fest>200){const z=pd<120&&tiFlucht(a,150);if(z)a.ziel=hin=z}}
      else if(a.z==='huhn'&&(now/50|0)%9===0&&Math.random()<.2)tiFx('feder',a.x,a.y-5,{c:TB_HENNE[a.art].c[2]});break;
    case'husch':hin=a.ziel;v=V[2]*.8;break;
    case'heim':hin=[a.hx,a.hy];v=V[1];if(heim<8)a.bis=0;break;
    case'weg':if(now>a.bis){if(Math.hypot(a.hx-TI.px,a.hy-TI.py)<130)a.bis=now+2500;else{a.x=a.hx;a.y=a.hy;a.v=0;tiTu(a,'kommt',700)}}return;
    case'kommt':a.al=Math.min(1,a.al+dt/600);if(a.al>=1)tiTu(a,'wach',900);break;
    case'freund':{o.w=wedel;if(!wach){tiBlick(a,TI.px,TI.py);break}if(heim>a.r0*16+40&&pd>30||pd>190){a.pause=now+9000;tiTu(a,'heim',9000);break}
      const w=Math.atan2(a.y-TI.py,a.x-TI.px),s=Math.cos(w)<0?-1:1;
      if(pd>27||pd<12){hin=[TI.px+s*18,TI.py+Math.max(-7,Math.min(7,a.y-TI.py))];if(!tiFrei(a,...hin))hin=[TI.px-s*18,TI.py];if(!tiFrei(a,...hin))hin=pd>27?[TI.px,TI.py]:null;v=pd>58?V[2]:pd>36?84:pd<12?46:44}
      else{tiBlick(a,TI.px,TI.py);if(!a.gruss){a.gruss=now;tiFx('herz',a.x,a.y-16)}if(TI.still>1300)o.g='sitz';if((now/1700+a.i|0)%2)o.m=2}
      if(now>a.bis)a.pause=now+14000;break}
    case'duck':o.d=1;hin=a.ziel;v=40;tiBlick(a,TI.px,TI.py);if(pd>110)a.bis=0;break;
    case'schmus':{// streicht um die Beine und setzt sich dann daneben
      o.w=1+Math.round(Math.sin(now/300));if(T0>1200||pd<20){a.kreis=(a.kreis||0)+dt/1000*1.9;if(now<a.bis-2600){hin=[TI.px+Math.cos(a.kreis)*13,TI.py+Math.sin(a.kreis)*6+1];v=30;if(!a.gruss&&pd<20){a.gruss=1;tiFx('herz',a.x,a.y-12);tiStimme('schnurr',.5)}}else{o.g='sitz';o.m=(now/900|0)%3?0:1;tiBlick(a,TI.px,TI.py)}}else{hin=[TI.px,TI.py+3];v=V[1]}
      if(now>a.bis){a.pause=now+16000;a.gruss=0}break}
    case'naeher':if(pd>36){hin=[TI.px,TI.py];v=14}else{tiTu(a,'sitz',6000)}break;
    case'stups':{tiBlick(a,TI.px,TI.py);const s=a.x<TI.px?-1:1;if(!a.stoss){hin=[TI.px+s*19,TI.py+1];v=V[1];if(tiGehNah(a,hin)){a.stoss=now;a.bis=now+1100}}
      if(a.stoss){hin=null;const q=(now-a.stoss)/1000;o.k=q<.25?1:q<.6?2:0;a.vor=q>.25&&q<.55?-s*4:0;if(q>.3&&!a.maeh){a.maeh=1;tiStimme('maeh',.7);tiFx('ruf',a.x,a.y-20)}}
      break}
    case'kau':o.g='lieg';o.m=(now/170|0)%3?2:0;o.w=(now/300|0)%3?0:1;break;
    case'kraul':tiBlick(a,TI.px,TI.py);o.g=a.z==='ziege'?'steh':'sitz';o.w=a.z==='hund'?wedel:1;o.m=a.z==='hund'?2:1;break}
  if(a.tun!=='stups'){a.stoss=0;a.maeh=0;a.vor=0}else if(now>a.bis)a.pause=now+18000;
  if(a.z==='ziege'&&!hin&&a.tun!=='gras'&&a.tun!=='kraul'&&(now/2600+a.i|0)%2)o.m=(now/190|0)%2?2:0;// sie kaut
  let an=false;if(hin)an=tiGeh(a,hin[0],hin[1],v,dt);else a.v*=Math.max(0,1-dt/90);
  // Bild aus dem, was wirklich geschah
  const mx=a.x-x0,my=a.y-y0,weg=Math.hypot(mx,my);a.mx=a.mx*.75+mx*.25;a.my=a.my*.75+my*.25;
  if(weg>.02){const v1=weg/dt*1000;a.vv+=(v1-a.vv)*.25;a.seit=now;
    const h=a.z==='huhn',g1=h?a.tun==='flucht'?'lauf':'geh':a.vv>V[1]*1.32?'lauf':a.vv>V[1]*.72?'trab':'geh';a.g=g1;
    a.p=(a.p+weg/(h?(g1==='lauf'?13:7):tbWeite(TB_ART[a.art],g1)))%1;
    if(!h){const q=a.a==='s'?.62:1.25;a.a=Math.abs(a.mx)>Math.abs(a.my)*q?'s':a.my>0?'v':'h'}
    if(Math.abs(a.mx)>.05)a.r=a.mx<0?1:0}
  const zieht=now-a.seit<70;if(zieht){o.g=a.g;if(a.z==='katze'&&a.tun!=='flucht')o.w=1+Math.round(Math.sin(now/240));if(a.tun!=='freund'&&a.z==='hund')o.w=leicht}else a.vv*=.8;
  o.a=zieht?a.a:'s';if(!zieht&&a.a!=='s'&&now-a.seit<350)o.a=o.g==='steh'?a.a:'s';
  o.p=zieht?Math.floor(a.p*TB_N)%TB_N:o.g==='schlaf'?(now/1100+a.i|0)%2*8:o.g==='putz'?(now/230|0)%2*8:0;
  if(o.g!=='schlaf'&&!o.m&&(now+a.i*770)%3700<120)o.m=1;o.f=o.a==='s'?a.r:0;a.o=o;
  // Rehe springen in Bögen, Hühner flattern
  a.h=o.g==='lauf'?tiReh(a)?Math.max(0,Math.sin((a.p+.55)*Math.PI*2))*5:a.z==='huhn'?Math.abs(Math.sin(now/90))*4:Math.max(0,Math.sin((a.p+.55)*Math.PI*2))*1.5:0;
  if(now>a.bis||hin&&(an&&a.tun!=='freund'&&a.tun!=='schmus'&&a.tun!=='duck'&&a.tun!=='stups')||a.fest>900){
    if(a.fest>900&&/freund|schmus|stups|naeher/.test(a.tun))a.pause=now+8000;// kein Weg zu Kael: später noch einmal versuchen
    if(a.tun==='flucht'&&tiReh(a)&&tiKachel(Math.floor(a.x/16),Math.floor((a.y-2)/16))==='T'){a.bis=now+900;a.ziel=tiFlucht(a,120)||[a.hx,a.hy];a.fest=0;if((a.tief=(a.tief||0)+1)>3){a.al=0;a.tief=0;tiTu(a,'weg',rnd(9000,14000))}}
    else if(a.fest>900&&heim>a.r0*16+48&&Math.hypot(a.hx-TI.px,a.hy-TI.py)>150&&pd>150){a.x=a.hx;a.y=a.hy;tiRuhe(a)}
    else if(heim>a.r0*16+30&&a.tun!=='heim')tiTu(a,'heim',7000);
    else if(a.tun==='flucht'&&a.z==='katze')tiTu(a,'sitz',4000);
    else tiRuhe(a)}}
const tiGehNah=(a,z)=>Math.hypot(z[0]-a.x,z[1]-a.y)<5||a.fest>500;

/* ---------- Karte betreten, zeichnen ---------- */
function tiNeu(){
  TI.map=S.map;TI.l=[];TI.fx=[];TI.still=0;let i=0;
  for(const e of TI_ORT[S.map]||[]){i++;if(e.wenn&&!e.wenn())continue;
    const a={...e,z:TB_HENNE[e.art]?'huhn':TB_ART[e.art].z,i,r0:e.r,r:i&1,v:0,vv:0,p:0,al:1,h:0,a:'s',g:'geh',mx:0,my:0,seit:-1e9,pause:0,neu:0,fest:0,tun:'steh',bis:0,ab:now,o:{a:'s',g:'steh'}};
    let ok=0;for(let r=0;r<4&&!ok;r++)for(let y=-r;y<=r&&!ok;y++)for(let x=-r;x<=r&&!ok;x++){if(Math.max(Math.abs(x),Math.abs(y))!==r)continue;const X=(e.x+x)*16+8,Y=(e.y+y)*16+11;if(tiFrei(a,X,Y)){a.x=a.hx=X;a.y=a.hy=Y;ok=1}}
    if(ok){tiRuhe(a);a.bis=now+rnd(200,3500);TI.l.push(a)}}}
const tiDa=()=>!!S&&mode==='walk'&&!S.tt&&!S.rb&&!!TI_ORT[S.map];
// Wird in jedem Bild aus drawWalk() gefragt; list = alle Figuren und Dinge, die gerade auf der Karte stehen
function tiereListe(list){
  if(!tiDa()){TI.map=null;return[]}
  const Z=TI.zu;Z.clear();for(const e of list)if(!e.player&&!e.bau&&!e.taube&&!e.flach&&e.x!=null)Z.add(Math.round(e.x)+','+Math.round(e.y));
  const px=P.px+8,py=P.py+14,dt=Math.min(50,Math.max(0,now-TI.t)),lang=now-TI.t>2500;TI.t=now;
  TI.still=P.moving||Math.abs(px-TI.px)+Math.abs(py-TI.py)>.1?0:TI.still+dt;TI.px=px;TI.py=py;
  if(TI.map!==S.map)tiNeu();else if(lang)for(const a of TI.l){a.bis=Math.min(a.bis,now+rnd(0,900));a.ab=now;a.seit=-1e9}
  const wach=!busy&&!stack.length;if(dt)for(const a of TI.l)tiSchritt(a,dt,wach);
  const L=TI.l.filter(a=>a.al>0).map(a=>({id:'ti_'+a.i,x:(a.x-8)/T,y:(a.y-14)/T,py:a.y-15,tier:1,geh:now-a.seit<70?1:0,bild:()=>tiMalen(a)}));
  if(TI.fx.length)L.push({id:'ti_fx',x:S.x,y:S.y,py:1e6,tier:1,bild:tiFunken});
  return L}
function tiMalen(a){
  tiMalenAn(a.art,a.o,a.x+(a.vor||0)-NT.ox,a.y-NT.oy,a.h,a.al);
  if(a.tun==='kau'){const X=Math.round(a.x-NT.ox),Y=Math.round(a.y-NT.oy),s=a.o.f?-1:1,u=(now/170|0)%3?1:0;g.fillStyle='#1a1020';g.fillRect(X+s*12-1,Y-4-u,3,5+u);g.fillStyle='#a8683a';g.fillRect(X+s*12,Y-3-u,1,3+u)}}
function tiMalenAn(art,o,mx,my,h,al){
  const X=Math.round(mx),Y=Math.round(my),b=tbBild(art,o),y=Y-Math.round(h),A=TB_ART[art];
  const br=!A||o.a!=='s'?4:A.z==='katze'?6:A.L>12?9:8;g.fillStyle=`rgba(10,8,24,${(.26-h*.015)*al})`;g.fillRect(X-br,Y,br*2+1,1);g.fillRect(X-br+2,Y-1,br*2-3,3);
  if(lichtAn()&&LI.p){const r=liRichtung(X,Y),u=liMerken('tier|'+b.key+r.seite+r.rgb,()=>liLesen(b.c,b.t,-TB_X,-TB_Y,r.seite,r.rgb));
    wsMerken(u,X,y,al);liSchatten(u,X,Y,r.kx,r.ky,r.a*al*.9);g.globalAlpha=al;g.drawImage(b.c,X-TB_X,y-TB_Y);if(!u.leer){g.globalAlpha=r.k*al*.6;g.drawImage(u.r,X+u.x,y+u.y)}g.globalAlpha=1;return}
  g.globalAlpha=al;g.drawImage(b.c,X-TB_X,y-TB_Y);g.globalAlpha=1}

/* ---------- Hunde und Wölfe, die als Figuren auf ihrem Feld stehen (Zwinger, Palastwache, Rückblende, Gegner auf der Karte) ---------- */
// look → Bild; ruhe = was sie im Stand tun, wechselt alle paar Sekunden
const TI_LOOK={kriegswolfK:['kriegswolf',['sitz','steh','sitz']],asche:['asche',['lieg','lieg','sitz','schlaf']],wolf:['wolfgrau',['steh','sitz']],hund:['hundbraun',['steh','sitz']],wolfjung:['noxjung',['sitz','steh','lieg']],aschhund:['aschhund',['steh','schnuef']]};
const tiLk=new Map();for(const k in TI_LOOK)if(LK[k]&&!LK[k].wolf)tiLk.set(LK[k],TI_LOOK[k]);
function tiFigur(e,lk,sx,sy,{lf,side,back,rechts,al}){
  const L=tiLk.get(lk);if(!L)return false;
  const nr=[...String(e.id)].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0,o={a:'s',g:'steh',k:0,w:Math.round(1.4*Math.sin(now/620+nr)),m:0,p:0,f:0};let h=0;
  if(lf){o.g=lf.g?'geh':'lauf';o.p=lf.p;if(!side&&e.geh)o.a=back?'h':'v';else o.f=rechts?0:1;if(o.g==='lauf')h=Math.max(0,Math.sin((lf.p/TB_N+.55)*Math.PI*2))*1.5}
  else{// Der Blick folgt Kael, wenn er in der Nähe ist
    const dx=P.px+8-(e.x*T+8),nah=Math.hypot(dx,P.py-e.y*T)<56,t=Math.floor((now+nr%5000)/5200);let z=L[1][(t*7+nr)%L[1].length];
    if(nah&&z==='schlaf')z='lieg';if(z==='schnuef'){o.k=(now/220|0)%5?4:3}else o.g=z;
    o.f=nah&&Math.abs(dx)>3?dx<0?1:0:(t+nr>>1)&1;if(o.g==='schlaf')o.p=(now/1100|0)%2*8;else if((now+nr%3000)%3700<120)o.m=1}
  tiMalenAn(L[0],o,sx+8,sy+14,h,al);return true}

// Herzen, Ausrufezeichen und Federn
function tiFunken(){
  TI.fx=TI.fx.filter(f=>now-f.t0<(f.k==='feder'?1500:1000));
  for(const f of TI.fx){const t=(now-f.t0)/1000;if(t<0)continue;const X=Math.round(f.x-NT.ox),Y=Math.round(f.y-NT.oy),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(X+x,Y+y,w,h)};
    if(f.k==='herz'){const y=-Math.round(t*13),x=Math.round(Math.sin(t*6+f.s*6)*1.5);g.globalAlpha=Math.min(1,(1-t)*2.5);R(x-3,y-2,7,4,'#5a1020');R(x-2,y-3,5,6,'#5a1020');R(x-2,y-2,2,2,'#ff6a80');R(x+1,y-2,2,2,'#ff6a80');R(x-2,y-1,5,1,'#f04860');R(x-1,y,3,1,'#f04860');R(x,y+1,1,1,'#d83050');R(x-2,y-2,1,1,'#ffd0d8')}
    else if(f.k==='ruf'){if(t>.7)continue;const y=-Math.round(Math.min(1,t*9)*4);R(-1,y-6,4,9,'#1a1020');R(0,y-5,2,4,'#ffe07a');R(0,y,2,2,'#ffe07a')}
    else{const x=Math.round((f.s-.5)*22*Math.min(1,t*2)+Math.sin(t*7+f.s*9)*3),y=Math.round(-10*Math.min(1,t*3)+t*9);g.globalAlpha=Math.min(1,(1.5-t)*2);R(x,y,2,1,f.c);R(x+(f.s>.5?1:0),y-1,1,1,'#fff')}
    g.globalAlpha=1}}

/* ---------- Streicheln: Bestätigen, wenn ein Tier vor Kael oder dicht bei ihm steht ---------- */
{const alt=interact;interact=async function(){
  const[dx,dy]=Object.values(DV)[S.dir];if(entAt(S.x+dx,S.y+dy)||!tiDa()||TI.map!==S.map)return alt();
  const kx=P.px+8,ky=P.py+14;let a=null,bd=1e9;for(const t of TI.l){if(t.al<1||t.tun==='flucht')continue;const v=Math.hypot(t.x-kx-dx*14,t.y-ky-dy*13),n=Math.hypot(t.x-kx,t.y-ky)+4,d=v<14?v:n<26?n+14:1e9;if(d<bd){bd=d;a=t}}
  if(!a)return alt();
  const ax=a.x-kx,ay=a.y-ky;S.dir=Math.abs(ax)>=Math.abs(ay)?ax>0?1:3:ay<0?0:2;
  if(a.text)return Nar(a.text);
  if(a.z==='huhn'){tiStimme('gack');await say(a.name||'Huhn','*Gack.*');tiScheuch(a);return}
  if(a.z==='ziege'){tiTu(a,'kraul',1500);tiStimme('maeh');a.pause=now+12000;return siedlerReden(TI_BERTHA)}
  if(a.z==='reh'){tiFlieh(a,170,2600);return}
  if(a.z==='hund'&&tiFurcht()&&!a.treu){tiStimme('knurr');tiTu(a,'duck',1600,tiFluchtDuck(a));return}
  if(a.scheu&&a.zutraun==null){a.zutraun=1;tiStimme('miau');tiFlieh(a,80,1200);return}
  tiStimme(a.z==='hund'?'wuff':'schnurr');tiHerz(a);tiTu(a,'kraul',2000);if(a.z==='katze')a.pause=now+9000}}
