// Sunseal · Vampirgestalt: die Vampirfürstin, ihr nächtliches Angebot, halbe LP am Tag und mehr in der Nacht,
// dazu Aussehen, Blutkünste und Ultimate „Karmesinnacht“ für Kael und Kaela
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach kapitel.js, vor start.js).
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

// Fledermausflügel: Wurzel, Handgelenk und drei Fingerspitzen; die Haut dazwischen ist ausgebogt
const VP_HAUT=heRamp('#7a0c28','#12040c','#ff8a90'),VP_HAUT2=heRamp('#4a0a1e','#0a0308','#c85a68'),VP_KNOCHEN=heRamp('#2a101c','#08020a','#a8606c');
function vpFluegel(M,w,h,P,ra){
  const bogen=(a,b)=>[(a[0]+b[0])/2+(w[0]-(a[0]+b[0])/2)*.3,(a[1]+b[1])/2+(w[1]-(a[1]+b[1])/2)*.3];
  const U=[w,h];P.forEach((p,i)=>{U.push(p);U.push(bogen(p,P[i+1]||w))});
  M.v(U,ra,{h:.6,vy:.3,vx:.1});
  for(const p of P)M.s([[h[0],h[1],.8],[(h[0]+p[0])/2,(h[1]+p[1])/2-.6,.6],[p[0],p[1],.5]],VP_KNOCHEN,{h:.56});
  M.s([[w[0],w[1],1.3],[(w[0]+h[0])/2,(w[1]+h[1])/2,1.1],[h[0],h[1],1]],VP_KNOCHEN,{rand:1,h:.6});M.p(h[0],h[1]-1.6,'#e8d8d0',1,2);
}
function vpFluegelpaar(M,pose,fl){
  const d=[0,1.6,3,1.6][fl%4];
  if(pose==='hurt'||pose==='kneel'||pose==='ko'){// angelegt
    vpFluegel(M,[15,15],[20,8],[[25,14],[25,22],[21,28]],VP_HAUT);return}
  if(pose==='run'||pose==='strike'){// nach hinten gerissen
    vpFluegel(M,[14,14],[20,3+d],[[34,-2+d],[36,5+d],[31,11]],VP_HAUT2);vpFluegel(M,[15,15],[23,8+d],[[38,8+d*1.5],[37,16+d],[29,21]],VP_HAUT);return}
  const hoch=pose==='cast'||pose==='victory'?5:0;
  vpFluegel(M,[10,14],[3,3-hoch+d],[[-8,-2-hoch+d*1.6],[-9,7-hoch+d],[-4,15]],VP_HAUT2);
  vpFluegel(M,[15,15],[23,2-hoch+d],[[34,-4-hoch+d*1.6],[37,6-hoch+d],[31,16],],VP_HAUT);
}
{const alt=hdMake;hdMake=function(o){
  const P=alt(o);if(!o.vampX||o.mon||o.wolf||o.child)return P;
  const[ux,uy]=P.ho||[0,0],pose=o.pose||'idle',L=[],M=heBlatt(L,ux,uy);
  vpFluegelpaar(M,pose,o.vampX.fl||0);M.leeren();
  M.v([[13.6,16],[14.6,9],[20.6,4.4],[21.6,13],[19,17]],heRamp('#a00c28','#12040a'),{h:.58});M.leeren();P.unshift(...L);
  for(const p of P)if(p[4]==='IRI')p[4]='#ff2440';else if(p[4]==='#9ae8ee')p[4]='#ffb0bc';
  P.push([7+ux,12+uy,1,1,'#ffffff']);return P}}
// In der Gestalt führen beide eine Waffe aus Blut: Kael eine Klinge, Kaela eine Sense
const VP_KLINGE={t:'klinge',L:17,th:3,c:'#d01434',g:'#2a0a16',gs:'wide',grip:'#1a080e',fx:'#ff3a50',glow:'#ff3a50'},
  VP_SENSE={t:'sense',c:'#d01434',bis:'#6a0418',edge:'#ffa0ac',l:24,b:6.8,h:5,f:10,s:'#1c0a14',g:SE_NACHT,rune:'#ff6a7a',gem:'#ff3a50',m:'mond',mond:'#ff8090',dorn:0,fx:'#ff3a50',glow:'#ff3a50'};
{const alt=lookOf;lookOf=function(m){const l=alt(m);if(!m||m.id!=='kael'||!m.vampG)return l;
  return{...l,hair:S&&S.fem?KA_NACHT:'#e6e2ee',skin:'#e8dae4',cape:'#1c0a16',scarf:null,a:{...l.a,cape:'#1c0a16'},w:S&&S.fem?VP_SENSE:VP_KLINGE,vampX:{fl:Math.floor(now/190)%4}}}}
