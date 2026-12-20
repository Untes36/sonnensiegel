// Sunseal · Neue Gefährten: Kaels Wolf Nox, die Diebin Serana, Austauschen im Kampf
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach tagebuch.js, vor start.js).

/* ---------- Nox, Kaels Wolf ----------
   Ein schwarzer Wolf aus dem Zwinger der Wolfsritter, der Elite des Königs. Der Mann im roten Mantel (Magnus)
   hat ihn Kael als Welpen geschenkt. Nox spricht nicht, aber er sieht, was das Siegel verbirgt. */
const WN=()=>BASE.wolf.n;
async function wolfIntro(){
  await Nar('Ein schwarzer Wolf liegt auf den Stufen des Hofs. Er trägt einen Harnisch aus Ordensstahl, der genau auf seinen Rücken passt.');
  await K('Nox. Heute brechen wir auf. Bleib bei mir.');
  await Nar('Der Wolf steht auf und stellt sich neben Kael, als hätte er nie etwas anderes getan.');
  S.flags.wolf=1;if(!has('wolf'))S.party.push(mkMember('wolf'));
}
async function wolfKoenig(){
  await say('König Severus','Und ein Wolf. Wolfsritter reiten an meiner Seite, nicht an der Seite von Ordensleuten. Wer hat dir das Tier gegeben?');
  await K('Er ist bei mir, seit ich ein Kind war, Majestät.');
  await say('König Severus','Hm. Ich kann mir denken, wer.');
}
async function wolfCassian(){
  await say('Cassian','Ist das... ein Wolf aus dem Zwinger der Wolfsritter? Die gibt man nicht einfach her. Nicht einmal an Hauptleute.');
  await K('Er war ein Geschenk. Ich war noch ein Kind.');
  await say('Cassian','Dann muss Euch jemand sehr wichtig gewesen sein.');
}
async function wolfRitter(){
  await say('Königlicher Ritter','Ein Wolf in Rüstung, an der Seite einer Ordensklinge. So etwas habe ich noch nicht gesehen.');
  await say('Königlicher Ritter','Bei uns tragen nur die Wolfsritter solche Tiere. Die Elite des Königs. Ein Wolf folgt einem einzigen Menschen, sein Leben lang.');
  await say('Königlicher Ritter','Feldherr Magnus führt sie. Er hat die Zucht selbst begonnen, heißt es.');
  if(S.flags.rbSeen||(S.rbSeen||[]).length)await K('...Der Mann im roten Mantel hatte einen Wolf an seiner Seite.');
  save();
}
async function wolfMagnus(){
  await Nar('Nox stellt sich vor Kael. Sein Nackenfell sträubt sich.');
  await say('Feldherr Magnus','Der Wolf lebt noch. Ich habe ihn dir selbst aus dem Zwinger geholt, an deinem sechsten Geburtstag.');
  await say('Feldherr Magnus','Er sollte dich lehren, was Treue ist. Wie ich sehe, hat er nur dich gelernt.');
  await Nar('Nox knurrt. Zum ersten Mal knurrt er einen Menschen an.');
}
// Nach dem ersten Kampf gegen „Schatten“ zögert der Wolf: Tiere sehen ohne Siegel.
async function wolfZoegern(ens){
  const f=S.flags;if(f.wolfZ||!has('wolf')||!S.seal||!f.hirte)return false;
  if(!ens.some(e=>!e.d.real&&!e.d.boss&&!trueF(e.d)))return false;
  f.wolfZ=1;
  await Nar(`${WN()} winselt. Er schnuppert an der Asche, wo eben noch ein Schatten stand, und legt sich flach auf den Boden.`);
  await K(`Ruhig, ${WN()}. Es waren keine Menschen mehr.`);
  if(has('lyra'))await Ly('Er hat sie nicht angeknurrt, Kael. Kein einziges Mal.');
  else if(has('brann'))await Br('Komisch. Bei echten Biestern geht er sofort an die Kehle.');
  return true;
}
TALKS.wolf=[
  async()=>{await Nar(`${WN()} legt den Kopf auf Kaels Knie.`);await K('Weißt du noch? Du warst so klein, dass du in meinen Helm gepasst hast.');
    await K('Der Mann im roten Mantel hat dich mir gegeben. Einen Wolf aus dem Zwinger der Wolfsritter. Ich weiß nicht mehr, wie er hieß.');
    await Nar(`${WN()} schnaubt leise.`)},
  async()=>{await K(`Früher hast du jeden Dieb auf hundert Schritt gerochen, ${WN()}. Bei den Schatten knurrst du nicht.`);
    await Nar(`${WN()} sieht Kael an. Dann sieht er nach Osten, wo Weidenau liegt.`);
    await K(S.seal?'Was siehst du, das ich nicht sehe?':'Du hast es die ganze Zeit gewusst. Und ich habe dir nicht zugehört.')},
  async()=>{await K('Die Wolfsritter sagen, ein Wolf folgt nur einem einzigen Menschen, sein Leben lang.');
    await Nar(`${WN()} rückt näher ans Feuer, bis sein Fell Kaels Arm berührt.`);
    await K('Dann pass gut auf mich auf. Und ich auf dich. Egal, wohin der Weg führt.')}
];
// Rückblende: der Welpe
async function rbWelpe(){
  if(S.rb===1){await Nar('Ein schwarzer Welpe zerrt an Kaels Ärmel. Er ist erst seit gestern hier.');
    await say(MANN,'Er ist aus dem Zwinger der Wolfsritter. Er gehört dir. Gib ihm einen Namen, der zu einem Ritter passt.');
    await K(`${WN()}. Er heißt ${WN()}.`);return}
  await Nar(`${WN()} ist schon größer geworden. Er bellt den Knappen an, aber er wedelt dabei.`);
}
// Alte Spielstände: Nox findet Kael wieder
function wolfNeu(){if(!S||!S.flags||!S.flags.wolfNeu||!has('wolf'))return;delete S.flags.wolfNeu;
  hintLater(`<h3>${esc(WN())}, Kaels Wolf</h3><p>Ein schwarzer Wolf in Ordensrüstung hat Kaels Spur gefunden: ${esc(WN())}, der Kael seit der Kindheit begleitet. Er stammt aus dem Zwinger der Wolfsritter, der Elite des Königs.</p><p>${esc(WN())} kämpft mit Klauen und Zähnen. Im Menü unter „Aufstellung“ wählst du, wer kämpft.</p>`)}
