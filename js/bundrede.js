// Sunseal · Dialoge je nach Fraktion: Leute, Orden und Gefährten reagieren auf Kaels Seite, und Kael redet selbst anders
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach bund.js, vor start.js).
/* Seiten: k = Alter Kreis, d = Letzte Dämmerung, n = aus dem Orden ausgetreten (neutral).
   Wer im Sonnenorden dient, hört die normalen Texte; auf sie ist das Spiel geschrieben.
   Zeilen: [deutsch, englisch] sagt die Figur, [deutsch, englisch, 1] sagt Kael. */
const brSeite=()=>{if(!S||S.tt||S.rb)return'';const b=S.flags.bund;return b==='kreis'?'k':b==='daemmerung'?'d':b===''?'n':''};

/* ---------- Leute ----------
   vor:1  einmal vor dem normalen Gespräch (Händler und Figuren, die für die Geschichte wichtig sind)
   nur    erst, wenn das Kennenlernen (Flag) vorbei ist
   r:1    passt auch in Kapitel 4, wenn Kael das Siegel abgelegt hat */
const BR={
 burg:{
  aurel:{w:'Aurelian',vor:1,
   k:[['Wurzelgarn am Handgelenk, Kael. Unter meinem Dach. Dachtest du, ich sehe das nicht?','Root yarn on your wrist, Kael. Under my own roof. Did you think I wouldn’t notice?'],
      ['Ich diene dem Orden nicht mehr. Ich höre nur noch zu.','I don’t serve the Order anymore. I only listen.',1],
      ['Du trägst mein Siegel. Solange es leuchtet, dienst du. Ob du willst oder nicht.','You wear my seal. As long as it shines, you serve. Whether you want to or not.']],
   d:[['Ich rieche schwarzes Glas. {Mein eigener Schüler|Meine eigene Schülerin} bei den Mondanbetern.','I smell black glass. My own pupil, among the moon worshippers.'],
      ['Sie weinen dort um ihre Toten. Hier habe ich das nie gesehen.','They weep for their dead there. I never saw that here.',1],
      ['Weine, um wen du willst. Aber bring zu Ende, was du angefangen hast.','Weep for whomever you like. But finish what you started.']],
   n:[['Benedikt sagt, du hast den Eid abgelegt. Und doch stehst du hier.','Benedikt tells me you’ve renounced your oath. And yet here you stand.'],
      ['Ich will wissen, wie es ausgeht.','I want to see how it ends.',1],
      ['Das Siegel lässt dich nicht los, Kael. Mir ist gleich, wie du es nennst.','The seal won’t let you go, Kael. Call it whatever you like.']]},
  shop:{w:'Händlerin',vor:1,
   k:[['Psst, steckt das Wurzelgarn weg! ...Meine Oma hatte auch welches. Also, was darf es sein?','Psst, hide that root yarn! ...My gran had some too. So, what’ll it be?']],
   d:[['Ihr macht mir Angst, {Herr|Herrin}. Aber Euer Gold ist nicht schwarz. Was darf es sein?','You frighten me, {Sir|my lady}. But your gold isn’t black. What’ll it be?']],
   n:[['Ohne Orden gibt es keinen Ordensrabatt. Den gab es vorher aber auch nicht.','No Order, no Order discount. Mind you, there wasn’t one before either.']]},
  wirt:{w:'Wirt',vor:1,
   k:[['Am Tresen nennen sie Euch {Wurzelfreund|Wurzelfreundin}. Bei mir zählt nur, wer zahlt.','They call you a root lover at the bar. All I care about is who pays.']],
   d:[['Ihr bekommt das Zimmer ohne Fenster. Dachte, das mögt Ihr jetzt.','You get the room without a window. Thought you’d like that these days.']],
   n:[['Kein Orden mehr? Dann zahlt Ihr ab heute selbst. Moment, das habt Ihr immer.','No Order anymore? Then you’ll be paying for yourself from now on. Hang on, you always did.']]},
  mara:{w:'Mara',vor:1,
   k:[['Jorin hat auch so ein Band getragen. Aus Weidenau, von einem Mädchen dort. Wusstet Ihr das?','Jorin wore a band like that too. A girl in Weidenau gave it to him. Did you know?'],
      ['Nein. Das wusste ich nicht.','No. I didn’t know.',1]],
   d:[['So viel Schwarz, {Herr Ritter|Frau Ritterin}. Um wen trauert Ihr?','So much black, {Sir Knight|Lady Knight}. Who are you mourning?'],
      ['Um alle, um die sonst keiner trauert.','Everyone nobody else mourns.',1]],
   n:[['Ihr tragt die Sonne nicht mehr so stolz. Ist etwas geschehen?','You don’t wear the sun as proudly as you used to. Did something happen?'],
      ['Ich glaube, es ist schon lange geschehen.','I think it happened a long time ago.',1]]},
  kind:{w:'Junge',
   k:[['Stimmt es, dass du jetzt mit Bäumen redest? Antworten die?','Is it true you talk to trees now? Do they answer?'],
      ['Nur wenn man lange genug still ist.','Only if you’re quiet for long enough.',1]],
   d:[['Mama sagt, ich soll dich nicht ansehen. Hast du keine Angst im Dunkeln?','Mama says I’m not supposed to look at you. Aren’t you scared of the dark?'],
      ['Doch. Aber jetzt kenne ich ein paar Leute dort.','I am. But I know a few people there now.',1]],
   n:[['Bist du jetzt gar {kein Ritter|keine Ritterin} mehr? Darfst du {das Schwert|die Sense} behalten?','So you’re not a knight at all anymore? Do you get to keep the {sword|scythe}?'],
      ['{Das Schwert|Die Sense} schon.','The {sword|scythe}, yes.',1]]},
  buerger:{w:'Bürger',
   k:[['Ihr zieht mit diesen Wurzelleuten herum? Und wer passt auf unsere neuen Häuser auf?','You’re running around with those root people? Then who’s looking after our new houses?'],
      ['Vielleicht die, die sie gebaut haben.','Maybe the people who built them.',1]],
   d:[['Bleibt mir vom Leib! Ich habe nichts gegen den Mond. Ich habe auch nichts für ihn.','Stay away from me! I’ve nothing against the moon. I’ve nothing for it, either.']],
   n:[['Man verlässt den Orden nicht. Man tut es einfach nicht. Was sollen die Nachbarn denken?','One doesn’t leave the Order. One simply doesn’t. What will the neighbors think?']]},
  benedikt:{w:'Bruder Benedikt',nur:'benedikt',vor:1,
   k:[['Ich habe Euch vor dem Schattenglauben gewarnt. Jetzt tragt Ihr sein Garn.','I warned you about the shadow faith. Now you wear its yarn.'],
      ['Ihr habt mich vor alten Frauen und Kräutern gewarnt, Bruder.','You warned me about old women and herbs, Brother.',1]],
   d:[['Ihr. Mit ihrem Mond auf der Brust. Ich habe heute Nacht für Euch gebetet, Kael. Es hat gefroren.','You. With their moon on your chest. I prayed for you last night, Kael. There was frost.'],
      ['Dann betet am Tag. Nachts hört Euch jemand anderes zu.','Then pray by day. At night, somebody else is listening.',1]],
   n:[['Ohne Seite steht man im Zwielicht, Kael. Das ist kein Ort, an dem man lange stehen kann.','Take no side and you stand in the half-light, Kael. No one can stand there for long.'],
      ['Ich stehe hier ganz gut.','I’m standing here just fine.',1]]},
  tobi:{w:'Knappe Tobi',
   k:[['Die anderen Knappen sagen, Ihr seid {ein Verräter|eine Verräterin}. Ich habe gesagt, Ihr habt bestimmt einen Grund.','The other squires say you’re a traitor. I told them you must have a reason.'],
      ['Den habe ich. Heb dir die Frage auf, Tobi. Bis du dein Siegel bekommst.','I do. Save that question, Tobi. For the day they give you your seal.',1]],
   d:[['Ich soll Alarm schlagen, wenn einer von der Dämmerung kommt. Aber Ihr seid doch Kael.','I’m supposed to raise the alarm if anyone from the Dusk shows up. But you’re Kael.'],
      ['Dann schlag ihn morgen.','Then raise it tomorrow.',1]],
   n:[['Darf man das? Einfach aufhören? Das hat uns keiner gesagt.','Is that allowed? Just stopping? Nobody ever told us that.'],
      ['Mir auch nicht.','Nobody told me either.',1]]},
  ausrufer:{w:'Ausrufer',vor:1,
   k:[['Hört, hört! Wer Wurzelgarn trägt, melde sich beim... Oh. Ihr. Äh. Weitergehen, bitte!','Hear ye, hear ye! Whoever wears root yarn shall report to... Oh. You. Er. Move along, please!']],
   d:[['Hört, hört! Hütet euch vor der Letzten Däm... Guten Abend, {Herr|Herrin} Kael. Schönes Wetter.','Hear ye, hear ye! Beware the Last Du... Good evening, {Sir|Lady} Kael. Lovely weather.']],
   n:[['Hört, hört! Kein Ritter hat je freiwillig den Orden verlassen! So steht es hier. Tut mir leid.','Hear ye, hear ye! No knight has ever left the Order willingly! That’s what it says here. Sorry.']]},
  wache:{w:'Wache',
   k:[['Ich soll Euch durchsuchen, wegen Kräutern. ...Ach, geht schon. Mein Rücken ist seit Heddas Salbe besser.','I’m supposed to search you for herbs. ...Oh, go on. My back’s been better since Hedda’s salve.']],
   d:[['Die Hunde ziehen den Schwanz ein, wenn Ihr kommt. Früher haben sie Euch die Hand geleckt.','The dogs tuck in their tails when you come by. They used to lick your hand.']],
   n:[['Muss ich noch salutieren? Ich weiß es ehrlich nicht.','Do I still have to salute? I honestly don’t know.'],
      ['Lass den Arm unten.','Keep your arm down.',1]]}},
 stadt:{
  bischof:{w:'Erzbischof',nur:'bischof',vor:1,
   k:[['Erde an den Stiefeln, in meiner Kathedrale. Man erzählt sich, Ihr kniet jetzt vor Bäumen.','Soil on your boots, in my cathedral. They say you kneel before trees now.'],
      ['Beim Kreis kniet man nicht, Eminenz. Man gräbt.','The Circle doesn’t kneel, Your Eminence. It digs.',1]],
   d:[['Die Kerzen flackern, wenn Ihr eintretet. {Ein Mondritter|Eine Mondritterin} im Haus der Sonne. Aurelian muss Euch sehr brauchen.','The candles flicker when you come in. A Moon Knight in the house of the sun. Aurelian must need you badly.'],
      ['Das tut er. Deshalb lasst Ihr mich auch vorbei.','He does. Which is why you’ll let me pass.',1]],
   n:[['Ihr habt dem Orden den Rücken gekehrt. Das Licht vergisst so etwas nicht, {mein Sohn|meine Tochter}.','You turned your back on the Order. The Light does not forget such things, {my son|my daughter}.'],
      ['Ich auch nicht, Eminenz.','Neither do I, Your Eminence.',1]]},
  schmiedin:{w:'Schmiedin',vor:1,
   k:[['Dornen und Rinde? Damit will der Kreis Stahl aufhalten? ...Zeigt mal her. Hm. Nicht schlecht.','Thorns and bark? The Circle wants to stop steel with that? ...Let me see. Hm. Not bad.']],
   d:[['Mondsilber, so dünn geschlagen. Wer bei Euch schmiedet, der kann was. Verratet mir nicht, wer.','Moonsilver, beaten that thin. Whoever does your smithing knows their craft. Don’t tell me who.']],
   n:[['Kein Zeichen auf der Brust? Gut. Zeichen brechen immer zuerst.','No emblem on your chest? Good. Emblems are always the first thing to break.']]},
  apo:{w:'Apothekerin',vor:1,
   k:[['Ihr kennt den Kräutergarten? Fragt Hedda, wie sie das Mondkraut trocknet. Meins schimmelt immer.','You know the herb garden? Ask Hedda how she dries her moonwort. Mine always goes moldy.']],
   d:[['Eure Leute kaufen bei mir Lampenöl. Fässerweise. Ich frage lieber nicht.','Your people buy lamp oil from me. By the barrel. I’d rather not ask.']],
   n:[['Etwas gegen Zweifel? Habe ich nicht. Etwas gegen Kopfweh schon.','Something for doubt? I don’t stock it. Something for headaches, yes.']]},
  clara:{w:'Novizin Clara',
   k:[['Ihr wart im Garten, oder? Ist es wahr, dass sie dort für die Nacht genauso beten wie für den Tag?','You’ve been to the garden, haven’t you? Is it true they pray for the night just like they pray for the day?'],
      ['Ja. Und niemand hat Angst dabei.','Yes. And nobody is afraid of it.',1],
      ['...Sagt das bitte nicht so laut. Sonst denke ich darüber nach.','...Please don’t say that so loudly. Or I’ll start thinking about it.']],
   d:[['Ich darf nicht mit Euch reden. Ich darf nur fragen, ob Ihr gerettet werden wollt.','I’m not allowed to talk to you. I’m only allowed to ask whether you want to be saved.'],
      ['Frag die Toten in Kessel, Clara. Die hat auch keiner gefragt.','Ask the dead in Kessel, Clara. Nobody asked them either.',1]],
   n:[['Ihr habt aufgehört? Und das Licht hat Euch nicht verbrannt?','You stopped? And the Light didn’t burn you?'],
      ['Es hat nicht einmal hingesehen.','It didn’t even look.',1]]},
  ute:{w:'Wäscherin Ute',nur:'ute',vor:1,r:1,
   k:[['{Hainwächter|Hainwächterin}. Kommt näher. Euer Garn ist falsch geknotet. So hält es einen Winter, so hält es ein Leben.','Grove Warden. Come closer. Your yarn is knotted wrong. This way it lasts a winter, this way it lasts a lifetime.'],
      ['Danke, Ute.','Thank you, Ute.',1]],
   d:[['Schwarz lässt sich schwer waschen. Blut sieht man darauf nicht. Ich nehme an, deshalb.','Black is hard to wash. It doesn’t show the blood. I suppose that’s why.']],
   n:[['Kein Abzeichen, kein Garn. Dann seid Ihr wohl einfach ein Mensch mit dreckigem Umhang. Gebt her.','No badge, no yarn. Then I suppose you’re just a person with a dirty cloak. Hand it over.']]},
  markt:{w:'Marktfrau',
   k:[['Hier, zwei Äpfel. Vom Baum meiner Großmutter. Sie hat unter ihm gesungen. Ihr wisst schon, bei wem.','Here, two apples. From my grandmother’s tree. She used to sing under it. You know who with.'],
      ['Ich weiß es. Und ich sage es keinem.','I know. And I won’t tell a soul.',1]],
   d:[['Nehmt, was Ihr wollt! Nehmt alles! Nur ruft bitte nichts herbei!','Take whatever you want! Take it all! Just please don’t summon anything!'],
      ['Ich will nur einen Apfel. Und ich zahle.','I only want an apple. And I’ll pay for it.',1]],
   n:[['{Ein Ritter|Eine Ritterin} ohne Orden? Dann kostet der Apfel wieder etwas. Aber ich lächle dazu.','A knight without an Order? Then the apple costs money again. But I’ll throw in a smile.']]},
  s1:{w:'Siedler',
   k:[['Ihr gehört zu den Wurzelleuten? Sagt ihnen, wir haben für die Häuser bezahlt! Dem König! In Gold!','You’re one of the root people? Tell them we paid for those houses! We paid the King! In gold!'],
      ['Und wen hat der König bezahlt?','And who did the King pay?',1]],
   d:[['Man sagt, Ihr holt nachts die Siedler. Ich schlafe seit einer Woche mit Licht.','They say you come for the settlers at night. I’ve slept with the lamp on for a week.']],
   n:[['Ohne den Orden, wer schützt uns dann in Weidenau? Ihr etwa? Allein?','Without the Order, who’ll protect us in Weidenau? You? On your own?']]},
  s2:{w:'Siedlerin',
   k:[['Meine Mutter hat mir verboten, Efeu ins Haus zu holen. Wegen Leuten wie Euch. Ihr seht gar nicht böse aus.','My mother forbade me to bring ivy into the house. Because of people like you. You don’t look wicked at all.']],
   d:[['Bitte. Wir haben Kinder. Was immer Ihr ruft, ruft es woanders.','Please. We have children. Whatever it is you summon, summon it somewhere else.'],
      ['Ich rufe niemanden. Sie sind schon da.','I’m not summoning anyone. They’re already here.',1]],
   n:[['Ihr seid ausgetreten? Weiß Euer Orden etwas, das wir nicht wissen?','You left? Is there something about your Order we should know?'],
      ['Packt noch nicht.','Don’t pack just yet.',1]]},
  sw:{w:'Wache',
   k:[['Wurzelgarn ist in der Stadt verboten. Steckt es unter den Ärmel, dann habe ich nichts gesehen.','Root yarn is banned in the city. Tuck it up your sleeve and I haven’t seen a thing.']],
   d:[['Halt! Im Namen des... ach, Ihr seid es. Aurelian hat befohlen, Euch durchzulassen. Fragt mich nicht, warum.','Halt! In the name of the... oh, it’s you. Aurelian ordered us to let you through. Don’t ask me why.']],
   n:[['Name? Stand? Bei Euch weiß ich nicht mehr, was ich eintragen soll.','Name? Rank? I no longer know what to write down for you.'],
      ['Schreib: auf der Durchreise.','Write: passing through.',1]]},
  hehler:{w:'Hehler',vor:1,
   k:[['Ah, {ein Wurzelfreund|eine Wurzelfreundin}. Geweihe, Garn, alte Lieder: kaufe ich alles. Lieder allerdings schlecht bezahlt.','Ah, a root lover. Antlers, yarn, old songs: I buy it all. Songs don’t pay well, though.']],
   d:[['Eure Predigerin schuldet mir noch zwölf Flaschen schwarzes Glas. Richtet ihr das aus. Freundlich.','Your preacher still owes me for twelve bottles of black glass. Tell her that. Nicely.']],
   n:[['Raus aus dem Orden? Willkommen im freien Gewerbe.','Out of the Order? Welcome to the free trade.']]}},
 feld:{
  bauerS:{w:'Bauer',r:1,
   k:[['{Hainwächter|Hainwächterin}! Wir haben wieder Wurzeln über der Stalltür. Innen, damit es keiner sieht.','Grove Warden! We’ve hung roots over the barn door again. On the inside, where nobody can see.'],
      ['Lasst sie dort. Eines Tages hängen sie wieder außen.','Leave them there. One day they’ll hang on the outside again.',1]],
   d:[['Ihr seid vom Mond? Dann sagt ihm, er soll meine Kühe in Ruhe lassen. Die geben nachts keine Milch mehr.','You’re with the moon? Then tell it to leave my cows alone. They’ve stopped giving milk at night.']],
   n:[['Ihr zieht keinen Zehnten mehr ein? Für niemanden? Dann setzt Euch. Es gibt Suppe.','You’re not collecting tithes anymore? For anyone? Then sit down. There’s soup.'],
      ['Danke. Suppe ist gut.','Thank you. Soup sounds good.',1]]},
  haendler:{w:'Wanderhändler',vor:1,
   k:[['Für den Kreis habe ich nichts im Wagen. Offiziell. Inoffiziell auch nicht, aber ich sage es leiser.','I’ve nothing for the Circle on this cart. Officially. Unofficially neither, but I say it more quietly.']],
   d:[['Ich verkaufe auch Kerzen! Obwohl. Bei Euch wohl eher nicht.','I sell candles, too! Although. Probably not to you.']],
   n:[['{Ein Ritter|Eine Ritterin} ohne Herrn kauft wie alle anderen. Zum vollen Preis.','A knight without a master shops like anybody else. At full price.']]},
  fuhrmann:{w:'Fuhrmann Korbin',
   k:[['Neulich lag ein Baum auf der Straße. Ganz frisch umgefallen. Ihr vom Kreis wisst da sicher nichts von.','There was a tree across the road the other day. Freshly fallen. I’m sure you Circle folk know nothing about it.'],
      ['Bäume fallen eben.','Trees fall. It happens.',1]],
   d:[['Seit Ihr den Mond tragt, laufen meine Pferde schneller. Sie laufen vor Euch weg.','My horses run faster since you started wearing the moon. They’re running away from you.']],
   n:[['Ich fahre für den, der zahlt. Ihr jetzt auch, höre ich. Ist doch kein schlechtes Leben.','I drive for whoever pays. So do you now, I hear. Not a bad life, is it?']]},
  gerda:{w:'Siedlerin Gerda',
   k:[['Ihr hütet den Wald? Dann sagt mir ehrlich: Hat hier vorher jemand gewohnt?','You guard the forest? Then tell me honestly: did somebody live here before us?'],
      ['Ja.','Yes.',1],['...Danke. Mein Mann will es nicht hören.','...Thank you. My husband doesn’t want to hear it.']],
   d:[['Der Kleine hat keine Angst vor Euch. Er sagt, Ihr riecht wie sein Großvater. Der ist seit zwei Jahren tot.','The little one isn’t afraid of you. He says you smell like his grandfather. Who’s been dead two years.']],
   n:[['Wenn Ihr nicht mehr dazugehört, könnt Ihr es ja sagen. Ist Weidenau sicher?','If you’re not one of them anymore, you can tell us. Is Weidenau safe?'],
      ['Sicherer als damals, als ich dort war.','Safer than it was when I was there.',1]]},
  feldbauer:{w:'Feldknecht Ulf',
   k:[['Hedda hat mir gezeigt, wie man den Boden ruhen lässt. Der Priester nennt das Faulheit. Der Boden nicht.','Hedda showed me how to let the soil rest. The priest calls it laziness. The soil doesn’t.']],
   d:[['Bei Vollmond gesät wächst doppelt, sagt man. Fragt mal nach, Ihr kennt jetzt Leute.','Sown at full moon, it grows twice as well, they say. Ask around. You know people now.']],
   n:[['Raus aus dem Orden? Könnt Ihr eine Sense halten? Ich hätte da was.','Left the Order? Can you hold a scythe? I might have something for you.']]}},
 dorf:{
  gesa:{w:'Witwe Gesa',nur:'gesa',vor:1,r:1,
   k:[['Ihr tragt unser Zeichen. Ihr. Ich weiß nicht, ob ich lachen oder weinen soll.','You wear our sign. You, of all people. I don’t know whether to laugh or cry.'],
      ['Ich auch nicht. Ich versuche, es zu verdienen.','Neither do I. I’m trying to earn it.',1]],
   d:[['Die Dämmerung sagt, sie weint um unsere Toten. Aber sie weiß ihre Namen nicht. Ich weiß sie.','The Dusk says it weeps for our dead. But it doesn’t know their names. I do.'],
      ['Dann sagt sie mir. Alle.','Then tell them to me. All of them.',1]],
   n:[['Ihr habt die Sonne abgelegt? Das bringt keinen zurück. Aber es ist ein Anfang.','You’ve put the sun aside? It won’t bring anyone back. But it’s a start.']]},
  bertram:{w:'Siedler Bertram',
   k:[['Neben dem Brunnen wächst jetzt eine Wurzel in Form eines Kreises. Soll ich sie ausreißen?','There’s a root growing by the well now, in the shape of a circle. Should I tear it out?'],
      ['Gieß sie lieber.','You’d better water it.',1]],
   d:[['Nachts steht jemand auf dem Feld. Gehört der zu Euch?','There’s someone standing in the field at night. One of yours?'],
      ['Nein. Der gehört hierher.','No. He belongs here.',1]],
   n:[['Der Orden sagt, wir sollen nicht mit Euch reden. Aber Ihr seid {der Einzige, der|die Einzige, die} fragt, wie es uns geht.','The Order says we shouldn’t talk to you. But you’re the only one who asks how we are.']]},
  hilde:{w:'Siedlerin Hilde',
   k:[['Gesa hat mir gezeigt, wie man das Garn knotet. Nur so, für den Winter. Verratet Ihr mich?','Gesa showed me how to knot the yarn. Just for winter, you know. Will you report me?'],
      ['Ich trage selbst welches.','I wear some myself.',1]],
   d:[['Ich stelle abends eine Schale Milch vor die Tür. Für die Katze. Oder wen auch immer Ihr mitbringt.','I put a bowl of milk outside in the evening. For the cat. Or for whoever it is you bring along.']],
   n:[['Mein Mann würde den Orden auch gern verlassen. Aber dann ist das Haus weg.','My husband would like to leave the Order, too. But then we’d lose the house.']]},
  wenzel:{w:'Der alte Wenzel',
   k:[['Wurzelgarn. Das habe ich seit sechzig Jahren nicht gesehen. Meine Schwester trug welches. Setzt Euch.','Root yarn. I haven’t seen that in sixty years. My sister used to wear it. Sit down.']],
   d:[['Mit der Nacht habe ich keinen Streit. In meinem Alter freundet man sich besser an.','I’ve no quarrel with the night. At my age, you’re better off making friends with it.']],
   n:[['Drei Könige, zwei Hohepriester. Ich habe immer genickt. Ihr habt den Kopf geschüttelt. Respekt.','Three kings, two high priests. I always nodded. You shook your head. My respects.']]},
  lotte:{w:'Lotte',
   k:[['Du hast Blätter am Umhang! Darf ich eins haben? Für Rieke?','You’ve got leaves on your cloak! Can I have one? For Rieke?'],
      ['Nimm zwei. Eins für dich.','Take two. One is for you.',1]],
   d:[['Bist du der Mond? Du siehst aus wie der Mond in Böse.','Are you the moon? You look like the moon, but grumpy.'],
      ['Nur an schlechten Tagen.','Only on bad days.',1]],
   n:[['Pit sagt, du bist rausgeflogen. Bist du rausgeflogen?','Pit says you got kicked out. Did you get kicked out?'],
      ['Ich bin gegangen. Das ist etwas anderes.','I walked out. That’s different.',1]]},
  pit:{w:'Pit',
   k:[['Ich spiele jetzt Hainwächter! Lotte ist der Baum. Sie bewegt sich nur dauernd.','I’m playing Grove Warden now! Lotte is the tree. She just won’t stop moving.']],
   d:[['Ich bin Mondritter! Ich darf bis nach dem Dunkelwerden draußen bleiben! Sagt Mama aber nein.','I’m a Moon Knight! I get to stay out after dark! But Mama says no.']],
   n:[['Wen soll ich denn jetzt spielen, wenn du nirgends mehr dazugehörst?','So who am I supposed to play now, if you’re not part of anything?'],
      ['Spiel Pit. Das ist schwer genug.','Play Pit. That’s hard enough.',1]]},
  harm:{w:'Zimmermann Harm',
   k:[['Der Balken mit dem Wurzelkreis war zu schade zum Verheizen. Ich habe ihn wieder eingebaut. Innen.','That beam with the root circle was too good for firewood. I put it back in. On the inside.']],
   d:[['Schwarze Farbe? Habe ich. Für Fensterläden. Nicht für Augen an der Wand, damit das klar ist.','Black paint? Got some. For shutters. Not for eyes on walls, just so we’re clear.']],
   n:[['Der Orden hat mir Eure Tür in der Kaserne abbestellt. Ich habe sie noch. Falls Ihr mal ein Haus baut.','The Order canceled your barracks door. I still have it. In case you ever build a house.']]},
  ordenswa:{w:'Dorfwache',
   k:[['{Ein Hainwächter|Eine Hainwächterin} in Weidenau. Ausgerechnet Ihr. Ich melde das. Morgen. Vielleicht.','A Grove Warden in Weidenau. You, of all people. I’ll report it. Tomorrow. Maybe.']],
   d:[['Steckt den Mond ein, die Leute haben ohnehin genug Angst!','Put that moon away. People are scared enough as it is!'],
      ['Wovor? Ich dachte, hier ist alles rein.','Of what? I thought everything here was cleansed.',1]],
   n:[['Ihr habt keinen Befehl mehr hier. Aber wenn nachts etwas ist: Ich wäre froh, wenn Ihr kommt.','You’ve no authority here anymore. But if something happens at night, I’d be glad if you came.']]},
  marthe:{w:'Magd Marthe',
   k:[['Die Kühe laufen Euch nach. Das machen sie sonst nur bei Gesa.','The cows are following you. They only ever do that with Gesa.']],
   d:[['Könnt Ihr nachts etwas leiser sein? Ihr und... die anderen?','Could you keep it down at night? You and... the others?']],
   n:[['Kein Orden, kein Kreis? Dann könnt Ihr ja die Kühe nehmen. Die haben auch keine Meinung.','No Order, no Circle? You could take the cows, then. They don’t hold opinions either.']]}},
 garten:{
  wurzelh:{w:'Wurzelhändler',vor:1,r:1,
   k:[['Für die Hainwacht lege ich immer das Beste zurück. Zahlen müsst Ihr trotzdem.','I always put the best aside for the Grove Warden. You still have to pay, though.']],
   d:[['Hedda sagt, die Nacht ist unsere Schwester. Eure Leute wollen sie als Königin. Das ist nicht dasselbe.','Hedda says the night is our sister. Your people want her for a queen. That’s not the same thing.']],
   n:[['Ohne Sonne und ohne Wurzel. Ihr müsst müde sein. Hier, riecht mal an der Minze.','No sun and no root. You must be tired. Here, smell this mint.']]},
  ogaertner:{w:'Ordensgärtnerin',
   k:[['Ihr wart das! Ich reiße tagsüber die Wurzeln aus, und nachts pflanzt jemand neue!','It was you! I pull up the roots by day, and somebody plants new ones at night!'],
      ['Niemand pflanzt sie. Das ist es ja.','Nobody plants them. That’s the point.',1]],
   d:[['Nachts blüht hier etwas Weißes. Am Morgen ist es weg. Sind das Eure Blumen?','Something white blooms here at night. By morning it’s gone. Are those your flowers?'],
      ['Mondblumen. Lasst sie stehen.','Moonflowers. Leave them be.',1]],
   n:[['Ihr habt den Orden verlassen? Und Eure Rosen hier? Wer gießt die jetzt?','You left the Order? What about your roses here? Who’s going to water them now?']]}},
 bucht:{
  altf:{w:'Alter Fischer',vor:1,r:1,
   k:[['Kreisgarn. Es riecht nach Salz und nach Erde. Dann betet wieder jemand für die Ebbe. Gut.','Circle yarn. It smells of salt and earth. So somebody is praying for the ebb again. Good.']],
   d:[['Das Meer nimmt auch, wen es will. Aber es prahlt nicht damit. Sagt das Eurer Predigerin.','The sea takes whomever it wants, too. But it doesn’t brag about it. Tell your preacher that.']],
   n:[['Ein Boot ohne Hafen treibt. Das ist nicht schlimm, solange einer rudert.','A boat without a harbor drifts. There’s no harm in that as long as somebody’s rowing.']]},
  enno:{w:'Siedler Enno',
   k:[['In Aurenhall habe ich Listen über Euren Kreis geschrieben. Lange Listen. Ich schäme mich ein bisschen.','Back in Aurenhall I used to write lists about your Circle. Long lists. I’m a little ashamed.']],
   d:[['Nachts leuchtet das Wasser. Ist das von Euch, oder ist das der Fisch?','The water glows at night. Is that you, or is it the fish?']],
   n:[['Wie verlässt man so etwas? Gibt es da ein Formular? Ich frage als Schreiber.','How does one leave something like that? Is there a form? I’m asking as a clerk.'],
      ['Man dreht sich um und geht.','You turn around and go.',1]]},
  wiebke:{w:'Siedlerin Wiebke',
   k:[['Der alte Fischer hat Euch zugenickt. Mir hat er noch nie zugenickt.','The old fisherman nodded to you. He’s never once nodded to me.']],
   d:[['Ich habe die Läden zugemacht, als ich Euch kommen sah. Dann habe ich mich geschämt und sie wieder aufgemacht.','I closed the shutters when I saw you coming. Then I felt ashamed and opened them again.']],
   n:[['Setzt Euch auf die Stufe. Hier fragt keiner nach Eurem Abzeichen.','Have a seat on the step. Nobody here asks about your badge.']]}},
 pass:{
  zoll:{w:'Zöllner Rasmus',
   k:[['Wurzeln, Rinde, Geweih... Muss ich darauf Zoll nehmen? Das steht nirgends.','Roots, bark, antlers... Do I charge a toll on those? It doesn’t say anywhere.']],
   d:[['Nachtzoll gibt es nicht. Und wenn es ihn gäbe, würde ich ihn bei Euch nicht eintreiben.','There’s no night toll. And if there were, I wouldn’t try collecting it from you.']],
   n:[['Der Orden reist frei. Ihr seid nicht mehr beim Orden. Ihr habt da eine Lücke in meinem Buch aufgemacht.','The Order travels free. You’re not with the Order anymore. You’ve opened up a hole in my ledger.']]},
  bergf:{w:'Siedlerin Wiltrud',
   k:[['Im Schnee liegt manchmal ein Kreis aus Kieseln vor meiner Tür. Ist das eine Drohung?','Sometimes there’s a circle of pebbles in the snow outside my door. Is that a threat?'],
      ['Nein. Es heißt, dass jemand auf Euch aufpasst.','No. It means somebody is watching over you.',1]],
   d:[['Hier oben ist die Nacht so klar. Ich verstehe schon, dass man sie lieben kann.','The night is so clear up here. I can see how a person might love it.']],
   n:[['Mein Bruder ist auch gegangen, von der Wacht. Er sagt, er schläft jetzt wieder.','My brother left, too. The Watch, that is. He says he can sleep again.']]}},
 moor:{
  torf1:{w:'Torfstecher Kunz',
   k:[['Der Kreis sagt, das Moor erinnert sich. Mir wäre lieber, es würde vergessen.','The Circle says the bog remembers. I’d rather it forgot.']],
   d:[['Klopft da drinnen einer von Euren Leuten? Dann sagt ihm, ich habe es gehört.','Is that one of yours, knocking in there? Then tell him I heard.'],
      ['Ich sage es ihm.','I’ll tell him.',1]],
   n:[['Torf stechen ist ehrlich. Keiner segnet einen, keiner verflucht einen. Nur die Knie.','Cutting peat is honest work. Nobody blesses you, nobody curses you. Except your knees.']]},
  torf2:{w:'Siedlerin Ebba',
   k:[['Bertolds Laternen, oder? Der Mann, der hier wohnte. Hedda hat mir von ihm erzählt.','They’re Bertold’s lanterns, aren’t they? The man who lived here. Hedda told me about him.']],
   d:[['Mögt Ihr es lieber, wenn wir die Laternen löschen?','Would you rather we put out the lanterns?'],
      ['Nein. Die da draußen brauchen sie.','No. The ones out there need them.',1]],
   n:[['Verlaufen? Das passiert hier vielen. Geht den Laternen nach.','Lost your way? It happens to a lot of people here. Follow the lanterns.']]}},
 wald:{
  holz1:{w:'Holzfäller Reinold',
   k:[['Ich weiß, ich weiß. Der Kreis mag keine Äxte. Welchen Baum darf ich denn?','I know, I know. The Circle doesn’t care for axes. So which tree am I allowed?'],
      ['Den da. Er ist schon tot. Frag vorher trotzdem.','That one. It’s already dead. Ask it first anyway.',1]],
   d:[['Seit Ihr hier nachts herumlauft, singt es im Wald lauter.','Since you started walking around here at night, the forest sings louder.']],
   n:[['Für den Orden schlage ich Balken. Für wen Ihr kämpft, weiß ich nicht. Wisst Ihr es?','I cut beams for the Order. I don’t know who you fight for. Do you?'],
      ['Noch nicht.','Not yet.',1]]},
  holz3:{w:'Köchin Linde',
   k:[['Hainwacht, ja? Dann wisst Ihr sicher, wer nachts meinen Topf leert. Schmeckt es ihnen wenigstens?','Grove Warden, eh? Then you’ll know who empties my pot at night. Do they like it, at least?'],
      ['Mehr Salz, sagen sie.','They say more salt.',1]],
   d:[['Esst Ihr überhaupt noch? Ihr Mondleute seht alle so dünn aus. Setzt Euch hin.','Do you even eat anymore? You moon people all look so thin. Sit down.']],
   n:[['Ohne Orden kein Sold, ohne Sold kein Essen. Hier. Kein Wort.','No Order, no pay. No pay, no food. Here. Not a word.']]}},
 kloster:{
  oda:{w:'Mutter Oda',nur:'oda',vor:1,r:1,
   k:[['Ihr tragt Heddas Garn. Sie und ich haben uns dreißig Jahre lang gestritten. Grüßt sie von mir.','You wear Hedda’s yarn. She and I have been arguing for thirty years. Give her my regards.']],
   d:[['Die Dämmerung hat recht, dass die Toten beweint werden müssen. Sie irrt sich nur darin, wer dafür zahlen soll.','The Dusk is right that the dead must be mourned. It’s only wrong about who should pay for it.'],
      ['Wer sollte es denn, Mutter Oda?','Who should, then, Mother Oda?',1],['Keiner mehr, Kind. Das ist ja der Punkt.','No one else, child. That is the whole point.']],
   n:[['Ohne Seite kommen die meisten hierher. Es gibt ein Bett, und es gibt Stille.','Most who come here have no side left. There’s a bed, and there’s silence.']]},
  agnes:{w:'Schwester Agnes',vor:1,r:1,
   k:[['Vom Kreis? Hedda schickt uns jeden Herbst Tee. Der Orden darf das nicht wissen. Oh.','From the Circle? Hedda sends us tea every autumn. The Order mustn’t know. Oh.']],
   d:[['Bei uns ist auch die Nacht willkommen. Nur bitte mit sauberen Schuhen.','The night is welcome here, too. Just wipe your shoes, please.']],
   n:[['Kein Zeichen? Ich habe auch mal eine Woche lang keins getragen. Die beste Woche des Jahres.','No emblem? I once went a week without mine. Best week of the year.']]}},
 wacht:{
  rudger:{w:'Rudger',vor:1,
   k:[['Der Alte Kreis also. Ich habe den Befehl, Kreisleute festzuhalten. Mein Schlüssel klemmt seit Wochen.','The Old Circle, then. I have orders to detain Circle folk. My key’s been stuck for weeks.'],
      ['Lasst ihn klemmen, Hauptmann.','Let it stay stuck, Captain.',1]],
   d:[['Ihr tragt den Mond. Meine Männer schlafen heute mit Stiefeln. Kommt rein, bevor sie Dummheiten machen.','You wear the moon. My men will sleep in their boots tonight. Come in before they do something stupid.']],
   n:[['Ihr seid gegangen. Einfach so. Ich denke jede Nacht daran. Jede.','You left. Just like that. I think about it every night. Every single one.'],
      ['Die Tür ist nicht abgeschlossen, Rudger.','The door isn’t locked, Rudger.',1]]},
  wsold:{w:'Wachsoldat',nur:'wsold',
   k:[['Die mit den Karren und den Hühnern. Das waren Eure Leute, oder?','The ones with the carts and the chickens. Those were your people, weren’t they?'],
      ['Ja. Jetzt sind sie es.','Yes. They are now.',1]],
   d:[['Hauptsache, Ihr steht auf unserer Seite der Mauer. Ihr steht doch auf unserer Seite?','As long as you’re on our side of the wall. You are on our side, aren’t you?']],
   n:[['Wenn Ihr gehen konntet, warum stehe ich dann noch hier?','If you could leave, why am I still standing here?']]}},
 archiv:{
  apriester:{w:'Schreiberin',
   k:[['Über den Alten Kreis gibt es hier ein ganzes Regal. Neun Bücher davon loben ihn. Die stehen hinten.','There’s a whole shelf on the Old Circle here. Nine of the books praise it. Those are at the back.']],
   d:[['Bitte kein Feuer, keine Schatten und kein schwarzes Glas in der Nähe der Bücher.','No fire, no shadows and no black glass near the books, please.']],
   n:[['Eure Akte liegt seit gestern auf einem anderen Stapel. Er ist kleiner. Fast leer.','Your file was moved to a different pile yesterday. It’s a smaller one. Nearly empty.']]}},
 thron:{
  severus:{w:'König Severus',vor:1,
   k:[['Ihr bringt Laub in meinen Thronsaal. Ich habe diese Leute verboten, und Ihr werdet {ihr Wächter|ihre Wächterin}?','You track leaves into my throne room. I outlawed these people, and you become their warden?'],
      ['Jemand muss auf sie aufpassen, Majestät.','Someone has to watch over them, Your Majesty.',1]],
   d:[['{Ein Mondritter|Eine Mondritterin} vor dem Sonnenkönig. Die Hofdichter werden sich überschlagen. Oder hängen.','A Moon Knight before the Sun King. The court poets will trip over themselves. Or hang.'],
      ['Auch Euer Tag endet einmal, Majestät.','Your day will end too, Majesty.',1]],
   n:[['Ein Siegel ohne Orden. {Ein Schwert|Eine Sense} ohne Hand. Wisst Ihr, was ich mit solchen Dingen mache?','A seal without an Order. A {sword|scythe} without a hand. Do you know what I do with such things?'],
      ['Ihr hängt sie Euch an die Wand.','You hang them on your wall.',1]]},
  hof1:{w:'Graf Leopold',
   k:[['Der Alte Kreis! Köstlich. Meine Frau hat heimlich Efeu im Schlafzimmer. Ihr habt also nichts gehört.','The Old Circle! Delicious. My wife secretly keeps ivy in the bedroom. So you didn’t hear a thing.']],
   d:[['Steht nicht so nah am Fenster, man sieht Euch von der Straße. Mit mir, meine ich.','Don’t stand so near the window, people can see you from the street. With me, I mean.']],
   n:[['Neutral? Bei Hofe nennt man das: noch nicht gekauft.','Neutral? At court we call that: not yet bought.']]},
  hof2:{w:'Lady Adelheid',
   k:[['Trägt man das jetzt so, mit Moos? Ich finde es mutig. Bei Euch.','Is moss in fashion now? I find it daring. On you.']],
   d:[['Schwarz und Silber! Endlich jemand mit Geschmack. Ist es schlimm, wenn ich das sage?','Black and silver! Finally, somebody with taste. Is it awful of me to say so?']],
   n:[['Das leere Fenster ist nun doch nicht mehr für Euch reserviert. Wie schade um das Glas.','That empty pane isn’t reserved for you after all. Such a waste of glass.']]},
  hof3:{w:'Hofnarr Pip',
   k:[['Warum traut der König den Bäumen nicht? Weil sie sich nicht verbeugen!','Why doesn’t the King trust trees? Because they won’t bow!']],
   d:[['Was sagt der Mond zur Sonne? Geh schon mal vor, ich mache hier noch das Licht aus!','What does the moon say to the sun? You go ahead, I’ll get the lights!']],
   n:[['Ihr dient niemandem? Dann sind wir schon zwei. Aber mich bezahlen sie dafür!','You serve no one? That makes two of us. But I get paid for it!']]}}
};
// Die Kapuzengestalt nachts am Grenzweg gehört selbst zur Dämmerung
BR.feld.kapuze={w:'Kapuzengestalt',
 k:[['Der Kreis pflanzt Blumen auf Gräber und nennt das Frieden. Ihr hättet zu uns kommen sollen.','The Circle plants flowers on graves and calls it peace. You should have come to us.'],
    ['Blumen brauchen beides. Tag und Nacht.','Flowers need both. Day and night.',1]],
 d:[['{Mondritter|Mondritterin}. Die Wege sind heute Nacht frei. Unsere Leute lassen Euch durch.','Moon Knight. The roads are open tonight. Our people will let you pass.'],
    ['Und die Schatten?','And the shadows?',1],['Die fragen niemanden. Auch uns nicht.','They ask no one’s leave. Not even ours.']],
 n:[['Ihr habt die Sonne verlassen. Der halbe Weg ist also geschafft.','You’ve left the sun behind. Then you’re halfway there.'],
    ['Oder ich bleibe hier stehen.','Or I’ll stay right where I am.',1]]};
