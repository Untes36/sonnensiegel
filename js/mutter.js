// Sunseal · Kaels Mutter Livia, die Mondlose; Mine, Hügelgräber und Sternenturm als Teil der Geschichte; 22 Risse
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach ende.js, vor start.js).
/* Lore (David, 21.12.2026): Livia, Magnus' Frau, wurde drei Tage nach Kaels Geburt von den Schatten geholt.
   Die echten Schatten sind die Toten, um die keiner weint. Livias Trauer um ihr Kind hat sie zu ihrer Herrin gemacht,
   zur Mondlosen. Magnus sah sie ein Jahr später in Schattengestalt. Danach ließ er mit Aurelian dreihundert Siegel weihen,
   die jeden Feind als Schatten zeigen, und gab Kael zum Orden. Wer ihr Wiegenlied kennt, kann sie erlösen.
   Ergänzt (David, 23.12.2026): Umgedreht hat Aurelian die Siegel schon vor vierzig Jahren, zuerst nur wenige (Kessel, 782).
   Livia sang das Lied jeden Abend, als sie mit Kael schwanger war. */

/* ---------- Neue Risse ---------- */
Object.assign(RISS_K,{
 wiegenlied:'Ein Lied. Er hat es nur einmal gesungen. Warum kann ich es noch?',
 schattenlied:'Die Schatten summen mein Wiegenlied. Woher kennen sie es?',
 erz:'Erz für dreihundert Siegel. Neu geweiht. Auf Befehl von Magnus, dem Feldherrn. Wovor hat er solche Angst?',
 bergmann:'Die Bergleute waren keine Schatten. Sie haben gesungen, bis sie nicht mehr konnten.',
 tafel:'Das erste Siegel zeigte nur die Toten. Nicht die Lebenden.',
 ignacius:'Eine Mutter, die in der Nacht weint. Warum tut mir das weh?',
 nacht:'Ein Schatten, der Menschen vor Schatten schützt.'
});
// Old saves: whoever already stood in chapter 4 with all 12 old cracks keeps the chance to see the truth
function fixMutter(st){
  const f=st.flags||{};
  if(!f.riss22){f.riss22=1;
    if(st.seal&&st.chap>=4&&(st.riss||[]).length>=12){let i=1;while(st.riss.length<RISS_N)st.riss.push('alt'+i++)}
    // Wer schon in der Klamm war, muss Mine und Turm nicht nachholen
    if(f.klamm||f.stein||f.hoehle||f.route||f.endB)f.ch3Alt=1;
  }
  return st;
}
{const alt=fixState;fixState=function(st){return fixMutter(alt(st))}}

/* ---------- Das Wiegenlied ---------- */
const LIED='Schlaf, mein Licht, die Nacht ist lang. Ich halt dich fest, bis zum Morgengesang.';
// In der dritten Rückblende summt der Mann im roten Mantel das Lied, das Kaels Mutter gesungen hat
{const alt=rbEnde;rbEnde=async function(){
  const n=S.rb;
  if(n===3&&!S.flags.wiegenlied){
    await Nar('Bevor die Erinnerung verblasst, beugt sich der Mann im roten Mantel über Kael. Er summt. Leise, fast falsch.');
    await say(MANN,LIED);
    await say(MANN,'Das hat deine Mutter gesungen. Jeden Abend, bevor du geboren warst. ...Vergiss es. Ein Ritter braucht keine Lieder.');
    S.flags.wiegenlied=1;
  }
  await alt();
  if(n===3&&S.flags.wiegenlied)await addRiss('wiegenlied');
}}
// Nach einem Nachtkampf gegen echte Schatten: sie summen das Lied
{const alt=battle;battle=async function(ids,o){
  const r=await alt(ids,o);
  if(r==='win'&&S&&S.seal&&S.flags.wiegenlied&&!S.flags.schattenlied&&isNight()&&ids.some(i=>EN[i]&&EN[i].real&&!EN[i].boss)){
    S.flags.schattenlied=1;
    await Nar('Als der letzte Schatten zu Rauch zerfällt, summt er. Eine Melodie, ganz leise.');
    await K('...Das ist das Lied. Das Lied aus dem Hof hinter der Kaserne.');
    if(has('wolf'))await No('*legt die Ohren an und winselt*','traurig');
    await addRiss('schattenlied');
  }
  return r;
}}

/* ---------- Imperia betet zur Mondlosen ---------- */
{const alt=talkPrediger;talkPrediger=async function(){
  const k0=ruf('kontakt_daemmerung');
  await alt();
  const f=S.flags;
  if(ruf('kontakt_daemmerung')>k0&&!f.mondPredigt){f.mondPredigt=1;
    await say('Imperia','Wisst Ihr, zu wem wir beten, Ritter? Zur Mondlosen. Zur Mutter der Nacht.');
    await say('Imperia','Sie war einmal eine Frau. Dann nahm man ihr das Kind. Jetzt weint sie für jeden, um den keiner weint. Und die Toten folgen ihr.');
    await say('Imperia','Manchmal, in klaren Nächten, singt sie. Ein Wiegenlied. Für ein Kind, das sie nie wiedersah.');
    if(S.flags.wiegenlied)await K('...');
    await addRiss('ignacius');save()}
}}

/* ---------- Die Mine: Pflicht in Kapitel 3 ---------- */
async function mineLeute(){
  const f=S.flags;
  if(f.mineLeute)return Nar('Die Bergleute liegen still da. Kael hat ihnen die Decken über das Gesicht gezogen.');
  f.mineLeute=1;
  await Nar('Ein verlassenes Lager der Bergleute. Schlafsäcke, ein kalter Kessel, ein aufgeschlagenes Förderbuch.');
  await Nar(S.seal?'Unter den Decken liegen dunkle Gestalten. Das Siegel zeigt Schatten.':'Unter den Decken liegen Bergleute. Sie sind verhungert, vor vielen Jahren.');
  await Nar('Im Förderbuch steht: „Mondsilber für dreihundert Siegel. Zur Neuweihe nach Aurenhall. Auf Befehl von Feldherr Magnus.“');
  await Nar('Darunter, in krakeliger Schrift: „Der Orden hat den Stollen zugemauert. Mit uns drin. Wir haben Kreiszeichen an der Tür.“');
  if(has('lyra'))await Ly('Kael... sie haben sie eingemauert. Weil sie Wurzeln an der Tür hatten.');
  if(has('cassian'))await say('Cassian','Das ist eine Fälschung. Das muss eine Fälschung sein.');
  await addRiss('erz');save();
}
async function mineLied(){
  const f=S.flags;
  if(f.mineLied)return Nar('Hier ist es still geworden.');
  f.mineLied=1;
  await Nar('Im hinteren Stollen sitzt eine blasse Gestalt aus Nebel. Ein Bergmann, oder was von ihm übrig ist. Er summt.');
  await say('Bergmann','Schlaf, mein Licht... die Nacht ist lang...');
  if(f.wiegenlied)await K('Das Lied. Woher kennst du das Lied?');
  else{await K('Diese Melodie... ich kenne sie nicht. Aber sie tut weh.');f.wiegenlied=1}
  await say('Bergmann','Die Dame im Dunkeln singt es. Für uns, die keiner sucht. Sie sagt, sie sucht ihr Kind.');
  await Nar('Der Bergmann lächelt und löst sich auf. Zurück bleibt nur der Geruch von kaltem Stein.');
  if(has('wolf'))await No('*schnuppert an der Stelle und knurrt nicht*','ernst');
  await addRiss('bergmann');save();
}
const mineOk=()=>{const f=S.flags;return !!(f.minenwyrm||f.ch3Alt)};
const turm5Ok=()=>{const f=S.flags;return !!(f.tw5||f.turmTop||f.ch3Alt)};

