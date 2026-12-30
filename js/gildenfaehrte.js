// Sunseal · Die Fährtengilde: Hadwig und die acht Missionen der Jägerinnen und Spurenleser
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gildenhand.js).
/* Die Fährtengilde jagt echte Ungeheuer und nimmt keine Kopfgelder des Ordens an. 782 zeichnete sie der Krone eine Karte mit allen
   versteckten Pfaden um Kessel. Nur Gerlind sagte Nein, sie lief los, um das Dorf zu warnen, und kam zu spät.
   S.flags (Vorsilbe gf, Ränge und Missionen siehe gildenwerk.js):
     gf_sp<n> Spuren in Mission 1, gf_s3 Schritt in Mission 3 (1 Krabben vertrieben, 2 Severus gefunden)
     gf_fell  1 gemeldet, 2 abgekauft, 3 nachgefragt; gf_rudel 1 vertrieben, 2 gewartet
     gf_s7    Karte im Archiv gesehen; gf_l<n> falsche Fährten in Mission 8 */

/* ---------- Leute und Dinge ---------- */
Object.assign(LK,{
  gfhadwig:{hair:'#a86a3a',hs:'braid',fem:1,skin:'#dca880',a:{t:'leder',c:'#4e6a3a',trim:'#8a6a3e'},w:{t:'speer',c:'#b8bcc4'},cape:'#3e5230',legs:'#4a3a28'},
  gfpelz:{hair:'#5a4a3a',hs:'short',beard:'#5a4a3a',skin:'#e0b088',a:{t:'tunic',c:'#6a4a5a',trim:'#d8c8b0'},h:{t:'hut',c:'#4a3440'},legs:'#3a3038'}
});
Object.assign(NF,{
  gfhadwig:{f:'zoepfe',auge:'schmal',iris:'#6a8a4a',alt:1,schal:'#5a7040'},
  gfpelz:{f:'locken',bart:'backen',auge:'klein',iris:'#7a6a4a',breit:1,spott:1}
});
for(const id of['gfhadwig','gfpelz'])nfAnmelden(id);
Object.assign(PORT,{Hadwig:'gfhadwig','Pelzhändler':'gfpelz',Wilderer:'bandit'});
Object.assign(I18N_D,{'Pelzhändler':'Furrier',Wilderer:'Poacher'});
Object.assign(ORT_BILD,{
 // Fährten: 1 Keiler, 2 Wolf, 3 Stiefel
 gfspur(R,x,y,e){const c='rgba(30,18,10,.85)';hsSchein(x+8,y+8,12,'#e8ffb0',.22);
  if(e.art===1)for(const[a,b]of[[2,1],[9,4],[2,8],[9,12]]){R(x+a,y+b,2,4,c);R(x+a+3,y+b,2,4,c);R(x+a,y+b+4,1,1,c);R(x+a+4,y+b+4,1,1,c)}
  else if(e.art===2)for(const[a,b]of[[2,1],[9,5],[3,10]]){R(x+a+1,y+b+2,3,2,c);for(const i of[0,2,4])R(x+a+i,y+b,1,1,c);R(x+a+1,y+b-1,1,1,c);R(x+a+3,y+b-1,1,1,c)}
  else for(const[a,b]of[[3,0],[9,4],[3,9]]){R(x+a,y+b,4,4,c);R(x+a+1,y+b+4,2,1,c);R(x+a,y+b+5,4,2,c)}},
 gfnest(R,x,y){R(x-2,y+13,20,3,'rgba(0,0,0,.3)');R(x-3,y+4,22,11,'#1a1020');R(x-2,y+5,20,9,'#6a4e30');for(let i=0;i<9;i++)R(x-2+i*2,y+6+(i*5)%7,5,1,i%2?'#a07a4a':'#4a341e');R(x+1,y+4,14,4,'#3a2818');for(const[a,b,c]of[[0,7,'#b03a40'],[10,9,'#4a6ab0'],[5,11,'#d8b050']])R(x+a,y+b,6,1,c);R(x+4,y+3,4,3,'#e8e0d0');R(x+9,y+4,3,2,'#d8ccb8')},
 gfnetz(R,x,y){R(x-3,y+13,22,2,'rgba(0,0,0,.25)');for(const a of[-2,16]){R(x+a,y-6,3,20,'#1a1020');R(x+a+1,y-6,1,19,'#8a6a44')}for(let j=0;j<4;j++)for(let i=0;i<5;i++)if((i*3+j*5)%7){R(x+1+i*3,y-4+j*4,3,1,'#c8bc98');R(x+1+i*3,y-4+j*4,1,4,'#a89a78')}R(x+5,y+8,2,6,'#c8bc98');R(x+11,y+6,1,7,'#a89a78')},
 gfeimer(R,x,y,e){R(x+2,y+13,12,2,'rgba(0,0,0,.3)');R(x+2,y+4,12,10,'#1a1020');R(x+3,y+5,10,8,'#7a8494');R(x+3,y+5,2,8,'#a8b2c2');R(x+3,y+5,10,2,'#3a6a8a');if(!e.leer){const k=Math.round(Math.sin(now/300));R(x+5+k,y+1,6,4,'#1a1020');R(x+6+k,y+2,4,2,'#e06a3a');R(x+4+k,y,2,2,'#e06a3a');R(x+10+k,y,2,2,'#e06a3a');R(x+6+k,y+1,1,1,'#ffffff');R(x+9+k,y+1,1,1,'#ffffff')}},
 // Wölfin im Fangeisen, das Rudel davor
 gfrudel(R,x,y,e){const W=(a,b,c,l)=>{R(x+a,y+b+3,12,6,'#1a1020');R(x+a+1,y+b+4,10,4,c);R(x+a+(l?-3:9),y+b,6,6,'#1a1020');R(x+a+(l?-2:10),y+b+1,4,4,c);R(x+a+(l?-1:12),y+b+2,1,1,'#ffe060');for(const k of[1,4,7,10])R(x+a+k,y+b+8,1,4,'#1a1020')};
  W(2,2,'#a8a4b0',0);R(x+1,y+12,8,4,'#1a1020');for(let i=0;i<4;i++)R(x+1+i*2,y+12,1,2,'#c8ccd8');R(x+2,y+14,6,1,'#7a7c88');if(!e.weg){W(-20,-6,'#6a6470',0);W(22,-5,'#5a5662',1);W(-14,11,'#7a7480',0)}},
 gfgrab(R,x,y,e){R(x-2,y+12,21,4,'#2a2018');R(x-1,y+11,19,4,'#4a3828');for(let i=0;i<5;i++)R(x+i*4,y+10+i%2,3,3,'#5e4832');R(x+4,y-3,9,14,'#1a1020');R(x+5,y-2,7,12,'#7a7684');R(x+5,y-2,2,12,'#9a96a4');R(x+7,y+2,3,1,'#4a4652');R(x+7,y+4,3,1,'#4a4652');if(e.an){R(x+7,y-7,3,4,'#e8dcb0');R(x+8,y-9,1,3,'#c8b890')}},
 gfpfeil(R,x,y){R(x,y+12,17,3,'rgba(0,0,0,.25)');for(const[a,b]of[[1,8],[4,8],[7,8],[10,8],[8,5],[8,11],[11,6],[11,10],[13,8]]){R(x+a-1,y+b-1,4,4,'#1a1020');R(x+a,y+b,2,2,'#a8a4a0');R(x+a,y+b,1,1,'#d8d4cc')}},
 gfast(R,x,y,e){if(e.an){ORT_BILD.gfspur(R,x,y,{art:3});return}hsSchein(x+8,y+8,12,'#e8ffb0',.16);R(x+2,y+9,12,2,'#1a1020');R(x+2,y+9,12,1,'#8a6238');R(x+9,y+4,2,6,'#7a5430');R(x+4,y+5,1,5,'#7a5430');for(const[a,b]of[[3,3],[10,2],[12,4]])R(x+a,y+b,3,2,'#6a8a3a')}
});