// Tagebuch
TB.splice(2,0,{k:'wolf',w:f=>f.wolf&&f.intro,n:'Nox',t:[
  'Nox ist mit mir aufgebrochen. Er war ein Geschenk, als ich klein war. Seitdem schläft er vor meiner Tür. Ein Ritter und sein Wolf, so soll es sein.',
  'Nox ist mit mir aufgebrochen. Er frisst schlecht, seit wir unterwegs sind. Er ist das Einzige, was ich aus der Zeit vor dem Orden habe.',
  'Nox ist mit mir aufgebrochen. Ich frage mich, ob er mehr sieht als ich. Tiere tragen kein Siegel.'],
  r:'Er hat die Schatten nie angeknurrt. Kein einziges Mal.'});

/* ---------- Serana, die Diebin ----------
   Schulterlanges rotes Haar, blaue Augen. Sie gehört keiner Seite an und lobt jede, solange es sich lohnt.
   Trifft Kael ab Kapitel 2 in Aurenhall. Zu Beginn von Kapitel 4 geht sie mit einem Teil des Goldes,
   wenn Kael ihr nicht nah genug gekommen ist (weniger als 2 Gespräche am Feuer). */
const SERANA_BLEIBT=2;
const Se=t=>say('Serana',t);
function seranaDa(){const f=S.flags;return S.chap>=2&&f.bericht&&!f.serana&&!f.seranaWeg&&!f.route&&!f.endB&&!has('serana')}
function seranaEnts(){return S.map==='stadt'&&seranaDa()?[{id:'serana',x:22,y:11,lk:lookOf(mkMember('serana')),talk:seranaTreffen}]:[]}
async function seranaTreffen(){
  const f=S.flags;
  if(f.seranaNein){await Se('Na, Siegelträger? Habt Ihr es Euch überlegt? Mein Angebot steht. Noch.');}
  else{
    await Nar('Eine junge Frau mit rotem Haar stößt im Gedränge gegen Kael. Einen Herzschlag später fehlt der Geldbeutel.');
    await K('He! Bleib stehen!');
    await Nar('Sie bleibt tatsächlich stehen. Sie lächelt, als hätte sie darauf gewartet.');
    await Se('Ruhig, Siegelträger. Ich wollte nur sehen, ob Ihr es merkt. Ihr merkt es. Das ist selten bei Ordensleuten.');
    await Nar('Sie wirft Kael den Beutel zu.');
    const gd=Math.min(S.gold,10);S.gold-=gd;
    if(gd)await Nar(`Es fehlen ${gd} Goldstücke.`);
    await Se('Vorschuss. Ich bin Serana. Ich finde Dinge. Türen, Wege, Leute, die nicht gefunden werden wollen.');
    await Se('Ihr jagt Schatten. Der Kreis jagt die Wahrheit. Die Dämmerung jagt die Nacht. Ich jage nur, was sich lohnt.');
    if(has('cassian'))await say('Cassian','Eine Diebin? Kael, das ist unter Eurer Würde.');
    if(has('cassian'))await Se('Euer Hauptmann ist süß. Behaltet ihn.');
    if(has('brann'))await Br('Die gefällt mir. Ehrlicher als Aurelian ist sie allemal.');
    await Se('Nehmt mich mit. Ich will keinen Sold. Nur einen Anteil an dem, was wir unterwegs finden.');
  }
  const r=await ask('Serana wartet auf eine Antwort.',['Serana mitnehmen','Sie gehen lassen'],'Serana');
  if(r!==0){f.seranaNein=1;await Se('Schade. Ihr wisst, wo Ihr mich findet. Ich weiß es bei Euch auch.');save();return}
  await K('Komm mit. Aber wenn du die Gruppe bestiehlst, gehst du.');
  await Se('Abgemacht. Ich bestehle nur Leute, die es verdienen. Das entscheide ich.');
  f.serana=1;delete f.seranaNein;joinMember('serana');save();
}
async function seranaBund(fac){
  const L={orden:'Der Orden. Kluge Wahl, Kael. Wer mit dem Stärksten geht, muss nicht schnell laufen.',
    kreis:'Der Alte Kreis. Wie mutig. Mutige leben nicht lange, aber sie haben die besseren Geschichten.',
    daemmerung:'Die Dämmerung. Ich mag Leute, die nichts mehr zu verlieren haben. Sie zahlen am besten.'};
  if(L[fac])await Se(L[fac]);
  if(!S.flags.seranaB){S.flags.seranaB=1;await Se('Ich hätte die anderen beiden übrigens genauso gelobt. Nur damit Ihr es wisst.')}
}
async function seranaKap4(){
  const b=(S.bond&&S.bond.serana)||0;
  if(b>=SERANA_BLEIBT){
    await Se('Kael. Bevor wir weitergehen, schulde ich Euch etwas. Die Wahrheit, zur Abwechslung.');
    await Se('Ich bin wegen des Siegels gekommen. Wisst Ihr, was der König dafür zahlen würde? Oder die Dämmerung?');
    await K('...Und jetzt?');
    await Se('Jetzt will ich sehen, wie Eure Geschichte ausgeht. Das ist mehr wert als Gold. Sagt es keinem.');
    S.flags.seranaBleibt=1;save();return;
  }
  const gd=Math.floor(S.gold*.25);
  await Nar('Am Morgen ist Serana fort. Ihr Lager ist kalt.');
  S.gold-=gd;S.flags.seranaWeg=1;S.party=S.party.filter(m=>m.id!=='serana');
  await Nar(gd?`Mit ihr fehlen ${gd} Goldstücke. Unter dem Beutel liegt ein Zettel.`:'Unter Kaels Beutel liegt ein Zettel.');
  await Se('„Mein Anteil. Ihr hättet mich besser kennenlernen sollen, Siegelträger. Vielleicht sehen wir uns. Vielleicht auf der anderen Seite.“');
  if(has('brann'))await Br('Hab ich nicht gesagt, ehrlicher als Aurelian? Hab ich nicht gesagt, ehrlich.');
  save();
}
TALKS.serana=[
  async()=>{await Se('Wisst Ihr, was ich an Euch mag, Kael? Ihr glaubt alles, was man Euch mit genug Ernst sagt.');await K('Ich glaube an das Licht.');await Se('Eben.')},
  async()=>{await Se('Der Orden zahlt für Schatten. Der Kreis zahlt für die Wahrheit. Die Dämmerung zahlt in Versprechen. Ich habe für alle drei gearbeitet.');
    await K('Und wem bist du treu?');await Se('Dem, der gerade zahlt. Heute seid das Ihr. Fühlt Euch geehrt.')},
  async()=>{await Se('Ich komme aus einem Dorf im Westen. Nicht Kessel. Ein anderes Dorf, eine andere Säuberung. Es gibt viele Kessel.');
    await K('...Warum bist du dann bei mir?');await Se('Weil man einen Sturm am besten von innen beobachtet.')}
];
TB.push({k:'serana',w:f=>f.serana,n:'Serana',t:[
  'Eine Diebin namens Serana reist jetzt mit uns. Sie hat mich bestohlen und mir den Beutel zurückgegeben. Das Licht wirkt auch durch krumme Hände.',
  'Serana reist mit uns. Sie lobt jeden, der ihr zuhört. Ich weiß nie, ob sie mich mag oder ob ich nur gerade zahle.',
  'Serana reist mit uns. Sie sieht mich an, als wüsste sie, wie meine Geschichte ausgeht. Ich wünschte, sie würde es mir sagen.'],
  r:'Sie hat nach dem Siegel gesehen. Nicht nach mir.'});

