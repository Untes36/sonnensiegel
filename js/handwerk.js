// Sunseal · Das Handwerkerviertel: Bewohner, die Aufgabe „Der Druckfehler“ und ihre Folgen nach dem Siegelfall
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach handwerkbild.js, vor start.js).
/* Das Viertel ist immer offen, außer während des Aufstands. Durch das Tor mit den vier Wappen geht es weiter in den Gildenhof (geTuer in gilden.js).
   Die Aufgabe gibt es nach Weidenau, sie ist freiwillig. Alles steht in S.flags:
   hv       schon einmal im Viertel gewesen, hvW dasselbe nach dem Siegelfall
   hvD      1 Kael sucht den Fehler, 9 fertig      hvH, hvK, hvA  Bogen, Setzkasten und Ausschuss angesehen
   hvBogen  1 Der Bogen durfte so gedruckt werden, 2 Liesbeth gemeldet
   hvLies   Liesbeth nach dem Siegelfall gesprochen      hvWache  1 die Wache ist fort (oder besiegt)
   Für Kapitel 8: hvBogen 1 = Liesbeth steht an der Presse und druckt, was man ihr gibt */

/* ---------- Zustand ---------- */
const hwFrei=()=>!!S&&!S.tt&&!S.rb,hwZu=()=>!hwFrei()||auAktiv();
const hwWeg=()=>!!S.flags.route&&!S.flags.lichtWeg;// Kael wird gesucht
const hwDa=id=>()=>has(id),hwMit=()=>!!S.seal,hwOhne=()=>!S.seal;
const hwKann=()=>!!S.flags.hirte&&!S.flags.route&&!S.flags.lichtWeg&&!!S.seal;// Der Bericht über Weidenau wird gerade gedruckt
const hwSpuren=()=>['hvH','hvK','hvA'].every(k=>S.flags[k]);
const hwFarbe=()=>Math.floor(((S&&S.clk)||0)/DAYN)%3;// 0 rot, 1 blau, 2 gelb: jeden Tag eine andere

EQ.hwletter={n:'Bleiletter M',s:'r',who:FQ_ALLE,def:2,mag:5,spd:1};RZ_NO.add('hwletter');

