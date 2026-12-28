// Sunseal · Kopfgeldjagden: Aushänge am Anschlagbrett von Aurenhall, sieben Gesuchte, Zuschlagen oder Verschonen
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach kopfgeldgegner.js, vor monsterbuch.js und start.js).
/* Freiwillig: Nichts in der Hauptgeschichte hängt daran, und die Jagden geben keine Risse. Nur solange Kael das Siegel trägt.
   KG[id]: wo der Gesuchte steht, ab wann der Aushang hängt (ab), Gold, Dinge (it), Aushang [de,en], Nebenziel [de,en], wahr = Bild beim Verschonen.
   S.flags['kg_'+id]: 1 angenommen, 2 besiegt (Belohnung wartet am Brett), 3 verschont, 4 ausgezahlt.
   Wer verschont, bekommt kein Gold. Dafür steht im Monsterbuch sofort die ganze Rückseite, auch wenn das Siegel noch hält.
   Weitere Merker: kgWarte die Schützin ist da, kgZwoelf der Fährmann hat weitergemacht, kgSeit Zahl der Kämpfe beim Verschonen. */

/* ---------- Zustand ---------- */
const kgAktiv=()=>!!S&&!S.tt&&!S.rb&&S.seal&&S.chap>=2&&!!S.flags.hirte&&!S.flags.route&&!S.flags.endA&&!S.flags.endB&&!S.flags.lichtWeg;
const kgSt=id=>(S&&S.flags['kg_'+id])||0;
const kgErledigt=()=>Object.keys(KG).filter(id=>kgSt(id)>=2).length;
const kgVerschont=id=>kgSt(id)===3;
const KG={
 kgkeiler:{map:'feld',x:5,y:15,gold:220,it:{trank:3},ab:()=>1,
  a:['Ein Keiler, groß wie ein Heuwagen. Er hat auf dem Grenzweg drei Händlerkarren umgeworfen und den Zöllner auf einen Baum gejagt. Der Zöllner sitzt noch oben.','A boar the size of a hay cart. It has overturned three merchants’ carts on the Border Road and chased the toll collector up a tree. He is still up there.'],
  z:['Kopfgeld: Der Borstenkönig wühlt im Südwesten des Grenzwegs.','Bounty: The Bristle King is rooting around in the southwest of the Border Road.']},
 kgfaehr:{map:'moor',x:12,y:13,gold:260,it:{aether:1},ab:()=>1,
  a:['Ein Mann mit Kahn und Laterne. Er bietet Reisenden im Irrmoor die Überfahrt an. Elf sind eingestiegen. Keiner kam drüben an.','A man with a boat and a lantern. He offers travelers passage across the Misty Bog. Eleven have climbed in. None reached the other side.'],
  z:['Kopfgeld: Der Fährmann wartet am großen Tümpel im Irrmoor.','Bounty: The Ferryman is waiting by the big pool in the Misty Bog.']},
 kgghul:{map:'kessel',x:18,y:14,gold:280,it:{feder:1},ab:()=>S.flags.kessel&&kgErledigt()>=1,
  a:['Ein Ghul gräbt in Kessel die Toten aus. Er bündelt ihre Knochen und trägt sie fort. Wer ihn stört, wird mit dem Spaten begrüßt.','A ghoul is digging up the dead in Kessel. It bundles their bones and carries them off. Anyone who disturbs it is greeted with a spade.'],
  z:['Kopfgeld: Der Knochensammler gräbt im Südosten von Kessel.','Bounty: The Bone Collector is digging in the southeast of Kessel.'],
  wahr:['kglambert','Ein alter Mann mit einem Spaten. Hinter ihm eine Reihe frischer Gräber, alle gleich tief.','An old man with a spade. Behind him, a row of fresh graves, all dug to the same depth.']},
 kgwurm:{map:'pass',x:11,y:7,gold:320,it:{trank:4},ab:()=>kgErledigt()>=2,
  a:['Ein Wurm mit zwanzig Beinen kriecht über den Bergpass. Er weint dabei, um Mitleid zu wecken. Nicht hinhören.','A wyrm with twenty legs is crawling across the Mountain Pass. It weeps as it goes, to stir pity. Do not listen.'],
  z:['Kopfgeld: Der Lindwurm kriecht durch den Schnee am Bergpass.','Bounty: The wyrm is crawling through the snow at the Mountain Pass.'],
  wahr:['kgadele','Eine Frau mit einem Seil um die Hüfte. Daran gehen neun Kinder. Das letzte winkt.','A woman with a rope around her waist. Nine children are tied along it. The last one waves.']},
 kgsack:{map:'wald',x:4,y:14,gold:360,it:{aether:2},ab:()=>S.chap>=3&&kgErledigt()>=2,
  a:['Er kommt nachts in die Schlafsäle der Novizen und stopft Kinder in seinen Sack. In diesem Sommer fehlt eines. Der Sack ist sofort zurückzubringen.','He comes to the novices’ dormitories at night and stuffs children into his sack. One has gone missing this summer. The sack is to be returned at once.'],
  z:['Kopfgeld: Der Sackmann versteckt sich auf der Lichtung im Südwesten des Nebelwalds.','Bounty: The Sack Man is hiding in the clearing in the southwest of the Mistwood.'],
  wahr:['kgeckhart','Ein Vater mit Weidenzweigen im Haar. Aus dem Sack schaut ein Mädchen und hält ihm den Kragen zu, damit er nicht friert.','A father with willow twigs in his hair. A girl peers out of the sack, holding his collar closed so he won’t be cold.']},
 kghirsch:{map:'garten',x:8,y:10,gold:400,it:{feder:2},ab:()=>S.chap>=3&&kgErledigt()>=3,
  a:['Ein Dämon mit Moos im Geweih. Wo er schläft, verlieren Gebete ihre Kraft. Das Geweih ist der Kathedrale vierhundert Gold wert. Der Rest nicht.','A demon with moss in its antlers. Where it sleeps, prayers lose their power. The antlers are worth four hundred gold to the cathedral. The rest is not.'],
  z:['Kopfgeld: Der Weiße Hirsch steht im Kräutergarten im Nebel.','Bounty: The White Stag is in the herb garden in the mist.']},
 kgjaegerin:{map:'feld',x:26,y:12,gold:0,it:{},ab:()=>S.chap>=3&&kgErledigt()>=5,t:['Der Dämon mit der Sonne','The Demon with the Sun'],
  a:['Ein Dämon mit einer Sonne auf der Brust. Er kommt am hellen Tag, klopft höflich an und sagt, alles wird gut. Belohnung: drei Kupfer, ein Huhn und eine Decke.','A demon with a sun on its chest. It comes in broad daylight, knocks politely and says that all will be well. Reward: three coppers, a chicken and a blanket.'],
  z:['Kopfgeld: Der Dämon mit der Sonne soll zum Treffpunkt im Osten des Grenzwegs kommen.','Bounty: The demon with the sun is expected at the meeting place in the east of the Border Road.'],
  wahr:['kgswantje','Eine Frau mit einem Jagdbogen. Auf ihrem Zettel ist eine Sonne gemalt. Es ist die Sonne auf Kaels Brust.','A woman with a hunting bow. A sun is painted on her piece of paper. It is the sun on Kael’s chest.']}
};
for(const id in KG){const k=KG[id];for(const q of[k.a,k.z,k.t,k.wahr&&k.wahr.slice(1)])if(q)I18N_D[q[0]]=q[1]}
const kgTitel=id=>KG[id].t?KG[id].t[0]:EN[id].n;
const kgHaengt=()=>Object.keys(KG).filter(id=>kgSt(id)||KG[id].ab());
const kgNeu=()=>kgHaengt().filter(id=>!kgSt(id));

