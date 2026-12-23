// Sunseal · Imperias Vergangenheit: das Kerzenmädchen von Kessel
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach herkunft.js, vor start.js).
/* Lore: Imperia hieß früher Imma und kam aus Kessel. Mit sechzehn war sie Novizin und Lichthüterin ihres Heimatdorfs.
   Aurelian versprach: Wer ein Licht ins Fenster stellt und im Haus bleibt, dem geschieht nichts. Sie trug die Kerzen von Tür zu Tür.
   Die Ritter fanden die Häuser an den Kerzen. In den Listen fehlt sie, weil sie als Kind des Ordens nicht zu den 212 zählte.
   Ihr Novizensiegel hatte ihr die Erinnerung an die Mutter genommen. Es zersprang in der Hitze von Kessel (David, 24.12.2026).
   Danach bat sie Livia, im Hain für die Toten von Kessel zu singen. Drei Nächte nach Kaels Geburt stand sie wieder unter ihrem Fenster.
   Livia sang noch einmal, und die Toten ließen sie nicht mehr los. Imperia weiß, wer Kael ist, und sagt es nicht.
   Alter: Kessel vor 30 Jahren (16), Livias letzte Nacht vor rund 20 Jahren (26). Seitdem altert sie nicht, bis Livia erlöst ist.
   Schalter: ipKerze (Fenster in Kessel), ipAkte (Novizenbuch im Archiv), ipWahr (Aussprache), ipWort 1 Mitleid / 2 Vorwurf. */

/* ---------- Bilder ---------- */
ORT_BILD.kerzenfenster=function(R,x,y){// verkohlter Fensterrahmen, auf dem Brett eine geschmolzene Kerze
  R(x-1,y+13,18,3,'rgba(0,0,0,.4)');
  R(x-1,y-12,18,27,'#0c080a');R(x,y-11,16,25,'#3a2c28');R(x,y-11,16,2,'#57443c');R(x,y-11,2,25,'#4c3a34');
  R(x+3,y-8,10,15,'#120c10');R(x+7,y-8,2,9,'#2c201e');R(x+3,y-3,10,1,'#2c201e');
  R(x+3,y-8,3,2,'#6a78a0');R(x+4,y-6,1,1,'#aab8e0');R(x+11,y-2,2,3,'#3c4664');
  R(x-1,y+7,18,3,'#0c080a');R(x,y+7,16,2,'#6a5348');
  R(x+5,y+3,6,4,'#b8a888');R(x+6,y+1,3,3,'#e8dcc0');R(x+4,y+6,8,1,'#d8c8a4');R(x+5,y+8,1,3,'#d8c8a4');R(x+10,y+8,1,2,'#b8a888');R(x+7,y-1,1,2,'#1a1214');
};

