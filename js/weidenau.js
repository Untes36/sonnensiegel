// Sunseal · Kapitel 6 „Die Namen von Weidenau“: zwischen der Höhle, in der das Siegel fiel, und dem Weg nach Aurenhall
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach weidenaubild.js, vor handy.js und start.js).
/* Worum es geht: Tomek läuft allein nach Weidenau, um seinen Vater zu begraben. Kael sucht die Namen der Toten zusammen, gräbt mit
   den Siedlern und steht am Ende einem Knappen gegenüber, der ist, was Kael war.
   S.chap bleibt 4. Alles steht in S.flags:
   k6    1 Morgen, 2 Namen suchen, 3 Graben, 4 Nacht auf dem Anger, 5 Bann und Ritter, 6 Tobi, 7 Der Zug nach Norden
   k6End Kapitel fertig, k6Skip im Neuen Spiel+ übersprungen, k6Alt begonnen aus einem Spielstand, der schon weiter war
   k6n_… gefundene Namen (Liste K6_NAMEN), k6g1–k6g4 Gräber, k6r1–k6r3 Ritter im Dorf, k6J Jorins Stab steht auf seinem Grab
   k6Tobi 1 Siegel abgerissen, Tobi ist fort · 2 er nahm es selbst ab und hilft · 3 er floh mit dem Siegel · 4 im Dom besiegt und frei */

/* ---------- Zustand ---------- */
const k6N=()=>(S&&S.flags&&S.flags.k6)||0;
const k6Frei=()=>!!S&&!S.tt&&!S.rb;
const k6Aktiv=()=>k6Frei()&&k6N()>0&&!S.flags.k6End;
const k6Set=n=>{S.flags.k6=n;save()};
// Nach dem alten Ablauf lief die Nacht vor Aurenhall schon in der Höhle. Mit Kapitel 6 kommt sie erst vor den Toren.
const k6NachtOk=()=>{const f=S.flags;return!(f.k7&&!f.k7End)&&!(f.k8&&!f.k8End)&&(!(f.k6||f.k6Skip)||!!((f.k6End||f.k6Skip)&&f.livGrab&&f.turmTop))};
const k6AltDa=()=>{const f=S.flags;return k6Frei()&&f.route&&!f.k6&&!f.k6Skip&&!f.aurelBoss&&!f.final};
// Wo die Namen stehen. Reihenfolge der Steine auf dem Anger: Hildes elf zuerst, Linhart zuletzt
const K6_NAMEN={hilde:['Enna','Tilo','Hedwig','Marlis','Burkhard','Gisela','Dietlind','Hiltrud','Notburga','Frauke','Alwin'],muehle:['Merle','Eike','Klara'],rieke:['Gottlieb'],jorin:['Jorin'],zaun:['Linhart']};
const K6_ORT=Object.keys(K6_NAMEN);
const k6Da=()=>K6_ORT.filter(k=>S.flags['k6n_'+k]);
const k6Zahl=()=>k6Da().length;
const K6_RITTER=[['k6r1',6,8,'ritter',['ritter','ritter']],['k6r2',17,8,'inquis',['inquis','ritter']],['k6r3',13,11,'waechter',['waechter','ritter']]];
const k6RitterWeg=()=>K6_RITTER.every(r=>S.flags[r[0]]);
const k6Tag=()=>{S.clk=Math.ceil((S.clk||0)/DAYN)*DAYN};
let K6SICHT=0,K6ZUG=0;// Tobis Blick durch das Siegel · Beginn des Zugs nach Norden
IMMER_NACHT.has=(alt=>m=>alt(m)||k6Aktiv()&&(k6N()===4||k6N()===7)&&(m==='lindenanger'||m==='dorf'))(IMMER_NACHT.has.bind(IMMER_NACHT));

/* ---------- Belohnung ---------- */
EQ.k6band={n:'Band der siebzehn Knoten',s:'r',who:FQ_ALLE,atk:5,mag:5,def:5};RZ_NO.add('k6band');

