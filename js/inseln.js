// Sunseal · Die Inseln vor der Möwenbucht: Geschichte, Aufgaben, Regeln
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach inselgegner.js, vor start.js).
/* Freiwillig, offen ab Kapitel 3 (oder nach dem Siegelfall), sobald Hauke besiegt ist. Alles steht in S.flags:
   inHin  der Matrose in Aurenhall hat Kael eingeladen      inA    Auftrag und Boot von Harms (nach dem Siegelfall: Boot von Fiete)
   inSee  schon im Boot gewesen   inMH  auf Möwenholm gewesen   inGl  auf Glockenholm gewesen   inNebel  auf Nebelholm gewesen
   inJ    Jesper: 1 getroffen, 2 die „Tangritter“ waren da   inLog  Logbuch gelesen
   inKey  Schlüssel der Flutglocke   inFlut  gerade ist Flut   inBuch  der Weg durch die Wracks ist bekannt
   inI    mit Ilsabe gesprochen      inE    1 Harms den Weg gezeigt, 2 geschwiegen oder das Dorf verteidigt
   inJe   Jesper: 1 ohne Siegel, 2 Harms’ Musterschüler
   inBlau „Das Blau für den vierten Fisch“: 1 davon gehört, 9 fertig   inFa  die Farbe ist im Gepäck
   inLied Vorsängerin: 1 getroffen, 2 besiegt, 3 zugehört          inWa  Jespers Wache: 1 ehrlich, 2 mit einer Lüge
   inB1 inB2 versteckte Buchten   inT1 bis inT4 Treibgut   inM1 bis inM3 Gegner an festen Plätzen
   Dazu wirkt flags.boot aus Kapitel 2: 1 = Kael hat dem Kutter die Richtung gezeigt (Jannik ist tot), sonst leben die vier Kinder auf Nebelholm. */

/* ---------- Zustand ---------- */
const inFrei=()=>!!S&&!S.tt&&!S.rb&&!!S.flags;
const inWeg=()=>!!S.flags.route,inMit=()=>!!S.seal,inOhne=()=>!S.seal,inDa=id=>()=>has(id);
const inOffen=()=>inFrei()&&!!S.flags.hauke&&(inWeg()||S.chap>=3&&!S.flags.endB);
const inHier=()=>inFrei()&&IN_KARTEN.includes(S.map);
const inBoot1=()=>S.flags.boot===1,inBoot2=()=>S.flags.boot!==1;
// Vom Siegel verzerrt klingt jeder Flüchtling wie ein Dämon
const inRede=(name,t)=>S.seal?say('Schatten',garble(gT(t),.5)):say(name,t);

/* ---------- Dinge, die nur die Geschichte braucht ---------- */
osDing('inbrett',[3,12,24,28],(R,v,Z)=>{for(const x of[1,14])R(x,0,2,14,'#5a3a24');R(-1,-8,19,17,'#4a3020');R(0,-7,17,15,'#a87c50');R(0,-7,17,1,'#d0a878');R(0,0,17,1,'#8a6240');
  for(const[x,y,c]of[[1,-5,'#c84a50'],[9,-5,'#e0b040'],[1,2,'#5a9a4a'],[9,2,v?'#2e62c8':'#a87c50']]){if(!v&&c==='#a87c50'){R(x,y,5,1,'#6a4a30');R(x,y+3,5,1,'#6a4a30');R(x,y,1,4,'#6a4a30');R(x+5,y,1,1,'#6a4a30');R(x+5,y+3,1,1,'#6a4a30');continue}R(x,y,5,4,c);R(x+5,y-1,2,6,c);R(x+1,y+1,1,1,'#ffffff')}},{});
osDing('inkreuz',[2,10,20,28],(R,v)=>{R(1,12,14,3,'#6a5a48');R(1,12,14,1,'#94806a');R(6,-8,4,21,'#3a261c');R(7,-8,2,21,'#8a6444');R(1,-3,14,4,'#3a261c');R(1,-3,14,2,'#a07a54');if(v)R(4,-1,8,5,'#3a68b0'),R(4,-1,8,1,'#7aa0e0')},{});

/* ---------- Belohnung für den, der den Weg zeigt ---------- */
EQ.inorden={n:'Flottenorden am Band',s:'r',who:FQ_ALLE,atk:3,def:4};RZ_NO.add('inorden');

/* ---------- Regeln ---------- */
const IN_ENC={
 inselmeer:[['klabauter','nebelqualle'],['nebelqualle','nebelqualle'],['sirene','nebelqualle'],['galionsgeist','klabauter'],['galionsgeist','nebelqualle'],['sirene','sirene'],['klabauter','klabauter']],
 moewenholm:[['wrackkrebs'],['krabbe','krabbe'],['wrackkrebs','krabbe'],['klabauter','krabbe']],
 glockenholm:[['nebelqualle','nebelqualle'],['wrackkrebs','nebelqualle'],['galionsgeist','nebelqualle'],['sirene','galionsgeist'],['klabauter','nebelqualle']]};
const inKampf=(ids,o={})=>battle(ids,inImBoot()&&!o.ort?{...o,ort:'inmeer'}:o);
{const alt=zbRuhe;zbRuhe=function(){return inHier()||alt()}}
// Auf See trägt nur das Wasser: an Land gibt es dort nur die zwei kleinen Buchten
{const alt=onStep;onStep=async function(){
  if(!inHier())return alt();
  const m=S.map;S.steps=0;const r=await alt();
  if(!inHier()||S.map!==m||mode!=='walk'||B)return r;
  const c=tileAt(MAPS[m],S.x,S.y);S.inS=(S.inS||0)+1;
  const E=IN_ENC[m];
  if(E&&S.inS>9&&!IN_STROM[c]&&c!=='p'&&Math.random()<1/15){S.inS=0;await inKampf(pick(E));if(mode!=='walk'||S.map!==m)return r}
  const d=IN_STROM[c];
  if(d&&!P.moving){const[dx,dy,di]=DV[d];if(!solidAt(S.x+dx,S.y+dy)){S.dir=di;P.fx=S.x;P.fy=S.y;P.tx=S.x+dx;P.ty=S.y+dy;P.moving=true;P.w=null}}
  return r}}
// Das Boot nach Hause legt am langen Steg an
MAPS.nebelholm.exits[0].deny=async()=>{
  if(!S.flags.inI||S.flags.inE)return false;
  await inEntscheid();return true};

/* ---------- Texte: Auftrag und Überfahrt ---------- */
szNeu({
 inWerb:[['Ordensmatrose','{Herr|Herrin} Kael? Großkapitän Harms lässt grüßen. Er liegt in der Möwenbucht und sucht jemanden, der sich vor Nebel nicht fürchtet.','{Sir|Lady} Kael? Grand Captain Harms sends his regards. He’s anchored in Gull Bay, looking for someone who isn’t afraid of fog.'],
  ['K','Der Nebel sollte sich vor mir fürchten.','The fog ought to be afraid of me.'],
  ['Ordensmatrose','Das soll ich ihm genau so ausrichten?','Should I tell him that, word for word?']],
 inWerb2:[['Ordensmatrose','Großkapitän Harms wartet am kurzen Steg im Norden der Möwenbucht. Er wartet sehr pünktlich.','Grand Captain Harms is waiting at the short pier in the north of Gull Bay. He is very punctual about waiting.']],
 inH1:[['Großkapitän Harms','{Herr|Herrin} Kael. Reimund Harms, Flotte des Ordens. Verzeiht, dass ich Euch nicht im Sitzen empfange. Der Stuhl ist noch nicht verzeichnet.','{Sir|Lady} Kael. Reimund Harms, Fleet of the Order. Forgive me for not offering you a seat. The chair hasn’t been entered in the books yet.'],
  ['Großkapitän Harms','Vor diesen Inseln verschwand unser schnellster Kutter, die „Lichtbringer“. Zwölf Ritter an Bord. Kapitänin Ilsabe Varn hat nie ein Boot verloren. Und nie eines entkommen lassen.','Our fastest cutter, the “Lichtbringer,” vanished off these islands. Twelve knights on board. Captain Ilsabe Varn never lost a boat. Nor did she ever let one get away.'],
  ['K','Was ist in dem Nebel?','What’s in the fog?'],
  ['Großkapitän Harms','Fischer reden von einer Nebelfürstin im Mantel aus Tang. Meine Schiffe sind zu groß für die Riffe. Ein kleines Boot mit {einem mutigen Ritter|einer mutigen Ritterin} dagegen ist genau richtig.','Fishermen speak of a Mist Queen in a cloak of kelp. My ships are too big for the reefs. A small boat with a brave knight in it, however, is just the right size.']],
 inHJa:[['K','Zwölf Ritter in Dämonenhand. Ich bringe sie heim.','Twelve knights in the hands of demons. I’ll bring them home.'],
  ['Großkapitän Harms','Zwölfeinhalb, wenn man den Schiffsjungen mitzählt. Kinder führe ich halb. Sie brauchen weniger Platz.','Eleven and a half, strictly speaking. One of them is the cabin boy. I count children as half. They take up less room.'],
  ['K','Das ist... ordentlich.','That’s... tidy.'],
  ['Großkapitän Harms','Danke. Das Boot liegt am Steg. Bitte bringt es trocken zurück. Von außen genügt.','Thank you. The boat is at the pier. Please bring it back dry. The outside will do.']],
 inHNein:[['Großkapitän Harms','Ich notiere: später. Der Nebel läuft nicht weg. Die Ritter leider auch nicht.','I’ll note that down: later. The fog isn’t going anywhere. Neither are the knights, I’m afraid.']],
 inHW:[['Großkapitän Harms','Zwölf Ritter, ein Kutter, sechs Kanonen, vierzig Decken. Ich hätte gern alles zurück. Die Decken eilen nicht.','Twelve knights, one cutter, six cannons, forty blankets. I’d like everything back. There’s no hurry about the blankets.']],
 inHW2:[['Großkapitän Harms','Ihr habt also Spuren. Sehr gut. Fahrt nur voraus. Ihr werdet kaum merken, dass wir da sind.','So you’ve found a trail. Very good. Do sail on ahead. You’ll hardly notice we’re there.'],
  ['K','Wieso wir?','What do you mean, “we”?'],
  ['Großkapitän Harms','Nur so eine Redensart. Zur See.','Just a figure of speech. At sea.']],
 inBootZu:[['','Ein Ruderboot. Am Bug steht in sauberer Schrift: „Eigentum der Flotte. Nicht berühren.“','A rowing boat. Neat lettering on the bow reads: “Property of the Fleet. Do not touch.”']],
 inBootW:[['','Ein Ruderboot. Am Bug klebt ein Zettel in Kinderschrift: „Gehört niemand mehr. Gruß Fiete.“','A rowing boat. A note in a child’s handwriting is stuck to the bow: “Doesn’t belong to nobody no more. Regards, Fiete.”'],
  ['','Weit draußen im Nebel läutet etwas, das keine Boje ist.','Far out in the fog something is ringing, and it isn’t a buoy.']],
 inSee:[['','Der Steg wird klein. Vor dem Bug liegt nur noch Grau, und das Boot schaukelt, als hätte es eine Meinung.','The pier grows small. There’s nothing but gray ahead, and the boat rocks as if it had an opinion.'],
  ['Brann','Mir geht es gut.','I’m fine.',inDa('brann')],
  ['K','Du bist grün, Brann.','You’re green, Brann.',inDa('brann')],
  ['Brann','Das ist das Licht.','It’s the light.',inDa('brann')],
  ['','Es ist nicht das Licht.','It is not the light.',inDa('brann')],
  ['Cassian','Im Unterricht hieß es, Seefahrt sei eine Frage der Haltung.','In class they told us seafaring is a matter of posture.',inDa('cassian')],
  ['Lyra','Hört ihr das? Da draußen singt jemand. Ganz tief unten.','Do you hear that? Someone is singing out there. Far, far down.',inDa('lyra')],
  ['','Wo helle Striche über das Wasser ziehen, ist Strömung. Sie nimmt das Boot mit, ob es will oder nicht.','Where bright streaks run across the water, there is a current. It takes the boat along whether it likes it or not.']],
 inZu:[['','Wracks, dicht an dicht. Dazwischen steht der Nebel wie eine Mauer. Mal knirscht es links, mal rechts. Ohne jemanden, der den Weg kennt, endet hier jedes Boot.','Wrecks, one beside the other. Between them the fog stands like a wall. Something creaks to the left, then to the right. Without someone who knows the way, every boat ends here.'],
  ['','Ganz schwach riecht es nach Suppe.','There’s a very faint smell of soup.']],
 inFlasche:[['','Eine Flasche. Darin steckt ein Zettel. Es ist eine Liste, vierzehn Namen, daneben immer dieselbe Zahl: eins.','A bottle with a piece of paper inside. It’s a list of fourteen names, each with the same number beside it: one.'],
  ['K','Eine Zählung. Die Nebelfürstin zählt ihre Gefangenen.','A tally. The Mist Queen is counting her prisoners.',inMit],
  ['K','Bei Harms wären die Hälfte davon Halbe.','On Harms’s list, half of these would be halves.',inOhne]],
 inBucht1:[['','Eine winzige Bucht hinter den Riffen. Jemand hat hier einmal ein Feuer gemacht. Unter den Steinen liegt etwas Goldenes.','A tiny cove behind the reefs. Someone once lit a fire here. Something golden lies beneath the stones.']],
 inBucht2:[['','Zwischen den Riffen liegt ein halbes Boot, und darunter eine Kiste mit dem Zeichen der Ordensküche.','Half a boat lies among the reefs, and beneath it a crate with the mark of the Order’s kitchen.'],
  ['','„Eiserne Ration. Nur im Notfall öffnen.“ Die Kekse sind älter als Kael. Der Rest ist noch gut.','“Emergency rations. Open only in an emergency.” The biscuits are older than Kael. The rest is still good.']]
});

