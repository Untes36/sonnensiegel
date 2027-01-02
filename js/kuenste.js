// Sunseal · Neue Künste: weitere Techniken für alle Helden, darunter Cassians Speerwürfe
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach techniken.js, vor sense.js).
/* Werte und Wirkung stehen in SK und HK_PSK (ausgeführt von heilkunst.js), das Aussehen wie immer in TK (techniken.js).
   Die Techniken hängen an der Stufe, alte Spielstände können sie also sofort. */

/* ---------- Werte ---------- */
Object.assign(SK,{
  // Cassian
  speerwurf:{n:'Speerwurf',mp:5,t:'en',d:'Cassian wirft seinen Speer. Trifft oft kritisch, dann kehrt der Speer zurück.'},
  speerflug:{n:'Durchbohrender Wurf',mp:11,t:'all',d:'Der Speer fliegt durch alle Gegner und trifft sie auf dem Rückweg noch einmal.'},
  himmelsspeer:{n:'Himmelsspeer',mp:14,t:'en',d:'Cassian schleudert den Speer in den Himmel. Er schlägt wie ein Blitz ein und trifft auch die anderen.'},
  // Kael
  sonnenkreuz:{n:'Sonnenkreuz',mp:9,t:'en',el:'licht',d:'Zwei Hiebe brennen ein Kreuz aus Licht in den Gegner.'},
  goldketten:{n:'Goldene Ketten',mp:13,t:'all',el:'licht',d:'Ketten aus Licht schnüren alle Gegner ein. Ihr Angriff sinkt für 3 Runden.'},
  hornissen:{n:'Hornissenschwarm',mp:8,t:'en',d:'Ein Schwarm sticht fünfmal zu. Vergiftet oft.'},
  hirschruf:{n:'Ruf des Hirsches',mp:14,t:'all',d:'Der Geist des Hirsches stürmt durch alle Gegner. Danach steigt die Abwehr der Gruppe.'},
  schattenbild:{n:'Schattenbild',mp:9,t:'en',d:'Kaels Schatten löst sich vom Boden und schlägt von der anderen Seite zu.'},
  sichelregen:{n:'Sichelregen',mp:14,t:'all',d:'Mondsicheln fallen vom Himmel und treffen alle Gegner zweimal.'},
  // Gefährten
  lichtpfeile:{n:'Lichtpfeile',mp:8,t:'all',el:'licht',d:'Fünf Pfeile aus Licht suchen sich zufällige Gegner.'},
  eisblumen:{n:'Eisblumen',mp:13,t:'all',el:'eis',d:'Unter jedem Gegner öffnet sich eine Blume aus Eis und zerspringt.'},
  helmspalter:{n:'Helmspalter',mp:8,t:'en',d:'Ein Sprung mit voller Wucht. Der Gegner erleidet 3 Runden lang mehr Schaden.'},
  glutspalte:{n:'Glutspalte',mp:14,t:'all',el:'feuer',d:'Brann schlägt den Boden auf. Glut schießt unter allen Gegnern hervor.'},
  irrlichter:{n:'Irrlichter',mp:9,t:'all',d:'Sechs Irrlichter fliegen auf zufällige Gegner zu.'},
  rabenschwarm:{n:'Rabenschwarm',mp:13,t:'all',d:'Morlas Raben fallen über alle Gegner her. Kann blenden.'},
  heiligeflamme:{n:'Heilige Flamme',mp:9,t:'en',el:'licht',d:'Weißes Feuer verbrennt auch, was den Gegner stärkt.'},
  glockenschlag:{n:'Glockenschlag',mp:14,t:'all',el:'licht',d:'Eine riesige Glocke fällt vom Himmel. Ihr Klang senkt den Angriff aller Gegner.'},
  sturmtanz:{n:'Sturmtanz',mp:10,t:'en',d:'Vier schnelle Hiebe, jeder von einer anderen Seite.'},
  donnerhieb:{n:'Donnerhieb',mp:14,t:'all',d:'Sigrun fängt einen Blitz mit der Klinge und schlägt ihn in den Boden.'},
  schattenschritt:{n:'Schattenschritt',mp:9,t:'en',d:'Serana verschwindet und sticht dreimal zu. 2 Runden lang gehen viele Angriffe auf sie daneben.'},
  silberfaeden:{n:'Silberfäden',mp:14,t:'all',d:'Ein Netz aus feinen Drähten zieht sich zu. Schwächt den Angriff aller Gegner.'},
  schemenlauf:{n:'Schemenlauf',mp:9,t:'en',d:'Drei Schattenwölfe springen den Gegner nacheinander an, zuletzt Nox selbst.'},
  frostatem:{n:'Frostatem',mp:12,t:'all',el:'eis',d:'Nox atmet eisigen Nebel über alle Gegner.'},
  scherbentanz:{n:'Scherbentanz',mp:7,t:'en',d:'Die Splitter seines Siegels kreisen um Tarek und fliegen dann auf den Gegner.'},
  standhaft:{n:'Standhaft',mp:8,t:'self',d:'Tarek holt Luft: heilt ein Viertel seiner LP, und sein Angriff steigt für 3 Runden.'}
});
{const rein=(L,neu)=>{L.push(...neu);L.sort((a,b)=>(a[0]==='analyse')-(b[0]==='analyse')||a[1]-b[1])};
for(const[id,neu]of Object.entries({
  cassian:[['speerwurf',2],['speerflug',8],['himmelsspeer',12]],
  kael:[['sonnenkreuz',7],['goldketten',11]],lyra:[['lichtpfeile',7],['eisblumen',12]],brann:[['helmspalter',7],['glutspalte',12]],
  morla:[['irrlichter',7],['rabenschwarm',12]],ivette:[['heiligeflamme',8],['glockenschlag',13]],sigrun:[['sturmtanz',8],['donnerhieb',13]],
  serana:[['schattenschritt',7],['silberfaeden',14]],wolf:[['schemenlauf',8],['frostatem',12]],tarek:[['scherbentanz',1],['standhaft',1]]}))rein(LEARN[id],neu);
rein(BUND_LERN.kreis,[['hornissen',7],['hirschruf',11]]);rein(BUND_LERN.daemmerung,[['schattenbild',7],['sichelregen',11]])}
SK_ART.hilfe.push('standhaft');

/* ---------- Der geworfene Speer ---------- */
// Solange die Waffe fliegt, hält der Held nichts in der Hand
{const alt=lookOf;lookOf=function(m){const l=alt(m);return m&&m.ohneW?{...l,w:null}:l}}
{const alt=battle;battle=async function(ids,o){try{return await alt(ids,o)}finally{if(S&&S.party)for(const m of S.party)delete m.ohneW}}}
// Dasselbe Bild wie in der Hand, einmal fertig gemalt; Mitte des Schafts liegt auf 40/40
const KU_BILD=new Map();
function kuBild(v){const key=JSON.stringify(v);let c=KU_BILD.get(key);if(c)return c;
  c=document.createElement('canvas');c.width=c.height=80;const z=c.getContext('2d');
  for(const[x,y,w,h,f]of smWaffe(v)){z.fillStyle=f;z.fillRect(Math.round(x+36.5),Math.round(y+30),w,h)}
  KU_BILD.set(key,c);return c}
// w: Richtung der Spitze, l: Streckung, damit er im Flug größer wirken kann
function kuSpeer(x,y,w,v,l=1){g.save();g.translate(x,y);g.rotate(w+Math.PI/2);g.scale(l,l);g.imageSmoothingEnabled=false;g.drawImage(kuBild(v),-40,-40);g.restore()}
const kuFarbe=v=>v.fx||'#e8ecff';
// Lässt den Speer einen Weg entlangfliegen: weg(q) = [x, y, Winkel]; jede Lage hinterlässt einen Schweif
async function kuFlug(ms,weg,v,{l=1,col=kuFarbe(v),je=null,breit=4,ease=EASE.l}={}){if(!B)return;const alt=[];
  const e={t0:T0(),ms:1e6,draw(){g.save();g.globalCompositeOperation='lighter';
    for(let i=1;i<alt.length;i++){const[a,b]=alt[i-1],[c,d]=alt[i],q=i/alt.length;for(const[f,cc,al]of[[2.4,col,.22],[1,col,.6],[.35,'#ffffff',.8]]){g.globalAlpha=q*al;g.strokeStyle=cc;g.lineWidth=breit*f*q+.3;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}}
    g.restore();if(e.p)kuSpeer(...e.p,v,l)}};
  B.eff.push(e);try{await anim(ms,q=>{e.p=weg(q);alt.push(e.p);if(alt.length>12)alt.shift();if(je)je(q,e.p)},ease)}finally{e.ms=0}}
const kuHand=u=>{const[x,y]=pC(u);return[x-10,y-4]};
// Anlauf, weit ausholen, loslassen. hoch: Wurf in den Himmel
async function kuAusholen(u,hoch=0){const v=lookOf(u).w||{},[x,y]=pF(u);u.run=1;sfx('blip');await anim(190,k=>{u.ox=-22*k},EASE.o);u.run=0;fxDust(x-22,y);
  u.pose='wind';tkBild(420,k=>{const[a,b]=pC(u);tkSchein(a+8,b-10,10+k*16,kuFarbe(v),.7*k)},{hell:1});
  await anim(260,k=>{u.ox=-22+14*k;u.rot=(hoch?.3:.2)*k},EASE.o);await sleep(90);
  u.pose='strike';u.ohneW=1;sfx('blip');await anim(80,k=>{u.ox=-8-16*k;u.rot=(hoch?.3:.2)-(hoch?.42:.4)*k},EASE.i);return v}
// Der Speer kommt im Bogen zurück und wird gefangen
async function kuFangen(u,von,v,ms=380){u.pose='cast';anim(200,k=>{u.rot*=1-k});const h=pC(u),z=[h[0]-9,h[1]-6];
  await kuFlug(ms,q=>[...tkFlug(von,z,q,52),-Math.PI/2+(1-q)*Math.PI*4],v,{breit:2.4});
  u.ohneW=0;sfx('ok');tkRing(z[0],z[1],16,kuFarbe(v),300,1,2);tkStern(z[0],z[1]-12,14,'#ffffff',4,260);await sleep(120)}
