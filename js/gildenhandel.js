// Sunseal · Die Handelsgilde: Barthel, der Wagen hinter Kael und die acht Missionen der Fuhrleute
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gildenfaehrte.js).
/* Die Handelsgilde bringt Waren und manchmal Menschen über Grenzweg, Pass und Moor. 782 fuhr sie elf Wagen Reisig und Pech nach Kessel,
   im Buch steht „Winterholz“. Zehn kamen an. Gesche spannte ihre Pferde aus und ließ den elften Wagen stehen.
   S.flags (Vorsilbe gl, Ränge und Missionen siehe gildenwerk.js):
     gl_fass  1 hineingesehen, 2 nicht; gl_fassS 1 Barthel weiß es von Kael, 2 Kael hat es verschwiegen
     gl_salz  1 Frachtbrief geändert, 2 gemeldet, 3 nichts gesagt; gl_stuhl 1 abgeliefert, 2 aufgehoben
     gl_n     Überfälle in Mission 6, gl_nz Kael ist losgefahren; gl_s7 Frachtbuch gelesen
     gl_s8    1 leer am Posten vorbei, 2 beladen */

/* ---------- Leute und Dinge ---------- */
Object.assign(LK,{
  glbarthel:{hair:'#c8a878',hs:'bald',beard:'#c8a878',skin:'#e8b890',a:{t:'tunic',c:'#3e587c',trim:'#c8983a'},legs:'#3a3a4a'},
  glkaethe:{hair:'#d8b060',hs:'braid',fem:1,skin:'#e0a880',a:{t:'leder',c:'#6a5038',trim:'#c8983a'},h:{t:'hut',c:'#5a4028'},legs:'#3a3028'}
});
Object.assign(NF,{
  glbarthel:{f:'glatze',bart:'schnauz',auge:'rund',iris:'#5a7aa0',breit:1,alt:1,schuerze:'#5a4a38'},
  glkaethe:{f:'kranzzopf',auge:'klar',iris:'#6a5a3a',freck:1}
});
for(const id of['glbarthel','glkaethe'])nfAnmelden(id);
Object.assign(PORT,{Barthel:'glbarthel',Käthe:'glkaethe',Straßenposten:'ritter'});I18N_D.Straßenposten='Road Guard';
Object.assign(ORT_BILD,{
 // Planwagen mit Pferd; e.f: 1 nach rechts, -1 nach links; e.leer ohne Ladung
 glwagen(R0,x,y,e){const f=e.f||1,R=(a,b,w,h,c)=>f>0?R0(x+a,y+b,w,h,c):R0(x+16-a-w,y+b,w,h,c),u=e.rollt?Math.floor(now/110)%4:0;
  R(-22,13,56,3,'rgba(0,0,0,.28)');
  R(-20,-8,28,17,'#1a1020');R(-19,-7,26,9,e.leer?'#cfc4ac':'#e8dcc0');R(-19,-7,26,2,'#fff8e4');for(const a of[-12,-4,3])R(a,-7,1,9,'#b8a888');R(-19,2,26,6,'#8a5c34');R(-19,2,26,1,'#b88650');R(-15,3,4,4,'#c8983a');
  if(!e.leer){R(-20,-11,10,4,'#1a1020');R(-19,-10,8,3,'#a87848')}
  for(const a of[-17,-1]){R(a,6,9,9,'#1a1020');R(a+1,7,7,7,'#7a5030');R(a+3,9,3,3,'#1a1020');if(u%2){R(a+4,7,1,7,'#d0a060')}else R(a+1,10,7,1,'#d0a060')}
  R(8,5,6,1,'#4a3020');
  R(13,-3,15,9,'#1a1020');R(14,-2,13,7,'#9a6a40');R(14,-2,13,2,'#c08a58');R(25,-9,8,9,'#1a1020');R(26,-8,6,7,'#9a6a40');R(24,-9,3,8,'#4a2e1c');R(30,-6,1,1,'#1a1020');R(11,-2,3,7,'#4a2e1c');
  for(const[a,k]of[[14,0],[17,1],[22,1],[25,0]]){const h=u&&(u+k)%2?-1:0;R(a,5,3,10+h,'#1a1020');R(a+1,5,1,9+h,'#7a5030')}},
 // Wagen über dem Abgrund
 glbruch(R,x,y){R(x-6,y+8,34,8,'#2a2a38');R(x-6,y+8,34,1,'#6a6a7a');for(let i=0;i<5;i++)R(x-4+i*7,y+10+i%3,3,5,'#1a1a26');R(x-6,y-6,28,14,'#1a1020');R(x-5,y-5,26,7,'#e8dcc0');R(x-5,y+2,26,5,'#8a5c34');R(x-5,y+2,26,1,'#b88650');R(x+18,y+3,9,9,'#1a1020');R(x+19,y+4,7,7,'#7a5030');R(x-14,y+8,10,4,'#1a1020');R(x-13,y+9,8,2,'#7a5030')},
 // Alter Wagen im Gebüsch, halb zugewachsen
 glwrack(R,x,y){R(x-4,y+13,42,3,'rgba(0,0,0,.3)');R(x-2,y+1,36,11,'#1a1020');R(x-1,y+2,34,9,'#5e5044');for(let i=0;i<5;i++)R(x+i*7,y+2,1,9,'#3e342c');R(x-1,y+2,34,1,'#8a7a68');for(let i=0;i<12;i++){R(x+1+i*3-i%2,y-3-(i*5)%4,2,6,'#1a1020');R(x+1+i*3-i%2,y-3-(i*5)%4,1,6,i%3?'#6a4a30':'#8a6a48')}for(const a of[2,24]){R(x+a,y+7,8,8,'#1a1020');R(x+a+1,y+8,6,6,'#4e4036')}for(const[a,b]of[[-3,8],[5,11],[14,9],[28,10],[33,6]]){R(x+a,y+b,6,4,'#3e6a34');R(x+a+1,y+b,3,2,'#5e8a44')}},
 glfass(R,x,y,e){for(let i=0;i<(e.n||3);i++){const X=x+[0,9,4][i],Y=y+[4,5,-3][i];R(X-1,Y-1,10,11,'#1a1020');R(X,Y,8,9,'#8a5a30');R(X,Y,2,9,'#b8804a');R(X,Y+2,8,1,'#5a5a66');R(X,Y+6,8,1,'#5a5a66')}},
 glsack(R,x,y){for(const[a,b]of[[-2,4],[8,5],[3,-2]]){R(x+a-1,y+b-1,11,10,'#1a1020');R(x+a,y+b,9,8,'#d8d0c0');R(x+a,y+b,9,2,'#f8f4ea');R(x+a+3,y+b+3,3,2,'#8a9ab0')}},
 glstuhl(R,x,y){for(const a of[-3,8]){R(x+a,y-4,9,19,'#1a1020');R(x+a+1,y-3,7,8,'#a87040');R(x+a+2,y-2,5,1,'#5a3418');R(x+a+2,y,4,1,'#5a3418');R(x+a+1,y+6,7,3,'#c08850');for(const b of[1,6])R(x+a+b,y+9,2,5,'#8a5a30')}},
 // Straßenposten: Schlagbaum
 glschranke(R,x,y){R(x+1,y-4,6,20,'#1a1020');R(x+2,y-3,4,18,'#6a5a4a');for(let i=0;i<8;i++)R(x+6+i*5,y-1,5,4,'#1a1020');for(let i=0;i<8;i++)R(x+6+i*5,y,5,2,i%2?'#e8e0d0':'#b83a30');R(x+2,y-7,4,4,'#f0c040')}
});

