// Sunseal · Die Wächter im Kampf: Rufen, fünf Runden, eigene Künste und Ultimates
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach techniken.js und waechterbilder.js, vor waechter.js).
/* Ablauf: Kael wählt im Kampf „Rufen“. Die Helden treten zurück (B.wa.helden), der Wächter kämpft allein für sie (B.pa=[Wächter]).
   Die Runde des Rufens zählt mit. Am Ende der fünften Runde setzt er seine Ultimate ein und geht. Fällt er vorher, gibt es keine Ultimate.
   Die Helden kommen zurück, wie sie gegangen sind. Je Kampf hört nur ein Wächter.
   Der Wächter ist ein Ersatzheld {id:'w_vesper',wm:'vesper',ws:Werte,...}; alles mit m.wm gehört hierher.
   Woher die Wächter kommen und wer Kael folgt, steht in js/waechter.js (waFrei). */

const WA_RUNDEN=5;
/* f: Anteile [LP, Angriff, Abwehr, Magie, Tempo] gegenüber der Gruppe; ein: wie er erscheint; el: Element des normalen Angriffs
   k: drei Künste {k, n [de,en], d Beschreibung [de,en], z Ziel ('en' ein Gegner, 'alle', 'selbst'), vor:1 kommt immer vor den Gegnern dran} */
const WA={
 vesper:{n:['Vesper','Vesper'],t:['Der Falter der Seelen','The Moth of Souls'],c:['#b8a0ff','#1c1048'],f:[.95,1,.9,1.05,1.3],ein:'oben',
  k:[{k:'seelenstaub',n:['Seelenstaub','Soul Dust'],d:['Trifft einen Gegner und blendet ihn.','Hits one enemy and blinds it.'],z:'en'},
     {k:'schwingen',n:['Schwingen der Nacht','Wings of Night'],d:['Trifft alle Gegner.','Hits all enemies.'],z:'alle'},
     {k:'lautlos',n:['Lautlos','Soundless'],d:['In dieser Runde trifft ihn kein Angriff.','No attack can hit him this round.'],z:'selbst',vor:1}],
  u:['Heimflug','Flight Home']},
 ilvar:{n:['Ilvar','Ilvar'],t:['Der Löwe des Mittags','The Lion of Noon'],c:['#ffd860','#9a4a08'],f:[1.05,1.1,1,.95,1],ein:'seite',el:'licht',
  k:[{k:'pranke',n:['Sonnenpranke','Sun Paw'],d:['Trifft einen Gegner und durchbricht seine Abwehr.','Hits one enemy and ignores its defense.'],z:'en'},
     {k:'gebruell',n:['Goldenes Gebrüll','Golden Roar'],d:['Trifft alle Gegner und senkt ihren Angriff.','Hits all enemies and lowers their attack.'],z:'alle'},
     {k:'stolz',n:['Stolz','Pride'],d:['Mehr Abwehr, und der nächste Angriff trifft doppelt so hart.','More defense, and his next attack hits twice as hard.'],z:'selbst',vor:1}],
  u:['Mittagsglut','Blaze of Noon']},
 linnar:{n:['Linnar','Linnar'],t:['Der Bär unter dem Wald','The Bear beneath the Forest'],c:['#a8e07a','#1e4a20'],f:[1.2,1.08,1,.9,.8],ein:'unten',
  k:[{k:'wurzelpranke',n:['Wurzelpranke','Root Paw'],d:['Trifft einen Gegner und kann ihn fesseln.','Hits one enemy and may bind it.'],z:'en'},
     {k:'waldbeben',n:['Waldbeben','Forest Quake'],d:['Trifft alle Gegner.','Hits all enemies.'],z:'alle'},
     {k:'honig',n:['Lindenhonig','Linden Honey'],d:['Heilt ihn und stärkt seinen Angriff.','Heals him and raises his attack.'],z:'selbst'}],
  u:['Die erste Linde','The First Linden']},
 aelis:{n:['Aelis','Aelis'],t:['Die Königin des Sturms','The Queen of the Storm'],c:['#a8f8ff','#1a3a6a'],f:[.85,1,.85,1.12,1.4],ein:'oben',
  k:[{k:'blitzspeer',n:['Blitzspeer','Lightning Spear'],d:['Trifft einen Gegner, fast immer als Volltreffer.','Hits one enemy, almost always critically.'],z:'en'},
     {k:'sturmboee',n:['Sturmböe','Storm Gust'],d:['Trifft alle Gegner.','Hits all enemies.'],z:'alle'},
     {k:'aufladen',n:['Aufladen','Charge Up'],d:['In den nächsten zwei Runden handelt sie doppelt.','For the next two rounds she acts twice.'],z:'selbst'}],
  u:['Orkankrone','Crown of Storms']},
 odrun:{n:['Odrun','Odrun'],t:['Die den Berg trägt','She Who Bears the Mountain'],c:['#ffc070','#4a3420'],f:[1.35,1.02,1.45,.85,.6],ein:'unten',
  k:[{k:'bergstoss',n:['Bergstoß','Mountain Ram'],d:['Trifft einen Gegner. Je mehr LP sie hat, desto härter.','Hits one enemy. The more HP she has, the harder it hits.'],z:'en'},
     {k:'erdbeben',n:['Erdbeben','Earthquake'],d:['Trifft alle Gegner.','Hits all enemies.'],z:'alle'},
     {k:'panzer',n:['Im Panzer','In the Shell'],d:['Zwei Runden lang halber Schaden. Ein Teil trifft den Angreifer.','Half damage for two rounds. Part of it strikes the attacker.'],z:'selbst',vor:1}],
  u:['Tor des Berges','Gate of the Mountain']},
 marun:{n:['Marun','Marun'],t:['Die Mutter der Boote','The Mother of Boats'],c:['#8ad8ff','#0e3a66'],f:[1.1,.98,1,1.08,1],ein:'unten',el:'eis',
  k:[{k:'eisbiss',n:['Eisbiss','Ice Bite'],d:['Trifft einen Gegner mit Eis und macht ihn langsam.','Hits one enemy with ice and slows it down.'],z:'en'},
     {k:'strudel',n:['Strudel','Whirlpool'],d:['Trifft alle Gegner.','Hits all enemies.'],z:'alle'},
     {k:'stroemung',n:['Tiefenströmung','Deep Current'],d:['Trifft einen Gegner und heilt sie dabei.','Hits one enemy and heals her in the process.'],z:'en'}],
  u:['Große Flut','Great Flood']},
 vharn:{n:['Vharn','Vharn'],t:['Der Urdrache','The Elder Dragon'],c:['#ffb040','#7a1008'],f:[1.25,1.2,1.15,1.2,.95],ein:'oben',el:'feuer',
  k:[{k:'glutbiss',n:['Glutbiss','Ember Bite'],d:['Trifft einen Gegner und lässt ihn drei Runden brennen.','Hits one enemy and leaves it burning for three rounds.'],z:'en'},
     {k:'feueratem',n:['Feueratem','Fire Breath'],d:['Trifft alle Gegner mit Feuer.','Hits all enemies with fire.'],z:'alle'},
     {k:'zorn',n:['Alter Zorn','Ancient Wrath'],d:['Drei Runden lang macht ihn jeder Treffer stärker.','For three rounds, every hit he takes makes him stronger.'],z:'selbst',vor:1}],
  u:['Weltenbrand','World Fire']},
 ysmera:{n:['Ysmera','Ysmera'],t:['Zwischen Nacht und Tag','Between Night and Day'],c:['#ffb070','#3a1a5a'],f:[1,1.02,.95,1.12,1.2],ein:'oben',
  k:[{k:'tagschwinge',n:['Tagschwinge','Wing of Day'],d:['Trifft einen Gegner erst mit Feuer, dann mit Licht.','Hits one enemy with fire, then with light.'],z:'en'},
     {k:'nachtschwinge',n:['Nachtschwinge','Wing of Night'],d:['Trifft alle Gegner.','Hits all enemies.'],z:'alle'},
     {k:'asche',n:['Asche','Ashes'],d:['Fällt sie, steht sie einmal mit halben LP wieder auf.','If she falls, she rises once with half her HP.'],z:'selbst',vor:1}],
  u:['Neuer Morgen','New Morning']},
 // Der letzte Hainwächter (js/rhovan.js): kein alter Wächter mit Stein, er kommt auf ein Heulen statt auf das Lied
 rhovan:{n:['Rhovan','Rhovan'],t:['Der letzte Hainwächter','The Last Warden of the Grove'],c:['#a8ccff','#1a2250'],f:[1.05,1.14,1.05,.85,1.25],ein:'seite',
  k:[{k:'mondriss',n:['Mondriss','Moon Rend'],d:['Trifft einen Gegner zweimal und reißt seine Deckung auf.','Hits one enemy twice and tears its guard open.'],z:'en'},
     {k:'rudelruf',n:['Ruf des Hains','Call of the Grove'],d:['Die Geister der alten Hainwächter jagen durch alle Gegner.','The spirits of the old wardens charge through all enemies.'],z:'alle'},
     {k:'zweiwoelfe',n:['Zwei Wölfe','Two Wolves'],d:['Speerstoß auf einen Gegner. Ist Nox auf den Beinen, greift er mit an.','A spear thrust at one enemy. If Nox is still standing, he joins the attack.'],z:'en'}],
  u:['Die letzte Wacht','The Last Watch']}
};
const WA_IDS=Object.keys(WA);
// Der Löwe an der Kette hat für Kael keinen Namen
const waKette=id=>id==='ilvar'&&S.flags.wa_ilvar===4;
const waName=id=>waKette(id)?'Sonnenlöwe':WA[id].n[0];
const waLook=id=>waKette(id)&&!S.seal?LK.ilvarkette:LK[id];