/* ---------- Texte ---------- */
const kgHat=id=>()=>has(id),kgOhne=(...l)=>()=>!l.some(has);
szNeu({
 kgErst:[['','Zwischen den Aufträgen hängen jetzt auch Kopfgelder. Dickes Papier, rotes Wachs, saubere Schrift.','Bounties now hang among the notices. Thick paper, red wax, neat handwriting.'],
  ['K','Ungeheuer, die der Orden namentlich sucht. Endlich eine einfache Aufgabe.','Monsters the Order wants by name. A simple task at last.'],
  ['Lyra','Da steht bei keinem ein Name, Kael.','None of them has a name on it, Kael.',kgHat('lyra')],
  ['','Bei keinem steht ein Name.','None of them has a name on it.',kgOhne('lyra')]],
 kgZwoelf:[['','Der Aushang vom Fährmann hängt wieder da. Jemand hat die Elf durchgestrichen und eine Zwölf daneben geschrieben.','The poster of the Ferryman is back up. Someone has crossed out the eleven and written a twelve beside it.'],
  ['K','Er hat es mir versprochen.','He promised me.'],
  ['Brann','Ja. Das hat er den anderen auch.','Yeah. He promised the others, too.',kgHat('brann')],
  ['','Darunter steht: „Hat das Moor verlassen. Aufenthalt unbekannt.“','Below it is written: “Has left the bog. Whereabouts unknown.”']],
 kgTinte:[['','Das Siegel schließt sich wieder. Kael blinzelt. {Das Schwert steckt schon in der Scheide|Die Sense lehnt schon wieder an ihrer Schulter}.','The seal closes again. Kael blinks. {The sword is already back in its sheath|The scythe is already back on her shoulder}.'],
  ['K','Was wollte ich gerade?','What was I about to do?'],
  ['','An Kaels Daumen ist Tinte. Im Monsterbuch steht jetzt etwas auf der Rückseite.','There is ink on Kael’s thumb. In the Monster Book, something is now written on the other side of the page.']],

 kgkeiler_1:[['','Im Graben wühlt etwas Großes. Zwischen den Borsten auf seinem Rücken steckt ein Wagenrad.','Something large is rooting in the ditch. A cartwheel is stuck among the bristles on its back.'],
  ['K','Der Borstenkönig. Kein Schatten, kein Dämon. Nur sehr viel Schwein.','The Bristle King. No shadow, no demon. Just a great deal of pig.'],
  ['Brann','Endlich mal ein Auftrag, nach dem man essen kann.','Finally, a job you can eat afterwards.',kgHat('brann')]],
 kgkeiler_tot:[['','Der Keiler fällt um, und der Boden wackelt ein letztes Mal. In seiner Kuhle liegen drei Räder, der Hut des Zöllners und sehr viele Rüben.','The boar topples over, and the ground shakes one last time. In its wallow lie three wheels, the toll collector’s hat and a great many turnips.'],
  ['','Aus einem Baum weiter hinten ruft jemand, ob er jetzt herunterkommen darf.','From a tree farther back, someone calls to ask if he may come down now.']],

 kgfaehr_1:[['','Ein Mann lehnt an einem Kahn und lächelt, als hätte er Kael erwartet. Das Siegel zeigt nichts Besonderes. Nur einen Mann.','A man leans on a boat and smiles as if he had been expecting Kael. The seal shows nothing unusual. Just a man.'],
  ['Fährmann','Hinüber? Für einen Ordensritter umsonst. Setzt Euch nur nicht auf die Stiefel.','Across? For a knight of the Order, no charge. Just don’t sit on the boots.'],
  ['K','Das sind elf Paar.','That’s eleven pairs.'],
  ['Fährmann','Die Leute lassen so viel liegen.','People do leave so much behind.']],
 kgfaehr_vor:[['','Der Fährmann sinkt auf die Knie. Das Ruder treibt davon.','The Ferryman sinks to his knees. The oar drifts away.'],
  ['Fährmann','Gnade, {Herr Ritter|Frau Ritterin}! Es waren schlechte Zeiten. Ich höre auf. Ich verspreche es Euch bei der Sonne.','Mercy, {sir knight|my lady}! Times were hard. I’ll stop. I swear it to you by the sun.']],
 kgfaehr_tot:[['','Kael schlägt zu. Der Fährmann kippt in seinen eigenen Kahn, und der Kahn treibt ohne Laterne in den Nebel.','Kael strikes. The Ferryman topples into his own boat, and the boat drifts into the mist without a lantern.'],
  ['K','Auf dem Aushang stand die Wahrheit.','The poster told the truth.'],
  ['Brann','Klingt, als würde dich das wundern.','You sound surprised.',kgHat('brann')]],
 kgfaehr_frei:[['K','Geh. Und lass das Ruder liegen.','Go. And leave the oar.'],
  ['Fährmann','Ihr seid ein guter Mensch. Das sieht man sofort. Das sehe ich immer sofort.','You’re a good person. Anyone can see that. I always see it right away.'],
  ['','Er wirft noch einen Blick auf Kaels Stiefel. Dann ist er im Nebel verschwunden.','He takes one more look at Kael’s boots. Then he is gone into the mist.'],
  ['','Kael schreibt es ins Monsterbuch, auf die Rückseite: elf Reisende, elf Paar Stiefel. Und dass er gelächelt hat.','Kael writes it in the Monster Book, on the other side of the page: eleven travelers, eleven pairs of boots. And that he smiled.']],

 kgghul_1:[['','Zwischen den Ruinen scharrt etwas in der Asche. Auf seinem Rücken klappern Knochen.','Something is scraping in the ash among the ruins. Bones rattle on its back.'],
  ['','Es nimmt einen Schädel, pustet den Staub ab und legt ihn vorsichtig zu den anderen.','It picks up a skull, blows off the dust and lays it carefully beside the others.'],
  ['K','Er sortiert seine Beute.','It’s sorting its loot.'],
  ['Brann','In einer geraden Reihe?','In a straight line?',kgHat('brann')]],
 kgghul_vor:[['','Der Ghul liegt am Boden. Er hält den Spaten nicht nach vorn, sondern quer über die Knochen.','The ghoul is down. It isn’t pointing the spade at Kael. It is holding it over the bones.'],
  ['','Hinter ihm steckt ein Stock in der Erde. Jemand hat eine Dreiundvierzig hineingeschnitzt.','Behind it, a stick is planted in the earth. Someone has carved a forty-three into it.']],
 kgghul_tot:[['','Der Ghul fällt in das Loch, das er gerade gegraben hat. Es passt genau.','The ghoul falls into the hole it was just digging. It fits exactly.'],
  ['K','Jetzt haben die Toten ihre Ruhe.','Now the dead can rest.'],
  ['','Daneben liegen noch sehr viele, die nicht dran waren.','Beside it lie a great many who hadn’t had their turn.']],
 kgghul_frei:[['','Hinter Kael setzt das Scharren wieder ein. Langsam und gleichmäßig.','Behind Kael, the scraping starts up again. Slow and steady.'],
  ['Brann','Er macht Löcher mit geraden Kanten. Kein Tier macht gerade Kanten. ...Ich sag ja nichts.','It’s digging holes with straight edges. No animal digs straight edges. ...I’m not saying anything.',kgHat('brann')]],

 kgwurm_1:[['','Etwas Langes kriecht durch den Schnee. Ein Kopf, viele Glieder und viel zu viele Beine.','Something long is crawling through the snow. A head, many segments and far too many legs.'],
  ['','Die Beine laufen nicht im Takt. Nach hinten hin werden sie immer kürzer.','The legs don’t move in step. Toward the back, they get shorter and shorter.'],
  ['Lyra','Kael, es weint wirklich.','Kael, it really is crying.',kgHat('lyra')],
  ['K','Genau davor hat der Aushang gewarnt.','That’s exactly what the poster warned us about.']],
 kgwurm_vor:[['','Der Lindwurm bricht im Schnee zusammen. Kein Glied kriecht weg. Alle drängen sich an den Kopf.','The wyrm collapses in the snow. Not one segment crawls away. They all huddle against the head.'],
  ['','„Neun“, sagt der Kopf leise. „Alle neun. Gut gemacht.“','“Nine,” the head says softly. “All nine. Well done.”']],
 kgwurm_tot:[['','Kael trifft den Kopf. Das Seil reißt, und neun kleine Stücke rennen in den Schnee, jedes in eine andere Richtung.','Kael strikes the head. The rope snaps, and nine small pieces run off into the snow, each in a different direction.'],
  ['K','Ohne den Kopf sind sie harmlos.','Without the head, they’re harmless.'],
  ['Lyra','Eines ist hingefallen. Es ist wieder aufgestanden und hat sich den Schnee von den Knien geklopft.','One of them fell. It got back up and brushed the snow off its knees.',kgHat('lyra')],
  ['','Zurück bleibt ein Seil mit neun Schlaufen. Sie sind sehr eng.','What remains is a rope with nine loops. They are very small.']],
 kgwurm_frei:[['','Der Lindwurm steht auf, Glied für Glied. Dann kriecht er weiter nach Norden, zum Kloster.','The wyrm gets up, segment by segment. Then it crawls on north, toward the monastery.'],
  ['','Man hört ihn noch lange zählen. Er kommt immer bis neun.','It can be heard counting for a long time. It always gets to nine.']],

 kgsack_1:[['','Unter den Bäumen steht einer, der viel zu lang ist. Über seiner Schulter hängt ein praller Sack. Der Sack atmet.','Beneath the trees stands someone far too tall. A bulging sack hangs over his shoulder. The sack is breathing.'],
  ['K','Stell den Sack ab! Langsam!','Put the sack down! Slowly!'],
  ['','Er stellt ihn ab. Sehr langsam. Dann stellt er sich davor.','He puts it down. Very slowly. Then he stands in front of it.']],
 kgsack_vor:[['','Der Sackmann schwankt. Der Sack kippt, und er fängt ihn auf, bevor er den Boden berührt.','The Sack Man sways. The sack tips over, and he catches it before it touches the ground.'],
  ['','Aus dem Sack kommt eine Stimme. „Papa? Sind wir schon da?“','A voice comes from the sack. “Papa? Are we there yet?”'],
  ['K','Er ahmt Stimmen nach. Natürlich tut er das.','He mimics voices. Of course he does.']],
 kgsack_tot:[['','Der Sackmann fällt, ohne den Sack loszulassen. Kael schneidet die Schnur durch.','The Sack Man falls without letting go of the sack. Kael cuts the string.'],
  ['','Darin sitzt ein Mädchen in einem Novizenkleid, mit einer Decke und einem halben Apfel. Sie sagt kein Wort.','Inside sits a girl in a novice’s dress, with a blanket and half an apple. She doesn’t say a word.'],
  ['K','Hab keine Angst mehr. Ich bringe dich nach Hause.','You don’t have to be afraid anymore. I’m taking you home.'],
  ['','Kael meint die Kathedrale.','Kael means the cathedral.'],
  ['Ivette','Kael. Sie zählt ihre Finger. Das haben wir auch gemacht, in der ersten Nacht.','Kael. She’s counting her fingers. We did that, too, on the first night.',kgHat('ivette')]],
 kgsack_frei:[['','Der Sackmann hebt den Sack wieder auf die Schulter. Er geht nicht schneller, als man mit einem schlafenden Kind geht.','The Sack Man lifts the sack back onto his shoulder. He walks no faster than anyone would with a sleeping child.'],
  ['K','Schreibt in den Bericht, dass er entkommen ist.','Put in the report that he got away.'],
  ['Ivette','Das ist er. Ja.','He did. Yes.',kgHat('ivette')]],

 kghirsch_1:[['','Zwischen den Beeten steht ein weißer Hirsch. In seinem Geweih wächst Moos, und im Moos brennen kleine Lichter.','A white stag stands among the herb beds. Moss grows in its antlers, and in the moss burn little lights.'],
  ['','Er sieht Kael kommen. Er läuft nicht weg.','It sees Kael coming. It doesn’t run.'],
  ['Morla','Den kenne ich. Den kannte schon meine Großmutter.','I know that one. So did my grandmother.',kgHat('morla')],
  ['K','Ein Dämon würde fliehen. Oder angreifen. Er soll sich endlich entscheiden!','A demon would flee. Or attack. I wish it would make up its mind!']],
 kghirsch_vor:[['','Der Hirsch legt sich ins Gras. Er wirkt nicht besiegt. Eher müde.','The stag lies down in the grass. It doesn’t look beaten. Just tired.'],
  ['','Wo sein Blut hintropft, geht Klee auf.','Where its blood drips, clover springs up.']],
 kghirsch_tot:[['','Die Lichter im Geweih gehen aus, eines nach dem anderen. Kael wartet, bis das letzte dunkel ist.','The lights in the antlers go out, one after another. Kael waits until the last one is dark.'],
  ['','Das Geweih ist leichter, als es aussah. Rings um Kael lässt der ganze Garten die Blätter hängen.','The antlers are lighter than they looked. All around Kael, the whole garden lets its leaves droop.'],
  ['K','Das kommt bestimmt vom Nebel.','That must be the mist.']],
 kghirsch_frei:[['','Kael {steckt das Schwert weg|legt die Sense ins Gras}. Der Hirsch steht auf, schüttelt sich und geht. In jedem Hufabdruck öffnet sich eine Blüte.','Kael {puts the sword away|lays the scythe in the grass}. The stag gets up, shakes itself and walks off. In every hoofprint, a flower opens.'],
  ['K','Er hat nicht einmal versucht, mich zu verderben.','It didn’t even try to corrupt me.'],
  ['','Kael schlägt das Monsterbuch auf und schreibt etwas auf die Rückseite. Das Siegel zieht ein bisschen. Mehr nicht.','Kael opens the Monster Book and writes something on the other side of the page. The seal tugs a little. That’s all.']],

 kgAushang:[['','Dieser Zettel gehört nicht dazu. Kein Stempel, kein Wachs. Die Buchstaben sind krumm, und jemand hat eine Sonne danebengemalt.','This one doesn’t belong. No stamp, no wax. The letters are crooked, and someone has drawn a sun beside them.'],
  ['K','Ein Dämon, der sich als Ordensritter verkleidet. Das ist besonders niederträchtig.','A demon who disguises itself as a knight of the Order. That is especially vile.'],
  ['K','Den übernehme ich umsonst. Diese Leute haben ja kaum etwas.','I’ll do this one for free. These people have next to nothing.']],
 kgjaegerin_1:[['','Kein Dämon weit und breit. Auf einem Stein liegen drei Kupfermünzen. Daneben steht ein Huhn im Korb.','No demon anywhere in sight. Three copper coins lie on a stone. Beside it, a chicken sits in a basket.'],
  ['K','Dann warten wir.','Then we wait.'],
  ['','Sie warten. Die Sonne wandert. Das Huhn schläft ein.','They wait. The sun moves on. The chicken falls asleep.']],
 kgjaegerin_2:[['','Im hohen Gras steht jemand. Ein Schatten mit einem gespannten Bogen. Wie lange schon, weiß keiner.','Someone is standing in the tall grass. A shadow with a drawn bow. No one can say for how long.'],
  ['Schatten','Du bist tatsächlich gekommen.','You actually came.'],
  ['K','Das ist nicht der Dämon. Der hier hat gar keine Sonne auf der Brust.','That isn’t the demon. This one has no sun on its chest.'],
  ['Schatten','Nein. Ich nicht.','No. I don’t.']],
 kgjaegerin_vor:[['','Der Bogen zerbricht. Der Schatten bleibt stehen, ein Stück Papier in der Hand.','The bow breaks. The shadow stays where it is, a piece of paper in its hand.'],
  ['Schatten','Siebzehn Leute haben dafür zusammengelegt. Willst du wissen, wer das Huhn gegeben hat?','Seventeen people chipped in for this. Do you want to know who gave the chicken?']],
 kgjaegerin_tot:[['','Kael schlägt zu. Der Zettel weht davon, die Sonne nach oben.','Kael strikes. The piece of paper blows away, the sun facing up.'],
  ['','Sie warten noch bis zum Abend. Der Dämon mit der Sonne kommt nicht.','They wait until evening. The demon with the sun doesn’t come.'],
  ['K','Er hat wohl gehört, dass ich hier bin.','He must have heard that I’m here.'],
  ['','Kael lässt die drei Kupfer liegen. {Er|Sie} ist schließlich kein Unmensch.','Kael leaves the three coppers where they are. {He|She} isn’t a monster, after all.']],
 kgjaegerin_frei:[['Schatten','Du weißt es wirklich nicht, oder?','You really don’t know, do you?'],
  ['K','Was denn?','Know what?'],
  ['','Der Schatten sieht Kael lange an. Dann lässt er den Zettel fallen und geht.','The shadow looks at Kael for a long time. Then it drops the paper and leaves.'],
  ['K','Schade um den weiten Weg. Der Dämon hat sich nicht gezeigt.','A long way to come for nothing. The demon never showed.'],
  ['','Das Huhn hat jemand dagelassen.','Someone has left the chicken behind.']]
});
wrEN({
 'Aushänge und Aufträge':'Notices and Jobs','Kopfgelder':'Bounties','Gesucht':'Wanted','neu':'new','gesucht':'hunting','verschont':'spared','erledigt':'done','Abholen!':'Collect!',
 'Anschlagbrett':'Notice Board','Jagd annehmen':'Take the hunt','Ohne Stempel':'No stamp',
 'Neue Kopfgelder hängen aus, sobald andere erledigt sind.':'New bounties go up as others are settled.',
 'Zuschlagen':'Strike','{Das Schwert|Die Sense} senken':'Lower the {sword|scythe}',
 'Am Anschlagbrett in Aurenhall hängt ein neues Kopfgeld.':'A new bounty hangs on the notice board in Aurenhall.',
 'Kopfgeldjagd angenommen':'Bounty hunt accepted','Rückseite im Monsterbuch vollständig':'Other side complete in the Monster Book',
 'Kael hat diesen Aushang abgenommen und eingesteckt.':'Kael took this poster down and pocketed it.','Erledigt und ausgezahlt.':'Settled and paid.','Der Zettel ist weg. Nur ein Nagel steckt noch da.':'The paper is gone. Only a nail is left.',
 'Der Borstenkönig scharrt!':'The Bristle King paws the ground!','Der Fährmann hebt das Ruder!':'The Ferryman raises his oar!','Der Knochensammler packt den Spaten!':'The Bone Collector grabs its spade!','Der Lindwurm richtet sich auf!':'The wyrm rears up!','Der Sackmann stellt sich vor den Sack!':'The Sack Man steps in front of the sack!','Der Weiße Hirsch senkt das Geweih!':'The White Stag lowers its antlers!','Die Schattenschützin zielt auf Kaels Brust!':'The Shadow Archer aims at Kael’s chest!',
 'Daneben hängen die ausgezahlten Kopfgelder. Auf jeder Quittung steht dieselbe Unterschrift: Kael.':'Beside them hang the bounties already paid. Every receipt bears the same signature: Kael.',
 'Ein flacher Kahn. Zwölf Plätze, elf Paar Stiefel.':'A flat boat. Twelve seats, eleven pairs of boots.','Drei Kupfermünzen auf einem Stein und eine rote Decke. Niemand hat sie abgeholt.':'Three copper coins on a stone and a red blanket. No one has come for them.',
 'Eine lange Reihe Gräber, sauber mit Steinen eingefasst. Bei der Dreiundfünfzig steckt noch der Spaten.':'A long row of graves, neatly edged with stones. The spade still stands at number fifty-three.',
 'Die Kopfgelder':'The Bounties',
 'Der Orden zahlt für Ungeheuer. Ich nehme nur Aufträge an, bei denen es keinen Zweifel gibt. Es gibt nie einen Zweifel.':'The Order pays for monsters. I only take jobs where there is no doubt. There is never any doubt.',
 'Auf den Aushängen steht nie ein Name. Ich habe Aurelian gefragt, warum. Er sagte, Ungeheuer haben keinen.':'There is never a name on the posters. I asked Aurelian why. He said monsters don’t have one.',
 'Jeder Aushang war sauber geschrieben, mit rotem Wachs. Nur einer war krumm, und nur der hat gestimmt.':'Every poster was neatly written, sealed with red wax. Only one was crooked, and only that one was true.',
 'Neun Schlaufen':'Nine Loops','Der Korbmacher':'The Basket Maker',
 'Im Kloster Morgenstein gibt es jetzt eine Schule mit neun Bänken. Adele zählt jeden Morgen durch. Sie kommt immer bis neun.':'Morgenstein Monastery now has a school with nine benches. Adele counts heads every morning. She always gets to nine.',
 'Neun Kinder kamen einzeln im Kloster Morgenstein an, manche erst nach Tagen. Abends zählen sie sich durch. Vor der Eins machen sie eine Pause.':'Nine children reached Morgenstein Monastery one by one, some only after days. In the evenings they count off. Before number one, they pause.',
 'Eckhart flicht wieder Körbe, weit weg von Aurenhall. Rosalie sucht jedes Mal den größten aus und setzt sich hinein.':'Eckhart weaves baskets again, far from Aurenhall. Rosalie always picks the biggest one and sits in it.',
 'Rosalie weiß noch, wie der Sack roch: nach Weide und Apfel. Sie hat angefangen, Körbe zu flechten. Niemand hat es ihr beigebracht.':'Rosalie still remembers how the sack smelled: of willow and apple. She has started weaving baskets. No one ever taught her.'
});
I18N_D['Zurück']??='Back';

