// Sunseal · Orte, die sich durch Kaels Taten verändern: Weidenau, Möwenbucht und Aurenhall
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach aufstand.js, vor monsterbuch.js).
/* Drei frühere Entscheidungen bestimmen, wie ein Ort danach aussieht und welche Aufgabe es dort gibt:
   Weidenau   S.flags.bericht1: 1 „Keine Überlebenden“ unterschrieben (w1), 2 „geflohen“ dazugeschrieben (w2)
   Möwenbucht S.flags.boot:     1 der Patrouille die Richtung gezeigt (m1),  2 geschwiegen (m2)
   Aurenhall  S.flags.auKorn:   1 Korn beim König (a1), 2 verteilt (a2), 3 verbrannt (a3), jeweils nach „Das Brot von Aurenhall“
   Zustand: S.flags['ow_'+id] 1 angenommen, 2 alle drei Stellen besucht, 3 entschieden (nur w1: zurück zum Amtmann), 9 fertig.
            S.flags['owg_'+id] 1 hingesehen, 2 weggesehen. 'owN_'+id: Ankunftsszene gesehen. 'ows_'+id+n: Stelle n besucht.
   Alte Spielstände ohne diese Entscheidungen bleiben, wie sie waren. */

/* ---------- Zustand ---------- */
const OW_FERTIG=9;
const owN=id=>(S&&S.flags['ow_'+id])||0,owG=id=>(S&&S.flags['owg_'+id])||0;
const owDa=()=>!!S&&!S.tt&&!S.rb&&!S.auR&&!!S.flags.hirte;
// Welche Fassung gilt an diesem Ort? '' = unverändert
function owArt(m){
  if(!owDa())return'';const f=S.flags;
  if(m==='dorf')return besiedelt('dorf')&&f.bericht1?'w'+f.bericht1:'';
  if(m==='bucht')return besiedelt('bucht')&&f.boot?'m'+f.boot:'';
  if(m==='stadt')return f.auEnde&&f.auKorn&&!auAktiv()?'a'+f.auKorn:'';
  return'';
}
// Aufgaben gibt es nur, solange Kael das Siegel trägt und noch nicht gegen Aurenhall zieht
const owZeit=()=>owDa()&&!!S.seal&&S.chap>=2&&!S.flags.route&&!S.flags.endB&&!S.flags.endA&&!S.flags.lichtWeg;
Object.assign(RISS_K,{
 owrieke:'Ein Schatten hat sein Brot geteilt. Und ich sollte dafür sorgen, dass der Bericht stimmt.',
 owpferd:'Ein Löffel, eine Pfeife, ein Holzpferd. Was wollen Schatten mit einem Holzpferd?',
 owjannik:'Der kleine Schatten hat auf einen Namen gehört. Also hatte er einmal einen.',
 owflasche:'Fiete konnte den Brief lesen. Ich nicht. Nur einer von uns trägt ein Siegel.',
 owmarken:'Sechs Leute aus der Unterstadt haben heute sechs Familien satt gemacht. Der König hat nie nach ihnen gefragt.',
 owofen:'Ritter des Königs wollten Brot aus den Öfen holen. Und ich stand davor, nicht dahinter.',
 owjobst:'„Ich war es.“ Drei Worte. Das Siegel ist dabei eiskalt geworden.'});

/* ---------- Belohnungen (Schmuck, nicht stärker als andere Funde) ---------- */
Object.assign(EQ,{
 owkreide:{n:'Blaue Kreide',s:'r',who:FQ_ALLE,def:2,mag:3},owmehl:{n:'Mühlsteinanhänger',s:'r',who:FQ_ALLE,atk:1,def:4},
 owfisch:{n:'Der vierte Fisch',s:'r',who:FQ_ALLE,mag:4,spd:1},owmuschel:{n:'Polierte Muschel',s:'r',who:FQ_ALLE,mag:3,spd:2},
 owmarke:{n:'Blechmarke',s:'r',who:FQ_ALLE,def:5},owbrezel:{n:'Brezelanhänger',s:'r',who:FQ_ALLE,atk:2,def:3},ownagel:{n:'Speichernagel',s:'r',who:FQ_ALLE,atk:5}});
for(const k of['owkreide','owmehl','owfisch','owmuschel','owmarke','owbrezel','ownagel'])RZ_NO.add(k);

/* ---------- Neue Leute ---------- */
Object.assign(LK,{
 ortwin:{hair:'#8a8078',hs:'short',skin:'#ecc8a8',a:{t:'robe',c:'#5a3a2a',trim:'#e0c070',sash:'#e0a92c'}},
 rieke:{child:1,hair:'#7a4a2a',hs:'long',skin:'#f2ceb0',a:{c:'#6a8aa8'},legs:'#6a8aa8'},
 ekkehard:{hair:'#4a4038',hs:'short',beard:'#4a4038',skin:'#d8ac88',a:{t:'leder',c:'#4a5038'},legs:'#3a3228',cape:'#3a4030',h:{t:'hut',c:'#3a3428'}},
 elmar:{hair:'#c8a060',hs:'short',beard:'#c8a060',skin:'#e4b08a',a:{t:'kette',c:'#9aa0ac',tab:'#2a5a7a',trim:'#e0a92c'},h:{t:'hut',c:'#2a3a4a'},w:{t:'speer'},legs:'#3a4450'},
 volkmar:{hair:'#3a3430',hs:'short',skin:'#f0d0b4',a:{t:'robe',c:'#4a4a5a',trim:'#b0b0c0'}},
 ottilie:{hair:'#c8803a',hs:'long',hmid:1,fem:1,skin:'#f2c8a4',a:{t:'robe',c:'#a85a3a',trim:'#f4ead8'}},
 hartwig:{hair:'#5a4a3a',hs:'short',beard:'#5a4a3a',skin:'#e8bc98',a:{t:'robe',c:'#7a1a2a',trim:'#e0b040',sash:'#e0b040'},h:{t:'hut',c:'#4a1020'}},
 jobst:{hair:'#b88a50',hs:'short',skin:'#e8c09a',a:{t:'tunic',c:'#d8d0c0',bare:1},legs:'#6a5a4a'}});
Object.assign(NF,{
 ortwin:{f:'tonsur',auge:'klein',iris:'#6a6a5a',alt:1,kette:'#e0b040'},rieke:{f:'zoepfe',auge:'rund',iris:'#6a8a5a',freck:1},
 ekkehard:{f:'wirr',bart:'stoppel',auge:'schmal',iris:'#5a6a4a',stoppel:1,hut:'filz'},elmar:{f:'kurz',bart:'backen',auge:'schmal',iris:'#4a7a9a',hut:'filz',band:'#e0a92c'},
 volkmar:{f:'glatt',auge:'klein',iris:'#5a5a7a'},ottilie:{f:'dutt',auge:'weich',iris:'#7a5a3a',schuerze:'#f0e8dc',freck:1},
 hartwig:{f:'kurz',bart:'spitz',auge:'schmal',iris:'#6a5a3a',breit:2,hut:'feder',feder:'#e0b040',band:'#e0b040'},jobst:{f:'locken',auge:'rund',iris:'#6a7a8a',schuerze:'#b8b0a4'}});
for(const k of['ortwin','rieke','ekkehard','elmar','volkmar','ottilie','hartwig','jobst'])nfAnmelden(k);
Object.assign(PORT,{'Amtmann Ortwin':'ortwin',Rieke:'rieke','Spurensucher Ekkehard':'ekkehard','Strandvogt Elmar':'elmar','Schreiber Volkmar':'volkmar','Bäckerin Ottilie':'ottilie','Kornvogt Hartwig':'hartwig','Geselle Jobst':'jobst','Frau in der Schlange':'waeschfrau'});

