// Sunseal · Vampirgestalt: die Vampirfürstin, ihr nächtliches Angebot, halbe LP am Tag und mehr in der Nacht,
// dazu Blutkünste und Ultimate „Karmesinnacht“ für Kael und Kaela
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach vampirbild.js, vor start.js).
// Fledermäuse, Schwingen, Blut und die Bilder der Blutkünste stehen in blutbild.js.
// Gegenstück zur Wolfsgestalt (nachtwesen.js, wolfsgestalt.js). Man trägt immer nur eines: f.halbwolf oder f.vampir.

/* ---------- Der Preis: LP nach Tageszeit ---------- */
const VP_TAG=.5,VP_NACHT=1.5;
const vpBlut=()=>!!(S&&S.flags&&S.flags.vampir&&!S.tt);
const vpFaktor=p=>p===1?VP_TAG:p===2?VP_NACHT:1,vpPhase=()=>vpBlut()?isNight()?2:1:0;
const vpRoh=stats;
stats=function(m){const s=vpRoh(m);if(m&&m.id==='kael'&&vpBlut())s.mhp=Math.max(1,Math.round(s.mhp*vpFaktor(vpPhase())));return s};
// Wechselt Tag und Nacht (oder kommt und geht das Blut), bleibt der Anteil der LP gleich. S.vpP merkt sich die letzte Phase.
function vpTick(){
  if(!S||!S.party||S.tt||mode!=='walk')return;
  const neu=vpPhase(),alt=S.vpP||0;if(neu===alt)return;S.vpP=neu;
  const m=S.party.find(x=>x.id==='kael');if(!m)return;
  const r=vpRoh(m).mhp,a=Math.max(1,Math.round(r*vpFaktor(alt))),b=Math.max(1,Math.round(r*vpFaktor(neu)));
  if(m.hp>0)m.hp=m.hp>=a?b:Math.max(1,Math.min(b,Math.round(m.hp*b/a)));
  if(alt&&neu)setTimeout(()=>{if(S&&mode==='walk'&&vpPhase()===neu)toast(neu===2?'Die Nacht stärkt dein Blut. Mehr LP.':'Die Sonne zehrt an dir. Halbe LP.')},OUTDOOR.has(S.map)?1700:0);
}
{const alt=healAll;healAll=function(){if(S&&!S.tt)S.vpP=vpPhase();return alt()}}
// Zeile im Zustandsmenü
const vpZeile=()=>!vpBlut()?'':isNight()?'Vampirblut: In der Nacht mehr LP':'Vampirblut: Am Tag halbe LP';

/* ---------- Aussehen ---------- */
LK.vampirfuerstin={hair:'#ece6f2',hs:'long',fem:1,skin:'#efe2ea',a:{t:'robe',c:'#4a0a1e',trim:'#e0b040',sash:'#1a0a14'},cape:'#16080f',legs:'#140c12',h:{t:'krone',c:'#e0b040',st:'#d83a34'}};
NF.vampirfuerstin={f:'offen',auge:'schmal',iris:'#e01838',lippe:'#a00c2c',kette:'#ff2a44',spott:1,hut:'krone'};
NF_EXTRA.vampirfuerstin=NF_EXTRA.vampir;A_EXTRA.vampirfuerstin=A_EXTRA.vampir;nfAnmelden('vampirfuerstin');
PORT['Vampirfürstin']='vampirfuerstin';

{const alt=lookOf;lookOf=function(m){const l=alt(m);if(!m||m.id!=='kael'||!m.vampG)return l;
  return{...l,hair:S&&S.fem?KA_NACHT:'#e6e2ee',skin:'#e8dae4',cape:'#1c0a16',scarf:null,a:{...l.a,cape:'#1c0a16'},w:S&&S.fem?VP_SENSE:VP_KLINGE,vampX:{fl:Math.floor(now/190)%4}}}}

