// Sunseal · Das Marktviertel: Markttage in Aurenhall, die Aufgabe „Fisch am Freitag“ und ihre Folgen nach dem Siegelfall
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach marktbild.js, vor start.js).
/* Der Platz bleibt, wie er ist. Neu sind Veronikas Fischtisch und jeden dritten Tag Markt (Freitag).
   Die Aufgabe ist freiwillig. Alles steht in S.flags:
   mvDa    den Fischtisch schon einmal gesehen; mvT Tag, an dem der Markttag zuletzt angesagt wurde
   mvQ     1 Veronika hat Kael in die Möwenbucht geschickt, 2 Fass und Auftragsbuch geholt
   mvWahl  1 Kael sagt, dass Gottfried tot ist (leerer Korb), 2 dass er verreist ist (Glas mit Münzen); fehlt, wenn Kael erst nach dem Siegelfall kommt
   mvW     nach dem Siegelfall mit Veronika gesprochen     mvBuch  Kael hat das Auftragsbuch ohne Siegel gelesen
   mvG     Gottfried im Kloster gefunden                    mvEnde  Veronika kennt die Wahrheit; freitags ist sie seitdem im Kloster
   mvEt    Tag, an dem sie es erfahren hat
   Kaels Siegel verhüllt auch Schrift: Vor dem Siegelfall sind die Ränder im Auftragsbuch „verschmiert“.
   Für Kapitel 8: mvEnde und mvWahl */

/* ---------- Zustand ---------- */
const mvFreitag=()=>nachtNr()%3===1;
const mvOffen=()=>hwFrei()&&!auAktiv()&&!S.flags.lichtWeg&&(hwWeg()||hwKann()&&!!S.flags.hauke);// Der Tisch steht da
const mvMarkt=()=>mvOffen()&&!hwWeg()&&mvFreitag()&&!owArt('stadt');
const mvFort=()=>!!S.flags.mvEnde&&mvFreitag()&&nachtNr()!==S.flags.mvEt;// freitags ist Veronika bei Gottfried

EQ.mvgraete={n:'Grätenring',s:'r',who:FQ_ALLE,atk:2,def:4,spd:2};RZ_NO.add('mvgraete');

