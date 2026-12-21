// Sunseal · Eigene Hauptziele: Wer sich dem Alten Kreis oder der Letzten Dämmerung anschließt, bekommt ab Kapitel 3 eine eigene Geschichte
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach hauptsitz.js, vor start.js).
/* Ablauf: Einladung (hs_kreis / hs_daemmerung) → Beitritt im Hauptsitz → Aufgabe → Dornenklamm → Höhle → Ende.
   hk / hd: 1 Aufgabe angenommen, 2 erfüllt. hkS1–3 = Steine, hdF1–3 = gelöschte Sonnenfeuer.
   hsKlamm: 'k' oder 'd', sobald der Weg zur Höhle über die Fraktion geöffnet wurde. Ab dann ist die Wahl fest. */

/* ---------- Zustand ---------- */
// Auf welchem eigenen Weg ist Kael? '' = der Weg des Ordens (auch für Spielstände, die schon in der Klamm waren)
function hsWeg(){
  if(!S||S.tt||S.rb)return'';const f=S.flags,b=bund();
  if(!f.hexe||S.chap<3||f.route||f.endB||f.lichtWeg||f.endA)return'';
  if(f.klamm&&!f.hsKlamm)return'';
  if(f.hsKlamm)return f.hsKlamm;
  return b==='kreis'&&!f.kEnde?'k':b==='daemmerung'&&!f.dEnde?'d':'';
}
const HK_STEINE=['hkS1','hkS2','hkS3'],HD_FEUER=['hdF1','hdF2','hdF3'];
const hsSteinN=()=>HK_STEINE.filter(k=>S.flags[k]).length,hsFeuerN=()=>HD_FEUER.filter(k=>S.flags[k]).length;
const hsKreisZu=()=>!!(S.flags.kEnde||S.flags.kreisVerrat&&!S.flags.kreisHilfe);
// Ewige Nacht: sobald alle drei Sonnenfeuer aus sind, bis das Ritual gebrochen ist
const hsNacht=()=>!!(S&&(S.flags.hd||0)>=2&&!S.flags.hsIgn&&!S.tt&&!S.rb);
{const alt=IMMER_NACHT.has.bind(IMMER_NACHT);IMMER_NACHT.has=m=>alt(m)||hsNacht()&&OUTDOOR.has(m)}

