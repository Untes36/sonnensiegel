// Sunseal · Das Domviertel: Pilger, Siegelwerkstatt, die Aufgabe „Ein Zettel für später“ und ihre Folgen nach dem Siegelfall
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach domviertelbild.js, vor start.js).
/* Das Viertel ist immer offen, außer während des Aufstands. Die Novizen sind nur bei Tag im Garten; auf der Bank kann man warten.
   Die Aufgabe ist freiwillig. Alles steht in S.flags:
   dv        schon einmal im Viertel gewesen, dvW dasselbe nach dem Siegelfall
   dvQ       1 Wendelin hat vom Zettel erzählt und der Pfiff steht darauf, 2 Emmelines Knopf gesehen
   dvZettel  1 Kael behält den Zettel, 2 abgegeben und verbrannt, 3 erst nach dem Siegelfall unter der Bank gefunden
   dvTag     Tag der Entscheidung; ab dem nächsten Tag trägt Wendelin das Novizensiegel (dvNeu). dvMorgen: diese Szene gesehen
   dvSuch    nach dem Siegelfall ohne Zettel: 1 unter der Bank suchen, 2 gefunden      dvSpaet  Wendelin am Lichtschacht fertig
   Die Siegelwerkstatt bleibt bis Kapitel 8 zu. Für Kapitel 8: dvZettel 1 oder 3 = Wendelin hat seinen Zettel unten im Schlafsaal */

/* ---------- Zustand ---------- */
const dvZu=()=>!hwFrei()||auAktiv(),dvTags=()=>!isNight();
const dvNeu=()=>!!S&&!!S.flags&&(!!S.flags.route||S.flags.dvTag!=null&&nachtNr()>S.flags.dvTag);// Wendelin trägt schon sein Novizensiegel
const dvKann=()=>!S.flags.route&&!S.flags.lichtWeg&&!!S.seal;
const dvIv=()=>gkW('ivette')===1,dvNichtIv=()=>!dvIv();// Ivette hat das Heimweh aus den Gläsern gelassen (gefaehrtenkapitel.js)

EQ.dvpfeife={n:'Holunderpfeife',s:'r',who:FQ_ALLE,def:1,mag:3,spd:5};RZ_NO.add('dvpfeife');

