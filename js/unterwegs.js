/* ---------- Gespräche unterwegs ----------
   Beim Laufen reden die Gefährten kurz miteinander, passend zu dem, was Kael zuletzt getan hat.
   Die Sprechblase hält das Spiel nicht an. Kommt ein Kampf, eine Szene oder das Menü dazwischen, wartet sie und macht danach weiter.
   Neues Gespräch: eine Zeile in UW_REDEN.
     id   eindeutiger Name (steht im Spielstand, nicht ändern)
     k    [erstes, letztes Kapitel]
     w    Bedingung (f = S.flags). Je später sie wahr wurde, desto eher kommt das Gespräch dran.
     z    Zeilen [Sprecher, Deutsch, Englisch]. Alle Sprecher müssen in der Gruppe sein.
     map  nur auf dieser Karte      leer:1  hat keinen Anlass, kommt nur, wenn sonst nichts ansteht
     frei:1  passt auch, wenn Kael den Orden verlassen hat (sonst schweigen Kael und Cassian zum Glauben)
   Zustand: S.uw={t:{id:Schritt, an dem der Anlass eintrat},g:{id:1 gehört},n:Schritte seit dem letzten Gespräch} */
const UW_WER={K:'kael',L:'lyra',B:'brann',C:'cassian',N:'wolf',I:'ivette',S:'sigrun',M:'morla',R:'serana',T:'tarek'};
const UW_PAUSE=50,UW_PAUSE_LEER=110,UW_NACH_TAT=10,UW_NACH_ORT=6; // alles in Schritten
const UW_REDEN=[
 /* Kapitel 1 */
 {id:'nox',k:[1,1],leer:1,w:f=>f.feld,z:[
  ['N','*trabt voraus, kommt zurück und sieht jeden einmal an*','*trots ahead, comes back and looks at everyone once*'],
  ['L','Was macht er da?','What is he doing?'],
  ['K','Er zählt nach. Er mag es nicht, wenn einer fehlt.','Counting. He doesn’t like it when someone’s missing.']]},
 {id:'worte',k:[1,1],w:f=>f.fb,z:[
  ['L','Brann, haben die Schatten früher auch schon gesprochen?','Brann, did the shadows talk in the old days, too?'],
  ['B','Kommt darauf an, wer zuhört.','Depends who’s listening.'],
  ['K','Niemand soll ihnen zuhören. Genau das wollen sie ja.','No one should listen to them. That’s exactly what they want.']]},
 {id:'brot',k:[1,1],w:f=>f.maraBrot&&!f.hirte,z:[
  ['N','*schnuppert an Maras Bündel*','*sniffs at Mara’s bundle*'],
  ['L','Nein, Nox. Das ist für ihren Jungen.','No, Nox. That’s for her boy.'],
  ['K','Falls es ihn noch gibt. In Weidenau sind nur Schatten.','If he’s still alive. There’s nothing in Weidenau but shadows.'],
  ['L','Dann hoffen wir, dass er gut im Verstecken ist.','Then let’s hope he’s good at hiding.']]},
 {id:'kraehe',k:[1,1],w:f=>f.wk,z:[
  ['L','Die Kinderkleider im Krähennest gehen mir nicht aus dem Kopf.','I can’t stop thinking about the children’s clothes in that nest.'],
  ['B','Krähen nehmen, was herumliegt. Frag lieber, warum es herumlag.','Crows take what’s lying around. Better ask why it was lying around.'],
  ['K','Wegen der Schatten. Darum sind wir hier.','Because of the shadows. That’s why we’re here.']]},
 {id:'signal',k:[1,1],w:f=>f.wsignal&&!f.hirte,z:[
  ['L','Die Siedler packen schon. Und wenn in Weidenau noch jemand wohnt?','The settlers are already packing. What if someone still lives in Weidenau?'],
  ['C','Dort wohnen nur noch Schatten, Lyra. So steht es im Befehl.','Only shadows live there now, Lyra. It says so in the orders.'],
  ['B','Im Befehl steht viel. Nur nie, wer dran verdient.','Orders say a lot of things. Never who’s making money off them.']]},
 {id:'jostFrei',k:[1,2],w:f=>f.jostFrei,z:[
  ['C','Ihr habt den Räuber laufen lassen, Kael. War das klug?','You let that robber go, Kael. Was that wise?'],
  ['L','Er hat den Leuten aus Weidenau Brot gegeben. Mir hat das gereicht.','He gave bread to the people from Weidenau. That was good enough for me.'],
  ['B','Mir nicht. Er schuldet mir immer noch zwanzig Gold.','Not for me. He still owes me twenty gold.']]},
 {id:'jostTurm',k:[1,2],w:f=>f.jostOrden,z:[
  ['L','Jost hat gesagt, am Turm hängen sie Leute an die Mauer.','Jost said they hang people from the wall at the tower.'],
  ['C','Ein Räuber sagt viel, wenn er Angst hat. Hauptmann Rudger hält sich an das Gesetz.','Robbers say all sorts of things when they’re scared. Captain Rudger follows the law.'],
  ['B','Eben. Das macht mir ja Sorgen.','Yeah. That’s what worries me.']]},
 /* Kapitel 2 */
 {id:'hirte',k:[2,2],w:f=>f.hirte,z:[
  ['L','Der Hirte in Weidenau hat sich vor den Stall gestellt. Er ist nicht auf uns losgegangen.','The shepherd in Weidenau stood in front of the barn. He didn’t come at us.'],
  ['C','Er hatte den Stab erhoben, Lyra. Ihr habt es doch gesehen.','He had raised his staff, Lyra. You saw it yourself.'],
  ['B','Einen Hirtenstab, Junge. Damit hütet man Schafe.','A shepherd’s crook, lad. You use those for sheep.'],
  ['K','Das Siegel hat mir gezeigt, was er war. Das genügt.','The seal showed me what he was. That’s enough.']]},
 {id:'bericht1',k:[2,2],w:f=>f.bericht1===1,z:[
  ['B','„Keine Überlebenden.“ Und darunter dein Name, {Kleiner|Kleine}.','“No survivors.” And your name underneath, kid.'],
  ['C','Wer seinem Hohepriester vertraut, darf auch für ihn unterschreiben.','If you trust your High Priest, you can sign for him, too.'],
  ['L','Und wenn doch jemand überlebt hat? Den gibt es jetzt nicht mehr. Auf dem Papier.','And if someone did survive? They don’t exist now. Not on paper.']]},
 {id:'bericht2',k:[2,2],w:f=>f.bericht1===2,z:[
  ['L','„Geflohen.“ Nur ein Wort, Kael. Aber danke dafür.','“Fled.” Just one word, Kael. But thank you for it.'],
  ['C','Der Hohepriester war enttäuscht. Trotzdem: Wer schreibt, was er gesehen hat, macht nichts falsch.','The High Priest was disappointed. Still, there’s nothing wrong with writing down what you saw.'],
  ['B','Merk dir den Satz, Junge. Den brauchst du noch.','Remember you said that, lad. You’ll need it.']]},
 {id:'nacht',k:[1,2],w:f=>f.nacht1,z:[
  ['L','Die Schatten in der Nacht hatten kein Gesicht. Die am Tag... manchmal schon.','The shadows at night had no faces. The ones by day... sometimes do.'],
  ['C','Dann werden sie eben besser darin, uns zu täuschen.','Then they’re just getting better at fooling us.'],
  ['K','So hat Aurelian es mir erklärt. Schon vor Jahren.','That’s how Aurelian explained it to me. Years ago.'],
  ['B','Praktisch. Vor allen anderen.','Handy. Before anyone had even asked.']]},
 {id:'kessel',k:[2,3],w:f=>f.kessel,frei:1,z:[
  ['C','Brann, es tut mir leid um Euer Dorf. Damals sind Fehler passiert. Heute ist der Orden ein anderer.','Brann, I’m sorry about your village. Mistakes were made back then. The Order is different now.'],
  ['B','Der Hohepriester ist derselbe, Junge.','The High Priest is the same, lad.'],
  ['C','...Daran habe ich nicht gedacht.','...I hadn’t thought of that.']]},
 {id:'tarekFrei',k:[2,3],w:f=>f.tarek2&&f.tarekG,frei:1,z:[
  ['C','Die Schattenklinge in Kessel hätte weiterkämpfen können. Warum hat sie aufgehört?','The Shadow Blade in Kessel could have kept fighting. Why did it stop?'],
  ['B','Vielleicht wollte er nur reden.','Maybe he just wanted to talk.'],
  ['C','Schatten wollen nicht reden.','Shadows don’t want to talk.'],
  ['B','Na, dann war es wohl keiner.','Well, then I guess he wasn’t one.']]},
 {id:'boot1',k:[2,2],w:f=>f.boot===1,z:[
  ['L','Der Kutter war schneller als das Boot, oder?','That cutter was faster than the boat, wasn’t it?'],
  ['C','Die Patrouille wird sie prüfen. Wer unschuldig ist, hat nichts zu befürchten.','The patrol will question them. The innocent have nothing to fear.'],
  ['B','Den Satz hab ich als Kind auch gehört.','I heard that one as a kid, too.']]},
 {id:'boot2',k:[2,2],w:f=>f.boot===2,z:[
  ['L','Irgendwo da draußen fährt jetzt ein Boot, das keiner sucht.','Somewhere out there is a boat no one’s looking for.'],
  ['C','Ich habe niemandem davon erzählt, Kael. Aber sagt mir, dass Ihr einen Grund hattet.','I haven’t told anyone, Kael. But please tell me you had a reason.'],
  ['K','Ich weiß es selbst nicht genau.','I’m not sure myself.'],
  ['B','Der ehrlichste Satz seit Weidenau.','Most honest thing anyone’s said since Weidenau.']]},
 {id:'gunnar',k:[2,2],w:f=>f.gunnar,z:[
  ['L','Der Riese am Pass hatte eine Karte. Der Weg darauf führt zu meinem Kloster.','The giant at the pass had a map. The path on it leads to my monastery.'],
  ['C','Auch der Feind braucht Karten.','The enemy needs maps, too.'],
  ['B','Zu einem Kloster? Wollte er beten?','To a monastery? What, was he going to pray?']]},
 {id:'laterne',k:[2,2],w:f=>f.bertold,z:[
  ['C','Gut, dass das Irrlicht im Moor keinen mehr ins Wasser lockt.','At least that light in the bog won’t lure anyone into the water now.'],
  ['L','Ich bin ihm ein Stück gefolgt, Cassian. Es stand genau da, wo der Boden fest war.','I followed it for a bit, Cassian. It stood right where the ground was firm.'],
  ['C','Das... war sicher Zufall.','That... must have been a coincidence.']]},
 {id:'oda',k:[2,2],w:f=>f.oda,z:[
  ['L','Mutter Oda hat mich lesen gelehrt. Sie hat mich nie belogen, Kael.','Mother Oda taught me to read. She has never lied to me, Kael.'],
  ['C','Vielleicht irrt sie sich nur. Manche Menschen haben zu viel Mitleid.','Maybe she’s just mistaken. Some people have too much compassion.'],
  ['L','Davon kann man nicht zu viel haben.','There’s no such thing.']]},
 {id:'gesa',k:[2,2],w:f=>f.gesa&&!(f.fq_o3>=2),z:[
  ['L','Die Witwe Gesa schläft im Stall. Neben ihrem eigenen Haus.','Widow Gesa sleeps in the barn. Right next to her own house.'],
  ['C','Das klärt sich bestimmt. Der Orden schreibt genau auf, was wem gehört.','I’m sure that will be sorted out. The Order keeps careful records of who owns what.'],
  ['B','Stimmt. Damit er weiß, was ihm noch fehlt.','True. That way it knows what it hasn’t got yet.']]},
 {id:'reiter',k:[2,3],w:f=>f.reiter1,frei:1,z:[
  ['C','Seit den Schattenreitern zittern mir die Hände. Sagt es bitte keinem.','My hands haven’t stopped shaking since the Shadow Riders. Please don’t tell anyone.'],
  ['B','Meine auch. Und ich sag es jedem.','Mine too. And I’m telling everyone.']]},
 {id:'glas',k:[2,2],w:f=>f.daemAuge,z:[
  ['L','Trägst du das schwarze Glas noch bei dir?','Are you still carrying that black glass?'],
  ['K','Es ist nur ein Beweisstück.','It’s just evidence.'],
  ['C','Dann sollten wir es Bruder Benedikt geben. Bald.','Then we should give it to Brother Benedikt. Soon.'],
  ['N','*läuft heute lieber auf der anderen Seite*','*would rather walk on the other side today*']]},
 {id:'heddaGut',k:[2,2],w:f=>f.kreisHilfe,frei:1,z:[
  ['L','Zwei Tränke, Kael. Heute Nacht schläft dafür ein Kind ohne Fieber.','Two potions, Kael. Because of them, a child will sleep without a fever tonight.'],
  ['C','Ich habe nichts gesehen. Ich übe das noch.','I didn’t see anything. I’m still practicing that.'],
  ['B','Fürs erste Mal gar nicht schlecht, Junge.','Not bad for a first try, lad.']]},
 {id:'heddaSchlecht',k:[2,2],w:f=>f.kreisVerrat,z:[
  ['L','Hedda hat uns nur gebeten, nicht hinzusehen.','All Hedda asked was that we look away.'],
  ['C','Wir haben den Befehl befolgt. Das ist nicht immer leicht.','We followed orders. It isn’t always easy.'],
  ['B','Doch, Junge. Es ist viel zu leicht.','Yes it is, lad. It’s far too easy.']]},
 {id:'lyrabrief',k:[2,2],w:f=>f.bericht&&!f.hexe,z:[
  ['L','Ich habe Mutter Oda geschrieben. Dass ich nicht weiß, wie lange ich das hier noch kann.','I wrote to Mother Oda. That I don’t know how much longer I can do this.'],
  ['C','Gebt den Brief dem Boten des Ordens. Er reitet jeden Abend nach Aurenhall.','Give the letter to the Order’s courier. He rides to Aurenhall every evening.'],
  ['B','Und wer liest ihn dort zuerst?','And who gets to read it there first?']]},
 {id:'nebel',k:[2,2],map:'wald',leer:1,w:()=>1,z:[
  ['C','In diesem Nebel sieht man kaum die eigenen Stiefel.','You can barely see your own boots in this fog.'],
  ['L','Und trotzdem hat hier jemand einen Weg freigeschnitten.','And yet someone has cleared a path here.'],
  ['K','Leise. Wir sind nicht allein.','Quiet. We’re not alone.']]},
 {id:'kalt',k:[2,3],map:'pass',leer:1,frei:1,w:()=>1,z:[
  ['B','Mir frieren die Zehen ab.','My toes are freezing off.'],
  ['C','Eure Stiefel haben Löcher, Brann.','Your boots have holes in them, Brann.'],
  ['B','Die sind für den Sommer. Da war ich noch dankbar.','Those are for summer. I was grateful for them back then.']]},
 /* Kapitel 3 */
 {id:'kamille',k:[3,3],w:f=>f.hexe,z:[
  ['I','Der Korb der Hexe hat nach Kamille gerochen. Nur nach Kamille.','The witch’s basket smelled of chamomile. Only chamomile.'],
  ['C','Gift riecht oft harmlos, Schwester.','Poison often smells harmless, Sister.'],
  ['I','Ich bin Heilerin, Hauptmann. Kamille ist Kamille.','I’m a healer, Captain. Chamomile is chamomile.']]},
 {id:'ivette',k:[3,3],w:f=>f.hexe,frei:1,z:[
  ['I','Darf ich fragen, warum mich alle so ansehen?','May I ask why everyone keeps looking at me like that?'],
  ['B','Weil dich der Hohepriester schickt.','Because the High Priest sent you.'],
  ['C','Das ist doch eine Ehre!','But that’s an honor!'],
  ['B','Darum ja.','Exactly.']]},
 {id:'lyraFort',k:[3,3],w:f=>f.hexe,z:[
  ['B','Still geworden, ohne Lyra.','It’s gone quiet without Lyra.'],
  ['C','Sie kommt wieder. Das Licht lässt niemanden allein.','She’ll come back. The Light leaves no one alone.'],
  ['B','Das Licht vielleicht nicht. Wir schon.','Maybe the Light doesn’t. We did.'],
  ['K','Sie wollte gehen. Reden wir von etwas anderem.','She wanted to go. Let’s talk about something else.']]},
 {id:'archivar',k:[3,3],w:f=>f.archivar,frei:1,z:[
  ['C','Der Archivar hat noch als Knochenmann Namen aufgeschrieben. Wozu?','The archivist was still writing down names as a pile of bones. What for?'],
  ['I','Damit jemand weiß, dass es sie gab.','So someone would know they existed.'],
  ['B','Kluges Mädchen.','Clever girl.']]},
 {id:'koloss',k:[3,3],w:f=>f.koloss,z:[
  ['B','Der Koloss im Kerker kannte deinen Namen.','The colossus in the dungeon knew your name.'],
  ['C','Schatten lauschen. So lernen sie Namen.','Shadows listen. That’s how they learn names.'],
  ['B','Er hat ihn gerufen wie einer, der dich schon als Kind gekannt hat.','He called it like someone who knew you as a child.'],
  ['K','Genug davon.','That’s enough.']]},
 {id:'knie1',k:[3,3],w:f=>f.severus2===1,frei:1,z:[
  ['B','Du hast lange gekniet.','You were on your knees a long time.'],
  ['C','Vor seinem König kniet man.','One kneels before one’s king.'],
  ['B','Hab ich auch mal. Von da unten sieht man nur Schuhe.','I did that once. All you see from down there is shoes.']]},
 {id:'knie2',k:[3,3],w:f=>f.severus2===2,frei:1,z:[
  ['C','Ihr habt dem König widersprochen. Laut. Im Thronsaal.','You contradicted the king. Out loud. In the throne room.'],
  ['K','War es falsch?','Was it wrong?'],
  ['C','Ich weiß nur, dass ich mich nie getraut hätte.','All I know is that I’d never have dared.'],
  ['B','Dafür geb ich dir ein Bier aus, {Kleiner|Kleine}.','I’m buying you a beer for that, kid.']]},
 {id:'saat',k:[3,4],w:f=>f.saatbuch,frei:1,z:[
  ['C','Das schwarze Buch muss eine Fälschung sein.','That black book must be a forgery.'],
  ['B','Wer fälscht ein Buch und versteckt es dann hinter dem letzten Regal?','Who forges a book and then hides it behind the last shelf?'],
  ['C','...Jemand sehr Dummes.','...Someone very stupid.'],
  ['B','Oder keiner.','Or no one.']]},
 {id:'kasse',k:[3,4],w:f=>f.kasse,frei:1,z:[
  ['B','Tausend Gold für ein leeres Dorf. Ich war mein Leben lang zu billig.','A thousand gold for an empty village. I’ve been too cheap my whole life.'],
  ['C','Das Geld ist für die Siedler. Es muss für die Siedler sein.','The money is for the settlers. It has to be for the settlers.'],
  ['B','Sag es noch dreimal, Junge. Vielleicht hilft es.','Say it three more times, lad. Maybe it’ll help.']]},
 {id:'lind1',k:[2,3],w:f=>f.fam===1,frei:1,z:[
  ['C','Zweihundert Gold für einen Inquisitor. Und er hat sie einfach genommen.','Two hundred gold for an inquisitor. And he just took it.'],
  ['B','Willkommen in der Welt, Junge.','Welcome to the world, lad.'],
  ['C','Ich dachte immer, die nehmen nichts.','I always thought they couldn’t be bought.']]},
 {id:'lind3',k:[2,3],w:f=>f.fam===3,z:[
  ['B','Die Familie Lind hat dir vertraut.','The Lind family trusted you.'],
  ['K','Sie sind geflohen. Wer flieht, hat einen Grund.','They were running. People run for a reason.'],
  ['B','Ja. Uns.','Yeah. Us.']]},
 {id:'spuren',k:[3,3],map:'klamm',w:f=>f.klamm,frei:1,z:[
  ['B','Kleine Fußspuren. Und große, dicht daneben.','Small footprints. And big ones, right beside them.'],
  ['C','Die Schatten treiben ihre Gefangenen vor sich her.','The shadows are driving their prisoners ahead of them.'],
  ['B','Wer treibt, läuft hinten. Die hier gehen Hand in Hand.','If you’re driving someone, you walk behind. These two were holding hands.']]},
 {id:'wappen',k:[2,4],leer:1,frei:1,w:f=>f.cassian,z:[
  ['S','Warum putzt du dein Wappen jeden Morgen, Hauptmann?','Why do you polish that crest every morning, Captain?'],
  ['C','Damit jeder sieht, wofür ich stehe.','So everyone can see what I stand for.'],
  ['S','Meins hat auch geglänzt. Bis es keiner mehr kennen wollte.','Mine used to shine, too. Until no one wanted to know it.']]},
 {id:'frosch',k:[2,4],leer:1,frei:1,w:f=>f.cassian,z:[
  ['C','Muss die Hexe unbedingt hinter mir gehen?','Does the witch really have to walk behind me?'],
  ['M','Keine Angst, Blechbüchse. Frösche mache ich nur bei Vollmond.','Don’t worry, tin can. I only do frogs at full moon.'],
  ['C','Und wann ist der?','And when is that?'],
  ['M','Quak.','Ribbit.']]},
 {id:'boerse',k:[2,4],leer:1,frei:1,w:f=>f.cassian,z:[
  ['C','Meine Börse ist weg!','My purse is gone!'],
  ['R','Die lag am Feuer, Hauptmann. Ich habe sie für Euch bewacht.','You left it by the fire, Captain. I’ve been guarding it for you.'],
  ['C','Es fehlen drei Münzen.','There are three coins missing.'],
  ['R','Bewachen kostet.','Guarding isn’t free.']]},
 /* Kapitel 4, noch mit Siegel */
 {id:'brei',k:[4,4],map:'hoehle',w:f=>!f.endB,z:[
  ['I','Es riecht nach Haferbrei. Kochen Schatten denn?','I smell porridge. Do shadows cook?'],
  ['C','Vielleicht halten sie hier Gefangene.','Maybe they’re keeping prisoners here.'],
  ['I','Und kochen ihnen Frühstück?','And making them breakfast?'],
  ['C','...Bleibt hinter mir, Schwester.','...Stay behind me, Sister.']]},
 /* Nach dem Siegel, auf dem Weg nach Aurenhall */
 {id:'gesichter',k:[4,4],w:f=>f.endB&&f.route,frei:1,z:[
  ['L','Wie ist es, alles wieder zu sehen?','What’s it like, seeing everything again?'],
  ['K','Voll. Überall sind Gesichter.','Crowded. There are faces everywhere.'],
  ['L','Das geht nicht mehr weg. Zum Glück.','That won’t go away. Thank goodness.']]},
 {id:'recht',k:[4,4],w:f=>f.endB&&f.route&&f.cassianTreue===2,frei:1,z:[
  ['C','Ich habe Euch jeden Tag recht gegeben, Kael. Auch als Ihr falsch lagt.','I told you that you were right every single day, Kael. Even when you were wrong.'],
  ['K','Ich wollte es ja hören.','I wanted to hear it.'],
  ['C','Ab jetzt sage ich Euch, wenn ich zweifle.','From now on, I’ll tell you when I have doubts.']]},
 {id:'langsam',k:[4,4],w:f=>f.endB&&f.route,frei:1,z:[
  ['T','Du läufst langsamer als früher.','You walk slower than you used to.'],
  ['K','Ich sehe mich um. Das habe ich lange nicht gemacht.','I’m looking around. I haven’t done that in a long time.'],
  ['T','Dann nimm dir Zeit. Aurelian läuft nicht weg.','Then take your time. Aurelian isn’t going anywhere.']]},
 {id:'poliert',k:[4,4],w:f=>f.endB&&f.route,frei:1,z:[
  ['I','Die Siegel in der Kathedrale. Ich habe sie jeden Morgen poliert.','The seals in the cathedral. I polished them every morning.'],
  ['M','Dann weißt du ja, wo man draufhauen muss.','Then you’ll know where to hit them.'],
  ['I','...Ja. Das weiß ich.','...Yes. I do.']]}
];
for(const r of UW_REDEN){for(const z of r.z)I18N_D[z[1]]=z[2];r.ids=[...new Set(r.z.map(z=>UW_WER[z[0]]))]}
Object.assign(I18N_D,{'Gespräche unterwegs':'Talk on the road'});