/* ---------- Texte ---------- */
szNeu({
 hSpaeter:[['Mutter Hedda','Der Kreis hat einen Ort, an dem er zu Hause ist. Den zeige ich dir. Noch nicht heute.','The Circle has a place it calls home. I’ll show it to you. Just not today.'],
  ['Mutter Hedda','Erst muss ich wissen, was du tust, wenn du im Nebelwald vor jemandem stehst, der keine Waffe hat.','First I need to know what you do when you stand in the Mistwood before someone who isn’t armed.']],
 hEinladung:[['Mutter Hedda','Die Frau auf der Lichtung war eine von uns, Kael. Ich habe drei Nächte überlegt, ob ich dir je wieder die Tür öffne.','The woman in the clearing was one of ours, Kael. I spent three nights wondering whether I would ever open a door to you again.'],
  ['K','Und?','And?'],
  ['Mutter Hedda','Ich bin alt. Ich habe nicht genug Zeit, um jemanden aufzugeben, der noch fragt.','I’m old. I don’t have enough time left to give up on somebody who still asks questions.'],
  ['Mutter Hedda','Geh zur Lichtung im Norden des Nebelwalds. Dort, wo sie stand, öffnet sich jetzt die Erde für dich. Der Ort heißt Wurzelgrund. Ich warte unten.','Go to the clearing in the north of the Mistwood. Where she stood, the earth will open for you now. The place is called Rootdeep. I’ll be waiting below.']],
 dSpaeter:[['','Ein violetter Blick streift Kaels Siegel.','A violet gaze brushes across Kael’s seal.'],
  ['K','Ihr redet von einer Halle. Zeigt sie mir.','You keep speaking of a hall. Show it to me.']],
 dSpaeterI:[['Ignacius','Die Halle öffnet sich nur für Augen, die schon müde sind vom Licht. Euer Krieg ist noch zu jung. Kommt wieder, wenn er Euch etwas gekostet hat.','The hall opens only to eyes that have grown weary of the light. Your war is still too young. Come back when it has cost you something.']],
 dSpaeterN:[['Schwester Nyra','Die Halle öffnet sich nur für Augen, die schon müde sind vom Licht. Deine sind es noch nicht. Komm wieder.','The hall opens only to eyes that have grown weary of the light. Yours haven’t, not yet. Come back later.']],
 dEinladungI:[['Ignacius','Eure Heilerin ist fort, nicht wahr? Man sieht es an der Art, wie Ihr Euch umdreht.','Your healer has left you, hasn’t she? One can tell by the way you keep glancing back.'],
  ['Ignacius','Kommt nach Kessel. Im Nordosten der Ruinen ist das Glas gebrochen. Darunter führt eine Treppe in unsere Halle. Heute Nacht ist sie für Euch offen.','Come to Kessel. In the northeast of the ruins, the glass has split. Beneath it, a stair leads down to our hall. Tonight it stands open for you.']],
 dEinladungN:[['Schwester Nyra','Eure Heilerin ist fort. Der Prediger hat davon gehört. Er will dich sehen, unten in der Halle.','Your healer is gone. The preacher heard about it. He wants to see you, down in the hall.'],
  ['Schwester Nyra','Im Nordosten der Ruinen, wo das Glas gebrochen ist. Die Treppe ist jetzt offen. Und Kael: Hör ihm genau zu. Auch auf das, was er auslässt.','In the northeast of the ruins, where the glass has split. The stair is open now. And Kael: listen to him carefully. Listen to what he leaves out, too.']],
 zuFest:[['','Der Nebel über der Dornenklamm ist schon offen. Für einen anderen Weg ist es zu spät. Kael geht diesen zu Ende.','The mist over the Thorn Gorge has already parted. It is too late for another road. Kael will walk this one to its end.']],

 // --- Alter Kreis ---
 kAnkunft:[['','Die Erde schließt sich über euch wie ein Atemzug. Es riecht nach Regen, Rauch und Suppe.','The earth closes above you like a held breath. It smells of rain, smoke and soup.'],
  ['','Zwischen den Wurzeln stehen kleine Häuser. Und überall Schatten. Dutzende. Sie weichen vor Kael zurück.','Small houses stand among the roots. And everywhere, shadows. Dozens of them. They shrink back from Kael.',hsBlind],
  ['K','Das ist ein Nest. Hedda, das ist ein ganzes Nest!','This is a nest. Hedda, this is a whole nest of them!',hsBlind],
  ['Mutter Hedda','Einundvierzig. Mit dem Säugling. Nimm die Hand vom Schwert, Kind. Sie haben mehr Angst als du.','Forty-one. Counting the baby. Take your hand off that sword, child. They’re more frightened than you are.'],
  ['Nox','*geht zu dem kleinsten Schatten und legt sich davor*','*walks over to the smallest shadow and lies down in front of it*',()=>has('wolf')]],
 kFremd:[['Mutter Hedda','Sieh dich um. Rede mit ihnen. Oder hör wenigstens zu. Wenn du bleiben willst, sag es mir.','Look around. Talk to them. Or at least listen. If you want to stay, tell me.']],
 kWenig:[['Mutter Hedda','Du bist mein Gast, Kael. Mehr noch nicht. Die Leute hier müssen erst lernen, dir zu trauen.','You’re my guest, Kael. Not more than that, not yet. The people here must first learn to trust you.']],
 kAuftrag:[['Mutter Hedda','Jetzt zeige ich dir, worum es geht. Siehst du den leeren Kreis im Boden? Da lagen einmal drei Steine.','Now let me show you what this is all about. See the empty circle in the ground? Three stones used to lie there.'],
  ['Mutter Hedda','Die ersten Siegel. Kein Gold, kein Gebet. Wer sie berührte, sah seine Toten, damit er um sie weinen konnte.','The first seals. No gold, no prayers. Whoever touched them saw their dead, so they could weep for them.'],
  ['Mutter Hedda','Aurelian hat sie gestohlen und umgedreht. Jedes Sonnensiegel lebt von ihnen. Auch deins.','Aurelian stole them and turned them around. Every sun seal feeds on them. Yours, too.'],
  ['K','Und wenn die Steine zurückkommen?','And if the stones come back?'],
  ['Mutter Hedda','Dann zeigen die Siegel wieder, wofür sie gemacht wurden. Im ganzen Reich. In einer einzigen Nacht.','Then the seals will show what they were made to show. All across the realm. In a single night.'],
  ['Mutter Hedda','Einer liegt im Archiv unter der Kathedrale, hinter dem großen Pult. Einer steckt im Kerker der Sonnenburg, dort, wo die Ketten rasseln. Und einer liegt tief in der Mine am Grenzweg.','One lies in the archive beneath the cathedral, behind the great lectern. One is in the dungeon of Sunhold Castle, down where the chains rattle. And one lies deep in the mine on the Border Road.'],
  ['K','Ich habe mein Leben lang beschützt, was das Licht mir gezeigt hat. Jetzt hole ich ihm die Augen zurück.','All my life I’ve protected what the Light showed me. Now I’ll bring it back its eyes.'],
  ['Mutter Hedda','{Mein Junge|Mein Mädchen}. Das war fast schon weise. Iss vorher etwas.','My dear {boy|girl}. That was almost wise. Eat something before you go.']],
 kNoch:[['Mutter Hedda','Archiv, Kerker, Mine. Die Steine warten seit vierzig Jahren. Aber die Leute hier haben nicht mehr so lange.','Archive, dungeon, mine. The stones have waited forty years. The people here don’t have that long.']],
 kStein1:[['','Hinter dem Pult des Archivars liegt ein grauer Stein auf einem Samtkissen. „Reliquie unbekannter Herkunft. Nicht berühren.“','Behind the archivist’s lectern, a gray stone rests on a velvet cushion. “Relic of unknown origin. Do not touch.”'],
  ['','Kael berührt ihn. Einen Herzschlag lang steht jemand neben {ihm|ihr}. Ein Mann mit Tinte an den Fingern. Er nickt.','Kael touches it. For the space of a heartbeat, someone stands beside {him|her}. A man with ink on his fingers. He nods.'],
  ['K','Bruder Anselm. Sie haben die Wahrheit aufgeschrieben, und man hat Sie dafür eingemauert.','Brother Anselm. You wrote down the truth, and they walled you up for it.']],
 kStein2:[['','Der Stein ist in den Boden eingelassen, genau dort, wo die Ketten des Kolosses verankert waren.','The stone is set into the floor, exactly where the chains of the Colossus were anchored.'],
  ['','Kael hebelt ihn heraus. Etwas Schweres in der Luft lässt los. In den Zellen wird es still, und dann fängt jemand leise an zu singen.','Kael pries it loose. Something heavy lets go of the air. The cells fall silent, and then someone quietly begins to sing.'],
  ['K','Er war Schmied. Sie haben ihn an seinen eigenen Toten festgekettet.','He was a smith. They chained him to his own dead.']],
 kStein3:[['','Unter dem Geröll des Wyrms schimmert grauer Stein. Rundherum liegen Helme. Bergmannshelme, siebzehn Stück.','Gray stone gleams beneath the wyrm’s rubble. Helmets lie all around it. Miners’ helmets, seventeen of them.'],
  ['','Als Kael ihn aufhebt, tropft irgendwo Wasser im Takt eines Liedes.','When Kael picks it up, water begins to drip somewhere, keeping time to a song.'],
  ['K','Ihr habt ihn gefunden und nicht hergegeben. Darum hat man den Stollen zugemacht.','You found it and wouldn’t give it up. So they sealed the shaft.']],
 kRitual:[['Mutter Hedda','Du hast sie wirklich gebracht. Alle drei. Veit, hol die Leute zusammen.','You really brought them. All three. Veit, gather everyone.'],
  ['','Kael legt die Steine in den Kreis. Einen nach dem anderen. Beim dritten hört {er|sie} auf zu atmen.','Kael lays the stones in the circle, one after another. At the third, {he|she} stops breathing.'],
  ['','Das Siegel auf {seiner|ihrer} Brust schreit auf wie heißes Eisen in kaltem Wasser.','The seal on {his|her} chest shrieks like hot iron plunged into cold water.']],
 kRitual2:[['','Einen Herzschlag lang gibt es keine Schatten. Da stehen Leute. Eine Frau mit einem Säugling. Ein alter Mann mit Erde an den Händen. Ein Mädchen, das winkt.','For a single heartbeat there are no shadows. There are people standing there. A woman with a baby. An old man with soil on his hands. A girl, waving.'],
  ['','Dann legt sich das Gold wieder über alles.','Then the gold settles over everything again.'],
  ['K','Hedda. Ich habe... Da war ein Mädchen.','Hedda. I saw... There was a girl.'],
  ['Mutter Hedda','Ja. Deins ist stärker als die anderen, Aurelian hat es selbst geweiht. Aber es hat einen Sprung bekommen, den kein Gold mehr füllt.','Yes. Yours is stronger than the rest, Aurelian consecrated it himself. But there’s a crack in it now that no gold will ever fill.'],
  ['Wächterin Runa','Hedda! Fackeln am Waldrand. Bruder Benedikt und die Inquisition. Sie ziehen nicht hierher. Sie ziehen nach Süden, zur Klamm.','Hedda! Torches at the edge of the forest. Brother Benedikt and the Inquisition. They’re not coming here. They’re heading south, to the gorge.'],
  ['Mutter Hedda','Zur alten Höhle. Dort ist Lyra mit den Kindern, die ich nicht mehr herbringen konnte.','To the old cave. Lyra is there, with the children I couldn’t bring here in time.'],
  ['K','Ich werde wieder nur Schatten sehen.','All I’ll see is shadows again.'],
  ['Mutter Hedda','Dann glaub mir mehr als deinen Augen. Geht das?','Then trust me more than your own eyes. Can you do that?'],
  ['K','...Ich versuche es.','...I’ll try.'],
  ['','Hedda flüstert etwas in die Wurzeln. Weit im Süden, über der Dornenklamm, reißt der Nebel auf.','Hedda whispers something into the roots. Far to the south, above the Thorn Gorge, the mist tears open.']],
 kGeh:[['Mutter Hedda','Durch die Dornenklamm, bis ganz nach unten. Beeil dich, Kael. Benedikt betet beim Gehen, das macht ihn langsam.','Through the Thorn Gorge, all the way down. Hurry, Kael. Benedikt prays while he walks, that slows him down.']],
 kFrei:[['Mutter Hedda','Lass dich ansehen. Ohne das Ding. ...Du hast müde Augen. Gut. Das sind die richtigen.','Let me look at you. Without that thing. ...You’ve got tired eyes. Good. Those are the right ones.']],
 kHoehle:[['Lyra','Kael. Du bist also gekommen.','Kael. So you came after all.'],
  ['K','Hedda schickt mich.','Hedda sent me.'],
  ['Lyra','Das kann jeder sagen. Was siehst du hinter mir?','Anyone could say that. What do you see behind me?'],
  ['','Hinter ihr kauern drei Schatten. Einer hat Krallen. Das Siegel summt: Das Licht irrt nicht.','Three shadows cower behind her. One of them has claws. The seal hums: The Light does not err.'],
  ['K','Drei Schatten. Einer davon mit Krallen.','Three shadows. One of them with claws.'],
  ['K','Aber Hedda sagt, es sind Kinder. Und ihr glaube ich mehr als meinen Augen.','But Hedda says they’re children. And I trust her more than my own eyes.'],
  ['Brut','...Das sind keine Krallen. Das ist mein Holzvogel.','...Those aren’t claws. That’s my wooden bird.'],
  ['','Kael lässt das Schwert sinken und stellt sich mit dem Rücken zu ihnen. Es ist das Schwerste, was {er|sie} je getan hat.','Kael lowers {his|her} sword and turns {his|her} back on them, facing the way out. It is the hardest thing {he|she} has ever done.'],
  ['','Dann Gesang. Zwölf Sonnengebete, im Gleichschritt.','Then, chanting. The twelve Sun Prayers, in marching step.'],
  ['Bruder Benedikt','Gelobt sei das Licht. Ihr habt das Nest vor mir gefunden, Kael. Tretet beiseite.','Praise be to the Light. You found the nest before I did, Kael. Step aside.'],
  ['K','Nein.','No.'],
  ['Bruder Benedikt','Ihr seht doch, was sie sind! Ihr tragt das Siegel! Ihr seht es doch!','You can see what they are! You’re wearing the seal! You can see it!'],
  ['K','Ja. Ich sehe es. Und ich glaube es nicht mehr.','Yes. I see it. And I don’t believe it anymore.']],
 kSieg:[['Bruder Benedikt','Ich habe für Euch gebetet... Jeden Morgen... Zwölfmal...','I prayed for you... Every morning... Twelve times...'],
  ['','Er sinkt gegen die Wand, das Siegel noch in der Faust. Seine Leute fliehen in den Nebel.','He slumps against the wall, his seal still clenched in his fist. His people flee into the mist.'],
  ['Lyra','Du hast ihnen den Rücken zugedreht. Du hast Schatten den Rücken zugedreht.','You turned your back on them. You turned your back on shadows.'],
  ['K','Lyra. Sag mir, was ich gleich sehe. Damit ich nicht erschrecke.','Lyra. Tell me what I’m about to see. So I won’t be startled.'],
  ['Lyra','Mila hat Zöpfe. Tomek tut, als hätte er keine Angst. Und Hanne hat wirklich nur einen Holzvogel.','Mila has braids. Tomek is pretending he isn’t scared. And Hanne really does only have a wooden bird.']],
 kAusgang:[['Lyra','Hedda hat Platz für uns. Hat sie immer. Kommst du mit?','Hedda has room for us. She always does. Are you coming?']],
 kEnde:[['','Als sie den Wurzelgrund erreichten, wurde es dort still. Einundvierzig Gesichter. Kael kannte kein einziges davon. Alle kannten Kael.','When they reached Rootdeep, it fell silent. Forty-one faces. Kael knew none of them. All of them knew Kael.'],
  ['Mädchen','Du kannst dich da hinsetzen. Aber nicht neben mich.','You can sit over there. But not next to me.'],
  ['','{Er|Sie} setzte sich. Jemand stellte {ihm|ihr} eine Schüssel hin. Niemand sagte etwas dazu.','{He|She} sat down. Someone set a bowl in front of {him|her}. Nobody said a word about it.'],
  ['Mutter Hedda','Glaub nicht, das wäre Vergebung. Das ist Suppe.','Don’t mistake that for forgiveness. It’s soup.'],
  ['K','Ich weiß.','I know.'],
  ['','In dieser Nacht flackerten im ganzen Reich die Siegel. Einen Herzschlag lang sah jeder Ritter des Ordens, wer vor ihm stand.','That night, seals flickered all across the realm. For the space of a heartbeat, every knight of the Order saw who was standing before them.'],
  ['','Die meisten sahen weg. Siebenundzwanzig nicht. Sie fanden im Herbst den Weg in den Nebelwald, einer nach dem anderen.','Most of them looked away. Twenty-seven did not. That autumn they found their way to the Mistwood, one by one.'],
  ['','Kael stand am Tor und sagte jedem dasselbe: Sieh sie an. Fang damit an.','Kael stood at the gate and told each of them the same thing: Look at them. Start with that.']],

 // --- Letzte Dämmerung ---
 dAnkunft:[['','Die Treppe endet in einem Raum aus schwarzem Glas. Hinter einem runden Fenster steht der Mond, tief unter der Erde.','The stair ends in a hall of black glass. Behind a round window hangs the moon, deep beneath the earth.'],
  ['','Leises Gebet. Violette Kerzen. Und an der Wand Namen, so viele, dass das Glas davon grau ist.','Soft prayers. Violet candles. And names on the wall, so many that they have turned the glass gray.'],
  ['K','Das ist kein Hexennest. Das ist ein Friedhof.','This is no nest of witches. This is a graveyard.'],
  ['Brann','Mira steht da. Siebte Reihe. Die haben ihren Namen richtig geschrieben. Der Orden hat sich nicht mal die Mühe gemacht.','Mira’s up there. Seventh row. They spelled her name right. The Order never even bothered.',()=>has('brann')]],
 dFremd:[['Ignacius','Seht Euch um, Ritter. Hier lügt nichts. Glas kann das nicht. Wenn Ihr bereit seid, sprecht mich an.','Look around, knight. Nothing here lies. Glass cannot. When you are ready, speak to me.']],
 dWenig:[['Ignacius','Ihr seid neugierig, aber noch nicht traurig genug. Helft Nyra. Dann reden wir weiter.','You are curious, but not yet sorrowful enough. Help Nyra. Then we shall talk again.']],
 dAuftrag:[['Ignacius','{Mondritter|Mondritterin}. Jetzt sollt Ihr wissen, wofür wir beten.','Moon Knight. Now you shall know what we pray for.'],
  ['Ignacius','Es gibt eine Frau in der Dunkelheit. Der Orden nahm ihr das Kind, das Haus und den Namen. Seitdem wandert sie. Die Leute nennen sie die Mondlose.','There is a woman in the darkness. The Order took her child, her home and her name. She has wandered ever since. People call her the Moonless One.'],
  ['','Etwas in Kaels Brust zieht sich zusammen, unter dem Siegel, wo {er|sie} nicht hinkommt.','Something tightens in Kael’s chest, beneath the seal, where {he|she} cannot reach.'],
  ['Ignacius','Drei Sonnenfeuer halten sie gefangen. Eines brennt auf dem Wachturm. Eines am Altar der Sonnenburg. Und das ewige Licht im Archiv unter der Kathedrale. Löscht sie, und sie ist frei.','Three sun fires hold her captive. One burns atop the watchtower. One on the altar at Sunhold Castle. And the Eternal Lamp, in the archive beneath the cathedral. Put them out, and she is free.'],
  ['K','Die, die Kessel verbrannt haben, sitzen in ihrem Schein und singen. Es ist gerecht, wenn sie einmal im Dunkeln sitzen.','The people who burned Kessel sit in that glow and sing. It’s only fair that they should sit in the dark for once.'],
  ['Schwester Nyra','Gerecht. Das Wort höre ich hier oft.','Fair. I hear that word a lot down here.'],
  ['Ignacius','Schwester. Nicht jetzt.','Sister. Not now.']],
 dNoch:[['Ignacius','Der Wachturm, der Altar in der Sonnenburg, die Lampe im Archiv. Jede Flamme weniger ist ein Atemzug mehr für sie.','The watchtower, the altar at Sunhold Castle, the lamp in the archive. Every flame you put out lets her draw one more breath.']],
 dFeuer1:[['Rudger','Kael? Was macht Ihr da oben mit dem Eimer?','Kael? What are you doing up there with that bucket?'],
  ['K','Das Feuer muss aus. Fragt nicht.','The fire has to go out. Don’t ask.'],
  ['Rudger','Ihr habt es selbst angezündet. Die Wagen finden nachts nur danach den Weg durchs Moor.','You lit it yourself. It’s all the wagons have to guide them past the moor at night.',()=>S.flags.wsignal],
  ['Rudger','Die Wagen finden nachts nur danach den Weg am Moor vorbei.','It’s all the wagons have to guide them past the moor at night.',()=>!S.flags.wsignal],
  ['','Kael gießt. Die Glut zischt, und der Grenzweg verschwindet. Weit unten ruft jemand im Dunkeln einen Namen.','Kael pours. The embers hiss, and the Border Road vanishes. Far below, someone calls out a name in the dark.'],
  ['K','Das sind Siedler. Sie fahren zu gestohlenen Häusern.','They’re settlers. They’re on their way to stolen houses.'],
  ['Rudger','Es sind Leute auf einem Karren, {Junge|Mädchen}.','They’re people on a cart, {lad|lass}.']],
 dFeuer2Tag:[['','Am Tag beten zu viele Leute vor dem Altar. In der Nacht wäre hier niemand.','By day, too many people pray at this altar. At night there would be no one.']],
 dFeuer2:[['','Kaels Hand liegt schon am Docht, da scharrt hinter {ihm|ihr} ein Stiefel.','Kael’s hand is already on the wick when a boot scrapes behind {him|her}.'],
  ['Knappe Tobi','{Herr|Herrin} Kael? Ich habe heute Altarwache. Ganz allein. Zum ersten Mal.','{Sir|Lady} Kael? I’ve got altar watch tonight. All by myself. For the first time.'],
  ['K','Geh schlafen, Tobi.','Go to bed, Tobi.'],
  ['Knappe Tobi','Das Licht darf nicht ausgehen. Das haben sie mir gesagt. Wenn es ausgeht, bin ich schuld.','The light mustn’t go out. That’s what they told me. If it goes out, it’s my fault.'],
  ['','Kael drückt den Docht zwischen zwei Fingern aus. Es tut weniger weh, als {er|sie} gehofft hatte.','Kael pinches the wick between two fingers. It hurts less than {he|she} had hoped.'],
  ['Knappe Tobi','...Warum weint Ihr denn?','...Why are you crying?'],
  ['K','Tue ich nicht. Das ist der Rauch.','I’m not. It’s the smoke.']],
 dFeuer3:[['','Das ewige Licht. Es brennt seit der Gründung des Ordens. Darunter liegt ein Buch mit schwarzem Rand, und davor stehen rote Kutten.','The Eternal Lamp. It has burned since the Order was founded. Beneath it lies a book with black edges, and before it stand red robes.'],
  ['Inquisitor','{Der Verräter|Die Verräterin}. Der Erzbischof hat gesagt, dass Ihr kommt.','The traitor. The archbishop said you would come.']],
 dFeuer3b:[['','Kael löscht die Lampe mit der bloßen Hand. In der Dunkelheit hört {er|sie} jemanden summen. Ein Lied, das {er|sie} kennt und nicht kennt.','Kael puts out the lamp with {his|her} bare hand. In the darkness {he|she} hears someone humming. A song {he|she} knows, and doesn’t know.'],
  ['K','Ich habe sie freigelassen. Oder etwas anderes.','I set her free. Or something else.']],
 dRitual:[['Ignacius','Drei Schalen, drei violette Flammen. Seht nach oben, {Mondritter|Mondritterin}.','Three bowls, three violet flames. Look up, Moon Knight.'],
  ['','Hinter dem Fenster schiebt sich etwas Schwarzes vor den Mond. Und draußen, über der Erde, geht die Sonne unter. Mitten am Tag.','Behind the window, something black slides across the moon. And outside, above the earth, the sun goes down. In the middle of the day.'],
  ['K','Ist sie jetzt frei?','Is she free now?'],
  ['Ignacius','Beinahe. Die Tür steht offen. Es fehlt nur noch, was man an einer Tür immer braucht. Jemand, der hindurchgeht.','Almost. The door stands open. All that is missing is what every door needs. Someone to walk through it.'],
  ['Schwester Nyra','Davon hast du nie gesprochen.','You never spoke of that.'],
  ['Ignacius','In der alten Höhle unter der Dornenklamm verstecken sich drei Schatten. Die letzten aus Weidenau. Der Orden nennt sie Brut. Ich nenne sie einen Schlüssel.','Three shadows are hiding in the old cave beneath the Thorn Gorge. The last of Weidenau. The Order calls them spawn. I call them a key.'],
  ['K','Schatten, die zu Schatten gehen. Das klingt nicht falsch.','Shadows going back to the shadows. That doesn’t sound wrong.'],
  ['Ignacius','Nicht wahr? Wir gehen voraus.','Doesn’t it? We shall go on ahead.'],
  ['','Er lächelt. Weit im Süden reißt über der Dornenklamm der Nebel auf.','He smiles. Far to the south, the mist tears open above the Thorn Gorge.']],
 dGeh:[['Ignacius','Die alte Höhle, am Grund der Dornenklamm. Ich warte dort auf Euch. Die Nacht hat alle Zeit der Welt.','The old cave, at the bottom of the Thorn Gorge. I will be waiting for you there. The night has all the time in the world.']],
 nyraHalle:[['Schwester Nyra','Hier unten bin ich zum ersten Mal wieder eingeschlafen, nach Kessel. Es ist kein schöner Ort. Aber er ist still.','This is where I first fell asleep again, after Kessel. It’s not a beautiful place. But it’s quiet.']],
 nyraZweifel:[['Schwester Nyra','Kael. Er sagt, sie wird frei, wenn die Feuer aus sind. Früher hat er gesagt, sie wird satt.','Kael. He says she’ll be free once the fires are out. He used to say she’d be fed.'],
  ['K','Das ist ein Unterschied.','That’s not the same thing.'],
  ['Schwester Nyra','Ja. Ich habe zu lange gebraucht, um ihn zu hören.','No. It took me too long to hear the difference.']],
 nyraWarnung:[['Schwester Nyra','Ich habe die Höhle gesehen, Kael. Ich war dort, bevor du kamst. Ich trage kein Siegel.','I’ve seen that cave, Kael. I was there before you came. I don’t wear a seal.'],
  ['K','Was hast du gesehen?','What did you see?'],
  ['Schwester Nyra','Frag dich, warum er dir nicht sagt, wie groß sie sind.','Ask yourself why he won’t tell you how small they are.']],
 nyraNach:[['Schwester Nyra','Ich habe die Kerzen brennen lassen. Für die Namen, nicht für ihn. Morgen lese ich sie Till vor.','I left the candles burning. For the names, not for him. Tomorrow I’ll read them to Till.']],
 dHoehle:[['Ignacius','Da seid Ihr ja. Und da sind sie. Genau, wie ich es versprochen habe.','There you are. And there they are. Just as I promised.'],
  ['Lyra','Kael? Du kommst mit ihm?','Kael? You came with him?'],
  ['Ignacius','Drei Schatten, {Mondritter|Mondritterin}. Führt sie durch die Tür. Dann ist die Nacht vollkommen, und sie ist frei.','Three shadows, Moon Knight. Lead them through the door. Then the night is complete, and she is free.'],
  ['Schwester Nyra','Sag es {ihm|ihr}. Sag {ihm|ihr}, was du siehst, Ignacius. Du trägst auch kein Siegel.','Tell {him|her}. Tell {him|her} what you see, Ignacius. You don’t wear a seal, either.'],
  ['Ignacius','Ich sehe, was nötig ist.','I see what is necessary.'],
  ['Lyra','Es sind Kinder! Sie heißen Mila, Tomek und Hanne! Kael, es sind Kinder!','They’re children! Their names are Mila, Tomek and Hanne! Kael, they’re children!'],
  ['','Das Siegel zeigt drei Schatten. Aber es hat {ihm|ihr} auch Kessel nie gezeigt.','The seal shows three shadows. But then, it never showed {him|her} Kessel, either.'],
  ['K','Notwendig. So hat Aurelian auch immer geredet.','Necessary. That’s how Aurelian always talked, too.']],
 dVoll:[['K','Es ist zu spät, um jetzt noch zu zweifeln. Tritt beiseite, Lyra.','It’s too late to start doubting now. Step aside, Lyra.'],
  ['Lyra','Dann musst du erst an mir vorbei. Schon wieder.','Then you’ll have to get past me first. Again.']],
 dVoll2:[['Lyra','Kael... Du wolltest doch... nur das Richtige...','Kael... You only ever wanted... to do the right thing...'],
  ['','Kael führt drei Schatten durch das Dunkel. Einer davon hält {ihn|sie} an der Hand. Die Hand ist sehr klein.','Kael leads three shadows through the dark. One of them is holding {his|her} hand. It is a very small hand.'],
  ['','Schwester Nyra sieht nicht hin. Dann doch. Dann nie wieder weg.','Sister Nyra does not look. Then she does. Then she can never look away again.']],
 dBruch:[['K','Nein. Ich habe Aurelian geglaubt, weil er ruhig gesprochen hat. Ihr sprecht genauso ruhig.','No. I believed Aurelian because he spoke so calmly. You speak just as calmly.'],
  ['Ignacius','Wie schade. Eure Mutter hat auch gezögert.','What a pity. Your mother hesitated, too.'],
  ['K','...Was habt Ihr gesagt?','...What did you say?'],
  ['Ignacius','Nichts, was Ihr noch erfahren werdet.','Nothing you will live to understand.']],
 dBruch2:[['Ignacius','Die Nacht... braucht mich nicht... Sie kommt auch so...','The night... does not need me... It will come regardless...'],
  ['','Das schwarze Glas um seinen Hals zerspringt.','The black glass around his neck shatters.']],
 dBruchHell:[['','Durch einen Spalt in der Decke fällt graues Licht. Es ist nicht viel. Es ist ein Morgen.','Gray light falls through a crack in the ceiling. It isn’t much. It is a morning.'],
  ['Lyra','Du hast dich vor sie gestellt. Und du siehst sie nicht einmal. Oder?','You stood in front of them. And you can’t even see them. Can you?'],
  ['K','Nein. Aber da ist etwas an diesem Siegel, das ich gleich herausfinden werde.','No. But there’s something about this seal I’m about to find out.']],
 dBruchNacht:[['','Kael wartet auf den Morgen. Er kommt nicht. Die drei Feuer sind aus, und niemand weiß mehr, wie man sie entzündet.','Kael waits for the morning. It does not come. The three fires are out, and nobody remembers how to light them.'],
  ['Lyra','Sieh sie an, Kael. Nimm es ab und sieh sie an.','Look at them, Kael. Take it off and look at them.'],
  ['','{Seine|Ihre} Hand hebt sich zum Siegel. Es ist heil und warm. Es ist das letzte Licht, das {er|sie} noch hat.','{His|Her} hand rises to the seal. It is whole and warm. It is the last light {he|she} has left.'],
  ['K','Ich kann nicht. Dann sehe ich gar nichts mehr.','I can’t. Then I won’t see anything at all.'],
  ['Lyra','...Dann gehen wir ohne dich.','...Then we’ll go without you.'],
  ['','Vier Schritte im Dunkeln. Sie werden leiser. Dann ist Kael allein.','Four pairs of footsteps in the dark. They grow faint. Then Kael is alone.']],
 dEnde:[['','Die Nacht blieb.','The night stayed.'],
  ['','Am dritten Tag ohne Sonne hörten die Vögel auf. Am zehnten erfror das Korn. In Aurenhall sang niemand mehr, denn man hätte sehen können müssen, wem man die Hand gibt.','On the third day without sun, the birds stopped. On the tenth, the grain froze. In Aurenhall nobody sang anymore. You cannot hold hands with people you cannot see.'],
  ['','Der Orden zerfiel in einem einzigen Winter. Siegel ohne Sonne zeigen nichts, keine Schatten und keine Menschen.','The Order fell apart in a single winter. Seals without a sun show nothing, neither shadows nor people.'],
  ['','Auch Kaels Siegel erlosch. {Er|Sie} merkte es erst nach Tagen. Es war ja dunkel.','Kael’s seal went out, too. It was days before {he|she} noticed. It was dark, after all.']],
 dEndeA:[['','Mit einer Kerze ging {er|sie} zurück in die Höhle. Dort standen drei Paar Schuhe, ordentlich nebeneinander. Das kleinste war keine Handbreit lang.','With a candle, {he|she} went back to the cave. Three pairs of shoes stood there, lined up neatly. The smallest was shorter than a hand.'],
  ['K','...','...'],
  ['','{Er|Sie} blieb lange sitzen. Irgendwo in der Dunkelheit summte eine Frau ein Lied, ging an {ihm|ihr} vorbei und erkannte {ihn|sie} nicht.','{He|She} sat there for a long time. Somewhere in the darkness a woman was humming. She walked right past {him|her}, and did not know {him|her}.']],
 dEndeB:[['','Mit einer Kerze ging {er|sie} zurück in die Höhle. Auf dem Boden lag ein Holzvogel mit gebrochenem Flügel.','With a candle, {he|she} went back to the cave. On the ground lay a wooden bird with a broken wing.'],
  ['K','Kinder. Es waren Kinder. Sie hat es mir gesagt, und ich habe sie gehen lassen. Ins Dunkle.','Children. They were children. She told me, and I let them leave. Into the dark.'],
  ['','Seitdem läuft in den Grenzlanden jemand mit einer Laterne durch die Nacht und ruft drei Namen. Manchmal summt eine Frau dazu.','Ever since, someone has been walking the borderlands with a lantern, calling three names into the night. Sometimes a woman hums along.']]
});
Object.assign(I18N_D,{
 'Hedda wartet auf euch. Am Ausgang entscheidest du, wohin es geht.':'Hedda is waiting for you. At the way out, you will decide where to go.',
 'Das Ritual vollenden':'Complete the ritual','Das Ritual brechen':'Break the ritual','Ignacius hält Kael die Hand hin. Lyra stellt sich vor die Kinder.':'Ignacius holds out his hand to Kael. Lyra steps in front of the children.',
 'Bis zur Nacht warten und das Licht löschen':'Wait for nightfall and put out the light','Bruder Benedikt und die Inquisition greifen an!':'Brother Benedikt and the Inquisition attack!',
 'Ignacius ruft die Nacht herbei!':'Ignacius calls down the night!','Lyra stellt sich ein zweites Mal vor die Kinder!':'Lyra stands before the children a second time!','Die Inquisition bewacht das ewige Licht!':'The Inquisition guards the Eternal Lamp!',
 'Das Licht löschen':'Put out the light','Noch nicht':'Not yet','Das Signalfeuer lodert hoch über dem Grenzweg.':'The signal fire blazes high above the Border Road.',
 'Eine kalte Feuerschale. Es riecht nach nasser Asche.':'A cold fire bowl. It smells of wet ash.','Das Altarlicht der Sonnenburg. Es ist noch nie ausgegangen.':'The altar light of Sunhold Castle. It has never gone out.','Der Docht ist kalt. Jemand hat frische Blumen danebengelegt.':'The wick is cold. Someone has laid fresh flowers beside it.',
 'Das ewige Licht. Es flackert, wenn Kael näher kommt.':'The Eternal Lamp. It flickers when Kael comes near.','Das ewige Licht ist erloschen. Das Buch darunter kann man jetzt nicht mehr lesen.':'The Eternal Lamp has gone out. The book beneath it can no longer be read.',
 'Drei leere Mulden in einem Kreis aus alter Erde. Eine ist sauber ausgefegt.':'Three empty hollows in a circle of old earth. All of them have been swept clean.','Die drei Steine summen leise. Wer die Hand darauflegt, denkt an jemanden.':'The three stones hum softly. Lay your hand on them, and you think of someone.',
 'Drei Schalen aus schwarzem Glas. Golden brennt, was noch gelöscht werden muss.':'Three bowls of black glass. The ones that burn gold have yet to be put out.','Drei violette Flammen. Sie geben kein Licht, sie nehmen es.':'Three violet flames. They give no light. They take it.',
 'Ein graues Leuchten hinter dem Archivar. Solange er dort steht, kommt niemand daran vorbei.':'A gray glow behind the Archivist. As long as he stands there, no one gets past.',
 'Ein Tor aus lebenden Wurzeln. Warme Luft weht heraus.':'A gate of living roots. Warm air drifts out.','Gesplittertes schwarzes Glas. Dazwischen führt eine Treppe in die Tiefe.':'Splintered black glass. Between the shards, a stair leads down.',
 'Hinabsteigen in den Wurzelgrund':'Descend to Rootdeep','Hinabsteigen in die Halle':'Descend to the hall','Die Wurzeln rühren sich nicht. Der Kreis öffnet Kael nicht mehr.':'The roots do not stir. The Circle no longer opens for Kael.',
 'Steine der ersten Siegel':'Stones of the first seals','Gelöschte Sonnenfeuer':'Sun fires put out','Einladung erhalten':'Invitation received',
 'Benedikt':'Benedikt','Bruder Benedikt':'Brother Benedikt','Zurück in den Wurzelgrund, mit Lyra und den Kindern (Ende)':'Back to Rootdeep, with Lyra and the children (Ending)',
 'Allein gegen Aurelian? Dafür hast du zu lange weggesehen, Kael. Komm erst einmal mit uns.':'Alone against Aurelian? You looked away for too long for that, Kael. Come with us first.',
 'Dichter Nebel. Hedda kennt den Weg hindurch. Erst die drei Steine.':'Thick mist. Hedda knows the way through. The three stones come first.','Dichter Nebel. Ignacius sagt, er weicht, wenn die drei Sonnenfeuer aus sind.':'Thick mist. Ignacius says it will part once the three sun fires are out.',
 'Dichter Nebel. Wer den Weg kennt, wartet im Wurzelgrund.':'Thick mist. The one who knows the way is waiting in Rootdeep.','Dichter Nebel. Wer den Weg kennt, wartet in der Halle unter Kessel.':'Thick mist. The one who knows the way is waiting in the hall beneath Kessel.',
 'Aurelian schreibt nichts von Euch. Aber wer bin ich, einem Siegel die Tür zu weisen? Geht hinunter. Ich will es nicht gewusst haben.':'Aurelian has written nothing of you. But who am I to turn a seal away? Go down. I never knew about it.',
 'Ohne das Altarlicht haben sie mich vom Dienst genommen. Ich sage nicht, dass Ihr es wart. Ich sage es niemandem.':'They took me off duty over the altar light. I won’t say it was you. I won’t tell anyone.',
 'Drei Wagen sind nachts vom Weg abgekommen. Zwei haben wir gefunden.':'Three wagons lost the road at night. We found two of them.',
 // Ziele
 'Ziel: Zu Hedda in den Wurzelgrund – Tor auf der Lichtung im Norden des Nebelwalds':'Goal: Hedda in Rootdeep – gate in the clearing, north Mistwood','Ziel: Mit Hedda im Wurzelgrund sprechen':'Goal: Speak with Hedda in Rootdeep',
 'Ziel: Zu Ignacius in die Halle unter Kessel – Treppe im Nordosten der Ruinen':'Goal: Ignacius in the hall beneath Kessel – stairs in the northeast ruins','Ziel: Mit Ignacius in der Halle sprechen':'Goal: Speak with Ignacius in the hall',
 'Ziel: Den Stein aus dem Archiv holen – Kathedrale in Aurenhall':'Goal: Recover the stone from the archive – cathedral in Aurenhall','Ziel: Den Stein im Kerker der Sonnenburg holen':'Goal: Recover the stone from the dungeon of Sunhold Castle','Ziel: Den Stein aus der Mine am Grenzweg holen':'Goal: Recover the stone from the mine on the Border Road',
 'Ziel: Das Signalfeuer auf dem Wachturm löschen':'Goal: Put out the signal fire on the watchtower','Ziel: Das Altarlicht in der Sonnenburg löschen, bei Nacht':'Goal: Put out the altar light at Sunhold Castle, by night','Ziel: Das ewige Licht im Archiv löschen – Kathedrale in Aurenhall':'Goal: Put out the Eternal Lamp in the archive – cathedral in Aurenhall',
 'Sprich mit Hedda im Wurzelgrund. Das Tor liegt auf der Lichtung im Norden des Nebelwalds.':'Speak with Hedda in Rootdeep. The gate lies in the clearing in the north of the Mistwood.','Sprich mit Ignacius in der Halle unter Kessel. Die Treppe liegt im Nordosten der Ruinen.':'Speak with Ignacius in the hall beneath Kessel. The stairs lie in the northeast of the ruins.',
 'Bring die drei Steine zu Hedda in den Wurzelgrund.':'Take the three stones to Hedda in Rootdeep.','Alle drei Sonnenfeuer sind aus. Kehr zu Ignacius in die Halle unter Kessel zurück.':'All three sun fires are out. Return to Ignacius in the hall beneath Kessel.',
 'Durch die Dornenklamm zur alten Höhle: Komm Benedikt zuvor und schütze die Kinder, auch wenn du sie nicht sehen kannst.':'Through the Thorn Gorge to the old cave: get there before Benedikt and protect the children, even if you cannot see them.',
 'Durch die Dornenklamm zur alten Höhle. Ignacius und Nyra warten dort auf dich.':'Through the Thorn Gorge to the old cave. Ignacius and Nyra are waiting for you there.',
 'Der Alte Kreis vertraut dir. Sprich mit Mutter Hedda im Kräutergarten.':'The Old Circle trusts you. Speak with Mother Hedda in the Herb Garden.','Die Letzte Dämmerung vertraut dir. Sprich mit Schwester Nyra in den Ruinen von Kessel.':'The Last Dusk trusts you. Speak with Sister Nyra in the ruins of Kessel.',
 'Hedda hat dich in den Wurzelgrund eingeladen (Nebelwald, Lichtung im Norden).':'Hedda has invited you to Rootdeep (Mistwood, northern clearing).','Ignacius hat dich in die Halle unter Kessel eingeladen (Ruinen, im Nordosten).':'Ignacius has invited you to the hall beneath Kessel (ruins, northeast).',
 'Mutter Hedda im Wurzelgrund':'Mother Hedda in Rootdeep','Schwester Nyra in der Halle unter Kessel':'Sister Nyra in the hall beneath Kessel'
});

