// Sunseal · „Das Brot von Aurenhall“: das Kapitel zwischen dem Nebelwald und der Zuflucht
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach unterstadt.js, vor monsterbuch.js).
/* Worum es geht: Am Tag lernt Kael die hungernden Leute der Unterstadt als Menschen kennen. Am Abend spricht Aurelian auf Befehl
   des Königs den Bann. Danach zeigt das Siegel dieselben Leute als Schatten. Kael glaubt, die Schatten hätten sie geholt, und rächt sie.
   S.chap bleibt 3. Alles steht in S.flags:
   au    1 Ruf des Königs, 2 Tag in der Unterstadt, 3 Keller, 4 Domplatz, 5 Nacht der Fackeln, 6 Kornspeicher, 7 Morgen danach
   auW   Weg: 'o' Orden oder ohne Bund, 'k' Alter Kreis (für Hedda), 'd' Letzte Dämmerung (für Imperia)
   auEnde Kapitel fertig, auSkip im Neuen Spiel+ übersprungen, auWarte der Bote wartet in Aurenhall
   auLos 1 Leute an der ersten Barrikade gehen gelassen · auDorte 1 tot, 2 dem König übergeben, 3 frei · auKorn 1 beim König, 2 verteilt, 3 verbrannt
   S.auR Spielstand, der nach dem Nachspielen über „Erinnerungen“ zurückkommt. */

/* ---------- Zustand ---------- */
const auN=()=>(S&&S.flags&&S.flags.au)||0;
const auFrei=()=>!!S&&!S.tt&&!S.rb;
const auVorbei=()=>!!(S.flags.auEnde||S.flags.auSkip);
const auAktiv=()=>auFrei()&&auN()>0&&!S.flags.auEnde;
const auO=()=>S.flags.auW==='o',auK=()=>S.flags.auW==='k',auD=()=>S.flags.auW==='d';
const auNacht=()=>auAktiv()&&(auN()===5||auN()===6);
const auTag=()=>auAktiv()&&(auN()===2||auN()===3);
const auSet=n=>{S.flags.au=n;save()};
const auCh3=ch3Open;// so weit wie in hauptziel.js: Landbuch, Koloss, Mine und Turm sind geschafft
const auGrund=()=>auFrei()&&S.flags.hexe&&S.chap===3&&!S.flags.klamm&&!S.flags.hsKlamm&&!S.flags.endB&&!S.flags.route&&!auVorbei()&&!auN();
const auFaellig=()=>{if(!auGrund())return'';const w=hsWeg(),f=S.flags;
  return w==='k'?(f.hk===1&&hsSteinN()>=3?'k':''):w==='d'?(f.hd===1&&hsFeuerN()>=3?'d':''):auCh3()?'o':''};
// Ab dem Ruf steht fest, auf welcher Seite Kael bleibt
const auFest=()=>auFrei()&&!!S.flags.auW&&(auN()>0)&&S.chap===3;
IMMER_NACHT.has=(alt=>m=>alt(m)||auNacht()&&OUTDOOR.has(m))(IMMER_NACHT.has.bind(IMMER_NACHT));
{const alt=nightA;nightA=function(){
  if(!auFrei())return alt();
  if(S.map==='unterstadt'){if(auNacht())return .62;if(auAktiv())return 0;return .62*tzNacht()}
  if(S.map==='stadt'&&auAktiv()&&auN()===4)return .3;
  return alt()}}
const usDeny=async()=>{if(S.flags.hexe||S.flags.auEnde)return false;await say('Wache','Da unten ist die Unterstadt. Nichts für Ritter. Es riecht.');await stepBack();return true};

/* ---------- Risse ---------- */
Object.assign(RISS_K,{aubrot:'Ein Laib für ein ganzes Haus. Und sie haben sich bei mir bedankt.',aubann:'Erst kam das Wort. Dann kamen die Schatten. Müsste es nicht andersherum sein?',
 auduett:'Zwei Köpfe. Und der eine hat sich vor den anderen gestellt.',auschuerze:'Sie wusste meinen Namen. Und wo die Äpfel liegen.',
 aufalle:'Er hat mir sein Wort gegeben. Und ich habe es weitergegeben, an jeden Einzelnen.',auasche:'Es roch nach Brot. Die ganze Nacht hat es nach Brot gerochen.'});
// Kapitelname, auch für die Vorschau der Spielstände
const chapName=st=>{const f=st.flags||{};
  // Auf dem Weg nach Aurenhall: Kapitel 6 (weidenau.js), vor den Toren Kapitel 10. Kapitel 7: morgensang.js, Kapitel 8: vergabe.js. Kapitel 9 folgt noch.
  if(f.route&&st.chap===4){if(f.k6&&!f.k6End)return'Kapitel 6 · Die Namen von Weidenau';if(f.k7&&!f.k7End)return'Kapitel 7 · Drei Nächte';if(f.k8&&!f.k8End)return'Kapitel 8 · Die Vergabe';if(f.aurelBoss||f.vorNacht&&f.livGrab&&f.turmTop)return'Kapitel 10 · Aurenhall';if(f.k8End)return'Kapitel 8 · Die Vergabe';if(f.k7End)return'Kapitel 7 · Drei Nächte';if(f.k6)return'Kapitel 6 · Die Namen von Weidenau'}
  return st.chap===3&&(f.au||f.auEnde)?'Kapitel 4 · Das Brot von Aurenhall':CHAP[st.chap]||''};
{const alt=sollLv;sollLv=function(){const n=alt();return n&&S&&S.flags.auEnde&&(S.flags.route||S.map==='klamm'||S.map==='hoehle'||S.map==='dom')?n+1:n}}
Object.assign(BOSS_LV,{rattenkoenig:12,schattenpaar:13,hungerkoenigin:14,torhauptmann:14});

/* ---------- Belohnungen ---------- */
EQ.goldaehre={n:'Goldene Ähre',s:'r',who:FQ_ALLE,atk:4,mag:4,def:2};
EQ.brotbeutel={n:'Dortes Brotbeutel',s:'r',who:FQ_ALLE,def:4,spd:3,fx:'lp'};
EQ.aschering={n:'Ring aus Ähren und Asche',s:'r',who:FQ_ALLE,atk:6,mag:6,def:-2};
for(const k of['goldaehre','brotbeutel','aschering'])RZ_NO.add(k);

/* ---------- Gegner ---------- */
Object.assign(EN,{
  hungerschatten:{n:'Hungerschatten',tn:'Tagelöhner',look:'taglohn',hp:112,atk:20,def:9,mag:6,spd:8,xp:62,g:0,lines:['Brot...','Weg von der Gasse!','Wir haben nichts mehr!']},
  fackelgeist:{n:'Fackelteufel',tn:'Wäscherin',look:'waeschfrau',hp:92,atk:15,def:7,mag:19,spd:10,xp:62,g:0,lines:['Bleibt weg von den Häusern!','Licht. Wir brauchen nur Licht.','Kommt nicht näher!']},
  kellerratte:{real:1,n:'Kornratte',tn:'Kornratte',look:'ratte',hp:66,atk:19,def:6,mag:0,spd:13,xp:46,g:8,lines:['*fiept*','*knirscht mit den Zähnen*']},
  rattenkoenig:{boss:1,real:1,n:'Rattenkönig',tn:'Rattenkönig',look:'rattenkoenig',hp:640,atk:23,def:11,mag:10,spd:8,xp:300,g:220,lines:['Meins. Alles meins.','*schmatzt*','Mehr!']},
  schattenpaar:{boss:1,n:'Schatten mit zwei Köpfen',tn:'Wendel und Grit',look:'schattenpaar',hp:690,atk:24,def:12,mag:20,spd:10,xp:320,g:0,lines:['Lauf! Ich halte ihn auf!','Nicht ohne dich!','Du hast doch geholfen!']},
  hungerkoenigin:{boss:1,n:'Hungerkönigin',tn:'Dorte',look:'hungerkoenigin',hp:870,atk:25,def:13,mag:24,spd:10,xp:420,g:0,lines:['Es ist genug für alle da!','Kael. Hör doch auf.','Sie haben nur Hunger!']},
  torhauptmann:{fac:'orden',boss:1,human:1,n:'Hauptmann Gernot',tn:'Hauptmann Gernot',look:'torhauptmann',hp:850,atk:27,def:14,mag:6,spd:9,xp:420,g:150,lines:['Das Tor bleibt zu!','Befehl ist Befehl.','Schließt die Reihe!']}
});
MAPS.kornkeller.enc=[['kellerratte','kellerratte'],['kellerratte','kellerratte','kellerratte'],['flatter','kellerratte']];
Object.assign(LORE,{
  hungerschatten:['Der Hunger selbst hat diese Schatten geboren. Sie fressen Vorräte, bis eine Stadt stirbt.','Tagelöhner aus der Unterstadt. Kuno hat Säcke in den Speicher getragen, neun Jahre lang. Er hat nie einen behalten.'],
  fackelgeist:['Fackelteufel legen Feuer an Kirchen und Häuser. Das Licht lässt sie rasend werden.','Jule, Wäscherin. Sie hielt die Fackel hoch, damit die Alten auf der Brücke nicht stolpern.'],
  kellerratte:['Ratten aus dem Keller des Kornspeichers. Fett, frech und zahlreich.','Ratten. Sie waren die Einzigen in der Unterstadt, die satt wurden.'],
  rattenkoenig:['Viele Ratten, an den Schwänzen verknotet, mit einem Willen. Er frisst, was dem König gehört.','Der Rattenkönig. Er hat zwei Sommer lang vom Zehnten gelebt. Der andere König wusste davon.'],
  schattenpaar:['Ein Schatten mit zwei Köpfen. Der eine lügt, der andere schreit. So verwirrt er die Gläubigen.','Wendel und Grit, Laternenanzünder und Schwester. Er sagte: Lauf. Sie sagte: Nein.'],
  hungerkoenigin:['Die Hungerkönigin. Wohin sie kommt, wird jedes Korn zu Staub. Sie spricht mit den Stimmen derer, die sie gefressen hat.','Dorte, die Marktfrau. Sie hat den Speicher aufgemacht und angefangen, das Korn in Schüsseln zu verteilen. Eine für jedes Haus.'],
  torhauptmann:['Hauptmann Gernot hält das Südtor. Ein treuer Mann der Krone.','Hauptmann Gernot. Er hat den Befehl zweimal gelesen, weil er hoffte, sich verlesen zu haben. Dann hat er ihn ausgeführt.']
});
Object.assign(FAEH,{
 hungerschatten:[{n:['Knurrende Leere','Growling Void'],w:['Mistgabel','Pitchfork'],a:'hieb',m:1.25,b:['schwach',2],fx:'wucht',c:['#8a5ac0']},
   {gross:1,n:['Hungerkrallen','Hunger Claws'],w:['Ausholen mit der Mistgabel','Wild Pitchfork Swing'],a:'hieb',m:2,fx:'klaue',c:['#c090ff']}],
 fackelgeist:[{n:['Höllenfackel','Hellfire Torch'],w:['Fackel schwenken','Waving the Torch'],a:'wurf',mag:1,m:1.1,fx:'feuer',c:['#ffb060','#ff7a28']},
   {n:['Beißender Qualm','Choking Smoke'],w:['Rauch','Smoke'],a:'stat',alle:1,st:['blind',.35,2],fx:'nebel',c:['#8a8490']}],
 kellerratte:[{n:['Nagen','Gnaw'],a:'hieb',m:1.1,b:['mark',2],fx:'klaue',c:['#d8c8b0']},{n:['Schwanzhieb','Tail Whip'],a:'hieb',m:1.2,b:['schwach',2],fx:'wucht',c:['#d8a0a0']}],
 rattenkoenig:[{gross:1,n:['Flut der Ratten','Tide of Rats'],a:'alle',m:1.4,st:['gift',.3,1],fx:'wucht',c:['#a08a74','#ff6a4a'],v:['hebt sein Zepter. In allen Wänden beginnt es zu trippeln.','raises its scepter. Something begins to patter in every wall.']},
   {n:['Goldzahn','Gold Tooth'],a:'hieb',m:1.4,b:['mark',2],fx:'klaue',c:['#fff4d0']},
   {n:['Vollfressen','Gorge'],a:'heil',eigen:1,h:.12,max:2,c:['#e8bc50']},
   {n:['Ruf aus den Säcken','Call from the Sacks'],a:'ruf',wer:['kellerratte'],max:2,g:2,c:['#a08a74']}],
 schattenpaar:[{gross:1,n:['Doppelter Schrei','Twofold Scream'],w:['Die Leiter schwingen','Swinging the Ladder'],a:'alle',mag:1,m:1.35,st:['schlaf',.2,1],fx:'finster',c:['#b0a0ff','#ff3a5c'],v:['richtet beide Köpfe auf. Beide holen Luft.','raises both heads. Both draw a breath.']},
   {n:['Kaltes Feuer','Cold Fire'],w:['Brennendes Lampenöl','Burning Lamp Oil'],a:'wurf',mag:1,m:1.3,fx:'feuer',c:['#ffb030','#fff4c0']},
   {n:['Einer für den anderen','One for the Other'],w:['Sich vor die Schwester stellen','Shielding His Sister'],a:'selbst',b:['def',2],g:.6,c:['#b0a0ff']},
   {n:['Lange Klaue','Long Claw'],w:['Leiterstoß','Ladder Jab'],a:'hieb',m:1.35,b:['schwach',2],fx:'wucht',c:['#8a78d8']}],
 hungerkoenigin:[{gross:1,n:['Hungersnot','Famine'],w:['Einstürzende Kornsäcke','Collapsing Grain Sacks'],a:'alle',mag:1,m:1.45,b:['schwach',2],fx:'finster',c:['#e8bc50','#c090ff'],v:['breitet die Arme aus. Das Korn beginnt zu fließen.','spreads her arms. The grain begins to flow.']},
   {gross:1,n:['Leerer Teller','Empty Plate'],w:['Schlag mit der Kornschaufel','Grain Shovel Blow'],a:'hieb',mag:1,m:2.1,fx:'klaue',c:['#d8b8ff'],v:['streckt eine Hand nach Kael aus.','reaches out a hand toward Kael.']},
   {n:['Stimme der Marktfrau','Voice of the Market Woman'],w:['„Kael, bitte“','“Kael, please”'],a:'stat',st:['schlaf',.75,2],fx:'noten',c:['#ffd0dc']},
   {n:['Kruste','Crust'],w:['Hinter die Säcke','Behind the Sacks'],a:'selbst',b:['def',2],g:.7,c:['#e8bc50']},
   {n:['Tischgemeinschaft','Shared Table'],w:['„Helft mir!“','“Help me!”'],a:'ruf',wer:['hungerschatten'],max:1,ph:2,g:2,c:['#c090ff']}],
 torhauptmann:[{gross:1,n:['Fallgitter','Portcullis'],a:'alle',m:1.4,fx:'wucht',c:['#c0c4d0','#e0b040'],v:['hebt die Faust. Über dem Tor rasseln Ketten.','raises his fist. Chains rattle above the gate.']},
   {n:['Schildstoß','Shield Bash'],a:'hieb',m:1.2,b:['schwach',2],fx:'wucht',c:['#c0c4d0']},
   {n:['Reihe schließen','Close Ranks'],a:'selbst',b:['def',2],g:.7,c:['#e0b040']},
   {n:['Wachen zu mir','Guards, to Me'],a:'ruf',wer:['ritter'],max:1,g:2,c:['#e0b040']}]
});
Object.assign(PHASE,{rattenkoenig:['Der Rattenkönig stopft sich beide Backen voll. Die Schwänze unter ihm ziehen sich fester.'],schattenpaar:['Einer der beiden Köpfe sinkt. Der andere schreit, und die Laterne lodert auf.'],
  hungerkoenigin:['Die Krone aus Ähren fällt. Sie hebt sie nicht auf. »Dann nimm doch alles, Kael!«'],torhauptmann:['Gernot wirft den Schild weg. »Ich habe Kinder! Glaubst du, mich fragt jemand?«']});
