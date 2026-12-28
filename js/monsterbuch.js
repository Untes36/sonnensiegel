// Sunseal · Monsterbuch mit zwei Seiten (früher „Bestiarium“)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach allen Dateien, die EN oder LORE ergänzen, vor start.js).
/* Vorderseite: was der Orden behauptet (LORE[id][0]). Rückseite: die Wahrheit, sie schreibt sich durch die Risse im Siegel.
   Opfer des Siegels (Menschen und Tiere, die Kael als Schatten sieht) haben drei Zeilen: zwei Andeutungen, dann LORE[id][1] mit
   Namen und Bild. Die dritte Zeile kommt erst mit allen Rissen (RISS_N) oder ohne Siegel.
   Echte Wesen und Menschen haben eine Zeile (LORE[id][1]).
   Neuer Gegner: LORE[id]=[Orden, Wahrheit] genügt. Andeutungen und Schwelle kommen, wenn gewünscht, in MB_OPFER oder MB_ECHT.
   Wer bei einer Kopfgeldjagd verschont wurde (kopfgeld.js), hat seine Rückseite sofort ganz.
   Im Spielstand: S.bes[id].w = höchste erreichte Stufe (bleibt im Neuen Spiel+), .g = Stufe, die schon gelesen wurde. */

/* ---------- Texte ---------- */
// Kapitel, in dem man ihnen begegnet: ab so vielen Rissen erscheinen Zeile 1 und 2
const MB_AB=[null,[2,9],[7,14],[12,18],[16,20]];
// Opfer: k Kapitel, r passende Risse (ein Fund davon zählt wie MB_FUND zusätzliche Risse), z zwei Andeutungen [Deutsch, Englisch]
const MB_FUND=4;
const MB_OPFER={
 hund:{k:1,z:[['Um seinen Hals hängt ein Strick mit einem Knoten.','There is a rope around its neck, tied in a knot.'],['Er stand vor einer Haustür.','It was standing in front of a door.']]},
 laeufer:{k:1,r:['vogel','seite'],z:[['Er hatte Erde unter den Fingernägeln.','He had soil under his fingernails.'],['In seinem Bündel waren Brot und ein Paar kleine Schuhe.','In his bundle were bread and a pair of small shoes.']]},
 laeuferin:{k:1,r:['puppe'],z:[['Das Kreischen war ein Name. Immer derselbe.','The shrieking was a name. Always the same one.'],['Sie sah sich beim Laufen um. Nicht nach uns.','She kept looking back as she ran. Not at us.']]},
 grau:{k:1,z:[['Er stützte sich auf einen Stock.','He was leaning on a stick.'],['Die Flüche waren ein Gebet. Ich kenne es auch.','The curses were a prayer. I know it, too.']]},
 hirte:{k:1,r:['brot','brief'],z:[['Er roch nach Schafwolle.','He smelled of sheep’s wool.'],['In seiner Tasche steckte ein Brief. „Liebe Mutter“, fing er an.','There was a letter in his pocket. It began: “Dear Mother.”']]},
 ratte:{k:3,z:[['Kleiner, als sie im Bericht steht.','Smaller than the report says.'],['Sie wollte nur an den Napf.','It only wanted to get at the bowl.']]},
 gefangen:{k:3,r:['gerd'],z:[['Er hat uns mit Namen angesprochen.','He called us by name.'],['Die Ketten sind neu. Die Handgelenke darin sind dünn.','The chains are new. The wrists inside them are thin.']]},
 fluester:{k:3,r:['heilerin'],z:[['Das Flüstern hatte eine Melodie.','The whispering had a melody.'],['Es war ein Wiegenlied.','It was a lullaby.']]},
 koloss:{k:3,r:['kette'],z:[['Seine Hände waren voller alter Brandnarben.','His hands were covered in old burns.'],['Auf jeder Kette ist dasselbe Schmiedezeichen.','Every chain bears the same smith’s mark.']]},
 netz:{k:2,r:['boot'],z:[['Die Finsternis roch nach Tang.','The darkness smelled of seaweed.'],['Das Netz war geflickt. Viele Male, sehr sorgfältig.','The net had been mended. Many times, with great care.']]},
 gischt:{k:2,r:['boot'],z:[['Es war Salz. Ganz gewöhnliches Salz.','It was salt. Quite ordinary salt.'],['Sie stand zwischen uns und den Booten.','She stood between us and the boats.']]},
 salz:{k:2,r:['boot'],z:[['Er hatte Sägespäne im Bart.','He had sawdust in his beard.'],['Das Boot hinter ihm war noch nicht fertig.','The boat behind him wasn’t finished yet.']]},
 hauke:{k:2,r:['muschel'],z:[['Er hat nicht angegriffen. Er stand nur auf dem Steg.','He didn’t attack. He just stood on the pier.'],['Er trug eine Kette aus Muscheln, von Kinderhand gefädelt.','He wore a string of shells, threaded by a child’s hand.']]},
 schnee:{k:2,r:['karte'],z:[['Im Schnee waren Fußspuren. Große und kleine.','There were footprints in the snow. Big ones and small ones.'],['Die Hand, die er ausstreckte, war blau vor Kälte.','The hand it reached out was blue with cold.']]},
 frostwolf:{k:2,z:[['Er bellte. Wölfe bellen nicht.','It barked. Wolves don’t bark.'],['Er trieb sie zusammen wie eine Herde.','It was rounding them up like a flock.']]},
 frosttroll:{k:2,z:[['Er trug eine Axt für Holz, nicht für den Krieg.','He carried an axe made for wood, not for war.'],['Vom Stiel blätterte Farbe. Das Blau der Sonnenburg.','Paint was flaking off the handle. The blue of Sunhold.']]},
 gunnar:{k:2,r:['karte'],z:[['Er kannte jeden Stein auf dem Weg.','He knew every stone on the path.'],['Er zählte leise mit. Bis zwanzig.','He was counting under his breath. Up to twenty.']]},
 moorleiche:{k:2,r:['torf'],z:[['Für eine Leiche atmete sie schwer.','For a corpse, it was breathing hard.'],['Der Schlamm ging nur bis zu den Knien. Darüber war Arbeitskleidung.','The mud only came up to the knees. Above it were work clothes.']]},
 sumpfhexe:{k:2,z:[['Ihre Finger waren rissig vom Schilf.','Her fingers were cracked from the reeds.'],['Der Korb am Ufer war halb fertig.','The basket on the bank was half finished.']]},
 irrlicht2:{k:2,r:['laterne'],z:[['Das Licht ging nie dorthin, wo es tief war.','The light never went where the water was deep.'],['Jemand trug es. Mit ausgestrecktem Arm.','Someone was carrying it, at arm’s length.']]},
 bertold:{k:2,r:['laterne'],z:[['Er bat uns, leise zu sein.','He asked us to be quiet.'],['In seinem Fenster stand ein Licht. Jede Nacht.','There was a light in his window. Every night.']]},
 dorn:{k:3,r:['buch'],z:[['Das Gift roch nach Kamille.','The poison smelled of chamomile.'],['Im Korb lagen Blätter, nach Sorten gebunden.','There were leaves in the basket, tied up by kind.']]},
 pilz:{k:3,z:[['Er hatte ein Messer. Es war kürzer als mein Daumen.','He had a knife. It was shorter than my thumb.'],['Der Korb war erst halb voll.','The basket was only half full.']]},
 hexe:{k:3,r:['buch'],z:[['In ihrem Kessel war Tee.','There was tea in her cauldron.'],['Neben dem Herd stand eine Reihe kleiner Becher.','A row of little cups stood beside the stove.']]},
 hungerschatten:{k:3,r:['aubrot','aubann'],z:[['Er trug einen Teller unter dem Arm.','He was carrying a plate under his arm.'],['Seine Hände hatten Schwielen. Vom Säcketragen.','His hands were calloused. From carrying sacks.']]},
 fackelgeist:{k:3,r:['aubann'],z:[['Ihre Hände rochen nach Lauge.','Her hands smelled of lye.'],['Sie hielt die Fackel hoch, damit andere den Weg sehen.','She held the torch high so that others could see the way.']]},
 schattenpaar:{k:3,r:['auduett'],z:[['Der eine Kopf hat den anderen beim Namen gerufen.','One head called the other by name.'],['Die Leiter war alt und oft geflickt. Es war eine Laternenleiter.','The ladder was old and often mended. It was a lamplighter’s ladder.']]},
 hungerkoenigin:{k:3,r:['auschuerze','auasche'],z:[['Auf der Schürze war ein Apfel gestickt.','There was an apple embroidered on the apron.'],['Sie hat aufgepasst, dass keine Schüssel umfällt.','She was careful not to knock over a single bowl.']]},
 kgghul:{k:2,r:['banner'],z:[['Er pustete den Staub von jedem Schädel.','It blew the dust off every skull.'],['Die Löcher waren alle gleich tief.','The holes were all the same depth.']]},
 kgwurm:{k:2,r:['karte'],z:[['Die hinteren Beine trugen Fäustlinge.','The legs at the back wore mittens.'],['Jemand hat gezählt. Immer wieder von vorn.','Someone was counting. Over and over again.']]},
 kgsack:{k:3,r:['gerd'],z:[['Er hat den Sack abgestellt, als wäre er aus Glas.','He set the sack down as if it were made of glass.'],['Aus dem Sack kam ein Lied. Er hat mitgesummt.','A song came from the sack. He was humming along.']]},
 kgjaegerin:{k:3,z:[['Ihre Pfeile trafen immer nur einen von uns.','Her arrows only ever sought one of us.'],['Auf ihrem Zettel war eine Sonne gemalt.','There was a sun painted on her piece of paper.']]},
 horn:{k:4,z:[['Die Hörner waren aus Holz und Eisen. Er hielt sie in der Hand.','The horns were wood and iron. He was holding them.'],['Er wich keinen Schritt zurück. Hinter ihm hat jemand geweint.','He didn’t give an inch. Someone was crying behind him.']]},
 kerze:{k:4,z:[['Der grelle Schein war eine Kerze.','The glaring light was a candle.'],['Sie hielt die Hand davor, damit sie nicht ausgeht.','She was shielding it with her hand so it wouldn’t go out.']]},
 tarek:{k:3,r:['tarek','tbuch'],z:[['Er hat nie zuerst zugeschlagen.','He never struck first.'],['Er roch nach Äpfeln. Ich weiß nicht, warum ich das weiß.','He smelled of apples. I don’t know how I know that.']]}
};
// Echte Wesen und Menschen: ab so vielen Rissen steht die Rückseite da (sonst MB_ECHT_AB), r passende Risse,
// a neue Vorderseite, b neue Rückseite [Deutsch, Englisch], ok: der Orden hat hier nicht gelogen
const MB_ECHT_AB=6;
const MB_ECHT={
 adalbert:{ab:8,r:['buch']},gbglocke:{ab:8},gbstern:{ab:8},gbspiegel:{ab:14},hznamenlos:{ab:9},hzglaeubiger:{ab:14},
 bandit:{ab:2,ok:1,b:['Wegelagerer. Die meisten hatten einen Hof, bis die Straße mehr einbrachte.','Highwaymen. Most of them had a farm, until the road paid better.']},
 banditin:{ab:2,ok:1,b:['Eine Räuberin mit Speer und Sand in der Tasche. Sie zielt auf den Geldbeutel, nicht auf das Herz.','A robber with a spear and a pocketful of sand. She aims for the purse, not the heart.']},
 raeuber:{ab:3,ok:1,b:['Ein ehemaliger Ritter. Den Eid hat er weggeworfen, das Schwert behalten.','A former knight. He threw away the oath and kept the sword.']},
 jost:{ab:3,ok:1,b:['Der Schwarze Jost. Er raubt Händler aus und macht kein Geheimnis daraus. Das ist mehr, als man vom Orden sagen kann.','Black Jost. He robs merchants and makes no secret of it. That is more than can be said of the Order.']},
 schleim:{ab:1,ok:1},kroete:{ab:2,ok:1,b:['Eine Kröte so groß wie ein Kalb. Ihre Haut ist giftig. Daran ist nichts gelogen.','A toad the size of a calf. Its skin is poisonous. There is no lie in that.']},
 spinne:{ab:3,ok:1},wyrm:{ab:5,ok:1},schlick:{ab:5,ok:1},krabbe:{ab:5,ok:1},
 flatter:{ab:3,ok:1,b:['Riesige Fledermäuse. Sie mögen kein Licht, auch kein heiliges.','Giant bats. They don’t like light, holy or otherwise.']},
 golem:{ab:6,ok:1,b:['Lebender Fels aus den Klammwänden. Er will nur, dass niemand auf ihm herumklettert.','Living rock from the gorge walls. It just wants people to stop climbing on it.']},
 schrat:{ab:7,ok:1},skelett:{ab:5},harpyie:{ab:5,ok:1},
 scheuche:{ab:2},rostwache:{ab:3},glutgeist:{ab:6,r:['banner']},eisgeist:{ab:6,r:['karte']},moorhexe:{ab:6},nebeleule:{ab:7},alraune:{ab:9,r:['buch']},fangbluete:{ab:7,ok:1},buchbeisser:{ab:10},
 eisenjungfrau:{ab:9,r:['kette']},kristallskorpion:{ab:7,ok:1},grabwicht:{ab:8},grottenolm:{ab:12},marmorengel:{ab:18},
 sirene:{ab:5,r:['muschel']},sirenep:{ab:6},sirenem:{ab:8},
 urdrache:{ab:12,b:['Vharn, der Urdrache. Er hat Könige und Orden kommen und gehen sehen. Keiner war ihm einen Namen wert.','Vharn, the Elder Dragon. He has seen kings and orders come and go. Not one was worth a name to him.']},
 kraehe:{ab:3},kraehenkoenigin:{ab:4,r:['puppe']},aschhund:{ab:5,r:['banner']},aschwurm:{ab:6,r:['banner']},wurzler:{ab:9,r:['buch']},
 tinte:{ab:9},archivar:{ab:12},steinwaechter:{ab:10,r:['morla']},minenwyrm:{ab:7},huegelkoenig:{ab:8},
 ungenannt:{ab:9},wiegenkind:{ab:9},rittertobi:{ab:9},
 gkecho:{ab:7,r:['gklied']},runhild:{ab:6,r:['gkbruecke']},grimbald:{ab:9},balduin:{ab:9,r:['gkeschgrund']},heimweh:{ab:9,r:['gkheimweh']},
 wvesper:{ab:7,r:['banner']},wilvar:{ab:12},wlinnar:{ab:8,r:['hain']},wmarun:{ab:8,r:['boot']},wodrun:{ab:12},wysmera:{ab:12},wrhovan:{ab:9,r:['hain']},
 rwblut:{ab:9,r:['hain']},rwbleich:{ab:9,r:['hain']},rwkette:{ab:9,r:['zwinger']},
 silberjaeger:{ab:7},silberjaegerin:{ab:7},silberveteran:{ab:9},silbermeisterin:{ab:10},
 vampirjaeger:{ab:7,r:['buch']},vampirjaegerin:{ab:7},vampirveteran:{ab:9,r:['buch']},vampirmeister:{ab:10},
 abwanka:{ab:3,ok:1},abmarit:{ab:8,r:['ablind']},abfischer:{ab:8},
 kgkeiler:{ab:1,ok:1},kgfaehr:{ab:3,ok:1},kghirsch:{ab:10,r:['hain','morla']},
 schatten:{ab:5},nachtmahr:{ab:6},schattenhund:{ab:5},schattenreiter:{ab:8},
 kultist:{ab:9,r:['ignacius','ritual']},kultistin:{ab:9,r:['wiegenlied']},
 werwolf:{ab:9,r:['hain']},werwolfalt:{ab:11,r:['hain']},vampir:{ab:12},vampirin:{ab:10},halbwolf:{ab:7},halbwoelfin:{ab:7},
 wolfsritter:{ab:14,r:['zwinger']},wolfsritterin:{ab:14,r:['zwinger']},kriegswolf:{ab:14,r:['zwinger']},wulfhart:{ab:16},
 knochenbanner:{ab:9,r:['sigrun']},dornmutter:{ab:10,r:['morla']},sternkoloss:{ab:10},sturmkoenigin:{ab:10},arenawyrm:{ab:8},
 lyra:{ab:17,r:['oda','gebet']},veit:{ab:12,r:['banner']},
 kasimir:{ab:14,a:['Bruder Kasimir, Inquisitor der Kathedrale. Ein Vorbild an Glauben und Strenge.','Brother Kasimir, inquisitor of the cathedral. A model of faith and discipline.']},
 ritter:{ab:16,a:['Ein Ritter des Sonnenordens. Er schützt die Schwachen vor den Schatten.','A knight of the Sun Order. He protects the weak from the shadows.'],b:['Ein Ritter des Sonnenordens. Auch er trägt ein Siegel. Auch er sieht nur, was er sehen soll.','A knight of the Sun Order. He wears a seal, too. And he, too, sees only what he is meant to see.']},
 inquis:{ab:16,a:['Ein Inquisitor der Kathedrale. Er erkennt die Verderbnis, bevor sie sich zeigt.','An inquisitor of the cathedral. He recognizes corruption before it shows itself.']},
 waechter:{ab:18,a:['Ein Wächter des heiligen Altars. Nur die Reinsten werden dafür erwählt.','A guardian of the holy altar. Only the purest are chosen.']},
 kellerratte:{ab:3,ok:1},rattenkoenig:{ab:9,r:['aubrot']},torhauptmann:{ab:14,r:['aufalle']},
 kritter:{ab:18,a:['Ein Ritter des Königs, dem Sonnenthron treu bis in den Tod.','A knight of the king, loyal to the Sun Throne unto death.'],b:['Ein Ritter des Königs. Er fragt nie, wohin die Leute aus den leeren Dörfern gegangen sind.','A knight of the king. He never asks where the people from the empty villages went.']},
 magnus:{ab:22,a:['Feldherr Magnus, das Schwert des Ordens. Er hat nie gezweifelt.','Lord Marshal Magnus, the sword of the Order. He has never doubted.'],b:['Magnus, Kaels Vater. Er hat gesehen, was aus Livia wurde. Seitdem hält er sich am Licht fest.','Magnus, Kael’s father. He saw what became of Livia. He has clung to the Light ever since.']},
 aurelian:{ab:22},mondlose:{ab:22},
 benedikt:{ab:16,a:['Bruder Benedikt, ein treuer Diener des Lichts.','Brother Benedikt, a faithful servant of the Light.'],b:['Bruder Benedikt. Er glaubt jedes Wort, das er sagt. Das macht es nicht wahr.','Brother Benedikt. He believes every word he says. That doesn’t make it true.']},
 ignacius:{ab:14,r:['ignacius'],a:['Imperia, die Predigerin der Letzten Dämmerung. Eine Ketzerin, die den Tod der Sonne herbeibetet.','Imperia, preacher of the Last Dusk. A heretic who prays for the death of the sun.'],b:['Imperia. Sie hat gesehen, was der Orden im Namen der Sonne getan hat. Seitdem will sie die Sonne nicht mehr.','Imperia. She saw what the Order did in the name of the sun. Since then she has had no use for the sun.']}
};
// Kaels Randnotizen auf der Rückseite, je nachdem wie viel dort schon steht
const MB_NOTIZ={
 1:[['Wer hat das hier hineingeschrieben?','Who wrote this in here?'],['Schmierereien. Ich melde es dem Skriptorium.','Scribbles. I’ll report it to the scriptorium.'],['Gestern war diese Seite noch leer.','This page was blank yesterday.']],
 2:[['Ich habe die Seite herausgerissen. Sie ist wieder da.','I tore this page out. It’s back.'],['Die Schrift kommt mir bekannt vor.','I know this handwriting from somewhere.'],['Eine der beiden Seiten lügt.','One of these two pages is lying.']],
 3:[['Das ist meine Handschrift.','This is my handwriting.']],
 frei:[['Ich habe es selbst geschrieben. Jede Zeile.','I wrote it myself. Every line.'],['Ich wusste es. Irgendwo wusste ich es die ganze Zeit.','I knew. Somewhere, I knew all along.'],['Ich lese beide Seiten jetzt laut. Damit ich es nicht wieder vergesse.','I read both pages aloud now. So I don’t forget again.']],
 gnade:[['Ich habe {das Schwert|die Sense} gesenkt. Ich weiß nur nicht mehr, warum.','I lowered the {sword|scythe}. I just can’t remember why.'],['Ich sollte das durchstreichen. Morgen.','I ought to cross this out. Tomorrow.']],
 ok:[['Hier hat der Orden nicht gelogen.','The Order wasn’t lying about this one.']],
 echt:[['Das stand nicht im Lehrbuch.','That wasn’t in the textbook.'],['Warum hat uns das niemand gesagt?','Why did no one tell us this?']]
};
for(const id in MB_ECHT){const m=MB_ECHT[id],L=LORE[id]=[...(LORE[id]||['',''])];for(const[k,i]of[['a',0],['b',1]])if(m[k]){L[i]=m[k][0];I18N_D[m[k][0]]=m[k][1]}}
for(const id in MB_OPFER)for(const[d,e]of MB_OPFER[id].z)I18N_D[d]=e;
for(const k in MB_NOTIZ)for(const[d,e]of MB_NOTIZ[k])I18N_D[d]=e;
Object.assign(I18N_D,{
 'Monsterbuch':'Monster Book','Lehre des Ordens':'What the Order Teaches','Rückseite':'The Other Side',
 'Umblättern':'Turn page','Nächster Eintrag':'Next entry','Vorheriger Eintrag':'Previous entry','neu':'new',
 'Diese Seite ist leer.':'This page is blank.','Eine Zeile ist noch verborgen. Risse im Siegel machen sie lesbar.':'One line is still hidden. Cracks in the seal make it legible.',
 'Zwei Zeilen sind noch verborgen. Risse im Siegel machen sie lesbar.':'Two lines are still hidden. Cracks in the seal make them legible.',
 'Drei Zeilen sind noch verborgen. Risse im Siegel machen sie lesbar.':'Three lines are still hidden. Cracks in the seal make them legible.',
 'Dieses Buch gibt der Orden jedem Ritter mit. Vorn steht, was er über die Gegner lehrt. Die Rückseiten waren immer leer.':'The Order gives this book to every knight. The front of each page says what it teaches about the enemy. The backs have always been blank.',
 'Jetzt steht dort etwas. Mit jedem Riss im Siegel wird mehr davon lesbar. Du findest das Monsterbuch im Menü.':'Now there is something written there. With every crack in the seal, more of it becomes legible. You can find the Monster Book in the menu.',
 'Im Monsterbuch steht etwas Neues':'Something new in the Monster Book',
 'Ein Gelehrter zahlt für Wissen: 20 Gegnerarten im Monsterbuch.':'A scholar will pay for knowledge: 20 kinds of enemy in the Monster Book.',
 'Trage 30 Gegnerarten ins Monsterbuch ein.':'Record 30 kinds of enemy in the Monster Book.'
});
for(const[d,e]of[['Monsterbuch · {0} Einträge','Monster Book · {0} entries'],['Besiegt: {0}','Defeated: {0}'],['Gehört dazu: {0}','Linked find: {0}']]){
  const q=d.split('{0}').map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));I18N_RX.unshift({rx:new RegExp('^'+q.join('([\\s\\S]+?)')+'$'),names:['0'],en:e});
}

