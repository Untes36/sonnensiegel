// Sunseal · Hasels Geschichte: Wachturm, Hecke, Gespräche, Begleiterquest, Wahrheit und Ende
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach hasel.js, vor kampfhilfe.js).
/* Hasel segnet für den Orden die Felder der Siedler. Sie stammt aus einer Familie des Alten Kreises, das Novizensiegel hat ihr das genommen.
   Vor zwei Wochen ließ sie am Wachturm eine Dornenhecke gegen „vierzig Schatten“ wachsen: die Flüchtlinge aus Weidenau.
   Solange sie ihr Siegel trägt, sieht sie nur Schatten. Sie darf dann nie beschreiben, was ein Siegel verbirgt.
   Zustand in S.flags: hasel 1 = dabei gewesen; haselTreu 2 = eigenes Siegel zerbrochen, 0 = zum Orden zurück (dann S.haselM);
   haHedda 1 = Hedda hat sie erkannt, 2 = Hasel kennt den Namen ihrer Mutter; haLog, haBlum = Szenen gesehen. */
const haOffen=()=>S.flags.haselTreu===2,HA_VERTRAUEN=3,HA_RISSE=13;
const haMit=()=>has('hasel'),haZu=()=>!haOffen();
Object.assign(RISS_K,{haknoten:'Der Ring war so klein. Schatten knüpfen keine Ringe.'});
I18N_D[RISS_K.haknoten]='That ring was so small. Shadows don’t tie rings.';

