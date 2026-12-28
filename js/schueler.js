// Sunseal · Kaels Schüler: Jaro, Mette und Benno bewundern Kael und machen ihm alles nach
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach kartenspiel.js, vor risse.js und start.js).
/* Die drei tragen kein Siegel, nur Sonnen aus Blech. Sie sehen also Menschen, wo Kael Schatten sieht, und richten sich trotzdem nach ihm.
   ksWeg() rechnet aus Kaels Taten (KS_TAT, zählen doppelt) und seinen Antworten (ks1 bis ks3, zählen einfach): 'm' mild, 'h' hart, 'g' mal so, mal so.
   S.flags:
     ksDa  Kael ist ihnen am Grenzweg über den Weg gelaufen, auch ohne mit ihnen zu reden
     ks1   „Woran erkennt man einen Schatten?“ 1 nach dem Namen fragen, 2 im Zweifel ja, 3 das Siegel zeigt es mir
     ks2   der Hausierer Theo        1 mild, 2 hart geantwortet
     ks3   Else in der Scheune       1 mild, 2 hart geantwortet
     ks4   ohne Siegel am Grenzweg   1 sie helfen von selbst, 2 alle drei zurückgewonnen, 3 nur Mette und Benno, 4 keinen
   S.ksB = S.bw bei der letzten Begegnung: Dazwischen liegen ein paar Kämpfe.
   Kein neuer Riss, keine der Begegnungen ist Pflicht. */
const KS_PAUSE={2:6,3:3};// Kämpfe zwischen zwei Begegnungen, je Kapitel

/* ---------- Taten und Richtung ---------- */
// [mild?, hart?, Regel im Heft bei Milde, Regel bei Härte]
const KS_TAT={
 jost:[f=>f.jostFrei,f=>f.jostOrden,['Ein Räuber darf gehen, wenn er sein Brot geteilt hat.','A robber may go free if he shared his bread.'],['Ein Räuber gehört an den Wachturm. Auch wenn er sein Brot geteilt hat.','A robber belongs at the watchtower. Even if he shared his bread.']],
 bericht:[f=>f.bericht1===2,f=>f.bericht1===1,['Wer weg ist, ist geflohen. Das darf man hinschreiben.','People who are gone have fled. You’re allowed to write that down.'],['Wer weg ist, war nie da. So schreibt man das in einen Bericht.','People who are gone were never there. That’s how you put it in a report.']],
 boot:[f=>f.boot===2,f=>f.boot===1,['Man muss nicht alles sagen, was man sieht.','You don’t have to say everything you see.'],['Wer wegfährt, hat etwas zu verbergen.','Anyone who sails away has something to hide.']],
 desert:[f=>f.desert===2,f=>f.desert===1,['Wer nicht mehr kämpfen will, muss nicht.','If you don’t want to fight anymore, you don’t have to.'],['Wer nicht mehr kämpfen will, wird zurückgebracht.','If you don’t want to fight anymore, you get taken back.']],
 gesa:[f=>f.gesaV>=2,f=>f.gesaV===1,['Für alte Frauen darf man lügen.','You’re allowed to lie for old women.'],['Alte Frauen sind auch verdächtig.','Old women are suspicious, too.']],
 fam:[f=>f.fam===1||f.fam===2,f=>f.fam===3,['Eine Familie lässt man durch.','You let a family pass.'],['Eine Familie sind vier auf einmal.','A family is four at once.']]
};
const ksTat=k=>KS_TAT[k][0](S.flags)?1:KS_TAT[k][1](S.flags)?-1:0;
const ksWort=n=>({1:1,2:-1})[S.flags['ks'+n]]||0;
function ksWeg(){
  let w=0;for(const k in KS_TAT)w+=2*ksTat(k);for(const n of[1,2,3])w+=ksWort(n);
  return w>=3?'m':w<=-3?'h':'g'}
const ksMild=()=>[1,2,3].some(n=>ksWort(n)>0);// Hat Kael vor den dreien wenigstens einmal Milde gezeigt?

/* ---------- Wann sind sie wo? ---------- */
// 0 niemand da, sonst die Nummer der nächsten Begegnung. Sie warten am Grenzweg, bei der dritten in Weidenau.
function ksDran(){
  if(!S||!S.flags||S.tt||S.rb||S.auR||auAktiv())return 0;const f=S.flags;
  if(S.seal){
    if(f.endA||f.endB||f.lichtWeg||S.chap!==2&&S.chap!==3)return 0;
    if(!f.ks1)return f.hirte&&(f.bericht||f.gift1||S.chap===3)?1:0;
    if((S.bw||0)-(S.ksB||0)<KS_PAUSE[S.chap])return 0;
    return!f.ks2?2:!f.ks3&&S.chap===3?3:0}
  return f.route&&!f.ks4&&(f.ks1||f.ksDa)&&!f.aurelBoss&&!f.final?4:0}
const ksKarte=n=>n===3?'dorf':'feld';
const ksSiegel=()=>!!S.seal;

/* ---------- Aussehen ---------- */
// Jaro trägt Kaels Frisur. Ist Kaela die Heldin, hat er sich dafür die Haare gefärbt und einen Zopf gebunden.
{const jaro={skin:'#e6b48c',a:{t:'tunic',c:'#3a5ab0',trim:'#d8b040'},cape:'#3a5296',legs:'#5a5e78',boots:'#4a3020'};
Object.assign(LK,{
  ksjaro:{...jaro,hair:'#e8c04a',hs:'back',w:{t:'schwert',c:'#b08450'}},
  ksjarok:{...jaro,hair:'#d87c34',hs:'long',w:{t:'sense',c:'#b08450'}},
  ksmette:{hair:'#4a3228',hs:'long',fem:1,skin:'#f0ccac',a:{t:'tunic',c:'#4a6a9a',trim:'#d8b040'},legs:'#4a4650',w:{t:'stock',c:'#9a7448'}},
  ksbenno:{hair:'#a8643a',hs:'short',skin:'#f4d0b0',a:{t:'tunic',c:'#5a74a4',trim:'#d8b040'},h:{t:'helm',c:'#9a9ca8'},legs:'#5a5040',w:{t:'schwert',c:'#b08450'}},
  kstheo:{hair:'#6a5a4a',hs:'short',beard:'#6a5a4a',skin:'#d0a07a',a:{t:'tunic',c:'#7a5a3e',trim:'#b89058'},h:{t:'hut',c:'#4a4438'},legs:'#40382e'},
  kselse:{hair:'#d8d4d0',hs:'long',fem:1,skin:'#e4bea0',a:{t:'robe',c:'#6a5a78',trim:'#d8ccb8'}}});
Object.assign(NF,{
  ksjaro:{f:'seite',auge:'klar',iris:'#5a7ab0',schal:'#c8342c'},ksjarok:{f:'pferd',auge:'klar',iris:'#5a7ab0',schal:'#c8342c'},
  ksmette:{f:'zoepfe',auge:'schmal',iris:'#5a7a5a',freck:1},ksbenno:{f:'wirr',auge:'rund',iris:'#6a5030',freck:1},
  kstheo:{f:'kurz',bart:'backen',auge:'rund',iris:'#5a6a4a',alt:1,hut:'schlapp',schal:'#a84a3a'},kselse:{f:'dutt',auge:'weich',iris:'#6a7a8a',alt:2,hut:'kopftuch',punkt:'#c8b0b8',schuerze:'#ece4d8'}})}
