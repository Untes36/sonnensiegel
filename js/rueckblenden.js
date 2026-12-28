// Sunseal · Die drei späten Rückblenden: „Die warme Hand“, „Der Blasebalg“, „Ein Tag ohne Siegel“
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach risse.js, vor start.js).
/* Die Rückblenden 1 bis 4 stehen in js/tagebuch.js und kommen nur mit Siegel. Diese drei kommen erst, wenn es gefallen ist:
   5 am Lagerfeuer nach Kapitel 6, 6 am Lagerfeuer nach Kapitel 7, 7 von selbst in der Nacht vor Aurenhall (vorNacht, js/ende.js).
   Fehlen 5 oder 6, laufen sie in dieser Nacht vor der 7. S.flags.rbSoll = die Kette läuft noch.
   Wer die 7 kennt (rbHat(7)), hat in Kapitel 10 ein anderes Gespräch mit Aurelian (js/aurelian.js).
   Das Novizensiegel nimmt beim Anlegen alles, wonach man Heimweh haben kann, aber nicht den Alltag im Orden. */

/* ---------- Karten ---------- */
MAPS.rb_saal={name:'Schlafsaal der Novizen · vor vielen Jahren',bg:'dom',rows:[
  '####################',
  '####################',
  '#oooooooooooooooooo#',
  '#oooooooooooooooooo#',
  '#oooooooooooooooooo#',
  '#oooooooooooooooooo#',
  '#oooooooooooooooooo#',
  '#oooooooooooooooooo#',
  '#oooooooooooooooooo#',
  '#oooooooooooooooooo#',
  '#oooooooooooooooooo#',
  '#oooooooooooooooooo#',
  '#oooooooooooooooooo#',
  '####################',
  '####################'],exits:[]};
MAPS.rb_markt={get name(){return gT(S&&S.rb===7?'Weidenau · derselbe Tag':'Weidenau · vor vielen Jahren')},bg:'dorf',rows:[
  'TTTTTTTTTTTTTTTTTTTTTTTT',
  'T......................T',
  'T.F....................T',
  'T....RRRRR.............T',
  'T....RRRRR.............T',
  'T....HHDHH...........F.T',
  'T......,...............T',
  'T......,...............T',
  'T......,........,,.....T',
  'T......,,,,,,,,,,......T',
  'T......,...............T',
  'T..,,,,,,,,,,,,,,,.....T',
  'T..,...............F...T',
  'T..,...................T',
  'T.F,.................F.T',
  'TTT,TTTTTTTTTTTTTTTTTTTT'],exits:[]};
MAPS.rb_schmiede={name:'Ansgars Schmiede · vor vielen Jahren',bg:'burg',rows:[
  '####################',
  '####################',
  '####################',
  '####################',
  '#####ffffffffff#####',
  '#####ffffffffff#####',
  '#####ffffffffff#####',
  '#####ffffffffff#####',
  '#####ffffffffff#####',
  '#####ffffffffff#####',
  '##########f#########',
  '####################',
  '####################',
  '####################',
  '####################'],exits:[]};
GB_STIL.rb_markt=GB_STIL.dorf;LI_ORT.rb_markt=LI_ORT.rueck;
LI_ORT.rb_saal={art:'innen',t:['#d4dcf4','#9098c4'],kante:['170,200,255',.7],radius:[70,'170,196,255',.35]};
LI_ORT.rb_schmiede={art:'innen',t:['#ffe2c0','#b8988c'],kante:['255,180,100',.8],radius:[88,'255,180,100',.4]};
for(const k of['rb_saal','rb_markt','rb_schmiede'])KG_KARTE[k]='burg';