/* ---------- Werte ---------- */
const WA_LP=.85,WA_KRAFT=[1.3,.24],WA_ABWEHR=1.15,WA_SCHWACH=.75;
function waWerte(id,helden){
  const st=helden.map(stats),mx=k=>Math.max(...st.map(s=>s[k])),su=st.reduce((a,s)=>a+s.mhp,0),f=WA[id].f,q=id==='ilvar'&&S.flags.waSchwach?WA_SCHWACH:1,
    kr=Math.max(mx('atk'),mx('mag'))*(WA_KRAFT[0]+WA_KRAFT[1]*helden.length)*q;
  return{mhp:Math.round(Math.max(su,mx('mhp')*1.6)*WA_LP*f[0]*q),mmp:0,atk:Math.round(kr*f[1]),def:Math.round(mx('def')*WA_ABWEHR*f[2]),mag:Math.round(kr*f[3]),spd:Math.round(mx('spd')*f[4])};
}
{const alt=stats;stats=function(m){return m&&m.wm?m.ws:alt(m)}}
{const alt=lookOf;lookOf=function(m){return m&&m.wm?waLook(m.wm):alt(m)}}
{const alt=pPos;pPos=function(i){return B.pa[i]&&B.pa[i].wm?[233,112]:alt(i)}}
// Körpermitte und Fußpunkt: Der Wächter ist breit, Angreifer bleiben vor ihm stehen
{const alt=pC;pC=function(m){return m.wm?[243+(m.ox||0),100+(m.oy||0)]:alt(m)}}
{const alt=pF;pF=function(m){return m.wm?[230,144]:alt(m)}}
// Schlaf, Gift und Blindheit haben über die alten Wächter keine Macht
{const alt=addSt;addSt=function(t,k,n,isEnemy){if(t&&t.wm){const[x,y]=pC(t);fx(x,y-20,'Immun','#b0b0c0');return false}return alt(t,k,n,isEnemy)}}

/* ---------- Anzeige ---------- */
const waRest=n=>n===1?'noch 1 Runde':`noch ${n} Runden`;
function waZeile(m,s){
  const k=Math.max(0,Math.min(100,m.hp/s.mhp*100));
  return`<div class="pr wa${m.hp<=0?' ko':''}"><span class="nm">${esc(gT(m.n))}</span><span><em class="wks">${wkHTML(m,wkPlatz(s))}</em><b class="${k<25?'low':''}">${m.hp}</b>/${s.mhp}<i class="gb ${k<25?'lo':k<50?'md':''}"><i style="width:${k}%"></i></i></span><span></span></div><div class="pr wa"><span class="wr">${esc(tr(waRest(B.wa?B.wa.rest:0)))}</span></div>`;
}
function waMalen(m){
  const pose=m.pose||(m.hurtT>now?'hurt':m.cast?'cast':m.run?'run':'idle'),x=233+Math.round((m.ox||0)+(m.kx||0))+(m.jit>now?Math.round(rnd(-1.5,1.5)):0),y=112+Math.round(m.oy||0),al=m.al==null?1:m.al;
  if(al<=0)return;
  const h=1-Math.min(.75,Math.max(0,-(m.oy||0))/140);
  g.fillStyle=`rgba(0,0,0,${.28*al*h})`;g.beginPath();g.ellipse(x+12,143,46*h,6*h,0,0,7);g.fill();
  if(m.guard||m.panzer||m.stolz||m.doppelt||m.zorn||m.asche){const p=.5+.5*Math.sin(now/170);g.save();g.globalAlpha=(.1+.1*p)*al;g.fillStyle=WA[m.wm].c[0];g.beginPath();g.ellipse(x+10,y-6,54+p*3,46+p*3,0,0,7);g.fill();g.restore()}
  if(m.lautlos)g.globalAlpha=.5;
  g.save();if(m.steigt){g.beginPath();g.rect(-60,-60,W+120,205);g.clip()}
  drawActor({...waLook(m.wm),pose,fr:Math.floor(now/85)%2,eye:pose==='hurt'?'hurt':now%3400<120?'blink':'open',sw:Math.floor(now/520)%2},x,y,1,{hd:1,flip:!m.back,alpha:al*(m.lautlos?.5:1),tint:m.flash>now?'#ffffff':null},m.rot||0);
  g.restore();g.globalAlpha=1;
  if(m.hp>0&&Math.random()<.2)B.parts.push({x:x+rnd(-34,50),y:y+rnd(-50,28),vx:0,vy:-16,g:0,t0:T0(),life:700,col:pick([WA[m.wm].c[0],'#ffffff']),sz:1});
  planMarke(m,x,y-46);
}

/* ---------- Wer kann gerufen werden? ---------- */
// waFrei(id) steht in js/waechter.js: 2 = folgt und versteht seinen Namen, 1 = folgt, aber Kael kennt den Namen noch nicht, 0 = nein
const waDa=()=>WA_IDS.filter(id=>waFrei(id)>0);
const waRufbar=m=>!!(m&&m.id==='kael'&&!m.wm&&B&&!B.waRief&&!B.noWa&&!S.tt&&!S.rb&&S.party.length&&waDa().length);
async function waWahl(){
  const l=waDa(),tip=i=>{const id=l[i];if(id)note(waFrei(id)>1?`${WA[id].t[0]} · ${waRest(WA_RUNDEN)}`:'Kael hört nur ein Rauschen, wo ein Name sein müsste.')};
  tip(Math.max(0,l.findIndex(id=>waFrei(id)>1)));
  const r=await menu(l.map(id=>({l:gT(waFrei(id)>1?waName(id):'. . .'),dis:waFrei(id)<2})),{cls:'sub',title:gT('Wen ruft Kael?'),move:tip,allowDis:1});
  quiet();if(r<0)return null;
  if(waFrei(l[r])<2){sfx('no');await bmsg('Kael hört nur ein Rauschen, wo ein Name sein müsste.',1300);return null}
  return l[r];
}

