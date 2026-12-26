// Sunseal · Levin, der Elementmagier: Aussehen, Werte, Ausrüstung, Zauber und Ultimate
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach haselstory.js, vor levinstory.js).
// Er trägt keine Waffe. Aus allen sechs Elementen formt er Klingen, Speere und Pfeile und wirft sie.
// Jedes Element, das er in einem Kampf benutzt, lässt eine der sechs Kugeln um ihn leuchten; „Arsenal der Sechs“ entlädt sie.
// Seine Geschichte steht in levinstory.js, sein Stück der Essegilde in gildenruestung.js (rs_levin).

/* ---------- Werte und Ausrüstung ---------- */
BASE.levin={n:'Levin',hp:40,mp:40,atk:4,def:3,mag:13,spd:9,gr:[6,7,.7,1,2.7,.75]};
LK.levin={pid:'levin',hair:'#33457e',hs:'short',skin:'#eec6a0',legs:'#23233a',boots:'#4a3a34'};
PFACE.levin={eye:'narrow',iris:'#c88a2a',hs:'short',ey:28,ex:7};
// Reife statt Waffen: Ihre Farbe zeigt der Ring, auf dem im Kampf die Kugeln kreisen
Object.assign(EQ,{
  gesellenreif:{n:'Gesellenreif',s:'w',who:['levin'],atk:1,mag:8,v:{t:'elreif',c:'#b8743c'}},
  silberreif:{n:'Silberner Reif',s:'w',who:['levin'],atk:2,mag:11,p:260,ch:2,v:{t:'elreif',c:'#c8d0e4'}},
  schmelzreif:{n:'Eingeschmolzene Klinge',s:'w',who:['levin'],atk:3,mag:16,def:2,v:{t:'elreif',c:'#ff9a5a'}},
  wetterreif:{n:'Wetterreif',s:'w',who:['levin'],atk:3,mag:18,p:440,ch:3,v:{t:'elreif',c:'#8ab8ff'}},
  himmelsreif:{n:'Reif der sechs Himmel',s:'w',who:['levin'],atk:4,mag:25,spd:1,p:860,ch:4,v:{t:'elreif',c:'#ffe48a'}},
  gesellenmantel:{n:'Gesellenmantel',s:'a',who:['levin'],def:5,mag:3,v:{t:'robe',k:'sechs',c:'#2e3a6e',trim:'#c89a4a',sash:'#8a3a3a'}},
  wettermantel:{n:'Wettermantel',s:'a',who:['levin'],def:7,mag:5,p:220,ch:2,v:{t:'robe',k:'sechs',c:'#3a5470',trim:'#d8dce8',sash:'#5a3a6a'}},
  glutmantel:{n:'Mantel aus Glut und Reif',s:'a',who:['levin'],def:8,mag:8,p:450,ch:3,v:{t:'robe',k:'sechs',c:'#5a2a4a',trim:'#f0b05a',sash:'#2a5a7a'}},
  sternenmantel:{n:'Mantel der sechs Himmel',s:'a',who:['levin'],def:10,mag:9,p:710,ch:4,v:{t:'robe',k:'sechs',c:'#1e2450',trim:'#ffe08a',sash:'#6a4ab0',glow:'#dff0ff'}}
});
DEF_EQ.levin={w:'gesellenreif',a:'gesellenmantel',h:null};
// Gewänder, Kopfschutz und Schmuck teilt er mit Lyra und Ivette, ihre Stäbe rührt er nicht an
for(const k in EQ){const w=EQ[k].who;if(EQ[k].s!=='w'&&w.includes('lyra')&&w.includes('ivette')&&!w.includes('levin'))w.push('levin')}
FQ_ALLE.push('levin');

/* ---------- Die sechs Elemente ---------- */
const LV_EL=['feuer','eis','blitz','natur','licht','dunkel'];
// je Element: dunkler Rand, Grund, hell, fast weiß
const LV_F={feuer:['#7a1c08','#ff6a24','#ffb84a','#fff2c0'],eis:['#12406e','#4ab0f0','#a8e8ff','#ffffff'],blitz:['#3c2480','#a878ff','#ffe860','#ffffff'],natur:['#16401c','#4aa83a','#a8f078','#f4ffd8'],licht:['#8a5410','#ffc83c','#ffeb9a','#ffffff'],dunkel:['#140624','#6a34a8','#c088ff','#f0dcff']};

/* ---------- Mantel mit sechs Steinen ---------- */
{const F=LV_EL.map(e=>LV_F[e][1]),e=ERUEST.sechs={},z={
  // Offener Mantel: heller Saum in der Mitte, die Steine sitzen am Rand entlang
  b(M,a){const t=smR(a.trim);M.s([[14.8,14.6,.5],[14,20,.5],[14.4,30.4,.6]],t,{rand:1,h:.58});[[16,23.4],[17.6,24.6],[16.4,26.4],[18.4,27.6],[16.6,29],[19.6,29.4]].forEach(([x,y],i)=>{const f=LV_F[LV_EL[i]];M.p(Math.round(x),Math.round(y),f[1],1,2);M.p(Math.round(x),Math.round(y),f[2])});if(a.glow)for(const[x,y]of[[17,18],[16,21]])M.p(x,y,a.glow)},
  s(M,a){M.k(12.8,14.6,3.9,2.4,smR(a.c),{rand:1,h:.62});M.s([[9.6,16.6,.6],[13,17.6,.7],[16.6,16.4,.6]],smR(a.trim),{rand:1,h:.62})},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),57,10.6,5.6,smR(a.c),{rand:1,h})});smBrosche(M,a.glow||a.trim)}};
  for(const t of['b','s'])e[t]=(A,a)=>z[t](smAuf(A),a);e.p=(D,a)=>z.p(smAufP(D),a);
  e.v=(A,a,r)=>{F.forEach((c,i)=>A(2+i*2,21,1,1,c));A(2,22,12,1,a.trim);if(!r){A(5,12,1,5,a.trim);A(10,12,1,5,a.trim)}};e.q=(A,a)=>{F.slice(0,4).forEach((c,i)=>A(5+i*2,21,1,1,c));A(5,22,7,1,a.trim)}}

