// Sunseal · Kapitel 7 „Drei Nächte“: vom Grab der Mutter in das Haus, in dem Kael geboren wurde
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach morgensangbild.js, vor handy.js und start.js).
/* Worum es geht: Die Toten aus Weidenau ziehen zu den Hügelgräbern. In Grab sieben liegt Kaels Wiegentuch: Livia hat es gefunden
   und hält ihr Kind für tot. Eine Spur aus Reif führt zum Haus Morgensang. Dort spielt man Livias letzte drei Nächte und lernt
   dabei die drei Verse, mit denen Kael die vergessenen Kinder vor dem Haus in den Schlaf singt.
   S.chap bleibt 4. Alles steht in S.flags:
   k7    1 Hügelkönig, 2 Grab sieben, 3 die drei Nächte, 4 die Rechnung, 5 das Wiegenkind, 6 zurück zum Stein
   k7End Kapitel fertig, k7Skip im Neuen Spiel+ übersprungen, k7Alt begonnen, obwohl Grab sieben schon besucht war
   k7v   so viele Nächte sind erlebt (0 bis 3), k7Kinder 1 heimgesungen, 2 zu Livia geschickt
   Die Nächte benutzen das Gerüst von Tareks Zwischenkapitel (S.tt). S.k7t = laufende Nacht. Beim Laden beginnt sie von vorn. */

/* ---------- Zustand ---------- */
const k7N=()=>(S&&S.flags&&S.flags.k7)||0;
const k7Frei=()=>!!S&&!S.tt&&!S.rb;
const k7Aktiv=()=>k7Frei()&&k7N()>0&&!S.flags.k7End;
const k7V=()=>(S.flags.k7v||0);
const k7Offen=()=>{const f=S.flags;return k7Frei()&&!!f.route&&!f.k7&&!f.k7Skip&&!f.aurelBoss&&!f.final&&!k6Aktiv()};
const k7Faellig=()=>k7Offen()&&!S.flags.livGrab;
// Spielstände, die beim Erscheinen des Kapitels schon an Grab sieben waren: Dort liegt es als Nebenziel
const k7AltDa=()=>k7Offen()&&!!S.flags.livGrab;
let K7ZUG=0;// Die Kinder gehen hinaus in die Nacht

/* ---------- Belohnung ---------- */
EQ.k7tuch={n:'Wiegentuch aus Grab sieben',s:'r',who:FQ_ALLE,atk:2,mag:8,def:7};RZ_NO.add('k7tuch');

/* ---------- Gegner ---------- */
EN.wiegenkind={boss:1,real:1,lvS:1,noEsc:1,n:'Das Wiegenkind',tn:'Das Wiegenkind',look:'wiegenkind',hp:3000,atk:36,def:12,mag:37,spd:8,xp:900,g:0,lines:['Wir sind noch gar nicht müde.','Warum singt sie nur für dich?','Es ist so dunkel in den Decken.'],wk:['licht'],rs:['dunkel','eis']};
LORE.wiegenkind=['Ein Bündel aus Decken und Schatten, größer als ein Haus. Es weint und schläft nie.','Kinder aus geleerten Dörfern. Keiner hat ihre Namen aufgeschrieben, und keiner hat sie zu Bett gebracht. Kein Schwert hat sie besiegt. Sie sind eingeschlafen.'];
FAEH.wiegenkind=[
  {gross:1,n:['Niemand hat für uns gesungen','Nobody Sang for Us'],a:'alle',mag:1,m:1.45,st:['schlaf',.12,1],fx:'finster',c:['#c8d4ff','#2c2c50'],v:['holt ganz tief Luft.','takes a very deep breath.']},
  {gross:1,n:['Bleib bei uns','Stay With Us'],a:'hieb',m:2,b:['schwach',2],fx:'haende',c:['#8a8ab0','#a07888'],v:['breitet eine große, dunkle Decke aus.','spreads out a great dark blanket.']},
  {n:['Kleine Hände','Little Hands'],a:'hieb',m:1.25,fx:'haende',c:['#8a8ab0']},
  {n:['Weinen in der Nacht','Crying in the Night'],a:'stat',alle:1,st:['blind',.4,2],fx:'nebel',c:['#7a80b8']},
  {n:['Unter die Decke','Under the Blanket'],a:'selbst',b:['def',2],g:.6,c:['#a07888']}];
