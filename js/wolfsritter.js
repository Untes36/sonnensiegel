// Sunseal · Die Wolfsritter, Elite von König Severus
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach nachtwesen.js, vor abspann.js).
// Alles selbst gezeichnet. Ritter in dunklem Stahl mit Wolfsohren am Helm, dazu gepanzerte graue Kriegswölfe.
// Kapitel 3: Wachen vor dem Palast, Zwinger mit Zwingermeisterin Ragna und der alten Wölfin Asche (Nox' Mutter).
// Kapitel 4 (auf dem Weg zur Kathedrale): Wolfsritter jagen Kael, Marschall Wulfhart auf seinem Riesenwolf
// stellt die Gruppe vor der Kathedrale, und ein Wolfsritter mit Wolf kämpft an Magnus' Seite.

/* ---------- Aussehen ---------- */
const WR_STAHL='#4a505e',WR_ROT='#7a1020',WR_SILBER='#c0c8d4';
Object.assign(LK,{
  wolfsritter:{hair:'#3a3030',hs:'short',skin:'#e8c09a',a:{t:'platte',c:'#5a6070',tab:WR_ROT,trim:WR_SILBER},h:{t:'helm',c:WR_STAHL},w:{t:'lang',c:'#d8dce8'},cape:WR_ROT,legs:'#2a2a34',wolfHelm:1},
  wolfsritterin:{hair:'#5a3a28',hs:'long',hmid:1,fem:1,skin:'#ecc8aa',a:{t:'platte',c:'#5a6070',tab:WR_ROT,trim:WR_SILBER},h:{t:'helm',c:WR_STAHL},w:{t:'speer',c:'#d8dce8'},cape:WR_ROT,legs:'#2a2a34',wolfHelm:1},
  // Kriegswolf im Kampf (Kopf zeigt nach rechts zur Gruppe) und auf der Karte
  kriegswolf:{wolf:1,body:'#6a6a74',dark:'#34343e',a:{t:'wolf',c:WR_STAHL,trim:WR_SILBER,tab:WR_ROT},h:{c:'#8a909e'},w:{c:'#c0c4cc'}},
  kriegswolfK:{dog:1,body:'#6a6a74',dark:'#34343e'},
  asche:{dog:1,body:'#9a9aa2',dark:'#55555e'},
  ragna:{hair:'#cfcfd6',hs:'tied',fem:1,skin:'#dcb492',a:{t:'leder',c:'#5a4030',trim:'#7a5a3a'},legs:'#3a2e24',boots:'#2a1e16'},
  wulfhartP:{hair:'#d8d8e0',hs:'short',beard:'#d8d8e0',skin:'#e0b890',a:{t:'platte',c:'#5a6070',tab:WR_ROT,trim:WR_SILBER},cape:WR_ROT,legs:'#2a2a34',w:{t:'lang',c:'#d8dce8'}},
  wulfhart:{mon:'wolfreiter',dog:1,body:'#7a7a84',dark:'#3e3e48'}
});
Object.assign(PFACE,{
  ragna:{eye:'small',iris:'#7a6a4a',hs:'part',ey:29,ex:7,fem:1,old:1},
  wulfhartP:{eye:'sharp',iris:'#8a9aa8',hs:'short',ey:29,ex:7,jaw:2,old:1,scar:1,stub:1}
});
Object.assign(PORT,{Wolfsritter:'wolfsritter',Wolfsritterin:'wolfsritterin','Zwingermeisterin Ragna':'ragna',Ragna:'ragna','Marschall Wulfhart':'wulfhartP',Wulfhart:'wulfhartP'});

// Helm mit Wolfsohren und einer Schnauze als Visier
const hdMake0_wr=hdMake;
hdMake=function(o){
  const P=hdMake0_wr(o);
  if(!o.wolfHelm||o.mon||o.dog||o.wolf||!o.h)return P;
  const ux=(P.ho&&P.ho[0])||0,uy=(P.ho&&P.ho[1])||0,A=(x,y,w,h,c,s)=>P.push([x+ux,y+uy,w,h,c,s]);
  const hc=o.h.c,hk=adj(hc,.6),hL=adj(hc,1.3);
  // Ohren auf der Helmkuppel
  A(8,-4,3,4,hc,1);A(9,-5,2,1,hc);A(9,-3,1,2,WR_ROT);A(8,-4,1,1,hL);
  A(13,-4,3,4,hc,1);A(14,-5,2,1,hc);A(14,-3,1,2,WR_ROT);A(15,-2,1,2,hk);
  // Schnauze vor Mund und Nase, mit kleinen Reißzähnen
  A(4,8,5,3,hc,1);A(4,8,5,1,hL);A(4,8,1,1,'#14121a');A(5,11,1,1,'#f0f0f0');A(7,11,1,1,'#f0f0f0');A(8,10,1,1,hk);
  // Silberband am Helm
  A(7,5,10,1,WR_SILBER);
  return P;
};

