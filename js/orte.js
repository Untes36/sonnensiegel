// Sunseal · Belebte Orte: Siedler in gesäuberten Gebieten, die Mühle von Weidenau, das Schloss von Aurenhall, Grab sieben
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach grossfiguren.js, vor start.js).
// Kessel bleibt absichtlich leer, dort ist immer Nacht (IMMER_NACHT in welt.js).

/* ---------- Wann ist ein Gebiet besiedelt? ---------- */
// Die Siedler ziehen ein, sobald Kael ein gesäubertes Gebiet das nächste Mal betritt.
const ORT_FREI={
  dorf:f=>f.hirte&&(f.bericht||f.gift1||S.chap>=3||f.route),feld:f=>f.hirte&&(f.bericht||f.gift1||S.chap>=3||f.route),
  bucht:f=>f.hauke,pass:f=>f.gunnar,moor:f=>f.bertold,wald:f=>f.hexe,garten:f=>f.hexe&&f.kreisVerrat,
  klamm:f=>f.stein,mine:f=>f.minenwyrm,wacht:f=>f.wk&&f.hirte};
// Orte, an denen immer Leute sind (Taverne, Kloster), stehen in ORT_IMMER
const ORT_IMMER=new Set();
const besiedelt=m=>!!(S&&S.flags&&(S.flags['bes_'+m]||ORT_IMMER.has(m)));
function besiedeln(m){if(S&&ORT_FREI[m]&&!S.flags['bes_'+m]&&ORT_FREI[m](S.flags))S.flags['bes_'+m]=1}
{const alt=go;go=async function(map,x,y){besiedeln(map);return alt(map,x,y)}}
const ortStufe=()=>S.flags.route?4:S.chap>=3?3:2;

/* ---------- Aussehen der neuen Leute ---------- */
Object.assign(LK,{
  muellerin:{hair:'#b8703a',hs:'long',hmid:1,fem:1,skin:'#f3d0ae',a:{t:'robe',c:'#e8e0d0',trim:'#7a8ab0'},h:{t:'kapuze',c:'#f4f0e6'}},
  sbauer:{hair:'#7a5230',hs:'short',beard:'#7a5230',skin:'#e4b48c',a:{t:'tunic',c:'#5a7a94'},legs:'#4a3a2a',h:{t:'hut',c:'#c8a850'},w:{t:'gabel'}},
  sbaeuerin:{hair:'#3a2a20',hs:'long',hmid:1,fem:1,skin:'#e8bf98',a:{t:'robe',c:'#a8502e',trim:'#f0d890'},w:{t:'korb'}},
  salt:{hair:'#d8d8d8',hs:'bald',beard:'#d8d8d8',skin:'#e4bc98',a:{t:'tunic',c:'#7a4a3a'},legs:'#3a3a44',w:{t:'stock'}},
  szimmer:{hair:'#c8742a',hs:'short',beard:'#c8742a',skin:'#f0c8a0',a:{t:'leder',c:'#8a6a44'},legs:'#3a4a5a',w:{t:'hammer',c:'#9a9ca8'}},
  smagd:{hair:'#e8c878',hs:'braid',fem:1,skin:'#f6d8bc',a:{t:'robe',c:'#4a8a6a',trim:'#f0ece0'}},
  sjunge:{child:1,hair:'#c09050',hs:'short',skin:'#f3d0ae',a:{c:'#4a7ab0'},legs:'#4a3a2a'},
  smaedchen:{child:1,hair:'#8a4a2a',hs:'long',skin:'#f0c8a0',a:{c:'#c8485a'},legs:'#c8485a'},
  sfischer:{hair:'#e0b060',hs:'short',skin:'#e8bc94',a:{t:'tunic',c:'#e4e0d4'},legs:'#3a5a7a',h:{t:'hut',c:'#3a5a7a'}},
  storf:{hair:'#5a3a2a',hs:'short',beard:'#5a3a2a',skin:'#d8a880',a:{t:'tunic',c:'#6a5a3a',bare:1},legs:'#3a3228',w:{t:'gabel'}},
  zoellner:{hair:'#4a4a4a',hs:'short',skin:'#f0c8a0',a:{t:'kette',c:'#9aa0ac',tab:'#8a1a2a',trim:'#e0a92c'},h:{t:'hut',c:'#3a2a3a'},w:{t:'speer'},legs:'#4a4a5a'},
  hoefling:{hair:'#5a3a22',hs:'short',skin:'#f3d6b8',a:{t:'robe',c:'#2a4a8a',trim:'#e0c060',sash:'#e0c060'},cape:'#1e2e5a'},
  hofdame:{hair:'#e0b858',hs:'long',fem:1,skin:'#f8dcc4',a:{t:'robe',c:'#a83a6a',trim:'#f4e4b0',sash:'#f4e4b0'},h:{t:'reif',c:'#e0c060'}},
  narr:{hair:'#c8342c',hs:'short',skin:'#f3d0ae',a:{t:'tunic',c:'#c8342c'},cape:'#e0c040',legs:'#2a6a4a',h:{t:'hut',c:'#2a6a4a'}},
  koch:{hair:'#4a3020',hs:'short',beard:'#4a3020',skin:'#e8b890',a:{t:'robe',c:'#f2eee4',trim:'#d0c8b8'},h:{t:'mitra',c:'#f8f6f0'}}
});

