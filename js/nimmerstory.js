// Sunseal · Nimmertag: Isauras Geschichte, die vier Aufgaben im Tal, Aurelians Lehrerin im Finale und die Tafel im Abspann
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach nimmertag.js und nimmerboss.js, vor start.js).
/* Was geschehen ist: Isaura war eine der zwölf Stifter des Sonnenordens (512). Ihr Siegel zeigte ihr die Toten, auch ihre Tochter Linnea.
   Sie ertrug es nicht und drehte es um (552). Seitdem stirbt sie nicht, wird nicht satt und weiß nicht mehr, wie Linnea aussah.
   Vor vierzig Jahren (772) zeigte sie dem jungen Aurelian, wie man ein Siegel umdreht. Darum sucht sie Kael auf: Dieses Siegel ist auch ihr Werk.
   Merker: nm war im Tal · nmI Audienz gehabt · nmB Bild (1 angenommen, 2 alles gefunden, 3 gezeigt, 4 verschwiegen), nmB1 Spieluhr, nmB2 Kerben, nmB3 Skizze
           nmZ Blutzoll (1 von Friede gehört, 2 beide Spuren, 3 Keller offen, 4 Adalbert besiegt), nmZv Vinzenz, nmZb Balthas
           nmJ erste Jagd (1 angeboten, 2 gelernt, 3 Ewald tot, 4 ohne Blut) · nmG der Gast (1 zugesagt, 2 frei, 3 verraten, 4 vorbei), nmGo offen gefragt
           nmWahr (1 mit Siegel gehört, 2 ohne Siegel verstanden) */
const nmF=()=>S.flags;
const nmV=()=>vpBlut(),nmG=()=>!vpBlut(),nmS=()=>!!S.seal,nmO=()=>!S.seal,nmW=()=>!vpBlut()&&!!(S.flags.halbwolf||has('wolf'));
const nmKennt=()=>!!(S.flags.vampNein||S.flags.vampJa);

