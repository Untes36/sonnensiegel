// Sunseal · Geheime Bosse: Rätsel, Verse, Ablauf, Auftritte, zweite Gestalt und die Wirkung ihrer Beute
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach questwechsel.js, vor start.js). Bilder und Werte: geheimgegner.js
/* Wer sucht, findet drei Seiten des Ungeheuerjägers Ottokar Hasenfuß mit je einem Vers. Die Verse sind nur Hinweise:
   Wer die Lösung kennt, kommt auch ohne sie hin. Es gibt absichtlich keinen Pfeil zum Ziel.
     gbglocke   Möwenbucht, nachts: Mond, Anker, Stern läuten, der Fisch bleibt still
     gbstern    Bergpass, nachts: genau drei Steine anzünden, zusammen sieben Sterne (1, 2 und 4)
     gbspiegel  Irrmoor: dreimal gegen den Lauf der Sonne um den Schwarzen Tümpel, dann hineinsehen
   Zustand in S.flags:
     gbv1..3    Seite gelesen
     gb_<id>    1 Rätsel gelöst, 2 besiegt, 3 ohne Kampf (nur gbspiegel, ohne Siegel)
     gbLicht    welche Steine am Pass brennen (1, 2, 4, 8, 16 für den ersten bis fünften Stein)
     gbEnde     letzte Seite gelesen */
const GB_IDS=['gbglocke','gbstern','gbspiegel'];
const gbSt=id=>S.flags['gb_'+id]||0;
const gbAlle=()=>GB_IDS.every(id=>gbSt(id)>=2);
// Erst wenn die Welt offen ist, und nicht in Rückblenden, bei Tarek oder in der alten Höhle
const gbDa=()=>!!(S&&!S.tt&&!S.rb&&S.flags.hirte&&S.chap>=2&&!(S.flags.endB&&!S.flags.route));

/* ---------- Texte ---------- */
const GB_VERS=[
  ['„Vier Glöckchen stehn am Meeresstrand. Der Mond hebt nachts das Meer vom Land. Der Anker sinkt, der Stern sieht zu. Dem Fisch allein, dem lass die Ruh.“','“Four little bells stand by the sea. The moon at night must first ring free. The anchor sinks, the star looks on, but let the fish sleep until dawn.”'],
  ['„Fünf Steine stehn im Schnee, ganz leis, mit Sternen eingeritzt. Drei zünde an in ihrem Kreis, bis nachts die Sieben blitzt.“','“Five stones stand silent in the snow, with stars cut in the grey. At night make three, just three, aglow, till seven light the way.”'],
  ['„Ein schwarzer Teich. Kein Frosch, kein Laut. Geh dreimal um ihn her, der Sonne stets entgegen. Schaut wer hoch, bist du’s nicht mehr.“','“A pool so black no frog will sing. Go round it, one, two, three, against the sun. The face in the ring looks up. It is not thee.”']];
