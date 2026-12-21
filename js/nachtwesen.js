// Sunseal · Werwölfe, Halbwölfe und Vampire
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach neufiguren.js, vor abspann.js).
// Alles selbst gezeichnet. Werwölfe und Vampire kommen nur nachts, Halbwölfe nur am Tag.
// Kael kann in einer zufälligen Nacht das Angebot eines Werwolfs annehmen und wird zum Halbwolf:
// im Kampf die Technik „Wolfsgestalt“, danach Krallen, Mondbiss und Blutrausch.

/* ---------- Aussehen ---------- */
Object.assign(LK,{
  werwolf:{mon:'werwolf',dog:1,body:'#5e524a',dark:'#2e2622'},
  werwolfalt:{mon:'werwolf',dog:1,body:'#8a8a92',dark:'#45454e',alt:1},
  halbwolf:{hair:'#4a3020',hs:'wild',skin:'#d0a07a',a:{t:'leder',c:'#4a3a2a',trim:'#7a5a3a'},w:{t:'krumm',c:'#b8bcc4'},legs:'#3a2e24',boots:'#2a1e16',cape:'#3e3a40',wolfX:{fell:'#4a3020',iris:'#f0b020'}},
  halbwoelfin:{hair:'#b8b8c4',hs:'long',fem:1,skin:'#ecc8aa',a:{t:'leder',c:'#3a3040',trim:'#8a7a9a'},w:{t:'speer',c:'#b8bcc4'},legs:'#2e2834',boots:'#221c26',wolfX:{fell:'#b8b8c4',iris:'#f0b020'}},
  vampir:{hair:'#141018',hs:'back',skin:'#d8cad6',a:{t:'robe',c:'#24101c',trim:'#c0203a',sash:'#8a1028'},w:{t:'schwert',c:'#d8dce8'},cape:'#0e080e',legs:'#140c12',boots:'#0e080c',vamp:{kragen:'#7a0a20'}},
  vampirin:{hair:'#1a1020',hs:'long',fem:1,skin:'#e4d4dc',a:{t:'robe',c:'#5a0a22',trim:'#e0b040',sash:'#1a0a12'},cape:'#120810',legs:'#140c12',vamp:{kragen:'#140810',lippen:1}}
});

// Werwolf: riesig, gebeugt, zerrissene Hose, gelbe Augen
const monMake0_nw=monMake;
monMake=function(o,P,pose,fr,sw){
  if(o.mon!=='werwolf')return monMake0_nw(o,P,pose,fr,sw);
  let ox=0,oy=0;const A=(x,y,w,h,c,s)=>P.push([x+ox,y+oy,w,h,c,s]);
  const b=o.body,d=o.dark,l=adj(b,1.35),m=adj(b,.8),st=pose==='strike',ca=pose==='cast',hu=o.eye==='hurt'||pose==='hurt',bl=o.eye==='blink',
    q=sw?1:0,t=fr?1:0,ho='#3a3048',hod=adj(ho,.7),cl='#ece4d4',ey='#ffd23a';
  if(st)ox=2;
  // Schwanz
  A(0,17+q-t,3,3,d);A(1,15+q-t,3,4,b,1);A(2,14+q-t,2,2,l);
  // hinteres Bein
  A(4,20,6,5,m,1);A(4,25,3,4,d);A(3,29,5,2,d);A(3,31,1,1,cl);A(5,31,1,1,cl);
  // Rumpf: gebeugter Rücken, Mähne, helle Brust
  A(4,10+q,13,11,b,1);A(6,8+q,9,3,b,1);A(5,7+q,2,2,d);A(8,6+q,2,3,d);A(11,6+q,2,2,d);A(14,7+q,2,2,d);
  A(5,9+q,9,2,d);A(13,11+q,4,8,l,1);A(14,13+q,1,1,m);A(15,16+q,1,1,m);A(6,12+q,1,6,adj(b,1.15));
  // zerrissene Hose
  A(6,19+q,10,4,ho,1);A(6,23+q,2,1,ho);A(10,23+q,2,2,ho);A(14,23+q,2,1,ho);A(8,20+q,1,1,hod);A(12,21+q,1,2,hod);
  // vorderes Bein (Hundebein mit Sprunggelenk)
  A(11,22,5,4,b,1);A(13,26,3,4,b);A(12,30,6,2,d);A(12,31,1,1,cl);A(15,31,1,1,cl);A(17,31,1,1,cl);
  // Kopf mit langer Schnauze
  const hx=ca?-1:0,hy=ca?-3:0;
  A(14+hx,2+q+hy,7,8,b,1);A(15+hx,-1+q+hy,2,4,d);A(18+hx,-1+q+hy,2,4,d);A(15+hx,0+q+hy,1,2,'#8a5a5a');A(18+hx,0+q+hy,1,2,'#8a5a5a');
  if(ca){A(20,-4+q,3,6,b,1);A(21,-6+q,2,3,l);A(22,-7+q,1,1,'#120c0c');A(19,0+q,2,3,'#5a1a1a');A(20,-1+q,1,1,cl)}
  else{
    A(20,5+q,5,3,b,1);A(24,5+q,1,1,'#120c0c');A(20,7+q,4,1,l);
    if(st){A(20,8+q,5,3,'#5a1a1a');A(21,8+q,1,1,cl);A(23,8+q,1,1,cl);A(21,10+q,1,1,cl);A(20,11+q,4,1,b)}
    else{A(20,8+q,4,1,d);A(21,8+q,1,1,cl);A(23,8+q,1,1,cl)}
  }
  A(15+hx,8+q+hy,5,2,l);
  if(hu||bl)A(18+hx,4+q+hy,2,1,'#120c0c');else{A(18+hx,4+q+hy,2,1,ey);A(19+hx,4+q+hy,1,1,'#ffffff');A(17+hx,3+q+hy,3,1,d)}
  // Arme mit Krallen
  if(st){A(15,10,4,3,b,1);A(18,8,5,3,b,1);A(22,6,3,3,b,1);A(25,5,1,2,cl);A(25,8,1,2,cl);A(24,4,1,1,cl)}
  else if(ca){A(15,11+q,3,4,b,1);A(16,14+q,3,5,b,1);A(17,19+q,3,2,d);A(17,21+q,1,2,cl);A(19,21+q,1,2,cl)}
  else{A(15,10+q,4,4,b,1);A(16,14+q,3,7,b,1);A(16,18+q,1,2,l);A(16,21+q,4,2,d);A(16,23+q,1,2,cl);A(18,23+q,1,2,cl);A(19,23+q,1,1,cl)}
  if(o.alt){A(9,8+q,1,1,'#d8d8e0');A(12,7+q,1,1,'#d8d8e0');A(16+hx,2+q+hy,1,1,'#d8d8e0')}
  return P;
};