/* ---------- Texte ---------- */
szNeu({
 gfTuer:[['','Hinter der Tür hängen Karten, Seile und Stiefel. Kein einziger ausgestopfter Kopf.','Behind the door hang maps, ropes and boots. Not a single stuffed head.'],['','Auf einem Schild steht: „Trophäen kommen auf den Misthaufen. Eure auch.“','A sign reads: “Trophies go on the dung heap. Yours too.”']],
 gfWill:[['Hadwig','Bleibt da stehen. Nicht wegen mir. Ihr steht auf einer Fährte.','Stay right there. Not on my account. You’re standing on a track.'],
  ['Hadwig','Hadwig. Der rechte Arm ist steif, der linke reicht. Ich leite die Fährtengilde.','Hadwig. The right arm’s stiff, the left one will do. I run the Trackers’ Guild.'],
  ['K','Ihr jagt Dämonen?','You hunt demons?',hsBlind],
  ['Hadwig','Ich jage, was Fährten hinterlässt. Krabben, Wyrme, Harpyien. Bei uns hängt kein Zettel ohne Namen. Wer nicht weiß, was er jagt, bleibt zu Hause.','I hunt what leaves tracks. Crabs, wyrms, harpies. We don’t take a notice without a name. If you don’t know what you’re hunting, you stay home.'],
  ['K','Der Orden zahlt gut für Kopfgelder.','The Order pays well for bounties.',hsBlind],
  ['Hadwig','Ja. Fragt Euch mal, warum.','Yes. Ask yourself why.',hsBlind],
  ['Hadwig','Der Orden war vier Mal hier und wollte Spurenleser. Vier Mal waren wir gerade alle draußen.','The Order has been here four times asking for trackers. All four times, we happened to be out.',hsSieht]],
 gfSpaeter:[['Hadwig','Gut. Geht außen herum. Die Fährte ist frisch.','Fine. Walk around it. The track’s fresh.']],
 gfEin:[['','Das Buch der Fährtengilde riecht nach Regen. Zwischen den Seiten liegen gepresste Blätter und eine Feder.','The book of the Trackers’ Guild smells of rain. Pressed leaves and a feather lie between the pages.'],['Hadwig','Schreibt leserlich. Wenn Ihr verloren geht, suchen wir Euch danach.','Write legibly. If you get lost, that’s what we’ll be looking for.']],
 // 1 Drei Spuren
 gf1a:[['Hadwig','Auf dem Grenzweg habe ich drei Fährten markiert. Lest sie. Keine Eile, die laufen nicht weg. Das haben die anderen schon gemacht.','I’ve marked three tracks on the border road. Read them. No hurry, they won’t run off. Whoever made them already did.']],
 gf1s1:[['','Tiefe, doppelte Abdrücke, dicht hintereinander. Der Boden daneben ist aufgewühlt.','Deep double prints, close together. The ground beside them is churned up.']],
 gf1r1:[['','Ein Keiler. Er hat nach Wurzeln gesucht und sich danach an einem Pfosten gekratzt. Der Pfosten steht seitdem schief.','A boar. It was looking for roots, then scratched itself on a post. The post has been crooked ever since.']],
 gf1s2:[['','Vier Zehen, ein Ballen. Die Abdrücke liegen in einer geraden Linie, als wäre das Tier auf einem Seil gelaufen.','Four toes, one pad. The prints lie in a straight line, as if the animal had been walking a rope.']],
 gf1r2:[['','Ein Wolf. Hunde laufen Umwege, Wölfe sparen Kraft.','A wolf. Dogs wander, wolves save their strength.'],['Nox','Wuff.','Woof.',rjHat('wolf')],['','Nox schnuppert und sieht dann sehr stolz aus.','Nox sniffs, and then looks very proud.',rjHat('wolf')]],
 gf1s3:[['','Schwere Schritte, tief an der Ferse. Jemand, der viel trägt. Die Spur kommt vom Weg, bleibt stehen, dreht sich dreimal um und geht weiter.','Heavy steps, deep at the heel. Someone who carries a lot. The trail comes from the road, stops, turns around three times and goes on.']],
 gf1r3:[['','Kael setzt den Fuß daneben. Er passt genau.','Kael sets a foot beside it. It fits exactly.'],['K','Das bin ich.','That’s me.'],['Lyra','Du bist stehen geblieben. Dreimal hast du dich umgedreht.','You stopped. You turned around three times.',rjHat('lyra')],['K','Daran erinnere ich mich nicht.','I don’t remember that.']],
 gf1x:[['','Kael sieht noch einmal hin. Das kann nicht stimmen.','Kael looks again. That can’t be right.']],
 gf1d:[['Hadwig','Keiler, Wolf. Und die dritte?','Boar, wolf. And the third?'],['K','Meine eigene.','My own.'],['Hadwig','Die meisten sagen: ein Bär. Das ist den Leuten lieber.','Most people say it’s a bear. They like that better.'],['Hadwig','Wer die eigene Fährte erkennt, dem kann ich den Rest beibringen.','If you can recognize your own track, I can teach you the rest.']],
 // 2 Federn im Schnee
 gf2a:[['Hadwig','Am Bergpass holen Harpyien den Trägern die Lasten vom Rücken. Letzte Woche einen Sack Zwiebeln. Gestern einen Träger.','Harpies on the mountain pass are snatching loads off the porters’ backs. Last week a sack of onions. Yesterday a porter.'],['Hadwig','Den Träger haben sie wieder abgesetzt. Er redet seitdem leiser.','They put the porter back down. He’s been speaking more quietly ever since.']],
 gf2b:[['','Ein Nest, so groß wie ein Bett. Drei Schatten kreisen darüber und kreischen. Es sind keine Schatten. Es sind Harpyien.','A nest as big as a bed. Three shadows circle above it, shrieking. They aren’t shadows. They’re harpies.']],
 gf2c:[['','Im Nest liegen Zwiebeln, ein Stiefel, neun Schals und ein Stapel Briefe. Die Schals sind ordentlich hineingeflochten.','In the nest are onions, a boot, nine scarves and a stack of letters. The scarves are neatly woven in.'],['','In der Mitte ist eine Kuhle. Vier blaue Eier, noch warm.','There is a hollow in the middle. Four blue eggs, still warm.'],['','Kael nimmt die Briefe und die Zwiebeln. Die Schals bleiben.','Kael takes the letters and the onions. The scarves stay.']],
 gf2d:[['Hadwig','Neun Schals sagt Ihr. Und die habt Ihr dagelassen.','Nine scarves, you say. And you left them there.'],['K','Es waren Eier darin.','There were eggs in it.'],['Hadwig','Gut. Ich schicke den Trägern Pfeifen. Harpyien hassen Pfeifen. Dann brauchen wir die Speere nicht noch mal.','Good. I’ll send the porters whistles. Harpies hate whistles. Then we won’t need the spears again.']],
 // 3 Was die Flut bringt
 gf3a:[['Hadwig','In der Möwenbucht zerschneidet nachts etwas die Netze. Tagsüber finden sie nichts. Die Fischer sagen: Riesenkrabben.','Something’s cutting up the nets at night in Gull Cove. By day they can’t find anything. The fishermen say giant crabs.'],['Hadwig','Krabben fressen keine Netze. Findet heraus, was sie wollen.','Crabs don’t eat nets. Find out what they want.']],
 gf3n:[['','Das Netz ist in Streifen geschnitten. Sauber, von unten nach oben. Die Fische darin sind noch da.','The net has been cut into strips. Cleanly, from the bottom up. The fish in it are still there.'],['K','Sie haben nichts gefressen. Sie haben gesucht.','They didn’t eat anything. They were searching.'],['','Der Sand hebt sich. Sie sind gar nicht weg. Sie sind darunter.','The sand rises. They never left. They’re underneath.']],
 gf3n2:[['','Die letzte Krabbe zieht sich zurück. Sie dreht sich nicht zum Meer. Sie dreht sich zu den Häusern.','The last crab retreats. It doesn’t turn toward the sea. It turns toward the houses.']],
 gf3e:[['','Hinter einer Kiste steht ein Eimer. Darin sitzt eine Krabbe, so groß wie ein Daumen, mit einer Krone aus einer halben Muschel.','Behind a crate stands a bucket. In it sits a crab the size of a thumb, wearing a crown made from half a shell.'],
  ['Fiete','Das ist König Severus! Der gehört mir! Ich füttere ihn mit Käse!','That’s King Severus! He’s mine! I feed him cheese!'],
  ['K','Fiete, ich glaube, seine Mutter sucht ihn.','Fiete, I think his mother is looking for him.'],
  ['Fiete','Wie groß ist die denn?','How big is she?'],
  ['K','Wie ein Ruderboot.','Like a rowboat.'],
  ['Fiete','...Dann hat er bestimmt Heimweh.','...Then he’s probably homesick.'],
  ['','Fiete trägt den Eimer selbst zum Wasser. Er sagt lange nichts. Dann winkt er, und etwas Großes winkt zurück.','Fiete carries the bucket down to the water himself. He says nothing for a long time. Then he waves, and something large waves back.']],
 gf3d:[['Hadwig','Und?','Well?'],['K','Sie wollten ihr Kind zurück.','They wanted their child back.'],['Hadwig','Die meisten Ungeheuer wollen irgendetwas ganz Einfaches. Man muss nur früh genug fragen.','Most monsters want something very simple. You just have to ask early enough.'],['','Sie streicht im Buch das Wort „Plage“ durch und schreibt „Besuch“.','In the book she crosses out the word “plague” and writes “visit”.']],
 // 4 Das falsche Fell
 gf4a:[['Hadwig','In Aurenhall verkauft einer „Schattenfell“ an den Orden. Zwanzig Gold das Stück. Ich kenne jedes Fell von hier bis zum Pass. Das kenne ich nicht.','Someone in Aurenhall is selling “shadow pelt” to the Order. Twenty gold apiece. I know every pelt from here to the pass. I don’t know that one.'],['Hadwig','Seht es Euch an. Und fasst es an. Augen irren sich leichter.','Take a look at it. And touch it. Eyes are easier to fool.']],
 gf4p:[['Pelzhändler','Echtes Schattenfell! Direkt vom Dämon! Der Orden nimmt alles, was ich kriege.','Genuine shadow pelt! Straight from the demon! The Order takes everything I can get.'],
  ['','Das Fell raucht schwarz in Kaels Hand. Aber die Finger spüren Wolle. Und einen Knopf.','The pelt smokes black in Kael’s hand. But the fingers feel wool. And a button.',hsBlind],
  ['K','Dämonen haben Knöpfe?','Demons have buttons?',hsBlind],
  ['','Es ist ein Mantel aus grauer Wolle. Er würde einem Kind von sechs Jahren passen.','It is a coat of gray wool. It would fit a child of six.',hsSieht],
  ['Pelzhändler','Ich verkaufe nur, was am Weg liegt. Wo es herkommt, steht nicht dran.','I only sell what’s lying by the road. It doesn’t say where it comes from.']],
 gf4p1:[['','Der Schreiber des Ordens hört sich alles an. Dann schreibt er: „Hinweis auf weitere Felle. Belohnung für den Händler.“','The Order’s scribe hears Kael out. Then he writes: “Lead on further pelts. Reward for the dealer.”'],['','Am Abend hat der Händler zwei neue Mäntel.','By evening the dealer has two new coats.']],
 gf4p2:[['','Kael legt achtzig Gold auf den Tisch. Der Händler packt den Mantel in Papier, als wäre er etwas Feines.','Kael puts eighty gold on the table. The dealer wraps the coat in paper as if it were something fine.'],['','Im Kragen ist ein Name eingestickt. „Lene.“','A name is stitched into the collar. “Lene.”']],
 gf4p3:[['K','Wo am Weg?','Where by the road?'],['Pelzhändler','Unten am Grenzweg. Nach einer Säuberung liegt da immer was. Mäntel, Schuhe. Die brauchen das ja nicht mehr.','Down on the border road. There’s always something after a cleansing. Coats, shoes. They don’t need them anymore, do they?'],['','Er hört sich selbst zu. Dann hört er auf zu reden.','He hears himself say it. Then he stops talking.'],['Pelzhändler','...Nehmt ihn mit. Bitte. Ich habe auch so eine Kleine.','...Take it. Please. I’ve got a little one like that, too.'],['','Im Kragen ist ein Name eingestickt. „Lene.“','A name is stitched into the collar. “Lene.”']],
 gf4d1:[['Hadwig','Ihr habt es gemeldet. Dem Orden. Dass der Orden Kindermäntel kauft.','You reported it. To the Order. That the Order is buying children’s coats.'],['','Sie sagt es ganz ruhig, als würde sie eine Fährte lesen, die im Kreis läuft.','She says it quite calmly, as if reading a track that runs in a circle.'],['Hadwig','Na gut. Jetzt wisst Ihr wenigstens, wie herum sie laufen.','All right. At least now you know which way they walk.']],
 gf4d2:[['Hadwig','Lene.','Lene.'],['','Sie faltet den Mantel zusammen, sehr klein, mit einer Hand.','She folds up the coat, very small, with one hand.'],['Hadwig','In der Unterstadt fragt seit Wochen eine Frau nach einem grauen Mantel. Nicht nach dem Kind. Das Kind hat sie. Ihm ist nur kalt.','A woman in the Undercity has been asking for weeks about a gray coat. Not about the child. She has the child. The child’s just cold.',()=>!S.flags.auEnde],['Hadwig','Eine Frau, die früher in der Unterstadt gewohnt hat, fragt seit Wochen nach einem grauen Mantel. Nicht nach dem Kind. Das Kind hat sie. Ihm ist nur kalt.','A woman who used to live in the Undercity has been asking for weeks about a gray coat. Not about the child. She has the child. The child’s just cold.',()=>!!S.flags.auEnde]],
 gf4d3:[['Hadwig','Lene. Das Mädchen lebt, Unterstadt, dritte Tür. Es friert.','Lene. The girl’s alive. Undercity, third door. She’s freezing.',()=>!S.flags.auEnde],['Hadwig','Lene. Das Mädchen lebt. Früher Unterstadt, dritte Tür. Jetzt ein Zelt im Wald. Es friert.','Lene. The girl’s alive. It used to be Undercity, third door. Now it’s a tent in the woods. She’s freezing.',()=>!!S.flags.auEnde],['Hadwig','Und der Händler war gerade hier. Er hat elf Mäntel gebracht und eine Liste, wo er sie gefunden hat. Was habt Ihr mit ihm gemacht?','And the dealer was just here. He brought eleven coats and a list of where he found them. What did you do to him?'],['K','Ich habe gefragt.','I asked.']],
 // 5 Das Rudel
 gf5a:[['Hadwig','Im Nebelwald kreist ein Rudel um eine Lichtung. Drei Nächte schon. Die Holzfäller wollen Fallen und Feuer.','In the Mistwood a pack is circling a clearing. Three nights now. The woodcutters want traps and fire.'],['Hadwig','Wölfe, die jagen, bleiben nicht drei Nächte an einem Fleck. Seht nach, worum sie kreisen.','Wolves on the hunt don’t stay in one spot for three nights. Go and see what they’re circling.']],
 gf5r:[['','Vier Wölfe, und sie greifen nicht an. In ihrer Mitte liegt eine Wölfin, den Lauf in einem Fangeisen.','Four wolves, and they don’t attack. In their midst lies a she-wolf, one leg caught in an iron trap.'],['','Auf dem Eisen ist eine kleine Sonne eingeschlagen.','A small sun is stamped into the iron.'],['','Nox geht langsam hin und legt sich neben sie. Niemand knurrt.','Nox walks over slowly and lies down beside her. No one growls.',rjHat('wolf')],['','Im Unterholz knackt es. Jemand kommt, um die Falle zu leeren.','Something snaps in the undergrowth. Someone is coming to empty the trap.']],
 gf5r1:[['','Kael schwenkt einen brennenden Ast. Die Wölfe weichen, einer nach dem anderen. Der letzte sieht sich lange um.','Kael swings a burning branch. The wolves give way, one after another. The last one looks back for a long time.'],['','Das Eisen geht schwer auf. Die Wölfin humpelt davon, in die falsche Richtung. Es ist niemand mehr da, dem sie folgen kann.','The iron opens stiffly. The she-wolf limps away, in the wrong direction. There is no one left for her to follow.']],
 gf5r2:[['','Kael setzt sich zu den Wölfen und wartet.','Kael sits down with the wolves and waits.'],['Wilderer','Was sitzt denn da? He! Das ist unser Fell!','What’s that sitting there? Hey! That’s our pelt!']],
 gf5r3:[['','Das Eisen geht schwer auf. Die Wölfin steht, fällt um und steht noch einmal.','The iron opens stiffly. The she-wolf stands, falls, and stands again.'],['','Das Rudel nimmt sie in die Mitte und geht. Der Größte bleibt kurz stehen. Dann geht auch er.','The pack closes around her and leaves. The largest pauses for a moment. Then it goes, too.']],
 gf5d1:[['Hadwig','Die Lichtung ist leer, sagen die Holzfäller. Sie sind zufrieden.','The clearing’s empty, the woodcutters say. They’re satisfied.'],['Hadwig','Gestern hat jemand eine Wölfin gehört. Allein. Sie ruft jede Nacht aus einer anderen Richtung.','Someone heard a she-wolf yesterday. Alone. She calls from a different direction every night.'],['K','Ich habe die Falle aufgemacht.','I opened the trap.'],['Hadwig','Ja. Das war richtig. Es war nur nicht alles.','Yes. That was right. It just wasn’t everything.']],
 gf5d2:[['Hadwig','Ihr habt Euch dazugesetzt. Zu einem Wolfsrudel. Nachts.','You sat down with them. With a wolf pack. At night.'],['K','Sie haben gewartet. Da habe ich auch gewartet.','They were waiting. So I waited, too.'],['','Hadwig lacht zum ersten Mal. Es klingt eingerostet.','Hadwig laughs for the first time. It sounds rusty.'],['Hadwig','Gerlind hätte Euch gemocht.','Gerlind would have liked you.'],['K','Wer ist Gerlind?','Who’s Gerlind?'],['Hadwig','Vergesst es.','Forget it.']],
 // 6 Unter den Hügeln
 gf6a:[['Hadwig','Bei den Hügelgräbern gräbt sich etwas aus. Von innen nach außen. Gesa hat es pfeifen gehört.','Something’s digging its way out at the barrows. From the inside. Gesa heard it whistling.'],['K','Pfeifen?','Whistling?'],['Hadwig','Ja. Genau deshalb gehe ich nicht selbst.','Yes. That’s exactly why I’m not going myself.']],
 gf6g:[['','Ein kleines Grab am Rand, ohne Namen. Die Erde bewegt sich.','A small grave at the edge, without a name. The earth is moving.'],['','Darunter pfeift der Wind durch etwas Hohles. Dann kommen die Knochen.','Beneath it, the wind whistles through something hollow. Then the bones come.']],
 gf6h:[['','Unter den Knochen liegt ein Dachs, sehr beleidigt. Er hat den Gang gegraben. Kael macht ihm Platz.','Beneath the bones sits a badger, deeply offended. It dug the tunnel. Kael steps aside for it.'],['','In der Erde steckt eine Pfeife aus Horn. Auf der Seite ein Zeichen: drei Federn und ein R.','A horn whistle is stuck in the earth. On its side is a mark: three feathers and an R.'],['','Auf der Rückseite des Steins, wo man es nur im Liegen sieht, hat jemand eingeritzt: „Sie ist gelaufen.“','On the back of the stone, where you can only see it lying down, someone has scratched: “She ran.”']],
 gf6d:[['','Hadwig sieht die Pfeife und setzt sich.','Hadwig sees the whistle and sits down.'],['Hadwig','Die hat sie immer um den Hals getragen. Ein Pfiff hieß: hierher. Zwei hießen: weg da.','She always wore it around her neck. One whistle meant: over here. Two meant: get away.'],['K','Sie ist gelaufen. Wohin?','She ran. Where to?'],['Hadwig','Behaltet die Pfeife noch hier auf dem Tisch. Ich muss erst nachsehen, ob ich mutig bin.','Leave the whistle on the table for now. I have to find out whether I’m brave.']],
 // 7 Die Karte von Kessel
 gf7a:[['Hadwig','In unserem Archiv liegt eine Karte, die nie jemand ausleihen darf. Regel von meiner Vorgängerin. Ich habe nie gefragt, warum.','There’s a map in our archive that no one is ever allowed to borrow. My predecessor’s rule. I never asked why.'],['Hadwig','Heute dürft Ihr. Hinter der Tür, ganz unten, die Rolle mit dem roten Band.','Today you may. Behind the door, at the very bottom, the roll with the red ribbon.']],
 gf7k:[['','Die Karte ist wunderschön gezeichnet. Kessel, und darum herum jeder Schleichweg. Siebzehn Stück, mit feiner Tinte.','The map is beautifully drawn. Kessel, and around it every hidden path. Seventeen of them, in fine ink.'],['','Am Ende jedes Weges ist ein kleines Kreuz. Hier kann man warten.','At the end of every path is a small cross. A place where one could wait.'],['','Daneben ein Freibrief der Krone, aus dem Jahr 782. Und sieben Unterschriften. Die achte ist ausgekratzt, so gründlich, dass man das R noch fühlt.','Beside it, a charter from the Crown, from the year 782. And seven signatures. The eighth is scratched out, so thoroughly that you can still feel the R.'],['K','Wer aus Kessel weglief, lief dorthin, wo jemand stand.','Whoever ran from Kessel ran to where someone was standing.'],['','Eine Stelle hat jemand hastig übermalt: der achtzehnte Weg.','In one spot, someone has hastily painted something over: the eighteenth path.']],
 gf7p:[['','Der übermalte Weg ist kaum noch zu sehen. Am Rand liegt ein Pfeil aus Steinen, von Moos überwachsen.','The painted-over path can barely be made out. At its edge lies an arrow of stones, overgrown with moss.'],['','Er zeigt weg von Kessel. Daneben sind drei Federn in die Rinde geritzt.','It points away from Kessel. Beside it, three feathers are carved into the bark.'],['Brann','Diesen Weg kenne ich. Als ich aus dem Brunnen raus war, hat mich jemand hier entlanggetragen. Eine Frau. Sie hat die ganze Zeit gepfiffen, damit ich nicht einschlafe.','I know this path. After I got out of the well, someone carried me along here. A woman. She whistled the whole time so that I wouldn’t fall asleep.',rjHat('brann')],['K','Einen Weg hat sie nicht eingezeichnet.','There was one path she didn’t draw.']],
 gf7d:[['Hadwig','Siebzehn Wege. Ich habe die Karte als Kind bewundert. Ich dachte, so schön möchte ich auch mal zeichnen.','Seventeen paths. I admired that map as a child. I thought: someday I want to draw that beautifully.'],['K','Es gab achtzehn. Gerlind hat einen verschwiegen. Dann ist sie losgelaufen.','There were eighteen. Gerlind kept one secret. Then she ran.'],['Hadwig','Man hat uns gesagt, sie ist eine Verräterin.','They told us she was a traitor.'],['','Sie sieht auf ihren steifen Arm, als wäre er daran schuld.','She looks at her stiff arm as if it were to blame.'],['Hadwig','War sie auch. Nur nicht an uns. Ihr Name kommt zurück, aber den schreibt, wer sein Meisterstück hat.','And she was. Just not of us. Her name goes back in, but it’s written by whoever finishes a masterpiece.']],
 // 8 Meisterstück: Die falsche Fährte
 gfWarte:[['Hadwig','Für das Meisterstück ist es zu früh. Ein Meister unterschreibt mit offenen Augen.','It’s too soon for the masterpiece. A master signs with open eyes.'],['','Dabei sieht sie auf das Siegel.','She is looking at the seal as she says it.',hsBlind]],
 gf8a:[['Hadwig','Das Ding ist weg. Dann seht Ihr jetzt, was ich sehe.','That thing’s gone. Then you can see what I see now.'],['Hadwig','Der Orden sucht dreißig Leute, die gestern durch den Nebelwald sind. Er hat Spurenleser bezahlt. Nicht uns. Schlechte.','The Order is after thirty people who went through the Mistwood yesterday. It hired trackers. Not us. Bad ones.'],['Hadwig','Legt ihnen eine Fährte, die ins Leere führt. Zwei Stellen im Wald, eine am Pass. So, dass ein schlechter Leser stolz auf sich ist.','Lay them a trail that leads nowhere. Two spots in the forest, one on the pass. The kind that makes a bad reader feel proud.'],['Hadwig','Und dann wartet am Ende. Irgendjemand muss ihnen ja sagen, dass sie falsch sind.','And then wait at the end. After all, someone has to tell them they’re wrong.']],
 gf8l1:[['','Hier sind die dreißig nach Osten abgebogen. Die echte Spur ist deutlich: kleine Füße, große Füße, ein Handkarren.','Here the thirty turned east. The real trail is plain: small feet, large feet, a handcart.']],
 gf8l1r:[['','Kael fegt die echte Spur mit einem Zweig weg und tritt daneben eine neue, nach Norden. Ein Karren braucht zwei Rillen. Kael zieht zwei Stöcke.','Kael sweeps away the real trail with a branch and treads a new one beside it, heading north. A cart needs two grooves. Kael drags two sticks.']],
 gf8l1x:[['','Kael tritt einmal zurück und sieht hin. Das würde nicht einmal ein schlechter Leser glauben.','Kael steps back and takes a look. Not even a bad reader would believe that.']],
 gf8l2:[['','Eine Weggabelung. Wer müde ist, stützt sich hier an den Baum.','A fork in the path. Anyone tired would lean on this tree.']],
 gf8l2r:[['','Kael knickt einen Ast auf Kinderhöhe und hängt einen Wollfaden daran. Er zeigt den Hang hinauf, zum Pass.','Kael snaps a branch at the height of a child and hangs a thread of wool on it. It points up the slope, toward the pass.']],
 gf8l3:[['','Der Schnee am Pass ist frisch. Hier sieht man alles.','The snow on the pass is fresh. Everything shows here.']],
 gf8l3r:[['','Kael geht rückwärts in den eigenen Spuren zurück. Sechsmal. Am Ende führen dreißig Paar Füße in den Schnee hinaus und hören einfach auf.','Kael walks backward in the same footprints. Six times. In the end, thirty pairs of feet lead out into the snow and simply stop.']],
 gf8k:[['Inquisitor','Sie waren hier. Dreißig Leute. Und dann ... fliegen sie?','They were here. Thirty people. And then ... they fly?'],['K','Sie sind woanders abgebogen. Schon gestern.','They turned off somewhere else. Yesterday.'],['Inquisitor','Diese Fährte ist falsch.','This trail is false.'],['K','Nein. Sie führt genau zu mir.','No. It leads exactly to me.']],
 gf8n:[['','Der letzte Spurenleser wirft sein Buch in den Schnee und geht nach Hause. Er sagt, er wollte sowieso Bäcker werden.','The last tracker throws his book into the snow and goes home. He says he always wanted to be a baker anyway.']],
 gf8d:[['Hadwig','Dreißig Leute sind über die Grenze. Einer hat ein Bild von einem Vogel dagelassen. Ich hänge es auf, wo andere ihre Trophäen haben.','Thirty people are across the border. One of them left a drawing of a bird. I’ll hang it where others keep their trophies.'],['','Sie schlägt das Buch auf. An der ausgekratzten Stelle liegt eine Feder.','She opens the book. A feather lies on the scratched-out spot.'],['','Kael schreibt: Gerlind.','Kael writes: Gerlind.']],
 gfJa:[['Hadwig','Und jetzt Ihr. Darunter ist Platz.','And now you. There’s room below.'],['Hadwig','Die Pfeife gehört Euch. Ein Pfiff heißt: hierher.','The whistle is yours. One whistle means: over here.']],
 gfNein:[['Hadwig','Gut. Man wird nur einmal {Meister|Meisterin}, in einer Gilde. Geht erst eine Runde.','Fine. You only become a master once, in one guild. Walk it off first.']],
 gfRede1:[['Hadwig','Der Arm? Ein Bär. Er hatte recht, ich stand vor seiner Höhle.','The arm? A bear. It was in the right, I was standing in front of its den.']],
 gfRede2:[['Hadwig','Wenn Ihr im Wald ein Knacken hört: Das ist ein Reh. Wenn Ihr nichts hört, lauft.','If you hear a twig snap in the forest, that’s a deer. If you hear nothing, run.']],
 gfRede3:[['Hadwig','Barthel von drüben zählt meine Stiefel. Es sind zwei. Er war sich nicht sicher.','Barthel from across the way counts my boots. There are two. He wasn’t sure.']],
 gfArchiv:[['','Karten vom ganzen Land. Die Rolle mit dem roten Band liegt jetzt oben, offen, für jeden.','Maps of the whole country. The roll with the red ribbon now lies on top, open, for anyone to see.',()=>gwM('faehrte',7)===3],['','Karten vom ganzen Land. Ganz unten liegt eine Rolle mit einem roten Band.','Maps of the whole country. At the very bottom lies a roll with a red ribbon.',()=>gwM('faehrte',7)!==3]]
});

