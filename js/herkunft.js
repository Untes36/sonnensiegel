// Sunseal · Hinweise auf die Herkunft der Nachtwesen: Wächterstein im Nebelwald, Buch der Stifter, Käfig im Zwinger
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach hauptziel.js, vor start.js).
/* Lore (David, 22.12.2026): Werwölfe waren die Hainwächter des Alten Kreises, Vampire die ersten hohen Herren des Sonnenordens.
   Nox und die Kriegswölfe tragen Werwolfblut. Das Spiel deutet es nur an, niemand erklärt es ganz.
   Die Toten holten Livia, weil sie als Letzte für sie sang. Werwölfe und Vampire bleiben auch nach ihrer Erlösung. */

/* ---------- Der Wächterstein im Nebelwald ---------- */
ORT_BILD.waechterstein=function(R,x,y){// alter Stein mit Wolfskopf, Speer und Moos
  const p=.5+.5*Math.sin(now/1100);
  R(x-1,y+12,18,4,'#141a16');R(x+1,y-14,14,28,'#141a16');R(x+3,y-16,10,2,'#141a16');
  R(x+2,y-13,12,26,'#6c7468');R(x+4,y-15,8,2,'#6c7468');R(x+2,y-13,2,26,'#8c9486');R(x+12,y-13,2,26,'#4c544a');
  // Wolfskopf: Ohren, Stirn, Schnauze
  R(x+4,y-12,2,3,'#343c34');R(x+10,y-12,2,3,'#343c34');R(x+4,y-9,8,4,'#343c34');R(x+6,y-5,4,3,'#343c34');
  g.save();g.globalAlpha=.35+.5*p;R(x+5,y-8,2,1,'#f0b020');R(x+9,y-8,2,1,'#f0b020');g.restore();
  // Menschenkörper mit Speer
  R(x+6,y-1,4,6,'#343c34');R(x+6,y+5,1,4,'#343c34');R(x+9,y+5,1,4,'#343c34');R(x+12,y-4,1,14,'#343c34');R(x+10,y,2,1,'#343c34');
  // herausgeschlagene Namen und Moos
  R(x+4,y+10,8,1,'#9aa294');R(x+2,y-13,5,2,'#4e7a40');R(x+3,y-11,2,1,'#6a9a54');R(x+2,y+6,2,6,'#4e7a40');R(x-1,y+11,6,3,'#4e7a40');R(x+10,y+12,7,2,'#3e6434');R(x+1,y+11,2,1,'#6a9a54');
};
async function hkStein(){
  const f=S.flags;
  if(f.wa_rhovan===1){f.hkStein=1;return Nar('Der Stein mit dem Wolfskopf. Unter der Figur steht wieder ein Name, frisch mit einer Kralle eingeritzt: Rhovan.')}
  if(f.hkStein)return Nar('Der Stein mit dem Wolfskopf. Unter der Figur fehlen noch immer die Namen.');
  f.hkStein=1;
  await Nar('Am Rand der Lichtung steht ein alter Stein, halb vom Moos verschluckt. Jemand hat eine Figur hineingeschlagen: der Körper eines Menschen, der Kopf eines Wolfs, ein Speer in der Hand.');
  await Nar('„Wir wachen über den Hain. Bei Tag mit dem Speer. Bei Nacht, wie der Mond uns ruft.“ Darunter standen einmal Namen. Jemand hat sie sorgfältig weggemeißelt.');
  if(has('wolf')){await Nar('Nox setzt sich neben den Stein und sieht in den Wald hinaus. Niemand hat es ihm befohlen.');await No('*spitzt die Ohren*','ernst')}
  if(has('lyra'))await Ly('Eine Wache. Kein Ungeheuer. Wer das gemacht hat, war stolz auf sie.');
  if(has('brann'))await Br('Und wer die Namen weggemacht hat, hat sich geschämt. So sorgfältig ist man nicht aus Wut.');
  if(f.halbwolf)await Nar('Kael legt die Hand auf den Stein. Das Blut in den Fingern pocht, als würde es etwas wiedererkennen.');
  await K(S.seal?'Ein Götzenbild. Kein Wunder, dass es hier nachts heult.':'Die Werwölfe haben hier Wache gehalten. Und dann hat man ihre Namen gelöscht.');
  save();
}
/* Hedda erzählt von den Hainwächtern, sobald Kael den Stein kennt */
const hkHeddaOk=()=>S.flags.hkStein&&S.flags.kreisHilfe&&!S.flags.hkHedda;
async function hkHedda(){
  const f=S.flags;f.hkHedda=1;
  await K('Im Nebelwald steht ein Stein. Ein Mensch mit einem Wolfskopf.');
  await He('Die Hainwächter. Unsere Besten. Sie haben sich dem Mond versprochen, damit nachts niemand den Hain anzündet.');
  await He('Es gab ein Lied, das sie am Morgen zurückholte. Dann lag eines Tages ein Schäfer tot im Gras, und wir bekamen Angst vor ihnen.');
  await He('Wir haben sie fortgeschickt. Ohne das Lied. Ihre Namen haben wir selbst aus dem Stein geschlagen.');
  if(S.seal){await K('Dann sind sie trotzdem Ungeheuer.');await He('Ja. Aber es sind unsere, Kael. Wir haben sie gemacht, als wir die Tür zugesperrt haben.')}
  else{await K('Und jetzt heulen sie vor eurer Tür.');await He('Jede Nacht. Ich bleibe wach und höre zu. Das ist das Mindeste.')}
  if(bund()==='kreis')await He('Den alten Titel trägst jetzt du. Darum sollst du wissen, was er sie gekostet hat.');
  if(f.halbwolf)await He('Du riechst nach ihnen. Ich frage nicht. Aber wenn der Mond voll ist, summ etwas. Irgendetwas. Es hilft.');
  save();
}
{const alt=talkHedda;talkHedda=async function(){if(hkHeddaOk())await hkHedda();return alt()}}
{const alt=hsHedda;hsHedda=async function(){if(hkHeddaOk())await hkHedda();return alt()}}

