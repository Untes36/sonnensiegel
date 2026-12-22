// Sunseal · Kampf, Kampfanimation und Boss-Auftritte
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig.
/* ---------- Kampf ---------- */
const unveil=()=>!!(B&&B.rev);
const GP=()=>S.seal&&!unveil()?[0,.78,.5,.26,.05][S.chap]:0;
const garble=(s,p)=>(s=tr(s),p<=0?s:s.replace(/[a-zäöüß]/gi,c=>Math.random()<p?pick(['r','h','g','k','z','x','rr']):c));
const trueF=d=>!!(d&&(d.human||d.real));
const eName=e=>S.seal&&!trueF(e.d)&&!unveil()?e.d.n:e.d.tn;
let ESC=null;
const avgLv=()=>S.party.reduce((a,m)=>a+m.lv,0)/S.party.length;
function escOf(d){if(d.noEsc)return 1;if(ESC)return ESC;if(S&&S.map==='turm')return .7+.1*(S.tf||1);return 1}
// Gegner etwas zäher und stärker (nur normale Kämpfe, nicht Arena/Nacht/Turm).
// Kapitel 1–2 seit v40; Kapitel 3–4 etwas sanfter, weil dort die Gegner schon von Haus aus stärker sind und Bosse Phasen haben.
// Bosse ab Schwierigkeit Normal deutlich zäher (David: Bosse waren auf Normal zu leicht)
const HUMAN_BOSS_S=1.5;// Menschen als Bosse nicht riesig (David)
const BOSS_NORMAL=[1.7,1.25];
function chapBoost(d){if(!S||ESC||d.noEsc)return[1,1];const r=S.chap<=2?(d.boss?[1.2,1.1]:[1.3,1.15]):(d.boss?[1.15,1.08]:[1.25,1.12]);
  if(d.boss&&(S.diff??1)>=1){r[0]*=BOSS_NORMAL[0];r[1]*=BOSS_NORMAL[1]}return r}
// Mindeststufe je Gebiet (David: auf Mittel mit Stufe 12 durchgespielt, viel zu leicht).
// Liegt die Gruppe darunter, werden die Gegner ab Mittel pro fehlender Stufe zäher und stärker.
const SOLL_LV={feld:2,wacht:3,dorf:4,kessel:6,bucht:7,pass:8,moor:8,mine:12,wald:9,garten:9,kloster:8,archiv:11,kerker:11,grab:16,klamm:13,hoehle:15,stadt:10,burg:10,thron:16,dom:20};
const SOLL_CH=[0,0,7,12,16],SOLL_ROUTE=18,SOLL_DOM=20,SOLL_MAX=12;
// Erfahrung wächst mit der Stufe der Gegner, damit man die Mindeststufen auch erreichen kann
const XP_LV=.05;
// Der Sternenturm hat je Etage eine eigene Stufe (Etage 5: 14, Etage 10: 22)
const turmLv=()=>6+Math.round(tfl()*1.6);
function sollLv(){if(!S||ESC)return 0;if(S.map==='turm')return turmLv();if(S.flags.route)return S.map==='dom'?SOLL_DOM:SOLL_ROUTE;return Math.max(SOLL_LV[S.map]||0,SOLL_CH[S.chap]||0)}
function unterStufe(){const d=S&&S.diff!=null?S.diff:1;if(d<1)return[1,1];const gap=Math.max(0,Math.min(SOLL_MAX,sollLv()-avgLv()));const k=d>=2?1.3:1;return[1+.07*gap*k,1+.045*gap*k]}
// Mitwachsen nach oben: Ist die Gruppe stärker als das Gebiet (oder der Boss), ziehen die Gegner zum größten Teil nach.
// So bleiben alte Gebiete und Bosse ein Kampf, aufleveln lohnt sich aber weiterhin.
const MITWACHS=[.4,.8,1],MITWACHS_MAX=15;
function grundLv(id){if(!S)return 1;const m=MAPS[S.map];if(S.map==='turm')return turmLv();
  return BOSS_LV[id]||(S.flags.route?sollLv():Math.max((m&&m.lv)||0,SOLL_LV[S.map]||0)||sollLv()||Math.round(avgLv()))}
