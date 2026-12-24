// Sunseal · Die Jagd auf die Schattenreiter: Spuren vom Wachturm über das Irrmoor und Aurenhall bis nach Kessel
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach lagerfeuer.js, vor start.js).
/* Lore: Die Schattenreiter sind Ritter der Krone, deren Namen man aus den Listen strich. Um sie darf keiner weinen.
   Die sechste Schwadron sollte 782 die Straßen um Kessel sperren. Rittmeister Roderich kehrte um und wollte helfen. Er kam nie an.
   Wer sie aufhielt, sagt das Spiel nicht offen (Kerben von Zähnen an der Lanze, Nox legt die Ohren an).
   S.flags.rj: 1 Auftrag von Rudger, 2 Eis in den Hufspuren, 3 Lanze im Moor, 4 Namen von Walburga, 5 Rittmeister besiegt.
   S.flags.rjW: 1 Namen vorgelesen (Roderichs Reiter finden Ruhe, danach kommt nur ganz selten ein älterer Reiter allein), 2 vernichtet (die übrigen reiten einzeln weiter). */

/* ---------- Zustand ---------- */
const rjAktiv=()=>!!S&&!S.tt&&!S.rb&&S.chap>=2&&!!S.flags.hirte&&!S.flags.route&&!S.flags.endB&&!S.flags.endA&&!S.flags.lichtWeg;
const rjN=()=>(S&&S.flags.rj)||0;
const rjSet=n=>{S.flags.rj=n;save()};
const rjKesselOk=()=>S.flags.kessel||S.chap>=3;
RISS_K.reiter='Dreizehn Männer haben Nein gesagt. Mir hat nie jemand erzählt, dass man das kann.';

/* ---------- Belohnungen ---------- */
EQ.rjsporen={n:'Roderichs Sporen',s:'r',who:FQ_ALLE,atk:2,spd:5};
EQ.nachteisen={n:'Nachteisen',s:'r',who:FQ_ALLE,atk:5,def:2};
for(const k of['rjsporen','nachteisen'])RZ_NO.add(k);

/* ---------- Aussehen ---------- */
LK.walburga={hair:'#d4d0d8',hs:'long',fem:1,skin:'#e6c2a6',a:{t:'robe',c:'#4a6480',trim:'#d8c890',sash:'#8a3a3a'}};
NF.walburga={f:'dutt',auge:'weich',iris:'#5a7a9a',alt:2,schal:'#b8a890',schuerze:'#e4dccc'};
LK.walburgas={...LK.walburga,a:{t:'robe',c:'#1c1a24',trim:'#5a566a',sash:'#2a2834'}};
NF.walburgas={...NF.walburga,schal:'#2e2a38',schuerze:null};
nfAnmelden('walburga');nfAnmelden('walburgas');
LK.rittmeister={mon:'rittmeister',dog:1,body:'#8e9ab8',dark:'#3a4260'};
PORT['Näherin Walburga']='walburga';