/* ---------- Texte ---------- */
szNeu({
 // --- Veronika fragt ---
 mvV1:[['','Auf dem Tisch liegt ein einziger Fisch. Er sieht aus, als wäre er selbst überrascht.','There is a single fish on the table. It looks surprised about it, too.'],
  ['Veronika','Der ist von Dienstag. Den verkaufe ich nicht, der ist nur zum Angucken.','That one’s from Tuesday. It’s not for sale. It’s just for show.'],
  ['K','Gibt es keinen frischen?','Isn’t there any fresh fish?'],
  ['Veronika','Freitags gibt es Fisch. Seit neunzehn Jahren. Gottfried bringt ihn aus der Möwenbucht, vor Sonnenaufgang, immer mit nassen Stiefeln. Sogar die Burg hat von uns gekauft.','Fish comes on Fridays. For nineteen years now. Gottfried brings it from Gull Bay before sunrise, always in wet boots. Even the castle used to buy from us.'],
  ['Veronika','Und jetzt kommt er seit Wochen nicht. Dabei habe ich im Voraus bezahlt. Sechs Freitage!','And now he hasn’t come for weeks. And I paid in advance. Six Fridays!'],
  ['K','Ihr wollt Euer Geld zurück.','You want your money back.'],
  ['Veronika','Ich will wissen, wo er bleibt. ...Wegen des Geldes.','I want to know what’s keeping him. ...Because of the money.'],
  ['K','Ich sehe in der Bucht nach.','I’ll have a look in the bay.'],
  ['Veronika','Sein Haus ist das ganz oben. Daneben steht immer sein Fass. Und sagt ihm, ich bin böse.','His house is the one at the very top. His barrel is always next to it. And tell him I’m angry.']],
 mvV1b:[['Veronika','Das Haus ganz oben in der Möwenbucht. Und nicht vergessen: Ich bin böse.','The house at the very top of Gull Bay. And don’t forget: I’m angry.']],
 // --- in der Bucht, mit Siegel ---
 mvB0:[['','Ein Fass neben dem Haus. Es riecht nach Rauch und Salz. Obenauf liegt ein rotes Buch.','A barrel beside the house. It smells of smoke and salt. A red book lies on top.']],
 mvB1:[['','Neben dem Haus steht ein Fass, fertig gepackt. Auf dem Zettel steht: „Veronika. Freitag.“','A barrel stands beside the house, packed and ready. The label says: “Veronika. Friday.”'],
  ['','Obenauf liegt ein rotes Auftragsbuch. „Freitag. Zwölf Makrelen.“ Daneben stand noch etwas, aber die Tinte ist verschmiert.','A red order book lies on top. “Friday. Twelve mackerel.” Something else was written next to it, but the ink is smeared.'],
  ['','„Freitag. Neun Heringe.“ Verschmiert. „Freitag. Zwanzig Sprotten.“ Verschmiert. So geht es neunzehn Jahre lang.','“Friday. Nine herring.” Smeared. “Friday. Twenty sprats.” Smeared. It goes on like that for nineteen years.'],
  ['','Auf der letzten Seite ist gar nichts mehr zu erkennen. Nur Flecken.','On the last page, nothing can be made out at all. Only blots.'],
  ['K','Als ich hierherkam, war die Bucht voller Monster. Von den Leuten war niemand mehr da.','When I came here, the bay was full of monsters. None of the people were left.'],
  ['','Kael lädt sich das Fass auf die Schulter und steckt das Buch ein.','Kael hoists the barrel onto {his|her} shoulder and pockets the book.']],
 // --- die Antwort ---
 mvV2:[['','Veronika sieht das Fass. Dann sieht sie hinter Kael. Dort kommt niemand.','Veronika sees the barrel. Then she looks behind Kael. Nobody is there.'],
  ['Veronika','Das hat er gepackt. So einen Knoten macht nur er. Wo ist er?','He packed that. Nobody else ties a knot like that. Where is he?'],
  ['K','Das Fass stand neben dem Haus. Und dieses Buch lag dabei. Die Zahlen kann man lesen. Der Rest ist verschmiert.','The barrel was standing by the house. This book was with it. You can read the numbers. The rest is smeared.'],
  ['Veronika','Verschmiert? Gottfried schreibt wie gestochen. Er sagt immer, Tinte ist teurer als Fisch.','Smeared? Gottfried has beautiful handwriting. He always says ink costs more than fish.'],
  ['','Kael schlägt das Buch noch einmal auf. Lauter Flecken. Es gehört ohnehin zum Bericht.','Kael opens the book again. Nothing but blots. It belongs with the report anyway.'],
  ['Veronika','Nun sagt schon. Wo ist er?','Out with it. Where is he?']],
 mvTot:[['K','Er ist tot. Die Monster waren vor mir da. Es tut mir leid.','He’s dead. The monsters got there before I did. I’m sorry.'],
  ['','Veronika nickt. Sie rückt den Fisch von Dienstag gerade. Dann rückt sie ihn noch einmal gerade.','Veronika nods. She straightens Tuesday’s fish. Then she straightens it again.'],
  ['Veronika','Neunzehn Jahre, und nicht ein Mal hat er gefragt, ob er sich setzen darf. Und ich habe nicht ein Mal gesagt, dass er darf.','Nineteen years, and not once did he ask if he could sit down. And not once did I tell him he could.'],
  ['','Sie stellt einen leeren Korb neben sich. Dorthin, wo jemand stehen würde, der freitags Fisch bringt.','She puts an empty basket beside her. Right where someone would stand who brings fish on Fridays.'],
  ['Veronika','Für Eure Mühe. Und jetzt geht, bitte. Ich habe Kundschaft.','For your trouble. And now please go. I have customers.'],
  ['','Es ist keine Kundschaft da.','There are no customers.']],
 mvReise:[['K','Er ist verreist.','He’s gone traveling.'],
  ['Veronika','Verreist.','Traveling.'],
  ['K','Für länger, glaube ich.','For quite a while, I think.'],
  ['Veronika','Und das Fass hat er mir stehen lassen, damit Ihr es findet. Ohne ein Wort.','And he left the barrel there for you to find. Without a word.'],
  ['K','Vielleicht hatte er es eilig.','Maybe he was in a hurry.'],
  ['','Sie sieht Kael lange an. Dann holt sie ein leeres Glas unter dem Tisch hervor und lässt eine Münze hineinfallen.','She looks at Kael for a long time. Then she takes an empty jar from under the table and drops a coin into it.'],
  ['Veronika','Für nächsten Freitag. Wenn er wiederkommt, soll er nicht sagen können, ich hätte nicht bezahlt. Und das hier ist für Euch.','For next Friday. When he comes back, he won’t be able to say I didn’t pay. And this is for you.']],
 mvT1:[['','Neben Veronika steht der leere Korb. Die Leute gehen darum herum, ohne zu fragen.','The empty basket stands beside Veronika. People walk around it without asking.'],
  ['Veronika','Nicht da hin. Das ist sein Platz.','Not there. That’s his spot.']],
 mvT2:[['Veronika','Ich kaufe jetzt beim Händler am Fluss. Karpfen. Die schmecken nach Schlamm und gucken auch so.','I buy from the trader by the river now. Carp. They taste of mud, and they look it, too.']],
 mvR1:[['','Im Glas klimpert es. Es ist wieder eine Münze mehr darin.','The jar jingles. There’s one more coin in it again.'],
  ['Veronika','Wohin verreist man denn als Fischer? Dahin, wo Wasser ist, oder dahin, wo endlich keins ist?','Where does a fisherman go when he travels? Somewhere with water, or somewhere without any, for once?']],
 mvR2:[['Veronika','Ich verkaufe solange Karpfen vom Fluss. Sagt ihm das, wenn Ihr ihn seht. Das ärgert ihn.','I’m selling carp from the river in the meantime. Tell him that if you see him. It’ll annoy him.']],
 mvKorb:[['','Ein leerer Korb. Er ist sehr sauber geputzt.','An empty basket. It has been scrubbed very clean.']],
 mvGlas:[['','Ein Glas voller Münzen. Auf dem Deckel steht: „Gottfried. Nicht anfassen. Das gilt auch für mich.“','A jar full of coins. The lid says: “Gottfried. Do not touch. That includes me.”']],
 // --- Gottfried, solange Kael das Siegel trägt ---
 mvGS1:[['Schatten','Ist heute Freitag? Weiß hier jemand, ob heute Freitag ist?','Is it Friday? Does anyone here know if it’s Friday?']],
 mvGS2:[['','Ein Schatten hockt am Teich. Er riecht nach Rauch und Salz.','A shadow is crouching by the pond. It smells of smoke and salt.'],
  ['','Kael bekommt Hunger und geht schnell weiter.','Kael gets hungry and quickly walks on.']],
 // --- nach dem Siegelfall: Veronika ---
 mvW1:[['','Auf dem Tisch liegen drei Karpfen. Veronika sieht Kael kommen und wickelt sehr langsam einen davon ein.','Three carp lie on the table. Veronika sees Kael coming and, very slowly, starts wrapping one of them up.'],
  ['Veronika','Seht nicht zum Brunnen. Da stehen Wachen. Tut, als wärt Ihr Kundschaft.','Don’t look at the fountain. There are guards. Act like a customer.'],
  ['K','Warum helft Ihr mir?','Why are you helping me?'],
  ['Veronika','Ihr habt mir sein Fass gebracht. Den ganzen Weg, auf der Schulter. Das vergesse ich niemandem.','You brought me his barrel. All that way, on your shoulder. I don’t forget a thing like that.']],
 mvW1t:[['','Der Korb steht noch da. Sie hat ein Tuch hineingelegt, damit er nicht nass wird.','The basket is still there. She has laid a cloth in it to keep it dry.'],
  ['K','Ich habe ihn nie gesehen. Ich habe nur gesagt, was ich für wahr gehalten habe.','I never actually saw him. I only told you what I believed was true.'],
  ['Veronika','Was heißt das?','What does that mean?'],
  ['K','Das weiß ich noch nicht.','I don’t know yet.']],
 mvW1r:[['','Das Glas ist voll. Daneben steht ein zweites.','The jar is full. There’s a second one next to it.'],
  ['Veronika','Er bleibt lange weg für einen, der seekrank wird, wenn er nicht selbst rudert.','He’s been gone a long time for a man who gets seasick if he isn’t doing the rowing.'],
  ['K','Veronika. Ich muss Euch etwas sagen. Aber erst muss ich es selbst wissen.','Veronika. There’s something I have to tell you. But I have to know it myself first.'],
  ['Veronika','Dann beeilt Euch. Ich habe nur noch ein Glas.','Then hurry. I’ve only got one jar left.']],
 mvW2:[['Veronika','Ihr wart das doch, der in der Bucht nachsehen wollte. Tut, als wärt Ihr Kundschaft. Am Brunnen stehen Wachen.','You’re the one who was going to look in the bay. Act like a customer. There are guards at the fountain.',()=>!S.fem],
  ['Veronika','Ihr wart das doch, die in der Bucht nachsehen wollte. Tut, als wärt Ihr Kundschaft. Am Brunnen stehen Wachen.','You’re the one who was going to look in the bay. Act like a customer. There are guards at the fountain.',()=>!!S.fem]],
 mvW2a:[['K','Ich war noch nicht dort. Ich gehe jetzt.','I haven’t been there yet. I’m going now.'],['Veronika','Das Haus ganz oben. Ich bin übrigens nicht mehr böse. Sagt ihm das.','The house at the very top. I’m not angry anymore, by the way. Tell him that.']],
 mvW2b:[['K','Ich war dort. Ein Fass stand da und sein Buch. Ihn habe ich nicht gefunden.','I was there. I found a barrel and his book. I didn’t find him.'],['Veronika','Und das sagt Ihr mir erst jetzt?','And you’re only telling me now?'],['K','Ich wusste nicht, wie.','I didn’t know how to.']],
 mvW3:[['','Auf dem Tisch liegen drei Karpfen. Die Frau dahinter sieht Kael an, dann die Wachen am Brunnen, dann wieder Kael.','Three carp lie on the table. The woman behind it looks at Kael, then at the guards by the fountain, then at Kael again.'],
  ['Veronika','Ihr seid doch der, den sie suchen. Tut, als wärt Ihr Kundschaft. Mir ist lange keiner mehr begegnet, der herumkommt.','You’re the one they’re looking for. Act like a customer. It’s been a long time since I met anybody who gets around.',()=>!S.fem],
  ['Veronika','Ihr seid doch die, die sie suchen. Tut, als wärt Ihr Kundschaft. Mir ist lange keine mehr begegnet, die herumkommt.','You’re the one they’re looking for. Act like a customer. It’s been a long time since I met anybody who gets around.',()=>!!S.fem],
  ['Veronika','Freitags kam immer Gottfried aus der Möwenbucht, neunzehn Jahre lang, mit nassen Stiefeln. Und dann kam er nicht mehr. Ich habe sechs Freitage im Voraus bezahlt.','Every Friday Gottfried came from Gull Bay, for nineteen years, in wet boots. And then he stopped coming. I paid six Fridays in advance.'],
  ['K','Und Ihr wollt das Geld zurück.','And you want the money back.'],
  ['Veronika','Nein.','No.'],
  ['','Mehr sagt sie nicht. Kael hat auch so verstanden.','She doesn’t say anything more. Kael understands all the same.'],
  ['Veronika','Sein Haus ist das ganz oben.','His house is the one at the very top.']],
 mvWw:[['Veronika','Drei Karpfen, und einer davon ist für den Anschein. Habt Ihr etwas gehört?','Three carp, and one of them is just for appearances. Have you heard anything?']],
 // --- das Auftragsbuch ohne Siegel ---
 mvBuch0:[['','In einer Gasse holt Kael das rote Buch hervor. {Er|Sie} hat es seit damals nicht mehr aufgeschlagen.','In an alley, Kael takes out the red book. {He|She} hasn’t opened it since that day.']],
 mvB0r:[['','Ein leeres Fass neben dem Haus. Im Deckel klemmt ein rotes Buch.','An empty barrel beside the house. A red book is wedged in the lid.']],
 mvBuch1:[['','Das Fass neben dem Haus ist leer. Die Möwen waren schneller. Das rote Buch liegt noch da.','The barrel beside the house is empty. The gulls got there first. The red book is still there.']],
 mvBuch2:[['','Nichts ist verschmiert. Es war nie etwas verschmiert.','Nothing is smeared. Nothing ever was.'],
  ['','„Freitag. Zwölf Makrelen. Hat gelacht.“','“Friday. Twelve mackerel. She laughed.”'],
  ['','„Freitag. Neun Heringe. Hat nicht gelacht. Rücken, sagt sie.“','“Friday. Nine herring. She didn’t laugh. Her back, she says.”'],
  ['','„Freitag. Zwanzig Sprotten. Hat gelacht. Über mich, aber das zählt auch.“','“Friday. Twenty sprats. She laughed. At me, but that counts too.”'],
  ['','So geht es neunzehn Jahre lang. Dann kommt die letzte Seite.','It goes on like that for nineteen years. Then comes the last page.'],
  ['','„Ritter auf der Straße. In den Booten ist nicht Platz für alle. Wir anderen gehen heute Nacht hinauf zum Kloster Morgenstein. Das Fass schaffe ich nicht. Einer muss Veronika Bescheid sagen.“','“Knights on the road. There isn’t room in the boats for everyone. The rest of us are going up to Morgenstein Monastery tonight. I can’t manage the barrel. Someone has to tell Veronika.”'],
  ['K','Ich hatte es in der Hand. Es stand die ganze Zeit da.','I had it in my hand. It was there the whole time.',()=>S.flags.mvQ===2],
  ['K','Und dann kam ich.','And then I came.',()=>S.flags.mvQ!==2]],
 // --- Gottfried im Kloster ---
 mvG0:[['Gottfried','Psst. In diesem Teich wohnt genau eine Forelle. Ich fange sie jeden Freitag, und dann lasse ich sie wieder frei. Was soll sie sonst denken.','Shh. Exactly one trout lives in this pond. I catch it every Friday, and then I let it go again. What would it think of me otherwise?']],
 mvG0b:[['Gottfried','In Aurenhall steht freitags eine Frau an einem leeren Tisch. Ich denke lieber an die Forelle.','In Aurenhall, a woman stands at an empty table on Fridays. I’d rather think about the trout.']],
 mvG1:[['','Am Teich hockt ein Mann mit einem gelben Südwester. Er sieht zuerst auf Kaels Stiefel.','A man in a yellow sou’wester is crouching by the pond. The first thing he looks at is Kael’s boots.'],
  ['Gottfried','Die kenne ich. Ich bin zu spät los, wegen des Fasses. Die anderen waren schon auf dem Weg zum Kloster. Ich lag unter meinem Boot, und die sind daran vorbeigegangen. Sehr langsam.','I know those. I set out too late, on account of the barrel. The others were already on their way to the monastery. I was lying under my boat, and they walked right past. Very slowly.'],
  ['K','Ich habe niemanden gesehen.','I didn’t see anyone.'],
  ['Gottfried','Das war ja mein Glück.','Lucky for me.'],
  ['','Kael legt das rote Buch vor ihn hin. Gottfried wird so rot wie der Einband.','Kael sets the red book down in front of him. Gottfried turns as red as the cover.'],
  ['Gottfried','Habt Ihr das gelesen?','Did you read it?'],
  ['K','Ja.','Yes.'],
  ['Gottfried','Alles?','All of it?'],
  ['K','Neunzehn Jahre.','Nineteen years.'],
  ['Gottfried','Weiß sie, wo ich bin?','Does she know where I am?']],
 mvG1t:[['K','Ich habe ihr gesagt, du bist tot. Ich habe es geglaubt.','I told her you were dead. I believed it.'],
  ['','Gottfried sagt lange nichts. Die Forelle kommt nachsehen, was los ist.','Gottfried says nothing for a long time. The trout comes to see what’s going on.'],
  ['Gottfried','Hat sie geweint?','Did she cry?'],
  ['K','Sie hat den Fisch gerade gerückt. Und jeden Freitag stellt sie einen leeren Korb neben sich. Dahin darf keiner.','She straightened the fish. And every Friday she puts an empty basket beside her. Nobody’s allowed to stand there.'],
  ['Gottfried','Neben sich? ...Ich durfte immer nur davor stehen.','Beside her? ...I was only ever allowed to stand in front.']],
 mvG1r:[['K','Ich habe ihr gesagt, du bist verreist.','I told her you’d gone traveling.'],
  ['Gottfried','Verreist? Ich? Ich war noch nie weiter als Aurenhall. Das glaubt sie nie.','Traveling? Me? I’ve never been farther than Aurenhall. She’ll never believe that.'],
  ['K','Sie wirft jeden Freitag eine Münze in ein Glas. Für dich. Es sind schon zwei Gläser.','Every Friday she drops a coin into a jar. For you. She’s on her second jar.'],
  ['Gottfried','Dann ist sie böse auf mich.','So she’s angry with me.'],
  ['K','Sehr.','Very.'],
  ['Gottfried','Gut. Dann denkt sie an mich.','Good. Then she’s thinking of me.']],
 mvG1n:[['K','Nein. Sie fragt nach dir. Das Geld will sie nicht zurück.','No. She’s asking about you. She doesn’t want the money back.'],
  ['Gottfried','Nicht? Dann ist es ernst.','She doesn’t? Then it’s serious.']],
 mvG2:[['Gottfried','Ich kann nicht in die Stadt. Mich hält dort jeder Siegelträger für ein Monster. Aber Ihr könnt.','I can’t go into the city. Any seal bearer there would take me for a monster. But you can.'],
  ['K','Mich suchen sie auch.','They’re after me, too.'],
  ['Gottfried','Dann passt es ja. Gebt ihr das Buch. Nein. Doch. Gebt es ihr, bevor ich es mir anders überlege.','Then you’re just right for it. Give her the book. No. Yes. Give it to her before I change my mind.']],
 mvG3:[['Gottfried','Habt Ihr es ihr schon gegeben? Hat sie etwas gesagt? Nein, sagt es mir nicht. Doch.','Have you given it to her yet? Did she say anything? No, don’t tell me. Yes, do.']],
 // --- die Wahrheit ---
 mvE0:[['Veronika','Ihr habt etwas. Ich sehe das. Ich sehe auch bei Fischen, ob sie etwas haben.','Something’s up with you. I can tell. I can tell with fish, too.']],
 mvE1t:[['K','Er lebt.','He’s alive.'],
  ['','Veronika nimmt einen Karpfen und haut ihn Kael um die Ohren. Dann hält sie sich an Kaels Ärmel fest und lässt lange nicht los.','Veronika picks up a carp and smacks Kael across the face with it. Then she grabs hold of Kael’s sleeve and doesn’t let go for a long time.'],
  ['Veronika','Drei Mal habe ich eine Kerze angezündet. Drei Mal! Fünf Gold das Stück!','I lit a candle for him three times. Three times! At five gold apiece!'],
  ['K','Er ist im Kloster Morgenstein. Er ist vor uns geflohen. Vor mir.','He’s at Morgenstein Monastery. He fled from us. From me.'],
  ['Veronika','Und Ihr habt geglaubt, er wäre tot.','And you believed he was dead.'],
  ['K','Es war leichter als nachzusehen.','It was easier than looking.']],
 mvE1r:[['K','Er ist nicht verreist. Ich habe Euch angelogen.','He isn’t traveling. I lied to you.'],
  ['Veronika','Das weiß ich. Schon seit Ihr es gesagt habt. Ich habe nur gewartet, ob Ihr es noch einmal versucht.','I know. I’ve known since you said it. I was only waiting to see if you’d try again.'],
  ['K','Ich dachte, er ist tot. Ich wollte es Euch nicht sagen. Er ist aber im Kloster Morgenstein. Er ist vor uns geflohen. Vor mir.','I thought he was dead. I didn’t want to tell you. But he’s at Morgenstein Monastery. He fled from us. From me.'],
  ['','Veronika nimmt das Glas und schüttelt es. Es klingt nach vielen Freitagen.','Veronika picks up the jar and shakes it. It sounds like a great many Fridays.'],
  ['Veronika','Danke. Das war die bessere Lieferung.','Thank you. That was the better delivery.']],
 mvE1n:[['K','Er lebt. Er ist im Kloster Morgenstein. Er ist vor den Rittern geflohen. Ich war einer davon.','He’s alive. He’s at Morgenstein Monastery. He fled from the knights. I was one of them.',()=>!S.fem],
  ['K','Er lebt. Er ist im Kloster Morgenstein. Er ist vor den Rittern geflohen. Ich war eine davon.','He’s alive. He’s at Morgenstein Monastery. He fled from the knights. I was one of them.',()=>!!S.fem],
  ['Veronika','Und jetzt bringt Ihr mir Bescheid.','And now you’re the one who brings me word.'],
  ['K','Es stand in seinem Buch, dass einer es tun muss.','It said in his book that someone has to.']],
 mvE2:[['','Kael gibt ihr das rote Buch. Veronika schlägt es irgendwo auf und liest. Sie blättert um. Sie blättert noch einmal um.','Kael gives her the red book. Veronika opens it somewhere and reads. She turns a page. She turns another.'],
  ['Veronika','„Hat gelacht.“ „Hat gelacht.“ „Hat nicht gelacht. Rücken.“ Das hat er aufgeschrieben?','“She laughed.” “She laughed.” “She didn’t laugh. Her back.” He wrote that down?'],
  ['K','Jeden Freitag.','Every Friday.'],
  ['Veronika','Und ich dachte, er zählt den Fisch.','And I thought he was counting the fish.'],
  ['','Sie lacht. Es klingt ein bisschen eingerostet. Drüben am Brunnen dreht sich eine Wache um.','She laughs. It sounds a little rusty. Over by the fountain, a guard turns around.'],
  ['','Dann holt sie einen Stift hinter dem Ohr hervor und schreibt selbst eine Zeile hinein. Kael darf sie nicht lesen.','Then she takes the pencil from behind her ear and writes a line in it herself. Kael isn’t allowed to read it.'],
  ['Veronika','Freitags mache ich ab jetzt zu. Zum Kloster ist es ein weiter Weg, da muss ich früh los. Hier, den hat er mir einmal geschnitzt. Damals habe ich gesagt, was soll ich mit einer Gräte.','From now on I’m closed on Fridays. It’s a long way to the monastery, so I’ll have to leave early. Here, he carved this for me once. Back then I said, what am I supposed to do with a fishbone?'],
  ['Veronika','Nehmt Ihr ihn. Er soll mir einen neuen machen.','You take it. He can make me a new one.']],
 mvVn:[['Veronika','Seht mich nicht so an. Ich lache nicht. Es ist erst Mittwoch.','Don’t look at me like that. I’m not laughing. It’s only Wednesday.']],
 mvVn2:[['Veronika','Er schreibt jetzt auch auf, was ich anhabe. Ich musste mir ein zweites Kleid kaufen.','He writes down what I’m wearing now, too. I had to buy a second dress.']],
 mvZettel:[['','Auf dem Tisch liegt ein Zettel: „Freitags geschlossen. Es gibt Wichtigeres als Fisch.“','There’s a note on the table: “Closed Fridays. Some things matter more than fish.”']],
 mvZu1:[['','Veronika und Gottfried sitzen am Teich und sehen ins Wasser. Zwischen ihnen steht ein Korb. Es ist Brot darin.','Veronika and Gottfried sit by the pond, looking into the water. There’s a basket between them. It has bread in it.'],
  ['Gottfried','Heute hat sie viermal gelacht. Einmal über die Forelle, dreimal über mich.','She’s laughed four times today. Once at the trout, three times at me.'],
  ['Veronika','Fünfmal. Du hast nicht aufgepasst.','Five times. You weren’t paying attention.']],
 mvGn:[['Gottfried','Noch zwei Tage bis Freitag. Oder einer. Die Forelle ist auch schon ganz aufgeregt.','Two more days till Friday. Or one. The trout’s all excited, too.']],
 // --- Markttag ---
 mvLu:[['Ludolf','Kosten kostet nichts! Außer, Ihr kostet zweimal.','Tasting is free! Unless you taste twice.'],['','Kael kostet zweimal.','Kael tastes twice.']],
 mvLu2:[['Ludolf','Der da ist zwölf Jahre alt. Ich habe ihn aufwachsen sehen.','That one’s twelve years old. I watched it grow up.']],
 mvBe:[['Berthild','Eier! Frische Eier! Vorsicht, das da hat gerade geklopft.','Eggs! Fresh eggs! Careful, that one just knocked.']],
 mvBe2:[['Berthild','Früher haben wir hier vierzig Stände gehabt. Jetzt kommen viele nicht mehr durch die Tore. Aber die Hennen legen weiter, die lesen keine Erlasse.','We used to have forty stalls here. A lot of folks don’t get through the gates anymore. But the hens keep laying. They don’t read decrees.']],
 mvFi:[['Fiedler','Ich spiele alles, was Ihr hören wollt. Solange es dieses Lied ist.','I’ll play anything you like. As long as it’s this song.']],
 mvFi2:[['Fiedler','Das Lied aus den Grenzlanden darf ich nicht mehr spielen. Darum lasse ich es weg und mache an der Stelle eine Pause. Die Leute summen sie von selbst.','I’m not allowed to play the song from the borderlands anymore. So I leave it out and pause instead. People hum it on their own.']],
 mvWache:[['','Am Brunnen steht eine Wache. Sie sieht nicht auf. Sie zählt Münzen.','A guard is standing by the fountain. The guard doesn’t look up. The guard is counting coins.'],['Wache','Der Brunnen ist gesperrt. Münzen könnt Ihr mir geben, ich werfe sie hinein. Meistens.','The fountain’s closed off. You can give me your coins and I’ll throw them in. Mostly.']]
});