/* ---------- Der Aushang ---------- */
function kgPlakat(c,id){
  c.width=200;c.height=136;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  if(id==='kgjaegerin'){// die krumme Zeichnung eines Kindes: eine Gestalt mit einer Sonne auf der Brust
    x.strokeStyle='#3a2a24';x.lineWidth=3;x.lineCap='round';const l=P=>{x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
    x.beginPath();x.ellipse(101,28,15,17,.1,0,7);x.stroke();l([[100,46],[103,90]]);l([[84,48],[80,92],[125,90],[119,46],[84,49]]);l([[86,56],[62,72],[56,64]]);l([[118,54],[142,66],[151,42],[154,16]]);l([[143,46],[160,45]]);l([[92,92],[86,122],[76,123]]);l([[112,92],[116,121],[127,122]]);
    l([[95,25],[96,27]]);l([[107,24],[108,26]]);x.beginPath();x.arc(101,31,6,.3,2.8);x.stroke();
    x.strokeStyle='#d8842a';x.fillStyle='#f0b83a';x.beginPath();x.arc(101,69,8,0,7);x.fill();x.stroke();for(let i=0;i<9;i++){const w=i*.7;l([[101+Math.cos(w)*12,69+Math.sin(w)*12],[101+Math.cos(w)*(17+i%2*2),69+Math.sin(w)*(17+i%2*2)]])}return}
  const lk=LK[EN[id].look],k=gbKasten(lk),z=Math.max(1,Math.floor(Math.min(190/k.w,130/k.h)*2)/2);
  fig({...lk,pose:'idle',eye:'open'},Math.round(100-(k.x+k.w/2)*z),Math.round(68-(k.y+k.h/2)*z),z,{ctx:x,hd:1,shadow:!!lk.eigen});
  // wie ein Holzschnitt auf Papier
  const D=x.getImageData(0,0,200,136),q=D.data;for(let i=0;i<q.length;i+=4){if(!q[i+3])continue;const v=q[i]*.35+q[i+1]*.5+q[i+2]*.15,n=v<46?0:v<92?1:v<150?2:3,F=[[42,26,24],[104,66,48],[164,118,78],[226,196,146]][n];q[i]=F[0];q[i+1]=F[1];q[i+2]=F[2]}x.putImageData(D,0,0);
}
const kgLohn=k=>`${k.gold} Gold`+Object.entries(k.it).map(([i,n])=>`, ${IT[i].n} ×${n}`).join('');
// Zeigt den Aushang. Gibt true zurück, wenn Kael die Jagd annimmt
async function kgAushang(id){
  const k=KG[id],st=kgSt(id),eig=id==='kgjaegerin',d=el('panel kgp',`<div class="kgz${eig?' krumm':''}"><div class="kgb"><canvas></canvas>${eig?'':'<i class="kgw"></i>'}</div><div class="kgt">`+trHtml(`<small>${eig?'Ohne Stempel':'Gesucht'}</small><h3>${esc(kgTitel(id))}</h3><p>${esc(k.a[0])}</p>${eig?'':`<b>${esc(kgLohn(k))}</b>`}`)+`</div></div>`);
  kgPlakat(d.querySelector('canvas'),id);
  const r=await menu(st?[{l:gT('Zurück')}]:[{l:gT('Jagd annehmen')},{l:gT('Zurück')}],{host:d});
  d.remove();return !st&&r===0;
}
async function kgZahlen(id){
  const k=KG[id];S.flags['kg_'+id]=4;S.gold+=k.gold;for(const[i,n]of Object.entries(k.it))S.items[i]=(S.items[i]||0)+n;
  sfx('lvl');await Nar(`Auftrag erledigt! Belohnung: ${kgLohn(k)}.`);save();
}
async function kgBrett(){
  const f=S.flags;
  if(!f.kgErst){f.kgErst=1;await sz('kgErst');save()}
  if(kgVerschont('kgfaehr')&&!f.kgZwoelf&&(S.bw||0)>=(f.kgSeit||0)+4){f.kgZwoelf=1;await sz('kgZwoelf');save()}
  let start=0;
  while(true){
    const ids=kgHaengt(),r=await menu(ids.map(id=>{const s=kgSt(id);return{l:(s===4||s===3?'✓ ':'')+gT(kgTitel(id)),r:gT(s===0?'neu':s===1?'gesucht':s===2?'Abholen!':s===3?'verschont':'erledigt')}}).concat([{l:gT('Zurück')}]),{cls:'center shopm',title:gT('Kopfgelder'),start});
    if(r<0||r>=ids.length)return;
    const id=ids[r],s=kgSt(id);start=r;
    if(s===2){await kgZahlen(id);continue}
    if(s===3||s===4){await info(`<h3>${esc(kgTitel(id))}</h3><p>${id==='kgjaegerin'?'Der Zettel ist weg. Nur ein Nagel steckt noch da.':s===3?'Kael hat diesen Aushang abgenommen und eingesteckt.':'Erledigt und ausgezahlt.'}</p>`);continue}
    if(!s&&id==='kgjaegerin'&&!f.kgKrumm){f.kgKrumm=1;await sz('kgAushang')}
    if(await kgAushang(id)){f['kg_'+id]=1;sfx('ok');toast('Kopfgeldjagd angenommen');save()}
  }
}
{const alt=questBoard;questBoard=async function(){
  if(!S.seal){
    const erst=!S.flags.brettR;await alt();
    if(erst&&Object.keys(KG).some(id=>kgSt(id)===2||kgSt(id)===4))await Nar('Daneben hängen die ausgezahlten Kopfgelder. Auf jeder Quittung steht dieselbe Unterschrift: Kael.');return}
  if(!kgAktiv())return alt();
  if(!S.flags.brett){S.flags.brett=1;await Nar('Ein Anschlagbrett des Ordens, voller Aushänge. Kopfgelder, Gesuche, Belohnungen.')}
  let start=0;
  while(true){
    const n=kgNeu().length,h=Object.keys(KG).some(id=>kgSt(id)===2&&id!=='kgjaegerin'),q=qReady().length;
    const r=await menu([{l:gT('Aushänge und Aufträge'),r:q?gT('Abholen!'):''},{l:gT('Kopfgelder'),r:h?gT('Abholen!'):n?gT('neu'):''},{l:gT('Zurück')}],{cls:'center shopm',title:gT('Anschlagbrett'),start});
    if(r<0||r===2)return;start=r;
    if(r===0)await alt();else await kgBrett();
  }
}}

/* ---------- Die Jagd ---------- */
const KG_RUF={kgkeiler:'Der Borstenkönig scharrt!',kgfaehr:'Der Fährmann hebt das Ruder!',kgghul:'Der Knochensammler packt den Spaten!',kgwurm:'Der Lindwurm richtet sich auf!',kgsack:'Der Sackmann stellt sich vor den Sack!',kghirsch:'Der Weiße Hirsch senkt das Geweih!',kgjaegerin:'Die Schattenschützin zielt auf Kaels Brust!'};
async function kgJagd(id){
  const f=S.flags,k=KG[id];
  if(kgSt(id)!==1)return;
  await sz(id+'_1');
  if(id==='kgjaegerin'){f.kgWarte=1;await sleep(350);await sz('kgjaegerin_2')}
  let r;try{r=await battle([id],{boss:1,noFlee:1,intro:KG_RUF[id]})}finally{if(r!=='win')delete f.kgWarte}
  if(r!=='win')return;
  // Beim Borstenkönig gibt es nichts zu entscheiden
  let frei=false;
  if(SZ[id+'_vor']){AU_BLEIBT.add(id);await sz(id+'_vor');frei=await ask('Was tut Kael?',['Zuschlagen','{Das Schwert|Die Sense} senken'])===1}
  if(frei){
    if(k.wahr){await sealGlimpse(k.wahr[0],k.wahr[1]);await sz('kgTinte')}
    await sz(id+'_frei');
    bes(id).w=mbMax(id);f['kg_'+id]=3;
    if(id==='kgfaehr')f.kgSeit=S.bw||0;
    if(id==='kghirsch')addRuf('ruf_kreis',1);
    setTimeout(()=>toast('Rückseite im Monsterbuch vollständig'),id==='kghirsch'?2900:900);
  }else{
    AU_BLEIBT.delete(id);await sz(id+'_tot');
    f['kg_'+id]=id==='kgjaegerin'?4:2;
    if(id==='kghirsch')addRuf('ruf_orden',1);
  }
  delete f.kgWarte;save();
}

/* ---------- Figuren, Ziele, Tagebuch ---------- */
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!S||S.tt||S.rb)return a;
  const an=kgAktiv(),frei=(x,y)=>!(S.x===x&&S.y===y)&&!a.some(e=>e.x===x&&e.y===y),p=(id,x,y,o)=>{if(frei(x,y))a.push({id,x,y,...o})};
  if(an)for(const id in KG){const k=KG[id];if(S.map!==k.map||kgSt(id)!==1||id==='kgjaegerin')continue;const lk=EN[id].look;p(id,k.x,k.y,{look:lk,shadow:!!LK[lk].eigen,talk:()=>kgJagd(id)})}
  if(an&&S.map==='moor'&&kgSt('kgfaehr'))p('kgkahn',13,13,{prop:'kgkahn',talk:()=>kgSt('kgfaehr')===1?kgJagd('kgfaehr'):Nar('Ein flacher Kahn. Zwölf Plätze, elf Paar Stiefel.')});
  if(S.map==='kessel'&&kgVerschont('kgghul'))p('kggraeber',18,14,{prop:'gkkreuze',talk:()=>Nar('Eine lange Reihe Gräber, sauber mit Steinen eingefasst. Bei der Dreiundfünfzig steckt noch der Spaten.')});
  if(S.map==='feld'){const s=kgSt('kgjaegerin');
    if(s===1&&an||s>=3)p('kgkorb',26,12,{prop:'kgkorb',leer:s>=3,talk:()=>kgSt('kgjaegerin')===1?kgJagd('kgjaegerin'):Nar('Drei Kupfermünzen auf einem Stein und eine rote Decke. Niemand hat sie abgeholt.')});
    if(s===1&&S.flags.kgWarte)p('kgjaegerin',24,10,{look:'kgswantje',shadow:!!S.seal,talk:()=>{}});
    if(s===3)p('kghuhn',27,13,{prop:'huhn',talk:()=>say('Huhn','*Gack.*')})}
  return a;
}}
{const alt=fqSide;fqSide=function(){
  const s=alt();if(!kgAktiv())return s;
  if(S.flags.stadt&&S.flags.brett&&kgNeu().length)s.push(nz('kgneu','Am Anschlagbrett in Aurenhall hängt ein neues Kopfgeld.',{map:'stadt',id:'brett'}));
  for(const id in KG){const st=kgSt(id),k=KG[id];
    if(st===1)s.push(nz(id,k.z[0],{map:k.map,id:id==='kgjaegerin'?'kgkorb':id}));
    else if(st===2)s.push(nz(id,isEN()?`Job "${gT(kgTitel(id))}" done: collect your reward at the Aurenhall notice board.`:`Auftrag „${gT(kgTitel(id))}“ erledigt: Hol dir am Anschlagbrett in Aurenhall die Belohnung.`,{map:'stadt',id:'brett'}))}
  return s;
}}
TB.push({k:'kopfgeld',w:f=>Object.keys(KG).some(id=>f['kg_'+id]>=2),n:'Die Kopfgelder',t:[
  'Der Orden zahlt für Ungeheuer. Ich nehme nur Aufträge an, bei denen es keinen Zweifel gibt. Es gibt nie einen Zweifel.',
  'Auf den Aushängen steht nie ein Name. Ich habe Aurelian gefragt, warum. Er sagte, Ungeheuer haben keinen.',
  'Auf den Aushängen steht nie ein Name. Ich habe Aurelian gefragt, warum. Er sagte, Ungeheuer haben keinen.',
  'Jeder Aushang war sauber geschrieben, mit rotem Wachs. Nur einer war krumm, und nur der hat gestimmt.']});