const GB_VOR=['Ottokars erste Seite: ','Ottokars zweite Seite: ','Ottokars dritte Seite: '],GB_VOR_EN=['Ottokar’s first page: ','Ottokar’s second page: ','Ottokar’s third page: '];
GB_VERS.forEach(([a,b],i)=>{I18N_D[a]=b;I18N_D[GB_VOR[i]+a]=GB_VOR_EN[i]+b});
szNeu({
 gbSeite1:[['','Das Gästebuch der Taverne. Zwischen Fettflecken und schlechten Witzen klebt eine eng beschriebene Seite.','The tavern’s guest book. Among grease stains and bad jokes, somebody has glued in a page of tiny handwriting.'],
  ['','„Ottokar Hasenfuß, Ungeheuerjäger. Drei habe ich gefunden, die auf keinem Aushang stehen. Ich war dreimal sehr mutig und bin dreimal sehr schnell gelaufen.“','“Ottokar Harefoot, monster hunter. I have found three that are on no notice board. Three times I was very brave, and three times I ran very fast.”'],
  ['',GB_VERS[0][0],GB_VERS[0][1]],
  ['','„Die zweite Seite liegt dort, wo niemand liest: im Archiv unter der Kathedrale. Bitte nicht wecken. O. H.“','“The second page lies where nobody ever reads: in the archive beneath the cathedral. Please do not wake them. O. H.”'],
  ['K','Ein Ungeheuerjäger, der wegläuft. Der Orden hätte ihm das Laufen abgewöhnt.','A monster hunter who runs away. The Order would have cured him of that.',()=>!!S.seal],
  ['K','Er hat sie gefunden und in Ruhe gelassen. Von solchen Jägern hätte es mehr geben müssen.','He found them and left them alone. There should have been more hunters like him.',()=>!S.seal]],
 gbSeite2:[['','Unter einem Stapel Steuerlisten steckt eine Seite, die hier nicht hingehört. Die Schrift ist eng und ein wenig zittrig.','Under a stack of tax rolls is a page that doesn’t belong here. The handwriting is tiny and a little shaky.'],
  ['',GB_VERS[1][0],GB_VERS[1][1]],
  ['','„Zähl selbst nach, ich bin im Rechnen nicht gut. Er schon. Er mag es nicht, wenn man ihn dabei stört. Ottokar Hasenfuß.“','“Check the sum yourself, I’m no good with numbers. He is. He doesn’t like being disturbed while he’s at it. Ottokar Harefoot.”'],
  ['','Am Rand steht noch etwas: „Die dritte klemmt am Brunnen in Weidenau. Die erste steht im Gästebuch vom Müden Ritter.“','There is something in the margin: “The third is wedged into the well in Weidenau. The first is in the guest book of the Weary Knight.”']],
 gbSeite3:[['','Zwischen zwei Steinen des Brunnens steckt ein gefaltetes Blatt. Das Wasser hat die Hälfte der Tinte geholt.','A folded sheet is wedged between two stones of the well. The water has taken half the ink.'],
  ['',GB_VERS[2][0],GB_VERS[2][1]],
  ['','„Im Irrmoor. Dieser ist der schlimmste. Vor den anderen bin ich weggelaufen. Vor dem hier laufe ich noch. Ottokar.“','“In the bog. This one is the worst. I ran away from the others. From this one, I am still running. Ottokar.”'],
  ['','Auf der Rückseite: „Seite eins: Gästebuch vom Müden Ritter. Seite zwei: Archiv unter der Kathedrale.“','On the back: “Page one: guest book of the Weary Knight. Page two: the archive beneath the cathedral.”']],

 gbglocke_1:[['','Der Stern ist kaum verklungen, da zieht sich das Meer zurück. Muscheln liegen plötzlich trocken. Boote kippen um.','The star’s note has barely faded when the sea draws back. All at once, shells lie dry. Boats tip over.'],
  ['','Weit draußen antwortet eine Glocke. Sie ist sehr groß, und sie ist unter Wasser.','Far out, a bell answers. It is very large, and it is under the water.'],
  ['Brann','Da war mal ein Dorf, sagen die Fischer. Vor hundert Jahren. Mit Kirche.','There was a village out there once, the fishermen say. A hundred years ago. It had a church.',()=>has('brann')]],
 gbglocke_weg:[['K','Nicht heute.','Not today.'],['','Das Meer kommt zurück und deckt die Muscheln wieder zu.','The sea comes back and covers the shells again.']],
 gbglocke_aus:[['','Jemand hat Kael den Strand hinaufgezogen. In seinem Mund ist Salz, in seinen Ohren läutet es noch.','Someone has dragged Kael up the beach. His mouth is full of salt, and his ears are still ringing.'],
  ['','Draußen geht ein kleines Licht unter. Es hat keine Eile.','Out at sea, a small light goes under. It is in no hurry.']],
 gbglocke_win:[['','Das Licht im Klöppel wird kleiner und geht aus. Der riesige Leib zerfällt zu Schaum, und das Meer nimmt ihn mit.','The light in the clapper shrinks and goes out. The huge body turns to foam, and the sea carries it away.'],
  ['','Zurück bleibt eine Glocke voller Grünspan. In den Rand sind Namen graviert, Hunderte, winzig klein. Ein ganzes Dorf.','What remains is a bell green with age. Names are engraved around its rim, hundreds of them, very small. A whole village.'],
  ['Lyra','Er hat für sie geläutet, Kael. Die ganze Zeit.','He was ringing for them, Kael. All this time.',()=>has('lyra')],
  ['K','Er hat Fischer in die Tiefe gelockt. Jetzt ist es sicher hier.','It lured fishermen to their deaths. It’s safe here now.',()=>!!S.seal],
  ['','Es ist sehr still in der Bucht.','It is very quiet in the bay.']],

 gbstern_1:[['','Drei Steine brennen, sieben Sterne. Am Himmel wird ein Stück dunkel, in der Form eines Mannes.','Three stones are burning, seven stars. Up in the sky, a patch goes dark, in the shape of a man.'],
  ['Der Sternzähler','Vier Millionen und eins. Vier Millionen und zwei. Vier Millionen und...','Four million and one. Four million and two. Four million and...'],
  ['K','Halt! Wer da?','Halt! Who goes there?'],
  ['Der Sternzähler','...','...'],
  ['Der Sternzähler','Jetzt muss ich von vorn anfangen.','Now I have to start all over again.']],
 gbstern_weg:[['K','Verzeihung. Ich war gar nicht hier.','Pardon me. I was never here.'],['','Die Steine erlöschen. Hoch oben murmelt jemand Zahlen.','The stones go dark. High above, someone is muttering numbers.']],
 gbstern_aus:[['','Kael wacht im Schnee auf. Jemand hat {ihn|sie} mit Schnee zugedeckt, damit {er|sie} nicht friert. Es hat nicht geholfen, aber es war nett gemeint.','Kael wakes in the snow. Someone has tucked {him|her} in with more snow, against the cold. It didn’t help, but it was kindly meant.'],
  ['','Oben auf dem Grat fängt eine tiefe Stimme wieder bei eins an.','Up on the ridge, a deep voice begins again at one.']],
 gbstern_win:[['Der Sternzähler','Zählt ihr weiter?','Will you go on counting?'],
  ['K','Was?','What?'],
  ['Der Sternzähler','Jemand muss es tun. Sonst merkt keiner, wenn einer fehlt.','Someone has to. Otherwise nobody notices when one goes missing.'],
  ['','Die Ringe um den Globus bleiben stehen. Dann sind da nur noch Steine und ein wenig Licht, das nach oben fällt.','The rings around the globe come to a stop. Then there is nothing but stones, and a little light, falling upward.'],
  ['Ivette','Kael? Wie viele Sterne hat der Große Wagen? Ich komme nur auf sechs.','Kael? How many stars are there in the Plough? I only make it six.',()=>has('ivette')],
  ['K','Es sind genug Sterne da.','There are plenty of stars left.',()=>!!S.seal],
  ['K','Eins... zwei... drei...','One... two... three...',()=>!S.seal]],

 gbspiegel_1:[['','Die dritte Runde. Nichts quakt, nichts tropft. Der Teich wird glatt wie Glas.','The third time round. Nothing croaks, nothing drips. The pool turns as smooth as glass.'],
  ['','Kael beugt sich vor. Das Spiegelbild hat das schon getan.','Kael leans forward. The reflection already has.'],
  ['Spiegelbild','Habt keine Angst. Ich bin da.','Don’t be afraid. I’m here.'],
  ['K','Das sage ich immer zu den Leuten.','That’s what I always say to people.'],
  ['Spiegelbild','Ich weiß. Hast du je ihre Gesichter dabei gesehen?','I know. Have you ever looked at their faces when you do?']],
 gbspiegel_weg:[['K','Es ist nur Wasser.','It’s only water.'],['','Kael geht. Das Spiegelbild bleibt noch einen Augenblick stehen.','Kael walks away. The reflection stays a moment longer.']],
 gbspiegel_aus:[['','Kael liegt am Ufer. Die Hände sind schwarz vom Schlamm.','Kael is lying on the bank, hands black with mud.'],
  ['Spiegelbild','Du kommst wieder. Du hörst ja nie auf.','You’ll be back. You never stop, do you?']],
 gbspiegel_win:[['','Das Spiegelbild fällt, so wie die anderen immer fallen: erst auf die Knie, mit offenen Händen.','The reflection falls the way the others always fall: onto its knees first, with open hands.'],
  ['Spiegelbild','Siehst du? So sieht das aus.','You see? This is what it looks like.'],
  ['K','Ein Dämon. Er hat mein Gesicht gestohlen.','A demon. It stole my face.',()=>!!S.seal],
  ['','Der Teich ist nur noch ein Teich. Auf dem Grund liegt eine Klinge, die nichts spiegelt.','The pool is only a pool again. On the bottom lies a blade that reflects nothing.']],
 gbspiegel_frei:[['','Im Wasser steht Kael. {Er|Sie} sieht müde aus. Kael am Ufer auch.','Kael is standing in the water, looking tired. So does the Kael on the bank.'],
  ['K','Ich weiß, wer du bist.','I know who you are.'],
  ['Spiegelbild','Ich weiß. Darum müssen wir heute nicht kämpfen.','I know. That’s why we don’t have to fight today.'],
  ['','Eine Hand kommt aus dem Wasser und legt etwas ins Gras. Sie wartet kurz. Kael nimmt sie.','A hand comes out of the water and lays something in the grass. It waits a moment. Kael takes it.'],
  ['','Sie ist warm. Dann ist es wieder nur ein Teich.','It is warm. Then it is only a pool again.']],

 gbLetzte:[['','Zwischen den Fundstücken klebt noch ein Zettel, wie von einem, der ihn schnell loswerden wollte.','One more note is stuck among the finds, as if someone had wanted to be rid of it quickly.'],
  ['','„Falls das jemand liest: Ich habe alle drei gefunden, und dann bin ich nach Hause gegangen. Das war das Klügste, was ich je getan habe. Sie haben niemandem etwas getan, der sie schlafen ließ.“','“If anyone reads this: I found all three, and then I went home. It was the wisest thing I ever did. They never harmed a soul who let them sleep.”'],
  ['','„Aber du hast ja sicher einen guten Grund gehabt. O. H.“','“But I’m sure you had a good reason. O. H.”'],
  ['K','Natürlich hatte ich den.','Of course I did.',()=>!!S.seal],
  ['K','Nein, Ottokar. Hatte ich nicht.','No, Ottokar. I didn’t.',()=>!S.seal]]
});
Object.assign(I18N_D,{'Spiegelbild':'Reflection',
  'Eine kleine Glocke an einem Pfosten. In das Holz ist ein Mond geschnitzt.':'A small bell on a post. A moon is carved into the wood.','Eine kleine Glocke an einem Pfosten. In das Holz ist ein Anker geschnitzt.':'A small bell on a post. An anchor is carved into the wood.',
  'Eine kleine Glocke an einem Pfosten. In das Holz ist ein Stern geschnitzt.':'A small bell on a post. A star is carved into the wood.','Eine kleine Glocke an einem Pfosten. In das Holz ist ein Fisch geschnitzt.':'A small bell on a post. A fish is carved into the wood.',
  'Die Glocke läuten?':'Ring the bell?','Läuten':'Ring it','Lassen':'Leave it','Der Ton ist dünn und verliert sich im Tag. Das Meer hört nicht zu.':'The note is thin and gets lost in the daylight. The sea isn’t listening.',
  'Der Ton geht weit hinaus. Etwas im Wasser hält still.':'The note carries far out. Something in the water holds still.','Der Ton geht weit hinaus. Etwas im Wasser kommt näher.':'The note carries far out. Something in the water draws closer.',
  'Unter dem Wasser dreht sich etwas um und schläft weiter.':'Something under the water rolls over and goes back to sleep.','Das Meer zieht sich ein Stück zurück. Dann kommt es wieder, als wäre nichts gewesen.':'The sea draws back a little. Then it returns as if nothing had happened.',
  'Die Glocke klingt nur noch wie eine Glocke. Niemand antwortet.':'The bell only sounds like a bell now. Nobody answers.',
  'Weit draußen wartet ein kleines Licht. Noch einmal läuten?':'Far out, a small light is waiting. Ring once more?','Hoch oben murmelt jemand Zahlen. Die drei Steine noch einmal anzünden?':'High above, someone is muttering numbers. Light the three stones again?','Der Teich ist noch glatt wie Glas. Noch einmal hineinsehen?':'The pool is still as smooth as glass. Look into it again?',
  'Ja':'Yes','Lieber nicht':'Better not','Etwas sehr Großes kommt. Bleiben?':'Something very big is coming. Stay?','Bleiben':'Stay','Weglaufen wie Ottokar':'Run like Ottokar',
  'Nachts geht hier vielleicht mehr. Bei Tag ist der Stein nur kalt.':'Perhaps there’s more to it at night. By day the stone is just cold.','Kael legt die Hand auf den Stein.':'Kael lays a hand on the stone.',
  'Die Sterne im Stein leuchten auf.':'The stars in the stone light up.','Die Sterne im Stein verlöschen.':'The stars in the stone go out.','Zu viel Licht. Der Himmel darüber wird blass.':'Too much light. The sky above grows pale.',
  'Die Sterne im Stein leuchten nicht mehr. Man kann sie noch zählen.':'The stars in the stone no longer shine. You can still count them.',
  'Das Wasser ist schwarz. Es spiegelt nichts, nicht einmal Kael. Ringsum ist kein Frosch zu hören.':'The water is black. It reflects nothing, not even Kael. There isn’t a frog to be heard anywhere around.','Ein gewöhnlicher Teich. Ein Frosch springt hinein.':'An ordinary pool. A frog jumps in.',
  'Der Glöckner hebt sein Licht!':'The Bellringer raises its light!','Der Sternzähler fängt bei euch an!':'The Star Counter begins with you!','Das Spiegelbild zieht dieselbe Waffe!':'The reflection draws the very same weapon!',
  'Eins... Das Moor hält den Atem an.':'One... The bog holds its breath.','Zwei... Der Teich wird dunkler.':'Two... The pool grows darker.','Drei. Jemand sieht aus dem Teich herauf.':'Three. Someone is looking up from the pool.','Das Wasser kräuselt sich und wird wieder glatt. Falsch herum.':'The water ripples and smooths over again. Wrong way round.',
  'Der Sternzähler hat sich verzählt!':'The Star Counter has lost count!','Das Spiegelbild hebt die Waffe schützend vor sich, genau wie Kael.':'The reflection raises its weapon in defense, exactly like Kael.',
  'Die Stumme Glocke schlägt, ohne einen Ton!':'The Silent Bell tolls without a sound!','Sieben!':'Seven!','Gespiegelt':'Reflected',
  'Ottokars Ungeheuer':'Ottokar’s Monsters','Nicht wecken':'Let Sleeping Things Lie','Finde alle drei, vor denen Ottokar Hasenfuß weggelaufen ist.':'Find all three that Ottokar Harefoot ran away from.',
  'Ein Ungeheuerjäger namens Ottokar Hasenfuß hat Verse hinterlassen. Drei Wesen, die auf keinem Aushang stehen. Er ist vor ihnen weggelaufen. Ich werde das nicht tun.':'A monster hunter called Ottokar Harefoot has left verses behind. Three creatures that are on no notice board. He ran away from them. I will not.',
  'Ottokar schreibt: Nicht wecken. Warum schreibt einer ein Rätsel auf, wenn er nicht will, dass man es löst?':'Ottokar writes: do not wake them. Why would anyone write down a riddle if he doesn’t want it solved?',
  'Er hat drei Wesen gefunden, die niemandem etwas tun, und ist nach Hause gegangen. Ich habe drei Rätsel gelöst und dreimal zugeschlagen. Oder ich hätte es getan.':'He found three creatures that harmed no one, and he went home. I solved three riddles and struck three times. Or I would have.'
});
fRegel('Er zählt: {0}.','He counts: {0}.');
// Ein Gerücht führt zum Gästebuch
TV_GERUECHT.unshift({id:'gaestebuch',w:()=>gbDa()&&!S.flags.gbv1,z:['Fassbinder Egon','Habt Ihr mal ins Gästebuch gesehen? Da hat sich einer verewigt, der Ungeheuer jagte. Danach hatte er es sehr eilig.','Have you ever had a look at the guest book? There’s a fellow in there who used to hunt monsters. He was in a great hurry after that.']});
I18N_D[TV_GERUECHT[0].z[1]]=TV_GERUECHT[0].z[2];