szNeu({
/* ---------- Kutsche und Ankunft ---------- */
nmKutsche:[['','Am Wegrand steht eine schwarze Kutsche. Die Vorhänge sind zugezogen, die Laternen brennen rot, auch am hellen Tag.','A black coach is standing by the roadside. The curtains are drawn, and its lanterns burn red, even in broad daylight.'],
  ['K','Wem gehört dieser Wagen?','Whose coach is this?'],
  ['','Der Kutscher sagt nichts. Er zeigt mit der Peitsche nach Norden, hinter die Hügelgräber. Dann hält er die Tür auf.','The coachman says nothing. He points his whip north, past the barrows. Then he holds the door open.'],
  ['','Auf dem Sitz liegt eine Karte. „Für {Ritter|die Ritterin} Kael. Kommt, wann Ihr wollt. Geht, wann Ihr wollt. I.“','A card is lying on the seat. “For Kael, Knight of the Sun. Come when you like. Leave when you like. I.”'],
  ['Brann','Ein fremder Wagen, ein stummer Kutscher, rote Lampen. Was soll da schon schiefgehen.','Strange coach, silent driver, red lamps. What could possibly go wrong.',rjHat('brann')],
  ['Serana','Die Beschläge sind echtes Gold. Ich bin dafür.','Those fittings are real gold. I vote yes.',rjHat('serana')],
  ['Nox','*legt die Ohren an, springt aber als Erster hinein*','*flattens his ears, but is the first to jump in*',rjHat('wolf')]],
nmAnkunft:[['','Die Kutsche fährt lange bergab. Irgendwann hört hinter den Vorhängen das Tageslicht auf, als hätte jemand eine Tür geschlossen.','The coach rolls downhill for a long time. At some point the daylight behind the curtains simply stops, as if someone had closed a door.'],
  ['','Ein Dorf mit roten Laternen, darüber ein Schloss. Kein Stern bewegt sich.','A village with red lanterns, and a castle above it. Not one star is moving.'],
  ['','Auf einem Schild steht: „Nimmertag. Hier ging die Sonne nie auf. Bitte nicht nach ihr fragen.“','A sign reads: “Nevermorn. The sun never rose here. Kindly don’t ask about it.”'],
  ['K','Ein Ort ohne Licht. Dann braucht man mich hier.','A place without Light. Then I am needed here.',nmS],
  ['K','Ein Ort, den die Sonne vergessen hat. Und alle Fenster sind hell.','A place the sun forgot. And every window is lit.',nmO],
  ['Lyra','Da spielen Kinder. Und keiner ruft sie ins Haus, nur weil es dunkel ist.','There are children playing. And nobody’s calling them in just because it’s dark.',rjHat('lyra')],
  ['Cassian','Mein Siegel mag das hier nicht. Es zieht nach unten, als wollte es im Boden verschwinden.','My seal doesn’t like it here. It’s pulling downward, as if it wanted to sink into the ground.',rjHat('cassian')]],
nmWillkommen:[['Egmont','Man hat Euch erwartet. Der Mantel? Nein, behaltet ihn. Der Wind meint es hier nicht persönlich.','You were expected. Your cloak? No, do keep it. The wind here means nothing by it.'],
  ['','An den Fenstern heben Leute die Hand. Jemand hat ein Tuch aufgehängt. „Willkommen“ steht darauf, das zweite M ist etwas zu groß geraten.','People raise their hands at the windows. Somebody has hung up a banner. “Welcome,” it says, though the M came out a little too big.'],
  ['Egmont','Ihr gehört jetzt zur Nacht. Also gehört Ihr auch ein wenig zu uns. Im Schloss ist ein Zimmer für Euch gerichtet. Unsere Fürstin wartet, aber sie wartet gern.','You belong to the night now. So you belong to us a little, too. A room has been made ready for you at the castle. Our Queen is waiting, but she quite enjoys waiting.'],
  ['K','Ich bin kein Geschöpf der Nacht. Ich trage sie nur, bis das Licht sie mir abnimmt.','I am no creature of the night. I merely carry it until the Light takes it from me.',nmS],
  ['Egmont','Selbstverständlich. Das Frühstück ist um Mitternacht.','Of course. Breakfast is at midnight.']],
nmGeduldet:[['','Die Gespräche hören auf. Ein Fensterladen klappt zu, dann noch einer.','The talking stops. A shutter snaps closed, and then another.'],
  ['Egmont','Guten Abend. Ihr dürft gehen, wohin Ihr wollt, und reden, mit wem Ihr wollt. So will es unsere Fürstin.','Good evening. You may go wherever you like and speak to whomever you like. That is our Queen’s wish.'],
  ['Egmont','Ich gehe hinter Euch her. Das ist mein Wunsch.','I shall be walking behind you. That is mine.'],
  ['K','Ich habe nichts zu verbergen.','I have nothing to hide.'],
  ['Egmont','Nein. Das haben die mit den Siegeln nie.','No. The ones with the seals never do.',nmS],
  ['Egmont','Das wäre einmal etwas Neues.','That would make a change.',nmO],
  ['Egmont','Und bitte: Der Hundegeruch. Die Herrschaften sind da empfindlich. Vinzenz lüftet dann immer drei Tage.','And if I may: the smell of dog. The ladies and gentlemen are sensitive to that. Vinzenz always airs the place for three days afterward.',nmW],
  ['Nox','*schüttelt sich sehr gründlich, direkt neben Egmont*','*gives himself a very thorough shake, right next to Egmont*',()=>nmG()&&has('wolf')]],
nmEgmontG:[['Egmont','Beachtet mich nicht. Ich bin gar nicht da.','Pay me no mind. I’m not even here.'],['Egmont','Ihr bleibt oft stehen und seht Leute an. Die mögen das nicht. Ich auch nicht. Weiter.','You stop and stare at people a great deal. They don’t like it. Neither do I. Move along.']],
nmEgmontG2:[['Egmont','Der Letzte mit einem Siegel, der hier war, hat beim Abschied das Tal gesegnet. Drei Lauben sind abgebrannt.','The last one with a seal who came here blessed the valley on the way out. Three garden sheds burned down.']],
nmEgmontV:[['Egmont','Eure Stiefel stehen geputzt vor der Tür. Es waren nicht Eure Stiefel, aber es sind jetzt gute.','Your boots are outside your door, polished. They weren’t your boots, but they’re good ones now.']],
nmEgmontF:[['Egmont','Ich gehe nicht mehr hinter Euch her. Es fehlt mir ein wenig. Man kommt so an die frische Luft.','I no longer walk behind you. I miss it a little. It does get one out in the fresh air.']],
nmEgmontK:[['Egmont','Ich habe heute das zweite Frühstück abbestellt. Ewald hat es sonst immer mitgenommen.','I cancelled the second breakfast today. Ewald used to take it with him.']],

/* ---------- Isaura ---------- */
nmIsa1:[['','Auf dem Thron sitzt eine Frau mit einer goldenen Krone. Sie liest. Sie legt erst ein Lesezeichen ein, dann sieht sie auf.','A woman with a golden crown is sitting on the throne. She is reading. She puts in a bookmark first, and only then looks up.'],
  ['Isaura','Da bist du also. Draußen nennen sie mich die Vampirfürstin. Hier drin genügt Isaura.','So here you are. Out there they call me the Vampire Queen. In here, Isaura will do.',nmKennt],
  ['Isaura','Da bist du also, {der Ritter|die Ritterin} mit dem Siegel. Ich bin Isaura. Draußen sagt man Vampirfürstin, wenn man höflich ist.','So here you are, the knight with the seal. I am Isaura. Out there they say Vampire Queen, if they’re being polite.',()=>!nmKennt()],
  ['K','Ich kenne Euch. Ihr steht im großen Fenster der Kathedrale. Die Gekrönte. Eine der zwölf Stifter.','I know you. You are in the great window of the cathedral. The Crowned One. One of the twelve founders.'],
  ['Isaura','Dort habe ich ein Schwert in der Hand. Ich hatte nie ein Schwert. Ich hatte ein Messer für Äpfel und eine schöne Handschrift.','They gave me a sword there. I never had a sword. I had a knife for apples and rather nice handwriting.'],
  ['K','Die Stifter sind im Licht gestorben. Das wird jeden Herbst verlesen.','The founders died in the Light. It is read aloud every autumn.',nmS],
  ['Isaura','Zwölf Särge, alle leer. Ich weiß. Ich habe die Blumen ausgesucht.','Twelve coffins, all empty. I know. I picked the flowers.'],
  ['Isaura','Du gehörst jetzt zu uns, ob du das Wort magst oder nicht. Nimm dir, was du brauchst. Außer Menschen. Die fragt man hier.','You are one of us now, whether you care for the word or not. Take whatever you need. Except people. Here, we ask them.',nmV],
  ['Isaura','Du gehörst nicht zu uns, und man wird es dich merken lassen. Aber niemand rührt dich an. Darauf gebe ich dir mein Wort, und das hält länger als die meisten.','You are not one of us, and they will let you feel it. But no one will lay a hand on you. You have my word, and mine has lasted longer than most.',nmG],
  ['K','Und die Menschen da unten im Dorf? Haltet Ihr die gefangen?','And the people down in the village? Are they your prisoners?'],
  ['Isaura','Drei Tropfen im Monat, aus dem Finger. Dafür fragt hier niemand nach Zehnten, Siegeln oder Schatten. Die Kutsche fährt jeden zurück, der es sagt. Bisher hat es kaum einer gesagt.','Three drops a month, from the finger. In return, no one here asks about tithes, seals or shadows. The coach takes back anyone who says so. So far, hardly anyone has.'],
  ['','An der Wand der Galerie nebenan hängt ein großes Bild. Isaura sieht nicht hin. Sie sieht so sehr nicht hin, dass man es bemerkt.','A large painting hangs in the gallery next door. Isaura isn’t looking at it. She is not looking at it so hard that it’s noticeable.']],
nmIsaFrage:[['Isaura','Setz dich nicht, der Stuhl ist nur für Leute, die lange bleiben. Was willst du wissen?','Don’t sit down, that chair is for people who stay a long time. What would you like to know?']],
nmStifter:[['Isaura','Wir waren zwölf. Eine Hebamme, zwei Schmiede, ein Priester, der nicht mehr glaubte. Und ich. Ich habe die Listen geschrieben.','There were twelve of us. A midwife, two smiths, a priest who had lost his faith. And me. I wrote the lists.'],
  ['K','Welche Listen?','What lists?'],
  ['Isaura','Die der Toten. Es war ein schlechtes Jahr. Der Alte Kreis schnitt uns Steine, damit wir sie noch einmal sehen konnten. Dafür waren die Siegel da. Zum Verabschieden.','Of the dead. It was a bad year. The Old Circle cut us stones so that we could see them once more. That is what the seals were for. For saying goodbye.'],
  ['K','Und die Lichtweihe? Danach zählen wir doch die Jahre.','And the Consecration of the Light? That is what we count our years from.'],
  ['Isaura','Die war da schon fünfhundert Jahre her. Ein Fest des Alten Kreises, mit einer Kerze in jedem Fenster. Wir haben nur weitergezählt. Heute glaubt jeder, es sei unser Licht gewesen.','That was already five hundred years past. A festival of the Old Circle, with a candle in every window. We merely kept counting. Today everyone believes the Light was ours.'],
  ['K','Siegel zeigen Schatten. Damit man sie bekämpft.','Seals show shadows. So that we can fight them.',nmS],
  ['Isaura','Ja. So steht es heute in den Büchern. In meiner Handschrift, übrigens. Sehr gut gefälscht.','Yes. That is what the books say today. In my handwriting, as it happens. A very good forgery.',nmS],
  ['K','Zum Verabschieden. Und dann hat sie jemand umgedreht.','For saying goodbye. And then somebody turned them around.',nmO],
  ['Isaura','Dann hat sie jemand umgedreht. Setz dich doch. Der Stuhl ist jetzt auch für dich.','And then somebody turned them around. Do sit down. The chair is for you, too, now.',nmO],
  ['Isaura','Eine gehörte nicht zu uns zwölf. Sie stand mit der Laterne an der Tür, als es so weit war. Sie sah zu und sah dann weg. Alrun. Ich denke manchmal, sie war die Klügste von allen. Oder nur die Müdeste.','One woman was not among the twelve. She stood at the door with the lantern when the time came. She watched, and then she looked away. Alrun. I sometimes think she was the wisest of us all. Or only the most tired.']],
nmBild1:[['','Ein großes Bild in einem goldenen Rahmen: Isaura, jünger, mit einem Mädchen auf dem Schoß. Das Kleid ist gemalt, die Hände, jede Locke. Nur das Gesicht des Mädchens ist grau.','A large painting in a golden frame: Isaura, younger, with a girl on her lap. The dress is painted, and the hands, and every curl. Only the girl’s face is gray.'],
  ['','Es wurde nichts übermalt. Es war nie etwas da.','Nothing has been painted over. There was never anything there.'],
  ['Lyra','Wer malt denn ein ganzes Kind und lässt das Gesicht weg?','Who paints a whole child and leaves out the face?',rjHat('lyra')]],
nmBildA:[['K','Das Bild in der Galerie. Wer ist das Mädchen?','The painting in the gallery. Who is the girl?'],
  ['','Isaura schließt das Buch. Diesmal ohne Lesezeichen.','Isaura closes her book. This time without a bookmark.'],
  ['Isaura','Meine Tochter. Linnea. Sie wurde sieben Jahre alt.','My daughter. Linnea. She lived to be seven.'],
  ['Isaura','Als sie starb, hat mein Siegel sie mir gezeigt. Jeden Morgen, am Fußende. Vierzig Jahre lang. Sie hat nie etwas gesagt. Sie hat nur gewartet, dass ich aufstehe.','When she died, my seal showed her to me. Every morning, at the foot of the bed. For forty years. She never said a word. She only waited for me to get up.'],
  ['Isaura','Eines Morgens konnte ich nicht mehr. Ich habe den Stein aus der Fassung genommen und umgedreht. Es ging ganz leicht.','One morning I couldn’t bear it any longer. I took the stone out of its setting and turned it around. It was so very easy.'],
  ['Isaura','Danach war sie fort. Vom Fußende. Und aus meinem Kopf. Ich weiß noch, dass ich sie geliebt habe. So, wie man weiß, dass es irgendwo ein Meer gibt.','After that she was gone. From the foot of the bed. And from my mind. I still know that I loved her. The way you know there is a sea somewhere.'],
  ['K','Und seitdem sterbt Ihr nicht.','And since then you cannot die.'],
  ['Isaura','Wer seine Toten wegschickt, den nehmen sie auch nicht mehr mit. Das hat uns keiner gesagt.','If you send your dead away, they won’t take you with them either. Nobody told us that.'],
  ['Isaura','Elf Maler habe ich bezahlt. Jeder hat nach dem Gesicht gefragt. Wenn du draußen etwas findest, irgendetwas von ihr... Ich verlange nichts. Ich frage nur.','I’ve paid eleven painters. Every one of them asked about the face. If you should find something out there, anything of hers... I demand nothing. I’m only asking.'],
  ['K','Das Licht vergisst niemanden. Ich finde, was von ihr übrig ist.','The Light forgets no one. I will find what is left of her.',nmS],
  ['K','Ich weiß, wie es ist, wenn man Gesichter nicht sieht. Ich suche danach.','I know what it is not to see faces. I’ll look for it.',nmO]],
nmBildWo:[['Isaura','Ihr Grab liegt unten im Tal, links vom Schloss, bei den weißen Blumen. Ich gehe nicht hin. Und sie ist dort aufgewachsen, wo du aufgewachsen bist. In der Sonnenburg gibt es ein Haus mit einem alten Türpfosten.','Her grave is down in the valley, left of the castle, by the white flowers. I don’t go there. And she grew up where you grew up. There’s a house at Sunhold Castle with an old doorpost.']],
nmGrab0:[['','Ein kleiner heller Stein zwischen weißen Blumen. „Linnea.“ Kein Datum. Die Blumen sind frisch, aber niemand will es gewesen sein.','A small pale stone among white flowers. “Linnea.” No date. The flowers are fresh, though nobody will admit to it.']],
nmGrab1:[['','Hinter dem Grabstein steckt etwas in der Erde. Eine kleine Spieluhr, in Wachstuch gewickelt.','Something is stuck in the earth behind the gravestone. A little music box, wrapped in oilcloth.'],
  ['','Sie spielt noch. Elf Töne. Der zwölfte fehlt, da ist ein Zahn abgebrochen. An der Stelle hat jemand mit einem Nagel „hier selber singen“ eingeritzt.','It still plays. Eleven notes. The twelfth is missing where a tooth has broken off. Next to it, someone has scratched with a nail: “sing this one yourself.”'],
  ['','Im Deckel klebt ein winziger Schlüssel.','A tiny key is stuck inside the lid.'],
  ['K','Ein Schlüssel für einen Bilderrahmen?','A key for a picture frame?']],
nmKerben:[['','Ein alter Türpfosten, älter als das Haus drumherum. Kerben im Holz, eine über der anderen. Daneben, fast abgewetzt: „Linnea, 5 Sommer. 6 Sommer. 7 Sommer.“','An old doorpost, older than the house around it. Notches in the wood, one above the other. Next to them, almost worn away: “Linnea, 5 summers. 6 summers. 7 summers.”'],
  ['','Darüber kommt lange nichts. Dann eine zweite Reihe, jünger. „Kael, 5. Kael, 6.“','Above that, nothing for a long way. Then a second row, more recent. “Kael, 5. Kael, 6.”'],
  ['K','Ich habe hier gestanden. Jemand hat mir die Hand flach auf den Kopf gelegt. Wer war das?','I stood here. Someone laid a hand flat on top of my head. Who was that?',nmS],
  ['','Das Siegel wird warm, und der Gedanke geht aus wie eine Kerze.','The seal grows warm, and the thought goes out like a candle.',nmS],
  ['K','Mit sieben war ich genauso groß wie sie. Bis auf einen Finger.','At seven I was exactly as tall as she was. Give or take a finger.',nmO],
  ['','Kael fährt die Kerben noch einmal mit dem Daumen nach und merkt sich die Höhe.','Kael runs a thumb over the notches once more and remembers the height.']],
nmSkizze0:[['','Unten am Rahmen ist ein winziges Schlüsselloch. Der Schlüssel fehlt.','There is a tiny keyhole at the bottom of the frame. The key is missing.']],
nmSkizze:[['','Der kleine Schlüssel passt. Der Rahmen klappt auf wie ein Schrank. Dahinter liegt ein Blatt, mit Kohle gezeichnet.','The little key fits. The frame swings open like a cupboard. Behind it lies a sheet of paper, a drawing in charcoal.'],
  ['','Ein Mädchen von sieben Jahren. Eine Zahnlücke, die Nase voller Sommersprossen. Sie lacht so, dass die Zeichnung an einer Stelle verwackelt ist.','A girl of seven. A gap in her teeth, a nose full of freckles. She is laughing so hard that the drawing is smudged in one place.'],
  ['','Darunter steht: „Halt still, du Floh.“ Es ist Isauras Handschrift.','Beneath it are the words: “Hold still, you little flea.” It is Isaura’s handwriting.'],
  ['Lyra','Sie hat es selbst gezeichnet. Und selbst versteckt. Vor sich.','She drew it herself. And hid it herself. From herself.',rjHat('lyra')],
  ['Brann','Wenn sie das sieht, kommt alles zurück. Nicht nur das Lachen. Überleg dir gut, was du tust.','If she sees this, all of it comes back. Not just the laugh. Think hard about what you do.',rjHat('brann')]],
nmBildF:[['Isaura','Du gehst anders als beim letzten Mal. Du hast etwas gefunden.','You’re walking differently from last time. You have found something.'],
  ['K','Eine Spieluhr. Kerben an einem Türpfosten. Sie war genau so groß.','A music box. Notches on a doorpost. She was exactly this tall.'],
  ['','Kael zeigt die Höhe mit der flachen Hand. Isaura legt ihre Hand daneben in die Luft und lässt sie dort.','Kael shows the height with a flat hand. Isaura puts her own hand beside it in the air, and leaves it there.'],
  ['Isaura','Und das Gesicht?','And the face?']],
nmZeigen:[['','Kael gibt ihr das Blatt.','Kael hands her the sheet of paper.'],
  ['','Lange geschieht nichts. Dann macht Isaura ein Geräusch, das in dreihundert Jahren niemand in diesem Saal gehört hat.','For a long time, nothing happens. Then Isaura makes a sound that no one has heard in this hall in three hundred years.'],
  ['Isaura','Der Zahn. Sie hat ihn verschluckt und gedacht, jetzt wächst ihr im Bauch ein zweites Kind.','The tooth. She swallowed it, and thought a second child would grow in her tummy.'],
  ['Isaura','Es war Fieber. Es waren vier Tage. Ich war nebenan und habe Listen geschrieben. Andere Tote. Ich dachte, sie schläft.','It was a fever. It took four days. I was in the next room writing lists. Other people’s dead. I thought she was asleep.'],
  ['','Sie weint, ohne sich das Gesicht zu wischen. Egmont stellt sich vor die Tür und lässt niemanden herein.','She weeps without wiping her face. Egmont plants himself in front of the door and lets no one in.'],
  ['K','Es tut mir leid. Ich hätte es Euch nicht geben sollen.','I’m sorry. I should not have given it to you.'],
  ['Isaura','Doch. Untersteh dich, das zurückzunehmen. Es tut so weh, Kael. Es tut endlich weh.','Yes, you should. Don’t you dare take it back. It hurts so much, Kael. At last, it hurts.'],
  ['K','So viel Schmerz. Das Licht hätte ihr das erspart.','So much pain. The Light would have spared her that.',nmS],
  ['Isaura','Nimm die Spieluhr. Der zwölfte Ton fehlt ihr. Ich weiß jetzt wieder, wie er geht.','Take the music box. It’s missing the twelfth note. I remember now how it goes.']],
nmSchweigen:[['K','Nein. Ein Gesicht habe ich nicht gefunden.','No. I didn’t find a face.'],
  ['','Isaura sieht Kael lange an. Dann auf Kaels Tasche. Dann wieder in Kaels Gesicht.','Isaura looks at Kael for a long while. Then at Kael’s pocket. Then back at Kael’s face.'],
  ['Isaura','Danke, dass du gesucht hast.','Thank you for looking.'],
  ['Isaura','Du lügst sehr freundlich. Das hat schon einmal jemand mit mir gemacht. Ich glaube, ich war es selbst.','You lie very kindly. Someone did that to me once before. I believe it was me.'],
  ['K','Manche Dinge muss man tragen, damit andere es nicht müssen.','Some things must be carried so that others don’t have to.'],
  ['Isaura','Nimm die Spieluhr mit. Hier würde ich nur hören, dass ein Ton fehlt.','Take the music box with you. Here I would only hear that a note is missing.']],
nmNachher3:[['Isaura','Ich habe sie heute Morgen am Fußende gesehen. Sie wartet wieder, dass ich aufstehe. Also bin ich aufgestanden.','I saw her at the foot of the bed this morning. She’s waiting for me to get up again. So I got up.']],
nmNachher4:[['Isaura','Der zwölfte Maler kommt im Herbst. Vielleicht frage ich ihn, ob er das Mädchen von hinten malen kann.','The twelfth painter is coming in the autumn. Perhaps I’ll ask whether he can paint the girl from behind.']],

/* ---------- Die Wahrheit über das Umdrehen ---------- */
nmWahrS:[['K','Warum habt Ihr mich eingeladen? Es gibt andere Ritter.','Why did you invite me? There are other knights.'],
  ['Isaura','Vor vierzig Jahren stand ein junger Priester vor meinem Tor. Durchnässt, höflich, kalte Hände. Er hatte drei Steine in der Tasche, die ihm nicht gehörten.','Forty years ago, a young priest stood at my gate. Soaked through, polite, cold hands. He had three stones in his pocket that weren’t his.'],
  ['Isaura','Er sagte, er sieht zu viele Gesichter. Er fragte, ob das je aufhört. Und ich habe ihm gezeigt, wie man es macht. Es hat keine Stunde gedauert.','He said he saw too many faces. He asked if it ever stops. And I showed him how it’s done. It took less than an hour.'],
  ['Isaura','Ich dachte, ich tröste einen traurigen Jungen. Ich habe nicht gefragt, für wen die anderen beiden Steine sind.','I thought I was comforting a sad boy. I never asked who the other two stones were for.',nmBildGezeigt],
  ['Isaura','Ich fand das damals freundlich von mir. Ich finde es immer noch weder gut noch schlecht. Das ist ja das Schlimme.','I thought it was kind of me at the time. I still don’t find it good or bad. That’s the dreadful part.',()=>!nmBildGezeigt()],
  ['K','Ein Dieb und Lügner also. Der Orden hat ihn sicher gerichtet.','A thief and a liar, then. No doubt the Order brought him to justice.'],
  ['','Isaura sieht auf das Siegel an Kaels Brust. Sie streckt die Hand danach aus und zieht sie wieder zurück.','Isaura looks at the seal on Kael’s chest. She reaches out for it, and draws her hand back.'],
  ['Isaura','Es sitzt verkehrt herum, weißt du. Ich erkenne meine eigene Arbeit.','It’s in the wrong way round, you know. I recognize my own work.'],
  ['K','Ein Siegel hat nur eine Seite. Das weiß jeder Novize.','A seal has only one side. Every novice knows that.'],
  ['Isaura','Ja. Das hat er dann wohl auch gelehrt. Komm wieder, wenn du etwas siehst, das dir nicht gefällt.','Yes. I suppose that’s what he went on to teach. Come back when you see something you don’t like.']],
nmWahrO:[['K','Der junge Priester mit den drei Steinen. Das war Aurelian.','The young priest with the three stones. That was Aurelian.',()=>nmF().nmWahr===1],
  ['K','Jemand muss Aurelian gezeigt haben, wie man ein Siegel umdreht.','Somebody must have shown Aurelian how to turn a seal around.',()=>nmF().nmWahr!==1],
  ['Isaura','Vor vierzig Jahren. Er stand im Regen vor meinem Tor. Er sagte, er sieht zu viele Gesichter. Ich habe es ihm gezeigt. Es hat keine Stunde gedauert.','Forty years ago. He was standing at my gate in the rain. He said he saw too many faces. I showed him how. It took less than an hour.'],
  ['K','Kessel. Weidenau. Zweihundertzwölf Namen, und das war nur das erste Dorf.','Kessel. Weidenau. Two hundred and twelve names, and that was only the first village.'],
  ['Isaura','Ja.','Yes.'],
  ['Isaura','Ich habe jeden davon aufgeschrieben, sobald ich ihn erfahren habe. Ich bin gut mit Listen. Seit ich wieder weinen kann, lese ich sie auch.','I wrote down every one of them as I learned it. I’m good with lists. Now that I can weep again, I read them, too.',nmBildGezeigt],
  ['Isaura','Ich habe sie alle aufgeschrieben. Ich lese die Liste und warte, dass etwas geschieht. In mir, meine ich. Es geschieht nichts.','I’ve written them all down. I read the list and wait for something to happen. In me, I mean. Nothing happens.',()=>!nmBildGezeigt()],
  ['Isaura','Darum habe ich dich gesucht. Nicht deinen Mut, nicht dein Blut. Das Siegel an deinem Hals hat angefangen, weil ich einem Jungen nicht richtig zugehört habe.','That’s why I sought you out. Not for your courage, and not for your blood. The seal around your neck began because I didn’t really listen to a boy.'],
  ['K','Ich habe es getragen. Ich habe zugeschlagen. Das nehmt Ihr mir nicht ab.','I wore it. I struck the blows. You don’t get to take that from me.'],
  ['Isaura','Nein. Aber wir können uns die Liste teilen. Ich lese vor, du hörst zu. Oder umgekehrt.','No. But we can share the list. I’ll read, you listen. Or the other way around.']],
nmWahrN:[['Isaura','Wenn du ihm je gegenüberstehst, sag ihm nicht, dass ich ihn grüße. Das mache ich selbst.','If you ever stand before him, don’t give him my regards. I’ll do that myself.']],

/* ---------- Der Blutzoll ---------- */
nmZoll1:[['Alte Friede','Entschuldigung, dass ich Euch anspreche. Quirin ist weg. Der Bäcker. Und Kunhild, die näht. Seit drei Nächten.','Forgive me for speaking to you. Quirin is gone. The baker. And Kunhild, who sews. Three nights now.'],
  ['K','Dann sind sie abgereist. Die Kutsche fährt doch jeden.','Then they’ve left. The coach takes anyone, doesn’t it?'],
  ['Alte Friede','Ein Bäcker lässt keinen Teig stehen. Es stand Teig da, Kind. Der ist über den Tisch gelaufen.','A baker doesn’t leave his dough to stand. There was dough, child. It had run right across the table.'],
  ['Alte Friede','Die Fürstin merkt so etwas nicht mehr. Sie ist nicht böse. Bei ihr ist nur alles sehr weit weg. Fragt Vinzenz und Balthas. Die sind nachts wach. Na ja. Alle sind hier nachts wach.','The Queen doesn’t notice such things anymore. She isn’t wicked. It’s just that everything is very far away for her. Ask Vinzenz and Balthas. They’re up at night. Well. Everyone’s up at night here.'],
  ['K','Verschwundene Dörfler. Das ist eine Sache für einen {Ritter|echten Ritter} des Lichts.','Missing villagers. This is a matter for a knight of the Light.',nmS]],
nmZoll1b:[['Alte Friede','Fragt Vinzenz vor dem Wirtshaus und Balthas, den Nachtwächter. Einer von beiden hat etwas gesehen.','Ask Vinzenz outside the inn, and Balthas, the night watchman. One of them must have seen something.']],
nmZollV:[['K','Quirin und Kunhild. Was wisst Ihr?','Quirin and Kunhild. What do you know?'],
  ['Vinzenz','Nichts! Das heißt... es kommen Fässer. Ins Schloss, durch die Hintertür. Mehr Fässer, als drei Tropfen im Monat voll machen.','Nothing! That is... barrels have been coming. To the castle, by the back door. More barrels than three drops a month could ever fill.'],
  ['Vinzenz','Ich habe eins getragen. Es war noch warm. Dann habe ich mich hingelegt. Auf den Boden. Ohne es vorher zu planen.','I carried one of them. It was still warm. Then I lay down. On the floor. Without having planned to.']],
nmZollB:[['Nachtwächter Balthas','Mitternacht, und alles ist... nein. Nicht alles ist gut. Im alten Keller unter dem Schloss brennt Licht.','Midnight, and all is... no. Not all is well. There’s a light burning in the old cellar beneath the castle.'],
  ['K','Und?','And?'],
  ['Nachtwächter Balthas','Da ist niemand. Seit zweihundert Jahren. Da steht nur Adalberts Sarg. Er schläft gern lang. Ich habe geklopft. Jemand hat „Morgen“ gesagt. Hier sagt keiner „Morgen“.','There’s no one down there. Not for two hundred years. Only Adalbert’s coffin. He likes a long sleep. I knocked. Somebody said “Morning.” Nobody says “morning” here.']],
nmZollI:[['K','Unter Eurem Schloss verschwinden Menschen. Fässer, Licht im Keller. Adalbert.','People are disappearing beneath your castle. Barrels, a light in the cellar. Adalbert.'],
  ['Isaura','Adalbert schläft.','Adalbert is asleep.'],
  ['','Sie sagt es ganz ruhig. Dann steht sie auf, zum ersten Mal, seit Kael hier ist.','She says it quite calmly. Then she stands up, for the first time since Kael arrived.'],
  ['Isaura','Ich habe diesen Leuten mein Wort gegeben. Ich weiß nicht mehr, wie es sich anfühlt, wenn man es bricht. Aber ich weiß noch, dass man es nicht tut.','I gave these people my word. I no longer know what it feels like to break it. But I still know that one doesn’t.'],
  ['Isaura','Er ist einer von uns zwölf. Gegen mich hebt er die Hand nicht, er wartet, bis ich mich langweile. Bei dir wird er nicht warten. Der Keller ist offen. Rechts, die Treppe.','He is one of the twelve. He won’t raise a hand against me. He’ll wait until I get bored. He won’t wait with you. The cellar is open. The stairs, on the right.']],
nmZu:[['','Eine Treppe nach unten, davor ein Gitter. Es ist alt. Das Schloss daran ist neu.','A staircase leading down behind an iron gate. The gate is old. The lock on it is new.']],
nmAdal1:[['','Zwischen den Fässern steht ein Mann in einer Rüstung, die dreihundert Jahre alt ist und glänzt wie am ersten Tag. Er deckt gerade einen Tisch.','Among the barrels stands a man in armor that is three hundred years old and gleams like new. He is setting a table.'],
  ['Adalbert','Das Sonnensiegel. In meinem Haus. Endlich jemand mit Haltung.','The Sunseal. In my house. At last, someone with good posture.',nmS],
  ['Adalbert','Ein {Ritter|Ritterfräulein} ohne Siegel. Man lässt heute wirklich jeden herein.','A knight without a seal. They really do let anyone in these days.',nmO],
  ['Bäcker Quirin','Hier! Im Käfig! Bitte!','Over here! In the cage! Please!'],
  ['K','Ihr seid Adalbert der Standhafte. Wir haben als Novizen Eure Predigten gelernt.','You are Adalbert the Steadfast. We learned your sermons by heart as novices.'],
  ['Adalbert','„Wer schützt, darf nehmen.“ Das war meine beste.','“He who protects may take.” That was my finest.'],
  ['K','„Und wer nimmt, soll nicht klagen hören.“ ...Das habe ich hundertmal gesagt.','“And he who takes need not hear the weeping.” ...I’ve said that a hundred times.'],
  ['Adalbert','Dann verstehen wir uns. Isaura spielt Dorf. Ich will den Orden zurück. Zwölf Stühle, und auf jedem jemand, der nie stirbt. Dafür braucht man Kraft, und die kommt nun einmal aus Fässern.','Then we understand each other. Isaura is playing at villages. I want the Order back. Twelve chairs, and on each of them someone who never dies. That takes strength, and strength, I’m afraid, comes in barrels.'],
  ['Adalbert','Es sind Bauern, Kael. Sie wachsen nach. Hast du dich je nach ihren Namen erkundigt?','They’re peasants, Kael. They grow back. Did you ever ask for their names?'],
  ['K','Quirin. Der Bäcker. Und Kunhild, die näht.','Quirin. The baker. And Kunhild, who sews.'],
  ['K','Das Licht schützt die Schwachen. Es macht sie nicht zu Vorrat!','The Light protects the weak. It doesn’t make provisions of them!',nmS],
  ['K','Nicht oft genug. Darum frage ich jetzt.','Not often enough. That’s why I’m asking now.',nmO],
  ['Adalbert','Wie schade. Du klangst schon wie einer von uns.','What a pity. You were beginning to sound like one of us.']],
nmAdalAus:[['','Kael liegt vor dem Kellergitter, sauber an die Wand gelehnt. Jemand hat {ihm|ihr} die Hände gefaltet.','Kael is lying outside the cellar gate, propped tidily against the wall. Somebody has folded Kael’s hands.'],['Adalbert','Übe das noch einmal. Ich habe Zeit.','Do practice that again. I have time.']],
nmAdal2:[['Adalbert','Noch einmal? Dein Eifer ist sehr ordentlich.','Again? Your zeal is most commendable.']],
nmAdalWin:[['','Adalbert kniet zwischen Fässern und Scherben. Er versucht als Erstes, seinen Kragen zu richten.','Adalbert is on his knees among barrels and broken glass. The first thing he does is try to straighten his collar.'],
  ['Adalbert','Du kannst mich nicht töten. Das Licht nimmt mich nicht. Niemand nimmt mich.','You can’t kill me. The Light won’t have me. No one will have me.'],
  ['Isaura','Nein. Aber du darfst schlafen, Adalbert.','No. But you may sleep, Adalbert.'],
  ['','Sie steht auf der Treppe. Hinter ihr schiebt Egmont einen Sarg. Er ist mit Eisen beschlagen, und jemand hat ein Kissen hineingelegt.','She is standing on the stairs. Behind her, Egmont is pushing a coffin. It is bound with iron, and somebody has put a pillow in it.'],
  ['Adalbert','Isaura. Wir waren Heilige.','Isaura. We were saints.'],
  ['Isaura','Wir waren müde. Das ist nicht dasselbe.','We were tired. It isn’t the same thing.'],
  ['','Der Deckel fällt zu. Drei Riegel, dann Stille. Egmont wischt mit dem Ärmel über das Namensschild.','The lid comes down. Three bolts, then silence. Egmont wipes the nameplate with his sleeve.'],
  ['Näherin Kunhild','Ihr habt meinen Namen gesagt. Da drinnen. Zu ihm. Er hat uns immer nur gezählt.','You said my name. In there. To him. He only ever counted us.'],
  ['Bäcker Quirin','Mein Teig! Drei Nächte! Ach, was rede ich. Danke. Danke! ...Aber der Teig.','My dough! Three nights! Oh, listen to me. Thank you. Thank you! ...But the dough.'],
  ['','Einer der Stifter war ein Verräter. Einer von zwölf. Das Siegel wird warm und findet das beruhigend.','One of the founders was a traitor. One in twelve. The seal grows warm, and finds that reassuring.',nmS]],
nmZollEnd:[['Isaura','Zweihundert Jahre lag das unter meinen Füßen, und ich habe gelesen. Danke.','It lay beneath my feet for two hundred years, and I was reading. Thank you.'],
  ['Isaura','Egmont, du gehst nicht mehr hinter unserem Gast her.','Egmont, you will no longer walk behind our guest.',nmG],
  ['Egmont','Sehr wohl. Ich gehe ab jetzt voraus. Falls Türen zu öffnen sind.','Very good. I shall walk ahead from now on. In case there are doors to be opened.',nmG],
  ['Isaura','Das hier gehörte ihm. Es ist aus der Zeit, als wir noch etwas damit beschützt haben.','This was his. It dates from the days when we still used it to protect something.']],

/* ---------- Die erste Jagd (nur Vampire) ---------- */
nmJagd1:[['Nachtwächter Balthas','Mitternacht, und alles ist gut! ...Ihr seid also {der Neue|die Neue}. Wann habt Ihr zuletzt getrunken?','Midnight, and all’s well! ...So you’re the new one. When did you last drink?'],
  ['K','Ich trinke nicht. Das Licht nährt mich.','I don’t drink. The Light sustains me.',nmS],
  ['K','Ich trinke nicht von Menschen.','I don’t drink from people.',nmO],
  ['Nachtwächter Balthas','Ja, ja. Das habe ich auch gesagt. Neun Tage lang. Am zehnten stand ich in einem Hühnerstall und konnte mich an nichts erinnern.','Yes, yes. I said that too. For nine days. On the tenth I was standing in a henhouse and couldn’t remember a thing.'],
  ['Nachtwächter Balthas','Hunger, den man nicht kennt, sucht sich selbst jemanden aus. Darum lernt man es. Mit einem, der Ja gesagt hat. Ewald meldet sich immer freiwillig. Er sagt, dann muss er kein Holz hacken.','A hunger you don’t know will pick someone for itself. That’s why you learn it. With someone who has said yes. Ewald always volunteers. He says it gets him out of chopping wood.']],
nmJagdNein:[['Nachtwächter Balthas','Wie Ihr meint. Ich bin hier. Seit hundertsechzig Jahren, immer um Mitternacht.','As you wish. I’ll be here. A hundred and sixty years now, always at midnight.']],
nmJagd2:[['','Ewald sitzt auf einem Holzklotz, krempelt den Ärmel hoch und isst dabei einen Apfel.','Ewald is sitting on a chopping block, rolling up his sleeve and eating an apple at the same time.'],
  ['Ewald','Links, bitte. Mit rechts muss ich morgen die Axt halten. Und Ihr müsst nicht so gucken. Es zwickt, dann ist es vorbei.','The left one, please. I need the right for my axe tomorrow. And don’t look like that. It pinches, and then it’s over.'],
  ['Nachtwächter Balthas','Hört auf sein Herz. Es erzählt Euch, wann Schluss ist. Aber es ruft nicht. Man muss zuhören.','Listen to his heart. It’ll tell you when to stop. But it won’t shout. You have to listen.'],
  ['','Der erste Schluck schmeckt nach Äpfeln, nach Sägemehl, nach einem Morgen im Heu. Ewalds Herz geht ruhig: bumm. Bumm. Bumm.','The first swallow tastes of apples, of sawdust, of a morning in the hay. Ewald’s heart beats steadily: thump. Thump. Thump.']],
nmJagdS2:[['','Es wird wärmer. Kael hat nicht gewusst, wie kalt es die ganze Zeit war. Bumm... Bumm...','It grows warmer. Kael hadn’t known how cold it had been all this time. Thump... Thump...'],['Ewald','Ich seh so Punkte. Sind das Sterne? Hübsch.','I’m seeing little dots. Are those stars? Pretty.']],
nmJagdS3:[['','Ewalds Apfel rollt über den Boden. Bumm............ bumm.','Ewald’s apple rolls across the ground. Thump............ thump.'],['Nachtwächter Balthas','Das reicht. {Herr|Herrin}, das reicht!','That’s enough. That’s enough, I tell you!']],
nmJagdGut:[['','Kael lässt los. Es ist schwerer als jeder Kampf bisher, und niemand klatscht.','Kael lets go. It is harder than any battle so far, and nobody applauds.'],
  ['Ewald','Schon fertig? Ich hatte mich gerade gemütlich hingesetzt.','Done already? I’d only just got comfortable.'],
  ['Nachtwächter Balthas','Gut. Das war die ganze Kunst. Nicht das Trinken. Das Aufhören.','Good. That’s all there is to it. Not the drinking. The stopping.'],
  ['Nachtwächter Balthas','Nehmt meine Phiole. Falls einmal keiner in der Nähe ist, der Ja sagt.','Take my vial. In case there’s ever no one around to say yes.'],
  ['K','Das Licht hat mir Maß gegeben.','The Light has granted me restraint.',nmS],['Nachtwächter Balthas','Das wart Ihr. Aber bitte.','That was you. But as you like.',nmS]],
nmJagdTot:[['','Dann ist es still. Es ist eine sehr satte, warme, zufriedene Stille.','Then it is quiet. It is a very full, warm, contented quiet.'],
  ['','Ewald sitzt noch auf dem Klotz. Er sieht aus, als wollte er gleich etwas sagen.','Ewald is still sitting on the block. He looks as if he were about to say something.'],
  ['K','Er... Er hat Ja gesagt.','He... He said yes.'],
  ['Nachtwächter Balthas','Zu drei Schlucken.','To three swallows.'],
  ['','Balthas nimmt den Hut ab. Zum ersten Mal seit hundertsechzig Jahren ruft er die Mitternacht nicht aus.','Balthas takes off his hat. For the first time in a hundred and sixty years, he does not call the midnight hour.'],
  ['K','Er ist jetzt im Licht. Es war ein Opfer für eine gute Sache.','He is in the Light now. It was a sacrifice for a good cause.',nmS],
  ['K','Ich habe es gehört. Sein Herz. Ich habe es die ganze Zeit gehört.','I heard it. His heart. I heard it the whole time.',nmO],
  ['','Ewalds Halstuch liegt auf dem Boden. Kael hebt es auf. Es ist noch warm.','Ewald’s neckerchief is lying on the ground. Kael picks it up. It is still warm.']],
nmJagdOhne:[['K','Nein. Ich tue das nicht. Nicht einmal, wenn er Ja sagt.','No. I won’t do it. Not even if he says yes.'],
  ['Ewald','Muss ich dann doch Holz hacken?','Does that mean I have to chop wood after all?'],
  ['Nachtwächter Balthas','Dann geht es auch so: Rote Bete, Eisenspäne, ein Löffel Honig. Vinzenz trinkt seit achtzig Jahren nichts anderes. Es schmeckt, als hätte man eine Schaufel geleckt.','Then there’s another way: beetroot, iron filings, a spoonful of honey. Vinzenz hasn’t had anything else for eighty years. It tastes as if you’d licked a shovel.'],
  ['','Kael trinkt. Es schmeckt, als hätte man eine Schaufel geleckt. Der Hunger wird leiser, und Ewald isst seinen Apfel auf.','Kael drinks. It tastes as if you’d licked a shovel. The hunger grows quieter, and Ewald finishes his apple.']],
nmBalGut:[['Nachtwächter Balthas','Mitternacht, und alles ist gut! ...Es ist hier immer Mitternacht. Aber das andere muss man jedes Mal neu nachsehen.','Midnight, and all’s well! ...It’s always midnight here. But you have to check the other part every time.']],
nmBalG:[['Nachtwächter Balthas','Mitternacht, und alles ist gut! ...Oh. Ein Atmender. Ihr macht so ein Geräusch dabei, wusstet Ihr das?','Midnight, and all’s well! ...Oh. A breather. You make a little noise when you do that, did you know?']],
nmBalK:[['Nachtwächter Balthas','Mitternacht.','Midnight.']],
nmEwald:[['Ewald','Ich bin Freiwilliger. Man kriegt danach ein Stück Kuchen. Bei drei Tropfen im Monat bin ich praktisch Bäcker Quirins bester Kunde.','I’m a volunteer. You get a slice of cake afterward. At three drops a month, I’m practically Baker Quirin’s best customer.']],
nmEwaldG:[['Ewald','Guckt nicht auf meinen Hals, guckt nicht auf meinen Hals... Ach so, Ihr seid ja gar keiner. Guten Abend!','Don’t look at my neck, don’t look at my neck... Oh, you’re not even one of them. Good evening!']],
nmEwaldGrab:[['','Ein frisches Grab. „Ewald. Er hat Ja gesagt.“ Jemand hat einen angebissenen Apfel danebengelegt.','A fresh grave. “Ewald. He said yes.” Somebody has left a half-eaten apple beside it.'],['K','Es war ein Unglück.','It was an accident.',nmS],['K','Zu drei Schlucken. Er hat Ja zu drei Schlucken gesagt.','To three swallows. He said yes to three swallows.',nmO]],
nmIsaKalt:[['Isaura','Balthas hat mir von Ewald erzählt. Ich habe meinen Leuten versprochen, dass das hier nie geschieht. Du hast aus mir eine Lügnerin gemacht.','Balthas told me about Ewald. I promised my people that this would never happen here. You have made a liar of me.'],
  ['Isaura','Du darfst weiter kommen. Das habe ich auch versprochen, und eines will ich noch halten.','You may still come here. I promised that as well, and I intend to keep at least one of them.']],

/* ---------- Der Gast (nur Geduldete) ---------- */
nmGast1:[['','Eine Frau stellt sich so neben Kael, dass man von Weitem meint, sie würde die Laterne ansehen.','A woman steps up beside Kael in such a way that from afar she seems to be looking at the lantern.'],
  ['Jolanda','Nicht umdrehen. Ihr atmet. Ihr werft einen Schatten. Ihr seid nicht von hier.','Don’t turn around. You breathe. You cast a shadow. You’re not from here.'],
  ['Jolanda','Ich heiße Jolanda. Ich bin seit neun Jahren hier. Niemand tut mir etwas. Alle sind freundlich. Und ich weiß nicht mehr, welche Farbe der Himmel hat.','My name is Jolanda. I’ve been here nine years. Nobody hurts me. Everyone’s kind. And I can’t remember what color the sky is.'],
  ['Jolanda','Ich will fort. Ich traue mich nicht, es ihr zu sagen. Sie hat mich damals aufgenommen, als mich keiner wollte. Bringt Ihr mich hinaus?','I want to leave. I don’t dare tell her. She took me in when nobody else would have me. Will you get me out?']],
nmGastJa:[['K','Niemand soll ohne Sonne leben. Ich bringe Euch hinaus.','No one should live without the sun. I’ll get you out.'],['Jolanda','Danke. Entweder steige ich heimlich mit Euch in die Kutsche. Oder... Ihr fragt die Fürstin für mich. Mir ist beides gleich schrecklich.','Thank you. Either I climb into the coach with you in secret. Or... you ask the Queen for me. I find both equally terrifying.']],
nmGastNein:[['Jolanda','Schon gut. Ich habe neun Jahre gewartet. Ich stehe hier.','It’s all right. I’ve waited nine years. I’ll be standing here.']],
nmGastWart:[['Jolanda','Ich habe gepackt. Es ist nicht viel. Ein Kamm und ein Bild von einem Kirschbaum. Ich habe es nach dem Gedächtnis gemalt. Das Blau stimmt nicht.','I’ve packed. It isn’t much. A comb, and a picture of a cherry tree. I painted it from memory. The blue isn’t right.']],
nmGastV:[['Jolanda','Ihr riecht jetzt auch nach hier. Ich... habe nichts gesagt. Schöne Laterne, nicht wahr?','You smell of this place now, too. I... didn’t say anything. Lovely lantern, isn’t it?']],
nmFlucht:[['','Jolanda sitzt schon in der Kutsche, unter Kaels Umhang. Der Umhang zittert.','Jolanda is already sitting in the coach, under Kael’s cloak. The cloak is trembling.'],
  ['Egmont','Ein warmer Abend für zwei Umhänge.','A warm evening for two cloaks.']],
nmFluchtW:[['K','Darunter sitzt Jolanda. Sie will nach Hause, und sie hat Angst, es zu sagen.','Jolanda is under there. She wants to go home, and she’s afraid to say so.'],
  ['Egmont','Ich weiß. Seit sieben Jahren. Jeden Abend sieht sie die Kutsche an, und jeden Abend lasse ich die Tür offen stehen.','I know. I’ve known for seven years. Every evening she looks at the coach, and every evening I leave the door open.'],
  ['Egmont','Ich dachte, ein Diener sagt so etwas nicht. Gute Reise, Fräulein Jolanda. Es zieht am linken Fenster.','I thought it wasn’t a servant’s place to say so. Safe journey, Miss Jolanda. There’s a draft from the left window.']],
nmFluchtL:[['K','Das ist Gepäck.','That’s luggage.'],['Umhang','*niest*','*sneezes*'],
  ['Egmont','Selbstverständlich. Gesundheit, Gepäck.','Naturally. Bless you, luggage.'],
  ['','Er schließt die Tür von außen, ganz leise. Dann winkt er dem Kutscher. Als die Kutsche anfährt, winkt er noch einmal.','He closes the door from outside, very gently. Then he waves to the coachman. As the coach pulls away, he waves once more.']],
nmOffen:[['K','Eine Frau aus dem Dorf will fort. Jolanda. Sie traut sich nicht, es Euch zu sagen.','A woman from the village wants to leave. Jolanda. She doesn’t dare to tell you.'],
  ['Isaura','Jolanda. Kirschbaum, kaltes Wasser, singt beim Fegen. Sie hat Angst vor mir?','Jolanda. Cherry trees, cold water, sings when she sweeps. She’s afraid of me?'],
  ['K','Sie hat Angst, undankbar zu sein.','She’s afraid of being ungrateful.'],
  ['Isaura','Die Tür war nie abgeschlossen. Aber ich hätte ihr sagen sollen, dass sie offen ist. Das sind zwei verschiedene Dinge, nicht wahr?','The door was never locked. But I should have told her it was open. Those are two different things, aren’t they?'],
  ['','Isaura geht selbst hinunter ins Dorf. Sie bringt Jolanda zur Kutsche und steckt ihr einen Beutel zu. Fast alle winken.','Isaura walks down to the village herself. She takes Jolanda to the coach and slips her a purse. Nearly everybody waves.']],
nmVerrat:[['K','Diese Frau dort, Jolanda. Sie will heimlich fliehen. Ihr solltet das wissen.','That woman over there, Jolanda. She means to run away in secret. You should know.'],
  ['Egmont','Das weiß ich seit sieben Jahren. Sie darf jederzeit gehen. Es hätte nur einer mit ihr zur Kutsche laufen müssen.','I’ve known that for seven years. She’s free to go at any time. All it needed was for someone to walk to the coach with her.'],
  ['','Jolanda hat jedes Wort gehört. Sie wird rot, dann weiß. Dann nimmt sie den Besen und fegt einen Weg, der schon sauber ist.','Jolanda has heard every word. She turns red, and then white. Then she takes a broom and sweeps a path that is already clean.'],
  ['Egmont','Jetzt schämt sie sich. Jetzt bleibt sie. War es das, was Ihr wolltet?','Now she’s ashamed. Now she’ll stay. Was that what you wanted?'],
  ['K','Ich habe nur für Ordnung gesorgt.','I was only keeping order.',nmS],['K','Nein. Das wollte ich nicht.','No. That isn’t what I wanted.',nmO]],
nmGastStill:[['','Jolanda fegt. Sie singt nicht dabei.','Jolanda is sweeping. She isn’t singing.']],
nmMorgen:[['','Die Kutsche hält am Grenzweg. Es ist noch dunkel, aber im Osten liegt ein grauer Streifen.','The coach stops on the Border Road. It is still dark, but there is a gray streak in the east.'],
  ['Jolanda','Können wir hier sitzen bleiben? Nur bis es anfängt?','Can we stay sitting here? Just until it starts?'],
  ['','Sie sitzen auf dem Trittbrett. Niemand sagt etwas. Der Streifen wird erst rosa, dann golden. Ein Vogel probiert einen Ton und verwirft ihn wieder.','They sit on the running board. No one speaks. The streak turns pink, and then gold. A bird tries out a note and thinks better of it.'],
  ['','Dann geht über den Feldern die Sonne auf, wie jeden Tag, für alle umsonst.','Then the sun comes up over the fields, as it does every day, free of charge.'],
  ['Jolanda','Blau. Natürlich. Es war dieses Blau.','Blue. Of course. It was that blue.'],
  ['K','Das Licht hat Euch heimgeholt.','The Light has brought you home.',nmS],
  ['Jolanda','Nein. Ihr wart das. Aber es ist auch schön.','No. That was you. But it’s lovely, too.',nmS],
  ['K','Ich habe lange nicht mehr einfach nur hingesehen.','I haven’t just looked at it in a very long time.',nmO],
  ['Jolanda','Nehmt die Laterne. Ich brauche sie jetzt erst einmal nicht.','Take the lantern. I won’t be needing it for a while.']],

/* ---------- Vinzenz ---------- */
nmVin1:[['Vinzenz','Willkommen im „Letzten Schluck“! Sagt nichts, ich weiß, der Name. Der stammt vom Vorbesitzer. Den Vorbesitzer... hat auch keiner mehr gesehen.','Welcome to the Last Sip! Don’t say it, I know, the name. It was the previous owner’s. The previous owner... hasn’t been seen since, either.'],
  ['Vinzenz','Ihr habt da einen Kratzer am Arm. Könntet Ihr... Ärmel... ich muss mich kurz setzen.','You’ve got a scratch on your arm there. Could you... sleeve... I just need to sit down.'],
  ['K','Ihr seid ein Vampir und könnt kein Blut sehen?','You’re a vampire, and you can’t stand the sight of blood?'],
  ['Vinzenz','Was glaubt Ihr, warum ich Rote Bete anbaue? Bitte sagt das Wort nicht noch einmal.','Why do you think I grow beetroot? Please don’t say that word again.']],
nmVin2:[['Vinzenz','Ich habe das Bett frisch bezogen. Und das Fenster zugenagelt. Nicht wegen Euch. Wegen Mücken. Die sind so... blutrünstig.','I’ve put fresh sheets on the bed. And nailed the window shut. Not because of you. Because of the mosquitoes. They’re so... bloodthirsty.']],

/* ---------- Finale: Isaura spricht mit Aurelian ---------- */
nmFinale:[['','Die Kerzen brennen auf einmal rot. In der Tür steht eine Frau mit einer goldenen Krone, genau unter dem Fenster, in dem sie gemalt ist.','All at once the candles burn red. In the doorway stands a woman with a golden crown, right beneath the window she is painted in.'],
  ['Isaura','Guten Abend, Aurelian. Du bist alt geworden. Das ist kein Vorwurf. Ich beneide dich.','Good evening, Aurelian. You’ve grown old. That’s not a reproach. I envy you.'],
  ['Aurelian','Ihr. Ihr habt mir das Schönste geschenkt, was ich je bekommen habe. Stille.','You. You gave me the finest gift I ever had. Silence.'],
  ['Isaura','Du hast gesagt, du siehst zu viele Gesichter. Ich hätte fragen sollen, wessen. Ich hätte mich neben dich setzen sollen, statt dir ein Werkzeug zu geben.','You told me you saw too many faces. I should have asked whose. I should have sat down beside you instead of handing you a tool.'],
  ['Isaura','Ich habe das Gesicht meiner Tochter wieder. Es tut jeden Morgen weh. Ich würde es gegen deine Stille nicht mehr tauschen.','I have my daughter’s face back. It hurts every single morning. I wouldn’t trade it for your silence again.',nmBildGezeigt],
  ['Isaura','Ich habe dreihundert Jahre Stille, Aurelian. Es ist nichts darin. Ich habe nachgesehen.','I’ve had three hundred years of silence, Aurelian. There’s nothing in it. I’ve looked.',()=>!nmBildGezeigt()],
  ['Aurelian','Es ist zu spät für mich, Isaura.','It’s too late for me, Isaura.'],
  ['Isaura','Ja. Das habe ich dir auch beigebracht. Es stimmt nicht.','Yes. I taught you that as well. It isn’t true.'],
  ['','Sie sieht Kael an und tritt zur Seite. Dieser Kampf gehört nicht ihr.','She looks at Kael and steps aside. This fight is not hers.']]
});
function nmBildGezeigt(){return S.flags.nmB===3}

