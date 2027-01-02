// Sunseal · Wolfsgestalt von Kael und Kaela: Schweif, Klauen, eigenes Menü „Wolfskünste“ und Animationen
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach bund.js, vor start.js). Das Angebot des Werwolfs steht in nachtwesen.js.

/* ---------- Zeichnung ---------- */
// Buschiger Schweif vor dem Umhang. Punkte von der Wurzel bis zur Spitze: [x, y, halbe Breite]
const WG_SCHWEIF={
  steh:[[[17,23,1],[20,25,2],[24,24,3],[27,20,3],[28,15,3],[27,11,2],[25,8,1]],[[17,23,1],[20,25,2],[24,25,3],[28,22,3],[30,17,3],[30,13,2],[29,9,1]],[[17,23,1],[20,25,2],[25,25,3],[29,23,3],[32,19,3],[33,15,2],[33,11,1]]],
  lauf:[[[17,22,1],[20,21,2],[24,20,3],[28,19,3],[32,18,3],[35,16,2],[38,14,1]],[[17,22,1],[20,22,2],[24,22,3],[28,22,3],[32,21,3],[35,20,2],[38,18,1]]],
  hoch:[[[17,22,1],[20,22,2],[23,19,3],[25,14,3],[26,9,3],[27,4,2],[29,0,1]],[[17,22,1],[20,22,2],[23,19,3],[26,14,3],[28,9,3],[30,4,2],[32,1,1]]],
  tief:[[[17,24,1],[19,26,2],[22,28,2],[25,29,2],[28,30,1]]]
};
// Fellfarben: m Grundton, l Längen, s helle Spitzen; Kaela behält die Töne ihres Haars
const wgFarben=(o,f)=>o.pid==='kaela'?kaHaar(f):{o:heHaar(gbMix(f,'#2a1420',.2)),m:heHaar(f),l:heHaar(gbMix(f,'#fff0d0',.25)),s:heRamp(gbMix(f,'#fff6e4',.72),'#6a4a3a','#ffffff')};
// Schweif zwischen allen Haltungen; eine Welle läuft bis zur Spitze (bewegung.js)
function wgSchweifWeich(bw){const S=WG_SCHWEIF,q=Math.max(0,Math.min(1,bw.z/2.2)),wl=Math.sin(bw.ph*Math.PI/6)*.5+.5,T=[[17,24,1],[19,26,2],[22,28,2],[25,29,2],[28,30,1.8],[30,30,1.4],[32,29,.8]];
  let p=bwMix(bwMix(S.steh[0],S.steh[2],wl),bwMix(S.lauf[0],S.lauf[1],wl),q);p=bw.o>0?bwMix(p,bwMix(S.hoch[0],S.hoch[1],wl),bw.o):bwMix(p,T,-bw.o);
  return p.map(([x,y,r],i)=>[x+Math.sin(bw.ph*Math.PI/6-i*.8)*i*.16+bw.w*i*.12,y,r])}