/* ---------- Abspann: die Schulklasse vom Pass und der Korbmacher ---------- */
const KG_TAFEL={
 kgwurm:{1:{n:'Neun Schlaufen',ton:'morgen',bg:['berge'],p:[['kloster',190]],f:[['kgadele',40,'idle'],['kind',82,'idle',1,1.5],['mila',104,'victory',0,1.5],['kind',126,'idle',0,1.5],['kgrosalie',150,'idle',1,1.5]],t:'Im Kloster Morgenstein gibt es jetzt eine Schule mit neun Bänken. Adele zählt jeden Morgen durch. Sie kommt immer bis neun.'},
  2:{n:'Neun Schlaufen',ton:'winter',bg:['berge'],p:[['kloster',190]],f:[['kind',60,'idle',1,1.5],['mila',88,'idle',1,1.5],['kind',116,'idle',1,1.5]],t:'Neun Kinder kamen einzeln im Kloster Morgenstein an, manche erst nach Tagen. Abends zählen sie sich durch. Vor der Eins machen sie eine Pause.'}},
 kgsack:{1:{n:'Der Korbmacher',ton:'abend',bg:['huegel'],p:[['haus',200],['feuer',150]],f:[['kgeckhart',60,'idle'],['kgrosalie',108,'victory',1,1.5]],t:'Eckhart flicht wieder Körbe, weit weg von Aurenhall. Rosalie sucht jedes Mal den größten aus und setzt sich hinein.'},
  2:{n:'Der Korbmacher',ton:'nacht',p:[['haus',190],['kerze',150]],f:[['kgrosalie',110,'idle',0,1.5]],t:'Rosalie weiß noch, wie der Sack roch: nach Weide und Apfel. Sie hat angefangen, Körbe zu flechten. Niemand hat es ihr beigebracht.'}}
};
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art);for(const id in KG_TAFEL){const s=kgSt(id);if(s>=2)T.splice(Math.max(1,T.length-1),0,{...KG_TAFEL[id][s===3?1:2]})}return T}}