/* ---------- Kulissen ---------- */
// Glockenpfosten am Strand. e.k: mond, anker, stern, fisch
const GB_ZEICHEN={mond:['.##.','##..','#...','##..','.##.'],anker:['.#..','###.','.#..','#.#.','###.'],stern:['.#..','###.','.#..','#.#.','....'],fisch:['....','##.#','####','##.#','....']};
let gbSchwung={k:'',t:-9999};
ORT_BILD.gbpfosten=function(R,x,y,e){const an=now-gbSchwung.t<1600&&gbSchwung.k===e.k,w=an?Math.round(Math.sin((now-gbSchwung.t)/90)*2.4*(1-(now-gbSchwung.t)/1600)):0;
  R(x+1,y+12,14,3,'rgba(40,30,20,.3)');R(x+4,y-9,4,23,'#1a1020');R(x+5,y-8,2,21,'#8a7258');R(x+5,y-8,1,21,'#b09a78');R(x+4,y-10,11,3,'#1a1020');R(x+5,y-9,9,1,'#a88c68');
  // Glocke am Querholz
  R(x+11+w,y-7,2,2,'#1a1020');R(x+9+w,y-5,6,6,'#1a1020');R(x+8+w,y-1,8,3,'#1a1020');R(x+10+w,y-4,4,5,'#b8863c');R(x+10+w,y-4,1,5,'#f0d080');R(x+9+w,y,6,1,'#d8a850');R(x+11+w,y+2,2,1,an?'#8af0e8':'#5a4020');
  // Zeichen auf einem Brettchen
  R(x+2,y+1,8,9,'#1a1020');R(x+3,y+2,6,7,'#d8c8a0');GB_ZEICHEN[e.k].forEach((z,j)=>[...z].forEach((c,i)=>{if(c==='#')R(x+4+i,y+3+j,1,1,'#2a4a6a')}))};
// Stehender Stein mit ein bis fünf Sternen
const GB_STEINE=[[12,15,3],[15,16,1],[15,18,5],[12,18,2],[10,17,4]];// x, y, Sterne
const GB_STERNE={1:[[7,-3]],2:[[5,-5],[9,0]],3:[[7,-7],[5,-1],[9,3]],4:[[5,-7],[9,-5],[5,0],[9,2]],5:[[5,-8],[9,-7],[7,-3],[5,1],[9,3]]};
const gbBrennt=n=>isNight()&&gbSt('gbstern')<2&&!!((S.flags.gbLicht||0)&1<<n-1);
LI_DING.gbsteinan=[46,'150,200,255',8,-2,.85];
ORT_BILD.gbstein=ORT_BILD.gbsteinan=function(R,x,y,e){const an=gbBrennt(e.n);R(x,y+11,16,4,'rgba(20,24,48,.35)');
  if(an){R(x-3,y-14,22,28,'rgba(140,190,255,.14)');R(x-1,y-12,18,26,'rgba(170,210,255,.16)')}
  R(x+2,y-11,12,25,'#141428');R(x+3,y-13,9,3,'#141428');R(x+3,y-10,10,23,'#6a6c84');R(x+4,y-12,7,3,'#7e8098');R(x+3,y-10,2,22,'#9294ac');R(x+11,y-8,2,21,'#4a4c64');R(x+2,y+11,12,3,'#dfe8f4');R(x+4,y-13,6,1,'#eef4ff');
  for(const[a,b]of GB_STERNE[e.n]){const c=an?'#ffffff':'#34364e',d=an?'#8ac8ff':'#50526a';R(x+a,y+b,1,1,c);R(x+a-1,y+b,1,1,d);R(x+a+1,y+b,1,1,d);R(x+a,y+b-1,1,1,d);R(x+a,y+b+1,1,1,d)}};
// Schwarzer Tümpel: liegt über zwei Feldern Wasser
osDing('gbteich',[5,8,44,32],R=>{const oval=(rx,ry,c)=>{for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-y*y/ry/ry))+Math.sin(y*1.7)*1.2);R(16-w,8+y,w*2,1,c)}};oval(19,13,'#2a2420');oval(18,12,'#141420');oval(17,11,'#07080f');oval(15,9,'#030409');
    // ein schmaler Glanz verrät, dass es Wasser ist
    for(const[a,b,w]of[[6,4,9],[18,1,6],[9,13,12],[22,11,5]]){R(a,b,w,1,'#1c2a3c');R(a+2,b,Math.max(1,w-5),1,'#34485e')}
    // totes Schilf und ein Fischgerippe am Rand
    for(const[a,b,c]of[[-1,6,9],[3,18,8],[29,3,10],[33,13,9],[31,17,7]]){R(a,b-c,1,c+3,'#4a4234');R(a+1,b-c+2,1,3,'#7a6c50')}R(20,19,7,1,'#cfcab4');for(const x of[21,23,25])R(x,18,1,3,'#cfcab4');R(27,18,2,3,'#cfcab4')},
  {flach:1,rand:'#1a1614',leben(R,x,y,e){const k=Math.floor(now/500)%4;if(e.wach){R(x+4+k*3,y+5,9,1,'#c8f0ff');R(x+14,y+12-k,10,1,'#5a7a98');R(x+12,y+4,8,8,'rgba(200,240,255,.22)')}}});