/* ---------- Szenen ---------- */
const ipBrann=()=>has('brann'),ipLyra=()=>has('lyra');
const ipLebt=()=>!S.flags.hsIgn;
szNeu({
 ipKerze:[['','Ein Fensterrahmen steht noch, das Haus dahinter nicht. Auf dem Brett klebt eine geschmolzene Kerze.','A window frame still stands. The house behind it does not. A melted candle clings to the sill.'],
  ['','Ins Holz ist eine kleine Sonne gestempelt. Eine Kerze des Ordens. In den Trümmern nebenan liegt noch eine. Und daneben noch eine.','A small sun is stamped into the wood. An Order candle. There is another one in the rubble next door. And another beside that.'],
  ['Brann','Das Kerzenmädchen. An die hab ich ewig nicht gedacht.','The candle girl. I haven’t thought about her in ages.',ipBrann],
  ['Brann','Rote Haare, ein Korb voller Kerzen. Eine von uns, aber der Orden hatte sie als Kind geholt. Am letzten Abend ging sie von Tür zu Tür.','Red hair, a basket full of candles. She was one of ours, but the Order took her in as a child. That last evening, she went from door to door.',ipBrann],
  ['Brann','„Stellt ein Licht ins Fenster und bleibt im Haus. Dann geschieht euch nichts.“ Mir hat sie über den Kopf gestrichen.','“Put a light in your window and stay indoors. Then no harm will come to you.” She ruffled my hair.',ipBrann],
  ['Brann','Mira hat die Kerze angezündet. Und dann hat sie mich in den Brunnen gesteckt. Ganz geglaubt hat sie ihr wohl nicht.','Mira lit the candle. Then she put me in the well. I guess she didn’t quite believe her.',ipBrann],
  ['Lyra','In jedem Fenster ein Licht. Und draußen war es Nacht.','A light in every window. And outside, it was night.',ipLyra],
  ['K','Der Orden wollte sie schützen. Sonst hätte er ihnen keine Kerzen gegeben.','The Order meant to protect them. Why else give them candles?',hsBlind],
  ['K','Damit man von draußen sieht, wo jemand wohnt.','So that anyone outside could see which houses had people in them.',hsSieht]],
 ipKerze2:[['','Die geschmolzene Kerze im leeren Fenster. Kael lässt sie stehen.','The melted candle in the empty window. Kael leaves it where it is.']],
 ipAkte:[['','Ein schmales Buch: „Novizen und ihre Dienste“. Eine Seite ist mit einem goldenen Band markiert.','A slim book: “Novices and Their Service.” One page is marked with a gold ribbon.'],
  ['','„Imma, sechzehn Jahre. Korallenrotes Haar, im Nacken geflochten. Lichthüterin in Kessel, ihrem Geburtsort.“','“Imma, aged sixteen. Coral-red hair, braided at the nape. Keeper of the Light in Kessel, the village of her birth.”'],
  ['','„Auftrag des Hohepriesters: In jedes Fenster ein Licht, und niemand verlässt das Haus. Vorbildlich ausgeführt. Die Ritter fanden jede Tür.“','“By order of the High Priest: a light in every window, and no one to leave their house. Carried out in exemplary fashion. The knights found every door.”'],
  ['','„Belohnung: eine silberne Spange. Nicht abgeholt. Imma ist seit dem Jahr 782 verschwunden.“','“Reward: one silver hair clasp. Never collected. Imma has been missing since the year 782.”'],
  ['Brann','Sie hat es also nicht gewusst. ...Verdammt. Dreißig Jahre hab ich gehofft, dass sie es gewusst hat.','So she didn’t know. ...Damn it. Thirty years I’ve been hoping she knew.',()=>has('brann')&&S.flags.ipKerze],
  ['Lyra','Sechzehn. Sie hat den Leuten gesagt, was man ihr gesagt hat.','Sixteen. She told those people what she’d been told.',ipLyra],
  ['K','Rotes Haar, im Nacken geflochten. Ich kenne eine Frau, die so aussieht. Sie predigt gegen die Sonne.','Red hair, braided at the nape. I know a woman who looks like that. She preaches against the sun.',()=>S.flags.predig||S.flags.hsDa_d]],
 ipAkte2:[['','„Imma, sechzehn Jahre. Vorbildlich ausgeführt.“ Das goldene Band ist noch ganz neu, als hätte es nie jemand berührt.','“Imma, aged sixteen. Carried out in exemplary fashion.” The gold ribbon still looks new, as if nobody had ever touched it.']],
 // Die Aussprache, in der Gasse oder in der Halle unter Kessel
 ipWahr:[['K','Imma.','Imma.'],
  ['','Imperia bewegt sich nicht. Nur ihre Finger suchen das Glas an ihrem Hals.','Imperia does not move. Only her fingers reach for the glass at her throat.'],
  ['Imperia','Diesen Namen hat seit dreißig Jahren niemand mehr gesagt.','No one has spoken that name in thirty years.'],
  ['K','Ihr wart das Kerzenmädchen von Kessel.','You were the candle girl of Kessel.'],
  ['Imperia','Aurelian hat es mir selbst versprochen. Wer ein Licht ins Fenster stellt, dem geschieht nichts. Also habe ich es versprochen. An jeder Tür.','Aurelian promised me himself. No harm would come to anyone with a light in their window. So I promised it, too. At every door.'],
  ['Imperia','Meine Mutter hat zwei Kerzen genommen. Um mir eine Freude zu machen.','My mother took two candles. To please me.'],
  ['Brann','Meine Schwester hat eine genommen. Mira.','My sister took one. Mira.',ipBrann],
  ['Imperia','Siebte Reihe. Ich weiß. Ich habe sie selbst in das Glas geritzt.','Seventh row. I know. I scratched her into the glass myself.',ipBrann],
  ['Imperia','Bis zu dieser Nacht wusste ich nicht, dass die Frau mit den zwei Kerzen meine Mutter war. Das Novizensiegel hatte sie mir genommen. In der Hitze ist es zersprungen, und alles war wieder da.','Until that night, I did not know that the woman with the two candles was my mother. The novice seal had taken her from me. In the heat it shattered, and everything came back.'],
  ['Imperia','Am Morgen wollte die Sonne aufgehen, und der Rauch hat sie verschluckt. Es war das Schönste, was ich je gesehen habe. Endlich hat sie nicht mehr auf uns heruntergelächelt.','In the morning the sun tried to rise, and the smoke swallowed it. It was the most beautiful thing I have ever seen. At last it had stopped smiling down on us.']],
 ipMitleid:[['K','Ihr wart fast noch ein Kind. Ihr habt geglaubt, was man Euch gesagt hat.','You were barely more than a child. You believed what you were told.'],
  ['Imperia','Ja. Das ist die Ausrede, die am besten passt. Probiert sie einmal an, {Ritter|Ritterin}. Sie sitzt Euch auch.','Yes. Of all the excuses, that one fits best. Try it on, knight. It suits you, too.']],
 ipVorwurf:[['K','Sie haben Euch vertraut. Ihr habt sie in ihren Häusern festgehalten.','They trusted you. You kept them in their houses.'],
  ['Imperia','Zweihundertzwölf. Ich habe nachgezählt, jede Nacht. Und Ihr, {Ritter|Ritterin}? Wie viele Türen waren es bei Euch?','Two hundred and twelve. I have counted them, every night. And you, knight? How many doors were there for you?']],
 ipLivia:[['K','Und die Mondlose?','And the Moonless One?'],
  ['Imperia','Es gab eine Frau, die im Hain für die Toten sang. Ich bat sie, auch für Kessel zu singen. Sie kam zehn Jahre lang, in jeder mondlosen Nacht. Sie hat nie gefragt, warum ich weine.','There was a woman who sang to the dead in the grove. I asked her to sing for Kessel, too. She came for ten years, on every moonless night. She never asked why I was crying.'],
  ['Imperia','Dann bekam sie ein Kind und blieb zu Hause. Die Toten wurden unruhig. In der dritten Nacht stand ich unter ihrem Fenster. Nur ein Lied, habe ich gesagt. Es geschieht dir nichts.','Then she had a child, and stayed at home. The dead grew restless. On the third night I stood beneath her window. Just one song, I said. No harm will come to you.'],
  ['','Es ist sehr still.','It is very quiet.'],
  ['Imperia','Sie hat gezögert. Dann hat sie gesungen. Und sie haben sie nicht mehr losgelassen.','She hesitated. Then she sang. And they never let go of her again.'],
  ['K','Kessel ist dreißig Jahre her. Ihr seht nicht aus, als wärt Ihr so alt.','Kessel was thirty years ago. You don’t look old enough.'],
  ['Imperia','Seit jener Nacht am Fenster werde ich nicht mehr älter. Die Toten vergessen nicht, wer das Lied bestellt hat. Sie lassen mich warten.','I have not aged since that night at the window. The dead do not forget who asked for the song. They are keeping me waiting.'],
  ['K','Ihr habt gesagt, man hat ihr das Kind genommen.','You said they took her child from her.',()=>S.flags.hd||S.flags.mondPredigt],
  ['Imperia','Das ist auch wahr. Ich habe nur weggelassen, wer sie ans Fenster gerufen hat.','And that is true. I merely left out who called her to the window.',()=>S.flags.hd||S.flags.mondPredigt],
  ['K','Was ist aus dem Kind geworden?','What became of the child?'],
  ['','Imperia sieht Kael lange an. Zu lange.','Imperia looks at Kael for a long time. Too long.'],
  ['Imperia','Es hat geschlafen. Es hat von allem nichts gemerkt.','It was asleep. It never noticed a thing.'],
  ['','Etwas in Kaels Brust zieht sich zusammen und lässt nicht mehr los.','Something tightens in Kael’s chest and does not let go.']],
 ipSchluss:[['Imperia','Darum muss die Sonne aus. In einer Nacht ohne Ende kann niemand mehr ein Licht in ein Fenster stellen und lügen.','That is why the sun must go out. In a night without end, no one can put a light in a window and lie about it.'],
  ['Imperia','Sagt diesen Namen nie wieder. Das Mädchen ist in Kessel geblieben.','Never speak that name again. The girl stayed behind in Kessel.']],
 // Mondlose, in der Kathedrale: Livia erkennt die alte Freundin
 ipHeim:[['','Hinter einer Säule fällt ein Stab zu Boden. Imperia steht da wie jemand, der seit zwanzig Jahren unter einem Fenster wartet.','Behind a pillar, a staff clatters to the floor. Imperia stands there like someone who has been waiting beneath a window for twenty years.'],
  ['Livia','Imma. Du frierst ja.','Imma. You’re freezing.'],
  ['Imperia','Ich habe dir gesagt, es geschieht dir nichts.','I told you no harm would come to you.'],
  ['Livia','Ich habe gern für sie gesungen. Auch für deine Mutter. Geh nach Hause, Imma. Es ist hell genug.','I was glad to sing for them. For your mother, too. Go home, Imma. It’s light enough.'],
  ['','In Imperias rotem Haar wird eine Strähne grau. Sie fasst danach und lacht leise, zum ersten Mal.','A strand of Imperia’s red hair turns gray. She touches it and laughs softly, for the first time.']],
 ipAllein:[['','Hinter einer Säule steht Imperia. Sie sieht auf die Stelle, an der eben noch jemand war.','Imperia stands behind a pillar. She is staring at the place where someone was only a moment ago.'],
  ['Imperia','Nur ein Lied, habe ich gesagt.','Just one song, I said.']]
});
// Zusätze in den bestehenden Szenen der Höhle; sie erscheinen nur, wenn Kael die Wahrheit kennt
function ipDazu(szene,stelle,reihen){for(const r of reihen){I18N_D[r[1]]=r[2];const c=r[3];r[3]=()=>!!S.flags.ipWahr&&(!c||c())}SZ[szene].splice(stelle,0,...reihen)}
ipDazu('dBruch',1,[
 ['K','Ihr steht wieder vor einer Tür, Imma. Und wieder versprecht Ihr, dass alles gut wird.','You’re standing at a door again, Imma. And again you’re promising that everything will be all right.'],
 ['','Für einen Augenblick steht dort ein Mädchen mit einem Korb voller Kerzen. Dann schließt sich ihre Hand um den Stab.','For a moment, a girl with a basket full of candles is standing there. Then her hand closes around the staff.']]);