/* ---------- Kutsche ---------- */
async function nmFahrt(hin){sfx('door');await fadeTo(1,500);await sleep(300);if(hin)await go('nimmertag',NM_AN[0],NM_AN[1]);else await go('feld',NM_KUTSCHE[0],NM_KUTSCHE[1]+1)}
async function nmKutsche(){
  const f=nmF();
  if(!f.nmK){await sz('nmKutsche');f.nmK=1}
  if(await ask('Die schwarze Kutsche wartet.',['Nach Nimmertag fahren','Hierbleiben'])!==0)return;
  await nmFahrt(1);
}
async function nmAnkunft(){const f=nmF();if(f.nm)return;f.nm=1;await sz('nmAnkunft');await sz(nmV()?'nmWillkommen':'nmGeduldet');save()}
async function nmHeim(){
  const f=nmF(),o=['Zum Grenzweg fahren'];if(f.nmG===1&&nmG())o.push('Mit Jolanda fahren');o.push('Bleiben');
  const r=await ask('Der Kutscher hält die Tür auf.',o);if(o[r]==='Zum Grenzweg fahren')return nmFahrt(0);if(o[r]!=='Mit Jolanda fahren')return;
  await sz('nmFlucht');await sz(await waFrage('Die Wahrheit sagen','„Das ist Gepäck.“')===0?'nmFluchtW':'nmFluchtL');await nmGastFrei();
}
async function nmGastFrei(){
  const f=nmF();f.nmG=2;await fadeTo(1,600);await go('feld',NM_KUTSCHE[0],NM_KUTSCHE[1]+1);
  await fadeTo(1,300);const c=(S.clk||0)%DAYN;S.clk=(S.clk||0)-c+DAYN+4;await fadeTo(0,1200);await sz('nmMorgen');await gainGear('nmlaterne','Erhalten');save()}

