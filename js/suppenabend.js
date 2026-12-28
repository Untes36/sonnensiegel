// Sunseal · Der Suppenabend: fünf kleine Gefallen in der Unterstadt, der Abend am Topf, die Nacht bei Dorte
// und das Wiedersehen mit denselben Leuten in der Nacht der Fackeln. Gehört zu „Das Brot von Aurenhall“ (js/aufstand.js).
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach unterleben.js, vor licht.js).
/* Alles in S.flags, mit „au“ am Anfang, damit das Nachspielen es zurücksetzt:
     auG1..5  Gefallen: 1 versprochen, 2 unterwegs, 9 getan (1 Trine, 2 Kuno, 3 Jule, 4 Bartel, 5 Rosine). auG1w 1 „Komm heim“, 2 „Mir geht es gut“
     auAb     1 Suppenabend läuft, 2 Kael hat bei Dorte geschlafen      auTo, auTa, auSi  Topf, Tanz, Hannes’ Platz
     auZ1..5  in der Nacht wiedergesehen      auOf  2 = den Ofen in der Nacht gelöscht      auMel  die Melodie gehört
   Keiner der Gefallen ist Pflicht. Kein Riss kommt von hier. */

/* ---------- Belohnung ---------- */
EQ.gassenband={n:'Geknüpftes Gassenband',s:'r',who:FQ_ALLE,atk:3,mag:3,def:3,spd:1};RZ_NO.add('gassenband');