/* ---------- Kommen und gehen ---------- */
async function waCut(m,titel,klein){
  const[c,d2]=WA[m.wm].c,d=el('lbcut',`<canvas class="por" width="96" height="90"></canvas><div><small>${esc(gT(klein))}</small><b>${esc(gT(titel))}</b></div>`);
  d.style.setProperty('--uf',c);d.style.setProperty('--ud',d2);
  const lk={...waLook(m.wm),pose:'cast',fr:0,sw:0,eye:'open'},k=gbKasten(lk),s=Math.min(1,92/k.w,88/k.h);
  const x=d.querySelector('canvas').getContext('2d');x.save();x.translate(48,86);x.scale(s,s);fig(lk,Math.round(-(24-k.x-k.w/2)),Math.round(-(k.y+k.h)),1,{hd:1,flip:1,ctx:x});x.restore();
  sfx('lvl');buzzL();ulBlitz(260,c,.6);await sleep(1150);d.classList.add('out');setTimeout(()=>d.remove(),260);
}
const waPlaene=f=>{for(const e of B.en)if(e.plan){const l=alivePa();if(l.length&&!B.pa.includes(e.plan.t))e.plan.t=f(l)}};
async function waGehen(l){// die Helden laufen nach rechts aus dem Bild
  for(const m of l)m.run=1;await Promise.all(l.filter(m=>m.hp>0).map((m,i)=>anim(360+i*50,k=>{m.ox=150*k},EASE.i)));
  for(const m of l){m.ox=150;m.run=0;m.guard=0}
}
async function waRufen(id){
  const helden=B.pa,W_=WA[id],ws=waWerte(id,helden);
  const m={id:'w_'+id,wm:id,n:waName(id),lv:Math.round(avgLv()),ws,st:{...ws},hp:ws.mhp,mp:0,lb:0,eq:{},guard:0};
  B.waRief=1;
  const kael=helden.find(x=>x.id==='kael');quiet();
  if(waKette(id)){await castP(kael,'#c8d4e8');await bmsg('Kael hält die Kette aus Mondsilber fest. Irgendwo klirrt es.',1300)}
  else if(id==='rhovan'){await castP(kael,W_.c[0]);const[x,y]=pC(kael);for(let i=0;i<3;i++)tkRing(x,y-14,110,W_.c[0],760,1,3,i*160);await bmsg('Kael legt den Kopf in den Nacken und heult. Aus dem Dunkeln antwortet jemand.',1500)}
  else{await castP(kael,W_.c[0]);fxNotes(pC(kael),[160,60],W_.c[0],6,1200);await bmsg('Kael singt: „Wach auf, mein Land, die Nacht ist um.“',1500)}
  await uncastP(kael);quiet();
  await waGehen(helden);
  B.wa={m,id,helden,rest:WA_RUNDEN};B.pa=[m];m.al=0;updPanel();waPlaene(l=>l[0]);
  await waCut(m,m.n,W_.t[0]);
  const e=W_.ein,c=W_.c[0];m.al=1;m.run=1;
  if(e==='oben'){m.oy=-170;await anim(620,k=>{m.oy=-170*(1-k);m.ox=40*(1-k)},EASE.o)}
  else if(e==='unten'){m.steigt=1;shake(5,800);ulRisse(245,144,1300,c,9,70);await anim(820,k=>{m.oy=105*(1-k);if(Math.random()<.4)fxDust(rnd(205,285),143)},EASE.o);m.steigt=0}
  else{m.ox=160;await anim(480,k=>{m.ox=160*(1-k)},EASE.o)}
  m.ox=m.oy=0;m.run=0;m.pose='strike';ulWelle(240,143,c,130,700);shake(7,420);sfx('hit');burst(240,120,26,[c,'#ffffff'],{vmax:130,g:-20});await sleep(420);m.pose=null;updPanel();
}
// Die Helden kommen wieder herein, genau wie sie gegangen sind
async function waZurueck(){
  const w=B.wa;if(!w)return;B.wa=null;B.pa=w.helden;updPanel();
  for(const m of B.pa){m.guard=0;m.ox=m.hp>0?150:0;m.run=m.hp>0?1:0}
  await Promise.all(alivePa().map((m,i)=>anim(420+i*60,k=>{m.ox=150*(1-k)},EASE.o)));
  for(const m of B.pa){m.ox=0;m.run=0}
  waPlaene(l=>pick(l));updPanel();
}
async function waFaellt(){
  const m=B.wa.m;quiet();fx(pC(m)[0],pC(m)[1]-30,'','#ffffff');
  burst(243,110,60,[WA[m.wm].c[0],'#ffffff'],{w:40,h:30,vmin:6,vmax:40,vy:-40,g:-20,stag:10,lmin:600,lmax:1300,sz:2});
  await anim(800,k=>{m.al=1-k});await bmsg(`${m.n} ist zu schwer verwundet und zieht sich zurück.`,1500);
  await waZurueck();
}
// Ende jeder Runde: Zähler, nach der fünften die Ultimate
async function waRunde(res){
  const w=B.wa,m=w.m;
  if(res==='lose'){await waFaellt();return null}
  if(res==='win'){m.pose=null;await anim(500,k=>{m.al=1-k});await waZurueck();return res}
  m.lautlos=0;for(const k of['panzer','zorn','doppelt'])if(m[k])m[k]--;
  if(m.laden){m.laden=0;m.doppelt=2}
  if(--w.rest>0){updPanel();return res}
  await waUltimate(m);
  await phaseCheck();
  return aliveEn().length?null:'win';
}

/* ---------- Schaden ---------- */
function waSchaden(u,t,f,o={}){
  let d,c=false;const a=o.mag?u.st.mag:u.st.atk;
  d=a*f*rnd(.92,1.08)-(o.durch?0:t.st.def*(o.mag?.25:.5));if(t.guard&&!o.durch)d*=.55;d*=bufM(u,t,o.mag);
  if(u.zorn)d*=1+Math.min(.9,.16*(u.zornN||0));if(u.stolzAn)d*=2;
  if(Math.random()<(o.krit||.08)){d*=1.5;c=true}
  d=Math.max(1,Math.round(d));hurt(t,d,1,{el:o.el,crit:c,heavy:1});return d;
}
async function waNach(ts){quiet();for(const t of ts)if(t.hp<=0)await afterHit(t)}
// Ein Satz nach vorn, Schlag, zurück. Der Körper reicht weit nach vorn, darum bleibt er etwas entfernt
async function waSprung(u,t,hit,hoch=16){
  const[ex,ey]=eF(t),dx=ex+t.s*13+(t.breit||0)*.6+46-245,dy=Math.max(-34,Math.min(20,ey-144));
  u.run=1;await anim(300,k=>{u.ox=dx*k;u.oy=dy*k-Math.sin(k*Math.PI)*hoch},EASE.i);u.run=0;
  u.pose='wind';await anim(130,k=>{u.ox=dx+8*k},EASE.o);u.pose='strike';await anim(70,k=>{u.ox=dx+8-20*k},EASE.i);
  await hit();await sleep(300);u.pose=null;u.run=1;const x0=u.ox,y0=u.oy;await anim(360,k=>{u.ox=x0*(1-k);u.oy=y0*(1-k)});u.run=0;u.ox=u.oy=0;
}
async function waZauber(u,ms=520){u.cast=1;ulAura(u,WA[u.wm].c[0],ms+200);await sleep(ms)}
const waHeilt=(u,v)=>{v=Math.min(Math.round(v),u.st.mhp-u.hp);if(v>0){u.hp+=v;const[x,y]=pC(u);fxHeal(x,y,WA[u.wm].c[0]);healFx(u,v)}};

