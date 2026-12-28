// Sunseal · Die Weißdorngilde: Vampirjäger mit Pflock und Armbrust, die Kael am Tag und in der Nacht jagen, solange er Vampirblut trägt
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (direkt nach silbergilde.js, vor monsterbuch.js und start.js).
/* Gegenstück zur Silbergilde. Regeln (ab Kapitel 2, höchstens ein Angriff je Tag und einer je Nacht, immer eine Warnung, nie in Städten) und Schrittzahlen kommen von dort.
   Wen sie jagen: nur Kael oder Kaela mit Vampirblut (S.flags.vampir). Man trägt immer nur eines von beiden, also jagt immer nur eine Gilde.
   Stärke: genau drei Viertel der Silbergilde. Jeder Jäger hat dieselben Werte wie sein Gegenstück (WD_VORBILD), aber nur WD_KRAFT der LP und des Schadens.
     Wer die Silbergilde ändert, ändert damit auch die Weißdorngilde.
   Weißdorn: Kael in Vampirgestalt (m.vampG) nimmt von ihnen mehr Schaden, so viel wie Wolfsgestalten von Silber (SI_SILBER).
   S.flags: wdAb, wdErst, wdZul, wdN, wdWeg, wdM (1 verschont, 2 getötet) wie siAb, siErst, siZul, siN, siWeg, siM; S.wd wie S.si */

const WD_KRAFT=.75,WD_VORBILD={vampirjaeger:'silberjaeger',vampirjaegerin:'silberjaegerin',vampirveteran:'silberveteran',vampirmeister:'silbermeisterin'};
const WD_ALLE=Object.keys(WD_VORBILD);
const wdBlut=()=>!!S&&!!S.flags.vampir;
const wdJagdOk=()=>!zbRuhe()&&siFrei()&&wdBlut()&&mode==='walk'&&OUTDOOR.has(S.map)&&S.map!=='stadt'&&!!MAPS[S.map].enc&&S.flags.wdAb!=null&&siHaelfte()>=S.flags.wdAb
  &&(S.flags.wdZul==null||siHaelfte()-S.flags.wdZul>=(S.flags.wdM===1||hzHat('S')?SI_SELTEN:1))&&!rwJagdOk()&&!(isNight()&&S.flags.rwNacht===nachtNr());

/* ---------- Aussehen ---------- */
const WD_HOLZ='#d8bc8c',WD_BLUETE=(M,x,y,r=1.1)=>{const b=smR('#f6f0e6','#8a7a6a','#ffffff');for(let i=0;i<5;i++){const a=i*1.257-1.57;M.dk(x+Math.cos(a)*r,y+Math.sin(a)*r,r*.8,r*.8,b,{h:.66})}M.dp(x,y,'#d83a4a')};
// Pflock: ein armlanger, geschälter Weißdornast mit geschwärzter Spitze, am Griff ein Blütenzweig
SW_BILD.wdpflock=function(M,v){const h=smR(v.c,'#3a2010','#fff4d8'),e=smStahl;
  M.ds([[-4,0,1.5],[4,0,1.8],[13,0,1.7]],h,{rand:1,h:.6});M.ds([[12.4,0,1.7],[16.4,0,1.1],[20.4,0,.4]],smR('#5a4030','#1a0c08','#c8a078'),{rand:1,h:.62});
  M.ds([[4,-1.9,.6],[4,1.9,.6]],e,{h:.66});M.ds([[11.6,-1.8,.6],[11.6,1.8,.6]],e,{h:.66});for(const u of[-2.6,-.8,1])M.dl(u,1.2,u+.6,-1.2,'#6a2a24');
  M.dl(6.6,-.6,9.8,-.4,h[1]);WD_BLUETE(M,5.6,-2.8)};
// Armbrust der Gilde: Bolzen aus Holz statt aus Stahl
SW_BILD.wdarmbrust=function(M,v){const h=smR(v.c,'#1a0c14'),s=smStahl;
  M.ds([[-5,0,1.5],[0,0,1.2],[13,0,1]],h,{rand:1,h:.56});M.ds([[-5,-.6,.9],[-7,-1.6,1.6]],h,{rand:1,h:.52});
  M.ds([[8.6,-9,.5],[11.4,-6,1],[12.8,0,1.4],[11.4,6,1],[8.6,9,.5]],s,{rand:1,h:.6});M.dl(8.6,-9,3.4,0,'#f0e8d8');M.dl(8.6,9,3.4,0,'#f0e8d8');
  M.ds([[3.6,0,.9],[13,0,.9],[18.4,0,.3]],smR(WD_HOLZ,'#4a2a14','#fff4d8'),{rand:1,h:.68});WD_BLUETE(M,1,-2.4,.9)};
