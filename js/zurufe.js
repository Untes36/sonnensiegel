// Sunseal · Zurufe im Kampf: Die Gefährten reagieren auf das, was gerade passiert. Lyra und Brann zweifeln dabei immer lauter.
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (als letzter Teil vor start.js).
/* Die Sprechblase hält den Kampf nicht an. Neuer Zuruf: eine Zeile in ZU_RUFE unter dem passenden Anlass.
     [Kennung, Stufen, [[Sprecher, Deutsch, Englisch], ...], Bedingung]
     Kennung    steht im Spielstand (S.zu), nicht ändern
     Stufen     0 Kapitel 1 · 1 Kapitel 2 · 2 Kapitel 2 nach zwei Grenzgebieten · 3 Kapitel 3 · 4 Kapitel 4 mit Siegel · x ohne Siegel · '' immer
     Sprecher   Buchstaben wie in UW_WER; alle müssen im Kampf stehen. {N} ist der Held, um den es geht.
     Bedingung  {b:Boss, w:f=>..., o:1 nur solange Kael zum Orden hält, p:1 nur gegen Menschen, die das Siegel als Schatten zeigt}
   Antwortet Kael, dann mit der Stimme des Siegels. Ahnt er die Wahrheit oder hat er den Orden verlassen, bleibt die Antwort weg.
   Lyra trägt ihr Siegel bis zum Nebelwald, Ivette bis zur Höhle: Sie dürfen nicht beschreiben, was es verbirgt. */
if(OPT.zu==null)OPT.zu=1;

