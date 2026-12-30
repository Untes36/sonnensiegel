// Sunseal · Kapitel 8 „Die Vergabe“: das Moordorf, ein Festmahl in Haus Hohenlicht und König Severus ohne Siegel
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach vergabebild.js, vor start.js).
/* Worum es geht: Herzogin Theodora lädt den Adel zum Essen. Zum Nachtisch verschenkt der König drei Orte, an denen Leute wohnen.
   Kael holt ihre Namen, kommt als Küchenhilfe an die Tafel und liest sie vor. Danach bleibt Severus sitzen und redet.
   S.chap bleibt 4. Alles steht in S.flags:
   k8     1 die Namen holen, 2 ein Tag in Aurenhall, 3 das Festmahl, 4 Severus, 5 an der Presse, 6 das Kloster verteidigen
   k8End  Kapitel fertig, k8Skip im Neuen Spiel+ übersprungen, k8Alt begonnen, obwohl der Sternenturm schon bestiegen war
   k8nM, k8nP, k8nK   Namen aus dem Moor, vom Pass, aus dem Kloster        k8W Siegelwerkstatt, k8S Schürze
   k8c    0 bis 3 aufgetragene Gänge, 4 der Nachtisch steht da, 5 die Namen sind gelesen      k8t der volle Teller in der Hand
   k8h    gewonnene Häuser (1 Goldacker, 2 Rosenau, 4 Rabenau)
   k8Wahl 1 die Liste gedruckt, 2 verbrannt. Für Kapitel 9: Severus sagt, auf dem Sternenturm zählt jemand die Lichter der Dörfer
   Nebenaufgaben zahlen zurück: ssBuch 1, ssEfeu 1, ssFenster 1, ssNamen 1, hvBogen 1, dvZettel 1/3, mvEnde, auDorte 3 */

/* ---------- Zustand ---------- */
const k8N=()=>(S&&S.flags&&S.flags.k8)||0;
const k8Frei=()=>!!S&&!S.tt&&!S.rb;
const k8Aktiv=()=>k8Frei()&&k8N()>0&&!S.flags.k8End;
const k8Offen=()=>{const f=S.flags;return k8Frei()&&!!f.route&&!f.lichtWeg&&!!(f.k7End||f.k7Skip)&&!!f.livGrab&&!f.k8&&!f.k8Skip&&!f.aurelBoss&&!f.final&&!k6Aktiv()&&!k7Aktiv()};
const k8Faellig=()=>k8Offen()&&!S.flags.turmTop;
// Spielstände, die beim Erscheinen des Kapitels schon auf dem Sternenturm waren: Philippa wartet auf der Sonnenseite
const k8AltDa=()=>k8Offen()&&!!S.flags.turmTop;
const k8Orte=()=>['k8nM','k8nP','k8nK'].filter(k=>S.flags[k]).length;
const k8Haeuser=()=>[1,2,4].filter(b=>(S.flags.k8h||0)&b).length;
const k8Bertold=()=>{const f=S.flags;return f.bertoldV===1||f.tarek_bertold===1||!!f.bertold&&!S.memo.includes('laterne')};
const k8Almut=()=>gkN('lyra')===9&&gkW('lyra')===1;// Erst nach Lyras Kapitel kennt sie jemand beim Namen
let K8PHIL=null;// Philippa steht für eine Szene neben Kael
IMMER_NACHT.has=(alt=>m=>alt(m)||k8Aktiv()&&k8N()>=3&&(m==='sonnenseite'||m==='stadt'||m==='handwerk'||m==='domviertel'||m==='kloster'))(IMMER_NACHT.has.bind(IMMER_NACHT));

EQ.k8ring={n:'Serviettenring ohne Wappen',s:'r',who:FQ_ALLE,atk:4,mag:7,def:5};RZ_NO.add('k8ring');

/* ---------- Gegner ---------- */
Object.assign(EN,{
  theodora:{boss:1,real:1,human:1,lvS:1,noEsc:1,n:'Herzogin Theodora',tn:'Herzogin Theodora',look:'theodora',hp:2500,atk:37,def:13,mag:30,spd:13,xp:1000,g:900,lines:['Haltung!','Das ist mein bestes Tischtuch.','Man steht nicht auf, bevor der König aufsteht.']},
  k8hauswache:{real:1,human:1,lvS:1,n:'Hauswache',tn:'Hauswache',look:'k8wache',hp:620,atk:27,def:14,mag:6,spd:8,xp:60,g:0,lines:['Befehl ist Befehl.','Bitte geht einfach.','Woher kennt Ihr mich?']}
});
Object.assign(LORE,{
  theodora:['Die Herzogin von Hohenlicht. An ihrer Tafel hat noch nie jemand die Stimme gehoben.','Sie trägt kein Siegel und hat nie eines getragen. Sie wusste immer, dass dort Menschen wohnen. Es stand nur nicht in der Urkunde.'],
  k8hauswache:['Die Hauswache von Hohenlicht. Weiße Rüstung, blanke Speere, kein Wort zu viel.','Acht Leute mit Namen. In fünf Jahren hat sie im Haus keiner danach gefragt.']});
FAEH.theodora=[
  {gross:1,n:['Alle bleiben sitzen','Everyone Remains Seated'],a:'alle',mag:1,m:1.4,st:['fessel',.2,1],fx:'licht',c:['#ffe48a','#e0a92c'],v:['klopft mit dem Messer an ihr Glas.','taps her glass with a knife.']},
  {gross:1,n:['Der letzte Gang','The Final Course'],a:'hieb',m:2.1,b:['mark',2],fx:'hieb',c:['#ffffff','#8a1a2a'],v:['hebt den Degen, als wäre er Besteck.','raises her rapier as if it were cutlery.']},
  {n:['Ausfall','Lunge'],a:'hieb',m:1.3,fx:'hieb',c:['#e4ecf8']},
  {n:['Ein Blick von oben','Looking Down Her Nose'],a:'stat',st:['blind',.5,2],fx:'licht',c:['#ffe9a0']},
  {n:['Haltung bewahren','Keep One’s Composure'],a:'selbst',b:['def',2],g:.6,c:['#e0a92c']}];
PHASE.theodora=['Eine Haarnadel fällt zu Boden. Sie hört es sogar. »Hebt das jemand auf?«'];
BOSSRUF.theodora=['Wache! Wofür bezahle ich euch?','Warum... tut denn keiner etwas?'];
BA_FARBE.theodora=['#ffe48a','#3a1018'];
BOA_ZEILE.theodora=['Die Gastgeberin','The Hostess'];
ZF_BLEIBT.add('theodora');ZF_BLEIBT.add('k8hauswache');ZG.theodora={mensch:1,lk:{cape:null},c:ZG_F.gold};
EN.theodora.wk=['dunkel'];EN.theodora.rs=['licht'];EN.k8hauswache.wk=['blitz'];
for(const f of FAEH.theodora){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
I18N_D[BOA_ZEILE.theodora[0]]=BOA_ZEILE.theodora[1];
BA_BILD.theodora={
 // Eine endlose Tafel, alle Stühle rücken gleichzeitig heran; dann klirrt das Glas
 async 'Alle bleiben sitzen'(e,z){
  ulBuehne(3700,['#1a0c14','#4a1a24','#c89a50'],['#8a1a2a','#2a0a12'],(k,a)=>{g.globalAlpha=a;ulVieleck([[110,UL_BODEN-4],[210,UL_BODEN-4],[330,H+10],[-10,H+10]],'#f8f4ec');for(let i=0;i<7;i++){const q=i/6,y=UL_BODEN+q*q*70,w=56+q*110,o=(1-ulK(k,.1+i*.03,.3+i*.03))*60;for(const s of[-1,1]){const x=160+s*(w+o);g.fillStyle='#1a0c14';g.fillRect(x-6-q*6,y-26-q*20,12+q*12,34+q*24);g.fillStyle='#e0a92c';g.fillRect(x-4-q*6,y-24-q*20,8+q*12,3)}}});
  await baLaden(e,'#ffe48a',1000);const[cx,cy]=ulPC(e);
  for(let i=0;i<4;i++)ulBild(900,k=>{const q=EASE.o(k);g.globalAlpha=(1-k)*.9;g.strokeStyle=i%2?'#ffffff':'#ffe48a';g.lineWidth=3-q*2;g.beginPath();g.ellipse(cx,cy,10+q*250,6+q*120,0,0,7);g.stroke()},0,i*170);
  shake(4,900*spdF());await sleep(980);baEin(z,z.mx,z.my,'#ffe48a',['#ffffff','#e0a92c','#8a1a2a'],15,'#fff0c0');await sleep(950)},
 // Ein einziger, sehr gerader Stich; das Tischtuch reißt der Länge nach
 async 'Der letzte Gang'(e,z){
  ulBuehne(3000,['#2a1018','#6a2430','#e8c890'],['#f0e8dc','#a89888'],(k,a)=>{g.globalAlpha=a*.5;for(let i=0;i<18;i++){g.fillStyle=i%3?'#ffffff':'#ffe48a';g.fillRect((i*67+now*.5)%360-20,(i*29)%150,18,1)}});
  await baLaden(e,'#ffffff',750);const{tx,ty}=z;
  ulBild(900,k=>{const q=EASE.i(ulK(k,0,.4)),x=-40+(tx+60)*q,a=1-ulK(k,.75,1);g.save();g.globalAlpha=a;ulVieleck([[x-150,ty-1],[x,ty-3],[x+14,ty],[x,ty+2],[x-150,ty+1]],'#1a1020');ulVieleck([[x-150,ty],[x,ty-2],[x+12,ty],[x,ty+1]],'#ffffff');if(k>.4){const w=ulK(k,.4,.7)*16;ulVieleck([[0,ty],[tx,ty-w],[W,ty],[tx,ty+w]],'rgba(138,26,42,.55)');ulVieleck([[0,ty],[tx,ty-w*.4],[W,ty],[tx,ty+w*.4]],'#fff6e0')}g.restore()});
  await sleep(430);baEin(z,tx,ty,'#ffffff',['#ffffff','#8a1a2a','#e0a92c'],17);ulRisse(tx,ty,800,'#ffe48a',7,80);await sleep(850)}
};
// Sie steht auf. Mehr braucht es nicht: Alle Kerzen neigen sich
BOA_SZENE.theodora=async(e,z)=>{boaHimmel(z,3000,'#6a1a28',.5);z.bild(2400,(k,a)=>{for(let i=0;i<9;i++){const x=20+i*35,n=Math.sin(ulK(k,.2,.5)*3.14)*5;g.globalAlpha=a;g.fillStyle='#f8f4e8';g.fillRect(x,18,3,14);g.fillStyle='#ffc848';g.fillRect(x+n,10,3,7)}},1);await z.w(700);for(let i=0;i<3;i++){boaTon('tritt',.4);await z.w(260)}await z.gehen(700,-150,3,3);boaTon('licht',.6);z.wucht(4,['#ffe48a','#ffffff','#8a1a2a']);z.name();await z.pose('strike',460)};

/* ---------- Im Kampf: die Wachen beim Namen nennen ---------- */
const K8_WACHEN=[['Sievert','Lampert','Gebhard'],['Ansbert','Meinrad','Roswin'],['Diethelm','Jelto']];
SK.k8namen={n:'Beim Namen nennen',mp:0,t:'lied',d:'Kael spricht die Hauswachen mit ihren Namen an. Wer seinen Namen hört, legt die Waffe weg.'};
const k8Wachen=()=>B?B.en.filter(e=>e.id==='k8hauswache'&&e.hp>0):[];
const k8Sprecher=()=>{const l=B.pa.filter(m=>m.hp>0);return l.find(m=>m.id==='kael')||l[0]};
{const alt=skillsOf;skillsOf=function(m){const ks=alt(m);if(m&&S&&B&&k8Wachen().length&&k8Sprecher()===m)ks.unshift('k8namen');return ks}}
{const alt=autoCmd;autoCmd=function(m){const l=k8Wachen();return l.length&&k8Sprecher()===m?{type:'sk',k:'k8namen',t:l[0]}:alt(m)}}
const K8_ANTWORT=['Ein Speer fällt auf den Marmor. Dann noch einer.','»Meine Mutter sagt das auch immer so«, sagt einer und nimmt den Helm ab.','Die Letzten sehen sich an. Dann stellen sie die Speere ordentlich in die Ecke.'];
{const alt=doCmd;doCmd=async function(u,c){
  if(!c||c.type!=='sk'||c.k!=='k8namen')return alt(u,c);
  const e=k8Wachen()[0];if(!e)return;
  const n=B.k8=(B.k8||0)+1,l=K8_WACHEN[(n-1)%3];
  B.stepI=B.pa.indexOf(u);B.dimT=1;await castP(u,'#fff6d8');const[ex,ey]=eC(e);fxNotes(pC(u),[ex,ey],'#fff6d8',3,900);
  await bmsg(`${u.n} ruft: »${l.join('! ')}!«`,1500);if(!B)return;
  planWeg(e);fxRing(ex,ey,'#fff6d8');e.hp=0;updPanel();await bmsg(K8_ANTWORT[Math.min(n-1,2)],1500);if(!B)return;
  const b=bes(e.id);b.k=(b.k||0)+1;delete e.sts;e.dying=T0()+120;zfBeginn(e);await sleep(500);
  const t=B.en.find(e=>e.id==='theodora'&&e.hp>0);if(t){t.buf=t.buf||{};t.still=1;setBuf(t,'schwach',2)}
  await uncastP(u);B.stepI=-1;quiet();updPanel();
}}
{const alt=enemyTurn;enemyTurn=async function(e){
  if(e.id==='theodora'&&e.still){e.still=0;planWeg(e);await bmsg('Die Herzogin starrt auf den leeren Platz neben sich.',1100);return}
  return alt(e)}}
// Solange Wachen vor ihr stehen, kommt kaum ein Schlag durch
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(isEnemy&&B&&t.id==='theodora'&&dmg>1&&k8Wachen().length){dmg=Math.max(1,Math.round(dmg*.4));if(!B.k8schild){B.k8schild=1;const[x,y]=eC(t);fx(x,y-30,'Die Wachen decken sie','#ffe48a')}}
  return alt(t,dmg,isEnemy,o)}}