// Spieß des Gildenmeisters: heller Schaft, lange Holzspitze, darunter ein Kranz aus Weißdorn
SW_BILD.wdspiess=function(M){smSchaft(M,'#c8a878',0,smStahl);smSpitze(M,3.5,-1,-14,2,WD_HOLZ);const g_=smR('#4a7a3a','#142008','#a8d07a');
  M.s([[1,1.4,.8],[6,1.4,.8]],smStahl,{rand:1,h:.6});M.s([[-.6,2.6,.8],[3.5,4,1],[7.4,2.6,.8]],g_,{rand:1,h:.58});
  const b=smR('#f6f0e6','#8a7a6a','#ffffff');for(const[x,y]of[[-.8,2],[2.2,3.8],[5.4,3.8],[8,1.8]]){M.k(x,y,1.3,1.2,b,{rand:1,h:.68});M.p(Math.round(x),Math.round(y),'#d83a4a')}
  M.s([[1.4,6,.7],[-.6,9,.8],[-1.4,12.4,.4]],smR('#8a2030'),{rand:1,h:.6})};
const WD_P={t:'schwert',k:'wdpflock',c:WD_HOLZ},WD_A={t:'schwert',k:'wdarmbrust',c:'#6a4028'},WD_S={t:'speer',k:'wdspiess',c:WD_HOLZ};
Object.assign(LK,{
  vampirjaeger:{hair:'#2e2420',hs:'short',beard:'#2e2420',skin:'#d8a880',a:{t:'leder',c:'#3a4632',trim:'#e8dcc0'},w:WD_A,h:{t:'hut',c:'#28241e'},cape:'#5a1e28',legs:'#2a2620',boots:'#1c1814'},
  vampirjaegerin:{hair:'#e0c078',hs:'long',fem:1,skin:'#f0ccac',a:{t:'leder',c:'#5a2630',trim:'#e8dcc0'},w:WD_P,cape:'#34402e',legs:'#2e2822',boots:'#1c1814'},
  vampirveteran:{hair:'#c8c0b0',hs:'short',beard:'#c8c0b0',skin:'#b8845e',a:{t:'platte',c:'#5a5648',tab:'#5a1e28',trim:'#d8c8a0'},w:WD_P,h:{t:'hut',c:'#3a3428'},cape:'#34402e',legs:'#2a2620',boots:'#1c1814'},
  vampirmeister:{hair:'#a8a4a0',hs:'short',beard:'#a8a4a0',skin:'#e0b490',a:{t:'platte',c:'#6a6450',tab:'#34402e',trim:'#f4ead0'},w:WD_S,cape:'#6a1c28',legs:'#26241e',boots:'#181410'}});
Object.assign(NF,{
  vampirjaeger:{f:'wirr',bart:'kurz',auge:'klein',iris:'#8a6a3a',breit:1,hut:'filz',band:'#f0e6d0',schal:'#7a2430'},
  vampirjaegerin:{f:'zoepfe',auge:'schmal',iris:'#7a9a4a',freck:1,schal:'#f0e6d0'},
  vampirveteran:{f:'glatze',bart:'lang',auge:'klein',iris:'#6a7a8a',alt:2,breit:2,hut:'filz',band:'#7a2430',schal:'#7a2430'},
  vampirmeister:{f:'glatt',bart:'spitz',auge:'weich',iris:'#6a8a5a',alt:2,schal:'#34402e',kette:'#f4ead0'}});
for(const id of WD_ALLE)nfAnmelden(id);
Object.assign(PORT,{'Vampirjäger':'vampirjaeger','Vampirjägerin':'vampirjaegerin','Gildenmeister Korbinian':'vampirmeister'});

/* ---------- Beute ---------- */
EQ.weissdornspiess={n:'Korbinians Weißdornspieß',s:'w',who:['cassian'],get atk(){return jeKap(15,19,24)},spd:3,v:{...WD_S,fx:'#fff0d0'}};
EQ.weissdornring={n:'Liobas Weißdornring',s:'r',who:FQ_ALLE,mag:4,def:6};
for(const k of['weissdornspiess','weissdornring'])RZ_NO.add(k);

/* ---------- Gegner ---------- */
const wdGegner=(id,o)=>{const v=EN[WD_VORBILD[id]],{silber,lines,...w}=v;return{...w,dorn:1,look:id,tn:o.n,...o,hp:Math.round(v.hp*WD_KRAFT),xp:Math.round(v.xp*WD_KRAFT),g:Math.round(v.g*WD_KRAFT)}};
Object.assign(EN,{
  vampirjaeger:wdGegner('vampirjaeger',{n:'Vampirjäger',lines:['Ein Bolzen genügt. Ich habe zwölf.','Im Spiegel sieht man dich noch. Das ist ein gutes Zeichen.','Bleib in der Sonne stehen. Nur kurz.']}),
  vampirjaegerin:wdGegner('vampirjaegerin',{n:'Vampirjägerin',lines:['Zähl deine Herzschläge. Ich warte.','Weißdorn lügt nicht.','Du hast Durst. Man sieht es dir an.']}),
  vampirveteran:wdGegner('vampirveteran',{n:'Alter Vampirjäger',lines:['Früher standen die Vampire auf den Kirchenfenstern. Frag nicht, woher ich das weiß.','Ich bin zu alt zum Weglaufen. Du auch bald.','Immer schön mit dem Rücken zur Sonne, Kinder.']}),
  vampirmeister:wdGegner('vampirmeister',{n:'Gildenmeister Korbinian',lines:['Lioba hat auch gelächelt, bis zuletzt.','Sag mir, wie viele noch bei dir sind. Zähl sie laut.','Ich bin nicht wütend. Ich bin nur diesmal pünktlich.']})});
