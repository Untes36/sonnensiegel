// Sunseal · Zweiter Durchgang „Mit offenen Augen“: Kael hat alles schon einmal geträumt und ahnt die Wahrheit von Anfang an
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (ganz am Ende, direkt vor start.js).
/* Wer die Wahrheit in einem Ende gesehen hat, wählt beim Neuen Spiel+ zwischen „Mit offenen Augen“ und „Wie beim ersten Mal“.
   S.augen=1 gilt für den ganzen Durchgang. Ohne S.augen ändert diese Datei nichts, alte Spielstände laufen also wie bisher.
   Was anders ist:
     OA_SATZ   neue Sätze in bekannten Szenen. Schlüssel ist der alte deutsche Satz, genau wie er in der Szene steht.
               v = davor, st = stattdessen, n = danach. Zeilen: [Sprecher ('' Erzähler, 'K' Kael), Deutsch, Englisch, Bedingung]
     OA_NAMEN  vor sechs Bossen kann Kael den Namen aus dem Traum sagen (Flag oaN_…, dazu ein Riss)
     OA_TB     Tagebucheinträge
     GP()      in js/kampf.js: Schatten sind deutlich besser zu verstehen
   Wird ein alter Satz in einer Szene geändert, muss sein Schlüssel hier mit. tests/offeneaugen-test.mjs meldet verwaiste Schlüssel. */
const OA_ENDEN=['wahrheit','urteil','wandel','hain','vergessen'];// in diesen Enden fällt das Siegel, und Kael sieht die Gesichter
const oaFrei=(M=meta())=>!!M.augenFrei||(M.ends||[]).some(e=>OA_ENDEN.includes(e));
// Hat Kael allen, die gestorben sind, ihren Namen gesagt? (Ilsa hat überlebt.)
const oaAlle=()=>['hirte','hauke','gunnar','bertold','koloss'].every(k=>S.flags['oaN_'+k]===1);