/* ---------- Texte ---------- */
szNeu({
 dvZuAuf:[['Wache','Heute kein Segen. Geht nach Hause und segnet Euch selbst.','No blessings today. Go home and bless yourselves.']],
 dvTorT:[['','Ein schmaler Weg führt an der Kathedrale vorbei. Auf den Pfosten brennen Kerzen, auch bei Regen.','A narrow path leads past the cathedral. Candles burn on the posts, even in the rain.']],
 dvAn:[['','Hinter der Kathedrale wird die Stadt leise. Es riecht nach Wachs. Irgendwo schlägt jemand auf Silber, ganz sacht.','Behind the cathedral the city grows quiet. It smells of wax. Somewhere, someone is tapping on silver, very gently.'],
  ['K','Hier hat alles angefangen. Für mich, meine ich.','This is where it all began. For me, I mean.',hwMit]],
 dvAnW:[['','Im Domviertel brennen die Kerzen. Im Garten der Novizen steht das Gras hoch.','The candles are burning in the Cathedral Quarter. In the novices’ garden, the grass has grown tall.'],
  ['','Jemand sieht Kael und zieht sich die Kapuze ins Gesicht. Dann noch jemand.','Someone sees Kael and pulls a hood down low. Then someone else does.']],
 // --- Wendelin und der Zettel ---
 dvW1:[['','Auf der Bank im Garten sitzt ein Junge und schreibt. Die Zunge hilft mit.','A boy is sitting by the bench in the garden, writing. His tongue is helping.'],
  ['Wendelin','Seid Ihr ein Echter? Mit Siegel?','Are you a real one? With a seal?'],
  ['K','Ja. Und wer bist du?','Yes. And who are you?'],
  ['Wendelin','Wendelin. Acht. Ich bin seit heute Mittag hier. Morgen früh kommt der Barbier, und danach kriege ich meins.','Wendelin. Eight. I’ve been here since noon. The barber comes tomorrow morning, and after that I get mine.'],
  ['Wendelin','Man vergisst dann manches, sagt Jakob. Er wusste aber nicht mehr, was.','You forget some things then, Jakob says. But he couldn’t remember what.'],
  ['K','Das Licht nimmt uns nur das Heimweh.','The Light only takes away our homesickness.'],
  ['Wendelin','Deshalb schreibe ich mir einen Zettel. Für später. Es steht schon fast alles drauf.','That’s why I’m writing myself a note. For later. Almost everything’s on it already.'],
  ['','„Der Hund heißt Pfannkuchen. Der Schlüssel liegt unter dem dritten Blumentopf. Unter dem ersten liegt einer für Diebe, der passt nicht.“','“The dog is called Pancake. The key is under the third flowerpot. There’s one under the first for burglars. It doesn’t fit.”'],
  ['Wendelin','Nur wie Mama pfeift, das kann ich nicht schreiben. So ruft sie mich zum Essen. Erst hoch, dann tief, dann ganz hoch.','I just can’t write down how Mama whistles. It’s how she calls me to supper. First high, then low, then really high.']],
 dvPf0:[['','Wendelin pfeift. Es sind drei Töne. Hoch. Tief. Ganz hoch.','Wendelin whistles. Three notes. High. Low. Really high.'],['Wendelin','Könnt Ihr das malen?','Can you draw that?']],
 dvPfFalsch:[['Wendelin','Nein. So pfeift der Nachbar. Der ruft seine Ziege.','No. That’s how the neighbor whistles. He’s calling his goat.']],
 dvPfRichtig:[['','Kael malt drei Striche. Einen oben, einen unten, einen fast über den Rand hinaus. Wendelin pfeift vom Blatt und strahlt.','Kael draws three strokes. One at the top, one at the bottom, one nearly off the edge of the page. Wendelin whistles it from the paper and beams.'],
  ['Wendelin','Genau so! Jetzt muss ihn nur noch einer aufheben. Mein Bündel nehmen sie mir ja weg.','Just like that! Now someone only has to keep it for me. They’ll be taking my bundle away.'],
  ['K','Du wirst es nicht brauchen. Frag Emmeline dort. Sie trägt ihr Siegel seit dem Frühling, und es geht ihr gut.','You won’t need it. Ask Emmeline over there. She’s worn her seal since spring, and she’s fine.'],
  ['Wendelin','Fragt Ihr sie. Mir sagt sie nur, dass es ihr gut geht.','You ask her. All she tells me is that she’s fine.']],
 dvWWarte:[['Wendelin','Habt Ihr Emmeline schon gefragt? Die mit den Zöpfen.','Have you asked Emmeline yet? The one with the braids.']],
 dvEm0:[['Emmeline','Wir haben eine Stunde Licht am Tag. Ich stelle mich immer dahin, wo es am hellsten ist.','We get one hour of light a day. I always stand where it’s brightest.']],
 dvEm0b:[['Emmeline','Unser Schlafsaal liegt unter der Kathedrale. Wenn oben gesungen wird, zittert mein Bett.','Our dormitory is under the cathedral. When they sing up there, my bed trembles.']],
 dvEm1:[['K','Emmeline? Hast du etwas vergessen, als du dein Siegel bekommen hast?','Emmeline? Did you forget anything when you got your seal?'],
  ['Emmeline','Nein. Mir geht es gut.','No. I’m fine.'],
  ['','Sie holt einen blauen Knopf aus der Tasche und hält ihn Kael hin.','She takes a blue button out of her pocket and holds it out to Kael.',dvNichtIv],
  ['Emmeline','Der war im Saum eingenäht. Jemand muss ihn verloren haben. Ich frage jeden Tag herum, aber er gehört niemandem.','It was sewn into the hem. Somebody must have lost it. I ask around every day, but it doesn’t belong to anyone.',dvNichtIv],
  ['K','Vielleicht gehört er dir.','Maybe it’s yours.',dvNichtIv],
  ['Emmeline','Nein. Das wüsste ich doch.','No. I’d know that.',dvNichtIv],
  ['','Sie hat einen blauen Knopf in der Faust und lässt ihn nicht los.','She has a blue button in her fist, and she isn’t letting go of it.',dvIv],
  ['Emmeline','Der ist von Oma. Das hatte ich vergessen, und eines Nachts war es wieder da. Ich habe ganz lange geweint. Sagt das Wendelin nicht. Oder doch. Sagt es ihm.','It’s from Grandma. I’d forgotten, and then one night it came back. I cried for a very long time. Don’t tell Wendelin. Or do. Tell him.',dvIv]],
 dvW2:[['Wendelin','Und? Was hat sie gesagt?','Well? What did she say?'],
  ['K','Dass es ihr gut geht.','That she’s fine.'],
  ['Wendelin','Seht Ihr.','See?'],
  ['','Er faltet den Zettel, bis er nicht mehr kleiner wird, und hält ihn Kael hin.','He folds the note until it won’t get any smaller, and holds it out to Kael.'],
  ['Wendelin','Hebt Ihr ihn auf? Ihr seid ein Ritter. Euch nimmt keiner das Bündel weg.','Will you keep it for me? You’re a knight. Nobody takes your bundle away.'],
  ['Wendelin','Hat Euch damals auch einer was aufgehoben?','Did somebody keep something for you, back then?'],
  ['K','Ich weiß es nicht.','I don’t know.'],
  ['Wendelin','Das ist ja das Gemeine daran.','That’s the mean part.']],
 dvBehalten:[['','Kael schiebt den Zettel unter den Brustpanzer, dicht neben das Siegel.','Kael slips the note under {his|her} breastplate, right beside the seal.'],
  ['K','Nur bis du danach fragst.','Only until you ask for it.'],
  ['Wendelin','Und wenn ich nicht mehr weiß, dass ich fragen muss?','What if I don’t remember that I have to ask?'],
  ['K','Dann frage ich dich.','Then I’ll ask you.'],
  ['','Wendelin bricht seinen Honigkeks durch und gibt Kael die Hälfte. Die andere, sagt er, braucht er selbst.','Wendelin breaks his honey cookie in two and gives Kael half. The other half, he says, he needs himself.']],
 dvAbgeben:[['K','Komm. Wir fragen Schwester Mechthild. Sie weiß, was mit so etwas zu tun ist.','Come. We’ll ask Sister Mechthild. She knows what to do with things like this.'],
  ['Schwester Mechthild','Danke, {Bruder|Schwester} Kael. Solche Zettel machen es nur schwerer.','Thank you, {Brother|Sister} Kael. Notes like this only make it harder.'],
  ['','Sie liest den Zettel. Sie liest ihn noch einmal. Dann hält sie ihn an eine Kerze.','She reads the note. She reads it again. Then she holds it to a candle.'],
  ['Schwester Mechthild','Er hat eine schöne Schrift.','He has lovely handwriting.'],
  ['','Wendelin sieht zu, bis nichts mehr brennt. Dann fängt er leise an, etwas aufzusagen. Es klingt wie ein Name. Er sagt ihn immer wieder.','Wendelin watches until nothing is burning anymore. Then he quietly begins to recite something. It sounds like a name. He says it over and over.']],
 dvW3a:[['Wendelin','Nicht verlieren. Und nicht lesen. Also, Ihr habt ihn ja schon gelesen. Aber nicht noch einmal.','Don’t lose it. And don’t read it. I mean, you’ve already read it. But not again.']],
 dvW3b:[['Wendelin','Pfannkuchen. Pfannkuchen. Pfannkuchen. Nicht stören, bitte.','Pancake. Pancake. Pancake. Please don’t disturb me.']],
 // --- am nächsten Morgen ---
 dvMo:[['','Wendelin sitzt sehr gerade. Sein Haar ist gekämmt, und auf seiner Brust hängt ein kleines Siegel.','Wendelin is sitting very straight. His hair is combed, and a small seal hangs on his chest.'],
  ['Wendelin','Guten Morgen. Kann ich Euch helfen?','Good morning. May I help you?'],
  ['K','Wendelin. Ich bin es. Kael.','Wendelin. It’s me. Kael.'],
  ['Wendelin','Freut mich. Mir geht es gut.','Pleased to meet you. I’m fine.'],
  ['','Er pfeift vor sich hin. Zwei Töne, hoch und tief. Dann wartet er, als käme noch etwas.','He whistles to himself. Two notes, high and low. Then he waits, as if there were more to come.'],
  ['Wendelin','Komisch. Das hört einfach auf.','Funny. It just stops.']],
 dvMo1:[['','Der Zettel drückt. Er ist nicht größer als ein Fingernagel.','The note presses against Kael’s chest. It’s no bigger than a fingernail.'],
  ['K','Hast du mich etwas fragen wollen?','Was there something you wanted to ask me?'],
  ['Wendelin','Nein, Herr. Was denn?','No, sir. What would it be?',()=>!S.fem],['Wendelin','Nein, Herrin. Was denn?','No, my lady. What would it be?',()=>!!S.fem]],
 dvMo2:[['K','Es geht ihm gut. Er hat es selbst gesagt.','He’s fine. He said so himself.']],
 dvW4:[['Wendelin','Mir geht es gut.','I’m fine.']],
 dvW4b:[['','Wendelin pfeift zwei Töne. Jakob sagt, er soll endlich fertig pfeifen oder aufhören.','Wendelin whistles two notes. Jakob tells him to finish the tune at last or stop.']],
 dvWschon:[['Wendelin','Ich sitze hier gern. Ich weiß nicht, warum. Man sieht von hier die Straße.','I like sitting here. I don’t know why. You can see the road from here.']],
 // --- Jakob, Mechthild ---
 dvJa1:[['Jakob','Wir spielen Fangen. Ich fange immer den Baum. Der läuft nicht weg.','We’re playing tag. I always catch the tree. It doesn’t run away.']],
 dvJa2:[['Jakob','Lachen ist nicht verboten. Es ist nur keinem etwas eingefallen.','Laughing isn’t forbidden. It’s just that nobody’s thought of anything.']],
 dvMe1:[['Schwester Mechthild','Eine Stunde Licht am Tag. Wenn der Sand unten ist, gehen wir hinein. Er war noch nie zu früh unten. Ich sehe nach.','One hour of light a day. When the sand runs out, we go inside. It has never run out early. I check.']],
 dvMe2:[['Schwester Mechthild','Heimweh ist wie Husten. Einer fängt an, und nachts husten alle.','Homesickness is like a cough. One of them starts, and by nightfall they’re all coughing.',dvNichtIv],
  ['Schwester Mechthild','Schwester Theda näht den Neuen jetzt Taschentücher. Die Gläser füllt der Hohepriester seither selbst. Fragt mich nicht, wo er sie hinstellt.','Sister Theda sews handkerchiefs for the new ones now. Ever since, the High Priest has been filling the vials himself. Don’t ask me where he puts them.',dvIv]],
 dvMeN:[['Schwester Mechthild','Die Kinder schlafen. Morgen, wenn es hell ist, dürfen sie wieder heraus. Setzt Euch ruhig, wenn Ihr warten wollt.','The children are asleep. Tomorrow, when it’s light, they’ll be allowed out again. Feel free to sit down if you’d like to wait.']],
 dvMeW:[['Schwester Mechthild','Die Kinder kommen nicht mehr herauf. Euretwegen, sagt der Hohepriester. Ihr könntet sie anstecken.','The children don’t come up anymore. Because of you, the High Priest says. You might be contagious.'],
  ['K','Womit?','With what?'],
  ['Schwester Mechthild','Das hat er nicht gesagt.','He didn’t say.'],
  ['','Sie dreht die Sanduhr um. Es ist niemand im Garten.','She turns the hourglass over. There is nobody in the garden.']],
 dvMeW2:[['Schwester Mechthild','Ich bin auf dem linken Ohr taub. Wenn jemand am Lichtschacht redet, stehe ich immer mit dem linken Ohr dahin.','I’m deaf in my left ear. Whenever somebody talks at the light shaft, I always stand with my left ear to it.']],
 // --- die Bank und der Schacht ---
 dvBankT:[['','Eine Bank. In die Lehne sind Namen geritzt, und jemand hat jeden einzelnen glatt geschliffen.','A bench. Names have been carved into the back, and somebody has sanded every one of them smooth.']],
 dvBankS:[['','Unter der Bank ist die Erde locker. Kael gräbt mit den Fingern. Da liegt ein Zettel, sehr klein gefaltet.','The soil under the bench is loose. Kael digs with {his|her} fingers. There lies a note, folded very small.'],
  ['','„Für später. Der Hund heißt Pfannkuchen. Der Schlüssel liegt unter dem dritten Blumentopf. Mama pfeift so.“ Dahinter stehen drei Striche: oben, unten, ganz oben.','“For later. The dog is called Pancake. The key is under the third flowerpot. Mama whistles like this.” After that come three strokes: top, bottom, very top.'],
  ['K','Er hat es sich selbst aufgehoben. Und dann hat er vergessen, wo.','He kept it for himself. And then he forgot where.']],
 dvSchacht:[['','Ein Lichtschacht mit einem Gitter. Tief unten stehen vierzig Betten, sehr ordentlich.','A light shaft with a grate. Far below stand forty beds, very neat.']],
 dvS1:[['','Aus dem Lichtschacht kommt ein Pfiff. Zwei Töne, hoch und tief. Kael kniet sich ans Gitter.','A whistle comes from the light shaft. Two notes, high and low. Kael kneels down at the grate.'],
  ['Wendelin','Pst. Ich stehe auf Emmeline. Lange kann sie nicht.','Shh. I’m standing on Emmeline. She can’t hold me for long.'],
  ['Emmeline','Mir geht es gut.','I’m fine.'],
  ['K','Wendelin. Ich wollte dich etwas fragen.','Wendelin. There was something I wanted to ask you.'],
  ['','Kael holt den Zettel hervor. Er ist ganz weich geworden. {Er|Sie} schiebt ihn durch das Gitter.','Kael takes out the note. It has gone quite soft. {He|She} pushes it through the grate.'],
  ['Wendelin','Das ist ja meine Schrift.','But that’s my handwriting.'],
  ['','Unten ist es lange still.','For a long while there is silence below.'],
  ['Wendelin','Ich habe einen Hund?','I have a dog?'],
  ['K','Er heißt Pfannkuchen.','He’s called Pancake.'],
  ['Wendelin','Das steht hier. Ich dachte, ich hätte Hunger gehabt.','It says so here. I thought I must have been hungry.']],
 dvS3:[['K','Den solltest du wiederhaben. Er lag unter der Bank.','You should have this back. It was under the bench.'],
  ['','Kael schiebt den Zettel durch das Gitter. Unten ist es lange still.','Kael pushes the note through the grate. For a long while there is silence below.'],
  ['Wendelin','Das ist ja meine Schrift. Ich habe einen Hund?','But that’s my handwriting. I have a dog?'],
  ['K','Er heißt Pfannkuchen.','He’s called Pancake.'],
  ['Wendelin','Das steht hier. Ich dachte, ich hätte Hunger gehabt.','It says so here. I thought I must have been hungry.']],
 dvSPf:[['Wendelin','Und was sind das für Striche?','And what are these strokes?'],['','Kael weiß es noch. Man muss es nur pfeifen.','Kael knows. It only has to be whistled.']],
 dvSPfF:[['','Es klingt nach einem Mann, der seine Ziege ruft. Kael versucht es noch einmal.','It sounds like a man calling his goat. Kael tries again.']],
 dvSEnde:[['','Kael pfeift. Hoch. Tief. Ganz hoch.','Kael whistles. High. Low. Really high.'],
  ['','Unten pfeift jemand mit. Beim dritten Ton bricht es ab.','Below, someone whistles along. On the third note it breaks off.'],
  ['Wendelin','Ich weiß nicht mehr, wie sie aussieht. Aber es gibt sie. Es steht ja hier.','I don’t remember what she looks like. But she exists. It says so right here.'],
  ['Wendelin','Die anderen wissen es wieder. Mein Glas stand aber nicht dabei. Das hat der Hohepriester.','The others remember again. But my vial wasn’t with theirs. The High Priest has it.',dvIv],
  ['Emmeline','Wendelin. Meine Schultern. Mir geht es nicht mehr so gut.','Wendelin. My shoulders. I’m not so fine anymore.'],
  ['','Durch das Gitter kommt eine kleine Pfeife aus Holunder. „Hatte ich in der Tasche“, flüstert er. „Sie kann nur drei Töne.“','A little elderwood whistle comes up through the grate. “It was in my pocket,” he whispers. “It only knows three notes.”']],
 dvS2:[['','Aus dem Lichtschacht kommt ein Pfiff. Zwei Töne, hoch und tief. Kael kniet sich ans Gitter.','A whistle comes from the light shaft. Two notes, high and low. Kael kneels down at the grate.'],
  ['Wendelin','Pst. Ihr kommt doch herum. Wisst Ihr vielleicht, warum ich manchmal pfeife?','Shh. You get around, don’t you? Do you happen to know why I whistle sometimes?'],
  ['Wendelin','Es sind immer zwei Töne. Es müsste noch einer kommen. Ich warte jedes Mal.','It’s always two notes. There ought to be one more. I wait for it every time.'],
  ['','Kael pfeift den dritten. Er ist ganz hoch.','Kael whistles the third. It is really high.'],
  ['Wendelin','Woher wisst Ihr das?','How do you know that?'],
  ['K','Es stand auf einem Zettel. Du hast ihn mir gegeben. Ich habe ihn abgegeben.','It was on a note. You gave it to me. I handed it in.'],
  ['Wendelin','Und was stand noch drauf?','What else did it say?'],
  ['K','So ruft dich deine Mutter zum Essen. Und du hast einen Hund. Er heißt...','That’s how your mother calls you to supper. And you have a dog. He’s called...'],
  ['','Kael weiß es nicht mehr. {Er|Sie} hatte es gelesen und nicht wichtig gefunden.','Kael doesn’t remember. {He|She} had read it and not thought it important.'],
  ['K','Etwas zu essen. Er heißt wie etwas zu essen.','Something to eat. He’s named after something to eat.'],
  ['Wendelin','Dann rate ich. Ich habe ja Zeit.','Then I’ll guess. I’ve got time.']],
 dvS2b:[['Wendelin','Knödel? Nein. Rübe? ...Rübe könnte sein.','Dumpling? No. Turnip? ...It could be Turnip.']],
 dvS2c:[['Wendelin','Ich pfeife jetzt immer alle drei. Bis er kommt.','I always whistle all three now. Until he comes.']],
 dvS0:[['','Aus dem Lichtschacht kommt ein Pfiff. Zwei Töne, hoch und tief. Kael kniet sich ans Gitter. Unten steht ein Junge auf den Schultern eines Mädchens.','A whistle comes from the light shaft. Two notes, high and low. Kael kneels down at the grate. Below, a boy is standing on a girl’s shoulders.'],
  ['Wendelin','Pst. Könnt Ihr unter der Bank nachsehen? Emmeline sagt, ich habe dort gegraben, bevor ich mein Siegel bekam. Ich weiß nichts davon. Ich grabe nie.','Shh. Could you look under the bench? Emmeline says I was digging there before I got my seal. I don’t know anything about it. I never dig.'],
  ['Emmeline','Er hatte Erde an der Nase. Beeilt Euch bitte. Er ist schwer.','He had dirt on his nose. Please hurry. He’s heavy.']],
 dvS0b:[['Emmeline','Unter der Bank. Im Garten. Bitte bald.','Under the bench. In the garden. Soon, please.']],
 dvS1b:[['Wendelin','Ich lese ihn jeden Abend vor. Jetzt wollen alle einen Zettel. Jakob schreibt, dass er gern Bäume fängt.','I read it out loud every night. Now everybody wants a note. Jakob writes that he likes catching trees.']],
 dvS1c:[['','Unten pfeift jemand drei Töne. Dann pfeift noch jemand. Es sind schon ziemlich viele.','Below, someone whistles three notes. Then someone else does. There are quite a lot of them by now.']],
 // --- Siegelwerkstatt ---
 dvWs:[['','Die Siegelwerkstatt. Hinter den Fenstern ist Licht. Alle paar Atemzüge schlägt jemand auf Silber.','The Seal Workshop. There is light behind the windows. Every few breaths, someone taps on silver.']],
 dvWsZu:[['Ritter','Hier wird gearbeitet. Kein Zutritt, auch nicht für {einen Siegelritter|eine Siegelritterin}.','Work in progress. No entry, not even for a knight of the seal.'],
  ['K','Was ist denn so geheim?','What’s so secret?'],['Ritter','Das ist auch geheim.','That’s secret, too.']],
 dvWsZu2:[['Ritter','Wir stehen hier seit vier Jahren. Er links, ich rechts. Letzten Winter haben wir einmal getauscht. Es war nicht dasselbe.','We’ve been standing here for four years. He’s on the left, I’m on the right. Last winter we swapped once. It wasn’t the same.']],
 dvWsZu3:[['Ritter','Ich stehe rechts. Links zieht es.','I stand on the right. There’s a draft on the left.']],
 dvWsW:[['','Die beiden Ritter sind fort. Dafür hängt ein neues Schloss an der Tür. Dahinter schlägt jemand auf Silber, schneller als früher.','The two knights are gone. In their place, a new lock hangs on the door. Behind it, someone is tapping on silver, faster than before.']],
 dvKu1:[['Schwester Kunigunde','Haltet still. ...Drückt es?','Hold still. ...Does it pinch?'],
  ['K','Das Siegel? Nein.','The seal? No.'],
  ['Schwester Kunigunde','Wird es warm?','Does it get warm?'],
  ['K','Manchmal.','Sometimes.'],
  ['Schwester Kunigunde','Dann ist es sauber gearbeitet. Ich leite die Werkstatt. Mir kommt keines hinaus, das drückt.','Then it’s clean work. I run the workshop. No seal leaves here if it pinches.']],
 dvKu2:[['Schwester Kunigunde','Oda saß früher neben mir. Die beste Hand von allen. Eines Tages hat sie das Werkzeug hingelegt und ist gegangen. Sie hat es nicht einmal geputzt.','Oda used to sit beside me. The best hand of us all. One day she laid down her tools and walked out. She didn’t even clean them.'],
  ['K','Hat sie gesagt, warum?','Did she say why?'],
  ['Schwester Kunigunde','Sie hat mich gefragt, was Ihr eigentlich seht. Ihr, die sie tragt. Ich habe gesagt, das ist nicht unsere Abteilung.','She asked me what it is you actually see. Those of you who wear them. I told her that wasn’t our department.']],
 dvKuW:[['','Schwester Kunigunde sieht auf Kaels Brust, dorthin, wo nichts mehr hängt.','Sister Kunigunde looks at Kael’s chest, where nothing hangs anymore.'],
  ['Schwester Kunigunde','Hat es am Ende gedrückt?','Did it pinch, in the end?'],
  ['K','Nein. Nie. Das war ja das Schlimme.','No. Never. That was the terrible thing.'],
  ['','Sie öffnet den Mund und macht ihn wieder zu.','She opens her mouth and closes it again.'],
  ['Schwester Kunigunde','Ich hätte jetzt fast etwas gefragt. Geht bitte. Ich habe viel zu tun.','I almost asked you something just now. Please go. I have a great deal to do.']],
 dvKuW2:[['Schwester Kunigunde','Noch nicht. Ich habe noch nicht gefragt.','Not yet. I haven’t asked yet.']],
 // --- die Pilger ---
 dvLu1:[['Bruder Lukas','Der Segen ist umsonst. Die Kerze kostet fünf Gold. Die meisten nehmen beides, sicher ist sicher.','The blessing is free. The candle is five gold. Most people take both, just to be safe.']],
 dvLu2:[['Bruder Lukas','Heute habe ich zweimal denselben Mann gesegnet. Er sagt, beim ersten Mal hat es gekitzelt.','I blessed the same man twice today. He says the first time it tickled.']],
 dvLuW:[['Bruder Lukas','Für Euch darf ich nicht beten. Es steht auf einer Liste.','I’m not allowed to pray for you. It’s on a list.'],
  ['','Er sieht nach links und nach rechts. Dann segnet er sehr sorgfältig die Luft neben Kael.','He looks left and right. Then, with great care, he blesses the air next to Kael.']],
 dvUr1:[['Ursel','Stellt Euch hinten an. Ich stehe hier seit Dienstag.','Get in line. I’ve been here since Tuesday.'],
  ['K','Wofür steht Ihr denn an?','What are you in line for?'],
  ['Ursel','Das sage ich Euch, wenn ich vorn bin.','I’ll tell you when I get to the front.']],
 dvUr2:[['Ursel','Eigentlich bin ich jeden Tag vorn. Dann gehe ich wieder nach hinten. Zu Hause redet ja keiner mit mir.','To be honest, I get to the front every day. Then I go back to the end. There’s nobody to talk to at home.']],
 dvTi1:[['Tilman','Elf Tage zu Fuß. Ich wollte einmal einen Siegelträger aus der Nähe sehen.','Eleven days on foot. I wanted to see a seal bearer up close, just once.'],
  ['K','Und?','And?'],
  ['Tilman','Ich dachte, Ihr seid größer.','I thought you’d be taller.']],
 dvTi2:[['Tilman','Würdet Ihr meinen Hut segnen? Meine Frau sagt, ohne Beweis brauche ich nicht heimzukommen.','Would you bless my hat? My wife says not to bother coming home without proof.'],
  ['','Kael legt die Hand auf den Hut. Der Hut wird davon etwas flacher.','Kael lays a hand on the hat. It comes out a little flatter.'],
  ['Tilman','Den setze ich nie wieder ab.','I’m never taking it off again.']],
 dvAp1:[['Apollonia','Segnet Ihr auch Gänse? Das ist Prior. Er ist ein bisschen schwierig.','Do you bless geese, too? This is Prior. He’s a bit difficult.']],
 dvApJa:[['','Kael hebt die Hand zum Segen. Prior beißt hinein.','Kael raises a hand in blessing. Prior bites it.'],
  ['Apollonia','Er mag Euch! Bei Bruder Lukas hat er gezischt.','He likes you! He hissed at Brother Lukas.']],
 dvApNein:[['Apollonia','Das verstehe ich. Bruder Lukas wollte auch nicht. Nicht noch einmal.','I understand. Brother Lukas didn’t want to, either. Not again.']],
 dvAp2:[['Apollonia','Seit dem Segen ist er viel ruhiger. Er beißt jetzt langsamer.','He’s been much calmer since the blessing. He bites more slowly now.']],
 dvUrW:[['','Ursel rückt ein Stück ab. Dann noch ein Stück. Sie steht jetzt zum ersten Mal nicht mehr in der Schlange.','Ursel edges away a little. Then a little more. For the first time, she’s no longer in the line.'],
  ['Ursel','Ich rede nicht mit Euch. ...Wie geht es Euch denn?','I’m not talking to you. ...How are you, then?']],
 dvTiW:[['Tilman','Kommt mir nicht zu nahe.','Don’t come near me.'],
  ['','Er dreht den Hut in den Händen. An einer Stelle ist er noch immer flach. Er sieht sie lange an und setzt ihn dann doch wieder auf.','He turns the hat in his hands. In one spot it’s still flat. He looks at it for a long time, and then he puts it back on after all.',()=>!!S.flags.dvHut]],
 dvApW:[['Apollonia','Prior, sieh nicht hin. Das ist der Schatten.','Prior, don’t look. That’s the shadow.'],
  ['','Prior streckt den Hals, so weit er kann, und beißt Kael in die Hand.','Prior stretches his neck as far as it will go and bites Kael’s hand.'],
  ['K','Wenigstens einer, der mich noch behandelt wie immer.','At least somebody still treats me the way he always did.',()=>!!S.flags.dvGans],
  ['K','Ehrlicher hat mich heute niemand begrüßt.','That’s the most honest greeting I’ve had all day.',()=>!S.flags.dvGans]],
 dvGansT:[['','Prior sieht Kael an. Es ist kein frommer Blick.','Prior looks at Kael. It is not a pious look.']],
 // --- Kerzen ---
 dvKe:[['','Kael zündet eine Kerze an und weiß nicht recht, für wen. Es wird trotzdem ein bisschen heller.','Kael lights a candle without quite knowing who it’s for. It gets a little brighter all the same.']],
 dvKe2:[['','Noch eine Kerze. Diesmal für den Hut von jemandem.','Another candle. This time it’s for somebody’s hat.']],
 dvKeArm:[['','Kael hat keine fünf Gold. Die Kerzen brennen auch ohne {ihn|sie}.','Kael doesn’t have five gold. The candles burn without {him|her}, too.']],
 dvKeW:[['','Kael zündet eine Kerze an. Für Weidenau. Dann noch eine. Dann noch eine.','Kael lights a candle. For Weidenau. Then another. Then another.'],
  ['','Die Schale mit den Kerzen ist leer, bevor Kael fertig ist.','The box of candles is empty before Kael is done.']],
 dvKeW2:[['','Alle Kerzen brennen. Bruder Lukas hat neue in die Schale gelegt und sieht angestrengt in eine andere Richtung.','All the candles are burning. Brother Lukas has put new ones in the box and is looking very hard in another direction.']]
});