/* ---------- Siedler: Ort, Aussehen, Gang (w = wie weit sie herumlaufen) und Gespräche je Kapitel ---------- */
// t[2] = Kapitel 2, t[3] = Kapitel 3, t[4] = Kael hat das Siegel abgelegt. Jede Zeile: [Deutsch, Englisch]
const SIEDLER={
 dorf:[
  {id:'grete',x:12,y:15,look:'muellerin',n:['Müllerin Grete','Miller Grete'],t:{
   2:[['Die Mühle war halb verbrannt, als wir ankamen. Jetzt dreht sie sich wieder. Hört Ihr das Knarren? Schönstes Geräusch der Welt.','The mill was half burned when we arrived. Now it’s turning again. Hear that creaking? Loveliest sound in the world.'],['Im Mehlkasten lag noch Korn vom letzten Jahr. Fein gemahlen. Der Müller vor mir hat sein Handwerk verstanden.','There was still flour in the bin from last year. Finely ground. The miller before me knew the trade.']],
   3:[['Wenn der Wind von Norden kommt, klingt die Mühle, als würde jemand Namen rufen.','When the wind blows from the north, the mill sounds like somebody calling out names.'],['Am Balken sind Striche eingeritzt, mit Namen daneben. Da hat jemand jedes Jahr seine Kinder gemessen.','There are notches carved into the beam, with names beside them. Somebody measured their children there every year.']],
   4:[['Ihr tragt das Siegel nicht mehr. Dann sagt mir die Wahrheit: Wem hat diese Mühle gehört?','You’re not wearing the seal anymore. Then tell me the truth: whose mill was this?'],['Ich mahle weiter. Aber ich habe die Kinderstriche am Balken nicht überstrichen. Das bringe ich nicht fertig.','I keep on milling. But I haven’t painted over the children’s marks on the beam. I can’t bring myself to.']]}},
  {id:'bertram',x:7,y:9,look:'sbauer',w:2,n:['Siedler Bertram','Settler Bertram'],t:{
   2:[['Vier Morgen Land und ein Haus, vom König geschenkt! In Aurenhall haben wir zu sechst in einer Kammer geschlafen.','Four acres and a house, a gift from the King! In Aurenhall the six of us slept in one room.'],['Der Boden ist gut. Schwarz und locker. Als hätte ihn gestern noch jemand umgegraben.','The soil is good. Black and loose. As if someone had dug it over only yesterday.']],
   3:[['Beim Pflügen finde ich dauernd Sachen. Knöpfe, einen Löffel, einen Kinderschuh. Ich lege sie auf den Zaun.','I keep turning things up with the plow. Buttons, a spoon, a child’s shoe. I put them on the fence.'],['Niemand holt die Sachen vom Zaun ab. Komisch, oder?','Nobody ever comes to collect the things on the fence. Odd, isn’t it?']],
   4:[['Ich habe aufgehört zu pflügen. Beim letzten Mal war es kein Schuh.','I’ve stopped plowing. Last time it wasn’t a shoe.'],['Man hat uns gesagt, das Land sei leer. Leer! Wir haben es geglaubt, weil wir es glauben wollten.','They told us the land was empty. Empty! We believed it because we wanted to.']]}},
  {id:'hilde',x:5,y:6,look:'sbaeuerin',w:1,n:['Siedlerin Hilde','Settler Hilde'],t:{
   2:[['Der Weizen stand schon, als wir kamen. Wir mussten ihn nur noch ernten. Das Licht ist großzügig.','The wheat was already standing when we came. All we had to do was bring it in. The Light is generous.']],
   3:[['Eine alte Frau steht manchmal am Feldrand und zählt die Ähren. Gesa heißt sie. Ich gebe ihr Brot.','Sometimes an old woman stands at the edge of the field and counts the ears. Her name is Gesa. I give her bread.'],['Zwei Ernten in einem Jahr. Mein Mann sagt, das ist ein Segen. Ich sage, jemand hat hier für uns gesät.','Two harvests in one year. My husband calls it a blessing. I say somebody did the sowing for us.']],
   4:[['Gesa hat mir gesagt, wer das Feld bestellt hat. Alle elf Namen. Ich kann sie jetzt auswendig.','Gesa told me who used to work this field. All eleven names. I know them by heart now.']]}},
  {id:'wenzel',x:20,y:6,look:'salt',n:['Der alte Wenzel','Old Wenzel'],t:{
   2:[['Ich habe drei Könige erlebt, {Herr Ritter|Frau Ritterin}. Verschenkt hat bisher keiner etwas.','I’ve lived under three kings, {Sir Knight|Lady Knight}. Not one of them ever gave anything away.'],['Setzt Euch zu mir. Die Bank ist gut. Glatt gesessen. Da saß lange vor mir schon einer.','Sit with me. It’s a good bench. Worn smooth. Somebody sat here long before I did.']],
   3:[['Die Jungen fragen nicht. Ich bin alt, ich frage. Wohin gehen Leute, die ihre Pfeife auf dem Tisch liegen lassen?','The young ones don’t ask. I’m old, so I do. Where do people go who leave their pipe lying on the table?']],
   4:[['Ihr seht müde aus. Müde wie einer, der endlich hingesehen hat.','You look tired. Tired like someone who has finally taken a good look.'],['Bleibt ruhig sitzen. Vor mir müsst Ihr Euch nicht verstecken.','Stay a while. You don’t have to hide from me.']]}},
  {id:'lotte',x:14,y:9,look:'smaedchen',w:4,flott:1,n:['Lotte','Lotte'],t:{
   2:[['Fang mich doch! Ach, du hast ja eine Rüstung an. Dann fang mich langsam!','Catch me! Oh, you’re wearing armor. Then catch me slowly!'],['Unser Haus hat zwei Betten für Kinder. Aber ich bin nur eins!','Our house has two beds for children. But there’s only one of me!']],
   3:[['Im Dachboden wohnt ein Mädchen. Sie heißt Rieke. Sie steht aber nur auf der Wand, mit Kreide.','A girl lives in our attic. Her name is Rieke. But she’s only on the wall, in chalk.']],
   4:[['Mama sagt, ich darf Riekes Namen nicht wegwischen. Wollte ich auch gar nicht!','Mama says I mustn’t wipe off Rieke’s name. I didn’t even want to!']]}},
  {id:'pit',x:16,y:10,look:'sjunge',w:4,flott:1,n:['Pit','Pit'],t:{
   2:[['Ich bin Kael, und Lotte ist der Schatten! Sie will aber nie der Schatten sein.','I’m Kael, and Lotte is the shadow! But she never wants to be the shadow.']],
   3:[['Wir haben Schafe gefunden, ganz allein auf der Wiese. Die haben geblökt, als würden sie auf wen warten.','We found some sheep, all alone in the meadow. They were bleating like they were waiting for somebody.']],
   4:[['Lotte und ich spielen jetzt was anderes. Schatten und Ritter macht keinen Spaß mehr.','Lotte and I play something else now. Shadows and knights isn’t fun anymore.']]}},
  {id:'harm',x:19,y:9,look:'szimmer',w:1,n:['Zimmermann Harm','Carpenter Harm'],t:{
   2:[['Sechs Türen habe ich ersetzt. Alle von außen eingetreten. Schatten haben wohl schwere Stiefel.','I’ve replaced six doors. All of them kicked in from outside. Shadows must wear heavy boots.']],
   3:[['Der Orden bezahlt mich nach Türen. Ich hätte nicht gedacht, dass ich hier reich werde.','The Order pays me by the door. I never thought I’d get rich here.']],
   4:[['Ich baue keine neuen Türen mehr für den Orden. Sollen sie die nächsten selbst eintreten und selbst flicken.','I’m done building doors for the Order. They can kick in the next ones and mend them on their own.']]}},
  {id:'ordenswa',x:21,y:7,look:'wache',n:['Dorfwache','Village Guard'],t:{
   2:[['Weidenau ist wieder sicher, {Herr|Herrin} Kael. Vierzehn Familien, und jede Woche kommen mehr.','Weidenau is safe again, {Sir|Lady} Kael. Fourteen families, and more every week.']],
   3:[['Nachts schleicht einer ums Dorf und stellt Kerzen auf. Wenn ich ihn erwische, bekommt er Ärger.','At night somebody creeps around the village setting out candles. If I catch him, he’s in for it.']],
   4:[['Ich habe Befehl, Euch zu melden. Ich habe aber gerade etwas im Auge.','I have orders to report you. But I seem to have something in my eye just now.']]}},
  {id:'marthe',x:4,y:9,look:'smagd',ab:3,w:1,n:['Magd Marthe','Milkmaid Marthe'],t:{
   3:[['Die Kühe hören nicht auf mich. Sie hören auf ein Lied. Der alte Fischer an der Bucht hat es mir vorgesungen.','The cows won’t listen to me. They listen to a song. The old fisherman at the bay sang it for me.']],
   4:[['Ich singe den Kühen das alte Lied vor. Manchmal singt hinter der Hecke jemand mit.','I sing the old song to the cows. Sometimes somebody behind the hedge sings along.']]}}],
 feld:[
  {id:'fuhrmann',x:20,y:7,look:'siedler',n:['Fuhrmann Korbin','Carter Korbin'],t:{
   2:[['Dritte Fuhre diese Woche. Betten, Hühner, Schwiegermütter. Alles nach Weidenau!','Third load this week. Beds, chickens, mothers-in-law. All bound for Weidenau!']],
   3:[['Hin fahre ich Siedler. Zurück fahre ich leer. Früher gab es hier in beide Richtungen etwas zu tun.','I haul settlers out. I drive back empty. There used to be work in both directions.']],
   4:[['Auf der Straße reden sie über Euch. Die einen spucken aus, die anderen flüstern. Ich fahre nur den Wagen.','They talk about you on the road. Some spit, some whisper. I only drive the cart.']]}},
  {id:'gerda',x:12,y:7,look:'siedlerin',w:1,n:['Siedlerin Gerda','Settler Gerda'],t:{
   2:[['Wir ruhen nur kurz. Ist es noch weit bis Weidenau? Der Kleine will unbedingt die Mühle sehen.','We’re just resting. Is it far to Weidenau? The little one is dying to see the mill.']],
   3:[['Uns hat man die Bucht versprochen. Mein Mann kann nicht mal schwimmen.','They promised us the bay. My husband can’t even swim.']],
   4:[['Wir fahren zurück. Lieber eine enge Kammer als ein Bett, das noch warm war.','We’re going back. Better a cramped room than a bed that was still warm.']]}},
  {id:'feldbauer',x:15,y:15,look:'sbauer',w:2,n:['Feldknecht Ulf','Farmhand Ulf'],t:{
   2:[['Ordensweizen! Wächst schneller, sagt der Priester. Ich sage: Es ist ganz normaler Weizen mit Segen drauf.','Order wheat! Grows faster, says the priest. I say it’s plain old wheat with a blessing on top.']],
   3:[['Die Hälfte geht nach Aurenhall. Von der anderen Hälfte geht die Hälfte an den Orden. Rechnen kann ich.','Half goes to Aurenhall. Half of what’s left goes to the Order. I can do the sums.']],
   4:[['Nehmt Euch ein paar Ähren. Dem Orden fehlen sie nicht, und mir ist es egal.','Take a few ears. The Order won’t miss them, and I don’t care.']]}}],
 bucht:[
  {id:'enno',x:9,y:11,look:'sfischer',w:1,n:['Siedler Enno','Settler Enno'],t:{
   2:[['Ich war Schreiber in Aurenhall. Jetzt bin ich Fischer. Der König hat das so entschieden. Der Fisch weiß noch nichts davon.','I was a clerk in Aurenhall. Now I’m a fisherman. The King decided. Nobody has told the fish.']],
   3:[['Die Netze lagen fertig geflickt am Strand. Knoten, wie ich sie nie gesehen habe. Ich traue mich nicht, sie aufzumachen.','The nets were lying on the beach, already mended. Knots like I’ve never seen. I don’t dare undo them.']],
   4:[['Ich fahre nicht mehr raus. Da draußen am Steg höre ich nachts Ruder. Es ist aber kein Boot da.','I don’t go out anymore. At night I hear oars out by the pier. But there’s no boat.']]}},
  {id:'wiebke',x:8,y:9,look:'smagd',w:1,n:['Siedlerin Wiebke','Settler Wiebke'],t:{
   2:[['Salzluft, sauberes Haus, und an der Tür hing noch ein Kranz aus Muscheln. Den lasse ich hängen.','Salt air, a clean house, and there was still a wreath of shells on the door. I’m leaving it up.']],
   3:[['Der alte Fischer grüßt nie. Er sitzt nur da und sieht unser Haus an. Er sagt, es war seins.','The old fisherman never says hello. He just sits and stares at our house. He says it was his.']],
   4:[['Wir haben dem alten Fischer sein Haus zurückgegeben. Wir schlafen jetzt im Bootsschuppen. Ich schlafe besser.','We gave the old fisherman his house back. We sleep in the boat shed now. I sleep better.']]}},
  {id:'fiete',x:7,y:10,look:'sjunge',w:3,flott:1,n:['Fiete','Fiete'],t:{
   2:[['Ich hab eine Krabbe gefangen! Sie heißt König Severus, weil sie immer kneift.','I caught a crab! Her name is King Severus because she’s always pinching.']],
   3:[['Am Strand liegen Kinderschiffchen aus Rinde. Ganz viele. Ich hab sie schwimmen lassen.','There are little bark boats on the beach. Lots of them. I let them sail.']],
   4:[['König Severus ist ausgerissen. Die Krabbe, mein ich.','King Severus ran away. The crab, I mean.']]}},
  {id:'zaehler',x:13,y:9,look:'schreiber',n:['Fischzähler','Fish Counter'],t:{
   2:[['Vierzig Fische. Zehnter für den König, Zehnter für den Orden, Zehnter fürs Zählen. Bleiben, äh... weniger.','Forty fish. A tithe for the King, a tithe for the Order, a tithe for the counting. That leaves, er... fewer.']],
   3:[['Der Fang geht zurück. Ich schreibe trotzdem vierzig. In Aurenhall mag man die Zahl.','The catch is getting smaller. I still write forty. They like that number in Aurenhall.']],
   4:[['Ich habe Euch nicht gesehen. Ich zähle nur Fische.','I haven’t seen you. I only count fish.']]}}],
 pass:[
  {id:'zoll',x:12,y:8,look:'zoellner',n:['Zöllner Rasmus','Toll Keeper Rasmus'],t:{
   2:[['Der Pass ist frei, der Zoll ist neu. Für Euch natürlich nicht, {Herr|Herrin} Kael.','The pass is open, the toll is new. Not for you, of course, {Sir|Lady} Kael.']],
   3:[['Nach oben zum Kloster wollen viele. Nach unten kommt keiner zurück. Ich schreibe das nicht auf.','Plenty want to go up to the monastery. Nobody comes back down. I don’t write that part in the book.']],
   4:[['Kein Zoll für Euch. Und ich habe gerade meinen Speer verlegt. Geht schnell.','No toll for you. And I’ve just misplaced my spear. Go quickly.']]}},
  {id:'bergs',x:8,y:11,look:'szimmer',w:1,n:['Siedler Jasper','Settler Jasper'],t:{
   2:[['Wir bauen hier eine Herberge. Holz gibt es genug. Der Bergführer hatte schon alles gestapelt.','We’re building an inn here. There’s plenty of timber. The mountain guide had already stacked it all.']],
   3:[['Der Wind reißt jede Nacht ein Brett ab. Immer dasselbe. Als wollte der Berg uns nicht.','Every night the wind rips off a plank. Always the same one. As if the mountain didn’t want us.']],
   4:[['Die Herberge wird fertig. Aber jetzt für die, die hinauf zum Kloster fliehen.','We’ll finish the inn. But now it’s for the people fleeing up to the monastery.']]}},
  {id:'bergf',x:9,y:13,look:'sbaeuerin',w:1,n:['Siedlerin Wiltrud','Settler Wiltrud'],t:{
   2:[['Kalt, aber unser. So hat es der Ausrufer versprochen. Die Kälte hat er nicht erwähnt.','Cold, but ours. That’s what the crier promised. He didn’t mention the cold.']],
   3:[['Unter dem Schnee ist eine Feuerstelle. Die Steine waren noch nicht ganz verrußt. So alt ist sie also nicht.','There’s a fire pit under the snow. The stones were hardly sooty. So it can’t be that old.']],
   4:[['Ich stelle jeden Abend eine Lampe ans Fenster. Wer friert, darf herein. Egal, was ein Siegel sagt.','Every evening I put a lamp in the window. Anyone who’s freezing may come in, whatever a seal says.']]}}],
 moor:[
  {id:'torf1',x:8,y:3,look:'storf',w:1,n:['Torfstecher Kunz','Peat Cutter Kunz'],t:{
   2:[['Torf für die Öfen von Aurenhall! Man versinkt bis zum Knie, aber bezahlt wird pünktlich.','Peat for the stoves of Aurenhall! You sink in to the knee, but the pay is on time.']],
   3:[['Wir stechen nur noch am Rand. Weiter drinnen hat mein Spaten an etwas geklopft. Und es hat zurückgeklopft.','We only cut along the edge now. Farther in, my spade knocked on something. And it knocked back.']],
   4:[['Das Moor gibt alles wieder her. Man muss nur lange genug graben. Ich grabe nicht mehr.','The bog gives everything back. You only have to dig long enough. I’ve stopped digging.']]}},
  {id:'torf2',x:4,y:4,look:'siedlerin',n:['Siedlerin Ebba','Settler Ebba'],t:{
   2:[['In der Hütte hingen lauter kleine Laternen. Wir zünden abends eine an, dann findet Kunz nach Hause.','The hut was full of little lanterns. We light one every evening so Kunz can find his way home.']],
   3:[['Wenn wir die Laterne ausmachen, geht draußen im Moor eine an. Jede Nacht.','When we put the lantern out, another one goes on out in the bog. Every night.']],
   4:[['Wir zünden jetzt alle Laternen an. Jede einzelne. Falls noch jemand den Weg sucht.','We light all the lanterns now. Every single one. In case somebody is still looking for the way.']]}}],
 wald:[
  {id:'holz1',x:15,y:3,look:'holzfaeller',n:['Holzfäller Reinold','Woodcutter Reinold'],t:{
   3:[['Der Nebel ist weg, die Bäume sind dick, der Orden braucht Balken. Schade um den Wald, gut für mich.','The fog is gone, the trees are thick, the Order needs beams. Bad for the forest, good for me.'],['Hier stand eine Hütte. Wir haben sie abgerissen. Unter den Dielen lagen Kinderdecken.','There was a cottage here. We tore it down. There were children’s blankets under the floorboards.']],
   4:[['Ich habe die Axt weggelegt. In der Rinde da drüben sind Herzen und Namen. So etwas fällt man nicht.','I’ve put the axe away. There are hearts and names in the bark over there. You don’t cut that down.']]}},
  {id:'holz2',x:11,y:3,look:'szimmer',w:1,n:['Säger Oswin','Sawyer Oswin'],t:{
   3:[['Zwanzig Stämme am Tag. Abends hört man es singen, ganz weit weg. Reinold sagt, das ist der Wind.','Twenty logs a day. In the evening you can hear singing, far away. Reinold says it’s the wind.']],
   4:[['Wir bauen jetzt Hütten. Kleine. Für Leute, die lieber nicht gefunden werden wollen.','We’re building huts now. Small ones. For people who’d rather not be found.']]}},
  {id:'holz3',x:20,y:17,look:'smagd',n:['Köchin Linde','Cook Linde'],t:{
   3:[['Eintopf für zwölf Holzfäller! Ich koche immer zu viel. Morgens ist der Topf trotzdem leer.','Stew for twelve woodcutters! I always make too much. And yet the pot is empty by morning.']],
   4:[['Ich weiß, wer nachts den Topf leert. Ich stelle jetzt kleine Löffel dazu.','I know who empties the pot at night. I put out small spoons now.']]}}],
 garten:[
  {id:'ogaertner',x:15,y:9,look:'nonne',n:['Ordensgärtnerin','Order Gardener'],t:{
   3:[['Hier wachsen bald Rosen für die Kathedrale. Das Wurzelzeug reißen wir heraus. Es kommt nur immer wieder.','Soon there’ll be roses here for the cathedral. We’re pulling up all those roots. They just keep coming back.']],
   4:[['Die Wurzeln sind stärker als die Rosen. Ich glaube, ich lasse sie wachsen.','The roots are stronger than the roses. I think I’ll let them grow.']]}}],
 klamm:[
  {id:'wegbau',x:11,y:5,look:'szimmer',n:['Wegebauer Till','Road Builder Till'],t:{
   3:[['Der Steinwächter ist weg, also bauen wir eine Straße. Wohin? Das hat uns keiner gesagt.','The stone guardian is gone, so we’re building a road. Where to? Nobody told us.']],
   4:[['Die Straße hört hier auf. Ich habe beschlossen, dass sie hier aufhört.','The road ends here. I have decided that it ends here.']]}}],
 mine:[
  {id:'berg1',x:17,y:1,look:'szimmer',n:['Vorarbeiter Jupp','Foreman Jupp'],t:{
   2:[['Der Wyrm ist tot, der Orden will wieder Eisen. Morgen geht es los.','The wyrm is dead and the Order wants iron again. We start tomorrow.']],
   3:[['Hinter der einen Wand ist nur Geröll, sagt der Orden. Aber warum klopft Geröll?','The Order says there’s only rubble behind that one wall. So why does rubble knock?']],
   4:[['Wir haben die Wand geöffnet. Wir graben hier kein Eisen mehr. Wir graben Gräber.','We opened the wall. We’re not digging for iron anymore. We’re digging graves.']]}},
  {id:'berg2',x:19,y:3,look:'bauer',n:['Bergmann Heiner','Miner Heiner'],t:{
   2:[['Habt Ihr das Vieh erlegt? Respekt. Aus einer Schuppe mache ich mir einen Schild.','You killed that beast? Respect. I’ll make a shield out of one of its scales.']],
   3:[['Ich pfeife beim Arbeiten. Unten im Stollen pfeift jemand mit. Ich pfeife jetzt weniger.','I whistle while I work. Down in the tunnel somebody whistles along. I whistle less now.']],
   4:[['Jeder von denen bekommt einen Namen auf einen Stein. So lange bleiben wir hier.','Every one of them gets a name on a stone. We’re staying here until it’s done.']]}}],
 wacht:[
  {id:'wfam1',x:12,y:9,look:'siedler',n:['Siedler Lorenz','Settler Lorenz'],t:{
   2:[['Hauptmann Rudger lässt uns hier schlafen. Morgen ziehen wir weiter, nach Weidenau.','Captain Rudger is letting us sleep here. Tomorrow we move on to Weidenau.']],
   3:[['Eigentlich wollten wir nur eine Nacht bleiben. Aber Rudger sagt nicht, dass wir gehen sollen. Er sagt, dass wir nicht gehen sollen.','We only meant to stay a night. But Rudger isn’t telling us to go. He’s telling us not to.']],
   4:[['Wir bleiben auf dem Turm. Von hier oben sieht man, wer nachts mit Fackeln kommt.','We’re staying in the tower. From up here you can see who comes with torches at night.']]}},
  {id:'wfam2',x:13,y:10,look:'smaedchen',w:1,n:['Ida','Ida'],t:{
   2:[['Von ganz oben sieht man das Meer! Und Rauch. Da hinten ist immer Rauch.','You can see the sea from the very top! And smoke. There’s always smoke over there.']],
   3:[['Ich hab die Krähen gefüttert. Eine hat mir einen Ring gebracht.','I fed the crows. One of them brought me a ring.']],
   4:[['Die Krähen sind wieder da. Aber die sind jetzt meine Freunde.','The crows are back. But they’re my friends now.']]}}]
};
// Höflinge im Schloss
const HOF=[
  {id:'hof1',x:4,y:18,look:'hoefling',n:['Graf Leopold','Count Leopold'],t:{
   3:[['Dreihundert Familien in die Grenzlande! Ein Wunder, sagt der Hof. Ein Geschäft, sage ich.','Three hundred families to the borderlands! A miracle, says the court. A bargain, say I.'],['Sprecht den König nicht auf Kessel an. Der Letzte, der das tat, verwaltet jetzt einen Leuchtturm.','Don’t mention Kessel to the King. The last man who did now runs a lighthouse.']],
   4:[['Ihr, hier? Ohne Siegel? Entweder seid Ihr sehr mutig oder sehr verloren.','You, here? Without a seal? You’re either very brave or very lost.']]}},
  {id:'hof2',x:15,y:19,look:'hofdame',w:1,n:['Lady Adelheid','Lady Adelheid'],t:{
   3:[['Ein Held aus der Nähe! Man riecht den Rauch noch an Euch. Wie aufregend.','A hero up close! One can still smell the smoke on you. How thrilling.'],['Die Fenster zeigen die Siege der Könige. Seht Ihr das leere Glas? Das ist für Euch reserviert.','The windows show the victories of the kings. See that empty pane? It’s reserved for you.']],
   4:[['Ich habe früher über den Rauch gescherzt. Verzeiht mir. Ich wusste nicht, was da brannte.','I used to joke about the smoke. Forgive me. I didn’t know what was burning.']]}},
  {id:'hof3',x:12,y:22,look:'narr',w:2,flott:1,n:['Hofnarr Pip','Pip the Jester'],t:{
   3:[['Was ist der Unterschied zwischen einem König und einem Narren? Dem Narren glaubt man die Witze!','What’s the difference between a king and a fool? When the fool tells a joke, people know it’s a joke!'],['Der Thron ist aus Gold, der Boden aus Marmor und der Hof aus Watte. Man hört hier nämlich nichts.','The throne is gold, the floor is marble and the court is cotton wool. Nobody hears a thing in here.']],
   4:[['Diesmal kein Witz, {Ritter|Ritterin}. Mir ist keiner eingefallen.','No joke this time, knight. I couldn’t think of one.']]}},
  {id:'hof4',x:4,y:23,look:'koch',n:['Hofkoch Anselm','Royal Cook Anselm'],t:{
   3:[['Weizen aus Weidenau, Fisch aus der Bucht, Pilze aus dem Nebelwald. So frisch war die Tafel nie!','Wheat from Weidenau, fish from the bay, mushrooms from the misty wood. The table has never been so fresh!']],
   4:[['Seit Wochen koche ich für volle Tische, und niemand isst. Irgendwie schmeckt es allen nach Asche.','For weeks I’ve been cooking for full tables, and nobody eats. Somehow it all tastes of ash to them.']]}},
  {id:'hofw1',x:7,y:13,look:'koenigsritter',n:['Königlicher Ritter',''],t:{3:[['Hinter dieser Pforte sitzt der König. Redet nur, wenn er Euch fragt.','Beyond this gate sits the King. Speak only when he asks you to.']]}},
  {id:'hofw2',x:12,y:13,look:'koenigsritter',n:['Königlicher Ritter',''],t:{3:[['Vierhundert Jahre steht dieses Schloss. Kein Feind hat je die Halle betreten.','This castle has stood for four hundred years. No enemy has ever set foot in the hall.']]}},
  {id:'hofw3',x:7,y:25,look:'wolfsritter',n:['Wolfsritter',''],t:{3:[['Waffen bleiben in der Scheide. Mein Wolf wartet draußen, aber er hört gut.','Keep your weapons sheathed. My wolf is waiting outside, but he has good ears.']]}}
];
Object.assign(I18N_D,{'Schloss von Aurenhall':'Aurenhall Castle'});
function siedlerAnmelden(l){for(const s of l){if(s.n[1])I18N_D[s.n[0]]=s.n[1];if(!PORT[s.n[0]]&&s.look)PORT[s.n[0]]=s.look;for(const k in s.t)for(const[de,en]of s.t[k])I18N_D[de]=en}}
for(const l of[...Object.values(SIEDLER),HOF])siedlerAnmelden(l);