/* ---------- Blutkünste: Werte und Wirkung ---------- */
Object.assign(SK,{
  vampirgestalt:{n:'Vampirgestalt',mp:6,t:'self',d:'Kael wird zum Vampir: Schwingen, eine Waffe aus Blut und ein eigenes Menü mit Blutkünsten. Jeder Angriff heilt.'},
  blutbiss:{n:'Blutbiss',mp:5,t:'en',d:'Ein Biss, der die Hälfte des Schadens als LP zurückgibt.'},
  fledermaus:{n:'Fledermaussturm',mp:10,t:'all',d:'Ein Schwarm fegt über alle Gegner. Manche sehen danach nichts mehr.'},
  bannblick:{n:'Roter Blick',mp:6,t:'en',d:'Schläfert einen Gegner ein. Bosse schlafen nicht, sie werden schwächer.'},
  nebelgestalt:{n:'Nebelgestalt',mp:7,t:'self',d:'Kael wird zu Nebel. Er fängt 3 Runden lang Schaden ab und nimmt Gift, Schlaf und Blindheit.'},
  blutpakt:{n:'Blutpakt',mp:4,t:'ally',nichtSelbst:1,d:'Kael gibt eigenes Blut und heilt damit einen anderen.'},
  blutlanze:{n:'Blutlanze',mp:9,t:'en',d:'Eine Lanze aus Blut. Durchbricht die Abwehr des Gegners.'},
  blutnebel:{n:'Blutnebel',mp:11,t:'all',d:'Roter Nebel schwächt alle Gegner für 3 Runden.'},
  rotestunde:{n:'Rote Stunde',mp:18,t:'all',d:'Dornen aus Blut brechen aus dem Boden. Das Blut der Gegner heilt die ganze Gruppe.'},
  blutruhe:{n:'Rückwandlung',mp:0,t:'self',d:'Kael wird wieder zum Menschen und nimmt die Waffe in die Hand.'}
});
const VP_LERN=[['blutbiss',1],['fledermaus',1],['bannblick',4],['nebelgestalt',5],['blutpakt',6],['blutlanze',8],['blutnebel',10],['rotestunde',12]];
function blutKuenste(m){return VP_LERN.filter(([,l])=>m.lv>=l).map(([k])=>k).concat('blutruhe')}
SK_ART.heilung.push('blutpakt');SK_ART.hilfe.push('vampirgestalt','bannblick','nebelgestalt','blutnebel','blutruhe');
{const alt=skillsOf;skillsOf=function(m){const ks=alt(m);if(m&&m.id==='kael'&&vpBlut()&&!m.vampG)ks.push('vampirgestalt');return ks}}
// Blutzauber ziehen Kraft aus Angriff und Magie; bruch = Anteil der Abwehr, der noch zählt
const vpZauber=(u,t,m,bruch=1)=>{let d=(u.st.atk*.55+u.st.mag*.8)*m*rnd(.92,1.08)-t.st.def*.4*bruch;if(t.guard)d*=.6;return Math.max(1,Math.round(d*Math.max(bufM(u,t),bufM(u,t,1))))};
function vpTrinken(u,v){v=Math.min(u.st.mhp-u.hp,Math.round(v));if(u.hp>0&&v>0){u.hp+=v;healFx(u,v)}}
Object.assign(NW_PSK,{
  // Verwandlung: Nebel steigt auf, Fledermäuse stürzen in den Helden, die Schwingen brechen hervor
  async vampirgestalt(u){
    ulBuehne(3300,['#06020e','#2a0a24','#8a1430'],['#30101c','#0a0408'],(k,a)=>{ulSternhimmel(a);vpMond(214,40,28,a,EASE.io(ulK(k,.12,.42)));vpWolken(a);vpSchloss(150,UL_BODEN,a,.8);ulBerge('#12040e',16,1.4,a)});
    ulAura(u,VP_ROT,1500);await castP(u,VP_ROT);sfx('blip');const[x,y]=pC(u);
    for(let i=0;i<4;i++)vpSchwarm([i%2?-20:W+20,20+i*34],[x,y],9,900,{breit:26,warten:i*110});
    ulBild(1500,k=>{const q=EASE.o(ulK(k,.1,.7));vpSchwingen(x,y-4,.75*q+.05,q,ulA(k,.15,.3)*.85)},1);
    kfLicht(x,y+17,90,VP_ROT,2200,.7,.3);for(let i=0;i<8;i++){const w=i*.785;vpFaden([x+Math.cos(w)*54,y+20+Math.sin(w)*16],[x,y],620,i*55,14)}shake(3,700*spdF());await sleep(720);
    for(let i=0;i<7;i++){u.vampG=i%2?0:1;u.flash=now+70;vpTropfen(x,y,7);shake(2+i,120);await sleep(150-i*13)}
    const[bx,by]=pF(u);u.vampG=1;u.vampVor={atk:u.st.atk,mag:u.st.mag,spd:u.st.spd};u.st.atk=Math.round(u.st.atk*1.2);u.st.mag=Math.round(u.st.mag*1.35);u.st.spd+=3;
    ulBlitz(420,'#ffd0d8',.8);ulSaeule(bx,by,24,VP_ROT,'#6a0418',800,.6);ulWelle(bx,by,VP_ROT,200,800);kfWelle(x,y,150,620,.12);kfStrahlen(x,y,120,VP_ROT,800,14);kfStoss(x,y,VP_DUNST,20,190,26,{dunkel:1,a:.7});kfFunken(x,y,30,['#ff9aa8','#ff3a50','#ffd0d8'],{v1:320});vpWirbel(x,y+18,46,64,16,1500,0,1);
    sfx('lvl');ulWucht(x,y,10,600,.16);vpTropfen(x,y,40,1.4);fx(x,y-24,'Vampir',VP_ROT);
    await sleep(800);await uncastP(u);quiet();
    if(!S.flags.vampG1){S.flags.vampG1=1;await bmsg(`${u.n}s Schatten bekommt Flügel. Das Herz schlägt langsamer.`,1600)}},
  async blutruhe(u){await castP(u,'#ffe9a0');const[x,y]=pC(u);u.flash=now+120;delete u.vampG;if(u.vampVor){Object.assign(u.st,u.vampVor);delete u.vampVor}
    kfStoss(x,y,['#fff4d8','#e0a0a0','#7a2a40','#2a0a16'],14,110,18,{a:.45});kfLicht(x,y+17,60,'#ffd890',800,.7);vpTropfen(x,y,12,.8);vpSchwarm([x,y],[x+60,-30],14,900);vpSchwarm([x,y],[x-70,-34],8,900,{warten:60});fxRing(x,y,'#ffe9a0');sfx('ok');await sleep(400);await uncastP(u);quiet()},
  async blutbiss(u,c){const t=retarget(c.t);if(!t)return;let d=0;
    await meleeP(u,t,async()=>{const h=t.hp;hurt(t,phys(u,t,1.4).d,1,{heavy:1});d=h-t.hp;await sleep(220)},{jump:1,hold:220});
    if(d>0){vpTrinken(u,d*.5);await sleep(350)}quiet();await afterHit(t)},
  async fledermaus(u){const ts=aliveEn();await castP(u,VP_ROT);
    for(let i=0;i<2;i++){for(const t of ts)if(t.hp>0)hurt(t,vpZauber(u,t,.58),1,{heavy:i===1});await sleep(300)}
    for(const t of ts)if(t.hp>0&&Math.random()<.35)addSt(t,'blind',2,1);
    await sleep(300);await uncastP(u);quiet();for(const t of ts)await afterHit(t)},
  async bannblick(u,c){const t=retarget(c.t);if(!t)return;await castP(u,VP_ROT);
    if(t.d.boss){const[x,y]=eC(t);setBuf(t,'schwach',3);fx(x,y-t.s*10-8,'Angriff ↓','#ffb0c0')}else addSt(t,'schlaf',3,1);
    await sleep(600);await uncastP(u);quiet()},
  async nebelgestalt(u){await castP(u,'#c8a0b8');const[x,y]=pC(u);delete u.sts;u.huelleP=Math.round(u.st.mag*1.1+u.st.atk*.4+20);setBuf(u,'huelle',3);fx(x,y-20,'Hülle '+u.huelleP,'#ffc0d0');sfx('ok');await sleep(600);await uncastP(u);quiet()},
  async blutpakt(u,c){const t=c.t,p=Math.min(u.hp-1,Math.round(u.st.mhp*.12));await castP(u,VP_ROT);
    if(t.hp<=0||t===u||p<1)await bmsg(t.hp<=0?'Zu spät für Heilung.':'Keine Wirkung.',600);
    else{const[a,b]=pC(u),s=stats(t),v=Math.min(s.mhp-t.hp,Math.round(s.mhp*.4+u.st.mag*.8));u.hp-=p;fx(a,b-12,p,'#ff9aa8');updPanel();await sleep(420);if(v>0)t.hp+=v;delete t.sts;healFx(t,Math.max(0,v));await sleep(600)}
    await uncastP(u);quiet()},
  async blutlanze(u,c){const t=retarget(c.t);if(!t)return;await castP(u,VP_ROT);
    await fxOrb(pC(u),eC(t),VP_ROT,360,4);hurt(t,vpZauber(u,t,2.1,.25),1,{heavy:1});await sleep(500);await uncastP(u);quiet();await afterHit(t)},
  async blutnebel(u){const ts=aliveEn();await castP(u,'#c02038');
    for(const t of ts){hurt(t,vpZauber(u,t,.6),1,{});if(t.hp>0){const[x,y]=eC(t);setBuf(t,'schwach',3);fx(x,y-t.s*10-8,'Angriff ↓','#ffb0c0')}await sleep(110)}
    await sleep(450);await uncastP(u);quiet();for(const t of ts)await afterHit(t)},
  async rotestunde(u){const ts=aliveEn();let sum=0;await castP(u,VP_ROT);
    for(const t of ts){const h=t.hp;hurt(t,vpZauber(u,t,1.75),1,{heavy:1});sum+=h-t.hp}
    shake(7,400);await sleep(650);
    for(const m of alivePa()){const s=m===u?u.st:stats(m),v=Math.min(s.mhp-m.hp,Math.round(sum*.12));if(v>0){m.hp+=v;healFx(m,v);await sleep(70)}}
    await sleep(450);await uncastP(u);quiet();for(const t of ts)await afterHit(t)}
});
// Der einfache Angriff mit der Blutwaffe heilt ein wenig
{const alt=doCmd;doCmd=async function(u,c){
  if(!(u&&u.vampG&&c&&c.type==='atk'))return alt(u,c);
  const en=B.en,h=en.reduce((a,e)=>a+e.hp,0);await alt(u,c);if(!B)return;
  const d=h-en.reduce((a,e)=>a+e.hp,0);if(d>0)vpTrinken(u,d*.2)}}
{const alt=battle;battle=async function(ids,o){vpTick();try{return await alt(ids,o)}finally{if(S&&S.party)for(const m of S.party){delete m.vampG;delete m.vampVor}}}}
{const alt=autoCmd;autoCmd=function(m){
  if(!m.vampG||(m.lb||0)>=100&&LB[lbId(m)])return alt(m);
  const ks=blutKuenste(m),kann=k=>ks.includes(k)&&m.mp>=SK[k].mp,en=aliveEn(),t=[...en].sort((a,b)=>a.hp-b.hp)[0];
  if(m.hp<m.st.mhp*.6&&kann('blutbiss'))return{type:'sk',k:'blutbiss',t};
  if(alivePa().filter(x=>x.hp<x.st.mhp*.6).length>1&&kann('rotestunde'))return{type:'sk',k:'rotestunde'};
  if(en.length>1&&kann('fledermaus'))return{type:'sk',k:'fledermaus'};
  if(kann('blutlanze'))return{type:'sk',k:'blutlanze',t};
  return alt(m)}}