/* ---------- Texte ---------- */
const glF=()=>geFl(),glSig=()=>!!glF().hdF1;
szNeu({
 glTuer:[['','Hinter der Tür stapeln sich Kisten bis unter das Dach. An jeder hängt ein Zettel, und an jedem Zettel hängt ein Zettel: „geprüft“.','Behind the door, crates are stacked to the rafters. A label hangs from each one, and from each label hangs another: “checked”.']],
 glWill:[['Barthel','Vierhundertzwölf. Nicht reden. Vierhundertdreizehn. ...Jetzt habt Ihr geatmet, jetzt muss ich von vorn anfangen.','Four hundred and twelve. Don’t talk. Four hundred and thirteen. ...Now you’ve breathed, now I have to start over.'],
  ['Barthel','Barthel, Handelsgilde. Wir bringen Sachen von hier nach da. Klingt einfach. Ist es auch, wenn man weiß, was drauf ist.','Barthel, Merchants’ Guild. We take things from here to there. Sounds simple. It is, too, if you know what’s on the wagon.'],
  ['K','Und wenn man es nicht weiß?','And if you don’t?'],
  ['Barthel','Dann steht es im Frachtbrief. Was drauf ist, steht im Frachtbrief. Den Satz hat mein Großvater über die Tür geschrieben. Zweimal.','Then it’s on the bill of freight. What’s on the wagon is on the bill. My grandfather wrote that over the door. Twice.']],
 glSpaeter:[['Barthel','Kein Problem. Eins. Zwei. Drei ...','No problem. One. Two. Three ...']],
 glEin:[['','Das Buch der Handelsgilde hat Spalten. Name, Tag, Uhrzeit, Schuhgröße.','The book of the Merchants’ Guild has columns. Name, day, time, shoe size.'],['K','Wozu die Schuhgröße?','Why the shoe size?'],['Barthel','Weiß ich nicht. Aber wenn einer fragt, haben wir sie.','No idea. But if anyone asks, we have it.']],
 // 1 Drei Fässer
 gl1a:[['Barthel','Drei Fässer für Rudger, am Wachturm. Der Wagen fährt hinter Euch her. Nicht rennen, die Stute hat Meinungen.','Three barrels for Rudger, at the watchtower. The wagon will follow you. Don’t run, the mare has opinions.'],['K','Was ist drin?','What’s in them?'],['Barthel','Das steht im Frachtbrief. Den habe ich verlegt. Fragt also nicht, und seht nicht nach.','It’s on the bill of freight. Which I’ve mislaid. So don’t ask, and don’t look.']],
 gl1f:[['','Eines der Fässer gluckert. Es klingt schwer und ölig. Der Deckel sitzt locker.','One of the barrels gurgles. It sounds heavy and oily. The lid is loose.']],
 gl1f1:[['','Lampenöl. Drei Fässer ganz gewöhnliches Lampenöl.','Lamp oil. Three barrels of perfectly ordinary lamp oil.'],['K','Dafür die Geheimniskrämerei?','All that secrecy for this?'],['','Kael drückt den Deckel wieder fest. Er sitzt jetzt ein bisschen schief.','Kael presses the lid back on. It sits a little crooked now.']],
 gl1f2:[['','Kael lässt den Deckel, wo er ist. Die Stute schnaubt. Es klingt anerkennend.','Kael leaves the lid where it is. The mare snorts. It sounds approving.']],
 gl1r:[['Rudger','Lampenöl! Na endlich. Ohne das steht das Signalfeuer nur im Dienstplan.','Lamp oil! At last. Without it, the signal fire only burns on the duty roster.',()=>!glSig()],
  ['Rudger','Lampenöl. Für das Signalfeuer, das keiner mehr anzünden darf. Na, dann eben für die Lampen. Die Leute auf der Straße freuen sich.','Lamp oil. For the signal fire nobody’s allowed to light anymore. Well, it’ll do for the lamps. The people on the road will be glad.',glSig],
  ['Rudger','Sagt Barthel: drei Fässer. Er soll es ruhig glauben.','Tell Barthel: three barrels. He can take my word for it.']],
 gl1d:[['Barthel','Drei Fässer hin, drei Fässer da. Und unterwegs? War etwas?','Three barrels out, three barrels there. And on the way? Anything happen?']],
 gl1d1:[['K','Ich habe hineingesehen. Es war Lampenöl.','I looked inside. It was lamp oil.'],['Barthel','Weiß ich. Rudger schreibt, ein Deckel saß schief.','I know. Rudger wrote that one lid was crooked.'],['Barthel','Hineinsehen darf jeder. Man muss es nur sagen. Dann steht es im Frachtbrief, und keiner muss mehr lügen.','Anyone may look. You just have to say so. Then it goes on the bill, and nobody has to lie anymore.']],
 gl1d2:[['K','Nein. Nichts.','No. Nothing.'],['Barthel','Hm. Rudger schreibt, ein Deckel saß schief.','Hm. Rudger wrote that one lid was crooked.'],['','Er macht einen kleinen Strich ins Buch. Er sagt nicht, wofür. Kael sieht den Strich den ganzen Abend vor sich.','He makes a small mark in the book. He doesn’t say what for. Kael keeps seeing that mark all evening.']],
 gl1d3:[['K','Der Deckel war locker. Ich habe ihn gelassen.','The lid was loose. I left it alone.'],['Barthel','Nicht hineingesehen? Kein bisschen? Ich hätte hineingesehen.','You didn’t look? Not even a peek? I would have looked.'],['Barthel','Es war Lampenöl. Ich sage es Euch, sonst schlafe ich nicht.','It was lamp oil. I’m telling you, or else I won’t sleep.']],
 // 2 Radbruch
 gl2a:[['Barthel','Käthe ist überfällig. Bergpass, zwei Stunden. Käthe ist nie überfällig. Käthe kommt zu früh und schimpft dann.','Käthe’s overdue. Mountain pass, two hours. Käthe is never overdue. Käthe arrives early and then complains about it.']],
 gl2b:[['','Ein Wagen hängt über der Kante. Nur noch ein Rad hält, und eine Frau, die das Seil um den Bauch gewickelt hat.','A wagon hangs over the edge. Only one wheel is holding it, and a woman with the rope wrapped around her waist.'],['Käthe','Nicht reden, ziehen!','Don’t talk, pull!'],['','Hinter ihr schiebt sich etwas Graues über die Felsen. Es riecht die Pferde.','Behind her something gray slides over the rocks. It smells the horses.']],
 gl2c:[['','Zu zweit ziehen sie den Wagen zurück auf den Weg. Das Rad ist hin, die Pferde zittern.','Together they pull the wagon back onto the road. The wheel is done for, the horses are trembling.'],['K','Warum habt Ihr nicht losgelassen?','Why didn’t you let go?'],['Käthe','Da ist Mehl drauf. Für das Kloster. Und Bruno hängt noch im Geschirr.','There’s flour on it. For the monastery. And Bruno’s still in the harness.'],['','Bruno ist das kleinere Pferd. Er isst Käthe gerade den Hut vom Kopf.','Bruno is the smaller horse. He is eating the hat off Käthe’s head.']],
 gl2d:[['Barthel','Ladung: vollzählig. Pferde: zwei. Käthe: eine.','Cargo: complete. Horses: two. Käthe: one.'],['','Er zählt Käthe noch einmal nach.','He counts Käthe once more.'],['Käthe','Barthel. Ich bin immer noch eine.','Barthel. There’s still only one of me.'],['Barthel','Man will ja nur sicher sein.','One just likes to be sure.']],
 // 3 Zu schweres Salz
 gl3a:[['Barthel','In der Möwenbucht steht eine Ladung Salz auf der Waage. Dreißig Säcke. Sie wiegt zu viel.','There’s a load of salt on the scales in Gull Cove. Thirty sacks. It weighs too much.'],['K','Wie viel zu viel?','How much too much?'],['Barthel','Genau eine Person.','Exactly one person.'],['','Er sagt es, als wäre das eine Maßeinheit.','He says it as if that were a unit of measurement.']],
 gl3s:[['','Dreißig Säcke Salz unter einer Plane. Einer davon hält die Luft an.','Thirty sacks of salt under a tarp. One of them is holding its breath.'],['','Durch die Plane glimmt es rot, wie Augen.','Something glows red through the tarp, like eyes.',hsBlind],['','Zwischen zwei Säcken sieht ein Paar Schuhe hervor. Sie sind mit Schnur geflickt.','A pair of shoes sticks out between two sacks. They are mended with string.',hsSieht],['Käthe','Ich fahre in einer Stunde. Der Posten an der Straße wiegt nach. Was schreibe ich in den Frachtbrief?','I’m leaving in an hour. The road guard will weigh it again. What do I put on the bill?']],
 gl3s1:[['K','Schreibt: Salz, nass geworden.','Write: salt, got wet.'],['Käthe','Nasses Salz.','Wet salt.'],['K','Nasses Salz ist schwerer.','Wet salt weighs more.'],['','Käthe schreibt es hin, sehr ordentlich. Dann gießt sie einen Eimer Wasser über den vordersten Sack. „Was drauf ist, steht im Frachtbrief“, sagt sie.','Käthe writes it down, very neatly. Then she pours a bucket of water over the front sack. “What’s on the wagon is on the bill,” she says.']],
 gl3s2:[['','Der Posten kommt zu zweit. Sie heben die Plane an, und niemand rennt weg. Es ist eine alte Frau. Sie fragt, ob sie ihre Schuhe behalten darf.','Two guards come. They lift the tarp, and no one runs. It is an old woman. She asks whether she may keep her shoes.'],['Käthe','Dreißig Säcke. Jetzt stimmt das Gewicht.','Thirty sacks. Now the weight’s right.'],['','Sie sieht Kael dabei nicht an.','She doesn’t look at Kael as she says it.']],
 gl3s3:[['','Kael sagt nichts. Käthe schreibt „dreißig Säcke“ und lässt das Gewicht leer.','Kael says nothing. Käthe writes “thirty sacks” and leaves the weight blank.'],['','Der Wagen fährt los. Ob der Posten nachgewogen hat, erfährt Kael nicht. Das ist der Nachteil am Nichtssagen.','The wagon sets off. Kael never learns whether the guards weighed it. That is the trouble with saying nothing.']],
 gl3d1:[['Barthel','Nasses Salz. Der Posten hat gelacht und selbst einen Sack umgedreht, damit er trocknet.','Wet salt. The guard laughed and turned over a sack himself so it would dry.'],['Barthel','Dreißig Säcke angekommen. Und eine Großmutter. Ihr Enkel hat uns einen Fisch gegeben. Wo trage ich den Fisch ein?','Thirty sacks arrived. And one grandmother. Her grandson gave us a fish. Where do I enter the fish?']],
 gl3d2:[['Barthel','Dreißig Säcke. Es stimmt genau.','Thirty sacks. It’s exactly right.'],['','Er sieht auf die Zahl. Zum ersten Mal zählt er nicht nach.','He looks at the number. For the first time, he doesn’t count again.']],
 gl3d3:[['Barthel','Das Gewicht fehlt.','The weight is missing.'],['K','Ja.','Yes.'],['Barthel','Käthe ist durchgekommen. Alle auf dem Wagen sind durchgekommen. Falls Ihr das wissen wolltet.','Käthe got through. Everyone on the wagon got through. In case you wanted to know.'],['K','Wollte ich.','I did.'],['Barthel','Dann hättet Ihr fragen können.','Then you could have asked.']],
 // 4 Zoll und Gegenzoll
 gl4a:[['Barthel','Zöllner Rasmus auf dem Pass hat drei Frachtbriefe und nur zwei Wagen. Einer der Briefe lügt. Er weint fast.','Toll Keeper Rasmus on the pass has three bills of freight and only two wagons. One of the bills is lying. He’s close to tears.'],['Barthel','Ich auch.','So am I.']],
 gl4z:[['Zöllner Rasmus','Drei Briefe! Zwei Wagen! Ich habe schon unter dem Tisch nachgesehen!','Three bills! Two wagons! I’ve even looked under the table!'],
  ['','Der erste Brief: „Acht Fässer Hering, Möwenbucht.“','The first bill: “Eight barrels of herring, Gull Cove.”'],['','Der zweite Brief: „Vierzig Sack Weizen, geerntet in Kessel, diesen Sommer.“','The second bill: “Forty sacks of wheat, harvested in Kessel, this summer.”'],['','Der dritte Brief: „Zwanzig Wolldecken, Aurenhall.“','The third bill: “Twenty wool blankets, Aurenhall.”'],
  ['','Die beiden Wagen sind zugebunden. Aus dem linken tropft es. Bruno niest, sobald er am rechten riecht, und hat danach Fusseln an der Nase.','Both wagons are tied shut. The left one is dripping. Bruno sneezes whenever he sniffs at the right one, and has lint on his nose afterward.']],
 gl4x:[['Zöllner Rasmus','Nein, nein. Der Wagen steht doch da! Glaube ich!','No, no. That wagon’s right there! I think!'],['','Kael sieht sich die Wagen noch einmal an.','Kael takes another look at the wagons.']],
 gl4r:[['K','In Kessel wächst seit dreißig Jahren nichts mehr. Dort hat niemand Weizen geerntet.','Nothing has grown in Kessel for thirty years. No one harvested any wheat there.'],['Zöllner Rasmus','Aber der Orden hat ihn schon bezahlt! Vierzig Sack! Hier ist der Stempel!','But the Order has already paid for it! Forty sacks! Here’s the stamp!'],['K','Dann bezahlt jemand für etwas, das es nicht mehr gibt.','Then someone is paying for something that no longer exists.'],['Zöllner Rasmus','Das ist ... das ist eine Unordnung!','That’s ... that’s disorderly!']],
 gl4d:[['Barthel','Weizen, der nie gewachsen ist. Bezahlt, gestempelt und gegessen von niemandem.','Wheat that never grew. Paid for, stamped, and eaten by nobody.'],['Barthel','Wisst Ihr, was mich daran stört? Der Brief ist fehlerfrei. Saubere Schrift, richtige Summe. Man sieht einem Zettel nicht an, dass er lügt.','Do you know what bothers me? The bill is flawless. Tidy writing, correct sum. You can’t tell from a piece of paper that it’s lying.'],['','Er sieht dabei zu dem großen, alten Buch hinüber, das er nie aufschlägt.','As he says it, he looks over at the big old book he never opens.']],
 // 5 Hausrat
 gl5a:[['Barthel','Möbel für die Siedler in Weidenau. Zwölf Stühle, ein Tisch, bezahlt vom Orden. Der Wagen fährt hinter Euch her.','Furniture for the settlers in Weidenau. Twelve chairs, one table, paid for by the Order. The wagon will follow you.'],['Barthel','Ich habe sie gezählt. Zwölf. Ich habe sie auch umgedreht. Das hätte ich nicht tun sollen.','I counted them. Twelve. I also turned them over. I shouldn’t have.']],
 gl5s:[['','Unter jedem Stuhl ist ein Name eingeschnitzt. Kunibert. Trude. Der kleine Emil. Oma.','A name is carved under every chair. Kunibert. Trude. Little Emil. Grandma.'],['','Die Stühle kommen nicht nach Weidenau. Sie kommen zurück.','The chairs aren’t coming to Weidenau. They’re coming back.'],['Siedlerin','Sind das unsere? Wir sitzen auf Kisten, seit wir hier sind. Meine Mutter kann nicht mehr lange stehen.','Are those ours? We’ve been sitting on crates ever since we got here. My mother can’t stand for long anymore.']],
 gl5s1:[['','Kael hilft beim Abladen. Die alte Mutter setzt sich und seufzt.','Kael helps unload. The old mother sits down and sighs.'],['','Dann tastet sie unter die Sitzfläche. „Hier steht was“, sagt sie. Kael sagt, das sei der Name des Tischlers.','Then she feels under the seat. “Something’s written here,” she says. Kael says it’s the name of the carpenter.']],
 gl5s2:[['K','Es tut mir leid. Die gehören schon jemandem.','I’m sorry. These already belong to someone.'],['Siedlerin','Wem denn?','To whom?'],['','Kael weiß keine Antwort, die man hier laut sagen könnte. Der Wagen fährt voll zurück.','Kael knows no answer that could be spoken aloud here. The wagon goes back full.']],
 gl5d1:[['Barthel','Zwölf abgeliefert. Es stimmt.','Twelve delivered. That’s correct.'],['K','Die Leute dort können nichts dafür.','The people there can’t help it.'],['Barthel','Nein. Die Stühle auch nicht. Ich habe die Namen abgeschrieben. Falls einer fragt, wo er gesessen hat.','No. Neither can the chairs. I’ve copied out the names. In case someone asks where they used to sit.']],
 gl5d2:[['','Die Stühle stehen jetzt im Keller der Gilde, im Kreis um den Tisch, als käme gleich jemand.','The chairs now stand in the guild cellar, in a circle around the table, as if someone were about to arrive.'],['Barthel','Ich habe den Siedlern Bänke geschickt. Von mir. Ohne Namen. Man kann ja nicht auf Grundsätzen sitzen.','I sent the settlers some benches. From me. Without names. You can’t sit on principles, after all.']],
 gl5x:[['Barthel','Gestern war einer hier. Alter Mann, aus der Unterstadt. Er hat nach einem Stuhl gefragt. „Der kleine Emil“ steht darunter.','Someone was here yesterday. An old man, from the Undercity. He asked about a chair. “Little Emil” is written under it.',()=>!S.flags.auEnde],['Barthel','Gestern war einer hier. Alter Mann, hat früher in der Unterstadt gewohnt. Er hat nach einem Stuhl gefragt. „Der kleine Emil“ steht darunter.','Someone was here yesterday. An old man, used to live in the Undercity. He asked about a chair. “Little Emil” is written under it.',()=>!!S.flags.auEnde],['Barthel','Ich habe ihm aufgeschrieben, wo der Stuhl steht. Er hat den Zettel genommen und gesagt: Dann sitzt wenigstens einer drauf.','I wrote down for him where the chair is. He took the note and said: at least someone’s sitting on it, then.',()=>glF().gl_stuhl===1],['Barthel','Er hat sich hingesetzt und ist eine Stunde geblieben. Ich habe nicht gezählt.','He sat down and stayed for an hour. I didn’t count.',()=>glF().gl_stuhl===2]],
 // 6 Die Straße bei Nacht
 gl6a:[['Barthel','Eine Fuhre durch das Irrmoor. Nachts, weil die Leute am anderen Ende tagsüber nicht aufmachen.','A run through the Misty Bog. At night, because the people at the other end don’t open up by day.'],['K','Was ist drauf?','What’s on the wagon?'],['Barthel','Decken. Seife. Zwei Säcke Linsen. Steht alles im Frachtbrief.','Blankets. Soap. Two sacks of lentils. It’s all on the bill.'],['K','Dort wohnt niemand.','No one lives there.',hsBlind],['Barthel','Dann hat Niemand sehr genau aufgeschrieben, welche Seife er mag.','Then No One wrote down very precisely which soap he likes.',hsBlind]],
 gl6s:[['Käthe','Durch bis zur Hütte im Nordwesten. Nicht anhalten, nicht umdrehen. Das Moor mag keine Räder.','Straight through to the hut in the northwest. Don’t stop, don’t turn back. The bog doesn’t like wheels.'],['Käthe','Seit das Signalfeuer aus ist, sieht man da draußen die Hand vor Augen nicht. Rechnet mit mehr Besuch.','Since the signal fire went out, you can’t see your hand in front of your face out there. Expect more visitors.',glSig]],
 gl6z:[['','In der Hütte ist kein Mensch. Aber auf dem Tisch steht warme Suppe, und unter dem Bett atmet jemand.','There is no one in the hut. But there is warm soup on the table, and someone is breathing under the bed.',hsBlind],['','Kael stellt die Decken vor die Tür und geht ein Stück weg. Als Kael zurücksieht, sind sie nicht mehr da.','Kael leaves the blankets outside the door and walks off a little way. When Kael looks back, they are gone.',hsBlind],['','Vor der Hütte warten sieben Leute und ein Hund. Die Kleinste riecht zuerst an der Seife.','Seven people and a dog are waiting outside the hut. The smallest one sniffs the soap first.',hsSieht],['','„Lavendel“, sagt sie. „Wie zu Hause.“','“Lavender,” she says. “Like home.”',hsSieht]],
 gl6d:[['Barthel','Angekommen?','Did it arrive?'],['K','Alles.','All of it.'],['Barthel','Ich habe heute Nacht nicht geschlafen. Ich habe Schafe gezählt. Es waren zu wenige, ich musste welche wiederholen.','I didn’t sleep last night. I counted sheep. There weren’t enough, I had to use some twice.']],
 // 7 Elf Wagen
 gl7a:[['Barthel','Das alte Buch. Das, das ich nie aufschlage. Mein Vater hat gesagt: Da stimmt eine Zahl nicht, und du lässt sie in Ruhe.','The old book. The one I never open. My father said: there’s a number in there that’s wrong, and you leave it alone.'],['Barthel','Ich zähle seit dreißig Jahren alles zweimal. Nur das nicht. Seht Ihr bitte nach?','For thirty years I’ve counted everything twice. Except that. Would you look, please?']],
 gl7k:[['','„Sommer 782. Elf Wagen Winterholz nach Kessel. Reisig, trocken. Pech, sechzig Eimer.“','“Summer 782. Eleven wagons of winter wood to Kessel. Brushwood, dry. Pitch, sixty buckets.”'],['K','Winterholz. Im Sommer.','Winter wood. In summer.'],['','Darunter: „Angekommen: zehn.“ Dazwischen klemmt ein Freibrief der Krone. Elf Fuhrleute haben unterschrieben, und ein Name ist ausgekratzt.','Below: “Arrived: ten.” A charter from the Crown is tucked between the pages. Eleven drivers signed, and one name is scratched out.'],['K','Mit Pech heizt niemand.','No one heats with pitch.'],['','Am Rand steht in einer Kinderschrift: „elf minus zehn ist eins“. Barthel muss damals sechs gewesen sein.','In the margin, in a child’s hand: “eleven minus ten is one.” Barthel must have been six at the time.']],
 gl7w:[['','Unter Brombeeren steht ein Wagen. Er steht hier seit dreißig Jahren. Die Ladung ist noch drauf: Reisig, grau geworden, und sechs Eimer Pech.','Beneath the brambles stands a wagon. It has been here for thirty years. Its load is still on it: brushwood, gone gray, and six buckets of pitch.'],['','Die Stränge sind sauber durchgeschnitten. Jemand hat die Pferde laufen lassen.','The traces have been cut cleanly. Someone let the horses go.'],['','Auf dem Bock liegt eine Peitsche. In den Griff ist geritzt: „Gesche“. Und auf das Brett daneben: „Das ist kein Winterholz. Ich fahre nicht.“','A whip lies on the driver’s seat. Carved into the handle: “Gesche.” And into the board beside it: “This is not winter wood. I’m not driving.”']],
 gl7d:[['Barthel','Und? Welche Zahl stimmt nicht?','Well? Which number is wrong?'],['K','Keine. Es waren elf Wagen, und zehn sind angekommen. Der elfte steht am Grenzweg.','None of them. There were eleven wagons, and ten arrived. The eleventh is by the border road.'],['','Barthel setzt sich auf eine Kiste.','Barthel sits down on a crate.'],['Barthel','Gesche. Sie hat mir das Zählen beigebracht. An Pferdebeinen. Man kommt immer auf zu viele.','Gesche. She taught me to count. On horses’ legs. You always end up with too many.'],['Barthel','Sie sagten, sie hat einen Wagen gestohlen.','They said she stole a wagon.'],['K','Sie hat ihn stehen lassen.','She left it standing.'],['Barthel','Zehn sind gefahren. Mein Vater war der dritte.','Ten of them drove. My father was the third.']],
 // 8 Meisterstück: Der leere Zug
 glWarte:[['Barthel','Das Meisterstück? Nein. Noch nicht. Ein Meister unterschreibt mit offenen Augen, und bei Euch fehlt da noch etwas. Oder es ist eins zu viel.','The masterpiece? No. Not yet. A master signs with open eyes, and there you’re still missing something. Or you have one too many.'],['','Er sieht auf das Siegel und zählt leise bis eins.','He looks at the seal and quietly counts to one.',hsBlind]],
 gl8a:[['Barthel','Ihr seid leichter geworden. Ungefähr ein Siegel.','You’ve gotten lighter. By about one seal.'],['Barthel','In der Möwenbucht warten dreiundzwanzig Leute auf einen Weg nach draußen. Der Orden hat Posten an den Grenzweg gestellt und wiegt jeden Wagen.','Twenty-three people in Gull Cove are waiting for a way out. The Order has put a post on the border road and weighs every wagon.'],['Barthel','Also fahrt erst leer vorbei. Lasst sie nachsehen. Lasst sie zweimal nachsehen. Wer dreimal nichts findet, sieht beim vierten Mal nicht mehr hin.','So drive past empty first. Let them look. Let them look twice. Whoever finds nothing three times doesn’t look the fourth.'],['K','Und wenn doch?','And if they do?'],['Barthel','Dann habt Ihr ja ein Schwert.','Then you do have a sword.']],
 gl8p:[['Straßenposten','Halt! Was ist drauf?','Halt! What’s on the wagon?'],['K','Nichts.','Nothing.'],['','Sie sehen nach. Sie klopfen auf den Boden. Sie wiegen das Pferd.','They look. They knock on the floorboards. They weigh the horse.'],['Straßenposten','Da ist wirklich nichts drauf.','There really is nothing on it.'],['K','Steht im Frachtbrief.','It’s on the bill of freight.']],
 gl8b:[['','Dreiundzwanzig Leute sitzen hinter den Netzen. Sie haben gelernt, sehr leise zu sein. Auch die Kleinen.','Twenty-three people are sitting behind the nets. They have learned to be very quiet. Even the little ones.'],['','Eine Frau gibt Kael einen Zettel. Darauf stehen alle Namen. „Für den Frachtbrief“, sagt sie. „Damit es stimmt.“','A woman hands Kael a note with all the names on it. “For the bill,” she says. “So that it’s correct.”'],['','Kael steckt ihn ein. Die Plane wird festgezurrt. Die Stute sieht sich um und geht dann ganz vorsichtig los.','Kael tucks it away. The tarp is tied down. The mare looks around, and then sets off very carefully.']],
 gl8k:[['Straßenposten','Ihr schon wieder. Leer, was?','You again. Empty, eh?'],['K','Leer.','Empty.'],['','Er winkt sie durch. Der Wagen rollt an. Dann niest unter der Plane jemand, sehr klein und sehr höflich.','He waves them through. The wagon starts to roll. Then someone sneezes beneath the tarp, very small and very polite.'],['Straßenposten','...Leer.','...Empty.'],['K','Fahrt weiter, Käthe. Nicht umdrehen.','Drive on, Käthe. Don’t look back.']],
 gl8n:[['','Der Wagen ist schon hinter dem Hügel. Man hört nur noch die Räder, und dann jemanden, der zum ersten Mal seit Wochen laut lacht.','The wagon is already past the hill. All that can be heard is the wheels, and then someone laughing out loud for the first time in weeks.']],
 gl8d:[['Barthel','Dreiundzwanzig.','Twenty-three.'],['K','Dreiundzwanzig.','Twenty-three.'],['Barthel','Ich zähle nicht nach.','I won’t count again.'],['','Er schlägt das alte Buch auf, zum ersten Mal selbst. Unter zehn Namen klebt ein Streifen neues Papier.','He opens the old book, himself, for the first time. Beneath ten names a strip of new paper has been glued in.'],['','Kael schreibt: Gesche.','Kael writes: Gesche.']],
 glJa:[['Barthel','Elf. Jetzt stimmt die Zahl.','Eleven. Now the number’s right.'],['Barthel','Und Ihr seid zwölf. Hier, ihre Peitsche. Sie hat nie ein Pferd damit geschlagen. Nur geknallt, damit man weiß, dass sie kommt.','And you make twelve. Here, her whip. She never struck a horse with it. She only cracked it, so people would know she was coming.']],
 glNein:[['Barthel','Gut, gut. {Meister|Meisterin} wird man ja nur einmal. Zählt bis zehn und kommt wieder. Oder bis tausend.','Fine, fine. You only become a master once. Count to ten and come back. Or to a thousand.']],
 glRede1:[['Barthel','Wisst Ihr, wie viele Pflastersteine der Hof hat? Ich auch nicht mehr. Hadwig ist mit ihrem Hund durchgelaufen.','Do you know how many cobblestones there are in this yard? Neither do I anymore. Hadwig walked across with her dog.']],
 glRede2:[['Barthel','Die Stute heißt Inventur. Das war ein Schreibfehler, aber sie hört darauf.','The mare’s name is Inventory. That was a clerical error, but she answers to it.']],
 glRede3:[['Barthel','Velten hat mir gestern meine Uhr gestohlen und heute zurückgebracht. Aufgezogen. Ein feiner Mensch.','Velten stole my watch yesterday and brought it back today. Wound up. A fine person.']],
 glLager:[['','Kisten, Säcke, Fässer. Barthel ruft von draußen: „Vierhundertachtzehn! Nichts anfassen!“','Crates, sacks, barrels. Barthel calls from outside: “Four hundred and eighteen! Don’t touch anything!”'],['','In einem Kreis stehen zwölf Stühle um einen Tisch.','Twelve chairs stand in a circle around a table.',()=>glF().gl_stuhl===2&&gwM('handel',5)===3]]
});

