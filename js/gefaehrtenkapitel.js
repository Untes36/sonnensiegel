// Sunseal · Eigene Kapitel für die Gefährten: Lyra, Brann, Cassian, Serana und Ivette
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach gefaehrtengegner.js, vor atempause.js).
/* Jedes Kapitel beginnt am Lagerfeuer, führt durch bestehende Orte, hat einen eigenen Boss und endet mit einer Entscheidung.
   S.flags.gk_<id>: 1, 2, 3 ... laufender Schritt, 9 = abgeschlossen.
   S.flags.gw_<id>: Entscheidung 1 (hinsehen) oder 2 (wegsehen). Sie taucht in der Nacht vor Aurenhall und im Abspann wieder auf.
   S.gkB: gewonnene Kämpfe beim letzten Start, damit nicht zwei Kapitel am selben Feuer beginnen.
   Lyra:    Ihre Mutter Almut lebt als Torfstecherin im Irrmoor. Durch das Siegel sieht Lyra nur einen Schatten. Der Name fällt erst später.
   Brann:   Vor zwölf Jahren sperrte er für dreißig Gold die Brücke bei Erlenbruch. Vierunddreißig Menschen kamen nicht hinüber.
   Cassian: Zwei seiner Soldaten verstecken drei „Schatten“ in der Mine. Der Profos will sie ohne Gericht hängen.
   Serana:  Mit acht Jahren zeigte sie dem Orden in Eschgrund elf Türen. Der Lohn war ein Silberstück.
   Ivette:  Das Novizensiegel nimmt Kindern das Heimweh. Im Archiv steht es in blauen Gläsern. */

const GK_IDS=['lyra','brann','cassian','serana','ivette'],GK_PAUSE=3,GK_FERTIG=9;
const gkN=id=>(S&&S.flags['gk_'+id])||0,gkW=id=>(S&&S.flags['gw_'+id])||0;
const gkSet=(id,n)=>{S.flags['gk_'+id]=n;save()};
const gkZeit=()=>!!S&&!S.tt&&!S.rb&&!!S.seal&&S.chap>=2&&!!S.flags.hirte&&!S.flags.route&&!S.flags.endB&&!S.flags.endA&&!S.flags.lichtWeg;
// Läuft das Kapitel gerade? Ohne den Gefährten ruht es.
const gkLaeuft=id=>gkZeit()&&has(id)&&gkN(id)>0&&gkN(id)<GK_FERTIG;
const GK_START={
  lyra:f=>S.chap===2&&f.bericht&&!f.hexe,
  brann:f=>f.kgrab,
  cassian:()=>S.chap===3&&((S.bond&&S.bond.cassian)||0)>=1,
  serana:f=>S.chap===3&&f.seranaVerz,
  ivette:f=>S.chap===3&&f.archiv};
const GK_NAME={lyra:'Das Lied auf dem Zettel',brann:'Der Mann an der Brücke',cassian:'Drei Unterschriften',serana:'Ein Silberstück',ivette:'Heimweh'};
Object.assign(RISS_K,{
  gklied:'Der Schatten kannte die zweite Strophe. Auf Lyras Zettel steht nur die erste.',
  gkbruecke:'Runhild trägt eine Marke des Ordens, darum blieb mein Siegel still. Ihre Geschichte passte trotzdem nicht zu dem, was ich gelernt habe.',
  gkeschgrund:'Elf Türen mit Wurzeln. In meinem Bericht hätten elf Schatten gestanden.',
  gkheimweh:'Vierzig Kinder haben nach jemandem gerufen. Jedes nach einem anderen Namen.'});

/* ---------- Belohnungen (Schmuck, bewusst nicht stärker als andere Funde) ---------- */
Object.assign(EQ,{
  gkliedband:{n:'Liedband',s:'r',who:FQ_ALLE,mag:4,spd:1},gkmuetze:{n:'Wollmütze',s:'r',who:FQ_ALLE,def:4,mag:1},
  gkerlenring:{n:'Erlenring',s:'r',who:FQ_ALLE,atk:2,def:4},gkbolzen:{n:'Bolzenamulett',s:'r',who:FQ_ALLE,atk:5,spd:1},
  gkoskar:{n:'Oskars Siegel',s:'r',who:FQ_ALLE,def:3,mag:3},gkprofos:{n:'Marke des Profos',s:'r',who:FQ_ALLE,atk:4,def:2},
  gkmuenze:{n:'Altes Silberstück',s:'r',who:FQ_ALLE,atk:1,spd:5},gkring:{n:'Balduins Siegelring',s:'r',who:FQ_ALLE,atk:3,mag:3},
  gkzimt:{n:'Zimtsäckchen',s:'r',who:FQ_ALLE,def:2,mag:4},gkglas:{n:'Blaues Glas',s:'r',who:FQ_ALLE,mag:6}});
for(const k of['gkliedband','gkmuetze','gkerlenring','gkbolzen','gkoskar','gkprofos','gkmuenze','gkring','gkzimt','gkglas'])RZ_NO.add(k);

/* ---------- Texte: Lyra ---------- */
szNeu({
 gkL1:[['','Lyra hält einen kleinen Zettel ans Feuer. Er ist braun und an den Rändern ausgefranst.','Lyra holds a small note up to the fire. It is brown and frayed at the edges.'],
  ['K','Der Zettel mit dem Lied?','The note with the song?'],
  ['Lyra','Ja. Ich habe ihn heute nass gemacht, aus Versehen. Und dann hat er gerochen. Nach Erde. Nach Rauch.','Yes. I got it wet today, by accident. And then it smelled. Of earth. Of smoke.'],
  ['Brann','Zeig mal. ... Das ist kein Papier. Das ist gepresster Torf mit Lumpen drin. Das machen sie nur im Irrmoor.','Let’s see. ... That’s not paper. That’s pressed peat with rags in it. They only make it in the Misty Bog.',rjHat('brann')],
  ['','Kael reibt den Rand zwischen den Fingern. Torf. Den gibt es nur im Irrmoor.','Kael rubs the edge between two fingers. Peat. You only find it in the Misty Bog.',rjOhne('brann')],
  ['Lyra','Ich habe immer gedacht, ich komme von nirgendwo. Und jetzt ist nirgendwo auf einmal einen Tagesmarsch entfernt.','I always thought I came from nowhere. And now nowhere is suddenly a day’s march away.'],
  ['K','Mutter Oda hat dich gefunden. Fragen wir sie.','Mother Oda found you. Let’s ask her.'],
  ['Lyra','Ich habe sie zweimal gefragt. Beide Male hat sie Tee gekocht.','I’ve asked her twice. Both times she made tea.']],
 gkL2:[['Lyra','Mutter Oda. Der Zettel ist aus Torf.','Mother Oda. The note is made of peat.'],
  ['','Oda greift nach dem Teekessel. Lyra stellt ihn weg.','Oda reaches for the kettle. Lyra moves it out of reach.'],
  ['Mutter Oda','Es war Dezember. Der Korb stand am Tor, und du hast nicht geweint. Das war das Erste, was mir auffiel.','It was December. The basket stood at the gate, and you weren’t crying. That was the first thing I noticed.'],
  ['Mutter Oda','Das Zweite war die Frau. Sie stand am Waldrand, barfuß im Schnee. Sie hat gewartet, bis ich den Korb hochhob. Dann hat sie sich umgedreht.','The second was the woman. She stood at the edge of the wood, barefoot in the snow. She waited until I lifted the basket. Then she turned away.'],
  ['Lyra','Du hast sie gesehen? Du hast mir gesagt, da war niemand!','You saw her? You told me nobody was there!'],
  ['Mutter Oda','Ihre Füße waren schwarz vom Torf. Der Orden hatte in dem Winter angefangen, im Moor zu suchen. Sie wusste, dass sie kein Kind verstecken kann.','Her feet were black with peat. That winter, the Order had begun searching the bog. She knew she couldn’t hide a child.'],
  ['Lyra','Warum hast du nie etwas gesagt?','Why did you never tell me?'],
  ['Mutter Oda','Weil du ein Siegel bekommen hast, mit sieben. Und ich hatte Angst davor, was du siehst, wenn du sie findest.','Because they gave you a seal when you were seven. And I was afraid of what you’d see if you found her.'],
  ['K','Was soll sie sehen? Wenn dort eine Frau lebt, sieht sie eine Frau.','What would she see? If a woman lives there, she’ll see a woman.'],
  ['','Mutter Oda sieht Kael lange an. Dann gießt sie doch Tee ein.','Mother Oda looks at Kael for a long time. Then she pours the tea after all.'],
  ['Mutter Oda','Geht nachts. Am Tag zeigt sich im Moor keiner. Im Osten gibt es einen alten Steg. Dort hört man manchmal jemanden singen.','Go at night. No one shows themselves in the bog by day. There’s an old jetty in the east. Sometimes you can hear someone singing there.']],
 gkL2b:[['Mutter Oda','Der alte Steg, im Osten des Moors. Geht nachts, und geht leise.','The old jetty, in the east of the bog. Go at night, and go quietly.']],
 gkLTag:[['','Ein alter Steg aus grauen Brettern. Jemand hat ihn vor Kurzem geflickt, mit frischem Holz und sauberen Knoten.','An old jetty of gray planks. Someone mended it recently, with fresh wood and neat knots.'],
  ['Lyra','Hier ist jemand. Aber nicht am Tag. Warten wir, bis es dunkel ist.','Someone is here. But not by day. Let’s wait until dark.']],
 gkL3:[['','Nebel liegt über dem Wasser. Irgendwo darin singt eine Stimme.','Mist lies on the water. Somewhere inside it, a voice is singing.'],
  ['Lyra','Das ist es. Kael, das ist mein Lied!','That’s it. Kael, that’s my song!'],
  ['','Lyra läuft los, bis das Wasser ihr an die Knie reicht. Die Stimme fängt wieder von vorn an.','Lyra runs until the water reaches her knees. The voice starts over from the beginning.'],
  ['K','Lyra, bleib stehen. Hör hin. Sie holt an derselben Stelle Luft.','Lyra, stop. Listen. It takes a breath in the very same place.'],
  ['','Dieselbe Pause. Dasselbe Zittern. Zweimal genau gleich. Und dann ein drittes Mal, von links.','The same pause. The same tremble. Twice, exactly alike. And then a third time, from the left.'],
  ['Lyra','Das ist gar niemand. Das ist nur eine Stimme.','That isn’t anyone. It’s only a voice.'],
  ['','Der Nebel öffnet einen Mund. Dann noch einen.','The mist opens a mouth. Then another.']],
 gkL4:[['','Das Echo zerfällt. Aus dem Nebel steigen hundert Stimmen auf: ein Lachen, ein Ruf nach einem Hund, ein Gutenachtgruß. Dann ist es still.','The Echo falls apart. A hundred voices rise out of the mist: a laugh, someone calling a dog, a good-night. Then it is quiet.'],
  ['Lyra','Es hat das Lied hier gehört. Oft genug, um es zu lernen.','It heard the song here. Often enough to learn it.'],
  ['','Auf dem Steg brennt ein kleines Licht. Daneben steht ein Korb. Und jemand summt, leise und ein bisschen falsch.','A small light burns on the jetty. Next to it stands a basket. And someone is humming, softly and a little off-key.'],
  ['','Ein Schatten. Er hat keine Augen, aber er hält den Kopf schief, als würde er Lyra ansehen.','A shadow. It has no eyes, but it tilts its head as if it were looking at Lyra.'],
  ['K','Hinter mich, Lyra. Der hier ist noch da.','Get behind me, Lyra. This one is still here.'],
  ['Lyra','Er greift nicht an.','It isn’t attacking.'],
  ['K','Er steht zwischen dir und dem Steg.','It’s standing between you and the jetty.'],
  ['Lyra','Nein. Er steht auf dem Steg und wartet. Kael, ich möchte da hingehen. Bitte.','No. It’s standing on the jetty, waiting. Kael, I want to go over there. Please.']],
 gkLa:[['K','Drei Schritte. Ich bin direkt hinter dir.','Three steps. I’ll be right behind you.'],
  ['','Lyra geht auf den Steg. Der Schatten hebt eine Hand und legt sie ihr an die Wange. Lyra hält ganz still.','Lyra walks out onto the jetty. The shadow lifts a hand and lays it against her cheek. Lyra stands perfectly still.'],
  ['Lyra','Sie sind warm. Kael, die Hände sind warm. Sie riechen nach Torf.','They’re warm. Kael, its hands are warm. They smell of peat.'],
  ['','Der Schatten singt das Lied bis zum Ende. Und dann singt er weiter.','The shadow sings the song to its end. And then it goes on singing.'],
  ['Lyra','Auf dem Zettel ist nur eine Strophe.','There’s only one verse on the note.'],
  ['','Es gibt eine zweite. Sie handelt von einem Tor, von Schnee und von jemandem, der morgen wiederkommt.','There is a second. It tells of a gate, of snow, and of someone who will come back tomorrow.'],
  ['','Dann bläst der Schatten das Licht aus. Als Kaels Augen sich an das Dunkel gewöhnt haben, ist der Steg leer.','Then the shadow blows out the light. By the time Kael’s eyes adjust to the dark, the jetty is empty.'],
  ['K','Was schreiben wir in den Bericht?','What do we put in the report?'],
  ['Lyra','Dass wir ein Echo erlegt haben. Das ist die Wahrheit.','That we slew an echo. That’s the truth.'],
  ['K','Und der Rest?','And the rest?'],
  ['Lyra','Der Rest gehört mir.','The rest is mine.']],
 gkLb:[['K','Schatten nehmen sich, was du dir wünschst. Genau das haben sie uns beigebracht.','Shadows take the shape of what you wish for. That’s exactly what they taught us.'],
  ['','Kael {zieht das Schwert|hebt die Sense} und tritt auf den Steg. Der Schatten weicht nicht aus. Er stellt nur den Korb ab, ganz vorsichtig.','Kael {draws the sword|raises the scythe} and steps onto the jetty. The shadow doesn’t dodge. It only sets down the basket, very carefully.'],
  ['','Dann geht er rückwärts ins Wasser, Schritt für Schritt, bis der Nebel ihn verdeckt. Bis zuletzt hält er den Kopf schief.','Then it walks backward into the water, step by step, until the mist covers it. To the very end it keeps its head tilted.'],
  ['K','Er ist fort. Bist du verletzt?','It’s gone. Are you hurt?'],
  ['','Lyra antwortet nicht. Sie kniet vor dem Korb.','Lyra doesn’t answer. She is kneeling by the basket.'],
  ['','Darin liegen Kindermützen aus Wolle. Die oberste ist winzig. Jede weitere ist ein Stück größer, eine für jeden Winter.','Inside are children’s woolen caps. The one on top is tiny. Each one after it is a little larger, one for every winter.'],
  ['','Lyra setzt die letzte auf. Sie passt.','Lyra puts on the last one. It fits.'],
  ['Lyra','Lass uns gehen, Kael. Sag jetzt bitte nichts.','Let’s go, Kael. Please don’t say anything now.']],
 gkL5a:[['','Mutter Oda sieht Lyra ins Gesicht und stellt den Teekessel weg.','Mother Oda looks at Lyra’s face and puts the kettle away.'],
  ['Lyra','Sie hat eine zweite Strophe. Hast du das gewusst?','There’s a second verse. Did you know that?'],
  ['Mutter Oda','Ich habe sie nur einmal gehört. Durch das geschlossene Tor.','I only heard it once. Through the closed gate.'],
  ['K','Es war ein Schatten, Mutter Oda. Einer, der singen konnte.','It was a shadow, Mother Oda. One that could sing.'],
  ['Mutter Oda','Wenn Ihr meint, Ritter.','If you say so, sir knight.'],
  ['','Sie wartet, bis Kael die Tasse hebt. Dann beugt sie sich zu Lyra.','She waits until Kael raises the cup. Then she leans toward Lyra.'],
  ['Mutter Oda','Sie heißt Almut. Mehr weiß ich nicht. Aber das wollte ich dir zwanzig Jahre lang sagen.','Her name is Almut. That’s all I know. But I’ve wanted to tell you for twenty years.'],
  ['','Lyra bindet sich ein blaues Band ums Handgelenk. Es war um den Zettel gewickelt, von Anfang an.','Lyra ties a blue ribbon around her wrist. It had been wrapped around the note from the very start.']],
 gkL5b:[['Mutter Oda','Habt ihr jemanden gefunden?','Did you find anyone?'],
  ['Lyra','Nein. Die Hütte war leer. Schon lange.','No. The hut was empty. It has been for a long time.'],
  ['','Lyra hat die Wollmütze in der Hand. Mutter Oda sieht sie an, dann den Korb, dann Kael.','Lyra is holding the woolen cap. Mother Oda looks at it, then at the basket, then at Kael.'],
  ['Mutter Oda','Ach, Kind.','Oh, child.'],
  ['K','Es war nur ein Schatten. Ich habe ihn vertrieben.','It was only a shadow. I drove it off.'],
  ['Mutter Oda','Ja. Das dachte ich mir.','Yes. I thought as much.'],
  ['','Lyra gibt Kael die Mütze. „Behalt du sie“, sagt sie. „Mir ist sie zu warm.“','Lyra hands Kael the cap. “You keep it,” she says. “It’s too warm for me.”']],
 gkLend1:[['Lyra','Almut. Meine Mutter heißt Almut. Ich kann jetzt hingehen und sie ansehen, Kael.','Almut. My mother’s name is Almut. I can go to her now and look at her, Kael.'],
  ['K','Du hast sie schon einmal gesehen.','You’ve seen her once before.'],
  ['Lyra','Nein. Ich habe ihre Hand gespürt. Das war mehr, als das Siegel mir lassen wollte.','No. I felt her hand. That was more than the seal wanted me to have.']],
 gkLend2:[['Lyra','Der Schatten auf dem Steg. Du weißt jetzt, wer das war.','The shadow on the jetty. You know now who that was.'],
  ['K','Deine Mutter.','Your mother.'],
  ['Lyra','Sie hat mir zwanzig Mützen gestrickt. Und du hast {ein Schwert gezogen|eine Sense gehoben}. Und ich habe danebengestanden.','She knitted me twenty caps. And you {drew a sword|raised a scythe}. And I stood there and watched.']]
});