/* ---------- Ultimate: Karmesinnacht ---------- */
LB.vampir={n:'Karmesinnacht'};UL_FARBE.vampir=['#ff5068','#4a0420'];
// Der Vampir steigt vor den Mond und breitet riesige Schwingen aus, zerfällt zu Fledermäusen und jagt durch die Reihen.
// Das Blut der Gegner sammelt sich zu einer Kugel, sie zerspringt, und Lanzen regnen herab. Ein Teil des Schadens heilt die Gruppe.
LBK.vampir=async function(u){
  const ens=aliveEn(),[mx,my]=ulMitte(ens),D=ens.map(t=>[t,lbd(u,t,2.1)]),KX=Math.max(70,Math.min(150,mx+10)),KY=38;let sum=0,voll=0;
  const treffer=(t,d,o)=>{if(t.hp<=0)return;const h=t.hp;hurt(t,Math.max(1,Math.round(d)),1,o);sum+=h-t.hp};
  ulBuehne(6300,['#05010c','#2c0628','#a01438'],['#3a0a1c','#080206'],(k,a)=>{ulSternhimmel(a);vpMond(196,46,24+EASE.o(ulK(k,.02,.25))*14,a,EASE.io(ulK(k,.2,.6)));vpWolken(a,22,.6);
    vpSchloss(262,UL_BODEN,a,.95);ulBerge('#12030e',22,2.3,a)});
  ulAura(u,VP_ROT,1000);u.pose='cast';await sleep(650);
  // Aufstieg vor den Mond, die Schwingen öffnen sich
  u.pose=null;await lbHin(u,190,78,460);u.pose='cast';const[ax,ay]=pC(u);sfx('blip');
  ulBild(1500,k=>{const q=EASE.o(ulK(k,.02,.4));vpSchwingen(ax,ay-6,.9,.12+q*.88+Math.sin(now/170)*.04,ulA(k,.06,.12))},1);
  for(let i=0;i<14;i++)vpSchwarm([ax,ay],[rnd(-30,W+30),rnd(-30,60)],2,1300,{breit:12,s:rnd(.7,1.2),warten:300+i*40});
  shake(5,900*spdF());await sleep(1250);
  // Er zerfällt zu Fledermäusen: drei Schwärme fegen durch die Reihen
  ulBlitz(260,VP_ROT,.5);kfStoss(ax,ay,VP_DUNST,16,120,22,{dunkel:1,a:.7});u.oy=-420;
  for(let n=0;n<3;n++){const li=n%2;vpSchwarm([li?-30:W+30,my-50+n*22],[li?W+30:-30,my-20+n*12],30,900,{breit:46,s:1.5});await sleep(330);
    for(const[t,d]of D){if(t.hp<=0)continue;const[x,y]=eC(t);tkHieb(x,y,rnd(-.7,.7),30,VP_ROT,3,320);vpTropfen(x,y,8);treffer(t,d*.12,{});vpFaden([x,y],[KX,KY],760,n*30,14)}
    shake(5,160);voll=n+1;
    if(!n){const t0=now;ulBild(2350,k=>{const r=(4+EASE.o(ulK(k,0,.7))*19)*(k>.93?1-ulK(k,.93,1):1)+Math.sin(now/60)*.8;vpKugel(KX,KY,r,ulA(k,.08,.03),(now-t0)/260)})}
    await sleep(270)}
  await sleep(480);
  // Die Kugel zerspringt, die Lanzen fallen
  ulBlitz(300,'#ffd0d8',.85);kfWelle(KX,KY,150,560,.13);kfStrahlen(KX,KY,150,VP_ROT,620,15);kfStoss(KX,KY,VP_GLUT,18,230,24);tkRing(KX,KY,150,VP_ROT,620,1,7);vpTropfen(KX,KY,40,1.6);sfx('hit');
  const Z=[];for(const t of ens){const[x,y]=eF(t);for(let i=0;i<6;i++)Z.push([x+rnd(-16,16)*Math.max(1,t.s*.6),y+rnd(-5,5)])}for(let i=0;i<8;i++)Z.push([rnd(14,190),rnd(104,166)]);
  Z.sort(()=>Math.random()-.5).forEach(([x,y],i)=>ulBild(1250-i*12,k=>{const q=Math.min(1,k/.16),w=Math.atan2(y-KY,x-KX),l=38;g.save();g.globalAlpha=ulA(k,.02,.2);vpLanze(KX+(x-KX)*q,KY+(y-KY)*q,w,l,3.2);if(q>=1&&k<.4){g.globalAlpha=1-ulK(k,.16,.4);g.strokeStyle=VP_ROT;g.lineWidth=2;g.beginPath();g.ellipse(x,y,k*56,k*18,0,0,7);g.stroke()}g.restore()},0,i*16));
  shake(6,600*spdF());await sleep(560);
  for(const[t,d]of D){const[x,y]=eC(t);vpTropfen(x,y,24,1.3);treffer(t,d*.64,{heavy:1,crit:1})}
  ulWelle(mx,my,VP_ROT,230,900);ulRisse(mx,my,1300,VP_ROT,11,120);vpLache(mx,my+18,112,1500);kfStoss(mx,my,VP_GLUT,18,210,28);kfFunken(mx,my,34,['#ff9aa8','#ff3a50','#ffd0d8'],{v1:360});ulWucht(mx,my-20,17,900,.2);
  // Die Fledermäuse setzen ihn wieder zusammen
  await sleep(500);const i=B.pa.indexOf(u),[px,py]=pPos(i);vpSchwarm([mx,my-30],[px+12,py+14],20,760,{breit:30,s:1.1});await sleep(420);
  u.ox=0;u.oy=0;u.pose=null;kfStoss(px+12,py+16,VP_DUNST,14,80,18,{dunkel:1,a:.65});await sleep(260);
  for(const m of alivePa()){const s=m===u?u.st:stats(m),v=Math.min(s.mhp-m.hp,Math.round(sum*(m===u?.2:.06)));if(v>0){m.hp+=v;const[x,y]=pC(m);vpHeilt(m,x,y);healFx(m,v)}}
  await sleep(650)};