/* ---------- Austauschen im Kampf: Englisch ---------- */
I18N_P.push(['{0} tritt zurück. {1} kommt herein.','{0} steps back. {1} steps in.'],['LP {0}/{1} · MP {2}/{3}','HP {0}/{1} · MP {2}/{3}'],
  ['{0} stiehlt: {1}','{0} steals: {1}'],['{0} hat nichts mehr.','{0} has nothing left.'],['Es fehlen {0} Goldstücke.','{0} gold coins are missing.'],
  ['Mit ihr fehlen {0} Goldstücke. Unter dem Beutel liegt ein Zettel.','{0} gold coins are gone with her. Under the purse lies a note.']);
for(const[de,en]of I18N_P.slice(-6)){const names=[];const src=de.split(/(\{\d+\})/).map(p=>{const m=/^\{(\d+)\}$/.exec(p);if(m){names.push(m[1]);return '([\\s\\S]+?)'}return p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('');I18N_RX.unshift({rx:new RegExp('^'+src+'$'),names,en})}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
 'Tauschen':'Swap','Wer kommt herein?':'Who steps in?','Daneben gegriffen!':'Missed the grab!','Nichts':'Nothing',
 'Diebesleder':'Thief\'s Leathers','Diebesdolch':'Thief\'s Dagger','Schattendolch':'Shadow Dagger','Natterzahn':'Adder\'s Fang',
 'Stehlen':'Steal','Blendpulver':'Blinding Powder','Hinterhalt':'Ambush','Dolchregen':'Dagger Rain','Goldener Schnitt':'Golden Cut',
 'Nimmt dem Gegner Gold oder einen Trank ab. Klappt nicht immer.':'Takes gold or a potion from the enemy. Doesn\'t always work.',
 'Wirft Staub in die Augen aller Gegner. Sie verfehlen öfter.':'Throws dust in every enemy\'s eyes. They miss more often.',
 'Ein Stich aus dem Schatten. Immer ein Volltreffer.':'A stab from the shadows. Always a critical hit.',
 'Wirft Dolche auf alle Gegner, zweimal.':'Throws daggers at every enemy, twice.',
 'Na, Siegelträger? Habt Ihr es Euch überlegt? Mein Angebot steht. Noch.':'Well, seal-bearer? Changed your mind? My offer stands. For now.',
 'Eine junge Frau mit rotem Haar stößt im Gedränge gegen Kael. Einen Herzschlag später fehlt der Geldbeutel.':'A young woman with red hair bumps into Kael in the crowd. A heartbeat later, the coin purse is gone.',
 'He! Bleib stehen!':'Hey! Stop right there!',
 'Sie bleibt tatsächlich stehen. Sie lächelt, als hätte sie darauf gewartet.':'She actually stops. She smiles, as if she had been waiting for it.',
 'Ruhig, Siegelträger. Ich wollte nur sehen, ob Ihr es merkt. Ihr merkt es. Das ist selten bei Ordensleuten.':'Easy, seal-bearer. I only wanted to see if you\'d notice. You did. That\'s rare among Order folk.',
 'Sie wirft Kael den Beutel zu.':'She tosses the purse back to Kael.','Sie wirft Kaela den Beutel zu.':'She tosses the purse back to Kaela.',
 'Vorschuss. Ich bin Serana. Ich finde Dinge. Türen, Wege, Leute, die nicht gefunden werden wollen.':'An advance. I\'m Serana. I find things. Doors, roads, people who don\'t want to be found.',
 'Ihr jagt Schatten. Der Kreis jagt die Wahrheit. Die Dämmerung jagt die Nacht. Ich jage nur, was sich lohnt.':'You hunt shadows. The Circle hunts the truth. The Dusk hunts the night. I only hunt what pays.',
 'Eine Diebin? Kael, das ist unter Eurer Würde.':'A thief? Kael, that\'s beneath you.','Eine Diebin? Kaela, das ist unter Eurer Würde.':'A thief? Kaela, that\'s beneath you.',
 'Euer Hauptmann ist süß. Behaltet ihn.':'Your captain is sweet. Keep him.',
 'Die gefällt mir. Ehrlicher als Aurelian ist sie allemal.':'I like her. More honest than Aurelian, that\'s for sure.',
 'Nehmt mich mit. Ich will keinen Sold. Nur einen Anteil an dem, was wir unterwegs finden.':'Take me along. I don\'t want wages. Just a share of what we find on the road.',
 'Serana wartet auf eine Antwort.':'Serana is waiting for an answer.','Serana mitnehmen':'Take Serana along','Sie gehen lassen':'Let her go',
 'Schade. Ihr wisst, wo Ihr mich findet. Ich weiß es bei Euch auch.':'Pity. You know where to find me. I know where to find you, too.',
 'Komm mit. Aber wenn du die Gruppe bestiehlst, gehst du.':'Come along. But if you steal from the group, you\'re gone.',
 'Abgemacht. Ich bestehle nur Leute, die es verdienen. Das entscheide ich.':'Deal. I only steal from people who deserve it. I decide who that is.',
 'Der Orden. Kluge Wahl, Kael. Wer mit dem Stärksten geht, muss nicht schnell laufen.':'The Order. Smart choice, Kael. Walk with the strongest and you never have to run.',
 'Der Orden. Kluge Wahl, Kaela. Wer mit dem Stärksten geht, muss nicht schnell laufen.':'The Order. Smart choice, Kaela. Walk with the strongest and you never have to run.',
 'Der Alte Kreis. Wie mutig. Mutige leben nicht lange, aber sie haben die besseren Geschichten.':'The Old Circle. How brave. The brave don\'t live long, but they have the better stories.',
 'Die Dämmerung. Ich mag Leute, die nichts mehr zu verlieren haben. Sie zahlen am besten.':'The Dusk. I like people with nothing left to lose. They pay best.',
 'Ich hätte die anderen beiden übrigens genauso gelobt. Nur damit Ihr es wisst.':'I\'d have praised the other two just the same, by the way. Just so you know.',
 'Kael. Bevor wir weitergehen, schulde ich Euch etwas. Die Wahrheit, zur Abwechslung.':'Kael. Before we go on, I owe you something. The truth, for a change.',
 'Kaela. Bevor wir weitergehen, schulde ich Euch etwas. Die Wahrheit, zur Abwechslung.':'Kaela. Before we go on, I owe you something. The truth, for a change.',
 'Ich bin wegen des Siegels gekommen. Wisst Ihr, was der König dafür zahlen würde? Oder die Dämmerung?':'I came for the seal. Do you know what the King would pay for it? Or the Dusk?',
 '...Und jetzt?':'...And now?',
 'Jetzt will ich sehen, wie Eure Geschichte ausgeht. Das ist mehr wert als Gold. Sagt es keinem.':'Now I want to see how your story ends. That\'s worth more than gold. Don\'t tell anyone.',
 'Am Morgen ist Serana fort. Ihr Lager ist kalt.':'In the morning, Serana is gone. Her bedroll is cold.',
 'Unter Kaels Beutel liegt ein Zettel.':'Under Kael\'s purse lies a note.','Unter Kaelas Beutel liegt ein Zettel.':'Under Kaela\'s purse lies a note.',
 '„Mein Anteil. Ihr hättet mich besser kennenlernen sollen, Siegelträger. Vielleicht sehen wir uns. Vielleicht auf der anderen Seite.“':'"My share. You should have gotten to know me better, seal-bearer. Maybe we\'ll meet again. Maybe on the other side."',
 'Hab ich nicht gesagt, ehrlicher als Aurelian? Hab ich nicht gesagt, ehrlich.':'Did I say more honest than Aurelian? I never said honest.',
 'Wisst Ihr, was ich an Euch mag, Kael? Ihr glaubt alles, was man Euch mit genug Ernst sagt.':'You know what I like about you, Kael? You believe anything if it\'s said with a straight enough face.',
 'Wisst Ihr, was ich an Euch mag, Kaela? Ihr glaubt alles, was man Euch mit genug Ernst sagt.':'You know what I like about you, Kaela? You believe anything if it\'s said with a straight enough face.',
 'Ich glaube an das Licht.':'I believe in the Light.','Eben.':'Exactly.',
 'Der Orden zahlt für Schatten. Der Kreis zahlt für die Wahrheit. Die Dämmerung zahlt in Versprechen. Ich habe für alle drei gearbeitet.':'The Order pays for shadows. The Circle pays for the truth. The Dusk pays in promises. I\'ve worked for all three.',
 'Und wem bist du treu?':'And who are you loyal to?',
 'Dem, der gerade zahlt. Heute seid das Ihr. Fühlt Euch geehrt.':'Whoever is paying right now. Today that\'s you. Feel honored.',
 'Ich komme aus einem Dorf im Westen. Nicht Kessel. Ein anderes Dorf, eine andere Säuberung. Es gibt viele Kessel.':'I come from a village in the west. Not Kessel. Another village, another purge. There are many Kessels.',
 '...Warum bist du dann bei mir?':'...Then why are you with me?',
 'Weil man einen Sturm am besten von innen beobachtet.':'Because the best place to watch a storm is from inside it.',
 'Eine Diebin namens Serana reist jetzt mit uns. Sie hat mich bestohlen und mir den Beutel zurückgegeben. Das Licht wirkt auch durch krumme Hände.':'A thief named Serana travels with us now. She robbed me and gave the purse back. The Light works even through crooked hands.',
 'Serana reist mit uns. Sie lobt jeden, der ihr zuhört. Ich weiß nie, ob sie mich mag oder ob ich nur gerade zahle.':'Serana travels with us. She flatters anyone who listens. I never know if she likes me or if I\'m just the one paying.',
 'Serana reist mit uns. Sie sieht mich an, als wüsste sie, wie meine Geschichte ausgeht. Ich wünschte, sie würde es mir sagen.':'Serana travels with us. She looks at me as if she knows how my story ends. I wish she would tell me.',
 'Sie hat nach dem Siegel gesehen. Nicht nach mir.':'She was looking at the seal. Not at me.',
 'Nox':'Nox',
 'Krallenschienen':'Claw Guards','Stahlkrallen':'Steel Claws','Sonnenkrallen':'Sun Claws','Wolfsharnisch':'Wolf Harness','Wolfsritter-Harnisch':'Wolf Knight Barding','Stirnplatte':'Brow Plate',
 'Wolfsbiss':'Wolf Bite','Heulen':'Howl','Reißen':'Rend','Rudelsturm':'Pack Storm','Mondgeheul':'Moon Howl',
 'Schneller Biss. Trifft öfter kritisch.':'A quick bite. Lands critical hits more often.',
 'Schüchtert alle Gegner ein: ihr Angriff sinkt für 3 Runden.':'Cows all enemies: their attack drops for 3 rounds.',
 'Wilder Sprung. Durchbricht die Abwehr des Gegners.':'A savage leap that breaks through the enemy\'s guard.',
 'Jagt durch alle Gegner hindurch.':'Tears through every enemy.',
 'Angriff ↓':'Attack ↓',
 'Ein schwarzer Wolf liegt auf den Stufen des Hofs. Er trägt einen Harnisch aus Ordensstahl, der genau auf seinen Rücken passt.':'A black wolf lies on the steps of the courtyard. He wears a harness of Order steel, made to fit his back.',
 'Nox. Heute brechen wir auf. Bleib bei mir.':'Nox. We set out today. Stay with me.',
 'Der Wolf steht auf und stellt sich neben Kael, als hätte er nie etwas anderes getan.':'The wolf rises and takes his place beside Kael, as if he had never done anything else.',
 'Und ein Wolf. Wolfsritter reiten an meiner Seite, nicht an der Seite von Ordensleuten. Wer hat dir das Tier gegeben?':'And a wolf. Wolf Knights ride at my side, not beside Order folk. Who gave you that beast?',
 'Er ist bei mir, seit ich ein Kind war, Majestät.':'He has been with me since I was a child, Your Majesty.',
 'Hm. Ich kann mir denken, wer.':'Hm. I can guess who.',
 'Ist das... ein Wolf aus dem Zwinger der Wolfsritter? Die gibt man nicht einfach her. Nicht einmal an Hauptleute.':'Is that... a wolf from the Wolf Knights\' kennels? Those aren\'t simply given away. Not even to captains.',
 'Er war ein Geschenk. Ich war noch ein Kind.':'He was a gift. I was still a child.',
 'Dann muss Euch jemand sehr wichtig gewesen sein.':'Then someone must have thought a great deal of you.',
 'Ein Wolf in Rüstung, an der Seite einer Ordensklinge. So etwas habe ich noch nicht gesehen.':'A wolf in armor, beside a blade of the Order. Never seen the like.',
 'Bei uns tragen nur die Wolfsritter solche Tiere. Die Elite des Königs. Ein Wolf folgt einem einzigen Menschen, sein Leben lang.':'Only the Wolf Knights keep beasts like that. The King\'s elite. A wolf follows one person, for life.',
 'Feldherr Magnus führt sie. Er hat die Zucht selbst begonnen, heißt es.':'Lord Marshal Magnus leads them. They say he started the breeding himself.',
 '...Der Mann im roten Mantel hatte einen Wolf an seiner Seite.':'...The man in the red cloak had a wolf at his side.',
 'Nox stellt sich vor Kael. Sein Nackenfell sträubt sich.':'Nox steps in front of Kael. His hackles rise.',
 'Der Wolf lebt noch. Ich habe ihn dir selbst aus dem Zwinger geholt, an deinem sechsten Geburtstag.':'The wolf still lives. I took him from the kennels for you myself, on your sixth birthday.',
 'Er sollte dich lehren, was Treue ist. Wie ich sehe, hat er nur dich gelernt.':'He was meant to teach you loyalty. I see he only learned you.',
 'Nox knurrt. Zum ersten Mal knurrt er einen Menschen an.':'Nox growls. For the first time, he growls at a person.',
 'Nox winselt. Er schnuppert an der Asche, wo eben noch ein Schatten stand, und legt sich flach auf den Boden.':'Nox whimpers. He sniffs the ash where a shadow stood a moment ago and lies flat on the ground.',
 'Ruhig, Nox. Es waren keine Menschen mehr.':'Easy, Nox. They weren\'t people anymore.',
 'Er hat sie nicht angeknurrt, Kael. Kein einziges Mal.':'He never growled at them, Kael. Not once.',
 'Komisch. Bei echten Biestern geht er sofort an die Kehle.':'Funny. With real beasts he goes straight for the throat.',
 'Nox legt den Kopf auf Kaels Knie.':'Nox rests his head on Kael\'s knee.',
 'Nox legt den Kopf auf Kaelas Knie.':'Nox rests his head on Kaela\'s knee.',
 'Weißt du noch? Du warst so klein, dass du in meinen Helm gepasst hast.':'Remember? You were so small you fit inside my helmet.',
 'Der Mann im roten Mantel hat dich mir gegeben. Einen Wolf aus dem Zwinger der Wolfsritter. Ich weiß nicht mehr, wie er hieß.':'The man in the red cloak gave you to me. A wolf from the Wolf Knights\' kennels. I can\'t remember his name.',
 'Nox schnaubt leise.':'Nox snorts softly.',
 'Früher hast du jeden Dieb auf hundert Schritt gerochen, Nox. Bei den Schatten knurrst du nicht.':'You used to smell a thief a hundred paces off, Nox. You don\'t growl at the shadows.',
 'Nox sieht Kael an. Dann sieht er nach Osten, wo Weidenau liegt.':'Nox looks at Kael. Then he looks east, toward Weidenau.',
 'Nox sieht Kaela an. Dann sieht er nach Osten, wo Weidenau liegt.':'Nox looks at Kaela. Then he looks east, toward Weidenau.',
 'Was siehst du, das ich nicht sehe?':'What do you see that I don\'t?',
 'Du hast es die ganze Zeit gewusst. Und ich habe dir nicht zugehört.':'You knew all along. And I didn\'t listen to you.',
 'Die Wolfsritter sagen, ein Wolf folgt nur einem einzigen Menschen, sein Leben lang.':'The Wolf Knights say a wolf follows only one person, for life.',
 'Nox rückt näher ans Feuer, bis sein Fell Kaels Arm berührt.':'Nox shifts closer to the fire until his fur brushes Kael\'s arm.',
 'Nox rückt näher ans Feuer, bis sein Fell Kaelas Arm berührt.':'Nox shifts closer to the fire until his fur brushes Kaela\'s arm.',
 'Dann pass gut auf mich auf. Und ich auf dich. Egal, wohin der Weg führt.':'Then watch over me. And I\'ll watch over you. Wherever the road leads.',
 'Ein schwarzer Welpe zerrt an Kaels Ärmel. Er ist erst seit gestern hier.':'A black pup tugs at Kael\'s sleeve. He only arrived yesterday.',
 'Ein schwarzer Welpe zerrt an Kaelas Ärmel. Er ist erst seit gestern hier.':'A black pup tugs at Kaela\'s sleeve. He only arrived yesterday.',
 'Er ist aus dem Zwinger der Wolfsritter. Er gehört dir. Gib ihm einen Namen, der zu einem Ritter passt.':'He comes from the Wolf Knights\' kennels. He is yours. Give him a name fit for a knight.',
 'Nox. Er heißt Nox.':'Nox. His name is Nox.',
 'Nox ist schon größer geworden. Er bellt den Knappen an, aber er wedelt dabei.':'Nox has grown bigger already. He barks at the squire, but his tail is wagging.',
 'Nox, Kaels Wolf':'Nox, Kael\'s Wolf','Nox, Kaelas Wolf':'Nox, Kaela\'s Wolf',
 'Ein schwarzer Wolf in Ordensrüstung hat Kaels Spur gefunden: Nox, der Kael seit der Kindheit begleitet. Er stammt aus dem Zwinger der Wolfsritter, der Elite des Königs.':'A black wolf in Order armor has found Kael\'s trail: Nox, who has been at Kael\'s side since childhood. He comes from the kennels of the Wolf Knights, the King\'s elite.',
 'Ein schwarzer Wolf in Ordensrüstung hat Kaelas Spur gefunden: Nox, der Kaela seit der Kindheit begleitet. Er stammt aus dem Zwinger der Wolfsritter, der Elite des Königs.':'A black wolf in Order armor has found Kaela\'s trail: Nox, who has been at Kaela\'s side since childhood. He comes from the kennels of the Wolf Knights, the King\'s elite.',
 'Nox kämpft mit Klauen und Zähnen. Im Menü unter „Aufstellung“ wählst du, wer kämpft.':'Nox fights with claws and fangs. Under "Formation" in the menu you choose who fights.',
 'Nox ist mit mir aufgebrochen. Er war ein Geschenk, als ich klein war. Seitdem schläft er vor meiner Tür. Ein Ritter und sein Wolf, so soll es sein.':'Nox set out with me. He was a gift when I was small. He has slept outside my door ever since. A knight and a wolf, as it should be.',
 'Nox ist mit mir aufgebrochen. Er frisst schlecht, seit wir unterwegs sind. Er ist das Einzige, was ich aus der Zeit vor dem Orden habe.':'Nox set out with me. He has barely eaten since we left. He is the only thing I have from before the Order.',
 'Nox ist mit mir aufgebrochen. Ich frage mich, ob er mehr sieht als ich. Tiere tragen kein Siegel.':'Nox set out with me. I wonder if he sees more than I do. Animals wear no seal.',
 'Er hat die Schatten nie angeknurrt. Kein einziges Mal.':'He never growled at the shadows. Not once.'
});
