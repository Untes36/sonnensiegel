// Sunseal · Vier Blätter, ein Tag: der gemeinsame Schluss der vier Gilden, die Glocke von Kessel und die Bilder im Abspann
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gildenhandel.js).
/* Frei, sobald Kael in allen vier Gilden mindestens Altgeselle und in einer davon Meister ist.
   S.flags: g_schluss 1 Blätter ausgehängt, 2 versteckt; g_glocke 1 die Glocke hängt wieder in Kessel (Mission abgeschlossen) */
const gsBereit=()=>gOffen()&&!!geMeister()&&!geFl().g_schluss&&Object.keys(GE_P).every(g=>geRang(g)>=4);
const gsAus=()=>geFl().g_schluss===1,gsVoll=()=>geFl().g_glocke===1;
// Namen, die Kael noch nicht mit einem Meisterstück zurückgeschrieben hat
const G_NAMEN={esse:['Ansgar',()=>geM(8)===3],faehrte:['Reinhild',()=>gwM('faehrte',8)===3],handel:['Gesche',()=>gwM('handel',8)===3],hand:['Bertold',()=>gwM('hand',8)===3]};

Object.assign(ORT_BILD,{
 // Vier Blätter an einem Brett
 gblaetter(R,x,y){R(x+1,y+6,3,10,'#1a1020');R(x+13,y+6,3,10,'#1a1020');R(x-3,y-10,23,18,'#1a1020');R(x-2,y-9,21,16,'#7a5232');R(x-2,y-9,21,1,'#a87848');for(const[i,c]of['#a84030','#4a7a3a','#3a5a9a','#6a6478'].entries()){const X=x-1+(i%2)*10,Y=y-8+(i>>1)*8;R(X,Y,9,6,'#f0e6c8');R(X+1,Y+2,6,1,'#7a6a5a');R(X+1,Y+4,5,1,'#7a6a5a');R(X+3,Y-1,3,2,c)}}
});