/* ---------- Texte ---------- */
const k8F=k=>()=>!!S.flags[k],k8Nicht=k=>()=>!S.flags[k],k8Ist=(k,v)=>()=>S.flags[k]===v,k8IstNicht=(k,v)=>()=>S.flags[k]!==v;
szNeu({
 // --- Die Einladung ---
 k8Anfang:[['','Eine Kutsche hält am Wegrand. Sie war einmal blau. Eine junge Frau steigt aus, ohne auf den Tritt zu warten.','A carriage stops by the roadside. It used to be blue. A young woman climbs out without waiting for the step.'],
  ['Philippa','Kael! Zum Glück. Alois fährt seit heute früh im Kreis und fragt Schafe.','Kael! Thank goodness. Alois has been driving in circles since morning, asking sheep for directions.',()=>!!S.flags.ssBuch],
  ['Philippa','Ihr seid Kael. Das Bild auf dem Steckbrief ist wirklich schlecht. Ich bin Philippa von Lindenfels, und ich brauche jemanden, den der König nicht eingeladen hat.','You’re Kael. The picture on the wanted poster really is bad. I’m Philippa of Lindenfels, and I need someone the King hasn’t invited.',()=>!S.flags.ssBuch],
  ['','Sie hält eine Karte aus dickem Papier hoch. Die Ränder sind vergoldet.','She holds up a card of heavy paper. The edges are gilded.'],
  ['','„Herzogin Theodora bittet zu Tisch, Haus Hohenlicht. Zum Nachtisch: die Vergabe.“','“Duchess Theodora requests your company at dinner, House Hohenlicht. For dessert: the Granting.”'],
  ['K','Was wird vergeben?','What is being granted?'],
  ['Philippa','Land. Der König schneidet es auf wie Kuchen. Heute sind es drei Stücke: das Irrmoor, der Bergpass und Kloster Morgenstein. In der Urkunde steht bei allen dreien dasselbe. „Unbewohnt.“','Land. The King cuts it up like cake. Three pieces this time: the Misty Bog, the Mountain Pass and Morgenstein Monastery. The deed says the same thing about all three. “Uninhabited.”']],
 k8Anfang2:[['Lyra','Im Kloster leben über hundert Menschen! Und im Moor...','More than a hundred people live at the monastery! And in the bog...',()=>has('lyra')],
  ['K','Im Kloster leben über hundert Menschen.','More than a hundred people live at the monastery.',()=>!has('lyra')],
  ['K','Im Irrmoor habe ich nie jemanden gesehen. Nur Schatten.','I never saw anyone in the bog. Only shadows.'],
  ['Philippa','Und jetzt überlegt, was Ihr da gerade gesagt habt.','Now think about what you just said.'],
  ['','Kael überlegt. Es dauert nicht lange, und es ist nicht angenehm.','Kael thinks about it. It doesn’t take long, and it isn’t pleasant.'],
  ['Philippa','Unterschrieben wird erst nach dem Nachtisch. Solange keiner Namen nennt, ist es leeres Land. Bringt mir also Namen. Von jedem Ort.','Nothing gets signed until after dessert. As long as nobody mentions names, it’s empty land. So bring me names. From every one of those places.'],
  ['K','Und dann?','And then?'],
  ['Philippa','Dann bringen wir Euch an diesen Tisch.','Then we’ll get you to that table.'],
  ['','Ziel: Namen aus dem Irrmoor, vom Bergpass und aus dem Kloster. Im Norden des Irrmoors führt ein Bohlenweg ins Schilf.','Goal: names from the Misty Bog, the Mountain Pass and the monastery. In the north of the bog, a boardwalk leads into the reeds.']],
 k8AltPhil:[['Philippa','Da seid Ihr ja! Ich stehe hier, seit die Linden noch grün waren. Herzogin Theodora gibt ein Essen, und zum Nachtisch gibt es Land.','There you are! I’ve been standing here since the lindens were green. Duchess Theodora is giving a dinner, and there’s land for dessert.']],
 k8AltZu:[['Philippa','Gut. Aber wartet nicht, bis das Dessert serviert ist.','All right. But don’t wait until dessert is served.']],
 k8PhW:[['Philippa','Namen, Kael. Aus dem Moor, vom Pass und aus dem Kloster. Was nur in der Urkunde fehlt, kann man nachtragen.','Names, Kael. From the bog, the pass and the monastery. If something’s only missing from the deed, it can be added.']],
 // --- Schilfgrund ---
 mdSchilf:[['','Dichtes Schilf. Dahinter hört jemand auf zu reden.','Thick reeds. Behind them, someone stops talking.']],
 mdAn:[['','Hinter dem Schilf stehen Häuser. Auf Pfählen, mit Moos auf den Dächern, und aus jedem Schornstein kommt Rauch.','Behind the reeds stand houses. They’re built on stilts, with moss on their roofs, and smoke rises from every chimney.'],
  ['','Zwischen den Pfosten hängen Laternen. An jeder baumelt ein Täfelchen mit einem Namen.','Lanterns hang between the posts. From each one dangles a little wooden tag with a name on it.'],
  ['K','Ich war hier. Ich bin an diesem Weg vorbeigegangen. Ich habe ins Schilf gesehen und gedacht: nichts.','I was here. I walked right past this path. I looked into the reeds and thought: nothing.',k8F('moor')],
  ['Lyra','Da brennt überall Licht, Kael.','There are lights burning everywhere, Kael.',()=>has('lyra')]],
 mdFe0:[['Fenna','Bleibt auf den Bohlen. Links ist es knietief, rechts ist es für immer.','Stay on the boards. To the left it’s knee-deep. To the right it’s forever.'],
  ['K','Wie lange lebt Ihr schon hier?','How long have you lived here?'],
  ['Fenna','Ich? Vierundsiebzig Jahre. Das Dorf hat keinen Geburtstag, es stand schon da. Schilfgrund. Auf Euren Karten steht hier ein Büschel Gras.','Me? Seventy-four years. The village doesn’t have a birthday. It was already here. Schilfgrund. On your maps, there’s a tuft of grass.']],
 mdFe1:[['Fenna','Die Laternen sind von Bertold. Jede Nacht hat er Leute durch das Moor geführt. Wer blieb, bekam eine Laterne und schrieb seinen Namen daran.','The lanterns are Bertold’s. Every night he led people through the bog. Those who stayed got a lantern and wrote their name on it.'],
  ['Fenna','Wir zünden sie jeden Abend an. Dann sieht man, wer zu Hause ist.','We light them every evening. That way you can see who’s home.']],
 mdFe2:[['Fenna','Vierunddreißig Laternen, vierunddreißig Suppen. Verzählt habe ich mich noch nie, aber einmal hat Pelle zwei gegessen.','Thirty-four lanterns, thirty-four bowls of soup. I’ve never miscounted, though Pelle did once eat two.']],
 mdFeN:[['K','Fenna. Der König verschenkt heute Abend das Irrmoor. In der Urkunde steht, hier wohnt niemand.','Fenna. The King is giving the bog away tonight. The deed says nobody lives here.'],
  ['Fenna','So. Und wer kocht dann jeden Tag die Suppe?','Is that so. Then who’s been cooking the soup every day?'],
  ['K','Ich brauche Eure Namen. Von allen. Ich werde sie dort vorlesen.','I need your names. Everyone’s. I’m going to read them aloud there.'],
  ['','Es wird still auf den Stegen. Dann sagt jemand: „Das ist der Ritter, der Bertolds Laterne gelöscht hat.“','The boardwalks go quiet. Then someone says: “That’s the knight who put out Bertold’s lantern.”',()=>S.memo.includes('laterne')&&!k8Bertold()],
  ['K','Ja. Ich habe ein Monster gesehen. Es war ein alter Mann, der Euch den Weg gezeigt hat.','Yes. I saw a monster. It was an old man showing you the way.',()=>S.memo.includes('laterne')&&!k8Bertold()],
  ['Bertold','Lest sie vor. Ich habe die Hälfte davon selbst geschrieben, als die Hände noch gezittert haben. Ihre, nicht meine.','Read them out. I wrote half of them myself, back when hands were still shaking. Theirs, not mine.',k8Bertold],
  ['Fenna','Namen gibt man nicht jedem. Aber gestohlen hat sie auch noch keiner. Pelle! Hol die Täfelchen.','You don’t give names to just anyone. But nobody’s ever stolen them, either. Pelle! Fetch the tags.']],
 mdFeN2:[['','Pelle läuft los. Kael schreibt, bis der Stift stumpf ist. Onno. Tjark. Imke und ihre zwei Schwestern. Okko, „mit zwei K, sonst antworte ich nicht“.','Pelle runs off. Kael writes until the pencil is blunt. Onno. Tjark. Imke and her two sisters. Okko, “with two Ks, or I won’t answer”.'],
  ['','Bei vier Namen sagt Fenna, dass die Laternen trotzdem jeden Abend brennen. Diese vier hat der Orden als Köpfe gezählt und bezahlt.','For four of the names, Fenna says their lanterns burn every evening all the same. Those four were counted by the Order as heads, and paid for.'],
  ['','Almut schreibt ihren Namen selbst. Daneben schreibt sie: „Mutter von Lyra“.','Almut writes her own name. Next to it she writes: “Mother of Lyra”.',k8Almut],
  ['','Vierunddreißig Zeilen. Keine davon ist ein Schatten.','Thirty-four lines. Not one of them is a shadow.']],
 mdFeD:[['Fenna','Kommt mit guten Nachrichten zurück oder mit schlechten. Aber kommt zurück. Hier zählt jemand mit.','Come back with good news or with bad. But come back. Someone here is counting.']],
 mdFeE1:[['Fenna','Gestern kam ein Mann mit einer Karte und einem Maßband. Er sah unsere Laternen, sah seine Karte an und hat sie sehr langsam zerrissen.','A man came yesterday with a map and a measuring tape. He looked at our lanterns, then at his map, and tore it up very slowly.'],
  ['Fenna','Er blieb zum Essen. Fünfunddreißig Suppen.','He stayed for supper. Thirty-five bowls.']],
 mdOn:[['Onno','Torf ist ganz einfach. Man sticht ihn, man trocknet ihn, man verbrennt ihn. Und dazwischen flucht man ein bisschen.','Peat’s quite simple. You cut it, you dry it, you burn it. And in between you swear a little.']],
 mdOn2:[['Onno','Der Kunz drüben in Bertolds Hütte sticht auch. Er hält uns für Moorgeister. Ich klopfe manchmal von unten an seinen Spaten.','Kunz, over in Bertold’s hut, cuts peat too. He thinks we’re bog spirits. Sometimes I knock on his spade from below.']],
 mdOnE:[['Onno','Ich habe aufgehört, an den Spaten zu klopfen. Ich habe Kunz stattdessen Guten Tag gesagt. Er ist in den Tümpel gefallen.','I’ve stopped knocking on his spade. I said good day to Kunz instead. He fell into the pool.']],
 mdTj:[['Tjark','Aale fängt man nachts. Tagsüber sehen sie einen an, dann bringt man es nicht mehr fertig.','You catch eels at night. By day they look at you, and then you can’t go through with it.']],
 mdTj2:[['Tjark','Als die Ritter kamen, lagen wir unter den Stegen und haben durch Schilfrohre geatmet. Alle. Auch die Kleinen. Einer von Euch hat über mir seine Stiefel sauber gemacht.','When the knights came, we lay under the boardwalks and breathed through reeds. All of us. Even the little ones. One of you stood right above me, cleaning his boots.'],
  ['K','...Das war ich.','...That was me.'],['Tjark','Dachte ich mir. Ihr geht noch genauso. Nur leiser.','I thought so. You still walk the same. Only quieter.']],
 mdIm:[['Imke','Die Körbe sind aus Schilf, die Dächer sind aus Schilf, und die Suppe schmeckt auch danach. Man gewöhnt sich an alles außer an Mücken.','The baskets are made of reed, the roofs are made of reed, and the soup tastes of it too. You get used to everything except the midges.']],
 mdIm2:[['Imke','Meine Schwestern wollen einmal nach Aurenhall. Ich habe gesagt, geht nur. Aber geht so, dass man euch sieht.','My sisters want to see Aurenhall someday. I told them, go on then. But go so that people can see you.']],
 mdOk:[['Okko','Ich höre schlecht. Dafür habe ich früher als alle anderen gemerkt, wann das Moor still wird. Es wird still, wenn Ritter kommen.','I don’t hear well. But I was always first to notice when the bog went quiet. It goes quiet when knights come.'],
  ['','Er hält den Kopf schief.','He tilts his head.'],['Okko','Heute quaken die Frösche. Setzt Euch.','The frogs are croaking today. Have a seat.']],
 mdPe:[['Pelle','Bist du ein Monster? Mama hat gesagt, die Monster haben ein goldenes Ding um den Hals.','Are you a monster? Mama said the monsters have a golden thing around their neck.'],
  ['K','Ich hatte eins.','I had one.'],['Pelle','Und dann hast du es abgemacht?','And then you took it off?'],['K','Es ist zersprungen.','It shattered.'],['Pelle','Gut. Ich kann dir zeigen, wo die Frösche wohnen.','Good. I can show you where the frogs live.']],
 mdPe2:[['Pelle','Der dicke Frosch heißt Herr König. Er macht den ganzen Tag nichts und ist beleidigt, wenn man ihn stört.','The fat frog is called Mister King. He does nothing all day and sulks if you disturb him.']],
 mdAl:[['Almut','Sie singt jetzt alle vier Strophen. Bei der dritten ist sie noch zu schnell. Das hat sie von mir.','She sings all four verses now. She still rushes the third one. She gets that from me.']],
 mdFrau:[['','Eine Frau strickt an einer Kindermütze. Sie ist für ein Kind, das längst erwachsen sein muss. Abends geht sie immer zum alten Steg im Osten.','A woman is knitting a child’s cap. It’s for a child who must have grown up long ago. In the evenings she always goes to the old jetty in the east.']],
 mdBe:[['Bertold','Ihr habt damals nicht zugeschlagen. Oder nicht fest genug. Ich habe beschlossen, dass es Absicht war.','You didn’t strike back then. Or not hard enough. I’ve decided it was on purpose.'],
  ['Bertold','Dreißig Jahre lang habe ich eine Laterne ins Fenster gestellt. Jetzt stellen sie eine für mich hin. Man schläft schlecht dabei, es ist viel zu hell.','For thirty years I put a lantern in the window. Now they put one out for me. It’s hard to sleep, it’s much too bright.']],
 mdTisch:[['','Ein Tisch mit vier umgedrehten Schüsseln. Es liegt kein Staub darauf. Hier wischt jemand jeden Tag.','A table with four upturned bowls. There’s no dust on it. Someone wipes it every day.']],
 mdLat:[['','Laternen mit Namen. „Imke.“ „Tjark.“ „Pelle, fast sechs.“','Lanterns with names. “Imke.” “Tjark.” “Pelle, almost six.”']],
 mdMoorOn:[['Onno','Ihr habt den Weg im Norden noch nicht gefunden? Dann war er gut versteckt. Hinter dem Tümpel, bei den Bohlen. Man kann jetzt ruhig klopfen.','You haven’t found the path in the north yet? Then it was well hidden. Past the pool, by the boards. It’s all right to knock now.']],
 mdMoorIm:[['Imke','Ich schneide Schilf. Früher haben wir das nur bei Nebel gemacht. Heute scheint fast die Sonne. Ganz schön unvernünftig.','I’m cutting reeds. We used to do that only in the fog. Today the sun is almost out. How reckless of me.']],
 // --- Bergpass und Kloster ---
 k8Runa:[['K','Wiltrud. Wer wohnt hier alles?','Wiltrud. Who lives here?'],
  ['Siedlerin Wiltrud','Jasper, ich, die zwei Holzleute und seit letzter Woche elf, die hinauf zum Kloster wollten und deren Füße nicht mehr mochten. Warum?','Jasper, me, the two woodsmen, and since last week eleven people who were headed for the monastery until their feet gave out. Why?'],
  ['K','Der König verschenkt heute Abend den Pass. Als leeres Land.','The King is giving the pass away tonight. As empty land.'],
  ['Siedlerin Wiltrud','Leer? Der hat uns doch selbst hergeschickt! Mit Ausrufer und Trommel! „Euer Land für immer.“','Empty? He’s the one who sent us here! With a crier and a drum! “Your land forever.”'],
  ['','Sie denkt nach. Man sieht genau, wann sie fertig ist.','She thinks it over. You can see exactly when she’s finished.'],
  ['Siedlerin Wiltrud','Das haben sie den Leuten vor uns auch gesagt. Oder?','They told the people before us the same thing. Didn’t they?'],
  ['K','Denen haben sie gar nichts gesagt.','They didn’t tell them anything at all.'],
  ['Siedlerin Wiltrud','Dann schreibt. Fünfzehn Namen. Und darunter: „Das Holz war schon gestapelt, als wir kamen.“ Das soll er auch hören.','Then write. Fifteen names. And underneath: “The timber was already stacked when we came.” He should hear that, too.']],
 k8Elin:[['Novizin Elin','Namen? Welche? Ich kann sie nach Alter, nach Dörfern oder danach, wer am lautesten schnarcht.','Names? Which ones? I can do them by age, by village, or by who snores the loudest.'],
  ['K','Alle. Der König verschenkt heute Abend das Kloster. „Vierzig Morgen, ein Teich, gutes Dach.“','All of them. The King is giving the monastery away tonight. “Forty acres, a pond, a sound roof.”'],
  ['','Elin hört auf zu fegen. Der Besen bleibt stehen, sie auch.','Elin stops sweeping. The broom stands still, and so does she.'],
  ['Novizin Elin','Das Dach ist überhaupt nicht gut. Es tropft in die Kammer von Frau Hermine. Das weiß er also auch nicht.','The roof isn’t sound at all. It drips into Mistress Hermine’s room. So he doesn’t know that, either.'],
  ['','Sie sagt die Namen auf. Hundertsechs. Sie macht nur zweimal eine Pause, und beide Male ist es wegen eines Kindes.','She recites the names. A hundred and six of them. She pauses only twice, both times because of a child.'],
  ['Novizin Elin','Und Ihr? Euch habe ich auch gelernt. Soll ich Euch weglassen?','And you? I learned you, too. Should I leave you out?'],
  ['K','Ich wohne nicht hier.','I don’t live here.'],['Novizin Elin','Das sagen hier alle am Anfang.','Everyone here says that at first.']],
 k8Alle:[['','Drei Listen. Hundertfünfundfünfzig Namen. Zusammen wiegen sie fast nichts.','Three lists. A hundred and fifty-five names. Together they weigh almost nothing.'],
  ['K','Nach Aurenhall. Ich brauche etwas, worin mich keiner ansieht. Und ich will vorher wissen, was in dieser Werkstatt gemacht wird.','To Aurenhall. I need something to wear that nobody looks at. And first I want to know what they’re making in that workshop.'],
  ['Tarek','Eine Schürze. Ich habe drei Jahre am Hof gedient. Ich könnte dir keinen einzigen Küchenjungen beschreiben.','An apron. I served at court for three years. I couldn’t describe a single kitchen boy to you.',()=>has('tarek')],
  ['K','Eine Schürze. Niemand sieht einer Schürze ins Gesicht.','An apron. Nobody looks an apron in the face.',()=>!has('tarek')]],
 // --- Siegelwerkstatt ---
 k8Ku0:[['','Das Schloss an der Tür ist offen. Schwester Kunigunde steht im Rahmen, als hätte sie schon länger dort gestanden.','The lock on the door is open. Sister Kunigunde is standing in the doorway, as if she had been there for some time.'],
  ['Schwester Kunigunde','Ich habe jetzt gefragt. Also mich selbst. Ihr müsst mir den Rest sagen. Kommt herein, bevor ich vernünftig werde.','I’ve asked now. Myself, that is. You’ll have to tell me the rest. Come in, before I come to my senses.']],
 k8Ku1:[['','Auf der Werkbank liegen Siegel. Sie sind kaum größer als ein Knopf. Die Ketten sind so kurz, dass sie nur um einen Kinderhals passen.','Seals are laid out on the workbench. They’re barely larger than a button. The chains are so short that they would only fit around a child’s neck.'],
  ['Schwester Kunigunde','Die neue Größe. Der Hohepriester sagt, je früher, desto weniger drückt es.','The new size. The High Priest says the earlier they start, the less it pinches.'],
  ['K','Für wen sind die?','Who are they for?'],
  ['Schwester Kunigunde','Vierzig Stück. So viele Betten hat der Novizenschlafsaal. Ich habe nur die Betten gezählt. Nicht, wer darin liegt.','Forty of them. That’s how many beds there are in the novices’ dormitory. I only counted the beds. Not who sleeps in them.'],
  ['K','Einer davon heißt Wendelin. Er ist acht. Er hatte einen Hund namens Pfannkuchen, und er weiß es wieder.','One of them is called Wendelin. He’s eight. He had a dog named Pancake, and he remembers it again.',()=>S.flags.dvZettel===1||S.flags.dvZettel===3],
  ['K','Ich lag auch einmal in einem davon.','I slept in one of them once.',()=>!(S.flags.dvZettel===1||S.flags.dvZettel===3)],
  ['','Schwester Kunigunde legt den kleinen Hammer hin. Dann stellt sie die Frage, auf die sie seit dreißig Jahren keine Antwort haben wollte.','Sister Kunigunde lays down the little hammer. Then she asks the question she has not wanted answered for thirty years.'],
  ['Schwester Kunigunde','Was seht Ihr eigentlich, wenn Ihr sie tragt?','What do you actually see when you wear them?']],
 k8KuA:[['K','Monster. Mit Stimmen, die man fast versteht. Und wenn man zuschlägt, bleibt nur Rauch, und keiner fragt nach.','Monsters. With voices you can almost understand. And when you strike, only smoke is left, and nobody asks questions.']],
 k8KuB:[['K','Eine Frau in Weidenau hat mir ihre Schürze entgegengehalten, damit ich sehe, dass sie nichts in den Händen hat. Ich habe Klauen gesehen.','A woman in Weidenau held out her apron to show me there was nothing in her hands. I saw claws.']],
 k8Ku2:[['','Niemand antwortet. Einer der Silberschmiede setzt sich auf den Boden. Der andere hält noch die Zange und weiß nicht mehr, wofür.','Nobody answers. One of the silversmiths sits down on the floor. The other is still holding the tongs and no longer knows what for.'],
  ['Schwester Kunigunde','Oda hat das gewusst. Und ich habe ihr gesagt, das ist nicht unsere Abteilung.','Oda knew. And I told her that wasn’t our department.'],
  ['','Sie nimmt den Schmelztiegel vom Feuer. Das Silber wird langsam grau. Zum ersten Mal, seit es das Domviertel gibt, schlägt hier niemand auf Metall.','She takes the crucible off the fire. The silver slowly turns gray. For the first time since the Cathedral Quarter was built, nobody here is striking metal.'],
  ['Schwester Kunigunde','Theodora hat zwölf davon bestellt, als Tischschmuck. In ihrer Küche arbeitet Hildburg, meine Cousine. Sagt ihr, die Lieferung fällt aus. Und Ihr kommt stattdessen.','Theodora ordered a dozen as table decorations. My cousin Hildburg works in her kitchen. Tell her the delivery is canceled. And that you’re coming instead.']],
 k8Ku9:[['Schwester Kunigunde','Hört Ihr das? Nichts. Ich wusste gar nicht, dass dieser Raum so still sein kann.','Do you hear that? Nothing. I never knew this room could be so quiet.']],
 k8KuE:[['Schwester Kunigunde','Aus dem Silber machen wir jetzt Löffel. Ein Löffel sieht aus wie ein Löffel, egal, wer ihn hält.','We’re making spoons from the silver now. A spoon looks like a spoon, no matter who’s holding it.']],
 k8Sil:[['Silberschmied','Mein Ältester wird im Herbst sieben. Ich habe ihm gestern noch eins mitgebracht. Zum Anprobieren.','My eldest turns seven this autumn. Only yesterday I brought one home for him. To try on.']],
 k8Sil2:[['Silberschmied','Ich dachte immer, es macht, dass man besser sieht. So wie eine Brille.','I always thought it made you see better. Like spectacles.']],
 k8SwB:[['','Vierzig kleine Siegel auf blauem Tuch. Das Auge in der Mitte ist überall schon eingeritzt.','Forty small seals on blue cloth. The eye in the center has already been engraved on every one.']],
 k8SwR:[['','Fertige Siegel, nach Größe geordnet. Unten hängen die kleinen.','Finished seals, sorted by size. The small ones hang at the bottom.']],
 k8SwO:[['','Mondsilber im Tiegel. Es ist grau und hart geworden.','Moonsilver in the crucible. It has gone gray and hard.',()=>!!S.flags.k8W],['','Mondsilber im Tiegel. Es glänzt wie Milch.','Moonsilver in the crucible. It gleams like milk.',()=>!S.flags.k8W]],
 // --- Die Schürze ---
 k8Vero:[['Veronika','Ihr braucht eine Schürze und einen Grund, an der Küchentür zu stehen. Beides habe ich.','You need an apron and a reason to be standing at the kitchen door. I’ve got both.'],
  ['','Sie bindet Kael ihre zweitbeste Schürze um und drückt {ihm|ihr} eine Kiste Forellen in die Arme.','She ties her second-best apron around Kael and shoves a crate of trout into {his|her} arms.'],
  ['Veronika','Die sind für Haus Hohenlicht, die liefere ich sowieso. Haltet die Kiste vor Euch und seht müde aus. Dann seid Ihr unsichtbar.','They’re for House Hohenlicht. I was delivering them anyway. Hold the crate in front of you and look tired. That’ll make you invisible.'],
  ['K','Das Letzte kann ich.','I can manage the last part.']],
 k8Leine:[['','An der Leine hängen Laken, Tischtücher und ganz am Ende eine Schürze. Es ist die einzige ohne Wappen.','Sheets and tablecloths hang on the line, and at the very end, an apron. It’s the only thing without a coat of arms.'],
  ['Waschfrau Burga','Nur zu. Nach der fragt keiner. Nach der, die sie anhatte, übrigens auch nicht.','Go ahead. Nobody will miss it. Nobody missed the woman who wore it, either.'],
  ['','Kael bindet die Schürze um. Ein Diener geht vorbei, sieht {ihn|sie} an und reicht {ihm|ihr} wortlos seinen leeren Becher.','Kael ties on the apron. A servant walks past, looks at {him|her} and wordlessly hands {him|her} an empty cup.']],
 k8Bereit:[['','Über den Dächern der Sonnenseite geht die Sonne unter. Vor Haus Hohenlicht fahren die Kutschen vor.','The sun sets over the rooftops of the Sunny Side. Carriages are pulling up outside House Hohenlicht.'],
  ['K','Die Küche hat eine eigene Tür. Hinten, in der Gasse mit der Wäsche.','The kitchen has a door of its own. Around the back, in the lane with the laundry.']],
 // --- Haus Hohenlicht, die Küche ---
 k8HintenZu:[['','Eine schmale Tür an der Rückseite von Haus Hohenlicht. Es riecht nach Braten. Sie ist abgeschlossen.','A narrow door at the back of House Hohenlicht. It smells of roast meat. It’s locked.']],
 k8HintenE:[['','Die Küchentür von Haus Hohenlicht. Drinnen lacht jemand. Es klingt, als wäre es erlaubt.','The kitchen door of House Hohenlicht. Someone inside is laughing. It sounds as if it were allowed.']],
 k8Rein:[['','Die anderen warten in der Gasse. Kael geht allein. Kael lässt das Schwert bei ihnen, das ist das Schwerste daran.','The others wait in the lane. Kael goes in alone. The sword stays with them, and that is the hardest part.',()=>S.party.length>1],
  ['','Kael schiebt das Schwert unter die Wäsche. Dann geht {er|sie} hinein.','Kael hides the sword under the laundry. Then {he|she} goes in.',()=>S.party.length<2],
  ['','Gräfin Konstanze hat den Ritter an der Gasse in ein Gespräch über Efeu verwickelt. Er sieht aus, als wäre er gern woanders. Hinter ihm geht Kael vorbei.','Countess Konstanze has drawn the knight guarding the lane into a conversation about ivy. The knight looks like someone who’d rather be elsewhere. Kael walks past behind them.',k8Ist('ssEfeu',1)],
  ['','Der Ritter an der Gasse hält Kael auf, sieht die Schürze und nickt schon wieder weg. Er hat gar nicht hingesehen.','The knight guarding the lane stops Kael, sees the apron and is already nodding {him|her} through. The knight never even looked.',k8IstNicht('ssEfeu',1)]],
 k8Hi1:[['Köchin Hildburg','Kunigunde schickt dich? Dann ist etwas passiert. Kunigunde schickt sonst nur Zettel.','Kunigunde sent you? Then something has happened. Kunigunde usually only sends notes.'],
  ['','Sie sieht Kael ins Gesicht. Sie ist heute die Erste.','She looks Kael in the face. She’s the first one today.'],
  ['Köchin Hildburg','Dich kenne ich von der Hauswand. ...Hände waschen. Das gilt auch für Gesuchte.','I know you from the wall outside. ...Wash your hands. That goes for wanted people, too.'],
  ['Köchin Hildburg','Dorte aus der Unterstadt hat gesagt, wenn einmal jemand mit deinem Gesicht kommt, soll ich ihm einen Apfel geben. Hier.','Dorte from the Lower Town said if anyone with your face ever turned up, I should give them an apple. Here.',k8Ist('auDorte',3)],
  ['Minna','Ich bin auch da. Die Gräfin hat mich für heute verliehen. Wie eine Schüssel.','I’m here too. The countess lent me out for tonight. Like a bowl.',k8Ist('ssNamen',1)],
  ['Köchin Hildburg','Drei Gänge, dann der Nachtisch. Suppe zu Graf Ferdinand, Fisch zu Lady Adelheid, Braten zu Gräfin Konstanze. Von links, und nicht atmen.','Three courses, then dessert. Soup to Count Ferdinand, fish to Lady Adelheid, the roast to Countess Konstanze. From the left, and no breathing.']],
 k8Hi2:[['Köchin Hildburg','Die acht an der Wand sind meine. Sievert, Lampert, Gebhard, Ansbert, Meinrad, Roswin, Diethelm und Jelto. Sie bekommen hier ihre Suppe. Wenn sie dich sehen, ruf sie beim Namen. Das macht oben sonst niemand.','The eight along the wall are my boys. Sievert, Lampert, Gebhard, Ansbert, Meinrad, Roswin, Diethelm and Jelto. They get their soup down here. If they spot you, call them by name. Nobody up there ever does.']],
 k8HiT:[['Köchin Hildburg','Nicht reden. Tragen. Es wird kalt.','Don’t talk. Carry. It’s getting cold.']],
 k8HiE:[['Köchin Hildburg','Seit die Herzogin auf dem Land ist, essen wir oben. An der Tafel. Jelto hat Soße auf das gute Tuch gekleckert, und die Welt steht noch.','Ever since the duchess left for the country, we’ve been eating upstairs. At the long table. Jelto spilled gravy on the good cloth, and the world is still standing.']],
 k8MiK:[['Minna','Auf dem Silber da oben stehen Namen. Zwölf Becher aus Weidenau. Aus dem von Tilo trinkt gerade der Graf.','There are names on the silver up there. Twelve cups from Weidenau. The count is drinking from Tilo’s right now.']],
 k8Fremd:[['Küchenmädchen','Ich rede nicht. Ich habe Kinder.','I don’t talk. I’ve got children.']],
 k8Voll:[['','Kael trägt schon einen Teller. Einen zweiten schafft man nur mit Übung.','Kael is already carrying a plate. A second one takes practice.']],
 k8Nimm1:[['','Kael nimmt die Suppe. Sie ist für Graf Ferdinand, ganz links an der Tafel.','Kael picks up the soup. It’s for Count Ferdinand, at the far left of the table.']],
 k8Nimm2:[['','Kael nimmt den Fisch. Er ist für Lady Adelheid, die Dritte von links.','Kael picks up the fish. It’s for Lady Adelheid, third from the left.'],['','Es ist eine von Veronikas Forellen. Sie guckt zuversichtlich.','It’s one of Veronika’s trout. It looks confident.',k8F('mvEnde')]],
 k8Nimm3:[['','Kael nimmt den Braten. Er ist für Gräfin Konstanze, die Zweite von rechts.','Kael picks up the roast. It’s for Countess Konstanze, second from the right.']],
 k8Nimm4:[['Köchin Hildburg','Und jetzt das da. Zwei Tage Arbeit. Trag es gerade.','And now that one. Two days’ work. Carry it level.'],
  ['','Es ist eine Landkarte. Die Hügel sind aus Marzipan, das Moor ist aus grüner Pistaziencreme. Auf dem Kloster sitzt ein winziger Glockenturm aus Zucker.','It’s a map. The hills are marzipan, the bog is green pistachio cream. A tiny sugar bell tower sits on the monastery.'],
  ['','Wo Weidenau sein müsste, ist nur noch der Rand vom Teller. Das wurde schon beim letzten Mal gegessen.','Where Weidenau should be, there’s only the rim of the plate. That was eaten last time.']],
 k8Falsch:[['','Der Teller ist nicht für diesen Platz. Kael wird weitergewinkt, ohne dass jemand aufsieht.','The plate isn’t for this seat. Kael is waved along without anyone looking up.']],
 k8Leer0:[['','Kael steht mit leeren Händen an der Tafel. Genau das fällt hier auf. Schnell zurück in die Küche.','Kael is standing at the table empty-handed. That’s the one thing people notice here. Back to the kitchen, quickly.']],
 // --- Die Gänge ---
 k8G1:[['','Kael stellt die Suppe hin. Graf Ferdinand sieht den Teller. Kael sieht er nicht.','Kael sets down the soup. Count Ferdinand sees the bowl. He doesn’t see Kael.'],
  ['Graf Ferdinand','Das Irrmoor also. Nass, aber Torf brennt gut. Zwei Gold die Fuhre. Und wer sticht ihn?','So, the bog. Wet, but peat burns well. Two gold a cartload. And who’s going to cut it?'],
  ['Herzogin Theodora','Das findet sich, lieber Graf. Es findet sich immer jemand, der dankbar ist.','That will sort itself out, my dear count. One always finds someone who’s grateful.'],
  ['Graf Ferdinand','Stand da nicht etwas von Leuten?','Wasn’t there something about people?'],
  ['Herzogin Theodora','In der Urkunde nicht.','Not in the deed.'],['Graf Ferdinand','Ah. Dann ist es ja gut.','Ah. That’s all right, then.']],
 k8G2a:[['','Kael stellt den Fisch hin. Lady Adelheid sieht die Hand. Es ist keine Küchenhand, sie hat Schwielen vom Schwert. Sie sieht nicht auf. Sie legt nur ihre Serviette darüber, bis die Hand wieder fort ist.','Kael sets down the fish. Lady Adelheid sees the hand. It’s not a kitchen hand. It’s callused from a sword. She doesn’t look up. She just lays her napkin over it until the hand is gone.'],
  ['Lady Adelheid','Was für ein aufmerksamer Fisch. Ich glaube, er will heute noch etwas sagen.','What an attentive fish. I do believe it has something to say tonight.'],
  ['Herzogin Theodora','Ihr und Eure Einfälle, Adelheid. Das Kloster ist wie für Euch gemacht. Vierzig Morgen, ein Teich. Ihr könntet Rosen setzen.','You and your little notions, Adelheid. The monastery is just made for you. Forty acres, a pond. You could plant roses.']],
 k8G2b:[['','Kael stellt den Fisch hin. Lady Adelheid rückt den Teller, bis das Muster gerade liegt.','Kael sets down the fish. Lady Adelheid turns the plate until the pattern is straight.'],
  ['Lady Adelheid','Ein Kloster! Mit einem Teich! Sind da noch Mönche drin?','A monastery! With a pond! Are there still monks in it?'],
  ['Herzogin Theodora','Es wird vor der Übergabe gereinigt.','It will be cleaned before the handover.'],
  ['Lady Adelheid','Ach so. Ja. Natürlich.','Oh. Yes. Of course.'],['','Sie isst nichts. Sie zerteilt den Fisch nur, bis man ihn nicht mehr erkennt.','She doesn’t eat. She only cuts up the fish until it’s no longer recognizable.']],
 k8G3:[['','In der Mitte der Tafel sitzt König Severus. Er isst langsam und ordentlich. Er lässt nichts übrig, nicht einmal die Rinde vom Brot.','King Severus sits at the center of the table. He eats slowly and neatly. He leaves nothing, not even the crust of his bread.'],
  ['Gräfin Konstanze','Der Bergpass, Majestät? Was soll ein altes Haus wie meines mit so viel Schnee?','The Mountain Pass, Your Majesty? What is an old house like mine to do with so much snow?'],
  ['König Severus','Schließt ihn. Niemand soll mehr hinüber. Wer dort oben anklopft, dem ist nicht zu helfen.','Close it. No one is to cross it anymore. Those who knock up there are beyond help.'],
  ['','Die Gräfin legt das Messer sehr leise hin. Kael steht neben ihr und hört, dass sie den Atem anhält.','The countess puts her knife down very quietly. Standing next to her, Kael hears her holding her breath.',k8Ist('ssEfeu',1)],
  ['','Kael steht drei Schritte vom König entfernt. Severus nimmt sich Brot aus dem Korb, den Kael hält. Er bedankt sich nicht. Er sieht nur, wer da steht, und isst weiter.','Kael is three steps from the King. Severus takes bread from the basket Kael is holding. He doesn’t say thank you. He just sees who is standing there, and goes on eating.']],
 k8G4:[['','Alle rücken die Stühle zurecht. Kael stellt die Landkarte vor den König. Es wird geklatscht, der Zucker zittert.','Everyone straightens their chairs. Kael places the map before the King. There is applause, and the sugar trembles.'],
  ['Herzogin Theodora','Eure Majestät. Liebe Freunde. Der angenehme Teil.','Your Majesty. Dear friends. The pleasant part.'],
  ['','Severus nimmt das Messer. Er schneidet das Moor heraus und schiebt es Graf Ferdinand zu. Er schneidet sehr genau.','Severus takes the knife. He cuts out the bog and slides it over to Count Ferdinand. He cuts with great precision.'],
  ['','Er schneidet den Pass heraus, für Gräfin Konstanze. Er schneidet das Kloster heraus, für Lady Adelheid.','He cuts out the pass for Countess Konstanze. He cuts out the monastery for Lady Adelheid.'],
  ['Herzogin Theodora','Ich lese vor. „Morgenstein. Vierzig Morgen, ein Teich, gutes Dach. Unbewohnt.“','Allow me to read. “Morgenstein. Forty acres, a pond, a sound roof. Uninhabited.”'],
  ['','Kael hält noch den leeren Teller. {Er|Sie} stellt ihn ab. Es ist nicht laut. Aber ein Diener stellt an dieser Tafel nie etwas ab, wenn die Herzogin spricht.','Kael is still holding the empty tray. {He|She} puts it down. It isn’t loud. But at this table, a servant never puts anything down while the duchess is speaking.'],
  ['K','Das Dach tropft. In die Kammer von Frau Hermine.','The roof leaks. Into Mistress Hermine’s room.'],
  ['','Zwölf Gesichter drehen sich um. Zum ersten Mal an diesem Abend sieht jemand, wer da steht.','Twelve faces turn. For the first time that evening, someone sees who is standing there.'],
  ['Herzogin Theodora','Wer hat das Personal sprechen lassen?','Who let the staff speak?'],
  ['K','Ihr habt etwas ausgelassen. Ich lese weiter.','You left something out. I’ll go on reading.']],
 k8G4m:[['Minna','Lest laut. Ich halte Euch den Leuchter.','Read loudly. I’ll hold the candle for you.',k8Ist('ssNamen',1)]],
 // --- Die Namen ---
 k8Vk1:[['K','Morgenstein. Hermine, siebzig. Imme, sechs. Kilian, der die Suppe kocht. Elin, die das alles auswendig weiß. Zwei Kinder, die noch keinen Nachnamen haben, weil keiner mehr da ist, den man fragen kann.','Morgenstein. Hermine, seventy. Imme, six. Kilian, who cooks the soup. Elin, who knows all of this by heart. Two children without a last name, because there’s nobody left to ask.'],
  ['','Bei „sechs“ steht Lady Adelheid auf. Der Stuhl fällt um. Sie nimmt das Kloster aus Marzipan in beide Hände und setzt es auf die Karte zurück.','At “six”, Lady Adelheid stands up. Her chair falls over. She takes the marzipan monastery in both hands and puts it back on the map.'],
  ['Lady Adelheid','Ich habe schon einmal ein Bild bezahlt, ohne hinzusehen. Einmal reicht. Haus Rosenau nimmt nichts an.','I’ve already paid for one picture without looking at it. Once is enough. House Rosenau accepts nothing.',k8Ist('ssFenster',1)],
  ['Lady Adelheid','Ich wollte Rosen pflanzen. Zwischen... Nein. Haus Rosenau möchte das nicht.','I wanted to plant roses. Among... No. House Rosenau does not want this.',k8IstNicht('ssFenster',1)]],
 k8Vk0:[['K','Morgenstein. Hermine, siebzig. Imme, sechs. Kilian, der die Suppe kocht...','Morgenstein. Hermine, seventy. Imme, six. Kilian, who cooks the soup...'],
  ['','Lady Adelheid hält sich die Ohren zu. „Ich habe das Fenster zerschlagen“, sagt sie leise. „Ich wollte es doch nie wieder sehen.“ Sie sieht auf den Teller, bis Kael fertig ist.','Lady Adelheid covers her ears. “I smashed the window,” she says quietly. “I never wanted to see it again.” She stares at her plate until Kael has finished.']],
 k8Vp1:[['K','Der Bergpass. Wiltrud und Jasper, vom König selbst dort angesiedelt. Und elf, die weiterwollten und nicht mehr konnten.','The Mountain Pass. Wiltrud and Jasper, settled there by the King himself. And eleven people who wanted to go on and couldn’t.'],
  ['','Gräfin Konstanze sieht Kael an. Sie weiß genau, was für Leute das sind. In ihrem eigenen Haus schlafen einige davon hinter dem Efeu.','Countess Konstanze looks at Kael. She knows exactly who such people are. A few of them are asleep behind the ivy in her own house.',k8Ist('ssEfeu',1)],
  ['Gräfin Konstanze','Haus Rabenau ist dreihundert Jahre alt und hat noch nie eine Tür geschlossen, an die jemand klopft. Ich fange heute nicht damit an.','House Rabenau is three hundred years old and has never yet closed a door that someone was knocking on. I shan’t start today.'],
  ['','Sie schiebt den Pass mit einem einzigen Finger auf die Karte zurück.','With a single finger, she slides the pass back onto the map.']],
 k8Vp0:[['K','Der Bergpass. Wiltrud und Jasper, vom König selbst dort angesiedelt. Und elf...','The Mountain Pass. Wiltrud and Jasper, settled there by the King himself. And eleven...'],
  ['Gräfin Konstanze','Ich hatte auch einmal Gäste mit Namen. Dann hat jemand meine Tür gemeldet.','I once had guests with names, too. Then someone reported my door.'],
  ['','Sie sieht Kael dabei an. Sie rührt das Marzipan nicht an, aber sie steht auch nicht auf.','She looks at Kael as she says it. She doesn’t touch the marzipan, but she doesn’t stand up, either.']],
 k8Vm0:[['K','Das Irrmoor. Fenna. Onno. Tjark. Imke und ihre zwei Schwestern. Okko mit zwei K. Pelle, fast sechs.','The Misty Bog. Fenna. Onno. Tjark. Imke and her two sisters. Okko with two Ks. Pelle, almost six.'],
  ['Graf Ferdinand','Sehr hübsch. Und was zahlen die an Pacht?','Very pretty. And how much rent do they pay?'],
  ['','Er isst einen Löffel vom Moor. Es ist Pistazie. Es schmeckt ihm.','He eats a spoonful of bog. It’s pistachio. He likes it.']],
 k8Vb1:[['','Kael sieht zu Philippa. Sie hat schon ein altes Buch auf den Tisch gelegt, genau zwischen zwei Soßen.','Kael looks at Philippa. She has already placed an old book on the table, right between two sauces.'],
  ['Philippa','Das Bodenbuch der Krone. Kessel, geleert im Jahr 782. Erste Ernte halb. Zweite Ernte nichts. Danach Asche, bis heute. Es steht bei jedem Land dabei, das man genommen hat, ohne die Toten zu begraben.','The Crown’s soil register. Kessel, cleared in the year 782. First harvest, half. Second harvest, nothing. After that, ash, to this day. It says the same for every piece of land that was taken without burying the dead.'],
  ['K','In Weidenau wächst wieder etwas. Weil wir sie begraben haben. Mit Namen.','Things are growing in Weidenau again. Because we buried them. By name.',k8F('k6End')]],
 k8VbM:[['Graf Ferdinand','Nichts? Gar nichts? Nach zwei Jahren? Majestät, das ist ja ein Verlustgeschäft!','Nothing? Nothing at all? After two years? Your Majesty, that’s a losing proposition!'],
  ['','Er schiebt das Moor so schnell zurück, dass die Pistaziencreme überschwappt. Es ist nicht der schönste Grund. Er zählt trotzdem.','He pushes the bog back so quickly that the pistachio cream slops over. It’s not the noblest of reasons. It counts all the same.']],
 k8VbP:[['Gräfin Konstanze','Ich brauche kein Buch dafür. Aber es ist angenehm, wenn man Recht hat und es auch noch geschrieben steht.','I don’t need a book for that. But it’s pleasant to be right and have it in writing.'],['','Sie schiebt den Pass auf die Karte zurück.','She slides the pass back onto the map.']],
 k8VbK:[['Lady Adelheid','Rosen wachsen dort also auch nicht?','So roses won’t grow there, either?'],['','Sie versteht es nicht. Vielleicht will sie es nicht. Der Zuckerturm bleibt auf ihrem Teller.','She doesn’t understand. Perhaps she doesn’t want to. The sugar tower stays on her plate.']],
 k8Vb0:[['K','Geraubtes Land stirbt. In Kessel wächst seit dreißig Jahren nichts.','Stolen land dies. Nothing has grown in Kessel for thirty years.'],
  ['Herzogin Theodora','Und das steht wo?','And where is that written?'],
  ['','Im Bodenbuch der Krone. Aber das liegt wieder im Schrank des Königs, und Kael hat es selbst dorthin gebracht.','In the Crown’s soil register. But that’s back in the King’s cabinet, and Kael put it there {himself|herself}.',k8Ist('ssBuch',2)],
  ['','Philippa öffnet den Mund und schließt ihn wieder. Den Beweis dafür hat ihr Vater, weit draußen auf einem Leuchtturm.','Philippa opens her mouth and closes it again. Her father has the proof, far out in a lighthouse.',k8Nicht('ssBuch')],
  ['','Jemand lacht. Dann lachen alle, erleichtert, wie über einen gelungenen Scherz.','Somebody laughs. Then they all laugh, relieved, as if at a good joke.']],
 k8Vs1:[['K','Graf Ferdinand. Was steht auf Eurem Becher?','Count Ferdinand. What does it say on your cup?'],
  ['Minna','„Tilo.“ Der Junge von nebenan. Er hat ihn zur Taufe bekommen. Er hat immer hineingesungen, weil es so schön hallt.','“Tilo.” The boy next door. It was his christening cup. He always used to sing into it because of the echo.'],
  ['','Zwölf Leute sehen in ihre Becher. Man hört, wie Gräfin Adelgund ihren hinstellt. Sie braucht drei Versuche, so zittert ihre Hand.','Twelve people look into their cups. You can hear Countess Adelgund put hers down. Her hand shakes so badly that it takes her three tries.'],
  ['Gräfin Adelgund','Ferdinand. Gib das Moor zurück.','Ferdinand. Give back the bog.'],['Graf Ferdinand','Aber der Torf...','But the peat...'],['Gräfin Adelgund','Ferdinand!','Ferdinand!'],
  ['','Er gibt das Moor zurück.','He gives back the bog.']],
 k8Vs0:[['K','Wem hat das Silber gehört, aus dem Ihr trinkt?','Who owned the silver you’re drinking from?'],
  ['Herzogin Theodora','Mir. Es steht in der Rechnung.','I do. It’s on the bill.'],['','Niemand widerspricht. Die Küchenmädchen an der Wand sehen zu Boden.','Nobody objects. The kitchen maids along the wall look at the floor.']],
 k8Vs2:[['','An diesem Platz hat nie jemand aus den Bechern getrunken. Die Frage geht ins Leere.','Nobody in this seat ever drank from those cups. The question falls flat.']],
 k8Fertig:[['Herzogin Theodora','Genug! Der Nachtisch wird warm, und an meiner Tafel liest das Personal nicht vor.','Enough! Dessert is getting warm, and at my table the staff does not give readings.'],
  ['','Sie steht auf. In diesem Haus steht niemand auf, bevor sie aufsteht. Jetzt stehen drei Häuser gegen sie.','She stands up. In this house, nobody stands before she does. Now three houses stand against her.',()=>k8Haeuser()===3],
  ['','Sie steht auf. Ein paar Gäste schieben ihre Stühle leise von ihr weg.','She stands up. Some of the guests quietly move their chairs away from her.',()=>k8Haeuser()<3],
  ['','Aus dem Gehstock an ihrem Stuhl wird mit einem Griff ein Degen.','With one twist, the cane by her chair becomes a rapier.'],
  ['Herzogin Theodora','Hauswache! Entfernt das.','House guard! Remove that.']],
 k8Fertig2:[['','Da fliegt die Küchentür auf. Jemand wirft Kael das Schwert zu.','The kitchen door flies open. Someone throws Kael {his|her} sword.',()=>S.party.length>1],
  ['','Hildburg steht in der Küchentür und hält Kael mit zwei Topflappen das Schwert hin.','Hildburg is standing in the kitchen doorway, holding out Kael’s sword with two oven mitts.',()=>S.party.length<2],
  ['','Mit „Beim Namen nennen“ kann Kael die Wachen ansprechen, die Hildburg {ihm|ihr} genannt hat.','With “Call by Name”, Kael can speak to the guards Hildburg told {him|her} about.']],
 k8Sieg:[['','Der Degen rutscht unter die Tafel. Theodora steht in der Mitte ihres Saals. Acht Speere lehnen an der Wand, daneben sitzen acht Leute und essen die Suppe, die übrig war.','The rapier slides under the table. Theodora stands in the middle of her hall. Eight spears lean against the wall, and beside them sit eight people, eating the leftover soup.'],
  ['Herzogin Theodora','Warum tut denn keiner etwas?','Why isn’t anybody doing anything?'],
  ['','Niemand antwortet. Es ist die Frage, die an dieser Tafel in dreißig Jahren keiner gestellt hat.','Nobody answers. It’s the question no one has asked at this table in thirty years.'],
  ['','Dann legt jemand Messer und Gabel nebeneinander auf den Teller, ganz gerade.','Then someone lays knife and fork side by side on a plate, perfectly straight.'],
  ['König Severus','Hinaus. Alle. {Er|Sie} bleibt.','Out. All of you. {He|She} stays.']],
 // --- Severus ---
 k8Sev0:[['','Der Saal ist leer. Severus ist sitzen geblieben, die ganze Zeit. Sein Teller ist sauber, die Krone liegt neben dem Brotkorb.','The hall is empty. Severus never left his seat, not for a moment. His plate is clean. His crown lies next to the bread basket.'],
  ['König Severus','Setzt Euch. Ihr habt den ganzen Abend gestanden.','Sit down. You’ve been on your feet all evening.'],
  ['K','Ihr habt mich erkannt.','You recognized me.'],
  ['König Severus','Beim Brot. Ich sehe Leuten ins Gesicht. Das ist mein Beruf.','When you held the bread. I look people in the face. It’s my profession.'],
  ['K','Ihr tragt kein Siegel.','You don’t wear a seal.'],
  ['König Severus','Wozu? Ein König, der nicht sieht, was er tut, ist gefährlich.','What for? A king who can’t see what he’s doing is dangerous.'],
  ['K','Dann wisst Ihr, was in Weidenau war.','Then you know what happened in Weidenau.'],
  ['König Severus','Dreiundachtzig Leute. Eine Mühle. Guter Boden. Ich weiß es besser als Ihr, Kael. Ich hatte keinen Schleier vor den Augen.','Eighty-three people. A mill. Good soil. I know better than you do, Kael. There was no veil over my eyes.']],
 k8Sev1:[['K','Warum?','Why?'],
  ['','Er bricht das letzte Stück Brot in zwei gleiche Hälften. Er misst nach.','He breaks the last piece of bread into two equal halves. He checks that they match.'],
  ['König Severus','Im Hungerwinter war ich sieben. Von meinem Fenster sah man die Kathedrale. Abends standen Leute davor und klopften.','I was seven in the Hunger Winter. You could see the cathedral from my window. In the evening there were people standing outside it, knocking.'],
  ['König Severus','Ich habe sie gezählt. Siebenunddreißig. Ich konnte gerade erst so weit zählen, ich war sehr stolz.','I counted them. Thirty-seven. I had only just learned to count that far. I was very proud.'],
  ['König Severus','Am Morgen brauchte ich nicht mehr zu zählen.','In the morning there was no need to count anymore.'],
  ['K','Die Leute vor dem Tor. Ich kenne die Geschichte von der anderen Seite.','The people at the gate. I know the story from the other side.',()=>typeof rbHat==='function'&&rbHat(8)],
  ['','Einen Moment lang sitzt da ein Junge an einem Fenster. Dann ist es wieder der König.','For a moment, it’s a boy sitting there at a window. Then it’s the King again.'],
  ['König Severus','Ich habe meinen Vater gefragt, warum keiner aufmacht. Er sagte: Weil es nicht für alle reicht. Einer muss auswählen. Und wer auswählt, darf nicht wegsehen. Ich sehe nie weg.','I asked my father why nobody opened the gate. He said: Because there isn’t enough for everyone. Someone has to choose. And the one who chooses must not look away. I never look away.'],
  ['K','Ihr habt Korn für fünf Winter.','You have grain for five winters.'],
  ['','Severus antwortet nicht. Er sieht auf die zwei Hälften Brot. Es ist sehr lange still.','Severus doesn’t answer. He looks at the two halves of bread. The silence lasts a very long time.'],
  ['K','Es reicht. Es hat die ganze Zeit gereicht. Ihr zählt noch immer von dem Fenster aus.','There’s enough. There’s been enough all along. You’re still counting from that window.'],
  ['König Severus','Ihr hattet eine Ausrede, Kael. Ich habe jeden Einzelnen gesehen. Glaubt Ihr, das kann man jetzt noch anders nennen?','You had an excuse, Kael. I saw every single one of them. Do you think I can still call it by another name now?']],
 k8Sev2:[['','Er schiebt ein Blatt über den Tisch. Es trägt sein Siegel aus Wachs, das einzige, das er je benutzt. Eine lange Liste. Dörfer, Zahlen, Häuser. Hinter Weidenau ein Haken.','He slides a sheet of paper across the table. It bears his wax seal, the only kind he ever uses. A long list. Villages, numbers, noble houses. There’s a check mark next to Weidenau.'],
  ['König Severus','Die Vergabe. Alles, was war, und alles, was kommt. Nehmt es. Ihr habt heute gewonnen, also handeln wir.','The Granting. Everything that was, and everything to come. Take it. You won tonight, so let’s bargain.'],
  ['König Severus','Verbrennt sie hier, an dieser Kerze, und niemand erfährt davon. Dann streiche ich die drei Orte. Auf mein Wort. Ich habe es noch nie gebrochen, das ist ja das Schlimme.','Burn it here, at this candle, and nobody ever hears of it. Then I’ll strike out the three places. You have my word. I’ve never broken it. That’s the terrible thing about it.',()=>S.flags.auW!=='k'],
  ['König Severus','Verbrennt sie hier, an dieser Kerze, und niemand erfährt davon. Dann streiche ich die drei Orte. Mein Wort hattet Ihr schon einmal, am Südtor. Ich weiß, was es wert war. Darum streiche ich sie vor Euren Augen.','Burn it here, at this candle, and nobody ever hears of it. Then I’ll strike out the three places. You had my word once before, at the south gate. I know what it was worth. So I’ll strike them out in front of you.',()=>S.flags.auW==='k'],
  ['K','Und wenn ich sie mitnehme?','And if I take it with me?'],
  ['König Severus','Dann liest die ganze Stadt, wovon sie satt geworden ist. Und ich bin sehr schlecht darin, mich zu schämen. Ich werde Reiter schicken.','Then the whole city will read what’s been filling its belly. And I’m very bad at being ashamed. I’ll send riders.']],
 k8Brennt:[['','Kael hält das Blatt in die Flamme. Es brennt gut, es ist teures Papier. Der Haken hinter Weidenau verschwindet zuletzt.','Kael holds the sheet to the flame. It burns well. It’s expensive paper. The check mark next to Weidenau is the last thing to go.'],
  ['','Severus streicht drei Zeilen aus einem kleinen schwarzen Buch. Er macht es ordentlich, mit einem Lineal.','Severus crosses out three lines in a small black book. He does it neatly, with a ruler.'],
  ['König Severus','Erledigt. Seht Ihr? So wählt man aus. Hundertfünfundfünfzig, die leben. Und eine Wahrheit, die es nicht tut.','Done. You see? That’s how one chooses. A hundred and fifty-five who live. And one truth that doesn’t.'],
  ['K','Ich bin nicht wie Ihr.','I’m not like you.'],['König Severus','Nein. Ihr werdet schlecht schlafen.','No. You’ll sleep badly.']],
 k8Nimmt:[['','Kael faltet das Blatt zusammen und steckt es zu den drei Listen mit den Namen.','Kael folds the sheet and tucks it in with the three lists of names.'],
  ['K','Sie sollen es lesen. Alle. Dann kann keiner mehr sagen, er hätte es nicht gewusst.','Let them read it. Everyone. Then nobody will be able to say they didn’t know.'],
  ['König Severus','Sie haben es gewusst. Sie werden Euch hassen, weil sie es jetzt auch noch lesen müssen.','They knew. They’ll hate you for making them read it, too.']],
 k8Turm:[['König Severus','Noch etwas. Vom Sternenturm aus sieht man nachts die Lichter in den Dörfern. Jemand zählt sie für mich. Seit Jahren, jede Nacht.','One more thing. At night, from the Star Tower, you can see the lights in the villages. Someone counts them for me. Every night, for years.'],
  ['König Severus','Wenn irgendwo eins dazukommt, weiß ich es am Morgen.','Whenever a new one appears, I know by morning.'],
  ['','Er setzt die Krone auf. Dann isst er die eine Hälfte vom Brot. Die andere lässt er liegen.','He puts on his crown. Then he eats one half of the bread. He leaves the other.']],
 k8PhBrennt:[['','In der Gasse wartet Philippa. Sie sieht auf Kaels Hände. An den Fingern ist Asche.','Philippa is waiting in the lane. She looks at Kael’s hands. There’s ash on {his|her} fingers.'],
  ['Philippa','Sagt mir, dass das eine Abschrift war.','Tell me that was a copy.'],
  ['K','Die drei Orte sind gestrichen. Er hat sein Wort gegeben.','The three places have been struck out. He gave his word.',()=>S.flags.auW!=='k'],
  ['K','Die drei Orte sind gestrichen. Diesmal habe ich zugesehen.','The three places have been struck out. This time I watched him do it.',()=>S.flags.auW==='k'],
  ['Philippa','Und die anderen auf der Liste? Die davor? Die danach?','And the others on the list? The ones before? The ones after?'],
  ['','Kael sagt nichts. Philippa steigt in ihre Kutsche. Diesmal wartet sie auf den Tritt.','Kael says nothing. Philippa gets into her carriage. This time she waits for the step.'],
  ['Philippa','Ihr habt hundertfünfundfünfzig Menschen gerettet. Ich weiß das. Ich möchte nur eine Weile nicht mit Euch reden.','You saved a hundred and fifty-five people. I know that. I just don’t want to talk to you for a while.']],
 k8PhK:[['Philippa','Der Tee ist kalt. Nein, setzt Euch nicht.','The tea is cold. No, don’t sit down.']],
 k8PhD:[['Philippa','Es hängt an jeder Tür. Auch an meiner. Haus Lindenfels steht zweimal darauf, unter meinem Großvater. Ich habe es nicht abgenommen.','It’s on every door. Mine, too. House Lindenfels is on it twice, under my grandfather. I haven’t taken it down.']],
 // --- Drucken ---
 k8Druck0:[['','In der Gasse wartet Philippa. Sie liest die erste Zeile, dann die zweite. Dann sagt sie nur noch: „Handwerkerviertel. Jetzt.“','Philippa is waiting in the lane. She reads the first line, then the second. Then all she says is: “Craftsmen’s Quarter. Now.”']],
 k8Druck1:[['Liesbeth','Ich habe den ganzen Abend neben der Presse gesessen. Irgendwann musste ja jemand mit etwas Wahrem kommen.','I’ve been sitting next to the press all evening. Sooner or later someone had to turn up with something true.'],
  ['','Sie liest das Blatt einmal. Dann setzt sie es, so schnell, dass die Buchstaben klappern wie Regen.','She reads the sheet once. Then she sets it, so fast that the letters clatter like rain.'],
  ['K','Du machst gar keinen Fehler.','You’re not making any mistakes.'],
  ['Liesbeth','Doch. Einen. Unten.','I am. One. At the bottom.'],
  ['','Unten steht: „Gedruckt von Liesbeth.“ Das darf eigentlich niemand wissen.','At the bottom it says: “Printed by Liesbeth.” Nobody is supposed to know that.']],
 k8Druck2:[['','Die Druckerei ist dunkel. Der Setzkasten ist abgeschlossen, Kael bricht das Schloss mit dem Schwertgriff auf.','The print shop is dark. The type case is locked. Kael breaks the lock with the hilt of {his|her} sword.',k8Ist('hvBogen',2)],
  ['','Die Druckerei ist dunkel. Niemand ist da. Nur die Presse, der Setzkasten und eine sehr lange Liste.','The print shop is dark. Nobody’s there. Only the press, the type case and a very long list.',()=>S.flags.hvBogen!==2],
  ['','Kael setzt jeden Buchstaben einzeln. Die Finger werden schwarz. „Weidenau“ steht zuerst verkehrt herum da, und Kael fängt noch einmal an.','Kael sets every letter by hand. {His|Her} fingers turn black. “Weidenau” comes out backwards at first, and Kael starts over.'],
  ['','Als der erste Bogen trocken ist, steht im Hof ein alter Mann mit einer Laterne. Meister Pankraz. Er sieht den Bogen an und dann Kael. Dann geht er zur Presse und hilft.','By the time the first sheet is dry, an old man with a lantern is standing in the yard. Master Pankraz. He looks at the sheet, then at Kael. Then he goes over to the press and helps.']],
 k8Druck3:[['','Vor dem Morgengrauen hängt die Liste an jeder Tür von Aurenhall. Auf dem Markt lesen Kinder sie denen vor, die es nie gelernt haben.','Before dawn, the list hangs on every door in Aurenhall. In the market square, children read it to those who never learned how.'],
  ['','Es ist sehr still in der Stadt. Dann gehen die Fenster auf, eins nach dem anderen.','The city is very quiet. Then the windows open, one after another.'],
  ['','Und dann hört man Hufe. Viele. Sie reiten nach Norden, über den Pass.','And then there are hoofbeats. A great many. They’re riding north, over the pass.'],
  ['K','Morgenstein. Er schickt sie nach Morgenstein!','Morgenstein. He’s sending them to Morgenstein!']],
 k8Kl0:[['','Vor dem Klostertor brennen Fackeln. Königliche Ritter, zwei Reihen tief. Das Tor steht weit offen.','Torches are burning outside the monastery gate. Royal knights, two rows deep. The gate stands wide open.'],
  ['Königlicher Ritter','Schließt wenigstens das Tor, Mutter! Dann können wir sagen, es ging nicht!','At least close the gate, Mother! Then we could say we couldn’t get in!'],
  ['Mutter Oda','Vor vierzig Jahren war ein Tor zu, und ich stand auf der falschen Seite davon. Dieses hier bleibt offen.','Forty years ago a gate was shut, and I was standing on the wrong side of it. This one stays open.'],
  ['K','Dann stelle ich mich hinein.','Then I’ll stand in it.']],
 k8Kl1:[['','Die erste Reihe liegt im Schnee und stöhnt. Die zweite sieht auf ein nasses Blatt Papier, das einer von ihnen aus der Stadt mitgebracht hat.','The first row lies groaning in the snow. The second row is looking at a wet sheet of paper that one of them has brought along from the city.'],
  ['Königlicher Ritter','Hier steht Birkenfurt. „Vergabe im nächsten Frühjahr.“ Ich bin aus Birkenfurt.','It says Birkenfurt here. “To be granted next spring.” I’m from Birkenfurt.'],
  ['','Er steigt vom Pferd. Zwei andere auch. Der Rest zieht die Schwerter, aber langsamer als vorhin.','The knight dismounts. So do two others. The rest draw their swords, but more slowly than before.']],
 k8Kl2:[['','Als es hell wird, ist der Hof voller Leute mit Schneeschaufeln und Suppenkellen. Keiner davon hat sich versteckt.','When it grows light, the yard is full of people with snow shovels and soup ladles. Not one of them has hidden.'],
  ['Novizin Elin','Hundertsechs. Ich habe nachgezählt. Und drei Ritter, die lerne ich noch.','A hundred and six. I counted again. And three knights. I’ll learn those next.'],
  ['Mutter Oda','Es ist zugig, wenn ein Tor die ganze Nacht offen steht. Ich hatte vergessen, wie schön das ist.','It’s drafty when a gate stands open all night. I’d forgotten how lovely that is.']],
 k8Ende:[['K','Auf dem Sternenturm zählt jemand die Lichter. Dann weiß er auch, wann eins ausgeht.','Someone on the Star Tower is counting the lights. Then he also knows when one goes out.'],
  ['Lyra','Kael. Schilfgrund hat gerade erst wieder angefangen, seine Laternen anzuzünden.','Kael. Schilfgrund has only just started lighting its lanterns again.',()=>has('lyra')],
  ['K','Schilfgrund zündet jeden Abend vierunddreißig Laternen an. Wir gehen auf diesen Turm.','Schilfgrund lights thirty-four lanterns every evening. We’re going up that tower.',()=>!S.flags.turmTop],
  ['K','Ich war dort oben und habe nur die Sterne gesehen. Ich hätte nach unten sehen sollen.','I was up there, and all I saw was the stars. I should have looked down.',()=>!!S.flags.turmTop]],
 // --- Danach ---
 k8Saal:[['','Die Tafel ist abgeräumt. Auf dem Tuch ist ein grüner Fleck aus Pistazie. Er geht nicht mehr heraus.','The table has been cleared. There’s a green pistachio stain on the cloth. It won’t come out.']],
 k8Zettel:[['','„Die Vergabe. Weidenau, 83 Leute, an die Krone. Kessel, 212 Leute, an niemanden mehr.“ So geht es weiter bis zum unteren Rand. Darunter hat jemand mit Kohle geschrieben: „Hab ich gegessen.“','“The Granting. Weidenau, 83 people, to the Crown. Kessel, 212 people, to no one anymore.” It goes on like that to the bottom of the page. Underneath, someone has written in charcoal: “I ate that.”']],
 k8DomB:[['','Vor den Säulen der Kathedrale stehen Leute. Bäcker, Wäscherinnen, ein Drucker mit schwarzen Händen. Sie haben keine Waffen. Jeder hält ein Blatt Papier.','People are standing among the pillars of the cathedral. Bakers, washerwomen, a printer with black hands. They have no weapons. Each of them is holding a sheet of paper.'],
  ['Marktfrau','Wir haben gelesen. Den Wächter da rechts übernehmen wir. Der ist mein Neffe.','We’ve read it. We’ll take care of the sentinel on the right. He’s my nephew.'],
  ['','Hinter ihnen klirrt es. Der König hat seine Ritter auch hierher geschickt, und die sind wütend.','Something clanks behind them. The King has sent his knights here as well, and they’re furious.']],
 k8DomV:[['','Vor der Kathedrale steht heute keine Stadtwache. Der König hat sie nach Hause geschickt.','There’s no city watch outside the cathedral today. The King has sent them home.'],
  ['','Auf dem Platz gehen die Leute einkaufen. Einer nickt Kael zu und weiß nicht, warum {er|sie} so aussieht.','People in the square are doing their shopping. One of them nods at Kael and has no idea why {he|she} looks like that.'],
  ['K','Dann eben allein.','Alone, then.',()=>S.party.length<2],['K','Dann eben nur wir.','Just us, then.',()=>S.party.length>1]]
});