for(const k of['ksjaro','ksjarok','ksmette','ksbenno','kstheo','kselse']){if(NF[k].hut&&!NF_HUT[NF[k].hut])NF[k].hut='filz';nfAnmelden(k)}
// Die Sonnen aus Blech, mit der Schere geschnitten: auf der Karte, im Kampf und im Porträt
for(const k of['ksjaro','ksjarok','ksmette','ksbenno']){
  const H=HELD.haar[k],leib=H.leib,K=HE_KARTE[k],mehr=K.mehr,B='#c8ccd6',D='#6a6e80',W='#ffffff';
  H.leib=(M,c)=>{if(leib)leib(M,c);M.k(9.6,15.6,1.7,1.7,heRamp(B,'#2a2c40',W),{rand:1,h:.62});for(const[x,y]of[[9,13],[7,15],[12,15],[9,18],[7,13],[11,13],[7,17],[11,17]])M.p(x,y,B);M.p(9,15,W)};
  K.mehr=(M,o,art)=>{if(mehr)mehr(M,o,art);if(art==='rücken')return;const x=art==='seite'?5:7;M.p(x-1,15,D,3,3);M.p(x,14,B);M.p(x,18,B);M.p(x-1,16,B,3,1);M.p(x,15,B,1,3);M.p(x,16,W)};
  A_EXTRA[k]={kleid(M){const x=M.x,a=334,b=556,z=12;x.beginPath();
    for(let i=0;i<z*2;i++){const r=(i&1?25:42)+(i*7%5)-2,w=i*Math.PI/z-.06;x[i?'lineTo':'moveTo'](a+Math.cos(w)*r,b+Math.sin(w)*r)}x.closePath();
    x.fillStyle=M.lin(a-40,b-40,a+40,b+40,[[0,'#f4f6fa'],[.45,'#b4b8c6'],[1,'#747890']]);x.fill();x.lineWidth=4;x.lineJoin='round';x.strokeStyle=M.INK;x.stroke();
    x.beginPath();x.arc(a,b,15,0,7);x.lineWidth=2.5;x.strokeStyle='#8a8ea4';x.stroke()}};
}
const ksJaro=()=>S&&S.fem?'ksjarok':'ksjaro';
Object.defineProperty(PORT,'Jaro',{get:ksJaro,enumerable:true,configurable:true});
Object.assign(PORT,{Mette:'ksmette',Benno:'ksbenno','Kesselflicker Theo':'kstheo',Else:'kselse'});

/* ---------- Andenken ---------- */
Object.assign(EQ,{
  ksbenno:{n:'Bennos Blechsonne',s:'r',who:FQ_ALLE,def:5,mag:2},
  ksjaro:{n:'Jaros Blechsonne',s:'r',who:FQ_ALLE,atk:6,spd:1}});
RZ_NO.add('ksbenno');RZ_NO.add('ksjaro');
const ksSonne=async k=>{if(!S.flags['ksS_'+k]){S.flags['ksS_'+k]=1;await gainGear(k,'Erhalten')}};

/* ---------- Gegner: Kael wehrt nur ab ---------- */
{const e=(n,look,o)=>({human:1,lvS:1,noEsc:1,ks:1,n,tn:n,look,wk:['natur'],xp:0,g:0,...o});
Object.assign(EN,{
  ksjaro:e('Jaro','ksjaro',{hp:300,atk:17,def:8,mag:2,spd:14,lines:['Steh gerade!','Das hast du uns gezeigt!','Ich kann das genau wie du!']}),
  ksmette:e('Mette','ksmette',{hp:260,atk:12,def:7,mag:6,spd:11,lines:['Seite drei.','Das steht so im Heft!','Ich habe alles aufgeschrieben.']}),
  ksbenno:e('Benno','ksbenno',{hp:280,atk:11,def:9,mag:2,spd:6,lines:['Mein Helm rutscht.','Entschuldigung!','Muss ich fest zuhauen?']})});
Object.defineProperty(EN.ksjaro,'look',{get:ksJaro,enumerable:true,configurable:true})}
Object.assign(LORE,{
  ksjaro:['Jaro, Sohn eines Fuhrmanns. Er macht Kael alles nach, sogar die Frisur.','Jaro. Er hat Kael genau zugesehen. Das ist das Schlimme daran.'],
  ksmette:['Mette, Tochter eines Schreibers. Sie führt ein Heft über Kaels Taten.','Mette hat alles aufgeschrieben, was Kael getan hat. Nichts davon war falsch abgeschrieben.'],
  ksbenno:['Benno, ein Müllerjunge. Sein Helm ist zu groß.','Benno hat als Erster gezweifelt. Er hat es nur zu leise gesagt.']});