/* ---------- Die Gilde ---------- */
const glM=n=>gwM('handel',n);
const GL_ZIEL={
  neu:['Handelsgilde: Barthel zählt vor seiner Tür im Gildenhof Kisten.','Merchants’ Guild: Barthel is counting crates outside his door in the Guild Yard.'],
  melden:['Handelsgilde: Melde dich bei Barthel im Gildenhof.','Merchants’ Guild: Report to Barthel in the Guild Yard.'],
  auftrag:['Handelsgilde: Barthel hat einen neuen Auftrag.','Merchants’ Guild: Barthel has a new job for you.'],
  1:['Handelsgilde: Bring die drei Fässer zu Rudger am Wachturm. Der Wagen folgt dir.','Merchants’ Guild: Take the three barrels to Rudger at the watchtower. The wagon will follow you.'],
  2:['Handelsgilde: Such Käthes Wagen auf dem Bergpass.','Merchants’ Guild: Find Käthe’s wagon on the mountain pass.'],
  3:['Handelsgilde: Sieh dir in der Möwenbucht die zu schwere Ladung Salz an.','Merchants’ Guild: Take a look at the overweight load of salt in Gull Cove.'],
  4:['Handelsgilde: Hilf Zöllner Rasmus auf dem Bergpass mit den drei Frachtbriefen.','Merchants’ Guild: Help Toll Keeper Rasmus on the mountain pass with the three bills of freight.'],
  5:['Handelsgilde: Bring die Möbel nach Weidenau. Der Wagen folgt dir.','Merchants’ Guild: Take the furniture to Weidenau. The wagon will follow you.'],
  6:['Handelsgilde: Triff Käthe am Eingang des Irrmoors.','Merchants’ Guild: Meet Käthe at the entrance to the Misty Bog.'],
  '6b':['Handelsgilde: Bring den Wagen durch das Irrmoor zur Hütte im Nordwesten.','Merchants’ Guild: Get the wagon through the Misty Bog to the hut in the northwest.'],
  7:['Handelsgilde: Lies das alte Frachtbuch hinter Barthels Tür.','Merchants’ Guild: Read the old freight book behind Barthel’s door.'],
  '7b':['Handelsgilde: Such den elften Wagen, irgendwo am Grenzweg.','Merchants’ Guild: Look for the eleventh wagon, somewhere along the border road.'],
  8:['Handelsgilde: Fahr mit dem leeren Wagen am Straßenposten auf dem Grenzweg vorbei.','Merchants’ Guild: Drive the empty wagon past the road guard on the border road.'],
  '8b':['Handelsgilde: Hol die dreiundzwanzig Leute in der Möwenbucht ab.','Merchants’ Guild: Pick up the twenty-three people in Gull Cove.'],
  '8c':['Handelsgilde: Bring den Wagen zurück, am Straßenposten vorbei.','Merchants’ Guild: Take the wagon back past the road guard.']};
