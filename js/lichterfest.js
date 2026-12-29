// Sunseal · Das Lichterfest von Aurenhall: ein freiwilliger Abend in Kapitel 3, ohne Kampf
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach festspiele.js, vor risse.js).
/* König Severus feiert Kaels Sieg im Nebelwald. Alle jubeln, nur ein paar Leute klatschen nicht.
   Bilder und Karte: js/festbild.js, Spiele: js/festspiele.js. Kein neuer Riss, kein neues Ende.
   Spielstand (S.flags): fe 1 Kael ist auf dem Fest, 9 vorbei (dazwischen kann {er|sie} gehen und wiederkommen)
     feEin eingeladen, feAnk angekommen, feKap kommt verhüllt (Alter Kreis, Letzte Dämmerung), fePup Puppenspiel gesehen, feBitte 1 „Stimmen“, 2 „weiß nicht“
     feLat Laterne für 1 Vater, 2 Lyra, 3 die Toten von Weidenau; feKind 1 geschehen lassen, 2 Wache gerufen
     feW, feT, feN beste Festmarken je Spiel (0–3), feAus ausgegebene Marken, feRing und feKette Preise geholt
     feMara, feEmmi, feFund: spätere Begegnungen schon gesehen
   S.feR: der heutige Spielstand, solange das Fest als Erinnerung nachgespielt wird. */
const feOk=()=>!!S&&!S.tt&&!S.rb&&!S.auR;
const feAuf=()=>!!S&&S.map==='lichterfest'&&S.flags.fe===1;
// Zeitraum: nach dem Bericht über den Nebelwald, bis der Bote des Königs Kael in den Aufstand ruft
const feZeit=()=>{const f=S.flags;return feOk()&&!!f.hexe&&S.chap===3&&!!(f.bericht3||f.gift2||hsWeg())&&!auN()&&!auVorbei()&&!f.auWarte&&!f.klamm&&!f.hsKlamm&&!f.endB&&!f.route&&!f.lichtWeg};
const feDa=()=>feZeit()&&S.flags.fe!==9;
const feMarken=()=>{const f=S.flags;return(f.feW||0)+(f.feT||0)+(f.feN||0)-(f.feAus||0)};
const feHat=id=>()=>has(id),feF=(k,v)=>()=>v===undefined?!!S.flags[k]:S.flags[k]===v,feNicht=k=>()=>!S.flags[k];
const FE_PREIS={lebkuchen:1,ring:4,kette:3};

/* ---------- Preise ---------- */
IT.lebkuchen={n:'Lebkuchenherz',p:15,d:'Heilt 120 LP. Gibt es nur auf dem Lichterfest.',fest:1};
EQ.festsonne={n:'Festsonne am Band',s:'r',who:FQ_ALLE,atk:3,mag:3,spd:3};RZ_NO.add('festsonne');