szNeu({
 gsTisch1:[['','Vier Türen gehen auf. Vier Leute kommen heraus, jeder mit einem Blatt in der Hand. Sie setzen sich an den Tisch, jeder an seine Seite.','Four doors open. Four people step out, each with a sheet of paper in hand. They sit down at the table, each on their own side.'],
  ['Velten','Ich war dreißig Jahre nicht mehr an diesem Tisch. Der Becher ist noch derselbe.','I haven’t been at this table in thirty years. The cup’s still the same one.'],
  ['','Kael legt die Blätter nebeneinander. Vierzig Ketten. Siebzehn Wege. Elf Wagen. Eine Glocke.','Kael lays the sheets side by side. Forty chains. Seventeen paths. Eleven wagons. One bell.'],
  ['','Zum ersten Mal liegen sie auf demselben Tisch. Niemand am Tisch sagt etwas.','For the first time they lie on the same table. No one at the table speaks.'],
  ['Barthel','Das ist eine Rechnung.','That’s an invoice.'],
  ['Altmeister Rochus','Holz. Ein Weg hinein, keiner hinaus. Und niemand, der läutet.','Wood. A way in, no way out. And no one to ring.'],
  ['Hadwig','Wir haben immer gesagt: Die anderen haben bestimmt mehr gemacht.','We always said: surely the others did more.'],
  ['Thekla','Das haben wir auch gesagt.','That’s what we said, too.'],
  ['Brann','Zweihundertzwölf.','Two hundred and twelve.',rjHat('brann')],
  ['','Alle sehen Brann an. Dann steht Barthel auf und stellt einen fünften Becher auf den Tisch.','Everyone looks at Brann. Then Barthel stands up and sets a fifth cup on the table.',rjHat('brann')],
  ['K','Alle vier Freibriefe sind vom selben Tag. Drei Tage vor dem Feuer.','All four charters are from the same day. Three days before the fire.']],
 gsTisch2:[['','Jemand klopft. Drei harte Schläge, wie mit einem Schwertknauf.','Someone knocks. Three hard blows, as if with the pommel of a sword.'],
  ['Inquisitor','Im Namen der Sonne! Die Bücher der Gilden sind zu verbrennen. Alle vier.','In the name of the Sun! The books of the guilds are to be burned. All four.'],
  ['Barthel','Wir haben einen Freibrief.','We have a charter.'],
  ['Inquisitor','Den verbrennen wir zuerst.','We’ll burn that first.'],
  ['Thekla','Ludo, geh rein. Rochus, geh rein.','Ludo, get inside. Rochus, get inside.'],
  ['Altmeister Rochus','Nein.','No.']],
 gsTisch3:[['','Das Tor hängt schief. Dahinter kommen die nächsten. Hadwig steht mit dem Speer in der linken Hand, Velten hat aus Versehen zwei Schwerter, die ihm nicht gehören.','The gate hangs crooked. The next ones are coming through behind it. Hadwig stands with her spear in her left hand. Velten is somehow holding two swords that aren’t his.']],
 gsTisch4:[['','Dann ist es still im Hof. Der Tisch steht noch. Einer der Becher ist umgefallen, und der Tee läuft um die vier Blätter herum.','Then the yard is quiet. The table is still standing. One of the cups has tipped over, and the tea runs around the four sheets.'],
  ['Fritzi','Ich hab sie festgehalten! Alle vier!','I held on to them! All four!'],
  ['Hadwig','Sie kommen wieder. Was machen wir damit?','They’ll be back. What do we do with these?'],
  ['Velten','Ich könnte sie so gut verstecken, dass ich sie selbst nicht mehr finde.','I could hide them so well that even I couldn’t find them.'],
  ['Thekla','Oder wir hängen sie auf. Wo jeder sie lesen kann. Dann ist der Freibrief nichts mehr wert, und wir auch nicht.','Or we hang them up. Where anyone can read them. Then the charter is worthless, and so are we.'],
  ['Barthel','Kael soll entscheiden. Kael ist in jedem Buch.','Let Kael decide. Kael is in every book.']],
 gsW1:[['K','Hängt sie auf.','Hang them up.'],['','Am Morgen hängen vier Blätter in Aurenhall, dort, wo sonst Kopfgelder hingen. Erst bleibt einer stehen. Dann zehn. Dann liest eine Frau laut vor, weil die hinten nichts sehen.','In the morning, four sheets hang in Aurenhall, where the bounties used to be. First one person stops. Then ten. Then a woman starts reading aloud, because those at the back can’t see.'],
  ['Hadwig','Die Krone hat den Freibrief aufgehoben. Heute früh, mit Boten.','The Crown has revoked the charter. This morning, by messenger.'],['Barthel','Dann haben wir jetzt also nichts mehr, was man uns wegnehmen kann.','Then I suppose there’s nothing left they can take from us.'],['Altmeister Rochus','Heute Nacht schlafe ich gut.','Tonight I’ll sleep well.']],
 gsW2:[['K','Versteckt sie. Es sind Leute unterwegs, die Euch noch brauchen.','Hide them. There are people on the road who still need you.'],['','Velten nimmt die Blätter und ist drei Atemzüge lang weg. Er kommt mit leeren Händen zurück und sieht älter aus.','Velten takes the sheets and is gone for three breaths. He comes back empty-handed and looks older.'],
  ['Hadwig','Dann fährt morgen wieder ein Wagen durch das Moor.','Then there’ll be a wagon through the bog again tomorrow.'],['Barthel','Und niemand erfährt, was wir getan haben.','And no one finds out what we did.'],['K','Ihr wisst es. Ich weiß es.','You know. I know.'],['Altmeister Rochus','Fünf Becher. Das ist nicht viel für zweihundertzwölf.','Five cups. That isn’t much for two hundred and twelve.']],
 gsBuecher:[['','Danach liegen vier Bücher offen auf dem Tisch. In jedem ist eine Stelle, an der das Papier neu ist.','Afterward, four books lie open on the table. In each there is one spot where the paper is new.']],
 gsLade:[['Velten','Ihr seid noch nicht fertig. Unter meinem Tuch steht etwas, das nach Hause muss.','You’re not finished yet. There’s something under my cloth that needs to go home.'],
  ['Barthel','Der Wagen steht bereit. Eine Glocke. Es steht so im Frachtbrief.','The wagon’s ready. One bell. That’s what it says on the bill.'],
  ['Thekla','Ich habe einen neuen Haken geschmiedet. Der alte war ja offen.','I’ve forged a new hook. The old one was open, after all.'],
  ['Hadwig','Und ich kenne den Weg. Alle achtzehn.','And I know the way. All eighteen of them.']],
 gsLaeuten:[['','Vier Gilden stehen in Kessel, und keiner weiß, wohin mit den Händen. Dann hebt Velten die Glocke, Hadwig und Barthel stützen, und Thekla schließt den Haken.','Four guilds stand in Kessel, and nobody knows what to do with their hands. Then Velten lifts the bell, Hadwig and Barthel steady it, and Thekla closes the hook.'],
  ['Velten','Ich habe sie abgenommen. Läuten soll jemand anders.','I took it down. Someone else should ring it.'],
  ['','Brann nimmt das Seil. Er zieht einmal, zu fest. Der Ton geht über die Ruinen, über den Brunnen und weiter, als man sehen kann.','Brann takes the rope. He pulls once, too hard. The sound carries over the ruins, over the well, and farther than the eye can see.',rjHat('brann')],
  ['Brann','So klang sie. Genau so.','That’s how it sounded. Exactly like that.',rjHat('brann')],
  ['','Kael nimmt das Seil und zieht. Der Ton geht über die Ruinen, über den Brunnen und weiter, als man sehen kann.','Kael takes the rope and pulls. The sound carries over the ruins, over the well, and farther than the eye can see.',()=>!rjHat('brann')()],
  ['','Es brennt nicht. Sie läuten trotzdem, bis es dunkel wird. Zweihundertzwölf Mal. Barthel zählt mit, nur einmal.','There is no fire. They ring it anyway, until dark. Two hundred and twelve times. Barthel keeps count, just once.']],
 gsTischNach1:[['','Ein Tisch für zwanzig Leute, fünf Becher, und kein Freibrief mehr an der Wand. Seit einer Woche sitzen jeden Abend Fremde mit am Tisch. Manche sind aus Kessel.','A table for twenty, five cups, and no charter on the wall anymore. For a week now, strangers have been joining them every evening. Some of them are from Kessel.']],
 gsTischNach2:[['','Ein Tisch für zwanzig Leute. Der fünfte Becher steht da und wird jeden Tag gefüllt. Niemand trinkt daraus.','A table for twenty. The fifth cup stands there and is filled every day. No one drinks from it.']]
});
for(const g in G_NAMEN){const n=G_NAMEN[g][0];szNeu({['gsName_'+g]:[['',`Kael schreibt: ${n}.`,`Kael writes: ${n}.`]]})}
Object.assign(I18N_D,{
 'Die vier Blätter liegen in Kaels Tasche.':'The four sheets are in Kael’s bag.','Auf den Tisch legen':'Lay them on the table',
 'Die Inquisition stürmt den Gildenhof!':'The Inquisition storms the Guild Yard!','Siegelwächter brechen durch das Tor!':'Seal Wardens break through the gate!',
 'Was wird aus den vier Blättern?':'What becomes of the four sheets?','Aushängen, wo jeder sie lesen kann':'Hang them where anyone can read them','Verstecken, damit die Gilden sicher bleiben':'Hide them so the guilds stay safe',
 'Vier Blätter: Leg am langen Tisch im Gildenhof alle vier Blätter nebeneinander.':'Four Sheets: Lay all four sheets side by side on the long table in the Guild Yard.','Vier Blätter: Häng die Glocke in Kessel wieder auf.':'Four Sheets: Hang the bell in Kessel again.',
 'Vier Blätter, ein Tag':'Four Sheets, One Day','Vier Blätter Papier. Jemand hat eine Bank davorgestellt.':'Four sheets of paper. Someone has put a bench in front of them.'});

