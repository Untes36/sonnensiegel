// Sunseal · Rhovan, der Werwolf vom Waldrand: Wiedersehen am Hain, Kampf, Kaels Wahl und die Jagd des Rudels
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach waechter.js, vor monsterbuch.js und start.js).
/* Lore: Er ist der letzte Hainwächter des Alten Kreises (herkunft.js). Der Kreis schickte die Hainwächter fort und schlug ihre Namen aus dem Stein.
   Darum glaubt er nicht an Treue. Bei den Angeboten (nachtwesen.js, noxwolf.js) sagt er über Nox: „Er ist nur geblieben.“
   Ab Kapitel 3, frühestens zwei Nächte nach der letzten Begegnung, steht er nachts am Hain im Nebelwald. Kael widerspricht ihm, es kommt zum Kampf.
   S.flags: rwDa er wartet am Hain, waKampf_rhovan besiegt, Wahl noch offen
     wa_rhovan 1 verschont, er ist jetzt Wächter (Kampf in waechterkampf.js, Bild in waechterbilder.js), 2 getötet, sein Rudel jagt Kael
     rwN Anzahl besiegter Jäger, rwNacht letzte Nacht mit einem Angriff
   S.rw {n,z,w}: Nacht, Schritte bis zum nächsten Ereignis, w=1 Kael wurde schon gewarnt */

const RW_AB_KAPITEL=3,RW_RUHE=2;
const rwTot=()=>!!S&&S.flags.wa_rhovan===2;
const rwFrei=()=>waNormal()&&!S.flags.endA&&!(S.flags.endB&&!S.flags.route);
const rwBereit=()=>rwFrei()&&!waSt('rhovan')&&S.chap>=RW_AB_KAPITEL&&has('wolf')&&S.flags.wolfAngN!=null;
const rwWartet=()=>rwBereit()&&!!S.flags.rwDa;