function ueberLv(id){if(!S||ESC||ARENA_LV||EN[id].lvS)return 0;return MITWACHS[S.diff??1]*Math.max(0,Math.min(MITWACHS_MAX,avgLv()-grundLv(id)))}
// Faktor nach dem Verhältnis der Stufen: von Stufe 2 auf 10 macht viel aus, von 18 auf 20 wenig
function skala(id){const u=unterStufe(),x=ueberLv(id);if(!x)return u;const n=grundLv(id);return[u[0]*((6+n+x)/(6+n))**1.3,u[1]*(8+n+x)/(8+n)]}
function mkEnemy(id,i,n){
  const d=EN[id];
  const pos=d.big?(n===1?[[30,50]]:n===2?[[6,30],[84,78]]:[[2,14],[86,50],[18,100]]):d.sz?[[26,26]]:d.boss?[[36,38]]:n===1?[[72,84]]:n===2?[[56,72],[96,104]]:n===3?[[44,64],[98,86],[52,114]]:[[30,62],[92,74],[38,104],[104,116]];
  const q=S&&S.ng&&!d.noNg?Math.min(S.ng,3):0,df=[[.7,.8],[1,1],[1.35,1.18]][S&&S.diff!=null?S.diff:1]||[1,1],lk=(d.lvS?Math.max(.55,Math.min(1.6,((S.diff??1)>=1?Math.max(avgLv(),sollLv()):avgLv())/24)):1),us=skala(id),es=escOf(d),c12=chapBoost(d),ab=(S&&!ESC&&MAPS[S.map]&&MAPS[S.map].boost)||[1,1],hp=Math.round(d.hp*(1+q*.9)*df[0]*lk*es*c12[0]*ab[0]*us[0]*(S&&S.party.length>=4?1.25:1)),sc=v=>Math.round(v*(1+q*.45)*df[1]*(.5+.5*lk)*(.55+.45*es)*c12[1]*ab[1]*us[1]);
  const pp=pos[i]||[[30,62],[118,18],[118,22],[104,116]][i%4];return{id,d,lv:enLv(id),hp,mhp:hp,st:{atk:sc(d.atk),def:Math.round(d.def*(1+q*.3)),mag:sc(d.mag),spd:d.spd+q*2},x:pp[0],y:pp[1],s:d.sz||(d.boss&&(d.human||d.person)?HUMAN_BOSS_S:d.boss||d.big?2:1),heals:0,guard:0,lk:id==='lyra'?lookOf(S.lyraM||mkMember('lyra')):LK[d.look]};
}
// Ein einzelner Gegner steht mittig vor der Gruppe. Ruft er Helfer, stellen sie sich neben ihn statt auf ihn.
let ALLEIN=false;const MITTE_X=116,MITTE_FUSS=128,HELFER=[[14,56],[18,110],[166,112],[58,122]];
function mittig(e){e.x=Math.round(MITTE_X-e.s*12);e.y=Math.max(e.y,Math.round(MITTE_FUSS-e.s*32))}
function helferPlatz(e){if(!ALLEIN)return e;const belegt=p=>B.en.some(x=>x.hp>0&&x.helfer===p),i=Math.max(0,HELFER.findIndex((_,k)=>!belegt(k)));e.helfer=i;e.x=HELFER[i][0];e.y=HELFER[i][1];return e}
// Stufe der Gegner für die Kampfleiste: Gebietsstufe, je nach Stärke im Gebiet etwas darüber oder darunter.
// Bosse haben eine feste Stufe, mitwachsende Gegner richten sich nach der Gruppe.
const BOSS_LV={minenwyrm:15,huegelkoenig:21,kraehenkoenigin:4,jost:5,hirte:6,aschwurm:6,hauke:8,gunnar:9,bertold:9,hexe:10,koloss:12,archivar:11,lyra:13,steinwaechter:13,sternkoloss:16,aurelian:18,sturmkoenigin:26,arenawyrm:30,urdrache:35};
let ARENA_LV=null;const MEDXP={};
function medXp(mk){if(MEDXP[mk])return MEDXP[mk];const l=[...new Set(((MAPS[mk]&&MAPS[mk].enc)||[]).flat())].map(k=>EN[k]&&EN[k].xp).filter(Boolean).sort((a,b)=>a-b);return MEDXP[mk]=l.length?l[l.length>>1]:20}
function enLv(id){
  const d=EN[id];if(!d||!S)return 1;
  const al=Math.round(avgLv()),q=S.ng&&!d.noNg?Math.min(S.ng,3):0,df=S.diff===0?-1:S.diff===2?1:0;
  const rel=med=>Math.max(-2,Math.min(3,Math.round(Math.log2((d.xp||med)/med)*2)));
  let lv;
  if(d.lvS)lv=al+(d.boss?2:1);
  else if(BOSS_LV[id]&&!ARENA_LV&&S.map!=='turm')lv=BOSS_LV[id];
  else if(ARENA_LV)lv=ARENA_LV+(d.boss?3:rel(30));
  else if(S.map==='turm')lv=turmLv()+(d.boss?2:rel(25));
  else if(ESC)lv=al+rel(25);
  else if(S.flags.route&&S.map!=='dom')lv=15+rel(70);
  else{const m=MAPS[S.map];lv=(m&&m.lv||al)+(d.boss?3:rel(medXp(S.map)))}
  const x=ueberLv(id);if(x>0)lv=Math.max(lv,Math.round(grundLv(id)+x));
  if(df>=0&&!ARENA_LV&&S.map!=='turm')lv=Math.max(lv,Math.round(sollLv()*(d.boss?1:.85)));
  return Math.max(1,Math.min(99,lv+q*6+df));
}
// Bis zu vier Helden kämpfen
const FIGHTERS=4;
function pPos(i){const n=B.pa.length;return[(n===4?228:234)+i*12,(n===1?70:n===2?56:n===4?52:48)+i*(n===2?40:n===4?26:32)]}
function bmsg(t,ms=1000){t=gT(t);
  if(!B)return Promise.resolve();
  B.msgEl.textContent=t;B.msgEl.style.visibility='visible';
  return new Promise(res=>{
    let ok=false;const h={on(a){if(a==='ok'&&!ok){ok=true;fin()}}};
    const to=setTimeout(fin,ms*spdF());stack.push(h);
    function fin(){clearTimeout(to);const k=stack.indexOf(h);if(k>=0)stack.splice(k,1);res()}
  });
}
function updPanel(){
  if(!B)return;
  const alive=B.en.filter(e=>e.hp>0);
  const stB=u=>u.sts?Object.keys(u.sts).map(k=>`<i class="sd ${k}" title="${STN[k]}"></i>`).join(''):'';
  B.enEl.innerHTML=alive.map(e=>`<div>${esc(eName(e))}${e.suf||''}<em class="lv${e.lv>avgLv()+4?' hi':''}">Lv ${e.lv}</em>${stB(e)}</div>`).join('');
  B.paEl.innerHTML='<div class="pr ph"><span></span><span>LP</span><span>MP</span></div>'+B.pa.map((m,i)=>{const s=stats(m);return`<div class="pr${i===B.act?' on':''}${m.hp<=0?' ko':''}"><span class="nm${(m.lb||0)>=100?' lbf':''}">${esc(m.n)}<em class="lv">Lv ${m.lv}</em>${stB(m)}<i class="gb lb"><i style="width:${Math.round(m.lb||0)}%"></i></i></span><span><b class="${m.hp<s.mhp/4?'low':''}">${m.hp}</b>/${s.mhp}<i class="gb ${m.hp<s.mhp/4?'lo':m.hp<s.mhp/2?'md':''}"><i style="width:${Math.max(0,Math.min(100,m.hp/s.mhp*100))}%"></i></i></span><span>${m.mp}<i class="gb mp"><i style="width:${Math.max(0,Math.min(100,m.mp/Math.max(1,s.mmp)*100))}%"></i></i></span></div>`}).join('');
}
/* ---------- Kampfanimation ---------- */
const ANIMS=[];
const EASE={o:k=>1-(1-k)*(1-k),io:k=>k<.5?2*k*k:1-((-2*k+2)**2)/2,l:k=>k,i:k=>k*k};
function anim(ms,fn,e=EASE.io){if(fastB())ms*=[1,.6,.4][OPT.fast]||1;return new Promise(r=>ANIMS.push({t0:performance.now(),ms,fn,e,r}))}
function runAnims(){
  for(let i=ANIMS.length-1;i>=0;i--){
    const a=ANIMS[i],k=Math.max(0,Math.min(1,(performance.now()-a.t0)/a.ms));
    try{a.fn(a.e(k),k)}catch(e){}
    if(k>=1){ANIMS.splice(i,1);a.r()}
  }
}
const T0=()=>performance.now();
function eff(ms,draw){if(B)B.eff.push({t0:T0(),ms,draw})}
function burst(x,y,n,cols,o={}){
  if(!B)return;
  for(let i=0;i<n;i++){
    const a=o.ang!=null?o.ang+rnd(-o.spread,o.spread):rnd(0,Math.PI*2),v=rnd(o.vmin||30,o.vmax||110);
    B.parts.push({x:x+rnd(-(o.w||0),o.w||0),y:y+rnd(-(o.h||0),o.h||0),vx:Math.cos(a)*v,vy:Math.sin(a)*v+(o.vy||0),g:o.g!=null?o.g:160,t0:T0()+(o.stag?i*o.stag:0),life:rnd(o.lmin||300,o.lmax||700),col:pick(cols),sz:o.sz||(1+(Math.random()*2|0)),plus:o.plus&&i%3===0});
  }
}
function shake(mag,ms){if(B)B.shk={t0:T0(),ms,mag}}
const eC=e=>[e.x+e.s*12,e.y+e.s*18];
const eF=e=>[e.x+e.s*12,e.y+e.s*32];
function pC(m){const i=B.pa.indexOf(m),[x,y]=pPos(i);return[x+12+(m.ox||0),y+16+(m.oy||0)]}
function pF(m){const i=B.pa.indexOf(m),[x,y]=pPos(i);return[x+12,y+32]}
function fxSlash(x,y,col,big){
  const L=big?26:18;
  eff(260,k=>{const t=Math.min(1,k*2.4);g.save();g.globalAlpha=1-k;g.lineCap='round';
    for(let j=-1;j<=1;j++){g.strokeStyle=j?col:'#ffffff';g.lineWidth=(j?1.5:3)*(big?1.4:1);g.beginPath();g.moveTo(x+L+j*4,y-L);g.lineTo(x+L+j*4-2*L*t,y-L+2*L*t);g.stroke()}
    g.restore()});
  burst(x,y,big?14:9,['#ffffff',col],{g:90,vmax:140});
}
function fxClaw(x,y,col){
  eff(240,k=>{const t=Math.min(1,k*2.6);g.save();g.globalAlpha=1-k;g.strokeStyle=col;g.lineWidth=2;
    for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(x-14+j*6,y-14);g.lineTo(x-14+j*6+24*t,y-14+28*t);g.stroke()}g.restore()});
  burst(x,y,6,[col,'#ffffff'],{g:100});
}
function fxImpact(x,y,col,big){
  eff(420,k=>{g.save();g.globalAlpha=1-k;g.strokeStyle=col;g.lineWidth=3*(1-k)+1;g.beginPath();g.ellipse(x,y,6+k*(big?44:28),3+k*(big?16:10),0,0,7);g.stroke();
    if(k<.25){g.fillStyle='#ffffff';g.globalAlpha=1-k*4;g.beginPath();g.arc(x,y-6,10+k*30,0,7);g.fill()}g.restore()});
  burst(x,y-4,big?22:12,['#ffffff',col,'#ffd080'],{vmin:60,vmax:big?190:140,ang:-Math.PI/2,spread:1.3,g:260});
}
function fxPillar(x,y,col,w0=16){
  eff(560,k=>{const w=(k<.25?k/.25:1-(k-.25)/.75)*w0;g.save();g.globalAlpha=.85;g.fillStyle=col;g.fillRect(x-w/2,0,w,y+8);g.fillStyle='#ffffff';g.fillRect(x-w/6,0,w/3,y+8);
    g.globalAlpha=.5*(1-k);g.beginPath();g.ellipse(x,y+8,w*1.6,w*.5,0,0,7);g.fill();g.restore()});
  setTimeout(()=>burst(x,y,16,['#ffffff',col],{vy:-50,g:-30,vmax:70,lmax:900}),140);
}
function fxHeal(x,y,col='#9fff9f'){burst(x,y+8,18,[col,'#ffffff','#ffe07a'],{w:12,h:10,vmin:5,vmax:15,vy:-35,g:-10,stag:25,lmin:600,lmax:900,sz:2,plus:1})}
function fxCircle(x,y,col,ms=520){
  eff(ms,k=>{g.save();g.globalAlpha=Math.sin(k*Math.PI);g.strokeStyle=col;g.lineWidth=1;
    g.beginPath();g.ellipse(x,y,18,6,0,0,7);g.stroke();g.beginPath();g.ellipse(x,y,12,4,0,0,7);g.stroke();
    for(let i=0;i<8;i++){const a=now/260+i*Math.PI/4;g.fillStyle=i%2?col:'#ffffff';g.fillRect(x+Math.cos(a)*18-1,y+Math.sin(a)*6-1,2,2)}
    g.globalAlpha*=.25;g.fillStyle=col;g.fillRect(x-14,y-40,28,40);g.restore()});
  burst(x,y,10,[col,'#ffffff'],{w:12,vmin:4,vmax:10,vy:-50,g:0,stag:30,lmin:500,lmax:700});
}
async function fxOrb(a,b,col,ms=340,size=4){
  await anim(ms,k=>{const x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k-Math.sin(k*Math.PI)*18;B.orb={x,y,col,size};
    if(Math.random()<.8)B.parts.push({x,y,vx:rnd(-12,12),vy:rnd(-12,12),g:0,t0:T0(),life:280,col,sz:2})},EASE.l);
  if(B)B.orb=null;
}
function fxThorns(x,y,col){
  eff(620,k=>{const h=Math.sin(Math.min(1,k*2)*Math.PI/2)*(1-Math.max(0,k-.65)/.35)*26;g.save();g.fillStyle=col;
    for(let i=-2;i<=2;i++){const hh=h*(1-Math.abs(i)*.18);g.beginPath();g.moveTo(x+i*7-3,y);g.lineTo(x+i*7+(i%2?2:-2),y-hh);g.lineTo(x+i*7+3,y);g.fill()}g.restore()});
  burst(x,y,8,[col,'#2a1a10'],{ang:-Math.PI/2,spread:.8,vmax:90});
}
function fxRays(col){
  eff(900,k=>{g.save();g.globalAlpha=Math.sin(k*Math.PI)*.45;g.fillStyle=col;
    for(let i=0;i<8;i++){const x=i*48+((now/8)%48);g.beginPath();g.moveTo(x,0);g.lineTo(x+16,0);g.lineTo(x-30,160);g.lineTo(x-46,160);g.fill()}g.restore()});
}
function fxDust(x,y){burst(x,y,8,['#cbb89a','#a08a6a'],{ang:0,spread:Math.PI,vmin:20,vmax:50,g:-20,vy:-10,lmin:300,lmax:500})}
function fxAsh(e){
  const sh=S.seal&&!trueF(e.d)&&!unveil(),cols=sh?['#4b206b','#26103b','#ff3a5c','#170823']:['#bdb4a6','#8a8072','#e0d8c8'];
  burst(e.x+e.s*12,e.y+e.s*17,46,cols,{w:e.s*8,h:e.s*13,vmin:4,vmax:20,vy:sh?-40:-8,g:sh?-25:40,stag:8,lmin:500,lmax:1100,sz:e.s>2?3:2});
}
function fxStar(x,y,big,col='#ffffff'){
  const n=big?8:6,L=big?16:11,a0=Math.random()*Math.PI;
  eff(170,k=>{g.save();g.globalAlpha=1-k;g.strokeStyle=col;g.lineWidth=big?2:1.5;g.beginPath();
    for(let i=0;i<n;i++){const a=a0+i*Math.PI*2/n,r0=3+k*6,r1=r0+L*(i%2?.6:1)*(1-k*.5);g.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);g.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1)}
    g.stroke();if(k<.3){g.fillStyle='#ffffff';g.globalAlpha=1-k/.3;g.beginPath();g.arc(x,y,big?6:4,0,7);g.fill()}g.restore()});
}
function fxRing(x,y,col){
  eff(520,k=>{g.save();g.globalAlpha=1-k;g.strokeStyle=col;g.lineWidth=3*(1-k)+1;g.beginPath();g.arc(x,y,6+k*46,0,7);g.stroke();
    g.strokeStyle='#ffffff';g.lineWidth=1;g.beginPath();g.arc(x,y,3+k*34,0,7);g.stroke();g.restore()});
  burst(x,y,24,['#ffffff',col,'#ff3a5c'],{vmin:50,vmax:150,g:0,lmin:300,lmax:600});
}
/* ---------- Zusätzliche Effekte für Techniken (v64) ---------- */
// Notenzeichen, die in Wellen von a nach b schweben
function fxNotes(a,b,col,n=4,ms=900){
  for(let i=0;i<n;i++){const d=i*110,ph=Math.random()*6;
    setTimeout(()=>eff(ms,k=>{const x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k+Math.sin(k*9+ph)*6-Math.sin(k*Math.PI)*10;g.save();g.globalAlpha=Math.min(1,(1-k)*2.5);g.fillStyle=col;
      const X=Math.round(x),Y=Math.round(y);g.fillRect(X,Y,3,2);g.fillRect(X+2,Y-6,1,6);g.fillRect(X+3,Y-6,2,1);g.fillRect(X+4,Y-5,1,1);g.fillStyle='#ffffff';g.fillRect(X,Y,1,1);g.restore()}),d)}
}
// Bleiche Hände steigen aus dem Boden und greifen zu
function fxHands(x,y,col='#d8d4f0'){
  eff(900,k=>{const up=Math.sin(Math.min(1,k*1.6)*Math.PI/2)*(1-Math.max(0,k-.7)/.3);g.save();g.globalAlpha=Math.min(1,(1-k)*3);
    for(const[dx,s]of[[-10,1],[-2,-1],[7,1],[13,-1]]){const h=Math.round((14+Math.abs(dx)%5)*up),X=x+dx,Y=y+4;
      g.fillStyle='#1a1428';g.fillRect(X-2,Y-h,5,h);g.fillStyle=col;g.fillRect(X-1,Y-h,3,h);
      if(h>6){g.fillRect(X-2,Y-h-3,1,3);g.fillRect(X,Y-h-4,1,4);g.fillRect(X+2,Y-h-3,1,3);g.fillRect(X+2+s,Y-h+1,1,2)}}
    g.fillStyle='rgba(20,10,40,.5)';g.beginPath();g.ellipse(x+1,y+5,20,4,0,0,7);g.fill();g.restore()});
}
// Schwarzer Mond: der Bildschirm verdunkelt sich, ein dunkler Kreis mit fahlem Rand sinkt herab
function fxEclipse(){
  eff(1300,k=>{const a=Math.sin(k*Math.PI);g.save();g.fillStyle=`rgba(8,4,20,${a*.6})`;g.fillRect(0,0,W,H);
    const y=20+k*40,r=18+k*6;g.globalAlpha=a;g.fillStyle='#e8e0ff';g.beginPath();g.arc(200,y,r+2,0,7);g.fill();g.fillStyle='#06030c';g.beginPath();g.arc(201,y+1,r,0,7);g.fill();
    for(let i=0;i<12;i++){const b=i/12*7+k*2,rr=r+6+Math.sin(now/90+i)*3;g.fillStyle='#b8a8f0';g.fillRect(200+Math.cos(b)*rr,y+Math.sin(b)*rr,2,2)}g.restore()});
}
// Ein Siegel bekommt Risse und zerspringt in goldene Splitter
function fxShards(x,y){
  eff(700,k=>{if(k>.6)return;g.save();g.globalAlpha=1;g.fillStyle='#b07a14';g.beginPath();g.arc(x,y-6,9,0,7);g.fill();g.fillStyle='#e8b030';g.beginPath();g.arc(x,y-6,7,0,7);g.fill();
    g.fillStyle='#fff0a0';g.fillRect(x-1,y-8,3,3);g.strokeStyle='#3a2004';g.lineWidth=1;const c=Math.min(1,k*3);g.beginPath();
    g.moveTo(x,y-15);g.lineTo(x-2,y-9+c*0);g.lineTo(x+3,y-5);g.lineTo(x-1,y+3*c);g.moveTo(x+3,y-5);g.lineTo(x+9*c,y-7);g.stroke();g.restore()});
  setTimeout(()=>{if(!B)return;burst(x,y-6,26,['#e8b030','#fff0a0','#b07a14','#ffffff'],{vmin:60,vmax:170,g:220,lmin:400,lmax:800,sz:2});fxStar(x,y-6,1,'#fff0a0');shake(3,200)},420);
}
// Schildzeichen über einem Verbündeten
function fxShield(x,y,col){
  eff(900,k=>{const a=k<.2?k/.2:1-(k-.2)/.8,s=1+Math.sin(Math.min(1,k*4)*Math.PI)*.15;g.save();g.globalAlpha=a*.9;g.translate(x,y-4);g.scale(s,s);
    g.fillStyle=col;g.beginPath();g.moveTo(-9,-11);g.lineTo(9,-11);g.lineTo(9,0);g.quadraticCurveTo(9,9,0,13);g.quadraticCurveTo(-9,9,-9,0);g.closePath();g.globalAlpha=a*.35;g.fill();
    g.globalAlpha=a;g.strokeStyle='#ffffff';g.lineWidth=1.5;g.stroke();g.fillStyle='#ffffff';g.fillRect(-1,-8,2,16);g.fillRect(-6,-3,12,2);g.restore()});
}
// Kuppel aus Licht über einem Verbündeten
function fxDome(x,y,col){
  eff(1000,k=>{const a=Math.sin(k*Math.PI);g.save();g.globalAlpha=a*.3;g.fillStyle=col;g.beginPath();g.ellipse(x,y+10,17,22,0,Math.PI,0);g.fill();
    g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=1;g.beginPath();g.ellipse(x,y+10,17,22,0,Math.PI,0);g.stroke();
    for(let i=0;i<6;i++){const b=Math.PI+i/5*Math.PI;g.beginPath();g.moveTo(x+Math.cos(b)*17,y+10+Math.sin(b)*22);g.lineTo(x+Math.cos(b)*10,y+10+Math.sin(b)*13);g.stroke()}
    const sy=y+10-22+((k*60)%44);g.fillStyle='#ffffff';g.globalAlpha=a*.7;g.fillRect(x-12,sy,24,1);g.restore()});
}
// Schallwellen (Heulen, Kriegsschrei), dir -1 = nach links
function fxWave(x,y,col,dir=-1){
  for(let i=0;i<4;i++)setTimeout(()=>eff(620,k=>{g.save();g.globalAlpha=1-k;g.strokeStyle=col;g.lineWidth=2;g.beginPath();const r=6+k*90;
    g.arc(x,y,r,dir<0?Math.PI*.7:-Math.PI*.3,dir<0?Math.PI*1.3:Math.PI*.3);g.stroke();g.restore()}),i*120);
}
// Nebelband über den Gegnern
function fxFog(col,ms=1200){
  const cl=Array.from({length:9},(_,i)=>({x:-30+i*22,y:60+Math.random()*80,r:14+Math.random()*12,v:20+Math.random()*20}));
  eff(ms,k=>{const a=Math.sin(k*Math.PI);g.save();g.fillStyle=col;for(const c of cl){g.globalAlpha=a*.32;g.beginPath();g.arc(c.x+k*c.v*3,c.y+Math.sin(k*4+c.r)*3,c.r,0,7);g.fill()}g.restore()});
}
// Fallende Lichtfedern (Heilung)
function fxFeathers(x,y,col){
  for(let i=0;i<5;i++){const dx=rnd(-12,12),ph=Math.random()*6,d=i*90;
    setTimeout(()=>eff(900,k=>{const X=x+dx+Math.sin(k*6+ph)*5,Y=y-30+k*34;g.save();g.globalAlpha=Math.sin(k*Math.PI);g.fillStyle=col;g.fillRect(Math.round(X),Math.round(Y),1,5);g.fillRect(Math.round(X)-1,Math.round(Y)+1,1,3);g.fillRect(Math.round(X)+1,Math.round(Y)+1,1,3);g.fillStyle='#ffffff';g.fillRect(Math.round(X),Math.round(Y),1,2);g.restore()}),d)}
  eff(700,k=>{g.save();g.globalAlpha=Math.sin(k*Math.PI)*.35;g.fillStyle=col;g.fillRect(x-8,y-40,16,52);g.restore()});
}
// Ring aus Runen, der sich schließt (Bannspruch)
function fxRunes(x,y,col){
  eff(900,k=>{const a=Math.sin(k*Math.PI),r=26-k*12;g.save();g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=1;g.beginPath();g.ellipse(x,y,r,r*.45,0,0,7);g.stroke();
    for(let i=0;i<8;i++){const b=i/8*7+k*4,X=Math.round(x+Math.cos(b)*r),Y=Math.round(y+Math.sin(b)*r*.45);g.fillStyle=i%2?'#ffffff':col;g.fillRect(X-1,Y-2,3,1);g.fillRect(X,Y-2,1,4);if(i%3===0)g.fillRect(X-1,Y+1,3,1)}g.restore()});
}
// Metallischer Glanz über einer Figur (Eisenhaut)
function fxSheen(x,y){
  eff(700,k=>{g.save();g.globalAlpha=.8*Math.sin(k*Math.PI);g.fillStyle='#ffffff';const X=x-16+k*32;g.beginPath();g.moveTo(X,y-20);g.lineTo(X+4,y-20);g.lineTo(X-4,y+16);g.lineTo(X-8,y+16);g.fill();g.restore()});
}
// Glut, die vom Himmel fällt (Kesselschwur)
function fxEmbers(ms=1200){
  eff(ms,k=>{const a=Math.sin(k*Math.PI);g.save();g.fillStyle=`rgba(80,20,10,${a*.25})`;g.fillRect(0,0,W,H);for(let i=0;i<24;i++){const x=(i*37+k*60)%200,y=((i*53)%150)+k*60-30;g.globalAlpha=a*(i%3?.9:.5);g.fillStyle=i%2?'#ffb060':'#ff6a2a';g.fillRect(Math.round(x),Math.round(y),i%4?1:2,i%4?1:2)}g.restore()});
}
function fx(x,y,txt,col,big){B.fx.push({x,y,txt:tr(String(txt)),col,t:T0(),big})}
function knock(t,dist){anim(80,k=>t.kx=dist*k,EASE.o).then(()=>anim(220,k=>t.kx=dist*(1-k)))}
function hurt(t,dmg,isEnemy,o={}){
  if(!B)return;
  // Treuer Schutz: Nox fängt die Hälfte des Schadens ab
  if(!isEnemy&&dmg>1&&!o.poison&&!o.treu&&t.buf&&t.buf.treu){const w=B.pa.find(m=>m.id==='wolf'&&m.hp>0&&m!==t);
    if(w){const h=Math.floor(dmg/2);dmg-=h;hurt(w,Math.max(1,Math.round(h*.7)),0,{treu:1});if(!B)return}}
  if(!isEnemy&&dmg>0&&!o.poison)t.hitT=B.tid;
  if(dmg===0&&!o.poison){const[x,y]=isEnemy?eC(t):pC(t);fx(x,y-(isEnemy?t.s*4:12),'Daneben','#c0c0d0');return}
  let tag=null;
  if(isEnemy&&o.el){const b=bes(t.id);if(t.d.wk===o.el){dmg=Math.round(dmg*1.6);b.wk=1;tag=['Schwäche!',ELC[o.el]]}else if(t.d.rs===o.el){dmg=Math.max(1,Math.round(dmg*.5));b.rs=1;tag=['Widerstand','#b0b0c0']}}
  if(t.sts&&t.sts.schlaf&&!o.poison){delete t.sts.schlaf;if(!Object.keys(t.sts).length)delete t.sts}
  if(!isEnemy&&dmg>0)t.lb=Math.min(100,(t.lb||0)+Math.max(4,dmg/(t.st?t.st.mhp:stats(t).mhp)*120));
  if(tag){const[x,y]=isEnemy?eC(t):pC(t);setTimeout(()=>B&&fx(x,y-t.s*12-4,tag[0],tag[1]),120)}
  t.hp=Math.max(0,t.hp-dmg);t.flash=T0()+170;t.hurtT=T0()+340;t.jit=T0()+260;sfx('hit');
  if(o.crit){shake(5,280);B.flashAll=T0()+90}
  if(isEnemy){
    const[x,y]=eC(t);fx(x,y-t.s*4,dmg,o.crit?'#ffe07a':'#ffffff',o.crit);knock(t,-(o.heavy?14:8));fxStar(x+t.s*3,y-t.s*2,o.crit||o.heavy);
    if(t.hp<=0&&t.dying===undefined){t.dying=T0()+120;const hu=trueF(t.d)||!S.seal;{const b=bes(t.id);b.k=(b.k||0)+1}if(t.sts)delete t.sts;
      setTimeout(()=>{if(!B)return;if(hu){const[fx_,fy]=eF(t);fxDust(fx_-t.s*8,fy);sfx('back')}else{fxAsh(t);fxRing(x,y,'#d070ff');B.flashAll=T0()+70}},hu?300:120)}
  }else{
    const[x,y]=pC(t);fx(x,y-12,dmg,'#ffb0b0',o.crit);knock(t,o.heavy?12:7);fxStar(x-4,y,o.crit||o.heavy,'#ffc0c0');
    if(t.hp<=0){t.guard=0;delete t.sts;anim(380,k=>t.koR=k,EASE.o);fxDust(x,y+22)}
  }
  updPanel();
}
function healFx(m,v,mp){const[x,y]=pC(m);fx(x,y-12,(mp?'+'+v+' MP':'+'+v),mp?'#9fd0ff':'#9fff9f');sfx('heal');updPanel()}
function addSt(t,k,n,isEnemy){
  if(!B||t.hp<=0)return false;
  if(!isEnemy&&((k==='gift'&&accFx(t,'gift'))||((k==='schlaf'||k==='blind')&&accFx(t,'wach')))){const[x,y]=pC(t);fx(x,y-20,'Immun','#b0b0c0');return false}
  if(k==='schlaf'&&t.d&&t.d.boss){const[x,y]=eC(t);fx(x,y-t.s*10,'Immun','#b0b0c0');return false}
  t.sts=t.sts||{};t.sts[k]=k==='gift'?1:n;
  const[x,y]=isEnemy?eC(t):pC(t);fx(x,y-(isEnemy?t.s*10:20),STN[k],k==='gift'?'#9aff6a':k==='schlaf'?'#a0c0ff':k==='fessel'?'#8ad06a':'#c8b0e0');updPanel();return true;
}
function stVis(u,cx,ty){
  if(u.buf&&u.hp>0&&Math.random()<.22){const b=u.buf,col=b.atk?'#ff9a6a':b.def?'#9ad0ff':b.quell?'#9fff9f':'#b0a0c0';B.parts.push({x:cx+rnd(-8,8),y:ty+rnd(8,26),vx:0,vy:b.schwach?14:-22,g:0,t0:T0(),life:600,col,sz:1})}
  if(!u.sts||u.hp<=0)return;const tt=now/1000;
  if(u.sts.schlaf){g.font='bold 8px "Pixelify Sans",monospace';g.fillStyle='#cfe0ff';for(let i=0;i<2;i++){const k=(tt*.7+i*.5)%1;g.globalAlpha=1-k;g.fillText('z',Math.round(cx+4+k*8),Math.round(ty-k*10))}g.globalAlpha=1}
  if(u.sts.fessel)for(let i=0;i<4;i++){const y=ty+(u.s||1)*(12+i*5),b=(u.s||1)*7;g.fillStyle=i%2?'#5a8a3a':'#6a4a2a';g.fillRect(Math.round(cx-b),Math.round(y+(i%2)),Math.round(b*2),2);g.fillStyle='#a8e07a';g.fillRect(Math.round(cx-b+3+i*4),Math.round(y-1),1,2)}
  if(u.sts.gift&&Math.random()<.18)B.parts.push({x:cx+rnd(-6,6),y:ty+rnd(6,22),vx:0,vy:-18,g:0,t0:T0(),life:700,col:pick(['#7ad04a','#b0ff7a','#4a9a2a']),sz:1});
  if(u.sts.blind){g.fillStyle='#4a3a5a';for(let i=0;i<3;i++){const a=tt*4+i*2.1;g.fillRect(Math.round(cx+Math.cos(a)*7),Math.round(ty-2+Math.sin(a)*2),2,2)}}
}
async function konter(e){
  for(const m of alivePa()){
    if(e.hp<=0||!aliveEn().length)return;
    if(m.hitT!==B.tid||!accFx(m,'konter')||(m.sts&&m.sts.schlaf)||Math.random()>.4)continue;
    note(`${m.n}: Gegenangriff!`);const{d}=phys(m,e,.9);
    await meleeP(m,e,async()=>{weaponFx(m,e,false);hurt(e,d,1)});quiet();await afterHit(e);
  }
}
async function roundEnd(){
  for(const m of alivePa())if(m.buf&&m.buf.quell&&m.hp<m.st.mhp){const v=Math.min(m.st.mhp-m.hp,Math.max(1,Math.round(m.st.mhp*.1)));const[x,y]=pC(m);fxHeal(x,y);m.hp+=v;healFx(m,v)}
  for(const u of [...B.pa,...B.en])if(u.buf){for(const k in u.buf)if(--u.buf[k]<=0)delete u.buf[k];if(!Object.keys(u.buf).length)delete u.buf}
  for(const m of alivePa())if(accFx(m,'regen')&&m.hp<m.st.mhp){const v=Math.min(m.st.mhp-m.hp,Math.max(1,Math.round(m.st.mhp*.06)));m.hp+=v;healFx(m,v)}
  for(const u of [...alivePa(),...aliveEn()]){const st=u.sts;if(!st)continue;const isE=!!u.d;
    if(st.gift){const mh=isE?u.mhp:u.st.mhp,d=Math.max(1,Math.round(mh*.07));const[x,y]=isE?eC(u):pC(u);burst(x,y,8,['#7ad04a','#b0ff7a'],{vmax:40,g:-30});hurt(u,d,isE,{poison:1});await bmsg(`${isE?eName(u):u.n} leidet unter Gift.`,650)}
    if(u.sts&&u.sts.schlaf&&!isE){u.sts.schlaf--;if(!u.sts.schlaf){delete u.sts.schlaf;await bmsg(`${u.n} wacht auf.`,600)}}
    if(u.sts&&u.sts.blind){u.sts.blind--;if(!u.sts.blind)delete u.sts.blind}
    if(u.sts&&!Object.keys(u.sts).length)delete u.sts;
  }
  updPanel();quiet();
  for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}
  if(!aliveEn().length)return'win';if(!alivePa().length)return'lose';return null;
}
async function lbCut(u){
  const d=el('lbcut',`<canvas class="por" width="64" height="60"></canvas><div><small>${esc(u.n)}</small><b>${esc(LB[u.id].n)}</b></div>`);
  drawPortrait(d.querySelector('canvas'),{o:lookOf(u)},0,'wuetend');sfx('lvl');buzzL();
  await sleep(1150);d.classList.add('out');await sleep(260);d.remove();
}
// Ultimates der Nahkämpfer: jeder mit eigenem Auftritt und eigener Wirkung
const lbd=(u,t,m)=>Math.max(1,Math.round((u.st.atk*m*rnd(.92,1.08)-t.st.def*.5)*bufM(u,t)));
const setBuf=(t,k,n)=>{t.buf=t.buf||{};t.buf[k]=n};
async function lbHin(u,x,y,ms){const i=B.pa.indexOf(u),[px,py]=pPos(i),x0=u.ox||0,y0=u.oy||0,dx=x-(px+12),dy=Math.max(-60,Math.min(60,y-(py+32)));await anim(ms,k=>{u.ox=x0+(dx-x0)*k;u.oy=y0+(dy-y0)*k},EASE.io)}
async function lbHeim(u,ms=360){const x0=u.ox||0,y0=u.oy||0,r0=u.rot||0;u.pose=null;u.run=1;u.back=1;await anim(ms,k=>{u.ox=x0*(1-k);u.oy=y0*(1-k);u.rot=r0*(1-k)});u.ox=0;u.oy=0;u.rot=0;u.run=0;u.back=0}
// Laufender Schattenwolf als Silhouette, läuft nach links
function schattenWolf(x,y,t){const X=Math.round(x),Y=Math.round(y),a=Math.sin(t)*3|0;g.fillStyle='#120e1e';g.fillRect(X,Y-10,18,6);g.fillRect(X-5,Y-14,8,6);g.fillRect(X-8,Y-11,4,3);g.fillRect(X-3,Y-17,2,4);g.fillRect(X+1,Y-16,2,3);g.fillRect(X+17,Y-13,7,3);
  for(const[o,q]of[[1,a],[4,-a],[12,-a],[15,a]])g.fillRect(X+o+q,Y-5,2,5);g.fillStyle='#7a70a8';g.fillRect(X,Y-11,17,1);g.fillStyle='#ffd84a';g.fillRect(X-4,Y-12,2,1)}