/* ---------- Texte ---------- */
const ulTag2=()=>S.flags.auAb===2;
szNeu({
 // --- 1: Trines Brief ---
 ulTrine0:[['Alte Trine','Ihr könnt doch schreiben, {Ritter|Ritterin}? Mein Mattis bekommt seit einem Jahr keinen Brief. Meine Augen sehen das Papier noch, aber nicht mehr, was darauf steht.','You can write, can’t you, {sir knight|my lady}? My Mattis hasn’t had a letter in a year. My eyes can still see the paper, just not what’s on it anymore.']],
 ulTrine1:[['Alte Trine','Papier und Tinte liegen drinnen auf dem Tisch. Ich komme gleich nach. Ich überlege noch, wie man anfängt.','Paper and ink are on the table inside. I’ll be right in. I’m still working out how to begin.']],
 ulBrief:[['','Kael setzt sich. Der Stuhl ist zu klein für eine Rüstung. Trine steht dahinter und hält sich an der Lehne fest.','Kael sits down. The chair is too small for armor. Trine stands behind it, holding on to the backrest.'],
  ['Alte Trine','Schreibt: Lieber Mattis. Hier ist alles gut.','Write this: Dear Mattis. Everything is fine here.'],
  ['K','Ist hier alles gut?','Is everything fine here?'],
  ['Alte Trine','Das schreibt man so. Er schreibt es ja auch.','That’s what you write. It’s what he writes, too.'],
  ['Alte Trine','Die Zwiebeln werden was. Ilse und Pauline streiten um einen Topf. Ich habe deine Hemden gebügelt, falls du wächst.','The onions are coming along. Ilse and Pauline are fighting over a pot. I’ve ironed your shirts, in case you grow.'],
  ['','Kael schreibt alles auf. Auch das mit den Hemden. Dann fehlt nur noch der letzte Satz, und Trine sagt lange nichts.','Kael writes it all down. Even the part about the shirts. Then only the last line is missing, and for a long while Trine says nothing.']],
 ulBriefA:[['Alte Trine','...Ja. Schreibt das. Das habe ich mich nicht getraut.','...Yes. Write that. I didn’t dare to.']],
 ulBriefB:[['Alte Trine','...Ja. Er soll sich nicht sorgen. Er muss ja auf diese Grenze aufpassen.','...Yes. He shouldn’t worry. He has that border to look after.']],
 ulBriefZ:[['','Trine nimmt das Blatt und hält es ganz nah an die Augen. Sie kann es nicht lesen. Sie liest es trotzdem zweimal.','Trine takes the sheet and holds it right up to her eyes. She can’t read it. She reads it twice all the same.'],
  ['Alte Trine','Ihr habt eine schöne Handschrift. So ordentlich. Morgen gebe ich ihn dem Postreiter. Heute behalte ich ihn noch.','You have lovely handwriting. So tidy. I’ll give it to the post rider tomorrow. Tonight I’m keeping it.']],
 ulTrine9:[['Alte Trine','Der Brief liegt unter meinem Kissen. Dann träume ich schon mal, was er antwortet.','The letter is under my pillow. That way I can start dreaming what he’ll say.']],

 // --- 2: Kunos Dach ---
 ulKuno0:[['Hafenarbeiter Kuno','Seht Ihr das Loch da oben? Ich bin neun Jahre lang Säcke geschleppt und komme mit dem Rücken nicht mehr aufs eigene Dach.','See that hole up there? Nine years of hauling sacks, and now my back won’t even let me up on my own roof.'],
  ['Hafenarbeiter Kuno','Bretter liegen auf dem Karren beim alten Brunnenweg. Eine Leiter steht drinnen. Ich halte sie auch fest.','There are boards on the handcart, over toward Trine’s. The ladder’s inside. I’ll even hold it.']],
 ulKuno1:[['Hafenarbeiter Kuno','Erst die Bretter vom Karren, dann die Leiter. Andersherum habe ich es auch schon probiert.','Boards from the cart first, then the ladder. I’ve tried it the other way round.']],
 ulBretter:[['','Kael lädt sich drei Bretter auf die Schulter. In das oberste hat jemand eine Reihe Striche geritzt. Größen, mit Namen daneben. Der niedrigste reicht bis zum Knie.','Kael hoists three boards onto one shoulder. Someone has cut a row of notches into the top one. Heights, with names beside them. The lowest comes up to Kael’s knee.']],
 ulKeineBretter:[['','Eine Leiter unter einem Loch im Dach. Ohne Bretter hat es keinen Sinn, hinaufzusteigen.','A ladder beneath a hole in the roof. There’s no point climbing it without boards.']],
 ulDach:[['','Kael hämmert. Kuno hält die Leiter und ruft Ratschläge. Das Dach ist nach einer halben Stunde dicht. Ohne die Ratschläge wäre es schneller gegangen.','Kael hammers. Kuno holds the ladder and shouts advice. Half an hour later the roof is sound. Without the advice it would have been quicker.'],
  ['Hafenarbeiter Kuno','Hinsetzen. Wer mein Dach flickt, isst an meinem Tisch.','Sit down. Anyone who mends my roof eats at my table.'],
  ['','Er schneidet das Brot in Scheiben, so dünn, dass man hindurchsehen kann. Dann stellt er fünf Teller hin. Einen für Kael. Einen für sich. Drei bleiben leer.','He cuts the bread so thin you can see through the slices. Then he sets out five plates. One for Kael. One for himself. Three stay empty.'],
  ['K','Kommt noch jemand?','Is someone else coming?'],
  ['Hafenarbeiter Kuno','Nein. ...Ich decke immer für fünf. Meine Hände können das nicht anders.','No. ...I always set the table for five. My hands don’t know how to do it any other way.'],
  ['','Sie essen. Über ihnen fängt es an zu tropfen, irgendwo anders. Kuno lacht so sehr, dass er sich verschluckt.','They eat. Above them it starts to drip, somewhere else. Kuno laughs so hard he chokes on his bread.']],
 ulKuno9:[['Hafenarbeiter Kuno','Das Dach hält! Es tropft jetzt bei Berte. Die hat einen größeren Eimer.','The roof’s holding! It drips at Berte’s now. She’s got a bigger bucket.']],

 // --- 3: Jules Wäsche ---
 ulJule0:[['Wäscherin Jule','Wenn Ihr schon hier herumsteht: Drinnen steht ein Korb mit nassen Hemden. Der muss auf die Leine, oben an der Gasse. Mein Rücken sagt Nein.','Since you’re just standing around: there’s a basket of wet shirts inside. It has to go up on the line, at the top of the lane. My back says no.']],
 ulJule1:[['Wäscherin Jule','Der Korb steht rechts in der Waschküche. Und nichts fallen lassen, sonst fange ich von vorn an.','The basket’s on the right, in the wash house. And don’t drop any, or I’ll have to start all over.']],
 ulKorb:[['','Kael hebt den Korb an. Nasse Hemden sind schwerer als jeder Schild.','Kael lifts the basket. Wet shirts are heavier than any shield.']],
 ulJule2:[['Wäscherin Jule','Oben an der Gasse, zwischen den beiden Pfosten. Die Ärmel nach unten.','Top of the lane, between the two posts. Sleeves down.']],
 ulLeine:[['','Kael hängt Hemden auf. Eins nach dem anderen, die Ärmel nach unten. In einer Tasche sind Krümel. Weißbrot, mit Rosinen.','Kael hangs up shirts. One after another, sleeves down. There are crumbs in one of the pockets. White bread, with raisins.'],
  ['','{Er|Sie} sieht sich um. Dann schüttelt {er|sie} die Krümel in die Hand und trägt sie die Gasse hinunter.','{He|She} looks around. Then {he|she} shakes the crumbs into one hand and carries them down the lane.'],
  ['Wäscherin Jule','Ihr habt sie mir gebracht. ...Rosinen. Das ist der Hauptmann. Der isst mitten in der Wache.','You brought them to me. ...Raisins. That’s the captain. He eats on duty.'],
  ['K','Ich könnte mit ihm reden.','I could have a word with him.'],
  ['Wäscherin Jule','Untersteht Euch. Das ist mein bester Kunde.','Don’t you dare. He’s my best customer.']],
 ulJule9:[['Wäscherin Jule','Ihr habt ein Hemd verkehrt herum aufgehängt. Ich habe es so gelassen. Zur Erinnerung.','You hung one of the shirts inside out. I left it that way. As a keepsake.']],

 // --- 4: Bartels Saite ---
 ulBartelNie:[['Bartel','Das hier war einmal eine Drehleier. Jetzt ist es ein Kasten mit einer Kurbel. Geht ruhig weiter, ich rede nur mit ihr.','This used to be a hurdy-gurdy. Now it’s a box with a crank. Do go on, I’m only talking to her.']],
 ulBartel0:[['Bartel','Eine Saite fehlt ihr. Nur eine! Seit dem Herbst. Sie macht den Mund auf, und es kommt nichts heraus.','She’s missing one string. Just one! Since autumn. She opens her mouth and nothing comes out.'],
  ['Bartel','Es muss Darm sein, dünn und fest. Grit hat so etwas an ihren Laternen, für die Dochte. Mir gibt sie nichts. Ich habe einmal über ihre Leiter gesungen.','It has to be gut, thin and strong. Grit uses it on her lanterns, for the wicks. She won’t give me any. I once sang a song about her ladder.']],
 ulBartel1:[['Bartel','Grit, unten am Wasser. Sagt nicht, dass es für mich ist. ...Doch, sagt es. Sie merkt es sowieso.','Grit, down by the water. Don’t tell her it’s for me. ...No, tell her. She’ll know anyway.']],
 ulGritSaite:[['Grit','Eine Darmschnur? Die ist für Bartel. Der hat gesungen, unsere Leiter sei klüger als mein Bruder.','Gut string? That’s for Bartel. He sang that our ladder is smarter than my brother.'],
  ['Wendel','Es hat sich gereimt.','It rhymed.'],
  ['Grit','...Hier. Aber sagt ihm, ich will das Lied vom Kanal hören. Das ganze. Er lässt immer die letzte Strophe weg.','...Here. But tell him I want to hear the song about the canal. All of it. He always leaves out the last verse.']],
 ulBartel2:[['','Bartel zieht die Saite auf. Seine Finger zittern, bis sie das Holz berühren. Dann nicht mehr.','Bartel strings the hurdy-gurdy. His fingers shake until they touch the wood. Then they don’t.'],
  ['','Er dreht die Kurbel. Es ist die Melodie, die hier unten immer in der Luft liegt. Kael hat gedacht, es sei der Wind.','He turns the crank. It is the tune that always seems to hang in the air down here. Kael had thought it was the wind.'],
  ['Bartel','Alle summen es, und keiner merkt es. Seit im Herbst die Saite gerissen ist, habe ich nur zugehört.','Everybody hums it, and nobody notices. Ever since the string broke last autumn, I’ve just been listening.'],
  ['K','Hat es Worte?','Does it have words?'],
  ['Bartel','„Wer hier unten Licht macht, den sieht man von oben nicht.“ Das ist die letzte Strophe. Darum lasse ich sie weg.','“Whoever lights a light down here can’t be seen from up above.” That’s the last verse. That’s why I leave it out.']],
 ulBartel9:[['Bartel','Sie redet wieder! Den ganzen Tag schon! Ilse hat gesagt, ich soll aufhören. Das ist ein gutes Zeichen, das hat sie früher auch gesagt.','She’s talking again! She’s been at it all day! Ilse told me to stop. That’s a good sign, she always used to say that.']],

 // --- 5: Rosines Ofen ---
 ulRosineNie:[['Rosine','Backstube Rosine. Heute gibt es nichts. Gestern gab es auch nichts. Aber geputzt ist.','Rosine’s Bakery. We have nothing today. We had nothing yesterday, either. But everything’s clean.']],
 ulRosine0:[['Rosine','Elf Monate war der Ofen nicht mehr an. Ohne Mehl lohnt sich das Holz nicht. ...Wisst Ihr, was komisch ist? Mir fehlt nicht das Brot. Mir fehlt, dass es hinter mir warm ist.','Eleven months since that oven was last lit. Without flour it isn’t worth the wood. ...You know what’s funny? It’s not the bread I miss. It’s having something warm behind me.'],
  ['Rosine','Unten auf der anderen Seite vom Kanal liegt ein Bündel Holz, jeder darf sich eins nehmen. Ich habe mich nie getraut. Für nichts und wieder nichts.','Down on the other side of the canal there’s a bundle of firewood, one for anyone who needs it. I never dared to. Not just for the sake of it.']],
 ulRosine1:[['Rosine','Das Holz liegt auf der anderen Seite vom Kanal, über die Ostbrücke. Nur eins nehmen. Bitte.','The wood is across the canal, over the east bridge. Take just one. Please.']],
 ulHolzNimm:[['','Kael nimmt ein Bündel. Nur eins. Es fühlt sich ein wenig an wie Stehlen, dabei steht extra ein Zettel daran.','Kael takes a bundle. Just one. It feels a little like stealing, even though there’s a note on it saying it isn’t.']],
 ulOfenKalt:[['','Der große Ofen. Kael legt die Hand an die Steine. Sie sind kälter als die Luft.','The big oven. Kael lays a hand on the bricks. They are colder than the air.']],
 ulOfenAn:[['','Es dauert, bis das Holz fängt. Dann knackt es, und die Steine fangen an zu ticken, wie eine Uhr, die jemand wieder aufgezogen hat.','It takes a while for the wood to catch. Then it crackles, and the bricks begin to tick, like a clock someone has wound up again.'],
  ['Rosine','Hört Ihr? Das macht er, wenn er warm wird. Ich hatte es vergessen.','Do you hear that? It does that when it’s warming up. I’d forgotten.'],
  ['','Sie stehen beide mit dem Rücken zum Ofen und tun gar nichts. Nach einer Weile kommt Klaas herein, sagt kein Wort und stellt sich dazu.','They both stand with their backs to the oven and do nothing at all. After a while Klaas comes in, says not a word, and stands beside them.'],
  ['Rosine','Es ist überhaupt nichts drin. ...Ist das dumm?','There’s nothing in it at all. ...Is that silly?'],
  ['K','Nein.','No.']],
 ulRosine9:[['Rosine','Er hält die Wärme zwei Tage, wenn man die Klappe zulässt. Kommt einfach herein, wenn Euch kalt ist. Egal wann.','It keeps warm for two days if you leave the door shut. Come in any time you’re cold. Whenever you like.']],
 ulOfenWarm:[['','Der Ofen tickt leise vor sich hin. Kael bleibt länger stehen, als es dauert, warm zu werden.','The oven ticks quietly to itself. Kael stands there longer than it takes to get warm.']],

 // --- Der Abend ---
 ulAbend0:[['Dorte','Vier Laibe, drei Laternen, und jetzt wird es dunkel, und Ihr seid immer noch da. Dann müsst Ihr zum Essen bleiben.','Four loaves, three lanterns, and now it’s getting dark and you’re still here. Then you’ll have to stay for supper.'],
  ['K','Ich sollte zurück in die Kathedrale.','I should get back to the cathedral.'],
  ['Dorte','Heute ist Suppenabend. Jeder wirft in den Topf, was er hat. Meistens ist das Wasser. Heute haben wir Brot dazu.','It’s soup night. Everyone throws in whatever they have. Mostly that’s water. Tonight we’ve got bread to go with it.'],
  ['Brann','Ich bleibe. Ich weiß nicht, was {der Kleine|die Kleine} macht, aber ich bleibe.','I’m staying. I don’t know about the kid, but I’m staying.',rjHat('brann')]],
 ulAbend1:[['','Drei Laternen brennen. Und die Gasse hinauf gehen die Türen auf, eine nach der anderen. Dieselben Türen, hinter denen am Morgen noch die Riegel klapperten.','Three lanterns are burning. And all the way up the lane, the doors are opening, one after another. The same doors where the bolts were rattling only this morning.'],
  ['','Sie bringen Stühle, Kisten, eine halbe Zwiebel. Ilse bringt den Topf. Pauline bringt den Deckel.','They bring chairs, crates, half an onion. Ilse brings the pot. Pauline brings the lid.'],
  ['Serana','Niemand hat auf seinen Beutel aufgepasst, seit ich hier bin. Das nimmt einem jeden Spaß.','Nobody has kept an eye on their purse since I got here. It takes all the fun out of it.',rjHat('serana')],
  ['Cassian','Man hat mir ein Kissen gebracht. Damit ich in der Rüstung weicher sitze.','Somebody brought me a cushion. So I’d sit more comfortably in my armor.',rjHat('cassian')],
  ['Nox','*liegt auf dem Rücken und wird von drei Leuten gleichzeitig gekrault*','*lies on his back while three people scratch his belly at once*',rjHat('wolf')]],
 ulNoch:[['Dorte','Lauft herum. Redet mit den Leuten. Wenn Euch die Augen zufallen, sagt Ihr mir Bescheid.','Go and wander about. Talk to people. When you can’t keep your eyes open, come and tell me.']],
 ulTopfFrage:[['','Der Topf ist so groß, dass man darin baden könnte. Es riecht nach Zwiebel und nach sehr viel Hoffnung.','The pot is big enough to take a bath in. It smells of onion and a great deal of hope.']],
 ulTopf1:[['Dorte','Einer von meinen. Der kommt also wieder nach Hause. Hinein damit!','One of mine. So it’s come home again. In it goes!']],
 ulTopf2:[['Klaas','Was IST das?','What IS that?'],['K','Marschration des Ordens. Hält zehn Jahre.','Order field rations. They keep for ten years.'],['Klaas','Das glaube ich sofort. Hinein damit, vielleicht wird es weich.','That I believe. In with it, maybe it’ll go soft.']],
 ulTopf3:[['','Die Suppe wird kurz hellrot und dann wieder braun. Klaas behauptet eine Stunde später, sein Knie tue nicht mehr weh.','For a moment the soup turns bright red, then brown again. An hour later Klaas claims his knee has stopped hurting.']],
 ulTopf9:[['','Kael bekommt eine Schüssel. Dann noch eine. Sooft {er|sie} ablehnt, wird {er|sie} überhört.','Kael gets a bowl. Then another. Every time {he|she} says no, nobody hears it.']],
 ulTanz0:[['Nele','Könnt Ihr tanzen? Gustl kann es nicht, und er weiß es nicht.','Can you dance? Gustl can’t, and he doesn’t know it.']],
 ulTanz1:[['','Kael tanzt, wie man es vom Fechten kennt: zwei Schritte vor, einer zurück, und nie den Rücken zeigen.','Kael dances the way {he|she} fences: two steps forward, one step back, and never turn your back.'],
  ['Grit','Lockerer! Hier greift keiner an!','Loosen up! Nobody’s attacking you!'],
  ['','Beim dritten Lied vergisst {er|sie} zu zählen. Jemand nimmt {ihn|sie} an der Hand, und {er|sie} sieht nicht einmal nach, wer.','By the third song {he|she} has forgotten to count. Someone takes {his|her} hand, and {he|she} doesn’t even look to see who.']],
 ulTanz2:[['','Kael bleibt am Rand stehen und klatscht mit. Ein bisschen zu spät, aber mit großem Ernst.','Kael stays at the edge and claps along. A little late, but in all seriousness.']],
 ulTanz9:[['Nele','Noch ein Lied! Eins geht noch!','One more song! There’s always time for one more!']],
 ulSitz:[['','An dem langen Tisch ist ein Platz frei. Auf dem Hocker liegt ein Hut. Niemand setzt sich, obwohl drei Leute stehen.','There is an empty place at the long table. A hat lies on the stool. Nobody sits there, though three people are standing.'],
  ['Dorte','Da sitzt Hannes. Schreiber im Speicher, dreißig Jahre lang. Er bringt immer Salz mit und sagt, er habe es gefunden.','That’s Hannes’s place. Clerk at the granary for thirty years. He always brings salt and says he found it.'],
  ['K','Wo ist er?','Where is he?'],
  ['Dorte','Verreist, sagen sie oben. Hannes ist in seinem ganzen Leben nicht verreist. Er wird schon seekrank, wenn er über die Brücke geht.','Gone away, they say up there. Hannes has never gone away in his life. He gets seasick crossing the bridge.'],
  ['Dorte','Davon morgen. Heute nicht. Heute ist Suppenabend.','We’ll talk about it tomorrow. Not tonight. Tonight is soup night.']],
 ulSitz2:[['','Hannes’ Hut. Jemand hat eine volle Schüssel davorgestellt.','Hannes’s hat. Someone has set a full bowl in front of it.']],
 ulGenug:[['Dorte','Euch fallen die Augen zu. Nein, widersprecht nicht, Ihr habt gerade den Topf gegrüßt.','You’re falling asleep on your feet. No, don’t argue, you just said good evening to the pot.'],
  ['Dorte','Bei mir ist die Ofenbank frei. Kommt.','The bench by my stove is free. Come along.']],

 // --- Die Nacht bei Dorte ---
 ulNacht:[['','Dortes Stube ist so klein, dass die Rüstung draußen im Flur bleiben muss. Der Ofen tickt. Unten auf der Gasse singt noch jemand.','Dorte’s room is so small that the armor has to stay out in the hallway. The stove ticks. Down in the lane somebody is still singing.'],
  ['Dorte','Da hat mein Mann geschlafen, wenn er geschnarcht hat. Also immer.','That’s where my husband slept when he snored. So, always.'],
  ['K','Ihr habt die Tür nicht abgeschlossen.','You haven’t locked the door.'],
  ['Dorte','Wer hier einbricht, bringt höchstens etwas mit.','Anyone who breaks in here is more likely to leave something behind.'],
  ['K','Habt Ihr keine Angst vor den Schatten?','Aren’t you afraid of the shadows?'],
  ['Dorte','Vierzig Jahre wohne ich hier, {Junge|Mädchen}. Ich habe noch nie einen gesehen. Nur Leute, denen nachts kalt ist.','I’ve lived here forty years, dear. I have never seen one. Only people who are cold at night.'],
  ['','Sie legt Kael eine Decke über, wie man es bei jemandem tut, der schon schläft. Dann macht sie das Licht aus.','She lays a blanket over Kael, the way you do with someone who is already asleep. Then she puts out the light.']],
 ulStill:[['','Das Siegel ist still. Kein Flüstern, keine Hitze. Zum ersten Mal, seit Kael denken kann, liegt es auf {seiner|ihrer} Brust wie irgendein Stück Metall.','The seal is quiet. No whispers, no heat. For the first time Kael can remember, it lies on {his|her} chest like any other piece of metal.',()=>!!S.seal],
  ['','Kael träumt nichts.','Kael dreams of nothing.']],
 ulMorgen:[['','Kael wacht auf, weil es hell ist. Nicht, weil {er|sie} geschrien hat.','Kael wakes because it is light. Not because {he|she} was screaming.'],
  ['Dorte','Neun Stunden. Kuno war zweimal hier und hat nachgesehen, ob Ihr noch atmet.','Nine hours. Kuno came by twice to check that you were still breathing.'],
  ['K','Ich habe gar nichts geträumt.','I didn’t dream at all.'],
  ['Dorte','Das nennt man müde. Frühstück gibt es keins, wir haben gestern alles aufgegessen.','That’s called being tired. There’s no breakfast. We ate everything last night.'],
  ['Brann','Ich habe bei Kuno geschlafen, auf dem Boden. Er hat mir eine kleine Decke gegeben. Eine sehr kleine. Er hat noch zwei davon.','I slept at Kuno’s, on the floor. He gave me a little blanket. A very little one. He’s got two more like it.',rjHat('brann')]],
 ulBand:[['Dorte','Wartet. Das hier ist von allen. Trine den Brief, Kuno das Dach, Jule die Hemden, Bartel die Saite, Rosine den Ofen. Jeder hat einen Faden dazugegeben.','Wait. This is from all of us. For Trine’s letter, Kuno’s roof, Jule’s shirts, Bartel’s string, Rosine’s oven. Everyone put in a thread.'],
  ['','Ein geknüpftes Band, in fünf Farben. Es ist ein bisschen schief. Kael bindet es um, noch bevor {er|sie} die Stiefel anzieht.','A knotted band in five colors. It’s a little crooked. Kael ties it on before even putting on {his|her} boots.']],

 // --- In der Nacht der Fackeln ---
 ulNachtTrine:[['','Vor Trines Tür steht ein gebeugter Schatten. Er drückt ein Blatt Papier an die Brust, mit beiden Klauen, damit es nicht wegfliegt.','A stooped shadow stands outside Trine’s door. It clutches a sheet of paper to its chest with both claws, so it won’t blow away.'],
  ['K','Das ist ihr Brief. Den habe ich geschrieben. Gib ihn her!','That’s her letter. I wrote that. Hand it over!',()=>!auK()],
  ['K','Trine? ...Das ist der Brief. Du hast ihn noch.','Trine? ...That’s the letter. You still have it.',auK],
  ['Schatten','Ja, den hast du geschrieben, {Junge|Mädchen}. So eine schöne Handschrift. Ich wollte ihn nur noch wegbringen.','Yes, you wrote it, dear. Such lovely handwriting. I only wanted to get it to the post.'],
  ['','Er greift nicht an. Er macht Platz, wie man es auf einer engen Treppe tut.','It doesn’t attack. It steps aside, the way you do on a narrow staircase.']],
 ulNachtTrine1:[['','Der Schatten lässt das Blatt sofort los. Er streicht es sogar noch glatt.','The shadow lets go of the sheet at once. It even smooths it out first.'],
  ['K','Ich schicke ihn ab. Das bin ich ihr schuldig. ...Warum hat er ihn mir einfach gegeben?','I’ll send it off. I owe her that much. ...Why did it just give it to me?',()=>!auK()],
  ['K','Ich schicke ihn ab. Und jetzt komm von der Tür weg.','I’ll send it off. Now come away from the door.',auK]],
 ulNachtTrine2:[['','Der Schatten steckt den Brief unter die Schürze und huscht davon, die Wand entlang, nach Westen. Für einen Schatten ist er sehr langsam.','The shadow tucks the letter under its apron and scurries off along the wall, heading west. For a shadow, it is very slow.'],
  ['K','Ein Trick. Sie lernen, was uns lieb ist.','A trick. They’re learning what we hold dear.',()=>!auK()]],
 ulNachtKunoO:[['','Mitten auf der Gasse steht eine Kiste. Darauf vier Teller, ordentlich nebeneinander. Für einen fünften ist Platz gelassen.','A crate stands in the middle of the lane. On it are four plates, set neatly side by side. Room has been left for a fifth.'],
  ['K','Seine Teller. Warum stellen Schatten Teller hin?','His plates. Why would shadows set out plates?'],
  ['','Kael hat den von der Barrikade noch dabei. {Er|Sie} stellt ihn dazu und rückt ihn gerade.','Kael still has the one from the barricade. {He|She} sets it down with the others and straightens it.'],
  ['K','Damit er sie findet. Falls er wiederkommt.','So he’ll find them. In case he comes back.']],
 ulNachtKuno:[['','Mitten auf der Gasse steht eine Kiste. Darauf fünf Teller, ordentlich nebeneinander. Hier hat jemand zum Essen gedeckt und ist dann gerannt.','A crate stands in the middle of the lane. On it are five plates, set neatly side by side. Someone laid the table here and then ran.'],
  ['K','Fünf. Er deckt immer für fünf.','Five. He always sets the table for five.']],
 ulNachtJule:[['','Hinter Kael brennt es, vor {ihm|ihr} wird geschrien. Und dazwischen steht ein Schatten an der Wäscheleine und nimmt Hemden ab. Eins nach dem anderen, die Ärmel nach unten.','Behind Kael things are burning, ahead of {him|her} people are screaming. And in between, a shadow stands at the washing line, taking down shirts. One after another, sleeves down.'],
  ['Schatten','Die Funken! Die brennen mir Löcher hinein! Kael, nimm das andere Ende!','The sparks! They’ll burn holes in them! Kael, take the other end!'],
  ['','Er hält Kael den Zipfel eines Lakens hin.','It holds out the corner of a sheet to Kael.']],
 ulNachtJule1:[['','Kael weiß nicht, warum {er|sie} zugreift. Sie falten das Laken. Aufeinander zu, auseinander, aufeinander zu. Beim letzten Mal berühren sich ihre Hände. Die Klaue ist warm und ganz rau, wie von Lauge.','Kael doesn’t know why {he|she} takes hold. They fold the sheet. Together, apart, together. The last time, their hands touch. The claw is warm and very rough, as if from lye.'],
  ['K','...Ein Zauber. Es muss ein Zauber gewesen sein.','...A spell. It must have been a spell.',()=>!auK()],
  ['K','Jule. Lass die Hemden. Bitte.','Jule. Leave the shirts. Please.',auK]],
 ulNachtJule2:[['','Kael geht weiter. Der Schatten faltet das Laken allein. Es dauert länger, und ein Ende hängt im Schmutz.','Kael walks on. The shadow folds the sheet alone. It takes longer, and one end trails in the dirt.'],
  ['Schatten','...Da ist ein Hemd verkehrt herum. Das bleibt so.','...One of these shirts is inside out. It’s staying that way.']],
 ulMelodie:[['','Durch den Lärm kommt eine Melodie. Eine Drehleier, irgendwo im Dunkeln, ganz ruhig, als wäre nichts.','Through the noise comes a tune. A hurdy-gurdy, somewhere in the dark, quite calm, as if nothing were happening.'],
  ['K','Bartels Lied. Sie haben sein Lied. ...Nicht hinhören! Das ist ein Fluch!','Bartel’s song. They’ve got his song. ...Don’t listen! It’s a curse!',()=>!auK()],
  ['K','Bartels Lied. Er spielt noch.','Bartel’s song. He’s still playing.',auK],
  ['Brann','Ein Fluch, bei dem ich mitsummen kann. Schlimm.','A curse I can hum along to. Terrible.',rjHat('brann')]],
 ulNachtBartel:[['','Ein Schatten sitzt auf einer Kiste und dreht eine Kurbel. Um ihn herum hocken andere, dicht beieinander. Solange er spielt, zittern sie nicht.','A shadow sits on a crate, turning a crank. Others crouch around it, huddled close together. As long as it plays, they don’t tremble.'],
  ['Schatten','Du bist es. Setz dich. Ich komme gleich zur letzten Strophe.','It’s you. Sit down. I’m just getting to the last verse.']],
 ulNachtBartel1:[['','Kael bleibt stehen, bis das Lied zu Ende ist. Es hat Worte. Heute lässt er sie nicht weg.','Kael stands there until the song is over. It has words. Tonight it doesn’t leave them out.'],
  ['K','Ich hätte ihn erschlagen müssen. Ich wollte nur noch wissen, wie es ausgeht.','I should have struck it down. I only wanted to know how it ends.',()=>!auK()],
  ['','Dann steht der Schatten auf, nimmt die Drehleier auf den Rücken, und die anderen gehen ihm nach.','Then the shadow gets up, slings the hurdy-gurdy across its back, and the others follow it.']],
 ulNachtBartel2:[['','Kael reißt die Saite heraus. Es ist nur ein kleiner Ton. Danach hört man auf einmal, wie viele es sind, die da atmen.','Kael tears out the string. It makes only a small sound. After that, you can suddenly hear how many of them are breathing there.'],
  ['Schatten','...Die war von Grit.','...That was Grit’s.']],
 ulNachtOfen:[['','Es ist warm hier. Drei Schatten sitzen vor Rosines Ofen, die Rücken an den Steinen. Sie sehen auf. Keiner steht auf.','It is warm in here. Three shadows are sitting in front of Rosine’s oven, their backs against the bricks. They look up. None of them gets up.'],
  ['Schatten','Mach die Tür zu, es zieht. ...Dir ist doch auch kalt.','Close the door, there’s a draft. ...You’re cold too, aren’t you?'],
  ['K','Das ist ihr Ofen. Rosines Ofen. Den haben WIR angemacht.','This is her oven. Rosine’s oven. WE lit it.',()=>!auK()],
  ['K','Bleibt noch. Aber wenn ich pfeife, kommt ihr zum Südtor.','Stay a while. But when I whistle, come to the south gate.',auK]],
 ulNachtOfen1:[['','Kael macht die Tür von außen zu. Ganz leise. Als sollte niemand aufwachen.','Kael closes the door from the outside. Very quietly. As if someone might wake up.']],
 ulNachtOfen2:[['','Das Wasser zischt auf der Glut. Die Schatten rücken zusammen, aber es hilft nicht. Einer von ihnen hat ganz weiße Hände, wie von Mehl.','The water hisses on the embers. The shadows move closer together, but it doesn’t help. One of them has very white hands, as if from flour.'],
  ['Schatten','Er hält zwei Tage. Wenn man ihn lässt.','It keeps for two days. If you let it.']]
});