function wgSchweif(M,q,pose,wag,bw){
  const L=bw?0:pose==='run'||pose==='strike'?WG_SCHWEIF.lauf:pose==='cast'||pose==='victory'||pose==='wind'?WG_SCHWEIF.hoch:pose==='hurt'||pose==='kneel'||pose==='ko'?WG_SCHWEIF.tief:WG_SCHWEIF.steh;
  const n=L.length,p=bw?wgSchweifWeich(bw):L[n<3?wag%n:[0,1,2,1][wag%4]],z=p.length-1;
  // hinten dunkler als das Haar, damit sich die Rute davon abhebt; erst die Spitze wird hell
  const du=q.o.map(c=>gbMix(c,'#3a1020',.22));
  M.s(p.map(([x,y,r],i)=>[x,y,i===z?.7:r]),du,{rand:1,h:.54});
  M.s(p.slice(1).map(([x,y,r],i)=>[x-.5,y-.4,i===z-1?.5:r*.55]),q.m,{h:.58,bis:q.l});
  // Fellbüschel an den Außenseiten, jedes zweite Glied
  for(let i=1;i<z;i++){const[x,y,r]=p[i],dx=p[i+1][0]-p[i-1][0],dy=p[i+1][1]-p[i-1][1],d=Math.hypot(dx,dy)||1,u=dx/d,v=dy/d,e=i&1?1:-1,ra=i>z*.7?q.l:q.o;
    M.s([[x-u,y-v,r*.55],[x+u*1.6-v*e*r*.6,y+v*1.6+u*e*r*.6,r*.42],[x+u*4-v*e*(r+.6),y+v*4+u*e*(r+.6),.5]],ra,{rand:1,h:.54})}
  const[a,b]=p[z],[c,d]=p[z-1],[k,l]=p[z-2];M.s([[(c+k)/2,(d+l)/2,1.1],[c,d,1.7],[a,b,1.1],[a+(a-c)*.5,b+(b-d)*.5,.5]],q.s,{h:.6,rand:3});
  M.leeren();
}
// Wolfsohren mit hellem Fell in der Muschel und Büscheln am Ansatz
function wgOhren(M,q){
  M.v([[13,1.6],[17.6,2.6],[17.8,-5.6]],q.o,{rand:1,h:.5});M.v([[14.8,1],[16.8,1.4],[17,-2.8]],'#a8605c');M.s([[13.4,1.6,.8],[15.6,-.4,.5]],q.l);
  M.v([[5.8,2.8],[11,1.4],[7.4,-6.4]],q.m,{rand:1,h:.7});M.v([[7,1.8],[9.6,1],[7.6,-3.4]],'#d88a80');M.p(7,-6,q.s[4],1,2);
  M.s([[10,2,.9],[8.8,0,.5]],q.s);M.s([[6.4,2.8,.8],[7,.4,.5]],q.s,{h:.6});M.leeren();
}
// Klauen statt Schwert: Pranke an der vorderen Hand, dazu Pfoten
// (Pixel mit s=2 bekommen in fig() keinen dunklen Rand, so bleiben die Krallen fein.)
const WG_KRALLE={ // je Kralle: Pixel [dx, dy] ab der Handmitte, von der Wurzel zur Spitze
  tief:[[[-2,1],[-2,2],[-2,3],[-3,4]],[[0,2],[0,3],[-1,4],[-1,5]],[[2,1],[2,2],[2,3],[1,4]]],
  vor:[[[-2,-1],[-3,-2],[-4,-2],[-5,-2],[-6,-1]],[[-2,0],[-3,0],[-4,0],[-5,0],[-6,0],[-7,1]],[[-2,1],[-3,2],[-4,2],[-5,2],[-6,3]]],
  hoch:[[[-2,-1],[-2,-2],[-2,-3],[-3,-4]],[[0,-2],[0,-3],[-1,-4],[-1,-5]],[[2,-1],[2,-2],[2,-3],[1,-4]]]
};
function wgKlauen(A,M,q,pose,fr,bw){
  const H=bw?bw.h:(POSE[pose]||{}).h,[x,y]=H||[3.4,19.4],sx=12.4,sy=16.4;
  const art=pose==='strike'?'vor':['cast','victory','guard','wind'].includes(pose)?'hoch':'tief';
  // Fell vom Ellbogen bis zur Pranke, mit abstehenden Büscheln
  const ex=H?(sx+x)/2+(y<sy-3?1.2:.4):8.8,ey=H?(sy+y)/2+(y<sy-3?1.4:1.2):19.8,d=Math.hypot(x-ex,y-ey)||1,u=(x-ex)/d,v=(y-ey)/d,s=u<0?-1:1;
  for(const[k,l]of[[0,3],[.4,2.6]]){const a=ex+(x-ex)*k,b=ey+(y-ey)*k;M.s([[a+u,b+v,1.4],[a-v*s*1.6-u,b+u*s*1.6-v,1],[a-v*s*l-u*1.8,b+u*s*l-v*1.8,.5]],q.l,{rand:1,h:.5,bis:q.s})}
  M.s([[ex,ey,1.9],[(ex+x)/2,(ey+y)/2,1.8],[x,y,1.7]],q.m,{rand:1,h:.6,bis:q.o});M.k(x,y,2.1,1.9,q.m,{rand:1,h:.62});
  M.s([[ex-.4,ey-1,.6],[(ex+x)/2,(ey+y)/2-1.2,.5]],q.s[3]);M.leeren();
  const X=Math.round(x),Y=Math.round(y);
  if(M.neu){const[u_,v_]=hfP(x,y);for(const k of WG_KRALLE[art])k.forEach(([a,b],i)=>{if(i)M.neu.ln(u_+k[i-1][0]*1.25,v_+k[i-1][1]*1.25,u_+a*1.25,v_+b*1.25,i<k.length-1?'#efe6d2':'#ffffff')});M.leeren()}
  else for(const k of WG_KRALLE[art])k.forEach(([a,b],i)=>A(X+a,Y+b,1,1,i===0?'#b8a888':i<k.length-1?'#efe6d2':'#ffffff',2));
  // Hinterläufe: Fell am Schienbein, breite Pfoten mit drei kleinen Krallen
  if(pose==='kneel'||pose==='ko')return;
  (bw?bw.lg:LEGS[pose==='run'?'run'+fr:pose==='hurt'?'wind':pose]||LEGS.idle).forEach((L,i)=>{const hb=L[5]||0;const F=i?q.m:q.o,a=L[4];
    M.s([[L[2]+1.6,25.6-hb*.5,1.7],[a+2.6,28.6-hb,1.5]],F,{rand:1,h:i?.6:.42});M.s([[a+3.6,26.4-hb,1],[a+5,28.6-hb,.5]],i?q.l:q.m,{h:.5});M.k(a+1.4,30.2-hb,2.9,1.7,F,{rand:1,h:i?.64:.46});if(i)M.p(a,29-hb,q.s[3],2,1);M.leeren();
    for(let j=0;j<3;j++)A(Math.round(a)-1+j*2,31-Math.round(hb),1,1,i?'#efe6d2':'#b8a888',2)});
}
// Im Kampf: kein Schwert, dafür Klauen; der Schweif wedelt
{const alt=lookOf;lookOf=function(m){const l=alt(m);if(!l.wolfX||!m||m.id!=='kael')return l;
  return{...l,w:{t:'klaue',c:'#fff4dc'},wolfX:{...l.wolfX,klaue:1,wag:Math.floor(now/170)%4}}}}