/* ---------- Texte: Möwenholm ---------- */
szNeu({
 inMAn:[['','Möwenholm. Kreide, Wind und mehr Möwen als Meinungen. Am Strand liegt ein Schiff auf der Seite. Die Kanonen sind noch geladen. Es ist kein Schuss gefallen.','Möwenholm. Chalk, wind, and more gulls than opinions. A ship lies on its side on the beach. Its cannons are still loaded. Not a shot was fired.']],
 inJ1:[['Jesper','Halt! Wer da? Ich habe... einen Löffel!','Halt! Who goes there? I’ve got... a spoon!'],
  ['K','Kael vom Sonnenorden.','Kael of the Sun Order.'],
  ['Jesper','DER Kael? Mit Weidenau und allem? Ich habe Euch aus Brotteig gemacht! Zweimal! Der erste ist aufgegangen.','THE Kael? The Weidenau one and everything? I made you out of bread dough! Twice! The first one rose.'],
  ['Jesper','Jesper, Schiffsjunge auf der „Lichtbringer“. Vierzehn Jahre. Ich bin der Letzte. Alle anderen haben ihr Siegel ins Wasser gehalten und dann... abgenommen. Und dann haben sie geweint. Alle. Sogar der Koch.','Jesper, cabin boy on the “Lichtbringer.” Fourteen years old. I’m the last one. All the others held their seals under the water, and then... they took them off. And then they cried. All of them. Even the cook.'],
  ['K','Ein Bann. Man bringt sie dazu, sich selbst zu entwaffnen.','A spell. It makes them disarm themselves.'],
  ['Jesper','Und abends kommen welche aus dem Meer, ganz voller Tang, und rufen meinen Namen. Sie bringen mir Suppe. Bestimmt vergiftet.','And in the evening things come out of the sea, all covered in kelp, and call my name. They bring me soup. It’s bound to be poisoned.'],
  ['K','Hast du sie gegessen?','Did you eat it?'],
  ['Jesper','...Es war sehr kalt an dem Abend.','...It was a very cold evening.'],
  ['Jesper','Im Kutter liegt noch das Logbuch. Allein gehe ich da nicht hinein. Es knarrt.','The logbook is still in the cutter. I’m not going in there by myself. It creaks.']],
 inJWart:[['Jesper','Das Logbuch liegt im Kutter, am Strand im Osten. Ich halte so lange den Löffel bereit.','The logbook is in the cutter, on the eastern beach. I’ll keep the spoon at the ready.']],
 inLog:[['','Das Logbuch der „Lichtbringer“. Die Schrift ist gerade wie ein Lineal.','The logbook of the “Lichtbringer.” The handwriting is as straight as a ruler.'],
  ['','„Boot gestellt. Vier Kinder. Meldung: vier Schatten. Ich habe nachts ihre Schuhe gezählt. Es waren acht. Schatten tragen keine Schuhe.“','“Caught a boat. Four children. Reported: four shadows. That night I counted their shoes. There were eight. Shadows don’t wear shoes.”',inBoot1],
  ['','„Boot verloren, Kurs Süden. Kein Hinweis von Land. Ich habe im Nebel jemanden singen gehört. Es war das Lied meiner Mutter. Meine Mutter ist seit dreißig Jahren tot.“','“Lost a boat, heading south. No word from the shore. I heard someone singing in the fog. It was my mother’s song. My mother has been dead for thirty years.”',inBoot2],
  ['','„Glockenholm. Hundert Jahre unter Wasser, und bei Ebbe hängen noch Töpfe am Herd. Wer die alte Glocke läutet, ruft die Flut. Im Kirchturm liegt das Buch des letzten Lotsen. Darin steht der Weg durch die Wracks.“','“Glockenholm. A hundred years underwater, and at ebb tide there are still pots on the stoves. Whoever rings the old bell calls the flood. The last pilot’s book lies in the church tower. It shows the way through the wrecks.”'],
  ['','Die letzte Seite ist voller Haken und Kratzer. Dämonenschrift.','The last page is nothing but hooks and scratches. Demon script.',inMit],
  ['','Auf der letzten Seite steht: „Wir bleiben hier. Bitte sucht uns nicht. Es fehlen noch drei Decken.“','The last page reads: “We’re staying here. Please don’t look for us. We’re still three blankets short.”',inOhne]],
 inTang:[['Jesper','Da! Da kommen sie! Aus dem Wasser!','There! There they come! Out of the water!'],
  ['','Zwei Gestalten waten an Land, behängt mit Tang. Die eine trägt einen Topf. Bei Dämonen weiß man nie, wofür.','Two figures wade ashore, draped in kelp. One is carrying a pot. With demons, you never know what for.'],
  ['K','Hinter mich, Jesper!','Get behind me, Jesper!']],
 inTangTot:[['','Die Tangritter weichen ins Wasser zurück. Einer hinkt. Der andere stellt vorher noch den Topf ab, sehr vorsichtig, damit nichts überläuft.','The kelp knights retreat into the water. One is limping. The other sets the pot down first, very carefully, so that nothing spills.'],
  ['K','Sie fliehen. Das Licht war stärker.','They’re fleeing. The Light was stronger.'],
  ['Jesper','Der eine hat gesagt, ich soll mir die Ohren warm halten.','One of them told me to keep my ears warm.'],
  ['K','Eine Drohung.','A threat.'],
  ['Jesper','...Ja. Bestimmt.','...Yes. It must be.'],
  ['Jesper','Auf Glockenholm, im Süden, steht eine alte Glocke. Der Steuermann sagte immer, wer durch die Wracks will, muss erst auf ein Kirchendach. Ich dachte, das sei ein Witz.','There’s an old bell on Glockenholm, to the south. The helmsman always said that if you want to get through the wrecks, you first have to get onto a church roof. I thought he was joking.']],
 inJ2:[['Jesper','Glockenholm liegt im Süden. Bei Ebbe kann man dort durch die Gassen laufen. Bei Flut nicht mehr so gut.','Glockenholm is to the south. At ebb tide you can walk its lanes. At flood tide, not so much.']],
 inJ3:[['Jesper','Ihr wisst jetzt, wie man durch die Wracks kommt? Dann holt Ihr sie heim. Alle. Sagt dem Koch, ich habe den Topf gespült.','So now you know how to get through the wrecks? Then you’ll bring them home. All of them. Tell the cook I washed the pot.']],
 inJ4:[['Jesper','Ihr wart bei ihnen? Geht es ihnen gut? Ich meine: Sind sie sehr verzaubert?','You’ve been to see them? Are they all right? I mean: are they very enchanted?'],
  ['K','Sie lachen viel.','They laugh a lot.'],
  ['Jesper','Der Steuermann auch? Dann ist es schlimm.','Even the helmsman? Then it’s bad.']],
 // Jespers Wache
 inWa0:[['Jesper','Würdet Ihr heute Nacht hierbleiben? Nur bis es hell ist. Ich habe keine Angst. Ich schlafe nur nicht.','Would you stay here tonight? Just until it gets light. I’m not afraid. I just don’t sleep.']],
 inWaNein:[['Jesper','Klar. Ihr habt zu tun. Ich zähle einfach wieder die Möwen. Gestern kam ich bis zweihundertelf.','Of course. You’re busy. I’ll just count the gulls again. Yesterday I got to two hundred and eleven.']],
 inWa1:[['','Das Feuer ist klein. Hinter dem Segeltuch atmet das Meer. Jesper hält sein Siegel mit beiden Händen fest, damit es nicht klappert.','The fire is small. Beyond the sailcloth, the sea is breathing. Jesper holds his seal in both hands so it won’t rattle.'],
  ['Jesper','Der Koch hat gesagt, es sei wie beim Zahnziehen. Kurz schlimm und dann ganz viel Luft.','The cook said it’s like having a tooth pulled. Awful for a moment, and then there’s so much air.'],
  ['Jesper','Was sieht man, wenn man es abnimmt?','What do you see when you take it off?']],
 inWaA:[['K','Ich weiß es nicht. Ich habe es nie abgenommen.','I don’t know. I’ve never taken mine off.',inMit],
  ['K','Alles, was vorher auch da war. Nur mit Gesichtern.','Everything that was there before. Only with faces.',inOhne],
  ['Jesper','Habt Ihr Angst davor?','Does it scare you?'],
  ['K','Nein.','No.',inMit],['K','Ja. Immer noch.','Yes. It still does.',inOhne],
  ['','Danach ist es lange still. Dann lehnt sich etwas an Kaels Schulter und schnarcht.','After that it is quiet for a long time. Then something leans against Kael’s shoulder and snores.'],
  ['Jesper','...Ihr seid sitzen geblieben. Die ganze Nacht. Hier. Den Knoten habe ich vom Steuermann. Er geht nie auf. Außer man will.','...You stayed. All night long. Here. The helmsman taught me this knot. It never comes undone. Unless you want it to.']],
 inWaB:[['K','Dunkelheit. Dämonen, überall. Das Siegel ist das Einzige, was zwischen dir und ihnen steht.','Darkness. Demons everywhere. The seal is the only thing standing between you and them.',inMit],
  ['K','Nichts Besonderes. Schlaf jetzt.','Nothing special. Go to sleep now.',inOhne],
  ['','Jesper nickt. Er hält das Siegel danach noch fester. Schlafen kann er nicht. Er sagt es auch nicht.','Jesper nods. After that he grips the seal even tighter. He can’t sleep. He doesn’t say so, either.'],
  ['Jesper','Danke, dass Ihr da wart. Hier, der Knoten ist vom Steuermann. Ich wollte ihn eigentlich behalten.','Thank you for being here. Here, the helmsman taught me this knot. I’d actually meant to keep it.']],
 // nach dem Siegelfall
 inJW:[['Jesper','Halt! Wer... Ihr tragt keins. Ihr seid Kael und Ihr tragt keins!','Halt! Who... You’re not wearing one. You’re Kael, and you’re not wearing one!'],
  ['K','Nein. Nicht mehr.','No. Not anymore.'],
  ['Jesper','Dann haben sie Euch auch.','Then they’ve got you, too.'],
  ['','Aus dem Wasser stapfen zwei Männer in Ölzeug, Tang auf den Schultern. Der eine trägt einen Topf und flucht leise über den Deckel.','Two men in oilskins tramp out of the water, kelp on their shoulders. One is carrying a pot and quietly cursing the lid.'],
  ['Steuermann Boie','Abend, Jesper. Erbsen. Tede sagt, du sollst die Ohren warm halten.','Evening, Jesper. Peas. Tede says to keep your ears warm.'],
  ['Jesper','Seht Ihr sie? Seht Ihr, wie sie aussehen?','Can you see them? Can you see what they look like?'],
  ['K','Ich sehe einen Mann mit einem Topf, Jesper.','I see a man with a pot, Jesper.'],
  ['','Jesper sieht lange auf den Topf. Dann nimmt er ihn, ohne näher zu kommen als nötig.','Jesper looks at the pot for a long time. Then he takes it, coming no closer than he has to.']],
 inBoieWeg:[['Steuermann Boie','{Der|Die} Kael. Ohne Blech auf der Brust. Na, dann kann ich es auch sagen: Zwischen dem dritten und dem vierten Wrack, dicht an der Galionsfigur vorbei. Fahrt hin. Die Kapitänin wird Euch anschreien. Danach gibt es Essen.','Kael, of all people. With no tin on your chest. Well, then I might as well tell you: between the third and fourth wrecks, close by the figurehead. Go on over. The captain will yell at you. After that, there’s food.']],
 inJW2:[['Jesper','Der Steuermann sagt, es tut nicht weh. Aber er hat dabei so komisch geguckt.','The helmsman says it doesn’t hurt. But he had such a funny look on his face when he said it.']],
 inMLeer:[['','Das Lager ist leer. Der Topf steht gespült neben der Feuerstelle, mit dem Löffel darin.','The camp is empty. The pot stands washed beside the fire pit, with the spoon in it.']],
 inTopf:[['','Erbsensuppe. Sie ist noch warm. Jemand hat ein Tuch um den Topf gewickelt.','Pea soup. It’s still warm. Someone has wrapped a cloth around the pot.']],
 inZeltT:[['','Ein Zelt aus Segeltuch. Drinnen liegen zwölf Decken. Elf sind ordentlich gefaltet.','A sailcloth tent. There are twelve blankets inside. Eleven are neatly folded.']]
});