/* ---------- Texte: Brann ---------- */
szNeu({
 gkB1:[['','Etwas pfeift durch die Luft. Zwei Handbreit neben Branns Kopf steckt ein Bolzen im Baum.','Something whistles through the air. Two hands from Brann’s head, a crossbow bolt is buried in the tree.'],
  ['K','Runter! Wo ist der Schütze?','Get down! Where’s the shooter?'],
  ['Brann','Lang weg. Wer so schießt, trifft auch. Der wollte nicht.','Long gone. Anyone who shoots like that hits what they aim at. They didn’t want to.'],
  ['','Am Bolzen hängt ein Lederbeutel. Brann schüttet ihn aus. Dreißig Goldstücke, sauber gezählt.','A leather purse hangs from the bolt. Brann tips it out. Thirty gold coins, neatly counted.'],
  ['K','Jemand schießt auf dich und bezahlt dich dafür?','Someone shoots at you and pays you for it?'],
  ['','Brann lacht nicht. Er legt die Münzen zurück, eine nach der anderen.','Brann doesn’t laugh. He puts the coins back, one after another.'],
  ['Brann','Dreißig Gold. So viel hab ich mal gekriegt, damit ich einen Abend auf einer Brücke stehe. Bei Erlenbruch. Zwölf Jahre her.','Thirty gold. That’s what I once got for standing on a bridge for an evening. At Erlenbruch. Twelve years back.'],
  ['K','Und was war auf der anderen Seite?','And what was on the other side?'],
  ['Brann','Leute, die rüberwollten.','People who wanted to cross.'],
  ['','Mehr sagt er an diesem Abend nicht.','He says no more that night.'],
  ['Brann','In Aurenhall kriegt man jeden Schützen für Geld. Da fragen wir.','In Aurenhall you can buy any marksman you like. That’s where we ask.']],
 gkB2:[['','Zwischen Bekanntmachungen hängt ein Blatt, das niemand gestempelt hat. „Gesucht: Brann aus Kessel. Lebend. Nur lebend.“','Among the proclamations hangs a sheet nobody has stamped. “Wanted: Brann of Kessel. Alive. Only alive.”'],
  ['Brann','„Nur lebend“ steht auf keinem Steckbrief. Das kostet extra.','No bounty ever says “only alive”. That costs extra.'],
  ['K','Es ist eine Drohung.','It’s a threat.'],
  ['Brann','Nee. Das ist eine Einladung.','Nah. It’s an invitation.'],
  ['','Unter dem Namen ist eine Brücke gezeichnet. Dahinter ein Berg mit zwei Spitzen, und daneben ein Kreuz.','Beneath the name is a drawing of a bridge. Behind it, a mountain with two peaks, and next to that a cross.'],
  ['Brann','Der Bergpass. Im Südwesten, wo keiner langgeht.','The Mountain Pass. In the southwest, where nobody ever walks.']],
 gkB3:[['','Kleine Kreuze stehen im Schnee, jedes so hoch wie eine Hand. Sie sind geschnitzt, geölt und in drei Reihen gesteckt.','Small crosses stand in the snow, each as tall as a hand. They have been carved, oiled and set in three rows.'],
  ['K','Vierunddreißig. Und auf jedem ein Name.','Thirty-four. And a name on every one.'],
  ['','Ein Stück daneben steht ein fünfunddreißigstes. Auf dem steht „Brann“.','A little way off stands a thirty-fifth. That one says “Brann”.'],
  ['Brann','Der Orden kam von Westen. Erlenbruch wollte nach Osten, über die Brücke. Der Hauptmann hat gesagt, da sind Diebe dabei. Haltet sie eine Stunde auf.','The Order came from the west. Erlenbruch ran east, for the bridge. The captain said there were thieves among them. Hold them for an hour.'],
  ['Brann','Ich war der Vorderste. Ich bin breit. Hinter mir kommt keiner vorbei.','I was the one in front. I’m wide. Nobody gets past me.'],
  ['K','Du konntest nicht wissen, was kommt.','You couldn’t have known what was coming.'],
  ['Brann','Ich konnte hören, was kommt.','I could hear what was coming.'],
  ['','Hinter den Felsen knirscht Schnee. Drei Gestalten treten hervor, mit Stricken und Knüppeln.','Snow crunches behind the rocks. Three figures step out with ropes and clubs.'],
  ['Kopfgeldjäger','Der Große da. Lebend, hat sie gesagt. Von den Beinen war nicht die Rede.','The big one. Alive, she said. She didn’t mention his legs.']],
 gkB3b:[['K','Wer hat euch bezahlt? Wo ist sie?','Who paid you? Where is she?'],
  ['Kopfgeldjäger','Runhild! Sie wartet in Möwenbucht, vorn auf dem kleinen Steg. Sie hat gesagt, er kommt sowieso!','Runhild! She’s waiting in Gull Bay, out on the small pier. She said he’d come anyway!'],
  ['Brann','Tja. Da kennt sie mich gut.','Well. She knows me, all right.']],
 gkB4:[['','Eine Frau steht am Ende des Stegs, die Armbrust auf der Schulter. An ihrem Gürtel hängt eine Marke des Ordens. Hinter ihr ist nur Wasser.','A woman stands at the end of the pier, her crossbow on her shoulder. A badge of the Order hangs from her belt. Behind her is nothing but water.'],
  ['Runhild','Schmal hier. Rechts Wasser, links Wasser. Kommt Euch das bekannt vor?','Narrow here. Water to the right, water to the left. Does that seem familiar?'],
  ['Brann','Wie alt warst du?','How old were you?'],
  ['Runhild','Elf. Ich stand so nah vor Euch, dass ich Euren Gürtel zählen konnte. Sieben Löcher. Meine Mutter hat Euch Geld angeboten.','Eleven. I stood so close I could count the holes in your belt. Seven. My mother offered you money.'],
  ['Brann','Zwölf Kupfer und einen Ring.','Twelve coppers and a ring.'],
  ['Runhild','Ihr wisst es noch.','You remember.'],
  ['Brann','Jeden Abend.','Every night.'],
  ['K','In Erlenbruch waren Schatten. Der Orden hat sie gereinigt.','There were shadows in Erlenbruch. The Order cleansed them.'],
  ['Runhild','Ich trage Eure Marke, Siegelträger, darum lasst Ihr mich ausreden. Damals trug ich keine. Seht mich an. Was hättet Ihr gesehen?','I wear your badge, seal bearer, so you let me finish my sentences. Back then I had none. Look at me. What would you have seen?'],
  ['','Kael sagt nichts.','Kael says nothing.'],
  ['Runhild','Heute stehe ich auf der Brücke. Kommt vorbei, wenn Ihr könnt!','Today I’m the one on the bridge. Get past me if you can!']],
 gkB5:[['','Runhild sitzt auf den Brettern. Die Armbrust liegt im Wasser. Sie zieht ein gefaltetes Blatt aus dem Stiefel.','Runhild sits on the planks. Her crossbow is in the water. She pulls a folded sheet from her boot.'],
  ['Runhild','Ich wollte Euch nie töten. Dann wäre es ja vorbei. Ich will, dass es irgendwo steht.','I never wanted to kill you. Then it would just be over. I want it written down somewhere.'],
  ['','„Ich, Brann, stand auf der Brücke. Ich habe gewusst, warum sie rannten.“ Darunter ist Platz für einen Namen.','“I, Brann, stood on the bridge. I knew why they were running.” Below it there is room for a name.'],
  ['Brann','Damit hängt mich jeder Richter, der es lesen will.','Any judge who cares to read that will hang me.'],
  ['Runhild','Es will nur keiner lesen.','Only none of them will care to.'],
  ['','Brann sieht zu Kael. Das Blatt zittert ein bisschen. Vielleicht ist es der Wind.','Brann looks at Kael. The sheet trembles a little. Perhaps it’s the wind.']],
 gkBa:[['K','Unterschreib, Brann.','Sign it, Brann.'],
  ['','Brann schreibt langsam. Er hat es spät gelernt. Das zweite N gerät zu groß.','Brann writes slowly. He learned late in life. The second N comes out too big.'],
  ['Runhild','Und jetzt hört Ihr zu. Alma. Gerold. Der kleine Gerold. Jorunn. Meine Mutter, sie hieß Bente.','And now you listen. Alma. Gerold. Little Gerold. Jorunn. My mother, her name was Bente.'],
  ['','Es dauert lange. Brann nimmt den Helm ab und setzt ihn nicht wieder auf, bis sie fertig ist.','It takes a long time. Brann takes off his helmet and doesn’t put it back on until she has finished.'],
  ['Brann','Danke.','Thank you.'],
  ['Runhild','Sagt das nicht. Ich hasse Euch noch.','Don’t say that. I still hate you.'],
  ['Brann','Ja. Danke trotzdem.','Yeah. Thank you all the same.']],
 gkBb:[['K','Gib mir das Blatt. Der Orden hat Erlenbruch gereinigt. Dafür muss niemand unterschreiben.','Give me the sheet. The Order cleansed Erlenbruch. Nobody needs to sign for that.'],
  ['','Kael hält es in Runhilds Laterne. Es brennt schnell.','Kael holds it to Runhild’s lantern. It burns quickly.'],
  ['','Runhild sieht zu, bis nichts mehr übrig ist. Dann sagt sie vierunddreißig Namen auf, ohne eine Pause. Sie braucht kein Blatt.','Runhild watches until there is nothing left. Then she recites thirty-four names without a pause. She doesn’t need a sheet.'],
  ['Runhild','Vierunddreißig. Jetzt habt Ihr sie auch.','Thirty-four. Now you have them, too.'],
  ['','Sie geht an Brann vorbei. Er macht Platz.','She walks past Brann. He steps aside.'],
  ['K','Es war ein Befehl, Brann. Du hast nur eine Brücke bewacht.','It was an order, Brann. All you did was guard a bridge.'],
  ['Brann','Genau so hab ich’s mir damals auch erklärt.','That’s just how I explained it to myself back then.']],
 gkB6:[['Brann','Der Beutel muss noch weg. Zum Pass. Ich trag ihn nicht länger mit mir rum.','Still got to get rid of that purse. Up at the pass. I’m not carrying it around any longer.']],
 gkB7a:[['','Die Kreuze stehen noch da. Auf dem fünfunddreißigsten hat jemand den Namen abgeschliffen. Das Holz ist frisch.','The crosses are still there. Someone has sanded the name off the thirty-fifth. The wood is fresh.'],
  ['Brann','Sie war hier.','She’s been here.'],
  ['K','Hat sie dir verziehen?','Has she forgiven you?'],
  ['Brann','Nee. Sie hat nur Platz gemacht. Damit ich noch was draufschreiben kann.','Nah. She just made room. So I can still put something on it.'],
  ['','Er vergräbt den Beutel in der Mitte. In dem Loch liegt schon etwas: ein schmaler Ring aus Erlenholz.','He buries the purse in the middle. There is already something in the hole: a thin ring of alder wood.'],
  ['Brann','Der Ring von der Bente. Den hab ich damals nicht genommen. Jetzt soll ich wohl.','Bente’s ring. I wouldn’t take it back then. Guess I’m supposed to now.']],
 gkB7b:[['','Die Kreuze stehen noch da. Brann bleibt vor der ersten Reihe stehen und bewegt die Lippen.','The crosses are still there. Brann stops in front of the first row and moves his lips.'],
  ['Brann','Alma. Gerold. Und dann... Ich krieg sie nicht mehr zusammen, {Kleiner|Kleine}. Es stand ja alles auf dem Blatt.','Alma. Gerold. And then... I can’t get them back together, kid. It was all on that sheet.'],
  ['K','Die Namen stehen auf den Kreuzen.','The names are on the crosses.'],
  ['Brann','Ja. Bis es taut.','Yeah. Until it thaws.'],
  ['','Er lässt den Beutel liegen. Auf dem Rückweg dreht er den Bolzen in der Hand, bis er die Spitze abbricht.','He leaves the purse behind. On the way back he turns the bolt over in his hand until he snaps off the tip.'],
  ['Brann','Hier. Trag du den. Mir pfeift er noch im Ohr.','Here. You wear it. I can still hear it whistle.']]
});