const ZU_RUFE={
 // Kael trifft jemanden, der sich zur Flucht wendet
 flieht:[
  ['fL1','0',[['L','Kael, es dreht uns doch den Rücken zu!','Kael, it’s turned its back on us!'],['K','Dann holt es nur Anlauf.','Then it’s just getting a running start.']]],
  ['fL2','0',[['L','Warte! Es will doch weg.','Wait! It’s trying to leave.'],['K','Und morgen kommt es wieder. Mit anderen.','And tomorrow it’ll be back. With others.']]],
  ['fL3','1',[['L','Schon wieder einer, der wegläuft. Fällt dir das nicht auf?','Another one running away. Haven’t you noticed?'],['K','Mir fällt auf, dass sie Angst vor dem Licht haben.','I’ve noticed they’re afraid of the Light.']]],
  ['fL4','1',[['L','Er wollte gehen, Kael. Das war nicht nötig.','It was leaving, Kael. You didn’t have to do that.'],['K','Sicher ist sicher.','Better safe than sorry.']]],
  ['fL5','2',[['L','Hör auf! Er läuft weg, Kael. Er läuft weg!','Stop it! It’s running away, Kael. It’s running away!'],['K','Ein Schatten weniger. Mehr ist es nicht.','One less shadow. That’s all it is.']]],
  ['fL6','2',[['L','Ich heile dich, Kael. Aber nicht dafür.','I’ll heal you, Kael. But not so you can do this.']]],
  ['fL7','2',[['L','Wovor läuft er weg, Kael? Sag es laut.','What is it running from, Kael? Say it out loud.'],['K','Vor dem Licht.','From the Light.'],['L','Vor dir.','From you.']]],
  ['fB1','0',[['B','Von hinten, {Kleiner|Kleine}? So was lernt man also im Orden.','From behind, kid? So that’s what they teach you in the Order.'],['K','Man lernt, nichts entkommen zu lassen.','They teach us to let nothing escape.']]],
  ['fB2','01',[['B','Der wollte gehen. Ich hätte ihn gelassen.','That one wanted to leave. I’d have let it.'],['K','Darum trage ich das Siegel und nicht du.','That’s why I wear the seal and you don’t.']]],
  ['fB3','12',[['B','Im Krieg haben wir Fliehende laufen lassen. Meistens.','In the war, we let them go when they ran. Mostly.'],['K','Das hier ist kein Krieg gegen Menschen.','This isn’t a war against people.']]],
  ['fB4','23',[['B','Genau so sind sie damals durch Kessel gegangen.','This is just how they went through Kessel.'],['K','Das war etwas anderes.','That was different.']],{w:f=>f.kessel}],
  ['fB5','3',[['B','Sag mir jetzt bitte nicht, dass der dich angegriffen hat.','Please don’t tell me that one was attacking you.'],['K','Er hätte es getan.','It would have.']]],
  ['fB6','3',[['B','Lass ihn laufen! Verdammt, lass doch mal einen laufen!','Let it go! Damn it, just once, let one go!'],['K','Schweig, Brann. Das ist ein Befehl.','Quiet, Brann. That’s an order.']]],
  ['fB7','34',[['B','Ich zähle nicht mehr mit, {Kleiner|Kleine}. Du solltest es aber.','I’ve stopped counting, kid. You shouldn’t.']]],
  ['fC1','012',[['C','Sie sammeln sich nur neu, Kael. Ihr tut das Richtige.','They’re only regrouping, Kael. You’re doing the right thing.']],{o:1}],
  ['fC2','3',[['C','Er lief weg. Das machen sie, um uns zu täuschen. Oder?','It was running away. They do that to fool us. Don’t they?'],['K','Genau so ist es.','That’s exactly it.']],{o:1}],
  ['fC3','34',[['C','Muss es wirklich jeder sein, Kael? Auch der, der schon geht?','Does it have to be every one of them, Kael? Even the ones who are leaving?'],['K','Jeder. So lautet der Befehl.','Every one. Those are the orders.']],{o:1}],
  ['fI1','34',[['I','Er war doch schon auf dem Weg fort von uns.','But it was already on its way.'],['K','Dann war er zu langsam.','Then it was too slow.']]],
  ['fI2','4',[['I','Bitte. Lasst nur ein einziges Mal einen gehen.','Please. Just once, let one of them go.']]],
  ['fH1','0123',[['H','Der wollte doch weg! Ich habe ihm extra Platz gemacht!','It was trying to leave! I even made room for it!'],['K','Mach nie wieder Platz, Hasel.','Don’t ever make room again, Hazel.']]],
  ['fV1','1234',[['V','Dem hätte ich einen Vorsprung gelassen.','I’d have given that one a head start.'],['K','Warum?','Why?'],['V','...Nur so.','...No reason.']]],
  ['fS1','1234',[['S','In den Rücken schlägt man nicht. Das war meine erste Lektion.','You don’t strike someone in the back. That was my first lesson.'],['K','Meine war, keinen Schatten laufen zu lassen.','Mine was to never let a shadow get away.']]],
  ['fM1','1234',[['M','Der rennt vor dir weg, Ritterlein. Nicht vor der Hexe. Komisch, was?','It’s running from you, little knight. Not from the witch. Funny, isn’t it?']]],
  ['fR1','1234',[['R','Ich laufe selbst oft weg, Kael. Ich nehme das hier persönlich.','I run away a lot myself, Kael. I’m taking this personally.']]],
  ['fN1','',[['N','*legt die Ohren an und sieht Kael nicht an*','*flattens his ears and won’t look at Kael*']]],
  ['fLx','x',[['L','Hör auf, Kael! Du siehst doch jetzt, wer das ist!','Stop it, Kael! You can see who they are now!']]],
  ['fBx','x',[['B','Jetzt hast du keine Ausrede mehr, {Kleiner|Kleine}.','You’re all out of excuses now, kid.']]],
  ['fTx','x',[['T','Kael. Nimm das Schwert runter. Es ist vorbei.','Kael. Put the blade down. It’s over.']]]],
 // ... und derjenige fällt
 flieht2:[
  ['gL1','0',[['L','...Es wollte doch nur weg.','...It only wanted to get away.'],['K','Jetzt kann es niemandem mehr schaden.','Now it can’t hurt anyone anymore.']]],
  ['gL2','1',[['L','Das war keiner, der kämpfen wollte.','That one didn’t want to fight.'],['K','Bei Schatten weiß man das nie.','You never know with shadows.']]],
  ['gL3','2',[['L','Ich kann das nicht mehr mit ansehen, Kael.','I can’t watch this anymore, Kael.'],['K','Dann sieh ins Licht.','Then look to the Light.']]],
  ['gL4','2',[['L','Sag wenigstens nicht wieder, dass es sein musste.','At least don’t tell me again that you had to.'],['K','Es musste sein.','I had to.']]],
  ['gB1','0',[['B','Na, der kommt nicht wieder.','Well, that one’s not coming back.'],['K','Genau darum geht es.','That’s the whole point.']]],
  ['gB2','12',[['B','Sauber getroffen. Ich bin mir nur nicht sicher, wen.','Clean hit. I’m just not sure who you hit.'],['K','Einen Schatten, Brann. Wen denn sonst?','A shadow, Brann. Who else?']]],
  ['gB3','3',[['B','Dafür bezahlen wir irgendwann. Alle zusammen.','We’ll pay for this someday. All of us.'],['K','Wofür? Ich habe uns beschützt.','For what? I protected us.']]],
  ['gB4','3',[['B','Und? Fühlst du dich jetzt sicherer?','Well? Feel safer now?'],['K','Ja.','Yes.'],['B','Ich nicht.','I don’t.']]],
  ['gC1','01',[['C','Wieder einer weniger! Das Licht ist mit uns!','Another one down! The Light is with us!']],{o:1}],
  ['gC2','234',[['C','Das Licht sei ihm gnädig. ...Und uns.','May the Light have mercy on it. ...And on us.']],{o:1}],
  ['gI1','34',[['I','Ich spreche ein Gebet für ihn. Auch wenn das wohl verboten ist.','I’ll say a prayer for it. Even if that’s probably forbidden.'],['K','Für Schatten betet man nicht.','We don’t pray for shadows.']]],
  ['gH1','0123',[['H','Können wir hier kurz stehen bleiben? Nur ganz kurz.','Can we stop here for a moment? Just a moment.']]],
  ['gV1','1234',[['V','Ich sage nichts.','I’m not saying anything.'],['K','Gut.','Good.'],['V','Nein. Gut ist das nicht.','No. There’s nothing good about it.']]],
  ['gM1','1234',[['M','Ich bin hier die böse Hexe, Ritterlein. Und selbst mir wird gerade kalt.','I’m supposed to be the wicked witch here, little knight. And even I feel cold right now.']]],
  ['gS1','1234',[['S','Darüber werde ich kein Lied singen.','I won’t be singing any songs about that.']]],
  ['gN1','',[['N','*setzt sich hin und schaut dorthin, wo eben noch jemand war*','*sits down and stares at the spot where someone just was*']]],
  ['gLx','x',[['L','Diesmal hast du es gewusst, Kael.','This time you knew, Kael.']]],
  ['gBx','x',[['B','Das war kein Siegel. Das warst du.','That wasn’t the seal. That was you.']]]],
 // Kael lässt einen Fliehenden ziehen
 ziehen:[
  ['zL1','0',[['L','Danke, Kael.','Thank you, Kael.'],['K','Es trägt die Angst vor dem Licht zu den anderen. Das genügt.','It’ll carry the fear of the Light back to the others. That’s enough.']]],
  ['zL2','1',[['L','Du hast einen gehen lassen.','You let one go.'],['K','Das Licht kann warten.','The Light can wait.']]],
  ['zL3','23',[['L','Siehst du? Es ging auch so.','See? It didn’t have to end in blood.'],['K','Dieses eine Mal.','Just this once.']]],
  ['zB1','01',[['B','Na bitte. Spart uns allen Arbeit.','There you go. Less work for everyone.'],['K','Gewöhn dich nicht daran.','Don’t get used to it.']]],
  ['zB2','234',[['B','Gut gemacht, {Kleiner|Kleine}. Das meine ich ernst.','Well done, kid. I mean it.']]],
  ['zC1','012',[['C','Ihr lasst ihn laufen? ...Ihr werdet Eure Gründe haben.','You’re letting it run? ...You must have your reasons.']],{o:1}],
  ['zC2','34',[['C','Das muss nicht in den Bericht, Kael.','That doesn’t have to go in the report, Kael.'],['K','Nein. Muss es nicht.','No. It doesn’t.']],{o:1}],
  ['zI1','34',[['I','Danke. Heute Abend ein Gebet weniger.','Thank you. One less prayer to say tonight.']]],
  ['zH1','0123',[['H','Lauf! Also, ich meine: Pfui, weg mit dir!','Run! I mean, um: Shoo, go away!']]],
  ['zV1','1234',[['V','Gute Wahl.','Good choice.'],['K','Er war die Mühe nicht wert.','It wasn’t worth the trouble.'],['V','Wenn du das sagst.','If you say so.']]],
  ['zS1','1234',[['S','Wer Fliehende schont, muss sich nachts nichts vorwerfen.','Spare those who flee, and you’ll sleep better at night.']]],
  ['zM1','1234',[['M','Sieh an. Das Ritterlein kann auch anders.','Well, well. So the little knight has another side.']]],
  ['zR1','1234',[['R','Weglaufen ist eine Kunst, Kael. Schön, dass du sie achtest.','Running away is an art, Kael. Nice to see you respect it.']]],
  ['zN1','',[['N','*sieht dem Fliehenden nach und wedelt einmal*','*watches them go and wags his tail once*']]],
  ['zLx','x',[['L','Danke, Kael. Diesmal hast du hingesehen.','Thank you, Kael. This time you really looked.']]],
  ['zBx','x',[['B','So fängt es an, {Kleiner|Kleine}. Mit einem.','That’s how it starts, kid. With one.']]],
  ['zTx','x',[['T','Das ist der Kael, den ich kenne.','That’s the Kael I know.']]]],
 // Nur noch einer steht
 letzter:[
  ['lL1','0',[['L','Nur noch einer. Vielleicht gibt er auf?','Only one left. Maybe it’ll give up?'],['K','Schatten geben nicht auf.','Shadows don’t give up.']]],
  ['lL2','1',[['L','Der Letzte, Kael. Müssen wir wirklich?','The last one, Kael. Do we really have to?'],['K','Ja. Keiner darf übrig bleiben.','Yes. None of them can be left.']]],
  ['lL3','2',[['L','Er ist ganz allein. Sieh ihn doch an!','It’s all alone. Just look at it!'],['K','Ich sehe ihn. Genau darum.','I am looking. That’s why.']]],
  ['lB1','0',[['B','Einer noch. Dann gibt es was zu essen.','One more. Then we eat.']]],
  ['lB2','23',[['B','Einer noch. Den könnte man glatt übersehen.','One left. Be easy enough to miss that one.'],['K','Ich übersehe nichts.','I don’t miss anything.'],['B','...Doch, {Kleiner|Kleine}.','...Yes you do, kid.']]],
  ['lC1','012',[['C','Der Letzte! Bringen wir es zu Ende!','The last one! Let’s finish this!']]],
  ['lC2','34',[['C','Der Letzte. Sollten wir ihn nicht lieber gefangen nehmen?','The last one. Shouldn’t we take it prisoner instead?'],['K','Der Befehl lautet anders.','Those aren’t our orders.']],{o:1}],
  ['lI1','34',[['I','Er zittert. Können Schatten frieren?','It’s shaking. Do shadows get cold?'],['K','Er fürchtet das Licht.','It fears the Light.']]],
  ['lR1','1234',[['R','Einer gegen uns alle. Darauf nimmt keiner mehr Wetten an.','One against all of us. No one would take that bet.']]],
  ['lV1','1234',[['V','Wenn ich jetzt huste und keiner hinsieht, ist er weg.','If I cough now and nobody looks, it’ll be gone.'],['K','Ich sehe hin.','I’m looking.']]]],
 // Ein Gegner hat gerade etwas gerufen
 spricht:[
  ['sL1','0',[['L','Hast du das gehört? Das klang fast wie ein Wort.','Did you hear that? It almost sounded like a word.'],['K','Sie ahmen uns nur nach.','They’re just mimicking us.']]],
  ['sL2','1',[['L','Das war ein Satz, Kael. Ein ganzer Satz.','That was a sentence, Kael. A whole sentence.'],['K','Hör ihnen nicht zu.','Don’t listen to them.']]],
  ['sL3','2',[['L','Hörst du es denn wirklich nicht?','Do you really not hear it?'],['K','Ich höre nur Rauschen.','All I hear is noise.']]],
  ['sB1','0',[['B','Der redet ganz schön viel für einen Schatten.','Talks an awful lot for a shadow.'],['K','Nicht hinhören.','Don’t listen.']]],
  ['sB2','12',[['B','Ich verstehe jedes zweite Wort. Das reicht mir schon.','I catch every other word. That’s plenty for me.']]],
  ['sB3','3',[['B','Soll ich dir das übersetzen, {Kleiner|Kleine}?','Want me to translate that for you, kid?'],['K','Nein.','No.'],['B','Dachte ich mir.','Didn’t think so.']]],
  ['sC1','012',[['C','Lasst Euch nicht täuschen, Kael. So locken sie uns an.','Don’t be fooled, Kael. That’s how they lure us in.']],{o:1}],
  ['sC2','34',[['C','Ich höre das jetzt nachts. Auch wenn keiner da ist.','I hear that at night now. Even when no one’s there.']]],
  ['sI1','3',[['I','So klingen Kranke, wenn sie um Wasser bitten.','That’s how the sick sound when they ask for water.'],['K','Das ist Einbildung.','You’re imagining it.']]],
  ['sH1','0123',[['H','War das der Wind? Er klang so traurig.','Was that the wind? It sounded so sad.'],['K','Nur der Wind.','Just the wind.']]],
  ['sV1','1234',[['V','Ich weiß, was er gesagt hat.','I know what it said.'],['K','Und?','And?'],['V','Du würdest mir nicht glauben.','You wouldn’t believe me.']]],
  ['sN1','0123',[['N','*spitzt die Ohren und hört auf zu knurren*','*pricks up his ears and stops growling*']]]],
 // Ein Boss zeigt seine zweite Phase
 boss:[
  ['bHi1','',[['L','Er geht gar nicht auf uns los, Kael. Er steht nur vor dem Stall.','He isn’t coming at us, Kael. He’s just standing in front of the barn.'],['K','Weil er dort etwas versteckt.','Because he’s hiding something in there.']],{b:'hirte'}],
  ['bHi2','',[['B','Der will gar nicht gewinnen. Der will Zeit.','That one’s not trying to win. He’s playing for time.'],['K','Dann beeilen wir uns.','Then let’s hurry.']],{b:'hirte'}],
  ['bHa1','',[['L','Er schaut ständig zum Wasser. Worauf wartet er?','He keeps looking at the water. What is he waiting for?'],['K','Auf Verstärkung.','Reinforcements.']],{b:'hauke'}],
  ['bHa2','',[['B','Einer bleibt zurück, damit die anderen wegkommen. So einen kannte ich mal.','One stays behind so the others can get away. I knew someone like that once.']],{b:'hauke'}],
  ['bGu1','',[['L','Er weicht keinen Schritt zurück. Was ist denn hinter ihm?','He won’t take a single step back. What’s behind him?'],['K','Nur Schnee.','Nothing but snow.']],{b:'gunnar'}],
  ['bGu2','',[['C','Haltet durch! Auch ein Riese fällt!','Hold on! Even giants fall!']],{b:'gunnar'}],
  ['bBe1','',[['L','Er schützt die Laterne, Kael. Nicht sich.','He’s protecting the lantern, Kael. Not himself.'],['K','Dann löschen wir sie.','Then we’ll put it out.']],{b:'bertold'}],
  ['bBe2','',[['B','Für ein Irrlicht brennt das verdammt ruhig.','Awfully steady flame for a will-o’-the-wisp.']],{b:'bertold'}],
  ['bHe1','',[['L','Sie hat „Kinder“ gesagt. Ich habe es genau gehört!','She said “children.” I heard it clearly!'],['K','Hexen lügen.','Witches lie.']],{b:'hexe'}],
  ['bHe2','',[['B','Riecht das hier nach Kamille? Seltsames Gift.','Is that chamomile I smell? Funny sort of poison.']],{b:'hexe'}],
  ['bKo1','',[['B','Der hängt an Ketten. Wer hält sich denn einen Dämon im Keller?','He’s in chains. Who keeps a demon in the cellar?'],['K','Jemand, der weiß, was er tut.','Someone who knows what he’s doing.']],{b:'koloss'}],
  ['bKo2','',[['C','Er kennt Euren Namen, Kael! Hört nicht hin!','He knows your name, Kael! Don’t listen!']],{b:'koloss'}],
  ['bAr1','',[['B','Der geht mit einer Feder auf uns los. Mit einer Feder!','He’s coming at us with a quill. A quill!']],{b:'archivar'}],
  ['bAr2','',[['I','Er sieht gar nicht zu uns. Nur zu seinen Büchern.','He isn’t even looking at us. Only at his books.']],{b:'archivar'}],
  ['bLy1','',[['B','Das ist Lyra, verdammt! Lyra!','That’s Lyra, damn it! Lyra!'],['K','Sie hat sich entschieden.','She made her choice.']],{b:'lyra'}],
  ['bLy2','',[['C','Schwester Lyra, bitte! Legt den Stab weg!','Sister Lyra, please! Put down the staff!']],{b:'lyra'}],
  ['bLy3','',[['N','*winselt und läuft zwischen Kael und Lyra hin und her*','*whines and runs back and forth between Kael and Lyra*']],{b:'lyra'}],
  ['bAu1','x',[['L','Sieh ihn dir an, Kael. Ohne sein Siegel ist er nur ein alter Mann.','Look at him, Kael. Without his seal, he’s just an old man.']],{b:'aurelian'}],
  ['bAu2','x',[['B','Der hier ist für Kessel, du Heiliger!','This one’s for Kessel, you saint!']],{b:'aurelian'}],
  ['bAu3','x',[['C','Ich habe Euch geglaubt, Hohepriester! Jedes Wort!','I believed you, High Priest! Every word!']],{b:'aurelian'}],
  ['bAu4','x',[['T','Zusammen, Kael. Wie früher.','Together, Kael. Like old times.']],{b:'aurelian'}]],
 // {N} geht zu Boden
 faellt:[
  ['oL1','',[['L','{N}! Halt durch, ich bin da!','{N}! Hold on, I’m here!']]],
  ['oL2','12',[['L','{N} liegt am Boden! Reicht das noch nicht, Kael?','{N} is down! Isn’t this enough yet, Kael?']],{p:1}],
  ['oB1','',[['B','Steh auf, {N}! Hier wird nicht geschlafen!','Get up, {N}! No sleeping on the job!']]],
  ['oB2','23',[['B','{N} liegt da, und wofür? Für ein Stück Land?','{N} is lying there, and for what? A patch of land?'],['K','Für das Licht.','For the Light.']],{p:1}],
  ['oC1','',[['C','{N} ist gefallen! Schließt die Reihe!','{N} is down! Close ranks!']]],
  ['oI1','',[['I','Macht Platz, ich muss zu {N}!','Make way, I have to get to {N}!']]],
  ['oN1','',[['N','*stellt sich knurrend vor {N}*','*plants himself in front of {N}, growling*']]],
  ['oH1','',[['H','{N}? {N}! Nein, nein, nein!','{N}? {N}! No, no, no!']]],
  ['oV1','',[['V','{N} ist unten! Ich halte sie auf!','{N} is down! I’ll hold them off!']]],
  ['oS1','',[['S','Vor {N} stellen! Da kommt keiner durch!','Get in front of {N}! No one gets through!']]],
  ['oM1','',[['M','Nicht sterben, {N}! Ich habe noch Suppe auf dem Feuer!','No dying, {N}! I’ve still got soup on the fire!']]],
  ['oR1','',[['R','Wehe, {N} stirbt! Ich bekomme noch Geld!','{N} had better not die! I’m still owed money!']]],
  ['oT1','',[['T','{N}! Bleib bei uns!','{N}! Stay with us!']]],
  ['oK1','01234',[['K','{N}! Dafür werden sie büßen!','{N}! They’ll pay for this!']]],
  ['oK2','x',[['K','{N}! Nicht noch jemand. Bitte nicht.','{N}! Not someone else. Please, no.']]]],
 // Kael geht zu Boden
 kael:[
  ['kL1','',[['L','Kael! Nein! Mach die Augen auf!','Kael! No! Open your eyes!']]],
  ['kB1','012x',[['B','{Kleiner|Kleine}! Hoch mit dir!','Kid! On your feet!']]],
  ['kB2','3',[['B','{Kleiner|Kleine}! So hatte ich das nicht gemeint! Steh auf!','Kid! That’s not what I meant! Get up!']]],
  ['kC1','',[['C','Zu Kael! Alle zu Kael!','To Kael! Everyone to Kael!']]],
  ['kI1','',[['I','Kael! Haltet durch, ich komme!','Kael! Hold on, I’m coming!']]],
  ['kN1','',[['N','*heult auf und leckt Kael über das Gesicht*','*howls and licks Kael’s face*']]],
  ['kH1','',[['H','Kael! Steh auf, bitte steh auf!','Kael! Get up, please get up!']]],
  ['kV1','',[['V','Kael ist unten! Alles, was wir haben, jetzt!','Kael is down! Give it everything we’ve got!']]],
  ['kS1','',[['S','Auf die Beine, Kael! Du bist noch nicht fertig!','On your feet, Kael! You’re not done yet!']]],
  ['kM1','',[['M','Ritterlein! Umfallen kannst du zu Hause!','Little knight! You can fall over at home!']]],
  ['kR1','',[['R','Kael! Wer bezahlt mich denn dann?','Kael! Who’s going to pay me now?']]],
  ['kT1','',[['T','Nein! Nicht du, Kael!','No! Not you, Kael!']]]],
 // {N} hat kaum noch LP
 not:[
  ['nL1','',[['L','{N} ist verletzt! Ich brauche einen Moment!','{N} is hurt! I need a moment!']]],
  ['nB1','',[['B','{N} sieht nicht gut aus. Tut mal wer was!','{N} doesn’t look so good. Somebody do something!']]],
  ['nC1','',[['C','Deckt {N}!','Cover {N}!']]],
  ['nI1','',[['I','{N} braucht Heilung, schnell!','{N} needs healing, quickly!']]],
  ['nN1','',[['N','*drängt sich dicht an {N}*','*presses close to {N}*']]],
  ['nH1','',[['H','{N}, nicht umfallen! Nicht umfallen!','{N}, don’t fall over! Don’t fall over!']]],
  ['nV1','',[['V','{N}, hinter mich!','{N}, get behind me!']]],
  ['nS1','',[['S','{N}, zurück! Ich halte sie auf.','{N}, fall back! I’ll hold them.']]],
  ['nM1','',[['M','Jemand sollte {N} flicken. Ich kann nur Suppe.','Someone should patch up {N}. All I can do is soup.']]],
  ['nR1','',[['R','Ducken, {N}! Ducken ist umsonst!','Duck, {N}! Ducking is free!']]],
  ['nT1','',[['T','Zurück, {N}! Ich mache das.','Back, {N}! I’ve got this.']]]],
 // Ein starker Angriff kündigt sich an
 plan:[
  ['pL1','',[['L','Passt auf! Da kommt etwas Großes!','Watch out! Something big is coming!']]],
  ['pB1','',[['B','Da holt jemand aus! Köpfe runter!','That’s a big windup! Heads down!']]],
  ['pC1','',[['C','Haltung! Gleich wird es ernst!','Brace yourselves! Here it comes!']]],
  ['pI1','',[['I','Geht in Deckung, bitte!','Please, take cover!']]],
  ['pN1','',[['N','*sträubt das Fell und knurrt*','*bristles and growls*']]],
  ['pH1','',[['H','Oh nein. Oh nein. Duckt euch!','Oh no. Oh no. Get down!']]],
  ['pV1','',[['V','Das wird groß. Unterbrechen oder ducken!','This’ll be big. Break it up or get down!']]],
  ['pS1','',[['S','Abwehr! Sofort!','Defend! Now!']]],
  ['pM1','',[['M','Festhalten, Ritterlein. Das wird laut.','Hold tight, little knight. This’ll be loud.']]],
  ['pR1','',[['R','Ich wäre jetzt gern ganz woanders.','I’d love to be somewhere else right now.']]],
  ['pT1','',[['T','Jetzt nicht angeben, Kael. Deckung!','No showing off, Kael. Take cover!']]]],
 // {N} hat den Sprecher geheilt
 danke:[
  ['dL1','',[['L','Danke, {N}. Das habe ich gebraucht.','Thank you, {N}. I needed that.']]],
  ['dB1','',[['B','Ah, besser. Ich schulde dir ein Bier, {N}.','Ah, better. I owe you a beer, {N}.']]],
  ['dC1','',[['C','Habt Dank, {N}!','My thanks, {N}!']]],
  ['dI1','',[['I','Danke! Es tut schon viel weniger weh.','Thank you! It hurts a lot less already.']]],
  ['dN1','',[['N','*wedelt einmal und knurrt dann weiter*','*wags his tail once, then goes back to growling*']]],
  ['dH1','',[['H','Das kitzelt! Danke, {N}!','That tickles! Thanks, {N}!']]],
  ['dV1','',[['V','Danke, {N}. Die Hände zittern schon weniger.','Thanks, {N}. My hands are shaking less already.']]],
  ['dS1','',[['S','Gut. Weiter geht es.','Good. Let’s keep going.']]],
  ['dM1','',[['M','Oh, das schmeckt besser als mein eigener Trank.','Ooh, tastes better than my own potion.']]],
  ['dR1','',[['R','Das war hoffentlich umsonst, {N}.','I do hope that was free, {N}.']]],
  ['dT1','',[['T','Danke, {N}. Ich stehe wieder fest.','Thanks, {N}. I’m steady again.']]]],
 // Der Sprecher ist wieder aufgestanden
 auf:[
  ['aL1','',[['L','Ich bin wieder da. Wie lange war ich weg?','I’m back. How long was I out?']]],
  ['aB1','',[['B','Wer hat das Licht ausgemacht?','Who turned out the lights?']]],
  ['aC1','',[['C','Ich stehe! Ich stehe noch!','I’m up! I’m still standing!']]],
  ['aI1','',[['I','Mir ist schwindelig, aber es geht.','I’m dizzy, but I’m all right.']]],
  ['aN1','',[['N','*schüttelt sich und steht wieder*','*shakes himself and gets back up*']]],
  ['aH1','',[['H','Ich habe von Bohnen geträumt.','I dreamed about beans.']]],
  ['aV1','',[['V','Sind noch alle da? Gut.','Is everyone still here? Good.']]],
  ['aS1','',[['S','Ich habe nicht gelegen. Verstanden?','I was never down. Understood?']]],
  ['aM1','',[['M','Eine Hexe stirbt doch nicht vor dem Abendessen.','A witch never dies before supper.']]],
  ['aR1','',[['R','Ist meine Börse noch da? Gut.','Is my purse still here? Good.']]],
  ['aT1','',[['T','Das zählt nicht. Ich bin gestolpert.','That doesn’t count. I tripped.']]]],
 // Kampf gegen echte Ungeheuer
 biest:[
  ['eL1','12',[['L','Das ist wenigstens wirklich ein Ungeheuer.','At least this one really is a monster.']]],
  ['eB1','',[['B','Endlich etwas mit Zähnen. Da weiß man, woran man ist.','Finally, something with teeth. At least you know where you stand.']]],
  ['eC1','',[['C','Ein Kampf, wie er im Buche steht!','A battle right out of the old tales!']]],
  ['eI1','',[['I','Davor hat mich im Spital keiner gewarnt.','No one at the infirmary warned me about this.']]],
  ['eN1','',[['N','*knurrt tief und zeigt die Zähne*','*growls low and bares his teeth*']]],
  ['eH1','',[['H','Das ist nur schlecht gelaunt. Sehr schlecht.','It’s just in a bad mood. A very bad mood.']]],
  ['eV1','',[['V','Feuer oder Eis? Ach, wir probieren einfach alles.','Fire or ice? Oh well, we’ll just try everything.']]],
  ['eS1','',[['S','Ruhig bleiben. Eins nach dem anderen.','Stay calm. One thing at a time.']]],
  ['eM1','',[['M','Das da gibt eine gute Suppe.','That’ll make a fine soup.']]],
  ['eR1','',[['R','Hat das Taschen? Nein? Schade.','Does it have pockets? No? Pity.']]],
  ['eT1','',[['T','Das hier ist wenigstens ehrlich.','At least this is honest.']]]],
 // {N} landet einen Volltreffer (nur gegen echte Ungeheuer und offene Feinde)
 treffer:[
  ['tL1','',[['L','Guter Treffer, {N}!','Good hit, {N}!']]],
  ['tB1','',[['B','Das hat gesessen, {N}!','That one landed, {N}!']]],
  ['tC1','',[['C','Großartig, {N}!','Magnificent, {N}!']]],
  ['tI1','',[['I','Oh! Das war... kräftig.','Oh! That was... forceful.']]],
  ['tH1','',[['H','Autsch. Also, für die anderen.','Ouch. For them, I mean.']]],
  ['tV1','',[['V','Sauber, {N}.','Nice one, {N}.']]],
  ['tS1','',[['S','So macht man das.','That’s how it’s done.']]],
  ['tM1','',[['M','Das hat sogar mir wehgetan.','That even hurt me.']]],
  ['tR1','',[['R','Für den Schlag hätte ich Eintritt verlangt.','I’d have charged admission for that one.']]],
  ['tT1','',[['T','Nicht schlecht, {N}.','Not bad, {N}.']]]]
};
// Je Anlass: p Wahrscheinlichkeit, v Vorrang (höher unterbricht niedriger), frei:1 zählt nicht zur Obergrenze, w ms Verzögerung
const ZU_ART={flieht:{p:1,v:3,frei:1,w:250},flieht2:{p:1,v:3,frei:1,w:450},ziehen:{p:1,v:3,frei:1,w:200},kael:{p:1,v:4,frei:1,w:350},boss:{p:1,v:3,frei:1,w:100},faellt:{p:.8,v:2,w:350},letzter:{p:.6,v:1,w:300},spricht:{p:.35,v:1,w:900},not:{p:.45,v:1,w:300},plan:{p:.4,v:1,w:300},danke:{p:.35,v:0,w:300},auf:{p:.6,v:1,w:500},biest:{p:.3,v:0,w:200},treffer:{p:.25,v:0,w:300}};
const ZU_MAX=[2,4],ZU_PAUSE=1;// höchstens so viele gewöhnliche Zurufe je Kampf [gewöhnlich, Boss], dazwischen so viele Runden Ruhe
const ZU_STUMM=['mondlose'];// Hier spricht nur eine Stimme (js/mutter.js)