// Menschliche Gestalten mit Wolfsmerkmalen (Ohren, Schweif, Fänge, gelbe Augen) oder Vampirzügen
const hdMake0_nw=hdMake;
hdMake=function(o){
  const P=hdMake0_nw(o);
  if(o.mon||o.dog||o.wolf||o.child||(!o.wolfX&&!o.vamp))return P;
  const ux=(P.ho&&P.ho[0])||0,uy=(P.ho&&P.ho[1])||0,A=(x,y,w,h,c,s)=>P.push([x+ux,y+uy,w,h,c,s]),B=(x,y,w,h,c,s)=>P.unshift([x+ux,y+uy,w,h,c,s]);
  const pose=o.pose||'idle',fr=o.fr||0,sw=o.sw||0,zu=o.eye==='blink'||o.eye==='closed'||o.eye==='hurt'||pose==='ko';
  if(o.wolfX){const W=o.wolfX,f=W.fell||o.hair,fd=adj(f,.72),fl=adj(f,1.35),ir=W.iris||'#f0b020';
    // Schweif hinter dem Körper (zuerst gezeichnet, damit er hinten liegt)
    const s=pose==='strike'||pose==='run'?2:sw;
    B(19,24-s,3,3,fd);B(18,21,3,4,f,1);B(21,22-s,2,3,f);B(22,20-s,2,3,fl);
    // spitze Ohren
    A(9,-1,3,4,fd,1);A(10,-3,2,2,fd);A(10,-1,1,3,'#d88a8a');A(13,-1,3,4,fd,1);A(14,-3,2,2,fd);A(14,-1,1,3,'#d88a8a');A(10,-3,1,1,fl);A(14,-3,1,1,fl);
    // gelbe Augen und Fänge
    if(!zu){A(8,8,2,2,ir);A(9,9,1,1,'#2a1408');A(8,8,1,1,'#fff6c0');if(o.pid)A(8,10,1,1,ir)}
    A(8,12,1,1,'#ffffff');A(9,12,1,1,'#f4f0f0');
    // Krallen an der vorderen Hand
    
  }
  if(o.vamp){const V=o.vamp;
    // hoher Kragen am Umhang
    B(15,8,4,6,V.kragen,1);B(18,7,2,4,V.kragen);
    if(!zu){A(8,8,2,2,'#e01830');A(9,9,1,1,'#3a0010');A(8,8,1,1,'#ffd0d8')}
    if(V.lippen)A(8,11,2,1,'#b01030');
    A(8,12,1,1,'#ffffff');
  }
  return P;
};
// Kaels Halbwolf-Gestalt im Kampf
const lookOf0_nw=lookOf;
lookOf=function(m){const l=lookOf0_nw(m);if(m&&m.id==='kael'&&m.wolfG)return{...l,wolfX:{fell:l.hair||'#d8b040',iris:'#f0b020'}};return l};