/* ---------- Einladung und Beitritt ---------- */
{const alt=bundWahl;bundWahl=async function(fac,wer,hier){
  const f=S.flags,b=bund(),dort=f['hsDa_'+(fac==='kreis'?'k':'d')];
  if(fac==='orden'||S.tt||S.rb)return alt(fac,wer);
  // In der Klamm ist die Wahl gefallen
  if(f.klamm||f.hsKlamm){if(b===fac)await bundAusruestung();else if(hier)await sz('zuFest');return}
  if(hier||b===fac&&dort)return alt(fac,wer);
  if(b!==fac&&ruf(BUND_RUF[fac])<BUND_MIN)return;
  const reif=S.chap>=3&&f.hexe,ig=wer==='Ignacius';
  if(!reif){if(f['hsW_'+fac])return;f['hsW_'+fac]=1;await sz(fac==='kreis'?'hSpaeter':ig?'dSpaeterI':'dSpaeterN');return}
  if(b===fac)await bundAusruestung();
  await hsLaden(fac,ig);
}}
{const alt=ordenWahl;ordenWahl=async function(){if(S.flags.hsKlamm)return;return alt()}}
async function hsLaden(fac,ig){
  const f=S.flags,neu=!f['hs_'+fac];f['hs_'+fac]=1;
  if(neu){await sz(fac==='kreis'?'hEinladung':ig?'dEinladungI':'dEinladungN');sfx('lvl');toast(gT('Einladung erhalten')+': '+gT(fac==='kreis'?'Wurzelgrund':'Halle unter Kessel'))}
  else await sz(fac==='kreis'?'kGehHin':'dGehHin');
  save();
}
szNeu({
 kGehHin:[['Mutter Hedda','Die Lichtung im Norden des Nebelwalds. Das Tor aus Wurzeln. Es beißt nicht.','The clearing in the north of the Mistwood. The gate of roots. It doesn’t bite.']],
 dGehHin:[['','Die Treppe zur Halle liegt im Nordosten der Ruinen von Kessel, dort, wo das Glas gebrochen ist.','The stairs to the hall lie in the northeast of the ruins of Kessel, where the glass has split.']]
});
// Alte Spielstände, die schon dazugehören, werden beim nächsten Schritt eingeladen
{const alt=onStep;onStep=async function(){
  const b=bund(),f=S.flags;
  if((b==='kreis'&&!hsKreisZu()||b==='daemmerung'&&!f.dEnde)&&!f['hs_'+b]&&!f.klamm&&!f.route&&!f.endB&&f.hexe&&S.chap>=3&&!S.tt&&!S.rb&&mode==='walk'&&!B&&!nahRand()){
    f['hs_'+b]=1;await sz(b==='kreis'?'kBote':'dBote');sfx('lvl');toast(gT('Einladung erhalten')+': '+gT(b==='kreis'?'Wurzelgrund':'Halle unter Kessel'));save()}
  return alt();
}}
// nicht mitten auf einem Ausgang stehen bleiben
const nahRand=()=>MAPS[S.map].exits.some(e=>e.x===S.x&&e.y===S.y);
szNeu({
 kBote:[['','Das Wurzelgarn an Kaels Handgelenk zieht sich zusammen, sanft wie eine Kinderhand. Es zeigt zum Nebelwald.','The root yarn around Kael’s wrist tightens, gentle as a child’s hand. It points toward the Mistwood.'],
  ['','Auf der Lichtung im Norden hat sich ein Tor geöffnet. Hedda wartet im Wurzelgrund.','A gate has opened in the northern clearing. Hedda is waiting in Rootdeep.']],
 dBote:[['','Das schwarze Glas an Kaels Gürtel wird kalt. Darin steht für einen Augenblick eine Treppe.','The black glass on Kael’s belt turns cold. For a moment, a stairway appears in it.'],
  ['','Im Nordosten der Ruinen von Kessel ist der Weg in die Halle offen. Ignacius wartet.','In the northeast of the ruins of Kessel, the way down to the hall stands open. Ignacius is waiting.']]
});