OS_ZIER.moor=OS_ZIER.moor.filter(([,x,y])=>!(x>=14&&x<=17&&y>=16&&y<=18));
// Gästebuch auf einem Stehpult
ORT_BILD.gbbuch=function(R,x,y){R(x+1,y+12,14,3,'rgba(0,0,0,.35)');R(x+5,y+2,6,12,'#1a1020');R(x+6,y+3,4,10,'#6a4426');R(x+3,y+12,10,2,'#1a1020');R(x+4,y+12,8,1,'#8a5c38');R(x,y-4,16,8,'#1a1020');R(x+1,y-3,14,6,'#8a5c38');R(x+2,y-3,6,5,'#f0e6cc');R(x+8,y-3,6,5,'#e2d6b6');R(x+7,y-3,1,5,'#a89878');for(let i=0;i<2;i++){R(x+3,y-2+i*2,4,1,'#7a6a5a');R(x+9,y-2+i*2,4,1,'#7a6a5a')}R(x+13,y-7,1,5,'#f8f4e8')};
// Stapel Steuerlisten, aus dem eine Seite herausragt
ORT_BILD.gbstapel=function(R,x,y){R(x+1,y+12,14,3,'rgba(0,0,0,.35)');for(let i=0;i<4;i++){R(x+1+i%2,y+9-i*3,14,4,'#1a1020');R(x+2+i%2,y+10-i*3,12,2,['#8a4a3a','#5a6a4a','#4a5a7a','#8a7a4a'][i]);R(x+11+i%2,y+10-i*3,3,2,'#e0d4b4')}R(x+9,y+2,8,5,'#1a1020');R(x+10,y+3,6,3,'#fff8e0');R(x+11,y+4,4,1,'#7a6a5a')};
// Gefaltetes Blatt unter einem Stein
ORT_BILD.gbblatt=function(R,x,y){R(x+3,y+10,11,3,'rgba(20,16,32,.3)');R(x+2,y+4,10,8,'#1a1420');R(x+3,y+5,8,6,'#f4ecd4');R(x+4,y+7,5,1,'#8a7a6a');R(x+4,y+9,4,1,'#8a7a6a');R(x+8,y+6,7,6,'#1a1420');R(x+9,y+7,5,4,'#8a8a94');R(x+9,y+7,5,1,'#b8b8c4')};

/* ---------- Die Rätsel ---------- */
function gbKlang(f){if(muted||!OPT.sfx)return;try{if(!audio()||AC.state!=='running')return;const c=AC.currentTime;for(const[m,v]of[[1,.16],[2.4,.06],[3,.04],[5.1,.02]]){const o=AC.createOscillator(),a=AC.createGain();o.frequency.value=f*m;a.gain.setValueAtTime(.0001,c);a.gain.linearRampToValueAtTime(v*VOL[OPT.sfx],c+.01);a.gain.exponentialRampToValueAtTime(.0001,c+2/m+.4);o.connect(a).connect(AC.destination);o.start(c);o.stop(c+2.5)}}catch(e){}}
const gbNochmal=async(id,frage)=>{if(await ask(frage,['Ja','Lieber nicht'])===0)await gbKampf(id)};
async function gbGeloest(id){S.flags['gb_'+id]=1;save();await sz(id+'_1');await gbFrage(id)}
async function gbFrage(id){if(id!=='gbspiegel'&&await ask('Etwas sehr Großes kommt. Bleiben?',['Bleiben','Weglaufen wie Ottokar'])!==0)return sz(id+'_weg');return gbKampf(id)}

// Möwenbucht: vier Glöckchen
const GB_GLOCKEN=[['fisch',17,3,262],['anker',18,6,330],['stern',17,10,494],['mond',18,13,392]],GB_FOLGE=['mond','anker','stern'];
const GB_HOLZ={mond:'Eine kleine Glocke an einem Pfosten. In das Holz ist ein Mond geschnitzt.',anker:'Eine kleine Glocke an einem Pfosten. In das Holz ist ein Anker geschnitzt.',stern:'Eine kleine Glocke an einem Pfosten. In das Holz ist ein Stern geschnitzt.',fisch:'Eine kleine Glocke an einem Pfosten. In das Holz ist ein Fisch geschnitzt.'};
let gbReihe=[],gbGesehen={};
async function gbLaeuten(k){
  const st=gbSt('gbglocke');
  if(st===1&&isNight())return gbNochmal('gbglocke','Weit draußen wartet ein kleines Licht. Noch einmal läuten?');
  if(!gbGesehen[k]){gbGesehen[k]=1;await Nar(GB_HOLZ[k])}
  if(await ask('Die Glocke läuten?',['Läuten','Lassen'])!==0)return;
  gbSchwung={k,t:now};gbKlang(GB_GLOCKEN.find(g=>g[0]===k)[3]);await sleep(700);
  if(st>=2)return Nar('Die Glocke klingt nur noch wie eine Glocke. Niemand antwortet.');
  if(!isNight()){gbReihe=[];return Nar('Der Ton ist dünn und verliert sich im Tag. Das Meer hört nicht zu.')}
  if(k==='fisch'){gbReihe=[];return Nar('Unter dem Wasser dreht sich etwas um und schläft weiter.')}
  gbReihe.push(k);
  if(gbReihe.length<3)return Nar(gbReihe.length<2?'Der Ton geht weit hinaus. Etwas im Wasser hält still.':'Der Ton geht weit hinaus. Etwas im Wasser kommt näher.');
  const ok=gbReihe.join()===GB_FOLGE.join();gbReihe=[];
  if(!ok)return Nar('Das Meer zieht sich ein Stück zurück. Dann kommt es wieder, als wäre nichts gewesen.');
  await gbGeloest('gbglocke');
}
// Bergpass: fünf Steine, drei davon ergeben sieben
async function gbStein(n){
  const f=S.flags,st=gbSt('gbstern');
  if(st>=2)return Nar('Die Sterne im Stein leuchten nicht mehr. Man kann sie noch zählen.');
  if(!isNight())return Nar('Nachts geht hier vielleicht mehr. Bei Tag ist der Stein nur kalt.');
  if(st===1)return gbNochmal('gbstern','Hoch oben murmelt jemand Zahlen. Die drei Steine noch einmal anzünden?');
  f.gbLicht=(f.gbLicht||0)^1<<n-1;const an=[1,2,3,4,5].filter(i=>f.gbLicht&1<<i-1),hell=an.includes(n);
  if(hell)gbKlang(330+n*66);else sfx('back');
  await Nar(hell?'Die Sterne im Stein leuchten auf.':'Die Sterne im Stein verlöschen.');
  if(an.length>3)return Nar('Zu viel Licht. Der Himmel darüber wird blass.');
  if(an.length===3&&an.reduce((a,b)=>a+b)===7)await gbGeloest('gbstern');
}
// Irrmoor: der Weg um den Schwarzen Tümpel wird als Winkel mitgezählt
const GB_TEICH={x:15,y:17,mx:15.5,my:17,r:3.3};
let gbKreis={w:null,s:0,n:0};
const gbAmTeich=()=>S&&S.map==='moor'&&gbDa()&&Math.hypot(S.x-GB_TEICH.mx,(S.y-GB_TEICH.my)*1.2)<=GB_TEICH.r;
async function gbSchritt(){
  if(!gbAmTeich()){gbKreis={w:null,s:0,n:0};return}
  const st=gbSt('gbspiegel');if(st)return;
  const w=Math.atan2(S.y-GB_TEICH.my,S.x-GB_TEICH.mx),K_=gbKreis;
  if(K_.w!=null){let d=w-K_.w;if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;K_.s+=d}K_.w=w;
  // Auf der Karte ist Osten rechts: Die Sonne läuft rechts herum, gegen sie heißt links herum, also mit fallendem Winkel
  if(K_.s>=Math.PI*2-.01){gbKreis={w,s:0,n:0};return Nar('Das Wasser kräuselt sich und wird wieder glatt. Falsch herum.')}
  if(K_.s>-Math.PI*2+.01)return;
  K_.s+=Math.PI*2;K_.n++;boaTon('glocke',.3+K_.n*.15);
  if(K_.n<3)return Nar(K_.n===1?'Eins... Das Moor hält den Atem an.':'Zwei... Der Teich wird dunkler.');
  gbKreis={w:null,s:0,n:0};S.flags.gb_gbspiegel=1;save();await Nar('Drei. Jemand sieht aus dem Teich herauf.');
}
async function gbTeichSehen(){
  const st=gbSt('gbspiegel');
  if(st>=2)return Nar('Ein gewöhnlicher Teich. Ein Frosch springt hinein.');
  if(!st)return Nar('Das Wasser ist schwarz. Es spiegelt nichts, nicht einmal Kael. Ringsum ist kein Frosch zu hören.');
  if(!S.seal){await sz('gbspiegel_frei');S.flags.gb_gbspiegel=3;bes('gbspiegel').s=1;bes('gbspiegel').w=mbMax('gbspiegel');return gbBeute('gbspiegel')}
  if(S.flags.gbSah)return gbNochmal('gbspiegel','Der Teich ist noch glatt wie Glas. Noch einmal hineinsehen?');
  S.flags.gbSah=1;await sz('gbspiegel_1');await gbKampf('gbspiegel');
}
{const alt=onStep;onStep=async function(){if(gbAmTeich()&&gbSt('gbspiegel')<2)S.steps=0;await alt();if(S&&mode==='walk')await gbSchritt()}}