const ortDran={};
function siedlerText(s){const st=ortStufe();return s.t[st]||s.t[3]||s.t[2]||s.t[4]}
async function siedlerReden(s){const t=siedlerText(s),k=s.id+ortStufe(),i=ortDran[k]||0;ortDran[k]=i+1;const z=t[i%t.length][0];
  // sch: Flüchtlinge, die Kael durch das Siegel nur als Schatten sieht und hört
  if(s.sch&&S.seal)return say(LK[s.look].child?'Schattenkind':'Schatten',garble(z,GP()));await say(s.n[0],z)}

/* ---------- Herumlaufen: ein Feld weiter, kurz stehen bleiben, wieder zurück ---------- */
const GANG={};
let gangMap=null;
function gangEnt(s){const w=GANG[s.id];if(!s.w||!w||gangMap!==S.map)return{x:s.x,y:s.y};
  const k=(now-w.t0)/w.ms;if(k>=1)return{x:w.x,y:w.y};
  return{x:w.x,y:w.y,wx:(w.fx-w.x)*T*(1-k),wy:(w.fy-w.y)*T*(1-k),geh:{x:w.x-w.fx,y:w.y-w.fy}}}
const ortLeute=()=>(S.map==='thron'?HOF:S.map==='stadt'?stadtLeute():S.map==='unterstadt'?ulLeute():besiedelt(S.map)?SIEDLER[S.map]||[]:[]).filter(s=>ortStufe()>=(s.ab||0));
// Würde jemand auf (x,y) einen Durchgang oder den einzigen Platz vor einer Figur, Truhe oder Tür versperren?
// (vx,vy) ist das Feld, das dabei frei wird.
const RING=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
function engstelle(x,y,vx,vy){
  const frei=(a,b)=>a===vx&&b===vy||!solidAt(a,b),r=RING.map(([a,b])=>frei(x+a,y+b));
  // Freie Nachbarfelder, die um (x,y) herum nicht zusammenhängen: dann ist (x,y) die Verbindung
  let teile=0;for(let i=0;i<8;i+=2)if(r[i]&&!(r[(i+7)%8]&&r[(i+6)%8]))teile++;
  if(teile>1)return true;
  for(let i=0;i<8;i+=2){const a=x+RING[i][0],b=y+RING[i][1];if(a===vx&&b===vy||r[i]||!entAt(a,b))continue;
    if(![0,2,4,6].some(j=>{const c=a+RING[j][0],d=b+RING[j][1];return(c!==x||d!==y)&&frei(c,d)}))return true}
  return false}
