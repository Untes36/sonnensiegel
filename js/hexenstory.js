// Sunseal · Das Pfandhaus: Handel mit vier Pfändern, drei Aufgaben, der Gläubiger, das Schuldbuch und die Tafel im Abspann
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach pfandhaus.js und hexenboss.js, vor risse.js und start.js).
/* Drei Hexen geben jedem verbotene Magie, auch Ordensrittern. Bezahlt wird mit einem Stück von sich selbst. Alles freiwillig, kein Riss.
   Ortrud führt das Schuldbuch und war früher mit Hedda im Alten Kreis, Griet schätzt, Wencke hat ihr Älterwerden versetzt.
   Morla hat hier ihr Feuer gelernt und mit der Stimme ihrer Mutter bezahlt (die Mutter war Hebamme, nie Hexe).
   Merker: hz war im Pfandhaus · hzI kennt die Regeln
           hzA Abend am Feuer, hzK Lebenskraft, hzS Schatten, hzL Lachen: 1 versetzt, 2 ausgelöst, 3 gehört ihm umsonst (Schuldbuch behalten)
           hzSeite leere Seite im Tagebuch, hzLg Gold für das Lachen, hzKi hat die Kindheit angeboten, hzAn Gefährte hat den Abend bemerkt
           hzGef Gefallen (1 unterwegs, 2 erledigt), hzGefP für welches Pfand, hzGefN der wievielte
           hzT Tilla (1 getroffen, 2 Jorrit gefunden, 3 Griet gefragt, 7 Glas gestohlen, 4 bezahlt, 5 zurückgebracht, 6 weggeschickt, 8 durch das Feuer frei, 9 Vater sucht sie), hzSeite2
           hzN die Namenlose (1 angenommen, 2 beim Namen gerufen, 3 besiegt, 4 durch das Feuer frei), hzN1 Pfahl gesehen, hzN2 getroffen
           hzM Morlas Schuld (1 Keller offen, 2 Gläubiger besiegt), hzKe war im Keller · hzBuch (1 verbrannt, 2 zurückgegeben, 3 behalten)
           hzV die Stimme (1 dabei, 2 überbracht, 3 stehen gelassen, 4 von selbst heimgeflogen) · hzW Wencke freigegeben, hzZ letzter Zinstag */
const hzF=()=>S.flags,hzSi=()=>!!S.seal,hzOh=()=>!S.seal;
const HZ_PFAND=['A','K','S','L'],hzOffen=()=>S&&S.flags?HZ_PFAND.filter(k=>S.flags['hz'+k]===1):[];
// hzHat: der Nutzen gilt; hzLast: auch der Preis gilt
const hzHat=k=>!!(S&&S.flags&&(S.flags['hz'+k]===1||S.flags['hz'+k]===3)),hzLast=k=>!!(S&&S.flags&&S.flags['hz'+k]===1);
const hzMF=()=>has('morla');