/* ---------- Texte: Weidenau ---------- */
const owGesa=()=>S.flags.gesaV!==1;
szNeu({
 owNw1:[['','Weidenau ist voll geworden. Vor den Häusern wehen Sonnenfahnen, und am Brunnen steht ein Tisch mit einem dicken Buch.','Weidenau has filled up. Sun banners fly outside the houses, and by the well stands a table with a thick book on it.'],
  ['','Auf der ersten Seite klebt Kaels Bericht: „Keine Überlebenden. Land frei zur Ansiedlung.“','Kael’s report is pasted to the first page: “No survivors. Land free for settlement.”']],
 oww1a:[['Amtmann Ortwin','{Herr|Herrin} Kael! Dank Eurer Unterschrift ist hier alles in bester Ordnung. Keine Überlebenden, keine Ansprüche. Das spart mir drei Bücher.','{Sir|Lady} Kael! Thanks to your signature, everything here is in perfect order. No survivors, no claims. That saves me three whole books.'],
  ['Amtmann Ortwin','Nur eines stört. Nachts verschwindet Brot. Und die Familie im Haus ganz im Südosten hört Schritte auf dem Dachboden.','There is just one nuisance. Bread goes missing at night. And the family in the far southeastern house hears footsteps in the attic.'],
  ['K','Ist jemand zurückgekommen?','Has someone come back?'],
  ['Amtmann Ortwin','Unmöglich. Es gibt keine Überlebenden, das habt Ihr selbst unterschrieben. Also ist es Ungeziefer. Oder ein Schatten.','Impossible. There are no survivors. You signed it yourself. So it must be vermin. Or a shadow.'],
  ['Amtmann Ortwin','Seht bitte nach. Und falls es kein Ungeziefer ist, sorgt dafür, dass der Bericht wieder stimmt.','Please take a look. And if it isn’t vermin, see to it that the report is accurate again.']],
 oww1noch:[['Amtmann Ortwin','Das Haus ganz im Südosten. Der Dachboden. Und bitte leise, die Leute haben schließlich Steuern bezahlt.','The far southeastern house. The attic. And please be quiet about it. Those people have paid their taxes, after all.']],
 oww1b:[['','Auf dem Dachboden riecht es nach Staub und Äpfeln. Im Gebälk raschelt es, und dann kommt alles auf einmal herunter.','The attic smells of dust and apples. Something rustles in the rafters, and then it all comes down at once.']],
 oww1c:[['','Die Fledermäuse sind fort. An der Wand steht ein Mädchen aus Kreide, so groß wie ein echtes. Daneben ist ein Name geschrieben: Rieke.','The bats are gone. On the wall is a girl drawn in chalk, as tall as a real one. A name is written beside her: Rieke.'],
  ['','Davor hockt ein kleiner Schatten. In der einen Hand hält er ein Stück Brot, in der anderen ein Stück Kreide.','In front of it crouches a small shadow. It holds a piece of bread in one hand and a piece of chalk in the other.'],
  ['Lotte','Nicht! Das ist Rieke! Ich hab nur gesagt, dass sie aus Kreide ist, damit keiner sucht!','Don’t! That’s Rieke! I only said she was made of chalk so nobody would go looking!'],
  ['K','Lotte, komm da weg. Das ist kein Mädchen.','Lotte, get away from there. That is not a girl.'],
  ['Lotte','Doch. Das ist ihr Haus. Sie wollte bloß ihre Kreide holen. Und dann war sie müde.','She is too. This is her house. She only came to get her chalk. And then she got tired.'],
  ['','Der Schatten bricht das Brot durch und hält Lotte die größere Hälfte hin.','The shadow breaks the bread in two and holds out the bigger half to Lotte.']],
 oww1g:[['K','Fledermäuse. Mehr war hier oben nicht. Aber hier kann er nicht bleiben.','Bats. That’s all there was up here. But it can’t stay.'],
  ['Lotte','Gesa wohnt ganz allein im Stall. Sie hat gesagt, sie hätte gern eine Enkelin.','Gesa lives all alone in the barn. She said she’d like to have a granddaughter.',owGesa],
  ['Lotte','Der Stall ist leer, seit sie Gesa geholt haben. Da geht keiner mehr rein. Ich bringe ihr jeden Abend Milch.','The barn’s been empty since they took Gesa. Nobody goes in there anymore. I’ll bring her milk every evening.',()=>!owGesa()],
  ['','Lotte nimmt den kleinen Schatten an der Hand. Unten laufen vier Füße über den Hof. Sie klingen alle gleich.','Lotte takes the small shadow by the hand. Down below, four feet run across the yard. They all sound the same.']],
 oww1s:[['','Kael stößt das Fenster auf und ruft nach dem Amtmann. Unten setzen sich Stiefel in Bewegung.','Kael pushes the window open and calls for the bailiff. Down below, boots begin to move.'],
  ['','Der Schatten wehrt sich nicht. Er legt Lotte die Kreide in die Hand. Dann trägt ihn ein Ritter die Leiter hinunter.','The shadow doesn’t struggle. It puts the chalk in Lotte’s hand. Then a knight carries it down the ladder.'],
  ['Lotte','Sie wollte heute noch die Schuhe fertig malen.','She was going to finish drawing the shoes today.']],
 oww1eg:[['K','Fledermäuse.','Bats.'],['Amtmann Ortwin','Dann stimmt der Bericht. Ihr seid ein Segen für die Verwaltung.','Then the report is accurate. You are a blessing to the administration.'],
  ['K','Wer hat eigentlich vorher in dem Haus gewohnt?','Who lived in that house before, anyway?'],['','Der Amtmann blättert zurück, bis zur ersten Seite.','The bailiff leafs back to the very first page.'],
  ['Amtmann Ortwin','Vorher? Vorher steht hier nichts.','Before? There is nothing in here about before.'],['','In Kaels Handschuh steckt ein Stück blaue Kreide. Jemand muss es dort hineingeschoben haben.','There is a piece of blue chalk in Kael’s glove. Someone must have slipped it in.']],
 oww1es:[['Amtmann Ortwin','Eine Überlebende. Wie unangenehm. Jetzt müsste ich Euren Bericht ändern.','A survivor. How awkward. Now I would have to change your report.'],['','Er taucht die Feder ein und denkt nach. Dann wischt er sie wieder ab.','He dips his quill and thinks. Then he wipes it clean again.'],
  ['Amtmann Ortwin','Nein. Der Bericht stimmt. Sie fährt noch heute nach Aurenhall, und dann stimmt er wieder. Nehmt das für Eure Mühe.','No. The report is accurate. She leaves for Aurenhall today, and then it will be accurate again. Take this for your trouble.']],
 oww1zu:[['Amtmann Ortwin','Keine Überlebenden, keine Rückfragen. So einen Ort hätte ich gern überall.','No survivors, no questions. I wish every village were like this.']],

 owNw2:[['','Zwei Häuser in Weidenau sind mit Brettern vernagelt. Auf dem Zettel steht: „Bewohner geflohen. Ein Jahr und ein Tag.“','Two houses in Weidenau are boarded up. The notice reads: “Residents fled. A year and a day.”'],
  ['','Am Brunnen wartet eine Familie neben ihrem Wagen. Es ist stiller im Dorf, als der König es versprochen hat.','By the well, a family waits beside its cart. The village is quieter than the King promised.']],
 oww2a:[['Amtmann Ortwin','Ihr habt „geflohen“ in Euren Bericht geschrieben, {Herr|Herrin} Kael. Wisst Ihr, was ein einziges Wort anrichten kann?','You wrote “fled” in your report, {Sir|Lady} Kael. Do you know what a single word can do?'],
  ['Amtmann Ortwin','Wer tot ist, dem nimmt der König das Haus. Wer geflohen ist, dem gehört es noch ein Jahr und einen Tag. So steht es im Gesetz.','If a man is dead, the King takes his house. If he has fled, it stays his for a year and a day. That is the law.'],
  ['K','Dann haltet Euch an das Gesetz.','Then follow the law.'],
  ['Amtmann Ortwin','Das tue ich ja! Und gestern lag das hier unter der Mühlentür.','But I am! And yesterday this was lying under the mill door.'],
  ['','Er hält Kael einen Zettel hin. Durch das Siegel sind es nur Kratzer. Der Amtmann seufzt und liest vor:','He holds out a note to Kael. Through the seal it is nothing but scratches. The bailiff sighs and reads aloud:'],
  ['Amtmann Ortwin','„Wir leben. Bitte bringt uns drei Dinge. Vaters Löffel. Großvaters Pfeife. Das Holzpferd. Legt sie nachts an den Weg im Norden.“','“We are alive. Please bring us three things. Father’s spoon. Grandfather’s pipe. The wooden horse. Leave them by the north path at night.”'],
  ['Amtmann Ortwin','Nach dem Gesetz gehören die Sachen ihnen. Aber ich gehe da nachts nicht hin.','By law, those things belong to them. But I’m not going out there at night.']],
 oww2noch:[['Amtmann Ortwin','Der Löffel, die Pfeife, das Holzpferd. Bertram, Wenzel und die kleine Lotte müssten wissen, wo die Sachen sind.','The spoon, the pipe, the wooden horse. Bertram, Wenzel and little Lotte should know where they are.']],
 oww2nacht:[['Amtmann Ortwin','Ihr habt alles? Dann heute Nacht, am Weg im Norden. Ich habe davon nichts gewusst.','You have everything? Then tonight, by the north path. I knew nothing about it.']],
 oww2s1:[['Siedler Bertram','Der Löffel vom Acker? Auf dem Stiel ist ein A. Ich habe ihn poliert. Ich weiß auch nicht, warum.','The spoon from the field? There’s an A on the handle. I polished it. I couldn’t tell you why.'],
  ['Siedler Bertram','Nehmt ihn. Wenn einer danach fragt, ist es ja doch nicht meiner.','Take it. If somebody’s asking for it, then it isn’t mine after all.']],
 oww2s2:[['Der alte Wenzel','Die Pfeife, die auf dem Tisch lag. Ich habe gewusst, dass sie einer vermisst.','The pipe that was lying on the table. I knew somebody was missing it.'],
  ['Der alte Wenzel','Richtet ihm aus, ich habe sie nur einmal geraucht. Guter Tabak.','Tell him I only smoked it once. Good tobacco.']],
 oww2s3:[['Lotte','Mein Pferd? ...Das ist gar nicht meins, oder?','My horse? ...It isn’t really mine, is it?'],['','Lotte flüstert dem Holzpferd etwas ins Ohr. Dann hält sie es Kael hin, mit beiden Händen.','Lotte whispers something in the wooden horse’s ear. Then she holds it out to Kael with both hands.'],
  ['Lotte','Es heißt Krümel. Sag ihnen das. Vielleicht hieß es ja vorher schon so.','His name is Crumb. Tell them that. Maybe that was his name before, too.']],
 oww2tag:[['','Hier beginnt der Weg nach Norden. Auf dem Zettel stand: nachts. Am Lagerfeuer kann Kael warten.','This is where the north path begins. The note said: at night. Kael can wait by the campfire.']],
 oww2f:[['','Kael legt Löffel, Pfeife und Holzpferd ins Gras. Hinter einem Baum räuspert sich jemand.','Kael lays the spoon, the pipe and the wooden horse in the grass. Behind a tree, someone clears their throat.'],
  ['Spurensucher Ekkehard','Nicht erschrecken. Ich bin Spurensucher des Ordens. Wer geflohen ist, den kann man finden. Dafür bezahlt man mich.','Don’t be alarmed. I’m a tracker for the Order. People who have fled can be found. That’s what I’m paid for.'],
  ['Spurensucher Ekkehard','Geht ruhig schlafen, {Herr|Herrin} Kael. Ich warte, wer das hier abholt. Und dann gehe ich ihm einfach nach.','Go and get some sleep, {Sir|Lady} Kael. I’ll wait and see who picks this up. And then I’ll simply follow them.']],
 oww2g:[['K','Heute Nacht wartet hier niemand.','Nobody waits here tonight.'],['Spurensucher Ekkehard','Schade. Männer!','Pity. Men!']],
 oww2g2:[['','Der Spurensucher humpelt davon. Lange passiert nichts. Dann bewegt sich etwas zwischen den Bäumen.','The tracker limps away. For a long time nothing happens. Then something moves among the trees.'],
  ['','Drei Schatten. Der kleinste hebt das Holzpferd auf und drückt es an sich.','Three shadows. The smallest picks up the wooden horse and hugs it tight.'],
  ['K','...Es heißt Krümel.','...His name is Crumb.'],
  ['','Der größte Schatten verneigt sich. Als sie fort sind, steht im Gras ein Säckchen Mehl. Es ist sehr fein gemahlen, und obenauf liegt ein Anhänger.','The tallest shadow bows. When they are gone, a small sack of flour is standing in the grass. It is ground very fine, and on top lies a pendant.']],
 oww2s:[['K','Tut, was Ihr tun müsst.','Do what you have to do.'],['','Am Morgen ist das Gras leer. Löffel, Pfeife und Holzpferd sind fort. Der Spurensucher auch.','In the morning the grass is empty. The spoon, the pipe and the wooden horse are gone. So is the tracker.'],
  ['','Bald darauf nimmt der Amtmann die Bretter von den Türen. Es ist noch lange kein Jahr vergangen. Er schiebt Kael einen Beutel hin und sagt nichts.','Soon after, the bailiff takes the boards off the doors. It has been nowhere near a year. He slides a purse over to Kael and says nothing.']],
 oww2zu:[['Amtmann Ortwin','Noch zweihundertelf Tage. Ich zähle mit. Einer muss es ja tun.','Two hundred and eleven days to go. I’m keeping count. Somebody has to.',()=>owG('w2')===1],
  ['Amtmann Ortwin','Die beiden Häuser sind vergeben. Der Fall ist abgeschlossen. Bitte fragt nicht, wie.','Both houses have been assigned. The case is closed. Please don’t ask how.',()=>owG('w2')===2]],

 owRieke:[['','Der kleine Schatten malt mit Kreide auf die Stallwand. Zwei Mädchen, Hand in Hand.','The small shadow is drawing on the barn wall in chalk. Two girls, hand in hand.',()=>S.seal],
  ['Rieke','Ich bin Rieke. Das Haus mit den zwei Betten war unseres. Lotte darf das eine behalten.','I’m Rieke. The house with the two beds was ours. Lotte can keep one of them.',()=>!S.seal]],
 owDach:[['','Jemand hat die Wand auf dem Dachboden gestrichen. Ganz unten schaut noch ein Kreideschuh heraus.','Someone has painted over the attic wall. At the very bottom, one chalk shoe still peeks out.',()=>owG('w1')===2],
  ['','Auf dem Dachboden steht das Kreidemädchen. Jemand hat ihm Schuhe gemalt.','The chalk girl is still in the attic. Someone has drawn shoes for her.',()=>owG('w1')===1]],
 owBretter:[['','Bretter vor der Tür. Auf dem Zettel steht: „Bewohner geflohen. Ein Jahr und ein Tag.“','Boards across the door. The notice reads: “Residents fled. A year and a day.”']],
 owWarte:[['Siedler','Unser Haus ist zugenagelt. Jetzt schlafen wir im Wagen und warten, ob die Leute zurückkommen. Ich weiß gar nicht, was ich mir wünschen soll.','Our house is boarded up. So we’re sleeping in the cart, waiting to see if the people come back. I don’t even know what to hope for.']],
 owNeuA:[['Siedlerin','Der Ausrufer hat vorgelesen, was Ihr geschrieben habt. „Keine Überlebenden.“ Da haben wir sofort gepackt.','The crier read out what you wrote. “No survivors.” We packed right away.']],
 owNeuB:[['Siedler','Wir sind letzte Woche gekommen. In unserem Haus war der Tisch noch gedeckt. Für sechs. Wir sind nur zu viert.','We came last week. The table in our house was still set. For six. There are only four of us.']],
 owWurzeln:[['','Vor Gesas Stall liegt ein Bündel Wurzeln im Staub. Niemand hat es aufgehoben.','A bundle of roots lies in the dust outside Gesa’s barn. Nobody has picked it up.']]
});