/* ---------- Fisch am Freitag ---------- */
const mvLies=async wie=>{await sz(wie);await sz('mvBuch2');S.flags.mvBuch=1;save()};
async function mvVeronika(){
  const f=S.flags;
  if(f.mvEnde)return szReihe('mvVn',['mvVn','mvVn2']);
  if(!hwWeg()){
    if(f.mvWahl)return szReihe('mvT',f.mvWahl===1?['mvT1','mvT2']:['mvR1','mvR2']);
    if(!f.mvQ){await sz('mvV1');f.mvQ=1;sfx('ok');save();return}
    if(f.mvQ===1)return sz('mvV1b');
    await sz('mvV2');
    const r=await ask('Was sagt Kael ihr?',['Er ist tot','Er ist verreist']);
    f.mvWahl=r===1?2:1;await sz(r===1?'mvReise':'mvTot');S.gold+=250;sfx('ok');toast('+250 Gold');save();return}
  if(!f.mvW){
    f.mvW=1;
    if(f.mvWahl){await sz('mvW1');await sz(f.mvWahl===1?'mvW1t':'mvW1r')}
    else if(f.mvQ){await sz('mvW2');await sz(f.mvQ===2?'mvW2b':'mvW2a')}
    else{await sz('mvW3');f.mvQ=1}
    sfx('ok');save();if(f.mvQ===2&&!f.mvBuch)await mvLies('mvBuch0');return}
  if(!f.mvG)return sz('mvWw');
  f.mvEnde=1;f.mvEt=nachtNr();await sz('mvE0');await sz(f.mvWahl===1?'mvE1t':f.mvWahl===2?'mvE1r':'mvE1n');await sz('mvE2');await gainGear('mvgraete','Geschenkt');save();
}
async function mvFass(){
  const f=S.flags;
  if(hwWeg()){if(!f.mvQ)return sz('mvB0r');await mvLies('mvBuch1');f.mvQ=2;sfx('ok');save();return}
  if(f.mvQ!==1||!S.seal)return sz('mvB0');
  await sz('mvB1');f.mvQ=2;sfx('ok');save();
}
async function mvGottfried(){
  const f=S.flags;
  if(S.seal)return Math.random()<.5?say('Schatten',garble(SZ.mvGS1[0][1],GP())):sz('mvGS2');
  if(f.mvEnde)return mvFort()?sz('mvZu1'):sz('mvGn');
  if(f.mvG)return sz('mvG3');
  if(!f.mvBuch||!f.mvW)return szReihe('mvG0',['mvG0','mvG0b']);
  f.mvG=1;await sz('mvG1');await sz(f.mvWahl===1?'mvG1t':f.mvWahl===2?'mvG1r':'mvG1n');await sz('mvG2');sfx('ok');save();
}