/* ---------- Sternenturm: Tafel auf Etage 5, Schmiede des ersten Siegels auf Etage 10 ---------- */
{const alt=turmBoss;turmBoss=async function(n){
  await alt(n);const f=S.flags;
  if(n===5&&f.tw5&&!f.tafel){f.tafel=1;
    await Nar('Hinter dem Koloss steht eine Steintafel. Die Schrift ist alt, älter als der Orden.');
    await Nar('„Hier schmiedeten wir das erste Siegel. Es zeigt die, um die keiner weint, damit wir sie heimführen können. Es zeigt keinen Lebenden. Niemals.“');
    if(S.seal)await K('Keinen Lebenden... Dann zeigt meines etwas anderes.');
    await addRiss('tafel');save()}
  if(n===10&&f.turmTop&&!f.schmiede){f.schmiede=1;
    await Nar('Unter der Turmspitze liegt eine Schmiede, kalt seit Jahrhunderten. Auf dem Amboss liegt ein Siegel aus mattem Silber.');
    await Nar('In den Rand ist ein Satz geritzt: „Wer das Lied einer Mutter singt, dem folgen die Unbetrauerten heim.“');
    if(f.wiegenlied)await K('Das Lied. Das Wiegenlied. Es geht um sie. Um meine Mutter.');
    else await K('Ein Lied einer Mutter... Ich kenne keins.');
    save()}
}}

/* ---------- Auf dem Weg nach Aurenhall: erst die Hügelgräber, dann der Turm ---------- */
async function routeHinweis(){
  const f=S.flags;if(f.livHinweis)return;f.livHinweis=1;
  await Nar('Am Morgen blättert Kael im Landbuch. Zwischen den Seiten über Weidenau steckt ein Blatt, das nicht dazugehört.');
  await Nar('„Hügelgräber bei Weidenau, Grab sieben: Livia, Gemahlin des Feldherrn Magnus. Ihr Kind Kael wurde dem Orden übergeben. Möge das Licht sie nie wiederfinden.“');
  if(f.vaterWahr)await K('Livia. Die Frau von Magnus. Dann war sie meine Mutter.');
  else{await K('Ihr Kind Kael... Dann ist Magnus mein Vater. Der Feldherr des Königs. Er ist nie gefallen. Er lebt.');await K('Aurelian hat mich mein Leben lang belogen. Und Livia war meine Mutter.')}
  f.vaterWahr=1;
  if(has('tarek'))await Ta('Ich wusste nicht, wie sie hieß. Magnus hat nie von ihr gesprochen. Nur nachts, im Schlaf.');
  if(has('lyra'))await Ly('Nie wiederfinden? Wer schreibt so etwas auf ein Grab?');
  await K('Bevor ich vor Aurelian stehe, will ich dieses Grab sehen. Danach den Sternenturm. Oben soll es Antworten geben.');
  save();
}
async function routeDeny(){
  const f=S.flags;
  if(!f.livGrab){await Nar('Kael bleibt vor der Kathedrale stehen.');await K('Noch nicht. Erst das Grab in den Hügelgräbern bei Weidenau.');await stepBack();return true}
  if(!f.turmTop){await Nar('Kael bleibt vor der Kathedrale stehen.');await K('Noch nicht. Erst die Spitze des Sternenturms am Bergpass.');await stepBack();return true}
  return false;
}
async function livGrab(){
  const f=S.flags;
  if(f.livGrab)return Nar('Das leere Grab. Raureif liegt darauf, mitten im Sommer.');
  if(!f.route)return Nar('Ein alter Grabstein. Die Schrift ist von Moos überwachsen.');
  if(!f.huegelkoenig){await Nar('Grab sieben. Der Hügelkönig auf dem großen Grabhügel lässt euch nicht aus den Augen.');await K('Erst er. Dann das Grab.');return}
  f.livGrab=1;
  await Nar('Grab sieben. Die Inschrift ist neu, kaum zwanzig Jahre alt: „Livia. Möge das Licht sie nie wiederfinden.“');
  await Nar('Die Erde ist aufgerissen. Von innen. Der Sarg ist leer, und auf dem Holz liegt Raureif.');
  await Nar('In einer Ecke liegt ein Wiegentuch, steif gefroren. Ein Name ist hineingestickt: Kael.');
  await K('Mein Tuch. Magnus hat es mit begraben. Und sie hat es hier gefunden.');
  await K('Sie kam in ihr eigenes Grab und dachte, es ist meins. Seitdem sucht sie mich unter jedem Stein.');
  if(has('tarek'))await Ta('Er hat ein Grab für jemanden gebaut, der nicht tot ist. Damit er nicht suchen muss.');
  if(has('lyra'))await Ly('Kael. Hörst du das?');
  await Nar('Aus dem Boden steigt ein Summen. Das Wiegenlied. Dann eine Stimme, kalt und sehr nah.');
  await say('Stimme aus der Erde','Mein Licht... Bist du gekommen? Ich habe so lange gesucht.');
  if(has('wolf'))await No('*steht ganz still und wedelt einmal, unsicher*','ernst');
  await K('...Mutter?');
  await Nar('Die Stimme verstummt. Der Raureif schmilzt nicht.');
  save();
}