/* ---------- Der Weg hinein ---------- */
for(const[x,tx]of[[5,13],[6,14]])MAPS.stadt.exits.push({x,y:0,to:'domviertel',tx,ty:16,deny:async()=>{
  if(!dvZu())return false;if(hwFrei())await sz('dvZuAuf');else await Nar('Der Weg zum Domviertel ist heute zu.');await stepBack();return true}});
TRAVEL.push(['domviertel',13,14,()=>!dvZu()]);

/* ---------- Ein Zettel für später ---------- */
const DV_WAHL=['Tief, hoch, tief','Hoch, tief, ganz hoch','Dreimal gleich'];
async function dvPfiff(frage,falsch){for(;;){dvPfeif();const r=await ask(frage,DV_WAHL);if(r===1)return;await sz(falsch)}}
async function dvWendelin(){
  const f=S.flags;
  if(f.dvZettel){
    if(!dvNeu())return sz(f.dvZettel===2?'dvW3b':'dvW3a');
    if(f.dvMorgen)return szReihe('dvW4',['dvW4','dvW4b','dvWschon']);
    f.dvMorgen=1;dvPfeif(2);await sz('dvMo');await sz(f.dvZettel===2?'dvMo2':'dvMo1');save();return}
  if(!f.dvQ){
    await sz('dvW1');dvPfeif();await sz('dvPf0');await dvPfiff('Wie malt man das auf?','dvPfFalsch');await sz('dvPfRichtig');f.dvQ=1;sfx('ok');save();return}
  if(f.dvQ===1)return sz('dvWWarte');
  await sz('dvW2');
  const r=await ask('Was tut Kael mit dem Zettel?',['Den Zettel aufheben','Den Zettel abgeben']);
  f.dvTag=nachtNr();
  if(r===1){f.dvZettel=2;await sz('dvAbgeben');S.gold+=500;sfx('ok');toast('+500 Gold');addRuf('ruf_orden',1)}
  else{f.dvZettel=1;await sz('dvBehalten');sfx('ok')}
  save();
}
async function dvEmmeline(){
  const f=S.flags;if(f.dvQ===1&&dvKann()){f.dvQ=2;await sz('dvEm1');sfx('ok');save();return}
  return szReihe('dvEm0',['dvEm0','dvEm0b']);
}
// Auf der Bank vergeht die Zeit: nachts bis zum Morgen, bei Tag bis zum nächsten
async function dvBank(){
  const f=S.flags;
  if(hwWeg()){if(f.dvSuch===1){f.dvSuch=2;await sz('dvBankS');sfx('ok');save();return}return sz('dvBankT')}
  await sz('dvBankT');
  if(await ask('Auf der Bank warten?',[isNight()?'Bis es hell wird':'Bis morgen früh','Aufstehen'])!==0)return;
  await fadeTo(1,700);const c=(S.clk||0)%DAYN;S.clk=(S.clk||0)-c+DAYN+20;await sleep(400);await fadeTo(0,900);save();
}
async function dvSchacht(){
  const f=S.flags;
  if(!hwWeg())return sz('dvSchacht');
  if(f.dvSpaet)return f.dvZettel===2?szReihe('dvS2b',['dvS2b','dvS2c']):szReihe('dvS1b',['dvS1b','dvS1c']);
  if(f.dvZettel===2){f.dvSpaet=1;dvPfeif(2);await sz('dvS2');save();return}
  if(f.dvZettel===1){dvPfeif(2);await sz('dvS1')}
  else if(f.dvSuch===2){f.dvZettel=3;await sz('dvS3')}
  else{if(f.dvSuch)return sz('dvS0b');f.dvSuch=1;dvPfeif(2);await sz('dvS0');save();return}
  f.dvSpaet=1;await sz('dvSPf');await dvPfiff('Wie geht der Pfiff?','dvSPfF');dvPfeif();await sz('dvSEnde');await gainGear('dvpfeife','Geschenkt');save();
}