/* ---------- Gegner ---------- */
Object.assign(EN,{
  werwolf:{real:1,lvS:1,noEsc:1,big:1,n:'Werwolf',tn:'Werwolf',look:'werwolf',hp:330,atk:26,def:9,mag:6,spd:13,xp:95,g:40,sk:'werwolf',wk:'feuer',lines:['*Ein Heulen, das die Grillen verstummen lässt*','*Gelbe Augen im Unterholz*','*Krallen kratzen über Stein*']},
  werwolfalt:{real:1,lvS:1,noEsc:1,big:1,n:'Grauer Werwolf',tn:'Grauer Werwolf',look:'werwolfalt',hp:400,atk:28,def:11,mag:6,spd:12,xp:120,g:55,sk:'werwolf',wk:'feuer',lines:['*Ein altes, tiefes Knurren*','*Narben unter grauem Fell*','*Er wartet. Er hat Zeit.*']},
  vampir:{real:1,lvS:1,noEsc:1,n:'Vampir',tn:'Vampir',look:'vampir',hp:210,atk:21,def:7,mag:24,spd:16,xp:70,g:60,sk:'vampir',wk:'licht',rs:'eis',lines:['*Ein höfliches Lächeln mit zu langen Zähnen*','*Der Umhang verschluckt das Mondlicht*','„Welch warmes Blut ihr habt.“']},
  vampirin:{real:1,lvS:1,noEsc:1,n:'Vampirin',tn:'Vampirin',look:'vampirin',hp:185,atk:18,def:6,mag:26,spd:18,xp:70,g:60,sk:'vampir',wk:'licht',rs:'eis',lines:['*Ein Lachen wie Glas*','„Komm näher, Ritter. Ich beiße nur ein bisschen.“','*Ihre Augen glühen rot*']},
  halbwolf:{real:1,lvS:1,noEsc:1,n:'Halbwolf',tn:'Halbwolf',look:'halbwolf',hp:135,atk:21,def:7,mag:4,spd:16,xp:40,g:22,sk:'halbwolf',wk:'feuer',lines:['*Er schnuppert in die Luft*','„Ihr riecht nach Orden.“','*Ein Knurren hinter gefletschten Zähnen*']},
  halbwoelfin:{real:1,lvS:1,noEsc:1,n:'Halbwölfin',tn:'Halbwölfin',look:'halbwoelfin',hp:120,atk:19,def:6,mag:6,spd:19,xp:40,g:22,sk:'halbwolf',wk:'feuer',lines:['*Sie lacht mit spitzen Zähnen*','„Am Tag sind wir fast wie ihr.“','*Ihr Schweif peitscht durchs Gras*']}
});
Object.assign(EN.harpyie,{sk:'harpyie',lines:['*Ein lockendes Lachen*','*Ein süßes, fremdes Lied*','*Sie wirft dir einen Blick zu*']});
Object.assign(LORE,{
  harpyie:['Halb Frau, halb Raubvogel. Ihr Lied lockt Wanderer vom Weg, ihre Krallen tun den Rest.','Halb Frau, halb Raubvogel. Wer ihrem Lied folgt, wacht ohne Geldbeutel auf. Oder gar nicht.'],
  werwolf:['Ein Mensch, den der Mond zum Tier macht. Der Orden sagt, sie seien die Hunde der Schatten.','Ein Mensch, den der Mond zum Tier macht. Sie jagen nur nachts, und sie jagen alles.'],
  werwolfalt:['Ein alter Werwolf mit grauem Fell. Je älter, desto stärker.','Ein alter Werwolf mit grauem Fell. Man sagt, er hat mehr Ordensritter gefressen als Schafe.'],
  vampir:['Ein Blutsauger in edlem Gewand. Licht verbrennt ihn.','Ein Blutsauger in edlem Gewand. Er trinkt, um zu heilen. Licht verbrennt ihn.'],
  vampirin:['Eine Vampirin. Ihr Blick macht Männer schläfrig und willig.','Eine Vampirin. Ihr Blick lässt Wache und Willen einschlafen. Licht verbrennt sie.'],
  halbwolf:['Ein Halbwesen: halb Mensch, halb Wolf. Sie wandern nur am Tag.','Ein Halbwesen: halb Mensch, halb Wolf. Nachts verstecken sie sich vor ihren großen Brüdern.'],
  halbwoelfin:['Eine Halbwölfin. Schnell, wachsam und stolz auf ihr Erbe.','Eine Halbwölfin. Schnell, wachsam und stolz auf ihr Erbe. Sie lässt sich nicht zähmen.']
});
// Nachts: Werwölfe und Vampire (zusätzlich zu den Schatten). Tagsüber im Freien: Halbwölfe.
NIGHT_ENC.push(['werwolf'],['vampir'],['vampirin','vampir'],['werwolfalt'],['vampirin','flatter','flatter']);
const NW_TAG=[['halbwolf'],['halbwoelfin'],['halbwolf','halbwoelfin'],['halbwoelfin','halbwoelfin']];
const NW_TAG_P=.12;
const nwTagOk=()=>S&&!isNight()&&OUTDOOR.has(S.map)&&!S.flags.route&&S.flags.intro&&Math.random()<NW_TAG_P;
async function nwTagKampf(){await battle(pick(NW_TAG),{intro:'Halbwölfe stellen sich euch in den Weg!'})}