// Porträt (anime.js ruft das für jede Figur mit vampX auf)
function aVampir(F,o){
  F.q=aHaarAus(o.hair);if(F.fem||F.id==='kaela'){F.q.grund=[[0,'#3a0212'],[.5,'#54061a'],[1,'#6a0c22']];F.q.kappe=[[0,'#5a0618'],[.35,'#86102a'],[.7,'#6a0a1e'],[1,'#4a0416']];F.q.faden='#6a0a1e';F.brauf='#4a0818';F.ink='#2a0610'}else F.brauf='#7c7486';
  F.haut=aMix(o.skin,'#ffffff',.25);F.auge=aAugeAus('#e8142c');F.lippe='#a81030';
  F.X={...F.X,hinten:A_EXTRA.vampir.hinten,mund:(M,talk)=>{M.x.save();M.x.translate(0,F.mann?9:0);A_EXTRA.vampir.mund(M,talk);M.x.restore()}};
}

/* ---------- Bausteine für die Bilder ---------- */
const VP_ROT='#ff3a50',VP_DUNKEL='#a00c28',VP_HELL='#ffd0d8';
// Fledermaus als Silhouette, der Flügelschlag kommt aus der Zeit
function vpMaus(x,y,s,ph,c='#12040c',auge=1){
  const f=Math.sin(now/55+ph);g.save();g.translate(x,y);g.scale(s,s);
  for(const v of[-1,1])ulVieleck([[0,-1],[v*4,-3-f*3],[v*10,-2-f*5],[v*8,1-f*2],[v*6,0-f],[v*4,2],[v*2,1]],c);
  ulVieleck([[-1.6,-2],[-1.4,-4.6],[0,-2.8],[1.4,-4.6],[1.6,-2],[1,3],[-1,3]],c);
  if(auge){g.fillStyle=VP_ROT;g.fillRect(-1.2,-1.8,.8,.8);g.fillRect(.4,-1.8,.8,.8)}g.restore()}
// Schwarm auf gekrümmter Bahn von a nach b
function vpSchwarm(a,b,n,ms,{breit=30,s=1,warten=0,hinten=0}={}){
  const L=tkRnd(n,()=>[rnd(0,.4),rnd(-1,1),rnd(.6,1.3),rnd(0,6),rnd(-1,1)]);
  tkBild(ms,k=>{for(const[t,q,z,p,c]of L){const w=(k-t)/.6;if(w<0||w>1)continue;const x=a[0]+(b[0]-a[0])*w,y=a[1]+(b[1]-a[1])*w+q*breit+Math.sin(w*Math.PI)*c*breit;g.globalAlpha=ulA(w,.12,.12);vpMaus(x+Math.sin(w*9+p)*4,y+Math.cos(w*7+p)*4,z*s,p)}},{warten,hinten})}
// Blutfaden vom Gegner zum Ziel: Tropfen auf einer Welle
function vpFaden(a,b,ms=700,warten=0,n=16){const f=typeof b==='function'?b:()=>b,h=rnd(14,34)*(Math.random()<.5?-1:1);
  tkBild(ms,k=>{const B_=f();for(let i=0;i<n;i++){const q=k*1.6-i*.04;if(q<0||q>1)continue;const x=a[0]+(B_[0]-a[0])*q,y=a[1]+(B_[1]-a[1])*q-Math.sin(q*Math.PI)*h+Math.sin(q*12+now/90)*1.6;ulKreis(x,y,(1-i/n)*2.8+.6,i%3?VP_DUNKEL:VP_ROT,.95);if(i%4===0)ulKreis(x-.6,y-.6,.8,VP_HELL,.9)}},{warten})}