szNeu({
/* ---------- Ankunft und Regeln ---------- */
hzTuer:[['','Zwischen den Tümpeln steht ein schiefes Haus auf Stelzen. Aus den Fenstern kommt grünes Licht. Über der Tür hängen drei Glaskugeln.','Between the pools stands a crooked house on stilts. Green light comes from its windows. Three glass balls hang above the door.'],
  ['','Auf einem Schild steht: „Pfandhaus. Wir nehmen alles. Wir fragen vorher.“','A sign reads: “Pawnshop. We take anything. We ask first.”'],
  ['K','Ein Hexennest. So nah an Weidenau.','A nest of witches. This close to Weidenau.',hzSi],
  ['K','Das Haus stand schon da, als ich das erste Mal hier war. Ich habe es nur nicht sehen wollen.','This house was here the first time I came through. I just didn’t care to see it.',hzOh],
  ['Brann','Ein Pfandhaus im Sumpf. Wer kommt denn hierher, um etwas zu versetzen?','A pawnshop in a swamp. Who comes all the way out here to pawn something?',rjHat('brann')],
  ['Serana','Leute, die nicht wollen, dass man sie sieht. Also die besten Kunden.','People who don’t want to be seen. The best customers, in other words.',()=>has('brann')&&has('serana')],
  ['Nox','*niest dreimal und geht rückwärts*','*sneezes three times and walks backward*',rjHat('wolf')]],
hzAnkunft:[['','Regale bis unter die Decke, darin Hunderte Gläser. In manchen glimmt etwas. In manchen flüstert etwas.','Shelves up to the ceiling, and hundreds of jars on them. Something glows in a few. Something whispers in others.'],
  ['Griet','Tür zu, es zieht. Und nichts anfassen, was zurückfasst.','Close the door, there’s a draft. And don’t touch anything that touches back.'],
  ['K','Im Namen des Lichts. Das Siegel flackert bei euch. Mal Schatten, mal Mensch.','In the name of the Light. The seal flickers when I look at you. Shadow one moment, human the next.',hzSi],
  ['Griet','Das macht es bei allen, die noch nicht wissen, was sie sind. Schaut selbst in den Spiegel, {der Herr|die Dame}, da flackert es auch.','It does that with anyone who hasn’t decided what they are. Try the mirror sometime, {sir|my lady}. It flickers there, too.',hzSi],
  ['K','Ihr seid Hexen.','You are witches.',hzOh],
  ['Griet','Und Ihr seid {der erste Ritter|die erste Ritterin}, {der|die} das sagt, ohne dabei zu ziehen.','And you’re the first knight to say so without drawing a sword.',hzOh],
  ['Ortrud','Wir geben jedem, was er braucht. Bauern, Dieben, Euresgleichen. Letzte Woche saß ein Inquisitor auf diesem Stuhl. Er wollte wieder schlafen können.','We give everyone what they need. Farmers, thieves, your kind. Last week an inquisitor sat on that chair. He wanted to be able to sleep again.'],
  ['K','Und was nehmt ihr dafür?','And what do you take for it?'],
  ['Ortrud','Ein Stück von Euch. Eine Erinnerung. Ein wenig Leben. Einen Schatten. Es kommt in ein Glas, und Euer Name kommt in dieses Buch.','A piece of you. A memory. A little life. A shadow. It goes into a jar, and your name goes into this ledger.'],
  ['K','Das ist Diebstahl am Menschen.','That is theft of the human soul.'],
  ['Ortrud','Dein Orden nimmt, ohne zu fragen. Wir fragen wenigstens.','Your Order takes without asking. At least we ask.'],
  ['Ivette','Sie hat Buch geführt. Über jeden. Bei uns stehen nur Zahlen darin.','She keeps a record. Of every single person. In ours, there are only numbers.',rjHat('ivette')],
  ['Cassian','Ich fasse hier nichts an. Ich atme auch nur, wenn es sein muss.','I’m not touching anything in here. I’m only breathing when I have to.',rjHat('cassian')]],
hzRegeln:[['Griet','So geht das: Ihr nehmt etwas mit, Ihr lasst etwas da. Höchstens zwei Pfänder auf einmal. Bei dreien wissen die Leute abends nicht mehr, wessen Schuhe das sind.','Here’s how it works: you take something with you, you leave something here. Two pledges at most. With three, people can’t tell in the evening whose shoes those are.'],
  ['Griet','Auslösen könnt Ihr jederzeit. Mit Gold oder mit einem Gefallen. Dasselbe zweimal nehmen wir nicht, das wird fadenscheinig.','You can redeem it anytime. With gold or with a favor. We don’t take the same thing twice. It wears thin.'],
  ['K','Ich prüfe eure Ware nur. Um zu wissen, womit ich es zu tun habe.','I am merely inspecting your wares. To know what I’m dealing with.',hzSi],
  ['Griet','Das sagen sie alle. Der Inquisitor hat sehr gründlich geprüft.','They all say that. The inquisitor inspected very thoroughly.',hzSi]],

/* ---------- Die vier Pfänder und das fünfte ---------- */
hzA1:[['Griet','Ein Abend am Feuer. Ein schöner, kein halber. Den Abend, an dem alle gelacht haben. Dafür gebe ich Euch eine Flamme, die nichts wärmt.','One evening by the fire. A lovely one, no half measures. The evening when everybody laughed. In return I’ll give you a flame that warms nothing.'],
  ['K','Ein Abend. Es wird noch viele geben.','One evening. There will be plenty more.']],
hzA2:[['','Griet hält Kael ein leeres Glas ans Ohr. Es zieht ein wenig, wie wenn man aus dem Wasser kommt. Dann ist das Glas nicht mehr leer.','Griet holds an empty jar to Kael’s ear. There is a slight tug, like coming up out of water. Then the jar isn’t empty anymore.'],
  ['','Darin sitzen winzige Leute um ein winziges Feuer. Einer davon wirft gerade den Kopf in den Nacken.','Inside, tiny people are sitting around a tiny fire. One of them is just throwing their head back.'],
  ['K','War das alles? Ich merke gar nichts.','Was that all? I don’t feel a thing.'],
  ['Griet','Nein. Das ist es ja, was Ihr verkauft habt.','No. That is exactly what you’ve just sold.']],
hzK1:[['Griet','Ein Stück Lebenskraft. Nicht viel, nur das, was man für die letzten zehn Jahre aufhebt. Dafür schlägt Euer Arm zu, bevor Ihr es Euch überlegt habt.','A piece of your life force. Not much, just the bit you save for your last ten years. In return, your arm will strike before you’ve thought it over.'],
  ['K','Ich habe nicht vor, alt zu werden. Ich habe vor, fertig zu werden.','I don’t plan to grow old. I plan to be finished.']],
hzK2:[['','Es ist, als würde jemand ein Fenster öffnen. Kael friert kurz. Dann liegt die Waffe leichter in der Hand als je zuvor.','It feels as if somebody has opened a window. Kael shivers briefly. Then the weapon sits lighter in the hand than ever before.'],
  ['Griet','Schön rot. Und warm. Das stellen wir nach oben, da fällt es keinem herunter.','Nice and red. And warm. We’ll put this one on the top shelf, where nobody can knock it down.']],
hzS1:[['Griet','Euren Schatten. Ohne den findet man Euch schlechter. Jäger folgen einem Schatten, nicht einem Menschen.','Your shadow. You’re harder to find without one. Hunters follow a shadow, not a person.'],
  ['K','Ich bin ausgezogen, um Schatten zu vertreiben. Fangen wir mit meinem an.','I set out to drive away the shadows. Let us begin with mine.',hzSi],
  ['K','Von allen Schatten ist das der erste, der wirklich mir gehört.','Of all the shadows, this is the first that’s truly mine.',hzOh]],
hzS2:[['','Wencke kniet sich hin und rollt ihn auf, von den Füßen her, wie einen Läufer. Er sträubt sich an den Ecken.','Wencke kneels down and rolls it up, starting at the feet, like a carpet. It resists at the corners.'],
  ['Wencke','Er ist schwer. Eure sind immer schwer.','It’s heavy. Your kind’s always are.'],
  ['Griet','Und erschreckt Euch nicht, wenn die Leute sich erschrecken. Sie merken es, bevor sie wissen, was sie gemerkt haben.','And don’t be startled if people are. They notice before they know what it is they’ve noticed.']],
hzL1:[['Griet','Euer Lachen. Das zahlen wir in Gold, da stehen die Leute Schlange. Ein echtes, mit Zähnen, ist kaum noch zu bekommen.','Your laugh. We pay for that in gold, people line up for it. A real one, with teeth, is hard to come by these days.'],
  ['K','Ich brauche es bei der Arbeit selten.','I seldom need it for my work.']],
hzL2:[['','Griet erzählt einen Witz über einen Zöllner und eine Gans. Kael lacht. Es ist ein gutes Lachen, und es landet genau im Glas.','Griet tells a joke about a toll keeper and a goose. Kael laughs. It’s a good laugh, and it lands right in the jar.'],
  ['Griet','Danke. Noch mal erzähle ich ihn nicht. Es würde Euch jetzt nur traurig machen.','Thank you. I won’t tell it again. It would only make you sad now.']],
hzKi:[['K','Nehmt etwas aus meiner Kindheit. Das liegt weit zurück, das brauche ich nicht.','Take something from my childhood. It’s a long time ago. I don’t need it.'],
  ['','Griet hält das Glas an Kaels Schläfe. Sie wartet. Sie klopft dagegen und wartet noch einmal. Zum ersten Mal macht sie keinen Witz.','Griet holds the jar to Kael’s temple. She waits. She taps on it and waits again. For the first time, she doesn’t make a joke.'],
  ['Griet','Da war schon jemand vor uns. Und der hat nicht gefragt.','Somebody got here before us. And whoever it was didn’t ask.'],
  ['K','Das ist ein billiger Trick, um den Preis zu drücken.','That’s a cheap trick to drive the price down.',hzSi],
  ['Griet','Ich bin seit dreißig Jahren Schätzerin. Da ist kein Staub, kein Rand, nichts. Das hat jemand mit sehr gutem Werkzeug gemacht.','I’ve been an appraiser for thirty years. There’s no dust, no edge, nothing. Somebody did that with very fine tools.',hzSi],
  ['K','Ich weiß. Ich weiß inzwischen auch, wer.','I know. By now, I also know who.',hzOh],
  ['Griet','Dann steht es bei dem im Regal. Hoffentlich hat er wenigstens beschriftet.','Then it’s on their shelf. I hope they labeled it, at least.',hzOh],
  ['Ortrud','Schreib es nicht ins Buch, Griet. Es ist nicht unsere Schuld.','Don’t write it in the ledger, Griet. This debt isn’t ours.']],
hzVoll:[['Griet','Zwei Pfänder sind genug. Löst erst eins aus. Ich habe hier Leute gesehen, die sich selbst nicht mehr abholen konnten, weil keiner mehr da war, der hätte kommen können.','Two pledges are enough. Redeem one first. I’ve seen people who couldn’t come back for themselves, because there was nobody left to do the coming.']],
hzAus:[['','Griet schraubt das Glas auf. Es macht ein Geräusch wie jemand, der „Ach so“ sagt.','Griet unscrews the jar. It makes a sound like somebody saying “Oh, right.”'],
  ['Griet','So. Und jetzt atmet einmal tief ein, bevor es ein anderer tut.','There. Now take a deep breath, before somebody else does.']],
hzAusA:[['K','Der Abend. Alle waren da. Jemand hat das Brot anbrennen lassen, und wir haben es trotzdem gegessen.','That evening. Everyone was there. Somebody burned the bread, and we ate it anyway.']],
hzAusL:[['K','Die Gans. Jetzt verstehe ich die Gans.','The goose. Now I understand the goose.']],
hzGef1:[['Griet','Kein Gold? Dann ein Gefallen. Im Moor sitzen Leute, die uns Gläser gestohlen haben. Sie glauben, da ist Schnaps drin.','No gold? A favor, then. There are people out in the bog who stole some of our jars. They think it’s liquor.'],
  ['Griet','Holt sie zurück, bevor einer davon trinkt. Letztes Mal hat ein Räuber drei Tage lang geglaubt, er sei eine Witwe aus Aurenhall.','Bring them back before someone drinks one. Last time, a robber spent three days believing he was a widow from Aurenhall.']],
hzGef2:[['','Drei Gestalten hocken um ein paar Gläser. Eine hat den Deckel schon halb offen.','Three figures are crouching around some jars. One of them already has a lid half open.'],
  ['K','Das gehört euch nicht.','Those don’t belong to you.'],['Räuber','Dir doch auch nicht!','They don’t belong to you, either!']],
hzGef3:[['','Die Gläser sind heil. In einem summt jemand ein Wiegenlied und merkt nichts.','The jars are unbroken. In one of them, somebody is humming a lullaby and hasn’t noticed a thing.']],
hzGef4:[['Griet','Alle da, alle zu. Sehr ordentlich. Einen Ritter mit Euren Manieren hätten wir früher eingestellt.','All here, all sealed. Very neat. In the old days, we’d have hired a knight with your manners.']],
hzFeuer:[['Lyra','Wisst ihr noch, wie Brann das Brot verbrannt hat? Und Kael so gelacht hat, dass...','Do you remember when Brann burned the bread? And Kael laughed so hard that...',()=>has('lyra')&&has('brann')],
  ['Lyra','Weißt du noch, der Abend mit dem verbrannten Brot? Du hast so gelacht.','Do you remember the evening with the burned bread? You laughed so hard.',()=>has('lyra')&&!has('brann')],
  ['Brann','Der Abend mit dem verbrannten Brot. Du hast mir die ganze Kruste ins Hemd gesteckt.','The evening with the burned bread. You stuffed the whole crust down my shirt.',()=>!has('lyra')&&has('brann')],
  ['','Kael sieht freundlich in die Runde und wartet, dass jemand sagt, worum es geht.','Kael looks kindly around the circle, waiting for someone to say what this is about.'],
  ['Lyra','...Du weißt es nicht mehr. Du warst doch dabei. Du hast angefangen.','...You don’t remember. But you were there. You started it.',rjHat('lyra')],
  ['Brann','Du weißt es nicht mehr. Das ist keine drei Wochen her.','You don’t remember. That wasn’t three weeks ago.',()=>!has('lyra')&&has('brann')],
  ['K','Es wird nicht wichtig gewesen sein.','It can’t have been important.'],
  ['','Danach redet eine Weile niemand. Das Feuer knackt. Kael findet den Abend sehr gelungen.','After that, no one speaks for a while. The fire crackles. Kael thinks it has been a lovely evening.']],

/* ---------- Ortrud, Wencke, die Kundschaft ---------- */
hzO1:[['Ortrud','Fragt. Fragen kostet hier nichts. Nur Antworten sind manchmal teuer.','Ask away. Questions are free here. It’s the answers that are sometimes expensive.']],
hzOKreis:[['Ortrud','Früher war ich im Alten Kreis. Mit Hedda. Wir haben zusammen Verfolgte durch den Wald gebracht und uns eine Decke geteilt.','I used to be in the Old Circle. With Hedda. Together we led hunted people through the forest, and shared one blanket.'],
  ['K','Und warum seid Ihr gegangen?','And why did you leave?'],
  ['Ortrud','Dann verbrannten sie das Dorf am Steg. Ich wollte zurückschlagen. Hedda wollte Bäume pflanzen. Wir haben uns angeschrien, bis die Vögel weg waren.','Then they burned the village by the footbridge. I wanted to strike back. Hedda wanted to plant trees. We screamed at each other until the birds were gone.'],
  ['Ortrud','Sie hat ihre Bäume. Ich habe meine Gläser. Manchmal frage ich mich, wer von uns beiden mehr Leute gerettet hat. Dann schreibe ich schnell etwas ins Buch.','She has her trees. I have my jars. Sometimes I wonder which of us has saved more people. Then I quickly write something in the ledger.']],
hzOBuch:[['Ortrud','Jeder Name, jedes Pfand, jeder Tag. Solange das Buch besteht, besteht der Handel. Nur was darin steht, kann zurückgegeben werden.','Every name, every pledge, every day. As long as the ledger exists, so does the bargain. Only what is written in it can be given back.'],
  ['K','Und wenn es verbrennt?','And if it burns?'],
  ['Ortrud','Dann gehen alle Gläser auf. Und wir drei sind nur noch drei Frauen in einem nassen Haus.','Then every jar will open. And the three of us will be just three women in a damp house.']],
hzOKeller0:[['Ortrud','Der Keller ist zu. Da stehen die Pfänder, die nie jemand abgeholt hat. Sie sind lieber unter sich.','The cellar is closed. That’s where we keep the pledges no one ever came back for. They prefer their own company.'],
  ['','Unter den Dielen macht etwas das Geräusch von jemandem, der sich räuspert, um endlich dranzukommen.','Beneath the floorboards, something makes the sound of a person clearing their throat because it must finally be their turn.']],
hzOKeller1:[['Ortrud','Die Treppe ist offen. Er heißt der Gläubiger. Wir haben ihn nicht gemacht. Er ist uns gewachsen, wie Schimmel an der Wand.','The stairs are open. He’s called the Creditor. We didn’t make him. He grew on us, like mold on a wall.'],
  ['Ortrud','Früher hat er nur geflüstert. Jetzt schreibt er nachts selbst ins Buch. Die Schulden werden größer, und ich weiß nicht, wie ich es den Leuten sagen soll.','He used to only whisper. Now he writes in the ledger himself at night. The debts are growing, and I don’t know how to tell people.']],
hzW1:[['Wencke','Wie alt schätzt Ihr mich? Alle sagen zwanzig. Ich war zwanzig, als ich herkam. Meine kleine Schwester ist letzten Winter gestorben. An Altersschwäche.','How old would you say I am? Everyone says twenty. I was twenty when I came here. My little sister died last winter. Of old age.'],
  ['Wencke','Ich habe mein Älterwerden versetzt. Es steht da oben, das kleine helle Glas. Ich fand das damals klug.','I pawned my growing old. It’s up there, the small bright jar. I thought it was clever at the time.'],
  ['K','Ewige Jugend. Andere beten darum.','Eternal youth. Others pray for that.'],
  ['Wencke','Andere haben auch jemanden, mit dem sie runzlig werden wollen. Den hatte ich auch.','Others also have somebody they want to get wrinkled with. So did I, once.']],
hzW2:[['Wencke','Ich übe manchmal vor dem Spiegel, wie ich aussehen würde. Ich ziehe die Stirn kraus. Sie geht immer wieder glatt.','Sometimes I practice in front of the mirror, how I would look. I wrinkle my forehead. It always goes smooth again.']],
hzW3:[['Alte Wencke','Seht Euch das an! Falten! Hier, und hier, und die hier tut sogar weh, wenn es regnet!','Look at this! Wrinkles! Here, and here, and this one even aches when it rains!'],
  ['','Sie lacht mit dem ganzen Gesicht. Es ist jetzt genug Gesicht dafür da.','She laughs with her whole face. There’s enough face for it now.']],
hzWfrei:[['Wencke','Mein Glas gehört jetzt also Euch.','So my jar belongs to you now.']],
hzWja:[['','Kael nimmt das kleine helle Glas vom Regal und gibt es ihr. Wencke öffnet es sofort, mit den Zähnen.','Kael takes the small bright jar from the shelf and hands it to her. Wencke opens it at once, with her teeth.'],
  ['K','Seht ihr? Bei mir ist das Buch in guten Händen.','You see? The ledger is in good hands with me.'],
  ['Griet','Einmal. Einmal ist leicht.','Once. Once is easy.']],
hzRi1:[['Ordensritter','Ich war nie hier. Ihr auch nicht. Wir haben uns beide sehr gut nicht gesehen.','I was never here. Neither were you. The two of us have done a fine job of not seeing each other.']],
hzRi2:[['Ordensritter','Ich habe die Schreie versetzt. Die aus Kessel. Seitdem schlafe ich wieder. Nur die Leute sehen immer so aus, als würden sie etwas rufen.','I pawned the screams. The ones from Kessel. I’ve been sleeping again ever since. It’s just that people always look as if they were calling out to me.']],
hzRi3:[['','Der Hocker ist leer. Daneben liegt ein Helm mit einer Sonne darauf. Er ist nicht wiedergekommen, um ihn zu holen.','The stool is empty. Next to it lies a helmet with a sun on it. He hasn’t come back for it.']],
hzSpiegel:[['','Im Spiegel sieht man sich so, wie einen der sieht, der einen am liebsten hat.','In this mirror you look the way you look to the person who loves you most.'],
  ['','Bei Kael ist im Spiegel ein Kind. Es blinzelt gegen die Sonne.','For Kael, there is a child in the mirror, squinting at the sun.'],
  ['K','Der Spiegel ist kaputt.','The mirror is broken.',hzSi],['K','...Mutter.','...Mother.',hzOh]],

/* ---------- Das Mädchen am Tresen ---------- */
hzT1:[['','Am Tresen sitzt ein Kind auf einem zu hohen Hocker und hält einen Zettel mit beiden Händen fest.','A child is sitting at the counter on a stool that is too tall, holding a ticket with both hands.'],
  ['Tilla','Ich bin Nummer 47. Ich bin gleich dran.','I’m number 47. It’s almost my turn.'],
  ['K','Worauf wartest du?','What are you waiting for?'],
  ['Tilla','Auf Papa. Ich hatte Fieber, und dann hatte ich keins mehr. Papa stand am Bett. Er hat gelächelt und gefragt, wem das Kind gehört.','For Papa. I had a fever, and then I didn’t. Papa was standing by my bed. He smiled and asked whose child that was.'],
  ['Tilla','Er hat es hier abgegeben. Mich, meine ich. Also komme ich jeden Tag, falls er es abholt.','He left it here. Me, I mean. So I come every day, in case he picks it up.'],
  ['Lyra','Jeden Tag. Allein durchs Moor.','Every day. Through the bog. On her own.',rjHat('lyra')],
  ['Tilla','Er heißt Jorrit. Er wohnt bei der Hütte am Eingang vom Moor. Ich sag ihm immer Hallo. Er sagt immer: „Hallo, Kleine. Hast du dich verlaufen?“','His name is Jorrit. He lives near the hut in the north of the bog. I always say hello. He always says: “Hello, little one. Are you lost?”']],
hzT1b:[['Tilla','Jetzt ist gerade Nummer 47 dran. Schon den ganzen Tag. Es geht bestimmt bald los.','They’re on number 47 right now. They have been all day. I’m sure it’ll start soon.']],
hzJ1:[['','Ein Mann sitzt vor einem Stapel Torf und schnitzt. Neben ihm stehen kleine Enten aus Holz, elf Stück, alle gleich.','A man is sitting in front of a stack of peat, whittling. Next to him stand little wooden ducks, eleven of them, all alike.'],
  ['Jorrit','Ich weiß auch nicht. Abends werden die Hände unruhig. Dann mache ich eine Ente. Ich mag gar keine Enten.','I don’t know either. My hands get restless in the evening. So I make a duck. I don’t even like ducks.'],
  ['K','Kennt Ihr ein Mädchen namens Tilla?','Do you know a girl named Tilla?'],
  ['Jorrit','Die Kleine, die hier immer vorbeiläuft? Ein nettes Kind. Die Eltern sollten besser aufpassen.','The little one who’s always walking past here? A sweet child. Her parents ought to keep a better eye on her.'],
  ['','Er wischt sich über die Augen und sieht sich die nasse Hand an, als gehörte sie jemand anderem.','He wipes his eyes and looks at his wet hand as if it belonged to somebody else.'],
  ['Jorrit','Das ist der Torf. Der Rauch vom Torf.','It’s the peat. The smoke from the peat.']],
hzJ1b:[['Jorrit','Zwölf Enten jetzt. Wenn Ihr jemanden wisst, der eine will...','Twelve ducks now. If you know anybody who’d like one...']],
hzG1:[['K','Jorrits Glas. Das mit dem Mädchen darin.','Jorrit’s jar. The one with the girl in it.'],
  ['Griet','Das steht unter dem Tresen. Ich mag es nicht auf dem Regal. Da lacht den ganzen Tag jemand drin.','It’s under the counter. I don’t like it on the shelf. There’s somebody laughing in it all day long.'],
  ['Griet','Das Kind lag im Sterben. Er hatte kein Gold. Er hat gesagt: Nehmt, was am meisten wert ist. Ich habe ihn dreimal gefragt, ob er sicher ist. Dreimal, {Herr Ritter|Frau Ritterin}.','The child was dying. He had no gold. He said: take whatever is worth the most. I asked him three times if he was sure. Three times, {sir|my lady}.'],
  ['K','Und dann habt ihr es genommen.','And then you took it.'],
  ['Griet','Und dann ist das Fieber gesunken. Ja. Ausgelöst wird Gleiches mit Gleichem. Wer es haben will, gibt dafür eine Erinnerung, an der er hängt.','And then the fever broke. Yes. Like can only be redeemed with like. Whoever wants it has to give up a memory they’re fond of.']],
hzG4:[['Griet','Der Tag, an dem Euch zum ersten Mal jemand gedankt hat und Ihr rot geworden seid. Der passt. Seid Ihr sicher?','The day somebody thanked you for the first time, and you blushed. That one fits. Are you sure?'],
  ['K','Ich bin sicher.','I’m sure.'],['Griet','Seid Ihr sicher?','Are you sure?'],['K','Ja.','Yes.'],['Griet','Und noch einmal, für das Buch: Seid Ihr sicher?','And once more, for the ledger: are you sure?'],['K','Gebt dem Kind seinen Vater.','Give the child her father.'],
  ['','Es zieht, ganz kurz. Dann steht da ein zweites Glas. Kael wüsste nicht zu sagen, was darin ist. Es sieht hübsch aus.','A brief tug. Then a second jar is standing there. Kael couldn’t say what’s in it. It looks pretty.']],
hzJa:[['','Die Tür fliegt auf. Jorrit steht darin, nass bis zur Brust. Er hat den Weg nicht genommen, er ist gerade durchs Wasser gelaufen.','The door flies open. Jorrit is standing there, wet to the chest. He didn’t take the path. He walked straight through the water.'],
  ['Jorrit','Tilla. Tilla! Du sitzt da oben ohne Jacke!','Tilla. Tilla! You’re sitting up there without a jacket!'],
  ['Tilla','Siebenundvierzig! Ich bin siebenundvierzig!','Forty-seven! I’m forty-seven!'],
  ['','Der Hocker fällt um. Danach hört man lange nur den Boden knarren, weil einer ein Kind im Kreis herumträgt.','The stool topples over. After that there is only the creaking of the floor for a long time, as someone carries a child round and round.'],
  ['K','Das Licht hat sie zusammengeführt.','The Light has brought them together.',hzSi],
  ['Griet','Natürlich. Das Licht. Es hat auch gleich unterschrieben.','Of course. The Light. It even signed for it.',hzSi]],
hzG5:[['','Griet dreht sich um und sucht sehr lange einen Stift. Das Glas steht genau an der Kante.','Griet turns around and spends a very long time looking for a pen. The jar is standing right on the edge.'],
  ['','Kael steckt es ein. Es ist warm, und es kichert.','Kael slips it into a pocket. It’s warm, and it’s giggling.'],
  ['Griet','Na so was. Weg. Ich schreibe: ein Glas, Dieb bekannt. Das wird teuer für Euch, beim nächsten Mal.','Well, would you look at that. Gone. I’ll write: one jar, thief known. You’ll be paying more next time.']],
hzJ5:[['','Kael hält Jorrit das Glas hin und dreht den Deckel auf.','Kael holds the jar out to Jorrit and unscrews the lid.'],
  ['','Erst ist da nur das Kichern. Dann lässt Jorrit die Ente fallen.','At first there is only the giggling. Then Jorrit drops the duck.'],
  ['Jorrit','Für ihren Geburtstag. Die Enten. Sie wollte zwölf, weil zwölf Kinder auf eine Bank passen.','For her birthday. The ducks. She wanted twelve, because twelve children fit on one bench.'],
  ['Jorrit','Ich habe sie gefragt, ob sie sich verlaufen hat. Jeden Tag. Oh Gott. Jeden Tag.','I asked her if she was lost. Every day. Oh God. Every day.'],
  ['','Dann rennt er. Kael hat noch nie einen so großen Mann so schnell durch ein Moor rennen sehen.','Then he runs. Kael has never seen such a big man run through a bog so fast.']],
hzG5e:[['','Kael greift unter den Tresen, holt das Glas hervor und schraubt es auf. Niemand sagt etwas. Es ist ja jetzt Kaels Glas.','Kael reaches under the counter, brings out the jar and unscrews it. No one says a word. It’s Kael’s jar now, after all.']],
hzT6:[['K','Tilla. Dein Vater hat dich nicht vergessen, weil er dich nicht mochte. Er hat es getan, damit du lebst. Es ist besser so.','Tilla. Your father didn’t forget you because he didn’t like you. He did it so that you would live. It’s better this way.'],
  ['Tilla','Für wen?','Better for who?'],
  ['K','Für alle. In Aurenhall gibt es ein Haus des Lichts für Kinder ohne Eltern. Da ist es warm. Da wartet niemand.','For everyone. In Aurenhall there’s a House of Light for children without parents. It’s warm there. Nobody has to wait.'],
  ['','Tilla sieht lange auf ihren Zettel. Dann legt sie ihn auf den Tresen und streicht ihn glatt.','Tilla looks at her ticket for a long time. Then she puts it on the counter and smooths it out.'],
  ['Tilla','Dann ist jetzt jemand anders dran.','Then it’s somebody else’s turn now.'],
  ['Lyra','Kael. Sie hat doch einen Vater. Er sitzt da draußen und schnitzt Enten.','Kael. She has a father. He’s sitting out there carving ducks.',rjHat('lyra')],
  ['K','Man darf Kinder nicht mit Hoffnung quälen. Ich habe das Richtige getan.','You mustn’t torment children with hope. I did the right thing.']],
hzJ6:[['Jorrit','Die Kleine kommt gar nicht mehr vorbei. Hoffentlich ist ihr nichts passiert.','The little one doesn’t come past anymore. I hope nothing has happened to her.'],['','Neben ihm stehen jetzt zu viele Enten, um sie zu zählen. Er schnitzt die nächste.','There are too many ducks beside him now to count. He’s carving the next one.']],
hzJ4:[['Tilla','Papa hat gesagt, ich darf dir eine Ente schenken. Die hier guckt ein bisschen wie du.','Papa says I’m allowed to give you a duck. This one looks a little like you.'],['Jorrit','Ich weiß nicht, was Ihr dafür bezahlt habt. Ich will es auch nicht fragen. Danke.','I don’t know what you paid for it. I won’t ask, either. Thank you.']],
hzJ4b:[['Jorrit','Sie redet den ganzen Tag. Ich habe drei Jahre nachzuholen. Sagt mir bloß nicht, wann sie aufhören soll.','She talks all day long. I have three years to catch up on. Just don’t tell me when she ought to stop.'],['Tilla','Und dann war der Frosch AUF dem Dach!','And then the frog was ON the roof!']],
hzJ9:[['','Der Platz vor dem Torf ist leer. Ein Zettel klemmt unter einer Ente: „Bin meine Tochter suchen. Falls sie vorbeikommt: Bitte warten. Diesmal wirklich gleich.“','The place by the peat stack is empty. A note is tucked under a duck: “Gone to look for my daughter. If she comes by: please wait. I really will be right back this time.”']],

/* ---------- Die Namenlose ---------- */
hzN1:[['Griet','Seht Ihr das Glas mit dem leeren Schild? Da ist ein Name drin. Ich weiß nicht, welcher. Das ist ja das Dumme an Namen.','See the jar with the blank label? There’s a name in it. I don’t know which. That’s the silly thing about names.'],
  ['Griet','Meine Schwester. Der Orden hatte sie auf der Liste. Also hat sie ihren Namen versetzt, damit keiner sie rufen kann. Auch ich nicht mehr.','My sister. The Order had her on its list. So she pawned her name, so that nobody could call her. Me included.'],
  ['Griet','Jetzt läuft sie draußen im Moor herum und fragt jeden, wie sie heißt. Und wenn einer es nicht weiß, wird sie böse.','Now she wanders around out in the bog and asks everyone what she’s called. And when they don’t know, she gets angry.'],
  ['K','Und warum öffnet Ihr das Glas nicht einfach?','And why don’t you just open the jar?'],
  ['Griet','Ein Name geht nur zu dem, der gerufen wird. Man muss ihn kennen. Ich weiß noch: Vier Buchstaben. Einer weniger als meiner. Darauf war sie sehr stolz.','A name only goes to the one who’s being called. You have to know it. This much I remember: four letters. One fewer than mine. She was very proud of that.'],
  ['Griet','Und irgendwo im Süden des Moors stehen unsere beiden Namen an einem Pfahl. Ich habe mich nie getraut, nachzusehen, ob ihrer noch da ist.','And somewhere in the south of the bog, both our names are carved on a post. I’ve never dared to check whether hers is still there.']],
hzN1b:[['Griet','Vier Buchstaben. Einer weniger als meiner. Der Pfahl steht im Süden des Moors, sie selbst meistens gleich daneben im Schilf.','Four letters. One fewer than mine. The post is in the south of the bog, and she’s usually in the reeds close by.']],
hzNPf:[['','Ein alter Pfahl. Jemand hat mit einem Messer hineingeschnitten: „Griet und R“. Danach ist das Holz weich und schwarz.','An old post. Someone has carved into it with a knife: “Griet and R.” After that, the wood is soft and black.'],['','Daneben zwei Striche, wie Kinder sie machen, um zu sehen, wer größer ist. Es war nicht Griet.','Next to it are two lines, the kind children make to see who’s taller. It wasn’t Griet.']],
hzNo1:[['','Aus dem Schilf steht jemand auf. Hut, Mantel, Haut, alles hat dieselbe Farbe wie Regenwasser.','Somebody rises from the reeds. Hat, coat, skin, all of it the color of rainwater.'],
  ['Die Namenlose','Du. Du hast doch Augen. Wie heiße ich?','You. You have eyes. What’s my name?'],
  ['K','Das Siegel weiß nicht, was es mir zeigen soll. Es zeigt mir gar nichts.','The seal doesn’t know what to show me. It shows me nothing at all.',hzSi],
  ['Die Namenlose','Es war nach einer Blume. Im Moor wächst sie nicht. Alle haben gelacht. Ein Mädchen aus dem Schlamm und so ein Name.','It was after a flower. It doesn’t grow in the bog. Everyone laughed. A girl from the mud with a name like that.']],
hzNo2:[['Die Namenlose','Wie heiße ich?','What’s my name?']],
hzNfalsch:[['Die Namenlose','Nein. NEIN. So heißt jemand anders. So heißt immer jemand anders!','No. NO. That’s somebody else. It’s always somebody else!'],['','Ein Schrei wie kaltes Wasser. Allen klappern die Zähne.','A scream like cold water. Everyone’s teeth are chattering.']],
hzNja:[['K','Rosa.','Rosa.'],
  ['','Einen Augenblick lang passiert nichts. Dann wird ihr Mantel rot, zuerst am Saum.','For a moment, nothing happens. Then her coat turns red, starting at the hem.'],
  ['Rosa','Sag es noch mal.','Say it again.'],['K','Rosa.','Rosa.'],
  ['Rosa','Rosa. Ja. Rosa. Und der Hund hieß Knopf. Und ich bin die Größere. Weiß Griet das noch? Dass ich die Größere bin?','Rosa. Yes. Rosa. And the dog’s name was Button. And I’m the taller one. Does Griet remember? That I’m the taller one?'],
  ['K','Namen soll man nicht hergeben. Der Orden hat gute Gründe für seine Listen.','One shouldn’t give up one’s name. The Order has good reasons for its lists.',hzSi],
  ['Rosa','Und du bist der Grund, aus dem ich ihn hergegeben habe. Trotzdem danke.','And you are the reason I gave it up. Thank you all the same.',hzSi],
  ['K','Ich habe Leute erschlagen, weil ich ihre Namen nicht wissen wollte. Deinen wollte ich wissen.','I’ve struck people down because I didn’t want to know their names. I wanted to know yours.',hzOh]],
hzNkampf:[['K','Das Licht erlöst dich von dieser Frage.','The Light shall release you from that question.',hzSi],['K','Ich kann dir nicht helfen. Tut mir leid.','I can’t help you. I’m sorry.',hzOh]],
hzNtot:[['','Sie wird blasser und blasser, bis nur noch der Hut da ist, und dann auch der nicht mehr. Im Schlamm liegt ein leeres Schild an einem Band.','She grows paler and paler until only the hat is left, and then not even that. A blank tag on a ribbon is lying in the mud.'],['K','Jetzt fragt sie niemanden mehr.','Now she won’t ask anyone anymore.']],
hzNaus:[['','Kael wacht am Rand des Tümpels auf. Jemand hat allen die Stiefel ausgezogen und die Namensschilder angesehen.','Kael wakes up at the edge of the pool. Somebody has pulled off everybody’s boots and looked at the name tags.']],
hzNG2:[['Griet','Sie sitzt oben und streitet mit mir, wer größer ist. Seit zwei Stunden. Ich habe noch nie so gern verloren.','She’s upstairs arguing with me over who’s taller. It’s been two hours. I’ve never enjoyed losing so much.'],['Griet','Für Euch ist ein Pfand frei. Das nächste, das Ihr auslöst, geht auf mich.','You have one pledge on the house. The next one you redeem is on me.']],
hzNG3:[['','Kael legt das leere Schild auf den Tresen. Griet sieht es an.','Kael puts the blank tag on the counter. Griet looks at it.'],['Griet','Ach so.','Oh. I see.'],['','Sie wischt den Tresen, obwohl er sauber ist. Danach nennt sie Kael nur noch „Kundschaft“.','She wipes the counter, although it’s clean. After that, she only ever calls Kael “customer.”']],
hzRosa:[['Rosa','Rosa. Rosa, Rosa, Rosa. Ich sage es jeden Morgen, bevor ich die Augen aufmache. Griet sagt, ich soll dabei leiser sein.','Rosa. Rosa, Rosa, Rosa. I say it every morning before I open my eyes. Griet says I should be quieter about it.']],

/* ---------- Morlas Schuld ---------- */
hzM1:[['','Morla bleibt in der Tür stehen. Sie sieht als Erstes auf das Buch.','Morla stops in the doorway. The first thing she looks at is the ledger.'],
  ['Ortrud','Sieh an. Seite neunzig. Ein Feuer, das nie ausgeht, für ein Mädchen ohne Schuhe.','Well, well. Page ninety. One fire that never goes out, for a girl without shoes.'],
  ['Morla','Ich wollte wiederkommen. Es kam nur... vieles dazwischen. Zwanzig Jahre zum Beispiel.','I meant to come back. It’s just that... things came up. Twenty years, for one.'],
  ['K','Du hast deine Magie von hier?','You got your magic from here?'],
  ['Morla','Der Orden hat meine Mutter geholt. Ich wollte etwas haben, das brennt. Sie haben es mir gezeigt, und ich habe bezahlt.','The Order took my mother. I wanted something that burns. They showed me how, and I paid.'],
  ['Morla','Mit ihrer Stimme. Ich weiß noch jedes Wort, das sie gesagt hat. Jedes. Ich weiß nur nicht mehr, wie es klang.','With her voice. I still know every word she ever said. Every one. I just don’t remember how it sounded.'],
  ['Ortrud','Sie steht unten. Bei ihm. Ich kann sie nicht holen, Kind. Er gibt nichts mehr heraus, auch mir nicht.','It’s downstairs. With him. I can’t fetch it, child. He no longer gives anything back, not even to me.'],
  ['Morla','Dann hole ich sie. Ich bin nicht mehr das Mädchen ohne Schuhe.','Then I will fetch it. I’m not the girl without shoes anymore.']],
hzM0:[['Ortrud','Ihr habt Leute besiegt, die größer waren als Ihr. Ich habe da unten einen, der größer ist als dieses Haus.','You’ve beaten people bigger than yourself. I have one down there who’s bigger than this house.'],
  ['Ortrud','Aus den Pfändern, die nie einer abgeholt hat, ist etwas gewachsen. Es nennt sich der Gläubiger. Es schreibt nachts in mein Buch, und morgens schulden alle mehr.','Something has grown out of the pledges no one ever came back for. It calls itself the Creditor. It writes in my ledger at night, and in the morning everyone owes more.'],
  ['Ortrud','Es bewacht auch ein Glas, das mir auf der Seele liegt. Eine Stimme. Sie gehört einer aus der Dornenklamm, die damals keine Schuhe hatte. Morla heißt sie.','It’s also guarding a jar that weighs on my conscience. A voice. It belongs to a woman from the Thorn Gorge who had no shoes back then. Her name is Morla.'],
  ['K','Eure eigene Schuld frisst Euch auf. Das Licht würde das gerecht nennen.','You’re being eaten by your own debts. The Light would call that just.',hzSi],
  ['Ortrud','Das Licht hat hier noch nie etwas abgeholt. Die Treppe ist offen.','The Light has never collected anything here. The stairs are open.',hzSi],
  ['K','Ich sehe es mir an.','I’ll take a look.',hzOh]],
hzKeller:[['','Kaltes Wasser, knöcheltief. Dazwischen Bretter, und auf jedem Trockenen stehen Dinge: Mäntel, Wiegen, Uhren, ein Holzpferd.','Cold water, ankle-deep. There are planks across it, and on every dry spot stand things: coats, cradles, clocks, a wooden horse.'],
  ['','Überall wird geredet. Leise und höflich, wie in einem Wartezimmer.','There is talking everywhere. Quiet and polite, like in a waiting room.'],
  ['Morla','Hört nicht hin, wenn euch eine Stimme bekannt vorkommt.','If a voice sounds familiar, don’t listen.',hzMF]],
hzGl1:[['Der Gläubiger','*mit der Stimme einer alten Frau* Setzt Euch doch. Es dauert nicht mehr lange.','*in an old woman’s voice* Do sit down. It won’t be much longer.'],
  ['Der Gläubiger','*mit der Stimme eines Jungen* Holst du mich ab?','*in a boy’s voice* Are you here to pick me up?'],
  ['K','Ich hole ein Glas. Gib es heraus.','I’m here for a jar. Hand it over.'],
  ['Der Gläubiger','*mit vielen Stimmen* Der Betrag ist gestiegen. Der Betrag ist gestiegen. Der Betrag ist gestiegen.','*in many voices* The amount has gone up. The amount has gone up. The amount has gone up.'],
  ['Der Gläubiger','*mit Kaels Stimme* Ein Abend am Feuer. Ein Stück Leben. Ein Schatten. Ein Lachen. Was fehlt denn noch, {Herr Ritter|Frau Ritterin}?','*in Kael’s voice* An evening by the fire. A piece of life. A shadow. A laugh. What else is there left to give, {sir knight|my lady}?',()=>hzOffen().length>0],
  ['Morla','Das Glas auf dem Sockel. Das ist sie. Ich erkenne den Deckel, den hat sie zum Einmachen genommen.','The jar on the pedestal. That’s her. I know that lid. She used it for preserves.',hzMF]],
hzGl2:[['Der Gläubiger','*mit Kaels Stimme* Schon wieder hier. Das freut uns.','*in Kael’s voice* Back so soon. We’re so pleased.']],
hzGlAus:[['','Kael wacht oben auf den Dielen auf. Wencke hat allen Decken gebracht. Unten zählt jemand sehr zufrieden.','Kael wakes up on the floorboards upstairs. Wencke has brought blankets for everyone. Downstairs, someone is counting very contentedly.'],['Griet','Er hat Euch hochgeschickt. Er sagt, tot zahlt Ihr nichts zurück.','He sent you back up. He says you can’t pay him back if you’re dead.']],
hzGlWin:[['','Die Mäntel fallen einer nach dem anderen ins Wasser. Jeder ist leer. Zum Schluss steht nur noch das große Glas da, und dann kippt es um.','The coats drop into the water one after another. Every one of them is empty. In the end only the great jar is left standing, and then it tips over.'],
  ['','Es wird still. Zum ersten Mal hört man, dass hier unten Wasser tropft.','It grows quiet. For the first time, you can hear that water is dripping down here.'],
  ['','Ortrud kommt die Treppe herunter. Sie hat das Schuldbuch unter dem Arm und legt es auf das Pult.','Ortrud comes down the stairs. She has the ledger under her arm and lays it on the lectern.'],
  ['Ortrud','Er ist nur gewachsen, weil ich nie einen Posten gestrichen habe. Dreißig Jahre lang. Ich kann es nicht. Ich habe es versucht, die Hand macht es nicht.','He only grew because I never struck an entry. Not in thirty years. I can’t. I’ve tried, and my hand won’t do it.'],
  ['Ortrud','Entscheidet Ihr. Ihr habt ihn bezahlt.','You decide. You’re the one who paid him off.']],
hzB1:[['','Das Buch brennt grün, dann blau, dann wie ein ganz normales Buch.','The ledger burns green, then blue, then like a perfectly ordinary book.'],
  ['','Oben klirrt es. Hundert Deckel springen auf. Durch die Decke hört man Lachen, Weinen, ein Schlaflied, eine Hochzeit.','There’s a clinking upstairs. A hundred lids pop open. Through the ceiling comes laughter, weeping, a lullaby, a wedding.'],
  ['Ortrud','Meine Hände sind kalt. Sie waren seit dreißig Jahren nicht mehr kalt. ...Hedda wird sagen, sie hat es gleich gewusst.','My hands are cold. They haven’t been cold in thirty years. ...Hedda will say she knew it all along.'],
  ['K','Das Licht hat euch geheilt.','The Light has healed you.',hzSi],
  ['Ortrud','Das war Papier, {Junge|Mädchen}. Papier und ein Streichholz.','That was paper, {boy|girl}. Paper and a match.',hzSi],
  ['K','Niemand sollte so ein Buch führen. Ich weiß, wovon ich rede. Ich stehe auch in einem.','No one should keep a book like that. I know what I’m talking about. I’m in one, too.',hzOh]],
hzB1p:[['','Auch zu Kael kommt etwas zurück. Es kommt durch die Dielen, setzt sich hin, wo es immer war, und tut, als wäre nichts gewesen.','Something comes back to Kael, too. It comes through the floorboards, settles where it always used to be, and acts as if nothing had happened.']],
hzB2:[['K','Führt es weiter. Aber gebt zurück, was Ihr zurückgeben könnt. Und fangt bei Seite neunzig an.','Go on keeping it. But give back what you can. And start with page ninety.'],
  ['','Ortrud nimmt den Stift. Ihre Hand zittert. Dann macht sie einen einzigen Strich, so gerade, dass er in jede Schule gehört.','Ortrud takes the pen. Her hand is shaking. Then she draws one single line, so straight that it belongs in a schoolbook.'],
  ['Ortrud','Einer. Morgen vielleicht noch einer. Sagt Griet nichts, sie weint sonst auf die Gläser.','One. Perhaps another one tomorrow. Don’t tell Griet, or she’ll cry all over the jars.']],
hzB3:[['K','Dieses Buch ist in den falschen Händen. In meinen ist es sicher. Ich bin gerecht.','This ledger is in the wrong hands. In mine, it’s safe. I am just.'],
  ['Ortrud','Das habe ich auch gesagt. Genau hier. Mit genau diesem Gesicht.','That’s what I said, too. Right here. With exactly that face.'],
  ['','Kael schlägt das Buch auf. Vierhundert Namen. Jeder davon gehört jetzt ein wenig Kael.','Kael opens the ledger. Four hundred names. A little piece of each of them belongs to Kael now.'],
  ['K','Ich werde niemanden drängen. Ich werde nur aufpassen, dass sie es verdient haben.','I won’t press anyone. I’ll only make sure they deserve it.'],
  ['Brann','Leg es hin. Kael. Leg das Ding wieder hin.','Put it down. Kael. Put that thing down.',rjHat('brann')],
  ['','In einer Ecke des Kellers hängt sich ein leerer Mantel wieder an seinen Haken.','In a corner of the cellar, an empty coat hangs itself back on its hook.']],
hzB3p:[['','Kael blättert zu den eigenen Pfändern und streicht sie durch. Den Lohn dafür streicht Kael nicht.','Kael turns to the entries for Kael’s own pledges and crosses them out. What was received for them, Kael leaves in.']],
// Morla ist dabei
hzS_:[['','Morla nimmt das Glas vom Sockel. Sie hält es sehr lange fest, bevor sie den Deckel aufdreht. Es ist wirklich ein Einmachdeckel.','Morla takes the jar from the pedestal. She holds it for a very long time before she unscrews the lid. It really is a lid for preserves.'],
  ['','„Morla! Füße abtreten! Und iss was, du bist ja nur noch Haar!“','“Morla! Wipe your feet! And eat something, you’re nothing but hair!”'],
  ['','Es ist eine tiefe, heisere Stimme, mitten im Schimpfen. Sie sagt nichts Wichtiges. Sie sagt noch etwas über Haferbrei.','It’s a deep, husky voice, in the middle of scolding. It says nothing important. It adds something about porridge.'],
  ['Morla','Ich dachte, sie hätte eine hohe Stimme gehabt. All die Jahre. Ich habe sie mir falsch vorgesungen.','I thought she’d had a high voice. All these years. I’ve been singing her to myself all wrong.'],
  ['','Danach setzt Morla sich auf die nasse Treppe und tritt sich die Füße ab, obwohl keiner hinsieht.','Then Morla sits down on the wet stairs and wipes her feet, although nobody is looking.']],
hzS3:[['Morla','Danke. Und jetzt gib ihr das Buch zurück oder wirf es ins Feuer. Bitte.','Thank you. Now give her back the ledger, or throw it in the fire. Please.'],['K','Bei mir ist es sicher.','It’s safe with me.'],['Morla','Das glaube ich dir. Das Buch ist sicher.','I believe you. The ledger is safe.']],
hzS1:[['','Aus dem Glas auf dem Sockel kommt eine tiefe, heisere Stimme. „Morla! Füße abtreten! Und iss was, du bist ja nur noch Haar!“','A deep, husky voice comes from the jar on the pedestal. “Morla! Wipe your feet! And eat something, you’re nothing but hair!”'],
  ['Morla','...Ich dachte, sie hätte eine hohe Stimme gehabt. All die Jahre.','...I thought she’d had a high voice. All these years.'],
  ['','Sie schnippt mit den Fingern, ganz vorsichtig. Die Flamme ist noch da.','She snaps her fingers, very carefully. The flame is still there.'],
  ['Morla','Sieh an. Das Buch ist fort und das Feuer nicht. Dann habe ich es wohl selbst gelernt.','Well, look at that. The ledger’s gone and the fire isn’t. I suppose I taught it to myself, then.']],
// Morla ist nicht dabei
hzS0:[['','Auf dem Sockel steht noch das Glas mit der Stimme. Wenn man das Ohr daranhält, schimpft jemand liebevoll über schmutzige Füße.','The jar with the voice is still standing on the pedestal. If you put your ear to it, someone is scolding affectionately about dirty feet.']],
hzS0b:[['','Das Glas auf dem Sockel ist leer. Eine tiefe, heisere Stimme fliegt schimpfend an Kael vorbei, die Treppe hinauf und nach Osten, dahin, wo die Klamm liegt.','The jar on the pedestal is empty. A deep, husky voice flies past Kael, scolding, up the stairs and off to the east, toward the gorge.']],
hzSo:[['K','Das hier war im Pfandhaus. Ortrud sagt, es gehört dir.','This was in the pawnshop. Ortrud says it belongs to you.'],
  ['','Morla sagt nichts. Sie wischt den Deckel mit der Schürze ab. Dann dreht sie sich um, damit Kael ihr Gesicht nicht sieht, und macht das Glas auf.','Morla says nothing. She wipes the lid with her apron. Then she turns away, so that Kael can’t see her face, and opens the jar.'],
  ['','„Morla! Füße abtreten! Und iss was, du bist ja nur noch Haar!“','“Morla! Wipe your feet! And eat something, you’re nothing but hair!”'],
  ['Morla','Zwanzig Jahre lang habe ich mich nicht hineingetraut. Und dann kommt einer vom Orden und bringt sie mir. Setz dich. Es gibt Haferbrei. Das ist jetzt ein Befehl, von uns beiden.','For twenty years I didn’t dare go in there. And then somebody from the Order comes along and brings her to me. Sit down. There’s porridge. That’s an order now, from both of us.']],
hzSf:[['Morla','Gestern kam meine Mutter vorbei. Nur die Stimme. Sie hat mich eine halbe Stunde lang ausgeschimpft. Es war der schönste Abend seit zwanzig Jahren.','My mother came by yesterday. Only her voice. She scolded me for half an hour. It was the best evening I’ve had in twenty years.'],['Morla','Irgendwer hat im Moor ein Buch verbrannt, heißt es. Falls du den kennst: Er kriegt Haferbrei, so viel er will.','Somebody burned a book in the bog, they say. If you know who it was: they can have all the porridge they want.']],

/* ---------- Danach ---------- */
hzNb1:[['Griet','Leere Gläser, wohin man sieht. Rosa will Gurken einlegen. Ich habe mein Leben lang Schicksale geschätzt, und jetzt soll ich wissen, wie viel Dill da hineingehört.','Empty jars wherever you look. Rosa wants to pickle cucumbers. I’ve spent my life appraising people’s fates, and now I’m supposed to know how much dill goes in.',()=>hzF().hzN===2||hzF().hzN===4],
  ['Griet','Leere Gläser, wohin man sieht. Wir legen jetzt Gurken ein. Ich habe mein Leben lang Schicksale geschätzt, und jetzt soll ich wissen, wie viel Dill da hineingehört.','Empty jars wherever you look. We’re pickling cucumbers now. I’ve spent my life appraising people’s fates, and now I’m supposed to know how much dill goes in.',()=>hzF().hzN!==2&&hzF().hzN!==4]],
hzOb1:[['Ortrud','Ich habe Hedda einen Brief geschrieben. Vier Seiten. Dann habe ich drei davon weggeworfen. Auf der letzten steht: „Komm vorbei. Bring Bäume mit.“','I wrote Hedda a letter. Four pages. Then I threw three of them away. The last one says: “Come by. Bring trees.”']],
hzOb2:[['Ortrud','Sieben Striche diese Woche. Einer hat geweint, eine hat mich geohrfeigt. Beides war angemessen.','Seven lines struck this week. One of them cried, one of them slapped me. Both were appropriate.']],
hzOb3:[['Ortrud','Die Zinsen, wie befohlen. Eine Witwe wollte einen Tag länger. Ich habe gesagt, das entscheidet jetzt Ihr.','The interest, as you ordered. A widow asked for one more day. I told her that’s your decision now.'],['K','Sagt ihr, ich bin gerecht.','Tell her I am just.'],['Ortrud','Das habe ich. Sie hat trotzdem gezahlt, vorsichtshalber.','I did. She paid anyway, just to be safe.']],
hzOb3b:[['Ortrud','Heute ist nichts fällig. Morgen wieder. So ist das mit Büchern.','Nothing is due today. Tomorrow there will be. That’s how it is with ledgers.']],
hzGb3:[['Griet','{Chef|Chefin}. Was darf es sein? Ihr müsst ja nichts mehr dalassen. Ihr seid ja jetzt der, der dalassen lässt.','{Boss|Boss}. What will it be? You don’t have to leave anything here anymore. You’re the one who makes others leave things now.']]
});