/* ---------- Texte ---------- */
AU_OHNE.add('Rhovan');AU_BLEIBT.add('wa_rhovan');PORT.Rhovan='rhovan';
const rwSiegel=()=>!!S.seal,rwOhneSiegel=()=>!S.seal,rwTrank=()=>!!S.flags.noxWerwolf,rwNicht=()=>!S.flags.noxWerwolf,rwStein=()=>!!S.flags.hkStein;
szNeu({
 rwTag:[['','Vor den Steinen ist die Erde aufgerissen. Vier Krallen, tiefer als bei jedem Wolf. Die Spur ist von letzter Nacht.','The earth before the stones is torn open. Four claws, deeper than any wolf’s. The tracks are from last night.'],
  ['Nox','*schnuppert und setzt sich hin, als würde er warten*','*sniffs and sits down as if waiting*'],
  ['K','Er kommt nachts. Dann warten wir am Lagerfeuer, bis es dunkel ist.','He comes at night. Then we’ll wait by the campfire until dark.']],
 rwAnfang:[['','Zwischen den Steinen steht der Werwolf. Im Mondlicht ist sein Fell silbern, und er hält einen alten Speer in der Pranke.','The werewolf stands among the stones. In the moonlight his fur is silver, and he holds an old spear in his paw.'],
  ['Werwolf','Ich habe dich gehört, {Kleiner|Kleine}. Dich und den anderen. Er läuft also immer noch neben dir her.','I heard you, little one. You and the other one. So he still runs beside you.'],
  ['K','Du hast gesagt, Nox war nie meiner. Er ist nur geblieben, hast du gesagt.','You said Nox was never mine. You said he simply stayed.',rwTrank],
  ['Werwolf','Er gehört dir nicht. Das weißt du, oder? Er ist nur geblieben.','He doesn’t belong to you. You know that, don’t you? He simply stayed.',rwNicht],
  ['K','Mit dem einen hattest du recht. Er gehört mir nicht. Aber mit dem anderen hast du dich geirrt.','You were right about one thing. He doesn’t belong to me. But you were wrong about the other.'],
  ['Werwolf','Ach ja?','Is that so?'],
  ['K','Du sagst „nur“. Ich habe Nox nie angebunden, keinen einzigen Tag. Er kennt den Wald, und er ist schneller als ich. Er hätte jede Nacht gehen können.','You say “simply.” I never tied Nox up, not for a single day. He knows the forest, and he’s faster than I am. He could have left any night.'],
  ['K','Jeden Morgen ist er noch da. Das ist kein Versehen. Er ist treu, und er ist es aus freien Stücken.','Every morning, he is still there. That’s no accident. He is loyal, and he is loyal of his own free will.'],
  ['Nox','*setzt sich auf Kaels Fuß und sieht den Werwolf an*','*sits down on Kael’s foot and looks at the werewolf*'],
  ['Lyra','Niemand hat ihm das befohlen. Sieh doch hin.','Nobody told him to do that. Just look.',rjHat('lyra')],
  ['Brann','Mir hört er auch nie zu. Der macht nur, was er will. Und er will eben hier sein.','He never listens to me, either. He only does what he wants. And what he wants is to be here.',rjHat('brann')],
  ['Werwolf','Treu. Das waren wir auch. Wir haben diesen Hain bewacht, bei Tag mit dem Speer und bei Nacht mit den Zähnen.','Loyal. So were we. We guarded this grove, by day with the spear and by night with our teeth.'],
  ['Werwolf','Dann bekamen sie Angst vor uns und schickten uns fort. Wer treu ist, hat nur noch nicht gemerkt, dass die Tür zugeht.','Then they grew afraid of us and sent us away. The loyal ones just haven’t noticed the door closing yet.'],
  ['K','Der Stein mit dem Wolfskopf. Das wart ihr.','The stone with the wolf’s head. That was you.',rwStein],
  ['K','Ich mache Nox keine Tür zu.','I won’t close any door on Nox.'],
  ['Werwolf','Das sagt sich leicht. Zeig mir, dass du es wert bist, dass einer bleibt.','Easily said. Show me you are worth staying for.']],
 rwSpaeter:[['Werwolf','Ich habe lange gewartet. Eine Nacht mehr macht nichts.','I have waited a long time. One more night won’t hurt.']],
 rwNochmal:[['Werwolf','Noch einmal? Gut. Der Kleine ist ja auch wieder aufgestanden.','Again? Good. The little one got back up, too.']],
 rwNach:[['','Der Speer fällt ins Gras. Der alte Werwolf sinkt auf ein Knie und atmet schwer.','The spear falls into the grass. The old werewolf sinks to one knee, breathing hard.'],
  ['','Nox geht an Kael vorbei. Er stellt sich vor den Werwolf und dreht sich um. Er knurrt nicht. Er sieht Kael nur an.','Nox walks past Kael. He plants himself in front of the werewolf and turns around. He doesn’t growl. He just looks at Kael.'],
  ['Werwolf','Er stellt sich gegen dich. Für mich. Und du schlägst ihn nicht dafür?','He is standing against you. For me. And you don’t strike him for it?'],
  ['K','Er darf das. Das habe ich doch gesagt.','He’s allowed to. That’s what I’ve been telling you.']],
 rwJa:[['','Kael senkt {das Schwert|die Sense}. Nox wedelt, ein einziges Mal.','Kael lowers the {sword|scythe}. Nox wags his tail, just once.'],
  ['Werwolf','Dann habe ich mich geirrt. Er ist nicht nur geblieben. Er hat dich ausgesucht.','Then I was wrong. He didn’t simply stay. He chose you.'],
  ['Werwolf','Ich hatte einmal einen Namen. Er stand auf dem Stein dort. Rhovan.','I had a name once. It stood on that stone over there. Rhovan.'],
  ['K','Das Licht nennt dich ein Ungeheuer, Rhovan. Es hat wohl nie mit dir geredet.','The Light calls you a monster, Rhovan. I suppose it never talked to you.',rwSiegel],
  ['K','Rhovan. Willst du wieder etwas bewachen?','Rhovan. Do you want something to guard again?',rwOhneSiegel],
  ['Rhovan','Ich habe vergessen, wie es ist, wenn einer meinen Namen sagt. Es ist gut.','I had forgotten what it’s like when someone says my name. It’s good.'],
  ['Rhovan','Für mich brauchst du kein Lied. Heul einfach. Ich komme. Niemand schickt mich, und niemand hält mich. Ich komme, weil ich will.','You need no song for me. Just howl. I will come. No one sends me, and no one holds me. I’ll come because I want to.'],
  ['Nox','*heult*','*howls*'],
  ['Rhovan','Ja, Kleiner. Genau so.','Yes, little one. Just like that.'],
  ['','Rhovan ritzt etwas in den Stein mit dem Wolfskopf. Dann stellt er sich daneben, den Speer in der Hand, und sieht in den Wald hinaus.','Rhovan scratches something into the stone with the wolf’s head. Then he takes his place beside it, spear in hand, and looks out into the forest.']],
 rwNein:[['','Kael schiebt Nox mit dem Knie zur Seite. Nox lässt es geschehen. Er sieht weg.','Kael pushes Nox aside with one knee. Nox lets it happen. He looks away.'],
  ['K','Das Licht kennt keine guten Ungeheuer.','The Light knows no good monsters.',rwSiegel],
  ['K','Du hast Kindern nachts Angst gemacht, so lange ich denken kann. Es reicht.','You’ve frightened children at night for as long as I can remember. It’s enough.',rwOhneSiegel],
  ['Werwolf','Siehst du, Kleiner? Die Tür geht immer zu.','You see, little one? The door always closes.'],
  ['','Der alte Werwolf fällt neben seinen Speer. Nox legt sich zu ihm und bleibt liegen, bis er kalt ist.','The old werewolf falls beside his spear. Nox lies down with him and stays until he is cold.'],
  ['Lyra','Er wartet nicht auf dich, Kael. Lass ihn einen Moment.','He isn’t waiting for you, Kael. Give him a moment.',rjHat('lyra')],
  ['','Dann steht Nox auf und kommt mit. Diesmal geht er hinter Kael und nicht daneben.','Then Nox gets up and comes along. This time he walks behind Kael, not beside {him|her}.'],
  ['','Weit weg heult etwas. Aus der anderen Richtung kommt eine Antwort. Dann noch eine.','Far away, something howls. An answer comes from the other side. Then another.'],
  ['K','Wie viele sind das?','How many are there?']],
 rwRudel1:[['','Aus dem Dunkeln tritt ein Werwolf, größer als alle, die Kael bisher gesehen hat. Er schnuppert.','A werewolf steps out of the dark, larger than any Kael has seen before. It sniffs the air.'],
  ['','Er wittert den Alten an Kaels Händen. Er ist nicht zum Fressen hier.','It smells the old one on Kael’s hands. It hasn’t come to feed.'],
  ['Nox','*stellt sich neben Kael, die Ohren angelegt*','*stands beside Kael, ears flat*'],
  ['K','Sie jagen nicht irgendwen. Sie jagen mich.','They’re not hunting just anyone. They’re hunting me.']]
});
wrEN({
 'Kael stellt sich dem alten Werwolf. Bereit?':'Kael faces the old werewolf. Ready?','Kämpfen':'Fight','Der alte Werwolf hebt den Speer!':'The old werewolf raises his spear!',
 'Ihn verschonen':'Spare him','Ihn töten':'Kill him','Rhovan wacht wieder am Hain':'Rhovan guards the grove once more','Das Rudel hat Kaels Witterung':'The pack has Kael’s scent',
 'Rhovan rufen':'Calling Rhovan',
 'Rhovan steht jetzt unter „Rufen“ bei den Wächtern. Für ihn braucht Kael weder Lied noch Risse im Siegel, ein Heulen genügt.':'Rhovan now appears under “Summon” with the guardians. For him, Kael needs neither a song nor cracks in the seal. A howl is enough.',
 'Er kämpft fünf Runden lang anstelle der Helden und geht dann mit seiner Ultimate „Die letzte Wacht“. In jedem Kampf hört nur ein Wächter auf den Ruf.':'He fights in place of the heroes for five rounds, then leaves with his ultimate, “The Last Watch.” Only one guardian answers the call in each battle.',
 'Das Rudel':'The Pack',
 'Der alte Werwolf war nicht allein. Sein Rudel sucht jetzt Kael. Nachts nimmt immer wieder einer der stärksten Jäger die Spur auf.':'The old werewolf was not alone. Now the pack is looking for Kael. At night, one of its strongest hunters will pick up the trail, again and again.',
 'Hörst du ein Heulen, bleiben dir nur ein paar Schritte. Fliehen kann man vor ihnen nicht. In Städten und Häusern greifen sie nicht an.':'When you hear a howl, you only have a few steps left. There is no running from them in battle. They do not attack in towns and houses.',
 'Zahn des Alten':'Tooth of the Old One',
 'Nachts heult jemand am Hain im Norden des Nebelwalds. Nox spitzt jedes Mal die Ohren.':'At night, someone howls by the grove in the north of the Mistwood. Nox pricks up his ears every time.',
 'Der Stein mit dem Wolfskopf. Unter der Figur steht wieder ein Name, frisch mit einer Kralle eingeritzt: Rhovan.':'The stone with the wolf’s head. There is a name beneath the figure again, freshly scratched with a claw: Rhovan.',
 'Ein Heulen, ganz nah. Sie haben die Spur.':'A howl, very close. They have the trail.',
 'Blutklaue':'Bloodclaw','Bleichfell':'Palefur','Kettenbrecher':'Chainbreaker',
 'Eine Blutklaue hat Kael gefunden!':'A Bloodclaw has found Kael!','Ein Bleichfell hat Kael gefunden!':'A Palefur has found Kael!','Ein Kettenbrecher hat Kael gefunden!':'A Chainbreaker has found Kael!',
 '*Rote Augen, die nicht blinzeln*':'*Red eyes that do not blink*','*Sie leckt sich die Krallen*':'*It licks its claws*','*Ein Knurren, das nur Kael meint*':'*A growl meant only for Kael*',
 '*Es macht kein Geräusch im Laub*':'*It makes no sound in the leaves*','*Kalter Atem in Kaels Nacken*':'*Cold breath on the back of Kael’s neck*','*Es heult, und der Wald wird still*':'*It howls, and the forest falls silent*',
 '*Eine zerrissene Kette schleift über den Boden*':'*A broken chain drags across the ground*','*Er schlägt nach der Sonne auf Kaels Brust*':'*It strikes at the sun on Kael’s chest*','*Eisen klirrt bei jedem Schritt*':'*Iron clinks with every step*',
 'Sie heult. Von irgendwoher antwortet das Rudel.':'It howls. From somewhere, the pack answers.','Das Fell wird weiß wie Reif. Der Atem gefriert.':'Its fur turns white as frost. Its breath freezes.','Er reißt sich das letzte Kettenglied vom Hals.':'It tears the last link of chain from its neck.',
 'Der alte Werwolf stößt den Speer in den Boden. Zwischen den Steinen wird es hell.':'The old werewolf drives his spear into the ground. Light rises among the stones.',
 'Ein alter Werwolf. Der Orden zahlt für sein Fell, aber niemand kommt mit ihm zurück.':'An old werewolf. The Order pays for his pelt, but no one ever returns with it.',
 'Rhovan, der letzte Hainwächter. Sein eigenes Volk schlug seinen Namen aus dem Stein. Er kam trotzdem jede Nacht zurück.':'Rhovan, the last warden of the grove. His own people struck his name from the stone. He still came back every night.',
 'Die schnellsten Jäger des Rudels. Sie töten aus reiner Mordlust.':'The fastest hunters of the pack. They kill out of pure bloodlust.','Blutklauen jagen nur einen. Den, der ihren Ältesten getötet hat.':'Bloodclaws hunt only one person. The one who killed their elder.',
 'Ein weißer Werwolf. Wer ihn hört, ist schon verloren.':'A white werewolf. Those who hear it are already lost.','Bleichfelle tragen die Totenwache des Rudels. Sie trauern so lange, bis sie jemanden finden, der schuld ist.':'Palefurs keep the pack’s vigil for the dead. They grieve until they find someone to blame.',
 'Ein Werwolf, der sogar Eisen zerreißt. Der König hat auf ihn ein Kopfgeld ausgesetzt.':'A werewolf that can tear even iron apart. The King has put a bounty on it.','Kettenbrecher saßen im Zwinger von Aurenhall. Der Alte hat ihnen die Tür aufgemacht.':'Chainbreakers were once locked in the kennels of Aurenhall. The old one opened the door for them.',
 'Der Alte am Hain':'The Old One at the Grove',
 'Der Werwolf hatte unrecht. Nox ist nicht nur geblieben, er will bei mir sein. Ich habe es ihm bewiesen. Dass ein Ungeheuer mir dafür seinen Namen sagt, steht in keinem Buch.':'The werewolf was wrong. Nox didn’t simply stay, he wants to be with me. I proved it to him. No book says that a monster might tell me its name for it.',
 'Rhovan hat den Hain bewacht, bis man ihn fortschickte. Er kommt, wenn ich heule. Nicht weil er muss. Wie Nox.':'Rhovan guarded the grove until they sent him away. He comes when I howl. Not because he has to. Like Nox.',
 'Ich habe den alten Werwolf am Hain getötet. Das Licht verlangt das. Nox geht seitdem hinter mir. Und nachts heult das Rudel.':'I killed the old werewolf at the grove. The Light demands it. Nox has walked behind me ever since. And at night, the pack howls.',
 'Er hat gefragt, warum einer bei mir bleibt. Ich habe ihm die falsche Antwort gegeben. Sein Rudel hat recht, wenn es mich sucht.':'He asked why anyone would stay with me. I gave him the wrong answer. His pack is right to come looking for me.',
 'Am Hain im Nebelwald steht nachts wieder ein Wächter. Im Morgengrauen singt ihm jemand das alte Lied, und er kommt nach Hause.':'At night, a warden once again stands by the grove in the Mistwood. At dawn, someone sings him the old song, and he comes home.',
 'Kael heulte noch einmal am Waldrand. Rhovan antwortete nicht mehr.':'Kael howled once more at the edge of the forest. Rhovan no longer answered.',
 'In manchen Nächten heult ein Rudel vor Kaels Tür. Es hat keine Eile.':'Some nights, a pack howls outside Kael’s door. It is in no hurry.'
});