const LBK={
  // Bergbrecher: Sprung, der Boden bricht auf. Trifft alle, bricht ihre Deckung, kann betäuben.
  async brann(u){
    const ens=aliveEn(),cx=ens.reduce((a,e)=>a+eF(e)[0],0)/ens.length,cy=ens.reduce((a,e)=>a+eF(e)[1],0)/ens.length,[px,py]=pPos(B.pa.indexOf(u)),dx=cx+14-(px+12),dy=Math.max(-50,Math.min(50,cy-(py+32)));
    u.run=1;u.pose='wind';
    await anim(420,k=>{u.ox=dx*k;u.oy=dy*k-95*Math.sin(k*Math.PI*.5);u.rot=-.45*k},EASE.o);
    u.pose='strike';await anim(120,k=>{u.oy=dy-95*(1-k);u.rot=-.45+.9*k},EASE.i);
    fxImpact(cx,cy-4,'#ffd080',true);fxRing(cx,cy-6,'#ffb060');for(const t of ens){const[x,y]=eF(t);fxThorns(x,y,'#7a5a3c')}
    burst(cx,cy,44,['#8a6a4a','#5a442e','#c0a080','#ffd080'],{vmin:60,vmax:210,g:320,w:24});shake(13,700);zoom(cx,cy-10,.2,600);B.flashAll=T0()+160;
    for(const t of ens){hurt(t,lbd(u,t,2.4),1,{heavy:1,crit:1});if(t.hp>0){setBuf(t,'mark',3);const[x,y]=eC(t);fx(x,y-t.s*10-8,'Deckung bricht','#ffd080');if(Math.random()<.45)addSt(t,'schlaf',1,1)}}
    await sleep(500);await lbHeim(u,400)},
  // Klingensturm: sieben Hiebe, die zwischen den Gegnern hin und her springen. Vergiftet.
  async sigrun(u){
    u.run=1;u.pose='strike';
    for(let n=0;n<7;n++){const ens=aliveEn();if(!ens.length)break;const t=ens[n%ens.length],[x,y]=eC(t),[fx_,fy]=eF(t),li=n%2;
      await lbHin(u,fx_+(li?-1:1)*(t.s*9+8),fy,85);
      fxSlash(x+rnd(-5,5),y+rnd(-6,6),n%3?'#cfe8ff':'#ffffff',n===6);fxArc(x,y,'#9ad0ff',n===6,li?-1:1);burst(x,y,7,['#cfe8ff','#ffffff'],{vmax:120});
      hurt(t,lbd(u,t,n===6?1.2:.65),1,{heavy:n===6,crit:n===6});if(t.hp>0&&Math.random()<.35)addSt(t,'gift',1,1);
      if(n===6){shake(8,400);zoom(x,y,.16,450);B.flashAll=T0()+100}await sleep(70)}
    await sleep(260);await lbHeim(u)},
  // Königsschwur: Das Banner stärkt und heilt die Gruppe, dann ein Lanzenstoß aus Licht auf den stärksten Gegner.
  async cassian(u){
    await castP(u,'#e0a92c');const[bx,by]=pC(u);
    B.eff.push({t0:T0(),ms:1500,draw(k){const h=Math.min(1,k*3)*52,a=k>.85?(1-k)/.15:1,X=Math.round(bx-22),Y=Math.round(by+18);g.save();g.globalAlpha=a;g.fillStyle='#5a4024';g.fillRect(X,Y-h,2,h);g.fillStyle='#e0a92c';g.fillRect(X-1,Y-h-3,4,3);
      for(let i=0;i<24;i++){const w=Math.round(Math.sin(now/110+i*.35)*2),hh=Math.min(h,22);g.fillStyle=i%8<1?'#e0a92c':'#c8342c';g.fillRect(X-2-i,Y-h+w,1,hh)}g.fillStyle='#ffe07a';if(h>20)g.fillRect(X-16,Y-h+7,6,6);g.restore()}});
    fxRays('#ffd890');shake(3,260);await sleep(420);
    for(const t of alivePa()){const s=stats(t),v=Math.min(Math.round(s.mhp*.25),s.mhp-t.hp),[x,y]=pC(t);fxRing(x,y,'#e0a92c');setBuf(t,'atk',4);setBuf(t,'def',4);fx(x,y-20,'Angriff ↑ Abwehr ↑','#e0a92c');if(v>0){t.hp+=v;healFx(t,v)}await sleep(80)}
    await sleep(350);await uncastP(u);
    const t=aliveEn().sort((a,b)=>b.hp-a.hp)[0];if(!t)return;const[x,y]=eC(t),[fx_,fy]=eF(t);
    u.run=1;u.pose='strike';await lbHin(u,fx_+t.s*13+4,fy,240);
    fxPillar(x,fy-8,'#ffe07a',22);fxStar(x,y,1,'#fff4c0');fxImpact(x,y,'#ffe07a',true);shake(9,500);zoom(x,y,.18,520);B.flashAll=T0()+140;
    hurt(t,lbd(u,t,2.6),1,{heavy:1,crit:1,el:'licht'});await sleep(420);await lbHeim(u)},
  // Mondgeheul: Der Mond geht auf, ein Rudel aus Schatten jagt durch die Reihen. Schwächt alle und setzt eine Fährte.
  async wolf(u){
    await castP(u,'#c0b8e8');const ens=aliveEn();
    B.eff.push({t0:T0(),ms:2300,draw(k){const a=Math.sin(k*Math.PI);g.save();g.fillStyle=`rgba(12,10,40,${a*.5})`;g.fillRect(0,0,W,H);g.globalAlpha=a;const y=58-Math.min(1,k*3)*30;g.fillStyle='rgba(220,225,255,.25)';g.beginPath();g.arc(160,y,23,0,7);g.fill();g.fillStyle='#e8ecff';g.beginPath();g.arc(160,y,16,0,7);g.fill();g.fillStyle='#c4cae8';g.fillRect(153,y-6,4,3);g.fillRect(163,y+2,5,4);g.fillRect(156,y+7,3,2);g.restore()}});
    const[hx,hy]=pC(u);u.rot=-.25;fxWave(hx-6,hy-6,'#c0b8e8');shake(3,500);await sleep(750);u.rot=0;
    B.eff.push({t0:T0(),ms:900,draw(k){for(let i=0;i<6;i++){const x=W+20+i*26-k*(W+230),y=92+(i*29)%72;schattenWolf(x,y-Math.abs(Math.sin(k*14+i))*4,k*40+i)}}});
    await sleep(430);shake(7,520);
    for(const t of ens){const[x,y]=eC(t);fxClaw(x,y,'#d0d0ff');fxSlash(x+3,y+2,'#8a84a8',true);burst(x,y,14,['#2c2838','#8a84a8','#ffffff'],{vmax:120,g:150});hurt(t,lbd(u,t,1.9),1,{heavy:1});
      if(t.hp>0){setBuf(t,'schwach',3);setBuf(t,'mark',3);fx(x,y-t.s*10-8,'Angriff ↓ Fährte','#d0c0ff')}await sleep(90)}
    await sleep(450);await uncastP(u)},
  // Goldener Schnitt: Alles wird dunkel, dann ein einziger Schnitt gegen den stärksten Gegner. Dazu Gold.
  async serana(u){
    const t=aliveEn().sort((a,b)=>b.hp-a.hp)[0];if(!t)return;const[x,y]=eC(t),[fx_,fy]=eF(t);
    B.eff.push({t0:T0(),ms:1150,draw(k){const a=k<.15?k/.15:k>.85?(1-k)/.15:1;g.fillStyle=`rgba(4,2,8,${a*.82})`;g.fillRect(-20,-20,W+40,H+40);
      if(k>.45&&k<.95){const q=Math.min(1,(k-.45)*7);g.save();g.lineCap='round';g.strokeStyle='#ffd84a';g.lineWidth=4*(1-(k-.45));g.beginPath();g.moveTo(x+70,y-44);g.lineTo(x+70-140*q,y-44+88*q);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=1.5;g.stroke();g.restore()}}});
    u.run=1;await lbHin(u,fx_-t.s*13-12,fy,420);u.run=0;u.pose='strike';await sleep(620);
    B.flashAll=T0()+140;shake(9,420);zoom(x,y,.2,520);burst(x,y,40,['#ffd84a','#fff4c0','#e8a020'],{vmin:40,vmax:180,g:240,sz:2});
    hurt(t,lbd(u,t,5),1,{heavy:1,crit:1});
    const gd=aliveEn().concat(t.hp>0?[]:[t]).length*15*S.chap;S.gold+=gd;await sleep(300);await lbHeim(u);await bmsg(`+${gd} Gold`,600)},
  // Für die Vergessenen: Lichter steigen aus dem Boden, tragen die Gruppe und treffen jeden Gegner.
  async tarek(u){
    await castP(u,'#c8dcff');const L=Array.from({length:106},()=>[rnd(0,W),rnd(70,175),rnd(0,.45),rnd(30,80),Math.random()<.2]);
    B.eff.push({t0:T0(),ms:2100,draw(k){g.save();g.fillStyle=`rgba(10,14,34,${Math.sin(k*Math.PI)*.45})`;g.fillRect(0,0,W,H);for(const[x,y,d,v,b]of L){const q=(k-d)/.55;if(q<0||q>1)continue;g.globalAlpha=Math.sin(q*Math.PI);g.fillStyle=b?'#ffe9a0':'#dce8ff';g.fillRect(Math.round(x+Math.sin(q*6+x)*3),Math.round(y-q*v),b?2:1,b?3:2)}g.restore()}});
    await sleep(800);
    for(const m of B.pa){const s=stats(m),[x,y]=pC(m);if(m.hp<=0){m.hp=Math.ceil(s.mhp*.3);m.koMsg=0;anim(400,q=>m.koR=1-q);healFx(m,m.hp)}else{const v=Math.min(Math.round(s.mhp*.35),s.mhp-m.hp);delete m.sts;if(v>0){m.hp+=v;healFx(m,v)}}fxFeathers(x,y,'#dce8ff');await sleep(70)}
    await sleep(300);const ens=aliveEn();for(const t of ens){const[x]=eC(t);fxPillar(x,eF(t)[1]-8,'#dce8ff',14)}
    shake(8,520);B.flashAll=T0()+180;for(const t of ens)hurt(t,lbd(u,t,1.8),1,{heavy:1,crit:1});
    await sleep(500);await uncastP(u)}
};
async function doLB(u){
  u.lb=0;updPanel();B.dimT=1;note(`${u.n}: ${LB[u.id].n}!`);await lbCut(u);
  if(u.id==='kael'){
    await castP(u,'#ffe07a');fxRays('#ffe9a0');
    B.eff.push({t0:T0(),ms:1700,draw(k){const yy=-40+Math.min(1,k*1.5)*104,r=26+3*Math.sin(k*30);g.save();g.globalAlpha=.22*(1-k*.5);g.fillStyle='#fff0a0';g.beginPath();g.arc(92,yy,r+18,0,7);g.fill();g.globalAlpha=.95*(1-Math.max(0,k-.75)*4);g.fillStyle='#ffc040';g.beginPath();g.arc(92,yy,r,0,7);g.fill();g.fillStyle='#fff8d0';g.beginPath();g.arc(92,yy,r*.55,0,7);g.fill();g.restore()}});
    await sleep(1000);
    for(const t of aliveEn()){const[x]=eC(t);fxPillar(x,eF(t)[1]-8,'#fff0a0',26);burst(x,eF(t)[1]-24,30,['#ffffff','#ffe07a','#ffb040'],{vmax:170});await sleep(90)}
    shake(10,650);zoom(80,90,.18,700);B.flashAll=T0()+280;
    for(const t of aliveEn())hurt(t,Math.round((u.st.atk*1.6+u.st.mag*1.6)*rnd(.95,1.05)),1,{heavy:1,el:'licht',crit:1});
    await uncastP(u);await sleep(600);
  }
  if(u.id==='lyra'||u.id==='ivette'){
    await castP(u,u.id==='ivette'?'#c0d8ff':'#ffc0a0');
    B.eff.push({t0:T0(),ms:1700,draw(k){const a=Math.sin(k*Math.PI)*.5;const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,`rgba(255,140,110,${a})`);gr.addColorStop(1,`rgba(255,230,160,${a*.6})`);g.fillStyle=gr;g.fillRect(0,0,W,H)}});
    await sleep(700);
    for(const t of B.pa){const s2=stats(t);const[x,y]=pC(t);if(t.hp<=0){t.hp=Math.ceil(s2.mhp/2);anim(400,q=>t.koR=1-q);t.koMsg=0}else t.hp=s2.mhp;t.mp=Math.min(s2.mmp,t.mp+Math.round(s2.mmp*.3));delete t.sts;burst(x,y+10,26,['#ffb090','#ffe07a','#ffffff'],{w:10,vy:-60,g:-20,stag:15});healFx(t,s2.mhp)}
    await sleep(800);await uncastP(u);
  }
  if(u.id==='morla'){
    await castP(u,'#b070ff');
    B.eff.push({t0:T0(),ms:1900,draw(k){const a=Math.sin(k*Math.PI);g.fillStyle=`rgba(30,10,40,${a*.55})`;g.fillRect(0,0,W,H);for(let i=0;i<14;i++){const x=(i*53+k*300)%W,y=40+Math.sin(i+k*9)*30;g.fillStyle=`rgba(180,110,255,${a*.7})`;g.fillRect(x,y,3,3)}}});
    await sleep(800);
    for(const t of aliveEn()){const[x]=eC(t);fxPillar(x,eF(t)[1]-8,'#b070ff',22);burst(x,eF(t)[1]-24,30,['#b070ff','#ff8a40','#ffffff'],{vmax:170});await sleep(90)}
    shake(10,650);zoom(80,90,.16,650);B.flashAll=T0()+240;
    for(const t of aliveEn()){hurt(t,Math.round(u.st.mag*3.2*rnd(.95,1.05)),1,{heavy:1,el:'feuer',crit:1});if(t.hp>0)addSt(t,'gift',1,1)}
    await uncastP(u);await sleep(600);
  }
  if(LBK[u.id])await LBK[u.id](u);
  B.dimT=0;quiet();
  for(const t of B.en)if(t.hp<=0&&!t.dMsg){t.dMsg=1}
}
function note(t){if(B){B.msgEl.textContent=tr(t);B.msgEl.style.visibility='visible'}}
function quiet(){if(B)B.msgEl.style.visibility='hidden'}
const crit=()=>Math.random()<.08;
function bufM(u,t,mag){let f=1;const a=u.buf,b=t.buf;if(a){if(a.atk&&!mag)f*=1.35;if(a.schwach)f*=.65}if(b&&b.def)f*=mag?.75:.6;if(b&&b.mark)f*=1.3;return f}
function phys(u,t,mult){if(u.sts&&u.sts.blind&&Math.random()<.5)return{d:0,c:false};let d=u.st.atk*mult*rnd(.9,1.1)-t.st.def*.5;if(t.guard)d*=.5;d*=bufM(u,t);let c=crit();if(c)d*=1.5;return{d:Math.max(1,Math.round(d)),c}}
function magi(u,t,mult){let d=u.st.mag*mult*rnd(.9,1.1)-t.st.def*.25;if(t.guard)d*=.6;d*=bufM(u,t,1);return Math.max(1,Math.round(d))}
const aliveEn=()=>B.en.filter(e=>e.hp>0),alivePa=()=>B.pa.filter(m=>m.hp>0);
async function pickEnemy(){
  const al=aliveEn();
  const tip=e=>{const b=bes(e.id),t=[e.d.wk&&b.wk?'Schwäche: '+ELN[e.d.wk]:'',e.d.rs&&b.rs?'Widerstand: '+ELN[e.d.rs]:'',e.an?`${e.hp}/${e.mhp} LP`:''].filter(Boolean).join(' · ');if(t)note(eName(e)+' – '+t);else quiet()};
  tip(al[0]);
  const r=await menu(al.map(e=>({l:eName(e)+(e.suf||'')})),{cls:'tgt',move:i=>{B.hl=al[i];tip(al[i])}});quiet();
  B.hl=null;return r<0?null:al[r];
}
async function pickAlly(dead){
  const r=await menu(B.pa.map(m=>{const s=stats(m);return{l:m.n,r:`${m.hp}/${s.mhp}`,dis:dead?m.hp>0:m.hp<=0}}),{cls:'tgt',move:i=>{B.hlp=i}});
  B.hlp=-1;return r<0?null:B.pa[r];
}
// Auto-Kampf: Heiler heilen bei Not, sonst Spezialangriff oder Angriff auf den schwächsten Gegner
function autoOn(){if(!B)return;B.auto=1;B.autoT=performance.now()+450;if(!B.autoEl)B.autoEl=el('autob','⟳ AUTO · Tippen zum Stoppen')}
function autoOff(){if(!B||!B.auto)return;B.auto=0;if(B.autoEl){B.autoEl.remove();B.autoEl=null}toast('Auto-Kampf aus')}
addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.spdb'))return;if(B&&B.auto&&performance.now()>B.autoT)autoOff()},true);
addEventListener('keydown',e=>{if(e.code==='KeyQ')return;if(B&&B.auto&&performance.now()>B.autoT)autoOff()},true);
// Kampftempo direkt im Kampf umschalten: Knopf oben rechts oder Taste Q (1× → 2× → 3× → 1×)
const SPDL=['▶ 1×','▶▶ 2×','▶▶▶ 3×'];
function spdShow(){if(B&&B.spdEl){B.spdEl.textContent=SPDL[OPT.fast]||SPDL[0];B.spdEl.classList.toggle('on',!!OPT.fast)}}
function spdCycle(){OPT.fast=((OPT.fast||0)+1)%3;saveOpt();spdShow();sfx('ok')}
function spdBtn(){const d=el('spdb','');d.setAttribute('role','button');d.setAttribute('aria-label','Kampftempo (Q)');d.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();spdCycle()});B.spdEl=d;spdShow()}
addEventListener('keydown',e=>{if(e.code!=='KeyQ'||!B||!B.spdEl||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();spdCycle()});
function autoCmd(m){
  const ks=skillsOf(m);
  const dead=B.pa.find(x=>x.hp<=0);
  if(dead&&ks.includes('auferst')&&m.mp>=SK.auferst.mp)return{type:'sk',k:'auferst',t:dead};
  const low=alivePa().filter(x=>x.hp<x.st.mhp*.4).sort((a,b)=>a.hp/a.st.mhp-b.hp/b.st.mhp)[0];
  if(low){
    if(ks.includes('segen')&&SK.segen&&m.mp>=SK.segen.mp&&alivePa().filter(x=>x.hp<x.st.mhp*.55).length>1)return{type:'sk',k:'segen'};
    if(ks.includes('heil')&&m.mp>=SK.heil.mp)return{type:'sk',k:'heil',t:low};
    if(low===m&&S.items.trank>0&&!ks.includes('heil'))return{type:'it',k:'trank',t:m};
  }
  if((m.lb||0)>=100&&LB[m.id])return{type:'lb'};
  const t=aliveEn().sort((a,b)=>a.hp-b.hp)[0];
  if(m.id==='morla'&&m.mp>=SK.feuerball.mp+4)return{type:'sk',k:aliveEn().length>2&&ks.includes('hexenkessel')&&m.mp>=SK.hexenkessel.mp?'hexenkessel':'feuerball',t};
  return{type:'atk',t};
}
async function chooseCmd(m){
  B.msgEl.style.visibility='hidden';
  while(true){
    const lbOk=(m.lb||0)>=100&&LB[m.id];
    const its=[];if(lbOk)its.push({l:'✦ '+LB[m.id].n,k:'lb'});its.push({l:m.wolfG?'Krallen':'Angriff',k:0});if(m.wolfG)its.push({l:'Wolfskünste',k:'wolf'});its.push({l:'Technik',k:1},{l:'Gegenstand',k:2},{l:'Abwehr',k:3});const rs=swapRes(m);if(rs.length)its.push({l:'Tauschen',k:'swap'});its.push({l:'Flucht',k:4,dis:!!(B.boss||B.noFlee)},{l:'⟳ Auto',k:'auto'});
    const r0=await menu(its,{cls:'cmd',title:m.n});
    if(r0<0)return'back';
    const r=its[r0].k;
    if(r==='lb')return{type:'lb'};
    if(r==='auto'){autoOn();return autoCmd(m)}
    if(r==='swap'){const rs=swapRes(m);const s=await menu(rs.map(x=>{const st=stats(x);return{l:x.n,r:`${x.hp}/${st.mhp}`}}),{cls:'sub',title:'Wer kommt herein?'});if(s<0)continue;return{type:'swap',r:rs[s]}}
    if(r===0){const t=await pickEnemy();if(!t)continue;return{type:'atk',t}}
    if(r===1||r==='wolf'){
      const wk=r==='wolf',ks=wk?wolfsKuenste(m):skillsOf(m);
      const s=await menu(ks.map(k=>({l:SK[k].n,r:SK[k].mp+' MP',dis:m.mp<SK[k].mp})),{cls:'sub',title:wk?'Wolfskünste':'Technik',move:i=>{const sk=SK[ks[i]];B.msgEl.textContent=gT(sk.n)+': '+gT(tgtTxt(sk.t))+(sk.d?' · '+gT(sk.d):'');B.msgEl.style.visibility='visible'}});
      B.msgEl.style.visibility='hidden';
      if(s<0)continue;const k=ks[s],tt=SK[k].t;
      if(tt==='en'){const t=await pickEnemy();if(!t)continue;return{type:'sk',k,t}}
      if(tt==='ally'){const t=await pickAlly(false);if(!t)continue;return{type:'sk',k,t}}
      if(tt==='self')return{type:'sk',k,t:m};
      if(tt==='dead'){if(!B.pa.some(x=>x.hp<=0)){await bmsg('Niemand ist gefallen.',700);continue}const t=await pickAlly(true);if(!t)continue;return{type:'sk',k,t}}
      return{type:'sk',k};
    }
    if(r===2){
      const ks=Object.keys(IT).filter(k=>S.items[k]>0);
      if(!ks.length){await bmsg('Keine Gegenstände.',700);continue}
      const s=await menu(ks.map(k=>({l:IT[k].n,r:'×'+S.items[k]})),{cls:'sub',title:'Gegenstand'});
      if(s<0)continue;const k=ks[s];
      const t=IT[k].en?await pickEnemy():await pickAlly(k==='feder');if(!t)continue;
      return{type:'it',k,t};
    }
    if(r===3)return{type:'def'};
    if(r===4)return{type:'flee'};
  }
}
// Austauschen: ein Kämpfer geht nach hinten, jemand aus der Reserve kommt herein. Kostet den Zug.
// Kael führt die Gruppe und bleibt immer im Kampf.
function swapRes(m){if(!B||m.id==='kael'||B.noSwap)return[];return S.party.slice(FIGHTERS).filter(r=>r.hp>0&&!B.pa.includes(r)&&!(B.cmds||[]).some(x=>x.c&&x.c.r===r))}
async function doSwap(u,r){
  const i=B.pa.indexOf(u);if(i<0||!r||r.hp<=0||B.pa.includes(r))return;
  note(`${u.n} tritt zurück. ${r.n} kommt herein.`);sfx('blip');
  u.run=1;u.back=1;await anim(300,k=>u.ox=140*k,EASE.i);
  for(const k of ['ox','oy','run','back','guard','pose','rot','cast'])delete u[k];
  r.st=stats(r);r.guard=0;r.ox=140;r.run=1;B.pa[i]=r;
  const a=S.party.indexOf(u),b=S.party.indexOf(r);if(a>=0&&b>=0){S.party[a]=r;S.party[b]=u}
  updPanel();await anim(320,k=>r.ox=140*(1-k),EASE.o);r.ox=0;r.run=0;
  const[x,y]=pC(r);fxRing(x,y,'#9ad0ff');await sleep(250);quiet();
}
function retarget(t){return t&&t.hp>0?t:pick(aliveEn())}
async function meleeP(u,t,hit,o={}){
  const i=B.pa.indexOf(u),[px,py]=pPos(i),[ex,ey]=eF(t);
  const dx=ex+t.s*13+6-(px+12),dy=Math.max(-50,Math.min(50,ey-(py+32)));
  u.run=1;sfx('blip');
  await anim(280,k=>{u.ox=dx*k;u.oy=dy*k-Math.sin(k*Math.PI)*6},EASE.i);
  u.run=0;fxDust(px+12+dx+6,py+32+dy);
  if(o.jump){
    u.pose='wind';
    await anim(260,k=>{u.oy=dy-38*Math.sin(k*Math.PI/2);u.ox=dx+6*k;u.rot=.2*k},EASE.o);
    u.pose='strike';
    await anim(90,k=>{u.oy=dy-38*(1-k);u.ox=dx+6-10*k;u.rot=.2-.45*k},EASE.i);
  }else{
    u.pose='wind';
    await anim(160,k=>{u.ox=dx+6*k;u.rot=.12*k},EASE.o);
    await sleep(50);
    u.pose='strike';
    await anim(70,k=>{u.ox=dx+6-14*k;u.rot=.12-.3*k},EASE.i);
  }
  await hit();
  await sleep(90);                       // Trefferstopp
  await sleep(o.hold||150);
  u.pose=null;u.back=1;u.run=1;
  const r0=u.rot||0,ox0=u.ox,oy0=u.oy;
  await anim(330,k=>{u.ox=ox0*(1-k);u.oy=oy0*(1-k)-Math.sin(k*Math.PI)*8;u.rot=r0*(1-k)});
  u.back=0;u.run=0;u.ox=0;u.oy=0;u.rot=0;
}
async function castP(u,col){
  const[fx_,fy]=pF(u);u.cast=1;B.dimT=1;
  await anim(160,k=>{u.ox=-8*k});
  fxCircle(fx_-8,fy,col,760);
  const[hx,hy]=pC(u);
  eff(700,k=>{const r=3+Math.sin(k*Math.PI)*5+Math.sin(now/50);g.save();g.globalAlpha=Math.sin(k*Math.PI)*.9;g.fillStyle=col;g.beginPath();g.arc(hx-9,hy-5,r+3,0,7);g.globalAlpha*=.4;g.fill();g.globalAlpha=Math.sin(k*Math.PI);g.fillStyle='#ffffff';g.beginPath();g.arc(hx-9,hy-5,r*.5,0,7);g.fill();g.restore()});
  burst(hx-9,hy-5,12,[col,'#ffffff'],{w:2,vmin:10,vmax:30,g:-40,stag:30,lmin:400,lmax:700});
  await anim(300,k=>{u.oy=-4*Math.sin(k*Math.PI)});
  await sleep(140);
}
async function uncastP(u){const o0=u.ox||0,r0=u.rot||0;u.cast=0;B.dimT=0;await anim(200,k=>{u.ox=o0*(1-k);u.rot=r0*(1-k)});u.ox=0;u.rot=0;u.oy=0}
const HEAVY=['hammer','axt','beil','doppel','kolben','morgen','helle'];
function weaponFx(u,t,cr){
  const v=lookOf(u).w||{},w=v.t,fc=v.fx,[x,y]=eC(t);
  if(w==='sonne'){fxArc(x,y,'#ffd050',true);fxSlash(x,y,'#ffd050',true);burst(x,y,14,['#fff4c0','#ffd050'],{vy:-40,g:-20})}
  else if(['hammer','kolben','morgen'].includes(w)){fxArc(x,y-6,fc||'#c0c4d0',true);fxImpact(x,y+t.s*10,fc||'#c0c4d0',true);shake(v.big?8:5,280);if(w==='morgen')burst(x,y,10,['#ffffff','#ffd080'],{vmin:80,vmax:160})}
  else if(['axt','beil','doppel','helle'].includes(w)){fxArc(x,y,fc||'#ffb070',true);fxSlash(x,y,fc||'#ffb070',true);shake(w==='beil'?1:3,160);if(w==='doppel')setTimeout(()=>B&&fxArc(x,y+4,fc||'#ffb070',true,-1),90)}
  else if(w==='kralle'){for(const o of[-4,0,4])fxSlash(x+o,y+o/2,fc||v.c||'#e8e8ff',cr)}
  else if(w==='stab'){fxImpact(x,y,fc||v.o||'#9fe0ff');if(fc)burst(x,y,10,[fc,'#ffffff'],{vy:-30,g:-20,vmax:60})}
  else{fxArc(x,y,fc||'#bfe8ff',cr);fxSlash(x,y,fc||'#bfe8ff',cr);if(v.rune)burst(x,y,8,[v.rune,'#ffffff'],{vy:-40,g:-20,vmax:50})}
  if(v.glow){fxRing(x,y,v.glow);burst(x,y,cr?22:14,[v.glow,'#ffffff',v.c||v.glow],{vmin:40,vmax:120,g:-10})}
  if(cr)zoom(x,y,.14,380);
}
async function doCmd(u,c){
  B.stepI=B.pa.indexOf(u);
  if(c.type==='lb'){await doLB(u)}
  else if(c.type==='def'){u.guard=1;await bmsg(`${u.n} geht in Abwehrhaltung.`,700)}
  else if(c.type==='swap')await doSwap(u,c.r);
  else if(c.type==='atk'){
    const t=retarget(c.t);if(!t)return;
    note(`${u.n} greift ${eName(t)} an.`);
    const{d,c:cr}=phys(u,t,1);const heavy=HEAVY.includes((lookOf(u).w||{}).t);
    await meleeP(u,t,async()=>{weaponFx(u,t,cr);hurt(t,d,1,{crit:cr,heavy})});
    if(cr)await bmsg('Volltreffer!',500);
    quiet();await afterHit(t);
  }
  else if(c.type==='it'){
    const k=c.k;let t=c.t;if(!(S.items[k]>0))return;
    if(IT[k].en){t=retarget(t);if(!t)return;S.items[k]--;note(`${u.n} wirft ${IT[k].n}.`);
      u.pose='wind';await anim(140,k2=>u.rot=.1*k2);u.pose='strike';const el=IT[k].el;
      await fxOrb(pC(u),eC(t),ELC[el],380,4);await anim(140,k2=>u.rot=.1*(1-k2));u.pose=null;
      const[x,y]=eC(t);burst(x,y,26,el==='feuer'?['#ff8a40','#ffd060','#ff4020']:['#8ad8ff','#ffffff','#4a9ad8'],{vmax:140});fxImpact(x,y,ELC[el],true);
      hurt(t,40+S.chap*12,1,{el});await sleep(400);quiet();await afterHit(t);B.stepI=-1;return}
    if(k!=='feder'&&t.hp<=0){await bmsg(`${t.n} kann nicht mehr reagieren.`,700);return}
    S.items[k]--;const s=stats(t);
    note(`${u.n} benutzt ${IT[k].n}.`);
    u.pose='wind';await anim(140,k2=>u.rot=.1*k2);u.pose='strike';
    const col={trank:'#ff6a8a',aether:'#6ab0ff',feder:'#ffb040'}[k];
    await fxOrb(pC(u),pC(t),col,380,3);
    await anim(140,k2=>u.rot=.1*(1-k2));u.pose=null;
    const[x,y]=pC(t);
    if(k==='feder'&&t.hp>0){await bmsg('Die Feder verpufft.',600);return}
    if(k==='tee'){if(t.sts){delete t.sts;fxHeal(x,y,'#c0ffb0');updPanel();await bmsg(`${t.n} fühlt sich wieder klar.`,700)}else await bmsg('Keine Wirkung.',600)}
    if(k==='trank'){const v=Math.min(60,s.mhp-t.hp);t.hp+=v;fxHeal(x,y);healFx(t,v)}
    if(k==='aether'){const v=Math.min(25,s.mmp-t.mp);t.mp+=v;fxHeal(x,y,'#9fd0ff');healFx(t,v,1)}
    if(k==='feder'){t.hp=Math.ceil(s.mhp/2);burst(x,y+10,24,['#ffb040','#ffe07a','#ff6a2a'],{w:10,vy:-60,g:-20,stag:15});anim(400,q=>t.koR=1-q);healFx(t,t.hp)}
    await sleep(500);quiet();
  }
  else if(c.type==='sk'){
    const k=c.k,sk=SK[k];if(u.mp<sk.mp){await bmsg(`${u.n} hat zu wenig MP.`,700);return}
    u.mp-=sk.mp;updPanel();B.dimT=1;
    note(`${u.n}: ${sk.n}!`);
    if(k==='analyse'){const t=retarget(c.t);if(t){await castP(u,'#9af0ff');const[x,y]=eC(t);fxRing(x,y,'#9af0ff');burst(x,y,14,['#9af0ff','#ffffff'],{vmax:50,g:-20});
      t.an=1;const b=bes(t.id);b.an=1;if(t.d.wk)b.wk=1;if(t.d.rs)b.rs=1;sfx('heal');await sleep(300);await uncastP(u);quiet();
      await bmsg(`${eName(t)}: ${t.hp}/${t.mhp} LP`,1100);
      await bmsg(`Schwäche: ${t.d.wk?ELN[t.d.wk]:'keine'} · Widerstand: ${t.d.rs?ELN[t.d.rs]:'keine'}`,1700)}}
    if(k==='licht'){const t=retarget(c.t);if(t){const{d}=phys(u,t,1.7);await meleeP(u,t,async()=>{const[x,y]=eC(t);fxSlash(x,y,'#ffd050',true);fxPillar(x,eF(t)[1]-8,'#ffe07a',14);fxArc(x,y,'#ffd050',true);zoom(x,y,.16,460);B.flashAll=T0()+120;hurt(t,d,1,{heavy:1,el:'licht'})},{hold:300});quiet();await afterHit(t)}}
    if(k==='sturm'){const t=retarget(c.t);if(t){const{d,c:cr}=phys(u,t,1.9);
      await meleeP(u,t,async()=>{const[x,y]=eC(t);fxSlash(x,y,'#cfe8ff',true);setTimeout(()=>B&&fxSlash(x,y-6,'#ffffff',true),90);fxArc(x,y,'#cfe8ff',true);zoom(x,y,.14,400);shake(5,260);hurt(t,d,1,{heavy:1,crit:cr})},{jump:1});
      quiet();await afterHit(t)}}
    if(k==='giftklinge'){const t=retarget(c.t);if(t){const{d}=phys(u,t,1.25);
      await meleeP(u,t,async()=>{const[x,y]=eC(t);fxSlash(x,y,'#9aff6a',true);burst(x,y,18,['#7ad04a','#b0ff7a','#3a6a1a'],{vmax:90});hurt(t,d,1);if(t.hp>0&&Math.random()<.8)addSt(t,'gift',1,1)});
      quiet();await afterHit(t)}}
    if(k==='lanze'||k==='sonnenlanze'){const t=retarget(c.t);if(t){const sl=k==='sonnenlanze';let d=Math.round(u.st.atk*(sl?2.4:1.5)*rnd(.9,1.1)-t.st.def*.15);if(t.guard)d=Math.round(d*.5);d=Math.max(1,Math.round(d*bufM(u,t)));
      await meleeP(u,t,async()=>{const[x,y]=eC(t);if(sl){fxPillar(x,eF(t)[1]-8,'#ffe07a',10);fxStar(x,y,1,'#fff4c0')}fxImpact(x,y,sl?'#ffe07a':'#d8e0f0',true);burst(x,y,20,sl?['#ffe07a','#ffffff']:['#d8e0f0','#ffffff'],{vmax:130});shake(sl?7:4,300);hurt(t,d,1,{heavy:1,el:sl?'licht':undefined})},{jump:1,hold:200});
      quiet();await afterHit(t)}}
    if(k==='wacht'){const t=c.t;await castP(u,'#e0c070');if(t.hp>0){const[x,y]=pC(t),s=stats(t),v=Math.min(Math.round(s.mhp*.15),s.mhp-t.hp);fxShield(x,y,'#e0c070');fxRing(x,y,'#e0c070');burst(x,y,16,['#e0c070','#ffffff'],{vmax:60});t.buf=t.buf||{};t.buf.def=3;fx(x,y-20,'Abwehr ↑','#e0c070');if(v>0){t.hp+=v;healFx(t,v)}sfx('heal')}await sleep(400);await uncastP(u);quiet()}
    if(k==='klingenstoss'){const t=retarget(c.t);if(t){let{d,c:cr}=phys(u,t,1.8);if(t.guard)d*=2;
      await meleeP(u,t,async()=>{const[x,y]=eC(t);fxImpact(x,y,'#e8ecf4',true);fxSlash(x,y,'#ffffff',true);burst(x,y,18,['#d6dae2','#ffffff','#9aa0aa'],{vmax:130});shake(5,280);zoom(x,y-8,.14,380);hurt(t,d,1,{heavy:1,crit:cr})},{jump:1,hold:180});
      quiet();await afterHit(t)}}
    if(k==='siegelbruch'){const t=retarget(c.t);if(t){await castP(u,'#c8ccd8');const[x,y]=eC(t);fxShards(x,y);await sleep(450);fxRing(x,y,'#c8ccd8');sfx('blip');
      const hb=t.buf&&(t.buf.atk||t.buf.def);t.buf={schwach:3,...(t.buf&&t.buf.mark?{mark:t.buf.mark}:{})};fx(x,y-t.s*10-8,hb?'Stärkung weg · Angriff ↓':'Angriff ↓','#d0c0ff');await sleep(400);await uncastP(u);quiet()}}
    if(k==='knappenschild'){const t=c.t;await castP(u,'#c8ccd8');if(t.hp>0){const[x,y]=pC(t),s=stats(t),v=Math.min(Math.round(s.mhp*.2),s.mhp-t.hp);fxShield(x,y,'#c8ccd8');fxRing(x,y,'#c8ccd8');burst(x,y,16,['#c8ccd8','#ffffff'],{vmax:60});t.buf=t.buf||{};t.buf.def=3;fx(x,y-20,'Abwehr ↑','#c8ccd8');if(v>0){t.hp+=v;healFx(t,v)}sfx('heal')}await sleep(400);await uncastP(u);quiet()}
    if(k==='kesselschwur'){const ts=aliveEn();await castP(u,'#ffb060');fxEmbers(1400);await sleep(250);for(const t of ts){const[x,y]=eC(t);fxSlash(x,y,'#ffd080',true);burst(x,y,14,['#3a3030','#ffb060','#ffffff'],{vmax:120,g:180});hurt(t,phys(u,t,1.05).d,1,{heavy:1});await sleep(110)}shake(8,420);await uncastP(u);quiet();for(const t of ts)await afterHit(t)}
    if(k==='ansturm'){const ts=aliveEn(),i=B.pa.indexOf(u),[px]=pPos(i),hit=new Set(),far=-(px+50);
      const treffen=t=>{if(hit.has(t))return;hit.add(t);const[x,y]=eC(t);fxSlash(x,y,'#ffd080',true);burst(x,y,14,['#8a6a4a','#ffd080'],{vmax:110,g:200});fxDust(x,eF(t)[1]);shake(4,160);hurt(t,phys(u,t,.95).d,1,{heavy:1})};
      // Cassian reitet einmal quer durch die Reihen der Gegner und kommt von rechts zurück
      u.run=1;u.pose='strike';
      await anim(700,q=>{u.ox=far*q;u.oy=-Math.abs(Math.sin(q*Math.PI*7))*3;if(Math.random()<.5)fxDust(px+12+u.ox,pF(u)[1]-u.oy);for(const t of ts)if(px+12+u.ox<=eC(t)[0]+t.s*4)treffen(t)},EASE.i);
      for(const t of ts)treffen(t);
      shake(8,420);u.pose=null;u.ox=70;u.oy=0;await anim(420,q=>{u.ox=70*(1-q)},EASE.o);u.ox=0;u.run=0;quiet();for(const t of ts)await afterHit(t)}
    if(k==='banner'){await castP(u,'#c8342c');shake(3,260);for(const t of alivePa()){const[x,y]=pC(t);fxRing(x,y,'#e0a92c');burst(x,y+6,14,['#c8342c','#e0a92c','#ffffff'],{w:10,vy:-40,g:-10});t.buf=t.buf||{};t.buf.atk=3;t.buf.def=3;fx(x,y-20,'Angriff ↑ Abwehr ↑','#e0a92c');await sleep(90)}sfx('heal');await sleep(400);await uncastP(u);quiet()}
    if(k==='stehlen'){const t=retarget(c.t);if(t){let tx='Nichts',col='#b0b0c0';
      await meleeP(u,t,async()=>{const[x,y]=eC(t);fxSlash(x,y,'#ffe07a',false);
        if(!t.stolen&&Math.random()<.75){t.stolen=1;col='#ffe07a';if(Math.random()<.6){const gd=Math.max(5,Math.round((t.d.g||10)*rnd(.8,1.4)));S.gold+=gd;tx=`+${gd} G`}else{const it=Math.random()<.7?'trank':'aether';S.items[it]=(S.items[it]||0)+1;tx=IT[it].n;col='#9fff9f'}sfx('ok');burst(x,y,10,['#ffe07a','#ffffff'],{vy:-40,g:-20,vmax:60})}
        fx(x,y-t.s*10-8,tx,col)});
      await bmsg(col==='#b0b0c0'?(t.stolen?`${eName(t)} hat nichts mehr.`:'Daneben gegriffen!'):`${u.n} stiehlt: ${tr(tx)}`,650);quiet()}}
    if(k==='blendpulver'){await castP(u,'#b0a8a0');{const ts=aliveEn();if(ts[0])await fxOrb(pC(u),eC(ts[0]),'#d8d0c0',300,3)}fxFog('#d8d0c0',1100);for(const t of aliveEn()){const[x,y]=eC(t);burst(x,y,18,['#d8d0c0','#8a8478','#ffffff'],{vmax:70,g:-10,lmin:500,lmax:900});addSt(t,'blind',3,1);await sleep(90)}await sleep(300);await uncastP(u);quiet()}
    if(k==='hinterhalt'){const t=retarget(c.t);if(t){let{d,c:cr}=phys(u,t,1.7);if(!cr&&d>0)d=Math.round(d*1.5);
      await meleeP(u,t,async()=>{const[x,y]=eC(t);fxSlash(x,y,'#d0c0ff',true);fxStar(x,y,1,'#d0c0ff');burst(x,y,20,['#2a1a3a','#d0c0ff','#ffffff'],{vmax:130});zoom(x,y-10,.15,400);hurt(t,d,1,{crit:d>0})},{jump:1,hold:160});
      quiet();await afterHit(t)}}
    if(k==='dolchregen'){const ts=aliveEn();await castP(u,'#c0c8d8');for(let n=0;n<2;n++)for(const t of ts){if(t.hp<=0)continue;const[x,y]=eC(t);fxSlash(x+rnd(-4,4),y+rnd(-4,4),'#e0e8ff',false);burst(x,y,8,['#e0e8ff','#ffffff'],{vmax:90});hurt(t,phys(u,t,.75).d,1);await sleep(80)}await uncastP(u);quiet();for(const t of ts)await afterHit(t)}
    if(k==='biss'||k==='reissen'){const t=retarget(c.t);if(t){const rs=k==='reissen';let{d,c:cr}=phys(u,t,rs?2.2:1.5);if(!cr&&!rs&&Math.random()<.25){cr=true;d=Math.round(d*1.5)}if(rs&&t.guard)d*=2;
      await meleeP(u,t,async()=>{const[x,y]=eC(t);for(const o of rs?[-5,0,5]:[-2,2])fxSlash(x+o,y+o/2,rs?'#ff6a5a':'#f0f0ff',cr||rs);burst(x,y,rs?24:12,['#ff6a5a','#ffffff','#5a1a1a'],{vmax:rs?150:90});if(rs){shake(6,300);zoom(x,y-10,.15,400)}hurt(t,d,1,{crit:cr,heavy:rs})},rs?{jump:1,hold:200}:{});
      if(cr&&!rs)await bmsg('Volltreffer!',450);quiet();await afterHit(t)}}
    if(k==='faehrte'){const t=retarget(c.t);if(t){const[x,y]=eC(t),[hx,hy]=pC(u);u.pose='wind';eff(700,q=>{g.save();g.fillStyle='#e0b050';for(let i=0;i<9;i++){const p=i/9;if(p>q*1.3)break;g.globalAlpha=1-q;g.fillRect(Math.round(hx-10+(x-hx+10)*p),Math.round(hy+14+(eF(t)[1]-hy-14)*p+(i%2?3:-3)),3,2)}g.restore()});await sleep(480);u.pose=null;
      fxRing(x,y,'#e0b050');fxRunes(x,eF(t)[1]-6,'#e0b050');t.buf=t.buf||{};t.buf.mark=3;fx(x,y-t.s*10-8,'Fährte','#e0b050');sfx('ok');await sleep(450);quiet()}}
    if(k==='lecken'){const t=c.t;await castP(u,'#ffc8b0');if(t.hp<=0){await bmsg('Zu spät für Heilung.',600)}else{const s=stats(t),v=Math.min(Math.round(s.mhp*.3+u.lv),s.mhp-t.hp),[x,y]=pC(t);fxHeal(x,y,'#ffc8b0');t.hp+=v;delete t.sts;healFx(t,v);await sleep(450)}await uncastP(u);quiet()}
    if(k==='treuschutz'){const t=c.t;await castP(u,'#8a84c8');if(t.hp>0){const[x,y]=pC(t),selbst=t===u;fxShield(x,y,'#8a84c8');fxRing(x,y,'#8a84c8');t.buf=t.buf||{};t.buf[selbst?'def':'treu']=3;fx(x,y-20,selbst?'Abwehr ↑':'Nox wacht','#c0b8ff');sfx('heal')}await sleep(400);await uncastP(u);quiet()}
    if(k==='nachtjagd'){const t=retarget(c.t);if(t){const st=(t.d.real||(t.buf&&t.buf.mark))?1.4:1;B.eff.push({t0:T0(),ms:1500,draw(q){g.fillStyle=`rgba(8,6,22,${Math.sin(q*Math.PI)*.6})`;g.fillRect(0,0,W,H)}});
      await meleeP(u,t,async()=>{for(let i=0;i<4;i++){if(t.hp<=0)break;const[x,y]=eC(t);fxClaw(x+(i%2?6:-6),y+rnd(-5,5),'#d0d0ff');fxSlash(x+rnd(-5,5),y,i===3?'#ffffff':'#8a84c8',i===3);if(i===3){shake(7,320);zoom(x,y,.15,400)}hurt(t,Math.max(1,Math.round(phys(u,t,.8).d*st)),1,{heavy:i===3});await sleep(130)}},{jump:1,hold:200});
      quiet();await afterHit(t)}}
    if(k==='heulen'){await castP(u,'#c0b8e8');sfx('blip');{const[x,y]=pC(u);fxWave(x-6,y-6,'#c0b8e8')}shake(3,400);for(const t of aliveEn()){const[x,y]=eC(t);fxRing(x,y,'#c0b8e8');t.buf=t.buf||{};t.buf.schwach=3;fx(x,y-t.s*10-8,'Angriff ↓','#d0c0ff');await sleep(110)}await sleep(300);await uncastP(u);quiet()}
    if(k==='rudel'){const ts=aliveEn();await castP(u,'#8a84a8');for(const t of ts){const[x,y]=eC(t);fxSlash(x-3,y,'#d0d0ff',true);fxSlash(x+3,y+2,'#d0d0ff',true);burst(x,y,16,['#2c2838','#8a84a8','#ffffff'],{vmax:120,g:150});hurt(t,phys(u,t,1.1).d,1,{heavy:1});await sleep(120)}shake(7,420);await uncastP(u);quiet();for(const t of ts)await afterHit(t)}
    if(k==='wucht'){const t=retarget(c.t);if(t){const ok=Math.random()<.82,{d}=phys(u,t,2.1);
      await meleeP(u,t,async()=>{const[x,y]=eF(t);if(ok){fxImpact(x,y-4,'#ffd080',true);zoom(x,y-10,.18,460);shake(7,340);hurt(t,d,1,{heavy:1})}else{fxDust(x,y);note('Daneben!')}},{jump:1,hold:260});
      quiet();if(ok)await afterHit(t)}}
    if(k==='laeut'){const t=retarget(c.t);if(t){await castP(u,'#e0f0ff');await fxOrb(pC(u),eC(t),'#ffffff',420,5);const[x,y]=eC(t);fxPillar(x,eF(t)[1]-8,'#cfe8ff',10);burst(x,y,20,['#ffffff','#cfe8ff'],{vmax:120});hurt(t,magi(u,t,1.9),1,{el:'licht'});await uncastP(u);quiet();await afterHit(t)}}
    if(k==='frost'){const t=retarget(c.t);if(t){await castP(u,'#8ad8ff');await fxOrb(pC(u),eC(t),'#cff0ff',420,5);const[x,y]=eC(t);fxPillar(x,eF(t)[1]-8,'#bfe8ff',16);burst(x,y,30,['#ffffff','#8ad8ff','#4a9ad8'],{vmax:150,g:60});fxStar(x,y,1,'#cff0ff');shake(4,260);hurt(t,magi(u,t,2.1),1,{el:'eis'});await uncastP(u);quiet();await afterHit(t)}}
    if(k==='glut'){const t=retarget(c.t);if(t){const{d}=phys(u,t,1.6);await meleeP(u,t,async()=>{const[x,y]=eF(t);fxImpact(x,y-6,'#ff8a40',true);burst(x,y-10,34,['#ff8a40','#ffd060','#ff4020','#4a2a1a'],{vmax:160,g:-60});zoom(x,y-10,.15,420);shake(6,320);hurt(t,d,1,{heavy:1,el:'feuer'})},{jump:1,hold:260});quiet();await afterHit(t)}}
    if(k==='schlummer'){await castP(u,'#c8b0ff');for(const t of aliveEn())fxNotes(pC(u),eC(t),'#c8b0ff',3);await sleep(700);for(const t of aliveEn()){const[x,y]=eC(t);burst(x,y,12,['#c8b0ff','#ffffff'],{vmax:40,g:-40});if(Math.random()<.6)addSt(t,'schlaf',2,1);else fx(x,y-t.s*10,'Wirkt nicht','#b0b0c0');await sleep(120)}await sleep(400);await uncastP(u);quiet()}
    if(k==='urteil'){
      await castP(u,'#ffe07a');fxRays('#ffe9a0');await sleep(250);
      for(const t of aliveEn()){const[x]=eC(t);fxPillar(x,eF(t)[1]-8,'#ffd050',18);await sleep(110)}
      await sleep(180);shake(6,360);zoom(80,90,.1,500);B.flashAll=T0()+160;
      for(const t of aliveEn())hurt(t,Math.round(magi(u,t,1.2)+u.st.atk*.5),1,{heavy:1,el:'licht'});
      await uncastP(u);await sleep(300);quiet();
    }
    if(k==='wirbel'){
      const ts=aliveEn().slice().sort((a,b)=>b.x-a.x);
      const i=B.pa.indexOf(u),[px,py]=pPos(i);
      let cx=0,cy=0;
      for(const t of ts){
        const[ex,ey]=eF(t),dx=ex+t.s*9-(px+12),dy=Math.max(-50,Math.min(50,ey-(py+32))),x0=cx,y0=cy;
        u.run=1;u.pose='wind';
        await anim(200,k2=>{u.ox=x0+(dx-x0)*k2;u.oy=y0+(dy-y0)*k2;u.rot=(u.rot||0)-.5},EASE.l);
        u.pose='strike';cx=dx;cy=dy;const[x,y]=eC(t);fxArc(x,y,'#ffb070',true);fxSlash(x,y,'#ffb070',true);hurt(t,phys(u,t,.85).d,1,{heavy:1});
      }
      u.pose=null;u.back=1;
      await anim(320,k2=>{u.ox=cx*(1-k2);u.oy=cy*(1-k2);u.rot=(u.rot||0)*(1-k2)});
      u.ox=0;u.oy=0;u.rot=0;u.run=0;u.back=0;await sleep(250);quiet();
      for(const t of ts)if(t.hp<=0){await bmsg(S.seal&&!trueF(t.d)?`${eName(t)} zerfällt zu Asche.`:`${eName(t)} bricht zusammen.`,650)}
    }
    B.dimT=0;
    if(k==='heil'){const t=c.t;await castP(u,'#9fff9f');if(t.hp<=0){await bmsg('Zu spät für Heilung.',600)}else{const s=stats(t),v=Math.min(Math.round(u.st.mag*2.4+12),s.mhp-t.hp);const[x,y]=pC(t);fxFeathers(x,y,'#c8ffc8');fxHeal(x,y);t.hp+=v;delete t.sts;healFx(t,v);await sleep(450)}await uncastP(u);quiet()}
    if(k==='auferst'){const t=c.t;await castP(u,'#fff0c0');const[x,y]=pC(t);fxPillar(x,y+10,'#fff0c0',16);
      if(t.hp>0){await bmsg('Keine Wirkung.',600)}else{const s=stats(t);t.hp=Math.ceil(s.mhp*.4);t.koMsg=0;burst(x,y+10,24,['#ffffff','#ffe07a','#fff6c0'],{w:10,vy:-60,g:-20,stag:15});anim(400,q=>t.koR=1-q);healFx(t,t.hp)}
      await sleep(500);await uncastP(u);quiet()}
    if(k==='feuerball'){const t=retarget(c.t);if(t){await castP(u,'#ff8a40');await fxOrb(pC(u),eC(t),'#ffb060',380,6);const[x,y]=eC(t);fxImpact(x,y,'#ff8a40',true);burst(x,y,30,['#ff8a40','#ffd060','#ff4020'],{vmax:150,g:-40});shake(4,250);hurt(t,magi(u,t,2),1,{el:'feuer'});await uncastP(u);quiet();await afterHit(t)}}
    if(k==='fluch'){const t=retarget(c.t);if(t){await castP(u,'#b070ff');await fxOrb(pC(u),eC(t),'#b070ff',420,4);const[x,y]=eC(t);fxRing(x,y,'#b070ff');burst(x,y,18,['#b070ff','#4a2a6a'],{vmax:60,g:-30});hurt(t,magi(u,t,.9),1);
      if(t.hp>0){addSt(t,'gift',1,1);if(Math.random()<.6)addSt(t,'blind',3,1)}await sleep(300);await uncastP(u);quiet();await afterHit(t)}}
    if(k==='giftnebel'){await castP(u,'#7ad04a');fxFog('#7ad04a',1400);await sleep(250);for(const t of aliveEn()){const[x,y]=eC(t);burst(x,y,22,['#7ad04a','#b0ff7a','#3a6a1a'],{vmax:70,g:-20});hurt(t,magi(u,t,.85),1);if(t.hp>0&&Math.random()<.7)addSt(t,'gift',1,1);await sleep(90)}await sleep(400);await uncastP(u);quiet()}
    if(k==='hexenkessel'){await castP(u,'#ff6a2a');fxRays('#ffb080');await sleep(200);for(const t of aliveEn()){const[x]=eC(t);fxPillar(x,eF(t)[1]-8,'#ff7a3a',18);await sleep(90)}shake(7,400);B.flashAll=T0()+140;for(const t of aliveEn())hurt(t,magi(u,t,1.5),1,{el:'feuer',heavy:1});await sleep(450);await uncastP(u);quiet()}
    if(k==='mondfluch'){await castP(u,'#c0b0ff');B.eff.push({t0:T0(),ms:1200,draw(k){g.fillStyle=`rgba(20,10,50,${Math.sin(k*Math.PI)*.45})`;g.fillRect(0,0,W,H);g.fillStyle=`rgba(230,225,255,${Math.sin(k*Math.PI)})`;g.beginPath();g.arc(160,34,14,0,7);g.fill()}});await sleep(600);
      for(const t of aliveEn()){const[x,y]=eC(t);fxStar(x,y,1,'#e0d8ff');burst(x,y,20,['#c0b0ff','#ffffff','#6a5aa0'],{vmax:110})}shake(6,400);for(const t of aliveEn()){hurt(t,magi(u,t,1.8),1,{heavy:1});if(t.hp>0&&Math.random()<.5)addSt(t,'schlaf',1,1)}await sleep(500);await uncastP(u);quiet()}
    if(k==='hoffnung'){await castP(u,'#ffc0e8');fxRays('#ffe0f0');await sleep(250);
      for(const t of B.pa){const s=stats(t),[x,y]=pC(t);if(t.hp<=0){t.hp=Math.ceil(s.mhp*.3);t.koMsg=0;anim(400,q=>t.koR=1-q);burst(x,y+10,20,['#ffc0e8','#ffffff'],{w:10,vy:-60,g:-20,stag:15});healFx(t,t.hp);continue}
        const v=Math.min(Math.round(u.st.mag*2+20),s.mhp-t.hp);fxHeal(x,y,'#ffc0e8');t.hp+=v;delete t.sts;healFx(t,v)}
      updPanel();await sleep(650);await uncastP(u);quiet()}
    if(k==='schulter'){const t=retarget(c.t);if(t){const kael=B.pa.find(x=>x.id==='kael'&&x.hp>0);
      await meleeP(u,t,async()=>{const[x,y]=eC(t);fxImpact(x,y,'#ffd080',true);shake(5,260);hurt(t,phys(u,t,1.7).d,1,{heavy:1});
        if(kael&&t.hp>0){await sleep(160);kael.pose='strike';fxSlash(x,y-4,'#ffe07a',true);fxArc(x,y,'#ffe07a',true);zoom(x,y,.15,420);hurt(t,phys(kael,t,1.6).d,1,{heavy:1,el:'licht'});await sleep(200);kael.pose=null}},{jump:1});
      quiet();await afterHit(t)}}
    if(k==='schwur'){const t=retarget(c.t);if(t){
      await meleeP(u,t,async()=>{const[x,y]=eC(t);for(let i=0;i<3;i++){if(t.hp<=0)break;fxSlash(x,y-6+i*6,i===2?'#ffffff':'#cfe8ff',true);if(i===2){zoom(x,y,.14,380);shake(5,240)}hurt(t,phys(u,t,.8+i*.25).d,1,{heavy:i===2});await sleep(170)}});
      quiet();await afterHit(t)}}
    if(k==='sternlicht'){await castP(u,'#cfe0ff');fxRays('#e8f0ff');await sleep(200);
      for(const t of aliveEn()){const[x,y]=eC(t);fxStar(x,y,1,'#e8f0ff');fxPillar(x,eF(t)[1]-8,'#cfe0ff',12);await sleep(100)}
      B.flashAll=T0()+120;for(const t of aliveEn())hurt(t,magi(u,t,1.4),1,{el:'licht'});
      for(const t of alivePa()){const s=stats(t),v=Math.min(Math.round(u.st.mag*.6+8),s.mhp-t.hp);if(v>0){const[x,y]=pC(t);fxHeal(x,y,'#cfe0ff');t.hp+=v;healFx(t,v)}}
      await sleep(450);await uncastP(u);quiet()}
    if(k==='schild'||k==='kriegsschrei'||k==='quell'){const C={schild:['#9ad0ff','def','Abwehr ↑'],kriegsschrei:['#ff9a6a','atk','Angriff ↑'],quell:['#9fff9f','quell','Regeneration']}[k];
      await castP(u,C[0]);if(k==='kriegsschrei'){shake(4,300);const[ux,uy]=pC(u);fxWave(ux,uy-4,'#ff9a6a');fxWave(ux,uy-4,'#ffd080',1);B.flashAll=T0()+80}for(const t of alivePa()){const[x,y]=pC(t);if(k==='schild')fxDome(x,y,C[0]);else if(k==='quell')fxPillar(x,y+12,'#9fff9f',6);fxRing(x,y,C[0]);burst(x,y+6,14,[C[0],'#ffffff'],{w:10,vy:-40,g:-10});t.buf=t.buf||{};t.buf[C[1]]=3;fx(x,y-20,C[2],C[0]);await sleep(90)}
      sfx('heal');await sleep(400);await uncastP(u);quiet()}
    if(k==='eisenhaut'){await castP(u,'#c0c8d8');const[x,y]=pC(u);fxSheen(x,y);fxShield(x,y,'#c0c8d8');fxRing(x,y,'#c0c8d8');burst(x,y,20,['#c0c8d8','#ffffff','#7a8090'],{vmax:60});u.buf=u.buf||{};u.buf.def=3;fx(x,y-20,'Abwehr ↑','#c0c8d8');sfx('ok');await sleep(400);await uncastP(u);quiet()}
    if(k==='heilhand'){const t=c.t;await castP(u,'#ffe9a0');if(t.hp<=0){await bmsg('Zu spät für Heilung.',600)}else{const s=stats(t),v=Math.min(Math.round(u.st.mag*1.9+14),s.mhp-t.hp);const[x,y]=pC(t);fxFeathers(x,y,'#ffe9a0');fxHeal(x,y,'#ffe9a0');t.hp+=v;delete t.sts;healFx(t,v);await sleep(450)}await uncastP(u);quiet()}
    if(k==='sonnenspeer'){const t=retarget(c.t);if(t){await castP(u,'#ffe07a');await fxOrb(pC(u),eC(t),'#fff4c0',300,3);const[x,y]=eC(t);fxPillar(x,eF(t)[1]-8,'#ffe07a',8);fxStar(x,y,1,'#fff4c0');burst(x,y,24,['#ffe07a','#ffffff'],{vmax:140});shake(3,200);hurt(t,magi(u,t,2.2),1,{el:'licht'});if(t.hp>0&&Math.random()<.35)addSt(t,'blind',3,1);await uncastP(u);quiet();await afterHit(t)}}
    if(k==='sonnenzorn'){await castP(u,'#fff0a0');fxRays('#fff4c0');B.eff.push({t0:T0(),ms:1100,draw(q){g.fillStyle=`rgba(255,230,150,${Math.sin(q*Math.PI)*.35})`;g.fillRect(0,0,W,H)}});await sleep(350);
      for(const t of aliveEn()){const[x,y]=eC(t);fxPillar(x,eF(t)[1]-8,'#ffe07a',22);fxStar(x,y,1,'#ffffff');await sleep(100)}
      shake(8,450);zoom(80,90,.12,520);B.flashAll=T0()+180;for(const t of aliveEn())hurt(t,Math.round(magi(u,t,1.7)+u.st.atk*.4),1,{heavy:1,el:'licht'});await sleep(450);await uncastP(u);quiet()}
    if(k==='bann'){const t=retarget(c.t);if(t){await castP(u,'#d0c0ff');await fxOrb(pC(u),eC(t),'#e8e0ff',380,4);const[x,y]=eC(t);fxRunes(x,eF(t)[1]-6,'#d0c0ff');fxRing(x,y,'#d0c0ff');burst(x,y,16,['#d0c0ff','#ffffff','#6a5aa0'],{vmax:70,vy:30,g:40});hurt(t,magi(u,t,.8),1,{el:'licht'});
      if(t.hp>0){t.buf=t.buf||{};t.buf.schwach=3;fx(x,y-t.s*10-8,'Schwach','#d0c0ff')}await sleep(300);await uncastP(u);quiet();await afterHit(t)}}
    if(k==='erdstoss'){const i=B.pa.indexOf(u);u.pose='strike';await sleep(120);shake(10,600);zoom(90,110,.08,500);for(const t of aliveEn()){const[x,y]=eF(t);fxDust(x,y);fxImpact(x,y-2,'#cbb89a',false);burst(x,y,16,['#8a7050','#cbb89a','#5a4a3a'],{vmax:110,vy:-90,g:220})}
      await sleep(200);for(const t of aliveEn())hurt(t,phys(u,t,1).d,1,{heavy:1});u.pose=null;await sleep(450);quiet()}
    if(k==='seelenraub'){const t=retarget(c.t);if(t){await castP(u,'#a060e0');const[x,y]=eC(t);fxRing(x,y,'#a060e0');hurt(t,magi(u,t,1.2),1);fxNotes(eC(t),pC(u),'#c090ff',0);eff(500,q=>{const[a,b]=eC(t),[c2,d2]=pC(u);g.save();g.globalAlpha=Math.sin(q*Math.PI)*.6;g.strokeStyle='#c090ff';g.lineWidth=1;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c2)/2,Math.min(b,d2)-30,c2,d2);g.stroke();g.restore()});await fxOrb(eC(t),pC(u),'#c090ff',420,4);
      const v=Math.min(stats(u).mmp-u.mp,6+Math.round(u.st.mag*.25));if(v>0){u.mp+=v;healFx(u,v,1)}await sleep(250);await uncastP(u);quiet();await afterHit(t)}}
    if(k==='kettenblitz'){await castP(u,'#e0f0ff');await sleep(150);for(let i=0;i<4;i++){const ts=aliveEn();if(!ts.length)break;const t=pick(ts),[x,y]=eC(t);
      B.eff.push({t0:T0(),ms:220,draw(q){g.strokeStyle=`rgba(230,240,255,${1-q})`;g.lineWidth=2;g.beginPath();let px=x+rnd(-10,10),py=0;g.moveTo(px,py);while(py<y){py+=rnd(8,16);px=x+rnd(-7,7);g.lineTo(px,py)}g.stroke();g.lineWidth=1}});
      B.flashAll=T0()+60;burst(x,y,14,['#ffffff','#cfe8ff','#ffe07a'],{vmax:120});shake(3,150);hurt(t,magi(u,t,.85),1);await sleep(230)}await sleep(300);await uncastP(u);quiet()}
    if(k==='frostklinge'){const t=retarget(c.t);if(t){const{d,c:cr}=phys(u,t,1.6);await meleeP(u,t,async()=>{const[x,y]=eC(t);fxSlash(x,y,'#bfe8ff',true);burst(x,y,26,['#ffffff','#8ad8ff','#4a9ad8'],{vmax:120,g:60});fxStar(x,y,0,'#cff0ff');hurt(t,d,1,{crit:cr,el:'eis'});if(t.hp>0&&Math.random()<.3)addSt(t,'schlaf',1,1)});quiet();await afterHit(t)}}
    if(k==='segen'){await castP(u,'#ffe07a');fxRays('#fff0b0');for(const t of alivePa()){const s=stats(t),v=Math.min(Math.round(u.st.mag*1.5+10),s.mhp-t.hp);const[x,y]=pC(t);fxFeathers(x,y,'#ffe07a');fxHeal(x,y,'#ffe07a');t.hp+=v;delete t.sts;healFx(t,v)}await sleep(600);await uncastP(u);quiet()}
  }
  B.stepI=-1;
}
async function afterHit(t){
  if(t.hp<=0){await bmsg(S.seal&&!trueF(t.d)?`${eName(t)} zerfällt zu Asche.`:`${eName(t)} bricht zusammen.`,750);return}
  if(Math.random()<.33){const l=pick(t.d.lines);await bmsg(`${eName(t)}: »${trueF(t.d)||(t.lk&&t.lk.dog)?tr(l):garble(tr(l),GP())}«`,1500)}
}
async function lungeE(e,t,hit,o={}){
  const[tx,ty]=pF(t),[fx_,fy]=eF(e);
  const dx=tx-20-fx_,dy=Math.max(-40,Math.min(40,ty-fy));
  e.run=1;
  await anim(o.slow?320:250,k=>{e.ox=dx*k;e.oy=dy*k-Math.sin(k*Math.PI)*(o.jump||5)},EASE.i);
  e.run=0;e.pose='wind';
  await anim(150,k=>{e.ox=dx-6*k;e.rot=.12*k},EASE.o);
  e.pose='strike';
  await anim(70,k=>{e.ox=dx-6+14*k;e.rot=.12-.3*k},EASE.i);
  await hit();
  await sleep(240);
  e.pose=null;e.back=1;e.run=1;const r0=e.rot,ox0=e.ox,oy0=e.oy;
  await anim(300,k=>{e.ox=ox0*(1-k);e.oy=oy0*(1-k);e.rot=r0*(1-k)});
  e.back=0;e.run=0;e.ox=0;e.oy=0;e.rot=0;
}
async function castE(e,col){
  const[x,y]=eF(e);e.cast=1;B.dimT=1;fxCircle(x,y,col,760);
  const[cx,cy]=eC(e);burst(cx+e.s*8,cy-e.s*4,12,[col,'#ffffff'],{w:3,vmin:10,vmax:30,g:-40,stag:30,lmin:400,lmax:700});
  await anim(360,k=>{e.oy=-4*Math.sin(k*Math.PI);e.ox=6*Math.sin(k*Math.PI)});
  e.ox=0;e.oy=0;e.cast=0;setTimeout(()=>{if(B)B.dimT=0},500);
}
// Bossphasen: jeder Boss hat zwei Phasen, Aurelian drei
const PHASE={hirte:['Der Hirte rammt den Stab in die Erde: »Nicht meine Herde!«'],hexe:['Grüner Rauch hüllt die Gestalt ein. Ihre Stimme wird zum Kreischen.'],
 koloss:['Die letzte Kette zerspringt. Funken sprühen!'],hauke:['Der Anker hebt sich. »Das Meer gehört uns!«'],gunnar:['Eis wächst über seine Arme. Der Sturm brüllt mit ihm.'],
 bertold:['Die Laterne flammt grün auf. Das Moor antwortet.'],lyra:['Lyra: »Ich lasse dich nicht zu ihnen!«'],steinwaechter:['Glühende Risse brechen in seinem Steinleib auf!'],
 urdrache:['Vharn breitet die Flügel aus. Die ganze Klamm glüht rot.','Vharn brüllt. Flüssiges Feuer rinnt aus seinen Schuppen!'],
 veit:['Veit wirft den zerrissenen Ordensmantel ab. »Dann eben wie damals!«'],knochenbanner:['Das Banner glimmt fahl auf. Die Knochen rücken enger zusammen.'],
 kasimir:['Kasimir hebt die Hände. Heiliges Feuer umlodert ihn.'],dornmutter:['Schwarze Dornen schießen aus dem Boden!'],
 sternkoloss:['Die Sterne in seinem Leib beginnen zu glühen!'],sturmkoenigin:['Die Sturmkönigin breitet die Flügel aus. Ein Orkan bricht los!'],arenawyrm:['Gorm zerreißt seine Ketten! Die Menge kreischt.'],
 aurelian:['Aurelian reißt das große Siegel von seiner Brust. »Dann seht das Licht, wie ich es sehe!«','Das Licht der Kathedrale strömt in Aurelian. »Ich bin das Urteil!«']};