function ortTick(){
  if(gangMap!==S.map){gangMap=S.map;for(const k in GANG)delete GANG[k]}
  if(mode!=='walk'||busy||stack.length||S.tt||S.rb)return;
  const L=ortLeute().filter(s=>s.w);if(S.map==='dorf'&&besiedelt('dorf'))L.push(...HUHN);
  for(const s of L){
    const w=GANG[s.id]||(GANG[s.id]={x:s.x,y:s.y,fx:s.x,fy:s.y,t0:0,ms:1,n:now+rnd(300,2500)});
    if(now<w.n)continue;
    w.n=now+(s.flott?rnd(450,1500):rnd(1600,5200));
    const[dx,dy]=pick([[1,0],[-1,0],[0,1],[0,-1]]),x=w.x+dx,y=w.y+dy;
    if(Math.abs(x-s.x)>s.w||Math.abs(y-s.y)>s.w||solidAt(x,y)||engstelle(x,y,w.x,w.y))continue;
    if(x===S.x&&y===S.y||P.moving&&x===P.tx&&y===P.ty)continue;
    if((MAPS[S.map].exits||[]).some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<=1))continue;
    Object.assign(w,{fx:w.x,fy:w.y,x,y,t0:now,ms:s.flott?300:460});
  }
}
const HUHN=[{id:'huhn1',x:8,y:5,w:2,flott:1},{id:'huhn2',x:9,y:4,w:2,flott:1},{id:'huhn3',x:19,y:15,w:2,flott:1}];