// Marschall Wulfhart auf seinem Riesenwolf (zeigt nach rechts)
const monMake0_wr=monMake;
monMake=function(o,P,pose,fr,sw){
  if(o.mon!=='wolfreiter')return monMake0_wr(o,P,pose,fr,sw);
  let ox=0,oy=0;const A=(x,y,w,h,c,s)=>P.push([x+ox,y+oy,w,h,c,s]);
  const b=o.body,d=o.dark,l=adj(b,1.35),q=sw?1:0,t=fr?1:0,st=pose==='strike',ca=pose==='cast',hu=o.eye==='hurt'||pose==='hurt',bl=o.eye==='blink',
    ar=WR_STAHL,arL=adj(ar,1.35),arD=adj(ar,.7),tr=WR_SILBER,rd=WR_ROT,cl='#ece4d4',ey=bl||hu?d:'#ffd23a';
  if(st)ox=3;
  // Schwanz
  A(-5,14+q,4,3,b,1);A(-6,12+q,3,3,b);A(-7,11+q,2,2,l);A(-4,17+q,2,2,d);
  // hintere Beine (dunkler)
  if(t){A(0,24,3,6,d);A(14,24,3,6,d)}else{A(1,24,3,6,d);A(13,24,3,6,d)}
  // Rumpf
  A(-2,15,22,10,b,1);A(0,15,18,1,l);A(1,23,16,2,d);A(-1,17,1,6,l);
  // vordere Beine mit Krallen
  for(const x of t?[4,18]:[3,19]){A(x,24,3,6,b,1);A(x-1,29,5,2,d);A(x+3,30,1,1,cl);A(x+1,30,1,1,cl)}
  // Satteldecke und Brustpanzer
  A(2,13,12,8,rd,1);A(2,13,12,1,tr);A(2,20,12,1,tr);A(7,15,2,3,tr);
  A(16,15,5,7,ar,1);A(16,15,5,1,arL);A(16,21,5,1,tr);
  // Hals und Kopf mit Stirnplatte
  const hy=ca?-3:0;
  A(16,8+q+hy,6,10,b,1);A(16,10+q+hy,1,6,l);
  A(19,5+q+hy,8,8,b,1);A(20,2+q+hy,2,4,d);A(24,2+q+hy,2,4,d);A(20,3+q+hy,1,2,'#8a5a5a');A(24,3+q+hy,1,2,'#8a5a5a');
  if(ca){A(26,2+q+hy,3,5,b,1);A(28,1+q+hy,2,2,'#120c0c')}
  else{A(26,8+q,5,3,b,1);A(30,8+q,1,1,'#120c0c');A(26,10+q,4,1,l);
    if(st){A(26,11+q,5,3,'#5a1a1a');A(27,11+q,1,1,cl);A(29,11+q,1,1,cl);A(27,13+q,1,1,cl)}else{A(26,11+q,4,1,d);A(27,11+q,1,1,cl);A(29,11+q,1,1,cl)}}
  A(20,5+q+hy,6,2,ar,1);A(20,5+q+hy,6,1,arL);A(26,7+q+hy,2,1,ar);A(22,4+q+hy,1,1,tr);
  A(23,8+q+hy,2,1,ey);if(!bl&&!hu)A(24,8+q+hy,1,1,'#ffffff');
  // Reiter: Umhang
  A(1,2+q,6,13,rd,1);A(0,13+q,4,4,adj(rd,.75));A(1,2+q,1,11,adj(rd,1.25));
  // Rumpf in Rüstung, Bein am Wolfsflanken
  A(6,3+q,8,11,ar,1);A(6,3+q,1,10,arL);A(9,3+q,1,10,arD);A(6,10+q,8,1,tr);A(10,6+q,2,3,rd);
  A(9,14,4,6,ar,1);A(9,19,5,2,arD);A(13,19,1,1,tr);
  // Kopf: Helm mit Wolfsohren, weißer Bart
  A(6,-5+q,9,8,ar,1);A(6,-5+q,9,1,arL);A(7,-8+q,2,3,ar);A(12,-8+q,2,3,ar);A(8,-7+q,1,2,rd);A(12,-7+q,1,2,rd);
  A(10,-2+q,5,3,'#e0b890');A(13,-2+q,1,1,hu||bl?'#3a2a2a':'#2a1424');A(10,1+q,5,3,'#e0e0e8',1);A(14,0+q,1,1,'#e0e0e8');A(6,-1+q,9,1,tr);
  // Lanze mit Wimpel
  if(st){A(10,6,25,2,'#8a6a4a');A(35,5,4,4,'#e8ecf4');A(38,6,2,2,'#ffffff');A(14,5,3,4,ar,1);A(16,8,5,2,rd)}
  else if(ca){A(14,-1+q,3,3,ar,1);A(16,-12+q,1,14,'#8a6a4a');A(15,-15+q,3,3,'#e8ecf4');A(17,-12+q,5,3,rd)}
  else{A(14,4+q,3,4,ar,1);A(16,-10+q,1,26,'#8a6a4a');A(15,-13+q,3,3,'#e8ecf4');A(17,-10+q,5,2,rd);A(17,-8+q,3,1,rd)}
  return P;
};