/* ---------- Texte ---------- */
const ksHat=id=>()=>has(id),ksW=n=>()=>S.flags.ks1===n,ksAlt=()=>!!S.flags.ks1,ksFremd=()=>!S.flags.ks1;
szNeu({
 /* 1 · Blechsonnen */
 ks1a:[['','Drei junge Leute stehen am Wegrand, die linke Hand am Gürtel, das Kinn nach oben. Genau so steht Kael auch immer.','Three young people are standing by the road, left hand on the belt, chin up. It is exactly how Kael always stands.'],
  ['Jaro','{Er|Sie} ist es! Steht gerade! Nein, nicht so gerade. So wie {er|sie}!','It’s {him|her}! Stand up straight! No, not that straight. Like {him|her}!'],
  ['Benno','Mein Helm rutscht.','My helmet’s slipping.'],
  ['Jaro','Ich bin Jaro. Das sind Mette und Benno. Wir sind deine Schüler!','I’m Jaro. This is Mette, and that’s Benno. We’re your pupils!'],
  ['K','Ich habe keine Schüler.','I don’t have any pupils.'],
  ['Jaro','Das macht nichts. Wir haben schon angefangen.','That’s all right. We’ve already started.'],
  ['','Auf der Brust tragen sie Sonnen, aus Blech geschnitten. Auf der von Benno steht noch „Schmalz“.','On their chests they wear suns cut out of tin. Benno’s still says “Lard”.'],
  ['Brann','Die haben sogar deine Frisur, {Kleiner|Kleine}.','They’ve even got your hair, kid.',ksHat('brann')],
  ['Mette','Ich schreibe alles auf, was du tust. Damit wir nichts falsch machen.','I write down everything you do. So we don’t get anything wrong.'],
  ['Mette','Eine Frage habe ich noch. Woran erkennt man einen Schatten?','I have just one more question. How can you tell if someone is a shadow?']],
 ks1n:[['','Mette leckt den Stift an und schreibt.','Mette licks her pencil and writes.'],
  ['Jaro','Und wenn er einen hat?','And if he has one?'],['K','Dann... merkt ihn euch.','Then... remember it.'],['Benno','Das kann ich. Namen kann ich mir gut merken.','I can do that. I’m good with names.']],
 ks1z:[['','Mette leckt den Stift an und schreibt.','Mette licks her pencil and writes.'],
  ['Jaro','Das ist gut. Das ist richtig gut!','That’s good. That’s really good!'],['Benno','Und wenn ich immer zweifle?','What if I always have doubts?'],['Jaro','Dann hast du viel zu tun.','Then you’ve got a lot of work ahead of you.']],
 ks1s:[['Mette','Wir haben aber kein Siegel.','But we don’t have a seal.'],['K','Dann schaut mir zu.','Then watch me.'],['Mette','Das tun wir. Die ganze Zeit.','We do. All the time.']],
 ks1e:[['','Mette reißt ein paar Seiten heraus und drückt sie Kael in die Hand. „Eine Abschrift. Falls du mal vergisst, was du tust.“','Mette tears out a few pages and presses them into Kael’s hand. “A copy. In case you ever forget what you do.”'],
  ['','Als Kael weitergeht, klingen hinter {ihm|ihr} sechs Stiefel. Sie machen alle denselben Schritt.','As Kael walks on, six boots ring out behind {him|her}. They are all in step.'],
  ['K','Das Licht hat mir Hilfe geschickt.','The Light has sent me help.']],

 /* 2 · Die Übung */
 ks2m:[['','Am Weg steht ein Karren voller Töpfe. Daneben sitzt ein Schatten und kaut.','A cart full of pots stands by the road. A shadow is sitting next to it, chewing.'],
  ['Jaro','Wir üben! Wir haben jemanden angehalten, genau wie du es machst.','We’re practicing! We stopped someone, just the way you do.'],
  ['','Benno kniet im Dreck und hält ein Rad fest. Jaro hämmert. Meistens trifft er.','Benno is kneeling in the dirt, holding a wheel in place. Jaro is hammering. Most of the time he hits it.'],
  ['Mette','Er heißt Theo. Wir haben gefragt.','His name is Theo. We asked.'],
  ['Kesselflicker Theo','Zweimal sogar. Dann gab es Brot.','Twice, even. Then there was bread.'],
  ['K','Ihr habt euer Brot einem Schatten gegeben?','You gave your bread to a shadow?'],
  ['Benno','Er sieht gar nicht aus wie einer.','He doesn’t look like one at all.'],
  ['K','So täuschen sie euch.','That’s how they fool you.'],['Benno','Mit einem kaputten Rad?','With a broken wheel?']],
 ks2m1:[['K','Gut gemacht. Ihr seid zu weich. Aber gut gemacht.','Well done. You’re too soft. But well done.'],
  ['Jaro','Habt ihr das gehört? GUT gemacht!','Did you hear that? WELL done!'],
  ['','Der Schatten zieht vor Kael den Hut. Kael zieht vor Schreck auch einen, den {er|sie} gar nicht aufhat.','The shadow tips its hat to Kael. Startled, Kael tips one back that {he|she} isn’t even wearing.']],
 ks2m2:[['K','Nächstes Mal seid ihr strenger. Das Licht verteilt kein Brot.','Next time, be stricter. The Light does not hand out bread.'],
  ['','Jaro nickt zu schnell. Mette streicht eine Zeile durch und schreibt eine neue. Benno hält immer noch das Rad fest.','Jaro nods too quickly. Mette crosses out a line and writes a new one. Benno is still holding the wheel.']],
 ks2h:[['','Am Weg steht ein Karren voller Töpfe. Daneben liegen ein Hut und ein Paar Stiefel. Sonst ist niemand da.','A cart full of pots stands by the road. A hat and a pair of boots lie beside it. No one else is there.'],
  ['Jaro','Ein Schatten weniger! Wir haben ihn angehalten, genau wie du es machst.','One less shadow! We stopped him, just the way you do.'],
  ['K','Wo ist er?','Where is he?'],['Jaro','Weggelaufen. Ohne Karren.','Ran off. Without the cart.'],
  ['Mette','Er hat gezittert. Da haben wir gezweifelt. Also war er einer.','He was shaking. That made us doubt him. So he was one.'],
  ['Benno','Er hat gesagt, er heißt Theo.','He said his name was Theo.'],
  ['','Kael sieht die drei an. {Ihm|Ihr} wird warm ums Herz.','Kael looks at the three of them. It warms {his|her} heart.']],
 ks2h1:[['Jaro','Zurück? Aber du hättest doch auch...','Back? But you would have done the same...'],
  ['K','Was will ein Ritter mit Töpfen?','What does a knight want with pots?'],
  ['','Das ist nicht der richtige Grund. Benno greift trotzdem sofort nach der Deichsel.','It isn’t the right reason. Benno reaches for the shaft at once all the same.']],
 ks2h2:[['K','Ihr habt ein gutes Auge. Alle drei.','You have a good eye. All three of you.'],
  ['','Jaro wird rot bis unter die Haare. Benno stellt sich neben die Stiefel. Sie sind kleiner als seine.','Jaro blushes to the roots of his hair. Benno goes and stands next to the boots. They are smaller than his own.'],
  ['K','Bald braucht das Licht mich gar nicht mehr.','Soon the Light won’t need me at all.'],
  ['Lyra','Das ist kein Lob, Kael. Hör dir doch zu.','That isn’t praise, Kael. Listen to yourself.',ksHat('lyra')]],
 ks2g:[['','Jaro zieht einen Karren voller Töpfe nach links. Benno zieht ihn nach rechts. Obendrauf sitzt ein Schatten und hält sich fest.','Jaro is pulling a cart full of pots to the left. Benno is pulling it to the right. A shadow is sitting on top, holding on tight.'],
  ['Jaro','Kael hätte ihn verjagt!','Kael would have chased him off!'],['Benno','Kael hätte ihm geholfen!','Kael would have helped him!'],
  ['Mette','Im Heft steht beides. Ich habe zweimal nachgesehen.','The notebook says both. I checked twice.'],
  ['Kesselflicker Theo','Ich hätte auch einen Vorschlag.','I have a suggestion, too.'],
  ['','Alle drei sehen Kael an.','All three of them look at Kael.']],
 ks2g1:[['K','Lasst ihn fahren.','Let him go on his way.'],['Benno','Siehst du!','See!'],['Kesselflicker Theo','Das war mein Vorschlag.','That was my suggestion.']],
 ks2g2:[['K','Nehmt ihm den Karren ab.','Take his cart.'],
  ['','Der Schatten steigt ab. Er nimmt nur den kleinsten Topf mit. Benno hilft ihm herunter und sieht Kael dabei nicht an.','The shadow climbs down. It takes only the smallest pot. Benno helps it and doesn’t look at Kael.']],

 /* 3 · Der Fund */
 ks3m:[['','Die drei stehen vor einer Scheune, Schulter an Schulter. Dahinter gackert es. Dann macht jemand „Pst!“','The three of them are standing in front of a barn, shoulder to shoulder. Something clucks inside. Then someone goes “Shh!”'],
  ['Jaro','Da ist niemand drin!','There’s nobody in there!'],['K','Ich habe gar nicht gefragt.','I didn’t ask.'],['Jaro','Ach so.','Oh.'],
  ['Benno','Und schon gar keine alte Frau.','And definitely not an old woman.'],['Mette','Benno.','Benno.'],
  ['K','Warum gackert es dann?','Then what’s that clucking?'],['Jaro','Das bin ich. Gack.','That’s me. Cluck.']],
 ks3m1:[['K','Dann haltet gut Wache. Vor niemandem.','Then stand guard. Over nobody.'],
  ['','Kael geht weiter und versteht nicht, warum {er|sie} nicht nachgesehen hat.','Kael walks on and doesn’t understand why {he|she} didn’t take a look.'],
  ['','Unter dem Tor schiebt eine Hand drei Eier durch. Sie ist alt und voller Mehl.','A hand pushes three eggs out under the door. It is old and dusted with flour.']],
 ks3m2:[['','Im Stroh sitzt ein Schatten mit einem Huhn auf dem Schoß.','A shadow is sitting in the straw with a chicken in its lap.'],
  ['Else','Ich bin nur wegen der Hühner zurückgekommen. Die neuen Leute füttern sie falsch.','I only came back for the chickens. The new people are feeding them wrong.'],
  ['Benno','Sie heißt Else. Wir haben gefragt.','Her name is Else. We asked.'],['K','Tretet beiseite.','Step aside.'],
  ['','Keiner der drei tritt beiseite. Sie stehen da wie Kael, dreimal nebeneinander.','None of them steps aside. They stand there like Kael, three times in a row.'],
  ['','Am Abend führen zwei Ordensritter Else fort. Das Huhn läuft ihr bis zum Dorfrand nach.','That evening, two knights of the Order lead Else away. The chicken follows her to the edge of the village.']],
 ks3h:[['','Die drei stehen vor einer Scheune. Quer über dem Tor liegt ein Balken.','The three of them are standing in front of a barn. A beam has been laid across the door.'],
  ['Jaro','Kael! Wir haben einen gefangen! Ganz allein!','Kael! We caught one! All by ourselves!'],
  ['Mette','Tür verriegelt um sechs. Orden gerufen um halb sieben.','Door barred at six. Order sent for at half past.'],
  ['Benno','Sie hat uns Eier angeboten.','She offered us eggs.'],
  ['Else','Ich bin nur wegen der Hühner zurückgekommen. Die neuen Leute füttern sie falsch.','I only came back for the chickens. The new people are feeding them wrong.'],
  ['Jaro','Das sagen sie alle. Oder?','That’s what they all say. Right?']],
 ks3h1:[['','Kael hebt den Balken herunter und sieht lange hinein.','Kael lifts off the beam and looks inside for a long time.'],
  ['K','Da drin ist nur ein Huhn.','There’s only a chicken in there.'],['Jaro','Aber da sitzt doch...','But there’s a...'],['K','Ein Huhn, Jaro.','A chicken, Jaro.'],
  ['','Else geht an ihnen vorbei in Richtung Wald, ein Huhn unter dem Arm. Benno atmet aus.','Else walks past them toward the forest, a chicken under her arm. Benno breathes out.'],
  ['','Mette schreibt: „Manchmal ist es ein Huhn.“','Mette writes: “Sometimes it’s a chicken.”']],
 ks3h2:[['','Zwei Ordensritter holen Else ab. Sie fragt, wer jetzt die Hühner füttert. Niemand antwortet.','Two knights of the Order come for Else. She asks who will feed the chickens now. Nobody answers.'],
  ['K','Gut gemacht. Ihr braucht gar kein Siegel.','Well done. You don’t even need a seal.'],['Jaro','Nein. Wir haben ja dich.','No. We have you.'],
  ['','Er nimmt seine Blechsonne ab und drückt sie Kael in die Hand. Er hat sich längst eine größere gemacht.','He takes off his tin sun and presses it into Kael’s hand. He has long since made himself a bigger one.']],
 ks3g:[['','Die drei stehen vor einer Scheune und reden alle gleichzeitig.','The three of them are standing in front of a barn, all talking at once.'],
  ['Jaro','Ich habe den Orden gerufen!','I sent for the Order!'],['Benno','Ich habe hinten die Tür aufgemacht!','I opened the back door!'],
  ['Mette','Und ich weiß nicht, was ich aufschreiben soll.','And I don’t know what to write down.'],
  ['','Zwischen den beiden Türen steht ein Schatten mit einem Huhn unter dem Arm.','A shadow is standing between the two doors with a chicken under its arm.'],
  ['Else','Könnte mir jemand sagen, ob ich jetzt gehen darf?','Could somebody tell me whether I’m allowed to go now?']],
 ks3g1:[['','Else geht. Das Huhn sieht Kael über ihre Schulter hinweg an, bis beide im Wald verschwinden.','Else leaves. The chicken stares at Kael over her shoulder until they both disappear into the forest.'],
  ['K','Es war nur ein Huhn.','It was only a chicken.'],['','Mette schreibt es auf, Wort für Wort.','Mette writes it down, word for word.']],
 ks3g2:[['','Else bleibt stehen. Sie ist es gewohnt. Der Orden braucht nicht lange.','Else stops. She is used to it. The Order doesn’t take long.'],
  ['Jaro','Ich hatte recht!','I was right!'],['','Benno setzt seinen Helm ab und hält ihn den ganzen Heimweg in den Händen.','Benno takes off his helmet and carries it in his hands all the way home.']],
 ks3b:[['Benno','Hier. Für dich. Ich mache mir eine neue, das Schmalz ist sowieso alle.','Here. For you. I’ll make myself a new one, we’re out of lard anyway.']],

 /* 4 · Ohne Siegel */
 ks4fremd:[['Jaro','Du kennst uns nicht. Aber wir kennen dich. Wir sind Jaro, Mette und Benno. Wir haben dir von Anfang an zugesehen.','You don’t know us. But we know you. We’re Jaro, Mette and Benno. We’ve been watching you from the very beginning.']],
 ks4m:[['','Auf dem Grenzweg kommt Kael ein kleiner Zug entgegen, Leute mit Bündeln und eine Ziege. Vorn gehen drei mit Sonnen aus Blech.','A small procession is coming toward Kael on the Border Road, people with bundles and a goat. Three with tin suns are walking in front.'],
  ['Jaro','Keine Angst, Leute! Das ist Kael! Von {ihm|ihr} haben wir das alles!','Don’t be afraid, everyone! It’s Kael! We learned all of this from {him|her}!']],
 ks4m2:[['Mette','Der Orden sucht dich. Also gehst du in der Mitte. Das machen wir immer so.','The Order is looking for you. So you walk in the middle. That’s how we always do it.'],
  ['','Kael geht zwischen einer Großmutter und der Ziege. Zum ersten Mal sieht {er|sie} die Gesichter der Leute auf diesem Weg.','Kael walks between a grandmother and the goat. For the first time, {he|she} sees the faces of the people on this road.'],
  ['Kesselflicker Theo','Setzt Euch auf den Karren! Das Rad hält immer noch.','Hop on the cart! The wheel’s still holding.',()=>S.flags.ks2===1],
  ['Else','Haltet mal kurz das Huhn.','Hold the chicken for a moment, would you?',()=>S.flags.ks3===1],
  ['K','Wer hat euch das beigebracht?','Who taught you to do this?'],['Benno','Du.','You did.'],
  ['K','Ich habe sie für Schatten gehalten. Jeden von ihnen. Die ganze Zeit.','I thought they were shadows. Every one of them. The whole time.'],
  ['','Mette hört auf zu schreiben.','Mette stops writing.'],
  ['Mette','Und trotzdem hast du sie gehen lassen?','And you let them go anyway?'],['K','Manchmal. Nicht oft genug.','Sometimes. Not often enough.'],
  ['Jaro','Dann machen wir den Rest.','Then we’ll do the rest.']],
 ks4h:[['','Drei junge Leute stehen quer über dem Weg. Hinter ihnen sitzen Menschen im Gras, mit einem Seil aneinandergebunden.','Three young people are blocking the road. Behind them, people are sitting in the grass, tied together with a rope.'],
  ['Jaro','Halt! ...Oh. Du bist es! Wo ist dein Siegel?','Halt! ...Oh. It’s you! Where’s your seal?']],
 ks4h2:[['K','Ich habe es abgelegt. Lasst die Leute frei.','I took it off. Let these people go.'],['Jaro','Das sind Schatten.','They’re shadows.'],['K','Das sind Menschen!','They’re people!'],
  ['Benno','Das wissen wir. Wir haben doch kein Siegel. Du hast gesagt, es sind trotzdem Schatten.','We know that. We don’t have a seal, remember? You said they were shadows anyway.'],
  ['','Kael macht den Mund auf. Es kommt nichts heraus.','Kael opens {his|her} mouth. Nothing comes out.'],
  ['Mette','„Wenn du zweifelst, ist es einer.“ Seite drei.','“When in doubt, they’re a shadow.” Page three.',ksW(2)],
  ['Mette','„Das Siegel irrt sich nicht.“ Seite drei.','“The seal is never wrong.” Page three.',()=>S.flags.ks1!==2],
  ['Jaro','Du bist auf sie hereingefallen. Keine Angst. Wir holen dich zurück!','You fell for their tricks. Don’t worry. We’ll bring you back!']],
 ks4g:[['','Jaro steht allein auf dem Weg. Hinter ihm sitzen Menschen im Gras, und Benno und Mette knoten gerade ihr Seil auf.','Jaro is standing alone in the road. Behind him, people are sitting in the grass, and Benno and Mette are busy untying their rope.'],
  ['Jaro','Hört auf damit! Kael! Sag ihnen, dass sie aufhören sollen!','Stop that! Kael! Tell them to stop!']],
 ks4g2:[['K','Lass die Leute gehen, Jaro. Das sind Menschen.','Let them go, Jaro. They’re people.'],['Benno','Das wissen wir. Wir haben doch kein Siegel.','We know that. We don’t have a seal, remember?'],
  ['Jaro','Ihr habt alle vergessen, was Kael uns gezeigt hat!','You’ve all forgotten what Kael showed us!'],['K','Was habe ich euch denn gezeigt?','What did I show you?'],
  ['Mette','Beides. Das ist ja das Schlimme.','Both. That’s the awful part.'],['Jaro','Dann hole ich eben den richtigen Kael zurück!','Then I’ll just have to bring the real Kael back!']],
 ks4k:[['','Jaros {Holzschwert|Holzsense} zerbricht an Kaels Rüstung. Er hält nur noch den Griff in der Hand.','Jaro’s wooden {sword|scythe} breaks against Kael’s armor. All he has left is the handle.'],
  ['Jaro','Warum schlägst du nicht zurück? Du schlägst doch sonst immer zurück!','Why don’t you hit back? You always hit back!']],
 ks4w:[['K','Ich habe Menschen gejagt. Das Siegel hat mir Schatten gezeigt, und ich habe nie nachgefragt.','I hunted people. The seal showed me shadows, and I never asked any questions.'],
  ['K','Ihr habt gesehen, wer sie sind. Und ihr habt es trotzdem getan, weil ich es euch vorgemacht habe.','You saw who they were. And you did it anyway, because I showed you how.'],
  ['Mette','Dann ist das ganze Heft falsch.','Then the whole notebook is wrong.'],['K','Nein. Es stimmt alles. Behalt es.','No. Every word of it is true. Keep it.'],
  ['','Benno kniet sich ins Gras und macht die letzten Knoten auf. Er sagt jedem, wie er heißt, und fragt nach dem Namen.','Benno kneels in the grass and undoes the last knots. He tells everyone his name and asks them for theirs.']],
 ks4w2:[['Jaro','Einmal hast du etwas anderes gesagt. Ich habe gedacht, du hast dich versprochen.','You said something different once. I thought you’d misspoken.'],
  ['K','Das war das einzige Mal, dass ihr auf mich hören solltet.','That was the one time you should have listened to me.'],
  ['','Jaro sieht seine Blechsonne an. Dann biegt er sie zusammen, bis sie nur noch Blech ist.','Jaro looks at his tin sun. Then he bends it until it is nothing but tin.']],
 ks4w3:[['Jaro','Nein. Ich war gut darin. Du warst stolz auf mich!','No. I was good at it. You were proud of me!'],
  ['K','Ja. Das war ich.','Yes. I was.'],
  ['','Jaro geht davon, in Richtung Aurenhall. Er geht genau wie Kael.','Jaro walks away toward Aurenhall. He walks exactly like Kael.'],
  ['Mette','Ich lasse ihm eine Seite frei.','I’ll leave a page blank for him.']],
 ks4b:[['Jaro','Seht ihr? So redet {er|sie} richtig.','See? That’s how {he|she} really talks.'],
  ['','Sie gehen, alle drei im gleichen Schritt. Nicht nach Hause. Nach Aurenhall.','They leave, all three of them in step. Not home. To Aurenhall.'],
  ['','Benno dreht sich einmal um. Im Gras liegt das Seil, sauber aufgerollt. Jemand hat die Knoten schon vorher gelockert.','Benno looks back once. The rope is lying in the grass, neatly coiled. Someone had already loosened the knots.']],
 ks4bg:[['Jaro','Seht ihr? So redet {er|sie} richtig!','See? That’s how {he|she} really talks!'],
  ['','Jaro marschiert los, nach Aurenhall. Mette und Benno gehen in die andere Richtung, mit den Leuten. Keiner von ihnen sieht Kael noch einmal an.','Jaro marches off to Aurenhall. Mette and Benno go the other way, with the people. None of them looks at Kael again.']]
});
wrEN({'Kesselflicker Theo':'Tinker Theo'});