/* ---------- Texte ---------- */
szNeu({
 feBote:[['','Ein Mann mit Federhut steigt auf eine Kiste und rollt ein Blatt auseinander. Er hält es verkehrt herum.','A man in a feathered hat climbs onto a crate and unrolls a sheet of paper. He’s holding it upside down.'],
  ['Herold Blasius','Hört, hört! Seine Majestät gibt ein... Tsef. Moment.','Hear ye, hear ye! His Majesty is giving a... Lavitsef. One moment.'],
  ['Herold Blasius','Ein Fest! König Severus schenkt der Stadt drei Abende mit Licht, Musik und Würsten. Zu Ehren des Sieges im Nebelwald!','A festival! King Severus grants the city three evenings of light, music and sausages. In honor of the victory in the Mistwood!'],
  ['Herold Blasius','Und da steht {er|sie} ja! Kael! Kommt Ihr heute Abend? Ohne Euch jubeln die Leute eine leere Bühne an.','And there {he|she} is! Kael! Will you come tonight? Without you, people will be cheering at an empty stage.',feNicht('feKap')],
  ['K','Ein Fest? Für mich?','A festival? For me?',feNicht('feKap')],
  ['Herold Blasius','Für den Sieg. Aber der Sieg hat nun einmal Euer Gesicht.','For the victory. But the victory happens to have your face.',feNicht('feKap')],
  ['K','Lyra hätte die Lichter gemocht.','Lyra would have liked the lights.',()=>!has('lyra')&&!S.flags.feKap],
  ['','Kael zieht die Kapuze tiefer. Am Rand eines Festes fällt ein Gast mehr nicht auf. Und man hört, was die Leute reden.','Kael pulls the hood lower. At the edge of a festival, nobody notices one more guest. And you get to hear what people are saying.',feF('feKap')]],
 feBote2:[['Herold Blasius','Das Fest läuft noch! Drei Abende, hat der König gesagt. Kommt Ihr?','The festival is still on! Three evenings, the King said. Are you coming?']],
 feAnk:[['','Am Abend ist der Platz nicht wiederzuerkennen. Über dem Brunnen hängen hundert Lichter. Es riecht nach Zimt und Rauch, und irgendwo stimmt jemand eine Geige.','By evening the square is hardly recognizable. A hundred lights hang above the fountain. The air smells of cinnamon and smoke, and somewhere a fiddle is being tuned.']],
 feRuf:[['Herold Blasius','Volk von Aurenhall! {Er|Sie} ist da! {Der Held|Die Heldin} von Weidenau! {Der Sieger|Die Siegerin} vom Nebelwald! Kael!','People of Aurenhall! {He|She} is here! The hero of Weidenau! The victor of the Mistwood! Kael!'],
  ['','Der Jubel ist so laut, dass die Tauben vom Dach der Kathedrale auffliegen. Jemand wirft Blumen. Jemand wirft einen Hut und will ihn sofort zurück.','The cheer is so loud that the pigeons take off from the cathedral roof. Somebody throws flowers. Somebody throws a hat and immediately wants it back.',()=>feRufStufe()>0],
  ['','Der Platz klatscht. Erst vorn, dann hinten, dann alle zusammen.','The square applauds. First the front, then the back, then everyone together.',()=>feRufStufe()===0],
  ['','Ein paar Leute klatschen. Dann sehen die übrigen zu den Wachen hinüber, und auf einmal klatschen alle.','A few people clap. Then the rest glance over at the guards, and suddenly everyone is clapping.',()=>feRufStufe()<0],
  ['K','So viele Menschen auf einem Platz. Und keiner muss Angst haben.','So many people in one square. And nobody has to be afraid.']],
 feRufKap:[['Herold Blasius','Volk von Aurenhall! Leider lässt sich Kael heute entschuldigen. Darum haben wir Ersatz besorgt!','People of Aurenhall! Sadly, Kael sends apologies tonight. So we’ve arranged a stand-in!'],
  ['','Zwei Männer tragen eine Strohpuppe auf die Bühne. Sie steckt in einer Blechrüstung, auf der Brust eine gemalte Sonne. Der Platz jubelt ihr zu.','Two men carry a straw figure onto the stage. It’s wearing tin armor with a painted sun on the chest. The square cheers for it.'],
  ['K','Das soll ich sein? Mein Kopf ist aus einem Rübensack.','That’s supposed to be me? My head is a turnip sack.'],
  ['','Der Jubel klingt nicht anders, als er bei Kael selbst geklungen hätte.','The cheering sounds no different than it would have for Kael in person.']],
 feMaraKlatsch:[['','In der ersten Reihe steht eine Frau und hält ihre eigenen Hände fest. Es ist Mara von der Burg. Sie klatscht nicht.','In the front row stands a woman holding her own hands tight. It’s Mara from the castle. She isn’t clapping.'],
  ['K','Vielleicht sind ihr die Hände kalt.','Maybe her hands are cold.'],
  ['Herold Blasius','Esst, spielt, tanzt! Für gutes Spiel gibt es Festmarken, die tauscht Philipp gegen Preise. Dann zeigt Hubert sein Puppenspiel, wir setzen die Lichter aufs Wasser, und zum Schluss...','Eat, play, dance! Play well and you’ll earn festival tokens. Philipp trades them for prizes. Then Hubert puts on his puppet show, we set the lights on the water, and at the very end...'],
  ['','Er spreizt alle zehn Finger. „Bumm“, flüstert er.','He spreads all ten fingers. “Boom,” he whispers.']],
 feBlas1:[['Herold Blasius','Der Abend ist noch jung! Hubert wartet drüben mit seinen Puppen. Danach gibt Annegret am Brunnen die Laternen aus.','The night is young! Hubert is waiting over there with his puppets. After that, Annegret hands out the lanterns by the fountain.']],
 feBlas2:[['Herold Blasius','Erst die Laternen, dann das Feuerwerk. Die Reihenfolge ist wichtig. Andersherum ist es ein Brand.','First the lanterns, then the fireworks. The order matters. The other way round, it’s a house fire.']],
 feBlas3:[['Herold Blasius','Die Raketen stehen bereit! Wenn die erste fliegt, ist der Abend bald vorbei. Soll ich das Zeichen geben?','The rockets are ready! Once the first one goes up, the evening is nearly over. Shall I give the signal?']],
 // Puppenspiel
 fePupA:[['Hubert','Setzt Euch, setzt Euch! „Der Held von Weidenau“, ein Stück in einem Aufzug. Alles wahr! Ich kenne jemanden, der jemanden kennt, der dabei war.','Sit down, sit down! “The Hero of Weidenau,” a play in one act. All true! I know someone who knows someone who was there.']],
 fePupB:[['Hubert','„Huuu!“, machen die Schatten. „Wir haben uns ein Dorf genommen! Huuu!“','“Ooooh!” go the shadows. “We’ve taken ourselves a village! Ooooh!”'],['','Die Kinder kreischen vor Vergnügen.','The children shriek with delight.']],
 fePupC:[['Hubert','„Halt!“, ruft {der Held|die Heldin}. „Im Namen der Sonne!“','“Halt!” cries the hero. “In the name of the Sun!”'],['K','Mein Schwert ist nicht so groß.','My sword isn’t that big.']],
 fePupD:[['Hubert','„Bitte nicht!“, ruft der kleine Schatten. „Bitte nicht!“','“Please don’t!” cries the little shadow. “Please don’t!”'],['','Hubert macht dazu eine hohe, zittrige Stimme. Der ganze Platz lacht.','Hubert does it in a high, trembling voice. The whole square laughs.']],
 fePupE:[['Hubert','Zack! ...Zack! ...Und für den Kleinen: Zack!','Whack! ...Whack! ...And one for the little one: whack!']],
 fePupF:[['Hubert','Da geht die Sonne auf, und in Weidenau ist es wieder schön still.','And so the sun rises, and all is nice and quiet in Weidenau again.'],['','Der Vorhang fällt. Alle klatschen, auch Kael. Es war ja lustig.','The curtain falls. Everyone claps, Kael too. It was funny, after all.']],
 fePupG:[['Emmi','Warum sagt der Schatten „bitte“?','Why does the shadow say “please”?'],['Hubert','Na... damit es lustiger ist, Schätzchen.','Well... to make it funnier, sweetheart.'],
  ['','Emmi denkt darüber nach. Dann dreht sie sich um und fragt den Menschen, der es wissen muss.','Emmi thinks about that. Then she turns around and asks the one person who ought to know.',feNicht('feKap')],
  ['','Emmi denkt darüber nach. Dann zupft sie an dem Mantel neben sich. Er gehört Kael.','Emmi thinks about that. Then she tugs at the cloak beside her. It’s Kael’s.',feF('feKap')],
  ['Emmi','Sagen die das wirklich?','Do they really say that?']],
 fePupH1:[['K','Schatten machen Stimmen nach. Damit man stehen bleibt.','Shadows imitate voices. So that you’ll stop.'],['Emmi','Und wenn man stehen bleibt?','And if you do stop?'],['K','Dann...','Then...'],['','Kael weiß nicht, wie der Satz weitergeht.','Kael doesn’t know how that sentence ends.']],
 fePupH2:[['K','Das weiß ich nicht.','I don’t know.'],['Emmi','Hast du sie nicht gefragt?','Didn’t you ask them?'],['','Ihre Mutter zieht sie weiter und entschuldigt sich dreimal. Emmi sieht sich noch lange um.','Her mother pulls her away and apologizes three times. Emmi keeps looking back.']],
 fePupI:[['','Brann hat nicht gelacht. Er steht ganz hinten und sieht in seinen Krug.','Brann didn’t laugh. He’s standing at the very back, staring into his mug.',feHat('brann')],
  ['Herold Blasius','Zu den Laternen, Leute! Jeder nur ein Licht, sonst wird der Brunnen warm!','To the lanterns, folks! Only one light each, or the fountain will get warm!']],
 fePupNoch:[['Hubert','Die Puppen schlafen schon. Den kleinen Schatten muss ich flicken. Er geht jedes Mal kaputt, die Leute wollen ja etwas sehen.','The puppets are asleep. I’ll have to mend the little shadow. He breaks every time. People want to see something, after all.']],
 // Laternen
 feLatFrueh:[['Annegret','Noch nicht, Kind. Die Lichter kommen aufs Wasser, wenn alle da sind. Erst soll Hubert seinen Unsinn machen.','Not yet, dear. The lights go on the water when everyone’s here. Let Hubert do his nonsense first.']],
 feLatA:[['Annegret','Nimm dir eine. Ein Licht für jemanden, der heute fehlt. Das haben wir schon gemacht, da hieß der König noch anders.','Take one. One light for someone who is missing tonight. We were doing this back when the King had a different name.'],
  ['Annegret','Du musst nicht sagen, für wen. Mal es einfach drauf.','You don’t have to say who it’s for. Just draw it on.']],
 feLat1:[['','Kael malt eine Sonne auf das Papier.','Kael paints a sun on the paper.'],['K','Für meinen Vater. Ich weiß nicht einmal, wo er gefallen ist.','For my father. I don’t even know where he fell.'],['Annegret','Dann weiß das Licht es vielleicht.','Then perhaps the light knows.']],
 feLat2:[['','Kael malt einen Zopf auf das Papier. Er sieht eher aus wie ein Seil.','Kael paints a braid on the paper. It looks more like a rope.'],['K','Sie ist nicht tot. Sie ist nur weg. Zählt das?','She isn’t dead. She’s just gone. Does that count?'],['Annegret','Das zählt doppelt.','That counts double.']],
 feLat3:[['','Kael malt ein Haus auf das Papier, mit einer Tür und zwei Fenstern.','Kael paints a house on the paper, with a door and two windows.'],['K','Für die Leute von Weidenau. Die Schatten waren schneller als ich.','For the people of Weidenau. The shadows got there before I did.'],
  ['','Hinter {ihm|ihr} holt jemand scharf Luft. Als Kael sich umdreht, sieht Mara aufs Wasser.','Behind {him|her}, someone draws a sharp breath. When Kael turns around, Mara is looking at the water.']],
 feLatB:[['','Das Licht treibt zu den anderen hinaus. Auf dem Platz summt jemand ein altes Lied aus den Grenzlanden. Erst einer, dann drei. Die Wachen sehen sich an, aber Summen ist nicht verboten.','The light drifts out to join the others. Somewhere in the square, someone hums an old song from the borderlands. First one voice, then three. The guards look at each other, but there’s no law against humming.']],
 feKindA:[['','Am Rand des Brunnens wird es dunkler.','At the edge of the fountain, it grows darker.'],
  ['','Zwischen den Leuten steht ein Schatten. Er reicht Kael kaum bis zum Gürtel. Vor der Brust hält er eine Laterne.','A shadow is standing among the people. It barely comes up to Kael’s belt. It’s holding a lantern to its chest.'],
  ['K','Hier? Mitten auf dem Fest?','Here? In the middle of the festival?'],
  ['','Niemand schreit. Eine Frau macht dem Schatten sogar Platz und streicht ihm im Vorbeigehen über den Kopf.','Nobody screams. A woman even makes room for the shadow and pats its head in passing.']],
 feKind1:[['','Kael nimmt die Hand vom Schwert. Der Schatten setzt die Laterne aufs Wasser und gibt ihr einen ganz kleinen Schubs.','Kael takes {his|her} hand off the sword. The shadow sets its lantern on the water and gives it the tiniest push.']],
 feKind1b:[['','Auf dem Papier steht etwas. Kael will es lesen, aber die Zeichen kriechen durcheinander wie Käfer.','There’s something written on the paper. Kael tries to read it, but the letters crawl over each other like beetles.'],
  ['K','An so einem Abend macht man keine Panik. Das ist alles.','You don’t start a panic on a night like this. That’s all it is.'],['','Als die Laterne bei den anderen ist, ist der Schatten fort.','By the time the lantern has joined the others, the shadow is gone.']],
 feKind2:[['K','Wache! Ein Schatten, hier am Brunnen!','Guards! A shadow, here at the fountain!'],['','Der Schatten fährt zusammen. Die Laterne fällt. Dann rennt er, zwischen Beinen und Röcken hindurch, und ist weg.','The shadow flinches. The lantern falls. Then it runs, slipping between legs and skirts, and is gone.']],
 feKind2b:[['','Das Papier liegt zertreten auf dem Pflaster. Etwas stand darauf, aber die Zeichen kriechen durcheinander wie Käfer.','The paper lies trampled on the cobbles. Something was written on it, but the letters crawl over each other like beetles.'],
  ['Stadtwache','Wo, bitte? Ich sehe hier nur... Ja. Natürlich. Gut aufgepasst.','Where was it? All I see here is... Yes. Of course. Well spotted.'],
  ['Herold Blasius','Habt ihr das gesehen? Sogar beim Feiern wacht {er|sie} über uns!','Did you see that? Even at a party, {he|she} watches over us!',feNicht('feKap')],
  ['','Der Platz klatscht. Es klingt anders als vorhin. Kael kommt nicht darauf, warum.','The square applauds. It sounds different from before. Kael can’t work out why.',feNicht('feKap')],
  ['','Die Leute sehen den Fremden mit der Kapuze an. Eine Frau hebt den kleinen Docht auf und steckt ihn ein.','People stare at the stranger in the hood. A woman picks up the little wick and slips it into her pocket.',feF('feKap')]],
 feLatNoch:[['Annegret','Sieh sie dir an. Heute sind es mehr als sonst. Viel mehr.','Just look at them. There are more than usual this year. Many more.']],
 // Feuerwerk und Morgen
 feFeu:[['','Die erste Rakete steigt. Einen Augenblick lang ist es ganz still, und alle Gesichter sehen nach oben.','The first rocket goes up. For a moment there is total silence, and every face is turned to the sky.']],
 feFeuB:[['Levin','Die blaue war von mir! Zwei Fingerspitzen Kupfer und ein ganz kleiner Blitz.','The blue one was mine! Two pinches of copper and a very small lightning bolt.',feHat('levin')],
  ['Brann','Schön. Wirklich. ...Es klingt nur genau wie Kessel.','Beautiful. Really. ...It just sounds exactly like Kessel.',feHat('brann')],
  ['Ivette','Im Kloster gab es zum Sonnenfest eine Kerze. Eine. Ich dachte, das wäre viel.','At the monastery we had a candle for the Sun Feast. One. I thought that was a lot.',feHat('ivette')],
  ['Hasel','Die sehen aus wie Löwenzahn! Wenn man pustet!','They look like dandelions! When you blow on them!',feHat('hasel')],
  ['Serana','Alle sehen nach oben. Weißt du, wie viele offene Taschen das sind? ...Ich fasse nichts an. Ich zähle nur.','Everyone’s looking up. Do you know how many open pockets that is? ...I’m not touching anything. Just counting.',feHat('serana')],
  ['K','Dafür machen wir das. Genau dafür.','This is why we do it. This, right here.'],
  ['','Im Licht einer roten Rakete sieht Kael eine Frau, die sich beide Ohren zuhält und weint. „So schön ist es“, denkt Kael.','In the light of a red rocket, Kael sees a woman covering both ears, crying. “That’s how beautiful it is,” Kael thinks.']],
 feNacht:[['','In dieser Nacht schläft Kael sofort ein.','That night, Kael falls asleep at once.']],
 feMorgen:[['','Am Morgen riecht der Platz nach kaltem Rauch. Leute aus der Unterstadt gehen zwischen den Buden umher und heben Brotstücke auf. Sie pusten den Staub ab und stecken sie ein.','In the morning the square smells of cold smoke. People from the lower town walk among the stalls, picking up pieces of bread. They blow the dust off and put them in their pockets.'],
  ['K','Sie räumen schon auf. Eine ordentliche Stadt.','They’re already cleaning up. What a tidy city.']],
 // Spiele
 feWurf:[['Selma','Acht Bälle, drei Reihen Schatten! Ein Mann ist einer, ein Hund ist zwei. Und die Frau mit dem Kopftuch zählt drei.','Eight balls, three rows of shadows! A man is one point, a dog is two. And the woman in the headscarf is worth three.'],
  ['K','Warum zählt die mehr?','Why is she worth more?'],['Selma','Weil sie nicht wegläuft.','Because she doesn’t run.']],
 feWurf2:[['Selma','Acht Bälle, drei Reihen! Auf ein Neues?','Eight balls, three rows! Want another go?']],
 feWurfFrau:[['','Die Figur mit dem Kopftuch ist umgekippt. Jetzt sieht man, was sie an der Hand hält. Es ist eine zweite, kleinere Figur.','The figure in the headscarf has toppled over. Now you can see what it’s holding by the hand. It’s a second, smaller figure.'],
  ['K','Wer schnitzt so etwas?','Who carves something like this?'],['Selma','Mein Bruder. Er war als Soldat mit in Weidenau. Seitdem schnitzt er nichts anderes mehr.','My brother. He was a soldier at Weidenau. He hasn’t carved anything else since.']],
 feWurfLeer:[['Selma','Die mit dem Kopftuch habt Ihr stehen lassen. Das machen wenige.','You left the one in the headscarf standing. Not many do.'],['K','Sie hat sich nicht bewegt.','She wasn’t moving.']],
 feTanzA:[['Gesine','Nicht herumstehen! Auf diesem Platz wird getanzt. Wen führt Ihr auf die Steine?','No standing around! This square is for dancing. Who will you take out onto the stones?']],
 feTanzAllein:[['Gesine','Kein Partner? Dann nehmt Ihr mich. Und passt auf meine Schuhe auf, es sind die einzigen.','No partner? Then you’ll take me. And mind my shoes, they’re the only ones I’ve got.']],
 fetBrann1:[['Brann','Ich tanze nicht. Ich stampfe. ...Na gut, komm her, {Kleiner|Kleine}.','I don’t dance. I stomp. ...All right, come here, kid.']],fetBrann2:[['Brann','Mira stand dabei immer auf meinen Füßen. Du bist schwerer.','Mira always used to stand on my feet for this. You’re heavier.']],
 fetCassian1:[['Cassian','Vor, rechts, zurück, links. Wie beim Wachwechsel. Das kann ich.','Forward, right, back, left. Just like the changing of the guard. I can do that.']],fetCassian2:[['Cassian','Ihr habt gelacht, Kael. Das habe ich noch nie gehört.','You laughed, Kael. I’ve never heard that before.']],
 fetSerana1:[['Serana','Versuch mitzuhalten. Und halt deinen Beutel fest, rein aus Gewohnheit.','Try to keep up. And hold on to your purse, purely out of habit.']],fetSerana2:[['Serana','Nicht schlecht. Hier, deine Gürtelschnalle. War nur eine Übung.','Not bad. Here’s your belt buckle. I was only practicing.']],
 fetIvette1:[['Ivette','Ich habe das noch nie gemacht. Im Kloster haben wir immer nur gekniet.','I’ve never done this before. At the monastery all we ever did was kneel.']],fetIvette2:[['Ivette','Noch einmal? Bitte? Mir ist ganz schwindlig, und es ist wunderbar.','Again? Please? I’m so dizzy, and it’s wonderful.']],
 fetSigrun1:[['Sigrun','Zwei Schritte. Links, rechts. Mehr gibt es bei uns nicht, mehr braucht man nicht.','Two steps. Left, right. That’s all we have back home, and all you need.']],fetSigrun2:[['Sigrun','Gut. Und jetzt haben mich vierzig Leute gesehen. Das bleibt unter uns und denen.','Good. And now forty people have seen me. This stays between us and them.']],
 fetHasel1:[['Hasel','Ich hüpfe immer an der falschen Stelle! Dann musst du eben mithüpfen!','I always hop in the wrong place! You’ll just have to hop along!']],fetHasel2:[['Hasel','Die Linden haben mitgewippt! Hast du gesehen? Na gut, das war der Wind.','The lindens were swaying along! Did you see? All right, that was the wind.']],
 fetLevin1:[['Levin','Wenn es knistert, bin ich das. Nicht erschrecken, einfach weitertanzen.','If something crackles, that’s me. Don’t be startled, just keep dancing.']],fetLevin2:[['Levin','Deine Haare stehen zu Berge. Entschuldige. Steht dir aber.','Your hair is standing on end. Sorry. It suits you, though.']],
 fetMorla1:[['Morla','Du willst mit mir tanzen? Vor all den Leuten mit den Fackeln? Mutig.','You want to dance with me? In front of all these people with torches? Brave.']],fetMorla2:[['Morla','Bei uns tanzt man ums Feuer. Nicht darin. Nur damit du den Unterschied kennst.','Where I come from, we dance around the fire. Not in it. Just so you know the difference.']],
 fetGesine2:[['Gesine','Seht Ihr? Die Schuhe leben noch. Und Ihr seht gleich fünf Jahre jünger aus.','See? The shoes survived. And you look five years younger already.']],
 feNoxA:[['Wurst-Ferdl','Acht Teller habe ich verteilt! Acht! Und dann kommt Euer Wolf und zählt mit!','I set out eight plates! Eight! And then your wolf comes along and helps me count!',feHat('wolf')],
  ['Wurst-Ferdl','Acht Teller habe ich verteilt! Acht! Und dann kommt dieser Straßenköter! Krümel heißt er, weil sonst nichts übrig bleibt.','I set out eight plates! Eight! And then along comes that stray! They call him Crumbs, because that’s all he leaves.',()=>!has('wolf')],
  ['Wurst-Ferdl','Dreimal erwischen, dann gibt er auf. Lauft ihm nicht hinterher, schneidet ihm den Weg ab!','Catch him three times and he’ll give up. Don’t chase him, cut him off!']],
 feNoxB:[['Wurst-Ferdl','Die Teller sind wieder voll. Er sitzt schon da drüben und tut, als wäre nichts.','The plates are full again. He’s already sitting over there, pretending nothing happened.']],
 feNoxC1:[['','Nox lässt die Wurst fallen, sieht Kael an und nimmt sie wieder auf. Weg ist er.','Nox drops the sausage, looks at Kael and picks it up again. And he’s off.',feHat('wolf')],['','Krümel lässt die Wurst fallen, sieht Kael an und nimmt sie wieder auf. Weg ist er.','Crumbs drops the sausage, looks at Kael and picks it up again. And he’s off.',()=>!has('wolf')]],
 feNoxC2:[['','Kael bekommt den Schwanz zu fassen. Der Rest ist schon woanders.','Kael gets hold of the tail. The rest is already somewhere else.']],
 feNoxD:[['','Nox legt sich auf den Rücken und streckt alle vier Pfoten in die Luft. Er ist sehr satt und kein bisschen traurig darüber.','Nox rolls onto his back and sticks all four paws in the air. He’s very full and not the least bit sorry.',feHat('wolf')],['','Krümel legt sich auf den Rücken und streckt alle vier Pfoten in die Luft. Er ist sehr satt und bereut nichts.','Crumbs rolls onto his back and sticks all four paws in the air. He’s very full and regrets nothing.',()=>!has('wolf')]],
 feNoxE:[['','Der letzte Teller ist leer. Acht Würste. Der Platz klatscht, diesmal für den mit den vier Pfoten.','The last plate is empty. Eight sausages. The square applauds, this time for the one with four paws.'],['Wurst-Ferdl','Lacht nur! ...Na ja. Ein bisschen lustig war es.','Go on, laugh! ...All right. It was a little bit funny.']],
 fePhil:[['Philipp','Marken her, Preise hin! Ein Lebkuchenherz für eine, die Lichterkette für drei, und für vier das Glanzstück: eine Festsonne am Band.','Hand me tokens, I hand you prizes! A gingerbread heart for one, the string of lights for three, and for four, my showpiece: a festival sun on a ribbon.']],
 fePhilLeer:[['Philipp','Ohne Marken nur gucken, nicht anfassen. Selma, Gesine und Ferdl verteilen welche.','No tokens? Look, don’t touch. Selma, Gesine and Ferdl hand them out.']],
 // Leute
 feMaraP:[['Mara','Schöne Lichter.','Pretty lights.'],['K','Ihr klatscht gar nicht, Mara.','You’re not clapping, Mara.'],['Mara','Nein.','No.'],['','Mehr sagt sie nicht. Kael wartet noch einen Augenblick, dann wird es unangenehm.','She says nothing more. Kael waits a moment longer, then it gets uncomfortable.']],
 feMaraP2:[['Mara','Mein Junge hat solche Feste geliebt. Er hat immer zu viel gegessen.','My boy loved festivals like this. He always ate too much.']],
 feMaraKap:[['Mara','Ihr tragt eine Kapuze auf einem Fest. Dann feiert Ihr wohl auch nicht mit.','You’re wearing a hood at a party. So I suppose you’re not celebrating either.'],['K','Ich sehe nur zu.','I’m only watching.'],['Mara','Ja. Ich auch.','Yes. So am I.']],
 feRufus:[['Alter Rufus','Ich klatsche nicht, {junger Mann|junge Frau}. Ich habe in fünfzig Jahren vier Siege gefeiert. Danach war jedes Mal das Brot teurer.','I don’t clap, youngster. I’ve celebrated four victories in fifty years. Bread was dearer after every one of them.']],
 feAdel:[['Gräfin Adelgund','Entzückend, nicht wahr? Mein Mann hat zwei Höfe bei Weidenau bekommen. Für einen Kerzenständer! Man muss nur schnell sein.','Delightful, isn’t it? My husband was given two farms near Weidenau. In exchange for a candlestick! One only has to be quick.']],
 feAdelKap:[['Gräfin Adelgund','Man sagt, Kael sei im Nebel verschwunden. Zu den Hexen, sagt meine Zofe. Oder zu etwas Schlimmerem.','They say Kael has vanished into the mist. Gone to the witches, says my maid. Or to something worse.'],['K','Und was sagt Ihr?','And what do you say?'],['Gräfin Adelgund','Dass Stroh viel schöner winkt.','That straw waves much more nicely.']],
 feSied:[['Siedler Alwin','Wir ziehen morgen in die Grenzlande! Wir kriegen ein Haus mit allem drin. Sogar der Tisch ist noch gedeckt, hat der Schreiber gesagt.','We’re moving to the borderlands tomorrow! We’re getting a house with everything in it. Even the table is still set, the clerk said.'],['Siedlerin Dora','Für sechs. Wir sind auch sechs! Als hätte es jemand gewusst.','For six. And there are six of us! As if someone had known.']],
 feSied2:[['Siedlerin Dora','Ich habe den Kindern gesagt, sie dürfen sich ein Bett aussuchen. Es sind schon Spielsachen da.','I told the children they can each pick a bed. There are toys there already.']],
 feBaeck:[['Bäcker Gerold','Brot umsonst! Der König hat den halben Speicher aufgemacht. Nehmt, nehmt! Was wir morgen backen, weiß ich auch nicht.','Free bread! The King opened half the granary. Take some, take some! No idea what we’ll bake tomorrow.']],
 fePaul:[['Paul','Wir spielen Ritter und Schatten! Aber Lene will nie der Schatten sein. Der Schatten darf nur „bitte“ sagen und umfallen.','We’re playing knights and shadows! But Lene never wants to be the shadow. All the shadow gets to do is say “please” and fall over.']],
 feEmmi1:[['Emmi','Psst! Gleich fängt es an. Ich will sehen, was der kleine Schatten macht.','Shh! It’s about to start. I want to see what the little shadow does.']],
 feEmmi2:[['Emmi','Hubert hat mir gezeigt, wie er innen aussieht. Der Schatten ist auch nur aus einem alten Hemd.','Hubert showed me what he looks like on the inside. The shadow’s only made from an old shirt.']],
 feLutz:[['Gardist Lutz','Ich war in Weidenau dabei. Aufräumen, danach. ...Nichts. Schönes Fest. Prost.','I was at Weidenau. Cleaning up, afterwards. ...Never mind. Lovely party. Cheers.']],
 feBuerg:[['Bürgerin Ottilie','Habt Ihr die Laterne über dem Brunnen gesehen? Die große? Die hat meine Straße bezahlt! Na ja. Bezahlen müssen.','Did you see the lantern above the fountain? The big one? My street paid for that! Well. Had to pay for it.']],
 feLien:[['Spielmann Lienhard','Heute spiele ich nur Fröhliches. Steht so im Vertrag. Da steht sogar, wie fröhlich.','Only cheerful songs tonight. It’s in my contract. It even says how cheerful.']],
 feLienSing:[['Spielmann Lienhard','Ihr kommt gerade richtig! Ich habe ein neues Lied. Es handelt von Kael.','You’re just in time! I’ve got a new song. It’s about Kael.']],
 feStroh:[['','Die Strohpuppe lächelt. Man hat ihr den Mund mit rotem Garn aufgestickt.','The straw figure is smiling. The mouth has been stitched on with red yarn.']],
 feHusch:[['','Hinter den Kisten raschelt es. Etwas Kleines huscht davon, eine Papierlaterne an sich gedrückt. Eine Katze, denkt Kael.','Something rustles behind the crates. Something small darts away, clutching a paper lantern. A cat, Kael thinks.']],
 feStehen:[['Stadtwache','Die Geschäfte hier sind heute zu. Selbst die Verbrecher haben sich freigenommen.','The shops are all closed tonight. Even the criminals have taken the evening off.']],
 // Später
 feMaraS:[['Mara','Ihr habt mich gesehen, auf dem Fest. Ich habe nicht geklatscht.','You saw me, at the festival. I didn’t clap.'],['K','Das ist doch nicht verboten.','There’s no law against that.'],
  ['Mara','Ich habe die Lichter auf dem Wasser gezählt. Bei hundertvierzig habe ich aufgehört. Wisst Ihr, wie viele in Weidenau gewohnt haben?','I counted the lights on the water. I stopped at a hundred and forty. Do you know how many people lived in Weidenau?'],['K','Nein.','No.'],['Mara','Nein, {Herr Ritter|Frau Ritterin}. Das fragt auch keiner.','No, {sir|my lady}. Nobody ever asks.']],
 feMaraR:[['Mara','Auf dem Fest hast du ein Haus auf deine Laterne gemalt. Ich habe es gesehen.','At the festival, you painted a house on your lantern. I saw it.',feF('feLat',3)],['Mara','Ich wollte dir das Papier aus der Hand schlagen. Heute würde ich sagen: Mal die Schafe dazu.','I wanted to knock the paper out of your hand. Today I’d say: add the sheep.',feF('feLat',3)],
  ['Mara','Auf dem Fest haben alle geklatscht. Und du hast mich angesehen, als wäre mit mir etwas nicht in Ordnung.','At the festival, everyone was clapping. And you looked at me as if there was something wrong with me.',()=>S.flags.feLat!==3],['K','Ich dachte, dir wäre kalt.','I thought you were cold.'],['Mara','Mir war kalt.','I was cold.']],
 feEmmiS:[['','Emmi sitzt auf dem Brunnenrand. Sie hat sich aus einem alten Hemd eine Puppe gebunden, schwarz mit zwei roten Knöpfen.','Emmi is sitting on the rim of the fountain. She has made herself a puppet out of an old shirt, black with two red buttons.'],
  ['Emmi','In meinem Stück bleibt {der Held|die Heldin} stehen, wenn der Schatten „bitte“ sagt.','In my play, the hero stops when the shadow says “please.”'],['K','Und dann?','And then?'],['Emmi','Weiß ich noch nicht. Hubert sagt, dann ist es kein Stück mehr.','I don’t know yet. Hubert says then it isn’t a play anymore.']],
 feEmmiS2:[['Emmi','Ich habe immer noch keinen Schluss.','I still don’t have an ending.']],
 feEmmiR:[['Emmi','Du bist {der|die} vom Fest! Ohne die Sonne siehst du aus wie jeder andere.','You’re the one from the festival! Without the sun, you look like anybody else.'],['Emmi','Weißt du jetzt, warum der Schatten „bitte“ gesagt hat?','Do you know now why the shadow said “please”?'],
  ['K','Ja. Weil er ein Mensch war. Und ich habe ihn gehört und bin nicht stehen geblieben.','Yes. Because he was a person. And I heard him, and I didn’t stop.'],['','Emmi nickt, als hätte sie das längst gewusst. Dann dreht sie ihre Puppe um und zupft die roten Knöpfe ab.','Emmi nods, as if she had known all along. Then she turns her puppet over and plucks off the red buttons.'],['Emmi','Dann braucht er die auch nicht mehr.','Then he doesn’t need these anymore.']],
 feEmmiR2:[['Emmi','Der Schluss geht jetzt so: Alle gehen nach Hause.','This is how it ends now: everybody goes home.']],
 feFund1:[['','Unter dem Brunnenrand klemmt eine kleine Papierlaterne. Das Wasser hat sie wieder angespült. Diesmal bleiben die Buchstaben stehen.','A small paper lantern is wedged under the rim of the fountain. The water has washed it back. This time the letters stay still.']],
 feFund2:[['','In einer Ritze zwischen den Steinen steckt noch das zertretene Papier vom Fest. Diesmal bleiben die Buchstaben stehen.','The trampled paper from the festival is still stuck in a crack between the stones. This time the letters stay still.']],
 feFund:[['','In Kinderschrift steht darauf: „Für Mama, aus Weidenau.“','In a child’s handwriting it says: “For Mama, from Weidenau.”']],
 feFundA:[['K','Ich habe das Licht fahren lassen. Und mir eingeredet, es wäre wegen der Panik.','I let the light go. And told myself it was to avoid a panic.'],['K','Ein einziges Mal habe ich richtig hingesehen. Und mich dafür geschämt.','The one time I truly saw. And I was ashamed of it.']],
 feFundB:[['K','Ein Kind wollte seiner Mutter ein Licht schicken. Und ich habe die Wache gerufen.','A child wanted to send their mother a light. And I called the guards.'],['','Kael streicht das Papier glatt, faltet es neu und setzt es aufs Wasser. Ohne Kerze. Es schwimmt trotzdem.','Kael smooths the paper, folds it again and sets it on the water. Without a candle. It floats all the same.'],['K','Sie haben dafür geklatscht.','They applauded me for it.',feNicht('feKap')]],
 feFundJ1:[['Jonte','Die ist von mir. Gundel hat mir das Papier geschenkt. ...Danke, dass du damals nichts gesagt hast.','That’s mine. Gundel gave me the paper. ...Thanks for not saying anything that night.']],
 feFundJ2:[['Jonte','Die ist von mir. Ich bin so gerannt, dass ich einen Schuh verloren habe. ...Ich habe danach eine neue gemacht. Die alte war schöner.','That’s mine. I ran so hard I lost a shoe. ...I made a new one after that. The old one was nicer.'],['K','Zeig mir, wie man sie faltet. Bitte.','Show me how to fold one. Please.']],
 feKetteS:[['','Die Lichterkette vom Fest. Sie leuchtet jede Nacht, obwohl keiner sich erinnert, sie angezündet zu haben.','The string of lights from the festival. It glows every night, though nobody remembers lighting it.']],
 feRein:[['','Kael erinnert sich an einen Abend voller Lichter. Was hier geschieht, ändert die Geschichte nicht. Preise darf Kael behalten. Unter „Erinnerungen“ kannst du jederzeit zurückkehren.','Kael remembers an evening full of lights. What happens here won’t change the story. Kael gets to keep the prizes. You can return at any time through “Memories”.']],
 feZurueck1:[['','Die Lichter gehen eines nach dem anderen aus. Der Zimt bleibt noch eine Weile in der Nase.','One by one, the lights go out. The scent of cinnamon lingers a little while.']],
 feZurueck2:[['','Kael schiebt die Erinnerung beiseite.','Kael pushes the memory aside.']]
});
// Was die Gefährten an diesem Abend tun: vor und nach dem Puppenspiel
const FE_GEF={
 brann:[4,8,[['Brann','Der König zahlt das Bier. Ich trinke also gegen den König. Einer muss es ja tun.','The King is paying for the beer. So I’m drinking against the King. Somebody has to.']],[['Brann','Der Puppenspieler hat gute Hände. Schade um den Rest.','The puppeteer has good hands. Shame about the rest.'],['Brann','Lass mich, {Kleiner|Kleine}. Heute Abend ist Fest.','Leave me be, kid. It’s a party tonight.']]],
 cassian:[25,9,[['Cassian','Ich habe heute frei. Ich stehe nur zufällig dort, wo man beide Eingänge sieht.','I’m off duty tonight. I just happen to be standing where you can see both entrances.']],[['Cassian','Meine Mutter hat mir früher so ein Schwert aus Blech geschenkt. Ich habe damit den Hahn bewacht.','My mother once gave me a tin sword like that. I used it to guard the rooster.']]],
 serana:[9,12,[['Serana','Ich habe an Selmas Bude dreimal gewonnen. Sie sagt, das geht nicht. Ich sage, dann zählt nach.','I’ve won at Selma’s booth three times. She says that’s impossible. I say, count again.']],[['Serana','Weißt du, was mir auffällt? Vier Leute klatschen nicht. Auf so etwas achte ich. Berufskrankheit.','You know what I’ve noticed? Four people aren’t clapping. I pay attention to that sort of thing. Occupational hazard.']]],
 ivette:[18,13,[['Ivette','Man darf hier einfach essen, was man will! Ich hatte vier verschiedene Kuchen. Ist das eine Sünde?','You can just eat whatever you like here! I’ve had four different cakes. Is that a sin?']],[['Ivette','Das kleine Mädchen hat eine gute Frage gestellt, findest du nicht? Bei uns im Kloster hätte sie dafür knien müssen.','That little girl asked a good question, don’t you think? At our monastery they’d have made her kneel for it.']]],
 sigrun:[2,9,[['Sigrun','Zu viele Leute, zu wenig Himmel. Ich stehe beim Ausgang. Der Ausgang gefällt mir.','Too many people, not enough sky. I’m staying by the exit. I like the exit.']],[['Sigrun','In den Bergen lacht man nicht über jemanden, der „bitte“ sagt. Da kann es jeden treffen.','In the mountains you don’t laugh at someone who says “please.” Up there, it could be any of us.']]],
 hasel:[11,13,[['Hasel','Ich habe die Girlanden gebunden! Und den Linden gut zugeredet. Sie mögen den Rauch nicht.','I made the garlands! And had a word with the lindens. They don’t like the smoke.']],[['Hasel','Der Schatten hatte Angst. Der aus Stoff, meine ich. Hubert hat ihm ein ängstliches Gesicht genäht. Warum macht man das?','The shadow was scared. The cloth one, I mean. Hubert sewed a frightened face on him. Why would you do that?']]],
 levin:[21,9,[['Levin','Ich darf nachher beim Feuerwerk helfen! Der Feuerwerker hat gefragt, ob ich Erfahrung habe. Ich habe „ja, versehentlich“ gesagt.','I get to help with the fireworks later! The fireworks master asked if I had experience. I said, “Yes, by accident.”']],[['Levin','Das Schwert von der Puppe ist besser gearbeitet als manche, die ich gestempelt habe. Und es tut keinem weh.','That puppet’s sword is better made than some I’ve stamped. And it doesn’t hurt anyone.']]],
 morla:[24,10,[['Morla','Ein Fest, weil eine Kräuterfrau weniger im Wald wohnt. Reizend. Gibt es wenigstens Wein?','A festival because there’s one less herb woman in the woods. Charming. Is there at least wine?']],[['Morla','In den Stücken stirbt die Hexe immer zum Schluss. Ich gehe deshalb nie bis zum Schluss mit.','In plays, the witch always dies at the end. That’s why I never stay to the end.']]],
 lyra:[16,13,[['Lyra','Es ist schön hier. Das macht es ja so schwer.','It’s lovely here. That’s what makes it so hard.']],[['Lyra','Alle haben gelacht, Kael. Auch du.','Everyone laughed, Kael. You too.']]],
 wolf:[7,8,[['','Nox sitzt neben dem Wurststand. Er sieht niemanden an. Er sieht nur die Würste an.','Nox is sitting beside the sausage stand. He isn’t looking at anyone. He’s only looking at the sausages.']],[['','Nox riecht nach Rauch und Majoran.','Nox smells of smoke and marjoram.']]]};
{const o={};for(const id in FE_GEF){o['feg_'+id+'1']=FE_GEF[id][2];o['feg_'+id+'2']=FE_GEF[id][3]}szNeu(o)}
Object.assign(PORT,{'Herold Blasius':'feblasius',Hubert:'fehubert',Selma:'feselma','Wurst-Ferdl':'feferdl',Annegret:'feannegret',Philipp:'fephilipp',Gesine:'fegesine',Emmi:'feemmi',Paul:'fepaul','Alter Rufus':'ferufus','Gräfin Adelgund':'feadelgund','Bäcker Gerold':'febaecker','Siedler Alwin':'fesiedler','Siedlerin Dora':'fesiedlerin','Bürgerin Ottilie':'buerger','Stadtwache':'wache'});
Object.assign(I18N_D,{Lichterfest:'Festival of Lights','Herold Blasius':'Blasius the Herald','Wurst-Ferdl':'Sausage Ferdl','Alter Rufus':'Old Rufus','Gräfin Adelgund':'Countess Adelgund','Bäcker Gerold':'Gerold the Baker','Siedler Alwin':'Settler Alwin','Siedlerin Dora':'Settler Dora','Bürgerin Ottilie':'Ottilie','Stadtwache':'City Guard',
 'Heute Abend will Kael nirgendwo anders sein. Am Rand des Platzes kann {er|sie} das Fest verlassen.':'Kael doesn’t want to be anywhere else tonight. {He|She} can leave the festival at the edge of the square.',
 'Lebkuchenherz':'Gingerbread Heart','Heilt 120 LP. Gibt es nur auf dem Lichterfest.':'Restores 120 HP. Only found at the Festival of Lights.','Festsonne am Band':'Festival Sun on a Ribbon',
 'Bälle':'Balls','Punkte':'Points','Schritte':'Steps','In Folge':'In a row','Daneben':'Missed','Autsch!':'Ouch!','Genau!':'Perfect!','Gut':'Good',
 'Nox frisst eine Wurst!':'Nox eats a sausage!','Krümel frisst eine Wurst!':'Crumbs eats a sausage!',
 'Auf das Lichterfest gehen? Es dauert einen Abend, und niemand muss kämpfen.':'Go to the Festival of Lights? It lasts one evening, and nobody has to fight.','Hingehen':'Go','Später vielleicht':'Maybe later',
 'Das Fest verlassen? Kael kann wiederkommen, solange in Aurenhall gefeiert wird.':'Leave the festival? Kael can come back as long as the celebrations last.','Die Erinnerung beenden?':'End this memory?','Bleiben':'Stay','Gehen':'Leave',
 'Was antwortet Kael?':'What does Kael say?','„Sie machen Stimmen nach.“':'“They imitate voices.”','„Das weiß ich nicht.“':'“I don’t know.”',
 'Für wen setzt Kael ein Licht aufs Wasser?':'Who does Kael float a light for?','Für Vater':'For Father','Für Lyra':'For Lyra','Für die Toten von Weidenau':'For the dead of Weidenau',
 'Der kleine Schatten kniet sich hin und streckt die Laterne zum Wasser. Was tut Kael?':'The little shadow kneels and holds the lantern out to the water. What does Kael do?','Es geschehen lassen':'Let it happen','Die Wache rufen':'Call the guards',
 'Das Feuerwerk beginnen lassen':'Let the fireworks begin','Noch ein wenig bleiben':'Stay a little longer','Mitspielen':'Play','Nicht jetzt':'Not now','Noch einmal':'Again','Das reicht':'That’s enough',
 'OK oder Tippen wirft einen Ball. Hoch und runter wechselt die Reihe.':'OK or a tap throws a ball. Up and down switches rows.','Drück die Richtung, wenn der Pfeil im goldenen Feld ist. Tippen am Bildrand geht auch.':'Press the direction when the arrow is inside the gold box. Tapping near that edge of the picture works too.',
 'Neben ihm stehen heißt: gefangen. Dreimal, bevor alle acht Teller leer sind.':'Stand next to him to catch him. Three times, before all eight plates are empty.',
 'Allein mit Gesine':'With Gesine','Die Marken tauschen':'Trade tokens','Festmarken':'Festival tokens','Die Lichterkette hängt jetzt im eigenen Lager.':'The string of lights now hangs in your own camp.','Lichterkette fürs Lager':'String of Lights for the Camp',
 'Du warst beim Lichterfest, und die ganze Stadt hat dir zugejubelt.':'You came to the Festival of Lights, and the whole city cheered for you.','Auf dem Lichterfest hast du die Wache gerufen. Die Leute sagen, du passt immer auf.':'At the Festival of Lights, you called the guards. People say you’re always on the lookout.',
 'In Aurenhall wird gefeiert: Herold Blasius auf dem Platz lädt zum Lichterfest.':'Aurenhall is celebrating: Blasius the Herald on the square is inviting people to the Festival of Lights.',
 'Unter „Erinnerungen“ wartet ein Abend voller Lichter: Das Lichterfest von Aurenhall.':'An evening full of lights is waiting under “Memories”: the Festival of Lights in Aurenhall.',
 'Ziel: Huberts Puppenspiel ansehen. Vorher kann Kael spielen, essen und reden':'Goal: Watch Hubert’s puppet show. Before that, Kael can play, eat and talk','Ziel: Bei Annegret eine Laterne aufs Wasser setzen':'Goal: Float a lantern on the water with Annegret','Ziel: Blasius an der Bühne das Zeichen für das Feuerwerk geben':'Goal: Tell Blasius by the stage to start the fireworks',
 'Zwischen Kaels Erinnerungen hängt eine Lichterkette: Das Lichterfest von Aurenhall, ein Abend ohne Kampf.':'A string of lights hangs among Kael’s memories: the Festival of Lights in Aurenhall, an evening without battles.','Das Fest besuchen':'Visit the festival','Kael erinnert sich gerade: Das Lichterfest von Aurenhall.':'Kael is remembering: the Festival of Lights in Aurenhall.'});