/* ---------- Texte: Glockenholm ---------- */
szNeu({
 inGAn:[['','Glockenholm. Vor hundert Jahren kam hier in einer Nacht das Meer. Bei Ebbe gibt es das Dorf wieder her, für ein paar Stunden und ungern.','Glockenholm. A hundred years ago, the sea came here in a single night. At ebb tide it gives the village back, for a few hours and reluctantly.'],
  ['Brann','Fester Boden. Ich sage nie wieder etwas Schlechtes über Schlamm.','Solid ground. I’ll never say a bad word about mud again.',inDa('brann')]],
 inGl0:[['','Die Flutglocke. In den Rand ist etwas eingeschlagen: „Einmal ruft sie das Meer. Einmal schickt sie es heim.“ Um den Klöppel liegt eine Kette mit einem Schloss.','The tide bell. Words are struck into its rim: “One ring calls the sea. One ring sends it home.” A chain with a lock is wrapped around the clapper.'],
  ['','Irgendwo da unten im Dorf hatte ein Küster den Schlüssel.','Somewhere down there in the village, a sexton had the key.']],
 inGlAuf:[['','Der Schlüssel dreht sich, als wäre er gestern erst geölt worden. Die Kette fällt ins Gras.','The key turns as if it had been oiled only yesterday. The chain drops into the grass.']],
 inGlFlut:[['','Ein Ton, tief wie ein Brunnen. Das Meer hört ihn. Es kommt ohne Eile, Gasse für Gasse, wie jemand, der hier wohnt.','A single note, deep as a well. The sea hears it. It comes without hurry, lane by lane, like someone who lives here.']],
 inGlEbbe:[['','Der Ton rollt hinaus, und das Wasser geht ihm nach. Zuletzt gibt es die Türschwellen frei.','The note rolls out, and the water follows it. Last of all, it lets go of the doorsteps.']],
 inKeller:[['','Eine Kellerluke, halb offen. Von unten schaut ein Ruderboot heraus. Es hat Augen.','A cellar hatch, half open. A rowing boat is peering out from below. It has eyes.']],
 inKellerT:[['','Der Krebs trägt sein Boot ein paar Häuser weiter und sieht sich beleidigt um. An einem Haken über der Treppe hängt ein Schlüssel. Daneben steht: „Glocke. Bitte zurückhängen.“','The crab carries its boat a few houses along and looks back, offended. A key hangs on a hook above the stairs. Next to it is written: “Bell. Please hang back up.”']],
 inKellerL:[['','Der Keller des Küsters. Der Haken ist leer. Kael fühlt sich beobachtet, von einem leeren Haken.','The sexton’s cellar. The hook is empty. Kael feels watched, by an empty hook.']],
 inTuerK:[['','Die Kirchentür. Der Schlick liegt bis zur Klinke, und von innen drückt noch mehr dagegen. Hoch oben im Dach ist eine Luke. Da käme nur ein Boot hin.','The church door. Silt lies as high as the handle, and more is pushing from inside. High up in the roof there is a hatch. Only a boat could get up there.']],
 inTuerM:[['','Über der Tür sind drei Fische gemalt, rot, gelb und grün. Hier wohnte ein Maler. Die Tür ist verschüttet. Unter dem Dach ist ein Fenster, viel zu hoch.','Three fish are painted above the door: red, yellow and green. A painter lived here. The door is buried. There’s a window under the roof, much too high up.']],
 inHaus1:[['','Auf dem Herd steht ein Topf. Darin wohnt jetzt ein Seestern. Er sieht zufrieden aus.','There’s a pot on the stove. A starfish lives in it now. It looks content.']],
 inHaus2:[['','In den Türrahmen hat jemand geritzt, wie groß die Kinder waren. Der letzte Strich ist von dem Abend, an dem das Wasser kam.','Someone carved the children’s heights into the doorframe. The last mark is from the evening the water came.']],
 inHaus3:[['','Ein Tisch, gedeckt für sechs. Die Muscheln haben sich auf die Teller gesetzt, als hätte man sie gerufen.','A table, set for six. Mussels have settled on the plates as if they had been called to dinner.']],
 inKirche:[['','Durch die Luke fällt Licht auf die Glockenstube. Auf einem Brett liegt ein Buch in Wachstuch: „Fahrwege um Glockenholm. Von Lotse Eike. Wer es ausleiht, bringt es bei Ebbe zurück.“','Light falls through the hatch into the belfry. A book wrapped in oilcloth lies on a shelf: “Channels Around Glockenholm. By Eike the Pilot. If you borrow it, return it at ebb tide.”'],
  ['','Auf der vorletzten Seite ist ein Ring aus Riffen gezeichnet, und mitten hindurch ein dünner Strich. „Dicht am dritten Riff. Nicht dem Nebel glauben. Dem Geruch von Essen folgen.“','The second to last page shows a ring of reefs, with a thin line running right through the middle. “Keep close to the third reef. Don’t trust the fog. Follow the smell of food.”'],
  ['K','Jetzt habe ich dich, Nebelfürstin.','Now I’ve got you, Mist Queen.',inMit]],
 inKircheL:[['','Die Glockenstube. Auf dem Brett ist noch der helle Fleck, wo das Buch lag.','The belfry. There’s still a pale patch on the shelf where the book used to lie.']],
 inMaler:[['','Der Dachboden des Malers. Alles ist grau, nur ein kleiner Topf nicht. Hundert Jahre unter Wachs, und das Blau darin sieht aus wie ein Morgen, an dem man schwimmen geht.','The painter’s attic. Everything is gray except for one small pot. After a hundred years under wax, the blue inside looks like a morning made for swimming.'],
  ['K','Ein blauer Fisch hätte dem Haus gutgetan.','A blue fish would have suited the house.',()=>S.flags.inBlau!==1],
  ['K','Das ist es. Das ist genau das Blau.','That’s it. That’s exactly the blue.',()=>S.flags.inBlau===1]],
 inMalerL:[['','Graue Töpfe, graue Pinsel. Auf dem Boden ist ein Kreis aus Staub, wo das Blau stand.','Gray pots, gray brushes. There’s a ring of dust on the floor where the blue stood.']],
 inMalerZ:[['','Ein Dachfenster, dick mit Salz verkrustet. Dahinter schimmert etwas Buntes. Unter der Kruste gibt der Riegel nach.','An attic window, thickly crusted with salt. Something colorful glimmers behind it. Under the crust, the latch gives way.']],
 // Die Vorsängerin
 inVo1:[['','Auf dem First sitzt eine Frau, die unten keine Füße hat. Sie kämmt ihr Haar mit einem Rechen aus der Küsterei. Um sie herum ist das Wasser ganz still.','On the ridge of the roof sits a woman with no feet. She is combing her hair with a rake from the sexton’s shed. All around her the water is perfectly still.'],
  ['Die Vorsängerin','Noch einer mit Blech auf dem Herzen. Die Letzte hat bei mir gesessen, bis es hell wurde. Danach hat sie ihres ausgezogen.','Another one with tin over the heart. The last one sat with me until dawn. After that, she took hers off.',inMit],
  ['Die Vorsängerin','Keins mehr. Gut. Dann muss ich nicht so laut singen.','Not anymore. Good. Then I needn’t sing so loud.',inOhne],
  ['K','Du hast dieses Dorf ins Meer gesungen.','You sang this village into the sea.',inMit],
  ['Die Vorsängerin','Das Meer kann das allein. Ich kam danach. Jemand musste bei den Kindern bleiben.','The sea can manage that by itself. I came afterwards. Someone had to stay with the children.']],
 inVo2:[['Die Vorsängerin','Leg das Eisen ins Boot und setz dich. Oder heb es hoch. Aber dann singe ich mit allen Glocken.','Lay your iron in the boat and sit down. Or raise it. But then I’ll sing with all the bells.']],
 inVoWeg:[['Die Vorsängerin','Ich habe Zeit. Ich hatte immer Zeit.','I have time. I’ve always had time.']],
 inVoHoer:[['','Kael legt die Waffe weg. Es ist ein Schlaflied. Es hat sehr viele Strophen, und in jeder kommt ein Name vor.','Kael lays the weapon aside. It is a lullaby. It has a great many verses, and there is a name in every one.'],
  ['','Zwischen zwei Strophen summt Kael weiter. Einfach so. Niemand hat {ihm|ihr} die Melodie beigebracht.','Between two verses Kael goes on humming. Just like that. No one ever taught {him|her} the tune.'],
  ['Die Vorsängerin','Du kennst es.','You know it.'],
  ['K','Ein Trick. Ein guter. Fast hätte ich etwas gefühlt.','A trick. A good one. I almost felt something.',inMit],
  ['K','Meine Mutter hat es gesungen. Bevor ich da war.','My mother used to sing it. Before I was born.',inOhne],
  ['Die Vorsängerin','Dann nimm das mit. Es ist aus einer Träne, aber nicht aus einer von mir.','Then take this with you. It was made from a tear, though not one of mine.']],
 inVoTot:[['','Die Glocken unter dem Wasser schweigen. Die Vorsängerin lässt sich in die Gasse sinken und sieht Kael an, nicht böse, nur müde.','The bells beneath the water fall silent. The First Singer lets herself sink into the lane and looks at Kael, not angry, only tired.'],
  ['Die Vorsängerin','Heute Nacht singt keiner für sie. Morgen wieder. Hier. Damit du weißt, wie schwer so ein Lied ist.','Tonight no one will sing for them. Tomorrow I will again. Here. So you’ll know how heavy a song like this is.'],
  ['K','Sie gibt auf. Das Dorf ist gerettet.','She’s given up. The village is saved.',inMit]],
 inVo9:[['Die Vorsängerin','Das Mädchen vom zweiten Haus rechts mochte die dritte Strophe am liebsten. Da kommt ein Dachs vor.','The girl from the second house on the right liked the third verse best. There’s a badger in it.']]
});