/* ---------- Die Künste ---------- */
const WA_KUNST={
  async seelenstaub(u,t){await waZauber(u);const a=pC(u),b=eC(t);
    const P=tkRnd(60,()=>[rnd(0,.45),rnd(-22,22),rnd(-16,16),rnd(0,7),pick(['#ffffff','#d8c8ff','#a080ff'])]);
    tkBild(900,k=>{for(const[d,dx,dy,p,c]of P){const q=ulK(k,d,d+.5);if(q<=0||q>=1)continue;const[x,y]=tkFlug(a,b,q,26);g.globalAlpha=Math.sin(q*Math.PI);g.fillStyle=c;const f=Math.sin(now/40+p)>0?1:2;g.fillRect(x+dx*(1-q*.5)+Math.sin(q*9+p)*7,y+dy,f,2)}},{hell:1});
    await sleep(640);tkWolke(b[0],b[1],30,['#2a1a50','#7a5ad0','#e0d0ff'],1000);tkGlanz(b[0],b[1],44,'#b8a0ff',500,.7);waSchaden(u,t,1.65,{mag:1});if(t.hp>0&&Math.random()<.75)addSt(t,'blind',3,1);await sleep(520)},
  async schwingen(u,t,ts){await waZauber(u,420);u.cast=0;u.pose='strike';
    for(let i=0;i<4;i++)tkBogen(190-i*34,96,44+i*6,-1.1,1.1,9,i%2?'#7a5ad0':'#d8c8ff',460,i*80,1);await sleep(260);
    for(const e of ts){const[x,y]=eC(e);tkHieb(x,y,-.5,34,'#b8a0ff',6);tkHieb(x,y,.6,30,'#ffffff',4,340,60);waSchaden(u,e,1.12,{mag:1});await sleep(60)}shake(6,380);await sleep(380)},
  async lautlos(u){u.lautlos=1;const[x,y]=pC(u);tkWolke(x,y,46,['#140a2c','#3a2a70','#b8a0ff'],1100,12);fx(x,y-34,'Lautlos','#d8c8ff');sfx('blip');await sleep(700)},

  async pranke(u,t){await waSprung(u,t,async()=>{const[x,y]=eC(t);tkKralle(x,y,1.5,'#ffd860',-1,520);tkGlanz(x,y,46,'#ffe890',480,.8);tkSplitter(x,y+8,12,['#ffd860','#fff4c0'],1);shake(8,360);zoom(x,y,.16,420);waSchaden(u,t,1.6,{durch:1,el:'licht'})})},
  async gebruell(u,t,ts){u.pose='cast';ulAura(u,'#ffd860',700);await sleep(380);sfx('hit');const[x,y]=pC(u);for(let i=0;i<4;i++)tkRing(x-34,y-16,150,'#ffd860',760,.8,6,i*130);shake(9,800);await sleep(420);
    for(const e of ts){waSchaden(u,e,1.02,{el:'licht'});if(e.hp>0){setBuf(e,'schwach',3);const[a,b]=eC(e);fx(a,b-e.s*10-8,'Angriff ↓','#d0c0ff')}await sleep(70)}await sleep(420)},
  async stolz(u){const[x,y]=pC(u);tkKraft(x,y+26,'#ffd860','#ffffff',1000);ulAura(u,'#ffd860',900);u.stolz=1;setBuf(u,'def',3);fx(x,y-34,'Stolz','#ffe890');sfx('ok');await sleep(780)},

  async wurzelpranke(u,t){await waSprung(u,t,async()=>{const[x,y]=eC(t),f=eF(t)[1];tkKralle(x,y,1.6,'#c8f09a',-1,520);for(let i=0;i<4;i++)baRanke(x-16+i*11,f+3,34+i%2*14,i<2?.5:-.5,5,['#2a1a10','#6a4a2a','#8ad06a','#c8f09a'],900,i*40);shake(8,360);waSchaden(u,t,1.72);if(t.hp>0&&Math.random()<.35)addSt(t,'fessel',1,1)})},
  async waldbeben(u,t,ts){u.pose='wind';await anim(260,k=>{u.oy=-26*k},EASE.o);u.pose='strike';await anim(110,k=>{u.oy=-26*(1-k)},EASE.i);u.oy=0;baGrollen();shake(12,900);ulWelle(210,144,'#a8e07a',240,900);
    for(const e of ts){const[x,y]=eF(e);baRanke(x-9,y+3,46,.4,6,['#2a1a10','#6a4a2a','#8ad06a','#c8f09a'],1000,60);baRanke(x+9,y+3,38,-.4,5,['#2a1a10','#6a4a2a','#8ad06a','#c8f09a'],1000,110)}await sleep(260);
    for(const e of ts){const[x,y]=eF(e);fxDust(x,y);waSchaden(u,e,1.12);await sleep(60)}await sleep(480)},
  async honig(u){const[x,y]=pC(u);u.cast=1;tkHeilung(x,y+20,'#ffd060','#fff4c0','feder',1200,2);tkHeilung(x-24,y+22,'#ffc040','#fff4c0','feder',1200,1);await sleep(420);waHeilt(u,u.st.mhp*.32);setBuf(u,'atk',3);setBuf(u,'zauber',3);fx(x,y-40,'Angriff ↑','#ff9a6a');await sleep(700)},

  async blitzspeer(u,t){u.pose='wind';ulAura(u,'#a8f8ff',500);await sleep(420);u.pose='strike';const a=[pC(u)[0]-24,pC(u)[1]-34],b=eC(t),w=Math.atan2(b[1]-a[1],b[0]-a[0]);
    tkBild(230,k=>tkSpeer(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,w,54,['#a8f8ff','#ffffff','#50a0ff'],4));await sleep(200);
    baStrahl(b[0]+rnd(-20,20),-20,b[0],b[1],'#7af0ff',460,0,4);tkBlitz(...a,...b,'#a8f8ff',360,4);tkStern(b[0],b[1],40,'#a8f8ff',10,420);ulBlitz(200,'#c8ffff',.6);shake(8,340);waSchaden(u,t,1.35,{mag:1,krit:.9});await sleep(480)},
  async sturmboee(u,t,ts){await waZauber(u,420);u.cast=0;u.pose='strike';for(let i=0;i<7;i++)tkBogen(200-i*26,70+i%4*18,30+i%3*10,-.9,.9,4,i%2?'#ffffff':'#a8d8e8',520,i*50,.6);await sleep(330);shake(7,520);
    for(const e of ts){const[x,y]=eC(e);tkRing(x,y+10,34,'#a8f8ff',520,.4,4);tkBlitz(x+20,y-60,x,y,'#7af0ff',300,2);waSchaden(u,e,1.12,{mag:1});await sleep(60)}await sleep(420)},
  async aufladen(u){const[x,y]=pC(u);u.cast=1;ulAura(u,'#a8f8ff',1000);for(let i=0;i<5;i++)baStrahl(x+rnd(-70,70),-20,x+rnd(-14,14),y-30,'#7af0ff',300,i*130,2.2);await sleep(820);u.laden=1;fx(x,y-40,'Aufgeladen','#a8f8ff');sfx('lvl');await sleep(420)},

  async bergstoss(u,t){const f=1.35+.75*(u.hp/u.st.mhp);await waSprung(u,t,async()=>{const[x,y]=eF(t);fxImpact(x,y-10,'#ffc070',true);ulRisse(x,y,1100,'#ff9a40',9,90);ulTruemmer(x,y-6,20,['#6a5240','#a88460','#d0ac80']);shake(13,560);zoom(x,y-16,.18,460);baGrollen();waSchaden(u,t,f)},4)},
  async erdbeben(u,t,ts){u.pose='wind';await anim(300,k=>{u.oy=-12*k},EASE.o);u.pose='strike';await anim(90,k=>{u.oy=-12*(1-k)},EASE.i);u.oy=0;baGrollen();shake(15,1200);ulRisse(150,140,1500,'#ff9a40',14,190);
    ts.forEach((e,i)=>{const[x,y]=eF(e);ulFels(x-10,y+4,46,8,1000,1,i*50);ulFels(x+10,y+6,34,7,1000,0,60+i*50)});await sleep(300);for(const e of ts){waSchaden(u,e,1.14);await sleep(60)}await sleep(560)},
  async panzer(u){const[x,y]=pC(u);u.pose='hurt';tkSchild(x,y,['#4a3420','#ffc070','#fff0d0'],()=>{},1100,2.6);shake(4,300);u.panzer=2;fx(x,y-34,'Im Panzer','#ffc070');sfx('ok');await sleep(820)},

  async eisbiss(u,t){await waSprung(u,t,async()=>{const[x,y]=eC(t),f=eF(t)[1];tkMaul(x,y,1.7,'#c8f4ff',460);await sleep(150);tkEis(x,f+2,1.4,950,8);tkGlanz(x,y,44,'#8ad8ff',460,.7);shake(8,340);waSchaden(u,t,1.6,{el:'eis',mag:1});
    if(t.hp>0){if(!t.lahm){t.lahm=1;t.st.spd=Math.max(1,t.st.spd-5)}fx(x,y-t.s*10-8,'Langsam','#8ad8ff');if(!t.plan&&Math.random()<.25)t.taumel=1}})},
  async strudel(u,t,ts){await waZauber(u,420);const[mx,my]=ulMitte(ts);
    tkBild(1300,k=>{const a=ulA(k,.15,.25);for(let i=0;i<30;i++){const q=(i/30+k*1.4)%1,w=i*1.9+k*16,R=(1-q)*92+8;g.globalAlpha=a*(.3+q*.6);g.strokeStyle=i%3?'#4a9ad8':'#e0f8ff';g.lineWidth=2+q*2;g.beginPath();g.ellipse(mx,my-2,R,R*.34,0,w,w+1.1);g.stroke()}},{});
    await sleep(620);shake(7,620);for(const e of ts){const[x,y]=eF(e);ulSaeule(x,y,9,'#c8f0ff','#2a80c8',600,.6);waSchaden(u,e,1.12,{mag:1});await sleep(60)}await sleep(620)},
  async stroemung(u,t){await waZauber(u,460);const a=eC(t),b=pC(u);tkWolke(a[0],a[1],26,['#0e3a66','#2a80c8','#c8f0ff'],900);const d=waSchaden(u,t,1.3,{mag:1});
    tkBild(800,k=>{for(let i=0;i<22;i++){const q=ulK(k,i*.02,i*.02+.55);if(q<=0||q>=1)continue;const[x,y]=tkFlug(a,b,q,18);ulKreis(x+Math.sin(i+k*12)*5,y+Math.cos(i*2)*5,2.6,i%3?'#5ab8e8':'#ffffff',.9)}});await sleep(620);waHeilt(u,Math.min(d*.7,u.st.mhp*.3));await sleep(420)},

  async glutbiss(u,t){await waSprung(u,t,async()=>{const[x,y]=eC(t),f=eF(t)[1];tkMaul(x,y,1.9,'#ffd090',460);await sleep(150);tkKnall(x,y,34);tkFeuer(x,f,24,52,1000);shake(10,420);zoom(x,y,.16,420);waSchaden(u,t,1.62,{el:'feuer'});if(t.hp>0){t.brand={n:3,d:Math.round(u.st.mag*.28)};fx(x,y-t.s*10-8,'Brennt','#ff9a40')}})},
  async feueratem(u,t,ts){u.cast=1;ulAura(u,'#ff8a40',600);await sleep(480);u.cast=0;u.pose='strike';const[mx,my]=ulMitte(ts);baGrollen();shake(8,1100);baAtem(u,-34,-26,[mx-34,my],1300,BA_FEUER,1.1);await sleep(620);
    for(const e of ts){const[x,y]=eF(e);tkFeuer(x,y,20,46,900);waSchaden(u,e,1.18,{mag:1,el:'feuer'});await sleep(70)}await sleep(620)},
  async zorn(u){const[x,y]=pC(u);ulAura(u,'#ff5a20',1100);tkKraft(x,y+26,'#ff6a20','#ffe090',1100);shake(6,800);sfx('hit');u.zorn=3;u.zornN=u.zornN||0;u.zornN+=1;fx(x,y-40,'Alter Zorn','#ff9a40');await sleep(860)},

  async tagschwinge(u,t){await waSprung(u,t,async()=>{const[x,y]=eC(t),f=eF(t)[1];tkHieb(x,y,-.7,40,'#ff8a40',8);tkFeuer(x,f,20,46,800);waSchaden(u,t,.86,{el:'feuer',mag:1});await sleep(240);if(t.hp<=0)return;tkHieb(x,y,.7,40,'#ffe890',8);ulSaeule(x,f,16,'#fff4c0','#ffd860',700,.8);shake(8,340);waSchaden(u,t,.86,{el:'licht',mag:1})},34)},
  async nachtschwinge(u,t,ts){await waZauber(u,420);u.cast=0;u.pose='strike';for(const e of ts){const[x,y]=eF(e);baNacht(x,y,17,'#a080ff',900)}ulBild(900,k=>{g.save();ulSternhimmel(ulA(k,.2,.3)*.9);g.restore()},1);await sleep(300);shake(7,460);for(const e of ts){waSchaden(u,e,1.12,{mag:1});await sleep(60)}await sleep(520)},
  async asche(u){const[x,y]=pC(u);burst(x,y+30,50,['#ff9a40','#ffd080','#6a5a60'],{w:44,vy:-50,g:-20,stag:14,lmin:600,lmax:1200,sz:2});u.asche=1;fx(x,y-40,'Asche','#ffb070');sfx('heal');await sleep(860)},

  async mondriss(u,t){await waSprung(u,t,async()=>{for(let i=0;i<2;i++){if(t.hp<=0)break;const[x,y]=eC(t);tkKralle(x,y,1.7,i?'#ffffff':'#a8ccff',i?1:-1,520);tkSplitter(x,y,10,['#c8dcff','#5c6c98','#ffffff'],1);shake(6+i*3,300);waSchaden(u,t,.84);if(!i)await sleep(210)}
    if(t.hp>0){const[x,y]=eC(t);setBuf(t,'mark',3);fx(x,y-t.s*10-8,'Deckung ↓','#ffb070')}},30)},
  async rudelruf(u,t,ts){await waZauber(u,420);sfx('lvl');const[mx,my]=ulMitte(ts);tkGrund('#060a24',.55,1700);rhRudel(-1,my,1150,5);await sleep(520);shake(8,620);
    for(const e of ts){const[x,y]=eC(e);tkKralle(x,y,1.3,'#a8ccff',-1,460);tkFunken(x,y,14,['#d8e8ff','#8ab8ff'],{vmax:130,g:40});waSchaden(u,e,1.14);await sleep(80)}await sleep(460)},
  async zweiwoelfe(u,t){const n=rhNox();await waSprung(u,t,async()=>{const[x,y]=eC(t);tkHieb(x,y,.1,46,'#d8e8ff',6);tkStern(x,y,34,'#a8ccff',8,380);shake(8,340);waSchaden(u,t,n?1.25:1.6,{durch:1})},10);
    if(!n||t.hp<=0)return;const[x,y]=eC(t),lk={...lookOf(n),...(S.flags.noxWerwolf?{werwolf:1}:{}),eye:'open'};
    ulBild(620,k=>{const q=EASE.i(Math.min(1,k*1.5)),X=330+(x+10-330)*q;fig({...lk,pose:k>.6?'strike':'run',fr:Math.floor(now/80)%2,sw:0},Math.round(X),Math.round(y-14-Math.sin(q*Math.PI)*26),1,{hd:1,alpha:k>.85?(1-k)/.15:1})},0);
    await sleep(410);tkKralle(x,y,1.5,'#8a7aff',1,480);tkSplitter(x,y,12,['#2c2838','#8a84d8','#ffffff'],1);shake(7,320);fx(x+8,y-t.s*10-16,'Nox','#c8c0ff');waSchaden(u,t,.78);await sleep(420)}
};
// Rhovans Rudel: durchscheinende Wölfe laufen durchs Bild, r ist die Richtung wie bei den Ultimates
const rhNox=()=>S.party.find(m=>m.id==='wolf'&&m.hp>0);
function rhRudel(r,my,ms,zahl){for(let i=0;i<zahl;i++){const y=my-30-(zahl-1)*7+i*14,d=(i*37%zahl)/zahl*.34;
  ulBild(ms,k=>{const q=(k-d)/.62;if(q<=0||q>=1)return;const x=r<0?350-q*430:-60+q*430;for(const[n,a]of[[26,.16],[12,.3],[0,.72]])fig({...LK.kriegswolf,pose:'run',fr:Math.floor(q*16+i)%2,sw:0,eye:'open'},Math.round(x-r*n),Math.round(y-Math.abs(Math.sin(q*18+i))*6),1,{hd:1,flip:r<0,alpha:a,tint:n?'#5a8ae0':'#c8dcff'})},0)}}