/* ---------- Texte: Möwenbucht ---------- */
szNeu({
 owNm1:[['','Am Strand der Möwenbucht brennt ein Feuer, mitten am Tag. Ordensleute tragen nasses Holz und nasse Kleider hinein.','A fire burns on the beach of Gull Bay in broad daylight. Men of the Order are feeding it wet wood and wet clothes.'],
  ['','Auf dem Wasser liegt der schnelle Kutter. An seinen Bug hat jemand ein kleines Segel gemalt und durchgestrichen.','The fast cutter lies at anchor. Someone has painted a little sail on its bow and crossed it out.']],
 owm1a:[['Strandvogt Elmar','{Herr|Herrin} Kael! Eure Richtung hat gestimmt. Vor den Inseln haben wir das Boot eingeholt.','{Sir|Lady} Kael! You pointed us the right way. We caught up with the boat just off the islands.'],
  ['K','Und die Schatten an Bord?','And the shadows on board?'],
  ['Strandvogt Elmar','Es hat gebrannt. Seitdem spült das Meer Schattengut an. Das muss ins Feuer, bevor die Siedler es finden.','It burned. Ever since, the sea has been washing up shadow goods. They have to go in the fire before the settlers find them.'],
  ['Strandvogt Elmar','Drei Stücke liegen noch da. Meine Leute wollen sie nicht anfassen. Fragt mich nicht, warum. Bringt sie mir ans Feuer.','Three pieces are still lying out there. My men won’t touch them. Don’t ask me why. Bring them to me at the fire.']],
 owm1noch:[['Strandvogt Elmar','Drei Stücke, irgendwo zwischen Norden und Süden am Strand. Alles, was nicht dorthin gehört.','Three pieces, somewhere along the beach between north and south. Anything that doesn’t belong there.']],
 owm1s1:[['','Ein Stück Bordwand. Darauf sind vier Fische gemalt: rot, gelb, grün. Der vierte hat nur einen Umriss.','A piece of planking. Four fish are painted on it: red, yellow, green. The fourth is only an outline.'],['K','Schattengut also.','So this is shadow goods.']],
 owm1s2:[['','Ein Schuh, steif vom Salz. Jemand hat mit viel Geduld eine Schleife daraufgenäht.','A shoe, stiff with salt. Someone sewed a bow onto it, with great patience.'],['','Er passt genau in Kaels Hand.','It fits exactly in Kael’s hand.']],
 owm1s3:[['','Ein Weidenkorb, halb voll Sand. Darin sitzt eine Katze und faucht das Meer an.','A wicker basket, half full of sand. A cat is sitting in it, hissing at the sea.'],['K','Du bist dann wohl auch Schattengut.','Then I suppose you are shadow goods, too.'],['','Die Katze klettert auf Kaels Schulter. Offenbar sieht sie das anders.','The cat climbs onto Kael’s shoulder. Apparently she disagrees.']],
 owm1f:[['','Kael legt die Planke und den Schuh neben das Feuer. Da ducken sich die Flammen, und es wird kalt.','Kael lays the plank and the shoe beside the fire. The flames cower, and it turns cold.'],
  ['','Aus dem Wasser steigen Gestalten ohne Gesicht. Eine davon ist sehr klein.','Figures without faces rise from the water. One of them is very small.']],
 owm1f2:[['','Nur die kleinste ist noch da. Sie greift nicht an. Sie steht vor der Planke und legt den Kopf schief.','Only the smallest is left. It doesn’t attack. It stands in front of the plank with its head tilted.'],
  ['Strandvogt Elmar','Ins Feuer damit, schnell! Dann verschwindet es!','Into the fire with it, quickly! Then it will go away!'],
  ['','Der alte Fischer ist den Strand heruntergekommen. Er ist gerannt, und er kann kaum sprechen.','The old fisherman has come down the beach. He has been running, and he can hardly speak.'],
  ['Alter Fischer','Nein. Gebt es mir. Ich weiß, wer das gemalt hat.','No. Give it to me. I know who painted that.']],
 owm1g:[['Alter Fischer','Jannik. Jeder Fisch sollte eine andere Farbe haben. Für den vierten hat das Blau nicht gereicht.','Jannik. Every fish was supposed to be a different color. He ran out of blue for the fourth.'],
  ['','Er sagt den Namen noch einmal, zum Wasser hin. Dann weint er. Die kleine Gestalt hebt eine Hand, und danach ist dort nur noch Nebel.','He says the name once more, out toward the water. Then he weeps. The small figure lifts a hand, and after that there is only mist.'],
  ['Strandvogt Elmar','Das steht so nicht in meinen Befehlen.','That’s not in my orders.'],['K','Dann schreibt es hinein.','Then write it in.'],
  ['','Am Abend steht hinter den Häusern ein kleines Kreuz. Die Katze zieht bei Fiete ein. Und der Fischer gibt Kael einen Fisch aus Holz, den vierten, noch ohne Farbe.','By evening a small cross stands behind the houses. The cat moves in with Fiete. And the fisherman gives Kael a wooden fish, the fourth, still unpainted.']],
 owm1s:[['','Das Holz zischt. Die kleine Gestalt verschwindet nicht. Sie setzt sich ans Feuer, als wäre ihr kalt.','The wood hisses. The small figure doesn’t go away. It sits down by the fire, as if it were cold.'],
  ['','Sie bleibt, bis die Glut aus ist. Der alte Fischer dreht sich um und geht. Die Katze springt von Kaels Schulter und läuft ihm nach.','It stays until the embers die. The old fisherman turns and walks away. The cat jumps off Kael’s shoulder and runs after him.'],
  ['Strandvogt Elmar','Na also. Sauberer Strand. Hier ist Euer Anteil.','There we go. A clean beach. Here’s your share.']],
 owm1zu:[['Strandvogt Elmar','Das Meer hat seit Tagen nichts mehr gebracht. Mir soll es recht sein.','The sea hasn’t brought anything in for days. Suits me fine.']],
 owKreuz:[['','Ein kleines Kreuz im Gras. Darauf sind drei bunte Fische gemalt und ein leerer.','A small cross in the grass. Three colorful fish are painted on it, and an empty one.',()=>S.seal],
  ['','„Jannik“ steht auf dem Kreuz. Kael bleibt lange davor stehen.','“Jannik”, says the cross. Kael stands before it for a long time.',()=>!S.seal]],

 owNm2:[['','In der Möwenbucht hängen die Boote an Ketten. Am Weg steht ein neues Schild.','In Gull Bay, the boats are in chains. There is a new sign by the road.'],
  ['','Kein Netz trocknet mehr, und der Fischzähler ist abgereist. Es gibt nichts zu zählen.','No nets hang out to dry, and the fish counter has left. There is nothing to count.']],
 owSchild:[['','„Auf Befehl des Königs: Kein Boot verlässt die Bucht, bis das verlorene gefunden ist.“','“By order of the King: No boat shall leave the bay until the missing one is found.”']],
 owm2a:[['Fiete','Psst! Ich hab eine Flasche gefunden. Da ist ein Brief drin! Willst du mal lesen?','Psst! I found a bottle. There’s a letter in it! Want to read it?'],
  ['','Kael faltet das Blatt auf. Die Zeichen kriechen durcheinander wie Käfer.','Kael unfolds the page. The letters crawl over each other like beetles.'],
  ['K','Dämonenschrift.','Demon script.'],['Fiete','Quatsch, das ist bloß krakelig! Ich les es dir vor.','No, it’s not, it’s just messy! I’ll read it to you.'],
  ['Fiete','„Wir sind da. Hier gibt es Möwen und keine Ritter. Tilda hustet. Sagt Hauke, er muss nicht mehr auf uns warten. Ole.“','“We made it. There are seagulls here and no knights. Tilda has a cough. Tell Hauke he doesn’t have to wait for us anymore. Ole.”'],
  ['K','Das Boot. Der Orden sucht es noch immer.','The boat. The Order is still looking for it.'],
  ['Fiete','Wer hustet, braucht eine warme Decke. Und Tee. Und einen, der rudert. Ich darf ja nicht. Fragst du mal rum?','If you’ve got a cough, you need a warm blanket. And tea. And somebody to row. I’m not allowed. Will you ask around?']],
 owm2noch:[['Fiete','Decke, Tee, Ruderer! Wiebke hat Decken, der alte Fischer kocht Tee, und Enno sitzt sowieso nur rum.','Blanket, tea, rower! Wiebke has blankets, the old fisherman makes tea, and Enno’s just sitting around anyway.']],
 owm2nacht:[['Fiete','Heute Nacht? Bei dem Boot mit der Kette? Ich tu so, als ob ich schlafe.','Tonight? By the boat with the chain? I’ll pretend to be asleep.']],
 owm2s1:[['Siedlerin Wiebke','Eine Decke? Im Schrank lag noch eine, mit kleinen Booten darauf. Ich habe sie nie benutzt. Sie kam mir geliehen vor.','A blanket? There was one left in the wardrobe, with little boats on it. I never used it. It felt borrowed.'],
  ['Siedlerin Wiebke','Ich frage nicht, für wen. Sagt mir nur, ob sie warm hält.','I won’t ask who it’s for. Just tell me if it keeps them warm.']],
 owm2s2:[['Alter Fischer','Gegen Husten? Meertang mit Honig. Haukes Rezept.','For a cough? Seaweed and honey. Hauke’s recipe.'],['K','Wer ist Hauke?','Who is Hauke?'],
  ['Alter Fischer','Der alte Mann vom Steg. Ihr seid ihm begegnet.','The old man from the pier. You’ve met him.'],['','Er sagt es ganz ohne Vorwurf. Kael nimmt den Tee und findet keine Antwort.','There is no reproach in his voice. Kael takes the tea and cannot find an answer.']],
 owm2s3:[['Siedler Enno','Rudern? Ich war Schreiber! ...Andererseits sitze ich seit Wochen neben einem Boot und darf nicht hinein.','Row? I was a clerk! ...Then again, I’ve been sitting next to a boat for weeks and I’m not allowed in it.'],
  ['Siedler Enno','Gut. Heute Nacht, bei dem Boot an der Kette. Die Kette ist dann aber Eure Sache.','All right. Tonight, by the boat on the chain. But the chain is your problem.']],
 owm2tag:[['','Das Boot hängt an einer schweren Kette. Am Tag sieht der Posten jeden, der sich nähert. Am Lagerfeuer kann Kael auf die Nacht warten.','The boat hangs on a heavy chain. By day the guard sees anyone who comes near. Kael can wait for nightfall by the campfire.']],
 owBoot:[['','Ein Fischerboot an einer schweren Kette. In der Bank steckt noch eine Angelschnur.','A fishing boat on a heavy chain. There is still a fishing line stuck in the seat.']],
 owm2f:[['','Enno sitzt schon im Boot, Decke und Tee auf den Knien. Kael hebt {das Schwert|die Sense} über die Kette.','Enno is already in the boat, blanket and tea on his knees. Kael raises the {sword|scythe} over the chain.'],
  ['Ordensritter','Halt! Wer ist da? ...{Herr|Herrin} Kael? Was macht der Mann in dem Boot?','Halt! Who goes there? ...{Sir|Lady} Kael? What’s that man doing in the boat?'],
  ['Ordensritter','Und was ist das für ein Brief?','And what’s that letter?']],
 owm2g:[['K','Kinderpost.','Children’s mail.'],['','Der Schlag hallt über die ganze Bucht.','The blow rings out across the whole bay.']],
 owm2g2:[['','Die Kette versinkt im Wasser. Enno rudert schief, aber er rudert.','The chain sinks into the water. Enno rows crooked, but he rows.'],
  ['','Nach zwei Nächten ist er zurück. Er hat Blasen an den Händen und grinst. Tilda hat ihm etwas für Kael mitgegeben: eine Muschel, glatt poliert.','Two nights later he is back. He has blisters on his hands and a grin on his face. Tilda gave him something for Kael: a shell, polished smooth.']],
 owm2s:[['','Der Ritter liest lange. Dann rennt er los, und am Steg geht eine Laterne nach der anderen an.','The knight reads for a long time. Then he runs, and one lantern after another lights up along the pier.'],
  ['Siedler Enno','Das haben Kinder geschrieben, Kael.','Children wrote that, Kael.'],
  ['','Der Kutter findet auf der Insel nur eine kalte Feuerstelle. Enno nimmt man trotzdem mit. Ein Schreiber hätte es besser wissen müssen.','All the cutter finds on the island is a cold fire pit. They take Enno away regardless. A clerk should have known better.'],
  ['Ordensritter','Euer Lohn, {Herr|Herrin} Kael. Schade um das Boot.','Your reward, {Sir|Lady} Kael. Shame about the boat.']],
 owPosten:[['Ordensritter','Kein Boot verlässt die Bucht. Auch Eures nicht, {Herr|Herrin} Kael. Falls Ihr eins habt.','No boat leaves the bay. Not even yours, {Sir|Lady} Kael. If you have one.']]
});