/* ---------- Texte: Nebelholm ---------- */
szNeu({
 inNAn:[['','Der Nebel geht auf wie ein Vorhang. Dahinter liegt ein Dorf. Schiffsrümpfe, umgedreht, mit Fenstern und Blumentöpfen. Es riecht nach Zwiebeln.','The fog opens like a curtain. Behind it lies a village. Upturned hulls with windows and flowerpots. It smells of onions.'],
  ['','An einem langen Tisch sitzen die Ritter der „Lichtbringer“. Sie flicken Netze und lachen. Zwischen ihnen sitzen Schatten. Einer der Schatten bekommt gerade die Nase geputzt.','The knights of the “Lichtbringer” are sitting at a long table. They’re mending nets and laughing. Shadows sit among them. One of the shadows is having its nose wiped.',inMit],
  ['K','Verzaubert. Alle elf. Sie merken es nicht einmal.','Enchanted. All eleven. They don’t even notice.',inMit],
  ['','An einem langen Tisch sitzen Ritter ohne Siegel und Leute ohne Zuhause. Man kann nicht mehr sagen, wer was ist. Jemand rückt auf der Bank zur Seite.','Knights without seals and people without homes are sitting at a long table. You can no longer tell which is which. Someone moves over on the bench.',inOhne]],
 inNLeer:[['','Kein Nebel mehr. Die Hütten stehen offen. Auf dem Tisch hat niemand abgeräumt, er liegt einfach auf der Seite.','No more fog. The huts stand open. No one cleared the table, it’s just lying on its side.'],
  ['K','So sieht Frieden aus. Sehr aufgeräumt.','This is what peace looks like. Very orderly.',inMit],
  ['K','Ich habe ihm den Weg gezeigt. Es war nicht einmal schwer.','I showed him the way. It wasn’t even hard.',inOhne]],
 inI1:[['','Zwischen den Hütten steht sie: ein Mantel aus Tang, eine Krone aus Treibholz und Anker, und wo ein Gesicht sein sollte, nur Nebel.','She stands among the huts: a cloak of kelp, a crown of driftwood and anchor iron, and where a face should be, only mist.'],
  ['Nebelfürstin','{Der berühmte|Die berühmte} Kael. Setzt Euch. Es gibt Zwiebelsuppe.','The famous Kael. Sit down. There’s onion soup.'],
  ['K','Gebt mir die Ritter zurück!','Give me back the knights!'],
  ['Nebelfürstin','Boie! Willst du zurück?','Boie! Do you want to go back?'],
  ['Steuermann Boie','Heute ist Zwiebelsuppe.','It’s onion soup today.'],
  ['Nebelfürstin','Ihr seht, ich halte sie mit eiserner Hand.','As you can see, I rule them with an iron fist.'],
  ['K','Spottet nur. Ihr habt ihnen die Siegel gestohlen.','Mock me if you like. You stole their seals.'],
  ['Nebelfürstin','Sie haben sie selbst abgelegt. Ich zuerst. Jetzt zähle ich jede Nacht die Betten. Wenn eines leer ist, schlafe ich nicht.','They took them off themselves. I was the first. Now I count the beds every night. If one is empty, I don’t sleep.']],
 inI1a:[['Nebelfürstin','In einer Nacht zeigte uns jemand am Steg die Richtung. Süden, zu den Inseln. Ich war schnell. Ich war immer schnell. In dem Boot saßen vier Kinder.','One night, someone on the pier pointed the way for us. South, to the islands. I was fast. I was always fast. There were four children in that boat.'],
  ['K','Vier Schatten.','Four shadows.'],
  ['Nebelfürstin','Das habe ich auch gemeldet. Seitdem stehen dort vier Betten, und keiner darf sich hineinlegen.','That’s what I reported, too. Ever since, there have been four beds over there, and no one is allowed to lie in them.'],
  ['','Hundertzwanzig Gold waren es. Kael weiß nicht, warum {ihm|ihr} das jetzt einfällt.','It was a hundred and twenty gold. Kael doesn’t know why that comes to mind now.']],
 inI1b:[['Nebelfürstin','Eines Abends fragten wir am Steg nach einem Boot. Da stand jemand vom Orden und sagte: Ich habe nichts gesehen. Den Satz habe ich mir gemerkt. Ich sage ihn seitdem selbst sehr oft.','One evening we asked about a boat at the pier. Someone from the Order was standing there and said: I didn’t see anything. I remembered that sentence. I’ve been saying it a lot myself ever since.'],
  ['K','Das... kann jeder gewesen sein.','That... could have been anyone.'],
  ['Nebelfürstin','Die vier aus dem Boot sitzen da drüben. Eine Möwe haben sie Kael genannt. Sie klaut.','The four from that boat are sitting over there. They named a seagull Kael. It steals.']],
 inI1z:[['Nebelfürstin','Geht wieder, wenn Ihr müsst. Aber sagt niemandem den Weg. Da drin schlafen Leute.','Leave again, if you must. But don’t tell anyone the way. There are people sleeping in there.'],
  ['K','Sie hat Angst. Gut. Ich sollte zum Steg zurück und mir etwas überlegen.','She’s afraid. Good. I should go back to the pier and think of something.']],
 inI2:[['Nebelfürstin','Vierunddreißig Betten. Gestern Nacht waren alle voll. Das ist kein Bann, Kael. Das ist ein guter Tag.','Thirty-four beds. Last night every one of them was full. That’s not a spell, Kael. That’s a good day.']],
 inIW:[['Ilsabe Varn','Stehen bleiben. Hände so, dass ich sie... Oh. Ihr tragt keins.','Stop right there. Hands where I can... Oh. You’re not wearing one.'],
  ['','Sie ist um die vierzig, und sie hat lange nicht geschlafen. Der Mantel ist aus Ölzeug. Das Grüne daran ist Tang, zum Trocknen.','She’s around forty, and she hasn’t slept in a long time. Her cloak is made of oilskin. The green on it is kelp, hung up to dry.'],
  ['K','Harms nennt Euch die Nebelfürstin.','Harms calls you the Mist Queen.'],
  ['Ilsabe Varn','Reimund hat mir auch einmal bescheinigt, ich sei zuverlässig. Setzt Euch. Es gibt Zwiebelsuppe.','Reimund also once certified that I was reliable. Sit down. There’s onion soup.']],
 inIWa:[['Ilsabe Varn','Seht nicht zu den vier Betten. Ich tue es schon genug. Jemand zeigte uns die Richtung, und ich war schnell.','Don’t look at those four beds. I do that enough already. Someone pointed the way for us, and I was fast.'],
  ['K','Das war ich. Am Steg. Ich habe mit dem Finger darauf gezeigt.','That was me. At the pier. I pointed right at it.'],
  ['','Ilsabe sagt lange nichts. Dann schiebt sie Kael die zweite Schüssel hin.','Ilsabe says nothing for a long time. Then she pushes the second bowl over to Kael.'],
  ['Ilsabe Varn','Dann zählen wir ab jetzt zu zweit.','Then from now on, there are two of us counting.'],
  ['Tarek','Drei. Drei von den Betten könnt ihr wegräumen. Ole, Fenja und Tilda habe ich aus der Brandung gezogen. Sie leben. Jannik nicht.','Three. You can put three of those beds away. I pulled Ole, Fenja and Tilda out of the surf. They’re alive. Jannik isn’t.',inDa('tarek')],
  ['','Ilsabe setzt sich. Mitten auf den Weg, mit dem Löffel in der Hand.','Ilsabe sits down. Right in the middle of the path, with the spoon in her hand.',inDa('tarek')]],
 inIWb:[['Ilsabe Varn','Ihr habt damals am Steg nichts gesehen. Das war das Klügste, was je einer vom Orden zu mir gesagt hat. Die vier streiten da drüben gerade um einen Löffel.','You didn’t see anything that night at the pier. It was the smartest thing anyone from the Order ever said to me. The four of them are over there fighting about a spoon.']],
 inIWz:[['','Vom Steg her klingt ein Horn, sehr höflich, zweimal kurz.','A horn sounds from the pier, very politely, two short blasts.'],
  ['Steuermann Boie','Drei Schiffe vor den Wracks! Unter Sonnensegeln!','Three ships off the wrecks! Under sun sails!'],
  ['Ilsabe Varn','Reimund. Er ist Euch nachgefahren. Er kommt immer erst, wenn ein anderer den Weg gemacht hat.','Reimund. He followed you. He only ever comes once someone else has cleared the way.'],
  ['K','Dann fahre ich ihm entgegen.','Then I’ll go out to meet him.']],
 inIW2:[['Ilsabe Varn','Er liegt draußen vor den Wracks. Vom Steg aus könnt Ihr ihn sehen. Er putzt bestimmt gerade etwas.','He’s lying off the wrecks. You can see him from the pier. I’m sure he’s polishing something.']],
 inI9:[['Nebelfürstin','Ihr hättet nur mit dem Finger zeigen müssen. Danke, dass Ihr die Hand in der Tasche gelassen habt.','All you had to do was point. Thank you for keeping your hand in your pocket.'],
  ['K','Ich habe nur Ritter beschützt.','I was only protecting knights.'],
  ['Nebelfürstin','Das habe ich früher auch immer gesagt.','I always used to say that, too.']],
 inI9W:[['Ilsabe Varn','Fünfunddreißig Betten. Der Junge schnarcht. Es ist das schönste Geräusch auf der ganzen Insel.','Thirty-five beds. The boy snores. It’s the most beautiful sound on the whole island.']],
 inBoieT:[['Steuermann Boie','Ich soll zurück unter Harms? Der hat mir einmal den Sonntag gestrichen, weil er nicht in die Spalte passte.','Go back under Harms? He once canceled my Sunday because it didn’t fit in the column.']],
 inBoieK:[['Steuermann Boie','Mein Bein? Zwei Leute haben mich am Strand verprügelt, als ich Suppe bringen wollte. Der eine sah aus wie Ihr.','My leg? Two people beat me up on the beach when I was bringing soup. One of them looked just like you.'],
  ['K','Ein Doppelgänger. Dämonen können so etwas.','A double. Demons can do that.'],
  ['Steuermann Boie','Natürlich.','Of course they can.']],
 inTede:[['Smutje Tede','Auf dem Kutter habe ich für zwölf gekocht. Hier koche ich für vierunddreißig. Und zum ersten Mal sagt einer Danke.','On the cutter I cooked for twelve. Here I cook for thirty-four. And for the first time, someone says thank you.']],
 inTede2:[['Smutje Tede','Hat der Junge seine Suppe gegessen? Er schiebt immer die Karotten zur Seite. Sagt ihm, ich sehe das.','Did the boy eat his soup? He always pushes the carrots aside. Tell him I can see that.']],
 inTede9:[['Smutje Tede','Er hat die Karotten gegessen. Alle. Ich musste kurz raus.','He ate his carrots. Every one. I had to step outside for a moment.']],
 inGeske:[['Matrosin Geske','Ich flicke Netze. Früher habe ich welche ausgeworfen, nach Leuten. Das Flicken dauert länger.','I mend nets. I used to cast them, to catch people. Mending takes longer.']],
 inGeske9:[['Matrosin Geske','Harms’ Schiffe liegen gut auf dem Riff. Das gibt acht neue Hütten. Er hat so sauberes Holz.','Harms’s ships are sitting nicely on the reef. That’s eight new huts. His timber is so clean.']],
 inNetz:[['','Ein Fischernetz. Darin hängen elf goldene Siegel wie ein seltsamer Fang. So prahlt die Nebelfürstin mit ihrer Beute.','A fishing net. Eleven golden seals hang in it like some strange catch. This is how the Mist Queen shows off her spoils.',inMit],
  ['','Elf Siegel in einem Netz. Jedes hat jemand selbst hineingehängt. Ganz rechts ist noch ein Haken frei.','Eleven seals in a net. Each one was hung there by its owner. On the far right, one hook is still empty.',()=>!S.seal&&!S.flags.inJe],
  ['','Zwölf Siegel in einem Netz. Der letzte Haken hängt etwas schief. Daran ist ein Knoten, der nie aufgeht.','Twelve seals in a net. The last hook hangs a little crooked. It’s tied with a knot that never comes undone.',()=>!S.seal&&S.flags.inJe===1]],
 inNetzL:[['','Ein leeres Netz. Harms hat jedes Siegel einzeln quittieren lassen.','An empty net. Harms made someone sign for each seal individually.']],
 inBetten:[['','Vier kleine Betten unter einem Vordach, frisch bezogen. Auf keinem liegt eine Falte.','Four small beds under an awning, freshly made. There’s not a crease on any of them.'],
  ['','Auf dem letzten steht ein Paar Kinderschuhe. Ordentlich, mit den Spitzen zur Tür.','A pair of children’s shoes stands on the last one. Neatly, with the toes pointing to the door.',inOhne]],
 inHuette:[['','Durch das Fenster sieht man zwei Betten, einen Kachelofen aus Kanonenkugeln und ein Glas mit Blumen.','Through the window you can see two beds, a stove built from cannonballs, and a jar of flowers.']],
 inHuetteL:[['','Zwei Bretter über der Tür. Dahinter ist es dunkel. Das Glas mit den Blumen steht noch da.','Two boards across the door. It’s dark inside. The jar of flowers is still there.']],
 inTisch:[['','Der lange Tisch. Zwölf Sorten Löffel, vierunddreißig Schüsseln. An einem Platz steht eine volle und niemand sitzt davor. „Für den, der noch kommt“, sagt der Koch.','The long table. Twelve kinds of spoons, thirty-four bowls. A full one stands at one place with no one sitting at it. “For whoever’s still coming,” says the cook.']],
 inTischL:[['','Der Tisch liegt auf der Seite. Die Löffel hat jemand eingesammelt und gezählt.','The table is lying on its side. Someone has collected the spoons and counted them.']],
 inKr:[['','Fünf Kreuze aus Schiffsholz. „Dämonen, unbenannt, fünf Stück“, hat ein Schreiber darauf vermerkt.','Five crosses made of ship’s timber. “Demons, unnamed, five of,” a clerk has noted on them.',inMit],
  ['','Fünf Kreuze. Am mittleren hängt ein blaues Band: „Ilsabe Varn. Sie hat gezählt.“ Auf den anderen stehen Boie, Tede und zwei Namen, die Kael nie gehört hat.','Five crosses. A blue ribbon hangs on the middle one: “Ilsabe Varn. She kept count.” The others say Boie, Tede, and two names Kael has never heard.',inOhne],
  ['','Darunter hat jemand mit Kreide geschrieben: „Die vier Kleinen sind im Süden. Geske.“','Beneath it someone has written in chalk: “The four little ones are in the south. Geske.”',()=>!S.seal&&S.flags.boot!==1]],
 // Das Blau
 inBl1:[['','Ein Schatten hockt vor einem Brett und malt. Er hält Kael etwas entgegen: einen leeren Farbtopf. Auf dem Brett sind drei bunte Fische und ein leerer.','A shadow is crouching in front of a board, painting. It holds something out to Kael: an empty paint pot. There are three colorful fish on the board, and an empty one.',inMit],
  ['Matrosin Geske','Er braucht Blau. Für den vierten. Er sagt, normales Blau geht nicht, es muss nach Schwimmen aussehen. Auf Glockenholm soll ein Maler gewohnt haben.','He needs blue. For the fourth one. He says ordinary blue won’t do, it has to look like swimming. They say a painter used to live on Glockenholm.',inMit],
  ['Jannik','Hallo. Ich bin Jannik. Ich bin sieben und habe kein Blau mehr. Normales geht nicht. Es muss nach Schwimmen aussehen.','Hello. I’m Jannik. I’m seven, and I’m out of blue. The normal kind won’t do. It has to look like swimming.',inOhne],
  ['Matrosin Geske','Auf Glockenholm hat ein Maler gewohnt. Oben unter dem Dach.','A painter used to live on Glockenholm. Up under the roof.',inOhne]],
 inBl1x:[['','Ein Brett, vom Meer glatt gewaschen. Darauf sind drei bunte Fische und ein leerer.','A board, washed smooth by the sea. There are three colorful fish on it, and an empty one.'],
  ['Matrosin Geske','Das trieb am Morgen danach neben uns. Für den vierten fehlte ihm wohl das Blau. Auf Glockenholm hat ein Maler gewohnt, oben unter dem Dach. Ich habe mich nie getraut hinzufahren.','It was drifting beside us the morning after. I suppose he’d run out of blue for the fourth. A painter used to live on Glockenholm, up under the roof. I never dared to go there.'],
  ['K','Dämonen malen Fische?','Demons paint fish?',inMit],
  ['Matrosin Geske','Jannik schon. In der Möwenbucht steht ein Kreuz für ihn. Da gehört das Blau hin.','Jannik did. There’s a cross for him in Gull Bay. That’s where the blue belongs.']],
 inBl2:[['','Der Schatten sieht in den Topf. Dann sieht er sehr lange Kael an. Dann malt er, mit der Zunge zwischen den Zähnen.','The shadow looks into the pot. Then it looks at Kael for a very long time. Then it paints, with its tongue between its teeth.',inMit],
  ['K','Seit wann haben Schatten eine Zunge?','Since when do shadows have tongues?',inMit],
  ['Jannik','Das ist es! Das ist das Schwimmblau! Guck, Ole! Guck!','That’s it! That’s the swimming blue! Look, Ole! Look!',inOhne],
  ['','Der vierte Fisch wird ein bisschen größer als die anderen. In Kaels Hand liegt plötzlich ein Ring, aus Gold vom Strand gebogen.','The fourth fish turns out a little bigger than the others. Suddenly there is a ring in Kael’s hand, bent from gold found on the beach.']],
 inBl2x:[['','Kael kniet vor dem kleinen Kreuz und malt den vierten Fisch aus. Das Blau läuft nicht. Es hat hundert Jahre auf genau diese Stelle gewartet.','Kael kneels before the small cross and fills in the fourth fish. The blue doesn’t run. It has waited a hundred years for exactly this spot.'],
  ['K','Ich weiß nicht, warum ich das tue. Es ist nur Farbe.','I don’t know why I’m doing this. It’s only paint.',inMit],
  ['K','Es sieht nach Schwimmen aus, Jannik.','It looks like swimming, Jannik.',inOhne],
  ['','Der alte Fischer legt wortlos einen Ring daneben, aus Gold, das der Strand hergibt. Dann nimmt er ihn wieder auf und drückt ihn Kael in die Hand.','Without a word, the old fisherman lays a ring beside it, made of gold the beach gives up. Then he picks it up again and presses it into Kael’s hand.']],
 inBlK:[['','Ein kleines Kreuz im Gras. Darauf sind drei bunte Fische gemalt und ein leerer.','A small cross in the grass. Three colorful fish are painted on it, and an empty one.']],
 inBlK9:[['','Ein kleines Kreuz im Gras. Alle vier Fische sind bunt. Der blaue schaut aufs Meer.','A small cross in the grass. All four fish are colored in. The blue one is looking out to sea.']],
 inJan9:[['','Der Schatten malt schon den fünften Fisch. Er hat Kaels Haare.','The shadow is already painting the fifth fish. It has Kael’s hair.',inMit],
  ['Jannik','Das ist der fünfte. Das bist du. Du guckst so, weil du zuerst nicht wusstest, dass du schwimmen kannst.','This is the fifth one. That’s you. You look like that because at first you didn’t know you could swim.',inOhne]]
});