/* ---------- Bilder ---------- */
TB_ART.rblamm={z:'ziege',L:8,H:4,D:5,b:1,hals:[2,2],k:[4,4],s:[2,2],R:.8,c:['#c8bcb0','#f4ece0','#ffffff'],bauch:'#e4d8ca',bein:'#5a4a44',pfote:'#2e2420',ohr:'#c8a89c'};
const rbGlanz=(x,y,r,c,a)=>{g.save();g.globalAlpha=a;g.fillStyle=c;for(const q of[1,.68,.4]){g.beginPath();g.arc(x,y,r*q,0,7);g.fill()}g.restore()};
Object.assign(ORT_BILD,{
  // Bett eines Novizen, zwei Felder hoch. e.leer: zerwühlt, das Kind sitzt daneben
  rbbett(R,x,y,e){R(x,y+13,17,3,'rgba(8,8,20,.4)');R(x-1,y-15,18,30,'#1a1020');R(x,y-14,16,28,'#6a4a32');R(x,y-14,16,2,'#96704c');R(x+1,y-11,14,23,'#d8d4e0');R(x+3,y-10,10,6,'#ffffff');R(x+3,y-5,10,1,'#aeaac0');
    if(e.leer){R(x+1,y+3,14,9,'#46507a');R(x+1,y+2,9,3,'#6a76a4');R(x+9,y+4,6,2,'#343c60');R(x+3,y+7,9,1,'#343c60');return}
    R(x+4,y-10,8,7,'#1a1020');R(x+5,y-9,6,5,e.haut||'#f0c8a8');R(x+5,y-9,6,3,e.haar);R(x+6,y-5,1,1,'#3a2a30');R(x+9,y-5,1,1,'#3a2a30');
    const h=Math.sin(now/1100+x)>.2?1:0;R(x+1,y-3-h,14,15+h,'#46507a');R(x+1,y-3-h,14,2,'#7a86b4');R(x+1,y-1,2,13,'#5a6694');R(x+7,y+2,2,2,'#c8a050')},
  // Ein Stück Erinnerung, das aus Kael herausgezogen wird
  rblicht(R,x,y,e){const b=Math.sin(now/420+e.x*2)*3,cy=y+3+b,p=.5+.5*Math.sin(now/300+e.x);rbGlanz(x+8,cy,17,'#6ab8ff',.14+.1*p);R(x+5,cy-3,6,6,'#8acaff');R(x+6,cy-4,4,8,'#8acaff');R(x+4,cy-1,8,3,'#8acaff');R(x+6,cy-2,4,4,'#f0fbff');
    for(let i=0;i<4;i++){const k=(now/1700+i*.25)%1;g.save();g.globalAlpha=1-k;R(x+8+Math.sin(k*6+i*2)*5,cy+4+k*9,1,1,'#c8ecff');g.restore()}},
  rbglas(R,x,y,e){R(x+3,y+13,10,2,'rgba(0,0,0,.35)');rbGlanz(x+8,y+8,13,'#6ab8ff',.2);R(x+3,y+2,10,12,'#1a1020');R(x+4,y+3,8,10,'#5a88b0');R(x+5,y+5,6,7,'#a8dcff');R(x+7,y+7,3,3,'#ffffff');R(x+5,y,6,3,'#1a1020');R(x+6,y+1,4,2,'#a07848');R(x+4,y+9,8,3,'#f0e6c8');R(x+5,y+10,5,1,'#6a5a4a')},
  rbkerze(R,x,y){const f=Math.floor(now/170)%2;R(x+3,y+13,10,2,'rgba(0,0,0,.35)');R(x+2,y+4,12,10,'#1a1020');R(x+3,y+5,10,8,'#7a5636');R(x+3,y+5,10,1,'#a87c50');R(x+6,y-3,4,8,'#1a1020');R(x+7,y-2,2,6,'#f0e8d8');rbGlanz(x+8,y-5,10,'#ffb060',.18);R(x+7,y-6-f,2,4+f,'#ffc040')},
  rblamm(R,x,y,e){const u=(now/1000+e.x)%5;g.drawImage(tbBild('rblamm',{a:'s',f:e.f?1:0,g:e.ruht?'lieg':'steh',k:e.ruht?1:u<1?2:0,w:u>4?1:0,m:e.ruht&&u<2?1:0}).c,x+8-TB_X,y+15-TB_Y)},
  // Marktstand, zwei Felder breit
  rbstand(R,x,y,e){const c=['#b8443a','#3a6a9a','#5a8a3a'][e.v|0];R(x-1,y+13,34,3,'rgba(16,24,16,.35)');for(const a of[0,29]){R(x+a,y-16,3,30,'#1a1020');R(x+a+1,y-16,1,29,'#9a7044')}
    R(x-1,y+1,34,13,'#1a1020');R(x,y+2,32,11,'#8a5e36');R(x,y+2,32,2,'#c08a54');for(const a of[8,16,24])R(x+a,y+4,1,9,'#5e3e24');
    for(let i=0;i<7;i++){const w=['#d83a34','#e8a040','#c8b080'][e.v|0];R(x+2+i*4,y-2+i%2,4,4,'#1a1020');R(x+3+i*4,y-1+i%2,2,2,i%3?w:'#8ab04a')}
    R(x-3,y-23,38,10,'#1a1020');for(let i=0;i<9;i++){R(x-2+i*4,y-22,4,7,i%2?'#f0e8d8':c);R(x-2+i*4,y-15,4,i%2?1:2,i%2?'#d0c4b0':adj(c,.75))}},
  // Der Wagen des Ordens: Planwagen mit einer Sonne
  rbwagen(R,x,y){ORT_BILD.glwagen(R,x,y,{f:-1});const X=x+21,Y=y-5;for(const[a,b]of[[0,-3],[0,6],[-5,1],[5,1],[-3,-2],[4,-2],[-3,5],[4,5]])R(X+a,Y+b,1,1,'#d89020');R(X-2,Y,5,4,'#e8a828');R(X-1,Y-1,3,6,'#e8a828');R(X-1,Y,2,2,'#ffe070')},
  // Eimer: Das kleine Siegel liegt darin und zischt
  rbeimer(R,x,y,e){ORT_BILD.gfeimer(R,x,y,{leer:1});if(!e.an)return;const p=.5+.5*Math.sin(now/260);R(x+6,y+5,4,2,'#ffd860');R(x+7,y+5,1,1,'#fffbe0');rbGlanz(x+8,y+6,8,'#ffc040',.12+.1*p);for(let i=0;i<4;i++){const k=(now/1500+i/4)%1;g.save();g.globalAlpha=.5*(1-k);R(x+6+Math.sin(k*5+i*2)*4,y+2-k*18,3,3,'#e8eef8');g.restore()}},
  // Blasebalg; e.t: Zeitpunkt des letzten Tritts
  rbbalg(R,x,y,e){const k=Math.min(1,Math.max(0,(now-(e.t||0))/700)),h=Math.round(k<.25?9-k*4*6:3+(k-.25)/.75*6);R(x-2,y+13,24,3,'rgba(0,0,0,.35)');R(x-2,y+10,22,5,'#1a1020');R(x-1,y+11,20,3,'#6a4426');R(x-1,y+11,20,1,'#96683e');
    for(let i=0;i<h;i++)R(x+(i%3===1?1:0),y+10-i,17-(i%3===1?2:0),1,i%3===1?'#3a2418':'#8a5236');R(x-1,y+8-h,21,4,'#1a1020');R(x,y+9-h,19,2,'#a87848');R(x,y+9-h,19,1,'#d0a068');R(x+19,y+9,8,4,'#1a1020');R(x+20,y+10,7,2,'#7a8292')},
  rbkiste(R,x,y){R(x,y+13,16,2,'rgba(0,0,0,.35)');R(x-1,y+3,18,12,'#1a1020');R(x,y+4,16,10,'#7a5232');R(x,y+4,16,2,'#a87848');R(x,y+9,16,1,'#54361f');for(const a of[1,6,11]){R(x+a,y,5,5,'#1a1020');R(x+a+1,y+1,3,1,'#a8b0c0');R(x+a+1,y+2,1,2,'#8a92a2');R(x+a+3,y+2,1,2,'#8a92a2')}}
});
Object.assign(LI_DING,{rblicht:[34,'120,190,255',8,4,.75],rbglas:[24,'120,190,255',8,8,.5],rbkerze:[40,'255,190,100',8,-4,.6]});