/* ---------- Rhovan als Gegner ---------- */
LORE.wrhovan=['Ein alter Werwolf. Der Orden zahlt für sein Fell, aber niemand kommt mit ihm zurück.','Rhovan, der letzte Hainwächter. Sein eigenes Volk schlug seinen Namen aus dem Stein. Er kam trotzdem jede Nacht zurück.'];
Object.assign(I18N_D,{'Zeig mir, warum einer bei dir bleibt.':'Show me why anyone stays with you.','Bei Tag mit dem Speer. Bei Nacht mit den Zähnen.':'By day with the spear. By night with the teeth.','Der Kleine sieht zu. Also streng dich an.':'The little one is watching. So make an effort.'});
PHASE.wrhovan=['Der alte Werwolf stößt den Speer in den Boden. Zwischen den Steinen wird es hell.'];
FAEH.wrhovan=[
  {gross:1,n:['Die letzte Wacht','The Last Watch'],a:'alle',m:1.45,fx:'saeule',c:['#a8ccff','#ffffff'],v:['legt den Kopf in den Nacken. Der Mond tritt hinter den Wolken hervor.','throws back his head. The moon steps out from behind the clouds.']},
  {n:['Mondriss','Moon Rend'],a:'hieb',m:.78,mal:2,b:['mark',2],sprung:1,fx:'klaue',c:['#a8ccff']},
  {n:['Speerstoß','Spear Thrust'],a:'hieb',m:1.45,fx:'hieb',c:['#d8e8ff']},
  {n:['Ruf des Hains','Call of the Grove'],a:'alle',m:.74,fx:'klaue',c:['#8ab8ff','#ffffff']}];
