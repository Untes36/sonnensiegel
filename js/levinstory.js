// Sunseal · Levins Geschichte: Brunnen in Aurenhall, Gespräche, Begleiterquest, Wahrheit und Ende
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach levin.js, vor kleidruestung.js).
/* Levin hat im Zeughaus des Ordens Klingen geschmiedet, zweihundert für den Feldzug an der Grenze. Seitdem fasst er keine Waffe mehr an.
   Er trägt kein Siegel und sieht deshalb Menschen, wo Kael Schatten sieht. Man hat ihm beigebracht, das sei der Trick der Schatten.
   Solange Kaels Siegel hält, darf er nur andeuten, was er sieht. Er verlässt die Gruppe nie, denn er hat kein Siegel, das ihn halten könnte.
   Zustand in S.flags: levin 1 = dabei gewesen, lvWahr 1 = hat nach dem Fall des Siegels gesprochen. */
const lvMit=()=>has('levin');
Object.assign(RISS_K,{lvklinge:'Auf Levins Klinge war Blut. Schatten bluten nicht.'});
I18N_D[RISS_K.lvklinge]='There was blood on Levin’s blade. Shadows don’t bleed.';

/* ---------- Szenen ---------- */
szNeu({
 lvBrunnen:[
  ['','Am Brunnen steht ein junger Mann in einem dunkelblauen Mantel. Sechs bunte Kugeln kreisen um ihn. Drei Kinder sehen ihm mit offenem Mund zu.','A young man in a dark blue coat is standing by the fountain. Six colored orbs circle around him. Three children are watching him, open-mouthed.'],
  ['Levin','Und jetzt gut aufpassen. Was wird aus dem Eis?','Now watch closely. What will the ice turn into?'],
  ['','Eine der Kugeln streckt sich zu einem Speer aus Eis. Er fliegt einmal um den Brunnen und zerfällt über den Kindern zu Schnee.','One of the orbs stretches into a spear of ice. It flies once around the fountain, then crumbles into snow above the children.'],
  ['K','Du hast keine Waffe.','You don’t have a weapon.'],
  ['Levin','Ich habe sechs. Man darf sie nur nicht liegen lassen. Levin. Früher Zeughaus von Aurenhall, dritte Esse links.','I have six. You just can’t leave them lying around. I’m Levin. I used to work at the Aurenhall armory, third forge on the left.'],
  ['Cassian','Der Levin mit dem Funken im Stempel? Meine erste Speerspitze war von Euch.','The Levin with the spark in his stamp? You made my first spearhead.',()=>has('cassian')],
  ['Levin','Das tut mir leid.','I’m sorry to hear that.',()=>has('cassian')],
  ['K','Warum schmiedest du nicht mehr?','Why don’t you forge anymore?'],
  ['Levin','Eine Waffe bleibt liegen, und jemand hebt sie auf. Meine schmelzen. Seitdem schlafe ich besser.','A weapon gets left behind, and someone picks it up. Mine melt. I’ve slept better ever since.']],
 lvMitZu:[
  ['K','Der Orden kann solche Hände brauchen. Wir jagen Schatten an der Grenze.','The Order could use hands like yours. We hunt shadows on the border.'],
  ['','Levin sieht auf das Siegel an Kaels Hals. Die Kugeln um ihn werden langsamer.','Levin looks at the seal around Kael’s neck. The orbs around him slow down.'],
  ['Levin','Zweihundert meiner Klingen sind dorthin gegangen. Ich wollte immer wissen, was aus ihnen geworden ist.','Two hundred of my blades went there. I’ve always wanted to know what became of them.'],
  ['Levin','Gut. Ich komme mit. Aber ich trage kein Siegel. Du musst mir sagen, worauf ich ziele.','All right. I’ll come. But I don’t wear a seal. You’ll have to tell me what I’m aiming at.'],
  ['Brann','Noch einer ohne. Langsam wird es gemütlich.','Another one without. This is getting cozy.',()=>has('brann')]],
 lvMitOffen:[
  ['','Levin sieht auf die Stelle an Kaels Hals, an der das Siegel war. Die Kinder laufen lachend davon.','Levin looks at the place on Kael’s neck where the seal used to be. The children run off, laughing.'],
  ['Levin','Du hast es abgenommen. Dann stimmt es also. Es waren nie Schatten.','You took it off. So it’s true. They were never shadows.'],
  ['K','Du hast es gewusst?','You knew?'],
  ['Levin','Ich habe es gesehen. Das ist schlimmer. Zweihundert Klingen, Kael. Mein Name steht auf jeder.','I saw it. That’s worse. Two hundred blades, Kael. My name is on every one of them.'],
  ['K','Dann komm mit und hilf mir, etwas anderes zu hinterlassen.','Then come with me, and help me leave something else behind.']],
 // Begleiterquest
 lvPq1:[
  ['Levin','Hundertneunundneunzig habe ich gefunden. Gekauft, getauscht, zwei gestohlen. Alle eingeschmolzen.','I’ve found a hundred and ninety-nine. Bought them, traded for them, stole two. Melted them all down.'],
  ['K','Und die letzte?','And the last one?'],
  ['Levin','Ein Händler hat sie am Bergpass gesehen. Sie steckt da oben im Eis, und nachts leuchtet sie. Meine besten haben das getan.','A merchant saw it on the mountain pass. It’s stuck in the ice up there, and it glows at night. My best ones used to do that.'],
  ['Levin','Kommst du mit? Ich möchte nicht allein sein, wenn ich sie wiedersehe.','Will you come? I don’t want to be alone when I see it again.']],
 lvPq2:[
  ['','Ein umgestürzter Handkarren, halb im Schnee. Im Holz steckt ein Schwert, bis zum Heft vereist. Der Stempel ist ein L mit einem Funken.','An overturned handcart, half buried in snow. A sword is stuck in the wood, frozen up to the hilt. The stamp is an L with a spark.'],
  ['Levin','Nummer zweihundert. Ich habe drei Tage daran geschliffen.','Number two hundred. I spent three days sharpening it.'],
  ['','Der Schnee um den Karren richtet sich auf.','The snow around the cart rises up.']],
 lvPq3:[
  ['','Levin legt die Hand auf das Eis. Es taut. Was darunter zum Vorschein kommt, ist dunkel und eingetrocknet.','Levin lays his hand on the ice. It thaws. What appears beneath it is dark and dried.'],
  ['Levin','Das ist Blut.','That’s blood.']],
 lvPq3a:[
  ['K','Von dem Ritter, der sie getragen hat.','From the knight who carried it.'],
  ['Levin','Dann wäre es am Griff. Es ist auf der Klinge, Kael. Schatten bluten nicht. Das habt ihr uns im Zeughaus immer gesagt.','Then it would be on the grip. It’s on the blade, Kael. Shadows don’t bleed. That’s what you always told us at the armory.'],
  ['','Kael will antworten. Das Siegel wird heiß, und der Satz ist weg, bevor er da war.','Kael wants to answer. The seal grows hot, and the words are gone before they come.'],
  ['Levin','Im Karren liegt eine Decke. Eine sehr kurze.','There’s a blanket in the cart. A very short one.']],
 lvPq3b:[
  ['Levin','Im Karren liegt eine Decke. Eine sehr kurze.','There’s a blanket in the cart. A very short one.'],
  ['K','Ich weiß, wer hier über den Pass wollte.','I know who was trying to cross the pass.'],
  ['Levin','Ich habe sie so scharf gemacht, wie ich konnte. Ich dachte, dann geht es schneller. Wie freundlich von mir.','I made it as sharp as I could. I thought it would be quicker that way. How kind of me.']],
 lvPq4:[
  ['','Levin nimmt das Schwert in beide Hände, zum ersten Mal seit einem Jahr. Es glüht auf, rot, dann weiß, dann ist es nur noch ein Band aus Licht um sein Handgelenk.','Levin takes the sword in both hands, for the first time in a year. It glows red, then white, and then it’s nothing but a band of light around his wrist.'],
  ['Levin','Zweihundert. Das war die letzte.','Two hundred. That was the last one.'],
  ['K','Und jetzt?','And now?'],
  ['Levin','Jetzt trage ich sie. Damit sie keiner mehr aufhebt.','Now I’ll wear it. So nobody ever picks it up again.']],
 // Wenn das Siegel fällt
 lvEnde:[
  ['','Levin steht abseits. Alle sechs Kugeln sind dunkel geworden.','Levin stands apart from the others. All six orbs have gone dark.'],
  ['Levin','Jetzt siehst du sie also auch.','So now you see them, too.'],
  ['K','Auch? Levin, wie lange schon?','Too? Levin, how long have you known?'],
  ['Levin','Immer. Ich trage kein Siegel. Im Zeughaus hieß es, genau das sei ihr Trick. Wer ohne Siegel hinsieht, dem zeigen sie Gesichter.','Always. I don’t wear a seal. At the armory they told us that’s exactly their trick. If you look without a seal, they show you faces.'],
  ['Levin','Ich habe es geglaubt, weil ich sonst hätte aufhören müssen. Und dann habe ich aufgehört und es trotzdem niemandem gesagt.','I believed it, because otherwise I’d have had to stop. And then I did stop, and I still didn’t tell anyone.'],
  ['K','Du hättest es mir sagen können.','You could have told me.'],
  ['Levin','Ja. Ich habe dir stattdessen gezielte Pfeile gegeben. Das werfe ich mir vor, nicht dir.','Yes. Instead, I gave you well-aimed arrows. I blame myself for that, not you.'],
  ['','Ein Kind zeigt auf die dunklen Kugeln. Levin geht in die Hocke. Eine nach der anderen leuchtet wieder auf, und keine wird zur Waffe.','A child points at the dark orbs. Levin crouches down. One after another, they light up again, and none of them becomes a weapon.'],
  ['Levin','Ab heute sage ich, was ich sehe. Laut.','From now on, I’ll say what I see. Out loud.']]
});

