// Sunseal · Die Sonnenseite, zweiter Teil: die Aufgaben für Haus Rosenau („Das letzte Fenster“) und Haus Goldacker („Der fehlende Becher“)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach sonnenseite.js, vor start.js).
/* Beide Aufgaben sind freiwillig, offen wie der ganze Bezirk (ssZu in sonnenseite.js). Karten, Möbel und Figuren stehen in sonnenseitebild.js.
   Alles steht in S.flags:
   ssR     Rosenau: 1 Meister Hieronymus braucht Glas, 2 Fenster fertig, 9 nach dem Siegelfall entschieden
   ssRb, ssRg, ssRs  blaues, goldenes, schwarzes Glas gefunden       ssRw  wie oft Kael beim Erzählen genau war (0 bis 3)
   ssFenster  1 die Wahrheit gesagt (neues Bild), 2 eingeschlagen    ssRneu  das neue Bild ist fertig
   ssG     Goldacker: 1 Spuren suchen, 9 fertig     ssGs, ssGf, ssGb  Spuren: Schrank, Graf Ferdinand, Waschfrau Burga     ssGm  Minna schon gesprochen
   ssBecher   1 Minna hat den Becher behalten, 2 Kael hat ihn zurückgebracht
   ssNamen    1 Kael hat die Gravuren vorgelesen und Minna kennt sie auswendig, 2 nur Kael hat sie gelesen
   Mit Siegel sieht Kael auf dem Becher nur ein Muster. Das ist der Kern der Aufgabe: Minna kann nicht lesen und fragt danach.
   Für Kapitel 8: ssFenster 1 = Adelheid steht zu Kael, ssNamen 1 = Minna kann bezeugen, wem das Silber gehört hat */

/* ---------- Belohnungen ---------- */
EQ.sshutnadel={n:'Adelheids Hutnadel',s:'r',who:FQ_ALLE,atk:4,spd:3};
EQ.sshimmel={n:'Splitter vom Himmel',s:'r',who:FQ_ALLE,def:4,mag:6};
EQ.ssgans={n:'Gänsefeder am Band',s:'r',who:FQ_ALLE,def:3,spd:5};
for(const k of['sshutnadel','sshimmel','ssgans'])RZ_NO.add(k);