/* ---------- Figuren ---------- */
LK.rbjorin={child:1,hair:'#3a2a1a',hs:'short',skin:'#e0b090',a:{c:'#b0a080'},legs:'#5a4a3a'};
NF.rbjorin={f:'wirr',auge:'rund',iris:'#7a5a2a',freck:1};nfAnmelden('rbjorin');
PORT['Junge mit Lamm']='rbjorin';I18N_D['Junge mit Lamm']='Boy with a Lamb';
// In jeder Rückblende spricht das Kind, also zeigt das Gespräch auch das Gesicht des Kindes
{const alt=portraitLook;portraitLook=function(name){if(S&&S.rb&&(name==='Kael'||name==='Kaela')){const l=rbLook();return{o:{...l,fid:l.nf}}}return alt(name)}}
const RB_AUREL={...LK.aurel,hair:'#a8a8a8',beard:'#a8a8a8'};
// Im Orden tragen die Novizen Grau
{const alt=rbLook;rbLook=function(){const l=alt();return S.rb>4?{...l,a:{...l.a,c:'#8a8ea6'}}:l}}

/* ---------- Texte ---------- */
const rbZuzweit=()=>S.party.length>1;
szNeu({
 rb5Auf:[['','Nacht im Schlafsaal der Novizen, tief unter der Kathedrale. Kael ist etwa sieben Jahre alt.','Night in the novices’ dormitory, deep beneath the cathedral. Kael is about seven years old.'],
  ['','Vierzig Betten. In einem davon sitzt ein Kind und schreit. Es weiß nicht mehr, nach wem.','Forty beds. In one of them, a child is sitting up and screaming. The child no longer knows for whom.'],
  ['','Drei blaue Lichter schweben durch den Saal.','Three blue lights drift through the room.']],
 rb5L1:[['','In dem Licht liegt ein Hof hinter einer Kaserne. Eine Männerstimme sagt: „Steh gerade. Ein Ritter krümmt sich nicht.“','Inside the light lies a yard behind a barracks. A man’s voice says: “Stand up straight. A knight does not cower.”']],
 rb5L2:[['','In dem Licht steht ein Apfelbaum. Unten breitet ein Junge die Arme aus: „Spring! Ich fang dich auf!“','Inside the light stands an apple tree. Below it, a boy spreads his arms: “Jump! I’ll catch you!”']],
 rb5L3:[['','Dieses Licht zeigt kein Bild. Es summt nur. Kael kennt das Lied und weiß nicht, woher.','This light shows no picture. It only hums. Kael knows the song, but not from where.']],
 rb5Da:[['','Schritte auf dem Stein. Eine Schwester kommt mit einem Glas und einem Trichter. Hinter ihr geht ein Mann im weißen Gewand.','Footsteps on stone. A sister comes in with a jar and a funnel. Behind her walks a man in white robes.'],
  ['Schwester Theda','Schon die elfte Nacht. Haltet {ihn|sie} fest, Hochwürden. Es ist gleich vorbei.','The eleventh night already. Hold {him|her} still, Your Grace. It will be over in a moment.'],
  ['Aurelian','Nein. Ich halte {ihn|sie} nicht fest. Ich setze mich dazu.','No. I won’t hold {him|her} down. I’ll sit with {him|her}.'],
  ['','Er legt Kael die Hand auf die Brust, genau über das kleine Siegel. Die Hand ist kalt.','He lays his hand on Kael’s chest, right over the little seal. The hand is cold.'],
  ['K','Kommt er morgen?','Is he coming tomorrow?'],['Aurelian','Wer, Kind?','Who, child?'],['K','...Ich weiß es nicht mehr.','...I don’t remember.']],
 rb5W0:[['K','Bleibt Ihr hier?','Will you stay?'],['Aurelian','Bis du schläfst. Und morgen wieder.','Until you’re asleep. And again tomorrow.']],
 rb5W1:[['','Kael dreht sich zur Wand. Aurelian sagt nichts. Er bleibt trotzdem sitzen.','Kael turns to face the wall. Aurelian says nothing. He stays sitting there anyway.']],
 rb5Aus:[['','Theda füllt das letzte Licht in ein Glas und schreibt einen Namen darauf. Es wird still.','Theda pours the last light into a jar and writes a name on it. The room goes quiet.'],
  ['','Gegen Morgen ist die Hand warm.','Toward morning, the hand is warm.']],
 rb5Feuer:[['K','Ich habe mich immer gefragt, wessen Hand das war.','I always wondered whose hand that was.']],

 rb6Auf:[['','Weidenau, an einem Markttag im Sommer. Der Orden holt Hufeisen, und Kael darf auf dem Wagen mitfahren. Kael ist etwa neun.','Weidenau, on a market day in summer. The Order is collecting horseshoes, and Kael gets to ride along on the wagon. Kael is about nine.']],
 rb6Jor:[['Junge mit Lamm','Du bist vom Orden, oder? Darfst du ein Lamm halten? Oder ist das verboten?','You’re from the Order, right? Are you allowed to hold a lamb? Or is that forbidden?'],
  ['K','Das hat keiner gesagt.','Nobody said so.'],['Junge mit Lamm','Dann ist es erlaubt. Ich bin Jorin.','Then it’s allowed. I’m Jorin.'],
  ['','Das Lamm ist warm und zappelt. Kael lässt es erst los, als vom Hügel ein Hammer zu hören ist.','The lamb is warm and wriggles. Kael only lets go when a hammer rings out from the hill.']],
 rb6Jor2:[['Junge mit Lamm','Zur Schmiede? Da vorn, das Haus an der großen Linde. Er lacht laut, aber er beißt nicht.','The smithy? Over there, the house by the big linden. He laughs loudly, but he doesn’t bite.']],
 rb6Tuer0:[['','Drinnen klingt ein Hammer. Hinter Kael ruft jemand: „He! Du mit dem Siegel!“ Es ist ein Junge mit einem Lamm.','A hammer rings inside. Behind Kael, someone calls: “Hey! You with the seal!” It’s a boy with a lamb.']],
 rb6Drin:[['','In der Schmiede ist es warm. Der Mann am Amboss lacht, ohne aufzusehen.','It’s warm in the smithy. The man at the anvil laughs without looking up.'],
  ['Ansgar','Da ist ja mein halber Geselle. Der Blasebalg hat schon nach dir gefragt.','There’s my half-journeyman. The bellows have been asking for you.']],
 rb6Ans:[['Ansgar','Links an der Esse. Mit dem ganzen Fuß, nicht nur mit den Zehen.','On the left, by the forge. Use your whole foot, not just your toes.']],
 rb6B1:[['','Der Blasebalg ist so breit wie Kael. Er seufzt, und die Glut atmet mit.','The bellows are as wide as Kael. They sigh, and the embers breathe along.']],
 rb6B2:[['K','Meister Ansgar? Hat jeder einen Vater?','Master Ansgar? Does everyone have a father?'],
  ['Ansgar','Jeder. Manche wissen nur nicht, wo er steckt. Tritt weiter, sonst wird das Eisen beleidigt.','Everyone. Some just don’t know where he’s got to. Keep treading, or the iron will take offense.']],
 rb6B3:[['','Die Glut schlägt hoch. Das kleine Siegel an Kaels Hals wird heiß.','The embers flare up. The little seal around Kael’s neck grows hot.'],
  ['Ansgar','Das glüht ja! Nimm es ab, {Junge|Mädchen}, du verbrennst dich!','It’s glowing! Take it off, {lad|lass}, you’ll burn yourself!'],
  ['K','Ich darf nicht. Nie.','I’m not allowed to. Ever.'],['Ansgar','Nur bis es kalt ist. Ich verrate es keinem.','Just until it’s cooled down. I won’t tell anyone.'],
  ['','Kael greift an den Verschluss. Er geht ganz leicht auf.','Kael reaches for the clasp. It opens so easily.']],
 rb6Feuer:[['K','Da war noch etwas. Danach. Warum hört es genau dort auf?','There was something else. After that. Why does it stop right there?']],

 rb7Auf0:[['','Kael sieht so lange in die Glut, bis sie wieder die Glut in Ansgars Esse ist.','Kael stares into the embers until they are the embers of Ansgar’s forge again.']],
 rb7Auf:[['','Derselbe Tag. Das Siegel liegt im Wassereimer hinter der Schmiede und zischt. Unten am Weg wartet der Wagen des Ordens.','The same day. The seal lies hissing in the water bucket behind the smithy. Down on the road, the Order’s wagon is waiting.'],
  ['','Alles kommt auf einmal. Der Hof. Die Äpfel. Der rote Mantel, der sich nicht umdreht.','Everything comes back at once. The yard. The apples. The red cloak that doesn’t turn around.'],
  ['K','Ich hatte jemanden. Er hat mich weggegeben.','I had someone. He gave me away.'],
  ['Ansgar','...Komm. Setz dich unter den Baum. Hier muss keiner gerade stehen.','...Come on. Sit down under the tree. Nobody has to stand up straight here.']],
 rb7Sitz:[['K','Kommt er mich holen?','Is he coming to get me?'],['','Ansgar könnte lügen. Man sieht, dass er es überlegt.','Ansgar could lie. You can see him thinking about it.'],
  ['Ansgar','Nein. Ich glaube nicht.','No. I don’t think so.'],['','Jorin setzt Kael das Lamm auf den Schoß und sagt ausnahmsweise nichts.','Jorin puts the lamb in Kael’s lap and, for once, says nothing.'],
  ['Ansgar','Der Wagen fährt bei Sonnenuntergang. Du musst nicht drauf sein. Ich sage, du bist mir weggelaufen. Ein Bett habe ich.','The wagon leaves at sunset. You don’t have to be on it. I’ll say you ran away from me. I have a bed.']],
 rb7E1:[['K','Der Junge vom Apfelbaum weiß nicht, wo ich bin.','The boy from the apple tree doesn’t know where I am.']],
 rb7E2:[['K','Ich habe gefragt, ob er mich besuchen kommt. Er hat nicht geantwortet.','I asked if he would come to visit me. He didn’t answer.']],
 rb7E3:[['K','Ich habe jede Nacht nach ihm gerufen. Und ich wusste nicht einmal, dass er es ist.','I called for him every night. And I didn’t even know it was him.']],
 rb7An:[['K','Wenn ich es wieder umlege, hört es dann auf?','If I put it back on, will it stop?'],['Ansgar','Ich glaube, ja. Aber dann hört alles auf. Auch das hier.','I think so, yes. But then everything stops. This, too.'],
  ['','Kael sieht das Lamm an. Dann den Wagen. Dann nimmt {er|sie} das Siegel aus dem Wasser. Es ist kalt.','Kael looks at the lamb. Then at the wagon. Then {he|she} takes the seal out of the water. It is cold.'],
  ['K','Es soll nur nicht mehr wehtun.','I just want it to stop hurting.'],['','Der Verschluss klickt.','The clasp clicks shut.']],
 rb7Weg:[['Ansgar','Kael? Weißt du noch, wie ich heiße?','Kael? Do you still know my name?'],['K','Nein, Herr. Habt Ihr die Hufeisen fertig?','No, sir. Are the horseshoes ready?']],
 rb7Fahrt:[['','Ansgar trägt die Kiste selbst zum Wagen. Er winkt, bis der Wagen hinter den Feldern verschwindet. Kael sieht sich nicht um.','Ansgar carries the crate to the wagon himself. He waves until the wagon disappears behind the fields. Kael doesn’t look back.']],
 rb7Feuer:[['','Die anderen schlafen. Die Glut ist fast aus.','The others are asleep. The embers have almost gone out.',rbZuzweit],['','Es ist still. Die Glut ist fast aus.','It is quiet. The embers have almost gone out.',()=>!rbZuzweit()],
  ['K','Ich habe immer gesagt, sie haben es mir genommen.','I always said they took it from me.'],
  ['K','Im Kerker hat er meinen Namen gerufen. Ich dachte, es wäre ein Zauber.','In the dungeon, he called my name. I thought it was a spell.',()=>!!S.flags.koloss],
  ['K','Dieses eine Mal hat mir niemand etwas genommen. Ich habe es hergegeben.','That one time, nobody took anything from me. I gave it away.']],

 rb10:[['K','Du hast gesagt, ich hätte es nie abgelegt. Doch. Einmal. In Weidenau.','You said I never took it off. I did. Once. In Weidenau.'],
  ['','Aurelian hat schon die Hand gehoben. Jetzt lässt er sie wieder sinken.','Aurelian has already raised his hand. Now he lets it sink again.'],
  ['Aurelian','Dann hast du es auch selbst wieder angelegt.','Then you also put it back on yourself.'],['K','Ja.','Yes.'],
  ['Aurelian','Dann weißt du, dass ich dir nichts genommen habe, was du nicht loswerden wolltest.','Then you know I took nothing from you that you didn’t want to be rid of.'],['K','Ich war neun.','I was nine.']],
 rb10Kampf:[['K','Diesmal lasse ich es wehtun.','This time I’ll let it hurt.']],
 rb10Klick:[['','Der Verschluss klickt. Kael kennt das Geräusch.','The clasp clicks shut. Kael knows that sound.']]
});
Object.assign(I18N_D,{'Schlafsaal der Novizen · vor vielen Jahren':'Novices’ Dormitory · many years ago','Weidenau · vor vielen Jahren':'Weidenau · many years ago','Weidenau · derselbe Tag':'Weidenau · the same day','Ansgars Schmiede · vor vielen Jahren':'Ansgar’s Smithy · many years ago',
 'Die warme Hand':'The Warm Hand','Der Blasebalg':'The Bellows','Ein Tag ohne Siegel':'A Day Without the Seal',
 'Erinnerung: Die warme Hand':'Memory: The Warm Hand','Erinnerung: Der Blasebalg':'Memory: The Bellows','Erinnerung: Ein Tag ohne Siegel':'Memory: A Day Without the Seal',
 'Erinnerung · Die warme Hand':'Memory · The Warm Hand','Erinnerung · Der Blasebalg':'Memory · The Bellows','Erinnerung · Ein Tag ohne Siegel':'Memory · A Day Without the Seal',
 'Aurelian wartet auf eine Antwort.':'Aurelian waits for an answer.','„Bleibt Ihr hier?“':'“Will you stay?”','Sich zur Wand drehen':'Turn to the wall',
 'Der Eimer steht im Gras. Das Zischen ist fast verstummt.':'The bucket stands in the grass. The hissing has almost stopped.','Noch einen Augenblick':'One more moment','Das Siegel anlegen':'Put on the seal'});