/* ---------- Figur und Porträt ---------- */
// Flaches Haar, zur Seite gestrichen, hinten bis in den Nacken
const LV_HAAR=heRamp('#2e3f78','#0a0e28','#a8c4f8');
HELD.haar.levin={
  hinten(M,{w,z}){const h=LV_HAAR;M.s([[14.4,6,2.4],[15.8+z*.3,9.4,1.9],[15.6+z*.6+w*.3,12,1.1],[16.2+z+w*.4,13.4,.5]],h,{rand:1,h:.42,glanz:[.4,.16,.14]})},
  vorn(M,{w}){const h=LV_HAAR;M.k(13,4.4,5,4.7,h,{h:.42});
    M.s([[13.6,4,1.6],[15.6,7,1.5],[15.4+w*.2,9.8,.9],[15.6+w*.3,11.4,.5]],h,{rand:1,h:.48,glanz:[.4,.18,.14]});
    M.s([[11,.8,1.2],[14.6,.8,1.6],[17.2,3.4,1.5],[17.6+w*.2,7.4,.6]],h,{rand:1,glanz:[.35,.24,.16]});
    M.s([[13.4,1,1.1],[9.4,1.2,1.5],[6.2,3,1.2],[4.8,5.6,.8],[5+w*.2,7.6,.4]],h,{rand:1,glanz:[.42,.28,.14]});
    M.s([[12.4,2,1],[10,3,1],[8.6,4.8,.5]],h,{rand:1,h:.56});
    M.p(13,11,'#ffd86a',1,2)}};
HE_KARTE.levin={l:8,glatt:1,farbe:()=>LV_HAAR};
HELD.gesicht.levin={auge:'klar',ey:28,hinten(M,h){M.k(32,21,15,13,h,{h:.4})},vorn(M,h){}};
// Zwei Augenfarben: eins wie Glut, eins wie Eis
ANIME.levin={mann:1,haut:'#f8d2b2',auge:'bernstein',auge2:'eis',brauf:'#1c2648',ohren:1,offen:1.04,q:aHaar('#080c24','#162048','#263870','#4460a2','#7898d8','#cfe0ff'),
  hinten(M,q){M.form([[212,300],[194,220],[226,112],[330,56],[434,104],[466,220],[452,320],[436,370],[400,400],[262,400],[228,370],[216,330]],q.tief);
    M.locks([[[232,230],[206,300],[212,366],[200,418],44],[[438,230],[464,300],[456,366],[470,416],44]],q,{h:0,n:9,pr:M.PS})},
  schmuck(M,F){if(F.a.k!=='sechs')return;
    // sechs Steine auf dem Kragen und ein Ohrstecker
    LV_EL.forEach((e,i)=>{const s=i<3?-1:1,j=i<3?i:i-3,a=334+s*(66-j*21),b=522+j*24,f=LV_F[e],x=M.x;x.beginPath();x.arc(a,b,10.5,0,7);x.fillStyle=M.INK;x.fill();x.beginPath();x.arc(a,b,8,0,7);x.fillStyle=M.rad(a-3,b-3,12,[[0,f[3]],[.4,f[2]],[1,f[1]]]);x.fill();
      x.save();x.globalCompositeOperation='lighter';x.fillStyle=M.rad(a,b,26,[[0,aRgb(f[1],.5)],[1,aRgb(f[1],0)]]);x.fillRect(a-26,b-26,52,52);x.restore()})},
  vorn(M,q){aKappe(M,q,A_KAPPE);
    M.locks([[[218,180],[202,240],[212,300],[206,352],34],[[450,180],[466,240],[456,300],[464,350],34]],q,{n:8});
    // Scheitel rechts, alles fällt flach nach links
    M.locks([[[400,72],[448,112],[466,184],[452,268],52],[[394,70],[436,126],[448,190],[434,246],44],[[392,66],[292,72],[212,136],[202,262],60],[[392,68],[304,88],[234,156],[222,280],58],[[394,66],[322,98],[264,166],[250,268],58],[[396,70],[348,116],[300,178],[282,258],54],[[398,74],[374,130],[338,186],[314,244],46],[[400,76],[398,134],[376,184],[352,224],32]],q,{n:7,pr:M.PK});
    M.glanz(q,{y:232,al:.55});
    const x=M.x;x.beginPath();x.arc(452,366,6,0,7);x.fillStyle=M.INK;x.fill();x.beginPath();x.arc(452,366,4,0,7);x.fillStyle='#ffd86a';x.fill()}};
LE_ART.levin={f:.24};
// Er hält nichts in der Hand; der Reif steht stattdessen in lk.reif
{const alt=lookOf;lookOf=function(m){const l=alt(m);if(m.id==='levin'){l.reif=l.w;l.w=null}return l}}
{const alt=svLook;svLook=function(m,st){const l=alt(m,st);if(m.id==='levin')l.w=null;return l}}

/* ---------- Sechs Kugeln ---------- */
const lvLadung=m=>(m.lvE||[]).length;
// Mitte und Platz jeder Kugel um die Figur; tief < 0 heißt hinter ihm
function lvPlatz(i,x,y){const w=now/1500+i*Math.PI/3,hoch=B&&B.win?-6:0;return[x+12+Math.cos(w)*18,y+15+hoch+Math.sin(w)*5.5+Math.sin(now/520+i*1.7)*1.4,Math.sin(w)]}
function lvKugel(x,y,e,an,r=2){const f=LV_F[e];
  if(an){g.save();g.globalCompositeOperation='lighter';tkSchein(x,y,r*4.6,f[1],.7+.2*Math.sin(now/110+x));g.restore()}
  ulKreis(x,y,r+.9,f[0],.95);ulKreis(x,y,r,f[1],1);ulKreis(x-r*.2,y-r*.3,r*.55,an?f[3]:f[2],1)}
// Aufruf in drawBattle() (start.js), einmal vor und einmal nach der Figur
function lvKugeln(m,x,y,vorn){
  if(m.id!=='levin'||m.wm||m.hp<=0)return;const c=(EQ[(m.eq||{}).w]||{v:{}}).v.c||'#b8743c',L=m.lvE||[];g.save();
  g.strokeStyle=c;g.lineWidth=.8;g.globalAlpha=.5;g.beginPath();g.ellipse(x+12,y+15,18,5.5,0,vorn?0:Math.PI,vorn?Math.PI:Math.PI*2);g.stroke();
  LV_EL.forEach((e,i)=>{const[a,b,t]=lvPlatz(i,x,y);if((t>=0)!==!!vorn||m.lvWeg===e)return;const an=L.includes(e);lvKugel(a,b,e,an,(an?2.3:1.7)*(1+t*.18))});g.restore()}