/* ---------- Beginn ---------- */
async function k8Titel(){await kapKarte(gT(`Kapitel 8 von ${KAP_N}`),gT('Die Vergabe'),8)}
// Ein freies Feld neben Kael, damit Philippa nicht in einer Wand steht
function k8Neben(){const E=ents();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=S.x+a,y=S.y+b;if(!solidAt(x,y)&&!E.some(e=>e.x===x&&e.y===y)&&!(MAPS[S.map].exits||[]).some(e=>e.x===x&&e.y===y))return{map:S.map,x,y}}return null}
async function k8Beginn(alt){
  const f=S.flags;
  if(S.ng>0&&await ask('Neues Spiel+: Das Kapitel „Die Vergabe“ spielen?',['Spielen','Überspringen'])===1){f.k8Skip=1;save();return}
  f.k8=1;if(alt)f.k8Alt=1;healAll();await k8Titel();if(!alt)K8PHIL=k8Neben();await fadeTo(0,600);
  try{await sz('k8Anfang');await sz('k8Anfang2')}finally{if(K8PHIL){await fadeTo(1,300);K8PHIL=null;await fadeTo(0,300)}}
  save();
}
async function k8AltStart(){
  await sz('k8AltPhil');
  if(await ask('Das Kapitel „Die Vergabe“ jetzt spielen?',['Zuhören','Später'])!==0)return sz('k8AltZu');
  return k8Beginn(true);
}