/* ---------- Texte: Haus Rosenau ---------- */
szNeu({
 ssAd1:[['Lady Adelheid','Nicht bewegen! Genau so. Das Kinn etwas... nein, das ist Euer Kinn, das bleibt.','Don’t move! Just like that. The chin a little... no, that’s simply your chin, it can stay.'],
  ['Lady Adelheid','{Der Held|Die Heldin} von Weidenau in meinem Salon, und ich trage den Dienstagshut. Eusebius! Den Hut für Helden!','The hero of Weidenau in my drawing room, and I’m wearing my Tuesday hat. Eusebius! The hat for heroes!'],
  ['Lady Adelheid','Im Schloss zeigt jedes Fenster den Sieg eines Königs. Nur eines ist leer, und das ist für Euch. Ich bezahle es. Ich bezahle so gern etwas, bei dem gesiegt wurde.','In the castle, every window shows a king’s victory. Only one is empty, and that one is for you. I’m paying for it. I do so love paying for things where somebody won.']],
 ssHi1:[['Meister Hieronymus','Hieronymus, Glasmaler. Ich male seit dreißig Jahren Siege. Dabei war ich bei keinem. Deshalb sehen sie auch alle gleich aus.','Hieronymus, glass painter. I’ve been painting victories for thirty years. I wasn’t there for any of them. That’s why they all look the same.'],
  ['Meister Hieronymus','Ich brauche drei Gläser, die ich nicht selbst brennen kann. Und danach jemanden, der mir erzählt, wie es war.','I need three kinds of glass that I can’t fire myself. And then somebody to tell me what it was like.']],
 ssHiJa:[['Meister Hieronymus','Blau für den Himmel. Das beste schleift das Meer: Am Strand der Möwenbucht liegt manchmal welches.','Blue for the sky. The sea grinds the best of it: sometimes there’s a piece on the beach at Gull Bay.'],
  ['Meister Hieronymus','Gold für Euch. Ein Blatt von einer Goldlinde genügt. Fragt aber den Gärtner. Er zählt.','Gold for you. One leaf from a golden linden will do. But ask the gardener. He counts them.'],
  ['Meister Hieronymus','Und Schwarz für die Schatten. So ein Schwarz brennt kein Ofen. Das gibt es nur in Kessel, in der Asche.','And black for the shadows. No kiln burns a black like that. You only find it in Kessel, in the ash.'],
  ['Lady Adelheid','Wie schaurig! Bringt ruhig etwas mehr mit.','How deliciously ghastly! Do bring a little extra.']],
 ssHiNein:[['Lady Adelheid','Bescheiden ist {er|sie} auch noch! Hieronymus, malt das hinein.','And modest, too! Hieronymus, put that in the picture.'],['Meister Hieronymus','Bescheidenheit braucht sehr viel Glas, Herrin.','Modesty takes a great deal of glass, my lady.']],
 ssHiFehlt:[['Meister Hieronymus','Das Meer, der Gärtner, die Asche. Klingt wie ein Gebet, ist aber eine Einkaufsliste.','The sea, the gardener, the ash. Sounds like a prayer, but it’s a shopping list.']],
 ssAdFehlt:[['Lady Adelheid','Ich habe schon zur Enthüllung eingeladen. Alle kommen! Auch die, die ich nicht eingeladen habe.','I’ve already sent out invitations to the unveiling. Everyone’s coming! Even the ones I didn’t invite.']],
 ssBlau:[['','Zwischen den Muscheln liegt ein Stück blaues Glas, vom Meer rund geschliffen. Hält man es hoch, ist der ganze Strand Himmel.','A piece of blue glass lies among the shells, ground smooth by the sea. Hold it up, and the whole beach turns to sky.']],
 ssSchwarz:[['','Schwarzes Glas in der Asche, schwer und glatt. In der Mitte sind ein paar Kratzer. Kael steckt es ein.','Black glass in the ash, heavy and smooth. There are a few scratches in the middle. Kael pockets it.']],
 ssGoldFl:[['Gärtner Florin','Ein Blatt? Für ein Fenster? Wisst Ihr, wie ich danach dastehe?','A leaf? For a window? Do you know what that would do to me?'],
  ['K','Mit einem Blatt weniger.','Leave you one leaf short?'],
  ['Gärtner Florin','Mit vierhundertzehn! ...Hier. Nehmt das vom letzten Mittwoch. Es ist mir in den Tee gefallen, und seitdem klebt es nicht mehr richtig.','At four hundred and ten! ...Here. Take the one from last Wednesday. It fell into my tea, and it hasn’t stuck properly since.']],
 ssPose1:[['','Meister Hieronymus legt die drei Gläser nebeneinander. Das schwarze legt er zuletzt hin, und er sieht es am längsten an.','Master Hieronymus lays the three pieces of glass side by side. He puts the black one down last, and it’s the one he looks at longest.'],
  ['Lady Adelheid','Jetzt die Pose! {Das Schwert|Die Sense} höher. Noch höher. Und seht dabei gütig aus!','Now for the pose! Weapon higher. Higher still. And look kind while you’re at it!'],
  ['Meister Hieronymus','Gütig und mit {erhobenem Schwert|erhobener Sense}. Das wollen sie alle.','Kind, with a raised weapon. They all want that.'],
  ['Meister Hieronymus','Erzählt mir lieber, wie es war. Die Schatten zuerst. Wie sahen sie aus?','I’d rather you told me what it was like. The shadows first. What did they look like?']],
 ssP1a:[['Meister Hieronymus','Groß, rote Augen. Gut. Das kann ich im Schlaf.','Big, red eyes. Fine. I can do that in my sleep.']],
 ssP1b:[['K','Manche waren klein. Ungefähr... so.','Some of them were small. About... so.'],['','Kaels Hand bleibt neben dem Tisch in der Luft stehen. Der Glasmaler sieht erst die Hand an, dann Kael.','Kael’s hand hovers in the air beside the table. The glass painter looks at the hand first, then at Kael.'],['Lady Adelheid','Zwergschatten! Wie putzig!','Dwarf shadows! How adorable!']],
 ssP2:[['Meister Hieronymus','Und was haben sie getan?','And what were they doing?']],
 ssP2a:[['Lady Adelheid','Angegriffen! Natürlich! Hieronymus, mehr Krallen!','Attacking! Of course! Hieronymus, more claws!']],
 ssP2b:[['K','Gelaufen. Die meisten sind gelaufen.','Running. Most of them were running.'],['Meister Hieronymus','Auf Euch zu?','Toward you?'],['K','...Nein.','...No.'],['Meister Hieronymus','Das kann ich nicht malen. Dann sieht man sie ja nur von hinten.','I can’t paint that. You’d only see their backs.']],
 ssP3:[['Meister Hieronymus','Und Ihr? Woran habt Ihr gedacht, als es vorbei war?','And you? What was on your mind when it was over?']],
 ssP3a:[['Lady Adelheid','An den Sieg! Schreibt das unten drauf. In Gold!','Victory! Write that along the bottom. In gold!']],
 ssP3b:[['K','Dass es so still war. Und dass auf einem Tisch noch Suppe stand.','How quiet it was. And that there was still soup on one of the tables.'],['','Meister Hieronymus hat aufgehört zu zeichnen.','Master Hieronymus has stopped drawing.'],['Lady Adelheid','Suppe geht nicht. Suppe glänzt so schlecht.','Soup won’t do. Soup never sparkles.']],
 ssBild0:[['','Drei Tage lang riecht das Haus nach heißem Blei. Dann steht Kael in Gold vor einem blauen Himmel, und um Kael herum stürzen die Schatten.','For three days the house smells of hot lead. Then there stands Kael, in gold before a blue sky, with shadows tumbling down on every side.'],
  ['','Ganz unten in der Ecke ist einer der Schatten nur eine Hand hoch. „Ein Rest“, sagt Meister Hieronymus. „Er hat genau noch hineingepasst.“','At the very bottom, in the corner, one of the shadows is only a hand high. “A leftover,” says Master Hieronymus. “It just happened to fit.”',()=>S.flags.ssRw>=2],
  ['Lady Adelheid','Göttlich! Man hört sie förmlich schreien!','Divine! You can practically hear them scream!'],['K','...Ja.','...Yes.'],
  ['Lady Adelheid','Das ist für Euch. Die Nadel vom Hut für Helden. Den Hut selbst brauche ich noch.','This is for you. The pin from my hat for heroes. I still need the hat itself.']],
 ssAd2:[['Lady Adelheid','Nächsten Monat kommt es ins Schloss. Ich sitze jeden Abend davor und siege ein bisschen mit.','It goes to the castle next month. I sit in front of it every evening and win a little myself.']],
 ssAd2b:[['Lady Adelheid','Haben die Schatten eigentlich Namen? Dann könnte man sie darunterschreiben. ...Nein? Schade. Es wäre so gründlich.','Do the shadows have names, by the way? One could write them underneath. ...No? Pity. It would be so thorough.']],
 ssHi2:[['Meister Hieronymus','Seht nicht zu lange hin. Bei Glas sieht man irgendwann das, was dahinter ist.','Don’t look at it too long. With glass, sooner or later you see what’s behind it.']],
 // --- nach dem Siegelfall ---
 ssAdW:[['','Kein Hut, kein Puder. Lady Adelheid steht allein vor dem Fenster und dreht sich nicht um.','No hat, no powder. Lady Adelheid stands alone in front of the window and doesn’t turn around.'],
  ['Lady Adelheid','Niemand hat es abgeholt. Alle haben gerade anderes zu tun.','No one has come to collect it. Everyone has other things to do just now.'],
  ['','Kael in Gold, ringsum die Schatten. Kael hat dieses Bild selbst erzählt.','Kael in gold, shadows all around. Kael told them this picture {himself|herself}.',()=>S.flags.ssR===2],
  ['','Kael in Gold, ringsum die Schatten. So haben es die Herolde erzählt. Kael hat nie jemand gefragt.','Kael in gold, shadows all around. That’s how the heralds told it. No one ever asked Kael.',()=>S.flags.ssR!==2],
  ['','Gegen das Licht ist das Schwarz gar nicht schwarz. Es ist braun wie Rauch. In einer Scherbe sitzt ein kleiner Stern, schief eingeritzt, auf der Höhe einer Kinderhand.','Against the light, the black isn’t black at all. It’s brown, like smoke. There’s a small star in one of the pieces, scratched in crookedly, at the height of a child’s hand.'],
  ['Lady Adelheid','Hieronymus ritzt keine Sterne. Ich habe ihn gefragt, woher das Glas kommt. Er sagte: aus einem Fenster.','Hieronymus doesn’t scratch stars. I asked him where the glass came from. He said: from a window.'],
  ['Lady Adelheid','Ich habe damals gesagt, man rieche den Rauch noch an Euch. Ich fand es aufregend.','I said back then that one could still smell the smoke on you. I found it thrilling.'],
  ['Lady Adelheid','War es so?','Was it like this?']],
 ssWahr:[['K','Nein. Da waren keine Schatten. Da war ein Hirte. Er hieß Jorin, und an seinem Stab hing ein Glöckchen.','No. There were no shadows. There was a shepherd. His name was Jorin, and there was a little bell on his crook.'],
  ['K','Und die Kleinen waren Kinder.','And the small ones were children.'],
  ['','Lady Adelheid setzt sich. Sie setzt sich auf einen Hut und merkt es nicht.','Lady Adelheid sits down. She sits on a hat and doesn’t notice.'],
  ['Lady Adelheid','Hieronymus. Nehmt es auseinander. Und dann macht es richtig.','Hieronymus. Take it apart. And then do it properly.'],
  ['Meister Hieronymus','Das dauert. Und wer bezahlt das?','That will take a while. And who’s going to pay for it?'],
  ['Lady Adelheid','Ich verkaufe die Hüte.','I’ll sell the hats.'],['Meister Hieronymus','Alle?','All of them?'],
  ['Lady Adelheid','Den vom Donnerstag behalte ich. Den trage ich, wenn es fertig ist.','I’m keeping Thursday’s. I’ll wear it when it’s finished.'],
  ['','Bis in den Abend sagt Kael dem Glasmaler, wer wo gestanden hat. Der zeichnet und fragt nur ab und zu nach einer Haarfarbe.','Until evening, Kael tells the glass painter who stood where. He draws, and only asks about the color of someone’s hair now and then.'],
  ['Meister Hieronymus','Das Stück mit dem Stern setze ich in ein Haus. Da war es vorher auch.','I’ll set the piece with the star in a house. That’s where it was before.'],
  ['Lady Adelheid','Nehmt das. Es ist vom Rand. Der Himmel hat wenigstens gestimmt.','Take this. It’s from the edge. The sky, at least, was right.']],
 ssSchlag:[['','Kael nimmt den schweren Kerzenleuchter vom Werktisch.','Kael picks up the heavy candlestick from the workbench.'],
  ['','Es ist nicht einmal laut. Das Blei hält die Scherben noch einen Augenblick fest, als müsste es überlegen. Dann kommt alles herunter.','It isn’t even loud. The lead holds on to the pieces for a moment, as if it had to think about it. Then everything comes down.'],
  ['K','So war es.','That’s what it was like.'],
  ['','Lady Adelheid kniet sich in ihrem besten Kleid auf den Boden und liest die Scherben auf. Eine nach der anderen, die schwarzen zuerst.','Lady Adelheid kneels on the floor in her best dress and gathers up the pieces. One by one, the black ones first.'],
  ['Lady Adelheid','Ich hätte ja fragen können. Ich frage Leute den ganzen Tag, was sie von meinem Hut halten.','I could have asked, you know. I spend all day asking people what they think of my hat.'],
  ['Lady Adelheid','Hier, das blaue. Der Himmel kann nichts dafür. Und jetzt geht bitte. Ich glaube, ich werde eine Weile niemanden empfangen.','Here, the blue one. It isn’t the sky’s fault. And now please go. I don’t think I’ll be receiving visitors for a while.']],
 ssAdW1:[['Lady Adelheid','Er zeichnet schon das vierte Gesicht. Ich habe nicht gewusst, dass man für ein einziges Gesicht so lange braucht.','He’s already on the fourth face. I had no idea a single face could take so long.',()=>!S.flags.ssRneu],
  ['Lady Adelheid','Das Schloss will es nicht haben. „Zu viele Leute darauf“, stand in dem Brief. Jetzt steht es hier, und abends stelle ich eine Lampe dahinter. Dann sieht man es von der Straße.','The castle doesn’t want it. “Too many people in it,” the letter said. So it stays here, and in the evening I put a lamp behind it. That way you can see it from the street.',()=>!!S.flags.ssRneu]],
 ssAdW1b:[['Lady Adelheid','Eusebius hat gestern geweint. Er sagt, es war der Bleistaub. Wir haben uns auf Bleistaub geeinigt.','Eusebius cried yesterday. He says it was the lead dust. We’ve agreed on lead dust.']],
 ssHiW:[['Meister Hieronymus','Dreißig Jahre lang habe ich Siege gemalt. Das hier ist das erste Bild, auf dem jemand wohnt.','I painted victories for thirty years. This is the first picture that has anyone living in it.',()=>S.flags.ssFenster===1],
  ['Meister Hieronymus','Sie hat jede Scherbe aufgehoben und in Seidenpapier gewickelt. Ich glaube, sie sucht noch die mit dem Stern.','She picked up every piece and wrapped it in tissue paper. I think she’s still looking for the one with the star.',()=>S.flags.ssFenster===2],
  ['Meister Hieronymus','Redet mit ihr. Ich habe es versucht. Aber ich bin nur der, der es gemalt hat.','Talk to her. I’ve tried. But I’m only the one who painted it.',()=>!S.flags.ssFenster]],
 ssEus1:[['Diener Eusebius','Die Lady hat elf Hüte verkauft und keinen vermisst. Ich habe ihr heute die Tür aufgehalten, und sie hat meinen Namen gesagt. Nach dreißig Jahren stimmt er sogar.','My lady has sold eleven hats and hasn’t missed a single one. I held the door for her today, and she said my name. After thirty years, she even got it right.']],
 ssEus2:[['Diener Eusebius','Die Lady empfängt nicht. Sie sitzt oben bei den Scherben und versucht, sie wieder zusammenzulegen. Es wird jedes Mal etwas anderes.','My lady isn’t receiving visitors. She’s upstairs with the pieces, trying to fit them back together. It turns into something different every time.']],
 // --- Möbel ---
 ssRb0:[['','Ein großer Holzrahmen mit blassem Glas. Mit Kreide ist schon jemand in Siegerpose vorgezeichnet. Das Kinn wurde dreimal verbessert.','A large wooden frame filled with pale glass. Someone in a victory pose has already been chalked in. The chin has been corrected three times.']],
 ssRb1:[['','Kael in Gold. Das Bild lächelt. Kael kann sich nicht erinnern, gelächelt zu haben.','Kael in gold. The picture is smiling. Kael can’t remember smiling.']],
 ssRb2:[['','Je länger man hinsieht, desto weniger sieht man das Gold.','The longer you look, the less you see the gold.']],
 ssRb3:[['','Kreidestriche auf leerem Glas. Es sind Umrisse von Leuten, die nebeneinanderstehen. Ganz ruhig, wie für ein Bild.','Chalk lines on empty glass. They are the outlines of people standing side by side. Quite calmly, as if posing for a picture.']],
 ssRb4:[['','Sechs Menschen vor einem Haus. Einer hat einen Stab mit einem Glöckchen. Im Fenster des Hauses sitzt ein Stern, und das Licht fällt genau hindurch.','Six people in front of a house. One of them has a crook with a little bell. There’s a star in the window of the house, and the light falls right through it.']],
 ssRb5:[['','Ein leerer Rahmen. Am Rand steckt noch etwas Himmel.','An empty frame. A bit of sky is still stuck along the edge.']],
 ssHuete:[['','Hüte. Auf dem obersten sitzt ein Vogel. Er ist aus Seide, sieht aber beleidigt aus.','Hats. There’s a bird on the topmost one. It’s made of silk, but it looks offended.']]
});