const feRufStufe=()=>{const v=S.feR?0:rfTaten('stadt').reduce((a,t)=>a+t[1],0);return v>=2?1:v<=-2?-1:0};

/* ---------- Hingehen, Weggehen, Ende ---------- */
async function feBote(){
  const f=S.flags;f.feKap=hsWeg()?1:0;if(!f.feEin){await sz('feBote');f.feEin=1;save()}else await sz('feBote2');
  if(await ask('Auf das Lichterfest gehen? Es dauert einen Abend, und niemand muss kämpfen.',['Hingehen','Später vielleicht'])!==0)return;
  await feHin()}
async function feHin(){
  const f=S.flags;uwEnde();f.fe=1;FE.nox=null;S.dir=1;await go('lichterfest',2,8);if(!f.feAnk)await feAnkunft();save()}
async function feAnkunft(){
  const f=S.flags;await sz('feAnk');placePlayer(12,8);S.dir=0;await sz(f.feKap?'feRufKap':'feRuf');await sz('feMaraKlatsch');f.feAnk=1}
async function feRaus(){
  if(FE.nox){FE.nox=null}
  if(S.feR){const r=await ask('Die Erinnerung beenden?',['Bleiben','Gehen']);if(r!==1)return stepBack();pending=()=>feZurueck(false);return}
  const r=await ask('Das Fest verlassen? Kael kann wiederkommen, solange in Aurenhall gefeiert wird.',['Bleiben','Gehen']);if(r!==1)return stepBack();
  S.flags.fe=0;const w=S.x===0;S.dir=w?3:1;await go('stadt',w?2:25,8);save()}