/* ---------- Zauber: Werte ---------- */
Object.assign(SK,{
  lichtschwerter:{n:'Lichtschwerter',mp:5,t:'en',el:'licht',d:'Drei Schwerter aus Licht schießen auf einen Gegner.'},
  eisspeer:{n:'Eisspeer',mp:6,t:'en',el:'eis',d:'Ein Speer aus Eis. Ein großer Teil der Abwehr hilft nicht gegen ihn.'},
  feuerpfeile:{n:'Feuerpfeile',mp:11,t:'all',el:'feuer',d:'Ein Regen aus brennenden Pfeilen trifft alle Gegner.'},
  donneraxt:{n:'Donneraxt',mp:10,t:'en',el:'blitz',d:'Eine Axt aus Blitzen kracht mit großer Kraft auf einen Gegner.'},
  dornensichel:{n:'Dornensichel',mp:12,t:'all',el:'natur',d:'Eine kreisende Sichel aus Dornen trifft alle Gegner auf dem Hinweg und auf dem Rückweg.'},
  nachtdolche:{n:'Nachtdolche',mp:11,t:'en',el:'dunkel',d:'Fünf Dolche aus Dunkelheit. Ein Viertel des Schadens heilt Levin.'},
  arsenal:{n:'Arsenal der Sechs',mp:16,t:'all',d:'Entlädt alle leuchtenden Kugeln. Je mehr Elemente, desto stärker. Jeder Gegner bekommt das, was ihm am meisten schadet.'},
  leihklingen:{n:'Geliehene Klingen',mp:16,t:'party',bond:1,d:'Gibt jedem eine Klinge aus Licht: Angriff der Gruppe steigt 3 Runden lang. Alle sechs Kugeln leuchten.'}
});
LEARN.levin=[['lichtschwerter',1],['eisspeer',1],['feuerpfeile',4],['donneraxt',7],['dornensichel',9],['nachtdolche',11],['arsenal',13],['analyse',1]];
BOND.levin='leihklingen';LB.levin={n:'Himmlisches Arsenal'};UL_FARBE.levin=['#a8c8ff','#1a2458'];
SK_ART.hilfe.push('leihklingen');

/* ---------- Zauber: Wirkung ---------- */
const lvLaden=(u,e)=>{if(u.id==='levin')u.lvE=[...new Set([...(u.lvE||[]),e])]};
// Das Element aus der Liste, das diesem Gegner am meisten schadet
const lvBestes=(t,L)=>L.find(e=>elIn(t.d.wk,e))||L.find(e=>!elIn(t.d.rs,e))||L[0];
const lvWirf=async u=>{u.pose='strike';await sleep(60)};
const lvEnde=async u=>{u.pose=null;await uncastP(u);quiet()};
// Jeder Kampf beginnt mit sechs dunklen Kugeln
{const alt=battle;battle=async function(...a){const leer=()=>{if(S)for(const m of S.party){delete m.lvE;delete m.lvWeg}};leer();try{return await alt(...a)}finally{leer()}}}
// Einfacher Angriff: Er wirft eine kleine Klinge aus dem nächsten Element, das noch nicht leuchtet
const LV_WURF=.8,LV_ART={feuer:'pfeil',eis:'speer',blitz:'axt',natur:'sichel',licht:'schwert',dunkel:'dolch'};
async function lvWurf(u,c){
  const t=retarget(c.t);if(!t)return;const L=u.lvE||[],e=LV_EL.find(e=>!L.includes(e))||pick(LV_EL),cr=crit();
  note(`${u.n} greift ${eName(t)} an.`);u.lvWeg=e;u.pose='wind';await sleep(150);u.pose='strike';
  const a=lvHand(u),b=eC(t);sfx('sel');tkBild(300,k=>{lvSpur(e,a,b,k,10);const p=tkFlug(a,b,k,10);lvWaffe(LV_ART[e],e,p[0],p[1],LV_ART[e]==='sichel'||LV_ART[e]==='axt'?k*13:tkWinkel(a,b,Math.min(.97,k),10),.8)});await sleep(280);
  lvTreffer(e,t,b[0],b[1],.7);hurt(t,Math.round(magi(u,t,LV_WURF)*(cr?1.5:1)),1,{el:e,crit:cr});
  if(cr)await bmsg('Volltreffer!',500);else await sleep(260);u.pose=null;delete u.lvWeg;lvLaden(u,e);quiet();await afterHit(t)}
{const alt=doCmd;doCmd=async function(u,c){
  if(u&&u.id==='levin'&&!u.wm&&c&&c.type==='atk'){B.stepI=B.pa.indexOf(u);await lvWurf(u,c);if(B)B.stepI=-1;return}
  const e=u&&u.id==='levin'&&c&&c.type==='sk'&&LEARN.levin.some(l=>l[0]===c.k)&&u.mp>=SK[c.k].mp?SK[c.k].el:0;
  if(e)u.lvWeg=e;try{return await alt(u,c)}finally{if(e){delete u.lvWeg;lvLaden(u,e)}}}}