/* ---------- Magnus erzählt von Livia ---------- */
async function magnusLivia(){
  const f=S.flags;
  await say('Feldherr Magnus','Deine Mutter hieß Livia. Drei Tage nach deiner Geburt hat die Nacht sie geholt. Aus unserem Bett, durch ein verschlossenes Fenster.');
  await say('Feldherr Magnus','Ein Jahr später kam sie zurück. Als Schatten. Hundert Tote liefen hinter ihr her, und sie rief mit deiner Stimme nach mir.');
  await say('Feldherr Magnus','Von da an sah ich überall Schatten. Aurelian besaß schon ein paar Siegel, die jeden Feind so zeigten. Ich ließ dreihundert weitere weihen. Für meine Ritter, sagte ich.');
  if(f.k7End)await sz('k7MagA');
  if(f.livGrab)await K('Du hast ihr ein Grab gebaut. Ein leeres.');
  if(f.k7End)await sz('k7MagB');
  await say('Feldherr Magnus','Ich habe dich fortgegeben, damit du sie nie siehst. Damit du nie weißt, was ich weiß.');
}

/* ---------- Die Mondlose: letzte Gegnerin nach Magnus ---------- */
LK.livia={hair:'#2a1e3a',hs:'long',fem:1,skin:'#9a8ab0',a:{t:'robe',c:'#140c22',trim:'#8a6ad0',sash:'#3a2a5a'},cape:'#0a0614',h:{t:'krone',c:'#5a4a7a'},legs:'#140c22',w:{t:'stab',c:'#2a1e3a',o:'#cfc0ff'}};
EN.mondlose={boss:1,real:1,lvS:1,noEsc:1,n:'Die Mondlose',tn:'Die Mondlose',look:'livia',hp:4800,atk:44,def:15,mag:44,spd:11,xp:0,g:0,
 lines:['*Ein Wiegenlied, rückwärts gesungen*','Mein Licht... warum trägst du {ein Schwert|eine Sense}?','*Hundert Stimmen weinen mit ihr*']};
LORE.mondlose=['Die Herrin der echten Schatten. Wo sie geht, folgen ihr die Toten, um die keiner weint.','Livia, Kaels Mutter. Man nahm ihr das Kind, und ihre Trauer wurde größer als die Nacht.'];
PHASE.mondlose=['Die Schatten um sie werden dichter. Das Wiegenlied wird lauter.'];
BOSSRUF.mondlose=['Ich habe dich gesucht. In jedem Grab. In jedem Dorf, das sie geleert haben.','Mein Licht... sing mit mir. Nur einmal.'];
PORT.Livia='livia';PORT['Die Mondlose']='livia';
/* ---------- Das Wiegenlied im Kampf: Kael kann es singen, Vers für Vers ---------- */
TGT.lied='Ganzer Kampf';
SK.wiegenlied={n:'Wiegenlied',mp:0,t:'lied',d:'Kael singt das Lied {seiner|ihrer} Mutter. Jeder Vers wirkt anders.'};
const LIED_VERS=['Schlaf, mein Licht, die Nacht ist lang...','Ich halt dich fest...','...bis zum Morgengesang.'];
const mondE=()=>B&&B.en.find(e=>e.id==='mondlose'&&e.hp>0);
{const alt=skillsOf;skillsOf=function(m){const ks=alt(m);if(m&&m.id==='kael'&&S&&S.flags&&S.flags.wiegenlied&&mondE())ks.unshift('wiegenlied');return ks}}
{const alt=doCmd;doCmd=async function(u,c){
  if(!c||c.type!=='sk'||c.k!=='wiegenlied')return alt(u,c);
  const e=mondE();if(!e)return;
  const f=S.flags,n=B.lied=(B.lied||0)+1,v=Math.min(n,3);f.liedKampf=Math.max(f.liedKampf||0,n);
  B.stepI=B.pa.indexOf(u);B.dimT=1;await castP(u,'#d8d0ff');
  const ms=singLied((n-1)%3),[ex,ey]=eC(e);fxNotes(pC(u),[ex,ey],'#ffe9a0',6,1500);
  await Promise.all([bmsg(`${u.n} singt: »${tr(LIED_VERS[(n-1)%3])}«`,Math.max(1800,ms)),sleep(ms)]);
  if(!B)return;
  fxRing(ex,ey,'#ffe9a0');e.buf=e.buf||{};
  if(n===1){e.still=1;setBuf(e,'schwach',3);fx(ex,ey-e.s*10-8,'Angriff ↓','#ffe9a0');await bmsg('Die Mondlose hält inne. Sie kennt diese Stimme.',1500)}
  else if(n===3){e.still=1;e.sanft=1;setBuf(e,'mark',4);fxRays('#ffe9a0');await bmsg('Die Toten hinter ihr summen mit. Ihre Schatten gehorchen ihr nicht mehr.',1700)}
  else if(n>3&&Math.random()<.4)e.still=1;
  if(n!==1&&n!==3){
    for(const m of alivePa()){const s=stats(m),h=Math.min(Math.round(s.mhp*(v===2?.35:.15)),s.mhp-m.hp),[x,y]=pC(m);delete m.sts;fxFeathers(x,y,'#ffe9a0');if(h>0){m.hp+=h;healFx(m,h)}await sleep(70)}
    if(n===2)await bmsg('Das Lied wärmt die ganze Gruppe.',1200)}
  await uncastP(u);B.stepI=-1;quiet();updPanel();
}}
{const alt=enemyTurn;enemyTurn=async function(e){
  if(e.id==='mondlose'&&e.still){e.still=0;planWeg(e);const[x,y]=eC(e);fxNotes([x,y],[x+20,y-40],'#d8d0ff',3,1100);await bmsg('Die Mondlose lauscht. Sie greift nicht an.',1100);return}
  return alt(e);
}}
// In der zweiten Phase übernimmt das Wiegenlied die Musik
{const alt=bossPhase;bossPhase=async function(e,n){if(e.id==='mondlose'){BGM='wiegenlied';music(BGM)}return alt(e,n)}}
async function mondlose(){
  const f=S.flags;if(f.mondlose)return;
  await Nar('Das große Siegel auf dem Altar reißt mit einem hellen Ton. Alle Kerzen der Kathedrale gehen gleichzeitig aus.');
  await Nar('In der Dunkelheit wird es kalt. Raureif kriecht über den Marmor. Und jemand summt.');
  if(ruf('kontakt_daemmerung')>=1&&!f.hsIgn)await say('Imperia','Sie kommt! Die Mutter der Nacht! Endlich!');
  // Die Toten aus Weidenau haben seit Kapitel 6 Gräber und Namen (k6End)
  await Nar(S.flags.k6End?'Zwischen den Säulen steht eine Frau aus Schatten. Hinter ihr, so weit das Auge reicht, die Toten. Ganz vorn stehen die aus Weidenau. Kael kennt ihre Namen.':'Zwischen den Säulen steht eine Frau aus Schatten. Hinter ihr, so weit das Auge reicht, die Toten, um die keiner weint.');
  if(S.flags.magnus)await say('Feldherr Magnus','Livia...');
  await say('Die Mondlose','Mein Licht. Du bist groß geworden. Komm zu mir. Ich bringe dich dorthin, wo keiner mehr Siegel trägt.');
  if(has('wolf')){await Nar('Nox knurrt bei jedem echten Schatten. Bei ihr nicht.');await No('*legt sich vor ihre Füße*','traurig')}
  await K('Du bist meine Mutter. Und du willst, dass alle Lebenden zu Schatten werden.');
  await say('Die Mondlose','Ich will, dass keiner mehr vergessen wird. Wenn die Lebenden vergessen, nehme ich sie eben mit.');
  if(has('tarek'))await Ta(S.flags.k6End?'Kael. Hinter ihr sind die Toten von Kessel. Und von Weidenau. Ihre Namen haben sie wieder. Nur den Weg heim hat ihnen noch keiner gezeigt.':'Kael. Hinter ihr sind die Toten von Kessel. Und von Weidenau. Sie wollen nicht kämpfen. Sie wollen heim.');
  await k7Mond();
  const res=await battle(['mondlose'],{boss:1,music:'final',noFlee:1,intro:f.wiegenlied?'Die Mondlose erhebt sich! Kael kennt ihr Lied.':'Die Mondlose erhebt sich!'});
  if(res!=='win')return;
  f.mondlose=1;
  await Nar('Die Mondlose sinkt auf die Knie. Die Schatten hinter ihr flackern wie Kerzen im Wind.');
  if(f.liedKampf>=3)await Nar('Ihre Lippen bewegen sich noch. Sie hat das Lied mitgesungen, bis zum letzten Wort.');
  const opts=f.wiegenlied?['Das Wiegenlied singen','Zuschlagen']:['Zuschlagen'];
  const r=await ask('Sie sieht Kael an. Unter dem Schatten ist ein Gesicht, das {er|sie} kennt, ohne es zu kennen.',opts);
  if(f.wiegenlied&&r===0){f.livia=1;
    await Nar('Kael singt. Die Stimme bricht beim ersten Ton, aber {er|sie} singt weiter.');
    await K(LIED);
    await Nar('Die Mondlose summt mit. Der Schatten fällt von ihr wie ein nasser Mantel. Darunter ist eine Frau mit grauen Augen.');
    await say('Livia','Mein Licht... Du hast es nicht vergessen.');
    await say('Livia','Die Toten haben mich nicht aus Hass geholt. Ich war die Letzte, die für sie gesungen hat. Sie wollten nur, dass das Lied nicht aufhört.');
    if(S.flags.magnus)await say('Feldherr Magnus','Livia. Verzeih mir. Ich habe nicht hingesehen. Zwanzig Jahre lang nicht.');
    await ipNachMondlose();
    await k7MondEnde(true);
    await say('Livia','Bring sie nach Hause, mein Kind. Alle, um die keiner weint. Dann kann ich auch gehen.');
    if(typeof waFinale==='function')await waFinale(true);
    await Nar('Livia legt Kael die Hand an die Wange. Sie ist kalt, und dann warm. Dann ist sie fort, und mit ihr die Toten. Sie gehen nicht. Sie gehen heim.');
  }else{f.livia=2;
    await Nar('Kaels Klinge fährt herab. Die Mondlose schreit nicht. Sie summt, bis zuletzt.');
    await Nar('Die Schatten hinter ihr zerfallen. Sie gehen nicht heim. Sie sind einfach fort.');
    await k7MondEnde(false);
    if(typeof waFinale==='function')await waFinale(false);
    if(S.flags.magnus)await say('Feldherr Magnus','...Jetzt habe ich sie zweimal verloren.');
    await ipNachMondlose();
  }
  save();
}
async function endeLivia(art){
  const w=S.flags.livia;
  if(w===1)await Nar(art==='wandel'?'Die neuen Siegel zeigten nicht nur die Wahrheit. In jeder Mittwinternacht zeigen sie für einen Atemzug die, um die keiner weint, damit jemand an sie denkt.':'Seit jener Nacht gibt es in den Grenzlanden keine echten Schatten mehr. Wer stirbt, bekommt einen Namen auf einem Stein. Kael besteht darauf.');
  if(w===1)await Nar('Nur die alten Kinder der Nacht blieben. Bei Vollmond heulte es noch immer am Hain, und in Aurenhall gab es Fenster, hinter denen nie eine Kerze brannte.');
}