/* ---------- Neue Sätze in bekannten Szenen ---------- */
const OA_SATZ={
 /* Der Morgen des Aufbruchs */
 'Im 812. Jahr nach der Lichtweihe.':{v:[
  ['','Kael träumt.','Kael is dreaming.'],
  ['','Ein Hirte steht vor einem Stall. Er hat Angst, und er geht trotzdem nicht weg.','A shepherd stands in front of a barn. He is afraid, and still he does not step aside.'],
  ['','Ein Boot. Ein Berg. Eine Laterne im Moor. Ein Korb voller Kamille.','A boat. A mountain. A lantern on the moor. A basket full of chamomile.'],
  ['','Dann eine Höhle. Lyra steht darin, und hinter ihr weint jemand.','Then a cave. Lyra is standing in it, and behind her someone is crying.'],
  ['','Jedes Mal kommt eine Gestalt in goldenem Licht. Jedes Mal will Kael ihr Gesicht sehen. Und jedes Mal wacht {er|sie} kurz davor auf.','Every time, a figure comes in golden light. Every time, Kael tries to see its face. And every time, {he|she} wakes just before.']]},
 'Ich bin Kael, {Ritter|Ritterin} des Ordens. Ich habe geschworen, das Licht zu schützen. Was immer es kostet.':{st:[
  ['K','Ich bin Kael, {Ritter|Ritterin} des Ordens. Ich habe geschworen, das Licht zu schützen. Das sage ich mir jeden Morgen. Heute klingt es, als hätte ich es schon einmal bereut.','I am Kael, a knight of the Order. I have sworn to protect the Light. I tell myself that every morning. Today it sounds like something I have already regretted.']]},
 'Nox. Heute brechen wir auf. Bleib bei mir.':{n:[
  ['K','Du hast auch nicht geschlafen, oder? Du hast die ganze Nacht neben mir gesessen und die Tür angestarrt.','You didn’t sleep either, did you? You sat beside me all night, staring at the door.']]},
 'Dann soll {er|sie} gehen. Säubere mir das Land, Kael. Um den Rest kümmere ich mich.':{v:[
  ['','Kael kennt den nächsten Satz, noch bevor der König den Mund aufmacht.','Kael knows the next words before the King even opens his mouth.']]},
 'Mein Vater hat ein Siegel getragen? Du hast mir nur gesagt, dass er gefallen ist.':{st:[
  ['K','Mein Vater? In meinem Traum trug jemand einen roten Mantel. Du hast mir gesagt, mein Vater sei gefallen.','My father? In my dream, someone was wearing a red cloak. You told me my father fell in battle.']]},
 'Jetzt ist es wach. Es zeigt dir die wahre Gestalt der Verderbnis. Was es dir als Schatten zeigt, ist nicht mehr menschlich.':{n:[
  ['K','Und wenn es sich irrt?','And what if it’s wrong?'],
  ['Aurelian','Das hat mich noch nie jemand gefragt. ...Wie hast du geschlafen, Kael?','No one has ever asked me that before. ...How did you sleep, Kael?'],
  ['K','Gut.','Fine.']]},
 'Kael legt das Sonnensiegel an. Warmes Licht durchströmt {seine|ihre} Brust.':{n:[
  ['','Der Traum wird leiser. Falscher wird er nicht.','The dream grows quieter. It does not grow any less true.']]},
 'Kael! Vielleicht gibt es ein Heilmittel. Vielleicht können wir die Leute dort zurückholen.':{n:[
  ['K','Lyra, versprich mir etwas. Wenn ich irgendwann nicht mehr anhalte, stell dich mir in den Weg.','Lyra, promise me something. If there comes a time when I won’t stop, stand in my way.'],
  ['Lyra','Was meinst du damit?','What do you mean?'],
  ['K','Ich weiß es selbst nicht. Versprich es einfach.','I don’t know myself. Just promise.'],
  ['Lyra','...Versprochen.','...I promise.']]},
 'Das ist Brot. Frisch gebacken, mit Kümmel, so wie er es mag. Gebt es ihm, wenn Ihr ihn seht. Und sagt ihm, er soll heimkommen.':{n:[
  ['','Kümmel. Kael kennt den Geruch. Im Traum lag so ein Brot neben einem Brief im Staub.','Caraway. Kael knows that smell. In the dream, a loaf like this lay in the dust beside a letter.']]},

 /* Kapitel 1 */
 'Aurelian hat uns gewarnt. Sie ahmen Stimmen nach, um uns zu täuschen.':{st:[
  ['K','Es waren Worte, Lyra. Ich habe sie auch gehört.','They were words, Lyra. I heard them too.'],
  ['K','Aurelian sagt, sie ahmen Stimmen nach. Daran halte ich mich. Woran sonst?','Aurelian says they mimic voices. I’m holding on to that. What else is there?']]},
 'Beute. Mehr nicht.':{st:[
  ['K','Ich will nicht wissen, wem sie gehört haben. Ich glaube, ich weiß es.','I don’t want to know who they belonged to. I think I already do.']]},
 'Schatten brauchen kein Brot.':{st:[
  ['K','Mit Karren und Hühnern. Und mit Kindern, die sich im Schlaf an der Hand halten. ...Ich habe davon geträumt.','With carts and chickens. And with children who hold hands in their sleep. ...I dreamed about it.']]},
 'Sie haben es den Menschen gestohlen, bevor sie sie verschlungen haben.':{st:[
  ['K','Hinter den Häusern steht ein Stall. Jemand wird davor stehen.','There’s a barn behind the houses. Someone will be standing in front of it.'],
  ['Brann','Ich dachte, du warst noch nie hier.','Thought you’d never been here before.'],
  ['K','War ich auch nicht.','I haven’t.']]},
 'Ein Köder. Sie wollen, dass wir Mitleid haben.':{st:[
  ['K','Im Traum hatte ein Mädchen sie im Arm. ...Ein Köder. Es muss ein Köder sein.','In the dream, a girl was holding it. ...It’s bait. It has to be bait.']]},
 '...Sollen sie laufen. Der Hirte ist wichtiger.':{st:[
  ['K','Lauft. Lauft, so schnell ihr könnt. ...Das habe ich nicht gesagt, Brann.','Run. Run as fast as you can. ...I didn’t say that, Brann.']]},
 'Im Namen des Lichts: fahr zur Hölle, Dämon!':{st:[
  ['K','Im Namen des Lichts...','In the name of the Light...'],
  ['','Der Rest bleibt Kael im Hals stecken. {Er|Sie} hat diesen Satz schon einmal zu Ende gesprochen.','The rest sticks in Kael’s throat. {He|She} has finished that sentence once before.']]},
 '...Das Siegel flackert. Nur die Hitze des Kampfes.':{st:[
  ['K','So lag er im Traum da. Ganz genau so.','That’s how he lay there in the dream. Exactly like that.']]},
 'Ein Wolf verteidigt auch seine Beute.':{st:[
  ['K','Das hat er auch. Der Stall war leer. Er hat ihnen Zeit verschafft.','He was protecting them. The barn was empty. He was buying them time.'],
  ['Lyra','Woher weißt du das?','How do you know that?'],
  ['K','...Ich weiß gar nichts.','...I don’t know anything.']]},

 /* Kapitel 2 */
 'Du bist mein bestes Werkzeug. Das beste, das ich je hatte.':{n:[
  ['K','Das hast du schon einmal zu mir gesagt.','You’ve said that to me before.'],
  ['Aurelian','Nein, Kael. Das sage ich heute zum ersten Mal.','No, Kael. Today is the first time I have ever said it.']]},
 'Der König liest diese Berichte?':{v:[
  ['K','„Keine Überlebenden.“ Die Tinte ist längst trocken. Du hast das geschrieben, bevor ich zurück war.','“No survivors.” The ink has long dried. You wrote this before I came back.']]},
 'Säubere alle drei Gebiete: die Möwenbucht, den Bergpass und das Irrmoor. Danach der Nebelwald im Norden.':{n:[
  ['','Ein Boot, ein Berg, eine Laterne. Und zuletzt ein Korb voller Kamille. Kael nickt, damit {er|sie} nichts sagen muss.','A boat, a mountain, a lantern. And last of all, a basket full of chamomile. Kael nods so that {he|she} won’t have to speak.']]},
 'Weil sie sich nachts nicht verstecken müssen. Bei Tag tragen sie Menschengesichter. Das Siegel sieht durch sie hindurch.':{st:[
  ['K','Ja. Ganz anders. Von diesen hier habe ich noch nie geträumt.','Yes. Nothing like them. I’ve never dreamed about these ones.']]},
 'Ja. Das lernt jeder.':{n:[
  ['K','Es waren zweihundertzwölf, oder?','There were two hundred and twelve of them, weren’t there?',()=>!S.memo.includes('banner')],
  ['Brann','Das steht auf keinem Kreuz, {Kleiner|Kleine}. Wer hat dir das gesagt?','That’s not on any of the crosses, kid. Who told you that?',()=>!S.memo.includes('banner')],
  ['K','Niemand.','No one.',()=>!S.memo.includes('banner')]]},
 'Der Orden hat hier gegen die Seuche gekämpft, Brann. Ich glaube das. Ich muss das glauben.':{st:[
  ['K','Der Orden sagt, hier war eine Seuche. Ich wache jeden Morgen auf und weiß, dass es nicht stimmt. Und dann ziehe ich mich an und reite los.','The Order says there was a plague here. Every morning I wake up knowing it isn’t true. And then I get dressed and ride out.']]},
 'Tarek? Ist das dein Name? Ich kenne keinen Tarek.':{st:[
  ['K','Tarek. Du bist vom Apfelbaum gefallen. Oder ich. Ich weiß es nicht mehr.','Tarek. You fell out of the apple tree. Or I did. I can’t remember anymore.']]},
 'Jetzt fängt hier niemand mehr etwas. Die Schatten haben die Küste genommen.':{st:[
  ['K','Am Steg legt gerade ein Boot ab. Fragt mich nicht, woher ich das weiß.','There’s a boat casting off from the pier right now. Don’t ask me how I know.']]},
 'Das Licht lässt keinen entkommen.':{st:[
  ['K','Das letzte Boot. Im Traum stehe ich hier und sehe ihm nach.','The last boat. In the dream I stand here and watch it go.']]},
 'Nein. Das Siegel irrt nicht.':{st:[
  ['K','Hauke. Er hieß Hauke. Er hat freitags Fisch in die Burg gebracht.','Hauke. His name was Hauke. He used to bring fish to the castle on Fridays.']]},
 'Ein Riese aus Eis bewacht den Pass. Er muss fallen.':{st:[
  ['K','Ein Riese aus Eis. Im Traum hatte er Frost im Bart und hat mir den Weg gezeigt.','A giant made of ice. In the dream he had frost in his beard, and he showed me the way.']]},
 '...Der Wind. Nur der Wind in meinen Augen.':{st:[
  ['K','Es ist nicht der Wind. Diesmal sage ich nicht, dass es der Wind ist.','It’s not the wind. This time I won’t say it’s the wind.']]},
 'Das Licht im Moor. Damit lockt er Wanderer in den Tod.':{st:[
  ['K','Eine Laterne. Wer Wanderer in den Tod lockt, stellt sich nicht daneben und ruft nach ihnen.','A lantern. If you want to lure travelers to their deaths, you don’t stand beside it calling out to them.']]},
 'Ein Trugbild. Davon habe ich genug gesehen.':{st:[
  ['K','Ein alter Mann mit einer Laterne. Ich habe gewusst, was ich sehen würde. Und ich habe trotzdem zugeschlagen.','An old man with a lantern. I knew what I would see. And I struck him down anyway.']]},
 'Ein Schatten, der mit meinem Namen lockt. Widerlich.':{st:[
  ['K','Nicht hinsehen. Wenn ich hinsehe, fällt mir sein Name ein.','Don’t look. If I look, I’ll remember his name.']]},
 'Nur Zischen. Weiter.':{st:[
  ['K','Dass meine Augen krank sind. ...Nichts. Nur Zischen. Weiter.','That my eyes are sick. ...Nothing. Just hissing. Move on.']]},
 'Das ist Ketzerei.':{st:[
  ['K','Das ist Ketzerei. ...Sagt es bitte noch einmal.','That is heresy. ...Please, say it again.']]},
 'Ich sehe Schattenleder. Sonst nichts.':{st:[
  ['K','Die Schnur ist doppelt geknotet, oder? ...Ich sehe es nicht. Ich weiß es nur.','The lace has a double knot in it, doesn’t it? ...I can’t see it. I just know.']]},
 'Die Hexe hält sie gefangen. Umso mehr Grund, sie zu finden.':{st:[
  ['K','Ich weiß, Lyra. Genau davor habe ich Angst.','I know, Lyra. That’s exactly what I’m afraid of.']]},
 'Deine Gifte vergiften niemanden mehr, Hexe.':{st:[
  ['K','Was ist in dem Korb? Sag mir, was in dem Korb ist.','What’s in the basket? Tell me what’s in the basket.'],
  ['','Die Nebelhexe weicht zurück. Das hat sie noch kein Ritter gefragt.','The Mist Witch shrinks back. No knight has ever asked her that.']]},
 'Ein Trugbild. Sie will dich verwirren, Lyra.':{st:[
  ['K','Kamille. Im Traum war es auch Kamille.','Chamomile. In the dream it was chamomile, too.'],
  ['Lyra','Du hast davon geträumt? Und du bist trotzdem hergekommen?','You dreamed about this? And you came here anyway?']]},
 'Ich... kann nicht. Wenn ich es abnehme und du hast recht... was bin ich dann?':{st:[
  ['K','Ich kann nicht. Du hast recht, ich ahne es seit dem ersten Morgen. Aber solange ich es trage, war alles nur ein Traum. Und wenn ich es abnehme, was bin ich dann?','I can’t. You’re right, and I’ve suspected it since the very first morning. But as long as I wear it, it was all just a dream. And if I take it off, what does that make me?']]},
 'Das Siegel ist ein Geschenk des Lichts. Wer daran zweifelt, zweifelt am Licht.':{n:[
  ['Lyra','Das hast du auswendig gelernt. Deine Stimme zittert.','You learned that by heart. Your voice is shaking.']]},

 /* Kapitel 3 und 4 */
 'Lyra hat uns also verlassen. Bedauerlich. Zweifel ist die erste Stufe der Verderbnis.':{n:[
  ['K','Ich habe geträumt, dass du das sagst.','I dreamed that you would say that.'],
  ['Aurelian','Träume sind die zweite.','Dreams are the second.']]},
 'Da ist sie. Die Höhle.':{st:[
  ['K','Da ist sie. Die Höhle aus dem Traum.','There it is. The cave from the dream.']]},
 'Ein Koloss aus Ketten. Er kennt meinen Namen. Schattenzauber.':{st:[
  ['K','Er kennt meinen Namen. Und ich kenne seinen.','He knows my name. And I know his.']]},
 'Schattenzauber. Er will, dass ich zweifle.':{st:[
  ['K','Ansgar. An seinem Feuer durfte ich mich aufwärmen, wenn mir kalt war.','Ansgar. He used to let me warm up by his fire when I was cold.']]},
 'Dämonenfraß. Bleib wachsam.':{st:[
  ['K','Haferbrei. ...Jetzt kommt die Stelle, an der ich immer aufwache.','Porridge. ...This is the part where I always wake up.']]},
 'Tritt beiseite, Lyra. Hinter dir lauert die Brut.':{st:[
  ['K','Genau hier hast du gestanden. In jedem Traum.','This is where you were standing. In every dream.'],
  ['K','Geh beiseite, Lyra. Bitte. Ich weiß, wie es sonst ausgeht.','Step aside, Lyra. Please. I know how this ends if you don’t.']]},
 'Sie sprechen mit Kinderstimmen. Das ist ihre grausamste List.':{st:[
  ['K','Ich höre Kinder. Und ich stehe immer noch hier, mit der Klinge in der Hand.','I hear children. And I’m still standing here with a blade in my hand.']]},
 'Dann musst du erst an mir vorbei.':{n:[
  ['Lyra','Ich stelle mich dir in den Weg. Du hast mich darum gebeten, am ersten Tag.','I am standing in your way. You asked me to, on the very first day.']]},
 'Kael... nimm es ab. Sieh sie an. Nur einmal.':{n:[
  ['K','Dafür muss ich sie nicht ansehen. Ich weiß, wer sie sind.','I don’t need to look at them for that. I know who they are.']]},
 '{Er|Sie} hat nie genau genug hingesehen, um daran zu zweifeln.':{st:[
  ['','{Er|Sie} hat es geahnt, vom ersten Morgen an. Und {er|sie} hat sich jeden Tag aufs Neue entschieden, es für einen Traum zu halten.','{He|She} suspected it from the very first morning. And every single day, {he|she} chose to call it a dream.']]},
 'Das Licht irrt nicht.':{st:[
  ['K','Es war nur ein Traum.','It was only a dream.']]},
 'Kael tat, wofür {er|sie} gekommen war.':{n:[
  ['','Es kam genau so wie im Traum. Nur sah Kael diesmal das Gesicht der Gestalt im goldenen Licht. Es war {sein|ihr} eigenes.','It happened exactly as it had in the dream. Only this time, Kael saw the face of the figure in the golden light. It was {his|her} own.']]},
 'Warum höre ich dann immer noch ihre Stimmen?':{st:[
  ['K','Heute Nacht habe ich nichts geträumt. Zum ersten Mal.','Last night I didn’t dream at all. For the first time.']]},

 /* Das Siegel fällt */
 '...Kinder.':{st:[
  ['K','Mila. Tomek. Hanne.','Mila. Tomek. Hanne.'],
  ['','Am Boden der Höhle steht eine Pfütze. Darin sieht Kael endlich das Gesicht der Gestalt im goldenen Licht. Es ist {sein|ihr} eigenes.','There is a puddle on the cave floor. In it, Kael finally sees the face of the figure in the golden light. It is {his|her} own.']]},
 'Du... du wusstest es?':{st:[
  ['K','Du hast es auch gewusst.','You knew it, too.']]},
 'Du hast nie gefragt, {Kleiner|Kleine}. Sold ist Sold.':{n:[
  ['K','Ich habe nicht gefragt, weil ich die Antwort kannte.','I didn’t ask because I knew the answer.']]},
 'Kael... sieh dir deine Erinnerungen an. Alles, was du eingesteckt hast.':{v:[
  ['K','Ich habe es die ganze Zeit geahnt, Lyra. Von Anfang an.','I suspected it the whole time, Lyra. From the very beginning.'],
  ['Lyra','Das macht es nicht besser.','That doesn’t make it better.'],
  ['K','Nein. Es macht es schlimmer.','No. It makes it worse.']]},
 'Ich kann dir nicht verzeihen. Noch nicht. Aber du kannst tragen helfen.':{n:[
  ['K','Jorin. Hauke. Gunnar. Bertold. Ansgar. Ich habe ihre Namen gesagt, jedem ins Gesicht. Und dann habe ich zugeschlagen.','Jorin. Hauke. Gunnar. Bertold. Ansgar. I said their names, to each one’s face. And then I struck.',oaAlle],
  ['Lyra','Dann sag sie weiter. Jeden Tag. Damit fängst du an.','Then keep saying them. Every day. That’s where you start.',oaAlle],
  ['K','Ich kannte ihre Namen, Lyra. Aus dem Traum. Ich habe es niemandem gesagt.','I knew their names, Lyra. From the dream. I never told anyone.',()=>!oaAlle()],
  ['Lyra','Dann sag sie jetzt.','Then say them now.',()=>!oaAlle()],
  ['K','Jorin. Hauke. Gunnar. Bertold. Ansgar.','Jorin. Hauke. Gunnar. Bertold. Ansgar.',()=>!oaAlle()]]},

 /* Aurenhall */
 'Du hast mir gesagt, es zeigt die Wahrheit.':{n:[
  ['K','Am ersten Morgen hast du mich gefragt, wie ich geschlafen habe. Warum?','That first morning, you asked me how I had slept. Why?'],
  ['Aurelian','Dein Vater hatte denselben Blick, am Morgen seiner Weihe. Er hat auch „gut“ gesagt.','Your father had that same look on the morning of his consecration. He said “fine”, too.']]},
 'Sie haben mit Kinderstimmen gesprochen. Bis zuletzt.':{n:[
  ['K','Ich habe vorher gewusst, was ich dort finde. Und ich bin trotzdem gegangen.','I knew what I would find there. And I went anyway.'],
  ['Aurelian','Das nennt man Treue, Kael.','That is called loyalty, Kael.']]},
 'Wer bist du?':{w:()=>S.map==='dom',st:[
  ['K','Der rote Mantel. Ich habe von dir geträumt. Sag mir, dass ich mich irre.','The red cloak. I dreamed about you. Tell me I’m wrong.']]},
 'Zwanzig Jahre... und ich habe nie hingesehen. Du schon.':{n:[
  ['K','Ich habe hingesehen und trotzdem zugeschlagen. Sag mir nicht, dass das besser ist.','I did look, and I struck anyway. Don’t tell me that’s any better.']]},
 'Du bist meine Mutter. Und du willst, dass alle Lebenden zu Schatten werden.':{v:[
  ['K','Dieses Summen. Es war in jedem Traum. Ganz leise, hinter allem anderen.','That humming. It was in every dream. Very soft, behind everything else.']]},
 'Mein Licht... Du hast es nicht vergessen.':{n:[
  ['K','Die Träume. Waren die von dir?','The dreams. Did they come from you?'],
  ['Livia','Ich habe jede Nacht für dich gesummt. Mehr kam durch das Siegel nicht hindurch.','I hummed for you every night. It was all that could get through the seal.']]}
};
for(const k in OA_SATZ)for(const a of['v','st','n'])for(const r of OA_SATZ[k][a]||[])I18N_D[r[1]]=r[2];
const oaZeile=(sag,[w,t],o)=>sag(w==='K'?'Kael':w,t,w?o:{narr:1});
const oaSatz=t=>{const e=S&&S.augen&&typeof t==='string'&&Object.prototype.hasOwnProperty.call(OA_SATZ,t)&&OA_SATZ[t];return e&&(!e.w||e.w())?e:null};
{const alt=say;say=function(name,text,o={}){
  const e=oaSatz(text);if(!e)return alt(name,text,o);
  return(async()=>{
    const reihe=async(R,opt)=>{for(const r of R||[])if(!r[3]||r[3]())await oaZeile(alt,r,opt)};
    await reihe(e.v,{});if(e.st)await reihe(e.st,o);else await alt(name,text,o);await reihe(e.n,{})})()}}