/* ---------- Gegner ---------- */
Object.assign(EN,{
  ungenannt:{boss:1,real:1,lvS:1,noEsc:1,n:'Schar der Ungenannten',tn:'Schar der Ungenannten',look:'ungenannt',hp:2600,atk:35,def:13,mag:36,spd:8,xp:850,g:0,lines:['Wer war ich?','Hier unten sagt keiner Guten Morgen.','Der Pflug. Schon wieder der Pflug.']},
  rittertobi:{fac:'orden',boss:1,human:1,lvS:1,noEsc:1,n:'Ritter Tobi',tn:'Ritter Tobi',look:'rittertobi',hp:1750,atk:36,def:14,mag:22,spd:12,xp:850,g:0,lines:['Für das Licht!','Bleib weg von mir!','Kael hätte keine Angst gehabt!']}
});
Object.assign(LORE,{
  ungenannt:['Eine Schar echter Schatten. Sie steigt aus Äckern, unter denen niemand etwas vermutet.','Die Toten von Weidenau. Der Orden hat sie untergepflügt und ihre Namen verboten. Sie wollten nie kämpfen. Sie wollten gerufen werden.'],
  rittertobi:['Ritter Tobi, der jüngste Siegelträger des Ordens. Man sagt, er habe seine Weihe in drei Tagen bekommen.','Tobi, Knappe auf der Sonnenburg. Er wollte ein Siegel, um jeden Schatten zu sehen. Dann sah er nichts anderes mehr.']
});
Object.assign(FAEH,{
 ungenannt:[{gross:1,n:['Frage ohne Antwort','Question Without an Answer'],a:'alle',mag:1,m:1.4,st:['schlaf',.15,1],fx:'finster',c:['#b8aef0','#3c3264'],v:['richtet alle Augen auf Kael.','turns every eye on Kael.']},
   {gross:1,n:['Griff aus der Furche','Grasp from the Furrow'],a:'hieb',m:2,b:['schwach',2],fx:'haende',c:['#8a78d8','#5a4230'],v:['greift tief in die Erde.','reaches deep into the earth.']},
   {n:['Kalte Hände','Cold Hands'],a:'hieb',m:1.25,b:['schwach',2],fx:'haende',c:['#8a78d8']},
   {n:['Vergessen','Forgetting'],a:'stat',alle:1,st:['blind',.4,2],fx:'nebel',c:['#6a5ca8']},
   {n:['Noch einer ohne Stein','One More Without a Stone'],a:'ruf',wer:['schatten'],max:1,ph:2,g:2,c:['#8a78d8']}],
 rittertobi:[{gross:1,n:['Im Namen des Lichts','In the Name of the Light'],a:'alle',mag:1,m:1.5,fx:'licht',c:['#ffe9a0','#ffc850'],v:['hebt den Speer, wie es im Lehrbuch steht.','raises the spear, just as the manual shows.']},
   {gross:1,n:['Sturmstich','Charging Thrust'],a:'hieb',m:2.1,fx:'hieb',c:['#e8ecf4','#5a8ae0'],v:['nimmt Anlauf.','takes a running start.']},
   {n:['Dreifacher Stich','Triple Thrust'],a:'hieb',m:1.35,b:['mark',2],fx:'hieb',c:['#e8ecf4']},
   {n:['Blick durch das Siegel','Gaze Through the Seal'],a:'stat',st:['blind',.6,2],fx:'licht',c:['#ffe9a0']},
   {n:['Auf Abstand','Keep Your Distance'],a:'selbst',b:['def',2],g:.6,c:['#5a8ae0']},
   {n:['Brüder, zu mir','Brothers, to Me'],a:'ruf',wer:['ritter'],max:1,ph:2,g:2,c:['#e0a92c']}]
});
Object.assign(PHASE,{ungenannt:['Die vielen Köpfe heben sich. »Sag es. Sag, wie wir hießen.«'],rittertobi:['Tobis Speer zittert. »Warum fällst du nicht um? Bei Kael sind sie immer umgefallen!«']});
Object.assign(BOSSRUF,{ungenannt:['Ich war... ich war...','Danke. So hieß ich.'],rittertobi:['Halt still! Bitte halt still!','Ich habe doch alles richtig gemacht...']});
Object.assign(BA_FARBE,{ungenannt:['#b8aef0','#140c2a'],rittertobi:['#ffe07a','#1c2450']});
Object.assign(BA_BILD,{
 ungenannt:{
  // Über dem Acker gehen Augenpaare auf, dann laufen Fragen als Ringe auf die Gruppe zu
  async 'Frage ohne Antwort'(e,z){
   ulBuehne(3900,['#05040e','#1a1436','#3c3264'],['#2a1e18','#0c0808'],(k,a)=>{for(let j=0;j<5;j++){g.globalAlpha=a*.6;g.fillStyle='#1a100c';g.fillRect(0,UL_BODEN+4+j*13,W,3)}for(let i=0;i<34;i++){const x=(i*59)%316,y=20+(i*31)%86,q=ulK(k,.04+i*.011,.12+i*.011);if(q<=0||(now/600+i)%7<.3)continue;g.globalAlpha=a*q;g.fillStyle='#e8e4ff';g.fillRect(x,y,2,q>.6?2:1);g.fillRect(x+5,y,2,q>.6?2:1)}});
   await baLaden(e,'#b8aef0',1100);shake(4,1200*spdF());const[cx,cy]=ulPC(e);
   for(let i=0;i<6;i++)ulBild(850,k=>{const q=EASE.i(k),x=cx+(z.mx-cx)*q,y=cy+(z.my-10-cy)*q;g.globalAlpha=ulA(k,.1,.2)*.85;g.strokeStyle=i%2?'#e8e4ff':'#8a78d8';g.lineWidth=4-q*2;g.beginPath();g.ellipse(x,y,12+q*46,8+q*26,0,0,7);g.stroke()},0,i*120);
   await sleep(980);baEin(z,z.mx,z.my,'#b8aef0',['#e8e4ff','#8a78d8','#3c3264'],16,'#d8d0ff');ulRisse(z.mx,z.my,1000,'#8a78d8',9,100);await sleep(1000)},
  // Hände aus der Furche unter dem Ziel
  async 'Griff aus der Furche'(e,z){
   ulBuehne(3200,['#07050f','#1c1430','#3a2a4a'],['#4a3424','#140c0a'],(k,a)=>{for(let j=0;j<6;j++){g.globalAlpha=a*.7;g.fillStyle=j%2?'#2c1e16':'#5e4430';g.fillRect(0,UL_BODEN+2+j*11,W,4)}});
   await baLaden(e,'#8a78d8',800);shake(6,1100*spdF());baGrollen();const{tx,ty}=z;
   for(let i=0;i<7;i++)ulBild(1500,k=>{const q=EASE.o(ulK(k,0,.3)),zu=ulK(k,.3,.5),a=1-ulK(k,.8,1),x=tx-36+i*12,h=(34+(i*13)%22)*q,b=ty+24,sx=(tx-x)*zu*.7;g.save();g.globalAlpha=a;for(const[c,w]of[['#07050f',9],['#4a3e7c',6]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,b);g.quadraticCurveTo(x-4,b-h*.6,x+sx,b-h);g.stroke();for(const d of[-5,-1,3,6]){g.lineWidth=w*.42;g.beginPath();g.moveTo(x+sx,b-h);g.lineTo(x+sx+d*(1-zu*.6),b-h-9);g.stroke()}}g.restore()},0,i*45);
   await sleep(760);baEin(z,tx,ty,'#8a78d8',['#5a4230','#8a78d8','#2a1e18'],15,'#b8aef0');await sleep(850)}},
 rittertobi:{
  // Eine Sonne, viel zu groß für ihn; der Speer wird zu einem Strahl
  async 'Im Namen des Lichts'(e,z){
   ulBuehne(3800,['#1c2450','#5a5a90','#ffd880'],['#a88a4a','#3a2a1c'],(k,a)=>{ulSonne(70,46,14+EASE.o(ulK(k,.05,.5))*18,a);g.globalAlpha=a*.25;for(let i=0;i<9;i++){const w=i*.7+now/2600;ulVieleck([[70,46],[70+Math.cos(w)*260,46+Math.sin(w)*260],[70+Math.cos(w+.16)*260,46+Math.sin(w+.16)*260]],'#fff0b0')}g.globalAlpha=a});
   await baLaden(e,'#ffe07a',1000);
   for(let i=0;i<9;i++)ulBild(620,k=>{const q=EASE.i(ulK(k,0,.6)),x=z.mx-64+i*16+(1-q)*-60,y=z.my+14-(1-q)*170,a=1-ulK(k,.7,1);g.save();g.globalAlpha=a;ulVieleck([[x-2,y-46],[x+2,y-46],[x+4,y-8],[x,y],[x-4,y-8]],'#ffc850');ulVieleck([[x-1,y-46],[x+1,y-46],[x+2,y-8],[x,y-3],[x-2,y-8]],'#fffbe0');g.restore()},0,i*70);
   shake(5,900*spdF());await sleep(640);baEin(z,z.mx,z.my,'#ffe07a',['#ffffff','#ffe07a','#ffc850'],18);await sleep(1000)},
  async 'Sturmstich'(e,z){
   ulBuehne(2900,['#2a3a70','#6a8ac0','#d8e4f0'],['#5a8a4a','#24401e'],(k,a)=>{for(let i=0;i<26;i++){const y=(i*37)%170,x=((i*71+now*.7)%380)-30;g.globalAlpha=a*.5;g.fillStyle='#ffffff';g.fillRect(x,y,26,1)}});
   await baLaden(e,'#e8ecf4',700);const{tx,ty}=z;
   ulBild(760,k=>{const q=EASE.i(ulK(k,0,.5)),x=-60+(tx+44)*q,a=1-ulK(k,.8,1);g.save();g.globalAlpha=a;ulVieleck([[x-90,ty-2],[x,ty-3],[x,ty+1],[x-90,ty+1]],'#8a6440');ulVieleck([[x-2,ty-8],[x+20,ty-1],[x-2,ty+6]],'#1a1020');ulVieleck([[x-1,ty-6],[x+16,ty-1],[x-1,ty+4]],'#e8ecf4');ulVieleck([[x-60,ty-14],[x+24,ty-1],[x-60,ty+12],[x-20,ty-1]],'rgba(255,255,255,.35)');g.restore()});
   await sleep(400);baEin(z,tx,ty,'#e8ecf4',['#ffffff','#5a8ae0','#e0a92c'],16);ulRisse(tx,ty,900,'#ffe07a',8,90);await sleep(850)}}
});
for(const id of['ungenannt','rittertobi'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
Object.assign(BOA_ZEILE,{ungenannt:['Die Toten unter dem Acker','The Dead Beneath the Field'],rittertobi:['Der jüngste Siegelträger','The Youngest Seal-Bearer']});
for(const id of['ungenannt','rittertobi'])I18N_D[BOA_ZEILE[id][0]]=BOA_ZEILE[id][1];
Object.assign(BOA_SZENE,{
 // Die Furchen brechen auf, Augen gehen an, dann richten sie sich gemeinsam auf
 async ungenannt(e,z){B.dimT=1;boaHimmel(z,3900,'#0c0820',.9);z.bild(3300,(k,a)=>{for(let i=0;i<5;i++){const q=ulK(k,.03+i*.05,.16+i*.05);g.globalAlpha=a;g.fillStyle='#0a0610';g.beginPath();g.ellipse(z.x-80+i*40,z.y+4+i%2*9,20*q,5*q,0,0,7);g.fill()}},1);for(let i=0;i<5;i++){boaTon('tritt',.6);burst(z.x-80+i*40,z.y+4,9,['#5a4230','#3a281c'],{vmin:40,vmax:130,ang:-1.57,spread:.5,g:280,sz:2});await z.w(170)}boaAugen(z,[[z.li-20,z.my+20],[z.li-34,z.my+44],[z.re+12,z.my+10],[z.re+24,z.my+40]],1500,'#e8e4ff');boaTon('wind',.8);await z.schemen(950,'#120c26');shake(7,500);z.wucht(10,['#3c3264','#b8aef0','#5a4230']);z.name();await z.pose('cast',520)},
 // Schritte, die zu schnell sind; der Umhang kommt fast nicht hinterher
 async rittertobi(e,z){boaHimmel(z,3200,'#2a3464',.55);for(let i=0;i<5;i++){boaTon('tritt',.3+i*.08);await z.w(120)}await z.gehen(700,-190,3,4);boaTon('licht',.7);z.bild(900,k=>tkSchein(z.x,z.my,34,'#ffe07a',Math.sin(k*Math.PI)*.8));z.wucht(5,['#ffe07a','#ffffff','#2b49b8']);z.name();await z.pose('strike',460)}
});
Object.assign(ZF_ART,{ungenannt:'rauch'});ZF_BLEIBT.add('rittertobi');
Object.assign(ZG,{ungenannt:{c:ZG_F.geist},rittertobi:{mensch:1,lk:{h:null,cape:null},c:ZG_F.gold}});
EN.ungenannt.wk=['licht'];EN.ungenannt.rs=['dunkel'];EN.rittertobi.wk=['blitz'];EN.rittertobi.rs=['licht'];

/* ---------- Im Kampf: Namen rufen ---------- */
// Jede Fundstelle lässt sich einmal rufen. Wer gründlich gesucht hat, muss fast nicht zuschlagen.
const K6_NAMEN_TEIL=.18;
SK.k6namen={n:'Namen rufen',mp:0,t:'lied',d:'Kael ruft Namen, die {er|sie} in Weidenau gefunden hat. Die Ungenannten verlieren Kraft und setzen aus.'};
const k6Schar=()=>B&&B.en.find(e=>e.id==='ungenannt'&&e.hp>0);
const k6Offen=()=>k6Da().filter(k=>!(B.k6r||[]).includes(k));
{const alt=skillsOf;skillsOf=function(m){const ks=alt(m);if(m&&m.id==='kael'&&S&&k6Schar()&&k6Offen().length)ks.unshift('k6namen');return ks}}
{const alt=doCmd;doCmd=async function(u,c){
  if(!c||c.type!=='sk'||c.k!=='k6namen')return alt(u,c);
  const e=k6Schar(),k=e&&k6Offen()[0];if(!k)return;
  const l=K6_NAMEN[k],n=(B.k6r=B.k6r||[]).push(k);
  B.stepI=B.pa.indexOf(u);B.dimT=1;await castP(u,'#e8e4ff');
  const[ex,ey]=eC(e);fxNotes(pC(u),[ex,ey],'#fff6c8',4,1200);
  await bmsg(`${u.n} ruft: »${l.slice(0,5).join('! ')}!«`,1500);
  for(let i=5;i<l.length;i+=6)await bmsg(`»${l.slice(i,i+6).join('! ')}!«`,1300);
  if(!B)return;
  const d=Math.min(e.hp-1,Math.round(e.mhp*K6_NAMEN_TEIL));e.hp-=d;fxRing(ex,ey,'#fff6c8');fxRays('#e8e4ff');fx(ex,ey-12,d,'#fff6c8',true);
  e.buf=e.buf||{};e.still=1;setBuf(e,'schwach',3);if(n>=4)setBuf(e,'mark',4);updPanel();
  await bmsg(n===1?'Etwas in der Schar hebt den Kopf. Es kennt diesen Namen.':n===K6_ORT.length?'Alle haben ihren Namen wieder. Was noch steht, ist nur Dunkelheit.':'Wieder lösen sich Gestalten aus der Schar und treten zurück.',1500);
  await uncastP(u);B.stepI=-1;quiet();updPanel();
}}
{const alt=enemyTurn;enemyTurn=async function(e){
  if(e.id==='ungenannt'&&e.still){e.still=0;planWeg(e);await bmsg('Die Schar lauscht. Sie greift nicht an.',1100);return}
  return alt(e)}}

/* ---------- Texte ---------- */
// Begraben ist Ansgar erst mit dem Meisterstück der Essegilde (gilden.js, ge8d)
const k6AnsgarFehlt=()=>!!S.flags.koloss&&S.flags.ge_m8!==3&&!S.flags.ge_m8w;
const k6Ly=()=>has('lyra'),k6Alle=()=>k6Zahl()===K6_ORT.length;
szNeu({
 k6Morgen:[['','Der nächste Morgen ist grau. Kael ist noch keine Stunde unterwegs, da ruft jemand.','The next morning is gray. Kael has been walking for less than an hour when someone calls out.'],
  ['Mila','Wartet! Wartet doch! Tomek ist weg!','Wait! Please wait! Tomek is gone!'],
  ['K','Seit wann?','Since when?'],
  ['Mila','Seine Decke war schon kalt. Und die große Schaufel fehlt.','His blanket was already cold. And the big shovel is missing.'],
  ['Mila','Er hat gesagt, sein Papa liegt noch in Weidenau. Und dass es dort sonst keiner macht.','He said his papa is still lying in Weidenau. And that nobody there will do it otherwise.'],
  ['Lyra','Was macht dort keiner, Mila?','What won’t anybody do, Mila?',k6Ly],['K','Was macht dort keiner?','What won’t anybody do?',()=>!has('lyra')],
  ['Mila','Ihn begraben.','Bury him.'],
  ['','Der Weg nach Aurenhall führt nach Westen. Weidenau liegt im Osten.','The road to Aurenhall leads west. Weidenau lies to the east.'],
  ['K','Aurelian läuft uns nicht weg. Geh zurück zu den anderen, Mila. Ich hole Tomek.','Aurelian isn’t going anywhere. Go back to the others, Mila. I’ll get Tomek.'],
  ['Mila','Er mag dich nicht. Sag ihm, ich habe ihm sein Brot aufgehoben.','He doesn’t like you. Tell him I saved his bread for him.']],
 k6Alt:[['Tomek','Ich warte schon ganz lange hier. Alle laufen vorbei.','I’ve been waiting here for ages. Everybody just walks past.']],
 k6Tomek:[['','Tomek steht am Feldrand. Die Schaufel ist größer als er.','Tomek is standing at the edge of the field. The shovel is taller than he is.'],
  ['Tomek','Geh weg.','Go away.'],['K','Mila hat dir dein Brot aufgehoben.','Mila saved your bread for you.'],
  ['Tomek','Ich komme erst, wenn Papa nicht mehr draußen liegt. Er heißt Linhart. Er hatte eine Mistgabel, weil er kein Schwert hatte.','I’m not coming until Papa isn’t lying out here anymore. His name is Linhart. He had a pitchfork because he didn’t have a sword.'],
  ['K','...Ich weiß.','...I know.'],['Tomek','Dann weißt du auch, wo er liegt.','Then you know where he is.'],
  ['','Kael sucht in {seiner|ihrer} Erinnerung. Dort liegt kein Mann. Dort zerfällt ein Schatten zu Rauch, und {er|sie} geht weiter, ohne sich umzusehen.','Kael searches {his|her} memory. There is no man lying there. There is a shadow crumbling into smoke, and {he|she} walks on without looking back.'],
  ['K','Nein. Ich weiß es nicht. Ich habe nicht hingesehen.','No. I don’t know. I didn’t look.'],
  ['Tomek','Du hast ihn umgebracht und weißt nicht mal, wo?','You killed him, and you don’t even know where?'],
  ['','Kael findet keine Antwort. Jemand anders antwortet.','Kael finds no answer. Someone else gives one.'],
  ['Siedler Bertram','Sie liegen unter meinem Acker. Alle. Der Orden hat sie nach dem Kampf untergepflügt. Keine Gräber, keine Namen, das war Befehl.','They’re under my field. All of them. The Order plowed them in after the fighting. No graves, no names, those were the orders.'],
  ['Siedler Bertram','Seit ich das weiß, steht der Pflug.','Ever since I found out, the plow has stood still.'],
  ['Lyra','Ohne Grab, ohne Namen, und keiner weint um sie. Kael, genau so werden aus Toten echte Schatten.','No grave, no name, and no one to weep for them. Kael, that is exactly how the dead become true shadows.',k6Ly],
  ['K','Ohne Grab, ohne Namen, und keiner weint um sie. Genau so werden aus Toten echte Schatten.','No grave, no name, and no one to weep for them. That is exactly how the dead become true shadows.',()=>!has('lyra')],
  ['Siedler Bertram','Hinter der alten Schmiede steht eine Linde. Dort hat nie jemand gepflügt. Da wäre Platz für alle.','There’s a linden behind the old smithy. Nobody ever plowed there. There’d be room for all of them.'],
  ['Tomek','Und was schreibst du auf die Steine?','And what are you going to write on the stones?'],
  ['K','Ihre Namen. Ich finde sie heraus.','Their names. I’ll find them out.'],
  ['Tomek','Alle. Wehe, du vergisst einen.','All of them. Don’t you dare forget one.']],
 k6Warte:[['Tomek','Das sind noch nicht genug. Papa hat gesagt, wir waren viele.','That’s not enough yet. Papa said there were lots of us.']],
 k6WarteTeil:[['Tomek','Das sind nicht alle. Es fehlen noch welche.','That’s not all of them. There are still some missing.',()=>!k6Alle()],['Tomek','Das sind alle. Du hast wirklich alle gefunden.','That’s all of them. You really did find them all.',k6Alle]],
 k6muehle:[['Müllerin Grete','Namen? Kommt mit. Ich zeige Euch den Balken.','Names? Come with me. I’ll show you the beam.'],
  ['','Im Mühlenbalken ist Strich über Strich eingeritzt. Der alte Müller hat jedes Kind im Dorf gemessen, jedes Jahr nach der Ernte.','Notch upon notch is carved into the mill beam. The old miller measured every child in the village, every year after the harvest.'],
  ['Müllerin Grete','Hier unten: Tomek, Mila, Hanne. Die gehen mir gerade bis zum Gürtel.','Down here: Tomek, Mila, Hanne. They barely come up to my belt.'],['K','Die drei leben.','Those three are alive.'],
  ['Müllerin Grete','Dem Licht sei Dank. Und die hier oben? Merle, Eike, Klara. Die waren fast erwachsen.','Thank the Light. And these, up here? Merle, Eike, Klara. They were nearly grown.'],
  ['','Kael erinnert sich an drei Schatten zwischen den Häusern. Sie standen nebeneinander, mit dem Rücken zu etwas Kleinem.','Kael remembers three shadows between the houses. They stood side by side, their backs to something small.'],
  ['K','Sie sind stehen geblieben, damit die Kleinen laufen konnten.','They stood their ground so the little ones could run.']],
 k6rieke:[['Lotte','An unserer Wand ist nicht nur Rieke. Neben ihr ist noch einer. Der hat ganz viel Bart.','Rieke isn’t the only one on our wall. There’s somebody next to her. He’s got a huge beard.'],
  ['','Unter dem Kreidebart steht in krummen Buchstaben: „OPA GOTLIB“.','Beneath the chalk beard, in crooked letters, it says: “GRAMPA GOTLIB”.'],
  ['Lotte','Kommt Opa Gottlieb auf einen Stein? Und Rieke auch?','Does Grandpa Gottlieb get a stone? And Rieke too?'],
  ['K','Opa Gottlieb ja. Rieke nicht. Rieke lebt. Du hast sie doch selbst gesehen.','Grandpa Gottlieb does. Rieke doesn’t. Rieke is alive. You’ve seen her yourself.',()=>S.flags.owg_w1===1],
  ['K','Opa Gottlieb ja. Rieke nicht. Man hat sie abgeholt. Das ist nicht dasselbe wie tot.','Grandpa Gottlieb does. Rieke doesn’t. They took her away. That isn’t the same as dead.',()=>S.flags.owg_w1===2],
  ['K','Opa Gottlieb ja. Rieke nicht. Niemand weiß, wo sie ist. Und solange das keiner weiß, bekommt sie keinen Stein.','Grandpa Gottlieb does. Rieke doesn’t. Nobody knows where she is. And as long as nobody knows, she gets no stone.',()=>!S.flags.owg_w1],
  ['Lotte','Gut. Dann lasse ich neben ihr Platz. Falls sie weitermalen will.','Good. Then I’ll leave some room beside her. In case she wants to keep drawing.']],
 k6hilde:[['Siedlerin Hilde','Elf Namen. Gesa hat sie mir beigebracht, beim Brotschneiden. Schreibt mit.','Eleven names. Gesa taught them to me while we were slicing bread. Write them down.'],
  ['Siedlerin Hilde','Enna, Tilo, Hedwig, Marlis, Burkhard. Gisela, Dietlind, Hiltrud, Notburga, Frauke. Und Alwin, der hat bei der Arbeit immer gepfiffen.','Enna, Tilo, Hedwig, Marlis, Burkhard. Gisela, Dietlind, Hiltrud, Notburga, Frauke. And Alwin, who always whistled while he worked.'],
  ['K','Elf Leute für ein Feld.','Eleven people for one field.'],
  ['Siedlerin Hilde','Sie haben gesät, und ich habe geerntet. Ich wusste nie, bei wem ich mich bedanken soll.','They did the sowing, and I did the reaping. I never knew whom to thank.'],
  ['Siedlerin Hilde','Ihr schreibt sie wirklich auf? Obwohl es verboten ist?','You’re really writing them down? Even though it’s forbidden?'],['K','Weil es verboten ist.','Because it’s forbidden.']],
 k6zaun:[['','Auf Bertrams Zaun liegt, was der Pflug nach oben geholt hat. Knöpfe, ein Kinderschuh, eine halbe Schere. Alles geputzt, alles der Reihe nach.','On Bertram’s fence lies everything the plow has turned up. Buttons, a child’s shoe, half a pair of scissors. All of it cleaned, all of it in a row.'],
  ['','Ganz am Ende hängt eine Gürtelschnalle. In das Messing ist ein L geschlagen.','At the very end hangs a belt buckle. An L has been hammered into the brass.'],
  ['Siedler Bertram','Die kam als Letztes hoch. Danach habe ich den Pflug stehen lassen.','That was the last thing to come up. After that I left the plow where it was.'],
  ['','Tomek steht plötzlich neben Kael. Er fasst die Schnalle nicht an.','Suddenly Tomek is standing next to Kael. He doesn’t touch the buckle.'],
  ['Tomek','Das ist Papas. Das L hat er selbst gemacht. Es ist schief.','That’s Papa’s. He made the L himself. It’s crooked.'],
  ['K','Bertram. Wisst Ihr noch, wo genau?','Bertram. Do you remember where, exactly?'],
  ['Siedler Bertram','Dritte Furche, von der Scheuche aus. Ich habe einen Stock hineingesteckt.','Third furrow, counting from the scarecrow. I stuck a stick in the ground.']],
 k6jorinA:[['','Hier stand der Schattenhirte. Vor dem Stall, mit einem Stab in beiden Händen.','This is where the shadow shepherd stood. In front of the barn, a staff in both hands.'],
  ['K','Jorin. Er hat mir zugerufen, dass seine Leute schon fort sind. Für mich war es nur ein Zischen.','Jorin. He was calling out that his people had already gone. To me it was only a hiss.']],
 k6jorinB:[['','Sein Hirtenstab hängt in Kaels Lager, am Gestell für die Trophäen.','His crook hangs in Kael’s camp, on the trophy rack.'],['K','Das war nie eine Trophäe.','That was never a trophy.'],['','Kael geht und holt ihn.','Kael goes to fetch it.']],
 k6jorinC:[['','Zwischen den Blumen liegt noch ein Stück von seinem Hirtenstab. Kael hebt es auf.','Among the flowers lies a piece of his crook. Kael picks it up.']],
 k6jorinD:[['K','Mara weiß es noch nicht. Ich sage es ihr selbst. Aber nicht in einem Brief.','Mara doesn’t know yet. I’ll tell her myself. But not in a letter.',()=>!S.flags.maraBrief],['K','Er hatte eigene Schafe. Mara hat es mir vorgelesen.','He had sheep of his own. Mara read it to me.',()=>!!S.flags.maraBrief]],
 k6Los:[['Tomek','Dann komm. Bevor es dunkel wird.','Come on, then. Before it gets dark.'],['','Tomek zieht die Schaufel hinter sich her. Bertram sieht ihm nach.','Tomek drags the shovel along behind him. Bertram watches him go.']],
 k6Anger:[['','Hinter der alten Schmiede steht die Linde. Sie ist älter als das Dorf. In ihrem Schatten wächst nichts als Gras.','Behind the old smithy stands the linden. It is older than the village. Nothing grows in its shade but grass.'],
  ['','Aus der alten Feldmauer hat jemand helle Steine gebrochen und an den Stamm gelehnt.','Someone has pulled pale stones from the old field wall and leaned them against the trunk.'],
  ['K','Wer war das?','Who did this?'],['Tomek','Ich. Einen habe ich allein geschafft. Die anderen waren schon da.','Me. I managed one all by myself. The others were already here.'],
  ['Tomek','Und Ansgar? Der Schmied? Das war sein Lieblingsplatz.','And Ansgar? The blacksmith? This was his favorite spot.',k6AnsgarFehlt],
  ['K','Er liegt noch im Kerker der Sonnenburg.','He’s still lying in the dungeon at Sunhold Castle.',k6AnsgarFehlt],
  ['Tomek','Dann bleibt hier ein Platz frei. Bis du ihn holst.','Then we’ll keep a place for him here. Until you bring him home.',k6AnsgarFehlt]],
 k6g1:[['','Kael gräbt allein. Am Mittag sind {seine|ihre} Hände offen. Niemand aus dem Dorf kommt näher als bis zum Zaun.','Kael digs alone. By noon {his|her} hands are raw. No one from the village comes closer than the fence.'],
  ['','Dann legt jemand seine Jacke ins Gras.','Then somebody lays his jacket on the grass.'],
  ['Siedler Bertram','Es ist mein Acker. Dann ist es wohl auch meine Arbeit.','It’s my field. So I suppose it’s my work, too.'],
  ['','Kael ritzt die Namen mit dem Messer in den Stein, tief genug, dass man sie mit den Fingern lesen kann.','Kael carves the names into the stone with a knife, deep enough to be read with the fingertips.']],
 k6g2:[['','Hilde kommt mit einem Krug Wasser. Sie bleibt. Hinter ihr trägt Harm Bretter.','Hilde comes with a jug of water. She stays. Behind her, Harm is carrying boards.'],
  ['Zimmermann Harm','Der Orden hat mich für jede eingetretene Tür bezahlt. Das hier mache ich umsonst.','The Order paid me for every door they kicked in. This I’ll do for free.'],
  ['Siedlerin Hilde','Sagt sie laut, wenn Ihr sie einritzt. Sonst sind es nur Kratzer.','Say them out loud when you carve them. Otherwise they’re only scratches.']],
 k6g3:[['','Am Nachmittag ist das halbe Dorf auf dem Anger. Keiner hat es verabredet.','By afternoon, half the village is out on the green. Nobody planned it.'],
  ['Dorfwache','Ich habe Befehl, das hier zu verbieten. ...Wo ist die zweite Schaufel?','I have orders to put a stop to this. ...Where’s the second shovel?'],
  ['Der alte Wenzel','Drei Gruben waren heute früh schon da. Tief und gerade. Die Stiefelabdrücke daneben sind so groß wie Backbleche.','Three graves had already been dug when I came by this morning. Deep and straight. The boot prints beside them are the size of baking trays.',()=>!has('brann')],
  ['Der alte Wenzel','Ich habe ihn gehört, in der Nacht. Er hat geflucht wie ein Söldner und geweint wie ein Kind.','I heard him in the night. He cursed like a sellsword and cried like a child.',()=>!has('brann')],
  ['K','...Und dann ist er weitergegangen?','...And then he moved on?',()=>!has('brann')],['Der alte Wenzel','Dann ist er weitergegangen.','And then he moved on.',()=>!has('brann')],
  ['Brann','Ich hab bei Söldnern mehr Gruben gegraben als Schlachten geschlagen. Gebt her.','I’ve dug more graves as a sellsword than I’ve fought battles. Give me that.',()=>has('brann')],
  ['','Jorins Stab steht neben seinem Stein, ein Stück tief in der Erde. Er wirft einen langen Schatten. Es ist nur ein Schatten.','Jorin’s crook stands beside his stone, planted firmly in the earth. It casts a long shadow. It is only a shadow.',()=>S.flags.k6n_jorin]],
 k6g4:[['','Das letzte Grab gräbt Tomek. Niemand nimmt ihm die Schaufel ab.','Tomek digs the last grave. Nobody takes the shovel from him.'],
  ['','Bertram und Harm tragen Linhart vom Acker herüber, in ein sauberes Laken gewickelt. Tomek legt die Schnalle obenauf.','Bertram and Harm carry Linhart over from the field, wrapped in a clean sheet. Tomek lays the buckle on top.',()=>S.flags.k6n_zaun],
  ['','Das Grab bleibt leer. Unter dem Acker hat niemand sagen können, wer Linhart ist.','The grave stays empty. Out in the field, nobody could tell which of them was Linhart.',()=>!S.flags.k6n_zaun],
  ['Tomek','Er ist gar nicht drin.','He’s not even in there.',()=>!S.flags.k6n_zaun],['K','Nein. Aber sein Name steht darauf. Ich suche weiter.','No. But it has his name on it. I’ll keep looking.',()=>!S.flags.k6n_zaun],
  ['Tomek','Jetzt musst du etwas sagen. Das macht man so.','Now you have to say something. That’s how it’s done.'],
  ['K','Linhart. Er hatte kein Schwert. Er ist trotzdem stehen geblieben.','Linhart. He had no sword. He stood his ground anyway.'],
  ['K','Ich habe ihn getötet. Ich dachte, er wäre ein Schatten. Das ist wahr, und es reicht nicht.','I killed him. I thought he was a shadow. That is true, and it isn’t enough.'],
  ['Tomek','Nein. Reicht es nicht.','No. It isn’t.'],
  ['','Tomek schaufelt die Erde zurück. Er weint die ganze Zeit, und er hört nicht ein einziges Mal auf zu schaufeln.','Tomek shovels the earth back in. He cries the whole time, and not once does he stop shoveling.'],
  ['','Einige Steine sind leer geblieben. Für sie hat niemand einen Namen gewusst.','Some of the stones are still blank. Nobody knew a name for them.',()=>!k6Alle()]],
 k6Nacht:[['','Es wird Nacht. Die Siedler gehen nach Hause. Kael bleibt am Feuer sitzen, und Tomek schläft an der Hauswand ein, die Schaufel im Arm.','Night falls. The settlers go home. Kael stays by the fire, and Tomek falls asleep against the wall of the house, the shovel in his arms.'],
  ['','Dann wird das Gras weiß. Unter der Linde steht etwas, das vorher nicht da war.','Then the grass turns white. Something stands beneath the linden that was not there before.'],
  ['Lyra','Das sind echte. Kael, das sind sie.','Those are real. Kael, it’s them.',k6Ly],['K','Echte Schatten. Das sind sie.','True shadows. It’s them.',()=>!has('lyra')]],
 k6Boss:[['','Aus vielen Leibern ist einer geworden. Er hat Augen und Hände, aber keinen Mund. Die Stimme kommt aus der Erde.','Many bodies have become one. It has eyes and hands, but no mouth. The voice comes from the earth.'],
  ['Viele Stimmen','Wer war ich? Sag es. Wer war ich?','Who was I? Say it. Who was I?'],
  ['K','Sie wollen nicht kämpfen. Sie wollen gerufen werden.','They don’t want to fight. They want to be called.'],
  ['','Kael zieht die Liste aus der Tasche. Mit „Namen rufen“ kann {er|sie} sie im Kampf vorlesen.','Kael takes the list from {his|her} pocket. With “Call the Names” {he|she} can read it out during the fight.']],
 k6BossTot:[['','Die Schar fällt auseinander. Nicht zu Rauch. Einer nach dem anderen geht zu seinem Stein und bleibt davor stehen.','The host falls apart. Not into smoke. One after another, they walk to their stones and stop in front of them.'],
  ['','Einige finden keinen. Sie stehen zwischen den Gräbern und warten.','Some find none. They stand among the graves and wait.',()=>!k6Alle()],['K','Ich suche weiter. Das verspreche ich euch.','I’ll keep looking. I promise you that.',()=>!k6Alle()],
  ['','Ein breiter Schatten bleibt lange neben dem schlafenden Tomek stehen. Er rückt ihm die Decke zurecht.','A broad shadow stands beside the sleeping Tomek for a long time. It straightens his blanket.'],
  ['','Als die Sonne aufgeht, ist nur noch Tau auf dem Gras.','When the sun rises, there is only dew on the grass.']],
 k6Bann:[['','Am Morgen steht das ganze Dorf auf dem Platz. Die Dorfwache hält ein Blatt mit dem Siegel der Krone.','In the morning, the whole village has gathered in the square. The village guard is holding a sheet bearing the seal of the Crown.'],
  ['Dorfwache','Ein Bote hat das gebracht. Ich muss es vorlesen. Es tut mir leid.','A messenger brought this. I have to read it out. I’m sorry.'],
  ['Dorfwache','„Wer in Weidenau gräbt, den verlässt das Licht. Wer dort Namen schreibt, ist kein Mensch mehr. Gesprochen von Aurelian, Hohepriester. Auf Befehl des Königs.“','“Whoever digs in Weidenau, the Light forsakes. Whoever writes names there is human no longer. Spoken by Aurelian, High Priest. By order of the King.”'],
  ['','Kael wartet auf ein Flackern. Auf Kälte. Nichts geschieht. Bertram ist noch immer Bertram.','Kael waits for a flicker. For a chill. Nothing happens. Bertram is still Bertram.'],
  ['Siedler Bertram','War es das schon? Ich merke nichts.','Is that all? I don’t feel a thing.'],
  ['K','Ihr werdet auch nichts merken. Aber ab heute sieht jedes geweihte Siegel hier nur noch Schatten.','You won’t, either. But from today, every consecrated seal will see nothing here but shadows.'],
  ['Siedlerin Hilde','Wir haben doch nichts getan. Wir haben ein Stück Land bekommen und Tote begraben.','But we haven’t done anything. We were given a piece of land, and we buried the dead.'],
  ['K','Die vor Euch hatten auch nichts getan.','The people before you hadn’t done anything, either.'],
  ['Dorfwache','Mir haben sie nie ein Siegel gegeben. Heute bin ich zum ersten Mal froh darüber.','They never gave me a seal. Today is the first time I’m glad of it.'],
  ['','Vom Weg her klingt Eisen. Jemand ruft: „{Den Verräter|Die Verräterin} lebend! Der Rest sind Schatten!“','Iron rings out from the road. Someone shouts: “Take the traitor alive! The rest are shadows!”'],
  ['K','In die Häuser. Alle. Jetzt.','Into the houses. All of you. Now.']],
 k6RitterFrei:[['','Im Dorf ist es still. Dann ruft Tomek. Der Ruf kommt vom Anger.','The village falls silent. Then Tomek cries out. The cry comes from the green.']],
 k6TobiA:[['','Zwischen den Gräbern steht ein Ritter. Die Rüstung ist neu und an den Schultern zu weit. Er hält den Speer mit beiden Händen, genau so, wie man es lernt.','A knight stands among the graves. His armor is new and too wide at the shoulders. He holds his spear with both hands, just the way they teach you.'],
  ['K','Tobi?','Tobi?'],['','Bei ihm kommt an: „Khrr. Zz-ghi?“','What reaches him is: “Khrr. Zz-ghi?”'],
  ['Ritter Tobi','Es zischt. Genau wie sie gesagt haben. Bleib, wo du bist!','It hisses. Just like they said. Stay where you are!'],
  ['Cassian','Tobi, ich bin es. Du hältst den Speer endlich richtig. Ich wünschte, du müsstest es nicht.','Tobi, it’s me. You’re finally holding that spear right. I wish you didn’t have to.',()=>has('cassian')],
  ['Ritter Tobi','Du warst einmal Kael, sagt der Hohepriester. Kael hat mir auf dem Hof immer zugenickt. Das Siegel zeigt dich, wie du bist. Keinen Menschen. Nur einen Schatten.','You were Kael once, the High Priest says. Kael always used to nod to me in the yard. The seal shows you as you are. No human. Only a shadow.'],
  ['','Kael kennt den Satz. {Er|Sie} hat ihn selbst gesagt, in diesem Dorf, über einen Hirten.','Kael knows those words. {He|She} spoke them {himself|herself}, in this village, about a shepherd.'],
  ['','Hinter Kael treten die Siedler aus der Schmiede. Tobi weicht einen Schritt zurück.','Behind Kael, the settlers step out of the smithy. Tobi takes a step back.']],
 k6TobiB:[['Ritter Tobi','So viele. Und überall Schattenrunen auf den Steinen.','So many. And shadow runes on every stone.'],
  ['','Auf den Steinen steht: Enna. Burkhard. Alwin.','On the stones it says: Enna. Burkhard. Alwin.',()=>S.flags.k6n_hilde],['','Auf dem Stein neben ihm steht: Linhart.','On the stone beside him it says: Linhart.',()=>!S.flags.k6n_hilde],
  ['Tomek','Geh von Papas Stein runter!','Get off Papa’s stone!'],
  ['','Tobi hört nur, dass etwas Kleines faucht. Er schluckt. Dann sagt er, was man in so einem Augenblick sagt.','All Tobi hears is something small, snarling. He swallows. Then he says what one says at such a moment.'],
  ['Ritter Tobi','Im Namen des Lichts: fahr zur Hölle, Dämon!','In the name of the Light: go to hell, demon!']],
 k6TobiC:[['','Der Speer rutscht Tobi aus den Händen. Er kommt nicht mehr hoch. Auf seiner Brust glüht das Siegel.','The spear slips from Tobi’s hands. He can’t get back up. The seal glows on his chest.'],
  ['Ritter Tobi','Sie stellen sich vor die Gräber. ...Ein Wolf verteidigt auch seine Beute. Das hat Kael gesagt.','They’re standing in front of the graves. ...Even a wolf defends its prey. That’s what Kael said.'],
  ['K','Ja. Das habe ich gesagt.','Yes. I did say that.']],
 k6Reissen:[['','Die Kette reißt. Das Siegel fällt ins Gras und zischt.','The chain snaps. The seal falls into the grass, hissing.'],
  ['','Tobi sieht alles auf einmal. Bertram mit der Schaufel. Lotte hinter Hildes Schürze. Die Namen. Kael.','Tobi sees everything at once. Bertram with the shovel. Lotte behind Hilde’s apron. The names. Kael.'],
  ['Ritter Tobi','Auf dem Weg hierher stand einer an der Straße. Er hat die Arme gehoben. Ich dachte, er greift mich an.','On the way here, there was one standing by the road. It raised its arms. I thought it was attacking me.'],
  ['K','Tobi. Hör mir zu.','Tobi. Listen to me.'],
  ['','Er schreit. Er hört nicht auf zu schreien, als er den Speer aufhebt, und auch nicht, als er läuft.','He screams. He doesn’t stop screaming as he picks up his spear, nor as he runs.'],
  ['K','Ich habe ihm die Wahrheit gegeben wie einen Schlag ins Gesicht.','I gave him the truth like a slap in the face.']],
 k6Bitten:[['','Kael legt {die Klinge|die Sense} ins Gras. Dann setzt {er|sie} sich neben Tobi auf den Boden.','Kael lays {his blade|her scythe} in the grass. Then {he|she} sits down on the ground beside Tobi.'],
  ['Ritter Tobi','Was tut es da? Warum tut es nichts?','What is it doing? Why isn’t it doing anything?'],
  ['','Reden hilft nicht, es käme nur ein Zischen an. Kael nimmt Tobis Hand, langsam wie bei einem scheuen Pferd, und legt seine Finger auf den Stein.','Talking is no use, only a hiss would reach him. Kael takes Tobi’s hand, as slowly as with a skittish horse, and lays his fingers on the stone.'],
  ['K','Das Siegel verwischt jede Schrift. Aber deine Finger hat niemand geweiht.','The seal blurs all writing. But nobody ever consecrated your fingers.'],
  ['','Tobis Finger fahren die Rillen nach. Ein L. Ein I. Ein N.','Tobi’s fingers trace the grooves. An L. An I. An N.'],
  ['Ritter Tobi','Das sind keine Runen. Das ist... Linhart? Da steht Linhart.','Those aren’t runes. That’s... Linhart? It says Linhart.']],
 k6BittenJa:[['','Er kriecht zum nächsten Stein. Und zum nächsten. Jeder hat einen Namen. Beim zwölften weint er so, dass er nichts mehr lesen kann.','He crawls to the next stone. And the next. Every one has a name. By the twelfth, he is crying so hard he can’t read anymore.'],
  ['Ritter Tobi','Dämonen haben keine Namen. Das hat Aurelian gesagt. Dämonen haben keine Namen.','Demons don’t have names. That’s what Aurelian said. Demons don’t have names.'],
  ['','Er greift nach der Kette. Niemand hilft ihm. Er zieht sie sich selbst über den Kopf.','He reaches for the chain. Nobody helps him. He pulls it over his own head.'],
  ['Ritter Tobi','{Herr|Herrin} Kael. ...Ihr seht furchtbar aus.','{Sir|Lady} Kael. ...You look awful.'],['K','Du auch.','So do you.'],
  ['Ritter Tobi','Und was mache ich jetzt?','And what do I do now?'],['K','Was du willst. Das ist das Schwere daran.','Whatever you want. That’s the hard part.'],
  ['Ritter Tobi','Dann gehe ich zurück. In der Kathedrale steht nachts einer an der kleinen Pforte Wache. Das bin meistens ich.','Then I’m going back. At night, there’s a guard at the little gate in the cathedral. Most of the time, that’s me.']],
 k6BittenNein:[['','Er tastet nach dem nächsten Stein. Er ist glatt. Der übernächste auch.','He feels for the next stone. It is smooth. So is the one after that.'],
  ['Ritter Tobi','Da steht nichts. Ein Name, und der Rest ist leer. Das ist eine Falle!','There’s nothing there. One name, and the rest are blank. It’s a trap!'],
  ['','Er reißt die Hand zurück, greift den Speer und rennt. Das Siegel nimmt er mit.','He snatches his hand away, grabs his spear and runs. He takes the seal with him.'],
  ['K','Er hat mir fast geglaubt. Mir haben Namen gefehlt.','He almost believed me. I was short of names.']],
 k6Zug1:[['','In der nächsten Nacht schläft keiner. Alle stehen auf dem Anger, ohne Fackeln.','The next night, nobody sleeps. They all stand on the green, without torches.'],
  ['','Zuerst ist es nur ein Summen.','At first it is only a humming.']],
 k6Zug2:[['','Sie kommen zwischen den Steinen hervor und gehen los, einer hinter dem anderen. Keiner sieht zurück.','They rise among the stones and set off, one behind the other. None of them looks back.'],
  ['K','Das ist mein Lied. Das Lied, das der Mann im roten Mantel gesummt hat.','That’s my song. The song the man in the red cloak was humming.'],
  ['Lyra','Bei uns im Moor singt man es den Kindern. Ich habe es noch nie so gehört. Als würden sie jemandem antworten.','Back in the bog we sing it to the children. I’ve never heard it like this. As if they were answering someone.',k6Ly],
  ['Tomek','Ist Papa dabei?','Is Papa with them?'],
  ['','Einer trägt etwas Langes über der Schulter. Vor Tomek bleibt er stehen und hebt die Hand. Dann schließt er zu den anderen auf.','One of them carries something long over his shoulder. He stops in front of Tomek and raises a hand. Then he catches up with the others.'],
  ['Der alte Wenzel','Sie gehen nach Norden. Da oben sind nur die Hügelgräber.','They’re heading north. There’s nothing up there but the barrows.'],
  ['K','Jemand ruft sie.','Someone is calling them.']],
 k6Ende:[['','Am Morgen spannt Fuhrmann Korbin an. Er bringt Tomek zurück zu den anderen Kindern.','In the morning, Korbin the carter hitches up his wagon. He is taking Tomek back to the other children.'],
  ['Tomek','Ich verzeihe dir nicht.','I don’t forgive you.'],['K','Das musst du auch nicht.','You don’t have to.'],
  ['Tomek','...Aber die Schaufel lasse ich dir da. Falls du noch welche findest.','...But I’ll leave you the shovel. In case you find any more.'],
  ['Siedlerin Hilde','Das haben wir heute Nacht geflochten. Siebzehn Knoten, für jeden einen. Die leeren Steine machen wir fertig. Gesa weiß bestimmt noch, wer fehlt.','We braided this last night. Seventeen knots, one for each of them. We’ll finish the blank stones. Gesa is sure to remember who’s missing.',()=>!k6Alle()&&S.flags.gesaV!==1],
  ['Siedlerin Hilde','Das haben wir heute Nacht geflochten. Siebzehn Knoten, für jeden einen. Die leeren Steine machen wir fertig. Irgendjemand weiß immer noch einen Namen.','We braided this last night. Seventeen knots, one for each of them. We’ll finish the blank stones. There’s always somebody who still remembers a name.',()=>!k6Alle()&&S.flags.gesaV===1],
  ['Siedlerin Hilde','Das haben wir heute Nacht geflochten. Siebzehn Knoten, für jeden einen.','We braided this last night. Seventeen knots, one for each of them.',k6Alle],
  ['Dorfwache','Falls wieder Ritter kommen: Ich habe hier niemanden gesehen. Und ich habe sehr gute Augen.','If more knights turn up: I haven’t seen anyone here. And I have very good eyes.']],
 k6Zu:[['','Ein schmaler Weg führt hinter die alte Schmiede. Am Ende steht eine große Linde.','A narrow path leads behind the old smithy. At its end stands a great linden.'],['K','Erst die Namen. Dann die Steine.','First the names. Then the stones.',()=>k6Aktiv()&&k6N()===2]],
 k6ZuRitter:[['K','Erst die Ritter hier. In den Häusern sind Kinder.','The knights here come first. There are children in those houses.']],
 k6DomAuf:[['','Die kleine Pforte im Seitenschiff steht offen. Im Türspalt sieht man eine Speerspitze, dann ein Gesicht voller Sommersprossen.','The little gate in the side aisle stands open. A spearhead shows in the gap, then a face full of freckles.'],
  ['Knappe Tobi','{Herr|Herrin} Kael! Ich habe die Wache am Mittelgang weggeschickt. Ich habe gesagt, Schwester Marlis hätte Kuchen gebracht.','{Sir|Lady} Kael! I sent off the guard in the center aisle. I told them Sister Marlis had brought cake.'],
  ['K','Wer ist Schwester Marlis?','Who is Sister Marlis?'],['Knappe Tobi','Vierter Stein. Mir ist auf die Schnelle kein anderer Name eingefallen.','Fourth stone. It was the only name I could think of.']],
 k6DomSpeer:[['','Auf den Stufen liegt ein Speer. Am Schaft sind Kerben, eine für jeden Tag, den Tobi geübt hat.','A spear lies on the steps. There are notches in the shaft, one for each day Tobi practiced.'],['K','Er ist bis hierher gekommen. Und dann ist er weitergelaufen.','He made it this far. And then he kept running.']],
 k6DomTobi:[['','Vor dem Altar steht Tobi. Der Speer zittert, aber er weicht nicht.','Tobi stands before the altar. His spear is shaking, but he doesn’t give way.'],
  ['Ritter Tobi','Da bist du wieder. Diesmal laufe ich nicht weg!','There you are again. This time I’m not running!']],
 k6DomFrei:[['','Tobi sitzt auf den Stufen. Er sieht seine Fingerspitzen an.','Tobi sits on the steps, looking at his fingertips.'],
  ['Ritter Tobi','Linhart. Ich habe jede Nacht daran gedacht. Wieso steht auf einem Dämonenstein ein Name?','Linhart. I’ve thought about it every night. Why would there be a name on a demon’s stone?'],
  ['','Er zieht sich die Kette über den Kopf. Dann sieht er auf und erschrickt.','He pulls the chain over his head. Then he looks up and flinches.'],
  ['Ritter Tobi','{Herr|Herrin} Kael? ...Geht. Geht schnell. Ich halte die Tür zu.','{Sir|Lady} Kael? ...Go. Go quickly. I’ll hold the door shut.']],
 k6Tomek2:[['Tomek','Mila hat mir das ganze Brot aufgehoben. Es war steinhart. Ich habe es trotzdem gegessen.','Mila saved all of the bread for me. It was hard as a rock. I ate it anyway.']],
 k6nachGrete:[['Müllerin Grete','Ich habe am Balken einen neuen Strich gemacht. Für Lotte. Gleich neben Merle.','I’ve carved a new notch in the beam. For Lotte. Right next to Merle’s.']],
 k6nachBertram:[['Siedler Bertram','Ich pflüge wieder. Aber nur bis zur dritten Furche.','I’m plowing again. But only as far as the third furrow.']],
 k6nachHilde:[['Siedlerin Hilde','Abends lesen wir die Namen vor. Reihum. Lotte kann schon alle siebzehn.','In the evenings we read the names aloud, taking turns. Lotte already knows all seventeen.']],
 k6nachLotte:[['Lotte','Opa Gottlieb hat jetzt einen Stein mit seinem Bart drauf. Den habe ich gemalt!','Grandpa Gottlieb has a stone with his beard on it now. I drew it!']],
 k6nachWache:[['Dorfwache','Für jedes Siegel im Reich bin ich jetzt ein Schatten. Meine Frau sagt, sie sieht keinen Unterschied.','To every seal in the realm, I’m a shadow now. My wife says she can’t tell the difference.']]
});

/* ---------- Beginn ---------- */
async function k6Titel(){await kapKarte(gT(`Kapitel 6 von ${KAP_N}`),gT('Die Namen von Weidenau'),6)}
// Neues Spiel+: Wer die Geschichte kennt, darf sie überspringen
async function k6Ueber(){
  if(!(S.ng>0)||await ask('Neues Spiel+: Das Kapitel „Die Namen von Weidenau“ spielen?',['Spielen','Überspringen'])!==1)return false;
  S.flags.k6Skip=1;save();return true;
}
// Vom Ausgang der Höhle (hoehleExit in story.js). true, wenn das Kapitel beginnt
async function k6Beginn(){
  if(S.flags.k6Skip||S.flags.k6||await k6Ueber())return false;
  S.flags.k6=1;await fadeTo(1,400);healAll();k6Tag();S.map='feld';placePlayer(22,18);mode='walk';S.vis=S.vis||[];if(!S.vis.includes('feld'))S.vis.push('feld');
  await k6Titel();await fadeTo(0,600);await sz('k6Morgen');save();return true;
}
async function k6TomekTalk(){
  const f=S.flags;
  if(k6AltDa()){// Spielstand, der beim Erscheinen des Kapitels schon auf dem Weg nach Aurenhall war
    await sz('k6Alt');
    if(await ask('Tomek braucht Hilfe. Das Kapitel „Die Namen von Weidenau“ jetzt spielen?',['Ihm helfen','Später'])!==0)return;
    f.k6Alt=1;f.k6=1;await k6Titel();await fadeTo(0,500)}
  if(k6N()===1){await sz('k6Tomek');k6Set(2);toast('Finde die Namen der Toten');return}
  if(k6N()===2){
    if(k6Zahl()<2)return sz('k6Warte');
    await sz('k6WarteTeil');
    const r=await ask(k6Alle()?'Mit Tomek zur Linde gehen und graben?':'Mit Tomek zur Linde gehen und graben? Jeder weitere Name wird später helfen.',['Zur Linde gehen','Erst weitersuchen']);
    if(r!==0)return;
    await sz('k6Los');f.k6=3;await go('lindenanger',11,2);save();return}
}

/* ---------- Namen suchen ---------- */
async function k6Fund(k){
  const f=S.flags;f['k6n_'+k]=1;sfx('ok');await Nar(`Aufgeschrieben: ${K6_NAMEN[k].join(', ')}.`);toast(`Namen gefunden: ${k6Zahl()} von ${K6_ORT.length}`);save();
}
async function k6Jorin(){
  const stab=S.lager&&S.lager.tro&&S.lager.tro.hirte;await sz('k6jorinA');
  if(stab){await sz('k6jorinB');await fadeTo(1,500);await sleep(400);await fadeTo(0,500)}else await sz('k6jorinC');
  S.flags.k6J=1;await sz('k6jorinD');await k6Fund('jorin');
}
const k6Suche=k=>async()=>{if(k==='jorin')return k6Jorin();await sz('k6'+k);await k6Fund(k)};
const K6_LEUTE={grete:'muehle',lotte:'rieke',hilde:'hilde'};

/* ---------- Der Anger ---------- */
async function k6AngerZu(){
  const f=S.flags;
  if(f.k6End||k6N()>=3&&k6N()!==5||k6N()===5&&k6RitterWeg())return false;
  await sz(k6N()===5?'k6ZuRitter':'k6Zu');await stepBack();return true;
}
const K6_GRUBEN=[['k6g1',4,8],['k6g2',17,8],['k6g3',4,11],['k6g4',17,11]];
const k6Gegraben=()=>K6_GRUBEN.filter(q=>S.flags[q[0]]).length;
async function k6Graben(k){
  const f=S.flags,n=k6Gegraben()+1;
  // Das letzte Grab ist immer das von Linhart, ganz gleich, wo Kael angefangen hat
  await fadeTo(1,450);await sleep(300);f[k]=1;await fadeTo(0,450);await sz('k6g'+n);save();
  if(n<4)return;
  await fadeTo(1,900);await sleep(500);f.k6=4;healAll();placePlayer(11,4);await fadeTo(0,900);await sz('k6Nacht');save();
}
async function k6Boss(){
  await sz('k6Boss');
  if(await battle(['ungenannt'],{boss:1,noFlee:1,intro:'Die Ungenannten steigen aus dem Acker!'})!=='win')return;
  await sz('k6BossTot');
  await fadeTo(1,900);S.flags.k6=5;k6Tag();healAll();await go('dorf',13,9);await sz('k6Bann');save();
}
async function k6TobiSzene(){
  const f=S.flags;await sz('k6TobiA');
  sfx('hit');GL=now+900;K6SICHT=1;await sleep(900);await sz('k6TobiB');K6SICHT=0;
  if(await battle(['rittertobi'],{boss:1,noFlee:1,intro:'Ritter Tobi stürmt los!'})!=='win')return;
  await sz('k6TobiC');
  const r=await ask('Das Siegel glüht auf Tobis Brust. Was tut Kael?',['Ihm das Siegel abreißen','Ihn bitten, es selbst abzunehmen']);
  if(r===0){f.k6Tobi=1;await sz('k6Reissen')}
  else{await sz('k6Bitten');const ja=k6Zahl()>=4;f.k6Tobi=ja?2:3;await sz(ja?'k6BittenJa':'k6BittenNein')}
  f.k6=7;save();await k6Zug();
}
async function k6Zug(){
  const f=S.flags;
  await fadeTo(1,900);await sleep(500);healAll();placePlayer(11,3);S.dir=2;await fadeTo(0,900);
  await sz('k6Zug1');K6ZUG=now;const ms=singLied(0);await Promise.race([sleep(ms),sleep(2600)]);
  await Nar('„Schlaf, mein Licht, die Nacht ist lang...“');singLied(1);await sz('k6Zug2');await sleep(500);
  await fadeTo(1,1100);K6ZUG=0;f.k6End=1;k6Tag();await sleep(400);await fadeTo(0,800);
  await sz('k6Ende');await gainGear('k6band','Geschenk');save();
  if(!f.livGrab&&!f.k6Alt)await routeHinweis();
  await Nar(!f.livGrab?'Ziel: Grab sieben in den Hügelgräbern. Der Weg beginnt im Norden des Dorfs.':!f.turmTop?'Ziel: Die Spitze des Sternenturms am Bergpass.':'Ziel: die Kathedrale des Lichts in Aurenhall.');save();
}

/* ---------- Figuren und Dinge ---------- */
// Plätze der siebzehn Steine und wessen Name darauf steht. Die Gruben liegen dazwischen.
const K6_STEINE=(()=>{const P=[];for(const y of[6,8,10,12])for(const x of[3,5,7,15,17,19])if(!(x<9&&y<8)&&!K6_GRUBEN.some(q=>q[1]===x&&q[2]===y))P.push([x,y]);
  const l=[];for(const k of K6_ORT)for(const n of K6_NAMEN[k])l.push([k,n]);return l.map(([k,n],i)=>({k,n,nr:i,x:P[i][0],y:P[i][1],g:P[i][0]<11?(P[i][1]<9?'k6g1':'k6g3'):P[i][1]<9?'k6g2':'k6g4'}))})();
const k6SteinText=async s=>{const f=S.flags;
  if(!f['k6n_'+s.k]&&!f.k6End&&s.k!=='zaun')return Nar('Ein heller Stein ohne Namen.');
  await Nar(`„${s.n}“, steht auf dem Stein.`);
  if(s.k==='jorin')await Nar('Daneben steckt ein Hirtenstab. Jemand hat ein Band darumgebunden.');
  if(s.k==='zaun')await Nar('Eine kleine Schaufel hat hier die Erde festgeklopft. Man sieht jeden Schlag.');
};
const K6_VOLK=[['bertram','sbauer',9,12,'Siedler Bertram'],['hilde','sbaeuerin',13,12,'Siedlerin Hilde'],['harm','szimmer',9,14,'Zimmermann Harm'],['grete','muellerin',13,14,'Müllerin Grete'],['wenzel','salt',8,13,'Der alte Wenzel'],['lotte','smaedchen',14,13,'Lotte'],['ordenswa','wache',10,14,'Dorfwache']];
{const alt=ents;ents=function(){let a=alt();
  if(!k6Frei()||!S.flags.route)return a;const m=S.map,f=S.flags,n=k6N(),an=k6Aktiv();
  if(m==='hoehle'&&an)a=a.filter(e=>e.id!=='tomek');
  if(m==='hoehle'&&f.k6End)for(const e of a)if(e.id==='tomek')e.talk=()=>sz('k6Tomek2');
  if(m==='burg'&&(n>=5||f.k6Tobi))a=a.filter(e=>e.id!=='tobi');
  if(m==='dorf'){
    if(an&&n===1||k6AltDa()||an&&n===2){a=a.filter(e=>!(e.x===9&&e.y===6));a.push({id:'k6tomek',x:9,y:6,look:'tomek',talk:k6TomekTalk})}
    if(an&&n===2){
      for(const e of a){const k=K6_LEUTE[e.id];if(k&&!f['k6n_'+k])e.talk=k6Suche(k)}
      a=a.filter(e=>!(e.y===4&&e.x>8&&e.x<12&&!e.look)&&!(e.x===12&&e.y===10&&!e.look));
      const z=f.k6n_zaun?()=>Nar('Knöpfe, ein Kinderschuh, eine halbe Schere. Die Schnalle fehlt. Tomek trägt sie in der Tasche.'):k6Suche('zaun');
      a.push({id:'k6zaun',x:9,y:4,prop:'k6zaun',b:3,talk:z},{id:'k6zaun2',x:10,y:4,spot:1,talk:z},{id:'k6zaun3',x:11,y:4,spot:1,talk:z});
      a.push({id:'k6jorin',x:12,y:10,prop:'k6jorin',flach:1,talk:f.k6n_jorin?()=>Nar('Hier stand Jorin. Jetzt wachsen Blumen.'):k6Suche('jorin')});
    }
    const leute=new Set(K6_VOLK.map(v=>v[0]));
    if(an&&n>=3)a=a.filter(e=>!leute.has(e.id)||e.id==='ordenswa'&&n===5);
    if(an&&n===5){a=a.filter(e=>!['pit','marthe','dsied','dsied2','owneu1','owneu2'].includes(e.id));
      for(const[id,x,y,look,foe]of K6_RITTER)if(!f[id]){a=a.filter(e=>!(e.x===x&&e.y===y));a.push({id,x,y,look,foe,flag:id})}}
    if(f.k6End)for(const[id,k]of[['grete','k6nachGrete'],['bertram','k6nachBertram'],['hilde','k6nachHilde'],['lotte','k6nachLotte'],['ordenswa','k6nachWache']])for(const e of a)if(e.id===id)e.talk=()=>sz(k);
  }
  if(m==='lindenanger'){
    const lt=()=>Nar('Die Linde blüht. Es klingt, als würde der ganze Baum leise summen. Es sind nur Bienen.');
    a.push({id:'k6linde',x:4,y:6,prop:'k6linde',b:2,talk:lt},{id:'k6linde2',x:5,y:6,spot:1,talk:lt});
    const grub=n===3&&an;
    for(const s of K6_STEINE)if(n>3||f.k6End||f[s.g]&&s.k!=='zaun')a.push({id:'k6s'+s.nr,x:s.x,y:s.y,prop:'k6stein',nr:s.nr,leer:!f['k6n_'+s.k]&&!f.k6End&&s.k!=='zaun',talk:()=>k6SteinText(s)});
    if(grub)for(const[k,x,y]of K6_GRUBEN)if(!f[k])a.push({id:k,x,y,prop:'k6grube',talk:()=>k6Graben(k)});
    if(f.ge_m8===3||f.ge_m8w)a.push({id:'k6ansgar',x:7,y:6,prop:'k6stein',nr:4,talk:()=>Nar('„Ansgar“, steht auf dem Stein. Dieses Grab ist älter als die anderen. Der Schmied war der Erste unter der Linde.')});
    a.push({id:'k6schaufeln',x:16,y:3,prop:'k6schaufeln',talk:()=>Nar('Schaufeln und Hacken aus dem ganzen Dorf. An jedem Stiel hängt ein Zettel, wem sie gehören.')});
    if(n>=4||f.k6End)a.push({id:'k6feuer',x:9,y:6,fire:1,talk:campfire});
    const volk=(l,sh)=>{for(const[id,look,x,y,wer]of l)a.push({id:'k6v_'+id,x,y,look,...(sh?{shadow:true}:{}),talk:()=>say(wer,'...')})};
    if(grub){a.push({id:'k6tomek',x:9,y:10,look:'tomek',talk:()=>say('Tomek','Papa zuletzt. Dann hat er alle bei sich.')});
      const w=k6Gegraben();for(const[id,look,x,y,wer]of K6_VOLK.slice(0,w===1?1:w===2?3:w>=3?7:0))a.push({id:'k6v_'+id,x,y,look,talk:()=>say(wer,K6_GRABREDE[id])})}
    if(an&&n===4){a.push({id:'k6tomek',x:15,y:4,look:'tomek',talk:()=>Nar('Tomek schläft. Die Schaufel hält er fest wie ein Stofftier.')},{id:'k6boss',x:10,y:10,look:'ungenannt',talk:k6Boss},{id:'k6boss2',x:11,y:10,spot:1,talk:k6Boss})}
    if(an&&n===6){a.push({id:'k6tobi',x:11,y:10,look:'rittertobi',talk:k6TobiSzene});volk(K6_VOLK.slice(0,6).map(([id,l,,,w],i)=>[id,l,[9,13,14,10,16,15][i],[5,5,4,4,5,4][i],w]),K6SICHT);a.push({id:'k6tomek',x:12,y:5,look:'tomek',...(K6SICHT?{shadow:true}:{}),talk:()=>say('Tomek','Der steht auf Papa!')})}
    if(an&&n===7){volk(K6_VOLK.map(([id,l,,,w],i)=>[id,l,[16,18,15,17,6,19,3][i],[5,5,4,4,7,5,7][i],w]));a.push({id:'k6tomek',x:15,y:5,look:'tomek',talk:()=>say('Tomek','...')});
      // Der Zug: einer hinter dem anderen, zwei Reihen an Kael vorbei nach Norden
      if(K6ZUG)for(let i=0;i<8;i++){const p=16-((now-K6ZUG)/900+i*2)%16,y=Math.round(p),x=i%2?9:13;if(p<15&&p>.6)a.push({id:'k6z'+i,x,y,wx:0,wy:(p-y)*T,geh:{x:0,y:-1},look:'schatten',shadow:false,talk:()=>{}})}}
  }
  if(m==='dom'&&!f.aurelBoss){
    if(f.k6Tobi===1)a.push({id:'k6speer',x:9,y:10,prop:'k6speer',flach:1,talk:()=>sz('k6DomSpeer')});
    if(f.k6Tobi===3){a=a.filter(e=>!(e.y===7&&(e.x===10||e.x===11)));a.push({id:'k6domtobi',x:10,y:7,look:'rittertobi',talk:k6DomKampf},{id:'k6domtobi2',x:11,y:7,look:'ritter',talk:k6DomKampf})}
    if(f.k6Tobi===2&&f.k6Pforte||f.k6Tobi===4)a.push({id:'k6domfrei',x:f.k6Tobi===4?9:1,y:f.k6Tobi===4?7:12,look:'tobi',talk:()=>say('Knappe Tobi','Ich bleibe hier und passe auf die Tür auf. Das kann ich.')});
  }
  return a;
}}
const K6_GRABREDE={bertram:'Schwerer Boden. Ich habe ihn immer gelobt.',hilde:'Burkhard hat vorne gesät, Alwin hinten. Das sieht man an den Reihen.',harm:'Bretter habe ich genug. Es waren die für die nächsten Türen.',grete:'Merle hätte die Mühle bekommen sollen. Das steht auch am Balken.',wenzel:'In meinem Alter sieht man sich so einen Platz genau an. Er ist gut.',lotte:'Ich male auf jeden Stein eine Blume. Mit Kreide. Wenn es regnet, komme ich wieder.',ordenswa:'Offiziell stehe ich hier und verbiete es.'};

{const alt=onEnter;onEnter=async function(){
  const f=S.flags;
  if(k6Aktiv()&&S.map==='lindenanger'){
    if(k6N()===3&&!f.k6da){f.k6da=1;await sz('k6Anger');save()}
    if(k6N()===5&&k6RitterWeg()){f.k6=6;save()}
    if(k6N()===7&&!f.k6End){await k6Zug();return}
  }
  return alt();
}}
// Nach der letzten Rittergruppe ruft Tomek vom Anger
{const alt=onStep;onStep=async function(){
  if(k6Aktiv()&&k6N()===5&&S.map==='dorf'&&k6RitterWeg()&&!S.flags.k6ruf){S.flags.k6ruf=1;await sz('k6RitterFrei');save()}
  return alt()}}
// Während des Kapitels beginnt am Lagerfeuer kein eigenes Kapitel der Gefährten
{const alt=gkBereit;gkBereit=function(){return k6Aktiv()?null:alt()}}
TRAVEL.push(['lindenanger',11,1,()=>!!S.flags.k6End]);

/* ---------- Was danach anders ist: Grab sieben, die Nacht vor Aurenhall, die Kathedrale ---------- */
{const alt=livGrab;livGrab=async function(){if(k6Aktiv())return Nar('Ein alter Grabstein. Die Schrift ist von Moos überwachsen.');return alt()}}
{const alt=grabSieben;grabSieben=async function(){
  if(!k6Aktiv())return alt();
  await Nar('Grab sieben. Ein glatter, heller Stein, viel jünger als die anderen. Raureif liegt auf der Inschrift, mitten im Sommer.');return Nar('Die Erde vor dem Stein ist aufgebrochen. Am Rand wachsen weiße Blumen, die Kael noch nie gesehen hat.')}}
{const alt=routeDeny;routeDeny=async function(){
  const f=S.flags;
  if(k6Aktiv()){await Nar('Kael bleibt vor der Kathedrale stehen.');await K('Noch nicht. In Weidenau wartet Tomek.');await stepBack();return true}
  if(await alt())return true;
  if((f.k6||f.k6Skip)&&!f.vorNacht){await Nar('Es ist spät geworden. Vor den Mauern von Aurenhall schlägt die Gruppe ein letztes Lager auf.');await vorNacht();
    if(S.rb){S.rbRet.y=S.rbRet.map==='stadt'?6:S.rbRet.y;S.kapNeu=1;save();return true}// erst die Rückblenden, dann die Titelkarte (kapTick); Kael erwacht vor der Tür, nicht auf der Schwelle
    await kapJetzt();save()}
  return false}}
{const alt=domHelfer;domHelfer=async function(){
  const f=S.flags,vor=f.domHilfe;await alt();
  if(vor||f.k6Tobi!==2)return;
  await sz('k6DomAuf');f.k6Pforte=1;f.df3=1;S.items.trank=(S.items.trank||0)+2;await Nar('Erhalten: 2 Heiltränke.');save()}}
async function k6DomKampf(){
  await sz('k6DomTobi');
  if(await battle(['rittertobi'],{boss:1,noFlee:1,intro:'Ritter Tobi stürmt los!'})!=='win')return;
  S.flags.k6Tobi=4;await sz('k6DomFrei');save();
}

/* ---------- Ziele ---------- */
function k6Ziel(){
  if(!k6Aktiv())return null;
  const f=S.flags,n=k6N(),d=(id,t)=>({map:'dorf',id,t}),l=(id,t)=>({map:'lindenanger',id,t});
  if(n===1)return d('k6tomek','Ziel: Tomek in Weidenau finden');
  if(n===2){const o=[['muehle','grete'],['hilde','hilde'],['rieke','lotte'],['zaun','k6zaun'],['jorin','k6jorin']].find(x=>!f['k6n_'+x[0]]);
    return o?d(o[1],'Ziel: Die Namen der Toten von Weidenau finden'):d('k6tomek','Ziel: Mit Tomek zur Linde gehen')}
  if(n===3)return l((K6_GRUBEN.find(q=>!f[q[0]])||[])[0],'Ziel: Auf dem Lindenanger die Gräber ausheben');
  if(n===4)return l('k6boss','Ziel: Zur Linde. Vorher am Feuer rasten');
  if(n===5){const r=K6_RITTER.find(q=>!f[q[0]]);return r?d(r[0],'Ziel: Die Ritter in Weidenau aufhalten'):l('k6tobi','Ziel: Zum Lindenanger, südlich von Weidenau')}
  return l('k6tobi','Ziel: Den jungen Ritter auf dem Lindenanger aufhalten');
}
{const alt=mutterZiel;mutterZiel=function(){return k6Ziel()||alt()}}
const K6_HAUPT=['','Tomek ist allein nach Weidenau gelaufen, um seinen Vater zu begraben. Finde ihn.','Finde die Namen der Toten von Weidenau. Frag die Siedler und sieh dir an, was übrig geblieben ist.','Heb mit Tomek auf dem Lindenanger südlich von Weidenau die Gräber aus.','Unter der Linde stehen die Toten von Weidenau. Ruf sie bei ihren Namen.','Ritter des Ordens sind in Weidenau. Für sie ist jeder dort ein Schatten.','Auf dem Lindenanger steht ein junger Ritter zwischen den Gräbern.','Die Toten von Weidenau ziehen nach Norden.'];
{const alt=goalTeile;goalTeile=function(){const G=alt();
  if(k6Aktiv()){G.main=K6_HAUPT[k6N()]+(k6N()===2?' '+gT(`Gefunden: ${k6Zahl()} von ${K6_ORT.length}.`):'');
    if(k6N()===2){const w={muehle:['grete','Müllerin Grete hat Namen auf einem Balken gesehen.'],hilde:['hilde','Siedlerin Hilde kennt elf Namen auswendig.'],rieke:['lotte','Bei Lotte ist jemand mit Kreide auf die Wand gemalt.'],zaun:['k6zaun','Auf Bertrams Zaun liegt, was der Pflug gefunden hat.'],jorin:['k6jorin','In der Dorfmitte starb der Hirte Jorin.']};
      for(const k in w)if(!S.flags['k6n_'+k])G.side.push(nz('k6_'+k,w[k][1],{map:'dorf',id:w[k][0]}))}}
  else if(k6AltDa())G.side.push(nz('k6alt','In Weidenau steht Tomek mit einer Schaufel am Feldrand. Ein neues Kapitel wartet.',{map:'dorf',id:'k6tomek'}));
  return G}}

/* ---------- Abspann ---------- */
const K6_ABS={
 licht:()=>({n:'Weidenau',ton:'abend',p:[['haus',30],['graeber',150,{n:4}],['baum',250]],f:[],
   t:['Der Lindenanger bekam einen Zaun und ein Verbotsschild. Die Namen wurden aus den Steinen geschliffen. Nachts hört man dort manchmal jemanden sie wieder einritzen.','The linden green was given a fence and a sign forbidding entry. The names were ground from the stones. At night, you can sometimes hear someone carving them back in.']}),
 wahrheit:()=>({n:'Weidenau',ton:'tag',bg:['huegel'],p:[['baum',150],['graeber',90,{n:4,blumen:1}],['graeber',210,{n:4,blumen:1}]],f:[['tomek',150,'idle',0,1.5]],
   t:['Einmal im Jahr liest Weidenau die siebzehn Namen vor. Tomek ist als Letzter dran. Er sagt seinen auswendig, mit geschlossenen Augen.','Once a year, Weidenau reads the seventeen names aloud. Tomek goes last. He says his by heart, with his eyes closed.']}),
 nacht:()=>({n:'Weidenau',ton:'nacht',p:[['baum',150],['graeber',90,{n:4}]],f:[['sbaeuerin',200,'idle',1]],
   t:['In der langen Nacht brannte in Weidenau jeden Abend ein Licht unter der Linde. Hilde las die Namen vor, damit niemand mehr ohne einen gehen musste.','In the long night, a light burned beneath the linden in Weidenau every evening. Hilde read the names aloud, so that no one would ever have to go without one again.']})
};
K6_ABS.urteil=K6_ABS.wandel=K6_ABS.hain=K6_ABS.wahrheit;
const K6_TOBI={
 1:['Tobi hat man nie gefunden. Aber an der Straße nach Weidenau steht ein Grab, das keiner von den Siedlern gegraben hat. Jede Woche liegen frische Blumen darauf.','Tobi was never found. But by the road to Weidenau there is a grave that none of the settlers dug. Every week there are fresh flowers on it.'],
 2:['Tobi hat den Speer nicht abgegeben. Er steht damit am Tor von Weidenau und lässt jeden herein, der seinen Namen sagt.','Tobi never handed in his spear. He stands at the gate of Weidenau with it and lets in anyone who tells him their name.']};
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art),f=S.flags;if(!f.k6End||!K6_ABS[art])return T;
  const t=K6_TOBI[f.k6Tobi===4?2:f.k6Tobi],neu=[K6_ABS[art]()];
  if(t&&art!=='licht')neu.push({n:'Tobi',ton:'morgen',bg:['huegel'],p:f.k6Tobi===1?[['graeber',160,{n:1,blumen:1}]]:[['haus',40],['haus',220]],f:f.k6Tobi===1?[]:[['tobi',150,'idle']],t});
  T.splice(Math.min(2,T.length),0,...neu.map(x=>{I18N_D[x.t[0]]=x.t[1];return{...x,t:x.t[0]}}));return T}}