Object.assign(LORE,{
  vampirjaeger:['Ein Jäger der Weißdorngilde. Er richtet seine Armbrust auf einen Diener der Sonne.','Die Weißdorngilde gab es schon, bevor der Orden seine Kathedrale baute. Ihre ersten Gegner trugen Kronen.'],
  vampirjaegerin:['Eine Jägerin der Weißdorngilde. Sie trägt Blüten am Gürtel und Unrecht im Herzen.','Sie pflanzt für jeden Toten einen Weißdorn. An manchen Dörfern stehen inzwischen Hecken.'],
  vampirveteran:['Ein alter Jäger der Weißdorngilde. Er erzählt Lügen über die Stifter des Ordens.','Er hat als Junge die Fenster der Kathedrale geputzt. Eines der Gesichter hat er später wiedergesehen, nachts, auf der Straße.'],
  vampirmeister:['Korbinian führt die Weißdorngilde an. Er verfolgt, wen das Licht mit der Nacht beschenkt hat.','Korbinian. Seine Tochter Lioba trank Vampirblut, um nachts bei den Kranken zu wachen. Im Frühjahr waren alle Betten leer.']});
// Jeder Angriff ist so stark wie der des Gegenstücks bei der Silbergilde, das Viertel weniger rechnet bufM ab
Object.assign(FAEH,{
  vampirjaeger:[{gross:1,n:['Bolzen ins Herz','Bolt to the Heart'],a:'wurf',m:2.2,c:['#f4e4c0','#8a5a34'],v:['legt einen Bolzen aus Weißdorn ein und hält den Atem an.','loads a hawthorn bolt and holds his breath.']},
    {n:['Doppelschuss','Double Shot'],a:'hieb',m:.72,mal:2,fx:'hieb',c:['#e8d4a8']},
    {n:['Knoblauchsud','Garlic Brew'],a:'wurf',m:.9,st:['gift',.5,1],c:['#e8f0b0','#a8b850']}],
  vampirjaegerin:[{n:['Dornenwirbel','Whirl of Thorns'],a:'alle',m:.72,fx:'dorn',c:['#4a7a3a','#f6f0e6']},
    {n:['Pflock ins Knie','Stake to the Knee'],a:'hieb',m:1.2,b:['schwach',2],sprung:1,fx:'hieb',c:['#e8d4a8']},
    {n:['Spiegelblitz','Mirror Flash'],a:'wurf',mag:1,m:.7,st:['blind',.6,2],c:['#ffffff','#ffe8a0']}],
  vampirveteran:[{gross:1,n:['Hammer und Pflock','Hammer and Stake'],a:'hieb',m:2.4,b:['mark',2],fx:'wucht',c:['#f4e4c0'],v:['setzt den Pflock an und holt mit dem Hammer aus.','sets the stake and draws back the hammer.']},
    {n:['Weihrauch','Incense'],a:'selbst',freunde:1,b:['def',2],g:.6,c:['#f0e6d0']},
    {n:['Alter Trick','Old Trick'],a:'hieb',m:1.4,fx:'wucht',c:['#d8bc8c']}],
  vampirmeister:[{gross:1,n:['Tagesanbruch','Daybreak'],a:'alle',m:1.45,fx:'dorn',c:['#fff0b0','#ffb040'],v:['klappt eine Laterne voller Spiegel auf. Licht sammelt sich darin.','opens a lantern full of mirrors. Light gathers inside it.']},
    {n:['Liobas Kranz','Lioba’s Wreath'],a:'hieb',m:.8,mal:2,b:['mark',2],sprung:1,fx:'dorn',c:['#4a7a3a','#f6f0e6']},
    {n:['Spiegelscherben','Mirror Shards'],a:'alle',mag:1,m:.6,st:['blind',.25,2],fx:'staub',c:['#ffffff','#ffe8a0']},
    {n:['Pfiff der Gilde','Guild Whistle'],a:'ruf',wer:['vampirjaeger'],max:1,ph:2,g:2,c:['#f0e6d0','#34402e']}]});
