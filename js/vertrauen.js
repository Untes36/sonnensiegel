// Sunseal · Vertrauen: Jeder Gefährte beurteilt Kaels Taten auf seine Art. Herzen im Gruppenmenü, Hinweis bei jeder Änderung.
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach siegespose.js, vor start.js).
/* Vertrauen (0 bis 5 Herzen) = Gespräche am Lagerfeuer (S.bond, steigt nur) + Urteil über Kaels Taten (-3 bis +3).
   S.bond bleibt der Zähler der Gespräche. Daran hängen weiter: das nächste Gespräch, Techniken, Begleiterquests, eigene Kapitel.
   Gelerntes geht also nie verloren. Am ganzen Vertrauen (vtWert) hängen: Siegesposen und ob Cassian und Hasel bei Kael bleiben.
   VT_TATEN: [Kennung, Bedingung(f = S.flags), {Gefährte: [Punkte, Deutsch, Englisch]}]
     Kennung    steht im Spielstand (S.vt), nicht ändern
     Text       ein kurzer Satz des Gefährten; er sagt ihn unterwegs, danach steht er unter „Status“.
                Solange das Siegel hält, darf er nicht verraten, was es verbirgt.
   Eine Tat zählt nur für Gefährten, die gerade in der Gruppe sind, und nur solange ihre Bedingung stimmt.
   S.vt = {g:{Kennung:1 bemerkt}, p:{Gefährte:[Kennungen in der Reihenfolge, in der sie passiert sind]}}
   Alte Spielstände: Alle bisherigen Taten gelten beim ersten Schritt ohne Hinweis für alle, die schon dabei sind.
   Neuer Gefährte: Sätze in VT_TATEN und ein Buchstabe in UW_WER (unterwegs.js). */

