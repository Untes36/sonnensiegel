// Sunseal · Post im Lager: Leute, denen Kael geholfen oder geschadet hat, schreiben später einen Brief
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach enden.js, vor kampfblende.js und start.js).
/* Neuer Brief: eine Zeile in BRF.
     w(f)  wann die Tat feststeht (f = S.flags). Gilt auch noch beim Zustellen, sonst kommt der Brief nicht
     von   Absender · t Absätze [deutsch, englisch] · g Gruß am Ende
     dm:1  geschrieben von jemandem, den das Siegel als Schatten zeigt. Mit Siegel krabbeln die Buchstaben, nur ‹markierte› Wörter bleiben stehen.
           Ist das Siegel ab, gilt der Brief wieder als ungelesen und lässt sich endlich lesen
     siegel:1  kommt nur, solange Kael das Siegel trägt · nach: Kämpfe seit der Tat (sonst BR_NACH)
     art   'amt' oder 'kind' (Papier) · bild: Zeichnung aus BR_BILD · gib: was im Umschlag liegt
     s, o  was danach gesagt wird, mit Siegel und ohne: [wer, deutsch, englisch]. Gefährten reden nur, wenn sie dabei sind
   S.post={t:{id: Kämpfe, als die Tat bemerkt wurde}, da:[zugestellt, neuester zuletzt], g:{id: 1 mit Siegel gelesen, 2 ohne, 3 beides}, z: Kämpfe beim letzten Zustellen, k: Kasten schon einmal geöffnet} */
const BR_NACH=5,BR_PAUSE=4;
const brF=()=>S.flags,brOrt=[11,15];