/* ---------- Das Angebot der Vampirfürstin ---------- */
// Sie kommt wie der Werwolf in einer zufälligen Nacht, nach genug Schritten im Dunkeln aber bestimmt. Erst nach ihm und nie in derselben Nacht.
const VP_ANGEBOT_P=.012,VP_ANGEBOT_SICHER=70,VP_ANGEBOT_MAX=3,VP_RUHE=2;
const vpRuhe=n=>nachtNr()-(S.flags[n]==null?-99:S.flags[n])>=VP_RUHE;// so viele Nächte nach einem Wechsel lässt der andere einen in Ruhe
const vpAngebotOk=()=>S&&mode==='walk'&&isNight()&&OUTDOOR.has(S.map)&&!S.flags.route&&!S.flags.endB&&S.flags.intro&&S.chap>=2&&!S.flags.vampir
  &&(S.flags.halbwolf||S.flags.wolfAngN!=null)&&S.flags.wolfAngN!==nachtNr()&&vpRuhe('wolfZurN')&&(S.flags.vampNein||0)<VP_ANGEBOT_MAX&&S.flags.vampAngN!==nachtNr()
  &&((S.vpS=(S.vpS||0)+1)>=VP_ANGEBOT_SICHER||Math.random()<VP_ANGEBOT_P);