/* ---------- Die Gefallen ---------- */
const ulOffen=()=>auTag()&&S.flags.auAb!==1&&auN()<4;
async function ulFertig(n){
  const f=S.flags;f['auG'+n]=9;sfx('ok');const k=[1,2,3,4,5].filter(i=>f['auG'+i]===9).length;
  const gib={1:['aether',1,'Erhalten: Äther'],2:['trank',2,'Erhalten: 2 Heiltränke'],3:['trank',1,'Erhalten: Heiltrank'],4:['aether',1,'Erhalten: Äther'],5:['trank',2,'Erhalten: 2 Heiltränke']}[n];
  S.items[gib[0]]=(S.items[gib[0]]||0)+gib[1];await Nar(gib[2]);toast(`${gT('Gefallen in der Unterstadt')}: ${k}/5`);save()}
// Fragt um den Gefallen, erinnert daran oder bedankt sich. alt = was die Figur sonst sagt
async function ulBitte(n,wort,frage,alt){
  const f=S.flags,k='auG'+n;
  if(f[k]===9)return sz(wort+'9');
  if(!ulOffen())return alt();
  if(f[k])return sz(wort+(f[k]===2&&SZ[wort+'2']&&n===3?'2':'1'));
  if(alt)await alt();
  await sz(wort+'0');
  if(await ask(frage,['Ich helfe Euch','Später vielleicht'])!==0)return;
  f[k]=1;sfx('ok');await sz(wort+'1');save()}