ipDazu('dVoll2',SZ.dVoll2.length,[
 ['Imperia','Seht Ihr? Es geschieht ihnen nichts. Das habe ich schon einmal gesagt. Es wird mit jedem Mal leichter.','You see? No harm will come to them. I have said that once before. It gets easier every time.']]);
ipDazu('dBruch2',SZ.dBruch2.length,[
 ['Imperia','Nyra... unter dem letzten Namen... ist noch Platz...','Nyra... below the last name... there is still room...'],
 ['Schwester Nyra','Ich weiß, wie man ihn schreibt.','I know how to spell it.']]);
ipDazu('nyraNach',SZ.nyraNach.length,[
 ['Schwester Nyra','Unter Nummer zweihundertzwölf steht jetzt noch einer. Imma. Adela wollte es erst nicht. Dann hat sie mir die Kerze gehalten.','There’s one more now, below number two hundred and twelve. Imma. Adela was against it at first. Then she held the candle for me.']]);
// Auf halber Kraft ruft Imperia etwas anderes, wenn Kael ihren alten Namen kennt
{const alt=BOSSRUF.ignacius;Object.defineProperty(BOSSRUF,'ignacius',{enumerable:true,configurable:true,get:()=>S&&S.flags&&S.flags.ipWahr?['Bleibt in euren Häusern! ...Nein. Nein, lauft!',alt[1]]:alt})}