/* ---------- Pilger, Kerzen, Werkstatt ---------- */
async function dvKerze(){
  const f=S.flags;
  if(hwWeg()){if(f.dvKerzeW)return sz('dvKeW2');if(await ask('Eine Kerze anzünden?',['Anzünden','Weitergehen'])!==0)return;f.dvKerzeW=1;await sz('dvKeW');save();return}
  if(await ask('Eine Kerze anzünden? (5 Gold)',['Anzünden','Weitergehen'])!==0)return;
  if(S.gold<5)return sz('dvKeArm');
  S.gold-=5;sfx('ok');await szReihe('dvKe',['dvKe','dvKe2']);save();
}
async function dvApollonia(){
  const f=S.flags;if(f.dvGans)return sz('dvAp2');
  await sz('dvAp1');if(await ask('Die Gans segnen?',['Segnen','Lieber nicht'])!==0)return sz('dvApNein');
  f.dvGans=1;sfx('hit');await sz('dvApJa');save();
}
async function dvTilman(){const f=S.flags;if(!f.dvTil){f.dvTil=1;await sz('dvTi1');save();return}f.dvHut=1;await sz('dvTi2');save()}

/* ---------- Figuren und Dinge ---------- */
function dvEnts(a){
  const f=S.flags,m=S.map,w=hwWeg(),p=(id,x,y,o)=>a.push({id,x,y,...o}),s=k=>()=>sz(k),r=(id,k)=>()=>szReihe(id,k),n=t=>()=>Nar(t),
    breit=(id,x,y,b,o)=>{p(id,x,y,{...o,b});for(let i=1;i<b;i++)p(id+'_'+i,x+i,y,{spot:1,talk:o.talk})};
  if(m==='stadt'){
    p('dvtor',7,4,{spot:1,ortsname:'Domviertel',talk:s('dvTorT')});
    if(auAktiv())p('dvtorwache',6,4,{look:'wache',talk:s('dvZuAuf')})}
  if(m!=='domviertel')return;
  const nacht=nightA()>.2?1:0,kinder=!w&&dvTags();
  // Vor der Werkstatt
  p('dvwerk',13,4,{spot:1,ortsname:'Siegelwerkstatt',talk:s(w?'dvWsW':'dvWs')});
  if(!w){p('dvwache1',12,5,{look:'ritter',talk:r('dvWa',['dvWsZu','dvWsZu2'])});p('dvwache2',15,5,{look:'ritter',talk:r('dvWb',['dvWsZu','dvWsZu3'])})}
  p('dvkunigunde',14,5,{look:'dvkunigunde',talk:w?r('dvKuW',['dvKuW','dvKuW2']):r('dvKu',['dvKu1','dvKu2'])});
  breit('dvkerzen1',10,5,2,{prop:'dvkerzen',v:w&&!f.dvKerzeW?3:7,talk:dvKerze});breit('dvkerzen2',16,5,2,{prop:'dvkerzen',v:7,talk:dvKerze});
  p('dvfahne1',8,4,{prop:'fahne',talk:n('Die Fahne der Sonne. Darunter liegt ein Teppich aus Wachstropfen.')});p('dvfahne2',18,4,{prop:'fahne',talk:n('Die Fahne der Sonne. Eine Taube wohnt darauf.')});
  // Die Häuser
  p('dvt1',5,4,{spot:1,talk:n('Das Kerzenhaus. Hier werden am Tag vierhundert Kerzen gezogen. Die krummen sind für die Mönche.')});p('dvs1',6,4,{prop:'dvschild',v:0,talk:n('Ein Schild mit einer Kerze. Es ist selbst ein wenig geschmolzen.')});
  p('dvt2',22,4,{spot:1,talk:n('Die Pilgerherberge. An der Tür steht: „Belegt. Auch der Schrank.“')});p('dvs2',23,4,{prop:'dvschild',v:1,talk:n('Ein Schild mit einer Muschel. So finden Pilger ihr Bett, auch wenn sie nicht lesen können.')});
  // Der Garten
  p('dvbaum1',3,11,{prop:'stadtbaum',talk:n('Ein junger Baum. In den untersten Ästen hängt ein vergessener Ball.')});p('dvbaum2',8,12,{prop:'stadtbaum',talk:n('Ein junger Baum. Jemand hat daran gemessen, wie groß die Kinder sind. Die Namen fehlen.')});
  breit('dvbank',5,11,2,{prop:'ulbank',talk:dvBank});
  p('dvuhr',10,10,{prop:'dvuhr',talk:n('Eine große Sanduhr. Sie misst genau eine Stunde.')});
  p('dvmechthild',10,12,{look:'dvmechthild',talk:w?r('dvMeW',['dvMeW','dvMeW2']):()=>dvTags()?szReihe('dvMe',['dvMe1','dvMe2']):sz('dvMeN')});
  if(kinder){
    if(f.dvZettel||dvKann())p('dvwendelin',7,11,{look:dvNeu()?'dvwendelin2':'dvwendelin',talk:dvWendelin});
    p('dvemmeline',4,13,{look:'dvemmeline',talk:dvEmmeline});p('dvjakob',7,13,{look:'dvjakob',talk:r('dvJa',['dvJa1','dvJa2'])})}
  breit('dvschacht',4,15,2,{prop:'dvschacht',w:w,talk:dvSchacht});
  // Die Schlange der Pilger; nach dem Siegelfall weichen sie Kael aus
  p('dvlukas',18,9,{look:'dvlukas',talk:w?s('dvLuW'):r('dvLu',['dvLu1','dvLu2'])});
  const[u,t,q]=w?[[24,14],[25,12],[22,15]]:[[19,9],[20,9],[21,9]];
  p('dvursel',u[0],u[1],{look:'dvursel',talk:w?s('dvUrW'):r('dvUr',['dvUr1','dvUr2'])});p('dvtilman',t[0],t[1],{look:'dvtilman',talk:w?s('dvTiW'):dvTilman});
  p('dvapollonia',q[0],q[1],{look:'dvapollonia',talk:w?s('dvApW'):dvApollonia});p('dvgans',q[0]+1,q[1],{prop:'dvgans',lang:w,talk:w?s('dvApW'):s('dvGansT')});
  for(const[x,y]of[[9,6],[18,6],[11,14],[16,12]])p('dvl'+x+'_'+y,x,y,{prop:'gasslaterne',an:nacht,talk:n('Eine Laterne. Zwischen so vielen Kerzen kommt sie sich überflüssig vor.')});
}
{const alt=ents;ents=function(){const a=alt();if(hwFrei())dvEnts(a);return a}}
{const alt=onEnter;onEnter=async function(){
  if(hwFrei()&&S.map==='domviertel'){const f=S.flags,w=hwWeg();if(w?!f.dvW:!f.dv){f.dv=1;if(w)f.dvW=1;await sz(w?'dvAnW':'dvAn');save()}}
  return alt()}}