/* ---------- Die Briefe ---------- */
const BRF={
 /* Vom Orden */
 orden1:{siegel:1,nach:0,art:'amt',w:()=>(S.bw||0)>=3,von:['Ordenspost','Post of the Order'],
  t:[['An alle Siegelträger! Das Siegel ist täglich zu polieren. Wer dabei Stimmen hört, poliert zu fest.','To all seal bearers! Your seal is to be polished daily. If you hear voices while polishing, you are pressing too hard.'],
   ['Bei Kopfschmerzen, schlechten Träumen oder Mitleid wendet Euch bitte an Bruder Benedikt. Er hat donnerstags Zeit.','In case of headaches, bad dreams or pity, please see Brother Benedikt. He is available on Thursdays.']],
  g:['Das Licht mit Euch','The Light be with you'],
  s:[['K','Donnerstags. Gut zu wissen.','Thursdays. Good to know.'],['brann','Was machen die mit Leuten, die freitags Mitleid haben?','What do they do with people who feel pity on a Friday?']],
  o:[['K','Ich hatte jeden Tag Kopfschmerzen. Ich habe immer nur fester poliert.','I had a headache every day. I just kept polishing harder.']]},
 orden2:{nach:2,art:'amt',w:f=>f.route,von:['Ordenspost','Post of the Order'],
  t:[['Eure Mitgliedschaft im Sonnenorden ist erloschen. Bitte schickt zurück: ein Siegel, einen Umhang, ein Liederbuch.','Your membership in the Sun Order has expired. Please return the following: one seal, one cloak, one hymn book.'],
   ['Für verlorene Liederbücher berechnen wir vier Gold. Für verlorenen Glauben gibt es kein Formular.','Lost hymn books will be charged at four gold. There is no form for lost faith.']],
  g:['Hochachtungsvoll','Yours faithfully'],
  o:[['K','Das Liederbuch können sie haben.','They can have the hymn book.'],['brann','Das nehme ich zum Feuermachen. Seit Mai.','I’ve been using that to light the fire. Since May.']]},

 /* Sonnenburg */
 mara:{siegel:1,w:f=>f.maraBrot&&f.hirte&&!f.maraBrief,von:['Mara','Mara'],
  t:[['Liebes Kind, ich backe jeden Sonntag zwei Brote. Eins für mich und eins für Jorin. Seins bekommt am Abend der Junge vom Brunnen, damit es nicht hart wird.','Dear child, every Sunday I bake two loaves. One for me and one for Jorin. In the evening the boy by the well gets Jorin’s, so it doesn’t go stale.'],
   ['An Jorins Hirtenstab hängt oben ein Glöckchen. Das habe ich ihm geschenkt, als er seine ersten Schafe bekam. Wenn Ihr es irgendwo hört, ist er nicht weit.','There is a little bell at the top of Jorin’s crook. I gave it to him when he got his first sheep. If you ever hear it, he isn’t far away.']],
  g:['Eure Mara','Yours, Mara'],
  s:[['K','Ein Glöckchen. Komisch. Hier im Lager klingelt nachts auch manchmal etwas.','A little bell. Funny. Something here in the camp jingles at night sometimes, too.'],['lyra','...Ich gehe Holz holen.','...I’ll go and get some wood.']],
  o:[['K','Es hängt keine zwanzig Schritte von hier. Es war die ganze Zeit da.','It’s not twenty paces from here. It was there the whole time.']]},
 junge1:{siegel:1,art:'kind',w:f=>f.hirte,bild:'pappe',von:['Der Junge aus der Sonnenburg','The Boy from Sunhold Castle'],
  t:[['{Lieber Ritter|Liebe Ritterin} Kael, ich habe mir ein Siegel aus Pappe gemacht. Damit habe ich meine Schwester angeguckt und gesagt, dass sie ein Dämon ist.','Dear Kael, I made a seal out of cardboard. I looked at my sister through it and told her she was a demon.'],
   ['Da hat sie geweint. Das machen Dämonen so, oder?','Then she cried. That’s what demons do, right?']],
  g:['Dein größter Freund','Your biggest fan'],
  s:[['K','Aus Pappe! Der Junge hat Talent.','Out of cardboard! The boy has talent.'],['lyra','Er hat eine Schwester, die weint, Kael.','He has a sister who’s crying, Kael.']],
  o:[['K','Er hat es von mir gelernt.','He learned it from me.']]},
 junge2:{nach:2,art:'kind',w:f=>f.route&&brDa('junge1'),von:['Der Junge aus der Sonnenburg','The Boy from Sunhold Castle'],
  t:[['Lieber Kael, hier sagen sie, du bist jetzt böse. Stimmt das?','Dear Kael, everybody here says you’re bad now. Is that true?'],
   ['Mein Siegel habe ich in den Brunnen geworfen. Es ist aus Pappe, darum schwimmt es noch. Bei meiner Schwester habe ich mich entschuldigt. Wie macht man das, wenn man es bei ganz vielen muss?','I threw my seal down the well. It’s cardboard, so it’s still floating. I said sorry to my sister. How do you do it if you have to say it to lots and lots of people?']],
  g:['Dein Freund','Your friend'],
  o:[['K','Man fängt mit einem an. Du warst schneller als ich.','You start with one. You were quicker than me.']]},

 /* Grenzweg */
 jost:{w:f=>f.jostFrei&&!f.ab_jost,von:['J. (schwarz)','J. (Black)'],
  t:[['Ritter, ich schreibe nicht gern, also kurz. Euer Posten am Grenzweg schläft ab Mitternacht. Das wollte ich nicht ausnutzen.','Knight, I don’t like writing, so I’ll be brief. Your sentry on the Border Road falls asleep at midnight. I wasn’t going to take advantage of that.'],
   ['Ich habe es dann doch ausgenutzt. Achtzehn Leute, zwei Ziegen. Die Ziegen waren am lautesten.','Then I did. Eighteen people, two goats. The goats made the most noise.'],
   ['Die zwanzig Gold für den mit der Axt habe ich noch. Sie liegen gut bei mir.','I still have the twenty gold I owe the one with the axe. It’s in good hands.']],
  g:['Ich vergesse nichts','I don’t forget'],
  s:[['K','Ein Räuber schreibt uns, was er getan hat. Wie dumm von ihm.','A robber writes to tell us what he did. How foolish of him.'],['brann','Er gibt die zwanzig Gold zu. Schriftlich! Das hebe ich auf.','He admits to the twenty gold. In writing! I’m keeping this.']],
  o:[['K','Achtzehn. An dem Tag, an dem ich ihn laufen ließ, war ich stolz auf andere Dinge.','Eighteen. The day I let him go, I was proud of other things.']]},
 rudger:{siegel:1,art:'amt',w:f=>f.jostOrden&&!f.ab_jost,von:['Hauptmann Rudger, Wachturm','Captain Rudger, Watchtower'],
  t:[['Meldung: Das Urteil gegen den Schwarzen Jost ist vollstreckt. Der Grenzweg ist ruhig.','Report: The sentence against Black Jost has been carried out. The Border Road is quiet.'],
   ['Jeden Morgen liegt Brot vor dem Turm. Die Leute bringen es für ihn. Ich habe Befehl, es wegzuräumen. Ich räume es am Abend weg. Dann ist es meistens schon fort.','Every morning there is bread outside the tower. People bring it for him. My orders are to clear it away. I do so in the evening. By then it is usually gone.'],
   ['Seit heute fehlt auch sein Hut. Ich habe nichts gesehen.','As of today his hat is missing, too. I saw nothing.']],
  g:['Rudger','Rudger'],
  s:[['K','„Der Grenzweg ist ruhig.“ Mehr wollte ich nicht hören.','“The Border Road is quiet.” That’s all I wanted to hear.']],
  o:[['K','Wer nichts hatte, bekam von ihm ein Brot. Jetzt bringen sie es zurück.','Anyone who had nothing got a loaf from him. Now they’re bringing it back.']]},

 /* Berichte und das Boot */
 siedler:{siegel:1,w:f=>f.bericht1===1&&besiedelt('dorf'),von:['Eine Familie aus Weidenau','A Family in Weidenau'],
  t:[['Wir möchten uns für das Haus bedanken. Es war alles da, sogar Holz neben dem Herd. Im Schrank hingen Kinderkleider. Sie passen unserer Kleinen, als wären sie für sie genäht.','We would like to thank you for the house. Everything was there, even firewood by the stove. There were children’s clothes in the wardrobe. They fit our little girl as if they had been made for her.'],
   ['Am Türrahmen sind Striche, wie groß jemand jedes Jahr geworden ist. Wir haben einfach weitergemessen.','There are marks on the door frame showing how tall someone was each year. We simply kept measuring.'],
   ['Nur eine Frage: Bei wem sollen wir uns für die Kleider bedanken?','Just one question: whom should we thank for the clothes?']],
  g:['Eure Siedler','Your settlers'],
  s:[['K','Schatten, die ihre Kinder messen. Sie ahmen wirklich alles nach.','Shadows that measure their children. They really do imitate everything.'],['brann','Ja. Alles. Bis auf den letzten Strich.','Yeah. Everything. Down to the last mark.']],
  o:[['K','Ich habe unterschrieben, dass es niemanden gibt, dem man danken kann.','I signed a paper saying there was no one left to thank.']]},
 kanzlei:{siegel:1,art:'amt',w:f=>f.bericht1===2,von:['Königliche Kanzlei, Abteilung Berichte','Royal Chancery, Department of Reports'],
  t:[['In Eurem Bericht über Weidenau steht das Wort „geflohen“. Dafür haben wir kein Kästchen.','Your report on Weidenau contains the word “fled”. We do not have a box for that.'],
   ['Vorhanden sind: „keine Überlebenden“, „fast keine Überlebenden“ und „Wetter“. Wir haben vorläufig „Wetter“ angekreuzt.','The available boxes are “no survivors”, “almost no survivors” and “weather”. For the time being, we have ticked “weather”.'],
   ['Bitte bestätigt binnen drei Tagen, dass es geregnet hat.','Please confirm within three days that it rained.']],
  g:['Mit königlichem Gruß','With royal regards'],
  s:[['K','Es hat aber gar nicht geregnet.','But it didn’t rain.'],['cassian','Soll ich das melden, Kael? Dafür gibt es bestimmt auch ein Formular.','Shall I report that, Kael? I’m sure there’s a form for that, too.']],
  o:[['K','Sie hatten kein Kästchen für Leute, die noch leben.','They didn’t have a box for people who were still alive.']]},
 boot1:{siegel:1,art:'amt',w:f=>f.boot===1,von:['Ordenskasse, Fanggeld','Treasury of the Order, Bounties'],
  t:[['Quittung für ein Boot vor den Inseln. Gezählt wurden drei große Schatten und vier kleine. Kleine zählen halb, das macht zusammen fünf.','Receipt for one boat off the islands. Count: three large shadows and four small ones. Small ones count as half, which makes five in all.'],
   ['Der Betrag von 120 Gold stimmt damit genau. Bitte unterschreibt unten.','The sum of 120 gold is therefore correct. Please sign below.'],
   ['Nachtrag: Der Schreiber, der gezählt hat, bittet um eine andere Aufgabe. Falls Ihr ein gutes Wort für ihn hättet.','P.S. The clerk who did the counting has asked for other duties. If you could put in a good word for him.']],
  g:['Die Ordenskasse','The Treasury'],
  s:[['K','Genau gerechnet. ...Warum will der Schreiber da weg?','Precise work. ...Why does the clerk want to leave?'],['brann','Vielleicht kann er rechnen.','Maybe he’s good at sums.']],
  o:[['K','Kleine zählen halb.','Small ones count as half.']]},
 ole:{dm:1,art:'kind',w:f=>f.boot===2&&owG('m2')!==2,bild:'moewe',von:['Ole und Tilda, irgendwo im Süden','Ole and Tilda, somewhere in the south'],
  t:[['Hallo! Der alte Fischer sagt, du hast uns gesehen und nichts gesagt. ‹Danke› fürs Nichtssagen.','Hello! The old fisherman says you saw us and didn’t say anything. ‹Thank› ‹you› for not saying anything.'],
   ['Hier gibt es viele ‹Möwen›. Eine klaut immer unser Essen. Tilda hat sie ‹Kael› genannt. Das ist nicht böse gemeint.','There are lots of ‹seagulls› here. One of them keeps stealing our food. Tilda named it ‹Kael›. She doesn’t mean it in a bad way.'],
   ['Fenja vermisst ihre ‹Katze›. Wenn du sie siehst, sag ihr, wir kommen wieder.','Fenja misses her ‹cat›. If you see it, tell it we’re coming back.']],
  g:['Ole und Tilda','Ole and Tilda'],
  s:[['K','Dämonenschrift. ...Aber da steht „Katze“.','Demon script. ...But that says “cat”.'],['lyra','Soll ich ihn dir vorlesen?','Shall I read it to you?'],['K','Nein. Leg ihn zu den anderen Sachen.','No. Put it with the other things.']],
  o:[['K','Sie haben eine Möwe nach mir benannt.','They named a seagull after me.'],['brann','Klaut Essen. Passt.','Steals food. Fits.']]},

 /* Emmerich und sein Vater */
 emmHenker:{siegel:1,w:f=>f.desert===1&&fq('o2')>=3&&!f.ab_emm,von:['Ein Wärter aus Aurenhall','A Jailer in Aurenhall'],
  t:[['Der Deserteur Emmerich durfte in der letzten Nacht noch einen Brief schreiben. Er liegt bei.','On his last night, the deserter Emmerich was allowed to write a letter. It is enclosed.'],
   ['Er saß lange davor. Er wollte an seinen Bruder schreiben. Dann fiel ihm etwas ein, und er hat die Feder weggelegt.','He sat over it for a long time. He wanted to write to his brother. Then he remembered something and put down the quill.'],
   ['Zum Schluss hat er Euren Namen auf den Umschlag gesetzt. Das Blatt ist leer. Ich habe zweimal nachgesehen.','In the end he put your name on the envelope. The page is blank. I looked twice.']],
  g:['Ein Wärter','A jailer'],
  s:[['K','Leer. Ein Schatten hat eben nichts zu sagen.','Blank. A shadow has nothing to say, I suppose.'],['','Kael faltet das leere Blatt trotzdem wieder ordentlich zusammen.','Kael folds the blank page neatly all the same.']],
  o:[['K','Er wusste nicht, wem er sonst schreiben sollte. Ich auch nicht.','He didn’t know who else to write to. Neither would I.']]},
 emmerich:{dm:1,nach:4,w:f=>f.ab_emm===1,von:['Emmerich, Möwenbucht','Emmerich, Gull Bay'],gib:{trank:2},
  t:[['Das vierte ‹Brot› ist etwas geworden! Außen braun, innen weich. Ich habe es angeschaut und mich nicht getraut, es anzuschneiden.','The fourth ‹loaf› turned out right! Brown on the outside, soft on the inside. I sat looking at it and didn’t dare cut it.'],
   ['Die Fischer sagen, ich singe beim Kneten falsch. Das ist richtig so. ‹Joris› konnte es auch nicht besser.','The fishermen say I sing off-key while I knead. That’s how it should be. ‹Joris› was no better.'],
   ['Ich lege Euch etwas gegen Kratzer bei. Ihr habt ja immer welche.','I’m enclosing something for scratches. You always seem to have some.']],
  g:['Emmerich','Emmerich'],
  s:[['K','Sein Brief riecht nach Mehl. Mehr kann ich nicht lesen.','His letter smells of flour. That’s all I can make out.']],
  o:[['K','Beim vierten Mal ist es etwas geworden. Das merke ich mir.','It turned out right the fourth time. I’ll remember that.']]},
 baecker:{nach:4,w:f=>f.ab_emm===2,von:['Der alte Bäcker, Aurenhall','The Old Baker, Aurenhall'],
  t:[['Ich schicke Euch kein Brot. Ich dachte, das beruhigt Euch.','I am not sending you any bread. I thought that would put your mind at ease.'],
   ['Der Ofen war drei Tage kalt. Dann stand ein Kind in der Tür und fragte, ob ich krank bin. Da habe ich wieder Feuer gemacht.','The oven was cold for three days. Then a child stood in the doorway and asked if I was ill. So I lit the fire again.'],
   ['Ich verzeihe Euch nicht. Aber ich backe.','I do not forgive you. But I am baking.']],
  g:['Der Vater von Joris und Emmerich','The father of Joris and Emmerich'],
  s:[['K','Warum schreibt er mir das?','Why is he telling me this?'],['lyra','Weil er sonst keinen mehr hat, dem er schreiben kann.','Because he has nobody left to write to.']],
  o:[['K','Er backt. Das ist mehr, als ich verdient habe zu hören.','He’s baking. That’s more than I deserve to hear.']]},

 /* Gesa und Lotte */
 gesa:{dm:1,w:f=>f.gesaV>1,von:['Gesa, im Stall','Gesa, in the barn'],gib:{tee:2},
  t:[['Man sieht Euch an, dass Ihr schlecht ‹schlaft›. Ich habe sieben Kinder großgezogen, mir macht man da nichts vor.','I can see from your face that you ‹sleep› badly. I raised seven children, you can’t fool me.'],
   ['Unter Euer ‹Kissen› gehört ein Knoten aus Wurzeln. Und wenn das Kissen morgens wieder auf dem Boden liegt, dann war es kein guter Knoten. Dann macht Ihr einen neuen.','A knot of roots belongs under your ‹pillow›. And if the pillow is on the floor again in the morning, it wasn’t a good knot. Then you tie a new one.'],
   ['Der ‹Tee› ist gegen alles andere.','The ‹tea› is for everything else.']],
  g:['Gesa','Gesa'],
  s:[['K','„Kissen“. Woher weiß sie von meinem Kissen?','“Pillow.” How does she know about my pillow?'],['','In dieser Nacht liegt Kael lange wach.','That night, Kael lies awake for a long time.']],
  o:[['K','Den Knoten mache ich heute Abend.','I’ll tie that knot tonight.']]},
 lotte:{siegel:1,art:'kind',w:f=>f.gesaV===1&&!f.ab_gesa,von:['Lotte, Weidenau','Lotte, Weidenau'],
  t:[['Liebe Gesa! Ich weiß nicht, wo du bist. Darum schreibe ich an Kael. {Der|Die} hat dich ja weggebracht und muss es wissen.','Dear Gesa! I don’t know where you are. So I’m writing to Kael. {He|She} took you away, so {he|she} must know.'],
   ['Deine Wurzeln liegen noch vor dem Stall. Keiner traut sich, sie aufzuheben. Ich passe auf, dass niemand drauftritt.','Your roots are still lying outside the barn. Nobody dares to pick them up. I’m making sure no one steps on them.'],
   ['Wann kommst du wieder?','When are you coming back?'],
   ['An Kael: Bitte weitergeben! Danke!','To Kael: Please pass this on! Thank you!']],
  g:['Lotte','Lotte'],
  s:[['K','Wohin soll ich den denn weitergeben?','Where am I supposed to pass this on to?'],['brann','Tja. Wohin?','Good question. Where?']],
  o:[['K','Ich habe ihn nie weitergegeben. Ich habe nicht einmal gefragt, wo sie ist.','I never passed it on. I never even asked where she was.']]},

 /* Familie Lind und Marit */
 lind:{dm:1,art:'kind',w:f=>f.fam===1||f.fam===2,bild:'familie',von:['Familie Lind, an der Küste','The Lind Family, on the coast'],
  t:[['Wir sind da. Meine Schwester hatte schon ‹vier› Betten bezogen, dabei wusste sie gar nicht, wann wir kommen.','We made it. My sister had already made up ‹four› beds, though she had no idea when we were coming.'],
   ['Die Kleinen haben Euch gemalt. Der große gelbe Kreis seid Ihr. Ich habe ihnen gesagt, dass Ihr darunter bestimmt auch ein ‹Gesicht› habt.','The little ones drew a picture of you. The big yellow circle is you. I told them that you must have a ‹face› under there, too.']],
  g:['Lind, und drei Kritzeleien','Lind, and three scribbles'],
  s:[['K','Vier Leute und eine Sonne auf zwei Beinen. Was soll das sein?','Four people and a sun with two legs. What’s that supposed to be?'],['lyra','Du.','You.']],
  o:[['K','Ich hatte ein Gesicht darunter. Ich habe es nur selbst nicht gesehen.','I did have a face under there. I just couldn’t see it myself.']]},
 marit:{siegel:1,w:f=>f.fam===3&&!f.ab_lind,von:['Marit, Fischerin','Marit, fisherwoman'],
  t:[['An alle Posten des Ordens. Ich suche meinen Bruder Lind, seine Frau und zwei Kinder. Sie wollten zum Vollmond bei mir sein.','To all checkpoints of the Order. I am looking for my brother Lind, his wife and their two children. They were supposed to be here by the full moon.'],
   ['Ich habe diesen Brief vierzehnmal abgeschrieben, für jeden Posten einen. Bitte antwortet, auch wenn es nichts Gutes ist.','I have copied this letter fourteen times, one for each checkpoint. Please reply, even if the news is not good.']],
  g:['Marit, Möwenbucht','Marit, Gull Bay'],
  s:[['K','Vierzehn Posten. Einer wird schon etwas wissen.','Fourteen checkpoints. One of them is bound to know something.'],['lyra','Ja, Kael. Einer weiß es.','Yes, Kael. One of them knows.']],
  o:[['K','Ich war der Posten. Ich habe ihr nie geantwortet.','I was the checkpoint. I never wrote back.']]},

 /* Der Alte Kreis */
 hedda:{w:f=>f.kreisHilfe,von:['Mutter Hedda','Mother Hedda'],gib:{tee:2},
  t:[['Das Fieber ist weg. Einer hat sich beschwert, dass deine Tränke scheußlich schmecken. Daran habe ich gemerkt, dass er gesund ist.','The fever is gone. One of them complained that your potions taste awful. That’s how I knew he was well again.'],
   ['Ich habe ihnen nicht gesagt, von wem die Tränke sind. Sie haben auch nicht gefragt. Sie haben nur dein Zeichen auf der Flasche gesehen und trotzdem getrunken.','I didn’t tell them who the potions came from. They didn’t ask, either. They saw your sign on the bottle and drank anyway.']],
  g:['Hedda','Hedda'],
  s:[['K','Sie kochen dort auch Tee. Ich probiere ihn. Nur zur Sicherheit.','They make tea there, too. I’ll try some. Just to be safe.']],
  o:[['K','Und trotzdem getrunken. Ich weiß nicht, ob ich das gekonnt hätte.','And drank anyway. I don’t know if I could have.']]},
 garten:{siegel:1,art:'amt',w:f=>f.kreisVerrat,von:['Ordensstreife Nebelwald','Order Patrol, Mistwood'],
  t:[['Betrifft Eure Meldung zum Kräutergarten. Wir haben alles durchsucht. Von der Alten keine Spur.','Regarding your report on the herb garden. We searched everything. No trace of the old woman.'],
   ['Gefunden haben wir zwölf kleine Decken. Sie waren noch warm.','We did find twelve small blankets. They were still warm.'],
   ['Tragen wir das als Erfolg ein?','Shall we record this as a success?']],
  g:['Der Streifenführer','The patrol leader'],
  s:[['K','Zwölf Decken weniger für den Feind. Ja. Ein Erfolg.','Twelve fewer blankets for the enemy. Yes. A success.'],['','Kael liest das Wort „kleine“ noch einmal.','Kael reads the word “small” again.']],
  o:[['K','Im Nebelwald ist es auch im Sommer kalt. Und sie hatten danach keine Decken mehr.','The Mistwood is cold even in summer. And after that they had no blankets.']]},

 /* Kopfgelder */
 faehr:{w:()=>kgSt('kgfaehr')===3&&!abSt('faehr'),von:['Euer dankbarer Fährmann','Your Grateful Ferryman'],
  t:[['{Verehrter Herr Ritter|Verehrte Frau Ritterin}, ich halte mein Wort. Im Moor fahre ich nicht mehr. Die feuchte Luft war schlecht für meine Knie.','Honored {sir knight|lady}, I am keeping my word. I no longer work in the bog. The damp was bad for my knees.'],
   ['Ich habe jetzt einen Karren. Die Leute sitzen trocken und erzählen viel. Jedenfalls am Anfang.','I have a cart now. People sit nice and dry and have so much to say. At first, anyway.'],
   ['Eine Frage noch: Welche Schuhgröße habt Ihr eigentlich?','One more question: what size boots do you wear?']],
  g:['Immer unterwegs','Always on the road'],
  s:[['K','Seht ihr? Er hat eine ehrliche Arbeit gefunden.','You see? He has found honest work.'],['brann','Er fragt nach deiner Schuhgröße, Kael.','He’s asking for your boot size, Kael.'],['K','Vielleicht will er mir welche schenken.','Perhaps he wants to give me a pair.']],
  o:[['K','Das Siegel hat bei ihm nichts gezeigt. Gar nichts. Da hätte ich es merken können.','The seal showed nothing when I looked at him. Nothing at all. That should have told me something.']]},
 lambert:{dm:1,w:()=>kgSt('kgghul')===3,von:['Lambert, Totengräber von Kessel','Lambert, Gravedigger of Kessel'],
  t:[['Heute ist die Nummer ‹dreiundfünfzig› fertig geworden. Es fehlen noch ‹hundertneunundfünfzig›. Ich bin langsam, aber ich habe Zeit, und sie haben auch welche.','Today I finished number ‹fifty-three›. There are ‹one› ‹hundred› ‹and› ‹fifty-nine› still to go. I am slow, but I have time, and so do they.'],
   ['Falls Ihr je selbst einen ‹Spaten› in die Hand nehmt: gerade Kanten. Das ist das Wenigste, was man ihnen schuldet.','If you ever pick up a ‹spade› yourself: straight edges. That’s the least you owe them.']],
  g:['Lambert','Lambert'],
  s:[['K','Da stehen Zahlen. Er führt Buch über seine Beute.','There are numbers here. He’s keeping a record of his loot.'],['brann','Dreiundfünfzig und hundertneunundfünfzig. Rechne mal zusammen, {Kleiner|Kleine}.','Fifty-three and a hundred and fifty-nine. Go on, add it up, {lad|lass}.']],
  o:[['K','Zusammen sind es zweihundertzwölf. Ich komme und helfe ihm. Gerade Kanten.','Two hundred and twelve in all. I’ll go and help him. Straight edges.']]},
 adele:{dm:1,art:'kind',w:()=>kgSt('kgwurm')===3,von:['Adele, Kloster Morgenstein','Adele, Morgenstein Monastery'],
  t:[['Wir sind oben angekommen. Im Kloster gibt es Suppe und ein Dach. Das ‹Seil› habe ich weggeworfen. Dann habe ich es wieder geholt. Man weiß ja nie.','We made it to the top. The monastery has soup and a roof. I threw away the ‹rope›. Then I went back for it. You never know.'],
   ['Die Kinder wollten auch unterschreiben. Schreiben können sie noch nicht. Jedes hat einen Punkt gemacht. Zählt bitte nach, das mache ich auch immer.','The children wanted to sign, too. They can’t write yet. Each of them made a dot. Please count them. I always do.'],
   ['● ● ● ● ● ● ● ● ●','● ● ● ● ● ● ● ● ●']],
  g:['Adele','Adele'],
  s:[['K','Nur Gekrabbel. Und unten ein paar Punkte. ...Sieben, acht, neun.','Nothing but squiggles. And a few dots at the bottom. ...Seven, eight, nine.'],['','Kael weiß nicht, warum {ihn|sie} das beruhigt.','Kael doesn’t know why that is a relief.']],
  o:[['K','Neun. Alle da.','Nine. All of them.']]},
 rosalie:{dm:1,art:'kind',w:()=>kgSt('kgsack')===3,von:['Rosalie. Wo wir sind, ist geheim','Rosalie. Where we are is a secret'],
  t:[['Papa macht wieder ‹Körbe›. Ich sitze im größten und schreibe dir.','Papa is making ‹baskets› again. I’m sitting in the biggest one, writing to you.'],
   ['Im Sack war es eigentlich gemütlich. Nur du warst laut. Nächstes Mal kannst du vorher ‹klopfen›.','It was actually cozy in the sack. But you were loud. Next time you could ‹knock› first.'],
   ['Im Schlafsaal sind noch mehr, die nach Hause wollen. Papa sagt, er hat nur einen Sack. Hast du auch einen?','There are more kids in the dormitory who want to go home. Papa says he only has one sack. Do you have one, too?']],
  g:['Rosalie','Rosalie'],
  s:[['K','„Klopfen“. Was für eine Drohung ist das denn?','“Knock.” What kind of threat is that?']],
  o:[['K','Einen Sack nicht. Aber ich weiß, wo der Schlafsaal ist.','Not a sack. But I know where the dormitory is.']]},
 hirsch:{w:()=>kgSt('kghirsch')===3,bild:'klee',von:['Kein Absender','No Sender'],gib:{aether:1},
  t:[['In dem Umschlag steckt kein Brief. Nur etwas Moos und ein Kleeblatt. Es hat vier Blätter und ist kein bisschen welk.','There is no letter in the envelope. Only some moss and a clover. It has four leaves and hasn’t wilted at all.'],
   ['Auf der Rückseite ist der Abdruck eines Hufs.','On the back is the print of a hoof.']],
  s:[['K','Wer schickt denn so etwas?','Who would send something like this?'],['brann','Jemand ohne Hände.','Somebody without hands.']],
  o:[['K','Gern geschehen, Alter.','You’re welcome, old friend.']]},
 swantje:{dm:1,w:()=>kgSt('kgjaegerin')===3,von:['Swantje','Swantje'],
  t:[['Das ‹Huhn› kannst du behalten. Es heißt Henriette und legt nur, wenn man höflich fragt.','You can keep the ‹chicken›. Her name is Henriette, and she only lays if you ask her politely.'],
   ['Den anderen ‹siebzehn› habe ich gesagt, dass ich dich nicht getroffen habe. Das stimmt sogar. Ich weiß bis heute nicht, wer da vor mir stand. Du anscheinend auch nicht.','I told the other ‹seventeen› that I never met you. It’s even true. To this day I don’t know who that was in front of me. Neither do you, it seems.']],
  g:['Swantje','Swantje'],
  s:[['K','Etwas über das Huhn. Mehr verstehe ich nicht.','Something about the chicken. That’s all I can understand.']],
  o:[['K','Ich weiß es jetzt, Swantje. Ich stand auf dem Zettel.','I know now, Swantje. I was the one on the poster.']]},

 /* Weidenau, Möwenbucht, Aurenhall nach den Aufträgen dort */
 rieke:{art:'kind',w:f=>owN('w1')>=OW_FERTIG&&owG('w1')===1,bild:'zwei',von:['Lotte, Weidenau','Lotte, Weidenau'],
  t:[['Hallo Kael! Ich habe ein Bild gemalt. Also, ich habe das linke Mädchen gemalt.','Hello Kael! I drew a picture. Well, I drew the girl on the left.'],
   ['Wer das rechte gemalt hat, darf ich nicht sagen. Es war niemand. Der Niemand hat jetzt Schuhe und isst sehr viel Brot.','I’m not allowed to say who drew the one on the right. It was nobody. Nobody has shoes now and eats a lot of bread.']],
  g:['Lotte und Niemand','Lotte and Nobody'],
  s:[['K','Niemand malt besser als Lotte.','Nobody draws better than Lotte.'],['lyra','Ja. Das glaube ich auch.','Yes. I think so, too.']],
  o:[['K','Sie heißt Rieke. Und sie malt wirklich besser.','Her name is Rieke. And she really does draw better.']]},
 ortwin:{siegel:1,art:'amt',w:f=>owN('w1')>=OW_FERTIG&&owG('w1')===2,von:['Amtmann Ortwin, Weidenau','Bailiff Ortwin, Weidenau'],
  t:[['Der Fund vom Dachboden ist in Aurenhall eingetroffen. Damit ist Euer Bericht wieder richtig. Meinen Glückwunsch.','The find from the attic has arrived in Aurenhall. Your report is accurate once more. My congratulations.'],
   ['Nur die kleine Lotte spricht seitdem nicht mehr. Ihre Mutter fragt, ob es dafür ein Formular gibt. Ich habe keins gefunden.','Only little Lotte has not spoken since. Her mother asks if there is a form for that. I have not found one.']],
  g:['Ortwin, Amtmann','Ortwin, Bailiff'],
  s:[['K','Sie wird schon wieder reden. Kinder vergessen schnell.','She’ll talk again. Children forget quickly.'],['','In Kaels Tasche ist noch Kreidestaub.','There is still chalk dust in Kael’s pocket.']],
  o:[['K','Rieke hat ihr die Kreide in die Hand gelegt. Und ich habe zugesehen.','Rieke put the chalk in her hand. And I stood there and watched.']]},
 fischer:{w:f=>owN('m1')>=OW_FERTIG&&owG('m1')===1,von:['Der alte Fischer, Möwenbucht','The Old Fisherman, Gull Bay'],
  t:[['Ich suche ein Blau. Nicht irgendeins. Es muss aussehen wie das Wasser an dem Tag, an dem man keine Angst davor hat.','I’m looking for a blue. Not just any blue. It has to look like the water on a day when you’re not afraid of it.'],
   ['Drei habe ich schon gemischt. Die Katze war jedes Mal dagegen.','I’ve mixed three so far. The cat was against all of them.'],
   ['Wenn Euch unterwegs eins begegnet, denkt an mich.','If you come across one on your travels, think of me.']],
  g:['Der Alte vom Strand','The old man from the beach'],
  s:[['K','Für den vierten Fisch.','For the fourth fish.'],['','Den Rest des Tages sieht Kael öfter in den Himmel als sonst.','For the rest of the day, Kael looks up at the sky more often than usual.']],
  o:[['K','Für Janniks vierten Fisch.','For Jannik’s fourth fish.']]},
 enno:{w:f=>owN('m2')>=OW_FERTIG&&owG('m2')===2,von:['Enno, Zelle neun','Enno, Cell Nine'],
  t:[['Ich habe die schönste Handschrift im ganzen Kerker. Darum schreibe ich jetzt die Briefe für alle.','I have the finest handwriting in the whole dungeon. So now I write everyone’s letters.'],
   ['Die meisten gehen an Häuser, in denen inzwischen andere wohnen. Sie kommen zurück, und ich lese sie noch einmal vor. Das hören die Leute gern.','Most of them go to houses where other people live now. They come back, and I read them out again. People like that.'],
   ['Eurer ist der erste, bei dem ich sicher bin, dass er ankommt.','Yours is the first one I can be sure will arrive.']],
  g:['Enno, früher Schreiber, kurz Fischer','Enno, formerly a clerk, briefly a fisherman'],
  s:[['K','Wenigstens hat er dort eine Aufgabe.','At least he has something to do there.'],['lyra','Kael. Bitte hör dir einmal selbst zu.','Kael. Please, just once, listen to yourself.']],
  o:[['K','Er wollte nur rudern.','All he wanted was to row.']]},
 ottilie:{w:f=>owN('a2')>=OW_FERTIG&&owG('a2')===1,von:['Ottilie, Aurenhall','Ottilie, Aurenhall'],gib:{trank:3},
  t:[['Ich wollte Euch ein Brot schicken. Der Bote hat es unterwegs gegessen. Er hat sich sehr höflich entschuldigt und gefragt, ob noch eins mitsoll.','I wanted to send you a loaf of bread. The messenger ate it on the way. He apologized very politely and asked if I was sending another.'],
   ['Darum bekommt Ihr diesmal Medizin. Die isst keiner freiwillig.','So this time you’re getting medicine. Nobody eats that by choice.']],
  g:['Ottilie','Ottilie'],
  s:[['brann','Wie viele Brote hat sie denn geschickt? Nur ungefähr?','How many loaves did she send? Just roughly?'],['K','Es ist schön, wenn man für etwas gemocht wird.','It’s nice to be liked for something.']],
  o:[['K','Ein offenes Tor. So einfach war es, einmal das Richtige zu tun.','One open gate. That’s how simple it was to do the right thing for once.']]},
 hartwig:{siegel:1,art:'amt',w:f=>owN('a2')>=OW_FERTIG&&owG('a2')===2,von:['Kornvogt Hartwig','Grain Reeve Hartwig'],
  t:[['Dank Eurer Hilfe fehlen uns nur noch siebentausendneunhundertsechsundneunzig Scheffel.','Thanks to your help, we are now only seven thousand nine hundred and ninety-six bushels short.'],
   ['Ihr habt einen guten Blick für Verstecke. Waschbütte, Kochtopf, Helm, das findet nicht jeder. Bei uns wäre eine Stelle frei. Man ist viel an der frischen Luft und wird nie eingeladen.','You have a good eye for hiding places. Washtub, cooking pot, helmet, not everyone would find those. We have a position open. Plenty of fresh air, and nobody ever invites you in.']],
  g:['Hartwig','Hartwig'],
  s:[['K','Ein Angebot! ...„Nie eingeladen“?','A job offer! ...“Nobody ever invites you in”?']],
  o:[['K','Vier Scheffel. Dafür habe ich ihnen das Essen vom Tisch genommen.','Four bushels. That’s what I took the food off their tables for.']]},
 jobst:{w:f=>owN('a3')>=OW_FERTIG&&owG('a3')===1,von:['Jobst, Bäckergeselle','Jobst, Journeyman Baker'],
  t:[['Ich habe nachgerechnet. In dem Speicher lag Brot für fünf Winter und eine ganze Stadt.','I did the sums. There was enough in that granary to feed a whole city for five winters.'],
   ['Wenn ich jeden Tag backe und nie krank werde, habe ich es in zweihundertsechzig Jahren wieder hereingeholt.','If I bake every day and never fall ill, I’ll have made up for it in two hundred and sixty years.'],
   ['Heute habe ich angefangen. Wenn Ihr Zeit habt: Zu zweit sind es nur hundertdreißig.','I started today. If you have some time: with two of us, it’s only a hundred and thirty.']],
  g:['Jobst','Jobst'],
  s:[['K','Er schreibt das ganz ohne Vorwurf. Das ist das Schlimme daran.','There’s no reproach in it at all. That’s the worst part.']],
  o:[['K','Hundertdreißig. Ich sollte bald anfangen.','A hundred and thirty. I should start soon.']]},
 dorte:{dm:1,nach:4,w:f=>f.ab_dorte===1,von:['Dorte','Dorte'],gib:{trank:1},
  t:[['Rechnung. Suppe für alle: sechs ‹Äpfel›. Eine Schüssel, von Euch fallen gelassen: ein ‹Apfel›. Rat, um den Ihr nicht gebeten habt: umsonst.','Bill. Soup for everyone: six ‹apples›. One bowl, dropped by you: one ‹apple›. Advice you did not ask for: free.'],
   ['Davon ab: einmal laufen gelassen. Das sind bei mir vier Äpfel.','Less: letting me go once. I count that as four apples.'],
   ['Bleiben ‹drei›. Rote, bitte. Es eilt nicht, aber ich vergesse es auch nicht.','That leaves ‹three›. Red ones, please. There’s no hurry, but I won’t forget.']],
  g:['Dorte','Dorte'],
  s:[['K','Drei Äpfel. Ist das eine Drohung?','Three apples. Is that a threat?'],['brann','Das ist eine Rechnung. Die sehen überall gleich aus.','That’s a bill. They look the same everywhere.']],
  o:[['K','Drei rote. Die bringe ich ihr selbst.','Three red ones. I’ll take them to her myself.']]},
 gundel1:{w:f=>f.tvJunge===1||f.tvJunge===3,von:['Wirtin Gundel, Zum müden Ritter','Gundel, The Weary Knight'],gib:{aether:1},
  t:[['Jemand, den es hier nicht gibt, lässt Euch grüßen. Er hat diese Woche nur zwei Krüge zerbrochen, und einen davon war ich.','Somebody who isn’t here sends his regards. He only broke two mugs this week, and one of those was me.'],
   ['Das kleine Fläschchen hat er unter Tisch vier gefunden. Er meint, Ihr könnt es brauchen.','He found the little bottle under table four. He thinks you could use it.']],
  g:['Gundel','Gundel'],
  s:[['K','Schlechtes Licht in dieser Taverne. Wirklich sehr schlecht.','Bad light in that tavern. Really very bad.'],['brann','Ganz furchtbar. Trinken wir da bald wieder was?','Just terrible. Shall we go back for a drink soon?']],
  o:[['K','Er heißt Jonte. Und ihn gibt es.','His name is Jonte. And he is there.']]},
 gundel2:{w:f=>f.tvJunge===2,von:['Wirtin Gundel, Zum müden Ritter','Gundel, The Weary Knight'],
  t:[['Ich suche einen neuen Krugspüler. Er sollte fleißig sein, viel essen und auf eine Kiste passen.','I’m looking for someone new to wash the mugs. Must be hard-working, eat a lot and fit on a crate.'],
   ['Ich frage alle meine Gäste, ob sie jemanden kennen. Ihr kanntet ja mal einen.','I’m asking all my guests if they know anybody. You used to know one.']],
  g:['Gundel','Gundel'],
  s:[['K','Ich kenne niemanden, der auf eine Kiste passt.','I don’t know anyone who’d fit on a crate.'],['','Niemand am Feuer sagt etwas dazu.','Nobody by the fire says a word.']],
  o:[['K','Jonte. Ich kannte einen. Er hieß Jonte.','Jonte. I did know one. His name was Jonte.']]},

 /* Aus den Kapiteln der Gefährten */
 oskar:{w:f=>f.gw_cassian===1&&f.gk_cassian>=9&&has('cassian'),von:['O. und L., Schafhirten','O. and L., shepherds'],
  t:[['Hauptmann, es ist kalt hier oben, aber die Luft ist gut. Lennart hat dem Wirt erzählt, wir wären Schafhirten, und wurde dabei rot bis an die Ohren.','Captain, it’s cold up here, but the air is good. Lennart told the innkeeper we were shepherds and went red to the tips of his ears.'],
   ['Der Wirt hat gefragt, wo denn die Schafe sind. Jetzt haben wir vier Schafe.','The innkeeper asked where the sheep were. So now we have four sheep.'],
   ['Der Kleine hustet nur noch, wenn es Brei gibt.','The little one only coughs now when there’s porridge.']],
  g:['Zwei Schafhirten','Two shepherds'],
  s:[['cassian','Diesen Brief habe ich nie gesehen.','I have never seen this letter.'],['K','Soll ich ihn verbrennen?','Shall I burn it?'],['cassian','...Nein. Gebt ihn mir bitte.','...No. Please give it to me.']],
  o:[['cassian','Vier Schafe. Oskar hat Angst vor Schafen.','Four sheep. Oskar is afraid of sheep.']]},
 pia1:{art:'kind',w:f=>f.gw_ivette===1&&f.gk_ivette>=9,von:['Pia, Kathedrale von Aurenhall','Pia, Aurenhall Cathedral'],
  t:[['Hallo {Ritter|Ritterin} Kael! Unsere Ziege hat geantwortet. Mama hat für sie geschrieben. Die Ziege vermisst mich auch.','Hello Kael! Our goat wrote back. Mama did the writing for her. The goat misses me, too.'],
   ['Ich habe den ganzen Tag geweint und dann Kuchen gegessen. Beides war gut.','I cried all day and then I had cake. Both were good.']],
  g:['Pia, und die Ziege','Pia, and the goat'],
  s:[['K','Sie weint den ganzen Tag und nennt es gut. Kinder.','She cries all day and calls it good. Children.'],['ivette','Ja, Kael. Genau so soll es sein.','Yes, Kael. That is exactly how it should be.']],
  o:[['K','Beides war gut. So weit bin ich noch nicht.','Both were good. I’m not quite there yet.']]},
 pia2:{art:'kind',w:f=>f.gw_ivette===2&&f.gk_ivette>=9,von:['Pia, Kathedrale von Aurenhall','Pia, Aurenhall Cathedral'],
  t:[['Mir geht es gut. Das Wetter ist gut. Das Essen ist gut.','I am fine. The weather is fine. The food is fine.'],
   ['Schwester Theda sagt, die Seite muss voll werden. Mir geht es gut.','Sister Theda says I have to fill the page. I am fine.'],
   ['Mir geht es gut. Mir geht es gut. Mir geht es gut.','I am fine. I am fine. I am fine.']],
  g:['Pia','Pia'],
  s:[['K','Wie schön. Es geht ihr gut.','How lovely. She’s fine.'],['ivette','Sie hat früher von ihrer Ziege geschrieben.','She used to write about her goat.']],
  o:[['K','Das ist der traurigste Brief von allen.','This is the saddest letter of them all.']]}
};