// Porträt (Ultimate): Wolfsohren und Fänge
{const alt=portMake;portMake=function(o,...r){const G=alt(o,...r);if(!o.wolfX||!G)return G;
  const q=wgFarben(o,o.wolfX.fell),M=hePinsel((x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<64&&y>=0&&y<60)G[y][x]=c},(x,y)=>!!(G[Math.round(y)]&&G[Math.round(y)][Math.round(x)]));
  for(const s of[-1,1]){const X=x=>32+s*x,h=s<0?.62:.5;
    M.v([[X(8),11],[X(20),18],[X(19.4),0]],q.m,{rand:1,h:h+.04,vy:.1});M.v([[X(11.6),11.6],[X(18.2),15.4],[X(18),4.4]],heRamp('#d08078','#5a2030'),{h:.5});
    // Fell in der Muschel und Büschel am Ansatz
    M.s([[X(11),13,1.4],[X(13.4),9.4,1],[X(16.4),6.4,.5]],q.s,{rand:2,h:h});M.s([[X(13.6),14.6,1.3],[X(15.6),11.4,.8],[X(17.4),9.4,.5]],q.l,{rand:2,h:h});
    M.s([[X(7),11.6,1.5],[X(10),13.6,1.3],[X(12),17,.5]],q.o,{rand:2,h:h});M.s([[X(20),18,1.6],[X(20.6),14,1],[X(22.6),10.6,.5]],q.l,{rand:2,h:h});M.ln(X(19),1,X(20),5,q.s[4])}
  return G}}

/* ---------- Effekte ---------- */
// Drei breite Krallenspuren; dir 1 von rechts oben, -1 von links oben
function fxPranke(x,y,col,dir=1,gr=1){eff(380,k=>{const z=Math.min(1,k*3),a=1-Math.max(0,k-.35)/.65;g.save();g.lineCap='round';
  for(const o of[-1,0,1]){const L=17*gr,sx=x+dir*L*.7+o*7*gr,sy=y-L+Math.abs(o)*3,ex=x-dir*L*.7+o*7*gr,ey=y+L-Math.abs(o)*3,qx=sx+(ex-sx)*z,qy=sy+(ey-sy)*z;
    for(const[w,c,al]of[[5*gr,col,.55],[2*gr,'#ffffff',1]]){g.globalAlpha=a*al;g.strokeStyle=c;g.lineWidth=Math.max(.5,w*(1-k*.6));g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo((sx+qx)/2+dir*5*gr,(sy+qy)/2+3,qx,qy);g.stroke()}}
  g.restore()})}