const BR_ZAHL={};// wie oft wurde die Figur seit dem Laden angesprochen
async function brZeilen(e,L){for(const[de,,k]of L)await(k?K(de):say(e.w,de))}
function brTalk(id,alt){
  const m=BR[S.map],e=m&&m[id],b=brSeite();
  if(!e||!b||!e[b]||e.nur&&!S.flags[e.nur]||!e.r&&(S.flags.route||S.flags.endB||!S.seal))return alt;
  return async()=>{
    const key=id+'_'+b;S.br=S.br||{};
    if(!S.br[key]){S.br[key]=1;await brZeilen(e,e[b]);save();if(e.vor)return alt();return}
    if(e.vor)return alt();
    // danach wechseln sich das normale Gespräch und der Satz zur Fraktion ab
    const n=BR_ZAHL[key]=(BR_ZAHL[key]||0)+1;
    return n%2?alt():say(e.w,e[b][0][0]);
  };
}
{const alt=ents;ents=function(){const a=alt();if(S&&BR[S.map]&&brSeite())for(const e of a)if(e.talk&&BR[S.map][e.id])e.talk=brTalk(e.id,e.talk);return a}}

/* ---------- Kael selbst: Sätze der Hauptgeschichte je nach Seite ----------
   Schlüssel ist der normale deutsche Text. Ein paar Antworten anderer Figuren ändern sich mit. */