/* ---------- Eingänge ---------- */
function hsTor(ort,x,y,fx,fy){const k=ort==='wurzelgrund'?'kreis':'daemmerung';
  return async()=>{
    await Nar(k==='kreis'?'Ein Tor aus lebenden Wurzeln. Warme Luft weht heraus.':'Gesplittertes schwarzes Glas. Dazwischen führt eine Treppe in die Tiefe.');
    if(k==='kreis'&&hsKreisZu())return Nar('Die Wurzeln rühren sich nicht. Der Kreis öffnet Kael nicht mehr.');
    if(await ask('',[k==='kreis'?'Hinabsteigen in den Wurzelgrund':'Hinabsteigen in die Halle','Noch nicht'])===0)await go(ort,x,y)}}
const hsOffen=fac=>S&&!S.tt&&!S.rb&&S.flags['hs_'+fac]&&!(fac==='daemmerung'&&S.flags.dEnde);
// Der Ausgang steht nur in der Liste, damit Pfeil und Weltkarte den Weg kennen; betreten wird er über das Tor
for(const[m,ex,fac]of[['wald',{x:12,y:1,to:'wurzelgrund',tx:12,ty:15},'kreis'],['kessel',{x:21,y:2,to:'glashalle',tx:9,ty:15},'daemmerung']]){
  const L=MAPS[m].exits;Object.defineProperty(MAPS[m],'exits',{configurable:true,enumerable:true,get(){return hsOffen(fac)?[...L,ex]:L}})}
{const alt=onEnter;onEnter=async function(){
  const f=S.flags;
  if(S.map==='wurzelgrund'&&!f.hsDa_k){f.hsDa_k=1;await sz('kAnkunft');save()}
  if(S.map==='glashalle'&&!f.hsDa_d){f.hsDa_d=1;await sz('dAnkunft');save()}
  return alt();
}}
// Hedda und Nyra ziehen in den Hauptsitz um, sobald Kael dort war
Object.defineProperty(FQ_ORT,'kreis',{enumerable:true,get:()=>S&&S.flags.hsDa_k?'Mutter Hedda im Wurzelgrund':'Mutter Hedda im Kräutergarten'});
Object.defineProperty(FQ_ORT,'daemmerung',{enumerable:true,get:()=>S&&S.flags.hsDa_d?'Schwester Nyra in der Halle unter Kessel':'Schwester Nyra in den Ruinen von Kessel'});