/* ---------- Techniken der Gegner ---------- */
const NW_ESK={
  async harpyie(e,t,r){const nm=eName(e);
    if(r<.3){note(`${nm}: Lockgesang!`);await castE(e,'#ff9ac8');fxNotes(eC(e),pC(t),'#ffb0d8',4,900);await sleep(900);const[x,y]=pC(t);burst(x,y,10,['#ffb0d8','#ffffff'],{vmax:30,g:-30});
      if(!addSt(t,'schlaf',2,0))fx(x,y-20,'Wirkt nicht','#b0b0c0');else fx(x,y-30,'Betört','#ffb0d8');await sleep(400);quiet();return 1}
    if(r<.5){note(`${nm}: Krallenhieb!`);const{d}=phys(e,t,1.35);await lungeE(e,t,async()=>{const[x,y]=pC(t);fxClaw(x,y,'#ffb0d8');hurt(t,d,0)},{jump:16});quiet();return 2}
  },
  async werwolf(e,t,r){const nm=eName(e);
    if(r<.28){note(`${nm}: Zerfleischen!`);const{d}=phys(e,t,1.7);await lungeE(e,t,async()=>{const[x,y]=pC(t);fxClaw(x,y,'#ff4a3a');fxClaw(x+4,y+3,'#ff8a6a');shake(7,360);hurt(t,d,0,{heavy:1});if(t.hp>0&&Math.random()<.4)addSt(t,'gift',1,0)},{jump:14});quiet();return 2}
    if(r<.42&&!(e.buf&&e.buf.atk)){note(`${nm}: Blutmondgeheul!`);await castE(e,'#ff6a4a');shake(4,500);const[x,y]=eC(e);fxRing(x,y,'#ff6a4a');e.buf=e.buf||{};e.buf.atk=3;fx(x,y-e.s*10-8,'Angriff ↑','#ff9a6a');
      for(const m of alivePa())if(Math.random()<.3){m.buf=m.buf||{};m.buf.schwach=2;const[px,py]=pC(m);fx(px,py-20,'Angst','#d0c0ff')}await sleep(500);quiet();return 1}
  },
  async vampir(e,t,r){const nm=eName(e),fem=e.id==='vampirin';
    if(r<.28){note(`${nm}: Blutbiss!`);const{d}=phys(e,t,1.3);await lungeE(e,t,async()=>{const[x,y]=pC(t);fxClaw(x,y,'#c0102a');burst(x,y,14,['#c0102a','#ff4a5a','#5a0010'],{vmax:70});hurt(t,d,0)},{jump:6});
      if(d>0){const v=Math.min(e.mhp-e.hp,Math.round(d*.8));if(v>0){e.hp+=v;const[x,y]=eC(e);fxHeal(x,y,'#ff6a7a');fx(x,y-10,'+'+v,'#ff9aa8')}}quiet();return 2}
    if(r<(fem?.48:.4)){note(`${nm}: Bezaubernder Blick!`);await castE(e,'#ff3a5a');const[x,y]=pC(t);burst(x,y-6,12,['#ff3a5a','#ffffff'],{vmax:30,g:-20});
      if(!addSt(t,'schlaf',2,0))fx(x,y-20,'Wirkt nicht','#b0b0c0');await sleep(450);quiet();return 1}
    if(r<.55){note(`${nm}: Fledermausschwarm!`);await castE(e,'#5a3a6a');for(const m of alivePa()){const[x,y]=pC(m);burst(x,y,14,['#2a1a34','#5a3a6a','#ff3a5a'],{vmax:100});hurt(m,magi(e,m,.6),0);if(Math.random()<.25)addSt(m,'blind',2,0);await sleep(70)}await sleep(400);quiet();return 3}
  },
  async halbwolf(e,t,r){const nm=eName(e);
    if(r<.3){note(`${nm}: Krallenwirbel!`);await lungeE(e,t,async()=>{for(let i=0;i<2;i++){const[x,y]=pC(t);fxClaw(x+i*3,y+i*2,'#ffd080');hurt(t,phys(e,t,.85).d,0);await sleep(160)}},{jump:12});quiet();return 2}
    if(r<.4&&!(e.buf&&e.buf.atk)){note(`${nm}: Wittern!`);await castE(e,'#ffd080');const[x,y]=eC(e);fxRing(x,y,'#ffd080');e.buf=e.buf||{};e.buf.atk=3;fx(x,y-e.s*10-8,'Angriff ↑','#ff9a6a');await sleep(400);quiet();return 1}
  }
};
const enemyTurn0_nw=enemyTurn;
enemyTurn=async function(e){
  const h=e&&e.d&&NW_ESK[e.d.sk];
  if(h&&B){const al=alivePa();if(!al.length)return;const t=pick(al);const r=await h(e,t,Math.random());
    if(r){if(r===2&&t.hp<=0)await bmsg(`${t.n} geht zu Boden!`,700);if(r===3)for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return}}
  return enemyTurn0_nw(e);
};

