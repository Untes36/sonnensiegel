// Sunseal · Die Silbergilde: Werwolfjäger mit Silberschwertern, die Kael am Tag und in der Nacht jagen, solange er Wolfsblut trägt
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach rhovan.js, vor monsterbuch.js und start.js).
/* Wen sie jagen: nur Kael oder Kaela mit Wolfsblut (S.flags.halbwolf). Nox jagen sie nicht, auch nicht als Werwolf: Für sie ist er ein Wolf und kein
   Mensch, der Wolfsblut getrunken hat. Wer zur Vampirfürstin wechselt, den verlieren sie. Wer zurückwechselt, wird wieder gejagt.
   Wie oft: ab Kapitel 2 höchstens ein Angriff je Tag und einer je Nacht, vorher immer eine Warnung. Nachts hat Rhovans Rudel Vorrang (rhovan.js).
   Silber: Verwandelte Helden (m.wolfG) nehmen von ihnen mehr Schaden (SI_SILBER). Dafür geraten Jäger nie in Panik (noxwolf.js).
   S.flags: siAb ab dieser Tageshälfte darf gejagt werden, siErst erste Begegnung, siZul Tageshälfte des letzten Angriffs, siN besiegte Gruppen,
     siWeg Spur durch Vampirblut verloren, siM Meisterin 1 verschont (nur noch selten ein Angriff), 2 getötet (die Jagd geht weiter)
   S.si {z,w}: Schritte bis zum nächsten Ereignis, w=1 Kael wurde schon gewarnt */

const SI_AB_KAPITEL=2,SI_SPUR=[35,90],SI_NAH=[8,14],SI_MEISTERIN=5,SI_SELTEN=6,SI_SILBER=1.25;
const siHaelfte=()=>Math.floor((S.clk||0)/(DAYN/2));// gerade Zahl: Tag, ungerade: Nacht
const siBlut=()=>!!S&&!!S.flags.halbwolf;
const siFrei=()=>waNormal()&&!S.flags.endA&&!(S.flags.endB&&!S.flags.route)&&S.chap>=SI_AB_KAPITEL;
const siJagdOk=()=>!zbRuhe()&&siFrei()&&siBlut()&&mode==='walk'&&OUTDOOR.has(S.map)&&S.map!=='stadt'&&!!MAPS[S.map].enc&&S.flags.siAb!=null&&siHaelfte()>=S.flags.siAb
  &&(S.flags.siZul==null||siHaelfte()-S.flags.siZul>=(S.flags.siM===1||hzHat('S')?SI_SELTEN:1))&&!rwJagdOk()&&!(isNight()&&S.flags.rwNacht===nachtNr());

/* ---------- Aussehen ---------- */
// Silberschwert: helle Klinge mit blauem Schimmer, im Heft ein Wolfskopf
SW_BILD.silber=function(M,v){const s=smR('#a8b4cc','#1c2444','#ffffff');
  smKlinge(M,{L:v.L||24,hw:v.hw||1.7,c:'#e4ecfa',bis:'#b8ccf0',edge:'#ffffff',tx:(u,e,q)=>q<.72&&Math.abs(e)<.5?(Math.floor(u)%4===0?'#ffffff':'#7a94cc'):null});
  M.ds([[4.6,-4.8,.5],[3.2,-2.8,.9],[3,0,1.2],[3.2,2.8,.9],[4.6,4.8,.5]],s,{rand:1,h:.62});
  M.dk(3.2,0,1.9,1.8,s,{rand:1,h:.66});for(const e of[-1.3,1.3])M.ds([[4,e,.7],[5.8,e*1.2,.4]],s,{h:.7});M.dp(3.4,0,'#8ad0ff');
  smGriff(M,'#2c3048',s,(v.L||24)>27?1.6:0)};
const SI_W={t:'schwert',k:'silber',c:'#e4ecfa'},SI_WL={t:'lang',k:'silber',c:'#e4ecfa',L:30,hw:2.1};
Object.assign(LK,{
  silberjaeger:{hair:'#4a382c',hs:'short',beard:'#4a382c',skin:'#dcae88',a:{t:'leder',c:'#3e4656',trim:'#c8d0e0'},w:SI_W,h:{t:'hut',c:'#2c323e'},cape:'#4a5468',legs:'#2a2c36',boots:'#1e1c22'},
  silberjaegerin:{hair:'#a85a34',hs:'long',fem:1,skin:'#ecc4a4',a:{t:'leder',c:'#4a4256',trim:'#c8d0e0'},w:SI_W,cape:'#4a5468',legs:'#2e2a36',boots:'#1e1c22'},
  silberveteran:{hair:'#9a9aa2',hs:'short',beard:'#9a9aa2',skin:'#c89a78',a:{t:'platte',c:'#6a7488',tab:'#3a4660',trim:'#dce4f0'},w:SI_WL,cape:'#3a4458',legs:'#2a2c36',boots:'#1e1c22'},
  silbermeisterin:{hair:'#d8dce6',hs:'long',fem:1,skin:'#e8c0a2',a:{t:'platte',c:'#8a98b4',tab:'#24304e',trim:'#f0f4ff'},w:SI_WL,cape:'#24304e',legs:'#22263a',boots:'#181824'}});