const BR_SATZ={
 'Die Grenzlande werden gereinigt. Wie es sein soll.':{
  k:['Gereinigt. Hedda hat ein anderes Wort dafür.','Cleansed. Hedda has another word for it.'],
  d:['Gereinigt. Und wer hat um sie geweint?','Cleansed. And who wept for them?'],
  n:['Gereinigt. Früher klang das Wort besser.','Cleansed. That word used to sound better.']},
 'Ein Schatten, der mit meinem Namen lockt. Widerlich.':{
  k:['Ein Schatten, der meinen Namen kennt. Hedda sagt, dann soll ich zuhören.','A shadow that knows my name. Hedda says that means I should listen.'],
  d:['Ein Schatten hinter Gittern. Am helllichten Tag. Unsere Schatten lassen sich nicht einsperren.','A shadow behind bars. In broad daylight. Our shadows can’t be locked up.'],
  n:['Ein Schatten, der meinen Namen kennt. Ich weiß nicht mehr, was ich davon halten soll.','A shadow that knows my name. I don’t know what to make of that anymore.']},
 'Nur Zischen. Weiter.':{
  k:['Zischen. Aber es klang besorgt.','Hissing. But it sounded worried.'],
  d:['Zischen. Die Nacht klingt anders.','Hissing. The night sounds different.'],
  n:['Zischen. Glaube ich.','Hissing. I think.']},
 'Ein Koloss aus Ketten. Er kennt meinen Namen. Schattenzauber.':{
  k:['Ein Koloss aus Ketten. Er kennt meinen Namen. Und ich glaube, ich kenne seine Stimme.','A colossus of chains. It knows my name. And I think I know its voice.'],
  d:['Ein Koloss aus Ketten. Wenn er fällt, soll wenigstens einer um ihn trauern.','A colossus of chains. If it falls, at least one person should mourn it.'],
  n:['Ein Koloss aus Ketten. Er kennt meinen Namen. Warum kennen sie alle meinen Namen?','A colossus of chains. It knows my name. Why do they all know my name?']},
 'Schattenzauber. Er will, dass ich zweifle.':{
  k:['Ich habe geschworen, zu hüten, was sich versteckt. Und dann tue ich das.','I swore to guard those who hide. And then I do this.'],
  d:['Sag mir deinen Namen. Dann vergisst dich wenigstens einer nicht.','Tell me your name. Then at least one person won’t forget you.'],
  n:['Das war kein Befehl mehr. Das war ich.','That wasn’t an order anymore. That was me.']},
 'Ein Untoter im Haus des Lichts. Das Siegel zeigt ihn, wie er ist.':{
  k:['Ein Toter, der nicht ruhen darf. Wer hat vergessen, ihn zu begraben?','A dead man who isn’t allowed to rest. Who forgot to bury him?'],
  d:['Einer, um den keiner geweint hat. Mitten im Haus des Lichts.','One nobody wept for. Right in the house of the Light.'],
  n:['Der Orden hat also auch seine Schatten im Keller.','So the Order keeps shadows in its own cellar.']},
 'Weidenau. Gereinigtes Land. Wie es sein soll.':{
  k:['Weidenau. Ich blättere weiter, weil ich feige bin.','Weidenau. I’m turning the page because I’m a coward.'],
  d:['Weidenau. Nicht jetzt. Die Toten laufen mir nicht weg.','Weidenau. Not now. The dead won’t run away from me.'],
  n:['Weidenau. Ich will es gar nicht wissen. Noch nicht.','Weidenau. I don’t want to know. Not yet.']},
 'Das ist Ketzerei.':{
  k:['So reden sie im Garten auch. Ist es denn wahr?','That’s how they talk in the garden, too. But is it true?'],
  d:['Die Dämmerung sagt etwas Ähnliches. Nur lauter.','The Dusk says something similar. Only louder.'],
  n:['Vor ein paar Wochen hätte ich Euch dafür gemeldet.','A few weeks ago, I would have reported you for that.']},
 '...Schatten. Ihr beherbergt Schatten.':{
  k:['Schatten. Ich sehe immer noch nur Schatten.','Shadows. I still see nothing but shadows.'],
  d:['Schatten. Aber es ist Tag. Echte Schatten kommen nicht am Tag.','Shadows. But it’s daytime. Real shadows don’t come by day.'],
  n:['Schatten. Sagt das Siegel.','Shadows. So says the seal.']},
 'Das Siegel ist ein Geschenk des Lichts. Wer daran zweifelt, zweifelt am Licht.':{
  k:['Hedda hat dasselbe gesagt. Aber wenn ihr recht habt, kann ich nie wieder zurück.','Hedda said the same thing. But if you’re both right, I can never go back.'],
  d:['Nein. Solange ich es trage, sehe ich wenigstens irgendetwas.','No. As long as I wear it, at least I see something.'],
  n:['Ich habe den Orden verlassen. Das Siegel ist alles, was mir noch bleibt.','I left the Order. The seal is all I have left.']},
 'Wer vor dem Licht davonläuft, ist ein Schatten. Das weiß jedes Kind.':{
  k:['Im Nebelwald verstecken sich Leute. Vor den Schatten, dachte ich.','People are hiding in the Mistwood. From the shadows, I thought.'],
  d:['Wer im Wald stirbt, um den weint keiner. Daraus wird ein echter Schatten.','No one weeps for those who die in the forest. That’s how a real shadow is made.'],
  n:['Uns hat man gesagt, nur Schatten laufen davon.','They told us only shadows run away.']},
 'Hm. Das sagen sie alle. Bis sie mal einen Wolf zurückkommen sehen.':{
  k:['Dachtest du. Dann sieh dir mal einen Wolf an, wenn er zurückkommt.','So you thought. Then take a good look at a wolf when it comes back.'],
  d:['Davon verstehe ich nichts. Aber die Wölfe heulen nach solchen Nächten anders.','I know nothing about that. But the wolves howl differently after nights like those.']},
 'Ein Ungeheuer, das spricht. Das Licht hat mich vor euresgleichen gewarnt.':{
  k:['Ein Ungeheuer, das spricht. Vor euch warnt der Orden, und der Kreis auch.','A monster that talks. The Order warns against your kind, and so does the Circle.'],
  d:['Ein Kind der Nacht. Früher hätte ich sofort zugeschlagen.','A child of the night. There was a time I’d have struck first.'],
  n:['Ein Ungeheuer, das spricht. Stell dich hinten an, alle wollen etwas von mir.','A monster that talks. Get in line. Everybody wants something from me.']},
 'Dein Licht warnt dich vor vielem. Ich rieche Angst an dir. Und Wut. Das gefällt mir.':{
  k:['Sie warnen dich vor vielem. Ich rieche Angst an dir. Und Wut. Das gefällt mir.','They warn you about a lot of things. I smell fear on you. And anger. I like that.'],
  d:['Und jetzt redest du mit mir. Ich rieche Angst an dir. Und Wut. Das gefällt mir.','And now you’re talking to me. I smell fear on you. And anger. I like that.'],
  n:['Ich will nichts. Ich biete an. Ich rieche Angst an dir. Und Wut. Das gefällt mir.','I want nothing. I’m offering. I smell fear on you. And anger. I like that.']},
 'Ich höre... alles. Jedes Herz im Wald. Das Licht hat mir eine neue Waffe geschenkt.':{
  k:['Ich höre... alles. Jedes Herz im Wald. Sogar die Wurzeln.','I can hear... everything. Every heart in the forest. Even the roots.'],
  d:['Ich höre... alles. Jedes Herz im Wald. Die Nacht war nie still.','I can hear... everything. Every heart in the forest. The night was never silent.'],
  n:['Ich höre... alles. Jedes Herz im Wald. Endlich etwas, das nur mir gehört.','I can hear... everything. Every heart in the forest. At last, something that is only mine.']},
 'Das Licht? Glaub, was du willst, {Kleiner|Kleine}. Wir sehen uns bei Vollmond.':{
  k:['Die Wurzeln sind älter als wir beide, {Kleiner|Kleine}. Wir sehen uns bei Vollmond.','The roots are older than both of us, little one. See you at the full moon.'],
  d:['Jetzt hörst du es auch, {Kleiner|Kleine}. Wir sehen uns bei Vollmond.','Now you hear it too, little one. See you at the full moon.'],
  n:['Nur dir? Glaub, was du willst, {Kleiner|Kleine}. Wir sehen uns bei Vollmond.','Only yours? Believe what you like, little one. See you at the full moon.']},
 'Ich brauche dein Blut nicht. Das Licht genügt mir.':{
  k:['Ich brauche dein Blut nicht. Ich habe schon Wurzeln geschlagen.','I don’t need your blood. I’ve already put down roots.'],
  d:['Ich brauche dein Blut nicht. Die Nacht kennt mich auch so.','I don’t need your blood. The night knows me as I am.'],
  n:['Ich brauche dein Blut nicht. Ich gehöre niemandem mehr. Auch keinem Wolf.','I don’t need your blood. I belong to no one now. Not even a wolf.']},
 'Ich glaube an das Licht.':{
  k:['Ich glaube an das, was wächst.','I believe in what grows.'],
  d:['Ich glaube an die Nacht.','I believe in the night.'],
  n:['Ich glaube, damit habe ich aufgehört.','I believe I’ve stopped doing that.']},
 'Am Anfang. Einmal. Dann hat das Siegel geleuchtet, und ich wusste es wieder.':{
  k:['Oft. Deshalb trage ich jetzt auch Wurzelgarn.','Often. That’s why I wear root yarn now, too.'],
  n:['In letzter Zeit jeden Tag. Dann warte ich, dass das Siegel leuchtet.','Every day, lately. Then I wait for the seal to shine.']},
 'Darum braucht man das Siegel. Ohne es sieht man nur die Maske.':{
  k:['Der Ausrufer hat bestimmt noch keine Nacht draußen geschlafen.','I bet that crier has never spent a night outdoors.'],
  d:['Die Nacht lügt nicht. Das tun nur die Leute am Tag.','The night doesn’t lie. Only daylight people do that.'],
  n:['Früher hätte ich dazu genickt.','There was a time I would have nodded along.']},
 'Tritt beiseite, Lyra. Hinter dir lauert die Brut.':{
  k:['Der Kreis sagt, hier sind Kinder. Das Siegel sagt, hier ist Brut. Geh zur Seite, Lyra. Ich muss es selbst wissen.','The Circle says there are children here. The seal says it’s the Spawn. Step aside, Lyra. I have to know for myself.'],
  d:['Geh zur Seite, Lyra. Wenn das hier Schatten sind, gehören sie der Nacht. Und nicht dir.','Step aside, Lyra. If these are shadows, they belong to the night. Not to you.'],
  n:['Geh zur Seite, Lyra. Keiner hat mich geschickt. Ich will es zu Ende bringen. Für mich.','Step aside, Lyra. Nobody sent me. I want to finish this. For myself.']},
 'Sie sprechen mit Kinderstimmen. Das ist ihre grausamste List.':{
  k:['Ich höre Kinder. Ich sehe Schatten. Eins von beiden ist gelogen.','I hear children. I see shadows. One of the two is a lie.'],
  d:['Echte Schatten bitten nicht. Warum bitten die hier?','Real shadows don’t beg. Why are these begging?'],
  n:['Kinderstimmen. Schon wieder. Ich kann sie nicht mehr hören.','Children’s voices. Again. I can’t bear to hear them anymore.']},
 'Das Licht irrt nicht.':{
  k:['Verzeih mir, Hedda. Wenn ich jetzt hinsehe, war alles davor Mord.','Forgive me, Hedda. If I look now, then everything before was murder.'],
  d:['Dann nimmt sie eben die Nacht. Ich sehe nicht hin.','Then let the night take them. I won’t look.'],
  n:['Ich kann nicht. Wenn ich hinsehe, bleibt nichts von mir übrig.','I can’t. If I look, there’ll be nothing left of me.']},
 'Aurelian wartet auf mich. Ich sollte stolz sein.':{
  k:['Aurelian wartet auf mich. Im Garten wartet jetzt keiner mehr.','Aurelian is waiting for me. No one is waiting in the garden now.'],
  d:['Aurelian wartet auf mich. Die Nacht hat keinen Laut mehr von sich gegeben.','Aurelian is waiting for me. The night hasn’t made a sound since.'],
  n:['Aurelian wartet auf mich. Ich bin weggelaufen, und doch stehe ich wieder hier.','Aurelian is waiting for me. I ran away, and here I am again.']},
 'Wer sich dem Licht in den Weg stellt, ist ein Schatten. Auch du.':{
  k:['Deine Wölfe haben im Nebelwald Kinder gejagt. Kinder, die ich hüten soll.','Your wolves hunted children in the Mistwood. Children I am sworn to guard.'],
  d:['Um die, die deine Wölfe gefunden haben, hat keiner geweint. Um dich wird es auch keiner.','No one wept for the people your wolves found. No one will weep for you either.'],
  n:['Du hast dein Leben lang gehorcht. Ich habe damit aufgehört.','You’ve obeyed all your life. I’m done with that.']},
 'Man sagt, der Alte Kreis versteckt Kinder im Nebel. Wie Ratten.':{
  k:['Man sagt, der Alte Kreis versteckt Kinder im Nebel. Ihr wisst nicht zufällig, wo?','They say the Old Circle hides children in the fog. You wouldn’t happen to know where?'],
  d:['Die Dämmerung und der Kreis. Zwei Namen für dieselbe Krankheit.','The Dusk and the Circle. Two names for the same disease.'],
  n:['Das Licht wartet nicht ewig auf Euch, Kael.','The Light won’t wait for you forever, Kael.']},
 'Das Licht ist mit Euch, {Ritter|Ritterin}. Kehrt zurück, wenn das Land rein ist.':{
  k:['Kehrt zurück, wenn das Land rein ist. Und lasst die Kräuter draußen.','Return when the land is clean. And leave the herbs outside.'],
  d:['Tut, was Aurelian verlangt. Und dann betretet dieses Haus nie wieder.','Do as Aurelian demands. And then never set foot in this house again.'],
  n:['Das Licht ist mit denen, die ihm dienen. Bei Euch bin ich mir nicht mehr sicher.','The Light is with those who serve it. In your case, I’m no longer sure.']},
 'Vollende dein Werk in der alten Höhle, Kael.':{
  k:['Geh in die alte Höhle, Kael. Danach reden wir über deine Freunde im Garten.','Go to the old cave, Kael. Afterwards, we will talk about your friends in the garden.'],
  d:['Geh in die alte Höhle, Kael. Dort unten ist es dunkel. Das sollte dir ja gefallen.','Go to the old cave, Kael. It’s dark down there. That ought to suit you.'],
  n:['Geh in die alte Höhle, Kael. Danach kannst du dich nennen, wie du willst.','Go to the old cave, Kael. Afterwards, you may call yourself whatever you like.']},
 'Ihr habt dem Schattenglauben geholfen, Kael. Man hat es gesehen.':{
  k:['{Hainwächter|Hainwächterin}. So nennen Euch doch Eure Wurzelfreunde?','Grove Warden. That’s what your root-loving friends call you, isn’t it?'],
  d:['Erst der Schattenglaube, jetzt die Dämmerung. Ihr sammelt Ketzereien, Kael.','First the shadow faith, now the Dusk. You collect heresies, Kael.'],
  n:['Wer den Orden verlässt, den schützt er auch nicht mehr.','Those who leave the Order lose its protection.']},
 'Euer Ruf eilt Euch voraus, Kael. Kein guter.':{
  k:['Wurzelgarn. Auf Ordensland. Ihr macht es uns leicht.','Root yarn. On Order land. You’re making this easy for us.'],
  d:['Der Mond auf Eurer Brust ist weithin zu sehen, Kael.','You can see that moon on your chest from miles away, Kael.'],
  n:['{Ein Ritter ohne Eid ist nur ein Räuber|Eine Ritterin ohne Eid ist nur eine Räuberin} mit gutem Schwert.','A knight without an oath is just a bandit with a good sword.']}
};
{const alt=say;say=function(name,text,o){const e=typeof text==='string'&&Object.prototype.hasOwnProperty.call(BR_SATZ,text)&&BR_SATZ[text],b=e&&brSeite();return alt(name,b&&e[b]?e[b][0]:text,o)}}