/* ---------- Levin schließt sich an ---------- */
const lvWartet=()=>!!S&&S.chap>=2&&!!(S.flags.bericht||S.flags.gift1||S.flags.route)&&!S.flags.levin&&!lvMit()&&!S.tt&&!S.rb&&!S.auR&&!S.flags.endA;
async function levinJoin(){
  if(!lvWartet())return;await sz('lvBrunnen');await sz(S.seal?'lvMitZu':'lvMitOffen');
  S.flags.levin=1;if(!S.seal)S.flags.lvWahr=1;joinMember('levin');save()}
{const alt=fraktionEnts;fraktionEnts=function(){const a=alt();if(S.map==='stadt'&&lvWartet())a.push({id:'levinW',x:10,y:11,lk:lookOf(mkMember('levin')),talk:levinJoin});return a}}
{const alt=fqSide;fqSide=function(){const s=alt();if(lvWartet())s.push(nz('levin','Am Brunnen in Aurenhall lässt ein Magier sechs Kugeln um sich kreisen.',{map:'stadt',id:'levinW'}));return s}}
I18N_D['Am Brunnen in Aurenhall lässt ein Magier sechs Kugeln um sich kreisen.']='A mage is standing by the fountain in Aurenhall, with six orbs circling around him.';

/* ---------- Unterwegs, in der Taverne, am Feuer ---------- */
UW_WER.V='levin';
{const neu=[
 {id:'lvEins',k:[2,3],w:f=>f.levin,z:[
  ['L','Tut dir das Feuer nicht weh?','Doesn’t the fire hurt you?'],
  ['V','Nur das Eis. Feuer weiß, was es will. Eis überlegt es sich noch.','Only the ice does. Fire knows what it wants. Ice is still making up its mind.']]},
 {id:'lvBrann',k:[2,3],w:f=>f.levin,z:[
  ['B','Kein Schwert, kein Dolch, nicht mal ein Löffel. Womit schneidest du dein Brot?','No sword, no dagger, not even a spoon. How do you cut your bread?'],
  ['V','Ich breche es.','I break it.'],
  ['B','...Der Junge gefällt mir.','...I like this kid.']]},
 {id:'lvNox',k:[2,4],frei:1,w:f=>f.levin,z:[
  ['N','*schnappt nach der grünen Kugel*','*snaps at the green orb*'],
  ['V','Nicht die. Die piekst.','Not that one. It’s prickly.'],
  ['N','*niest ein Blatt aus*','*sneezes out a leaf*']]},
 {id:'lvWeg',k:[2,3],w:f=>f.levin&&f.pass,z:[
  ['V','Kael, wenn du auf jemanden zeigst, werfe ich. Fragst du dich nie, warum ich vorher kurz warte?','Kael, when you point at someone, I throw. Do you never wonder why I wait a moment first?'],
  ['K','Du zielst.','You’re aiming.'],
  ['V','Ja. So kann man es nennen.','Yes. You could call it that.']]},
 {id:'lvHasel',k:[2,4],frei:1,w:f=>f.levin&&f.hasel,z:[
  ['H','Deine Dornensichel ist unhöflich. Dornen wollen festhalten, nicht fliegen.','Your thorn sickle is rude. Thorns want to hold on, not fly.'],
  ['V','Und wenn ich sie vorher frage?','What if I ask them first?'],
  ['H','Dann sagen sie nein. Aber sie freuen sich, dass du gefragt hast.','Then they’ll say no. But they’ll be glad you asked.']]},
 {id:'lvLaut',k:[4,4],frei:1,w:f=>f.lvWahr&&f.route,z:[
  ['V','Links am Weg sitzt ein alter Mann mit einem Hund. Dahinter eine Frau. Ihr fehlt ein Schuh.','There’s an old man with a dog on the left side of the road. A woman behind him. She’s missing a shoe.'],
  ['K','Ich sehe sie, Levin.','I see them, Levin.'],
  ['V','Ich weiß. Ich sage es trotzdem.','I know. I’m saying it anyway.']]}
];
for(const r of neu){for(const z of r.z)I18N_D[z[1]]=z[2];r.ids=[...new Set(r.z.map(z=>UW_WER[z[0]]))]}
UW_REDEN.push(...neu)}
{const z=[['Fassbinder Egon','He, Magier! Mach mir mein Bier kalt!','Hey, mage! Chill my beer!'],
  ['','Levin tippt an den Krug. Egon kann ihn umdrehen. Es kommt nichts mehr heraus.','Levin taps the mug. Egon can turn it upside down. Nothing comes out anymore.'],
  ['Levin','Kalt genug?','Cold enough?'],
  ['Schankmagd Elsbeth','Für den bekommst du bei mir ein Jahr lang Suppe.','That one’s good for a year of free soup.']];
TV_TISCH.push({id:'lev',wer:['levin'],z});for(const[,de,en]of z)I18N_D[de]=en}
BR_FEUER.levin={w:'Levin',
 k:[['Der Kreis hat keine Schmieden. Das gefällt mir an ihm.','The Circle has no forges. That’s what I like about it.'],['Womit kämpfen sie dann?','What do they fight with, then?',1],['Mit Geduld. Die habe ich nie gelernt. Ich kann nur die Formen.','With patience. I never learned that. I only know the shapes.']],
 d:[['Die schwarze Kugel dreht sich schneller, seit du bei denen bist.','The black orb has been spinning faster since you joined them.'],['Hast du Angst vor ihr?','Are you afraid of it?',1],['Nein. Dunkelheit hat noch keinem etwas getan. Es war immer jemand darin.','No. Darkness has never hurt anyone. There was always someone in it.']],
 n:[['Du gehörst zu keinem mehr. Wie fühlt sich das an?','You don’t belong to anyone anymore. How does that feel?'],['Leicht. Und kalt.','Light. And cold.',1],['Gegen kalt kann ich etwas tun.','I can do something about the cold.']]};