const VT_MAX=5,VT_TAT=3;
const VT_START={tarek:2,wolf:2};// Tarek hat keine Gespräche am Lagerfeuer, Nox hängt von Anfang an an Kael
const VT_TATEN=[
 ['jostFrei',f=>f.jostFrei,{
  lyra:[1,'Du hast Jost laufen lassen. Das war gut von dir.','You let Jost go. That was good of you.'],
  cassian:[-1,'Ein Räuber gehört vor den Richter, Kael. Auch ein netter.','A robber belongs before a judge, Kael. Even a nice one.'],
  hasel:[1,'Jost hat sein Brot geteilt. Wer teilt, darf auch weiterwachsen!','Jost shared his bread. Anyone who shares gets to keep growing!']}],
 ['jostTurm',f=>f.jostOrden,{
  lyra:[-1,'Jost hat den Leuten Brot gegeben. Und wir geben ihn dem Turm.','Jost gave people bread. And we gave him to the tower.'],
  cassian:[1,'Ihr habt Euch an das Gesetz gehalten, Kael. Darauf kann man bauen.','You kept to the law, Kael. A man can rely on that.']}],
 ['keine',f=>f.bericht1===1,{
  lyra:[-1,'„Keine Überlebenden.“ Hast du überhaupt nachgesehen?','“No survivors.” Did you even check?'],
  brann:[-1,'Genau so ein Bericht liegt über Kessel im Schrank, {Kleiner|Kleine}.','There’s a report just like that about Kessel in some cabinet, kid.'],
  cassian:[1,'Ihr habt unterschrieben, ohne zu zögern. So fest möchte ich auch glauben.','You signed without hesitating. I wish my faith were that firm.']}],
 ['geflohen',f=>f.bericht1===2,{
  lyra:[1,'Du hast „geflohen“ geschrieben, obwohl es dir Ärger bringt.','You wrote “fled,” even though it’ll get you in trouble.'],
  brann:[1,'Ein ehrliches Wort in einem Ordensbericht. Dass ich das noch erlebe.','One honest word in an Order report. Never thought I’d live to see it.']}],
 ['hedda',f=>f.kreisHilfe,{
  morla:[1,'Du warst gut zur alten Hedda. Das spricht sich herum unter Hexen.','You were good to old Hedda. Word gets around among witches.'],
  hasel:[1,'Du hast Hedda geholfen! Bei ihr riecht es wie zu Hause. Komisch, oder?','You helped Hedda! Her place smells like home. Funny, isn’t it?']}],
 ['heddaV',f=>f.kreisVerrat,{
  lyra:[-2,'Hedda hat dir vertraut, Kael. Ich tue das auch. Noch.','Hedda trusted you, Kael. So do I. For now.'],
  brann:[-1,'Eine alte Frau verpfiffen. Dafür braucht man keinen Ritter.','Ratting out an old woman. You don’t need a knight for that.'],
  ivette:[-1,'Sie hat Euch doch Tee gekocht. Ich verstehe es nicht.','But she made you tea. I don’t understand.'],
  morla:[-2,'Erst Hedda. Und wann bin ich dran, Ritterlein?','First Hedda. And when is it my turn, little knight?'],
  hasel:[-1,'Hedda hat mir gezeigt, wie man Knoten bindet. Wer zeigt mir jetzt den nächsten?','Hedda showed me how to tie knots. Who’s going to show me the next one?']}],
 ['gesaV',f=>f.gesaV===1,{
  lyra:[-2,'Gesa hat geweint, Kael. Und du hast gegen sie ausgesagt.','Gesa was crying, Kael. And you testified against her.'],
  brann:[-2,'Drei Worte von dir, und Gesa ist weg. So hat Kessel auch angefangen.','A few words from you, and Gesa’s gone. That’s how Kessel started, too.'],
  serana:[-1,'Ich lüge ja viel, Kael. Aber nie, damit jemand abgeholt wird.','I lie a lot, Kael. But never to get someone taken away.'],
  ivette:[-1,'Ich bete heute für Gesa. Und ein bisschen für Euch.','I’ll be praying for Gesa tonight. And a little for you.'],
  morla:[-2,'Kräuter in der Hand, und schon ist man schuldig. Das kenne ich.','Herbs in her hand, and that’s all it takes to be guilty. I know that story.'],
  sigrun:[-1,'Ein Zeuge soll die Wahrheit sagen. Nicht das, was der Kläger hören will.','A witness should tell the truth. Not what the accuser wants to hear.'],
  hasel:[-1,'Gesa hatte so schöne Wurzeln. Wer gießt die jetzt?','Gesa had such lovely roots. Who’s going to water them now?'],
  levin:[-1,'Sie hatte nur Wurzeln in der Hand. Ich habe genau hingesehen.','All she had in her hand was roots. I looked closely.']}],
 ['gesaL',f=>f.gesaV===2,{
  lyra:[1,'Du hast für Gesa gelogen. Es war die beste Lüge, die ich je gehört habe.','You lied for Gesa. It was the best lie I’ve ever heard.'],
  brann:[1,'Dem Inquisitor ins Gesicht gelogen. Aus dir wird noch was, {Kleiner|Kleine}.','Lied right to the inquisitor’s face. There’s hope for you yet, kid.'],
  serana:[1,'Sauber gelogen, Kael. Ich hätte Euch beinahe selbst geglaubt.','A fine lie, Kael. You almost had me believing it.'],
  ivette:[1,'Ihr habt Gesa beschützt. Ich glaube, das Licht hat weggehört.','You protected Gesa. I think the Light chose not to listen.'],
  morla:[1,'Du hast eine Kräuterfrau gedeckt. Meine Mutter hätte dir Suppe gekocht.','You covered for an herb woman. My mother would have made you soup.'],
  hasel:[1,'Gesa ist noch da! Und ihre Wurzeln auch!','Gesa’s still here! And so are her roots!'],
  levin:[1,'Du hast nicht gesagt, was dein Siegel dir gezeigt hat. Danke.','You didn’t tell them what your seal showed you. Thank you.']}],
 ['gesaK',f=>f.gesaV===3,{
  lyra:[1,'Du hast dich vor Gesa gestellt. Einfach so.','You stood up for Gesa. Just like that.'],
  brann:[2,'Einen Inquisitor fortgejagt. Dafür geb ich dir einen aus, {Kleiner|Kleine}.','Chased off an inquisitor. I’m buying you a drink for that, kid.'],
  cassian:[-1,'Das waren unsere Leute, Kael. Warum habt Ihr gegen sie gekämpft?','Those were our own men, Kael. Why did you fight them?'],
  morla:[1,'Den Inquisitor vom Hof gejagt! Das hätte ich gern gemalt.','Chased the inquisitor right off the farm! I’d love a painting of that.'],
  sigrun:[2,'Nicht gelogen, nicht verhandelt. Hingestellt. So macht man das bei uns.','No lying, no bargaining. You stood your ground. That’s how we do it up north.'],
  levin:[1,'Du hast dich vor sie gestellt. Ich hätte das auch tun sollen, früher.','You stood in front of her. I should have done that myself, long ago.']}],
 ['bootV',f=>f.boot===1,{
  lyra:[-1,'Du hast ihnen gezeigt, wohin das Boot fährt. Es fuhr doch nur weg.','You showed them where the boat was heading. It was only leaving.'],
  brann:[-2,'Wer schon im Boot sitzt, hat verloren. Dem schickt man keinen hinterher.','Anyone who’s already in the boat has lost. You don’t send men after them.'],
  sigrun:[-1,'Auf Fliehende macht man keine Jagd. Das ist Arbeit für Hunde.','You don’t hunt those who flee. That’s work for dogs.'],
  levin:[-2,'Ich habe das Boot auch gesehen, Kael. Ich sage dir ein andermal, was ich gesehen habe.','I saw the boat, too, Kael. I’ll tell you what I saw some other time.']}],
 ['bootS',f=>f.boot===2,{
  lyra:[1,'Du hast das Boot gesehen und nichts gesagt. Ich habe es gemerkt.','You saw the boat and said nothing. I noticed.'],
  brann:[1,'Kein Wort über das Boot. Gut so. Manchmal ist Schweigen eine Heldentat.','Not a word about the boat. Good. Sometimes keeping quiet is a heroic deed.'],
  levin:[1,'Du hast das Boot fahren lassen. Heute schlafe ich besser.','You let the boat go. I’ll sleep better tonight.']}],
 ['famV',f=>f.fam===3,{
  lyra:[-2,'Sie hatten Angst vor uns, Kael. Und sie hatten recht.','They were afraid of us, Kael. And they were right.'],
  brann:[-2,'Die Linds standen schon am Tor. Einen Schritt noch. Den hast du ihnen genommen.','The Linds were already at the gate. One more step. You took that from them.'],
  serana:[-1,'Man verkauft vieles, Kael. Aber keine Leute.','There’s plenty one can sell, Kael. But not people.'],
  ivette:[-2,'Ich konnte ihnen nicht in die Augen sehen. Könnt Ihr es?','I couldn’t look them in the eye. Can you?'],
  morla:[-1,'Ausgeliefert. So ein kurzes Wort für so viele Leute.','Handed over. Such small words for so many people.'],
  sigrun:[-2,'Sie standen unter deinem Schutz. Bei uns verliert man dafür seinen Namen.','They were under your protection. Where I come from, you lose your name for that.'],
  hasel:[-1,'Sie haben gar nichts gemacht. Sie wollten nur woandershin.','They didn’t do anything. They just wanted to be somewhere else.'],
  levin:[-2,'Ich habe die Hände des Vaters gesehen. Leer waren sie.','I saw the father’s hands. They were empty.']}],
 ['famB',f=>f.fam===1,{
  lyra:[1,'Die Linds sind durch. Das vergesse ich dir nicht.','The Linds made it through. I won’t forget that.'],
  brann:[1,'Zweihundert Gold für fremde Leute. Und ich dachte, du bist geizig.','Two hundred gold for strangers. And here I thought you were cheap.'],
  serana:[1,'Ein Beutel Gold, zur rechten Zeit. Elegant, Kael. Das hätte von mir sein können.','A purse of gold at just the right moment. Elegant, Kael. I could have done it myself.'],
  ivette:[1,'Ihr habt Euer Gold für sie gegeben. Das war ein Gebet, auch ohne Worte.','You gave your gold for them. That was a prayer, even without words.'],
  hasel:[1,'Die Linds dürfen woanders Wurzeln schlagen!','The Linds get to put down roots somewhere else!'],
  levin:[1,'Zweihundert Gold, und keine Klinge gezogen. So geht es also auch.','Two hundred gold, and not one blade drawn. So it can be done that way, too.']}],
 ['famK',f=>f.fam===2,{
  lyra:[1,'Du hast für sie gekämpft. Gegen den Orden, Kael!','You fought for them. Against the Order, Kael!'],
  brann:[1,'Hast dich für die Linds geprügelt. Schulter an Schulter mit mir. Passt.','You got into a brawl for the Linds. Shoulder to shoulder with me. Suits me.'],
  cassian:[-1,'Wir haben gegen unsere eigenen Farben gekämpft. Mir ist nicht wohl dabei.','We fought against our own colors. I don’t feel right about it.'],
  sigrun:[2,'Du hast das Schwert für Leute gezogen, die nichts zahlen können. Respekt.','You fought for people who can’t pay you a thing. Respect.'],
  hasel:[1,'Die Linds dürfen woanders Wurzeln schlagen!','The Linds get to put down roots somewhere else!'],
  levin:[1,'Zum ersten Mal war ich froh, dass eine Klinge gezogen wurde.','For the first time, I was glad to see a blade drawn.']}],
 ['desertO',f=>f.desert===1,{
  lyra:[-1,'Emmerich wollte nur nicht mehr. Und wir bringen ihn zum Henker.','Emmerich just couldn’t go on. And we brought him to the hangman.'],
  brann:[-1,'Der Mann hatte genug. Das ist kein Verbrechen, das ist Verstand.','The man had had enough. That’s not a crime, that’s good sense.'],
  cassian:[1,'Es war schwer, aber es war Eure Pflicht. Ich hätte es nicht gekonnt.','It was hard, but it was your duty. I couldn’t have done it.'],
  sigrun:[-1,'Ich bin auch von einer Fahne weggegangen. Lieferst du mich auch aus?','I walked away from a banner once, too. Would you hand me over as well?'],
  levin:[-1,'Er hat aufgehört. Ich auch. Den Unterschied erklärst du mir bitte.','He quit. So did I. Please explain the difference to me.']}],
 ['desertF',f=>f.desert===2,{
  brann:[1,'Emmerich laufen lassen. Manche Kriege gewinnt man, indem man heimgeht.','You let Emmerich walk. Some wars you win by going home.'],
  cassian:[-1,'Er hat seinen Eid gebrochen, und Ihr lasst ihn gehen. Was ist meiner dann wert?','He broke his oath, and you let him go. Then what is mine worth?'],
  serana:[1,'Den Deserteur ziehen lassen. Weglaufen ist eine Kunst, schön, dass Ihr sie achtet.','You let the deserter go. Running away is an art, I’m glad you respect it.'],
  sigrun:[1,'Du hast den Deserteur gehen lassen. Gut. Eine Fahne ist nur Stoff.','You let the deserter go. Good. A banner is only cloth.'],
  levin:[1,'Du hast einen gehen lassen, der nicht mehr wollte. Das merke ich mir.','You let a man go who’d had enough. I’ll remember that.']}],
 ['kornK',f=>f.auEnde&&f.auKorn===1,{
  lyra:[-1,'Der König hat das Korn. Und unten in der Stadt zählen sie Krümel.','The King has the grain. And down in the city they’re counting crumbs.'],
  brann:[-1,'Korn für den Palast. Der König sah gar nicht hungrig aus.','Grain for the palace. The King didn’t look hungry to me.'],
  cassian:[1,'Der König hat sein Korn zurück. Er wird es gerecht verteilen. Bestimmt.','The King has his grain back. He’ll share it out fairly. Surely.'],
  ivette:[-1,'Ich habe die Schlange vor der Bäckerei gesehen. Sie wird jeden Tag länger.','I saw the line outside the bakery. It gets longer every day.']}],
 ['kornA',f=>f.auEnde&&f.auKorn===2,{
  lyra:[1,'Du hast die Tore aufgemacht, und alle durften essen. Alle!','You opened the gates, and everyone got to eat. Everyone!'],
  brann:[1,'Brot für die ganze Stadt. So sieht ein Sieg aus, {Kleiner|Kleine}.','Bread for the whole city. That’s what a victory looks like, kid.'],
  serana:[1,'Den König bestohlen, und die ganze Stadt sagt Danke. Ich werde neidisch.','You robbed the King, and the whole city says thank you. I’m getting jealous.'],
  ivette:[1,'Es hat überall nach Brot gerochen. Schöner als Weihrauch.','The whole city smelled of bread. Better than incense.'],
  sigrun:[1,'Du hast den Speicher geöffnet. Meine Schwester hätte dich umarmt.','You opened the granary. My sister would have hugged you.'],
  hasel:[1,'Korn ist zum Essen da! Oder zum Säen. Aber nicht zum Einsperren!','Grain is for eating! Or for sowing. But not for locking up!'],
  levin:[1,'Ein Tor öffnen statt einen Mann treffen. Das will ich auch lernen.','Opening a gate instead of striking a man. I want to learn that, too.']}],
 ['kornF',f=>f.auEnde&&f.auKorn===3,{
  lyra:[-2,'Du hast ihr Brot verbrannt, Kael. Ihr Brot!','You burned their bread, Kael. Their bread!'],
  brann:[-2,'Feuer. Schon wieder Feuer. Ich kann das nicht mehr riechen.','Fire. Fire again. I can’t stand the smell anymore.'],
  cassian:[-2,'Das Korn gehörte dem König und dem Volk. Warum habt Ihr es angezündet?','That grain belonged to the King and the people. Why did you set it on fire?'],
  serana:[-1,'Man stiehlt Korn, Kael. Man verbrennt es nicht. Das ist einfach schlechtes Handwerk.','One steals grain, Kael. One doesn’t burn it. That’s just poor workmanship.'],
  ivette:[-2,'Sie werden hungern. Hunger kann ich nicht heilen.','They’re going to starve. I can’t heal hunger.'],
  sigrun:[-1,'Wer Vorräte verbrennt, hat noch nie einen Winter gezählt.','Anyone who burns stores has never had to count the days of a winter.'],
  hasel:[-2,'Weißt du, wie lange ein Halm wächst? Und wie kurz er brennt?','Do you know how long a stalk takes to grow? And how quickly it burns?'],
  levin:[-2,'Ich habe früher mit Feuer etwas gemacht. Du machst damit nur etwas weg.','I used to make things with fire. You only use it to unmake them.']}],
 ['jonteV',f=>f.tvJunge===2,{
  lyra:[-2,'Jonte war doch nur der Küchenjunge.','Jonte was just the kitchen boy.'],
  brann:[-1,'Der Bengel hat Teller gespült. Teller, Kael.','The lad washed dishes. Dishes, Kael.'],
  ivette:[-1,'Seine Kiste steht noch in der Küche. Damit er an die Teller kam.','His crate is still in the kitchen. He stood on it to reach the plates.'],
  levin:[-1,'Er stand auf einer Kiste, um an die Teller zu kommen. Mehr war da nicht.','He stood on a crate to reach the plates. That’s all there was to see.']}],
 ['jonteG',f=>f.tvJunge===1||f.tvJunge===3,{
  lyra:[1,'Du hast Jonte nicht verraten. Danke.','You didn’t give Jonte away. Thank you.'],
  ivette:[1,'Der Küchenjunge summt wieder beim Abwaschen. Das wart Ihr.','The kitchen boy is humming over the dishes again. That was your doing.'],
  levin:[1,'Du hast bei Jonte weggesehen. Oder hingesehen. Ich bin nicht sicher.','You looked away from Jonte. Or you looked closely. I’m not sure which.']}],
 ['dachV',f=>f.owg_w1===2,{
  lyra:[-2,'Du hast die Wache gerufen. Wegen einem Dachboden.','You called the guards. Over an attic.'],
  brann:[-1,'Wer sich auf einem Dachboden versteckt, tut keinem was.','Somebody hiding in an attic isn’t hurting anyone.'],
  sigrun:[-1,'Wer sich versteckt, hat Angst. Das ist kein Grund, die Wache zu rufen.','People who hide are afraid. That’s no reason to call the guards.']}],
 ['dachG',f=>f.owg_w1===1,{
  lyra:[1,'Lotte winkt dir immer noch nach. Du hast es verdient.','Lotte is still waving after you. You’ve earned it.'],
  hasel:[1,'Lotte sagt, du bist nett. Ich habe gesagt: Weiß ich doch!','Lotte says you’re nice. I told her, I already know that!']}],
 ['haeuser',f=>f.owg_w2===2,{
  lyra:[-1,'Zwei Häuser, Kael. Die Betten waren noch warm.','Two houses, Kael. The beds were still warm.'],
  brann:[-1,'Leere Häuser hab ich genug gesehen. Hör auf, neue zu machen.','I’ve seen enough empty houses. Stop making new ones.'],
  cassian:[1,'Ihr habt den Siedlern Platz verschafft. So steht es im Befehl.','You made room for the settlers. Just as the orders say.'],
  levin:[-1,'Ich habe in die leeren Häuser gesehen. Da stand noch Suppe.','I looked inside the empty houses. There was still soup on the table.']}],
 ['spuren',f=>f.owg_w2===1,{
  brann:[1,'Den Spurensucher verjagt. Schnüffler konnte ich noch nie leiden.','You ran off that tracker. Never could stand snoops.'],
  sigrun:[1,'Du hast den Spurensucher fortgejagt. Klare Worte, das mag ich.','You sent the tracker packing. Plain speaking, I like that.']}],
 ['ennoV',f=>f.owg_m2===2,{
  lyra:[-2,'Enno wollte nur einmal rudern. Und du gibst seinen Brief weiter.','Enno only wanted to row once. And you passed on his letter.'],
  serana:[-1,'Fremde Briefe lese ich auch. Aber ich liefere sie nicht ab, Kael.','I read other people’s letters, too. But I don’t turn them in, Kael.'],
  hasel:[-1,'Enno hat mir eine Muschel geschenkt. Jetzt weiß ich nicht, wohin damit.','Enno gave me a seashell. Now I don’t know what to do with it.']}],
 ['ennoG',f=>f.owg_m2===1,{
  lyra:[1,'Enno durfte rudern. Hast du sein Gesicht gesehen?','Enno got to row. Did you see his face?'],
  hasel:[1,'Enno durfte rudern! Er hat gleich dreimal gewunken.','Enno got to row! He waved three whole times.']}],
 ['marken',f=>f.owg_a1===1,{
  ivette:[1,'Sechs Familien haben heute Brot. Ich habe mitgezählt.','Six families have bread today. I counted.'],
  brann:[1,'Brotmarken verteilt. Kein Lied wird davon singen. Ich merk’s mir trotzdem.','Handing out bread tokens. Nobody will sing about it. I’ll remember it anyway.']}],
 ['namen',f=>f.owg_a1===2,{
  ivette:[-1,'Ihr habt dem Schreiber drei Namen genannt. Ich höre sie immer noch.','You gave the clerk three names. I can still hear them.'],
  serana:[-2,'Namen verkauft man nicht. Fragt nicht, woher ich das weiß.','One doesn’t sell names. Don’t ask me how I know.']}],
 ['brotG',f=>f.owg_a2===1,{
  lyra:[1,'Du hast dich vor die Bäckerei gestellt. Ich war richtig stolz.','You stood up for the bakery. I was really proud.'],
  sigrun:[1,'Einer vor der Tür, zwanzig davor. Und du bist stehen geblieben.','One at the door, twenty outside. And you held your ground.']}],
 ['brotV',f=>f.owg_a2===2,{
  lyra:[-2,'Sie haben das Brot versteckt, weil sie Hunger haben. Nicht weil sie böse sind.','They hid the bread because they’re hungry. Not because they’re wicked.'],
  brann:[-2,'Dem Kornvogt das Brot gezeigt. Von mir kriegst du heute kein Bier.','Showing the grain reeve the bread. No beer from me tonight.'],
  ivette:[-1,'Ein Laib Brot ist kein Verrat. Oder habe ich das falsch gelernt?','A loaf of bread isn’t treason. Or was I taught wrong?'],
  serana:[-1,'Ein gutes Versteck verrät man nicht. Das ist fast das einzige Gebot, das ich halte.','One never gives away a good hiding place. It’s nearly the only commandment I keep.'],
  levin:[-1,'Das Brot war gut versteckt. Ich hätte es auch gesehen und nichts gesagt.','That bread was well hidden. I’d have seen it, too, and said nothing.']}],
 ['jobstG',f=>f.owg_a3===1,{
  cassian:[1,'Ihr habt das Feuer zugegeben, obwohl es niemand wusste. Das ist wahre Ehre.','You owned up to the fire, though nobody knew. That is true honor.'],
  sigrun:[1,'Du stehst zu dem, was du getan hast. Das können wenige.','You own up to what you’ve done. Few people can.'],
  lyra:[1,'Du hast für Jobst die Wahrheit gesagt. Das war mutig.','You told the truth for Jobst’s sake. That was brave.']}],
 ['jobstV',f=>f.owg_a3===2,{
  cassian:[-2,'Jobst war es nicht, Kael. Ihr wusstet es. Das kann ich nicht vergessen.','Jobst didn’t do it, Kael. You knew. I can’t forget that.'],
  sigrun:[-2,'Ein anderer büßt für dein Feuer. So etwas nennen wir im Norden Feigheit.','Another man pays for your fire. In the north we call that cowardice.'],
  lyra:[-1,'Jobst sitzt für dich im Kerker. Schläfst du gut?','Jobst is sitting in a cell for what you did. Do you sleep well?']}],
 ['gkLyraG',f=>f.gw_lyra===1,{lyra:[2,'Drei Schritte, hast du gesagt. Und du hast mich gehen lassen.','Three steps, you said. And you let me go.']}],
 ['gkLyraS',f=>f.gw_lyra===2,{lyra:[-2,'Sie hat gesungen, Kael. Du hast sie mitten im Lied vertrieben.','It was singing, Kael. You drove it off in the middle of the song.']}],
 ['gkBrannG',f=>f.gw_brann===1,{brann:[2,'Ich hab unterschrieben, weil du daneben gestanden hast. Allein hätt ich’s nicht gekonnt.','I signed because you were standing next to me. Couldn’t have done it alone.']}],
 ['gkBrannS',f=>f.gw_brann===2,{brann:[-2,'Das war mein Blatt, Kael. Meine Schuld. Die verbrennt man nicht einfach.','That was my sheet, Kael. My guilt. You don’t just burn that.']}],
 ['gkCassianG',f=>f.gw_cassian===1,{cassian:[2,'Ihr habt meine Männer nicht verraten. Das bleibt unter uns. Danke.','You didn’t betray my men. That stays between us. Thank you.']}],
 ['gkCassianS',f=>f.gw_cassian===2,{cassian:[-1,'Lennart und Oskar haben mir vertraut. Ich weiß, es war richtig. Es fühlt sich nur nicht so an.','Lennart and Oskar trusted me. I know it was right. It just doesn’t feel that way.']}],
 ['seranaV',f=>f.seranaVerz,{serana:[2,'Ihr habt mir verziehen. Das ist mir noch nie passiert. Es ist etwas unheimlich.','You forgave me. That’s never happened to me before. It’s a little unsettling.']}],
 ['gkSeranaG',f=>f.gw_serana===1,{serana:[1,'Ich habe das Buch noch. Niemand sonst hat je gefragt, wer dort gewohnt hat.','I still have the book. No one else ever asked who lived there.']}],
 ['gkSeranaS',f=>f.gw_serana===2,{serana:[-1,'Die Seite ist Asche. Die elf Türen zähle ich trotzdem noch jede Nacht.','The page is ash. I still count the eleven doors every night, though.']}],
 ['gkIvetteG',f=>f.gw_ivette===1,{ivette:[2,'Heute Nacht habe ich zum ersten Mal von zu Hause geträumt. Danke.','Last night I dreamed of home for the first time. Thank you.']}],
 ['gkIvetteS',f=>f.gw_ivette===2,{ivette:[-2,'Ihr habt das Heimweh wieder eingeschlossen. Ich höre es noch klopfen.','You locked the homesickness away again. I can still hear it knocking.']}],
 ['stimmeG',f=>f.hzV===2||f.hzV===4,{morla:[2,'Du hast mir die Stimme meiner Mutter gebracht. Dafür gibt es keinen Zauber und keinen Preis.','You brought me my mother’s voice. There’s no spell for that, and no price.']}],
 ['stimmeS',f=>f.hzV===3,{morla:[-1,'Da unten stand ein Glas, Ritterlein. Und du bist daran vorbeigegangen.','There was a jar down there, little knight. And you walked right past it.']}],
 ['topfG',f=>f.ubWe===1,{
  morla:[1,'Du hast Waldas Topf hingestellt. Hexensuppe macht satt, das vergessen alle.','You put out Walda’s pot. Witches’ soup fills bellies, everyone forgets that.'],
  hasel:[1,'Der Topf war leer und sauber! Das Schilf hat sogar abgewaschen!','The pot was empty and clean! The reeds even did the dishes!']}],
 ['topfS',f=>f.ubWe===2,{morla:[-1,'Eine Hexe kocht, und du kippst es weg. Hast du wenigstens probiert?','A witch cooks, and you pour it out. Did you at least taste it?']}],
 ['briefG',f=>f.ubSe===1,{wolf:[1,'*bringt Kael einen Stock und legt ihn ganz vorsichtig ab*','*brings Kael a stick and sets it down very carefully*']}],
 ['kuekenG',f=>f.ubKe===1,{
  hasel:[1,'Das Küken ist wieder bei seiner Mama! Ich habe kurz geweint. Vor Freude!','The chick is back with its mama! I cried a little. Happy tears!'],
  wolf:[1,'*wedelt und schnuppert an Kaels Händen, die nach Federn riechen*','*wags his tail and sniffs Kael’s hands, which smell of feathers*']}],
 ['kuekenS',f=>f.ubKe===3,{hasel:[-1,'Das Küken sitzt noch im Käfig. Ich höre es bis hierher.','The chick is still in that cage. I can hear it all the way from here.']}],
 ['wolfsblut',f=>f.halbwolf,{wolf:[1,'*sieht Kael lange in die Augen und lehnt sich an {ihn|sie}*','*looks Kael in the eyes for a long time, then leans against {him|her}*']}],
 ['schwur',f=>f.bund==='orden',{
  brann:[-2,'Du hast denen die Treue geschworen. Denen, die Kessel angezündet haben.','You swore loyalty to them. To the ones who burned Kessel.'],
  cassian:[1,'Ihr habt den Eid erneuert. Jetzt weiß ich wieder, wofür wir reiten.','You renewed the oath. Now I know again what we’re riding for.']}],
 ['kreis',f=>f.bund==='kreis',{
  cassian:[-1,'Ihr tragt jetzt Geweih statt Sonne. Ich bleibe. Aber fragt mich nicht, ob ich schlafe.','You wear antlers now instead of the sun. I’m staying. But don’t ask me if I’m sleeping.'],
  brann:[1,'Weg vom Orden. Wurde auch Zeit, {Kleiner|Kleine}.','Done with the Order. About time, kid.'],
  morla:[1,'Beim Alten Kreis! Willkommen bei den Leuten, die Kräuter beim Namen kennen.','With the Old Circle! Welcome to the folks who know herbs by name.'],
  hasel:[1,'Du riechst jetzt nach Rinde! Das steht dir.','You smell like bark now! It suits you.']}],
 ['frei',f=>f.bund==='',{
  serana:[1,'Niemandes Fahne mehr, Kael. So reist es sich leichter.','Nobody’s banner anymore, Kael. It makes for lighter travel.'],
  cassian:[-1,'Ihr gehört zu niemandem mehr. Wem gehört dann mein Eid?','You belong to no one now. Then who does my oath belong to?'],
  sigrun:[1,'Kein Wappen mehr? Dann sind wir schon zwei.','No crest anymore? That makes two of us.']}],
 ['listeD',f=>f.k8Wahl===1,{tarek:[1,'Die Namen hängen in der ganzen Stadt. Jetzt kann sie keiner mehr überblättern.','The names are up all over the city. Now nobody can just turn the page.']}],
 ['listeV',f=>f.k8Wahl===2,{tarek:[-1,'Du hast die Liste verbrannt. Ich hätte sie noch gebraucht, Kael.','You burned the list. I still needed it, Kael.']}],
 // Das Siegel ist ab: zählt zusätzlich, nicht nur bis VT_TAT
 ['siegel',f=>f.endB&&!S.seal,{
  lyra:[3,'Du hast es abgenommen, Kael. Jetzt siehst du mich wirklich an.','You took it off, Kael. Now you’re really looking at me.'],
  brann:[2,'Ich hab lange auf den Tag gewartet, {Kleiner|Kleine}. Jetzt gehen wir weiter. Zusammen.','I’ve waited a long time for this day, kid. Now we keep going. Together.'],
  cassian:[1,'Ich habe meines auch abgelegt. Haltet mich fest, wenn ich zu viel sehe.','I’ve taken mine off, too. Hold on to me if I see too much.'],
  serana:[1,'Ohne das Ding seht Ihr endlich müde aus. Willkommen unter den Menschen.','Without that thing, you finally look tired. Welcome among humans.'],
  ivette:[2,'Ihr hättet es wieder aufsetzen können. Ihr habt es nicht getan.','You could have put it back on. You didn’t.'],
  morla:[2,'Da sind ja deine Augen, Ritterlein. Hab mich schon gefragt, welche Farbe sie haben.','So there are your eyes, little knight. I was wondering what color they were.'],
  sigrun:[2,'{Den Ritter|Die Ritterin} mit dem Siegel mochte ich nicht besonders. Dich schon.','I never much liked the knight with the seal. You, I do.'],
  hasel:[2,'Wir haben beide nicht richtig hingesehen. Jetzt sehen wir zusammen hin, ja?','Neither of us really looked. From now on we look together, all right?'],
  levin:[2,'Jetzt siehst du dasselbe wie ich. Ich bin nicht mehr allein damit.','Now you see what I see. I’m not alone with it anymore.']}]
];
const VT={};for(const[k,w,p]of VT_TATEN){VT[k]={w,p};for(const id in p)I18N_D[p[id][1]]=p[id][2]}
const VT_BRIEF={};for(const b in UW_WER)VT_BRIEF[UW_WER[b]]=b;
Object.assign(I18N_D,{'Vertrauen':'Trust',
 'Auch deine Taten zählen: Jeder Gefährte beurteilt sie auf seine Art. Was den einen freut, enttäuscht vielleicht den anderen. Die Herzen im Menü zeigen, wie sehr dir jeder vertraut.':'What you do matters, too: each companion judges it in their own way. What pleases one may disappoint another. The hearts in the menu show how much each of them trusts you.'});