Object.assign(NF,{
  silberjaeger:{f:'kurz',bart:'stoppel',auge:'klein',iris:'#7a94b0',breit:1,hut:'filz',band:'#c8d0e0',schal:'#5a6478'},
  silberjaegerin:{f:'pferd',auge:'schmal',iris:'#5a9a8a',freck:1,schal:'#5a6478'},
  silberveteran:{f:'stoppel',bart:'voll',auge:'klein',iris:'#8a94a4',alt:2,breit:2,pelz:'#7a7680'},
  silbermeisterin:{f:'kranzzopf',auge:'klar',iris:'#8ab8e0',alt:1,pelz:'#d4d8e4',kette:'#dce8ff'}});
for(const id of['silberjaeger','silberjaegerin','silberveteran','silbermeisterin'])nfAnmelden(id);
Object.assign(PORT,{'Silberjäger':'silberjaeger','Silberjägerin':'silberjaegerin','Gildenmeisterin Reinhild':'silbermeisterin'});

/* ---------- Beute ---------- */
EQ.silberklinge={n:'Reinhilds Silberklinge',s:'w',who:['brann','serana'],get atk(){return jeKap(16,20,25)},spd:2,v:{...SI_W,fx:'#c8dcff'}};
EQ.gildenring={n:'Ring der Silbergilde',s:'r',who:FQ_ALLE,atk:4,def:6};
for(const k of['silberklinge','gildenring'])RZ_NO.add(k);

/* ---------- Gegner ---------- */
// Jeder einzelne ist stärker als ein Schattenreiter, gemessen mit tests/balance-test.mjs (silber-zwei gegen reiter-zwei, silber-drei gegen reiter-drei)
Object.assign(EN,{
  silberjaeger:{human:1,silber:1,lvS:1,noEsc:1,n:'Silberjäger',tn:'Silberjäger',look:'silberjaeger',hp:590,atk:33,def:13,mag:14,spd:14,xp:190,g:130,lines:['Silber fragt nicht, wer du bist.','Bleib auf zwei Beinen. Dann geht es schneller.','Ich habe schon größere Wölfe gesehen.']},
  silberjaegerin:{human:1,silber:1,lvS:1,noEsc:1,n:'Silberjägerin',tn:'Silberjägerin',look:'silberjaegerin',hp:530,atk:32,def:11,mag:16,spd:18,xp:190,g:130,lines:['Links herum! Lasst {ihn|sie} nicht in den Wald!','Ich höre dein Herz. Es schlägt zu schnell für einen Menschen.','Für unser Dorf.']},
  silberveteran:{human:1,silber:1,lvS:1,noEsc:1,n:'Alter Silberjäger',tn:'Alter Silberjäger',look:'silberveteran',hp:700,atk:35,def:16,mag:10,spd:10,xp:220,g:160,lines:['Vierzig Jahre. Neunundzwanzig Wölfe.','Du bist jung. Das waren sie alle.','Haltet Abstand. Lasst das Silber arbeiten.']},
  silbermeisterin:{boss:1,human:1,silber:1,lvS:1,noEsc:1,n:'Gildenmeisterin Reinhild',tn:'Gildenmeisterin Reinhild',look:'silbermeisterin',hp:2150,atk:38,def:15,mag:20,spd:16,xp:760,g:420,lines:['Wendel hat auch gesagt, er hat es im Griff.','Zeig mir das Tier. Ich will wissen, wen ich vor mir habe.','Ich hasse dich nicht. Ich komme nur rechtzeitig.']}});
