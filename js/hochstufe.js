// Sunseal · Hohe Stufen: neue Techniken auf Stufe 17 (Hasel auch 13) und Meisterschaft auf Stufe 20 und 25
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach schueler.js, vor risse.js).
/* Neue Techniken: Werte in SK, Wirkung in HK_PSK (ausgeführt von heilkunst.js), Bilder in TK (techniken.js).
   Meisterschaft (HS_MEISTER): Eine alte Technik wirkt ein Viertel stärker und bekommt zusätzliche Bilder (hsPrunk).
   Alles hängt an der Stufe, alte Spielstände können es also sofort. */

/* ---------- Werte ---------- */
Object.assign(SK,{
  morgenklinge:{n:'Morgenklinge',mp:17,t:'en',el:'licht',d:'Ein riesiges Schwert aus Licht fällt vom Himmel. Trifft Gegner unter einem Drittel LP noch härter.'},
  eichenfaust:{n:'Eichenfaust',mp:17,t:'en',el:'natur',d:'Eine Faust aus Wurzeln bricht aus dem Boden und schlägt zu. Der Gegner handelt 2 Runden lang als Letzter.'},
  neumond:{n:'Neumond',mp:17,t:'en',el:'dunkel',d:'Ein schwarzer Mond verschluckt den Gegner und zerbricht. Ein Viertel des Schadens heilt Kael.'},
  polarlicht:{n:'Polarlicht',mp:20,t:'all',el:'eis',d:'Das Nordlicht fällt auf alle Gegner. Seine Farben heilen die Gruppe 3 Runden lang.'},
  titanenhieb:{n:'Titanenhieb',mp:18,t:'en',d:'Branns Waffe wächst zur Waffe eines Riesen. Die halbe Abwehr des Gegners hilft nicht.'},
  dreifluch:{n:'Dreifacher Fluch',mp:20,t:'all',d:'Feuer, Eis und Dunkelheit treffen nacheinander alle Gegner.'},
  himmelspforte:{n:'Himmelspforte',mp:26,t:'party',d:'Heilt die ganze Gruppe stark. Gefallene stehen mit einem Drittel ihrer LP wieder auf.'},
  walkuerenritt:{n:'Walkürenritt',mp:18,t:'all',el:'blitz',d:'Drei Walküren reiten mit dem Sturm durch alle Gegner. Der Angriff der Gruppe steigt für 3 Runden.'},
  vorhang:{n:'Letzter Vorhang',mp:17,t:'en',el:'dunkel',d:'Der Vorhang fällt. Dahinter sticht Serana siebenmal zu, der letzte Stich ist immer ein Volltreffer.'},
  wildejagd:{n:'Wilde Jagd',mp:18,t:'all',el:'dunkel',d:'Ein Rudel aus Geisterwölfen stürzt vom Himmel. Senkt den Angriff aller Gegner für 3 Runden.'},
  phalanx:{n:'Phalanx',mp:18,t:'all',el:'licht',d:'Eine Reihe aus goldenen Speerträgern stößt zu. Die Abwehr der Gruppe steigt für 3 Runden.'},
  kessellichter:{n:'Lichter von Kessel',mp:18,t:'all',el:'licht',d:'Zweihundertzwölf Lichter steigen auf, eins für jeden Namen. Sie treffen alle Gegner.'},
  prismenklinge:{n:'Prismenklinge',mp:20,t:'en',d:'Sechs Klingen werden zu einer und treffen mit jedem Element einmal. Danach leuchten alle sechs Kugeln.'},
  fruehlingsregen:{n:'Frühlingsregen',mp:12,t:'party',el:'natur',d:'Warmer Regen heilt die Gruppe. Gepflanzte Saatkörner werden um die Hälfte stärker.'},
  waldriese:{n:'Waldriese',mp:20,t:'all',el:'natur',d:'Ein Riese aus Holz und Moos steht auf und schlägt zu. Alle Gegner handeln 2 Runden lang als Letzte.'},
  kehlbiss:{n:'Kehlbiss',mp:16,t:'en',d:'Riesige Kiefer aus Mondlicht schnappen zu. Trifft Gegner unter einem Drittel LP noch härter.'},
  blutsarg:{n:'Blutsarg',mp:18,t:'en',el:'dunkel',d:'Ein Sarg aus Blut schließt sich, Lanzen fahren hinein. Ein Drittel des Schadens heilt Kael.'}
});
const HS_LERN={kael:[['morgenklinge',17]],lyra:[['polarlicht',17]],brann:[['titanenhieb',17]],morla:[['dreifluch',17]],ivette:[['himmelspforte',17]],sigrun:[['walkuerenritt',17]],
  serana:[['vorhang',17]],wolf:[['wildejagd',17]],cassian:[['phalanx',17]],tarek:[['kessellichter',17]],levin:[['prismenklinge',17]],hasel:[['fruehlingsregen',13],['waldriese',17]]};
{const rein=(L,neu)=>{L.push(...neu);L.sort((a,b)=>(a[0]==='analyse')-(b[0]==='analyse')||a[1]-b[1])};
for(const id in HS_LERN)rein(LEARN[id],HS_LERN[id]);
rein(BUND_LERN.kreis,[['eichenfaust',17]]);rein(BUND_LERN.daemmerung,[['neumond',17]]);rein(WG_LERN,[['kehlbiss',17]]);rein(VP_LERN,[['blutsarg',17]])}
SK_ART.heilung.push('himmelspforte','fruehlingsregen');

/* ---------- Meisterschaft ---------- */
// Held oder Gestalt: [Technik, Stufe]
const HS_MEISTER={
  kael:[['licht',20],['sonnenzorn',25]],kreis:[['rankenhieb',20],['waldzorn',25]],daemmerung:[['schattenhieb',20],['schwarzmond',25]],
  halbwolf:[['mondklaue',20],['vollmond',25]],vampir:[['blutlanze',20],['rotestunde',25]],
  lyra:[['heil',20],['lichtregen',25]],brann:[['wucht',20],['glutspalte',25]],morla:[['feuerball',20],['hexenkessel',25]],ivette:[['segen',20],['heiligeflamme',25]],
  sigrun:[['sturm',20],['donnerhieb',25]],serana:[['hinterhalt',20],['dolchregen',25]],wolf:[['reissen',20],['rudel',25]],cassian:[['speerwurf',20],['himmelsspeer',25]],
  tarek:[['klingenstoss',20],['kesselschwur',25]],hasel:[['saatkorn',20],['blaettersturm',25]],levin:[['donneraxt',20],['arsenal',25]]};
const HS_KRAFT=1.25;
const hsArt=m=>m.id==='wolf'&&m.wolfG?'':m.id!=='kael'?m.id:m.wolfG?'halbwolf':m.vampG?'vampir':kunstVon(m)||'kael';
const meister=(m,k)=>!!m&&(HS_MEISTER[hsArt(m)]||[]).some(([q,l])=>q===k&&m.lv>=l);
// Während der Technik zählen Angriff und Magie mehr; so werden Schaden, Heilung und Saat gleichermaßen stärker
{const alt=doCmd;doCmd=async function(u,c){
  if(!(u&&u.st&&!u.wm&&c&&c.type==='sk'&&meister(u,c.k)&&u.mp>=SK[c.k].mp))return alt(u,c);
  const st=u.st,{atk,mag}=st;st.atk=atk*HS_KRAFT;st.mag=mag*HS_KRAFT;
  try{return await alt(u,c)}finally{st.atk=atk;st.mag=mag}}}
// Meldungen beim Stufenaufstieg, gerufen in giveXP (kampf.js): Künste der Gestalten und Meisterschaften
function hsAufstieg(m){
  const f=S.flags||{},g_=m.id==='kael'?[f.halbwolf?['halbwolf',WG_LERN]:0,vpBlut()?['vampir',VP_LERN]:0].filter(Boolean):[],art=m.id==='kael'?kunstVon(m)||'kael':m.id;
  return[...g_.flatMap(([,L])=>L.filter(([,l])=>l===m.lv).map(([k])=>`${m.n} lernt ${SK[k].n}!`)),
    ...[art,...g_.map(q=>q[0])].flatMap(a=>(HS_MEISTER[a]||[]).filter(([,l])=>l===m.lv).map(([k])=>`${m.n} beherrscht ${SK[k].n} jetzt meisterhaft!`))]}