/* ---------- Texte: Haus Goldacker ---------- */
szNeu({
 ssGoAn:[['','Am Türklopfer hängt ein Schild: „Bittsteller hinten. Pächter nächste Woche.“ Von drinnen hört man jemanden bis elf zählen, sehr laut und immer wieder.','A sign hangs from the door knocker: “Petitioners at the back. Tenants next week.” Inside, someone is counting to eleven, very loudly, over and over.',ssMit],
  ['','Das Schild am Türklopfer ist abgenommen. Drinnen stehen Truhen, und alle Türen sind offen.','The sign on the door knocker has been taken down. Inside there are trunks everywhere, and all the doors stand open.',ssOhne]],
 ssGo1:[['Gräfin Adelgund','Elf! Es sind elf! Gestern waren es zwölf, und zwölf ist ein Dutzend, und elf ist ein Skandal!','Eleven! There are eleven! Yesterday there were twelve, and twelve is a dozen, and eleven is a scandal!'],
  ['K','Elf was?','Eleven what?'],
  ['Gräfin Adelgund','Silberbecher! Vom König, frisch aus den Grenzlanden. Am Samstag kommt die Herzogin, und wir sind zu zwölft. Soll sie aus der Hand trinken?','Silver cups! From the King, fresh from the borderlands. The duchess is coming on Saturday, and there will be twelve of us. Is she to drink from her hands?'],
  ['Gräfin Adelgund','Ihr habt doch Augen für Gesindel. Findet mir den Dieb. Und den Becher. Vor allem den Becher.','You have an eye for riffraff, don’t you? Find me the thief. And the cup. Mainly the cup.']],
 ssGoJa:[['Gräfin Adelgund','Seht Euch den Schrank an, fragt meinen Mann, und fragt hinten bei den Waschweibern. Die wissen immer alles. Es ist unerträglich.','Look at the cabinet, ask my husband, and ask the washerwomen out back. They always know everything. It’s insufferable.']],
 ssGoNein:[['Gräfin Adelgund','Keine Zeit? Ihr habt eine ganze Grenze gesäubert, und für einen Schrank habt Ihr keine Zeit?','No time? You cleaned up an entire border, and you have no time for one cabinet?']],
 ssGoWarte:[['Gräfin Adelgund','Und? Zwölf? ...Dann steht hier nicht herum. Von Euch werden es auch nicht mehr.','Well? Twelve? ...Then don’t just stand there. You won’t make a dozen.']],
 ssGoSchrank:[['','Elf Becher, blank geputzt. Das Schloss ist heil. Wer hier etwas herausgenommen hat, hatte den Schlüssel. Oder das Putztuch.','Eleven cups, polished to a shine. The lock is undamaged. Whoever took something out of here had the key. Or the polishing cloth.'],
  ['','Der leere Platz ist sauberer als alle anderen. Dort hat jemand besonders oft gewischt.','The empty spot is cleaner than all the others. Somebody has wiped it far more often than the rest.']],
 ssGoFerd:[['Graf Ferdinand','Ich war es nicht. Ich war in der Kutsche. Ich bin immer in der Kutsche, ich sitze nur gerade nicht darin.','It wasn’t me. I was in the coach. I’m always in the coach, I just don’t happen to be sitting in it right now.'],
  ['K','Ist Euch etwas aufgefallen?','Did you notice anything?'],
  ['Graf Ferdinand','Nachts brennt Licht in der Küche. Ich dachte, das Mädchen isst heimlich. Aber sie redet. Ganz leise. Mit wem redet man denn in einer leeren Küche?','There’s a light in the kitchen at night. I thought the girl was sneaking food. But she’s talking. Very quietly. Who does one talk to in an empty kitchen?']],
 ssGoFerd2:[['Graf Ferdinand','Man hat uns zwei Höfe gegeben. Ich habe gefragt, ob die Leute mit drin sind. Man hat gelacht. Dann habe ich auch gelacht. Es war ja offenbar ein Witz.','They gave us two farms. I asked if the people came with them. They laughed. So I laughed as well. Apparently, it was a joke.']],
 ssGoBurga:[['Waschfrau Burga','Bei Goldacker fehlt ein Becher. Da fehlen auch zwei Monatslöhne, aber dafür schickt keiner {einen Ritter|eine Ritterin}.','There’s a cup missing at Goldacker. There are two months’ wages missing there, too, but nobody sends a knight for that.'],
  ['K','Wer putzt dort das Silber?','Who polishes the silver there?'],
  ['Waschfrau Burga','...Minna. Sechzehn. Aus Weidenau, seit zwei Jahren in Stellung. Letzte Woche wollte sie von mir wissen, wie man eine Delle poliert, ohne dass sie weggeht.','...Minna. Sixteen. From Weidenau, in service here for two years. Last week she wanted to know how you polish a dent without it going away.'],
  ['Waschfrau Burga','Ohne dass sie weggeht, {gnädiger Herr|gnädige Frau}. Denkt einmal darüber nach, bevor Ihr hineingeht.','Without it going away, {sir|my lady}. Think about that for a moment before you go in.']],
 ssMi0:[['Minna','Vorsicht, die Pfannen sind heiß. Alles hier ist heiß oder teuer.','Careful, the pans are hot. Everything in here is either hot or expensive.']],
 ssMi1:[['','Das Mädchen am Herd sieht Kael kommen und stellt sich vor das Mehlfass. Es ist ein sehr kleines Mädchen und ein sehr großes Fass.','The girl at the stove sees Kael coming and steps in front of the flour barrel. She’s a very small girl, and it’s a very large barrel.'],
  ['Minna','Ihr kommt wegen dem Becher.','You’re here about the cup.'],['K','Ja.','Yes.'],
  ['','Sie greift bis zur Schulter ins Mehl und holt ihn heraus. Sie wischt ihn an der Schürze ab, bevor sie ihn herzeigt.','She reaches into the flour up to her shoulder and pulls it out. She wipes it on her apron before she shows it.'],
  ['Minna','Ich habe ihn nicht gestohlen. Es ist meiner. Der stand bei meiner Großmutter auf dem Kaminsims, in Weidenau. Und am Montag stand er hier im Schrank.','I didn’t steal it. It’s mine. It used to stand on my grandmother’s mantelpiece, in Weidenau. And on Monday it was standing here in the cabinet.'],
  ['K','Woher willst du das wissen?','How would you know?'],
  ['Minna','Von der Delle. Ich habe ihn einmal nach einer Gans geworfen. Die Gans hat gewonnen.','From the dent. I threw it at a goose once. The goose won.']],
 ssMi2:[['K','Die Schatten haben Weidenau geholt. Der Orden hat gerettet, was noch da war.','The shadows took Weidenau. The Order saved what was left.'],
  ['Minna','Den Becher haben sie gerettet. ...Und meine Großmutter?','They saved the cup. ...And my grandmother?'],
  ['','Kael weiß keine Antwort. Es ist nur eine Frage, und sie ist ganz leise.','Kael has no answer. It’s only a question, and a very quiet one.'],
  ['Minna','Ich kann nicht lesen. Aber da steht etwas drauf. Sie hat immer gesagt, da steht, wem er gehört. Könnt Ihr es mir vorlesen?','I can’t read. But there’s something written on it. She always said it tells you who it belongs to. Could you read it to me?'],
  ['','Kael dreht den Becher ins Licht. Schnörkel, vielleicht Ranken. Kein einziger Buchstabe.','Kael turns the cup to the light. Flourishes, perhaps vines. Not a single letter.'],
  ['K','Das ist nur ein Muster.','It’s only a pattern.'],
  ['Minna','Ein Muster. ...Dann hat sie mich angeschwindelt. Das hat sie sonst nie gemacht.','A pattern. ...Then she fibbed to me. She never used to do that.']],
 ssMi3:[['Minna','Habt Ihr Euch entschieden? Ich habe schon einmal gepackt. Es ist nicht viel.','Have you decided? I’ve already packed. It isn’t much.']],
 ssMiJa:[['K','Der Becher der Gräfin hatte bestimmt keine Delle.','I’m sure the countess’s cup didn’t have a dent.'],
  ['Minna','...Nein. Bestimmt nicht.','...No. Surely not.'],['K','Dann ist es nicht ihrer.','Then it isn’t hers.'],
  ['','Minna drückt den Becher an die Schürze. Dann reißt sie von einem Band am Herd eine Feder ab, lang und grau.','Minna hugs the cup to her apron. Then she takes down a feather from the stove, long and gray, tied to a ribbon.'],
  ['Minna','Die ist von der Gans. Sie bringt Glück. Der Gans hat sie jedenfalls Glück gebracht.','It’s from the goose. It brings luck. It certainly did for the goose.']],
 ssMiZu:[['K','Er stand im Schrank der Gräfin. Also gehört er der Gräfin.','It was in the countess’s cabinet. So it belongs to the countess.'],
  ['','Minna gibt ihn her. Vorher wischt sie noch das Mehl ab, auch aus der Delle.','Minna hands it over. She wipes off the flour first, even out of the dent.'],
  ['Minna','Sie poliert die bestimmt weg.','She’ll have it hammered out, I’m sure.']],
 ssGoZwoelf:[['Gräfin Adelgund','Zwölf! Oh, zwölf! Seht nur, wie er blitzt! Und was ist das für eine Beule? Ferdinand, die kommt weg!','Twelve! Oh, twelve! Look at it sparkle! And what’s this bump? Ferdinand, have that removed!'],
  ['','Hinter der Gräfin steht Minna in der Tür und macht einen Knicks. Genau so, wie man es ihr beigebracht hat.','Behind the countess, Minna stands in the doorway and curtsies. Exactly the way she was taught.'],
  ['Gräfin Adelgund','Und um das Mädchen kümmere ich mich. Nehmt das Gold, nehmt es! Ordnung muss sich lohnen.','And I’ll deal with the girl. Take the gold, take it! Order ought to pay.']],
 ssGoElf:[['Gräfin Adelgund','Und? Zwölf?','Well? Twelve?'],['K','Elf. Der Becher ist nicht aufzufinden.','Eleven. The cup is nowhere to be found.'],
  ['Gräfin Adelgund','Elf! Wisst Ihr, was man mit elf Bechern macht? Man lädt zu zwölft ein und betet, dass jemand stirbt!','Eleven! Do you know what one does with eleven cups? One invites twelve and prays that somebody dies!'],
  ['Graf Ferdinand','Ich könnte in der Kutsche trinken.','I could drink in the coach.'],
  ['Gräfin Adelgund','...Ferdinand. Das ist der erste brauchbare Satz seit der Hochzeit.','...Ferdinand. That’s the first useful thing you’ve said since the wedding.']],
 ssGo91:[['Gräfin Adelgund','Elf. Ich träume davon. Im Traum sind es zehn.','Eleven. I dream about it. In the dream there are ten.']],
 ssGo92:[['Gräfin Adelgund','Zwölf! Ich zähle sie jeden Morgen. Es ist schöner als Musik.','Twelve! I count them every morning. It’s lovelier than music.']],
 ssMi9:[['Minna','Er wohnt wieder im Mehl. Hier sucht ihn keiner. Dafür müsste die Gräfin wissen, wo die Küche ist.','It’s back to living in the flour. Nobody will look for it there. The countess would have to know where the kitchen is.']],
 ssMi9b:[['Minna','Ich glaube nicht, dass Großmutter geschwindelt hat. Vielleicht ist das Muster ja das, was da steht.','I don’t think Grandmother was fibbing. Maybe the pattern is what it says.']],
 ssBe:[['Küchenmädchen','Die andere ist fort. Ich bin seit gestern hier. Ich heiße jetzt Bertha.','The other girl is gone. I’ve been here since yesterday. My name is Bertha now.'],['K','Jetzt?','Now?'],
  ['Küchenmädchen','Hier heißen alle Bertha, sagt die Gräfin. Das spart Zeit.','Everyone’s called Bertha here, the countess says. It saves time.']],
 ssBe2:[['Küchenmädchen','Im Mehl war eine Feder. Lang und grau. Wisst Ihr, wem die gehört?','There was a feather in the flour. Long and gray. Do you know who it belongs to?']],
 // --- nach dem Siegelfall ---
 ssGoW:[['Gräfin Adelgund','Ihr! Werdet Ihr nicht gesucht? ...Ach, egal. Nehmt die Truhe da. Nein, die andere. Vorsichtig, das sind Kissen!','You! Aren’t you wanted? ...Oh, never mind. Take that trunk. No, the other one. Careful, those are cushions!'],
  ['K','Wohin fahrt Ihr?','Where are you going?'],['Gräfin Adelgund','Fort! Irgendwohin, wo es ruhig ist. In Weidenau soll es sehr ruhig sein.','Away! Somewhere quiet. They say it’s very quiet in Weidenau.'],
  ['K','Ja. Dafür habe ich gesorgt.','Yes. I saw to that.']],
 ssGoFW:[['Graf Ferdinand','Ich bin einmal ausgestiegen, in Weidenau. Letzte Woche. Auf dem Hof steht ein Tisch, da sind Kerben im Bein. Mit kleinen Zahlen daran. Wie groß jemand ist, jedes Jahr.','I got out of the coach once, in Weidenau. Last week. There’s a table at the farm with notches in one leg. With little numbers beside them. How tall someone is, every year.'],
  ['Graf Ferdinand','Die letzte Kerbe ist ungefähr hier. Meine Frau sagt, wir kaufen einen neuen Tisch.','The last notch is about here. My wife says we’ll buy a new table.']],
 ssMiW1:[['Minna','Ihr habt gesagt, es ist nur ein Muster.','You said it was only a pattern.'],['K','Ich habe mich geirrt. Gib ihn mir bitte noch einmal.','I was wrong. Please let me see it once more.']],
 ssMiW2:[['','Ein Mädchen sitzt neben dem Mehlfass und hält einen Silberbecher in beiden Händen. Es versteckt ihn nicht mehr.','A girl is sitting beside the flour barrel, holding a silver cup in both hands. She no longer bothers to hide it.'],
  ['Minna','Nehmt mir den nicht weg. Es ist meiner. Ich weiß es von der Delle. Ich kann nur nicht lesen, was draufsteht.','Don’t take it from me. It’s mine. I know it by the dent. I just can’t read what it says.'],['K','Zeig ihn mir. Ich lese es dir vor.','Show me. I’ll read it to you.']],
 ssMiW3:[['','Kael dreht den Becher ins Licht. Die Ranken sind keine Ranken.','Kael turns the cup to the light. The vines aren’t vines.'],
  ['K','„Für Minna, zur Taufe. Damit du immer weißt, wem er gehört. Deine Großmutter Hedwig.“','“For Minna, on her christening day. So that you’ll always know who it belongs to. Your grandmother Hedwig.”'],
  ['','Minna sagt lange nichts. Dann fährt sie mit dem Daumen über die Buchstaben, einen nach dem anderen.','Minna says nothing for a long time. Then she runs her thumb across the letters, one after another.'],
  ['Minna','Sie hat nicht geschwindelt.','She wasn’t fibbing.'],
  ['K','Es gibt einen Stein mit ihrem Namen, auf dem Lindenanger. Ich habe ihn gesetzt. Ich habe auch gemacht, dass er nötig war.','There’s a stone with her name on it, on Linden Green. I set it there. I’m also the reason it was needed.',()=>!!S.flags.k6n_hilde],
  ['K','Ich war in Weidenau, Minna. Ich war {einer|eine} von denen, die das getan haben.','I was in Weidenau, Minna. I was one of the people who did it.',()=>!S.flags.k6n_hilde],
  ['','Sie sieht Kael an, und dann den Becher, und dann wieder Kael.','She looks at Kael, then at the cup, then at Kael again.'],
  ['Minna','Im Schrank stehen noch elf. Lest mir die auch vor. Das seid Ihr mir schuldig.','There are eleven more in the cabinet. Read me those as well. You owe me that.']],
 ssMiW4:[['','Kael liest. „Für Tilo.“ „Für Marlis, die immer zu spät kommt.“ „Für Enna, von allen Tanten.“ Elf Becher, elf Kinder. Manche sind längst groß gewesen.','Kael reads. “For Tilo.” “For Marlis, who is always late.” “For Enna, from all her aunts.” Eleven cups, eleven children. Some of them had long since grown up.'],
  ['','Minna spricht jeden Namen nach. Beim dritten Mal kann sie alle zwölf, ohne hinzusehen.','Minna repeats every name. By the third time she knows all twelve without looking.'],
  ['Minna','Jetzt kann die Gräfin sie einschmelzen, wenn sie will. Ich weiß, wer draufsteht. Falls einmal jemand fragt.','The countess can melt them down now if she likes. I know who’s on them. In case anyone ever asks.']],
 ssMiWF:[['Minna','Hier. Die ist von der Gans, nach der ich ihn geworfen habe. Verziehen habe ich Euch nicht. Aber Ihr habt richtig vorgelesen.','Here. It’s from the goose I threw it at. I haven’t forgiven you. But you read it out properly.']],
 ssMiW9:[['Minna','Enna, Tilo, Marlis... Ich sage sie abends auf, beim Abwaschen. Bei zwölf Namen werden genau zwölf Teller sauber.','Enna, Tilo, Marlis... I recite them in the evening while I do the washing-up. Twelve names, and twelve plates are clean.']],
 ssBeW:[['Küchenmädchen','Die Herrschaft packt. Mich hat keiner gefragt, ob ich mitkomme. Ich heiße übrigens Irmi. Falls das jetzt wieder erlaubt ist.','The family’s packing. Nobody asked if I’m coming along. My name’s Irmi, by the way. If that’s allowed again now.']],
 // --- Möbel ---
 ssGs11:[['','Elf silberne Becher und eine Lücke.','Eleven silver cups and a gap.']],
 ssGs12:[['','Zwölf silberne Becher. Einer ist frisch ausgebeult.','Twelve silver cups. One has freshly had a dent hammered out.']],
 ssGsW:[['','Zwölf Becher, zwölf Namen. Auf dem in der Mitte steht: „Für Minna, zur Taufe. Damit du immer weißt, wem er gehört. Deine Großmutter Hedwig.“','Twelve cups, twelve names. The one in the middle says: “For Minna, on her christening day. So that you’ll always know who it belongs to. Your grandmother Hedwig.”'],
  ['K','Sie hat mich gefragt, was da steht. Ich habe gesagt: ein Muster.','She asked me what it said. I told her: a pattern.']],
 ssGsW2:[['','Zwölf Becher, zwölf Namen. Kael liest sie alle noch einmal. Es dauert länger, als man denkt.','Twelve cups, twelve names. Kael reads them all again. It takes longer than you’d think.']],
 ssGsW1:[['','Elf Becher, elf Namen. Am Glas sind die Abdrücke von zwei Händen, dicht nebeneinander.','Eleven cups, eleven names. There are two handprints on the glass, close together.']],
 ssGkarte:[['','Eine Karte der Grenzlande. In sieben Dörfern stecken goldene Nadeln. In Weidenau stecken zwei.','A map of the borderlands. There are golden pins in seven villages. In Weidenau there are two.'],
  ['K','Eine für jeden Hof. Die Karte ist hübsch gemacht.','One for each farm. The map is nicely made.',ssMit],
  ['K','Neben jeder Nadel ist ein Datum. Es liegt immer eine Woche nach dem, an dem wir dort waren.','There’s a date next to every pin. It’s always one week after we were there.',ssOhne]],
 ssGtisch:[['','Zwölf Gedecke. In der Mitte ist ein runder Fleck, dort stand einmal ein Kerzenständer. Jetzt liegen da zwei Besitzurkunden.','Twelve place settings. There’s a round mark in the middle where a candlestick once stood. Two title deeds lie there now.']]
});

