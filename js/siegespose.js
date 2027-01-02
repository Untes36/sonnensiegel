// Sunseal · Siegesposen: Nach jedem Sieg zeigt jeder Gefährte für sich, wie er zu Kael steht. Nox läuft zu Kael und feiert mit.
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach bitten.js, vor start.js). winBattle in kampf.js ruft siFeier().
/* Stimmungen (m.sp, nur während des Sieges):
     jubelt  freut sich mit
     steht   zweifelt, sieht zu den Besiegten statt zu Kael
     weg     dreht sich um und nimmt Abstand
     treu    weiß, was Kael tut, und bleibt trotzdem bei ihm
   siStimmung() entscheidet aus Schuld (Fortschritt der Geschichte und Kaels Taten) und Vertrauen (vtWert in vertrauen.js).
   Neuer Gefährte: eine Zeile in SI_POSE; ohne sie gelten die Haltungen unter SI_ALLE.
     h vordere Hand, a Winkel der Waffe, dx/dy Oberkörper, s Schild, knie 1 = kniet, hopp Zahl der Sprünge
     g Gesicht: froh, zu (Augen geschlossen), sonst ernst
     wo [x,y] = die Waffe steckt in der hinteren Hand; fehlt wo, hält sie die vordere */
const SI_ALLE={jubelt:{h:[-.6,8.4],a:-88,g:'froh',hopp:2},steht:{h:[8,17.4],a:-90,wo:[17.4,20.4]},weg:{h:[8.4,18.6],a:-90,g:'zu',wo:[17,20.4]},treu:{h:[1,15.4],a:-90,wo:[17.4,20.4]}};
const SI_POSE={
  // nox: krault Nox · still: Kael ohne Siegel jubelt nicht mehr (stillS mit Sense)
  kael:{jubelt:{h:[-1,7.4],a:-84,s:[15,21,14,.8],g:'froh',hopp:2},nox:{h:[-1.6,20.4],a:-62,dy:1,g:'froh',wo:[17.8,18],s:[17,21.6,12,.72],krault:1},still:{h:[4.4,20],a:150,s:[15,21.6,14,.8]},stillS:{h:[4,19],a:-90}},
  lyra:{jubelt:{h:[-.6,9.4],a:-84,g:'froh',hopp:2}},
  brann:{jubelt:{h:[-1,7.4],a:-104,g:'froh',hopp:1},steht:{h:[3.4,13],a:90,dy:1},weg:{h:[8.6,20],a:-60,wo:[17.6,18]},treu:{h:[1,14.6],a:-60,wo:[17.6,18]}},
  cassian:{jubelt:{h:[8.4,16.6],a:-90,dx:-1,g:'froh',wo:[17.8,19]},steht:{h:[3,19.6],a:-90},weg:{h:[8,20],a:-90,wo:[17.8,20]},treu:{h:[8.4,17],a:-90,dy:4,knie:1,g:'zu',wo:[18.6,16]}},
  // salutiert spöttisch mit dem Dolch, verschränkt sonst die Arme
  serana:{jubelt:{h:[-1,8.4],a:-104,g:'froh',hopp:1},steht:{h:[8.6,17],a:-200,wo:[16,19]},weg:{h:[8.6,17],a:-200,wo:[16,19]},treu:{h:[1,16],a:-200,wo:[16.6,20.6]}},
  // betet: froh, still oder für Kael
  ivette:{jubelt:{h:[6.4,14.6],a:-90,g:'froh',wo:[17.4,20.4],hopp:1},steht:{h:[7,16.4],a:-90,g:'zu',wo:[17.4,20.4]}},
  morla:{jubelt:{h:[-1,10.4],a:-78,g:'froh'},steht:{h:[4,17],a:-90,dy:1}},
  sigrun:{jubelt:{h:[-1,7],a:-96,g:'froh',hopp:1},steht:{h:[4,14.6],a:90},weg:{h:[8.6,20],a:-58,wo:[17.6,18]},treu:{h:[8.4,16.6],a:-58,wo:[17.6,18]}},
  hasel:{jubelt:{h:[-.6,8],a:-80,g:'froh',hopp:3}},
  levin:{jubelt:{h:[-1,7],a:-90,g:'froh',hopp:1}},
  tarek:{jubelt:{h:[4,14.6],a:90,g:'froh'},steht:{h:[4,14.6],a:90},weg:{h:[8.6,20],a:-58,wo:[17.6,18]},treu:{h:[1,15],a:-58,wo:[17.6,18]}}
};
const siVon=lk=>{if(!lk.sp)return null;const p=SI_POSE[lk.pid==='kaela'?'kael':lk.pid]||{};return lk.w&&lk.w.t==='sense'&&p[lk.sp+'S']||p[lk.sp]||SI_ALLE[lk.sp]||null};