async function feSchluss(){
  const f=S.flags,vor=BGM;S.dir=0;feFeuerAn();await sleep(900);await sz('feFeu');await sleep(1500);await sz('feFeuB');await sleep(1200);feFeuerAus();
  await fadeTo(1,1400);BGM=vor;await sz('feNacht');f.fe=9;healAll();
  if(S.feR)return feZurueck(true);
  const c=(S.clk||0)%DAYN;S.clk=(S.clk||0)-c+DAYN+6;S.map='stadt';placePlayer(13,9);S.dir=2;await fadeTo(0,900);await sz('feMorgen');save()}

/* ---------- Szenen ---------- */
async function fePuppe(){
  const f=S.flags;if(f.fePup)return sz('fePupNoch');await sz('fePupA');
  const st={held:null,schatten:[],zu:1,v:1},b=fePuppen(st);
  try{await sleep(700);st.schatten=[{x:92},{x:122},{x:148,klein:1}];st.zu=0;await sleep(900);await sz('fePupB');st.held=34;st.hx=-20;await sleep(700);await sz('fePupC');
    st.held=62;for(const s of st.schatten)s.bitte=1;await sleep(500);st.lach=1;await sz('fePupD');st.lach=0;st.hieb=1;for(const[i,x]of[[0,70],[1,98],[2,124]]){st.held=x;await sleep(620);st.schatten[i].um=1;sfx('hit');await sleep(180)}st.lach=1;await sz('fePupE');st.hieb=0;st.lach=0;st.sonne=1;await sleep(900);st.zu=1;await sz('fePupF')}finally{b.weg()}
  await sz('fePupG');const r=await ask('Was antwortet Kael?',['„Sie machen Stimmen nach.“','„Das weiß ich nicht.“']);f.feBitte=r+1;await sz('fePupH'+(r+1));await sz('fePupI');f.fePup=1;save()}