// Der Rittmeister: fahles Pferd mit Rosspanzer, zerbrochener Federbusch, zerrissene Fahne an der Lanze
function gbRittmeister(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#8e9ab8','#12142e','#f4faff'),f=gbRamp('#59648a','#10122a','#c8d8ff'),ru=gbRamp('#56607c','#0a0c1c','#e8f0ff'),um=gbRamp('#2c3f78','#080a1e','#90a8f0'),
    go=gbRamp('#a88a4a','#1a1420','#fff0b8'),mh=['#e8f4ff','#b8ccf0'],ey='#a8f0ff',X=st?4:hu?-3:0,y=hu?2:q,ff=fr?1:0,la=st&&fr?3:0,ho=ca?-5:0;
  const huf=(x0,x1,x2,ra,h=0)=>{M.kette([[x0,45,3.8],[x1,51+h,2.2],[x2,57+h,1.6]],ra);M.v([[x2-2,56.4+h],[x2+2,56.4+h],[x2+3.6,60+h],[x2-2,60+h]],gbRamp('#2c3048'));for(const d of[-3,0,3])M.ln(x2+d,56+h,x2+d*1.7,51+h-ff,mh[1])};
  // Schweif aus Reif
  for(const[a,b]of[[3,48],[6,56],[1,40],[10,58]])M.kette([[20,35,3],[11,37+q,2.6],[a-ff,b+q,.6]],a%2?mh[1]:f,null,0);
  huf(28,31+la,28+la*2,f);huf(54,60+X,62+X,f,ho);
  // Leib mit sichtbaren Rippen
  M.ruck(X*.6,y*.6);M.g(26,38,50,38+ho*.4,8,8.6,r);M.k(25,38,8.2,8.6,r,null,0);M.k(51,39+ho*.4,8,8.8,r,null,0);for(const x of[30,34,38,42]){M.kette([[x,39,.7],[x-1.4,42.6,.7],[x,45.6,.5]],f[1],null,0);M.ln(x+1,40,x,44,r[5])}
  M.ruck();huf(24,19-la,23-la*2,r);if(st||ca)M.kette([[52,44+ho*.4,3.6],[62,44+ho,2.2],[63,52+ho,1.6]],r);else huf(51,52,51,r);
  // Hals, Kopf, Mähne
  M.ruck(X,y+(st?2:0)+ho);M.g(53,35,63,20,7.2,4.4,r);for(let i=0;i<7;i++){const a=49+i*2.3,b=31-i*3.2;M.kette([[a,b,2.4],[a-6,b-1,1.6],[a-11-ff,b+1+(i%2)*3,.5]],mh[i%2],null,0)}
  M.k(65,18,5,4.6,r);M.g(66,19,74,26,4,2.6,r);M.v([[61,16],[64,15],[61,8]],r);M.v([[65,14],[68,15],[67,8]],r);
  // Rossstirn mit kleiner Krone, Brustpanzer
  M.v([[64,13],[69,16],[75,23],[72,24],[66,20]],ru);M.ln(66,15,73,23,go[4]);M.v([[64,12],[65,7],[67,10],[69,6],[70,10],[72,9],[70,15]],go);
  M.v([[48,33],[57,29],[60,36],[55,45],[48,44]],ru);M.kette([[48,33,.8],[57,29,.8]],go,null,0);M.k(54,37,2,2,go);M.p(54,37,ey);
  M.p(74,26,'#0a0c1c',2,1);if(!zu){M.k(68.4,18.6,1.7,1.4,ey,null,0);M.p(68,18,'#ffffff')}M.ln(71,26,60,30,go[4]);M.ln(60,30,47,30,go[4]);if(st||ca)for(const[a,b]of[[78,28],[81,26]])M.k(a+ff,b,1.6,1.1,mh[0],null,0);
  // Umhang in königlichem Blau, unten zerfetzt
  M.ruck(X,y+ho*.5);M.v([[34,8],[43,8],[42,28],[37,42],[31,38],[27,47+q],[22,37],[15,44-q],[14,32],[7,33+q],[18,20]],um,(x,yy)=>(x+(yy>>2))%6===0?-.2:0);M.ln(34,10,19,22,go[3]);
  // Satteldecke mit Krone, Bein, Harnisch
  M.v([[31,30],[47,30],[49,42],[44,46],[40,43],[36,47],[32,43]],um);M.ln(32,41,48,41,go[4]);M.v([[35,38],[35,34],[37,36],[38.5,33],[40,36],[42,34],[42,38]],go);M.kette([[43,28,4],[48,34,3.2],[47,42,2.6]],ru);M.v([[44,42],[50,42],[54,45],[45,46]],ru);
  M.v([[33,10],[47,10],[48,20],[45,29],[35,29],[33,20]],ru);M.ln(41,11,42,28,ru[1]);M.kette([[34,22,.8],[46,22,.8]],go,null,0);
  // durchbohrter Harnisch: Licht dringt heraus
  M.k(38.6,16,2,2.4,'#0a0c1c',null,0);M.k(38.6,16,1,1.4+ff*.3,ey,null,0);M.ln(38,18,37,21,'#0a0c1c');M.ln(40,14,42,12,'#0a0c1c');
  // Helm mit abgebrochenem Federbusch
  for(const[a,b,c]of[[30,-4,2.4],[27,1,2.2],[25,6,1.4]])M.kette([[39,-5,2],[34,-7+ff,2.2],[a-ff,b,c*.5]],gbRamp('#9a3a44','#1a0a18','#ffc0b8'));M.kette([[41,-5,1.4],[42,-9,1.1]],gbRamp('#9a3a44','#1a0a18','#ffc0b8'));
  M.k(41,3,6.4,7.2,ru);M.kette([[35,-1,.9],[41,-3,.9],[47,-1,.9]],go,null,0);M.v([[40,1.4],[48,.8],[47,3.8],[41,4]],'#05060e');if(!zu){M.p(42,2.2,ey,2,1);M.p(45,2,ey,2,1)}for(const x of[42,44,46])M.p(x,6,'#0a0c1c',1,2);
  // Lanze mit zerrissener Fahne der sechsten Schwadron
  const lz=(a,b,c,d)=>{const n=Math.hypot(c-a,d-b),u=(c-a)/n,v=(d-b)/n,P=(l,s)=>[a+u*l-v*s,b+v*l+u*s],w=-1;M.v([P(n-3,0),P(n-5,-9*w),P(n-9,-15*w-ff),P(n-11,-9*w),P(n-15,-13*w+ff),P(n-17,-6*w),P(n-18,0)],um);M.k(...P(n-9,-5*w),1.8,1.8,go);
    M.g(a,b,c,d,1.1,1,gbRamp('#6a5a4a','#120c14'));M.v([[c-v*2.8,d+u*2.8],[c+u*11,d+v*11],[c+v*2.8,d-u*2.8],[c-u*2,d-v*2]],gbRamp('#c0dcf8','#1a1838','#ffffff'));M.ln(c,d,c+u*8,d+v*8,'#ffffff')};
  if(st){lz(28,22,68,17);M.kette([[36,13,4],[36,20,3],[46,20,2.4]],ru)}else if(ca){lz(46,26,60,-4);M.kette([[36,13,4],[44,18,3],[53,10,2.4]],ru)}else{lz(50,42,55,-7);M.kette([[36,13,4],[42,20,3],[52,20,2.4]],ru)}
  M.k(35,12,4.8,4,ru);M.kette([[31,12,.8],[35,15,.8],[39,13,.8]],go,null,0);
  return M.aus(L);
}
GB_BILD.rittmeister=gbRittmeister;

// Hufspuren voller Eis und die Lanze im Moor
ORT_BILD.eisspur=function(R,x,y){
  const p=.5+.5*Math.sin(now/700);
  for(const[a,b]of[[-14,2],[-5,8],[4,1],[13,7],[22,0]]){R(x+a,y+b,6,6,'#2e2a26');R(x+a+1,y+b,4,5,'#8ab4d8');R(x+a+2,y+b+2,2,4,'#2e2a26');R(x+a+1,y+b,2,1,'#f0faff')}
  if(!rjN()||rjN()>1)return;R(x+6,y+6,1,4,'#c8a850');R(x+10,y+6,1,4,'#c8a850');R(x+7,y+5,3,1,'#c8a850');
  g.save();g.globalAlpha=p;R(x+8,y+2,1,3,'#ffffff');R(x+7,y+3,3,1,'#ffffff');g.restore();
};
ORT_BILD.reiterlanze=function(R,x,y){
  const w=Math.round(Math.sin(now/900));
  R(x+2,y+13,12,3,'#1c2018');R(x+4,y+12,8,2,'#a8c8e0');
  for(let i=0;i<38;i++){const X=x+7+Math.round(i*.12);R(X-1,y+13-i,1,1,'#14101a');R(X,y+13-i,1,1,'#7a6a58');R(X+1,y+13-i,1,1,'#14101a')}
  R(x+10,y-30,5,6,'#14101a');R(x+11,y-32,3,7,'#c0dcf8');R(x+12,y-34,1,3,'#ffffff');
  // steif gefrorener Wimpel
  R(x-4,y-24,15,9,'#101430');R(x-3,y-23,14,7,'#2c3f78');R(x-3,y-23,14,1,'#8aa4e0');R(x-6,y-21+w,3,2,'#2c3f78');R(x-5,y-17,2,2,'#2c3f78');R(x+3,y-21,3,3,'#a88a4a');
  for(const a of[-2,2,6])R(x+a,y-15,1,3,'#d8ecff');
};