const vpTropfen=(x,y,n=16,st=1)=>tkFunken(x,y,n,[VP_ROT,VP_DUNKEL,'#5a0414'],{vmin:40*st,vmax:140*st,g:260,sz:2});
// Riesige Schwingen hinter einer Figur
function vpSchwingen(x,y,s,auf,a){for(const v of[-1,1]){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(v*s,s);
  const W=[34*auf,-34-10*auf],F=[[92*auf,-52*auf-12],[104*auf,-12],[82*auf,26],[44*auf,36]],m=(p,q)=>[(p[0]+q[0])/2*.8+W[0]*.2,(p[1]+q[1])/2*.8+W[1]*.2],U=[[0,4],W];
  F.forEach((p,i)=>{U.push(p);U.push(m(p,F[i+1]||[0,10]))});ulVieleck(U,'#c01c38');g.scale(.96,.96);ulVieleck(U,'#3a0614');g.lineCap='round';
  g.strokeStyle='#12020a';for(const p of F){g.lineWidth=2;g.beginPath();g.moveTo(...W);g.quadraticCurveTo((W[0]+p[0])/2,(W[1]+p[1])/2-6,...p);g.stroke()}g.lineWidth=4;g.beginPath();g.moveTo(0,2);g.lineTo(...W);g.stroke();g.restore()}}
// Schloss am Horizont mit roten Fenstern
function vpSchloss(x,y,a,s=1){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);const c='#0e0410';
  for(const[a0,b,h]of[[-46,12,34],[-28,16,48],[-6,20,66],[18,14,52],[36,12,30]]){ulVieleck([[a0,2],[a0,-h],[a0+b,-h],[a0+b,2]],c);ulVieleck([[a0-2,-h],[a0+b/2,-h-b*1.5],[a0+b+2,-h]],c)}
  ulVieleck([[-50,2],[-50,-18],[50,-18],[50,2]],c);ulVieleck([[-90,3],[-50,-8],[50,-8],[92,3]],c);
  g.fillStyle='#ff4a50';for(const[X,Y]of[[-41,-26],[-22,-38],[-20,-26],[2,-54],[6,-42],[2,-28],[24,-42],[26,-28],[41,-22]]){g.globalAlpha=a*(.65+.35*Math.sin(now/260+X));g.fillRect(X,Y,2.4,4)}g.restore()}
// Blutlanze: schlanker Kristall mit heller Kante, Spitze bei (x, y)
function vpLanze(x,y,w,l,b=3){g.save();g.translate(x,y);g.rotate(w);ulVieleck([[2,0],[-l*.24,-b-1],[-l-2,0],[-l*.24,b+1]],'#2a0410');ulVieleck([[0,0],[-l*.24,-b],[-l,0],[-l*.24,b]],'#c8102e');ulVieleck([[0,0],[-l*.24,-b],[-l,0],[-l*.24,-b*.1]],'#ff6a78');ulVieleck([[-3,-.4],[-l*.24,-b*.7],[-l*.6,-.8]],VP_HELL);g.restore()}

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
    ulBuehne(3300,['#06020e','#2a0a24','#8a1430'],['#30101c','#0a0408'],(k,a)=>{ulSternhimmel(a);ulMond(214,40,28,a,['#f4ecf4','#c8b4c8','#ff5a70']);vpSchloss(150,UL_BODEN,a,.8);ulBerge('#12040e',16,1.4,a)});
    ulAura(u,VP_ROT,1500);await castP(u,VP_ROT);sfx('blip');const[x,y]=pC(u);
    for(let i=0;i<4;i++)vpSchwarm([i%2?-20:W+20,20+i*34],[x,y],9,900,{breit:26,warten:i*110});
    ulBild(1500,k=>{const q=EASE.o(ulK(k,.1,.7));vpSchwingen(x,y-4,.75*q+.05,q,ulA(k,.15,.3)*.85)},1);
    shake(3,700*spdF());await sleep(720);
    for(let i=0;i<7;i++){u.vampG=i%2?0:1;u.flash=now+70;vpTropfen(x,y,7);shake(2+i,120);await sleep(150-i*13)}
    const[bx,by]=pF(u);u.vampG=1;u.vampVor={atk:u.st.atk,mag:u.st.mag,spd:u.st.spd};u.st.atk=Math.round(u.st.atk*1.2);u.st.mag=Math.round(u.st.mag*1.35);u.st.spd+=3;
    ulBlitz(420,'#ffd0d8',.8);ulSaeule(bx,by,24,VP_ROT,'#6a0418',800,.6);ulWelle(bx,by,VP_ROT,200,800);tkWolke(x,y+10,26,['#1a0610','#4a0a1e','#c02038'],1200,10);
    sfx('lvl');ulWucht(x,y,10,600,.16);vpTropfen(x,y,40,1.4);fx(x,y-24,'Vampir',VP_ROT);
    await sleep(800);await uncastP(u);quiet();
    if(!S.flags.vampG1){S.flags.vampG1=1;await bmsg(`${u.n}s Schatten bekommt Flügel. Das Herz schlägt langsamer.`,1600)}},
  async blutruhe(u){await castP(u,'#ffe9a0');const[x,y]=pC(u);u.flash=now+120;delete u.vampG;if(u.vampVor){Object.assign(u.st,u.vampVor);delete u.vampVor}
    vpSchwarm([x,y],[x+60,-30],12,800);fxRing(x,y,'#ffe9a0');sfx('ok');await sleep(400);await uncastP(u);quiet()},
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