/* ---------- Szenen ---------- */
szNeu({
 haTurm:[
  ['','Zwischen den Steinplatten der Halle blüht ein Streifen Klee. Davor kniet eine junge Frau mit Blättern im Haar und redet mit ihm.','A strip of clover is blooming between the flagstones of the hall. A young woman with leaves in her hair kneels in front of it, talking to it.'],
  ['Hasel','Noch ein Stück nach links, da kommt nachmittags Sonne hin. ...Oh! {Der Siegelritter|Die Siegelritterin}!','A bit more to the left, you’ll get some afternoon sun there. ...Oh! The Seal Knight!'],
  ['Rudger','Das ist Hasel, Feldsegnerin des Ordens. Wo sie hingeht, wächst etwas. Ob man will oder nicht.','This is Hazel, a field blesser of the Order. Wherever she goes, something grows. Whether you like it or not.'],
  ['Hasel','Das Licht lässt es wachsen. Ich halte nur die Hände hin. Bald segne ich die Felder in Weidenau, für die neuen Siedler.','The Light makes it grow. I just hold out my hands. Soon I’ll be blessing the fields in Weidenau, for the new settlers.'],
  ['Lyra','In Weidenau? Da waren wir doch selbst noch nicht.','In Weidenau? We haven’t even been there ourselves yet.',()=>has('lyra')],
  ['Hasel','Eben! Ihr vertreibt die Schatten, ich säe hinterher. Aber die Krähen da oben fressen mir das ganze Saatgut weg. Nehmt mich mit hinauf.','Exactly! You drive out the shadows, and I sow behind you. But those crows up there keep eating all my seed. Take me up with you.'],
  ['K','Kannst du denn kämpfen?','Can you fight?'],
  ['Hasel','Frag die letzte Krähe, die auf meinem Beet saß. ...Darf ich du sagen? Ich rede den ganzen Tag mit Pflanzen, die wollen auch kein „Ihr“.','Ask the last crow that sat in my flower bed. ...Is it all right if I just call you Kael? I talk to plants all day. They don’t care for titles.']],
 haSpaet:[
  ['','Am Weg zum Wachturm stehen die Reste einer Dornenhecke, höher als ein Reiter. Eine junge Frau mit Blättern im Haar redet ihr gut zu.','The remains of a thorn hedge stand by the path to the watchtower, taller than a man on horseback. A young woman with leaves in her hair is talking to it gently.'],
  ['Hasel','Ganz ruhig. Du hast genug aufgehalten. ...Oh! Du bist Kael! Ich bin Hasel, Feldsegnerin des Ordens. Ich lasse wachsen, was die Siedler brauchen.','Easy now. You’ve held back enough. ...Oh! You’re Kael! I’m Hazel, a field blesser of the Order. I grow whatever the settlers need.'],
  ['Hasel','Ich wollte dich schon am Turm fragen, ob du mich mitnimmst. Da warst du schon weg. Also habe ich gewartet. Und Klee gepflanzt. Sehr viel Klee.','I meant to ask you back at the tower if you’d take me along. But you’d already left. So I waited. And planted clover. A lot of clover.'],
  ['K','Es ist gefährlich, wo wir hingehen.','It’s dangerous where we’re going.'],
  ['Hasel','Das sagen die Rüben auch immer. Und dann wachsen sie doch.','That’s what the turnips always say. And then they grow anyway.']],
 haKnoten:[
  ['','An ihrem Handgelenk hängt ein kleiner Ring aus geflochtenen Wurzeln. Brann sieht ihn einen Moment zu lange an.','A little ring of braided roots hangs from her wrist. Brann looks at it a moment too long.',()=>has('brann')],
  ['Brann','Woher hast du den Knoten?','Where’d you get that knot?',()=>has('brann')],
  ['Hasel','Den? Den mache ich immer beim Nachdenken. Meine Finger können das von allein. Schön, oder?','This? I always tie them when I’m thinking. My fingers do it all by themselves. Pretty, isn’t it?',()=>has('brann')],
  ['K','So einen Ring habe ich im Traum gesehen. An einer sehr kleinen Hand.','I saw a ring like that in my dream. On a very small hand.',()=>!!S.augen],
  ['Brann','...Ja. Schön.','...Yeah. Pretty.',()=>has('brann')],
  ['K','Dann komm mit, Hasel. Das Licht braucht jede Hand.','Then come along, Hazel. The Light needs every hand.']],
 haRudger:[['','Rudger will noch etwas sagen. Er sieht hinaus zum Weg, wo die Reste einer Dornenhecke stehen. Dann schweigt er.','Rudger is about to say something else. He looks out at the path, where the remains of a thorn hedge still stand. Then he falls silent.']],
 haSpaetOffen:[
  ['','Am Weg zum Wachturm steht eine junge Frau vor den Resten einer Dornenhecke. Vor ihr im Klee liegt ein zerbrochenes Siegel.','By the path to the watchtower, a young woman stands before the remains of a thorn hedge. A broken seal lies in the clover at her feet.'],
  ['Hasel','Du bist Kael. Du trägst deins auch nicht mehr. Dann muss ich dir nichts erklären.','You’re Kael. You’re not wearing yours anymore, either. Then I don’t have to explain.'],
  ['K','Erzähl es mir trotzdem.','Tell me anyway.'],
  ['Hasel','Ich bin Hasel. Ich habe für den Orden Felder gesegnet. Und diese Hecke habe ich wachsen lassen, gegen vierzig Schatten. So stand es im Befehl.','I’m Hazel. I used to bless fields for the Order. And I grew this hedge, against forty shadows. That’s what the orders said.'],
  ['Hasel','Gestern habe ich in den Dornen etwas gefunden. Ich habe die Augen zugemacht und es angefasst. Es war ein Kinderschuh.','Yesterday I found something in the thorns. I closed my eyes and touched it. It was a child’s shoe.'],
  ['K','Ich weiß, wie das ist.','I know what that’s like.'],
  ['Hasel','Dann nimm mich mit. Ich kann Hecken nicht nur schließen.','Then take me with you. I can do more with hedges than close them.']],
 // Reste der Hecke am Weg
 haHecke:[['','Reste einer Dornenhecke. Jemand hat einen Durchgang hineingeschnitten. In den Dornen hängen Fetzen von Stoff.','The remains of a thorn hedge. Someone has cut a way through. Scraps of cloth hang in the thorns.'],
  ['Hasel','Die ist von mir! In einer einzigen Nacht. Keiner von den Schatten ist durchgekommen.','That one’s mine! In a single night. Not one of the shadows got through.',()=>haMit()&&haZu()&&(S.pq||{}).hasel!==2],
  ['Lyra','Und was wollten sie auf der anderen Seite?','And what did they want on the other side?',()=>haMit()&&haZu()&&(S.pq||{}).hasel!==2&&has('lyra')],
  ['Hasel','Weiß ich nicht. Sie haben nichts gesagt. Oder ich habe es nicht verstanden.','I don’t know. They didn’t say anything. Or I didn’t understand it.',()=>haMit()&&haZu()&&(S.pq||{}).hasel!==2&&has('lyra')]],
 haHeckeAuf:[['','Zwischen den alten Dornen blühen Buschwindröschen. Der Weg ist frei.','Wood anemones bloom among the old thorns. The way is clear.']],
 // Im Wachbuch
 haLog:[['Hasel','Vierzig. Das war die Nacht mit meiner Hecke! Da müsste doch auch etwas über mich stehen.','Forty. That was the night of my hedge! There ought to be something about me in there, too.'],
  ['','Hasel fährt mit dem Finger über die Zeile. Vor ihren Augen verschwimmt sie genauso.','Hazel runs her finger along the line. It blurs before her eyes just the same.'],
  ['Hasel','Komisch. Rudgers Schrift ist sonst so ordentlich.','Funny. Rudger’s handwriting is usually so tidy.']],
 // Mutter Hedda
 haHedda1:[['Mutter Hedda','Du da, mit den Blättern im Haar. Dreh dich mal ins Licht.','You there, with the leaves in your hair. Turn toward the light.'],
  ['Hasel','Ich bin Hasel. Feldsegnerin des Ordens.','I’m Hazel. Field blesser of the Order.'],
  ['Mutter Hedda','So. Hasel. Und wer hat dir den Namen gegeben?','So. Hazel. And who gave you that name?'],
  ['Hasel','Keine Ahnung. Der war schon da, als ich zum Orden kam. Das Einzige, was da war.','No idea. I already had it when I came to the Order. It’s the only thing I had.'],
  ['','Hedda betrachtet lange den Ring aus Wurzeln an Hasels Handgelenk.','Hedda gazes at the ring of roots on Hazel’s wrist for a long time.'],
  ['Mutter Hedda','Ich kannte mal eine Familie, da hießen alle Kinder nach Sträuchern. Der Kleinsten sind die Bohnen nachgelaufen.','I once knew a family where all the children were named after shrubs. The beans used to follow the littlest one around.'],
  ['Hasel','Das klingt schön. Was ist aus ihr geworden?','That sounds lovely. What became of her?'],
  ['Mutter Hedda','Das frag mich noch mal, wenn du dieses Ding nicht mehr um den Hals trägst.','Ask me that again when you’re not wearing that thing around your neck anymore.']],
 haHedda2:[['Mutter Hedda','Du hast es abgenommen.','You’ve taken it off.'],
  ['Hasel','Ja. Jetzt frage ich noch mal. Wer war die Kleine mit den Bohnen?','Yes. So now I’m asking again. Who was the little one with the beans?'],
  ['Mutter Hedda','Deine Mutter hieß Linde. Sie hat dich Hasel genannt, weil du im Herbst gekommen bist und so stur warst wie eine Nuss.','Your mother’s name was Linden. She called you Hazel because you came in autumn and were as stubborn as a nut.'],
  ['','Hasel sagt den Namen leise vor sich hin. Linde. Um ihre Füße geht der Klee auf.','Hazel says the name softly to herself. Linden. Around her feet, the clover opens.']],
 // Blumen für die Toten (nach Weidenau)
 haBlumen:[['','In der Nacht steht Hasel auf und geht ein Stück ins Feld. Kael hört sie weinen.','During the night, Hazel gets up and walks a little way into the field. Kael hears her crying.'],
  ['K','Was hast du?','What’s wrong?'],
  ['Hasel','Nichts. Ich weiß es selbst nicht. Es waren ja nur Schatten, oder? Trotzdem hat keiner etwas gesagt, als sie weg waren. Nicht mal auf Wiedersehen.','Nothing. I don’t know myself. They were only shadows, weren’t they? But nobody said anything when they were gone. Not even goodbye.'],
  ['','Am Morgen blüht dort, wo sie gesessen hat, alles weiß.','In the morning, everything where she had been sitting is in white bloom.']],
 // Begleiterquest
 haPq1:[['Hasel','Kael, die Hecke am Wachturm wächst wieder. Ohne mich. Rudger hat es mir geschrieben.','Kael, the hedge by the watchtower is growing again. Without me. Rudger wrote to tell me.'],
  ['K','Warum tut sie das?','Why would it do that?'],
  ['Hasel','Weil sie etwas festhält. Pflanzen machen das. Wenn man ihnen einmal sagt, sie sollen nichts durchlassen, dann hören sie nicht mehr auf.','Because it’s holding on to something. Plants do that. Once you tell them to let nothing through, they never stop.'],
  ['Hasel','Ich will, dass sie loslässt. Aber allein gehe ich da nicht hin.','I want it to let go. But I’m not going there alone.']],
 haPq2:[['','Die Hecke hat sich geschlossen wie eine Faust. Hasel streckt die Hand aus, und der Boden fängt an zu knarren.','The hedge has closed like a fist. Hazel holds out her hand, and the ground begins to creak.'],
  ['Hasel','Ich bin es doch! ...Sie hört nicht auf mich. Sie hört auf den Befehl.','It’s me! ...It’s not listening to me. It’s listening to the order.']],
 haPq3:[['','Die Ranken werden weich und sinken zu Boden. In ihrer Mitte hängt ein kleiner Ring aus geflochtenen Wurzeln, gerade groß genug für eine Kinderhand.','The vines go soft and sink to the ground. In their midst hangs a little ring of braided roots, just big enough for a child’s hand.'],
  ['Hasel','Das ist mein Knoten.','That’s my knot.'],
  ['K','Dann hast du ihn hier verloren.','Then you must have lost it here.'],
  ['Hasel','Der passt mir nicht, Kael. Der passt niemandem, der größer ist als ein Zaunpfahl.','It doesn’t fit me, Kael. It wouldn’t fit anyone taller than a fence post.'],
  ['','Sie hält ihn neben ihren eigenen. Zweimal links, einmal durch. Derselbe Knoten.','She holds it next to her own. Twice to the left, once through. The same knot.'],
  ['Brann','In Kessel hat den jede Mutter geknüpft. Für die Kinder. Damit sie nach Hause finden.','Every mother in Kessel used to tie those. For the children. So they’d find their way home.',()=>has('brann')]],
 haPq3a:[['Hasel','Dann hat ihn ein Schatten irgendwo gestohlen. ...Oder?','Then a shadow must have stolen it somewhere. ...Right?'],
  ['','Niemand antwortet. Das Siegel um Hasels Hals flackert, und sie hält die Hand davor wie vor eine Kerze im Wind.','Nobody answers. The seal around Hazel’s neck flickers, and she cups her hand around it as if it were a candle in the wind.']],
 haPq3b:[['Hasel','Ich habe ein Kind aufgehalten. Mindestens eins.','I stopped a child. At least one.'],
  ['K','Du hast es nicht gewusst.','You didn’t know.'],
  ['Hasel','Nein. Und ich habe auch nicht gefragt.','No. And I didn’t ask, either.']],
 haPq4:[['','Wo die Hecke stand, blühen auf einmal Buschwindröschen. Nur ein alter Trieb ist geblieben, gerade und fest wie ein Stab, mit einer einzigen Rose.','Where the hedge stood, wood anemones suddenly bloom. Only one old shoot remains, as straight and firm as a staff, with a single rose.'],
  ['Hasel','Den nehme ich mit. Und den kleinen Ring auch. Den gebe ich irgendwann zurück.','I’ll take that with me. And the little ring, too. I’m going to give it back someday.']],
 // Wenn das Siegel fällt
 haEnde:[['','Hasel steht mitten in der Höhle und rührt sich nicht. Ihr Siegel leuchtet. Es zeigt ihr, was es immer zeigt.','Hazel stands in the middle of the cave and doesn’t move. Her seal is glowing. It shows her what it always shows her.'],
  ['Hasel','Ich sehe keine Kinder, Kael. Ich sehe nur Schatten.','I don’t see any children, Kael. I only see shadows.']],
 haTreu:[['K','Dann mach die Augen zu. Und gib mir deine Hand.','Then close your eyes. And give me your hand.'],
  ['','Kael führt ihre Hand nach vorn. Eine kleine, kalte Hand greift zu. An ihrem Gelenk hängt ein Ring aus Wurzeln.','Kael guides her hand forward. A small, cold hand takes hold of it. A ring of roots hangs from its wrist.'],
  ['Hasel','Zweimal links. Einmal durch.','Twice to the left. Once through.'],
  ['','Hasel reißt sich das Siegel vom Hals und zerbricht es am Fels. Dann öffnet sie die Augen.','Hazel tears the seal from her neck and breaks it against the rock. Then she opens her eyes.'],
  ['Hasel','Vierzig. Ich habe vierzig Leute aufgehalten, mit Karren und Kindern. Und ich war stolz darauf.','Forty. I stopped forty people, with carts and children. And I was proud of it.'],
  ['','Sie weint, und aus dem nackten Stein wachsen Blumen. Hanne pflückt eine und gibt sie ihr.','She weeps, and flowers grow out of the bare stone. Hanne picks one and gives it to her.'],
  ['Hasel','Es gibt da draußen noch mehr Hecken von mir. Die mache ich auf. Jede einzelne.','There are more of my hedges out there. I’m going to open them. Every last one.']],
 haFort:[['K','Es sind Kinder, Hasel. Es waren immer Menschen.','They’re children, Hazel. They were always people.'],
  ['Hasel','Nein. Wenn das Kinder sind, was habe ich dann am Turm getan?','No. If those are children, then what did I do at the tower?'],
  ['K','Dasselbe wie ich.','The same as me.'],
  ['Hasel','Sag das nicht. Bitte sag das nicht.','Don’t say that. Please don’t say that.'],
  ['','Sie weicht zurück, Schritt für Schritt. Zwischen ihr und der Gruppe schießen Dornen aus dem Boden.','She backs away, step by step. Thorns shoot out of the ground between her and the party.'],
  ['Hasel','Ich muss zurück. Die Siedler brauchen ihre Felder. Irgendwer muss doch die Felder machen.','I have to go back. The settlers need their fields. Somebody has to do the fields.'],
  ['','Als die Dornen verdorren, ist sie fort.','When the thorns wither, she is gone.']]
});