const lvStufe=u=>Math.min(6,lvLadung(u))+(rsAn(u)>2?2:rsAn(u)>1?1:0);// Letztes Gesellenstück (gildenruestung.js)
Object.assign(HK_PSK,{
  async lichtschwerter(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#ffe07a');await lvWirf(u);
    for(let i=0;i<3;i++){if(t.hp>0)hurt(t,magi(u,t,.6),1,{el:'licht',heavy:i===2});await sleep(i<2?120:360)}await lvEnde(u);await afterHit(t)},
  async eisspeer(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#8ad8ff');await lvWirf(u);await sleep(170);
    hurt(t,Math.round(magi(u,t,1.65)+t.st.def*.18),1,{el:'eis',heavy:1});await sleep(520);await lvEnde(u);await afterHit(t)},
  async feuerpfeile(u){const ts=aliveEn();await castP(u,'#ff9a4a');await lvWirf(u);
    for(const t of ts){hurt(t,magi(u,t,1.2),1,{el:'feuer'});await sleep(130)}await sleep(480);await lvEnde(u);await kuAlle(ts)},
  async donneraxt(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#c8a8ff');await lvWirf(u);shake(8,420);
    hurt(t,magi(u,t,2.15),1,{el:'blitz',heavy:1});await sleep(620);await lvEnde(u);await afterHit(t)},
  async dornensichel(u){const ts=aliveEn().sort((a,b)=>eC(b)[0]-eC(a)[0]);await castP(u,'#a8e07a');await lvWirf(u);
    for(const t of ts){hurt(t,magi(u,t,.72),1,{el:'natur'});await sleep(90)}await sleep(Math.max(80,300-ts.length*60));
    for(const t of[...ts].reverse()){if(t.hp>0)hurt(t,magi(u,t,.72),1,{el:'natur'});await sleep(90)}await sleep(320);await lvEnde(u);await kuAlle(ts)},
  async nachtdolche(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#b088f0');await lvWirf(u);let n=0;const vor=t.hp;
    for(let i=0;i<5;i++){if(t.hp>0)hurt(t,magi(u,t,.38),1,{el:'dunkel',heavy:i===4});await sleep(i<4?85:300)}
    n=Math.min(u.st.mhp-u.hp,Math.round(Math.max(0,vor-Math.max(0,t.hp))*.25));if(n>0){u.hp+=n;healFx(u,n);sfx('heal');await sleep(300)}
    await lvEnde(u);await afterHit(t)},
  async arsenal(u){const ts=aliveEn(),L=u.lvE&&u.lvE.length?[...u.lvE]:['licht'],n=lvStufe(u);await castP(u,'#dfe8ff');u.lvE=[];await lvWirf(u);
    for(const t of ts){hurt(t,magi(u,t,.7+.22*n),1,{el:lvBestes(t,L),heavy:1});await sleep(110)}
    shake(5+n,420);await sleep(700);await lvEnde(u);await kuAlle(ts)},
  async leihklingen(u){await castP(u,'#ffe9a0');for(const m of alivePa()){const[x,y]=pC(m);setBuf(m,'atk',3);fx(x,y-20,'Angriff ↑','#ffe07a');await sleep(80)}
    u.lvE=[...LV_EL];sfx('heal');await sleep(760);await uncastP(u);quiet()}
});
// Der Auto-Knopf: bekannte Schwäche zuerst, sonst ein Element, das noch nicht leuchtet; volle Kugeln entlädt er
function lvAuto(m){
  const kann=k=>skillsOf(m).includes(k)&&m.mp>=SK[k].mp,en=aliveEn(),t=en.find(e=>e.plan&&B.runde>e.plan.r)||en.slice().sort((a,b)=>a.hp-b.hp)[0],L=m.lvE||[];
  if(kann('arsenal')&&L.length>=(en.length>2?3:4))return{type:'sk',k:'arsenal'};
  const w=elKennt(bes(t.id),t.d,'wk'),r=elKennt(bes(t.id),t.d,'rs'),K=['donneraxt','nachtdolche','eisspeer','lichtschwerter'].filter(kann);
  if(en.length>2)for(const k of['dornensichel','feuerpfeile'])if(kann(k)&&!r.includes(SK[k].el))return{type:'sk',k};
  const k=K.find(k=>w.includes(SK[k].el))||K.filter(k=>!r.includes(SK[k].el)).find(k=>!L.includes(SK[k].el))||K.find(k=>!r.includes(SK[k].el));
  return k?{type:'sk',k,t}:{type:'atk',t}}