/* ---------- Gegner ---------- */
Object.assign(EN,{
  wolfsritter:{human:1,lvS:1,n:'Wolfsritter',tn:'Wolfsritter',look:'wolfsritter',hp:300,atk:25,def:12,mag:8,spd:11,xp:90,g:60,sk:'wolfsritter',lines:['Im Namen des Sonnenkönigs!','Lauf ruhig. Mein Wolf mag es, wenn sie laufen.','Ein Ritter, ein Wolf. Ein Leben lang.']},
  wolfsritterin:{human:1,lvS:1,n:'Wolfsritterin',tn:'Wolfsritterin',look:'wolfsritterin',hp:270,atk:23,def:10,mag:10,spd:14,xp:90,g:60,sk:'wolfsritter',lines:['Für Severus!','Mein Wolf hat deine Spur seit Tagen.','Steh still, dann geht es schneller.']},
  kriegswolf:{real:1,lvS:1,n:'Kriegswolf',tn:'Kriegswolf',look:'kriegswolf',hp:210,atk:23,def:9,mag:4,spd:16,xp:60,g:10,sk:'kriegswolf',wk:'feuer',lines:['*Ein tiefes, geduldiges Knurren*','*Stahl klirrt bei jedem Schritt*','*Er sieht zu seinem Ritter, dann zu dir*']},
  wulfhart:{boss:1,big:1,sz:2.4,human:1,lvS:1,n:'Marschall Wulfhart',tn:'Marschall Wulfhart',look:'wulfhart',hp:1250,atk:31,def:14,mag:12,spd:13,xp:900,g:400,sk:'wulfhart',lines:['Ich habe dich auf Magnus\' Knien sitzen sehen. Steh auf, Kind.','Grau! Halt sie fest!','Ich jage seit vierzig Jahren. Du bist nicht die schwerste Beute.']}
});
BOSS_LV.wulfhart=19;
Object.assign(LORE,{
  wolfsritter:['Die Elite des Königs. Jeder Ritter hat einen Wolf, und jeder Wolf nur einen Ritter.','Die Elite des Königs. Sie reiten vor den Siedlern her. Wer aus einem Dorf flieht, den finden ihre Wölfe.'],
  wolfsritterin:['Eine Wolfsritterin. Schnell mit dem Speer, schneller mit ihrem Wolf.','Eine Wolfsritterin. Sie folgt jeder Spur. Fragen stellt sie keine.'],
  kriegswolf:['Ein grauer Kriegswolf in Rüstung, aufgezogen im Zwinger von Aurenhall.','Ein grauer Kriegswolf in Rüstung. Abgerichtet auf Menschen, die weglaufen.'],
  wulfhart:['Marschall der Wolfsritter. Er hat mit Magnus das Schwert gelernt.','Marschall der Wolfsritter, Magnus\' ältester Waffenbruder. Sein Wolf Grau ist älter als die meisten seiner Ritter.']
});

// Kriegswölfe sind wuchtiger als normale Gegner: etwas größer gezeichnet, Füße bleiben am Boden
const WR_WOLF_S=1.4;
const mkEnemy0_wr=mkEnemy;
mkEnemy=function(id,i,n){const e=mkEnemy0_wr(id,i,n);if(id==='kriegswolf'&&e.s===1){e.s=WR_WOLF_S;e.y-=Math.round(32*(WR_WOLF_S-1));e.x-=Math.round(12*(WR_WOLF_S-1))}return e};
const WR_ESK={
  async wolfsritter(e,t,r){const nm=eName(e);
    if(r<.26){note(`${nm}: Wolfsklinge!`);const{d}=phys(e,t,1.55);await lungeE(e,t,async()=>{const[x,y]=pC(t);fxSlash(x,y,'#e8ecf4',true);shake(5,300);hurt(t,d,0,{heavy:1})},{jump:6});quiet();return 2}
    if(r<.38&&!(e.buf&&e.buf.def)){note(`${nm}: Schildwall!`);await castE(e,WR_SILBER);const[x,y]=eC(e);fxRing(x,y,WR_SILBER);e.buf=e.buf||{};e.buf.def=3;fx(x,y-e.s*10-8,'Abwehr ↑','#c0d8ff');
      const w=B.en.find(x=>x.hp>0&&x.id==='kriegswolf');if(w){w.buf=w.buf||{};w.buf.atk=2;const[wx,wy]=eC(w);fx(wx,wy-14,'Angriff ↑','#ff9a6a')}
      await sleep(400);quiet();return 1}
  },
  async kriegswolf(e,t,r){const nm=eName(e),rudel=B.en.some(x=>x!==e&&x.hp>0&&(x.id==='wolfsritter'||x.id==='wolfsritterin'||x.id==='wulfhart'||x.id==='kriegswolf'));
    if(r<.3){note(`${nm}: Reißen!`);const{d}=phys(e,t,1.25);await lungeE(e,t,async()=>{const[x,y]=pC(t);fxClaw(x,y,'#ff6a5a');hurt(t,d,0);if(t.hp>0&&Math.random()<.45)addSt(t,'gift',1,0)},{jump:14});quiet();return 2}
    if(r<.5&&rudel){note(`${nm}: Rudelbiss!`);await lungeE(e,t,async()=>{for(let i=0;i<2;i++){const[x,y]=pC(t);fxClaw(x+i*3,y+i*2,'#ffd080');hurt(t,phys(e,t,.8).d,0);await sleep(150)}},{jump:14});quiet();return 2}
    note(`${nm} beißt zu.`);const{d}=phys(e,t,1);await lungeE(e,t,async()=>{const[x,y]=pC(t);fxClaw(x,y,'#ff9a9a');hurt(t,d,0)},{jump:14});quiet();return 2;
  },
  async wulfhart(e,t,r){const nm=eName(e);
    if(r<.24){note(`${nm}: Wolfsansturm!`);const{d}=phys(e,t,1.8);await lungeE(e,t,async()=>{const[x,y]=pC(t);fxImpact(x,y,'#e8ecf4',true);fxClaw(x+4,y+2,'#ff6a5a');shake(8,420);hurt(t,d,0,{heavy:1})},{jump:12});quiet();return 2}
    if(r<.38&&B.en.filter(x=>x.hp>0).length<3){note(`${nm}: Ruf des Rudels!`);await castE(e,'#ffd23a');shake(4,400);
      const n=helferPlatz(mkEnemy('kriegswolf',B.en.length%4,4));B.en.push(n);const[x,y]=eC(n);burst(x,y,20,['#6a6a74','#c0c8d4','#ffd23a'],{vmax:90});updPanel();await sleep(500);quiet();return 1}
    if(r<.52&&!e.heul){e.heul=1;note(`${nm}: Graus Geheul!`);await castE(e,'#ffd23a');shake(5,500);const[x,y]=eC(e);fxRing(x,y,'#ffd23a');e.buf=e.buf||{};e.buf.atk=3;fx(x,y-e.s*10-8,'Angriff ↑','#ff9a6a');
      for(const m of alivePa())if(Math.random()<.4){m.buf=m.buf||{};m.buf.schwach=2;const[px,py]=pC(m);fx(px,py-20,'Angst','#d0c0ff')}await sleep(500);quiet();return 1}
    if(r<.64){note(`${nm}: Lanzenkreis!`);await castE(e,WR_SILBER);for(const m of alivePa()){const[x,y]=pC(m);fxSlash(x,y,'#e8ecf4');hurt(m,phys(e,m,.75).d,0);await sleep(90)}await sleep(350);quiet();return 3}
  }
};
const enemyTurn0_wr=enemyTurn;
enemyTurn=async function(e){
  const h=e&&e.d&&WR_ESK[e.d.sk];
  if(h&&B){const al=alivePa();if(!al.length)return;const t=pick(al);const r=await h(e,t,Math.random());
    if(r){if(r===2&&t.hp<=0)await bmsg(`${t.n} geht zu Boden!`,700);if(r===3)for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}return}}
  return enemyTurn0_wr(e);
};