/* ---------- Texte: Aurenhall ---------- */
szNeu({
 owNa1:[['','In Aurenhall stehen die Leute Schlange. Unten ist der Speicher voll, und hier oben zählt man Krümel.','People are standing in line in Aurenhall. Down below the granary is full, and up here they are counting crumbs.'],
  ['','Auf einem Tisch liegen Brotmarken aus Blech. Dahinter sitzt ein Schreiber vor einer leeren Liste.','Bread tokens made of tin lie on a table. Behind it sits a clerk with an empty list.']],
 owa1a:[['Schreiber Volkmar','Brotmarken! Seine Majestät ist großzügig. Eine Marke für jeden Namen.','Bread tokens! His Majesty is generous. One token for every name.'],
  ['K','Für jeden, der seinen Namen nennt?','For everyone who gives their name?'],
  ['Schreiber Volkmar','Für jeden, der einen anderen nennt. Wer klagt über das Brot? Wer hatte Freunde in der Unterstadt?','For everyone who gives someone else’s. Who complains about the bread? Who had friends in the lower town?'],
  ['Schreiber Volkmar','Nur sagt es mir keiner. Euch vertrauen sie. Fragt drei von ihnen, und bringt mir, was Ihr hört.','But nobody will tell me. You, they trust. Ask three of them and bring me what you hear.']],
 owa1noch:[['Schreiber Volkmar','Drei Namen, drei Marken. Die Wäscherin, der Siedler auf dem Platz, die Frau in der Schlange. Einer von denen redet immer.','Three names, three tokens. The washerwoman, the settler in the square, the woman in line. One of them always talks.']],
 owa1s1:[['Wäscherin Ute','Einen Namen? ...Der Siedler am Platz. Er hat gesagt, das Brot schmeckt nach Staub.','A name? ...The settler in the square. He said the bread tastes of dust.'],['Wäscherin Ute','Ich habe seit gestern nichts gegessen. Schreibt das bitte nicht dazu.','I haven’t eaten since yesterday. Please don’t write that down.']],
 owa1s2:[['Siedler','Die Wäscherin. Die trägt so ein Band am Handgelenk.','The washerwoman. She wears one of those bands around her wrist.'],['Siedler','Sie hat mir mal ein Hemd geflickt, umsonst. ...Muss ich das unterschreiben?','She mended a shirt for me once, for nothing. ...Do I have to sign that?']],
 owa1s3:[['Frau in der Schlange','Ich weiß keinen Namen. Wirklich nicht.','I don’t know any names. Honestly.'],['','Sie dreht eine leere Schüssel in den Händen.','She turns an empty bowl in her hands.'],['Frau in der Schlange','Dann nehmt meinen. Dann hat wenigstens mein Junge eine Marke.','Take mine, then. That way at least my boy gets a token.']],
 owa1f:[['Schreiber Volkmar','Ihr habt die Namen? Lest vor.','You have the names? Read them out.'],['','Kael sieht auf das Blatt. Die Wäscherin nennt den Siedler. Der Siedler nennt die Wäscherin. Die Frau nennt sich selbst.','Kael looks at the page. The washerwoman names the settler. The settler names the washerwoman. The woman names herself.']],
 owa1g:[['K','Kuno. Jule. Trine. Wendel. Grit. Hannes.','Kuno. Jule. Trine. Wendel. Grit. Hannes.'],['Schreiber Volkmar','Sechs Stück! Fleißig. Und wo wohnen die?','Six! How diligent. And where do they live?'],
  ['K','In der Unterstadt.','In the lower town.'],['Schreiber Volkmar','Da wohnt doch keiner mehr.','But nobody lives there anymore.'],['K','Dann wird sich auch keiner beschweren.','Then nobody will complain.'],
  ['','Sechs Marken klappern auf den Tisch. Am Abend essen sechs Familien, und keiner fehlt. Eine Marke drückt die Frau aus der Schlange Kael in die Hand. Ihr Junge hat ein Loch hineingebohrt.','Six tokens clatter onto the table. That night six families eat, and nobody is missing. The woman from the line presses one token into Kael’s hand. Her boy has drilled a hole in it.']],
 owa1s:[['','Kael liest vor. Der Schreiber schreibt mit und lächelt.','Kael reads them out. The clerk writes them down and smiles.'],['Schreiber Volkmar','Drei Namen, drei Marken. Und etwas Gold für Euch. Der König zahlt gern für Ordnung.','Three names, three tokens. And a little gold for you. The King is happy to pay for order.'],
  ['','Die drei holen ihr Brot ab. Keiner sieht den anderen an. Am nächsten Morgen ist die Schlange kürzer, um genau drei.','The three collect their bread. None of them looks at the others. The next morning the line is shorter. By exactly three.']],
 owa1zu:[['Schreiber Volkmar','Diese sechs aus der Unterstadt holen jede Woche pünktlich ihr Brot. Vorbildlich. Ich habe sie noch nie gesehen.','Those six from the lower town collect their bread on time every week. Exemplary. I’ve never once laid eyes on them.',()=>owG('a1')===1],
  ['Schreiber Volkmar','Die Schlange wird jeden Tag kürzer. Das System funktioniert.','The line gets shorter every day. The system works.',()=>owG('a1')===2]],
 owSchlange:[['Frau in der Schlange','Ich stehe seit gestern hier. Man gewöhnt sich daran. Nur mein Junge nicht.','I’ve been standing here since yesterday. You get used to it. My boy doesn’t.']],
 owSchlange2:[['Bürger','Früher habe ich über die Leute aus der Unterstadt gelacht. Weil sie immer angestanden haben.','I used to laugh at the people from the lower town. Because they were always standing in line.']],

 owNa2:[['','Aurenhall riecht nach Brot. Auf den Tischen am Platz liegen Laibe, und niemand fragt nach Geld.','Aurenhall smells of bread. Loaves lie on the tables in the square, and nobody asks for money.'],
  ['','Nur an der Straße nach Osten steht ein Mann mit einem leeren Karren und einem sehr langen Blatt Papier.','But on the road to the east stands a man with an empty cart and a very long sheet of paper.']],
 owa2a:[['Bäckerin Ottilie','Ihr habt den Speicher geöffnet! Dann gehört das erste Brot Euch.','You’re the one who opened the granary! Then the first loaf is yours.'],['','Es ist noch warm. Kael weiß nicht, wohin damit, und isst es.','It is still warm. Kael doesn’t know what to do with it, and eats it.'],
  ['Bäckerin Ottilie','Schmeckt es? Gut. Der da drüben ist nämlich der Kornvogt, und der will alles zurück. Mit Zinsen.','Is it good? Good. Because that man over there is the grain reeve, and he wants it all back. With interest.'],
  ['K','Das meiste ist doch längst gegessen.','But most of it has already been eaten.'],['Bäckerin Ottilie','Das stört ihn nicht. Warnt die Leute, bevor er klopft. Ute, die Siedlerin am Brunnen und die Torwache.','That won’t bother him. Warn people before he knocks. Ute, the settler woman by the fountain, and the gate guard.'],
  ['K','Die Wache?','The guard?'],['Bäckerin Ottilie','Wachen haben auch Kinder.','Guards have children, too.']],
 owa2noch:[['Bäckerin Ottilie','Ute, die Siedlerin am Brunnen, die Torwache. Schnell, bevor er mit seinem Blatt fertig ist!','Ute, the settler woman by the fountain, the gate guard. Quickly, before he gets to the end of that sheet!']],
 owa2nacht:[['Bäckerin Ottilie','Er kommt hier herüber. Kael, tut etwas. Oder nehmt Euch wenigstens noch ein Brot.','He’s coming this way. Kael, do something. Or at least have another loaf.']],
 owa2s1:[['Wäscherin Ute','Meins liegt in der Waschbütte, unter den Hemden der Palastwache. Da sucht er bestimmt nicht.','Mine’s in the washtub, under the palace guards’ shirts. He’ll never look there.']],
 owa2s2:[['Siedlerin','Zurückgeben? Es ist erst in den Topf gegangen und dann in die Kinder.','Give it back? It went into the pot, and then it went into the children.'],['Siedlerin','Wir wollten nur nach Weidenau, weil es hier nichts gab. Jetzt gibt es hier etwas. Ich habe den Wagen wieder ausgepackt.','We only wanted to go to Weidenau because there was nothing here. Now there is something here. I’ve unpacked the cart again.']],
 owa2s3:[['Wache','Korn? Ich habe kein Korn gesehen. Und ich kaue auch nicht.','Grain? I haven’t seen any grain. And I’m not chewing, either.'],['','Aus seinem Helm rieseln Krümel.','Crumbs trickle out of his helmet.']],
 owa2f:[['Kornvogt Hartwig','Drei Häuser, dreimal dieselbe Ausrede. Jemand hat sie gewarnt.','Three households, the same excuse three times. Somebody warned them.'],
  ['Kornvogt Hartwig','Das Korn gehört dem König. Wer es gegessen hat, hat gestohlen. Zur Not holen meine Männer es aus dem Ofen.','The grain belongs to the King. Whoever ate it is a thief. If need be, my men will take it out of the ovens.']],
 owa2g:[['K','Ich habe das Tor geöffnet. Also holt es Euch bei mir.','I opened the gate. So come and get it from me.']],
 owa2g2:[['','Der Kornvogt sieht sein langes Blatt an. Dann faltet er es zusammen, bis es ganz klein ist, und geht.','The grain reeve looks at his long sheet. Then he folds it up until it is very small, and leaves.'],
  ['Bäckerin Ottilie','So. Und jetzt esst, bevor es kalt wird. Das hier ist für Euch. Nicht essen, umhängen!','There. Now eat, before it gets cold. This one’s for you. Don’t eat it, wear it!']],
 owa2s:[['','Die Waschbütte. Der Topf. Der Helm. Kael zeigt auf eins nach dem anderen.','The washtub. The pot. The helmet. Kael points to one after another.'],['Kornvogt Hartwig','Das Reich dankt. Und ein Zehntel für den ehrlichen Finder.','The realm thanks you. And a tenth for the honest finder.'],
  ['','Bis zum Abend sind die Tische leer. Ottilie löscht den Ofen. Sie sagt nichts zu Kael. Sie wischt nur die Krümel vom Brett.','By evening the tables are bare. Ottilie puts out the oven. She says nothing to Kael. She only wipes the crumbs off the board.']],
 owa2zu:[['Bäckerin Ottilie','Nehmt, nehmt! Der Kornvogt war heute auch da. Er hat bezahlt. Und nicht aufgeschrieben, wie viel.','Help yourself! The grain reeve came by today, too. He paid. And he didn’t write down how much.',()=>owG('a2')===1],
  ['Bäckerin Ottilie','Heute gibt es nichts. Morgen auch nicht.','There’s nothing today. Nothing tomorrow, either.',()=>owG('a2')===2]],
 owHartwig:[['Kornvogt Hartwig','Achttausend Scheffel. Ich finde jeden einzelnen. Ich habe Zeit.','Eight thousand bushels. I will find every last one. I have time.']],
 owEsser:[['Junge','Ich weiß jetzt, was mein Lieblingsessen ist. Brot!','I know what my favorite food is now. Bread!',()=>owG('a2')!==2],['Junge','Hast du noch was von dem Brot? Nur ein bisschen?','Do you have any of that bread left? Just a little?',()=>owG('a2')===2]],

 owNa3:[['','Über Aurenhall hängt noch immer Rauch. Auf dem Markt gibt es Nägel, Asche und Gerüchte, aber kein Brot.','Smoke still hangs over Aurenhall. At the market there are nails, ashes and rumors, but no bread.'],
  ['','Auf dem Platz steht ein Pranger. „Brandstifter“ hat jemand darübergeschrieben. Kael bleibt stehen.','A pillory stands in the square. Someone has written “Arsonist” above it. Kael stops.']],
 owa3a:[['Geselle Jobst','Wollt Ihr auch etwas werfen? Obst ist aus. Sie nehmen jetzt Kohle.','Do you want to throw something, too? They’re out of fruit. They’re using coal now.'],['K','Was hast du getan?','What did you do?'],
  ['Geselle Jobst','Den Speicher angezündet. Sagen sie. Ich bin Bäcker! Ich habe Säcke herausgetragen, bis mir die Haare gebrannt haben.','Set fire to the granary. So they say. I’m a baker! I was carrying out sacks until my hair caught fire.'],
  ['','Kael sieht auf {seine|ihre} Hände. Unter den Nägeln ist noch immer Ruß.','Kael looks down at {his|her} hands. There is still soot under the fingernails.'],
  ['Geselle Jobst','Drei Leute wollen mich gesehen haben. Die Wäscherin, der Siedler am Platz, die Novizin vor dem Dom. Morgen früh hängen sie mich.','Three people say they saw me. The washerwoman, the settler in the square, the novice outside the cathedral. They’re hanging me at dawn.']],
 owa3noch:[['Geselle Jobst','Die Wäscherin, der Siedler, die Novizin. Ich bin ihnen nicht böse. Ich wüsste nur gern, wen sie wirklich gesehen haben.','The washerwoman, the settler, the novice. I’m not angry with them. I’d just like to know who they really saw.']],
 owa3s1:[['Wäscherin Ute','Ich habe jemanden im Rauch gesehen. Der Hauptmann hat gefragt, ob es der Geselle war. Er hat sehr laut gefragt.','I saw somebody in the smoke. The captain asked if it was the journeyman. He asked very loudly.']],
 owa3s2:[['Siedler','Er hat nach Rauch gerochen! ...Gut, wir haben alle nach Rauch gerochen. Aber einer muss es ja gewesen sein.','He smelled of smoke! ...Well, we all smelled of smoke. But it has to have been somebody.']],
 owa3s3:[['Novizin Clara','Da war eine Gestalt mit einer Fackel. In einer Rüstung, glaube ich.','There was a figure with a torch. In armor, I think.'],['','Sie sieht Kaels Rüstung an. Dann sieht sie sehr schnell auf den Boden.','She looks at Kael’s armor. Then, very quickly, she looks at the ground.'],['Novizin Clara','Es war bestimmt der Geselle.','I’m sure it was the journeyman.']],
 owa3tag:[['','Am Tag stehen zu viele Leute um den Pranger. Kael muss nachts wiederkommen. An einem Lagerfeuer lässt sich die Zeit abwarten.','By day there are too many people around the pillory. Kael will have to come back at night. A campfire is a good place to wait.']],
 owa3f:[['','Nachts ist der Platz leer, bis auf zwei Wachen und den Mann am Pranger.','At night the square is empty, but for two guards and the man in the pillory.'],['Geselle Jobst','Ihr schon wieder. Habt Ihr sie gefragt?','You again. Did you ask them?'],
  ['K','Keiner hat dich gesehen. Nicht einer.','Nobody saw you. Not one of them.'],['Geselle Jobst','Und Ihr? Habt Ihr jemanden gesehen?','And you? Did you see anyone?']],
 owa3g:[['K','Ich war es.','It was me.'],['','Jobst lacht. Dann hört er damit auf.','Jobst laughs. Then he stops.'],['Geselle Jobst','Da drin war Brot für fünf Winter.','There was bread for five winters in there.'],['K','Ich weiß.','I know.'],
  ['','Kael schlägt das Schloss auf. Die beiden Wachen haben jedes Wort gehört.','Kael smashes the lock. The two guards have heard every word.']],
 owa3g2:[['Geselle Jobst','Ich bedanke mich nicht. Aber ich lebe. Das ist mehr, als ich heute Mittag hatte.','I’m not going to thank you. But I’m alive. That’s more than I had at noon.'],
  ['','Bevor er geht, drückt er Kael etwas in die Hand: einen verbogenen Nagel aus dem Speichertor. „Damit Ihr es nicht vergesst“, sagt er.','Before he leaves, he presses something into Kael’s hand: a bent nail from the granary gate. “So you won’t forget,” he says.']],
 owa3s:[['','Kael schweigt. Jobst nickt, als hätte er nichts anderes erwartet.','Kael says nothing. Jobst nods, as if he had expected nothing else.'],['','Am Morgen läutet eine einzelne Glocke. Danach spricht in Aurenhall niemand mehr von dem Feuer.','At dawn a single bell rings. After that, nobody in Aurenhall speaks of the fire again.'],
  ['','Am Tor wird die Belohnung ausgezahlt. Kael steht auf der Liste der Zeugen.','The reward is paid out at the gate. Kael is on the list of witnesses.'],['K','Einer musste es gewesen sein.','It had to have been somebody.']],
 owPranger:[['','Der Pranger ist leer. Das Schloss liegt zerschlagen auf dem Pflaster, und niemand räumt es weg.','The pillory is empty. The lock lies smashed on the cobbles, and nobody clears it away.',()=>owG('a3')===1],
  ['','Der Pranger ist leer. Jemand hat „Brandstifter“ abgewischt. Man kann es noch lesen.','The pillory is empty. Someone has wiped off “Arsonist”. You can still read it.',()=>owG('a3')===2]],
 owWeg:[['Bürger','Wir gehen nach Süden. Im Winter gibt es hier nichts mehr zu essen. Wer immer das war, hat uns alle vertrieben.','We’re heading south. Come winter there’ll be nothing left to eat here. Whoever did it has driven us all out.']],
 owAsche:[['','Asche, vom Wind bis auf den Platz getragen. Ein Kind hat eine Sonne hineingemalt.','Ash, carried all the way to the square by the wind. A child has drawn a sun in it.']]
});

/* ---------- Was die Leute im Ort dazu sagen ----------
   [Figur, Fassung, Bedingung, Name, Deutsch, Englisch]; der neue Satz wechselt sich mit den alten ab. statt: der alte passt nicht mehr. */
const OW_SATZ=[
 ['gesa','w1',0,'Witwe Gesa','Nach Eurem Bericht bin ich tot, {Ritter|Ritterin}. Tote bekommen kein Brot. Ich habe nachgefragt.','According to your report I’m dead, {sir knight|my lady}. The dead don’t get any bread. I asked.'],
 ['wenzel','w1',0,'Der alte Wenzel','Im Buch vom Amtmann steht, hier hat nie jemand gewohnt. Dann hat die Bank sich wohl selbst glatt gesessen.','The bailiff’s book says nobody ever lived here. I suppose the bench wore itself smooth, then.'],
 ['ordenswa','w1',0,'Dorfwache','Achtzehn Familien sind es jetzt. Keine Überlebenden, keine Rückfragen. Der ruhigste Posten im ganzen Reich.','That makes eighteen families now. No survivors, no questions. The quietest post in the whole realm.',1],
 ['lotte','w1',()=>owG('w1')===1,'Lotte','Rieke und ich haben ein Geheimnis. Ich darf es dir nicht sagen. Aber du weißt es ja schon!','Rieke and I have a secret. I’m not allowed to tell you. But you already know it!',1],
 ['lotte','w1',()=>owG('w1')===2,'Lotte','Ich will nicht mehr Fangen spielen.','I don’t want to play catch anymore.',1],
 ['gesa','w2',0,'Witwe Gesa','„Geflohen“ habt Ihr geschrieben. Ich habe es mir vorlesen lassen. Zweimal.','You wrote “fled”. I had it read to me. Twice.'],
 ['grete','w2',0,'Müllerin Grete','Der Müller vor mir ist vielleicht gar nicht tot? Dann mahle ich lieber besonders fein. Falls er nachsehen kommt.','So the miller before me might not be dead? Then I’d better grind it extra fine. In case he comes to check.'],
 ['ordenswa','w2',()=>owG('w2')!==2,'Dorfwache','Elf Familien sind da, und zwei Häuser sind zugenagelt. Alles wegen einem Wort in Eurem Bericht.','Eleven families are here, and two houses are boarded up. All because of one word in your report.',1],
 ['bertram','w2',()=>owG('w2')===1,'Siedler Bertram','Auf dem Zaun liegt jeden Morgen etwas weniger. Jetzt holt es also doch jemand ab.','Every morning there’s a little less on the fence. So somebody is coming to collect it after all.',1],
 ['lotte','w2',()=>owG('w2')===1,'Lotte','Krümel ist wieder zu Hause. Ich hab gehört, wie er gewiehert hat. Fast.','Crumb is back home. I heard him neigh. Almost.',1],
 ['lotte','w2',()=>owG('w2')===2,'Lotte','Der Mann mit der Laterne ist wiedergekommen. Krümel hatte er nicht dabei. Er wollte nicht sagen, warum.','The man with the lantern came back. He didn’t have Crumb with him. He wouldn’t say why.',1],
 ['altf','m1',()=>!owG('m1'),'Alter Fischer','Ihr habt ihnen gezeigt, wohin. Ich habe es vom Fenster aus gesehen.','You showed them where to go. I saw it from the window.'],
 ['altf','m1',()=>owG('m1')===1,'Alter Fischer','Im Laden in Aurenhall gibt es sieben Sorten Blau. Ich habe mich noch nicht entschieden. Er war da sehr genau.','The shop in Aurenhall has seven kinds of blue. I haven’t decided yet. He was very particular about it.'],
 ['altf','m1',()=>owG('m1')===2,'Alter Fischer','...','...',1],
 ['wiebke','m1',0,'Siedlerin Wiebke','Der Wind vom Strand riecht nach Rauch. Ich habe gefragt, was sie verbrennen. Holz, haben sie gesagt.','The wind from the beach smells of smoke. I asked what they were burning. Wood, they said.'],
 ['enno','m1',0,'Siedler Enno','Euer Name stand auf der Liste für das Fanggeld. Hundertzwanzig Gold. Früher habe ich solche Listen geschrieben und nie gefragt, was da gefangen wurde.','Your name was on the bounty list. A hundred and twenty gold. I used to write lists like that. I never asked what had been caught.'],
 ['fiete','m1',()=>owG('m1')===1,'Fiete','Die Katze gehört mir nicht. Sie wartet nur bei mir. Auf eine Fenja, sagt der alte Fischer.','The cat isn’t mine. She’s just waiting at my house. For somebody called Fenja, the old fisherman says.'],
 ['enno','m2',()=>!owG('m2'),'Siedler Enno','Kein Boot darf hinaus. Ich war noch nie so gern Fischer wie jetzt, wo ich es nicht sein darf.','No boat is allowed out. I’ve never enjoyed being a fisherman as much as I do now that I can’t be one.',1],
 ['enno','m2',()=>owG('m2')===1,'Siedler Enno','Ich bin gerudert! Zwei Nächte! Fragt mich nach dem Wind. Fragt mich irgendetwas!','I rowed! For two nights! Ask me about the wind. Ask me anything!',1],
 ['wiebke','m2',()=>owG('m2')!==1,'Siedlerin Wiebke','Heute gab es Muscheln. Gestern auch. Ich habe einen Verdacht, was es morgen gibt.','We had mussels today. And yesterday. I have a suspicion about tomorrow.'],
 ['wiebke','m2',()=>owG('m2')===1,'Siedlerin Wiebke','Die Decke hält warm. Das hat Enno mir gesagt. Mehr wollte ich nicht wissen.','The blanket keeps her warm. Enno told me. That’s all I wanted to know.',1],
 ['altf','m2',()=>owG('m2')!==2,'Alter Fischer','Ihr habt an dem Abend geschwiegen. Das kann nicht jeder.','You kept quiet that evening. Not everyone can do that.'],
 ['fiete','m2',()=>owG('m2')===1,'Fiete','Ich hab Ole geantwortet und ihm König Severus gemalt. Die Krabbe, mein ich.','I wrote back to Ole and drew him King Severus. The crab, I mean.',1],
 ['fiete','m2',()=>owG('m2')===2,'Fiete','Ich hab dir den Brief vorgelesen. Dir. Sonst keinem.','I read that letter to you. Only to you. Nobody else.',1],
 ['skind','a1',0,'Junge','Mama sagt, wenn einer fragt, heiße ich Niemand.','Mama says if anyone asks, my name is Nobody.',1],
 ['sw','a1',0,'Wache','Ich bewache jetzt die Schlange. Keiner drängelt, keiner redet. Mir wäre lieber, sie würden schreien.','I’m guarding the line now. Nobody pushes, nobody talks. I’d rather they shouted.'],
 ['s2','a1',()=>owG('a1')===2,'Siedlerin','Der Siedler vom Platz ist fort. Und die Wäscherin. Wir haben nicht gefragt, wohin.','The settler from the square is gone. So is the washerwoman. We didn’t ask where.',1],
 ['skind','a2',()=>owG('a2')!==2,'Junge','Ich habe heute zweimal gegessen. Zweimal!','I ate twice today. Twice!',1],
 ['skind','a2',()=>owG('a2')===2,'Junge','Der Mann mit dem Karren hat auch mein Brot mitgenommen. Es war schon angebissen.','The man with the cart took my bread, too. I’d already bitten into it.',1],
 ['clara','a2',0,'Novizin Clara','Bruder Benedikt sagt, das Brot ist gestohlen. Es schmeckt aber gar nicht so.','Brother Benedikt says the bread is stolen. It doesn’t taste that way, though.'],
 ['skind','a3',0,'Junge','Meine Haare riechen nach Rauch. Mama hat sie schon dreimal gewaschen.','My hair smells of smoke. Mama’s washed it three times already.',1],
 ['s2','a3',0,'Siedlerin','Wir haben gepackt. Nicht für Weidenau. Einfach nur weg von hier.','We’ve packed. Not for Weidenau. Just to get away from here.',1],
 ['clara','a3',()=>owG('a3')===1,'Novizin Clara','Der Geselle ist entkommen. Heute Nacht habe ich zum ersten Mal wieder geschlafen.','The journeyman escaped. Last night I slept for the first time since.'],
 ['clara','a3',()=>owG('a3')===2,'Novizin Clara','Ich bete für den Gesellen. Mir fällt sein Name nicht ein. Ich glaube, ich habe nie danach gefragt.','I’m praying for the journeyman. I can’t remember his name. I don’t think I ever asked.']
];
for(const z of OW_SATZ)if(z[4]!=='...')I18N_D[z[4]]=z[5];