/* ---------- Kampf und Beute ---------- */
const GB_RUF={gbglocke:'Der Glöckner hebt sein Licht!',gbstern:'Der Sternzähler fängt bei euch an!',gbspiegel:'Das Spiegelbild zieht dieselbe Waffe!'};
const GB_BEUTE={gbglocke:['gbstummeglocke','gbglockenhammer'],gbstern:['gbsiebenstern','gbsternstab'],gbspiegel:['gbstillerspiegel','gbstilleswasser']};
async function gbKampf(id){
  const r=await battle([id],{boss:1,noFlee:1,safe:1,intro:GB_RUF[id]});
  if(r!=='win'){for(const m of S.party){const s=stats(m);m.hp=Math.max(m.hp,Math.ceil(s.mhp*.3))}await sz(id+'_aus');return save()}
  S.flags['gb_'+id]=2;await sz(id+'_win');await gbBeute(id);
}
async function gbBeute(id){
  for(const k of GB_BEUTE[id])await gainGear(k,'Gefunden');
  if(gbAlle()&&!S.flags.gbEnde){S.flags.gbEnde=1;await sz('gbLetzte');achCheck()}
  save();
}
async function gbSeite(n){S.flags['gbv'+n]=1;await sz('gbSeite'+n);save()}

{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!gbDa())return a;
  const p=(id,x,y,o)=>{if(!(S.x===x&&S.y===y)&&!a.some(e=>e.x===x&&e.y===y))a.push({id,x,y,...o})};
  if(S.map==='bucht')for(const[k,x,y]of GB_GLOCKEN)p('gbg_'+k,x,y,{prop:'gbpfosten',k,talk:()=>gbLaeuten(k)});
  else if(S.map==='pass')for(const[x,y,n]of GB_STEINE)p('gbs_'+n,x,y,{prop:gbBrennt(n)?'gbsteinan':'gbstein',n,talk:()=>gbStein(n)});
  else if(S.map==='moor'){p('gbteich',GB_TEICH.x,GB_TEICH.y,{prop:'gbteich',wach:gbSt('gbspiegel')===1,talk:gbTeichSehen});p('gbteich2',GB_TEICH.x+1,GB_TEICH.y,{prop:'tvleer',talk:gbTeichSehen})}
  else if(S.map==='taverne')p('gbbuch',11,12,{prop:'gbbuch',talk:()=>gbSeite(1)});
  else if(S.map==='archiv')p('gbstapel',18,11,{prop:'gbstapel',talk:()=>gbSeite(2)});
  else if(S.map==='dorf')p('gbblatt',13,7,{prop:'gbblatt',talk:()=>gbSeite(3)});
  return a}}
// Die Verse stehen bei den Nebenzielen, ohne Ziel auf der Karte
{const alt=fqSide;fqSide=function(){const s=alt();if(gbDa())GB_IDS.forEach((id,i)=>{if(S.flags['gbv'+(i+1)]&&gbSt(id)<2)s.push(nz('gbv'+(i+1),GB_VOR[i]+GB_VERS[i][0]))});return s}}
TB.push({k:'geheim',w:f=>f.gbv1||f.gbv2||f.gbv3||GB_IDS.some(id=>f['gb_'+id]),n:'Ottokars Ungeheuer',t:[
  'Ein Ungeheuerjäger namens Ottokar Hasenfuß hat Verse hinterlassen. Drei Wesen, die auf keinem Aushang stehen. Er ist vor ihnen weggelaufen. Ich werde das nicht tun.',
  'Ottokar schreibt: Nicht wecken. Warum schreibt einer ein Rätsel auf, wenn er nicht will, dass man es löst?',
  'Ottokar schreibt: Nicht wecken. Warum schreibt einer ein Rätsel auf, wenn er nicht will, dass man es löst?',
  'Er hat drei Wesen gefunden, die niemandem etwas tun, und ist nach Hause gegangen. Ich habe drei Rätsel gelöst und dreimal zugeschlagen. Oder ich hätte es getan.']});
ACH.push({id:'geheim',n:'Nicht wecken',d:'Finde alle drei, vor denen Ottokar Hasenfuß weggelaufen ist.',t:()=>gbAlle()});

/* ---------- Eigenheiten im Kampf ---------- */
// Der Sternzähler wird mit jeder Runde stärker. Wer seinen angekündigten Angriff unterbricht, bringt ihn durcheinander
const GB_ZAHL=['null','eins','zwei','drei','vier','fünf','sechs','sieben'],GB_ZAHL_K=.045;
['zero','one','two','three','four','five','six','seven'].forEach((e,i)=>I18N_D[GB_ZAHL[i]]??=e);
function gbZaehl(e,n){const a=1+(e.zahl||0)*GB_ZAHL_K,b=1+n*GB_ZAHL_K;e.st.atk=e.st.atk/a*b;e.st.mag=e.st.mag/a*b;e.zahl=n}
{const alt=roundEnd;roundEnd=async function(){const r=await alt();if(!r&&B)for(const e of aliveEn())if(e.id==='gbstern'&&(e.zahl||0)<7){gbZaehl(e,(e.zahl||0)+1);const[x,y]=eC(e);fx(x,y-40,String(e.zahl),'#cfe0ff',true);gbKlang(300+e.zahl*50);await bmsg(`Er zählt: ${tr(GB_ZAHL[e.zahl])}.`,650);quiet()}return r}}
{const alt=planBruch;planBruch=function(e){alt(e);if(e.id==='gbstern'&&e.zahl){gbZaehl(e,0);const[x,y]=eC(e);setTimeout(()=>{if(B){fx(x,y-46,'Der Sternzähler hat sich verzählt!','#ffe07a',0)}},500*spdF())}}}
// In der ersten Gestalt macht das Spiegelbild nach, was Kael tut: Wehrt Kael ab, wehrt es auch ab (nicht zweimal hintereinander)
async function gbNachahmen(e){const k=B.pa.find(m=>m.id==='kael');
  if(e.id!=='gbspiegel'||(e.ph||1)>1||e.plan||!k||k.hp<=0||!k.guard||e.gbNach===B.runde-1)return false;
  e.gbNach=B.runde;eBuf(e,['def',2]);await bmsg('Das Spiegelbild hebt die Waffe schützend vor sich, genau wie Kael.',1100);quiet();return true}
/* Schmuck: Stumme Glocke (gbstummeglocke) unterbricht einmal je Kampf, Splitter des Teichs (gbstillerspiegel) wirft Schaden zurück,
   der siebte Stern (gbsiebenstern) zählt die Handlungen der Gruppe */