Object.assign(LORE,{
  silberjaeger:['Ein Jäger der Silbergilde. Ein Söldner, der einen Streiter des Lichts mit einem Ungeheuer verwechselt.','Die Silbergilde nimmt nur Leute auf, die jemanden an einen Werwolf verloren haben. Geld verlangt sie nie.'],
  silberjaegerin:['Eine Jägerin der Silbergilde. Schnell, stur und blind für das Licht.','Sie schläft mit dem Schwert im Arm, seit jemand aus der eigenen Familie nachts an der Tür gekratzt hat.'],
  silberveteran:['Ein alter Jäger der Silbergilde. Er sollte längst am Ofen sitzen.','Er schnitzt für jeden erlegten Wolf eine Kerbe. Daneben schreibt er den Namen, den der Mensch vorher hatte.'],
  silbermeisterin:['Reinhild führt die Silbergilde an. Sie stellt sich gegen das Geschenk des Lichts.','Reinhild. Ihr Bruder Wendel trank Wolfsblut, um sein Dorf zu schützen. Eines Nachts erkannte er es nicht mehr.']});
Object.assign(FAEH,{
  silberjaeger:[{gross:1,n:['Silberstoß','Silver Thrust'],a:'hieb',m:2.2,fx:'hieb',c:['#e8f0ff'],v:['senkt die silberne Klinge und zielt auf das Herz.','lowers the silver blade and aims for the heart.']},
    {n:['Klingenfolge','Blade Sequence'],a:'hieb',m:.72,mal:2,fx:'hieb',c:['#c8dcff']},
    {n:['Eisenhut','Wolfsbane'],a:'wurf',m:.9,st:['gift',.5,1],c:['#8a7ae0','#c8b8ff']}],
  silberjaegerin:[{n:['Silberwirbel','Silver Whirl'],a:'alle',m:.72,fx:'hieb',c:['#e8f0ff']},
    {n:['Sehnenschnitt','Hamstring Cut'],a:'hieb',m:1.2,b:['schwach',2],sprung:1,fx:'hieb',c:['#c8dcff']},
    {n:['Silberstaub','Silver Dust'],a:'wurf',mag:1,m:.7,st:['blind',.6,2],c:['#ffffff','#b8ccf0']}],
  silberveteran:[{gross:1,n:['Neunundzwanzig Kerben','Twenty-Nine Notches'],a:'hieb',m:2.4,b:['mark',2],fx:'wucht',c:['#e8f0ff'],v:['hebt das Langschwert mit beiden Händen.','raises the longsword in both hands.']},
    {n:['Ruhige Hand','Steady Hand'],a:'selbst',freunde:1,b:['def',2],g:.6,c:['#c8dcff']},
    {n:['Schwerer Hieb','Heavy Blow'],a:'hieb',m:1.4,fx:'wucht',c:['#dce4f0']}],
  silbermeisterin:[{gross:1,n:['Silbermond','Silver Moon'],a:'alle',m:1.45,fx:'hieb',c:['#e8f0ff','#8ab8ff'],v:['hält die Klinge ins Licht, bis sie weiß leuchtet.','holds her blade to the light until it glows white.']},
    {n:['Wendels Klinge','Wendel’s Blade'],a:'hieb',m:.8,mal:2,b:['mark',2],sprung:1,fx:'hieb',c:['#c8dcff']},
    {n:['Silberstaub','Silver Dust'],a:'alle',mag:1,m:.6,st:['blind',.25,2],fx:'staub',c:['#ffffff','#b8ccf0']},
    {n:['Ruf der Gilde','Call of the Guild'],a:'ruf',wer:['silberjaeger'],max:1,ph:2,g:2,c:['#c8dcff','#3a4660']}]});
