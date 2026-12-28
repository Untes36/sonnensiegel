// Sunseal · Der Sturz: Das Loch unter dem Steinwächter in der Dornenklamm und wie Kael hineinfällt
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach getrennt.js, vor start.js).
/* David, 28.12.2026: Man soll das Loch sehen, in das Kael vor der alten Höhle fällt. Nur fürs Auge, am Spielstand ändert sich nichts.
   sturzSzene() wird von nkBeginn (getrennt.js) aufgerufen und spielt: aufs Geröll steigen, Einbruch, Hängen an der Kante,
   Fall durch den Schacht (mit OK abkürzbar), Blick auf das offene Loch.
   Das Feld ST_X,ST_Y zeigt in der Klamm danach dauerhaft: Geröll (nach dem Kampf), das offene Loch (in der Nacht),
   das zugeschüttete Loch (ab dem Morgen). start.js fragt stKael() und stSchacht() in jedem Bild. */
const ST_X=20,ST_Y=20,ST_HOCH=600,ST_BRUCH=1250,ST_RUTSCH=380,ST_FALL=3900,ST_NASS=.76; // ST_NASS: ab hier (Anteil am Fall) ist das Wasser erreicht
let ST=null; // {S, was:'hoch'|'oben'|'bruch'|'haengt'|'rutscht'|'schacht'|'weg', t0}
const stDa=()=>!!ST&&ST.S===S&&S.map==='klamm'&&mode==='walk';
const stRuhig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const stZu=was=>{ST.was=was;ST.t0=performance.now()},stZeit=()=>performance.now()-ST.t0;

/* ---------- Klang ---------- */
function stKlang(art){
  if(muted||!OPT.sfx)return;
  try{if(!audio()||AC.state!=='running'||!NZ)return;const c=AC.currentTime,V=VOL[OPT.sfx];
    const rausch=(typ,f0,f1,d,v,off=0)=>{const s=AC.createBufferSource(),f=AC.createBiquadFilter(),a=AC.createGain();s.buffer=NZ;s.loop=true;f.type=typ;f.frequency.setValueAtTime(f0,c+off);f.frequency.exponentialRampToValueAtTime(f1,c+off+d);
      a.gain.setValueAtTime(.0001,c+off);a.gain.linearRampToValueAtTime(v*V,c+off+Math.min(.08,d/4));a.gain.exponentialRampToValueAtTime(.0001,c+off+d);s.connect(f).connect(a).connect(AC.destination);s.start(c+off,Math.random()*.8);s.stop(c+off+d+.02);return s};
    if(art==='bruch'){rausch('lowpass',260,70,1.3,.9);for(let i=0;i<9;i++)rausch('bandpass',700+Math.random()*1300,300,.12,.35,.25+i*.09+Math.random()*.05)}
    if(art==='stein')for(let i=0;i<3;i++)rausch('bandpass',1500+Math.random()*900,700,.07,.2,i*.09);
    if(art==='fall')return rausch('bandpass',300,1500,ST_FALL*ST_NASS/1000,.35);
    if(art==='platsch'){rausch('lowpass',2600,220,.9,.8);rausch('highpass',2400,5200,.35,.22,.03)}
  }catch(e){}}

/* ---------- Das Feld auf der Karte ---------- */
// Steine des Wächters: [x, y, Breite, Höhe] um die Mitte des Lochs. Der erste trägt eine erloschene Rune
const ST_STEINE=[[-6,-6,12,9],[-15,-2,9,7],[6,-3,10,8],[-11,3,8,6],[3,4,9,6],[-3,0,8,7],[-17,4,5,4],[13,4,4,4]];
const stEllipse=(x,y,a,b,c)=>{g.fillStyle=c;for(let j=-Math.ceil(b);j<=b;j++){const w=Math.round(a*Math.sqrt(Math.max(0,1-(j/b)**2)));if(w>0)g.fillRect(x-w,y+j,w*2,1)}};
function stStein(x,y,w,h,moos,al=1){
  g.globalAlpha=al;const R=(a,b,c,d,f)=>{g.fillStyle=f;g.fillRect(Math.round(x+a),Math.round(y+b),Math.max(1,Math.round(c)),Math.max(1,Math.round(d)))};
  R(1,-1,w-2,h+2,'#1a1a18');R(-1,1,w+2,h-1,'#1a1a18');R(1,0,w-2,h,'#6a705e');R(0,1,w,h-2,'#6a705e');R(1,0,w-3,2,'#929882');R(w-3,2,3,h-3,'#454a3e');R(1,h-2,w-2,2,'#383c34');
  if(moos){R(1,0,w*.5,1,'#6a9448');R(2,1,w*.25,2,'#4e7434')}g.globalAlpha=1}