async function ulBriefTisch(){
  const f=S.flags;if(f.auG1===9)return Nar('Ein Tintenfass und eine Feder. Auf der Tischplatte hat sich ein Wort durchgedrückt: „Mattis“.');
  if(f.auG1!==1||!ulOffen())return Nar('Ein leeres Blatt Papier und Tinte. Beides liegt hier schon lange.');
  await sz('ulBrief');
  const r=await ask('Wie soll der Brief enden?',['„Komm heim, sobald du kannst.“','„Mach dir keine Sorgen um mich.“']);
  f.auG1w=r===1?2:1;await sz(r===1?'ulBriefB':'ulBriefA');await sz('ulBriefZ');await ulFertig(1)}
async function ulKarren(alt){
  if(S.flags.auG2!==1||!ulOffen())return alt();
  await sz('ulBretter');S.flags.auG2=2;sfx('ok');save()}
async function ulDach(){
  const f=S.flags;if(f.auG2===9)return Nar('Die Leiter. Das Dach darüber ist dicht.');
  if(f.auG2!==2||!ulOffen())return sz('ulKeineBretter');
  await fadeTo(1,400);sfx('hit');await sleep(350);sfx('hit');await sleep(350);sfx('hit');await fadeTo(0,400);await sz('ulDach');await ulFertig(2)}