EQ.wolfszahn={n:'Zahn des Alten',s:'r',who:['kael','lyra','brann','sigrun','ivette','morla','cassian','wolf','serana','tarek'],atk:9,spd:5};RZ_NO.add('wolfszahn');

/* ---------- Das Wiedersehen ---------- */
async function rwTreffen(){
  const f=S.flags;
  if(!isNight())return sz('rwTag');
  if(!f.waKampf_rhovan){
    if(!f.rwRede){await sz('rwAnfang');f.rwRede=1;save()}else await sz('rwNochmal');
    if(await ask('Kael stellt sich dem alten Werwolf. Bereit?',['Kämpfen','Später'],'Werwolf')!==0)return sz('rwSpaeter');
    if(!await waKampf('rhovan',{intro:'Der alte Werwolf hebt den Speer!'}))return;
    save();
  }
  await sz('rwNach');
  if(await waFrage('Ihn verschonen','Ihn töten')===0){
    await sz('rwJa');f.wa_rhovan=1;delete f.waKampf_rhovan;addRuf('ruf_kreis',1);bes('wrhovan').w=mbMax('wrhovan');sfx('lvl');GL=now+700;
    toast('Rhovan wacht wieder am Hain');
    await info('<h3>Rhovan rufen</h3><p>Rhovan steht jetzt unter „Rufen“ bei den Wächtern. Für ihn braucht Kael weder Lied noch Risse im Siegel, ein Heulen genügt.</p><p>Er kämpft fünf Runden lang anstelle der Helden und geht dann mit seiner Ultimate „Die letzte Wacht“. In jedem Kampf hört nur ein Wächter auf den Ruf.</p>');
  }else{
    await sz('rwNein');f.wa_rhovan=2;delete f.waKampf_rhovan;f.rwNacht=nachtNr();addRuf('ruf_orden',1);
    await gainGear('wolfszahn','Erhalten');toast('Das Rudel hat Kaels Witterung');
    await info('<h3>Das Rudel</h3><p>Der alte Werwolf war nicht allein. Sein Rudel sucht jetzt Kael. Nachts nimmt immer wieder einer der stärksten Jäger die Spur auf.</p><p>Hörst du ein Heulen, bleiben dir nur ein paar Schritte. Fliehen kann man vor ihnen nicht. In Städten und Häusern greifen sie nicht an.</p>');
  }
  save();
}
// Kennt Kael seinen Namen, heißt er auch bei späteren Angeboten so
{const alt=say;say=function(name,...r){return alt(name==='Werwolf'&&S&&waSt('rhovan')===1?'Rhovan':name,...r)}}
{const alt=ask;ask=function(t,o,name,...r){return alt(t,o,name==='Werwolf'&&S&&waSt('rhovan')===1?'Rhovan':name,...r)}}

/* ---------- Am Hain ---------- */
ORT_BILD.rwspur=function(R,x,y){for(let i=0;i<4;i++){const a=x+1+i*4;for(let k=0;k<11;k++){R(a+(k>>2),y+2+k,2,1,'#1e1a16');R(a+(k>>2)+2,y+2+k,1,1,'#6a5a44')}}};
const RW_ORT={map:'wald',x:11,y:3};
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();
  // wartend, oder verschont: dann hält er nachts am Hain Wache
  const wacht=rwFrei()&&waSt('rhovan')===1&&isNight();
  if(S.map!==RW_ORT.map||!(rwWartet()||wacht)||S.x===RW_ORT.x&&S.y===RW_ORT.y)return a;
  const bild={look:'werwolf',bild:waKarte('rhovan',.5)};
  if(wacht)a.push({id:'wa_rhovan',...RW_ORT,...bild,talk:rwWache});
  else a.push({id:'wa_rhovan',...RW_ORT,...(isNight()?bild:{prop:'rwspur',flach:1}),talk:rwTreffen});
  return a}}
