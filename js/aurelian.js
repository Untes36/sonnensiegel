// Sunseal · Aurelian, der Vater: Thronsaal in Kapitel 3, Gespräch und Kampf in zwei Phasen in der Kathedrale
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach saat.js, vor tarektag.js).
/* David, 21.12.2026: Aurelian ist kein Bösewicht, der sich selbst entlarvt, sondern ein Vater, der überzeugt ist,
   das Richtige zu tun, und Kael liebt. Er kämpft erst mit Licht und will nur schwächen. Bei 30 % verliert er die Fassung
   und ruft echte Schatten: Seine Methode erzeugt das Problem selbst. */

/* ---------- Stellschrauben ---------- */
const AURELIAN_RISSE=RISS_N;   // ab so vielen Rissen darf Kael vor dem Kampf das Siegel ablegen und gehen
const AUREL_PHASE2=.3;         // Anteil der LP, ab dem Phase 2 beginnt
const AUREL_HEILE=3;           // so oft heilt er sich in Phase 1
const AUREL_HEIL_ANTEIL=.12;   // so viel seiner LP heilt ein Gebet
const AUREL_SCHATTEN=2;        // so viele echte Schatten stehen in Phase 2 höchstens neben ihm
// Aussehen in Phase 2: die weiße Robe wird schwarz, das Gold rot
const AUREL_NACHT={...LK.aurel,a:{t:'robe',c:'#2a2238',trim:'#a02030',sash:'#a02030'},h:{t:'mitra',c:'#4a3a70'},w:{...LK.aurel.w,c:'#3a2e4a',o:'#ff4060'}};

// Alte Spielstände: neues Flag mit Standardwert
{const alt=fixState;fixState=function(st){st=alt(st);const f=st.flags||{};if(f.aurelian_schutz==null)f.aurelian_schutz=false;return st}}

/* ---------- A1: Thronsaal, Kapitel 3 ---------- */
// Wird in talkSeverusThron aufgerufen, direkt nach der Frage „Wem gehört Ihr?“
async function aurelSchutz(){
  await Nar('Hinter einer Säule tritt Aurelian hervor. Er stellt sich zwischen Kael und den Thron.');
  await say('Aurelian','{Er|Sie} gehört dem Licht, Majestät. Und {er|sie} gehört mir.');
  await Nar('Severus hebt eine Braue. Aurelian sieht kurz über die Schulter zu Kael. Sein Blick ist müde und warm, wie früher, wenn Kael Fieber hatte.');
  S.flags.aurelian_schutz=true;
}

