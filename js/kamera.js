// Sunseal · Kamera im Kampf: Bei Ultimates und starken Bossangriffen fährt das Bild heran, ebenso beim letzten Treffer
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach tageszeit.js, vor start.js). Reine Optik.
// Der Stand der Kamera liegt in B.ka und endet mit dem Kampf. drawBattle (start.js) ruft kaVor(), zahlenZeichnen (menue.js) kaZahl().
// Neue Ultimates und Bossangriffe brauchen nichts: lbCut, baCut, baLaden und hurt lösen die Fahrten aus.
// Schalter: OPT.kam (Einstellungen, „Kamerafahrten“). Wer am Gerät weniger Bewegung wünscht, startet ohne.

if(OPT.kam==null)OPT.kam=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1;
const KA_X=160,KA_Y=88,KA_H=180;// Bildmitte über den Fenstern, darunter beginnt die Leiste
const kaIO=k=>k<.5?4*k*k*k:1-((-2*k+2)**3)/2,kaO=k=>1-(1-k)**3;

/* ---------- Bewegung ---------- */
// Fahrt zu einem Punkt; ziel ist [x,y] oder eine Funktion, die einer Figur folgt
function kaZu(ziel,z,ms,e=kaIO){
  if(!B||!OPT.kam)return;const k=B.ka||(B.ka={x:KA_X,y:KA_Y,z:1,plan:[]});
  k.von=[k.x,k.y,k.z];k.ziel=typeof ziel==='function'?ziel:()=>ziel;k.zz=z;k.t0=T0();k.ms=Math.max(1,ms*spdF());k.e=e;k.plan=[];
}
const kaWeit=(ms=900)=>{if(B&&B.ka)kaZu([KA_X,KA_Y],1,ms)};
// Später weiterfahren; jede neue Fahrt löscht, was geplant war
const kaDann=(ms,fn)=>{if(B&&B.ka)B.ka.plan.push([T0()+ms*spdF(),fn])};
function kaTick(){
  const k=B.ka;if(!k)return;
  for(const p of k.plan.slice())if(now>=p[0]&&k.plan.includes(p)){k.plan=k.plan.filter(q=>q!==p);p[1]()}
  const q=k.e(Math.max(0,Math.min(1,(now-k.t0)/k.ms))),[x,y]=k.ziel();
  k.x=k.von[0]+(x-k.von[0])*q;k.y=k.von[1]+(y-k.von[1])*q;k.z=k.von[2]+(k.zz-k.von[2])*q;
  if(k.zz===1&&q>=1&&!k.plan.length)B.ka=null;
}
// Ausschnitt [Zoom, Mitte x, Mitte y]: bleibt immer innerhalb des Kampfbildes
function kaLage(){
  const k=B&&B.ka;if(!k||k.z<1.002)return null;
  const z=k.z,r=pcRand(),h=(KA_X+r)/z,in_=(v,a,b)=>Math.max(a,Math.min(b,v));
  return[z,in_(k.x,h-r,320+r-h),in_(k.y,KA_Y/z,KA_H-(KA_H-KA_Y)/z)];
}
const kaNah=()=>!!kaLage();
// Punkt des Kampffelds -> Punkt im gezeigten Bild
const kaPunkt=(x,y)=>{const l=kaLage();return l?[KA_X+(x-l[1])*l[0],KA_Y+(y-l[2])*l[0]]:[x,y]};
// Anfang von drawBattle: true = Bild ist verschoben und braucht am Ende g.restore()
function kaVor(){
  kaTick();const l=kaLage();if(!l)return false;
  g.save();g.translate(KA_X,KA_Y);g.scale(l[0],l[0]);g.translate(-l[1],-l[2]);return true;
}
// Schadenszahlen liegen auf der scharfen Leinwand darüber: Sie wandern mit, wachsen aber nur wenig
function kaZahl(malen){
  const l=kaLage();if(!l)return malen();
  const alt=B.fx.map(f=>[f,f.x,f.y,f.px]);let tiefer=0;
  for(const f of B.fx){const[x,y]=kaPunkt(f.x,f.y);f.px*=1+(l[0]-1)*.35;f.x=Math.max(24-pcRand(),Math.min(296+pcRand(),x));f.y=y;tiefer=Math.max(tiefer,f.px+(f.big?26:16)-y)}
  // Ragt etwas oben hinaus, rücken alle gemeinsam tiefer: So bleiben sie lesbar übereinander
  for(const f of B.fx)f.y=Math.min(KA_H-4,f.y+tiefer);
  try{malen()}finally{for(const[f,x,y,p]of alt){f.x=x;f.y=y;f.px=p}}
}