/* ---------- Ziele ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt(),f=S&&S.flags;if(!hwFrei()||!f.dv||f.endB&&!f.route)return s;
  const z=(t,id)=>s.push(auAktiv()?nz('dvz','Ein Zettel für später: Das Domviertel ist gerade geschlossen.'):nz('dvz',t,{map:'domviertel',id}));
  if(dvKann()){
    if(f.dvZettel){if(f.dvZettel===1&&!f.dvMorgen){if(dvNeu()&&dvTags())z('Ein Zettel für später: Sieh nach Wendelin. Er trägt jetzt sein Siegel.','dvwendelin');else z('Ein Zettel für später: Warte auf der Bank im Novizengarten bis zum Morgen.','dvbank')}}
    else if(!dvTags())z('Ein Zettel für später: Die Novizen schlafen. Warte auf der Bank im Garten, bis es hell wird.','dvbank');
    else if(!f.dvQ)z('Im Novizengarten des Domviertels schreibt ein Junge etwas auf.','dvwendelin');
    else if(f.dvQ===1)z('Ein Zettel für später: Frag Emmeline im Novizengarten, ob sie etwas vergessen hat.','dvemmeline');
    else z('Ein Zettel für später: Geh zurück zu Wendelin.','dvwendelin')}
  else if(hwWeg()&&!f.dvSpaet&&f.dvW){
    if(f.dvSuch===1)z('Ein Zettel für später: Sieh unter der Bank im Novizengarten nach.','dvbank');
    else z(f.dvZettel===1||f.dvSuch?'Ein Zettel für später: Bring Wendelin den Zettel zum Lichtschacht.':'Aus dem Lichtschacht im Domviertel pfeift jemand.','dvschacht')}
  return s}}

/* ---------- Abspann ---------- */
const DV_ABS={
 b1:{n:'Drei Töne',ton:'morgen',bg:['huegel'],p:[['haus',150,{w:40}]],f:[['dvwendelin',90,'idle',0,1.5]],t:['Wendelin fand das Haus am dritten Blumentopf. Bevor er klopfen konnte, pfiff drinnen jemand. Pfannkuchen war sehr dick geworden und lief ihn trotzdem um.','Wendelin knew the house by its third flowerpot. Before he could knock, someone inside whistled. Pancake had grown very fat and bowled him over all the same.']},
 b2:{n:'Drei Töne',ton:'abend',bg:['huegel'],p:[['burg',170]],f:[['dvwendelin',100,'idle',0,1.5]],t:['Wendelin ging von Dorf zu Dorf und pfiff vor jeder Tür drei Töne. Im neunten Dorf bellte ein Hund. Er heißt Pfannkuchen. Kael hat es in einem Brief erfahren.','Wendelin went from village to village and whistled three notes outside every door. In the ninth village, a dog barked. He is called Pancake. Kael found out in a letter.']}};