function fxMond(ms,rot){eff(ms,k=>{const a=Math.min(1,k*5,(1-k)*4),r=30,x=96,y=30+22*(1-Math.min(1,k*3));g.save();g.globalAlpha=a*.6;g.fillStyle='#080618';g.fillRect(-40,-40,W+80,H+80);
  const F=rot?['#ff5a4a','#c02a2a','#8a1a22']:['#fff6d0','#f0dca0','#d0b878'];
  g.globalAlpha=a*.16;g.fillStyle=F[0];for(const q of[16,9]){g.beginPath();g.arc(x,y,r+q,0,7);g.fill()}
  g.globalAlpha=a;g.fillStyle=F[1];g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=F[0];g.beginPath();g.arc(x-3,y-3,r-5,0,7);g.fill();g.fillStyle=F[2];for(const[cx,cy,q]of[[-9,-6,5],[8,6,4],[2,-14,3],[-4,12,3]]){g.globalAlpha=a*.45;g.beginPath();g.arc(x+cx,y+cy,q,0,7);g.fill()}
  g.restore()})}
const wgFell=(x,y,n=16)=>burst(x,y,n,['#f0d080','#c89a4a','#ffffff'],{vmax:110,g:80});
// Mehrere Prankenhiebe hintereinander, die Figur holt jedes Mal neu aus
async function wgHiebe(u,t,n,schlag,pause=120){for(let i=0;i<n;i++){if(t.hp<=0)break;
  if(i){u.pose='wind';await anim(70,k=>{u.rot=-.18+.3*k});u.pose='strike';await anim(50,k=>{u.rot=.12-.3*k})}
  const[x,y]=eC(t);await schlag(i,x,y);await sleep(pause)}}