async function vpAngebot(){
  const f=S.flags,wolf=!!f.halbwolf,zweit=(f.vampNein||0)>0||!!f.vampJa||!!f.nmI;f.vampAngN=nachtNr();S.vpS=0;const V=t=>say('Vampirfürstin',t);
  if(!zweit){
    await Nar('Die Grillen verstummen. Nebel kriecht über den Boden, und aus dem Nebel wird eine Frau mit einer goldenen Krone.');
    await V('Guten Abend, {mein Ritter|meine Ritterin}. Steck die Waffe weg. Wer mich töten wollte, hat es vor dreihundert Jahren versucht.');
    if(S.seal)await K('Eine Vampirin. Das Licht wird dich verbrennen.');
    await V('Das hat es schon. Ich habe es länger getragen als du. Mein Bild hängt in eurer Kathedrale. Man hat mich dort freundlicher gemalt.');
    if(f.hkBuch)await K('Das Buch der Stifter. Ich kenne dieses Gesicht.');
    if(wolf)await V('Du riechst nach nassem Fell. Der Alte aus dem Wald war also schneller. Er verschenkt Krallen. Ich verschenke Jahrhunderte.');
    await V('Trink mein Blut, und die Nacht gehört dir. Schwingen, eine Waffe aus Blut, und jede Wunde, die du schlägst, macht dich satt.');
    await V('Ich nenne dir auch den Preis. Das tut in deinem Orden ja niemand. Am Tag nimmt dir die Sonne die Hälfte deines Lebens. In der Nacht hast du mehr als je zuvor.');
    if(S.seal)await K('Die Sonne nimmt mir nichts. Ich diene ihr.');
    if(S.seal)await V('Genau das habe ich auch gesagt.');
  }else{
    await Nar('Nebel kriecht über den Weg. Die Vampirfürstin steht schon da, als hätte sie gewartet.');
    await V('Ich habe Zeit, {mein Ritter|meine Ritterin}. Du nicht. Mein Blut, die halbe Kraft am Tag und eine Nacht, die dir gehört. Was sagst du?');
  }
  if(has('wolf'))await say('Nox','*stellt sich vor Kael und fletscht die Zähne*');
  if(!zweit){
    if(has('lyra'))await Ly('Sie nennt den Preis so ruhig. Kael, sie weiß genau, was sie verkauft.');
    if(has('cassian'))await say('Cassian','Diese Krone. Die ist auf dem großen Fenster im Dom. Das... das muss ein Trick sein.');
    if(has('brann'))await Br('Halb tot bei Tag. Das kenn ich, aber bei mir kommt das vom Bier.');
    if(has('serana'))await say('Serana','Schöne Krone. Echte Rubine. Ich sage nur, was ich sehe.');
  }
  if(wolf)await V('Zwei Arten Blut vertragen sich nicht. Nimmst du meines, geht das des Wolfs. Überleg es dir gut.');
  const r=await ask('Was tut Kael?',[wolf?'Das Wolfsblut aufgeben und wechseln':'Das Blut annehmen','Ablehnen'],'Vampirfürstin');
  if(r===0){
    delete f.halbwolf;f.vampir=1;f.vampJa=1;f.vampSeitN=nachtNr();
    if(wolf)await Nar('Etwas in Kaels Brust heult ein letztes Mal auf. Dann ist es still.');
    await Nar('Sie ritzt sich das Handgelenk mit dem Rand ihres Rings. Kael trinkt. Das Blut ist kalt und schmeckt nach altem Wein.');
    await Nar('Kaels Herz setzt aus. Einen Schlag. Zwei. Dann schlägt es weiter, viel langsamer als vorher.');
    await K('Ich sehe im Dunkeln jeden Stein. Das Licht hat mir die Nacht geschenkt, damit ich auch sie reinigen kann.');
    await V('Du bist wirklich wie ich damals. Meide den Mittag, {mein Lieber|meine Liebe}.');
    await Nar('Neue Technik: Vampirgestalt. Im Kampf kann sich Kael in einen Vampir verwandeln und hat ein eigenes Menü mit Blutkünsten.');
    await Nar('Der Preis: Am Tag hat Kael nur die halben LP, in der Nacht dafür die Hälfte mehr. An einem Lagerfeuer kannst du auf die Nacht warten.');
  }else{f.vampNein=(f.vampNein||0)+1;
    await K('Behalte dein Blut. Ich brauche nur das Licht.');
    await V(f.vampNein>=VP_ANGEBOT_MAX?'Dreimal nein. So viel Rückgrat hatte ich nicht. Leb wohl.':'Dann ein andermal. Ich bin sehr geduldig.');
  }
  if(!f.nm)await V('Wenn du mich suchst: Am Grenzweg steht eine schwarze Kutsche. Sie fährt auch am Tag. Und sie fährt jeden, ob er mein Blut trägt oder nicht.');
  await Nar('Der Nebel schließt sich um die Vampirfürstin. Als er sich hebt, ist der Weg leer.');
  save();return true;
}
// Umgekehrt fragt auch der Werwolf noch einmal, wenn Kael inzwischen Vampirblut trägt
async function vpWolfFragt(){
  const f=S.flags,W=t=>say('Werwolf',t);f.wolfAngN=nachtNr();S.nwS=0;
  await Nar('Zwischen den Bäumen leuchten zwei gelbe Augen. Der Werwolf hält Abstand.');
  await W('Du riechst nach Keller und kaltem Wein, {Kleiner|Kleine}. Sie war also bei dir.');
  await W('Mein Blut kostet dich keinen Tag. Trink, und die Sonne tut dir nichts mehr. Aber ihre Schwingen nimmst du nicht mit.');
  if(has('wolf'))await say('Nox','*winselt und schaut zwischen beiden hin und her*');
  if(await ask('Was tut Kael?',['Das Vampirblut aufgeben und wechseln','Ablehnen'],'Werwolf')===0){
    delete f.vampir;f.halbwolf=1;f.wolfZurN=nachtNr();
    await Nar('Kael trinkt. Die Kälte weicht aus den Fingern, und das Herz schlägt wieder schnell und laut.');
    await W('So klingt etwas Lebendiges. Wir sehen uns bei Vollmond.');
    await Nar('Kael trägt wieder Wolfsblut: Die Technik Wolfsgestalt ersetzt die Vampirgestalt. Die LP sind am Tag und in der Nacht wieder normal.');
  }else{f.wolfNein=(f.wolfNein||0)+1;
    await K('Die Nacht gehört mir. Ich gebe sie nicht zurück.');
    await W(f.wolfNein>=NW_ANGEBOT_MAX?'Dann eben nicht. Der Mond fragt kein viertes Mal.':'Heute noch. Der Mond fragt wieder.')}
  if(nxOffen())await nxAngebot(1);// danach fragt er noch nach Nox
  else await Nar('Der Werwolf verschwindet zwischen den Bäumen, so lautlos, wie er kam.');
  save();return true;
}
nwNacht=async function(){
  if((!vpBlut()||vpRuhe('vampSeitN'))&&nwAngebotOk())return vpBlut()?vpWolfFragt():nwAngebot();
  if(nxAngebotOk())return nxAngebot();
  return vpAngebotOk()?vpAngebot():false};