/* ---------- Texte: Tor und Viertel ---------- */
szNeu({
 hwZuAuf:[['Wache','Das Handwerkerviertel ist abgesperrt. Die da drin haben Hämmer, und wir haben schlechte Laune.','The Craftsmen’s Quarter is closed off. They’ve got hammers in there, and we’re in a bad mood.']],
 hwBogenT:[['','Ein Torbogen aus altem Stein. Daran hängen drei Schilder: ein Hammer, ein Buchstabe, ein Tuch.','An archway of old stone. Three signs hang from it: a hammer, a letter, a piece of cloth.']],
 hwAn:[['','Hinter dem Bogen wird Aurenhall laut. Es hämmert, es tropft, und jemand schimpft auf ein Komma.','Beyond the arch, Aurenhall grows loud. Something hammers, something drips, and someone is cursing a comma.'],
  ['K','Hier wird gearbeitet.','People work here.'],
  ['Brann','Schnell weiter, bevor uns einer etwas in die Hand drückt.','Keep moving, before somebody hands us something to carry.',hwDa('brann')]],
 hwAnW:[['','Im Handwerkerviertel hängen Bogen zum Trocknen. Von jedem blickt dasselbe Gesicht.','Printed sheets hang up to dry in the Craftsmen’s Quarter. The same face looks out from every one of them.'],
  ['K','Das soll ich sein.','That’s supposed to be me.']],
 // --- Drucker Pankraz ---
 hwPan0:[['Drucker Pankraz','Speisekarten, Gebete, Rübenpreise. Ich drucke alles, was keiner aufhebt.','Menus, prayers, the price of turnips. I print anything nobody keeps.']],
 hwPan0b:[['Drucker Pankraz','Letzte Woche stand auf einer Hochzeitskarte „Bis dass der Brot euch scheidet“. Der Bäcker hat gleich fünfzig bestellt.','Last week a wedding card said “Till bread do you part”. The baker ordered fifty on the spot.']],
 hwPan1:[['Drucker Pankraz','Nicht anfassen, das ist noch... oh. Ihr seid es. {Der Held|Die Heldin} von Weidenau. In meiner Druckerei. An einem Tag, an dem nichts stimmt.','Don’t touch that, it’s still... oh. It’s you. The hero of Weidenau. In my print shop. On a day when nothing is right.'],
  ['Drucker Pankraz','Das ist der amtliche Bericht über Euren Sieg. Er soll morgen früh an jeder Tür hängen. Und in der dritten Zeile steht jedes Mal dasselbe falsche Wort.','This is the official report of your victory. It’s to hang on every door tomorrow morning. And every single time, the same wrong word stands in the third line.'],
  ['','Kael liest die dritte Zeile. „Das Licht hat in Weidenau über die Schatten gesiegt.“','Kael reads the third line. “In Weidenau, the Light triumphed over the shadows.”'],
  ['K','Da steht „Schatten“. Das ist doch richtig.','It says “shadows”. But that’s correct.'],
  ['Drucker Pankraz','...Ja. Für Euch steht das da wohl.','...Yes. I suppose it does, for you.'],
  ['Drucker Pankraz','Die anderen lesen etwas anderes. Ich sage Euch nicht, was. Ich habe eine Frau und zwei Katzen.','Everyone else reads something different. I won’t tell you what. I have a wife and two cats.'],
  ['Drucker Pankraz','Ich setze es richtig, ich gehe zu Bett, und am Morgen ist es wieder da. Findet Ihr heraus, woher es kommt?','I set it right, I go to bed, and in the morning it’s back. Will you find out where it comes from?']],
 hwPanNein:[['Drucker Pankraz','Natürlich nicht. Helden haben zu tun. Ich drucke solange etwas über Rüben.','Of course not. Heroes are busy. I’ll print something about turnips in the meantime.']],
 hwPanJa:[['Drucker Pankraz','Die Bogen hängen auf der Leine, die Lettern liegen im Kasten, und was ich wegwerfe, liegt in der Kiste am Haus. Das wird mehr als das, was ich verkaufe.','The sheets are on the line, the type is in the case, and what I throw away goes into the crate by the house. There’s more in it than I sell.']],
 hwPanWarte:[['Drucker Pankraz','Die Leine, der Setzkasten, die Kiste am Haus. Und bitte leise. Sie erschrickt sich sonst. Die Presse, meine ich.','The line, the type case, the crate by the house. And quietly, please. You’ll frighten her. The press, I mean.']],
 hwPanFast:[['Drucker Pankraz','Ihr seht zu meinem Lehrmädchen hinüber. Bitte seht nicht so zu ihr hinüber.','You’re looking over at my apprentice. Please don’t look over at her like that.']],
 hwPan91:[['Drucker Pankraz','Vierhundert Bogen, und auf jedem steht unten Euer Name. „Geprüft und für richtig befunden.“ So gut habe ich noch nie geschlafen.','Four hundred sheets, and your name at the bottom of every one. “Examined and found correct.” I’ve never slept so well.']],
 hwPan91b:[['Drucker Pankraz','Der Orden hat bis Mittag alle wieder abgenommen. Aber die Bäckerei macht um fünf auf.','The Order had taken them all down again by noon. But the bakery opens at five.']],
 hwPan92:[['Drucker Pankraz','Kein Fehler mehr. Seit drei Tagen. Es ist sehr still hier.','No more mistakes. Not for three days. It’s very quiet here.']],
 hwPanW1:[['Drucker Pankraz','Ihr sucht jemanden? Ich sehe hier niemanden. Ich habe das Bild selbst gedruckt, und Ihr seht {ihm|ihr} überhaupt nicht ähnlich.','Looking for someone? I don’t see anyone here. I printed the picture myself, and you look nothing like {him|her}.'],
  ['Drucker Pankraz','Das Ohr ist übrigens von mir. Liesbeth fand, es fehlt noch eins.','The ear is my work, by the way. Liesbeth felt it needed one more.']],
 hwPanW2:[['Drucker Pankraz','Ich habe Euch gut getroffen. Ich hatte ja Zeit. Mir redet beim Setzen keiner mehr dazwischen.','It’s a good likeness. I had the time, after all. Nobody interrupts me at the type case anymore.']],
 // --- Die drei Spuren ---
 hwHaengt:[['','Bedruckte Bogen auf der Leine. Die Farbe glänzt noch.','Printed sheets on a line. The ink is still glossy.']],
 hwHaengtRoute:[['','Vier Steckbriefe, vier sehr gut getroffene Gesichter. Darunter steht eine Summe.','Four wanted posters, four very good likenesses. There’s a sum printed underneath.'],['K','So viel hat mir der Orden nie bezahlt.','The Order never paid me that much.']],
 hwHaengtSchief:[['','Auf dem Steckbrief ist jemand mit drei Zähnen und zwei verschieden großen Ohren zu sehen. Darunter steht „Kael“.','The wanted poster shows someone with three teeth and two ears of different sizes. Below it stands “Kael”.'],['K','Die Nase kommt hin.','The nose is about right.']],
 hwH:[['','Zwölf Bogen mit dem Bericht. Kael liest jeden. Überall steht dasselbe: „über die Schatten gesiegt“.','Twelve sheets of the report. Kael reads each one. They all say the same: “triumphed over the shadows”.'],
  ['','Eine Frau mit einem Korb bleibt neben Kael stehen. Sie liest die dritte Zeile, sieht Kaels Siegel und geht sehr schnell weiter.','A woman with a basket stops beside Kael. She reads the third line, sees Kael’s seal and walks on very quickly.']],
 hwKasten0:[['','Ein Setzkasten. Für jeden Buchstaben gibt es ein eigenes Fach.','A type case. Every letter has a compartment of its own.']],
 hwKastenZu:[['','Der Setzkasten ist abgeschlossen. Den Schlüssel trägt jetzt Meister Pankraz.','The type case is locked. Master Pankraz carries the key now.']],
 hwK:[['','Das Fach mit dem S ist voll. Im Fach mit dem M liegt nur noch eine Letter.','The compartment for S is full. Only one letter is left in the compartment for M.'],
  ['K','Wozu braucht jemand für das Wort „Schatten“ ein M?','What would anyone need an M for in the word “shadows”?'],
  ['Brann','Rechtschreibung war nie meine Stärke. Aber das kommt mir auch falsch vor.','Spelling was never my strong suit. But that seems wrong even to me.',hwDa('brann')]],
 hwAus0:[['','Eine Kiste voller Fehldrucke. Obenauf liegt eine Einladung zum „großen Erntefett“.','A crate full of misprints. On top lies an invitation to the “Grand Harvest Feet”.']],
 hwA:[['','Einunddreißig Fehldrucke. Auf jedem ist in der dritten Zeile ein Wort rot durchgestrichen.','Thirty-one misprints. On each one, a word in the third line has been crossed out in red.'],
  ['','Kael liest es unter der roten Tinte. Schatten. Schatten. Schatten.','Kael reads it beneath the red ink. Shadows. Shadows. Shadows.'],
  ['K','Warum streicht jemand ein richtiges Wort durch?','Why would anyone cross out a word that’s correct?']],
 hwAusW:[['','Ganz unten in der Kiste liegt noch ein alter Bericht. Unter der roten Tinte steht: „Das Licht hat in Weidenau über die Menschen gesiegt.“','At the very bottom of the crate lies one of the old reports. Beneath the red ink it says: “In Weidenau, the Light triumphed over the people.”'],
  ['K','Einunddreißigmal stand es da. Ich habe es einunddreißigmal gelesen.','It was there thirty-one times. I read it thirty-one times.']],
 hwAlle:[['','Am Setzkasten steht das Lehrmädchen und sortiert Lettern, die schon sortiert sind.','The apprentice is standing at the type case, sorting letters that are already sorted.']],
 // --- Liesbeth ---
 hwLie0:[['Liesbeth','Ich darf nicht reden, ich setze. Beim Setzen liest man alles rückwärts. Man gewöhnt sich daran, nichts zu verstehen.','I’m not allowed to talk, I’m setting type. You read everything backward here. You get used to not understanding things.']],
 hwLie0b:[['Liesbeth','Der Meister sagt, ich sei zu langsam. Die Presse sagt, ich sei genau richtig.','The master says I’m too slow. The press says I’m just right.']],
 hwLieFrueh:[['Liesbeth','Ein Fehler? Bei uns? Hm. Habt Ihr schon in die Kiste am Haus gesehen? Ich nicht. Ich frage nur.','A mistake? Here? Hm. Have you looked in the crate by the house? I haven’t. I’m only asking.']],
 hwLie1:[['Liesbeth','Ihr habt ins Fach mit dem M gesehen.','You looked in the compartment for M.'],
  ['K','Du setzt das Wort. Jede Nacht.','You’re the one setting the word. Every night.'],
  ['Liesbeth','Der Meister liest mir den Satz vor, und ich setze, was ich höre. Ich höre eben schlecht.','The master reads the sentence to me, and I set what I hear. I must be hard of hearing.'],
  ['Liesbeth','Meine Tante wohnt in Weidenau. Sie hat elf Hühner, und jedes hat einen Namen. Schatten geben ihren Hühnern keine Namen.','My aunt lives in Weidenau. She has eleven hens, and every one has a name. Shadows don’t give their hens names.'],
  ['','Sie nimmt eine Letter aus der dritten Zeile und legt sie Kael in die Hand.','She takes a letter from the third line and puts it in Kael’s hand.'],
  ['K','Ein S.','An S.'],
  ['Liesbeth','Macht die Augen zu.','Close your eyes.'],
  ['','Kael macht die Augen zu. Unter dem Daumen sind zwei Balken und dazwischen eine Kerbe. Ein M.','Kael closes {his|her} eyes. Under {his|her} thumb are two upright strokes with a notch between them. An M.'],
  ['','Kael macht die Augen auf. Ein S. Das Siegel auf der Brust wird warm.','Kael opens {his|her} eyes. An S. The seal on {his|her} chest grows warm.'],
  ['Liesbeth','Der Meister weiß nichts davon. Er schläft nur schlecht.','The master knows nothing about it. He just sleeps badly.']],
 hwDurch:[['K','Meister Pankraz! Der Bogen ist richtig. Druckt ihn.','Master Pankraz! The sheet is correct. Print it.'],
  ['Drucker Pankraz','Richtig? So, wie er da hängt? Seid Ihr sicher?','Correct? The way it’s hanging there? Are you sure?'],
  ['K','Ich habe ihn zwölfmal gelesen. Es steht überall dasselbe.','I read it twelve times. It says the same thing on every one.'],
  ['Drucker Pankraz','Das... stimmt sogar. Würdet Ihr mir das unterschreiben? Hier. Und hier. Und einmal für die Katzen.','That’s... actually true. Would you sign that for me? Here. And here. And once for the cats.'],
  ['','Am nächsten Morgen hängen vierhundert Bogen an vierhundert Türen. Bis Mittag hat der Orden alle wieder abgenommen. Aber bis Mittag kann man viel lesen.','The next morning, four hundred sheets hang on four hundred doors. By noon, the Order has taken them all down again. But you can read a lot before noon.'],
  ['Liesbeth','Behaltet die Letter. Falls Ihr einmal wieder nachfühlen wollt.','Keep the letter. In case you ever want to feel it again.']],
 hwMeld:[['K','Du änderst einen Bericht des Ordens. Das muss ich melden.','You’re altering a report of the Order. I have to report that.'],
  ['Liesbeth','Ich weiß. Ich wollte nur, dass es einmal jemand merkt.','I know. I just wanted somebody to notice, for once.'],
  ['','Ein Schreiber des Ordens kommt, zählt die Lettern und schließt den Kasten ab. Pankraz verspricht, dass Liesbeth nie wieder setzt. Er verspricht es sehr oft.','A scribe from the Order comes, counts the letters and locks the case. Pankraz promises that Liesbeth will never set type again. He promises it many times.'],
  ['','Am nächsten Morgen hängt an jeder Tür ein fehlerfreier Bericht.','The next morning, a flawless report hangs on every door.']],
 hwLie91:[['Liesbeth','Heute ist eine Hochzeitskarte dran. Da setze ich genau, was da steht. Meistens.','It’s a wedding card today. I set exactly what it says. Mostly.']],
 hwLie91b:[['Liesbeth','Vor der Bäckerei stand heute früh eine Schlange. Brot haben die wenigsten gekauft.','There was a line outside the bakery this morning. Hardly anyone was buying bread.']],
 hwLie92:[['','Liesbeth fegt den Hof. Sie fegt immer um dieselben drei Buchstaben herum, die jemand auf dem Pflaster verloren hat.','Liesbeth is sweeping the yard. She keeps sweeping around the same three letters that somebody dropped on the pavement.']],
 hwLie92b:[['Liesbeth','Der Besen hat keine Fächer. Man kann nichts falsch hineinlegen.','A broom has no compartments. You can’t put anything in the wrong place.']],
 // --- nach dem Siegelfall ---
 hwLieW1:[['','Liesbeth sieht auf Kaels Brust. Dann zieht sie unter dem Setzkasten einen gefalteten Bogen hervor.','Liesbeth looks at Kael’s chest. Then she pulls a folded sheet out from under the type case.'],
  ['Liesbeth','Der erste. Den habe ich aufgehoben. Lest die dritte Zeile.','The first one. I kept it. Read the third line.'],
  ['','„Das Licht hat in Weidenau über die Menschen gesiegt.“','“In Weidenau, the Light triumphed over the people.”'],
  ['K','Und darunter steht mein Name. „Geprüft und für richtig befunden.“','And below it stands my name. “Examined and found correct.”'],
  ['Liesbeth','Es war ja auch richtig.','Well, it was correct.'],
  ['','Kael faltet den Bogen wieder zusammen. Es dauert länger als nötig.','Kael folds the sheet up again. It takes longer than it should.'],
  ['Liesbeth','Wenn Ihr einmal etwas zu drucken habt: Ich setze, was ich höre. Und ich höre jetzt sehr gut.','If you ever have something to print: I set what I hear. And my hearing is very good now.']],
 hwLieW1b:[['Liesbeth','Der Steckbrief ist von mir. Die drei Zähne sind mir besonders gelungen, finde ich.','The wanted poster is my work. I’m especially proud of the three teeth.']],
 hwLieW2:[['Liesbeth','Jetzt könnt Ihr es lesen.','Now you can read it.'],['K','Ja.','Yes.'],['Liesbeth','Der Kasten ist abgeschlossen. Einen Besen kann ich Euch leihen.','The case is locked. I can lend you a broom.']],
 hwLieW2b:[['Liesbeth','Meine Tante hat nicht mehr geschrieben. Die Hühner auch nicht.','My aunt hasn’t written anymore. Neither have the hens.']],
 hwLieWneu:[['','Ein Mädchen mit schwarzen Fingern sieht vom Steckbrief zu Kael und wieder zurück.','A girl with black fingers looks from the wanted poster to Kael and back again.'],
  ['Liesbeth','Ihr seid das. Keine Angst. Deshalb hat das Bild ja drei Zähne.','It’s you. Don’t worry. That’s why the picture has three teeth.'],
  ['K','Du hast das gemacht?','You did that?'],
  ['Liesbeth','Ich heiße Liesbeth. Ich mache Fehler. Der hier war mein bester.','I’m Liesbeth. I make mistakes. This one was my best.'],
  ['','Sie zieht einen alten Bericht aus der Schürze. In der dritten Zeile steht: „Das Licht hat in Weidenau über die Menschen gesiegt.“','She pulls an old report out of her apron. The third line says: “In Weidenau, the Light triumphed over the people.”'],
  ['Liesbeth','Den habe ich einunddreißigmal gesetzt. Der Meister hat ihn einunddreißigmal weggeworfen. Behaltet das M. Man braucht es öfter, als man denkt.','I set that thirty-one times. The master threw it away thirty-one times. Keep the M. You need it more often than you’d think.']],
 // --- die Wache mit dem Steckbrief ---
 hwWacheS:[['Wache','Halt! Habt Ihr diese Person gesehen? Drei Zähne, zwei verschiedene Ohren, Blick wie ein Wildschwein.','Halt! Have you seen this person? Three teeth, two mismatched ears, eyes like a wild boar.'],
  ['','Die Wache hält den Steckbrief neben Kaels Gesicht. Sie vergleicht. Sie vergleicht sehr gründlich.','The guard holds the wanted poster up beside Kael’s face. The guard compares them. Very thoroughly.'],
  ['K','Noch nie gesehen.','Never seen anyone like that.'],
  ['Wache','Seid froh. Soll furchtbar gefährlich sein. Wo würdet Ihr so jemanden suchen?','Be glad. Terribly dangerous, they say. Where would you look for someone like that?'],
  ['K','Immer am Kanal entlang.','Just keep following the canal.'],
  ['Wache','Endlich einmal jemand, der mitdenkt.','At last, someone who uses their head.']],
 hwWacheK:[['Wache','Der Kanal ist hier zu Ende.','The canal ends here.'],['K','Dann seid Ihr nah dran.','Then you’re getting close.']],
 hwWacheE:[['Wache','Halt! Ihr seid doch... Moment.','Halt! Aren’t you... wait.'],
  ['','Die Wache sieht auf den Steckbrief. Das Bild ist sehr gut getroffen. Pankraz hat sich Mühe gegeben, und niemand hat ihm hineingepfuscht.','The guard looks at the wanted poster. It’s a very good likeness. Pankraz took great care, and nobody meddled with it.'],
  ['Wache','{Er|Sie} ist es! Zu mir!','It’s {him|her}! To me!']],
 hwWacheN:[['','Die Wachen liegen zwischen den Leinen. Kael nimmt einen der Steckbriefe ab. Es hängen noch elf.','The guards lie between the lines. Kael takes down one of the posters. Eleven more are still hanging.']],
 // --- Färberin Cordula ---
 hwCor1:[['Färberin Cordula','Fasst ruhig alles an. Ihr seid dann eben bis Sonntag blau.','Go on, touch anything you like. You’ll just be blue until Sunday.'],
  ['Färberin Cordula','Was übrig bleibt, fließt hinunter in die Unterstadt. Die Kinder dort wetten jeden Morgen auf die Farbe.','What’s left over flows down to the Lower Town. The children there bet on the color every morning.',()=>!S.flags.auEnde],
  ['Färberin Cordula','Was übrig bleibt, fließt hinunter in die Unterstadt. Früher haben die Kinder dort auf die Farbe gewettet. Jetzt wettet keiner mehr.','What’s left over flows down to the Lower Town. The children there used to bet on the color. Nobody bets anymore.',()=>!!S.flags.auEnde]],
 hwCor2:[['Färberin Cordula','Heute ist Rot dran. Bitte erschreckt nicht, wenn Ihr unten am Kanal seid.','It’s red today. Please don’t be alarmed if you’re down by the canal.',()=>hwFarbe()===0],
  ['Färberin Cordula','Heute ist Blau dran. An blauen Tagen glauben unten alle, der Kanal sei sauber.','It’s blue today. On blue days, everyone down there thinks the canal is clean.',()=>hwFarbe()===1],
  ['Färberin Cordula','Heute ist Gelb dran. Über gelbe Tage reden wir nicht.','It’s yellow today. We don’t talk about yellow days.',()=>hwFarbe()===2]],
 hwCorW:[['Färberin Cordula','In jedem Kragen war ein Name eingestickt. Ich soll sie heraustrennen. Ich trenne sie heraus. Aber wegwerfen steht nicht im Auftrag.','There was a name stitched into every collar. I’m supposed to unpick them. So I unpick them. But the order says nothing about throwing them away.']],
 hwSack:[['','Säcke voll Kleidung, jeder mit dem Zeichen des Ordens. „Alte Sachen, grau färben“, steht auf dem Zettel.','Sacks full of clothes, each with the mark of the Order. The note says: “Old things, dye gray.”',hwMit],
  ['Färberin Cordula','Alles gut erhalten. Viel Kleines ist dabei. Ich frage nicht.','All in good condition. A lot of it is small. I don’t ask.',hwMit],
  ['','Säcke voll Kleidung. Obenauf liegt eine rote Kinderjacke. Im Kragen steht „Gritta, Weidenau“.','Sacks full of clothes. A child’s red jacket lies on top. Stitched into the collar: “Gritta, Weidenau”.',hwOhne],
  ['K','Der Orden wirft wirklich nichts weg.','The Order really doesn’t throw anything away.',hwOhne]],
 // --- Kistenmacher Hartmut ---
 hwHar1:[['Kistenmacher Hartmut','Kisten. Große, kleine, runde nicht. Eine runde Kiste ist ein Fass, und dann kommt der Böttcher und weint.','Crates. Big ones, small ones, no round ones. A round crate is a barrel, and then the cooper comes round and cries.']],
 hwHar2:[['Kistenmacher Hartmut','Der Hof hat dreihundert bestellt, für Silber. Ich frage nie, woher es kommt. Ich frage nur, ob es klappert.','The court ordered three hundred, for silver. I never ask where it comes from. I only ask if it rattles.']],
 hwHarW:[['Kistenmacher Hartmut','Die dreihundert sind leer hinausgefahren und voll zurückgekommen. Ich habe die Räder gesehen. Seitdem baue ich sie ein bisschen zu klein.','Those three hundred went out empty and came back full. I saw the cart wheels. I’ve been making them a little too small ever since.']],
 // --- Fridolin ---
 hwFri1:[['Fridolin','Aus Fehldrucken werden die besten Schiffe! Eins ist bis in die Unterstadt gefahren. Da hat es jemand gegessen.','Misprints make the best boats! One sailed all the way to the Lower Town. Somebody ate it there.']],
 hwFri2:[['Fridolin','Ich habe auf Blau gesetzt. Um einen Knopf.','I bet on blue. A whole button.']],
 hwFriW:[['Fridolin','Das hier ist aus einem Steckbrief. Ihr schwimmt viel besser als die Rübenpreise.','This one’s made from a wanted poster. You float much better than the turnip prices.']]
});