/* ---------- Die Aufgaben ----------
   geber: wer sie stellt · stellen: drei Orte oder Leute · ende: wo entschieden wird (nacht: nur nachts) */
const OW={
 w1:{map:'dorf',n:'Keine Überlebenden',geber:'owamt',stellen:[],ende:'owdach',kampf:null,wahl:['Was erzählt Kael dem Amtmann?','„Nur Fledermäuse.“','Den Schatten melden'],
  ring:'owkreide',riss:'owrieke',gold:150,ruf:1,z:['Weidenau: Amtmann Ortwin am Brunnen hat ein Problem mit deinem Bericht.','','Weidenau: Sieh auf dem Dachboden des Hauses im Südosten nach.','Weidenau: Kehr zu Amtmann Ortwin zurück.']},
 w2:{map:'dorf',n:'Ein Jahr und ein Tag',geber:'owamt',stellen:['bertram','wenzel','lotte'],ende:'owpfad',nacht:1,kampf:[['inquis','ritter'],'Der Spurensucher pfeift seine Männer herbei!'],wahl:['Der Spurensucher setzt sich ins Gras.','Ihn fortjagen','Ihn warten lassen'],
  ring:'owmehl',riss:'owpferd',gold:150,ruf:1,z:['Weidenau: Amtmann Ortwin am Brunnen hat ein Problem mit deinem Bericht.','Weidenau: Such den Löffel, die Pfeife und das Holzpferd.','Weidenau: Leg die drei Dinge nachts an den Weg im Norden. Am Lagerfeuer kannst du warten.']},
 m1:{map:'bucht',n:'Strandgut',geber:'owvogt',stellen:['owplanke','owschuh','owkorb'],ende:'owvogt',kampf:[['nachtmahr','schatten','schatten'],'Die Toten steigen aus dem Wasser!'],vorher:1,wahl:['Das Feuer lodert wieder auf.','Dem alten Fischer geben','Ins Feuer werfen'],
  ring:'owfisch',riss:'owjannik',gold:150,ruf:1,z:['Möwenbucht: Am Strand brennt ein Feuer. Frag den Strandvogt danach.','Möwenbucht: Such am Strand die drei angespülten Stücke.','Möwenbucht: Bring die Fundstücke zu Strandvogt Elmar ans Feuer.']},
 m2:{map:'bucht',n:'Flaschenpost',geber:'fiete',stellen:['wiebke','altf','enno'],ende:'owboot',nacht:1,kampf:[['ritter','inquis'],'Der Posten schlägt Alarm!'],wahl:['Der Posten streckt die Hand nach dem Brief aus.','Die Kette durchschlagen','Ihm den Brief geben'],
  ring:'owmuschel',riss:'owflasche',gold:150,ruf:1,z:['Möwenbucht: Der kleine Fiete winkt dir zu. Er hat etwas gefunden.','Möwenbucht: Besorg eine Decke, Tee und jemanden, der rudert.','Möwenbucht: Komm nachts zu dem Boot an der Kette. Am Lagerfeuer kannst du warten.']},
 a1:{map:'stadt',n:'Eine Marke für jeden Namen',geber:'owvolk',stellen:['ute','s1','owq1'],ende:'owvolk',kampf:null,wahl:['Welche Namen liest Kael vor?','Namen von Leuten, die fort sind','Die drei Namen'],
  ring:'owmarke',riss:'owmarken',gold:200,z:['Aurenhall: Ein Schreiber gibt Brotmarken aus. Sprich mit ihm.','Aurenhall: Frag die drei Leute nach Namen.','Aurenhall: Bring Schreiber Volkmar die Namen.']},
 a2:{map:'stadt',n:'Der Zehnte vom Brot',geber:'owotti',stellen:['ute','s2','sw'],ende:'owhart',kampf:[['kritter','ritter'],'Der Kornvogt winkt seine Männer heran!'],wahl:['Hinter dem Kornvogt warten seine Männer.','Sich vor die Öfen stellen','Ihm die Verstecke zeigen'],
  ring:'owbrezel',riss:'owofen',gold:200,z:['Aurenhall: Bäckerin Ottilie am Platz verschenkt Brot. Sprich mit ihr.','Aurenhall: Warn die drei Haushalte vor dem Kornvogt.','Aurenhall: Stell dich dem Kornvogt.']},
 a3:{map:'stadt',n:'Der Brandstifter',geber:'owjobst',stellen:['ute','s1','clara'],ende:'owjobst',nacht:1,kampf:[['ritter','ritter'],'Die Wachen ziehen ihre Schwerter!'],wahl:['Der Geselle wartet auf eine Antwort.','„Ich war es.“','Schweigen und gehen'],
  ring:'ownagel',riss:'owjobst',gold:200,z:['Aurenhall: Am Pranger steht ein Mann. Sprich mit ihm.','Aurenhall: Befrag die drei Zeugen.','Aurenhall: Komm nachts zum Pranger. An einem Lagerfeuer kannst du warten.']}
};
const owSet=(id,n)=>{S.flags['ow_'+id]=n;save()};
const owStelle=id=>OW[id].stellen.findIndex((_,i)=>!S.flags['ows_'+id+(i+1)]);
async function owGeber(id){
  const n=owN(id),q=OW[id];
  if(!owZeit()||n>=OW_FERTIG)return sz('ow'+id+'zu');
  if(!n){await sz('ow'+id+'a');S.flags['owN_'+id]=1;owSet(id,q.stellen.length?1:2);sfx('ok');toast(gT('Neue Aufgabe')+': '+gT(q.n));return}
  if(n===3)return owLohn(id);
  if(n===2&&q.ende===q.geber)return owEnde(id);
  return sz('ow'+id+(n===2&&SZ['ow'+id+'nacht']?'nacht':'noch'));
}
async function owBesuch(id,i){
  await sz('ow'+id+'s'+(i+1));S.flags['ows_'+id+(i+1)]=1;
  const k=OW[id].stellen.filter((_,j)=>S.flags['ows_'+id+(j+1)]).length;
  toast(`${gT(OW[id].n)}: ${k}/3`);
  if(k===3)owSet(id,2);else save();
}
async function owEnde(id){
  const q=OW[id];
  if(q.nacht&&!isNight())return sz('ow'+id+'tag');
  if(id==='w1'){await sz('oww1b');if(await battle(['flatter','flatter','flatter'],{noFlee:1,intro:'Fledermäuse stürzen aus dem Gebälk!'})!=='win')return;await sz('oww1c')}
  else await sz('ow'+id+'f');
  // Am Strand kommt der Kampf vor der Entscheidung, sonst nur, wenn Kael sich in den Weg stellt
  if(q.vorher){if(await battle(q.kampf[0],{noFlee:1,intro:q.kampf[1]})!=='win')return;await sz('ow'+id+'f2')}
  const gut=await ask(q.wahl[0],[q.wahl[1],q.wahl[2]])!==1;
  await sz('ow'+id+(gut?'g':'s'));
  if(gut&&q.kampf&&!q.vorher){if(await battle(q.kampf[0],{noFlee:1,intro:q.kampf[1]})!=='win')return;await sz('ow'+id+'g2')}
  S.flags['owg_'+id]=gut?1:2;
  if(id==='w1'){owSet(id,3);return}
  return owLohn(id);
}
async function owLohn(id){
  const q=OW[id],gut=owG(id)===1;
  if(id==='w1')await sz(gut?'oww1eg':'oww1es');
  if(q.ruf)addRuf(gut?'ruf_kreis':'ruf_orden',1);
  owSet(id,OW_FERTIG);
  if(gut){await gainGear(q.ring,'Erhalten');await addRiss(q.riss)}else{S.gold+=q.gold;sfx('ok');await Nar(`Erhalten: ${q.gold} Gold.`)}
  toast(gT('Aufgabe abgeschlossen')+': '+gT(q.n));save();
}