/* ---------- Haus und Treppe ---------- */
async function hzHaustuer(){const f=hzF();if(!f.hzTu){f.hzTu=1;await sz('hzTuer');save()}
  if(await ask('Die Tür steht einen Spalt offen.',['Hineingehen','Draußen bleiben'])!==0)return;sfx('door');await go('pfandhaus',9,9)}
async function hzTreppe(){const f=hzF();if(!f.hzM){if(S.chap>=4&&f.hz)return Nar('Das Gitter ist zu. Ortrud hat den Schlüssel.');return sz('hzOKeller0')}sfx('door');return go('pfandkeller',8,11)}
{const alt=onEnter;onEnter=async function(){await alt();if(!S||mode!=='walk'||!hzDa())return;const f=hzF();
  if(S.map==='pfandhaus'){if(!f.hz){f.hz=1;await sz('hzAnkunft');save()}if(S.chap>=4&&!f.hzM&&has('morla')){f.hzM=1;await sz('hzM1');save()}}
  else if(S.map==='pfandkeller'&&!f.hzKe){f.hzKe=1;await sz('hzKeller');save()}
  if(f.hzV===1&&has('morla')){f.hzV=2;await sz('hzSo');await gainGear('hzstimme','Erhalten');achCheck();save()}}}

/* ---------- Handel ---------- */
const hzPreis=k=>Math.round((k==='L'?(S.flags.hzLg||500)*1.2:jeKap(300,500,800))*(S.flags.hzT===5&&hzBuch()!==3?1.5:1)/10)*10;
const hzLachgold=()=>jeKap(500,900,1500);
const HZ_ANGEBOT={A:['Ein Abend am Lagerfeuer','Die Technik „Kalte Flamme“. Die Seite im Tagebuch wird leer.'],K:['Ein Stück Lebenskraft','Mehr Angriff und Magie, ein Zehntel weniger LP.'],
  S:['Der eigene Schatten','Jäger und Gegner finden Kael seltener. Die Leute fürchten sich.'],L:['Das eigene Lachen','Viel Gold. Kaels Gesicht zeigt keine Freude mehr.']};