/* ---------- Texte: Entscheidung ---------- */
szNeu({
 inEn0:[['','Draußen vor den Wracks liegen drei Schiffe mit goldenen Sonnen im Segel. Ein Beiboot kommt heran. Es ist frisch gestrichen.','Three ships lie off the wrecks, golden suns on their sails. A launch approaches. It has been freshly painted.'],
  ['Großkapitän Harms','{Herr|Herrin} Kael. Welch ein Zufall. Wir folgen Euch erst seit der Bucht.','{Sir|Lady} Kael. What a coincidence. We’ve only been following you since the bay.'],
  ['Großkapitän Harms','Dort hinten also. Dann fehlt mir nur noch eines: der Weg durch die Wracks. Ihr müsst nichts tun. Nur zeigen.','So that’s where they are. Then I’m missing only one thing: the way through the wrecks. You don’t have to do a thing. Just point.'],
  ['K','Und dann?','And then?'],
  ['Großkapitän Harms','Dann räume ich auf. Elf Ritter, ein Kutter, der Rest nach Liste.','Then I’ll tidy up. Eleven knights, one cutter, the rest according to the list.'],
  ['Brann','Kael. Die da drin haben mir Suppe gegeben. Mir. Obwohl ich über die Reling... na, du weißt schon.','Kael. The people in there gave me soup. Me. Even though I’d just been over the rail... well, you know.',inDa('brann')],
  ['Cassian','Ein Großkapitän hat gefragt. Da gibt es doch nichts zu überlegen. Oder?','A Grand Captain asked you a question. There’s nothing to think about. Is there?',inDa('cassian')]],
 inZeig:[['K','Dicht am dritten Riff. Dann dem Geruch von Essen nach.','Close by the third reef. Then follow the smell of food.'],
  ['Großkapitän Harms','Vorbildlich. Fahrt bitte voraus. Falls etwas im Weg steht.','Exemplary. Please go on ahead. In case something is in the way.'],
  ['','Es steht etwas im Weg. Die „Lichtbringer“ liegt quer in der Einfahrt, zum ersten Mal seit Monaten im Wasser. Am Ruder steht eine Gestalt aus Tang und Nebel.','Something is in the way. The “Lichtbringer” lies across the entrance, afloat for the first time in months. At the helm stands a figure of kelp and mist.'],
  ['Nebelfürstin','Ihr habt gezeigt. Ihr habt wirklich wieder gezeigt.','You pointed. You really pointed again.',inBoot1],
  ['Nebelfürstin','Ihr habt gezeigt. Beim letzten Mal habt Ihr geschwiegen. Ich hatte mich so darauf verlassen.','You pointed. Last time you kept quiet. I was counting on it.',inBoot2],
  ['K','Geht aus dem Weg. Ich befreie sie.','Get out of the way. I’m freeing them.'],
  ['Nebelfürstin','Boie, bring sie hinten hinaus. Alle. Zähl sie. Ich brauche nur ein bisschen Zeit.','Boie, take them out the back. All of them. Count them. I only need a little time.']],
 inZeigT:[['Nebelfürstin','Dreiunddreißig. Boie... es müssen vierunddreißig sein. Zähl noch einmal...','Thirty-three. Boie... it has to be thirty-four. Count again...'],
  ['','Der Nebel fällt in sich zusammen. Auf dem Deck liegt ein Säbel. Harms’ Schiffe ziehen vorbei, eines nach dem anderen, sehr ordentlich.','The mist collapses. A saber lies on the deck. Harms’s ships glide past, one after another, very orderly.'],
  ['','Es dauert bis zum Abend. Aus dem Dorf kommen Schreie. Kael hört Dämonen.','It lasts until evening. Screams come from the village. Kael hears demons.',inMit]],
 inLohn:[['Großkapitän Harms','Erledigt. Acht Ritter, wohlbehalten und in Ketten. Achtzehneinhalb Schatten. Ihr seht, wie praktisch das mit den Halben ist: Es geht fast immer auf.','Done. Eight knights, safe and in chains. Eighteen and a half shadows. You see how practical the halves are: it nearly always works out.'],
  ['K','Und wo sind sie jetzt?','And where are they now?'],
  ['Großkapitän Harms','Verzeichnet. Hier, ein Orden am Band, der Säbel und das Gold. Bitte einmal unterschreiben.','Entered in the books. Here, a medal on a ribbon, the saber and the gold. Sign here, please.'],
  ['Jesper','Großkapitän Harms sagt, ich darf jetzt auch eine Liste führen. Ihr habt sie befreit, oder? Alle? Der Koch hat nämlich gar nicht gewinkt.','Grand Captain Harms says I can keep a list now, too. You freed them, didn’t you? All of them? Because the cook didn’t wave at all.'],
  ['K','Alle, Jesper.','All of them, Jesper.']],
 inSchw:[['K','Da ist nichts. Nur Nebel.','There’s nothing there. Just fog.'],
  ['Großkapitän Harms','Ihr riecht nach Zwiebeln, {Herr|Herrin} Kael.','You smell of onions, {Sir|Lady} Kael.'],
  ['K','Da drin sind elf Ritter. Wenn Ihr mit Kanonen hineinschießt, trefft Ihr sie.','There are eleven knights in there. If you fire your cannons, you’ll hit them.',inMit],
  ['K','Da drin schlafen vierunddreißig Leute. Umkehren, Harms.','Thirty-four people are sleeping in there. Turn back, Harms.',inOhne],
  ['Großkapitän Harms','Das ist eingerechnet. Nun, dann fahre ich eben selbst. Ich war immer gut in Geometrie.','That’s been factored in. Well then, I’ll just find it myself. I was always good at geometry.'],
  ['','Das erste Schiff findet das dritte Riff. Das zweite findet das erste Schiff. Das dritte hält an und schämt sich.','The first ship finds the third reef. The second finds the first ship. The third stops and looks embarrassed.'],
  ['Großkapitän Harms','Mit Euch hatte ich eigentlich keinen Verlust eingeplant. Kanonen! Auf das Ruderboot!','I really hadn’t planned on losing you. Cannons! Target that rowing boat!']],
 inSchwW:[['','Drei Schiffe liegen vor den Wracks. Vom größten beugt sich ein Mann mit sauberen Handschuhen.','Three ships lie off the wrecks. A man in clean gloves leans down from the largest.'],
  ['Großkapitän Harms','{Herr|Herrin} Kael. Ihr steht nicht mehr auf der Liste der Ritter. Ihr steht auf der anderen.','{Sir|Lady} Kael. You’re no longer on the list of knights. You’re on the other one.']],
 inSchwT:[['Großkapitän Harms','Ich werde das melden müssen.','I’m going to have to report this.'],
  ['K','Der Kasten da ist noch dicht. Es ist sogar ein Stuhl drin.','That launch still floats. It even has a chair in it.'],
  ['','Harms wird in sein frisch gestrichenes Beiboot gesetzt. Die Strömung nimmt ihn mit, nach Süden, wo keiner Listen liest. Die Matrosen bitten um Zwiebelsuppe.','Harms is put into his freshly painted launch. The current carries him off to the south, where nobody reads lists. The sailors ask for onion soup.']],
 inDanach:[['','Am Steg von Nebelholm steht das ganze Dorf. Keiner jubelt. Einer hält Kael ein Handtuch hin.','The whole village is standing on the pier of Nebelholm. No one cheers. Someone holds out a towel to Kael.'],
  ['','Dann legt noch ein Boot an, schief, mit einem Löffel als Ruder.','Then one more boat pulls in, crookedly, with a spoon for an oar.'],
  ['Jesper','Ich habe die Kanonen gehört. Ich dachte, jetzt sind alle... Ich wollte nicht der Letzte sein.','I heard the cannons. I thought, now they’re all... I didn’t want to be the last one.'],
  ['Smutje Tede','Du hast ja die Ohren ganz kalt.','Your ears are freezing.'],
  ['','Jesper hält sein Siegel ins Wasser, wie die anderen damals. Dann zieht er sich die Kette über den Kopf.','Jesper holds his seal under the water, the way the others did. Then he pulls the chain over his head.'],
  ['K','Jesper, nicht!','Jesper, don’t!',inMit],
  ['Jesper','Oh.','Oh.'],
  ['Jesper','Kael hat gesagt, er weiß es nicht. Deshalb habe ich mich getraut. Einer, der es nicht weiß, lügt einen nicht an.','Kael said {he|she} didn’t know. That’s why I dared. Someone who doesn’t know isn’t lying to you.',()=>S.flags.inWa===1&&!!S.seal],
  ['Jesper','Mit Gesichtern. So wie Ihr gesagt habt. Alles mit Gesichtern.','With faces. Just like you said. Everything has faces.',()=>S.flags.inWa===1&&!S.seal],
  ['Jesper','Da sind gar keine Dämonen. Warum habt Ihr das gesagt? Da ist nur der Koch, und er weint schon wieder.','There aren’t any demons. Why did you say there would be? There’s only the cook, and he’s crying again.',()=>S.flags.inWa===2],
  ['Jesper','Da ist nur der Koch. Er hat Mehl im Bart. Und er weint schon wieder.','It’s only the cook. He’s got flour in his mustache. And he’s crying again.',()=>!S.flags.inWa],
  ['','Es bleibt sehr lange still. Dann fragt jemand, wer Suppe möchte.','It stays quiet for a very long time. Then someone asks who’d like some soup.']],
 inGlocke:[['Nebelfürstin','Für Euch. Früher läuteten wir sie, wenn wir ein Boot gestellt hatten. Jetzt läutet sie, wenn das Essen fertig ist.','For you. We used to ring it when we’d caught a boat. Now it rings when dinner’s ready.',inMit],
  ['Ilsabe Varn','Für Euch. Früher läuteten wir sie, wenn wir ein Boot gestellt hatten. Jetzt läutet sie, wenn das Essen fertig ist.','For you. We used to ring it when we’d caught a boat. Now it rings when dinner’s ready.',inOhne],
  ['K','Ich habe heute Ritter beschützt. Mehr war es nicht.','I protected some knights today. That’s all it was.',inMit]],
 inJe1:[['Jesper','Ich habe allen die Hand gegeben und gefragt, wie sie heißen. Das hat den ganzen Tag gedauert. Wusstet Ihr, dass sie alle einen Namen haben?','I shook everyone’s hand and asked their names. It took all day. Did you know that they all have names?'],
  ['K','Dämonen lügen, Jesper.','Demons lie, Jesper.',inMit],
  ['Jesper','Das hat Kael aus Brotteig auch immer gesagt.','That’s what bread-dough Kael always said, too.',inMit],
  ['K','Ja. Ich lerne sie auch gerade.','Yes. I’m learning them, too.',inOhne]],
 inJe2:[['Jesper','Schiffsjunge Jesper, zur Stelle! Ich habe heute siebzehn Boote verzeichnet. Vier davon halb.','Cabin Boy Jesper, reporting! I’ve entered seventeen boats in the books today. Four of them as halves.'],
  ['K','Gut gemacht, Jesper.','Well done, Jesper.',inMit],
  ['Jesper','Der Knoten hält übrigens noch. Also, bei Euch. Meinen musste ich abgeben. Er stand nicht auf der Liste.','Your knot is still holding, by the way. I had to hand mine in. It wasn’t on the list.',()=>!!S.flags.inWa]],
 inJe2W:[['Jesper','Ihr tragt keins. Das muss ich... das muss ich eigentlich aufschreiben.','You’re not wearing one. I have to... I’m really supposed to write that down.'],
  ['K','Dann schreib es auf. Und schreib dazu, dass ich dich angelogen habe. Der Koch hat nicht gewinkt, weil er nicht konnte.','Then write it down. And write that I lied to you. The cook didn’t wave because he couldn’t.'],
  ['','Jesper sieht auf seine Liste. Dann knickt er sie sehr klein zusammen und steckt sie in den Schuh.','Jesper looks at his list. Then he folds it up very small and puts it in his shoe.']]
});