const glZ=(k,map,id)=>gwZ(GL_ZIEL[k][0],map,id);
gwNeu('handel',{n:'Handelsgilde',en:'Merchants’ Guild',chef:'Barthel',stueck:'geschespeitsche',tracht:'Fernreisetracht kaufen',
  leit:['Leitsatz: Was drauf ist, steht im Frachtbrief.','Motto: What’s on the wagon is on the bill.'],
  v:[['Ab Geselle: 10 Prozent Rabatt bei Händlern, Fernreisetracht.','From Journeyman: 10 percent off at merchants, wayfarer’s garb.'],['Ab Altgeselle: Mitfahrt auch zu Grenzweg, Wachturm, Bergpass und Irrmoor, Wirkung der Fernreisetracht.','From Senior Journeyman: rides to the border road, watchtower, mountain pass and Misty Bog, wayfarer’s garb effect.'],['Als Meister: Gesches Peitsche, goldener Saum.','As a master: Gesche’s Whip, a golden hem.']],
  m:[null,['Drei Fässer','Three Barrels'],['Radbruch','A Broken Wheel'],['Zu schweres Salz','Heavy Salt'],['Zoll und Gegenzoll','Toll for Toll'],['Hausrat','Household Goods'],['Die Straße bei Nacht','The Road at Night'],['Elf Wagen','Eleven Wagons'],['Meisterstück: Der leere Zug','Masterpiece: The Empty Wagon']],
  ziele:Object.values(GL_ZIEL),reden:['glRede1','glRede2','glRede3'],
  neu:()=>glZ('neu','gildenhof','glbarthel'),melden:glZ('melden','gildenhof','glbarthel'),auftrag:glZ('auftrag','gildenhof','glbarthel'),
  ziel:n=>{const f=glF();return n===1?glZ(1,'wacht','glablade'):n===2?glZ(2,'pass','glbruch'):n===3?glZ(3,'bucht','glsalz'):n===4?glZ(4,'pass','glzoll'):n===5?glZ(5,'dorf','glablade'):n===6?(f.gl_nz?glZ('6b','moor','glziel'):glZ(6,'moor','glkaethe')):n===7?(f.gl_s7?glZ('7b','feld','glwrack'):glZ(7,'gildenhof','getuerh')):f.gl_s8===2?glZ('8c','feld','glposten'):f.gl_s8?glZ('8b','bucht','glleute'):glZ(8,'feld','glposten')},
  ab:{1:async()=>{const f=S.flags;await sz('gl1d');if(f.gl_fass!==1)return sz('gl1d3');
      const r=await ask('Barthel wartet.',['„Ich habe hineingesehen.“','„Nein, nichts.“']);f.gl_fassS=r===0?1:2;await sz('gl1d'+f.gl_fassS)},
    3:()=>sz('gl3d'+(glF().gl_salz||3)),5:()=>sz('gl5d'+(glF().gl_stuhl||1))},
  zwischen:async()=>{const f=S.flags;if(f.gl_stuhl&&!f.gl_stuhlX&&glM(6)===3){f.gl_stuhlX=1;await sz('gl5x');save()}},
  tuer:async()=>{const f=S.flags;if(glM(7)===1&&!f.gl_s7){await sz('gl7k');f.gl_s7=1;return save()}return sz(f.gl_ein?'glLager':'glTuer')}
});