// Der letzte Eintrag, der nicht vom Pfandhaus handelt, verliert seinen Text
const hzLetzteSeite=()=>{const l=tbList().filter(e=>e.k!=='pfandhaus'&&e.k!==S.flags.hzSeite&&e.k!==S.flags.hzSeite2);return l.length?l[l.length-1].k:null};
async function hzVersetzen(){
  const f=hzF(),frei=hzBuch()===3;
  if(!frei&&hzOffen().length>=2)return sz('hzVoll');
  const l=HZ_PFAND.filter(k=>!f['hz'+k]),o=l.map(k=>HZ_ANGEBOT[k][0]);if(!frei&&!f.hzKi)o.push('Etwas aus der Kindheit');o.push('Doch nichts');
  if(!l.length&&o.length<2)return say('Griet','Alles, was wir nehmen, hatten wir schon einmal. Zweimal geht nicht.');
  const r=await ask(frei?'Was nimmt Kael sich?':'Was gibt Kael her?',o,'Griet');if(r<0||r===o.length-1)return;
  if(r===l.length){await sz('hzKi');f.hzKi=1;return save()}
  const k=l[r];
  if(frei){f['hz'+k]=3;if(k==='L')S.gold+=hzLachgold();sfx('lvl');await Nar(tr('Kael nimmt es sich. Bezahlen muss dafür jemand anders.'));return save()}
  await sz('hz'+k+'1');await info(`<h3>${esc(tr(HZ_ANGEBOT[k][0]))}</h3><p>${esc(tr(HZ_ANGEBOT[k][1]))}</p>`);
  if(await ask('Seid Ihr sicher?',['Ja, nehmt es','Lieber nicht'],'Griet')!==0)return;
  await sz('hz'+k+'2');f['hz'+k]=1;sfx('no');
  if(k==='A'){f.hzSeite=hzLetzteSeite();delete f.hzAn;toast('Kael kann jetzt „Kalte Flamme“')}
  else if(k==='L'){f.hzLg=hzLachgold();S.gold+=f.hzLg;toast(`+${f.hzLg} Gold`)}
  for(const m of S.party)m.hp=Math.min(m.hp,stats(m).mhp);achCheck();save()}