PHASE.wiegenkind=['Aus den Falten schauen immer mehr Augen. »Du bist der Richtige. Wegen dir hat sie uns nie behalten.«'];
BOSSRUF.wiegenkind=['Wir wollten auch nur einmal gewiegt werden.','Noch... ein Lied...'];
BA_FARBE.wiegenkind=['#c8d4ff','#12122a'];
BOA_ZEILE.wiegenkind=['Die keiner zu Bett gebracht hat','The Ones Nobody Tucked In'];
ZF_BLEIBT.add('wiegenkind');ZG.wiegenkind={c:ZG_F.mond};
for(const f of FAEH.wiegenkind){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
I18N_D[BOA_ZEILE.wiegenkind[0]]=BOA_ZEILE.wiegenkind[1];
BA_BILD.wiegenkind={
 // Ein Haus voller Fenster, hinter jedem weint jemand; dann gehen alle Lichter aus
 async 'Niemand hat für uns gesungen'(e,z){
  ulBuehne(3900,['#04050f','#10143a','#2a3264'],['#1a2036','#080a16'],(k,a)=>{for(let i=0;i<28;i++){const x=10+(i%7)*44,y=14+(i/7|0)*25,q=ulK(k,.03+i*.008,.1+i*.008)*(1-ulK(k,.42+((i*5)%28)*.007,.46+((i*5)%28)*.007));g.globalAlpha=a*.8;g.fillStyle='#0a0c1c';g.fillRect(x,y,18,16);g.globalAlpha=a*q;g.fillStyle='#ffd890';g.fillRect(x+2,y+2,14,12);g.fillStyle='#0a0c1c';g.fillRect(x+8,y+2,2,12);g.fillRect(x+5,y+7,3,7);g.fillRect(x+4,y+5,5,4)}});
  await baLaden(e,'#c8d4ff',1300);shake(4,1200*spdF());const[cx,cy]=ulPC(e);
  for(let i=0;i<5;i++)ulBild(950,k=>{const q=EASE.i(k),x=cx+(z.mx-cx)*q,y=cy+(z.my-10-cy)*q;g.globalAlpha=ulA(k,.1,.2)*.85;g.strokeStyle=i%2?'#eef4ff':'#8a96d8';g.lineWidth=3;g.beginPath();for(let j=0;j<=24;j++){const w=j/24*6.283,r=14+q*42+Math.sin(w*6+k*9)*4;g.lineTo(x+Math.cos(w)*r,y+Math.sin(w)*r*.55)}g.stroke()},0,i*130);
  await sleep(1080);baEin(z,z.mx,z.my,'#c8d4ff',['#eef4ff','#8a96d8','#2c2c50'],16,'#dce4ff');await sleep(1000)},
 // Eine Decke senkt sich über das Ziel, kleine Hände ziehen an den Zipfeln
 async 'Bleib bei uns'(e,z){
  ulBuehne(3200,['#080a1c','#1c1e44','#4a3a58'],['#2a2434','#0c0a14'],(k,a)=>{for(let i=0;i<40;i++){g.globalAlpha=a*.6;g.fillStyle='#e8f0ff';g.fillRect((i*83+now/60)%320,(i*47+now/40)%150,1,1)}});
  await baLaden(e,'#8a8ab0',800);const{tx,ty}=z;
  ulBild(1700,k=>{const q=EASE.o(ulK(k,0,.4)),zu=ulK(k,.4,.62),a=1-ulK(k,.85,1),y=ty-120+q*104,b=54-zu*22;g.save();g.globalAlpha=a*.95;
   ulVieleck([[tx-b-2,y-2],[tx+b+2,y-2],[tx+b+4-zu*12,y+30+zu*26],[tx,y+36+zu*22],[tx-b-4+zu*12,y+30+zu*26]],'#0a0a18');ulVieleck([[tx-b,y],[tx+b,y],[tx+b-zu*12,y+28+zu*26],[tx,y+34+zu*22],[tx-b+zu*12,y+28+zu*26]],'#6a6a94');
   for(let i=0;i<8;i++){g.fillStyle=i%2?'#a07888':'#8a8ab0';g.fillRect(tx-b+6+i*(b*2-12)/8,y+6+(i%3)*8,8,7)}for(const s of[-1,1]){g.fillStyle='#2c2c50';g.fillRect(tx+s*b-3,y-4,6,7);g.fillRect(tx+s*(b-zu*12)-3,y+26+zu*26,6,7)}g.restore()});
  await sleep(820);shake(6,500*spdF());baEin(z,tx,ty,'#8a8ab0',['#a07888','#8a8ab0','#eef4ff'],15,'#c8d4ff');await sleep(900)}
};
// Zuerst ist es nur ein Weinen, dann gehen Augen auf, dann richtet sich das Bündel auf
BOA_SZENE.wiegenkind=async(e,z)=>{B.dimT=1;boaHimmel(z,3900,'#0a0c20',.9);boaTon('wind',.9);boaAugen(z,[[z.li-14,z.my+34],[z.li+10,z.my+48],[z.mx,z.my+20],[z.re-8,z.my+44],[z.re+14,z.my+28]],1700,'#eef4ff');await z.w(1100);await z.schemen(1100,'#101430');z.wucht(6,['#8a8ab0','#eef4ff','#a07888']);boaTon('glocke',.6);z.name();await z.pose('cast',560)};

/* ---------- Im Kampf: das Wiegenlied aus den drei Nächten ---------- */
const K7_KLINGE=.4,K7_VERS=.15,K7_SCHLAF=.25;// tiefer drückt keine Waffe sie · so viel nimmt ein Vers · ab hier schläfert der dritte Vers sie ein
SK.k7lied={n:'Für sie singen',mp:0,t:'lied',d:'Die drei Verse aus Livias drei Nächten. Der erste macht still, der zweite wärmt die Gruppe, der dritte bringt den Schlaf.'};
const k7Kind=()=>B&&B.en.find(e=>e.id==='wiegenkind'&&e.hp>0);
// Es singt Kael. Liegt Kael am Boden, summt jemand anders weiter.
const k7Saenger=()=>{const l=B.pa.filter(m=>m.hp>0);return l.find(m=>m.id==='kael')||l[0]};
{const alt=skillsOf;skillsOf=function(m){const ks=alt(m);if(m&&S&&k7Kind()&&k7Saenger()===m)ks.unshift('k7lied');return ks}}
{const alt=autoCmd;autoCmd=function(m){const e=k7Kind();return e&&k7Saenger()===m?{type:'sk',k:'k7lied',t:e}:alt(m)}}
const K7_ANTWORT=['Das Weinen wird leiser. Alle Augen sind auf Kael gerichtet.','Eine kleine Hand lässt die Decke los.','Ein Paar Augen fällt zu. Dann noch eins.','Jemand in den Decken summt falsch mit.','»Noch eins. Bitte noch eins.«'];
{const alt=doCmd;doCmd=async function(u,c){
  if(!c||c.type!=='sk'||c.k!=='k7lied')return alt(u,c);
  const e=k7Kind();if(!e)return;
  const n=B.k7=(B.k7||0)+1,v=(n-1)%3;
  B.stepI=B.pa.indexOf(u);B.dimT=1;await castP(u,'#d8e4ff');
  const ms=singLied(v),[ex,ey]=eC(e);fxNotes(pC(u),[ex,ey],'#fff0c8',6,1500);
  await Promise.all([bmsg(`${u.n} singt: »${tr(LIED_VERS[v])}«`,Math.max(1800,ms)),sleep(ms)]);
  if(!B)return;
  if(v===2&&e.hp<=e.mhp*(K7_SCHLAF+K7_VERS)){
    planWeg(e);fxRays('#fff0c8');fxRing(ex,ey,'#fff0c8');e.hp=0;updPanel();await bmsg('Ein Augenpaar nach dem anderen geht zu. Das Weinen hört auf.',1700);if(!B)return;
    const b=bes(e.id);b.k=(b.k||0)+1;delete e.sts;e.dying=T0()+120;zfBeginn(e);await sleep(700);await uncastP(u);B.stepI=-1;quiet();updPanel();return}
  const d=Math.min(e.hp-1,Math.round(e.mhp*K7_VERS));e.hp-=d;fx(ex,ey-12,d,'#fff0c8',true);fxRing(ex,ey,'#d8e4ff');e.buf=e.buf||{};
  if(v===0){e.still=1;setBuf(e,'schwach',3)}
  else if(v===1){for(const m of alivePa()){const s=stats(m),h=Math.min(Math.round(s.mhp*.35),s.mhp-m.hp),[x,y]=pC(m);delete m.sts;fxFeathers(x,y,'#fff0c8');if(h>0){m.hp+=h;healFx(m,h)}await sleep(70)}}
  updPanel();await bmsg(K7_ANTWORT[Math.min(n-1,K7_ANTWORT.length-1)],1400);
  await uncastP(u);B.stepI=-1;quiet();updPanel();
}}
{const alt=enemyTurn;enemyTurn=async function(e){
  if(e.id==='wiegenkind'&&e.still){e.still=0;planWeg(e);await bmsg('Die Kinder lauschen. Sie greifen nicht an.',1100);return}
  return alt(e)}}
// Klingen erschrecken die Kinder nur. Der innere Treffer rechnet mit einem Polster, damit niemand daran stirbt.
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(!isEnemy||!B||t.id!=='wiegenkind'||t.hp<=0)return alt(t,dmg,isEnemy,o);
  const h=t.hp,P=1e6,boden=Math.min(h,Math.ceil(t.mhp*K7_KLINGE));t.hp=h+P;
  try{alt(t,dmg,isEnemy,o)}finally{t.hp=Math.max(boden,t.hp-P)}
  if(t.hp===boden&&!B.k7satt){B.k7satt=1;const[x,y]=eC(t);fx(x,y-30,'Keine Klinge hilft hier','#c8d4ff')}
  updPanel()}}