async function feLaterne(){
  const f=S.flags;if(!f.fePup)return sz('feLatFrueh');if(f.feLat)return sz('feLatNoch');
  const vor=BGM;BGM='wiegenlied';
  try{await sz('feLatA');const o=[['Für Vater',1],...(has('lyra')?[]:[['Für Lyra',2]]),['Für die Toten von Weidenau',3]],r=o[await ask('Für wen setzt Kael ein Licht aufs Wasser?',o.map(x=>x[0]))][1];
    await fadeTo(1,250);placePlayer(12,13);S.dir=0;await fadeTo(0,250);
    let st={eigen:FE_ZEICHEN&&[,'sonne','zopf','haus'][r]},b=feWasser(st);try{await sz('feLat'+r);await sleep(600);await sz('feLatB')}finally{b.weg()}
    // Der kleine Schatten am Rand
    FE.schatten=1;S.dir=1;await sleep(500);await sz('feKindA');
    const w=await ask('Der kleine Schatten kniet sich hin und streckt die Laterne zum Wasser. Was tut Kael?',['Es geschehen lassen','Die Wache rufen']);f.feKind=w+1;await sz('feKind'+(w+1));FE.schatten=0;
    st={eigen:[,'sonne','zopf','haus'][r],e:1,klein:w+1};b=feWasser(st);if(w)sfx('hit');try{await sleep(700);await sz('feKind'+(w+1)+'b')}finally{b.weg()}
    f.feLat=r}finally{BGM=vor;FE.schatten=0}
  save()}