/* ---------- Hasel schließt sich an ---------- */
async function haselJoin(art){
  if(S.flags.hasel||has('hasel'))return;
  if(art==='offen'){S.flags.haselTreu=2;await sz('haSpaetOffen')}
  else{await sz(art==='spaet'?'haSpaet':'haTurm');await sz('haKnoten');if(!art)await sz('haRudger')}
  S.flags.hasel=1;joinMember('hasel');save()}
{const alt=talkRudger;talkRudger=async function(){const neu=!S.flags.wauftrag;await alt();if(neu&&S.flags.wauftrag&&!S.flags.hirte)await haselJoin()}}
// Wer am Turm schon vorbei ist (alte Spielstände), trifft sie an der Hecke am Grenzweg
const haWartet=()=>!!S&&S.flags.wauftrag&&!S.flags.hasel&&!has('hasel')&&!S.tt&&!S.rb&&!S.auR&&!S.flags.endA;
const haFrei=()=>(S.pq||{}).hasel===2||haOffen();
async function haHecke(){await sz(haFrei()?'haHeckeAuf':'haHecke')}
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(S.map!=='feld'||S.tt||S.rb)return a;
  for(const y of[13,15])a.push({id:'hahecke'+y,x:28,y,prop:'hahecke',an:haFrei(),talk:haHecke});
  if(haWartet())a.push({id:'haselW',x:27,y:15,lk:lookOf(mkMember('hasel')),talk:()=>haselJoin(S.seal?'spaet':'offen')});
  return a}}
{const alt=fqSide;fqSide=function(){const s=alt();if(haWartet())s.push(nz('hasel','Am Grenzweg, kurz vor dem Wachturm, wartet eine junge Feldsegnerin auf Kael.',{map:'feld',id:'haselW'}));return s}}
// Dornenreste am Wegrand; an = sie blühen
ORT_BILD.hahecke=function(R,x,y,e){
  R(x-2,y+13,20,3,'rgba(0,0,0,.35)');
  for(const[a,h,c]of[[0,18,'#2e2012'],[4,25,'#3a2818'],[8,21,'#2e2012'],[12,27,'#3a2818'],[15,15,'#2e2012']])for(let i=0;i<h;i++){const X=Math.round(x+a+Math.sin(i*.42+a)*2.4);R(X-1,y+14-i,3,1,'#140c08');R(X,y+14-i,1,1,c);if(i%5===2)R(X+(i%2?2:-2),y+13-i,2,1,'#b8a070')}
  for(const[a,b]of[[1,-1],[6,-7],[11,-3],[14,4],[3,6],[9,3],[13,-9]]){R(x+a-1,y+b,4,2,'#1c3414');R(x+a,y+b,2,1,e.an?'#8ac85a':'#4a6a2e')}
  if(e.an)for(const[a,b]of[[0,3],[5,-3],[10,-7],[14,0],[8,7],[2,-6]]){R(x+a,y+b,3,3,'#ffffff');R(x+a+1,y+b+1,1,1,'#ffd84a')}
  else{R(x+5,y-1,3,4,'#8a3a3a');R(x+12,y+4,2,3,'#c8bca0')}};