/* ---------- Kael als Halbwolf ---------- */
Object.assign(SK,{
  wolfsgestalt:{n:'Wolfsgestalt',mp:6,t:'self',d:'Kael wird für diesen Kampf zum Halbwolf: mehr Angriff und Tempo, neue Techniken.'},
  mondklaue:{n:'Mondklaue',mp:5,t:'en',d:'Drei schnelle Krallenhiebe. Die Wunden bluten.'},
  blutrausch:{n:'Blutrausch',mp:10,t:'all',d:'Wilder Sturm durch alle Gegner. Kael heilt sich am Blut.'}
});
const skillsOf0_nw=skillsOf;
skillsOf=function(m){const ks=skillsOf0_nw(m);if(m&&m.id==='kael'&&S&&S.flags&&S.flags.halbwolf){if(m.wolfG)ks.push('mondklaue','blutrausch');else ks.push('wolfsgestalt')}return ks};
const NW_PSK={
  async wolfsgestalt(u){await castP(u,'#f0b020');const[x,y]=pC(u);shake(6,500);B.flashAll=T0()+90;burst(x,y,30,['#f0b020','#5e524a','#ffffff'],{vmax:120});fxRing(x,y,'#f0b020');
    u.wolfG=1;u.st.atk=Math.round(u.st.atk*1.35);u.st.spd+=4;u.st.def=Math.round(u.st.def*1.1);sfx('lvl');
    fx(x,y-24,'Halbwolf','#f0b020');await sleep(500);await uncastP(u);quiet();
    if(!S.flags.wolfG1){S.flags.wolfG1=1;await bmsg(`${u.n}s Augen werden gelb. Krallen brechen aus den Fingern.`,1600)}},
  async mondklaue(u,c){const t=retarget(c.t);if(!t)return;
    await meleeP(u,t,async()=>{for(let i=0;i<3;i++){if(t.hp<=0)break;const[x,y]=eC(t);fxSlash(x-3+i*3,y-3+i*3,'#f0d080',i===2);hurt(t,phys(u,t,.7).d,1,{heavy:i===2});await sleep(110)}if(t.hp>0&&Math.random()<.5)addSt(t,'gift',1,1)},{jump:1,hold:200});
    quiet();await afterHit(t)},
  async blutrausch(u){const ts=aliveEn();await castP(u,'#c0102a');let sum=0;
    for(const t of ts){const[x,y]=eC(t);fxSlash(x-3,y,'#ff4a3a',true);fxSlash(x+3,y+2,'#f0d080',true);burst(x,y,16,['#c0102a','#ff6a5a','#ffffff'],{vmax:120});const hp0=t.hp;hurt(t,phys(u,t,1.05).d,1,{heavy:1});sum+=hp0-t.hp;await sleep(120)}
    shake(6,380);const v=Math.min(u.st.mhp-u.hp,Math.round(sum*.25));if(v>0){u.hp+=v;const[x,y]=pC(u);fxHeal(x,y,'#ff9aa8');healFx(u,v)}
    await uncastP(u);quiet();for(const t of ts)await afterHit(t)}
};
const doCmd0_nw=doCmd;
doCmd=async function(u,c){
  if(c&&c.type==='sk'&&NW_PSK[c.k]){const sk=SK[c.k];B.stepI=B.pa.indexOf(u);
    if(u.mp<sk.mp){await bmsg(`${u.n} hat zu wenig MP.`,700);return}
    u.mp-=sk.mp;updPanel();B.dimT=1;note(`${u.n}: ${sk.n}!`);await NW_PSK[c.k](u,c);return}
  return doCmd0_nw(u,c);
};
// Die Verwandlung hält nur einen Kampf lang
const battle0_nw=battle;
battle=async function(ids,o){try{return await battle0_nw(ids,o)}finally{if(S&&S.party)for(const m of S.party)delete m.wolfG}};

/* ---------- Das Angebot des Werwolfs ---------- */
// Zufällige Nacht, aber spätestens nach NW_ANGEBOT_SICHER Schritten im Dunkeln kommt er bestimmt
const NW_ANGEBOT_P=.012,NW_ANGEBOT_SICHER=70,NW_ANGEBOT_MAX=3;
const nwAngebotOk=()=>S&&mode==='walk'&&isNight()&&OUTDOOR.has(S.map)&&!S.flags.route&&!S.flags.endB&&S.flags.intro&&(S.flags.nacht1||S.chap>=2)&&!S.flags.halbwolf
  &&(S.flags.wolfNein||0)<NW_ANGEBOT_MAX&&S.flags.wolfAngN!==nachtNr()&&((S.nwS=(S.nwS||0)+1)>=NW_ANGEBOT_SICHER||Math.random()<NW_ANGEBOT_P);