/* ---------- Der Kampf: drei Runden lang nur abwehren ---------- */
let KS_K=null;// {ruhig: Set der Gegner, die nicht mehr zuschlagen}
const KS_REDE={
 ksbenno:['Kael: »Benno. Du hast sie nach ihrem Namen gefragt, oder?«','Benno lässt sein Holzschwert sinken.'],
 ksmette:['Kael: »Mette. Schreib auf, was du siehst. Nicht, was ich sage.«','Mette lässt ihren Stock sinken.'],
 ksjaro:['Kael: »Jaro. Du musst nicht so sein wie ich.«','Jaro zögert.']};
const KS_SPRUCH={
 ksjaro:['Jaro: »Ein Ritter sieht nicht weg! Das habe ich von dir!«','Jaro: »Steh gerade! So hast du es gemacht!«','Jaro: »Du warst doch der Beste von allen!«'],
 ksmette:['Mette: »Ich habe alles aufgeschrieben! Alles!«','Mette: »Es muss doch stimmen!«','Mette: »Sag, dass es stimmt!«'],
 ksbenno:['Benno: »Entschuldigung!«','Benno: »Ich will das gar nicht!«','Benno: »Tut es weh?«']};
wrEN({'Kael: »Benno. Du hast sie nach ihrem Namen gefragt, oder?«':'Kael: “Benno. You asked them for their names, didn’t you?”','Benno lässt sein Holzschwert sinken.':'Benno lowers his wooden sword.',
 'Kael: »Mette. Schreib auf, was du siehst. Nicht, was ich sage.«':'Kael: “Mette. Write down what you see. Not what I say.”','Mette lässt ihren Stock sinken.':'Mette lowers her staff.',
 'Kael: »Jaro. Du musst nicht so sein wie ich.«':'Kael: “Jaro. You don’t have to be like me.”','Jaro zögert.':'Jaro hesitates.',
 'Jaro: »Ein Ritter sieht nicht weg! Das habe ich von dir!«':'Jaro: “A knight doesn’t look away! I got that from you!”','Jaro: »Steh gerade! So hast du es gemacht!«':'Jaro: “Stand up straight! That’s how you did it!”','Jaro: »Du warst doch der Beste von allen!«':'Jaro: “You were the best of them all!”',
 'Mette: »Ich habe alles aufgeschrieben! Alles!«':'Mette: “I wrote it all down! All of it!”','Mette: »Es muss doch stimmen!«':'Mette: “It has to be true!”','Mette: »Sag, dass es stimmt!«':'Mette: “Say that it’s true!”',
 'Benno: »Entschuldigung!«':'Benno: “Sorry!”','Benno: »Ich will das gar nicht!«':'Benno: “I don’t even want to do this!”','Benno: »Tut es weh?«':'Benno: “Does it hurt?”',
 'Abwehren':'Block','Mit ihnen reden':'Talk to them','Kael zieht {sein Schwert|ihre Sense} nicht.':'Kael does not draw {his|her} {sword|scythe}.','Jaro hebt {das Holzschwert|die Holzsense}, genau wie Kael!':'Jaro raises his wooden {sword|scythe}, just like Kael!'});