/* ---------- Namen aus dem Traum: Frage vor den Kämpfen ---------- */
const OA_NAMEN={
 hirte:{map:'dorf',wer:'Schattenhirte',n:'Jorin',ja:[
  ['','Der Schattenhirte lässt den Stab sinken. Nur ein Stück.','The Shadow Shepherd lowers his staff. Only a little.'],
  ['*','Woher... woher kennt Ihr meinen Namen?','How... how do you know my name?']],
  riss:['Er hat auf seinen Namen gehört. Schatten haben keine Namen.','He answered to his name. Shadows don’t have names.']},
 hauke:{map:'bucht',wer:'Gezeitenfürst',n:'Hauke',ja:[
  ['','Der Gezeitenfürst sieht über die Schulter zum Boot, dann zu Kael.','The Lord of the Tides glances over his shoulder at the boat, then at Kael.'],
  ['*','Wenn du mich kennst, dann lass sie fahren. Nur das eine Boot.','If you know me, then let them go. Just this one boat.']],
  riss:['Er hat nicht für sich gebeten. Nur für das Boot.','He didn’t beg for himself. Only for the boat.']},
 gunnar:{map:'pass',wer:'Eisriese',n:'Gunnar',ja:[
  ['','Der Eisriese legt den Kopf schief. Schnee fällt von seinen Schultern.','The Ice Giant tilts his head. Snow slides from his shoulders.'],
  ['*','Kenn ich dich? Hab ich dich mal über den Pass gebracht?','Do I know you? Did I ever take you over the pass?']],
  riss:['Vielleicht hat er das. Ich weiß nicht, wen er alles hinübergebracht hat.','Maybe he did. I don’t know how many people he led across.']},
 bertold:{map:'moor',wer:'Moorwächter',n:'Bertold',ja:[
  ['','Der Moorwächter hebt die Laterne, um Kaels Gesicht zu sehen.','The Bog Warden raises his lantern to see Kael’s face.'],
  ['*','So hat mich lange keiner genannt. Hast du dich verlaufen, Kind?','No one’s called me that in a long time. Are you lost, child?']],
  riss:['Er hat gefragt, ob ich mich verlaufen habe. Ja. Das habe ich.','He asked if I was lost. Yes. I am.']},
 hexe:{map:'wald',wer:'Nebelhexe',n:'Ilsa',ja:[
  ['','Die Nebelhexe erstarrt. Dann stellt sie den Korb ganz langsam auf den Boden.','The Mist Witch freezes. Then, very slowly, she sets the basket down on the ground.'],
  ['*','Du weißt, wie ich heiße. Dann weißt du auch, dass ich niemandem etwas getan habe.','You know my name. Then you also know I never hurt anyone.']],
  riss:['Ja. Das weiß ich auch.','Yes. I know that, too.']},
 koloss:{map:'kerker',wer:'Kettenkoloss',n:'Ansgar',ja:[
  ['','Die Ketten hören auf zu klirren.','The chains stop rattling.'],
  ['*','Du bist es. Ich hab gewusst, dass du kommst. Mach die Kette auf, ja? Nur die eine.','It is you. I knew you’d come. Undo the chain, will you? Just the one.']],
  riss:['Nur die eine. Ich hätte nur die eine aufmachen müssen.','Just the one. All I had to do was undo the one.']}
};
const OA_FRAGE='Kael kennt den Namen. Aus dem Traum.';
Object.assign(I18N_D,{[OA_FRAGE]:'Kael knows the name. From the dream.','Es ist nur ein Traum':'It’s only a dream',
 'Kael schweigt. Es war nur ein Traum. Das sagt {er|sie} sich, bis die Klinge gezogen ist.':'Kael stays silent. It was only a dream. That is what {he|she} tells {himself|herself} until the blade is drawn.',
 'Das Siegel glüht auf. Wo eben noch ein Mensch hätte stehen können, ist wieder nur Schatten.':'The seal flares. Where a human being might have stood a moment ago, there is only shadow again.',
 'Niemand führt Kael die Hand. {Er|Sie} zieht die Klinge selbst.':'No one is guiding Kael’s hand. {He|She} draws the blade {himself|herself}.'});