async function hzFreigeben(k){const f=hzF();f['hz'+k]=2;if(k==='A')delete f.hzSeite;sfx('heal');await sz('hzAus');if(k==='A'||k==='L')await sz('hzAus'+k);save()}
async function hzAusloesen(){
  const f=hzF(),l=hzOffen(),o=l.map(k=>HZ_ANGEBOT[k][0]);o.push('Zurück');
  const r=await ask('Welches Pfand will Kael auslösen?',o,'Griet');if(r<0||r===l.length)return;const k=l[r],p=hzPreis(k);
  if(f.hzN===2&&!f.hzFrei){f.hzFrei=1;return hzFreigeben(k)}
  const w=[`Bezahlen (${p} Gold)`];if(!f.hzGef)w.push('Einen Gefallen tun');w.push('Zurück');
  const q=await ask('Wie will Kael bezahlen?',w,'Griet');
  if(q===0){if(S.gold<p)return say('Griet','Dafür reicht es nicht. Anschreiben geht hier nicht. Also, geht schon. Aber Ihr wisst ja, wohin das führt.');S.gold-=p;return hzFreigeben(k)}
  if(q===1&&w.length===3){await sz('hzGef1');f.hzGef=1;f.hzGefP=k;f.hzGefN=(f.hzGefN||0)+1;save()}}
