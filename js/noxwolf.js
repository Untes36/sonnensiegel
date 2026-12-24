// Sunseal · Nox als Werwolf: das Angebot des Werwolfs, die neue Gestalt, eigene Wolfskünste und die Panik der Gegner
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach techniken.js, vor start.js).
// Kaels eigene Wolfsgestalt steht in nachtwesen.js und wolfsgestalt.js. Nox trägt im Kampf dasselbe Feld m.wolfG.

/* ---------- Zeichnung ---------- */
// Aufrecht, gebeugt und größer als Kael; schaut nach links wie alle Helden. Der Boden liegt bei y=31.
// Von der Ausrüstung bleiben Halsring, Schulterplatte, Stirnplatte und Klingen an den Krallen sichtbar.
const NX_ARM={// naher Arm und ferner Arm: Schulter, Ellbogen, Pranke; dann die Richtung der Krallen
  steh:[[[15,0],[19.4,7.6],[15.4,14]],[-.3,1],[[6,1],[1.4,7],[-1.4,11.4]],[-.5,1]],
  lauf:[[[14,-1],[19,5],[21,11]],[.5,1],[[6,1],[0,4],[-5.4,7]],[-1,.4]],
  hieb:[[[13,0],[5,7],[-6,8.6]],[-1,.25],[[6,1],[1.4,8],[4,13.4]],[-.3,1]],
  hol:[[[14,-1],[20.6,-5],[18,-13]],[-.35,-1],[[6,1],[-1,4],[-5,.6]],[-.8,-.8]],
  ruf:[[[14,-1],[21,2],[22.4,-5]],[.25,-1],[[6,1],[-1.4,4],[-4.4,-2]],[-.4,-1]],
  wehr:[[[15,0],[12,9],[3.4,8]],[-1,-.5],[[6,1],[1.4,9],[-4.4,5]],[-.7,-1]]
};
function nxWerwolf(o,P,pose,fr,sw){
  const M=heBlatt(P),f=heRamp('#332e44','#08060e','#a8a4dc'),d=heRamp('#1c1826','#05040a','#7a76a8'),nah=heRamp('#48425f','#0a0814','#c4c0f0'),b=heRamp('#4a4562','#100c1a','#e0dcf8'),
    ar=o.a&&o.a.t==='wolf'?o.a:{},ac=ar.c?heRamp(ar.c):null,tr=heRamp(ar.trim||'#e0a92c','#4a2010','#fffbe0'),hv=o.h||null,wv=o.w||null,kl=heRamp(wv&&wv.c||'#e8e0cc','#3a3048','#ffffff'),tu=heRamp(ar.tab||'#5a2430'),
    st=pose==='strike',lauf=pose==='run',ruf=pose==='cast'||pose==='victory',hu=pose==='hurt',hol=pose==='wind',knie=pose==='kneel',zu=['hurt','closed','blink'].includes(o.eye),w=sw?.7:0,g=lauf?fr?1:-1:0;
  const fell=(x,y)=>gbZ(x+(y>>1),y>>1)>.76?-.13:gbZ(x-(y>>1),y>>1)<.15?.1:0;
  const kralle=(x,y,[u,v],h)=>{const n=Math.hypot(u,v),a=u/n,c=v/n;for(const e of[-1.9,0,1.9]){const X=x-c*e+a*2.4,Y=y+a*e+c*2.4;M.s([[X,Y,.7],[X+a*2.2,Y+c*2.2,.6],[X+a*4-(c>.5?.5:0),Y+c*4,.5]],h?kl[5]:kl[3]);if(h)M.p(X+a*3.6,Y+c*3.6,'#ffffff')}if(h&&wv&&wv.glow)M.p(x,y,wv.glow,2,1)};
  if(pose==='ko'){// zusammengesunken am Boden
    M.s([[22,28,1.6],[27,29,2],[32,30.4,.7]],f,{h:.5,tx:fell});M.s([[19,26.6,4],[12,25.4,5],[6,26.6,4]],f,{rand:1,h:.52,tx:fell});M.s([[17,29,2],[23,30.6,1.4]],d);
    if(ac){M.k(10,22.6,4.2,2.8,ac,{rand:1,h:.62});M.ln(7,25,13,25,tr[3])}
    for(const[a,c,x,y]of[[12,22,15,18.6],[7,23,8,19.4]])M.s([[a,c,2],[x,y,.5]],f,{rand:1});
    M.v([[3,24],[7,23.4],[7.4,18]],d);M.k(1.6,27,3.8,3.2,f,{rand:1,h:.56});M.s([[0,28,2],[-4,29.4,1.4],[-6,30,.9]],f,{h:.56});M.p(-7,29,'#05040a',2,1);M.ln(-1,26,1,27,'#05040a');M.s([[9,28,1.8],[4,30.6,1.4]],f,{rand:1});kralle(3,30.4,[-1,.1],1);M.leeren();return P}
  const L=st?-3.4:hu?2.6:hol?1.8:lauf?-2:0,Y=(knie?6:0)+(lauf?1:0)+w*.6;
  // Rute
  M.s(ruf?[[19,18+Y,1.7],[25,17+Y,2.6],[28.6,11,2.7],[28,4.6,.7]]:lauf||st?[[19,18+Y,1.7],[25,17,2.5],[30.4,18+g,2.4],[35,16+g,.7]]:[[19,18+Y,1.7],[24.6,20.4+Y*.6,2.6],[29+w,16.4+Y*.6,2.8],[30.6+w*1.5,10+Y*.6,.7]],f,{h:.5,tx:fell});
  if(!ruf)M.s(lauf||st?[[28,17.4,.8],[33,16.4+g,.6]]:[[28,17.6+Y*.6,.9],[29.8+w,12.4+Y*.6,.6]],b,{h:.6});
  // Beine mit Sprunggelenk: [Hüfte, Knie, Ferse, Pfote]
  const bein=(p,q,n)=>{const[[a,c],[e,i],[k,l],[x,y]]=p;M.s([[a,c,n?4.4:3.8],[(a+e)/2,(c+i)/2,3.6],[e,i,2.5]],q,{rand:n?1:0,h:.52,tx:fell});M.s([[e,i,2.3],[k,l,1.5]],q,{h:.5});M.s([[k,l,1.5],[x+1,y,1.5]],q,{h:.54});M.k(x,y+.3,2.8,1.4,q,{h:.6});for(const j of[-2.6,-.6,1.4])M.p(x+j,31,n?kl[5]:kl[2])};
  const F=lauf?(g>0?[[12,19],[5,22],[5,27],[0,30]]:[[13,19],[13,25],[19,27],[18,30]]):st?[[11,20],[3,22.6],[3.4,27.4],[-1,30.2]]:knie?[[11,24],[4,25],[6.6,28.4],[2.4,30.4]]:[[11,19],[5.4,23.4],[8.4,27.4],[4.4,30.2]],
    N=lauf?(g>0?[[16,19],[16,25],[22.4,26.4],[22,30]]:[[15,19],[8,23],[9,27.4],[4,30.2]]):st?[[16,20],[15.4,25.6],[21,27.4],[18,30.4]]:knie?[[16,24],[12,28.6],[18,29.6],[14,30.6]]:[[16,19],[12.4,24.4],[17,27.6],[13.4,30.4]];
  bein(F,d);
  const A=NX_ARM[st?'hieb':hol?'hol':ruf?'ruf':lauf?'lauf':pose==='guard'?'wehr':'steh'],arm=(p,r,q,n)=>{const[s,e,h]=p;M.s([[...s,n?3.6:3],[(s[0]+e[0])/2,(s[1]+e[1])/2,n?3:2.5],[...e,2.2]],q,{rand:n?1:0,h:n?.56:.46,tx:fell});M.s([[...e,2.4],[(e[0]+h[0])/2,(e[1]+h[1])/2,2.4],[...h,2]],q,{rand:n?1:0,h:n?.58:.46,tx:fell});
    if(n)M.s([[e[0]+1,e[1]-.4,1.6],[e[0]+3.4,e[1]+(h[1]<e[1]?2:-1.4),.5]],q,{rand:1,h:.6});M.k(...h,2.9,2.6,q,{rand:n?1:0,h:n?.62:.48});kralle(...h,r,n)};
  M.ruck(L,Y);arm(A[2],A[3],d,0);M.ruck();
  bein(N,f,1);
  // Rumpf: schmale Hüfte, gewaltiger Brustkorb, krummer Rücken
  M.s([[15.4,18+Y,4.2],[14.4+L*.4,12+Y,4.6],[12.4+L*.8,5+Y,6.2],[11+L,.4+Y,6]],f,{rand:1,h:.52,tx:fell});
  M.s([[6.6+L,1+Y,1.4],[7.6+L*.8,6+Y,1.8],[10.6+L*.4,12+Y,1.5],[12,16+Y,.8]],b,{h:.5,tx:fell});for(const y of[7.4,10,12.6])M.ln(8+L*.6+(y-7)*.4,y+Y,11.4+L*.5+(y-7)*.3,y+.6+Y,b[1]);
  // zerrissenes Tuch der alten Schabracke, vom Geschirr gehalten
  M.v([[10.6,16+Y],[19.8,16.4+Y],[20.4,22.4+Y],[18,20.8+Y],[16.4,25+Y],[14.4,21.6+Y],[12,24+Y],[11,20.4+Y]],tu,{rand:1,h:.6});M.ln(10.6,16.4+Y,19.6,16.8+Y,tr[3]);M.p(13,16+Y,tr[5],2,2);
  M.ruck(L,Y);
  // Mähne über Nacken und Rücken
  for(const[a,c,x,y]of[[16.6,8,22,8.6],[16.6,4,22.6,2.6],[15.4,0,21,-4],[13,-4,18.4,-9.6]])M.s([[a-2,c+1,2.6],[(a+x)/2,(c+y)/2+.4,1.9],[x+w*.6,y,.5]],f,{rand:1,h:.5,tx:fell,bis:b});
  if(ac){M.s([[8,3,.7],[13,8,.8],[18.4,11,.7]],'#4a2e1c')}
  // Kopf
  const hx=st?-1.6:hu?1:0,hy=st?3:hu?1.6:ruf?-1.6:hol?1:0;M.ruck(L+hx,Y+hy);
  for(const[a,c,x,y]of[[10.6,-5,14,3],[8.6,-3,8.8,5],[6.4,-2,3.6,3.6]])M.s([[a,c,2.8],[(a+x)/2,(c+y)/2,2.3],[x,y,.6]],f,{rand:1,h:.5,tx:fell});
  if(ac){M.s([[3,2.4,1.1],[7.4,4.8,1.6],[13,2.6,1.2]],ac,{rand:1,h:.62});M.s([[3.2,4,.6],[7.4,6.4,.6],[13,4.2,.6]],tr,{h:.6});if(ar.mond){M.p(6,5,tr[6],2,2);M.p(7,5,ac[1])}else M.p(6,5,ar.glow||tr[6],2,2)}
  M.v([[8.6,-9],[12.4,-7.6],[14,-16.4]],d);
  M.k(7,-6.6,4.5,4,f,{rand:1,h:.56,tx:fell});
  if(ruf){M.v([[1,-6.6],[5,-4],[-1.4,-12],[-3,-11]],'#5a1420');M.s([[4.6,-8.6,2.6],[1.6,-12.4,1.8],[0,-15.4,1.2]],f,{rand:1,h:.58});M.s([[4.4,-4.4,1.6],[.4,-7,1.1],[-2,-9.6,.7]],b,{h:.46});M.p(-1,-17,'#05040a',2,2);for(const[x,y]of[[0,-12],[1,-10],[-1,-10],[1,-7]])M.p(x,y,'#ffffff')}
  else{const o_=st?3.4:.9;M.v([[-3.6,-2.8],[4,-3.6],[3,-.6+o_],[-2.4,-.4+o_]],'#5a1420');M.s([[4.6,-1.8+o_*.5,1.5],[1,-.6+o_,1.1],[-2.2,-.6+o_,.7]],b,{h:.48});
    M.s([[5,-5.6,2.7],[1,-4.6,2],[-2.8,-3.9,1.4]],f,{rand:1,h:.6});M.ln(3.4,-7.4,-2,-5.6,b[4]);M.p(-5,-5,'#05040a',2,2);M.p(-5,-5,'#7a78a0');for(const x of[-3,-1,1,3])M.p(x,-2,'#ffffff',1,x===-3||x===1?2:1);if(st)for(const x of[-1,1])M.p(x,o_-2,'#ffffff')}
  // Auge, Braue, Ohr
  M.s([[4,-9.4,1],[7,-9.2,1]],d,{h:.6});if(zu)M.ln(4,-7,7,-7,'#05040a');else{M.p(4,-8,'#05040a',4,3);M.p(4,-7,'#ffb428',3,1);M.p(4,-7,'#fff0a0');M.p(5,-6,'#ff8a20',1,1)}
  M.v([[6,-9.4],[11,-8.8],[8.8,-18.4]],f,{rand:1,h:.64});M.v([[7.4,-10],[9.6,-9.8],[8.8,-15]],'#6a3a4a');
  if(hv){const c=heRamp(hv.c||'#b8bcc8');M.v([[2.6,-9],[5.6,-11.6],[9,-10.6],[6,-8.8]],c,{rand:1,h:.66});M.s([[2.4,-7.6,.7],[0,-6.4,.6]],c,{h:.64});M.p(5,-11,hv.glow||'#ffe07a',2,1);
    if(hv.mond){M.p(4,-15,hv.mond,1,3);M.p(5,-13,hv.mond,2,1);M.p(7,-15,hv.mond,1,3)}if(hv.geweih){const q=heRamp(hv.geweih);for(const s of[0,4])M.s([[4+s,-11,.7],[2.6+s*1.6,-15,.7],[1+s*2.2,-18,.5]],q,{rand:1})}}
  M.ruck(L,Y);
  // naher Arm mit Schulterplatte
  arm(A[0],A[1],nah,1);const[sx,sy]=A[0][0];
  if(ac){M.k(sx+.4,sy-.6,4.4,3.6,ac,{rand:1,h:.62});M.s([[sx-3.6,sy+1.6,.7],[sx+.4,sy+3,.7],[sx+4.4,sy+1.4,.7]],tr,{h:.6});M.p(sx-1.6,sy-3,ac[6],2,1);M.p(sx,sy,ar.glow||tr[5],2,2);
    if(ar.blatt){const l=heRamp('#4a8a3a');for(const e of[-2,1,4])M.s([[sx+e,sy-3.4,1],[sx+e+1.4,sy-6,.5]],l,{rand:1,h:.62})}if(ar.mond)M.p(sx+1,sy-1,ac[1],1,2);if(ar.k)for(const e of[-1,2])M.s([[sx+e,sy-3.4,1.1],[sx+e+1.4,sy-7,.5]],tr,{rand:1})}
  M.leeren();return P}