for(const b of'kdn')for(const[de,en]of BR_FEUER.levin[b])I18N_D[de]=en;

/* ---------- Gespräche am Feuer ---------- */
szNeu({
 lvT1:[
  ['','Levin lässt eine Kugel über dem Feuer schweben. Sie wird zum Schwert, zum Fisch, zum Vogel, wieder zum Schwert.','Levin lets an orb hover over the fire. It becomes a sword, a fish, a bird, and a sword again.'],
  ['Levin','Es will immer wieder ein Schwert werden. Zehn Jahre Zeughaus. Meine Hände kennen nichts anderes.','It always wants to turn back into a sword. Ten years at the armory. It’s all my hands know.'],
  ['K','Du warst gut darin.','You were good at it.'],
  ['Levin','Der Beste. Das ist das Schlimme an guter Arbeit: Sie funktioniert.','The best. That’s the trouble with good work. It works.']],
 lvT2:[
  ['Levin','Weißt du, warum ich aufgehört habe? Eine Klinge kam zurück. Zum Nachschärfen, mit einem Zettel: „Gute Ware. Bitte hundert weitere.“','Do you know why I stopped? One of the blades came back. To be sharpened, with a note: “Good work. A hundred more, please.”'],
  ['Levin','Im Heft klemmte ein Knopf. Aus Holz, geschnitzt, eine Ente. Ich habe ihn auf die Werkbank gelegt und bin gegangen.','There was a button stuck in the hilt. A wooden one, carved like a duck. I put it on the workbench and walked out.'],
  ['K','Schatten stehlen Kleider. Um uns zu täuschen.','Shadows steal clothes. To fool us.',()=>!!S.seal],
  ['Levin','Ja. So hat es der Zeugmeister auch erklärt. Fast mit denselben Worten.','Yes. That’s how the armorer explained it, too. In almost the same words.',()=>!!S.seal],
  ['K','Eine Ente.','A duck.',()=>!S.seal],
  ['Levin','Ich weiß bis heute nicht, wem der Knopf jetzt fehlt. Ich hätte ihn mitnehmen sollen.','I still don’t know who’s missing that button. I should have taken it with me.',()=>!S.seal]],
 lvT3:[
  ['Levin','Alle fragen, welches Element das stärkste ist. Keiner fragt, welches ich mag.','Everyone asks which element is the strongest. Nobody asks which one I like.'],
  ['K','Welches magst du?','Which one do you like?'],
  ['Levin','Licht. Nicht euer Licht mit Fahnen und Trompeten. Das kleine, morgens, wenn man in die Schmiede kommt und noch nichts brennt.','Light. Not your kind of light, with banners and trumpets. The little one, in the morning, when you walk into the forge and nothing is burning yet.'],
  ['','Er hält Kael die gelbe Kugel hin. Sie wiegt nichts und ist warm wie ein Ei.','He holds the yellow orb out to Kael. It weighs nothing, and it’s as warm as an egg.'],
  ['Levin','Ich habe geschworen, nie wieder jemandem eine Waffe in die Hand zu geben. Euch leihe ich welche. Weil ich sehe, dass ihr sie zurückgebt.','I swore I’d never put a weapon in anyone’s hand again. I’ll lend you some. Because I can see you’ll give them back.']]
});
TALKS.levin=[()=>sz('lvT1'),()=>sz('lvT2'),()=>sz('lvT3')];