/* ---------- Fundorte ---------- */
async function ipKerze(){const f=S.flags;if(f.ipKerze)return sz('ipKerze2');f.ipKerze=1;await sz('ipKerze');save()}
RISS_K.imma='Ein Licht in jedem Fenster. Sie hat einen Befehl befolgt. Genau wie ich.';
async function ipAkte(){
  const f=S.flags;if(f.ipAkte)return sz('ipAkte2');
  f.ipAkte=1;await sz('ipAkte');if(S.seal)await addRiss('imma');save();
}
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt(),f=S.flags;
  if(S.map==='kessel'&&f.kessel)a.push({id:'ipkerze',x:IP_FENSTER[0],y:IP_FENSTER[1],prop:'kerzenfenster',talk:ipKerze});
  if(S.map==='archiv'&&f.archiv&&S.chap>=3)a.push({id:'ipakte',x:18,y:1,item:!f.ipAkte,spot:!!f.ipAkte,talk:ipAkte});
  return a;
}}
const IP_FENSTER=[5,8];

/* ---------- Die Aussprache ---------- */
const ipReif=()=>{const f=S.flags;return !!(f.ipKerze&&f.ipAkte&&!f.ipWahr)};
// Kennt Kael beide Spuren, wartet Imperia noch einmal nachts in der Gasse, auch wenn sie sonst nicht mehr käme
const ipRuft=()=>S.chap>=3&&isNight()&&ipReif()&&!S.flags.hsDa_d&&!S.flags.route&&!S.flags.endB;
async function ipAussprache(){
  const f=S.flags;await sz('ipWahr');
  const r=await ask('Was sagt Kael zu ihr?',['„Ihr wart fast noch ein Kind.“','„Sie haben Euch vertraut.“']);
  f.ipWort=r===1?2:1;await sz(r===1?'ipVorwurf':'ipMitleid');
  await sz('ipLivia');await sz('ipSchluss');f.ipWahr=1;save();
}
{const alt=talkPrediger;talkPrediger=async function(){
  if(!ipReif())return alt();
  const f=S.flags;
  await Nar('In einer dunklen Gasse steht eine Frau in schwarz-violetter Kutte. Ein lockerer Zopf, rot wie Korallen, liegt über ihrer Schulter. Auf ihrer Brust glimmt ein rotes Auge.');
  await ipAussprache();f.predig=1;f.predigN=nachtNr();
  await Nar('Imperia tritt zurück in die Dunkelheit. Die Gasse ist leer.');save();
}}
{const alt=hsImperia;hsImperia=async function(){if(ipReif())return ipAussprache();return alt()}}
// Nach dem Kampf gegen die Mondlose: Imperia ist nur da, wenn sie noch lebt und Kael ihr zugehört hat
async function ipNachMondlose(){
  const f=S.flags;if(!f.ipWahr||!ipLebt()||ruf('kontakt_daemmerung')<1)return;
  await sz(f.livia===1?'ipHeim':'ipAllein');
}