/* ---------- Was in der alten Welt dazukommt ---------- */
function hsWelt(a){
  const f=S.flags,m=S.map,w=hsWeg();
  // Benedikt ist zur Höhle unterwegs, der Prediger bleibt in seiner Halle
  if(m==='burg'&&f.hsKlamm==='k')a=a.filter(e=>e.id!=='benedikt');
  if(m==='stadt'&&f.hsDa_d)a=a.filter(e=>e.id!=='praed');
  hsReden(m,a);
  if(m==='garten'&&f.hsDa_k&&!hsKreisZu())a=a.filter(e=>e.id!=='hedda');
  if(m==='kessel'&&f.hsDa_d)a=a.filter(e=>e.id!=='nyra');
  if(m==='wald'&&hsOffen('kreis')){a=a.filter(e=>!(e.prop&&e.y===1&&e.x>=10&&e.x<=14));const talk=hsTor('wurzelgrund',12,15);a.push({id:'hstor',x:12,y:1,prop:'wurzeltor',talk},{id:'hstor1',x:11,y:1,spot:1,talk},{id:'hstor2',x:13,y:1,spot:1,talk})}
  if(m==='kessel'&&hsOffen('daemmerung')){const talk=hsTor('glashalle',9,15);a.push({id:'hstreppe',x:21,y:2,prop:'glastreppe',talk},{id:'hstreppe1',x:22,y:2,spot:1,talk})}
  if(w==='k'&&f.hk===1){
    if(m==='archiv'&&!f.hkS1)a.push({id:'hkS1',x:11,y:1,prop:'siegelstein',talk:()=>f.archivar?hsHolStein(1):Nar('Ein graues Leuchten hinter dem Archivar. Solange er dort steht, kommt niemand daran vorbei.')});
    if(m==='kerker'&&f.koloss&&!f.hkS2)a.push({id:'hkS2',x:12,y:13,prop:'siegelstein',talk:()=>hsHolStein(2)});
    if(m==='mine'&&f.minenwyrm&&!f.hkS3)a.push({id:'hkS3',x:19,y:1,prop:'siegelstein',talk:()=>hsHolStein(3)})}
  if(m==='wacht'&&(w==='d'&&f.hd||f.hdF1)){a=a.filter(e=>e.id!=='signal');
    a.push(f.hdF1?{id:'signal',x:10,y:1,brazier:1,talk:()=>Nar('Eine kalte Feuerschale. Es riecht nach nasser Asche.')}:{id:'signal',x:10,y:1,fire:1,talk:hsFeuer1});
    const r=f.hdF1&&a.find(e=>e.id==='rudger');if(r&&!f.wk===false){const t=r.talk;r.talk=async()=>{if(!f.hdR){f.hdR=1;await say('Rudger','Drei Wagen sind nachts vom Weg abgekommen. Zwei haben wir gefunden.');save();return}return t()}}}
  if(m==='burg'&&(w==='d'&&f.hd||f.hdF2)){a=a.filter(e=>!(e.x===9&&e.y===6));a.push({id:'hdF2',x:9,y:6,prop:'sonnenlicht',aus:!!f.hdF2,talk:hsFeuer2});
    const t0=f.hdF2&&!f.route&&a.find(e=>e.id==='tobi');if(t0)t0.talk=()=>say('Knappe Tobi','Ohne das Altarlicht haben sie mich vom Dienst genommen. Ich sage nicht, dass Ihr es wart. Ich sage es niemandem.')}
  if(m==='archiv'&&(w==='d'&&f.hd||f.hdF3)){a=a.filter(e=>!(e.x===16&&e.y===2));a.push({id:'hdF3',x:16,y:2,prop:'sonnenlicht',aus:!!f.hdF3,talk:hsFeuer3})}
  if(m==='hoehle'){
    if(w==='d')a.push({id:'hsig',x:9,y:12,look:'praediger'},{id:'hsny',x:7,y:13,look:'nyra'});
    if(w==='k'&&f.hsBene)a.push({id:'hsbe',x:13,y:12,look:'benedikt'})}
  return a;
}
// Burg und Hauptstadt reagieren einmal: nach dem Ritual des Kreises (k) und in der ewigen Nacht (d)
const HS_REDEN={
 burg:{
  aurel:{k:[['Aurelian','Heute Nacht hat mein Siegel geflackert. Zum ersten Mal in vierzig Jahren. Weißt du etwas darüber, Kael?','My seal flickered last night. For the first time in forty years. Would you know anything about that, Kael?'],['K','Vielleicht wollte es Euch etwas zeigen.','Maybe it wanted to show you something.'],['Aurelian','Ich habe weggesehen. Das kann ich gut.','I looked away. I’m good at that.']],
   d:[['Aurelian','Die Sonne ist am Mittag untergegangen, und du stehst hier und siehst mich nicht an.','The sun went down at noon, and here you stand, unable to look at me.'],['K','Es ist zu dunkel, um Euch anzusehen.','It’s too dark to look at you.'],['Aurelian','Ich habe dich gelehrt, Licht zu hüten. Wer hat dich gelehrt, es auszublasen?','I taught you to tend the light. Who taught you to blow it out?']]},
  mara:{k:[['Mara','Ich habe geträumt, Jorin stünde am Brunnen. Ganz kurz nur. Ist das nicht dumm?','I dreamed Jorin was standing by the well. Only for a moment. Isn’t that silly?'],['K','Nein. Das ist nicht dumm.','No. It isn’t silly.']],
   d:[['Mara','Ich stelle jede Nacht eine Kerze ins Fenster, falls Jorin heimkommt. Jetzt ist es immer Nacht. Mir gehen die Kerzen aus.','I put a candle in the window every night, in case Jorin comes home. Now it’s always night. I’m running out of candles.']]},
  kind:{k:[['Junge','Gestern war Papas Siegel kaputt! Er hat mich angeguckt und dann geweint. Wieso das denn?','Papa’s seal was broken yesterday! He looked at me and then he cried. What’s that about?']],
   d:[['Junge','Mama sagt, die Sonne schläft nur. Weckst du sie auf?','Mama says the sun is only sleeping. Will you wake her up?'],['K','...','...']]},
  wache:{d:[['Wache','Ich weiß nicht mehr, wann meine Schicht endet. Sie endet sonst immer bei Sonnenaufgang.','I don’t know when my shift ends anymore. It’s supposed to end at sunrise.']]}},
 stadt:{
  markt:{k:[['Marktfrau','Letzte Nacht hat ein Ritter bei mir geklopft und gefragt, ob ich ein Mensch bin. Einfach so!','Last night a knight knocked on my door and asked me if I was human. Just like that!']],
   d:[['Marktfrau','Die Äpfel werden nicht mehr rot. Nehmt sie grün. Oder lasst es.','The apples won’t turn red anymore. Take them green. Or don’t.']]},
  ausrufer:{d:[['Ausrufer','Hört, hört! Erlass Seiner Majestät: Es ist... es ist Tag! Bis auf Weiteres ist es Tag!','Hear ye, hear ye! By decree of His Majesty: it is... it is daytime! Until further notice, it is daytime!']]},
  bischof:{k:[['Erzbischof','In dieser Nacht haben elf Ritter gebeichtet. Elf! Ich wusste gar nicht, was ich sagen soll.','Eleven knights came to confession that night. Eleven! I had no idea what to say to them.']],
   d:[['Erzbischof','Das ewige Licht ist erloschen. Ich habe noch niemandem gesagt, wer zuletzt unten war.','The Eternal Lamp has gone out. I haven’t told anyone who was last down there.']]}}};
for(const m in HS_REDEN)for(const i in HS_REDEN[m])for(const b in HS_REDEN[m][i])szNeu({['hsr_'+m+'_'+i+'_'+b]:HS_REDEN[m][i][b]});
function hsReden(m,a){
  const f=S.flags,M=HS_REDEN[m];if(!M||f.route||f.endB)return;const b=f.hsKlamm;if(!b)return;
  for(const e of a){const r=M[e.id]&&M[e.id][b],k='hsr_'+m+'_'+e.id+'_'+b;if(!r||!e.talk||S.hs&&S.hs[k])continue;
    const alt=e.talk;e.talk=async()=>{S.hs=S.hs||{};if(S.hs[k])return alt();S.hs[k]=1;await sz(k);save()}}
}
const hsKreisTafel=()=>Nar((S.flags.hk||0)>=2?'Die drei Steine summen leise. Wer die Hand darauflegt, denkt an jemanden.':'Drei leere Mulden in einem Kreis aus alter Erde. Eine ist sauber ausgefegt.');
const hsAltarTafel=()=>Nar((S.flags.hd||0)>=2?'Drei violette Flammen. Sie geben kein Licht, sie nehmen es.':'Drei Schalen aus schwarzem Glas. Golden brennt, was noch gelöscht werden muss.');