/* ---------- Requisiten: Name, Feld (unten links), Breite und Tiefe in Feldern, Text ---------- */
// Breite Dinge sperren alle Felder, auf denen sie stehen.
const DEKO={
 dorf:[['karren',14,15,2,1,'Ein Umzugswagen. Obenauf liegt ein Schaukelpferd.','A moving cart. A rocking horse sits on top.'],['waesche',1,10,3,1,'Frische Wäsche. Ein Hemd ist viel zu groß für Bertram. Es hing schon da.','Fresh laundry. One shirt is far too big for Bertram. It was already hanging there.'],['bank',19,5,1,1,'Eine glatt gesessene Bank.','A bench worn smooth.'],['kisten',8,3,1,1,'Kisten mit dem Sonnenzeichen. Saatgut, Nägel, Gebetbücher.','Crates marked with the sun. Seed, nails, prayer books.'],['scheuche',6,5,1,1,'Eine Vogelscheuche. Sie trägt eine Jacke aus Weidenau.','A scarecrow. It’s wearing a jacket from Weidenau.']],
 feld:[['karren',17,7,2,1,'Ein Wagen voller Betten und Töpfe.','A cart full of beds and pots.'],['zelt',24,13,2,1,'Ein Rastzelt der Siedler.','A settlers’ rest tent.'],['scheuche',13,16,1,1,'Die Vogelscheuche trägt einen alten Ordenshelm.','The scarecrow is wearing an old Order helmet.'],['fahne',19,9,1,1,'Eine Sonnenfahne am Straßenrand.','A sun banner by the roadside.']],
 bucht:[['waesche',1,9,3,1,'Wäsche und Netze trocknen an derselben Leine.','Laundry and nets are drying on the same line.'],['kisten',12,11,1,1,'Fischkisten, gestempelt mit dem Siegel des Königs.','Fish crates, stamped with the King’s seal.'],['fahne',10,6,1,1,'Eine Sonnenfahne. Der Seewind hat sie schon ausgefranst.','A sun banner. The sea wind has already frayed it.']],
 pass:[['zelt',9,11,2,1,'Ein dickes Zelt aus Fell und Segeltuch.','A thick tent of hide and canvas.'],['holz',7,13,1,1,'Bauholz, sauber gestapelt.','Timber, neatly stacked.'],['fahne',13,8,1,1,'Eine steif gefrorene Sonnenfahne.','A sun banner, frozen stiff.']],
 moor:[['karren',6,5,2,1,'Ein Wagen voller Torf.','A cart full of peat.'],['holz',3,3,1,1,'Torfziegel, zum Trocknen gestapelt.','Bricks of peat, stacked to dry.']],
 wald:[['holz',9,3,1,1,'Frisch gefällte Stämme. Es riecht nach Harz.','Freshly cut logs. It smells of resin.'],['holz',14,1,1,1,'Frisch gefällte Stämme. Es riecht nach Harz.','Freshly cut logs. It smells of resin.'],['zelt',10,1,2,1,'Das Lager der Holzfäller.','The woodcutters’ camp.']],
 mine:[['karren',2,2,2,1,'Eine Lore voller Erz.','A cart full of ore.'],['holz',20,3,1,1,'Stützbalken für die Stollen.','Support beams for the tunnels.']],
 klamm:[['holz',10,4,1,1,'Bohlen für die neue Straße.','Planks for the new road.']]
};
const SCHLOSS=[['thron2',8,1,4,1,'Der Sonnenthron. Vierhundert Jahre alt, frisch vergoldet.','The Sun Throne. Four hundred years old, freshly gilded.'],
  ['ruestung',3,10,1,1,'Eine leere Prunkrüstung. Sie wirkt aufmerksamer als manche Wache.','An empty suit of ceremonial armor. It seems more alert than some of the guards.'],['ruestung',16,10,1,1,'Eine leere Prunkrüstung. Sie wirkt aufmerksamer als manche Wache.','An empty suit of ceremonial armor. It seems more alert than some of the guards.'],
  ['ruestung',3,4,1,1,'Eine Prunkrüstung mit dem Wappen des Königs.','Ceremonial armor bearing the King’s crest.'],['ruestung',16,4,1,1,'Eine Prunkrüstung mit dem Wappen des Königs.','Ceremonial armor bearing the King’s crest.'],
  ['kamin',4,15,2,1,'Ein Kamin, groß genug für einen ganzen Baum.','A fireplace big enough for a whole tree.'],['kamin',14,15,2,1,'Ein Kamin, groß genug für einen ganzen Baum.','A fireplace big enough for a whole tree.'],
  ['tafel',4,21,3,1,'Die Tafel des Königs. Braten, Trauben, silberne Kelche.','The King’s table. Roasts, grapes, silver goblets.'],['tafel',13,21,3,1,'Die Tafel des Königs. Braten, Trauben, silberne Kelche.','The King’s table. Roasts, grapes, silver goblets.'],
  ['leuchter',6,16,1,1,'Ein mannshoher Kerzenständer.','A candle stand as tall as a man.'],['leuchter',13,16,1,1,'Ein mannshoher Kerzenständer.','A candle stand as tall as a man.'],['leuchter',6,3,1,1,'Ein mannshoher Kerzenständer.','A candle stand as tall as a man.'],['leuchter',13,3,1,1,'Ein mannshoher Kerzenständer.','A candle stand as tall as a man.']];
// Die Hügelgräber haben jetzt sieben Steine; Grab sieben sieht anders aus als alle anderen
const GRAEBER=[[3,5,'I','Grab eins. Ein Hügelfürst. Die Hände auf dem Stein halten ein Schwert ohne Klinge.','Grave one. A barrow lord. The hands on the stone hold a sword with no blade.'],[6,5,'II','Grab zwei. „Er ließ das Tor offen.“ Mehr steht dort nicht.','Grave two. “He left the gate open.” That’s all it says.'],[19,5,'III','Grab drei. Zwei Namen, dicht nebeneinander, beide vom Regen verwischt.','Grave three. Two names, side by side, both washed out by the rain.'],
  [22,5,'IV','Grab vier. Jemand hat vor langer Zeit eine Schale für Regenwasser hingestellt. Vögel trinken daraus.','Grave four. Long ago somebody set out a bowl for the rain. Birds drink from it.'],[5,10,'V','Grab fünf. Die Runen sagen: „Weck mich, wenn es hell wird.“','Grave five. The runes say: “Wake me when it gets light.”'],[20,10,'VI','Grab sechs. Der Stein ist gespalten. Zwischen den Hälften wächst Moos.','Grave six. The stone is split. Moss grows between the halves.']];
for(const l of[...Object.values(DEKO),SCHLOSS])for(const d of l)I18N_D[d[5]]=d[6];
for(const x of GRAEBER)I18N_D[x[3]]=x[4];
Object.assign(I18N_D,{
 'Die Mühle steht still. Die Flügel sind verbrannt, die Tür ist eingetreten.':'The mill stands still. Its sails are burned, its door kicked in.',
 'Die Mühle mahlt wieder. Es riecht nach frischem Mehl.':'The mill is grinding again. It smells of fresh flour.',
 '*Gack.*':'*Cluck.*','Huhn':'Chicken',
 'Grab sieben. Ein glatter, heller Stein, viel jünger als die anderen. Raureif liegt auf der Inschrift, mitten im Sommer.':'Grave seven. A smooth, pale stone, much younger than the others. Frost covers the inscription, in the middle of summer.',
 'Die Erde vor dem Stein ist aufgebrochen. Am Rand wachsen weiße Blumen, die Kael noch nie gesehen hat.':'The earth in front of the stone is broken open. White flowers grow around the edge, a kind Kael has never seen before.',
 'Die Erde vor dem Stein ist aufgebrochen. Am Rand wachsen weiße Blumen, die Kaela noch nie gesehen hat.':'The earth in front of the stone is broken open. White flowers grow around the edge, a kind Kaela has never seen before.',
 'Ein Kranz aus Mondblumen. Frisch. Jemand kommt noch immer hierher.':'A wreath of moonflowers. Fresh. Somebody still comes here.'
});
async function grabSieben(){
  if(!S.flags.route){await Nar('Grab sieben. Ein glatter, heller Stein, viel jünger als die anderen. Raureif liegt auf der Inschrift, mitten im Sommer.');return Nar('Die Erde vor dem Stein ist aufgebrochen. Am Rand wachsen weiße Blumen, die Kael noch nie gesehen hat.')}
  return livGrab();
}
function dekoEnts(L,a){for(const[k,x,y,w,h,de]of L){const talk=()=>Nar(de);a.push({id:'dk_'+k+x+'_'+y,x,y,prop:k,b:w,talk});for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(i||j)a.push({id:'dk_'+k+(x+i)+'_'+(y-j)+'s',x:x+i,y:y-j,spot:1,talk})}}
function ortEnts(){
  const a=[],f=S.flags,m=S.map,bes=besiedelt(m);
  if(m==='dorf'){const talk=()=>Nar(bes?'Die Mühle mahlt wieder. Es riecht nach frischem Mehl.':'Die Mühle steht still. Die Flügel sind verbrannt, die Tür ist eingetreten.');
    a.push({id:'muehle',x:9,y:15,prop:'muehle',b:3,an:bes,talk});for(const[x,y]of[[10,15],[11,15],[9,14],[10,14],[11,14]])a.push({id:'mu'+x+y,x,y,spot:1,talk});
    if(bes)for(const h of HUHN)a.push({id:h.id,...gangEnt(h),prop:'huhn',talk:()=>say('Huhn','*Gack.*')})}
  if(m==='stadt')a.push({id:'schloss',x:21,y:3,prop:'schloss',torn:S.chap>=4&&!!f.route});
  if(m==='thron')dekoEnts(SCHLOSS,a);
  if(m==='grab'){for(const[x,y,z,t]of GRAEBER)a.push({id:'grab'+z,x,y,prop:'grabstein',z,talk:()=>Nar(t)});
    a.push({id:'g7boden',x:13,y:11,prop:'g7boden',flach:1,talk:grabSieben},{id:'g7kranz',x:15,y:9,prop:'kranz',talk:()=>Nar('Ein Kranz aus Mondblumen. Frisch. Jemand kommt noch immer hierher.')},{id:'g7l1',x:11,y:10,prop:'grablicht',talk:grabSieben})}
  if(bes&&DEKO[m])dekoEnts(DEKO[m],a);
  for(const s of ortLeute())a.push({id:s.id,...gangEnt(s),...(s.prop?{prop:s.prop}:{look:s.look}),...(s.sch?{shadow:!!S.seal}:{}),talk:()=>siedlerReden(s)});
  return a;
}
{const alt=mutterEnts;mutterEnts=function(){const a=alt();for(const e of a)if(e.id==='livgrab'){delete e.spot;e.prop='g7stein';e.talk=grabSieben}return a}}
{const alt=fraktionEnts;fraktionEnts=function(){const a=alt();
  // Wo eine Figur der Geschichte steht, treten Siedler und Requisiten zurück
  // Übrig gebliebene „Schatten“ stehen dort nicht mehr (siehe unten), sonst verschwände ein Siedler, der über ihr leeres Feld geht
  const da=new Set([...ents0(),...a].filter(e=>!(besiedelt(S.map)&&e.foe&&'shadow'in e)).map(e=>e.x+','+e.y));
  for(const e of ortEnts())if(!da.has(e.x+','+e.y))a.push(e);return a}}
// Wo schon Siedler wohnen, stehen keine übrig gebliebenen „Schatten“ mehr herum
{const alt=ents;ents=function(){const a=alt();return S&&besiedelt(S.map)?a.filter(e=>!(e.foe&&'shadow'in e)):a}}