/* ---------- Der Weg hinein ---------- */
for(const[x,tx]of[[2,13],[3,14]])MAPS.stadt.exits.push({x,y:0,to:'handwerk',tx,ty:16,deny:async()=>{
  if(!hwZu())return false;if(hwFrei())await sz('hwZuAuf');else await Nar('Das Tor zum Handwerkerviertel ist heute zu.');await stepBack();return true}});
// Durch das Tor mit den vier Wappen. geTuer (gilden.js, questwechsel.js) weiß, ob es offen ist, und erzählt beim ersten Mal davon
for(const x of[13,14])MAPS.handwerk.exits.push({x,y:0,to:'gildenhof',tx:12,ty:13,deny:async()=>{const m=S.map;await geTuer();if(S.map===m)await stepBack();return true}});
TRAVEL.push(['handwerk',13,14,()=>!hwZu()]);

/* ---------- Der Druckfehler ---------- */
async function hwPankraz(){
  const f=S.flags;
  if(hwWeg())return sz(f.hvBogen===2?'hwPanW2':'hwPanW1');
  if(f.hvD===9)return f.hvBogen===2?sz('hwPan92'):szReihe('hwPan91',['hwPan91','hwPan91b']);
  if(!hwKann())return szReihe('hwPan0',['hwPan0','hwPan0b']);
  if(f.hvD===1)return sz(hwSpuren()?'hwPanFast':'hwPanWarte');
  await sz('hwPan1');
  if(await ask('Nach dem Fehler suchen?',['Nachsehen','Jetzt nicht'])!==0)return sz('hwPanNein');
  f.hvD=1;sfx('ok');await sz('hwPanJa');save();
}
async function hwSpur(k,szene,sonst){
  const f=S.flags;if(f.hvD!==1||!hwKann()||f[k])return sz(sonst);
  f[k]=1;await sz(szene);if(hwSpuren()){sfx('ok');await sz('hwAlle')}save();
}
const hwLeine=()=>hwWeg()?sz(S.flags.hvBogen===2?'hwHaengtRoute':'hwHaengtSchief'):hwSpur('hvH','hwH','hwHaengt');
const hwSetzkasten=()=>S.flags.hvBogen===2?sz('hwKastenZu'):hwSpur('hvK','hwK','hwKasten0');
const hwKiste=()=>hwWeg()&&S.flags.hvA&&hwOhne()?sz('hwAusW'):hwSpur('hvA','hwA','hwAus0');
async function hwLiesbeth(){
  const f=S.flags;
  if(hwWeg()){
    if(f.hvBogen===2)return szReihe('hwLieW2',['hwLieW2','hwLieW2b']);
    if(f.hvLies)return sz('hwLieW1b');
    f.hvLies=1;
    if(f.hvBogen===1)await sz('hwLieW1');
    else{f.hvD=9;f.hvBogen=1;await sz('hwLieWneu');await gainGear('hwletter','Geschenkt')}
    save();return}
  if(f.hvD===9)return f.hvBogen===2?szReihe('hwLie92',['hwLie92','hwLie92b']):szReihe('hwLie91',['hwLie91','hwLie91b']);
  if(f.hvD!==1||!hwKann())return szReihe('hwLie0',['hwLie0','hwLie0b']);
  if(!hwSpuren())return sz('hwLieFrueh');
  await sz('hwLie1');
  const r=await ask('Was tut Kael?',['Sagen, dass der Bogen stimmt','Liesbeth melden']);
  f.hvD=9;
  if(r===1){f.hvBogen=2;await sz('hwMeld');S.gold+=700;sfx('ok');toast('+700 Gold');addRuf('ruf_orden',1)}
  else{f.hvBogen=1;await sz('hwDurch');await gainGear('hwletter','Geschenkt')}
  save();
}
async function hwWache(){
  const f=S.flags;if(f.hvWache)return sz('hwWacheK');
  await sz('hwWacheS');await fadeTo(1,250);f.hvWache=1;await fadeTo(0,250);save();
}
// Ist das Bild gut getroffen, wird Kael sofort erkannt
async function hwErkannt(){
  const f=S.flags;await sz('hwWacheE');
  if(await battle(['ritter','ritter'],{noFlee:1,intro:'Zwei Wachen lassen die Steckbriefe fallen!'})!=='win')return;
  f.hvWache=1;await sz('hwWacheN');save();
}