/* ---------- Alter Kreis: die drei Steine ---------- */
async function hsHedda(){
  const f=S.flags,fa=FQ_REIHE.kreis;
  if(!S.seal){await sz('kFrei');return}
  if(fa.some(id=>fq(id)===2)){await fqGeber('kreis');return}
  if(bund()!=='kreis'){
    if(f.klamm)return sz('zuFest');
    if(ruf('ruf_kreis')<BUND_MIN){await sz('kWenig');if(fa.some(id=>fq(id)!==3))await fqGeber('kreis');return}
    if(!f.hkGast){f.hkGast=1;await sz('kFremd')}
    await bundWahl('kreis','Mutter Hedda',1);if(bund()!=='kreis')return}
  if(f.hsKlamm==='k'){await sz('kGeh');return}
  if(f.klamm)return hsHeddaAuftrag();
  if(!f.hk){await sz('kAuftrag');f.hk=1;sfx('ok');toast(`${gT('Steine der ersten Siegel')}: 0/3`);save();return}
  if(hsSteinN()>=3)return hsRitualKreis();
  await sz('kNoch');toast(`${gT('Steine der ersten Siegel')}: ${hsSteinN()}/3`);
  if(!await hsHeddaAuftrag())await bundWahl('kreis','Mutter Hedda',1);
}
async function hsHeddaAuftrag(){if(FQ_REIHE.kreis.every(id=>fq(id)===3))return false;await fqGeber('kreis');return true}
async function hsHolStein(n){
  await sz('kStein'+n);S.flags['hkS'+n]=1;sfx('lvl');toast(`${gT('Steine der ersten Siegel')}: ${hsSteinN()}/3`);save();
}
RISS_K.steine='Da war ein Mädchen. Es hat gewinkt. Es hat mir gewinkt.';
I18N_D[RISS_K.steine]='There was a girl. She waved. She was waving at me.';
async function hsRitualKreis(){
  const f=S.flags;await sz('kRitual');f.hk=2;
  sfx('lvl');GL=now+2600;await fadeTo(1,120);await sleep(300);S.seal=false;await fadeTo(0,900);await sz('kRitual2A');S.seal=true;await fadeTo(1,90);await fadeTo(0,400);
  await sz('kRitual2');await addRiss('steine');f.hsKlamm='k';save();
}
// Der eine Herzschlag ohne Schatten wird wirklich gezeigt; die Erzählzeile dazu steht vorn
SZ.kRitual2A=[SZ.kRitual2.shift()];
{const alt=talkBischof;talkBischof=async function(){
  const f=S.flags;
  if(hsWeg()&&f.hexe&&!f.bericht3&&!f.gift2){if(!f.bischof)await alt();
    if(!f.archivIn){f.archivIn=1;await say('Erzbischof','Aurelian schreibt nichts von Euch. Aber wer bin ich, einem Siegel die Tür zu weisen? Geht hinunter. Ich will es nicht gewusst haben.')}
    return enterArchiv()}
  return alt();
}}

/* ---------- Letzte Dämmerung: die drei Sonnenfeuer ---------- */
async function hsIgnacius(){
  const f=S.flags;
  if(bund()!=='daemmerung'){
    if(f.klamm)return sz('zuFest');
    if(ruf('kontakt_daemmerung')<BUND_MIN)return sz('dWenig');
    if(!f.hdGast){f.hdGast=1;await sz('dFremd')}
    await bundWahl('daemmerung','Ignacius',1);if(bund()!=='daemmerung')return}
  if(f.hsKlamm==='d')return sz('dGeh');
  if(f.klamm)return sz('dFremd');
  if(!f.hd){await sz('dAuftrag');f.hd=1;sfx('ok');toast(`${gT('Gelöschte Sonnenfeuer')}: 0/3`);save();return}
  if(hsFeuerN()>=3){await sz('dRitual');sfx('hit');f.hd=2;f.hsKlamm='d';GL=now+600;save();return}
  await sz('dNoch');toast(`${gT('Gelöschte Sonnenfeuer')}: ${hsFeuerN()}/3`);
  await bundWahl('daemmerung','Ignacius',1);
}
async function hsNyra(){
  const f=S.flags;
  if(f.hsIgn||!S.seal)return sz('nyraNach');
  if(f.dEnde)return talkNyra();
  if(f.hsKlamm==='d')return sz('nyraWarnung');
  if(f.hd===1&&hsFeuerN()>=2)await sz('nyraZweifel');else await sz('nyraHalle');
  if(FQ_REIHE.daemmerung.some(id=>fq(id)!==3))await fqGeber('daemmerung');
}
async function hsAus(k){S.flags[k]=1;sfx('hit');toast(`${gT('Gelöschte Sonnenfeuer')}: ${hsFeuerN()}/3`);save()}
async function hsFeuer1(){
  await Nar('Das Signalfeuer lodert hoch über dem Grenzweg.');
  if(await ask('',['Das Licht löschen','Noch nicht'])!==0)return;
  await sz('dFeuer1');addRuf('ruf_orden',-1);await hsAus('hdF1');
}
async function hsFeuer2(){
  if(S.flags.hdF2)return Nar('Der Docht ist kalt. Jemand hat frische Blumen danebengelegt.');
  await Nar('Das Altarlicht der Sonnenburg. Es ist noch nie ausgegangen.');
  if(!isNight()){await sz('dFeuer2Tag');
    if(await ask('',['Bis zur Nacht warten und das Licht löschen','Noch nicht'])!==0)return;
    await fadeTo(1,500);const c=(S.clk||0)%DAYN;S.clk=(S.clk||0)-c+(c<200?0:DAYN)+245;await sleep(300);await fadeTo(0,700)}
  else if(await ask('',['Das Licht löschen','Noch nicht'])!==0)return;
  await sz('dFeuer2');addRuf('ruf_orden',-1);await hsAus('hdF2');
}
async function hsFeuer3(){
  if(S.flags.hdF3)return Nar('Das ewige Licht ist erloschen. Das Buch darunter kann man jetzt nicht mehr lesen.');
  await Nar('Das ewige Licht. Es flackert, wenn Kael näher kommt.');
  if(await ask('',['Das Licht löschen','Noch nicht'])!==0)return;
  await sz('dFeuer3');
  if(await battle(['inquis','ritter','inquis'],{intro:'Die Inquisition bewacht das ewige Licht!'})!=='win')return;
  await sz('dFeuer3b');addRuf('ruf_orden',-1);await hsAus('hdF3');
}

/* ---------- Ziele ---------- */
{const alt=ch3Open;ch3Open=function(){const w=hsWeg();return w&&!S.flags.klamm?!!S.flags.hsKlamm:alt()}}
{const alt=ch3Block;ch3Block=async function(){const w=hsWeg(),f=S.flags;if(!w)return alt();
  return Nar(w==='k'?(f.hk?'Dichter Nebel. Hedda kennt den Weg hindurch. Erst die drei Steine.':'Dichter Nebel. Wer den Weg kennt, wartet im Wurzelgrund.'):f.hd?'Dichter Nebel. Ignacius sagt, er weicht, wenn die drei Sonnenfeuer aus sind.':'Dichter Nebel. Wer den Weg kennt, wartet in der Halle unter Kessel.')}}
function hsZiel(){
  const w=hsWeg(),f=S&&S.flags;if(!w||f.final||f.hsKlamm)return null;
  const archiv=(id,t)=>S.map==='archiv'?{map:'archiv',id,t}:{map:'stadt',id:'bischof',t};
  if(w==='k'){
    if(!f.hk||hsSteinN()>=3)return S.map==='wurzelgrund'?{map:'wurzelgrund',id:'hedda',t:'Ziel: Mit Hedda im Wurzelgrund sprechen'}:{map:'wurzelgrund',t:'Ziel: Zu Hedda in den Wurzelgrund – Tor auf der Lichtung im Norden des Nebelwalds'};
    if(!f.hkS1)return archiv(f.archivar?'hkS1':'archivar','Ziel: Den Stein aus dem Archiv holen – Kathedrale in Aurenhall');
    if(!f.hkS2)return{map:'kerker',id:f.koloss?'hkS2':f.kgate?'koloss':'kins',t:'Ziel: Den Stein im Kerker der Sonnenburg holen'};
    return{map:'mine',id:f.minenwyrm?'hkS3':'minenwyrm',t:'Ziel: Den Stein aus der Mine am Grenzweg holen'}}
  if(!f.hd||hsFeuerN()>=3)return S.map==='glashalle'?{map:'glashalle',id:'ignacius',t:'Ziel: Mit Ignacius in der Halle sprechen'}:{map:'glashalle',t:'Ziel: Zu Ignacius in die Halle unter Kessel – Treppe im Nordosten der Ruinen'};
  if(!f.hdF1)return{map:'wacht',id:'signal',t:'Ziel: Das Signalfeuer auf dem Wachturm löschen'};
  if(!f.hdF2)return{map:'burg',id:'hdF2',t:'Ziel: Das Altarlicht in der Sonnenburg löschen, bei Nacht'};
  return archiv('hdF3','Ziel: Das ewige Licht im Archiv löschen – Kathedrale in Aurenhall');
}
// goalTgt (start.js) fragt zuerst mutterZiel
{const alt=mutterZiel;mutterZiel=function(){return hsZiel()||alt()}}
function hsHaupt(){
  const w=hsWeg(),f=S.flags;if(!w||f.final)return'';
  const st=(L)=>L.filter(x=>!x[0]).map(x=>gT(x[1])).join(' · ');
  if(f.hsKlamm)return gT(w==='k'?'Durch die Dornenklamm zur alten Höhle: Komm Benedikt zuvor und schütze die Kinder, auch wenn du sie nicht sehen kannst.':'Durch die Dornenklamm zur alten Höhle. Ignacius und Nyra warten dort auf dich.');
  if(w==='k'){if(!f.hk)return gT('Sprich mit Hedda im Wurzelgrund. Das Tor liegt auf der Lichtung im Norden des Nebelwalds.');if(hsSteinN()>=3)return gT('Bring die drei Steine zu Hedda in den Wurzelgrund.');
    return`${gT('Hol die drei Steine der ersten Siegel zurück')} (${hsSteinN()}/3): `+st([[f.hkS1,'Archiv unter der Kathedrale von Aurenhall'],[f.hkS2,'Kerker der Sonnenburg'],[f.hkS3,'Mine am Grenzweg']])}
  if(!f.hd)return gT('Sprich mit Ignacius in der Halle unter Kessel. Die Treppe liegt im Nordosten der Ruinen.');if(hsFeuerN()>=3)return gT('Alle drei Sonnenfeuer sind aus. Kehr zu Ignacius in die Halle unter Kessel zurück.');
  return`${gT('Lösche die drei Sonnenfeuer des Ordens')} (${hsFeuerN()}/3): `+st([[f.hdF1,'Signalfeuer auf dem Wachturm'],[f.hdF2,'Altarlicht in der Sonnenburg, nur bei Nacht'],[f.hdF3,'Ewiges Licht im Archiv unter der Kathedrale']]);
}
Object.assign(I18N_D,{'Hol die drei Steine der ersten Siegel zurück':'Recover the three stones of the first seals','Archiv unter der Kathedrale von Aurenhall':'Archive beneath the cathedral of Aurenhall','Kerker der Sonnenburg':'Dungeon of Sunhold Castle','Mine am Grenzweg':'Mine on the Border Road',
 'Lösche die drei Sonnenfeuer des Ordens':'Put out the Order’s three sun fires','Signalfeuer auf dem Wachturm':'Signal fire on the watchtower','Altarlicht in der Sonnenburg, nur bei Nacht':'Altar light at Sunhold Castle, only by night','Ewiges Licht im Archiv unter der Kathedrale':'Eternal Lamp in the archive beneath the cathedral'});
{const alt=fqSide;fqSide=function(){const a=alt(),f=S.flags;
  if(f.hexe&&S.chap>=3&&!f.klamm&&!f.route&&!f.endB)for(const[k,zu,frei,ein]of[
    ['kreis',hsKreisZu(),'Der Alte Kreis vertraut dir. Sprich mit Mutter Hedda im Kräutergarten.','Hedda hat dich in den Wurzelgrund eingeladen (Nebelwald, Lichtung im Norden).'],
    ['daemmerung',f.dEnde,'Die Letzte Dämmerung vertraut dir. Sprich mit Schwester Nyra in den Ruinen von Kessel.','Ignacius hat dich in die Halle unter Kessel eingeladen (Ruinen, im Nordosten).']]){
    if(zu||bund()===k)continue;if(f['hs_'+k])a.unshift(ein);else if(ruf(BUND_RUF[k])>=BUND_MIN)a.unshift(frei)}
  return a}}
{const alt=goalHTML;goalHTML=function(){const h=alt(),m=hsHaupt();return m?h.replace(/(<h3>[^<]*<\/h3><p>)[^<]*(<\/p>)/,(_,a,b)=>a+esc(m)+b):h}}