szNeu({rwWache1:[['Rhovan','Ruhig heute Nacht. Geh schlafen, {Kleiner|Kleine}. Ich passe auf.','Quiet tonight. Go to sleep, little one. I’m keeping watch.']],
 rwWache2:[['Nox','*legt sich neben Rhovan und gähnt*','*lies down beside Rhovan and yawns*'],['Rhovan','Er darf bleiben, solange er will. Danach kommt er zu dir zurück. Das weiß ich jetzt.','He can stay as long as he likes. Then he’ll go back to you. I know that now.']]});
async function rwWache(){S.rwW=(S.rwW||0)+1;return sz(S.rwW%2&&has('wolf')?'rwWache2':'rwWache1')}
{const alt=fqSide;fqSide=function(){const s=alt();if(rwWartet())s.push(nz('wa_rhovan','Nachts heult jemand am Hain im Norden des Nebelwalds. Nox spitzt jedes Mal die Ohren.',{map:'wald',id:'wa_rhovan'}));return s}}
TB.push({k:'rhovan',w:f=>f.wa_rhovan===1,n:'Der Alte am Hain',t:[
  'Der Werwolf hatte unrecht. Nox ist nicht nur geblieben, er will bei mir sein. Ich habe es ihm bewiesen. Dass ein Ungeheuer mir dafür seinen Namen sagt, steht in keinem Buch.',
  'Rhovan hat den Hain bewacht, bis man ihn fortschickte. Er kommt, wenn ich heule. Nicht weil er muss. Wie Nox.']},
 {k:'rhovantot',w:f=>f.wa_rhovan===2,n:'Der Alte am Hain',t:[
  'Ich habe den alten Werwolf am Hain getötet. Das Licht verlangt das. Nox geht seitdem hinter mir. Und nachts heult das Rudel.',
  'Er hat gefragt, warum einer bei mir bleibt. Ich habe ihm die falsche Antwort gegeben. Sein Rudel hat recht, wenn es mich sucht.']});
{const alt=endeTag;endeTag=async function(art){await alt(art);const s=waSt('rhovan');
  if(s===1)await Nar(art==='licht'?'Kael heulte noch einmal am Waldrand. Rhovan antwortete nicht mehr.':'Am Hain im Nebelwald steht nachts wieder ein Wächter. Im Morgengrauen singt ihm jemand das alte Lied, und er kommt nach Hause.');
  else if(s===2)await Nar('In manchen Nächten heult ein Rudel vor Kaels Tür. Es hat keine Eile.')}}

/* ---------- Die Jäger des Rudels ---------- */
// Drei Arten, immer allein und jedes Mal ein kleiner Bosskampf. Stärker als die Schattenreiter (gemessen mit tests/balance-test.mjs)
Object.assign(LK,{
  rwblut:{mon:'werwolfelite',dog:1,art:'blut',body:'#4a2226',dark:'#1c0a10'},
  rwbleich:{mon:'werwolfelite',dog:1,art:'bleich',body:'#b4c4d4',dark:'#5a6a84',alt:1},
  rwkette:{mon:'werwolfelite',dog:1,art:'kette',body:'#3a3a48',dark:'#14141c'}});
Object.assign(EN,{
  rwblut:{boss:1,real:1,lvS:1,noEsc:1,n:'Blutklaue',tn:'Blutklaue',look:'rwblut',hp:1950,atk:37,def:13,mag:14,spd:18,xp:620,g:260,lines:['*Rote Augen, die nicht blinzeln*','*Sie leckt sich die Krallen*','*Ein Knurren, das nur Kael meint*']},
  rwbleich:{boss:1,real:1,lvS:1,noEsc:1,n:'Bleichfell',tn:'Bleichfell',look:'rwbleich',hp:2100,atk:36,def:14,mag:38,spd:15,xp:620,g:260,lines:['*Es macht kein Geräusch im Laub*','*Kalter Atem in Kaels Nacken*','*Es heult, und der Wald wird still*']},
  rwkette:{boss:1,real:1,lvS:1,noEsc:1,n:'Kettenbrecher',tn:'Kettenbrecher',look:'rwkette',hp:2150,atk:37,def:17,mag:10,spd:11,xp:660,g:300,lines:['*Eine zerrissene Kette schleift über den Boden*','*Er schlägt nach der Sonne auf Kaels Brust*','*Eisen klirrt bei jedem Schritt*']}});
Object.assign(LORE,{
  rwblut:['Die schnellsten Jäger des Rudels. Sie töten aus reiner Mordlust.','Blutklauen jagen nur einen. Den, der ihren Ältesten getötet hat.'],
  rwbleich:['Ein weißer Werwolf. Wer ihn hört, ist schon verloren.','Bleichfelle tragen die Totenwache des Rudels. Sie trauern so lange, bis sie jemanden finden, der schuld ist.'],
  rwkette:['Ein Werwolf, der sogar Eisen zerreißt. Der König hat auf ihn ein Kopfgeld ausgesetzt.','Kettenbrecher saßen im Zwinger von Aurenhall. Der Alte hat ihnen die Tür aufgemacht.']});