const HZ_DIEB=[[20,3],[22,12],[10,17]],hzDiebOrt=()=>HZ_DIEB[((S.flags.hzGefN||1)-1)%3];
async function hzKampf(ids,o){const r=await battle(ids,{noFlee:1,safe:1,...o});if(r==='win')return true;for(const m of S.party){const s=stats(m);m.hp=Math.max(m.hp,Math.ceil(s.mhp*.3))}return false}
async function hzDieb(){const f=hzF();await sz('hzGef2');if(!await hzKampf(jeKap(['bandit','banditin'],['bandit','banditin','bandit'],['bandit','banditin','bandit']),{})){await go('moor',4,9);await Nar('Die Räuber haben Kael an den Rand des Tümpels gelegt und zugedeckt. Fast ein wenig beleidigend.');return save()}
  f.hzGef=2;await sz('hzGef3');save()}

async function hzGriet(){
  const f=hzF(),b=hzBuch();
  if(!f.hzI){f.hzI=1;await sz('hzRegeln');save()}
  if(f.hzGef===2){await sz('hzGef4');const k=f.hzGefP;delete f.hzGef;delete f.hzGefP;if(f['hz'+k]===1)await hzFreigeben(k);return save()}
  if(f.hzN===2&&!f.hzNg){f.hzNg=1;await sz('hzNG2');await gainGear('hznadel','Erhalten');return save()}
  if(f.hzN===3&&!f.hzNg){f.hzNg=1;await sz('hzNG3');return save()}
  if(b===1)return sz('hzNb1');
  if(b===3)await sz('hzGb3');
  while(true){
    const o=[[b===3?'Sich etwas nehmen':'Etwas versetzen',hzVersetzen]];
    if(b!==3&&hzOffen().length)o.push(['Ein Pfand auslösen',hzAusloesen]);
    if(f.hzT===2||f.hzT===3)o.push(['Nach Jorrits Glas fragen',hzJorritGlas]);
    if(S.chap>=3&&!f.hzN)o.push(['„Warum ist das Schild auf dem Glas leer?“',async()=>{await sz('hzN1');f.hzN=1}]);else if(f.hzN===1)o.push(['„Was weißt du noch über deine Schwester?“',()=>sz('hzN1b')]);
    o.push(['Gehen',null]);
    const r=await ask(f.hzN===3?'Was wünscht die Kundschaft?':'Was darf es sein?',o.map(x=>x[0]),'Griet');if(r<0||!o[r][1])return;
    const fertig=await o[r][1]();save();if(fertig===1)return}}
async function hzOrtrud(){
  const f=hzF(),b=hzBuch();
  if(b===1)return sz('hzOb1');if(b===2)return sz('hzOb2');
  if(b===3){if(f.hzZ===nachtNr())return sz('hzOb3b');await sz('hzOb3');f.hzZ=nachtNr();const z=S.seal?180:140;S.gold+=z;toast(`+${z} Gold`);return save()}
  if(S.chap>=4&&!f.hzM){f.hzM=1;await sz('hzM0');return save()}
  await sz('hzO1');
  while(true){const o=[['„Du kennst Hedda?“','hzOKreis'],['„Was steht in dem Buch?“','hzOBuch'],['„Was ist im Keller?“',f.hzM?'hzOKeller1':'hzOKeller0'],['Gehen',null]],r=await ask('Was fragt Kael?',o.map(x=>x[0]),'Ortrud');if(r<0||!o[r][1])return;await sz(o[r][1])}}
async function hzWencke(){const f=hzF(),b=hzBuch();if(b===1||f.hzW)return sz('hzW3');
  if(b===3){await sz('hzWfrei');if(await waFrage('Ihr das Glas zurückgeben','Das Glas behalten')===0){await sz('hzWja');f.hzW=1;save()}else await say('Wencke','Dann bis morgen. Ich sehe morgen genauso aus.');return}
  return szReihe('hzWencke',['hzW1','hzW2'])}
const hzRitter=()=>hzBuch()===1?sz('hzRi3'):szReihe('hzRitter',['hzRi1','hzRi2']);

/* ---------- Das Mädchen am Tresen ---------- */
async function hzTilla(){const f=hzF();
  if(!f.hzT){await sz('hzT1');f.hzT=1;return save()}
  if(f.hzT===1||f.hzT===7)return sz('hzT1b');
  await sz('hzT1b');
  if(await waFrage('Nichts sagen','Ihr sagen, dass es besser so ist')!==1)return;
  await sz('hzT6');f.hzT=6;await gainGear('hzmarke','Gefunden');save()}
async function hzJorrit(){const f=hzF(),t=f.hzT||0;
  if(t===7){await sz('hzJ5');f.hzT=5;await fadeTo(1,500);await sleep(300);await fadeTo(0,500);await hzEnte();return}
  if(t===4||t===5||t===8){if(!S.gear.hzente&&!f.hzEn)return hzEnte();return sz('hzJ4b')}
  if(t===6)return sz('hzJ6');
  if(t<2&&!f.hzJ){await sz('hzJ1');f.hzJ=1;if(t===1)f.hzT=2;return save()}
  if(t===1)f.hzT=2;save();return sz('hzJ1b')}
async function hzEnte(){const f=hzF();f.hzEn=1;await sz('hzJ4');await gainGear('hzente','Erhalten');achCheck();save()}
async function hzJorritGlas(){const f=hzF();
  if(hzBuch()===3){await sz('hzG5e');await sz('hzJa');f.hzT=5;return 1}
  await sz('hzG1');f.hzT=3;
  const r=await waFrage('Mit einer eigenen Erinnerung bezahlen','Das Glas heimlich einstecken','Es stehen lassen');
  if(r===0){await sz('hzG4');f.hzSeite2=hzLetzteSeite();await sz('hzJa');f.hzT=4;achCheck();return 1}
  if(r===1){await sz('hzG5');f.hzT=7;return 1}}

/* ---------- Die Namenlose ---------- */
async function hzPfahl(){const f=hzF();await sz('hzNPf');f.hzN1=1;save()}
async function hzNamenlos(){const f=hzF();
  if(!f.hzN2){await sz('hzNo1');f.hzN2=1;save()}else await sz('hzNo2');
  const r=await waFrage('Einen Namen sagen','Sie bekämpfen','Zurückweichen');
  if(r===0){const N=['Ruth','Lilli','Rosa','Erika','Rosalinde'],q=await ask('Wie heißt sie?',N,'Die Namenlose');
    if(N[q]==='Rosa'){await sz('hzNja');f.hzN=2;await fadeTo(1,700);await sleep(300);await fadeTo(0,700);achCheck();return save()}
    await sz('hzNfalsch');sfx('no');shake(8,400);for(const m of S.party)m.hp=Math.max(1,Math.round(m.hp*.75));return save()}
  if(r!==1)return;
  await sz('hzNkampf');
  if(!await hzKampf(['hznamenlos'],{intro:'Die Namenlose schreit einen Namen, den es nicht gibt!'})){await go('moor',4,9);await sz('hzNaus');return save()}
  await sz('hzNtot');f.hzN=3;await gainGear('hzschild','Gefunden');achCheck();save()}

/* ---------- Der Gläubiger und das Schuldbuch ---------- */
async function hzGlaeubiger(){const f=hzF();if(!f.hzGs){f.hzGs=1;await sz('hzGl1');save()}else await sz('hzGl2');
  if(await ask('Der Gläubiger wartet.',['Ihn herausfordern','Zurückgehen'])!==0)return;
  if(!await hzKampf(['hzglaeubiger'],{boss:1,intro:'Der Gläubiger schlägt eine neue Seite auf!'})){await go('pfandhaus',9,8);await sz('hzGlAus');return save()}
  f.hzM=2;save();await sz('hzGlWin');await hzSchuldbuch()}
async function hzSchuldbuch(){const f=hzF();if(f.hzBuch)return Nar(f.hzBuch===1?'Ein Häufchen Asche. Sie ist noch warm.':'Das Pult ist leer.');
  const r=await ask('Vor Kael liegt das Schuldbuch.',['Es verbrennen','Es Ortrud zurückgeben','Es selbst behalten','Noch überlegen']);if(r<0||r>2)return;
  const eigene=hzOffen(),m=has('morla');
  if(r===0){await sz('hzB1');for(const k of eigene)f['hz'+k]=2;if(eigene.length){delete f.hzSeite;await sz('hzB1p')}delete f.hzSeite2;delete f.hzGef;delete f.hzGefP;
    f.hzBuch=1;f.hzT=f.hzT===6?9:f.hzT===4||f.hzT===5?f.hzT:8;if(f.hzN!==2&&f.hzN!==3)f.hzN=4;f.hzV=4;await sz(m?'hzS1':'hzS0b');if(m)await gainGear('hzstimme','Erhalten');await gainGear('hzasche','Gefunden')}
  else{await sz(r===1?'hzB2':'hzB3');f.hzBuch=r+1;
    if(r===2){for(const k of eigene)f['hz'+k]=3;delete f.hzSeite;delete f.hzGef;delete f.hzGefP;if(eigene.length)await sz('hzB3p')}
    if(m){await sz('hzS_');f.hzV=2;await gainGear('hzstimme','Erhalten');if(r===2)await sz('hzS3')}else await hzStimmeNehmen();
    await gainGear(r===1?'hzwaage':'hzbuch','Erhalten')}
  achCheck();save()}
async function hzStimmeNehmen(){const f=hzF();await sz('hzS0');
  if(await waFrage(f.morlaGone?'Das Glas mitnehmen':'Das Glas zu Morla bringen','Es stehen lassen')===0)f.hzV=1;else f.hzV=3;save()}
async function hzSockel(){const f=hzF();if(f.hzV===4||f.hzV===2||f.hzV===1)return Nar('Ein leerer Sockel. Im Staub ist noch der Ring vom Glas zu sehen.');
  if(!f.hzBuch)return Nar('Ein Glas mit einem Einmachdeckel. Solange das Schuldbuch offen ist, lässt es sich nicht anheben.');
  return hzStimmeNehmen()}

/* ---------- Was die Pfänder bewirken ---------- */
{const alt=stats;stats=function(m){const s=alt(m);if(m&&m.id==='kael'&&hzHat('K')){if(hzLast('K'))s.mhp=Math.max(1,Math.round(s.mhp*.9));s.atk=Math.round(s.atk*1.12);s.mag=Math.round(s.mag*1.12)}return s}}
// Ohne Schatten zählt nur jeder zweite bis dritte Schritt für Zufallskämpfe
{const alt=onStep;onStep=async function(){if(S&&S.steps>0&&hzHat('S')&&Math.random()<.4)S.steps--;return alt()}}
SK.hzflamme={n:'Kalte Flamme',mp:15,t:'all',el:'dunkel',d:'Eine Flamme, die nichts wärmt. Trifft alle Gegner und macht sie oft schwächer.'};
SK_ART.angriff&&SK_ART.angriff.push('hzflamme');
{const alt=skillsOf;skillsOf=function(m){const ks=alt(m);if(m&&m.id==='kael'&&!m.wolfG&&!m.vampG&&hzHat('A'))ks.push('hzflamme');return ks}}
HK_PSK.hzflamme=async function(u){const ts=aliveEn();await castP(u,'#8affc8');
  for(const t of ts){hurt(t,magi(u,t,1.4),1,{heavy:1,el:'dunkel'});if(t.hp>0&&Math.random()<.5)eBuf(t,['schwach',2])}
  await sleep(700);await uncastP(u);quiet()};