/* ---------- Die Namen holen ---------- */
async function k8Name(k,...szenen){
  for(const z of szenen)await sz(z);
  S.flags[k]=1;sfx('ok');toast(`Listen mit Namen: ${k8Orte()} von 3`);
  if(k8Orte()===3){S.flags.k8=2;healAll();await sz('k8Alle')}
  save();
}
const k8Will=k=>k8Aktiv()&&k8N()===1&&!S.flags[k];
async function mdFenna(){
  const f=S.flags;
  if(!f.mdFe){f.mdFe=1;await sz('mdFe0');if(!k8Will('k8nM'))return}
  if(k8Will('k8nM'))return k8Name('k8nM','mdFeN','mdFeN2');
  if(f.k8End)return szReihe('mdFeE',['mdFeE1','mdFe2']);
  return f.k8nM?sz('mdFeD'):szReihe('mdFe',['mdFe1','mdFe2']);
}

/* ---------- Ein Tag in Aurenhall ---------- */
async function k8Tag(){if(S.flags.k8W&&S.flags.k8S&&k8N()===2){S.flags.k8=3;S.flags.k8c=0;healAll();await sz('k8Bereit')}save()}
async function k8Werkstatt(){
  const f=S.flags;
  if(!f.k8W)await sz('k8Ku0');
  return go('siegelwerk',8,11);
}
async function k8Kunigunde(){
  const f=S.flags;
  if(f.k8W)return sz(f.k8End?'k8KuE':'k8Ku9');
  await sz('k8Ku1');
  await sz(await ask('Was antwortet Kael?',['Was {er|sie} gesehen hat','Von der Schürze in Weidenau'])===1?'k8KuB':'k8KuA');
  await sz('k8Ku2');f.k8W=1;sfx('ok');return k8Tag();
}
async function k8Schuerze(wo){await sz(wo);S.flags.k8S=1;sfx('ok');toast('Erhalten: eine Schürze');return k8Tag()}
const k8VeroDa=()=>!!S.flags.mvEnde&&!mvFort();