/* ---------- Texte: Cassian ---------- */
szNeu({
 gkC1:[['','Ein Meldereiter hat einen Brief gebracht. Cassian liest ihn dreimal.','A courier has brought a letter. Cassian reads it three times.'],
  ['Cassian','Lennart und Oskar sind fort. Aus meiner alten Kompanie. Fahnenflucht, schreibt Feldherr Magnus.','Lennart and Oskar are gone. From my old company. Desertion, writes Lord Marshal Magnus.'],
  ['K','Kennst du sie gut?','Do you know them well?'],
  ['Cassian','Oskar hat mir gezeigt, wie man bei Regen Feuer macht. Lennart kann nicht lügen. Er wird dabei rot bis an die Ohren.','Oskar taught me how to light a fire in the rain. Lennart can’t lie. He goes red to the tips of his ears.'],
  ['Cassian','Ein Profos ist unterwegs. Aber das Gesetz ist eindeutig: Auf Fahnenflucht folgt ein Gericht. Drei Offiziere, drei Unterschriften. Vorher darf niemand sie anrühren.','A provost is on his way. But the law is clear: desertion means a trial. Three officers, three signatures. Until then, no one may lay a hand on them.'],
  ['K','Und du willst dafür sorgen, dass er sich daran hält.','And you want to make sure he sticks to that.'],
  ['Cassian','Er wird sich daran halten. Es ist das Gesetz. Ich möchte nur zuerst dort sein. Meine Reiterin Jutta hat ihre Spur am Grenzweg verloren.','He will. It is the law. I would only like to be there first. My rider Jutta lost their trail on the Border Road.']],
 gkC2:[['Reiterin Jutta','Hauptmann. Ich habe sie verloren, gleich hier. Ich melde es, wie es ist.','Captain. I lost them, right here. I’m reporting it as it is.'],
  ['Cassian','Was habt Ihr gefunden, Jutta?','What did you find, Jutta?'],
  ['Reiterin Jutta','Sie haben im Dorf Brot gekauft. Für fünf. Zwei Männer, Hauptmann. Und Milch.','They bought bread in the village. For five. Two men, Captain. And milk.'],
  ['K','Vielleicht haben sie Hunger.','Maybe they’re hungry.'],
  ['Reiterin Jutta','Und aus dem Schuppen vor der alten Mine fehlen zwei Lampen. Der Profos hat mich dasselbe gefragt. Ich musste ihm antworten.','And two lamps are missing from the shed by the old mine. The provost asked me the same thing. I had to answer him.'],
  ['Cassian','Natürlich musstet Ihr das. Wie lange ist das her?','Of course you did. How long ago was that?'],
  ['Reiterin Jutta','Lange genug, dass er schon Stricke gekauft hat. Fünf Stück.','Long enough for him to have bought rope. Five lengths.']],
 gkC2b:[['Reiterin Jutta','Die alte Mine, ganz im Norden. Beeilt Euch, Hauptmann.','The old mine, at the far north end. Hurry, Captain.']],
 gkC3:[['','Hinten im Stollen brennt eine Lampe. Zwei Männer ohne Wappenrock springen auf. Hinter ihnen bewegt sich etwas Dunkles.','A lamp burns at the far end of the tunnel. Two men without tabards jump to their feet. Something dark moves behind them.'],
  ['Lennart','Hauptmann! Wir sind... Hier ist sonst niemand. Nur wir.','Captain! We’re... There’s no one else here. Just us.'],
  ['','Lennart wird rot bis an die Ohren.','Lennart goes red to the tips of his ears.'],
  ['K','Hinter euch. Drei Schatten, zwei davon klein. Weg da!','Behind you. Three shadows, two of them small. Get away from there!'],
  ['','Die beiden rühren sich nicht. Oskar breitet sogar die Arme aus.','Neither of them moves. Oskar even spreads his arms.'],
  ['Oskar','Bei allem Respekt, nein.','With all due respect, no.'],
  ['Cassian','Oskar. Ihr stellt Euch vor Schatten?','Oskar. You’re shielding shadows?'],
  ['Oskar','Lennart hat beim Fluss sein Siegel verloren. Er kam zurück und war weiß wie Kreide. Er sagte, da sitzt eine Frau mit zwei Kindern im Schilf, und wir sollen sie erschlagen.','Lennart lost his seal at the river. He came back white as chalk. He said there’s a woman with two children in the reeds, and we’re supposed to kill them.'],
  ['Lennart','Ich kann nicht lügen, Hauptmann. Das wisst Ihr doch.','I can’t lie, Captain. You know that.'],
  ['Cassian','Das weiß ich.','I know that.'],
  ['','Der kleinste Schatten hält sich an Oskars Hosenbein fest. Er hustet.','The smallest shadow is holding on to Oskar’s trouser leg. It coughs.'],
  ['Cassian','Rekrut Emil hat so etwas auch einmal gesagt. Von Gesichtern. Ich habe ihm den Mund verboten.','Recruit Emil once said something like that, too. About faces. I told him to be quiet.',()=>!!(S.pq&&S.pq.cassian===2)],
  ['','Stiefel auf Stein. Ein Mann in schwarzem Leder tritt in das Licht. Über der Schulter trägt er fünf Stricke.','Boots on stone. A man in black leather steps into the light. He carries five ropes over his shoulder.'],
  ['Profos Grimbald','Danke, Hauptmann. Ihr habt mir die Suche erspart. Zwei am Balken, drei im Stollen. Dann bin ich zum Abendbrot zurück.','Thank you, Captain. You’ve saved me the search. Two from the beam, three in the tunnel. Then I’ll be back in time for supper.'],
  ['Cassian','Es braucht ein Gericht. Drei Unterschriften, Profos.','There must be a trial. Three signatures, Provost.'],
  ['Profos Grimbald','Ich habe eine.','I have one.'],
  ['Cassian','Eine sind nicht drei.','One is not three.'],
  ['Profos Grimbald','Junge, das hat in zwanzig Jahren noch keiner nachgezählt.','Boy, in twenty years nobody has ever counted.'],
  ['','Cassian senkt seinen Speer. Seine Hand zittert, aber die Spitze zeigt auf den Profos.','Cassian lowers his spear. His hand is shaking, but the point is aimed at the provost.'],
  ['Cassian','Ich zähle nach.','I am counting.']],
 gkC4:[['','Grimbald sitzt an der Stollenwand und hält sich die Rippen. Die Stricke liegen im Staub.','Grimbald sits against the tunnel wall, holding his ribs. The ropes lie in the dust.'],
  ['Profos Grimbald','Ihr habt Euer Gesetz verteidigt. Und jetzt? Bringt Ihr sie vor Euer Gericht? Dann hängen sie eben am Freitag.','You’ve defended your law. And now? Will you take them to your trial? Then they’ll hang on Friday instead.'],
  ['Lennart','Uns könnt Ihr mitnehmen, Hauptmann. Nur die drei nicht. Bitte.','You can take us, Captain. Just not those three. Please.'],
  ['Cassian','Kael. Ich weiß, was das Gesetz verlangt. Ich weiß es immer. Heute wüsste ich gern, was Ihr verlangt.','Kael. I know what the law demands. I always know. Today I would like to know what you demand.']],
 gkCa:[['K','Die Mine hat einen zweiten Ausgang nach Norden. Ich habe niemanden gesehen. Du?','The mine has a second way out, to the north. I didn’t see anyone. Did you?'],
  ['','Cassian macht den Mund auf und wieder zu. Dann nimmt er Papier und Feder.','Cassian opens his mouth and closes it again. Then he takes out pen and paper.'],
  ['Cassian','„Mine durchsucht. Keine Spur der Gesuchten.“ Das ist das erste Mal, dass ich etwas Falsches schreibe.','“Mine searched. No trace of the fugitives.” That is the first time I have ever written something untrue.'],
  ['','Er wird rot bis an die Ohren.','He goes red to the tips of his ears.'],
  ['Lennart','Man gewöhnt sich nicht daran, Hauptmann.','You don’t get used to it, Captain.'],
  ['','Oskar nimmt sein Siegel ab und legt es Cassian in die Hand. Dann gehen fünf Menschen in den dunklen Gang. Kael sieht zwei Männer und drei Schatten.','Oskar takes off his seal and puts it in Cassian’s hand. Then five people walk into the dark passage. Kael sees two men and three shadows.'],
  ['K','Drei Schatten, Cassian. Ich habe drei Schatten laufen lassen.','Three shadows, Cassian. I let three shadows go.'],
  ['Cassian','Ich weiß. Der kleine hatte Husten.','I know. The little one had a cough.']],
 gkCb:[['K','Dann soll das Gericht entscheiden. Dafür hast du doch gerade gekämpft.','Then let the court decide. That’s what you just fought for.'],
  ['Cassian','Ja. Ja, das stimmt.','Yes. Yes, that’s true.'],
  ['','Lennart und Oskar strecken die Hände aus, damit er sie binden kann. Cassian macht die Knoten so locker, dass sie zweimal aufgehen.','Lennart and Oskar hold out their hands so he can tie them. Cassian leaves the knots so loose that they come undone twice.'],
  ['Oskar','Fester, Hauptmann. Sonst bekommt Ihr Ärger.','Tighter, Captain. Or you’ll be in trouble.'],
  ['K','Und die drei Schatten?','And the three shadows?'],
  ['Profos Grimbald','Dafür braucht es kein Gericht.','You don’t need a court for those.'],
  ['','Er hebt drei Stricke auf und geht nach hinten. Diesmal hält ihn niemand auf. Cassian sieht die Wand an und zählt leise bis zur Unterschrift.','He picks up three ropes and walks to the back. This time no one stops him. Cassian stares at the wall and quietly practices his signature in the air.'],
  ['Cassian','Es war alles nach Vorschrift.','Everything was done according to the rules.']],
 gkC5a:[['Feldschreiber','Der Bericht aus der Mine. „Keine Spur.“ Schade. Unterschreibt bitte hier, Hauptmann.','The report from the mine. “No trace.” Pity. Sign here, please, Captain.'],
  ['','Cassian unterschreibt. Der Schreiber blättert zurück und runzelt die Stirn.','Cassian signs. The clerk leafs back a page and frowns.'],
  ['Feldschreiber','Merkwürdig. Der Profos hat fünf Seile abgerechnet. Für zwei Männer.','Odd. The provost has claimed for five ropes. For two men.'],
  ['Cassian','Dann hat er sich verzählt.','Then he must have miscounted.'],
  ['','Seine Ohren leuchten. Der Schreiber sieht zum Glück nur auf das Papier.','His ears are glowing. Luckily, the clerk only has eyes for the paper.'],
  ['Cassian','Oskars Siegel, Kael. Ich kann es nicht abgeben. Dann müsste ich sagen, woher ich es habe. Bewahrt Ihr es auf?','Oskar’s seal, Kael. I can’t hand it in. I would have to say where I got it. Will you keep it?']],
 gkC5b:[['Feldschreiber','Da seid Ihr ja. Das Gericht hat getagt. Gestern, eine Viertelstunde lang.','There you are. The court has sat. Yesterday, for a quarter of an hour.'],
  ['Cassian','Drei Unterschriften?','Three signatures?'],
  ['Feldschreiber','Drei Unterschriften. Alles sauber. Eine vom Feldherrn, eine vom Profos. Die dritte habt Ihr blanko unter Euren Bericht gesetzt.','Three signatures. All in order. One from the Lord Marshal, one from the provost. The third you left in blank at the foot of your report.'],
  ['','Cassian sieht das Blatt lange an.','Cassian looks at the sheet for a long time.'],
  ['Cassian','Die dritte war meine.','The third one was mine.'],
  ['Feldschreiber','Der Profos lässt Euch das hier geben. Für gute Zusammenarbeit.','The provost sends you this. For your cooperation.'],
  ['Cassian','Nehmt Ihr es, Kael. Bitte. Ich kann es nicht anfassen.','You take it, Kael. Please. I can’t touch it.']]
});