/* ---------- Wie viel steht auf der Rückseite? ---------- */
const mbOpfer=id=>!trueF(EN[id]);
const mbMax=id=>mbOpfer(id)?3:1;
// Nur Funde, die das Siegel schon zulässt (weggeschobene zählen noch nicht)
const mbFund=L=>{const n=riss(),da=(S.riss||[]).slice(0,rissRaw()>n?rissFunde(n):undefined);return(L||[]).filter(k=>da.includes(k))};
function mbStufe(id){
  const max=mbMax(id),alt=Math.min(max,bes(id).w||0);
  if(!S.seal||riss()>=RISS_N)return max;
  if(max===1){const m=MB_ECHT[id]||{},ab=m.ab||MB_ECHT_AB;return Math.max(alt,riss()+(ab<RISS_N&&mbFund(m.r).length?MB_FUND:0)>=ab?1:0)}
  const m=MB_OPFER[id];if(!m)return alt;
  const n=riss()+(mbFund(m.r).length?MB_FUND:0),ab=MB_AB[m.k];
  return Math.max(alt,n>=ab[1]?2:n>=ab[0]?1:0);
}
const mbListe=()=>Object.keys(EN).filter(id=>S.bes&&S.bes[id]&&S.bes[id].s);
const mbNeu=id=>mbStufe(id)>(bes(id).g||0);
function mbMerken(){for(const id of mbListe())bes(id).w=mbStufe(id)}
// Ein neuer Riss (oder ein neues Kapitel) kann Rückseiten füllen
async function mbNachRiss(vor){
  if(!S||!S.seal)return;
  if(!mbListe().some(id=>mbStufe(id)>(vor[id]||0)))return;
  if(!S.flags.h_buch){S.flags.h_buch=1;await info('<h3>Monsterbuch</h3><p>Dieses Buch gibt der Orden jedem Ritter mit. Vorn steht, was er über die Gegner lehrt. Die Rückseiten waren immer leer.</p><p>Jetzt steht dort etwas. Mit jedem Riss im Siegel wird mehr davon lesbar. Du findest das Monsterbuch im Menü.</p>');save()}
  else setTimeout(()=>toast('Im Monsterbuch steht etwas Neues'),1700);
}
const mbStand=()=>Object.fromEntries(mbListe().map(id=>[id,mbStufe(id)]));
{const alt=addRiss;addRiss=async function(k){const vor=mbStand();await alt(k);await mbNachRiss(vor)}}
{const alt=rissZurueck;rissZurueck=async function(n){
  // Die Geschichte ist schon weiter: Stand davor mit der alten Zahl nachrechnen
  rissHalt=n;let vor;try{vor=mbStand()}finally{rissHalt=null}await alt(n);await mbNachRiss(vor)}}
{const alt=mkCarry;mkCarry=function(){mbMerken();return alt()}}