async function ulWaesche(){
  const f=S.flags;if(f.auG3>1)return Nar('Der Platz, wo der Korb stand. Der Boden ist noch nass.');
  if(f.auG3!==1||!ulOffen())return Nar('Ein Korb mit nassen Hemden.');
  await sz('ulKorb');f.auG3=2;sfx('ok');save()}
async function ulLeine(alt){
  if(S.flags.auG3!==2||!ulOffen())return alt();
  await sz('ulLeine');await ulFertig(3)}
async function ulGrit(alt){
  const f=S.flags;if(f.auG4!==1||!f.auB4||!ulOffen())return alt();
  await sz('ulGritSaite');f.auG4=2;sfx('ok');save()}
async function ulBartel(){
  const f=S.flags;if(!f.auDo||!auZahl(AU_BROT))return sz('ulBartelNie');
  if(f.auG4!==2||!ulOffen())return ulBitte(4,'ulBartel','Bartel eine neue Saite besorgen?',async()=>{});
  const vor=BGM;BGM='unterstadt_leier';try{await sz('ulBartel2')}finally{BGM=vor}
  await ulFertig(4)}
async function ulRosine(){
  if(!S.flags.auDo||!auZahl(AU_BROT))return sz('ulRosineNie');
  return ulBitte(5,'ulRosine','Mit Rosine den Ofen anheizen?',async()=>{})}
async function ulHolz(alt){
  if(S.flags.auG5!==1||!ulOffen())return alt();
  await sz('ulHolzNimm');S.flags.auG5=2;sfx('ok');save()}
async function ulBackofen(){
  const f=S.flags;
  if(auNacht())return f.auOf===2?Nar('Nasse Asche.'):f.auZ5?Nar('Der Ofen ist noch warm.'):ulNachtOfen();
  if(f.auG5===9)return sz('ulOfenWarm');
  if(f.auG5!==2||!ulOffen())return sz('ulOfenKalt');
  await sz('ulOfenAn');await ulFertig(5)}

/* ---------- Der Suppenabend ---------- */
async function ulAbendBeginn(){
  await sz('ulAbend0');await fadeTo(1,900);S.flags.auAb=1;placePlayer(14,9);S.dir=0;save();await sleep(500);await fadeTo(0,1100);
  await sz('ulAbend1');await sz('ulNoch')}
async function ulTopf(){
  const f=S.flags;await sz('ulTopfFrage');if(f.auTo)return sz('ulTopf9');
  const trank=(S.items.trank||0)>0,r=await ask('Was wirft Kael in den Topf?',['Einen Apfel','Die Marschration des Ordens',...(trank?['Einen Heiltrank']:[])]);
  if(r<0)return;if(r===2)S.items.trank--;
  f.auTo=r+1;sfx('ok');await sz('ulTopf'+f.auTo);await sz('ulTopf9');healAll();save()}