for(const a in ZU_RUFE)ZU_RUFE[a]=ZU_RUFE[a].map(([id,st,z,o={}])=>{for(const q of z)I18N_D[q[1]]=q[2];return{id,st,z,...o,ids:[...new Set(z.map(q=>UW_WER[q[0]]))]}});
Object.assign(I18N_D,{'Zurufe im Kampf':'Battle chatter'});
Object.assign(I18N_D,{'Ziehen lassen':'Let them go'});
fRegel('{0} wendet sich zur Flucht!','{0} turns to flee!');
fRegel('{0} will fliehen. „Ziehen lassen“ gibt den Weg frei.','{0} wants to flee. "Let them go" clears the way.');
fRegel('{0} entkommt. Niemand läuft hinterher.','{0} gets away. No one gives chase.');

/* ---------- Auswahl ---------- */
// Wie laut die Zweifel sind
function zuStufe(){if(!S.seal)return'x';if(S.chap<=1)return'0';if(S.chap===2)return c2n()>=2?'2':'1';return S.chap===3?'3':'4'}
// Menschen, die das Siegel als Schatten zeigt; Hunde und Ratten zählen nicht
const zuMensch=e=>!trueF(e.d)&&!(e.lk&&(e.lk.dog||e.lk.mon))&&e.id!=='ratte';
const zuAn=()=>!!B&&OPT.zu!==0&&!!S&&!S.tt&&!S.rb&&!B.wa&&!B.en.some(e=>ZU_STUMM.includes(e.id));
const zuProbe=()=>!!ESC||S.map==='turm';// Arena und Turm: kein Ort für Zweifel
const zuWach=id=>B.pa.some(m=>m.id===id&&m.hp>0&&!(m.sts&&m.sts.schlaf));
const zuFremd=()=>!!S.augen||!!brSeite();// Kael glaubt nicht mehr alles
function zuPasst(r,wen,boss){
  const st=zuStufe();
  return(!r.st||r.st.includes(st))&&(!r.b||r.b===boss)&&(!r.o||!brSeite())&&(!r.p||!zuProbe()&&B.en.some(zuMensch))&&(!r.w||!!r.w(S.flags))&&zuZeilen(r).every(z=>zuWach(UW_WER[z[0]])&&(!wen||UW_WER[z[0]]!==wen.id))}