Object.assign(PHASE,{rwblut:['Sie heult. Von irgendwoher antwortet das Rudel.'],rwbleich:['Das Fell wird weiß wie Reif. Der Atem gefriert.'],rwkette:['Er reißt sich das letzte Kettenglied vom Hals.']});
Object.assign(BA_FARBE,{rwblut:['#ff4a4a','#3a0610'],rwbleich:['#d8f4ff','#24406a'],rwkette:['#ffb060','#2a1c18']});
Object.assign(BA_BILD,{
  rwblut:{
    // Blutmond über schwarzen Tannen: Die Jägerin ist nur noch ein roter Strich, dann schnappt der Kiefer zu
    async 'Blutjagd'(e,z){
      const A=Array.from({length:12},(_,i)=>[(i*53)%310+4,84+(i*17)%14,i*1.3]);
      ulBuehne(3900,['#0c0206','#4a0a16','#a82a2a'],['#2a0c10','#080204'],(k,a)=>{ulMond(66,34,24,a,['#ff6a5a','#b8242c','#ff2a3a']);baWolken('#1c040a',a*.7,6,22);g.globalAlpha=a;
        for(let i=0;i<16;i++){const x=i*22-8,h=34+(i*31)%30;ulVieleck([[x-11,UL_BODEN+2],[x,UL_BODEN-h],[x+11,UL_BODEN+2]],'#120308')}
        for(const[x,y,p]of A){if(Math.sin(now/420+p)>.9)continue;g.fillStyle='#ff3a4a';g.fillRect(x,y,2,1);g.fillRect(x+4,y,2,1)}});
      boaTon('heul',.8);await baLaden(e,'#ff2a3a',900);
      const lauf=[[z.tx+58,z.ty-30],[z.tx-60,z.ty+4],[z.tx+54,z.ty+8],[z.tx-26,z.ty]];e.run=1;
      for(let i=0;i<4;i++){const[a,b]=eF(e),x0=a+(e.ox||0),y0=b+(e.oy||0)-26,[x,y]=lauf[i],y1=y-26;
        ulBild(520,k=>{const q=ulK(k,0,.3);g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(const[d,c]of[[15,'#7a0818'],[7,'#ff2a3a'],[2,'#ffd8d0']]){g.globalAlpha=(1-k)*.8;g.strokeStyle=c;g.lineWidth=d*(1-k*.6);g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+(x-x0)*q,y0+(y1-y0)*q);g.stroke()}g.restore()});
        e.back=i%2===0&&i>0?1:0;sfx('hit');await baHin(e,x,y,150,EASE.i);if(i<3)ulSchnitt(z.tx,z.ty-18,-.8+i*.8,'#ff5a5a',4,380)}
      e.run=0;e.back=0;e.pose='strike';
      ulBild(900,k=>{const q=EASE.i(ulK(k,0,.3));g.save();g.translate(z.tx-8,0);g.scale(-1,1);ulWolfskopf(0,z.ty-26,1.25,.55*(1-q),k<.5?Math.min(.95,k*9):.95*(1-ulK(k,.5,1)),['#ff7a6a','#5a0c18','#b8202e','#7a1220','#981a2a','#ffe07a']);g.restore()});await sleep(270);
      baEin(z,z.tx,z.ty,'#ff2a3a',['#ff2a3a','#7a0818','#ffb0a0','#2a0408'],18,'#ff9a90');for(const d of[-12,0,12])ulSchnitt(z.tx+d,z.ty-18,2.15,'#ff4a4a',5,600);ulRisse(z.tx,z.ty,1200,'#ff2a3a',10,90);await sleep(950);await baHeim(e,420)}},
  rwbleich:{
    // Ein bleiches Rudel sitzt im Schnee und heult mit. Wo die Klage den Boden trifft, bricht Eis hervor
    async 'Totenklage'(e,z){
      const F=Array.from({length:60},(_,i)=>[(i*67)%330,(i*37)%170,.5+(i%5)*.25]);
      ulBuehne(4200,['#0a1224','#2c4a74','#a8c8e4'],['#c8dcec','#4a6484'],(k,a)=>{ulMond(150,36,26,a,['#ffffff','#c8dcf0','#a8e0ff']);ulBerge('#3a5880',34,.9,a);ulBerge('#24405f',20,2.1,a);
        for(const[x,y,v]of F){g.globalAlpha=a*.85;g.fillStyle='#f4fbff';g.fillRect(Math.round((x+now*.012*v)%330-4),Math.round((y+now*.03*v)%170),v>1?2:1,v>1?2:1)}g.globalAlpha=a});
      ulBild(3400,k=>{const a=ulA(k,.2,.25);g.save();for(let i=0;i<5;i++){const v=[1.05,.85,1.2,.8,1][i],h=Math.sin(now/260+i*1.7)*1.2,F_=P=>P.map(([x,y])=>[26+i*36+x*v,92+(i%2)*7+(y<-24?y-h:y)*v]);
        for(const[c,q,al]of[['#a8e0ff',1,.5],['#1c3250',0,.95]]){g.globalAlpha=a*al;ulVieleck(F_([[-10,0],[-9,-10],[-3,-19],[0,-26],[-2,-32],[3,-29],[6,-33],[13,-41],[14,-37],[10,-30],[7,-22],[9,-13],[9,0],[5,0],[4,-8],[1,0]].map(([x,y])=>[x-q*1.5,y-q])),c);ulVieleck(F_([[-8,0],[-18,-2],[-21,-7],[-13,-6]].map(([x,y])=>[x-q*1.5,y-q])),c)}
        const[[X,Y]]=F_([[6,-31]]);g.globalAlpha=a;g.fillStyle='#8af0ff';g.fillRect(X,Y,1.5,1.5)}g.restore()},1);
      e.pose='cast';ulAura(e,'#c8f0ff',1500);boaTon('heul');await sleep(560);boaTon('heul',.7);
      for(let i=0;i<5;i++)ulBild(1100,k=>{const[x,y]=ulPC(e),r=10+EASE.o(k)*230;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(1-k)*.7;g.strokeStyle=i%2?'#ffffff':'#8ad0ff';g.lineWidth=5*(1-k)+1;g.beginPath();g.arc(x+16,y-24,r,-.75,.95);g.stroke();g.restore()},0,i*210);
      shake(5,1200*spdF());await sleep(1080);
      z.ziele.forEach((m,i)=>{const[x,y]=pF(m);for(const[d,h,s,w]of[[-15,30,-.3,40],[14,34,.3,70],[-6,50,-.1,0],[6,42,.14,20]])ulBild(1500,k=>{const q=EASE.o(ulK(k,0,.12)),H=h*q,b=5+h*.07,X=x+d,Y=y+5;g.save();g.globalAlpha=1-ulK(k,.75,1);ulVieleck([[X-b-1,Y+1],[X+s*H,Y-H-2],[X+b+1,Y+1]],'#24406a');ulVieleck([[X-b,Y],[X+s*H,Y-H],[X+b,Y]],'#8ad0ff');ulVieleck([[X-b,Y],[X+s*H,Y-H],[X-b*.1,Y]],'#e8f8ff');g.restore()},0,i*50+w)});
      await sleep(110);baEin(z,z.mx,z.my,'#c8f0ff',['#ffffff','#a8e0ff','#5a9ad0','#e8f8ff'],15,'#e8f8ff');await sleep(1150);e.pose=null}},
  rwkette:{
    // Hinter ihm der Zwinger mit verbogenen Gittern. Die Kette fesselt das Ziel, reißt, und die Pranke schlägt ein
    async 'Eisenbruch'(e,z){
      ulBuehne(3900,['#0c0808','#3a221a','#8a4a24'],['#4a3a34','#120c0a'],(k,a)=>{for(let i=0;i<20;i++){const x=i*17-6,b=i>7&&i<13?(i<10?-1:1)*(5-Math.abs(i-10))*2.6:0;for(const[d,c]of[[6,'#0c080a'],[3,'#6a6470']]){g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=d;g.beginPath();g.moveTo(x,-10);g.quadraticCurveTo(x+b*2.4,44,x,UL_BODEN+2);g.stroke()}}
        for(const y of[10,82]){g.fillStyle='#0c080a';g.fillRect(-100,y-1,W+200,7);g.fillStyle='#7a7480';g.fillRect(-100,y,W+200,3)}for(const x of[24,W-28])ulFlamme(x,60,9,24,['#a02a10','#ff8a20','#ffe890'],x)});
      await baLaden(e,'#ffb060',750,'wind');
      ulBild(820,k=>{const[x,y]=ulPC(e);g.save();for(let j=0;j<2;j++){const w=k*22+j*Math.PI,r=34+k*20;baKette(x,y-26,x+Math.cos(w)*r*1.5,y-30+Math.sin(w)*r*.45,4,'#c08a50')}g.restore()});sfx('hit');await sleep(720);
      ulBild(1350,k=>{const[x,y]=ulPC(e),q=EASE.o(ulK(k,0,.16)),r=ulK(k,.74,.82);if(k>.95)return;g.save();const X=x+18+(z.tx-x-18)*q,Y=y-12+(z.ty-20-y+12)*q,zit=k>.2&&!r?Math.sin(now/18)*1.5:0;if(!r)baKette(x+18,y-12,X,Y+zit,10*(1-q),'#c08a50');
        if(q>=1){for(const h of[-6,4])for(let i=0;i<9;i++){const w=i/9*6.28,f=1+r*3.5;g.globalAlpha=1-ulK(k,.8,.95);g.fillStyle='#1c1a22';g.fillRect(Math.round(z.tx+Math.cos(w)*13*f)-3,Math.round(z.ty-16+h+Math.sin(w)*4*f)-3,6,5);g.fillStyle=i%2?'#c08a50':'#e0dce4';g.fillRect(Math.round(z.tx+Math.cos(w)*13*f)-2,Math.round(z.ty-16+h+Math.sin(w)*4*f)-2,4,3)}}g.restore()});
      await sleep(420);sfx('no');shake(6,500*spdF());e.run=1;await sleep(180);
      const[a,b]=eF(e),x1=z.tx-26-a,y1=z.ty-b,x0=e.ox||0,y0=e.oy||0;await anim(400,k=>{const q=EASE.i(k);e.ox=x0+(x1-x0)*q;e.oy=y0+(y1-y0)*q-Math.sin(k*Math.PI)*58});e.run=0;e.pose='strike';
      baEin(z,z.tx,z.ty,'#ffb060',['#8a8c98','#d0d4e0','#ffb060','#3a2a22'],21,'#ffe0b0');ulRisse(z.tx,z.ty,1500,'#ff8a30',13,130);baSteinschlag([[z.tx-34,z.ty+6,6,120],[z.tx+30,z.ty+2,7,220],[z.tx-8,z.ty+14,5,320]],800,['#100c0c','#4a4448','#7a7480','#a8a4b0']);
      await sleep(1050);await baHeim(e,440)}}});