/* ---------- Gegner ---------- */
Object.assign(EN,{
  rittmeister:{boss:1,real:1,lvS:1,n:'Rittmeister Roderich',tn:'Rittmeister Roderich',look:'rittmeister',hp:950,atk:28,def:12,mag:20,spd:12,xp:700,g:0,wk:'licht',rs:'eis',
    lines:['Macht den Weg frei!','Schwadron, Linie halten!','Hört ihr sie nicht rufen?']}
});
Object.assign(LORE,{rittmeister:['Der Anführer der Schattenreiter. Er griff nach der Krone und wurde zu Eis. So steht es in den Büchern des Ordens.','Roderich, Rittmeister der sechsten Schwadron. Er sollte zusehen, wie Kessel brennt. Er ist umgekehrt.']});
LORE.schattenreiter[1]='Reiter der Krone, deren Namen man aus den Listen strich. Um sie durfte keiner weinen. Darum reiten sie noch, manche seit vielen Generationen.';
FAEH.rittmeister=[
  {gross:1,n:['Ritt nach Kessel','Ride to Kessel'],a:'alle',m:1.35,fx:'wucht',c:['#a8f0ff','#5a7ac8'],v:['hebt die Lanze. Aus dem Nebel antwortet Hufschlag.','raises the lance. Hoofbeats answer from the mist.']},
  {n:['Kalter Stahl','Cold Steel'],a:'hieb',m:1.3,b:['schwach',2],fx:'eis',c:['#d8f4ff']},
  {n:['Linie halten','Hold the Line'],a:'selbst',b:['def',2],g:.6,c:['#8aa4e0']},
  {n:['Nachtsturm','Night Storm'],a:'alle',mag:1,m:.7,st:['blind',.25,2],fx:'finster',c:['#1e1830','#5a7ac8']},
  {n:['Ruf der Schwadron','Call of the Squadron'],a:'ruf',wer:['schattenreiter'],max:1,ph:2,g:2,c:['#1e1a30','#a8f0ff']}];
PHASE.rittmeister=['Roderich reißt sein Pferd herum. Eis kriecht über den Boden. »Sie brennen, und ihr steht mir im Weg!«'];
BOSSRUF.rittmeister=['Wir hätten früher umkehren müssen. Nur eine Stunde früher!','Reitet weiter... auch ohne mich...'];
BA_FARBE.rittmeister=['#a8f0ff','#141c44'];
BA_BILD.rittmeister={
  // Die ganze Schwadron jagt an der brennenden Silhouette von Kessel vorbei durch die Gruppe
  async 'Ritt nach Kessel'(e,z){
    ulBuehne(4300,['#04060f','#16204a','#c85a28'],['#2a2c40','#080a14'],(k,a)=>{ulMond(48,26,17,a,['#e8f4ff','#b0c4e8','#7aa0f0']);baHaeuser('#0a0a14',a*.95,1);baWolken('#1a1c30',a*.5,7,16);g.globalAlpha=a});
    await baLaden(e,'#a8f0ff',900);shake(7,1900*spdF());baGrollen();
    const Z=Array.from({length:12},(_,i)=>({y:58+i*8.5,d:(i*53%12)/12*.36,s:i}));
    for(const t of Z)ulBild(2100,k=>{const q=(k-t.d)/.6;if(q<=0||q>=1)return;const x=-70+q*(W+130),y=t.y-Math.abs(Math.sin(q*26+t.s))*5;
      g.save();g.globalAlpha=.3;for(const d of[26,48,70]){g.fillStyle='#a8d8ff';g.fillRect(Math.round(x-d),Math.round(y+14+d%7),20,1);g.fillRect(Math.round(x-d+8),Math.round(y+24-d%5),14,1)}g.restore();
      fig({...LK.reiter,pose:'strike',fr:Math.floor(q*22+t.s)%2,sw:0,eye:'open'},Math.round(x),Math.round(y),1,{hd:1,alpha:.94})},0);
    await sleep(760);e.pose='strike';e.run=1;await baHin(e,z.mx-34,z.my,330,EASE.i);e.run=0;
    baEin(z,z.mx,z.my,'#a8f0ff',['#ffffff','#a8f0ff','#5a7ac8','#c8dcff'],19,'#d8f4ff');for(const m of z.ziele){const[x,y]=pF(m);ulSchnitt(x,y-16,.08,'#a8f0ff',4,520)}
    ulRisse(z.mx,z.my,1300,'#a8f0ff',12,130);await sleep(1050);await baHeim(e,420)}};