for(const k in DV_ABS)I18N_D[DV_ABS[k].t[0]]=DV_ABS[k].t[1];
{const alt=absTafeln;absTafeln=function(art){
  const T_=alt(art),f=S.flags;if(art==='licht'||!f.dvSpaet)return T_;
  const k=DV_ABS[f.dvZettel===2?'b2':'b1'];T_.splice(Math.max(0,T_.length-1),0,{...k,t:k.t[0]});return T_}}

/* ---------- Tagebuch ---------- */
TB.push({k:'dvz1',w:f=>f.dvZettel===1,n:'Ein Zettel für später',t:['Ein Novize hat mir einen Zettel gegeben. Er ist acht und hat Angst, etwas zu vergessen. Ich habe gesagt, das Licht nimmt uns nur das Heimweh. Den Zettel habe ich trotzdem behalten. Mir hat damals niemand einen aufgehoben. Glaube ich.'],r:'Er hat ihn wieder.'},
 {k:'dvz2',w:f=>f.dvZettel===2,n:'Ein Zettel für später',t:['Ein Novize hatte sich aufgeschrieben, was er nicht vergessen will. Ich habe den Zettel abgegeben. Es ist besser so. Er hat die ganze Zeit ein Wort aufgesagt. Ich habe nicht gefragt, welches.'],r:'Ich hätte fragen sollen.'},
 {k:'dvz3',w:f=>f.dvZettel===3,n:'Ein Zettel für später',t:['Unter einer Bank im Domviertel lag ein Zettel. Ein Junge hatte sich selbst geschrieben, wie sein Hund heißt. Ich frage mich, unter welcher Bank meiner liegt.']});