/* ---------- Kapitel 3: Palastwachen und der Zwinger in Aurenhall ---------- */
const WR_GARDE=['wolfsritter','kriegswolf'];
function wolfsritterEnts(){
  const f=S.flags,a=[];
  if(S.map!=='stadt'||S.chap<3)return a;
  if(!f.route){
    a.push({id:'wrw1',x:23,y:4,look:'wolfsritter',talk:talkWolfswache},{id:'wrw2',x:25,y:4,look:'wolfsritterin',talk:talkWolfswache},{id:'wrwh',x:25,y:5,look:'kriegswolfK',talk:()=>Nar('Ein grauer Kriegswolf in Rüstung. Er lässt dich nicht aus den Augen.')});
  }else{
    if(!f.wrw1)a.push({id:'wrw1',x:23,y:4,look:'wolfsritter',foe:['wolfsritter','kriegswolf'],flag:'wrw1'});
    if(!f.wrw2)a.push({id:'wrw2',x:25,y:4,look:'wolfsritterin',foe:['wolfsritterin','kriegswolf'],flag:'wrw2'});
  }
  a.push({id:'ragna',x:4,y:4,look:'ragna',talk:talkRagna},{id:'asche',x:1,y:5,look:'asche',talk:talkAsche},{id:'zwolf',x:2,y:5,look:'kriegswolfK',talk:()=>Nar('Ein junger Kriegswolf. Er kaut auf einem Lederriemen und tut so, als würde er dich nicht bemerken.')});
  return a;
}
{const alt=fraktionEnts;fraktionEnts=function(){const a=alt();a.push(...wolfsritterEnts());return a}}

async function talkWolfswache(){
  const f=S.flags;
  if(has('wolf')&&!f.zwinger&&!f.wrHinweis){f.wrHinweis=1;
    await say('Wolfsritter','Moment. Dieser Wolf da... Schwarzes Fell, gelbe Augen. Der ist aus unserem Zwinger.');
    await say('Wolfsritterin','Frag Ragna am Zwinger, am Haus links oben. Sie kennt jeden Welpen beim Namen.');return}
  await say('Wolfsritter',pick(['Weiter, {Herr Ritter|Frau Ritterin}. Der König empfängt nur, wen er ruft.','Ein Ritter, ein Wolf. Ein Leben lang. So ist das bei uns.','Der Orden hat seine Siegel. Wir haben unsere Wölfe. Die lügen nicht.']));
}
async function talkAsche(){
  if(has('wolf')&&S.flags.zwinger){await Nar('Asche hebt den grauen Kopf, als Nox kommt. Die beiden legen sich nebeneinander in die Sonne.');await No('*seufzt zufrieden*','freundlich');return}
  await Nar('Eine alte Wölfin mit grauer Schnauze. Sie hebt kurz den Kopf und döst dann weiter.');
}
const RA=t=>say('Zwingermeisterin Ragna',t);
async function talkRagna(){
  const f=S.flags;
  if(f.zwinger){
    if(f.route)return RA('Ich füttere Wölfe, keine Könige. Geh deiner Wege, Kind. Und pass auf den Kleinen auf.');
    return RA(has('wolf')?'Asche wird alt. Bring den Kleinen wieder vorbei, bevor sie geht.':'Fleisch kostet. Zuschauen nicht.');
  }
  f.zwinger=1;
  await Nar('Neben dem Haus liegen große graue Wölfe in Rüstung. Eine alte Frau mit Lederschürze wirft ihnen Fleisch zu.');
  await RA('Nicht zu nah. Die beißen nicht, aber sie merken sich Gesichter.');
  if(has('wolf')){
    await Nar('Nox bleibt stehen. Dann läuft er los, direkt zu einer alten Wölfin mit grauer Schnauze.');
    await RA('...Das gibt es nicht. Asche, sieh mal, wer da ist.');
    await Nar('Die alte Wölfin steht mühsam auf. Sie und Nox beschnuppern sich lange. Dann leckt sie ihm einmal über das Ohr.');
    await No('*winselt leise und drückt den Kopf an die alte Wölfin*','traurig');
    await K('Du kennst ihn?');
    await RA('Ich hab ihn mit der Flasche großgezogen. Der Kleinste vom Wurf. Asche ist seine Mutter.');
    await RA('Wolfsritter nehmen nie den Kleinsten. Aber eines Nachts kam der Feldherr selbst in den Zwinger. Er hat sich hingekniet und genau den genommen.');
    await RA('Er hat gesagt: „Der hier bleibt, wenn alle anderen gehen.“ Ein Wolf aus dem Zwinger, verschenkt an ein Kind. Das gab es vorher nie.');
    if(f.magnus||f.vaterWahr)await K('Magnus. Mein Vater.');
    else{await K('Der Feldherr? Magnus? Warum sollte er mir einen Wolf schenken?');await RA('Frag ihn selbst. Mir hat er es nicht gesagt.')}
  }else{
    await RA('Das sind die Wölfe der Wolfsritter, der Elite des Königs. Jeder Ritter bekommt einen Wolf, und jeder Wolf nur einen Ritter. Ein Leben lang.');
  }
  await K('Wofür braucht der König Wölfe? Gegen die Schatten?');
  await RA('Schatten? Die Wölfe riechen keine Schatten. Sie riechen Menschen.');
  await RA('Wenn ein Dorf geleert wird, reiten die Wolfsritter voraus. Wer in den Wald läuft, den finden die Wölfe. Dafür sind sie abgerichtet.');
  await RA('Danach kommen die Siedler. Und meine Wölfe bekommen eine Woche lang Fleisch extra.');
  if(S.seal){await K('Wer vor dem Licht davonläuft, ist ein Schatten. Das weiß jedes Kind.');await RA('Hm. Das sagen sie alle. Bis sie mal einen Wolf zurückkommen sehen.');await addRiss('zwinger')}
  else await K('Und ich habe gedacht, wir jagen Schatten.');
  save();
}
RISS_K.zwinger='Wölfe, die auf Menschen abgerichtet sind, die fliehen. In Weidenau ist keiner geflohen. Oder doch?';