/* ---------- Auswahl ---------- */
const uwOrtOk=()=>S&&mode==='walk'&&!S.tt&&!S.rb&&S.map!=='dom';
const uwPasst=r=>S.chap>=r.k[0]&&S.chap<=r.k[1]&&(!r.map||r.map===S.map)&&r.ids.every(has)&&(r.frei||!brSeite()||!(r.ids.includes('kael')||r.ids.includes('cassian')))&&!!r.w(S.flags);
// Merkt sich, wann ein Anlass eingetreten ist. Alte Spielstände haben alles zugleich, dann gilt die Reihenfolge der Liste.
function uwMerken(){
  const u=S.uw=S.uw||{t:{},g:{},n:0};
  for(const r of UW_REDEN)if(!r.leer&&u.t[r.id]==null&&r.w(S.flags))u.t[r.id]=S.clk||0;
  return u}
function uwWahl(){
  const u=uwMerken();if(u.n<UW_PAUSE)return null;
  let b=null;
  for(const r of UW_REDEN){if(r.leer||u.g[r.id]||!uwPasst(r))continue;
    if(u.t[r.id]&&(S.clk||0)-u.t[r.id]<UW_NACH_TAT)return null;// gerade erst passiert: kurz sacken lassen, dann darüber reden
    if(!b||u.t[r.id]>=u.t[b.id])b=r}
  if(b||u.n<UW_PAUSE_LEER)return b;
  return UW_REDEN.find(r=>r.leer&&!u.g[r.id]&&uwPasst(r))||null}
{const alt=onStep;onStep=async function(){
  const karte=S&&S.map,r=await alt();
  if(!S||!uwOrtOk())return r;
  if(UW.S!==S||UW.map!==S.map||karte!==S.map){UW.S=S;UW.map=S.map;UW.ort=0}
  UW.ort++;const u=uwMerken();
  if(UW.r)return r;
  u.n++;
  if(OPT.uw!==0&&UW.ort>=UW_NACH_ORT&&!B&&!stack.length){const w=uwWahl();if(w)uwStart(w)}
  return r}}