/* ---------- Texte ---------- */
const k7Da=id=>()=>has(id),k7Ohne=id=>()=>!has(id),k7Namen=()=>!!S.flags.k6End;
szNeu({
 // --- Die Hügelgräber ---
 k7Anfang:[['','Vor dem großen Grabhügel stehen die Toten aus Weidenau. Sie stehen da, wie man vor einer verschlossenen Tür steht.','The dead of Weidenau are standing before the great barrow, the way people stand before a locked door.',k7Namen],
  ['','Vor dem großen Grabhügel stehen Schatten. Sie stehen da, wie man vor einer verschlossenen Tür steht.','Shadows are standing before the great barrow, the way people stand before a locked door.',()=>!k7Namen()],
  ['Lyra','Da ist Linhart. Mit der Mistgabel. Warum gehen sie nicht weiter?','There’s Linhart. With his pitchfork. Why aren’t they moving on?',()=>k7Namen()&&has('lyra')],
  ['K','Da ist Linhart. Er trägt noch immer die Mistgabel. Warum gehen sie nicht weiter?','There’s Linhart. He’s still carrying his pitchfork. Why aren’t they moving on?',()=>k7Namen()&&!has('lyra')]],
 k7Koenig:[['','Oben auf dem Hügel sitzt der Hügelkönig. Er hat seinen Platz seit tausend Jahren nicht verlassen, und er duldet hier nur Tote, die ihm gehören.','The Barrow King sits atop the mound. He hasn’t left his place in a thousand years, and he tolerates only the dead who belong to him.'],
  ['K','Er lässt sie nicht vorbei. Dann rede ich mit ihm.','He won’t let them pass. Then I’ll have a word with him.']],
 k7Weg:[['','Die Toten gehen am leeren Hügel vorbei. Keiner sieht hin. Bei Grab sieben werden sie langsamer, und jeder verneigt sich ein wenig.','The dead walk past the empty mound. None of them looks at it. At grave seven they slow down, and each one bows a little.'],
  ['','Dann gehen sie weiter nach Norden, dorthin, wo auf der Karte nichts mehr steht.','Then they move on to the north, to where the map shows nothing at all.'],
  ['K','Sie kennen sie. Sie kennen meine Mutter.','They know her. They know my mother.']],
 k7Spur:[['','Vom Grab führt eine Spur aus Reif fort. Nackte Füße, und immer nur ein einziger Schritt weit auseinander, als hätte jemand gezögert.','A trail of frost leads away from the grave. Bare feet, each print only one small step from the last, as if someone had hesitated.'],
  ['K','Nach Norden. Wo die anderen hingegangen sind.','North. Where the others went.'],
  ['Tarek','Dort oben gibt es nichts. Ich habe jede Karte des Ordens gesehen.','There’s nothing up there. I’ve seen every map the Order has.',k7Da('tarek')],
  ['K','Dann hat jemand etwas weggelassen.','Then somebody left something out.',k7Da('tarek')]],
 k7AltTuch:[['','Diesmal kniet Kael sich hin und wischt den Reif vom Holz. Darunter liegt ein Wiegentuch. In die Ecke ist ein Name gestickt: Kael.','This time Kael kneels and wipes the frost from the wood. Beneath it lies a cradle cloth. A name is stitched into the corner: Kael.'],
  ['K','Magnus hat es mit begraben. Und sie hat es gefunden. Sie glaubt, ich liege hier.','Magnus buried it with the coffin. And she found it. She thinks this is where I’m lying.']],
 k7Zu3:[['','Auf dem Holz liegt Raureif. Die Spur führt nach Norden, zwischen den Bäumen hindurch.','Frost lies on the wood. The trail leads north, between the trees.']],
 // --- Haus Morgensang ---
 k7Hang:[['','Hinter den Bäumen steht ein Haus. Alle Fenster sind vernagelt, von außen. Im Balken über der Tür steht ein Name: Morgensang.','Beyond the trees stands a house. Every window has been boarded up, from the outside. A name is carved into the beam above the door: Morgensang.'],
  ['K','„Bis zum Morgengesang.“ So hört das Lied auf.','“Until the morning song.” That’s how the lullaby ends.'],
  ['Brann','Wer nagelt denn sein eigenes Haus zu?','Who boards up their own house?',k7Da('brann')],
  ['K','Einer, der etwas draußen halten will.','Someone who wants to keep something out.',k7Da('brann')],
  ['','Hier draußen hört man nichts. Nicht einmal die Toten, die eben noch vorausgegangen sind.','Nothing can be heard out here. Not even the dead who were walking ahead only moments ago.']],
 k7Haus:[['','Der Tisch ist gedeckt, für zwei. Auf dem Brot liegt Reif. Seit zwanzig Jahren hat hier niemand abgeräumt.','The table is laid for two. There is frost on the bread. In twenty years, nobody has cleared it away.'],
  ['','In der linken Kammer ist die Spur am hellsten. Jemand hat die Hand auf den Boden gelegt, und der Reif hat sie behalten.','The trail is brightest in the room on the left. Someone laid a hand on the floor, and the frost kept its shape.'],
  ['Lyra','Fass es nicht an, Kael. ...Du fasst es an, oder?','Don’t touch it, Kael. ...You’re going to touch it, aren’t you?',k7Da('lyra')]],
 k7Spur1:[['','Kael legt die Hand in den Abdruck. Er ist kaum größer als {seine|ihre} eigene. Der Boden wird warm.','Kael lays {his|her} hand in the print. It is hardly larger than {his|her} own. The floor grows warm.']],
 k7Spur2:[['','Der zweite Abdruck liegt neben dem Tisch. Die Finger sind gespreizt, als hätte sich jemand festgehalten.','The second print lies beside the table. The fingers are spread, as if someone had been holding on.']],
 k7Spur3:[['','Der dritte Abdruck ist am Fenster der Schlafkammer. Er ist der tiefste.','The third print is by the bedroom window. It is the deepest of them all.']],
 k7ZuFest:[['','Der Reif ist hier noch hart wie Glas. Erst der andere Abdruck.','The frost here is still as hard as glass. The other print comes first.']],
 // --- Erste Nacht ---
 k7n1Start:[['','Es ist Nacht. Es ist warm. Neben der Tür liegen noch die Tücher der Hebamme.','It is night. It is warm. The midwife’s cloths are still lying by the door.'],
  ['Junge Livia','Einen halben Tag alt. Und schon wach, wenn andere Leute schlafen.','Half a day old. And already awake when other people are asleep.']],
 k7n1Kind:[['','Das Kind sieht sie an. Es weint nicht. Es horcht.','The baby looks at her. It isn’t crying. It is listening.'],
  ['Junge Livia','Du hörst sie auch, hm? Sie tun dir nichts. Sie sind nur allein.','You hear them too, hm? They won’t hurt you. They’re only lonely.'],
  ['Junge Livia','Ich habe ihnen jeden Abend vorgesungen, bevor du da warst. Heute singe ich für euch alle zusammen.','I sang to them every evening before you came. Tonight I’ll sing for all of you together.']],
 k7n1Schaut:[['','Zwei Augen, grau wie Regen. Eine winzige Hand hält ihren Finger fest.','Two eyes, gray as rain. A tiny hand is holding on to her finger.']],
 k7n1Mag:[['Junger Magnus','Du sollst liegen bleiben. Was tust du am Fenster?','You’re supposed to stay in bed. What are you doing at the window?'],
  ['Junge Livia','Ich singe ein bisschen.','I’m singing a little.'],
  ['Junger Magnus','Für wen? Da draußen ist niemand.','For whom? There’s nobody out there.'],
  ['Junge Livia','Eben.','Exactly.']],
 k7n1Zuerst:[['Junge Livia','Gleich. Erst will ich nach dir sehen, mein Kleines.','In a moment. First I want to look in on you, little one.']],
 k7n1Fenster:[['','Vor dem Fenster stehen vier Gestalten im Gras. Sie kommen jeden Abend. Sie wissen nicht mehr, wie sie heißen.','Four figures are standing in the grass outside the window. They come every evening. They no longer know what they are called.'],
  ['Junge Livia','Guten Abend. Ihr müsst heute leise sein. Ich habe jemanden mitgebracht.','Good evening. You’ll have to be quiet tonight. I’ve brought someone along.']],
 k7n1Lied:[['Junge Livia','Schlaf, mein Licht, die Nacht ist lang...','Sleep, my light, the night is long...'],
  ['','Draußen gehen die Augen zu, eins nach dem anderen. In der Wiege auch.','Outside, the eyes fall shut, one after another. So do the ones in the cradle.']],
 k7n1Ende:[['','Der Reif unter Kaels Hand ist fort. Der Boden ist wieder kalt.','The frost beneath Kael’s hand is gone. The floor is cold again.'],
  ['K','Sie hat nicht nur für mich gesungen. Für die da draußen auch.','She wasn’t singing just for me. She was singing for the ones out there, too.'],
  ['Lyra','Du hast geweint. Eben. Du hast es nur nicht gemerkt.','You were crying. Just now. You only didn’t notice.',k7Da('lyra')]],
 // --- Zweite Nacht ---
 k7n2Start:[['','Die zweite Nacht. Livia sitzt am Tisch und ist über dem Teller eingeschlafen. Ein Klopfen weckt sie.','The second night. Livia is sitting at the table, asleep over her plate. A knock wakes her.'],
  ['Junge Livia','...Ich komme ja. Ich komme. Nur einen Augenblick.','...I’m coming. I’m coming. Just a moment.'],
  ['','Es klopft an allen drei Fenstern.','There is knocking at all three windows.']],
 k7n2w1:[['','Hände liegen auf der Scheibe. Sie schlagen nicht. Sie fragen.','Hands rest on the pane. They aren’t pounding. They are asking.'],
  ['Junge Livia','Nicht so laut. Das Kind ist gerade erst eingeschlafen.','Not so loud. The baby has only just fallen asleep.']],
 k7n2w2:[['','Heute sind es mehr als gestern. Einer hat den anderen erzählt, dass hier jemand singt.','There are more of them than yesterday. One must have told the others that somebody sings here.'],
  ['Junge Livia','Schlaf, mein... schlaf...','Sleep, my... sleep...'],['','Ihre Stimme bricht. Sie hat seit zwei Tagen nicht geschlafen.','Her voice breaks. She hasn’t slept in two days.']],
 k7n2w3:[['','Ganz hinten steht ein Kind. Es klopft nicht. Es drückt die Stirn an die Scheibe.','At the very back stands a child. It doesn’t knock. It presses its forehead to the pane.'],
  ['Junge Livia','Morgen. Ich verspreche es euch. Morgen singe ich wieder.','Tomorrow. I promise you. Tomorrow I’ll sing again.']],
 k7n2Mag0:[['Junger Magnus','Schläft es endlich? ...Du siehst aus, als würdest du gleich umfallen.','Is the baby finally asleep? ...You look as if you’re about to collapse.'],['Junge Livia','Es klopft, Magnus. Ich muss nachsehen.','There’s knocking, Magnus. I have to go and look.']],
 k7n2Mag:[['Junger Magnus','Livia. Setz dich.','Livia. Sit down.'],
  ['Junge Livia','Hörst du sie nicht? Sie klopfen. An jedem Fenster.','Can’t you hear them? They’re knocking. At every window.'],
  ['','Magnus horcht. Er horcht wirklich. Er hört den Wind.','Magnus listens. He truly listens. He hears the wind.'],
  ['Junger Magnus','Ich höre nichts. Aber ich sehe, dass du Angst hast.','I don’t hear anything. But I can see that you’re afraid.'],
  ['Junge Livia','Ich habe keine Angst vor ihnen. Ich bin nur so müde.','I’m not afraid of them. I’m only so tired.'],
  ['','Er nimmt den Hammer vom Haken und geht hinaus. Brett um Brett verschwindet der Mond.','He takes the hammer from its hook and goes outside. Board by board, the moon disappears.']],
 k7n2Mag2:[['','Als er zurückkommt, hat er Regen im Haar, und seine Hände bluten. Er legt die Arme um sie.','When he comes back, there is rain in his hair and his hands are bleeding. He puts his arms around her.'],
  ['Junger Magnus','So. Jetzt kommt keiner mehr herein. Ich halt dich fest.','There. Now nobody can get in. I’ll hold you tight.'],
  ['','Das ist der zweite Vers. Er hat ihn so oft durch die Wand gehört, dass er ihn für seinen eigenen Satz hält.','It is the second verse. He has heard it through the wall so often that he thinks the words are his own.'],
  ['','Draußen klopft es weiter. Jetzt hört man es nur noch leiser.','Outside, the knocking goes on. It only sounds fainter now.']],
 k7n2Ende:[['K','Er wollte sie beschützen.','He wanted to protect her.'],
  ['Cassian','Er hat ihr geglaubt, dass sie leidet. Er hat ihr nur nicht geglaubt, warum.','He believed that she was suffering. He just didn’t believe her about why.',k7Da('cassian')],
  ['K','Und sie dachten, sie will sie nicht mehr. Alle, die da draußen standen.','And they thought she didn’t want them anymore. All of them, standing out there.']],
 // --- Dritte Nacht ---
 k7n3Start:[['','Die dritte Nacht. Es klopft nicht mehr. Das ist schlimmer.','The third night. The knocking has stopped. That is worse.'],
  ['','Das Kind schläft. Magnus schläft. Zwischen den Brettern steht ein Licht.','The baby is asleep. Magnus is asleep. A light shines between the boards.']],
 k7n3Kind:[['Junge Livia','Schlaf weiter. Ich bin gleich wieder da.','Go on sleeping. I’ll be right back.']],
 k7n3Mag:[['','Magnus schläft mit den Stiefeln an den Füßen. Eine Hand liegt auf dem Hammer.','Magnus is asleep with his boots on. One hand rests on the hammer.']],
 k7n3Tuer:[['','Die Tür ist verriegelt. Er hat an alles gedacht.','The door is bolted. He has thought of everything.']],
 k7n3Fenster:[['','Unter dem Fenster steht eine Frau mit einer Kerze. Ihr Gesicht liegt im Dunkeln. Nur ihr Haar sieht man, rot wie Glut.','A woman with a candle is standing beneath the window. Her face is in the dark. Only her hair can be seen, red as embers.'],
  ['Gestalt mit Kerze','Verzeiht die späte Stunde. Es heißt, Ihr singt so schön.','Forgive the late hour. They say you sing so beautifully.'],
  ['Junge Livia','Ich singe nicht mehr. Mein Mann möchte es nicht.','I don’t sing anymore. My husband doesn’t want me to.'],
  ['Gestalt mit Kerze','Sie warten seit gestern. Seht Ihr sie? Ganz hinten stehen auch Kinder.','They’ve been waiting since yesterday. Do you see them? There are children, too, at the very back.'],
  ['Gestalt mit Kerze','Nur ein Lied. Ein einziges. Es geschieht dir nichts.','Just one song. A single one. No harm will come to you.']],
 k7n3Zoegern:[['','Livia sagt nichts. Draußen sagt auch keiner etwas. Es ist so still, dass man das Wachs tropfen hört.','Livia says nothing. No one outside says anything either. It is so quiet that you can hear the wax dripping.'],
  ['','Dann weint eines von den Kindern. Nicht laut. Es hat sich wohl abgewöhnt, dass jemand kommt.','Then one of the children cries. Not loudly. It must have stopped expecting anyone to come.'],
  ['Junge Livia','...Ich habe es ihnen versprochen.','...I promised them.']],
 k7n3Singt:[['Junge Livia','...Ich habe es ihnen versprochen. Gestern.','...I promised them. Yesterday.']],
 k7n3Lied:[['','Die Kerze geht aus.','The candle goes out.'],
  ['','Die Bretter sind noch da. Das Glas ist noch da. Nur die Kammer ist leer, und im Bett wird langsam ein Platz kalt.','The boards are still there. The glass is still there. Only the room is empty, and in the bed, one side slowly turns cold.']],
 k7n3Ende:[['','Kael kniet am Fenster der Schlafkammer. Der Reif ist geschmolzen. Auf den Dielen steht Wasser.','Kael is kneeling at the bedroom window. The frost has melted. There is water on the floorboards.'],
  ['K','Imma.','Imma.',()=>!!S.flags.ipWahr],
  ['Lyra','Wer?','Who?',()=>!!S.flags.ipWahr&&has('lyra')],
  ['K','Die Frau mit der Kerze. Sie hat es mir erzählt. Ich habe es nur nicht verstanden, bis jetzt.','The woman with the candle. She told me about it. I just didn’t understand until now.',()=>!!S.flags.ipWahr],
  ['K','Rotes Haar. Sie hat gewusst, dass meine Mutter nicht Nein sagen kann.','Red hair. She knew that my mother couldn’t say no.',()=>!S.flags.ipWahr],
  ['K','Und ich habe geschlafen. Drei Schritte weiter.','And I was asleep. Three steps away.'],
  ['','Unter dem Tisch in der Stube ist ein Blatt festgefroren, das vorher keiner gesehen hat. Jetzt löst es sich.','Under the table in the parlor, a sheet of paper had been frozen fast where nobody noticed it. Now it is coming loose.']],
 // --- Die Rechnung ---
 k7Brief:[['','Ein Brief mit rotem Siegel, an Magnus gerichtet. Er ist ein Jahr jünger als das gedeckte Brot.','A letter with a red seal, addressed to Magnus. It is a year younger than the bread on the table.'],
  ['','„Dreihundert Siegel, bezahlt aus meiner Kasse. Dafür schuldet Ihr mir leere Dörfer.“','“Three hundred seals, paid for from my coffers. In return, you owe me empty villages.”'],
  ['','Darunter steht kein Name. Nur eine Krone.','There is no name beneath it. Only a crown.'],
  ['K','Der König. Nicht Aurelian. Der König hat dafür bezahlt.','The King. Not Aurelian. It was the King who paid for it.',()=>!S.flags.kasse],
  ['K','Tausend Gold für jedes leere Dorf. Und vorher schon die Siegel. Der König hat beides bezahlt.','A thousand gold for every empty village. And before that, the seals. The King paid for both.',()=>!!S.flags.kasse],
  ['Brann','Mein Sold kam auch aus dieser Kasse.','My pay came out of those coffers, too.',k7Da('brann')],
  ['','Da fängt draußen vor der Tür jemand an zu weinen. Erst einer. Dann viele.','Just then, outside the door, somebody begins to cry. First one. Then many.']],
 k7Ruf:[['','Vor dem Haus liegt ein Bündel im Gras. Es ist so groß wie ein Heuwagen. Decken aus zwanzig Dörfern, ineinander verknotet.','A bundle is lying in the grass in front of the house. It is as big as a hay wagon. Blankets from twenty villages, all knotted together.'],
  ['','Zwischen den Falten schauen Augen heraus. Keines davon ist höher als ein Tisch.','Eyes are peering out between the folds. None of them would reach higher than a table.'],
  ['K','Das sind Kinder.','Those are children.']],
 // --- Das Wiegenkind ---
 k7Boss:[['Viele Kinder','Bist du das? Bist du das Licht aus dem Lied?','Is that you? Are you the light in the song?'],
  ['K','Ja. Ich glaube schon.','Yes. I think so.'],
  ['Viele Kinder','Du bist der Richtige. Wegen dir hat sie uns nie behalten. Sie hat immer weitergesucht.','You’re the real one. Because of you, she never kept us. She always went on searching.'],
  ['Viele Kinder','Wir können nicht schlafen. Wir können nicht schlafen. Wir können nicht schlafen!','We can’t sleep. We can’t sleep. We can’t sleep!'],
  ['K','Steckt die Waffen weg, wenn ihr könnt. Ich habe drei Nächte lang zugehört. Ich weiß, wie es geht.','Put your weapons away, if you can. I listened for three nights. I know how it goes.',()=>S.party.length>1],
  ['K','Ich habe drei Nächte lang zugehört. Ich weiß, wie es geht.','I listened for three nights. I know how it goes.',()=>S.party.length<2]],
 k7BossTot:[['','Das Bündel sinkt in sich zusammen. Zwischen den Decken liegen sie, eins neben dem anderen, und atmen im gleichen Takt.','The bundle settles into itself. They lie among the blankets, one beside the other, all breathing in time.'],
  ['Lyra','Sie haben keine Namen, Kael. Keiner hat sie aufgeschrieben. Wir können keinen Stein für sie machen.','They have no names, Kael. Nobody wrote them down. We can’t make a stone for them.',k7Da('lyra')],
  ['K','Keiner hat ihre Namen aufgeschrieben. Es gibt nichts, was auf einen Stein könnte.','Nobody wrote down their names. There’s nothing to put on a stone.',k7Ohne('lyra')],
  ['','Eines hat die Augen noch halb offen. Es hält Kael am Ärmel fest.','One still has its eyes half open. It is holding on to Kael’s sleeve.'],
  ['Kind ohne Namen','Kommt sie noch?','Is she still coming?']],
 k7Heim:[['K','Du brauchst nicht mehr zu warten. Ich bleibe hier, bis du schläfst.','You don’t have to wait anymore. I’ll stay here until you’re asleep.'],
  ['','Kael singt das Lied noch einmal von vorn, ganz leise. Beim letzten Vers sind die Decken leer.','Kael sings the song once more from the beginning, very softly. By the last verse, the blankets are empty.'],
  ['','Es ist nicht dunkel geworden. Eher so, als hätte jemand ein Licht hinausgetragen, in ein anderes Zimmer.','It hasn’t grown dark. It is more as if someone had carried a light out, into another room.'],
  ['K','Sie wird die Decken finden. Sie wird sehen, dass keiner mehr darin liegt.','She’ll find the blankets. She’ll see that nobody is in them anymore.'],
  ['Tarek','Dann wird sie wissen, dass jemand gesungen hat.','Then she’ll know that somebody sang.',k7Da('tarek')],
  ['K','Oder sie denkt, man hat ihr wieder jemanden weggenommen.','Or she’ll think that someone has been taken from her again.']],
 k7Schick:[['K','Nein. Aber ihr könnt zu ihr gehen. Sie sucht jemanden zum Zudecken, und ihr braucht jemanden, der singt.','No. But you can go to her. She’s looking for someone to tuck in, and you need someone who sings.'],
  ['K','Sagt ihr etwas von mir. Sagt ihr: Warte auf mich.','Tell her something from me. Tell her: Wait for me.'],
  ['Kind ohne Namen','Warte auf mich. ...Das kann ich mir merken.','Wait for me. ...I can remember that.']],
 k7Schick2:[['','Sie gehen hinaus in die Nacht, jedes mit seiner Decke über den Schultern. Ganz am Ende dreht sich eines um und winkt.','They go out into the night, each with a blanket over its shoulders. At the very end, one of them turns around and waves.'],
  ['K','Ich habe ihr gerade alle Kinder geschickt, die ich nicht retten konnte.','I just sent her all the children I couldn’t save.'],
  ['Brann','Du hast sie nicht allein gelassen. Das ist ein Unterschied.','You didn’t leave them alone. There’s a difference.',k7Da('brann')]],
 k7Zurueck:[['K','Auf ihrem Stein stehen zwei Sätze. Einer davon ist falsch.','There are two sentences on her stone. One of them is wrong.']],
 // --- Der Stein ---
 k7Stein:[['','„Livia. Möge das Licht sie nie wiederfinden.“','“Livia. May the light never find her again.”'],
  ['','Kael nimmt Tomeks Schaufel und setzt die Kante auf das erste Wort des zweiten Satzes.','Kael takes Tomek’s shovel and sets its edge against the first word of the second sentence.',k7Namen],
  ['','Kael sucht einen harten Stein aus dem Geröll und setzt ihn auf das erste Wort des zweiten Satzes.','Kael picks a hard stone from the rubble and sets it against the first word of the second sentence.',()=>!k7Namen()],
  ['K','Mein Licht. So hat sie mich genannt. Dann war das hier nie ein Gebet. Es war ein Verbot.','My light. That’s what she called me. Then this was never a prayer. It was a ban.'],
  ['','Es dauert, bis der Satz fort ist. Auf dem Stein steht jetzt nur noch ein Name.','It takes a while for the sentence to disappear. Now there is only a name on the stone.'],
  ['K','Livia. Ich habe dich gefunden. Jetzt musst du nur noch mich finden.','Livia. I’ve found you. Now you only have to find me.'],
  ['','Das Wiegentuch ist getaut. Kael faltet es zusammen und steckt es ein.','The cradle cloth has thawed. Kael folds it and tucks it away.']],
 k7Danach:[['','„Livia“, steht auf dem Stein. Sonst nichts mehr.','“Livia,” says the stone. Nothing else anymore.']],
 // --- Kapitel 10: bei der Mondlosen ---
 k7Mond1:[['','Sie hält eine Decke im Arm. Es ist nichts darin.','She is holding a blanket in her arms. There is nothing in it.'],
  ['Die Mondlose','Sie sind fort. Alle meine Kleinen. Jemand hat sie mir genommen, während ich dich gesucht habe.','They’re gone. All my little ones. Somebody took them from me while I was searching for you.'],
  ['K','Ich habe sie schlafen gelegt. Mit deinem Lied.','I put them to bed. With your song.'],
  ['','Sie hört es nicht. Die Kälte wird schneidend.','She doesn’t hear. The cold turns cutting.']],
 k7Mond2:[['','Um sie herum stehen Kinder mit Decken über den Schultern. Eines zupft sie am Ärmel.','Children are standing around her with blankets over their shoulders. One of them tugs at her sleeve.'],
  ['Kind ohne Namen','Das ist {der|die} mit dem Lied. {Er|Sie} hat gesagt: Warte auf mich.','That’s the one with the song. {He|She} said: Wait for me.'],
  ['Die Mondlose','...Warten. Ich habe so lange gewartet.','...Wait. I have waited for so long.'],
  ['','Ihre Hand sinkt. Nur für einen Atemzug.','Her hand drops. Only for a single breath.']],
 k7Sang1:[['Livia','Die Kleinen. Du hast sie heimgesungen. Ich dachte, man hätte sie mir weggenommen.','The little ones. You sang them home. I thought someone had taken them from me.'],['K','Sie haben nach dir gefragt. Bis zuletzt.','They asked for you. Until the very end.']],
 k7Sang2:[['','Die Kinder fassen einander an den Händen. Das letzte greift nach Livias Hand. Dann dreht es sich um und winkt.','The children take one another by the hand. The last one reaches for Livia’s. Then it turns around and waves.']],
 k7Schlag1:[['','Die leere Decke fällt zu Boden. Niemand hebt sie auf.','The empty blanket falls to the floor. No one picks it up.']],
 k7Schlag2:[['','Die Kinder stehen noch einen Augenblick da. Eines hebt die Hand, wie zum Winken. Dann ist nichts mehr da, das winken könnte.','The children stand there for a moment longer. One raises a hand, as if to wave. Then there is nothing left that could wave.'],
  ['K','...Ich habe sie zu ihr geschickt.','...I was the one who sent them to her.']],
 // --- Kapitel 10: Magnus ---
 k7MagA:[['K','Ich war in dem Haus. Ich habe die Bretter gesehen.','I’ve been to the house. I saw the boards.'],
  ['Feldherr Magnus','...Dann weißt du es. Sie hat gesagt, es klopft. Ich habe gesagt, ich höre nichts.','...Then you know. She said there was knocking. I said I couldn’t hear anything.']],
 k7MagB:[['K','Du hast ihr mein Wiegentuch ins Grab gelegt. Sie hat es gefunden. Sie dachte, ich bin tot.','You put my cradle cloth in her grave. She found it. She thought I was dead.'],
  ['Feldherr Magnus','Ich wollte nur, dass sie etwas von dir bei sich hat.','I only wanted her to have something of yours with her.']]
});