/* ---------- Figuren und Dinge ---------- */
function hwEnts(a){
  const f=S.flags,m=S.map,w=hwWeg(),p=(id,x,y,o)=>a.push({id,x,y,...o}),s=k=>()=>sz(k),r=(id,k)=>()=>szReihe(id,k),n=t=>()=>Nar(t),
    breit=(id,x,y,b,o)=>{p(id,x,y,{...o,b});for(let i=1;i<b;i++)p(id+'_'+i,x+i,y,{spot:1,talk:o.talk})};
  if(m==='stadt'){
    p('hwtor',4,3,{spot:1,ortsname:'Handwerkerviertel',talk:s('hwBogenT')});p('hwtor2',1,3,{spot:1,talk:s('hwBogenT')});
    if(auAktiv())p('hwtorwache',5,4,{look:'wache',talk:s('hwZuAuf')})}
  if(m!=='handwerk')return;
  const nacht=nightA()>.2?1:0,bild=w?f.hvBogen===2?1:2:0;
  breit('hwpresse',3,5,2,{prop:'hwpresse',talk:n('Die Presse ist älter als die Druckerei. Man hat das Haus um sie herumgebaut.')});
  p('hwpankraz',5,5,{look:'hwpankraz',talk:hwPankraz});
  breit('hwkasten',8,5,2,{prop:'hwkasten',zu:f.hvBogen===2,talk:hwSetzkasten});
  if(f.hvBogen===2)p('hwliesbeth',9,14,{look:'hwliesbeth',talk:hwLiesbeth});else p('hwliesbeth',10,5,{look:'hwliesbeth',talk:hwLiesbeth});
  p('hwausschuss',1,5,{prop:'hwausschuss',talk:hwKiste});
  breit('hwbogen1',7,10,3,{prop:'hwbogen',bild,talk:hwLeine});breit('hwbogen2',8,13,3,{prop:'hwbogen',bild,talk:hwLeine});
  p('hwhartmut',17,5,{look:'hwhartmut',talk:w?s('hwHarW'):r('hwHar',['hwHar1','hwHar2'])});
  p('hwkiste1',18,5,{prop:'kisten',talk:n('Kisten in drei Größen. Auf der kleinsten steht „Probe“, auf der größten „Zu groß“.')});p('hwkiste2',20,6,{prop:'kisten',talk:n('Frisches Holz. Es riecht nach Harz.')});
  p('hwfridolin',19,14,{look:'hwfridolin',talk:w?s('hwFriW'):r('hwFri',['hwFri1','hwFri2'])});
  p('hwcordula',24,5,{look:'hwcordula',talk:w?s('hwCorW'):r('hwCor',['hwCor1','hwCor2'])});
  for(const[i,x,y]of[[0,26,5],[1,26,10],[2,23,15]])p('hwbottich'+i,x,y,{prop:'hwbottich',v:i,talk:n(['Ein Bottich mit Rot. Der Rührstab ist bis oben hin gefärbt, Cordula auch.','Ein Bottich mit Blau. Unten liegt ein Schuh.','Ein Bottich mit Gelb. Eine Wespe kreist darüber und ist sehr verwirrt.'][i])});
  breit('hwtuch',23,12,3,{prop:'hwtuch',talk:n('Lange Tücher im Wind. Sie tropfen in drei Farben.')});
  breit('hwsack',25,15,2,{prop:'hwsaecke',talk:s('hwSack')});
  for(const[x,y]of[[12,6],[15,6],[12,9],[15,9]])p('hwl'+x+'_'+y,x,y,{prop:'gasslaterne',an:nacht,talk:n('Eine Laterne. Jemand hat mit Druckerschwärze „Bitte putzen“ daraufgeschrieben.')});
  p('hwbank',6,14,{prop:'bank',talk:n('Eine Bank voller schwarzer Fingerabdrücke.')});
  p('hwt1',3,3,{spot:1,talk:n('Die Druckerei. Durch das Fenster sieht man Papier bis unter die Decke und zwei Katzen darauf.')});p('hwt2',19,3,{spot:1,talk:n('Die Kistenmacherei. Die Tür ist aus Kistendeckeln.')});p('hwt3',24,3,{spot:1,talk:n('Die Färberei. Die Türklinke hat sieben Farben.')});
  for(const[i,x]of[[4,3],[5,18]])p('hwt'+i,x,12,{spot:1,talk:n('Hier wohnen Leute, die früh aufstehen. Es ist niemand da.')});
  if(w){if(f.hvBogen!==2)f.hvWache?p('hwwache',20,16,{look:'wache',talk:hwWache}):p('hwwache',11,8,{look:'wache',talk:hwWache})}
}
{const alt=ents;ents=function(){const a=alt();if(hwFrei())hwEnts(a);return a}}
{const alt=onEnter;onEnter=async function(){
  if(hwFrei()&&S.map==='handwerk'){
    const f=S.flags,w=hwWeg();
    if(w?!f.hvW:!f.hv){f.hv=1;if(w)f.hvW=1;await sz(w?'hwAnW':'hwAn');save()}
    if(w&&f.hvBogen===2&&!f.hvWache)await hwErkannt();
  }
  return alt()}}