/* ---------- Figuren und Dinge ---------- */
function mvEnts(a){
  const f=S.flags,m=S.map,w=hwWeg(),p=(id,x,y,o)=>a.push({id,x,y,...o}),s=k=>()=>sz(k),r=(id,k)=>()=>szReihe(id,k),
    breit=(id,x,y,b,o)=>{p(id,x,y,{...o,b});for(let i=1;i<b;i++)p(id+'_'+i,x+i,y,{spot:1,talk:o.talk})};
  if(m==='stadt'){
    const b=a.find(e=>e.id==='sp_sonnenbrunnen13_11');if(b)b.ortsname='Marktviertel';
    if(!mvOffen())return;
    // Ein Brottisch und ein Aschehaufen aus dem Aufstand machen Platz; davon stehen noch andere da (ortswandel.js)
    for(let i=a.length-1;i>=0;i--)if(a[i].id==='owbr9'||a[i].id==='owas10')a.splice(i,1);
    // Veronika steht hinter dem Tisch, man redet über ihn hinweg. Rechts neben ihr ist Gottfrieds Platz
    const fort=mvFort(),red=fort?s('mvZettel'):mvVeronika;
    breit('mvtisch',8,13,2,{prop:'mvtisch',v:fort?2:f.mvQ||f.mvEnde?1:0,talk:red});
    if(!fort)p('veronika',9,12,{look:'veronika',talk:mvVeronika});
    if(f.mvWahl&&!f.mvEnde&&!a.some(e=>e.x===10&&e.y===12))p('mvplatz',10,12,{prop:'mvplatz',v:f.mvWahl,talk:s(f.mvWahl===1?'mvKorb':'mvGlas')});
    if(w)for(const x of[12,14])p('mvwache'+x,x,9,{look:'wache',talk:s('mvWache')});
    if(mvMarkt()){
      breit('mvkaese',2,10,2,{prop:'mvkaese',talk:r('mvLu',['mvLu','mvLu2'])});p('mvludolf',3,9,{look:'mvludolf',talk:r('mvLu',['mvLu','mvLu2'])});
      p('mveier',21,11,{prop:'mveier',talk:r('mvBe',['mvBe','mvBe2'])});p('mvberthild',22,11,{look:'mvberthild',talk:r('mvBe',['mvBe','mvBe2'])});
      p('mvfiedler',14,9,{look:'mvfiedler',talk:r('mvFi',['mvFi','mvFi2'])});p('mvhut',13,9,{prop:'mvhut',talk:r('mvFi',['mvFi','mvFi2'])})}
  }
  if(m==='bucht'&&f.hauke&&(f.mvQ||0)<2)p('mvfass',5,3,{prop:'mvfass',talk:mvFass});
  if(m==='kloster'&&f.hauke){
    p('gottfried',9,8,{look:'gottfried',shadow:!!S.seal,talk:mvGottfried});
    if(!S.seal&&mvFort()&&mvOffen())p('veronika',9,9,{look:'veronika',talk:s('mvZu1')})}
}
{const alt=ents;ents=function(){const a=alt();if(hwFrei())mvEnts(a);return a}}
// Den Tisch das erste Mal sehen, und an Markttagen eine kurze Ansage
{const alt=onEnter;onEnter=async function(){
  if(S.map==='stadt'&&mvOffen()){const f=S.flags;f.mvDa=1;if(mvMarkt()&&f.mvT!==nachtNr()){f.mvT=nachtNr();toast('Heute ist Markttag')}}
  return alt()}}