PHASE.vampirmeister=['Korbinian nimmt den Schal ab. Am Hals trägt er zwei kleine Narben, dicht nebeneinander.'];
BOSSRUF.vampirmeister=['Sie war so sicher wie du. Genau so sicher!','Wer sagt es dir... wenn dein Licht nur noch Durst ist...'];
BA_FARBE.vampirmeister=['#fff0b0','#3a1420'];
BA_BILD.vampirmeister={
  // Mitten in der Nacht geht die Sonne auf: Strahlen aus der Spiegellaterne, dann bricht Weißdorn aus dem Boden und blüht
  async 'Tagesanbruch'(e,z){
    const Y=k=>104-EASE.io(ulK(k,.18,.55))*62;
    ulBuehne(4100,['#1a1030','#8a3048','#ffb860'],['#3a2a20','#120a0c'],(k,a)=>{ulSternhimmel(a*(1-ulK(k,.2,.45)));ulSonne(92,Y(k),20,a);baWolken('#5a2038',a*.5,6,24);g.globalAlpha=a;ulBerge('#24101c',24,1.6,a)});
    await baLaden(e,'#ffe8a0',1000);baGrollen();
    for(let i=0;i<9;i++)ulBild(1300,k=>{const w=-.5+i*.24+k*.12;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=ulA(k,.25,.4)*.26;const x=92,y=42,l=300;ulVieleck([[x,y],[x+Math.cos(w)*l,y+Math.sin(w)*l],[x+Math.cos(w+.09)*l,y+Math.sin(w+.09)*l]],i%2?'#fff0b0':'#ffb040');g.restore()},0,i*50);
    await sleep(900);e.pose='strike';
    for(let i=0;i<9;i++){const x=z.mx-60+i*15,y=z.my+8-(i%3)*9,h=34+(i*13%22);
      ulBild(1700,k=>{const q=EASE.o(ulK(k,0,.16)),a=1-ulK(k,.8,1);g.save();g.globalAlpha=a;const s=(i%2?1:-1)*3,H_=h*q;ulVieleck([[x-3,y],[x+s-1,y-H_*.6],[x+s*1.6,y-H_],[x+s+1.6,y-H_*.55],[x+3,y]],'#2a180c');ulVieleck([[x-1.6,y],[x+s-.2,y-H_*.6],[x+s*1.5,y-H_*.94],[x+1,y]],WD_HOLZ);
        const b=EASE.o(ulK(k,.24,.42));for(const[u,v]of[[-4,.35],[5,.52],[-3,.74]])if(b>0){for(let j=0;j<5;j++){const w=j*1.257;ulKreis(x+s*v+u+Math.cos(w)*2.2*b,y-h*v+Math.sin(w)*2.2*b,1.7*b,'#fffaf0',a)}ulKreis(x+s*v+u,y-h*v,1*b,'#d83a4a',a)}g.restore()},0,i*38)}
    await sleep(360);
    baEin(z,z.mx,z.my,'#ffe8a0',['#fffaf0','#d8bc8c','#ffb040'],17,'#fff4d0');
    for(let i=0;i<26;i++)ulBild(1300,k=>ulKreis(z.mx-70+i*5.4+Math.sin(k*6+i)*6,z.my-62+(i*17%30)+k*58,1.5,i%4?'#fffaf0':'#ffc8cc',(1-k)*.9),0,i*14);
    await sleep(1150);e.pose=null;await baHeim(e,200)}};

/* ---------- Weißdorn im Kampf ---------- */
const wdDorn=()=>!!B&&B.en.some(e=>e.d.dorn);
{const alt=bufM;bufM=function(u,t,mag){return alt(u,t,mag)*(u.d&&u.d.dorn?WD_KRAFT*(t.vampG?SI_SILBER:1):1)}}
// Auch Vampirjäger geraten nicht in Panik. Beim ersten Mal erklärt der Kampf, was Weißdorn anrichtet
{const alt=panikPruefen;panikPruefen=async function(){
  if(!wdDorn())return alt();
  if(!B.wdTipp&&!B.wa&&aliveEn().length&&B.pa.some(m=>m.hp>0&&m.vampG)){B.wdTipp=1;await bmsg('Weißdorn brennt im Vampirblut! In Vampirgestalt nimmt Kael mehr Schaden.',1700);quiet()}}}