/* ---------- Gespräche ---------- */
async function nmIsaura(){
  const f=nmF();
  if(!f.nmI){await sz('nmIsa1');f.nmI=1;return save()}
  if(f.nmJ===3&&!f.nmKalt){f.nmKalt=1;await sz('nmIsaKalt');return save()}
  if(f.nmZ===4&&!f.nmZe){f.nmZe=1;await sz('nmZollEnd');await gainGear('nmstifterring','Erhalten');return save()}
  if(f.nmZ===2){await sz('nmZollI');f.nmZ=3;return save()}
  if(f.nmB===2)return nmEntscheid();
  if(f.nmB>=3&&!S.seal&&f.nmWahr!==2)return nmWahrheit();
  await sz('nmIsaFrage');
  while(true){
    const o=[];
    if(!f.nmB&&f.nmBs)o.push(['„Wer ist das Mädchen auf dem Bild?“',async()=>{await sz('nmBildA');await sz('nmBildWo');f.nmB=1}]);
    if(f.nmB===1)o.push(['„Wo soll ich suchen?“',()=>sz('nmBildWo')]);
    if(f.nmB>=3)o.push(['„Wie geht es Euch?“',()=>sz('nmNachher'+f.nmB)]);
    if(f.nmWahr!==2&&(f.nmB>=3||f.nmZ===4)&&(S.seal?!f.nmWahr:1))o.push(['„Warum ich?“',nmWahrheit]);
    if(f.nmWahr)o.push(['„Und der junge Priester?“',()=>sz('nmWahrN')]);
    if(f.nmG===1&&nmG())o.push(['„Jolanda möchte gehen.“',async()=>{await sz('nmOffen');f.nmGo=1;await nmGastFrei();return 1}]);
    o.push(['„Wer waren die Stifter?“',()=>sz('nmStifter')],['Gehen',null]);
    const r=await ask('Was fragt Kael?',o.map(x=>x[0]),'Isaura');if(r<0||!o[r][1])break;
    const fertig=await o[r][1]();save();if(fertig)break;
  }
}
async function nmWahrheit(){const f=nmF();if(S.seal){await sz('nmWahrS');f.nmWahr=1}else{await sz('nmWahrO');f.nmWahr=2}achCheck();save()}
async function nmEntscheid(){
  const f=nmF();await sz('nmBildF');
  const r=await ask('In Kaels Tasche liegt die Zeichnung von Linnea.',['Isaura das Gesicht zeigen','Schweigen, um sie zu schonen','Noch darüber nachdenken']);
  if(r===0){await sz('nmZeigen');f.nmB=3}else if(r===1){await sz('nmSchweigen');f.nmB=4}else return;
  await gainGear('nmspieluhr','Erhalten');achCheck();save();
}
async function nmGemaelde(){
  const f=nmF();
  if(f.nmB===3)return Nar('Das Mädchen auf dem Bild hat jetzt ein Gesicht. Es ist nicht besonders gut gemalt. Isaura hat es selbst getan.');
  if(!f.nmB3){await sz('nmBild1');f.nmBs=1;save()}else return Nar('Das Gesicht auf dem Bild ist noch immer grau.');
  if(f.nmB===1&&f.nmB1){await sz('nmSkizze');f.nmB3=1;nmFund()}else if(f.nmB===1)await sz('nmSkizze0');
}
function nmFund(){const f=nmF();if(f.nmB===1&&f.nmB1&&f.nmB2&&f.nmB3)f.nmB=2;save()}
async function nmGrabL(){const f=nmF();await sz('nmGrab0');if(f.nmB===1&&!f.nmB1){await sz('nmGrab1');f.nmB1=1;nmFund()}}
async function nmPfosten(){const f=nmF();await sz('nmKerben');if(!f.nmB2){f.nmB2=1;nmFund()}}
async function nmFriede(plaudern){
  const f=nmF();if(!f.nmI||f.nmZ>=2||nmStand()===0)return plaudern();
  if(!f.nmZ){await sz('nmZoll1');f.nmZ=1;save()}else await sz('nmZoll1b')}