// k: wie weit das Loch offen ist (0 bis 1)
function stLoch(x,y,k){
  const a=18*k,b=11.5*k;if(a<1)return;
  stEllipse(x,y+1,a+3,b+2.5,'#241a14');stEllipse(x,y,a+2,b+1.5,'#6e5540');
  // Bruchkante aus Erde, darunter Fels, darunter nichts
  for(let i=0;i<22;i++){const w=i/22*6.283,r=1+((i*37)%5)*.045;g.fillStyle=i%3?'#58422f':'#8a6c4e';g.fillRect(Math.round(x+Math.cos(w)*(a+1)*r)-1,Math.round(y+Math.sin(w)*(b+1)*r)-1,3,2)}
  stEllipse(x,y,a,b,'#3a2c26');stEllipse(x,y+2*k,a-1.5,b-2,'#211a20');stEllipse(x,y+4*k,a-3.5,b-4,'#0c0912');stEllipse(x,y+5*k,a-6,b-6,'#030206');
  if(k>.95){// Tief unten bewegt sich Wasser
    const t=now/420;g.globalAlpha=.35+.25*Math.sin(t);g.fillStyle='#3a62a8';g.fillRect(x-4+Math.round(Math.sin(t*.7)*2),y+6,5,1);g.globalAlpha=.3+.25*Math.sin(t+2);g.fillRect(x+1+Math.round(Math.sin(t*.6+1)*2),y+4,3,1);g.globalAlpha=1}}
function stGeroell(x,y,k=0){// k: wie weit die Steine schon ins Loch gerutscht sind
  ST_STEINE.forEach(([a,b,w,h],i)=>{const q=Math.max(0,Math.min(1,(k-.08*(i%4))/.6)),s=1-q*.75;if(q>=1)return;
    stStein(x+(a+w/2)*(1-q)-w*s/2,y+(b+h/2)*(1-q)+q*q*7-h*s/2,w*s,h*s,i%3!==1,1-ulK(q,.55,1));
    if(!i&&q<.3){g.fillStyle='#2c4a50';g.fillRect(Math.round(x-1),Math.round(y-4),2,5);g.fillRect(Math.round(x-3),Math.round(y-2),6,1)}})}
function stZugeschuettet(x,y){
  stEllipse(x,y+1,20,13,'#33261c');stEllipse(x,y,18,11.5,'#54402f');stEllipse(x,y+2,15,8,'#3c3230');
  for(const[a,b,w,h,m]of[[-14,-5,8,6,0],[-5,-8,9,6,1],[5,-6,9,7,0],[-10,1,9,6,1],[0,-1,8,6,0],[8,1,7,6,1],[-3,5,8,4,0]])stStein(x+a,y+b,w,h,m);
  g.globalAlpha=.6;g.fillStyle='#7a9ad0';g.fillRect(x-12,y+7,5,1);g.fillRect(x+6,y+8,6,1);g.fillRect(x-2,y+3,2,1);g.globalAlpha=1}