async function ksKampf(ids){
  KS_K={ruhig:new Set()};
  try{await battle(ids,{safe:1,noFlee:1,noWa:1,music:'trauer',intro:'Jaro hebt {das Holzschwert|die Holzsense}, genau wie Kael!'})}finally{KS_K=null}
}
// Kael entscheidet für alle: Die Gefährten halten nur die Schilde hoch
async function ksBefehl(m){
  if(m!==alivePa()[0])return{type:'def'};
  if(B.runde===1&&!KS_K.t){KS_K.t=1;await bmsg('Kael zieht {sein Schwert|ihre Sense} nicht.',1300)}
  const r=await menu([{l:'Abwehren'},{l:'Mit ihnen reden'}],{cls:'cmd',title:m.n,cancel:false});
  if(r===1){const e=['ksbenno','ksmette','ksjaro'].map(i=>B.en.find(x=>x.id===i)).find(e=>e&&!KS_K.ruhig.has(e));
    if(e){await bmsg(KS_REDE[e.id][0],1700);await bmsg(KS_REDE[e.id][1],1200);
      // Jaro hört nur zu, wenn Kael vor ihm schon einmal Milde gezeigt hat. Sonst zögert er nur einen Schlag lang.
      KS_K.ruhig.add(e);if(e.id==='ksjaro'&&!ksMild())KS_K.nur=B.runde}}
  return{type:'def'}}
{const alt=chooseCmd;chooseCmd=function(m){return KS_K?ksBefehl(m):alt(m)}}
{const alt=autoCmd;autoCmd=function(m){return KS_K?{type:'def'}:alt(m)}}
{const alt=konter;konter=async function(e){if(!KS_K)return alt(e)}}
{const alt=enemyTurn;enemyTurn=async function(e){
  if(!KS_K||!e.d.ks)return alt(e);
  if(KS_K.ruhig.has(e)&&!(e.id==='ksjaro'&&KS_K.nur&&B.runde>KS_K.nur))return;
  await bmsg(KS_SPRUCH[e.id][(B.runde-1)%3],1300);const al=alivePa();if(al.length)await angriffE(e,al[0])}}
{const alt=roundEnd;roundEnd=async function(){const r=await alt();return!r&&KS_K&&B&&B.runde>=3?'ks':r}}