/* ---------- Am langen Tisch ---------- */
async function geTischTalk(){
  const f=S.flags;if(f.g_schluss)return sz('gsTischNach'+f.g_schluss);
  if(!gsBereit())return sz('geTisch');
  if(await ask('Die vier Blätter liegen in Kaels Tasche.',['Auf den Tisch legen','Noch nicht'])!==0)return;
  await sz('gsTisch1');await sz('gsTisch2');
  if(await battle(['ritter','inquis','ritter'],{noFlee:1,intro:'Die Inquisition stürmt den Gildenhof!'})!=='win')return;
  await sz('gsTisch3');
  if(await battle(['waechter','inquis','waechter'],{noFlee:1,intro:'Siegelwächter brechen durch das Tor!'})!=='win')return;
  await sz('gsTisch4');let r=-1;while(r<0)r=await ask('Was wird aus den vier Blättern?',['Aushängen, wo jeder sie lesen kann','Verstecken, damit die Gilden sicher bleiben']);
  f.g_schluss=r+1;await sz('gsW'+(r+1));
  const L=Object.keys(G_NAMEN).filter(g=>!G_NAMEN[g][1]());if(L.length){await sz('gsBuecher');for(const g of L)await sz('gsName_'+g)}
  await sz('gsLade');sfx('lvl');save()}
async function gGlocke(){
  await sz('gsLaeuten');S.flags.g_glocke=1;for(let i=0;i<3;i++){sfx('lvl');shake(1,200);await sleep(500)}
  S.gold+=600;sfx('lvl');await Nar(`Geschafft: „${tr('Vier Blätter, ein Tag')}“. 600 Gold.`);save()}
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!S||S.tt||S.rb||S.auR)return a;
  if(S.map==='kessel'&&geFl().g_schluss&&!gsVoll()){const z=a.find(e=>e.id==='gsglockenpfahl');if(z)z.talk=gGlocke}
  if(S.map==='stadt'&&gsAus())a.push({id:'gblaetter',x:17,y:7,prop:'gblaetter',talk:()=>Nar('Vier Blätter Papier. Jemand hat eine Bank davorgestellt.')});
  return a}}
{const alt=fqSide;fqSide=function(){const s=alt();
  if(gsBereit())s.push(nz('ge_schluss','Vier Blätter: Leg am langen Tisch im Gildenhof alle vier Blätter nebeneinander.',{map:'gildenhof',id:'getisch'}));
  else if(geFl().g_schluss&&!gsVoll()&&gOffen())s.push(nz('ge_schluss','Vier Blätter: Häng die Glocke in Kessel wieder auf.',{map:'kessel',id:'gsglockenpfahl'}));
  return s}}