/* ---------- Waffen aus Elementen: Bilder ---------- */
const lvHand=u=>{const[x,y]=pC(u);return[x-12,y-2]};
// Umriss jeder Waffe, Spitze nach rechts, Mitte bei 0: [Fläche, helle Fläche]
const LV_FORM={
  schwert:[[[17,0],[12,-2.6],[-6,-2.6],[-6,-6],[-9,-6],[-9,-1.6],[-16,-1.6],[-17,0],[-16,1.6],[-9,1.6],[-9,6],[-6,6],[-6,2.6],[12,2.6]],[[15,0],[11,-1.2],[-5,-1],[-5,0]]],
  speer:[[[24,0],[15,-4],[10,-1.6],[-24,-1.3],[-24,1.3],[10,1.6],[15,4]],[[22,0],[15,-2],[11,0]]],
  pfeil:[[[13,0],[7,-3.4],[8,-1],[-9,-1],[-13,-4],[-11,0],[-13,4],[-9,1],[8,1],[7,3.4]],[[11,0],[8,-1.2],[-8,-.4],[-8,0]]],
  dolch:[[[10,0],[5,-2.2],[-3,-1.8],[-3,-4],[-5,-4],[-5,-1.2],[-10,-1],[-10,1],[-5,1.2],[-5,4],[-3,4],[-3,1.8],[5,2.2]],[[8,0],[5,-1],[-2,-.7],[-2,0]]],
  axt:[[[8,-1.4],[9,-9],[15,-13],[20,-6],[20.6,0],[20,6],[15,13],[9,9],[8,1.4],[-20,1.4],[-20,-1.4]],[[10,-7],[15,-11],[18.6,-5],[19,0],[13,-3]]],
  sichel:[[[14,-9],[6,-15],[-5,-15],[-13,-8],[-15,2],[-10,11],[0,15],[-6,8],[-8,1],[-6,-5],[0,-9],[7,-10]],[[8,-12],[-3,-13],[-11,-6],[-12,1],[-9,-3],[-4,-10],[4,-12]]]
};
function lvWaffe(art,e,x,y,w,s=1,a=1){
  if(a<=0||s<=0)return;const F=LV_F[e],[A,H]=LV_FORM[art];g.save();g.translate(x,y);
  g.save();g.globalCompositeOperation='lighter';tkSchein(0,0,24*s,F[1],a*.5);g.restore();
  g.rotate(w);g.scale(s,s);g.lineJoin='round';
  const um=(c,b,al)=>{g.globalAlpha=al*a;g.strokeStyle=c;g.lineWidth=b;g.beginPath();A.forEach(([p,q],i)=>i?g.lineTo(p,q):g.moveTo(p,q));g.closePath();g.stroke()};
  um(F[1],4.6,.3);um(F[0],2,.95);g.globalAlpha=a;ulVieleck(A,F[1]);g.globalAlpha=a;ulVieleck(H,F[3]);um(F[2],.7,.9);
  const x0=Math.min(...A.map(p=>p[0])),x1=Math.max(...A.map(p=>p[0])),l=x1-x0;
  if(e==='feuer')for(let i=0;i<7;i++){const p=x1-l*(.1+i*.14),h=3+2.4*Math.abs(Math.sin(now/55+i*2)),v=i%2?1:-1;g.globalAlpha=a*.85;ulVieleck([[p+3,v],[p-3-h,v*(h+1)],[p-3,v*.4]],i%3?F[1]:F[2])}
  else if(e==='eis')for(const[p,v]of[[.72,-1],[.5,1],[.3,-1]]){const X=x0+l*p;g.globalAlpha=a;ulVieleck([[X+3,v],[X-3,v*5.4],[X-2,v]],F[2]);ulVieleck([[X+2,v],[X-2,v*3.6],[X-.6,v]],F[3])}
  else if(e==='blitz'){g.strokeStyle=F[2];g.lineWidth=1.1;g.globalAlpha=a;g.beginPath();const r=Math.floor(now/45);for(let i=0;i<=8;i++){const n=Math.sin((r+i)*12.9898)*43758.5;g.lineTo(x0+l*i/8,(n-Math.floor(n)-.5)*(art==='axt'?13:8))}g.stroke()}
  else if(e==='natur')for(let i=0;i<A.length-1;i++){const[p,q]=A[i],n=Math.hypot(p,q)||1;if(i%2)continue;g.globalAlpha=a;ulVieleck([[p-q/n*1.6,q+p/n*1.6],[p*1.24,q*1.24],[p+q/n*1.6,q-p/n*1.6]],'#e8d8a0')}
  else if(e==='licht'){g.globalCompositeOperation='lighter';g.globalAlpha=a*.7;ulVieleck([[x1+7,0],[0,-.8],[x0-10,0],[0,.8]],F[3])}
  else if(e==='dunkel')for(let i=0;i<5;i++){const q=(now/420+i*.2)%1;ulKreis(x0+l*(1-i*.2)-q*12,Math.sin(now/90+i*2)*3*q*1.6,2.4*(1-q),F[i%2?0:1],a*.75*(1-q))}
  g.restore()}
// Leuchtspur hinter einer fliegenden Waffe
function lvSpur(e,a,b,q,h,r=3.2){tkSchweif(a,b,Math.min(1,q),h,r,[LV_F[e][3],LV_F[e][2],LV_F[e][1]])}
// Einschlag je Element
function lvTreffer(e,t,x,y,s=1){
  const F=LV_F[e],f=eF(t)[1];tkStern(x,y,24*s,F[2],6,320);tkGlanz(x,y,26*s,F[1],380,.6);
  if(e==='feuer'){tkFeuer(x,y+10*s,9*s,26*s,520);kfFunken(x,y,14*s,[F[1],F[2],F[3]],{v0:60,v1:190})}
  else if(e==='eis'){tkSplitter(x,y,12*s,[F[1],F[2],F[3]],.8*s);tkRing(x,y,24*s,F[2],420)}
  else if(e==='blitz'){for(let i=0;i<3;i++)tkBlitz(x,y,x+rnd(-34,34)*s,y+rnd(-26,26)*s,F[2],240,1.8*s);tkRing(x,y,22*s,F[1],320)}
  else if(e==='natur'){for(let i=0;i<4;i++){const w=i*1.6+.4;tkRanke(q=>[x+Math.cos(w+q)*q*20*s,y+Math.sin(w+q)*q*16*s],620,{br:2.4*s})}tkSplitter(x,y,8*s,['#8ad85a','#4aa83a','#e8d8a0'],.7*s)}
  else if(e==='licht'){kfStrahlen(x,y,34*s,F[1],420,9);kfFunken(x,y,10*s,[F[1],F[2],F[3]],{v0:50,v1:170,g_:80})}
  else{tkBild(460,k=>{for(let i=0;i<7;i++){const w=i*.9+k*3,r=(8+k*22)*s;ulKreis(x+Math.cos(w)*r,y+Math.sin(w)*r*.8,(6-k*5)*s,i%2?F[0]:F[1],.8*(1-k))}});tkRing(x,y,20*s,F[2],380)}
  return f}
// Mehrere Waffen erscheinen, zielen und schießen nacheinander: P = [{art,e,x,y,ziel:[x,y],auf,los,flug,s,h}] in ms
function lvSalve(P){
  for(const p of P){const ms=p.los+p.flug,z=p.ziel,s=p.s||1,h=p.h||0,a=[p.x,p.y];
    tkBild(ms,k=>{const t=k*ms;if(t<p.auf)return;const q=(t-p.los)/p.flug,zi=Math.atan2(z[1]-p.y,z[0]-p.x);
      if(q<0){const v=EASE.o(ulK(t,p.auf,p.auf+190)),zu=ulK(t,p.los-90,p.los);lvWaffe(p.art,p.e,p.x-Math.cos(zi)*zu*7,p.y-Math.sin(zi)*zu*7+Math.sin(now/160+p.x)*1.2,p.dreh?t/70:zi-(1-v)*2.4,s*v,v);if(t<p.auf+240){g.globalCompositeOperation='lighter';tkSchein(p.x,p.y,20*s*(1-(t-p.auf)/240),LV_F[p.e][2],.9)}}
      else{const v=q*q*.4+q*.6;lvSpur(p.e,a,z,v,h,3.6*s);const[X,Y]=tkFlug(a,z,v,h);lvWaffe(p.art,p.e,X,Y,p.dreh?t/45:h?tkWinkel(a,z,Math.min(.97,v),h):zi,s)}})}}