/* ---------- Ziele ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt(),f=S&&S.flags;if(!hwFrei()||!hwKann()||f.hvD===9||f.endB)return s;
  const z=(t,id)=>s.push(auAktiv()?nz('hvd','Der Druckfehler: Das Handwerkerviertel ist gerade geschlossen.'):nz('hvd',t,{map:'handwerk',id}));
  if(!f.hvD){if(f.hv&&!auAktiv())z('Im Handwerkerviertel von Aurenhall schimpft ein Drucker über einen Fehler.','hwpankraz')}
  else if(!f.hvH)z('Der Druckfehler: Sieh dir die Bogen auf der Leine an.','hwbogen1');
  else if(!f.hvK)z('Der Druckfehler: Sieh in den Setzkasten.','hwkasten');
  else if(!f.hvA)z('Der Druckfehler: Sieh in die Kiste mit den Fehldrucken.','hwausschuss');
  else z('Der Druckfehler: Sprich mit dem Lehrmädchen Liesbeth.','hwliesbeth');
  return s}}

/* ---------- Abspann ---------- */
const HW_ABS={
 b1:{n:'Die Druckerei',ton:'tag',bg:['huegel'],p:[['haus',90],['haus',160,{w:40}]],t:['Liesbeth hat die Druckerei übernommen. Über der Tür hängt gerahmt ein Bogen mit einem einzigen Fehler. Es ist keiner.','Liesbeth took over the print shop. A framed sheet with a single mistake hangs above the door. It isn’t one.']},
 b2:{n:'Die Druckerei',ton:'abend',bg:['huegel'],p:[['haus',150,{w:40}]],t:['Der Schlüssel zum Setzkasten kam eines Morgens mit der Post. Liesbeth hat ihn angenommen. Geschrieben hat sie Kael nicht.','One morning, the key to the type case came in the mail. Liesbeth accepted it. She did not write to Kael.']}};