/* ---------- Blutkünste: Bilder ---------- */
Object.assign(TK,{
  // zwei Fangzähne schließen sich, das Blut fließt zurück
  blutbiss:{anlauf:z=>tkMit(z.u,VP_ROT),trifft(t,x,y,n,z){tkGrund('#1a0208',.45,800);tkMaul(x,y,1.1+t.s*.12,VP_DUNKEL,560);vpTropfen(x,y,22);tkRing(x,y,34,VP_ROT,480,1,3);for(let i=0;i<4;i++)vpFaden([x,y],()=>pC(z.u),800,120+i*70)},heilt:(m,x,y)=>tkHeilung(x,y,VP_ROT,VP_HELL)},
  fledermaus:{col:VP_ROT,z:6,vor(z){tkGrund('#0c0208',.6,1700);const[mx,my]=ulMitte(z.ts),[x,y]=pC(z.u);vpSchwarm([x,y-8],[mx-120,my-30],34,1300,{breit:44,s:1.15});vpSchwarm([W+20,20],[mx-130,my-6],20,1200,{breit:30,s:1.7,warten:180});return 520},
    trifft(t,x,y,n){tkHieb(x+rnd(-6,6),y+rnd(-6,6),rnd(-1,1),24,VP_ROT,3,300);tkHieb(x,y+4,rnd(1.4,2.4),18,'#ff8a98',2,300,70);vpTropfen(x,y,8)}},
  // zwei rote Augen öffnen sich über dem Gegner
  bannblick:{col:VP_ROT,z:3,vor(z){const[x,y]=eC(z.t),Y=Math.max(26,y-z.t.s*12-12);tkGrund('#0c0208',.6,1500);
    tkBild(1400,k=>{const q=EASE.o(ulK(k,.05,.25))*(1-ulK(k,.85,1)),a=ulA(k,.08,.15);for(const s of[-1,1]){g.save();g.translate(x+s*17,Y);g.scale(s,1);g.globalAlpha=a;ulVieleck([[-13,2*q],[0,-7*q],[14,-6*q],[5,4*q],[-4,5*q]],'#5a0414');ulVieleck([[-10,1.6*q],[0,-5*q],[11,-4.6*q],[4,3*q],[-3,3.6*q]],VP_ROT);ulKreis(1,-1,2.6*q,'#ffe0e4',a);ulVieleck([[0,-4*q],[1.8,-1],[0,3*q],[-1,-1]],'#1a0208');g.restore()}});
    for(let i=0;i<3;i++)tkBild(700,k=>{g.globalAlpha=(1-k)*.8;g.strokeStyle=VP_ROT;g.lineWidth=2*(1-k)+.5;g.beginPath();g.ellipse(x,Y+(y-Y)*k,24*(1-k*.4),7,0,0,7);g.stroke()},{hell:1,warten:260+i*150});return 700}},
  nebelgestalt:{col:'#c8a0b8',z:5,vor(z){const[x,y]=pC(z.u);for(let i=0;i<3;i++)tkWolke(x,y+12-i*13,22,['#2a1420','#6a3a52','#e0c0d0'],1500,9,i*90);vpSchwarm([x,y+10],[x-6,y-60],7,1100,{breit:20,s:.8});tkRing(x,y+17,30,'#ffc0d0',760,.32,3);return 200}},
  blutpakt:{col:VP_ROT,z:4,vor(z){const[a,b]=pC(z.u),[x,y]=pC(z.t);tkGrund('#1a0208',.35,1300);vpTropfen(a,b-6,10,.7);for(let i=0;i<6;i++)vpFaden([a,b-6],[x,y],760,i*60);return 260},heilt:(m,x,y)=>tkHeilung(x,y,VP_ROT,VP_HELL)},
  blutlanze:{col:VP_ROT,z:7,vor(z){const[x,y]=pC(z.u);tkGrund('#1a0208',.5,1700);tkBild(520,k=>{const q=EASE.o(k);g.globalAlpha=1;for(let i=0;i<10;i++){const w=i*.628+k*5,r=26*(1-q);ulKreis(x-14+Math.cos(w)*r,y-14+Math.sin(w)*r,2,VP_ROT,.9)}vpLanze(x-14-q*16,y-14,Math.PI,36*q+2,3.4*q+.4)});return 430},
    orb(a,b,q){const x=a[0]-30+(b[0]-a[0]+22)*q,y=a[1]-14+(b[1]-a[1]+14)*q,w=Math.atan2(b[1]-a[1]+14,b[0]-a[0]+22);g.globalAlpha=1;for(let i=1;i<9;i++)ulKreis(x-Math.cos(w)*(36+i*7),y-Math.sin(w)*(36+i*7),3-i*.3,i%2?VP_ROT:VP_DUNKEL,.7-i*.07);vpLanze(x,y,w,40,4)},
    trifft(t,x,y){tkStern(x,y,44,VP_ROT,10,460);tkRing(x,y,46,VP_ROT,520,1,4);vpTropfen(x,y,34,1.3);tkBild(620,k=>{g.globalAlpha=1-ulK(k,.4,1);vpLanze(x-12,y+2,Math.atan2(16,-90),46,4)})}},
  blutnebel:{col:'#c02038',z:8,vor(z){tkGrund('#2a0410',.6,2000);const[mx,my]=ulMitte(z.ts);for(let i=0;i<7;i++)tkWolke(mx-80+i*27,my-8+(i%2)*16,30,['#3a0614','#8a1028','#ff6a78'],1700,9,i*70);return 480},trifft(t,x,y){tkWolke(x,y,16+t.s*4,['#4a0818','#a81430','#ffa0ac'],800,7);tkRing(x,y,26,VP_ROT,420,1,2)}},
  // Dornen aus Blut unter jedem Gegner, danach strömt das Blut zur Gruppe
  rotestunde:{col:VP_ROT,z:9,vor(z){tkGrund('#160208',.82,2600);const[mx,my]=ulMitte(z.ts);ulBannkreis(mx,my,92,VP_ROT,2100,8);
      tkBild(2200,k=>{const a=ulA(k,.15,.2);ulKreis(mx,32,23,VP_ROT,a*.25);ulKreis(mx,32,17,'#f4e8f0',a);ulKreis(mx,32,17*EASE.o(ulK(k,.05,.35)),'#c8102e',a);g.globalAlpha=a;g.strokeStyle='#ffd0d8';g.lineWidth=1;for(let i=0;i<12;i++){const w=i*.5236;g.beginPath();g.moveTo(mx+Math.cos(w)*13,32+Math.sin(w)*13);g.lineTo(mx+Math.cos(w)*15.6,32+Math.sin(w)*15.6);g.stroke()}g.lineWidth=1.6;for(const[w,l]of[[k*20-1.57,11],[k*4-1.57,7]]){g.beginPath();g.moveTo(mx,32);g.lineTo(mx+Math.cos(w)*l,32+Math.sin(w)*l);g.stroke()}});return 860},
    trifft(t,x,y,n){const f=eF(t)[1];for(let i=0;i<5;i++){const d=(i-2)*(5+t.s*2),h=(34+t.s*13)*(1-Math.abs(i-2)*.2);tkBild(900,k=>{const q=k<.13?EASE.o(k/.13):1-ulK(k,.72,1);g.globalAlpha=1;if(q>0)vpLanze(x+d*1.5,f+3-h*q,-Math.PI/2+d*.018,h*q,3.6)},{warten:i*24})}vpTropfen(x,y,22,1.2);tkRing(x,f,54,VP_ROT,600,.32,4);alivePa().forEach((m,i)=>vpFaden([x,y],()=>pC(m),820,380+i*60,12))},
    heilt:(m,x,y)=>tkHeilung(x,y,VP_ROT,VP_HELL)}
});