async function ulTanz(){
  const f=S.flags;if(f.auTa)return sz('ulTanz9');
  await sz('ulTanz0');const r=await ask('Mittanzen?',['Mittanzen','Lieber zusehen']);if(r<0)return;
  f.auTa=r+1;await sz('ulTanz'+f.auTa);save()}
async function ulSitz(){if(S.flags.auSi)return sz('ulSitz2');S.flags.auSi=1;await sz('ulSitz');save()}
async function ulDorteAbend(){
  if(!S.flags.auSi)await ulSitz();
  if(await ask('Es ist spät geworden.',['Schlafen gehen','Noch ein wenig bleiben'],'Dorte')!==0)return sz('ulNoch');
  await sz('ulGenug');await ulNachtBeiDorte()}
async function ulNachtBeiDorte(){
  const f=S.flags;
  await fadeTo(1,900);S.map='usdorte';placePlayer(5,3+UL_OBEN);S.dir=0;S.vis=S.vis||[];if(!S.vis.includes('usdorte'))S.vis.push('usdorte');await sleep(400);await fadeTo(0,900);
  await sz('ulNacht');await fadeTo(1,1300);await sz('ulStill');await sleep(700);
  f.auAb=2;healAll();save();await fadeTo(0,1500);
  await sz('ulMorgen');
  if([1,2,3,4,5].every(n=>f['auG'+n]===9)&&!f.auBd){f.auBd=1;await sz('ulBand');await gainGear('gassenband','Erhalten')}
  await sz('auHannes');auSet(3)}
// Was die Leute am Abend sagen: [Name, Bild, x, y, deutsch, englisch]
const UL_ABEND={
  kuno:['Hafenarbeiter Kuno','taglohn',11,8,'Ich habe drei Schüsseln für später zugedeckt. Fragt nicht, für wen. Esst.','I’ve covered three bowls for later. Don’t ask who for. Eat.'],
  trine:['Alte Trine','trine',12,8,'Ich hatte eben Hunger und habe es gesagt. Laut. Vor allen Leuten.','I was hungry just now, and I said so. Out loud. In front of everybody.'],
  wigand:['Wigand','wigand',15,10,'So einen Abend hatten wir zuletzt, als die Kleinen noch da waren. Sie haben unter dem Tisch gesessen und Schuhe vertauscht.','The last time we had an evening like this, the little ones were still here. They sat under the table swapping people’s shoes.'],
  jorg:['Jorg','jorg',12,6,'Auf die Mauer! Dass sie hält. Und dass sie an der richtigen Stelle nicht hält.','To the wall! May it hold. And may it not hold in the right place.'],
  klaas:['Klaas','klaas',16,10,'Ich habe heute wirklich einen Fisch gefangen. Er ist im Topf. Sucht ihn. Es ist kein großer Fisch.','I really did catch a fish today. It’s in the pot. Go and look for it. It’s not a big fish.'],
  ilse:['Ilse','ilse',19,10,'Seht Ihr den Topf? Meiner.','See that pot? Mine.'],
  pauline:['Pauline','pauline',20,10,'Seht Ihr den Deckel? Meiner.','See that lid? Mine.'],
  berte:['Berte','berte',14,6,'Dreimal war ich heute am Kanal. Ich würde auch ein viertes Mal gehen. So ein Abend ist das.','I’ve been to the canal three times today. I’d go a fourth time. It’s that kind of evening.'],
  jule:['Wäscherin Jule','waeschfrau',17,6,'Jemand hat gekleckert. Auf die Schürze. Mir ist es egal! Versteht Ihr? Es ist mir egal!','Someone spilled soup. On my apron. And I don’t care! Do you understand? I don’t care!'],
  rosine:['Rosine','rosine',17,7,'Euer Brot ist gut. Ein bisschen zu dunkel, die Palastbäcker haben Angst vor dem Herausnehmen. Aber gut.','Your bread is good. A little too dark, those palace bakers are afraid to take it out. But good.'],
  wendel:['Wendel','wendel',11,10,'Alle drei an. Seht Ihr das? Man kann bis zur Mauer gucken und fällt nicht ins Wasser.','All three lit. See that? You can look all the way to the wall and not fall in the water.'],
  grit:['Grit','grit',12,10,'Er weint nicht. Das ist der Rauch. Das sagt er jedes Mal.','He’s not crying. It’s the smoke. That’s what he says every time.']
};
for(const k in UL_ABEND)I18N_D[UL_ABEND[k][4]]=UL_ABEND[k][5];
function ulAbendLeute(a){
  const weg=new Set(['audorte','aukuno','autrine','aujule','auwendel','augrit','aukar']);
  for(let i=a.length-1;i>=0;i--)if(weg.has(a[i].id))a.splice(i,1);
  const P=(id,x,y,o)=>a.push({id,x,y,...o});
  P('audorte',15,6,{look:'haendlerin',talk:auDorteTalk});P('ulkessel',15,7,{prop:'kochkessel',talk:ulTopf});
  P('ultafel',11,7,{prop:'tvtisch',v:2,b:2,talk:ulTopf});P('ultafel2',12,7,{spot:1,talk:ulTopf});P('ulplatz',13,7,{prop:'ulhocker',hut:1,talk:ulSitz});
  P('ultafel3',17,10,{prop:'tvtisch',v:0,b:2,talk:ulTopf});P('ultafel4',18,10,{spot:1,talk:ulTopf});
  const ids={kuno:'aukuno',trine:'autrine',jule:'aujule',wendel:'auwendel',grit:'augrit'};
  for(const k in UL_ABEND){const[n,look,x,y,t]=UL_ABEND[k];P(ids[k]||'ul'+k,x,y,{look,talk:()=>say(n,t)})}
  P('ulbartel',16,5,{look:'bartel',talk:()=>say('Bartel',ulHat(4)()?'Alle Strophen! Heute alle Strophen! Fast alle.':'Ohne Saite muss ich eben singen. Entschuldigt.')});P('ulleier',15,5,{prop:'ulleier',talk:()=>Nar(ulHat(4)()?'Die Drehleier. Sie brummt noch nach, auch wenn niemand die Kurbel hält.':'Die Drehleier. Eine Saite fehlt. Bartel klopft den Takt eben auf den Kasten.')});
  // Gustl und Nele tanzen im Kreis
  const w=now/520;for(const[id,s,x]of[['ulnele',0,13],['ulgustl',Math.PI,14]]){const dx=Math.cos(w+s)*5-(x===13?-3:3),dy=Math.sin(w+s)*4;P(id,x,5,{look:id.slice(2),wx:dx,wy:dy,geh:{x:-Math.sin(w+s)>0?1:-1,y:0},talk:ulTanz})}
}

/* ---------- Wiedersehen in der Nacht der Fackeln ---------- */
async function ulNachtWahl(n,szene,frage,opts){
  const f=S.flags;await sz(szene);const r=await ask(frage,opts);f['auZ'+n]=r===1?2:1;await sz(szene+f['auZ'+n]);save();return r===1?2:1}
const ulNachtTrine=()=>ulNachtWahl(1,'ulNachtTrine','Was tut Kael mit dem Brief?',['Den Brief an sich nehmen','Ihn dem Schatten lassen']);
const ulNachtJule=()=>ulNachtWahl(3,'ulNachtJule','Der Schatten wartet.',['Das andere Ende nehmen','Weitergehen']);
async function ulNachtBartel(){
  const vor=BGM;BGM='unterstadt_leier';
  try{const f=S.flags;await sz('ulNachtBartel');const r=await ask('Was tut Kael?',['Bis zum Ende zuhören','Die Saite herausreißen']);if(r===1)BGM='unterstadt_nacht';f.auZ4=r===1?2:1;await sz('ulNachtBartel'+f.auZ4);save()}finally{BGM=vor}}