// Der Werwolf ist groß: Im Kampf steht er einen Schritt vor der Reihe, damit er niemanden verdeckt
{const alt=pPos;pPos=function(i){const p=alt(i),m=B.pa[i];if(m&&m.id==='wolf'&&m.wolfVor)p[0]-=42;return p}}
{const alt=HELD.wolf;HELD.wolf=function(o,A,P,pose,fr,sw){return o.werwolf?nxWerwolf(o,P,pose,fr,sw):alt(o,A,P,pose,fr,sw)}}
{const alt=lookOf;lookOf=function(m){const l=alt(m);return m&&m.id==='wolf'&&m.wolfG?{...l,werwolf:1}:l}}

/* ---------- Wolfskünste ---------- */
Object.assign(SK,{
  werwolfgestalt:{n:'Werwolfgestalt',kurz:'Werwolf',mp:6,t:'self',d:'Nox richtet sich auf und wird zum Werwolf: viel mehr Angriff und eigene Wolfskünste.'},
  panzerriss:{n:'Panzerriss',mp:6,t:'en',d:'Zwei Hiebe reißen die Deckung auf. Der Gegner nimmt 3 Runden lang mehr Schaden.'},
  blutmahl:{n:'Blutmahl',mp:8,t:'en',d:'Ein tiefer Biss. Ein Teil des Schadens heilt Nox und nimmt, was ihn schwächt.'},
  knochenbrecher:{n:'Knochenbrecher',mp:10,t:'en',d:'Nox schmettert den Gegner zu Boden. Gewöhnliche Gegner taumeln manchmal.'},
  waechterfell:{n:'Wächterblut',mp:9,t:'party',d:'Nox stellt sich vor die Gruppe. Die Abwehr aller steigt für 3 Runden.'},
  schattenhatz:{n:'Schattenhatz',mp:13,t:'all',d:'Nox jagt durch die Schatten und trifft jeden Gegner aus dem Dunkeln.'},
  mondsturz:{n:'Mondsturz',mp:17,t:'en',d:'Ein Sprung bis vor den Mond. Der Aufprall durchbricht fast jede Abwehr.'},
  vierpfoten:{n:'Rückwandlung',mp:0,t:'self',d:'Nox lässt sich wieder auf alle vier Pfoten fallen.'}
});
SK_ART.heilung.push('blutmahl');SK_ART.hilfe.push('werwolfgestalt','waechterfell','vierpfoten');
const NX_LERN=[['panzerriss',1],['blutmahl',3],['knochenbrecher',5],['waechterfell',7],['schattenhatz',9],['mondsturz',13]];
{const alt=wolfsKuenste;wolfsKuenste=m=>m.id==='wolf'?NX_LERN.filter(([,l])=>m.lv>=l).map(([k])=>k).concat('vierpfoten'):alt(m)}
{const alt=skillsOf;skillsOf=function(m){const ks=alt(m);if(m&&m.id==='wolf'&&!m.wolfG&&S&&S.flags&&S.flags.noxWerwolf)ks.push('werwolfgestalt');return ks}}
const NX_BLUT=.6,NX_BLUT_MAX=.35,NX_TAUMEL=.35;
const nxHieb=(u,t,m,durch)=>{let d=u.st.atk*m*rnd(.92,1.08)-t.st.def*durch;if(t.guard)d*=.6;if(u.sts&&u.sts.blind&&Math.random()<.5)return 0;return Math.max(1,Math.round(d*bufM(u,t)*rsKraft(u)))};
function nxMensch(u){delete u.wolfG;if(u.wolfVor){Object.assign(u.st,u.wolfVor);delete u.wolfVor}}
Object.assign(NW_PSK,{
  // Verwandlung: Der Mond geht auf, hinter Nox richtet sich ein riesiger Schatten auf und fährt in ihn hinein
  async werwolfgestalt(u){
    ulBuehne(3000,['#04040f','#16164a','#5a4a98'],['#1e1c48','#06060f'],(k,a)=>{ulSternhimmel(a);ulMond(214,74-EASE.o(ulK(k,0,.35))*36,32,a,['#f0f2ff','#c4cae8','#a0a8ff']);ulBerge('#0a0a24',28,1.4,a)});
    ulAura(u,'#a89cff',1500);await castP(u,'#a89cff');sfx('blip');
    ulBild(1250,k=>{const[x,y]=pC(u),q=EASE.i(ulK(k,.6,1)),s=1.35*(1-q)+.12;ulWolfskopf(x-14*(1-q),y-28*(1-q),s,.45*Math.sin(Math.min(1,k*1.8)*Math.PI/2),.92*ulA(k,.25,.06))},1);
    shake(3,700*spdF());await sleep(420);
    for(let i=0;i<7;i++){u.wolfG=i%2?0:1;u.flash=now+70;const[x,y]=pC(u);burst(x,y,10,['#4a4562','#a89cff','#ffffff'],{vmax:110,g:80});shake(2+i,120);await sleep(150-i*13)}
    const[x,y]=pC(u),[a,b]=pF(u);u.wolfG=1;u.wolfVor={atk:u.st.atk,spd:u.st.spd,def:u.st.def};u.st.atk=Math.round(u.st.atk*1.35);u.st.def=Math.round(u.st.def*1.15);u.st.spd+=2;
    ulBlitz(420,'#e0dcff',.85);ulSaeule(a,b,28,'#a89cff','#3a2a90',800,.6);ulWelle(a,b,'#a89cff',210,800);ulRisse(a,b,1200,'#8a7aff',9,80);
    sfx('lvl');ulWucht(x,y,13,650,.16);burst(x,y,50,['#a89cff','#332e44','#ffffff'],{vmin:50,vmax:190});fx(x,y-34,'Werwolf','#c8c0ff');
    await sleep(800);await uncastP(u);quiet();
    if(!S.flags.noxWolf1){S.flags.noxWolf1=1;await bmsg('Nox richtet sich auf. Er ist größer als jeder Mensch.',1600)}},
  async vierpfoten(u){await castP(u,'#c8c0ff');const[x,y]=pC(u);burst(x,y,24,['#4a4562','#a89cff','#ffffff'],{vmax:110,g:80});u.flash=now+120;nxMensch(u);fxRing(x,y,'#c8c0ff');sfx('ok');await sleep(400);await uncastP(u);quiet()},
  async panzerriss(u,c){const t=retarget(c.t);if(!t)return;
    await meleeP(u,t,async()=>{await wgHiebe(u,t,2,()=>hurt(t,phys(u,t,.85).d,1,{heavy:1}),130);
      if(t.hp>0){const[x,y]=eC(t);setBuf(t,'mark',3);fx(x,y-t.s*10-8,'Deckung ↓','#ffb070')}},{jump:1,hold:160});
    quiet();await afterHit(t)},
  async blutmahl(u,c){const t=retarget(c.t);if(!t)return;let v=0;
    await meleeP(u,t,async()=>{const h=t.hp;hurt(t,phys(u,t,1.5).d,1,{heavy:1});v=Math.round(Math.min((h-t.hp)*NX_BLUT,u.st.mhp*NX_BLUT_MAX))},{hold:260});
    if(v>0){v=Math.min(v,u.st.mhp-u.hp);u.hp+=v;delete u.sts;if(u.buf){delete u.buf.schwach;delete u.buf.mark}healFx(u,v);await sleep(420)}
    quiet();await afterHit(t)},
  async knochenbrecher(u,c){const t=retarget(c.t);if(!t)return;
    await meleeP(u,t,async()=>{const d=nxHieb(u,t,2.1,.35);hurt(t,d,1,{heavy:1});if(d>0){ulWucht(...eC(t),10,500,.15);if(t.hp>0&&!t.d.boss&&Math.random()<NX_TAUMEL){t.taumel=1;const[x,y]=eC(t);fx(x,y-t.s*10-8,'Taumelt','#ffe07a')}}},{jump:1,hold:260});
    quiet();await afterHit(t)},
  async waechterfell(u){await castP(u,'#a89cff');for(const m of alivePa()){const[x,y]=pC(m);setBuf(m,'def',3);fx(x,y-20,'Abwehr ↑','#c8c0ff');await sleep(90)}sfx('heal');await sleep(600);await uncastP(u);quiet()},
  async schattenhatz(u){const ts=aliveEn(),[px,py]=pPos(B.pa.indexOf(u));u.pose='wind';await sleep(420);
    for(const t of ts){if(t.hp<=0)continue;const[ex,ey]=eF(t);
      // im Schatten verschwinden, neben dem Gegner wieder auftauchen
      tkWolke(...pC(u),20,['#05040f','#1c1838','#5a4a98'],520,8);await anim(110,k=>{u.oy=(u.oy||0)+k*3});
      u.ox=ex+t.s*13+8-(px+12);u.oy=Math.max(-50,Math.min(50,ey-(py+32)));u.pose='strike';hurt(t,phys(u,t,1.15).d,1,{heavy:1});await sleep(230);u.pose='wind'}
    tkWolke(...pC(u),20,['#05040f','#1c1838','#5a4a98'],520,8);u.ox=0;u.oy=0;u.pose=null;tkWolke(...pC(u),20,['#05040f','#1c1838','#5a4a98'],520,8);await sleep(350);quiet();for(const t of ts)await afterHit(t)},
  async mondsturz(u,c){const t=retarget(c.t);if(!t)return;const[px,py]=pPos(B.pa.indexOf(u)),[ex,ey]=eF(t),dx=ex+t.s*10-(px+12),dy=Math.max(-50,Math.min(50,ey-(py+32)));
    u.pose='wind';await anim(200,k=>{u.oy=3*k});sfx('blip');fxDust(px+12,py+32);await anim(300,k=>{u.ox=dx*.6*k;u.oy=3-230*k},EASE.o);await sleep(420);u.pose='strike';
    await anim(170,k=>{u.ox=dx*(.6+.4*k);u.oy=-220+(dy+220)*k;u.rot=-.5*k},EASE.i);u.rot=0;
    hurt(t,nxHieb(u,t,3.1,.1),1,{heavy:1,crit:1});fxDust(ex-10,ey);fxDust(ex+10,ey);await sleep(420);
    u.pose=null;u.run=1;u.back=1;const x0=u.ox,y0=u.oy;await anim(330,k=>{u.ox=x0*(1-k);u.oy=y0*(1-k)-Math.sin(k*Math.PI)*16});u.run=0;u.back=0;u.ox=0;u.oy=0;quiet();await afterHit(t)}
});
// Bilder dazu; Bausteine und Aufbau stehen in techniken.js
const NX_F=['#8a7aff','#e8e4ff','#3a2a90'];
Object.assign(TK,{
  panzerriss:{anlauf:z=>tkMit(z.u,'#a89cff',760),trifft(t,x,y,n){tkKralle(x,y,1.3+t.s*.1,n?'#ffb070':'#a89cff',n?-1:1,520);tkSplitter(x,y,12,['#b8bcc8','#6a7088','#ffffff'],1);tkStern(x,y,28,n?'#ffc080':'#c8c0ff',7,340)}},
  blutmahl:{anlauf:z=>tkMit(z.u,'#ff4a5a',700),trifft(t,x,y){tkGrund('#28040c',.5,900);tkMaul(x,y,1.35+t.s*.12,'#c0203a',560);tkSpaeter(150,()=>{tkStern(x,y,32,'#ff6a7a',8,380);tkFunken(x,y,24,['#c0102a','#ff6a7a','#ffffff'],{vmax:140,g:120})})},heilt:(m,x,y)=>tkHeilung(x,y,'#ff7a8a','#ffe0e0')},
  knochenbrecher:{anlauf:z=>tkMit(z.u,'#ffe07a',760),trifft(t,x,y){const f=eF(t)[1];ulRisse(x,f,1000,'#ffd080',9,70+t.s*10);ulWelle(x,f,'#ffd080',120,600);tkKralle(x,y,1.5+t.s*.1,'#ffe0a0',1,520);tkSplitter(x,f-6,20,['#5a4a40','#8a7a68','#d8c8a8'],1.2);tkStern(x,y,40,'#ffe07a',9,420)}},
  waechterfell:{col:'#a89cff',z:6,vor(z){const[x,y]=pC(z.u);tkGrund('#0a0a2c',.5,1500);for(let i=0;i<3;i++)tkRing(x-8,y-14,120,'#a89cff',760,1,3,i*140);
    tkReihe(alivePa(),110,m=>{const[a,b]=pC(m);tkSchild(a,b,['#3a3466','#c8c0ff','#1c1838'],()=>tkPfote(0,1,1.5,'#e8e4ff',g.globalAlpha),1050)});return 300}},
  schattenhatz:{start(){tkGrund('#03020c',.72,2600)},trifft(t,x,y,n){tkWolke(x+t.s*10,y,16+t.s*3,['#05040f','#1c1838','#5a4a98'],620,8);tkKralle(x,y,1.35+t.s*.1,n%2?'#c8c0ff':'#8a7aff',n%2?-1:1,520);tkHieb(x,y,n%2?.5:-.5,44,'#a89cff',4,380,60);tkFunken(x,y,18,NX_F,{vmax:150,g:40})}},
  mondsturz:{start(z){tkGrund('#04041a',.7,2100);tkBild(2000,k=>{const a=ulA(k,.15,.2);ulMond(150,34,22+EASE.o(ulK(k,0,.4))*12,a,['#f0f2ff','#c4cae8','#a0a8ff'])},{hinten:1})},
    trifft(t,x,y){const f=eF(t)[1];ulBlitz(300,'#e0dcff',.7);ulSaeule(x,f-2,16+t.s*4,'#c8c0ff','#4a3ab0',640,.7);ulRisse(x,f,1300,'#a89cff',12,120);ulWelle(x,f,'#a89cff',190,800);tkKralle(x,y,1.8+t.s*.1,'#e8e4ff',1,600);tkSplitter(x,f-6,28,['#2c2838','#8a84d8','#ffffff'],1.4);tkStern(x,y,50,'#c8c0ff',12,520);ulWucht(x,y,15,700,.18)}}
});
// Auto-Kampf
{const alt=autoCmd;autoCmd=function(m){
  if(m.id!=='wolf'||!m.wolfG||(m.lb||0)>=100&&LB[lbId(m)])return alt(m);
  const c=alt(m);if(c.type!=='atk')return c;
  const ks=wolfsKuenste(m),kann=k=>ks.includes(k)&&m.mp>=SK[k].mp,t=c.t;
  if(m.hp<m.st.mhp*.5&&kann('blutmahl'))return{type:'sk',k:'blutmahl',t};
  if(aliveEn().length>1&&kann('schattenhatz'))return{type:'sk',k:'schattenhatz'};
  if(!(t.buf&&t.buf.mark)&&kann('panzerriss'))return{type:'sk',k:'panzerriss',t};
  return kann('knochenbrecher')?{type:'sk',k:'knochenbrecher',t}:c}}