/* ---------- Die Gilde ---------- */
const gfM=n=>gwM('faehrte',n);
const GF_ZIEL={
  neu:['Fährtengilde: Hadwig steht vor ihrer Tür im Gildenhof.','Trackers’ Guild: Hadwig is outside her door in the Guild Yard.'],
  melden:['Fährtengilde: Melde dich bei Hadwig im Gildenhof.','Trackers’ Guild: Report to Hadwig in the Guild Yard.'],
  auftrag:['Fährtengilde: Hadwig hat einen neuen Auftrag.','Trackers’ Guild: Hadwig has a new job for you.'],
  1:['Fährtengilde: Lies die drei Fährten auf dem Grenzweg.','Trackers’ Guild: Read the three tracks on the border road.'],
  2:['Fährtengilde: Such das Nest der Harpyien auf dem Bergpass.','Trackers’ Guild: Find the harpies’ nest on the mountain pass.'],
  3:['Fährtengilde: Sieh dir das zerschnittene Netz in der Möwenbucht an.','Trackers’ Guild: Examine the slashed net in Gull Cove.'],
  '3b':['Fährtengilde: Die Krabben wollten zu den Häusern der Möwenbucht. Sieh dort nach.','Trackers’ Guild: The crabs were heading for the houses in Gull Cove. Look around there.'],
  4:['Fährtengilde: Sieh dir das „Schattenfell“ des Händlers in Aurenhall an.','Trackers’ Guild: Take a look at the dealer’s “shadow pelt” in Aurenhall.'],
  5:['Fährtengilde: Finde heraus, was das Rudel im Nebelwald bewacht.','Trackers’ Guild: Find out what the pack in the Mistwood is guarding.'],
  6:['Fährtengilde: Bei den Hügelgräbern gräbt sich etwas aus. Sieh nach.','Trackers’ Guild: Something is digging its way out at the barrows. Take a look.'],
  7:['Fährtengilde: Lies die Karte mit dem roten Band hinter Hadwigs Tür.','Trackers’ Guild: Read the map with the red ribbon behind Hadwig’s door.'],
  '7b':['Fährtengilde: Such den übermalten Weg, im Süden des Grenzwegs.','Trackers’ Guild: Find the painted-over path in the south of the border road.'],
  8:['Fährtengilde: Leg im Nebelwald und auf dem Bergpass eine falsche Fährte.','Trackers’ Guild: Lay a false trail in the Mistwood and on the mountain pass.'],
  '8b':['Fährtengilde: Warte am Ende der falschen Fährte auf dem Bergpass.','Trackers’ Guild: Wait at the end of the false trail on the mountain pass.']};