/* ---------- Kapitel 4: Die Wolfsritter jagen Kael ---------- */
const WR_JAGD=[['wolfsritter','kriegswolf'],['wolfsritterin','kriegswolf'],['wolfsritter','wolfsritterin','kriegswolf'],['kriegswolf','kriegswolf','wolfsritterin']];
const WR_JAGD_P=.16;
const wrJagdOk=()=>S&&S.flags.route&&!isNight()&&OUTDOOR.has(S.map)&&S.map!=='stadt'&&Math.random()<WR_JAGD_P;
async function wrJagd(){
  const f=S.flags;
  if(!f.wrJagd1){f.wrJagd1=1;
    await Nar('Hörner hinter euch. Dann Pfoten auf hartem Boden, viele. Wolfsritter des Königs.');
    await say('Wolfsritter','Da ist {er|sie}! Der Feldherr will {ihn|sie} lebend. Die anderen nicht.');
    if(has('wolf')){await Nar('Nox bleibt stehen. Er kennt diese Wölfe. Er kennt ihren Geruch aus dem Zwinger.');await No('*zögert und sieht zu Kael hoch*','traurig');await K('Ich weiß, Nox. Ich weiß. Bleib bei mir.')}
  }
  await battle(pick(WR_JAGD),{intro:'Wolfsritter des Königs stellen euch!'});
}

/* ---------- Kapitel 4: Marschall Wulfhart vor der Kathedrale ---------- */
const WU=t=>say('Marschall Wulfhart',t);
const routeDeny0_wr=routeDeny;
routeDeny=async function(){
  const r=await routeDeny0_wr();if(r)return r;
  const f=S.flags;if(f.wulfhart||f.aurelBoss||f.magnus)return false;
  await wulfhartSzene();await stepBack();return true;
};
async function wulfhartSzene(){
  const f=S.flags;
  await Nar('Vor den Stufen der Kathedrale steht ein riesiger grauer Wolf in Rüstung. Auf ihm sitzt ein alter Ritter mit weißem Bart und einem Helm mit Wolfsohren.');
  await WU('Kael. Ich habe dich zuletzt gesehen, da warst du so groß wie mein Stiefel.');
  await K('Wer bist du?');
  await WU('Wulfhart, Marschall der Wolfsritter. Und das hier ist Grau. Er ist älter als du.');
  await WU('Der Feldherr hat mich geschickt. Er will dich lebend. Ich will das auch. Komm mit mir, und niemand muss heute bluten.');
  await K(f.vaterWahr?'Was will mein Vater von mir? Nach all den Jahren?':'Was will der Feldherr des Königs von mir?');
  await WU('Das soll er dir selbst sagen. Ich trage nur Botschaften und Lanzen.');
  if(has('wolf')){await Nar('Grau und Nox sehen sich an. Keiner knurrt.');await WU('Der Kleine von Asche. Er hat ihn gut ausgesucht.')}
  if(has('cassian'))await say('Cassian','Marschall Wulfhart... Ich habe als Junge zugesehen, wie Ihr beim Turnier gewonnen habt.');
  if(has('tarek'))await Ta('Wulfhart. Ihr habt mir das Reiten beigebracht. Und das Wegsehen.');
  await K('Ich gehe in diese Kathedrale. Mit dir oder über dich.');
  await WU('Dann über mich. Grau! Zeig {ihm|ihr}, wie wir jagen.');
  await battle(['wulfhart'],{boss:1,intro:'Marschall Wulfhart senkt die Lanze!'});
  f.wulfhart=1;
  await Nar('Grau knickt ein und legt sich schwer atmend auf das Pflaster. Wulfhart rutscht aus dem Sattel und bleibt neben ihm sitzen.');
  await WU('Vierzig Jahre... Gut gekämpft, Kind. Du kämpfst wie er.');
  const r=await ask('Was tut Kael mit Wulfhart?',['Verschonen','Richten']);
  if(r===0){f.wulfhartW=1;
    await K('Geh. Nimm Grau mit.');
    await WU('Eins sage ich dir noch, weil du es verdient hast. Der Feldherr hat sein Leben lang jede Regel befolgt. Jede einzelne.');
    await WU('Nur einmal nicht. Er hat einen Wolf aus dem Zwinger genommen und einem Kind geschenkt. Einem Kind, das er nie wiedersehen durfte.');
    await WU('Frag dich, warum ein Mann wie er so etwas tut. Und dann frag ihn.');
    if(has('wolf'))await No('*stupst Grau mit der Schnauze an, ganz vorsichtig*','traurig');
    await Nar('Wulfhart führt den hinkenden Grau die Straße hinunter. Er dreht sich nicht um.');
  }else{f.wulfhartW=2;
    await K('Wer sich dem Licht in den Weg stellt, ist ein Schatten. Auch du.');
    await WU('Dann sieh mich wenigstens an, wenn du es tust.');
    await Nar('Kael hebt das Schwert. Grau legt sich über seinen Ritter, so gut er noch kann.');
    await Nar('Danach ist es sehr still vor der Kathedrale.');
    if(has('wolf'))await No('*wendet den Kopf ab und will nicht hinsehen*','traurig');
    if(has('lyra'))await Ly('Er hatte schon verloren, Kael.');
  }
  save();
}