/* ---------- Beginn ---------- */
async function k7Titel(){await kapKarte(gT(`Kapitel 7 von ${KAP_N}`),gT('Drei Nächte'),7)}
// Neues Spiel+: Wer die Geschichte kennt, darf sie überspringen
async function k7Beginn(){
  const f=S.flags;
  if(S.ng>0&&await ask('Neues Spiel+: Das Kapitel „Drei Nächte“ spielen?',['Spielen','Überspringen'])===1){f.k7Skip=1;save();return}
  f.k7=1;healAll();await k7Titel();await fadeTo(0,600);await sz('k7Anfang');
  if(f.huegelkoenig)await k7KoenigFort();else await sz('k7Koenig');
  save();
}
async function k7KoenigFort(){S.flags.k7=2;await sz('k7Weg');save()}
{const alt=bossHuegel;bossHuegel=async function(){await alt();if(k7Aktiv()&&k7N()===1&&S.flags.huegelkoenig)await k7KoenigFort()}}
{const alt=livGrab;livGrab=async function(){
  const f=S.flags;
  if(k7Aktiv()&&k7N()===6)return k7Stein();
  if(f.k7End)return sz('k7Danach');
  if(k7Aktiv()&&f.livGrab)return sz('k7Zu3');
  if(k7AltDa()){
    if(await ask('Unter dem Reif im Sarg liegt etwas. Das Kapitel „Drei Nächte“ jetzt spielen?',['Hinsehen','Später'])!==0)return;
    f.k7Alt=1;f.k7=3;healAll();await k7Titel();await fadeTo(0,600);await sz('k7AltTuch');await sz('k7Spur');save();return}
  const neu=!f.livGrab;await alt();
  if(neu&&f.livGrab&&k7Aktiv()){f.k7=3;await sz('k7Spur');toast('Eine Spur aus Reif führt nach Norden');save()}
}}