/* ---------- Zielhilfe für die neuen Pflichtschritte ---------- */
const TREPPE={'Ziel: Die Spitze des Sternenturms am Bergpass':'Ziel: Die Spitze des Sternenturms am Bergpass – Treppe nach oben','Ziel: Sternenturm am Bergpass, Etage 5':'Ziel: Sternenturm am Bergpass, Etage 5 – Treppe nach oben'};
function turmZiel(t){
  if(S.map!=='turm')return{map:'pass',id:'turmtor',t};
  const n=tfl(),T=TF[n];
  if(!S.flags['tw'+n])return{map:'turm',id:T.boss?'tb'+n:T.foe?'tf'+n:null,t};
  return{map:'turm',x:9,y:1,t:TREPPE[t]||t};
}
function mutterZiel(){
  const f=S.flags;
  if(f.route&&!f.aurelBoss){
    if(!f.livGrab)return S.map==='grab'?{map:'grab',id:f.huegelkoenig?'livgrab':'huegelkoenig',t:'Ziel: Grab sieben in den Hügelgräbern'}:{map:'grab',t:'Ziel: Grab sieben in den Hügelgräbern bei Weidenau'};
    if(!f.turmTop)return turmZiel('Ziel: Die Spitze des Sternenturms am Bergpass');
    return null;
  }
  if(f.hexe&&!ch3Open()&&(f.bericht3||f.gift2)&&f.archiv&&f.koloss){
    if(!mineOk())return S.map==='mine'?{map:'mine',id:!f.mineLeute?'mleute':!f.mineLied?'mlied':'minenwyrm',t:'Ziel: In der Mine nach dem Rechten sehen'}:{map:'mine',t:'Ziel: Die Mine am Grenzweg – Eingang im Norden'};
    if(!turm5Ok())return turmZiel('Ziel: Sternenturm am Bergpass, Etage 5');
  }
  return null;
}

/* ---------- Figuren auf den Karten ---------- */
function mutterEnts(){
  const a=[],f=S.flags;
  if(S.map==='mine'){a.push({id:'mleute',x:5,y:12,lager:1,talk:mineLeute});if(!f.mineLied)a.push({id:'mlied',x:15,y:11,look:'fluechtling',shadow:true,talk:mineLied})}
  if(S.map==='grab')a.push({id:'livgrab',x:13,y:10,spot:1,talk:livGrab});
  return a;
}

