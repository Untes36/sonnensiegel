// Sunseal · Neue Gefährten: Kaels Wolf Nox, die Diebin Serana, Austauschen im Kampf
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach tagebuch.js, vor start.js).

/* ---------- Nox, Kaels Wolf ----------
   Ein schwarzer Wolf aus dem Zwinger der Wolfsritter, der Elite des Königs. Der Mann im roten Mantel (Magnus)
   hat ihn Kael als Welpen geschenkt. Nox spricht nicht, aber er sieht, was das Siegel verbirgt. */
const WN=()=>BASE.wolf.n;
// Nox spricht nicht, aber er zeigt sich: eigene Zeilen mit Porträt und Gesichtsausdruck
const No=(t,ex)=>say('Nox',t,{ex});
async function wolfIntro(){
  await Nar('Ein schwarzer Wolf liegt auf den Stufen des Hofs. Er trägt einen Harnisch aus Ordensstahl, der genau auf seinen Rücken passt.');
  await K('Nox. Heute brechen wir auf. Bleib bei mir.');
  await No('*hebt den Kopf und wedelt einmal mit dem Schwanz*','freundlich');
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
  await say('Königlicher Ritter','Feldherr Magnus führt sie. So große Wölfe gibt es erst, seit er sich um die Zucht kümmert.');
  if(S.flags.rbSeen||(S.rbSeen||[]).length)await K('...Der Mann im roten Mantel hatte einen Wolf an seiner Seite.');
  save();
}
async function wolfMagnus(){
  await Nar('Nox stellt sich vor Kael. Sein Nackenfell sträubt sich.');
  await say('Feldherr Magnus','Der Wolf lebt noch. Ich habe ihn dir selbst aus dem Zwinger geholt, an deinem fünften Geburtstag.');
  await say('Feldherr Magnus','Er sollte dich lehren, was Treue ist. Wie ich sehe, hat er nur dich gelernt.');
  await No('*Grrrrr...*','wuetend');
  await Nar('Nox knurrt. Zum ersten Mal knurrt er einen Menschen an.');
}
// Nach dem ersten Kampf gegen „Schatten“ zögert der Wolf: Tiere sehen ohne Siegel.
async function wolfZoegern(ens){
  const f=S.flags;if(f.wolfZ||!has('wolf')||!S.seal||!f.hirte)return false;
  if(!ens.some(e=>!e.d.real&&!e.d.boss&&!trueF(e.d)))return false;
  f.wolfZ=1;
  await Nar('Nox winselt. Er schnuppert an der Asche, wo eben noch ein Schatten stand, und legt sich flach auf den Boden.');
  await No('*winselt leise*','traurig');
  await K('Ruhig, Nox. Es waren keine Menschen mehr.');
  if(has('lyra'))await Ly('Er hat sie nicht angeknurrt, Kael. Kein einziges Mal.');
  else if(has('brann'))await Br('Komisch. Bei echten Biestern geht er sofort an die Kehle.');
  return true;
}
TALKS.wolf=[
  async()=>{await Nar('Nox legt den Kopf auf Kaels Knie.');await K('Weißt du noch? Du warst so klein, dass du in meinen Helm gepasst hast.');
    await K(rbHat(1)?'Der Mann im roten Mantel hat dich mir gegeben. Einen Wolf aus dem Zwinger der Wolfsritter. Ich weiß nicht mehr, wie er hieß.':'Du warst ein Geschenk. Einen Wolf aus dem Zwinger der Wolfsritter verschenkt man nicht einfach so. Ich weiß nicht mehr, von wem du kamst.');
    await No('*schnaubt leise*','freundlich')},
  async()=>{await K('Früher hast du jeden Dieb auf hundert Schritt gerochen, Nox. Bei den Schatten knurrst du nicht.');
    await Nar('Nox sieht Kael an. Dann sieht er nach Osten, wo Weidenau liegt.');
    await K(S.seal?'Was siehst du, das ich nicht sehe?':'Du hast es die ganze Zeit gewusst. Und ich habe dir nicht zugehört.');
    await No('*legt den Kopf schief*','ernst')},
  async()=>{await K('Die Wolfsritter sagen, ein Wolf folgt nur einem einzigen Menschen, sein Leben lang.');
    await Nar('Nox rückt näher ans Feuer, bis sein Fell Kaels Arm berührt.');
    await K('Dann pass gut auf mich auf. Und ich auf dich. Egal, wohin der Weg führt.');
    await No('*brummt zufrieden*','freundlich')}
];
// Rückblende: der Welpe
async function rbWelpe(){
  if(S.rb===1){await Nar('Ein schwarzer Welpe zerrt an Kaels Ärmel. Er ist erst seit gestern hier.');
    await say(MANN,'Er ist aus dem Zwinger der Wolfsritter. Er gehört dir. Gib ihm einen Namen, der zu einem Ritter passt.');
    await K('Nox. Er heißt Nox.');return}
  await Nar('Nox ist schon größer geworden. Er bellt den Knappen an, aber er wedelt dabei.');
}
// Alte Spielstände: Nox findet Kael wieder
function wolfNeu(){if(!S||!S.flags||!S.flags.wolfNeu||!has('wolf'))return;delete S.flags.wolfNeu;
  hintLater('<h3>Nox, Kaels Wolf</h3><p>Ein schwarzer Wolf in Ordensrüstung hat Kaels Spur gefunden: Nox, der Kael seit der Kindheit begleitet. Er stammt aus dem Zwinger der Wolfsritter, der Elite des Königs.</p><p>Nox kämpft mit Klauen und Zähnen. Im Menü unter „Aufstellung“ wählst du, wer kämpft.</p>')}