PHASE.silbermeisterin=['Reinhild wirft den Umhang ab. Darunter trägt sie eine alte Narbe, vier Krallen breit.'];
BOSSRUF.silbermeisterin=['Du kämpfst wie er. Genau wie er!','Wer passt auf... wenn du dich selbst nicht mehr kennst...'];
BA_FARBE.silbermeisterin=['#e8f0ff','#1c2848'];
BA_BILD.silbermeisterin={
  // Der Mond wird zur Klinge: ein Kreis aus Silber, dann ein Schnitt durch die ganze Gruppe
  async 'Silbermond'(e,z){
    ulBuehne(3900,['#060a18','#1c2c58','#6a86c0'],['#202a44','#080a14'],(k,a)=>{ulSternhimmel(a);ulMond(70,40,18+EASE.o(ulK(k,0,.45))*12,a,['#f8fbff','#c4d2ee','#a8c8ff']);baWolken('#141c38',a*.5,6,20);g.globalAlpha=a;ulBerge('#0a1024',26,1.1,a)});
    await baLaden(e,'#dce8ff',1000);baGrollen();
    ulBild(1100,k=>{const q=EASE.o(ulK(k,0,.7)),a=ulA(k,.1,.25);g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';for(const[b,c]of[[9,'#4a78d0'],[4,'#b8d4ff'],[1.6,'#ffffff']]){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.arc(z.mx,z.my-22,46,-1.57,-1.57+q*6.28);g.stroke()}g.restore()});
    await sleep(760);e.pose='strike';e.run=1;await baHin(e,z.mx-36,z.my,260,EASE.i);e.run=0;
    for(let i=0;i<5;i++)ulSchnitt(z.mx,z.my-20,-.9+i*.45,i%2?'#a8c8ff':'#ffffff',6,520,i*50);
    baEin(z,z.mx,z.my,'#dce8ff',['#ffffff','#b8ccf0','#8ab8ff'],17,'#f0f6ff');
    for(let i=0;i<28;i++)ulBild(1200,k=>ulKreis(z.mx-66+i*5+Math.sin(k*6+i)*5,z.my-60+(i*17%30)+k*56,1.5,i%3?'#dce8ff':'#ffffff',(1-k)*.9),0,i*14);
    await sleep(1050);await baHeim(e,420)}};

/* ---------- Silber im Kampf ---------- */
const siSilber=()=>!!B&&B.en.some(e=>e.d.silber);
{const alt=bufM;bufM=function(u,t,mag){return alt(u,t,mag)*(u.d&&u.d.silber&&t.wolfG?SI_SILBER:1)}}
// Jäger kennen Werwölfe: Sie geraten nicht in Panik. Beim ersten Mal erklärt der Kampf, was Silber anrichtet
{const alt=panikPruefen;panikPruefen=async function(){
  if(!siSilber())return alt();
  if(!B.siTipp&&!B.wa&&aliveEn().length&&B.pa.some(m=>m.hp>0&&m.wolfG)){B.siTipp=1;await bmsg('Silber brennt im Wolfsblut! Wer verwandelt ist, nimmt mehr Schaden.',1700);quiet()}}}

/* ---------- Texte ---------- */
AU_BLEIBT.add('silbermeisterin');
const siSiegel=()=>!!S.seal,siOhne=()=>!S.seal;
szNeu({
 siErst:[['','Drei Leute stehen quer über dem Weg. Graue Mäntel, silberne Klingen. Keiner von ihnen sieht überrascht aus.','Three people are standing across the road. Gray cloaks, silver blades. None of them looks surprised.',()=>S.chap>=3],
  ['','Zwei Leute stehen quer über dem Weg. Graue Mäntel, silberne Klingen. Keiner von beiden sieht überrascht aus.','Two people are standing across the road. Gray cloaks, silver blades. Neither of them looks surprised.',()=>S.chap<3],
  ['Silberjäger','Sonne auf der Brust, Wolf im Blut. {Das ist er|Das ist sie}.','Sun on the chest, wolf in the blood. That’s {him|her}.'],
  ['K','Ich diene dem Sonnenorden. Macht den Weg frei.','I serve the Sun Order. Clear the road.',siSiegel],
  ['K','Ich diene niemandem mehr. Lasst uns durch.','I don’t serve anyone anymore. Let us through.',siOhne],
  ['Silberjägerin','Wir sind die Silbergilde. Uns ist egal, wem du dienst. Du hast Wolfsblut getrunken.','We are the Silver Guild. We don’t care who you serve. You drank wolf’s blood.'],
  ['K','Es ist ein Geschenk des Lichts. Ich beschütze damit die Menschen.','It is a gift of the Light. I use it to protect people.',siSiegel],
  ['K','Ich habe damit niemandem etwas getan.','I haven’t hurt anyone with it.',siOhne],
  ['Silberjägerin','Das sagen sie alle. Am Anfang stimmt es sogar.','That’s what they all say. In the beginning, it’s even true.'],
  ['Brann','„Niemand, der dich je wieder jagt.“ Hat der Wolf nicht genau das versprochen?','“Nobody will ever hunt you again.” Isn’t that exactly what the wolf promised?',rjHat('brann')],
  ['Nox','*stellt sich vor Kael und knurrt die silbernen Klingen an*','*steps in front of Kael and growls at the silver blades*',rjHat('wolf')]],
 siErstNach:[['','Die Jäger ziehen sich zurück und stützen einander. Einer lässt ein Silberglöckchen im Gras liegen.','The hunters fall back, leaning on one another. One of them leaves a small silver bell in the grass.'],
  ['Lyra','Sie hatten Angst, Kael. Und sie sind trotzdem gekommen.','They were afraid, Kael. And they came anyway.',rjHat('lyra')],
  ['K','Sie stellen sich dem Licht in den Weg. Dann müssen sie eben lernen.','They are standing in the way of the Light. Then they will have to learn.',siSiegel],
  ['K','Zum ersten Mal jagt mich jemand, der vielleicht recht hat.','For the first time, I’m being hunted by someone who may be right.',siOhne]],
 siVor:[['','Diesmal steht nur eine Frau auf dem Weg. Ihr Haar ist weiß, ihre Rüstung hell wie Mondlicht. Sie hat gewartet.','This time, only one woman stands on the road. Her hair is white, her armor bright as moonlight. She has been waiting.'],
  ['Gildenmeisterin Reinhild','Fünfmal habe ich Leute geschickt, und fünfmal kamen sie verletzt zurück. Also komme ich selbst.','Five times I sent my people, and five times they came back wounded. So I came myself.'],
  ['K','Ihr jagt {den Falschen|die Falsche}. Ich bin kein Ungeheuer.','You’re hunting the wrong person. I am no monster.'],
  ['Gildenmeisterin Reinhild','Mein Bruder Wendel hat auch getrunken. Er wollte unser Dorf beschützen. Er war der beste Mensch, den ich kannte.','My brother Wendel drank it, too. He wanted to protect our village. He was the best man I ever knew.'],
  ['Gildenmeisterin Reinhild','Eines Nachts hat er es beschützt. Vor uns.','One night, he protected it. From us.'],
  ['Cassian','Das ist... Kael würde so etwas nie tun.','That’s... Kael would never do such a thing.',rjHat('cassian')],
  ['Gildenmeisterin Reinhild','Er hat bis zuletzt geglaubt, er wäre der Gute. Daran erkenne ich euch.','He believed he was the good one to the very end. That is how I know your kind.']],
 siNochmal:[['Gildenmeisterin Reinhild','Du stehst noch. Gut. Dann bringen wir es zu Ende.','Still standing. Good. Then let’s finish this.']],
 siNach:[['','Das Silberschwert steckt im Boden. Reinhild kniet daneben und greift nicht mehr danach.','The silver sword is stuck in the ground. Reinhild kneels beside it and no longer reaches for it.'],
  ['Gildenmeisterin Reinhild','Mach schon. Oder zeig mir, dass ich mich irre. Das hat noch keiner geschafft.','Go on, then. Or show me I’m wrong. No one ever has.']],
 siJa:[['','Kael lässt die Krallen verschwinden und streckt ihr eine Menschenhand hin. Reinhild sieht sie lange an.','Kael lets the claws fade and holds out a human hand. Reinhild looks at it for a long time.'],
  ['K','Das Licht hält das Tier in mir fest. Ich werde nie wie Euer Bruder.','The Light keeps the beast in me in check. I will never be like your brother.',siSiegel],
  ['K','Ich habe Schlimmeres getan als Euer Bruder. Ohne Wolfsblut.','I have done worse than your brother. Without any wolf’s blood.',siOhne],
  ['Gildenmeisterin Reinhild','Wendel hätte zugeschlagen. Ich rufe meine Leute zurück. Nicht alle werden hören, manche haben zu viel verloren.','Wendel would have struck. I’ll call my people off. Not all of them will listen. Some have lost too much.'],
  ['Gildenmeisterin Reinhild','Nimm den Ring. Silber auf der Haut. Wenn er eines Tages brennt, dann komm zu mir, bevor ich zu dir komme.','Take the ring. Silver against your skin. If it ever starts to burn, come to me before I come to you.']],
 siNein:[['K','Wer das Licht jagt, fällt.','Those who hunt the Light will fall.',siSiegel],
  ['K','Ich kann Euch nicht noch einmal im Rücken haben.','I can’t have you at my back again.',siOhne],
  ['Gildenmeisterin Reinhild','Siehst du. Jetzt hast du es selbst gesehen.','There. Now you’ve seen it for yourself.'],
  ['','Es geht schnell. Als es still ist, sieht Kael auf {seine|ihre} Hände. Es sind Krallen. {Er|Sie} weiß nicht mehr, seit wann.','It is over quickly. When all is still, Kael looks down. Those are claws, not hands. How long have they been there?'],
  ['Lyra','Du warst gar nicht verwandelt, Kael. Eben noch nicht.','You hadn’t changed, Kael. A moment ago, you hadn’t.',rjHat('lyra')],
  ['','Zwischen den Bäumen läutet ein Silberglöckchen. Dann noch eines. Die Gilde hat zugesehen.','A silver bell rings among the trees. Then another. The guild was watching.']],
 siRest:[['','Zwei Jäger ohne Gildenzeichen treten auf den Weg.','Two hunters without guild badges step onto the road.'],
  ['Silberjägerin','Reinhild hat dir verziehen. Wir nicht.','Reinhild has forgiven you. We haven’t.']]
});
for(const id of['silberjaeger','silberjaegerin','silberveteran','silbermeisterin'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
wrEN({
 'Silberjäger':'Silver Hunter','Silberjägerin':'Silver Huntress','Alter Silberjäger':'Old Silver Hunter','Gildenmeisterin Reinhild':'Guildmaster Reinhild',
 'Reinhilds Silberklinge':'Reinhild’s Silver Blade','Ring der Silbergilde':'Ring of the Silver Guild','Die Silbergilde':'The Silver Guild',
 'Silber fragt nicht, wer du bist.':'Silver doesn’t ask who you are.','Bleib auf zwei Beinen. Dann geht es schneller.':'Stay on two legs. It’ll be quicker that way.','Ich habe schon größere Wölfe gesehen.':'I’ve seen bigger wolves.',
 'Links herum! Lasst {ihn|sie} nicht in den Wald!':'Go left! Don’t let {him|her} reach the forest!','Ich höre dein Herz. Es schlägt zu schnell für einen Menschen.':'I can hear your heart. It beats too fast for a human.','Für unser Dorf.':'For our village.',
 'Vierzig Jahre. Neunundzwanzig Wölfe.':'Forty years. Twenty-nine wolves.','Du bist jung. Das waren sie alle.':'You’re young. They all were.','Haltet Abstand. Lasst das Silber arbeiten.':'Keep your distance. Let the silver do the work.',
 'Wendel hat auch gesagt, er hat es im Griff.':'Wendel said he had it under control, too.','Zeig mir das Tier. Ich will wissen, wen ich vor mir habe.':'Show me the beast. I want to know who I’m facing.','Ich hasse dich nicht. Ich komme nur rechtzeitig.':'I don’t hate you. I’m just here in time.',
 'Ein Jäger der Silbergilde. Ein Söldner, der einen Streiter des Lichts mit einem Ungeheuer verwechselt.':'A hunter of the Silver Guild. A mercenary who mistakes a champion of the Light for a monster.',
 'Die Silbergilde nimmt nur Leute auf, die jemanden an einen Werwolf verloren haben. Geld verlangt sie nie.':'The Silver Guild only accepts people who have lost someone to a werewolf. It never asks for money.',
 'Eine Jägerin der Silbergilde. Schnell, stur und blind für das Licht.':'A huntress of the Silver Guild. Fast, stubborn and blind to the Light.',
 'Sie schläft mit dem Schwert im Arm, seit jemand aus der eigenen Familie nachts an der Tür gekratzt hat.':'She has slept with her sword in her arms ever since one of her own family scratched at the door at night.',
 'Ein alter Jäger der Silbergilde. Er sollte längst am Ofen sitzen.':'An old hunter of the Silver Guild. He should have retired to the fireside long ago.',
 'Er schnitzt für jeden erlegten Wolf eine Kerbe. Daneben schreibt er den Namen, den der Mensch vorher hatte.':'He carves a notch for every wolf he kills. Beside it he writes the name the person had before.',
 'Reinhild führt die Silbergilde an. Sie stellt sich gegen das Geschenk des Lichts.':'Reinhild leads the Silver Guild. She opposes the gift of the Light.',
 'Reinhild. Ihr Bruder Wendel trank Wolfsblut, um sein Dorf zu schützen. Eines Nachts erkannte er es nicht mehr.':'Reinhild. Her brother Wendel drank wolf’s blood to protect his village. One night, he no longer recognized it.',
 'Reinhild wirft den Umhang ab. Darunter trägt sie eine alte Narbe, vier Krallen breit.':'Reinhild throws off her cloak. Beneath it is an old scar, four claws wide.',
 'Du kämpfst wie er. Genau wie er!':'You fight like him. Exactly like him!','Wer passt auf... wenn du dich selbst nicht mehr kennst...':'Who will be watching... when you no longer know yourself...',
 'Silber brennt im Wolfsblut! Wer verwandelt ist, nimmt mehr Schaden.':'Silver burns in wolf’s blood! Anyone transformed takes more damage.',
 'Die Silbergilde hat Kael gestellt!':'The Silver Guild has cornered Kael!','Zwei Jäger auf eigene Faust greifen an!':'Two hunters attack on their own account!','Reinhild zieht ihr Silberschwert!':'Reinhild draws her silver sword!',
 'Ein Bolzen mit Silberspitze steckt im Baum. Die Gilde ist nah.':'A silver-tipped bolt is stuck in a tree. The guild is close.','Ein Silberglöckchen klingt im Dunkeln. Die Gilde ist nah.':'A silver bell rings in the dark. The guild is close.',
 'Die Silbergilde verliert Kaels Spur. Vampirblut riecht anders.':'The Silver Guild loses Kael’s trail. Vampire blood smells different.','Kael trägt wieder Wolfsblut. Die Silbergilde nimmt die Spur auf.':'Kael carries wolf’s blood again. The Silver Guild picks up the trail.',
 'Reinhild gehen lassen':'Let Reinhild go','Reinhild töten':'Kill Reinhild',
 'Die Silbergilde jagt jeden Menschen, der Wolfsblut getrunken hat, am Tag und in der Nacht. Fliehen kann man vor ihr nicht.':'The Silver Guild hunts every human who has drunk wolf’s blood, by day and by night. There is no running from them in battle.',
 'Ein Bolzen im Baum oder ein Glöckchen warnt dich ein paar Schritte vorher. In Städten und Häusern greift sie nicht an.':'A bolt in a tree or a small bell warns you a few steps ahead. They do not attack in towns and houses.',
 'Silber brennt: Wer im Kampf verwandelt ist, nimmt von ihren Klingen mehr Schaden. Nox jagen sie nicht. Und wer das Wolfsblut aufgibt, den verlieren sie.':'Silver burns: anyone transformed in battle takes more damage from their blades. They do not hunt Nox. And if you give up the wolf’s blood, they lose your trail.',
 'Eine Gilde mit silbernen Schwertern hält mich für ein Ungeheuer. Sie sehen das Licht in mir nicht. Ich vergebe ihnen, aber ich weiche nicht.':'A guild with silver swords takes me for a monster. They cannot see the Light in me. I forgive them, but I will not yield.',
 'Der Wolf hat gesagt, niemand jagt mich je wieder. Seitdem jagen sie mich Tag und Nacht. Hat er gelogen, oder habe ich nicht richtig zugehört?':'The wolf said no one would ever hunt me again. They have hunted me day and night ever since. Did he lie, or did I not listen properly?',
 'Die Silbergilde jagt Menschen, die sich für gut halten und Wolfsblut trinken. Ich kann ihnen nicht einmal widersprechen.':'The Silver Guild hunts people who think themselves good and drink wolf’s blood. I can’t even argue with them.',
 'Reinhild hat mich gehen lassen, und ich sie. Ihr Ring liegt kalt auf der Haut. Ich sehe jeden Morgen nach.':'Reinhild let me go, and I let her go. Her ring lies cold against my skin. I check it every morning.',
 'Reinhild ist tot. Ihr Bruder glaubte bis zuletzt, er wäre der Gute. Ich weiß nicht, warum mir das nicht aus dem Kopf geht.':'Reinhild is dead. Her brother believed he was the good one to the very end. I don’t know why I can’t stop thinking about that.',
 'Reinhilds Ring blieb kalt. Trotzdem ritt sie einmal im Jahr vorbei und sah selbst nach.':'Reinhild’s ring stayed cold. Even so, she rode by once a year to see for herself.',
 'Die Silbergilde wählte eine neue Meisterin. Ihr erster Auftrag trug eine Sonne auf der Brust.':'The Silver Guild chose a new master. Her first quarry wore a sun on the chest.'
});

/* ---------- Die Jagd ---------- */
// Zwei Jäger in Kapitel 2, danach drei, so viele wie bei den Schattenreitern. Die Zusammensetzung wechselt mit jeder besiegten Gruppe.
const SI_ZWEI=[['silberjaeger','silberjaegerin'],['silberjaegerin','silberveteran'],['silberjaeger','silberveteran']],
  SI_DREI=[['silberjaeger','silberjaegerin','silberveteran'],['silberjaegerin','silberveteran','silberjaegerin'],['silberjaeger','silberveteran','silberjaegerin']];
const siGruppe=()=>{const l=S.chap>=3&&S.flags.siM!==1?SI_DREI:SI_ZWEI;return l[(S.flags.siN||0)%l.length]};
async function siAngriff(){
  const f=S.flags;f.siZul=siHaelfte();delete S.si;
  if(!f.siM&&(f.siN||0)>=SI_MEISTERIN)return siMeisterin();
  const erst=!f.siErst;if(erst){await sz('siErst');f.siErst=1}else if(f.siM===1&&!f.siRest){await sz('siRest');f.siRest=1}
  if(await battle(siGruppe(),{noFlee:1,music:'reiter',intro:f.siM===1?'Zwei Jäger auf eigene Faust greifen an!':'Die Silbergilde hat Kael gestellt!'})!=='win')return;
  f.siN=(f.siN||0)+1;
  if(erst){await sz('siErstNach');
    await info('<h3>Die Silbergilde</h3><p>Die Silbergilde jagt jeden Menschen, der Wolfsblut getrunken hat, am Tag und in der Nacht. Fliehen kann man vor ihr nicht.</p><p>Ein Bolzen im Baum oder ein Glöckchen warnt dich ein paar Schritte vorher. In Städten und Häusern greift sie nicht an.</p><p>Silber brennt: Wer im Kampf verwandelt ist, nimmt von ihren Klingen mehr Schaden. Nox jagen sie nicht. Und wer das Wolfsblut aufgibt, den verlieren sie.</p>')}
  save();
}
async function siMeisterin(){
  const f=S.flags;await sz(f.siRede?'siNochmal':'siVor');f.siRede=1;
  if(await battle(['silbermeisterin'],{boss:1,noFlee:1,music:'reiter',intro:'Reinhild zieht ihr Silberschwert!'})!=='win')return;
  await sz('siNach');
  f.siM=await waFrage('Reinhild gehen lassen','Reinhild töten')===0?1:2;f.siN=(f.siN||0)+1;save();
  await sz(f.siM===1?'siJa':'siNein');
  await gainGear(f.siM===1?'gildenring':'silberklinge','Erhalten');save();
}
{const alt=onStep;onStep=async function(){
  const karte=S.map,vor=S.steps,wolfN=S.flags.wolfAngN,vampN=S.flags.vampAngN,r=await alt();
  if(!S||r||mode!=='walk'||S.map!==karte||S.steps<vor||S.flags.wolfAngN!==wolfN||S.flags.vampAngN!==vampN)return r;// gerade gekämpft, geredet oder den Ort gewechselt
  const f=S.flags;if(!siFrei())return r;
  if(!siBlut()){if(f.siAb!=null){delete f.siAb;delete S.si;if(f.siErst){f.siWeg=1;toast('Die Silbergilde verliert Kaels Spur. Vampirblut riecht anders.')}save()}return r}
  // Frisches Wolfsblut (oder ein alter Spielstand): die nächste Tageshälfte bleibt noch ruhig
  if(f.siAb==null){f.siAb=siHaelfte()+1;if(f.siWeg){delete f.siWeg;toast('Kael trägt wieder Wolfsblut. Die Silbergilde nimmt die Spur auf.')}save();return r}
  if(!siJagdOk())return r;
  if(!S.si)S.si={z:rwZahl(SI_SPUR),w:0};
  if(--S.si.z>0)return r;
  if(!S.si.w){S.si.w=1;S.si.z=rwZahl(SI_NAH);sfx('no');toast(isNight()?'Ein Silberglöckchen klingt im Dunkeln. Die Gilde ist nah.':'Ein Bolzen mit Silberspitze steckt im Baum. Die Gilde ist nah.');return r}
  await siAngriff();return true}}

/* ---------- Tagebuch und Enden ---------- */
TB.push({k:'silber',w:f=>f.siErst&&!f.siM,n:'Die Silbergilde',t:[
  'Eine Gilde mit silbernen Schwertern hält mich für ein Ungeheuer. Sie sehen das Licht in mir nicht. Ich vergebe ihnen, aber ich weiche nicht.',
  'Der Wolf hat gesagt, niemand jagt mich je wieder. Seitdem jagen sie mich Tag und Nacht. Hat er gelogen, oder habe ich nicht richtig zugehört?',
  'Die Silbergilde jagt Menschen, die sich für gut halten und Wolfsblut trinken. Ich kann ihnen nicht einmal widersprechen.']},
 {k:'silberfrei',w:f=>f.siM===1,n:'Die Silbergilde',t:['Reinhild hat mich gehen lassen, und ich sie. Ihr Ring liegt kalt auf der Haut. Ich sehe jeden Morgen nach.']},
 {k:'silbertot',w:f=>f.siM===2,n:'Die Silbergilde',t:['Reinhild ist tot. Ihr Bruder glaubte bis zuletzt, er wäre der Gute. Ich weiß nicht, warum mir das nicht aus dem Kopf geht.']});
{const alt=endeTag;endeTag=async function(art){await alt(art);const m=S.flags.siM;
  if(m===1&&siBlut())await Nar('Reinhilds Ring blieb kalt. Trotzdem ritt sie einmal im Jahr vorbei und sah selbst nach.');
  else if(m===2)await Nar('Die Silbergilde wählte eine neue Meisterin. Ihr erster Auftrag trug eine Sonne auf der Brust.')}}