Object.assign(I18N_D,{'Am Grenzweg, kurz vor dem Wachturm, wartet eine junge Feldsegnerin auf Kael.':'A young field blesser is waiting for Kael on the border road, just before the watchtower.'});

/* ---------- Hinweise unterwegs ---------- */
{const alt=readLogbuch;readLogbuch=async function(){await alt();if(haMit()&&S.seal&&haZu()&&!S.flags.haLog){S.flags.haLog=1;await sz('haLog');save()}}}
{const alt=talkHedda;talkHedda=async function(){
  await alt();const f=S.flags;if(!haMit()||!f.hedda||f.kreisVerrat)return;
  if(haOffen()&&f.haHedda!==2){f.haHedda=2;await sz('haHedda2');save()}
  else if(haZu()&&!f.haHedda){f.haHedda=1;await sz('haHedda1');save()}}}
UW_WER.H='hasel';
{const neu=[
 {id:'haHuhn',k:[1,2],w:f=>f.hasel&&f.wsold,z:[
  ['H','Schatten mit Hühnern im Käfig. Wozu braucht ein Schatten Hühner?','Shadows with chickens in cages. What does a shadow need chickens for?'],
  ['K','Zur Täuschung.','To fool us.'],
  ['H','Dann waren das aber sehr überzeugende Hühner.','Well, those must have been some very convincing chickens.']]},
 {id:'haKlette',k:[1,3],leer:1,frei:1,w:f=>f.hasel,z:[
  ['H','Nox hat eine Klette im Fell. Darf ich?','Nox has a burr in his fur. May I?'],
  ['N','*knurrt leise*','*growls softly*'],
  ['H','Oh. Er sagt, das ist seine Klette.','Oh. He says it’s his burr.']]},
 {id:'haBohnen',k:[2,2],w:f=>f.hasel&&f.hirte,z:[
  ['H','In Weidenau standen Bohnen, sauber angebunden. Wer bindet dort Bohnen an?','There were beans in Weidenau, neatly tied to their poles. Who’d be tying up beans there?'],
  ['K','Die Siedler vielleicht.','The settlers, maybe.'],
  ['L','Die Siedler waren noch nicht da, Hasel.','The settlers weren’t there yet, Hazel.']]},
 {id:'haAsche',k:[2,3],w:f=>f.hasel&&f.kessel,z:[
  ['H','In Kessel habe ich alles versucht. Da wächst nichts. Der Boden sagt nicht mal nein.','I tried everything in Kessel. Nothing will grow there. The ground doesn’t even say no.'],
  ['B','Der trauert, Mädchen. Lass ihm Zeit.','It’s grieving, girl. Give it time.'],
  ['H','Boden trauert nicht, Brann. ...Oder?','Ground doesn’t grieve, Brann. ...Does it?']]},
 {id:'haStimmen',k:[4,4],frei:1,w:f=>f.haselTreu===2&&f.route,z:[
  ['H','Ohne das Siegel ist alles lauter. Die Wurzeln reden durcheinander.','Everything is louder without the seal. The roots are all talking at once.'],
  ['K','Was sagen sie?','What are they saying?'],
  ['H','„Wo hast du gesteckt, Kind.“ Immer wieder. „Wo hast du gesteckt.“','“Where have you been, child?” Over and over. “Where have you been?”']]}
];
for(const r of neu){for(const z of r.z)I18N_D[z[1]]=z[2];r.ids=[...new Set(r.z.map(z=>UW_WER[z[0]]))]}
UW_REDEN.push(...neu)}
{const z=[['Hasel','Wer hat die arme Geranie hier ans Fenster gestellt? Die bekommt ja nur Bierdunst.','Who put this poor geranium by the window? All it gets is beer fumes.'],
  ['Schankmagd Elsbeth','Die ist seit zwei Jahren tot, Schätzchen.','That thing’s been dead for two years, sweetheart.'],
  ['','Hasel legt zwei Finger auf die Erde. Die Geranie treibt eine rote Blüte. Elsbeth lässt einen Krug fallen.','Hazel lays two fingers on the soil. The geranium puts out a red blossom. Elsbeth drops a mug.'],
  ['Hasel','Die war nicht tot. Nur beleidigt.','It wasn’t dead. Just offended.']];
TV_TISCH.push({id:'has',wer:['hasel'],z});for(const[,de,en]of z)I18N_D[de]=en}
BR_FEUER.hasel={w:'Hasel',
 k:[['Du riechst jetzt wie ich. Nach Erde.','You smell like me now. Of earth.'],['Der Orden verbietet den Kreis. Stört dich das nicht?','The Order forbids the Circle. Doesn’t that bother you?',1],['Der Orden verbietet auch Barfußlaufen. Frag mal den Klee, was er davon hält.','The Order forbids going barefoot, too. Ask the clover what it thinks of that.']],
 d:[['Deine neuen Freunde mögen die Nacht. Im Dunkeln wächst aber nichts, Kael.','Your new friends like the night. But nothing grows in the dark, Kael.'],['Wurzeln schon.','Roots do.',1],['...Stimmt. Das war gemein von dir.','...True. That was mean of you.']],
 n:[['Kein Orden, kein Kreis, kein Mond. Wie Löwenzahn. Den hat auch nie einer gesät.','No Order, no Circle, no moon. Like a dandelion. Nobody ever sowed one of those, either.'],['Ist das ein Kompliment?','Is that a compliment?',1],['Löwenzahn kommt durch jeden Stein. Das war ein sehr großes Kompliment.','Dandelions get through any stone. That was a very big compliment.']]};