/* ---------- Die drei Nächte ---------- */
const K7_START={1:[3,6,3],2:[10,6,0],3:[15,5,0]},K7_NACHT=['','Die erste Nacht','Die zweite Nacht','Die dritte Nacht'];
async function k7Spur(n){
  if(n!==k7V()+1)return sz('k7ZuFest');
  await sz('k7Spur'+n);await k7NachtBeginn(n);
}
async function k7NachtBeginn(n){
  await fadeTo(1,900);
  S.ttRet={map:S.map,x:S.x,y:S.y,dir:S.dir};S.ttP=S.party;S.ttSeal=S.seal;S.ttClk=S.clk||0;
  S.party=[mkMember('livia',1)];S.party[0].n='Livia';S.k7t=n;S.tt=1;S.ttF={};S.seal=false;
  await kapKarte(gT(K7_NACHT[n]),gT('Haus Morgensang'),0,'Livia');
  const[x,y,d]=K7_START[n];S.map='tt_morgensang';placePlayer(x,y);S.dir=d;mode='walk';BGM=null;
  await fadeTo(0,900);await sz(`k7n${n}Start`);
}
async function k7NachtEnde(){
  const n=S.k7t,r=S.ttRet,f=S.flags;
  await fadeTo(1,1100);
  S.party=S.ttP;S.seal=S.ttSeal;S.clk=S.ttClk;S.tt=0;S.k7t=0;S.ttF=null;S.ttP=null;S.ttRet=null;S.ttSeal=null;S.ttClk=null;S.vis=(S.vis||[]).filter(k=>!k.startsWith('tt_'));
  f.k7v=n;f.wiegenlied=1;if(n===3)f.k7=4;healAll();
  S.map=r.map;placePlayer(r.x,r.y);S.dir=r.dir||0;mode='walk';BGM=null;
  await fadeTo(0,900);await sz(`k7n${n}Ende`);
  await Nar(`Vers ${n} von 3: „${LIED_VERS[n-1]}“`);save();
}
// Laden während einer Nacht: Kaels Stand kommt zurück, der Abdruck liegt wieder da
{const alt=ttRueck;ttRueck=function(s){if(!s.k7t)return alt(s);const pf=s.flags.ttPflicht,r=alt(s);r.k7t=0;r.flags={...r.flags,ttPflicht:pf};return r}}
{const alt=nightA;nightA=function(){return S&&S.k7t?0:alt()}}
{const alt=kapStand;kapStand=function(){return S&&S.k7t?{kopf:gT('Kapitel 7'),name:gT('Drei Nächte')}:alt()}}
async function k7Wiege(){
  const F=S.ttF,n=S.k7t;
  if(n===1&&!F.kind){F.kind=1;return sz('k7n1Kind')}
  return sz(n===3?'k7n3Kind':'k7n1Schaut');
}
async function k7Fenst(i){
  const F=S.ttF,n=S.k7t;
  if(n===1){
    if(i!==1)return Nar('Draußen steht der Mond über dem Hang.');
    if(!F.kind)return sz('k7n1Zuerst');
    await sz('k7n1Fenster');singLied(0);await sz('k7n1Lied');F.ruhig=1;await sleep(900);return k7NachtEnde()}
  if(n===2){
    if(F['w'+i])return Nar('Sie stehen noch da.');
    F['w'+i]=1;return sz('k7n2w'+[1,2,3].filter(j=>F['w'+j]).length)}
  if(i!==3)return Nar('Bretter. Durch die Ritzen kommt kalte Luft.');
  await sz('k7n3Fenster');
  const r=await ask('Was tut Livia?',['Singen','Schweigen']);
  await sz(r===0?'k7n3Singt':'k7n3Zoegern');
  singLied(2);await say('Junge Livia',LIED_VERS[2]);F.aus=1;await sleep(900);await sz('k7n3Lied');return k7NachtEnde();
}
async function k7Mag(){
  const F=S.ttF,n=S.k7t;
  if(n===1)return sz('k7n1Mag');
  if(n===3)return sz('k7n3Mag');
  if(!(F.w1&&F.w2&&F.w3))return sz('k7n2Mag0');
  await sz('k7n2Mag');await fadeTo(1,700);for(let i=0;i<5;i++){sfx('hit');await sleep(260)}F.zu=1;await fadeTo(0,900);
  singLied(1);await sz('k7n2Mag2');return k7NachtEnde();
}
{const alt=ttGoal;ttGoal=function(){return S.k7t?k7Goal():alt()}}
function k7Goal(){
  const F=S.ttF||{},z=(id,t)=>({map:S.map,id,t});
  if(S.k7t===1)return F.kind?z('k7f1','Am Fenster singen'):z('k7wiege','Nach dem Kind sehen');
  if(S.k7t===2){const i=[1,2,3].find(i=>!F['w'+i]);return i?z('k7f'+i,'An die Fenster gehen, an denen es klopft'):z('k7mag','Mit Magnus sprechen')}
  return z('k7f3','Zum Licht am Fenster gehen');
}