/* ---------- Das Festmahl ---------- */
// Wer an der Tafel sitzt: [Feld, Figur, Name]. Gang 1 bis 3 gehören zu bestimmten Plätzen, der Nachtisch zum König
const K8_GAST=[[11,'ssferdinand','Graf Ferdinand'],[12,'feadelgund','Gräfin Adelgund'],[13,'hofdame','Lady Adelheid'],[15,'severus','König Severus'],[17,'theodora','Herzogin Theodora'],[19,'sskonstanze','Gräfin Konstanze'],[20,'ssphilippa','Philippa']];
const K8_PLATZ=[11,13,19,15];
async function k8Hinein(){
  const n=k8N();if(S.flags.k8End)return sz('k8HintenE').then(()=>go('hohenlicht',4,11));
  if(n<3)return sz('k8HintenZu');
  if(!S.flags.k8rein){S.flags.k8rein=1;await sz('k8Rein')}
  await go('hohenlicht',4,11);
}
async function k8Hildburg(){
  const f=S.flags;if(f.k8End)return sz('k8HiE');
  if(!f.k8hi){f.k8hi=1;await sz('k8Hi1');await sz('k8Hi2');save();return}
  return sz('k8HiT');
}
async function k8Anrichte(){
  const f=S.flags;if(!f.k8hi)return k8Hildburg();
  if(f.k8t)return sz('k8Voll');
  await sz('k8Nimm'+(f.k8c+1));f.k8t=1;sfx('ok');save();
}
async function k8Tafel(x){
  const f=S.flags,c=f.k8c||0;
  if(k8N()!==3)return sz('k8Saal');
  if(c===4)return k8Lesen();if(c>=5)return k8Kampf();
  if(!f.k8t)return sz('k8Leer0');
  if(Math.abs(x-K8_PLATZ[c])>(c===3?1:0))return sz('k8Falsch');
  f.k8t=0;f.k8c=c+1;save();
  if(c===0)return sz('k8G1');if(c===1)return sz(f.ssFenster===1?'k8G2a':'k8G2b');if(c===2)return sz('k8G3');
  return k8Lesen();
}
/* Für jeden Ort sucht man aus, was man sagt. Welcher Satz wen erreicht, hängt am Gast und an den Nebenaufgaben:
   Graf Ferdinand hört auf Verluste (Bodenbuch) und auf seine Frau (Silber), Lady Adelheid und Gräfin Konstanze auf Namen. */