/* ---------- Tagebuch ---------- */
TB.push(
 {k:'mine',w:f=>f.mineLeute,n:'Die Mine',t:[
  'In der Mine lagen Schatten unter Decken. Ein gefälschtes Buch behauptet, der Orden hätte Bergleute eingemauert. Die Dämmerung lügt geschickt.',
  'In der Mine stand im Förderbuch: Mondsilber für dreihundert Siegel. Und darunter: Sie haben uns eingemauert. Ich habe die Seite herausgerissen. Ich weiß nicht, warum.',
  'Die Bergleute wurden eingemauert, weil sie Wurzeln an der Tür hatten. Mit dem Erz, das sie geschlagen haben, wurde mein Siegel geweiht.']},
 {k:'lied',w:f=>f.wiegenlied,n:'Das Wiegenlied',t:[
  'Schlaf, mein Licht, die Nacht ist lang. Ich weiß nicht, woher ich das kenne. Es geht mir nicht aus dem Kopf.']},
 {k:'livgrab',w:f=>f.livGrab,n:'Grab sieben',t:[
  'Meine Mutter hieß Livia. Ihr Grab ist leer und von innen aufgerissen. Mein Vater hat einen Stein gesetzt, damit er nicht suchen muss.']},
 {k:'mondlose',w:f=>f.mondlose,n:'Die Mondlose',t:[
  'Ich habe meine Mutter gefunden. Sie war die Herrin der Schatten, und sie hat nur nach mir gesucht.']}
);

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
 "Ein Lied. Er hat es nur einmal gesungen. Warum kann ich es noch?":"A song. He only sang it once. Why do I still know it?",
 "Die Schatten summen mein Wiegenlied. Woher kennen sie es?":"The shadows are humming my lullaby. How do they know it?",
 "Erz für dreihundert Siegel. Neu geweiht. Auf Befehl meines... auf Befehl des Feldherrn.":"Ore for three hundred seals. Reconsecrated. By order of my... by order of the Marshal.",
 "Die Bergleute waren keine Schatten. Sie haben gesungen, bis sie nicht mehr konnten.":"The miners weren't shadows. They sang until they couldn't any more.",
 "Das erste Siegel zeigte nur die Toten. Nicht die Lebenden.":"The first seal showed only the dead. Not the living.",
 "Eine Mutter, die in der Nacht weint. Warum tut mir das weh?":"A mother weeping in the night. Why does that hurt me?",
 "Ein Schatten, der Menschen vor Schatten schützt.":"A shadow protecting people from shadows.",
 "Schlaf, mein Licht, die Nacht ist lang. Ich halt dich fest, bis zum Morgengesang.":"Sleep, my light, the night is long. I'll hold you close till the morning song.",
 "Bevor die Erinnerung verblasst, beugt sich der Mann im roten Mantel über Kael. Er summt. Leise, fast falsch.":"Before the memory fades, the man in the red cloak bends over Kael. He hums. Quietly, almost off-key.",
 "Das hat deine Mutter gesungen. Jeden Abend, bevor du geboren warst. ...Vergiss es. Ein Ritter braucht keine Lieder.":"Your mother used to sing that. Every evening, before you were born. ...Forget it. A knight has no need of songs.",
 "Als der letzte Schatten zu Rauch zerfällt, summt er. Eine Melodie, ganz leise.":"As the last shadow crumbles into smoke, it hums. A melody, very quietly.",
 "...Das ist das Lied. Das Lied aus dem Hof hinter der Kaserne.":"...That's the song. The song from the yard behind the barracks.",
 "*legt die Ohren an und winselt*":"*flattens his ears and whimpers*",
 "Wisst Ihr, zu wem wir beten, Ritter? Zur Mondlosen. Zur Mutter der Nacht.":"Do you know whom we pray to, knight? To the Moonless One. The Mother of the Night.",
 "Sie war einmal eine Frau. Dann nahm man ihr das Kind. Jetzt weint sie für jeden, um den keiner weint. Und die Toten folgen ihr.":"She was a woman once. Then they took her child. Now she weeps for everyone no one weeps for. And the dead follow her.",
 "Manchmal, in klaren Nächten, singt sie. Ein Wiegenlied. Für ein Kind, das sie nie wiedersah.":"Sometimes, on clear nights, she sings. A lullaby. For a child she never saw again.",
 "Die Bergleute liegen still da. Kael hat ihnen die Decken über das Gesicht gezogen.":"The miners lie still. Kael has drawn the blankets over their faces.",
 "Ein verlassenes Lager der Bergleute. Schlafsäcke, ein kalter Kessel, ein aufgeschlagenes Förderbuch.":"An abandoned miners' camp. Bedrolls, a cold pot, an open output ledger.",
 "Unter den Decken liegen dunkle Gestalten. Das Siegel zeigt Schatten.":"Dark shapes lie under the blankets. The seal shows shadows.",
 "Unter den Decken liegen Bergleute. Sie sind verhungert, vor vielen Jahren.":"Miners lie under the blankets. They starved, many years ago.",
 "Im Förderbuch steht: „Mondsilber für dreihundert Siegel. Zur Neuweihe nach Aurenhall. Auf Befehl von Feldherr Magnus.“":"The ledger reads: “Moonsilver for three hundred seals. For reconsecration in Aurenhall. By order of Marshal Magnus.”",
 "Darunter, in krakeliger Schrift: „Der Orden hat den Stollen zugemauert. Mit uns drin. Wir haben Kreiszeichen an der Tür.“":"Below, in shaky writing: “The Order walled up the tunnel. With us inside. We have Circle signs on our door.”",
 "Kael... sie haben sie eingemauert. Weil sie Wurzeln an der Tür hatten.":"Kael... they walled them in. Because they had roots on their door.",
 "Das ist eine Fälschung. Das muss eine Fälschung sein.":"That's a forgery. It has to be a forgery.",
 "Hier ist es still geworden.":"It has gone quiet here.",
 "Im hinteren Stollen sitzt eine blasse Gestalt aus Nebel. Ein Bergmann, oder was von ihm übrig ist. Er summt.":"In the back tunnel sits a pale figure of mist. A miner, or what's left of one. He is humming.",
 "Bergmann":"Miner","Schlaf, mein Licht... die Nacht ist lang...":"Sleep, my light... the night is long...",
 "Das Lied. Woher kennst du das Lied?":"That song. Where do you know that song from?",
 "Diese Melodie... ich kenne sie nicht. Aber sie tut weh.":"That melody... I don't know it. But it hurts.",
 "Die Dame im Dunkeln singt es. Für uns, die keiner sucht. Sie sagt, sie sucht ihr Kind.":"The lady in the dark sings it. For us, the ones nobody looks for. She says she's looking for her child.",
 "Der Bergmann lächelt und löst sich auf. Zurück bleibt nur der Geruch von kaltem Stein.":"The miner smiles and fades away. All that remains is the smell of cold stone.",
 "*schnuppert an der Stelle und knurrt nicht*":"*sniffs the spot and doesn't growl*",
 "Hinter dem Koloss steht eine Steintafel. Die Schrift ist alt, älter als der Orden.":"Behind the colossus stands a stone tablet. The writing is old, older than the Order.",
 "„Hier schmiedeten wir das erste Siegel. Es zeigt die, um die keiner weint, damit wir sie heimführen können. Es zeigt keinen Lebenden. Niemals.“":"“Here we forged the first seal. It shows those no one weeps for, so that we may lead them home. It shows no living soul. Never.”",
 "Keinen Lebenden... Dann zeigt meines etwas anderes.":"No living soul... Then mine shows something else.",
 "Unter der Turmspitze liegt eine Schmiede, kalt seit Jahrhunderten. Auf dem Amboss liegt ein Siegel aus mattem Silber.":"Beneath the tower's peak lies a forge, cold for centuries. On the anvil rests a seal of dull silver.",
 "In den Rand ist ein Satz geritzt: „Wer das Lied einer Mutter singt, dem folgen die Unbetrauerten heim.“":"A line is scratched into its rim: “Whoever sings a mother's song, the unmourned will follow home.”",
 "Das Lied. Das Wiegenlied. Es geht um sie. Um meine Mutter.":"The song. The lullaby. It's about her. About my mother.",
 "Ein Lied einer Mutter... Ich kenne keins.":"A mother's song... I don't know any.",
 "Am Morgen blättert Kael im Landbuch. Zwischen den Seiten über Weidenau steckt ein Blatt, das nicht dazugehört.":"In the morning Kael leafs through the land register. Between the pages on Weidenau is a sheet that doesn't belong.",
 "„Hügelgräber bei Weidenau, Grab sieben: Livia, Gemahlin des Feldherrn Magnus. Möge das Licht sie nie wiederfinden.“":"“Barrow Hills near Weidenau, grave seven: Livia, wife of Marshal Magnus. May the Light never find her again.”",
 "Livia... Gemahlin des Feldherrn. Meines Vaters.":"Livia... wife of the Marshal. My father.",
 "Ich wusste nicht, wie sie hieß. Magnus hat nie von ihr gesprochen. Nur nachts, im Schlaf.":"I never knew her name. Magnus never spoke of her. Only at night, in his sleep.",
 "Nie wiederfinden? Wer schreibt so etwas auf ein Grab?":"Never find her again? Who writes that on a grave?",
 "Bevor ich vor Aurelian stehe, will ich dieses Grab sehen. Danach den Sternenturm. Oben soll es Antworten geben.":"Before I face Aurelian, I want to see that grave. Then the Star Tower. They say there are answers at the top.",
 "Kael bleibt vor der Kathedrale stehen.":"Kael stops in front of the cathedral.",
 "Noch nicht. Erst das Grab in den Hügelgräbern bei Weidenau.":"Not yet. First the grave in the Barrow Hills near Weidenau.",
 "Noch nicht. Erst die Spitze des Sternenturms am Bergpass.":"Not yet. First the top of the Star Tower on the mountain pass.",
 "Das leere Grab. Raureif liegt darauf, mitten im Sommer.":"The empty grave. Frost lies on it, in the middle of summer.",
 "Ein alter Grabstein. Die Schrift ist von Moos überwachsen.":"An old gravestone. The writing is overgrown with moss.",
 "Grab sieben. Der Hügelkönig auf dem großen Grabhügel lässt euch nicht aus den Augen.":"Grave seven. The Barrow King on the great mound doesn't take his eyes off you.",
 "Erst er. Dann das Grab.":"Him first. Then the grave.",
 "Grab sieben. Die Inschrift ist neu, kaum zwanzig Jahre alt: „Livia. Möge das Licht sie nie wiederfinden.“":"Grave seven. The inscription is new, barely twenty years old: “Livia. May the Light never find her again.”",
 "Die Erde ist aufgerissen. Von innen. Der Sarg ist leer, und auf dem Holz liegt Raureif.":"The earth is torn open. From the inside. The coffin is empty, and frost lies on the wood.",
 "In einer Ecke liegt ein Wiegentuch, steif gefroren. Ein Name ist hineingestickt: Kael.":"In one corner lies a cradle cloth, frozen stiff. A name is stitched into it: Kael.",
 "Mein Tuch. Magnus hat es mit begraben. Und sie hat es hier gefunden.":"My cloth. Magnus buried it with the coffin. And this is where she found it.",
 "Sie kam in ihr eigenes Grab und dachte, es ist meins. Seitdem sucht sie mich unter jedem Stein.":"She came into her own grave and thought it was mine. She has been looking for me under every stone since.",
 "Er hat ein Grab für jemanden gebaut, der nicht tot ist. Damit er nicht suchen muss.":"He built a grave for someone who isn't dead. So he wouldn't have to search.",
 "Kael. Hörst du das?":"Kael. Do you hear that?",
 "Aus dem Boden steigt ein Summen. Das Wiegenlied. Dann eine Stimme, kalt und sehr nah.":"A hum rises from the ground. The lullaby. Then a voice, cold and very close.",
 "Stimme aus der Erde":"Voice from the Earth",
 "Mein Licht... Bist du gekommen? Ich habe so lange gesucht.":"My light... Have you come? I've searched for so long.",
 "*steht ganz still und wedelt einmal, unsicher*":"*stands very still and wags once, unsure*",
 "...Mutter?":"...Mother?","Die Stimme verstummt. Der Raureif schmilzt nicht.":"The voice falls silent. The frost doesn't melt.",
 "Deine Mutter hieß Livia. Drei Tage nach deiner Geburt hat die Nacht sie geholt. Aus unserem Bett, durch ein verschlossenes Fenster.":"Your mother's name was Livia. Three days after you were born, the night took her. From our bed, through a locked window.",
 "Ein Jahr später kam sie zurück. Als Schatten. Hundert Tote liefen hinter ihr her, und sie rief mit deiner Stimme nach mir.":"A year later she came back. As a shadow. A hundred dead walked behind her, and she called for me with your voice.",
 "Von da an sah ich überall Schatten. Aurelian besaß schon ein paar Siegel, die jeden Feind so zeigten. Ich ließ dreihundert weitere weihen. Für meine Ritter, sagte ich.":"From then on I saw shadows everywhere. Aurelian already had a few seals that showed every enemy that way. I had three hundred more consecrated. For my knights, I said.",
 "Du hast ihr ein Grab gebaut. Ein leeres.":"You built her a grave. An empty one.",
 "Ich habe dich fortgegeben, damit du sie nie siehst. Damit du nie weißt, was ich weiß.":"I gave you away so you would never see her. So you would never know what I know.",
 "Die Mondlose":"The Moonless One","Livia, die Mondlose":"Livia, the Moonless One","Livia":"Livia",
 "*Ein Wiegenlied, rückwärts gesungen*":"*A lullaby, sung backwards*","Mein Licht... warum trägst du {ein Schwert|eine Sense}?":"My light... why do you carry a {sword|scythe}?","*Hundert Stimmen weinen mit ihr*":"*A hundred voices weep with her*",
 "Die Herrin der echten Schatten. Wo sie geht, folgen ihr die Toten, um die keiner weint.":"Mistress of the real shadows. Wherever she goes, the dead no one weeps for follow her.",
 "Livia, Kaels Mutter. Man nahm ihr das Kind, und ihre Trauer wurde größer als die Nacht.":"Livia, Kael's mother. They took her child, and her grief grew larger than the night.",
 "Die Schatten um sie werden dichter. Das Wiegenlied wird lauter.":"The shadows around her thicken. The lullaby grows louder.",
 "Ich habe dich gesucht. In jedem Grab. In jedem Dorf, das sie geleert haben.":"I searched for you. In every grave. In every village they emptied.",
 "Mein Licht... sing mit mir. Nur einmal.":"My light... sing with me. Just once.",
 "Das große Siegel auf dem Altar reißt mit einem hellen Ton. Alle Kerzen der Kathedrale gehen gleichzeitig aus.":"The great seal on the altar cracks with a bright note. Every candle in the cathedral goes out at once.",
 "In der Dunkelheit wird es kalt. Raureif kriecht über den Marmor. Und jemand summt.":"In the darkness it turns cold. Frost creeps across the marble. And someone is humming.",
 "Sie kommt! Die Mutter der Nacht! Endlich!":"She's coming! The Mother of the Night! At last!",
 "Zwischen den Säulen steht eine Frau aus Schatten. Hinter ihr, so weit das Auge reicht, die Toten, um die keiner weint.":"Between the pillars stands a woman made of shadow. Behind her, as far as the eye can see, the dead no one weeps for.",
 "Livia...":"Livia...",
 "Mein Licht. Du bist groß geworden. Komm zu mir. Ich bringe dich dorthin, wo keiner mehr Siegel trägt.":"My light. You've grown. Come to me. I'll take you where no one wears a seal any more.",
 "Nox knurrt bei jedem echten Schatten. Bei ihr nicht.":"Nox growls at every real shadow. Not at her.",
 "*legt sich vor ihre Füße*":"*lies down at her feet*",
 "Du bist meine Mutter. Und du willst, dass alle Lebenden zu Schatten werden.":"You're my mother. And you want every living soul to become a shadow.",
 "Ich will, dass keiner mehr vergessen wird. Wenn die Lebenden vergessen, nehme ich sie eben mit.":"I want no one to be forgotten any more. If the living forget, I'll simply take them with me.",
 "Zwischen den Säulen steht eine Frau aus Schatten. Hinter ihr, so weit das Auge reicht, die Toten. Ganz vorn stehen die aus Weidenau. Kael kennt ihre Namen.":"Between the pillars stands a woman made of shadow. Behind her, as far as the eye can see, stand the dead. Those from Weidenau are at the very front. Kael knows their names.",
 "Kael. Hinter ihr sind die Toten von Kessel. Und von Weidenau. Ihre Namen haben sie wieder. Nur den Weg heim hat ihnen noch keiner gezeigt.":"Kael. Behind her are the dead of Kessel. And of Weidenau. They have their names back. But no one has shown them the way home yet.",
 "Kael. Hinter ihr sind die Toten von Kessel. Und von Weidenau. Sie wollen nicht kämpfen. Sie wollen heim.":"Kael. Behind her are the dead of Kessel. And of Weidenau. They don't want to fight. They want to go home.",
 "Wiegenlied":"Lullaby","Ganzer Kampf":"Whole battle","Kael singt":"Kael sings","Kaela singt":"Kaela sings","Kael singt das Lied {seiner|ihrer} Mutter. Jeder Vers wirkt anders.":"Kael sings {his|her} mother's song. Each verse has a different effect.",
 "Schlaf, mein Licht, die Nacht ist lang...":"Sleep, my light, the night is long...","Ich halt dich fest...":"I'll hold you tight...","...bis zum Morgengesang.":"...until the morning song.",
 "Die Mondlose hält inne. Sie kennt diese Stimme.":"The Moonless One falters. She knows this voice.","Die Toten hinter ihr summen mit. Ihre Schatten gehorchen ihr nicht mehr.":"The dead behind her hum along. Her shadows no longer obey her.",
 "Das Lied wärmt die ganze Gruppe.":"The song warms the whole party.","Die Mondlose lauscht. Sie greift nicht an.":"The Moonless One listens. She does not attack.",
 "Die Mondlose erhebt sich! Kael kennt ihr Lied.":"The Moonless One rises! Kael knows her song.",
 "Ihre Lippen bewegen sich noch. Sie hat das Lied mitgesungen, bis zum letzten Wort.":"Her lips are still moving. She sang along, right to the last word.",
 "Die Mondlose erhebt sich!":"The Moonless One rises!",
 "Die Mondlose sinkt auf die Knie. Die Schatten hinter ihr flackern wie Kerzen im Wind.":"The Moonless One sinks to her knees. The shadows behind her flicker like candles in the wind.",
 "Das Wiegenlied singen":"Sing the lullaby","Zuschlagen":"Strike",
 "Sie sieht Kael an. Unter dem Schatten ist ein Gesicht, das {er|sie} kennt, ohne es zu kennen.":"She looks at Kael. Beneath the shadow is a face {he|she} knows without knowing it.",
 "Kael singt. Die Stimme bricht beim ersten Ton, aber {er|sie} singt weiter.":"Kael sings. {His|Her} voice breaks on the first note, but {he|she} keeps singing.",
 "Die Mondlose summt mit. Der Schatten fällt von ihr wie ein nasser Mantel. Darunter ist eine Frau mit grauen Augen.":"The Moonless One hums along. The shadow falls from her like a wet cloak. Beneath it is a woman with grey eyes.",
 "Mein Licht... Du hast es nicht vergessen.":"My light... You didn't forget.",
 "Livia. Verzeih mir. Ich habe nicht hingesehen. Zwanzig Jahre lang nicht.":"Livia. Forgive me. I didn't look. Not for twenty years.",
 "Bring sie nach Hause, mein Kind. Alle, um die keiner weint. Dann kann ich auch gehen.":"Bring them home, my child. Everyone no one weeps for. Then I can go too.",
 "Livia legt Kael die Hand an die Wange. Sie ist kalt, und dann warm. Dann ist sie fort, und mit ihr die Toten. Sie gehen nicht. Sie gehen heim.":"Livia lays a hand on Kael's cheek. It is cold, and then warm. Then she is gone, and the dead with her. They don't leave. They go home.",
 "Kaels Klinge fährt herab. Die Mondlose schreit nicht. Sie summt, bis zuletzt.":"Kael's blade comes down. The Moonless One doesn't scream. She hums, to the very end.",
 "Die Schatten hinter ihr zerfallen. Sie gehen nicht heim. Sie sind einfach fort.":"The shadows behind her crumble. They don't go home. They are simply gone.",
 "...Jetzt habe ich sie zweimal verloren.":"...Now I've lost her twice.",
 "Die neuen Siegel zeigten nicht nur die Wahrheit. In jeder Mittwinternacht zeigen sie für einen Atemzug die, um die keiner weint, damit jemand an sie denkt.":"The new seals showed more than the truth. Every midwinter night, for one breath, they show those no one weeps for, so that someone remembers them.",
 "Seit jener Nacht gibt es in den Grenzlanden keine echten Schatten mehr. Wer stirbt, bekommt einen Namen auf einem Stein. Kael besteht darauf.":"Since that night there have been no real shadows in the borderlands. Whoever dies gets a name on a stone. Kael insists on it.",
 "Die echten Schatten kamen nie wieder. Aber in klaren Nächten summt der Wind über den Hügelgräbern ein Lied, und Kael kann nicht schlafen.":"The real shadows never came back. But on clear nights the wind over the Barrow Hills hums a song, and Kael can't sleep.",
 "Ziel: Grab sieben in den Hügelgräbern":"Goal: Grave seven in the Barrow Hills","Ziel: Grab sieben in den Hügelgräbern bei Weidenau":"Goal: Grave seven in the Barrow Hills near Weidenau",
 "Ziel: Die Spitze des Sternenturms am Bergpass":"Goal: The top of the Star Tower on the mountain pass","Ziel: Die Spitze des Sternenturms am Bergpass – Treppe nach oben":"Goal: The top of the Star Tower on the mountain pass – stairs up",
 "Ziel: In der Mine nach dem Rechten sehen":"Goal: Find out what's wrong in the mine","Ziel: Die Mine am Grenzweg – Eingang im Norden":"Goal: The mine off the Border Road – entrance in the north",
 "Ziel: Sternenturm am Bergpass, Etage 5":"Goal: Star Tower on the mountain pass, floor 5","Ziel: Sternenturm am Bergpass, Etage 5 – Treppe nach oben":"Goal: Star Tower on the mountain pass, floor 5 – stairs up",
 "Aurelians Befehl: Die Mine am Grenzweg liefert kein Mondsilber mehr. Sieh nach, was dort haust.":"Aurelian's orders: the mine off the Border Road has stopped delivering moonsilver. Go and see what lives down there.",
 "Dichter Nebel. Im Landbuch steht: Den Weg zur alten Höhle zeigt nur der Sternenturm. Etage fünf, die Steintafel.":"Thick fog. The land register says: only the Star Tower shows the way to the old cave. Floor five, the stone tablet.",
 "Die Mine am Grenzweg liefert kein Mondsilber mehr. Ohne Silber keine neuen Siegel. Sieh nach, was dort unten haust.":"The mine off the Border Road has stopped delivering moonsilver. No silver, no new seals. Go and see what lives down there.",
 "Und vom Sternenturm am Pass aus sieht man den Weg in die Klamm. Steig bis zur fünften Etage. Dort steht eine Tafel, die den Weg beschreibt.":"And from the Star Tower on the pass you can see the way into the gorge. Climb to the fifth floor. There's a tablet there that describes the way.",
 "Sieh in der Mine am Grenzweg nach, was dort haust (Eingang im Norden).":"Find out what lives in the mine off the Border Road (entrance in the north).",
 "Steig im Sternenturm am Bergpass bis zur fünften Etage und lies die Steintafel.":"Climb the Star Tower on the mountain pass to the fifth floor and read the stone tablet.",
 "Finde Grab sieben in den Hügelgräbern bei Weidenau (Eingang im Norden des Dorfs).":"Find grave seven in the Barrow Hills near Weidenau (entrance north of the village).",
 "Steig auf die Spitze des Sternenturms am Bergpass.":"Climb to the top of the Star Tower on the mountain pass.",
 "Nachts summen die Schatten in den Bergen ein Lied. Kael summt mit. {Er|Sie} weiß nicht, warum, und {er|sie} hört nie damit auf.":"At night the shadows in the mountains hum a song. Kael hums along. {He|She} doesn't know why, and {he|she} never stops.",
 "Im Winter zog Kael gegen die Herrin der echten Schatten und erschlug sie. Sie summte ein Lied, bis zuletzt. Kael hörte nicht hin.":"In winter Kael rode against the mistress of the real shadows and slew her. She hummed a song to the very end. Kael didn't listen.",
 "Die Mine":"The Mine","Das Wiegenlied":"The Lullaby","Grab sieben":"Grave Seven",
 "In der Mine lagen Schatten unter Decken. Ein gefälschtes Buch behauptet, der Orden hätte Bergleute eingemauert. Die Dämmerung lügt geschickt.":"In the mine, shadows lay under blankets. A forged book claims the Order walled miners in. The Dusk lies cleverly.",
 "In der Mine stand im Förderbuch: Mondsilber für dreihundert Siegel. Und darunter: Sie haben uns eingemauert. Ich habe die Seite herausgerissen. Ich weiß nicht, warum.":"The mine's ledger said: moonsilver for three hundred seals. And below: they walled us in. I tore out the page. I don't know why.",
 "Die Bergleute wurden eingemauert, weil sie Wurzeln an der Tür hatten. Mit dem Erz, das sie geschlagen haben, wurde mein Siegel geweiht.":"The miners were walled in because they had roots on their door. My seal was consecrated with the ore they dug.",
 "Schlaf, mein Licht, die Nacht ist lang. Ich weiß nicht, woher ich das kenne. Es geht mir nicht aus dem Kopf.":"Sleep, my light, the night is long. I don't know where I know it from. I can't get it out of my head.",
 "Meine Mutter hieß Livia. Ihr Grab ist leer und von innen aufgerissen. Mein Vater hat einen Stein gesetzt, damit er nicht suchen muss.":"My mother's name was Livia. Her grave is empty and torn open from the inside. My father set a stone so he wouldn't have to search.",
 "Ich habe meine Mutter gefunden. Sie war die Herrin der Schatten, und sie hat nur nach mir gesucht.":"I found my mother. She was the mistress of the shadows, and all she did was search for me."
});