async function nwAngebot(){
  const f=S.flags;f.wolfAngN=nachtNr();S.nwS=0;const W=t=>say('Werwolf',t),zweit=(f.wolfNein||0)>0;
  if(!zweit){
    await Nar('Zwischen den Bäumen leuchten zwei gelbe Augen. Ein Werwolf tritt ins Mondlicht. Er greift nicht an.');
    await W('Ruhig, {Siegelträger|Siegelträgerin}. Ich bin nicht zum Kämpfen gekommen.');
    if(S.seal)await K('Ein Ungeheuer, das spricht. Das Licht hat mich vor euresgleichen gewarnt.');
    await W('Dein Licht warnt dich vor vielem. Ich rieche Angst an dir. Und Wut. Das gefällt mir.');
    await W('Ich biete dir mein Blut. Am Tag bleibst du, wer du bist. Im Kampf wirst du, was du sein willst: halb Mensch, halb Wolf.');
    await W('Krallen, die durch Stahl gehen. Ein Rausch, der deine Wunden schließt. Und niemand, der dich je wieder jagt.');
  }else{
    await Nar('Wieder diese gelben Augen am Waldrand. Der Werwolf ist zurück.');
    await W('Der Mond fragt noch einmal, {Kleiner|Kleine}. Mein Blut gegen deine Angst.');
  }
  if(has('wolf'))await say('Nox','*legt die Ohren an und winselt leise*');
  if(!zweit){
    if(has('lyra'))await Ly('Kael, nein. Was immer er verspricht, es hat einen Preis.');
    if(has('cassian'))await say('Cassian','Tierblut in einem Streiter des Lichts? Das ist Ketzerei!');
    if(has('brann'))await Br('Krallen hätt ich auch gern. Aber ich trau keinem, der so freundlich grinst.');
    if(has('serana'))await say('Serana','Nehmt es. Ein Geschenk, das niemand sonst hat, ist die beste Sorte Geschenk.');
  }
  const r=await ask('Was tut Kael?',['Das Blut annehmen','Ablehnen'],'Werwolf');
  if(r===0){f.halbwolf=1;
    await Nar('Der Werwolf ritzt sich die Pranke auf. Kael trinkt. Das Blut schmeckt nach Eisen und nach nassem Wald.');
    await Nar('Das Siegel auf Kaels Brust glüht auf und wird dann still. Etwas Wildes hat sich daneben eingenistet.');
    await K('Ich höre... alles. Jedes Herz im Wald. Das Licht hat mir eine neue Waffe geschenkt.');
    await W('Das Licht? Glaub, was du willst, {Kleiner|Kleine}. Wir sehen uns bei Vollmond.');
    if(has('wolf'))await say('Nox','*schnuppert lange an Kael und wedelt dann zögernd*');
    await Nar('Neue Technik: Wolfsgestalt. Im Kampf kann sich Kael in einen Halbwolf verwandeln und lernt Mondklaue und Blutrausch.');
  }else{f.wolfNein=(f.wolfNein||0)+1;
    await K('Ich brauche dein Blut nicht. Das Licht genügt mir.');
    await W(f.wolfNein>=NW_ANGEBOT_MAX?'Dann eben nicht. Der Mond fragt kein viertes Mal.':'Heute noch. Der Mond fragt wieder.');
    await Nar('Der Werwolf verschwindet zwischen den Bäumen, so lautlos, wie er kam.');
  }
  save();return true;
}
async function nwNacht(){if(!nwAngebotOk())return false;return nwAngebot()}

/* ---------- Englisch ---------- */
I18N_P.push(['{0}: Lockgesang!','{0}: Siren Song!'],['{0}: Krallenhieb!','{0}: Talon Strike!'],['{0}: Zerfleischen!','{0}: Maul!'],['{0}: Blutmondgeheul!','{0}: Blood Moon Howl!'],
  ['{0}: Blutbiss!','{0}: Blood Bite!'],['{0}: Bezaubernder Blick!','{0}: Enthralling Gaze!'],['{0}: Fledermausschwarm!','{0}: Bat Swarm!'],['{0}: Krallenwirbel!','{0}: Claw Flurry!'],['{0}: Wittern!','{0}: Catch the Scent!'],
  ['{0}: Wolfsgestalt!','{0}: Wolf Form!'],['{0}: Mondklaue!','{0}: Moon Claw!'],['{0}: Blutrausch!','{0}: Blood Frenzy!'],
  ['{0}s Augen werden gelb. Krallen brechen aus den Fingern.',"{0}'s eyes turn yellow. Claws burst from {0}'s fingertips."]);