// Wer den Kampf verlässt, kommt als Wolf auf vier Pfoten zurück
{const alt=doSwap;doSwap=async function(u,r){await alt(u,r);if(u.id==='wolf'&&!B.pa.includes(u)){delete u.wolfG;delete u.wolfVor}}}

/* ---------- Panik ---------- */
// Kämpfen Nox und Kael oder Kaela zugleich verwandelt, schlagen die Gegner in Panik um sich: stärker, zäher und schneller.
// So bleibt das Paar gefährlich, wird aber nicht zu stark (David). Verwandelt sich einer zurück oder fällt er, legt sich die Panik.
// Gemessen mit Probekämpfen: Zu zweit verwandelt ist man etwa so stark wie Kaels Wolfsgestalt allein, die Kämpfe sind nur wilder.
// Abwehr allein ändert bei hohem Angriff wenig, darum lässt haut zusätzlich nur einen Teil des Schadens durch.
// Auf Schwer und Alptraum schlagen Gegner schon von sich aus so hart zu, dass die Panik dort weniger Angriff dazugibt.
const PANIK={def:1.35,spd:4,haut:.75},PANIK_ANGRIFF=[1.33,1.33,1.22,1.12];
{const alt=bufM;bufM=function(u,t,mag){return alt(u,t,mag)*(t.panik?PANIK.haut:1)}}
const kaelTier=m=>!!(m.wolfG||m.vampG);// auch als Vampir
const panikAn=()=>{const k=B.pa.find(m=>m.id==='kael'),n=B.pa.find(m=>m.id==='wolf');return!!(k&&n&&k.hp>0&&n.hp>0&&kaelTier(k)&&n.wolfG)};
function panikGeben(e){const p={};for(const s of['atk','mag','def'])p[s]=Math.round(e.st[s]*((s==='def'?PANIK.def:PANIK_ANGRIFF[S.diff??1])-1));p.spd=PANIK.spd;for(const s in p)e.st[s]+=p[s];e.panik=p}
function panikNehmen(e){for(const s in e.panik)e.st[s]-=e.panik[s];delete e.panik}
async function panikPruefen(){
  if(!B||B.wa)return;// Kämpft ein Wächter, bleibt alles, wie es ist
  const an=panikAn(),l=aliveEn().filter(e=>an?!e.panik:e.panik);if(!l.length)return;
  for(const e of l){if(!an){panikNehmen(e);continue}
    panikGeben(e);const[x,y]=eC(e);e.jit=T0()+700;fx(x,y-e.s*10-8,'Panik!','#ffd050');fxRing(x,y,'#ffd050')}
  updPanel();if(an){sfx('hit');shake(4,400)}
  await bmsg(an?'Zwei Bestien! Die Gegner geraten in Panik: Angriff, Abwehr und Tempo steigen.':'Die Panik legt sich.',an?1900:900);quiet()}
{const alt=phaseCheck;phaseCheck=async function(){await alt();await panikPruefen()}}
// Schweißtropfen über Gegnern in Panik
{const alt=stVis;stVis=function(u,cx,ty){alt(u,cx,ty);if(!u.panik||u.hp<=0)return;
  for(let i=0;i<3;i++){const k=(now/900+i/3+u.x*.01)%1,s=i%2?1:-1,x=Math.round(cx+s*(5+i*2+k*7)*Math.sqrt(u.s)),y=Math.round(ty+4-Math.sin(k*Math.PI)*9);g.globalAlpha=Math.min(1,(1-k)*2.4);g.fillStyle='#1c3a78';g.fillRect(x-1,y-1,4,5);g.fillStyle='#8ad8ff';g.fillRect(x,y,2,3);g.fillStyle='#ffffff';g.fillRect(x,y,1,1)}g.globalAlpha=1}}