function nmSpurZoll(k){const f=nmF();f[k]=1;if(f.nmZ===1&&f.nmZv&&f.nmZb)f.nmZ=2;save()}
async function nmVinzenz(){
  const f=nmF();if(!f.nmVi){await sz('nmVin1');f.nmVi=1;save()}
  if(f.nmZ===1&&!f.nmZv){await sz('nmZollV');return nmSpurZoll('nmZv')}
  if(nmStand()===2)return sz('nmVin2').then(()=>say('Vinzenz','Für Euch ist aber im Schloss gerichtet, rechts vom großen Saal. Dort kostet es nichts.'));
  const p=nmStand()===1?10:13;await sz('nmVin2');
  if(await ask(p===10?'Ein Bett bei Vinzenz? Es kostet 10 Gold.':'Ein Bett bei Vinzenz? Es kostet 13 Gold.',['Übernachten','Nein danke'],'Vinzenz')!==0)return;
  if(S.gold<p)return say('Vinzenz','Ohne Gold geht es leider nicht. Ich habe Ausgaben. Rote Bete wächst nicht von allein. Doch, sie wächst von allein. Aber trotzdem.');
  S.gold-=p;await nmSchlaf();await say('Vinzenz','Guten Abend! Guten Morgen sagt man hier nicht. (Spielstand gespeichert.)');
}
async function nmSchlaf(){await fadeTo(1,500);healAll();save();await sleep(500);await fadeTo(0,500)}
async function nmBett(){
  if(nmStand()!==2)return Nar('Ein großes Bett mit rotem Vorhang. Auf dem Kissen liegt ein Kärtchen: „Nur für Gäste ohne Puls.“');
  if(await ask('Kaels Zimmer. Die Kissen sind frisch aufgeschüttelt.',['Schlafen (umsonst)','Später'])!==0)return;
  await nmSchlaf();await Nar('Kael hat tief geschlafen. Vor der Tür stehen geputzte Stiefel. (Spielstand gespeichert.)')}