// Ohne den Glauben ans Siegel fällt Kaels Antwort weg, und alles danach
function zuZeilen(r){if(!zuFremd()||UW_WER[r.z[0][0]]==='kael')return r.z;const i=r.z.findIndex(z=>z[0]==='K');return i<0?r.z:r.z.slice(0,i)}
// art Anlass, wen Held in {N}, wer: nur dieser Held darf sprechen
function zuRuf(art,{wen=null,wer=null,boss=null}={}){
  if(!zuAn())return false;
  const A=ZU_ART[art],z=B.zu=B.zu||{n:0,r:-9};
  if(ZU.r&&ZU.B===B&&ZU.v>=A.v)return false;
  if(!A.frei&&(z.n>=ZU_MAX[B.boss?1:0]||(B.runde||0)-z.r<=ZU_PAUSE&&A.v<2))return false;
  const g=S.zu=S.zu||{},L=ZU_RUFE[art].filter(r=>zuPasst(r,wer?null:wen,boss)&&(!wer||r.ids.length===1&&r.ids[0]===wer.id));if(!L.length)return false;
  // Zuerst, was noch keiner gehört hat. Wiederholt sich alles, wird es seltener.
  const min=Math.min(...L.map(r=>g[r.id]||0));
  if(Math.random()>A.p/(1+min*.6))return false;
  const r=pick(L.filter(r=>(g[r.id]||0)===min));g[r.id]=min+1;
  if(!A.frei){z.n++;z.r=B.runde||0}
  ZU.r=r;ZU.z=zuZeilen(r);ZU.B=B;ZU.v=A.v;ZU.i=0;ZU.name=wen?wen.n:'';ZU.warte=A.w;ZU.rest=0;ZU.offen=0;if(ZU.el)ZU.el.classList.remove('an');
  return true}