/* ---------- Figuren und Dinge ---------- */
const owDran={};
function owSatz(e,art){
  const z=OW_SATZ.filter(z=>z[0]===e.id&&z[1]===art&&(!z[2]||z[2]()));if(!z.length)return;
  const alt=e.talk;
  e.talk=async()=>{const k=e.id+art+owG(art),i=owDran[k]||0;owDran[k]=i+1;const s=z[0];
    // Beim ersten Mal der neue Satz, danach im Wechsel mit den alten
    return s[6]||!alt||i%2===0?say(s[3],s[4]):alt()};
}
function owFehlt(m,art,f){
  const g=owG(art);
  if(art==='w2'&&g!==2)return['harm','marthe','pit','dsied2'];
  if(art==='m2')return g===2?['zaehler','enno']:['zaehler'];
  if(art==='a1'&&g===2)return['ute','s1'];
  if(art==='a3')return['ausrufer'];
  return[];
}
{const alt=ents;ents=function(){
  let a=alt();const m=S&&S.map;if(m!=='dorf'&&m!=='bucht'&&m!=='stadt')return a;
  const f=S.flags;
  // Wer gegen Gesa ausgesagt hat, trifft sie nicht mehr an
  if(m==='dorf'&&owDa()&&f.gesaV===1&&a.some(e=>e.id==='gesa')){a=a.filter(e=>e.id!=='gesa');a.push({id:'owwurzeln',x:13,y:4,prop:'owwurzeln',talk:()=>sz('owWurzeln')})}
  const art=owArt(m);if(!art)return a;
  const g=owG(art),n=owN(art),q=OW[art],frei=!f.route&&!f.endB,zeit=owZeit(),sl=!!S.seal;
  const fort=owFehlt(m,art,f);if(fort.length)a=a.filter(e=>!fort.includes(e.id));
  if(frei)for(const e of a)owSatz(e,art);
  const p=(id,x,y,o)=>{if(!a.some(e=>e.x===x&&e.y===y))a.push({id,x,y,...o})},geb=()=>owGeber(art),nar=k=>()=>sz(k);
  const neu=(id,x,y,look,k)=>p(id,x,y,{look,talk:nar(k)}),ding=(id,x,y,prop,k,o)=>p(id,x,y,{prop,talk:nar(k),...o});
  if(m==='dorf'){
    if(frei){p('owamt',14,6,{look:'ortwin',talk:geb});p('owbuch',14,7,{prop:'schreibtisch',b:2,talk:geb});p('owbuch2',15,7,{spot:1,talk:geb})}
    if(art==='w1'){
      if(frei){neu('owneu1',8,12,'siedlerin','owNeuA');neu('owneu2',13,13,'sbauer','owNeuB')}
      for(const[x,y]of[[8,6],[12,12],[19,14]])p('owfa'+x,x,y,{prop:'fahne',talk:()=>Nar('Eine Sonnenfahne. Der Stoff ist so neu, dass er noch Falten hat.')});
      if(n===2&&zeit)p('owdach',17,13,{spot:1,talk:()=>owEnde(art)});else if(g)p('owdach',17,13,{spot:1,talk:nar('owDach')});
      if(g===1)p('rieke',14,4,{look:'rieke',shadow:sl,talk:nar('owRieke')});
    }else{
      if(g!==2){ding('owbr1',4,3,'owbretter','owBretter');ding('owbr2',5,13,'owbretter','owBretter');
        if(frei){neu('owwarte',8,12,'siedler','owWarte');ding('owwagen',8,11,'karren','owWarte',{b:2});ding('owwagen2',9,11,null,'owWarte',{spot:1})}}
      if(n===2&&zeit)p('owpfad',12,1,{prop:'owstein',talk:()=>owEnde(art)});
    }
  }
  if(m==='bucht'){
    if(art==='m1'){
      if(frei){
        p('owvogt',17,9,{look:'elmar',talk:geb});p('owwach',19,7,{look:'ritter',talk:()=>say('Ordensritter','Nasses Holz brennt schlecht. Nasse Schuhe noch schlechter.')});
        if(g!==1)p('owfeuer',18,10,{fire:1,talk:()=>Nar('Das Feuer raucht stark. Zwischen den Scheiten liegt etwas, das kein Holz ist.')});
        p('owkutter',22,11,{prop:'owkutter',b:3,talk:()=>Nar('Der schnelle Kutter des Ordens.')});
      }
      if(n===1&&zeit)[['owplanke',19,13],['owschuh',18,16],['owkorb',16,2]].forEach(([id,x,y],i)=>{if(!f['ows_m1'+(i+1)])p(id,x,y,{prop:id})});
      if(g===1){ding('owkreuz',5,16,'owkreuz','owKreuz');p('owkatze',6,9,{prop:'owkatze',talk:()=>say('Katze','*Miau.*')})}
    }else{
      if(frei){p('owschild',14,7,{sign:1,talk:nar('owSchild')});if(g!==1)p('owposten',18,5,{look:'ritter',talk:nar('owPosten')})}
      if(g!==1)p('owboot',17,6,{prop:'owboot',b:2,talk:()=>n===2&&zeit?owEnde(art):sz('owBoot')}),p('owboota',18,6,{spot:1,talk:()=>n===2&&zeit?owEnde(art):sz('owBoot')});
      ding('owboot2',17,12,'owboot','owBoot',{b:2});ding('owboot2a',18,12,null,'owBoot',{spot:1});
    }
  }
  if(m==='stadt'&&frei){
    if(art==='a1'){
      p('owvolk',17,12,{look:'volkmar',talk:geb});p('owtisch',17,13,{prop:'owmarken',b:2,talk:geb});p('owtisch2',18,13,{spot:1,talk:geb});p('owwa',16,12,{look:'wache',talk:()=>say('Wache','Immer der Reihe nach. Und ohne Reden.')});
      if(g!==2)p('owq1',19,14,{look:'waeschfrau',talk:nar('owSchlange')});p('owq2',20,14,{look:'buerger',talk:nar('owSchlange2')});if(g!==2)p('owq3',19,15,{look:'kind',talk:()=>say('Junge','Mein Bauch macht Musik. Hörst du?')});
    }
    if(art==='a2'){
      p('owotti',18,12,{look:'ottilie',talk:geb});
      for(const[x,y]of[[17,13],[19,13],[9,13]])p('owbr'+x,x,y,{prop:'owbrot',leer:g===2,talk:()=>Nar(g===2?'Ein leerer Tisch. Jemand hat sogar die Krümel aufgelesen.':'Frisches Brot. Daneben liegt ein Zettel: „Nimm dir.“')});
      p('owess',16,14,{look:'sjunge',talk:nar('owEsser')});
      if(!g)p('owhart',21,7,{look:'hartwig',talk:()=>n===2&&zeit?owEnde(art):sz('owHartwig')}),p('owkarre',22,7,{prop:'karren',b:2,talk:nar('owHartwig')}),p('owkarre2',23,7,{spot:1,talk:nar('owHartwig')});
    }
    if(art==='a3'){
      p('owjobst',18,13,{prop:'owpranger',b:1,wer:g?null:'jobst',talk:g?nar('owPranger'):geb});
      if(!g)p('owjw',16,13,{look:'wache',talk:()=>say('Wache','Nicht mit dem Gefangenen reden. ...Na gut, kurz.')});
      for(const[x,y]of[[10,13],[3,10],[20,12],[14,14]])ding('owas'+x,x,y,'asche','owAsche');
      neu('owweg1',8,15,'buerger','owWeg');ding('owweg2',6,16,'karren','owWeg',{b:2});ding('owweg3',7,16,null,'owWeg',{spot:1});
    }
  }
  for(const e of a)if(e.prop===null)delete e.prop;
  // Leute und Dinge, die für die Aufgabe gerade wichtig sind
  if(zeit){
    if(n===1)q.stellen.forEach((id,i)=>{if(!f['ows_'+art+(i+1)]){const e=a.find(e=>e.id===id);if(e)e.talk=()=>owBesuch(art,i)}});
    if(q.geber==='fiete'&&n<OW_FERTIG){const e=a.find(e=>e.id==='fiete');if(e)e.talk=geb}
  }
  return a;
}}

/* ---------- Requisiten ---------- */
Object.assign(ORT_BILD,{
  // Drei Bretter quer über der Tür, darauf ein Zettel mit Siegel
  owbretter(R,x,y){for(const[a,b,w]of[[0,0,17],[-1,5,18],[0,10,16]]){R(x+a-1,y+b-1,w+1,5,'#1a1020');R(x+a,y+b,w-1,3,'#a87c4c');R(x+a,y+b,w-1,1,'#d8ac78');R(x+a+1,y+b+1,1,1,'#3a2a1a');R(x+a+w-3,y+b+1,1,1,'#3a2a1a')}
    R(x+4,y+2,8,9,'#1a1020');R(x+5,y+3,6,7,'#f4ead0');R(x+6,y+4,4,1,'#8a7a68');R(x+6,y+6,3,1,'#8a7a68');R(x+8,y+8,3,3,'#c03038')},
  owstein(R,x,y){R(x+1,y+13,14,2,'rgba(0,0,0,.3)');R(x+2,y+5,12,9,'#1a1020');R(x+3,y+6,10,7,'#8a8890');R(x+4,y+6,7,1,'#b8b6c0');R(x+3,y+11,10,2,'#5e5c68');R(x+4,y+8,2,1,'#5a8a4a');R(x+10,y+9,2,2,'#5a8a4a');
    const p=.5+.5*Math.sin(now/600);g.save();g.globalAlpha=p;R(x+7,y,2,3,'#ffe890');R(x+6,y+1,4,1,'#ffe890');g.restore()},
  owwurzeln(R,x,y){R(x+2,y+12,12,2,'rgba(0,0,0,.25)');for(const[a,b,w]of[[3,9,9],[2,11,8],[6,7,7],[5,10,8]]){R(x+a,y+b,w,2,'#3a2418');R(x+a,y+b,w-1,1,'#a8784a')}R(x+7,y+6,2,7,'#8a5a9a')},
  owplanke(R,x,y){R(x-4,y+13,24,2,'rgba(0,0,0,.22)');R(x-5,y+2,26,11,'#1a1020');R(x-4,y+3,24,9,'#8a6238');R(x-4,y+3,24,1,'#b88a54');R(x-4,y+7,24,1,'#5e3e22');R(x-4,y+3,3,9,'#2a1c18');R(x+17,y+8,3,4,'#2a1c18');
    for(const[a,b,c]of[[0,5,'#d84a3a'],[5,9,'#e8c040'],[10,5,'#5aa850']]){R(x+a,y+b,4,2,c);R(x+a+4,y+b-1,1,4,c)}R(x+14,y+8,3,1,'#e8dcc0');R(x+14,y+10,3,1,'#e8dcc0');R(x+13,y+9,1,1,'#e8dcc0')},
  owschuh(R,x,y){R(x+3,y+13,11,2,'rgba(0,0,0,.25)');R(x+3,y+7,10,7,'#1a1020');R(x+4,y+8,4,5,'#a84a5a');R(x+4,y+10,8,3,'#a84a5a');R(x+4,y+10,8,1,'#d07888');R(x+5,y+7,2,1,'#2a1a20');R(x+8,y+8,4,2,'#f0e8d8');R(x+9,y+9,1,1,'#c84c40')},
  owkorb(R,x,y){R(x,y+14,17,2,'rgba(0,0,0,.25)');ORT_BILD.owkatze(R,x,y-5);R(x+1,y+7,14,8,'#1a1020');R(x+2,y+8,12,6,'#b08048');for(let j=0;j<3;j++)for(let i=0;i<4;i++)R(x+2+i*3+(j%2),y+8+j*2,2,1,'#d8b078');R(x+1,y+7,14,1,'#e0bc84')},
  owkatze(R,x,y){const u=Math.floor(now/420)%4,b=now%3600<140;R(x+3,y+14,10,1,'rgba(0,0,0,.25)');
    R(x+4,y+6,8,9,'#1a1020');R(x+5,y+7,6,7,'#d88a48');R(x+6,y+9,4,5,'#f4e4d0');R(x+5,y+8,1,1,'#a85a28');R(x+10,y+9,1,1,'#a85a28');R(x+5,y+11,1,1,'#a85a28');
    R(x+3,y+1,10,7,'#1a1020');R(x+4,y+2,8,5,'#e09850');R(x+3,y-1,3,4,'#1a1020');R(x+10,y-1,3,4,'#1a1020');R(x+4,y,1,3,'#e09850');R(x+11,y,1,3,'#e09850');R(x+7,y+2,2,2,'#a85a28');
    if(b){R(x+5,y+4,2,1,'#3a2418');R(x+9,y+4,2,1,'#3a2418')}else{R(x+5,y+3,2,2,'#8ad060');R(x+9,y+3,2,2,'#8ad060');R(x+6,y+3,1,2,'#101410');R(x+9,y+3,1,2,'#101410')}R(x+7,y+5,2,1,'#e88a8a');R(x+6,y+6,4,1,'#f4e4d0');
    const s=[0,1,2,1][u];R(x+11,y+12,4,2,'#1a1020');R(x+13,y+8-s,3,6+s,'#1a1020');R(x+11,y+12,3,1,'#d88a48');R(x+14,y+9-s,1,4+s,'#d88a48')},
  owkreuz(R,x,y){R(x+1,y+13,14,2,'#4a6a3a');R(x+6,y-3,4,17,'#1a1020');R(x+1,y+1,14,5,'#1a1020');R(x+7,y-2,2,15,'#a88458');R(x+2,y+2,12,3,'#a88458');R(x+2,y+2,12,1,'#d0ac7c');
    R(x+2,y+3,2,1,'#d84a3a');R(x+5,y+3,2,1,'#e8c040');R(x+9,y+3,2,1,'#5aa850');R(x+12,y+3,2,1,'#f4ecdc');for(const[a,c]of[[2,'#f0e8ff'],[12,'#e8c860'],[4,'#f0a0b0']]){R(x+a,y+10,1,4,'#3e7a36');R(x+a-1,y+9,3,2,c)}},
  // Kutter des Ordens, liegt vor Anker und wiegt sich
  owkutter(R,x,y0){const y=y0+Math.round(Math.sin(now/900)*1.2);R(x-2,y0+13,54,3,'rgba(220,240,255,.35)');
    for(let i=0;i<11;i++){const e=Math.round(i*i*.09);R(x-3+e,y+3+i,54-e*2,1,i===0?'#e0a92c':i<3?'#7a4e2c':i%4===2?'#3e2616':'#5a3820')}R(x-4,y+2,56,1,'#1a1020');R(x+4,y+14,40,1,'#1a1020');
    R(x+23,y-44,3,47,'#1a1020');R(x+24,y-43,1,45,'#a87c4c');const w=Math.round(Math.sin(now/700)*1.5);
    for(let i=0;i<34;i++){const l=Math.round(4+i*.52)+(i>6&&i<28?w:0);R(x+27,y-40+i,l+1,1,'#1a1020');R(x+27,y-40+i,l,1,i%8===7?'#d0c4ac':'#f2ead8')}for(let i=0;i<28;i++){const l=Math.round(2+i*.5);R(x+22-l,y-34+i,l,1,i%8===7?'#c4b89e':'#e4dac4')}
    R(x+31,y-20,7,7,'#e0a92c');R(x+33,y-22,3,11,'#e0a92c');R(x+29,y-18,11,3,'#e0a92c');R(x+33,y-18,2,2,'#fff4b0');R(x+25,y-47,7,3,'#a82030');
    // am Bug: das kleine durchgestrichene Segel
    R(x+2,y+6,1,4,'#f0e8d8');R(x+3,y+7,3,3,'#f0e8d8');for(let i=0;i<6;i++)R(x+1+i,y+5+i,1,1,'#e04a40')},
  owboot(R,x,y){R(x-1,y+14,34,2,'rgba(0,0,0,.25)');for(let i=0;i<9;i++){const e=Math.round(i*i*.1);R(x+e-1,y+5+i,34-e*2,1,'#1a1020');R(x+e,y+5+i,32-e*2,1,i<1?'#d0a468':i%3===2?'#6a4426':'#94683c')}
    R(x+3,y+3,26,3,'#1a1020');R(x+4,y+4,24,1,'#4a2e1a');R(x+9,y+3,3,2,'#c89a62');R(x+20,y+3,3,2,'#c89a62');
    for(let i=0;i<10;i++){R(x+6+i*2,y+8+(i%2),3,2,'#1a1020');R(x+7+i*2,y+8+(i%2),1,1,'#c0c6d4')}R(x+13,y+8,6,6,'#1a1020');R(x+14,y+9,4,4,'#e0a92c');R(x+15,y+10,1,2,'#3a2410')},
  owbrot(R,x,y,e){R(x,y+4,17,11,'#1a1020');R(x-1,y+3,18,5,'#1a1020');R(x,y+4,16,3,'#c89a62');R(x,y+4,16,1,'#e8c088');R(x+1,y+8,3,6,'#7a5434');R(x+12,y+8,3,6,'#7a5434');
    if(e.leer){R(x+6,y+4,1,1,'#7a5434');return}for(const[a,b]of[[0,0],[8,0],[4,-4]]){R(x+a,y+b-1,8,5,'#1a1020');R(x+a+1,y+b,6,3,'#c8823a');R(x+a+1,y+b,6,1,'#f0b868');R(x+a+2,y+b+1,1,1,'#fff0c8');R(x+a+4,y+b+1,1,1,'#fff0c8')}
    const k=(now/1600+x*.13)%1;g.save();g.globalAlpha=.4*(1-k);R(x+6+Math.round(Math.sin(k*7)*2),y-6-Math.round(k*10),2,3,'#ffffff');g.restore()},
  owmarken(R,x,y){ORT_BILD.schreibtisch(R,x,y);R(x+4,y-1,9,5,'#1a1020');R(x+5,y,7,3,'#f0e8d8');for(const[a,b]of[[18,1],[21,0],[24,1],[20,-1],[23,-2]]){R(x+a-1,y+b-1,4,4,'#1a1020');R(x+a,y+b,2,2,'#d0d6e0')}},
  owpranger(R,x,y,e){R(x-6,y+12,28,5,'#1a1020');R(x-5,y+12,26,3,'#8a6238');R(x-5,y+12,26,1,'#b88a54');
    for(const a of[-6,18]){R(x+a,y-16,4,30,'#1a1020');R(x+a+1,y-15,2,28,'#7a5430')}
    if(e.wer)fig({...LK[e.wer],pose:'idle',fr:Math.floor(now/600)%2,sw:0,eye:now%3000<140?'blink':'open'},x-8,y-17,1,{hd:1});
    R(x-6,y-1,28,6,'#1a1020');R(x-5,y,26,4,'#a87c4c');R(x-5,y,26,1,'#cfa470');for(const a of[-1,12]){R(x+a,y,4,4,'#1a1020');if(e.wer)R(x+a+1,y+1,2,2,'#e8c09a')}
    R(x-4,y-21,24,6,'#1a1020');R(x-3,y-20,22,4,'#e8dcc0');for(let i=0;i<8;i++)R(x-1+i*2+(i>3?1:0),y-19,1,i%2?2:1,'#8a2020')}
});