/* ---------- Neue Kacheln ---------- */
for(const c of'346')SOLID.add(c);
{const alt=paint;paint=function(t,ch,v){
  const R=(x,y,w,h,c)=>{t.fillStyle=c;t.fillRect(x,y,w,h)},alt2=paint;
  switch(ch){
    case '1':R(0,0,16,16,'#b8862e');for(let y=0;y<16;y+=4)for(let x=(y/4%2)*2+v%2;x<16;x+=3){R(x,y,1,4,'#e0b84a');R(x,y,1,1,'#fff0a0');R(x+1,y+2,1,2,'#8a6420')}return;
    case '3':// Schlossmauer: heller Quader, unten dunkle Holztäfelung mit Goldleiste
      R(0,0,16,16,'#cfc6b4');for(let y=0;y<9;y+=4){R(0,y,16,1,'#aaa08c');for(let x=(y/4%2)*4+3;x<16;x+=8)R(x,y,1,4,'#aaa08c')}R(0,0,16,1,'#ece4d4');R(0,9,16,1,'#e0a92c');R(0,10,16,6,'#4a2430');for(let x=1;x<16;x+=5){R(x,11,4,4,'#5e303e');R(x,11,4,1,'#7a4250')}R(0,15,16,1,'#241018');return;
    case '4':// Buntglasfenster
      R(0,0,16,16,'#cfc6b4');R(2,0,12,14,'#4a3a2a');R(3,1,10,12,'#28407a');R(3,1,5,4,'#4a7ad0');R(8,1,5,4,'#3a5ab0');R(3,9,5,4,'#8a2a4a');R(8,9,5,4,'#a83a3a');R(6,4,4,5,'#ffd040');R(7,5,2,3,'#fff6c0');for(const[x,y]of[[4,6],[11,6],[7,2],[8,11]])R(x,y,1,1,'#ffd040');R(7,1,1,3,'#2a1e1a');R(7,9,1,4,'#2a1e1a');R(3,8,3,1,'#2a1e1a');R(10,5,3,1,'#2a1e1a');R(1,14,14,2,'#e0a92c');return;
    case '5':// polierter Schachbrettboden (16er-Feld aus vier Platten)
      R(0,0,16,16,'#c2b6a6');R(0,0,8,8,'#a08e8c');R(8,8,8,8,'#a08e8c');R(0,0,8,1,'#ae9c98');R(8,8,8,1,'#ae9c98');R(8,0,8,1,'#d0c6b8');R(0,8,8,1,'#d0c6b8');if(v===1){R(11,3,3,1,'#b4a898');R(2,11,2,1,'#b4a898')}if(v===2)R(3,3,2,1,'#b4a29e');return;
    case '6':// Säule aus rotem Marmor mit goldenem Fuß und Kapitell
      alt2(t,'5',0);R(1,12,15,4,'rgba(30,16,30,.35)');R(2,0,12,16,'#1a1020');R(3,0,10,16,'#8a2436');R(4,0,2,16,'#c05a66');R(6,0,1,16,'#a83a4a');R(10,0,3,16,'#5a1424');R(2,0,12,3,'#e8b838');R(2,0,12,1,'#ffe890');R(2,13,12,3,'#e8b838');R(2,15,12,1,'#8a5c10');return;
    case '7':// Podest vor dem Thron
      R(0,0,16,16,'#9a1628');R(0,0,16,1,'#e0a92c');R(0,12,16,1,'#e0a92c');R(0,13,16,3,'#5a0c18');for(let x=2;x<16;x+=6){R(x,5,2,2,'#c8485a');R(x+3,9,1,1,'#c8485a')}return;
  }
  return alt(t,ch,v)}}
// Besiedelte Karten: aus verbrannter Erde werden Felder. Die Kartengröße bleibt gleich.
{const D0=MAPS.dorf.rows,D1=D0.map(r=>r.replace(/x/g,'1'));Object.defineProperty(MAPS.dorf,'rows',{configurable:true,enumerable:true,get(){return besiedelt('dorf')?D1:D0}});
 const F0=MAPS.feld.rows,F1=F0.map((r,y)=>y>=15&&y<=17?r.slice(0,10)+'1111111111'+r.slice(20):r);Object.defineProperty(MAPS.feld,'rows',{configurable:true,enumerable:true,get(){return besiedelt('feld')?F1:F0}})}