async function feBlasius(){
  const f=S.flags;if(!f.fePup)return sz('feBlas1');if(!f.feLat)return sz('feBlas2');
  if(await ask(SZ.feBlas3[0][1],['Das Feuerwerk beginnen lassen','Noch ein wenig bleiben'],'Herold Blasius')===0)await feSchluss()}

/* ---------- Spiele und Marken ---------- */
async function feGewinn(k,m){
  const f=S.flags,neu=Math.max(0,m-(f[k]||0));if(neu)f[k]=m;sfx(m?'lvl':'no');
  const t=neu?(isEN()?`${feSonnen(m)}  +${neu} festival token${neu>1?'s':''}! You now have ${feMarken()}.`:`${feSonnen(m)}  +${neu} Festmarke${neu>1?'n':''}! Kael hat jetzt ${feMarken()}.`):(isEN()?`${feSonnen(m)}  No new tokens. Your best so far: ${feSonnen(f[k]||0)}`:`${feSonnen(m)}  Keine neue Marke. Das Beste bisher: ${feSonnen(f[k]||0)}`);
  await Nar(t);save()}
async function feWurf(){
  const f=S.flags;await sz(f.feWda?'feWurf2':'feWurf');f.feWda=1;let r=await ask('OK oder Tippen wirft einen Ball. Hoch und runter wechselt die Reihe.',['Mitspielen','Nicht jetzt']);
  while(r===0){const e=await feWurfSpiel();await feGewinn('feW',e.m);if(e.frau&&!f.feWfrau){f.feWfrau=1;await sz('feWurfFrau')}else if(!e.frau&&!f.feWfrau&&!f.feWleer){f.feWleer=1;await sz('feWurfLeer')}
    r=await ask('Schattenwerfen',['Noch einmal','Das reicht'])}save()}