async function nmBalthas(){
  const f=nmF();
  if(f.nmJ===3)return sz('nmBalK');
  if(f.nmZ===1&&!f.nmZb){await sz('nmZollB');return nmSpurZoll('nmZb')}
  if(!nmV())return sz('nmBalG');
  if(f.nmJ>=2)return sz('nmBalGut');
  if(!f.nmJ){await sz('nmJagd1');f.nmJ=1;save()}
  const r=await ask('Ewald wartet schon. Will Kael lernen, wie man trinkt?',['Ja','Ohne Blut leben','Noch nicht']);
  if(r===1){await sz('nmJagdOhne');f.nmJ=4;return save()}
  if(r!==0)return sz('nmJagdNein');
  await sz('nmJagd2');let n=1;
  while(n<4){if(await ask(n===1?'Ewalds Herz schlägt ruhig.':n===2?'Ewalds Herz wird langsamer.':'Ewalds Herz ist kaum noch zu hören.',['Loslassen','Noch ein Schluck'])!==1)break;n++;if(n<4)await sz('nmJagdS'+n)}
  if(n<4){await sz('nmJagdGut');f.nmJ=2;await gainGear('nmphiole','Erhalten')}
  else{sfx('no');await fadeTo(1,900);await sz('nmJagdTot');await fadeTo(0,900);f.nmJ=3;await gainGear('nmzahn','Gefunden')}
  save();
}
async function nmJolanda(){
  const f=nmF();
  if(f.nmG===3)return sz('nmGastStill');
  if(nmV())return sz('nmGastV');
  if(f.nmG===1)return sz('nmGastWart');
  await sz('nmGast1');const r=await waFrage('„Ich bringe Euch hinaus.“','Egmont davon erzählen','Später');
  if(r===0){await sz('nmGastJa');f.nmG=1}else if(r===1){await sz('nmVerrat');f.nmG=3}else await sz('nmGastNein');save();
}
async function nmEgmontReden(){
  const f=nmF(),st=nmStand();
  if(st<0&&f.nmG===1&&await ask('Egmont räuspert sich.',['Nichts sagen','Von Jolanda erzählen'])===1){await sz('nmVerrat');f.nmG=3;return save()}
  return st===2?sz('nmEgmontV'):st===1?sz('nmEgmontF'):st===0?sz('nmEgmontK'):szReihe('nmEgmont',['nmEgmontG','nmEgmontG2'])}