/* ---------- Möwenbucht ---------- */
async function inHarms(){
  const f=S.flags;
  if(!f.inA){
    if(!f.inH){f.inH=1;await sz('inH1')}
    if(await ask('Zu den Inseln fahren und die Ritter befreien?',['Den Auftrag annehmen','Jetzt nicht'])!==0){save();return sz('inHNein')}
    f.inA=1;sfx('ok');await sz('inHJa');toast('Kael hat jetzt ein Boot.');save();return}
  return sz(f.inMH?'inHW2':'inHW');
}
async function inBoot(){
  const f=S.flags;
  if(!f.inA){
    if(!inWeg()&&!f.inE)return sz('inBootZu');
    await sz('inBootW');f.inA=1}
  if(await ask('Mit dem Boot hinausfahren?',['Ablegen','Hierbleiben'])!==0)return;
  sfx('blip');S.inS=0;await go('inselmeer',1,13);
}

/* ---------- Möwenholm ---------- */
async function inJesper(){
  const f=S.flags;
  if(inWeg()&&(f.inJ||0)<2){f.inJ=2;await sz('inJW');await inBoieZeigt();save();return}
  if(!f.inJ){f.inJ=1;await sz('inJ1');save();return}
  if(f.inJ===1){
    if(!f.inLog)return sz('inJWart');
    await sz('inTang');
    if(await battle(['tangritter','tangritter'],{boss:1,noFlee:1,intro:'Tangritter steigen aus der Brandung!'})!=='win')return;
    f.inJ=2;await sz('inTangTot');save();return}
  if(inWeg()&&!f.inBuch){await inBoieZeigt();save();return}
  if(!f.inWa){
    await sz(f.inI?'inJ4':f.inBuch?'inJ3':'inJ2');await sz('inWa0');
    if(await ask('Die Nacht über bei Jesper bleiben?',['Sitzen bleiben','Jetzt nicht'])!==0)return sz('inWaNein');
    await fadeTo(1,500);S.clk=(Math.floor((S.clk||0)/DAYN))*DAYN+230;await fadeTo(0,600);
    await sz('inWa1');
    const r=await ask('Was sagt Kael?',inWeg()?['Die Wahrheit','„Nichts Besonderes. Schlaf jetzt.“']:['„Ich weiß es nicht.“','„Du würdest nur Dämonen sehen.“']);
    f.inWa=r===1?2:1;
    await sz(r===1?'inWaB':'inWaA');
    await fadeTo(1,500);S.clk=(Math.floor(S.clk/DAYN)+1)*DAYN+10;healAll();await fadeTo(0,600);
    await gainGear('inknoten','Geschenkt');save();return}
  return sz(inWeg()?'inJW2':f.inI?'inJ4':f.inBuch?'inJ3':'inJ2');
}
async function inBoieZeigt(){await sz('inBoieWeg');if(!S.flags.inBuch){S.flags.inBuch=1;sfx('lvl');toast('Kael kennt jetzt den Weg durch die Wracks.')}}
async function inLogbuch(){const f=S.flags;await sz('inLog');if(!f.inLog){f.inLog=1;save()}}

/* ---------- Glockenholm ---------- */
async function inLaeuten(){
  const f=S.flags;
  if(!f.inKey)return sz('inGl0');
  if(f.inKey===1){f.inKey=2;await sz('inGlAuf')}
  if(await ask(f.inFlut?'Die Flut nach Hause schicken?':'Die Flut rufen?',['Läuten','Lieber nicht'])!==0)return;
  IN_LAEUT=now+2600;boaTon('glocke',.8);await sleep(OPT.fast===2?300:1100);await fadeTo(1,500);f.inFlut=f.inFlut?0:1;await fadeTo(0,700);
  await sz(f.inFlut?'inGlFlut':'inGlEbbe');save();
}
async function inKellerluke(){
  const f=S.flags;if(f.inKey)return sz('inKellerL');
  await sz('inKeller');
  if(await battle(['wrackkrebs','wrackkrebs'],{intro:'Das Boot steht auf und hat Beine!'})!=='win')return;
  f.inKey=1;sfx('ok');await sz('inKellerT');save();
}
async function inKirchenluke(){const f=S.flags;if(f.inBuch===2)return sz('inKircheL');await sz('inKirche');if(!f.inBuch)toast('Kael kennt jetzt den Weg durch die Wracks.');f.inBuch=2;sfx('lvl');save()}
async function inDachboden(){const f=S.flags;if(f.inFa||f.inBlau===9)return sz('inMalerL');await sz('inMalerZ');await sz('inMaler');f.inFa=1;sfx('ok');await Nar('Kael nimmt den Topf mit dem Blau an sich.');save()}
async function inVorsaengerin(){
  const f=S.flags;if(f.inLied>1)return sz('inVo9');
  if(!f.inLied){f.inLied=1;await sz('inVo1')}
  await sz('inVo2');
  const r=await ask('Was tut Kael?',['Die Waffe weglegen und zuhören','Kämpfen (sehr schwer)','Weiterfahren']);
  if(r===0){f.inLied=3;await fadeTo(.75,900);await sz('inVoHoer');await fadeTo(0,600);healAll();await gainGear('introddel','Geschenkt');save();return}
  if(r!==1){save();return sz('inVoWeg')}
  if(await battle(['invorsaenger'],{boss:1,noFlee:1,ort:'inmeer',intro:'Die Vorsängerin holt Luft. Hundert Glocken auch.'})!=='win')return;
  f.inLied=2;await sz('inVoTot');await gainGear('introddel');save();
}

/* ---------- Nebelholm ---------- */
async function inIlsabe(){
  const f=S.flags,w=!S.seal;
  if(f.inE===2)return sz(w?'inI9W':'inI9');
  if(!f.inI){
    if(w){await sz('inIW');await sz(f.boot===1?'inIWa':'inIWb');await sz('inIWz')}
    else{await sz('inI1');await sz(f.boot===1?'inI1a':'inI1b');await sz('inI1z')}
    f.inI=1;save();return}
  return sz(w?'inIW2':'inI2');
}
async function inJannik(){
  const f=S.flags,x=f.boot===1;
  if(f.inBlau===9)return sz(x?'inBlK9':'inJan9');
  if(!f.inBlau){f.inBlau=1;await sz(x?'inBl1x':'inBl1');save();if(x||!f.inFa)return}
  if(x)return f.inFa?Nar('Das Blau gehört zu dem kleinen Kreuz in der Möwenbucht.'):sz('inBl1x');
  if(!f.inFa)return sz('inBl1');
  f.inBlau=9;await sz('inBl2');await gainGear('inmuschel','Geschenkt');if(!f.route)addRuf('ruf_kreis',1);save();
}
async function inKreuzMalen(alt){
  const f=S.flags;if(f.inBlau===9)return sz('inBlK9');
  if(!f.inFa)return alt?alt():sz('inBlK');
  if(await ask('Den vierten Fisch ausmalen?',['Ausmalen','Jetzt nicht'])!==0)return;
  f.inBlau=9;await sz('inBl2x');await gainGear('inmuschel','Geschenkt');save();
}

/* ---------- Die Entscheidung ---------- */
async function inEntscheid(){
  const f=S.flags;await go('inselmeer',25,13);S.dir=3;
  let r=1;
  if(inWeg()||!S.seal)await sz('inSchwW');
  else{await sz('inEn0');do r=await ask('Harms wartet auf eine Antwort.',['Den Weg durch die Wracks zeigen','Schweigen']);while(r!==0&&r!==1)}
  save();
  if(r===0){
    await sz('inZeig');
    if(await battle(['innebel'],{boss:1,noFlee:1,ort:'indeck',intro:'Die Nebelfürstin stellt sich vor ihre Beute!'})!=='win')return;
    f.inE=1;f.inJe=2;await sz('inZeigT');healAll();await fadeTo(1,600);
    await go('bucht',18,4);S.dir=1;await sz('inLohn');
    S.gold+=1500;sfx('ok');toast('+1500 Gold');await gainGear('insaebel','Geschenkt');await gainGear('inorden','Verliehen');addRuf('ruf_orden',2);save();return}
  if(S.seal)await sz('inSchw');
  if(await battle(['inharms','inmatrose','inmatrose'],{boss:1,noFlee:1,ort:'indeck',intro:'Großkapitän Harms zieht den Degen und entschuldigt sich!'})!=='win')return;
  f.inE=2;f.inJe=1;await sz('inSchwT');healAll();
  await go('nebelholm',2,11);S.dir=1;await sz('inDanach');await sz('inGlocke');await gainGear('inglocke','Geschenkt');
  if(!inWeg()){addRuf('ruf_orden',-1);addRuf('ruf_kreis',2)}save();
}