async function feTanz(){
  const f=S.flags,l=S.party.slice(1).filter(m=>FE_TANZ[m.id]);await sz(l.length?'feTanzA':'feTanzAllein');
  let p='gesine';if(l.length){const o=[...l.map(m=>m.n),'Allein mit Gesine','Nicht jetzt'],r=await ask('Tanz am Brunnen',o);if(r===o.length-1)return;if(r<l.length)p=l[r].id;const k='fet'+p[0].toUpperCase()+p.slice(1);if(SZ[k+'1'])await sz(k+'1')}
  let r=await ask('Drück die Richtung, wenn der Pfeil im goldenen Feld ist. Tippen am Bildrand geht auch.',['Mitspielen','Nicht jetzt']);const vor=BGM;
  while(r===0){BGM='festtanz';await sleep(300);let e;try{e=await feTanzSpiel(p)}finally{BGM=vor}await feGewinn('feT',e.m);if(e.m){const k='fet'+p[0].toUpperCase()+p.slice(1)+'2';if(!f['feX'+p]&&SZ[k]){f['feX'+p]=1;await sz(k)}}
    r=await ask('Tanz am Brunnen',['Noch einmal','Das reicht'])}save()}
async function feFerdl(){
  const f=S.flags;await sz(f.feNda?'feNoxB':'feNoxA');f.feNda=1;if(await ask('Neben ihm stehen heißt: gefangen. Dreimal, bevor alle acht Teller leer sind.',['Mitspielen','Nicht jetzt'])!==0)return;
  feNoxStart()}
async function feNoxFang(fertig,leer){
  if(!fertig&&!leer)return sz(FE.nox.fang===1?'feNoxC1':'feNoxC2');
  const n=feWurstDa();if(leer)await sz('feNoxE');else await sz('feNoxD');FE.nox=null;await feGewinn('feN',leer?0:n>=5?3:n>=3?2:1)}
async function fePhilipp(){
  const f=S.flags;if(feMarken()<1)return sz('fePhilLeer');await sz('fePhil');
  while(feMarken()>0){const m=feMarken(),o=[['Lebkuchenherz','lebkuchen'],...(f.feKette?[]:[['Lichterkette fürs Lager','kette']]),...(f.feRing?[]:[['Festsonne am Band','ring']])];
    const r=await menu(o.map(([n,k])=>({l:gT(n),r:'✹ '+FE_PREIS[k],dis:FE_PREIS[k]>m})).concat([{l:gT('Das reicht')}]),{title:`${gT('Festmarken')}: ${m}`});
    if(r<0||r>=o.length)return;const k=o[r][1];f.feAus=(f.feAus||0)+FE_PREIS[k];
    if(k==='lebkuchen'){S.items.lebkuchen=(S.items.lebkuchen||0)+1;sfx('ok');toast(gT('Lebkuchenherz')+' ×1')}else if(k==='kette'){f.feKette=1;sfx('lvl');await Nar('Die Lichterkette hängt jetzt im eigenen Lager.')}else{f.feRing=1;await gainGear('festsonne','Erhalten')}save()}}
async function feLienhard(){if(!S.flags.feLied&&typeof hlVortrag==='function'){await sz('feLienSing');S.flags.feLied=1;await hlVortrag();return save()}return sz('feLien')}

/* ---------- Wer auf dem Festplatz steht ---------- */
const FE_LAMPEN=[[8,10],[18,10],[6,7],[20,7],[11,16],[15,16]];
function feEnts(){
  const a=[],f=S.flags,p=(id,x,y,o)=>a.push({id,x,y,...o}),nar=k=>()=>sz(k),jagd=feNoxAn(),sp=(id,x,y,t)=>p(id,x,y,{spot:1,talk:t});
  p('fbuehne',11,6,{prop:'febuehne',b:5,talk:()=>feLienhard()});for(const x of[13,15])sp('fbu'+x,x,6,()=>feLienhard());p('flien',12,6,{look:'lienhard',wy:-13,talk:feLienhard});
  if(f.feKap)p('fstroh',14,6,{prop:'festrohkael',talk:nar('feStroh')});else sp('fbu14',14,6,()=>feLienhard());
  p('feblasius',13,7,{look:'feblasius',talk:feBlasius});
  p('fehubert',17,6,{look:'fehubert',talk:fePuppe});p('ftheater',18,6,{prop:'fetheater',b:2,talk:fePuppe});sp('ftheater2',19,6,fePuppe);
  p('feferdl',2,6,{look:'feferdl',talk:feFerdl});p('ferost',6,6,{prop:'ferost',talk:feFerdl});for(const x of[3,4,5])sp('fst'+x,x,6,feFerdl);p('febaecker',8,6,{look:'febaecker',talk:nar('feBaeck')});
  p('fephilipp',21,6,{look:'fephilipp',talk:fePhilipp});for(const x of[22,23,24])sp('fst'+x,x,6,fePhilipp);
  p('febude',5,11,{prop:'febude',b:3,talk:feWurf});for(const x of[6,7])sp('febude'+x,x,11,feWurf);p('feselma',8,11,{look:'feselma',talk:feWurf});
  p('fetisch',17,11,{prop:'fetisch',b:2,talk:feLaterne});sp('fetisch2',18,11,feLaterne);p('feannegret',19,11,{look:'feannegret',talk:feLaterne});
  p('fegesine',16,9,{look:'fegesine',talk:feTanz});
  p('femara',12,9,{look:'mara',talk:async()=>{if(f.feKap)return sz('feMaraKap');await sz(f.feMp?'feMaraP2':'feMaraP');f.feMp=1}});
  p('ferufus',9,15,{look:'ferufus',talk:nar('feRufus')});p('feadelgund',22,10,{look:'feadelgund',talk:nar(f.feKap?'feAdelKap':'feAdel')});
  p('fesiedler',9,9,{look:'fesiedler',talk:()=>{const k=f.feSd?'feSied2':'feSied';f.feSd=1;return sz(k)}});p('fesiedlerin',10,9,{look:'fesiedlerin',talk:nar('feSied2')});
  p('fepaul',19,8,{look:'fepaul',talk:nar('fePaul')});p('feemmi',18,8,{look:'feemmi',talk:nar(f.fePup?'feEmmi2':'feEmmi1')});
  p('felutz',24,9,{look:'lutz',talk:nar('feLutz')});p('feott',15,9,{look:'buerger',talk:nar('feBuerg')});p('fewache',26,7,{look:'wache',talk:nar('feStehen')});p('fewache2',1,7,{look:'wache',talk:nar('feStehen')});
  if(!f.feHu)p('fekisten',1,14,{prop:'kisten',talk:async()=>{f.feHu=1;await sz('feHusch')}});else p('fekisten',1,14,{prop:'kisten',talk:()=>Nar('Kisten mit Schleifsteinen.')});
  for(const m of S.party.slice(1)){const G=FE_GEF[m.id];if(!G||m.id==='wolf'&&jagd)continue;p('feg_'+m.id,G[0],G[1],{lk:lookOf(m),talk:nar('feg_'+m.id+(f.fePup?2:1))})}
  for(const[k,x,y,de]of SP_DING)if(k==='sonnenbrunnen'||k==='stadtbaum'||k==='bank')p('fsp_'+k+x+'_'+y,x,y,{prop:k,talk:()=>Nar(de)});
  for(const[x,y]of FE_LAMPEN)p('flampe'+x+'_'+y,x,y,{prop:'felampe',talk:()=>Nar('Eine Straßenlaterne. Nachts brennt sie bis zum Morgen.')});
  if(jagd){const N=FE.nox;FE_TELLER.forEach(([x,y],i)=>p('feteller'+i,x,y,{prop:'fewurst',an:!N.satt.has(i)}));p('fenox',N.x,N.y,{lk:has('wolf')?lookOf(S.party.find(m=>m.id==='wolf')):LK.hund,...feNoxEnt()})}
  if(FE.schatten)p('feschatten',13,13,{prop:'feschatten'});
  return a}
{const alt=ents;ents=function(){
  if(S&&S.map==='lichterfest')return feEnts();
  const a=alt();if(!S||!feOk()||S.feR)return a;const f=S.flags,p=(id,l,o)=>{const q=l.find(([x,y])=>!(S.x===x&&S.y===y)&&!a.some(e=>e.x===x&&e.y===y));if(q)a.push({id,x:q[0],y:q[1],...o})};
  if(S.map==='stadt'){
    if(feDa())p('febote',[[15,7],[16,7],[10,7]],{look:'feblasius',talk:feBote});
    if(f.fe===9&&!f.lichtWeg&&!auAktiv()&&!f.endB||f.fe===9&&f.route)p('feemmi',[[11,12],[10,12],[11,13]],{look:'feemmi',talk:feEmmiSpaeter});
    if(f.fe===9&&f.feKind&&f.route&&!S.seal)p('felaterneS',[[12,12],[15,12],[10,13]],{prop:'felaterne',kaputt:f.feKind===2&&!f.feFund,talk:feFund})}
  if(S.map==='rastplatz'&&f.feKette)p('fekette',[FE_KETTE],{prop:'fekette',talk:()=>sz('feKetteS')});
  return a}}