async function nmLaden(){
  const st=nmStand();
  if(st===0)return shop('Krämerin Rufina','Legt das Geld auf den Tisch. Nicht in meine Hand.',{city:1});
  if(st<0)return shop('Krämerin Rufina','Für Auswärtige gelten Auswärtspreise. Der Weg ist weit, und Ihr habt ihn ja auch gefunden.',{city:1});
  const r=await ask('„Für Euch habe ich auch etwas unter dem Ladentisch.“',['Waren ansehen','Unter den Ladentisch sehen','Gehen'],'Krämerin Rufina');
  if(r===0)return shop('Krämerin Rufina','Freunde des Hauses zahlen weniger. Oder gerade so viel wie zu Hause.',{city:1});
  if(r===1)return shop('Krämerin Rufina','Das gibt es sonst nirgends. Fragt nicht, wo es vorher war.',{cats:[1],wide:1,nm:1})}
async function nmAdalbert(){
  const f=nmF();if(!f.nmZa){await sz('nmAdal1');f.nmZa=1;save()}else await sz('nmAdal2');
  const r=await battle(['adalbert'],{boss:1,noFlee:1,safe:1,music:'reiter',intro:'Adalbert zieht die Stifterklinge!'});
  if(r!=='win'){for(const m of S.party){const s=stats(m);m.hp=Math.max(m.hp,Math.ceil(s.mhp*.3))}await go('nimmerschloss',20,13);await sz('nmAdalAus');return save()}
  await sz('nmAdalWin');f.nmZ=4;await gainGear('nmstifterklinge','Gefunden');achCheck();save()}

/* ---------- Figuren und Dinge ---------- */
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!nmDa())return a;
  const f=nmF(),m=S.map,st=nmStand(),frei=(x,y)=>!a.some(e=>e.x===x&&e.y===y);
  const p=(id,x,y,o)=>{if(!(S.x===x&&S.y===y)&&frei(x,y))a.push({id,x,y,...o})};
  const lang=(id,x,y,von,bis,talk)=>{for(let i=von;i<=bis;i++)if(i!==0)p(id+'_'+i,x+i,y,{prop:'tvleer',talk})};
  if(m==='feld'){p('nmkutsche',NM_KUTSCHE[0],NM_KUTSCHE[1],{prop:'nmkutsche',talk:nmKutsche});lang('nmkutsche',NM_KUTSCHE[0],NM_KUTSCHE[1],-1,3,nmKutsche)}
  else if(m==='burg'&&f.nmB===1&&!f.nmB2)p('nmkerben',6,5,{prop:'nmkerben',talk:nmPfosten});
  else if(m==='nimmertag'){
    p('nmkutsche',16,20,{prop:'nmkutsche',talk:nmHeim});lang('nmkutsche',16,20,-1,2,nmHeim);
    p('nmgrab',3,3,{prop:'nmgrablinnea',talk:nmGrabL});
    p('nmvinzenz',6,18,{look:'nmvinzenz',talk:nmVinzenz});p('nmrufina',17,14,{look:'nmrufina',talk:nmLaden});p('nmbalthas',11,9,{look:'nmbalthas',talk:nmBalthas});
    if(f.nmJ===3)p('nmewaldgrab',23,4,{prop:'nmgrab',v:1,talk:()=>sz('nmEwaldGrab')});else p('nmewald',18,16,{look:'nmewald',talk:()=>sz(nmV()?'nmEwald':'nmEwaldG')});
    if(f.nmG!==2)p('nmjolanda',25,16,{look:'nmjolanda',talk:nmJolanda});
    if(f.nmZ===4){p('nmquirin',8,17,{look:'nmbaecker',talk:()=>say('Bäcker Quirin',nmStand()===0?'Das Brot ist aus. Für Euch.':'Das erste Brot am Abend ist für Euch. Mit Kruste. Ihr seht aus wie jemand, der Kruste mag.')});p('nmwalpurga',7,7,{look:'nmnaeherin',talk:()=>say('Näherin Kunhild',nmStand()===0?'Ewald brauchte neue Ärmel. Sie sind fertig.':'Ich nähe jetzt Namen in alle Kleider. Damit uns nie wieder einer nur zählt.')})}
    for(const e of a)if(e.id==='nmfriede'&&!e.nmT){e.nmT=1;const alt=e.talk;e.talk=()=>nmFriede(alt)}}
  else if(m==='nimmerschloss'){
    p('nmisaura',11,3,{look:'vampirfuerstin',talk:nmIsaura});p('nmthron',11,2,{prop:'nmthron',talk:nmIsaura});p('nmthron_1',12,2,{prop:'tvleer',talk:nmIsaura});
    p('nmbild',3,2,{prop:'nmbild',v:f.nmB===3?1:0,talk:nmGemaelde});p('nmbild_1',4,2,{prop:'tvleer',talk:nmGemaelde});
    p('nmbett',20,3,{prop:'nmbett',talk:nmBett});p('nmbett_1',21,3,{prop:'tvleer',talk:nmBett});
    for(const x of[1,4])p('nmregal'+x,x,11,{prop:'nmregal',talk:()=>Nar(OS_ART.nmregal.o.t[0])}),p('nmregal_'+x,x+1,11,{prop:'tvleer',talk:()=>Nar(OS_ART.nmregal.o.t[0])});
    p('nmtreppe',21,11,{prop:'nmtreppe',v:f.nmZ>=3?0:1,talk:nmTreppe});p('nmtreppe_1',22,11,{prop:'tvleer',talk:nmTreppe});
    if(st>=0)p('nmegmont',9,15,{look:'nmegmont',talk:nmEgmontReden})}
  else if(m==='nimmerkeller'){
    if(f.nmZ===4)p('nmsarg',9,3,{prop:'nmsarg',talk:()=>Nar('Drei Riegel und ein Namensschild. Von innen klopft jemand, sehr höflich, in gleichmäßigen Abständen.')}),p('nmsarg_1',10,3,{prop:'tvleer'});
    else if(f.nmZ===3){p('nmadalbert',9,4,{look:'adalbert',talk:nmAdalbert});p('nmsarg',9,2,{prop:'nmsarg',v:1});p('nmsarg_1',10,2,{prop:'tvleer'});
      p('nmgef1',3,3,{look:'nmbaecker',talk:()=>say('Bäcker Quirin','Hinter Euch! Er deckt schon den Tisch!')});p('nmgef2',16,3,{look:'nmnaeherin',talk:()=>say('Näherin Kunhild','Der Schlüssel hängt an seinem Gürtel. Und er zählt uns. Jede Stunde zählt er uns.')});
      a.push({id:'nmgitter1',x:3,y:3,prop:'nmkaefig',geist:1},{id:'nmgitter2',x:16,y:3,prop:'nmkaefig',geist:1})}}
  if(nmFolgt()){const e=nmEgmont();if(e&&frei(e.x,e.y))a.push({...e,talk:nmEgmontReden})}
  return a}}
async function nmTreppe(){if(!(nmF().nmZ>=3))return sz('nmZu');sfx('door');return go('nimmerkeller',9,12)}
{const alt=onEnter;onEnter=async function(){await alt();if(S&&S.map==='nimmertag'&&nmDa()&&mode==='walk')await nmAnkunft()}}