for(const k in HW_ABS)I18N_D[HW_ABS[k].t[0]]=HW_ABS[k].t[1];
{const alt=absTafeln;absTafeln=function(art){
  const T_=alt(art),b=S.flags.hvBogen;if(art==='licht'||!b)return T_;
  const k=HW_ABS['b'+b];T_.splice(Math.max(0,T_.length-1),0,{...k,t:k.t[0]});return T_}}

/* ---------- Tagebuch ---------- */
TB.push({k:'hvd1',w:f=>f.hvBogen===1&&f.hvK,n:'Der Druckfehler',t:['Ich habe heute vierhundert Bogen für richtig erklärt. Ein Mädchen hat mir einen Buchstaben in die Hand gelegt. Meine Augen sagen S. Mein Daumen sagt M. Ich habe es niemandem erzählt.'],r:'Der Daumen hatte recht.'},
 {k:'hvd2',w:f=>f.hvBogen===2,n:'Der Druckfehler',t:['In der Druckerei hat ein Lehrmädchen den Bericht des Ordens geändert. Ich habe es gemeldet. Jetzt ist er fehlerfrei. Ich weiß immer noch nicht, was der Fehler war.'],r:'Jetzt weiß ich es.'},
 {k:'hvw',w:f=>f.hvW,n:'Mein Gesicht auf Papier',t:['Im Handwerkerviertel hängt mein Bild auf der Leine. Fridolin faltet Schiffe daraus. Es ist das Beste, was man damit machen kann.']});