/* ---------- Sprechblase ---------- */
const ZU={r:null,B:null,z:null,v:0,i:0,name:'',warte:0,rest:0,offen:0,el:null,wer:null,u:null,lag:null,ruft:null};
function zuEnde(){ZU.r=null;ZU.wer=null;if(ZU.el)ZU.el.classList.remove('an')}
function zuZeile(){
  const[wer,de]=ZU.z[ZU.i],m=B.pa.find(x=>x.id===UW_WER[wer]);
  if(!m||m.hp<=0)return zuEnde();
  if(!ZU.el){ZU.el=document.createElement('div');ZU.el.setAttribute('role','status');document.getElementById('screen').appendChild(ZU.el)}
  const name=gT(ZU.name),text=gT(de).split('{N}').join(name),d=ZU.el;
  d.innerHTML=`<canvas width="64" height="60"></canvas><div><b>${esc(gT(m.n))}</b><p>${esc(text)}</p></div>`;
  const c=d.querySelector('canvas');if(!lebendig(c,{o:lookOf(m)},{text,de}))drawPortrait(c,{o:lookOf(m)},0,exprOf(de));
  d.className='uw zu nt an';ZU.wer=m;ZU.offen=1;ZU.rest=Math.max(1900,900+text.length*48);mumBurst(m.n,text)}