const K8_ORT=[['Kloster Morgenstein, für Lady Adelheid. Was sagt Kael?',2,()=>S.flags.ssFenster!==2?'k8Vk1':'',()=>'','k8Vk0','k8VbK'],
  ['Der Bergpass, für Gräfin Konstanze. Was sagt Kael?',4,()=>S.flags.ssEfeu!==2?'k8Vp1':'',()=>S.flags.ssBuch===1?'k8VbP':'','k8Vp0',''],
  ['Das Irrmoor, für Graf Ferdinand. Was sagt Kael?',1,()=>'',()=>S.flags.ssBuch===1?'k8VbM':'','k8Vm0','']];
async function k8Lesen(){
  const f=S.flags;f.k8h=0;await sz('k8G4');await sz('k8G4m');
  for(const[frage,bit,namen,buch,namen0,buch0]of K8_ORT){
    const r=Math.max(0,await ask(frage,['Die Namen vorlesen','Fragen, was das Land trägt','Nach dem Silber fragen']));
    if(r===0){const g=namen();await sz(g||namen0);if(g)f.k8h|=bit}
    else if(r===1){if(S.flags.ssBuch!==1)await sz('k8Vb0');else{await sz('k8Vb1');const g=buch();await sz(g||buch0);if(g)f.k8h|=bit}}
    else if(f.ssNamen===1&&bit===1){await sz('k8Vs1');f.k8h|=bit}
    else await sz(f.ssNamen===1?'k8Vs2':'k8Vs0');
  }
  f.k8c=5;await sz('k8Fertig');await sz('k8Fertig2');save();return k8Kampf();
}
async function k8Kampf(){
  const f=S.flags,w=Math.max(1,3-k8Haeuser());healAll();
  const ids=w===3?['k8hauswache','theodora','k8hauswache','k8hauswache']:w===2?['k8hauswache','theodora','k8hauswache']:['theodora','k8hauswache'];
  if(await battle(ids,{boss:1,noFlee:1,intro:'Herzogin Theodora bittet zum letzten Gang!'})!=='win')return;
  await sz('k8Sieg');await fadeTo(1,600);f.k8=4;healAll();placePlayer(15,9);S.dir=0;await fadeTo(0,900);save();
}

/* ---------- Severus und die Entscheidung ---------- */
async function k8Severus(){
  const f=S.flags;await sz('k8Sev0');await sz('k8Sev1');await sz('k8Sev2');
  const r=await ask('Was tut Kael mit der Liste?',['Mitnehmen und drucken','An der Kerze verbrennen']);
  if(r===1){f.k8Wahl=2;await sz('k8Brennt')}else{f.k8Wahl=1;await sz('k8Nimmt')}
  await sz('k8Turm');await fadeTo(1,700);S.map='sonnenseite';placePlayer(16,1);S.dir=1;K8PHIL={map:'sonnenseite',x:17,y:1};BGM=null;await fadeTo(0,700);
  try{await sz(r===1?'k8PhBrennt':'k8Druck0')}finally{K8PHIL=null}
  if(r===1)return k8Ende();
  f.k8=5;save();
}
async function k8Presse(){
  const f=S.flags;await sz(f.hvBogen===1?'k8Druck1':'k8Druck2');
  await fadeTo(1,800);for(let i=0;i<6;i++){sfx('hit');await sleep(300)}await fadeTo(0,900);
  f.k8=6;healAll();await sz('k8Druck3');save();
}
async function k8Tor(){
  await sz('k8Kl0');
  if(await battle(['kritter','kritter','kritter'],{noFlee:1,intro:'Königliche Ritter reiten gegen das Tor!'})!=='win')return;
  await sz('k8Kl1');
  if(await battle(['kritter','kritter'],{noFlee:1,intro:'Der Rest der Ritter greift an!'})!=='win')return;
  await fadeTo(1,800);healAll();await fadeTo(0,900);await sz('k8Kl2');return k8Ende();
}
async function k8Ende(){
  const f=S.flags;await sz('k8Ende');f.k8=6;f.k8End=1;healAll();await gainGear('k8ring','Gefunden');
  await Nar(!f.turmTop?'Ziel: Die Spitze des Sternenturms am Bergpass.':'Ziel: die Kathedrale des Lichts in Aurenhall.');save();
}