// Kleine Antworten am Rand: [deutsch, englisch]
const RB_RAND={bett:['Das Kind schläft. Um seinen Hals hängt das gleiche kleine Siegel.','The child is asleep, wearing the same little seal around the neck.'],eigen:['Kaels Bett. Die Decke liegt halb auf dem Boden.','Kael’s bed. The blanket is half on the floor.'],
 kerze:['Eine Kerze, die bis zum Morgen reichen muss.','A candle that has to last until morning.'],aepfel:['Die Marktfrau schiebt Kael einen Apfel hin. „Nimm. Du siehst aus, als hättest du lange keinen gehabt.“','The market woman slides an apple toward Kael. “Take it. You look like you haven’t had one in a long time.”'],
 kaese:['Käse, Honig, Brot. Kael darf vom Orden nichts kaufen. Schauen ist nicht verboten.','Cheese, honey, bread. The Order won’t let Kael buy anything. Looking isn’t forbidden.'],bauer:['„Hufeisen für den Orden, was? Ansgar macht die besten im ganzen Grenzland.“','“Horseshoes for the Order, eh? Ansgar makes the best in all the borderlands.”'],
 wagen:['Der Wagen des Ordens. Auf der Plane ist eine Sonne.','The Order’s wagon. There is a sun on the canvas.'],lamm:['Das Lamm knabbert an Kaels Ärmel.','The lamb nibbles at Kael’s sleeve.'],linde:['Eine große Linde. Sie summt von Bienen.','A big linden. It hums with bees.'],
 esse:['Die Glut ist heiß. Kael bleibt einen Schritt davor stehen.','The embers are hot. Kael stays one step back.'],amboss:['Auf dem Amboss liegt ein halbes Hufeisen.','Half a horseshoe lies on the anvil.'],kiste:['Eine Kiste voller Hufeisen. Vierzig Stück, alle gleich.','A crate full of horseshoes. Forty of them, all alike.'],
 eimer:['Ein Eimer mit Löschwasser.','A bucket of quenching water.'],holz:['Holz für die Esse. Der Stapel reicht Kael bis zum Kinn.','Wood for the forge. The stack comes up to Kael’s chin.'],waffen:['Schwerter für den Orden. Daneben lehnt eine Sense, an der Ansgar viel länger gearbeitet hat.','Swords for the Order. Next to them leans a scythe that Ansgar spent far more time on.'],raus:['Erst die Arbeit. Und draußen ist es sowieso nicht so schön warm.','Work first. Besides, it’s not this cozy outside.'],siegel:['Das kleine Siegel liegt am Boden des Eimers. Ohne Kael leuchtet es kaum noch.','The little seal lies at the bottom of the bucket. Without Kael, it hardly glows.'],
 ansgar:['Ansgar nickt zum Baum hinüber.','Ansgar nods toward the tree.'],jorin:['Jorin hält das Lamm fest. Er sieht aus, als wollte er etwas fragen.','Jorin holds on to the lamb. He looks as if he wants to ask something.'],tuer:['Die Schmiede. Es riecht nach heißem Eisen.','The smithy. It smells of hot iron.']};
