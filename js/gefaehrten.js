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

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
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