const BRT={
 erst:[['','Neben dem Weg steht ein Kasten auf einem Pfahl. Gestern war er noch nicht da. „KAEL. LAGER.“ steht darauf.','A box on a post stands beside the path. It wasn’t there yesterday. It says “KAEL. CAMP.”'],
  ['K','Niemand weiß, wo unser Lager ist.','Nobody knows where our camp is.'],['brann','Die Post schon. Die findet jeden. Frag mal meine Gläubiger.','The post does. The post finds everyone. Just ask the people I owe money.'],
  ['Nox','*hat ein Stück Hosenbein im Maul und wirkt sehr zufrieden*','*has a piece of trouser leg in his mouth and looks very pleased with himself*','wolf']],
 klar:[['','Ganz hinten im Kasten liegen die Briefe, die Kael nie lesen konnte. Die Buchstaben kriechen nicht mehr. Es ist eine ganz normale Schrift.','At the very back of the box lie the letters Kael could never read. The writing has stopped crawling. It is perfectly ordinary handwriting.'],
  ['K','Dämonenschrift. So habe ich das genannt.','Demon script. That’s what I called it.']]
};
for(const k in BRT)for(const l of BRT[k])I18N_D[l[1]]=l[2];
// Trines Sohn antwortet auf den Brief, den Kael für sie geschrieben hat (js/suppenabend.js). auG1w: wie der Brief endete
{const g=['Euer Mattis','Yours, Mattis'],von=['Mattis, Grenzwache','Mattis, Border Guard'],an=['An die Hand, die für meine Mutter geschrieben hat.','To the hand that wrote for my mother.'];
 // Trine entkommt auf dem Kreis-Weg mit Kael und auf dem Ordensweg durch Tareks Loch in der Mauer (auTarek: Kael war dort)
 const kreis=()=>S.flags.auW==='k',tarek=()=>S.flags.auW==='o'&&!!S.flags.auTarek,sonst=()=>!kreis()&&!tarek();
 const s=[['K','Sie ist bei Hedda im Wurzelgrund. Ich bringe ihn ihr.','She’s with Hedda in the Rootdeep. I’ll take it to her.','',kreis],['K','Ihre Stube ist leer. ...Ich hebe ihn für sie auf.','Her room is empty. ...I’ll keep it for her.','',()=>!kreis()]],
  o=[['K','Sie ist bei Hedda im Wurzelgrund, Mattis. Ich bringe ihn ihr. Heute noch.','She’s with Hedda in the Rootdeep, Mattis. I’ll take it to her. Today.','',kreis],
   ['K','Ich weiß, wer ihr Haus leer gemacht hat, Mattis. Ich. Aber Tarek hat sie durch die Mauer gebracht. Sie lebt.','I know who emptied her house, Mattis. I did. But Tarek got her out through the wall. She’s alive.','',tarek],
   ['K','Ich weiß, wer ihr Haus leer gemacht hat, Mattis. Ich. Ich weiß nicht, wo sie jetzt ist.','I know who emptied her house, Mattis. I did. I don’t know where she is now.','',sonst]];
 BRF.mattis1={nach:4,w:f=>f.auEnde&&f.auG1===9&&f.auG1w===1,von,g,s,o,t:[an,['Mutter schreibt nie „Komm heim“. Sie schreibt „Hier ist alles gut“, und dann weiß ich Bescheid. Darum weiß ich, dass Ihr sie gefragt habt. Danke.','Mother never writes “come home”. She writes “everything is fine here”, and then I know. So I know that you must have asked her. Thank you.'],
  ['Ich habe Urlaub eingereicht. Zum Frühjahr, drei Tage. Sagt ihr, sie soll die Hemden ruhig liegen lassen, ich bin nicht gewachsen. Und sagt ihr, ich nehme die kleinere Hälfte.','I’ve put in for leave. Three days, in the spring. Tell her not to bother with the shirts, I haven’t grown. And tell her I’ll take the smaller half.']]};
 BRF.mattis2={nach:4,w:f=>f.auEnde&&f.auG1===9&&f.auG1w===2,von,g,s,o,t:[an,['„Mach dir keine Sorgen um mich.“ Seit ich das gelesen habe, mache ich mir Sorgen. Mutter weiß das. Sie muss sehr müde gewesen sein, als sie es gesagt hat.','“Don’t worry about me.” Ever since I read that, I’ve been worrying. Mother knows it does that. She must have been very tired when she said it.'],
  ['Ich lege meinen Sold bei. Es ist nicht viel. Kauft ihr Brot davon und behauptet, es sei Eures. Von mir nimmt sie es nicht.','I’m enclosing my pay. It isn’t much. Buy her bread with it and say it’s yours. She won’t take it from me.']],gib:{gold:12}};}