const FE_KETTE=[10,2];
async function feEmmiSpaeter(){const f=S.flags;if(f.route&&!S.seal){if(f.feEmmi===2)return sz('feEmmiR2');await sz('feEmmiR');f.feEmmi=2;return save()}if(f.feEmmi)return sz('feEmmiS2');await sz('feEmmiS');f.feEmmi=1;save()}
async function feFund(){
  const f=S.flags,a=f.feKind===1;if(f.feFund)return sz('feFund');await sz(a?'feFund1':'feFund2');await sz('feFund');await sz(a?'feFundA':'feFundB');if(f.tvJunge!==2)await sz(a?'feFundJ1':'feFundJ2');f.feFund=1;save()}
// Verhüllt auf dem Fest: die Kapuze über Kaels eigenem Aussehen
{const alt=lookOf;lookOf=function(m){const o=alt(m);if(m.id==='kael'&&S&&S.map==='lichterfest'&&S.flags.feKap){o.h={t:'kapuze',c:'#4a4452'};o.cape='#3e3846';o.w=null}return o}}

/* ---------- Schritte, Ziele, Ansprechen ---------- */
{const alt=onStep;onStep=async function(){if(S&&S.map==='lichterfest'){if(S.x===0||S.x===27)await feRaus();return}return alt()}}
// Während der Jagd fängt auch die OK-Taste
{const alt=interact;interact=async function(){if(feNoxAn()){const[dx,dy]=Object.values(DV)[S.dir],e=entAt(S.x+dx,S.y+dy);if(!e||/^fe(nox|teller)/.test(e.id))return;if(e.talk&&e.id==='feferdl')return}return alt()}}
// goalTgt (start.js) fragt zuerst mutterZiel; auf dem Fest zeigt der Pfeil nur dorthin, wo der Abend weitergeht
{const alt=zielTgts;zielTgts=function(){if(!S||S.map!=='lichterfest')return alt();return[{...goalTgt(),art:'haupt'}]}}
{const alt=mutterZiel;mutterZiel=function(){if(!S||S.map!=='lichterfest')return alt();const f=S.flags,z=(id,t)=>({map:'lichterfest',id,t});
  if(feNoxAn())return z('fenox',isEN()?`Caught: ${FE.nox.fang}/${FE_FANG} · Sausages left: ${feWurstDa()}`:`Gefangen: ${FE.nox.fang}/${FE_FANG} · Würste übrig: ${feWurstDa()}`);
  return!f.fePup?z('fehubert','Ziel: Huberts Puppenspiel ansehen. Vorher kann Kael spielen, essen und reden'):!f.feLat?z('feannegret','Ziel: Bei Annegret eine Laterne aufs Wasser setzen'):z('feblasius','Ziel: Blasius an der Bühne das Zeichen für das Feuerwerk geben')}}
{const alt=fqSide;fqSide=function(){const s=alt();if(!S)return s;if(feDa())s.push(nz('febote','In Aurenhall wird gefeiert: Herold Blasius auf dem Platz lädt zum Lichterfest.',{map:'stadt',id:'febote'}));
  else if(feNachDa())s.push(nz('fenach','Unter „Erinnerungen“ wartet ein Abend voller Lichter: Das Lichterfest von Aurenhall.'));return s}}

/* ---------- Was in der Welt davon bleibt ---------- */
RF_TAT.stadt.push([f=>f.fe===9&&!f.feKap&&!f.route,1,'Du warst beim Lichterfest, und die ganze Stadt hat dir zugejubelt.'],[f=>f.fe===9&&f.feKind===2&&!f.feKap&&!f.route,1,'Auf dem Lichterfest hast du die Wache gerufen. Die Leute sagen, du passt immer auf.']);
{const alt=talkMara;talkMara=async function(){const f=S.flags;if(f.fe===9&&!f.feMara&&f.hirte&&(!S.memo.includes('brot')||f.maraFrage)){f.feMara=1;await sz('feMaraS');return save()}return alt()}}
{const alt=talkMaraRoute;talkMaraRoute=async function(){const f=S.flags,neu=S.memo.includes('brief')&&!f.maraBrief;await alt();if(!neu&&f.fe===9&&f.feMara!==2){f.feMara=2;await sz('feMaraR');save()}}}
// Die Unterstadt hat die Musik nur von unten gehört
{const da=()=>S.flags.fe===9,plus=(k,z)=>{for(const r of z){SZ[k].push([r[0],r[1],r[2],da]);I18N_D[r[1]]=r[2]}};
 plus('auTrine',[['Alte Trine','Das Fest neulich habe ich gehört. Wenn der Wind richtig steht, haben wir hier unten auch Musik.','I heard that festival the other day. When the wind is right, we get music down here too.']]);
 plus('auKuno',[['Hafenarbeiter Kuno','Am Morgen nach dem Lichterfest war hier Festessen. Ihr glaubt nicht, was die da oben an Brot fallen lassen.','The morning after the Festival of Lights, we had a feast down here. You wouldn’t believe how much bread they drop up there.'],['K','Das wart ihr? Ich dachte, ihr räumt auf.','That was you? I thought you were cleaning up.']]);
 plus('auJule',[['Wäscherin Jule','Mein Kleiner hat damals gefragt, ob die Raketen für uns sind. Ich habe gesagt: Das Licht schon.','My little one asked if the rockets were for us. I told him: the light is.']])}
TB.push({k:'fetag',w:f=>f.fe===9&&!S.feR,n:'Das Lichterfest',t:[
 'Die ganze Stadt hat gefeiert. Ich habe zum ersten Mal gesehen, wofür wir kämpfen. Mara von der Burg hat nicht geklatscht. Ich glaube, sie war müde.',
 'Ein Kind hat gefragt, warum der Schatten im Puppenspiel „bitte“ sagt. Alle haben gelacht. Ich auch. Warum fällt mir die Frage nachts wieder ein?',
 'Alle sahen in den Himmel und jubelten. Ich denke an die, die sich die Ohren zugehalten haben. Ich hatte gedacht, sie weinen vor Freude.'],
 r:'Hundertvierzig Lichter hat Mara gezählt. Und dann aufgehört. Ich zähle weiter.'});
Object.assign(I18N_D,{'Das Lichterfest':'The Festival of Lights',
 'Die ganze Stadt hat gefeiert. Ich habe zum ersten Mal gesehen, wofür wir kämpfen. Mara von der Burg hat nicht geklatscht. Ich glaube, sie war müde.':'The whole city was celebrating. For the first time I saw what we’re fighting for. Mara from the castle didn’t clap. I think she was tired.',
 'Ein Kind hat gefragt, warum der Schatten im Puppenspiel „bitte“ sagt. Alle haben gelacht. Ich auch. Warum fällt mir die Frage nachts wieder ein?':'A child asked why the shadow in the puppet show says “please.” Everyone laughed. So did I. Why does the question come back to me at night?',
 'Alle sahen in den Himmel und jubelten. Ich denke an die, die sich die Ohren zugehalten haben. Ich hatte gedacht, sie weinen vor Freude.':'Everyone looked at the sky and cheered. I keep thinking of the ones who covered their ears. I had thought they were crying for joy.',
 'Hundertvierzig Lichter hat Mara gezählt. Und dann aufgehört. Ich zähle weiter.':'Mara counted a hundred and forty lights. Then she stopped. I’m still counting.'});

/* ---------- Nachspielen über „Erinnerungen“ ---------- */
// Für Spielstände, die schon weiter sind. Der heutige Stand liegt solange in S.feR und kommt mit den Preisen zurück.
const feNachDa=()=>{if(!feOk()||S.feR||S.flags.fe===9||!S.flags.hexe||feZeit())return false;const f=S.flags;return!!(S.chap>=4||auN()||auVorbei()||f.auWarte||f.klamm||f.hsKlamm||f.route)&&!f.final&&!f.lichtWeg&&!auAktiv()};
async function feNachspiel(){
  const heute=JSON.parse(JSON.stringify(S));heute.party.forEach(m=>{for(const k of['jit','flash','hurtT'])delete m[k]});
  S.feR=heute;S.chap=3;S.seal=true;const f=S.flags;for(const k of['route','klamm','stein','hoehle','endB','endA','hsKlamm','stadtR','auW','au','auEnde','auWarte'])delete f[k];
  const da=S.party.filter(m=>!['lyra','tarek','morla'].includes(m.id));if(da.length)S.party=da;for(const k of Object.keys(f))if(/^fe[A-Z]/.test(k))delete f[k];
  healAll();await sz('feRein');f.feEin=1;f.feKap=0;await feHin()}
async function feZurueck(fertig){
  const h=S.feR;if(!h)return;await fadeTo(1,500);const f=S.flags,n=S.items.lebkuchen||0,ring=f.feRing;
  if(fertig){for(const k of Object.keys(f))if(/^fe[A-Z]/.test(k))h.flags[k]=f[k];h.flags.fe=9;h.items.lebkuchen=n;if(ring){h.gear=h.gear||{};h.gear.festsonne=(h.gear.festsonne||0)+1}}
  FE.nox=null;S=h;mode='walk';placePlayer(S.x,S.y);save();await fadeTo(0,500);await sz(fertig?'feZurueck1':'feZurueck2')}
{const alt=memoMenu;memoMenu=async function(){
  if(S.feR){const r=await ask('Kael erinnert sich gerade: Das Lichterfest von Aurenhall.',['Weiterspielen','Erinnerung beenden']);if(r===1){pending=()=>feZurueck(false);return'ende'}return}
  if(feNachDa()){const r=await ask('Zwischen Kaels Erinnerungen hängt eine Lichterkette: Das Lichterfest von Aurenhall, ein Abend ohne Kampf.',['Das Fest besuchen','Kaels Erinnerungen ansehen','Zurück']);if(r===0){pending=feNachspiel;return'ende'}if(r!==1)return}
  return alt()}}