// Boss-Sprüche: [bei halber Lebensanzeige, kurz vor dem Ende (20 %)]; unter dem Siegel verzerrt wie die übrigen Sätze
const BOSSRUF={hirte:["Ich hab nur Schafe gehütet! Nur Schafe!","Lauft... lauft, solange er bei mir ist..."],hexe:["Du willst die Kinder? Dann musst du erst an mir vorbei!","Mein Garten... wer gießt jetzt meinen Garten..."],lyra:["Ich höre nicht auf, Kael. Nicht bei dir.","Ich wollte dich doch nur zurückholen..."],koloss:["Jede Kette hier hab ich selbst geschmiedet. Jede einzelne!","Sagt meiner Tochter... der Amboss gehört jetzt ihr..."],hauke:["Noch ein Boot! Nur noch ein einziges Boot!","Sind sie draußen? Sag mir, dass sie draußen sind..."],gunnar:["Der Berg hat mich nie besiegt. Du schaffst es auch nicht!","Die Kleinen... frieren doch..."],bertold:["Meine Laterne geht nicht aus! Nicht heute Nacht!","Löscht... das Licht nicht..."],kraehenkoenigin:["*Sie kreischt und reißt Federn aus ihrem eigenen Nest*","*Ihr Flügelschlag wird schwer*"],aschwurm:["*Glutrisse öffnen sich in seinem Panzer*","*Die Glut in seinen Augen flackert*"],archivar:["Ich habe jeden Namen aufgeschrieben. Jeden einzelnen!","Lest das Buch... bevor ihr es verbrennt..."],urdrache:["*Vharn peitscht mit dem Schweif. Felsbrocken stürzen herab*","*Vharns Brüllen bricht zu einem Röcheln*"],steinwaechter:["*Bei jedem Schritt fliegen Steinsplitter*","*Sein Leib knirscht und bröckelt*"],veit:["Ich war in Kessel dabei, Kael. Ich weiß, was aus dir wird.","Vielleicht... hab ich das verdient..."],knochenbanner:["*Die Knochen schlagen im Gleichschritt auf den Boden*","*Das Banner reißt. Ein Seufzen geht durch die Reihen*"],kasimir:["Ich habe Hunderte brennen sehen. Du bist nicht anders!","Das Feuer... es ist so heiß..."],dornmutter:["*Dornen schlingen sich um eure Stiefel*","*Ihre Ranken welken*"],sternkoloss:["*Ein Sternbild zerbricht in seiner Brust*","*Das Summen wird leiser*"],sturmkoenigin:["*Ihre Krone sprüht Funken. Der Himmel wird schwarz*","*Der Sturm um sie flaut ab*"],arenawyrm:["*Gorm reißt an den Ketten. Die Tribüne bebt*","*Die Menge wird still*"],aurelian:["Du warst mein bestes Werkzeug, Kael. Mein bestes!","Ohne mich... frisst die Dunkelheit alles..."]};
async function bossRuf(e,k){const l=(BOSSRUF[e.id]||[])[k];if(!l||!B)return;
  const t=trueF(e.d)||(e.lk&&e.lk.dog)?tr(l):garble(tr(l),GP());await bmsg(`${eName(e)}: »${t}«`,1900)}