/* ---------- Figuren und Dinge ---------- */
const IN_HUETTEN=[[9,5],[13,5],[18,5],[9,9],[8,15]];
function inEnts(a){
  const f=S.flags,m=S.map,w=!S.seal,p=(id,x,y,o)=>a.push({id,x,y,...o}),s=k=>()=>sz(k),
    breit=(id,x,y,b,o)=>{p(id,x,y,{...o,b});for(let i=1;i<b;i++)p(id+'_'+i,x+i,y,{spot:1,talk:o.talk})};
  if(m==='stadt'){if(inOffen()&&!inWeg()&&!f.inA&&!f.inE&&!auAktiv()&&!(S.x===IN_WERBER[0]&&S.y===IN_WERBER[1]))p('inwerber',...IN_WERBER,{look:'inmatrose',talk:async()=>{if(f.inHin)return sz('inWerb2');await sz('inWerb');f.inHin=1;save()}})}
  else if(m==='bucht'){
    if(inOffen()&&!(S.x===19&&S.y===3)){
      if(!inWeg()&&!f.inE)p('inharms',19,3,{look:'inharms',talk:inHarms});
      if(f.inE===1)p('injesper',19,3,{look:'injesper',talk:s(w?'inJe2W':'inJe2')})}
    if(inOffen()){
      p('inboot',23,4,{prop:'ruderboot',talk:inBoot});
      if(f.boot===1){const k=a.find(e=>e.id==='owkreuz');
        if(k){if(f.inBlau){const alt=k.talk;k.talk=()=>inKreuzMalen(alt)}}
        else if(f.inBlau)p('inkreuzb',5,16,{prop:'owkreuz',talk:()=>inKreuzMalen()});
        if(f.inBlau===9)p('inblautopf',6,16,{prop:'infarbe',talk:s('inBlK9')})}}
  }
  else if(m==='inselmeer'){
    if(!f.inBuch)p('inzu',23,13,{prop:'inwrack',v:0,talk:s('inZu')});
    if(f.inI&&!f.inE){p('inflotte1',20,12,{prop:'inschiff',v:1,talk:()=>Nar('Ein Schiff der Ordensflotte. An Deck wird gefegt.')});p('inflotte2',19,8,{prop:'inschiff',v:1,talk:()=>Nar('Ein Schiff der Ordensflotte. An Deck wird gefegt.')})}
    if(f.inE===2)p('ingrund',20,15,{prop:'inschiff',v:2,talk:()=>Nar('Harms’ Flaggschiff sitzt fest auf dem dritten Riff. An der Reling trocknet Wäsche aus Nebelholm.')});
    const T_=[['inT1',6,11,0,'trank',3],['inT2',14,26,1,'aether',2],['inT4',20,6,0,'feder',1]];
    for(const[id,x,y,v,k,n]of T_)if(!f[id])p(id,x,y,{prop:'intreib',v,talk:()=>chest(id,k,n)});
    if(!f.inT3)p('inT3',29,23,{prop:'intreib',v:2,talk:async()=>{await sz('inFlasche');await chest('inT3','tee',2)}});
    if(!f.inB1)p('inB1',32,3,{chest:1,talk:async()=>{await sz('inBucht1');f.inB1=1;S.gold+=420;sfx('ok');toast('+420 Gold');await chest('inB1','aether',2);save()}});
    if(!f.inB2)p('inB2',4,26,{chest:1,talk:async()=>{await sz('inBucht2');await chest('inB2','trank',5);S.items.feder=(S.items.feder||0)+1;toast('Phönixfeder ×1');save()}});
  }
  else if(m==='moewenholm'){
    const da=!f.inE;
    p('infeuer',13,8,{fire:1,talk:campfire});
    p('inzelt1',10,7,{prop:'inzelt',talk:s('inZeltT')});p('inzelt1a',11,7,{spot:1,talk:s('inZeltT')});p('inzelt2',15,7,{prop:'inzelt',talk:s('inZeltT')});p('inzelt2a',16,7,{spot:1,talk:s('inZeltT')});
    if(da)p('injesper',12,9,{look:'injesper',talk:inJesper});
    if(f.inJ===2)p('intopf',14,9,{prop:'zbtopf',talk:s(da?'inTopf':'inMLeer')});
    for(const[x,y]of[[21,14],[22,14],[21,15],[22,15]])p('inkutter'+x+y,x,y,{spot:1,talk:inLogbuch});
    if(!f.inM1)p('inM1',5,12,{look:'wrackkrebs',gr:.75,foe:['wrackkrebs','krabbe'],flag:'inM1'});
    if(!f.inM2)p('inM2',20,8,{look:'klabauter',gr:.6,foe:['klabauter','klabauter'],flag:'inM2'});
    if(!f.inMc)p('inMc',5,9,{chest:1,talk:()=>chest('inMc','aether',2)});
  }
  else if(m==='glockenholm'){
    p('inglocke',7,9,{prop:'inglocke',talk:inLaeuten});
    if(!inFlut()){
      for(const x of[12,13])p('inkeller'+x,x,18,{spot:1,talk:inKellerluke});
      if(!f.inKey)p('inkrebs',12,18,{look:'wrackkrebs',gr:.75,talk:inKellerluke});
      for(let x=11;x<15;x++)p('inh1'+x,x,17,{spot:1,talk:inKellerluke});
      for(let x=12;x<16;x++)p('inh2'+x,x,6,{spot:1,talk:s('inTuerM')});
      for(let x=19;x<23;x++)p('inh3'+x,x,5,{spot:1,talk:s('inHaus1')});
      for(let x=17;x<21;x++)p('inh4'+x,x,19,{spot:1,talk:s('inHaus2')});
      for(let x=24;x<27;x++)p('inh5'+x,x,10,{spot:1,talk:s('inHaus3')});
      for(let x=18;x<23;x++)p('inki'+x,x,12,{spot:1,talk:s('inTuerK')});
      if(!f.inM3)p('inM3',23,14,{look:'galionsgeist',gr:.75,foe:['galionsgeist','nebelqualle','klabauter'],flag:'inM3'});
      if(!f.inGc)p('inGc',14,21,{chest:1,talk:()=>chest('inGc','feder',1)});
    }else{
      p('inturmluke',19,10,{prop:'inluke',v:f.inBuch===2?1:0,talk:inKirchenluke});
      p('inmalerluke',14,5,{prop:'inluke',v:f.inFa||f.inBlau===9?1:0,talk:inDachboden});
      p('invorsaenger',22,9,{look:'invorsaenger',gr:.8,talk:inVorsaengerin});
      if(!f.inGd)p('inGd',12,16,{chest:1,talk:()=>chest('inGd','aether',2)});
    }
  }
  else if(m==='nebelholm'){
    const leer=f.inE===1,sh=!w;
    IN_HUETTEN.forEach(([x,y],i)=>breit('inhuette'+i,x,y,3,{prop:'inrumpf',v:leer?1:0,talk:s(leer?'inHuetteL':'inHuette')}));
    breit('innetz',5,9,2,{prop:'insiegel',v:leer?1:0,talk:s(leer?'inNetzL':'inNetz')});
    breit('intisch',17,13,6,{prop:'intafel',v:leer?1:0,talk:s(leer?'inTischL':'inTisch')});
    if(leer){for(let i=0;i<5;i++)p('inkr'+i,18+i,9,{prop:'inkreuz',v:i===2?1:0,talk:s('inKr')});return}
    p('infeuer',12,13,{fire:1,talk:campfire});
    if(f.boot===1){for(let i=0;i<4;i++)p('inbett'+i,18+i,9,{prop:'inkoje',v:1,talk:s('inBetten')});p('inbrett',16,9,{prop:'inbrett',v:0,talk:inJannik})}
    else{
      p('inbrett',19,9,{prop:'inbrett',v:f.inBlau===9?1:0,talk:inJannik});p('injannik',20,9,{look:'kind',shadow:sh,talk:inJannik});
      p('inole',19,15,{look:'sjunge',shadow:sh,talk:()=>inRede('Ole','Die Möwe da oben heißt Kael. Sie klaut immer nur das Beste. Das ist ein Lob.')});
      p('intilda',21,15,{look:'smaedchen',shadow:sh,talk:()=>inRede('Tilda','Ich huste nicht mehr. Willst du mal hören, wie ich nicht huste?')});
      p('infenja',17,15,{look:'smaedchen',shadow:sh,talk:()=>inRede('Fenja','Meine Katze wartet in der Bucht. Sag ihr, ich habe sie nicht vergessen. Sie versteht das.')})}
    p('inilsabe',14,8,{look:w?'inilsabe':'innebel',...(w?{}:{shadow:1,gr:.72}),talk:inIlsabe});
    p('inboie',7,12,{look:'inboie',talk:s(f.inJ===2&&!w&&!f.inE?'inBoieK':'inBoieT')});
    p('intede',18,12,{look:'intede',talk:f.inE===2?s('inTede9'):()=>szReihe('inTede',['inTede','inTede2'])});
    p('ingeske',21,12,{look:'ingeske',talk:s(f.inE===2?'inGeske9':'inGeske')});
    if(f.inJe===1)p('injesper',20,12,{look:'injesper',talk:s('inJe1')});
    p('inleut1',11,7,{look:'baeuerin',shadow:sh,talk:()=>inRede('Bäuerin','Ich habe gegen einen Ritter Karten gespielt. Er hat verloren und mir das Dach gedeckt.')});
    p('inleut2',19,7,{look:'alter',shadow:sh,talk:()=>inRede('Alter Mann','Drei Kriege, zwei Siedlertrecks, ein Schiffbruch. Und jetzt streite ich über Zwiebeln. Herrlich.')});
    p('inleut3',23,16,{look:'fischerin',shadow:sh,talk:()=>inRede('Fischerin','Die Kapitänin geht nachts herum und zählt uns. Wir husten dann leise, damit sie weiß, dass wir da sind.')});
  }
}
let IN_WERBER=[17,9];
{const alt=ents;ents=function(){const a=alt();if(inFrei())inEnts(a);return a}}
{const alt=onEnter;onEnter=async function(){
  if(inHier()){const f=S.flags,E={inselmeer:['inSee','inSee'],moewenholm:['inMH','inMAn'],glockenholm:['inGl','inGAn'],nebelholm:['inNebel',f.inE===1?'inNLeer':'inNAn']}[S.map];
    if(S.map==='nebelholm'&&f.inE===1&&f.inNebel===1){f.inNebel=2;await sz('inNLeer');save()}
    else if(!f[E[0]]){f[E[0]]=1;await sz(E[1]);save()}}
  return alt()}}

/* ---------- Ziele ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt();if(!inOffen())return s;
  const f=S.flags,z=(k,t,map,id)=>s.push(nz(k,t,{map,id}));
  if(f.inHin&&!f.inA&&!inWeg()&&!f.inE)z('inz','Die Inseln: Großkapitän Harms wartet am kurzen Steg in der Möwenbucht.','bucht','inharms');
  if(f.inA&&!f.inE){
    const T_='Die Inseln: ';
    if(f.inI)z('inz',T_+'Zurück zum Steg von Nebelholm.','nebelholm','insteg');
    else if(f.inBuch)f.inNebel?z('inz',T_+(S.seal?'Die Nebelfürstin zur Rede stellen.':'Mit der Kapitänin von Nebelholm sprechen.'),'nebelholm','inilsabe'):z('inz',T_+'Durch den Ring aus Wracks nach Nebelholm fahren.','nebelholm','inilsabe');
    else if(!f.inMH)z('inz',T_+'Mit dem Boot nach Möwenholm fahren, der Insel mit den Kreidefelsen.','moewenholm','injesper');
    else if(!f.inJ||f.inJ===1&&f.inLog||inWeg())z('inz',T_+'Mit dem Schiffsjungen auf Möwenholm sprechen.','moewenholm','injesper');
    else if(f.inJ===1)z('inz',T_+'Im gestrandeten Kutter auf Möwenholm das Logbuch suchen.','moewenholm','inkutter2114');
    else if(!f.inGl)z('inz',T_+'Auf Glockenholm im Süden den Weg durch die Wracks finden.','glockenholm','inglocke');
    else if(!f.inKey)inFlut()?z('inz',T_+'Die Flutglocke auf Glockenholm läuten.','glockenholm','inglocke'):z('inz',T_+'Den Schlüssel für die Flutglocke suchen, irgendwo in den Kellern von Glockenholm.','glockenholm','inkeller12');
    else if(!inFlut())z('inz',T_+'Mit der Flutglocke auf Glockenholm das Meer rufen.','glockenholm','inglocke');
    else z('inz',T_+'Mit dem Boot auf das Kirchendach von Glockenholm fahren.','glockenholm','inturmluke')}
  if(f.inBlau===1&&!(f.inE===1&&f.boot!==1)){
    const T_='Das Blau für den vierten Fisch: ';
    if(!f.inFa)inFlut()?z('inblau',T_+'Unter dem Dach des Malers auf Glockenholm nachsehen.','glockenholm','inmalerluke'):z('inblau',T_+'Das Haus des Malers auf Glockenholm hat ein Dachfenster. Bei Flut käme man hin.','glockenholm','inglocke');
    else f.boot===1?z('inblau',T_+'Die Farbe zu Janniks Kreuz in der Möwenbucht bringen.','bucht',owG('m1')===1?'owkreuz':'inkreuzb'):z('inblau',T_+'Die Farbe nach Nebelholm bringen.','nebelholm','injannik')}
  if(f.inLied===1)z('inlied','Das Lied der Vorsängerin: Sie sitzt bei Flut auf dem Kirchendach von Glockenholm.','glockenholm',inFlut()?'invorsaenger':'inglocke');
  if(f.inJ===2&&!f.inWa&&!f.inE)z('inwa','Jespers Wache: Auf Möwenholm eine Nacht am Feuer sitzen bleiben.','moewenholm','injesper');
  return s}}
// Von draußen führt nur das Boot am kurzen Steg zu den Inseln
{const alt=goalTeile;goalTeile=function(){
  const G=alt();if(!inFrei())return G;
  for(const x of G.side)if(/^in(z|blau|lied|wa)$/.test(x.k)&&x.z){
    if(IN_KARTEN.includes(x.z.map)&&!inHier())x.z={map:'bucht',id:'inboot'};
    else if(x.z.id==='insteg')x.z={map:'nebelholm',x:0,y:11}}
  return G}}

/* ---------- Abspann ---------- */
const IN_ABS={
 1:{n:'Nebelholm',ton:'abend',bg:['meer'],p:[['graeber',170,{n:5}]],t:['Auf Nebelholm stehen noch die Hütten. Der Nebel ist nie zurückgekommen. In den Listen des Ordens steht: „Inseln, leer. Geht auf.“','The huts on Nebelholm are still standing. The fog never came back. The Order’s records say: “Islands, empty. The figures add up.”']},
 2:{n:'Nebelholm',ton:'morgen',bg:['meer'],p:[['haus',90],['haus',170,{w:40}],['blumen',240]],t:['Auf Nebelholm zählt Ilsabe Varn noch immer jede Nacht die Betten. Es werden mehr. Manchmal schläft sie dabei ein.','On Nebelholm, Ilsabe Varn still counts the beds every night. There are more and more of them. Sometimes she falls asleep while counting.']}};