/* ---------- Ankunft: Beim ersten Betreten sieht man, was anders ist ---------- */
{const alt=onEnter;onEnter=async function(){
  await alt();const art=owArt(S.map);
  if(!art||!owZeit()||S.flags['owN_'+art])return;
  S.flags['owN_'+art]=1;await sz('owN'+art);save();
}}

/* ---------- Nebenziele ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt();if(!owZeit())return s;
  for(const m of['dorf','bucht','stadt']){const id=owArt(m);if(!id||!S.flags['owN_'+id])continue;const n=owN(id),q=OW[id];if(n>=OW_FERTIG)continue;
    const ziel=n===1?q.stellen[owStelle(id)]:n===2?q.ende:q.geber;
    s.push(nz('ow_'+id,q.z[n],{map:m,id:ziel}))}
  return s;
}}

/* ---------- Kaels Tagebuch ---------- */
TB.push(
 {k:'ow_w1',w:f=>f.ow_w1>=9,n:'Das Kreidemädchen',t:[
  'Amtmann Ortwin freut sich über meinen Bericht. Auf einem Dachboden in Weidenau war Ungeziefer. Mehr habe ich nicht aufgeschrieben.',
  'In meinem Bericht steht, dass in Weidenau niemand überlebt hat. Auf dem Dachboden stand ein Name an der Wand. Ich frage mich, wer von uns beiden recht hat.',
  'Rieke. Ich habe unterschrieben, dass es sie nicht gibt. Und dann stand sie vor mir und hat ihr Brot geteilt.']},
 {k:'ow_w2',w:f=>f.ow_w2>=9,n:'Ein Jahr und ein Tag',t:[
  'Weil ich „geflohen“ geschrieben habe, stehen in Weidenau zwei Häuser leer. Der Amtmann beschwert sich. Das Gesetz ist auf der Seite der Schatten. Seltsam.',
  'Ein Löffel, eine Pfeife, ein Holzpferd. Ich hätte gedacht, Schatten wollen etwas anderes.',
  'Sie hätten um Gold bitten können oder um Waffen. Sie wollten ihren Löffel zurück.']},
 {k:'ow_m1',w:f=>f.ow_m1>=9,n:'Vier Fische',t:[
  'Am Strand der Möwenbucht wird Schattengut verbrannt. Ich habe drei Stücke gefunden. Eines davon war eine Katze.',
  'Auf einer Planke waren vier Fische gemalt. Ich habe den Rittern gezeigt, wohin das Boot fährt. Ich denke zu viel an den vierten.',
  'Jannik. Er war auf dem Boot. Ich habe mit dem Finger darauf gezeigt.']},
 {k:'ow_m2',w:f=>f.ow_m2>=9,n:'Flaschenpost',t:[
  'Ein Kind in der Möwenbucht hat mir Dämonenschrift vorgelesen. Es behauptet, sie sei bloß krakelig.',
  'Fiete liest, was ich nicht lesen kann. Er ist sieben. Ich habe zehn Jahre lang Schriften studiert.',
  'Ole, Fenja, Tilda, Jannik. Sie sind angekommen. Von allem, was ich in den Grenzlanden getan habe, war das Beste, einmal den Mund zu halten.']},
 {k:'ow_a1',w:f=>f.ow_a1>=9,n:'Brotmarken',t:[
  'In Aurenhall bekommt Brot, wer einen Namen nennt. Der König sagt, das hält die Stadt sauber.',
  'Drei Leute sollten mir Namen nennen. Zwei haben einander verraten, und die Dritte sich selbst. So viel Angst passt in eine Brotmarke.',
  'Ich habe dem König das Korn gelassen. Er hat daraus eine Waffe gemacht. Das hätte ich wissen können.']},
 {k:'ow_a2',w:f=>f.ow_a2>=9,n:'Ottilies Brot',t:[
  'Der Kornvogt will das Korn des Königs zurück. Es steckt in der halben Stadt. Vor allem in den Kindern.',
  'Eine Bäckerin hat mir ein Brot geschenkt, und ich wusste nicht, wie man sich dafür bedankt. Im Orden lernt man das nicht.',
  'Ich habe ein Tor geöffnet, und eine ganze Stadt hat gegessen. So einfach wäre es immer gewesen.']},
 {k:'ow_a3',w:f=>f.ow_a3>=9,n:'Der Brandstifter',t:[
  'In Aurenhall stand ein Mann am Pranger, wegen des Speichers. Es gab drei Zeugen. Keiner von ihnen hat etwas gesehen.',
  'Jobst hat Säcke aus dem Feuer getragen. Ich habe das Feuer gelegt. Er stand am Pranger, und ich davor.',
  'Es war Brot für fünf Winter. Imperia nannte es ein Opfer. Jobst nannte es Brot.']});

/* ---------- Abspann: eine Tafel je Ort ---------- */
const OW_TAFEL={
 w1:{1:{n:'Weidenau',ton:'tag',p:[['haus',40],['haus',210]],f:[['smaedchen',120,'victory',0,1.5],['rieke',160,'idle',1,1.5]],t:'Am Balken der Mühle in Weidenau gibt es zwei neue Striche. „Lotte“ steht daneben und „Rieke“. Rieke ist einen Fingerbreit größer.'},
  2:{n:'Weidenau',ton:'abend',p:[['haus',150]],f:[['smaedchen',100,'idle',0,1.5]],t:'In Weidenau gibt es eine Wand, die man jedes Jahr neu streichen muss. Ganz unten kommt immer wieder ein Kreideschuh zum Vorschein.'}},
 w2:{1:{n:'Weidenau',ton:'morgen',p:[['haus',190],['wegweiser',60]],f:[['muellerin',150,'idle',1],['alter',100,'idle']],t:'Am letzten Tag der Frist klopfte es an der Mühle. Grete hielt dem alten Müller wortlos die Schlüssel hin. Er gab ihr einen davon zurück.'},
  l1:{n:'Weidenau',ton:'nacht',p:[['haus',170],['kerze',150]],f:[['muellerin',110,'idle']],t:'Am letzten Tag der Frist kam niemand nach Weidenau zurück. Grete ließ die Tür der Mühle trotzdem die ganze Nacht offen.'},
  2:{n:'Weidenau',ton:'winter',p:[['wegweiser',200]],f:[['smaedchen',110,'idle',0,1.5]],t:'Im Winter fand man auf dem Weg nach Norden ein Holzpferd. Der Amtmann brachte es Lotte. Sie wollte es nicht mehr haben.'}},
 m1:{1:{n:'Möwenbucht',ton:'morgen',bg:['meer'],p:[['graeber',170,{n:1,blumen:1}]],f:[['fischer',110,'idle']],t:'Der alte Fischer hat das richtige Blau gefunden. Es hat eine Weile gedauert. Auf dem kleinen Kreuz in der Möwenbucht sind jetzt alle vier Fische bunt.'},
  2:{n:'Möwenbucht',ton:'nacht',bg:['meer'],p:[['feuer',180]],f:[['kind',140,'idle',0,1.5,{geist:1}]],t:'Am Strand der Möwenbucht sieht man nachts manchmal ein Kind sitzen. Wer ihm ein Feuer macht, hört ein leises Danke.'}},
 m2:{1:{n:'Möwenbucht',ton:'tag',bg:['meer'],p:[['boot',190]],f:[['sfischer',60,'victory'],['sjunge',120,'idle',0,1.5]],t:'Zwischen der Möwenbucht und den Inseln treiben noch immer Flaschen im Wasser. Fiete antwortet auf jede. Nur die Rechtschreibung wird nicht besser.'},
  2:{n:'Möwenbucht',ton:'abend',bg:['meer'],p:[],f:[['sjunge',140,'idle',0,1.5]],t:'Fiete lief noch lange jeden Morgen an den Strand. Es kam keine Flasche mehr. Enno kam auch nicht zurück.'}},
 a1:{1:{n:'Sechs Brotmarken',ton:'tag',p:[['haus',30],['haus',230]],f:[['waeschfrau',120,'idle'],['kind',165,'victory',1,1.5]],t:'In den Büchern des Königs holten sechs Leute aus der Unterstadt bis zuletzt pünktlich ihr Brot ab. Keiner von ihnen hat sich je beschwert.'},
  2:{n:'Drei Namen',ton:'abend',p:[['burg',170]],f:[['volkmar',100,'idle']],t:'Die Liste mit den drei Namen lag noch jahrelang in Aurenhall. Geschrieben hatte sie der Hunger. Unterschrieben hatte sie Kael.'}},
 a2:{1:{n:'Ottilies Ofen',ton:'morgen',p:[['haus',190]],f:[['ottilie',90,'victory'],['kind',145,'idle',1,1.5]],t:'Ottilie backt jeden Tag ein Brot zu viel. Sie legt es auf das Fensterbrett und dreht sich um. Wenn sie wieder hinsieht, ist es weg.'},
  2:{n:'Der Kornvogt',ton:'abend',p:[['burg',180],['wagen',40]],f:[['hartwig',120,'victory']],t:'Der Kornvogt wurde befördert. In Aurenhall versteckt seitdem jeder sein Brot. Auch die, die genug haben.'}},
 a3:{1:{n:'Der Bäckergeselle',ton:'morgen',bg:['huegel'],p:[['haus',180]],f:[['jobst',110,'idle']],t:'Jobst backt jetzt in einem Dorf ohne Speicher. Wenn ihn jemand nach dem Feuer fragt, sagt er: „Ich weiß, wer es war. {Er|Sie} hat es mir selbst gesagt.“'},
  2:{n:'Der Brandstifter',ton:'winter',p:[['graeber',150,{n:1,namen:0}]],f:[],t:'Auf dem Stein des Brandstifters steht kein Name. Jedes Jahr legt jemand einen verbogenen Nagel darauf.'}}
};
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art);if(!S)return T;
  for(const id in OW_TAFEL){const w=owG(id);if(w&&owN(id)>=OW_FERTIG){const X=OW_TAFEL[id];T.splice(Math.max(0,T.length-1),0,{...(art==='licht'&&X['l'+w]||X[w])})}}
  return T;
}}