/* ---------- Haus Rosenau ---------- */
async function ssAdelheid(){
  const f=S.flags;
  if(ssWeg()){
    if(f.ssFenster)return f.ssRneu?szReihe('ssAdW1',['ssAdW1','ssAdW1b']):sz('ssAdW1');
    await sz('ssAdW');
    const r=await ask('War es so?',['Die Wahrheit sagen','Das Fenster einschlagen']);
    if(r<0)return;// abgebrochen: Das Fenster bleibt, wie es ist
    if(r===1){sfx('hit');await sz('ssSchlag')}else await sz('ssWahr');
    f.ssR=9;f.ssFenster=r===1?2:1;await gainGear('sshimmel','Geschenkt');
    if(r===1){await fadeTo(1,500);await go('sonnenseite',4,7)}
    save();return}
  if(!f.ssR){
    await sz('ssAd1');await sz('ssHi1');
    if(await ask('Das Glas für das Fenster besorgen?',['Zusagen','Jetzt nicht'])!==0)return sz('ssHiNein');
    f.ssR=1;sfx('ok');await sz('ssHiJa');save();return}
  if(f.ssR===1)return f.ssRb&&f.ssRg&&f.ssRs?ssModell():sz('ssAdFehlt');
  return szReihe('ssAd2',['ssAd2','ssAd2b']);
}
// Drei Fragen des Glasmalers: [Szene davor, [Antwort, Folge, genau erzählt]…]
const SS_FRAGEN=[
  ['ssPose1',['Groß, mit roten Augen','ssP1a',0],['Manche waren sehr klein','ssP1b',1]],
  ['ssP2',['Sie haben angegriffen','ssP2a',0],['Sie sind weggelaufen','ssP2b',1]],
  ['ssP3',['An den Sieg','ssP3a',0],['An die Stille','ssP3b',1]]];