/* ---------- Tagebuch, Ende und Abspann ---------- */
TB.push({k:'gilde33',w:f=>f.g_glocke,n:'Vier Blätter, ein Tag',t:[
  'Vier Blätter, die einzeln nichts bedeuten. Nebeneinander sind sie Kessel.',
  'Vier Blätter, die einzeln nichts bedeuten. Nebeneinander sind sie Kessel.',
  'Vier Blätter, die einzeln nichts bedeuten. Nebeneinander sind sie Kessel.',
  'Jeder hat nur eine Kleinigkeit getan. Eine Kette, eine Karte, ein Wagen, ein Haken. So macht man das. Man verteilt es, bis niemand mehr etwas getan hat.'],r:'Die Glocke hängt wieder. Reinhild, Gesche, Ansgar, Bertold.'});
Object.assign(I18N_D,{'Vier Blätter, die einzeln nichts bedeuten. Nebeneinander sind sie Kessel.':'Four sheets that mean nothing on their own. Side by side, they are Kessel.',
 'Jeder hat nur eine Kleinigkeit getan. Eine Kette, eine Karte, ein Wagen, ein Haken. So macht man das. Man verteilt es, bis niemand mehr etwas getan hat.':'Each of them did only one small thing. A chain, a map, a wagon, a hook. That’s how it’s done. You spread it around until nobody has done anything.',
 'Die Glocke hängt wieder. Reinhild, Gesche, Ansgar, Bertold.':'The bell hangs again. Reinhild, Gesche, Ansgar, Bertold.'});
const G_ENDE={
  faehrte:['Am Rand von Weidenau sitzt eine Frau mit steifem Arm und bringt Kindern bei, Fährten zu lesen. Die erste Aufgabe ist immer die eigene.','At the edge of Weidenau sits a woman with a stiff arm, teaching children to read tracks. The first assignment is always their own.'],
  handel:['Auf dem Weg nach Weidenau steht ein Mann und zählt die Wagen, die zurückkommen. Er zählt jeden zweimal, vor Freude.','A man stands on the road to Weidenau, counting the wagons that come back. He counts each one twice, for joy.'],
  hand:['Vor jeder Tür in Weidenau liegt am Morgen ein Löffel. Jeder findet seinen eigenen wieder. Niemand hat etwas gesehen.','In the morning there is a spoon outside every door in Weidenau. Everyone gets their own one back. Nobody saw a thing.']};
for(const g in G_ENDE)I18N_D[G_ENDE[g][0]]=G_ENDE[g][1];
{const alt=endeTag;endeTag=async function(art){await alt(art);const e=art==='wandel'&&G_ENDE[geMeister()];if(e)await Nar(e[0])}}
const G_TAFEL={
  1:{n:'Die vier Gilden',ton:'morgen',bg:['huegel'],p:[['glocke',150],['ruine',20],['haus',230]],f:[['schmiedin',70,'idle'],['gfhadwig',100,'idle'],['glbarthel',200,'idle',1],['gsvelten',225,'idle',1]],t:'Die vier Gilden haben keinen Freibrief mehr. Dafür steht ihr Hof jetzt offen. In Kessel hängt eine Glocke mit einem Rand aus Ähren, und einmal im Jahr läuten sie alle zusammen.'},
  2:{n:'Die vier Gilden',ton:'nacht',bg:['huegel'],p:[['glocke',150],['wagen',30],['mond',250]],f:[['glkaethe',80,'idle'],['gsfritzi',210,'idle',1,1.5]],t:'Die Gilden behielten ihren Freibrief und ihr Schweigen. Nachts fahren ihre Wagen Menschen über jede Grenze. In Kessel läutet manchmal eine Glocke. Niemand sagt, wer sie aufgehängt hat.'}};
Object.assign(I18N_D,{'Die vier Gilden':'The Four Guilds',
 [G_TAFEL[1].t]:'The four guilds have no charter anymore. But their yard stands open now. In Kessel hangs a bell with a rim of wheat ears, and once a year they all ring it together.',
 [G_TAFEL[2].t]:'The guilds kept their charter and their silence. At night their wagons carry people across every border. Sometimes a bell rings in Kessel. No one says who hung it.'});
{const alt=absTafeln;absTafeln=function(art){const T=alt(art);if(gsVoll()&&G_TAFEL[geFl().g_schluss]&&art!=='licht')T.splice(2,0,G_TAFEL[geFl().g_schluss]);return T}}