Object.assign(FAEH,{
  rwblut:[{gross:1,n:['Blutjagd','Blood Hunt'],a:'hieb',m:2.5,st:['gift',.6,1],sprung:1,fx:'klaue',c:['#ff2a3a'],v:['lässt sich auf alle viere fallen. Rote Augen fixieren ein Ziel.','drops onto all fours. Red eyes lock onto a target.']},
    {n:['Reißende Klauen','Rending Claws'],a:'hieb',m:.72,mal:3,sprung:1,fx:'klaue',c:['#ff6a5a']},
    {n:['Blutrausch','Blood Frenzy'],a:'alle',m:.8,sauge:.4,fx:'klaue',c:['#ff4a3a']}],
  rwbleich:[{gross:1,n:['Totenklage','Dirge'],a:'alle',mag:1,m:1.5,b:['schwach',2],fx:'eis',c:['#ffffff','#a8e0ff'],v:['holt tief Luft. Das Gras ringsum wird weiß.','draws a deep breath. The grass all around turns white.']},
    {n:['Frostfang','Frost Fang'],a:'hieb',m:1.45,sauge:.5,sprung:1,fx:'eis',c:['#c8f4ff']},
    {n:['Weißes Heulen','White Howl'],a:'alle',mag:1,m:.78,st:['blind',.25,2],fx:'welle',c:['#e8f8ff']}],
  rwkette:[{gross:1,n:['Eisenbruch','Iron Break'],a:'hieb',m:2.6,b:['mark',2],fx:'wucht',c:['#ffb060'],v:['wickelt die Kette um die Pranke und holt aus.','wraps the chain around its paw and winds up.']},
    {n:['Kettensturm','Chain Storm'],a:'alle',m:.86,fx:'hieb',c:['#c0c4d0']},
    {n:['Kettenhieb','Chain Lash'],a:'hieb',m:1.5,b:['schwach',2],fx:'wucht',c:['#ffd090']}]});