/* ---------- Das Haus: Möbel damals und heute ---------- */
const K7_FENSTER=[[1,2],[2,8],[3,14]];
function k7Moebel(a,damals){
  const n=damals?S.k7t:0,F=S.ttF||{},p=(id,x,y,o)=>a.push({id,x,y,...o}),breit=(id,x,y,b,o)=>{p(id,x,y,{...o,b});for(let i=1;i<b;i++)p(id+'_'+i,x+i,y,{spot:1,talk:o.talk})};
  for(const[i,x]of K7_FENSTER){
    const talk=damals?()=>k7Fenst(i):()=>Nar('Das Fenster ist zugenagelt. Von innen sieht man die Spitzen der Nägel.');
    const bild=n===1?{tote:4,ruhig:F.ruhig}:n===2?{tote:F.zu?0:i===2?9:6,zu:F.zu}:n===3?{zu:1,...(i===3?{kerze:F.aus?2:1}:{})}:{zu:1,reif:1};
    breit('k7f'+i,x,1,3,{prop:'k7fenster',flach:1,...bild,talk})}
  p('k7wiege',n===3?18:4,n===3?6:4,{prop:'k7wiege',kind:damals,talk:damals?k7Wiege:()=>Nar(S.flags.k7End?'Die Wiege. Sie ist leer, und das ist in Ordnung.':'Eine leere Wiege. Auf der Matratze liegt Reif, und mitten darin ist eine kleine Mulde.')});
  p('k7truhe',1,7,{prop:'k7truhe',talk:()=>Nar(damals?'Kleine Hemden, dreimal gewaschen und dreimal gefaltet.':'Kleine Hemden, ordentlich gefaltet. Das größte passt einem Kind von drei Tagen.')});
  breit('k7tisch',8,4,3,{prop:'k7tisch',warm:damals,talk:()=>Nar(damals?'Brot, Suppe, zwei Teller. Sie hat ihren nicht angerührt.':'Zwei Teller. Von einem hat jemand gegessen.')});
  breit('k7herd',11,2,2,{prop:'k7herd',warm:damals&&n<3,talk:()=>Nar(damals?'Das Feuer brennt herunter. Holz ist noch da.':'Kalte Asche. Obenauf liegt Reif.')});
  breit('k7bett',17,3,2,{prop:'k7bett',warm:damals,talk:damals&&n===3?()=>sz('k7n3Mag'):()=>Nar(damals?'Das Bett ist gemacht. Schlafen kann sie später.':'Nur auf einer Seite ist das Kissen eingedrückt.')});
}
function k7Ents(){
  const a=[],F=S.ttF||{},n=S.k7t;k7Moebel(a,true);
  if(n===1)a.push({id:'k7mag',x:9,y:6,look:'k7magnus',talk:k7Mag});
  if(n===2)a.push({id:'k7mag',x:11,y:5,look:'k7magnus',talk:k7Mag});
  a.push({id:'k7tuer',x:9,y:12,spot:1,talk:()=>n===3?sz('k7n3Tuer'):Nar('Draußen ist es kalt. Und das Kind ist hier drin.')});
  return a;
}
{const alt=extraEnts;extraEnts=function(){return S&&S.k7t?k7Ents():alt()}}
{const alt=ents;ents=function(){let a=alt();
  if(!k7Frei()||!S.flags.route)return a;const m=S.map,f=S.flags,n=k7N(),an=k7Aktiv();
  if(m==='grab'&&an&&n<3)(n===1?[[10,4],[12,5],[14,5],[16,4],[9,6],[17,6],[11,7],[15,7]]:[[16,8],[17,7],[16,6],[17,5],[16,4],[17,3]]).forEach(([x,y],i)=>{if(!a.some(e=>e.x===x&&e.y===y)&&!(S.x===x&&S.y===y))a.push({id:'k7t'+i,x,y,look:'schatten',shadow:false,talk:()=>Nar(n===1?'Er wartet. Tote können das gut.':'Er sieht nach Norden.')})});
  if(m==='morgensang'){
    k7Moebel(a,false);
    if(an&&n===3)for(const[i,x,y]of[[1,3,5],[2,11,6],[3,15,3]])if(i>k7V())a.push({id:'k7s'+i,x,y,prop:'k7spur',flach:1,an:i===k7V()+1,talk:()=>k7Spur(i)});
    if(an&&n===4)a.push({id:'k7brief',x:9,y:5,prop:'k7brief',flach:1,talk:k7Brief});
  }
  if(m==='morgenhang'){
    if(an&&n===5&&!K7ZUG){a.push({id:'k7boss',x:9,y:9,look:'wiegenkind',talk:k7Boss},{id:'k7boss2',x:10,y:9,spot:1,talk:k7Boss},{id:'k7boss3',x:8,y:9,spot:1,talk:k7Boss})}
    if(K7ZUG)for(let i=0;i<6;i++){const p=9+(now-K7ZUG)/1000-i*1.4,x=i%2?8:10,y=Math.round(p);if(p>8.6&&p<13)a.push({id:'k7z'+i,x,y,wx:0,wy:(p-y)*T,geh:{x:0,y:1},look:'kind',shadow:true,talk:()=>{}})}
    if(f.k7End||an&&n===6)a.push({id:'k7decken',x:12,y:9,prop:'k7decken',eine:f.k7Kinder===2,talk:()=>Nar(f.k7Kinder===2?'Eine einzige Decke ist liegen geblieben. Sie war wohl übrig.':'Decken aus zwanzig Dörfern, ordentlich zusammengelegt.')});
  }
  return a}}
{const alt=onEnter;onEnter=async function(){
  const f=S.flags;
  if(S.map==='grab'&&k7Faellig()){await k7Beginn();return}
  if(k7Aktiv()){
    if(S.map==='morgenhang'&&!f.k7hang){f.k7hang=1;await sz('k7Hang');save()}
    if(S.map==='morgensang'&&!f.k7haus){f.k7haus=1;await sz('k7Haus');save()}
    if(S.map==='morgenhang'&&k7N()===5&&!f.k7ruf){f.k7ruf=1;await sz('k7Ruf');save()}
  }
  return alt()}}