async function ulNachtKuno(){const f=S.flags;if(f.auZ2)return Nar('Fünf Teller auf einer Kiste. Kael geht einen Bogen darum.');f.auZ2=1;await sz(auO()?'ulNachtKunoO':'ulNachtKuno');save()}
async function ulNachtOfen(){if(S.flags.auZ5)return;const r=await ulNachtWahl(5,'ulNachtOfen','Was tut Kael?',['Die Tür leise wieder zumachen','Den Ofen löschen']);S.flags.auOf=r;save();if(r===1)await go('unterstadt',18,4)}

/* ---------- Figuren auf der Gasse ---------- */
{const alt=ents;ents=function(){const a=alt();if(!auFrei()||S.map!=='unterstadt'&&S.map!=='stadt')return a;
  const f=S.flags,l=ulLage(),P=(id,x,y,o)=>a.push({id,x,y,...o}),um=(id,fn)=>{const e=a.find(e=>e.id===id);if(e){const t=e.talk;e.talk=()=>fn(t)}};
  if(S.map==='stadt'){// Auf dem Domplatz stehen auch die beiden Neuen
    if(l==='leer'&&auN()===4){const t=a.find(e=>e.id==='auDor');if(t)for(const[id,x,look]of[['auM5',9,'bartel'],['auM6',17,'rosine']])if(!a.some(e=>e.x===x&&e.y===10))P(id,x,10,{look,shadow:!!S.seal&&!!f.auBan,talk:t.talk})}
    return a}
  if(l==='abend'){ulAbendLeute(a);return a}
  if(l==='tag'){
    P('ulbartel',16,5,{look:'bartel',talk:ulBartel});P('ulleier',15,5,{prop:'ulleier',talk:()=>Nar(ulHat(4)()?'Die Drehleier. Sie brummt noch nach, auch wenn niemand die Kurbel hält.':'Eine alte Drehleier. Eine Saite fehlt.')});
    P('ulrosine',19,4,{look:'rosine',talk:ulRosine});
    um('autrine',t=>S.flags.auB1?ulBitte(1,'ulTrine','Trine den Brief schreiben?',t):t());um('aukuno',t=>S.flags.auB2?ulBitte(2,'ulKuno','Kunos Dach flicken?',t):t());um('aujule',t=>S.flags.auB3?ulBitte(3,'ulJule','Jule den Korb tragen?',t):t());
    um('aukar',ulKarren);um('auwasch',ulLeine);um('auwendel',ulGrit);um('augrit',ulGrit);um('ulholz',ulHolz)}
  if(l==='nacht'){
    P('auwasch',17,5,{prop:f.auZ3?'ulseil':'waesche',b:f.auZ3?1:3,talk:()=>Nar(f.auZ3?'Eine leere Wäscheleine. Die Klammern liegen in einer Reihe auf dem Pflaster.':'Die Wäsche hängt noch. Funken fliegen dazwischen.')});for(const x of[18,19])P('auwasch'+x,x,5,{spot:1});
    if(!auO()){const drin=id=>a.findIndex(e=>e.id===id);// Wem Kael geholfen hat, der steht hier nicht nur herum
      if(ulHat(1)()){const i=drin('aufl0');if(i>=0)a.splice(i,1)}if(ulHat(3)()){const i=drin('aufl1');if(i>=0)a.splice(i,1)}}
    const sh=!!S.seal;
    if(ulHat(1)()&&!f.auZ1)P('ulzTrine',2,5,{look:'trine',shadow:sh,talk:ulNachtTrine});
    if(ulHat(2)())P('ulzKuno',2,14,{prop:'ulkisteteller',n:auO()&&!f.auZ2?4:5,talk:ulNachtKuno});
    if(ulHat(3)()&&!f.auZ3)P('ulzJule',16,5,{look:'waeschfrau',shadow:sh,talk:ulNachtJule});
    if(ulHat(4)()&&!f.auZ4){P('ulzBartel',11,14,{look:'bartel',shadow:sh,talk:ulNachtBartel});P('ulzLeier',10,14,{prop:'ulleier',talk:ulNachtBartel});for(const[i,x,look]of[[1,11,'berte'],[2,12,'pauline']])P('ulzHor'+i,x,15,{look,shadow:sh,talk:ulNachtBartel})}}
  return a}}
// Die Melodie kommt aus dem Dunkeln, sobald Kael über einer Brücke ist
{const alt=onStep;onStep=async function(){
  if(S.map==='unterstadt'&&auNacht()&&S.y>=13&&ulHat(4)()&&!S.flags.auMel&&!S.flags.auZ4){S.flags.auMel=1;const vor=BGM;BGM='unterstadt_leier';try{await sz('ulMelodie')}finally{BGM=vor}save();return}
  return alt()}}
// Am Suppenabend läuft Kael nicht in die Oberstadt davon
{const x=MAPS.unterstadt.exits[0];x.deny=async()=>{if(!auFrei()||ulLage()!=='abend')return false;await say('Dorte','Ihr wollt doch nicht vor der Suppe gehen? Die Nacht ist lang, und meine Ofenbank ist frei.');await stepBack();return true}}

/* ---------- Licht und Musik ---------- */
{const alt=nightA;nightA=function(){return auFrei()&&S.map==='unterstadt'&&ulLage()==='abend'?.46:alt()}}
{const alt=wantMusic;wantMusic=function(){const m=alt();if(!S||S.tt||S.rb||BGM)return m;
  if(UL_HAUS[m]){const l=ulLage();return l==='nacht'?'unterstadt_nacht':l==='abend'?'unterstadt_fest':'unterstadt'}
  return m==='unterstadt'&&ulLage()==='abend'?'unterstadt_fest':m}}
/* unterstadt_leier  dieselbe Melodie, allein auf einer Drehleier mit Brummton
   unterstadt_fest   dieselbe Melodie, schneller und mit Klatschen, für den Suppenabend */
{const alt=mkTracks;mkTracks=function(){const TR_=alt();
  const lied='A4:3 C5:1 B4:1 A4:1 G4:3 D5:3 C5:2 B4:1 A4:3 E4:4 .:2 F4:2 A4:1 C5:3 E5:2 D5:1 C5:3 D5:2 C5:1 A4:3 B4:4 .:2 '
    +'A4:3 C5:1 D5:1 E5:1 D5:3 B4:3 A4:2 C5:1 F5:3 E5:4 .:2 D5:2 C5:1 A4:3 C5:2 B4:1 A4:3 G#4:2 B4:1 E4:3 A4:5 .:1';
  const c=chs('Am:6 G:6 Am:6 Em:6 F:6 C:6 Dm:6 E:6 Am:6 G:6 F:6 C:6 Dm:6 Am:6 E:6 Am:6'),bord=chs('Am:96');
  TR_.unterstadt_leier={bpm:92,loop:1,v:[V('lead',{w:'sawtooth',vol:.05,fx:1,vib:1,cut:1700},sq(lied)),V('lead',{w:'triangle',vol:.05,fx:1},sq(lied)),V('bass',{w:'sawtooth',vol:.03,cut:420},bassV(bord,'0:6')),V('bass',{w:'sawtooth',vol:.018,cut:600},bassV(bord,'7:6'))]};
  TR_.unterstadt_fest={bpm:148,loop:1,v:[V('lead',{w:'sawtooth',vol:.034,fx:1,vib:1,cut:1900},sq(lied)),V('lead',{w:'triangle',vol:.09,fx:1},sq(lied,12)),V('pad',{vol:.012,cut:800,fx:1},padV(c)),V('bass',{w:'triangle',vol:.18},bassV(c,'0:2 .:1 7:2 .:1')),V('arp',{w:'triangle',vol:.05,fx:1},arpV(c,'0 . 2 1 . 2',4)),V('drum',{vol:.42},drV('k..m..k..mm.k..m..k.mm.m'))]};
  return TR_}}