/* ---------- Tagebuch ---------- */
TB.push({k:'k6namen',w:f=>f.k6g4,n:'Siebzehn Steine',t:['Enna, Tilo, Hedwig, Marlis, Burkhard, Gisela, Dietlind, Hiltrud, Notburga, Frauke, Alwin. Merle, Eike, Klara. Gottlieb. Jorin. Linhart. Ich habe sie in Stein geritzt. Ich hätte sie fragen können, wie sie heißen. Damals.'],r:'Tomek hat das letzte Grab allein gegraben. Ich durfte die Laterne halten.'},
 {k:'k6tobi',w:f=>f.k6Tobi,n:'Der Junge mit dem Speer',t:['Er hat meine Sätze benutzt. Wort für Wort. Ich stand auf der anderen Seite und habe gehört, wie sie klingen.'],r:'Er hat den Speer richtig gehalten. Das hat mir am meisten wehgetan.'});

/* ---------- Englisch ---------- */
{const alt={};for(const k in K6_GRABREDE)alt[k]=1;
 const en={bertram:'Heavy soil. I always used to praise it.',hilde:'Burkhard sowed at the front, Alwin at the back. You can tell by the rows.',harm:'I’ve got plenty of boards. They were meant for the next doors.',grete:'Merle was supposed to get the mill. That’s on the beam, too.',wenzel:'At my age, you take a good look at a place like this. It’s a fine one.',lotte:'I’m drawing a flower on every stone. With chalk. When it rains, I’ll come back.',ordenswa:'Officially, I’m standing here forbidding it.'};
 for(const k in alt)I18N_D[K6_GRABREDE[k]]=en[k]}