/* ---------- Wer steht wie zu Kael? ---------- */
// Schuld 0 bis 2: Je weiter die Geschichte, desto schwerer wiegt sie. Milde Taten ziehen eine Stufe oder zwei ab, harte legen drauf.
const SI_TAT=4;// so viele Punkte aus RF_TAT (ortsruf.js) sind eine Stufe
function siTaten(){let n=0;for(const o of['feld','dorf','bucht','stadt','kloster'])for(const t of RF_TAT[o])if(!RF_WOLF.includes(t)&&t[0].toString()!=='()=>true'&&t[0](S.flags))n+=t[1];return n}
function siSchuld(){const n=(+zuStufe()||0)-Math.max(-2,Math.min(2,Math.round(siTaten()/SI_TAT)));return n>=3?2:n>=2?1:0}
const siVertraut=m=>vtWert(m.id);// Gespräche und das Urteil über Kaels Taten (vertrauen.js)
function siStimmung(m){
  const v=siVertraut(m);
  if(!S.seal)return v>=2?'treu':'steht';// Das Siegel ist ab: Niemand jubelt mehr, wer Kael mag, steht bei Kael
  const s=siSchuld();if(!s)return vtUrteil(m.id)<0?'steht':'jubelt';// Am Anfang zweifelt nur, wer schon enttäuscht wurde
  if(s===1)return v>=2?'jubelt':'steht';
  if(v>=3)return'treu';
  // Cassian glaubt an das Licht: Er wird nur still, solange Kael zum Orden hält
  return v>=2||m.id==='cassian'&&(bund()===''||bund()==='orden')?'steht':'weg'}

/* ---------- Haltungen ---------- */
for(const k of['jubelt','steht','weg','treu','nox','still'])BW_DAUER['sp_'+k]=240;
{const alt=bwZiel;bwZiel=function(pose,t,u,lk){
  const q=pose.startsWith('sp_')&&siVon(lk);if(!q)return alt(pose,t,u,lk);
  const froh=q.g==='froh',T=froh?900:2100;u=bwUhr(u,T,froh?14:28);const s=v=>Math.sin(u/T*Math.PI*2-(v||0)),r=froh?1:.45;
  return{h:[q.h[0]+(q.krault?1.6*s(1):0),q.h[1]+.7*s()*r],a:q.a+(!q.wo&&q.a<0?2*s(1):0),dx:q.dx||0,dy:(q.dy||0)+(!froh&&s()>.2?1:0),lg:BW_STAND,z:.2+.4*r+.3*r*s(),w:.9*r*s(.8),ph:u/T*6.28,o:froh?1:-1,
    ...(lk.sch&&q.s?{s:[q.s[0],q.s[1]+.4*s(),q.s[2],q.s[3]]}:{})}}}
{const alt=heGesicht;heGesicht=function(M,o,pose,es){const q=siVon(o);if(!q)return alt(M,o,pose,es);
  const zu=q.g==='zu'||es==='blink'||es==='closed';return alt(M,o,q.g==='froh'?'victory':'idle',q.g==='froh'?'happy':zu?'closed':'open')}}
{const alt=HELD.kampf;HELD.kampf=function(o,P,pose,...r){
  const q=siVon(o);if(!q)return alt.call(this,o,P,pose,...r);if(q.knie)pose='kneel';
  if(!q.wo||!o.w)return alt.call(this,o,P,pose,...r);
  // Waffe in der hinteren Hand: die Figur ohne Waffe malen und den Stiel dann hinter den Körper schieben
  const w=o.w,W=[];alt.call(this,{...o,w:null},P,pose,...r);hdWeapon((x,y,b,h,c,s)=>W.push([x,y,b,h,c,s]),w);
  const[UX,UY]=P.ho||[0,0],M=heBlatt(P,UX,UY);P.unshift(...rotWeapon(W,q.a-(['stab','gabel','speer','krumm','stock','sense'].includes(w.t)?-90:-135),[q.wo[0]+UX,q.wo[1]+UY]));
  M.k(q.wo[0],q.wo[1],1.5,1.4,heHaut(o.skin),{rand:1,h:.55});M.leeren();return P}}
{const alt=lookOf;lookOf=function(m){const l=alt(m);return m&&m.sp?{...l,sp:m.sp}:l}}

/* ---------- Ablauf ---------- */
const SI_MITTE=[158,92];// Kaels Platz im Bild
const SI_PLATZ={jubelt:[[30,-14],[48,14],[27,36]],treu:[[23,2],[17,33],[45,18]]};// Plätze neben Kael, der Reihe nach vergeben
const siRuht=m=>m.id==='wolf'?'idle':'sp_'+m.sp;
// Ein Weg von der jetzigen Stelle nach [x,y] im Bild
async function siGeh(m,[x,y],ms,b){
  const[px,py]=pPos(b.pa.indexOf(m)),x0=m.ox||0,y0=m.oy||0,x1=x-px,y1=y-py;if(Math.hypot(x1-x0,y1-y0)<2)return;
  m.pose='run';m.back=x1>x0?1:0;await anim(ms,k=>{if(B!==b)return;m.ox=x0+(x1-x0)*k;m.oy=y0+(y1-y0)*k},EASE.io)}