Object.assign(BOSSRUF,{rattenkoenig:['Meins... noch ein Korn... meins...'],schattenpaar:['Grit... du solltest doch laufen...','Du doch auch.'],hungerkoenigin:['Du hast doch... die Laternen angezündet...'],torhauptmann:['Dann geht. Geht schon. Ich habe nichts gesehen.']});
Object.assign(BA_FARBE,{rattenkoenig:['#ffd060','#3a2410'],schattenpaar:['#ffb040','#1c1040'],hungerkoenigin:['#f0c85c','#2a0a3c'],torhauptmann:['#e0c070','#2a1420']});
Object.assign(BA_BILD,{
 rattenkoenig:{async 'Flut der Ratten'(e,z){
   // Hunderte Augen, dann rennt der ganze Keller
   ulBuehne(4000,['#0a0608','#2a1a14','#5a3a1c'],['#3a2a1e','#0e0908'],(k,a)=>{for(let i=0;i<46;i++){const x=(i*47)%320,y=14+(i*29)%92;g.globalAlpha=a*((now/500+i)%3>.35?1:0)*Math.min(1,k*4);g.fillStyle='#ff6a4a';g.fillRect(x,y,2,2);g.fillRect(x+5,y,2,2)}});
   await baLaden(e,'#ffd060',950);shake(6,1700*spdF());baGrollen();
   for(let i=0;i<26;i++){const y=66+(i*37)%96,d=(i*53%26)/26*.45;ulBild(1900,k=>{const q=(k-d)/.5;if(q<=0||q>=1)return;fig({...LK.ratte,pose:'run',fr:Math.floor(q*20+i)%2,sw:Math.floor(q*20+i)%2,eye:'open'},Math.round(-40+q*(W+80)),Math.round(y-Math.abs(Math.sin(q*22+i))*5-24),1,{hd:1})},0)}
   await sleep(900);baEin(z,z.mx,z.my,'#ffd060',['#a08a74','#ffd060','#ff6a4a','#5a4a40'],16,'#ffe8a0');await sleep(950)}},
 schattenpaar:{async 'Doppelter Schrei'(e,z){
   // Zwei Schreie kreuzen sich, alle Laternen der Gasse gehen aus
   ulBuehne(4000,['#080614','#241848','#6a3a5a'],['#2a2440','#0a0814'],(k,a)=>{baHaeuser('#0c0a1c',a);for(let i=0;i<7;i++){const x=22+i*46;ulKreis(x,58+i%2*10,k<.45?9+Math.sin(now/120+i)*2:0,'#ffb040',a*.35);g.globalAlpha=a;g.fillStyle=k<.45?'#ffe8a0':'#2a2440';g.fillRect(x-2,55+i%2*10,4,6)}});
   await baLaden(e,'#ffb040',1100);const[x,y]=ulPC(e);
   for(let i=0;i<5;i++)for(const[s,c]of[[-1,'#b0a0ff'],[1,'#ff6a8a']])ulBild(900,k=>{const r=14+k*230;g.globalAlpha=(1-k)*.9;g.strokeStyle=c;g.lineWidth=3-2*k;g.beginPath();g.arc(x+8,y-20+s*9,r,-.75+s*.18,.75+s*.18);g.stroke()},0,i*130);
   shake(5,1000*spdF());await sleep(780);baEin(z,z.mx,z.my,'#b0a0ff',['#ffffff','#b0a0ff','#ff6a8a','#ffb040'],16,'#e0d8ff');ulRisse(z.mx,z.my,1100,'#ff6a8a',9,100);await sleep(1000)}},
 hungerkoenigin:{async 'Hungersnot'(e,z){
   // Felder verdorren, das Korn wird zur Welle
   ulBuehne(4600,['#1a0a1c','#5a2a3a','#d89a3c'],['#8a6428','#2a180c'],(k,a)=>{ulSonne(70,40,16,a*.9);const w=EASE.o(ulK(k,.05,.5));for(let i=0;i<64;i++){const x=i*5+2,h=20+(i*13)%9,b=Math.sin(now/300+i*.5)*2+w*9;g.globalAlpha=a;g.strokeStyle=w>i/64?'#4a3a34':'#f0c85c';g.lineWidth=1;g.beginPath();g.moveTo(x,UL_BODEN+4);g.quadraticCurveTo(x,UL_BODEN-h*.6,x+b,UL_BODEN-h*(1-w*.4));g.stroke()}});
   await baLaden(e,'#f0c85c',1500);shake(6,1500*spdF());baGrollen();
   ulBild(1700,k=>{const q=EASE.i(ulK(k,0,.62)),x0=-70+q*(W+130),a=1-ulK(k,.8,1);g.save();g.globalAlpha=a;ulVieleck([[-20,180],[-20,150],[x0-90,128],[x0-30,72],[x0,60+Math.sin(now/60)*3],[x0+16,88],[x0+6,120],[x0+30,180]],'#a87820');ulVieleck([[-20,180],[-20,158],[x0-90,138],[x0-34,84],[x0-6,74],[x0+4,104],[x0+14,180]],'#e4b84a');for(let i=0;i<150;i++){const x=x0+20-(i*37)%190,y=72+(i*53)%104;g.fillStyle=i%3?'#ffe898':'#c0902c';g.fillRect(Math.round(x+Math.sin(now/90+i)*3),Math.round(y),3,2)}g.restore()});
   await sleep(960);baEin(z,z.mx,z.my,'#f0c85c',['#ffe898','#e4b84a','#a87820','#c090ff'],20,'#fff0b0');await sleep(1100)},
  async 'Leerer Teller'(e,z){
   // Eine riesige Hand greift aus dem Dunkel, sehr langsam, fast vorsichtig
   ulBuehne(3500,['#07020d','#1c0c2c','#4b206b'],['#2a183c','#07020d'],(k,a)=>{for(let i=0;i<9;i++){const x=18+i*36;g.globalAlpha=a*.8;g.fillStyle='#c8b8d8';g.beginPath();g.ellipse(x,UL_BODEN-2,12,3.4,0,0,7);g.fill();g.fillStyle='#1c0c2c';g.beginPath();g.ellipse(x,UL_BODEN-2.6,8,2,0,0,7);g.fill()}});
   await baLaden(e,'#c090ff',800);const{tx,ty}=z;
   ulBild(1700,k=>{const q=EASE.io(ulK(k,0,.52)),x=-90+(tx+70)*q,y=ty-34,a=1-ulK(k,.8,1),zu=ulK(k,.44,.56);g.save();g.globalAlpha=a;ulVieleck([[-120,y-9],[x-16,y-11],[x-16,y+13],[-120,y+16]],'#07020d');ulVieleck([[-120,y-6],[x-14,y-8],[x-14,y+10],[-120,y+12]],'#4b206b');ulKreis(x-6,y+1,16,'#07020d',a);ulKreis(x-6,y+1,14,'#5a2a84',a);for(let i=0;i<4;i++){const w=(-.62+i*.42)*(1-zu*.75),l=34-zu*13;g.lineCap='round';for(const[b,c]of[[8,'#07020d'],[5,'#6c3399']]){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.moveTo(x+2,y+1+(i-1.5)*6);g.lineTo(x+2+Math.cos(w)*l,y+1+(i-1.5)*6+Math.sin(w)*l+zu*4);g.stroke()}}g.restore()});
   await sleep(880);baEin(z,tx,ty,'#c090ff',['#d8b8ff','#6c3399','#f0c85c'],15,'#d8b8ff');await sleep(900)}},
 torhauptmann:{async 'Fallgitter'(e,z){
   // Das Fallgitter stürzt herab, Spitzen voran
   ulBuehne(3800,['#0a0a14','#2a2438','#7a4a30'],['#4a4450','#14121a'],(k,a)=>{g.globalAlpha=a;for(let j=0;j<7;j++)for(let i=0;i<12;i++){g.fillStyle=(i+j)%2?'#4c4858':'#5a5666';g.fillRect(i*30-(j%2)*14,j*16-8,28,14)}ulVieleck([[96,UL_BODEN+3],[96,46],[120,20],[200,20],[224,46],[224,UL_BODEN+3]],'#0a0a14')});
   await baLaden(e,'#e0b040',900);for(const x of[60,260])ulBild(1500,k=>{g.globalAlpha=1-ulK(k,.8,1);baKette(x,-20,x+Math.sin(now/40)*2,150*Math.min(1,k*2),3)});shake(4,900*spdF());await sleep(560);
   ulBild(1700,k=>{const q=EASE.i(ulK(k,0,.24)),a=1-ulK(k,.78,1),y=z.my-150+q*136;g.save();g.globalAlpha=a;for(let i=-5;i<=5;i++){const x=z.mx+i*15;g.fillStyle='#14121a';g.fillRect(x-4,y-110,8,112);g.fillStyle='#8a8c9a';g.fillRect(x-3,y-110,6,112);g.fillStyle='#c8ccd8';g.fillRect(x-3,y-110,2,112);ulVieleck([[x-5,y+2],[x+5,y+2],[x,y+16]],'#c8ccd8')}for(let j=0;j<5;j++){g.fillStyle='#14121a';g.fillRect(z.mx-84,y-100+j*24,168,8);g.fillStyle='#6a6c7a';g.fillRect(z.mx-83,y-99+j*24,166,5)}g.restore()});
   await sleep(400);baEin(z,z.mx,z.my,'#c8ccd8',['#ffffff','#c8ccd8','#8a6a4a','#e0b040'],22);ulRisse(z.mx,z.my,1200,'#e0b040',11,120);await sleep(1000)}}
});
for(const id of['hungerschatten','fackelgeist','kellerratte','rattenkoenig','schattenpaar','hungerkoenigin','torhauptmann'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.w)I18N_D[f.w[0]]??=f.w[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}

/* ---------- Texte ---------- */
const auIst=(...w)=>()=>w.includes(S.flags.auW),auGw=n=>()=>has('cassian')&&S.flags.gw_cassian===n;
szNeu({
 // --- 1: Der Ruf ---
 auBote:[['','Ein Bote in Rot und Gold reitet heran. Sein Pferd ist nass vor Schweiß.','A messenger in red and gold rides up. His horse is drenched in sweat.'],
  ['Bote des Königs','{Ritter|Ritterin} Kael? Seine Majestät ruft Euch in den Palast. In der Unterstadt verschwindet Korn aus dem königlichen Speicher.','{Sir|Lady} Kael? His Majesty summons you to the palace. Grain is vanishing from the royal granary in the lower town.'],
  ['K','Ich bin auf dem Weg nach Süden. Zur Brut in der alten Höhle.','I’m on my way south. To the spawn in the old cave.'],
  ['Bote des Königs','Seine Majestät sagt: Die Brut kann warten. Das Korn nicht.','His Majesty says: the spawn can wait. The grain cannot.'],
  ['Brann','Hörst du das, {Kleiner|Kleine}? Unser großer heiliger Krieg macht Pause. Wegen ein paar Säcken.','You hear that, kid? Our great holy war is taking a break. Over a few sacks.',rjHat('brann')],
  ['Cassian','Wenn der König ruft, geht man. So einfach ist das.','When the King calls, you go. It’s that simple.',rjHat('cassian')]],
 auWarten:[['Bote des Königs','Dann warte ich in Aurenhall auf dem Platz. Lasst mich nicht zu lange stehen. Er lässt mich auch nicht sitzen.','Then I’ll wait in the square in Aurenhall. Don’t leave me standing too long. He won’t let me sit down either.']],
 auSperre:[['','Weit hinten auf der Straße ruft jemand Kaels Namen. Ein Bote in Rot und Gold.','Far back along the road, someone is calling Kael’s name. A messenger in red and gold.']],
 auFest:[['','Kael steht mitten in dieser Sache. Für einen anderen Weg ist es jetzt zu spät.','Kael is in the middle of this now. It is too late to choose another road.']],
 auNochZu:[['K','Nicht, solange in Aurenhall alles in Flammen steht.','Not while Aurenhall is falling apart.']],
 auAudienz:[['König Severus','Ah. {Mein Ritter|Meine Ritterin}. Ihr mögt doch einfache Leute, Kael. Man erzählt es mir ständig.','Ah. My knight. You are fond of simple folk, Kael. People keep telling me so.'],
  ['König Severus','Unten an der Stadtmauer liegt die Unterstadt. Dort nagt jemand an meinem Speicher. Jede Nacht ein paar Säcke.','Down by the city wall lies the lower town. Someone there is gnawing at my granary. A few sacks, every night.'],
  ['K','Die Leute dort haben Hunger, Majestät.','The people there are hungry, Your Majesty.'],
  ['König Severus','Darum gebe ich Euch Brot mit. Vier Laibe. Satte Leute reden, Kael. Hungrige beißen nur.','That is why I am sending you with bread. Four loaves. People talk when they are full, Kael. Hungry ones only bite.'],
  ['Serana','Vier Laibe. Für ein ganzes Viertel. Ich habe schon Diebe gesehen, die großzügiger waren. Mich zum Beispiel.','Four loaves. For an entire quarter. I’ve known more generous thieves. Myself, for example.',rjHat('serana')],
  ['König Severus','Verteilt sie. Hört zu. Und dann sagt mir einen Namen.','Hand them out. Listen. And then bring me a name.'],
  ['','Ein Diener reicht Kael einen Korb. Das Brot ist noch warm. Der ganze Thronsaal riecht danach.','A servant hands Kael a basket. The bread is still warm. The whole throne room smells of it.']],

 // --- Beginn für Kreis und Dämmerung ---
 auHedda:[['Mutter Hedda','Drei Steine. Du hast sie wirklich gefunden. ...Leg sie noch nicht hin.','Three stones. You really found them. ...Don’t set them down yet.'],
  ['K','Worauf warten wir?','What are we waiting for?'],
  ['Mutter Hedda','Auf Leute. In der Unterstadt von Aurenhall lebt eine Frau namens Dorte. Sie schickt mir seit Jahren Äpfel und Neuigkeiten. Jetzt schreibt sie nur noch einen Satz.','On people. In the lower town of Aurenhall there’s a woman named Dorte. She has sent me apples and news for years. Now all she writes is one sentence.'],
  ['','Hedda schiebt einen Zettel über den Tisch. „Wir haben nichts mehr, und der Speicher ist voll.“','Hedda slides a scrap of paper across the table. “We have nothing left, and the granary is full.”'],
  ['Mutter Hedda','Hungrige gehen irgendwann auf die Straße. Und dann holt der König Aurelian. Ich habe das schon einmal erlebt. Es war kein schöner Abend.','Sooner or later, hungry people take to the streets. And then the King sends for Aurelian. I lived through that once before. It was not a pleasant evening.'],
  ['Mutter Hedda','Bring sie heraus, bevor es so weit ist. Die Steine liegen seit vierzig Jahren falsch. Auf einen Tag kommt es nicht an.','Get them out before it comes to that. The stones have been in the wrong place for forty years. One more day won’t hurt.'],
  ['','Ruprecht stellt einen Korb auf den Tisch. Vier Laibe Brot. Es ist das Brot für morgen.','Rupert sets a basket on the table. Four loaves of bread. It is tomorrow’s bread.']],
 auHedNoch:[['Mutter Hedda','Die Unterstadt von Aurenhall, durch das Tor im Süden der Stadt. Frag nach Dorte. Und iss das Brot nicht selbst.','The lower town of Aurenhall, through the gate in the south of the city. Ask for Dorte. And don’t eat that bread yourself.']],
 auImperia:[['Imperia','Drei Feuer sind aus. Und doch steht der Thron noch. Wisst Ihr, warum, {Mondritter|Mondritterin}?','Three fires are out. And yet the throne still stands. Do you know why, Moon Knight?'],
  ['K','Sagt es mir.','Tell me.'],
  ['Imperia','Weil er auf Brot steht. In der Unterstadt von Aurenhall hat Severus genug Korn für fünf Winter. Es nährt seine Ritter. Und die Leute vor dem Tor verhungern.','Because it stands on bread. In the lower town of Aurenhall, Severus keeps enough grain for five winters. It feeds his knights. And the people outside the door starve.'],
  ['Imperia','Ohne Korn fällt der König. Eine einzige Fackel genügt.','Without grain, the King falls. A single torch will do.'],
  ['Schwester Nyra','Und wovon leben danach die Leute vor dem Tor?','And what will the people outside the door live on after that?'],
  ['Imperia','Von der Gerechtigkeit, Schwester. Geht am Tag hinein, Kael. Seht Euch um. Lernt die Wege.','On justice, Sister. Go in by day, Kael. Look around. Learn the way.'],
  ['','Nyra drückt Kael einen Korb in die Hand. Vier Laibe Brot. „Damit sie dich hereinlassen“, sagt sie. Sie sieht dabei Imperia nicht an.','Nyra presses a basket into Kael’s hands. Four loaves of bread. “So they’ll let you in,” she says. She doesn’t look at Imperia.'],
  ['Junge Till','Darf ich mit? Ich kann leise sein. Ich kann sehr leise sein.','Can I come? I can be quiet. I can be really quiet.'],
  ['Schwester Nyra','Nein.','No.']],
 auImpNoch:[['Imperia','Die Unterstadt von Aurenhall, durch das Tor im Süden der Stadt. Der Speicher ist das größte Haus dort. Natürlich ist er das.','The lower town of Aurenhall, through the gate in the south of the city. The granary is the largest building there. Of course it is.']],

 // --- 2: Ein Tag in der Unterstadt ---
 auAnkunft:[['','Die Gasse fällt steil ab. Oben läuten die Glocken der Kathedrale, hier unten hört man sie kaum.','The lane drops away steeply. Up above, the cathedral bells are ringing. Down here you can barely hear them.'],
  ['','Schmale Häuser, trübes Wasser, Wäsche zwischen den Giebeln. Und am Ende der Gasse ein Speicher, größer als manche Kirche.','Narrow houses, murky water, washing strung between the gables. And at the end of the lane a granary, larger than many a church.'],
  ['Brann','Riecht wie daheim. Kein Weihrauch.','Smells like home. No incense.',rjHat('brann')],
  ['','Kael sieht auf das Siegel. Es bleibt kühl. Keine Schatten. Nur Leute.','Kael glances at the seal. It stays cool. No shadows. Just people.']],
 auDorte:[['Dorte','{Ritter|Ritterin} Kael! Das ist aber ein weiter Weg für einen Apfel.','{Sir|Lady} Kael! That’s a long way to come for an apple.'],
  ['K','Ihr seid doch die Marktfrau. Ihr wohnt hier?','You’re the woman from the market. You live here?'],
  ['Dorte','Dorte. Ihr habt zwei Jahre lang Äpfel bei mir geholt und nie gefragt. Macht nichts. Ich habe auch nie gefragt, wen Ihr damit füttert.','Dorte. You’ve been getting apples from me for two years and never asked. Never mind. I never asked who you were feeding them to, either.'],
  ['K','Mich.','Myself.'],
  ['Dorte','Dann seid Ihr zu dünn. Was ist in dem Korb?','Then you’re too thin. What’s in the basket?'],
  ['','Kael zeigt ihr die vier Laibe. Dorte zählt sie. Dann sieht sie die Gasse hinunter und zählt die Türen.','Kael shows her the four loaves. Dorte counts them. Then she looks down the lane and counts the doors.'],
  ['Dorte','Trine zuerst, oben links. Sie sagt, sie hat keinen Hunger, und lügt dabei. Dann Kuno und Jule. Und Wendel und Grit, unten am Wasser.','Trine first, up on the left. She’ll say she isn’t hungry, and she’ll be lying. Then Kuno and Jule. And Wendel and Grit, down by the water.'],
  ['K','Und Ihr?','And you?'],
  ['Dorte','Ich verkaufe Äpfel, {Junge|Mädchen}. Ich rieche den ganzen Tag Essen. Das macht satt.','I sell apples, dear. I smell food all day long. That fills you up.']],
 auDorte2:[['Dorte','Trine oben links, Kuno und Jule in der Mitte, Wendel und Grit unten am Wasser. Und wenn einer Euch um etwas bittet, sagt Ja. Hier bittet sonst keiner.','Trine up on the left, Kuno and Jule in the middle, Wendel and Grit down by the water. And if anyone asks you for something, say yes. People down here don’t ask.']],
 auTrine:[['Alte Trine','Ich habe keinen Hunger.','I’m not hungry.'],
  ['','Kael legt das Brot trotzdem auf die Fensterbank. Trine sieht es an, als könnte es wieder weggehen.','Kael sets the bread on the windowsill anyway. Trine watches it as if it might leave again.'],
  ['Alte Trine','Die Rinde ist noch warm. ...Mein Sohn hat das Brot immer in zwei Hälften gebrochen und behauptet, seine sei die größere. Es war immer die kleinere.','The crust is still warm. ...My son always broke the bread in two and claimed his half was the bigger one. It was always the smaller.'],
  ['K','Wo ist er jetzt?','Where is he now?'],
  ['Alte Trine','Soldat. An der Grenze, bei Feldherr Magnus. Er bewacht da irgendetwas, das keiner haben will.','A soldier. Up at the border, with Lord Marshal Magnus. Guarding something nobody wants.']],
 auTrine2:[['Alte Trine','Ich habe die Hälfte aufgehoben. Die kleinere. Falls er kommt.','I’ve saved half. The smaller half. In case he comes.']],
 auKuno:[['Hafenarbeiter Kuno','Neun Jahre trage ich Säcke in den Speicher. Wisst Ihr, wie viele ich herausgetragen habe?','Nine years I’ve been carrying sacks into that granary. You know how many I’ve carried out?'],
  ['K','Wie viele?','How many?'],
  ['Hafenarbeiter Kuno','Ich warte noch auf den ersten.','Still waiting for the first.'],
  ['','Er nimmt das Brot mit beiden Händen und riecht erst daran. Dann ruft er ins Haus: „Teller raus! Alle fünf!“','He takes the bread in both hands and smells it first. Then he shouts into the house: “Get the plates out! All five!”'],
  ['Cassian','Er hat meine Rüstung gelobt. Er sagt, sie glänzt schön. Ich wusste nicht, wo ich hinsehen soll.','He complimented my armor. He said it’s lovely and shiny. I didn’t know where to look.',rjHat('cassian')]],
 auKuno2:[['Hafenarbeiter Kuno','Die alte Trine hat gefragt, ob Ihr morgen wiederkommt. Ich habe gesagt, Ritter kommen nie zweimal. Macht mich zum Lügner, ja?','Old Trine asked if you’re coming back tomorrow. I told her knights never come twice. Make a liar of me, would you?']],
 auJule:[['Wäscherin Jule','Stellt es auf den Stuhl. Meine Hände sind voll Lauge. ...Das ist wirklich für uns? Ohne dass ich etwas unterschreibe?','Put it on the chair. My hands are covered in lye. ...That’s really for us? And I don’t have to sign anything?'],
  ['K','Ohne alles.','Nothing at all.'],
  ['Wäscherin Jule','Ich wasche die Hemden der Palastwache. Da sind Krümel in den Taschen. Ich sammle sie. Lacht nicht.','I wash the palace guards’ shirts. There are crumbs in the pockets. I collect them. Don’t laugh.'],
  ['K','Ich lache nicht.','I’m not laughing.']],
 auJule2:[['Wäscherin Jule','Ich habe heute kein einziges Hemd ausgeschüttelt. So satt bin ich.','I haven’t shaken out a single shirt today. That’s how full I am.']],
 auSchuhe:[['','Vor einer Tür steht eine Reihe kleiner Schuhe, nach Größe geordnet. Sie sind trocken und sauber. Niemand hat sie heute getragen.','Outside a door stands a row of little shoes, arranged by size. They are dry and clean. Nobody has worn them today.'],
  ['K','Wo sind hier eigentlich die Kinder?','Where are all the children?'],
  ['','Jule wringt ein Hemd aus, das längst trocken ist. „Bei Verwandten“, sagt sie. „Auf dem Land. Alle.“','Jule wrings out a shirt that has long been dry. “With relatives,” she says. “In the country. All of them.”'],
  ['','Zwischen den Schuhen klemmt ein Zettel: „Sie sind sicher. Behaltet die Schuhe, wir hatten keine Zeit. T.“','Between the shoes someone has tucked a note: “They’re safe. Keep the shoes, we were in a hurry. T.”']],
 auSchuhe2:[['','Elf Paar Schuhe. Das kleinste passt in Kaels Hand.','Eleven pairs of shoes. The smallest fits in Kael’s palm.']],
 auWendel:[['Wendel','Brot! Grit, es gibt Brot! Von {einem Ritter|einer Ritterin}! Ich habe dir gesagt, die Rüstung ist innen auch nur ein Mensch.','Bread! Grit, there’s bread! From a knight! I told you, inside that armor it’s only a person.'],
  ['Grit','Das hast du über die letzte auch gesagt, und dann war es ein Steuereintreiber.','You said that about the last one, too, and it was a tax collector.'],
  ['Wendel','Ich zünde hier die Laternen an. Seit mein Knie hin ist, komme ich nicht mehr auf die Leiter. Grit hält sie, ich schimpfe. Drei fehlen noch.','I light the lanterns around here. Ever since my knee went, I can’t get up the ladder. Grit holds it, I grumble. Three are still dark.'],
  ['Grit','Er fragt nicht direkt. Er will, dass Ihr sie anzündet.','He won’t ask outright. He wants you to light them.'],
  ['K','Ich mache das.','I’ll do it.'],
  ['Wendel','Im Osten am Weg, im Westen am Weg, und eine hier unten an der Brücke. Damit abends keiner ins Wasser fällt.','One on the east lane, one on the west lane, and one down here by the bridge. So nobody falls in the water after dark.']],
 auWendel2:[['Grit','Eine im Osten, eine im Westen, eine unten an der Brücke. Wenn er noch einmal seine Leiter holt, verstecke ich sie.','One in the east, one in the west, one down by the bridge. If he fetches that ladder one more time, I’m hiding it.']],
 auWendel3:[['Wendel','Seht Euch das an, Grit. Alle an. Von hier bis oben. Als wohnte hier jemand.','Would you look at that, Grit. All of them lit. All the way up. As if somebody lived here.'],
  ['Grit','Hier wohnt jemand, du Esel.','Somebody does live here, you donkey.'],
  ['Wendel','{Ihm|Ihr} habe ich heute gern die Leiter überlassen. Sagt das nicht weiter.','Today I was happy to let someone else have the ladder. Don’t tell anyone.']],
 auLampe:[['','Kael steigt auf eine Kiste und hält die Flamme an den Docht. Licht fällt auf die Gasse, ganz gewöhnliches gelbes Licht.','Kael climbs onto a crate and holds the flame to the wick. Light falls across the lane, perfectly ordinary yellow light.']],
 auSatt:[['','Aus vier Fenstern riecht es nach Brot. Irgendwo lacht jemand, erschrickt darüber und lacht weiter.','The smell of bread drifts from four windows. Somewhere, somebody laughs, is startled by it, and goes on laughing.'],
  ['','Kael spürt das Siegel. Es ist nicht heiß. Es ist nur sehr schwer.','Kael feels the seal. It isn’t hot. It is only very heavy.']],
 auHannes:[['Dorte','Vier Laibe, und ich habe gestern mehr gute Gesichter gesehen als im ganzen Winter. Danke.','Four loaves, and I saw more happy faces yesterday than all winter long. Thank you.'],
  ['K','Dorte. Der König sagt, hier stiehlt jemand Korn.','Dorte. The King says someone here is stealing grain.',auIst('o')],
  ['K','Dorte. Hedda schickt mich. Ihr müsst hier weg.','Dorte. Hedda sent me. You have to get out of here.',auIst('k')],
  ['K','Dorte. Was ist wirklich in diesem Speicher?','Dorte. What’s really in that granary?',auIst('d')],
  ['Dorte','Hannes, der mit dem Hut. Dreißig Jahre Schreiber da drin. Vor vier Tagen hat er zu mir gesagt: Dorte, der Speicher ist voll. Der war nie leer. Am nächsten Morgen war er fort.','Hannes, the one with the hat. Thirty years a clerk in there. Four days ago he said to me: Dorte, the granary is full. It was never empty. The next morning he was gone.'],
  ['Dorte','Im Hof ist eine Kellerluke. Er hat mir den Schlüssel in die Äpfel gesteckt. Kuno kommt mit. Und ich auch, sagt gar nichts.','There’s a cellar hatch beside the granary. He hid the key among my apples. Kuno’s coming along. And so am I, don’t say a word.'],
  ['K','Da unten sind Ratten.','There are rats down there.'],
  ['Dorte','Dann sind wenigstens die satt geworden.','Well, at least somebody’s been eating.']],
 auHannes2:[['Dorte','Die Luke liegt gleich neben dem Speicher, unten am Wasser. Ich bin direkt hinter Euch.','The hatch is right next to the granary, down past the bridge. I’m right behind you.']],

 // --- 3: Der Keller ---
 auKeller:[['','Kalte Luft, und darin etwas Süßes. Getreide. So viel Getreide, dass es in den Augen beißt.','Cold air, and something sweet in it. Grain. So much grain it stings the eyes.'],
  ['Hafenarbeiter Kuno','Das sind meine Säcke. Den hier habe ich vor zwei Jahren getragen. Der hat ein Loch, da bin ich gestolpert.','Those are my sacks. I carried this one two years ago. It’s got a hole in it from when I tripped.'],
  ['Dorte','Voll. Hannes hatte recht. Er ist voll bis unter das Dach.','Full. Hannes was right. It’s full to the rafters.'],
  ['','In den Wänden trippelt es. Hinter einem Gitter im Osten atmet etwas Großes.','Something patters inside the walls. Behind a grating to the east, something large is breathing.']],
 auKellerD:[['Dorte','Drei Nester, sagt Kuno. Solange die da sind, bekommt keiner das Gitter auf. Seid vorsichtig, Ihr habt heute noch nichts gegessen.','Three nests, Kuno says. As long as they’re here, nobody’s getting that grating open. Be careful, you haven’t eaten a thing today.']],
 auGitter:[['','Das Gitter ist verklemmt. Dahinter pfeift es aus Hunderten Kehlen. Erst müssen die drei Nester weg.','The grating is jammed. Behind it, hundreds of throats are squeaking. The three nests have to go first.']],
 auGitterAuf:[['','Im ganzen Keller wird es still. Kuno setzt die Brechstange an, und das Gitter springt auf.','The whole cellar falls silent. Kuno sets his crowbar, and the grating springs open.']],
 auNest:[['','Ein Nest aus Sackleinen und Stroh. Darin glänzen Augen.','A nest of sackcloth and straw. Eyes gleam inside it.']],
 auNestLeer:[['','Zerfetztes Sackleinen. Auf jedem Fetzen die Sonne des Königs.','Shredded sackcloth. On every shred, the King’s sun.']],
 auRatte:[['','Auf einem Berg aus Korn sitzt etwas, das einmal eine Ratte war. Vielleicht waren es mehrere. Es trägt eine Krone aus Löffeln.','On a mountain of grain sits something that was once a rat. Perhaps it was several. It wears a crown made of spoons.'],
  ['Nox','*knurrt tief und stellt das Nackenfell auf*','*growls, low and deep, hackles raised*',rjHat('wolf')],
  ['Hafenarbeiter Kuno','Neun Jahre. Neun Jahre lang habe ich DEN gefüttert?','Nine years. For nine years I’ve been feeding THAT?'],
  ['K','Bleibt hinter mir. Alle beide.','Stay behind me. Both of you.']],
 auRatteTot:[['','Der Rattenkönig sackt zusammen. Die Krone rollt klappernd bis vor Dortes Füße.','The Rat King collapses. The crown clatters across the floor and comes to rest at Dorte’s feet.'],
  ['Dorte','Das ist mein Suppenlöffel.','That’s my soup spoon.'],
  ['','Es ist kurz still. Dann lachen alle drei, bis Kuno sich setzen muss.','For a moment there is silence. Then all three of them laugh until Kuno has to sit down.']],
 auBuch0:[['','Ein Schreibpult, eine halb gedrehte Zahlenreihe. Der Schreiber ist mitten im Wort aufgestanden. Aber der Lärm hinter dem Gitter lässt keine Zeit zum Lesen.','A writing desk, a column of figures half added up. The clerk got up in the middle of a word. But the noise behind the grating leaves no time for reading.']],
 auBuch:[['','Hannes’ Kornbuch. Die Zahlen sind klein und sehr ordentlich.','Hannes’s grain ledger. The figures are small and very neat.'],
  ['','„Bestand: genug für die ganze Stadt, fünf Winter lang. Ausgabe an die Unterstadt: keine. Auf Befehl.“','“In stock: enough for the whole city, for five winters. Issued to the lower town: none. By order.”'],
  ['','Darunter liegt ein Blatt mit königlichem Siegel. „Den Schreiber abholen. Nachts. Man soll glauben, er sei verreist.“','Beneath it lies a sheet with the royal seal. “Fetch the clerk. At night. Let them think he has gone away.”'],
  ['Dorte','...Er hat mir seinen Hut dagelassen. Ich dachte, er kommt ihn holen.','...He left his hat with me. I thought he’d come back for it.'],
  ['K','Das kann nicht der Befehl des Königs sein. Jemand hat sein Siegel benutzt. Ich rede mit ihm.','This can’t be the King’s order. Someone used his seal. I’ll talk to him.',auIst('o')],
  ['K','Ich habe schon andere Befehle von ihm gelesen. Sie klangen genauso.','I’ve read other orders of his. They sounded just like this.',auIst('k','d')],
  ['Dorte','Heute Abend gehen wir hinauf. Auf den Domplatz, alle zusammen. Keine Gabeln, keine Steine. Ich nehme das Buch mit und lese es ihm vor.','Tonight we’re going up there. To the cathedral square, all of us together. No pitchforks, no stones. I’ll take the ledger and read it to him.'],
  ['K','Ich stehe neben Euch.','I’ll be standing right beside you.'],
  ['Dorte','Dann kann ja nichts passieren.','Well then, what could go wrong?']],

 // --- 4: Der Bann ---
 auPlatz:[['','Der Domplatz im letzten Licht. Sie sind alle gekommen. Trine hat ihre gute Haube auf. Wendel trägt die Leiter, weil er sie nirgends lassen wollte.','The cathedral square in the last of the light. They have all come. Trine is wearing her good bonnet. Wendel is carrying the ladder, because he didn’t want to leave it anywhere.'],
  ['Dorte','Majestät! Wir wollen keinen Streit. Wir haben ein Buch dabei. Darin steht, dass der Speicher voll ist.','Your Majesty! We’re not here to quarrel. We’ve brought a book. It says the granary is full.'],
  ['Dorte','Wir wollen nur, dass jemand die Tür aufmacht.','All we want is for someone to open the door.'],
  ['K','Majestät, es ist wahr. Ich war im Keller. Das muss ein Irrtum sein.','Your Majesty, it’s true. I’ve been in the cellar. There must be some mistake.',auIst('o')],
  ['K','Es ist wahr. Ich war im Keller.','It’s true. I’ve been in the cellar.',auIst('k','d')],
  ['König Severus','Ja. Ein Irrtum. ...Hohepriester. Sprecht es.','Yes. A mistake. ...High Priest. Say the words.'],
  ['Aurelian','Majestät. Sie sind unbewaffnet.','Your Majesty. They are unarmed.'],
  ['König Severus','Sie können lesen. Sprecht es. Oder ich suche mir jemanden, der es lieber sagt.','They can read. Say the words. Or I shall find someone who says them more gladly.'],
  ['','Aurelian sieht zu Kael. Nur kurz. Dann hebt er die Hand, und seine Stimme ist ganz ruhig.','Aurelian looks at Kael. Only for a moment. Then he raises his hand, and his voice is perfectly calm.'],
  ['Aurelian','Wer die Hand gegen das Licht erhebt, den verlässt das Licht. So sei es gesehen.','Whoever raises a hand against the Light, the Light forsakes. So let it be seen.']],
 auBann:[['','Das Siegel glüht auf. Kael schreit. Jeder Ritter auf dem Platz schreit.','The seal flares white-hot. Kael screams. Every knight in the square screams.'],
  ['','Als {er|sie} die Augen öffnet, stehen dort Schatten. Hörner, Krallen, rote Augen. Wo eben noch Dorte stand, ist etwas Hohes, Dürres mit einer Krone.','When {he|she} opens {his|her} eyes, there are shadows. Horns, claws, red eyes. Where Dorte was standing a moment ago, there is something tall and gaunt, wearing a crown.'],
  ['K','Dorte? ...DORTE! Wo sind sie? Was habt ihr mit ihnen gemacht?!','Dorte? ...DORTE! Where are they? What have you done with them?!',auIst('o','d')],
  ['K','Nein. Nein, nein. Das sind sie. Das müssen sie sein. Hedda hat es mir gesagt.','No. No, no. It’s them. It has to be them. Hedda told me it would be like this.',auIst('k')],
  ['','Die Schatten kreischen und fliehen die Gasse hinunter. Eine Leiter fällt um und bleibt auf dem Pflaster liegen.','The shadows shriek and flee down the lane. A ladder topples and is left lying on the cobbles.'],
  ['Brann','Kael. Da rennen Leute. Kael, das sind LEUTE!','Kael. Those are people running. Kael, those are PEOPLE!',rjHat('brann')],
  ['Aurelian','Die Schatten haben sie geholt. Alle. Während wir sprachen.','The shadows took them. All of them. While we were speaking.'],
  ['','Er sagt es sehr leise, und er sieht dabei auf das Pflaster.','He says it very quietly, and he looks at the cobbles as he does.']],
 auBefehl:[['König Severus','Mein Speicher steht dort unten, {Ritter|Ritterin}. Und Eure neuen Freunde wollt Ihr doch sicher rächen.','My granary is down there, {sir knight|my lady}. And surely you’ll want to avenge your new friends.'],
  ['K','Ich hole sie zurück. Und wenn ich sie nicht zurückholen kann, bleibt von diesen Schatten nichts übrig.','I’ll bring them back. And if I can’t bring them back, there won’t be anything left of those shadows.'],
  ['König Severus','Hauptmann Cassian. Ihr sperrt die Brücken. Es kommt keiner heraus.','Captain Cassian. You will close the bridges. No one gets out.',rjHat('cassian')],
  ['Cassian','...Jawohl, Majestät.','...Yes, Your Majesty.',rjHat('cassian')],
  ['Cassian','Ich habe schon einmal Leute gehen lassen, Kael. Damals habe ich gelogen. Ich weiß nicht, ob ich es heute noch einmal kann.','I’ve let people go before, Kael. I lied about it then. I don’t know if I can do it again tonight.',auGw(1)],
  ['Cassian','Beim letzten Befehl habe ich unterschrieben. Man gewöhnt sich nicht daran. Das hatten sie mir versprochen.','The last order, I signed. You don’t get used to it. They promised me I would.',auGw(2)]],
 auBefehlK:[['König Severus','{Ihr zittert, Ritter|Ihr zittert, Ritterin}. Ihr hattet Freunde dort, nicht wahr? Ich bin kein Unmensch.','You’re trembling, {sir knight|my lady}. You had friends there, did you not? I am no monster.'],
  ['König Severus','Führt heraus, wen Ihr noch findet. Zum Südtor. Freies Geleit bis Sonnenaufgang. Ihr habt mein Wort.','Lead out whoever you can still find. To the south gate. Safe conduct until sunrise. You have my word.'],
  ['K','Euer Wort.','Your word.'],
  ['König Severus','Das Wort eines Königs. Hauptmann Gernot hält das Tor. Er weiß Bescheid.','The word of a king. Captain Gernot holds the gate. He has been informed.'],
  ['Serana','Männer, die einem ihr Wort geben, haben meistens sonst nichts dabei. Nur so als Hinweis.','Men who give you their word usually haven’t got anything else on them. Just a thought.',rjHat('serana')],
  ['K','Er ist der König. Er wird nicht vor der ganzen Stadt lügen.','He’s the King. He won’t lie in front of the whole city.']],
 auBefehlD:[['','Der König geht hinein. Niemand achtet auf Kael. In der Unterstadt gehen Fackeln an, eine nach der anderen.','The King goes inside. Nobody pays any attention to Kael. In the lower town, torches flare up, one after another.'],
  ['K','Er hat genug Korn für fünf Winter, und er opfert sie lieber den Schatten, als eine Tür zu öffnen.','He has enough grain for five winters, and he’d sooner feed them to the shadows than open a door.'],
  ['K','Imperia hat recht. Der Speicher muss brennen.','Imperia is right. The granary has to burn.'],
  ['','Hinter einem Fass bewegt sich etwas Kleines. Als Kael hinsieht, ist da nur eine Katze. Vielleicht.','Something small moves behind a barrel. When Kael looks, there is only a cat. Perhaps.']],

 // --- 5: Die Nacht der Fackeln, Orden ---
 auNachtO:[['','Dieselbe Gasse. Aber jetzt brennt sie. Vor den drei Brücken türmen sich Karren und Fässer, und dahinter leuchten rote Augen.','The same lane. But now it is burning. Carts and barrels are piled up before the three bridges, and red eyes glow behind them.'],
  ['','Kaels drei Laternen sind noch an.','Kael’s three lanterns are still lit.']],
 auBar1:[['','Die Schatten auf der Barrikade halten Gabeln und Stöcke. Einer hebt die Klaue, als wollte er winken.','The shadows on the barricade are holding pitchforks and sticks. One of them raises a claw, as if to wave.'],
  ['Schatten','Kael! Das Dach hält! Hörst du? Es HÄLT!','Kael! The roof’s holding! You hear me? It’s HOLDING!',()=>ulHat(2)()],
  ['K','Woher weiß es von dem Dach?','How does it know about the roof?',()=>ulHat(2)()],
  ['Brann','Ich sage es genau einmal, {Kleiner|Kleine}. Ich trage kein Siegel. Da steht Kuno. Der mit den fünf Tellern.','I’m going to say this exactly once, kid. I don’t wear a seal. That’s Kuno up there. The one with the five plates.',rjHat('brann')],
  ['K','Kuno ist tot. Das da trägt nur sein Gesicht, und ich sehe es nicht einmal.','Kuno is dead. That thing is only wearing his face, and I can’t even see it.',rjHat('brann')],
  ['Cassian','Der Befehl lautet: angreifen. ...Er lautet nicht, wann.','The order is to attack. ...It doesn’t say when.',rjHat('cassian')],
  ['','Hinter der Barrikade drängen sich noch mehr Schatten, zum Wasser hin. Kleine Bündel auf dem Rücken. Sie wollen weg.','Behind the barricade, more shadows crowd toward the water. Small bundles on their backs. They want to leave.']],
 auBarLos:[['K','Sollen sie laufen. Ich will nicht alle. Ich will die mit der Krone.','Let them run. I don’t want all of them. I want the one with the crown.'],
  ['','Kael tritt einen Schritt zurück und senkt {das Schwert|die Sense}. Die Schatten starren. Dann klettern sie hinunter, einer hilft dem anderen.','Kael takes a step back and lowers the {sword|scythe}. The shadows stare. Then they climb down, one helping the other.'],
  ['','Der größte bleibt noch kurz stehen. Er legt etwas auf das Pflaster und läuft. Es ist ein Teller.','The tallest one lingers for a moment. He sets something down on the cobbles and runs. It is a plate.']],
 auBarKampf:[['K','Ihr habt in Kunos Haus gewohnt. An seinem Tisch gesessen. Gestern noch!','You took Kuno’s house. You sat at his table. Only yesterday!']],
 auBarWeg:[['','Als es vorbei ist, liegt auf dem Pflaster ein Teller. Er ist nicht einmal zerbrochen.','When it is over, there is a plate lying on the cobbles. It isn’t even broken.'],
  ['K','Das war Kunos. ...Ich hebe ihn auf. Falls wir ihn finden.','That was Kuno’s. ...I’ll keep it. In case we find him.']],
 auBar2:[['','Diese Barrikade brennt an einer Seite. Ein Schatten steht darauf und schwenkt eine Fackel, immer im Kreis, wie ein Zeichen.','One side of this barricade is on fire. A shadow stands on top, swinging a torch around and around, like a signal.'],
  ['Schatten','Nicht {der|die}! {Der|Die} hat mir die Hemden getragen!','Not {him|her}! {He|She} carried my shirts for me!',()=>ulHat(3)()],
  ['','Einer der Schatten springt von der Barrikade und läuft davon. Niemand hält ihn auf.','One of the shadows jumps down from the barricade and runs. Nobody stops it.',()=>ulHat(3)()],
  ['K','Sie zünden die Häuser an. Jules Haus. Die Wäsche hängt noch.','They’re setting the houses on fire. Jule’s house. Her washing is still on the line.']],
 auBar2Weg:[['','Die Fackel rollt ins Wasser und zischt. Ein Hemd treibt vorbei. Es ist sehr sauber.','The torch rolls into the water and hisses. A shirt drifts past. It is very clean.']],
 auPaar:[['','Auf der letzten Barrikade steht nur ein einziger Schatten. Er hat zwei Köpfe, eine Leiter als Speer und eine brennende Laterne.','Only a single shadow stands on the last barricade. It has two heads, a ladder for a spear, and a burning lantern.'],
  ['Schatten','Du hast sie doch angezündet! Alle drei! Du hast doch geholfen!','You lit them! All three! You helped us!'],
  ['K','Das ist Wendels Laterne. Woher hast du Wendels Laterne?','That’s Wendel’s lantern. Where did you get Wendel’s lantern?'],
  ['','Die beiden Köpfe sehen einander an. Dann hebt der eine die Leiter.','The two heads look at each other. Then one of them raises the ladder.']],
 auPaarTot:[['','Der Schatten mit den zwei Köpfen fällt langsam. Der eine Kopf fällt zuerst. Der andere hätte noch laufen können. Er läuft nicht.','The shadow with two heads falls slowly. One head goes first. The other could still have run. It doesn’t.'],
  ['','Die Laterne rollt vor Kaels Füße. Sie brennt weiter.','The lantern rolls to Kael’s feet. It goes on burning.']],
 auPaarNach:[['K','Ich nehme sie mit. Wendel wird sie wiederhaben wollen.','I’ll take it with me. Wendel will want it back.'],
  ['Brann','...','...',rjHat('brann')],
  ['','Der Weg zum Speicher ist frei. Hinter den hohen Fenstern bewegt sich Licht.','The way to the granary is clear. Behind the tall windows, a light is moving.']],
 auTarek:[['','An der Stadtmauer fehlen ein paar Steine. Ein Mann mit silbernem Haar hebt eine alte Frau durch das Loch. Er hat Kael längst gehört.','A few stones are missing from the city wall. A man with silver hair is lifting an old woman through the hole. He heard Kael coming long ago.'],
  ['Tarek','Trine ist die Vorletzte. Danach mache ich das Loch zu.','Trine’s the last but one. After her, I’ll close it up.'],
  ['K','Da ist kein Mensch, Tarek. Du trägst einen Schatten auf dem Arm.','There’s nobody there, Tarek. You’re holding a shadow in your arms.'],
  ['Tarek','Sie hat ein halbes Brot dabei. Die kleinere Hälfte. Willst du sie fragen, für wen?','She’s got half a loaf with her. The smaller half. Do you want to ask her who it’s for?'],
  ['','Das Siegel brennt. Kael weiß, was {er|sie} jetzt tun müsste.','The seal burns. Kael knows what {he|she} ought to do now.']],
 auTarekWeg:[['','Kael dreht sich um und betrachtet sehr lange eine Hauswand.','Kael turns around and studies the wall of a house for a very long time.'],
  ['Tarek','Danke. Du brauchst nicht zu wissen, wofür.','Thank you. You don’t need to know what for.'],
  ['','Als Kael wieder hinsieht, ist da nur Mauer. Auf dem Boden liegt ein kleines Fläschchen.','When Kael looks again, there is only wall. A small bottle lies on the ground.']],
 auTarekRuf:[['K','WACHE! Hierher!','GUARDS! Over here!'],
  ['','Tarek sieht {ihn|sie} an, nicht einmal wütend. Dann ist er durch das Loch, und jemand schiebt von außen die Steine davor.','Tarek looks at {him|her}, not even angry. Then he is through the hole, and someone pushes the stones back from the outside.'],
  ['','Die Wachen finden nur ein halbes Brot. Es ist die kleinere Hälfte.','The guards find nothing but half a loaf. It is the smaller half.']],
 auSeite:[['','In der Stadtmauer klafft ein Loch, von außen wieder zugesteckt. Davor liegt eine Seite aus einem Notizbuch, zwei Spalten.','There is a gap in the city wall, plugged up again from the outside. In front of it lies a page from a notebook, two columns.'],
  ['','Links: Trine. Elf Kinder. Die Frau mit dem Husten. Rechts stehen vier Namen, und hinter jedem ein Fragezeichen: Kuno, Jule, Wendel, Grit.','On the left: Trine. Eleven children. The woman with the cough. On the right are four names, each with a question mark: Kuno, Jule, Wendel, Grit.'],
  ['K','Schattenschrift. Sie führen Listen über ihre Beute.','Shadow script. They keep lists of their prey.']],
 auLoch:[['','Von innen sieht man kaum noch, wo die Steine fehlten.','From the inside you can hardly tell where the stones were missing.']],

 // --- 5: Kreis ---
 auNachtK:[['','Überall Schatten. Sie drücken sich in Hauseingänge und starren Kael an. Auf den drei Brücken stehen Ritter des Königs.','Shadows everywhere. They press into doorways and stare at Kael. The King’s knights stand on all three bridges.'],
  ['K','Ich sehe euch nicht. Ich sehe nur... etwas anderes. Aber ich weiß, dass ihr da seid. Kommt. Zum Südtor. Der König hat sein Wort gegeben.','I can’t see you. I see... something else. But I know you’re there. Come on. To the south gate. The King gave his word.'],
  ['','Lange rührt sich niemand. Dann tritt ein Schatten mit einem Stock vor. Er riecht nach Brot.','For a long time, nobody moves. Then a shadow with a walking stick steps forward. It smells of bread.']],
 auBrK1:[['Königlicher Ritter','Halt. Hier kommt keiner durch.','Halt. Nobody gets through here.'],['K','Freies Geleit. Befehl des Königs.','Safe conduct. By order of the King.'],['Königlicher Ritter','Davon steht hier nichts. Hier steht, die Brücke bleibt zu.','Doesn’t say so here. Says here the bridge stays closed.'],
  ['K','Dann hat Euch der Bote noch nicht erreicht. Tretet beiseite.','Then the messenger hasn’t reached you yet. Step aside.']],
 auBrK1w:[['','Fünf Schatten huschen über die Brücke. Der größte trägt einen Stapel Teller. Er lässt keinen fallen.','Five shadows scurry across the bridge. The tallest is carrying a stack of plates. He doesn’t drop a single one.']],
 auBrK2:[['','Zwei Schatten stehen am Wasser. Einer stützt den anderen. Der Ritter auf der Brücke spannt seine Armbrust.','Two shadows stand by the water. One is holding the other up. The knight on the bridge draws his crossbow.'],['Schatten','Geh weg da! Sein Knie ist hin, er kann nicht rennen!','Get away from there! His knee’s gone, he can’t run!'],['K','Wendel. Grit. ...Bleibt hinter mir.','Wendel. Grit. ...Stay behind me.']],
 auBrK2w:[['','Kael nimmt dem Schatten die Leiter ab und trägt sie über die Brücke. Hinter {ihm|ihr} schimpft jemand, dass man sie so nicht hält.','Kael takes the ladder from the shadow and carries it across the bridge. Behind {him|her}, someone grumbles that that’s not how you hold it.']],
 auBrK3:[['','Der letzte Übergang. Dahinter hocken die Schatten dicht an dicht. Irgendjemand singt leise, um die anderen zu beruhigen.','The last crossing. Behind it, shadows huddle close together. Somebody is singing softly to calm the others.'],['Königlicher Ritter','{Ihr seid der Ritter|Ihr seid die Ritterin}, {der|die} mit ihnen redet. Der König hat gesagt, dass Ihr kommt.','You’re the knight who talks to them. The King said you would come.']],
 auBrK3w:[['','Dreiundsechzig Schatten folgen Kael durch die Gasse. Keiner rennt. Sie gehen, wie man hinter jemandem hergeht, dem man glaubt.','Sixty-three shadows follow Kael down the lane. None of them runs. They walk the way you walk behind someone you believe.'],['Schatten','Zum Südtor also. Ihr seid sicher, Kael?','The south gate, then. Are you sure, Kael?'],['K','Er ist der König, Dorte.','He’s the King, Dorte.']],
 auFalle0:[['','Das Südtor. Zwei Fackeln, ein Fallgitter. Ohne die Leute vom Wasser geht Kael hier nicht hinaus.','The south gate. Two torches and a portcullis. Kael won’t leave without the people from the waterside.']],
 auFalle:[['','Das Fallgitter hebt sich. Dahinter liegt kein Feld. Dahinter stehen Schilde, in drei Reihen.','The portcullis rises. There are no fields behind it. There are shields behind it, three rows deep.'],
  ['K','Freies Geleit bis Sonnenaufgang. Der König hat sein Wort gegeben!','Safe conduct until sunrise. The King gave his word!'],
  ['Hauptmann Gernot','Freies Geleit für {einen Ritter|eine Ritterin}. Von Schatten steht hier nichts. Ich habe es zweimal gelesen.','Safe conduct for one knight. It doesn’t say anything about shadows. I read it twice.'],
  ['','Hinter Kael wird es sehr still. Dreiundsechzig Schatten. {Er|Sie} hat sie selbst hergeführt.','It grows very quiet behind Kael. Sixty-three shadows. {He|She} led them here {himself|herself}.']],
 auFalle2:[['K','Zurück an die Mauer! Alle hinter mich! Diesmal wirklich!','Back to the wall! Everyone behind me! This time I mean it!'],
  ['Hauptmann Gernot','Geht beiseite, Kael. Bitte. Ich habe das nicht geschrieben.','Step aside, Kael. Please. I didn’t write this.']],
 auFalleSieg:[['','Gernot lässt den Schlüssel fallen. Vielleicht wirft er ihn auch.','Gernot drops the key. Or perhaps he throws it.'],
  ['','Die Schatten drängen hinaus in die Dunkelheit. Einer bleibt stehen, groß und dürr, mit einer Schürze.','The shadows pour out into the darkness. One stays behind, tall and gaunt, wearing an apron.'],
  ['Schatten','Der Speicher, Kael. Kuno hat die Tür schon auf. Wenn wir jetzt tragen, hat jeder etwas für den Weg. Wenn nicht, sind wir schneller fort.','The granary, Kael. Kuno’s already got the door open. If we carry now, everyone has something for the road. If we don’t, we’ll be gone sooner.']],
 auDorteK:[['Schatten','Einer muss das Tor offen halten, bis der Letzte durch ist. Ich habe die kräftigsten Arme. Vom Äpfelschleppen.','Somebody has to hold the gate until the last one’s through. I’ve got the strongest arms. From hauling apples.'],
  ['','Oben in der Stadt läuten Glocken. Es sind keine Gebetsglocken.','Bells are ringing up in the city. They are not calling anyone to prayer.']],
 auDorteK3:[['K','Nein. Ihr geht. Ich halte es.','No. You go. I’ll hold it.'],['','Kael stemmt sich unter das Gitter. Ein Schatten nach dem anderen läuft gebückt hindurch. Der letzte drückt {ihm|ihr} einen Apfel in die Hand.','Kael braces against the portcullis. One shadow after another ducks through. The last one presses an apple into {his|her} hand.'],['Schatten','Iss den. Du bist zu dünn.','Eat that. You’re too thin.']],
 auDorteK2:[['K','...Gut. Ich hole Euch nach.','...All right. I’ll come back for you.'],['','Der Schatten mit der Schürze stemmt sich unter das Gitter. Alle kommen durch. Dann fällt es, und auf der anderen Seite sind Stiefel zu hören.','The shadow in the apron braces against the portcullis. Everyone makes it through. Then it falls, and from the other side comes the sound of boots.'],['K','DORTE!','DORTE!'],['Schatten','Ich habe doch gesagt, ich habe die kräftigsten Arme.','I told you I had the strongest arms.']],
 auHedEnde:[['Mutter Hedda','Dreiundsechzig. Odo hat zweimal gezählt, er wollte es nicht glauben. Wir brauchen mehr Suppe.','Sixty-three. Odo counted twice, he wouldn’t believe it. We’re going to need more soup.'],
  ['K','Ich habe sie in eine Falle geführt, Hedda. Weil er so ruhig gesprochen hat.','I led them into a trap, Hedda. Because he spoke so calmly.'],
  ['Mutter Hedda','Ja. Und dann hast du dich davorgestellt.','Yes. And then you stood in front of them.']],
 auHedEnde3:[['','An einem der Tische sitzt ein hoher, dürrer Schatten und schält Äpfel. Er hebt das Messer, als wäre es ein Gruß.','At one of the tables sits a tall, gaunt shadow, peeling apples. It raises the knife as if in greeting.']],
 auHedEnde2:[['K','Dorte fehlt.','Dorte is missing.'],['Mutter Hedda','Ich weiß. Sie hat mir einen Brief geschrieben, vor Jahren schon. Für den Fall. Da steht drin, wo der Baum steht.','I know. She wrote me a letter, years ago. Just in case. It says where the tree is.']],
 auHedKorn:[['Mutter Hedda','Und jeder hat einen Sack mitgebracht. Damit kommen wir über den Winter. Severus wird toben.','And every one of them brought a sack. That will see us through the winter. Severus will be livid.']],
 auHedKorn1:[['Mutter Hedda','Mitgebracht haben sie nichts als sich selbst. Das reicht. Wir teilen eben dünner.','They brought nothing but themselves. That’s enough. We’ll just slice it thinner.']],
 auHedSteine:[['Mutter Hedda','So. Und jetzt die Steine.','There. And now, the stones.']],

 // --- 5: Dämmerung ---
 auNachtD:[['','Die Schatten haben sich verkrochen. Auf den drei Brücken stehen Ritter des Königs, und hinter der letzten wartet der Speicher.','The shadows have gone to ground. The King’s knights stand on the three bridges, and the granary waits beyond the last of them.'],
  ['K','Dorte. Kuno. Trine. Ich zünde heute Nacht ein Feuer an, das man bis in den Palast sieht. Für euch.','Dorte. Kuno. Trine. Tonight I’m lighting a fire they’ll see all the way up at the palace. For you.']],
 auBrD1:[['Königlicher Ritter','{Der Mondritter|Die Mondritterin}! Riegelt den Speicher ab!','The Moon Knight! Seal off the granary!']],auBrD1w:[['','Einer weniger. In einem Hauseingang zieht jemand leise eine Tür zu.','One down. In an entryway, someone quietly pulls a door shut.']],
 auBrD2:[['Königlicher Ritter','Keinen Schritt weiter. Das Korn gehört der Krone.','Not one step farther. That grain belongs to the Crown.'],['K','Dann friert die Krone heute Nacht nicht.','Then the Crown won’t be cold tonight.']],auBrD2w:[['','Auf der Brücke liegt eine Leiter. Kael steigt darüber und denkt an nichts.','A ladder is lying on the bridge. Kael steps over it and thinks of nothing.']],
 auBrD3:[['Königlicher Ritter','Haltet {ihn|sie} auf! Wenn der Speicher brennt, brennt die ganze Unterstadt!','Stop {him|her}! If the granary burns, the whole lower town burns!'],['K','Hier unten lebt niemand mehr. Dafür habt ihr gesorgt.','Nobody lives down here anymore. You saw to that.']],auBrD3w:[['','Der Weg zum Speicher ist frei. Die Fackel in Kaels Hand ist leichter, als sie sein sollte.','The way to the granary is clear. The torch in Kael’s hand is lighter than it ought to be.']],
 auKornD:[['','Der Speicher steht offen. Drinnen bewegen sich Schatten zwischen den Kornbergen. Sie füllen Schüsseln.','The granary stands open. Inside, shadows are moving between the mountains of grain. They are filling bowls.'],
  ['','Vor ihnen richtet sich etwas auf, hoch und dürr, mit einer Krone aus Ähren.','Before them something rises, tall and gaunt, wearing a crown of wheat.'],
  ['Hungerkönigin','Kael! Ein Glück. Mach die Fackel aus, das ist alles trocken hier.','Kael! Oh, good. Put out that torch, everything’s bone dry in here.'],
  ['K','Du trägst ihre Schürze.','You’re wearing her apron.'],
  ['','Die Fackel knistert. Ein einziger Funke würde genügen. „Ohne Korn fällt der König“, sagt Imperias Stimme in Kaels Kopf.','The torch crackles. A single spark would be enough. “Without grain, the King falls,” says Imperia’s voice in Kael’s head.']],
 auBrennen:[['K','Für Dorte.','For Dorte.'],['Hungerkönigin','Nein. Nein! Das ist unser Winter! Kael, das ist unser WINTER!','No. No! That’s our winter! Kael, that’s our WINTER!'],
  ['','Die Fackel fliegt. Die Hungerkönigin wirft sich davor.','The torch flies. The Hunger Queen throws herself in front of it.']],
 auBrand:[['','Das Korn brennt langsam und dann alles auf einmal. Es riecht nach Brot. Die ganze Stadt riecht nach Brot.','The grain burns slowly, and then all at once. It smells of bread. The whole city smells of bread.'],
  ['Junge Till','Kael! KAEL! Da sind noch welche drin!','Kael! KAEL! There are still people in there!'],
  ['','Till steht im Tor, schwarz vor Ruß. Er ist Kael den ganzen Weg gefolgt. An jeder Hand hält er einen Schatten.','Till stands in the gateway, black with soot. He has followed Kael all the way. He is holding a shadow by each hand.'],
  ['K','Till! Lass sie los, das sind...','Till! Let go of them, those are...'],
  ['Junge Till','Die husten! Schatten husten nicht!','They’re coughing! Shadows don’t cough!'],
  ['','Kael trägt Till hinaus. Hinter {ihm|ihr} greift das Feuer auf die Dächer über. Eine Gasse, dann noch eine. Drei Laternen brennen, bis auch sie im Rauch verschwinden.','Kael carries Till outside. Behind {him|her}, the fire leaps to the rooftops. One lane, then another. Three lanterns go on burning until they, too, vanish in the smoke.']],
 auOeffnen:[['','Kael sieht auf die Schüsseln. Es sind viele. Eine für jedes Haus. {Er|Sie} drückt die Fackel im Wassereimer aus.','Kael looks at the bowls. There are many. One for every house. {He|She} puts the torch out in a bucket of water.'],
  ['K','Ich weiß nicht, was du bist. Aber wer stiehlt schon Korn und spült vorher das Geschirr?','I don’t know what you are. But who steals grain and washes the dishes first?'],
  ['Hungerkönigin','...Das ist der netteste Unsinn, den ich heute gehört habe. Hilf mir mit dem Tor.','...That’s the kindest nonsense I’ve heard all day. Help me with the gate.'],
  ['Junge Till','Ich auch! Ich helfe auch!','Me too! I’ll help too!'],
  ['','Till klettert hinter einem Kornberg hervor. Er ist Kael den ganzen Weg gefolgt. Gemeinsam ziehen sie das große Tor auf.','Till climbs out from behind a mountain of grain. He has followed Kael all the way. Together they haul the great gate open.'],
  ['Hauptmann Gernot','Im Namen des Königs! Das Tor bleibt zu!','In the name of the King! That gate stays closed!']],
 auOffenSieg:[['','Bis zum Morgen gehen Schatten ein und aus, mit Säcken, Schüsseln, Schürzen voller Korn. Keiner drängelt.','Until morning, shadows come and go with sacks, bowls, aprons full of grain. Nobody pushes.'],
  ['Hungerkönigin','Du hast nichts gegessen, oder? Hier. Den habe ich noch.','You haven’t eaten, have you? Here. I’ve got one left.'],
  ['','Kael nimmt den Apfel. {Seine|Ihre} Hand zittert. Es ist genau die Sorte, die {er|sie} immer nimmt.','Kael takes the apple. {His|Her} hand is shaking. It is exactly the kind {he|she} always picks.']],
 auImpBrand:[['Imperia','Man hat das Feuer bis Kessel gesehen. Wunderschön. Der König verhandelt schon über Brot.','They could see the fire as far as Kessel. Beautiful. The King is already bargaining for bread.'],
  ['Schwester Nyra','Die halbe Unterstadt ist abgebrannt. Till wacht jede Stunde auf und zählt Hände.','Half the lower town burned down. Till wakes every hour and counts hands.'],
  ['K','Da waren nur Schatten. ...Da waren nur Schatten.','There were only shadows. ...There were only shadows.'],
  ['','Nyra geht zur Wand und fängt an zu schreiben. Es dauert sehr lange.','Nyra walks to the wall and begins to write. It takes a very long time.']],
 auImpOffen:[['Imperia','Ich hatte Euch um ein Feuer gebeten.','I asked you for a fire.'],
  ['K','Der Speicher ist leer. Der König hat kein Korn mehr. Das wolltet Ihr doch.','The granary is empty. The King has no grain left. That’s what you wanted.'],
  ['Imperia','...Gewiss. Wie barmherzig von Euch. Achtet darauf, dass es nicht zur Gewohnheit wird.','...Of course. How merciful of you. Take care it does not become a habit.'],
  ['','Hinter ihr steht Nyra. Sie lächelt, zum ersten Mal, seit Kael sie kennt.','Behind her stands Nyra. She is smiling, for the first time since Kael has known her.']],

 // --- 6: Der Kornspeicher, Orden ---
 auTorZu:[['','Das große Tor des Kornspeichers. Drei Schlösser, darüber die Sonne des Königs. Kein Laut von drinnen.','The great gate of the granary. Three locks, and above them the King’s sun. Not a sound from inside.']],
 auTorNoch:[['','Hinter den Brücken brüllt und klirrt es noch. Erst müssen alle drei frei sein.','Beyond the bridges there is still shouting and clashing. All three have to be cleared first.']],
 auKornIn:[['','Berge aus Korn, golden im Fackellicht. Es reicht bis an die Balken. Davor stehen Schüsseln in langen Reihen, sorgfältig gefüllt.','Mountains of grain, golden in the torchlight. It reaches up to the beams. Before them stand long rows of bowls, carefully filled.'],
  ['K','Sie haben angefangen, es aufzuteilen. Wie eine Beute.','They’ve started dividing it up. Like loot.'],
  ['Brann','Eine Schüssel für jedes Haus. Schöne Beute.','One bowl for every house. Some loot.',rjHat('brann')]],
 auKoenigin:[['','Am Ende der Halle richtet sich etwas auf. Hoch, dürr, mit einer Krone aus Ähren. Vor der Brust trägt es eine saubere weiße Schürze mit einem gestickten Apfel.','At the end of the hall, something rises. Tall, gaunt, wearing a crown of wheat. Across its chest is a clean white apron with an embroidered apple.'],
  ['Nox','*legt den Kopf schief und wedelt mit dem Schwanz*','*tilts his head and wags his tail*',rjHat('wolf')],
  ['K','Sie trägt Dortes Schürze. Was hast du mit ihr gemacht, Dämon?','It’s wearing Dorte’s apron. What did you do to her, demon?'],
  ['Hungerkönigin','Kael. Ich bin es doch. Nimm dir einen Apfel.','Kael. It’s me. Have an apple.'],
  ['K','Sprich nicht mit ihrer Stimme!','Don’t you speak with her voice!'],
  ['Hungerkönigin','Es ist genug da. Sieh doch hin. Es ist genug für alle da!','There’s enough. Just look at it. There’s enough for everyone!']],
 auGefallen:[['','Die Hungerkönigin sinkt zwischen die Schüsseln. Sie versucht, keine umzustoßen.','The Hunger Queen sinks down among the bowls. She tries not to knock any over.'],
  ['Hungerkönigin','Du hast... zwei Jahre lang... die roten genommen. Immer die roten.','For two years... you always took... the red ones. Always the red ones.'],
  ['','Kael hebt {das Schwert|die Sense}. Das Siegel ist ganz heiß. Es will, dass {er|sie} sich beeilt.','Kael raises the {sword|scythe}. The seal is scorching. It wants {him|her} to hurry.']],
 auD1:[['K','Für Dorte.','For Dorte.'],['','Es geht schnell. Aus der Schürze rollt ein Apfel. Er ist rot.','It is over quickly. An apple rolls out of the apron. It is a red one.']],
 auD2:[['K','Der König wollte einen Namen. Er bekommt etwas Besseres.','The King wanted a name. He’s getting something better.'],['','Zwei Ritter führen den Schatten ab. Er geht aufrecht. An der Tür bittet er einen der beiden, die Schüsseln nicht umzustoßen.','Two knights lead the shadow away. It walks upright. At the door, it asks one of them to mind the bowls.']],
 auD3:[['K','Geh. Bevor ich darüber nachdenke.','Go. Before I think about it.'],['','Der Schatten sieht {ihn|sie} lange an. Dann bindet er sich die Schürze fester, nimmt zwei Schüsseln und verschwindet durch die Seitentür.','The shadow looks at {him|her} for a long time. Then it ties its apron tighter, picks up two bowls and slips out through the side door.'],
  ['K','Es wollte nicht kämpfen. Das Licht will keine Gegner, die nicht kämpfen wollen. ...Oder?','It didn’t want to fight. The Light doesn’t want enemies who don’t want to fight. ...Does it?']],
 auListe:[['','Wo die Hungerkönigin stand, liegt ein Zettel. Eine Lieferliste, in einer runden Handschrift.','A slip of paper lies where the Hunger Queen stood. A delivery list, in round handwriting.'],
  ['','„Trine 1. Kuno 5. Jule 2. Wendel und Grit 2. Alte Höhle unter der Klamm: 2 Säcke Hafer, jede Woche. Für die Kleinen.“','“Trine 1. Kuno 5. Jule 2. Wendel and Grit 2. Old cave below the gorge: 2 sacks of oats, every week. For the little ones.”'],
  ['K','Die alte Höhle. Sie hat die Brut gefüttert. Der Hunger hier und die Brut dort, das gehört zusammen.','The old cave. She was feeding the spawn. The hunger here and the spawn down there, it’s all connected.'],
  ['Brann','Hafer. Dämonen essen Hafer. Mit Honig, nehme ich an.','Oats. Demons eat oats. With honey, I suppose.',rjHat('brann')],
  ['Cassian','Zwei Säcke. Das reicht nicht für ein Heer, Kael. Das reicht für... drei. Vielleicht vier.','Two sacks. That won’t feed an army, Kael. That will feed... three. Maybe four.',rjHat('cassian')],
  ['K','Morgen gehe ich in diese Höhle. Und dann ist es zu Ende.','Tomorrow I’m going to that cave. And then it ends.']],
 auKornWahl:[['','Draußen warten die Ritter des Königs auf ein Zeichen. Und das Korn liegt da, genug für fünf Winter.','Outside, the King’s knights are waiting for a sign. And there lies the grain, enough for five winters.']],
 auKorn1:[['K','Schließt das Tor. Das Korn gehört dem König.','Close the gate. The grain belongs to the King.'],['','Die Ritter kippen die Schüsseln zurück auf den Haufen. Es dauert eine Weile. Es sind sehr viele Schüsseln.','The knights tip the bowls back onto the pile. It takes a while. There are a great many bowls.']],
 auKorn2:[['K','Macht die Tore auf. Beide Flügel. Und wer fragt, dem sagt, {ein Ritter|eine Ritterin} hat es befohlen.','Open the gates. Both of them. And if anyone asks, tell them a knight gave the order.'],['','Zuerst kommt niemand. Dann kommt die ganze Oberstadt mit Eimern und Schürzen, und bis zum Morgen riecht Aurenhall nach Brot.','At first nobody comes. Then the whole upper town comes with buckets and aprons, and by morning Aurenhall smells of bread.'],['','Aus der Unterstadt kommt keiner.','Nobody comes from the lower town.']],

 // --- 7: Der Morgen danach ---
 auMorgen:[['','Alle Glocken der Stadt läuten. Auf dem Domplatz stehen lange Tische, und jemand hat Blumen auf die Pflastersteine gestreut, dort, wo die Leiter lag.','Every bell in the city is ringing. Long tables stand in the cathedral square, and someone has scattered flowers on the cobbles, right where the ladder was lying.'],
  ['Siedlerin','Da ist {er|sie}! Kael hat uns vor den Schatten gerettet!','There {he|she} is! Kael saved us from the shadows!'],
  ['König Severus','Volk von Aurenhall! Die Unterstadt ist rein. Es gibt keinen Hunger mehr in meiner Stadt!','People of Aurenhall! The lower town is clean. There is no more hunger in my city!'],
  ['Serana','Stimmt sogar. Es ist ja keiner mehr da, der welchen hätte.','That’s true, actually. There’s no one left to have any.',rjHat('serana')]],
 auMorgen1:[['König Severus','Ihr habt mein Korn bewahrt, {Ritter|Ritterin}. Tragt das. Es ist aus echtem Gold.','You preserved my grain, {sir knight|my lady}. Wear this. It is real gold.']],
 auMorgen2:[['König Severus','Ihr habt mein Korn verschenkt. Das Volk jubelt Euch zu. Also muss ich es auch. Tragt das, und lächelt.','You gave away my grain. The people are cheering for you. And so I must, too. Wear this. And smile.']],
 auMorgenD2:[['','Zwischen zwei Rittern steht der Schatten mit der Schürze in Ketten. Die Leute werfen mit Äpfeln. Er fängt einen auf und wischt ihn ab.','The shadow in the apron stands in chains between two knights. People are throwing apples. It catches one and wipes it clean.']],
 auMorgenA:[['Aurelian','Du hast nicht geschlafen, Kael.','You haven’t slept, Kael.'],['K','Habt Ihr sie gefunden? Dorte? Irgendjemanden?','Did you find them? Dorte? Anyone?'],['Aurelian','...Nein. Niemanden. Iss etwas.','...No. No one. Eat something.']],
 auStand:[['','An der gewohnten Ecke steht Dortes Stand. Leer, bis auf ein paar Äpfel. Niemand hat sich getraut, einen zu nehmen.','Dorte’s stall stands on its usual corner. Empty, but for a few apples. Nobody has dared to take one.'],
  ['K','Zwei Jahre lang. Und ich habe nicht einen einzigen bezahlt.','Two years. And I never paid for a single one.'],
  ['','Kael legt eine Münze auf das Brett. Dann noch eine. Dann den ganzen Beutel. Es wird nicht besser davon.','Kael lays a coin on the board. Then another. Then the whole purse. It doesn’t help.'],
  ['K','Die Höhle. Dort sitzt die Brut, die sie gefüttert haben. Ich beende das. Für Dorte.','The cave. That’s where the spawn is, the ones they were feeding. I’ll end this. For Dorte.']],
 auStand2:[['','Dortes Stand. Ein paar Äpfel, eine Münze. Es nimmt immer noch keiner einen.','Dorte’s stall. A few apples, a coin. Still nobody takes one.']],
 auStand3:[['','Dortes Stand. Ohne das Siegel sieht Kael, was mit Kreide auf dem Brett steht: „Kael schuldet 214 Äpfel. Eilt nicht.“','Dorte’s stall. Without the seal, Kael can see what is written on the board in chalk: “Kael owes 214 apples. No rush.”']],

 // --- Danach ---
 auNeue:[['Siedlerin','Wir sind gestern eingezogen. Das Haus war einfach frei. Es standen sogar noch Teller auf dem Tisch. Fünf Stück.','We moved in yesterday. The house was just empty. There were even plates still on the table. Five of them.']],
 auNeueD:[['Siedlerin','Hier wollte ich einziehen. Jetzt suche ich nach Nägeln. Die halten das Feuer aus.','I was going to move in here. Now I’m looking for nails. They survive the fire.']],
 auPosten1:[['Wache','Der Speicher ist voll und verschlossen. Zwei Posten, Tag und Nacht. Gegen wen, weiß ich auch nicht. Hier wohnt ja keiner mehr.','The granary is full and locked. Two guards, day and night. Against whom, I couldn’t tell you. Nobody lives here anymore.']],
 auPosten2:[['Wache','Ich bewache einen leeren Speicher. Es ist die ruhigste Stelle, die ich je hatte. Mir ist nicht wohl dabei.','I’m guarding an empty granary. It’s the quietest post I’ve ever had. I don’t feel good about it.']],
 auPosten3:[['Wache','Passt auf, wo Ihr hintretet. Die Balken sind noch heiß.','Watch your step. The beams are still hot.']],
 auPlatte:[['','Zwei Namen, mit Kreide auf die Brücke geschrieben: Wendel und Grit. Jemand zieht sie jede Nacht nach.','Two names, written on the bridge in chalk: Wendel and Grit. Every night, someone goes over the lines again.']],

 // --- Kathedrale ---
 auHilfe:[['','Aus dem Kreuzgang kommen Leute mit Gabeln und Stöcken. Vorn geht ein großer Mann mit einem Teller unter dem Arm.','People with pitchforks and sticks come out of the cloister. At their head walks a tall man with a plate under his arm.'],
  ['Hafenarbeiter Kuno','Ihr habt damals einen Schritt zurück gemacht. An der Barrikade. Wir haben es nicht vergessen.','You took a step back that night. At the barricade. We haven’t forgotten.'],
  ['K','Kuno. Du siehst... genauso aus wie vorher.','Kuno. You look... exactly the way you did before.',()=>!S.seal],
  ['Hafenarbeiter Kuno','Ich habe auch die ganze Zeit so ausgesehen.','I looked like this the whole time.',()=>!S.seal]],
 auHilfeK:[['','Aus dem Kreuzgang kommen Leute mit Gabeln und Stöcken. Kael kennt jeden von ihnen. {Er|Sie} hat ihnen einmal ein Tor aufgehalten.','People with pitchforks and sticks come out of the cloister. Kael knows every one of them. {He|She} once held a gate open for them.']]
});
Object.assign(PORT,{'Bote des Königs':'koenigsritter'});

/* ---------- Beginn ---------- */
async function auTitel(){
  await kapKarte(gT(`Kapitel 4 von ${KAP_N}`),gT('Das Brot von Aurenhall'),4);
}
async function auBeginn(w,n){
  const f=S.flags,vor=riss();delete f.auWarte;
  f.auW=w;await auTitel();auSet(n);await fadeTo(0,500);await rissZurueck(vor);save();
}
// Neues Spiel+: Wer die Geschichte kennt, darf sie überspringen
async function auUeber(){
  if(!(S.ng>0)||S.flags.auWarte||S.auR)return false;
  if(await ask('Neues Spiel+: Das Kapitel „Das Brot von Aurenhall“ spielen?',['Spielen','Überspringen'])!==1)return false;
  S.flags.auSkip=1;save();await Nar('Du kannst das Kapitel später im Menü unter „Erinnerungen“ spielen.');return true;
}
async function auRuf(){
  const f=S.flags;
  if(await auUeber())return;
  if(!f.auWarte)await sz('auBote');
  const r=await ask('Dem Ruf des Königs folgen? Ab hier steht fest, auf welcher Seite Kael bleibt. Alter Kreis und Letzte Dämmerung nehmen {ihn|sie} dann nicht mehr auf.',['Dem Boten folgen','Vorher noch etwas erledigen']);
  if(r!==0){if(!f.auWarte){f.auWarte=1;await sz('auWarten');save()}return}
  await auBeginn('o',1);
}
{const alt=onStep;onStep=async function(){
  if(auFrei()&&mode==='walk'&&OUTDOOR.has(S.map)&&S.map!=='rastplatz'&&!S.flags.auWarte&&auFaellig()==='o'&&!MAPS[S.map].exits.some(e=>e.x===S.x&&e.y===S.y))return auRuf();
  return alt();
}}
{const alt=klammDeny;klammDeny=async function(){
  if(auAktiv()){await sz('auNochZu');await stepBack();return true}
  if(auFaellig()==='o'){if(S.flags.auWarte)await sz('auSperre');await auRuf();if(!S.flags.auSkip){await stepBack();return true}}
  return alt();
}}
{const alt=bundWahl;bundWahl=async function(fac,wer,hier){
  if(auFest()&&bund()!==fac){if(hier)await sz('auFest');return}
  if(auFest()&&fac!=='orden'){if(hier)await sz('auFest');return}
  return alt(fac,wer,hier)}}
{const alt=ordenWahl;ordenWahl=async function(){if(auFest())return;return alt()}}
// Der Bericht am Ende, dann geht die eigene Geschichte von Kreis und Dämmerung weiter
{const alt=hsRitualKreis;hsRitualKreis=async function(){
  if(auFrei()&&auFaellig()==='k'&&!await auUeber()){await sz('auHedda');return auBeginn('k',2)}
  if(auAktiv()){if(auN()<7)return sz('auHedNoch');
    const f=S.flags;await sz('auHedEnde');await sz(f.auDorte===2?'auHedEnde2':'auHedEnde3');await sz(f.auKorn===2?'auHedKorn':'auHedKorn1');await gainGear('brotbeutel','Erhalten');
    if(await auSchluss())return;await sz('auHedSteine')}
  return alt();
}}
{const alt=hsImperia;hsImperia=async function(){
  if(auFrei()&&auFaellig()==='d'&&!await auUeber()){await sz('auImperia');return auBeginn('d',2)}
  if(auAktiv()&&auD()){if(auN()<7)return sz('auImpNoch');
    const f=S.flags;await sz(f.auKorn===3?'auImpBrand':'auImpOffen');await gainGear(f.auKorn===3?'aschering':'brotbeutel','Erhalten');
    if(await auSchluss())return}
  return alt();
}}
// Fertig. Liefert true, wenn das Kapitel nur nachgespielt wurde (dann ist der alte Stand wieder da)
async function auSchluss(){
  S.flags.auEnde=1;save();
  if(S.auR){await auZurueck(true);return true}
  return false;
}

/* ---------- 1: Audienz ---------- */
{const alt=talkSeverusThron;talkSeverusThron=async function(){
  if(!auAktiv()||!auO())return alt();
  if(auN()!==1)return say('König Severus','Ihr steht noch hier, und mein Korn verschwindet weiter.');
  if(!S.flags.severus2)await alt();
  await sz('auAudienz');toast(gT('Erhalten: Vier Laibe Brot'));auSet(2);
}}

/* ---------- 2: Ein Tag in der Unterstadt ---------- */
const AU_BROT=['auB1','auB2','auB3','auB4'],AU_LAMPE=['auL1','auL2','auL3'];
const auZahl=l=>l.filter(k=>S.flags[k]).length;
const auTagFertig=()=>auZahl(AU_BROT)===4&&auZahl(AU_LAMPE)===3;
async function auGib(k,a,b){
  const f=S.flags;if(f[k])return sz(b);
  if(!f.auDo)return Nar('Kael kennt hier noch niemanden. Erst einmal Dorte fragen, die Marktfrau.');
  await sz(a);f[k]=1;sfx('ok');toast(`${gT('Brot verteilt')}: ${auZahl(AU_BROT)}/4`);
  if(auZahl(AU_BROT)===4){await sz('auSatt');await addRiss('aubrot')}
  save();
}
async function auWendelTalk(){
  if(!S.flags.auB4)return auGib('auB4','auWendel','auWendel2');
  return sz(auZahl(AU_LAMPE)===3?'auWendel3':'auWendel2');
}
async function auLampeAn(k){
  const f=S.flags;if(f[k])return Nar('Die Laterne brennt ruhig.');
  if(!auTag()||!f.auB4)return Nar('Eine kalte Straßenlaterne. Der Docht ist noch gut.');
  await sz('auLampe');f[k]=1;sfx('ok');toast(`${gT('Laternen angezündet')}: ${auZahl(AU_LAMPE)}/3`);save();
}
async function auDorteTalk(){
  const f=S.flags;
  if(!f.auDo){f.auDo=1;await sz('auDorte');return save()}
  if(auN()===3)return sz('auHannes2');
  if(!auTagFertig())return sz('auDorte2');
  return f.auAb===1?ulDorteAbend():ulAbendBeginn();// Suppenabend und Nacht bei Dorte: js/suppenabend.js
}

/* ---------- 3: Der Keller ---------- */
const AU_NEST=[['auN1',2,2],['auN2',10,2],['auN3',20,13]];
async function auLuke(){
  if(!auAktiv()||auN()<3)return Nar('Eine schwere Kellerluke mit einem neuen Schloss.');
  if(auN()>3)return Nar('Die Luke ist offen. Von unten zieht es kalt herauf.');
  if(await ask('Eine Kellerluke. Kalte Luft und der Geruch von Korn.',['Hinabsteigen','Noch nicht'])===0)await go('kornkeller',2,14);
}
async function auGitterTalk(){
  if(auZahl(AU_NEST.map(n=>n[0]))<3)return sz('auGitter');
  S.flags.auGa=1;sfx('hit');await sz('auGitterAuf');save();
}
async function auRattenkoenig(){
  await sz('auRatte');
  if(await battle(['rattenkoenig'],{boss:1,noFlee:1,intro:'Der Rattenkönig erhebt sich von seinem Kornberg!'})!=='win')return;
  S.flags.auR1=1;await sz('auRatteTot');save();
}
async function auPult(){
  if(!S.flags.auR1)return sz('auBuch0');
  if(auN()>3)return Nar('Das Pult ist leer. Dorte hat das Kornbuch mitgenommen.');
  await sz('auBuch');auSet(4);
}

/* ---------- 4: Der Bann ---------- */
async function auPlatzSzene(){
  const f=S.flags;if(f.auBan)return;
  await sz('auPlatz');
  sfx('hit');buzzL();GL=now+2400;await fadeTo(1,90);f.auBan=1;await sleep(500);await fadeTo(0,700);
  await sz('auBann');await addRiss('aubann');
  await sz(auK()?'auBefehlK':auD()?'auBefehlD':'auBefehl');
  auSet(5);
}

/* ---------- 5: Die Nacht der Fackeln ---------- */
// Drei Übergänge: Barrikaden (Orden) oder Ritter des Königs (Kreis, Dämmerung)
const AU_BR=[['auX1',3],['auX2',14],['auX3',26]];
const auBruecken=()=>auZahl(AU_BR.map(b=>b[0]));
async function auBarrikade(k){
  const f=S.flags,n=auBruecken();
  if(auO()){
    if(n===0){await sz('auBar1');
      const r=await ask('Die Schatten warten. Was tut Kael?',['Angreifen','Sie gehen lassen']);
      if(r===1){f.auLos=1;await sz('auBarLos')}
      else{await sz('auBarKampf');if(await battle(ulHat(2)()?['hungerschatten','fackelgeist']:['hungerschatten','fackelgeist','hungerschatten'],{noFlee:1,intro:'Die Schatten verteidigen ihre Barrikade!'})!=='win')return;await sz('auBarWeg')}}
    else if(n===1){await sz('auBar2');if(await battle(ulHat(3)()?['hungerschatten','fackelgeist']:['fackelgeist','hungerschatten','fackelgeist'],{noFlee:1,intro:'Fackelteufel springen von der Barrikade!'})!=='win')return;await sz('auBar2Weg')}
    else{await sz('auPaar');if(await battle(['schattenpaar'],{boss:1,noFlee:1,intro:'Der Schatten mit zwei Köpfen versperrt die Brücke!'})!=='win')return;
      await sz('auPaarTot');f[k]=1;await addRiss('auduett');await sz('auPaarNach');return auSet(6)}
  }else{
    const w=(auK()?'auBrK':'auBrD')+(n+1);await sz(w);
    if(await battle([['ritter','ritter'],['ritter','inquis'],['kritter','ritter']][n],{noFlee:1,intro:'Die Ritter des Königs ziehen ihre Schwerter!'})!=='win')return;
    await sz(w+'w');
    if(n===2){f[k]=1;return auD()?auSet(6):save()}
  }
  f[k]=1;toast(`${gT(auO()?'Barrikaden geräumt':'Brücken frei')}: ${auBruecken()}/3`);save();
}
async function auMauerloch(){
  const f=S.flags;if(f.auTarek)return sz('auLoch');
  if(!tarekHilft()){f.auTarek=3;await sz('auSeite');return save()}
  await sz('auTarek');
  if(await ask('Was tut Kael?',['Wegsehen','Die Wachen rufen'])===1){f.auTarek=2;await sz('auTarekRuf');addRuf('ruf_orden',1)}
  else{f.auTarek=1;f.tarekG=(f.tarekG||0)+1;await sz('auTarekWeg');S.items.aether=(S.items.aether||0)+2;await Nar('Erhalten: Äther ×2')}
  save();
}
// Kreis: das Südtor
async function auSuedtor(){
  const f=S.flags;
  if(!auAktiv()||!auK()||auN()!==5)return Nar('Das Südtor ist geschlossen. Dahinter liegen nur Felder.');
  if(auBruecken()<3)return sz('auFalle0');
  await sz('auFalle');await addRiss('aufalle');await sz('auFalle2');
  if(await battle(['torhauptmann'],{boss:1,noFlee:1,music:'orden',intro:'Hauptmann Gernot hält das Südtor!'})!=='win')return;
  await sz('auFalleSieg');
  f.auKorn=await ask('Was sollen sie mitnehmen?',['Den Speicher öffnen und jeden tragen lassen','Sofort gehen, das Korn bleibt'])===1?1:2;
  await sz('auDorteK');
  f.auDorte=await ask('Das Fallgitter sinkt wieder.',['Dorte hinausschicken und selbst halten','Dorte das Tor halten lassen'])===1?2:3;
  await sz(f.auDorte===3?'auDorteK3':'auDorteK2');
  addRuf('ruf_kreis',1);
  f.auLos=1;f.au=7;healAll();await go('stadt',13,14);save();
}

/* ---------- 6: Der Kornspeicher ---------- */
async function auTor(){
  const f=S.flags;
  if(auAktiv()){
    if(auN()<5)return sz('auTorZu');
    if(auN()===5)return auK()?Nar('Erst die Leute, dann das Korn.'):sz('auTorNoch');
    if(auN()===6)return go('korn',10,16);
  }
  if(f.auEnde&&f.auKorn!==3)return go('korn',10,16);
  return f.auKorn===3?Nar('Verkohlte Balken. Vom Tor stehen nur noch die Angeln.'):sz('auTorZu');
}
async function auSpeicherBoss(){
  const f=S.flags;
  if(auD())return auSpeicherD();
  await sz('auKoenigin');
  if(await battle(['hungerkoenigin'],{boss:1,noFlee:1,intro:'Die Hungerkönigin breitet die Arme über dem Korn aus!'})!=='win')return;
  await sz('auGefallen');await addRiss('auschuerze');
  const r=await ask('Was geschieht mit der Hungerkönigin?',['Sie töten','Sie dem König übergeben','Sie gehen lassen']);
  f.auDorte=r===1?2:r===2?3:1;await sz('auD'+f.auDorte);
  if(f.auDorte!==2)addRuf(f.auDorte===3?'ruf_kreis':'ruf_orden',1);
  f.auKoenig=1;await sz('auListe');await sz('auKornWahl');
  f.auKorn=await ask('Was geschieht mit dem Korn?',['Dem König lassen','Die Tore öffnen und es verteilen'])===1?2:1;
  await sz('auKorn'+f.auKorn);
  await fadeTo(1,900);await sleep(500);f.au=7;healAll();await go('stadt',13,14);save();
}
async function auSpeicherD(){
  const f=S.flags;await sz('auKornD');
  const r=await ask('Kael hält die Fackel über das Korn.',['Den Speicher anzünden','Die Tore öffnen']);
  if(r===0){
    await sz('auBrennen');
    if(await battle(['hungerkoenigin'],{boss:1,noFlee:1,intro:'Die Hungerkönigin wirft sich vor das Korn!'})!=='win')return;
    f.auKorn=3;f.auDorte=1;await sz('auBrand');await addRiss('auasche');addRuf('kontakt_daemmerung',1);
  }else{
    await sz('auOeffnen');
    if(await battle(['torhauptmann'],{boss:1,noFlee:1,music:'orden',intro:'Hauptmann Gernot stürmt den Speicher!'})!=='win')return;
    f.auKorn=2;f.auDorte=3;await sz('auOffenSieg');await addRiss('auschuerze');addRuf('ruf_kreis',1);
  }
  f.auKoenig=1;await fadeTo(1,900);await sleep(500);f.au=7;healAll();await go('stadt',13,14);save();
}

/* ---------- 7: Der Morgen danach (Orden) ---------- */
async function auFest_(){
  const f=S.flags;if(f.auFeier)return say('König Severus','Esst, Kael. Man sieht Euch zu.');
  await sz('auMorgen');if(f.auDorte===2)await sz('auMorgenD2');
  await sz(f.auKorn===2?'auMorgen2':'auMorgen1');await gainGear('goldaehre','Erhalten');
  await sz('auMorgenA');f.auFeier=1;save();
}
async function auStandTalk(){
  if(auAktiv()&&auO()&&S.flags.auFeier){await sz(S.seal?'auStand':'auStand3');if(S.seal)S.gold=Math.max(0,S.gold-20);await auSchluss();return}
  if(!S.seal&&!auAktiv())return sz('auStand3');
  if(!auO())return Nar('Dortes Stand. Auf dem Brett liegt ein Zettel: „Bin bald zurück.“');
  if(auAktiv())return Nar('Dortes Stand ist leer. Vom Domplatz her ruft jemand Kaels Namen.');
  return sz('auStand2');
}

/* ---------- Figuren und Dinge ---------- */
// Dorte steht an ihrem Stand, bis das Kapitel sie braucht. Danach bleibt er leer.
const auDorteWeg=()=>auAktiv()&&auN()>=2||!!S.flags.auEnde;
{const alt=ents;ents=function(){let a=alt();
  if(!auFrei())return a;const m=S.map,f=S.flags,n=auN(),an=auAktiv(),sh=!!S.seal&&!!f.auBan;
  if(m==='stadt'){
    if(auDorteWeg())a=a.filter(e=>e.id!=='markt');
    if(f.auWarte&&auFaellig()==='o')a.push({id:'aubote',x:11,y:7,look:'koenigsritter',talk:auRuf});
    if(f.auEnde||an&&n===7)a.push({id:'austand',x:19,y:9,prop:'apfelstand',talk:auStandTalk});
    if(an&&n===4){
      a=a.filter(e=>!['bischof','s1','skind','s2'].includes(e.id));const t=auPlatzSzene;
      a.push({id:'auSev',x:12,y:6,look:'severus',talk:t},{id:'auAur',x:14,y:6,look:'aurel',talk:t},{id:'auW1',x:11,y:6,look:'koenigsritter',talk:t},{id:'auW2',x:16,y:6,look:'koenigsritter',talk:t});
      // Dorte ist nach dem Bann die Hohe mit der Krone; Wendel und Grit stehen dicht beieinander
      for(const[id,x,y,look]of[['auDor',13,8,sh?'hungerkoenigin':'haendlerin'],['auKun',12,9,'taglohn'],['auJul',14,9,'waeschfrau'],['auTri',11,9,'trine'],['auWen',15,9,'wendel'],['auGri',16,9,'grit'],['auM1',10,8,'taglohn'],['auM2',17,8,'waeschfrau'],['auM3',12,10,'baeuerin'],['auM4',15,10,'bauer']])
        a.push({id,x,y,look,shadow:sh,talk:t});
    }
    if(an&&n===7&&auO()){
      a=a.filter(e=>!['bischof'].includes(e.id));
      a.push({id:'auSev',x:13,y:6,look:'severus',talk:auFest_},{id:'auAur',x:14,y:6,look:'aurel',talk:async()=>f.auFeier?sz('auMorgenA'):auFest_()});
      if(f.auDorte===2)a.push({id:'auDor',x:11,y:6,look:'haendlerin',shadow:!!S.seal,talk:()=>Nar('Der Schatten hebt den Kopf. An seiner Schürze klebt ein Apfelkern.')});
      for(const[x,y]of[[10,9],[16,9],[10,11],[16,11]])a.push({id:'auT'+x+y,x,y,prop:'tischfest',b:1,talk:()=>Nar('Brot, Braten, Äpfel. Die Leute essen, als hätten sie es eilig.')});
      for(const[x,y,look]of[[9,9,'siedler'],[17,11,'siedlerin'],[9,11,'buerger'],[17,10,'kind']])a.push({id:'auG'+x+y,x,y,look:LK[look]?look:'siedler',talk:()=>say(look==='siedlerin'?'Siedlerin':look==='kind'?'Junge':'Siedler','Auf Kael! Auf {den Retter|die Retterin} von Aurenhall!')})}
  }
  if(m==='unterstadt'){
    const lampe=(k,x,y)=>a.push({id:k,x,y,prop:'gasslaterne',an:!!f[k]||f.auEnde&&f.auKorn!==3,talk:()=>auLampeAn(k)});
    lampe('auL1',24,5);lampe('auL2',5,5);lampe('auL3',12,13);
    a.push({id:'auluke',x:11,y:17,prop:'kellerluke',offen:n===3||f.auEnde,talk:auLuke},{id:'auluke2',x:12,y:17,spot:1,talk:auLuke});
    a.push({id:'autor',x:20,y:18,prop:f.auKorn===3?'asche':'speichertor',offen:n===6||!!f.auEnde&&f.auKorn===2,talk:auTor});
    a.push({id:'ausued',x:8,y:21,prop:'suedtor',talk:auSuedtor});
    if(auTag()){
      const t=(id,x,y,look,talk)=>a.push({id,x,y,look,talk});
      if(!(n===3&&f.auKe))t('audorte',16,9,'haendlerin',auDorteTalk),t('aukuno',10,9,'taglohn',()=>auGib('auB2','auKuno','auKuno2'));
      t('autrine',4,4,'trine',()=>auGib('auB1','auTrine','auTrine2'));t('aujule',20,9,'waeschfrau',()=>auGib('auB3','auJule','auJule2'));
      t('auwendel',8,17,'wendel',auWendelTalk);t('augrit',5,17,'grit',auWendelTalk);
      a.push({id:'auschuhe',x:24,y:9,prop:'schuhe',talk:async()=>{const v=f.auSchuh;f.auSchuh=1;await sz(v?'auSchuhe2':'auSchuhe')}},{id:'auwasch',x:17,y:5,prop:'waesche',b:3,talk:()=>Nar('Hemden der Palastwache. Jedes ist sauberer als die Wache selbst.')},{id:'aukar',x:7,y:5,prop:'karren',b:2,talk:()=>Nar('Ein leerer Handkarren. In den Ritzen stecken drei Körner. Jemand hat sie gezählt.')});
    }
    if(auNacht()){
      AU_BR.forEach(([k,x])=>{const y=10,t=()=>auBarrikade(k);if(f[k]){if(auO())a.push({id:k+'r',x:x-1,y,prop:'barrikadeaus',flach:1,talk:()=>Nar('Zersplittertes Holz.')});return}
        if(auO()){a.push({id:k,x:x-1,y,prop:'barrikade',b:3,talk:t},{id:k+'a',x,y,spot:1,talk:t},{id:k+'b',x:x+1,y,spot:1,talk:t});
          // Beim letzten Übergang wartet der Schatten mit zwei Köpfen
          if(auBruecken()===2)a.push({id:'aupaar',x,y:11,look:'schattenpaar',shadow:!!S.seal,talk:t});else a.push({id:k+'s',x,y:11,look:'taglohn',shadow:!!S.seal,talk:t})}
        else a.push({id:k,x,y,look:'koenigsritter',talk:t},{id:k+'w',x,y:11,look:'ritter',talk:t})});
      for(const[x,y]of[[7,9],[22,9],[11,4],[18,19],[9,14]])a.push({id:'aufeu'+x,x,y,fire:1,talk:()=>Nar(auO()?'Ein brennendes Fass. Darin liegt ein halber Stuhl.':'Ein Wachfeuer. Die Ritter haben Türen verheizt.')});
      if(auO())a.push({id:'auloch',x:1,y:17,prop:'mauerloch',talk:auMauerloch});
      if(!auO())for(const[i,x,y,look]of[[0,5,9,'trine'],[1,19,4,'waeschfrau'],[2,5,17,'grit'],[3,8,17,'wendel']])a.push({id:'aufl'+i,x,y,look,shadow:!!S.seal,talk:()=>Nar(auK()?'Der Schatten weicht nicht zurück. Er wartet, was Kael tut.':'Der Schatten drückt sich an die Wand und zittert.')});
    }
    if(f.auEnde){
      if(f.auKorn===3){for(const[x,y]of[[18,19],[23,19],[16,19],[5,9],[20,9],[8,17],[16,5]])a.push({id:'auas'+x+y,x,y,prop:'asche',talk:()=>Nar('Asche. Sie riecht noch immer nach Brot.')})}
      a.push({id:'auneu',x:8,y:9,look:'siedlerin',talk:()=>sz(f.auKorn===3?'auNeueD':'auNeue')},{id:'auwache',x:19,y:19,look:'wache',talk:()=>sz('auPosten'+(f.auKorn||1))});
      if(auO())a.push({id:'auplatte',x:13,y:10,prop:'laternefuss',talk:()=>sz('auPlatte')});
    }
  }
  if(m==='kornkeller'){
    if(n===3||!an){
      for(const[k,x,y]of AU_NEST)a.push(f[k]?{id:k,x,y,prop:'rattennest',leer:1,talk:()=>sz('auNestLeer')}:{id:k,x,y,prop:'rattennest',foe:['kellerratte','kellerratte','kellerratte'],flag:k,talk:()=>sz('auNest')});
      if(!f.auGa)a.push({id:'augitter',x:17,y:7,prop:'gitterrost',talk:auGitterTalk});
      if(!f.auR1)a.push({id:'auratte',x:17,y:3,look:'rattenkoenig',talk:auRattenkoenig});
    }
    a.push({id:'aupult',x:7,y:1,prop:'schreibtisch',b:2,talk:auPult},{id:'aupult2',x:8,y:1,spot:1,talk:auPult});
    if(an&&n===3){const r=f.auR1;a.push({id:'audorte',x:r?9:3,y:r?2:12,look:'haendlerin',talk:()=>r?Nar('Dorte steht vor dem Pult und liest. Ihre Lippen bewegen sich mit.'):sz('auKellerD')},{id:'aukuno',x:r?10:4,y:r?3:13,look:'taglohn',talk:()=>say('Hafenarbeiter Kuno','Ich zähle nicht mit. Wenn ich mitzähle, werde ich wütend.')})}
    for(const[x,y]of[[4,1],[8,6],[12,11],[21,9]])a.push({id:'ausack'+x,x,y,prop:'kornsack',talk:()=>Nar('Volle Säcke mit der Sonne des Königs. Einer ist zwei Jahre alt.')});
    if(!f.auKt)a.push({id:'auKt',x:1,y:9,chest:1,talk:()=>chest('auKt','trank',3)});
  }
  if(m==='korn'){
    if(an&&n===6&&!f.auKoenig){const sh2=!!S.seal;
      a.push({id:'aukoenigin',x:11,y:3,look:'hungerkoenigin',shadow:sh2,talk:auSpeicherBoss});
      if(!f.auKW)for(const x of[10,11])a.push({id:'aukw'+x,x,y:6,look:x===10?'taglohn':'waeschfrau',shadow:sh2,foe:auO()?['hungerschatten','fackelgeist']:['kritter'],flag:'auKW',...(auO()?{}:{look:'koenigsritter',shadow:false})});
    }
    if(f.auKorn!==1||n===6)for(let i=0;i<8;i++)a.push({id:'aus'+i,x:5+i+(i>3?3:0),y:4+(i%2),prop:'schuessel',flach:1,voll:f.auKorn!==1,talk:()=>Nar('Eine Schüssel Korn. Auf dem Rand steht mit Kreide ein Name.')});
    for(const[x,y]of[[1,5],[20,5],[1,10],[20,10]])a.push({id:'ausa'+x+y,x,y,prop:'kornsack',talk:()=>Nar('Volle Säcke mit der Sonne des Königs. Einer ist zwei Jahre alt.')});
  }
  return a;
}}
Object.assign(ORT_BILD,{
  schuessel(R,x,y,e){R(x+3,y+8,11,6,'#1a1020');R(x+4,y+9,9,4,'#a87c50');R(x+4,y+9,9,1,'#d8ac78');if(e.voll!==false){R(x+5,y+7,7,3,'#e4b84a');R(x+6,y+6,4,1,'#ffe898')}},
  tischfest(R,x,y){R(x-2,y+2,20,13,'#1a1020');R(x-1,y+1,18,8,'#f0e8dc');R(x-1,y+1,18,1,'#ffffff');R(x-1,y+8,18,2,'#c8bca8');R(x+1,y+10,3,5,'#7a5434');R(x+12,y+10,3,5,'#7a5434');R(x+1,y+2,6,4,'#c89048');R(x+1,y+2,6,1,'#e8b870');R(x+10,y+3,3,3,'#d84c3c');R(x+13,y+4,3,3,'#c03830');R(x+8,y+1,1,4,'#e0a92c')},
  laternefuss(R,x,y){const u=Math.floor(now/170)%2;hsSchein(x+8,y+9,12,'#ffc850',.14);R(x+5,y+6,7,9,'#1a1020');R(x+6,y+7,5,7,'#ffc850');R(x+7,y+9-u,3,4+u,'#fff0b0');R(x+6,y+4,5,2,'#6a6c7c');R(x+1,y+14,14,1,'#e8e4dc')}
});
{const alt=onEnter;onEnter=async function(){
  const f=S.flags;
  if(auAktiv()){
    if(S.map==='unterstadt'&&auN()===2&&!f.auDa){f.auDa=1;await sz('auAnkunft');save()}
    if(S.map==='unterstadt'&&auN()===5&&!f.auNa){f.auNa=1;await sz(auK()?'auNachtK':auD()?'auNachtD':'auNachtO');save()}
    if(S.map==='kornkeller'&&!f.auKe){f.auKe=1;await sz('auKeller');save()}
    if(S.map==='korn'&&auN()===6&&auO()&&!f.auKo){f.auKo=1;await sz('auKornIn');save()}
  }
  return alt();
}}

// Während des Kapitels beginnt am Lagerfeuer kein eigenes Kapitel der Gefährten
{const alt=gkBereit;gkBereit=function(){return auAktiv()?null:alt()}}

/* ---------- Ziele ---------- */
function auZiel(){
  const f=S.flags,n=auN(),us=(id,t)=>({map:'unterstadt',id,t}),st=(id,t)=>({map:'stadt',id,t});
  if(auFrei()&&f.auWarte&&auFaellig()==='o')return st('aubote','Ziel: Der Bote des Königs wartet auf dem Platz in Aurenhall');
  if(!auAktiv())return null;
  if(n===1)return{map:'thron',id:'severus',t:'Ziel: Zu König Severus in den Palast von Aurenhall'};
  if(n===2){
    if(!f.auDo)return us('audorte','Ziel: In die Unterstadt, durch das Tor im Süden von Aurenhall');
    const h=[['auB1','autrine'],['auB2','aukuno'],['auB3','aujule'],['auB4','auwendel']].find(x=>!f[x[0]]);if(h)return us(h[1],'Ziel: Das Brot an die vier Häuser verteilen');
    const l=AU_LAMPE.find(k=>!f[k]);if(l)return us(l,'Ziel: Die drei Laternen für Wendel anzünden');
    return us('audorte',f.auAb===1?'Ziel: Bleib beim Suppenabend. Wenn du müde bist, sprich mit Dorte':'Ziel: Mit Dorte in der Unterstadt sprechen')}
  if(n===3){
    if(S.map!=='kornkeller')return us('auluke','Ziel: Durch die Luke in den Keller des Kornspeichers');
    const k=AU_NEST.find(x=>!f[x[0]]);
    return{map:'kornkeller',id:k?k[0]:!f.auGa?'augitter':!f.auR1?'auratte':'aupult',t:k?'Ziel: Die drei Rattennester im Keller ausräumen':!f.auR1?'Ziel: Hinter das Gitter im Osten des Kellers':'Ziel: Das Schreibpult von Hannes untersuchen'}}
  if(n===4)return st('auDor','Ziel: Mit Dorte und den Leuten auf den Domplatz');
  if(n===5){const k=AU_BR.find(b=>!f[b[0]]);
    if(k)return us(k[0],auO()?'Ziel: Die drei Barrikaden in der Unterstadt räumen':auK()?'Ziel: Die Leute von den drei Brücken holen':'Ziel: An den Rittern auf den drei Brücken vorbei');
    return auO()?us('autor','Ziel: In den Kornspeicher der Unterstadt'):us('ausued','Ziel: Die Leute zum Südtor der Unterstadt führen')}
  if(n===6)return S.map==='korn'?{map:'korn',id:f.auKW?'aukoenigin':'aukw10',t:'Ziel: In den Kornspeicher der Unterstadt'}:us('autor','Ziel: In den Kornspeicher der Unterstadt');
  if(auK())return S.map==='wurzelgrund'?{map:'wurzelgrund',id:'hedda',t:'Ziel: Zurück zu Hedda in den Wurzelgrund'}:{map:'wurzelgrund',t:'Ziel: Zurück zu Hedda in den Wurzelgrund'};
  if(auD())return S.map==='glashalle'?{map:'glashalle',id:'ignacius',t:'Ziel: Zurück zu Imperia in die Halle unter Kessel'}:{map:'glashalle',t:'Ziel: Zurück zu Imperia in die Halle unter Kessel'};
  return f.auFeier?st('austand','Ziel: Zu Dortes leerem Stand in Aurenhall'):st('auSev','Ziel: Zum Fest auf dem Domplatz');
}
{const alt=mutterZiel;mutterZiel=function(){return auZiel()||alt()}}
function auHaupt(){
  const f=S.flags,n=auN();
  if(auFrei()&&f.auWarte&&auFaellig()==='o')return'Der König ruft. Sein Bote wartet auf dem Platz in Aurenhall.';
  if(!auAktiv())return'';
  return n===1?'König Severus will dich im Palast von Aurenhall sprechen.':
   n===2?(auZahl(AU_BROT)<4?'Bring das Brot in die Unterstadt von Aurenhall. Vier Häuser warten darauf, Dorte kennt die Türen.':auZahl(AU_LAMPE)<3?'Zünde für Wendel die drei Laternen in der Unterstadt an.':f.auAb===1?'Es ist Suppenabend in der Unterstadt. Red mit den Leuten. Wenn du müde bist, sprich mit Dorte.':'Sprich noch einmal mit Dorte in der Unterstadt.'):
   n===3?(f.auR1?'Im Keller steht das Schreibpult von Hannes. Sieh nach, was er aufgeschrieben hat.':'Im Keller des Kornspeichers hausen Ratten. Räum die drei Nester aus und öffne das Gitter.'):
   n===4?'Dorte und die Leute aus der Unterstadt sind auf dem Domplatz. Stell dich neben sie.':
   n===5?(auO()?'Schatten haben die Unterstadt übernommen. Räum die drei Barrikaden vor den Brücken.':auK()?(auBruecken()<3?'Hol die Leute von den drei Brücken. Für das Siegel sehen sie wie Schatten aus.':'Führ die Leute zum Südtor. Der König hat freies Geleit versprochen.'):'Ritter des Königs halten die drei Brücken. Dahinter liegt der Kornspeicher.'):
   n===6?(auO()?'Im Kornspeicher wartet die Hungerkönigin.':'Der Weg in den Kornspeicher ist frei.'):
   auK()?'Bring Hedda im Wurzelgrund Nachricht von den Leuten aus der Unterstadt.':auD()?'Kehr zu Imperia in die Halle unter Kessel zurück.':f.auFeier?'Dortes Marktstand in Aurenhall ist leer. Sieh nach.':'In Aurenhall läuten die Glocken. Der König erwartet dich auf dem Domplatz.';
}
{const alt=goalTeile;goalTeile=function(){const G=alt(),m=auHaupt();if(m)G.main=m;
  // Nach dem Ruf laden Kreis und Dämmerung nicht mehr ein
  if(auFest())G.side=G.side.filter(x=>x.k!=='hs_kreis'&&x.k!=='hs_daemmerung');
  if(auNacht()&&auO()&&!S.flags.auTarek&&auN()===5)G.side.push(nz('auloch','An der Stadtmauer der Unterstadt, ganz im Westen, bewegt sich etwas.',{map:'unterstadt',id:'auloch'}));
  return G}}

/* ---------- Preise in Aurenhall ---------- */
const auPreis=p=>{const q=S&&S.flags.auEnde&&S.map==='stadt'?{1:1.1,2:.85,3:1.25}[S.flags.auKorn]||1:1;return Math.max(1,Math.round(p*q*gwRabatt()*rfFaktor()))};// gwRabatt: Geselle der Handelsgilde (gildenwerk.js), rfFaktor: Ruf im Ort (ortsruf.js)

/* ---------- Der nächste Brief des Königs ---------- */
const AU_BRIEF={2:['Kael','Ihr verschenkt, was mir gehört, und man singt Lieder darüber. Ich habe gezählt. Fünf Winter. Ich ziehe sie Euch ab, einen nach dem anderen.','S.'],
 3:['Kael','Fünf Winter Korn, in einer Nacht. Ich habe Männer für einen Laib Brot gehängt. Überlegt Euch, was ich für einen Speicher tue.','S.']};
{const alt=koenigsBrief;koenigsBrief=async function(n){
  const b=n===4&&S.flags.auEnde&&AU_BRIEF[S.flags.auKorn];if(!b)return alt(n);
  const v=BRIEF[4];BRIEF[4]=b;try{return await alt(n)}finally{BRIEF[4]=v}}}

/* ---------- Helfer in der Kathedrale ---------- */
{const alt=domHelfer;domHelfer=async function(){
  const f=S.flags,vor=f.domHilfe;await alt();
  if(vor||!f.auEnde||f.auLos!==1||f.auKorn===3)return;
  await sz(f.auW==='k'?'auHilfeK':'auHilfe');S.items.trank=(S.items.trank||0)+2;S.items.aether=(S.items.aether||0)+1;await Nar('Erhalten: 2 Heiltränke und ein Äther.');save();
}}

/* ---------- Abspann: Was aus der Unterstadt wurde ---------- */
const AU_ABS={
 licht:()=>({n:'Die Unterstadt',ton:'tag',p:[['haus',24,{dach:'#e0a92c',wand:'#f0e8d8'}],['haus',220,{dach:'#e0a92c',wand:'#f0e8d8'}]],f:[['siedler',110,'idle'],['siedlerin',170,'idle',1]],
   t:['Die Unterstadt heißt jetzt Neustadt. Dortes Stand hat man abgeräumt. Die Tafel mit den Schulden konnte niemand lesen, also warf man sie weg.','The lower town is called New Town now. Dorte’s stall was cleared away. Nobody could read the slate with the debts on it, so they threw it out.']}),
 wahrheit:()=>({n:'Die Unterstadt',ton:'abend',p:[['haus',30],['haus',220]],f:[['kael',130,'kneel',0,2,{ohneWaffe:1}]],
   t:['Jedes Jahr, wenn die Äpfel reif sind, liegt in der Unterstadt ein Korb vor der Tür, an der Dorte wohnte. Zweihundertvierzehn Stück. Niemand hat den Boten je gesehen.','Every year when the apples ripen, a basket appears outside the door where Dorte used to live. Two hundred and fourteen of them. Nobody has ever seen who brings it.']}),
 urteil:()=>({n:'Die Unterstadt',ton:'morgen',p:[['haus',24],['wagen',150],['haus',236]],f:[['taglohn',110,'victory'],['trine',200,'idle',1]],
   t:['Der Kornspeicher steht offen. Es gibt kein Schloss mehr, nur ein Buch, in das jeder einträgt, was er nimmt. Die Zahlen stimmen immer.','The granary stands open. There is no lock anymore, only a book where people write down what they take. The figures always add up.']}),
 wandel:()=>({n:'Die Unterstadt',ton:'tag',p:[['haus',24],['graeber',140,{n:4,blumen:1}],['haus',236]],f:[['trine',90,'idle'],['ritter',210,'idle',1]],
   t:['Jeden Abend zündet ein Ritter mit neuem Siegel die drei Laternen in der Unterstadt an. Er muss dabei zwei Namen laut sagen: Wendel und Grit.','Every evening a knight wearing a new seal lights the three lanterns in the lower town. As he does, he must say two names aloud: Wendel and Grit.']}),
 hain:()=>({n:'Die Unterstadt',ton:'abend',bg:['wald'],p:[['feuer',150]],f:[['taglohn',90,'idle'],['waeschfrau',120,'idle'],['wendel',200,'idle',1],['grit',230,'idle',1]],
   t:['Dreiundsechzig Leute aus Aurenhall wohnen jetzt unter dem Wald. Wendel hat an jede Wurzel eine Laterne gehängt. Grit hält die Leiter.','Sixty-three people from Aurenhall now live beneath the forest. Wendel has hung a lantern from every root. Grit holds the ladder.']}),
 nacht:()=>({n:'Die Unterstadt',ton:'nacht',p:[['ruine',30],['ruine',150],['ruine',236]],f:[['taglohn',110,'idle']],
   t:S.flags.auKorn===3?['Von der Unterstadt blieb nur der Geruch nach Brot. In der langen Nacht gingen die Leute dorthin, wenn sie es nicht mehr aushielten, und atmeten.','All that was left of the lower town was the smell of bread. In the long night, when people could no longer bear it, they went there and breathed.']
    :['In der langen Nacht war die Unterstadt der einzige Ort mit Vorräten. Sie haben geteilt. Auch mit dem Palast. Eine Schüssel für jedes Haus.','In the long night, the lower town was the only place with food to spare. They shared it. Even with the palace. One bowl for every house.']})
};
// Dorte: was aus ihr wurde
const AU_DORTE={
 1:{ton:'abend',p:[['graeber',150,{n:1,blumen:1}],['baum',180,{aepfel:1}]],f:[],t:['Dorte liegt neben dem Apfelbaum vor der Stadtmauer. Auf dem Stein steht nur ihr Name. Kael hat ihn selbst gemeißelt, und das R steht schief.','Dorte lies beside the apple tree outside the city wall. The stone bears only her name. Kael carved it, and the R is crooked.']},
 2:{ton:'nacht',p:[['burg',150]],f:[['haendlerin',90,'idle']],t:['Dorte saß im Kerker des Königs, bis niemand mehr da war, der die Tür bewachte. Sie ging hinaus und fragte als Erstes, was die Äpfel kosten.','Dorte sat in the King’s dungeon until there was nobody left to guard the door. She walked out, and the first thing she asked was the price of apples.']},
 3:{ton:'tag',p:[['baum',170,{aepfel:1}]],f:[['haendlerin',110,'victory']],t:['Dorte verkauft wieder Äpfel. Unter dem Brett hängt eine Schiefertafel: „Kael schuldet 214.“ Sie wischt sie nicht ab. Sie sagt, das sei Vertrauen.','Dorte is selling apples again. A slate hangs beneath the board: “Kael owes 214.” She won’t wipe it off. She says that’s what trust looks like.']}
};
const AU_DORTE_LICHT=['Dortes Name steht in keinem Buch. Die Marktfrau hat man vergessen, die Hungerkönigin nicht. Kinder spielen sie nach. Kael gewinnt immer.','Dorte’s name is in no book. The market woman was forgotten, the Hunger Queen was not. Children act out the battle. Kael always wins.'];
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art),f=S.flags;if(!f.auEnde||!AU_ABS[art])return T;
  const neu=[AU_ABS[art](),art==='licht'?{ton:'abend',p:[['burg',150]],f:[['kind',90,'victory',0,1.5],['kind',190,'idle',1,1.5]],t:AU_DORTE_LICHT}:AU_DORTE[f.auDorte]].filter(Boolean).map(t=>{I18N_D[t.t[0]]=t.t[1];return{n:'Dorte',...t,t:t.t[0]}});
  T.splice(Math.min(2,T.length),0,...neu);return T}}