const gfZ=(k,map,id)=>gwZ(GF_ZIEL[k][0],map,id);
gwNeu('faehrte',{n:'Fährtengilde',en:'Trackers’ Guild',chef:'Hadwig',stueck:'gerlindspfeife',tracht:'Pirschtracht kaufen',
  leit:['Leitsatz: Kein Zettel ohne Namen.','Motto: No notice without a name.'],
  v:[['Ab Geselle: Schwächen echter Ungeheuer sind sofort sichtbar, Pirschtracht.','From Journeyman: the weaknesses of real monsters are visible at once, stalker’s garb.'],['Ab Altgeselle: mehr Material aus Kämpfen, Wirkung der Pirschtracht.','From Senior Journeyman: more materials from battles, stalker’s garb effect.'],['Als Meister: Gerlinds Pfeife, goldener Saum.','As a master: Gerlind’s Whistle, a golden hem.']],
  m:[null,['Drei Spuren','Three Tracks'],['Federn im Schnee','Feathers in the Snow'],['Was die Flut bringt','What the Tide Brings'],['Das falsche Fell','The False Pelt'],['Das Rudel','The Pack'],['Unter den Hügeln','Beneath the Barrows'],['Die Karte von Kessel','The Map of Kessel'],['Meisterstück: Die falsche Fährte','Masterpiece: The False Trail']],
  ziele:Object.values(GF_ZIEL),reden:['gfRede1','gfRede2','gfRede3'],
  neu:()=>gfZ('neu','gildenhof','gfhadwig'),melden:gfZ('melden','gildenhof','gfhadwig'),auftrag:gfZ('auftrag','gildenhof','gfhadwig'),
  ziel:n=>{const f=geFl(),k=[1,2,3].find(i=>!f['gf_sp'+i])||3,l=[1,2,3].find(i=>!f['gf_l'+i]);
    return n===1?gfZ(1,'feld','gfspur'+k):n===2?gfZ(2,'pass','gfnest'):n===3?(f.gf_s3?gfZ('3b','bucht','gfeimer'):gfZ(3,'bucht','gfnetz')):n===4?gfZ(4,'stadt','gfpelz'):n===5?gfZ(5,'wald','gfrudel'):n===6?gfZ(6,'grab','gfgrab'):n===7?(f.gf_s7?gfZ('7b','feld','gfpfeil'):gfZ(7,'gildenhof','getuerf')):l?gfZ(8,l===3?'pass':'wald','gfast'+l):gfZ('8b','pass','gfende')},
  ab:{4:()=>sz('gf4d'+(geFl().gf_fell||3)),5:()=>sz('gf5d'+(geFl().gf_rudel||1))},
  tuer:async()=>{const f=S.flags;if(gfM(7)===1&&!f.gf_s7){await sz('gf7k');f.gf_s7=1;return save()}return sz(f.gf_ein?'gfArchiv':'gfTuer')}
});