/* ---------- A2 + A3: Gespräch und Entscheidung vor dem Kampf ---------- */
// Ersetzt das alte Geständnis: Aurelian gibt alles zu, aber als Last, die er trägt
saatAurelian=async function(){
  const f=S.flags;
  if(f.saatbuch||f.kasse){
    await K(f.saatbuch?'Ich habe dein schwarzes Buch gelesen. Die Saat der Nacht.':'Ich habe den Brief des Königs gelesen. Tausend Gold für jedes leere Dorf.');
    await say('Aurelian','Dann weißt du es. Gut. Ich war es leid, dich anzulügen.')}
  else await K('Und die echten Schatten? Die in der Nacht?');
  await say('Aurelian','Ja, die Schatten machen wir selbst. Aber glaubst du, die Menschen halten Frieden aus ohne etwas, das sie fürchten?');
  await say('Aurelian','Ich trage diese Schuld, damit sie keine tragen müssen.');
  if(has('lyra'))await Ly('Ihr füttert die Dunkelheit, damit man Euch braucht.');
  await say('Aurelian','Ohne Angst gibt es keinen Glauben. So ist es eben.');
};
bossAurelian=async function(){
  const f=S.flags;
  if(f.lichtWeg&&S.seal)return aurelMitSiegel();
  await Nar('Aurelian steht allein vor dem Altar. Er trägt keine Rüstung, nur den Sonnenstab.');
  await say('Aurelian','Kael. {Mein Sohn|Meine Tochter}. Du hast das Siegel abgelegt.');
  await K('Du hast mir gesagt, es zeigt die Wahrheit.');
  await say('Aurelian','Ich habe dich aufgezogen, als niemand es tun wollte. Jede Nacht habe ich gebetet, dass du nie sehen musst, was ich sehe.');
  await K('Du hast mir das Novizensiegel umgelegt. Es hat mir alles genommen, was vorher war.');
  await say('Aurelian','Du hast jede Nacht nach deinem Vater geschrien. Mit dem Siegel konntest du schlafen. Ich hielt das für Gnade.');
  if(f.aurelian_schutz)await K('Im Thronsaal hast du dich vor mich gestellt. Ich dachte, das hieße etwas.');
  if(f.aurelian_schutz)await say('Aurelian','Es hieß alles. Es heißt immer noch alles.');
  await saatAurelian();
  if(has('morla')){await say('Aurelian','Und du bringst eine Hexe in mein Haus.');await say('Morla','Viel Licht für einen alten Mann. Mal sehen, wie gut es brennt.')}
  await say('Aurelian','Ich bitte dich nicht, mir zu verzeihen. Ich bitte dich, weiterzumachen.');
  const viel=riss()>=AURELIAN_RISSE;
  const opt=['Kämpfen','Schweigend gehorchen'];if(viel)opt.push('„Ich lege das Siegel ab und gehe.“');
  const r=await ask('Aurelian streckt die Hand aus. Darin liegt ein neues Sonnensiegel.',opt);
  if(r===1)return aurelGehorsam();
  if(r===2){f.aurelGehen=1;
    await Nar('Kael legt das gesprungene Siegel auf den Altar, neben das neue. Dann dreht {er|sie} sich um.');
    await K('Ich nehme niemanden mit, der nicht will. Aber ich gehe.');
    await say('Aurelian','Nein. ...Nein. Wenn du gehst, gehen alle. Dann war jede Nacht umsonst.');
    await say('Aurelian','Ich kann dich nicht verlieren, Kael. Nicht an die Wahrheit.');
  }else{
    await K('Nein. Ich mache nicht weiter. Nicht so.');
    await say('Aurelian','Dann halte ich dich fest. So lange, bis du wieder sehen kannst wie ich.');
  }
  await battle(['aurelian'],{boss:1,music:'final',intro:f.aurelGehen?'Aurelian hebt den Sonnenstab. Er kann nicht verlieren.':'Aurelian erhebt den Sonnenstab!'});
  f.aurelBoss=1;
  await nachAurelian();
  await bossMagnus();
  await mondlose();
  if(wandelOk()){const r2=await ask('Das große Siegel liegt gesprungen auf dem Altar.',['Das Siegel zerschlagen','Das Siegel neu weihen']);if(r2===1)return endingW()}
  await endingC();
};
// Schweigend gehorchen: Kael setzt das Siegel wieder auf, das Ende „Das Licht“
async function aurelGehorsam(){
  const f=S.flags;f.aurelGehorsam=1;
  await Nar('Kael sagt nichts. {Er|Sie} kniet vor dem Altar nieder.');
  if(has('lyra'))await Ly('Kael? ...Kael, nein!');
  await Nar('Aurelian legt Kael das neue Siegel um den Hals. Seine Hände zittern.');
  await say('Aurelian','Es tut nur am Anfang weh. Dann wird es warm.');
  S.seal=true;
  await fadeTo(1,500);sfx('lvl');await sleep(400);await fadeTo(0,900);
  await Nar('Das warme Licht kehrt zurück. Und mit ihm die Schatten. Sie stehen dort, wo eben noch Kaels Gefährten standen.');
  if(has('lyra'))await say('Schatten',garble('Kael... sieh mich an...',GP()));
  await say('Aurelian','Siehst du? Jetzt ist alles wieder gut.');
  return endingA();
}
/* ---------- Weg mit Siegel (David, 21.12.2026) ----------
   Behält Kael in der Höhle das Siegel, ruft Aurelian {ihn|sie} zur Weihe in die Kathedrale.
   Dort: kämpfen oder schweigend gehorchen. Gehorchen führt zum Ende „Das Licht“,
   kämpfen lässt das Siegel zerspringen, und Kael sieht die Wahrheit zu spät. */