/* ---------- Die Begegnungen ---------- */
const ksGib=o=>{for(const k in o)S.items[k]=(S.items[k]||0)+o[k];sfx('ok');toast(Object.keys(o).map(k=>`${gT(IT[k].n)} ×${o[k]}`).join(' · '))};
let KS_LAGE=null;// Während einer Szene bleibt stehen, wer beim Beginn da war
const KS_SCHATTEN=['Kesselflicker Theo','Else'];
async function ksReden(){
  const n=ksDran();if(!n||KS_LAGE)return;const weg=ksWeg();KS_LAGE={n,weg};
  const neu=S.seal?KS_SCHATTEN.filter(x=>!SHADOW_NAMES.has(x)):[];for(const x of neu)SHADOW_NAMES.add(x);
  try{
    await[ks1Szene,ks2Szene,ks3Szene,ks4Szene][n-1](weg);
    S.ksB=S.bw||0;await fadeTo(1,350);KS_LAGE=null;save();await fadeTo(0,350);
    if(n===1)toast('Mettes Heft liegt jetzt bei den Erinnerungen.');else toast('Mettes Heft hat eine neue Seite.')
  }finally{KS_LAGE=null;for(const x of neu)SHADOW_NAMES.delete(x)}
}
async function ks1Szene(){
  await sz('ks1a');const r=await ask('Was antwortet Kael?',['„Frag ihn zuerst nach seinem Namen.“','„Wenn du zweifelst, ist es einer.“','„Das Siegel zeigt es mir.“']);
  const a=r===1?2:r===0?1:3;await sz({1:'ks1n',2:'ks1z',3:'ks1s'}[a]);await sz('ks1e');S.flags.ks1=a}
// Bei jeder Frage steht die milde Antwort zuerst
const KS_WAHL={
 2:{m:['„Gut gemacht.“','„Nächstes Mal seid ihr strenger.“'],h:['„Bringt ihm den Karren zurück.“','„Ihr habt ein gutes Auge.“'],g:['Benno recht geben','Jaro recht geben']},
 3:{m:['So tun, als wäre nichts','In der Scheune nachsehen'],h:['Die Tür öffnen','Auf den Orden warten'],g:['„Geh.“','„Bleib stehen.“']}};
async function ks2Szene(w){
  await sz('ks2'+w);const a=await ask('Die drei warten auf Kaels Urteil.',KS_WAHL[2][w])===1?2:1;await sz('ks2'+w+a);S.flags.ks2=a;
  if(a===1&&w!=='h')ksGib({trank:2})}
async function ks3Szene(w){
  await sz('ks3'+w);const a=await ask('Die drei sehen Kael an.',KS_WAHL[3][w])===1?2:1;await sz('ks3'+w+a);S.flags.ks3=a;
  if(w==='m'&&a===1){await sz('ks3b');await ksSonne('ksbenno')}
  if(w==='h'&&a===2)await ksSonne('ksjaro')}
async function ks4Szene(w){
  await sz('ks4'+w);if(!S.flags.ks1)await sz('ks4fremd');await sz('ks4'+w+'2');
  let e=1;
  if(w!=='m'){
    await ksKampf(w==='h'?['ksjaro','ksmette','ksbenno']:['ksjaro']);await sz('ks4k');
    if(await ask('Was sagt Kael?',['„Ich habe mich geirrt. Von Anfang an.“','„Geht nach Hause. Das ist ein Befehl.“'])===1){await sz(w==='h'?'ks4b':'ks4bg');e=4}
    else{await sz('ks4w');e=ksMild()?2:3;await sz(e===2?'ks4w2':'ks4w3')}
  }
  S.flags.ks4=e;S.flags.ks4w=w;
  if(e<4){if(!S.flags.ksS_ksbenno)await sz('ks3b');await ksSonne('ksbenno')}
  healAll();save()}

/* ---------- Auf der Karte ---------- */
ORT_BILD.kstiefel=(R,x,y)=>{R(x+1,y+13,14,2,'rgba(0,0,0,.25)');for(const a of[2,8]){R(x+a,y+5,5,9,'#1a1020');R(x+a+1,y+6,3,7,'#6a4a30');R(x+a+1,y+6,3,1,'#9a7048');R(x+a+2,y+11,4,3,'#1a1020');R(x+a+2,y+11,3,2,'#6a4a30')}
  R(x+2,y+2,12,3,'#1a1020');R(x+5,y-2,6,5,'#1a1020');R(x+3,y+3,10,1,'#5a5648');R(x+6,y-1,4,3,'#5a5648');R(x+6,y+1,4,1,'#8a3a30')};
// Karren voller Töpfe, zwei Felder breit
ORT_BILD.kskarren=(R,x,y)=>{R(x-1,y+13,36,3,'rgba(0,0,0,.28)');
  for(const[a,b,w,h,c]of[[3,-7,9,8,'#8a8c98'],[12,-10,10,11,'#b87040'],[21,-6,8,7,'#6c7080']]){R(x+a-1,y+b-1,w+2,h+2,'#1a1020');R(x+a,y+b,w,h,c);R(x+a,y+b,w,1,'#e8dcc8');R(x+a+1,y+b+2,1,h-3,'rgba(255,255,255,.3)')}
  R(x,y,32,9,'#1a1020');R(x+1,y+1,30,7,'#8a5c34');R(x+1,y+1,30,1,'#c08c54');R(x+1,y+4,30,1,'#6a4426');R(x+31,y+5,5,3,'#1a1020');R(x+31,y+6,4,1,'#8a5c34');
  for(const a of[3,20]){R(x+a+1,y+6,7,9,'#1a1020');R(x+a,y+7,9,7,'#1a1020');R(x+a+2,y+7,5,7,'#a07850');R(x+a+1,y+8,7,5,'#a07850');R(x+a+4,y+7,1,7,'#5a3a20');R(x+a+1,y+10,7,1,'#5a3a20')}};
// Menschen im Gras (hart, gemischt) und der Zug der Flüchtlinge (mild)
const KS_LEUTE=['fluechtling','trude','bauer'],KS_ZUG=['baeuerin','salt','bauer','fluechtling'];
function ksEnts(){
  const L=KS_LAGE,n=L?L.n:ksDran();if(!n||S.map!==ksKarte(n))return[];
  const w=L?L.weg:n===1?'m':ksWeg(),a=[],p=(id,x,y,o)=>a.push({id,x,y,...o,talk:ksReden}),
    trio=(...z)=>[ksJaro(),'ksmette','ksbenno'].forEach((look,i)=>p(['ksjaro','ksmette','ksbenno'][i],z[i][0],z[i][1],{look}));
  if(n===3){trio([4,14],[3,14],[2,14]);if(!L)p('kszeichen',4,14,{prop:'zbzeichen'});return a}
  trio([13,10],[14,11],[12,11]);if(!L)p('kszeichen',13,10,{prop:'zbzeichen'});
  if(n===2){p('kskarren',9,10,{prop:'kskarren',b:2});a.push({id:'kskarren1',x:10,y:10,spot:1,talk:ksReden});
    if(w==='h')p('ksstiefel',11,11,{prop:'kstiefel'});else p('kstheo',11,10,{look:'kstheo',shadow:!!S.seal})}
  if(n===4){const l=w==='m'?KS_ZUG:KS_LEUTE;l.forEach((look,i)=>LK[look]&&p('ksl'+i,8+i,11,{look}));
    if(w==='m'&&S.flags.ks2===1)p('kstheo',11,10,{look:'kstheo'});if(w==='m'&&S.flags.ks3===1)p('kselse',10,10,{look:'kselse'})}
  return a}
{const alt=ents;ents=function(){const a=alt();if(!S||!S.flags||S.tt||S.rb)return a;const k=ksEnts();if(!k.length)return a;
  const zu=new Set(k.map(e=>e.x+','+e.y));if(S.map==='feld')zu.add('12,9');// die Bank dort würde Benno einsperren
  return[...a.filter(e=>!(e.prop&&/^os_/.test(e.id)&&zu.has(e.x+','+e.y))),...k]}}