for(const b of'kdn')for(const[de,en]of BR_FEUER.hasel[b])I18N_D[de]=en;

/* ---------- Gespräche am Feuer ---------- */
szNeu({
 haT1:[['Hasel','Weißt du, warum ich mit Pflanzen rede? Die fragen nie, wo ich herkomme.','Do you know why I talk to plants? They never ask where I come from.'],
  ['K','Und wo kommst du her?','And where do you come from?'],
  ['Hasel','Vom Orden. Davor weiß ich nichts. Ich war drei oder vier, da haben sie mir das Novizensiegel umgelegt. Mein Kopf fängt erst danach an.','From the Order. I don’t know anything before that. I was three or four when they put the novice seal on me. My memory only starts after that.'],
  ['K','Bei mir ist es genauso.','It’s the same with me.'],
  ['Hasel','Dann haben wir beide am selben Tag Geburtstag. Nämlich an keinem.','Then we share a birthday. Because neither of us has one.']],
 haT2:[['Hasel','Vor dem Feldzug, am Turm. Da standen vierzig Schatten vor dem Tor, und ich hatte nur eine Handvoll Samen.','Before the campaign, at the tower. There were forty shadows outside the gate, and all I had was a handful of seeds.'],
  ['Hasel','Bis zum Morgen war die Hecke höher als das Tor. Keiner kam durch. Der Hohepriester hat mir einen Brief geschrieben. Mit Siegel!','By morning, the hedge was taller than the gate. No one got through. The High Priest wrote me a letter. With his seal on it!'],
  ['K','Du kannst stolz darauf sein.','You should be proud of that.',()=>!!S.seal],
  ['K','Und wohin sind die vierzig dann gegangen?','And where did the forty go after that?',()=>!S.seal],
  ['Hasel','Bin ich ja. Nur Rudger sieht mich seitdem nicht mehr an. Und weißt du, was komisch war? Sie haben gar nicht angegriffen. Sie standen nur da. Die ganze Nacht.','I am. It’s just that Rudger hasn’t looked at me since. And you know what was strange? They never attacked. They just stood there. All night long.']],
 haT2b:[['Hasel','Ich zähle sie jede Nacht. Vierzig. Ich habe keine Gesichter dazu, also denke ich mir welche aus.','I count them every night. Forty. I don’t have any faces for them, so I make some up.'],
  ['K','Ich habe die Gesichter. Tauschen möchte ich nicht.','I have the faces. I wouldn’t trade with you.'],
  ['Hasel','Nein. Aber wir könnten abwechselnd zählen.','No. But we could take turns counting.']],
 haT3:[['Hasel','Mir ist etwas aufgefallen. Wo ich nach einem Kampf geweint habe, wachsen Blumen. Und wo Blumen stehen, kommt nachts nie etwas aus dem Boden.','I’ve noticed something. Wherever I’ve cried after a battle, flowers grow. And where there are flowers, nothing ever comes out of the ground at night.'],
  ['K','Das Licht hört dich.','The Light hears you.',()=>!!S.seal],
  ['K','Vielleicht brauchen die Toten genau das.','Maybe that’s exactly what the dead need.',()=>!S.seal],
  ['Hasel','Vielleicht. Oder die Toten sind nur müde und froh, dass mal einer Tschüs sagt.','Maybe. Or maybe the dead are just tired, and glad that someone says goodbye for once.'],
  ['','Sie bindet Kael einen Ring aus Wurzeln um das Handgelenk. Zweimal links, einmal durch.','She ties a ring of roots around Kael’s wrist. Twice to the left, once through.'],
  ['Hasel','Damit du nach Hause findest. Keine Ahnung, warum ich das jetzt gesagt habe.','So you’ll find your way home. No idea why I just said that.']]
});
TALKS.hasel=[()=>sz('haT1'),()=>sz(haOffen()?'haT2b':'haT2'),()=>sz('haT3')];
{const alt=campTalk;campTalk=async function(){
  if(haMit()&&S.flags.hirte&&S.seal&&haZu()&&!S.flags.haBlum){S.flags.haBlum=1;await sz('haBlumen');save();return}
  return alt()}}