/* ---------- Texte ---------- */
const rjHat=id=>()=>has(id),rjOhne=id=>()=>!has(id);
szNeu({
 rjAuftrag:[['','Rudger hat dunkle Ringe unter den Augen. Vor ihm liegt ein Blatt voller Striche, einer für jede Nacht.','Rudger has dark circles under his eyes. In front of him lies a sheet covered in marks, one for every night.'],
  ['Rudger','Hört Ihr nachts auch Pferde?','Do you hear horses at night, too?'],
  ['K','Schattenreiter. Wir sind ihnen schon begegnet.','Shadow Riders. We’ve met them before.',()=>!!S.flags.reiter1],
  ['K','Schattenreiter. Der Orden warnt vor ihnen.','Shadow Riders. The Order warns about them.',()=>!S.flags.reiter1],
  ['Rudger','Jede Nacht, immer zur selben Stunde. Sie kommen von Norden, reiten am Turm vorbei und dann nach Süden. Mein Vater kannte noch einzelne. Das hier ist ein ganzer Zug.','Every night, always at the same hour. They come from the north, pass the tower and ride on south. In my father’s day there was one here and there. This is a whole column.'],
  ['Rudger','Schatten streunen. Die hier halten Reihe. Jemand führt sie an.','Shadows stray. These keep ranks. Someone is leading them.'],
  ['K','Dann finde ich ihren Anführer. Ohne ihn ist der Spuk vorbei.','Then I’ll find their leader. Without him, this haunting is over.'],
  ['Rudger','Am Grenzweg, an der Straße nach Süden, steht Eis in den Hufspuren. Auch mittags. Fangt dort an.','On the Border Road, by the way south, there’s ice in the hoofprints. Even at noon. Start there.']],
 rjSpur:[['','Hufabdrücke, tief in die Erde gedrückt. In jedem steht Eis, und es taut nicht.','Hoofprints, pressed deep into the earth. There is ice in every one, and it isn’t melting.'],
  ['','In einem steckt ein Hufeisen. Kael kratzt den Frost ab. Darunter ist eine kleine Krone eingeschlagen.','A horseshoe is stuck in one of them. Kael scrapes off the frost. Beneath it, a small crown is stamped into the iron.'],
  ['Cassian','Das ist der Stempel der königlichen Ställe. Mein Pferd trägt denselben.','That’s the mark of the royal stables. My horse carries the same one.',rjHat('cassian')],
  ['K','Dann haben die Schatten Pferde des Königs gestohlen.','Then the shadows have stolen the King’s horses.',()=>S.seal],
  ['K','Das waren einmal Pferde des Königs. Und Ritter des Königs.','These were the King’s horses once. And the King’s knights.',()=>!S.seal],
  ['Brann','Wer ein Pferd klaut, beschlägt es nicht so sauber. Der Schmied hat seine Leute gemocht.','Nobody who steals a horse shoes it this neatly. That smith was fond of his people.',rjHat('brann')],
  ['','Die Spuren ziehen weiter nach Süden. Nur ein einzelnes Pferd ist abgebogen, nach Westen ins Irrmoor.','The tracks lead on to the south. Only a single horse has turned off, west into the Misty Bog.']],
 rjTag:[['','Eine Lanze steckt im Moor. Der Wimpel daran ist steif gefroren. Ringsum sind frische Hufspuren, immer im Kreis.','A lance is stuck in the bog. Its pennant is frozen stiff. All around it are fresh hoofprints, circling and circling.'],
  ['K','Hier kommt nachts jemand her. Dann warten wir am Lagerfeuer, bis es dunkel ist.','Someone comes here at night. Then we’ll wait by the campfire until dark.']],
 rjMoor:[['','Neben der Lanze hält ein einzelner Reiter. Er bewegt sich nicht. Er hält Wache.','A single rider waits beside the lance. He doesn’t move. He is standing guard.'],
  ['','Dann sieht er die Sonne auf Kaels Brust.','Then he sees the sun on Kael’s chest.']],
 rjMoor2:[['','Bevor der Reiter zerfällt, hebt er die Hand an den Helm. Es ist ein Gruß.','Before the rider crumbles, he raises a hand to his helmet. It is a salute.'],
  ['Lyra','Er hat gegrüßt, Kael. Warum grüßt ein Schatten?','He saluted, Kael. Why would a shadow salute?',rjHat('lyra')],
  ['','Kael taut den Wimpel mit den Händen auf. „Sechste Schwadron der Königlichen Reiter.“ Darunter war ein Name gestickt. Jemand hat die Fäden herausgezogen.','Kael thaws the pennant in both hands. “Sixth Squadron of the Royal Riders.” A name was stitched below it. Someone has pulled out the threads.'],
  ['Cassian','Sechste? Es gibt fünf Schwadronen. Es gab immer nur fünf.','Sixth? There are five squadrons. There have only ever been five.',rjHat('cassian')],
  ['','Tiefe Kerben ziehen sich durch den Schaft der Lanze. Nox riecht daran und legt die Ohren an.','Deep notches run through the shaft of the lance. Nox sniffs at them and flattens his ears.',rjHat('wolf')],
  ['','Am Saum sitzt ein winziges W, sauber mit blauem Garn genäht.','On the hem sits a tiny W, neatly sewn in blue thread.'],
  ['K','Die Fahnen der Krone werden alle in Aurenhall genäht. Suchen wir dieses W.','All the Crown’s banners are sewn in Aurenhall. Let’s find this W.']],
 rjWal0:[['Näherin Walburga','Fahnen, Wimpel, Decken für die Siedler. Ich nähe alles, was der König bezahlt.','Banners, pennants, blankets for the settlers. I sew whatever the King pays for.']],
 rjWal:[['','Eine alte Frau säumt eine Sonnenfahne. Kael hält ihr den Wimpel hin. Die Nadel bleibt in der Luft stehen.','An old woman is hemming a sun banner. Kael holds out the pennant. The needle stops in midair.'],
  ['Näherin Walburga','Wo habt Ihr das her?','Where did you get that?'],
  ['K','Von einem Schattenreiter im Irrmoor.','From a Shadow Rider in the Misty Bog.'],
  ['Näherin Walburga','Die sechste Schwadron. Dreizehn Mann. Mein Roderich war ihr Rittmeister.','The Sixth Squadron. Thirteen men. My Roderich was their captain.'],
  ['Cassian','In den Listen steht keine sechste Schwadron.','There’s no Sixth Squadron in the rolls.',rjHat('cassian')],
  ['Näherin Walburga','Nein. Da steht sie nicht mehr.','No. Not anymore.',rjHat('cassian')],
  ['Näherin Walburga','Vor dreißig Jahren sollten sie die Straßen um Kessel sperren, während der Orden das Dorf reinigte. Keiner kommt raus. So lautete der Befehl.','Thirty years ago they were told to close the roads around Kessel while the Order cleansed the village. No one gets out. Those were the orders.'],
  ['Näherin Walburga','In der Nacht haben sie gewendet, alle dreizehn. Nicht weg vom Feuer. Darauf zu.','That night they turned around, all thirteen. Not away from the fire. Toward it.'],
  ['Brann','Da waren Reiter. Ich hab sie gehört, unten im Brunnen. Ich hab mein Leben lang gedacht, die gehören zu den anderen.','There were riders. I heard them, down in the well. All my life I figured they were with the others.',rjHat('brann')],
  ['Näherin Walburga','Sie sind nie angekommen. Mehr stand in dem Brief nicht. Nur, dass es eine sechste Schwadron nie gegeben hat. Und dass ich kein Schwarz tragen darf.','They never got there. That’s all the letter said. That, and that there had never been a Sixth Squadron. And that I was not to wear black.'],
  ['Näherin Walburga','Wer nie gelebt hat, um den weint man nicht. Also habe ich genäht. Dreißig Jahre lang.','You don’t weep for a man who never lived. So I sewed. For thirty years.'],
  ['K','Sie haben sich dem Licht widersetzt. Darum sind sie zu Schatten geworden.','They defied the Light. That is why they became shadows.',()=>S.seal],
  ['Näherin Walburga','Wenn Ihr das glauben müsst.','If that’s what you need to believe.',()=>S.seal],
  ['K','Kein Grab und keine Namen. Und keiner durfte weinen. So macht man Schattenreiter.','No grave and no names. And nobody was allowed to weep. That’s how you make a Shadow Rider.',()=>!S.seal]],
 rjWalB:[['','Sie trennt das Futter ihres Ärmels auf. Darin steckt ein Streifen Stoff, dicht bestickt mit blauem Garn.','She unpicks the lining of her sleeve. Inside is a strip of cloth, thick with blue stitching.'],
  ['Näherin Walburga','Dreizehn Namen, innen, wo keiner nachsieht. Nehmt sie mit. Vielleicht hören sie noch darauf.','Thirteen names, on the inside, where nobody looks. Take them. Perhaps they’ll still answer to them.'],
  ['Näherin Walburga','Sie reiten nach Kessel. Jede Nacht. Ich glaube, sie denken, sie kommen noch rechtzeitig.','They’re riding to Kessel. Every night. I believe they think they can still get there in time.']],
 rjWalNoch:[['Näherin Walburga','Im Süden von Kessel, wo die Straße endete. Da müssten sie sein.','South of Kessel, where the road used to end. That’s where they should be.']],
 rjKessel:[['','Am Südrand von Kessel stehen Reiter im Nebel. Kein Pferd schnaubt. Sie sehen zu den Ruinen, als würde es dort noch brennen.','At the southern edge of Kessel, riders stand in the mist. Not one horse snorts. They stare at the ruins as if they were still burning.'],
  ['','Der vorderste trägt einen Helm mit abgebrochenem Federbusch. Langsam wendet er sein Pferd.','The foremost wears a helmet with a broken plume. Slowly, he turns his horse.'],
  ['Rittmeister Roderich','Macht den Weg frei. Im Dorf sind noch Menschen.','Clear the road. There are still people in the village.'],
  ['K','Hier sind keine Menschen. Der Orden hat Kessel gereinigt.','There are no people here. The Order cleansed Kessel.',()=>S.seal],
  ['K','Es ist dreißig Jahre her. Hier ist niemand mehr.','That was thirty years ago. There’s nobody left here.',()=>!S.seal],
  ['Brann','He, Rittmeister! Ich war in dem Brunnen. Ich bin rausgekommen!','Hey, Captain! I was in that well. I got out!',rjHat('brann')],
  ['Rittmeister Roderich','Einer ist draußen. Dann sind die anderen noch drin.','One is out. Then the others are still inside.',rjHat('brann')],
  ['Rittmeister Roderich','Du trägst die Sonne auf der Brust. Ihr habt das Feuer gelegt. Sechste Schwadron, Lanzen!','You wear the sun on your chest. You people set the fire. Sixth Squadron, lances!']],
 rjNach:[['','Der Rittmeister hängt schief im Sattel. Die anderen rücken nicht nach. Sie warten.','The captain hangs crooked in the saddle. The others don’t close in. They are waiting.'],
  ['','Kael hat {das Schwert|die Sense} in der einen Hand und Walburgas Stoffstreifen in der anderen.','Kael holds the {sword|scythe} in one hand and Walburga’s strip of cloth in the other.']],
 rjNamen:[['K','Albrecht. Bruno. Dietmar. Egon.','Albrecht. Bruno. Dietmar. Egon.'],
  ['','Bei jedem Namen steigt einer ab. Seine Stiefel machen ein Geräusch, wie Stiefel es machen sollen.','At every name, one of them dismounts. His boots make a sound, the way boots should.'],
  ['K','Falk. Gernot. Hagen. Ingo. Konrad. Lothar. Meinhard. Ulf.','Falk. Gernot. Hagen. Ingo. Konrad. Lothar. Meinhard. Ulf.'],
  ['K','Und Roderich.','And Roderich.'],
  ['','Unter dem Helm ist auf einmal ein Gesicht. Müde, mit grauem Bart. Er streicht mit dem Daumen über das blaue Garn.','All at once there is a face beneath the helmet. Tired, with a gray beard. He runs his thumb over the blue thread.'],
  ['Rittmeister Roderich','Das ist Walburgas Stich. Sind wir noch rechtzeitig gekommen?','That’s Walburga’s stitching. Did we make it in time?'],
  ['Brann','Ja. Ich bin dem Hufschlag nachgelaufen. Ihr habt mich rausgeholt.','Yeah. I followed the hoofbeats. You got me out.',rjHat('brann')],
  ['','Das stimmt nicht. Brann sagt es trotzdem, und seine Stimme ist ganz ruhig.','It isn’t true. Brann says it anyway, and his voice is perfectly steady.',rjHat('brann')],
  ['K','Ihr seid umgekehrt. Das hat sonst keiner getan.','You turned back. No one else did.',rjOhne('brann')],
  ['Rittmeister Roderich','Gut. Dann... Schwadron, absitzen.','Good. Then... squadron, dismount.'],
  ['','Der Nebel zieht ab. Zum ersten Mal taut das Eis in den Hufspuren.','The mist drifts away. For the first time, the ice in the hoofprints melts.'],
  ['K','Sie sind einfach gegangen. Ohne Schwert, ohne Gebet. Das hat mir keiner beigebracht.','They simply left. No sword, no prayer. Nobody ever taught me that.',()=>S.seal],
  ['K','Dreizehn Namen haben gereicht. Mehr wollten sie nicht.','Thirteen names were enough. That’s all they wanted.',()=>!S.seal]],
 rjTod:[['K','Ihr hattet einen Befehl. Ihr habt ihn gebrochen.','You had your orders. You broke them.',()=>S.seal],
  ['K','Ich kann euch nicht helfen. Ich kann es nur beenden.','I can’t help you. I can only end it.',()=>!S.seal],
  ['Rittmeister Roderich','Ja. Einmal in meinem Leben. Ich würde es wieder tun.','Yes. Once in my life. I would do it again.'],
  ['','Kael schlägt zu. Der Helm rollt über den Boden, und darin ist nichts als Reif.','Kael strikes. The helmet rolls across the ground, and there is nothing in it but frost.'],
  ['','Die anderen wenden ihre Pferde. Jeder reitet in eine andere Richtung davon. Keiner führt sie mehr.','The others turn their horses. Each rides off in a different direction. No one leads them anymore.'],
  ['Brann','Die wollten zu uns. Als Einzige. Lass mich kurz allein.','They were coming for us. The only ones who did. Give me a minute.',rjHat('brann')],
  ['Lyra','Du hattest ihre Namen in der Hand, Kael.','You had their names in your hand, Kael.',rjHat('lyra')],
  ['K','Ich habe die Straße sicher gemacht. Das war der Auftrag.','I made the road safe. That was the task.',()=>S.seal]],
 rjDank:[['K','Sie sind abgestiegen. Alle dreizehn.','They’ve dismounted. All thirteen.'],
  ['Näherin Walburga','Hat er etwas gesagt?','Did he say anything?'],
  ['K','Er hat Ihren Stich erkannt.','He knew your stitching.'],
  ['','Walburga lacht. Dann weint sie, mitten auf dem Platz, vor allen Leuten. Niemand traut sich, es ihr zu verbieten.','Walburga laughs. Then she weeps, right there in the square, in front of everyone. Nobody dares forbid it.'],
  ['Näherin Walburga','Morgen trage ich Schwarz. Soll der König mir ruhig noch einen Brief schreiben.','Tomorrow I’ll wear black. Let the King write me another letter.']],
 rjDank2:[['Näherin Walburga','Schwarz steht mir gar nicht. Ich trage es trotzdem jeden Tag.','Black doesn’t suit me at all. I wear it every day anyway.']],
 rjLeid:[['Näherin Walburga','Habt Ihr ihnen die Namen gesagt?','Did you tell them the names?'],
  ['K','Dafür war keine Zeit.','There was no time.'],
  ['','Walburga nimmt den Stoffstreifen zurück und näht ihn wieder in ihren Ärmel. Ihre Hände zittern kein bisschen.','Walburga takes back the strip of cloth and sews it into her sleeve again. Her hands don’t tremble at all.'],
  ['Näherin Walburga','Dann hebe ich sie eben weiter auf.','Then I’ll just go on keeping them.']],
 rjLeid2:[['Näherin Walburga','Ich habe zu tun, {Herr Ritter|Frau Ritterin}. Der König braucht Fahnen.','I have work to do, {sir knight|my lady}. The King needs banners.']],
 rjRud1:[['Rudger','Letzte Nacht war es still. Kein einziges Pferd. Ich habe trotzdem wach gelegen.','Last night was quiet. Not a single horse. I still lay awake.'],
  ['Rudger','Dann waren es wohl nie die Pferde.','I suppose it was never the horses, then.']],
 rjRud2:[['Rudger','Sie kommen jetzt einzeln. Aus allen Richtungen, zu jeder Stunde. Vorher wusste ich wenigstens, wann.','They come one at a time now. From every direction, at any hour. At least before, I knew when.']]
});
for(const f of FAEH.rittmeister){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
wrEN({
 'Rittmeister Roderich':'Captain Roderich','Näherin Walburga':'Walburga the Seamstress','Roderichs Sporen':'Roderich’s Spurs','Nachteisen':'Night Iron',
 'Dreizehn Männer haben Nein gesagt. Mir hat nie jemand erzählt, dass man das kann.':'Thirteen men said no. Nobody ever told me you could do that.',
 'Macht den Weg frei!':'Clear the road!','Schwadron, Linie halten!':'Squadron, hold the line!','Hört ihr sie nicht rufen?':'Can’t you hear them calling?',
 'Der Anführer der Schattenreiter. Er griff nach der Krone und wurde zu Eis. So steht es in den Büchern des Ordens.':'The leader of the Shadow Riders. He reached for the crown and turned to ice. So say the books of the Order.',
 'Roderich, Rittmeister der sechsten Schwadron. Er sollte zusehen, wie Kessel brennt. Er ist umgekehrt.':'Roderich, captain of the Sixth Squadron. He was told to stand by and watch Kessel burn. He turned back.',
 'Reiter der Krone, deren Namen man aus den Listen strich. Um sie durfte keiner weinen. Darum reiten sie noch, manche seit vielen Generationen.':'Riders of the Crown whose names were struck from the rolls. No one was allowed to weep for them. That is why they still ride, some of them for many generations.',
 'Hufschlag in der Dunkelheit. Ein einzelner Reiter. Sein Wappen ist so alt, dass es niemand mehr kennt.':'Hoofbeats in the dark. A single rider. His coat of arms is so old that no one knows it anymore.',
 'Das ist keiner von den dreizehn.':'That’s not one of the thirteen.',
 'Dann ist es einer von denen, die mein Großvater gesehen hat.':'Then it’s one of the ones my grandfather saw.',
 'Ein uralter Schattenreiter greift an!':'An ancient Shadow Rider attacks!',
 'Roderich reißt sein Pferd herum. Eis kriecht über den Boden. »Sie brennen, und ihr steht mir im Weg!«':'Roderich wheels his horse around. Ice creeps across the ground. “They are burning, and you stand in my way!”',
 'Wir hätten früher umkehren müssen. Nur eine Stunde früher!':'We should have turned back sooner. Just one hour sooner!','Reitet weiter... auch ohne mich...':'Ride on... even without me...',
 'Der Reiter senkt die Lanze!':'The rider lowers his lance!','Der Rittmeister gibt das Zeichen zum Angriff!':'The captain gives the signal to charge!',
 'Was tut Kael?':'What does Kael do?','Die dreizehn Namen vorlesen':'Read out the thirteen names','Den Rittmeister vernichten':'Destroy the captain',
 'Die Lanze steht noch. Der Wimpel ist aufgetaut und bewegt sich im Wind.':'The lance is still standing. The pennant has thawed and stirs in the wind.',
 'Hufspuren voller Eis. Es taut nicht.':'Hoofprints full of ice. It isn’t melting.',
 'Ein Reiter ohne Gesicht. Er sieht an Kael vorbei, zu den Ruinen.':'A rider without a face. He looks past Kael, toward the ruins.',
 'Am Südrand liegen dreizehn Hufeisen im Gras, in einer Reihe. Hier hat jemand abgesessen.':'At the southern edge, thirteen horseshoes lie in a row in the grass. Someone dismounted here.',
 'Hufschlag in der Dunkelheit. Ein einzelnes Pferd, das keinem mehr folgt.':'Hoofbeats in the dark. A single horse that no longer follows anyone.',
 'Ein Schattenreiter ohne Anführer greift an!':'A leaderless Shadow Rider attacks!',
 'Hauptmann Rudger im Wachturm am Grenzweg hört nachts Pferde. Frag ihn danach.':'Captain Rudger at the watchtower on the Border Road hears horses at night. Ask him about it.',
 'Schattenreiter: Sieh dir die vereisten Hufspuren am Grenzweg an, an der Straße nach Süden.':'Shadow Riders: Look at the frozen hoofprints on the Border Road, by the way south.',
 'Schattenreiter: Folge der einzelnen Spur ins Irrmoor.':'Shadow Riders: Follow the single trail into the Misty Bog.',
 'Schattenreiter: Komm nachts zur Lanze im Irrmoor. Am Lagerfeuer kannst du warten.':'Shadow Riders: Return to the lance in the Misty Bog at night. You can wait at the campfire.',
 'Schattenreiter: Finde in Aurenhall heraus, wer den Wimpel genäht hat.':'Shadow Riders: Find out who sewed the pennant, in Aurenhall.',
 'Schattenreiter: Stelle den Anführer am Südrand von Kessel.':'Shadow Riders: Confront the leader at the southern edge of Kessel.',
 'Schattenreiter: Bring Walburga in Aurenhall Nachricht.':'Shadow Riders: Bring word to Walburga in Aurenhall.',
 'Neue Aufgabe: Die Jagd auf die Schattenreiter':'New task: The Hunt for the Shadow Riders',
 'Die Schattenreiter':'The Shadow Riders',
 'Jede Nacht reiten Schatten am Wachturm vorbei. Sie halten Reihe wie Soldaten. Ich finde ihren Anführer, und dann ist die Straße sicher.':'Every night shadows ride past the watchtower. They keep ranks like soldiers. I will find their leader, and then the road will be safe.',
 'Die Schattenreiter trugen einmal die Farben des Königs. Jemand hat ihre Namen aus den Listen gestrichen. Ich frage mich, wer sonst noch fehlt.':'The Shadow Riders once wore the King’s colors. Someone struck their names from the rolls. I wonder who else is missing.',
 'Die sechste Schwadron sollte zusehen, wie Kessel brennt. Sie ist umgekehrt. Ich stand vor Weidenau und hatte denselben Befehl.':'The Sixth Squadron was told to stand by and watch Kessel burn. They turned back. I stood outside Weidenau with the very same orders.'
});

/* ---------- Ablauf ---------- */
{const alt=talkRudger;talkRudger=async function(){
  const f=S.flags;
  if(rjAktiv()&&rjN()>=5&&!f.rjRud){f.rjRud=1;await sz(f.rjW===1?'rjRud1':'rjRud2');return save()}
  // Seine älteren Gespräche kommen zuerst
  const frei=f.wacht&&f.rHirte&&!(f.jostOrden&&!f.rJost);
  if(!rjAktiv()||rjN()||!frei)return alt();
  await sz('rjAuftrag');rjSet(1);toast(gT('Neue Aufgabe: Die Jagd auf die Schattenreiter'));
}}
async function rjSpur(){
  if(rjN()!==1)return Nar('Hufspuren voller Eis. Es taut nicht.');
  await sz('rjSpur');rjSet(2);
}
async function rjLanze(){
  if(rjN()>2)return Nar('Die Lanze steht noch. Der Wimpel ist aufgetaut und bewegt sich im Wind.');
  if(!isNight()){S.flags.rjTag=1;return sz('rjTag')}
  await sz('rjMoor');
  if(await battle(['schattenreiter','schattenhund'],{noFlee:1,music:'reiter',intro:'Der Reiter senkt die Lanze!'})!=='win')return;
  await sz('rjMoor2');rjSet(3);
}
async function rjWalburga(){
  const f=S.flags,n=rjN();
  if(n===3){await sz('rjWal');await addRiss('reiter');await sz('rjWalB');return rjSet(4)}
  if(n===4)return sz('rjWalNoch');
  if(n>=5){const gut=f.rjW===1;if(f.rjWal)return sz(gut?'rjDank2':'rjLeid2');await sz(gut?'rjDank':'rjLeid');f.rjWal=1;return save()}
  return sz('rjWal0');
}
async function rjFinale(){
  const f=S.flags;
  await sz('rjKessel');
  if(await battle(['rittmeister'],{boss:1,noFlee:1,music:'reiter',intro:'Der Rittmeister gibt das Zeichen zum Angriff!'})!=='win')return;
  await sz('rjNach');
  const r=await ask('Was tut Kael?',['Die dreizehn Namen vorlesen','Den Rittmeister vernichten']);
  f.rjW=r===1?2:1;f.rj=5;
  await sz(f.rjW===1?'rjNamen':'rjTod');
  addRuf(f.rjW===1?'ruf_kreis':'ruf_orden',1);
  save();await gainGear(f.rjW===1?'rjsporen':'nachteisen','Gefunden');save();
}
// Ohne Anführer kommt nur noch ein Reiter allein; wer die Namen gelesen hat, begegnet nur ganz selten einem älteren Reiter (RIDER_ALT in welt.js)
{const alt=riderAmbush;riderAmbush=async function(){
  if(S.flags.rjW===1){
    await Nar('Hufschlag in der Dunkelheit. Ein einzelner Reiter. Sein Wappen ist so alt, dass es niemand mehr kennt.');
    if(!S.flags.rjAlt){S.flags.rjAlt=1;
      await K('Das ist keiner von den dreizehn.');
      if(has('brann'))await Br('Dann ist es einer von denen, die mein Großvater gesehen hat.')}
    return void await battle(['schattenreiter'],{intro:'Ein uralter Schattenreiter greift an!',noFlee:1,music:'reiter'});
  }
  if(S.flags.rjW!==2)return alt();
  await Nar('Hufschlag in der Dunkelheit. Ein einzelnes Pferd, das keinem mehr folgt.');
  await battle(['schattenreiter'],{intro:'Ein Schattenreiter ohne Anführer greift an!',noFlee:1,music:'reiter'});
}}

/* ---------- Figuren, Ziele, Tagebuch ---------- */
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!rjAktiv())return a;const n=rjN(),f=S.flags;
  if(S.map==='feld'&&n>=1&&f.rjW!==1)a.push({id:'rjspur',x:21,y:12,prop:'eisspur',flach:1,talk:rjSpur});
  if(S.map==='moor'&&n>=2){a.push({id:'rjlanze',x:15,y:15,prop:'reiterlanze',talk:rjLanze});if(n===2&&isNight())a.push({id:'rjreiter',x:17,y:15,look:'reiter',talk:rjLanze})}
  if(S.map==='stadt')a.push({id:'walburga',x:23,y:10,look:f.rjWal&&f.rjW===1?'walburgas':'walburga',talk:rjWalburga});
  if(S.map==='kessel'&&n===4&&rjKesselOk()){a.push({id:'rittmeister',x:12,y:16,look:'rittmeister',talk:rjFinale});
    for(const x of[4,7,17,20])a.push({id:'rjr'+x,x,y:16,look:'reiter',talk:()=>Nar('Ein Reiter ohne Gesicht. Er sieht an Kael vorbei, zu den Ruinen.')})}
  if(S.map==='kessel'&&n>=5&&f.rjW===1)a.push({id:'rjeisen',x:12,y:16,spot:1,talk:()=>Nar('Am Südrand liegen dreizehn Hufeisen im Gras, in einer Reihe. Hier hat jemand abgesessen.')});
  return a;
}}
{const alt=fqSide;fqSide=function(){
  const s=alt();if(!rjAktiv())return s;const n=rjN(),f=S.flags,z=(t,m,id)=>s.push(nz('reiterjagd',t,{map:m,id}));
  if(!n){if(f.wacht)z('Hauptmann Rudger im Wachturm am Grenzweg hört nachts Pferde. Frag ihn danach.','wacht','rudger')}
  else if(n===1)z('Schattenreiter: Sieh dir die vereisten Hufspuren am Grenzweg an, an der Straße nach Süden.','feld','rjspur');
  else if(n===2)z(f.rjTag?'Schattenreiter: Komm nachts zur Lanze im Irrmoor. Am Lagerfeuer kannst du warten.':'Schattenreiter: Folge der einzelnen Spur ins Irrmoor.','moor','rjlanze');
  else if(n===3)z('Schattenreiter: Finde in Aurenhall heraus, wer den Wimpel genäht hat.','stadt','walburga');
  else if(n===4){if(rjKesselOk())z('Schattenreiter: Stelle den Anführer am Südrand von Kessel.','kessel','rittmeister')}
  else if(!f.rjWal)z('Schattenreiter: Bring Walburga in Aurenhall Nachricht.','stadt','walburga');
  return s;
}}
TB.push({k:'reiterjagd',w:f=>f.rj>=1,n:'Die Schattenreiter',t:[
  'Jede Nacht reiten Schatten am Wachturm vorbei. Sie halten Reihe wie Soldaten. Ich finde ihren Anführer, und dann ist die Straße sicher.',
  'Die Schattenreiter trugen einmal die Farben des Königs. Jemand hat ihre Namen aus den Listen gestrichen. Ich frage mich, wer sonst noch fehlt.',
  'Die sechste Schwadron sollte zusehen, wie Kessel brennt. Sie ist umgekehrt. Ich stand vor Weidenau und hatte denselben Befehl.']});