for(const k in OA_NAMEN){const N=OA_NAMEN[k];for(const r of N.ja)I18N_D[r[1]]=r[2];I18N_D[`„${N.n}“`]=`“${N.n}”`;RISS_K['oa_'+k]=N.riss[0];I18N_D[N.riss[0]]=N.riss[1]}
async function oaName(k){
  const N=OA_NAMEN[k];
  const r=await ask(OA_FRAGE,[`„${N.n}“`,'Es ist nur ein Traum']);
  if(r!==0){S.flags['oaN_'+k]=2;return Nar('Kael schweigt. Es war nur ein Traum. Das sagt {er|sie} sich, bis die Klinge gezogen ist.')}
  S.flags['oaN_'+k]=1;await K(N.n+'?');
  for(const z of N.ja)await(z[0]?say(N.wer,z[1]):Nar(z[1]));
  await addRiss('oa_'+k);
  await Nar('Das Siegel glüht auf. Wo eben noch ein Mensch hätte stehen können, ist wieder nur Schatten.');
  await Nar('Niemand führt Kael die Hand. {Er|Sie} zieht die Klinge selbst.');
}
{const alt=battle;battle=async function(ids,o={}){
  const k=ids&&ids[0],N=S&&S.augen&&S.seal&&!S.tt&&!S.rb&&mode==='walk'&&o.boss&&Object.prototype.hasOwnProperty.call(OA_NAMEN,k)&&OA_NAMEN[k];
  if(N&&N.map===S.map&&!S.flags['oaN_'+k]&&!S.flags[k])await oaName(k);
  return alt(ids,o)}}