/* ---------- Sprechblase ---------- */
const UW={S:null,map:null,ort:0,r:null,st:null,i:0,rest:0,el:null,mund:null,weg:0};
function uwStart(r){UW.r=r;UW.st=S;UW.i=0;UW.rest=0;UW.weg=0;uwZeile()}
function uwEnde(){UW.r=null;if(UW.el)UW.el.classList.remove('an')}
const uwDauer=t=>Math.max(2400,1100+t.length*[75,58,50,50][OPT.txt??1]);
function uwZeile(){
  const[wer,de]=UW.r.z[UW.i],m=S.party.find(x=>x.id===UW_WER[wer]);if(!m)return uwEnde();
  if(!UW.el){UW.el=document.createElement('div');UW.el.setAttribute('role','status');document.getElementById('screen').appendChild(UW.el)}
  const text=gT(de),d=UW.el;
  d.innerHTML=`<canvas width="64" height="60"></canvas><div><b>${esc(gT(m.n))}</b><p>${esc(text)}</p></div>`;
  // Mund auf und zu: beide Bilder einmal zeichnen, danach nur noch umschalten
  const ex=exprOf(de),bilder=[0,1].map(k=>{const c=document.createElement('canvas');c.width=64;c.height=60;drawPortrait(c,{o:lookOf(m)},0,ex,k);return c});
  const uc=d.querySelector('canvas');uc.width=bilder[0].width;uc.height=bilder[0].height;uc.className=bilder[0].className;UW.mund={c:uc.getContext('2d'),bilder,k:-1};
  // Steht Kael oben im Bild, rückt die Blase nach unten
  d.className='uw nt'+(P.py-auKamera()[1]<H*.4?' unten':'');
  UW.rest=UW.ges=uwDauer(text);mumBurst(m.n,text)}