/* ---------- Die Ultimates ---------- */
// q: u wer sie einsetzt, mx/my Mitte der Ziele am Boden, P Fußpunkte der Ziele, hit() trifft alle, zap() trifft ein zufälliges Ziel und gibt dessen Fußpunkt zurück
// Die Bosskämpfe gegen die Wächter benutzen dieselben Szenen (BA_BILD in js/waechter.js); r ist die Richtung: -1 nach links, 1 nach rechts
const WA_ULT={
  // Alle Seelen auf seinen Flügeln leuchten auf und ziehen nach Hause
  async vesper(q){const S_=tkRnd(70,()=>[rnd(-30,350),rnd(0,.45),rnd(0,7),rnd(.7,1.5)]);
    ulBuehne(4300,['#05030e','#1a1244','#5a4490'],['#241a40','#07040f'],(k,a)=>{ulSternhimmel(a);ulMond(160,38,24,a,['#e8e0ff','#b8a8e0','#8a70d0']);ulBerge('#0c0820',26,1.3,a)});
    q.u.cast=1;ulAura(q.u,'#b8a0ff',1400);const[ux,uy]=ulPC(q.u);ulBild(3600,k=>ulFluegel(ux,uy-20,120,EASE.o(ulK(k,.02,.3)),'#a080ff',ulA(k,.1,.25)*.8),1);await sleep(1000);
    ulBild(2700,k=>{g.save();for(const[x,d,p,s]of S_){const u=ulK(k,d,d+.55);if(u<=0||u>=1)continue;const X=x+Math.sin(u*7+p)*12+q.r*u*20,Y=176-u*210;g.globalAlpha=Math.sin(u*Math.PI);ulKreis(X,Y,5*s,'#a080ff',.25*Math.sin(u*Math.PI));const f=Math.abs(Math.sin(now/70+p))*4*s;ulVieleck([[X,Y],[X-f-1,Y-3*s],[X-f,Y+2*s]],'#e8e0ff');ulVieleck([[X,Y],[X+f+1,Y-3*s],[X+f,Y+2*s]],'#e8e0ff');g.fillStyle='#ffffff';g.fillRect(X-.5,Y-2,1,4)}g.restore()});
    await sleep(900);for(const[x,y]of q.P)baNacht(x,y,22,'#b8a0ff',1200);await sleep(180);ulBlitz(500,'#e0d4ff',.9);q.hit();ulWelle(q.mx,q.my,'#b8a0ff',220,900);ulWucht(q.mx,q.my-16,14,900);await sleep(1500)},
  // Die Sonne steht genau über ihm, nichts wirft mehr Schatten
  async ilvar(q){ulBuehne(4200,['#7a3a08','#e89a20','#ffe890'],['#b07030','#4a2408'],(k,a)=>{ulBerge('#a85a18',24,.7,a);ulSonne(160,30,10+EASE.o(ulK(k,.05,.5))*20,a)});
    q.u.cast=1;ulAura(q.u,'#ffd860',1400);await sleep(1150);shake(5,900);
    ulBild(2200,k=>{const a=ulA(k,.15,.3);g.save();g.globalCompositeOperation='lighter';for(const[x,y]of q.P){g.globalAlpha=a*.4;ulVieleck([[150,30],[170,30],[x+26,y+6],[x-26,y+6]],'#ffe890');g.globalAlpha=a*.6;ulVieleck([[156,30],[164,30],[x+10,y+3],[x-10,y+3]],'#ffffff')}g.restore()});await sleep(520);
    q.u.cast=0;q.u.pose='strike';for(const[x,y]of q.P)ulSaeule(x,y,34,'#fff0a0','#ffb030',1300,1);await sleep(160);ulBlitz(700,'#fff6d0');q.hit();ulWelle(q.mx,q.my,'#ffe890',230,1000);ulWucht(q.mx,q.my-16,16,1000);await sleep(1500)},
  // Aus dem ersten Samen wächst in einem Atemzug ein ganzer Baum
  async linnar(q){const L_=tkRnd(60,()=>[rnd(-1,1),rnd(-1,.6),rnd(7,17),pick(['#3e7a34','#5a9a3e','#8ac85a'])]).sort((a,b)=>b[1]-a[1]),X=q.mx,Y=q.my+4;
    ulBuehne(4600,['#0c2418','#2e6a3a','#c8e08a'],['#3a5a2a','#101c0c'],(k,a)=>{ulBerge('#163a22',34,.4,a);ulBerge('#0e2818',20,2.1,a)});
    q.u.cast=1;ulAura(q.u,'#a8e07a',1300);await sleep(900);shake(6,1500);ulRisse(X,Y,3000,'#a8e07a',12,130);
    ulBild(3200,k=>{const w=EASE.o(ulK(k,0,.42)),a=1-ulK(k,.88,1),h=98*w;g.save();g.globalAlpha=a;
      ulVieleck([[X-26*w,Y+3],[X-9*w,Y-12*w],[X-8*w,Y-h*.7],[X+8*w,Y-h*.7],[X+10*w,Y-12*w],[X+28*w,Y+3]],'#2a1a10');ulVieleck([[X-20*w,Y+2],[X-7*w,Y-12*w],[X-6*w,Y-h*.7],[X+4*w,Y-h*.7],[X+5*w,Y-12*w],[X+16*w,Y+2]],'#7a5634');
      const kr=EASE.o(ulK(k,.18,.5));for(const[dx,dy,r,c]of L_)ulKreis(X+dx*66*kr,Y-h*.9+dy*30*kr+Math.sin(now/400+dx*5),r*kr,c,a);for(let i=0;i<40;i++){const u=(k*2.2+i*.071)%1;g.globalAlpha=a*kr*Math.sin(u*Math.PI);g.fillStyle=i%3?'#fff4a0':'#ffffff';g.fillRect(X-90+i*47%180+Math.sin(u*8+i)*6,Y-h*1.05+u*h,2,2)}g.restore()},1);
    await sleep(720);for(const[x,y]of q.P){baRanke(x-14,y+3,66,.5,8,['#1e120a','#6a4a2a','#8ad06a','#c8f09a'],1500);baRanke(x+14,y+3,58,-.5,7,['#1e120a','#6a4a2a','#8ad06a','#c8f09a'],1500,70)}await sleep(240);
    ulBlitz(460,'#e8ffc0',.8);q.hit();ulWelle(X,Y,'#a8e07a',220,900);ulWucht(X,Y-16,15,900);await sleep(1900)},
  // Ihre Krone dreht sich am Himmel, jeder Zacken ist ein Blitz
  async aelis(q){let hell=0;ulBuehne(5000,['#04060f','#1a2a50','#5a88a8'],['#2a3450','#080a14'],(k,a)=>{baWolken('#0a1024',a,14,8);const h=Math.max(0,1-(now-hell)/140);if(h){g.globalAlpha=a*h*.5;g.fillStyle='#c8ffff';g.fillRect(-60,-60,W+120,UL_BODEN+60)}ulBerge('#0a0e1e',28,.5,a)});
    q.u.cast=1;ulAura(q.u,'#a8f8ff',1300);
    ulBild(4300,k=>{const a=ulA(k,.15,.15);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#a8f8ff';for(const[r,l]of[[60,3],[54,1]]){g.globalAlpha=a;g.lineWidth=l;g.beginPath();g.ellipse(q.mx,26,r,r*.24,0,0,7);g.stroke()}for(let i=0;i<9;i++){const w=i/9*6.283+now/500,x=q.mx+Math.cos(w)*60,y=26+Math.sin(w)*14;g.globalAlpha=a*(.6+.4*Math.sin(w));ulVieleck([[x-6,y],[x,y-22],[x+6,y]],'#e0ffff')}g.restore()});
    await sleep(1150);shake(6,2400);for(let i=0;i<9;i++){const p=q.zap();if(!p)break;hell=now;baStrahl(p[0]+rnd(-50,50),20,p[0],p[1],'#7af0ff',360,0,4);tkStern(p[0],p[1]-14,30,'#c8ffff',8,340);ulBlitz(130,'#c8ffff',.35);await sleep(230)}
    for(const[x,y]of q.P)ulSaeule(x,y,16,'#c8ffff','#50a0ff',700,.8);ulWelle(q.mx,q.my,'#a8f8ff',220,900);await sleep(900)},
  // Das Tor in ihrem Panzer geht auf, dahinter ist der ganze Berg
  async odrun(q){ulBuehne(4600,['#1c1210','#5a3a28','#d89a58'],['#5a4030','#1a100a'],(k,a)=>{ulBerge('#3a2418',62,.9,a);ulBerge('#24160e',34,2.2,a);const o=EASE.io(ulK(k,.2,.45)),x=160,y=UL_BODEN;g.globalAlpha=a;ulVieleck([[x-34,y+2],[x-34,24],[x-18,8],[x+18,8],[x+34,24],[x+34,y+2]],'#120a08');g.save();g.globalCompositeOperation='lighter';for(const[f,c]of[[1.5,'#ff9a30'],[1,'#ffe0a0']]){g.globalAlpha=a*o*.8;g.fillStyle=c;g.fillRect(x-24*o*f*.66,18,48*o*f*.66,y-16)}g.restore();g.globalAlpha=a;for(const v of[-1,1]){g.fillStyle='#8a6a4c';g.fillRect(v<0?x-26-o*20:x+o*20,18,26,y-16);g.fillStyle='#5e4430';g.fillRect((v<0?x-26-o*20:x+o*20)+11,24,3,y-28)}});
    q.u.cast=1;ulAura(q.u,'#ffc070',1400);await sleep(1500);baGrollen();shake(16,2200);q.u.cast=0;q.u.pose='strike';
    const St=[];for(let i=0;i<20;i++){const p=pick(q.P);St.push([p[0]+rnd(-34,34),p[1]+rnd(-6,8),rnd(5,15),i*46])}baSteinschlag(St,900);await sleep(560);q.hit();ulWelle(q.mx,q.my,'#ffc070',230,1000);ulTruemmer(q.mx,q.my-4,40,['#6a5240','#a88460','#d0ac80']);ulRisse(q.mx,q.my,1900,'#ff9a40',14,170);zoom(q.mx,q.my-20,.16,900);await sleep(1900)},
  // Das Meer kommt, aus einer Richtung und in einem Stück
  async marun(q){ulBuehne(4300,['#04141e','#0e4660','#8ac8d0'],['#1a5a78','#04121c'],(k,a)=>{baWolken('#0a2430',a,10,14);for(let i=0;i<9;i++){g.globalAlpha=a*.5;g.fillStyle=i%2?'#c8f0ff':'#4a9ad8';g.fillRect((i*43+now/20)%360-20,UL_BODEN-6-i%3*4,26,1)}});
    q.u.cast=1;ulAura(q.u,'#8ad8ff',1300);await sleep(1050);shake(8,2000);baGrollen();
    ulBild(2300,k=>{const x=q.r<0?380-EASE.io(k)*620:-60+EASE.io(k)*620,h=126*ulA(k,.25,.2),r=q.r;g.save();for(const[d,c,a,f]of[[46,'#0a3a5a',.95,1],[22,'#1e78a8',.95,.93],[4,'#5ab8e0',.9,.8]]){g.globalAlpha=a;const X=x-r*d,P=[[X-r*420,185],[X-r*420,170-h*f*.6]];for(let i=0;i<=14;i++){const u=i/14;P.push([X-r*240*(1-u)+Math.sin(u*9+now/120)*3,170-h*f*(.7+.3*Math.pow(u,3))+Math.sin(u*7+now/160)*3])}P.push([X+r*22,170-h*f*.94],[X+r*34,170-h*f*.72],[X+r*16,170-h*f*.6],[X+r*4,120],[X+r*14,185]);ulVieleck(P,c)}
      for(let i=0;i<34;i++){const u=(i*.37+k*3)%1;ulKreis(x+r*(10+Math.sin(i*3)*22),170-h*(.55+.45*u)+Math.cos(i*5+now/90)*6,2+i%4,'#f0fcff',.85)}g.restore()});
    await sleep(980);for(const[x,y]of q.P)tkEis(x,y+3,2.1,1500,9);ulBlitz(420,'#d8f8ff',.7);q.hit();ulWelle(q.mx,q.my,'#c8f0ff',230,900);ulWucht(q.mx,q.my-16,15,900);await sleep(1600)},
  // So brannte die Welt, bevor es Namen gab
  async vharn(q){ulBuehne(5000,['#0a0000','#5a0c04','#ff6a1a'],['#5a1a0a','#140302'],(k,a)=>{ulKreis(160,UL_BODEN+30,60+k*50,'#ffb040',a*.5);ulBerge('#2a0604',60,.9,a);ulBerge('#120202',30,2.1,a);for(let i=0;i<30;i++){const u=(k*2+i*.137)%1;g.globalAlpha=a*(1-u);g.fillStyle=i%2?'#ffb040':'#ff6a20';g.fillRect(i*37%340-10,UL_BODEN-u*90,2,2)}});
    q.u.cast=1;ulAura(q.u,'#ff8a40',1500);await sleep(1200);baGrollen();shake(10,2600);
    for(let i=0;i<16;i++){const p=pick(q.P);baMeteor(p[0]+rnd(-44,44),p[1]+rnd(-10,8),['#c02a10','#ff8a30','#fff0b0'],rnd(5,11),i*75,560)}q.u.cast=0;q.u.pose='strike';baAtem(q.u,q.r*34,-26,[q.mx+(q.r<0?-34:0),q.my],1900,BA_FEUER,1.3);await sleep(1250);
    for(const[x,y]of q.P){ulSaeule(x,y,36,'#ffb040','#ff3a08',1400,1);ulBild(1700,k=>{g.save();g.globalAlpha=.9;ulFlamme(x,y+6,24,96*ulA(k,.12,.4),BA_FLAMME,x);g.restore()})}
    ulBlitz(700,'#fff0c0');q.hit();ulRisse(q.mx,q.my,2200,'#ff5a10',16,190);ulWelle(q.mx,q.my,'#ff9a40',250,1100);ulWucht(q.mx,q.my-16,20,1200,.24);ulTruemmer(q.mx,q.my-4,46,['#3a1a10','#ff8a30','#ffd060'],1.2);await sleep(2000)},
  // Die Nacht reißt am Horizont auf, und es ist ein anderer Tag
  async ysmera(q){const F_=tkRnd(46,()=>[rnd(-20,340),rnd(0,1),rnd(0,7),pick(['#ffb060','#fff0c0','#c0a0ff'])]);
    ulBuehne(4800,['#0a0620','#3a1a5a','#a04a70'],['#4a2a50','#120820'],(k,a)=>{ulSternhimmel(a*(1-ulK(k,.25,.5)));const m=ulK(k,.25,.55);if(m>0){g.globalAlpha=a*m;const v=g.createLinearGradient(0,-20,0,UL_BODEN);v.addColorStop(0,'#7ab0e0');v.addColorStop(.6,'#ffc890');v.addColorStop(1,'#fff4c0');g.fillStyle=v;g.fillRect(-60,-60,W+120,UL_BODEN+60);ulSonne(160,UL_BODEN+14-m*34,24,a*m)}ulBerge('#2a1440',20,1.7,a)});
    q.u.cast=1;const[ux,uy]=ulPC(q.u);ulAura(q.u,'#ffb070',1300);ulBild(4000,k=>ulFluegel(ux,uy-20,110,EASE.o(ulK(k,.02,.25)),'#ff9a50',ulA(k,.1,.25)*.8),1);await sleep(1600);
    ulBild(2900,k=>{g.save();for(const[x,d,p,c]of F_){const u=(k*1.3+d)%1;g.globalAlpha=Math.sin(u*Math.PI)*ulA(k,.1,.25);g.save();g.translate(x+Math.sin(u*6+p)*10,u*190-10);g.rotate(Math.sin(u*5+p));g.fillStyle=c;g.beginPath();g.ellipse(0,0,1.6,5,0,0,7);g.fill();g.restore()}g.restore()});
    shake(6,900);for(const[x,y]of q.P)ulSaeule(x,y,32,'#fff4d0','#ff9a50',1400,1);await sleep(240);ulBlitz(700,'#fff4e0');q.hit();ulWelle(q.mx,q.my,'#ffd090',230,1000);ulWucht(q.mx,q.my-16,16,1000);await sleep(1700)},
  // Der Mond steht über den sieben Steinen, das alte Rudel läuft noch einmal, und zuletzt fällt der Speer
  async rhovan(q){ulBuehne(5000,['#03051a','#14205a','#5a78c0'],['#24305a','#070a1c'],(k,a)=>{ulSternhimmel(a);ulMond(160,64-EASE.o(ulK(k,0,.35))*26,20+EASE.o(ulK(k,0,.4))*14,a,['#f4f8ff','#c8d8f8','#8ab0ff']);ulBerge('#0a1030',26,1.2,a);
      for(let i=0;i<7;i++){const x=40+i*40,h=20+i*13%9;g.globalAlpha=a;g.fillStyle='#060920';g.fillRect(x-6,UL_BODEN-h,12,h+2);g.fillRect(x-4,UL_BODEN-h-3,8,3);g.globalAlpha=a*(.4+.4*Math.sin(now/300+i));g.fillStyle='#a8ccff';g.fillRect(x-1,UL_BODEN-h+5,2,6)}});
    q.u.cast=1;ulAura(q.u,'#a8ccff',1500);ulBild(1300,k=>ulWolfskopf(160,40,1.1,.45*Math.sin(Math.min(1,k*1.6)*Math.PI/2),.8*ulA(k,.25,.25)),1);await sleep(1150);baGrollen();shake(6,1300);
    rhRudel(q.r,q.my,1500,7);await sleep(1150);q.u.cast=0;q.u.pose='strike';
    ulBild(300,k=>tkSpeer(160+(q.mx-160)*k,30+(q.my-34)*k,Math.atan2(q.my-34,q.mx-160),74,['#a8ccff','#ffffff','#5a8ae0'],6));await sleep(270);
    for(const[x,y]of q.P)ulSaeule(x,y,26,'#e8f2ff','#5a8ae0',1200,1);ulBlitz(620,'#e8f2ff');q.hit();ulRisse(q.mx,q.my,1800,'#a8ccff',14,160);ulWelle(q.mx,q.my,'#a8ccff',240,1000);ulWucht(q.mx,q.my-16,17,1000);await sleep(1600)}
};
// Wirkung: Stärke gegen jeden Gegner, dazu Element und Folgen. nach(helden) kommt, wenn die Helden wieder da sind
const waHeld=(m,f)=>{const s=stats(m),v=Math.min(Math.round(s.mhp*f),s.mhp-m.hp);if(v>0){m.hp+=v;const[x,y]=pC(m);fxHeal(x,y);healFx(m,v)}};
// Echte Schatten sind Tote, die nicht heimfinden. Vesper nimmt sie mit
const WA_SCHATTEN=new Set(['schatten','schattenhund','schattenreiter','nachtmahr']);
const WA_ENDE={
  vesper:{m:3.6,mag:1,folge:t=>{if(WA_SCHATTEN.has(t.id)&&!t.d.boss){hurt(t,t.hp,1);B.waHeimweg=1}}},
  ilvar:{m:3.1,mag:1,el:'licht',folge:t=>addSt(t,'blind',3,1)},
  linnar:{m:2.7,nach:l=>{for(const m of l)if(m.hp>0)waHeld(m,.6)},sagt:'Ein Blatt fällt auf jeden, der noch steht.'},
  aelis:{m:.62,mag:1,nach:l=>{for(const m of l)if(m.hp>0){m.eilig=3;m.st.spd+=6;const[x,y]=pC(m);fx(x,y-20,'Schneller','#a8f8ff')}},sagt:'Der Wind schiebt die Helden nach vorn.'},
  odrun:{m:2.8,nach:l=>{for(const m of l)if(m.hp>0){setBuf(m,'def',4);const[x,y]=pC(m);fxDome(x,y,'#ffc070');fx(x,y-20,'Abwehr ↑','#ffc070')}},sagt:'Der Berg steht jetzt vor den Helden.'},
  marun:{m:3,mag:1,el:'eis'},
  vharn:{m:3.7,mag:1,el:'feuer'},
  ysmera:{m:2.9,mag:1,el:'licht',nach:l=>{for(const m of l)if(m.hp<=0){m.hp=Math.ceil(stats(m).mhp/2);m.koMsg=0;const[x,y]=pC(m);tkEngel(m,1000);anim(400,k=>m.koR=1-k);healFx(m,m.hp)}},sagt:'Wer gefallen ist, wacht auf.'},
  rhovan:{m:3.2,folge:t=>setBuf(t,'mark',3),nach:l=>{for(const m of l)if(m.hp>0){setBuf(m,'atk',4);setBuf(m,'zauber',4);const[x,y]=pC(m);fx(x,y-20,'Angriff ↑','#a8ccff')}},sagt:'Das Rudel läuft jetzt neben den Helden.'}
};
async function waUltimate(m){
  const id=m.wm,E=WA_ENDE[id];quiet();planTextAus();
  await waCut(m,WA[id].u[0],m.n);B.dimT=0;
  const ts=aliveEn(),[mx,my]=ulMitte(ts),P=ts.map(eF);let fertig=0;m.stolzAn=m.stolz;
  const q={u:m,mx,my,P,r:-1,hit(){if(fertig++)return;baGrollen();for(const t of ts)if(t.hp>0){waSchaden(m,t,E.m,{mag:E.mag,el:E.el});if(t.hp>0&&E.folge)E.folge(t)}},
    zap(){const l=aliveEn();if(!l.length)return null;fertig=1;const t=pick(l);waSchaden(m,t,E.m*(1+.5/l.length),{mag:E.mag,el:E.el});return eF(t)}};
  // Ein Fehler im Bild darf den Kampf nie aufhalten: Der Treffer kommt trotzdem
  try{await WA_ULT[id](q)}catch(x){console.error(x)}
  if(id!=='aelis')q.hit();m.cast=0;m.pose=null;
  for(const t of ts)if(t.hp<=0)await afterHit(t);
  if(B.waHeimweg){B.waHeimweg=0;await bmsg('Alles, was nur noch Schatten war, darf gehen.',1300)}
  const o=WA[id].ein==='oben',u=WA[id].ein==='unten';m.steigt=u?1:0;m.run=1;m.back=!o&&!u?1:0;
  await anim(700,k=>{if(o)m.oy=-190*k;else if(u)m.oy=110*k;else m.ox=170*k;m.al=1-Math.max(0,k-.6)/.4},EASE.i);
  const l=B.wa.helden;await waZurueck();
  if(E.nach){E.nach(l);updPanel();if(E.sagt)await bmsg(E.sagt,1300);waPlaene(x=>pick(x))}
  quiet();
}
const planTextAus=()=>{if(B&&B.msgEl)B.msgEl.style.visibility='hidden'};

/* ---------- Befehle ---------- */
const waGesperrt=(m,k)=>m.letzte===k||(k==='asche'&&(m.asche||m.ascheX))||(k==='aufladen'&&(m.doppelt||m.laden))||(k==='zorn'&&m.zorn>1)||(k==='panzer'&&m.panzer>1)||(k==='stolz'&&m.stolz);
{const alt=chooseCmd;chooseCmd=async function(m){
  if(!m.wm)return alt(m);
  while(true){
    const its=WA[m.wm].k.map(f=>({l:f.n[0],f,dis:!!waGesperrt(m,f.k)}));
    const l=[{l:'Angriff',a:'atk'},...its,{l:'Abwehr',a:'def'},{l:'⟳ Auto',a:'auto'}],tip=i=>{const x=l[i];if(x&&x.f)note(x.f.d[0]);else{const p=planText();if(p)note(p);else quiet()}};tip(0);
    const r=await menu(l.map(x=>({l:gT(x.l),dis:x.dis})),{cls:'cmd',title:gT(m.n),move:tip});
    if(r<0)return'back';const x=l[r];
    if(x.a==='auto'){autoOn();return autoCmd(m)}
    if(x.a==='def')return{type:'def'};
    if(x.a==='atk'){const t=await pickEnemy();if(!t)continue;return{type:'wa',t}}
    if(x.f.z==='en'){const t=await pickEnemy();if(!t)continue;return{type:'wa',f:x.f,t}}
    return{type:'wa',f:x.f,vor:x.f.vor};
  }
}}
{const alt=autoCmd;autoCmd=function(m){
  if(!m.wm)return alt(m);
  const[a,b,c]=WA[m.wm].k,frei=f=>!waGesperrt(m,f.k),al=aliveEn(),pl=al.find(e=>e.plan&&B.runde>e.plan.r),t=pl||al.slice().sort((x,y)=>x.hp-y.hp)[0],k=m.hp/m.st.mhp;
  const selbst=()=>({type:'wa',f:c,t:c.z==='en'?t:null,vor:c.vor});
  if(pl&&frei(c)&&['lautlos','panzer','asche'].includes(c.k))return selbst();
  if(frei(c)&&(['honig','stroemung'].includes(c.k)?k<.6:c.k==='asche'?k<.5:B.wa.rest>2))return selbst();
  if(pl&&k<.35)return{type:'def'};
  if(al.length>1&&frei(b))return{type:'wa',f:b};
  if(frei(a))return{type:'wa',f:a,t};
  return frei(b)?{type:'wa',f:b}:{type:'wa',t};
}}
{const alt=doCmd;doCmd=async function(u,c){
  if(!u.wm)return alt(u,c);
  if(c.type!=='wa'||!aliveEn().length)return;
  B.stepI=0;u.stolzAn=0;const f=c.f,t=retarget(c.t),ts=aliveEn();
  // Handelt Aelis doppelt, wird beim zweiten Mal aus einer Vorbereitung ein Angriff
  if(f&&f.z==='selbst'&&waGesperrt(u,f.k)&&u.doppelt)return doCmd(u,{type:'wa',t});
  if(!f||f.z!=='selbst'){u.stolzAn=u.stolz;u.stolz=0}
  try{
    if(!f){note(`${u.n} greift ${eName(t)} an.`);const el=WA[u.wm].el;
      await waSprung(u,t,async()=>{const[x,y]=eC(t);tkKralle(x,y,1.2,WA[u.wm].c[0],-1,420);tkStern(x,y,26,WA[u.wm].c[0]);shake(5,260);waSchaden(u,t,1.15,{el})});await waNach([t])}
    else{note(`${u.n}: ${tr(f.n[0])}!`);B.dimT=f.z==='selbst'?0:1;await WA_KUNST[f.k](u,t,ts);B.dimT=0;await waNach(f.z==='en'?[t]:ts)}
  }catch(x){if(!B)throw x;console.error(x)}
  if(!B)return;u.letzte=f?f.k:null;
  Object.assign(u,{cast:0,pose:null,ox:0,oy:0,run:0,stolzAn:0});B.dimT=0;B.stepI=-1;quiet();
}}

/* ---------- Was beim Getroffenwerden geschieht ---------- */
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(!B)return;
  if(!isEnemy&&t.wm&&!o.poison){
    if(t.lautlos)return alt(t,0,isEnemy,o);
    if(t.panzer){dmg=Math.max(1,Math.round(dmg*.5));B.waWider=(B.waWider||0)+Math.round(dmg*.7)}
    if(t.zorn&&dmg>0)t.zornN=Math.min(6,(t.zornN||0)+1);
  }
  // Wieder aufstehen: Ysmera mit „Asche“, als Gegnerin einmal von selbst, ein Held mit der Phönixglut
  const auf=dmg>=t.hp&&t.hp>0&&(isEnemy?t.auf===0:t.wm?t.asche:!t.phX&&accFx(t,'phoenix')&&!(t.buf&&t.buf.engel));
  if(auf){
    if(isEnemy)t.auf=1;else if(t.wm){t.asche=0;t.ascheX=1}else t.phX=1;
    if(t.hp<2)t.hp=2;alt(t,t.hp-1,isEnemy,{...o,el:undefined});if(!B)return;if(isEnemy)planWeg(t);
    const mh=isEnemy?t.mhp:stats(t).mhp;t.hp=Math.max(1,Math.ceil(mh*(isEnemy?.4:.5)));
    setTimeout(()=>{if(!B||t.hp<=0)return;const[x,y]=isEnemy?eC(t):pC(t);burst(x,y+16,60,['#ff9a40','#ffe090','#c0a0ff','#ffffff'],{w:26,vy:-60,g:-20,stag:9,lmin:500,lmax:1100,sz:2});tkRing(x,y+18,60,'#ffb070',800,.35,5);fx(x,y-34,'Aus der Asche','#ffd090');sfx('heal');updPanel()},300*spdF());
    return}
  const r=alt(t,dmg,isEnemy,o);
  if(!isEnemy&&t.wm)t.lb=0;return r}}
{const alt=enemyTurn;enemyTurn=async function(e){
  B.waWider=0;await alt(e);if(!B)return;const w=B.waWider;B.waWider=0;
  if(w>0&&e.hp>0){const[x,y]=eC(e);tkSplitter(x,y,10,['#6a5240','#a88460','#ffc070'],1);hurt(e,w,1);await sleep(260);if(e.hp<=0)await afterHit(e)}}}
{const alt=roundEnd;roundEnd=async function(){
  for(const e of aliveEn())if(e.brand){const[x,y]=eF(e);tkFeuer(x,y,14,32,700);hurt(e,e.brand.d,1,{poison:1});await bmsg(`${eName(e)} brennt.`,600);if(--e.brand.n<=0||e.hp<=0)delete e.brand}
  const r=await alt();
  for(const m of B.pa)if(m.eilig&&--m.eilig<=0){delete m.eilig;m.st.spd-=6}
  return r}}
{const alt=battle;battle=async function(ids,o){try{return await alt(ids,o)}finally{if(S&&S.party)for(const m of S.party){delete m.phX;delete m.eilig}}}}