/* ---------- Das Buch der Stifter im Archiv ---------- */
async function hkBuch(){
  const f=S.flags;
  if(f.hkBuch)return Nar('Das Buch der Stifter. Zwölf blasse Gesichter sehen Kael an.');
  f.hkBuch=1;
  await Nar('Ein Buch mit goldenem Schnitt: „Die Stifter. Zwölf hohe Herren und Damen, die das Licht nach Aurenhall brachten.“ Zu jedem Namen gehört ein Bild. Hohe Kragen, blasse Haut, höfliches Lächeln.');
  await Nar('„Als sie alt wurden, wandten sie die Siegel gegen sich selbst, damit das Licht sie nie verlässt. Seither hat keiner von ihnen den Tag gesehen.“ Bei keinem Namen steht ein Todesjahr.');
  await Nar('Am Rand steht in der Schrift des Archivars: „Zwölf Särge in der Krypta. Ich habe nachgesehen. Alle leer. Der Hohepriester sagt, ich soll nicht mehr nachsehen.“');
  if(has('cassian'))await say('Cassian','Das sind Heilige, Kael. Als Kind habe ich vor ihren Bildern gebetet.');
  if(has('lyra'))await Ly('Sie wollten nicht sterben. Und keiner hat sie gefragt, was sie stattdessen werden.');
  if(has('brann'))await Br('Blass, vornehm, nur nachts unterwegs. Solchen Herren bin ich schon begegnet. Einer wollte meinen Hals.');
  await K(S.seal?'Das Licht hat sie zu sich geholt. Mehr steht da nicht. Mehr steht da nicht.':'Der Orden warnt vor den Vampiren. Er sagt nur nicht, dass er sie beim Namen kennt.');
  save();
}