/* ---------- Gefährten am Feuer: beim ersten Rasten nach einem Wechsel spricht einer nach dem anderen es an ---------- */
const BR_FEUER={
 lyra:{w:'Lyra',
  k:[['Du riechst nach Kräutern. Das steht dir besser als Weihrauch.','You smell of herbs. It suits you better than incense.'],['Bist du mir böse, dass ich es keinem gesagt habe?','Are you angry that I didn’t tell anyone?',1],['Böse? Kael, ich bin seit Wochen nicht mehr so ruhig eingeschlafen.','Angry? Kael, I haven’t slept this well in weeks.']],
  d:[['Die Dämmerung, Kael. Sie weint um die Toten, ja. Aber sie macht auch neue.','The Dusk, Kael. They weep for the dead, yes. But they make new ones, too.'],['Ich weiß. Ich passe auf.','I know. I’m being careful.',1],['Dann passe ich auf dich auf.','Then I’ll be careful with you.']],
  n:[['Du hast es wirklich getan. Du bist gegangen.','You really did it. You left.'],['Und jetzt weiß ich nicht, wohin.','And now I don’t know where to go.',1],['Das weiß keiner, der gerade losgelaufen ist.','No one does when they’ve only just set out.']]},
 brann:{w:'Brann',
  k:[['Wurzelgarn. Mira hat mir auch immer welches umgebunden. Hab es jedes Mal verloren.','Root yarn. Mira used to tie some on me, too. I lost it every time.'],['Willst du ein Stück von meinem?','Do you want a piece of mine?',1],['...Ja. Verdammt. Ja.','...Yeah. Damn it. Yeah.']],
  d:[['Mondritter. Klingt hübsch. Aber wer die Sonne ausmachen will, macht sie für alle aus.','Moon Knight. Sounds pretty. But if you put out the sun, you put it out for everybody.'],['Sie erinnern sich an Kessel, Brann. Der Orden nicht.','They remember Kessel, Brann. The Order doesn’t.',1],['Erinnern kann ich allein. Pass auf dich auf, {Kleiner|Kleine}.','I can do my own remembering. Look after yourself, kid.']],
  n:[['Kein Orden, kein Kreis, kein Mond. Willkommen bei den Söldnern.','No Order, no Circle, no moon. Welcome to the mercenaries.'],['Was macht man da so?','So what do we do?',1],['Schlecht schlafen und gut essen. Reich mir das Brot.','Sleep badly and eat well. Pass the bread.']]},
 cassian:{w:'Cassian',
  k:[['Ich sitze neben {einem Hainwächter|einer Hainwächterin}. Wenn das mein Vater wüsste.','I’m sitting next to a Grove Warden. If my father knew.'],['Bereust du es?','Do you regret it?',1],['Fragt mich morgen. Heute bin ich nur froh, dass Ihr es seid.','Ask me tomorrow. Tonight I’m just glad it’s you.']],
  n:[['Ihr habt den Eid abgelegt. Ich habe die ganze Nacht überlegt, ob ich noch neben Euch reiten darf.','You renounced your oath. I lay awake all night wondering whether I’m still allowed to ride beside you.'],['Und?','And?',1],['Mein Eid gilt auch Euch. Den habt Ihr nicht abgelegt. Also reite ich.','I swore an oath to you as well. You never renounced that one. So I ride.']]},
 sigrun:{w:'Sigrun',
  k:[['Im Norden haben wir auch so einen Hain. Man geht hinein, wenn man nicht mehr weiterweiß.','We have a grove like that in the north. You go in when you don’t know what to do next.'],['Und kommt man klüger heraus?','And do you come out wiser?',1],['Nein. Aber ruhiger.','No. But calmer.']],
  d:[['Mein Fürst hat auch von der Nacht geredet. Am Ende lagen zwölf Leute im Moor.','My lord used to talk about the night, too. In the end, twelve people lay dead in the bog.'],['Ich vergesse sie nicht.','I won’t forget them.',1],['Gut. Vergiss auch die Lebenden nicht.','Good. Don’t forget the living, either.']],
  n:[['Kein Wappen. Steht dir. Anfangs friert man ein bisschen.','No crest. Suits you. It’s a bit chilly at first.'],['Und später?','And later?',1],['Später merkt man, dass man sich jetzt überall ans Feuer setzen kann.','Later you find you can sit down at any fire.']]},
 ivette:{w:'Ivette',
  k:[['Hedda hat mir gezeigt, welche Rinde Fieber senkt. In der Kathedrale steht das Buch dazu unter Verschluss.','Hedda showed me which bark brings down a fever. In the cathedral, they keep that book locked away.'],['Dann schreib es ab.','Then copy it out.',1],['Schon geschehen. Dreimal.','Already done. Three times.']],
  d:[['Ich habe Angst vor Euren neuen Freunden. Aber ich habe gesehen, wie Nyras Leute einen Toten gewaschen haben. So sanft.','I’m afraid of your new friends. But I saw Nyra’s people wash a dead man. So gently.'],['Beides ist wahr, Ivette.','Both are true, Ivette.',1]],
  n:[['Ich habe in meinen Brief geschrieben, Ihr seid nur müde. Nicht, dass Ihr gegangen seid.','In my letter, I wrote that you’re only tired. Not that you’ve left.'],['Du lügst für mich?','You’re lying for me?',1],['Ihr seid ja wirklich müde.','Well, you really are tired.']]},
 morla:{w:'Morla',
  k:[['{Hainwächter|Hainwächterin}, sieh an. Meine Mutter hat mit Hedda Rezepte getauscht. Und Beleidigungen.','Grove Warden, well, well. My mother used to trade recipes with Hedda. And insults.'],['Was war besser?','Which were better?',1],['Die Beleidigungen. Die hebe ich heute noch auf.','The insults. I still treasure them.']],
  d:[['Mondritterlein. Der Mond und ich, wir kennen uns lange. Der dient keinem. Merk dir das.','Little Moon Knight. The moon and I go way back. She serves no one. Remember that.'],['Und wenn man ihm dient?','And if you serve her?',1],['Dann guckt er zu. Mehr macht er nicht.','Then she watches. That’s all she ever does.']],
  n:[['Keine Fahne mehr, Ritterlein? Mein Besen hat auch keine. Fliegt trotzdem.','No more banner, little knight? My broom hasn’t got one either. Still flies.']]},
 serana:{w:'Serana',
  k:[['Der Kreis zahlt in Kräutern, Kael. Habt Ihr schon mal versucht, mit Thymian eine Wache zu bestechen?','The Circle pays in herbs, Kael. Have you ever tried bribing a guard with thyme?'],['Hat es geklappt?','Did it work?',1],['Erstaunlicherweise ja.','Surprisingly, yes.']],
  d:[['Mondsilber steht Euch. Und im Dunkeln stiehlt es sich ohnehin besser.','Moonsilver suits you. And stealing is easier in the dark anyway.'],['Ich stehle nicht.','I don’t steal.',1],['Noch ein Vorteil. Dann bleibt mehr für mich.','Even better. More for me.']],
  n:[['Ihr gehört niemandem mehr? Dann steigt Euer Preis. Kleiner Rat unter Freunden.','You don’t belong to anyone now? Then your price goes up. A little advice between friends.'],['Ich bin nicht zu kaufen.','I’m not for sale.',1],['Genau so fängt man die Verhandlung an.','That’s exactly how you open the negotiation.']]},
 tarek:{w:'Tarek',
  k:[['Der Kreis hat mich einmal drei Wochen versteckt. Keiner hat gefragt, was ich getan habe.','The Circle once hid me for three weeks. No one asked what I’d done.'],['Mich haben sie auch nicht gefragt.','They didn’t ask me either.',1],['Doch. Sie warten nur, bis du es selbst erzählst.','Oh, they did. They’re just waiting for you to tell them yourself.']],
  d:[['In meinem Notizbuch stehen zweihundertzwölf Namen. Die Dämmerung wollte es haben. Als Waffe.','There are two hundred and twelve names in my notebook. The Dusk wanted it. As a weapon.'],['Und du hast es ihr nicht gegeben.','And you didn’t give it to them.',1],['Namen sind zum Vorlesen da. Vergiss das nicht, wenn sie dich rufen.','Names are for reading aloud. Remember that when they call on you.']],
  n:[['Zu keinem gehören. Ich mache das seit Jahren. Man bekommt gute Schuhe und wenig Besuch.','Belonging to no one. I’ve done it for years. You get good shoes and few visitors.'],['Heute hast du Besuch.','You’ve got a visitor tonight.',1],['Ja. Heute schon.','Yes. Tonight I do.']]}
};
{const alt=campTalk;campTalk=async function(){
  const b=brSeite();
  if(b){
    S.br=S.br||{};const m=S.party.find(x=>BR_FEUER[x.id]&&BR_FEUER[x.id][b]&&!S.br['feuer_'+x.id+'_'+b]);
    if(m){const e=BR_FEUER[m.id];S.br['feuer_'+m.id+'_'+b]=1;await Nar(`${m.n} setzt sich zu Kael ans Feuer.`);await brZeilen(e,e[b]);save();return}
  }
  return alt();
}}