/* ---------- Englisch ---------- */
// trägt jeden Satz in allen Formen ein: mit {er|sie}, für Kael und für Kaela
function wrEN(o){
  const pickV=(s,i)=>s.replace(/\{([^|{}]*)\|([^{}]*)\}/g,(_,a,b)=>i?b:a);
  for(const[de,en]of Object.entries(o)){
    I18N_D[de]=pickV(en,0);
    const dm=pickV(de,0),df=pickV(de,1).replace(/Kael(?!a)/g,'Kaela'),em=pickV(en,0),ef=pickV(en,1).replace(/Kael(?!a)/g,'Kaela');
    I18N_D[dm]=em;I18N_D[df]=ef;
  }
}
I18N_P.push(['{0}: Wolfsklinge!','{0}: Wolf Blade!'],['{0}: Schildwall!','{0}: Shield Wall!'],['{0}: Reißen!','{0}: Rend!'],['{0}: Rudelbiss!','{0}: Pack Bite!'],['{0} beißt zu.','{0} bites.'],
  ['{0}: Wolfsansturm!','{0}: Wolf Charge!'],['{0}: Ruf des Rudels!','{0}: Call of the Pack!'],['{0}: Graus Geheul!',"{0}: Grau's Howl!"],['{0}: Lanzenkreis!','{0}: Lance Sweep!']);