/* ---------- Texte: Serana ---------- */
szNeu({
 gkS1:[['','Serana lässt eine Silbermünze über die Finger wandern. Vor, zurück, vor. Sie sieht nicht hin.','Serana walks a silver coin across her knuckles. Back and forth and back. She isn’t looking.'],
  ['Serana','In Aurenhall steht ein Händler. Balduin. Er verkauft Löffel, Wiegen, Schuhe. Alles gebraucht, nie eine Frage.','There’s a dealer in Aurenhall. Balduin. He sells spoons, cradles, shoes. All of it used, no questions asked.'],
  ['K','Und du willst ihn bestehlen.','And you want to rob him.'],
  ['Serana','Ich will ein Buch. Er schreibt auf, was er bekommt und von wem. Solche Bücher sind mehr wert als jede Krone.','I want a book. He writes down what he gets and who he gets it from. Books like that are worth more than any crown.'],
  ['K','Was steht darin, das dich so nervös macht?','What’s in it that makes you so nervous?'],
  ['','Die Münze fällt ins Gras. Serana hebt sie auf und lächelt.','The coin drops into the grass. Serana picks it up and smiles.'],
  ['Serana','Nervös? Ich bin gierig, Kael. Verwechselt das nicht.','Nervous? I’m greedy, Kael. Don’t mix the two up.'],
  ['Cassian','Ich habe sie noch nie etwas fallen lassen sehen.','I have never seen her drop anything before.',rjHat('cassian')]],
 gkS2:[['','Auf den Tischen liegen Löffel, Kinderschuhe und ein Schaukelpferd. An einer Wiege klebt noch Asche.','Spoons, children’s shoes and a rocking horse lie on the tables. There is still ash on one of the cradles.'],
  ['Balduin','Der Siegelträger persönlich! Für Euch der halbe Preis. Ohne Euch hätte ich ja gar keine Ware.','The seal bearer in person! Half price for you. Without you I’d have no stock at all.'],
  ['K','Was soll das heißen?','What is that supposed to mean?'],
  ['Balduin','Ihr räumt, ich fege. Schatten brauchen keine Löffel. Wäre doch schade drum.','You clear out, I sweep up. Shadows don’t need spoons. It would be a waste.'],
  ['K','Schatten haben keine Löffel.','Shadows don’t have spoons.'],
  ['Balduin','Dann eben die, die vor ihnen da waren. Was weiß ich. Ich frage nicht, ich schreibe nur auf.','The ones who lived there before them, then. How should I know? I don’t ask, I just keep the books.'],
  ['Serana','Und wo liegen die alten Jahrgänge, guter Mann? Eine Sammlerin würde gut bezahlen.','And where do you keep the older volumes, my good man? A collector would pay well.'],
  ['','Balduin sieht sie an. Einen Moment zu lang.','Balduin looks at her. A moment too long.'],
  ['Balduin','Kennen wir uns?','Have we met?'],
  ['Serana','An mich würdet Ihr Euch erinnern.','You’d remember me.'],
  ['','Ein Stück weiter leert sie ihren Ärmel. Ein Lieferschein. „Kisten, Möwenbucht, hinter dem südlichen Haus.“','A few steps on, she empties her sleeve. A delivery note. “Crates, Gull Bay, behind the southern house.”']],
 gkS2b:[['Balduin','Alles gebraucht, alles gut erhalten. Schaut Euch ruhig um.','All used, all in good condition. Do have a look around.']],
 gkS3:[['','Kisten, bis unter die Plane gestapelt. Auf jeder steht der Name eines Dorfes. Weidenau ist ganz oben.','Crates, stacked up to the tarp. Each bears the name of a village. Weidenau is right on top.'],
  ['Serana','Schloss aus Aurenhall, neueste Bauart. Beleidigend.','Aurenhall lock, latest design. Insulting.'],
  ['','Sie hat es offen, bevor sie den Satz beendet. Dann knurrt jemand.','She has it open before she finishes the sentence. Then someone growls.'],
  ['Lagerwache','Pfoten weg von der Ware!','Hands off the goods!']],
 gkS4:[['','Serana blättert. Zwölf Bücher, zwanzig Jahre. Beim dritten hört sie auf.','Serana leafs through them. Twelve books, twenty years. At the third, she stops.'],
  ['K','Hast du es gefunden?','Have you found it?'],
  ['Serana','Nein.','No.'],
  ['','Sie hält die Seite fest. Kael liest über ihre Schulter.','She keeps hold of the page. Kael reads over her shoulder.'],
  ['','„Eschgrund. Kind, etwa acht Jahre, rotes Haar. Zeigte elf Türen mit Wurzeln darüber. Lohn: ein Silberstück.“','“Eschgrund. Child, about eight years old, red hair. Pointed out eleven doors with roots above them. Payment: one silver coin.”'],
  ['Serana','Es gab da einen Bruder Florian. Er hatte Honigbonbons. Er hat gesagt, es ist ein Spiel. Wer die meisten Türen findet.','There was a Brother Florian. He had honey drops. He said it was a game. Whoever found the most doors.'],
  ['Serana','Ich konnte schon bis elf zählen. Ich war so stolz.','I could already count to eleven. I was so proud.'],
  ['','Jemand klatscht langsam in die Hände. Zwischen den Kisten steht Balduin.','Someone claps slowly. Balduin is standing between the crates.'],
  ['Balduin','Eschgrund! Rotes Haar! Ich vergesse nie eine Ware. Was meint Ihr, was der Alte Kreis für diese Seite zahlt?','Eschgrund! Red hair! I never forget an item. What do you think the Old Circle would pay for that page?'],
  ['Serana','Ihr seid ein schlechter Händler, Balduin. Ihr habt mir gerade gezeigt, wie viel sie mir wert ist.','You’re a poor dealer, Balduin. You’ve just shown me how much it’s worth to me.']],
 gkS5:[['','Balduin humpelt davon, ohne seine Bücher. Serana hat die Seite herausgerissen. Sie hält sie über eine Kerze, aber sie lässt sie nicht los.','Balduin limps off without his books. Serana has torn out the page. She holds it over a candle, but she doesn’t let go.'],
  ['Serana','Das wäre jetzt der Moment, in dem Ihr etwas Kluges sagt.','This would be the moment for you to say something wise.']],
 gkSa:[['K','Wer hat dort gewohnt? Hinter den elf Türen?','Who lived there? Behind the eleven doors?'],
  ['Serana','Schatten. Ihr müsstet das doch wissen.','Shadows. You of all people should know that.'],
  ['K','Hast du sie gekannt?','Did you know them?'],
  ['','Die Kerze flackert. Serana sieht nicht auf.','The candle flickers. Serana doesn’t look up.'],
  ['Serana','Der Bäcker. Zwei Schwestern, die sich immer gestritten haben. Ein Mann mit einem Hund, der nur drei Beine hatte. Soll ich weitermachen? Ich kann bis elf zählen.','The baker. Two sisters who never stopped arguing. A man with a dog that only had three legs. Shall I go on? I can count to eleven.'],
  ['K','Behalt das Buch.','Keep the book.'],
  ['Serana','Wozu?','What for?'],
  ['K','Jemand hat es aufgeschrieben. Dann sollte es auch jemand wissen.','Someone wrote it down. Then someone ought to know it.'],
  ['','Serana bläst die Kerze aus und steckt die Seite in ihren Stiefel. An diesem Abend stiehlt sie nichts.','Serana blows out the candle and tucks the page into her boot. That evening, she steals nothing.']],
 gkSb:[['K','Verbrenn sie. Es waren Schatten. Du hast dem Orden geholfen.','Burn it. They were shadows. You helped the Order.'],
  ['Serana','Ja. So kann man es sagen.','Yes. One could put it that way.'],
  ['','Das Papier brennt grün an den Rändern. Serana zählt leise mit, bis es aus ist. Sie kommt bis elf.','The paper burns green at the edges. Serana counts under her breath until it goes out. She gets to eleven.'],
  ['Serana','So. Mich hat es nie gegeben. Ihr macht das wirklich gut, Kael. Man fühlt sich danach ganz leicht.','There. I never existed. You’re really good at this, Kael. One feels so light afterward.'],
  ['K','Dann ist es ja gut.','Then all is well.'],
  ['Serana','Ich habe nicht gesagt, dass es gut ist.','I didn’t say it was well.']],
 gkS6a:[['','Der Stand ist leer. Auf dem Boden liegt nur noch ein Kinderschuh.','The stall is empty. Only a child’s shoe is left on the ground.'],
  ['Serana','Balduin ist über Nacht abgereist. Seltsam. Jemand muss ihm eine Seite aus seinem eigenen Buch geschickt haben.','Balduin left town overnight. Strange. Someone must have sent him a page from his own book.'],
  ['K','Du erpresst ihn.','You’re blackmailing him.'],
  ['Serana','Natürlich. Elf Seiten im Jahr schreibt er ab, mit allen Namen, und schickt sie dem Kreis. Es ist das beste Druckmittel, das ich je hatte.','Of course. Every year he copies out eleven pages, with all the names, and sends them to the Circle. It’s the best leverage I’ve ever had.'],
  ['','Sie legt Kael etwas in die Hand. Eine alte Silbermünze, ganz glatt gerieben.','She puts something in Kael’s hand. An old silver coin, rubbed perfectly smooth.'],
  ['Serana','Ich habe sie nie ausgegeben. Erzählt das niemandem. Ich habe einen Ruf.','I never spent it. Don’t tell anyone. I have a reputation.']],
 gkS6b:[['','Balduin steht wieder da. Kleinerer Tisch, größeres Lächeln.','Balduin is back. Smaller table, bigger smile.'],
  ['Balduin','Nichts für ungut, {der Herr|die Dame}! Geschäft ist Geschäft. Hier, ein Ring für Eure Mühe. Und für die junge Dame ein Honigbonbon.','No hard feelings, {sir|my lady}! Business is business. Here, a ring for your trouble. And a honey drop for the young lady.'],
  ['','Serana nimmt das Bonbon. Sie lächelt so schön, dass Balduin einen Schritt zurückgeht.','Serana takes the honey drop. She smiles so beautifully that Balduin takes a step back.'],
  ['Serana','Wie aufmerksam.','How thoughtful.'],
  ['','Hinter der nächsten Ecke spuckt sie es in den Rinnstein und wischt sich den Mund ab. Dreimal.','Around the next corner she spits it into the gutter and wipes her mouth. Three times.']],
 gkS6c:[['Balduin','Alles gebraucht, alles gut erhalten. Die Bücher führe ich jetzt woanders.','All used, all in good condition. I keep the books somewhere else now.']],
 gkS6d:[['','Ein leerer Stand. Auf dem Tisch hat jemand elf Kerben in das Holz geritzt.','An empty stall. Someone has cut eleven notches into the tabletop.']]
});