for(const k in RB_RAND)I18N_D[RB_RAND[k][0]]=RB_RAND[k][1];
const rbRand=k=>()=>Nar(RB_RAND[k][0]);

/* ---------- Tagebuch ---------- */
Object.assign(RB_N,{5:'Die warme Hand',6:'Der Blasebalg',7:'Ein Tag ohne Siegel'});
{const T_={5:['Ich weiß jetzt, wessen Hand das war. Aurelian saß an meinem Bett, bis ich schlief. Und in derselben Stunde hat Schwester Theda mir ein Stück von zu Hause genommen. Ich weiß nicht, was davon schwerer wiegt.','Now I know whose hand that was. Aurelian sat by my bed until I fell asleep. And in that same hour, Sister Theda took a piece of home from me. I don’t know which of the two weighs more.'],
  6:['In Weidenau durfte ich ein Lamm halten und den Blasebalg treten. Jorin. Ansgar. Dann greife ich an den Verschluss des kleinen Siegels, und die Erinnerung reißt ab.','In Weidenau I was allowed to hold a lamb and work the bellows. Jorin. Ansgar. Then I reach for the clasp of the little seal, and the memory breaks off.'],
  7:['Ich hätte bleiben können. Ein Bett, ein Blasebalg, ein Lamm. Ich war neun, und es tat weh. Ich weiß, dass man das einem Kind nicht vorwirft. Ich sage es mir jeden Abend.','I could have stayed. A bed, a bellows, a lamb. I was nine, and it hurt. I know you don’t blame a child for that. I tell myself so every night.']};
 for(const n in T_){TB.push({k:'rb'+n,w:()=>rbHat(+n),n:'Erinnerung · '+RB_N[n],t:[T_[n][0]]});I18N_D[T_[n][0]]=T_[n][1]}}