async function ssModell(){
  const f=S.flags;let v=0;
  for(const[k,...A]of SS_FRAGEN){await sz(k);const r=Math.max(0,await ask('Was erzählt Kael?',A.map(a=>a[0])));await sz(A[r][1]);v+=A[r][2]}
  await fadeTo(1,600);f.ssRw=v;f.ssR=2;await sleep(300);await fadeTo(0,700);
  await sz('ssBild0');S.gold+=400;sfx('ok');toast('+400 Gold');await gainGear('sshutnadel','Geschenkt');save();
}
async function ssHiero(){
  const f=S.flags;if(ssWeg())return sz('ssHiW');
  if(!f.ssR)return ssAdelheid();
  if(f.ssR===1)return f.ssRb&&f.ssRg&&f.ssRs?ssModell():sz('ssHiFehlt');
  return sz('ssHi2');
}
async function ssGlasFund(k,szene,name){S.flags[k]=1;sfx('ok');if(szene)await sz(szene);toast(name);save()}
async function ssFlorinGold(){await sz('ssGoldFl');await ssGlasFund('ssRg','','Gefunden: ein goldenes Lindenblatt')}
const ssBildV=()=>{const f=S.flags;return f.ssFenster===2?5:f.ssFenster===1?f.ssRneu?4:3:ssWeg()||!S.seal?2:f.ssR>=2?1:0};