/* ---------- Bildausschnitte ---------- */
const kaMitte=l=>{const p=l.map(ulPC);return[p.reduce((a,q)=>a+q[0],0)/p.length,p.reduce((a,q)=>a+q[1],0)/p.length]};
const kaAuf=(u,z,ms,e)=>kaZu(()=>ulPC(u),z,ms,e);
// Wie nah darf es sein, damit die ganze Figur ins Bild passt?
function kaPass(u,z,rand=1.12){
  if(u.wm)return Math.min(z,1.4);if(!B.en.includes(u))return z;
  try{const k=gbKasten(u.lk);return Math.max(1.12,Math.min(z,KA_H/(k.h*u.s*rand)))}catch(x){return Math.min(z,1.4)}
}

/* ---------- Auslöser ---------- */
// Ultimate: nah an den Helden, dann weit für das Bühnenbild, beim Volltreffer ein Stoß auf die Gegner
{const alt=lbCut;lbCut=async function(u){kaAuf(u,kaPass(u,2.1),700);if(B)B.kaUlt=1;await alt(u);kaAuf(u,kaPass(u,2.3),1500);kaDann(1150,()=>kaWeit(850))}}
{const alt=doLB;doLB=async function(u){try{return await alt(u)}finally{if(B){B.kaUlt=0;if(B.ka&&!B.kaEnde)kaWeit(500)}}}}
// Bossangriff: nah an den Boss, dann Schwenk zu denen, die es trifft
{const alt=baCut;baCut=async function(e,f){kaAuf(e,kaPass(e,1.65),800);if(B)B.kaBoss=f.a==='alle'?2:1;await alt(e,f);kaDann(1000,()=>kaWeit(700))}}
{const alt=baLaden;baLaden=async function(e,c,ms=900,p){if(!B||!B.kaBoss)return alt(e,c,ms,p);
  kaAuf(e,kaPass(e,1.95),ms*.9);await alt(e,c,ms,p);if(B&&B.kaBoss){const l=alivePa(),[x,y]=l.length?kaMitte(l):[KA_X,KA_Y];kaZu([x-30,y-10],1.35,620)}}}
{const alt=bossZeig;bossZeig=async function(...a){try{return await alt(...a)}finally{if(B){B.kaBoss=0;if(B.ka)kaWeit(500)}}}}
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  const vorher=B&&isEnemy?aliveEn().length:0;alt(t,dmg,isEnemy,o);if(!B||!OPT.kam||o.poison||!(dmg>0))return;
  if(isEnemy&&vorher&&!aliveEn().length){// letzter Treffer des Kampfes
    B.kaEnde=1;const[x,y]=eC(t);kaZu([x+12,y+2],kaPass(t,2.1,1.2),320,kaO);kaDann(950,()=>{if(B)B.kaEnde=0;kaWeit(800)})}
  else if(isEnemy&&B.kaUlt&&(o.heavy||o.crit)&&!(T0()-B.kaStoss<900)){B.kaStoss=T0();const[x,y]=kaMitte(aliveEn());kaZu([x,y+4],1.42,150,kaO);kaDann(380,()=>kaWeit(1100))}
  else if(!isEnemy&&B.kaBoss&&!(T0()-B.kaStoss<900)){B.kaStoss=T0();const alle=B.kaBoss===2,[x,y]=alle?kaMitte(B.pa):ulPC(t);kaZu([x,y],alle?1.8:2,150,kaO);kaDann(420,()=>kaWeit(1100))}}}
Object.assign(I18N_D,{'Kamerafahrten':'Camera moves'});