/* ---------- Nachspielen über „Erinnerungen“ ---------- */
// Für Spielstände, die beim Erscheinen des Kapitels schon in der Dornenklamm oder weiter waren, und nach dem Überspringen.
// Der heutige Stand liegt solange in S.auR und kommt am Ende unverändert zurück.
const auNachDa=()=>auFrei()&&!S.auR&&S.flags.hexe&&!S.flags.auEnde&&!S.flags.auGespielt&&!auN()&&(S.flags.klamm||S.flags.hsKlamm||S.flags.auSkip||S.chap>=4);
async function auNachspiel(){
  const heute=JSON.parse(JSON.stringify(S)),w=S.flags.hsKlamm||'o';
  heute.party.forEach(m=>{for(const k of['jit','flash','hurtT'])delete m[k]});
  S.auR=heute;S.chap=3;S.seal=true;const f=S.flags;
  for(const k of['klamm','stein','hoehle','final','endB','endA','route','lichtWeg','hsKlamm','aurelBoss','auSkip','kEnde','dEnde','auWarte','hsIgn','brannBack','stadtR','magnus'])delete f[k];
  for(const k of Object.keys(f))if(/^au[A-Z]/.test(k)&&k!=='auGespielt')delete f[k];
  if(w==='k'){f.hk=1;f.bund='kreis'}else if(w==='d'){f.hd=1;f.bund='daemmerung'}
  // Wer damals nicht mehr oder noch nicht dabei war, fehlt auch hier
  const da=S.party.filter(m=>!['lyra','tarek','morla'].includes(m.id));if(da.length)S.party=da;
  S.riss=(S.riss||[]).filter(k=>!['aubrot','aubann','auduett','auschuerze','aufalle','auasche'].includes(k));
  healAll();await Nar('Kael erinnert sich an die Tage vor der Höhle. Was hier geschieht, ändert den heutigen Spielstand nicht. Unter „Erinnerungen“ kannst du jederzeit zurückkehren.');
  await auTitel();f.auW=w;f.au=w==='o'?1:2;S.x=13;S.y=9;await go('stadt',13,9);save();
}
async function auZurueck(fertig){
  const h=S.auR;if(!h)return;
  await fadeTo(1,500);delete h.auR;S=h;S.flags.auGespielt=fertig?1:0;if(!fertig)delete S.flags.auGespielt;
  mode='walk';placePlayer(S.x,S.y);save();await fadeTo(0,500);
  await Nar(fertig?'Die Erinnerung verblasst. Der Geruch von Brot bleibt noch eine Weile.':'Kael schiebt die Erinnerung beiseite.');
}
{const alt=memoMenu;memoMenu=async function(){
  if(S.auR){
    const r=await ask('Kael erinnert sich gerade: Das Brot von Aurenhall.',['Weiterspielen','Erinnerung beenden','Kaels Erinnerungen ansehen']);
    if(r===1){pending=()=>auZurueck(false);return'ende'}
    if(r!==2)return;
  }else if(auNachDa()&&!S.flags.final){
    const r=await ask('Zwischen Kaels Erinnerungen liegt eine, die nach Brot riecht: Das Brot von Aurenhall. Zwischen dem Nebelwald und der alten Höhle.',['Das Kapitel spielen','Kaels Erinnerungen ansehen','Zurück']);
    if(r===0){pending=auNachspiel;return'ende'}
    if(r!==1)return;
  }
  return alt();
}}
{const alt=fqSide;fqSide=function(){const s=alt();if(auNachDa()&&!S.flags.final)s.push(nz('aunach','Unter „Erinnerungen“ wartet ein neues Kapitel: Das Brot von Aurenhall.'));return s}}