for(const id in BRF){const b=BRF[id];for(const z of[b.von,b.g,...b.t])if(z)I18N_D[z[0]]=z[1];for(const z of[...(b.s||[]),...(b.o||[])])I18N_D[z[1]]=z[2]}
Object.assign(I18N_D,{'Briefkasten':'Mailbox','Briefe':'Letters','Der Briefkasten ist leer.':'The mailbox is empty.','Im Lager wartet Post auf dich.':'There’s mail for you at the camp.','Ins eigene Lager (Post!)':'Go to our camp (mail!)',
 'Alte Briefe lesen':'Read old letters','Keine neue Post.':'No new mail.','Zurück zum Lager':'Back to the camp','Unlesbarer Brief':'Unreadable letter','Unbekannter Absender':'Unknown sender','Im Umschlag':'In the envelope',
 'Post':'Mail',
 'Die Leute schreiben mir. Manche Briefe sind in Dämonenschrift. Ich bewahre sie auf, als Beweis.':'People write to me. Some of the letters are in demon script. I keep them as evidence.',
 'Ich bekomme Briefe, die ich nicht lesen kann. Ein paar Wörter bleiben stehen: Katze, Brot, Kissen. Seltsame Wörter für Dämonen.':'I get letters I cannot read. A few words hold still: cat, bread, pillow. Strange words for demons.',
 'Jeder Brief war an mich gerichtet. Ich habe sie alle bekommen. Ich habe nur nicht gelesen, was darin stand.':'Every letter was addressed to me. I received them all. I just never read what they said.'});