/* ---------- Ziele ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt(),f=S&&S.flags;if(!hwFrei()||!f.mvDa||f.mvEnde||f.endB&&!f.route)return s;
  const z=(t,map,id)=>s.push(nz('mvz','Fisch am Freitag: '+t,{map,id}));
  if(auAktiv()){if(f.mvQ&&!f.mvWahl)s.push(nz('mvz','Fisch am Freitag: Der Markt ist gerade geschlossen.'));return s}
  if(hwKann()){
    if(!f.mvQ)s.push(nz('mvz','Auf dem Markt von Aurenhall steht eine Fischfrau vor einem leeren Tisch.',{map:'stadt',id:'veronika'}));
    else if(f.mvQ===1)z('Sieh in der Möwenbucht neben dem obersten Haus nach.','bucht','mvfass');
    else if(!f.mvWahl)z('Bring Veronika das Fass.','stadt','veronika')}
  else if(hwWeg()){
    if(!f.mvW)z('Veronika steht noch immer am Fischtisch in Aurenhall.','stadt','veronika');
    else if(!f.mvBuch)z('Sieh in der Möwenbucht neben dem obersten Haus nach.','bucht','mvfass');
    else if(!f.mvG)z('Such Gottfried im Kloster Morgenstein.','kloster','gottfried');
    else z('Bring Veronika das rote Buch.','stadt','veronika')}
  return s}}

/* ---------- Abspann ---------- */
const MV_ABS={n:'Fisch am Freitag',ton:'morgen',bg:['huegel'],p:[['haus',150,{w:40}]],f:[['veronika',100,'idle'],['gottfried',78,'idle',0,1.5]],t:['Gottfried zog nach Aurenhall und stand von da an hinter dem Tisch. Das rote Buch führten sie zu zweit weiter. „Freitag. Vierzig Heringe. Hat gelacht. Er auch.“','Gottfried moved to Aurenhall and from then on stood behind the table. The two of them kept the red book together. “Friday. Forty herring. She laughed. So did he.”']};
I18N_D[MV_ABS.t[0]]=MV_ABS.t[1];
{const alt=absTafeln;absTafeln=function(art){
  const T_=alt(art);if(art==='licht'||!S.flags.mvEnde)return T_;
  T_.splice(Math.max(0,T_.length-1),0,{...MV_ABS,t:MV_ABS.t[0]});return T_}}