/* ---------- Ablauf ---------- */
// Welche der drei bietet das Lagerfeuer an? (rbNext in js/tagebuch.js) Wer die Nacht vor Aurenhall schon hinter sich hat, bekommt sie der Reihe nach.
function rbSpaet(){
  const f=S.flags;if(!f.route||f.endA||f.lichtWeg||f.aurelBoss||f.final)return 0;
  if(!rbHat(5))return f.k6End||f.k6Skip||f.vorNacht?5:0;
  if(!rbHat(6))return f.k7End||f.k7Skip||f.vorNacht?6:0;
  return!rbHat(7)&&f.vorNacht?7:0}
const RB_AB={5:['rb_saal',9,7],6:['rb_markt',4,11],7:['rb_markt',13,8]};
async function rbStart(n){
  S.rbRet={map:S.map,x:S.x,y:S.y,dir:S.dir};S.rb=n;S.rbF={};BGM=n===5?'wiegenlied':'kloster';
  const b=document.body.classList;b.add('rb');b.remove('rbn');b.toggle('rbk',n===5);b.toggle('rbo',n===7);
  if(n===7)await sz('rb7Auf0');
  await go(...RB_AB[n]);S.dir=2;await sz(`rb${n}Auf`);
  if(!S.flags.h_rb){S.flags.h_rb=1;await info('<h3>Rückblende</h3><p>Du spielst eine Erinnerung aus Kaels Kindheit. Folge dem goldenen Pfeil. Ein Menü gibt es hier nicht. Wenn die Erinnerung endet, wacht Kael am Lagerfeuer wieder auf.</p>')}
}
{const alt=rbFrage;rbFrage=async function(n){
  if(n<5)return alt(n);
  if(await ask('Kael starrt in die Flammen. Ein Bild drängt nach oben, alt und verschwommen.',['Sich erinnern','Nicht jetzt'])===0)await rbStart(n)}}
{const alt=rbEnde;rbEnde=async function(){
  const n=S.rb;await alt();S.vis=(S.vis||[]).filter(k=>!k.startsWith('rb_'));document.body.classList.remove('rbk','rbo');
  if(n<5)return;await sz(`rb${n}Feuer`);await rbNacht()}}