// Wer am Grenzweg an ihnen vorbeigeht, den haben sie gesehen
{const alt=onStep;onStep=async function(){
  if(S&&S.map==='feld'&&!S.flags.ksDa&&ksDran()===1)S.flags.ksDa=1;return alt()}}
{const alt=goalTeile;goalTeile=function(){const G=alt(),n=ksDran();
  if(n===1&&S.flags.ksDa)G.side.push(nz('ks','Am Grenzweg stehen drei junge Leute mit Sonnen aus Blech. Sie wollen mit dir reden.',{map:'feld',id:'ksjaro'}));
  else if(n===2)G.side.push(nz('ks','Jaro, Mette und Benno üben am Grenzweg. Sieh nach, was sie anstellen.',{map:'feld',id:'ksjaro'}));
  else if(n===3)G.side.push(nz('ks','Jaro, Mette und Benno haben in Weidenau etwas gefunden.',{map:'dorf',id:'ksjaro'}));
  else if(n===4)G.side.push(nz('ks','Auf dem Grenzweg sind die drei mit den Blechsonnen unterwegs. Sprich mit ihnen.',{map:'feld',id:'ksjaro'}));
  return G}}

/* ---------- Mettes Heft (bei den Erinnerungen, js/story.js) ---------- */
const ksHeftDa=()=>!!(S&&S.flags&&S.flags.ks1);
const KS_SEITE={
 1:{1:'Frag zuerst nach dem Namen.',2:'Wenn du zweifelst, ist es einer.',3:'Das Siegel irrt sich nicht. Wir haben keins. Also: zuschauen.'},
 2:{1:'Kesselflicker darf man fahren lassen.',2:'Kesselflicker brauchen keinen Karren.'},
 3:{1:'Manchmal ist es nur ein Huhn.',2:'Auch wer Hühner füttert, wird abgeholt.'}};
const KS_LETZTE={1:'Letzte Seite: {Er|Sie} wusste es nicht. Und manchmal hat {er|sie} es trotzdem richtig gemacht.',2:'Letzte Seite: Alles, was hier steht, stimmt. Frag beim nächsten Mal lieber selbst.',3:'Letzte Seite: Diese Seite ist für Jaro. Sie bleibt frei.',4:'Letzte Seite: Kael sagt, wir sollen nach Hause gehen. Kael meint das nicht so.'};
const KS_RAND={m:'Am Rand steht in Bennos Schrift: „Ich mag das Heft.“',h:'Am Rand steht in Jaros Schrift: „Wir werden besser!“',g:'Am Rand stehen zwei Schriften. Sie streiten sich. Darunter steht in einer dritten: „Hört auf, in mein Heft zu schreiben.“'};
async function ksHeft(){
  const Z=[];for(const k in KS_TAT){const t=ksTat(k);if(t)Z.push(KS_TAT[k][t>0?2:3][0])}
  for(const n of[1,2,3]){const x=KS_SEITE[n][S.flags['ks'+n]];if(x)Z.push(x)}
  const e=S.flags.ks4;
  await info(`<h3>${esc(gT('Mettes Heft'))}</h3><p><i>${esc(gT('Was Kael tut. Aufgeschrieben von Mette, damit wir nichts falsch machen.'))}</i></p>`+
    Z.map((t,i)=>`<p>${esc(gT('Regel'))} ${i+1}: ${esc(gT(t))}</p>`).join('')+`<p class="hint">${esc(gT(e?KS_LETZTE[e]:KS_RAND[ksWeg()]))}</p>`)}

/* ---------- Tagebuch und Abspann ---------- */
TB.push({k:'ksanfang',w:f=>f.ks1,n:'Meine Schüler',t:[
  'Drei junge Leute machen mir alles nach. Sie haben sogar meine Haltung geübt. Ich wusste gar nicht, dass ich eine habe. Sie ist sehr gut.',
  'Jaro, Mette und Benno sehen mir zu, bei allem. Ich ertappe mich dabei, dass ich vor ihnen anders sein will als sonst.',
  'Drei junge Leute haben von mir gelernt. Ich wollte nie wissen, was.'],r:'Sie hatten kein Siegel. Sie haben die ganze Zeit Menschen gesehen.'},
 {k:'ksende',w:f=>f.ks4,n:'Ohne Siegel',t:['','','Meine Schüler haben immer gesehen, wer vor ihnen steht. Ich nicht. Trotzdem haben sie auf mich gehört und nicht auf ihre Augen.']});
const KS_TAFEL={
 m:{n:'Drei Blechsonnen',ton:'morgen',bg:['huegel'],p:[['wegweiser',200]],f:[['J',70,'idle'],['ksmette',105,'idle'],['ksbenno',140,'victory']],t:['Am Grenzweg hängen drei Sonnen aus Blech an einem Zaun. Jaro, Mette und Benno brauchen sie nicht mehr. Wer dort vorbeikommt, wird nach seinem Namen gefragt und bekommt Brot.','Three tin suns hang from a fence on the Border Road. Jaro, Mette and Benno don’t need them anymore. Anyone who passes by is asked for their name and given bread.']},
 2:{n:'Drei Blechsonnen',ton:'morgen',bg:['huegel'],p:[['wegweiser',200]],f:[['J',70,'idle'],['ksmette',105,'idle'],['ksbenno',140,'idle']],t:['Jaro, Mette und Benno suchen die Leute, die sie fortgejagt haben. Theo hat seinen Karren zurück. Die Liste im Heft ist lang, und sie streichen nichts durch, bevor es erledigt ist.','Jaro, Mette and Benno are looking for the people they chased away. Theo has his cart back. The list in the notebook is long, and they cross nothing off until it is done.']},
 3:{n:'Eine freie Seite',ton:'abend',bg:['huegel'],p:[['wegweiser',200]],f:[['ksmette',90,'idle'],['ksbenno',130,'idle']],t:['Mette und Benno bringen Leute über den Grenzweg. Im Heft ist eine Seite frei geblieben, für Jaro. Benno fragt jeden, der aus Aurenhall kommt, nach ihm.','Mette and Benno guide people across the Border Road. One page in the notebook is still blank, for Jaro. Benno asks everyone who comes from Aurenhall about him.']},
 h:{n:'Gute Schüler',ton:'tag',p:[['burg',190]],f:[['J',70,'idle'],['ksmette',105,'idle'],['ksbenno',140,'idle']],t:['Drei neue Ritter knien vor dem Orden. Einer trägt Kaels Frisur. Man sagt, der Orden habe selten so gute Schüler gehabt.','Three new knights kneel before the Order. One of them wears his hair like Kael. They say the Order has rarely had such good pupils.']},
 h2:{n:'Gute Schüler',ton:'nacht',bg:['huegel'],p:[['wegweiser',200]],f:[['J',70,'idle'],['ksmette',105,'idle'],['ksbenno',140,'idle',1]],t:['Der Orden, zu dem die drei wollten, ist zerbrochen. Sie tragen ihre Blechsonnen weiter und halten nachts Leute an. Einen Befehl brauchen sie nicht. Sie haben ja das Heft.','The Order the three wanted to join is broken. They still wear their tin suns and stop people on the road at night. They don’t need orders. They have the notebook.']},
 g:{n:'Zwei Briefe',ton:'abend',bg:['huegel'],p:[['wegweiser',200]],f:[['ksmette',110,'idle']],t:['Jaro ging nach Aurenhall, Benno zu den Leuten im Wald. Mette schreibt beiden Briefe. In beiden steht dasselbe: „Komm nach Hause.“','Jaro went to Aurenhall, Benno to the people in the forest. Mette writes to both of them. Both letters say the same thing: “Come home.”']}
};
// Welche Tafel? ks4 entscheidet, sonst (Siegel behalten) die Richtung
function ksTafel(art){
  const f=S.flags;if(!f.ks1&&!f.ksDa)return null;
  const e=f.ks4,w=e===1?'m':e===2?2:e===3?3:e===4?f.ks4w==='g'?'g':'h':ksWeg();
  return KS_TAFEL[w==='h'&&!['licht','wahrheit','vergessen'].includes(art)?'h2':w]}
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art),x=S&&S.flags&&ksTafel(art);
  if(x&&T.length&&!T.some(t=>t.ks))T.splice(Math.max(1,T.length-1),0,{...x,ks:1,f:x.f.map(([l,...r])=>[l==='J'?ksJaro():l,...r]),t:x.t[0]});return T}}