/* ---------- Tagebuch ---------- */
TB.push({k:'mvz1',w:f=>f.mvWahl===1,n:'Fisch am Freitag',t:['Ich habe einer Fischfrau gesagt, dass ihr Lieferant tot ist. Er muss es sein, die Bucht war voller Monster. Sein Auftragsbuch war so verschmiert, dass ich nur die Zahlen lesen konnte. Sie sagt, er schreibt wie gestochen.'],r:'Es war nicht verschmiert.'},
 {k:'mvz2',w:f=>f.mvWahl===2,n:'Fisch am Freitag',t:['Ich habe einer Fischfrau gesagt, dass ihr Lieferant verreist ist. Ich wollte ihr nicht wehtun. Jetzt wirft sie jeden Freitag eine Münze in ein Glas. Ich glaube, das ist schlimmer.'],r:'Sie hat es die ganze Zeit gewusst.'},
 {k:'mvz3',w:f=>f.mvBuch,n:'Das rote Buch',t:['Neunzehn Jahre lang hat ein Fischer aufgeschrieben, ob eine Frau gelacht hat. Am Rand steht alles, was wichtig ist. Mein Siegel hat mir nur die Zahlen gelassen.']});

/* ---------- Englisch ---------- */
wrEN({
 'Marktviertel':'Market Quarter','Grätenring':'Fishbone Ring','Veronika':'Veronika','Gottfried':'Gottfried','Ludolf':'Ludolf','Berthild':'Berthild','Fiedler':'Fiddler','Heute ist Markttag':'It’s market day today',
 'Was sagt Kael ihr?':'What does Kael tell her?','Er ist tot':'He’s dead','Er ist verreist':'He’s gone traveling',
 'Auf dem Markt von Aurenhall steht eine Fischfrau vor einem leeren Tisch.':'At the market in Aurenhall, a fishwife is standing at an empty table.',
 'Fisch am Freitag: Der Markt ist gerade geschlossen.':'Fish on Friday: The market is closed right now.',
 'Fisch am Freitag: Sieh in der Möwenbucht neben dem obersten Haus nach.':'Fish on Friday: Look beside the topmost house in Gull Bay.',
 'Fisch am Freitag: Bring Veronika das Fass.':'Fish on Friday: Take the barrel to Veronika.',
 'Fisch am Freitag: Veronika steht noch immer am Fischtisch in Aurenhall.':'Fish on Friday: Veronika is still standing at the fish table in Aurenhall.',
 'Fisch am Freitag: Such Gottfried im Kloster Morgenstein.':'Fish on Friday: Find Gottfried at Morgenstein Monastery.',
 'Fisch am Freitag: Bring Veronika das rote Buch.':'Fish on Friday: Take the red book to Veronika.',
 'Fisch am Freitag':'Fish on Friday','Das rote Buch':'The Red Book',
 'Ich habe einer Fischfrau gesagt, dass ihr Lieferant tot ist. Er muss es sein, die Bucht war voller Monster. Sein Auftragsbuch war so verschmiert, dass ich nur die Zahlen lesen konnte. Sie sagt, er schreibt wie gestochen.':'I told a fishwife that her supplier is dead. He must be, the bay was full of monsters. His order book was so smeared that I could only read the numbers. She says he has beautiful handwriting.',
 'Es war nicht verschmiert.':'It wasn’t smeared.',
 'Ich habe einer Fischfrau gesagt, dass ihr Lieferant verreist ist. Ich wollte ihr nicht wehtun. Jetzt wirft sie jeden Freitag eine Münze in ein Glas. Ich glaube, das ist schlimmer.':'I told a fishwife that her supplier has gone traveling. I didn’t want to hurt her. Now she drops a coin into a jar every Friday. I think that’s worse.',
 'Sie hat es die ganze Zeit gewusst.':'She knew all along.',
 'Neunzehn Jahre lang hat ein Fischer aufgeschrieben, ob eine Frau gelacht hat. Am Rand steht alles, was wichtig ist. Mein Siegel hat mir nur die Zahlen gelassen.':'For nineteen years, a fisherman wrote down whether a woman laughed. Everything that matters is in the margins. My seal left me only the numbers.'
});