/* ---------- Schauplätze ---------- */
const GF_SPUR=[null,{x:10,y:10,r:0,o:['Ein Keiler','Ein Pferd','Ein Ritter']},{x:19,y:12,r:1,o:['Ein Fuchs','Ein Wolf','Ein Hund']},{x:6,y:15,r:2,o:['Ein Bär','Ein Wegelagerer','Meine eigenen Stiefel']}];
async function gfSpur(n){
  const z=GF_SPUR[n];await sz('gf1s'+n);
  while(true){const r=await ask('Wer ist hier gelaufen?',z.o);if(r<0)return;if(r===z.r)break;await sz('gf1x')}
  await sz('gf1r'+n);S.flags['gf_sp'+n]=1;sfx('ok');if([1,2,3].every(i=>S.flags['gf_sp'+i]))gwFertig('faehrte',1);else save()}
const GF_LEER=[null,
  {m:'wald',x:12,y:8,r:1,f:'Wie legt Kael die Spur?',o:['Ein einzelner tiefer Abdruck nach Norden','Echte Spur verwischen, viele Füße und zwei Rillen nach Norden','Ein Schild mit einem Pfeil']},
  {m:'wald',x:11,y:14,r:0,f:'Was lässt Kael hier zurück?',o:['Einen geknickten Ast auf Kinderhöhe, mit Wollfaden','Einen Ritterhandschuh','Einen gefällten Baum']},
  {m:'pass',x:17,y:14,r:2,f:'Wie endet die Fährte im Schnee?',o:['Mit einem Feuer, das man weit sieht','Gar nicht, Kael lässt den Schnee unberührt','Rückwärts in den eigenen Spuren zurückgehen']}];