/* ---------- Wolfskünste ---------- */
Object.assign(SK,{
  wolfsprung:{n:'Wolfssprung',mp:7,t:'en',d:'Ein Sprung aus großer Höhe. Durchbricht die Abwehr des Gegners.'},
  wildesblut:{n:'Wildes Blut',mp:6,t:'self',d:'Die Wunden schließen sich. Nimmt auch Gift, Schlaf und Blindheit.'},
  wolfsruf:{n:'Rudelruf',mp:9,t:'party',d:'Der Angriff der Gruppe steigt für 3 Runden. Kämpft Nox mit, beißt er sofort zu.'},
  vollmond:{n:'Vollmond',mp:18,t:'all',d:'Der Mond geht auf, und riesige Pranken treffen alle Gegner.'},
  dickesfell:{n:'Dickes Fell',mp:7,t:'self',d:'Die Abwehr steigt stark, und 3 Runden lang schließen sich Wunden.'},
  rudelwaerme:{n:'Rudelwärme',mp:12,t:'party',d:'Heilt die ganze Gruppe. Nox bekommt doppelt so viel.'},
  menschengestalt:{n:'Rückwandlung',mp:0,t:'self',d:'Kael wird wieder zum Menschen und nimmt die Waffe in die Hand.'}
});
SK.wolfsgestalt.d='Kael wird zum Halbwolf: mehr Angriff und Tempo, Klauen statt Waffe und ein eigenes Menü mit Wolfskünsten.';
const WG_LERN=[['mondklaue',1],['blutrausch',1],['wolfsprung',4],['dickesfell',5],['wildesblut',6],['wolfsruf',8],['rudelwaerme',10],['vollmond',12]];
function wolfsKuenste(m){return WG_LERN.filter(([,l])=>m.lv>=l).map(([k])=>k).concat('menschengestalt')}
Object.assign(NW_PSK,{
  // Verwandlung: Der Mond steigt auf, ein riesiger Wolf erscheint hinter dem Helden und fährt in ihn hinein
  async wolfsgestalt(u){
    ulBuehne(3000,['#080410','#3a1a20','#c07028'],['#4a2818','#120810'],(k,a)=>{ulSternhimmel(a);ulMond(214,72-EASE.o(ulK(k,0,.35))*34,30,a,['#ffe8a8','#e0b45c','#ffb040']);ulBerge('#180a12',28,1.4,a)});
    ulAura(u,'#f0b020',1500);await castP(u,'#f0b020');sfx('blip');
    ulBild(1250,k=>{const[x,y]=pC(u),q=EASE.i(ulK(k,.6,1)),s=1.25*(1-q)+.12;ulWolfskopf(x-14*(1-q),y-26*(1-q),s,.42*Math.sin(Math.min(1,k*1.8)*Math.PI/2),.9*ulA(k,.25,.06),UL_WOLF_GOLD)},1);
    shake(3,700*spdF());await sleep(420);
    for(let i=0;i<7;i++){u.wolfG=i%2?0:1;u.flash=now+70;const[x,y]=pC(u);wgFell(x,y,10);shake(2+i,120);await sleep(150-i*13)}
    const[x,y]=pC(u),[fx_,fy]=pF(u);u.wolfG=1;u.wolfVor={atk:u.st.atk,spd:u.st.spd,def:u.st.def};u.st.atk=Math.round(u.st.atk*1.35);u.st.spd+=4;u.st.def=Math.round(u.st.def*1.1);
    ulBlitz(420,'#fff0c0',.85);ulSaeule(fx_,fy,26,'#ffc040','#c85a10',800,.6);ulWelle(fx_,fy,'#f0b020',200,800);ulRisse(fx_,fy,1200,'#ffa030',9,80);
    sfx('lvl');ulWucht(x,y,11,600,.16);burst(x,y,50,['#f0b020','#5e524a','#ffffff'],{vmin:50,vmax:190});fxWave(x-6,y-6,'#f0d080');fx(x,y-24,'Halbwolf','#f0b020');
    await sleep(800);await uncastP(u);quiet();
    if(!S.flags.wolfG1){S.flags.wolfG1=1;await bmsg(`${u.n}s Augen werden gelb. Krallen brechen aus den Fingern.`,1600)}},
  async menschengestalt(u){await castP(u,'#ffe9a0');const[x,y]=pC(u);wgFell(x,y,24);u.flash=now+120;delete u.wolfG;if(u.wolfVor){Object.assign(u.st,u.wolfVor);delete u.wolfVor}
    fxRing(x,y,'#ffe9a0');sfx('ok');await sleep(400);await uncastP(u);quiet()},
  async mondklaue(u,c){const t=retarget(c.t);if(!t)return;
    await meleeP(u,t,async()=>{await wgHiebe(u,t,3,(i,x,y)=>{fxPranke(x,y,'#f0d080',i%2?-1:1,i===2?1.3:1);wgFell(x,y,10);if(i===2){shake(6,280);zoom(x,y,.14,380)}hurt(t,phys(u,t,.7).d,1,{heavy:i===2})});
      if(t.hp>0&&Math.random()<.5)addSt(t,'gift',1,1)},{jump:1,hold:160});
    quiet();await afterHit(t)},
  async blutrausch(u){const ts=aliveEn();let sum=0;fxMond(1100+ts.length*420,1);await castP(u,'#c0102a');u.cast=0;
    const i=B.pa.indexOf(u),[px,py]=pPos(i);u.run=1;
    for(const t of ts){if(t.hp<=0)continue;const[ex,ey]=eF(t),x0=u.ox||0,y0=u.oy||0,dx=ex+t.s*13+6-(px+12),dy=Math.max(-50,Math.min(50,ey-(py+32)));
      u.run=1;u.pose=null;u.back=dx>x0;await anim(170,k=>{u.ox=x0+(dx-x0)*k;u.oy=y0+(dy-y0)*k-Math.sin(k*Math.PI)*14},EASE.i);u.back=0;u.run=0;u.pose='strike';
      const[x,y]=eC(t),h0=t.hp;fxPranke(x,y,'#ff3a3a',1,1.2);setTimeout(()=>B&&fxPranke(x,y,'#ff8a5a',-1,1),70);burst(x,y,18,['#c0102a','#ff6a5a','#ffffff'],{vmax:130});shake(5,220);hurt(t,phys(u,t,1.05).d,1,{heavy:1});sum+=h0-t.hp;await sleep(190)}
    const x1=u.ox||0,y1=u.oy||0;u.pose=null;u.run=1;u.back=1;await anim(300,k=>{u.ox=x1*(1-k);u.oy=y1*(1-k)-Math.sin(k*Math.PI)*8});u.run=0;u.back=0;u.ox=0;u.oy=0;
    const v=Math.min(u.st.mhp-u.hp,Math.round(sum*.25));if(v>0){u.hp+=v;const[x,y]=pC(u);fxHeal(x,y,'#ff9aa8');healFx(u,v)}
    await sleep(250);quiet();for(const t of ts)await afterHit(t)},
  async wolfsprung(u,c){const t=retarget(c.t);if(!t)return;const[px,py]=pPos(B.pa.indexOf(u)),[ex,ey]=eF(t),dx=ex+t.s*10-(px+12),dy=Math.max(-50,Math.min(50,ey-(py+32)));
    fxDust(px+12,py+32);u.pose='wind';await anim(160,k=>{u.oy=3*k});sfx('blip');u.run=1;u.pose=null;
    await anim(300,k=>{u.ox=dx*.7*k;u.oy=3-230*k},EASE.o);u.run=0;await sleep(180);u.pose='strike';
    await anim(170,k=>{u.ox=dx*(.7+.3*k);u.oy=-200+(dy+200)*k;u.rot=-.5*k},EASE.i);
    const[x,y]=eC(t);fxPranke(x,y,'#f0d080',1,1.6);fxImpact(x,ey-4,'#f0d080',true);fxDust(x-8,ey);fxDust(x+8,ey);wgFell(x,y,26);zoom(x,y,.18,460);shake(9,420);B.flashAll=T0()+60;
    let d=Math.max(1,Math.round(u.st.atk*2*rnd(.92,1.08)-t.st.def*.12));if(t.guard)d=Math.round(d*.7);if(u.sts&&u.sts.blind&&Math.random()<.5)d=0;d=Math.round(d*bufM(u,t));hurt(t,d,1,{heavy:1});
    await sleep(280);u.pose=null;u.run=1;u.back=1;const x0=u.ox,y0=u.oy,r0=u.rot||0;await anim(330,k=>{u.ox=x0*(1-k);u.oy=y0*(1-k)-Math.sin(k*Math.PI)*16;u.rot=r0*(1-k)});u.run=0;u.back=0;u.ox=0;u.oy=0;u.rot=0;
    quiet();await afterHit(t)},
  async wildesblut(u){await castP(u,'#ff8a5a');const[x,y]=pC(u);for(let i=0;i<3;i++){fxRing(x,y,i%2?'#ffd080':'#ff6a4a');wgFell(x,y,8);await sleep(130)}
    const v=Math.min(u.st.mhp-u.hp,Math.round(u.st.mhp*.35+u.lv));if(v>0)u.hp+=v;delete u.sts;fxHeal(x,y,'#ffb08a');healFx(u,Math.max(0,v));await sleep(420);await uncastP(u);quiet()},
  async dickesfell(u){await castP(u,'#d8a850');const[x,y]=pC(u);wgFell(x,y,20);u.flash=now+90;setBuf(u,'def',3);setBuf(u,'quell',3);fx(x,y-20,'Abwehr ↑ Regeneration','#ffd890');sfx('ok');await sleep(550);await uncastP(u);quiet()},
  async rudelwaerme(u){await castP(u,'#ffb060');
    for(const m of alivePa()){const s=stats(m),v=Math.min(s.mhp-m.hp,Math.round((s.mhp*.2+u.lv)*(m.id==='wolf'?2:1)));if(v>0)m.hp+=v;healFx(m,Math.max(0,v));await sleep(90)}
    await sleep(500);await uncastP(u);quiet()},
  async wolfsruf(u){fxMond(1700);await castP(u,'#f0d080');const[x,y]=pC(u);sfx('blip');for(let i=0;i<3;i++){fxWave(x-6,y-6,'#f0d080');shake(2+i,160);await sleep(170)}
    for(const m of alivePa()){const[a,b]=pC(m);setBuf(m,'atk',3);fxRing(a,b,'#f0d080');fx(a,b-20,'Angriff ↑','#ffd080');await sleep(80)}
    await sleep(300);await uncastP(u);quiet();
    const nox=B.pa.find(m=>m.id==='wolf'&&m.hp>0&&!(m.sts&&(m.sts.schlaf||m.sts.fessel))),t=nox&&aliveEn().length?pick(aliveEn()):null;
    if(t){note('Nox folgt dem Ruf!');await meleeP(nox,t,async()=>{const[a,b]=eC(t);fxClaw(a,b,'#d0d0ff');fxSlash(a,b,'#8a84c8',true);const r=phys(nox,t,1);hurt(t,r.d,1,{crit:r.c})});quiet();await afterHit(t)}},
  async vollmond(u){const ts=aliveEn();fxMond(2700);await castP(u,'#fff0c0');await sleep(700);{const[x,y]=pC(u);fxWave(x-6,y-6,'#fff0c0');shake(4,500)}await sleep(450);
    for(let i=0;i<2;i++){fxPranke(92,84,'#f0d080',i?-1:1,3.6);shake(9,300);B.flashAll=T0()+50;for(const t of ts){if(t.hp<=0)continue;const[x,y]=eC(t);wgFell(x,y,14);hurt(t,phys(u,t,.95).d,1,{heavy:1})}await sleep(360)}
    await sleep(250);await uncastP(u);quiet();for(const t of ts)await afterHit(t)}
});
// Einfacher Angriff mit den Klauen: zwei Hiebe, zusammen so stark wie ein Schwerthieb
{const alt=doCmd;doCmd=async function(u,c){
  if(!(u&&u.wolfG&&c&&c.type==='atk'))return alt(u,c);
  B.stepI=B.pa.indexOf(u);const t=retarget(c.t);if(!t)return;note(`${u.n} greift ${eName(t)} an.`);
  const{d,c:cr}=phys(u,t,1),a=Math.floor(d/2);
  await meleeP(u,t,()=>wgHiebe(u,t,2,(i,x,y)=>{fxPranke(x,y,'#f0d080',i?-1:1,cr?1.3:1);wgFell(x,y,8);if(cr&&i)zoom(x,y,.14,380);hurt(t,i?d-a:a,1,{crit:cr&&i===1})},90));
  if(cr)await bmsg('Volltreffer!',500);
  quiet();await afterHit(t)}}