async function phaseCheck(){
  if(!B)return;
  for(const e of B.en){
    if(!e.d.boss||e.hp<=0)continue;
    const n=e.id==='aurelian'||e.id==='urdrache'?3:2,th=n===3?[.66,.33]:[.5],ph=e.ph||1;
    if(ph<n&&e.hp<=e.mhp*th[ph-1]){e.ph=ph+1;await bossPhase(e,n)}
    if(e.hp>0&&!e.ruf2&&e.hp<=e.mhp*.2){e.ruf2=1;await bossRuf(e,1)}
  }
}
async function bossPhase(e,n){
  const fin=e.ph===3,col=fin?'#ffe07a':'#ff5a5a',[x,y]=eC(e);
  quiet();sfx('lvl');B.flashAll=T0()+(fin?600:350);shake(fin?12:8,fin?900:600);zoom(x,y,.15,700);
  fxRing(x,y,col);burst(x,y,fin?60:40,[col,'#ffffff',fin?'#ffb040':'#a02040'],{vmax:200,g:-30});if(fin)fxRays('#fff0c0');
  const txt=(PHASE[e.id]||[])[e.ph-2]||`${eName(e)} rafft sich noch einmal auf!`;
  await bmsg(gT(txt),1700);
  if(e.ph===2)await bossRuf(e,0);
  await bmsg(n===3?`Phase ${e.ph} von 3!`:'Zweite Phase!',900);
  e.st.atk=Math.round(e.st.atk*1.22);e.st.mag=Math.round(e.st.mag*1.22);e.st.def=Math.round(e.st.def*1.1);e.st.spd+=2;
  if(e.sts){delete e.sts}
  if(fin){const v=Math.round(e.mhp*.12);e.hp=Math.min(e.mhp,e.hp+v);fx(x,y-12,'+'+v,'#ffe07a',true);await bmsg(`${eName(e)} handelt jetzt zweimal pro Runde!`,1300)}
  updPanel();quiet();
}
async function enemyTurn(e){
  const al=alivePa();if(!al.length)return;
  const t=pick(al);const sk=e.d.sk,r=Math.random();
  const ko=async()=>{if(t.hp<=0)await bmsg(`${t.n} geht zu Boden!`,700)};
  if(sk==='lyra'&&e.hp<e.mhp*.4&&e.heals<3&&r<.6){
    e.heals++;note('Lyra: Heilung!');await castE(e,'#9fff9f');const[x,y]=eC(e);fxHeal(x,y);
    e.hp=Math.min(e.mhp,e.hp+80);fx(x,y-10,'+80','#9fff9f');sfx('heal');await sleep(700);quiet();return;
  }
  if(sk==='lyra'&&r<.3){
    note('Lyra: Heiliges Licht!');await castE(e,'#ffe07a');const[x,y]=pF(t);fxPillar(x,y-8,'#fff0a0',18);await sleep(200);B.flashAll=T0()+150;
    hurt(t,magi(e,t,1.6),0,{heavy:1});await sleep(500);quiet();return ko();
  }
  if(sk==='hexe'&&e.hp<e.mhp*.5&&e.heals<2&&r<.35){
    e.heals++;note(`${eName(e)} trinkt einen Kräutertrank.`);await anim(300,k=>e.rot=-.2*Math.sin(k*Math.PI));const[x,y]=eC(e);fxHeal(x,y);
    e.hp=Math.min(e.mhp,e.hp+60);fx(x,y-10,'+60','#9fff9f');sfx('heal');await sleep(700);quiet();return;
  }
  if(sk==='hexe'&&r<.35){
    note(`${eName(e)}: ${S.seal?'Dornenranken!':'Brennnesselstaub!'}`);await castE(e,S.seal?'#b05aff':'#8ad07a');
    for(const m of alivePa()){const[x,y]=pF(m);fxThorns(x,y,S.seal?'#3a1a50':'#4a7a3a')}
    await sleep(260);for(const m of alivePa())hurt(m,magi(e,m,.95),0);await sleep(500);quiet();
    for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return;
  }
  if(sk==='fluch'&&r<.3){
    note(`${eName(e)} ${S.seal?'spricht einen Fluch.':'verflucht euch mit zitternder Stimme.'}`);await castE(e,'#b05aff');
    await fxOrb(eC(e),pC(t),'#a040ff',420,5);const[x,y]=pC(t);burst(x,y,16,['#a040ff','#3a1a50','#ff3a5c'],{vmax:90});
    hurt(t,magi(e,t,1.3),0);await sleep(450);quiet();return ko();
  }
  if((sk==='stab'||sk==='stoss')&&r<.3){
    note(`${eName(e)}: ${sk==='stab'?'Hirtenstab-Hieb':e.id==='krabbe'?'Scherenzwick':e.d.person?'Klingenstoß':trueF(e.d)?'Wuchtiger Hieb':'Mistgabelstoß'}!`);const{d}=phys(e,t,1.6);
    await lungeE(e,t,async()=>{const[x,y]=pC(t);if(sk==='stab'){fxImpact(x,y+10,'#e0c080',true);shake(6,300)}else{fxSlash(x,y,'#ff8080',true);shake(3,200)}hurt(t,d,0,{heavy:1})},{jump:10});
    quiet();return ko();
  }
  const nm=eName(e),sh=S.seal&&!unveil()&&!trueF(e.d);
  if(sk==='lawine'&&r<.35){
    note(`${nm}: ${sh?'Eislawine!':'tritt eine Schneewehe los!'}`);await castE(e,'#cff0ff');shake(8,600);
    for(const m of alivePa()){const[x,y]=pC(m);burst(x,y-6,22,['#ffffff','#cff0ff','#8ad8ff'],{vmax:110,g:200});fxImpact(x,y,'#cff0ff')}
    await sleep(300);for(const m of alivePa()){hurt(m,magi(e,m,1.05),0,{el:'eis'});if(m.hp>0&&Math.random()<.25)addSt(m,'blind',2,0)}await sleep(500);quiet();
    for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return;
  }
  if(sk==='moor'&&e.hp<e.mhp*.4&&e.heals<2&&r<.4){
    e.heals++;note(`${nm} ${sh?'saugt Kraft aus dem Moor.':'trinkt aus einer Feldflasche.'}`);await castE(e,'#9fff9f');const[x,y]=eC(e);fxHeal(x,y);
    e.hp=Math.min(e.mhp,e.hp+90);fx(x,y-10,'+90','#9fff9f');sfx('heal');await sleep(700);quiet();return;
  }
  if(sk==='moor'&&r<.4){
    note(`${nm}: ${sh?'Faulgas!':'schwenkt die Laterne – Sumpfgas!'}`);await castE(e,'#9aff6a');
    for(const m of alivePa()){const[x,y]=pC(m);burst(x,y,16,['#7ad04a','#b0ff7a','#3a6a1a'],{vmax:70,g:-40})}
    await sleep(300);for(const m of alivePa()){hurt(m,magi(e,m,.75),0);if(m.hp>0&&Math.random()<.5)addSt(m,'gift',1,0)}await sleep(500);quiet();
    for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return;
  }
  if(sk==='aurel'){
    if(e.hp<e.mhp*.3&&e.heals<1&&r<.5){e.heals++;note('Aurelian: Gebet der Sonne!');await castE(e,'#ffe07a');const[x,y]=eC(e);fxHeal(x,y,'#ffe07a');
      e.hp=Math.min(e.mhp,e.hp+220);fx(x,y-10,'+220','#ffe07a');sfx('heal');await sleep(700);quiet();return}
    if(r<.32){note('Aurelian: Urteil des Lichts!');await castE(e,'#ffe07a');fxRays('#ffe9a0');await sleep(200);
      for(const m of alivePa()){const[x,y]=pF(m);fxPillar(x,y-8,'#fff0a0',16)}B.flashAll=T0()+200;shake(7,500);
      await sleep(250);for(const m of alivePa())hurt(m,magi(e,m,1.05),0,{el:'licht',heavy:1});await sleep(500);quiet();
      for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return}
    if(r<.5){note('Aurelian: Blendendes Siegel!');await castE(e,'#ffffff');B.flashAll=T0()+300;
      for(const m of alivePa()){if(Math.random()<.6)addSt(m,'blind',2,0)}await sleep(500);quiet();return}
    if(r<.68){note('Aurelian: Sonnenspeer!');await castE(e,'#ffe07a');await fxOrb(eC(e),pC(t),'#fff0a0',380,6);const[x,y]=pC(t);fxImpact(x,y,'#ffe07a',true);burst(x,y,24,['#ffffff','#ffe07a'],{vmax:140});
      hurt(t,magi(e,t,1.9),0,{heavy:1,el:'licht'});await sleep(450);quiet();return ko()}
  }
  if(sk==='drache'){
    if(r<.28){note(`${nm}: Feueratem!`);await castE(e,'#ff6a2a');B.flashAll=T0()+150;shake(8,500);
      for(const m of alivePa()){const[x,y]=pC(m);burst(x,y,22,['#ff8a40','#ffd060','#ff4020'],{vmax:120,g:-40})}
      await sleep(250);for(const m of alivePa())hurt(m,magi(e,m,1),0,{el:'feuer',heavy:1});await sleep(450);quiet();
      for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return}
    if(r<.48){note(`${nm}: Schwanzhieb!`);const{d}=phys(e,t,1.7);await lungeE(e,t,async()=>{const[x,y]=pC(t);fxImpact(x,y,'#ff8a40',true);shake(8,400);hurt(t,d,0,{heavy:1})},{jump:16});quiet();return ko()}
    if(r<.6){note(`${nm}: Flügelsturm!`);await castE(e,'#d0d0e0');for(const m of alivePa()){const[x,y]=pC(m);burst(x,y,14,['#ffffff','#d0d0e0'],{vmax:90});hurt(m,phys(e,m,.6).d,0);if(Math.random()<.4)addSt(m,'blind',2,0)}await sleep(450);quiet();
      for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return}
    if((e.ph||1)>=3&&r<.72){note(`${nm}: Urfeuer!`);await castE(e,'#ffd060');await fxOrb(eC(e),pC(t),'#ffb040',380,8);const[x,y]=pC(t);fxPillar(x,y+10,'#ff8a40',18);shake(9,500);hurt(t,magi(e,t,2.2),0,{el:'feuer',heavy:1});await sleep(450);quiet();return ko()}
  }
  if(sk==='dammruf'&&r<.28&&B.en.filter(x=>x.hp>0).length<4){
    note(`${nm} ruft die Nacht!`);await castE(e,'#d02040');const n=helferPlatz(mkEnemy(pick(['schatten','schatten','schattenhund']),B.en.length%4,4));B.en.push(n);bes(n.id).s=1;const[x,y]=eC(n);burst(x,y,24,['#1e1830','#5a4a90','#d02040'],{vmax:90});updPanel();await sleep(500);quiet();return}
  if(sk==='magnus'){
    if(r<.28){note(`${nm}: Feldherrnhieb!`);const{d}=phys(e,t,1.9);await lungeE(e,t,async()=>{const[x,y]=pC(t);fxImpact(x,y,'#ffe07a',true);shake(8,420);hurt(t,d,0,{heavy:1})},{jump:8});quiet();return ko()}
    if(r<.46){note(`${nm}: Siegelglut!`);await castE(e,'#ffd060');for(const m of alivePa()){const[x,y]=pC(m);fxPillar(x,y+10,'#ffe07a',10);hurt(m,magi(e,m,.8),0,{el:'licht'});if(Math.random()<.25)addSt(m,'blind',2,0)}await sleep(450);quiet();
      for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return}
  }
  if(sk==='reiter'){
    if(r<.3){note(`${nm}: Lanzenansturm!`);const{d}=phys(e,t,1.7);await lungeE(e,t,async()=>{const[x,y]=pC(t);fxImpact(x,y,'#d8f4ff',true);shake(7,380);hurt(t,d,0,{heavy:1})},{jump:10});quiet();return ko()}
    if(r<.48){note(`${nm}: Nachtsturm!`);await castE(e,'#5a4a90');for(const m of alivePa()){const[x,y]=pC(m);burst(x,y,14,['#1e1830','#5a4a90','#d8f4ff'],{vmax:90});hurt(m,magi(e,m,.75),0);if(Math.random()<.3)addSt(m,'blind',2,0)}await sleep(450);quiet();
      for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return}
  }
  if(sk==='mond'){
    const kos=async()=>{for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}};
    if(r<.2){note(`${nm}: Wiegenlied der Nacht!`);await castE(e,'#c8c0ff');for(const m of alivePa())fxNotes(eC(e),pC(m),'#d8d0ff',3,1000);await sleep(900);
      for(const m of alivePa()){const[x,y]=pC(m);burst(x,y,8,['#c8d8ff','#ffffff'],{vmax:30,g:-30});if(Math.random()<.4)addSt(m,'schlaf',2,0);await sleep(80)}await sleep(400);quiet();return}
    if(r<.42){note(`${nm}: Hände der Vergessenen!`);await castE(e,'#8a84b8');const[x,y]=pF(t);fxHands(x,y-2);await sleep(380);shake(6,360);hurt(t,phys(e,t,1.5).d,0,{heavy:1});if(t.hp>0&&Math.random()<.3)addSt(t,'blind',2,0);await sleep(500);quiet();return ko()}
    if(r<.58){note(`${nm}: Schwarzer Mond!`);await castE(e,'#5a4a90');fxEclipse();await sleep(800);shake(9,600);B.flashAll=T0()+90;
      for(const m of alivePa()){const[x,y]=pC(m);burst(x,y,16,['#1e1830','#5a4a90','#e8e0ff'],{vmax:100});hurt(m,magi(e,m,.85),0,{heavy:1})}await sleep(500);quiet();return kos()}
  }
  if(sk==='sturm'){
    if(r<.3){note(`${nm}: Zepterblitz!`);await castE(e,'#7af0ff');await fxOrb(eC(e),pC(t),'#c8ffff',380,6);const[x,y]=pC(t);fxPillar(x,y+10,'#fff6a0',14);shake(7,400);hurt(t,magi(e,t,1.6),0,{heavy:1});await sleep(450);quiet();return ko()}
    if(r<.5){note(`${nm}: Orkan!`);await castE(e,'#d0d8f0');for(const m of alivePa()){const[x,y]=pC(m);burst(x,y,14,['#ffffff','#a8b8e0'],{vmax:90});hurt(m,magi(e,m,.7),0);if(Math.random()<.3)addSt(m,'blind',2,0)}await sleep(450);quiet();
      for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return}
  }
  if(sk==='biss'&&r<.4){
    note(`${nm} beißt ${t.n}.`);const{d}=phys(e,t,1);
    await lungeE(e,t,async()=>{const[x,y]=pC(t);fxClaw(x,y,'#9aff6a');hurt(t,d,0);if(d&&Math.random()<.5)addSt(t,'gift',1,0)},{jump:14});quiet();return ko();
  }
  if(sk==='gift'&&r<.35){
    note(`${nm}: ${e.d.real?'spuckt Gift!':sh?'Faulender Hauch!':'wirft etwas Giftiges!'}`);await castE(e,'#7ad04a');await fxOrb(eC(e),pC(t),'#9aff6a',420,4);
    const[x,y]=pC(t);burst(x,y,18,['#7ad04a','#b0ff7a','#3a6a1a'],{vmax:80});hurt(t,magi(e,t,.8),0);addSt(t,'gift',1,0);await sleep(450);quiet();return ko();
  }
  if(sk==='schlaf'&&r<.35){
    note(`${nm} ${e.d.real?'verstreut Schlafpollen.':sh?'flüstert in einer fremden Zunge.':'summt ein Wiegenlied.'}`);await castE(e,'#a0c0ff');
    for(const m of alivePa()){const[x,y]=pC(m);burst(x,y,8,['#c8d8ff','#ffffff'],{vmax:30,g:-30});if(Math.random()<.45)addSt(m,'schlaf',2,0);await sleep(80)}
    await sleep(400);quiet();return;
  }
  if(sk==='blind'&&r<.35){
    note(`${nm}: ${sh?'Gleißender Schein!':e.id==='gischt'?'wirft eine Handvoll Salz!':trueF(e.d)?'wirft Sand in die Augen!':'hält die Kerze hoch!'}`);await castE(e,'#ffffff');
    const[x,y]=pC(t);B.flashAll=T0()+120;burst(x,y-6,20,['#ffffff','#fff6c0','#d0d0e0'],{vmax:90});hurt(t,magi(e,t,.6),0);addSt(t,'blind',3,0);await sleep(450);quiet();return ko();
  }
  if(sk==='netz'&&r<.3){
    note(`${nm} wirft ein Netz über ${t.n}!`);const{d}=phys(e,t,.8);
    await lungeE(e,t,async()=>{const[x,y]=pC(t);burst(x,y,16,['#c8a040','#8a6a2a'],{vmax:50,g:40});hurt(t,d,0);if(d){addSt(t,'schlaf',1,0);await bmsg(`${t.n} hängt im Netz fest.`,700)}},{jump:8});quiet();return ko();
  }
  if(sk==='kette'&&e.d.boss&&r<.22){
    note(`${nm}: Kettenschwung!`);await castE(e,'#9aa0ac');
    for(const m of alivePa()){const[x,y]=pC(m);fxSlash(x,y,'#c0c4d0',true);hurt(m,phys(e,m,.85).d,0,{heavy:1});await sleep(110)}
    shake(8,400);await sleep(400);quiet();for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return;
  }
  if(sk==='kette'&&r<.35){
    note(`${nm}: Kettenhieb!`);const{d}=phys(e,t,1.5);
    await lungeE(e,t,async()=>{const[x,y]=pC(t);fxImpact(x,y+6,'#c0c4d0',true);shake(5,260);hurt(t,d,0,{heavy:1})},{jump:6});quiet();return ko();
  }
  if(sk==='anker'&&r<.25){
    note(`${nm}: ${sh?'Flutwelle!':'reißt die Hafenwinde los!'}`);await castE(e,'#4a9ad8');
    B.eff.push({t0:T0(),ms:900,draw(k){g.save();g.globalAlpha=.5*(1-k);g.fillStyle='#4a9ad8';g.fillRect(0,H*(1-k*.8),W,H);g.restore()}});
    for(const m of alivePa()){const[x,y]=pC(m);burst(x,y+10,18,['#4a9ad8','#cff0ff','#ffffff'],{vmax:90,g:80});hurt(m,magi(e,m,1),0)}
    shake(6,420);await sleep(500);quiet();for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return;
  }
  if(sk==='anker'&&r<.5){
    note(`${nm}: Ankerwurf!`);const{d}=phys(e,t,1.7);
    await lungeE(e,t,async()=>{const[x,y]=pC(t);fxImpact(x,y+6,'#8a8c98',true);shake(7,300);hurt(t,d,0,{heavy:1})},{jump:10});quiet();return ko();
  }
  const{d,c}=phys(e,t,1);
  note(`${eName(e)} greift ${t.n} an.`);
  await lungeE(e,t,async()=>{const[x,y]=pC(t);if(e.lk&&e.lk.dog)fxClaw(x,y,'#ff6a6a');else fxSlash(x,y,'#ff9a9a',c);hurt(t,d,0,{crit:c})},{jump:e.lk&&e.lk.dog?14:5});
  if(c)await bmsg('Volltreffer!',500);
  quiet();return ko();
}
const BOSS_TRAUER=new Set(['hirte','hexe','hauke','gunnar','bertold','koloss','lyra']),BOSS_ORDEN=new Set(['veit','kasimir']);
function bossMus(ids){return ids.some(i=>BOSS_TRAUER.has(i))?'trauer':ids.some(i=>BOSS_ORDEN.has(i))?'orden':'boss'}
async function battle(ids,o={}){
  const prev=mode;
  BGM=o.music||(o.boss?bossMus(ids):'battle');music(BGM);
  sfx('hit');
  await swirl(620);
  mode='battle';
  ALLEIN=false;const en=ids.map((id,i)=>mkEnemy(id,i,ids.length));if(en.length===1){ALLEIN=true;mittig(en[0])}
  const cnt={};en.forEach(e=>cnt[e.id]=(cnt[e.id]||0)+1);const seen={};
  en.forEach(e=>{if(cnt[e.id]>1){seen[e.id]=(seen[e.id]||0)+1;e.suf=' '+'ABCD'[seen[e.id]-1]}});
  for(const e of en)bes(e.id).s=1;
  B={night:isNight()&&OUTDOOR.has(S.map),en,pa:S.party.slice(0,FIGHTERS),fx:[],eff:[],parts:[],orb:null,hl:null,hlp:-1,act:-1,stepI:-1,boss:!!o.boss,noFlee:!!o.noFlee,bg:BBG[MAPS[S.map].bg||'feld']};
  for(const m of B.pa){m.st=stats(m);m.guard=0}
  const pan=el('bp','<div class="bx"></div><div class="bx"></div>');B.enEl=pan.children[0];B.paEl=pan.children[1];
  B.msgEl=el('bm','');B.msgEl.style.visibility='hidden';spdBtn();
  updPanel();
  for(const e of B.en)e.ox=-190;B.pa.forEach(m=>{m.ox=130;m.run=1});
  if(o.boss){pan.style.transition='opacity .3s';pan.style.opacity='0';B.lbk=1}
  await fadeTo(0,200);
  await Promise.all([...B.en.map((e,i)=>anim(520+i*90,k=>e.ox=-190*(1-k),EASE.o)),...B.pa.map((m,i)=>anim(480+i*90,k=>m.ox=130*(1-k),EASE.o))]);
  B.pa.forEach(m=>{m.ox=0;m.run=0});
  if(o.boss)await bossIntro(pan);
  await bmsg(o.intro||(en.every(e=>trueF(e.d))?(en.some(e=>e.d.real)?'Wilde Biester greifen an!':'Räuber versperren den Weg!'):S.seal?'Die Schatten greifen an!':'Sie stellen sich euch in den Weg.'),900);
  let res=null;
  while(!res){
    const cmds=[];B.cmds=cmds;const order=B.pa.map((m,k)=>k).filter(k=>B.pa[k].hp>0&&!(B.pa[k].sts&&B.pa[k].sts.schlaf));let j=0,fled=false;
    while(j<order.length){
      B.act=order[j];updPanel();
      const c=B.auto?autoCmd(B.pa[order[j]]):await chooseCmd(B.pa[order[j]]);
      if(c==='back'){if(j>0){j--;cmds.pop()}continue}
      if(c.type==='flee'){fled=true;break}
      cmds.push({u:B.pa[order[j]],c});j++;
    }
    B.act=-1;updPanel();
    for(const m of B.pa)m.guard=0;
    if(fled){
      if(Math.random()<.7){note('Ihr zieht euch zurück.');await Promise.all(alivePa().map((m,i)=>anim(520+i*60,k=>{m.ox=150*k;m.run=1;m.back=1},EASE.i)));res='flee';break}
      await bmsg('Die Flucht misslingt!',800);cmds.length=0;
    }
    for(const x of cmds)if(x.c.type==='def')x.u.guard=1;
    const turns=[...cmds.map(x=>({w:x.u,c:x.c,p:1})),...aliveEn().flatMap(e=>e.ph>=3?[{w:e,p:0},{w:e,p:0}]:[{w:e,p:0}])];
    turns.forEach(t=>t.ini=t.w.st.spd+rnd(0,5)+(t.c&&(t.c.type==='def'||t.c.type==='swap')?99:0));
    turns.sort((a,b)=>b.ini-a.ini);
    for(const t of turns){
      if(t.w.hp<=0)continue;
      if(!t.p&&t.w.sts&&t.w.sts.schlaf){t.w.sts.schlaf--;if(!t.w.sts.schlaf){delete t.w.sts.schlaf;if(!Object.keys(t.w.sts).length)delete t.w.sts;updPanel();await bmsg(`${eName(t.w)} wacht auf.`,600)}else await bmsg(`${eName(t.w)} schläft.`,500);continue}
      if(!t.p&&t.w.sts&&t.w.sts.fessel){if(--t.w.sts.fessel<=0){delete t.w.sts.fessel;if(!Object.keys(t.w.sts).length)delete t.w.sts;updPanel()}await bmsg(`${eName(t.w)} hängt in den Dornen fest.`,700);continue}
      if(t.p){if(t.c.type!=='def')await doCmd(t.w,t.c)}else{B.tid=(B.tid||0)+1;await enemyTurn(t.w);await konter(t.w)}
      await phaseCheck();
      if(!aliveEn().length){res='win';break}
      if(!alivePa().length){res='lose';break}
    }
    if(!res)res=await roundEnd();
  }
  await sleep(300);
  if(res==='win')await winBattle(o);
  if(res==='lose'&&o.safe){BGM='lose';music('lose');await bmsg('Besiegt!',1300)}
  else if(res==='lose'){BGM='lose';music('lose');await bmsg('Das Licht erlischt...',1600);endBattleUI();await gameOver();throw{go:1}}
  for(const m of S.party){if(m.hp<=0)m.hp=1;for(const k of ['st','guard','ox','oy','rot','kx','koR','ax','run','koMsg','flash','pose','back','cast','hurtT','tr','sts','jit','buf'])delete m[k]}
  const B0=B;await fadeTo(1,200);endBattleUI();BGM=null;mode=prev==='battle'?'walk':prev;await fadeTo(0,200);
  if(res==='win'&&!S.flags.fb&&!o.boss&&has('lyra')){S.flags.fb=1;await firstFightTalk()}
  else if(res==='win'&&!o.boss)await realTalk(B0.en);
  achCheck();
  if(res==='win'&&!o.boss&&!o.safe&&S.ng>0&&Math.random()<.14){const k=rzRoll(null);if(k){await Nar(S.seal?'Zwischen der Asche glänzt etwas...':'Einer der Fliehenden hat etwas fallen lassen...');await rzGive(k)}}
  else if(res==='win'&&!o.boss&&!o.safe&&Math.random()<.09){
    const worn=k=>S.party.some(m=>m.eq&&Object.values(m.eq).includes(k));
    const pool=Object.keys(EQ).filter(k=>EQ[k].drop&&EQ[k].drop<=S.chap&&!S.gear[k]&&!worn(k)&&EQ[k].who.some(id=>has(id)));
    if(pool.length){const k=pick(pool);await Nar(S.seal?'Zwischen der Asche glänzt etwas...':'Einer der Fliehenden hat etwas fallen lassen...');await gainGear(k,'Gefunden')}
  }
  return res;
}
/* ---------- Boss-Auftritt: Letterbox-Balken, Blitz, Namenseinblendung ---------- */
async function bossIntro(pan){
  const e=B.en.find(x=>x.d.boss)||B.en[0];if(!e)return;
  B.dimT=.6;
  if((B.lbk||0)<1)await anim(380,k=>B.lbk=k,EASE.o);
  const[cx,cy]=eC(e);
  eff(420,k=>{g.fillStyle=`rgba(255,250,235,${(1-k)*.9})`;g.fillRect(-40,-40,W+80,H+80)});
  shake(5,520);zoom(cx,cy,.16,1100);sfx('hit');buzzL();
  burst(cx,cy,18,['#ffffff','#ffe07a',S.seal&&!trueF(e.d)?'#6c3399':'#e8bf5a'],{vmin:40,vmax:140,g:40,lmin:500,lmax:900});
  B.bname={t0:T0(),n:tr(eName(e)),loc:tr(MAPS[S.map].name)};
  await sleep(1700);
  B.dimT=0;
  await anim(320,k=>{B.lbk=1-k;if(B.bname)B.bname.out=k},EASE.i);
  B.lbk=0;B.bname=null;
  if(pan)pan.style.opacity='';
}
function drawBossBars(){
  if(!B.lbk)return;
  const h=Math.round(30*B.lbk);g.fillStyle='#000';g.fillRect(0,0,W,h);g.fillRect(0,180-h,W,H-180+h);
  const n=B.bname;if(!n)return;
  const k=Math.min(1,(now-n.t0)/450),e=1-(1-k)**3,a=1-(n.out||0);
  g.save();g.globalAlpha=a;g.textBaseline='middle';g.lineJoin='round';
  // Ort oben rechts, klein
  g.font='bold 8px "Pixelify Sans",monospace';g.textAlign='right';g.fillStyle='#b8a8d8';g.fillText(n.loc,W-10+Math.round((1-e)*40),h/2+1);
  // Name unten links, gleitet herein, goldene Linie darunter
  const x=12-Math.round((1-e)*120),y=180-h/2-2;
  g.font='bold 15px "Pixelify Sans",monospace';g.textAlign='left';
  g.lineWidth=3;g.strokeStyle='#2a1806';g.strokeText(n.n,x,y);g.fillStyle='#ffe07a';g.fillText(n.n,x,y);
  const tw=Math.round(g.measureText(n.n).width*e);g.fillStyle='#e8bf5a';g.fillRect(x,y+9,tw+20,1);g.fillStyle='#fff6c0';g.fillRect(x+tw+18,y+8,3,3);
  g.restore();
}
function endBattleUI(){if(!B)return;if(B.autoEl)B.autoEl.remove();if(B.spdEl)B.spdEl.remove();B.enEl.parentNode.remove();B.msgEl.remove();B=null}
const FUNDE=['Gefunden: ein halber Laib Brot, noch warm.','Gefunden: ein Holzpferd mit drei Beinen.','Gefunden: eine Haarspange aus Messing.','Gefunden: ein Fingerhut.','Gefunden: ein zerkauter Kinderlöffel.','Gefunden: eine Sichel mit abgegriffenem Griff.','Gefunden: ein Bündel Briefe, mit Schnur verknotet.','Im Fallen flüstert einer der Schatten: »Anna...«','Im Fallen flüstert einer der Schatten: »Mama?«','Im Fallen flüstert einer der Schatten: »Tomek, lauf...«'];
async function winBattle(o){
  quiet();await sleep(350);B.win=1;BGM='win';music('win');
  for(const m of alivePa()){const[x,y]=pC(m);setTimeout(()=>B&&burst(x-8,y-14,10,['#ffffff','#ffe07a'],{vmin:20,vmax:60,g:30,lmin:400,lmax:700,plus:1}),180)}
  const jump=Promise.all(alivePa().map((m,i)=>anim(900,k=>{m.oy=-Math.abs(Math.sin((k+i*.12)*Math.PI*2))*10*(1-k*.3);m.rot=Math.sin(k*Math.PI*2)*.08},EASE.l).then(()=>{m.oy=0;m.rot=0})));
  const ngm=1+Math.min(S.ng||0,3)*.5,xp=Math.round(B.en.reduce((a,e)=>a+e.d.xp*(1+XP_LV*Math.max(0,(e.lv||1)-1)),0)*ngm*(B.night?1.2:1)),gold=Math.round(B.en.reduce((a,e)=>a+e.d.g,0)*ngm*(B.pa.some(m=>accFx(m,'gold'))?1.3:1));
  if(B.night)S.nw=(S.nw||0)+1;
  S.kills=S.kills||{};for(const e of B.en)S.kills[e.id]=(S.kills[e.id]||0)+1;
  S.bw=(S.bw||0)+1;
  await questDrop(o);
  await matDrop(o);
  if(xp||gold){S.gold+=gold;await bmsg(`Sieg! ${xp} EP und ${gold} Gold.`,1300)}
  await giveXP(xp);
  // Leise Hinweise: Was die „Schatten“ zurücklassen, ohne Kommentar
  if(!o.boss&&S.seal&&S.chap<=3&&B.en.some(e=>!trueF(e.d))&&Math.random()<.22)await bmsg(pick(FUNDE),1500);
  if(!o.boss&&!S.memo.includes('vogel')&&S.map==='feld'&&Math.random()<.35){addMemo('vogel');await bmsg(S.seal?'Im Staub liegt ein seltsames Schnitzwerk. Kael zertritt einen Flügel.':'Ein Holzvogel liegt im Gras.',1500)}
  if(!o.boss&&S.seal&&has('brann')&&Math.random()<.18)await bmsg(`Brann: »${pick(['Der da hatte gute Stiefel.','Die rennen wie Bauern, was?','Hm. Kaum Gold. Arme Dämonen.','Nicht hinsehen, {Kleiner|Kleine}. Einfach weiter.'])}«`,1600);
}
async function giveXP(xp){
  for(const m of S.party){
    if(m.hp<=0||!xp)continue;m.xp+=accFx(m,'xp')?Math.round(xp*1.25):xp;
    while(m.xp>=nextXp(m.lv)){
      const a=stats(m);m.xp-=nextXp(m.lv);m.lv++;const b=stats(m);
      m.hp+=b.mhp-a.mhp;m.mp+=b.mmp-a.mmp;m.st=b;sfx('lvl');updPanel();
      await bmsg(`${m.n} erreicht Stufe ${m.lv}!`,1100);
      for(const nw of LEARN[m.id].filter(([k,l])=>l===m.lv))await bmsg(`${m.n} lernt ${SK[nw[0]].n}!`,1100);
    }
  }
}
async function fightFoe(e){
  if(await battle(e.foe)==='win')S.flags[e.flag]=1;
}