/* ---------- Das Angebot ---------- */
// Zwei getrennte Angebote (David): Egal, was Kael für sich entscheidet, der Werwolf fragt gleich danach auch nach Nox.
// Ist über Kael schon entschieden (alter Spielstand, Vampir, dreimal Nein), kommt er allein für Nox. Nox behält die Gestalt für immer.
const nxOffen=()=>!!S&&has('wolf')&&!rwTot()&&!S.flags.noxWerwolf&&(S.flags.noxNein||0)<NW_ANGEBOT_MAX;
const nxAngebotOk=()=>nxOffen()&&mode==='walk'&&isNight()&&OUTDOOR.has(S.map)&&!S.flags.route&&!S.flags.endB&&!!(S.flags.halbwolf||S.flags.wolfNein||S.flags.vampir)
  &&S.flags.wolfAngN!==nachtNr()&&S.flags.vampAngN!==nachtNr()&&((S.nxS=(S.nxS||0)+1)>=NW_ANGEBOT_SICHER||Math.random()<NW_ANGEBOT_P);
async function nxAngebot(gleich){
  const f=S.flags,W=t=>say('Werwolf',t),N=t=>say('Nox',t),zweit=(f.noxNein||0)>0;f.wolfAngN=nachtNr();S.nxS=0;
  if(gleich)await Nar('Der Werwolf geht nicht. Er geht in die Hocke und sieht Nox an.');
  else if(!f.halbwolf&&!f.wolfNein)await Nar('Zwischen den Bäumen leuchten zwei gelbe Augen. Ein Werwolf tritt ins Mondlicht. Er sieht an Kael vorbei, zu Nox.');
  else await Nar('Wieder diese gelben Augen am Waldrand. Diesmal sehen sie nicht Kael an, sondern Nox.');
  if(!zweit){
    await W('Du, Kleiner. In dir schläft es schon. Ein alter Tropfen, den dir niemand erklärt hat.');
    await N('*legt den Kopf schief und schnuppert*');
    await W('Trink, und er wacht auf. Dann stehst du im Kampf auf zwei Beinen, so wie ich.');
    await W('Aber merkt euch eins: Vor einem Wolf laufen sie weg. Vor zweien geraten sie in Panik. Und wer in Panik ist, schlägt härter zu.');
    if(has('lyra'))await Ly('Er kann nicht für sich sprechen, Kael. Also sieh ihn dir wenigstens genau an.');
    if(has('brann'))await Br('Der frisst mir jetzt schon die Stiefel. Wie groß soll der denn noch werden?');
  }else await W('Der Kleine hat es sich überlegt, glaube ich. Und du?');
  const r=await ask('Darf Nox vom Blut trinken?',['Nox trinken lassen','Ablehnen'],'Werwolf');
  if(r===0){f.noxWerwolf=1;
    await Nar('Nox leckt das Blut von der Pranke. Sein Fell stellt sich auf. Sein Schatten im Mondlicht steht für einen Moment auf zwei Beinen.');
    await N('*heult, tiefer als je zuvor*');
    await K('Gut so, Nox. Du bist immer noch meiner.');
    await W('Er war nie deiner, {Kleiner|Kleine}. Er ist nur geblieben.');
    await Nar('Nox lernt die Werwolfgestalt. Im Kampf kann er sich verwandeln und bekommt ein eigenes Menü mit Wolfskünsten.');
    await Nar('Sind Nox und Kael zugleich verwandelt, geraten die Gegner in Panik. Dann steigen ihr Angriff, ihre Abwehr und ihr Tempo.');
  }else{f.noxNein=(f.noxNein||0)+1;
    await K('Nein. Nox bleibt, wie er ist.');await N('*setzt sich auf Kaels Fuß*');
    await W(f.noxNein>=NW_ANGEBOT_MAX?'Dann bleibt er ein Wolf. Das ist nichts Schlechtes.':'Er weiß jetzt, wie es riecht. Ich frage ein andermal.')}
  await Nar('Der Werwolf verschwindet zwischen den Bäumen, so lautlos, wie er kam.');
  save();return true}
{const alt=nwAngebot;nwAngebot=async function(){const r=await alt();if(nxOffen())await nxAngebot(1);return r}}
// Den Besuch nur für Nox löst nwNacht in vampir.js aus

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
  'Werwolfgestalt':'Werewolf Form','Panzerriss':'Armor Rend','Blutmahl':'Blood Meal','Knochenbrecher':'Bone Breaker','Wächterblut':'Guardian Blood','Schattenhatz':'Shadow Chase','Mondsturz':'Moonfall',
  'Nox richtet sich auf und wird zum Werwolf: viel mehr Angriff und eigene Wolfskünste.':'Nox rises up and becomes a werewolf: far more attack and his own Wolf Arts.',
  'Zwei Hiebe reißen die Deckung auf. Der Gegner nimmt 3 Runden lang mehr Schaden.':'Two blows tear the enemy’s guard open. It takes more damage for 3 rounds.',
  'Ein tiefer Biss. Ein Teil des Schadens heilt Nox und nimmt, was ihn schwächt.':'A deep bite. Part of the damage heals Nox and cures whatever weakens him.',
  'Nox schmettert den Gegner zu Boden. Gewöhnliche Gegner taumeln manchmal.':'Nox slams the enemy into the ground. Ordinary enemies are sometimes staggered.',
  'Nox stellt sich vor die Gruppe. Die Abwehr aller steigt für 3 Runden.':'Nox stands in front of the party. Everyone’s defense rises for 3 rounds.',
  'Nox jagt durch die Schatten und trifft jeden Gegner aus dem Dunkeln.':'Nox hunts through the shadows and strikes every enemy from the dark.',
  'Ein Sprung bis vor den Mond. Der Aufprall durchbricht fast jede Abwehr.':'A leap up to the moon. The impact breaks through almost any defense.',
  'Nox lässt sich wieder auf alle vier Pfoten fallen.':'Nox drops back onto all four paws.',
  'Nox richtet sich auf. Er ist größer als jeder Mensch.':'Nox rises up. He is taller than any human.',
  'Deckung ↓':'Guard ↓','Taumelt':'Staggered','Panik':'Panic','Panik!':'Panic!',
  'Zwei Bestien! Die Gegner geraten in Panik: Angriff, Abwehr und Tempo steigen.':'Two beasts! The enemies panic: their attack, defense and speed rise.','Die Panik legt sich.':'The panic fades.',
  'Der Werwolf geht nicht. Er geht in die Hocke und sieht Nox an.':'The werewolf does not leave. He crouches down and looks at Nox.',
  'Du, Kleiner. In dir schläft es schon. Ein alter Tropfen, den dir niemand erklärt hat.':'You, little one. It already sleeps inside you. An old drop that no one ever explained to you.',
  '*legt den Kopf schief und schnuppert*':'*tilts his head and sniffs*',
  'Trink, und er wacht auf. Dann stehst du im Kampf auf zwei Beinen, so wie ich.':'Drink, and it wakes. Then you will stand on two legs in battle, as I do.',
  'Aber merkt euch eins: Vor einem Wolf laufen sie weg. Vor zweien geraten sie in Panik. Und wer in Panik ist, schlägt härter zu.':'But remember one thing: from one wolf, they run. From two, they panic. And those who panic hit harder.',
  'Der frisst mir jetzt schon die Stiefel. Wie groß soll der denn noch werden?':'He already eats my boots. How much bigger is he supposed to get?',
  'Der Kleine hat es sich überlegt, glaube ich. Und du?':'I think the little one has made up his mind. Have you?',
  'Darf Nox vom Blut trinken?':'May Nox drink the blood?','Nox trinken lassen':'Let Nox drink',
  'Nox leckt das Blut von der Pranke. Sein Fell stellt sich auf. Sein Schatten im Mondlicht steht für einen Moment auf zwei Beinen.':'Nox licks the blood from the paw. His fur bristles. For a moment, his shadow in the moonlight stands on two legs.',
  '*heult, tiefer als je zuvor*':'*howls, deeper than ever before*','Gut so, Nox. Du bist immer noch meiner.':'Good, Nox. You are still mine.',
  'Nox lernt die Werwolfgestalt. Im Kampf kann er sich verwandeln und bekommt ein eigenes Menü mit Wolfskünsten.':'Nox learns Werewolf Form. In battle he can transform and gets his own menu of Wolf Arts.',
  'Nein. Nox bleibt, wie er ist.':'No. Nox stays as he is.',
  'Dann bleibt er ein Wolf. Das ist nichts Schlechtes.':'Then he stays a wolf. There is nothing wrong with that.','Er weiß jetzt, wie es riecht. Ich frage ein andermal.':'Now he knows the scent. I will ask another time.'
});
I18N_D['Er war nie deiner, {Kleiner|Kleine}. Er ist nur geblieben.']='He was never yours, little one. He simply stayed.';
for(const n of['Kael','Kaela'])Object.assign(I18N_D,{
  [`Wieder diese gelben Augen am Waldrand. Diesmal sehen sie nicht ${n} an, sondern Nox.`]:`Those yellow eyes at the forest’s edge again. This time they are not looking at ${n}, but at Nox.`,
  [`Zwischen den Bäumen leuchten zwei gelbe Augen. Ein Werwolf tritt ins Mondlicht. Er sieht an ${n} vorbei, zu Nox.`]:`Two yellow eyes glow between the trees. A werewolf steps into the moonlight. He looks past ${n}, at Nox.`,
  [`Er kann nicht für sich sprechen, ${n}. Also sieh ihn dir wenigstens genau an.`]:`He can’t speak for himself, ${n}. So at least take a good look at him.`,
  [`Sind Nox und ${n} zugleich verwandelt, geraten die Gegner in Panik. Dann steigen ihr Angriff, ihre Abwehr und ihr Tempo.`]:`If Nox and ${n} are transformed at the same time, the enemies panic. Their attack, defense and speed rise.`,
  [`*setzt sich auf ${n}s Fuß*`]:`*sits down on ${n}’s foot*`});