/* ---------- Englisch ---------- */
wrEN({
 'Handwerkerviertel':'Craftsmen’s Quarter','Bleiletter M':'Lead Letter M','Drucker Pankraz':'Pankraz the Printer','Liesbeth':'Liesbeth','Färberin Cordula':'Cordula the Dyer','Kistenmacher Hartmut':'Hartmut the Crate Maker','Fridolin':'Fridolin',
 'Das Tor zum Handwerkerviertel ist heute zu.':'The gate to the Craftsmen’s Quarter is closed today.',
 'Nach dem Fehler suchen?':'Look for the mistake?','Nachsehen':'Take a look','Sagen, dass der Bogen stimmt':'Say the sheet is correct','Liesbeth melden':'Report Liesbeth',
 'Zwei Wachen lassen die Steckbriefe fallen!':'Two guards drop their wanted posters!',
 'Die Presse ist älter als die Druckerei. Man hat das Haus um sie herumgebaut.':'The press is older than the print shop. They built the house around it.',
 'Kisten in drei Größen. Auf der kleinsten steht „Probe“, auf der größten „Zu groß“.':'Crates in three sizes. The smallest is labeled “Sample”, the largest “Too big”.','Frisches Holz. Es riecht nach Harz.':'Fresh wood. It smells of resin.',
 'Ein Bottich mit Rot. Der Rührstab ist bis oben hin gefärbt, Cordula auch.':'A vat of red. The stirring stick is dyed all the way up, and so is Cordula.','Ein Bottich mit Blau. Unten liegt ein Schuh.':'A vat of blue. There’s a shoe at the bottom.','Ein Bottich mit Gelb. Eine Wespe kreist darüber und ist sehr verwirrt.':'A vat of yellow. A wasp is circling above it, very confused.',
 'Lange Tücher im Wind. Sie tropfen in drei Farben.':'Long cloths in the wind. They drip in three colors.',
 'Eine Laterne. Jemand hat mit Druckerschwärze „Bitte putzen“ daraufgeschrieben.':'A lantern. Someone has written “Please clean me” on it in printer’s ink.','Eine Bank voller schwarzer Fingerabdrücke.':'A bench covered in black fingerprints.',
 'Die Druckerei. Durch das Fenster sieht man Papier bis unter die Decke und zwei Katzen darauf.':'The print shop. Through the window you can see paper stacked to the ceiling, with two cats on top.','Die Kistenmacherei. Die Tür ist aus Kistendeckeln.':'The crate workshop. The door is made of crate lids.','Die Färberei. Die Türklinke hat sieben Farben.':'The dye works. The door handle is seven different colors.',
 'Hier wohnen Leute, die früh aufstehen. Es ist niemand da.':'People who get up early live here. Nobody’s home.',
 'Der Druckfehler: Das Handwerkerviertel ist gerade geschlossen.':'The Misprint: The Craftsmen’s Quarter is closed right now.','Im Handwerkerviertel von Aurenhall schimpft ein Drucker über einen Fehler.':'In Aurenhall’s Craftsmen’s Quarter, a printer is cursing about a mistake.',
 'Der Druckfehler: Sieh dir die Bogen auf der Leine an.':'The Misprint: Look at the sheets on the line.','Der Druckfehler: Sieh in den Setzkasten.':'The Misprint: Look in the type case.','Der Druckfehler: Sieh in die Kiste mit den Fehldrucken.':'The Misprint: Look in the crate of misprints.','Der Druckfehler: Sprich mit dem Lehrmädchen Liesbeth.':'The Misprint: Talk to the apprentice, Liesbeth.',
 'Die Druckerei':'The Print Shop','Der Druckfehler':'The Misprint','Mein Gesicht auf Papier':'My Face on Paper',
 'Ich habe heute vierhundert Bogen für richtig erklärt. Ein Mädchen hat mir einen Buchstaben in die Hand gelegt. Meine Augen sagen S. Mein Daumen sagt M. Ich habe es niemandem erzählt.':'Today I declared four hundred sheets correct. A girl put a letter in my hand. My eyes say S. My thumb says M. I haven’t told anyone.',
 'Der Daumen hatte recht.':'The thumb was right.',
 'In der Druckerei hat ein Lehrmädchen den Bericht des Ordens geändert. Ich habe es gemeldet. Jetzt ist er fehlerfrei. Ich weiß immer noch nicht, was der Fehler war.':'An apprentice at the print shop altered the Order’s report. I reported it. Now it’s flawless. I still don’t know what the mistake was.','Jetzt weiß ich es.':'Now I know.',
 'Im Handwerkerviertel hängt mein Bild auf der Leine. Fridolin faltet Schiffe daraus. Es ist das Beste, was man damit machen kann.':'My picture is hanging on the line in the Craftsmen’s Quarter. Fridolin folds it into boats. That’s the best thing anyone could do with it.'
});