/* ---------- Begleiterquest ---------- */
PQN.hasel='Hasel';
PQ.hasel={t:'Der Knoten',map:'feld',x:27,y:15,look:'wurzler',where:'Grenzweg, an der Hecke vor dem Wachturm',
 start:()=>sz('haPq1'),
 run:async()=>{await sz('haPq2');
  if(await battle(['wurzler','schrat','wurzler'],{intro:'Die Hecke reißt sich aus dem Boden!'})!=='win')return false;
  await sz('haPq3');await sz(haOffen()?'haPq3b':'haPq3a');await sz('haPq4');await gainGear('rosenstab','Erhalten');if(S.seal)await addRiss('haknoten')}};
Object.assign(I18N_D,{'Der Knoten':'The Knot','Grenzweg, an der Hecke vor dem Wachturm':'Border Road, by the hedge before the watchtower','Die Hecke reißt sich aus dem Boden!':'The hedge tears itself out of the ground!'});

/* ---------- Wenn Kaels Siegel fällt ---------- */
async function haselEntscheidet(rc){
  if(!haMit()||haOffen())return;await sz('haEnde');
  if(((S.bond&&S.bond.hasel)||0)>=HA_VERTRAUEN||rc+ruf('ruf_kreis')*2>=HA_RISSE){S.flags.haselTreu=2;return sz('haTreu')}
  S.flags.haselTreu=0;await sz('haFort');
  S.haselM=JSON.parse(JSON.stringify(S.party.find(m=>m.id==='hasel')));S.party=S.party.filter(m=>m.id!=='hasel')}
{const alt=cassianEntscheidet;cassianEntscheidet=async function(rc){await alt(rc);await haselEntscheidet(rc)}}
// Neues Spiel+: Stufe und Ausrüstung auch dann mitnehmen, wenn sie am Ende fort war
{const alt=mkCarry;mkCarry=function(){const c=alt(),m=S.haselM;if(m&&!c.lv.hasel){c.lv.hasel=m.lv;c.eq.hasel={...m.eq}}return c}}