async function gfLegen(n){
  const z=GF_LEER[n];await sz('gf8l'+n);
  while(true){const r=await ask(z.f,z.o);if(r<0)return;if(r===z.r)break;await sz('gf8l1x')}
  await sz('gf8l'+n+'r');S.flags['gf_l'+n]=1;sfx('ok');save()}
async function gfPelz(){
  const f=S.flags;await sz('gf4p');let w=0;
  while(!w){const r=await ask('Was macht Kael mit dem Fell?',['Dem Orden melden','Abkaufen (80 Gold)','Fragen, wo am Weg es lag']);if(r===1&&S.gold<80){await Nar('So viel Gold hat Kael nicht dabei.');continue}if(r>=0)w=r+1}
  if(w===2)S.gold-=80;f.gf_fell=w;await sz('gf4p'+w);gwFertig('faehrte',4)}
async function gfRudel(){
  await sz('gf5r');const r=await ask('Schritte kommen näher.',['Das Rudel vertreiben und die Falle öffnen','Mit den Wölfen warten']);if(r<0)return;
  if(r===0)await sz('gf5r1');else{await sz('gf5r2');if(await battle(['bandit','raeuber','banditin'],{intro:'Wilderer kommen aus dem Unterholz!'})!=='win')return;await sz('gf5r3')}
  S.flags.gf_rudel=r+1;gwFertig('faehrte',5)}
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!S||S.tt||S.rb||S.auR)return a;const m=S.map,f=S.flags,e=(id,x,y,o)=>{if(!(S.x===x&&S.y===y&&!busy))a.push({id,x,y,...o})};
  if(m==='gildenhof'&&gOffen())e('gfhadwig',8,5,{look:'gfhadwig',talk:()=>gwChef('faehrte')});
  if(m==='feld'){if(gfM(1)===1)for(const n of[1,2,3])if(!f['gf_sp'+n])e('gfspur'+n,GF_SPUR[n].x,GF_SPUR[n].y,{prop:'gfspur',art:n,talk:()=>gfSpur(n)});
    if(gfM(7)===1&&f.gf_s7||gfM(7)>1)e('gfpfeil',10,17,{prop:'gfpfeil',talk:gfM(7)===1?async()=>{await sz('gf7p');gwFertig('faehrte',7)}:()=>Nar('Ein Pfeil aus Steinen. Er zeigt weg von Kessel.')})}
  if(m==='pass'){if(gfM(2)>=1)e('gfnest',13,14,{prop:'gfnest',talk:gfM(2)>1?()=>Nar('Das Nest. Aus den blauen Eiern sind vier sehr laute Schnäbel geworden.'):async()=>{await sz('gf2b');if(await battle(['harpyie','harpyie','harpyie'],{intro:'Die Harpyien stoßen herab!'})!=='win')return;await sz('gf2c');gwFertig('faehrte',2)}});
    if(gfM(8)===1&&f.gf_l1&&f.gf_l2&&f.gf_l3)e('gfende',19,14,{prop:'gfpfeil',talk:async()=>{
      if(await ask('Hier endet die falsche Fährte.',['Auf die Jäger warten','Später'])!==0)return;await sz('gf8k');if(await battle(['ritter','inquis','ritter'],{intro:'Die Jäger haben ihre Beute gefunden!'})!=='win')return;await sz('gf8n');gwFertig('faehrte',8)}})}
  if(m==='bucht'&&gfM(3)===1){if(!f.gf_s3)e('gfnetz',16,9,{prop:'gfnetz',talk:async()=>{await sz('gf3n');if(await battle(['krabbe','krabbe','krabbe'],{intro:'Der Sand bricht auf!'})!=='win')return;await sz('gf3n2');f.gf_s3=1;save()}});
    else e('gfeimer',10,15,{prop:'gfeimer',talk:async()=>{await sz('gf3e');f.gf_s3=2;gwFertig('faehrte',3)}})}
  if(m==='stadt'&&gfM(4)===1)e('gfpelz',21,7,{look:'gfpelz',talk:gfPelz});
  if(m==='wald'&&gfM(5)===1)e('gfrudel',8,10,{prop:'gfrudel',talk:gfRudel});
  if(m==='grab'&&gfM(6)>=1)e('gfgrab',6,13,{prop:'gfgrab',an:gfM(6)>1?1:0,talk:gfM(6)>1?()=>Nar(gfM(8)===3?'Auf dem Stein steht jetzt vorn: „Gerlind. Sie ist gelaufen.“':'„Sie ist gelaufen.“ Der Dachs hat den Eingang neu gegraben, ein Stück weiter links.'):async()=>{await sz('gf6g');if(await battle(['skelett','golem','skelett'],{intro:'Die Knochen steigen aus der Erde!'})!=='win')return;await sz('gf6h');gwFertig('faehrte',6)}});
  if(gfM(8)===1)for(const n of[1,2,3])if(m===GF_LEER[n].m&&!f['gf_l'+n])e('gfast'+n,GF_LEER[n].x,GF_LEER[n].y,{prop:'gfast',talk:()=>gfLegen(n)});
  return a}}