/* ---------- Figuren und Dinge ---------- */
function k8Ents(a){
  const f=S.flags,m=S.map,n=k8N(),an=k8Aktiv(),end=!!f.k8End,p=(id,x,y,o)=>a.push({id,x,y,...o}),s=k=>()=>sz(k),r=(id,k)=>()=>szReihe(id,k),nar=t=>()=>Nar(t),
    breit=(id,x,y,b,o)=>{p(id,x,y,{...o,b});for(let i=1;i<b;i++)p(id+'_'+i,x+i,y,{spot:1,talk:o.talk})},rede=(id,talk)=>{const e=a.find(e=>e.id===id);if(e)e.talk=talk;return!!e},frei=(x,y)=>!a.some(e=>e.x===x&&e.y===y)&&!(S.x===x&&S.y===y);
  if(K8PHIL&&K8PHIL.map===m)p('k8phil',K8PHIL.x,K8PHIL.y,{look:'ssphilippa',talk:()=>{}});
  if(m==='schilfgrund'){
    const nacht=nightA()>.2?1:0,auf=nacht||end;
    // Die Laternen stehen im Wasser neben den Stegen
    p('mdlat1',4,6,{prop:'mdlaternen',nacht:auf,talk:s('mdLat')});p('mdlat2',14,6,{prop:'mdlaternen',nacht:auf,talk:s('mdLat')});p('mdlat3',3,12,{prop:'mdlaternen',nacht:auf,talk:s('mdLat')});
    p('mdfenna',10,9,{look:'mdfenna',ortsname:'Schilfgrund',talk:mdFenna});
    p('mdonno',13,10,{look:'mdonno',talk:end?s('mdOnE'):r('mdOn',['mdOn','mdOn2'])});p('mdtorf1',14,10,{prop:'mdtorf',talk:nar('Torf, sauber gestapelt. Zwischen zwei Ziegeln steckt ein Apfel zum Trocknen.')});p('mdtorf2',14,8,{prop:'mdtorf',talk:nar('Torf, sauber gestapelt.')});
    p('mdtjark',2,11,{look:'mdtjark',talk:r('mdTj',['mdTj','mdTj2'])});p('mdreuse',8,12,{prop:'mdreuse',talk:nar('Eine Reuse aus Schilf. Darin sitzt ein Aal und tut, als wäre er ein Stock.')});
    p('mdimke',20,5,{look:'mdimke',talk:r('mdIm',['mdIm','mdIm2'])});p('mdokko',18,12,{look:'mdokko',talk:s('mdOk')});
    p('mdpelle',9,14,{look:'mdpelle',talk:r('mdPe',['mdPe','mdPe2'])});
    p('mdalmut',8,8,{look:'almut',talk:s(k8Almut()?'mdAl':'mdFrau')});
    if(k8Bertold())p('mdbertold',12,8,{look:'einsiedler',talk:s('mdBe')});
    breit('mdtisch',7,14,2,{prop:'mdtisch',talk:s('mdTisch')});
    for(const[i,x,y,t]of[[1,4,4,'Imkes Haus. Drinnen streiten drei Schwestern darüber, wer das Schilf geschnitten hat.'],[2,17,4,'An der Tür hängen kleine Stiefel. Sie sind nass.'],[3,4,10,'Tjarks Haus. Es riecht nach Rauch und nach Aal.'],[4,17,11,'Okkos Haus. Auf der Schwelle steht: „Laut klopfen.“']])p('mdt'+i,x,y,{spot:1,talk:nar(t)});
  }
  else if(m==='moor'){
    if(k8Moordorf()){if(frei(18,3))p('mdmonno',18,3,{look:'mdonno',talk:s('mdMoorOn')});if(frei(20,11))p('mdmimke',20,11,{look:'mdimke',talk:s('mdMoorIm')})}
    else if(S.seal)p('mdschilf',16,0,{spot:1,talk:s('mdSchilf')});
  }
  else if(m==='pass'){
    if(k8Will('k8nP')){const t=()=>k8Name('k8nP','k8Runa');if(!rede('bergf',t))p('k8runa',9,13,{look:'sbaeuerin',talk:t})}
  }
  else if(m==='kloster'){
    if(k8Will('k8nK')){const t=()=>k8Name('k8nK','k8Elin');if(!rede('klelin',t))p('k8elin',9,13,{look:'elin',talk:t})}
    if(an&&n===6)for(const x of[8,9,11,12])if(frei(x,14))p('k8kr'+x,x,14,{look:'koenigsritter',talk:k8Tor});
  }
  else if(m==='domviertel'){
    if(an&&n===2&&!f.k8W||f.k8W){rede('dvwerk',k8Werkstatt);if(f.k8W)a.splice(0,a.length,...a.filter(e=>e.id!=='dvkunigunde'));else rede('dvkunigunde',k8Werkstatt)}
  }
  else if(m==='siegelwerk'){
    breit('swofen',2,5,2,{prop:'swofen',talk:s('k8SwO')});breit('swbank',7,6,3,{prop:'swbank',talk:s('k8SwB')});
    breit('swregal1',5,4,3,{prop:'swregal',halb:end,talk:s('k8SwR')});breit('swregal2',10,4,3,{prop:'swregal',halb:end,talk:s('k8SwR')});
    breit('swkisten',13,8,2,{prop:'swkisten',talk:nar('Kisten mit Futter aus Samt. In jede passt genau ein kleines Siegel. Auf dem Deckel ist Platz für einen Namen, aber es steht keiner da.')});
    p('swkuni',8,8,{look:'dvkunigunde',talk:k8Kunigunde});
    p('swsilber1',4,7,{look:'k8silber',talk:s('k8Sil')});p('swsilber2',12,6,{look:'k8silber',talk:s('k8Sil2')});
  }
  else if(m==='stadt'){
    if(an&&n===2&&!f.k8S&&k8VeroDa()){const t=()=>k8Schuerze('k8Vero');for(const e of a)if(e.id==='veronika'||/^mvtisch/.test(e.id))e.talk=t}
    if(f.k8Wahl===1&&n>=6)for(const[i,x]of[[0,3],[1,5],[2,22],[3,24]])p('k8zettel'+i,x,14,{prop:'k8liste',flach:1,talk:s('k8Zettel')});
  }
  else if(m==='sonnenseite'){
    if(k8AltDa())p('k8philalt',12,10,{look:'ssphilippa',talk:k8AltStart});
    if(an&&n===2&&!f.k8S)for(const e of a)if(/^sswaesche/.test(e.id)||e.id==='ssburga')e.talk=()=>k8Schuerze('k8Leine');
    if(f.k8||f.k8Skip)p('k8tuer',16,2,{prop:'k8hinten',auf:an&&n>=3||end,talk:k8Hinein});
    if(f.k8Wahl===1&&n>=6)p('k8zettel',5,12,{prop:'k8liste',flach:1,talk:s('k8Zettel')});
  }
  else if(m==='sslinden'){if(f.k8Wahl===2)rede('ssphilippa',s('k8PhK'));else if(f.k8Wahl===1&&n>=6)rede('ssphilippa',s('k8PhD'));else if(an&&n<3)rede('ssphilippa',s('k8PhW'))}
  else if(m==='handwerk'){if(an&&n===5)for(const e of a)if(/^hwpresse/.test(e.id)||e.id==='hwliesbeth'||e.id==='hwpankraz')e.talk=k8Presse}
  else if(m==='hohenlicht'){
    const c=f.k8c||0,mahl=an&&n===3,t=mahl?k8Kampf:s('k8Saal');
    // Küche
    breit('hhherd',2,4,2,{prop:'swofen',talk:nar('Ein Herd, so groß wie eine Kammer. Darauf stehen neun Töpfe. Der kleinste ist für das Personal.')});breit('hhpfannen',5,3,2,{prop:'sspfannen',talk:nar('Kupferpfannen. In jeder sieht man sein eigenes Gesicht, ein bisschen zu breit.')});
    breit('hhanrichte',2,8,3,{prop:'hhanrichte',n:mahl?Math.max(0,4-c-(f.k8t||0)):0,talk:mahl&&c<4?k8Anrichte:nar('Die Anrichte. Alles ist abgewaschen.')});
    p('hhildburg',5,6,{look:'k8koechin',talk:k8Hildburg});p('hhmehl',1,6,{prop:'ssmehl',talk:nar('Ein Fass Mehl.')});
    if(f.ssNamen===1)p('hhminna',6,10,{look:'ssminna',talk:s('k8MiK')});else p('hhmagd',6,10,{look:'ssbertha',talk:s('k8Fremd')});
    // Saal
    for(const[i,x]of[[0,11],[1,18],[2,22]])breit('hhf'+i,x,3,2,{prop:'ssfenster',v:1,talk:nar('Hohe Fenster. Man sieht die ganze Stadt, wenn man will.')});
    p('hhbild',15,3,{prop:'ssbild',talk:nar('Ein Hohenlicht aus alter Zeit. Er sieht aus, als hätte jemand den falschen Löffel genommen.')});
    for(let i=0;i<10;i++)p('hhtafel'+(i||''),11+i,7,i?{spot:1,talk:()=>k8Tafel(11+i)}:{prop:'hhtafel',b:10,gang:mahl?Math.min(4,c):0,weg:c>=5?7&~(((f.k8h||0)&1)|((f.k8h||0)&2)|((f.k8h||0)&4)):0,leer:!mahl,talk:()=>k8Tafel(11)});
    if(mahl)for(const[x,look,wer]of K8_GAST)p('hhg'+x,x,6,{look,talk:c>=5?k8Kampf:f.k8t?()=>k8Tafel(x):nar(`${wer} sieht nicht auf.`)});
    if(mahl)for(const[i,x,y]of[[0,10,5],[1,24,5],[2,24,8],[3,10,10]])p('hhw'+i,x,y,{look:'k8wache',talk:nar('Die Wache sieht geradeaus. Der Magen knurrt.')});
    if(an&&n===4){p('hhsev',15,6,{look:'severus',talk:k8Severus});for(const e of a)if(/^hhtafel/.test(e.id))e.talk=k8Severus}
    if(end)for(const[i,x]of[[0,12],[1,14],[2,17]])p('hhs'+i,x,6,{look:'k8wache',talk:nar('Er hat den Helm abgesetzt und isst mit dem großen Silberlöffel. Es steht ihm gut.')});
  }
  else if(m==='dom'&&f.k8End&&f.k8Wahl===1&&!f.aurelBoss){
    if(f.domHilfe)for(const[i,x,look]of[[0,3,'haendlerin'],[1,17,'taglohn'],[2,4,'waeschfrau']])p('k8b'+i,x,17,{look,talk:nar('Sie halten das Blatt hoch, damit man es sieht. Ihre Hände zittern. Sie bleiben trotzdem stehen.')});
    if(!f.k8kr1)p('k8kr1',7,14,{look:'koenigsritter',foe:['kritter','kritter'],flag:'k8kr1'});if(!f.k8kr2)p('k8kr2',14,14,{look:'koenigsritter',foe:['kritter','kritter','kritter'],flag:'k8kr2'})}
}
{const alt=ents;ents=function(){const a=alt();if(k8Frei())k8Ents(a);return a}}
{const alt=onEnter;onEnter=async function(){
  const f=S.flags;
  if(k8Frei()){
    if(k8Faellig()&&OUTDOOR.has(S.map)&&!/^(grab|morgenhang|schilfgrund)$/.test(S.map)){await k8Beginn();return}
    if(S.map==='schilfgrund'&&!f.md){f.md=1;await sz('mdAn');save()}
    if(k8Aktiv()&&k8N()===6&&S.map==='kloster')return k8Tor();
    if(k8Aktiv()&&k8N()===3&&S.map==='hohenlicht'&&!f.k8hi)return k8Hildburg();
  }
  return alt()}}
{const alt=gkBereit;gkBereit=function(){return k8Aktiv()?null:alt()}}
TRAVEL.push(['schilfgrund',11,14,()=>k8Moordorf()]);

/* ---------- Folgen in Kapitel 10 ---------- */
{const alt=routeDeny;routeDeny=async function(){
  if(k8Aktiv()){await Nar('Kael bleibt vor der Kathedrale stehen.');await K('Noch nicht. Erst das Festmahl. Sonst wohnt heute Nacht niemand mehr in Schilfgrund.');await stepBack();return true}
  return alt()}}
{const alt=domHelfer;domHelfer=async function(){
  const f=S.flags,vor=f.domHilfe;await alt();
  if(vor||!f.k8End)return;
  if(f.k8Wahl===1){await sz('k8DomB');f.df2=1}else await sz('k8DomV');
  save()}}

/* ---------- Ziele ---------- */
function k8Ziel(){
  if(!k8Aktiv())return null;
  const f=S.flags,n=k8N(),c=f.k8c||0,z=(map,id,t)=>({map,id,t});
  if(n===1)return!f.k8nM?S.map==='schilfgrund'?z('schilfgrund','mdfenna','Ziel: Mit Fenna in Schilfgrund sprechen'):{map:'schilfgrund',t:'Ziel: Schilfgrund, das Dorf im Norden des Irrmoors'}:!f.k8nP?z('pass',besiedelt('pass')?'bergf':'k8runa','Ziel: Mit Wiltrud am Bergpass sprechen'):z('kloster','klelin','Ziel: Mit Elin im Kloster Morgenstein sprechen');
  if(n===2)return!f.k8W?S.map==='siegelwerk'?z('siegelwerk','swkuni','Ziel: Mit Schwester Kunigunde sprechen'):z('domviertel','dvwerk','Ziel: Die Siegelwerkstatt im Domviertel'):k8VeroDa()?z('stadt','veronika','Ziel: Veronika am Fischtisch um eine Schürze bitten'):z('sonnenseite','sswaesche','Ziel: Eine Schürze von der Wäscheleine auf der Sonnenseite');
  if(n===3){
    if(S.map!=='hohenlicht')return z('sonnenseite','k8tuer','Ziel: Die Küchentür hinter Haus Hohenlicht');
    if(c>=4)return z('hohenlicht','hhtafel4','Ziel: An die Tafel treten');
    return!f.k8hi?z('hohenlicht','hhildburg','Ziel: Mit Köchin Hildburg sprechen'):f.k8t?z('hohenlicht','hhtafel'+(K8_PLATZ[c]-11||''),`Ziel: Auftragen: ${gT(['Suppe zu Graf Ferdinand','Fisch zu Lady Adelheid','Braten zu Gräfin Konstanze','Der Nachtisch zum König'][c])}`):z('hohenlicht','hhanrichte','Ziel: Den nächsten Gang von der Anrichte holen')}
  if(n===4)return S.map==='hohenlicht'?z('hohenlicht','hhsev','Ziel: König Severus ist sitzen geblieben'):z('sonnenseite','k8tuer','Ziel: König Severus ist sitzen geblieben');
  if(n===5)return z('handwerk','hwpresse','Ziel: Die Druckerei im Handwerkerviertel');
  return{map:'kloster',t:'Ziel: Kloster Morgenstein verteidigen'};
}
{const alt=mutterZiel;mutterZiel=function(){return k8Ziel()||alt()}}
const K8_HAUPT=['','Hol die Namen der Leute, deren Land der König heute Abend verschenkt: aus Schilfgrund im Irrmoor, vom Bergpass und aus Kloster Morgenstein.','Besuch die Siegelwerkstatt im Domviertel und besorg dir eine Schürze. Damit kommst du in die Küche von Haus Hohenlicht.','Trag in Haus Hohenlicht die Gänge auf und lies zum Nachtisch die Namen vor.','König Severus ist als Einziger an der Tafel sitzen geblieben. Rede mit ihm.','Bring die Liste in die Druckerei im Handwerkerviertel.','Der König hat Reiter nach Kloster Morgenstein geschickt. Halte das Tor.'];
{const alt=goalTeile;goalTeile=function(){const G=alt();
  if(k8Aktiv()){const n=k8N(),f=S.flags;G.main=K8_HAUPT[n]+(n===1?' '+gT(`Listen mit Namen: ${k8Orte()} von 3`)+'.':'');
    if(n===1){if(f.k8nM&&!f.k8nP&&!f.k8nK||!f.k8nM&&!f.k8nK)G.side.push(nz('k8_kloster','Novizin Elin im Kloster Morgenstein kennt alle Namen auswendig.',{map:'kloster',id:'klelin'}));if(!f.k8nM&&!f.k8nP)G.side.push(nz('k8_pass','Siedlerin Wiltrud am Bergpass weiß, wer dort oben wohnt.',{map:'pass',id:besiedelt('pass')?'bergf':'k8runa'}))}
    if(n===2&&!f.k8W&&!f.k8S)G.side.push(k8VeroDa()?nz('k8_schuerze','Veronika am Fischtisch hat bestimmt eine Schürze übrig.',{map:'stadt',id:'veronika'}):nz('k8_schuerze','Auf der Wäscheleine der Sonnenseite hängt bestimmt eine Schürze.',{map:'sonnenseite',id:'sswaesche'}))}
  else if(k8AltDa())G.side.push(nz('k8alt','Philippa von Lindenfels wartet auf der Sonnenseite in Aurenhall. Ein neues Kapitel wartet.',{map:'sonnenseite',id:'k8philalt'}));
  return G}}

/* ---------- Abspann ---------- */
const K8_ABS={
 1:{n:'Die Vergabe',ton:'morgen',bg:['stadt'],p:[['haus',150,{w:36}]],f:[['hwliesbeth',100,'idle']],t:['Die Liste hing noch jahrelang an manchen Türen. Wer sie abnahm, fand am nächsten Morgen eine neue. In der unteren Ecke stand immer derselbe kleine Name.','The list hung on some doors for years. Whoever took it down found a new one there the next morning. The same small name was always printed in the bottom corner.']},
 '1z':{n:'Die Vergabe',ton:'morgen',bg:['stadt'],p:[['haus',150,{w:36}]],t:['Die Liste hing noch jahrelang an manchen Türen. Wer sie abnahm, fand am nächsten Morgen eine neue. Wer sie druckte, hat nie jemand verraten.','The list hung on some doors for years. Whoever took it down found a new one there the next morning. Nobody ever let on who was printing them.']},
 2:{n:'Die Vergabe',ton:'abend',bg:['huegel'],p:[['haus',150,{w:36}],['kerze',90]],t:['Von der Liste blieb nur Asche. Einmal im Jahr schrieb Kael aus dem Kopf auf, was darauf gestanden hatte. Es wurde nie ganz vollständig, und {er|sie} hat nie damit aufgehört.','Nothing but ash was left of the list. Once a year Kael wrote down from memory what had been on it. It was never quite complete, and {he|she} never stopped trying.']}};