/* ---------- Bosse ---------- */
EN.benedikt={fac:'orden',boss:1,human:1,n:'Bruder Benedikt',tn:'Bruder Benedikt',look:'benedikt',hp:760,atk:17,def:12,mag:27,spd:10,xp:340,g:200,sk:'benedikt',rs:'licht',lines:['Ich habe Euch das erste Sonnengebet beigebracht!','Tretet zur Seite, Kael. Bitte. Ich will Euch nicht wehtun.','Was das Licht nicht sieht, soll nicht sein!']};
EN.ignacius={boss:1,human:1,n:'Ignacius',tn:'Ignacius',look:'praediger',hp:900,atk:18,def:12,mag:29,spd:11,xp:380,g:240,sk:'ignacius',wk:'licht',lines:['Zweihundertzwölf Namen, und Ihr zögert wegen dreien?','Ich habe die Sonne sterben sehen. Es war das Schönste, was ich je gesehen habe.','Sie nennt keinen mehr beim Namen. Auch Euch nicht.']};
Object.assign(I18N_D,{'Ich habe Euch das erste Sonnengebet beigebracht!':'I taught you your very first Sun Prayer!','Tretet zur Seite, Kael. Bitte. Ich will Euch nicht wehtun.':'Step aside, Kael. Please. I don’t want to hurt you.','Was das Licht nicht sieht, soll nicht sein!':'What the Light does not see shall not be!',
 'Zweihundertzwölf Namen, und Ihr zögert wegen dreien?':'Two hundred and twelve names, and you hesitate over three?','Ich habe die Sonne sterben sehen. Es war das Schönste, was ich je gesehen habe.':'I have watched the sun die. It was the most beautiful thing I have ever seen.','Sie nennt keinen mehr beim Namen. Auch Euch nicht.':'She calls no one by name anymore. Not even you.',
 'Das Licht... Kael, ich sehe das Licht nicht mehr...':'The Light... Kael, I can’t see the Light anymore...','Noch ein Gebet. Nur noch eines.':'One more prayer. Just one more.','Kinder der Nacht, haltet mich.':'Children of the night, hold me.','Es wird dunkel. Endlich.':'It is getting dark. At last.',
 'Zwölftes Gebet':'Twelfth Prayer','Heilige Kette':'Holy Chain','Segen des Morgens':'Blessing of the Morning','Schwarzes Glas':'Black Glass','Ewige Nacht':'Endless Night','Ruf der Halle':'Call of the Hall'});
BOSS_LV.benedikt=14;BOSS_LV.ignacius=15;SOLL_LV.wurzelgrund=12;SOLL_LV.glashalle=12;
BOSSRUF.benedikt=['Noch ein Gebet. Nur noch eines.','Das Licht... Kael, ich sehe das Licht nicht mehr...'];
BOSSRUF.ignacius=['Kinder der Nacht, haltet mich.','Es wird dunkel. Endlich.'];
Object.assign(NW_ESK,{
  async benedikt(e,t,r){const nm=eName(e);
    if(r<.24){note(`${nm}: ${gT('Zwölftes Gebet')}!`);await castE(e,'#ffd060');for(const m of alivePa()){const[x,y]=pC(m);fxPillar(x,y+10,'#ffe07a',10);hurt(m,magi(e,m,.75),0,{el:'licht'});await sleep(70)}await sleep(420);quiet();return 3}
    if(r<.42){note(`${nm}: ${gT('Heilige Kette')}!`);await castE(e,'#fff0a0');await fxOrb(eC(e),pC(t),'#ffe07a',360,6);const[x,y]=pC(t);fxRing(x,y,'#ffe07a');hurt(t,magi(e,t,1.25),0,{el:'licht'});if(t.hp>0&&Math.random()<.4)addSt(t,'blind',2,0);await sleep(420);quiet();return 2}
    if(r<.54&&e.hp<e.mhp*.7&&(e.heals||0)<3){e.heals=(e.heals||0)+1;note(`${nm}: ${gT('Segen des Morgens')}!`);await castE(e,'#a0ffb0');for(const q of B.en)if(q.hp>0){const v=Math.min(q.mhp-q.hp,Math.round(q.mhp*.08));q.hp+=v;const[x,y]=eC(q);fxHeal(x,y,'#a0ffb0');if(v)fx(x,y-10,'+'+v,'#a0ffb0')}updPanel();await sleep(500);quiet();return 1}
  },
  async ignacius(e,t,r){const nm=eName(e);
    if(r<.2){note(`${nm}: ${gT('Ewige Nacht')}!`);await castE(e,'#5a4a90');fxEclipse();await sleep(800);shake(8,500);for(const m of alivePa()){const[x,y]=pC(m);burst(x,y,14,['#1e1830','#5a4a90','#d02040'],{vmax:95});hurt(m,magi(e,m,.75),0,{heavy:1})}await sleep(480);quiet();return 3}
    if(r<.44){note(`${nm}: ${gT('Schwarzes Glas')}!`);await castE(e,'#8a5af0');for(let i=0;i<2;i++){await fxOrb(eC(e),pC(t),'#8a5af0',260,5);const[x,y]=pC(t);burst(x,y,12,['#c8b0ff','#4a2f88','#ffffff'],{vmax:90});hurt(t,magi(e,t,.7),0);if(t.hp<=0)break}await sleep(400);quiet();return 2}
    if(r<.6&&B.en.filter(x=>x.hp>0).length<3){note(`${nm}: ${gT('Ruf der Halle')}!`);await castE(e,'#d02040');const n=mkEnemy(pick(['schatten','schattenhund']),B.en.length%4,4);B.en.push(n);bes(n.id).s=1;const[x,y]=eC(n);burst(x,y,24,['#1e1830','#5a4a90','#d02040'],{vmax:90});updPanel();await sleep(500);quiet();return 1}
  }
});

/* ---------- In der Höhle ---------- */
{const alt=finale;finale=async function(){const w=hsWeg();return w==='k'?hsFinaleKreis():w==='d'?hsFinaleNacht():alt()}}
async function hsFinaleKreis(){
  const f=S.flags;f.hsBene=1;await sz('kHoehle');
  await battle(['benedikt','inquis'],{boss:1,intro:'Bruder Benedikt und die Inquisition greifen an!'});
  f.final=1;f.hsFin='k';await sz('kSieg');f.hsBene=0;
  await endingB();
}
async function hsFinaleNacht(){
  const f=S.flags;await sz('dHoehle');
  const r=await ask('Ignacius hält Kael die Hand hin. Lyra stellt sich vor die Kinder.',['Das Ritual brechen','Das Ritual vollenden'],'');
  if(r!==1){
    await sz('dBruch');await battle(['ignacius'],{boss:1,intro:'Ignacius ruft die Nacht herbei!'});
    f.final=1;f.hsFin='d';await sz('dBruch2');
    if(riss()>=RISS_N){f.hsIgn=1;save();await sz('dBruchHell');return endingB()}
    await sz('dBruchNacht');return endingNacht(1)}
  await sz('dVoll');await battle(['lyra'],{boss:1,intro:'Lyra stellt sich ein zweites Mal vor die Kinder!'});
  f.final=1;f.hsFin='d';await sz('dVoll2');return endingNacht(0);
}
// Nach dem Kampf gegen Benedikt: Der Kreis nimmt alle auf. Die anderen Wege brauchen weiterhin genug Risse.
{const alt=hoehleExit;hoehleExit=async function(){
  if(S.flags.hsFin!=='k')return alt();
  const heim='Zurück in den Wurzelgrund, mit Lyra und den Kindern (Ende)',berge='Mit Lyra und den Kindern über die Berge (Ende)',au='Nach Aurenhall: Aurelian zur Rede stellen',nein='Noch bleiben';
  await sz('kAusgang');
  const L=riss()>=RISS_N?[heim,berge,au,nein]:[heim,nein];
  if(L.length<3)await Ly('Allein gegen Aurelian? Dafür hast du zu lange weggesehen, Kael. Komm erst einmal mit uns.');
  const w=L[await ask('Der Ausgang der Höhle. Wohin jetzt?',L)];
  if(w===heim)return endingHain();
  if(w===berge)return endingB2();
  if(w===au){S.flags.hsFin='k2';return alt()}
  placePlayer(S.x,S.y+1);
}}

/* ---------- Die beiden Enden ---------- */
ENDS.push(['hain','Der Hain'],['nacht','Die Nacht']);
ACH.push({id:'hain',n:'Der Hain',d:'Erreiche das Ende „Der Hain“.',t:M=>(M.ends||[]).includes('hain')},{id:'nacht',n:'Die Nacht',d:'Erreiche das Ende „Die Nacht“.',t:M=>(M.ends||[]).includes('nacht')});
async function endingHain(){
  await fadeTo(1,900);S.flags.hsFin='heim';S.map='wurzelgrund';placePlayer(12,12);S.dir=0;mode='walk';await fadeTo(0,900);
  await sz('kEnde');
  await fadeTo(1,900);mode='black';await fadeTo(0,10);
  await endCard('Ende · Der Hain','Vergeben hat {ihm|ihr} niemand.\nAber am Tisch stand jeden Abend ein Teller mehr.','Es gibt andere Enden. Auch die Nacht hat eine Seite.','hain');
}
async function endingNacht(gebrochen){
  await fadeTo(1,1200);mode='black';await fadeTo(0,10);
  await sz('dEnde');await sz(gebrochen?'dEndeB':'dEndeA');
  S.flags.hsNachtB=gebrochen;
  await endCard('Ende · Die Nacht','Kael wollte Gerechtigkeit für die Toten.\nAm Ende war es nur für alle gleich dunkel.','Es gibt andere Enden. Manche davon haben einen Morgen.','nacht');
}
Object.assign(I18N_D,{'Der Hain':'The Grove','Die Nacht':'The Night','Ende · Der Hain':'Ending · The Grove','Ende · Die Nacht':'Ending · The Night',
 'Erreiche das Ende „Der Hain“.':'Reach the ending “The Grove”.','Erreiche das Ende „Die Nacht“.':'Reach the ending “The Night”.',
 'Vergeben hat {ihm|ihr} niemand.\nAber am Tisch stand jeden Abend ein Teller mehr.':'Nobody forgave {him|her}.\nBut every evening, there was one more plate on the table.','Es gibt andere Enden. Auch die Nacht hat eine Seite.':'There are other endings. The night has a side of its own.',
 'Kael wollte Gerechtigkeit für die Toten.\nAm Ende war es nur für alle gleich dunkel.':'Kael wanted justice for the dead.\nIn the end, it was simply dark for everyone.','Es gibt andere Enden. Manche davon haben einen Morgen.':'There are other endings. Some of them have a morning.'});