wrEN({
 'Lindenanger':'Linden Green','Die Namen von Weidenau':'The Names of Weidenau','Aurenhall':'Aurenhall','Kapitel 6 · Die Namen von Weidenau':'Chapter 6 · The Names of Weidenau','Kapitel 10 · Aurenhall':'Chapter 10 · Aurenhall',
 'Schar der Ungenannten':'Host of the Unnamed','Ritter Tobi':'Sir Tobi','Viele Stimmen':'Many Voices','Weidenau':'Weidenau','Tobi':'Tobi',
 'Wer war ich?':'Who was I?','Hier unten sagt keiner Guten Morgen.':'Nobody says good morning down here.','Der Pflug. Schon wieder der Pflug.':'The plow. The plow again.',
 'Für das Licht!':'For the Light!','Bleib weg von mir!':'Stay away from me!','Kael hätte keine Angst gehabt!':'Kael wouldn’t have been afraid!',
 'Eine Schar echter Schatten. Sie steigt aus Äckern, unter denen niemand etwas vermutet.':'A host of true shadows. It rises from fields where no one suspects a thing.',
 'Die Toten von Weidenau. Der Orden hat sie untergepflügt und ihre Namen verboten. Sie wollten nie kämpfen. Sie wollten gerufen werden.':'The dead of Weidenau. The Order plowed them under and forbade their names. They never wanted to fight. They wanted to be called.',
 'Ritter Tobi, der jüngste Siegelträger des Ordens. Man sagt, er habe seine Weihe in drei Tagen bekommen.':'Sir Tobi, the Order’s youngest seal-bearer. They say he was consecrated within three days.',
 'Tobi, Knappe auf der Sonnenburg. Er wollte ein Siegel, um jeden Schatten zu sehen. Dann sah er nichts anderes mehr.':'Tobi, a squire at Sunhold Castle. He wanted a seal so he could see every shadow. Then he saw nothing else.',
 'Die vielen Köpfe heben sich. »Sag es. Sag, wie wir hießen.«':'The many heads rise. “Say it. Say what we were called.”','Tobis Speer zittert. »Warum fällst du nicht um? Bei Kael sind sie immer umgefallen!«':'Tobi’s spear is shaking. “Why won’t you fall? They always fell for Kael!”',
 'Ich war... ich war...':'I was... I was...','Danke. So hieß ich.':'Thank you. That was my name.','Halt still! Bitte halt still!':'Hold still! Please hold still!','Ich habe doch alles richtig gemacht...':'But I did everything right...',
 'Namen rufen':'Call the Names','Kael ruft Namen, die {er|sie} in Weidenau gefunden hat. Die Ungenannten verlieren Kraft und setzen aus.':'Kael calls out names {he|she} found in Weidenau. The Unnamed lose strength and skip a turn.',
 'Etwas in der Schar hebt den Kopf. Es kennt diesen Namen.':'Something in the host raises its head. It knows that name.','Alle haben ihren Namen wieder. Was noch steht, ist nur Dunkelheit.':'They all have their names back. What still stands is only darkness.','Wieder lösen sich Gestalten aus der Schar und treten zurück.':'Again, figures break away from the host and step back.','Die Schar lauscht. Sie greift nicht an.':'The host listens. It doesn’t attack.',
 'Neues Spiel+: Das Kapitel „Die Namen von Weidenau“ spielen?':'New Game+: Play the chapter “The Names of Weidenau”?','Tomek braucht Hilfe. Das Kapitel „Die Namen von Weidenau“ jetzt spielen?':'Tomek needs help. Play the chapter “The Names of Weidenau” now?','Ihm helfen':'Help him','Später':'Later',
 'Finde die Namen der Toten':'Find the names of the dead','Mit Tomek zur Linde gehen und graben?':'Go to the linden with Tomek and dig?','Mit Tomek zur Linde gehen und graben? Jeder weitere Name wird später helfen.':'Go to the linden with Tomek and dig? Every further name will help later on.','Zur Linde gehen':'Go to the linden','Erst weitersuchen':'Keep searching first',
 'Die Ungenannten steigen aus dem Acker!':'The Unnamed rise from the field!','Ritter Tobi stürmt los!':'Sir Tobi charges!',
 'Das Siegel glüht auf Tobis Brust. Was tut Kael?':'The seal glows on Tobi’s chest. What does Kael do?','Ihm das Siegel abreißen':'Tear the seal off him','Ihn bitten, es selbst abzunehmen':'Ask him to take it off himself',
 '„Schlaf, mein Licht, die Nacht ist lang...“':'“Sleep, my light, the night is long...”','Band der siebzehn Knoten':'Band of Seventeen Knots',
 'Ziel: Grab sieben in den Hügelgräbern. Der Weg beginnt im Norden des Dorfs.':'Goal: Grave seven in the barrows. The path begins north of the village.','Ziel: Die Spitze des Sternenturms am Bergpass.':'Goal: The top of the star tower at the mountain pass.','Ziel: die Kathedrale des Lichts in Aurenhall.':'Goal: the Cathedral of Light in Aurenhall.',
 'Ein heller Stein ohne Namen.':'A pale stone without a name.','Daneben steckt ein Hirtenstab. Jemand hat ein Band darumgebunden.':'A crook stands beside it. Someone has tied a ribbon around it.','Eine kleine Schaufel hat hier die Erde festgeklopft. Man sieht jeden Schlag.':'A small shovel patted down the earth here. You can see every stroke.',
 'Knöpfe, ein Kinderschuh, eine halbe Schere. Die Schnalle fehlt. Tomek trägt sie in der Tasche.':'Buttons, a child’s shoe, half a pair of scissors. The buckle is gone. Tomek has it in his pocket.','Hier stand Jorin. Jetzt wachsen Blumen.':'This is where Jorin stood. Now there are flowers.',
 'Die Linde blüht. Es klingt, als würde der ganze Baum leise summen. Es sind nur Bienen.':'The linden is in bloom. It sounds as if the whole tree were humming softly. It’s only bees.','„Ansgar“, steht auf dem Stein. Dieses Grab ist älter als die anderen. Der Schmied war der Erste unter der Linde.':'The stone reads “Ansgar”. This grave is older than the others. The smith was the first beneath the linden.',
 'Schaufeln und Hacken aus dem ganzen Dorf. An jedem Stiel hängt ein Zettel, wem sie gehören.':'Shovels and hoes from all over the village. Every handle has a tag saying whose it is.','Papa zuletzt. Dann hat er alle bei sich.':'Papa goes last. Then he’ll have everyone with him.','Tomek schläft. Die Schaufel hält er fest wie ein Stofftier.':'Tomek is asleep. He’s holding the shovel tight like a stuffed toy.','Der steht auf Papa!':'He’s standing on Papa!',
 'Ich bleibe hier und passe auf die Tür auf. Das kann ich.':'I’ll stay here and watch the door. That much I can do.','Noch nicht. In Weidenau wartet Tomek.':'Not yet. Tomek is waiting in Weidenau.','Es ist spät geworden. Vor den Mauern von Aurenhall schlägt die Gruppe ein letztes Lager auf.':'It has grown late. Outside the walls of Aurenhall, the party makes camp one last time.',
 'Ziel: Tomek in Weidenau finden':'Goal: Find Tomek in Weidenau','Ziel: Die Namen der Toten von Weidenau finden':'Goal: Find the names of the dead of Weidenau','Ziel: Mit Tomek zur Linde gehen':'Goal: Go to the linden with Tomek','Ziel: Auf dem Lindenanger die Gräber ausheben':'Goal: Dig the graves on the linden green','Ziel: Zur Linde. Vorher am Feuer rasten':'Goal: To the linden. Rest at the fire first','Ziel: Die Ritter in Weidenau aufhalten':'Goal: Stop the knights in Weidenau','Ziel: Zum Lindenanger, südlich von Weidenau':'Goal: To the linden green, south of Weidenau','Ziel: Den jungen Ritter auf dem Lindenanger aufhalten':'Goal: Stop the young knight on the linden green',
 'Tomek ist allein nach Weidenau gelaufen, um seinen Vater zu begraben. Finde ihn.':'Tomek has run off to Weidenau alone to bury his father. Find him.','Finde die Namen der Toten von Weidenau. Frag die Siedler und sieh dir an, was übrig geblieben ist.':'Find the names of the dead of Weidenau. Ask the settlers and look at what was left behind.','Heb mit Tomek auf dem Lindenanger südlich von Weidenau die Gräber aus.':'Dig the graves with Tomek on the linden green south of Weidenau.','Unter der Linde stehen die Toten von Weidenau. Ruf sie bei ihren Namen.':'The dead of Weidenau stand beneath the linden. Call them by their names.','Ritter des Ordens sind in Weidenau. Für sie ist jeder dort ein Schatten.':'Knights of the Order are in Weidenau. To them, everyone there is a shadow.','Auf dem Lindenanger steht ein junger Ritter zwischen den Gräbern.':'A young knight stands among the graves on the linden green.','Die Toten von Weidenau ziehen nach Norden.':'The dead of Weidenau are heading north.',
 'Müllerin Grete hat Namen auf einem Balken gesehen.':'Miller Grete has seen names on a beam.','Siedlerin Hilde kennt elf Namen auswendig.':'Settler Hilde knows eleven names by heart.','Bei Lotte ist jemand mit Kreide auf die Wand gemalt.':'Somebody is drawn in chalk on Lotte’s wall.','Auf Bertrams Zaun liegt, was der Pflug gefunden hat.':'What the plow turned up lies on Bertram’s fence.','In der Dorfmitte starb der Hirte Jorin.':'Jorin the shepherd died in the middle of the village.','In Weidenau steht Tomek mit einer Schaufel am Feldrand. Ein neues Kapitel wartet.':'Tomek is standing at the edge of the field in Weidenau with a shovel. A new chapter awaits.',
 'Siebzehn Steine':'Seventeen Stones','Enna, Tilo, Hedwig, Marlis, Burkhard, Gisela, Dietlind, Hiltrud, Notburga, Frauke, Alwin. Merle, Eike, Klara. Gottlieb. Jorin. Linhart. Ich habe sie in Stein geritzt. Ich hätte sie fragen können, wie sie heißen. Damals.':'Enna, Tilo, Hedwig, Marlis, Burkhard, Gisela, Dietlind, Hiltrud, Notburga, Frauke, Alwin. Merle, Eike, Klara. Gottlieb. Jorin. Linhart. I carved them into stone. I could have asked them their names. Back then.','Tomek hat das letzte Grab allein gegraben. Ich durfte die Laterne halten.':'Tomek dug the last grave by himself. I was allowed to hold the lantern.',
 'Der Junge mit dem Speer':'The Boy with the Spear','Er hat meine Sätze benutzt. Wort für Wort. Ich stand auf der anderen Seite und habe gehört, wie sie klingen.':'He used my words. One by one. I stood on the other side and heard what they sound like.','Er hat den Speer richtig gehalten. Das hat mir am meisten wehgetan.':'He was holding the spear right. That hurt the most.'
});
fRegel('Aufgeschrieben: {0}.','Written down: {0}.');fRegel('Namen gefunden: {0} von {1}','Names found: {0} of {1}');fRegel('Gefunden: {0} von {1}.','Found: {0} of {1}.');fRegel('„{0}“, steht auf dem Stein.','The stone reads “{0}”.');fRegel('{0} ruft: »{1}«','{0} calls out: “{1}”');fRegel('»{0}!«','“{0}!”');