/* ---------- Texte: Ivette ---------- */
szNeu({
 gkI1:[['','Ivette liest einen Brief. Die Schrift ist groß und rund, eine Kinderschrift.','Ivette is reading a letter. The writing is large and round, a child’s hand.'],
  ['K','Post aus der Kathedrale?','Post from the cathedral?'],
  ['Ivette','Von Pia. Sie ist Novizin, sieben Jahre alt. Ich habe ihr im Herbst das Siegel umgelegt.','From Pia. She’s a novice, seven years old. I put her seal on her in the autumn.'],
  ['Ivette','„Liebe Schwester Ivette. Wenn man das Siegel zum Waschen abnimmt, kommt dann das Heimweh wieder? Ich frage für eine andere.“','“Dear Sister Ivette. When you take the seal off to wash, does the homesickness come back? I am asking for someone else.”'],
  ['K','Heimweh? Das nimmt das Licht von uns, am ersten Tag. Ich hatte nie welches.','Homesickness? The Light takes that from us on the first day. I never had any.'],
  ['Ivette','Ich auch nicht. Ich habe es immer für einen Segen gehalten.','Neither did I. I always thought it was a blessing.'],
  ['Ivette','Ich würde sie gern besuchen, Kael. Die Novizen dürfen mittags vor die Kathedrale.','I’d like to visit her, Kael. The novices are allowed outside the cathedral at noon.']],
 gkI2:[['','Ein kleines Mädchen in Weiß sitzt vor der Kathedrale. Es sitzt sehr gerade.','A little girl in white is sitting outside the cathedral. She sits very straight.'],
  ['Pia','Schwester Ivette! Ich habe heute alle Gebete gekonnt.','Sister Ivette! I knew all my prayers today.'],
  ['Ivette','Das ist schön, Pia. Du hast mir geschrieben. Hast du noch manchmal Heimweh?','That’s lovely, Pia. You wrote to me. Do you still get homesick sometimes?'],
  ['Pia','Ich habe geschrieben? Nein. Mir geht es gut. Schwester Theda hat mein Siegel nachgesehen.','I wrote to you? No. I’m fine. Sister Theda had a look at my seal.'],
  ['Ivette','Erinnerst du dich an deine Mutter?','Do you remember your mother?'],
  ['Pia','An wen?','At who?'],
  ['','Ivette lächelt weiter, aber sie hält sich an der Mauer fest.','Ivette keeps smiling, but she is holding on to the wall.'],
  ['Pia','Darf ich dich etwas fragen? Nachts weint jemand unter dem Boden. Ganz viele. Weißt du, wer das ist?','May I ask you something? Someone cries under the floor at night. Lots of them. Do you know who it is?'],
  ['K','Unter dem Boden liegt nur das Archiv.','There’s nothing under the floor but the archive.'],
  ['Pia','Dann weinen die Bücher.','Then it’s the books crying.']],
 gkI2b:[['Pia','Ich passe heute Nacht auf, ob die Bücher wieder weinen.','I’ll stay awake tonight and listen for the books crying again.']],
 gkI3:[['','Hinter dem letzten Regal steht eine schmale Tür offen. Blaues Licht fällt heraus.','Behind the last shelf, a narrow door stands open. Blue light spills out.'],
  ['','Dahinter stehen Gläser, vom Boden bis zur Decke. In jedem schwimmt etwas, hell und unruhig. Auf jedem klebt ein Name.','Beyond it are glass vials, from floor to ceiling. In each of them something floats, bright and restless. Each is labeled with a name.'],
  ['Schwester Theda','Ivette. Du hast hier nichts verloren.','Ivette. You have no business here.'],
  ['Ivette','Doch. Ich glaube, schon.','I believe I do.'],
  ['','Sie hält ein Glas hoch. „Ivette, sechs Jahre. Eine Bäckerei. Zimt. Drei Brüder.“','She holds up a vial. “Ivette, six years old. A bakery. Cinnamon. Three brothers.”'],
  ['Ivette','Ich habe Brüder.','I have brothers.'],
  ['Schwester Theda','Du hattest vierzehn Nächte lang geschrien. Alle schreien. Ich halte das nicht aus, Kind, niemand hält das aus. Also habe ich es weggenommen.','You screamed for fourteen nights. They all scream. I can’t bear it, child, no one could. So I took it away.'],
  ['','Kaels Blick bleibt an einem staubigen Glas hängen. „Kael. Ein Hof. Ein Apfelbaum. Ein Lied.“','Kael’s eyes come to rest on a dusty vial. “Kael. A farmyard. An apple tree. A song.”'],
  ['K','Das Licht nimmt uns das Heimweh. Das haben sie so gesagt.','The Light takes away our homesickness. That’s what they told us.'],
  ['Schwester Theda','Das Siegel löst die Erinnerungen nur. Danach schweben sie nachts durch den Schlafsaal, und die Kinder schreien.','The seal only loosens the memories. After that they drift through the dormitory at night, and the children scream.'],
  ['Schwester Theda','Auffangen muss ich sie. Dafür gibt es kein Licht. Nur zwei Hände und einen Trichter.','Catching them is up to me. There’s no Light for that. Just two hands and a funnel.'],
  ['','Ivette zittert. Das Glas rutscht ihr aus den Fingern.','Ivette is trembling. The vial slips through her fingers.'],
  ['','Es klirrt nur einmal. Aber dann springen die anderen Gläser, eines nach dem anderen. Etwas Blaues richtet sich auf und füllt den Raum bis unter die Decke.','There is only one crash. But then the other vials crack, one after another. Something blue rises up and fills the room to the ceiling.'],
  ['Das Heimweh','Wann holt ihr mich ab?','When are you coming to get me?']],
 gkI4:[['','Das Heimweh sinkt in sich zusammen. Es ist jetzt nicht größer als ein Kind. In seiner Brust leuchtet ein kleines Fenster.','The Homesickness sinks in on itself. It is no larger than a child now. A small window glows in its chest.'],
  ['Das Heimweh','Ist Mama schon da?','Is Mama here yet?'],
  ['Schwester Theda','Schnell, ein Glas! Wenn es zu den Kindern kommt, weinen sie alle, die ganze Nacht!','Quick, a vial! If it reaches the children, they’ll cry, all of them, all night long!'],
  ['Ivette','Es ist nicht böse, Kael. Es will nur nach Hause.','It isn’t evil, Kael. It just wants to go home.']],
 gkIa:[['K','Lasst die Tür offen.','Leave the door open.'],
  ['Schwester Theda','Das könnt Ihr nicht tun!','You can’t do that!'],
  ['','Das Heimweh läuft die Treppe hinauf. Es hat ganz leise Füße.','The Homesickness runs up the stairs. Its feet make hardly a sound.'],
  ['','Dann beginnt es. Oben im Schlafsaal weint ein Kind. Dann zehn. Dann alle vierzig.','Then it begins. Up in the dormitory a child starts to cry. Then ten. Then all forty.'],
  ['Ivette','Hört Ihr das? Sie rufen Namen. Jedes einen anderen.','Do you hear that? They’re calling names. Every one a different name.'],
  ['K','Es klingt schrecklich.','It sounds terrible.'],
  ['Ivette','Ja. So klingt es, wenn einem jemand fehlt.','Yes. That’s what it sounds like when you miss someone.'],
  ['','Schwester Theda setzt sich auf die unterste Stufe. Dann steht sie wieder auf und geht nach oben. „Ich hole Decken“, sagt sie.','Sister Theda sits down on the bottom step. Then she gets up again and goes upstairs. “I’ll fetch blankets,” she says.'],
  ['Ivette','Zimt, Kael. Ich rieche Zimt. Der Jüngste hieß Paul.','Cinnamon, Kael. I can smell cinnamon. The youngest was called Paul.']],
 gkIb:[['K','Vierzig Kinder schlafen da oben. Lass sie schlafen.','Forty children are asleep up there. Let them sleep.'],
  ['','Ivette kniet sich hin und hält dem Heimweh ein leeres Glas entgegen. Es sieht sie an. Dann klettert es hinein, ganz von selbst.','Ivette kneels and holds out an empty vial to the Homesickness. It looks at her. Then it climbs inside, all by itself.'],
  ['Das Heimweh','Ich war auch brav.','I was good, too.'],
  ['','Schwester Theda drückt den Korken fest. Das blaue Licht geht aus.','Sister Theda pushes the cork in tight. The blue light goes out.'],
  ['Schwester Theda','Das war richtig. Glaubt mir. Es ist besser so.','That was the right thing to do. Believe me. It’s better this way.'],
  ['Ivette','Ich hatte Brüder. Ich habe es gerade noch gewusst. Kael, wie viele waren es?','I had brothers. I knew it a moment ago. Kael, how many were there?'],
  ['K','Drei.','Three.'],
  ['Ivette','Drei. Danke. Ich schreibe es mir auf.','Three. Thank you. I’ll write it down.']],
 gkI5a:[['','Pia sitzt nicht mehr gerade. Ihre Augen sind rot, und an ihrer Nase hängt ein Tropfen.','Pia isn’t sitting up straight anymore. Her eyes are red, and her nose is running.'],
  ['Pia','Sie heißt Johanna. Meine Mama. Und sie hat eine Lücke in den Zähnen, hier.','Her name is Johanna. My mama. And she has a gap in her teeth, right here.'],
  ['Ivette','Tut es sehr weh?','Does it hurt a lot?'],
  ['Pia','Ja. Aber jetzt weiß ich wenigstens, was.','Yes. But at least now I know what it is.'],
  ['','Ivette nimmt sie in den Arm. Pia weint ihr die ganze Schulter nass.','Ivette takes her in her arms. Pia cries until Ivette’s whole shoulder is wet.'],
  ['Pia','Schwester Theda schreibt mit uns Briefe nach Hause. Sie weint auch immer dabei.','Sister Theda is helping us write letters home. She always cries, too.'],
  ['Ivette','Ich habe auch einen geschrieben. An eine Bäckerei. Ich weiß nur nicht, in welcher Stadt.','I wrote one, too. To a bakery. I just don’t know in which town.'],
  ['','Sie gibt Kael ein Leinensäckchen, das nach Zimt duftet. „Damit Ihr auch etwas habt, das nach Zuhause riecht.“','She gives Kael a linen pouch that smells of cinnamon. “So you have something that smells of home, too.”']],
 gkI5b:[['','Pia sitzt sehr gerade. Auf ihrem Knie ist ein großer Schorf.','Pia is sitting very straight. There is a big scab on her knee.'],
  ['Pia','Schwester Ivette! Ich weine gar nicht mehr. Auch nicht, wenn ich hinfalle.','Sister Ivette! I don’t cry at all anymore. Not even when I fall down.'],
  ['Ivette','Tut es denn nicht weh?','Doesn’t it hurt?'],
  ['Pia','Doch. Aber es ist mir egal.','It does. But I don’t mind.'],
  ['K','Tapferes Mädchen.','Brave girl.'],
  ['','Pia strahlt. Ivette sagt nichts. Auf dem Rückweg bleibt sie vor einer Bäckerei stehen und weiß nicht, warum.','Pia beams. Ivette says nothing. On the way back she stops outside a bakery and doesn’t know why.'],
  ['','Sie hat ein leeres blaues Glas aus dem Archiv mitgenommen. „Nehmt Ihr es, Kael. Ich sehe sonst immer hinein.“','She has taken an empty blue vial from the archive. “You take it, Kael. I keep looking into it.”']],
 gkI5c:[['Pia','Heute habe ich schon zwei Briefe geschrieben. Einen an Mama und einen an unsere Ziege.','I’ve already written two letters today. One to Mama and one to our goat.']],
 gkI5d:[['Pia','Mir geht es gut. Mir geht es immer gut.','I’m fine. I’m always fine.']]
});

/* ---------- Die Nacht vor Aurenhall (aufgerufen aus vorNacht in ende.js) ---------- */
szNeu({
 gkNL1:[['Lyra','Almut hat mir gesagt, sie kommt morgen wieder. Das stand in der Strophe. Zwanzig Jahre lang war immer morgen.','Almut told me she’d come back tomorrow. It was in the verse. For twenty years it was always tomorrow.']],
 gkNL2:[['','Lyra faltet die Wollmütze zusammen und wieder auseinander. Sie sagt nichts, und Kael fragt nicht.','Lyra folds the woolen cap and unfolds it again. She says nothing, and Kael doesn’t ask.']],
 gkNB1:[['Brann','Vierunddreißig Namen. Ich hab sie heute aufgesagt und keinen vergessen. Morgen lass ich jeden durch, der wegwill.','Thirty-four names. I said them all today and didn’t miss a one. Tomorrow I’m letting anyone through who wants to run.']],
 gkNB2:[['Brann','Morgen stehen wir wieder vor einem Tor, {Kleiner|Kleine}. Ich will nur nicht wieder auf der falschen Seite stehen.','Tomorrow we’ll be standing at a gate again, kid. I just don’t want to be on the wrong side of it again.']],
 gkNC1:[['Cassian','Lennart und Oskar leben in den Bergen. Oskar schreibt, der Kleine hustet nicht mehr. Ich werde nie wieder so gut lügen.','Lennart and Oskar are living in the mountains. Oskar writes that the little one has stopped coughing. I will never tell a better lie.']],
 gkNC2:[['Cassian','Drei Unterschriften, Kael. Es ging um fünf Menschen, und ich habe nur nachgezählt, ob es drei Unterschriften sind.','Three signatures, Kael. There were five people, and all I did was count whether there were three signatures.']],
 gkNS1:[['Serana','Hinter der dritten Tür war immer Musik. Das ist mir heute eingefallen. Fragt nicht. Ich wollte es nur einmal laut sagen.','There was always music behind the third door. That came back to me today. Don’t ask. I just wanted to say it out loud, once.']],
 gkNS2:[['Serana','Ich habe die Seite verbrannt, und ich kann sie immer noch auswendig. Ihr schuldet mir eine Kerze, Kael.','I burned that page and I still know it by heart. You owe me a candle, Kael.']],
 gkNI1:[['Ivette','In dem Schlafsaal da unten liegen vierzig Kinder, die wissen, wie ihre Mütter heißen. Dafür gehe ich morgen durch jede Tür.','In that dormitory down there are forty children who know their mothers’ names. For them I’ll walk through any door tomorrow.']],
 gkNI2:[['Ivette','Drei Brüder. Ich habe es mir auf die Hand geschrieben. Ich weiß nur nicht mehr, was es bedeutet.','Three brothers. I wrote it on my hand. I just can’t remember what it means.']]
});
async function gkNacht(){
  const N={lyra:'L',brann:'B',cassian:'C',serana:'S',ivette:'I'};
  for(const id of GK_IDS)if(gkW(id)&&has(id))await sz('gkN'+N[id]+gkW(id));
}