/* ---------- Tagebuch: Kael schreibt von Anfang an unruhig ---------- */
TB.unshift({k:'traum',w:f=>S.augen&&f.intro,n:'Der Traum',t:[
  'Ich habe heute Nacht einen ganzen Feldzug geträumt. Diesen Feldzug. In dem Traum hatten die Schatten Gesichter. Ich schreibe die Namen auf, bevor ich sie vergesse: Jorin. Hauke. Gunnar. Bertold. Ilsa. Ansgar. Ich kenne niemanden, der so heißt.'],
  r:'Doch. Jetzt kenne ich sie alle.'});
const OA_TB={
 aufbruch:['Aurelian hat mir das Sonnensiegel angelegt und gefragt, wie ich geschlafen habe. Ich habe gelogen. Das Siegel ist warm wie eine Hand, die einem den Mund zuhält.','Aurelian placed the Sun Seal on me and asked how I had slept. I lied. The seal is warm, like a hand held over your mouth.'],
 weidenau:['Der Hirte stand vor dem Stall, genau wie im Traum. Ich hätte umkehren können. Ich wusste, wie es ausgeht, und ich bin weitergegangen, Schritt für Schritt.','The shepherd stood in front of the barn, just like in the dream. I could have turned back. I knew how it would end, and I kept walking, step by step.'],
 grenze:['Hauke, Gunnar, Bertold. Drei Namen von meiner Liste. Ich streiche sie nicht durch. Ich sehe sie nur jeden Abend an.','Hauke, Gunnar, Bertold. Three names from my list. I don’t cross them out. I just look at them every evening.'],
 wald:['Lyra ist gegangen. Sie hat mich gefragt, warum ich trotzdem gekommen bin. Ich weiß, was die Antwort ist. Es ist leichter, böse zu träumen, als aufzuwachen.','Lyra is gone. She asked me why I came anyway. I know what the answer is. A bad dream is easier than waking up.'],
 koloss:['Ansgar. Auch er stand auf der Liste. Es sind keine Namen mehr übrig, nur noch die Höhle.','Ansgar. He was on the list, too. There are no names left now, only the cave.'],
 klamm:['Morgen die Höhle. Im Traum bin ich hier jedes Mal aufgewacht. Morgen wache ich nicht auf.','The cave tomorrow. In the dream, this was always where I woke up. Tomorrow I won’t wake up.']
};
for(const k in OA_TB)I18N_D[OA_TB[k][0]]=OA_TB[k][1];
Object.assign(I18N_D,{'Der Traum':'The Dream',[TB[0].t[0]]:'Last night I dreamed an entire campaign. This campaign. In the dream, the shadows had faces. I am writing the names down before I forget them: Jorin. Hauke. Gunnar. Bertold. Ilsa. Ansgar. I don’t know anyone by those names.',[TB[0].r]:'But I do. Now I know them all.'});
{const alt=tbText;tbText=function(e){
  if(!S.augen||e.k==='traum')return alt(e);
  if(OA_TB[e.k])return OA_TB[e.k][0];
  const s=S.tb[e.k];if(s.l>0||!e.t||e.t.length<3)return alt(e);
  S.tb[e.k]={...s,l:1};try{return alt(e)}finally{S.tb[e.k]=s}}}