fRegel('{0} hat viel mit Kael geredet, aber manche Tat steht noch zwischen ihnen. Neue Technik: {1}!','{0} has talked with Kael a lot, but some of Kael’s deeds still stand between them. New technique: {1}!');
fRegel('{0} kennt Kael jetzt besser als die meisten. Aber manche Tat steht noch zwischen ihnen.','{0} now knows Kael better than most. But some of Kael’s deeds still stand between them.');

/* ---------- Rechnen ---------- */
const vtListe=id=>((S&&S.vt&&S.vt.p[id])||[]).filter(k=>VT[k]&&VT[k].p[id]&&VT[k].w(S.flags));
// Der Reihe nach und immer zwischen -3 und +3: Wer viel Schlimmes getan hat, kann es mit neuen Taten trotzdem wieder gutmachen
function vtUrteil(id,ohne){let n=0;for(const k of vtListe(id))if(k!==ohne&&k!=='siegel')n=Math.max(-VT_TAT,Math.min(VT_TAT,n+VT[k].p[id][0]));return n}
const vtSiegel=id=>vtListe(id).includes('siegel')?VT.siegel.p[id][0]:0;
function vtWert(id,ohne){return S?Math.max(0,Math.min(VT_MAX,((S.bond&&S.bond[id])||0)+(VT_START[id]||0)+vtUrteil(id,ohne)+vtSiegel(id))):0}
// Bleibt Cassian? Der Beitritt zum Alten Kreis selbst zählt hier nicht, sonst ginge er gleich danach doch noch
const vtCassian=()=>vtWert('cassian','kreis')>=CASSIAN_VERTRAUEN;