/* ---------- Der Käfig im Zwinger ---------- */
async function ragnaKaefig(){
  const f=S.flags;f.kaefig=1;
  await K('Wie alt werden deine Wölfe eigentlich?');
  await RA('Ein Wolf aus dem Wald? Zwölf Jahre, wenn er Glück hat. Grau, der vom Marschall, ist älter als du.');
  if(has('wolf'))await RA('Und dein Kleiner läuft auch noch wie ein Junger. Hast du dich nie gewundert?');
  await Nar('Ragna sieht sich um, ob jemand zuhört.');
  await RA('Hinten im Hof stand früher ein Käfig. Silberne Stangen. Was darin saß, hat nachts geheult. Und am Tag hat es mich höflich um Wasser gebeten.');
  await RA('Der Feldherr wollte größere Wölfe. Im Frühling kam der erste neue Wurf. Im Herbst war der Käfig leer, und die Stangen waren nach außen gebogen.');
  if(S.seal){await K('Ein Werwolf? Mitten in Aurenhall? Das hätte der Orden nie erlaubt.');await RA('Der Orden hat den Käfig gesegnet, Kind.')}
  else{await K('Sie tragen sein Blut. Alle.');await RA('Das hast du gesagt. Ich bin eine alte Frau und rede mit Wölfen.')}
  if(has('wolf'))await No('*legt den Kopf schief*','freundlich');
  save();
}

/* ---------- Fundorte, Nebenziele, Tagebuch ---------- */
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt(),f=S.flags;
  if(S.map==='wald')a.push({id:'hkstein',x:16,y:1,prop:'waechterstein',talk:hkStein});
  if(S.map==='archiv'&&f.archiv)a.push({id:'hkbuch',x:13,y:1,item:!f.hkBuch,spot:!!f.hkBuch,talk:hkBuch});
  return a;
}}
{const alt=fqSide;fqSide=function(){
  const s=alt(),f=S&&S.flags;if(!f||f.endB)return s;
  if(f.wald&&!f.hkStein)s.push(nz('hkstein','Am Rand der Lichtung im Norden des Nebelwalds steht ein alter Stein mit einem Wolfskopf.',{map:'wald',id:'hkstein'}));
  if(f.archiv&&!f.hkBuch)s.push(nz('hkbuch','Im Archiv unter der Kathedrale liegt ein Buch über die Stifter des Ordens.',archivZiel('hkbuch')));
  return s;
}}
TB.push(
 {k:'hkstein',w:f=>f.hkStein,n:'Der Wächterstein',t:[
  'Im Nebelwald steht ein Götzenbild: ein Mensch mit dem Kopf eines Wolfs. Der Schattenglaube betet offenbar seine eigenen Ungeheuer an.',
  'Der Stein im Nebelwald zeigt eine Wache, kein Ungeheuer. Jemand hat die Namen darunter weggemeißelt.',
  'Die Werwölfe waren einmal Wächter. Man hat sie gerufen, gefürchtet und dann vergessen. Ich weiß, wie leicht das geht.']},
 {k:'hkbuch',w:f=>f.hkBuch,n:'Die Stifter',t:[
  'Zwölf Heilige haben den Orden gegründet. Das Licht hat sie zu sich geholt. Der Archivar muss sich mit den Särgen geirrt haben.',
  'Zwölf Särge, alle leer. Seit die Stifter das Siegel gegen sich selbst gewandt haben, hat sie keiner mehr bei Tag gesehen.',
  'Die Vampire tragen die Gesichter unserer Heiligen. Der Orden weiß es. Er hat nur aufgehört nachzusehen.']},
 {k:'kaefig',w:f=>f.kaefig,n:'Der Käfig im Zwinger',t:[
  'Ragna erzählt von einem Käfig mit silbernen Stangen. Alte Leute erzählen viel.',
  'Ein Wesen, das nachts heult und am Tag um Wasser bittet. Und danach wurden die Wölfe größer. Ich sehe Nox jetzt länger an.']}
);