/* ---------- Texte ---------- */
AU_BLEIBT.add('vampirmeister');
szNeu({
 wdErst:[['','Am Wegrand blüht ein Weißdorn, und davor warten drei Leute. Einer hält Kael einen Handspiegel entgegen und sieht lange hinein.','A hawthorn is in bloom by the roadside, and three people are waiting in front of it. One of them holds up a hand mirror to Kael and studies it for a long time.',()=>S.chap>=3],
  ['','Am Wegrand blüht ein Weißdorn, und davor warten zwei Leute. Einer hält Kael einen Handspiegel entgegen und sieht lange hinein.','A hawthorn is in bloom by the roadside, and two people are waiting in front of it. One of them holds up a hand mirror to Kael and studies it for a long time.',()=>S.chap<3],
  ['Vampirjäger','Ganz blass schon. Das Blut ist frisch.','Already pale. The blood is fresh.'],
  ['K','Ich gehöre zum Sonnenorden. Ihr zielt auf das Licht selbst.','I belong to the Sun Order. You are aiming at the Light itself.',siSiegel],
  ['K','Nehmt die Waffen runter. Ich will euch nichts tun.','Lower your weapons. I don’t want to hurt you.',siOhne],
  ['Vampirjägerin','Sonnenorden. Mit Vampirblut. Unsere Gründer hätten gelacht, und dann hätten sie geschossen.','The Sun Order. With vampire blood. Our founders would have laughed, and then they would have fired.',siSiegel],
  ['Vampirjägerin','Heute nicht. Das glaube ich dir sogar.','Not today. I even believe you.',siOhne],
  ['Vampirjägerin','Wir sind die Weißdorngilde. Wir jagen Vampire. Sag, brennt die Sonne schon?','We are the Hawthorn Guild. We hunt vampires. Tell me, does the sun burn yet?'],
  ['K','Ein wenig. Das ist Reinheit.','A little. That is purity.',siSiegel],
  ['K','Jeden Tag.','Every day.',siOhne],
  ['Vampirjägerin','Dann ist es zu spät.','Then it is too late.'],
  ['Serana','Die haben nicht einmal nach Geld gefragt. Solche Leute machen mir Angst.','They haven’t even asked for money. People like that scare me.',rjHat('serana')],
  ['Nox','*niest wegen der Blüten und knurrt dann weiter*','*sneezes at the blossoms, then goes on growling*',rjHat('wolf')]],
 wdErstNach:[['','Die Jäger weichen zurück. Der Handspiegel bleibt im Gras liegen. Er hat einen Sprung, und Kaels Bild darin ist sehr blass.','The hunters fall back. The hand mirror is left lying in the grass. It is cracked, and Kael’s reflection in it is very faint.'],
  ['Lyra','Sie hat gefragt, ob die Sonne brennt. Als hätte sie das schon oft gefragt.','She asked if the sun burns. As if she had asked it many times before.',rjHat('lyra')],
  ['K','Der Spiegel ist kaputt. Mehr ist da nicht.','The mirror is broken. That’s all it is.',siSiegel],
  ['K','Ich sehe mich kaum noch. Vielleicht ist das besser so.','I can barely see myself anymore. Maybe it’s better that way.',siOhne]],
 wdVor:[['','Ein alter Mann sitzt auf einem Stein am Weg und flicht einen Kranz aus Weißdorn. Er steht erst auf, als der Kranz fertig ist.','An old man sits on a stone by the road, weaving a wreath of hawthorn. He does not get up until it is finished.'],
  ['Gildenmeister Korbinian','Fünfmal habe ich andere geschickt. Das war feige von mir. Ich heiße Korbinian.','Five times I sent others. That was cowardly of me. My name is Korbinian.'],
  ['K','Geht nach Hause, alter Mann. Ich diene den Menschen.','Go home, old man. I serve the people.'],
  ['Gildenmeister Korbinian','Das hat Lioba auch gesagt. Meine Tochter. Sie hat das Blut getrunken, um nachts bei den Kranken zu wachen.','That is what Lioba said, too. My daughter. She drank the blood so she could watch over the sick at night.'],
  ['Gildenmeister Korbinian','Die Sonne brennt, weil sie mich reinigt, hat sie gesagt. Und jeden Morgen war ein Bett mehr leer.','The sun burns because it is cleansing me, she said. And every morning, one more bed was empty.'],
  ['Lyra','Kael... das mit der Sonne hast du auch gesagt. Fast genauso.','Kael... you said that about the sun, too. Almost word for word.',()=>has('lyra')&&!!S.seal],
  ['K','Das ist etwas anderes.','That’s different.'],
  ['Gildenmeister Korbinian','Ja. Das hat sie auch gesagt.','Yes. She said that, too.']],
 wdNochmal:[['Gildenmeister Korbinian','Ich habe einen neuen Kranz geflochten. Komm. Noch einmal.','I have woven a new wreath. Come. Once more.']],
 wdNach:[['','Der Spieß liegt zerbrochen im Weißdorn. Korbinian setzt sich wieder auf seinen Stein, als wäre er nur müde.','The spear lies broken in the hawthorn. Korbinian sits down on his stone again, as if he were merely tired.'],
  ['Gildenmeister Korbinian','Bei Lioba habe ich zu lange gewartet. Bei dir war ich zu alt. Entscheide du.','With Lioba, I waited too long. With you, I was too old. You decide.']],
 wdJa:[['','Kael hebt den Kranz auf und legt ihn dem alten Mann in den Schoß. Die Dornen brennen an den Fingern.','Kael picks up the wreath and lays it in the old man’s lap. The thorns burn at the touch.'],
  ['K','Das Licht prüft mich. Ich werde bestehen, und niemand wird leer aufwachen.','The Light is testing me. I will pass, and no one’s bed will be empty.',siSiegel],
  ['K','Ich weiß, wie es ist, wenn man die leeren Betten nicht sehen will.','I know what it is like to refuse to see the empty beds.',siOhne],
  ['Gildenmeister Korbinian','Lioba hätte jetzt getrunken. Gut. Ich pfeife meine Leute zurück. Ein paar werden trotzdem kommen.','Lioba would have drunk by now. Good. I will call my people back. A few will come all the same.'],
  ['Gildenmeister Korbinian','Das ist ihr Ring. Zähl jeden Morgen, wer noch bei dir ist. Und wenn einer fehlt, dann frag nicht das Licht. Frag dich.','This is her ring. Count every morning who is still with you. And if someone is missing, don’t ask the Light. Ask yourself.']],
 wdNein:[['K','Wer Diener der Sonne jagt, hat keinen Morgen verdient.','Those who hunt servants of the sun deserve no morning.',siSiegel],
  ['K','Ihr kommt sonst wieder. Es tut mir leid.','You would only come back. I’m sorry.',siOhne],
  ['Gildenmeister Korbinian','Schade. Ich hätte mich gern geirrt.','A pity. I would have liked to be wrong.'],
  ['','Danach ist es sehr still. Kael ist nicht mehr müde und nicht mehr durstig. Erst nach einer Weile fällt auf, warum.','Afterward, it is very quiet. Kael is no longer tired and no longer thirsty. It takes a while to realize why.'],
  ['Lyra','Wisch dir den Mund ab, Kael. Bitte.','Wipe your mouth, Kael. Please.',rjHat('lyra')],
  ['','Am Waldrand löscht jemand eine Laterne. Dann noch jemand. Die Gilde hat zugesehen.','At the edge of the forest, someone puts out a lantern. Then someone else does. The guild was watching.']],
 wdRest:[['','Zwei Jäger treten hinter einer Hecke hervor. Die Blüten an ihren Mänteln sind verwelkt.','Two hunters step out from behind a hedge. The blossoms on their coats have withered.'],
  ['Vampirjägerin','Korbinian zählt nur noch seine Bäume. Wir zählen weiter unsere Toten.','Korbinian only counts his trees now. We are still counting our dead.']]
});
for(const id of WD_ALLE)for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
wrEN({
 'Vampirjäger':'Vampire Hunter','Vampirjägerin':'Vampire Huntress','Alter Vampirjäger':'Old Vampire Hunter','Gildenmeister Korbinian':'Guildmaster Korbinian',
 'Korbinians Weißdornspieß':'Korbinian’s Hawthorn Spear','Liobas Weißdornring':'Lioba’s Hawthorn Ring','Die Weißdorngilde':'The Hawthorn Guild',
 'Ein Bolzen genügt. Ich habe zwölf.':'One bolt is enough. I have twelve.','Im Spiegel sieht man dich noch. Das ist ein gutes Zeichen.':'You still show up in the mirror. That’s a good sign.','Bleib in der Sonne stehen. Nur kurz.':'Stay there in the sun. Just for a moment.',
 'Zähl deine Herzschläge. Ich warte.':'Count your heartbeats. I’ll wait.','Weißdorn lügt nicht.':'Hawthorn doesn’t lie.','Du hast Durst. Man sieht es dir an.':'You’re thirsty. It shows.',
 'Früher standen die Vampire auf den Kirchenfenstern. Frag nicht, woher ich das weiß.':'Vampires used to be in the church windows. Don’t ask me how I know.','Ich bin zu alt zum Weglaufen. Du auch bald.':'I’m too old to run. Soon you will be, too.','Immer schön mit dem Rücken zur Sonne, Kinder.':'Keep your backs to the sun, children.',
 'Lioba hat auch gelächelt, bis zuletzt.':'Lioba smiled, too, to the very end.','Sag mir, wie viele noch bei dir sind. Zähl sie laut.':'Tell me how many are still with you. Count them out loud.','Ich bin nicht wütend. Ich bin nur diesmal pünktlich.':'I’m not angry. I’m just on time this once.',
 'Ein Jäger der Weißdorngilde. Er richtet seine Armbrust auf einen Diener der Sonne.':'A hunter of the Hawthorn Guild. He aims his crossbow at a servant of the sun.',
 'Die Weißdorngilde gab es schon, bevor der Orden seine Kathedrale baute. Ihre ersten Gegner trugen Kronen.':'The Hawthorn Guild existed before the Order built its cathedral. Its first quarry wore crowns.',
 'Eine Jägerin der Weißdorngilde. Sie trägt Blüten am Gürtel und Unrecht im Herzen.':'A huntress of the Hawthorn Guild. She wears blossoms on her belt and wickedness in her heart.',
 'Sie pflanzt für jeden Toten einen Weißdorn. An manchen Dörfern stehen inzwischen Hecken.':'She plants a hawthorn for every one of the dead. Around some villages, they have grown into hedges.',
 'Ein alter Jäger der Weißdorngilde. Er erzählt Lügen über die Stifter des Ordens.':'An old hunter of the Hawthorn Guild. He tells lies about the founders of the Order.',
 'Er hat als Junge die Fenster der Kathedrale geputzt. Eines der Gesichter hat er später wiedergesehen, nachts, auf der Straße.':'As a boy, he cleaned the cathedral windows. He later saw one of those faces again, at night, on the road.',
 'Korbinian führt die Weißdorngilde an. Er verfolgt, wen das Licht mit der Nacht beschenkt hat.':'Korbinian leads the Hawthorn Guild. He pursues those to whom the Light has given the night.',
 'Korbinian. Seine Tochter Lioba trank Vampirblut, um nachts bei den Kranken zu wachen. Im Frühjahr waren alle Betten leer.':'Korbinian. His daughter Lioba drank vampire blood to watch over the sick at night. By spring, every bed was empty.',
 'Korbinian nimmt den Schal ab. Am Hals trägt er zwei kleine Narben, dicht nebeneinander.':'Korbinian takes off his scarf. On his neck are two small scars, close together.',
 'Sie war so sicher wie du. Genau so sicher!':'She was as certain as you. Every bit as certain!','Wer sagt es dir... wenn dein Licht nur noch Durst ist...':'Who will tell you... when your Light is nothing but thirst...',
 'Weißdorn brennt im Vampirblut! In Vampirgestalt nimmt Kael mehr Schaden.':'Hawthorn burns in vampire blood! In Vampire Form, Kael takes more damage.',
 'Die Weißdorngilde hat Kael gestellt!':'The Hawthorn Guild has cornered Kael!','Zwei Vampirjäger auf eigene Faust greifen an!':'Two vampire hunters attack on their own account!','Korbinian hebt den Weißdornspieß!':'Korbinian raises his hawthorn spear!',
 'Weiße Blüten auf dem Weg. Die Vampirjäger sind nah.':'White blossoms on the road. Vampire hunters are close.','Eine Laterne im Dunkeln. Die Vampirjäger sind nah.':'A lantern in the dark. Vampire hunters are close.',
 'Die Weißdorngilde verliert Kaels Spur.':'The Hawthorn Guild loses Kael’s trail.','Die Weißdorngilde nimmt Kaels Spur wieder auf.':'The Hawthorn Guild picks up Kael’s trail again.',
 'Korbinian gehen lassen':'Let Korbinian go','Korbinian töten':'Kill Korbinian',
 'Die Weißdorngilde jagt Vampire und jeden Menschen, der Vampirblut getrunken hat, am Tag und in der Nacht. Fliehen kann man vor ihr nicht.':'The Hawthorn Guild hunts vampires and every human who has drunk vampire blood, by day and by night. There is no running from them in battle.',
 'Blüten auf dem Weg oder eine Laterne im Wald warnen dich ein paar Schritte vorher. In Städten und Häusern greift sie nicht an.':'Blossoms on the road or a lantern in the woods warn you a few steps ahead. They do not attack in towns and houses.',
 'Weißdorn brennt: In Vampirgestalt nimmt Kael von ihnen mehr Schaden. Am Tag sind sie gefährlicher, weil Kael nur die halben LP hat. Wer das Vampirblut aufgibt, den verlieren sie.':'Hawthorn burns: in Vampire Form, Kael takes more damage from them. They are more dangerous by day, when Kael has only half HP. If you give up the vampire blood, they lose your trail.',
 'Leute mit Pflöcken und Blüten am Mantel fragen mich, ob die Sonne brennt. Natürlich brennt sie. Sie ist heilig.':'People with stakes, and blossoms on their coats, ask me if the sun burns. Of course it burns. It is holy.',
 'Die Vampirjäger hatten einen Spiegel dabei. Ich war kaum darin zu sehen. Ich habe Nox gefragt, ob ich noch da bin. Er hat mir die Hand geleckt.':'The vampire hunters had a mirror with them. I could barely be seen in it. I asked Nox if I was still here. He licked my hand.',
 'Die Weißdorngilde ist älter als unsere Kathedrale. Ihre ersten Gegner trugen Kronen. Ich weiß jetzt, wessen Bilder bei uns im Dom hängen.':'The Hawthorn Guild is older than our cathedral. Its first quarry wore crowns. Now I know whose portraits hang there.',
 'Ich habe Korbinian gehen lassen. Jeden Morgen zähle ich, wer noch da ist. Ich sage den anderen nicht, warum.':'I let Korbinian go. Every morning I count who is still here. I don’t tell the others why.',
 'Korbinian ist tot. Ich weiß noch, dass ich danach nicht mehr durstig war. Mehr schreibe ich nicht auf.':'Korbinian is dead. I remember that I was no longer thirsty afterward. That is all I will write down.',
 'Korbinian pflanzte noch viele Bäume. Für Kael hielt er einen Platz frei und hoffte jedes Jahr, ihn nicht zu brauchen.':'Korbinian planted many more trees. He kept a place free for Kael, and every year he hoped he would not need it.',
 'Auf Korbinians Grab wuchs ein Weißdorn. Die Gilde brach daraus neue Pflöcke.':'A hawthorn grew on Korbinian’s grave. The guild cut new stakes from it.'
});