Object.assign(I18N_D,{
 'Wer ist hier gelaufen?':'Who walked here?','Ein Keiler':'A boar','Ein Pferd':'A horse','Ein Ritter':'A knight','Ein Fuchs':'A fox','Ein Wolf':'A wolf','Ein Hund':'A dog','Ein Bär':'A bear','Ein Wegelagerer':'A highwayman','Meine eigenen Stiefel':'My own boots',
 'Wie legt Kael die Spur?':'How does Kael lay the trail?','Ein einzelner tiefer Abdruck nach Norden':'A single deep print heading north','Echte Spur verwischen, viele Füße und zwei Rillen nach Norden':'Sweep away the real trail, many feet and two grooves heading north','Ein Schild mit einem Pfeil':'A sign with an arrow',
 'Was lässt Kael hier zurück?':'What does Kael leave behind here?','Einen geknickten Ast auf Kinderhöhe, mit Wollfaden':'A snapped branch at child height, with a thread of wool','Einen Ritterhandschuh':'A knight’s gauntlet','Einen gefällten Baum':'A felled tree',
 'Wie endet die Fährte im Schnee?':'How does the trail end in the snow?','Mit einem Feuer, das man weit sieht':'With a fire visible from afar','Gar nicht, Kael lässt den Schnee unberührt':'Not at all, Kael leaves the snow untouched','Rückwärts in den eigenen Spuren zurückgehen':'Walk backward in the same footprints',
 'Was macht Kael mit dem Fell?':'What does Kael do about the pelt?','Dem Orden melden':'Report it to the Order','Abkaufen (80 Gold)':'Buy it (80 gold)','Fragen, wo am Weg es lag':'Ask where by the road it lay',
 'Schritte kommen näher.':'Footsteps are coming closer.','Das Rudel vertreiben und die Falle öffnen':'Drive off the pack and open the trap','Mit den Wölfen warten':'Wait with the wolves','Wilderer kommen aus dem Unterholz!':'Poachers emerge from the undergrowth!',
 'Die Harpyien stoßen herab!':'The harpies swoop down!','Der Sand bricht auf!':'The sand breaks open!','Die Knochen steigen aus der Erde!':'The bones rise from the earth!','Die Jäger haben ihre Beute gefunden!':'The hunters have found their prey!',
 'Hier endet die falsche Fährte.':'The false trail ends here.','Auf die Jäger warten':'Wait for the hunters','Pirschtracht kaufen':'Buy stalker’s garb',
 'Ein Pfeil aus Steinen. Er zeigt weg von Kessel.':'An arrow of stones. It points away from Kessel.','Das Nest. Aus den blauen Eiern sind vier sehr laute Schnäbel geworden.':'The nest. The blue eggs have become four very loud beaks.',
 'Auf dem Stein steht jetzt vorn: „Gerlind. Sie ist gelaufen.“':'The front of the stone now reads: “Gerlind. She ran.”','„Sie ist gelaufen.“ Der Dachs hat den Eingang neu gegraben, ein Stück weiter links.':'“She ran.” The badger has dug a new entrance, a little farther to the left.'});