const MD_ABS={n:'Schilfgrund',ton:'nacht',bg:['wald'],p:[['haus',150,{w:30}],['kerze',90],['kerze',210]],f:[['mdfenna',110,'idle'],['mdpelle',128,'idle']],t:['Schilfgrund steht jetzt auf der Karte. Pelle hat es selbst hineingezeichnet, zu groß und mit einem Frosch daneben. Jeden Abend brennen dort die Laternen.','Schilfgrund is on the map now. Pelle drew it in himself, too big and with a frog beside it. The lanterns burn there every evening.']};
for(const t of[...Object.values(K8_ABS),MD_ABS])I18N_D[t.t[0]]=t.t[1];
{const alt=absTafeln;absTafeln=function(art){
  const T_=alt(art),f=S.flags;if(!f.k8End||art==='licht')return T_;
  const t=K8_ABS[f.k8Wahl===2?2:f.hvBogen===1?1:'1z'];T_.splice(Math.max(0,T_.length-1),0,{...MD_ABS,t:MD_ABS.t[0]},{...t,t:t.t[0]});return T_}}

/* ---------- Tagebuch ---------- */
TB.push({k:'k8moor',w:f=>f.k8nM,n:'Vierunddreißig Laternen',t:['Im Irrmoor steht ein Dorf. Ich bin daran vorbeigegangen und habe Schilf gesehen. Ein kleiner Junge hat mir gezeigt, wo die Frösche wohnen.'],r:'Einer hat unter dem Steg gelegen, während ich mir die Stiefel sauber gemacht habe.'},
 {k:'k8mahl',w:f=>f.k8&&f.k8c>=5,n:'Der Nachtisch',t:['Drei Gänge lang hat mich keiner angesehen. Dann habe ich einen Teller abgestellt. Es war der lauteste Teller, den ich je gehört habe.'],r:'Die Herzogin hat gefragt, warum keiner etwas tut. Ich habe diese Frage auch schon gestellt. Zu spät.'},
 {k:'k8druck',w:f=>f.k8Wahl===1,n:'Siebenunddreißig',t:['Severus trägt kein Siegel. Er hat immer alles gesehen. Ich habe seine Liste genommen und jeder Tür eine gegeben.'],r:'Sie haben es gewusst, hat er gesagt. Vielleicht. Aber jetzt wissen sie, dass wir es wissen.'},
 {k:'k8asche',w:f=>f.k8Wahl===2,n:'Siebenunddreißig',t:['Severus trägt kein Siegel. Er hat immer alles gesehen. Ich habe seine Liste verbrannt, damit drei Orte bleiben dürfen. Niemand weiß es.'],r:'Er hat gesagt, so wählt man aus. Ich hoffe, er hat nicht recht.'});

/* ---------- Englisch ---------- */
wrEN({
 'Die Vergabe':'The Granting','Kapitel 8 · Die Vergabe':'Chapter 8 · The Granting','Schilfgrund':'Schilfgrund','Haus Hohenlicht':'House Hohenlicht','Erst hinaus aus dem Haus.':'Leave the house first.',
 'Serviettenring ohne Wappen':'Napkin Ring Without a Crest','Herzogin Theodora':'Duchess Theodora','Hauswache':'House Guard','Köchin Hildburg':'Hildburg the Cook','Silberschmied':'Silversmith','Fenna':'Fenna','Onno':'Onno','Tjark':'Tjark','Imke':'Imke','Okko':'Okko','Pelle':'Pelle','Almut':'Almut',
 'Haltung!':'Posture!','Das ist mein bestes Tischtuch.':'That’s my best tablecloth.','Man steht nicht auf, bevor der König aufsteht.':'One does not rise before the King does.','Befehl ist Befehl.':'Orders are orders.','Bitte geht einfach.':'Please just leave.','Woher kennt Ihr mich?':'How do you know me?',
 'Die Herzogin von Hohenlicht. An ihrer Tafel hat noch nie jemand die Stimme gehoben.':'The Duchess of Hohenlicht. No one has ever raised their voice at her table.',
 'Sie trägt kein Siegel und hat nie eines getragen. Sie wusste immer, dass dort Menschen wohnen. Es stand nur nicht in der Urkunde.':'She wears no seal and never has. She always knew that people lived there. It just wasn’t in the deed.',
 'Die Hauswache von Hohenlicht. Weiße Rüstung, blanke Speere, kein Wort zu viel.':'The house guard of Hohenlicht. White armor, polished spears, never a word too many.',
 'Acht Leute mit Namen. In fünf Jahren hat sie im Haus keiner danach gefragt.':'Eight people with names. In five years, nobody in the house ever asked for them.',
 'Eine Haarnadel fällt zu Boden. Sie hört es sogar. »Hebt das jemand auf?«':'A hairpin falls to the floor. She even hears it. “Will someone pick that up?”','Wache! Wofür bezahle ich euch?':'Guards! What do I pay you for?','Warum... tut denn keiner etwas?':'Why... isn’t anybody doing anything?',
 'Beim Namen nennen':'Call by Name','Kael spricht die Hauswachen mit ihren Namen an. Wer seinen Namen hört, legt die Waffe weg.':'Kael addresses the house guards by name. Those who hear their name lay down their weapons.',
 'Ein Speer fällt auf den Marmor. Dann noch einer.':'A spear falls onto the marble. Then another.','»Meine Mutter sagt das auch immer so«, sagt einer und nimmt den Helm ab.':'“That’s just how my mother says it,” says one of them, and takes off his helmet.','Die Letzten sehen sich an. Dann stellen sie die Speere ordentlich in die Ecke.':'The last ones look at each other. Then they put their spears neatly in the corner.',
 'Die Herzogin starrt auf den leeren Platz neben sich.':'The duchess stares at the empty space beside her.','Die Wachen decken sie':'Her guards shield her','Herzogin Theodora bittet zum letzten Gang!':'Duchess Theodora announces the final course!','Königliche Ritter reiten gegen das Tor!':'Royal knights are charging the gate!','Der Rest der Ritter greift an!':'The remaining knights attack!',
 'Neues Spiel+: Das Kapitel „Die Vergabe“ spielen?':'New Game+: Play the chapter “The Granting”?','Das Kapitel „Die Vergabe“ jetzt spielen?':'Play the chapter “The Granting” now?','Zuhören':'Listen',
 'Was {er|sie} gesehen hat':'What {he|she} saw','Von der Schürze in Weidenau':'About the apron in Weidenau','Erhalten: eine Schürze':'Received: an apron',
 'Kloster Morgenstein, für Lady Adelheid. Was sagt Kael?':'Morgenstein Monastery, for Lady Adelheid. What does Kael say?','Der Bergpass, für Gräfin Konstanze. Was sagt Kael?':'The Mountain Pass, for Countess Konstanze. What does Kael say?','Das Irrmoor, für Graf Ferdinand. Was sagt Kael?':'The Misty Bog, for Count Ferdinand. What does Kael say?',
 'Die Namen vorlesen':'Read out the names','Fragen, was das Land trägt':'Ask what the land yields','Nach dem Silber fragen':'Ask about the silver',
 'Was tut Kael mit der Liste?':'What does Kael do with the list?','Mitnehmen und drucken':'Take it and print it','An der Kerze verbrennen':'Burn it at the candle',
 'Torf, sauber gestapelt. Zwischen zwei Ziegeln steckt ein Apfel zum Trocknen.':'Peat, neatly stacked. An apple is tucked between two bricks to dry.','Torf, sauber gestapelt.':'Peat, neatly stacked.','Eine Reuse aus Schilf. Darin sitzt ein Aal und tut, als wäre er ein Stock.':'A trap made of reeds. Inside sits an eel, pretending to be a stick.',
 'Imkes Haus. Drinnen streiten drei Schwestern darüber, wer das Schilf geschnitten hat.':'Imke’s house. Inside, three sisters are arguing over who cut the reeds.','An der Tür hängen kleine Stiefel. Sie sind nass.':'Small boots hang on the door. They’re wet.','Tjarks Haus. Es riecht nach Rauch und nach Aal.':'Tjark’s house. It smells of smoke and eel.','Okkos Haus. Auf der Schwelle steht: „Laut klopfen.“':'Okko’s house. The doorstep says: “Knock loudly.”',
 'Kisten mit Futter aus Samt. In jede passt genau ein kleines Siegel. Auf dem Deckel ist Platz für einen Namen, aber es steht keiner da.':'Crates lined with velvet. Each compartment fits exactly one small seal. There’s space for a name on the lid, but it’s blank.',
 'Ein Herd, so groß wie eine Kammer. Darauf stehen neun Töpfe. Der kleinste ist für das Personal.':'A stove the size of a bedroom. There are nine pots on it. The smallest is for the staff.','Kupferpfannen. In jeder sieht man sein eigenes Gesicht, ein bisschen zu breit.':'Copper pans. You can see your own face in every one, a little too wide.','Die Anrichte. Alles ist abgewaschen.':'The sideboard. Everything has been washed.','Ein Fass Mehl.':'A barrel of flour.',
 'Hohe Fenster. Man sieht die ganze Stadt, wenn man will.':'Tall windows. You can see the whole city, if you care to.','Ein Hohenlicht aus alter Zeit. Er sieht aus, als hätte jemand den falschen Löffel genommen.':'A Hohenlicht from days gone by. He looks as if someone had picked up the wrong spoon.',
 'Die Wache sieht geradeaus. Der Magen knurrt.':'The guard stares straight ahead. A stomach growls.','Er hat den Helm abgesetzt und isst mit dem großen Silberlöffel. Es steht ihm gut.':'He has taken off his helmet and is eating with the big silver spoon. It suits him.','Sie halten das Blatt hoch, damit man es sieht. Ihre Hände zittern. Sie bleiben trotzdem stehen.':'They hold up the sheet for all to see. Their hands are shaking. They stand their ground anyway.',
 'Noch nicht. Erst das Festmahl. Sonst wohnt heute Nacht niemand mehr in Schilfgrund.':'Not yet. First the dinner. Otherwise there’ll be nobody left living in Schilfgrund by tonight.',
 'Ziel: Mit Fenna in Schilfgrund sprechen':'Goal: Talk to Fenna in Schilfgrund','Ziel: Schilfgrund, das Dorf im Norden des Irrmoors':'Goal: Schilfgrund, the village in the north of the Misty Bog','Ziel: Mit Wiltrud am Bergpass sprechen':'Goal: Talk to Wiltrud on the Mountain Pass','Ziel: Mit Elin im Kloster Morgenstein sprechen':'Goal: Talk to Elin at Morgenstein Monastery',
 'Ziel: Mit Schwester Kunigunde sprechen':'Goal: Talk to Sister Kunigunde','Ziel: Die Siegelwerkstatt im Domviertel':'Goal: The Seal Workshop in the Cathedral Quarter','Ziel: Veronika am Fischtisch um eine Schürze bitten':'Goal: Ask Veronika at the fish table for an apron','Ziel: Eine Schürze von der Wäscheleine auf der Sonnenseite':'Goal: An apron from the washing line on the Sunny Side',
 'Ziel: Die Küchentür hinter Haus Hohenlicht':'Goal: The kitchen door behind House Hohenlicht','Ziel: An die Tafel treten':'Goal: Step up to the table','Ziel: Mit Köchin Hildburg sprechen':'Goal: Talk to Hildburg the Cook','Suppe zu Graf Ferdinand':'soup to Count Ferdinand','Fisch zu Lady Adelheid':'fish to Lady Adelheid','Braten zu Gräfin Konstanze':'the roast to Countess Konstanze','Der Nachtisch zum König':'dessert to the King',
 'Ziel: Den nächsten Gang von der Anrichte holen':'Goal: Fetch the next course from the sideboard','Ziel: König Severus ist sitzen geblieben':'Goal: King Severus is still in his seat','Ziel: Die Druckerei im Handwerkerviertel':'Goal: The print shop in the Craftsmen’s Quarter','Ziel: Kloster Morgenstein verteidigen':'Goal: Defend Morgenstein Monastery',
 'Hol die Namen der Leute, deren Land der König heute Abend verschenkt: aus Schilfgrund im Irrmoor, vom Bergpass und aus Kloster Morgenstein.':'Collect the names of the people whose land the King is giving away tonight: from Schilfgrund in the Misty Bog, from the Mountain Pass and from Morgenstein Monastery.',
 'Besuch die Siegelwerkstatt im Domviertel und besorg dir eine Schürze. Damit kommst du in die Küche von Haus Hohenlicht.':'Visit the Seal Workshop in the Cathedral Quarter and find yourself an apron. It will get you into the kitchen of House Hohenlicht.',
 'Trag in Haus Hohenlicht die Gänge auf und lies zum Nachtisch die Namen vor.':'Serve the courses at House Hohenlicht and read out the names over dessert.','König Severus ist als Einziger an der Tafel sitzen geblieben. Rede mit ihm.':'King Severus is the only one still sitting at the table. Talk to him.','Bring die Liste in die Druckerei im Handwerkerviertel.':'Take the list to the print shop in the Craftsmen’s Quarter.','Der König hat Reiter nach Kloster Morgenstein geschickt. Halte das Tor.':'The King has sent riders to Morgenstein Monastery. Hold the gate.',
 'Novizin Elin im Kloster Morgenstein kennt alle Namen auswendig.':'Novice Elin at Morgenstein Monastery knows all the names by heart.','Siedlerin Wiltrud am Bergpass weiß, wer dort oben wohnt.':'Settler Wiltrud on the Mountain Pass knows who lives up there.','Veronika am Fischtisch hat bestimmt eine Schürze übrig.':'Veronika at the fish table surely has an apron to spare.','Auf der Wäscheleine der Sonnenseite hängt bestimmt eine Schürze.':'There must be an apron on the washing line on the Sunny Side.',
 'Philippa von Lindenfels wartet auf der Sonnenseite in Aurenhall. Ein neues Kapitel wartet.':'Philippa of Lindenfels is waiting on the Sunny Side in Aurenhall. A new chapter awaits.',
 'Vierunddreißig Laternen':'Thirty-Four Lanterns','Im Irrmoor steht ein Dorf. Ich bin daran vorbeigegangen und habe Schilf gesehen. Ein kleiner Junge hat mir gezeigt, wo die Frösche wohnen.':'There’s a village in the bog. I walked past it and saw reeds. A little boy showed me where the frogs live.','Einer hat unter dem Steg gelegen, während ich mir die Stiefel sauber gemacht habe.':'One of them lay under the boardwalk while I was cleaning my boots.',
 'Der Nachtisch':'Dessert','Drei Gänge lang hat mich keiner angesehen. Dann habe ich einen Teller abgestellt. Es war der lauteste Teller, den ich je gehört habe.':'For three courses, nobody looked at me. Then I put down a plate. It was the loudest plate I’ve ever heard.','Die Herzogin hat gefragt, warum keiner etwas tut. Ich habe diese Frage auch schon gestellt. Zu spät.':'The duchess asked why nobody was doing anything. I’ve asked that question, too. Too late.',
 'Siebenunddreißig':'Thirty-Seven','Severus trägt kein Siegel. Er hat immer alles gesehen. Ich habe seine Liste genommen und jeder Tür eine gegeben.':'Severus wears no seal. He has always seen everything. I took his list and gave every door a copy.','Sie haben es gewusst, hat er gesagt. Vielleicht. Aber jetzt wissen sie, dass wir es wissen.':'They knew, he said. Maybe. But now they know that we know.',
 'Severus trägt kein Siegel. Er hat immer alles gesehen. Ich habe seine Liste verbrannt, damit drei Orte bleiben dürfen. Niemand weiß es.':'Severus wears no seal. He has always seen everything. I burned his list so that three places could be spared. Nobody knows.','Er hat gesagt, so wählt man aus. Ich hoffe, er hat nicht recht.':'He said that’s how one chooses. I hope he isn’t right.'
});
fRegel('Listen mit Namen: {0} von 3','Lists of names: {0} of 3');fRegel('{0} sieht nicht auf.','{0} doesn’t look up.');fRegel('Ziel: Auftragen: {0}','Goal: Serve {0}');
// Beim Festmahl trägt Kael Küchenkleidung und Schürze. Erst im Kampf sind Schwert und Schild wieder da
{const alt=lookOf;lookOf=function(m){const l=alt(m);if(!m||m.id!=='kael'||l.wolfX||!S||S.map!=='hohenlicht'||S.flags.k8End||k8N()!==3||B)return l;const o={...l,a:{t:'robe',c:'#f0ece4',trim:'#7a8a9a',sash:'#c8bca8'},w:null,h:null,ohneSch:1};delete o.sch;return o}}