async function k7Brief(){await sz('k7Brief');S.flags.k7=5;healAll();save()}

/* ---------- Das Wiegenkind und die Entscheidung ---------- */
async function k7Boss(){
  const f=S.flags;await sz('k7Boss');f.wiegenlied=1;
  if(await battle(['wiegenkind'],{boss:1,noFlee:1,intro:'Das Wiegenkind kann nicht schlafen!'})!=='win')return;
  await sz('k7BossTot');
  const r=await ask('Was tut Kael für die Kinder ohne Namen?',['Sie heimsingen','Sie zu Livia schicken']);
  if(r===0){f.k7Kinder=1;singLied(0);await sz('k7Heim')}
  else{f.k7Kinder=2;await sz('k7Schick');K7ZUG=now;await sleep(2200);await sz('k7Schick2');K7ZUG=0}
  f.k7=6;healAll();await sz('k7Zurueck');save();
}
async function k7Stein(){
  const f=S.flags;await sz('k7Stein');f.k7End=1;await gainGear('k7tuch','Gefunden');
  await Nar(!f.turmTop?'Ziel: Die Spitze des Sternenturms am Bergpass.':'Ziel: die Kathedrale des Lichts in Aurenhall.');save();
}
{const alt=gkBereit;gkBereit=function(){return k7Aktiv()?null:alt()}}
TRAVEL.push(['morgenhang',9,12,()=>!!S.flags.k7End]);

/* ---------- Folgen in Kapitel 10 ---------- */
{const alt=routeDeny;routeDeny=async function(){
  if(k7Aktiv()){await Nar('Kael bleibt vor der Kathedrale stehen.');await K('Noch nicht. Erst muss ich wissen, was mit meiner Mutter geschehen ist.');await stepBack();return true}
  return alt()}}
// Aufgerufen in mondlose() und magnusLivia() (js/mutter.js)
const k7Wahl=()=>(S.flags.k7End&&S.flags.k7Kinder)||0;
async function k7Mond(){if(k7Wahl())await sz('k7Mond'+k7Wahl())}
async function k7MondEnde(gesungen){if(k7Wahl())await sz((gesungen?'k7Sang':'k7Schlag')+k7Wahl())}
{const alt=gKampfStart;gKampfStart=async function(){
  await alt();const e=B&&B.en.find(e=>e.id==='mondlose');if(!e||!k7Wahl())return;
  if(k7Wahl()===1){e.st.atk=Math.round(e.st.atk*1.15);e.st.mag=Math.round(e.st.mag*1.15);await bmsg('Die Mondlose sucht nach den Kindern. Ihre Verzweiflung macht sie stärker.',1500)}
  else{e.still=1;await bmsg('Die Mondlose zögert. Jemand hat ihr gesagt, sie soll warten.',1500)}}}

/* ---------- Ziele ---------- */
function k7Ziel(){
  if(!k7Aktiv())return null;
  const f=S.flags,n=k7N(),v=k7V(),z=(map,id,t)=>({map,id,t});
  if(n===1)return z('grab','huegelkoenig','Ziel: Den Hügelkönig auf dem großen Grabhügel besiegen');
  if(n===2)return z('grab','livgrab','Ziel: Grab sieben in den Hügelgräbern');
  if(n===3)return f.k7hang?z('morgensang','k7s'+(v+1),'Ziel: Den Spuren im Haus Morgensang folgen'):{map:'morgenhang',t:'Ziel: Der Spur aus Reif nach Norden folgen'};
  if(n===4)return z('morgensang','k7brief','Ziel: Das Blatt unter dem Tisch lesen');
  if(n===5)return z('morgenhang','k7boss','Ziel: Vor dem Haus weint jemand');
  return z('grab','livgrab','Ziel: Zurück zu Grab sieben');
}
{const alt=mutterZiel;mutterZiel=function(){return k7Ziel()||alt()}}
const K7_HAUPT=['','Der Hügelkönig lässt die Toten nicht vorbei. Besieg ihn auf dem großen Grabhügel.','Sieh dir Grab sieben an. Dort soll Livia liegen, Kaels Mutter.','Folge der Spur aus Reif in das Haus Morgensang und erlebe Livias letzte drei Nächte.','In der Stube von Haus Morgensang hat sich ein Blatt aus dem Eis gelöst. Lies es.','Vor dem Haus weinen Kinder, die nicht schlafen können. Sing für sie.','Geh zurück zu Grab sieben. Auf dem Stein steht ein Satz zu viel.'];
{const alt=goalTeile;goalTeile=function(){const G=alt();
  if(k7Aktiv())G.main=K7_HAUPT[k7N()]+(k7N()===3?' '+gT(`Erlebte Nächte: ${k7V()} von 3.`):'');
  else if(k7AltDa())G.side.push(nz('k7alt','Im Sarg von Grab sieben liegt noch etwas unter dem Reif. Ein neues Kapitel wartet.',{map:'grab',id:'livgrab'}));
  return G}}

/* ---------- Abspann ---------- */
const K7_ABS={
 1:{n:'Haus Morgensang',ton:'morgen',bg:['huegel'],p:[['haus',150,{w:36}],['blumen',90]],t:['Kael hat die Bretter von den Fenstern genommen. Im Haus Morgensang wohnt niemand. Aber die Betten sind bezogen, falls jemand kommt, der nicht schlafen kann.','Kael took the boards off the windows. Nobody lives in Morgensang House. But the beds are made, in case anyone comes along who can’t sleep.']},
 2:{n:'Haus Morgensang',ton:'nacht',bg:['huegel'],p:[['haus',150,{w:36,name:1}]],t:['In mondlosen Nächten steht im Haus Morgensang ein Fenster offen. Wer vorbeigeht, hört Kinder flüstern. Dann singt jemand, und es wird still.','On moonless nights, a window stands open at Morgensang House. Those who pass by can hear children whispering. Then someone sings, and all is quiet.']},
 '2z':{n:'Haus Morgensang',ton:'nacht',p:[['haus',150,{w:36}]],t:['Kael ging nur noch einmal in das Haus Morgensang zurück. Auf den Dielen lag kein Reif mehr. Es war einfach ein leeres Haus.','Kael went back to Morgensang House only once. There was no more frost on the floorboards. It was just an empty house.']}
};
for(const k in K7_ABS)I18N_D[K7_ABS[k].t[0]]=K7_ABS[k].t[1];
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art),f=S.flags;if(!f.k7End||art==='licht')return T;
  const t=K7_ABS[f.livia===2?'2z':f.k7Kinder===2?2:1];T.splice(Math.max(0,T.length-1),0,{...t,t:t.t[0]});return T}}

/* ---------- Tagebuch ---------- */
TB.push({k:'k7haus',w:f=>f.k7v>=3,n:'Drei Nächte',t:['In der ersten Nacht hat sie gesungen. In der zweiten hat er die Fenster vernagelt. In der dritten stand jemand mit einer Kerze davor. Ich war dabei. Ich habe geschlafen.'],r:'Er hat gesagt: Ich halt dich fest. Es war ernst gemeint. Es hat nur niemanden gehalten.'},
 {k:'k7kinder',w:f=>f.k7Kinder,n:'Die ohne Namen',t:['Ich habe zum ersten Mal vor vielen gesungen. Ich war zu tief, und den zweiten Vers habe ich zu früh angefangen. Es hat sich keiner beschwert.'],r:'Eines hat mich am Ärmel festgehalten. Man sieht den Abdruck noch.'},
 {k:'k7stein',w:f=>f.k7End,n:'Ein Satz weniger',t:['Auf Mutters Stein stand, dass das Licht sie nicht finden soll. Mein Licht. So hat sie mich genannt. Der Satz ist jetzt weg.'],r:'Severus hat dreihundert Siegel bezahlt. Ich wüsste gern, ob er auch die Bretter bezahlt hat.'});