AU_STICH.push(['Die Grillen verstummen. Nebel kriecht','Vampirfürstin','','geist'],['Nebel kriecht über den Weg. Die Vampirfürstin','Vampirfürstin','','geist'],['Der Nebel schließt sich um die Vampirfürstin.','','Vampirfürstin','geist']);
TB.push({k:'vampir',w:f=>f.vampJa,n:'Die Frau mit der Krone',t:[
  'Eine Vampirfürstin hat mir ihr Blut gegeben. Das Licht hat sie mir geschickt, damit ich auch die Nacht reinigen kann. Die Sonne brennt seitdem ein wenig. Das muss Reinheit sein.',
  'Sie trägt eine Krone, die ich aus dem Dom kenne. Seit ich ihr Blut getrunken habe, tut mir die Sonne weh. Wie kann mir wehtun, wem ich diene?',
  'Sie hat mir den Preis genannt, bevor ich getrunken habe. Aurelian hat mir das Siegel angelegt und nichts gesagt.'],
  r:'Sie war ehrlicher als alle Priester zusammen.'});

/* ---------- Englisch ---------- */
wrEN({
  'Vampirfürstin':'Vampire Queen','Vampirgestalt':'Vampire Form','Blutkünste':'Blood Arts','Karmesinnacht':'Crimson Night',
  'Blutbiss':'Blood Bite','Fledermaussturm':'Bat Storm','Roter Blick':'Crimson Gaze','Nebelgestalt':'Mist Form','Blutpakt':'Blood Pact','Blutlanze':'Blood Lance','Blutnebel':'Blood Mist','Rote Stunde':'Crimson Hour',
  'Kael wird zum Vampir: Schwingen, eine Waffe aus Blut und ein eigenes Menü mit Blutkünsten. Jeder Angriff heilt.':'Kael becomes a vampire: wings, a weapon made of blood and a separate menu of Blood Arts. Every attack heals.',
  'Ein Biss, der die Hälfte des Schadens als LP zurückgibt.':'A bite that returns half the damage as HP.',
  'Ein Schwarm fegt über alle Gegner. Manche sehen danach nichts mehr.':'A swarm sweeps over all enemies and may blind them.',
  'Schläfert einen Gegner ein. Bosse schlafen nicht, sie werden schwächer.':'Puts an enemy to sleep. Bosses stay awake but grow weaker.',
  'Kael wird zu Nebel. Er fängt 3 Runden lang Schaden ab und nimmt Gift, Schlaf und Blindheit.':'Kael turns to mist, which absorbs damage for 3 rounds. Also cures poison, sleep and blindness.',
  'Kael gibt eigenes Blut und heilt damit einen anderen.':'Kael gives up some blood to heal someone else.',
  'Eine Lanze aus Blut. Durchbricht die Abwehr des Gegners.':'A lance of blood. Breaks through the enemy’s defense.',
  'Roter Nebel schwächt alle Gegner für 3 Runden.':'Red mist weakens all enemies for 3 rounds.',
  'Dornen aus Blut brechen aus dem Boden. Das Blut der Gegner heilt die ganze Gruppe.':'Thorns of blood burst from the ground. The enemies’ blood heals the whole party.',
  'Die Nacht stärkt dein Blut. Mehr LP.':'The night strengthens your blood. More HP.','Die Sonne zehrt an dir. Halbe LP.':'The sun drains you. Half HP.',
  'Vampirblut: In der Nacht mehr LP':'Vampire blood: more HP at night','Vampirblut: Am Tag halbe LP':'Vampire blood: half HP by day',
  'Die Grillen verstummen. Nebel kriecht über den Boden, und aus dem Nebel wird eine Frau mit einer goldenen Krone.':'The crickets fall silent. Mist creeps along the ground, and out of the mist forms a woman with a golden crown.',
  'Guten Abend, {mein Ritter|meine Ritterin}. Steck die Waffe weg. Wer mich töten wollte, hat es vor dreihundert Jahren versucht.':'Good evening, my knight. Put that weapon away. The people who wanted me dead tried three hundred years ago.',
  'Eine Vampirin. Das Licht wird dich verbrennen.':'A vampire. The Light will burn you.',
  'Das hat es schon. Ich habe es länger getragen als du. Mein Bild hängt in eurer Kathedrale. Man hat mich dort freundlicher gemalt.':'It already has. I carried it longer than you have. My portrait hangs in your cathedral. They gave me a kinder face.',
  'Das Buch der Stifter. Ich kenne dieses Gesicht.':'The Book of the Founders. I know that face.',
  'Du riechst nach nassem Fell. Der Alte aus dem Wald war also schneller. Er verschenkt Krallen. Ich verschenke Jahrhunderte.':'You smell of wet fur. So the old one from the woods got to you first. He gives away claws. I give away centuries.',
  'Trink mein Blut, und die Nacht gehört dir. Schwingen, eine Waffe aus Blut, und jede Wunde, die du schlägst, macht dich satt.':'Drink my blood and the night is yours. Wings, a weapon made of blood, and every wound you deal will feed you.',
  'Ich nenne dir auch den Preis. Das tut in deinem Orden ja niemand. Am Tag nimmt dir die Sonne die Hälfte deines Lebens. In der Nacht hast du mehr als je zuvor.':'I’ll even tell you the price. No one in your Order ever does. By day, the sun takes half your life from you. By night, you will have more than ever before.',
  'Die Sonne nimmt mir nichts. Ich diene ihr.':'The sun takes nothing from me. I serve it.','Genau das habe ich auch gesagt.':'That’s exactly what I said.',
  'Nebel kriecht über den Weg. Die Vampirfürstin steht schon da, als hätte sie gewartet.':'Mist creeps across the path. The Vampire Queen is already standing there, as if she had been waiting.',
  'Ich habe Zeit, {mein Ritter|meine Ritterin}. Du nicht. Mein Blut, die halbe Kraft am Tag und eine Nacht, die dir gehört. Was sagst du?':'I have time, my knight. You don’t. My blood, half your life by day, and a night that belongs to you. What do you say?',
  '*stellt sich vor Kael und fletscht die Zähne*':'*steps in front of Kael and bares his teeth*',
  'Sie nennt den Preis so ruhig. Kael, sie weiß genau, was sie verkauft.':'She’s so calm about the price. Kael, she knows exactly what she’s selling.',
  'Diese Krone. Die ist auf dem großen Fenster im Dom. Das... das muss ein Trick sein.':'That crown. It’s in the great window in the cathedral. This... this has to be a trick.',
  'Halb tot bei Tag. Das kenn ich, aber bei mir kommt das vom Bier.':'Half dead by day. I know the feeling, but with me it’s the beer.',
  'Schöne Krone. Echte Rubine. Ich sage nur, was ich sehe.':'Nice crown. Real rubies. I’m just saying what I see.',
  'Zwei Arten Blut vertragen sich nicht. Nimmst du meines, geht das des Wolfs. Überleg es dir gut.':'Two kinds of blood won’t mix. Take mine, and the wolf’s will leave you. Think it over.',
  'Das Wolfsblut aufgeben und wechseln':'Give up the wolf blood and switch','Das Vampirblut aufgeben und wechseln':'Give up the vampire blood and switch',
  'Etwas in Kaels Brust heult ein letztes Mal auf. Dann ist es still.':'Something in Kael’s chest howls one last time. Then it is quiet.',
  'Sie ritzt sich das Handgelenk mit dem Rand ihres Rings. Kael trinkt. Das Blut ist kalt und schmeckt nach altem Wein.':'She opens her wrist with the edge of her ring. Kael drinks. The blood is cold and tastes of old wine.',
  'Kaels Herz setzt aus. Einen Schlag. Zwei. Dann schlägt es weiter, viel langsamer als vorher.':'Kael’s heart stops. One beat. Two. Then it goes on, much slower than before.',
  'Ich sehe im Dunkeln jeden Stein. Das Licht hat mir die Nacht geschenkt, damit ich auch sie reinigen kann.':'I can see every stone in the dark. The Light has given me the night, so that I can cleanse it too.',
  'Du bist wirklich wie ich damals. Meide den Mittag, {mein Lieber|meine Liebe}.':'You really are just like I was. Stay out of the midday sun, my dear.',
  'Neue Technik: Vampirgestalt. Im Kampf kann sich Kael in einen Vampir verwandeln und hat ein eigenes Menü mit Blutkünsten.':'New technique: Vampire Form. In battle Kael can turn into a vampire and use a separate menu of Blood Arts.',
  'Der Preis: Am Tag hat Kael nur die halben LP, in der Nacht dafür die Hälfte mehr. An einem Lagerfeuer kannst du auf die Nacht warten.':'The price: by day Kael has only half HP, but half as much again at night. You can wait for nightfall at a campfire.',
  'Behalte dein Blut. Ich brauche nur das Licht.':'Keep your blood. The Light is all I need.',
  'Dreimal nein. So viel Rückgrat hatte ich nicht. Leb wohl.':'Three times no. I never had that much backbone. Farewell.','Dann ein andermal. Ich bin sehr geduldig.':'Another time, then. I am very patient.',
  'Der Nebel schließt sich um die Vampirfürstin. Als er sich hebt, ist der Weg leer.':'The mist closes around the Vampire Queen. When it lifts, the path is empty.',
  'Zwischen den Bäumen leuchten zwei gelbe Augen. Der Werwolf hält Abstand.':'Two yellow eyes glow between the trees. The werewolf keeps his distance.',
  'Du riechst nach Keller und kaltem Wein, {Kleiner|Kleine}. Sie war also bei dir.':'You smell of cellars and cold wine, little one. So she’s been to see you.',
  'Mein Blut kostet dich keinen Tag. Trink, und die Sonne tut dir nichts mehr. Aber ihre Schwingen nimmst du nicht mit.':'My blood won’t cost you your days. Drink, and the sun can’t hurt you anymore. But you don’t get to keep her wings.',
  '*winselt und schaut zwischen beiden hin und her*':'*whimpers and looks back and forth between the two*',
  'Kael trinkt. Die Kälte weicht aus den Fingern, und das Herz schlägt wieder schnell und laut.':'Kael drinks. The cold leaves those fingers, and the heart beats fast and loud again.',
  'So klingt etwas Lebendiges. Wir sehen uns bei Vollmond.':'Now that’s what something alive sounds like. See you at the full moon.',
  'Kael trägt wieder Wolfsblut: Die Technik Wolfsgestalt ersetzt die Vampirgestalt. Die LP sind am Tag und in der Nacht wieder normal.':'Kael carries wolf blood again: Wolf Form replaces Vampire Form. HP are back to normal by day and by night.',
  'Die Nacht gehört mir. Ich gebe sie nicht zurück.':'The night is mine. I’m not giving it back.',
  'Die Frau mit der Krone':'The Woman with the Crown',
  'Eine Vampirfürstin hat mir ihr Blut gegeben. Das Licht hat sie mir geschickt, damit ich auch die Nacht reinigen kann. Die Sonne brennt seitdem ein wenig. Das muss Reinheit sein.':'A vampire queen gave me her blood. The Light sent her to me so that I can cleanse the night as well. The sun has burned a little ever since. That must be purity.',
  'Sie trägt eine Krone, die ich aus dem Dom kenne. Seit ich ihr Blut getrunken habe, tut mir die Sonne weh. Wie kann mir wehtun, wem ich diene?':'She wears a crown I know from the cathedral. Since I drank her blood, the sun hurts me. How can the thing I serve hurt me?',
  'Sie hat mir den Preis genannt, bevor ich getrunken habe. Aurelian hat mir das Siegel angelegt und nichts gesagt.':'She told me the price before I drank. Aurelian put the seal on me and said nothing.',
  'Sie war ehrlicher als alle Priester zusammen.':'She was more honest than all the priests put together.'
});
{const neu=[['{0}s Schatten bekommt Flügel. Das Herz schlägt langsamer.',"{0}'s shadow grows wings. The heartbeat slows."],...['vampirgestalt',...VP_LERN.map(l=>l[0])].map(k=>['{0}: '+SK[k].n+'!','{0}: '+I18N_D[SK[k].n]+'!'])];I18N_P.push(...neu);
for(const[de,en]of neu)I18N_RX.unshift({rx:new RegExp('^'+de.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{\d+\}/g,'([\\s\\S]+?)')+'$'),names:['0'],en})}