/* ---------- Wirkungen ---------- */
const hsKnapp=t=>t.hp<t.mhp/3?1.35:1;
Object.assign(HK_PSK,{
  async morgenklinge(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#ffd050');hurt(t,Math.round(Math.max(phys(u,t,2.9).d,magi(u,t,2.9))*hsKnapp(t)),1,{heavy:1});
    await sleep(900);await uncastP(u);quiet();await afterHit(t)},
  async eichenfaust(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#a8e07a');hurt(t,Math.max(phys(u,t,2.8).d,magi(u,t,2.8)),1,{heavy:1});
    if(t.hp>0){setBuf(t,'lahm',2);const[x,y]=eC(t);fx(x,y-t.s*10-8,'Langsam','#d8c090')}await sleep(820);await uncastP(u);quiet();await afterHit(t)},
  async neumond(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#a890ff');const h=t.hp;hurt(t,Math.max(phys(u,t,2.75).d,magi(u,t,2.75)),1,{heavy:1});
    const v=Math.min(u.st.mhp-u.hp,Math.round((h-Math.max(0,t.hp))*.25),Math.round(u.st.mhp*.35));await sleep(480);if(v>0&&u.hp>0){u.hp+=v;healFx(u,v)}
    await sleep(480);await uncastP(u);quiet();await afterHit(t)},
  async polarlicht(u){const ts=aliveEn();await castP(u,'#8affd8');for(const t of ts){hurt(t,magi(u,t,1.6),1,{heavy:1});await sleep(110)}
    for(const m of alivePa()){const[x,y]=pC(m);setBuf(m,'quell',3);fx(x,y-20,'Regeneration','#a8ffd8');kfSegnen(x,y,HS_POLAR);await sleep(70)}sfx('heal');await sleep(620);await uncastP(u);quiet();await kuAlle(ts)},
  async titanenhieb(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#ffb060');u.pose='strike';const r=phys(u,t,3);hurt(t,r.d?Math.round(r.d+t.st.def*.25*bufM(u,t)):0,1,{heavy:1,crit:r.c});
    await sleep(900);u.pose=null;await uncastP(u);quiet();await afterHit(t)},
  async dreifluch(u){const ts=aliveEn();await castP(u,'#c890ff');for(let i=0;i<3;i++){const z=tkAn();if(z)z.w=i;tkRuf('welle',i,ts);await sleep(130);
      for(const t of ts)if(t.hp>0){hurt(t,magi(u,t,.68),1,{el:['feuer','eis','dunkel'][i],heavy:i===2});await sleep(60)}await sleep(210)}
    await sleep(360);await uncastP(u);quiet();await kuAlle(ts)},
  async himmelspforte(u){await castP(u,'#fff0c0');
    for(const m of B.pa){const s=stats(m),tot=m.hp<=0,v=tot?Math.ceil(s.mhp/3):Math.min(s.mhp-m.hp,Math.round(u.st.mag*2.1+15));if(tot){m.hp=v;m.koMsg=0;anim(400,q=>m.koR=1-q)}else{m.hp+=v;delete m.sts}healFx(m,v);await sleep(90)}
    sfx('heal');await sleep(900);await uncastP(u);quiet()},
  async walkuerenritt(u){const ts=aliveEn().sort((a,b)=>eC(b)[0]-eC(a)[0]);await castP(u,'#bfe8ff');for(const t of ts){shake(6,200);hurt(t,phys(u,t,1.6).d,1,{heavy:1});await sleep(130)}
    for(const m of alivePa()){const[x,y]=pC(m);setBuf(m,'atk',3);fx(x,y-20,'Angriff ↑','#ffd080');await sleep(60)}sfx('heal');await sleep(620);await uncastP(u);quiet();await kuAlle(ts)},
  async vorhang(u,c){const t=retarget(c.t);if(!t)return;const[a,b]=pC(u),W_=['#0c0614','#3a1020','#c02848'];u.pose='wind';tkRuf('faellt',t);await sleep(200);tkWolke(a,b,15,W_,560,7);u.ox=-3000;sfx('blip');await sleep(420);
    for(let i=0;i<7&&t.hp>0;i++){const l=i===6;if(l)await sleep(170);let{d,c:cr}=phys(u,t,l?.75:.43);if(l&&d&&!cr){d=Math.round(d*1.5);cr=true}hurt(t,d,1,{heavy:l,crit:l&&d>0});await sleep(l?380:95)}
    await sleep(260);u.ox=0;u.pose='cast';tkWolke(a,b,15,W_,560,7);await sleep(420);u.pose=null;quiet();await afterHit(t)},
  async wildejagd(u){const ts=aliveEn().sort((a,b)=>eC(b)[0]-eC(a)[0]);await castP(u,'#a8b0ff');sfx('blip');for(const t of ts){shake(6,200);hurt(t,phys(u,t,1.65).d,1,{heavy:1});kuSchwach(t);await sleep(130)}
    await sleep(620);await uncastP(u);quiet();await kuAlle(ts)},
  async phalanx(u){const ts=aliveEn();await castP(u,'#ffd060');shake(9,420);for(const t of ts){hurt(t,phys(u,t,1.6).d,1,{heavy:1});await sleep(55)}
    for(const m of alivePa()){const[x,y]=pC(m);setBuf(m,'def',3);fx(x,y-20,'Abwehr ↑','#ffd060');await sleep(60)}sfx('heal');await sleep(620);await uncastP(u);quiet();await kuAlle(ts)},
  async kessellichter(u){const ts=aliveEn();await castP(u,'#ffe0a0');for(const t of ts){hurt(t,phys(u,t,1.75).d,1,{heavy:1});await sleep(120)}await sleep(720);await uncastP(u);quiet();await kuAlle(ts)},
  async prismenklinge(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#dfe8ff');u.lvE=[];await lvWirf(u);
    for(let i=0;i<6;i++){if(t.hp>0)hurt(t,magi(u,t,.5),1,{el:LV_EL[i],heavy:i===5});await sleep(i<5?120:480)}u.lvE=[...LV_EL];sfx('ok');await sleep(260);await lvEnde(u);await afterHit(t)},
  async fruehlingsregen(u){await castP(u,'#c8f08a');for(const m of alivePa()){const v=Math.min(stats(m).mhp-m.hp,Math.round(u.st.mag*1.25+12));if(v>0)m.hp+=v;healFx(m,Math.max(0,v));await sleep(80)}
    for(const t of aliveEn())if(t.saatD){t.saatD=Math.round(t.saatD*1.5);const[x,y]=eC(t);fx(x,y-t.s*10-8,'Saatkorn ↑','#c8f08a');haBluete(x,y-4,14+t.s*3,900)}
    sfx('heal');await sleep(700);await uncastP(u);quiet()},
  async waldriese(u){const ts=aliveEn();await castP(u,'#a8e07a');shake(12,520);for(const t of ts){hurt(t,magi(u,t,1.75),1,{heavy:1});if(t.hp>0){setBuf(t,'lahm',2);const[x,y]=eC(t);fx(x,y-t.s*10-8,'Langsam','#d8c090')}await sleep(60)}
    await sleep(960);await uncastP(u);quiet();await kuAlle(ts)},
  async kehlbiss(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#f0d080');hurt(t,Math.round(phys(u,t,2.7).d*hsKnapp(t)),1,{heavy:1});await sleep(760);await uncastP(u);quiet();await afterHit(t)},
  async blutsarg(u,c){const t=retarget(c.t);if(!t)return;await castP(u,VP_ROT);const h=t.hp;hurt(t,vpZauber(u,t,2.65,.6),1,{heavy:1});await sleep(520);
    vpTrinken(u,Math.min((h-Math.max(0,t.hp))/3,u.st.mhp*.4));await sleep(560);await uncastP(u);quiet();await afterHit(t)}
});
// Auto-Knopf: Hasel und Levin wählen ihre Zauber selbst, die Gestalten nehmen ihre stärkste Kunst
{const alt=haAuto;haAuto=function(m){const kann=k=>skillsOf(m).includes(k)&&m.mp>=SK[k].mp;
  if(kann('fruehlingsregen')&&alivePa().filter(x=>x.hp<x.st.mhp*.5).length>1)return{type:'sk',k:'fruehlingsregen'};
  if(kann('waldriese')&&aliveEn().length>2)return{type:'sk',k:'waldriese'};return alt(m)}}
{const alt=lvAuto;lvAuto=function(m){const t=aliveEn().sort((a,b)=>b.hp-a.hp)[0];
  return skillsOf(m).includes('prismenklinge')&&m.mp>=SK.prismenklinge.mp+SK.arsenal.mp&&lvLadung(m)<2&&t.hp>m.st.mag*3?{type:'sk',k:'prismenklinge',t}:alt(m)}}
{const alt=autoCmd;autoCmd=function(m){const c=alt(m);if(!(m.id==='kael'&&c.type==='sk'&&c.t))return c;
  const k=m.wolfG&&c.k==='mondklaue'?'kehlbiss':m.vampG&&c.k==='blutlanze'?'blutsarg':0;
  return k&&(m.wolfG?wolfsKuenste(m):blutKuenste(m)).includes(k)&&m.mp>=SK[k].mp&&c.t.hp>m.st.atk*2?{...c,k}:c}}

/* ---------- Bausteine für die Bilder ---------- */
const HS_POLAR=['#ffffff','#a8ffd8','#3ad8a0','#2a4a9a'],HS_GOLD=['#fffbe0','#ffe07a','#e0a030','#7a4a10'],HS_STURM=['#ffffff','#bfe8ff','#5a9af0','#1c2c78'];
const hsVerlauf=(x0,y0,x1,y1,...F)=>{const v=g.createLinearGradient(x0,y0,x1,y1);F.forEach(([q,c])=>v.addColorStop(q,c));return v};
// Schwert aus Licht mit der Spitze nach unten auf (x, y); l Länge
function hsSchwert(x,y,l,a){if(a<=0)return;const b=l*.075,K=l*.72;g.save();g.translate(x,y);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*.5;g.fillStyle=hsVerlauf(-b*4,0,b*4,0,[0,'#ffb03000'],[.5,'#ffc850'],[1,'#ffb03000']);g.fillRect(-b*4,-K,b*8,K);g.restore();g.globalAlpha=a;
  ulVieleck([[0,3],[-b-1.4,-b*2.4],[-b-1.4,-K],[b+1.4,-K],[b+1.4,-b*2.4]],'#8a4a08');ulVieleck([[0,0],[-b,-b*2.4],[-b,-K],[0,-K]],hsVerlauf(0,-K,0,0,[0,'#ffd860'],[1,'#ffffff']));ulVieleck([[0,0],[b,-b*2.4],[b,-K],[0,-K]],hsVerlauf(0,-K,0,0,[0,'#e89a20'],[1,'#fff0b0']));ulVieleck([[-b*.2,-b*3],[b*.2,-b*3],[b*.28,-K],[-b*.28,-K]],'#ffffff');
  // Parierstange wie Sonnenstrahlen, Griff und Knauf
  for(const[o,c]of[[1.4,'#6a3404'],[0,'#ffc840']]){ulVieleck([[-b*5-o,-K-b*1.6-o],[-b*1.6,-K-b*.9-o],[b*1.6,-K-b*.9-o],[b*5+o,-K-b*1.6-o],[b*4.2+o,-K+b*.2+o],[b*1.4,-K+b*.7+o],[-b*1.4,-K+b*.7+o],[-b*4.2-o,-K+b*.2+o]],c);ulVieleck([[-b*.55-o,-K],[b*.55+o,-K],[b*.45+o,-l-o],[-b*.45-o,-l-o]],c)}
  for(let i=0;i<5;i++){g.fillStyle='#8a3a10';g.fillRect(-b*.55,-K-b*1.5-i*l*.045,b*1.1,l*.018)}ulKreis(0,-l-b*.4,b*.95,'#ffe07a',a);ulKreis(0,-K-b*.3,b*1.5,'#fff4c0',a);ulKreis(0,-K-b*.3,b*.9,'#ff9a20',a);g.restore()}
// Mehrere Strähnen Holz von a über m nach b, dick bis dünn
function hsHolz(a,m,b,d0,d1,a_=1){const P=q=>[(1-q)**2*a[0]+2*(1-q)*q*m[0]+q*q*b[0],(1-q)**2*a[1]+2*(1-q)*q*m[1]+q*q*b[1]],N=14,L=o=>{const A=[],E=[];for(let i=0;i<=N;i++){const q=i/N,[x,y]=P(q),[X,Y]=P(Math.min(1,q+.02)),[X0,Y0]=P(Math.max(0,q-.02)),w=Math.atan2(Y-Y0,X-X0),r=(d0+(d1-d0)*q)*(1+.08*Math.sin(q*23))+o;A.push([x-Math.sin(w)*r,y+Math.cos(w)*r]);E.unshift([x+Math.sin(w)*r,y-Math.cos(w)*r])}return A.concat(E)};
  g.globalAlpha=a_;ulVieleck(L(1.4),'#160c04');ulVieleck(L(0),'#5a3a1c');g.lineCap='round';
  for(let j=0;j<4;j++){g.strokeStyle=['#8a6034','#3a2410','#a87c48','#2c1a0a'][j];g.lineWidth=[1.8,1.6,1.1,1.4][j];g.beginPath();for(let i=0;i<=N;i++){const q=i/N,[x,y]=P(q),r=(d0+(d1-d0)*q)*Math.sin(q*7+j*1.6)*.72;i?g.lineTo(x+r*.7,y+r*.5):g.moveTo(x+r*.7,y+r*.5)}g.stroke()}}
// Hand aus Wurzeln: zu 0 = offen, 1 = Faust; w dreht sie
function hsHand(x,y,s,zu,w,a){g.save();g.translate(x,y);g.rotate(w);g.scale(s,s);
  for(let i=0;i<4;i++){const v=(i-1.5)*7.4,l=22-Math.abs(i-1.3)*2.4,k=1-zu,e=[v*(1+.5*k),-13-l*k+zu*7],m=[v*(1+.25*k)-zu*1,-15-l*.5*k-zu*6];hsHolz([v*.8,-6],m,e,4.6,3.2-.6*k,a);}
  g.globalAlpha=a;ulVieleck([[-16,-9],[-14,-15],[13,-15],[16,-8],[13,10],[7,16],[-8,16],[-14,9]],'#160c04');ulVieleck([[-14.6,-9],[-12.8,-13.6],[12,-13.6],[14.6,-8],[11.8,9],[6,14.6],[-7,14.6],[-12.6,8]],'#6a4522');
  for(let i=0;i<5;i++){g.strokeStyle=i%2?'#a87c48':'#3a2410';g.lineWidth=1.5;g.beginPath();g.moveTo(-11+i*5.4,-12);g.quadraticCurveTo(-7+i*3.4,0,-6+i*3,13);g.stroke()}
  hsHolz([13,6],[20,-2-6*(1-zu)],[zu?5:23,zu?-3:-16],4.6,3.2,a);for(const[X,Y,r]of[[-9,-13,4],[-4,-15,3.4],[8,9,3.6]]){ulKreis(X,Y,r+1,'#1c3a12',a);ulKreis(X,Y,r,'#5aa83a',a);ulKreis(X-1,Y-1,r*.5,'#a8e06a',a)}g.restore()}
// Vorhang aus rotem Samt: v = -1 linke, 1 rechte Hälfte; q = wie weit er zu ist
function hsVorhang(x,v,q,a){const B_=108*q+4,n=9;g.globalAlpha=a;const X0=v<0?x-112:x+112;
  for(let i=0;i<n;i++){const u=i/n,X=X0-v*u*B_,b=B_/n+.7,s=Math.sin(now/260+i*1.3)*1.6*(1-q*.6);g.fillStyle=hsVerlauf(X,0,X-v*b,0,[0,'#4a0412'],[.35,'#d01c38'],[.6,'#a00c26'],[1,'#30020a']);g.beginPath();g.moveTo(X,-60);g.lineTo(X-v*b,-60);g.lineTo(X-v*b+s,184);g.lineTo(X+s,184);g.closePath();g.fill();g.fillStyle='#e8b840';g.fillRect(Math.min(X+s,X+s-v*b),178,b,6)}
  for(let i=0;i<7;i++){const X=X0-v*i/6*B_;ulKreis(X,-4,B_/11+3,'#7a0818',a);ulKreis(X,-6,B_/11+2,'#c01830',a)}g.fillStyle='#e8b840';g.globalAlpha=a;g.fillRect(Math.min(X0,X0-v*B_),4,B_,3)}
// Riese aus Holz und Moos, steht auf (x, y); auf = 0..1 aufgerichtet, arm: -1 erhoben, 1 am Boden
function hsRiese(x,y,s,auf,a){g.save();g.beginPath();g.rect(-96,-90,W+192,y+92);g.clip();g.translate(x,y+(1-auf)*118*s);g.scale(s,s);
  for(const v of[-1,1])hsHolz([v*16,8],[v*24,-14],[v*13,-40],13,14,a);hsHolz([0,-22],[-3,-52],[0,-84],27,21,a);
  // Moos und Laub auf den Schultern, darüber die Krone
  const laub=(X,Y,r)=>{ulKreis(X,Y,r+1.4,'#0c1c08',a);ulKreis(X,Y,r,'#2c5a20',a);ulKreis(X-r*.2,Y-r*.25,r*.72,'#4a8a30',a);ulKreis(X-r*.32,Y-r*.4,r*.36,'#8ac850',a)};
  for(const[X,Y,r]of[[-27,-80,12],[27,-80,12],[-15,-88,10],[15,-88,10]])laub(X,Y,r);hsHolz([0,-80],[-1,-94],[0,-106],15,12,a);
  for(const[X,Y,r]of[[-19,-112,13],[19,-112,13],[-11,-122,14],[11,-123,14],[0,-128,15],[0,-116,10]])laub(X,Y+Math.sin(now/400+X)*.8,r);
  g.save();g.globalCompositeOperation='lighter';for(const v of[-1,1])tkSchein(v*5.4,-99,13,'#c8ff6a',a*.9);g.restore();for(const v of[-1,1]){g.globalAlpha=a;ulVieleck([[v*2.6,-97.6],[v*9,-101.6],[v*8,-96.6]],'#f4ffc0')}
  g.strokeStyle='#160c04';g.lineWidth=2.2;g.globalAlpha=a;g.beginPath();g.moveTo(-6,-90);g.quadraticCurveTo(0,-93.6,6,-90);g.stroke();g.restore()}
// Sarg aus Blut um (x, y), k = Deckel zu
function hsSarg(x,y,s,zu,a){g.save();g.translate(x,y);g.scale(s,s);const P=o=>[[-10-o,-34-o],[10+o,-34-o],[19+o,-17],[11+o,33+o],[-11-o,33+o],[-19-o,-17]];g.globalAlpha=a*.3;ulVieleck(P(5),VP_ROT);g.globalAlpha=a*(.35+.65*zu);ulVieleck(P(2),'#1c0208');ulVieleck(P(0),hsVerlauf(-19,-34,19,33,[0,'#e02a44'],[.4,'#8a0a20'],[1,'#30030e']));
  g.globalAlpha=a*zu;ulVieleck(P(-3.6),hsVerlauf(-14,-30,14,30,[0,'#a01028'],[.5,'#54061a'],[1,'#240208']));g.strokeStyle='#ff6a7c';g.lineWidth=1;g.beginPath();P(-1).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.stroke();
  // Mondsichel und Dornenkreuz auf dem Deckel
  ulSichel(0,-14,7,-.5,'#ffd0d8');g.fillStyle='#ff8a98';g.fillRect(-1,-2,2,24);g.fillRect(-6,4,12,2);g.globalAlpha=a*.4*zu;ulVieleck([[-14,-20],[-9,-31],[-5,-31],[-12,-14]],'#ffffff');g.restore()}

/* ---------- Bilder ---------- */
Object.assign(TK,{
  morgenklinge:{col:'#ffd050',z:8,vor(z){if(!z.t)return;const[x,f]=eF(z.t),l=100+z.t.s*12;tkGrund('#3a1a04',.72,2300);kfWolken(2200,['#6a3a10','#a8682a'],.7);kfStrahl(x,-20,x,f,14+z.t.s*4,KF_LICHT,1500,60);kfLicht(x,f,96,'#ffb030',1700,.8,.4);ulBannkreis(x,f,34+z.t.s*7,'#ffc040',1500,8);
      tkBild(1800,k=>{const t=k*1800,a=Math.min(1,t/240)*(1-ulK(t,1420,1800)),fall=EASE.i(ulK(t,560,700)),hoch=EASE.o(ulK(t,250,540))*12,Y=f+3-78*(1-fall)-hoch*(1-fall);if(fall>0&&fall<1)for(let i=1;i<5;i++)hsSchwert(x,Y-i*16,l,a*.16);hsSchwert(x+(t>700&&t<900?Math.sin(t/9)*1.4:0),Y,l,a)});
      tkSpaeter(1420,()=>{kfFunken(x,f-50,34,KF_LICHT.slice(0,3),{v1:200,g_:-40});kfStrahlen(x,f-46,90,'#ffd060',520,12)});return 700},
    trifft(t,x,y){const f=eF(t)[1],s=kfTreff(t,x,f-10,KF_LICHT,1.4,{st:1.2,g:220});ulBlitz(260,'#fff0c0',.7);ulWucht(x,y,13,640,.19);tkRing(x,f,96*s,'#ffc040',760,.32,8);tkRing(x,f,60*s,'#ffffff',560,.32,4,80);ulRisse(x,f,1500,'#ffc040',13,90*s);kfStaub(x,f,12,120*s,['#ffe9b0','#c89a50','#6a4a28'],13*s,1000);kfStrahlen(x,y,130*s,'#ffc040',900,16)}},
  eichenfaust:{col:'#a8e07a',z:6,vor(z){const t=z.t;if(!t)return;const[x,f]=eF(t),y=eC(t)[1],[a,b]=pF(z.u),s=.95+t.s*.16,X=x-44*s;tkGrund('#08200a',.68,2500);kfLicht(x,f,90,'#6ac04a',1900,.7,.2);
      for(let i=0;i<6;i++)tkSpaeter(i*45,()=>kfStaub(a+(X-a)*i/5,b+(f-b)*i/5,4,40,KF_ERDE,8,560));tkSpaeter(180,()=>{ulRisse(X,f,1900,'#8ae05a',9,54);kfStaub(X,f,14,90,KF_ERDE,14,1000);tkSplitter(X,f-4,18,['#5a3a20','#8a6238','#4a4030'],1.3);shake(5,360*spdF())});
      tkBild(2150,k=>{const T=k*2150,q=EASE.o(ulK(T,180,470)),zu=EASE.io(ulK(T,440,600)),ho=EASE.o(ulK(T,480,650)),h=EASE.i(ulK(T,670,780)),ab=EASE.i(ulK(T,1650,2100)),a_=1-ulK(T,1950,2150),oben=[X+16*s+20*s*ho,f-(66+34*ho)*s],H=[oben[0]+(x-oben[0])*h,oben[1]+(y-6-oben[1])*h];
        H[1]=f+40+(H[1]-f-40)*q+ab*70;g.beginPath();g.rect(-96,-90,W+192,f+96);g.clip();if(q<=0)return;const w=-.35*(1-h)-.25*ho*(1-h)+2.2*h;hsHolz([X,f+14+ab*30],[X-20*s+8*h*s,(f+H[1])/2-26*s*(1-ab)],[H[0]-Math.sin(w)*12*s,H[1]+Math.cos(w)*12*s],15*s,9*s,a_);hsHand(H[0],H[1],s,zu,w,a_)});return 775},
    trifft(t,x,y){const f=eF(t)[1],s=kfTreff(t,x,y,KF_WALD,1.3,{st:1.3,g:260});ulWucht(x,y,14,640,.19);tkStern(x,y,54*s,'#e8ffb0',11,460);kfErde(t,x,f,s*1.3);kfStaub(x,f,18,150*s,KF_ERDE,17*s,1200);tkSplitter(x,f-6,26,['#5a3a20','#8a6238','#8ad85a','#d8f0a0'],1.4);kfWurzeln(x,f,4,30*s,4.4,900,{weit:22*s})}},
  neumond:{col:'#a890ff',z:7,vor(z){const t=z.t;if(!t)return;const[x,y]=eC(t),R=26+t.s*9,F=['#f4f0ff','#c0a8ff','#6a3ad0'];tkGrund('#04020e',.86,2500);tkBild(2400,k=>ulSternhimmel(ulA(k,.15,.25)),{hinten:1});
      // Der schwarze Mond gleitet heran, deckt den Gegner zu, ein Schnitt teilt ihn
      const w=-.62,c=Math.cos(w),n=Math.sin(w);tkBild(1900,k=>{const T=k*1900,q=EASE.io(ulK(T,0,520)),aus=EASE.o(ulK(T,760,1500)),a=1-ulK(T,1150,1750),X=x+(1-q)*190,Y=y-(1-q)*70;
        for(const v of T<740?[0]:[-1,1]){g.save();g.translate(X-n*v*aus*26,Y+c*v*aus*26);if(v){g.rotate(w+v*aus*.25);g.beginPath();g.rect(-R*2.4,v<0?-R*2.4:0,R*4.8,R*2.4);g.clip()}
          g.globalCompositeOperation='lighter';tkSchein(0,0,R*2.1,'#7a4ae0',a*.8);for(let i=0;i<22;i++){const u=i*.2856+now/1900,l=R*(1.2+.24*Math.sin(now/130+i*2.4));g.globalAlpha=a*.5;ulVieleck([[Math.cos(u-.07)*R*.96,Math.sin(u-.07)*R*.96],[Math.cos(u)*l,Math.sin(u)*l],[Math.cos(u+.07)*R*.96,Math.sin(u+.07)*R*.96]],F[1])}
          g.globalCompositeOperation='source-over';ulKreis(0,0,R+1.6,F[1],a);ulKreis(0,0,R,'#060310',a);for(const[dx,dy,r]of[[-.35,-.3,.2],[.3,.15,.26],[-.1,.5,.15],[.4,-.45,.12]])ulKreis(dx*R,dy*R,r*R,'#120a26',a);if(v){g.fillStyle='#ffffff';g.globalAlpha=a;g.fillRect(-R,v<0?-1.4:0,R*2,1.4)}g.restore()}});
      tkSpaeter(690,()=>{ulSchnitt(x,y,w,'#c0a8ff',7,480)});return 745},
    trifft(t,x,y){const s=kfTreff(t,x,y,KF_NACHT,1.3,{g:30});ulBlitz(200,'#d8c8ff',.55);ulWucht(x,y,11,600,.18);kfHieb(x,y,-.62,74*s,KF_NACHT,10,640);kfStoss(x,y,KF_DUNKEL,18,140*s,22*s,{dunkel:1,a:.8});kfStrahlen(x,y,120*s,'#a890ff',760,13);tkSplitter(x,y,22,['#0c0618','#3a2470','#c0a8ff'],1.2)},heilt:(m,x,y)=>kfSegnen(x,y,KF_NACHT)},
  polarlicht:{col:'#8affd8',z:9,vor(z){const[mx,my]=ulMitte(z.ts);ulBuehne(3300,['#02061c','#0a1c4a','#1c4a6a'],['#a8c8e0','#2a4670'],(k,a)=>{ulSternhimmel(a);ulBerge('#0c1c3c',30,1.1,a);
        g.globalCompositeOperation='lighter';for(let b=0;b<4;b++){const F=['#3affa0','#4ae0ff','#a06aff','#ff6ad0'][b],q=EASE.o(ulK(k,b*.04,.3+b*.04)),n=KF.q<1?14:7;for(let X=-98;X<W+98;X+=n){const u=X*.021+b*1.9,Y=16+b*9+Math.sin(u+now/900)*10+Math.sin(u*2.7-now/600)*4,h=(34+16*Math.sin(u*1.7+now/500))*q;g.globalAlpha=a*(.32+.2*Math.sin(u*4+now/210))*q;g.fillStyle=hsVerlauf(0,Y-h,0,Y+9,[0,F+'00'],[.75,F],[1,F+'00']);g.fillRect(X,Y-h,n+.5,h+9)}}});
      // Farbige Bänder senken sich auf jeden Gegner
      z.ts.forEach((t,i)=>{const[x,f]=eF(t),b=15+t.s*5;tkBild(1500,k=>{const q=EASE.i(ulK(k,0,.3)),a=1-ulK(k,.6,1);for(let j=0;j<9;j++){const X=x+(j-4)*b*.27+Math.sin(now/240+j)*2,F=['#3affa0','#4ae0ff','#a06aff'][j%3],Y=-20+(f+20)*q;g.globalAlpha=a*.55;g.fillStyle=hsVerlauf(0,-20,0,Y+1,[0,F+'00'],[.7,F],[1,'#ffffff']);g.fillRect(X-b*.13,-20,b*.3,Y+20)}},{hell:1,warten:380+i*110})});
      const S_=tkRnd(60,()=>[rnd(-90,W+90),rnd(0,1),rnd(.6,1.8),rnd(0,6)]);tkBild(2700,k=>{const a=ulA(k,.15,.2);S_.forEach(([X,o,r,p],i)=>{if(!kfDa(i))return;const q=(o+k*1.2)%1;ulKreis(X+Math.sin(q*6+p)*9,q*180,r,'#e8fbff',a*Math.sin(q*Math.PI))})},{hell:1});return 800},
    trifft(t,x,y,n){const f=eF(t)[1],s=kfTreff(t,x,f-12,HS_POLAR,1.15,{st:1.2,g:180});ulWucht(x,y,6,380,.1);tkRing(x,f,70*s,'#6affc0',680,.32,6);for(let i=0;i<7;i++){const v=i/3-1,hi=i%2;tkBild(1100,k=>kfKristall(x+v*20*s,f+(hi?-4:4),(46-Math.abs(v)*18+(hi?8:0))*s,4.6*s,v*.36,EASE.o(Math.min(1,k*6)),1-ulK(k,.7,1)),{hinten:hi})}kfStrahlen(x,y,90*s,['#6affc0','#6ae0ff','#b08aff'][n%3],700,11);tkSpaeter(760,()=>tkSplitter(x,f-18,16,['#e8fbff','#8ae8ff','#6affc0'],1.1))}},
  titanenhieb:{col:'#ffb060',z:6,vor(z){const t=z.t;if(!t)return;const u=z.u,v=lookOf(u).w,[x,f]=eF(t),[a,b]=pC(u),M=4.6+t.s*.35;tkGrund('#2c1004',.72,2300);kfLicht(x,f,90,'#ff9a30',1500,.7,.4);tkKraft(a,b,'#ff8a2a','#fff0b0',900);
      kfFliegen(34,700,(q,p,r)=>{g.globalCompositeOperation='lighter';const w=p*6.283,R=70*(1-q);ulKreis(a+Math.cos(w)*R,b-20+Math.sin(w)*R*.7,1.6+r,'#ffb040',q)});if(!v)return 690;const bild=kuBild(v);
      // Drehpunkt ist der Griff; von rechts oben kracht die Waffe auf den Gegner
      tkBild(1650,k=>{const T=k*1650,q=EASE.o(ulK(T,40,430)),h=EASE.i(ulK(T,560,690)),al=Math.min(1,T/160)*(1-ulK(T,1150,1600)),s=1+(M-1)*q,X=a-6+(x+64-a)*q,Y=b-12+(f-8-b)*q*(.35+.65*h),w=.5*q+.12*ulK(T,430,560)-h*2.02,mal=(W_,a_,hell)=>{g.save();g.translate(X,Y);g.rotate(W_);g.scale(s,s);g.imageSmoothingEnabled=false;g.globalAlpha=a_;if(hell)g.globalCompositeOperation='lighter';g.drawImage(bild,-40,-50);g.restore()};
        g.globalCompositeOperation='lighter';tkSchein(X+Math.sin(w)*s*16,Y-Math.cos(w)*s*16,20*s,'#ff8a20',al*.7);g.globalCompositeOperation='source-over';if(h>0&&h<1)for(let i=1;i<6;i++)mal(w+i*.13,al*.16);mal(w,al);mal(w,al*(.25+.2*Math.sin(now/60)),1)});return 685},
    trifft(t,x,y){const f=eF(t)[1],s=kfTreff(t,x,f-10,KF_GLUT,1.5,{st:1.2,g:260});ulBlitz(200,'#ffe0a0',.55);ulWucht(x,f,17,820,.22);ulRisse(x,f,1700,'#ff9a30',15,130*s);kfStaub(x,f,22,170*s,KF_ERDE,19*s,1400);tkRing(x,f,110*s,'#ffb060',820,.32,9);tkSplitter(x,f-6,34,['#5a4a40','#8a7a68','#d8c8a8','#ffb040'],1.6);for(const v of[-1,1]){ulFels(x+v*(16*t.s+12),f+4,24+t.s*5,8,1100,v>0);ulFels(x+v*(16*t.s+28),f+1,14+t.s*3,6,1000,v<0,70)}}},
  dreifluch:{col:'#c890ff',z:3,vor(z){const[mx,my]=ulMitte(z.ts),R=Math.max(52,...z.ts.map(t=>Math.abs(eF(t)[0]-mx)+t.s*8+14));z.R=R;tkGrund('#0c0418',.8,3200);kfWolken(3000,['#1c0c30','#34184a'],.8);ulBannkreis(mx,my,R,'#c890ff',2800,3);ulBannkreis(mx,my,R*.62,'#ffffff',2800,3);
      // Drei Hexenfeuer umkreisen die Gegner
      const F=[TK_FEUER,['#1a5aa8','#6ac8ff','#f0fbff'],['#2a0c4a','#9a4ae0','#f0d0ff']],C=['#ff8a30','#6ac8ff','#a85af0'];for(const vorn of[0,1])tkBild(2500,k=>{const a=ulA(k,.1,.15);for(let i=0;i<3;i++){const w=i*2.094+k*9,S_=Math.sin(w);if((S_>0)!==!!vorn)continue;const X=mx+Math.cos(w)*R,Y=my+S_*R*.36,an=z.w===i?1.5:1;g.save();g.globalCompositeOperation='lighter';tkSchein(X,Y-14,32*an,C[i],a*.8);g.restore();g.globalAlpha=a;ulFlamme(X,Y,10*an*a,34*an*a,F[i],i*2)}},{hinten:!vorn});return 520},
    welle(i,ts){const[mx,my]=ulMitte(ts),c=['#ff8a30','#8ad8ff','#a85af0'][i];tkRing(mx,my,130,c,620,.36,9);kfLicht(mx,my,130,c,620,.8);shake(5,260*spdF())},
    trifft(t,x,y,n,z){const f=eF(t)[1],i=z.w||0;kfTreff(t,x,y,[KF_GLUT,KF_NEBEL,KF_NACHT][i],.85+i*.12);if(!i)for(const v of[-1,0,1])tkFeuer(x+v*(8+t.s*3),f,8,30-Math.abs(v)*8,700);else if(i===1)tkEis(x,f-8,1+t.s*.14,760,6);else{kfStoss(x,y,KF_DUNKEL,14,110,20,{dunkel:1,a:.8});
      // Eine Knochenhand aus Schatten greift von unten zu
      tkBild(800,k=>{const q=EASE.o(ulK(k,0,.3)),zu=EASE.io(ulK(k,.25,.5)),a=1-ulK(k,.65,1);g.lineCap='round';for(const[c,b]of[['#c890ff',5.4],['#12061e',3.4]]){g.strokeStyle=c;g.globalAlpha=a*(b>5?.55:1);g.lineWidth=b;for(let j=-2;j<=2;j++){g.beginPath();g.moveTo(x+j*3,f+3);g.quadraticCurveTo(x+j*(13+t.s*3),f-24*q,x+j*(10-6*zu+t.s),f-(46+t.s*5-Math.abs(j)*6)*q+zu*9);g.stroke()}}})}}},
  himmelspforte:{col:'#fff0c0',z:8,vor(){const[x]=tkMitteP(),X=x+4,B_=36,Y0=92;tkGrund('#2a2410',.55,2900);
      // Tor mit zwei Flügeln, dahinter nur Licht
      tkBild(2800,k=>{const a=ulA(k,.12,.2),auf=EASE.io(ulK(k,.16,.4)),bogen=o=>{g.beginPath();g.moveTo(X-B_-o,Y0);g.lineTo(X-B_-o,34);g.quadraticCurveTo(X-B_-o,4-o,X,-4-o);g.quadraticCurveTo(X+B_+o,4-o,X+B_+o,34);g.lineTo(X+B_+o,Y0);g.closePath()};
        for(let i=0;i<9;i++)if(kfDa(i))kfMal(i%4,i%2?'#ffffff':'#ffe9c0',X-64+i*16+Math.sin(now/700+i)*3,Y0+4+i%3*3,22,i,a*.75);g.globalAlpha=a;g.fillStyle='#8a5a14';bogen(7);g.fill();g.fillStyle='#ffd860';bogen(5.4);g.fill();g.fillStyle='#fff6d8';bogen(3);g.fill();
        g.save();bogen(0);g.clip();g.fillStyle=hsVerlauf(0,0,0,Y0,[0,'#ffffff'],[.6,'#fff0b0'],[1,'#ffc850']);g.fillRect(X-B_,-10,B_*2,Y0+12);for(let i=0;i<12;i++){const w=i*.5236+now/2600;g.globalAlpha=a*.35;ulVieleck([[X,34],[X+Math.cos(w-.08)*90,34+Math.sin(w-.08)*90],[X+Math.cos(w+.08)*90,34+Math.sin(w+.08)*90]],'#ffffff')}
        for(const v of[-1,1]){const b=B_*(1-auf*.82),A=X+v*B_;g.globalAlpha=a;ulVieleck([[A,-10],[A-v*b,-10+auf*8],[A-v*b,Y0-auf*6],[A,Y0]],hsVerlauf(A,0,A-v*b,0,[0,'#c88a28'],[.5,'#fff0c0'],[1,'#e0a840']));g.strokeStyle='#8a5a14';g.lineWidth=1;for(const[p,q]of[[16,38],[46,80]])g.strokeRect(Math.min(A-v*b*.2,A-v*b*.82),p,b*.62,q-p);ulKreis(A-v*b*.9,48,1.8*(1-auf)+.5,'#8a5a14',a)}g.restore();
        for(const v of[-1,1]){g.globalAlpha=a;g.fillStyle='#ffffff';g.fillRect(X+v*(B_+8)-4,18,8,Y0-18);g.fillStyle='#e0c890';g.fillRect(X+v*(B_+8)+1,18,3,Y0-18);g.fillStyle='#ffd860';g.fillRect(X+v*(B_+8)-6,14,12,5);g.fillRect(X+v*(B_+8)-6,Y0-4,12,5)}},{hinten:1});
      tkSpaeter(560,()=>{kfStrahlen(X,40,190,'#ffe9a0',1700,18);B&&alivePa().length&&B.pa.forEach((m,i)=>{const[a,b]=pF(m);kfStrahl(X,36,a,b,11,HS_GOLD,1500,i*70)})});tkSpaeter(420,()=>ulFedern('#ffffff',26,1900));return 920},
    heilt(m,x,y){kfSegnen(x,y,HS_GOLD,{n:3,r:46});tkEngel(m,1200);tkStern(x,y,30,'#fff0c0',8,460)}},
  walkuerenritt:{col:'#bfe8ff',z:8,vor(z){const u=z.u,[,my]=ulMitte(z.ts);tkGrund('#081030',.8,2700);kfWolken(2600,['#1c2850','#3a4c84'],.9);for(let i=0;i<5;i++)tkSpaeter(rnd(80,1300),()=>tkBlitz(rnd(10,200),-10,rnd(10,200),rnd(50,90),'#bfe8ff',240,2));
      // Drei geflügelte Reiterinnen aus Licht fegen von rechts oben durch die Reihen
      const R=[[0,-26,.92],[190,8,1.1],[380,-8,1]];R.forEach(([d,o,s],i)=>tkBild(980,k=>{const O=q=>[W+50-q*(W+150),my-20+o-84*(1-q)**2+Math.sin(q*9)*3],[x,y]=O(k),a=ulA(k,.08,.1);g.globalCompositeOperation='lighter';for(let j=1;j<12;j++){const[X,Y]=O(Math.max(0,k-j*.016));tkSchein(X,Y-14,25-j*1.6,j%2?'#5a9af0':'#bfe8ff',a*(.34-j*.025))}tkSchein(x,y-14,52,'#8ac8ff',a*.7);g.globalCompositeOperation='source-over';
        ulFluegel(x+5,y-20,34*s,.7+.3*Math.sin(now/75+i),'#bfe8ff',a);g.save();g.translate(x,y);g.scale(s*1.15,s*1.15);g.translate(-x,-y);kuDoppel(u,x,y,'strike',0,a*.95,'#d8f0ff',-.35);g.restore();if(Math.random()<.35)tkFunken(x+14,y-10,3,['#ffffff','#8ac8ff'],{vmax:60,g:60})},{warten:d}));return 500},
    trifft(t,x,y){const f=eF(t)[1],s=kfTreff(t,x,y,HS_STURM,1.1,{w:Math.PI,st:1.1,g:90});ulWucht(x,y,7,380,.1);for(const v of[-14,12])tkBlitz(x+v*2.4,-10,x+v*.4,f,'#bfe8ff',340,2.6);kfHieb(x,y,.35,52*s,HS_STURM,8,520);tkRing(x,f,64*s,'#8ac8ff',620,.32,5);tkStern(x,y,42*s,'#e8f8ff',9,420)}},
  vorhang:{faellt(t){const x=Math.max(74,Math.min(196,eC(t)[0]));tkGrund('#12020a',.75,2700);tkBild(2300,k=>{const T=k*2300,q=EASE.o(ulK(T,0,420))*(1-EASE.io(ulK(T,1640,2150)));for(const v of[-1,1])hsVorhang(x,v,q,ulA(k,.04,.1))});
      // Rampenlicht auf dem geschlossenen Samt
      tkBild(1500,k=>{const a=ulA(k,.12,.1)*(.8+.2*Math.sin(now/90));tkSchein(x,96,74,'#ffd890',a*.45);for(let i=0;i<7;i++)tkSchein(x-78+i*26,180,13,'#ffe0a0',a*.8)},{hell:1,warten:380})},
    trifft(t,x,y,n){const l=n===6,w=[.5,-.6,1.3,-.1,.9,-1.2,-.5][n%7];tkHieb(x+[0,8,-9,5,-6,3,0][n%7],y+[-8,6,2,-4,9,-2,0][n%7],w,l?92:44+t.s*4,l?'#ffe9a0':'#ffd0a0',l?9:4,l?640:300);tkFunken(x,y,l?34:7,['#ffe9a0','#ff5a6a','#ffffff'],{vmin:50,vmax:l?240:130,g:120});
      if(l){ulBlitz(180,'#ffe0c0',.5);ulWucht(x,y,11,560,.18);tkHieb(x,y,.55,80,'#ff5a6a',6,600,50);kfTreff(t,x,y,KF_BLUT,1.1);
        // Rosen fallen auf die Bühne
        const R=tkRnd(18,()=>[x+rnd(-80,80),rnd(0,.35),rnd(0,6),rnd(-10,10)]);tkBild(1500,k=>{for(const[X,d,p,s]of R){const q=(k-d)/.6;if(q<0||q>1)continue;g.save();g.globalAlpha=Math.min(1,(1-q)*3);g.translate(X+Math.sin(q*6+p)*6+s*q,-10+q*180);g.rotate(q*5+p);ulKreis(0,0,3.4,'#7a0818');ulKreis(-.6,-.6,2.3,'#e02a44');ulKreis(-1,-1,1,'#ff8a9a');g.fillStyle='#3a7a2a';g.fillRect(2.4,-.6,5,1.2);g.restore()}})}}},
  wildejagd:{col:'#a8b0ff',z:7,vor(z){const[mx,my]=ulMitte(z.ts);tkGrund('#050720',.85,2900);kfMondNacht(2800,70,34,26,['#f0f2ff','#c0c8f0','#7a8cff'],['#141a44','#1e2454']);
      const L=tkRnd(11,i=>[i*62+rnd(0,30),(i*37)%64-34,.8+i%3*.24,rnd(0,6)]).sort((a,b)=>a[1]-b[1]);
      L.forEach(([d,o,s,p])=>tkBild(1050,k=>{const O=q=>[W+60-q*(W+170),my+o*.7+8-126*(1-Math.min(1,q*1.6))**2-40*ulK(q,.75,1)**2],[x,y]=O(k),[X,Y]=O(Math.min(1,k+.02)),a=ulA(k,.06,.14),w=Math.max(-.7,Math.min(.4,Math.atan2(Y-y,x-X)));for(let j=1;j<6;j++){const[c,e]=O(Math.max(0,k-j*.018));kfMal(j%4,j%2?'#4a5ad0':'#8a9cff',c+6,e-14*s,15*s-j,j+k*5,a*(.42-j*.06))}g.save();g.translate(x,y);g.rotate(-w);kfWolf(0,0,s,k*34+p,a,['#8aa0ff','#0c0e2c','#2e3480']);g.restore()},{warten:d,hinten:o<-8?1:0}));
      kfBallen(2300,tkRnd(24,()=>({x:W+rnd(0,40),y:rnd(40,170),vx:rnd(-460,-240),vy:rnd(-10,16),b:1.1,h:0,r0:10,r1:rnd(20,34),d:rnd(0,900),l:rnd(900,1300),F:['#8090e0','#4a58b0','#28306a','#141a40'],a:.2})),{hell:1});return 540},
    trifft(t,x,y,n){const F=['#ffffff','#a8b8ff','#4a5ae8','#141a48'],s=kfTreff(t,x,y,F,1.1,{w:Math.PI,st:1,g:80});ulWucht(x,y,7,380,.1);kfKralle(x,y,s,F,1);tkSpaeter(120,()=>{kfKralle(x,y,s*.9,F,-1);tkMaul(x,y,1.3+t.s*.12,'#6a7cff',480)});tkRing(x,eF(t)[1],62*s,'#8a9cff',620,.32,5)}},
  phalanx:{col:'#ffd060',z:8,vor(z){const u=z.u,v=lookOf({...u,ohneW:0}).w||EQ.hauptmannsspeer.v,[mx,my]=ulMitte(z.ts),X=Math.min(214,Math.max(...z.ts.map(t=>eF(t)[0]+t.s*12))+30);tkGrund('#2c1a04',.7,2500);kfLicht(X,my,110,'#ffc040',1900,.7,.3);
      for(let i=0;i<6;i++){const y=my-40+i*17,x0=X+(i%2)*13;tkBild(2100,k=>{const T=k*2100,q=EASE.o(ulK(T,i*40,300+i*40)),st=EASE.i(ulK(T,560,660)),zur=EASE.io(ulK(T,900,1150)),a=Math.min(1,T/220)*(1-ulK(T,1550,2050)),x=x0+70*(1-q)-26*st*(1-zur);g.save();g.globalCompositeOperation='lighter';tkSchein(x,y-14,28,'#ffb830',a*.45);g.restore();
        const H={...u,ohneW:1};kuDoppel(H,x,y,st>0&&zur<1?'strike':'idle',0,a*.88,'#ffd878');g.globalAlpha=a;kuSpeer(x-15-13*st*(1-zur),y-16,Math.PI*1.0,v,1.35);
        // runder Schild vor jedem Mann
        ulKreis(x-4,y-13,7.4,'#6a3c08',a);ulKreis(x-4,y-13,6.2,'#ffd860',a);ulKreis(x-4,y-13,3.6,'#c8342c',a);ulKreis(x-4,y-13,1.6,'#fff4c0',a);if(st>0&&zur<.5){g.globalCompositeOperation='lighter';g.globalAlpha=a*(1-zur)*.8;ulVieleck([[x-66-52*st,y-16],[x-30,y-19],[x-30,y-13]],'#fff0b0')}},{hinten:i<2?1:0})}
      tkSpaeter(180,()=>shake(3,300*spdF()));return 655},
    trifft(t,x,y){const f=eF(t)[1],s=kfTreff(t,x,y,HS_GOLD,1.15,{w:Math.PI,st:.8,g:60});ulWucht(x,y,8,420,.12);for(const v of[-13,0,13])tkSpaeter(Math.abs(v)*4,()=>kfLanze(x,y+v*s*.8,HS_GOLD,s*.62,480));tkRing(x,f,64*s,'#ffc040',620,.32,5);tkStern(x,y,44*s,'#fff0b0',9,420)}},
  kessellichter:{col:'#ffe0a0',z:9,vor(z){const n=z.ts.length;tkGrund('#04060f',.86,3000);tkBild(2900,k=>ulSternhimmel(ulA(k,.2,.25)*.6),{hinten:1});
      // Genau 212 Lichter, für jeden Menschen aus Kessel eines
      const Z=z.ts.map(eC),P=tkRnd(212,i=>[rnd(-6,W+6),rnd(96,182),rnd(0,260),rnd(24,120),rnd(0,6.28),i%n,rnd(0,300),rnd(.8,1.7)]);
      tkBild(2000,k=>{const T=k*2000;for(const[x,y,d,h,p,j,l,r]of P){const q=EASE.o(ulK(T,d,d+800)),v=EASE.i(ulK(T,900+l,1250+l));if(q<=0||v>=1)continue;const[a,b]=Z[j],X=x+Math.sin(T/420+p)*6,Y=y-h*q,c=X+(a-X)*v,e=Y+(b-Y)*v-Math.sin(v*Math.PI)*18,al=Math.min(1,q*3)*(.75+.25*Math.sin(now/90+p));if(v>0){const w=Math.max(0,v-.12);g.globalAlpha=al*.5;g.strokeStyle='#ffc860';g.lineWidth=r;g.beginPath();g.moveTo(X+(a-X)*w,Y+(b-Y)*w-Math.sin(w*Math.PI)*18);g.lineTo(c,e);g.stroke()}
        ulKreis(c,e,r*3.2,'#ffa030',al*.2);ulKreis(c,e,r*1.6,'#ffd070',al*.55);g.globalAlpha=al;g.fillStyle='#fffbe8';g.fillRect(c-r*.5,e-r*.8,r,r*1.6)}},{hell:1});return 1230},
    trifft(t,x,y){const f=eF(t)[1],s=kfTreff(t,x,y,KF_LICHT,1.25,{g:-50});ulWucht(x,y,8,460,.12);kfStrahlen(x,y,120*s,'#ffd070',860,16);ulSaeule(x,f-2,12+t.s*4,'#fff0c0','#ffa030',860,.7);tkRing(x,f,72*s,'#ffd070',700,.32,6);tkSpaeter(260,()=>kfFunken(x,y,22,['#fffbe8','#ffd070','#ffa030'],{v0:30,v1:120,g_:-70,l1:1300}))}},
  prismenklinge:{col:'#dfe8ff',z:6,vor(z){const t=z.t;if(!t)return;const[x,y]=eC(t),M=[x+34,y-52],[a,b]=pC(z.u);tkGrund('#080a22',.78,2700);tkBild(2400,k=>ulSternhimmel(ulA(k,.15,.25)*.7),{hinten:1});
      tkBild(2050,k=>{const T=k*2050,q=EASE.o(ulK(T,0,330)),zu=EASE.i(ulK(T,360,600)),gr=EASE.o(ulK(T,580,760)),al=1-ulK(T,1680,2050);
        if(zu<1)LV_EL.forEach((e,i)=>{const w=i*1.047+T/330,R=46*(1-zu);lvWaffe('schwert',e,a+(M[0]-a)*q+Math.cos(w)*R,b-24+(M[1]-b+24)*q+Math.sin(w)*R*.75,w+Math.PI*(1-zu)*.5+2.5*zu,1.1,Math.min(1,T/160))});
        if(gr>0){// Eine Klinge aus sechs Farben, die mit jedem Hieb schwingt
          const n=Math.min(5.99,Math.max(0,(T-760)/130)),h=n%1,W_=T<760?2.45:2.45+[1,-1][n&1]*(.95-1.9*EASE.o(h))*(T<1540?1:0),l=70+t.s*9;g.save();g.translate(M[0]-10*gr,M[1]+10*gr);g.rotate(W_);g.globalCompositeOperation='lighter';tkSchein(l*.45,0,l*.8,'#c8d8ff',al*.5);g.globalCompositeOperation='source-over';g.globalAlpha=al*gr;const V=o=>[[l+o*2,0],[l*.82,-6-o],[0,-5-o],[0,5+o],[l*.82,6+o]];ulVieleck(V(2),'#ffffff');ulVieleck(V(0),hsVerlauf(0,0,l,0,...LV_EL.map((e,i)=>[i/5,LV_F[e][1]])));ulVieleck([[l-3,0],[l*.8,-2],[2,-1.6],[2,1.6],[l*.8,2]],'#ffffff');
          ulVieleck([[-3,-13],[4,-10],[4,10],[-3,13]],'#ffffff');g.fillStyle='#a8b8e8';g.fillRect(-19,-2,17,4);ulKreis(-20,0,3.4,'#ffffff',al*gr);g.restore()}});tkSpaeter(590,()=>{tkGlanz(...M,60,'#ffffff',380,.8);kfStrahlen(...M,90,'#c8d8ff',620,12)});return 700},
    trifft(t,x,y,n){const e=LV_EL[n%6],F=LV_F[e],l=n===5,w=n%2?.62:-.62;lvTreffer(e,t,x+(n%3-1)*7,y+(n%2?6:-6),l?1.3:.85);kfHieb(x,y,w,(l?70:48)+t.s*4,[F[3],F[2],F[1],F[0]],l?10:6,460);if(l){ulBlitz(200,'#e8f0ff',.55);ulWucht(x,y,11,560,.18);LV_EL.forEach((q,i)=>tkRing(x,y,40+i*13,LV_F[q][1],620,1,4,i*40));kfStrahlen(x,y,130,'#ffffff',760,16);kfWelle(x,y,100,460,.12)}}},
  fruehlingsregen:{col:'#c8f08a',z:6,vor(z){tkGrund('#1c3410',.45,2500);kfWolken(2300,['#6a8a6a','#a8c098'],.45);
      const R=tkRnd(80,()=>[rnd(-10,W+30),rnd(0,1),rnd(5,11),rnd(1.4,2.4)]);tkBild(2200,k=>{const a=ulA(k,.12,.25);g.lineWidth=1.1;R.forEach(([x,o,l,v],i)=>{if(!kfDa(i))return;const q=(o+k*v)%1,Y=-10+q*190;g.globalAlpha=a*.6;g.strokeStyle=i%3?'#d8ffb8':'#ffffff';g.beginPath();g.moveTo(x-q*14,Y);g.lineTo(x-q*14-l*.12,Y+l);g.stroke()})},{hell:1});
      // Regenbogen über der Gruppe
      tkBild(2100,k=>{const a=ulA(k,.3,.3)*.4,q=EASE.o(ulK(k,.05,.45));g.lineWidth=3.2;['#ff7a7a','#ffc05a','#fff07a','#8ae07a','#7ac0ff','#b08aff'].forEach((c,i)=>{g.globalAlpha=a;g.strokeStyle=c;g.beginPath();g.ellipse(232,104,96-i*3,86-i*3,0,Math.PI,Math.PI*(1+q));g.stroke()})},{hell:1,hinten:1});
      B.pa.forEach((m,i)=>{const[x,f]=pF(m);for(const[d,e,r]of[[-13,2,7],[11,4,6],[-2,7,5]])haBluete(x+d,f+e,r,1700,200+i*90+d*4,d<0?undefined:['#e0a020','#ffe07a','#fffbe0'],.5)});return 460},heilt:(m,x,y)=>{kfSegnen(x,y,KF_WALD);tkHeilung(x,y,'#c8f08a','#ffffff','bluete')}},
  waldriese:{col:'#a8e07a',z:9,vor(z){const[mx,my]=ulMitte(z.ts),X=Math.max(56,mx-26),Y=my-8,s=1.02,br=Math.max(30,...z.ts.map(t=>Math.abs(eF(t)[0]-mx)+8));tkGrund('#0a200c',.7,3200);kfWolken(3000,['#0c2c10','#1c4a1c'],.8);kfLicht(mx,my,150,'#6ac04a',2500,.7,.2);ulRisse(X,Y,2900,'#8ae05a',12,90);kfStaub(X,Y,18,110,KF_ERDE,17,1300);tkSplitter(X,Y-6,24,['#5a3a20','#8a6238','#4a4030','#6ab04a'],1.4);shake(5,700*spdF());
      const D=2900,L=k=>{const T=k*D;return{T,auf:EASE.o(ulK(T,40,560))*(1-EASE.i(ulK(T,2150,2800))),ho:EASE.io(ulK(T,480,800)),h:EASE.i(ulK(T,880,1010)),a:1-ulK(T,2600,2900)}};
      tkBild(D,k=>{const q=L(k);hsRiese(X,Y,s,q.auf,q.a)},{hinten:1});
      // Die Arme holen über dem Kopf aus und schlagen vor ihm auf den Boden
      tkBild(D,k=>{const q=L(k);if(q.auf<=.05)return;const dy=(1-q.auf)*118*s;g.beginPath();g.rect(-96,-90,W+192,my+110);g.clip();for(const v of[-1,1]){const S_=[X+v*25*s,Y-76*s+dy],O=[X+v*(44-6*q.ho)*s,Y-(34+104*q.ho)*s+dy],Z_=[mx+v*br*.7,my-4+dy],H=[O[0]+(Z_[0]-O[0])*q.h,O[1]+(Z_[1]-O[1])*q.h];hsHolz(S_,[(S_[0]+H[0])/2+v*20*s*(1-q.h*.4),(S_[1]+H[1])/2-6*s],H,10.5*s,8*s,q.a);hsHand(H[0],H[1]-3,.92*s,.35+.65*q.ho,v*.2*(1-q.h)+Math.PI*q.h*.98,q.a)}});return 1005},
    trifft(t,x,y,n,z){const f=eF(t)[1],s=kfTreff(t,x,f-10,KF_WALD,1.2,{st:1.2,g:260});if(!n){const[mx,my]=ulMitte(z.ts);ulWucht(mx,my,15,800,.15);tkRing(mx,my,170,'#a8e07a',900,.34,10);kfStaub(mx,my,24,190,KF_ERDE,20,1400)}kfWurzeln(x,f,4,46*s,6,1100,{weit:14*s});tkSplitter(x,f-6,16,['#5a3a20','#8a6238','#8ad85a'],1.3);tkSpaeter(300,()=>haBluete(x,f-2,12+t.s*3,1100,0,undefined,.6))}},
  kehlbiss:{col:'#f0d080',z:6,vor(z){const t=z.t;if(!t)return;const[x,y]=eC(t),s=.72+t.s*.12;tkGrund('#180a04',.82,2100);kfMondNacht(2000,Math.min(230,x+110),30,20,['#fff6d8','#f0d8a0','#ffb040'],['#2a1a10','#3a2414']);
      tkBild(1500,k=>{const T=k*1500,q=EASE.o(ulK(T,40,460)),sp=EASE.i(ulK(T,480,640)),a=Math.min(1,T/180)*(1-ulK(T,900,1450)),auf=T<480?.62*q:.62*(1-sp),X=x+150-60*q-66*sp*(.7+s*.4),Y=y-16+12*sp;g.save();g.globalCompositeOperation='lighter';tkSchein(X+30,Y,120*s,'#ffb040',a*.4);g.restore();for(let i=2;i>0;i--)if(sp>0&&sp<1)ulWolfskopf(X+i*18,Y,s,auf,a*.18,UL_WOLF_GOLD);ulWolfskopf(X,Y,s,auf,a*.96,UL_WOLF_GOLD)});return 635},
    trifft(t,x,y){const s=kfTreff(t,x,y,KF_BLUT,1.3,{g:200});ulWucht(x,y,13,620,.2);ulBlitz(160,'#ffe0b0',.5);tkMaul(x,y,2+t.s*.2,'#ff9a50',620);kfKralle(x,y,s,KF_LICHT,1,680);tkRing(x,eF(t)[1],70*s,'#ffb040',620,.32,6);kfStrahlen(x,y,96*s,'#ffb040',620,11)}},
  blutsarg:{col:VP_ROT,z:7,vor(z){const t=z.t;if(!t)return;const[x,f]=eF(t),y=eC(t)[1],s=.86+t.s*.2,Y=f-33*s;tkGrund('#12020a',.84,2700);tkBild(2500,k=>vpMond(Math.min(240,x+96),34,20,ulA(k,.15,.2),ulK(k,.1,.4)),{hinten:1});vpLache(x,f+2,44*s,2300);for(let i=0;i<8;i++){const w=i*.785;vpFaden([x+Math.cos(w)*66,f-20+Math.sin(w)*44],[x,y],520,i*35,12)}
      tkBild(1800,k=>{const T=k*1800,zu=EASE.io(ulK(T,220,560)),a=Math.min(1,T/260)*(1-ulK(T,1420,1500));hsSarg(x+(T>690&&T<1000?Math.sin(T/11)*1.6:0),Y+(1-EASE.o(ulK(T,0,320)))*30,s,zu,a)});
      // Lanzen fahren von allen Seiten hinein und bleiben stecken
      for(let i=0;i<9;i++){const w=-Math.PI*.96+i*.24*Math.PI*.97,l=52+t.s*6;tkBild(1080,k=>{const T=k*1080,q=EASE.i(ulK(T,0,170)),a=1-ulK(T,820,900);g.globalAlpha=a;const R=96*(1-q)-6;vpLanze(x+Math.cos(w)*R*s,Y+Math.sin(w)*R*s*.95,w+Math.PI,l,3.2)},{warten:520+i*22,hinten:i%3===2?1:0})}return 690},
    trifft(t,x,y,n,z){const s=kfTreff(t,x,y,VP_GLUT,1.1,{still:1,g:260});ulWucht(x,y,10,560,.17);vpTropfen(x,y,22,1.2);tkSpaeter(720,()=>{ulBlitz(160,'#ffb0bc',.4);kfWelle(x,y,96*s,460,.12);vpTropfen(x,y,34,1.6);tkSplitter(x,y,26,['#ff5a6c','#8a0a20','#30030e'],1.4);kfStoss(x,y,VP_DUNST,16,130*s,20*s,{dunkel:1,a:.7});tkRing(x,y,64*s,VP_ROT,560,1,5)});for(let i=0;i<4;i++)vpFaden([x+rnd(-9,9),y+rnd(-5,6)],()=>pC(z.u),760,480+i*70,17)},heilt:vpHeilt}
});

/* ---------- Meisterhafte Techniken: zusätzliche Bilder ---------- */
const HS_PRUNK={licht:KF_LICHT,feuer:KF_GLUT,eis:KF_NEBEL,blitz:['#ffffff','#ffe860','#a878ff','#3c2480'],natur:KF_WALD,dunkel:KF_NACHT,stahl:['#ffffff','#ffe9a0','#e0a030','#5a3a10'],blut:KF_BLUT};
// Krone aus Sternen über dem Helden, sobald er eine gemeisterte Technik beginnt
function hsKrone(u,F){kfLicht(...pF(u),52,F[1],1100,.7,.2);tkRing(...pF(u),40,'#ffe07a',700,.32,4);tkBild(1100,k=>{const[x,y]=pC(u),a=ulA(k,.15,.25),q=EASE.o(ulK(k,0,.35));for(let i=0;i<7;i++){const w=i*.898+now/520,X=x-1+Math.cos(w)*17*q,Y=y-24-4*q+Math.sin(w)*4.5,r=(i%2?2.6:3.8)*q;g.globalAlpha=a;ulVieleck([[X,Y-r*1.7],[X+r*.4,Y-r*.4],[X+r*1.3,Y],[X+r*.4,Y+r*.4],[X,Y+r*1.7],[X-r*.4,Y+r*.4],[X-r*1.3,Y],[X-r*.4,Y-r*.4]],i%2?'#ffffff':'#ffd850')}},{hell:1})}
// Großer Einschlag, einmal je Gegner; das Motiv folgt dem Element
function hsPrunk(t,x,y,el){const F=HS_PRUNK[el]||HS_PRUNK.stahl,f=eF(t)[1],s=kfS(t);kfStrahlen(x,y,118*s,F[1],820,14);tkRing(x,f,96*s,F[1],820,.32,7,60);tkRing(x,f,64*s,'#ffffff',640,.32,3,150);kfFunken(x,y,22,F.slice(0,3),{v1:330*s,g_:120});
  if(el==='licht')tkBild(1000,k=>{const q=(1.2+EASE.o(ulK(k,0,.4))*2.2)*s;g.translate(x,y-6);g.rotate(-k*1.1);g.scale(q,q);g.globalAlpha=(1-ulK(k,.35,1))*.75;tkSonnenwappen('#ffd050','#ffffff')()},{hell:1});
  else if(el==='feuer'){for(let i=0;i<7;i++){const w=i*.898;tkFeuer(x+Math.cos(w)*34*s,f+Math.sin(w)*11*s,8*s,(30+i%3*9)*s,950,undefined,90+i*35)}}
  else if(el==='eis')for(let i=0;i<9;i++){const w=i*.698,hi=Math.sin(w)<0;tkBild(1050,k=>kfKristall(x+Math.cos(w)*36*s,f+Math.sin(w)*11*s,(24+i%3*9)*s,4*s,Math.cos(w)*.5,EASE.o(Math.min(1,k*6)),1-ulK(k,.7,1)),{hinten:hi,warten:60+i*25})}
  else if(el==='blitz')for(let i=0;i<4;i++)tkSpaeter(i*70,()=>tkBlitz(x+rnd(-60,60),-20,x+(i-1.5)*16*s,f,i%2?'#ffe860':'#bfa0ff',320,2.8));
  else if(el==='natur'){for(let i=0;i<8;i++){const w=i*.785,X=x+Math.cos(w)*30*s,Y=f+Math.sin(w)*10*s;haBluete(X,Y,(7+i%3*2.4)*s,1100,100+i*40,i%2?undefined:['#e0a020','#ffe07a','#fffbe0'],.6)}kfWurzeln(x,f,5,50*s,5,1050,{weit:15*s})}
  else if(el==='dunkel'){kfStoss(x,y,KF_DUNKEL,14,130*s,21*s,{dunkel:1,a:.75});tkBild(1000,k=>{const q=EASE.o(ulK(k,0,.4)),a=1-ulK(k,.4,1);g.globalAlpha=a;for(let i=0;i<3;i++)ulSichel(x+Math.cos(i*2.09+k*4)*34*q*s,y+Math.sin(i*2.09+k*4)*24*q*s,(9+5*q)*s,i*2.09+k*7,i?'#a890ff':'#f4f0ff')},{hell:1})}
  else{for(const w of[-.75,.75])kfHieb(x,y,w,72*s,F,7,620,90);tkSplitter(x,y,18,['#ffffff','#c8d0e8','#e0a030'],1.3)}}
{const alt=tkRuf;tkRuf=function(n,...a){const r=alt(n,...a),z=tkAn();if(!z||!meister(z.u,z.k))return r;
  try{const el=SK[z.k].el||(z.u.wolfG?'blut':'stahl');
    if(n==='start')hsKrone(z.u,HS_PRUNK[el]);
    else if(n==='trifft'){const[t,x,y]=a;z.voll=z.voll||new Set();if(!z.voll.has(t)){z.voll.add(t);hsPrunk(t,x,y,el)}}
    else if(n==='heilt'){const[m,x,y]=a;kfStrahlen(x,y,56,'#ffe07a',900,10);tkStern(x,y,40,'#fff0b0',10,560);tkEngel(m,1100)}
    else if(n==='keimt'){const[x,y]=eC(a[0]);haBluete(x,y,22,1200,160,['#e0a020','#ffe07a','#fffbe0'])}}catch(e){console.error(e)}
  return r}}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
  'Meisterhaft: ein Viertel stärker.':'Mastered: a quarter stronger.','Saatkorn ↑':'Seed ↑',
  'Morgenklinge':'Dawnblade','Ein riesiges Schwert aus Licht fällt vom Himmel. Trifft Gegner unter einem Drittel LP noch härter.':'A giant sword of light falls from the sky. Hits even harder below a third of the enemy’s HP.',
  'Eichenfaust':'Oaken Fist','Eine Faust aus Wurzeln bricht aus dem Boden und schlägt zu. Der Gegner handelt 2 Runden lang als Letzter.':'A fist of roots bursts from the ground and strikes. The enemy acts last for 2 rounds.',
  'Neumond':'New Moon','Ein schwarzer Mond verschluckt den Gegner und zerbricht. Ein Viertel des Schadens heilt Kael.':'A black moon swallows the enemy and breaks apart. A quarter of the damage heals Kael.',
  'Polarlicht':'Northern Lights','Das Nordlicht fällt auf alle Gegner. Seine Farben heilen die Gruppe 3 Runden lang.':'The northern lights fall on all enemies. Their colors heal the party for 3 rounds.',
  'Titanenhieb':'Titan’s Blow','Branns Waffe wächst zur Waffe eines Riesen. Die halbe Abwehr des Gegners hilft nicht.':'Brann’s weapon grows to a giant’s size. Ignores half of the enemy’s defense.',
  'Dreifacher Fluch':'Threefold Curse','Feuer, Eis und Dunkelheit treffen nacheinander alle Gegner.':'Fire, ice and darkness hit all enemies, one after another.',
  'Himmelspforte':'Heaven’s Gate','Heilt die ganze Gruppe stark. Gefallene stehen mit einem Drittel ihrer LP wieder auf.':'Greatly heals the whole party. Fallen allies rise again with a third of their HP.',
  'Walkürenritt':'Ride of the Valkyries','Drei Walküren reiten mit dem Sturm durch alle Gegner. Der Angriff der Gruppe steigt für 3 Runden.':'Three valkyries ride the storm through all enemies. Raises the party’s attack for 3 rounds.',
  'Letzter Vorhang':'Final Curtain','Der Vorhang fällt. Dahinter sticht Serana siebenmal zu, der letzte Stich ist immer ein Volltreffer.':'The curtain falls. Behind it, Serana stabs seven times, and the last stab is always a critical hit.',
  'Wilde Jagd':'Wild Hunt','Ein Rudel aus Geisterwölfen stürzt vom Himmel. Senkt den Angriff aller Gegner für 3 Runden.':'A pack of ghost wolves plunges from the sky. Lowers the attack of all enemies for 3 rounds.',
  'Phalanx':'Phalanx','Eine Reihe aus goldenen Speerträgern stößt zu. Die Abwehr der Gruppe steigt für 3 Runden.':'A line of golden spearmen strikes. Raises the party’s defense for 3 rounds.',
  'Lichter von Kessel':'Lights of Kessel','Zweihundertzwölf Lichter steigen auf, eins für jeden Namen. Sie treffen alle Gegner.':'Two hundred and twelve lights rise, one for every name. They hit all enemies.',
  'Prismenklinge':'Prism Blade','Sechs Klingen werden zu einer und treffen mit jedem Element einmal. Danach leuchten alle sechs Kugeln.':'Six blades become one and strike once with every element. Afterwards all six orbs glow.',
  'Frühlingsregen':'Spring Rain','Warmer Regen heilt die Gruppe. Gepflanzte Saatkörner werden um die Hälfte stärker.':'Warm rain heals the party. Planted seeds become half again as strong.',
  'Waldriese':'Forest Giant','Ein Riese aus Holz und Moos steht auf und schlägt zu. Alle Gegner handeln 2 Runden lang als Letzte.':'A giant of wood and moss rises and strikes. All enemies act last for 2 rounds.',
  'Kehlbiss':'Throat Bite','Riesige Kiefer aus Mondlicht schnappen zu. Trifft Gegner unter einem Drittel LP noch härter.':'Giant jaws of moonlight snap shut. Hits even harder below a third of the enemy’s HP.',
  'Blutsarg':'Blood Coffin','Ein Sarg aus Blut schließt sich, Lanzen fahren hinein. Ein Drittel des Schadens heilt Kael.':'A coffin of blood closes and lances drive into it. A third of the damage heals Kael.'
});
{const p=['{0} beherrscht {1} jetzt meisterhaft!','{0} has mastered {1}!'];I18N_P.push(p);
I18N_RX.unshift({rx:/^([\s\S]+?) beherrscht ([\s\S]+?) jetzt meisterhaft!$/,names:['0','1'],en:p[1]})}