// Läuft in jedem Bild (Aufruf in js/start.js)
function uwTick(dt){if(slUhr(dt))return;
  if(!UW.r)return;
  if(UW.st!==S||OPT.uw===0||!S||mode==='title'||S.tt||S.rb||S.map==='dom'||S.chap>UW.r.k[1]||!UW.r.ids.every(has))return uwEnde();
  const frei=mode==='walk'&&!busy&&!stack.length&&fade<.05&&!B;
  // Kurz warten, bevor es nach einer Unterbrechung weitergeht
  if(!frei){UW.weg=350;UW.el.classList.remove('an');return}
  if(UW.weg>0){UW.weg-=dt;return}
  UW.el.classList.add('an');
  UW.el.classList.toggle('tief',!!UI.querySelector('.toast'));
  UW.rest-=dt;
  const redet=UW.ges-UW.rest<UW.ges*.6,k=redet&&Math.floor(now/130)%2?1:0,M=UW.mund;
  if(M.k!==k){M.k=k;M.c.clearRect(0,0,M.c.canvas.width,M.c.canvas.height);M.c.drawImage(M.bilder[k],0,0)}
  if(UW.rest>0)return;
  if(++UW.i<UW.r.z.length)return uwZeile();
  const u=uwMerken();u.g[UW.r.id]=1;u.n=0;uwEnde()}