/* ---------- Haus Goldacker ---------- */
const ssSpuren=()=>{const f=S.flags;return!!(f.ssGs&&f.ssGf&&f.ssGb)};
async function ssSpur(k,szene){const f=S.flags,neu=f.ssG===1&&!f[k];await sz(szene);if(!neu)return;
  f[k]=1;sfx('ok');toast(`Spuren: ${['ssGs','ssGf','ssGb'].filter(x=>f[x]).length} von 3`);save()}
const ssBurgaSpur=()=>ssSpur('ssGb','ssGoBurga');
async function ssAdelgund(){
  const f=S.flags;if(ssWeg())return sz('ssGoW');
  if(!f.ssG){await sz('ssGo1');
    if(await ask('Den fehlenden Becher suchen?',['Zusagen','Jetzt nicht'])!==0)return sz('ssGoNein');
    f.ssG=1;sfx('ok');await sz('ssGoJa');save();return}
  if(f.ssG===1)return sz('ssGoWarte');
  if(f.ssBecher===1&&!f.ssGelf){f.ssGelf=1;await sz('ssGoElf');save();return}
  return sz(f.ssBecher===2?'ssGo92':'ssGo91');
}
async function ssFerdinand(){
  const f=S.flags;if(ssWeg())return sz('ssGoFW');
  return f.ssG===1&&!f.ssGf?ssSpur('ssGf','ssGoFerd'):sz('ssGoFerd2');
}
async function ssSchrank(){
  const f=S.flags;
  if(ssWeg()){if(f.ssBecher!==2)return sz('ssGsW1');if(f.ssNamen)return sz('ssGsW2');await sz('ssGsW');f.ssNamen=2;save();return}
  if(f.ssG===1&&!f.ssGs)return ssSpur('ssGs','ssGoSchrank');
  return sz(f.ssBecher===2?'ssGs12':'ssGs11');
}
async function ssMinna(){
  const f=S.flags;
  if(ssWeg()){
    if(f.ssNamen)return sz('ssMiW9');
    const alt=f.ssBecher===1;await sz(alt||f.ssGm?'ssMiW1':'ssMiW2');await sz('ssMiW3');
    await fadeTo(1,400);await fadeTo(0,500);await sz('ssMiW4');
    f.ssBecher=1;f.ssNamen=1;f.ssG=9;if(!alt){await sz('ssMiWF');await gainGear('ssgans','Geschenkt')}save();return}
  if(f.ssG===1&&ssSpuren()){
    if(f.ssGm)await sz('ssMi3');else{await sz('ssMi1');await sz('ssMi2');f.ssGm=1;save()}
    const r=await ask('Was tut Kael mit dem Becher?',['Minna den Becher lassen','Den Becher zurückbringen']);
    if(r<0)return;
    f.ssG=9;f.ssBecher=r===1?2:1;
    if(r===0){await sz('ssMiJa');await gainGear('ssgans','Geschenkt')}
    else{await sz('ssMiZu');await fadeTo(1,400);placePlayer(8,8);S.dir=1;await fadeTo(0,400);await sz('ssGoZwoelf');S.gold+=800;sfx('ok');toast('+800 Gold')}
    save();return}
  if(f.ssBecher===1)return szReihe('ssMi9',['ssMi9','ssMi9b']);
  return sz('ssMi0');
}

/* ---------- Figuren und Dinge ---------- */
function ssEnts2(a){
  const f=S.flags,m=S.map,w=ssWeg(),p=(id,x,y,o)=>a.push({id,x,y,...o}),nar=t=>()=>Nar(t),s=k=>()=>sz(k),
    breit=(id,x,y,b,o)=>{p(id,x,y,{...o,b});for(let i=1;i<b;i++)p(id+'_'+i,x+i,y,{spot:1,talk:o.talk})};
  if(m==='bucht'){if(f.ssR===1&&!w&&!f.ssRb)p('ssblau',17,12,{prop:'ssscherbe',v:0,flach:1,talk:()=>ssGlasFund('ssRb','ssBlau','Gefunden: blaues Glas')})}
  else if(m==='kessel'){if(f.ssR===1&&!w&&!f.ssRs)p('ssschwarz',15,11,{prop:'ssscherbe',v:1,flach:1,talk:()=>ssGlasFund('ssRs','ssSchwarz','Gefunden: schwarzes Glas')})}
  else if(m==='ssrose'){
    const v=ssBildV(),leer=f.ssFenster===1?1:0;
    breit('ssglas',6,5,3,{prop:'ssglas',v,klein:f.ssRw>=2?1:0,talk:s('ssRb'+v)});
    if(!w||f.ssFenster!==2)p('ssadelheid',9,7,{look:'hofdame',talk:ssAdelheid});
    p('sshiero',5,7,{look:'ssglasmaler',talk:ssHiero});
    breit('ssglastisch',2,8,2,{prop:'ssglastisch',b:f.ssRb&&f.ssR<2||w,g:f.ssRg&&f.ssR<2,s:f.ssRs&&f.ssR<2,talk:nar('Zangen, Blei und Splitter in allen Farben. Auf einem Zettel steht: „Rot ist alle. Immer ist Rot alle.“')});
    breit('ssf1',9,3,2,{prop:'ssfenster',v:3,talk:nar('Rosa Vorhänge. Sie passen zu den Tapeten, die Tapeten passen zum Tee.')});
    for(const[i,x,y]of[[0,11,5],[1,13,5],[2,13,8]])p('sshut'+i,x,y,{prop:'sshut',v:i,leer:leer&&i,talk:leer&&i?nar('Ein leerer Hutständer. Er sieht erleichtert aus.'):s('ssHuete')});
    breit('ssputz',2,5,2,{prop:'ssputz',talk:nar(w?'Die Puderdose ist zu. Auf dem Spiegel ist ein Fleck, dort hat jemand die Stirn angelehnt.':'Ein Spiegel, vier Puderdosen und eine Liste: „Hüte für Siege, Hüte für Regen, Hüte für beides.“')});
    breit('sssofa',11,9,2,{prop:'sssofa',v:2,talk:nar('Ein Sofa in Rosa. Unter dem Kissen liegt ein Roman: „Der Ritter und die Rose, elfter Band“.')});
  }
  else if(m==='ssgold'){
    const n=f.ssBecher===2?12:11;
    breit('ssbecher',2,5,2,{prop:'ssbecher',n,v:S.seal?0:1,talk:ssSchrank});
    breit('sskamin',5,4,3,{prop:'sskamin',an:w?0:1,talk:nar(w?'Der Kamin ist aus. Jemand hat sogar das Holz eingepackt.':'Ein Kamin aus weißem Stein. Das Preisschild hängt noch daran, nach außen gedreht.')});
    breit('sskarte',9,3,2,{prop:'sskarte',talk:s('ssGkarte')});
    breit('sstee',2,8,3,{prop:'sstee',talk:s('ssGtisch')});
    breit('sssofa',9,9,2,{prop:'sssofa',v:3,talk:nar('Ein Sofa, das noch nie jemand benutzt hat. Es liegt ein Schild darauf: „Nicht benutzen“.')});
    p('ssadelgund',6,7,{look:'feadelgund',talk:ssAdelgund});p('ssferdinand',9,6,{look:'ssferdinand',talk:ssFerdinand});
    if(w){p('sstruhe1',4,10,{prop:'kisten',talk:nar('Eine Truhe voller Kissen. Obenauf liegt eine Liste mit allem, was mitkommt. Leute stehen keine darauf.')});p('sstruhe2',11,6,{prop:'kisten',talk:nar('Kerzenständer. Mindestens neun. Also gab es doch noch welche.')})}
    // Küche
    p('ssherd',14,5,{prop:'ulherd',an:1,talk:nar('Auf dem Herd kocht etwas Feines. Daneben steht eine Schüssel Grütze. Die ist für die Küche.')});
    breit('sspfannen',15,3,2,{prop:'sspfannen',talk:nar('Kupferpfannen, nach Größe sortiert. In der kleinsten spiegelt sich die ganze Küche.')});
    p('ssmehl',17,6,{prop:'ssmehl',auf:f.ssBecher===1&&!w?1:0,talk:nar(f.ssBecher===1&&!w?'Ein Fass Mehl. Es glitzert ein wenig. Kael macht den Deckel zu.':'Ein Fass Mehl. Rundherum sind kleine weiße Fußspuren.')});
    if(f.ssBecher===2)p('ssbertha',15,6,{look:'ssbertha',talk:w?s('ssBeW'):()=>szReihe('ssBe',['ssBe','ssBe2'])});
    else p('ssminna',16,6,{look:'ssminna',talk:ssMinna});
  }
}
// Lady Adelheid steht nach dem Siegelfall erst wieder im Schloss, wenn sie weiß, was da gebrannt hat
{const alt=ents;ents=function(){let a=alt();if(!ssFrei())return a;ssEnts2(a);if(S.map==='thron'&&ssWeg()&&S.flags.ssFenster!==1)a=a.filter(e=>e.id!=='hof2');return a}}
{const alt=onEnter;onEnter=async function(){
  const f=S.flags;
  if(ssFrei()){
    if(S.map==='sonnenseite'&&f.ssFenster===1&&!f.ssRneu){f.ssRneu=1;save()}
    if(S.map==='ssgold'&&!f.ssGan){f.ssGan=1;await sz('ssGoAn');save()}
  }
  return alt()}}