function stFeld(sx,sy){
  const x=sx+8,y=sy+9,f=S.flags;
  if(!stDa())return S.nk?stLoch(x,y,1):f.nkDone===1||f.nkT?stZugeschuettet(x,y):stGeroell(x,y);
  if(ST.was==='hoch'||ST.was==='oben')return stGeroell(x,y);
  if(ST.was!=='bruch'){stLoch(x,y,1);return}
  const k=Math.min(1,stZeit()/ST_BRUCH);
  // Erst laufen Risse durch den Boden, dann sackt alles weg
  g.strokeStyle='#1a120e';g.lineWidth=1.4;for(let i=0;i<9;i++){const w=i*.698+.3,r=26*ulK(k,0,.35);g.beginPath();g.moveTo(x,y);for(let j=1;j<=4;j++){const v=w+(((i*31+j*17)%7)-3)*.07;g.lineTo(x+Math.cos(v)*r*j/4,y+Math.sin(v)*r*j/4*.62)}g.stroke()}
  stLoch(x,y,EASE.o(ulK(k,.3,.85)));stGeroell(x,y,ulK(k,.28,1));
  for(let i=0;i<12;i++){const q=ulK(k,.3+(i%4)*.06,1);if(q<=0||q>=1)continue;g.globalAlpha=(1-q)*.45;g.fillStyle='#a8977e';g.beginPath();g.arc(x+Math.cos(i*.52)*(14+q*18),y+Math.sin(i*.52)*(8+q*9)-q*9,2+q*5,0,7);g.fill()}
  g.globalAlpha=1}
{const alt=ortsZier;ortsZier=function(){const L=alt();if(!S||S.rb||S.map!=='klamm'||!S.flags.stein)return L;
  return[...L,{id:'stloch',x:ST_X,y:ST_Y,py:ST_Y*T-17,flach:1,bild:stFeld}]}}
// In der Nacht ohne Kael ist das Loch offen und versperrt das Feld
{const alt=nkEnts;nkEnts=function(){const a=alt();if(S.map==='tt_klamm')a.push({id:'nkloch',x:ST_X,y:ST_Y,flach:1,bild:stFeld,talk:()=>Nar(S.nk===1?'Brann war unten. Da ist nur Wasser, und es fließt hinaus in den Bach.':'Ein Loch im Boden, so breit wie ein Wagen. Tief unten rauscht Wasser.')});return a}}

/* ---------- Kael auf dem Geröll ---------- */
{const alt=auKael;auKael=function(){
  if(!stDa()||ST.was!=='hoch'&&ST.was!=='oben')return alt();
  const k=ST.was==='oben'?1:Math.min(1,stZeit()/ST_HOCH);return{x:0,y:12*k,st:0}}}
{const alt=kamera;kamera=function(w,h){const[x,y]=alt(w,h);if(!stDa()||ST.was!=='bruch'||stRuhig())return[x,y];
  const k=stZeit()/ST_BRUCH,s=2.6*Math.min(1,k*3)*Math.max(0,1-k*.8);return[Math.max(0,x+(Math.random()*2-1)*s),Math.max(0,y+(Math.random()*2-1)*s)]}}
// Der Zielpfeil zeigt schon auf die Höhle, das stört hier
{const alt=drawGoal;drawGoal=function(...a){return stDa()?goalOff():alt(...a)}}
// true: Kael ist hier schon gemalt (oder nicht mehr zu sehen)
function stKael(ox,oy){
  if(!stDa()||ST.was==='hoch'||ST.was==='oben')return false;
  if(ST.was==='weg'||ST.was==='schacht')return true;
  const x=P.px-ox,z=stZeit(),lk={...lookOf(S.party[0]),fr:0,eye:'open'},rand=(ST_Y*T+9)-oy;let y=P.py-oy-8+12,tief=0,wk=0;
  if(ST.was==='bruch'){const q=ulK(z/ST_BRUCH,.42,.8);tief=13*q*q;wk=z<ST_BRUCH*.42&&!stRuhig()?Math.round(Math.sin(z/28)):0}
  else if(ST.was==='haengt')tief=13+(stRuhig()?0:Math.round(1+Math.sin(z/210)*.9));
  else tief=13+26*EASE.i(Math.min(1,z/ST_RUTSCH));
  // Was unter der vorderen Kante hängt, verschwindet im Dunkel
  g.save();g.beginPath();g.rect(x-20,rand-60,56,60+7);g.clip();fig(lk,Math.round(x+wk),Math.round(y+tief),1,{});g.restore();
  if(ST.was==='haengt'){// Hände an der Kante, daneben rieselt Erde
    const Y=rand+5;for(const a of[2,12]){g.fillStyle='#1a1020';g.fillRect(x+a-1,Y,4,4);g.fillStyle=lk.skin||'#f0c8a8';g.fillRect(x+a,Y+1,2,2)}
    if(!stRuhig())for(let i=0;i<4;i++){const q=(z/620+i*.27)%1;g.globalAlpha=1-q;g.fillStyle='#8a6c4e';g.fillRect(Math.round(x-3+i*7),Math.round(Y-2+q*9),1,1)}g.globalAlpha=1}
  return true}