/* ---------- Requisiten zeichnen (x, y = linke obere Ecke des Felds unten links) ---------- */
const ORT_BILD={
  muehle(R,x,y,e){const cx=x+24,b=y+16;
    R(x+2,b-1,46,3,'rgba(20,16,32,.35)');
    // gemauerter Fuß, darüber der hölzerne Turm, der nach oben schmaler wird
    R(x+4,b-15,40,15,'#1a1020');R(x+5,b-14,38,13,'#8a8478');for(let j=0;j<3;j++)for(let i=0;i<6;i++)R(x+6+i*7-(j%2)*3+(j%2?3:0),b-13+j*4,5,3,j%2?'#a09a8c':'#96907e');
    const wd=e.an?'#c89a62':'#5a4a40',wh=e.an?'#dcb47c':'#6e5c50',wk=e.an?'#8e6838':'#382c26';
    for(let i=0;i<30;i++){const w=Math.round(17-i*.22);R(cx-w-1,b-16-i,w*2+2,1,'#1a1020');R(cx-w,b-16-i,w*2,1,i%5===4?wk:wd);R(cx-w,b-16-i,3,1,wh);R(cx+w-4,b-16-i,4,1,wk)}
    // Haube
    for(let i=0;i<13;i++){const w=Math.round(14-i*i*.075);R(cx-w-1,b-46-i,w*2+2,1,'#1a1020');R(cx-w,b-46-i,w*2,1,e.an?(i%4===3?'#7a2a24':'#a83c32'):'#3a2624');if(e.an)R(cx-w,b-46-i,3,1,'#cc5a48')}
    // Tür, Fenster, Mehlsäcke
    R(cx-6,b-14,12,14,'#1a1020');R(cx-5,b-13,10,13,e.an?'#6a4426':'#140e10');if(e.an){R(cx-1,b-13,1,13,'#4a2e18');R(cx+2,b-7,1,2,'#e0c060')}else{R(cx-5,b-5,6,5,'#4a3424');R(cx-3,b-7,3,2,'#4a3424')}
    for(const[a,c]of[[-9,-28],[5,-28]]){R(cx+a,b+c,5,7,'#1a1020');R(cx+a+1,b+c+1,3,5,e.an?'#ffd870':'#0e0a10')}
    if(e.an)for(const[a,c]of[[-21,-8],[-15,-6],[13,-8],[15,-3]]){R(cx+a,b+c,8,8,'#1a1020');R(cx+a+1,b+c+1,6,6,'#e8dcc0');R(cx+a+2,b+c,3,2,'#c8b890')}
    else for(const[a,c]of[[-14,-40],[9,-36],[4,-22]]){R(cx+a,b+c,5,4,'#120c10');R(cx+a+1,b+c-3,2,3,'#241a1c')}
    // Flügelkreuz
    const hy=b-42,an=e.an?now/1500:.5;g.save();g.translate(cx,hy);g.rotate(an);
    for(let k=0;k<4;k++){g.save();g.rotate(k*Math.PI/2);R(-1,-29,3,29,'#1a1020');R(0,-28,1,28,'#8a6238');
      if(e.an){R(1,-28,9,20,'#1a1020');R(2,-27,7,18,'#f0e8d4');for(let j=0;j<4;j++)R(2,-23+j*5,7,1,'#b89a6a');R(5,-27,1,18,'#b89a6a')}
      else if(k!==1){R(1,-28,8,1,'#2a1e1a');R(1,-20,6,1,'#2a1e1a');R(1,-13,7,1,'#2a1e1a');R(2,-19,3+k,5,'#6a5e52')}g.restore()}
    g.restore();R(cx-3,hy-3,6,6,'#1a1020');R(cx-2,hy-2,4,4,'#c8a050');R(cx-1,hy-2,1,1,'#fff0c0')},
  schloss(R,x,y,e){// Königsschloss: Torhaus, vier Rundtürme, Fahnen. Mitte = Tor auf Feld 24
    const cx=x+56,b=y+16,W1='#e4dac6',W2='#cdc1a8',W3='#a69a82',K='#1a1020',D1='#8e1c2c',D2='#b83a44',D3='#5e0e1a',go='#e8b838';
    const stein=(x0,y0,w,h)=>{R(x0,y0,w,h,W1);for(let j=3;j<h;j+=5)for(let i=(j%2)*3+2;i<w-3;i+=8)R(x0+i,y0+j,4,1,W2)};
    const zinnen=(x0,y0,w)=>{R(x0-1,y0-1,w+2,5,K);R(x0,y0,w,3,W1);for(let i=0;i<w;i+=6){R(x0+i-1,y0-4,5,4,K);R(x0+i,y0-3,3,4,W1)}R(x0,y0+3,w,1,W3)};
    const turm=(c,w,top,dh,fl)=>{const x0=c-(w>>1);R(x0-1,top,w+2,b-top,K);stein(x0,top,w,b-top);R(x0,top,3,b-top,'#f4ecda');R(x0+w-4,top,4,b-top,W3);R(x0-2,top-1,w+4,4,K);R(x0-1,top,w+2,2,W2);
      for(let i=0;i<dh;i++){const ww=Math.max(1,Math.round((w/2+3)*(1-i/dh)));R(c-ww-1,top-1-i,ww*2+2,1,K);R(c-ww,top-1-i,ww*2,1,i%4===3?D3:D1);R(c-ww,top-1-i,Math.ceil(ww*.5),1,D2)}
      R(c-1,top-dh-5,2,6,go);if(fl){const u=Math.floor(now/260+c)%2;R(c+1,top-dh-5,6,3,e.torn?D3:go);R(c+5,top-dh-5+(u?1:-1),4,3,e.torn?D3:'#f8d870')}};
    const fenster=(a,c,h=7)=>{R(a-2,c,5,h,K);R(a-1,c+1,3,h-1,'#ffd870');R(a,c,1,1,K);R(a,c+1,1,h-1,'#a8743a')};
    // hinten: der Palas mit steilem Dach
    R(cx-31,y-32,62,48,K);stein(cx-30,y-30,60,46);for(let i=0;i<13;i++){const w=30-i;R(cx-w-1,y-31-i,w*2+2,1,K);R(cx-w,y-31-i,w*2,1,i%4===3?D3:D1);R(cx-w,y-31-i,8,1,D2)}
    for(const a of[-25,25])fenster(cx+a,y-24,8);
    // Außentürme und Mauer
    zinnen(cx-52,y-10,104);R(cx-52,y-6,104,22,W2);for(let j=0;j<4;j++)for(let i=0;i<13;i++)R(cx-51+i*8+(j%2)*4,y-5+j*5,6,3,W1);R(cx-52,b-1,104,1,W3);
    turm(cx-47,15,y-21,17,0);turm(cx+47,15,y-21,17,0);fenster(cx-47,y-13);fenster(cx+47,y-13);
    turm(cx-22,14,y-27,18,1);turm(cx+22,14,y-27,18,1);fenster(cx-22,y-18);fenster(cx+22,y-18);
    // Torhaus mit Rosette und goldenem Tor
    R(cx-15,y-20,30,36,K);stein(cx-14,y-18,28,34);zinnen(cx-14,y-19,28);
    R(cx-5,y-14,10,10,K);R(cx-4,y-13,8,8,'#28407a');R(cx-3,y-12,6,6,'#a83a4a');R(cx-1,y-13,2,8,go);R(cx-4,y-10,8,2,go);R(cx-1,y-10,2,2,'#fff6c0');
    R(cx-9,y-1,18,17,K);R(cx-8,y+1,16,15,go);R(cx-7,y,14,2,go);R(cx-6,y+3,12,13,'#3a2214');R(cx-5,y+2,10,2,'#3a2214');R(cx-1,y+3,2,13,'#1e1008');for(const a of[-4,2]){R(cx+a,y+5,2,9,'#6a4224');R(cx+a,y+9,2,1,go)}R(cx-2,y+10,1,2,'#fff0a0');R(cx+1,y+10,1,2,'#fff0a0');
    // königliche Banner
    for(const a of[-34,34]){R(cx+a-5,y-8,10,17,K);R(cx+a-4,y-7,8,e.torn?9:15,'#9a1628');R(cx+a-4,y-7,8,1,go);if(!e.torn){R(cx+a-2,y-3,4,4,go);R(cx+a-1,y-2,2,2,'#fff4c0');R(cx+a,y+6,1,2,K)}}
    // Fackeln
    for(const a of[-12,12]){const u=Math.floor(now/130+a)%2;R(cx+a-1,y+4,2,5,'#4a2e18');R(cx+a-1,y+1-u,2,3+u,'#ff9a30');R(cx+a,y+2,1,1,'#fff0a0')}},
  thron2(R,x,y){const c=x+32,b=y+27;// goldener Sonnenthron, 4 Felder breit
    for(let i=0;i<16;i++){const a=i*Math.PI/8,l=i%2?20:26;for(let r=9;r<l;r++)R(Math.round(c+Math.cos(a)*r)-1,Math.round(b-23+Math.sin(a)*r*.86)-1,r<l-6?3:2,r<l-6?3:2,r<l-8?'#c8901c':'#f0c040')}
    for(const s of[-1,1]){R(c+s*24-4,b-34,8,34,'#1a1020');R(c+s*24-3,b-33,6,33,'#8a1a2a');R(c+s*24-3,b-33,2,33,'#b83a48');R(c+s*24-3,b-33,6,2,'#e8b838');R(c+s*24-3,b-4,6,2,'#e8b838');R(c+s*24-1,b-24,3,3,'#ffd860')}
    R(c-13,b-34,26,34,'#1a1020');R(c-12,b-33,24,32,'#c8901c');R(c-12,b-33,3,32,'#ffe07a');R(c+9,b-33,3,32,'#8a5c10');R(c-8,b-28,16,22,'#8a1a2a');R(c-8,b-28,16,2,'#5a0c18');for(const[i,j]of[[-5,-23],[3,-23],[-1,-19],[-5,-15],[3,-15]])R(c+i,b+j,2,2,'#e8b838');
    for(const s of[-1,1]){R(c+s*11-2,b-40,5,8,'#1a1020');R(c+s*11-1,b-39,3,6,'#ffe07a')}
    R(c-6,b-42,12,10,'#1a1020');R(c-5,b-41,10,8,'#ffd040');R(c-3,b-39,6,4,'#fff6c0');R(c-1,b-46,2,5,'#ffd040');
    R(c-16,b-14,6,14,'#1a1020');R(c-15,b-13,4,12,'#e8b838');R(c+10,b-14,6,14,'#1a1020');R(c+11,b-13,4,12,'#a87418');R(c-11,b-7,22,5,'#b02a3c')},
  ruestung(R,x,y){R(x+2,y+12,12,4,'#1a1020');R(x+3,y+13,10,2,'#6a4a2a');R(x+4,y-5,8,18,'#1a1020');R(x+5,y+5,2,8,'#a8aebc');R(x+9,y+5,2,8,'#8a90a0');R(x+4,y-1,8,7,'#c0c6d2');R(x+4,y-1,3,6,'#e8ecf4');R(x+7,y+1,2,4,'#9a1628');R(x+5,y-8,6,7,'#1a1020');R(x+6,y-7,4,5,'#d0d6e2');R(x+6,y-5,4,1,'#14121a');R(x+7,y-11,2,4,'#b02a3c');R(x+13,y-10,1,24,'#6a4a2a');R(x+12,y-13,3,5,'#e8ecf4');R(x+1,y+1,3,6,'#9a1628');R(x+1,y+3,3,1,'#e8b838')},
  kamin(R,x,y){const u=Math.floor(now/110)%3;R(x,y-14,32,30,'#1a1020');R(x+1,y-13,30,28,'#9a8e7c');R(x-1,y-15,34,4,'#1a1020');R(x,y-14,32,2,'#e0d4bc');R(x+13,y-10,6,5,'#e8b838');R(x+15,y-9,2,3,'#fff4c0');R(x+5,y-3,22,18,'#1a0e0c');R(x+8,y+11,16,3,'#5a3420');R(x+9,y+3-u,5,9+u,'#ff7a20');R(x+16,y+1+u,6,11-u,'#ff9a30');R(x+12,y+5,6,7,'#ffd050');R(x+14,y+8,2,4,'#fff4c0');g.save();g.globalAlpha=.07+.02*u;g.fillStyle='#ff9a40';for(const q of[30,20]){g.beginPath();g.arc(x+16,y+6,q,0,7);g.fill()}g.restore()},
  tafel(R,x,y){R(x+1,y+3,46,13,'#1a1020');R(x+2,y+2,44,8,'#f0e8d8');R(x+2,y+9,44,4,'#9a1628');R(x+2,y+9,44,1,'#e8b838');for(const a of[4,40])R(x+a,y+13,4,3,'#5a3420');R(x+17,y-1,14,6,'#1a1020');R(x+18,y,12,4,'#b0682c');R(x+20,y,5,1,'#e09a50');for(const a of[6,36]){R(x+a,y+1,6,4,'#c0c6d2');R(x+a+1,y,4,3,a>9?'#6a3a8a':'#d8a040')}for(const a of[13,33]){R(x+a,y-2,2,6,'#e8c050');R(x+a-1,y-3,4,2,'#ffe07a')}},
  leuchter(R,x,y){const u=Math.floor(now/170+x)%2;R(x+4,y+13,8,3,'#1a1020');R(x+5,y+13,6,2,'#c8901c');R(x+7,y-6,2,20,'#c8901c');R(x+3,y-7,10,2,'#e8b838');for(const a of[3,7,11]){R(x+a,y-11,2,4,'#f4ecd8');R(x+a,y-13-u,2,2+u,'#ffc040')}g.save();g.globalAlpha=.1;g.fillStyle='#ffd070';for(const q of[16,10]){g.beginPath();g.arc(x+8,y-10,q,0,7);g.fill()}g.restore()},
  karren(R,x,y){R(x,y+14,32,2,'rgba(0,0,0,.22)');R(x+1,y+1,28,9,'#1a1020');R(x+2,y+2,26,7,'#8a5c34');for(let i=0;i<4;i++)R(x+2+i*7,y+2,1,7,'#5e3c20');R(x+2,y+2,26,1,'#b07c4a');R(x+28,y+8,5,2,'#5e3c20');
    R(x+4,y-7,10,9,'#1a1020');R(x+5,y-6,8,8,'#c8b48c');R(x+5,y-3,8,1,'#8a3a3a');R(x+14,y-5,7,7,'#1a1020');R(x+15,y-4,5,6,'#6a7a94');R(x+21,y-4,6,6,'#1a1020');R(x+22,y-3,4,5,'#a8743a');R(x+9,y-10,4,4,'#d8c8a0');
    for(const a of[4,19]){R(x+a,y+6,9,10,'#1a1020');R(x+a+1,y+7,7,8,'#6a4426');R(x+a+3,y+7,1,8,'#c89a5a');R(x+a+1,y+10,7,1,'#c89a5a');R(x+a+3,y+10,2,2,'#1a1020')}},
  zelt(R,x,y){for(let i=0;i<22;i++){const w=1+Math.round(i*.68);R(x+16-w-1,y-6+i,w*2+2,1,'#1a1020');R(x+16-w,y-6+i,w*2,1,i>18?'#a89468':'#d8c8a0');R(x+16-w,y-6+i,Math.ceil(w*.6),1,'#ece0c0')}for(let i=0;i<13;i++){const w=Math.round(i*.42);R(x+16-w,y+3+i,w*2+1,1,'#2a1e1a')}R(x+16,y-9,1,5,'#5e3c20');R(x+17,y-9,4,2,'#e0a92c')},
  waesche(R,x,y){for(const a of[1,45]){R(x+a,y-6,2,22,'#1a1020');R(x+a,y-6,1,21,'#8a5c34')}R(x+2,y-4,44,1,'#d8d0bc');const v=Math.round(Math.sin(now/500));[[6,9,'#f0ece0'],[17,8,'#a8502e'],[27,10,'#6a8ab0'],[38,6,'#f0ece0']].forEach(([a,h,c],i)=>{const s=i%2?v:-v;R(x+a-1,y-4,8,h+1,'#1a1020');R(x+a,y-3,6,h-1,c);R(x+a+(s>0?1:0),y-4+h,5,2,c);R(x+a,y-3,1,h-1,'#ffffff')})},
  kisten(R,x,y){for(const[a,b,s]of[[0,4,9],[8,6,8],[3,-4,9]]){R(x+a,y+b,s,s+1,'#1a1020');R(x+a+1,y+b+1,s-2,s-1,'#a87a46');R(x+a+1,y+b+1,s-2,1,'#cc9c62');R(x+a+3,y+b+3,s-6,s-5,'#e0a92c')}},
  bank(R,x,y){R(x+1,y+6,14,4,'#1a1020');R(x+2,y+6,12,2,'#b07c4a');R(x+2,y+1,12,3,'#8a5c34');R(x+3,y+9,2,6,'#5e3c20');R(x+11,y+9,2,6,'#5e3c20')},
  scheuche(R,x,y){R(x+7,y-4,2,20,'#5e3c20');R(x+1,y+1,14,2,'#5e3c20');R(x+3,y+1,10,8,'#1a1020');R(x+4,y+2,8,6,'#6a7a94');R(x+1,y+1,3,3,'#e0b84a');R(x+12,y+1,3,3,'#e0b84a');R(x+4,y-6,8,7,'#1a1020');R(x+5,y-5,6,5,'#e0c890');R(x+6,y-3,1,1,'#1a1020');R(x+9,y-3,1,1,'#1a1020');R(x+2,y-7,12,2,'#7a5a3a');R(x+5,y-10,6,3,'#7a5a3a')},
  fahne(R,x,y){const u=Math.floor(now/240)%2;R(x+6,y-18,2,34,'#1a1020');R(x+6,y-18,1,33,'#8a5c34');R(x+8,y-17,11,9,'#1a1020');R(x+8,y-16,10,7,'#f6f0dc');R(x+17,y-15+u,2,7,'#f6f0dc');R(x+11,y-15,4,5,'#e0a92c');R(x+12,y-14,2,3,'#fff4c0')},
  holz(R,x,y){for(const[a,b]of[[0,9],[5,9],[10,9],[2,4],[8,4],[5,-1]]){R(x+a,y+b,6,6,'#1a1020');R(x+a+1,y+b+1,4,4,'#c89a62');R(x+a+2,y+b+2,2,2,'#8a5c34')}},
  huhn(R,x,y,e){const u=e.geh||Math.floor((now+x*31)/500)%3===0?1:0;R(x+4,y+8,7,6,'#1a1020');R(x+5,y+9,5,4,'#f4ece0');R(x+3,y+7,2,4,'#d8c8b0');R(x+9,y+5+u,4,5,'#1a1020');R(x+9,y+6+u,3,3,'#f4ece0');R(x+10,y+4+u,2,1,'#d03030');R(x+12,y+7+u,2,1,'#e8a030');R(x+11,y+6+u,1,1,'#1a1020');R(x+6,y+14,1,2,'#e8a030');R(x+8,y+14,1,2,'#e8a030')},
  grabstein(R,x,y,e){const n={I:0,II:1,III:2,IV:3,V:4,VI:5}[e.z];R(x+1,y+13,14,3,'#2a2c1e');R(x+3,y-1,10,15,'#1a1020');R(x+4,y-2,8,1,'#1a1020');R(x+4,y,8,13,'#6c7268');R(x+4,y,2,12,'#8a9086');R(x+10,y+1,2,12,'#4c5248');R(x+5,y-1,6,1,'#8a9086');
    R(x+4,y+10,4,3,'#5a7a3a');R(x+9,y,3,2,'#5a7a3a');for(let i=0;i<=n%3;i++)R(x+6+i*2,y+4,1,4,'#2e332c');if(n>2)R(x+6,y+3,4,1,'#2e332c');if(n===5){R(x+7,y-1,1,9,'#1a1020');R(x+8,y+6,1,5,'#1a1020')}if(n===3){R(x+12,y+11,5,3,'#1a1020');R(x+13,y+11,3,1,'#7aa8d0')}if(n===1){R(x+3,y+12,2,1,'#c0b090');R(x-1,y+14,3,1,'#c0b090')}},
  // Grab sieben: Reif auf dem Boden, aufgebrochene Erde, darin der leere Sarg
  g7boden(R,x,y){const cx=x+8,cy=y+8;
    g.save();g.fillStyle='rgba(190,222,238,.22)';for(const[a,b]of[[40,22],[33,18],[27,15]]){g.beginPath();g.ellipse(cx,cy-1,a,b,0,0,7);g.fill()}g.restore();
    for(let i=0;i<46;i++){const a=i*2.39996,d=.55+.45*((i*37%46)/46),px=Math.round(cx+Math.cos(a)*40*d),py=Math.round(cy-1+Math.sin(a)*22*d);R(px,py,i%3?2:3,1,i%4?'#c4dce8':'#f0f8ff');if(i%5===0)R(px+1,py-1,1,3,'#f0f8ff')}
    // Erdwälle, nach außen gedrückt
    R(x-6,y-1,28,18,'#2a1e18');for(const[a,b,w,h]of[[-9,1,6,6],[-8,8,7,6],[19,0,6,7],[18,8,8,6],[-3,14,9,4],[9,14,10,4]]){R(x+a,y+b,w,h,'#4a3424');R(x+a,y+b,w-1,2,'#6e5238');R(x+a+1,y+b+3,2,1,'#e8f4fc')}
    // Grube und Sarg mit aufgebrochenem Deckel
    R(x-4,y+1,24,13,'#0c0810');R(x-1,y+3,18,9,'#1a1020');R(x,y+4,16,7,'#6a4a30');R(x+1,y+5,14,5,'#1c1220');R(x+3,y+6,7,1,'#8aa8c0');R(x+6,y+8,8,1,'#c8e0f0');R(x+1,y+5,1,5,'#c8e0f0');R(x+12,y+5,2,1,'#e8f4fc');
    g.save();g.translate(x+20,y+4);g.rotate(.5);R(-1,-1,8,17,'#1a1020');R(0,0,6,15,'#8a6240');R(0,0,2,15,'#a87c54');R(1,5,4,1,'#4a3020');R(2,2,1,8,'#e0a92c');R(4,9,2,6,'#1a1020');g.restore();
    // Mondblumen
    for(const[a,b]of[[-14,-3],[-12,12],[28,14],[30,-6],[-20,5],[7,19],[24,-10]]){R(x+a,y+b+2,1,3,'#3a6a5a');R(x+a-1,y+b,3,1,'#ffffff');R(x+a,y+b-1,1,3,'#f0e8ff');R(x+a,y+b,1,1,'#ffe070')}
    // aufsteigender Reif
    for(let i=0;i<9;i++){const k=((now/2600+i*.37)%1),a=Math.sin(i*2.4+now/1400)*4;g.globalAlpha=.75*(1-k);R(Math.round(cx-24+i*6+a),Math.round(cy+4-k*30),1,1,'#d8f0ff')}g.globalAlpha=1},
  g7stein(R,x,y){// heller, junger Stein mit Mondsichel, Schrift und der Zahl VII
    const p=.5+.5*Math.sin(now/900);g.save();g.globalAlpha=.09+.07*p;g.fillStyle='#a8d8ff';for(const q of[24,17]){g.beginPath();g.arc(x+8,y-1,q,0,7);g.fill()}g.restore();
    R(x-1,y+11,18,5,'#1a1020');R(x,y+12,16,3,'#a8acb8');R(x,y+12,16,1,'#e8f4fc');
    R(x+1,y-12,14,24,'#1a1020');R(x+3,y-14,10,2,'#1a1020');R(x+2,y-11,12,22,'#ccd0dc');R(x+4,y-13,8,2,'#ccd0dc');R(x+2,y-11,2,22,'#f0f4fa');R(x+12,y-11,2,22,'#9a9eae');
    R(x+6,y-10,4,1,'#5a6078');R(x+5,y-9,2,4,'#5a6078');R(x+6,y-5,4,1,'#5a6078');R(x+9,y-9,1,1,'#5a6078');R(x+9,y-6,1,1,'#5a6078');
    for(const j of[-2,0,2])R(x+4,y+j,j?7:8,1,'#7a8094');
    R(x+4,y+5,1,3,'#3a4058');R(x+5,y+8,1,1,'#3a4058');R(x+6,y+5,1,3,'#3a4058');R(x+8,y+5,1,4,'#3a4058');R(x+10,y+5,1,4,'#3a4058');
    R(x+3,y-13,7,1,'#ffffff');R(x+2,y-10,3,1,'#ffffff');R(x+10,y+10,4,1,'#ffffff');R(x+2,y+9,3,2,'#ffffff');R(x+13,y-9,1,7,'#e8f4fc');for(const[a,h]of[[4,2],[8,3],[11,2]])R(x+a,y+11,1,h,'#e8f4fc')},
  kranz(R,x,y){R(x+3,y+6,10,9,'#1a1020');R(x+4,y+7,8,7,'#4a7a4a');R(x+6,y+9,4,3,'#1e2a1e');for(const[a,b]of[[4,7],[8,6],[11,9],[9,13],[5,12]]){R(x+a,y+b,2,2,'#f4f0ff');R(x+a,y+b,1,1,'#ffe070')}},
  grablicht(R,x,y){const u=Math.floor(now/190)%2;g.save();g.globalAlpha=.16;g.fillStyle='#a8e0ff';for(const q of[15,10]){g.beginPath();g.arc(x+8,y+8,q,0,7);g.fill()}g.restore();for(const[a,h]of[[3,5],[7,8],[11,4]]){R(x+a-1,y+15-h,4,h+1,'#1a1020');R(x+a,y+15-h,2,h,'#e8e4dc');R(x+a,y+12-h-u,2,2+u,'#8ad8ff');R(x+a,y+13-h,1,1,'#ffffff')}}
};
function ortProp(e,sx,sy){const f=ORT_BILD[e.prop];if(!f||sx<-120||sx>W+70||sy<-70||sy>H+70)return;f((x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},sx,sy,e)}