/* ---------- Der Wagen hinter Kael ---------- */
// GLW.spur: die letzten Felder, auf denen Kael stand. Der Wagen fährt zwei Felder dahinter und versperrt nichts.
const GLW={spur:[],map:'',S:null,f:1};
const glWagen=()=>!!S&&!S.tt&&!S.rb&&!S.sl&&OUTDOOR.has(S.map)&&(glM(1)===1||glM(5)===1||glM(6)===1&&!!glF().gl_nz&&S.map==='moor'||glM(8)===1);
{const alt=onStep;onStep=async function(){
  if(glWagen())await glSchritt();if(!S||mode!=='walk')return;return alt()}}
async function glSchritt(){
  const f=S.flags;
  if(glM(1)===1&&S.map==='feld'&&!f.gl_fass&&(GLW.n=(GLW.n||0)+1)>6)return glFass();
  if(glM(6)===1&&f.gl_nz&&S.map==='moor'){// Überfälle auf dem Weg nach Westen
    const n=f.gl_n||0,A=GL_NACHT[n];if(A&&(n<3||glSig())&&S.x<=A.x){f.gl_n=n+1;const r=await battle(A.g,{intro:A.t});if(r!=='win'&&mode==='walk')f.gl_n=n;save()}}}
const GL_NACHT=[{x:19,g:['schlick','schlick'],t:'Der Moorschlick greift nach den Rädern!'},{x:14,g:['kroete','kroete','schlick'],t:'Riesenkröten springen auf den Weg!'},{x:10,g:['bandit','raeuber','banditin'],t:'Räuber haben auf die Fuhre gewartet!'},{x:7,g:['schatten','schattenhund','schatten'],t:'Ohne das Signalfeuer hat sie niemand kommen sehen!'}];
{const alt=auftrittListe;auftrittListe=function(es){const l=alt(es);if(!glWagen())return l;
  const s=GLW.spur;if(GLW.map!==S.map||GLW.S!==S||s.length&&Math.abs(s[s.length-1][0]-S.x)+Math.abs(s[s.length-1][1]-S.y)>1){GLW.map=S.map;GLW.S=S;s.length=0}
  const e=s[s.length-1];if(!e||e[0]!==S.x||e[1]!==S.y){s.push([S.x,S.y]);if(s.length>6)s.shift()}
  if(s.length<4)return l;// das letzte Feld ist Kaels eigenes
  const a=s[s.length-4],b=s[s.length-3],k=P.moving?Math.min(1,(Math.abs(P.px-P.fx*T)+Math.abs(P.py-P.fy*T))/T):0;
  if(b[0]!==a[0])GLW.f=b[0]>a[0]?1:-1;
  l.push({id:'glwagen',x:a[0],y:a[1],wx:(b[0]-a[0])*k*T,wy:(b[1]-a[1])*k*T,prop:'glwagen',f:GLW.f,rollt:P.moving,leer:glM(8)===1&&glF().gl_s8!==2});return l}}