/* ---------- Der Schacht ---------- */
// Zwei Felswände, die nahtlos übereinander passen, einmal gemalt: hinten breit und dunkel, vorn der Rand rechts (links gespiegelt)
const ST_HOEHE=256;let stBilder=null;
function stWaende(){
  if(stBilder&&stBilder.w===W)return stBilder;
  const mach=(w,farbe)=>{const c=document.createElement('canvas');c.width=w;c.height=ST_HOEHE;const t=c.getContext('2d'),D=t.createImageData(w,ST_HOEHE);
    for(let y=0;y<ST_HOEHE;y++)for(let x=0;x<w;x++){const f=farbe(x,y);if(!f)continue;const i=(y*w+x)*4;D.data[i]=f[0];D.data[i+1]=f[1];D.data[i+2]=f[2];D.data[i+3]=255}t.putImageData(D,0,0);return c};
  // Rauschen, das sich nach ST_HOEHE wiederholt
  const R=(x,y,m,z,s)=>{const q=y/ST_HOEHE;return lsRausch(x,y*m,z,s)*(1-q)+lsRausch(x,(y-ST_HOEHE)*m,z,s)*q};// m staucht das Muster
  const stufen=(P,v)=>P[Math.max(0,Math.min(P.length-1,v*P.length|0))];
  const H_=[[16,13,28],[22,18,37],[29,24,46],[37,31,56]],V_=[[14,11,20],[34,29,42],[52,45,58],[72,63,74],[96,85,92]];
  const hinten=mach(W,(x,y)=>stufen(H_,R(x*1.4,y,.8,34,5)*.75+R(x,y,2,9,6)*.35-.04));
  const rand=y=>26+R(3,y,1,40,8)*34+R(9,y,1,11,9)*11,vorn=mach(110,(x,y)=>{const k=x-(74-rand(y));if(k<0)return null;if(k<1.6)return[10,7,16];
    const fuge=R(x,y,1.6,15,11),v=.62-k*.007+(R(x*.7,y,1.9,13,12)-.5)*.85+(k<5?.28:0);return fuge>.485&&fuge<.515?V_[0]:stufen(V_,v)});
  return stBilder={w:W,hinten,vorn}}