const AUREL_ZWEIFEL=RISS_CAP[3]||RISS_N;   // ab so vielen Rissen hält Kael Aurelian Beweise vor
{const ex=MAPS.stadt.exits.find(e=>e.to==='dom');if(ex){const alt=ex.deny;ex.deny=async()=>S.flags.lichtWeg?false:alt()}}
{const enc=MAPS.dom.enc;Object.defineProperty(MAPS.dom,'enc',{configurable:true,get(){return S&&S.flags&&S.flags.lichtWeg?null:enc}})}
async function lichtWeg(){
  const f=S.flags;f.lichtWeg=1;f.domIn=1;f.brannBack=1;for(const k of ['df1','df2','df3','df4'])f[k]=1;
  await K('Das Licht irrt nicht.');
  await fadeTo(1,900);mode='black';await fadeTo(0,10);
  await Nar('Kael tat, wofür {er|sie} gekommen war.');
  await Nar('Zwei Tage später kam ein Bote aus Aurenhall. Aurelian erwartete Kael in der Kathedrale des Lichts, zur Weihe.');
  await fadeTo(1,10);S.map='stadt';placePlayer(13,7);S.dir=0;mode='walk';await fadeTo(0,700);
  await K('Aurelian wartet auf mich. Ich sollte stolz sein.');
  if(riss()>0)await K('Warum höre ich dann immer noch ihre Stimmen?');
  save();
}
async function aurelMitSiegel(){
  const f=S.flags;
  await Nar('Aurelian steht allein vor dem Altar. In der Hand hält er ein neues Sonnensiegel, frisch geweiht.');
  await say('Aurelian','Kael. {Mein Sohn|Meine Tochter}. Komm her.');
  await say('Aurelian','Die Höhle ist leer, sagen die Boten. Ich bin stolz auf dich.');
  await K('Sie haben mit Kinderstimmen gesprochen. Bis zuletzt.');
  await say('Aurelian','Ich habe dich aufgezogen, als niemand es tun wollte. Jede Nacht habe ich gebetet, dass du nie sehen musst, was ich sehe.');
  if(f.aurelian_schutz){await K('Im Thronsaal hast du dich vor mich gestellt.');await say('Aurelian','Und ich würde es wieder tun. Jeden Tag.')}
  if(riss()>=AUREL_ZWEIFEL){
    await K('Mein Siegel hat Risse. Ich habe Dinge gesehen. Namen auf Gräbern. Briefe.');
    await saatAurelian();
  }else{
    await K('Warum fühlt es sich nicht an wie ein Sieg?');
    await say('Aurelian','Weil du ein gutes Herz hast. Das Licht verlangt viel von guten Herzen.');
  }
  await say('Aurelian','Ich bitte dich nicht, mir zu verzeihen. Ich bitte dich, weiterzumachen.');
  const r=await ask('Aurelian hält dir das neue Siegel hin.',['Kämpfen','Schweigend gehorchen']);
  if(r===1){f.aurelGehorsam=1;
    await Nar('Kael sagt nichts. {Er|Sie} kniet vor dem Altar nieder.');
    await Nar('Aurelian legt Kael das neue Siegel um den Hals. Seine Hände zittern.');
    await say('Aurelian','Es tut nur am Anfang weh. Dann wird es warm.');
    await fadeTo(1,500);sfx('lvl');await sleep(400);await fadeTo(0,900);
    await Nar('Die Stimmen werden leiser. Bald hört Kael sie nicht mehr.');
    return endingA();
  }
  await K('Nein. Ich will wissen, was ich getan habe.');
  await say('Aurelian','Dann halte ich dich fest. So lange, bis du wieder sehen kannst wie ich.');
  await battle(['aurelian'],{boss:1,music:'final',intro:'Aurelian erhebt den Sonnenstab!'});
  f.aurelBoss=1;
  await nachAurelian();
  return lichtZuSpaet();
}
async function lichtZuSpaet(){
  const f=S.flags;f.zuSpaet=1;
  await Nar('Auf Kaels Brust knackt es. Das Siegel springt, Riss um Riss, bis es in Scherben auf den Steinboden fällt.');
  S.seal=false;
  await fadeTo(1,120);sfx('lvl');await sleep(500);await fadeTo(0,1400);
  await Nar('Das warme Licht verlischt. An den Wänden hängen hunderte Siegel. Unter jedem steht ein Name.');
  await K('Die Höhle. Sie hatten Kinderstimmen, weil sie Kinder waren.');
  if(has('brann'))await Br('Jetzt siehst du es, {Kleiner|Kleine}. Ein paar Tage zu spät.');
  await Nar('Kael ging zurück in die Höhle. Dort war niemand mehr, dem {er|sie} etwas hätte sagen können.');
  await Nar('Danach trug Kael nie wieder ein Siegel. {Er|Sie} pflegte die Gräber in Weidenau, bis {er|sie} alt war.');
  if(typeof endeTag==='function')await endeTag('licht');
  await endCard('Ende · Das Licht','Am Ende sah Kael die Wahrheit doch.\nNur zu spät für Weidenau.','Es gibt ein anderes Ende. Sieh genauer hin, was du unterwegs findest.','licht');
}