/* ---------- Die Jagd ---------- */
const wdGruppe=()=>{const l=S.chap>=3&&S.flags.wdM!==1?SI_DREI:SI_ZWEI;return l[(S.flags.wdN||0)%l.length].map(s=>WD_ALLE.find(k=>WD_VORBILD[k]===s))};
async function wdAngriff(){
  const f=S.flags;f.wdZul=siHaelfte();delete S.wd;
  if(!f.wdM&&(f.wdN||0)>=SI_MEISTERIN)return wdMeister();
  const erst=!f.wdErst;if(erst){await sz('wdErst');f.wdErst=1}else if(f.wdM===1&&!f.wdRest){await sz('wdRest');f.wdRest=1}
  if(await battle(wdGruppe(),{noFlee:1,music:'reiter',intro:f.wdM===1?'Zwei Vampirjäger auf eigene Faust greifen an!':'Die Weißdorngilde hat Kael gestellt!'})!=='win')return;
  f.wdN=(f.wdN||0)+1;
  if(erst){await sz('wdErstNach');
    await info('<h3>Die Weißdorngilde</h3><p>Die Weißdorngilde jagt Vampire und jeden Menschen, der Vampirblut getrunken hat, am Tag und in der Nacht. Fliehen kann man vor ihr nicht.</p><p>Blüten auf dem Weg oder eine Laterne im Wald warnen dich ein paar Schritte vorher. In Städten und Häusern greift sie nicht an.</p><p>Weißdorn brennt: In Vampirgestalt nimmt Kael von ihnen mehr Schaden. Am Tag sind sie gefährlicher, weil Kael nur die halben LP hat. Wer das Vampirblut aufgibt, den verlieren sie.</p>')}
  save();
}
async function wdMeister(){
  const f=S.flags;await sz(f.wdRede?'wdNochmal':'wdVor');f.wdRede=1;
  if(await battle(['vampirmeister'],{boss:1,noFlee:1,music:'reiter',intro:'Korbinian hebt den Weißdornspieß!'})!=='win')return;
  await sz('wdNach');
  f.wdM=await waFrage('Korbinian gehen lassen','Korbinian töten')===0?1:2;f.wdN=(f.wdN||0)+1;save();
  await sz(f.wdM===1?'wdJa':'wdNein');
  await gainGear(f.wdM===1?'weissdornring':'weissdornspiess','Erhalten');save();
}
{const alt=onStep;onStep=async function(){
  const karte=S.map,vor=S.steps,wolfN=S.flags.wolfAngN,vampN=S.flags.vampAngN,siAb=S.flags.siAb,r=await alt();
  if(!S||r||mode!=='walk'||S.map!==karte||S.steps<vor||S.flags.wolfAngN!==wolfN||S.flags.vampAngN!==vampN)return r;// gerade gekämpft, geredet oder den Ort gewechselt
  const f=S.flags;if(!siFrei()||f.siAb!==siAb)return r;// die Meldung der Silbergilde hat Vorrang, einen Schritt später sind wir dran
  if(!wdBlut()){if(f.wdAb!=null){delete f.wdAb;delete S.wd;if(f.wdErst){f.wdWeg=1;toast('Die Weißdorngilde verliert Kaels Spur.')}save()}return r}
  // Frisches Vampirblut (oder ein alter Spielstand): die nächste Tageshälfte bleibt noch ruhig
  if(f.wdAb==null){f.wdAb=siHaelfte()+1;if(f.wdWeg){delete f.wdWeg;toast('Die Weißdorngilde nimmt Kaels Spur wieder auf.')}save();return r}
  if(!wdJagdOk())return r;
  if(!S.wd)S.wd={z:rwZahl(SI_SPUR),w:0};
  if(--S.wd.z>0)return r;
  if(!S.wd.w){S.wd.w=1;S.wd.z=rwZahl(SI_NAH);sfx('no');toast(isNight()?'Eine Laterne im Dunkeln. Die Vampirjäger sind nah.':'Weiße Blüten auf dem Weg. Die Vampirjäger sind nah.');return r}
  await wdAngriff();return true}}