const gbTraeger=k=>B&&B.pa.find(m=>m.hp>0&&gwTraegt(m,k));
{const alt=enemyTurn;enemyTurn=async function(e){
  if(await gbNachahmen(e))return;
  const b=B,vor=e.plan;b.gbWer=e;b.gbZur=0;
  try{await alt(e)}finally{b.gbWer=null}
  if(B!==b)return;
  if(b.gbZur>0&&e.hp>0){const v=Math.max(1,Math.round(b.gbZur/3)),[x,y]=eC(e);b.gbZur=0;fxStar(x,y,1,'#c8f0ff');fx(x,y-e.s*10-14,'Gespiegelt','#c8f0ff',0);hurt(e,v,1,{});await sleep(260);quiet()}
  const t=gbTraeger('gbstummeglocke');
  if(e.plan&&e.plan!==vor&&!b.gbStumm&&e.hp>0&&t){b.gbStumm=1;const[x,y]=pC(t);fxRing(x,y,'#d8a850');await bmsg('Die Stumme Glocke schlägt, ohne einen Ton!',900);if(B===b&&e.plan)planBruch(e);await sleep(300);quiet()}}}
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(!B)return alt(t,dmg,isEnemy,o);
  if(isEnemy){if(B.gbDoppelt&&dmg>0&&!o.poison)dmg*=2;return alt(t,dmg,isEnemy,o)}
  const lp=t.hp,b=B;alt(t,dmg,isEnemy,o);
  if(b.gbWer&&!o.poison&&t.hp<lp&&gwTraegt(t,'gbstillerspiegel'))b.gbZur+=lp-t.hp}}
{const alt=doCmd;doCmd=async function(u,c){
  const b=B,t=c.type!=='swap'&&gbTraeger('gbsiebenstern');if(!t)return alt(u,c);
  b.gbHand=(b.gbHand||0)+1;const n=(b.gbHand-1)%7+1,[x,y]=pC(t);
  fx(x,y-26,n<7?`${n}/7`:'Sieben!',n<7?'#a8c0ff':'#fff0a0',n===7);if(n===7){b.gbDoppelt=1;fxRing(x,y,'#cfe0ff');gbKlang(660)}
  try{return await alt(u,c)}finally{b.gbDoppelt=0}}}

/* ---------- Das Spiegelbild sieht aus wie Kael ---------- */
const GB_SPIEGEL={};
Object.defineProperty(LK,'gbspiegel',{enumerable:true,configurable:true,get(){const f=S&&S.fem?1:0;if(!GB_SPIEGEL[f])try{GB_SPIEGEL[f]={...lookOf(mkMember('kael')),seal:false,spiegel:1}}catch(e){return{...LK.kael,seal:false,spiegel:1}}return GB_SPIEGEL[f]}});
{const ton=zgTon('#0a1020','#5a7088','#e0f4ff',.8),AUG={EYE:'#0a1020',IRI:'#c8f0ff',HL:'#ffffff',SEAL:'#5a7088'},alt=hdMake;
  hdMake=function(o){if(!o.spiegel)return alt(o);const{spiegel,...r}=o,P=alt(r),L=P.map(e=>e.slice?e.slice():e);if(P.ho)L.ho=P.ho;zgFaerben(L,0,'gbsp',ton);for(const e of L)if(AUG[e[4]])e[4]=AUG[e[4]];if(o.zgm!=='gbspiegel')return L;
    // zweite Gestalt: Hinter ihm stehen noch zwei, dunkler und tiefer im Wasser
    const{zgm,...n}=r,F=alt(n),D=[];for(const[dx,dy,c]of[[-11,-4,'#22304a'],[12,-5,'#1a2640']])for(const e of F)D.push([e[0]+dx,e[1]+dy,e[2],e[3],e[4]==='IRI'||e[4]==='HL'?'#c8f0ff':e[4][0]==='#'&&e[4].length===7?gbMix(ton(e[4]),c,.7):c]);
    L.unshift(...D);return L}}
const GB_PLATZ={gbglocke:{s:1,x:72,y:108,hoch:30,breit:44},gbstern:{s:1,x:70,y:112,hoch:44,breit:30}};
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(GB_PLATZ[id])Object.assign(e,GB_PLATZ[id]);
  // Ab Kapitel 4 ist die Gruppe viel besser ausgerüstet; die drei sollen auch dann noch wehtun
  if(GB_IDS.includes(id)&&S.chap>=4){e.mhp=Math.round(e.mhp*1.3);e.hp=e.mhp;for(const k of['atk','mag'])e.st[k]=Math.round(e.st[k]*1.14)}
  else if(id==='gbspiegel'){const k=S.party.find(m=>m.id==='kael');if(k)e.lk={...lookOf(k),seal:false,spiegel:1}}return e}}
{const alt=mittig;mittig=function(e){const p=GB_PLATZ[e.id];if(p){e.x=p.x;e.y=p.y}else alt(e)}}

/* ---------- Zerfall ---------- */
Object.assign(ZF_ART,{gbglocke:'schaum',gbstern:'stern',gbspiegel:'schleim'});

/* ---------- Zweite Gestalt ---------- */
Object.assign(ZG,{gbglocke:{c:['#0c4a5a','#6af0e0','#ffffff']},gbstern:{c:['#2a3a9a','#8ac8ff','#ffffff']},gbspiegel:{mensch:1,c:['#101828','#8ab8d8','#ffffff']}});
Object.assign(ZG_LAGE,{gbglocke:[8,-5,0,-3,2,1],gbstern:[6,-4,0,-2,3,1]});
Object.assign(ZG_BILD,{
  // Das Netz ist gerissen, die Haut wird schwarz, und er leuchtet von innen
  gbglocke:{ton:c=>zgWarm(c)>30||zgHell(c)>.82?c:zgTon('#02040c','#0e2c40','#5ac8d0',.62)(c),
    hinten(M,z){const f=gbRamp('#0e2434','#02040c','#6af0e0');M.ruck(z.X*.6,z.Y);for(let i=0;i<7;i++){const a=-14+i*3,b=16+i*5,k=(z.q?3:-3)*(i%2?1:-1),e=[-46+i*2.4+(i%3)*4,-14+i*11+k];M.kette([[a,b,2.4],[(a+e[0])/2,(b+e[1])/2-8,1.6],[e[0],e[1],.7]],f);M.k(e[0],e[1],2.6,2.6,'#1c6a78',null,0);M.k(e[0],e[1],1.6,1.6,'#8af0e8',null,0);M.p(e[0],e[1],'#ffffff')}},
    vorn(M,z){M.ruck(z.X*.8,z.Y);const P=['#1c6a78','#6af0e0','#ffffff'];
      for(const[x0,y0,x1,y1,n]of[[-8,16,24,4,8],[-11,27,22,20,8],[-9,38,18,34,7],[0,47,24,48,6]])for(let i=0;i<n;i++){const q=i/(n-1),x=x0+(x1-x0)*q,y=y0+(y1-y0)*q-Math.sin(q*3.14)*3;M.k(x,y,1.7,1.7,P[0],null,0);M.k(x,y,1,1,(i+(z.q?1:0))%3?P[1]:P[2],null,0)}
      zgRiss(M,[[30,6],[36,10],[33,15],[39,19]],P);const r=gbRamp('#8a7a58','#1c1a20','#e8dcb0');for(const l of[[[-10,20],[-16,34],[-13,46]],[[6,8],[2,-2],[-4,-4]]])M.kette(l.map(([a,b])=>[a,b,.8]),r,null,0);
      M.ruck();for(const[a,b]of[[-20,60],[8,61],[40,62],[72,60]])M.k(a,b,8,1.6,'#0e4454',null,0);zgFunken(M,[[-26,30],[84,34],[70,6],[-6,-16]],P,z.q)}},
  // Die Sterne aus dem Mantel hängen als Bild hinter ihm, sieben davon brennen
  gbstern:{ton:c=>zgWarm(c)>50?zgTon('#3a1c10','#e0a040','#ffffff',.4)(c):c,
    hinten(M,z){M.ruck(z.X*.5,z.Y*.6);const S7=[[-22,18],[-26,-14],[-6,-42],[40,-66],[84,-44],[102,-12],[98,20]];for(let i=0;i<6;i++)M.ln(...S7[i],...S7[i+1],'#3a58c8');S7.forEach(([a,b],i)=>{const n=(i+(z.q?1:0))%2?7:5.4;M.k(a,b,n*.7,n*.7,'#2a3a9a',null,0);for(const[u,v]of[[n,0],[-n,0],[0,n],[0,-n]])M.v([[a+(v?1.6:0),b+(u?1.6:0)],[a-(v?1.6:0),b-(u?1.6:0)],[a+u,b+v]],'#8ac8ff');M.k(a,b,1.9,1.9,'#ffffff',null,0)})},
    vorn(M,z){M.ruck(z.X*.8,z.Y);const P=['#1c2468','#8ac8ff','#ffffff'];for(const l of[[[27,-12],[32,-4],[28,4],[35,12],[31,24]],[[53,-10],[49,0],[54,8],[48,16],[52,30],[47,42]],[[30,30],[36,36],[33,46]]])zgRiss(M,l,P,3);
      // ein Ring ist abgesprungen
      M.ruck();const me=gbRamp('#c0924a','#201020','#fff4c0');M.kette([[66,59,1.5],[74,55,1.6],[83,56,1.5],[88,60,1.3]],me);for(const[a,b]of[[4,60],[24,62],[56,62]])M.v([[a-4,b],[a-2,b-4],[a+3,b-3],[a+5,b]],gbRamp('#6a6c84','#10101e','#e8ecff'));zgFunken(M,[[-10,44],[90,40],[14,-36],[72,-30]],P,z.q)}}
});
// Kreise auf dem Wasser und ein Riss wie in einem Spiegel
ZG_MENSCH.gbspiegel={
  hinten(M,z){M.ruck();for(const[r,c]of[[34,'#16203a'],[26,'#2a3a58'],[17,'#101828']])M.k(41,60,r,r*.16,c,null,0);},
  vorn(M,z){M.ruck(z.X,z.Y);zgRiss(M,[[46,36],[42,40],[44,45],[39,50]],['#0a1020','#c8f0ff','#ffffff'],1);for(const[a,b]of[[34,44],[47,42],[38,52]])M.g(a,b,a,b+5+(z.q?1:0),.8,.4,'#c8f0ff',null,0);M.ruck();zgFunken(M,[[20,40,.8],[64,36,.8],[58,20,.8]],['#16203a','#8ab8d8','#ffffff'],z.q)}};