/* ---------- Ziele, Tagebuch, Erfolg ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt();if(!nmDa())return s;const f=nmF(),z=(k,t,map,id,x,y)=>s.push(nz(k,t,{map,id,x,y}));
  if(!f.nm){if(f.nmK)z('nmk','Schwarze Kutsche: am Grenzweg einsteigen','feld','nmkutsche');return s}
  if(!f.nmI)z('nmi','Nimmertag: Mit Isaura im Schloss sprechen','nimmerschloss','nmisaura');
  if(f.nmB===1){if(!f.nmB1)z('nmb1','Das leere Bild: Linneas Grab im Tal ansehen','nimmertag','nmgrab');else if(!f.nmB3)z('nmb3','Das leere Bild: Den kleinen Schlüssel am Rahmen probieren','nimmerschloss','nmbild');
    if(!f.nmB2)z('nmb2','Das leere Bild: Den alten Türpfosten in der Sonnenburg suchen','burg','nmkerben')}
  else if(f.nmB===2)z('nmb','Das leere Bild: Mit Isaura sprechen','nimmerschloss','nmisaura');
  if(f.nmZ===1){if(!f.nmZv)z('nmzv','Der Blutzoll: Vinzenz vor dem Wirtshaus fragen','nimmertag','nmvinzenz');if(!f.nmZb)z('nmzb','Der Blutzoll: Nachtwächter Balthas fragen','nimmertag','nmbalthas')}
  else if(f.nmZ===2)z('nmz','Der Blutzoll: Isaura vom Keller erzählen','nimmerschloss','nmisaura');
  else if(f.nmZ===3)z('nmz','Der Blutzoll: Adalbert im alten Keller stellen','nimmerkeller','nmadalbert');
  if(f.nmJ===1&&nmV())z('nmj','Die erste Jagd: Mit Balthas sprechen','nimmertag','nmbalthas');
  if(f.nmG===1&&nmG())z('nmg','Der Gast: Mit Jolanda in die Kutsche steigen oder Isaura fragen','nimmertag','nmkutsche');
  return s}}
TB.push({k:'nimmertag',w:f=>f.nm,n:'Nimmertag',t:[
  'Ein Tal, in dem nie die Sonne scheint, und mittendrin eine Stifterin des Ordens. Das muss eine Prüfung sein. Seltsam ist nur, dass dort niemand Angst hat. Außer vor mir.',
  'Isaura sagt, mein Siegel sitzt verkehrt herum. Ich habe nachgesehen. Es sieht aus wie immer. Aber wie sähe es denn sonst aus?',
  'Isaura sagt, mein Siegel sitzt verkehrt herum. Ich habe nachgesehen. Es sieht aus wie immer. Aber wie sähe es denn sonst aus?',
  'Sie wollte nicht mehr traurig sein. Damit hat alles angefangen. Nicht mit Hass. Mit einer Mutter, die morgens nicht mehr aufstehen konnte, und einem jungen Mann, dem keiner zugehört hat.']});
ACH.push({id:'nimmertag',n:'Gast der Nacht',d:'Erfahre, wer das erste Siegel umgedreht hat, und bringe Nimmertag seinen Frieden zurück.',t:()=>S.flags.nmB>=3&&S.flags.nmZ===4&&!!S.flags.nmWahr});

// Ein Gerücht führt zur Kutsche
TV_GERUECHT.unshift({id:'nimmertag',w:()=>nmDa()&&!S.flags.nmK,z:['Alte Trude','Am Grenzweg steht eine schwarze Kutsche mit roten Lampen. Der Kutscher sagt nie ein Wort. Meine Schwester ist damals eingestiegen. Sie schreibt mir jedes Jahr. Es gehe ihr gut, nur die Sonne fehle ihr.','There’s a black coach with red lamps on the Border Road. The coachman never says a word. My sister climbed in, years ago. She writes to me every year. She says she’s well. She only misses the sun.']});
I18N_D[TV_GERUECHT[0].z[1]]=TV_GERUECHT[0].z[2];

/* ---------- Finale und Abspann ---------- */
{const alt=saatAurelian;saatAurelian=async function(){await alt();if(S.flags.nmWahr&&!S.flags.nmFin){S.flags.nmFin=1;await sz('nmFinale')}}}
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art),f=S.flags;if(!T.length||!f.nm)return T;
  const b=f.nmB,laternen=[['burg',40],['haus',170,{dach:'#54203a',wand:'#8a8094'}],['mond',270]];
  const t=art==='licht'?{p:laternen,f:[],t:'Im Jahr darauf fand der Orden das Tal Nimmertag. Es war leer. Die roten Laternen brannten noch. Drei Nächte lang traute sich niemand, sie zu löschen.'}
    :b===3?{p:[['burg',40],['kerze',150],['mond',270]],f:[['vampirfuerstin',190,'idle',1]],t:'Isaura malte das Gesicht ihrer Tochter selbst zu Ende. Sie weinte elf Tage lang. Am zwölften lachte sie über die Zahnlücke, und im ganzen Tal gingen die Fenster auf.'}
    :b===4?{p:[['burg',40],['kerze',150],['mond',270]],f:[['vampirfuerstin',190,'idle',1]],t:'Das Mädchen auf Isauras Bild hat bis heute kein Gesicht. Die Zeichnung liegt in Kaels Tasche. An manchen Abenden nimmt {er|sie} sie heraus und steckt sie wieder ein.'}
    :{p:laternen,f:[],t:'In Nimmertag brennen die roten Laternen. Am Grenzweg wartet jeden Tag eine schwarze Kutsche. Sie fährt noch immer in beide Richtungen.'};
  if(art!=='licht'&&f.nmJ===3)t.t='In Nimmertag wird die Mitternacht nicht mehr ausgerufen. An einem kleinen Grab liegt jede Woche ein frischer Apfel. Kael bringt ihn selbst und bleibt nie lange.',t.p=[['burg',40],['graeber',170,{n:1,blumen:1}],['mond',270]],t.f=[];
  T.splice(Math.max(1,T.length-1),0,{n:'Nimmertag',ton:'nacht',bg:['huegel'],...t});return T}}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{'Umhang':'Cloak',
 'Die schwarze Kutsche wartet.':'The black coach is waiting.','Nach Nimmertag fahren':'Ride to Nevermorn','Hierbleiben':'Stay here','Der Kutscher hält die Tür auf.':'The coachman holds the door open.','Zum Grenzweg fahren':'Ride to the Border Road','Mit Jolanda fahren':'Leave with Jolanda','Bleiben':'Stay',
 'Die Wahrheit sagen':'Tell the truth','„Das ist Gepäck.“':'“That’s luggage.”','„Wer ist das Mädchen auf dem Bild?“':'“Who is the girl in the painting?”','„Wo soll ich suchen?“':'“Where should I look?”','„Wie geht es Euch?“':'“How are you?”','„Warum ich?“':'“Why me?”','„Und der junge Priester?“':'“And the young priest?”','„Jolanda möchte gehen.“':'“Jolanda would like to leave.”','„Wer waren die Stifter?“':'“Who were the founders?”','Gehen':'Leave','Was fragt Kael?':'What does Kael ask?',
 'In Kaels Tasche liegt die Zeichnung von Linnea.':'The drawing of Linnea is in Kael’s pocket.','Isaura das Gesicht zeigen':'Show Isaura the face','Schweigen, um sie zu schonen':'Keep silent to spare her','Noch darüber nachdenken':'Think about it some more',
 'Das Mädchen auf dem Bild hat jetzt ein Gesicht. Es ist nicht besonders gut gemalt. Isaura hat es selbst getan.':'The girl in the painting has a face now. It isn’t painted especially well. Isaura did it herself.','Das Gesicht auf dem Bild ist noch immer grau.':'The face in the painting is still gray.',
 'Für Euch ist aber im Schloss gerichtet, rechts vom großen Saal. Dort kostet es nichts.':'But there’s a room ready for you at the castle, to the right of the great hall. It won’t cost you anything there.',
 'Ein Bett bei Vinzenz? Es kostet 10 Gold.':'A bed at Vinzenz’s? It costs 10 gold.','Ein Bett bei Vinzenz? Es kostet 13 Gold.':'A bed at Vinzenz’s? It costs 13 gold.','Übernachten':'Stay the night','Nein danke':'No thanks',
 'Ohne Gold geht es leider nicht. Ich habe Ausgaben. Rote Bete wächst nicht von allein. Doch, sie wächst von allein. Aber trotzdem.':'Not without gold, I’m afraid. I have expenses. Beetroot doesn’t grow by itself. Well, it does grow by itself. But still.','Guten Abend! Guten Morgen sagt man hier nicht. (Spielstand gespeichert.)':'Good evening! We don’t say good morning here. (Game saved.)',
 'Ein großes Bett mit rotem Vorhang. Auf dem Kissen liegt ein Kärtchen: „Nur für Gäste ohne Puls.“':'A large bed with a red curtain. There’s a little card on the pillow: “For guests without a pulse only.”','Kaels Zimmer. Die Kissen sind frisch aufgeschüttelt.':'Kael’s room. The pillows have been freshly plumped.','Schlafen (umsonst)':'Sleep (free)','Später':'Later','Kael hat tief geschlafen. Vor der Tür stehen geputzte Stiefel. (Spielstand gespeichert.)':'Kael slept deeply. A pair of polished boots is standing outside the door. (Game saved.)',
 'Ewald wartet schon. Will Kael lernen, wie man trinkt?':'Ewald is already waiting. Does Kael want to learn how to drink?','Ohne Blut leben':'Live without blood','Noch nicht':'Not yet','Ewalds Herz schlägt ruhig.':'Ewald’s heart is beating steadily.','Ewalds Herz wird langsamer.':'Ewald’s heart is slowing down.','Ewalds Herz ist kaum noch zu hören.':'Ewald’s heart can barely be heard.','Loslassen':'Let go','Noch ein Schluck':'One more swallow',
 '„Ich bringe Euch hinaus.“':'“I’ll get you out.”','Egmont davon erzählen':'Tell Egmont about it','Egmont räuspert sich.':'Egmont clears his throat.','Nichts sagen':'Say nothing','Von Jolanda erzählen':'Tell him about Jolanda',
 'Legt das Geld auf den Tisch. Nicht in meine Hand.':'Put the money on the table. Not in my hand.','Für Auswärtige gelten Auswärtspreise. Der Weg ist weit, und Ihr habt ihn ja auch gefunden.':'Outsiders pay outside prices. It’s a long way here, and yet you managed to find it.','„Für Euch habe ich auch etwas unter dem Ladentisch.“':'“I’ve got something under the counter for you, too.”','Waren ansehen':'Browse the wares','Unter den Ladentisch sehen':'Look under the counter',
 'Freunde des Hauses zahlen weniger. Oder gerade so viel wie zu Hause.':'Friends of the house pay less. Or at least no more than they would at home.','Das gibt es sonst nirgends. Fragt nicht, wo es vorher war.':'You won’t find these anywhere else. Don’t ask where they were before.','Adalbert zieht die Stifterklinge!':'Adalbert draws the Founder’s Blade!',
 'Das Brot ist aus. Für Euch.':'We’re out of bread. For you.','Das erste Brot am Abend ist für Euch. Mit Kruste. Ihr seht aus wie jemand, der Kruste mag.':'The first loaf of the evening is yours. With a crust. You look like someone who appreciates a crust.','Ewald brauchte neue Ärmel. Sie sind fertig.':'Ewald needed new sleeves. They’re finished.','Ich nähe jetzt Namen in alle Kleider. Damit uns nie wieder einer nur zählt.':'I sew names into all the clothes now. So that nobody ever just counts us again.',
 'Drei Riegel und ein Namensschild. Von innen klopft jemand, sehr höflich, in gleichmäßigen Abständen.':'Three bolts and a nameplate. Someone is knocking from inside, very politely, at regular intervals.','Hinter Euch! Er deckt schon den Tisch!':'Behind you! He’s already setting the table!','Der Schlüssel hängt an seinem Gürtel. Und er zählt uns. Jede Stunde zählt er uns.':'The key’s on his belt. And he counts us. Every hour he counts us.',
 'Schwarze Kutsche: am Grenzweg einsteigen':'Black coach: board it on the Border Road','Nimmertag: Mit Isaura im Schloss sprechen':'Nevermorn: Talk to Isaura in the castle','Das leere Bild: Linneas Grab im Tal ansehen':'The Empty Portrait: Look at Linnea’s grave in the valley','Das leere Bild: Den kleinen Schlüssel am Rahmen probieren':'The Empty Portrait: Try the little key on the frame','Das leere Bild: Den alten Türpfosten in der Sonnenburg suchen':'The Empty Portrait: Find the old doorpost at Sunhold Castle','Das leere Bild: Mit Isaura sprechen':'The Empty Portrait: Talk to Isaura',
 'Der Blutzoll: Vinzenz vor dem Wirtshaus fragen':'The Blood Toll: Ask Vinzenz outside the inn','Der Blutzoll: Nachtwächter Balthas fragen':'The Blood Toll: Ask Night Watchman Balthas','Der Blutzoll: Isaura vom Keller erzählen':'The Blood Toll: Tell Isaura about the cellar','Der Blutzoll: Adalbert im alten Keller stellen':'The Blood Toll: Confront Adalbert in the old cellar','Die erste Jagd: Mit Balthas sprechen':'The First Hunt: Talk to Balthas','Der Gast: Mit Jolanda in die Kutsche steigen oder Isaura fragen':'The Guest: Board the coach with Jolanda or ask Isaura',
 'Ein Tal, in dem nie die Sonne scheint, und mittendrin eine Stifterin des Ordens. Das muss eine Prüfung sein. Seltsam ist nur, dass dort niemand Angst hat. Außer vor mir.':'A valley where the sun never shines, and in the middle of it one of the founders of the Order. It must be a test. The only strange thing is that nobody there is afraid. Except of me.',
 'Isaura sagt, mein Siegel sitzt verkehrt herum. Ich habe nachgesehen. Es sieht aus wie immer. Aber wie sähe es denn sonst aus?':'Isaura says my seal is in the wrong way round. I checked. It looks the way it always does. But how else would it look?',
 'Sie wollte nicht mehr traurig sein. Damit hat alles angefangen. Nicht mit Hass. Mit einer Mutter, die morgens nicht mehr aufstehen konnte, und einem jungen Mann, dem keiner zugehört hat.':'She didn’t want to be sad anymore. That’s how it all began. Not with hatred. With a mother who couldn’t get up in the morning, and a young man nobody listened to.',
 'Gast der Nacht':'Guest of the Night','Erfahre, wer das erste Siegel umgedreht hat, und bringe Nimmertag seinen Frieden zurück.':'Learn who turned the first seal around, and bring peace back to Nevermorn.',
 'Im Jahr darauf fand der Orden das Tal Nimmertag. Es war leer. Die roten Laternen brannten noch. Drei Nächte lang traute sich niemand, sie zu löschen.':'The following year, the Order found the valley of Nevermorn. It was empty. The red lanterns were still burning. For three nights, nobody dared to put them out.',
 'Isaura malte das Gesicht ihrer Tochter selbst zu Ende. Sie weinte elf Tage lang. Am zwölften lachte sie über die Zahnlücke, und im ganzen Tal gingen die Fenster auf.':'Isaura finished painting her daughter’s face herself. She wept for eleven days. On the twelfth, she laughed at the gap in her teeth, and all over the valley, windows opened.',
 'Das Mädchen auf Isauras Bild hat bis heute kein Gesicht. Die Zeichnung liegt in Kaels Tasche. An manchen Abenden nimmt {er|sie} sie heraus und steckt sie wieder ein.':'To this day, the girl in Isaura’s painting has no face. The drawing is in Kael’s pocket. Some evenings Kael takes it out, and puts it away again.',
 'In Nimmertag brennen die roten Laternen. Am Grenzweg wartet jeden Tag eine schwarze Kutsche. Sie fährt noch immer in beide Richtungen.':'The red lanterns are burning in Nevermorn. Every day a black coach waits on the Border Road. It still runs both ways.',
 'In Nimmertag wird die Mitternacht nicht mehr ausgerufen. An einem kleinen Grab liegt jede Woche ein frischer Apfel. Kael bringt ihn selbst und bleibt nie lange.':'No one calls the midnight hour in Nevermorn anymore. Every week, there is a fresh apple on a small grave. Kael brings it in person, and never stays long.'
});