// Läuft in jedem Bild
function zuTick(dt){
  if(!ZU.r)return;
  if(!B||ZU.B!==B||!zuAn())return zuEnde();
  if(ZU.warte>0){ZU.warte-=dt;return}
  // Großaufnahmen und Hinweise haben Vorrang
  if(B.lbk||UI.querySelector('.kh')){if(ZU.el)ZU.el.classList.remove('an');return}
  if(!ZU.offen)return zuZeile();
  ZU.el.classList.add('an');ZU.el.classList.toggle('tief',!!B.autoEl);
  if((ZU.rest-=dt)>0)return;
  if(++ZU.i<ZU.z.length)return zuZeile();
  zuEnde()}
{const alt=uwTick;uwTick=function(dt){alt(dt);zuTick(dt)}}
// Kleines Zeichen über dem, der gerade spricht
{const alt=wkZeichnen;wkZeichnen=function(){alt();const m=ZU.wer;if(!m||!ZU.offen||B.lbk||kaNah()||m.ox||m.oy)return;const i=B.pa.indexOf(m);if(i<0)return;
  const[px,py]=pPos(i),x=Math.round(px+12+(m.ax||0)),y=Math.round(py-20);
  g.fillStyle='#101a50';g.fillRect(x-7,y-5,14,8);g.fillRect(x-6,y-6,12,10);g.fillRect(x-2,y+4,4,2);g.fillStyle='#f6f1e4';g.fillRect(x-6,y-5,12,8);g.fillRect(x-1,y+3,2,2);
  const k=Math.floor(now/220)%4;g.fillStyle='#24348c';for(let j=0;j<3;j++)g.fillRect(x-4+j*3,y-2-(k===j?1:0),2,2)}}