const ST_BROCKEN=Array.from({length:15},(_,i)=>({x:((i*73)%100)/100,y:i*.382%1,g:4+(i*29)%10,v:.55+i*.618%1*.7,d:((i%5)-2)*1.5,moos:i%3}));
const stTropfen=Array.from({length:46},(_,i)=>({x:((i*37)%23-11)*7.5,h:70+((i*53)%90),b:1+i%3,z:((i*17)%10)/60}));
// Malt das ganze Bild und meldet true, solange Kael fällt
function stSchacht(){
  if(!stDa()||ST.was!=='schacht')return false;
  goalOff();
  const ruhig=stRuhig(),k=Math.min(1,stZeit()/ST_FALL),B=stWaende(),cx=W/2,fall=Math.min(k,ST_NASS)/ST_NASS,weg=(ruhig?260:2700)*fall*fall+(ruhig?80:900)*fall;
  const wand=(bild,x,tempo,spiegel)=>{let y=-((weg*tempo)%ST_HOEHE);for(;y<H;y+=ST_HOEHE){if(spiegel){g.save();g.translate(x+bild.width,Math.round(y));g.scale(-1,1);g.drawImage(bild,0,0);g.restore()}else g.drawImage(bild,x,Math.round(y))}};
  g.globalAlpha=1;wand(B.hinten,0,.45);
  // Das Loch oben wird kleiner, sein Licht schwächer
  const hell=1-ulK(fall,.1,.95),oben=22-weg*.05,gr=1-.8*EASE.o(fall);
  if(hell>0){const L=g.createLinearGradient(0,0,0,H);L.addColorStop(0,`rgba(214,226,206,${.5*hell})`);L.addColorStop(1,'rgba(214,226,206,0)');g.fillStyle=L;g.beginPath();g.moveTo(cx-46*gr,oben);g.lineTo(cx+46*gr,oben);g.lineTo(cx+46*gr+58,H);g.lineTo(cx-46*gr-58,H);g.fill();
    if(oben>-26){stEllipse(cx,Math.round(oben),52*gr,15*gr,'#1a1410');stEllipse(cx,Math.round(oben),48*gr,12.5*gr,'#dfe8d4');stEllipse(cx,Math.round(oben)-1,38*gr,8*gr,'#f8fbee')}}
  // Steine fallen mit, manche schneller, manche langsamer
  const stein=v=>{for(const b of ST_BROCKEN){if(b.v>.9!==v)continue;const Y=((b.y*330+(b.v-.88)*weg*.55)%330+330)%330-40,X=cx+(b.x-.5)*150;if(k>ST_NASS)continue;g.save();g.translate(X,Y);g.rotate(ruhig?b.d:b.d*stZeit()/700+b.x*6);stStein(-b.g/2,-b.g/2,b.g,b.g*.8,!b.moos,1);g.restore()}};
  stein(false);
  // Wasser am Grund
  const wasser=H+10-ulK(k,ST_NASS-.17,ST_NASS)**2*78,nass=ulK(k,ST_NASS,1);
  const fx=cx+(ruhig?0:Math.sin(stZeit()/430)*7),fy=70+42*EASE.o(fall)+EASE.i(ulK(k,ST_NASS-.1,ST_NASS+.03))*92;
  // Fahrtwind
  if(!ruhig&&k<ST_NASS){g.fillStyle='#c8d4e8';for(let i=0;i<26;i++){const X=cx+((i*61)%200-100),l=(8+(i*7)%26)*fall,Y=((i*83-weg*1.5)%300+300)%300-30;g.globalAlpha=.05+.16*fall;g.fillRect(Math.round(X),Math.round(Y),1,l)}g.globalAlpha=1}
  if(k<ST_NASS+.03){const m=S.party[0],lk={...lookOf(m),pose:'hurt',fr:0,sw:Math.floor(now/90)%2,eye:'hurt'},s=2;
    g.save();g.beginPath();g.rect(0,0,W,wasser+3);g.clip();g.translate(fx,fy);g.rotate(ruhig?.35:.5+Math.sin(stZeit()/520)*.45+fall*1.1);fig(lk,-12*s,-17*s,s,{hd:1});g.restore()}
  stein(true);
  wand(B.vorn,W-110,1);wand(B.vorn,0,1,true);
  // Nach unten wird es immer dunkler
  {const D=g.createLinearGradient(0,0,0,H);D.addColorStop(0,`rgba(4,3,12,${.55*fall})`);D.addColorStop(1,`rgba(4,3,12,${.55+.3*fall})`);g.fillStyle=D;g.fillRect(0,0,W,H)}
  if(wasser<H){const y=Math.round(wasser);g.fillStyle='#0c1a3e';g.fillRect(0,y,W,H-y);g.fillStyle='#16306a';g.fillRect(0,y,W,5);g.fillStyle='#3a62a8';g.fillRect(0,y,W,1);
    for(let i=0;i<22;i++){g.globalAlpha=.5;g.fillStyle=i%3?'#2c4e94':'#6a94d8';g.fillRect(Math.round((i*79+now/(14+i%5)*(i%2?1:-1))%(W+30)+(i%2?-20:W+20))%(W+30)-15,y+4+(i*31)%Math.max(8,H-y),7+i%8,1)}g.globalAlpha=1}
  if(nass>0){// Aufschlag: Säule, Tropfen, Ringe, dann ist es dunkel
    const y=Math.round(wasser),a=1-ulK(nass,.45,.95),s=Math.sin(Math.min(1,nass*1.9)*Math.PI);
    g.globalAlpha=a;for(const[b,h,c]of[[22,84,'#3a62a8'],[14,98,'#8ab4ec'],[6,108,'#f0f8ff']]){const hh=h*Math.max(0,s);g.fillStyle=c;g.beginPath();g.moveTo(cx-b*1.5,y+2);g.quadraticCurveTo(cx-b*.35,y-hh*.35,cx-b*.5,y-hh);g.quadraticCurveTo(cx,y-hh*1.12,cx+b*.5,y-hh);g.quadraticCurveTo(cx+b*.35,y-hh*.35,cx+b*1.5,y+2);g.fill()}
    if(!ruhig)for(const p of stTropfen){const q=(nass-p.z)*2.1;if(q<=0||q>1)continue;g.fillStyle=p.b===2?'#f0f8ff':'#8ab4ec';g.fillRect(Math.round(cx+p.x*q),Math.round(y-p.h*4*q*(1-q)),p.b,p.b+1)}
    for(let i=0;i<3;i++){const q=ulK(nass,i*.12,.7+i*.12);if(q<=0||q>=1)continue;g.globalAlpha=(1-q)*.8;g.strokeStyle='#a8ccf4';g.lineWidth=1.5;g.beginPath();g.ellipse(cx,y+9,14+q*96,3+q*13,0,0,7);g.stroke()}
    g.globalAlpha=ulK(nass,.55,1);g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalAlpha=1}
  if(k<.06){g.globalAlpha=1-k/.06;g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalAlpha=1}
  return true}