// Tagebuch
TB.splice(2,0,{k:'wolf',w:f=>f.wolf&&f.intro,n:'Nox',t:[
  'Nox ist mit mir aufgebrochen. Er war ein Geschenk, als ich klein war. Seitdem schläft er vor meiner Tür. Ein Ritter und sein Wolf, so soll es sein.',
  'Nox ist mit mir aufgebrochen. Er frisst schlecht, seit wir unterwegs sind. Er ist das Einzige, was ich aus der Zeit vor dem Orden habe.',
  'Nox ist mit mir aufgebrochen. Ich frage mich, ob er mehr sieht als ich. Tiere tragen kein Siegel.'],
  r:'Er hat die Schatten nie angeknurrt. Kein einziges Mal.'});

/* ---------- Serana, die Diebin ----------
   Schulterlanges rotes Haar, blaue Augen. Sie gehört keiner Seite an und lobt jede, solange es sich lohnt.
   David (20.12.): Sie versucht in Kapitel 2, die Gruppe nachts am Lagerfeuer auszurauben, und wird erwischt.
   Einmal (Kapitel 3) lässt sie Kael in eine Falle laufen. Danach: verzeihen (sie bleibt) oder fortschicken.
   Sie bleibt immer manipulativ. */
const Se=t=>say('Serana',t);
function seranaDa(){const f=S.flags;return S.chap>=2&&f.bericht&&!f.serana&&!f.seranaWeg&&!f.route&&!f.endB&&!has('serana')}
// Wer sie am Feuer hat gehen lassen, findet sie danach in Aurenhall
function seranaEnts(){return S.map==='stadt'&&seranaDa()&&S.flags.seranaNein?[{id:'serana',x:22,y:11,lk:lookOf(mkMember('serana')),talk:seranaAngebot}]:[]}
// Am Lagerfeuer: erst der Überfall (Kapitel 2), später die Falle (Kapitel 3). true = das Feuer-Gespräch fällt diesmal aus.
async function seranaFeuer(){
  const f=S.flags;
  if(seranaDa()&&!f.seranaNein){await seranaUeberfall();return true}
  if(has('serana')&&S.chap>=3&&!f.seranaFalle&&!f.endB&&!f.route&&(S.bond&&S.bond.serana||0)>=1){await seranaFalle();return true}
  return false;
}
async function seranaUeberfall(){
  await Nar('Mitten in der Nacht knackt ein Ast. Das Feuer ist fast heruntergebrannt.');
  await Nar('Eine Gestalt kniet über Kaels Gepäck. Rotes Haar glänzt im Glutschein. Ihre Hand steckt schon im Geldbeutel.');
  if(has('wolf'))await Nar('Nox ist schneller als jeder Wächter. Mit einem Satz steht er über ihr, die Zähne an ihrer Kehle.');
  else await Nar('Kael packt ihr Handgelenk, bevor sie sich aufrichten kann.');
  if(has('wolf'))await No('*Grrrrr*','wuetend');
  await Se('Ganz ruhig! Ruhig... Ich wollte nur nachsehen, ob Ihr gut schlaft. Ihr schlaft gut. Fast zu gut.');
  await K('Wer bist du?');
  await Se('Serana. Ich finde Dinge. Türen, Wege, Leute, die nicht gefunden werden wollen. Heute wollte ich ein bisschen Gold finden.');
  await Se('Ihr jagt Schatten. Der Kreis jagt die Wahrheit. Die Dämmerung jagt die Nacht. Ich jage nur, was sich lohnt.');
  if(has('cassian'))await say('Cassian','Eine Diebin. Kael, bindet sie, und morgen übergeben wir sie den Rittern.');
  if(has('cassian'))await Se('Euer Hauptmann ist süß. Behaltet ihn.');
  if(has('brann'))await Br('Lass sie. Die hat sich an einen Ordensritter und einen Wolf rangeschlichen. Das hat Mumm.');
  await Se('Macht mir ein Angebot. Ihr braucht jemanden, der Schlösser öffnet und Lügen riecht. Ich will keinen Sold. Nur einen Anteil an dem, was wir finden.');
  await seranaAngebot(1);
}
async function seranaAngebot(erst){
  const f=S.flags;
  if(!erst)await Se('Na, Siegelträger? Habt Ihr es Euch überlegt? Mein Angebot steht. Noch.');
  const r=await ask('Was geschieht mit Serana?',['Serana mitnehmen','Sie gehen lassen'],'Serana');
  if(r!==0){f.seranaNein=1;await Se('Schade. Ihr findet mich in Aurenhall, falls Ihr es Euch anders überlegt. Ich finde Euch sowieso.');save();return}
  await K('Komm mit. Aber wenn du die Gruppe noch einmal bestiehlst, gehst du.');
  await Se('Abgemacht. Ich bestehle nur Leute, die es verdienen. Wer das ist, entscheide ich.');
  f.serana=1;delete f.seranaNein;joinMember('serana');save();
}
async function seranaFalle(){
  const f=S.flags;f.seranaFalle=1;
  await Se('Kael. Ich kenne eine Abkürzung durch die alte Schlucht. Ein Versteck mit Vorräten, keiner weiß davon. Morgen früh?');
  await K('Wenn es uns Zeit spart. Gut.');
  await Nar('Am Morgen führt Serana die Gruppe durch eine enge Schlucht. Plötzlich ist sie verschwunden.');
  await Nar('Von den Felsen springen Bewaffnete herab. Kopfgeldjäger, mit dem Siegel des Ordens auf den Schilden.');
  await say('Kopfgeldjäger','Da ist {er|sie}. Genau wie die Rothaarige gesagt hat. Dreihundert Gold für {den Siegelträger|die Siegelträgerin}, lebend.');
  try{await battle(['inquis','ritter','ritter'],{noFlee:1,intro:'Ein Hinterhalt!'})}catch(e){if(e&&e.go)throw e}
  await Nar('Als der letzte Jäger fällt, tritt Serana hinter einem Felsen hervor. Sie klatscht langsam in die Hände.');
  await Se('Beeindruckend. Wirklich. Ich musste wissen, ob Ihr den Preis wert seid, den man auf Euch zahlt.');
  await K('Du hast uns verkauft.');
  await Se('Ich habe Euch geprüft. Und das Gold für den Hinweis habe ich schon. Wir haben beide gewonnen, oder?');
  if(has('wolf')){await No('*Grrrrr*','wuetend');await Nar('Nox knurrt sie an. Serana sieht zum ersten Mal unsicher aus.')}
  if(has('brann'))await Br('Ich hab mal gesagt, die hat Mumm. Ich nehm’s nicht zurück. Ich hab nur nicht gesagt, dass ich ihr traue.');
  const r=await ask('Was tut Kael mit Serana?',['Ihr verzeihen','Sie fortschicken'],'Serana');
  if(r===0){f.seranaVerz=1;
    await K('Einmal. Ein einziges Mal, Serana.');
    await Se('Mehr brauche ich nicht. Ihr seid zu gut für diese Welt, Kael. Das macht Euch so nützlich.');
    await Nar('Sie lächelt. Kael weiß nicht, ob das Lächeln {ihm|ihr} gilt oder dem Gold in ihrer Tasche.');
  }else{f.seranaWeg=1;S.party=S.party.filter(m=>m.id!=='serana');
    await K('Geh. Und lass dich nicht mehr blicken.');
    await Se('Wie Ihr wollt. Aber merkt Euch eins, Siegelträger: Wer einmal von mir weiß, wo Ihr schlaft, der weiß es für immer.');
    await Nar('Serana verschwindet zwischen den Felsen. Zurück bleibt nur der Geruch von kaltem Rauch.');}
  save();
}
async function seranaBund(fac){
  const L={orden:'Der Orden. Kluge Wahl, Kael. Wer mit dem Stärksten geht, muss nicht schnell laufen.',
    kreis:'Der Alte Kreis. Wie mutig. Mutige leben nicht lange, aber sie haben die besseren Geschichten.',
    daemmerung:'Die Dämmerung. Ich mag Leute, die nichts mehr zu verlieren haben. Sie zahlen am besten.'};
  if(L[fac])await Se(L[fac]);
  if(!S.flags.seranaB){S.flags.seranaB=1;await Se('Ich hätte die anderen beiden übrigens genauso gelobt. Nur damit Ihr es wisst.')}
}
// Kapitel 4: Sie bleibt, aber sie spielt weiter ihr eigenes Spiel
async function seranaKap4(){
  if(S.flags.seranaK4)return;S.flags.seranaK4=1;
  await Se('Kael. Ich schulde Euch etwas. Die Wahrheit, zur Abwechslung. Oder etwas, das sich so anhört.');
  await Se('Ich bin wegen des Siegels gekommen. Wisst Ihr, was der König dafür zahlen würde? Oder die Dämmerung?');
  await K('...Und jetzt?');
  await Se('Jetzt will ich sehen, wie Eure Geschichte ausgeht. Danach entscheide ich, wem ich das Ende verkaufe.');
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
  'Eine Diebin namens Serana reist jetzt mit uns. Sie wollte uns nachts am Feuer ausrauben. Das Licht wirkt auch durch krumme Hände.',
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
 'Klingenstoß':'Blade Thrust',
 '*hebt den Kopf und wedelt einmal mit dem Schwanz*':'*raises his head and wags his tail once*','*Grrrrr...*':'*Grrrrr...*','*Grrrrr*':'*Grrrrr*','*winselt leise*':'*whimpers softly*','*schnaubt leise*':'*snorts softly*','*legt den Kopf schief*':'*tilts his head*','*brummt zufrieden*':'*rumbles contentedly*',
 'Mitten in der Nacht knackt ein Ast. Das Feuer ist fast heruntergebrannt.':'In the dead of night, a branch snaps. The fire has nearly burned out.',
 'Eine Gestalt kniet über Kaels Gepäck. Rotes Haar glänzt im Glutschein. Ihre Hand steckt schon im Geldbeutel.':'A figure kneels over Kael\'s pack. Red hair gleams in the glow of the embers. Her hand is already in the coin purse.',
 'Eine Gestalt kniet über Kaelas Gepäck. Rotes Haar glänzt im Glutschein. Ihre Hand steckt schon im Geldbeutel.':'A figure kneels over Kaela\'s pack. Red hair gleams in the glow of the embers. Her hand is already in the coin purse.',
 'Nox ist schneller als jeder Wächter. Mit einem Satz steht er über ihr, die Zähne an ihrer Kehle.':'Nox is faster than any guard. In one bound he stands over her, fangs at her throat.',
 'Kael packt ihr Handgelenk, bevor sie sich aufrichten kann.':'Kael grabs her wrist before she can rise.',
 'Ganz ruhig! Ruhig... Ich wollte nur nachsehen, ob Ihr gut schlaft. Ihr schlaft gut. Fast zu gut.':'Easy! Easy... I only wanted to check that you sleep well. You do. Almost too well.',
 'Wer bist du?':'Who are you?',
 'Serana. Ich finde Dinge. Türen, Wege, Leute, die nicht gefunden werden wollen. Heute wollte ich ein bisschen Gold finden.':'Serana. I find things. Doors, roads, people who don\'t want to be found. Tonight I wanted to find a little gold.',
 'Eine Diebin. Kael, bindet sie, und morgen übergeben wir sie den Rittern.':'A thief. Kael, tie her up, and tomorrow we hand her to the knights.',
 'Eine Diebin. Kaela, bindet sie, und morgen übergeben wir sie den Rittern.':'A thief. Kaela, tie her up, and tomorrow we hand her to the knights.',
 'Lass sie. Die hat sich an einen Ordensritter und einen Wolf rangeschlichen. Das hat Mumm.':'Leave her. She crept up on an Order knight and a wolf. That takes guts.',
 'Macht mir ein Angebot. Ihr braucht jemanden, der Schlösser öffnet und Lügen riecht. Ich will keinen Sold. Nur einen Anteil an dem, was wir finden.':'Make me an offer. You need someone who opens locks and smells lies. I don\'t want wages. Just a share of what we find.',
 'Was geschieht mit Serana?':'What happens to Serana?',
 'Schade. Ihr findet mich in Aurenhall, falls Ihr es Euch anders überlegt. Ich finde Euch sowieso.':'Pity. You\'ll find me in Aurenhall if you change your mind. I\'ll find you anyway.',
 'Komm mit. Aber wenn du die Gruppe noch einmal bestiehlst, gehst du.':'Come along. But if you steal from the group again, you\'re gone.',
 'Abgemacht. Ich bestehle nur Leute, die es verdienen. Wer das ist, entscheide ich.':'Deal. I only steal from people who deserve it. I decide who that is.',
 'Kael. Ich kenne eine Abkürzung durch die alte Schlucht. Ein Versteck mit Vorräten, keiner weiß davon. Morgen früh?':'Kael. I know a shortcut through the old gorge. A cache of supplies nobody knows about. Tomorrow morning?',
 'Kaela. Ich kenne eine Abkürzung durch die alte Schlucht. Ein Versteck mit Vorräten, keiner weiß davon. Morgen früh?':'Kaela. I know a shortcut through the old gorge. A cache of supplies nobody knows about. Tomorrow morning?',
 'Wenn es uns Zeit spart. Gut.':'If it saves us time. Fine.',
 'Am Morgen führt Serana die Gruppe durch eine enge Schlucht. Plötzlich ist sie verschwunden.':'In the morning, Serana leads the group through a narrow gorge. Suddenly she is gone.',
 'Von den Felsen springen Bewaffnete herab. Kopfgeldjäger, mit dem Siegel des Ordens auf den Schilden.':'Armed men leap down from the rocks. Bounty hunters, the Order\'s seal on their shields.',
 'Kopfgeldjäger':'Bounty Hunter',
 'Da ist {er|sie}. Genau wie die Rothaarige gesagt hat. Dreihundert Gold für {den Siegelträger|die Siegelträgerin}, lebend.':'There {he|she} is. Just like the redhead said. Three hundred gold for the seal-bearer, alive.',
 'Ein Hinterhalt!':'An ambush!',
 'Als der letzte Jäger fällt, tritt Serana hinter einem Felsen hervor. Sie klatscht langsam in die Hände.':'As the last hunter falls, Serana steps out from behind a rock. She claps slowly.',
 'Beeindruckend. Wirklich. Ich musste wissen, ob Ihr den Preis wert seid, den man auf Euch zahlt.':'Impressive. Truly. I had to know if you were worth the price on your head.',
 'Du hast uns verkauft.':'You sold us out.',
 'Ich habe Euch geprüft. Und das Gold für den Hinweis habe ich schon. Wir haben beide gewonnen, oder?':'I tested you. And I already have the gold for the tip. We both won, didn\'t we?',
 'Nox knurrt sie an. Serana sieht zum ersten Mal unsicher aus.':'Nox growls at her. For the first time, Serana looks unsure.',
 'Ich hab mal gesagt, die hat Mumm. Ich nehm’s nicht zurück. Ich hab nur nicht gesagt, dass ich ihr traue.':'I said she had guts. I don\'t take it back. I just never said I trust her.',
 'Was tut Kael mit Serana?':'What does Kael do with Serana?','Was tut Kaela mit Serana?':'What does Kaela do with Serana?',
 'Ihr verzeihen':'Forgive her','Sie fortschicken':'Send her away',
 'Einmal. Ein einziges Mal, Serana.':'Once. Just this once, Serana.',
 'Mehr brauche ich nicht. Ihr seid zu gut für diese Welt, Kael. Das macht Euch so nützlich.':'That\'s all I need. You\'re too good for this world, Kael. That\'s what makes you so useful.',
 'Mehr brauche ich nicht. Ihr seid zu gut für diese Welt, Kaela. Das macht Euch so nützlich.':'That\'s all I need. You\'re too good for this world, Kaela. That\'s what makes you so useful.',
 'Sie lächelt. Kael weiß nicht, ob das Lächeln {ihm|ihr} gilt oder dem Gold in ihrer Tasche.':'She smiles. Kael can\'t tell if the smile is for {him|her} or for the gold in her pocket.',
 'Geh. Und lass dich nicht mehr blicken.':'Go. And don\'t show your face again.',
 'Wie Ihr wollt. Aber merkt Euch eins, Siegelträger: Wer einmal von mir weiß, wo Ihr schlaft, der weiß es für immer.':'As you wish. But remember one thing, seal-bearer: once I know where you sleep, I know it forever.',
 'Serana verschwindet zwischen den Felsen. Zurück bleibt nur der Geruch von kaltem Rauch.':'Serana vanishes among the rocks. All that remains is the smell of cold smoke.',
 'Kael. Ich schulde Euch etwas. Die Wahrheit, zur Abwechslung. Oder etwas, das sich so anhört.':'Kael. I owe you something. The truth, for a change. Or something that sounds like it.',
 'Kaela. Ich schulde Euch etwas. Die Wahrheit, zur Abwechslung. Oder etwas, das sich so anhört.':'Kaela. I owe you something. The truth, for a change. Or something that sounds like it.',
 'Jetzt will ich sehen, wie Eure Geschichte ausgeht. Danach entscheide ich, wem ich das Ende verkaufe.':'Now I want to see how your story ends. Then I\'ll decide who I sell the ending to.',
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
 'Eine Diebin namens Serana reist jetzt mit uns. Sie wollte uns nachts am Feuer ausrauben. Das Licht wirkt auch durch krumme Hände.':'A thief named Serana travels with us now. She tried to rob us by the fire at night. The Light works even through crooked hands.',
 'Serana reist mit uns. Sie lobt jeden, der ihr zuhört. Ich weiß nie, ob sie mich mag oder ob ich nur gerade zahle.':'Serana travels with us. She flatters anyone who listens. I never know if she likes me or if I\'m just the one paying.',
 'Serana reist mit uns. Sie sieht mich an, als wüsste sie, wie meine Geschichte ausgeht. Ich wünschte, sie würde es mir sagen.':'Serana travels with us. She looks at me as if she knows how my story ends. I wish she would tell me.',
 'Sie hat nach dem Siegel gesehen. Nicht nach mir.':'She was looking at the seal. Not at me.',
 'Nox':'Nox',
 'Krallenschienen':'Claw Guards','Stahlkrallen':'Steel Claws','Sonnenkrallen':'Sun Claws','Wolfsharnisch':'Wolf Harness','Wolfsritter-Harnisch':'Wolf Knight Barding','Stirnplatte':'Brow Plate',
 'Wolfsbiss':'Wolf Bite','Heulen':'Howl','Reißen':'Rend','Rudelsturm':'Pack Storm','Mondgeheul':'Moon Howl',
 'Schneller Biss. Trifft öfter kritisch.':'A quick bite. Lands critical hits more often.',
 'Schüchtert alle Gegner ein: ihr Angriff sinkt für 3 Runden.':'Cows all enemies: their attack drops for 3 rounds.',
 'Wilder Sprung. Durchbricht die Abwehr des Gegners.':'A savage leap that breaks through the enemy\'s guard.',
 'Fährte':'Scent','Wunden lecken':'Lick Wounds','Treuer Schutz':'Loyal Guard','Nachtjagd':'Night Hunt','Nox wacht':'Nox guards','Angriff ↓ Fährte':'Attack ↓ Scent','Deckung bricht':'Guard broken',
 'Nox nimmt die Witterung auf. Der Gegner erleidet 3 Runden lang mehr Schaden.':'Nox picks up the scent. The enemy takes more damage for 3 rounds.',
 'Heilt einen Verbündeten und nimmt Gift, Schlaf und Blindheit.':'Heals an ally and cures poison, sleep and blindness.',
 'Nox fängt 3 Runden lang die Hälfte des Schadens für einen Verbündeten ab.':'For 3 rounds, Nox takes half the damage meant for an ally.',
 'Vier Bisse aus der Dunkelheit. Stärker gegen echte Schatten und Gegner mit Fährte.':'Four bites out of the dark. Stronger against real shadows and enemies marked by Scent.',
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
 'Feldherr Magnus führt sie. So große Wölfe gibt es erst, seit er sich um die Zucht kümmert.':'Lord Marshal Magnus leads them. The wolves have only grown this big since he took over the breeding.',
 '...Der Mann im roten Mantel hatte einen Wolf an seiner Seite.':'...The man in the red cloak had a wolf at his side.',
 'Nox stellt sich vor Kael. Sein Nackenfell sträubt sich.':'Nox steps in front of Kael. His hackles rise.',
 'Der Wolf lebt noch. Ich habe ihn dir selbst aus dem Zwinger geholt, an deinem fünften Geburtstag.':'The wolf still lives. I took him from the kennels for you myself, on your fifth birthday.',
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