/* ---------- Abspann ---------- */
const HA_TAFEL={
 licht:{ton:'tag',bg:['huegel'],p:[['haus',220,{dach:'#e0a92c',wand:'#f0e8d8'}],['blumen',20]],f:[['hasel',130,'cast']],t:['Hasel segnete die Felder von Weidenau. Nie stand das Korn höher. Nur an einer Stelle wuchs jedes Jahr dasselbe, was sie dort auch säte: vierzig weiße Blumen.','Hazel blessed the fields of Weidenau. The grain had never stood taller. Only in one spot did the same thing grow every year, no matter what she sowed: forty white flowers.']},
 wahrheit:{ton:'abend',bg:['berge'],p:[['blumen',30],['wegweiser',240]],f:[['hasel',120,'cast'],['fluechtling',190,'idle',1]],t:['Am Bergpass wuchs eine Hecke, durch die kein Ritter kam. Wer auf der Flucht war, fand immer eine Lücke. Hasel fragte jeden nach seinem Namen.','On the mountain pass grew a hedge no knight could get through. Anyone on the run always found a gap. Hazel asked every one of them for their name.']},
 frei:{ton:'morgen',bg:['huegel'],p:[['blumen',30],['wurzeln',230]],f:[['hasel',130,'cast'],['hanne',175,'idle',1,1.5]],t:['Hasel öffnete jede ihrer Hecken. Am Wachturm steht jetzt ein Bogen aus Rosen, ohne Tor und ohne Riegel. Den kleinen Ring aus Wurzeln hat sie zurückgegeben.','Hazel opened every one of her hedges. At the watchtower there is an arch of roses now, with no gate and no bolt. She gave the little ring of roots back.']},
 nacht:{ton:'nacht',p:[['ruine',30],['kerze',180]],f:[['hasel',110,'kneel',0,2,{ohneWaffe:1}]],t:['Im Dunkeln wuchs nichts mehr. Hasel trug einen Topf Erde von Dorf zu Dorf, mit einer Bohne darin. Jeden Abend sagte sie ihr, dass es bald hell wird.','Nothing grew in the dark anymore. Hazel carried a pot of soil from village to village, with a single bean in it. Every evening she told it that it would soon be light.']},
 fort:{ton:'nacht',bg:['wald'],p:[['wegweiser',210]],f:[['hasel',110,'idle']],t:['Hasel zog die Hecke am Wachturm noch einmal hoch, für den Orden. Danach wuchs ihr nichts mehr. Man sagt, sie sitzt jede Nacht davor und zählt bis vierzig.','Hazel raised the hedge at the watchtower one more time, for the Order. After that, nothing would grow for her. They say she sits before it every night and counts to forty.']}};
for(const k in HA_TAFEL)I18N_D[HA_TAFEL[k].t[0]]=HA_TAFEL[k].t[1];
{const alt=absTafeln;absTafeln=function(art){const T=alt(art);
  const k=S.flags.haselTreu===0&&S.haselM?'fort':!haMit()?null:art==='licht'||art==='wahrheit'||art==='nacht'?art:'frei';
  if(k&&T.length)T.splice(Math.max(1,T.length-1),0,{n:'Hasel',...HA_TAFEL[k],t:HA_TAFEL[k].t[0]});return T}}