/* ---------- Gespräche unterwegs ---------- */
for(const r of UW_REDEN)if(r.id==='worte'||r.id==='hirte'){const w=r.w;r.w=f=>!S.augen&&w(f)}
{const neu=[
 {id:'oaSchlaf',k:[1,1],w:f=>S.augen&&f.feld,z:[
  ['L','Du hast wieder im Schlaf geredet, Kael.','You were talking in your sleep again, Kael.'],
  ['K','Was habe ich gesagt?','What did I say?'],
  ['L','Namen. Lauter Namen, die ich nicht kenne.','Names. A lot of names I don’t know.']]},
 {id:'oaBrannTraum',k:[1,2],w:f=>S.augen&&f.dorf,z:[
  ['B','Du gehst hier herum, als wärst du schon mal da gewesen.','You walk around here like you’ve been here before.'],
  ['K','Und wenn ich es war?','And what if I have?'],
  ['B','Dann hättest du beim zweiten Mal zu Hause bleiben können.','Then you could’ve stayed home the second time.']]},
 {id:'oaHirte',k:[2,2],w:f=>S.augen&&f.hirte,z:[
  ['L','Du hast gewusst, dass er dort steht. Der Hirte. Vor dem Stall.','You knew he’d be standing there. The shepherd. In front of the barn.'],
  ['K','Ich habe es geträumt.','I dreamed it.'],
  ['L','Und wie ging der Traum aus?','And how did the dream end?'],
  ['K','Genauso.','The same way.']]},
 {id:'oaCassian',k:[2,3],w:f=>S.augen&&f.cassian&&c2n()>=1,z:[
  ['K','Cassian, träumst du manchmal von den Schatten?','Cassian, do you ever dream about the shadows?'],
  ['C','Nie. Feldherr Magnus sagt immer, wer treu ist, schläft gut.','Never. Lord Marshal Magnus always says the loyal sleep well.'],
  ['K','...Ja. Das habe ich auch gelernt.','...Yes. They taught me that, too.']]}
 ];
 for(const r of neu){for(const z of r.z)I18N_D[z[1]]=z[2];r.ids=[...new Set(r.z.map(z=>UW_WER[z[0]]))]}
 UW_REDEN.push(...neu)}