const lvFaecher=(u,n,r=26)=>{const[x,y]=pC(u);return tkRnd(n,i=>{const w=-Math.PI/2-.95+(n>1?i/(n-1):.5)*1.9;return[x+2+Math.cos(w)*r*1.1,y-6+Math.sin(w)*r]})};
Object.assign(TK,{
  lichtschwerter:{col:'#ffe07a',z:6,vor(z){if(!z.t)return;const[x,y]=eC(z.t);tkGrund('#2a1c04',.4,1300);
      lvSalve(lvFaecher(z.u,3).map(([a,b],i)=>({art:'schwert',e:'licht',x:a,y:b,ziel:[x+(i-1)*3,y+(i-1)*7],auf:i*70,los:420+i*120,flug:210,s:1.05})));return 540},
    trifft(t,x,y,n){lvTreffer('licht',t,x+(n-1)*3,y+(n-1)*7,.8);tkHieb(x,y+(n-1)*7,[-.5,.4,0][n%3],26+t.s*4,'#fff2c0',4,300)}},
  eisspeer:{col:'#8ad8ff',z:6,vor(z){if(!z.t)return;const u=z.u,[x,y]=eC(z.t),[a,b]=pC(u),A=[a-2,b-30];tkGrund('#04182c',.45,1500);
      // Frost sammelt sich zum Speer
      const P=tkRnd(22,()=>[rnd(0,6.28),rnd(24,52),rnd(0,.4)]);tkBild(480,k=>{for(const[w,r,d]of P){const q=ulK(k,d,d+.55);if(q<=0||q>=1)continue;ulKreis(A[0]+Math.cos(w+q)*r*(1-q),A[1]+Math.sin(w+q)*r*(1-q)*.7,1.5,'#dff8ff',q)}},{hell:1});
      lvSalve([{art:'speer',e:'eis',x:A[0],y:A[1],ziel:[x,y],auf:180,los:560,flug:230,s:1.7}]);return 560},
    trifft(t,x,y){const f=eF(t)[1];lvTreffer('eis',t,x,y,1.3);tkEis(x,f-10,1+t.s*.14,950,7);kfWelle(x,y,46,420);sfx('back')}},
  feuerpfeile:{col:'#ff9a4a',z:7,vor(z){tkGrund('#2c0c04',.5,2000);const u=z.u,F_=lvFaecher(u,5,30),[mx]=ulMitte(z.ts);
      // Eine Handvoll steigt auf, dann regnet es
      lvSalve(F_.map(([a,b],i)=>({art:'pfeil',e:'feuer',x:a,y:b,ziel:[mx+30+i*14,-24],auf:i*40,los:300+i*40,flug:240,s:1.05})));
      z.ts.forEach((t,j)=>{const[x,y]=eC(t),f=eF(t)[1];for(let i=0;i<5;i++){const X=x+(i-2)*(6+t.s*2),l=640+j*130+(i%3)*50;lvSalve([{art:'pfeil',e:'feuer',x:X+46,y:-26,ziel:[X,i%2?f-4:y+(i-2)*5],auf:l-1,los:l,flug:190,s:1.15}])}});return 780},
    trifft(t,x,y){lvTreffer('feuer',t,x,y,1.05);for(let i=0;i<3;i++)tkFeuer(x+(i-1)*(8+t.s*3),eF(t)[1]-2,6,18+i%2*8,760,undefined,i*50)}},
  donneraxt:{col:'#c8a8ff',z:8,vor(z){if(!z.t)return;const[x,y]=eC(z.t),f=eF(z.t)[1],s=1.7+z.t.s*.12;tkGrund('#10082c',.6,1700);
      for(let i=0;i<4;i++)tkSpaeter(120+i*90,()=>tkBlitz(x+rnd(-60,60),-30,x+30+rnd(-8,8),y-46,'#ffe860',220,2));
      // Die Axt hängt über dem Gegner, holt aus und schlägt zu
      tkBild(760,k=>{const t=k*760,v=EASE.o(ulK(t,120,360)),h=ulK(t,360,560),fall=ulK(t,600,720),X=x+26-fall*20,Y=y-52-h*12+fall*fall*46;lvWaffe('axt','blitz',X,Y,Math.PI*.5-1.9*v*(1-fall)-.7*h*(1-fall)+Math.PI*.45*fall+.3,s*v,v)});return 660},
    trifft(t,x,y){const f=eF(t)[1];lvTreffer('blitz',t,x,y,1.5);for(const v of[-1,0,1])tkBlitz(x+v*18,-30,x+v*6,f-4,v?'#a878ff':'#ffe860',360,v?2:4);ulRisse(x,f,900,'#c8a8ff',9,54);kfWelle(x,f-6,60,460,.09,.5);kfStaub(x,f,10,70,['#4a4058','#7a7090','#b0a8c8']);zoom(x,y,.12,420);sfx('hit')}},
  dornensichel:{col:'#a8e07a',z:7,vor(z){tkGrund('#0c220a',.42,2000);const ts=[...z.ts].sort((a,b)=>eC(b)[0]-eC(a)[0]),h=lvHand(z.u),n=ts.length,W0=ts.map(t=>eC(t)),li=Math.min(...W0.map(p=>p[0]))-34,letzt=W0[n-1];
      const weg=[h,...W0,[li,letzt[1]-8],...[...W0].reverse(),h],hin=420,zw=90,dreh=Math.max(80,300-n*60),T=[0,...W0.map((_,i)=>hin+60+i*zw),hin+60+n*zw+dreh*.45,...W0.map((_,i)=>hin+60+n*zw+dreh+i*zw),hin+60+2*n*zw+dreh+330],ges=T[T.length-1],alt=[];
      tkBild(ges,k=>{const t=k*ges;let i=0;while(i<T.length-2&&t>T[i+1])i++;const q=ulK(t,T[i],T[i+1]),a=weg[i],b=weg[i+1],X=a[0]+(b[0]-a[0])*q,Y=a[1]+(b[1]-a[1])*q-(i===0||i===weg.length-2?Math.sin(q*Math.PI)*16:0);
        alt.push([X,Y]);if(alt.length>10)alt.shift();alt.forEach(([p,r],j)=>lvWaffe('sichel','natur',p,r,-t/48+j*.4,1.25*(.5+j*.04),j*.035));lvWaffe('sichel','natur',X,Y,-t/48,1.35)});return hin},
    trifft(t,x,y,n){tkHieb(x,y,n%2?.35:-.35,30+t.s*4,'#e8ffb0',4.4,320);lvTreffer('natur',t,x,y,.75)}},
  nachtdolche:{col:'#b088f0',z:5,vor(z){if(!z.t)return;const[x,y]=eC(z.t),r=34+z.t.s*7;tkGrund('#08031a',.62,1700);
      // Sie erscheinen rings um den Gegner
      lvSalve(tkRnd(5,i=>{const w=-Math.PI*.95+i*1.18;return{art:'dolch',e:'dunkel',x:x+Math.cos(w)*r,y:y+Math.sin(w)*r*.72,ziel:[x+(i-2)*2,y+(i%2)*5],auf:i*60,los:430+i*85,flug:120,s:1.35}}));return 470},
    trifft(t,x,y,n,z){lvTreffer('dunkel',t,x+(n-2)*3,y+(n%2)*6,.75);if(n===4){const[a,b]=pC(z.u);for(let i=0;i<6;i++)tkBild(520,k=>{const[p,q]=tkFlug([x,y],[a,b],EASE.io(k),18+i*7-18);ulKreis(p,q,2.6*(1-k*.5),i%2?'#c088ff':'#6a34a8',.9);ulKreis(p,q,1,'#f0dcff',.9)},{hell:1,warten:120+i*45})}}},
  // Aus jeder leuchtenden Kugel wird die Waffe ihres Elements, alle zugleich
  arsenal:{col:'#dfe8ff',z:9,vor(z){const u=z.u,L=u.lvE&&u.lvE.length?u.lvE:['licht'],[x,y]=pC(u);tkGrund('#060a24',.62,2300);z.L=[...L];
      tkBild(900,k=>{const a=ulA(k,.2,.3);g.translate(x,y-20);L.forEach((e,i)=>{const w=i/L.length*6.283+k*2.6;g.save();g.globalCompositeOperation='lighter';g.strokeStyle=LV_F[e][1];g.lineWidth=1.6;g.globalAlpha=a*.8;g.beginPath();g.ellipse(0,0,30+k*16,(30+k*16)*.8,0,w,w+5/L.length);g.stroke();g.restore()})});
      z.ts.forEach((t,j)=>{const[a,b]=eC(t);L.forEach((e,i)=>{const w=-Math.PI*.5-1.25+(L.length>1?i/(L.length-1):.5)*2.5,A=LV_ART[e];lvSalve([{art:A,e,x:x+Math.cos(w)*34,y:y-14+Math.sin(w)*28,ziel:[a+((i*7)%5-2)*3,b+((i*5)%5-2)*4],auf:j?500+j*110+i*14:i*55,los:520+j*110+i*22,flug:200,s:A==='axt'||A==='sichel'?.95:1.2,h:(i%2?1:-1)*10,dreh:A==='axt'||A==='sichel'}])})});return 680},
    trifft(t,x,y,n,z){const L=z.L||['licht'],e=lvBestes(t,L);lvTreffer(e,t,x,y,1.25);L.forEach((l,i)=>{if(l===e)return;tkSpaeter(i*40,()=>{const w=i*1.05;tkStern(x+Math.cos(w)*14,y+Math.sin(w)*12,17,LV_F[l][2],6,300);kfFunken(x,y,5,[LV_F[l][1],LV_F[l][3]],{v0:80,v1:210})})});tkRing(x,eF(t)[1],40+L.length*5,LV_F[e][2],620,.32,4)}},
  leihklingen:{col:'#ffe9a0',z:6,vor(z){tkGrund('#1c1430',.45,1900);const M_=alivePa();M_.forEach((m,i)=>{const[x,y]=pC(m),e=LV_EL[(i*4+4)%6];tkRing(x,pF(m)[1],24,LV_F[e][2],700,.32,3,i*80);
      // Je eine Klinge sinkt vom Himmel und löst sich in der Hand auf
      tkBild(1150,k=>{const v=EASE.o(ulK(k,0,.45)),a=ulA(k,.12,.3);lvWaffe('schwert',e,x-9,y-54+v*46,Math.PI/2+Math.PI*ulK(k,.45,.65),1.1,a);if(k>.6){g.globalCompositeOperation='lighter';tkSchein(x-9,y-6,26*(1-ulK(k,.6,1)),LV_F[e][2],.9)}},{warten:i*80});kfFunken(x,y,0,[LV_F[e][2]])});return 620}}
});