/* ---------- Englisch ---------- */
for(const id of WA_IDS){const w=WA[id];for(const q of[w.t,w.u,...w.k.flatMap(f=>[f.n,f.d])])I18N_D[q[0]]=q[1];
  fRegel(w.t[0]+' · noch {0} Runden',w.t[1]+' · {0} rounds left')}
Object.assign(I18N_D,{'✧ Rufen':'✧ Summon','Sonnenlöwe':'Sun Lion','Wen ruft Kael?':'Whom does Kael call?','noch 1 Runde':'1 round left','Aufgeladen':'Charged','Langsam':'Slowed','Brennt':'Burning','Schneller':'Faster','Aus der Asche':'From the ashes',
  'Kael hört nur ein Rauschen, wo ein Name sein müsste.':'Where a name should be, Kael hears only a rushing sound.',
  'Kael singt: „Wach auf, mein Land, die Nacht ist um.“':'Kael sings: “Awake, my land, the night is through.”',
  'Kael hält die Kette aus Mondsilber fest. Irgendwo klirrt es.':'Kael grips the chain of moonsilver. Somewhere, something clinks.',
  'Alles, was nur noch Schatten war, darf gehen.':'All that was only shadow is free to go.',
  'Ein Blatt fällt auf jeden, der noch steht.':'A leaf falls on everyone still standing.',
  'Der Wind schiebt die Helden nach vorn.':'The wind pushes the heroes forward.',
  'Der Berg steht jetzt vor den Helden.':'The mountain now stands before the heroes.',
  'Kael legt den Kopf in den Nacken und heult. Aus dem Dunkeln antwortet jemand.':'Kael throws back {his|her} head and howls. Something answers from the dark.','Das Rudel läuft jetzt neben den Helden.':'The pack now runs beside the heroes.',
  'Wer gefallen ist, wacht auf.':'Those who have fallen awaken.'});
fRegel('noch {0} Runden','{0} rounds left');
fRegel('{0} ist zu schwer verwundet und zieht sich zurück.','{0} is too badly wounded and withdraws.');
fRegel('{0} brennt.','{0} is burning.');