/* ---------- Tagebuch ---------- */
TB.push({k:'autag',w:f=>f.auB1&&f.auB2&&f.auB3&&f.auB4,n:'Vier Laibe Brot',t:[
  'Ich habe Brot in die Unterstadt gebracht. Dorte, Trine, Kuno, Jule, Wendel, Grit. Das Siegel blieb den ganzen Tag kühl. So fühlt sich Ritter sein an.',
  'Dorte, Trine, Kuno, Jule, Wendel, Grit. Ich schreibe die Namen auf. Ich weiß nicht, warum mir das wichtig ist.',
  'Dorte, Trine, Kuno, Jule, Wendel, Grit. Einen Tag lang war ich, wofür ich mich immer gehalten habe.'],
  r:'Am nächsten Abend habe ich keinen von ihnen mehr erkannt.'},
 {k:'auende',w:f=>f.auEnde,n:'Das Brot von Aurenhall',b:{
  kreis:'Der König hat mir sein Wort gegeben, und ich habe es weitergereicht wie Brot. Dreiundsechzig sind mir gefolgt. Ich habe keinen von ihnen gesehen. Ich weiß trotzdem, wer da war.',
  daemmerung:'Ich ging hin, um Korn anzuzünden. Dort standen Schüsseln, für jedes Haus eine. Ich denke an die Schüsseln.'},
  t:['Die Schatten haben meine Freunde geholt, und ich habe sie dafür bezahlen lassen. Ich trage eine goldene Ähre. Wendels Laterne steht neben meinem Bett. Sie brennt noch.',
   'Der Speicher war voll. Das weiß ich jetzt. Und seit gestern wohnt dort keiner mehr, der es wissen könnte. Wendels Laterne brennt noch.',
   'Am Mittag waren es Leute. Am Abend waren es Schatten. Dazwischen lag nur ein Satz.'],
  r:'Sie hat mir einen Apfel angeboten. Mitten im Kampf.'});