/* ---------- Schauplätze ---------- */
async function glFass(){const f=S.flags;await sz('gl1f');const r=await ask('Barthel hat gesagt, nicht nachsehen.',['Hineinsehen','Weiterfahren']);f.gl_fass=r===0?1:2;await sz('gl1f'+f.gl_fass);save()}
async function glSalz(){
  await sz('gl3s');let r=-1;while(r<0)r=await ask('Was schreibt Käthe in den Frachtbrief?',['„Salz, nass geworden“','Den Posten holen','Nichts sagen']);
  S.flags.gl_salz=r+1;await sz('gl3s'+(r+1));gwFertig('handel',3)}
async function glZoll(){
  await sz('gl4z');while(true){const r=await ask('Welcher Brief lügt?',['Acht Fässer Hering','Vierzig Sack Weizen','Zwanzig Wolldecken']);if(r<0)return;if(r===1)break;await sz('gl4x')}
  await sz('gl4r');gwFertig('handel',4)}
async function glStuehle(){
  await sz('gl5s');const r=await ask('Zwölf Stühle, zwölf fremde Namen.',['Den Siedlern abliefern','Im Gildenkeller aufheben']);if(r<0)return;
  S.flags.gl_stuhl=r+1;await sz('gl5s'+(r+1));gwFertig('handel',5)}