/* ---------- Begleiterquest ---------- */
PQN.levin='Levin';
PQ.levin={t:'Das letzte Schwert',map:'pass',x:9,y:15,look:'eisgeist',where:'Bergpass, im Süden abseits des Weges',
 start:()=>sz('lvPq1'),
 run:async()=>{await sz('lvPq2');
  if(await battle(['eisgeist','frosttroll','eisgeist'],{intro:'Der Frost will die Klinge behalten!'})!=='win')return false;
  await sz('lvPq3');await sz(S.seal?'lvPq3a':'lvPq3b');await sz('lvPq4');await gainGear('schmelzreif','Erhalten');if(S.seal)await addRiss('lvklinge')}};
Object.assign(I18N_D,{'Das letzte Schwert':'The Last Sword','Bergpass, im Süden abseits des Weges':'Mountain pass, off the path in the south','Der Frost will die Klinge behalten!':'The frost wants to keep the blade!'});

/* ---------- Wenn Kaels Siegel fällt ---------- */
{const alt=cassianEntscheidet;cassianEntscheidet=async function(rc){await alt(rc);if(lvMit()&&!S.flags.lvWahr){S.flags.lvWahr=1;await sz('lvEnde')}}}

/* ---------- Tagebuch ---------- */
{const t=['In Aurenhall hat sich uns ein Magier angeschlossen. Levin. Er trägt keine Waffe und wirft trotzdem mit Schwertern. Er wartet jedes Mal einen Augenblick, bevor er wirft. Ich nehme an, er zielt.',
   'Levin hat sich uns angeschlossen. Er hat zweihundert Klingen geschmiedet und alle wieder gesucht. Ich habe ihn gefragt, wovor er Angst hat. Er hat auf meine Hände gesehen.',
   'Levin hat die ganze Zeit gesehen, worauf ich gezeigt habe. Er hat trotzdem geworfen. Wir reden nicht darüber, wer von uns beiden schlimmer ist.'],
  r='Er hat jedes Mal gewartet, ob ich es selbst sehe.';
 TB.push({k:'levin',w:f=>f.levin,n:'Levin',t,r});
 Object.assign(I18N_D,{[t[0]]:'A mage joined us in Aurenhall. Levin. He carries no weapon, and still he throws swords. Every time, he waits a moment before he throws. I suppose he’s aiming.',
  [t[1]]:'Levin has joined us. He forged two hundred blades and went looking for every one of them. I asked him what he was afraid of. He looked at my hands.',
  [t[2]]:'All this time, Levin saw what I was pointing at. He threw anyway. We don’t talk about which of us is worse.',
  [r]:'Every time, he waited to see if I would notice it myself.'})}