/* ---------- Ziele ---------- */
// In einem Haus zeigt der Pfeil auf das Ding, draußen auf die Tür
const ulIn=(map,id)=>S.map===map?{map,id}:{map:'unterstadt',id:'ultuer_'+map},ulAuf=id=>({map:'unterstadt',id});
{const alt=goalTeile;goalTeile=function(){const G=alt();if(!auFrei()||!ulOffen()||!S.flags.auDo)return G;
  const f=S.flags,Z=[['auG1','Trines Brief schreiben.',()=>ulIn('ustrine','ultisch')],['auG2','Kunos Dach flicken.',()=>f.auG2===1?ulAuf('aukar'):ulIn('uskuno','ulleiter')],['auG3','Jules Wäsche aufhängen.',()=>f.auG3===1?ulIn('usjule','ulkorb'):ulAuf('auwasch')],
    ['auG4','Eine Saite für Bartels Drehleier besorgen.',()=>ulAuf(f.auG4===1?(f.auB4?'augrit':'auwendel'):'ulbartel')],['auG5','Mit Rosine den Ofen anheizen.',()=>f.auG5===1?ulAuf('ulholz'):ulIn('usrosine','ulofen')]];
  let da=0;for(const[k,t,z]of Z)if(f[k]&&f[k]!==9){da=1;G.side.push(nz('ul_'+k,t,z()))}
  const n=Z.filter(z=>f[z[0]]===9).length;
  if(!da&&n<5&&auZahl(AU_BROT)===4)G.side.push(nz('ul_mehr','In der Unterstadt kann noch jemand Hilfe gebrauchen. Frag dich durch, bevor es Abend wird.'));
  return G}}

/* ---------- Tagebuch (der Brief von Trines Sohn steht in js/briefe.js) ---------- */
{const i=TB.findIndex(e=>e.k==='autag');TB.splice(i+1,0,{k:'auabend',w:f=>f.auAb===2,n:'Suppenabend',t:[
  'Ich habe auf einer Ofenbank geschlafen und nichts geträumt. Niemand hat mich gebeten, etwas zu erschlagen. Ich wusste gar nicht, wohin mit den Händen.',
  'Ich habe auf einer Ofenbank geschlafen und nichts geträumt. Ich frage mich, ob andere Leute das jede Nacht haben.',
  'Eine Nacht ohne Traum. Vielleicht war das Siegel müde. Vielleicht war ich einfach nur satt.'],
  r:'Sie hat mich zugedeckt. Das hatte ich vergessen.'})}

/* ---------- Englisch ---------- */
wrEN({'Geknüpftes Gassenband':'Knotted Lane Band','Suppenabend':'Soup Night','Gefallen in der Unterstadt':'Favors in the lower town','Erhalten: 2 Heiltränke':'Received: 2 potions','Erhalten: Heiltrank':'Received: Potion','Erhalten: Äther':'Received: Ether',
 'Ich helfe Euch':'I’ll help','Später vielleicht':'Maybe later','Bartel eine neue Saite besorgen?':'Find Bartel a new string?','Mit Rosine den Ofen anheizen?':'Light the oven with Rosine?','Trine den Brief schreiben?':'Write the letter for Trine?','Kunos Dach flicken?':'Mend Kuno’s roof?','Jule den Korb tragen?':'Carry the basket for Jule?',
 'Ein Tintenfass und eine Feder. Auf der Tischplatte hat sich ein Wort durchgedrückt: „Mattis“.':'An inkwell and a quill. One word has pressed through into the tabletop: “Mattis.”','Ein leeres Blatt Papier und Tinte. Beides liegt hier schon lange.':'A blank sheet of paper and some ink. Both have been lying here a long time.',
 'Wie soll der Brief enden?':'How should the letter end?','„Komm heim, sobald du kannst.“':'“Come home as soon as you can.”','„Mach dir keine Sorgen um mich.“':'“Don’t worry about me.”','Die Leiter. Das Dach darüber ist dicht.':'The ladder. The roof above it is sound.',
 'Der Platz, wo der Korb stand. Der Boden ist noch nass.':'The spot where the basket stood. The floor is still wet.','Ein Korb mit nassen Hemden.':'A basket of wet shirts.','Nasse Asche.':'Wet ashes.','Der Ofen ist noch warm.':'The oven is still warm.',
 'Was wirft Kael in den Topf?':'What does Kael throw into the pot?','Einen Apfel':'An apple','Die Marschration des Ordens':'Order field rations','Einen Heiltrank':'A potion','Mittanzen?':'Join the dance?','Mittanzen':'Dance','Lieber zusehen':'Just watch','Es ist spät geworden.':'It’s getting late.','Schlafen gehen':'Go to sleep','Noch ein wenig bleiben':'Stay a little longer',
 'Alle Strophen! Heute alle Strophen! Fast alle.':'Every verse! Tonight you get every verse! Almost.','Ohne Saite muss ich eben singen. Entschuldigt.':'Without a string I’ll just have to sing. My apologies.','Die Drehleier. Sie brummt noch nach, auch wenn niemand die Kurbel hält.':'The hurdy-gurdy. It goes on humming even when nobody’s holding the crank.','Die Drehleier. Eine Saite fehlt. Bartel klopft den Takt eben auf den Kasten.':'The hurdy-gurdy. One string is missing. So Bartel is drumming the beat on the case instead.','Eine alte Drehleier. Eine Saite fehlt.':'An old hurdy-gurdy. One string is missing.',
 'Was tut Kael mit dem Brief?':'What does Kael do with the letter?','Den Brief an sich nehmen':'Take the letter','Ihn dem Schatten lassen':'Let the shadow keep it','Der Schatten wartet.':'The shadow is waiting.','Das andere Ende nehmen':'Take the other end','Weitergehen':'Walk on','Bis zum Ende zuhören':'Listen to the end','Die Saite herausreißen':'Tear out the string','Die Tür leise wieder zumachen':'Close the door again, quietly','Den Ofen löschen':'Put out the oven',
 'Fünf Teller auf einer Kiste. Kael geht einen Bogen darum.':'Five plates on a crate. Kael walks around them.','Eine leere Wäscheleine. Die Klammern liegen in einer Reihe auf dem Pflaster.':'An empty washing line. The pegs are lined up on the cobbles.','Die Wäsche hängt noch. Funken fliegen dazwischen.':'The washing is still on the line. Sparks are drifting through it.',
 'Ihr wollt doch nicht vor der Suppe gehen? Die Nacht ist lang, und meine Ofenbank ist frei.':'You’re not leaving before the soup? It’s a long night, and the bench by my stove is free.',
 'Trines Brief schreiben.':'Write Trine’s letter.','Kunos Dach flicken.':'Mend Kuno’s roof.','Jules Wäsche aufhängen.':'Hang up Jule’s washing.','Eine Saite für Bartels Drehleier besorgen.':'Find a string for Bartel’s hurdy-gurdy.','Mit Rosine den Ofen anheizen.':'Light the oven with Rosine.','In der Unterstadt kann noch jemand Hilfe gebrauchen. Frag dich durch, bevor es Abend wird.':'Someone in the lower town could still use a hand. Ask around before evening comes.',
 'Ziel: Bleib beim Suppenabend. Wenn du müde bist, sprich mit Dorte':'Goal: Enjoy soup night. When you’re tired, talk to Dorte','Es ist Suppenabend in der Unterstadt. Red mit den Leuten. Wenn du müde bist, sprich mit Dorte.':'It’s soup night in the lower town. Talk to people. When you’re tired, talk to Dorte.',
 'Ich habe auf einer Ofenbank geschlafen und nichts geträumt. Niemand hat mich gebeten, etwas zu erschlagen. Ich wusste gar nicht, wohin mit den Händen.':'I slept on a bench by a stove and dreamed of nothing. Nobody asked me to kill anything. I hardly knew what to do with my hands.','Ich habe auf einer Ofenbank geschlafen und nichts geträumt. Ich frage mich, ob andere Leute das jede Nacht haben.':'I slept on a bench by a stove and dreamed of nothing. I wonder if other people get that every night.','Eine Nacht ohne Traum. Vielleicht war das Siegel müde. Vielleicht war ich einfach nur satt.':'A night without a dream. Maybe the seal was tired. Maybe I had simply eaten enough.','Sie hat mich zugedeckt. Das hatte ich vergessen.':'She tucked me in. I had forgotten that.'
});