for(const[de,en]of I18N_P.slice(-9)){const names=[];const src=de.split(/(\{\d+\})/).map(p=>{const m=/^\{(\d+)\}$/.exec(p);if(m){names.push(m[1]);return '([\\s\\S]+?)'}return p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('');I18N_RX.unshift({rx:new RegExp('^'+src+'$'),names,en})}
wrEN({
  'Wolfsritter':'Wolf Knight','Wolfsritterin':'Wolf Knight','Kriegswolf':'War Wolf','Marschall Wulfhart':'Marshal Wulfhart','Zwingermeisterin Ragna':'Kennel Mistress Ragna','Abwehr ↑':'Defense ↑',
  'Im Namen des Sonnenkönigs!':'In the name of the Sun King!','Lauf ruhig. Mein Wolf mag es, wenn sie laufen.':'Go on, run. My wolf likes it when they run.','Ein Ritter, ein Wolf. Ein Leben lang.':'One knight, one wolf. For life.',
  'Für Severus!':'For Severus!','Mein Wolf hat deine Spur seit Tagen.':'My wolf has had your scent for days.','Steh still, dann geht es schneller.':'Hold still and it’ll be quicker.',
  '*Ein tiefes, geduldiges Knurren*':'*A deep, patient growl*','*Stahl klirrt bei jedem Schritt*':'*Steel clinks with every step*','*Er sieht zu seinem Ritter, dann zu dir*':'*He looks at his knight, then at you*',
  'Ich habe dich auf Magnus\' Knien sitzen sehen. Steh auf, Kind.':'I saw you sitting on Magnus’ knee. Get up, child.','Grau! Halt sie fest!':'Grau! Pin them down!','Ich jage seit vierzig Jahren. Du bist nicht die schwerste Beute.':'I’ve been hunting for forty years. You’re not the hardest prey.',
  'Die Elite des Königs. Jeder Ritter hat einen Wolf, und jeder Wolf nur einen Ritter.':'The King’s elite. Every knight has a wolf, and every wolf has only one knight.',
  'Die Elite des Königs. Sie reiten vor den Siedlern her. Wer aus einem Dorf flieht, den finden ihre Wölfe.':'The King’s elite. They ride ahead of the settlers. Anyone who flees a village, their wolves will find.',
  'Eine Wolfsritterin. Schnell mit dem Speer, schneller mit ihrem Wolf.':'A Wolf Knight. Quick with the spear, quicker with her wolf.','Eine Wolfsritterin. Sie folgt jeder Spur. Fragen stellt sie keine.':'A Wolf Knight. She follows every trail. She asks no questions.',
  'Ein grauer Kriegswolf in Rüstung, aufgezogen im Zwinger von Aurenhall.':'A grey war wolf in armor, raised in the kennels of Aurenhall.','Ein grauer Kriegswolf in Rüstung. Abgerichtet auf Menschen, die weglaufen.':'A grey war wolf in armor. Trained to hunt people who run.',
  'Marschall der Wolfsritter. Er hat mit Magnus das Schwert gelernt.':'Marshal of the Wolf Knights. He learned the sword alongside Magnus.',
  'Marschall der Wolfsritter, Magnus\' ältester Waffenbruder. Sein Wolf Grau ist älter als die meisten seiner Ritter.':'Marshal of the Wolf Knights and Magnus’ oldest brother-in-arms. His wolf Grau is older than most of his knights.',
  'Ein grauer Kriegswolf in Rüstung. Er lässt dich nicht aus den Augen.':'A grey war wolf in armor. He doesn’t take his eyes off you.',
  'Ein junger Kriegswolf. Er kaut auf einem Lederriemen und tut so, als würde er dich nicht bemerken.':'A young war wolf. He’s chewing on a leather strap and pretending not to notice you.',
  'Moment. Dieser Wolf da... Schwarzes Fell, gelbe Augen. Der ist aus unserem Zwinger.':'Hold on. That wolf... Black fur, yellow eyes. He’s from our kennels.',
  'Frag Ragna am Zwinger, am Haus links oben. Sie kennt jeden Welpen beim Namen.':'Ask Ragna at the kennels, by the house at the top left. She knows every pup by name.',
  'Weiter, {Herr Ritter|Frau Ritterin}. Der König empfängt nur, wen er ruft.':'Move along, {Sir Knight|my Lady}. The King only receives those he summons.',
  'Ein Ritter, ein Wolf. Ein Leben lang. So ist das bei uns.':'One knight, one wolf. For life. That’s how it is with us.','Der Orden hat seine Siegel. Wir haben unsere Wölfe. Die lügen nicht.':'The Order has its seals. We have our wolves. They don’t lie.',
  'Asche hebt den grauen Kopf, als Nox kommt. Die beiden legen sich nebeneinander in die Sonne.':'Asche lifts her grey head as Nox comes over. The two of them lie down side by side in the sun.',
  '*seufzt zufrieden*':'*sighs contentedly*','Eine alte Wölfin mit grauer Schnauze. Sie hebt kurz den Kopf und döst dann weiter.':'An old she-wolf with a grey muzzle. She lifts her head briefly, then dozes off again.',
  'Ich füttere Wölfe, keine Könige. Geh deiner Wege, Kind. Und pass auf den Kleinen auf.':'I feed wolves, not kings. Go your way, child. And look after the little one.',
  'Asche wird alt. Bring den Kleinen wieder vorbei, bevor sie geht.':'Asche is getting old. Bring the little one by again before she goes.','Fleisch kostet. Zuschauen nicht.':'Meat costs money. Watching doesn’t.',
  'Neben dem Haus liegen große graue Wölfe in Rüstung. Eine alte Frau mit Lederschürze wirft ihnen Fleisch zu.':'Big grey wolves in armor lie beside the house. An old woman in a leather apron is tossing them meat.',
  'Nicht zu nah. Die beißen nicht, aber sie merken sich Gesichter.':'Not too close. They don’t bite, but they remember faces.',
  'Nox bleibt stehen. Dann läuft er los, direkt zu einer alten Wölfin mit grauer Schnauze.':'Nox stops. Then he runs straight over to an old she-wolf with a grey muzzle.',
  '...Das gibt es nicht. Asche, sieh mal, wer da ist.':'...I don’t believe it. Asche, look who’s here.',
  'Die alte Wölfin steht mühsam auf. Sie und Nox beschnuppern sich lange. Dann leckt sie ihm einmal über das Ohr.':'The old she-wolf gets up with effort. She and Nox sniff each other for a long time. Then she licks his ear, once.',
  '*winselt leise und drückt den Kopf an die alte Wölfin*':'*whimpers softly and presses his head against the old she-wolf*',
  'Du kennst ihn?':'You know him?','Ich hab ihn mit der Flasche großgezogen. Der Kleinste vom Wurf. Asche ist seine Mutter.':'I raised him on the bottle. The runt of the litter. Asche is his mother.',
  'Wolfsritter nehmen nie den Kleinsten. Aber eines Nachts kam der Feldherr selbst in den Zwinger. Er hat sich hingekniet und genau den genommen.':'Wolf Knights never take the runt. But one night the Lord Marshal came to the kennels himself. He knelt down and picked that very one.',
  'Er hat gesagt: „Der hier bleibt, wenn alle anderen gehen.“ Ein Wolf aus dem Zwinger, verschenkt an ein Kind. Das gab es vorher nie.':'He said, “This one will stay when everyone else leaves.” A wolf from the kennels, given to a child. That had never happened before.',
  'Magnus. Mein Vater.':'Magnus. My father.','Der Feldherr? Magnus? Warum sollte er mir einen Wolf schenken?':'The Lord Marshal? Magnus? Why would he give me a wolf?','Frag ihn selbst. Mir hat er es nicht gesagt.':'Ask him yourself. He never told me.',
  'Das sind die Wölfe der Wolfsritter, der Elite des Königs. Jeder Ritter bekommt einen Wolf, und jeder Wolf nur einen Ritter. Ein Leben lang.':'These are the wolves of the Wolf Knights, the King’s elite. Every knight gets a wolf, and every wolf gets only one knight. For life.',
  'Wofür braucht der König Wölfe? Gegen die Schatten?':'What does the King need wolves for? Against the shadows?','Schatten? Die Wölfe riechen keine Schatten. Sie riechen Menschen.':'Shadows? The wolves can’t smell shadows. They smell people.',
  'Wenn ein Dorf geleert wird, reiten die Wolfsritter voraus. Wer in den Wald läuft, den finden die Wölfe. Dafür sind sie abgerichtet.':'When a village is emptied, the Wolf Knights ride ahead. Anyone who runs into the woods, the wolves find. That’s what they’re trained for.',
  'Danach kommen die Siedler. Und meine Wölfe bekommen eine Woche lang Fleisch extra.':'Then the settlers come. And my wolves get extra meat for a week.',
  'Wer vor dem Licht davonläuft, ist ein Schatten. Das weiß jedes Kind.':'Anyone who runs from the Light is a shadow. Every child knows that.',
  'Hm. Das sagen sie alle. Bis sie mal einen Wolf zurückkommen sehen.':'Hm. They all say that. Until they see a wolf come back.','Und ich habe gedacht, wir jagen Schatten.':'And I thought we were hunting shadows.',
  'Wölfe, die auf Menschen abgerichtet sind, die fliehen. In Weidenau ist keiner geflohen. Oder doch?':'Wolves trained to hunt people who flee. Nobody fled in Weidenau. Or did they?',
  'Hörner hinter euch. Dann Pfoten auf hartem Boden, viele. Wolfsritter des Königs.':'Horns behind you. Then paws on hard ground, many of them. The King’s Wolf Knights.',
  'Da ist {er|sie}! Der Feldherr will {ihn|sie} lebend. Die anderen nicht.':'There {he|she} is! The Lord Marshal wants {him|her} alive. Not the others.',
  'Nox bleibt stehen. Er kennt diese Wölfe. Er kennt ihren Geruch aus dem Zwinger.':'Nox stops. He knows these wolves. He knows their scent from the kennels.',
  '*zögert und sieht zu Kael hoch*':'*hesitates and looks up at Kael*','Ich weiß, Nox. Ich weiß. Bleib bei mir.':'I know, Nox. I know. Stay with me.',
  'Wolfsritter des Königs stellen euch!':'The King’s Wolf Knights corner you!',
  'Vor den Stufen der Kathedrale steht ein riesiger grauer Wolf in Rüstung. Auf ihm sitzt ein alter Ritter mit weißem Bart und einem Helm mit Wolfsohren.':'At the foot of the cathedral steps stands a huge grey wolf in armor. On its back sits an old knight with a white beard and a helmet with wolf ears.',
  'Kael. Ich habe dich zuletzt gesehen, da warst du so groß wie mein Stiefel.':'Kael. Last time I saw you, you were the size of my boot.',
  'Wer bist du?':'Who are you?','Wulfhart, Marschall der Wolfsritter. Und das hier ist Grau. Er ist älter als du.':'Wulfhart, Marshal of the Wolf Knights. And this is Grau. He’s older than you.',
  'Der Feldherr hat mich geschickt. Er will dich lebend. Ich will das auch. Komm mit mir, und niemand muss heute bluten.':'The Lord Marshal sent me. He wants you alive. So do I. Come with me, and nobody has to bleed today.',
  'Was will der Feldherr des Königs von mir?':'What does the King’s Lord Marshal want with me?','Das soll er dir selbst sagen. Ich trage nur Botschaften und Lanzen.':'He can tell you himself. I only carry messages and lances.',
  'Grau und Nox sehen sich an. Keiner knurrt.':'Grau and Nox look at each other. Neither growls.','Der Kleine von Asche. Er hat ihn gut ausgesucht.':'Asche’s little one. He chose well.',
  'Marschall Wulfhart... Ich habe als Junge zugesehen, wie Ihr beim Turnier gewonnen habt.':'Marshal Wulfhart... I watched you win the tournament when I was a boy.',
  'Wulfhart. Ihr habt mir das Reiten beigebracht. Und das Wegsehen.':'Wulfhart. You taught me to ride. And to look away.',
  'Ich gehe in diese Kathedrale. Mit dir oder über dich.':'I’m going into that cathedral. With you or over you.',
  'Dann über mich. Grau! Zeig {ihm|ihr}, wie wir jagen.':'Then over me. Grau! Show {him|her} how we hunt.','Marschall Wulfhart senkt die Lanze!':'Marshal Wulfhart lowers his lance!',
  'Grau knickt ein und legt sich schwer atmend auf das Pflaster. Wulfhart rutscht aus dem Sattel und bleibt neben ihm sitzen.':'Grau buckles and lies down on the cobbles, breathing hard. Wulfhart slides from the saddle and stays sitting beside him.',
  'Vierzig Jahre... Gut gekämpft, Kind. Du kämpfst wie er.':'Forty years... Well fought, child. You fight like him.',
  'Was tut Kael mit Wulfhart?':'What does Kael do with Wulfhart?','Verschonen':'Spare him','Richten':'Execute him','Geh. Nimm Grau mit.':'Go. Take Grau with you.',
  'Eins sage ich dir noch, weil du es verdient hast. Der Feldherr hat sein Leben lang jede Regel befolgt. Jede einzelne.':'One more thing, because you’ve earned it. The Lord Marshal followed every rule his whole life. Every single one.',
  'Nur einmal nicht. Er hat einen Wolf aus dem Zwinger genommen und einem Kind geschenkt. Einem Kind, das er nie wiedersehen durfte.':'Except once. He took a wolf from the kennels and gave it to a child. A child he was never allowed to see again.',
  'Frag dich, warum ein Mann wie er so etwas tut. Und dann frag ihn.':'Ask yourself why a man like that would do such a thing. Then ask him.',
  '*stupst Grau mit der Schnauze an, ganz vorsichtig*':'*nudges Grau with his nose, very gently*','Wulfhart führt den hinkenden Grau die Straße hinunter. Er dreht sich nicht um.':'Wulfhart leads the limping Grau down the street. He doesn’t look back.',
  'Wer sich dem Licht in den Weg stellt, ist ein Schatten. Auch du.':'Whoever stands in the Light’s way is a shadow. You too.','Dann sieh mich wenigstens an, wenn du es tust.':'Then at least look at me when you do it.',
  'Kael hebt das Schwert. Grau legt sich über seinen Ritter, so gut er noch kann.':'Kael raises the sword. Grau lies across his knight as best he still can.',
  'Danach ist es sehr still vor der Kathedrale.':'Afterwards it is very quiet in front of the cathedral.','*wendet den Kopf ab und will nicht hinsehen*':'*turns his head away, not wanting to look*','Er hatte schon verloren, Kael.':'He had already lost, Kael.',
  'Neben Magnus knurrt ein grauer Kriegswolf in Rüstung. Nox knurrt zurück. Zum ersten Mal.':'Beside Magnus a grey war wolf in armor growls. Nox growls back. For the first time.'
});