async function glPosten(){
  const f=S.flags;if(!f.gl_s8){await sz('gl8p');f.gl_s8=1;sfx('ok');return save()}
  if(f.gl_s8===1)return say('Straßenposten','Leer. Ja. Wissen wir. Fahrt zu.');
  await sz('gl8k');if(await battle(['ritter','inquis','ritter'],{intro:'Der Posten zieht blank!'})!=='win')return;await sz('gl8n');gwFertig('handel',8)}
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!S||S.tt||S.rb||S.auR)return a;const m=S.map,f=S.flags,e=(id,x,y,o)=>{if(!(S.x===x&&S.y===y&&!busy))a.push({id,x,y,...o})};
  if(m==='gildenhof'&&gOffen()){e('glbarthel',16,5,{look:'glbarthel',talk:()=>gwChef('handel')});e('glkisten',18,5,{prop:'kisten',talk:()=>Nar('„Nicht umstapeln!“, ruft Barthel, ohne hinzusehen.')});if(glM(2)===3)e('glkaethe',19,7,{look:'glkaethe',talk:()=>say('Käthe',glM(8)===3?'Dreiundzwanzig Stück, und keiner hat gekleckert. Beste Fuhre meines Lebens.':'Ich warte auf Barthel. Er zählt gerade die Pferdebeine. Wir sind bei neun.')})}
  if(m==='wacht'&&glM(1)>=1&&glM(1)<3)e('glablade',11,8,{prop:'glfass',n:glM(1)===1?1:3,talk:glM(1)===1?async()=>{if(!f.gl_fass)await glFass();await sz('gl1r');gwFertig('handel',1)}:()=>Nar('Drei Fässer Lampenöl. Rudger hat sie schon beschriftet.')});
  if(m==='pass'){if(glM(2)===1)e('glbruch',18,6,{prop:'glbruch',talk:async()=>{await sz('gl2b');if(await battle(['wyrm','wyrm'],{intro:'Felswyrme haben die Pferde gerochen!'})!=='win')return;await sz('gl2c');gwFertig('handel',2)}});
    if(glM(4)===1)e('glzoll',17,10,{look:'zoellner',talk:glZoll})}
  if(m==='bucht'){if(glM(3)===1)e('glsalz',14,9,{prop:'glsack',talk:glSalz});if(glM(8)===1&&f.gl_s8===1)e('glleute',14,9,{prop:'gfnetz',talk:async()=>{await sz('gl8b');f.gl_s8=2;sfx('ok');save()}})}
  if(m==='dorf'&&glM(5)===1)e('glablade',12,10,{prop:'glstuhl',talk:glStuehle});
  if(m==='moor'&&glM(6)===1){if(!f.gl_nz)e('glkaethe',23,9,{look:'glkaethe',talk:async()=>{await sz('gl6s');if(await ask('Die Fuhre ist beladen.',['Losfahren','Später'])!==0)return;f.gl_nz=1;f.gl_n=0;S.clk=205;save()}});
    e('glziel',7,3,{prop:'laternefuss',talk:async()=>{if(!f.gl_nz)return Nar('Eine Hütte, eine Laterne. Jemand hat die Tür von innen verriegelt.');await sz('gl6z');gwFertig('handel',6)}})}
  if(m==='feld'){if(glM(7)===1&&f.gl_s7||glM(7)>1)e('glwrack',24,16,{prop:'glwrack',talk:glM(7)===1?async()=>{await sz('gl7w');gwFertig('handel',7)}:()=>Nar('Der elfte Wagen. Jemand hat eine Blume auf den Bock gelegt.')});
    if(glM(8)===1){e('glposten',26,9,{look:'ritter',talk:glPosten});e('glschranke',27,7,{prop:'glschranke',talk:glPosten})}}
  return a}}