/* ---------- Zustellen ---------- */
const brS=()=>S.post=S.post||{t:{},da:[],g:{},z:-99};
const brDa=id=>!!(S.post&&S.post.da.includes(id));
const brGut=id=>{const b=BRF[id];return !(b.siegel&&(!S.seal||brSeite()))&&!!b.w(brF())};
// Ungelesen ist auch, was Kael bisher nur mit Siegel vor sich hatte und nicht lesen konnte
const brOffen=id=>{const g=S.post.g[id]||0;return!g||!!BRF[id].dm&&!S.seal&&!(g&2)};
const brNeu=()=>S&&S.post&&waNormal()?S.post.da.filter(id=>BRF[id]&&brOffen(id)):[];
const brFrei=()=>waNormal()&&mode==='walk'&&!auAktiv()&&!S.flags.endA&&!S.flags.lichtWeg&&(!S.flags.endB||!!S.flags.route);
// Merkt neue Taten und stellt höchstens einen Brief zu; beim allerersten Mal (alter Spielstand) bis zu drei
function brPost(){
  if(!brFrei())return 0;const erst=!S.post,p=brS(),bw=S.bw||0,vorher=brNeu().length;
  for(const id in BRF)if(p.t[id]==null&&brGut(id))p.t[id]=erst?-99:bw;
  const schnell=S.seal?0:2;// ohne Siegel ist der Weg bis zum Ende kurz
  if(bw-p.z<BR_PAUSE-schnell)return 0;
  const da=Object.keys(BRF).filter(id=>p.t[id]!=null&&!p.da.includes(id)&&brGut(id)&&bw-p.t[id]>=(BRF[id].nach??BR_NACH)-schnell).sort((a,b)=>p.t[a]-p.t[b]).slice(0,erst?3:1);
  if(!da.length)return 0;p.da.push(...da);p.z=bw;
  if(!vorher&&S.map!=='rastplatz')setTimeout(()=>{if(S&&S.post===p)toast('Im Lager wartet Post auf dich.')},1300);
  return da.length}
{const alt=onStep;onStep=async function(){const m=S.map,r=await alt();if(S&&!r&&S.map===m&&mode==='walk'&&!B)brPost();return r}}
{const alt=go;go=async function(map,x,y){if(S&&map==='rastplatz')brPost();return alt(map,x,y)}}