// Auto-Kampf in Wolfsgestalt
{const alt=autoCmd;autoCmd=function(m){
  if(!m.wolfG||(m.lb||0)>=100&&LB[lbId(m)])return alt(m);
  const ks=wolfsKuenste(m),kann=k=>ks.includes(k)&&m.mp>=SK[k].mp,t=aliveEn().sort((a,b)=>a.hp-b.hp)[0];
  if(m.hp<m.st.mhp*.4&&kann('wildesblut'))return{type:'sk',k:'wildesblut',t:m};
  if(alivePa().filter(x=>x.hp<x.st.mhp*.5).length>1&&kann('rudelwaerme'))return{type:'sk',k:'rudelwaerme'};
  if(aliveEn().length>1&&kann('blutrausch'))return{type:'sk',k:'blutrausch'};
  if(kann('mondklaue'))return{type:'sk',k:'mondklaue',t};
  return alt(m)}}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
  'Blutmond':'Blood Moon','Wolfskünste':'Wolf Arts','Krallen':'Claws','Wolfssprung':'Wolf Leap','Wildes Blut':'Wild Blood','Rudelruf':'Pack Call','Vollmond':'Full Moon','Rückwandlung':'Turn Back',
  'Ein Sprung aus großer Höhe. Durchbricht die Abwehr des Gegners.':'A leap from high above. Breaks through the enemy’s defence.',
  'Die Wunden schließen sich. Nimmt auch Gift, Schlaf und Blindheit.':'Wounds close. Also cures poison, sleep and blindness.',
  'Der Angriff der Gruppe steigt für 3 Runden. Kämpft Nox mit, beißt er sofort zu.':'Raises the party’s attack for 3 rounds. If Nox is fighting, he bites at once.',
  'Der Mond geht auf, und riesige Pranken treffen alle Gegner.':'The moon rises, and giant claws strike all enemies.',
  'Nox folgt dem Ruf!':'Nox answers the call!'
});
for(const n of["Kael","Kaela"]){
  I18N_D[`${n} wird wieder zum Menschen und nimmt die Waffe in die Hand.`]=`${n} becomes human again and picks the weapon back up.`;
  I18N_D[`${n} wird zum Halbwolf: mehr Angriff und Tempo, Klauen statt Waffe und ein eigenes Menü mit Wolfskünsten.`]=`${n} becomes a half-wolf: more attack and speed, claws instead of a weapon, and a separate menu of Wolf Arts.`;
  I18N_D[`Neue Technik: Wolfsgestalt. Im Kampf kann sich ${n} in einen Halbwolf verwandeln, kämpft mit Klauen und hat ein eigenes Menü mit Wolfskünsten.`]=`New technique: Wolf Form. In battle ${n} can turn into a half-wolf, fight with claws and use a separate menu of Wolf Arts.`;
}