/* ---------- Ultimate: Himmlisches Arsenal ---------- */
// Der Himmel öffnet sich in sechs Farben und ist voller Waffen. Sechs Salven fallen, eine je Element.
// Am Ende schmilzt alles zu einem einzigen Schwert. Jeder Gegner nimmt den Schaden des Elements, das ihn am härtesten trifft.
LBK.levin=async function(u){
  const ens=aliveEn(),[mx,my]=ulMitte(ens),sterne=tkRnd(46,i=>[(i*67)%340-10,(i*31)%74,rnd(0,6)]),
    WA=tkRnd(54,i=>{const e=LV_EL[i%6];return{e,art:LV_ART[e],x:6+((i*47)%320),y:-6+((i*29)%62),d:.03+(i%18)*.012,s:.62+((i*7)%5)*.1}}).sort((a,b)=>a.s-b.s);
  ulBuehne(6600,['#04061c','#16205a','#5a4a9a'],['#2a2444','#0c0a1c'],(k,a)=>{
    for(const[x,y,p]of sterne)ulKreis(x,y,.8,'#ffffff',a*(.35+.35*Math.sin(now/260+p)));
    // sechs Lichtbahnen
    g.save();g.globalCompositeOperation='lighter';LV_EL.forEach((e,i)=>{const q=EASE.o(ulK(k,.03+i*.015,.2)),X=mx+(i-2.5)*50+Math.sin(now/900+i)*6;g.globalAlpha=a*.16*q;ulVieleck([[X-9,-30],[X+9,-30],[X+24,UL_BODEN+30],[X-24,UL_BODEN+30]],LV_F[e][1])});g.restore();
    // Waffen am Himmel; je Salve verschwindet ein Element
    for(const w of WA){const q=EASE.o(ulK(k,w.d,w.d+.1)),i=LV_EL.indexOf(w.e),weg=ulK(k,.27+i*.068,.3+i*.068);if(q<=0||weg>=1)continue;lvWaffe(w.art,w.e,w.x,w.y-(1-q)*40+Math.sin(now/700+w.x)*1.6,Math.PI/2+.25*Math.sin(w.x),w.s*q*.9,a*(1-weg)*.92)}});
  ulAura(u,'#dfe8ff',1500);await castP(u,'#dfe8ff');u.lvE=[...LV_EL];shake(3,1200*spdF());await sleep(1250);u.pose='strike';
  for(let i=0;i<6;i++){const e=LV_EL[i],art=LV_ART[e],F=LV_F[e];
    for(const t of ens){const[x,y]=eC(t),f=eF(t)[1];for(let j=0;j<4;j++)lvSalve([{art,e,x:x+34+(j-1.5)*18,y:-34,ziel:[x+(j-1.5)*(5+t.s*2),j%2?f-6:y],auf:j*32,los:j*32+1,flug:200,s:(art==='pfeil'||art==='dolch'?1.35:1.1),dreh:art==='axt'||art==='sichel'}]);
      tkSpaeter(230,()=>lvTreffer(e,t,x+(i%3-1)*8,y+(i%2?6:-6),1))}
    tkSpaeter(230,()=>{tkBild(170,k=>{g.globalAlpha=.2*(1-k);ulVoll(F[1])});sfx('hit')});shake(4+i,260*spdF());await sleep(430)}
  u.lvE=[];
  // Das eine Schwert
  const S0=[mx+16,14];tkBild(1500,k=>{const t=k*1500,v=EASE.o(ulK(t,0,560)),fall=ulK(t,1040,1240),zit=t>620&&t<1040?Math.sin(now/22)*.9:0,Y=S0[1]+18*v+fall*fall*(my-S0[1]-52),s=3.1*v;if(t>1300)return;
    LV_EL.forEach((e,i)=>{const w=i*1.047+t/260,r=70*(1-v)+20,a=1-ulK(t,640,1000);if(a>0)ulKreis(mx+16+Math.cos(w)*r,Y+Math.sin(w)*r*.6,4,LV_F[e][2],a);if(a>0){g.globalCompositeOperation='lighter';tkSchein(mx+16+Math.cos(w)*r,Y+Math.sin(w)*r*.6,16,LV_F[e][1],a);g.globalCompositeOperation='source-over'}});
    lvWaffe('schwert','licht',mx+zit,Y,Math.PI/2,s,v);
    g.save();g.globalCompositeOperation='lighter';g.translate(mx+zit,Y);LV_EL.forEach((e,i)=>{g.strokeStyle=LV_F[e][1];g.lineWidth=2.2;g.globalAlpha=.75*v;g.beginPath();for(let j=0;j<=14;j++){const p=j/14;g.lineTo(Math.sin(p*9+t/90+i*1.047)*2.5*s,-9*s+p*24*s)}g.stroke()});g.restore()});
  await sleep(1230);
  ulBlitz(520,'#ffffff',.95);for(const t of ens)if(t.hp>0){const e=lvBestes(t,LV_EL);hurt(t,Math.max(1,Math.round((u.st.mag*2.7+u.st.atk)*rnd(.95,1.05))),1,{heavy:1,crit:1,el:e})}
  ulWucht(mx,my-20,18,1000);LV_EL.forEach((e,i)=>tkSpaeter(i*55,()=>{ulWelle(mx,my,LV_F[e][1],120+i*26,800);tkRing(mx,my,80+i*20,LV_F[e][2],900,.32,5)}));
  ulSaeule(mx,my,30,'#ffffff','#a8c8ff',1100,1);ulRisse(mx,my,1800,'#dfe8ff',15,150);ulTruemmer(mx,my-6,40,LV_EL.map(e=>LV_F[e][2]));
  await sleep(1500);u.pose=null;await uncastP(u);await sleep(200)};

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{Levin:'Levin',Gesellenreif:'Journeyman’s Bracer','Silberner Reif':'Silver Bracer','Eingeschmolzene Klinge':'Melted Blade',Wetterreif:'Weather Bracer','Reif der sechs Himmel':'Bracer of Six Skies',
  Gesellenmantel:'Journeyman’s Coat',Wettermantel:'Weather Coat','Mantel aus Glut und Reif':'Coat of Ember and Frost','Mantel der sechs Himmel':'Coat of Six Skies',
  Lichtschwerter:'Swords of Light',Eisspeer:'Ice Spear',Feuerpfeile:'Fire Arrows',Donneraxt:'Thunder Axe',Dornensichel:'Thorn Sickle',Nachtdolche:'Night Daggers','Arsenal der Sechs':'Arsenal of Six','Geliehene Klingen':'Borrowed Blades','Himmlisches Arsenal':'Heavenly Arsenal',
  'Drei Schwerter aus Licht schießen auf einen Gegner.':'Three swords of light shoot at one enemy.',
  'Ein Speer aus Eis. Ein großer Teil der Abwehr hilft nicht gegen ihn.':'A spear of ice. It ignores much of the target’s defense.',
  'Ein Regen aus brennenden Pfeilen trifft alle Gegner.':'A rain of burning arrows hits all enemies.',
  'Eine Axt aus Blitzen kracht mit großer Kraft auf einen Gegner.':'An axe of lightning crashes down on one enemy with great force.',
  'Eine kreisende Sichel aus Dornen trifft alle Gegner auf dem Hinweg und auf dem Rückweg.':'A spinning sickle of thorns hits all enemies on its way out and on its way back.',
  'Fünf Dolche aus Dunkelheit. Ein Viertel des Schadens heilt Levin.':'Five daggers of darkness. Levin is healed for a quarter of the damage.',
  'Entlädt alle leuchtenden Kugeln. Je mehr Elemente, desto stärker. Jeder Gegner bekommt das, was ihm am meisten schadet.':'Unleashes all glowing orbs. The more elements, the stronger. Each enemy gets the one that hurts it most.',
  'Gibt jedem eine Klinge aus Licht: Angriff der Gruppe steigt 3 Runden lang. Alle sechs Kugeln leuchten.':'Gives everyone a blade of light: the party’s attack rises for 3 rounds. All six orbs light up.'
});