async function kuHeim(u){delete u.ohneW;u.pose=null;const a=u.ox||0,b=u.oy||0,r=u.rot||0;await anim(210,k=>{u.ox=a*(1-k);u.oy=b*(1-k);u.rot=r*(1-k)});u.ox=0;u.oy=0;u.rot=0;u.run=0;u.back=0;quiet()}
// Figur blitzschnell an eine andere Stelle setzen: dx/dy vom Fuß des Gegners aus
function kuStelle(u,t,dx,dy=0){const[px,py]=pPos(B.pa.indexOf(u)),[ex,ey]=eF(t);u.ox=ex+dx-(px+12);u.oy=ey+dy-(py+32)}
const kuAlle=async ts=>{for(const t of ts)await afterHit(t)};
const kuSchwach=t=>{if(t.hp<=0)return;const[x,y]=eC(t);setBuf(t,'schwach',3);fx(x,y-t.s*10-8,'Angriff ↓','#d0c0ff')};

/* ---------- Wirkungen ---------- */
Object.assign(HK_PSK,{
  /* ----- Cassian ----- */
  async speerwurf(u,c){const t=retarget(c.t);if(!t)return;const v=await kuAusholen(u),a=kuHand(u),b=eC(t),w=Math.atan2(b[1]-a[1],b[0]-a[0]);
    await kuFlug(210,q=>[a[0]+(b[0]+6-a[0])*q,a[1]+(b[1]-a[1])*q-Math.sin(q*Math.PI)*5,w],v,{l:1.15,breit:6});
    let{d,c:cr}=phys(u,t,1.6);if(d&&!cr&&Math.random()<.3){cr=true;d=Math.round(d*1.5)}
    zoom(...b,.14,420);hurt(t,d,1,{crit:cr,heavy:1});
    // Er steckt zitternd fest und reißt sich dann los
    await kuFlug(340,q=>[b[0]+6+(t.kx||0),b[1],w+Math.sin(q*42)*.13*(1-q)],v,{l:1.15,breit:0});
    await kuFangen(u,b,v);await kuHeim(u);await afterHit(t)},
  async speerflug(u){const ts=aliveEn().sort((a,b)=>eC(b)[0]-eC(a)[0]),v=await kuAusholen(u),a=kuHand(u),P=[a,...ts.map(eC),[-46,eC(ts[ts.length-1])[1]-6]];
    const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const G=L[L.length-1],Q=L.map(l=>l/G);
    const ort=q=>{let i=1;while(i<P.length-1&&q>Q[i])i++;const f=(q-Q[i-1])/Math.max(.001,Q[i]-Q[i-1]),A=P[i-1],E=P[i];return[A[0]+(E[0]-A[0])*f,A[1]+(E[1]-A[1])*f,Math.atan2(E[1]-A[1],E[0]-A[0])]};
    const schlag=(t,m)=>{if(t.hp>0){shake(4,160);hurt(t,phys(u,t,m).d,1,{heavy:m>.7})}};let n=0;
    await kuFlug(460+ts.length*60,ort,v,{l:1.25,breit:8,je:q=>{while(n<ts.length&&q>=Q[n+1])schlag(ts[n++],.85)}});while(n<ts.length)schlag(ts[n++],.85);
    await sleep(120);
    // Zurück als wirbelnde Scheibe, unten herum durch die Reihen
    u.pose='cast';anim(200,k=>{u.rot*=1-k});const z=[pC(u)[0]-9,pC(u)[1]-6],R=ts.slice().reverse(),my=Math.max(...ts.map(t=>eC(t)[1]));n=0;
    await kuFlug(620,q=>[-46+(z[0]+46)*q,z[1]+(my+8-z[1])*Math.min(1,(1-q)*1.8),-Math.PI/2-(1-q)*Math.PI*8],v,{l:1.2,breit:9,je:(q,p)=>{while(n<R.length&&p[0]>=eC(R[n])[0])schlag(R[n++],.5)}});while(n<R.length)schlag(R[n++],.5);
    u.ohneW=0;sfx('ok');tkRing(z[0],z[1],18,kuFarbe(v),320,1,2);await sleep(200);await kuHeim(u);await kuAlle(ts)},
  async himmelsspeer(u,c){const t=retarget(c.t);if(!t)return;const ts=aliveEn(),v=await kuAusholen(u,1),a=kuHand(u),[x,y]=eC(t),f=eF(t)[1];
    await kuFlug(260,q=>[a[0]-26*q,a[1]-(a[1]+60)*q,-Math.PI/2-.14],v,{l:1.1,breit:7,ease:EASE.i});tkRuf('oben',t,x,f);u.pose=null;await sleep(620);
    await kuFlug(170,q=>[x+34*(1-q),f-34-(1-q)*230,Math.PI/2+.15],v,{l:1.9,breit:16,col:'#bfe0ff',ease:EASE.i});
    zoom(x,y,.22,700);shake(12,620);B.flashAll=T0()+120;hurt(t,phys(u,t,2.1).d,1,{heavy:1,crit:1});
    for(const o of aliveEn())if(o!==t)hurt(o,phys(u,o,.65).d,1);
    await kuFlug(520,q=>[x,f-34,Math.PI/2+.15+Math.sin(q*50)*.05*(1-q)],v,{l:1.9,breit:0});
    B.dimT=0;await kuFangen(u,[x,f-30],v,420);await kuHeim(u);await kuAlle(ts.filter(o=>o===t||o.hp<=0))},
  /* ----- Kael ----- */
  async sonnenkreuz(u,c){const t=retarget(c.t);if(!t)return;
    await meleeP(u,t,async()=>{for(let i=0;i<2&&t.hp>0;i++){if(i){if(seHaelt(u))seZurueck(u);else{u.pose='wind';await anim(80,k=>{u.rot=-.18+.3*k});u.pose='strike';await anim(60,k=>{u.rot=.12-.3*k})}}
      if(i)zoom(...eC(t),.16,460);hurt(t,phys(u,t,1.2).d,1,{heavy:i,el:'licht'});await sleep(i?60:190)}},{hold:380});quiet();await afterHit(t)},
  async goldketten(u){const ts=aliveEn();await castP(u,'#ffd050');shake(3,300);for(const t of ts){hurt(t,magi(u,t,1.35),1,{el:'licht',heavy:1});kuSchwach(t);await sleep(70)}
    await sleep(480);await uncastP(u);quiet();await kuAlle(ts)},
  async hornissen(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#e8c040');for(let i=0;i<5&&t.hp>0;i++){hurt(t,Math.max(phys(u,t,.6).d,magi(u,t,.5)),1);await sleep(105)}
    if(t.hp>0&&Math.random()<.6)addSt(t,'gift',1,1);await sleep(300);await uncastP(u);quiet();await afterHit(t)},
  async hirschruf(u){const ts=aliveEn().sort((a,b)=>eC(b)[0]-eC(a)[0]);await castP(u,'#a8e07a');for(const t of ts){shake(5,160);hurt(t,Math.max(phys(u,t,1.1).d,magi(u,t,1.4)),1,{heavy:1});await sleep(110)}
    for(const m of alivePa()){const[x,y]=pC(m);setBuf(m,'def',3);fx(x,y-20,'Abwehr ↑','#a8e07a')}sfx('heal');await sleep(420);await uncastP(u);quiet();await kuAlle(ts)},
  async schattenbild(u,c){const t=retarget(c.t);if(!t)return;
    await meleeP(u,t,async()=>{hurt(t,phys(u,t,1.2).d,1);await sleep(250);if(t.hp>0){zoom(...eC(t),.14,420);hurt(t,phys(u,t,1.2).d,1,{heavy:1})}},{hold:320});quiet();await afterHit(t)},
  async sichelregen(u){const ts=aliveEn();await castP(u,'#a890ff');for(let i=0;i<2;i++){for(const t of ts)if(t.hp>0){hurt(t,Math.max(phys(u,t,.8).d,magi(u,t,.85)),1,{heavy:i});await sleep(70)}await sleep(230)}
    await sleep(200);await uncastP(u);quiet();await kuAlle(ts)},
  /* ----- Lyra und Ivette ----- */
  async lichtpfeile(u){const ts=aliveEn();await castP(u,'#cfe8ff');for(let i=0;i<5;i++){const t=pick(aliveEn());if(!t)break;await fxOrb(pC(u),eC(t),'#cfe8ff',170,3);hurt(t,magi(u,t,.62),1,{el:'licht'})}
    await sleep(260);await uncastP(u);quiet();await kuAlle(ts)},
  async eisblumen(u){const ts=aliveEn();await castP(u,'#a0e8ff');for(const t of ts){hurt(t,magi(u,t,1.35),1,{el:'eis',heavy:1});await sleep(80)}await sleep(360);await uncastP(u);quiet();await kuAlle(ts)},
  async heiligeflamme(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#fff4d0');if(t.buf){delete t.buf.atk;delete t.buf.def;delete t.buf.quell}hurt(t,magi(u,t,2.1),1,{el:'licht',heavy:1});
    await sleep(520);await uncastP(u);quiet();await afterHit(t)},
  async glockenschlag(u){const ts=aliveEn();await castP(u,'#ffd880');shake(12,560);for(const t of ts){hurt(t,magi(u,t,1.35),1,{el:'licht',heavy:1});kuSchwach(t)}await sleep(720);await uncastP(u);quiet();await kuAlle(ts)},
  /* ----- Brann ----- */
  async helmspalter(u,c){const t=retarget(c.t);if(!t)return;
    await meleeP(u,t,async()=>{const[x,y]=eC(t);shake(10,420);zoom(x,y,.18,480);hurt(t,phys(u,t,1.8).d,1,{heavy:1});if(t.hp>0){setBuf(t,'mark',3);fx(x,y-t.s*10-8,'Abwehr ↓','#ffb070')}},{jump:1,hold:360});quiet();await afterHit(t)},
  async glutspalte(u){const ts=aliveEn();await lbHin(u,206,pF(u)[1],240);u.pose='wind';await anim(300,k=>{u.rot=.24*k},EASE.o);await sleep(80);u.pose='strike';await anim(70,k=>{u.rot=.24-.44*k},EASE.i);
    shake(8,900);tkRuf('spalt',u,ts);await sleep(430);for(const t of ts){hurt(t,phys(u,t,1.4).d,1,{el:'feuer',heavy:1});await sleep(90)}await sleep(420);await lbHeim(u);quiet();await kuAlle(ts)},
  /* ----- Morla ----- */
  async irrlichter(u){const ts=aliveEn();await castP(u,'#7affd0');for(let i=0;i<6;i++){const t=pick(aliveEn());if(!t)break;await fxOrb(pC(u),eC(t),'#7affd0',190,3);hurt(t,magi(u,t,.55),1)}
    await sleep(260);await uncastP(u);quiet();await kuAlle(ts)},
  async rabenschwarm(u){const ts=aliveEn();await castP(u,'#8a70c0');for(const t of ts){hurt(t,magi(u,t,1.3),1);if(t.hp>0&&Math.random()<.4)addSt(t,'blind',3,1);await sleep(90)}await sleep(560);await uncastP(u);quiet();await kuAlle(ts)},
  /* ----- Sigrun ----- */
  async sturmtanz(u,c){const t=retarget(c.t);if(!t)return;const r=t.s*13+8;u.run=1;await lbHin(u,eF(t)[0]+r,eF(t)[1],240);u.run=0;
    for(let i=0;i<4&&t.hp>0;i++){const v=i%2?-1:1;u.back=v<0?1:0;kuStelle(u,t,v*r,[0,4,-14,0][i]);u.pose='wind';await anim(45,k=>{u.rot=v*.12*k});u.pose='strike';sfx('blip');
      const x0=u.ox;anim(110,k=>{u.ox=x0-v*r*.9*k;u.rot=-v*.18});hurt(t,phys(u,t,.78).d,1,{heavy:i===3});if(i===3)zoom(...eC(t),.15,380);await sleep(150)}
    await sleep(200);u.back=0;await lbHeim(u);quiet();await afterHit(t)},
  async donnerhieb(u){const ts=aliveEn();B.dimT=1;await lbHin(u,206,pF(u)[1],240);u.pose='cast';await sleep(160);tkRuf('fang',u);await sleep(420);
    u.pose='wind';await anim(130,k=>{u.rot=.22*k});u.pose='strike';await anim(70,k=>{u.rot=.22-.42*k},EASE.i);shake(11,600);B.flashAll=T0()+90;tkRuf('boden',u,ts);await sleep(130);
    for(const t of ts){hurt(t,phys(u,t,1.45).d,1,{heavy:1});await sleep(80)}await sleep(380);B.dimT=0;await lbHeim(u);quiet();await kuAlle(ts)},
  /* ----- Serana ----- */
  async schattenschritt(u,c){const t=retarget(c.t);if(!t)return;const r=t.s*12+7,weg=async ms=>{const[x,y]=pC(u);tkWolke(x,y,15,['#0c0614','#2a1a48','#6a48b0'],560,7);u.ox=-3000;sfx('blip');await sleep(ms)};
    u.pose='wind';await sleep(140);await weg(260);
    for(let i=0;i<3&&t.hp>0;i++){const v=[1,-1,1][i];u.back=v<0?1:0;kuStelle(u,t,v*r,[0,2,-20][i]);u.pose='strike';const[x,y]=pC(u);tkWolke(x,y+4,10,['#0c0614','#2a1a48','#6a48b0'],420,5);
      hurt(t,phys(u,t,.95).d,1,{heavy:i===2});await sleep(190);await weg(i===2?200:90)}
    u.back=0;u.pose=null;u.ox=0;u.oy=0;u.rot=0;const[x,y]=pC(u);tkWolke(x,y,17,['#0c0614','#2a1a48','#6a48b0'],760,8);setBuf(u,'nacht',2);fx(x,y-20,'Ausweichen ↑','#c8b8ff');await sleep(420);quiet();await afterHit(t)},
  async silberfaeden(u){const ts=aliveEn();await castP(u,'#d8e4ff');for(const t of ts){hurt(t,phys(u,t,1.35).d,1,{heavy:1});kuSchwach(t);await sleep(60)}await sleep(420);await uncastP(u);quiet();await kuAlle(ts)},
  /* ----- Nox ----- */
  async schemenlauf(u,c){const t=retarget(c.t);if(!t)return;u.cast=1;B.dimT=1;tkRuf('rufen',u,t);await sleep(420);
    for(let i=0;i<3&&t.hp>0;i++){await sleep(120);hurt(t,phys(u,t,.62).d,1)}u.cast=0;
    if(t.hp>0){B.dimT=0;await meleeP(u,t,async()=>{shake(6,240);hurt(t,phys(u,t,1).d,1,{heavy:1})},{jump:1,hold:200})}
    B.dimT=0;quiet();await afterHit(t)},
  async frostatem(u){const ts=aliveEn().sort((a,b)=>eC(b)[0]-eC(a)[0]);await castP(u,'#a0e8ff');for(const t of ts){hurt(t,phys(u,t,1.35).d,1,{el:'eis'});await sleep(110)}await sleep(420);await uncastP(u);quiet();await kuAlle(ts)},
  /* ----- Tarek ----- */
  async scherbentanz(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#ffe07a');for(let i=0;i<5&&t.hp>0;i++){hurt(t,phys(u,t,.58).d,1,{heavy:i===4});await sleep(105)}await sleep(300);await uncastP(u);quiet();await afterHit(t)},
  async standhaft(u){await castP(u,'#dce8ff');const v=Math.min(u.st.mhp-u.hp,Math.round(u.st.mhp*.25)),[x,y]=pC(u);if(v>0){u.hp+=v;healFx(u,v)}setBuf(u,'atk',3);fx(x,y-26,'Angriff ↑','#ffd080');sfx('heal');await sleep(700);await uncastP(u);quiet()}
});

/* ---------- Bausteine für die Bilder ---------- */
// Kette aus Licht von a nach b; q = wie weit sie gespannt ist
function kuKette(a,b,q,F,dick=1){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(2,Math.round(l/(5*dick))),w=Math.atan2(b[1]-a[1],b[0]-a[0]);
  for(let i=0;i<n*q;i++){const v=i/n,d=Math.sin(v*Math.PI)*5*(1-Math.min(1,q*q));g.save();g.translate(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v+d);g.rotate(w);
    if(i%2){g.fillStyle=F[2];g.fillRect(-4*dick,-1.6*dick,8*dick,3.2*dick);g.fillStyle=F[1];g.fillRect(-3.4*dick,-.8*dick,6.8*dick,1.4*dick)}
    else{for(const[c,lw]of[[F[2],3.4],[F[0],1.8]]){g.strokeStyle=c;g.lineWidth=lw*dick;g.beginPath();g.ellipse(0,0,3.6*dick,2.4*dick,0,0,7);g.stroke()}g.fillStyle='#ffffff';g.fillRect(-1.5*dick,-2.8*dick,2*dick,dick)}g.restore()}}
// Geisterhirsch im Galopp, läuft nach links; Mitte des Rumpfes auf x/y
function kuHirsch(x,y,s,ph,a){g.save();g.translate(x,y);g.scale(s,s);const lauf=Math.sin(ph),P=(p,c)=>ulVieleck(p,c);
  for(const[d,c,al]of[[1.6,'#6ae08a',.35],[0,'#e4ffd8',.92]]){g.globalAlpha=a*al;g.lineCap='round';g.strokeStyle=c;
    for(const[X,f,v]of[[-11,lauf,1],[-7,-lauf,1],[11,-lauf,-1],[15,lauf,-1]]){g.lineWidth=2.4+d;g.beginPath();g.moveTo(X,4);g.lineTo(X+f*7,12);g.lineTo(X+f*9-v*(1+f)*2,21);g.stroke()}
    P([[-15-d,-5],[-6,-9-d],[8,-7-d],[18+d,-7],[19+d,2],[12,7+d],[-4,5+d],[-13,7+d],[-17-d,1]],c);
    P([[-12,-7],[-20-d,-21-d],[-15,-24-d],[-6,-9]],c);P([[-15,-25-d],[-22,-24-d],[-32-d,-17],[-30,-14+d],[-21,-16+d],[-15,-18]],c);P([[-14,-24],[-8,-28-d],[-12,-21]],c);P([[18,-7],[23+d,-11-d],[21,-4]],c);
    g.lineWidth=1.8+d;for(const v of[0,5]){g.beginPath();g.moveTo(-17+v,-25);g.quadraticCurveTo(-12+v,-34,-19+v,-44);g.moveTo(-15+v,-32);g.lineTo(-23+v,-37);g.moveTo(-15+v,-37);g.lineTo(-9+v,-43);g.moveTo(-14.6+v,-30);g.lineTo(-8+v,-34);g.stroke()}}
  g.globalAlpha=a;g.fillStyle='#2a7a4a';g.fillRect(-25,-20,2,2);g.restore()}
// Rabe im Flug nach links, f = Flügelschlag
function kuRabe(x,y,s,f,a){g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=a;const h=Math.sin(f)*9;
  for(const[d,c]of[[1,'#8a70d0'],[0,'#0c0616']]){ulVieleck([[-3,-1-d],[2,-h-1-d],[12+d,-h*1.25-2],[9,-h*.5+2],[4,2+d]],c);ulVieleck([[-3,0],[0,-h*.7-d],[-8-d,-h*1.1-3],[-6,-h*.3]],c);ulVieleck([[-8-d,-1],[-5,-3-d],[4,-2],[13+d,1],[4,3+d],[-4,2+d]],c);ulVieleck([[-7,-2],[-12-d,0],[-7,1]],d?c:'#c8a040')}
  g.fillStyle='#ff5a6a';g.fillRect(-6,-2,1,1);g.restore()}
// Glocke mit Mündung auf y
function kuGlocke(x,y,s,w,a){g.save();g.translate(x,y-44*s);g.rotate(w);g.scale(s,s);g.globalAlpha=a;
  ulVieleck([[-5,-3],[5,-3],[14,6],[17,28],[26,42],[-26,42],[-17,28],[-14,6]],'#4a2806');ulVieleck([[-4,-1.6],[4,-1.6],[12.4,7],[15.4,28.6],[23.4,40.6],[-23.4,40.6],[-15.4,28.6],[-12.4,7]],'#e8a828');
  ulVieleck([[2,-1.6],[4,-1.6],[12.4,7],[15.4,28.6],[23.4,40.6],[12,40.6],[8,26],[7,8]],'#a86414');ulVieleck([[-6,3],[-2,2],[-6,14],[-8,34],[-15,38],[-11,26]],'#fff4c0');
  for(const Y of[12,33]){g.fillStyle='#7a4408';g.fillRect(-15-(Y>20?3:0),Y,30+(Y>20?6:0),1.6)}g.save();g.translate(0,22);g.scale(.62,.62);tkSonnenwappen('#fff0a0','#a86414')();g.restore();
  g.strokeStyle='#4a2806';g.lineWidth=2.6;g.beginPath();g.arc(0,-6,4,0,7);g.stroke();g.restore()}
// Schattengestalt eines Helden, blickt nach rechts, wenn um=1
function kuDoppel(u,x,y,pose,um,a,tint,rot=0){drawActor({...hfFein(lookOf(u)),pose,fr:0,eye:'open',seal:false,...(pose==='strike'&&seHaelt(u)?{wa:SE_SCHWUNG[4]}:{})},x-12,y-32,1,{hd:1,flip:!!um,tint,alpha:a},rot)}
// Splitter des zerbrochenen Siegels
function kuScherbe(x,y,w,s,a){g.save();g.translate(x,y);g.rotate(w);g.scale(s,s);g.globalAlpha=a;ulVieleck([[-7,-4],[8,-1],[-3,6]],'#6a4408');ulVieleck([[-5.4,-3],[5.8,-.8],[-2.6,4.4]],'#e8b030');ulVieleck([[-5.4,-3],[5.8,-.8],[-3.6,.6]],'#fff0a0');g.restore()}
const KU_WEISSFEUER=['#e8a040','#fff0b0','#ffffff'];

/* ---------- Bilder ---------- */
Object.assign(TK,{
  /* ----- Cassian: der Speer selbst fliegt in kuFlug, hier stehen die Einschläge ----- */
  speerwurf:{trifft(t,x,y,n,z){const c=kuFarbe(lookOf(z.u).w||EQ.hauptmannsspeer.v);for(let i=0;i<3;i++)tkBild(400,k=>{g.globalAlpha=1-k;g.strokeStyle=i?c:'#ffffff';g.lineWidth=2.6*(1-k)+.4;g.beginPath();g.ellipse(x+14+i*13+k*8,y-i*2,3+k*4,(8+k*15)*(1-i*.2),0,0,7);g.stroke()},{hell:1,warten:i*45});
    tkStern(x,y,38,c,8,420);tkGlanz(x,y,34,c,380,.5);tkFunken(x-4,y,24,['#ffffff',c,'#ffe9a0'],{ang:Math.PI,spread:.7,vmin:70,vmax:230,g:70})}},
  speerflug:{start(){tkGrund('#101a3c',.4,1900)},trifft(t,x,y,n,z){const c=kuFarbe(lookOf({...z.u,ohneW:0}).w||{}),r=n>=z.ts.length;tkHieb(x,y,r?.25:-.05,r?30:46,c,r?3.4:5,400);if(r)tkBogen(x,y,20+t.s*3,-2.6,2.2,7,c,360);else tkRing(x,y,30,'#ffffff',380,1,3);
    tkStern(x,y,28,c,6,360);tkFunken(x,y,16,['#ffffff',c],{ang:r?0:Math.PI,spread:.8,vmin:60,vmax:200,g:60})}},
  himmelsspeer:{// oben: der Speer ist im Himmel verschwunden, das Ziel leuchtet auf
    oben(t,x,f){tkGrund('#060c2c',.8,2000);tkGlanz(x+20,0,60,'#bfe0ff',520,.8);tkBild(1500,k=>{const a=ulA(k,.15,.3);for(let j=0;j<2;j++)for(let i=0;i<26;i++)ulKreis(i*18-64+j*9+Math.sin(now/300+i)*3,[8,-3][j]+(i*7%5),[14,17][j],['#1c2850','#3a4c84'][j],a)},{hinten:1});
      tkBild(800,k=>{const r=(46-30*EASE.o(k))+t.s*4,a=ulA(k,.2,.12);g.strokeStyle='#bfe0ff';g.lineWidth=2;for(const[q,al]of[[1,.9],[.6,.5]]){g.globalAlpha=a*al;g.beginPath();g.ellipse(x,f,r*q,r*q*.32,0,0,7);g.stroke()}g.globalAlpha=a*.28;ulVieleck([[x-3+30,-10],[x+3+30,-10],[x+r*.5,f],[x-r*.5,f]],'#bfe0ff')},{hell:1})},
    trifft(t,x,y,n){const f=eF(t)[1];if(n){tkBlitz(x+rnd(-20,20),f-60,x,f,'#9ac8ff',320,1.8);tkRing(x,f,30,'#9ac8ff',480,.32,3);tkFunken(x,f-6,14,['#ffffff','#9ac8ff'],{vmax:150,ang:-Math.PI/2,spread:1.1,g:220});return}
      ulSaeule(x,f-2,16+t.s*5,'#dff0ff','#5a90ff',900,.9);for(const d of[-22,0,24])tkBlitz(x+d*1.8,0,x+d*.3,f,'#8ab8ff',380,2.6);ulRisse(x,f,1300,'#9ac8ff',13,96);tkRing(x,f,110,'#cfe8ff',760,.32,7);tkRing(x,f,70,'#8ab8ff',620,.32,5,90);
      tkStern(x,f-16,60,'#dff0ff',12,560);tkSplitter(x,f-4,26,['#4a4a5a','#8a8aa0','#dff0ff'],1.4);for(const v of[-1,1])ulFels(x+v*(11*t.s+8),f+3,18+t.s*4,6,900,v>0)}},
  /* ----- Kael ----- */
  sonnenkreuz:{anlauf:z=>{tkMit(z.u,'#ffd050');tkGrund('#4a1c04',.5,1700)},trifft(t,x,y,n){const f=eF(t)[1],L=30+t.s*8;if(!n){tkHieb(x,y,Math.PI/2,L,'#ffc030',7,1000);tkFunken(x,y,16,GOLD,{vmax:120,g:60});return}
      tkHieb(x,y-6,0,L,'#ffc030',7,760);
      // Das Kreuz glüht auf und bricht in vier Strahlen auseinander
      tkBild(820,k=>{const a=ulA(k,.1,.5),q=EASE.o(ulK(k,.12,.5));for(let i=0;i<4;i++){const w=i*Math.PI/2,l=L*.7+q*52;for(const[b,c,al]of[[9,'#ff9a30',.3],[5,'#ffd050',.7],[2,'#ffffff',1]]){g.globalAlpha=a*al;ulVieleck([[x+Math.cos(w+1.57)*b,y-6+Math.sin(w+1.57)*b],[x+Math.cos(w)*l,y-6+Math.sin(w)*l],[x-Math.cos(w+1.57)*b,y-6-Math.sin(w+1.57)*b]],c)}}g.save();g.translate(x,y-6);g.rotate(k);g.globalAlpha=a;tkSonnenwappen('#fff0a0','#ff9a30')();g.restore()},{hell:1});
      tkRing(x,f,54,'#ffc040',620,.32,5);tkGlanz(x,y,54,'#ffd050',560,.6);tkFunken(x,y,30,GOLD,{vmin:60,vmax:200,g:60})}},
  goldketten:{col:'#ffd050',z:8,vor(z){tkGrund('#3a1c04',.6,1900);z.ts.forEach((t,i)=>{const[x,f]=eF(t),y=eC(t)[1],h=14*t.s,b=12*t.s;ulBannkreis(x,f,18+t.s*6,'#ffc040',1500,8);
      tkBild(1450-i*60,k=>{const q=EASE.o(ulK(k,.02,.26)),zu=ulK(k,.3,.42),a=1-ulK(k,.86,1);g.globalAlpha=a;for(const v of[-1,1]){kuKette([x+v*(b+20),f+2],[x-v*b*.55,y-h*.7],q,GOLD.concat(),.8);kuKette([x+v*(b+16),y-h-14],[x-v*b*.6,y+h*.7],q,['#ffd050','#fff4c0','#8a4a08'],.8)}
        if(zu>0)for(const d of[-.35,.25]){g.save();g.beginPath();g.rect(x-b*1.2,y+d*h-3,b*2.4,14);g.clip();g.globalAlpha=a*zu;const R=b*(1.35-.35*zu);for(let j=0;j<=10;j++){const w=j/10*Math.PI,X=x-Math.cos(w)*R,Y=y+d*h+Math.sin(w)*5;ulKreis(X,Y,2.8,'#8a4a08',a*zu);ulKreis(X,Y,1.9,j%2?'#ffd050':'#fff4c0',a*zu)}g.restore()}},{warten:i*60})});return 460},
    trifft(t,x,y){tkGlanz(x,y,36,'#ffd050',460,.6);tkStern(x,y,30,'#ffe07a',8,420);tkFunken(x,y,20,GOLD,{vmin:40,vmax:150,g:80})}},
  /* ----- Kael beim Alten Kreis ----- */
  hornissen:{col:'#e8c040',z:6,vor(z){const a=pC(z.u),b=eC(z.t),P=tkRnd(34,()=>[rnd(0,7),rnd(5,20),rnd(.7,1.5),rnd(0,.22),rnd(-16,16)]);
      tkBild(1500,k=>{for(const[p,r,v,d,h]of P){const q=EASE.io(ulK(k,d*.6,d*.6+.26)),aus=ulK(k,.8,1),w=p+now/90*v,X=a[0]-12+(b[0]-a[0]+12)*q+Math.cos(w)*r*(.6+q*.6)*(1+aus*2),Y=a[1]-10+(b[1]-a[1]+10)*q+Math.sin(w*1.3)*r*(.6+q*.5)+h*Math.sin(q*Math.PI)-aus*30,x=Math.round(X),y=Math.round(Y);
        g.globalAlpha=ulA(k,.08,.18);g.fillStyle='#f0f8ff';if(Math.floor(now/40+p)%2){g.fillRect(x,y-3,2,2)}else g.fillRect(x+1,y-2,3,1);g.fillStyle='#1a1006';g.fillRect(x-2,y-1,6,3);g.fillStyle='#ffc820';g.fillRect(x-1,y-1,1,3);g.fillRect(x+1,y-1,1,3);g.fillStyle='#ff5a2a';g.fillRect(x-2,y,1,1)}});return 420},
    trifft(t,x,y,n){const X=x+[-8,9,-3,6,0][n%5]*t.s*.7,Y=y+[-9,-2,7,10,0][n%5]*t.s*.7;tkStern(X,Y,15,'#ffe060',4,280);tkRing(X,Y,11,'#ffc820',260,1,2);tkFunken(X,Y,6,['#b0ff5a','#ffe060'],{vmax:90,g:120})}},
  hirschruf:{col:'#a8e07a',z:9,vor(z){tkGrund('#04200c',.68,2300);const[mx,my]=ulMitte(z.ts);tkBild(1300,k=>{const q=EASE.l(k),x=W+46-q*(W+130),y=my-34-Math.abs(Math.sin(k*13))*9;for(let i=4;i>0;i--)kuHirsch(x+i*17,y+i,1.45,k*30-i*.5,.1*(5-i)*ulA(k,.1,.1));tkSchein(x,y,62,'#7af08a',.5);kuHirsch(x,y,1.45,k*30,1);
        if(Math.random()<.8)tkFunken(x+20,my+rnd(-6,6),2,['#a8ff8a','#e4ffd8','#5ac06a'],{vmax:50,vy:-30,g:-10,sz:2})});
      const L=tkRnd(24,()=>[rnd(0,220),rnd(0,.6),rnd(0,6)]);tkBild(1900,k=>{for(const[X,d,p]of L){const q=(k-d)/.4;if(q<0||q>1)continue;g.save();g.globalAlpha=Math.sin(q*Math.PI);g.translate(X-q*50,40+q*130);g.rotate(q*7+p);ulVieleck([[-4,0],[0,-2],[4,0],[0,2]],p>3?'#8ad85a':'#d8f0a0');g.restore()}});return 520},
    trifft(t,x,y){const f=eF(t)[1];tkStern(x,y,36,'#c8ffb0',8,440);tkHieb(x,y,.18,42,'#8af0a0',5,420);tkRing(x,f,42,'#a8e07a',560,.32,4);tkSplitter(x,f-4,12,['#8ad85a','#d8f0a0','#6a4a2a'],1);tkSpaeter(150,()=>{for(const m of alivePa()){const p=pC(m);tkRing(p[0],p[1]+16,24,'#a8e07a',600,.32,2)}})}},
  /* ----- Kael bei der Letzten Dämmerung ----- */
  schattenbild:{anlauf(z){tkGrund('#06031a',.7,1900);const u=z.u,t=z.t,[a,b]=pF(u),[x,f]=eF(t),X=x-t.s*13-9;
      // Der Schatten gleitet am Boden voraus und richtet sich hinter dem Gegner auf
      tkBild(560,k=>{const q=EASE.io(k);g.globalAlpha=.85;g.fillStyle='#0a0418';g.beginPath();g.ellipse(a+(X-a)*q,b+(f-b)*q+2,16,4,0,0,7);g.fill();g.globalAlpha=.6;g.strokeStyle='#8a5ad0';g.lineWidth=1;g.stroke()},{hinten:1});
      tkBild(1150,k=>{const q=EASE.o(ulK(k,0,.22)),aus=ulK(k,.78,1),s=k>.42&&k<.8;g.save();g.beginPath();g.rect(X-60,f+2-44*q,130,44*q+6);g.clip();const vor=s?Math.sin(ulK(k,.42,.8)*Math.PI)*7:0,p=s?'strike':k>.26?'wind':'idle';for(const[d,c,al]of[[-1.4,'#8a5ad0',.5],[1.4,'#8a5ad0',.5],[0,'#120824',.95]])kuDoppel(u,X+vor+d,f,p,1,al*(1-aus),c);g.globalAlpha=1-aus;g.fillStyle='#e0c8ff';g.fillRect(Math.round(X+vor+2),Math.round(f-23),2,1);g.fillRect(Math.round(X+vor+5),Math.round(f-23),2,1);g.restore()},{warten:460})},
    trifft(t,x,y,n){if(!n){tkBogen(x+4,y,25,-2.3,1.1,9,'#a890ff',400);tkFunken(x,y,14,MONDF,{vmax:130});return}tkBogen(x-4,y,30,-.8,-4.2,14,'#5a2ab0',540);tkHieb(x,y,.8,40,'#c8a8ff',5,480,40);tkWolke(x,y,15+t.s*4,['#08030f','#2a1650','#7a58c0'],820,8);tkStern(x,y,40,'#a070ff',6,460);tkFunken(x,y,24,['#1a0e30','#8a5ad0','#ece8ff'],{vmax:170,g:30})}},
  sichelregen:{col:'#a890ff',z:7,vor(z){tkGrund('#06042a',.72,2200);tkBild(2100,k=>ulSternhimmel(ulA(k,.2,.3)),{hinten:1});const F=(X,Y,r,w,ms)=>tkBild(ms,k=>{const q=Math.min(1,k/.4),x=X+(1-q)*76,y=Y-(1-q)*180,a=1-ulK(k,.65,1);if(q<1){g.globalAlpha=.3;ulVieleck([[x-r*.6,y],[x+r*.6,y],[x+34,y-74]],'#8a70f0')}g.globalAlpha=a;ulSichel(x,y,r+1.4,q<1?now/50+w:w,'#3a2090');ulSichel(x,y,r,q<1?now/50+w:w,'#ece8ff')});
      for(let i=0;i<16;i++)tkSpaeter(i*62,()=>F(rnd(12,190),rnd(98,170),rnd(6,10),rnd(1.2,2),820));for(let j=0;j<2;j++)z.ts.forEach((t,i)=>tkSpaeter(130+j*340+i*60,()=>{const[x,y]=eC(t);F(x+(j?5:-5),y,13+t.s*2,j?.6:2.4,900)}));return 430},
    trifft(t,x,y,n){tkHieb(x,y,n%2?.8:-.8,32,'#c8b0ff',4.4,420);tkRing(x,eF(t)[1],34,'#a890ff',520,.32,3);tkFunken(x,y,16,MONDF,{vmin:40,vmax:160,g:60})}},
  /* ----- Lyra ----- */
  lichtpfeile:{col:'#cfe8ff',z:5,vor(z){const[x,y]=pC(z.u);tkGrund('#0c1c48',.45,2000);
      // Fünf Pfeile stehen als Fächer über Lyra und fliegen einer nach dem anderen los
      tkBild(1600,k=>{const weg=z.n+(z.los||0);for(let i=0;i<5;i++){if(i<weg)continue;const w=Math.PI+(i-2)*.34,q=EASE.o(ulK(k,i*.03,i*.03+.14)),r=26+Math.sin(now/120+i)*1.5;g.globalAlpha=q*(1-ulK(k,.92,1));tkSpeer(x-4+Math.cos(w)*r*q,y-20+Math.sin(w)*r*q-4,w,17,['#8ac8ff','#ffffff'],1.9)}},{});return 260},
    orb(a,b,q){const z=tkAn();if(z&&z.los!==1&&q<.5)z.los=1;const s=z?[26,-14,38,6,-24][z.n%5]:20,A=[a[0]-22,a[1]-24],[x,y]=tkFlug(A,b,q,s);tkSchweif(A,b,q,s,3.2,['#ffffff','#bfe4ff','#6ab0ff']);tkSpeer(x,y,tkWinkel(A,b,Math.min(.97,q),s),22,['#8ac8ff','#ffffff'],2.4)},
    trifft(t,x,y,n,z){z.los=0;tkStern(x,y,24,'#dff0ff',6,340);tkRing(x,y,18,'#8ac8ff',320,1,2.4);tkFunken(x,y,12,['#ffffff','#bfe4ff','#8ac0ff'],{ang:Math.PI,spread:.9,vmax:150,g:30})}},
  eisblumen:{col:'#a0e8ff',z:6,vor(z){tkGrund('#062848',.6,2000);z.ts.forEach((t,i)=>{const[x,f]=eF(t),R=20+t.s*8;tkRing(x,f,R*1.3,'#bff0ff',700,.32,3,i*70);
      for(const vorn of[0,1])tkBild(1000,k=>{const q=EASE.o(ulK(k,0,.42)),zu=1-.25*ulK(k,.42,.6),a=1-ulK(k,.88,1);for(const[n,l,h,c,d]of[[9,1,.62,'#2a78b8','#7cc8f0'],[7,.66,.95,'#6ac0ec','#e8faff']])for(let j=0;j<n;j++){const w=j/n*Math.PI*2+(l<1?.4:0)+.2,s=Math.sin(w);if((s>.05)!==!!vorn)continue;const X=x+Math.cos(w)*R*l*q*zu,Y=f+s*R*l*.36*q-R*h*q*.8,b=5.6*q;
          g.globalAlpha=a*.92;ulVieleck([[x+Math.cos(w-.5)*3,f+s*2],[(x+X)/2+Math.cos(w-1.57)*b,(f+Y)/2+2],[X,Y],[(x+X)/2+Math.cos(w+1.57)*b,(f+Y)/2+2],[x+Math.cos(w+.5)*3,f+s*2]],c);ulVieleck([[x,f+s*2],[(x+X)/2+Math.cos(w-1.57)*b*.5,(f+Y)/2+1],[X,Y]],d)}},{hinten:!vorn,warten:i*70})});return 560},
    trifft(t,x,y){const f=eF(t)[1];tkSplitter(x,f-14,22,['#e8faff','#7cc8f0','#ffffff','#4a9ad8'],1.2);tkGlanz(x,f-12,42,'#a0e8ff',460,.6);tkRing(x,f,48,'#cff4ff',600,.32,4);for(let i=0;i<5;i++){const w=rnd(3.4,6),r=rnd(24,46);tkBild(900,k=>tkSchneeflocke(x+Math.cos(w)*r*EASE.o(k),f-14+Math.sin(w)*r*EASE.o(k)+k*k*20,4.6,1-k,w+k*4))}}},
  /* ----- Ivette ----- */
  heiligeflamme:{col:'#fff4d0',z:8,vor(z){const t=z.t;if(!t)return;const[x,f]=eF(t),R=16+t.s*6;tkGrund('#3a2a10',.6,1800);ulBannkreis(x,f,R*1.5,'#ffe9a0',1500,8);tkBild(520,k=>{for(let i=0;i<8;i++){const w=i*Math.PI/4+k*5,r=R*(1.7-1.4*EASE.i(k)),X=x+Math.cos(w)*r,Y=f+Math.sin(w)*r*.34;g.globalAlpha=ulA(k,.2,.1);ulFlamme(X,Y,3.6,11,KU_WEISSFEUER,i)}});return 420},
    trifft(t,x,y){const f=eF(t)[1],h=(f-y)*2+40;ulSaeule(x,f-2,13+t.s*5,'#fffbe8','#ffd060',900,.8);tkFeuer(x,f+3,12+t.s*5,h,1000,KU_WEISSFEUER);for(const v of[-1,1])tkFeuer(x+v*t.s*9,f+3,7+t.s*2,h*.55,900,KU_WEISSFEUER,60);
      tkBild(1000,k=>{for(let i=0;i<22;i++){const q=(k*1.4+i/22)%1,w=i*.7+q*10;g.globalAlpha=(1-q)*ulA(k,.1,.3);g.fillStyle=i%3?'#ffe9a0':'#ffffff';g.fillRect(Math.round(x+Math.cos(w)*(16+t.s*4)*(1-q*.5)),Math.round(f-q*h+Math.sin(w)*4),2,3)}},{hell:1});tkRing(x,f,56,'#ffe9a0',700,.32,5);tkStern(x,y,44,'#fff4d0',8,520)}},
  glockenschlag:{col:'#ffd880',z:8,vor(z){const[mx,my]=ulMitte(z.ts),y=my-4;tkGrund('#2a1804',.68,2300);tkBild(420,k=>{g.globalAlpha=.4*k;g.fillStyle='#0c0602';g.beginPath();g.ellipse(mx,y+4,56*k,14*k,0,0,7);g.fill()},{hinten:1});
      tkBild(1700,k=>{const q=EASE.i(ulK(k,0,.24)),st=ulK(k,.24,1),h=k<.24?0:Math.abs(Math.sin(st*9))*7*(1-st);kuGlocke(mx,y+8-(1-q)*210-h,1.75,st?Math.sin(st*26)*.09*(1-st):0,.88*(1-ulK(k,.72,.95)))});
      tkSpaeter(410,()=>{for(let i=0;i<4;i++)tkBild(760,k=>{for(const[l,c,al]of[[9,'#ffb040',.22],[3,'#ffe9a0',.85],[1,'#ffffff',1]]){g.globalAlpha=(1-k)*al;g.strokeStyle=c;g.lineWidth=l*(1-k)+.3;g.beginPath();g.ellipse(mx,y-30,24+EASE.o(k)*150,(24+EASE.o(k)*150)*.62,0,0,7);g.stroke()}},{hell:1,warten:i*150});ulRisse(mx,y+6,1100,'#ffc050',12,110);tkRing(mx,y+6,130,'#ffe0a0',760,.32,6);sfx('lvl')});return 420},
    trifft(t,x,y){const f=eF(t)[1];tkStern(x,y,32,'#ffe9a0',8,440);tkSplitter(x,f-4,12,['#8a7050','#ffd880','#5a4a3a'],1);tkFunken(x,f-6,16,GOLD,{ang:-Math.PI/2,spread:1.2,vmin:50,vmax:170,g:200})}},
  /* ----- Brann ----- */
  helmspalter:{anlauf(z){tkMit(z.u,'#ff9a50');const[x,y]=eC(z.t),s=1.1+z.t.s*.3;
      // Eine riesige Geisteraxt fällt mit ihm herab
      tkBild(980,k=>{const q=EASE.i(ulK(k,.46,.64)),a=ulA(ulK(k,.2,1),.25,.4),zeig=(w,al)=>{g.save();g.translate(x+30,y-4);g.rotate(w);g.scale(s,s);g.globalAlpha=a*al;g.fillStyle='#3a1a0c';g.fillRect(-52,-2.6,58,5.2);g.fillStyle='#c87a3a';g.fillRect(-51,-1.6,56,1.6);
          for(const[d,c]of[[1.6,'#5a1e08'],[0,'#ff9a40'],[-2.6,'#ffe0b0']])ulVieleck([[-36+d,-3],[-33+d,6],[-24+d*1.5,17+d],[-32,22+d],[-41,23.5+d],[-51,22+d],[-59-d*1.5,16+d],[-50-d,6],[-47-d,-3]],c);ulVieleck([[-24,17],[-32,22],[-41,23.5],[-51,22],[-59,16],[-50,18.5],[-41,19.5],[-32,18.5]],'#ffffff');g.restore()};
        if(q>0&&q<1)for(const v of[.45,.3,.15])zeig(1.55-q*1.7+v,.25);zeig(1.55-q*1.7,.92)})},
    trifft(t,x,y){const f=eF(t)[1];tkHieb(x,y,Math.PI/2,46+t.s*6,'#ffb060',9,620);ulRisse(x,f,1000,'#ff9a40',11,72);tkRing(x,f,66,'#ffd080',640,.32,6);tkStern(x,y,44,'#ffd0a0',8,440);
      // Die Rüstung bricht: ein Schild zerspringt in zwei Hälften
      tkBild(900,k=>{const q=EASE.o(ulK(k,.12,.7)),a=ulA(k,.08,.4);for(const v of[-1,1]){g.save();g.translate(x+v*q*17,y-t.s*8+q*q*16);g.rotate(v*q*.7);g.globalAlpha=a;ulVieleck([[0,-13],[v*11,-10],[v*11,2],[v*7,9],[0,15],[v*3,7],[-v*2,1],[v*3,-5]],'#2a1a14');ulVieleck([[v,-11],[v*9.4,-8.6],[v*9.4,1.4],[v*6,7.6],[v,12],[v*4,6],[-v*.6,1],[v*4.4,-5]],v<0?'#e0d0c0':'#a89080');g.restore()}});tkSplitter(x,y,20,['#c0a890','#8a6a4a','#ffd0a0'],1.2)}},
  glutspalte:{start(){tkGrund('#2a0a04',.6,2300)},spalt(u,ts){const[a,b]=pF(u),x0=a+(u.ox||0)-16,[mx,my]=ulMitte(ts),E=[Math.max(0,Math.min(...ts.map(t=>eF(t)[0]))-26),my],N=16,P=tkRnd(N+1,i=>[x0+(E[0]-x0)*i/N,b+(E[1]-b)*i/N+(i&&i<N?rnd(-7,7):0)]);
      tkBild(1700,k=>{const q=EASE.o(ulK(k,0,.24)),a=1-ulK(k,.72,1),n=Math.max(2,Math.ceil(N*q)+1);for(const[w,c]of[[9,'#1a0604'],[6.4,'#c8300c'],[4,'#ff8a20'],[1.6,'#fff0a0']]){const A=[],I=[];for(let i=0;i<n&&i<=N;i++){const s=w*Math.sin(Math.PI*Math.min(1,(i+.6)/(N+1)))*(.8+.2*Math.sin(now/90+i));A.push([P[i][0],P[i][1]-s*.6]);I.unshift([P[i][0],P[i][1]+s*.6])}g.globalAlpha=a;ulVieleck(A.concat(I),c)}},{hinten:1});
      tkStern(x0,b-4,34,'#ffb060',8,380);for(let i=2;i<N;i+=2)tkSpaeter(i*22,()=>{tkFeuer(P[i][0],P[i][1]+2,5,rnd(14,24),700);tkFunken(P[i][0],P[i][1]-4,5,['#ff8a40','#ffd060'],{ang:-Math.PI/2,spread:.7,vmin:50,vmax:150,g:220})})},
    trifft(t,x,y){const f=eF(t)[1],h=(f-y)*2+34;tkBild(820,k=>{const q=EASE.o(ulK(k,0,.2)),a=1-ulK(k,.55,1);for(const[b,c]of[[10,'#c8300c'],[7,'#ff8a20'],[3,'#fff0a0']]){const B_=b+t.s*3*(b/10);g.globalAlpha=a*.92;ulVieleck([[x-B_*1.3,f+3],[x-B_*.7,f-h*q*.6],[x-B_*1.1+Math.sin(now/50)*2,f-h*q],[x,f-h*q*1.12],[x+B_*1.1+Math.sin(now/60)*2,f-h*q*.96],[x+B_*.7,f-h*q*.6],[x+B_*1.3,f+3]],c);ulKreis(x+Math.sin(now/45)*2,f-h*q*1.02,B_*1.15,c,a*.92);ulKreis(x-B_*.9,f-h*q*.94,B_*.6,c,a*.92);ulKreis(x+B_,f-h*q*.9,B_*.55,c,a*.92)}});
      const L=tkRnd(9,()=>[rnd(-50,50),rnd(-150,-80),rnd(2,4)]);tkBild(900,k=>{const s=k*.9;for(const[vx,vy,r]of L){const X=x+vx*s,Y=f-h*.6+vy*s+230*s*s;ulKreis(X,Y,r+1,'#c8300c',1-ulK(k,.7,1));ulKreis(X,Y,r*.6,'#ffd060',1-ulK(k,.7,1))}});tkRing(x,f,44,'#ff9a30',600,.32,4);tkGlanz(x,y,46,'#ff8a20',520,.6)}},
  /* ----- Morla ----- */
  irrlichter:{col:'#7affd0',z:5,vor(z){const[x,y]=pC(z.u);tkGrund('#04201c',.6,2300);tkBild(1900,k=>{for(let i=z.n+(z.los||0);i<6;i++){const w=i*1.05+now/420,q=EASE.o(ulK(k,0,.15)),X=x-4+Math.cos(w)*24*q,Y=y-12+Math.sin(w)*13*q;tkSchein(X,Y,9,'#5affc8',.8*q);ulKreis(X,Y,3,'#eafff8',q)}},{hell:1});return 240},
    orb(a,b,q){const z=tkAn();if(z&&!z.los)z.los=1;const s=z?[40,-22,26,54,-10,16][z.n%6]:20,[x,y0]=tkFlug([a[0]-14,a[1]-12],b,q,s),y=y0+Math.sin(q*14)*4;tkSchweif([a[0]-14,a[1]-12],b,q,s,5,['#dffff4','#5affc8','#1a9a8a']);
      g.globalAlpha=1;ulVieleck([[x-5,y+1],[x-3,y-5],[x+Math.sin(now/50)*2,y-12],[x+3,y-5],[x+5,y+1],[x,y+6]],'#3ae0b0');ulKreis(x,y,4,'#eafff8',1);g.fillStyle='#0a4a40';g.fillRect(Math.round(x)-3,Math.round(y)-1,2,2);g.fillRect(Math.round(x)+1,Math.round(y)-1,2,2);g.fillRect(Math.round(x)-1,Math.round(y)+2,2,1)},
    trifft(t,x,y,n,z){z.los=0;tkFeuer(x+rnd(-6,6),y+12,7,26,520,['#0a6a5a','#3ae0b0','#eafff8']);tkRing(x,y,20,'#7affd0',340,1,2.4);tkFunken(x,y,12,['#eafff8','#7affd0','#2ab090'],{vmax:120,vy:-30,g:-30})}},
  rabenschwarm:{col:'#8a70c0',z:6,vor(z){tkGrund('#5a4488',.62,2300);const V=tkRnd(38,i=>[rnd(0,.42),rnd(20,170),rnd(.8,1.7),rnd(0,6),rnd(-30,30)]).sort((a,b)=>a[2]-b[2]);tkBild(1900,k=>{for(const[d,y,s,p,h]of V){const q=(k-d)/.5;if(q<0||q>1)continue;kuRabe(W+24-q*(W+70),y+Math.sin(q*Math.PI)*h,s,now/55+p,ulA(q,.05,.08))}});
      z.ts.forEach((t,i)=>{const[x,y]=eC(t);tkBild(1150,k=>{for(let j=0;j<5;j++){const w=now/150+j*1.26,r=16+t.s*7;if(j%2)kuRabe(x+Math.cos(w)*r,y+Math.sin(w)*r*.6,1,now/45+j,ulA(k,.15,.25))}},{warten:420+i*60})});return 620},
    trifft(t,x,y,n){tkKralle(x,y,1.1+t.s*.08,'#a080e0',n%2?-1:1,460);tkHieb(x,y-4,.4,26,'#c8b0ff',3,360,70);const F=tkRnd(8,()=>[rnd(-26,26),rnd(0,6),rnd(-14,8)]);tkBild(1200,k=>{for(const[d,p,h]of F){g.save();g.globalAlpha=1-ulK(k,.6,1);g.translate(x+d*EASE.o(k)+Math.sin(k*7+p)*4,y+h+k*34);g.rotate(p+k*3);ulVieleck([[0,-6],[2.4,0],[0,6],[-2,0]],'#6a4ab0');ulVieleck([[0,-5],[1.6,0],[0,5],[-1.2,0]],'#140c22');g.restore()}})}},
  /* ----- Sigrun ----- */
  sturmtanz:{start(){tkGrund('#0c2440',.5,1700)},trifft(t,x,y,n){const v=n%2?-1:1,c=['#8ad0ff','#a8e0ff','#cfe8ff','#ffffff'][n%4];tkHieb(x,y,v*[.5,.35,1,.05][n%4],40+n*4,c,4+n*.8,460);tkBogen(x,y,22+n*3,v>0?-2.4:-.7,v>0?1.2:-4.3,7,c,360);
      g.save();tkBild(520,k=>{g.strokeStyle='#d8f0ff';for(let i=0;i<5;i++){const r=14+i*6+k*20;g.globalAlpha=(1-k)*.55;g.lineWidth=1.4;g.beginPath();g.ellipse(x,y+10-i*8,r,r*.3,0,k*9*v+i,k*9*v+i+2.4);g.stroke()}},{hell:1});g.restore();if(n===3){tkStern(x,y,48,'#dff4ff',10,500);tkRing(x,y,46,'#8ad0ff',480,1,4)}tkFunken(x,y,14,['#ffffff','#cfe8ff','#8ad0ff'],{vmin:50,vmax:180,g:30})}},
  donnerhieb:{start(){tkGrund('#060a24',.75,2300);tkBild(2200,k=>{const a=ulA(k,.12,.25);for(let j=0;j<2;j++)for(let i=0;i<26;i++)ulKreis(i*18-64+j*9+Math.sin(now/350+i)*3,[12,0][j]+(i*7%6),[15,18][j],['#141c3c','#2c3868'][j],a)},{hinten:1})},
    fang(u){const[x,y]=pC(u),X=x-8,Y=y-26;for(let i=0;i<4;i++)tkSpaeter(i*85,()=>tkBlitz(X+rnd(-26,26),-6,X,Y,'#8ab8ff',260,2.8));tkGlanz(X,Y,46,'#bfe0ff',620,.8);tkBild(900,k=>{const[a,b]=pC(u);for(let i=0;i<7;i++){const w=rnd(0,7),r=rnd(10,24);g.globalAlpha=ulA(k,.1,.2);g.strokeStyle=i%2?'#ffffff':'#8ab8ff';g.lineWidth=1;g.beginPath();g.moveTo(a-6,b-12);g.lineTo(a-6+Math.cos(w)*r*.6+rnd(-3,3),b-12+Math.sin(w)*r*.6);g.lineTo(a-6+Math.cos(w)*r,b-12+Math.sin(w)*r);g.stroke()}},{hell:1,warten:120})},
    // Der Blitz läuft vom Schwert über den Boden zu jedem Gegner
    boden(u,ts){const[a,b]=pF(u),x=a+(u.ox||0)-18;tkStern(x,b-2,44,'#dff0ff',10,460);tkRing(x,b,90,'#8ab8ff',700,.32,6);ulRisse(x-20,b,1000,'#8ab8ff',10,90);for(const t of ts){const[X,Y]=eF(t);for(let i=0;i<3;i++)tkSpaeter(i*70,()=>tkBlitz(x,b-2,X,Y-2,'#7ab0ff',240,2.4))}},
    trifft(t,x,y){const f=eF(t)[1];tkBlitz(x+rnd(-24,24),0,x,f,'#8ab8ff',380,3.4);ulSaeule(x,f-2,9+t.s*3,'#dff0ff','#5a90ff',520,.7);tkStern(x,y,36,'#dff0ff',8,420);tkRing(x,f,38,'#9ac8ff',520,.32,4);tkFunken(x,f-8,20,['#ffffff','#9ac8ff','#ffe9a0'],{ang:-Math.PI/2,spread:1.2,vmin:70,vmax:200,g:240})}},
  /* ----- Serana ----- */
  schattenschritt:{start(){tkGrund('#07031a',.74,2200)},trifft(t,x,y,n){const w=[-.6,.7,1.45][n%3];tkHieb(x,y,w,40+n*6,n===2?'#ffffff':'#b080ff',4.4+n,n===2?620:900-n*200);tkStern(x+[-6,6,0][n%3],y,22+n*8,'#d8c0ff',4,380);tkFunken(x,y,14,['#2a1a48','#b080ff','#ffffff'],{vmin:40,vmax:170,g:50});if(n===2)tkRing(x,y,40,'#a070ff',460,1,4)}},
  silberfaeden:{col:'#d8e4ff',z:7,vor(z){tkGrund('#080c20',.72,2000);const[mx,my]=ulMitte(z.ts),A=tkRnd(17,i=>[[rnd(-50,215),-8],[-74,rnd(10,176)],[rnd(-50,206),192]][i%3]),L=tkRnd(26,i=>{const a=(i*4+(i/17|0))%17;let b=(a+1+i%16)%17;if(b%3===a%3)b=(b+1)%17;return[A[a],A[b],i*.012]})
      tkBild(1350,k=>{const zu=EASE.i(ulK(k,.44,.56)),a=1-ulK(k,.66,1);for(const[A_,E,d]of L){const q=EASE.o(ulK(k,d,d+.16));if(q<=0)continue;const M=[(A_[0]+E[0])/2,(A_[1]+E[1])/2],C=[M[0]+(mx-M[0])*zu,M[1]+(my-20-M[1])*zu],X=A_[0]+(E[0]-A_[0])*q,Y=A_[1]+(E[1]-A_[1])*q;g.lineWidth=zu>.2?1.3:.8;g.strokeStyle='#cfdcff';g.globalAlpha=a*.75;g.beginPath();g.moveTo(...A_);if(q<1)g.lineTo(X,Y);else g.quadraticCurveTo(C[0],C[1],E[0],E[1]);g.stroke();
        const p=(now/500+d*70)%1;if(q>=1&&zu<.1){g.globalAlpha=a;g.fillStyle='#ffffff';g.fillRect(A_[0]+(E[0]-A_[0])*p-1,A_[1]+(E[1]-A_[1])*p,3,1)}}},{hell:1});return 700},
    trifft(t,x,y){for(let i=0;i<5;i++)tkHieb(x+rnd(-5,5),y+rnd(-8,8)*t.s,rnd(0,3.1),30+t.s*5,'#dfe8ff',1.6,460,i*26);tkRing(x,y,30,'#cfdcff',360,1,2);tkFunken(x,y,18,['#ffffff','#b0c0f0','#c0202a'],{vmin:40,vmax:160,g:140})}},
  /* ----- Nox ----- */
  schemenlauf:{rufen(u,t){tkGrund('#04031c',.78,2300);const[a,b]=pF(u),[x,y]=eC(t),f=eF(t)[1];for(let i=0;i<3;i++){const S_=[a+[26,4,30][i],b+[-26,10,22][i]],E=[x+[16,10,14][i],f+[-14,6,0][i]];tkWolke(S_[0],S_[1]-8,12,['#0a0820','#2c2654','#6a60b0'],520,6,i*70);
        // aufsteigen, losrennen, springen, durch den Gegner hindurch vergehen
        tkBild(640+i*120,k=>{const r=ulK(k,.4,1),q=EASE.i(r),X=S_[0]+(E[0]-30*r-S_[0])*q,Y=S_[1]+(E[1]-S_[1])*q-Math.sin(ulK(r,.5,1)*Math.PI)*24,al=ulA(k,.25,.06);for(let j=3;j>0;j--){g.globalAlpha=al*.16*(4-j);schattenWolf(X+j*11,Y,now/40,1.35)}g.globalAlpha=al*.92;schattenWolf(X,Y,now/40,1.35)})}},
    trifft(t,x,y,n){const e=n===3;tkMaul(x+[-6,6,0,0][n%4],y+[-5,4,-2,0][n%4],e?1.5:.85,e?'#5a50b0':'#3a3480',e?560:340);tkKralle(x,y,e?1.5:.9,e?'#d0c8ff':'#8a80e8',n%2?-1:1,e?560:380);if(e){tkStern(x,y,44,'#c8c0ff',8,460);tkRing(x,eF(t)[1],50,'#8a84d8',600,.32,4)}tkFunken(x,y,12,['#2c2838','#a89cff','#ffffff'],{vmax:140,g:120})}},
  frostatem:{col:'#a0e8ff',z:6,vor(z){const[a,b]=pC(z.u),x0=a-20,y0=b+2,[mx,my]=ulMitte(z.ts);tkGrund('#052440',.62,2100);const P=tkRnd(150,()=>[rnd(0,.62),rnd(-1,1),rnd(.8,1.25),rnd(4,11),rnd(0,6)]);
      tkBild(1700,k=>{const a_=ulA(k,.08,.2);g.save();g.globalCompositeOperation='lighter';for(const[d,v,s,r]of P){const q=(k-d)/.36*s;if(q<0||q>1)continue;const X=x0+(-20-x0)*q,Y=y0+(my-26-y0)*q+v*(6+q*50);ulKreis(X,Y,r*(.4+q*1.5),d>.3?'#3a8ac8':'#7ad0f0',a_*.36*(1-q*.6))}g.restore();
        for(const[d,v,s,r,p]of P){if(r<8.6)continue;const q=(k-d)/.36*s;if(q<0||q>1)continue;tkSchneeflocke(x0+(-20-x0)*q,y0+(my-26-y0)*q+v*(4+q*44),r*.5,a_*(1-q*.5),p+q*6)}});return 460},
    trifft(t,x,y){const f=eF(t)[1];tkEis(x,f+3,t.s*.55+.45,900,6);tkGlanz(x,y,34,'#a0e8ff',460,.5);tkRing(x,f,38,'#cff4ff',560,.32,3);tkFunken(x,y,14,['#ffffff','#a0e8ff'],{ang:Math.PI,spread:.8,vmax:140,g:40})}},
  /* ----- Tarek ----- */
  scherbentanz:{col:'#ffe07a',z:5,vor(z){tkGrund('#1a1430',.55,2000);tkBild(1700,k=>{const[x,y]=pC(z.u);for(let i=z.n;i<5;i++){const w=i*1.257+now/150,q=EASE.o(ulK(k,0,.18));kuScherbe(x-2+Math.cos(w)*25*q,y-4+Math.sin(w)*10*q,now/120+i,1,ulA(k,.08,.1));}});return 420},
    trifft(t,x,y,n,z){const a=pC(z.u),h=[30,-16,20,-6,40][n%5],X=x+[-8,8,-4,5,0][n%5],Y=y+[-8,-2,8,4,-2][n%5];
      // Spur der Scherbe, die gerade eingeschlagen ist; danach steckt sie im Gegner und zerfällt
      tkBild(320,k=>{const L=tkRnd(11,i=>tkFlug(a,[X,Y],i/10,h));g.lineCap='round';for(const[l,c,al]of[[5,'#e8b030',.3],[1.6,'#fff0a0',1]]){g.globalAlpha=(1-k)*al;g.lineWidth=l*(1-k);g.strokeStyle=c;g.beginPath();L.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}},{hell:1});tkBild(700,k=>kuScherbe(X,Y+k*k*18,2.6+n,1.15,1-ulK(k,.6,1)));
      tkStern(X,Y,n===4?40:20,'#ffe9a0',n===4?8:4,340);tkFunken(X,Y,n===4?24:9,['#e8b030','#fff0a0','#ffffff'],{vmin:40,vmax:n===4?200:130,g:140})}},
  standhaft:{col:'#dce8ff',z:8,vor(z){const[x,y]=pC(z.u);tkGrund('#141c3c',.5,1700);tkKraft(x,y,'#6a90ff','#e8f0ff',1300);tkRing(x,y+17,34,'#c8d8ff',760,.32,4);
      // Die Splitter fügen sich für einen Atemzug wieder zum Siegel zusammen
      tkBild(1500,k=>{const q=EASE.io(ulK(k,.05,.4)),aus=EASE.i(ulK(k,.75,1)),Y=y-34;for(let i=0;i<7;i++){const w=i*.898,r=6+(1-q)*34+aus*26;kuScherbe(x+Math.cos(w+(1-q)*3)*r,Y+Math.sin(w+(1-q)*3)*r*.8,w+2+(1-q)*4,.9,1-aus)}if(q>=1){g.globalAlpha=.8*(1-aus);g.save();g.globalCompositeOperation='lighter';tkSchein(x,Y,24,'#ffe07a',.8*(1-aus));g.restore()}});return 380},
    heilt(m,x,y){tkHeilung(x,y,'#b8d0ff','#ffffff');tkStern(x,y-4,30,'#ffe9a0',8,420)}}
});

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
  'Abwehr ↓':'Defense ↓',
  'Speerwurf':'Spear Throw','Cassian wirft seinen Speer. Trifft oft kritisch, dann kehrt der Speer zurück.':'Cassian throws his spear. Often lands a critical hit, then the spear returns.',
  'Durchbohrender Wurf':'Piercing Throw','Der Speer fliegt durch alle Gegner und trifft sie auf dem Rückweg noch einmal.':'The spear flies through all enemies and hits them again on its way back.',
  'Himmelsspeer':'Skyfall Spear','Cassian schleudert den Speer in den Himmel. Er schlägt wie ein Blitz ein und trifft auch die anderen.':'Cassian hurls the spear into the sky. It strikes like lightning and hits the others, too.',
  'Sonnenkreuz':'Sun Cross','Zwei Hiebe brennen ein Kreuz aus Licht in den Gegner.':'Two strikes burn a cross of light into the enemy.',
  'Goldene Ketten':'Golden Chains','Ketten aus Licht schnüren alle Gegner ein. Ihr Angriff sinkt für 3 Runden.':'Chains of light bind all enemies and lower their attack for 3 rounds.',
  'Hornissenschwarm':'Hornet Swarm','Ein Schwarm sticht fünfmal zu. Vergiftet oft.':'A swarm stings five times. Often poisons.',
  'Ruf des Hirsches':'Call of the Stag','Der Geist des Hirsches stürmt durch alle Gegner. Danach steigt die Abwehr der Gruppe.':'The spirit of the stag charges through all enemies. Afterwards the party’s defense rises.',
  'Schattenbild':'Shadow Double','Kaels Schatten löst sich vom Boden und schlägt von der anderen Seite zu.':'Kael’s shadow rises from the ground and strikes from the other side.',
  'Sichelregen':'Crescent Rain','Mondsicheln fallen vom Himmel und treffen alle Gegner zweimal.':'Crescent moons fall from the sky and hit all enemies twice.',
  'Lichtpfeile':'Arrows of Light','Fünf Pfeile aus Licht suchen sich zufällige Gegner.':'Five arrows of light seek out random enemies.',
  'Eisblumen':'Ice Blossoms','Unter jedem Gegner öffnet sich eine Blume aus Eis und zerspringt.':'A blossom of ice opens beneath every enemy and shatters.',
  'Helmspalter':'Helm Splitter','Ein Sprung mit voller Wucht. Der Gegner erleidet 3 Runden lang mehr Schaden.':'A leap with full force. The enemy takes more damage for 3 rounds.',
  'Glutspalte':'Ember Rift','Brann schlägt den Boden auf. Glut schießt unter allen Gegnern hervor.':'Brann splits the ground open. Embers burst out beneath all enemies.',
  'Irrlichter':'Will-o’-the-Wisps','Sechs Irrlichter fliegen auf zufällige Gegner zu.':'Six wisps fly at random enemies.',
  'Rabenschwarm':'Raven Swarm','Morlas Raben fallen über alle Gegner her. Kann blenden.':'Morla’s ravens descend on all enemies. May blind.',
  'Heilige Flamme':'Holy Flame','Weißes Feuer verbrennt auch, was den Gegner stärkt.':'White fire that also burns away whatever strengthens the enemy.',
  'Glockenschlag':'Toll of the Bell','Eine riesige Glocke fällt vom Himmel. Ihr Klang senkt den Angriff aller Gegner.':'A giant bell falls from the sky. Its toll lowers the attack of all enemies.',
  'Sturmtanz':'Storm Dance','Vier schnelle Hiebe, jeder von einer anderen Seite.':'Four quick strikes, each from a different side.',
  'Donnerhieb':'Thunder Strike','Sigrun fängt einen Blitz mit der Klinge und schlägt ihn in den Boden.':'Sigrun catches lightning with her blade and drives it into the ground.',
  'Schattenschritt':'Shadow Step','Serana verschwindet und sticht dreimal zu. 2 Runden lang gehen viele Angriffe auf sie daneben.':'Serana vanishes and stabs three times. Many attacks against her miss for 2 rounds.',
  'Silberfäden':'Silver Threads','Ein Netz aus feinen Drähten zieht sich zu. Schwächt den Angriff aller Gegner.':'A web of fine wires pulls tight. Weakens the attack of all enemies.',
  'Schemenlauf':'Phantom Run','Drei Schattenwölfe springen den Gegner nacheinander an, zuletzt Nox selbst.':'Three shadow wolves leap at the enemy one after another, then Nox himself.',
  'Frostatem':'Frost Breath','Nox atmet eisigen Nebel über alle Gegner.':'Nox breathes icy mist over all enemies.',
  'Scherbentanz':'Dance of Shards','Die Splitter seines Siegels kreisen um Tarek und fliegen dann auf den Gegner.':'The shards of his seal circle Tarek, then fly at the enemy.',
  'Standhaft':'Steadfast','Tarek holt Luft: heilt ein Viertel seiner LP, und sein Angriff steigt für 3 Runden.':'Tarek catches his breath: restores a quarter of his HP and raises his attack for 3 rounds.'
});