// Die Nacht vor Aurenhall: was noch fehlt, kommt von selbst, eine Erinnerung nach der anderen
async function rbNacht(){
  const f=S.flags,n=f.rbSoll&&[5,6,7].find(k=>!rbHat(k));
  if(n)return rbStart(n);
  if(f.rbSoll){delete f.rbSoll;save()}}
{const alt=vorNacht;vorNacht=async function(){await alt();if(!rbHat(7)){S.flags.rbSoll=1;save();await rbNacht()}}}
// Wer mitten in dieser Nacht neu geladen hat, träumt am nächsten Ort weiter
{const alt=onEnter;onEnter=async function(){const m=S.map,r=await alt();
  if(S.flags.rbSoll&&!S.rb&&!S.tt&&!S.auR&&mode==='walk'&&S.map===m&&!S.flags.aurelBoss)await rbNacht();return r}}
{const alt=ents;ents=function(){return S&&S.rb>4?rbSpaetEnts():alt()}}
{const alt=rbGoal;rbGoal=function(){
  const n=S.rb,f=S.rbF||{},t='Erinnerung: '+RB_N[n];if(n<5)return alt();
  if(n===5)return{map:'rb_saal',id:'rbl'+([1,2,3].find(i=>!f['l'+i])||3),t};
  if(n===6)return S.map==='rb_markt'?{map:'rb_markt',id:f.j?'rbtuer':'rbjor',t}:{map:'rb_schmiede',id:'rbbalg',t};
  return{map:'rb_markt',id:'rblinde',t}}}