/* ---------- Englisch ---------- */
wrEN({
 'Der Stein mit dem Wolfskopf. Unter der Figur fehlen noch immer die Namen.':'The stone with the wolf’s head. The names beneath the figure are still missing.',
 'Am Rand der Lichtung steht ein alter Stein, halb vom Moos verschluckt. Jemand hat eine Figur hineingeschlagen: der Körper eines Menschen, der Kopf eines Wolfs, ein Speer in der Hand.':'At the edge of the clearing stands an old stone, half swallowed by moss. Someone carved a figure into it: a human body, the head of a wolf, a spear in its hand.',
 '„Wir wachen über den Hain. Bei Tag mit dem Speer. Bei Nacht, wie der Mond uns ruft.“ Darunter standen einmal Namen. Jemand hat sie sorgfältig weggemeißelt.':'“We watch over the grove. By day with the spear. By night, as the moon calls us.” There were names below it once. Someone has carefully chiseled them away.',
 'Nox setzt sich neben den Stein und sieht in den Wald hinaus. Niemand hat es ihm befohlen.':'Nox sits down beside the stone and looks out into the forest. Nobody told him to.',
 '*spitzt die Ohren*':'*pricks up his ears*',
 'Eine Wache. Kein Ungeheuer. Wer das gemacht hat, war stolz auf sie.':'A guard. Not a monster. Whoever made this was proud of them.',
 'Und wer die Namen weggemacht hat, hat sich geschämt. So sorgfältig ist man nicht aus Wut.':'And whoever took the names off was ashamed. Nobody’s that careful when they’re angry.',
 'Kael legt die Hand auf den Stein. Das Blut in den Fingern pocht, als würde es etwas wiedererkennen.':'Kael lays a hand on the stone. The blood in those fingers throbs, as if it recognized something.',
 'Ein Götzenbild. Kein Wunder, dass es hier nachts heult.':'An idol. No wonder there’s howling here at night.',
 'Die Werwölfe haben hier Wache gehalten. Und dann hat man ihre Namen gelöscht.':'The werewolves stood guard here. And then someone erased their names.',
 'Im Nebelwald steht ein Stein. Ein Mensch mit einem Wolfskopf.':'There’s a stone in the Mistwood. A person with a wolf’s head.',
 'Die Hainwächter. Unsere Besten. Sie haben sich dem Mond versprochen, damit nachts niemand den Hain anzündet.':'The grove wardens. The best of us. They pledged themselves to the moon so no one could burn the grove at night.',
 'Es gab ein Lied, das sie am Morgen zurückholte. Dann lag eines Tages ein Schäfer tot im Gras, und wir bekamen Angst vor ihnen.':'There was a song that brought them back each morning. Then one day a shepherd lay dead in the grass, and we grew afraid of them.',
 'Wir haben sie fortgeschickt. Ohne das Lied. Ihre Namen haben wir selbst aus dem Stein geschlagen.':'We sent them away. Without the song. We struck their names from the stone ourselves.',
 'Dann sind sie trotzdem Ungeheuer.':'Then they’re still monsters.',
 'Ja. Aber es sind unsere, Kael. Wir haben sie gemacht, als wir die Tür zugesperrt haben.':'Yes. But they’re ours, Kael. We made them when we locked the door.',
 'Und jetzt heulen sie vor eurer Tür.':'And now they howl at your door.',
 'Jede Nacht. Ich bleibe wach und höre zu. Das ist das Mindeste.':'Every night. I stay awake and listen. It’s the least I can do.',
 'Den alten Titel trägst jetzt du. Darum sollst du wissen, was er sie gekostet hat.':'The old title is yours now. So you should know what it cost them.',
 'Du riechst nach ihnen. Ich frage nicht. Aber wenn der Mond voll ist, summ etwas. Irgendetwas. Es hilft.':'You smell of them. I won’t ask. But when the moon is full, hum something. Anything. It helps.',
 'Das Buch der Stifter. Zwölf blasse Gesichter sehen Kael an.':'The Book of the Founders. Twelve pale faces look up at Kael.',
 'Ein Buch mit goldenem Schnitt: „Die Stifter. Zwölf hohe Herren und Damen, die das Licht nach Aurenhall brachten.“ Zu jedem Namen gehört ein Bild. Hohe Kragen, blasse Haut, höfliches Lächeln.':'A book with gilded edges: “The Founders. Twelve lords and ladies who brought the Light to Aurenhall.” Each name has a portrait. High collars, pale skin, polite smiles.',
 '„Als sie alt wurden, wandten sie die Siegel gegen sich selbst, damit das Licht sie nie verlässt. Seither hat keiner von ihnen den Tag gesehen.“ Bei keinem Namen steht ein Todesjahr.':'“When they grew old, they turned the seals on themselves, so that the Light would never leave them. None of them has seen the day since.” Not one of the names has a year of death.',
 'Am Rand steht in der Schrift des Archivars: „Zwölf Särge in der Krypta. Ich habe nachgesehen. Alle leer. Der Hohepriester sagt, ich soll nicht mehr nachsehen.“':'In the margin, in the archivist’s hand: “Twelve coffins in the crypt. I looked. All empty. The High Priest says I am to stop looking.”',
 'Das sind Heilige, Kael. Als Kind habe ich vor ihren Bildern gebetet.':'Those are saints, Kael. I prayed to their portraits as a child.',
 'Sie wollten nicht sterben. Und keiner hat sie gefragt, was sie stattdessen werden.':'They didn’t want to die. And nobody asked them what they’d become instead.',
 'Blass, vornehm, nur nachts unterwegs. Solchen Herren bin ich schon begegnet. Einer wollte meinen Hals.':'Pale, posh, only out at night. I’ve met gentlemen like that. One of them wanted my neck.',
 'Das Licht hat sie zu sich geholt. Mehr steht da nicht. Mehr steht da nicht.':'The Light called them home. That’s all it says. That’s all it says.',
 'Der Orden warnt vor den Vampiren. Er sagt nur nicht, dass er sie beim Namen kennt.':'The Order warns us about the vampires. It just doesn’t mention that it knows them by name.',
 'Wie alt werden deine Wölfe eigentlich?':'How old do your wolves get, anyway?',
 'Ein Wolf aus dem Wald? Zwölf Jahre, wenn er Glück hat. Grau, der vom Marschall, ist älter als du.':'A wolf from the forest? Twelve years, if he’s lucky. Grau, the Marshal’s wolf, is older than you are.',
 'Und dein Kleiner läuft auch noch wie ein Junger. Hast du dich nie gewundert?':'And your little one still runs like a pup. Did you never wonder?',
 'Ragna sieht sich um, ob jemand zuhört.':'Ragna glances around to see if anyone is listening.',
 'Hinten im Hof stand früher ein Käfig. Silberne Stangen. Was darin saß, hat nachts geheult. Und am Tag hat es mich höflich um Wasser gebeten.':'There used to be a cage at the back of the yard. Silver bars. What sat inside howled at night. And by day it asked me, very politely, for water.',
 'Der Feldherr wollte größere Wölfe. Im Frühling kam der erste neue Wurf. Im Herbst war der Käfig leer, und die Stangen waren nach außen gebogen.':'The Lord Marshal wanted bigger wolves. The first new litter came in spring. By autumn the cage was empty, and the bars were bent outward.',
 'Ein Werwolf? Mitten in Aurenhall? Das hätte der Orden nie erlaubt.':'A werewolf? In the middle of Aurenhall? The Order would never have allowed it.',
 'Der Orden hat den Käfig gesegnet, Kind.':'The Order blessed the cage, child.',
 'Sie tragen sein Blut. Alle.':'They carry its blood. All of them.',
 'Das hast du gesagt. Ich bin eine alte Frau und rede mit Wölfen.':'You said that, not me. I’m an old woman who talks to wolves.',
 '*legt den Kopf schief*':'*tilts his head*',
 'Am Rand der Lichtung im Norden des Nebelwalds steht ein alter Stein mit einem Wolfskopf.':'At the edge of the clearing in the north of the Mistwood stands an old stone with a wolf’s head.',
 'Im Archiv unter der Kathedrale liegt ein Buch über die Stifter des Ordens.':'In the archive under the cathedral lies a book about the founders of the Order.',
 // Zusätze in älteren Szenen (nachtwesen.js, fraktion.js, mutter.js)
 'Wir waren einmal Wächter. Bei Tag mit dem Speer, bei Nacht mit den Zähnen. Dann wollte uns keiner mehr, und wir haben vergessen, was wir bewacht haben.':'We were guardians once. By day with the spear, by night with our teeth. Then nobody wanted us any more, and we forgot what we were guarding.',
 'Der Kleine riecht nach dem Käfig in Aurenhall. Und ein wenig nach mir.':'The little one smells of the cage in Aurenhall. And a little of me.',
 '„Das war unser Hain.“':'“That was our grove.”','„Das Sonnensiegel? Ich trug es zuerst.“':'“The Sun Seal? I wore it first.”','„Mein Bild hängt in eurer Kathedrale.“':'“My portrait hangs in your cathedral.”',
 'Sie war die Letzte, die noch für die Toten gesungen hat. Die Toten hatten sie gern. Zu gern. Eines Tages kam sie nicht mehr.':'She was the last one who still sang for the dead. The dead were fond of her. Too fond. One day she stopped coming.',
 'Die Toten haben mich nicht aus Hass geholt. Ich war die Letzte, die für sie gesungen hat. Sie wollten nur, dass das Lied nicht aufhört.':'The dead didn’t take me out of hatred. I was the last one who sang for them. They only wanted the song to go on.',
 'Nur die alten Kinder der Nacht blieben. Bei Vollmond heulte es noch immer am Hain, und in Aurenhall gab es Fenster, hinter denen nie eine Kerze brannte.':'Only the old children of the night remained. At full moon there was still howling by the grove, and in Aurenhall there were windows where no candle ever burned.',
 // Tagebuch
 'Der Wächterstein':'The Warden Stone','Die Stifter':'The Founders','Der Käfig im Zwinger':'The Cage in the Kennels',
 'Im Nebelwald steht ein Götzenbild: ein Mensch mit dem Kopf eines Wolfs. Der Schattenglaube betet offenbar seine eigenen Ungeheuer an.':'There is an idol in the Mistwood: a person with the head of a wolf. The shadow faith seems to worship its own monsters.',
 'Der Stein im Nebelwald zeigt eine Wache, kein Ungeheuer. Jemand hat die Namen darunter weggemeißelt.':'The stone in the Mistwood shows a guard, not a monster. Someone chiseled away the names beneath it.',
 'Die Werwölfe waren einmal Wächter. Man hat sie gerufen, gefürchtet und dann vergessen. Ich weiß, wie leicht das geht.':'The werewolves were guardians once. They were called, then feared, then forgotten. I know how easily that happens.',
 'Zwölf Heilige haben den Orden gegründet. Das Licht hat sie zu sich geholt. Der Archivar muss sich mit den Särgen geirrt haben.':'Twelve saints founded the Order. The Light called them home. The archivist must have been wrong about the coffins.',
 'Zwölf Särge, alle leer. Seit die Stifter das Siegel gegen sich selbst gewandt haben, hat sie keiner mehr bei Tag gesehen.':'Twelve coffins, all empty. Since the founders turned the seal on themselves, no one has seen them by day.',
 'Die Vampire tragen die Gesichter unserer Heiligen. Der Orden weiß es. Er hat nur aufgehört nachzusehen.':'The vampires wear the faces of our saints. The Order knows. It just stopped looking.',
 'Ragna erzählt von einem Käfig mit silbernen Stangen. Alte Leute erzählen viel.':'Ragna talks about a cage with silver bars. Old people talk a lot.',
 'Ein Wesen, das nachts heult und am Tag um Wasser bittet. Und danach wurden die Wölfe größer. Ich sehe Nox jetzt länger an.':'Something that howls at night and asks for water by day. And after that, the wolves grew bigger. I look at Nox for longer now.'
});