/* ---------- Nebenziel, Tagebuch ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt(),f=S&&S.flags;if(!f||f.endB||f.route)return s;
  if(f.kessel&&!f.ipKerze)s.push(nz('ipkerze','In den Ruinen von Kessel steht noch ein einzelner Fensterrahmen, im Westen des Dorfs.',{map:'kessel',id:'ipkerze'}));
  if(f.ipKerze&&f.archiv&&S.chap>=3&&!f.ipAkte)s.push(nz('ipakte','Wer war das Kerzenmädchen von Kessel? Im Archiv unter der Kathedrale gibt es ein Buch über die Novizen.',archivZiel('ipakte')));
  if(ipReif()&&S.chap>=3)s.push(f.hsDa_d?nz('ipwahr','Sprich Imperia in der Halle unter Kessel auf ihren alten Namen an.',{map:'glashalle',id:'ignacius'}):nz('ipwahr','Sprich Imperia auf ihren alten Namen an. Nachts wartet sie in einer Gasse in Aurenhall.',{map:'stadt',id:'praed'}));
  return s;
}}
TB.push({k:'imma',w:f=>f.ipKerze,n:'Das Kerzenmädchen',t:[
 'In Kessel stand in jedem Fenster eine Kerze des Ordens. Er hat an alle gedacht, sogar an dieses Dorf.',
 'In Kessel stand in jedem Fenster eine Kerze des Ordens. Ein Mädchen hat sie verteilt und gesagt, es geschehe keinem etwas. Ich frage mich, wer es ihr gesagt hat.',
 'Das Mädchen mit den Kerzen hat geglaubt, was man ihm gesagt hat. Danach waren zweihundertzwölf Menschen tot. Ich weiß, wie sich das anfühlt.']},
 {k:'imma2',w:f=>f.ipWahr,n:'Imma',t:[
 'Imperia hieß einmal Imma. Sie gibt der Sonne die Schuld an dem, was sie selbst versprochen hat. So weit wird es mit mir nie kommen.',
 'Imperia hieß einmal Imma. Sie hat zweimal jemandem gesagt, es geschehe ihm nichts. Beide Male hat sie es geglaubt.']});

/* ---------- Abspann ---------- */
{const alt=absTafeln;absTafeln=function(art){
  const L=alt(art),f=S.flags;if(!f.ipWahr||art==='licht')return L;
  const tot=f.hsIgn||art==='nacht'&&f.hsNachtB,k={n:'Imperia',ton:'nacht',bg:['huegel']};
  if(tot)Object.assign(k,{p:[['ruine',140],['kerze',100],['kerze',210]],t:'Unter zweihundertzwölf Namen steht ein letzter: Imma. Manche in der Halle spucken davor aus. Andere stellen eine Kerze hin. Nyra lässt beide gewähren.'});
  else if(art==='nacht')Object.assign(k,{p:[['ruine',150],['mond',260,{schwarz:1}]],f:[['imperia',110,'idle']],t:'Imperia bekam ihre Nacht. Sie saß darin und wartete, dass das Zählen aufhört. Seitdem zählt sie bis zweihundertfünfzehn.'});
  else if(f.livia===1)Object.assign(k,{p:[['ruine',150],['kerze',60],['kerze',220]],f:[['imperia',110,'idle',0,2,{ohneWaffe:1}]],t:'In jeder Mittwinternacht geht eine Frau mit grauer Strähne im roten Haar durch Kessel und stellt Kerzen in leere Fenster. Es sind zweihundertzwölf. Sie verspricht niemandem mehr etwas.'});
  else Object.assign(k,{p:[['ruine',150],['mond',260]],f:[['imperia',110,'idle',1]],t:'Imperia wurde nie gefasst. Manchmal brennt in Kessel eine einzelne Kerze in einem Fenster ohne Haus. Am Morgen ist sie ausgeblasen.'});
  const i=L.findIndex(t=>t.n==='Schwester Nyra');L.splice(i<0?L.length-1:i+1,0,k);return L;
}}