/* ---------- Abspann ---------- */
const HS_ABS={
 hain:()=>[
  {n:'Das Königreich',ton:'abend',p:[['burg',120]],t:['König Severus ließ jeden Baum an der Grenze zählen und keinen fällen. Seine Holzfäller kamen nie zurück. Drei von ihnen wohnen jetzt im Wurzelgrund.','King Severus had every tree on the border counted, and not one felled. His woodcutters never came back. Three of them live in Rootdeep now.']},
  {n:'Weidenau',ton:'tag',bg:['huegel'],p:[['haus',20,{dach:'#e0a92c',wand:'#f0e8d8'}],['haus',240],['wegweiser',150]],f:[['siedler',70,'idle'],['alter',200,'idle',1]],t:['Weidenau gehörte weiter dem Orden. Aber eines Morgens stand ein alter Mann am Zaun und zeigte dem Siedler Berthold, wie man gerade pflügt.','Weidenau still belonged to the Order. But one morning an old man stood at the fence and showed a settler named Berthold how to plow a straight line.']},
  {n:'Mutter Hedda',ton:'nacht',bg:['wald'],p:[['wurzeln',200]],f:[['hedda',120,'idle']],t:['Hedda starb im Frühjahr, im Sitzen, mit einer Schere in der Hand. Runa hütet jetzt den Kreis. Wer dort die Hand auf die Steine legt, sieht Hedda manchmal noch beim Schneiden.','Hedda died in the spring, sitting down, with a pair of shears in her hand. Runa tends the Circle now. Lay a hand on the stones, and sometimes you can still see Hedda pruning.']},
  {n:'Lyra',ton:'morgen',bg:['wald'],p:[['feuer',160]],f:[['lyra',100,'cast'],['mila',190,'idle',1,1.5],['hanne',220,'idle',1,1.5]],t:['Lyra lehrt die Kinder im Wurzelgrund lesen. Das erste Wort, das Hanne schreiben konnte, war Vogel. Das zweite war Kael, mit zwei Fehlern.','Lyra teaches the children of Rootdeep to read. The first word Hanne could write was bird. The second was Kael, with two mistakes in it.']},
  has('wolf')&&{n:'Nox',ton:'nacht',bg:['wald'],f:[['wolf',140,'idle']],t:['Nox schläft quer vor dem Wurzeltor. Es kommt niemand herein, den er nicht kennt. Und niemand hinaus, ohne über ihn zu stolpern.','Nox sleeps stretched across the root gate. No one he doesn’t know gets in. And no one gets out without tripping over him.']},
  has('cassian')&&{n:'Cassian',ton:'tag',bg:['wald'],p:[['wurzeln',220]],f:[['cassian',110,'idle']],t:['Cassian war der Erste der siebenundzwanzig. Er hat sein Siegel in ein Beet gelegt. Es wächst Kresse darauf.','Cassian was the first of the twenty-seven. He buried his seal in a vegetable patch. There is cress growing on it.']},
  has('serana')&&{n:'Serana',ton:'nacht',p:[['burg',150]],f:[['serana',100,'victory']],t:['Serana besorgt dem Wurzelgrund, was er braucht. Fragt man sie woher, zählt sie langsam die Türme der Sonnenburg auf.','Serana finds Rootdeep whatever it needs. Ask her where it comes from, and she slowly lists the towers of Sunhold Castle.']},
  has('morla')&&{n:'Morla',ton:'abend',bg:['wald'],p:[['feuer',140]],f:[['morla',100,'cast']],t:['Morla und der Steinhauer Veit streiten jeden Abend, wessen Suppe besser ist. Es ist dieselbe Suppe.','Morla and Veit the stonecutter argue every evening about whose soup is better. It is the same soup.']},
  S.flags.nyra&&{n:'Schwester Nyra',ton:'nacht',bg:['huegel'],p:[['ruine',140],['mond',260]],f:[['nyra',100,'cast']],t:['Nyra kam einmal im Winter und legte die Hand auf die Steine. Sie blieb bis zum Morgen. Dann bat sie um Tinte und schrieb zweihundertzwölf Namen auf.','Nyra came once, in the winter, and laid her hand on the stones. She stayed until morning. Then she asked for ink and wrote down two hundred and twelve names.']},
  {n:'Die Mondlose',ton:'nacht',bg:['wald'],p:[['schatten',40],['mond',260]],t:['In manchen Nächten steht eine Frau aus Schatten vor dem Tor. Sie kommt nicht herein. Kael geht dann hinaus und setzt sich zu ihr, bis sie zu summen aufhört.','On some nights, a woman of shadows stands before the gate. She does not come in. Then Kael goes out and sits with her until she stops humming.']},
  {n:'Kael',ton:'abend',bg:['wald'],p:[['graeber',180,{n:4,blumen:1}],['wurzeln',30]],f:[['kael',110,'kneel',0,2,{ohneWaffe:1}]],t:['Kael hält die Wache, die sonst keiner will, die kurz vor Sonnenaufgang. {Er|Sie} sieht jedem ins Gesicht, der kommt. {Er|Sie} hat viel nachzuholen.','Kael keeps the watch no one else wants, the one just before sunrise. {He|She} looks everyone who comes in the face. {He|She} has a lot of catching up to do.']}],
 nacht:()=>{const b=S.flags.hsNachtB;return[
  {n:'Das Königreich',ton:'nacht',p:[['burg',120],['mond',250,{schwarz:1}]],t:['König Severus ließ in Aurenhall jede Kerze beschlagnahmen. Seine Fenster waren die letzten, die noch leuchteten. So fanden ihn die Hungrigen leicht.','King Severus had every candle in Aurenhall seized. His windows were the last ones still lit. That made him easy for the hungry to find.']},
  {n:'Weidenau',ton:'nacht',bg:['huegel'],p:[['haus',20,{dach:'#e0a92c',wand:'#f0e8d8'}],['ruine',240]],f:[['siedler',70,'idle']],t:['Die Siedler verließen Weidenau, als der Brunnen zufror. Damit stand das Dorf ein zweites Mal leer. Diesmal hat es niemand ein Wunder genannt.','The settlers left Weidenau when the well froze over. And so the village stood empty a second time. This time nobody called it a miracle.']},
  b?{n:'Lyra',ton:'nacht',bg:['berge'],p:[['feuer',160]],f:[['lyra',100,'cast'],['mila',190,'idle',1,1.5],['tomek',215,'idle',1,1.5],['hanne',238,'idle',1,1.5]],t:['Lyra brachte die Kinder über die Berge, von Feuer zu Feuer. Auf der anderen Seite erzählt sie ihnen, wie die Sonne ausgesehen hat. Hanne glaubt es ihr nicht.','Lyra led the children over the mountains, from fire to fire. On the far side, she tells them what the sun used to look like. Hanne doesn’t believe her.']}
   :{n:'Lyra',ton:'nacht',p:[['kloster',130],['kerze',100]],t:['Im Kloster Morgenstein brennen vier Kerzen. Drei kleine und eine rote. Schwester Oda zündet sie an, solange noch Wachs da ist.','Four candles burn at Morgenstein Monastery. Three small ones and a red one. Sister Oda lights them for as long as there is wax.']},
  (has('brann')||S.flags.brannW||S.away&&S.away.brann)&&{n:'Brann',ton:'nacht',bg:['huegel'],p:[['ruine',30],['haus',170,{name:1}]],f:[['brann',120,'idle']],t:['Brann blieb in Kessel. Dort war es immer schon dunkel, sagt er, er kennt sich aus. Er zeigt Leuten, wie man Asche warm hält.','Brann stayed in Kessel. It was always dark there, he says, he knows his way around. He teaches people how to keep ashes warm.']},
  has('wolf')&&{n:'Nox',ton:'nacht',bg:['wald'],p:[['mond',260,{schwarz:1}]],f:[['wolf',140,'idle']],t:['Nox geht seitdem immer einen Schritt voraus. Er sieht im Dunkeln. Einer von beiden muss es ja.','Nox always walks one step ahead now. He can see in the dark. One of them has to.']},
  has('serana')&&{n:'Serana',ton:'nacht',p:[['burg',150]],f:[['serana',100,'idle']],t:['Serana hat immer gesagt, die Nacht sei die beste Zeit für ihre Arbeit. Jetzt gibt es nichts mehr zu stehlen, nur noch Brot. Das verschenkt sie.','Serana always said the night was the best time for her line of work. Now there is nothing left to steal but bread. She gives it away.']},
  {n:'Schwester Nyra',ton:'nacht',bg:['huegel'],p:[['ruine',150],['kerze',130]],f:[['nyra',90,'cast'],['rachejunge',180,'idle',1,1.5]],t:b?['Nyra öffnete die Halle für jeden, der fror. Sie lehrt Till lesen, bei Kerzenlicht, aus einem Buch mit zweihundertzwölf Namen.','Nyra opened the hall to anyone who was cold. She teaches Till to read by candlelight, from a book with two hundred and twelve names.']:['Nyra ritzte drei neue Namen in das schwarze Glas. Dann zerschlug sie die Wand.','Nyra scratched three new names into the black glass. Then she smashed the wall.']},
  {n:'Magnus',ton:'nacht',p:[['burg',180]],f:[['magnus',100,'idle']],t:['Feldherr Magnus ritt mit einer Fackel hinaus, um sein Kind zu suchen. Zum ersten Mal in seinem Leben. Die Fackel fand man im Frühling, der keiner war.','Lord Marshal Magnus rode out with a torch to look for his child. For the first time in his life. They found the torch in the spring, or what should have been one.']},
  {n:'Die Mondlose',ton:'nacht',bg:['huegel'],p:[['schatten',60],['mond',260,{schwarz:1}]],f:[['mondlose',180,'idle',1]],t:['Sie war frei. Sie suchte weiter. In all der Dunkelheit fand sie überall Kinder, und keines davon war ihres.','She was free. She went on searching. In all that darkness she found children everywhere, and none of them was hers.']},
  {n:'Kael',ton:'nacht',bg:['huegel'],p:[['kerze',150],['siegel',50,{kalt:1,bruch:1}]],f:[['kael',110,b?'idle':'kneel',0,2,{ohneWaffe:1}]],t:b?['Kael trägt eine Laterne und ruft drei Namen. In Kessel sagen sie, am Rand des Himmels sei es manchmal grau. {Er|Sie} geht immer in diese Richtung.','Kael carries a lantern and calls three names. In Kessel they say it sometimes turns gray at the edge of the sky. {He|She} always walks in that direction.']:['Kael hat für Gerechtigkeit gekämpft, erst für das Licht, dann für die Nacht. Beide haben {ihm|ihr} gedankt. Keiner hat {ihm|ihr} gesagt, wer die drei waren. {Er|Sie} hat nie gefragt.','Kael fought for justice, first for the Light, then for the night. Both of them thanked {him|her}. Neither told {him|her} who the three were. {He|She} never asked.']}]}
};
{const alt=absTafeln;absTafeln=function(art){if(!HS_ABS[art])return alt(art);
  const L=HS_ABS[art]().filter(Boolean);return L.map(t=>{I18N_D[t.t[0]]=t.t[1];return{...t,t:t.t[0]}})}}

/* ---------- Tagebuch ---------- */
{const T=[
 {k:'hsKreis',w:f=>f.hsDa_k,n:'Wurzelgrund',t:[
  ['Unter dem Nebelwald leben Schatten in kleinen Häusern. Sie kochen Suppe. Hedda sagt, ich soll zuhören. Ich höre Kinder und sehe Krallen.','Shadows live in little houses beneath the Mistwood. They make soup. Hedda tells me to listen. I hear children, and I see claws.'],
  ['Unter dem Nebelwald leben die Leute aus Weidenau. Ich saß an ihrem Tisch und habe sie Schatten genannt, ins Gesicht.','The people of Weidenau live beneath the Mistwood. I sat at their table and called them shadows, to their faces.']]},
 {k:'hsNacht',w:f=>f.hsDa_d,n:'Die Halle unter Kessel',t:[
  ['Sie schreiben dort die Namen der Toten auf. Ich lösche die Feuer derer, die sie umgebracht haben. Das ist gerecht. Ich habe es dreimal nachgerechnet.','They write down the names of the dead there. I put out the fires of those who killed them. That is justice. I have done the sums three times.'],
  ['Ich bin von einem alten Mann, der ruhig sprach, zu einem anderen gelaufen, der ruhig sprach. Dazwischen lagen drei gelöschte Feuer.','I ran from one old man who spoke calmly to another old man who spoke calmly. Between them lay three fires I put out.']]}];
 for(const e of T){for(const[d,x]of e.t)I18N_D[d]=x;TB.push({...e,t:e.t.map(x=>x[0])})}
 I18N_D['Die Halle unter Kessel']='The Hall Beneath Kessel'}