/* ---------- Ultimate: Karmesinnacht ---------- */
LB.vampir={n:'Karmesinnacht'};UL_FARBE.vampir=['#ff5068','#4a0420'];
// Der Vampir steigt vor den Mond und breitet riesige Schwingen aus, zerfällt zu Fledermäusen und jagt durch die Reihen.
// Das Blut der Gegner sammelt sich zu einer Kugel, sie zerspringt, und Lanzen regnen herab. Ein Teil des Schadens heilt die Gruppe.
LBK.vampir=async function(u){
  const ens=aliveEn(),[mx,my]=ulMitte(ens),D=ens.map(t=>[t,lbd(u,t,2.1)]),KX=Math.max(70,Math.min(150,mx+10)),KY=38;let sum=0,voll=0;
  const treffer=(t,d,o)=>{if(t.hp<=0)return;const h=t.hp;hurt(t,Math.max(1,Math.round(d)),1,o);sum+=h-t.hp};
  ulBuehne(6300,['#05010c','#2c0628','#a01438'],['#3a0a1c','#080206'],(k,a)=>{ulSternhimmel(a);ulMond(196,46,24+EASE.o(ulK(k,.02,.25))*14,a,['#fbf2f6','#d4bcd0','#ff5a78']);
    for(let i=0;i<6;i++){const x=(i*83+now/30)%440-60;g.globalAlpha=a*.4;g.fillStyle='#3a0820';g.beginPath();g.ellipse(x,18+i*12,54,4,0,0,7);g.fill()}
    vpSchloss(262,UL_BODEN,a,.95);ulBerge('#12030e',22,2.3,a)});
  ulAura(u,VP_ROT,1000);u.pose='cast';await sleep(650);
  // Aufstieg vor den Mond, die Schwingen öffnen sich
  u.pose=null;await lbHin(u,190,78,460);u.pose='cast';const[ax,ay]=pC(u);sfx('blip');
  ulBild(1500,k=>{const q=EASE.o(ulK(k,.02,.4));vpSchwingen(ax,ay-6,.9,.12+q*.88+Math.sin(now/170)*.04,ulA(k,.06,.12))},1);
  for(let i=0;i<14;i++)vpSchwarm([ax,ay],[rnd(-30,W+30),rnd(-30,60)],2,1300,{breit:12,s:rnd(.7,1.2),warten:300+i*40});
  shake(5,900*spdF());await sleep(1250);
  // Er zerfällt zu Fledermäusen: drei Schwärme fegen durch die Reihen
  ulBlitz(260,VP_ROT,.5);tkWolke(ax,ay,24,['#12040c','#4a0a1e','#c02038'],700,9);u.oy=-420;
  for(let n=0;n<3;n++){const li=n%2;vpSchwarm([li?-30:W+30,my-50+n*22],[li?W+30:-30,my-20+n*12],30,900,{breit:46,s:1.5});await sleep(330);
    for(const[t,d]of D){if(t.hp<=0)continue;const[x,y]=eC(t);tkHieb(x,y,rnd(-.7,.7),30,VP_ROT,3,320);vpTropfen(x,y,8);treffer(t,d*.12,{});vpFaden([x,y],[KX,KY],760,n*30,14)}
    shake(5,160);voll=n+1;
    if(!n){const t0=now;ulBild(2350,k=>{const r=(4+EASE.o(ulK(k,0,.7))*19)*(k>.93?1-ulK(k,.93,1):1)+Math.sin(now/60)*.8,a=ulA(k,.08,.03);for(const[f,al]of[[2,.12],[1.5,.2]])ulKreis(KX,KY,r*f,VP_ROT,a*al);ulKreis(KX,KY,r+1.5,'#2a0410',a);ulKreis(KX,KY,r,'#b00e2a',a);ulKreis(KX-r*.2,KY-r*.22,r*.7,'#e0304a',a);ulKreis(KX-r*.36,KY-r*.4,r*.22,VP_HELL,a);
      for(let i=0;i<8;i++){const w=(now-t0)/260+i*.785;ulKreis(KX+Math.cos(w)*r*1.5,KY+Math.sin(w)*r*.5,1.6,i%2?VP_ROT:VP_HELL,a)}})}
    await sleep(270)}
  await sleep(480);
  // Die Kugel zerspringt, die Lanzen fallen
  ulBlitz(300,'#ffd0d8',.85);tkRing(KX,KY,150,VP_ROT,620,1,7);vpTropfen(KX,KY,40,1.6);sfx('hit');
  const Z=[];for(const t of ens){const[x,y]=eF(t);for(let i=0;i<6;i++)Z.push([x+rnd(-16,16)*Math.max(1,t.s*.6),y+rnd(-5,5)])}for(let i=0;i<8;i++)Z.push([rnd(14,190),rnd(104,166)]);
  Z.sort(()=>Math.random()-.5).forEach(([x,y],i)=>ulBild(1250-i*12,k=>{const q=Math.min(1,k/.16),w=Math.atan2(y-KY,x-KX),l=38;g.save();g.globalAlpha=ulA(k,.02,.2);vpLanze(KX+(x-KX)*q,KY+(y-KY)*q,w,l,3.2);if(q>=1&&k<.4){g.globalAlpha=1-ulK(k,.16,.4);g.strokeStyle=VP_ROT;g.lineWidth=2;g.beginPath();g.ellipse(x,y,k*56,k*18,0,0,7);g.stroke()}g.restore()},0,i*16));
  shake(6,600*spdF());await sleep(560);
  for(const[t,d]of D){const[x,y]=eC(t);vpTropfen(x,y,24,1.3);treffer(t,d*.64,{heavy:1,crit:1})}
  ulWelle(mx,my,VP_ROT,230,900);ulRisse(mx,my,1300,VP_ROT,11,120);ulWucht(mx,my-20,17,900,.2);
  // Die Fledermäuse setzen ihn wieder zusammen
  await sleep(500);const i=B.pa.indexOf(u),[px,py]=pPos(i);vpSchwarm([mx,my-30],[px+12,py+14],20,760,{breit:30,s:1.1});await sleep(420);
  u.ox=0;u.oy=0;u.pose=null;tkWolke(px+12,py+16,20,['#12040c','#4a0a1e','#c02038'],600,8);await sleep(260);
  for(const m of alivePa()){const s=m===u?u.st:stats(m),v=Math.min(s.mhp-m.hp,Math.round(sum*(m===u?.2:.06)));if(v>0){m.hp+=v;const[x,y]=pC(m);tkHeilung(x,y,VP_ROT,VP_HELL);healFx(m,v)}}
  await sleep(650)};