/* ---------- Ablauf ---------- */
// Erzähltext rückt nach oben, damit das Loch zu sehen bleibt
{const alt=say;say=function(name,text,o={}){const p=alt(name,text,o);if(o.narr&&ST&&ST.S===S){const d=[...UI.querySelectorAll('.dlg.narr')].pop();if(d&&!d.classList.contains('unten'))d.classList.add('oben')}return p}}
async function sturzSzene(){
  const s=S;
  // Ältere Spielstände beginnen die Nacht manchmal weit weg vom Geröll
  if(S.x!==ST_X||S.y!==ST_Y-1){await fadeTo(1,350);placePlayer(ST_X,ST_Y-1);await fadeTo(0,350)}
  S.dir=2;ST={S:s,was:'hoch',t0:performance.now()};
  try{
    await sleep(ST_HOCH);stZu('oben');await sz('nkSturz');
    stZu('bruch');stKlang('bruch');await sleep(ST_BRUCH);stZu('haengt');stKlang('stein');await sz('nkSturz2');
    stZu('rutscht');await sleep(ST_RUTSCH);
    stWaende();stZu('schacht');const luft=stKlang('fall'),pl=setTimeout(()=>stKlang('platsch'),ST_FALL*ST_NASS);
    await auWarte(ST_FALL);clearTimeout(pl);if(luft)try{luft.stop()}catch(e){}
    fade=1;stZu('weg');await fadeTo(0,800);await sz('nkSturz3');
    await fadeTo(1,700);
  }finally{ST=null}
}
szNeu({
 nkSturz:[['','Kael steigt auf das Geröll. Unter {seinen|ihren} Stiefeln knirscht es.','Kael climbs onto the rubble. It crunches beneath {his|her} boots.']],
 nkSturz2:[['','Der Boden gibt nach. Kael greift nach der Kante, und die Kante bricht.','The ground gives way. Kael grabs for the edge, and the edge breaks.']],
 nkSturz3:[['Brann','{Kleiner|Kleine}!','Kid!',()=>has('brann')],
  ['','Unter dem Steinwächter war nie Fels. Da war nur ein Loch, und auf dem hat er tausend Jahre gesessen.','There was never any rock beneath the Stone Guardian. There was only a hole, and it had been sitting on it for a thousand years.'],
  ['','Dann ist es still. Weit unten rauscht Wasser.','Then it is quiet. Far below, water is rushing.']]
});
Object.assign(I18N_D,{
 'Brann war unten. Da ist nur Wasser, und es fließt hinaus in den Bach.':'Brann has been down there. There is only water, and it flows out into the stream.',
 'Ein Loch im Boden, so breit wie ein Wagen. Tief unten rauscht Wasser.':'A hole in the ground, as wide as a wagon. Deep below, water is rushing.'
});