/* ---------- Zeichnungen, wie von Kinderhand ---------- */
const BR_BILD={
 familie(L,K){for(const[x,h,f]of[[34,34,'#7a4a2a'],[62,31,'#a83a4a'],[86,20,'#3a6a9a'],[104,16,'#4a8a4a']]){K(x,92-h,h*.22,f);L([[x,92-h*.78],[x,92-h*.3],[x-h*.2,92]],f);L([[x,92-h*.3],[x+h*.2,92]],f);L([[x-h*.3,92-h*.55],[x+h*.3,92-h*.6]],f)}
  K(180,42,20,'#e0a010',1);for(let i=0;i<11;i++){const w=i/11*6.28;L([[180+Math.cos(w)*25,42+Math.sin(w)*25],[180+Math.cos(w)*33,42+Math.sin(w)*33]],'#e0a010')}L([[180,63],[180,80],[172,93]],'#6a6a7a');L([[180,80],[189,93]],'#6a6a7a');L([[164,72],[197,70]],'#6a6a7a');L([[10,95],[80,93],[150,96],[228,94]],'#5a9a4a')},
 zwei(L,K){for(const[x,f,r,g]of[[92,'#c84a6a','#c89a3a',0],[146,'#3a6aba','#7a4a2a',1]]){K(x,28,10,'#6a4a3a');L([[x-10,24],[x-14,38]],r);L([[x+10,24],[x+14,38]],r);L([[x-6,18],[x,16],[x+7,19]],r);L([[x,38],[x-14,70],[x+14,70],[x,38]],f);L([[x-6,70],[x-6,86]],'#6a4a3a');L([[x+6,70],[x+6,86]],'#6a4a3a');L([[x-11,88],[x-4,87]],g?'#2a2a3a':'#c84a6a');L([[x+4,87],[x+11,88]],g?'#2a2a3a':'#c84a6a');K(x-3,27,1,'#2a2030',1);K(x+4,27,1,'#2a2030',1);L([[x-4,32],[x,34],[x+5,31]],'#a83a4a')}L([[98,46],[119,54],[140,46]],'#6a4a3a');L([[84,46],[70,40]],'#6a4a3a');L([[154,46],[168,38]],'#6a4a3a')},
 pappe(L,K){K(118,48,30,'#b8863a');K(118,48,27,'#d8a85a',1);for(let i=0;i<9;i++){const w=i/9*6.28+.2;L([[118+Math.cos(w)*33,48+Math.sin(w)*33],[118+Math.cos(w)*42,48+Math.sin(w)*42]],'#e0a010')}K(118,48,11,'#8a5a1a');K(118,48,3,'#8a5a1a',1);L([[91,20],[106,4],[130,4],[146,21]],'#a83a3a');L([[30,70],[60,74]],'#8a7a6a');L([[196,30],[200,36]],'#3a8aca');L([[206,44],[210,50]],'#3a8aca')},
 moewe(L,K){L([[84,52],[100,38],[126,40],[142,54],[122,64],[98,62],[84,52]],'#6a7080');K(80,44,9,'#6a7080');K(78,42,1.4,'#1a1a2a',1);L([[71,45],[58,48],[71,50]],'#e08a20');L([[104,44],[122,24],[134,44]],'#6a7080');L([[108,64],[106,78],[100,80]],'#e08a20');L([[118,64],[119,78],[126,80]],'#e08a20');K(50,54,6,'#c89a5a',1);L([[10,88],[30,84],[50,88],[70,84],[90,88],[110,84],[130,88],[150,84],[170,88],[190,84],[210,88],[230,84]],'#3a8aca');K(196,22,10,'#e0a010',1)},
 klee(L,K){for(const[x,y]of[[-1,-1],[1,-1],[-1,1],[1,1]]){K(118+x*11,40+y*11,11,'#3e8a3a',1);L([[118+x*3,40+y*3],[118+x*14,40+y*14]],'#a8d878')}L([[118,46],[122,70],[116,92]],'#3e7a34');for(let i=0;i<26;i++)K(40+lsRnd(i,1,907)*28,72+lsRnd(i,2,907)*18,3,['#5a7a3a','#7a9a4a','#44602e'][i%3],1);K(184,76,9,'#8a7a5a');L([[184,67],[184,84]],'#8a7a5a')}
};
function brMalen(c,name){
  const t=c.getContext('2d'),q=c.width/240;t.scale(q,q);t.lineCap=t.lineJoin='round';let n=0;const z=()=>(lsRnd(n++,3,911)-.5)*1.8;
  const L=(P,f)=>{for(const[b,a]of[[3.4,.55],[1.7,.9]]){t.globalAlpha=a;t.strokeStyle=f;t.lineWidth=b;t.beginPath();P.forEach(([x,y],i)=>t[i?'lineTo':'moveTo'](x+z(),y+z()));t.stroke()}t.globalAlpha=1};
  const K=(x,y,r,f,voll)=>{t.beginPath();for(let i=0;i<=16;i++){const w=i/16*6.4,d=r+(r>4?z()*.6:0);t[i?'lineTo':'moveTo'](x+Math.cos(w)*d,y+Math.sin(w)*d)}if(voll){t.fillStyle=f;t.globalAlpha=.88;t.fill();t.globalAlpha=1}else{t.strokeStyle=f;t.lineWidth=2.6;t.stroke()}};
  BR_BILD[name](L,K)}