// Hinter Kael rollt ein Wagen: am Posten kommt niemand einfach vorbei
{const alt=tryMove;tryMove=function(d){
  if(glWagen()&&glM(8)===1&&S.map==='feld'&&S.y===8){const f=S.flags,r=S.x===25&&d==='right'&&!f.gl_s8,l=S.x===27&&d==='left'&&f.gl_s8===2;if(r||l){S.dir=r?1:3;return run(glPosten)}}
  return alt(d)}}
Object.assign(I18N_D,{
 'Barthel hat gesagt, nicht nachsehen.':'Barthel said not to look.','Hineinsehen':'Look inside','Weiterfahren':'Drive on','Barthel wartet.':'Barthel is waiting.','„Ich habe hineingesehen.“':'“I looked inside.”','„Nein, nichts.“':'“No, nothing.”',
 'Was schreibt Käthe in den Frachtbrief?':'What does Käthe write on the bill?','„Salz, nass geworden“':'“Salt, got wet”','Den Posten holen':'Fetch the guard','Nichts sagen':'Say nothing',
 'Welcher Brief lügt?':'Which bill is lying?','Acht Fässer Hering':'Eight barrels of herring','Vierzig Sack Weizen':'Forty sacks of wheat','Zwanzig Wolldecken':'Twenty wool blankets',
 'Zwölf Stühle, zwölf fremde Namen.':'Twelve chairs, twelve strangers’ names.','Den Siedlern abliefern':'Deliver them to the settlers','Im Gildenkeller aufheben':'Keep them in the guild cellar','Die Fuhre ist beladen.':'The wagon is loaded.','Losfahren':'Set off',
 'Der Moorschlick greift nach den Rädern!':'The bog sludge grabs at the wheels!','Riesenkröten springen auf den Weg!':'Giant toads leap onto the road!','Räuber haben auf die Fuhre gewartet!':'Robbers have been waiting for the wagon!','Ohne das Signalfeuer hat sie niemand kommen sehen!':'Without the signal fire, no one saw them coming!',
 'Leer. Ja. Wissen wir. Fahrt zu.':'Empty. Yes. We know. Move along.','Der Posten zieht blank!':'The guards draw their weapons!','„Nicht umstapeln!“, ruft Barthel, ohne hinzusehen.':'“Don’t restack them!” calls Barthel without looking.',
 'Dreiundzwanzig Stück, und keiner hat gekleckert. Beste Fuhre meines Lebens.':'Twenty-three of them, and nobody made a mess. Best run of my life.','Ich warte auf Barthel. Er zählt gerade die Pferdebeine. Wir sind bei neun.':'I’m waiting for Barthel. He’s counting the horses’ legs. We’re at nine.',
 'Drei Fässer Lampenöl. Rudger hat sie schon beschriftet.':'Three barrels of lamp oil. Rudger has already labeled them.','Felswyrme haben die Pferde gerochen!':'Rock wyrms have caught the scent of the horses!','Eine Hütte, eine Laterne. Jemand hat die Tür von innen verriegelt.':'A hut, a lantern. Someone has bolted the door from the inside.','Der elfte Wagen. Jemand hat eine Blume auf den Bock gelegt.':'The eleventh wagon. Someone has laid a flower on the driver’s seat.','Fernreisetracht kaufen':'Buy wayfarer’s garb'});

/* ---------- Tagebuch ---------- */
TB.push({k:'gildel',w:f=>f.gl_m1===3,n:'Drei Fässer',t:[
  'Ich habe Lampenöl zum Wachturm gebracht. Der Händler zählt alles zweimal. Der Orden sollte solche Leute einstellen.',
  'Barthel sagt, hineinsehen darf jeder, man muss es nur sagen. Beim Orden ist es umgekehrt.',
  'Was drauf ist, steht im Frachtbrief. Ich überlege, was auf unseren Wagen steht und was wirklich darunter liegt.',
  'Es war nur Lampenöl. Aber jemand wollte wissen, ob ich ehrlich bin, und hat dafür drei Fässer durch das halbe Land geschickt.'],r:'Die Stute hat mich angesehen, als wüsste sie es.'},
 {k:'gildel7',w:f=>f.gl_m7===3,n:'Winterholz',t:[
  'Elf Wagen Holz nach Kessel, im Sommer. Vielleicht wollte jemand gut vorbereitet sein.',
  'Elf Wagen Reisig und Pech. Zehn kamen an. Einer steht noch am Grenzweg, und die Pferde sind frei.',
  'Man lädt im Sommer kein Holz für den Winter. Gesche hat das gewusst. Alle haben es gewusst. Sie hat angehalten.',
  'Zehn Wagen haben gereicht. Ich denke trotzdem oft an den elften.'],r:'Sie hieß Gesche. Sie hat die Pferde laufen lassen.'});
Object.assign(I18N_D,{Winterholz:'Winter Wood',
 'Ich habe Lampenöl zum Wachturm gebracht. Der Händler zählt alles zweimal. Der Orden sollte solche Leute einstellen.':'I took lamp oil to the watchtower. The merchant counts everything twice. The Order should hire people like that.',
 'Barthel sagt, hineinsehen darf jeder, man muss es nur sagen. Beim Orden ist es umgekehrt.':'Barthel says anyone may look, you just have to say so. With the Order it’s the other way around.',
 'Was drauf ist, steht im Frachtbrief. Ich überlege, was auf unseren Wagen steht und was wirklich darunter liegt.':'What’s on the wagon is on the bill. I wonder what it says on our wagons, and what’s really underneath.',
 'Es war nur Lampenöl. Aber jemand wollte wissen, ob ich ehrlich bin, und hat dafür drei Fässer durch das halbe Land geschickt.':'It was only lamp oil. But someone wanted to know whether I was honest, and sent three barrels halfway across the country to find out.','Die Stute hat mich angesehen, als wüsste sie es.':'The mare looked at me as if she knew.',
 'Elf Wagen Holz nach Kessel, im Sommer. Vielleicht wollte jemand gut vorbereitet sein.':'Eleven wagons of wood to Kessel, in summer. Perhaps someone wanted to be well prepared.',
 'Elf Wagen Reisig und Pech. Zehn kamen an. Einer steht noch am Grenzweg, und die Pferde sind frei.':'Eleven wagons of brushwood and pitch. Ten arrived. One still stands by the border road, and the horses are free.',
 'Man lädt im Sommer kein Holz für den Winter. Gesche hat das gewusst. Alle haben es gewusst. Sie hat angehalten.':'You don’t load wood for the winter in summer. Gesche knew that. They all knew it. She stopped.',
 'Zehn Wagen haben gereicht. Ich denke trotzdem oft an den elften.':'Ten wagons were enough. I still think about the eleventh often.','Sie hieß Gesche. Sie hat die Pferde laufen lassen.':'Her name was Gesche. She let the horses go.'});