/* ---------- Ablauf: Beginn am Lagerfeuer ---------- */
function gkBereit(){
  if(!gkZeit())return null;const f=S.flags;
  if((S.bw||0)-(S.gkB??-GK_PAUSE)<GK_PAUSE)return null;
  // Lyra geht am Ende von Kapitel 2, darum kommt sie immer zuerst
  return GK_IDS.find(id=>!gkN(id)&&has(id)&&GK_START[id](f))||null;
}
const GK_KEY={lyra:'gkL',brann:'gkB',cassian:'gkC',serana:'gkS',ivette:'gkI'};
async function gkBeginn(id){
  await sz(GK_KEY[id]+'1');S.gkB=S.bw||0;gkSet(id,1);sfx('ok');
  toast(gT('Neue Aufgabe')+': '+gT(GK_NAME[id]));
}
{const alt=campTalk;campTalk=async function(){
  const id=gkBereit();if(id)return gkBeginn(id);
  return alt();
}}
// Abschluss: Entscheidung ist schon gefallen, hier gibt es die Belohnung
async function gkEnde(id,gut,schlecht){
  gkSet(id,GK_FERTIG);await gainGear(gkW(id)===1?gut:schlecht,'Erhalten');
  toast(gT('Aufgabe abgeschlossen')+': '+gT(GK_NAME[id]));save();
}
async function gkWahl(id,frage,a,b,ruf=1){
  const r=await ask(frage,[a,b]);S.flags['gw_'+id]=r===1?2:1;
  if(ruf)addRuf(r===1?'ruf_orden':'ruf_kreis',1);return r!==1;
}

/* ---------- Lyra ---------- */
{const alt=talkOda;talkOda=async function(){
  if(!gkLaeuft('lyra'))return alt();const n=gkN('lyra');
  if(!S.flags.oda)await alt();
  if(n===1){await sz('gkL2');return gkSet('lyra',2)}
  if(n===3){await sz(gkW('lyra')===1?'gkL5a':'gkL5b');return gkEnde('lyra','gkliedband','gkmuetze')}
  await sz('gkL2b');return alt();
}}
async function gkSteg(){
  if(gkN('lyra')>2)return Nar('Der alte Steg. Die Laterne ist aus, und das Wasser liegt still.');
  if(!isNight()){S.flags.gkLTag=1;return sz('gkLTag')}
  await sz('gkL3');
  if(await battle(['gkecho'],{boss:1,noFlee:1,intro:'Das Echo singt mit fremden Stimmen!'})!=='win')return;
  S.flags.gkAlmut=1;await sz('gkL4');
  const gut=await gkWahl('lyra','Was tut Kael?','Lyra gehen lassen','Den Schatten vertreiben');
  await sz(gut?'gkLa':'gkLb');delete S.flags.gkAlmut;gkSet('lyra',3);if(gut)await addRiss('gklied');save();
}
{const alt=talkLyraEnd;talkLyraEnd=async function(){
  await alt();const w=gkW('lyra');if(w&&!S.flags.gkLend){S.flags.gkLend=1;await sz('gkLend'+w);save()}
}}

/* ---------- Brann ---------- */
async function gkAushang(){await sz('gkB2');gkSet('brann',2)}
async function gkKreuze(){
  const n=gkN('brann');
  if(n===2){await sz('gkB3');
    if(await battle(['raeuber','bandit','banditin'],{noFlee:1,intro:'Kopfgeldjäger greifen an!'})!=='win')return;
    await sz('gkB3b');return gkSet('brann',3)}
  if(n===4){await sz(gkW('brann')===1?'gkB7a':'gkB7b');return gkEnde('brann','gkerlenring','gkbolzen')}
  return Nar('Vierunddreißig kleine Kreuze im Schnee. Und eines, das ein Stück abseits steht.');
}
async function gkRunhild(){
  await sz('gkB4');
  if(await battle(['runhild'],{boss:1,noFlee:1,music:'trauer',intro:'Runhild lässt niemanden vorbei!'})!=='win')return;
  await sz('gkB5');
  const gut=await gkWahl('brann','Was sagt Kael zu Brann?','Er soll unterschreiben','Das Blatt verbrennen');
  await sz(gut?'gkBa':'gkBb');gkSet('brann',4);if(gut)await addRiss('gkbruecke');await sz('gkB6');save();
}

/* ---------- Cassian ---------- */
async function gkJutta(){if(gkN('cassian')===1){await sz('gkC2');return gkSet('cassian',2)}return sz('gkC2b')}
async function gkMine(){
  await sz('gkC3');
  if(await battle(['ritter','grimbald'],{boss:1,noFlee:1,intro:'Der Profos rollt die Ärmel hoch!'})!=='win')return;
  await sz('gkC4');
  const gut=await gkWahl('cassian','Was verlangt Kael?','Sie laufen lassen','Sie vor das Kriegsgericht bringen');
  await sz(gut?'gkCa':'gkCb');gkSet('cassian',3);
}
async function gkSchreiber(){await sz(gkW('cassian')===1?'gkC5a':'gkC5b');return gkEnde('cassian','gkoskar','gkprofos')}
// Wer mit Cassian einmal für die Wahrheit gelogen hat, dem glaubt er auch, wenn das Siegel fällt
{const alt=cassianEntscheidet;cassianEntscheidet=async function(rc){
  if(!has('cassian')||gkW('cassian')!==1)return alt(rc);
  S.flags.cassianTreue=2;await sz('gkCtreu');
}}
szNeu({gkCtreu:[['Cassian','In der Mine waren drei Schatten, und Ihr habt sie gehen lassen. Der kleinste hat gehustet.','There were three shadows in the mine, and you let them go. The smallest one was coughing.'],
  ['Cassian','Schatten husten nicht, Kael. Ich wusste es da schon. Ich habe nur niemandem davon geschrieben.','Shadows don’t cough, Kael. I already knew it then. I just never put it in a report.'],
  ['Cassian','Mein Eid gilt Euch. Dann gilt er auch jetzt.','My oath is to you. So it still holds now.'],
  ['','Cassian legt sein Siegel neben Kaels in den Staub.','Cassian lays his seal next to Kael’s in the dust.']]});

/* ---------- Serana ---------- */
async function gkStand(){
  const n=gkN('serana'),w=gkW('serana');
  if(n===1){await sz('gkS2');return gkSet('serana',2)}
  if(n===3){await sz(w===1?'gkS6a':'gkS6b');return gkEnde('serana','gkmuenze','gkring')}
  if(n===GK_FERTIG)return sz(w===1?'gkS6d':'gkS6c');
  return sz('gkS2b');
}
async function gkKisten(){
  await sz('gkS3');
  if(await battle(['raeuber','banditin'],{noFlee:1,intro:'Die Lagerwachen greifen an!'})!=='win')return;
  await sz('gkS4');
  if(await battle(['balduin'],{boss:1,noFlee:1,intro:'Balduin wirft seine Ware!'})!=='win')return;
  await sz('gkS5');
  const gut=await gkWahl('serana','Was rät Kael ihr?','Das Buch behalten','Die Seite verbrennen');
  await sz(gut?'gkSa':'gkSb');gkSet('serana',3);if(gut)await addRiss('gkeschgrund');save();
}

/* ---------- Ivette ---------- */
async function gkPia(){
  const n=gkN('ivette'),w=gkW('ivette');
  if(n===1){await sz('gkI2');return gkSet('ivette',2)}
  if(n===3){await sz(w===1?'gkI5a':'gkI5b');return gkEnde('ivette','gkzimt','gkglas')}
  if(n===GK_FERTIG)return sz(w===1?'gkI5c':'gkI5d');
  return sz('gkI2b');
}
async function gkGlaeser(){
  await sz('gkI3');
  if(await battle(['heimweh'],{boss:1,noFlee:1,music:'trauer',intro:'Das Heimweh füllt den ganzen Raum!'})!=='win')return;
  await sz('gkI4');
  const gut=await gkWahl('ivette','Was geschieht mit dem Heimweh?','Es freilassen','Es wieder einschließen');
  await sz(gut?'gkIa':'gkIb');gkSet('ivette',3);if(gut)await addRiss('gkheimweh');save();
}

/* ---------- Figuren auf den Karten ---------- */
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!gkZeit())return a;const m=S.map,l=gkLaeuft,n=gkN,p=(id,x,y,o)=>a.push({id,x,y,...o});
  if(m==='moor'&&n('lyra')>=2){p('gksteg',19,13,{prop:'gksteg',an:n('lyra')===2&&isNight(),talk:gkSteg});if(S.flags.gkAlmut)p('gkalmut',19,13,{look:'almut',shadow:S.seal,talk:gkSteg})}
  if(m==='stadt'){
    if(l('brann')&&n('brann')===1)p('gkaushang',17,5,{prop:'gkaushang',talk:gkAushang});
    const s=n('serana');if(s&&(s===GK_FERTIG||l('serana'))){
      p('gkstand',7,11,{prop:'gkstand',b:2,leer:s>=3&&gkW('serana')===1,talk:gkStand});p('gkstand2',8,11,{spot:1,talk:gkStand});
      if(!(s>=3&&gkW('serana')===1))p('balduin',9,11,{look:'balduin',talk:gkStand})}
    const i=n('ivette');if(i&&(i===GK_FERTIG||l('ivette')))p('pia',18,6,{look:'pia',talk:gkPia})}
  if(m==='pass'&&n('brann')>=2)p('gkkreuze',8,14,{prop:'gkkreuze',talk:gkKreuze});
  if(m==='bucht'){
    if(l('brann')&&n('brann')===3)p('runhild',22,4,{look:'runhild',talk:gkRunhild});
    if(l('serana')&&n('serana')===2)p('gkkisten',15,14,{prop:'gkkisten',talk:gkKisten})}
  if(m==='feld'&&l('cassian')&&n('cassian')<=2)p('jutta',25,11,{look:'jutta',talk:gkJutta});
  if(m==='mine'&&l('cassian')&&n('cassian')===2){
    p('oskar',2,2,{look:'oskar',talk:gkMine});p('lennart',3,2,{look:'lennart',talk:gkMine});
    p('gkschatten1',4,1,{look:'fluechtling',shadow:S.seal,talk:gkMine});p('gkschatten2',2,1,{look:'mila',shadow:S.seal,talk:gkMine});p('gkschatten3',3,1,{look:'kind',shadow:S.seal,talk:gkMine})}
  if(m==='burg'&&l('cassian')&&n('cassian')===3)p('feldschreiber',18,10,{look:'feldschreiber',talk:gkSchreiber});
  if(m==='archiv'&&l('ivette')&&n('ivette')===2){p('theda',12,1,{look:'theda',talk:gkGlaeser});p('gkglaeser',11,1,{prop:'gkglaeser',talk:gkGlaeser})}
  return a;
}}

/* ---------- Nebenziele ---------- */
const GK_ZIEL={
  lyra:{1:['Lyra: Frag Mutter Oda im Kloster Morgenstein nach dem Zettel.','kloster','oda'],2:['Lyra: Geh zum alten Steg im Osten des Irrmoors.','moor','gksteg'],3:['Lyra: Kehr zu Mutter Oda im Kloster zurück.','kloster','oda']},
  brann:{1:['Brann: Such in Aurenhall nach einem Hinweis auf den Schützen.','stadt','gkaushang'],2:['Brann: Geh zum Bergpass, in den Südwesten.','pass','gkkreuze'],3:['Brann: Runhild wartet auf dem kleinen Steg in Möwenbucht.','bucht','runhild'],4:['Brann: Bring den Beutel zu den Kreuzen am Bergpass.','pass','gkkreuze']},
  cassian:{1:['Cassian: Sprich mit der Reiterin Jutta am Grenzweg.','feld','jutta'],2:['Cassian: Such Lennart und Oskar in der verlassenen Mine.','mine','lennart'],3:['Cassian: Der Feldschreiber in der Sonnenburg braucht den Bericht.','burg','feldschreiber']},
  serana:{1:['Serana: Sieh dir Balduins Stand in Aurenhall an.','stadt','balduin'],2:['Serana: Such Balduins Bücher in Möwenbucht, hinter dem südlichen Haus.','bucht','gkkisten'],3:['Serana: Sieh noch einmal bei Balduins Stand in Aurenhall vorbei.','stadt','gkstand']},
  ivette:{1:['Ivette: Besuch Pia vor der Kathedrale in Aurenhall.','stadt','pia'],2:['Ivette: Finde heraus, wer unter der Kathedrale weint.','archiv','gkglaeser'],3:['Ivette: Sieh noch einmal nach Pia.','stadt','pia']}};
{const alt=fqSide;fqSide=function(){
  const s=alt();
  for(const id of GK_IDS)if(gkLaeuft(id)){let z=GK_ZIEL[id][gkN(id)];if(!z)continue;let t=z[0];
    if(z[2]==='gksteg'&&S.flags.gkLTag)t='Lyra: Komm nachts zum alten Steg im Irrmoor. Am Lagerfeuer kannst du warten.';
    s.push(nz('gk_'+id,t,{map:z[1],id:z[2]}))}
  return s;
}}