/* ---------- Taten bemerken ---------- */
const VTT={S:null,t:0,L:[],weg:0};
// Trägt neue Taten ein und gibt zurück, bei wem sich etwas geändert hat: [[Gefährte, Kennung, Punkte]]
function vtMerken(){
  const alt=!S.vt,v=S.vt=S.vt||{g:{},p:{}},neu=[];
  const da=S.party.map(m=>m.id);if(alt&&S.away)da.push(...Object.keys(S.away));
  for(const[k,w,p]of VT_TATEN){if(v.g[k]||!w(S.flags))continue;v.g[k]=1;
    for(const id of da)if(p[id]){(v.p[id]=v.p[id]||[]).push(k);neu.push([id,k,p[id][0]])}}
  return alt?[]:neu}
const vtHerzen=id=>{const n=vtWert(id);return`<span class="vth" title="${esc(gT('Vertrauen'))} ${n}/${VT_MAX}">${Array.from({length:VT_MAX},(_,i)=>`<img src="${miURL('Status')}" alt=""${i<n?'':' class="leer"'}>`).join('')}</span>`};
// Name, Herzen, Pfeil. L = [[Gefährte, Punkte]]
const vtPfeil=p=>`<i class="${p>0?'gut':'arg'}">${p>0?'▲':'▼'}</i>`;
const vtLeiste=L=>L.map(([id,p])=>{const m=S.party.find(x=>x.id===id);return m?`<span class="vtz1">${esc(gT(m.n))} ${vtHerzen(id)}${vtPfeil(p)}</span>`:''}).join('');
// Kleine Leiste oben, wenn niemand etwas dazu sagt
function vtZeig(L){
  const t=vtLeiste(L);if(!t)return;const d=el('toast vtz',t);setTimeout(()=>d.remove(),3600)}