/* ---------- Einen Brief zeigen ---------- */
// Mit Siegel: Buchstaben verrutschen, bei jedem Öffnen gleich. ‹Markierte› Wörter bleiben lesbar
function brKrabbel(s,n){
  const p=S.augen?.4:.72;let i=0;
  return s.split(' ').map(w=>{const m=/‹(.+?)›/.exec(w);if(m)return`<b>${esc(w.replace(/[‹›]/g,''))}</b>`;
    if(!/[a-zäöüß]/i.test(w))return esc(w);
    const t=w.replace(/[a-zäöüß]/gi,c=>lsRnd(++i,n,913)<p?'rhgkzx'[lsRnd(i,n,914)*6|0]:c);return`<i style="--w:${(lsRnd(i,n,915)*10-5).toFixed(1)}deg;--v:${(-lsRnd(i,n,916)*3).toFixed(2)}s">${esc(t)}</i>`}).join(' ')}
function brHTML(id){
  const b=BRF[id],zu=b.dm&&S.seal,n=Object.keys(BRF).indexOf(id)+1,z=l=>gT(l[0]);
  return`<div class="brb${b.art?' '+b.art:''}${zu?' krabbel':''}"><small>${esc(gT(zu?'Unbekannter Absender':b.von[0]))}</small>`+
    b.t.map((l,i)=>`<p>${zu?brKrabbel(z(l),n*20+i):esc(z(l).replace(/[‹›]/g,''))}</p>`).join('')+(b.bild?'<canvas width="480" height="200"></canvas>':'')+(b.g?`<em>${zu?brKrabbel(z(b.g),n*20+19):esc(z(b.g))}</em>`:'')+'<u></u></div>'}