/* ---------- Kaels Tagebuch ---------- */
TB.push(
 {k:'gk_lyra',w:f=>f.gk_lyra>=1,n:'Lyras Lied',t:[
  'Lyra sucht die Frau, die sie als Kind vor das Kloster gelegt hat. Im Moor singt etwas ihr Lied. Ich passe auf sie auf.',
  'Auf dem Steg stand ein Schatten und hielt den Kopf schief, als würde er sich freuen. Ich weiß nicht, warum ich das aufschreibe.',
  'Almut. Sie hat zwanzig Winter lang auf ihre Tochter gewartet. Und ich habe Lyra gesagt, sie soll sich hinter mich stellen.']},
 {k:'gk_brann',w:f=>f.gk_brann>=1,n:'Branns Brücke',t:[
  'Jemand hat auf Brann geschossen und ihm Geld dafür gegeben. Er sagt, er weiß, wofür. Mir sagt er es nicht.',
  'Brann hat vor zwölf Jahren eine Brücke gesperrt, damit der Orden seine Arbeit tun konnte. Er schläft seitdem schlecht. Ich dachte, das kommt vom Bier.',
  'Brann stand auf der Brücke. Ich kam von der anderen Seite. Nicht in Erlenbruch. Aber überall sonst.']},
 {k:'gk_cassian',w:f=>f.gk_cassian>=1,n:'Cassians Soldaten',t:[
  'Zwei von Cassians Leuten sind fahnenflüchtig. Er will, dass sie ein ordentliches Gericht bekommen. Er glaubt fest daran, dass es eines gibt.',
  'Zwei Männer haben sich vor drei Schatten gestellt. Einer der Schatten hat gehustet.',
  'Lennart und Oskar haben hingesehen und sind gegangen. Mehr hat es nicht gebraucht. Ich hatte zehn Jahre Zeit dafür.']},
 {k:'gk_serana',w:f=>f.gk_serana>=1,n:'Seranas Buch',t:[
  'Serana will ein Rechnungsbuch stehlen. Sie sagt, es sei wertvoll. Sie hat dabei eine Münze fallen lassen. Das passiert ihr nie.',
  'Ein Kind hat dem Orden elf Türen gezeigt und ein Silberstück dafür bekommen. Es hielt das für ein Spiel.',
  'Serana war acht. Mir hat Aurelian auch immer gesagt, ich hätte gut gezählt.']},
 {k:'gk_ivette',w:f=>f.gk_ivette>=1,n:'Ivettes Heimweh',t:[
  'Ivette besucht eine Novizin, die ihr geschrieben hat. Es geht um Heimweh. Das Licht nimmt es uns am ersten Tag. Ich bin froh darüber.',
  'Unter der Kathedrale stehen Gläser mit Namen. Auf einem steht meiner. Ein Hof, ein Apfelbaum, ein Lied. Ich habe niemandem davon erzählt.',
  'Sie haben uns nicht das Heimweh genommen. Sie haben uns genommen, wonach wir Heimweh hatten.']});

/* ---------- Abspann ---------- */
const GK_TAFEL={
 lyra:{1:{n:'Lyra und Almut',ton:'morgen',bg:['wald'],p:[['boot',220],['feuer',182]],f:[['lyra',70,'idle',1],['almut',125,'idle']],t:'Im Irrmoor steht eine Hütte auf einem Steg. Lyra kennt das Lied jetzt ganz. Es hat vier Strophen, und in der letzten geht das Tor auf.'},
  2:{n:'Lyra und Almut',ton:'winter',bg:['wald'],p:[['boot',200],['kerze',150]],f:[['lyra',90,'idle']],t:'Lyra ging noch oft zum alten Steg. Sie trug die Wollmütze und sang laut. Im dritten Winter sang jemand mit.'},
  l1:{n:'Der alte Steg',ton:'nacht',bg:['wald'],p:[['boot',205],['kerze',162]],f:[['almut',90,'idle',1]],t:'Im Irrmoor stellt eine Frau jeden Abend ein Licht auf den Steg. Sie singt beide Strophen. Sie sagt, morgen kommt ihre Tochter wieder.'},
  l2:{n:'Der alte Steg',ton:'nacht',bg:['wald'],p:[['boot',190]],t:'Kaels nächster Befehl führte ins Irrmoor. Dort fand {er|sie} einen Schatten, der an einer Mütze strickte. Sie war fast fertig.'}},
 brann:{1:{n:'Erlenbruch',ton:'morgen',bg:['berge'],p:[['graeber',25,{n:5}],['baum',225]],f:[['brann',100,'idle',1],['runhild',165,'idle']],t:'Brann baute die Brücke bei Erlenbruch neu, breit genug für zwei Wagen. Runhild sah ihm dabei zu. Am dritten Tag reichte sie ihm Nägel.'},
  2:{n:'Erlenbruch',ton:'abend',bg:['berge'],p:[['graeber',60,{n:5}]],f:[['brann',170,'idle',1]],t:'Brann fragte in jedem Dorf nach Erlenbruch. Er hat neunzehn Namen wieder zusammen. Runhild kennt die anderen, aber er hat sie nie gefunden.'},
  l1:{n:'Erlenbruch',ton:'winter',bg:['berge'],p:[['graeber',80,{n:5}]],f:[['runhild',180,'idle',1]],t:'Runhild legte dem Königsgericht ein Blatt vor, unterschrieben von einem Söldner. Das Gericht verlor es. Sie hat eine Abschrift.'},
  l2:{n:'Erlenbruch',ton:'winter',bg:['berge'],p:[['graeber',80,{n:5}]],t:'Am Bergpass taute im Frühjahr der Schnee. Die kleinen Kreuze trieben den Bach hinunter, eines nach dem anderen.'}},
 cassian:{1:{n:'Lennart und Oskar',ton:'tag',bg:['berge'],p:[['haus',210]],f:[['oskar',35,'idle',1],['kind',90,'idle',1,1.5],['lennart',130,'victory']],t:'Lennart und Oskar fanden ein Tal ohne Wappen. Der kleine Junge hustet nicht mehr. Er lernt gerade lügen. Lennart ist ihm keine Hilfe.'},
  2:{n:'Lennart und Oskar',ton:'abend',bg:['huegel'],p:[['graeber',60,{n:5}],['wegweiser',210]],f:[['cassian',140,'idle',1]],t:'Cassian grub fünf Gräber vor der alten Mine. Für zwei Männer, eine Frau und zwei Kinder. Er unterschrieb jedes Kreuz mit seinem Namen.'},
  l1:{n:'Lennart und Oskar',ton:'tag',bg:['berge'],p:[['haus',190]],f:[['oskar',65,'idle',1],['lennart',125,'idle']],t:'Zwei Fahnenflüchtige gelten bis heute als vermisst. In der Akte steht: „Keine Spur.“ Cassian wird jedes Mal rot, wenn jemand danach fragt.'},
  l2:{n:'Lennart und Oskar',ton:'winter',p:[['burg',170]],f:[['grimbald',90,'idle',1]],t:'Das Kriegsgericht der Sonnenburg gilt als Vorbild im ganzen Reich. Drei Unterschriften, eine Viertelstunde.'}},
 serana:{1:{n:'Elf Türen',ton:'abend',bg:['huegel'],p:[['haus',60],['ruine',180]],f:[['serana',125,'idle']],t:'Serana ging nach Eschgrund zurück. Sie klopfte an elf leere Türen und sagte jedes Mal ihren Namen. Danach stahl sie im Nachbardorf ein Pferd.'},
  2:{n:'Elf Türen',ton:'nacht',p:[['haus',160],['kerze',110]],f:[['serana',80,'idle',1]],t:'Serana erzählte nie wieder von Eschgrund. Aber jeden Herbst findet der Alte Kreis elf Beutel Gold vor seiner Tür. Es liegt nie ein Zettel dabei.'},
  l1:{n:'Elf Türen',ton:'nacht',p:[['haus',160]],f:[['serana',90,'cast']],t:'Balduin schickt dem Alten Kreis noch immer elf Seiten im Jahr. Auf der letzten stand der nächste Ort. Der Orden fand dort nur leere Häuser.'},
  l2:{n:'Elf Türen',ton:'tag',p:[['burg',180],['wagen',60]],f:[['balduin',120,'victory']],t:'Balduin wurde Hoflieferant. Seine Löffel liegen in jedem Haus der Siedler. Auf manchen sind noch Namen eingeritzt.'}},
 ivette:{1:{n:'Der Schlafsaal',ton:'morgen',p:[['kloster',170]],f:[['ivette',30,'idle',1],['pia',85,'victory',0,1.5],['theda',125,'idle']],t:'Dreiundzwanzig von vierzig Kindern gingen nach Hause. Die anderen blieben bei Theda und lernten backen. Ivette bekam Post von einem Bäcker namens Paul.'},
  2:{n:'Der Schlafsaal',ton:'abend',p:[['kloster',180]],f:[['pia',60,'idle',1,1.5],['ivette',115,'cast']],t:'Ivette öffnete die Gläser am Ende doch, eines nach dem anderen, ein ganzes Jahr lang. Ihr eigenes hob sie bis zuletzt auf. Es war Zimt.'},
  l1:{n:'Der Schlafsaal',ton:'nacht',p:[['burg',170],['kerze',120]],f:[['theda',90,'idle']],t:'In der Kathedrale weinen jetzt nachts die Kinder. Man hat es Schwester Theda verboten, sie zu trösten. Sie tut es trotzdem.'},
  l2:{n:'Der Schlafsaal',ton:'tag',p:[['burg',170]],f:[['pia',90,'idle',0,1.5]],t:'Pia wurde die jüngste Siegelträgerin des Ordens. Sie hat noch nie geweint. Kael hat ihr das Schwert überreicht.'}}};
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art);if(!S)return T;const licht=art==='licht';
  // Die Tafel folgt gleich auf die des Gefährten, sonst steht sie vor der letzten
  for(const id of GK_IDS){const w=gkW(id);if(!w)continue;
    const t={...GK_TAFEL[id][licht?'l'+w:w]},nm=BASE[id]&&BASE[id].n,i=T.findIndex(x=>x.n===nm);
    T.splice(i>=0?i+1:Math.max(0,T.length-1),0,t)}
  return T;
}}