// Nach dem Kampf
async function nachAurelian(){
  const f=S.flags;
  if(f.aurelian_schutz){f.aurelTot=1;
    await Nar('Aurelian sinkt gegen den Altar. Das Licht um ihn ist erloschen, auch das schwarze.');
    await say('Aurelian','Kael. Komm her. Lass mich dich ansehen.');
    await Nar('Er hebt die Hand, als wolle er Kael übers Haar streichen. Sie fällt auf halbem Weg.');
    await say('Aurelian','Du hast immer so genau hingesehen.');
    await Nar('Dann ist es still im Dom.');
    if(has('lyra'))await Ly('Er hat dich wirklich geliebt. Auf seine Art.');
    await K('Ich weiß. Das macht es nicht leichter.');
  }else{
    await Nar('Aurelian liegt auf den Stufen des Altars. Er atmet schwer.');
    await say('Aurelian','Ich wollte dich doch nur... beschützen.');
  }
}

/* ---------- A4: Kampf in zwei Phasen ---------- */
EN.aurelian.lines=['Ich will dir nicht wehtun, Kael. Ich will dich nur festhalten.','Jede Nacht habe ich für dich gebetet. Jede einzelne.','Ohne Angst gibt es keinen Glauben.'];
PHASE.aurelian=['Aurelian verliert die Fassung. Das Licht um ihn wird schwarz.'];
BOSSRUF.aurelian=['Siehst du? Es braucht sie.','Ich wollte dich doch nur... beschützen...'];
const aurelSchatten=()=>B.en.filter(x=>x.hp>0&&x.d.real).length;
async function aurelRuf(e){
  const n=helferPlatz(mkEnemy(pick(['schatten','schatten','schattenhund']),B.en.length%4,4));B.en.push(n);bes(n.id).s=1;
  const[x,y]=eC(n);burst(x,y,24,['#1e1830','#5a4a90','#d02040'],{vmax:90});updPanel();await sleep(400);
}
{const alt=bossPhase;bossPhase=async function(e,n){
  if(e.id!=='aurelian')return alt(e,n);
  const[x,y]=eC(e);
  quiet();sfx('lvl');B.flashAll=T0()+600;shake(12,900);zoom(x,y,.15,700);
  fxRing(x,y,'#d02040');burst(x,y,60,['#1e1830','#5a4a90','#d02040','#ffe07a'],{vmax:200,g:-30});
  e.lk=AUREL_NACHT;e.wut=1;if(e.buf)delete e.buf;if(e.sts)delete e.sts;
  await bmsg(gT(PHASE.aurelian[0]),1700);
  note('Aurelian ruft die Nacht!');await castE(e,'#d02040');
  while(aurelSchatten()<AUREL_SCHATTEN&&B.en.length<4)await aurelRuf(e);
  quiet();
  await bossRuf(e,0);
  await bmsg('Zweite Phase!',900);
  e.st.atk=Math.round(e.st.atk*1.3);e.st.mag=Math.round(e.st.mag*1.3);e.st.spd+=2;
  updPanel();quiet();
}}
// Phasen-Schwelle für Aurelian: zwei Phasen statt drei
{const alt=phaseCheck;phaseCheck=async function(){
  if(B)for(const e of B.en)if(e.id==='aurelian'&&e.hp>0){
    e.ph=e.ph||1;
    if(e.ph<2&&e.hp<=e.mhp*AUREL_PHASE2){e.ph=2;await bossPhase(e,2)}
    e.ph0=e.ph;e.ph=9;// für den alten Check: keine weiteren Phasen
  }
  try{await alt()}finally{if(B)for(const e of B.en)if(e.id==='aurelian'&&e.ph0!=null){e.ph=e.ph0;delete e.ph0}}
}}
{const alt=enemyTurn;enemyTurn=async function(e){
  if(e.id!=='aurelian')return alt(e);
  const al=alivePa();if(!al.length)return;
  const t=pick(al),r=Math.random();
  const ko=async()=>{if(t.hp<=0)await bmsg(`${t.n} geht zu Boden!`,700)};
  const allKo=async()=>{for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}};
  if(!e.wut){
    // Phase 1: heilen, schützen, schwächen. Er will niemanden töten.
    if(e.hp<e.mhp*.7&&e.heals<AUREL_HEILE&&r<.45){e.heals++;note('Aurelian: Gebet der Sonne!');await castE(e,'#ffe07a');const[x,y]=eC(e);fxHeal(x,y,'#ffe07a');
      const v=Math.round(e.mhp*AUREL_HEIL_ANTEIL);e.hp=Math.min(e.mhp,e.hp+v);fx(x,y-10,'+'+v,'#ffe07a');sfx('heal');updPanel();await sleep(700);quiet();return}
    if(!(e.buf&&e.buf.def)&&r<.6){note('Aurelian: Schild der Sonne!');await castE(e,'#fff4c0');const[x,y]=eC(e);fxRing(x,y,'#fff4c0');burst(x,y,20,['#fff4c0','#ffffff'],{vmax:60});
      e.buf=e.buf||{};e.buf.def=3;fx(x,y-20,'Abwehr ↑','#fff4c0');sfx('heal');await sleep(500);quiet();return}
    if(r<.55){note('Aurelian: Segen der Demut!');await castE(e,'#d0c0ff');
      for(const m of alivePa()){const[x,y]=pC(m);fxRing(x,y,'#d0c0ff');m.buf=m.buf||{};m.buf.schwach=3;fx(x,y-20,'Angriff ↓','#d0c0ff');await sleep(90)}await sleep(400);quiet();return}
    if(r<.78){note('Aurelian: Blendendes Siegel!');await castE(e,'#ffffff');B.flashAll=T0()+300;
      for(const m of alivePa()){if(Math.random()<.6)addSt(m,'blind',2,0)}await sleep(500);quiet();return}
    // sanftes Licht: trifft, aber lässt jedem mindestens 1 LP
    note('Aurelian: Mildes Licht.');await castE(e,'#fff0a0');const[x,y]=pF(t);fxPillar(x,y-8,'#fff0a0',12);await sleep(250);
    hurt(t,Math.max(1,Math.min(magi(e,t,.7),t.hp-1)),0,{el:'licht'});await sleep(450);quiet();return;
  }
  // Phase 2: er ruft die Nacht und schlägt hart zu
  if(aurelSchatten()<AUREL_SCHATTEN&&B.en.length<6&&r<.3){note('Aurelian ruft die Nacht!');await castE(e,'#d02040');await aurelRuf(e);quiet();return}
  if(r<.6){note('Aurelian: Schwarzes Urteil!');await castE(e,'#5a4a90');fxRays('#5a4a90');await sleep(200);
    for(const m of alivePa()){const[x,y]=pF(m);fxPillar(x,y-8,'#3a2a5a',16)}B.flashAll=T0()+200;shake(8,500);
    await sleep(250);for(const m of alivePa())hurt(m,magi(e,m,1.15),0,{heavy:1});await sleep(500);quiet();return allKo()}
  note('Aurelian: Speer der Nacht!');await castE(e,'#d02040');await fxOrb(eC(e),pC(t),'#d02040',380,6);const[x,y]=pC(t);fxImpact(x,y,'#d02040',true);burst(x,y,24,['#1e1830','#d02040'],{vmax:140});
  hurt(t,magi(e,t,2),0,{heavy:1});await sleep(450);quiet();return ko();
}}