function rbSpaetEnts(){
  const n=S.rb,f=S.rbF||{},a=[],p=(id,x,y,o)=>a.push({id,x,y,...o}),breit=(id,x,y,b,o)=>{p(id,x,y,o);for(let i=1;i<b;i++)p(id+'_'+i,x+i,y,{spot:1,talk:o.talk})};
  if(S.map==='rb_saal'){
    const H=['#3a2a1a','#c09050','#8a4a26','#1e1a24','#d8c48a','#6a4a30'];
    [4,8,12].forEach((y,j)=>[2,5,8,11,14,17].forEach((x,i)=>{const k=x===8&&y===8,t=rbRand(k?'eigen':'bett');p('rbb'+x+'_'+y,x,y,{prop:'rbbett',leer:k?1:0,haar:H[(i*2+j)%6],talk:t});p('rbc'+x+'_'+y,x,y-1,{spot:1,talk:t})}));
    p('rbk1',1,6,{prop:'rbkerze',talk:rbRand('kerze')});p('rbk2',18,10,{prop:'rbkerze',talk:rbRand('kerze')});
    if(!f.da)for(const[i,x,y]of[[1,6,9],[2,13,9],[3,10,5]])if(!f['l'+i])p('rbl'+i,x,y,{prop:'rblicht',talk:()=>rb5Licht(i)});
    if(f.da){p('rbau',10,9,{lk:RB_AUREL,talk:()=>{}});p('rbth',12,9,{look:'theda',talk:()=>{}});p('rbgl',11,9,f.glas?{prop:'rbglas',talk:()=>{}}:{prop:'rblicht',talk:()=>{}})}
  }
  if(S.map==='rb_markt'){
    p('rblinde',16,7,{prop:'k6linde',talk:n===7?rb7Linde:rbRand('linde')});
    p('rbtuer',7,5,{spot:1,talk:n===6?rb6Tuer:rbRand('tuer')});
    for(let i=0;i<4;i++)p('rbwg'+i,2+i,13,i===1?{prop:'rbwagen',talk:rbRand('wagen')}:{spot:1,talk:rbRand('wagen')});
    if(n===6){
      breit('rbst1',9,13,2,{prop:'rbstand',v:0,talk:rbRand('aepfel')});breit('rbst2',13,13,2,{prop:'rbstand',v:1,talk:rbRand('kaese')});
      p('rbm1',11,13,{look:'baeuerin',talk:rbRand('aepfel')});p('rbm2',15,13,{look:'muellerin',talk:rbRand('kaese')});p('rbm3',18,11,{look:'sbauer',talk:rbRand('bauer')});
      p('rbjor',10,8,{look:'rbjorin',talk:rb6Jorin});p('rblamm',11,8,{prop:'rblamm',talk:rbRand('lamm')});
    }else{
      if(!f.weg)p('rbeimer',11,8,{prop:'rbeimer',an:f.klick?0:1,talk:rbRand('siegel')});
      if(f.weg)p('rbans',6,12,{look:'schmied',talk:()=>{}});else p('rbans',f.sitzt?14:12,f.sitzt?8:7,{look:'schmied',talk:rbRand('ansgar')});
      p('rbjor',f.sitzt?17:18,f.sitzt?8:9,{look:'rbjorin',talk:rbRand('jorin')});
      p('rblamm',f.sitzt?16:17,9,{prop:'rblamm',f:1,ruht:f.sitzt?1:0,talk:rbRand('lamm')});
    }
  }
  if(S.map==='rb_schmiede'){
    breit('rbesse',8,4,2,{prop:'esse',talk:rbRand('esse')});breit('rbbalg',6,5,1,{prop:'rbbalg',t:f.t,talk:rb6Balg});
    p('rbamb',10,6,{prop:'amboss',an:1,talk:rbRand('amboss')});p('rbans',11,6,{look:'schmied',talk:()=>sz('rb6Ans')});
    p('rbeimer',12,7,{prop:'rbeimer',talk:rbRand('eimer')});p('rbki',13,5,{prop:'rbkiste',talk:rbRand('kiste')});p('rbki2',14,5,{prop:'rbkiste',talk:rbRand('kiste')});
    p('rbraus',10,10,{spot:1,talk:rbRand('raus')});p('rbfa',5,5,{prop:'tvfass',talk:rbRand('eimer')});p('rbho',5,8,{prop:'holz',talk:rbRand('holz')});p('rbho2',5,9,{prop:'holz',talk:rbRand('holz')});p('rbwa',14,8,{prop:'waffenst',talk:rbRand('waffen')});
  }
  return a}

// 5 · Die warme Hand
async function rb5Licht(i){
  const f=S.rbF;sfx('ok');await sz('rb5L'+i);f['l'+i]=1;if(!(f.l1&&f.l2&&f.l3))return;
  await fadeTo(1,500);f.da=1;placePlayer(9,8);S.dir=2;await fadeTo(0,600);await sz('rb5Da');
  await sz('rb5W'+(await ask('Aurelian wartet auf eine Antwort.',['„Bleibt Ihr hier?“','Sich zur Wand drehen'])===1?1:0));
  f.glas=1;sfx('heal');await sz('rb5Aus');await rbEnde();
}
// 6 · Der Blasebalg
async function rb6Jorin(){const f=S.rbF;if(f.j)return sz('rb6Jor2');await sz('rb6Jor');f.j=1}
async function rb6Tuer(){if(!S.rbF.j)return sz('rb6Tuer0');await go('rb_schmiede',10,9);S.dir=0;await sz('rb6Drin')}
async function rb6Balg(){
  const f=S.rbF;f.b=(f.b||0)+1;f.t=now;sfx('hit');if(f.b>2)GL=now+400;await sleep(500);await sz('rb6B'+Math.min(3,f.b));if(f.b>2)await rbEnde();
}
// 7 · Ein Tag ohne Siegel
async function rb7Linde(){
  const f=S.rbF;if(f.sitzt)return;
  await fadeTo(1,400);f.sitzt=1;placePlayer(15,8);S.dir=2;await fadeTo(0,500);await sz('rb7Sitz');
  for(let i=0;i<=3;i++){
    const r=await ask('Der Eimer steht im Gras. Das Zischen ist fast verstummt.',i<3?['Noch einen Augenblick','Das Siegel anlegen']:['Das Siegel anlegen']);
    if(i===3||r===1)break;await sz('rb7E'+(i+1));
  }
  await sz('rb7An');f.klick=1;sfx('ok');document.body.classList.remove('rbo');GL=now+500;await sleep(900);await sz('rb7Weg');
  // Kael sitzt hinten auf dem Wagen: Der Wagen wird davor gemalt, nur der Kopf schaut heraus
  await fadeTo(1,700);placePlayer(3,12);S.dir=3;f.weg=1;await fadeTo(0,700);await sz('rb7Fahrt');await rbEnde();
}