for(const k in KS_TAFEL)wrEN({[KS_TAFEL[k].t[0]]:KS_TAFEL[k].t[1]});
for(const k in KS_TAT)for(const i of[2,3])wrEN({[KS_TAT[k][i][0]]:KS_TAT[k][i][1]});
wrEN({
 'Drei Blechsonnen':'Three Tin Suns','Eine freie Seite':'A Blank Page','Gute Schüler':'Good Pupils','Zwei Briefe':'Two Letters','Bennos Blechsonne':'Benno’s Tin Sun','Jaros Blechsonne':'Jaro’s Tin Sun',
 'Was antwortet Kael?':'What does Kael answer?','„Frag ihn zuerst nach seinem Namen.“':'“Ask for their name first.”','„Wenn du zweifelst, ist es einer.“':'“When in doubt, they’re a shadow.”','„Das Siegel zeigt es mir.“':'“The seal shows me.”',
 'Die drei warten auf Kaels Urteil.':'The three await Kael’s verdict.','Die drei sehen Kael an.':'The three of them look at Kael.','Was sagt Kael?':'What does Kael say?',
 '„Gut gemacht.“':'“Well done.”','„Nächstes Mal seid ihr strenger.“':'“Be stricter next time.”','„Bringt ihm den Karren zurück.“':'“Take his cart back to him.”','„Ihr habt ein gutes Auge.“':'“You have a good eye.”','Benno recht geben':'Side with Benno','Jaro recht geben':'Side with Jaro',
 'So tun, als wäre nichts':'Act as if nothing’s wrong','In der Scheune nachsehen':'Look inside the barn','Die Tür öffnen':'Open the door','Auf den Orden warten':'Wait for the Order','„Geh.“':'“Go.”','„Bleib stehen.“':'“Stop right there.”',
 '„Ich habe mich geirrt. Von Anfang an.“':'“I was wrong. From the very beginning.”','„Geht nach Hause. Das ist ein Befehl.“':'“Go home. That’s an order.”',
 'Mettes Heft liegt jetzt bei den Erinnerungen.':'Mette’s notebook is now among your memories.','Mettes Heft hat eine neue Seite.':'Mette’s notebook has a new page.',
 'Am Grenzweg stehen drei junge Leute mit Sonnen aus Blech. Sie wollen mit dir reden.':'Three young people with tin suns are standing on the Border Road. They want to talk to you.',
 'Jaro, Mette und Benno üben am Grenzweg. Sieh nach, was sie anstellen.':'Jaro, Mette and Benno are practicing on the Border Road. Go and see what they’re up to.',
 'Jaro, Mette und Benno haben in Weidenau etwas gefunden.':'Jaro, Mette and Benno have found something in Weidenau.',
 'Auf dem Grenzweg sind die drei mit den Blechsonnen unterwegs. Sprich mit ihnen.':'The three with the tin suns are out on the Border Road. Talk to them.',
 'Mettes Heft':'Mette’s Notebook','Regel':'Rule','Was Kael tut. Aufgeschrieben von Mette, damit wir nichts falsch machen.':'What Kael does. Written down by Mette, so we don’t get anything wrong.',
 'Frag zuerst nach dem Namen.':'Ask for the name first.','Wenn du zweifelst, ist es einer.':'When in doubt, they’re a shadow.','Das Siegel irrt sich nicht. Wir haben keins. Also: zuschauen.':'The seal is never wrong. We don’t have one. So: watch closely.',
 'Kesselflicker darf man fahren lassen.':'You may let tinkers go on their way.','Kesselflicker brauchen keinen Karren.':'Tinkers don’t need a cart.','Manchmal ist es nur ein Huhn.':'Sometimes it’s only a chicken.','Auch wer Hühner füttert, wird abgeholt.':'People who feed chickens get taken away, too.',
 'Letzte Seite: {Er|Sie} wusste es nicht. Und manchmal hat {er|sie} es trotzdem richtig gemacht.':'Last page: {He|She} didn’t know. And sometimes {he|she} got it right anyway.','Letzte Seite: Alles, was hier steht, stimmt. Frag beim nächsten Mal lieber selbst.':'Last page: Everything written here is true. Next time, ask for yourself.',
 'Letzte Seite: Diese Seite ist für Jaro. Sie bleibt frei.':'Last page: This page is for Jaro. It stays blank.','Letzte Seite: Kael sagt, wir sollen nach Hause gehen. Kael meint das nicht so.':'Last page: Kael says we should go home. Kael doesn’t mean it.',
 'Am Rand steht in Bennos Schrift: „Ich mag das Heft.“':'In the margin, in Benno’s handwriting: “I like this notebook.”','Am Rand steht in Jaros Schrift: „Wir werden besser!“':'In the margin, in Jaro’s handwriting: “We’re getting better!”',
 'Am Rand stehen zwei Schriften. Sie streiten sich. Darunter steht in einer dritten: „Hört auf, in mein Heft zu schreiben.“':'Two sets of handwriting are arguing in the margin. Below them, in a third: “Stop writing in my notebook.”',
 'Meine Schüler':'My Pupils','Ohne Siegel':'Without the Seal',
 'Drei junge Leute machen mir alles nach. Sie haben sogar meine Haltung geübt. Ich wusste gar nicht, dass ich eine habe. Sie ist sehr gut.':'Three young people copy everything I do. They have even practiced my stance. I never knew I had one. It is a very good one.',
 'Jaro, Mette und Benno sehen mir zu, bei allem. Ich ertappe mich dabei, dass ich vor ihnen anders sein will als sonst.':'Jaro, Mette and Benno watch me, whatever I do. I catch myself wanting to be different when they are around.',
 'Drei junge Leute haben von mir gelernt. Ich wollte nie wissen, was.':'Three young people learned from me. I never wanted to know what.',
 'Sie hatten kein Siegel. Sie haben die ganze Zeit Menschen gesehen.':'They had no seal. They saw people the whole time.',
 'Meine Schüler haben immer gesehen, wer vor ihnen steht. Ich nicht. Trotzdem haben sie auf mich gehört und nicht auf ihre Augen.':'My pupils always saw who was standing in front of them. I did not. And yet they listened to me and not to their own eyes.'});
for(const k of['ksjaro','ksmette','ksbenno']){const en={
 ksjaro:['Jaro, a carter’s son. He copies everything Kael does, even the hair.','Jaro. He watched Kael very closely. That is the terrible part.','Stand up straight!','You showed us that!','I can do it just like you!'],
 ksmette:['Mette, a scribe’s daughter. She keeps a notebook of Kael’s deeds.','Mette wrote down everything Kael did. None of it was copied wrong.','Page three.','It says so in the notebook!','I wrote it all down.'],
 ksbenno:['Benno, a miller’s boy. His helmet is too big.','Benno was the first to have doubts. He only said so too quietly.','My helmet’s slipping.','Sorry!','Do I have to hit hard?']}[k];
 [...LORE[k],...EN[k].lines].forEach((d,i)=>wrEN({[d]:en[i]}))}