/* ---------- Tagebuch und Enden ---------- */
TB.push({k:'weissdorn',w:f=>f.wdErst&&!f.wdM,n:'Die Weißdorngilde',t:[
  'Leute mit Pflöcken und Blüten am Mantel fragen mich, ob die Sonne brennt. Natürlich brennt sie. Sie ist heilig.',
  'Die Vampirjäger hatten einen Spiegel dabei. Ich war kaum darin zu sehen. Ich habe Nox gefragt, ob ich noch da bin. Er hat mir die Hand geleckt.',
  'Die Weißdorngilde ist älter als unsere Kathedrale. Ihre ersten Gegner trugen Kronen. Ich weiß jetzt, wessen Bilder bei uns im Dom hängen.']},
 {k:'weissdornfrei',w:f=>f.wdM===1,n:'Die Weißdorngilde',t:['Ich habe Korbinian gehen lassen. Jeden Morgen zähle ich, wer noch da ist. Ich sage den anderen nicht, warum.']},
 {k:'weissdorntot',w:f=>f.wdM===2,n:'Die Weißdorngilde',t:['Korbinian ist tot. Ich weiß noch, dass ich danach nicht mehr durstig war. Mehr schreibe ich nicht auf.']});
{const alt=endeTag;endeTag=async function(art){await alt(art);const m=S.flags.wdM;
  if(m===1&&wdBlut())await Nar('Korbinian pflanzte noch viele Bäume. Für Kael hielt er einen Platz frei und hoffte jedes Jahr, ihn nicht zu brauchen.');
  else if(m===2)await Nar('Auf Korbinians Grab wuchs ein Weißdorn. Die Gilde brach daraus neue Pflöcke.')}}