/* ---------- Das Angebot der Vampirfürstin ---------- */
// Sie kommt wie der Werwolf in einer zufälligen Nacht, nach genug Schritten im Dunkeln aber bestimmt. Erst nach ihm und nie in derselben Nacht.
const VP_ANGEBOT_P=.012,VP_ANGEBOT_SICHER=70,VP_ANGEBOT_MAX=3,VP_RUHE=2;
const vpRuhe=n=>nachtNr()-(S.flags[n]==null?-99:S.flags[n])>=VP_RUHE;// so viele Nächte nach einem Wechsel lässt der andere einen in Ruhe
const vpAngebotOk=()=>S&&mode==='walk'&&isNight()&&OUTDOOR.has(S.map)&&!S.flags.route&&!S.flags.endB&&S.flags.intro&&S.chap>=2&&!S.flags.vampir
  &&(S.flags.halbwolf||S.flags.wolfAngN!=null)&&S.flags.wolfAngN!==nachtNr()&&vpRuhe('wolfZurN')&&(S.flags.vampNein||0)<VP_ANGEBOT_MAX&&S.flags.vampAngN!==nachtNr()
  &&((S.vpS=(S.vpS||0)+1)>=VP_ANGEBOT_SICHER||Math.random()<VP_ANGEBOT_P);
async function vpAngebot(){
  const f=S.flags,wolf=!!f.halbwolf,zweit=(f.vampNein||0)>0||!!f.vampJa;f.vampAngN=nachtNr();S.vpS=0;const V=t=>say('Vampirfürstin',t);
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