TK.hzflamme={col:'#8affc8',z:7,vor(){tkGrund('#041412',.6,2200);const ts=aliveEn();
  ts.forEach((t,i)=>{const[x,y]=eF(t),b=16+t.s*5;tkFeuer(x,y+2,b,b*2.4,1500,['#0c2c34','#2a8a7a','#8affc8','#f0fff8'],i*110);tkFeuer(x-b*.6,y+4,b*.6,b*1.5,1300,['#10242c','#2a6a7a','#8ae0ff','#ffffff'],i*110+160);tkRing(x,y,b*2,'#8affc8',900,.32,3,i*110)});
  tkBild(1900,k=>{const a=ulA(k,.2,.3);for(let i=0;i<26;i++){const q=(k*1.6+lsRnd(i,1,1031))%1,x=lsRnd(i,2,1031)*W*.62,y=150-q*110;g.globalAlpha=a*(1-q);g.fillStyle=i%3?'#8affc8':'#ffffff';g.fillRect(x+Math.sin(q*7+i)*6,y,2,2)}},{hell:1})}};
// Verkaufte Erinnerungen fehlen im Tagebuch
{const alt=tbText;tbText=function(e){const f=S.flags;return f&&e&&(e.k===f.hzSeite||e.k===f.hzSeite2)?'Diese Seite ist leer. Nur ganz unten steht in Kaels Schrift: „Nicht vergessen!“':alt(e)}}
{const alt=campTalk;campTalk=async function(){const f=S&&S.flags;if(f&&f.hzA===1&&!f.hzAn&&waNormal()&&(has('lyra')||has('brann'))){f.hzAn=1;await sz('hzFeuer');save();return}return alt()}}

// Morla in der Dornenklamm bekommt das Glas, oder die Stimme war schon von selbst bei ihr
{const alt=talkMorla;talkMorla=async function(){const f=S.flags;
  if(f.hzV===1){f.hzV=2;f.morlaMet=1;await sz('hzSo');await gainGear('hzstimme','Erhalten');achCheck();return save()}
  if(f.hzV===4&&!f.hzMb){f.hzMb=1;await sz('hzSf');save()}
  return alt()}}

/* ---------- Figuren und Dinge ---------- */
// Große Gegner stehen auf der Karte etwas kleiner, damit man sie ganz sieht
const hzKlein=(l,s)=>(x,y)=>{g.save();g.translate(x+8,y+16);g.scale(s,s);g.translate(-x-8,-y-16);fig({...LK[l],fr:Math.floor(now/500)%2},x,y-8,1,{});g.restore()};
// Das Siegel wird aus den Hexen nicht schlau: Sie flackern zwischen Schatten und Mensch
const hzFlacker=(o,n)=>Object.defineProperty(o,'shadow',{enumerable:true,configurable:true,get:()=>!!S.seal&&Math.sin(now/620+n*2.1)+Math.sin(now/173+n)>.95,set(){}});
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!hzDa())return a;
  const f=hzF(),m=S.map,b=hzBuch(),t=f.hzT||0,frei=(x,y)=>!a.some(e=>e.x===x&&e.y===y);
  const p=(id,x,y,o)=>{if(!(S.x===x&&S.y===y)&&frei(x,y))a.push({id,x,y,...o})},hexe=(id,x,y,n,o)=>{if(!(S.x===x&&S.y===y)&&frei(x,y))a.push(hzFlacker({id,x,y,...o},n))};
  if(m==='moor'){
    p('hzhaus',HZ_TUER[0],HZ_TUER[1],{prop:'hzhaus',talk:hzHaustuer});
    if(t===9)p('hzjorrit',10,2,{prop:'hzenten',v:4,talk:()=>sz('hzJ9')});
    else if(f.hz){p('hzjorrit',10,2,{look:'hzjorrit',talk:hzJorrit});if(t===4||t===5||t===8)p('hztilla',11,3,{look:'hztilla',talk:hzJorrit});else p('hzenten',11,1,{prop:'hzenten',v:t===6?4:2,talk:()=>Nar(t===6?'Holzenten. So viele, dass man sie nicht mehr zählen kann.':'Elf kleine Enten aus Holz. Alle schauen in dieselbe Richtung, zum Pfandhaus.')})}
    if(f.hzN===1){p('hzpfahl',12,18,{prop:'hzpfahl',talk:hzPfahl});p('hznamenlos',7,17,{look:'hznamenlos',bild:hzKlein('hznamenlos',.62),talk:hzNamenlos})}
    if(f.hzGef===1){const[x,y]=hzDiebOrt();p('hzdieb',x,y,{look:'bandit',shadow:!!S.seal,talk:hzDieb})}}
  else if(m==='pfandhaus'){
    p('hztheke',5,6,{prop:'hztheke',v:b===1||b===3?1:0,talk:hzOrtrud});for(let x=6;x<14;x++)p('hztheke_'+x,x,6,{prop:'tvleer',talk:x<9?hzOrtrud:hzGriet});
    hexe('hzortrud',7,5,1,{look:'hzortrud',talk:hzOrtrud});hexe('hzgriet',10,5,2,{look:'hzgriet',talk:hzGriet});
    hexe('hzwencke',3,7,3,{look:b===1||f.hzW?'hzwenckealt':'hzwencke',talk:hzWencke});p('hzspiegel',2,5,{prop:'hzspiegel',talk:()=>sz('hzSpiegel')});
    if(f.hzN===2||f.hzN===4)hexe('hzrosa',13,4,4,{look:'hzrosa',talk:()=>sz('hzRosa')});
    if(t<4||t===7)p('hztilla',9,7,{look:'hztilla',talk:hzTilla});else p('hzhocker',9,7,{prop:'hzhocker',talk:()=>Nar(t===6?'Ein hoher Hocker. Darauf liegt ein glatt gestrichener Zettel: Nummer 47.':'Ein hoher Hocker. Heute wartet hier niemand.')});
    p('hzritter',15,8,b===1?{prop:'hzhocker',talk:hzRitter}:{look:'ritter',talk:hzRitter});
    p('hztreppe',17,4,{prop:'hztreppe',v:f.hzM?1:0,talk:hzTreppe})}
  else if(m==='pfandkeller'){
    p('hzsockel',11,4,{prop:'hzsockel',v:f.hzV&&f.hzV!==3?0:1,talk:hzSockel});
    if(!(f.hzM>=2))p('hzglaeubiger',8,4,{look:'hzglaeubiger',bild:hzKlein('hzglaeubiger',.66),talk:hzGlaeubiger});
    else if(!b)p('hzpult',8,4,{prop:'hzpult',talk:hzSchuldbuch});
    else p('hzasche',8,4,{prop:'hzsockel',talk:hzSchuldbuch})}
  return a}}
osDing('hzpfahl',[2,14,20,30],(R)=>{R(5,-10,6,24,'#120c10');R(6,-9,4,22,'#5a4a38');R(6,-9,1,22,'#8a7454');for(const y of[-6,-4,-2])R(7,y,3,1,'#241a12');R(6,1,4,5,'#1c1814');R(5,-11,6,2,'#6a8a4c')},{fuss:[8,14,6]});