for(const id of['wrhovan','rwblut','rwbleich','rwkette'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}

// Bild: der Werwolf aus werwolf.js mit anderen Augen, dazu Knochen, Reif oder Ketten
const RW_AUGE={blut:['#ff2a2a','#ffd0c0'],bleich:['#8af0ff','#ffffff'],kette:['#ff9a30','#fff0c0']};
GB_BILD.werwolfelite=function(o,L,pose,fr,sw){
  const von=L.length,[au,hell]=RW_AUGE[o.art];gbWerwolf(o,L,pose,fr,sw);
  for(let i=von;i<L.length;i++){if(L[i][4]==='#ffc21e')L[i][4]=au;else if(L[i][4]==='#fff6c0')L[i][4]=hell}
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),X=st?5:hu?-4:0,Y=(hu?2:0)+q,kn=gbRamp('#e4d8bc','#3a2430','#ffffff'),ei=gbRamp('#7a7e90','#14121e','#f0f4ff'),rf=gbRamp('#d8f0ff','#5a90c0','#ffffff'),ro=gbRamp('#8a1420','#1c0408','#ff8a70');M.ruck(X,Y);
  if(o.art==='blut'){// Knochenplatten auf Schulter und Rücken, frische Narben
    M.v([[31,20],[36,14],[44,15],[46,22],[40,27],[33,26]],kn);for(const[a,b,c,d]of[[33,17,27,8],[39,15,36,4],[44,17,46,8]])M.kette([[a,b,1.9],[c,d,.5]],kn);M.ln(35,20,43,20,kn[1]);M.ln(36,23,42,23,kn[1]);
    for(const[a,b,c,d]of[[46,25,51,33],[43,27,48,35]])M.ln(a,b,c,d,ro[4],1.4);if(!ca)for(const a of[60,64])M.ln(a+(st?2:0),20,a+(st?2:0),24+(sw?1:0),'#c01828')}
  else if(o.art==='bleich'){// Reif auf Rücken und Schultern, kalter Atem
    for(const[a,b,c,d,n]of[[30,30,21,24,2.2],[31,23,22,15,2.4],[35,18,28,6,2.6],[41,15,38,2,2.4]])M.v([[a-n,b],[a+n,b+1],[c,d]],rf);for(const[a,b,c,d]of[[45,21,49,30],[40,28,45,37]])M.ln(a,b,c,d,'#8ac8ff',1.2);
    if(!hu)for(const[a,b,c]of[[74,17,2.2],[79,15,1.6],[83,18+(fr?1:0),1.1]])M.k(a,b-(ca?18:0),c,c*.7,'#c8ecff',null,0)}
  else{// gesprengtes Halseisen, Kettenreste und Eisen am Arm
    if(!o.zg){M.kette([[42,20,2],[47,26,2.3],[54,25,2]],ei);M.p(47,25,'#ffffff',2,1)}
    const kt=(x,y,n,s)=>{for(let i=0;i<n;i++){const a=x+Math.sin(i*.7+s)*2,b=y+i*3.4;M.k(a,b,1.7,2,ei);M.p(a,b,'#14121e',1,2)}};kt(48,29,5+(st?-1:0),q);kt(33,25,6,q+1);
    const[a,b]=st?[56,26]:ca?[35,33]:[43,36];M.k(a,b,4.6,3.6,ei);M.ln(a-3,b-1,a+3,b-1,ei[6]);M.p(a,b+1,'#14121e',2,1);kt(a,b+4,3,q);M.v([[32,18],[38,13],[45,16],[45,21],[36,23]],ei);for(const e of[36,41])M.p(e,17,ei[6],2,2)}
  return M.aus(L)};
// Etwas größer als gewöhnliche Werwölfe
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(e.lk&&e.lk.mon==='werwolfelite'){e.s=1.75;e.x+=3;e.y+=8;e.hoch=8}return e}}

/* ---------- Die Jagd ---------- */
// Jede Nacht im Freien nimmt höchstens ein Jäger die Spur auf: erst ein Heulen als Warnung, wenige Schritte später der Angriff.
// Wer vorher ein Haus oder eine Stadt erreicht, schüttelt ihn ab, bis er wieder draußen ist.
const RW_SPUR=[35,70],RW_NAH=[9,16],RW_ART=['rwblut','rwbleich','rwkette'];
const RW_INTRO={rwblut:'Eine Blutklaue hat Kael gefunden!',rwbleich:'Ein Bleichfell hat Kael gefunden!',rwkette:'Ein Kettenbrecher hat Kael gefunden!'};
const rwJagdOk=()=>!zbRuhe()&&rwTot()&&rwFrei()&&mode==='walk'&&isNight()&&OUTDOOR.has(S.map)&&S.map!=='stadt'&&!!MAPS[S.map].enc&&S.flags.rwNacht!==nachtNr();
const rwZahl=([a,b])=>a+Math.floor(Math.random()*(b-a+1));
async function rwAngriff(){
  const f=S.flags,id=RW_ART[(f.rwN||0)%RW_ART.length];f.rwNacht=nachtNr();delete S.rw;
  if(!f.rwRudel1){f.rwRudel1=1;await sz('rwRudel1')}
  if(await battle([id],{boss:1,noFlee:1,music:'reiter',intro:RW_INTRO[id]})==='win'){f.rwN=(f.rwN||0)+1;save()}
}
{const alt=onStep;onStep=async function(){
  const karte=S.map,vor=S.steps,r=await alt();
  if(!S||r||mode!=='walk'||S.map!==karte||S.steps<vor)return r;// gerade gekämpft oder den Ort gewechselt
  if(rwBereit()&&!S.flags.rwDa&&nachtNr()-S.flags.wolfAngN>=RW_RUHE){S.flags.rwDa=1;save()}
  if(!rwJagdOk())return r;
  const n=nachtNr();if(!S.rw||S.rw.n!==n)S.rw={n,z:rwZahl(RW_SPUR),w:0};
  if(--S.rw.z>0)return r;
  if(!S.rw.w){S.rw.w=1;S.rw.z=rwZahl(RW_NAH);sfx('no');toast('Ein Heulen, ganz nah. Sie haben die Spur.');return r}
  await rwAngriff();return true}}