for(const k in IN_ABS)I18N_D[IN_ABS[k].t[0]]=IN_ABS[k].t[1];
{const alt=absTafeln;absTafeln=function(art){
  const T_=alt(art),e=IN_ABS[S.flags.inE];if(art==='licht'||!e)return T_;
  T_.splice(Math.max(0,T_.length-1),0,{...e,t:e.t[0]});return T_}}

/* ---------- Tagebuch ---------- */
TB.push({k:'injesper',w:f=>f.inJ===2&&!f.route,n:'Möwenholm',t:['Zwei Ritter aus Tang kamen aus dem Meer, um einen Jungen zu holen. Ich habe sie zurückgeschlagen. Sie haben einen Topf dagelassen. Ich habe ihn nicht angerührt. Er roch gut.'],r:'Es war Erbsensuppe. Der mit dem Topf hieß Boie.'},
 {k:'innebel',w:f=>f.inI&&f.inE!==1&&!f.route,n:'Nebelholm',t:['Die Nebelfürstin hält elf Ritter gefangen. Sie flicken Netze und essen Zwiebelsuppe. Ich habe noch nie so fröhliche Gefangene gesehen. Es muss ein sehr starker Bann sein.'],r:'Es war kein Bann. Es war ein Dienstag.'},
 {k:'inweg1',w:f=>f.inE===1,n:'Der Weg durch die Wracks',t:['Ich habe Harms den Weg gezeigt. Es war nur ein Finger. Er hat alles sehr ordentlich aufgeschrieben. Im Säbel der Nebelfürstin ist innen etwas eingeritzt, lauter kleine Striche, immer fünf und fünf.'],r:'Vierunddreißig Striche. Einer für jedes Bett.'},
 {k:'inweg2',w:f=>f.inE===2,n:'Der Weg durch die Wracks',t:['Harms wollte den Weg wissen. Ich habe gesagt, da ist nur Nebel. Dann hat er auf mich geschossen. Ich habe bestimmt das Richtige getan. Ich weiß nur nicht, für welche Seite.'],r:'Für die mit der Suppe.'},
 {k:'inlied',w:f=>f.inLied===3,n:'Ein Lied',t:['Eine Sirene hat für mich gesungen, und ich habe die Waffe weggelegt. Natürlich nur zum Schein. Seitdem summe ich.'],r:'Es ist dasselbe Lied. Es war immer dasselbe Lied.'},
 {k:'inblau',w:f=>f.inBlau===9,n:'Schwimmblau',t:['Ich habe einen Topf blauer Farbe durch halb Glockenholm getragen, für einen gemalten Fisch. Niemand hat es mir befohlen.'],r:'Es war für Jannik. Er war sieben.'});

/* ---------- Englisch ---------- */
wrEN({
 'Vor den Inseln':'Off the Islands',Möwenholm:'Möwenholm',Glockenholm:'Glockenholm',Nebelholm:'Nebelholm',
 'Flottenorden am Band':'Fleet Medal on a Ribbon',Verliehen:'Awarded','Zu den Inseln fahren und die Ritter befreien?':'Sail to the islands and free the knights?','Den Auftrag annehmen':'Accept the mission','Kael hat jetzt ein Boot.':'Kael now has a boat.',
 'Mit dem Boot hinausfahren?':'Take the boat out?',Ablegen:'Cast off','Tangritter steigen aus der Brandung!':'Kelp knights rise from the surf!','Die Nacht über bei Jesper bleiben?':'Stay with Jesper through the night?','Sitzen bleiben':'Stay','Was sagt Kael?':'What does Kael say?','Die Wahrheit':'The truth','„Nichts Besonderes. Schlaf jetzt.“':'“Nothing special. Go to sleep now.”','„Ich weiß es nicht.“':'“I don’t know.”','„Du würdest nur Dämonen sehen.“':'“You’d see nothing but demons.”',
 'Kael kennt jetzt den Weg durch die Wracks.':'Kael now knows the way through the wrecks.','Die Flut nach Hause schicken?':'Send the flood home?','Die Flut rufen?':'Call the flood?',Läuten:'Ring the bell','Lieber nicht':'Better not','Das Boot steht auf und hat Beine!':'The boat stands up, and it has legs!','Kael nimmt den Topf mit dem Blau an sich.':'Kael takes the pot of blue.',
 'Die Waffe weglegen und zuhören':'Put the weapon down and listen','Kämpfen (sehr schwer)':'Fight (very hard)',Weiterfahren:'Sail on','Die Vorsängerin holt Luft. Hundert Glocken auch.':'The First Singer takes a breath. So do a hundred bells.','Das Blau gehört zu dem kleinen Kreuz in der Möwenbucht.':'The blue belongs with the small cross in Gull Bay.','Den vierten Fisch ausmalen?':'Paint the fourth fish?',Ausmalen:'Paint it',
 'Harms wartet auf eine Antwort.':'Harms is waiting for an answer.','Den Weg durch die Wracks zeigen':'Show him the way through the wrecks',Schweigen:'Stay silent','Die Nebelfürstin stellt sich vor ihre Beute!':'The Mist Queen steps in front of her prey!','+1500 Gold':'+1500 Gold','+420 Gold':'+420 Gold','Phönixfeder ×1':'Phoenix Feather ×1','Großkapitän Harms zieht den Degen und entschuldigt sich!':'Grand Captain Harms draws his sword and apologizes!',
 'Ein Schiff der Ordensflotte. An Deck wird gefegt.':'A ship of the Order’s fleet. Someone is sweeping the deck.','Harms’ Flaggschiff sitzt fest auf dem dritten Riff. An der Reling trocknet Wäsche aus Nebelholm.':'Harms’s flagship is stuck fast on the third reef. Laundry from Nebelholm is drying on the rail.',
 'Die Möwe da oben heißt Kael. Sie klaut immer nur das Beste. Das ist ein Lob.':'That gull up there is called Kael. It only ever steals the best bits. That’s a compliment.','Ich huste nicht mehr. Willst du mal hören, wie ich nicht huste?':'I don’t cough anymore. Want to hear me not coughing?','Meine Katze wartet in der Bucht. Sag ihr, ich habe sie nicht vergessen. Sie versteht das.':'My cat is waiting in the bay. Tell her I haven’t forgotten her. She understands that sort of thing.',
 'Ich habe gegen einen Ritter Karten gespielt. Er hat verloren und mir das Dach gedeckt.':'I played cards against a knight. He lost and had to fix my roof.','Drei Kriege, zwei Siedlertrecks, ein Schiffbruch. Und jetzt streite ich über Zwiebeln. Herrlich.':'Three wars, two waves of settlers, one shipwreck. And now I argue about onions. Wonderful.','Die Kapitänin geht nachts herum und zählt uns. Wir husten dann leise, damit sie weiß, dass wir da sind.':'The captain walks around at night and counts us. We cough quietly so she knows we’re here.',
 'Großkapitän Harms':'Grand Captain Harms','Steuermann Boie':'Boie the Helmsman','Smutje Tede':'Tede the Cook','Matrosin Geske':'Geske the Sailor',Ordensmatrose:'Fleet Sailor','Die Vorsängerin':'The First Singer','Ilsabe Varn':'Ilsabe Varn',Jesper:'Jesper',Jannik:'Jannik',Nebelfürstin:'Mist Queen',
 'Die Inseln: Großkapitän Harms wartet am kurzen Steg in der Möwenbucht.':'The Islands: Grand Captain Harms is waiting at the short pier in Gull Bay.','Die Inseln: Zurück zum Steg von Nebelholm.':'The Islands: Return to the pier on Nebelholm.','Die Inseln: Die Nebelfürstin zur Rede stellen.':'The Islands: Confront the Mist Queen.','Die Inseln: Mit der Kapitänin von Nebelholm sprechen.':'The Islands: Speak with the captain on Nebelholm.','Die Inseln: Durch den Ring aus Wracks nach Nebelholm fahren.':'The Islands: Sail through the ring of wrecks to Nebelholm.',
 'Die Inseln: Mit dem Boot nach Möwenholm fahren, der Insel mit den Kreidefelsen.':'The Islands: Take the boat to Möwenholm, the island with the chalk cliffs.','Die Inseln: Mit dem Schiffsjungen auf Möwenholm sprechen.':'The Islands: Speak with the cabin boy on Möwenholm.','Die Inseln: Im gestrandeten Kutter auf Möwenholm das Logbuch suchen.':'The Islands: Look for the logbook in the beached cutter on Möwenholm.','Die Inseln: Auf Glockenholm im Süden den Weg durch die Wracks finden.':'The Islands: Find the way through the wrecks on Glockenholm, to the south.',
 'Die Inseln: Die Flutglocke auf Glockenholm läuten.':'The Islands: Ring the tide bell on Glockenholm.','Die Inseln: Den Schlüssel für die Flutglocke suchen, irgendwo in den Kellern von Glockenholm.':'The Islands: Look for the key to the tide bell, somewhere in the cellars of Glockenholm.','Die Inseln: Mit der Flutglocke auf Glockenholm das Meer rufen.':'The Islands: Call the sea with the tide bell on Glockenholm.','Die Inseln: Mit dem Boot auf das Kirchendach von Glockenholm fahren.':'The Islands: Take the boat to the church roof on Glockenholm.',
 'Das Blau für den vierten Fisch: Unter dem Dach des Malers auf Glockenholm nachsehen.':'Blue for the Fourth Fish: Look under the painter’s roof on Glockenholm.','Das Blau für den vierten Fisch: Das Haus des Malers auf Glockenholm hat ein Dachfenster. Bei Flut käme man hin.':'Blue for the Fourth Fish: The painter’s house on Glockenholm has an attic window. You could reach it at flood tide.','Das Blau für den vierten Fisch: Die Farbe zu Janniks Kreuz in der Möwenbucht bringen.':'Blue for the Fourth Fish: Take the paint to Jannik’s cross in Gull Bay.','Das Blau für den vierten Fisch: Die Farbe nach Nebelholm bringen.':'Blue for the Fourth Fish: Take the paint to Nebelholm.',
 'Das Lied der Vorsängerin: Sie sitzt bei Flut auf dem Kirchendach von Glockenholm.':'The First Singer’s Song: At flood tide, she sits on the church roof of Glockenholm.','Jespers Wache: Auf Möwenholm eine Nacht am Feuer sitzen bleiben.':'Jesper’s Watch: Spend a night by the fire on Möwenholm.',
 'Der Weg durch die Wracks':'The Way Through the Wrecks','Ein Lied':'A Song',Schwimmblau:'Swimming Blue',
 'Zwei Ritter aus Tang kamen aus dem Meer, um einen Jungen zu holen. Ich habe sie zurückgeschlagen. Sie haben einen Topf dagelassen. Ich habe ihn nicht angerührt. Er roch gut.':'Two knights of kelp came out of the sea to take a boy. I drove them back. They left a pot behind. I didn’t touch it. It smelled good.','Es war Erbsensuppe. Der mit dem Topf hieß Boie.':'It was pea soup. The one with the pot was called Boie.',
 'Die Nebelfürstin hält elf Ritter gefangen. Sie flicken Netze und essen Zwiebelsuppe. Ich habe noch nie so fröhliche Gefangene gesehen. Es muss ein sehr starker Bann sein.':'The Mist Queen is holding eleven knights prisoner. They mend nets and eat onion soup. I’ve never seen such cheerful prisoners. It must be a very powerful spell.','Es war kein Bann. Es war ein Dienstag.':'It wasn’t a spell. It was a Tuesday.',
 'Ich habe Harms den Weg gezeigt. Es war nur ein Finger. Er hat alles sehr ordentlich aufgeschrieben. Im Säbel der Nebelfürstin ist innen etwas eingeritzt, lauter kleine Striche, immer fünf und fünf.':'I showed Harms the way. It was only one finger. He wrote everything down very neatly. Something is scratched into the hilt of the Mist Queen’s saber, lots of little lines, always in fives.','Vierunddreißig Striche. Einer für jedes Bett.':'Thirty-four lines. One for every bed.',
 'Harms wollte den Weg wissen. Ich habe gesagt, da ist nur Nebel. Dann hat er auf mich geschossen. Ich habe bestimmt das Richtige getan. Ich weiß nur nicht, für welche Seite.':'Harms wanted to know the way. I said there was only fog. Then he fired at me. I’m sure I did the right thing. I just don’t know for which side.','Für die mit der Suppe.':'For the ones with the soup.',
 'Eine Sirene hat für mich gesungen, und ich habe die Waffe weggelegt. Natürlich nur zum Schein. Seitdem summe ich.':'A siren sang for me, and I put my weapon down. Only for show, of course. I’ve been humming ever since.','Es ist dasselbe Lied. Es war immer dasselbe Lied.':'It’s the same song. It was always the same song.',
 'Ich habe einen Topf blauer Farbe durch halb Glockenholm getragen, für einen gemalten Fisch. Niemand hat es mir befohlen.':'I carried a pot of blue paint across half of Glockenholm, for a painted fish. No one ordered me to.','Es war für Jannik. Er war sieben.':'It was for Jannik. He was seven.'
});