/* ---------- Englisch ---------- */
wrEN({
 'Unterstadt':'Lower Town','Keller des Kornspeichers':'Granary Cellar','Kornspeicher':'Granary','Das Brot von Aurenhall':'The Bread of Aurenhall','Kapitel 4':'Chapter 4','Die Unterstadt':'The Lower Town','Dorte':'Dorte','Vier Laibe Brot':'Four Loaves of Bread',
 'Hungerschatten':'Hunger Shade','Tagelöhner':'Day Laborer','Fackelteufel':'Torch Fiend','Kornratte':'Grain Rat','Rattenkönig':'Rat King','Schatten mit zwei Köpfen':'Two-Headed Shadow','Wendel und Grit':'Wendel and Grit','Hungerkönigin':'Hunger Queen','Hauptmann Gernot':'Captain Gernot',
 'Bote des Königs':'King’s Messenger','Alte Trine':'Old Trine','Hafenarbeiter Kuno':'Kuno the Dockhand','Wäscherin Jule':'Jule the Washerwoman',
 'Goldene Ähre':'Golden Wheat Ear','Dortes Brotbeutel':'Dorte’s Bread Bag','Ring aus Ähren und Asche':'Ring of Wheat and Ash',
 'Brot...':'Bread...','Weg von der Gasse!':'Get out of our lane!','Wir haben nichts mehr!':'We’ve got nothing left!','Bleibt weg von den Häusern!':'Stay away from the houses!','Licht. Wir brauchen nur Licht.':'Light. All we need is light.','Kommt nicht näher!':'Don’t come any closer!',
 '*fiept*':'*squeaks*','*knirscht mit den Zähnen*':'*grinds its teeth*','Meins. Alles meins.':'Mine. All mine.','*schmatzt*':'*smacks its lips*','Mehr!':'More!','Lauf! Ich halte ihn auf!':'Run! I’ll hold them off!','Nicht ohne dich!':'Not without you!','Du hast doch geholfen!':'You helped us!',
 'Es ist genug für alle da!':'There’s enough for everyone!','Kael. Hör doch auf.':'Kael. Please stop.','Sie haben nur Hunger!':'They’re only hungry!','Das Tor bleibt zu!':'The gate stays closed!','Befehl ist Befehl.':'Orders are orders.','Schließt die Reihe!':'Close ranks!',
 'Der Hunger selbst hat diese Schatten geboren. Sie fressen Vorräte, bis eine Stadt stirbt.':'Hunger itself gave birth to these shadows. They devour a city’s stores until it dies.',
 'Tagelöhner aus der Unterstadt. Kuno hat Säcke in den Speicher getragen, neun Jahre lang. Er hat nie einen behalten.':'Day laborers from the lower town. Kuno carried sacks into the granary for nine years. He never kept a single one.',
 'Fackelteufel legen Feuer an Kirchen und Häuser. Das Licht lässt sie rasend werden.':'Torch fiends set fire to churches and homes. The Light drives them into a frenzy.',
 'Jule, Wäscherin. Sie hielt die Fackel hoch, damit die Alten auf der Brücke nicht stolpern.':'Jule, washerwoman. She held up the torch so the old folk wouldn’t stumble on the bridge.',
 'Ratten aus dem Keller des Kornspeichers. Fett, frech und zahlreich.':'Rats from the granary cellar. Fat, bold and numerous.','Ratten. Sie waren die Einzigen in der Unterstadt, die satt wurden.':'Rats. They were the only ones in the lower town who ever ate their fill.',
 'Viele Ratten, an den Schwänzen verknotet, mit einem Willen. Er frisst, was dem König gehört.':'Many rats, knotted together by the tail, with a single will. It eats what belongs to the King.','Der Rattenkönig. Er hat zwei Sommer lang vom Zehnten gelebt. Der andere König wusste davon.':'The Rat King. For two summers it lived off the tithe. The other king knew.',
 'Ein Schatten mit zwei Köpfen. Der eine lügt, der andere schreit. So verwirrt er die Gläubigen.':'A shadow with two heads. One lies, the other screams. That is how it confuses the faithful.','Wendel und Grit, Laternenanzünder und Schwester. Er sagte: Lauf. Sie sagte: Nein.':'Wendel and Grit, a lamplighter and his sister. He said: run. She said: no.',
 'Die Hungerkönigin. Wohin sie kommt, wird jedes Korn zu Staub. Sie spricht mit den Stimmen derer, die sie gefressen hat.':'The Hunger Queen. Wherever she goes, every grain turns to dust. She speaks with the voices of those she has devoured.',
 'Dorte, die Marktfrau. Sie hat den Speicher aufgemacht und angefangen, das Korn in Schüsseln zu verteilen. Eine für jedes Haus.':'Dorte, the market woman. She opened the granary and began sharing out the grain in bowls. One for every house.',
 'Hauptmann Gernot hält das Südtor. Ein treuer Mann der Krone.':'Captain Gernot holds the south gate. A loyal man of the Crown.','Hauptmann Gernot. Er hat den Befehl zweimal gelesen, weil er hoffte, sich verlesen zu haben. Dann hat er ihn ausgeführt.':'Captain Gernot. He read the order twice, hoping he had misread it. Then he carried it out.',
 'Der Rattenkönig stopft sich beide Backen voll. Die Schwänze unter ihm ziehen sich fester.':'The Rat King stuffs both cheeks full. The tails beneath it pull tighter.','Einer der beiden Köpfe sinkt. Der andere schreit, und die Laterne lodert auf.':'One of the two heads sinks. The other screams, and the lantern flares.',
 'Die Krone aus Ähren fällt. Sie hebt sie nicht auf. »Dann nimm doch alles, Kael!«':'The crown of wheat falls. She doesn’t pick it up. “Then take it all, Kael!”','Gernot wirft den Schild weg. »Ich habe Kinder! Glaubst du, mich fragt jemand?«':'Gernot throws his shield aside. “I have children! Do you think anyone asks me?”',
 'Meins... noch ein Korn... meins...':'Mine... one more grain... mine...','Grit... du solltest doch laufen...':'Grit... I told you to run...','Du doch auch.':'So were you.','Du hast doch... die Laternen angezündet...':'But you... you lit the lanterns...','Dann geht. Geht schon. Ich habe nichts gesehen.':'Then go. Go on. I didn’t see a thing.',
 'Ein Laib für ein ganzes Haus. Und sie haben sich bei mir bedankt.':'One loaf for a whole household. And they thanked me.','Erst kam das Wort. Dann kamen die Schatten. Müsste es nicht andersherum sein?':'First came the words. Then came the shadows. Shouldn’t it be the other way around?',
 'Zwei Köpfe. Und der eine hat sich vor den anderen gestellt.':'Two heads. And one of them stepped in front of the other.','Sie wusste meinen Namen. Und wo die Äpfel liegen.':'She knew my name. And where the apples were.','Er hat mir sein Wort gegeben. Und ich habe es weitergegeben, an jeden Einzelnen.':'He gave me his word. And I passed it on, to every single one of them.',
 'Es roch nach Brot. Die ganze Nacht hat es nach Brot gerochen.':'It smelled of bread. All night long, it smelled of bread.',
 'Da unten ist die Unterstadt. Nichts für Ritter. Es riecht.':'That’s the lower town down there. No place for a knight. It smells.',
 'Neues Spiel+: Das Kapitel „Das Brot von Aurenhall“ spielen?':'New Game+: Play the chapter “The Bread of Aurenhall”?',
 'Dem Ruf des Königs folgen? Ab hier steht fest, auf welcher Seite Kael bleibt. Alter Kreis und Letzte Dämmerung nehmen {ihn|sie} dann nicht mehr auf.':'Answer the King’s summons? From here on, Kael’s side is decided. The Old Circle and the Last Dusk will no longer take {him|her} in.',
 'Dem Boten folgen':'Follow the messenger','Vorher noch etwas erledigen':'Take care of something first','Ihr steht noch hier, und mein Korn verschwindet weiter.':'You are still standing here, and my grain is still vanishing.',
 'Erhalten: Vier Laibe Brot':'Received: Four loaves of bread','Kael kennt hier noch niemanden. Erst einmal Dorte fragen, die Marktfrau.':'Kael doesn’t know anyone here yet. Better ask Dorte first, the market woman.','Brot verteilt':'Bread handed out','Laternen angezündet':'Lanterns lit',
 'Die Laterne brennt ruhig.':'The lantern burns steadily.','Eine kalte Straßenlaterne. Der Docht ist noch gut.':'A cold street lantern. The wick is still good.','Eine schwere Kellerluke mit einem neuen Schloss.':'A heavy cellar hatch with a new lock.','Die Luke ist offen. Von unten zieht es kalt herauf.':'The hatch is open. A cold draft rises from below.',
 'Eine Kellerluke. Kalte Luft und der Geruch von Korn.':'A cellar hatch. Cold air and the smell of grain.','Hinabsteigen':'Climb down','Der Rattenkönig erhebt sich von seinem Kornberg!':'The Rat King rises from its mountain of grain!','Das Pult ist leer. Dorte hat das Kornbuch mitgenommen.':'The desk is empty. Dorte has taken the ledger with her.',
 'Die Schatten warten. Was tut Kael?':'The shadows are waiting. What does Kael do?','Sie gehen lassen':'Let them go','Die Schatten verteidigen ihre Barrikade!':'The shadows defend their barricade!','Fackelteufel springen von der Barrikade!':'Torch fiends leap from the barricade!','Der Schatten mit zwei Köpfen versperrt die Brücke!':'The Two-Headed Shadow blocks the bridge!',
 'Die Ritter des Königs ziehen ihre Schwerter!':'The King’s knights draw their swords!','Barrikaden geräumt':'Barricades cleared','Brücken frei':'Bridges cleared','Wegsehen':'Look away','Die Wachen rufen':'Call the guards',
 'Das Südtor ist geschlossen. Dahinter liegen nur Felder.':'The south gate is closed. There is nothing beyond it but fields.','Hauptmann Gernot hält das Südtor!':'Captain Gernot holds the south gate!','Was sollen sie mitnehmen?':'What should they take with them?','Den Speicher öffnen und jeden tragen lassen':'Open the granary and let everyone carry','Sofort gehen, das Korn bleibt':'Leave at once, the grain stays',
 'Das Fallgitter sinkt wieder.':'The portcullis is sinking again.','Dorte hinausschicken und selbst halten':'Send Dorte out and hold it yourself','Dorte das Tor halten lassen':'Let Dorte hold the gate','Erst die Leute, dann das Korn.':'People first, then the grain.','Verkohlte Balken. Vom Tor stehen nur noch die Angeln.':'Charred beams. Nothing is left of the gate but its hinges.',
 'Die Hungerkönigin breitet die Arme über dem Korn aus!':'The Hunger Queen spreads her arms over the grain!','Was geschieht mit der Hungerkönigin?':'What becomes of the Hunger Queen?','Sie töten':'Kill her','Sie dem König übergeben':'Hand her over to the King','Was geschieht mit dem Korn?':'What becomes of the grain?','Dem König lassen':'Leave it to the King','Die Tore öffnen und es verteilen':'Open the gates and share it out',
 'Kael hält die Fackel über das Korn.':'Kael holds the torch above the grain.','Den Speicher anzünden':'Set the granary on fire','Die Tore öffnen':'Open the gates','Die Hungerkönigin wirft sich vor das Korn!':'The Hunger Queen throws herself in front of the grain!','Hauptmann Gernot stürmt den Speicher!':'Captain Gernot storms the granary!',
 'Esst, Kael. Man sieht Euch zu.':'Eat, Kael. People are watching you.','Dortes Stand. Auf dem Brett liegt ein Zettel: „Bin bald zurück.“':'Dorte’s stall. There is a note on the board: “Back soon.”','Dortes Stand ist leer. Vom Domplatz her ruft jemand Kaels Namen.':'Dorte’s stall is empty. From the cathedral square, someone is calling Kael’s name.',
 'Der Schatten hebt den Kopf. An seiner Schürze klebt ein Apfelkern.':'The shadow raises its head. An apple seed is stuck to its apron.','Brot, Braten, Äpfel. Die Leute essen, als hätten sie es eilig.':'Bread, roast meat, apples. People are eating as if they were in a hurry.','Auf Kael! Auf {den Retter|die Retterin} von Aurenhall!':'To Kael! To the savior of Aurenhall!',
 'Hemden der Palastwache. Jedes ist sauberer als die Wache selbst.':'Shirts of the palace guard. Every one of them cleaner than the guard who wears it.','Ein leerer Handkarren. In den Ritzen stecken drei Körner. Jemand hat sie gezählt.':'An empty handcart. Three grains are stuck in the cracks. Someone has counted them.','Zersplittertes Holz.':'Splintered wood.',
 'Ein brennendes Fass. Darin liegt ein halber Stuhl.':'A burning barrel. There is half a chair in it.','Ein Wachfeuer. Die Ritter haben Türen verheizt.':'A watch fire. The knights have been burning doors.','Der Schatten weicht nicht zurück. Er wartet, was Kael tut.':'The shadow doesn’t back away. It is waiting to see what Kael will do.','Der Schatten drückt sich an die Wand und zittert.':'The shadow presses itself against the wall and trembles.',
 'Asche. Sie riecht noch immer nach Brot.':'Ashes. They still smell of bread.','Dorte steht vor dem Pult und liest. Ihre Lippen bewegen sich mit.':'Dorte stands at the desk, reading. Her lips move along.','Ich zähle nicht mit. Wenn ich mitzähle, werde ich wütend.':'I’m not counting. If I start counting, I’ll get angry.',
 'Volle Säcke mit der Sonne des Königs. Einer ist zwei Jahre alt.':'Full sacks stamped with the King’s sun. One of them is two years old.','Eine Schüssel Korn. Auf dem Rand steht mit Kreide ein Name.':'A bowl of grain. A name is chalked on the rim.',
 'Ziel: Der Bote des Königs wartet auf dem Platz in Aurenhall':'Goal: The King’s messenger is waiting in the square in Aurenhall','Ziel: Zu König Severus in den Palast von Aurenhall':'Goal: See King Severus in the palace of Aurenhall','Ziel: In die Unterstadt, durch das Tor im Süden von Aurenhall':'Goal: To the lower town, through the south gate of Aurenhall',
 'Ziel: Das Brot an die vier Häuser verteilen':'Goal: Hand out the bread to the four houses','Ziel: Die drei Laternen für Wendel anzünden':'Goal: Light the three lanterns for Wendel','Ziel: Mit Dorte in der Unterstadt sprechen':'Goal: Talk to Dorte in the lower town','Ziel: Durch die Luke in den Keller des Kornspeichers':'Goal: Through the hatch into the granary cellar',
 'Ziel: Die drei Rattennester im Keller ausräumen':'Goal: Clear out the three rat nests in the cellar','Ziel: Hinter das Gitter im Osten des Kellers':'Goal: Beyond the grating in the east of the cellar','Ziel: Das Schreibpult von Hannes untersuchen':'Goal: Examine Hannes’s writing desk','Ziel: Mit Dorte und den Leuten auf den Domplatz':'Goal: Join Dorte and the others in the cathedral square',
 'Ziel: Die drei Barrikaden in der Unterstadt räumen':'Goal: Clear the three barricades in the lower town','Ziel: Die Leute von den drei Brücken holen':'Goal: Bring the people across the three bridges','Ziel: An den Rittern auf den drei Brücken vorbei':'Goal: Get past the knights on the three bridges','Ziel: Die Leute zum Südtor der Unterstadt führen':'Goal: Lead the people to the south gate of the lower town',
 'Ziel: In den Kornspeicher der Unterstadt':'Goal: Into the granary of the lower town','Ziel: Zurück zu Hedda in den Wurzelgrund':'Goal: Back to Hedda in Rootdeep','Ziel: Zurück zu Imperia in die Halle unter Kessel':'Goal: Back to Imperia in the hall beneath Kessel','Ziel: Zu Dortes leerem Stand in Aurenhall':'Goal: Dorte’s empty stall in Aurenhall','Ziel: Zum Fest auf dem Domplatz':'Goal: The feast in the cathedral square',
 'Der König ruft. Sein Bote wartet auf dem Platz in Aurenhall.':'The King is calling. His messenger is waiting in the square in Aurenhall.','König Severus will dich im Palast von Aurenhall sprechen.':'King Severus wants to see you in the palace of Aurenhall.','Bring das Brot in die Unterstadt von Aurenhall. Vier Häuser warten darauf, Dorte kennt die Türen.':'Take the bread to the lower town of Aurenhall. Four houses are waiting for it, and Dorte knows the doors.',
 'Zünde für Wendel die drei Laternen in der Unterstadt an.':'Light the three lanterns in the lower town for Wendel.','Sprich noch einmal mit Dorte in der Unterstadt.':'Talk to Dorte in the lower town again.','Im Keller steht das Schreibpult von Hannes. Sieh nach, was er aufgeschrieben hat.':'Hannes’s writing desk is in the cellar. See what he wrote down.','Im Keller des Kornspeichers hausen Ratten. Räum die drei Nester aus und öffne das Gitter.':'Rats have taken over the granary cellar. Clear out the three nests and open the grating.',
 'Dorte und die Leute aus der Unterstadt sind auf dem Domplatz. Stell dich neben sie.':'Dorte and the people of the lower town are in the cathedral square. Stand beside them.','Schatten haben die Unterstadt übernommen. Räum die drei Barrikaden vor den Brücken.':'Shadows have taken over the lower town. Clear the three barricades before the bridges.','Hol die Leute von den drei Brücken. Für das Siegel sehen sie wie Schatten aus.':'Bring the people across the three bridges. To the seal, they look like shadows.',
 'Führ die Leute zum Südtor. Der König hat freies Geleit versprochen.':'Lead the people to the south gate. The King has promised them safe conduct.','Ritter des Königs halten die drei Brücken. Dahinter liegt der Kornspeicher.':'The King’s knights hold the three bridges. Beyond them lies the granary.','Im Kornspeicher wartet die Hungerkönigin.':'The Hunger Queen is waiting in the granary.','Der Weg in den Kornspeicher ist frei.':'The way into the granary is clear.',
 'Bring Hedda im Wurzelgrund Nachricht von den Leuten aus der Unterstadt.':'Bring Hedda in Rootdeep word of the people from the lower town.','Kehr zu Imperia in die Halle unter Kessel zurück.':'Return to Imperia in the hall beneath Kessel.','Dortes Marktstand in Aurenhall ist leer. Sieh nach.':'Dorte’s market stall in Aurenhall is empty. Go and look.','In Aurenhall läuten die Glocken. Der König erwartet dich auf dem Domplatz.':'The bells are ringing in Aurenhall. The King expects you in the cathedral square.',
 'An der Stadtmauer der Unterstadt, ganz im Westen, bewegt sich etwas.':'Something is moving by the wall of the lower town, at its western end.',
 'Ihr verschenkt, was mir gehört, und man singt Lieder darüber. Ich habe gezählt. Fünf Winter. Ich ziehe sie Euch ab, einen nach dem anderen.':'You give away what is mine, and people sing songs about it. I have counted. Five winters. I shall take them out of you, one by one.',
 'Fünf Winter Korn, in einer Nacht. Ich habe Männer für einen Laib Brot gehängt. Überlegt Euch, was ich für einen Speicher tue.':'Five winters of grain, in a single night. I have hanged men for a loaf of bread. Consider what I will do for a granary.','Erhalten: 2 Heiltränke und ein Äther.':'Received: 2 potions and an ether.',
 'Kael erinnert sich an die Tage vor der Höhle. Was hier geschieht, ändert den heutigen Spielstand nicht. Unter „Erinnerungen“ kannst du jederzeit zurückkehren.':'Kael remembers the days before the cave. Nothing that happens here changes your current game. You can return at any time under “Memories”.','Die Erinnerung verblasst. Der Geruch von Brot bleibt noch eine Weile.':'The memory fades. The smell of bread lingers for a while.','Kael schiebt die Erinnerung beiseite.':'Kael pushes the memory aside.',
 'Kael erinnert sich gerade: Das Brot von Aurenhall.':'Kael is remembering: The Bread of Aurenhall.','Weiterspielen':'Keep playing','Erinnerung beenden':'End the memory','Zwischen Kaels Erinnerungen liegt eine, die nach Brot riecht: Das Brot von Aurenhall. Zwischen dem Nebelwald und der alten Höhle.':'Among Kael’s memories lies one that smells of bread: The Bread of Aurenhall. Between the Mistwood and the old cave.','Das Kapitel spielen':'Play the chapter','Unter „Erinnerungen“ wartet ein neues Kapitel: Das Brot von Aurenhall.':'A new chapter is waiting under “Memories”: The Bread of Aurenhall.',
 'Ich habe Brot in die Unterstadt gebracht. Dorte, Trine, Kuno, Jule, Wendel, Grit. Das Siegel blieb den ganzen Tag kühl. So fühlt sich Ritter sein an.':'I took bread to the lower town. Dorte, Trine, Kuno, Jule, Wendel, Grit. The seal stayed cool all day. This is what being a knight feels like.',
 'Dorte, Trine, Kuno, Jule, Wendel, Grit. Ich schreibe die Namen auf. Ich weiß nicht, warum mir das wichtig ist.':'Dorte, Trine, Kuno, Jule, Wendel, Grit. I’m writing the names down. I don’t know why that matters to me.','Dorte, Trine, Kuno, Jule, Wendel, Grit. Einen Tag lang war ich, wofür ich mich immer gehalten habe.':'Dorte, Trine, Kuno, Jule, Wendel, Grit. For one day I was what I have always believed myself to be.','Am nächsten Abend habe ich keinen von ihnen mehr erkannt.':'By the next evening I no longer recognized a single one of them.',
 'Die Schatten haben meine Freunde geholt, und ich habe sie dafür bezahlen lassen. Ich trage eine goldene Ähre. Wendels Laterne steht neben meinem Bett. Sie brennt noch.':'The shadows took my friends, and I made them pay for it. I wear a golden ear of wheat. Wendel’s lantern stands beside my bed. It is still burning.','Der König hat mir sein Wort gegeben, und ich habe es weitergereicht wie Brot. Dreiundsechzig sind mir gefolgt. Ich habe keinen von ihnen gesehen. Ich weiß trotzdem, wer da war.':'The King gave me his word, and I handed it on like bread. Sixty-three of them followed me. I didn’t see a single one. I still know who was there.','Ich ging hin, um Korn anzuzünden. Dort standen Schüsseln, für jedes Haus eine. Ich denke an die Schüsseln.':'I went there to burn grain. There were bowls, one for every house. I keep thinking about the bowls.',
 'Der Speicher war voll. Das weiß ich jetzt. Und seit gestern wohnt dort keiner mehr, der es wissen könnte. Wendels Laterne brennt noch.':'The granary was full. I know that now. And since yesterday, nobody lives there anymore who could know it. Wendel’s lantern is still burning.','Am Mittag waren es Leute. Am Abend waren es Schatten. Dazwischen lag nur ein Satz.':'At noon they were people. By evening they were shadows. All that lay between was a sentence.','Sie hat mir einen Apfel angeboten. Mitten im Kampf.':'She offered me an apple. In the middle of the fight.'
});