/* ---------- Englisch ---------- */
wrEN({
 'Drei Nächte':'Three Nights','Kapitel 7 · Drei Nächte':'Chapter 7 · Three Nights','Haus Morgensang':'Morgensang House','Haus Morgensang · vor zwanzig Jahren':'Morgensang House · Twenty Years Ago','Hang hinter den Gräbern':'Slope Beyond the Graves','Erst hinaus aus dem Haus.':'Leave the house first.',
 'Die erste Nacht':'The First Night','Die zweite Nacht':'The Second Night','Die dritte Nacht':'The Third Night',
 'Junge Livia':'Young Livia','Junger Magnus':'Young Magnus','Gestalt mit Kerze':'Figure with a Candle','Viele Kinder':'Many Children','Kind ohne Namen':'Nameless Child','Das Wiegenkind':'The Cradle Child','Wiegentuch aus Grab sieben':'Cradle Cloth From Grave Seven',
 'Wir sind noch gar nicht müde.':'We’re not even tired yet.','Warum singt sie nur für dich?':'Why does she only sing for you?','Es ist so dunkel in den Decken.':'It’s so dark inside the blankets.',
 'Ein Bündel aus Decken und Schatten, größer als ein Haus. Es weint und schläft nie.':'A bundle of blankets and shadow, bigger than a house. It cries and never sleeps.',
 'Kinder aus geleerten Dörfern. Keiner hat ihre Namen aufgeschrieben, und keiner hat sie zu Bett gebracht. Kein Schwert hat sie besiegt. Sie sind eingeschlafen.':'Children from emptied villages. Nobody wrote down their names, and nobody put them to bed. No sword defeated them. They fell asleep.',
 'Aus den Falten schauen immer mehr Augen. »Du bist der Richtige. Wegen dir hat sie uns nie behalten.«':'More and more eyes peer out from the folds. “You’re the real one. Because of you, she never kept us.”',
 'Wir wollten auch nur einmal gewiegt werden.':'We only wanted to be rocked to sleep, too. Just once.','Noch... ein Lied...':'One more... song...',
 'Für sie singen':'Sing for Them','Die drei Verse aus Livias drei Nächten. Der erste macht still, der zweite wärmt die Gruppe, der dritte bringt den Schlaf.':'The three verses from Livia’s three nights. The first brings silence, the second warms the party, the third brings sleep.',
 'Das Weinen wird leiser. Alle Augen sind auf Kael gerichtet.':'The crying grows softer. Every eye is on Kael.','Eine kleine Hand lässt die Decke los.':'A small hand lets go of the blanket.','Ein Paar Augen fällt zu. Dann noch eins.':'A pair of eyes falls shut. Then another.','Jemand in den Decken summt falsch mit.':'Somebody in the blankets hums along, out of tune.','»Noch eins. Bitte noch eins.«':'“One more. Please, one more.”',
 'Ein Augenpaar nach dem anderen geht zu. Das Weinen hört auf.':'One pair of eyes after another falls shut. The crying stops.','Die Kinder lauschen. Sie greifen nicht an.':'The children are listening. They don’t attack.','Keine Klinge hilft hier':'No blade can help here','Das Wiegenkind kann nicht schlafen!':'The Cradle Child cannot sleep!',
 'Neues Spiel+: Das Kapitel „Drei Nächte“ spielen?':'New Game+: Play the chapter “Three Nights”?','Unter dem Reif im Sarg liegt etwas. Das Kapitel „Drei Nächte“ jetzt spielen?':'Something lies beneath the frost in the coffin. Play the chapter “Three Nights” now?','Hinsehen':'Look closer',
 'Eine Spur aus Reif führt nach Norden':'A trail of frost leads north','Draußen steht der Mond über dem Hang.':'Outside, the moon hangs above the slope.','Sie stehen noch da.':'They’re still standing there.','Bretter. Durch die Ritzen kommt kalte Luft.':'Boards. Cold air comes in through the cracks.',
 'Was tut Livia?':'What does Livia do?','Singen':'Sing','Schweigen':'Stay silent','Was tut Kael für die Kinder ohne Namen?':'What does Kael do for the nameless children?','Sie heimsingen':'Sing them home','Sie zu Livia schicken':'Send them to Livia',
 'Am Fenster singen':'Sing at the window','Nach dem Kind sehen':'Look in on the baby','An die Fenster gehen, an denen es klopft':'Go to the windows where someone is knocking','Mit Magnus sprechen':'Talk to Magnus','Zum Licht am Fenster gehen':'Go to the light at the window',
 'Das Fenster ist zugenagelt. Von innen sieht man die Spitzen der Nägel.':'The window is nailed shut. From the inside, you can see the points of the nails.','Die Wiege. Sie ist leer, und das ist in Ordnung.':'The cradle. It is empty, and that is all right.','Eine leere Wiege. Auf der Matratze liegt Reif, und mitten darin ist eine kleine Mulde.':'An empty cradle. Frost covers the mattress, and there is a small hollow in the middle of it.',
 'Kleine Hemden, dreimal gewaschen und dreimal gefaltet.':'Tiny shirts, washed three times and folded three times.','Kleine Hemden, ordentlich gefaltet. Das größte passt einem Kind von drei Tagen.':'Tiny shirts, neatly folded. The largest would fit a baby three days old.',
 'Brot, Suppe, zwei Teller. Sie hat ihren nicht angerührt.':'Bread, soup, two plates. She hasn’t touched hers.','Zwei Teller. Von einem hat jemand gegessen.':'Two plates. Somebody ate from one of them.','Das Feuer brennt herunter. Holz ist noch da.':'The fire is burning low. There’s still some wood left.','Kalte Asche. Obenauf liegt Reif.':'Cold ashes, with frost on top.',
 'Das Bett ist gemacht. Schlafen kann sie später.':'The bed is made. She can sleep later.','Nur auf einer Seite ist das Kissen eingedrückt.':'The pillow is dented on one side only.','Draußen ist es kalt. Und das Kind ist hier drin.':'It’s cold outside. And the baby is in here.',
 'Er wartet. Tote können das gut.':'He is waiting. The dead are good at that.','Er sieht nach Norden.':'He is looking north.','Eine einzige Decke ist liegen geblieben. Sie war wohl übrig.':'A single blanket has been left behind. There must have been one too many.','Decken aus zwanzig Dörfern, ordentlich zusammengelegt.':'Blankets from twenty villages, neatly folded.',
 'Noch nicht. Erst muss ich wissen, was mit meiner Mutter geschehen ist.':'Not yet. First I have to know what happened to my mother.','Die Mondlose sucht nach den Kindern. Ihre Verzweiflung macht sie stärker.':'The Moonless One is searching for the children. Despair makes her stronger.','Die Mondlose zögert. Jemand hat ihr gesagt, sie soll warten.':'The Moonless One hesitates. Someone told her to wait.',
 'Ziel: Den Hügelkönig auf dem großen Grabhügel besiegen':'Goal: Defeat the Barrow King on the great mound','Ziel: Den Spuren im Haus Morgensang folgen':'Goal: Follow the prints in Morgensang House','Ziel: Der Spur aus Reif nach Norden folgen':'Goal: Follow the trail of frost north','Ziel: Das Blatt unter dem Tisch lesen':'Goal: Read the sheet of paper under the table','Ziel: Vor dem Haus weint jemand':'Goal: Someone is crying outside the house','Ziel: Zurück zu Grab sieben':'Goal: Return to grave seven',
 'Der Hügelkönig lässt die Toten nicht vorbei. Besieg ihn auf dem großen Grabhügel.':'The Barrow King won’t let the dead pass. Defeat him on the great mound.','Sieh dir Grab sieben an. Dort soll Livia liegen, Kaels Mutter.':'Take a look at grave seven. Livia, Kael’s mother, is said to lie there.','Folge der Spur aus Reif in das Haus Morgensang und erlebe Livias letzte drei Nächte.':'Follow the trail of frost to Morgensang House and live through Livia’s last three nights.',
 'In der Stube von Haus Morgensang hat sich ein Blatt aus dem Eis gelöst. Lies es.':'In the parlor of Morgensang House, a sheet of paper has come loose from the ice. Read it.','Vor dem Haus weinen Kinder, die nicht schlafen können. Sing für sie.':'Outside the house, children who can’t sleep are crying. Sing for them.','Geh zurück zu Grab sieben. Auf dem Stein steht ein Satz zu viel.':'Go back to grave seven. There’s one sentence too many on the stone.',
 'Im Sarg von Grab sieben liegt noch etwas unter dem Reif. Ein neues Kapitel wartet.':'Something still lies beneath the frost in the coffin of grave seven. A new chapter awaits.',
 'In der ersten Nacht hat sie gesungen. In der zweiten hat er die Fenster vernagelt. In der dritten stand jemand mit einer Kerze davor. Ich war dabei. Ich habe geschlafen.':'On the first night, she sang. On the second, he boarded up the windows. On the third, someone stood outside with a candle. I was there. I was asleep.','Er hat gesagt: Ich halt dich fest. Es war ernst gemeint. Es hat nur niemanden gehalten.':'He said: I’ll hold you tight. He meant it. It just didn’t hold anyone.',
 'Die ohne Namen':'The Ones Without Names','Ich habe zum ersten Mal vor vielen gesungen. Ich war zu tief, und den zweiten Vers habe ich zu früh angefangen. Es hat sich keiner beschwert.':'It was the first time I ever sang for a crowd. I was too low, and I came in early on the second verse. Nobody complained.','Eines hat mich am Ärmel festgehalten. Man sieht den Abdruck noch.':'One of them held on to my sleeve. You can still see the mark.',
 'Ein Satz weniger':'One Sentence Less','Auf Mutters Stein stand, dass das Licht sie nicht finden soll. Mein Licht. So hat sie mich genannt. Der Satz ist jetzt weg.':'Mother’s stone said that the light should never find her. My light. That’s what she called me. The sentence is gone now.','Severus hat dreihundert Siegel bezahlt. Ich wüsste gern, ob er auch die Bretter bezahlt hat.':'Severus paid for three hundred seals. I’d like to know whether he paid for the boards, too.'
});
fRegel('Erlebte Nächte: {0} von 3.','Nights relived: {0} of 3.');
for(let i=0;i<3;i++)I18N_D[`Vers ${i+1} von 3: „${LIED_VERS[i]}“`]=`Verse ${i+1} of 3: “${I18N_D[LIED_VERS[i]]}”`;