/* ---------- Auftritte ---------- */
Object.assign(BOA_ZEILE,{gbglocke:['Er läutet für ein Dorf unter dem Meer','He Rings for a Village Beneath the Sea'],gbstern:['Vier Millionen, und keiner darf fehlen','Four Million, and None May Be Missing'],gbspiegel:['Es kennt jedes deiner Worte','It Knows Your Every Word']});
for(const id of GB_IDS)I18N_D[BOA_ZEILE[id][0]]=BOA_ZEILE[id][1];
Object.assign(BOA_SZENE,{
  // Erst ist da nur ein kleines Licht, das schwingt. Dann sieht man, woran es hängt
  async gbglocke(e,z){boaHimmel(z,5200,'#020a14',.95);z.bild(3000,(k,a)=>{g.globalAlpha=a*.82;ulVoll('#02060e');g.globalAlpha=a;const w=Math.sin(now/330),x=z.re-8+w*9,y=z.ob+34+Math.abs(w)*2,n=EASE.o(ulK(k,0,.6));tkSchein(x,y,20+n*34,'#6af0e0',a*(.35+n*.4));ulKreis(x,y,2+n*2.4,'#ffffff',a);
      // die Zähne fangen das Licht
      const q=ulK(k,.55,.9);if(q>0)for(let i=0;i<9;i++){g.globalAlpha=a*q;ulVieleck([[z.re-44+i*6,z.y-46+i%2*20],[z.re-40+i*6,z.y-46+i%2*20],[z.re-42+i*6,z.y-(i%2?42:32)+i%2*4]],'#c8f4e8')}});
    for(let i=0;i<3;i++){boaTon('glocke',.5+i*.3);tkRing(z.re-8,z.ob+34,40+i*26,'#6af0e0',900);await z.w(560)}
    boaWoge(z,1400,70,['#041c2c','#0e4a5e','#3a9aa8']);boaTon('bruell');await z.w(420);await z.schemen(520,'#04141e');z.wucht(16,['#6af0e0','#c8fff4','#1a5a6a']);tkSplitter(z.x,z.y-8,34,['#8af0e8','#ffffff','#1a5a6a'],1.4);z.name();e.pose='strike';await z.w(520)},
  // Sieben Sterne gehen an, einer nach dem anderen. Dann stehen sie in einer Reihe auf
  async gbstern(e,z){const P=[[z.mx-44,z.ob+66],[z.mx-34,z.ob+30],[z.mx-10,z.ob+10],[z.mx+8,z.ob+2],[z.mx+30,z.ob+22],[z.mx+42,z.ob+54],[z.mx+20,z.y-10]];boaHimmel(z,5600,'#060820',.96,(k,a)=>{for(let i=0;i<60;i++){g.globalAlpha=a*(.35+.35*Math.sin(now/400+i));g.fillStyle=i%5?'#8a9ae0':'#ffffff';g.fillRect(i*53%340-10,i*37%104,1,1)}});
    z.bild(3300,(k,a)=>{P.forEach(([x,y],i)=>{const q=ulK(k,i*.075,i*.075+.05);if(q<=0)return;if(i){g.globalAlpha=a*q*.6;g.strokeStyle='#8ac8ff';g.lineWidth=1;g.beginPath();g.moveTo(...P[i-1]);g.lineTo(x,y);g.stroke()}tkSchein(x,y,12,'#8ac8ff',a*q);const n=(5+Math.sin(now/90+i))*q;g.globalAlpha=a;for(const[u,v]of[[n,0],[-n,0],[0,n],[0,-n]])ulVieleck([[x+(v?1.2:0),y+(u?1.2:0)],[x-(v?1.2:0),y-(u?1.2:0)],[x+u,y+v]],'#e8f4ff')})});
    for(let i=0;i<7;i++){gbKlang(330+i*66);await z.w(230)}
    await z.schemen(760,'#141a4a');z.blitz('#cfe0ff',.5);z.wucht(15,['#6a6c84','#cfe0ff','#3a3c50']);z.name();await z.pose('cast',560)},
  // Nichts bricht hervor. Das Wasser steigt bis zu den Knöcheln, und jemand kommt genauso schnell näher wie Kael
  async gbspiegel(e,z){z.bild(5200,(k,a)=>{const q=EASE.o(ulK(k,0,.25));g.globalAlpha=a*.72*q;const v=g.createLinearGradient(0,92,0,180);v.addColorStop(0,'#05060e00');v.addColorStop(.3,'#05060e');v.addColorStop(1,'#0c1424');g.fillStyle=v;g.fillRect(-96,92,W+192,120);g.strokeStyle='#8ab8d8';g.lineWidth=1;for(let i=0;i<5;i++){const n=(k*2.4+i/5)%1;g.globalAlpha=a*(1-n)*.7;g.beginPath();g.ellipse(z.x,z.y,8+n*150,2+n*30,0,0,7);g.stroke()}},1);
    B.dimT=.6;boaTon('glocke',.35);await z.w(700);await z.schemen(1300,'#05060e');boaTon('glocke',.5);tkRing(z.x,z.y,90,'#c8f0ff',900,.3);z.name();await z.w(300);await z.pose('strike',420);await z.w(200)}
});