/* ---------- Bilder ---------- */
// art: 'orden' (was das Siegel zeigt), 'umriss' (dunkle Gestalt des Menschen), 'wahr'
function mbBild(c,id,art){
  const d=EN[id],lk=id==='lyra'?lookOf(S.lyraM||mkMember('lyra')):LK[d.look],o={...lk,pose:'idle',eye:'open'};
  c.width=240;c.height=192;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const sh=art==='orden'&&mbOpfer(id);
  const k=gbKasten(lk),z=Math.max(1,Math.min(lk.dog?5:6,Math.floor(Math.min(232/k.w,184/k.h)*2)/2));
  fig(o,Math.round(120-(k.x+k.w/2)*z),Math.round(96-(k.y+k.h/2)*z),z,{ctx:x,hd:1,shadow:sh});
  if(art==='umriss'){x.globalCompositeOperation='source-in';x.fillStyle='#4a3a5e';x.fillRect(0,0,240,192);x.globalCompositeOperation='source-over'}
}

/* ---------- Die Seiten ---------- */
const mbWahl=(L,id)=>{let h=0;for(const c of id)h=h*31+c.charCodeAt(0)>>>0;return L[h%L.length][0]};
// Was noch nicht ausprobiert ist, steht als ??? da
const mbEl=(b,d,art)=>{const l=d[art]||[],k=elKennt(b,d,art);return l.length?[...k.map(e=>tr(ELN[e])),...(k.length<l.length?['???']:[])].join(', '):'keine'};
function mbVorn(id){
  const d=EN[id],b=bes(id),L=LORE[id]||['',''],f=(FAEH[id]||[]).filter(f=>b.f&&b.f[f.n[0]]).map(f=>gT(f.n[0]));
  return`<div class="mbk"><img src="${symURL('orden')}" alt=""><span>Lehre des Ordens</span></div><h3>${esc(d.n)}</h3>`+
   `<div class="mbg"><canvas></canvas><p class="mbt">${esc(L[0])}</p></div><div class="mbw">`+
   (b.an?`<p>Lebenspunkte: <b>${d.hp}</b>${d.lvS?' (wächst mit der Gruppe)':''}</p>`:'')+
   `<p>Schwäche: <b>${esc(mbEl(b,d,'wk'))}</b></p>`+(elKennt(b,d,'rs').length?`<p>Widerstand: <b>${esc(mbEl(b,d,'rs'))}</b></p>`:'')+
   `<p>Besiegt: ${b.k||0}</p>`+(f.length?`<p>${esc(gT(`Fähigkeiten: ${f.join(', ')}`))}</p>`:'')+'</div>';
}
function mbHinten(id){
  const d=EN[id],st=mbStufe(id),max=mbMax(id),op=mbOpfer(id),L=LORE[id]||['',''],o=MB_OPFER[id];
  const zeilen=op?[...(o?o.z.map(z=>z[0]):['','']),L[1]]:[L[1]];
  const tinte=n=>`<p class="mbz zu" aria-hidden="true">${[7,4,6,3,5,6,4].slice(0,n).map(w=>`<i style="width:${w*.62}em"></i>`).join('')}</p>`;
  const txt=zeilen.map((z,i)=>i<st?(z?`<p class="mbz${i===st-1&&mbNeu(id)?' frisch':''}">${esc(z)}</p>`:''):tinte(i===zeilen.length-1?7:4)).join('');
  const offen=max-st,m=o||MB_ECHT[id]||{},fund=mbFund(m.r).filter(k=>MEMO[k]).map(k=>gT(MEMO[k].n));
  const notiz=!st?'':typeof kgVerschont==='function'&&kgVerschont(id)&&S.seal&&!m.ok?mbWahl(MB_NOTIZ.gnade,id):op?mbWahl(st===3&&!S.seal?MB_NOTIZ.frei:MB_NOTIZ[st],id):mbWahl(m.ok?MB_NOTIZ.ok:MB_NOTIZ.echt,id);
  return`<div class="mbk"><span>Rückseite</span></div><h3>${st===max?esc(d.tn):'???'}</h3>`+
   `<div class="mbg">${st&&(st===max||st===2)?'<canvas></canvas>':'<div class="mbl"></div>'}<div class="mbt">${st?'':'<p>Diese Seite ist leer.</p>'}${txt}</div></div>`+
   (notiz?`<p class="mbn">${esc(notiz)}</p>`:'')+
   '<div class="mbw">'+(fund.length&&st?`<p>✦ ${esc(gT(`Gehört dazu: ${fund.join(', ')}`))}</p>`:'')+
   (offen?`<p>${['','Eine Zeile ist','Zwei Zeilen sind','Drei Zeilen sind'][offen]} noch verborgen. Risse im Siegel machen sie lesbar.</p>`:'')+'</div>';
}
// Ein aufgeschlagener Eintrag. Links/rechts oder A blättert um, hoch/runter wechselt den Eintrag, B schließt. Gibt die letzte Stelle zurück.
function mbSeite(ids,i){
  return new Promise(res=>{
    const d=el('panel mb');let hinten=mbNeu(ids[i]);
    const zeig=(anim)=>{
      const id=ids[i],st=mbStufe(id);
      d.innerHTML=`<div class="mbs${hinten?' hi':''}${anim?' um':''}">${trHtml(hinten?mbHinten(id):mbVorn(id))}</div>`+
       trHtml(`<div class="mbb"><button data-a="up" aria-label="Vorheriger Eintrag">▲</button><button data-a="right" class="${!hinten&&mbNeu(id)?'neu':''}">Umblättern</button><button data-a="down" aria-label="Nächster Eintrag">▼</button><button data-a="cancel">Zurück</button></div>`);
      const c=d.querySelector('canvas');if(c)mbBild(c,id,!hinten?'orden':st===mbMax(id)?'wahr':'umriss');
      d.scrollTop=0;if(hinten){bes(id).g=st;bes(id).w=st}
    };
    const h={on(a){
      if(a==='left'||a==='right'||a==='ok'){hinten=!hinten;sfx('ok');zeig(1)}
      else if(a==='up'||a==='down'){if(ids.length<2)return;i=(i+(a==='up'?-1:1)+ids.length)%ids.length;hinten=mbNeu(ids[i]);sfx('blip');zeig()}
      else if(a==='cancel'){stack.splice(stack.indexOf(h),1);d.remove();sfx('back');res(i)}
    }};
    d.addEventListener('click',e=>{const b=e.target.closest('button');h.on(b?b.dataset.a:'ok')});
    stack.push(h);zeig();
  });
}
besMenu=async function(){
  const ids=mbListe();
  if(!ids.length){await info('<h3>Monsterbuch</h3><p>Noch keine Einträge.</p>');return}
  mbMerken();let st=0;
  while(true){
    const r=await menu(ids.map(id=>{const n=mbStufe(id),m=mbMax(id);return{l:n===m&&mbOpfer(id)?EN[id].tn:EN[id].n,r:(mbNeu(id)?gT('neu')+' ':'')+'●'.repeat(n)+'○'.repeat(m-n)}}).concat([{l:'Zurück'}]),{cls:'center shopm',title:`Monsterbuch · ${ids.length} Einträge`,start:st});
    if(r<0||r===ids.length)return;
    st=await mbSeite(ids,r);
  }
};