/* ---------- Ziele, Tagebuch, Erfolg, Gerücht ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt();if(!hzDa())return s;const f=hzF(),t=f.hzT||0,z=(k,x,map,id)=>s.push(nz(k,x,{map,id}));
  if(!f.hz){if(f.hzTu||f.hzHoer)z('hz0','Das Pfandhaus: Das schiefe Haus im Irrmoor betreten','moor','hzhaus');return s}
  if(t===1)z('hzt','Das Mädchen am Tresen: Mit Jorrit im Irrmoor sprechen','moor','hzjorrit');
  else if(t===2||t===3)z('hzt','Das Mädchen am Tresen: Griet nach Jorrits Glas fragen','pfandhaus','hzgriet');
  else if(t===7)z('hzt','Das Mädchen am Tresen: Jorrit das Glas bringen','moor','hzjorrit');
  if(f.hzN===1){if(!f.hzN1)z('hzn1','Die Namenlose: Den Pfahl im Süden des Irrmoors ansehen','moor','hzpfahl');z('hzn','Die Namenlose: Griets Schwester bei ihrem Namen rufen','moor','hznamenlos')}
  if(f.hzGef===1)z('hzg','Ein Gefallen: Den Räubern im Irrmoor die Gläser abnehmen','moor','hzdieb');else if(f.hzGef===2)z('hzg','Ein Gefallen: Griet die Gläser zurückbringen','pfandhaus','hzgriet');
  if(S.chap>=4&&!f.hzM)z('hzm',has('morla')?'Morlas Schuld: Mit Morla ins Pfandhaus gehen':'Der Gläubiger: Mit Ortrud im Pfandhaus sprechen','pfandhaus','hzortrud');
  else if(f.hzM===1)z('hzm','Der Gläubiger: Ihn im Keller des Pfandhauses stellen','pfandkeller','hzglaeubiger');
  else if(f.hzM===2&&!f.hzBuch)z('hzm','Der Gläubiger: Entscheiden, was mit dem Schuldbuch geschieht','pfandkeller','hzpult');
  if(f.hzV===1&&!f.morlaGone&&!has('morla'))z('hzv','Morlas Schuld: Morla in der Dornenklamm das Glas bringen','klamm','morla');
  return s}}
TB.push({k:'pfandhaus',w:f=>f.hz,n:'Das Pfandhaus',t:[
  'Im Irrmoor sitzen drei Hexen in einem Haus voller Gläser und kaufen Menschen Stück für Stück. Jeder unterschreibt freiwillig. Das macht es noch schlimmer. Der Orden fragt wenigstens nicht so scheinheilig.',
  'Ich denke an das Pfandhaus. „Dein Orden nimmt, ohne zu fragen.“ Ein billiger Satz. Er geht mir trotzdem nicht aus dem Kopf.',
  'Ich denke an das Pfandhaus. „Dein Orden nimmt, ohne zu fragen.“ Ein billiger Satz. Er geht mir trotzdem nicht aus dem Kopf.',
  'Sie haben jeden dreimal gefragt und jeden Namen aufgeschrieben. Mich hat nie jemand gefragt, und ich habe es nicht einmal bemerkt.']});
ACH.push({id:'pfandhaus',n:'Nichts schuldig geblieben',d:'Entscheide über das Schuldbuch, das Mädchen am Tresen und die Namenlose.',t:()=>{const f=S.flags;return!!f.hzBuch&&(f.hzT||0)>=4&&f.hzT!==7&&f.hzN>=2}});
TV_GERUECHT.unshift({id:'pfandhaus',w:()=>hzDa()&&!S.flags.hz&&(S.flags.hzHoer=1),z:['Alte Trude','Hinten im Irrmoor, im Westen, steht ein Pfandhaus. Mein Mann hat dort sein Schnarchen versetzt. Die erste Nacht war herrlich. In der zweiten bin ich dreimal aufgestanden, um zu sehen, ob er noch atmet.','There’s a pawnshop at the far end of the Misty Bog, in the west. My husband pawned his snoring there. The first night was wonderful. The second night, I got up three times to see if he was still breathing.']});
I18N_D[TV_GERUECHT[0].z[1]]=TV_GERUECHT[0].z[2];

/* ---------- Abspann ---------- */
const HZ_47=[' Auf einem Hocker am Tresen liegt noch immer Nummer 47.',' Number 47 is still lying on a stool by the counter.'];
ABS_P.hzhaus=(x,X,t)=>{const Y=ABS_BODEN;x.fillStyle='#24443f';x.fillRect(X-10,Y-3,80,5);x.fillStyle='#2e2620';for(const a of[4,24,44,58])x.fillRect(X+a,Y-14,3,13);x.fillStyle='#4a3c2e';x.beginPath();x.moveTo(X,Y-14);x.lineTo(X+3,Y-40);x.lineTo(X+61,Y-40);x.lineTo(X+62,Y-14);x.fill();x.fillStyle='#2a3a32';x.beginPath();x.moveTo(X-5,Y-38);x.lineTo(X+40,Y-68);x.lineTo(X+68,Y-38);x.fill();
  const an=hzBuch()!==1;x.fillStyle=an?'#a8ffb8':'#ffd060';x.globalAlpha=.8+.2*Math.sin(t/300);for(const a of[9,46])x.fillRect(X+a,Y-32,9,8);x.globalAlpha=1;x.fillStyle='#5a2c3a';x.fillRect(X+27,Y-32,11,18)};
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art),f=S.flags,b=hzBuch();if(!T.length||!f.hz)return T;
  const haus=[['hzhaus',30],['baum',250,{kahl:1}]];
  const t=art==='licht'?{p:haus,f:[],t:'Der Orden schickte zwanzig Ritter ins Irrmoor, um das Pfandhaus niederzubrennen. Neunzehn kamen vergnügt zurück und wussten nicht mehr, wo sie gewesen waren.'}
    :b===1?{p:haus,f:[['hzortrud',130,'idle'],['hzgriet',160,'idle',1],['hzwenckealt',190,'idle',1]],t:'Aus dem Pfandhaus wurde ein Haus mit sehr vielen Gurkengläsern. Im Herbst kam Hedda mit zwei jungen Bäumen vorbei. Ortrud hielt den Spaten falsch herum, und beide taten, als wäre nichts.'}
    :b===2?{p:haus,f:[['hzortrud',130,'idle'],['hzgriet',160,'idle',1]],t:'Ortrud strich jede Woche ein paar Posten durch. Wer etwas versetzen wollte, wurde jetzt viermal gefragt. Die meisten gingen nach dem dritten Mal nach Hause.'}
    :b===3?{p:haus,f:[['kael',130,'idle']],t:'Das Schuldbuch blieb bei Kael. {Er|Sie} drängte nie jemanden. Trotzdem gingen vierhundert Leute schneller, wenn Kael um die Ecke kam, und im Keller hing wieder ein Mantel mehr.'}
    :{p:haus,f:[],t:'Im Irrmoor brennt noch jeden Abend grünes Licht. Wer anklopft, wird dreimal gefragt, ob er sicher ist. Im Keller zählt jemand mit.'};
  if(art!=='licht'&&b!==1&&f.hzT===6)t.t+=HZ_47[0];
  T.splice(Math.max(1,T.length-1),0,{n:'Das Pfandhaus',ton:'abend',bg:['wald'],...t});return T}}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
 'Das Pfandhaus':'The Pawnshop','Keller der vergessenen Pfänder':'Cellar of Forgotten Pledges','Aus dem Keller führt nur die Treppe hinauf.':'The only way out of the cellar is up the stairs.','Räuber':'Robber',
 'Die Tür steht einen Spalt offen.':'The door is slightly ajar.','Hineingehen':'Go in','Draußen bleiben':'Stay outside','Das Gitter ist zu. Ortrud hat den Schlüssel.':'The grate is shut. Ortrud has the key.',
 'Ein Abend am Lagerfeuer':'An Evening by the Campfire','Die Technik „Kalte Flamme“. Die Seite im Tagebuch wird leer.':'The skill “Cold Flame.” A page in the journal goes blank.','Ein Stück Lebenskraft':'A Piece of Life Force','Mehr Angriff und Magie, ein Zehntel weniger LP.':'More attack and magic, a tenth less HP.',
 'Der eigene Schatten':'Your Own Shadow','Jäger und Gegner finden Kael seltener. Die Leute fürchten sich.':'Hunters and enemies find Kael less often. People are afraid.','Das eigene Lachen':'Your Own Laugh','Viel Gold. Kaels Gesicht zeigt keine Freude mehr.':'Plenty of gold. Kael’s face no longer shows joy.',
 'Etwas aus der Kindheit':'Something from childhood','Doch nichts':'Nothing after all','Alles, was wir nehmen, hatten wir schon einmal. Zweimal geht nicht.':'We’ve already had everything we take. There’s no second time.','Was nimmt Kael sich?':'What does Kael take?','Was gibt Kael her?':'What does Kael give up?',
 'Kael nimmt es sich. Bezahlen muss dafür jemand anders.':'Kael takes it. Somebody else will have to pay.','Seid Ihr sicher?':'Are you sure?','Ja, nehmt es':'Yes, take it','Lieber nicht':'Better not','Kael kann jetzt „Kalte Flamme“':'Kael has learned “Cold Flame”',
 'Zurück':'Back','Welches Pfand will Kael auslösen?':'Which pledge does Kael want to redeem?','Einen Gefallen tun':'Do a favor','Wie will Kael bezahlen?':'How does Kael want to pay?','Dafür reicht es nicht. Anschreiben geht hier nicht. Also, geht schon. Aber Ihr wisst ja, wohin das führt.':'That’s not enough. We don’t do credit. Well, we do. But you know where that leads.',
 'Die Räuber haben Kael an den Rand des Tümpels gelegt und zugedeckt. Fast ein wenig beleidigend.':'The robbers have laid Kael by the edge of the pool and tucked a blanket around everyone. It’s almost a little insulting.',
 'Sich etwas nehmen':'Take something','Etwas versetzen':'Pawn something','Ein Pfand auslösen':'Redeem a pledge','Nach Jorrits Glas fragen':'Ask about Jorrit’s jar','„Warum ist das Schild auf dem Glas leer?“':'“Why is the label on that jar blank?”','„Was weißt du noch über deine Schwester?“':'“What else do you remember about your sister?”','Was wünscht die Kundschaft?':'What would the customer like?','Was darf es sein?':'What can I do for you?',
 '„Du kennst Hedda?“':'“You know Hedda?”','„Was steht in dem Buch?“':'“What’s in the ledger?”','„Was ist im Keller?“':'“What’s in the cellar?”','Ihr das Glas zurückgeben':'Give her the jar back','Das Glas behalten':'Keep the jar','Dann bis morgen. Ich sehe morgen genauso aus.':'Until tomorrow, then. I’ll look exactly the same tomorrow.',
 'Ihr sagen, dass es besser so ist':'Tell her it’s better this way','Mit einer eigenen Erinnerung bezahlen':'Pay with a memory of your own','Das Glas heimlich einstecken':'Quietly pocket the jar','Es stehen lassen':'Leave it where it is',
 'Einen Namen sagen':'Say a name','Sie bekämpfen':'Fight her','Zurückweichen':'Back away','Wie heißt sie?':'What’s her name?','Lilli':'Lily','Rosalinde':'Rosalind','Die Namenlose schreit einen Namen, den es nicht gibt!':'The Nameless One screams a name that doesn’t exist!',
 'Der Gläubiger wartet.':'The Creditor is waiting.','Ihn herausfordern':'Challenge him','Zurückgehen':'Go back','Der Gläubiger schlägt eine neue Seite auf!':'The Creditor turns to a new page!','Ein Häufchen Asche. Sie ist noch warm.':'A little heap of ashes. They’re still warm.','Das Pult ist leer.':'The lectern is empty.',
 'Vor Kael liegt das Schuldbuch.':'The ledger lies before Kael.','Es verbrennen':'Burn it','Es Ortrud zurückgeben':'Give it back to Ortrud','Es selbst behalten':'Keep it','Noch überlegen':'Think about it','Das Glas mitnehmen':'Take the jar along','Das Glas zu Morla bringen':'Take the jar to Morla',
 'Ein leerer Sockel. Im Staub ist noch der Ring vom Glas zu sehen.':'An empty pedestal. The ring left by the jar can still be seen in the dust.','Ein Glas mit einem Einmachdeckel. Solange das Schuldbuch offen ist, lässt es sich nicht anheben.':'A jar with a lid for preserves. As long as the ledger is unsettled, it can’t be lifted.',
 'Kalte Flamme':'Cold Flame','Eine Flamme, die nichts wärmt. Trifft alle Gegner und macht sie oft schwächer.':'A flame that warms nothing. Hits all enemies and often weakens them.','Diese Seite ist leer. Nur ganz unten steht in Kaels Schrift: „Nicht vergessen!“':'This page is blank. Only at the very bottom, in Kael’s handwriting, it says: “Don’t forget!”',
 'Holzenten. So viele, dass man sie nicht mehr zählen kann.':'Wooden ducks. So many that you can’t count them anymore.','Elf kleine Enten aus Holz. Alle schauen in dieselbe Richtung, zum Pfandhaus.':'Eleven little wooden ducks. All of them are facing the same way, toward the pawnshop.',
 'Ein hoher Hocker. Darauf liegt ein glatt gestrichener Zettel: Nummer 47.':'A tall stool. On it lies a ticket, neatly smoothed out: number 47.','Ein hoher Hocker. Heute wartet hier niemand.':'A tall stool. Nobody is waiting here today.',
 'Das Pfandhaus: Das schiefe Haus im Irrmoor betreten':'The Pawnshop: Enter the crooked house in the Misty Bog','Das Mädchen am Tresen: Mit Jorrit im Irrmoor sprechen':'The Girl at the Counter: Talk to Jorrit in the Misty Bog','Das Mädchen am Tresen: Griet nach Jorrits Glas fragen':'The Girl at the Counter: Ask Griet about Jorrit’s jar','Das Mädchen am Tresen: Jorrit das Glas bringen':'The Girl at the Counter: Take the jar to Jorrit',
 'Die Namenlose: Den Pfahl im Süden des Irrmoors ansehen':'The Nameless One: Look at the post in the south of the Misty Bog','Die Namenlose: Griets Schwester bei ihrem Namen rufen':'The Nameless One: Call Griet’s sister by her name','Ein Gefallen: Den Räubern im Irrmoor die Gläser abnehmen':'A Favor: Take the jars from the robbers in the Misty Bog','Ein Gefallen: Griet die Gläser zurückbringen':'A Favor: Bring the jars back to Griet',
 'Morlas Schuld: Mit Morla ins Pfandhaus gehen':'Morla’s Debt: Go to the pawnshop with Morla','Der Gläubiger: Mit Ortrud im Pfandhaus sprechen':'The Creditor: Talk to Ortrud in the pawnshop','Der Gläubiger: Ihn im Keller des Pfandhauses stellen':'The Creditor: Confront him in the pawnshop’s cellar','Der Gläubiger: Entscheiden, was mit dem Schuldbuch geschieht':'The Creditor: Decide what happens to the ledger','Morlas Schuld: Morla in der Dornenklamm das Glas bringen':'Morla’s Debt: Take the jar to Morla in the Thorn Gorge',
 'Im Irrmoor sitzen drei Hexen in einem Haus voller Gläser und kaufen Menschen Stück für Stück. Jeder unterschreibt freiwillig. Das macht es noch schlimmer. Der Orden fragt wenigstens nicht so scheinheilig.':'Three witches are sitting in a house full of jars in the Misty Bog, buying people piece by piece. Everyone signs of their own free will. That makes it even worse. At least the Order doesn’t put on such a show of asking.',
 'Ich denke an das Pfandhaus. „Dein Orden nimmt, ohne zu fragen.“ Ein billiger Satz. Er geht mir trotzdem nicht aus dem Kopf.':'I keep thinking about the pawnshop. “Your Order takes without asking.” A cheap line. And yet I can’t get it out of my head.',
 'Sie haben jeden dreimal gefragt und jeden Namen aufgeschrieben. Mich hat nie jemand gefragt, und ich habe es nicht einmal bemerkt.':'They asked everyone three times and wrote down every name. Nobody ever asked me, and I didn’t even notice.',
 'Nichts schuldig geblieben':'All Debts Settled','Entscheide über das Schuldbuch, das Mädchen am Tresen und die Namenlose.':'Decide the fate of the ledger, the girl at the counter and the Nameless One.',
 'Der Orden schickte zwanzig Ritter ins Irrmoor, um das Pfandhaus niederzubrennen. Neunzehn kamen vergnügt zurück und wussten nicht mehr, wo sie gewesen waren.':'The Order sent twenty knights into the Misty Bog to burn down the pawnshop. Nineteen came back in high spirits and couldn’t remember where they had been.',
 'Aus dem Pfandhaus wurde ein Haus mit sehr vielen Gurkengläsern. Im Herbst kam Hedda mit zwei jungen Bäumen vorbei. Ortrud hielt den Spaten falsch herum, und beide taten, als wäre nichts.':'The pawnshop became a house with a great many jars of pickles. In the autumn, Hedda came by with two young trees. Ortrud held the spade the wrong way round, and they both pretended not to notice.',
 'Ortrud strich jede Woche ein paar Posten durch. Wer etwas versetzen wollte, wurde jetzt viermal gefragt. Die meisten gingen nach dem dritten Mal nach Hause.':'Ortrud struck a few entries every week. Anyone who wanted to pawn something was now asked four times. Most of them went home after the third.',
 'Das Schuldbuch blieb bei Kael. {Er|Sie} drängte nie jemanden. Trotzdem gingen vierhundert Leute schneller, wenn Kael um die Ecke kam, und im Keller hing wieder ein Mantel mehr.':'The ledger stayed with Kael, who never pressed anyone. And yet four hundred people walked faster whenever Kael came around the corner, and one more coat was hanging in the cellar.',
 'Im Irrmoor brennt noch jeden Abend grünes Licht. Wer anklopft, wird dreimal gefragt, ob er sicher ist. Im Keller zählt jemand mit.':'Green light still burns in the Misty Bog every evening. Anyone who knocks is asked three times if they are sure. Down in the cellar, somebody is keeping count.'
});
for(const a of['Ortrud strich','Das Schuldbuch blieb','Im Irrmoor brennt noch']){const k=Object.keys(I18N_D).find(x=>x.startsWith(a));I18N_D[k+HZ_47[0]]=I18N_D[k]+HZ_47[1]}
fRegel('Bezahlen ({0} Gold)','Pay ({0} gold)');