/* ---------- Anlässe ---------- */
{const alt=doCmd;doCmd=async function(u,c){
  const lag=c&&c.t&&B&&B.pa.includes(c.t)&&c.t.hp<=0?c.t:null;ZU.u=u;ZU.lag=lag;
  try{const r=await alt(u,c);if(lag&&B&&lag.hp>0)zuRuf('auf',{wer:lag});return r}finally{ZU.u=ZU.lag=null}}}
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(!B)return alt(t,dmg,isEnemy,o);
  const vor=t.hp;alt(t,dmg,isEnemy,o);if(!B||t.wm||t.hp>=vor||vor<=0)return;
  if(isEnemy){
    if(t.flieht&&ZU.u&&ZU.u.id==='kael'&&!o.poison&&!t.gesagt){if(zuRuf(t.hp<=0?'flieht2':'flieht'))t.gesagt=1}
    else if(o.crit&&ZU.u&&trueF(t.d)&&t.hp>0)zuRuf('treffer',{wen:ZU.u});
    return}
  const s=t.st?t.st.mhp:stats(t).mhp;
  if(t.hp<=0)t.id==='kael'?zuRuf('kael'):zuRuf('faellt',{wen:t});
  else if(t.hp<s*.25&&vor>=s*.25)zuRuf('not',{wen:t})}}
{const alt=healFx;healFx=function(m,v,mp){const r=alt(m,v,mp);
  if(B&&!mp&&ZU.u&&ZU.u!==m&&ZU.lag!==m&&!m.wm&&v>=(m.st?m.st.mhp:stats(m).mhp)*.25)zuRuf('danke',{wen:ZU.u,wer:m});return r}}
{const alt=planStart;planStart=function(...a){const r=alt(...a);zuRuf('plan');return r}}
{const alt=bossRuf;bossRuf=async function(e,k){const r=await alt(e,k);if(k===0&&B)zuRuf('boss',{boss:e.id});return r}}
{const alt=afterHit;afterHit=async function(t){ZU.ruft=t;try{return await alt(t)}finally{ZU.ruft=null}}}
{const alt=bmsg;bmsg=function(t,ms){const r=alt(t,ms),e=ZU.ruft;if(e&&B&&e.hp>0&&S.seal&&!e.d.boss&&!zuProbe()&&zuMensch(e)&&/: »[^*]/.test(t))zuRuf('spricht');return r}}
{const alt=phaseCheck;phaseCheck=async function(){await alt();if(!B||B.zuL||B.boss||B.en.length<2||zuProbe())return;
  const l=aliveEn();if(l.length===1){B.zuL=1;if(zuMensch(l[0])&&S.seal)zuRuf('letzter')}}}
{const alt=gKampfStart;gKampfStart=async function(){await alt();if(B&&!B.boss&&!zuProbe()&&B.en.every(e=>e.d.real))zuRuf('biest')}}