/* ---------- Übrige Texte auf Englisch ---------- */
wrEN({
 'Amtmann Ortwin':'Bailiff Ortwin','Spurensucher Ekkehard':'Ekkehard the Tracker','Strandvogt Elmar':'Shore Warden Elmar','Schreiber Volkmar':'Volkmar the Clerk','Bäckerin Ottilie':'Ottilie the Baker','Kornvogt Hartwig':'Grain Reeve Hartwig','Geselle Jobst':'Jobst the Journeyman','Frau in der Schlange':'Woman in Line','Katze':'Cat','*Miau.*':'*Meow.*',
 'Keine Überlebenden':'No Survivors','Ein Jahr und ein Tag':'A Year and a Day','Strandgut':'Driftwood','Flaschenpost':'Message in a Bottle','Eine Marke für jeden Namen':'A Token for Every Name','Der Zehnte vom Brot':'A Tenth of the Bread','Der Brandstifter':'The Arsonist',
 'Blaue Kreide':'Blue Chalk','Mühlsteinanhänger':'Millstone Pendant','Der vierte Fisch':'The Fourth Fish','Polierte Muschel':'Polished Shell','Blechmarke':'Tin Token','Brezelanhänger':'Pretzel Charm','Speichernagel':'Granary Nail',
 'Was erzählt Kael dem Amtmann?':'What does Kael tell the bailiff?','„Nur Fledermäuse.“':'“Just bats.”','Den Schatten melden':'Report the shadow',
 'Der Spurensucher setzt sich ins Gras.':'The tracker sits down in the grass.','Ihn fortjagen':'Chase him off','Ihn warten lassen':'Let him wait',
 'Das Feuer lodert wieder auf.':'The fire flares up again.','Dem alten Fischer geben':'Give it to the old fisherman','Ins Feuer werfen':'Throw it in the fire',
 'Der Posten streckt die Hand nach dem Brief aus.':'The guard holds out his hand for the letter.','Die Kette durchschlagen':'Cut the chain','Ihm den Brief geben':'Give him the letter',
 'Welche Namen liest Kael vor?':'Which names does Kael read out?','Namen von Leuten, die fort sind':'Names of people who are gone','Die drei Namen':'The three names',
 'Hinter dem Kornvogt warten seine Männer.':'The grain reeve’s men are waiting behind him.','Sich vor die Öfen stellen':'Stand in front of the ovens','Ihm die Verstecke zeigen':'Show him the hiding places',
 'Der Geselle wartet auf eine Antwort.':'The journeyman is waiting for an answer.','„Ich war es.“':'“It was me.”','Schweigen und gehen':'Say nothing and leave',
 'Fledermäuse stürzen aus dem Gebälk!':'Bats swoop down from the rafters!','Der Spurensucher pfeift seine Männer herbei!':'The tracker whistles for his men!','Die Toten steigen aus dem Wasser!':'The dead rise from the water!','Der Posten schlägt Alarm!':'The guard raises the alarm!','Der Kornvogt winkt seine Männer heran!':'The grain reeve waves his men forward!','Die Wachen ziehen ihre Schwerter!':'The guards draw their swords!',
 'Eine Sonnenfahne. Der Stoff ist so neu, dass er noch Falten hat.':'A sun banner. The cloth is so new it still has creases.',
 'Nasses Holz brennt schlecht. Nasse Schuhe noch schlechter.':'Wet wood burns badly. Wet shoes burn even worse.',
 'Das Feuer raucht stark. Zwischen den Scheiten liegt etwas, das kein Holz ist.':'The fire is smoking heavily. Among the logs lies something that isn’t wood.',
 'Der schnelle Kutter des Ordens.':'The Order’s fast cutter.','Immer der Reihe nach. Und ohne Reden.':'One at a time. And no talking.','Mein Bauch macht Musik. Hörst du?':'My tummy is making music. Can you hear it?',
 'Ein leerer Tisch. Jemand hat sogar die Krümel aufgelesen.':'An empty table. Someone has even picked up the crumbs.','Frisches Brot. Daneben liegt ein Zettel: „Nimm dir.“':'Fresh bread. Next to it lies a note: “Help yourself.”','Nicht mit dem Gefangenen reden. ...Na gut, kurz.':'No talking to the prisoner. ...Oh, all right. Be quick.',
 'Weidenau: Amtmann Ortwin am Brunnen hat ein Problem mit deinem Bericht.':'Weidenau: Bailiff Ortwin by the well has a problem with your report.','Weidenau: Sieh auf dem Dachboden des Hauses im Südosten nach.':'Weidenau: Check the attic of the southeastern house.','Weidenau: Kehr zu Amtmann Ortwin zurück.':'Weidenau: Return to Bailiff Ortwin.',
 'Weidenau: Such den Löffel, die Pfeife und das Holzpferd.':'Weidenau: Find the spoon, the pipe and the wooden horse.','Weidenau: Leg die drei Dinge nachts an den Weg im Norden. Am Lagerfeuer kannst du warten.':'Weidenau: Leave the three things by the north path at night. You can wait by the campfire.',
 'Möwenbucht: Am Strand brennt ein Feuer. Frag den Strandvogt danach.':'Gull Bay: A fire is burning on the beach. Ask the shore warden about it.','Möwenbucht: Such am Strand die drei angespülten Stücke.':'Gull Bay: Find the three pieces washed up on the beach.','Möwenbucht: Bring die Fundstücke zu Strandvogt Elmar ans Feuer.':'Gull Bay: Bring what you found to Shore Warden Elmar at the fire.',
 'Möwenbucht: Der kleine Fiete winkt dir zu. Er hat etwas gefunden.':'Gull Bay: Little Fiete is waving at you. He has found something.','Möwenbucht: Besorg eine Decke, Tee und jemanden, der rudert.':'Gull Bay: Get a blanket, some tea and someone to row.','Möwenbucht: Komm nachts zu dem Boot an der Kette. Am Lagerfeuer kannst du warten.':'Gull Bay: Come to the chained boat at night. You can wait by the campfire.',
 'Aurenhall: Ein Schreiber gibt Brotmarken aus. Sprich mit ihm.':'Aurenhall: A clerk is handing out bread tokens. Talk to him.','Aurenhall: Frag die drei Leute nach Namen.':'Aurenhall: Ask the three people for names.','Aurenhall: Bring Schreiber Volkmar die Namen.':'Aurenhall: Bring the names to Volkmar the Clerk.',
 'Aurenhall: Bäckerin Ottilie am Platz verschenkt Brot. Sprich mit ihr.':'Aurenhall: Ottilie the Baker is giving away bread in the square. Talk to her.','Aurenhall: Warn die drei Haushalte vor dem Kornvogt.':'Aurenhall: Warn the three households about the grain reeve.','Aurenhall: Stell dich dem Kornvogt.':'Aurenhall: Confront the grain reeve.',
 'Aurenhall: Am Pranger steht ein Mann. Sprich mit ihm.':'Aurenhall: A man stands in the pillory. Talk to him.','Aurenhall: Befrag die drei Zeugen.':'Aurenhall: Question the three witnesses.','Aurenhall: Komm nachts zum Pranger. An einem Lagerfeuer kannst du warten.':'Aurenhall: Come to the pillory at night. You can wait by a campfire.',
 'Ein Schatten hat sein Brot geteilt. Und ich sollte dafür sorgen, dass der Bericht stimmt.':'A shadow shared its bread. And I was supposed to make sure the report was accurate.',
 'Ein Löffel, eine Pfeife, ein Holzpferd. Was wollen Schatten mit einem Holzpferd?':'A spoon, a pipe, a wooden horse. What would shadows want with a wooden horse?',
 'Der kleine Schatten hat auf einen Namen gehört. Also hatte er einmal einen.':'The little shadow answered to a name. So it must have had one once.',
 'Fiete konnte den Brief lesen. Ich nicht. Nur einer von uns trägt ein Siegel.':'Fiete could read the letter. I couldn’t. Only one of us wears a seal.',
 'Sechs Leute aus der Unterstadt haben heute sechs Familien satt gemacht. Der König hat nie nach ihnen gefragt.':'Today, six people from the lower town fed six families. The King never asked about them.',
 'Ritter des Königs wollten Brot aus den Öfen holen. Und ich stand davor, nicht dahinter.':'The King’s knights came to take bread out of the ovens. And I stood in their way, not at their side.',
 '„Ich war es.“ Drei Worte. Das Siegel ist dabei eiskalt geworden.':'“It was me.” Three words. The seal turned ice cold as I said them.',
 'Das Kreidemädchen':'The Chalk Girl','Vier Fische':'Four Fish','Brotmarken':'Bread Tokens','Ottilies Brot':'Ottilie’s Bread',
 'Amtmann Ortwin freut sich über meinen Bericht. Auf einem Dachboden in Weidenau war Ungeziefer. Mehr habe ich nicht aufgeschrieben.':'Bailiff Ortwin is pleased with my report. There was vermin in an attic in Weidenau. I didn’t write down any more than that.',
 'In meinem Bericht steht, dass in Weidenau niemand überlebt hat. Auf dem Dachboden stand ein Name an der Wand. Ich frage mich, wer von uns beiden recht hat.':'My report says nobody survived in Weidenau. In the attic there was a name on the wall. I wonder which of us is right.',
 'Rieke. Ich habe unterschrieben, dass es sie nicht gibt. Und dann stand sie vor mir und hat ihr Brot geteilt.':'Rieke. I signed a paper that said she didn’t exist. And then she stood in front of me and shared her bread.',
 'Weil ich „geflohen“ geschrieben habe, stehen in Weidenau zwei Häuser leer. Der Amtmann beschwert sich. Das Gesetz ist auf der Seite der Schatten. Seltsam.':'Because I wrote “fled”, two houses in Weidenau stand empty. The bailiff is complaining. The law is on the side of the shadows. Strange.',
 'Ein Löffel, eine Pfeife, ein Holzpferd. Ich hätte gedacht, Schatten wollen etwas anderes.':'A spoon, a pipe, a wooden horse. I would have thought shadows wanted something else.',
 'Sie hätten um Gold bitten können oder um Waffen. Sie wollten ihren Löffel zurück.':'They could have asked for gold, or for weapons. They wanted their spoon back.',
 'Am Strand der Möwenbucht wird Schattengut verbrannt. Ich habe drei Stücke gefunden. Eines davon war eine Katze.':'They are burning shadow goods on the beach at Gull Bay. I found three pieces. One of them was a cat.',
 'Auf einer Planke waren vier Fische gemalt. Ich habe den Rittern gezeigt, wohin das Boot fährt. Ich denke zu viel an den vierten.':'Four fish were painted on a plank. I showed the knights where the boat was heading. I think too much about the fourth.',
 'Jannik. Er war auf dem Boot. Ich habe mit dem Finger darauf gezeigt.':'Jannik. He was on the boat. I pointed right at it.',
 'Ein Kind in der Möwenbucht hat mir Dämonenschrift vorgelesen. Es behauptet, sie sei bloß krakelig.':'A child in Gull Bay read demon script aloud to me. He claims it’s just messy.',
 'Fiete liest, was ich nicht lesen kann. Er ist sieben. Ich habe zehn Jahre lang Schriften studiert.':'Fiete can read what I can’t. He’s seven. I studied the scriptures for ten years.',
 'Ole, Fenja, Tilda, Jannik. Sie sind angekommen. Von allem, was ich in den Grenzlanden getan habe, war das Beste, einmal den Mund zu halten.':'Ole, Fenja, Tilda, Jannik. They made it. Of everything I did in the borderlands, the best was keeping my mouth shut, just once.',
 'In Aurenhall bekommt Brot, wer einen Namen nennt. Der König sagt, das hält die Stadt sauber.':'In Aurenhall, you get bread if you give a name. The King says it keeps the city clean.',
 'Drei Leute sollten mir Namen nennen. Zwei haben einander verraten, und die Dritte sich selbst. So viel Angst passt in eine Brotmarke.':'Three people were supposed to give me names. Two betrayed each other, and the third betrayed herself. That’s how much fear fits into one bread token.',
 'Ich habe dem König das Korn gelassen. Er hat daraus eine Waffe gemacht. Das hätte ich wissen können.':'I left the grain to the King. He turned it into a weapon. I could have known.',
 'Der Kornvogt will das Korn des Königs zurück. Es steckt in der halben Stadt. Vor allem in den Kindern.':'The grain reeve wants the King’s grain back. Half the city is full of it. The children most of all.',
 'Eine Bäckerin hat mir ein Brot geschenkt, und ich wusste nicht, wie man sich dafür bedankt. Im Orden lernt man das nicht.':'A baker gave me a loaf of bread, and I didn’t know how to thank her. They don’t teach you that in the Order.',
 'Ich habe ein Tor geöffnet, und eine ganze Stadt hat gegessen. So einfach wäre es immer gewesen.':'I opened a gate, and a whole city ate. It would always have been that simple.',
 'In Aurenhall stand ein Mann am Pranger, wegen des Speichers. Es gab drei Zeugen. Keiner von ihnen hat etwas gesehen.':'In Aurenhall a man stood in the pillory because of the granary. There were three witnesses. None of them had seen a thing.',
 'Jobst hat Säcke aus dem Feuer getragen. Ich habe das Feuer gelegt. Er stand am Pranger, und ich davor.':'Jobst carried sacks out of the fire. I set the fire. He stood in the pillory, and I stood in front of it.',
 'Es war Brot für fünf Winter. Imperia nannte es ein Opfer. Jobst nannte es Brot.':'It was bread for five winters. Imperia called it a sacrifice. Jobst called it bread.',
 'Sechs Brotmarken':'Six Bread Tokens','Drei Namen':'Three Names','Ottilies Ofen':'Ottilie’s Oven','Der Kornvogt':'The Grain Reeve','Der Bäckergeselle':'The Journeyman Baker',
 'Am Balken der Mühle in Weidenau gibt es zwei neue Striche. „Lotte“ steht daneben und „Rieke“. Rieke ist einen Fingerbreit größer.':'There are two new notches on the beam of the mill in Weidenau. “Lotte” is written beside one, and “Rieke” beside the other. Rieke is taller by a finger’s width.',
 'In Weidenau gibt es eine Wand, die man jedes Jahr neu streichen muss. Ganz unten kommt immer wieder ein Kreideschuh zum Vorschein.':'There is a wall in Weidenau that has to be repainted every year. At the very bottom, a chalk shoe always shows through again.',
 'Am letzten Tag der Frist klopfte es an der Mühle. Grete hielt dem alten Müller wortlos die Schlüssel hin. Er gab ihr einen davon zurück.':'On the last day of the year and a day, there was a knock at the mill. Without a word, Grete held out the keys to the old miller. He gave one of them back to her.',
 'Am letzten Tag der Frist kam niemand nach Weidenau zurück. Grete ließ die Tür der Mühle trotzdem die ganze Nacht offen.':'On the last day of the year and a day, nobody came back to Weidenau. Grete left the door of the mill open all night anyway.',
 'Im Winter fand man auf dem Weg nach Norden ein Holzpferd. Der Amtmann brachte es Lotte. Sie wollte es nicht mehr haben.':'That winter, a wooden horse was found on the road north. The bailiff brought it to Lotte. She didn’t want it anymore.',
 'Der alte Fischer hat das richtige Blau gefunden. Es hat eine Weile gedauert. Auf dem kleinen Kreuz in der Möwenbucht sind jetzt alle vier Fische bunt.':'The old fisherman found the right blue. It took him a while. On the small cross in Gull Bay, all four fish are colored in now.',
 'Am Strand der Möwenbucht sieht man nachts manchmal ein Kind sitzen. Wer ihm ein Feuer macht, hört ein leises Danke.':'Some nights, a child can be seen sitting on the beach at Gull Bay. Those who light a fire for it hear a quiet thank you.',
 'Zwischen der Möwenbucht und den Inseln treiben noch immer Flaschen im Wasser. Fiete antwortet auf jede. Nur die Rechtschreibung wird nicht besser.':'Bottles still drift between Gull Bay and the islands. Fiete answers every one. Only the spelling never gets any better.',
 'Fiete lief noch lange jeden Morgen an den Strand. Es kam keine Flasche mehr. Enno kam auch nicht zurück.':'For a long time, Fiete ran down to the beach every morning. No more bottles came. Enno didn’t come back either.',
 'In den Büchern des Königs holten sechs Leute aus der Unterstadt bis zuletzt pünktlich ihr Brot ab. Keiner von ihnen hat sich je beschwert.':'According to the King’s books, six people from the lower town collected their bread on time to the very end. Not one of them ever complained.',
 'Die Liste mit den drei Namen lag noch jahrelang in Aurenhall. Geschrieben hatte sie der Hunger. Unterschrieben hatte sie Kael.':'The list with the three names lay in Aurenhall for years. Hunger had written it. Kael had signed it.',
 'Ottilie backt jeden Tag ein Brot zu viel. Sie legt es auf das Fensterbrett und dreht sich um. Wenn sie wieder hinsieht, ist es weg.':'Every day Ottilie bakes one loaf too many. She puts it on the windowsill and turns her back. When she looks again, it is gone.',
 'Der Kornvogt wurde befördert. In Aurenhall versteckt seitdem jeder sein Brot. Auch die, die genug haben.':'The grain reeve was promoted. Ever since, everyone in Aurenhall hides their bread. Even those who have plenty.',
 'Jobst backt jetzt in einem Dorf ohne Speicher. Wenn ihn jemand nach dem Feuer fragt, sagt er: „Ich weiß, wer es war. {Er|Sie} hat es mir selbst gesagt.“':'Jobst bakes in a village without a granary now. When someone asks him about the fire, he says: “I know who did it. {He|She} told me {himself|herself}.”',
 'Auf dem Stein des Brandstifters steht kein Name. Jedes Jahr legt jemand einen verbogenen Nagel darauf.':'There is no name on the arsonist’s stone. Every year, someone lays a bent nail on it.'
});