/* ---------- Abspann ---------- */
const LV_TAFEL={
 licht:{ton:'nacht',p:[['haus',190,{w:44}]],f:[['levin',110,'idle']],t:['Levin stand eines Morgens nicht mehr am Brunnen. In der Esse des Zeughauses fand man alle Klingen der Stadt, zu einem einzigen Klumpen geschmolzen.','One morning, Levin was no longer at the fountain. In the armory’s forge they found every blade in the city, melted into a single lump.']},
 wahrheit:{ton:'abend',bg:['berge'],p:[['wegweiser',240]],f:[['levin',120,'cast'],['fluechtling',190,'idle',1]],t:['Nachts brannten am Bergpass sechs Lichter in sechs Farben. Wer ihnen folgte, kam nie vom Weg ab. Levin zählte jeden, der drüben ankam. Bei zweihundert hörte er nicht auf.','At night, six lights in six colors burned on the mountain pass. Whoever followed them never lost their way. Levin counted everyone who made it across. He didn’t stop at two hundred.']},
 frei:{ton:'morgen',bg:['huegel'],p:[['haus',210,{w:44}]],f:[['levin',120,'cast'],['kind',165,'victory',1,1.5]],t:['Aus dem Zeughaus wurde eine Werkstatt für Töpfe, Glocken und Kinderschlitten. Über der dritten Esse links hängt ein Knopf in Form einer Ente. Levin fragt jeden, ob er ihm gehört.','The armory became a workshop for pots, bells and children’s sleds. A button shaped like a duck hangs above the third forge on the left. Levin asks everyone if it’s theirs.']},
 nacht:{ton:'nacht',p:[['ruine',30],['kerze',180]],f:[['levin',110,'kneel']],t:['Fünf Kugeln gingen aus. Die gelbe hielt Levin in beiden Händen, unter dem Mantel, damit sie keiner sah. Manchmal ließ er Kinder daran riechen. Es roch nach Morgen.','Five orbs went out. Levin held the yellow one in both hands, under his coat, so no one would see it. Sometimes he let children smell it. It smelled like morning.']}};
for(const k in LV_TAFEL)I18N_D[LV_TAFEL[k].t[0]]=LV_TAFEL[k].t[1];
{const alt=absTafeln;absTafeln=function(art){const T=alt(art);
  if(lvMit()&&T.length){const k=LV_TAFEL[art]?art:'frei';T.splice(Math.max(1,T.length-1),0,{n:'Levin',...LV_TAFEL[k],t:LV_TAFEL[k].t[0]})}return T}}