/* ---------- Ziele ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt();if(!ssFrei()||S.flags.endB&&!S.flags.route)return s;
  const f=S.flags,w=ssWeg(),zu=ssZu(),z=(k,t,map,id)=>s.push(zu&&/^ss|^sonn/.test(map)?nz(k,'Die Sonnenseite ist gerade geschlossen. Danach geht es dort weiter.'):nz(k,t,{map,id}));
  if(f.ssR===1&&!w){
    if(!f.ssRg)z('ssr1','Das letzte Fenster: Gärtner Florin auf der Sonnenseite um ein goldenes Blatt bitten.','sonnenseite','ssflorin');
    if(!f.ssRb)z('ssr2','Das letzte Fenster: Am Strand der Möwenbucht blaues Glas suchen.','bucht','ssblau');
    if(!f.ssRs)z('ssr3','Das letzte Fenster: In der Asche von Kessel schwarzes Glas suchen.','kessel','ssschwarz');
    if(f.ssRg&&f.ssRb&&f.ssRs)z('ssr','Das letzte Fenster: Meister Hieronymus im Haus Rosenau das Glas bringen.','ssrose','sshiero')}
  if(w&&f.ssR&&!f.ssFenster)z('ssr','Das letzte Fenster: Im Haus Rosenau steht das fertige Bild.','ssrose','ssadelheid');
  if(f.ssG===1&&!w){
    if(!f.ssGs)z('ssg1','Der fehlende Becher: Den Silberschrank im Haus Goldacker ansehen.','ssgold','ssbecher');
    if(!f.ssGf)z('ssg2','Der fehlende Becher: Graf Ferdinand befragen.','ssgold','ssferdinand');
    if(!f.ssGb)z('ssg3','Der fehlende Becher: Waschfrau Burga in der Gasse hinter den Häusern befragen.','sonnenseite','ssburga');
    if(ssSpuren())z('ssg','Der fehlende Becher: Alle Spuren führen in die Küche von Haus Goldacker.','ssgold','ssminna')}
  if(w&&!f.ssNamen&&(f.ssG===1||f.ssBecher===1))z('ssg','Der fehlende Becher: Minna wollte wissen, was auf dem Becher steht.','ssgold','ssminna');
  return s}}

/* ---------- Abspann ---------- */
Object.assign(SS_ABS,{
 r1:{n:'Haus Rosenau',ton:'abend',bg:['huegel'],p:[['haus',90],['haus',160,{w:40}],['kerze',235]],t:['Im Haus Rosenau brennt jeden Abend eine Lampe hinter einem Fenster. Wer vorbeigeht, sieht sechs Menschen vor einem Haus. Lady Adelheid kennt alle ihre Namen.','Every evening, a lamp burns behind a window in House Rosenau. Those who pass by see six people in front of a house. Lady Adelheid knows all their names.']},
 r2:{n:'Haus Rosenau',ton:'nacht',bg:['huegel'],p:[['haus',150,{w:40}]],t:['Das letzte Fenster im Schloss blieb leer. Lady Adelheid bewahrt die Scherben in einer Hutschachtel auf und zeigt sie jedem, der von Siegen spricht.','The last window in the castle stayed empty. Lady Adelheid keeps the pieces in a hatbox and shows them to anyone who talks of victories.']},
 g1:{n:'Haus Goldacker',ton:'morgen',bg:['huegel'],p:[['haus',110,{w:40}],['blumen',210]],t:['Minna ging mit einem Becher und zwölf Namen nach Weidenau zurück. Der Becher steht auf einem Kaminsims. Draußen läuft eine Gans vorbei und tut, als wäre nichts gewesen.','Minna returned to Weidenau with one cup and twelve names. The cup stands on a mantelpiece. Outside, a goose walks past and acts as if nothing had ever happened.']},
 g2:{n:'Haus Goldacker',ton:'abend',bg:['huegel'],p:[['haus',150,{w:40}]],t:['Gräfin Adelgund hat ihr Dutzend noch immer beisammen. Aus einem der Becher will niemand trinken, seit einmal jemand vorgelesen hat, was darauf steht.','Countess Adelgund still has her full dozen. No one will drink from one of the cups, ever since somebody read out what’s written on it.']}});
for(const k of['r1','r2','g1','g2'])I18N_D[SS_ABS[k].t[0]]=SS_ABS[k].t[1];
{const alt=absTafeln;absTafeln=function(art){
  const T_=alt(art),f=S.flags;if(art==='licht')return T_;
  const n=[f.ssFenster&&'r'+f.ssFenster,f.ssBecher&&'g'+f.ssBecher].filter(Boolean).map(k=>({...SS_ABS[k],t:SS_ABS[k].t[0]}));
  T_.splice(Math.max(0,T_.length-1),0,...n);return T_}}

/* ---------- Tagebuch ---------- */
TB.push({k:'ssbild',w:f=>f.ssR>=2&&f.ssRw!==undefined,n:'Das letzte Fenster',t:['Ich habe einem Maler erzählt, wie Weidenau war. Er hat Dinge gefragt, die sonst keiner fragt. Jetzt stehe ich in Gold in einem Salon und lächle.'],r:'Das schwarze Glas war einmal ein Fenster.'},
 {k:'ssfenster1',w:f=>f.ssFenster===1,n:'War es so?',t:['Lady Adelheid hat gefragt, ob es so war. Ich habe Nein gesagt. Dann habe ich bis zum Abend erzählt, wer wo gestanden hat. Sie verkauft ihre Hüte.']},
 {k:'ssfenster2',w:f=>f.ssFenster===2,n:'War es so?',t:['Lady Adelheid hat gefragt, ob es so war. Ich habe es ihr gezeigt. Danach hat sie die Scherben aufgehoben, nicht ich.']},
 {k:'ssbecher1',w:f=>f.ssBecher===1&&f.ssGm,n:'Der fehlende Becher',t:['In einem Mehlfass lag ein Becher mit einer Delle. Es gibt Dinge, die findet man besser nicht. Das Mädchen wollte wissen, was darauf steht. Es war nur ein Muster.'],r:'Es war kein Muster.'},
 {k:'ssbecher2',w:f=>f.ssBecher===2,n:'Der fehlende Becher',t:['Der Becher steht wieder im Schrank, und die Gräfin zählt bis zwölf. In der Küche arbeitet jetzt jemand anderes. Das Mädchen wollte wissen, was darauf steht. Es war nur ein Muster.'],r:'Es war kein Muster. Es war ihr Name.'},
 {k:'ssnamen',w:f=>f.ssNamen===1,n:'Zwölf Becher',t:['Ich habe Minna zwölf Becher vorgelesen. Sie hat sich jeden Namen gemerkt. Verziehen hat sie mir nicht. Sie hat gesagt, ich hätte richtig vorgelesen.']});