/* ---------- Angekündigte Angriffe ---------- */
BA_BILD.gbglocke={
  // Unter dem Meer: die versunkene Kirche, ihre Glocke schwingt, die Druckwelle kommt durch das Wasser
  async 'Glockenschlag der Tiefe'(e,z){const BL=tkRnd(34,()=>[rnd(-10,W+10),rnd(1,3.4),rnd(0,1)]),t0=now;
    ulBuehne(4300,['#02060e','#0a2c3c','#1a5a6a'],['#12303a','#040a12'],(k,a)=>{g.globalAlpha=a;for(const[x,b,h]of[[18,26,20],[236,30,26],[284,24,18],[60,22,16]]){g.fillStyle='#061a26';g.fillRect(x,UL_BODEN-h,b,h+1);ulVieleck([[x-3,UL_BODEN-h],[x+b/2,UL_BODEN-h-12],[x+b+3,UL_BODEN-h]],'#061a26')}
      g.fillStyle='#08222e';g.fillRect(126,UL_BODEN-52,44,53);g.fillStyle='#02060e';g.fillRect(136,UL_BODEN-46,24,26);ulVieleck([[120,UL_BODEN-52],[148,UL_BODEN-86],[176,UL_BODEN-52]],'#08222e');
      const w=Math.sin((now-t0)/260)*.5;g.save();g.translate(148,UL_BODEN-46);g.rotate(w);tkSchein(0,18,26,'#6af0e0',a*.7);g.globalAlpha=a;ulVieleck([[-3,0],[3,0],[6,5],[7,13],[11,19],[-11,19],[-7,13],[-6,5]],'#d8a850');g.fillStyle='#8af0e8';g.fillRect(-2,19,4,4);g.restore();
      for(const[x,r,p]of BL){const y=((UL_BODEN-(now/22+p*140)%150)+150)%150-30;ulKreis(x+Math.sin(now/200+p*9)*3,y,r,'#8af0e8',a*.35)}});
    e.cast=1;for(let i=0;i<3;i++){boaTon('glocke',.7+i*.3);ulWelle(148,UL_BODEN-8,'#6af0e0',90+i*50,900);shake(3+i*3,300);await sleep(480)}
    tkBild(1300,k=>{for(let i=0;i<4;i++){const q=ulK(k,i*.14,i*.14+.5);if(q<=0||q>=1)continue;g.globalAlpha=(1-q)*.8;g.strokeStyle=i%2?'#ffffff':'#6af0e0';g.lineWidth=9*(1-q)+1;g.beginPath();g.ellipse(120+q*150,118,18+q*40,62+q*26,0,-1.4,1.4);g.stroke()}});
    await sleep(520);baEin(z,z.mx,z.my,'#6af0e0',['#8af0e8','#1a5a6a','#ffffff','#d8a850'],20,'#c8fff4');z.ziele.forEach((m,i)=>{const[x,y]=pF(m);tkSpaeter(i*60,()=>tkSplitter(x,y-14,14,['#8af0e8','#ffffff','#3a9aa8'],1.1))});await sleep(1200)},
  // Alles wird dunkel bis auf ein kleines Licht. Dann schließt sich das Maul
  async 'Ein Bissen'(e,z){const t=z.t,[x,y]=pC(t);
    tkBild(2500,k=>{const a=ulA(k,.15,.16);g.globalAlpha=a*.93;ulVoll('#01040a');const w=Math.sin(now/240)*5,n=1-ulK(k,.52,.6);if(n>0){tkSchein(x-22+w,y-24,34,'#6af0e0',a*n*.8);ulKreis(x-22+w,y-24,3.4,'#ffffff',a*n)}
      const q=EASE.i(ulK(k,.56,.68)),auf=(1-q)*46,s=1-ulK(k,.82,.95);if(k>.42){g.globalAlpha=a*s;for(const v of[-1,1]){const Y=y+v*(4+auf);ulVieleck([[x-70,Y+v*60],[x-62,Y+v*6],[x-30,Y-v*1],[x+30,Y-v*1],[x+58,Y+v*10],[x+66,Y+v*60]],'#0e2c3a');for(let i=0;i<9;i++){const X=x-46+i*11.4;ulVieleck([[X-4.6,Y+v*3],[X+4.6,Y+v*3],[X+1,Y-v*(18+i%3*7)]],'#d8e8d8');ulVieleck([[X-1,Y+v*3],[X+4.6,Y+v*3],[X+1,Y-v*(18+i%3*7)]],'#8ab0a8')}}}});
    boaTon('glocke',.6);await sleep(700);boaTon('glocke',.4);await sleep(960);baEin(z,z.tx,z.ty,'#d8e8d8',['#d8e8d8','#6a1c38','#1a5a6a'],22,'#c8fff4');baGrollen();await sleep(1250)}
};
BA_BILD.gbstern={
  // Er zeigt auf sieben Sterne, zählt sie laut, und sie fallen
  async 'Sieben auf einmal'(e,z){const P=tkRnd(7,i=>[34+i*42,16+[10,34,4,26,0,30,12][i]]);
    ulBuehne(4700,['#02030e','#0c1244','#3a4a9a'],['#2c3050','#070816'],(k,a)=>{for(let i=0;i<80;i++){g.globalAlpha=a*(.3+.4*Math.abs(Math.sin(now/500+i)));g.fillStyle=i%6?'#8a9ae0':'#ffffff';g.fillRect(i*61%352-16,i*43%UL_BODEN-6,1,1)}ulBerge('#0a0e2c',30,1.6,a);
      P.forEach(([x,y],i)=>{const q=ulK(k,.08+i*.055,.12+i*.055),f=ulK(k,.54+i*.02,.57+i*.02);if(q<=0||f>=1)return;const n=(8+Math.sin(now/80+i)*1.6)*q;tkSchein(x,y,20,'#8ac8ff',a*q*(1-f));g.globalAlpha=a*(1-f);for(const[u,v]of[[n,0],[-n,0],[0,n],[0,-n]])ulVieleck([[x+(v?1.8:0),y+(u?1.8:0)],[x-(v?1.8:0),y-(u?1.8:0)],[x+u,y+v]],'#e8f4ff')})});
    e.cast=1;await sleep(360);for(let i=0;i<7;i++){gbKlang(300+i*60);await sleep(255)}
    P.forEach(([x,y],i)=>{const m=z.ziele[i%z.ziele.length],[a,b]=pF(m),X=a+(i>=z.ziele.length?rnd(-16,16):0),Y=b+(i>=z.ziele.length?rnd(-8,8):0);tkBild(520,k=>{const q=EASE.i(k);for(let j=0;j<9;j++){const p=Math.max(0,q-j*.03);ulKreis(x+(X-x)*p,y+(Y-y)*p,7*(1-j/10),j<2?'#ffffff':'#8ac8ff',(1-j/9)*.8)}},{hell:1,warten:i*80})});
    await sleep(500);for(let i=0;i<6;i++){shake(6,160);boaTon('schlag',.5);await sleep(78)}baEin(z,z.mx,z.my,'#cfe0ff',['#ffffff','#8ac8ff','#3a58c8','#fff0a0'],20,'#e8f4ff');ulRisse(z.mx,z.my,1300,'#8ac8ff',12,120);await sleep(1200)}
};
// Umriss der eigenen Figur, für die Angriffe des Spiegelbilds
const gbGestalt=(e,x,y,pose,a,um=0,s=1.4)=>{g.save();g.globalAlpha=a;fig({...e.lk,pose,eye:'open',fr:0,sw:0},Math.round(x-12*s),Math.round(y-32*s),s,{hd:1,flip:!um});g.restore()};
BA_BILD.gbspiegel={
  // Ein Schnitt, den jeder in der Gruppe kennt
  async 'Dein eigener Schlag'(e,z){const[x,y]=pC(z.t);
    ulBuehne(3300,['#05060e','#141c30','#3a4c68'],['#101828','#05060e'],(k,a)=>{g.globalAlpha=a*.5;for(let i=0;i<9;i++){g.fillStyle='#8ab8d8';g.fillRect(i*41-14+Math.sin(now/600+i)*5,18+i*7%60,26,1)}});
    await baLaden(e,'#c8f0ff',900,'wind');await baHin(e,z.tx-46,z.ty,240,EASE.i);
    // die Welt springt entzwei wie Glas
    e.pose='strike';tkHieb(x,y,-.7,70,'#c8f0ff',7,520);tkHieb(x,y,.6,54,'#ffffff',4,460,90);await sleep(170);baEin(z,z.tx,z.ty,'#c8f0ff',['#c8f0ff','#ffffff','#3a4c68'],22);
    const S_=tkRnd(16,i=>[x+rnd(-70,70),y+rnd(-54,48),rnd(6,17),rnd(0,6),rnd(.3,1)]);tkBild(1100,k=>{for(const[a,b,r,w,v]of S_){const q=EASE.i(k);g.save();g.globalAlpha=(1-k)*.85;g.translate(a,b+q*90*v);g.rotate(w+q*v*2);ulVieleck([[-r,r*.4],[r*.2,-r],[r,r*.6]],'#8ab8d8');ulVieleck([[-r*.7,r*.3],[r*.1,-r*.7],[r*.1,r*.4]],'#e8f8ff');g.restore()}});await sleep(1000);await baHeim(e)},
  // Es geht ins Wasser zurück und kommt von allen Seiten wieder
  async 'Alle deine Gesichter'(e,z){const P=[[150,104],[176,156],[214,86],[296,92],[312,148],[258,170]];
    ulBuehne(4300,['#020308','#0c1424','#2a3a58'],['#0a101e','#020308'],(k,a)=>{g.strokeStyle='#5a7088';g.lineWidth=1;for(let i=0;i<6;i++){const q=(k*2+i/6)%1;g.globalAlpha=a*(1-q);g.beginPath();g.ellipse(230,130,10+q*190,3+q*50,0,0,7);g.stroke()}});
    boaTon('glocke',.5);await anim(520,k=>{e.oy=46*k;if(k>.9)e.flash=0},EASE.i);
    tkBild(2100,k=>{P.forEach(([x,y],i)=>{const q=ulK(k,i*.05,i*.05+.16),h=ulK(k,.58,.68),um=x>240?1:0;if(q<=0)return;g.save();g.beginPath();g.rect(-90,-60,W+180,y+62);g.clip();gbGestalt(e,x+(um?-1:1)*h*14,y+(1-EASE.o(q))*44,k>.62?'strike':'wind',(1-ulK(k,.86,1))*.96,um);g.restore()})});
    await sleep(1300);z.ziele.forEach((m,i)=>{const[x,y]=pC(m);tkSpaeter(i*50,()=>{tkHieb(x,y,-.6,30,'#c8f0ff',4,380);tkHieb(x,y,.7,26,'#ffffff',3,340,60)})});
    baEin(z,z.mx,z.my,'#c8f0ff',['#c8f0ff','#3a4c68','#ffffff'],19);await sleep(1000);await baHeim(e)}
};