Object.assign(I18N_D,{
 'Hinter einer Säule tritt Aurelian hervor. Er stellt sich zwischen Kael und den Thron.':'Aurelian steps out from behind a pillar and places himself between Kael and the throne.',
 '{Er|Sie} gehört dem Licht, Majestät. Und {er|sie} gehört mir.':'{He|She} belongs to the Light, Majesty. And {he|she} belongs to me.',
 'Severus hebt eine Braue. Aurelian sieht kurz über die Schulter zu Kael. Sein Blick ist müde und warm, wie früher, wenn Kael Fieber hatte.':'Severus raises an eyebrow. Aurelian glances back over his shoulder at Kael. His look is tired and warm, the way it used to be when Kael had a fever.',
 'Dann weißt du es. Gut. Ich war es leid, dich anzulügen.':'Then you know. Good. I was tired of lying to you.',
 'Ja, die Schatten machen wir selbst. Aber glaubst du, die Menschen halten Frieden aus ohne etwas, das sie fürchten?':'Yes, we make the shadows ourselves. But do you really think people can bear peace without something to fear?',
 'Ich trage diese Schuld, damit sie keine tragen müssen.':'I carry that guilt so they don\'t have to.',
 'Ihr füttert die Dunkelheit, damit man Euch braucht.':'You feed the dark so people will need you.',
 'Ohne Angst gibt es keinen Glauben. So ist es eben.':'Without fear there is no faith. That\'s simply how it is.',
 'Aurelian steht allein vor dem Altar. Er trägt keine Rüstung, nur den Sonnenstab.':'Aurelian stands alone before the altar. He wears no armour, only the Sun Staff.',
 'Ich habe dich aufgezogen, als niemand es tun wollte. Jede Nacht habe ich gebetet, dass du nie sehen musst, was ich sehe.':'I raised you when no one else would. Every night I prayed you would never have to see what I see.',
 'Im Thronsaal hast du dich vor mich gestellt. Ich dachte, das hieße etwas.':'In the throne room you stood in front of me. I thought that meant something.',
 'Es hieß alles. Es heißt immer noch alles.':'It meant everything. It still does.',
 'Ich bitte dich nicht, mir zu verzeihen. Ich bitte dich, weiterzumachen.':'I\'m not asking you to forgive me. I\'m asking you to carry on.',
 'Aurelian streckt die Hand aus. Darin liegt ein neues Sonnensiegel.':'Aurelian holds out his hand. In it lies a new Sunseal.',
 'Kämpfen':'Fight','Schweigend gehorchen':'Obey in silence','„Ich lege das Siegel ab und gehe.“':'"I\'m putting the seal down and leaving."',
 'Kael legt das gesprungene Siegel auf den Altar, neben das neue. Dann dreht {er|sie} sich um.':'Kael lays the cracked seal on the altar, next to the new one. Then {he|she} turns away.',
 'Ich nehme niemanden mit, der nicht will. Aber ich gehe.':'I won\'t take anyone who doesn\'t want to come. But I\'m leaving.',
 'Nein. ...Nein. Wenn du gehst, gehen alle. Dann war jede Nacht umsonst.':'No. ...No. If you go, they all go. Then every night was for nothing.',
 'Ich kann dich nicht verlieren, Kael. Nicht an die Wahrheit.':'I can\'t lose you, Kael. Not to the truth.',
 'Nein. Ich mache nicht weiter. Nicht so.':'No. I\'m not carrying on. Not like this.',
 'Dann halte ich dich fest. So lange, bis du wieder sehen kannst wie ich.':'Then I\'ll hold on to you. For as long as it takes you to see the way I do again.',
 'Aurelian hebt den Sonnenstab. Er kann nicht verlieren.':'Aurelian raises the Sun Staff. He cannot afford to lose.',
 'Kael sagt nichts. {Er|Sie} kniet vor dem Altar nieder.':'Kael says nothing. {He|She} kneels before the altar.',
 'Kael? ...Kael, nein!':'Kael? ...Kael, no!',
 'Aurelian legt Kael das neue Siegel um den Hals. Seine Hände zittern.':'Aurelian hangs the new seal around Kael\'s neck. His hands are shaking.',
 'Es tut nur am Anfang weh. Dann wird es warm.':'It only hurts at first. Then it gets warm.',
 'Das warme Licht kehrt zurück. Und mit ihm die Schatten. Sie stehen dort, wo eben noch Kaels Gefährten standen.':'The warm light returns. And with it, the shadows. They stand where Kael\'s companions stood a moment ago.',
 'Kael... sieh mich an...':'Kael... look at me...',
 'Siehst du? Jetzt ist alles wieder gut.':'You see? Now everything is all right again.',
 'Aurelian sinkt gegen den Altar. Das Licht um ihn ist erloschen, auch das schwarze.':'Aurelian slumps against the altar. The light around him has gone out, the black light too.',
 'Kael. Komm her. Lass mich dich ansehen.':'Kael. Come here. Let me look at you.',
 'Er hebt die Hand, als wolle er Kael übers Haar streichen. Sie fällt auf halbem Weg.':'He lifts his hand as if to stroke Kael\'s hair. It falls halfway.',
 'Du hast immer so genau hingesehen.':'You always looked so closely.',
 'Dann ist es still im Dom.':'Then the cathedral falls silent.',
 'Er hat dich wirklich geliebt. Auf seine Art.':'He really did love you. In his own way.',
 'Ich weiß. Das macht es nicht leichter.':'I know. That doesn\'t make it any easier.',
 'Aurelian liegt auf den Stufen des Altars. Er atmet schwer.':'Aurelian lies on the altar steps, breathing hard.',
 'Ich wollte dich doch nur... beschützen.':'All I ever wanted was to... protect you.',
 'Ich wollte dich doch nur... beschützen...':'All I ever wanted was to... protect you...',
 'Ich will dir nicht wehtun, Kael. Ich will dich nur festhalten.':'I don\'t want to hurt you, Kael. I only want to hold on to you.',
 'Jede Nacht habe ich für dich gebetet. Jede einzelne.':'Every night I prayed for you. Every single one.',
 'Ohne Angst gibt es keinen Glauben.':'Without fear there is no faith.',
 'Aurelian verliert die Fassung. Das Licht um ihn wird schwarz.':'Aurelian loses his composure. The light around him turns black.',
 'Siehst du? Es braucht sie.':'You see? We need them.',
 'Aurelian ruft die Nacht!':'Aurelian calls on the night!',
 'Aurelian: Gebet der Sonne!':'Aurelian: Prayer of the Sun!','Aurelian: Schild der Sonne!':'Aurelian: Shield of the Sun!',
 'Aurelian: Segen der Demut!':'Aurelian: Blessing of Humility!','Aurelian: Blendendes Siegel!':'Aurelian: Blinding Seal!',
 'Aurelian: Mildes Licht.':'Aurelian: Gentle Light.','Aurelian: Schwarzes Urteil!':'Aurelian: Black Judgement!','Aurelian: Speer der Nacht!':'Aurelian: Spear of Night!',
 'Aurelian liegt still vor dem Altar. Das große Siegel ist zersplittert.':'Aurelian lies still before the altar. The great seal is shattered.',
 'Mit dem neuen Siegel auf der Brust kehrte Kael in die Sonnenburg zurück.':'With the new seal on {his|her} chest, Kael returned to Sunhold Castle.',
 'Zwei Tage später kam ein Bote aus Aurenhall. Aurelian erwartete Kael in der Kathedrale des Lichts, zur Weihe.':'Two days later a messenger came from Aurenhall. Aurelian was waiting for Kael in the Cathedral of Light, for a blessing.',
 'Aurelian wartet auf mich. Ich sollte stolz sein.':'Aurelian is waiting for me. I should be proud.',
 'Warum höre ich dann immer noch ihre Stimmen?':'Then why do I still hear their voices?',
 'Aurelian steht allein vor dem Altar. In der Hand hält er ein neues Sonnensiegel, frisch geweiht.':'Aurelian stands alone before the altar. In his hand is a new sun seal, freshly blessed.',
 'Kael. {Mein Sohn|Meine Tochter}. Komm her.':'Kael. My {son|daughter}. Come here.',
 'Die Höhle ist leer, sagen die Boten. Ich bin stolz auf dich.':'The messengers say the cave is empty. I am proud of you.',
 'Sie haben mit Kinderstimmen gesprochen. Bis zuletzt.':"They spoke with children's voices. Right to the end.",
 'Im Thronsaal hast du dich vor mich gestellt.':'In the throne room, you stood in front of me.',
 'Und ich würde es wieder tun. Jeden Tag.':'And I would do it again. Every day.',
 'Mein Siegel hat Risse. Ich habe Dinge gesehen. Namen auf Gräbern. Briefe.':'My seal is cracked. I have seen things. Names on graves. Letters.',
 'Warum fühlt es sich nicht an wie ein Sieg?':"Why doesn't it feel like a victory?",
 'Weil du ein gutes Herz hast. Das Licht verlangt viel von guten Herzen.':'Because you have a good heart. The Light asks a lot of good hearts.',
 'Aurelian hält dir das neue Siegel hin.':'Aurelian holds out the new seal to you.',
 'Die Stimmen werden leiser. Bald hört Kael sie nicht mehr.':'The voices grow quieter. Soon Kael no longer hears them.',
 'Nein. Ich will wissen, was ich getan habe.':'No. I want to know what I have done.',
 'Auf Kaels Brust knackt es. Das Siegel springt, Riss um Riss, bis es in Scherben auf den Steinboden fällt.':"Something cracks on Kael's chest. The seal splits, crack by crack, until it falls in shards onto the stone floor.",
 'Das warme Licht verlischt. An den Wänden hängen hunderte Siegel. Unter jedem steht ein Name.':'The warm light goes out. Hundreds of seals hang on the walls. Beneath each one is a name.',
 'Die Höhle. Sie hatten Kinderstimmen, weil sie Kinder waren.':"The cave. They had children's voices because they were children.",
 'Jetzt siehst du es, {Kleiner|Kleine}. Ein paar Tage zu spät.':'Now you see it, kid. A few days too late.',
 'Kael ging zurück in die Höhle. Dort war niemand mehr, dem {er|sie} etwas hätte sagen können.':'Kael went back to the cave. There was no one left there to say anything to.',
 'Danach trug Kael nie wieder ein Siegel. {Er|Sie} pflegte die Gräber in Weidenau, bis {er|sie} alt war.':'Kael never wore a seal again. {He|She} tended the graves in Willowmere until {he|she} was old.',
 'Am Ende sah Kael die Wahrheit doch.\nNur zu spät für Weidenau.':'In the end, Kael did see the truth.\nJust too late for Willowmere.'
});