/* ---------- Auswahl beim Neuen Spiel+ ---------- */
let OA_WAHL=0;
{const alt=newState;newState=function(){const s=alt();if(OA_WAHL)s.augen=1;return s}}
async function oaFrage(){
  const d=el('card',gT('<h2>Wie beginnt es diesmal?</h2>')+`<p class="oat"></p>`),p=d.querySelector('.oat');
  const T=['Kael hat alles schon einmal geträumt und ahnt die Wahrheit. Bekannte Szenen haben neue Sätze.','Kael weiß von nichts. Die Geschichte läuft wie beim ersten Durchgang.'];
  const zeig=i=>{if(T[i])p.textContent=gT(T[i])};zeig(0);
  const r=await menu([{l:'Mit offenen Augen'},{l:'Wie beim ersten Mal'}],{host:d,cancel:false,move:zeig});
  d.remove();return r===0;
}
{const alt=startNG;startNG=async function(c,fem){
  OA_WAHL=oaFrei()&&await oaFrage()?1:0;
  // newState() läuft gleich zu Beginn. Danach darf die Wahl keinen anderen Spielstand mehr treffen.
  const p=alt(c,fem);OA_WAHL=0;return p}}
{const alt=endCard;endCard=async function(title,text,foot,id){
  const M=meta(),vor=oaFrei(M),neu=vor||OA_ENDEN.includes(id)||!!S.flags.zuSpaet;
  if(neu&&!M.augenFrei){M.augenFrei=1;saveMeta(M)}
  if(S.augen){S.flags.oaEnd=1;foot='Diesmal hat Kael es von Anfang an geahnt.'}
  else if(neu&&!vor)foot='Neu im Neuen Spiel+: „Mit offenen Augen“. Kael ahnt die Wahrheit von Anfang an.';
  return alt(title,text,foot,id)}}
ACH.push({id:'augen',n:'Mit offenen Augen',d:'Beende einen Durchgang, in dem Kael die Wahrheit von Anfang an ahnt.',t:()=>S.flags.oaEnd});
Object.assign(I18N_D,{'Wie beginnt es diesmal?':'How does it begin this time?','Mit offenen Augen':'With Open Eyes','Wie beim ersten Mal':'Like the First Time',
 'Kael hat alles schon einmal geträumt und ahnt die Wahrheit. Bekannte Szenen haben neue Sätze.':'Kael has dreamed it all before and suspects the truth. Familiar scenes have new lines.',
 'Kael weiß von nichts. Die Geschichte läuft wie beim ersten Durchgang.':'Kael knows nothing. The story plays out like it did the first time.',
 'Diesmal hat Kael es von Anfang an geahnt.':'This time, Kael suspected it from the very beginning.',
 'Neu im Neuen Spiel+: „Mit offenen Augen“. Kael ahnt die Wahrheit von Anfang an.':'New in New Game+: “With Open Eyes”. Kael suspects the truth from the very beginning.',
 'Beende einen Durchgang, in dem Kael die Wahrheit von Anfang an ahnt.':'Finish a playthrough in which Kael suspects the truth from the very beginning.'});