for(const[de,en]of I18N_P.slice(-13)){const names=[];const src=de.split(/(\{\d+\})/).map(p=>{const m=/^\{(\d+)\}$/.exec(p);if(m){names.push(m[1]);return '([\\s\\S]+?)'}return p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('');I18N_RX.unshift({rx:new RegExp('^'+src+'$'),names,en})}
Object.assign(I18N_D,{
  'Werwolf':'Werewolf','Grauer Werwolf':'Grey Werewolf','Vampir':'Vampire','Vampirin':'Vampire Lady','Halbwolf':'Half-Wolf','Halbwölfin':'Half-Wolf Woman',
  '*Ein Heulen, das die Grillen verstummen lässt*':'*A howl that silences the crickets*','*Gelbe Augen im Unterholz*':'*Yellow eyes in the undergrowth*','*Krallen kratzen über Stein*':'*Claws scrape across stone*',
  '*Ein altes, tiefes Knurren*':'*An old, deep growl*','*Narben unter grauem Fell*':'*Scars beneath grey fur*','*Er wartet. Er hat Zeit.*':'*He waits. He has time.*',
  '*Ein höfliches Lächeln mit zu langen Zähnen*':'*A polite smile with teeth that are too long*','*Der Umhang verschluckt das Mondlicht*':'*The cloak swallows the moonlight*','„Welch warmes Blut ihr habt.“':'“What warm blood you have.”',
  '*Ein Lachen wie Glas*':'*A laugh like glass*','„Komm näher, Ritter. Ich beiße nur ein bisschen.“':'“Come closer, knight. I only bite a little.”','*Ihre Augen glühen rot*':'*Her eyes glow red*',
  '*Er schnuppert in die Luft*':'*He sniffs the air*','„Ihr riecht nach Orden.“':'“You smell of the Order.”','*Ein Knurren hinter gefletschten Zähnen*':'*A growl behind bared teeth*',
  '*Sie lacht mit spitzen Zähnen*':'*She laughs through pointed teeth*','„Am Tag sind wir fast wie ihr.“':'“By day we’re almost like you.”','*Ihr Schweif peitscht durchs Gras*':'*Her tail lashes through the grass*',
  '*Ein lockendes Lachen*':'*An inviting laugh*','*Ein süßes, fremdes Lied*':'*A sweet, strange song*','*Sie wirft dir einen Blick zu*':'*She throws you a look*',
  'Halb Frau, halb Raubvogel. Ihr Lied lockt Wanderer vom Weg, ihre Krallen tun den Rest.':'Half woman, half bird of prey. Her song lures travellers off the road. Her talons do the rest.',
  'Halb Frau, halb Raubvogel. Wer ihrem Lied folgt, wacht ohne Geldbeutel auf. Oder gar nicht.':'Half woman, half bird of prey. Follow her song and you wake up without your purse. Or not at all.',
  'Ein Mensch, den der Mond zum Tier macht. Der Orden sagt, sie seien die Hunde der Schatten.':'A person the moon turns into a beast. The Order calls them the hounds of the shadows.',
  'Ein Mensch, den der Mond zum Tier macht. Sie jagen nur nachts, und sie jagen alles.':'A person the moon turns into a beast. They hunt only at night, and they hunt everything.',
  'Ein alter Werwolf mit grauem Fell. Je älter, desto stärker.':'An old werewolf with grey fur. The older, the stronger.',
  'Ein alter Werwolf mit grauem Fell. Man sagt, er hat mehr Ordensritter gefressen als Schafe.':'An old werewolf with grey fur. They say he has eaten more Order knights than sheep.',
  'Ein Blutsauger in edlem Gewand. Licht verbrennt ihn.':'A bloodsucker in fine clothes. Light burns him.',
  'Ein Blutsauger in edlem Gewand. Er trinkt, um zu heilen. Licht verbrennt ihn.':'A bloodsucker in fine clothes. He drinks to heal. Light burns him.',
  'Eine Vampirin. Ihr Blick macht Männer schläfrig und willig.':'A vampire lady. Her gaze makes men drowsy and willing.',
  'Eine Vampirin. Ihr Blick lässt Wache und Willen einschlafen. Licht verbrennt sie.':'A vampire lady. Her gaze puts guards and willpower to sleep. Light burns her.',
  'Ein Halbwesen: halb Mensch, halb Wolf. Sie wandern nur am Tag.':'A half-blood: half human, half wolf. They only roam by day.',
  'Ein Halbwesen: halb Mensch, halb Wolf. Nachts verstecken sie sich vor ihren großen Brüdern.':'A half-blood: half human, half wolf. At night they hide from their bigger brothers.',
  'Eine Halbwölfin. Schnell, wachsam und stolz auf ihr Erbe.':'A half-wolf woman. Fast, watchful and proud of her blood.',
  'Eine Halbwölfin. Schnell, wachsam und stolz auf ihr Erbe. Sie lässt sich nicht zähmen.':'A half-wolf woman. Fast, watchful and proud of her blood. She will not be tamed.',
  'Halbwölfe stellen sich euch in den Weg!':'Half-wolves block your path!','Betört':'Charmed','Angst':'Fear',
  'Wolfsgestalt':'Wolf Form','Mondklaue':'Moon Claw','Blutrausch':'Blood Frenzy',
  'Kael wird für diesen Kampf zum Halbwolf: mehr Angriff und Tempo, neue Techniken.':'Kael becomes a half-wolf for this battle: more attack and speed, new techniques.',
  'Drei schnelle Krallenhiebe. Die Wunden bluten.':'Three quick claw strikes. The wounds bleed.',
  'Wilder Sturm durch alle Gegner. Kael heilt sich am Blut.':'A wild rampage through every enemy. Kael heals on their blood.',
  'Zwischen den Bäumen leuchten zwei gelbe Augen. Ein Werwolf tritt ins Mondlicht. Er greift nicht an.':'Two yellow eyes glow between the trees. A werewolf steps into the moonlight. He does not attack.',
  'Ruhig, {Siegelträger|Siegelträgerin}. Ich bin nicht zum Kämpfen gekommen.':'Easy, seal-bearer. I didn’t come to fight.',
  'Ruhig, Siegelträger. Ich bin nicht zum Kämpfen gekommen.':'Easy, seal-bearer. I didn’t come to fight.','Ruhig, Siegelträgerin. Ich bin nicht zum Kämpfen gekommen.':'Easy, seal-bearer. I didn’t come to fight.',
  'Ein Ungeheuer, das spricht. Das Licht hat mich vor euresgleichen gewarnt.':'A monster that talks. The Light warned me about your kind.',
  'Dein Licht warnt dich vor vielem. Ich rieche Angst an dir. Und Wut. Das gefällt mir.':'Your Light warns you about a lot of things. I can smell fear on you. And anger. I like that.',
  'Ich biete dir mein Blut. Am Tag bleibst du, wer du bist. Im Kampf wirst du, was du sein willst: halb Mensch, halb Wolf.':'I’m offering you my blood. By day you stay who you are. In battle you become what you want to be: half human, half wolf.',
  'Krallen, die durch Stahl gehen. Ein Rausch, der deine Wunden schließt. Und niemand, der dich je wieder jagt.':'Claws that go through steel. A frenzy that closes your wounds. And nobody will ever hunt you again.',
  'Wieder diese gelben Augen am Waldrand. Der Werwolf ist zurück.':'Those yellow eyes again at the edge of the woods. The werewolf is back.',
  'Der Mond fragt noch einmal, {Kleiner|Kleine}. Mein Blut gegen deine Angst.':'The moon is asking again, little one. My blood for your fear.',
  'Der Mond fragt noch einmal, Kleiner. Mein Blut gegen deine Angst.':'The moon is asking again, little one. My blood for your fear.','Der Mond fragt noch einmal, Kleine. Mein Blut gegen deine Angst.':'The moon is asking again, little one. My blood for your fear.',
  '*legt die Ohren an und winselt leise*':'*flattens his ears and whimpers softly*',
  'Kael, nein. Was immer er verspricht, es hat einen Preis.':'Kael, no. Whatever he’s promising, it comes at a price.',
  'Kaela, nein. Was immer er verspricht, es hat einen Preis.':'Kaela, no. Whatever he’s promising, it comes at a price.',
  'Tierblut in einem Streiter des Lichts? Das ist Ketzerei!':'Beast blood in a champion of the Light? That’s heresy!',
  'Krallen hätt ich auch gern. Aber ich trau keinem, der so freundlich grinst.':'I wouldn’t mind some claws myself. But I don’t trust anyone who grins that nicely.',
  'Nehmt es. Ein Geschenk, das niemand sonst hat, ist die beste Sorte Geschenk.':'Take it. A gift nobody else has is the best kind of gift.',
  'Was tut Kael?':'What does Kael do?','Was tut Kaela?':'What does Kaela do?','Das Blut annehmen':'Accept the blood','Ablehnen':'Refuse',
  'Der Werwolf ritzt sich die Pranke auf. Kael trinkt. Das Blut schmeckt nach Eisen und nach nassem Wald.':'The werewolf slits open his paw. Kael drinks. The blood tastes of iron and wet forest.',
  'Der Werwolf ritzt sich die Pranke auf. Kaela trinkt. Das Blut schmeckt nach Eisen und nach nassem Wald.':'The werewolf slits open his paw. Kaela drinks. The blood tastes of iron and wet forest.',
  'Das Siegel auf Kaels Brust glüht auf und wird dann still. Etwas Wildes hat sich daneben eingenistet.':'The seal on Kael’s chest flares and then falls quiet. Something wild has settled in beside it.',
  'Das Siegel auf Kaelas Brust glüht auf und wird dann still. Etwas Wildes hat sich daneben eingenistet.':'The seal on Kaela’s chest flares and then falls quiet. Something wild has settled in beside it.',
  'Ich höre... alles. Jedes Herz im Wald. Das Licht hat mir eine neue Waffe geschenkt.':'I can hear... everything. Every heart in the forest. The Light has given me a new weapon.',
  'Das Licht? Glaub, was du willst, {Kleiner|Kleine}. Wir sehen uns bei Vollmond.':'The Light? Believe what you like, little one. See you at the full moon.',
  'Das Licht? Glaub, was du willst, Kleiner. Wir sehen uns bei Vollmond.':'The Light? Believe what you like, little one. See you at the full moon.','Das Licht? Glaub, was du willst, Kleine. Wir sehen uns bei Vollmond.':'The Light? Believe what you like, little one. See you at the full moon.',
  '*schnuppert lange an Kael und wedelt dann zögernd*':'*sniffs Kael for a long time, then wags hesitantly*','*schnuppert lange an Kaela und wedelt dann zögernd*':'*sniffs Kaela for a long time, then wags hesitantly*',
  'Neue Technik: Wolfsgestalt. Im Kampf kann sich Kael in einen Halbwolf verwandeln und lernt Mondklaue und Blutrausch.':'New technique: Wolf Form. In battle Kael can turn into a half-wolf and gains Moon Claw and Blood Frenzy.',
  'Neue Technik: Wolfsgestalt. Im Kampf kann sich Kaela in einen Halbwolf verwandeln und lernt Mondklaue und Blutrausch.':'New technique: Wolf Form. In battle Kaela can turn into a half-wolf and gains Moon Claw and Blood Frenzy.',
  'Ich brauche dein Blut nicht. Das Licht genügt mir.':'I don’t need your blood. The Light is enough for me.',
  'Dann eben nicht. Der Mond fragt kein viertes Mal.':'Suit yourself. The moon won’t ask a fourth time.','Heute noch. Der Mond fragt wieder.':'For tonight. The moon will ask again.',
  'Der Werwolf verschwindet zwischen den Bäumen, so lautlos, wie er kam.':'The werewolf vanishes between the trees, as silently as he came.'
});