/* ---------- Dämmerkultisten greifen ihre eigenen Mondritter nicht an ---------- */
const BR_KULT='Dämmerkultisten tauchen aus der Dunkelheit auf!';
{const alt=battle;battle=async function(en,o){
  if(o&&o.intro===BR_KULT&&brSeite()==='d'){
    if(!S.flags.brKult){S.flags.brKult=1;
      await Nar('Gestalten in violetten Kutten treten aus der Dunkelheit. Dann sehen sie das Zeichen auf Kaels Brust.');
      await say('Dämmerkultist','{Mondritter|Mondritterin}. Verzeiht. Die Nacht ist heute unruhig.');
      await K('Dann geht nach Hause.');
      await Nar('Sie verneigen sich und verschwinden zwischen den Bäumen.');save()}
    else toast('Dämmerkultisten grüßen Kael und ziehen weiter.');
    return'flee'}
  return alt(en,o);
}}

/* ---------- Englisch ---------- */
{const zu=L=>{for(const[de,en]of L)I18N_D[de]=en};
 for(const m in BR)for(const id in BR[m])for(const b of'kdn')if(BR[m][id][b])zu(BR[m][id][b]);
 for(const id in BR_FEUER)for(const b of'kdn')if(BR_FEUER[id][b])zu(BR_FEUER[id][b]);
 for(const t in BR_SATZ)zu(Object.values(BR_SATZ[t]))}
Object.assign(I18N_D,{
 'Gestalten in violetten Kutten treten aus der Dunkelheit. Dann sehen sie das Zeichen auf Kaels Brust.':'Figures in violet robes step out of the darkness. Then they see the emblem on Kael’s chest.',
 '{Mondritter|Mondritterin}. Verzeiht. Die Nacht ist heute unruhig.':'Moon Knight. Forgive us. The night is restless.',
 'Dann geht nach Hause.':'Then go home.',
 'Sie verneigen sich und verschwinden zwischen den Bäumen.':'They bow and vanish among the trees.',
 'Dämmerkultisten grüßen Kael und ziehen weiter.':'Dusk cultists greet Kael and move on.'
});