async function brZeig(id){
  const d=el('panel brp',brHTML(id)+`<p class="hint">${gT(weiterText())}</p>`),c=d.querySelector('canvas');if(c)brMalen(c,BRF[id].bild);sfx('blip');
  await new Promise(res=>{const h={on(a){
    if(a==='down'||a==='up'){d.scrollTop+=(a==='down'?1:-1)*d.clientHeight*.4;return}
    if(a!=='ok'&&a!=='cancel')return;
    if(a==='ok'&&d.scrollTop+d.clientHeight<d.scrollHeight-6){d.scrollTop+=d.clientHeight*.7;return}// erst zu Ende lesen
    stack.splice(stack.indexOf(h),1);d.remove();sfx('back');res()}};
    d.addEventListener('click',()=>h.on('ok'));stack.push(h)});
}
async function brSag(L){for(const[w,t,,wer,wenn]of L||[]){if(wenn&&!wenn())continue;const id=wer||(BASE[w]?w:'');if(id&&!has(id))continue;await(w===''?Nar(t):w==='K'?K(t):say(BASE[w]?BASE[w].n:w,t))}}
async function brLies(id){
  const p=brS(),b=BRF[id],bit=S.seal?1:2,g=p.g[id]||0;await brZeig(id);
  if(!g&&b.gib){for(const k in b.gib)if(k==='gold')S.gold+=b.gib[k];else S.items[k]=(S.items[k]||0)+b.gib[k];sfx('ok');await Nar(gT('Im Umschlag')+': '+Object.entries(b.gib).map(([k,n])=>k==='gold'?`${n} Gold`:`${gT(IT[k].n)} ×${n}`).join(', '))}
  p.g[id]=g|bit;if(!(g&bit))await brSag(S.seal?b.s:b.o);save()}

/* ---------- Der Kasten ---------- */
async function brKasten(){
  brPost();const p=brS();
  if(!p.k){p.k=1;await brSag(BRT.erst)}
  if(!p.da.length)return Nar('Der Briefkasten ist leer.');
  if(!S.seal&&!p.klar&&p.da.some(id=>BRF[id]&&BRF[id].dm&&p.g[id]===1)){p.klar=1;await brSag(BRT.klar)}
  const neu=brNeu();for(const id of neu){await brLies(id);if(id!==neu.at(-1)&&await ask('Briefkasten',['Den nächsten Brief lesen','Zurück zum Lager'])!==0)return}
  if(neu.length)return;
  if(await ask('Keine neue Post.',['Alte Briefe lesen','Zurück zum Lager'])!==0)return;
  let i=0;while(true){const L=p.da.filter(id=>BRF[id]).reverse();
    i=await menu([...L.map(id=>({l:gT(BRF[id].dm&&S.seal?'Unlesbarer Brief':BRF[id].von[0])})),{l:gT('Zurück zum Lager')}],{title:gT('Briefe'),cls:'center brl',start:i});
    if(i<0||i>=L.length)return;await brLies(L[i])}
}
I18N_D['Den nächsten Brief lesen']='Read the next letter';
osDing('lgpost',[4,18,26,36],(R,v,Z)=>{
  R(6,2,4,13,OS_HOLZ[1]);R(6,2,1,13,OS_HOLZ[2]);R(4,13,8,2,'#5a7a3a');
  R(0,-9,16,11,'#8a3a34');R(0,-9,16,2,'#b85a4c');R(0,-9,3,11,'#a84a40');R(13,-9,3,11,'#6a2828');R(1,-12,14,3,'#6e4a2e');R(2,-13,12,1,'#a87c50');
  R(3,-6,10,1,'#2a1218');R(6,-3,4,3,'#e8bf5a');R(7,-2,2,1,'#fff0b0');
  if(v){R(16,-14,2,9,OS_HOLZ[2]);R(18,-14,5,4,'#e8bf5a');R(18,-14,5,1,'#fff0b0');R(4,-10,7,5,'#fffaf0');R(4,-10,7,1,'#d8ccb0');R(8,-12,5,5,'#f0e4c8');R(9,-10,2,2,'#c8343a')}
  else{R(16,-4,7,2,OS_HOLZ[2]);R(20,-5,3,4,'#b8923e')}
 },{fuss:[8,14,8],leben:(R,x,y,e)=>{if(!e.v)return;x-=17;const h=y-14+Math.round(Math.sin(now/300)*2);R(x+1,h,14,10,LG_K);R(x+2,h+1,12,8,'#fffaf0');for(let i=0;i<6;i++){R(x+2+i,h+1+(i*.8|0),1,1,'#a89878');R(x+13-i,h+1+(i*.8|0),1,1,'#a89878')}R(x+7,h+5,2,2,'#c8343a')}});
{const alt=lgEnts;lgEnts=function(){const a=alt();a.push({id:'lgpost',x:brOrt[0],y:brOrt[1],prop:'lgpost',v:brNeu().length?1:0,talk:brKasten});return a}}

TB.push({k:'briefe',w:()=>!!(S.post&&Object.keys(S.post.g).length>=3),n:'Post',t:[
  'Die Leute schreiben mir. Manche Briefe sind in Dämonenschrift. Ich bewahre sie auf, als Beweis.',
  'Ich bekomme Briefe, die ich nicht lesen kann. Ein paar Wörter bleiben stehen: Katze, Brot, Kissen. Seltsame Wörter für Dämonen.',
  'Jeder Brief war an mich gerichtet. Ich habe sie alle bekommen. Ich habe nur nicht gelesen, was darin stand.']});