/* ---------- Englisch ---------- */
wrEN({
 'Der Schatten kannte die zweite Strophe. Auf Lyras Zettel steht nur die erste.':'The shadow knew the second verse. Lyra’s note only has the first.',
 'Runhild trägt eine Marke des Ordens, darum blieb mein Siegel still. Ihre Geschichte passte trotzdem nicht zu dem, was ich gelernt habe.':'Runhild wears a badge of the Order, so my seal stayed silent. Even so, her story didn’t match what I was taught.',
 'Elf Türen mit Wurzeln. In meinem Bericht hätten elf Schatten gestanden.':'Eleven doors with roots. My report would have said eleven shadows.',
 'Vierzig Kinder haben nach jemandem gerufen. Jedes nach einem anderen Namen.':'Forty children called out for someone. Each of them a different name.',
 'Das Lied auf dem Zettel':'The Song on the Note','Der Mann an der Brücke':'The Man on the Bridge','Drei Unterschriften':'Three Signatures','Ein Silberstück':'One Silver Coin','Heimweh':'Homesick',
 'Liedband':'Song Ribbon','Wollmütze':'Woolen Cap','Erlenring':'Alder Ring','Bolzenamulett':'Bolt Amulet','Oskars Siegel':'Oskar’s Seal','Marke des Profos':'Provost’s Badge','Altes Silberstück':'Old Silver Coin','Balduins Siegelring':'Balduin’s Signet Ring','Zimtsäckchen':'Cinnamon Pouch','Blaues Glas':'Blue Vial',
 'Runhild':'Runhild','Reiterin Jutta':'Rider Jutta','Lennart':'Lennart','Oskar':'Oskar','Profos Grimbald':'Provost Grimbald','Feldschreiber':'Field Clerk','Balduin':'Balduin','Lagerwache':'Warehouse Guard','Pia':'Pia','Schwester Theda':'Sister Theda','Das Heimweh':'The Homesickness',
 'Neue Aufgabe':'New task','Aufgabe abgeschlossen':'Task complete',
 'Das Echo singt mit fremden Stimmen!':'The Echo sings with stolen voices!','Kopfgeldjäger greifen an!':'Bounty hunters attack!','Runhild lässt niemanden vorbei!':'Runhild lets no one pass!','Der Profos rollt die Ärmel hoch!':'The provost rolls up his sleeves!','Die Lagerwachen greifen an!':'The warehouse guards attack!','Balduin wirft seine Ware!':'Balduin hurls his wares!','Das Heimweh füllt den ganzen Raum!':'The Homesickness fills the entire room!',
 'Was tut Kael?':'What does Kael do?','Lyra gehen lassen':'Let Lyra go to it','Den Schatten vertreiben':'Drive the shadow away',
 'Was sagt Kael zu Brann?':'What does Kael tell Brann?','Er soll unterschreiben':'Tell him to sign','Das Blatt verbrennen':'Burn the sheet',
 'Was verlangt Kael?':'What does Kael demand?','Sie laufen lassen':'Let them go','Sie vor das Kriegsgericht bringen':'Take them to be court-martialed',
 'Was rät Kael ihr?':'What does Kael advise?','Das Buch behalten':'Keep the book','Die Seite verbrennen':'Burn the page',
 'Was geschieht mit dem Heimweh?':'What becomes of the Homesickness?','Es freilassen':'Set it free','Es wieder einschließen':'Lock it away again',
 'Vierunddreißig kleine Kreuze im Schnee. Und eines, das ein Stück abseits steht.':'Thirty-four small crosses in the snow. And one that stands a little apart.',
 'Lyra: Frag Mutter Oda im Kloster Morgenstein nach dem Zettel.':'Lyra: Ask Mother Oda at Morgenstein Monastery about the note.',
 'Lyra: Geh zum alten Steg im Osten des Irrmoors.':'Lyra: Go to the old jetty in the east of the Misty Bog.',
 'Der alte Steg. Die Laterne ist aus, und das Wasser liegt still.':'The old jetty. The lantern is out, and the water lies still.',
 'Lyra: Komm nachts zum alten Steg im Irrmoor. Am Lagerfeuer kannst du warten.':'Lyra: Return to the old jetty in the Misty Bog at night. You can wait at the campfire.',
 'Lyra: Kehr zu Mutter Oda im Kloster zurück.':'Lyra: Return to Mother Oda at the monastery.',
 'Brann: Such in Aurenhall nach einem Hinweis auf den Schützen.':'Brann: Look for a clue about the shooter in Aurenhall.',
 'Brann: Geh zum Bergpass, in den Südwesten.':'Brann: Go to the southwest of the Mountain Pass.',
 'Brann: Runhild wartet auf dem kleinen Steg in Möwenbucht.':'Brann: Runhild is waiting on the small pier in Gull Bay.',
 'Brann: Bring den Beutel zu den Kreuzen am Bergpass.':'Brann: Take the purse to the crosses at the Mountain Pass.',
 'Cassian: Sprich mit der Reiterin Jutta am Grenzweg.':'Cassian: Speak to Rider Jutta on the Border Road.',
 'Cassian: Such Lennart und Oskar in der verlassenen Mine.':'Cassian: Look for Lennart and Oskar in the abandoned mine.',
 'Cassian: Der Feldschreiber in der Sonnenburg braucht den Bericht.':'Cassian: The field clerk at Sunhold Castle needs the report.',
 'Serana: Sieh dir Balduins Stand in Aurenhall an.':'Serana: Take a look at Balduin’s stall in Aurenhall.',
 'Serana: Such Balduins Bücher in Möwenbucht, hinter dem südlichen Haus.':'Serana: Look for Balduin’s books in Gull Bay, behind the southern house.',
 'Serana: Sieh noch einmal bei Balduins Stand in Aurenhall vorbei.':'Serana: Stop by Balduin’s stall in Aurenhall again.',
 'Ivette: Besuch Pia vor der Kathedrale in Aurenhall.':'Ivette: Visit Pia outside the cathedral in Aurenhall.',
 'Ivette: Finde heraus, wer unter der Kathedrale weint.':'Ivette: Find out who is crying beneath the cathedral.',
 'Ivette: Sieh noch einmal nach Pia.':'Ivette: Look in on Pia again.',
 'Lyras Lied':'Lyra’s Song','Branns Brücke':'Brann’s Bridge','Cassians Soldaten':'Cassian’s Soldiers','Seranas Buch':'Serana’s Book','Ivettes Heimweh':'Ivette’s Homesickness',
 'Lyra sucht die Frau, die sie als Kind vor das Kloster gelegt hat. Im Moor singt etwas ihr Lied. Ich passe auf sie auf.':'Lyra is looking for the woman who left her at the monastery as a baby. Something in the bog is singing her song. I’ll look after her.',
 'Auf dem Steg stand ein Schatten und hielt den Kopf schief, als würde er sich freuen. Ich weiß nicht, warum ich das aufschreibe.':'A shadow stood on the jetty and tilted its head, as if it were glad. I don’t know why I’m writing this down.',
 'Almut. Sie hat zwanzig Winter lang auf ihre Tochter gewartet. Und ich habe Lyra gesagt, sie soll sich hinter mich stellen.':'Almut. She waited twenty winters for her daughter. And I told Lyra to get behind me.',
 'Jemand hat auf Brann geschossen und ihm Geld dafür gegeben. Er sagt, er weiß, wofür. Mir sagt er es nicht.':'Someone shot at Brann and gave him money for it. He says he knows what it’s for. He won’t tell me.',
 'Brann hat vor zwölf Jahren eine Brücke gesperrt, damit der Orden seine Arbeit tun konnte. Er schläft seitdem schlecht. Ich dachte, das kommt vom Bier.':'Twelve years ago, Brann blocked a bridge so that the Order could do its work. He has slept badly ever since. I thought it was the beer.',
 'Brann stand auf der Brücke. Ich kam von der anderen Seite. Nicht in Erlenbruch. Aber überall sonst.':'Brann stood on the bridge. I came from the other side. Not in Erlenbruch. But everywhere else.',
 'Zwei von Cassians Leuten sind fahnenflüchtig. Er will, dass sie ein ordentliches Gericht bekommen. Er glaubt fest daran, dass es eines gibt.':'Two of Cassian’s men have deserted. He wants them to get a proper trial. He firmly believes there is such a thing.',
 'Zwei Männer haben sich vor drei Schatten gestellt. Einer der Schatten hat gehustet.':'Two men stood in front of three shadows to protect them. One of the shadows coughed.',
 'Lennart und Oskar haben hingesehen und sind gegangen. Mehr hat es nicht gebraucht. Ich hatte zehn Jahre Zeit dafür.':'Lennart and Oskar looked, and then they left. That was all it took. I had ten years to do it.',
 'Serana will ein Rechnungsbuch stehlen. Sie sagt, es sei wertvoll. Sie hat dabei eine Münze fallen lassen. Das passiert ihr nie.':'Serana wants to steal a ledger. She says it’s valuable. She dropped a coin while saying so. That never happens to her.',
 'Ein Kind hat dem Orden elf Türen gezeigt und ein Silberstück dafür bekommen. Es hielt das für ein Spiel.':'A child showed the Order eleven doors and was paid one silver coin. The child thought it was a game.',
 'Serana war acht. Mir hat Aurelian auch immer gesagt, ich hätte gut gezählt.':'Serana was eight. Aurelian always told me, too, how well I had counted.',
 'Ivette besucht eine Novizin, die ihr geschrieben hat. Es geht um Heimweh. Das Licht nimmt es uns am ersten Tag. Ich bin froh darüber.':'Ivette is visiting a novice who wrote to her about homesickness. The Light takes it from us on the first day. I’m glad it does.',
 'Unter der Kathedrale stehen Gläser mit Namen. Auf einem steht meiner. Ein Hof, ein Apfelbaum, ein Lied. Ich habe niemandem davon erzählt.':'Beneath the cathedral there are vials with names on them. One of them is mine. A farmyard, an apple tree, a song. I haven’t told anyone.',
 'Sie haben uns nicht das Heimweh genommen. Sie haben uns genommen, wonach wir Heimweh hatten.':'They didn’t take our homesickness. They took what we were homesick for.',
 'Lyra und Almut':'Lyra and Almut','Der alte Steg':'The Old Jetty','Erlenbruch':'Erlenbruch','Lennart und Oskar':'Lennart and Oskar','Elf Türen':'Eleven Doors','Der Schlafsaal':'The Dormitory',
 'Im Irrmoor steht eine Hütte auf einem Steg. Lyra kennt das Lied jetzt ganz. Es hat vier Strophen, und in der letzten geht das Tor auf.':'In the Misty Bog a hut stands beside a jetty. Lyra knows the whole song now. It has four verses, and in the last one the gate opens.',
 'Lyra ging noch oft zum alten Steg. Sie trug die Wollmütze und sang laut. Im dritten Winter sang jemand mit.':'Lyra often went back to the old jetty. She wore the woolen cap and sang out loud. In the third winter, someone joined in.',
 'Im Irrmoor stellt eine Frau jeden Abend ein Licht auf den Steg. Sie singt beide Strophen. Sie sagt, morgen kommt ihre Tochter wieder.':'In the Misty Bog a woman sets a light on the jetty every evening. She sings both verses. She says her daughter is coming back tomorrow.',
 'Brann baute die Brücke bei Erlenbruch neu, breit genug für zwei Wagen. Runhild sah ihm dabei zu. Am dritten Tag reichte sie ihm Nägel.':'Brann rebuilt the bridge at Erlenbruch, wide enough for two carts. Runhild watched him work. On the third day, she handed him nails.',
 'Brann fragte in jedem Dorf nach Erlenbruch. Er hat neunzehn Namen wieder zusammen. Runhild kennt die anderen, aber er hat sie nie gefunden.':'Brann asked after Erlenbruch in every village. He has pieced together nineteen names. Runhild knows the others, but he never found her.',
 'Runhild legte dem Königsgericht ein Blatt vor, unterschrieben von einem Söldner. Das Gericht verlor es. Sie hat eine Abschrift.':'Runhild laid a sheet of paper before the King’s court, signed by a mercenary. The court lost it. She has a copy.',
 'Am Bergpass taute im Frühjahr der Schnee. Die kleinen Kreuze trieben den Bach hinunter, eines nach dem anderen.':'In spring the snow melted at the Mountain Pass. The little crosses drifted down the stream, one after another.',
 'Lennart und Oskar fanden ein Tal ohne Wappen. Der kleine Junge hustet nicht mehr. Er lernt gerade lügen. Lennart ist ihm keine Hilfe.':'Lennart and Oskar found a valley that flies no banner. The little boy has stopped coughing. He is learning how to lie. Lennart is no help at all.',
 'Cassian grub fünf Gräber vor der alten Mine. Für zwei Männer, eine Frau und zwei Kinder. Er unterschrieb jedes Kreuz mit seinem Namen.':'Cassian dug five graves outside the old mine. For two men, a woman and two children. He signed every cross with his own name.',
 'Zwei Fahnenflüchtige gelten bis heute als vermisst. In der Akte steht: „Keine Spur.“ Cassian wird jedes Mal rot, wenn jemand danach fragt.':'To this day, two deserters are listed as missing. The file says: “No trace.” Cassian blushes every time someone asks about it.',
 'Das Kriegsgericht der Sonnenburg gilt als Vorbild im ganzen Reich. Drei Unterschriften, eine Viertelstunde.':'The court-martial at Sunhold Castle is held up as a model for the whole realm. Three signatures, a quarter of an hour.',
 'Serana ging nach Eschgrund zurück. Sie klopfte an elf leere Türen und sagte jedes Mal ihren Namen. Danach stahl sie im Nachbardorf ein Pferd.':'Serana went back to Eschgrund. She knocked on eleven empty doors and said her name at each one. Then she stole a horse in the next village.',
 'Serana erzählte nie wieder von Eschgrund. Aber jeden Herbst findet der Alte Kreis elf Beutel Gold vor seiner Tür. Es liegt nie ein Zettel dabei.':'Serana never spoke of Eschgrund again. But every autumn the Old Circle finds eleven purses of gold on its doorstep. There is never a note.',
 'Balduin schickt dem Alten Kreis noch immer elf Seiten im Jahr. Auf der letzten stand der nächste Ort. Der Orden fand dort nur leere Häuser.':'Balduin still sends the Old Circle eleven pages a year. The last one named the next village. The Order found only empty houses there.',
 'Balduin wurde Hoflieferant. Seine Löffel liegen in jedem Haus der Siedler. Auf manchen sind noch Namen eingeritzt.':'Balduin became purveyor to the Crown. His spoons are in every settler’s home. Some still have names scratched into them.',
 'Dreiundzwanzig von vierzig Kindern gingen nach Hause. Die anderen blieben bei Theda und lernten backen. Ivette bekam Post von einem Bäcker namens Paul.':'Twenty-three of the forty children went home. The others stayed with Theda and learned to bake. Ivette received a letter from a baker named Paul.',
 'Ivette öffnete die Gläser am Ende doch, eines nach dem anderen, ein ganzes Jahr lang. Ihr eigenes hob sie bis zuletzt auf. Es war Zimt.':'In the end Ivette did open the vials, one by one, for a whole year. She saved her own for last. It was cinnamon.',
 'In der Kathedrale weinen jetzt nachts die Kinder. Man hat es Schwester Theda verboten, sie zu trösten. Sie tut es trotzdem.':'In the cathedral, children now cry at night. Sister Theda has been forbidden to comfort them. She does it anyway.',
 'Pia wurde die jüngste Siegelträgerin des Ordens. Sie hat noch nie geweint. Kael hat ihr das Schwert überreicht.':'Pia became the youngest seal bearer of the Order. She has never cried. Kael handed her the sword.',
 'Pia wurde die jüngste Siegelträgerin des Ordens. Sie hat noch nie geweint. Kaela hat ihr das Schwert überreicht.':'Pia became the youngest seal bearer of the Order. She has never cried. Kaela handed her the sword.',
 'Kaels nächster Befehl führte ins Irrmoor. Dort fand {er|sie} einen Schatten, der an einer Mütze strickte. Sie war fast fertig.':'Kael’s next orders led to the Misty Bog. There {he|she} found a shadow knitting a cap. It was almost finished.'
});