/* ---------- Englisch ---------- */
wrEN({
 'Ein Licht in jedem Fenster. Sie hat einen Befehl befolgt. Genau wie ich.':'A light in every window. She followed an order. Just like me.',
 'Was sagt Kael zu ihr?':'What does Kael say to her?','„Ihr wart fast noch ein Kind.“':'“You were barely more than a child.”','„Sie haben Euch vertraut.“':'“They trusted you.”',
 'Bleibt in euren Häusern! ...Nein. Nein, lauft!':'Stay in your houses! ...No. No, run!',
 'In den Ruinen von Kessel steht noch ein einzelner Fensterrahmen, im Westen des Dorfs.':'A single window frame still stands in the ruins of Kessel, on the west side of the village.',
 'Wer war das Kerzenmädchen von Kessel? Im Archiv unter der Kathedrale gibt es ein Buch über die Novizen.':'Who was the candle girl of Kessel? There is a book about the novices in the archive beneath the cathedral.',
 'Sprich Imperia in der Halle unter Kessel auf ihren alten Namen an.':'Confront Imperia with her old name in the hall beneath Kessel.',
 'Sprich Imperia auf ihren alten Namen an. Nachts wartet sie in einer Gasse in Aurenhall.':'Confront Imperia with her old name. At night she waits in an alley in Aurenhall.',
 'Das Kerzenmädchen':'The Candle Girl','Imma':'Imma',
 'In Kessel stand in jedem Fenster eine Kerze des Ordens. Er hat an alle gedacht, sogar an dieses Dorf.':'There was an Order candle in every window in Kessel. The Order thought of everyone, even that village.',
 'In Kessel stand in jedem Fenster eine Kerze des Ordens. Ein Mädchen hat sie verteilt und gesagt, es geschehe keinem etwas. Ich frage mich, wer es ihr gesagt hat.':'There was an Order candle in every window in Kessel. A girl handed them out and said no harm would come to anyone. I wonder who told her that.',
 'Das Mädchen mit den Kerzen hat geglaubt, was man ihm gesagt hat. Danach waren zweihundertzwölf Menschen tot. Ich weiß, wie sich das anfühlt.':'The girl with the candles believed what she was told. Afterward, two hundred and twelve people were dead. I know what that feels like.',
 'Imperia hieß einmal Imma. Sie gibt der Sonne die Schuld an dem, was sie selbst versprochen hat. So weit wird es mit mir nie kommen.':'Imperia was once called Imma. She blames the sun for a promise she made herself. I will never let it come to that.',
 'Imperia hieß einmal Imma. Sie hat zweimal jemandem gesagt, es geschehe ihm nichts. Beide Male hat sie es geglaubt.':'Imperia was once called Imma. Twice she told someone that no harm would come to them. Both times, she believed it.',
 'Unter zweihundertzwölf Namen steht ein letzter: Imma. Manche in der Halle spucken davor aus. Andere stellen eine Kerze hin. Nyra lässt beide gewähren.':'Below two hundred and twelve names there is one last one: Imma. Some in the hall spit at it. Others leave a candle. Nyra lets them both be.',
 'Imperia bekam ihre Nacht. Sie saß darin und wartete, dass das Zählen aufhört. Seitdem zählt sie bis zweihundertfünfzehn.':'Imperia got her night. She sat in it and waited for the counting to stop. Now she counts to two hundred and fifteen.',
 'In jeder Mittwinternacht geht eine Frau mit grauer Strähne im roten Haar durch Kessel und stellt Kerzen in leere Fenster. Es sind zweihundertzwölf. Sie verspricht niemandem mehr etwas.':'Every midwinter night, a woman with a gray streak in her red hair walks through Kessel, setting candles in empty windows. Two hundred and twelve of them. She no longer promises anyone anything.',
 'Imperia wurde nie gefasst. Manchmal brennt in Kessel eine einzelne Kerze in einem Fenster ohne Haus. Am Morgen ist sie ausgeblasen.':'Imperia was never caught. Sometimes a single candle burns in Kessel, in a window without a house. By morning, someone has blown it out.',
 // Kathedrale, wenn Imperia in der Höhle gefallen ist
 'Violetter Rauch zieht durch das Seitenschiff, und die Wächter rennen los.':'Violet smoke drifts through the side aisle, and the guards go running.',
 'Ich halte dir die Wächter vom Hals, Kael. Nicht für die Nacht. Für die Namen.':'I’ll keep the guards off you, Kael. Not for the night. For the names.'
});