/* ---------- Englisch ---------- */
wrEN({
 'Haus Rosenau':'House Rosenau','Haus Goldacker':'House Goldacker','Graf Ferdinand':'Count Ferdinand','Meister Hieronymus':'Master Hieronymus','Minna':'Minna','Küchenmädchen':'Kitchen Maid',
 'Adelheids Hutnadel':'Adelheid’s Hatpin','Splitter vom Himmel':'Sliver of Sky','Gänsefeder am Band':'Goose Feather on a Ribbon',
 'War es so?':'Was it like this?','Die Wahrheit sagen':'Tell the truth','Das Fenster einschlagen':'Smash the window',
 'Das Glas für das Fenster besorgen?':'Get the glass for the window?','Zusagen':'Agree','Was erzählt Kael?':'What does Kael say?',
 'Groß, mit roten Augen':'Big, with red eyes','Manche waren sehr klein':'Some were very small','Sie haben angegriffen':'They attacked','Sie sind weggelaufen':'They ran away','An den Sieg':'Victory','An die Stille':'The silence',
 '+400 Gold':'+400 Gold','+800 Gold':'+800 Gold','Gefunden: ein goldenes Lindenblatt':'Found: a golden linden leaf','Gefunden: blaues Glas':'Found: blue glass','Gefunden: schwarzes Glas':'Found: black glass',
 'Spuren: 1 von 3':'Clues: 1 of 3','Spuren: 2 von 3':'Clues: 2 of 3','Spuren: 3 von 3':'Clues: 3 of 3',
 'Den fehlenden Becher suchen?':'Look for the missing cup?','Was tut Kael mit dem Becher?':'What does Kael do with the cup?','Minna den Becher lassen':'Let Minna keep the cup','Den Becher zurückbringen':'Return the cup',
 'Zangen, Blei und Splitter in allen Farben. Auf einem Zettel steht: „Rot ist alle. Immer ist Rot alle.“':'Pliers, lead and slivers of every color. A note says: “Out of red. We’re always out of red.”',
 'Rosa Vorhänge. Sie passen zu den Tapeten, die Tapeten passen zum Tee.':'Pink curtains. They match the wallpaper, and the wallpaper matches the tea.',
 'Ein leerer Hutständer. Er sieht erleichtert aus.':'An empty hat stand. It looks relieved.',
 'Die Puderdose ist zu. Auf dem Spiegel ist ein Fleck, dort hat jemand die Stirn angelehnt.':'The powder box is closed. There’s a smudge on the mirror where someone has rested their forehead.',
 'Ein Spiegel, vier Puderdosen und eine Liste: „Hüte für Siege, Hüte für Regen, Hüte für beides.“':'A mirror, four powder boxes and a list: “Hats for victories, hats for rain, hats for both.”',
 'Ein Sofa in Rosa. Unter dem Kissen liegt ein Roman: „Der Ritter und die Rose, elfter Band“.':'A pink sofa. There’s a novel under the cushion: “The Knight and the Rose, Volume Eleven.”',
 'Der Kamin ist aus. Jemand hat sogar das Holz eingepackt.':'The fire is out. Someone has even packed the firewood.','Ein Kamin aus weißem Stein. Das Preisschild hängt noch daran, nach außen gedreht.':'A fireplace of white stone. The price tag is still on it, turned to face the room.',
 'Ein Sofa, das noch nie jemand benutzt hat. Es liegt ein Schild darauf: „Nicht benutzen“.':'A sofa no one has ever used. There’s a sign on it: “Do not use.”',
 'Eine Truhe voller Kissen. Obenauf liegt eine Liste mit allem, was mitkommt. Leute stehen keine darauf.':'A trunk full of cushions. On top lies a list of everything that’s coming along. There are no people on it.',
 'Kerzenständer. Mindestens neun. Also gab es doch noch welche.':'Candlesticks. At least nine. So they did have some left after all.',
 'Auf dem Herd kocht etwas Feines. Daneben steht eine Schüssel Grütze. Die ist für die Küche.':'Something fancy is cooking on the stove. Beside it is a bowl of gruel. That’s for the kitchen staff.',
 'Kupferpfannen, nach Größe sortiert. In der kleinsten spiegelt sich die ganze Küche.':'Copper pans, sorted by size. The smallest one reflects the whole kitchen.',
 'Ein Fass Mehl. Es glitzert ein wenig. Kael macht den Deckel zu.':'A barrel of flour. It’s glittering a little. Kael closes the lid.','Ein Fass Mehl. Rundherum sind kleine weiße Fußspuren.':'A barrel of flour. There are small white footprints all around it.',
 'Die Sonnenseite ist gerade geschlossen. Danach geht es dort weiter.':'The Sunny Side is closed right now. Things will continue there afterwards.',
 'Das letzte Fenster: Gärtner Florin auf der Sonnenseite um ein goldenes Blatt bitten.':'The Last Window: Ask Florin the gardener on the Sunny Side for a golden leaf.',
 'Das letzte Fenster: Am Strand der Möwenbucht blaues Glas suchen.':'The Last Window: Look for blue glass on the beach at Gull Bay.',
 'Das letzte Fenster: In der Asche von Kessel schwarzes Glas suchen.':'The Last Window: Look for black glass in the ashes of Kessel.',
 'Das letzte Fenster: Meister Hieronymus im Haus Rosenau das Glas bringen.':'The Last Window: Bring the glass to Master Hieronymus at House Rosenau.',
 'Das letzte Fenster: Im Haus Rosenau steht das fertige Bild.':'The Last Window: The finished picture stands in House Rosenau.',
 'Der fehlende Becher: Den Silberschrank im Haus Goldacker ansehen.':'The Missing Cup: Take a look at the silver cabinet in House Goldacker.','Der fehlende Becher: Graf Ferdinand befragen.':'The Missing Cup: Question Count Ferdinand.',
 'Der fehlende Becher: Waschfrau Burga in der Gasse hinter den Häusern befragen.':'The Missing Cup: Question Burga the laundress in the alley behind the houses.',
 'Der fehlende Becher: Alle Spuren führen in die Küche von Haus Goldacker.':'The Missing Cup: All the clues lead to the kitchen of House Goldacker.',
 'Der fehlende Becher: Minna wollte wissen, was auf dem Becher steht.':'The Missing Cup: Minna wanted to know what the cup says.',
 'Das letzte Fenster':'The Last Window','Der fehlende Becher':'The Missing Cup','Zwölf Becher':'Twelve Cups',
 'Ich habe einem Maler erzählt, wie Weidenau war. Er hat Dinge gefragt, die sonst keiner fragt. Jetzt stehe ich in Gold in einem Salon und lächle.':'I told a painter what Weidenau was like. He asked things nobody else asks. Now I’m standing in a drawing room, in gold, smiling.',
 'Das schwarze Glas war einmal ein Fenster.':'The black glass was a window once.',
 'Lady Adelheid hat gefragt, ob es so war. Ich habe Nein gesagt. Dann habe ich bis zum Abend erzählt, wer wo gestanden hat. Sie verkauft ihre Hüte.':'Lady Adelheid asked if it was like this. I said no. Then I talked until evening about who stood where. She’s selling her hats.',
 'Lady Adelheid hat gefragt, ob es so war. Ich habe es ihr gezeigt. Danach hat sie die Scherben aufgehoben, nicht ich.':'Lady Adelheid asked if it was like this. I showed her. Afterwards she was the one who picked up the pieces, not me.',
 'In einem Mehlfass lag ein Becher mit einer Delle. Es gibt Dinge, die findet man besser nicht. Das Mädchen wollte wissen, was darauf steht. Es war nur ein Muster.':'There was a cup with a dent in a flour barrel. Some things are better left unfound. The girl wanted to know what it said. It was only a pattern.',
 'Es war kein Muster.':'It wasn’t a pattern.',
 'Der Becher steht wieder im Schrank, und die Gräfin zählt bis zwölf. In der Küche arbeitet jetzt jemand anderes. Das Mädchen wollte wissen, was darauf steht. Es war nur ein Muster.':'The cup is back in the cabinet, and the countess counts to twelve. Someone else works in the kitchen now. The girl wanted to know what it said. It was only a pattern.',
 'Es war kein Muster. Es war ihr Name.':'It wasn’t a pattern. It was her name.',
 'Ich habe Minna zwölf Becher vorgelesen. Sie hat sich jeden Namen gemerkt. Verziehen hat sie mir nicht. Sie hat gesagt, ich hätte richtig vorgelesen.':'I read twelve cups to Minna. She memorized every name. She hasn’t forgiven me. She said I read them out properly.'
});