/* ---------- Flucht ---------- */
// Wer fast besiegt ist, dreht sich manchmal um und will weg. Das kostet ihn seinen Zug.
// Dann steht „Ziehen lassen“ im Kampfmenü. Wählt es niemand und bleibt er am Leben, kämpft er danach weiter.
// Höchstens einer je Kampf. Gilt nur für Menschen, die das Siegel als Schatten zeigt, nicht für Bosse, Arena und Turm.
const ZU_FLUCHT_LP=.45,ZU_FLUCHT_P=.6,ZU_FLUCHT_WEG=16;
const zuFluchtOk=e=>!B.zuF&&!e.d.boss&&!e.plan&&e.hp<=e.mhp*ZU_FLUCHT_LP&&zuMensch(e)&&!zuProbe()&&!S.tt&&!S.rb&&!B.wa;
async function zuSchritt(e,dx){const x0=e.x;e.run=1;await anim(260,k=>e.x=x0+dx*k,EASE.o);e.x=x0+dx;e.run=0}
{const alt=enemyTurn;enemyTurn=async function(e){
  if(e.flieht){const w=e.flieht;delete e.flieht;delete e.gesagt;e.back=0;await zuSchritt(e,w.weg);if(!B)return}
  else if(zuFluchtOk(e)&&Math.random()<ZU_FLUCHT_P){
    B.zuF=1;const weg=Math.max(0,Math.min(ZU_FLUCHT_WEG,e.x-2));e.back=1;e.flieht={weg};await zuSchritt(e,-weg);
    if(B){await bmsg(`${eName(e)} wendet sich zur Flucht!`,1000);quiet()}
    return}
  return alt(e)}}
// Ziehen lassen: Er verschwindet aus dem Kampf und zählt nicht als besiegt. Dafür gibt es die halben EP, aber weder Gold noch Beute.
// S.zog zählt mit, wie viele Kael schon hat gehen lassen.
const ZU_ZIEHEN_EP=.5;
const zuFlieher=()=>B&&B.en.find(e=>e.flieht&&e.hp>0&&!(e.sts&&(e.sts.schlaf||e.sts.fessel)))||null;
async function zuZiehen(e){
  delete e.flieht;e.back=1;e.run=1;quiet();sfx('blip');
  const x0=e.ox||0,weg=e.x+x0+e.s*30;await anim(620,k=>e.ox=x0-weg*k,EASE.i);
  e.hp=0;e.run=0;B.en.splice(B.en.indexOf(e),1);(B.weg=B.weg||[]).push(e);S.zog=(S.zog||0)+1;
  updPanel();zuRuf('ziehen');await bmsg(`${eName(e)} entkommt. Niemand läuft hinterher.`,900);quiet()}