/* ---------- Englisch ---------- */
wrEN({
 'Domviertel':'Cathedral Quarter','Siegelwerkstatt':'Seal Workshop','Holunderpfeife':'Elderwood Whistle','Wendelin':'Wendelin','Emmeline':'Emmeline','Jakob':'Jakob','Schwester Mechthild':'Sister Mechthild','Schwester Kunigunde':'Sister Kunigunde','Bruder Lukas':'Brother Lukas','Ursel':'Ursel','Tilman':'Tilman','Apollonia':'Apollonia',
 'Der Weg zum Domviertel ist heute zu.':'The way to the Cathedral Quarter is closed today.',
 'Wie malt man das auf?':'How do you draw that?','Wie geht der Pfiff?':'How does the whistle go?','Tief, hoch, tief':'Low, high, low','Hoch, tief, ganz hoch':'High, low, really high','Dreimal gleich':'The same note three times',
 'Was tut Kael mit dem Zettel?':'What does Kael do with the note?','Den Zettel aufheben':'Keep the note','Den Zettel abgeben':'Hand the note in',
 'Auf der Bank warten?':'Wait on the bench?','Bis es hell wird':'Until it gets light','Bis morgen früh':'Until tomorrow morning','Aufstehen':'Get up',
 'Eine Kerze anzünden?':'Light a candle?','Eine Kerze anzünden? (5 Gold)':'Light a candle? (5 gold)','Anzünden':'Light one','Weitergehen':'Move on','Die Gans segnen?':'Bless the goose?','Segnen':'Bless him','Lieber nicht':'Better not',
 'Die Fahne der Sonne. Darunter liegt ein Teppich aus Wachstropfen.':'The banner of the Sun. Beneath it lies a carpet of wax drippings.','Die Fahne der Sonne. Eine Taube wohnt darauf.':'The banner of the Sun. A pigeon lives on top of it.',
 'Das Kerzenhaus. Hier werden am Tag vierhundert Kerzen gezogen. Die krummen sind für die Mönche.':'The Candle House. Four hundred candles are dipped here every day. The crooked ones go to the monks.','Ein Schild mit einer Kerze. Es ist selbst ein wenig geschmolzen.':'A sign with a candle on it. It has melted a little itself.',
 'Die Pilgerherberge. An der Tür steht: „Belegt. Auch der Schrank.“':'The pilgrims’ hostel. The door says: “Full. So is the closet.”','Ein Schild mit einer Muschel. So finden Pilger ihr Bett, auch wenn sie nicht lesen können.':'A sign with a shell on it. It’s how pilgrims find their beds, even if they can’t read.',
 'Ein junger Baum. In den untersten Ästen hängt ein vergessener Ball.':'A young tree. A forgotten ball is stuck in the lowest branches.','Ein junger Baum. Jemand hat daran gemessen, wie groß die Kinder sind. Die Namen fehlen.':'A young tree. Someone has marked the children’s heights on it. The names are missing.',
 'Eine große Sanduhr. Sie misst genau eine Stunde.':'A large hourglass. It measures exactly one hour.','Eine Laterne. Zwischen so vielen Kerzen kommt sie sich überflüssig vor.':'A lantern. Among so many candles, it feels unnecessary.',
 'Ein Zettel für später: Das Domviertel ist gerade geschlossen.':'A Note for Later: The Cathedral Quarter is closed right now.','Ein Zettel für später: Sieh nach Wendelin. Er trägt jetzt sein Siegel.':'A Note for Later: Check on Wendelin. He’s wearing his seal now.','Ein Zettel für später: Warte auf der Bank im Novizengarten bis zum Morgen.':'A Note for Later: Wait on the bench in the novices’ garden until morning.',
 'Ein Zettel für später: Die Novizen schlafen. Warte auf der Bank im Garten, bis es hell wird.':'A Note for Later: The novices are asleep. Wait on the bench in the garden until it gets light.','Im Novizengarten des Domviertels schreibt ein Junge etwas auf.':'In the novices’ garden in the Cathedral Quarter, a boy is writing something down.',
 'Ein Zettel für später: Frag Emmeline im Novizengarten, ob sie etwas vergessen hat.':'A Note for Later: Ask Emmeline in the novices’ garden whether she has forgotten anything.','Ein Zettel für später: Geh zurück zu Wendelin.':'A Note for Later: Go back to Wendelin.','Ein Zettel für später: Sieh unter der Bank im Novizengarten nach.':'A Note for Later: Look under the bench in the novices’ garden.',
 'Ein Zettel für später: Bring Wendelin den Zettel zum Lichtschacht.':'A Note for Later: Take the note to Wendelin at the light shaft.','Aus dem Lichtschacht im Domviertel pfeift jemand.':'Someone is whistling from the light shaft in the Cathedral Quarter.',
 'Drei Töne':'Three Notes','Ein Zettel für später':'A Note for Later',
 'Ein Novize hat mir einen Zettel gegeben. Er ist acht und hat Angst, etwas zu vergessen. Ich habe gesagt, das Licht nimmt uns nur das Heimweh. Den Zettel habe ich trotzdem behalten. Mir hat damals niemand einen aufgehoben. Glaube ich.':'A novice gave me a note. He’s eight, and he’s afraid of forgetting something. I told him the Light only takes away our homesickness. I kept the note anyway. Nobody kept one for me back then. I think.','Er hat ihn wieder.':'He has it back.',
 'Ein Novize hatte sich aufgeschrieben, was er nicht vergessen will. Ich habe den Zettel abgegeben. Es ist besser so. Er hat die ganze Zeit ein Wort aufgesagt. Ich habe nicht gefragt, welches.':'A novice had written down what he doesn’t want to forget. I handed the note in. It’s better this way. He kept reciting one word the whole time. I didn’t ask which.','Ich hätte fragen sollen.':'I should have asked.',
 'Unter einer Bank im Domviertel lag ein Zettel. Ein Junge hatte sich selbst geschrieben, wie sein Hund heißt. Ich frage mich, unter welcher Bank meiner liegt.':'There was a note under a bench in the Cathedral Quarter. A boy had written himself what his dog is called. I wonder which bench mine is under.'
});