/* ---------- Tagebuch ---------- */
TB.push({k:'gildef',w:f=>f.gf_m1===3,n:'Drei Spuren',t:[
  'Eine Jägerin hat mich meine eigene Fährte lesen lassen. Ich bin an einer Stelle dreimal umgekehrt. Sicher hatte ich etwas verloren.',
  'Ich bin stehen geblieben und habe mich umgedreht, dreimal. Ich weiß nichts davon. Der Boden weiß es.',
  'Hadwig sagt, wer die eigene Fährte erkennt, kann alles lesen. Ich übe noch.',
  'Man kann ablesen, wo jemand gezögert hat. Bei mir war es öfter, als ich dachte.'],r:'Ich habe mich umgedreht, weil jemand gesungen hat.'},
 {k:'gildef7',w:f=>f.gf_m7===3,n:'Der achtzehnte Weg',t:[
  'Es gibt eine Karte von Kessel mit siebzehn Wegen. Gute Arbeit. Der Orden braucht gute Karten.',
  'Siebzehn Wege, und an jedem Ende ein Kreuz. Den achtzehnten hat eine Frau nicht eingezeichnet.',
  'Sie hat einen Weg verschwiegen und ist ihn selbst gelaufen. Nachts, mit einem Kind auf dem Rücken.',
  'Gerlind hat eine Lücke in eine Karte gelassen. Durch diese Lücke ist jemand entkommen.'],r:'Sie hieß Gerlind. Ein Pfiff heißt: hierher.'});
Object.assign(I18N_D,{'Der achtzehnte Weg':'The Eighteenth Path',
 'Eine Jägerin hat mich meine eigene Fährte lesen lassen. Ich bin an einer Stelle dreimal umgekehrt. Sicher hatte ich etwas verloren.':'A huntress had me read my own track. In one place I turned around three times. I must have lost something.',
 'Ich bin stehen geblieben und habe mich umgedreht, dreimal. Ich weiß nichts davon. Der Boden weiß es.':'I stopped and turned around, three times. I know nothing about it. The ground does.',
 'Hadwig sagt, wer die eigene Fährte erkennt, kann alles lesen. Ich übe noch.':'Hadwig says that if you can recognize your own track, you can read anything. I’m still practicing.',
 'Man kann ablesen, wo jemand gezögert hat. Bei mir war es öfter, als ich dachte.':'You can tell where someone hesitated. With me it was more often than I thought.','Ich habe mich umgedreht, weil jemand gesungen hat.':'I turned around because someone was singing.',
 'Es gibt eine Karte von Kessel mit siebzehn Wegen. Gute Arbeit. Der Orden braucht gute Karten.':'There is a map of Kessel with seventeen paths. Good work. The Order needs good maps.',
 'Siebzehn Wege, und an jedem Ende ein Kreuz. Den achtzehnten hat eine Frau nicht eingezeichnet.':'Seventeen paths, and a cross at the end of each. One woman didn’t draw the eighteenth.',
 'Sie hat einen Weg verschwiegen und ist ihn selbst gelaufen. Nachts, mit einem Kind auf dem Rücken.':'She kept one path secret and ran it herself. At night, with a child on her back.',
 'Gerlind hat eine Lücke in eine Karte gelassen. Durch diese Lücke ist jemand entkommen.':'Gerlind left a gap in a map. Someone escaped through that gap.','Sie hieß Gerlind. Ein Pfiff heißt: hierher.':'Her name was Gerlind. One whistle means: over here.'});