// Läuft in jedem Bild mit uwTick
function vtTick(dt){
  if(!S||!S.flags||mode!=='walk'||busy||stack.length||B||S.tt||S.rb||S.nk)return;
  if(VTT.S!==S){VTT.S=S;VTT.L=[];VTT.t=0}
  if((VTT.t-=dt)<=0){VTT.t=400;const n=vtMerken();if(n.length){VTT.L.push(n);VTT.weg=700}}
  if(!VTT.L.length||(VTT.weg-=dt)>0||fade>.05||UW.r||document.querySelector('.uw.an,.toast'))return;
  const n=VTT.L.shift().filter(([id])=>has(id));VTT.weg=1500;if(!n.length)return;
  // Wen es am meisten bewegt, der sagt etwas dazu; die Herzen der anderen stehen darunter
  const[id,k,q]=n.reduce((a,b)=>Math.abs(b[2])>Math.abs(a[2])?b:a),rest=n.filter(x=>x[0]!==id||x[1]!==k).map(([i,,p])=>[i,p]);
  if(OPT.uw!==0&&uwOrtOk()&&VT_BRIEF[id]){uwStart({id:'vt_'+k,k:[1,99],ids:[id],z:[[VT_BRIEF[id],VT[k].p[id][1]]]});
    UW.el.querySelector('b').insertAdjacentHTML('beforeend',' '+vtHerzen(id)+vtPfeil(q));
    if(rest.length){UW.el.lastElementChild.insertAdjacentHTML('beforeend',`<div class="vtr">${vtLeiste(rest)}</div>`);UW.rest+=rest.length*500}}
  else vtZeig(n.map(([i,,p])=>[i,p]))}
{const alt=uwTick;uwTick=function(dt){vtTick(dt);alt(dt)}}

/* ---------- Menü ---------- */
// Unter „Status“: die Herzen und die letzten drei Sätze
function vtZeile(m){
  if(m.id==='kael')return'';
  return`<p class="vts">${esc(gT('Vertrauen'))} ${vtHerzen(m.id)}</p>`+vtListe(m.id).slice(-3).reverse().map(k=>{const[p,de]=VT[k].p[m.id];return`<p class="vtq ${p>0?'gut':'arg'}">${esc(gT(de))}</p>`}).join('')}