async function siHopp(m,n,b,h=8){const y=m.oy||0;if(n)await anim(n*430,k=>{if(B===b)m.oy=y-Math.abs(Math.sin(k*Math.PI*n))*h*(1-k*.3)},EASE.l)}
const siFertig=(m,p,b)=>{if(B===b)m.pose=p};
async function siKael(k,nox,b){
  const tier=k.wolfG||k.vampG;k.sp=null;await siGeh(k,SI_MITTE,420,b);if(B!==b)return;k.back=0;
  if(!S.seal){k.sp='still';k.pose='sp_still';if(!nox||tier)return;await sleep(500)}
  else{if(!tier)k.sp='jubelt';k.pose=tier?'victory':'sp_jubelt';await siHopp(k,2,b);if(!nox||tier||nox.wolfG)return;await sleep(260)}
  if(B===b){k.sp='nox';k.pose='sp_nox'}}
// Nox rennt um Kael herum nach vorn, beide springen im gleichen Takt, dann heult er und lässt sich kraulen
async function siNox(n,b){
  const gr=n.wolfG?-48:-31,ziel=[SI_MITTE[0]+gr,SI_MITTE[1]+(n.wolfG?2:3)];
  await siGeh(n,ziel,420,b);if(B!==b)return;n.back=1;
  if(S.seal){n.pose='victory';await siHopp(n,2,b,n.wolfG?5:10);await sleep(260)}siFertig(n,S.seal&&n.wolfG?'victory':'idle',b)}
async function siAndere(m,platz,b){
  const q=m.sp;
  if(q==='weg'){m.sp='steht';m.pose='sp_steht';await sleep(620);if(B!==b)return;m.sp=null;const[x,y]=pPos(b.pa.indexOf(m));await siGeh(m,[Math.min(x+26,286),y-3],420,b);if(B!==b)return;m.back=1;m.sp='weg';m.pose='sp_weg';return}
  if(q==='steht'){m.pose='sp_steht';return}
  if(q==='treu')await sleep(260);if(B!==b)return;
  m.sp=null;await siGeh(m,platz,420,b);if(B!==b)return;m.back=0;m.sp=q;m.pose='sp_'+q;
  if(q==='jubelt')await siHopp(m,(siVon(lookOf(m))||{}).hopp,b)}
// true = die Feier läuft (und hält den Kampf nicht auf). Ohne Kael, in Rückblenden, an Tareks Tag und mit einem Wächter bleibt der alte Jubel.
function siFeier(){
  const b=B,k=b.pa.find(m=>m.id==='kael');if(!k||S.tt||S.rb||b.pa.some(m=>m.wm))return false;
  const da=b.pa.filter(m=>m.hp>0),los=p=>p.catch(e=>console.error(e.stack));b.si=1;
  for(const m of b.pa){m.guard=0;m.rot=0}
  // Kael liegt am Boden: Niemand feiert
  if(k.hp<=0){for(const m of da){if(m.id!=='wolf')m.sp='steht';m.pose=siRuht(m)}return true}
  const nox=da.find(m=>m.id==='wolf'),n={jubelt:0,treu:0};los(siKael(k,nox,b));if(nox)los(siNox(nox,b));
  const rest=da.filter(m=>m!==k&&m!==nox);for(const m of rest)m.sp=siStimmung(m);
  // Wer bei Kael bleibt, bekommt die nächsten Plätze zuerst
  const belegt=rest.filter(m=>m.sp==='treu').length;n.jubelt=belegt;
  for(const m of rest){const l=SI_PLATZ[m.sp],p=l&&l[Math.min(n[m.sp]++,2)];los(siAndere(m,p&&[SI_MITTE[0]+p[0],SI_MITTE[1]+p[1]],b))}
  return true}
// Reihenfolge beim Malen: Wer weiter vorn steht, verdeckt die anderen (drawBattle in start.js)
const siReihe=()=>{const l=B.pa.map((m,i)=>[m,i]);return B.si?l.sort((a,b)=>pPos(a[1])[1]+(a[0].oy||0)-pPos(b[1])[1]-(b[0].oy||0)):l};
// Die Haltungen bleiben, bis das Bild dunkel ist, und verschwinden dann mit dem Kampf
{const alt=endBattleUI;endBattleUI=function(){const l=B&&B.si&&B.pa;alt();if(l)for(const m of l)for(const k of['sp','pose','back','ox','oy','rot'])delete m[k]}}
