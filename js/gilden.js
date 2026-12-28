// Sunseal · Die Gilden: Gildenhof in Aurenhall, Gildenbuch, Ränge und die acht Missionen der Essegilde
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gildenruestung.js, vor monsterbuch.js).
/* Vier Gilden teilen sich einen Hof. Hier stehen der Hof und die Essegilde, die anderen drei in gildenwerk.js und ihren eigenen Dateien.
   Der Orden löscht Namen, die Gilden schreiben sie auf. 782 gab die Krone allen vieren einen Freibrief für je eine Lieferung nach Kessel.
   Die Essegilde lieferte vierzig Sperrketten. Nur Ansgar sagte Nein, sein Name wurde aus dem Buch gekratzt.
   S.flags: ge_ein   Kael steht im Gildenbuch
     ge_m<n>  Mission der Essegilde: 1 angenommen, 2 erledigt (zurück zu Thekla), 3 abgeschlossen
     ge_t<n>  Torfstellen, ge_h<n> Helme, ge_s6/ge_s7 Schritte in Mission 6 und 7
     ge_ludo  1 gemeldet, 2 Medizin bezahlt, 3 geschwiegen; ge_ludoX Kael hat Theklas Antwort darauf gehört
     gMeister Gilde, in der Kael Meister ist (nur eine je Durchgang)
     rs_<id>  Stufe der persönlichen Rüstung, vier_<id> das eine Meisterstück (Waffe +4, Rüstung +5) (gildenruestung.js, smithMenu)
   Gildenmissionen geben keine Risse, darum verschieben sie kein Ende. */

/* ---------- Ränge ---------- */
const GE_RANG=['',['{Anwärter|Anwärterin}','Applicant'],['Lehrling','Apprentice'],['{Geselle|Gesellin}','Journeyman'],['{Altgeselle|Altgesellin}','Senior Journeyman'],['{Meister|Meisterin}','Master']];
const geFl=()=>(S&&S.flags)||{};
const GE_P={esse:'ge',hand:'gs',faehrte:'gf',handel:'gl'};// Vorsilbe der S.flags je Gilde; die drei anderen Gilden stehen in gildenwerk.js
const geM=n=>geFl()['ge_m'+n]||0;
const geMeister=()=>geFl().gMeister||'';
function geRang(g){
  const p=GE_P[g];if(!p||!geFl()[p+'_ein'])return 0;
  if(geMeister()===g)return 5;const zu=n=>geFl()[p+'_m'+n]===3;
  return[5,6,7].every(zu)?4:[2,3,4].every(zu)?3:zu(1)?2:1}
let G_ZEIGT=0;// 1, solange questwechsel.js die ruhenden Aufträge für die Liste sammelt
const gOffen=()=>{const f=geFl();return !!(S&&f.hirte&&!S.tt&&!S.rb&&!S.auR&&!f.endA&&!f.lichtWeg&&!(f.endB&&!f.route)&&(G_ZEIGT||!auAktiv()))};
// Schmiede: ab Geselle 15 Prozent Nachlass, ab Altgeselle ein Stück je Held eine Stufe weiter, Waffe +4, Rüstung +5 (smithMenu in story.js, Schmelzstahl in schmelze.js)
const GE_VIER={g:600,m:{schuppe:3,splitter:3}};
const upMax=(m,id)=>VW[id]?0:(geRang('esse')>=4&&(!geFl()['vier_'+m.id]||geFl()['vier_'+m.id]===id)?1:0)+upBasis(EQ[id]&&EQ[id].s);
const upRezept=(k,u)=>{const r=u>=3?GE_VIER:RECIPE[k][u];return geRang('esse')>=3?{...r,g:Math.round(r.g*.085)*10}:r};

/* ---------- Leute ---------- */
Object.assign(LK,{
  gelehrling:{hair:'#c8803a',hs:'short',skin:'#f0c8a4',a:{t:'leder',c:'#5a4634',trim:'#8a6a44'},legs:'#4a4038',kid:1},
  gejette:{hair:'#3a2a24',hs:'short',fem:1,skin:'#c89068',a:{t:'leder',c:'#4a4a5a',trim:'#8a8a98'},w:{t:'hammer',c:'#8a8c98'},legs:'#33303c'},
  gealt:{hair:'#d8d4cc',hs:'short',beard:'#d8d4cc',skin:'#d0a080',a:{t:'leder',c:'#4e3e36',trim:'#7a6450'},w:{t:'stock',c:'#7a5a3a'},legs:'#3a3230'},
  gekraemer:{hair:'#4a3020',hs:'short',beard:'#4a3020',skin:'#e0b088',a:{t:'tunic',c:'#7a5a2a',trim:'#c8a050'},h:{t:'hut',c:'#4a3a24'},legs:'#4a4030'}
});
Object.assign(NF,{
  gelehrling:{f:'wirr',auge:'rund',iris:'#6a8a4a',freck:1,schuerze:'#5a4434'},
  gejette:{f:'bob',auge:'klar',iris:'#4a5a7a',schuerze:'#3a3440'},
  gealt:{f:'glatze',bart:'voll',auge:'weich',iris:'#7a8a9a',alt:2,schuerze:'#4a3a30'},
  gekraemer:{f:'locken',bart:'schnauz',auge:'klein',iris:'#6a5a3a',breit:1,spott:1}
});
for(const id of['gelehrling','gejette','gealt','gekraemer'])nfAnmelden(id);
Object.assign(PORT,{Thekla:'schmiedin',Ludo:'gelehrling',Jette:'gejette','Altmeister Rochus':'gealt','Krämer':'gekraemer'});
Object.assign(I18N_D,{'Altmeister Rochus':'Old Master Rochus','Krämer':'Peddler'});

/* ---------- Karte ---------- */
MAPS.gildenhof={name:'Gildenhof',bg:'stadt',rows:[
  '########################',
  '#fRRRRffRRRRffRRRRfRRRR#',
  '#fHHHHffHHHHffHHHHfHHHH#',
  '#fHDHHffHDHHffHDHHfHDHH#',
  '#ffffffffffffffffffffff#',
  '#fffffffff,,,,,ffffffff#',
  '#ff,,,,,,,,,,,,,,,,,,ff#',
  '#ff,ffffffffffffffff,ff#',
  '#ff,ffffffffffffffff,ff#',
  '#ff,ffffffffffffffff,ff#',
  '#ff,ffffffffffffffff,ff#',
  '#ff,,,,,,,,,,,,,,,,,,ff#',
  '#fffffffffff,ffffffffff#',
  '#fFffffffFff,ffFfffffFf#',
  '#FFfffffffff,fffffffffF#',
  '############,###########'],
  exits:[{x:12,y:15,to:'stadt',tx:3,ty:4}]};
MAPS.stadt.exits.push({x:3,y:3,to:'gildenhof',tx:12,ty:13});// die Tür selbst ist fest, hinein führt das Ansprechen (gehof)
// Bildzeichen über der Tür, auf der Ortskarte und unter „Wichtige Orte“ (svcBubble in story.js), sobald der Hof offen ist
Object.defineProperty(SVC_ID,'gehof',{enumerable:true,get:()=>gOffen()?'z':undefined});SVC.z=['Gilden','#d8a860'];
OUTDOOR.add('gildenhof');KG_KARTE.gildenhof='stadt';WMN.gildenhof='Gildenhof';
GB_STIL.gildenhof={dach:['rot'],je:{2:'rot',8:'gruen',14:'blau',19:'schiefer'},wand:['#d8c8a8','#a8926e','#ece0c4'],balken:'#4a3224'};
TRAVEL.push(['gildenhof',12,13]);Object.assign(I18N_D,{Gildenhof:'Guild Yard',Gilden:'Guilds','Fährtengilde':'Trackers’ Guild',Handelsgilde:'Merchants’ Guild','Stille Hand':'Silent Hand',Schlosserei:'Locksmith'});
// Hinter den Wappen leuchten keine Fenster, sonst überstrahlen sie die Farben
{const alt=gbHaus;gbHaus=function(key,x,y,w,h,t){const b=alt(key,x,y,w,h,t);if(key==='gildenhof'||key==='stadt'&&x===2&&y===1)b.licht=b.licht.filter(([a,c])=>c<y*16+16||c>=y*16+32||key==='gildenhof'&&(a>>4)!==x+1);return b}}

/* ---------- Dinge im Hof und unterwegs ---------- */
// Farbe und Zeichen jeder Gilde, überall gleich: am Haus in Aurenhall, an den Türen, auf den Bannern (ortsdeko.js) und auf der Karte
const GE_FARBE={esse:['#a83a26','#d8604a','#6e2016'],faehrte:['#4a7a34','#74a856','#2c4e20'],handel:['#34589c','#5e86cc','#203a6c'],hand:['#5a5470','#8a84a4','#383450']};// Tuch, Licht, Schatten
const GE_NAME={esse:'Essegilde',faehrte:'Fährtengilde',handel:'Handelsgilde'};
const geGilde=g=>g==='hand'?(geFl().gs_ein?'Stille Hand':'Schlosserei'):GE_NAME[g];// die vierte Gilde gibt sich erst zu erkennen, wenn Kael dazugehört
const GE_ZEICHEN={// 13x13
  esse:R=>{R(2,1,9,5,'#e4e8f2');R(2,1,9,1,'#ffffff');R(1,2,1,3,'#e4e8f2');R(2,5,9,1,'#9aa2b6');R(6,6,2,7,'#e0b070');R(7,6,1,7,'#a87440')},
  faehrte:R=>{const c='#f4e8c0';for(const[a,b]of[[0,4],[3,1],[8,1],[11,4]])R(a,b,2,3,c);R(4,6,5,2,c);R(3,8,7,3,c);R(3,11,2,1,c);R(8,11,2,1,c)},
  handel:R=>{const c='#ffd060';for(let y=0;y<13;y++)for(let x=0;x<13;x++){const d=Math.hypot(x-6,y-6);if(d>4.6&&d<6.5||d<1.6)R(x,y,1,1,c)}for(let i=2;i<11;i++){R(i,6,1,1,c);R(6,i,1,1,c)}for(const i of[3,4,8,9]){R(i,i,1,1,c);R(i,12-i,1,1,c)}},
  hand:R=>{const c='#e4e4f0';R(4,0,5,1,c);R(3,1,2,4,c);R(8,1,2,4,c);R(4,5,5,1,c);R(6,6,2,7,c);R(8,9,2,1,c);R(8,11,3,2,c)}};
// Wappen einer Gilde, 17x19: Eisenrand, farbiges Feld, Zeichen, unten spitz. kratz = zerkratztes Zeichen
function geWappen(R,x,y,g,kratz){
  const[f,h,d]=GE_FARBE[g],form=(o,c)=>{R(x+o,y+o,17-o*2,14-o,c);for(let i=0;i<5-o;i++)R(x+o+1+i*(o?1.6:1.5),y+14+i,15-o*2-i*(o?3.2:3),1,c)};
  form(0,'#1a1020');form(1,'#d8b060');form(2,f);R(x+2,y+2,13,1,h);R(x+2,y+3,1,10,h);R(x+14,y+3,1,10,d);
  GE_ZEICHEN[g]((a,b,w,q,c)=>R(x+2+a,y+3+b,w,q,c));
  if(kratz)for(const[a,b]of[[0,0],[4,-1],[-3,3]])for(let i=0;i<10;i++){R(x+4+a+i,y+12+b-i,1,1,i%4?'#1a1020':'#f0dcb0')}}
Object.assign(ORT_BILD,{
 geschild(R,x,y,e){geWappen(R,x-1,y-19,e.g);if(e.zettel){R(x+5,y+3,6,7,'#1a1020');R(x+6,y+4,4,5,'#f0e6c8');R(x+7,y+5,2,1,'#6a5a4a');R(x+7,y+7,2,1,'#6a5a4a')}},
 // Tür in Aurenhall: über die ganze Hauswand ein Balken, daran die vier Wappen, das vierte zerkratzt. Zwei Lampen, solange der Hof offen ist
 getuer(R,x,y,e){const X=x-16;R(X,y-19,64,5,'#1a1020');R(X+1,y-18,62,3,'#8a5e36');R(X+1,y-18,62,1,'#c8945a');
  for(const[i,g]of['esse','faehrte','handel','hand'].entries()){const a=X-2+i*17;R(a+4,y-15,1,3,'#1a1020');R(a+12,y-15,1,3,'#1a1020');geWappen(R,a,y-14,g,g==='hand')}
  for(const a of[-6,18]){R(x+a,y+6,5,8,'#1a1020');R(x+a+1,y+7,3,5,e.an?(Math.floor(now/260+a)%5?'#ffd070':'#ffe8a0'):'#4a4658');R(x+a+1,y+12,3,1,'#8a6a3a');if(e.an)hsSchein(x+a+2,y+9,13,'#ffb060',.2+.04*Math.sin(now/500+a))}},
 // Die große Esse: Rauchfang aus Bruchstein, Glut, Funken
 esse(R,x,y){const u=Math.floor(now/130)%3,p=.5+.5*Math.sin(now/260);
  R(x-3,y+12,40,5,'rgba(0,0,0,.35)');R(x-2,y-22,36,37,'#1a1020');R(x-1,y-21,34,35,'#6a6470');for(let j=0;j<6;j++)for(let i=0;i<4;i++)R(x-1+i*9+(j%2?4:0),y-21+j*6,8-(j%2&&i===3?4:0),5,(i*3+j*5)%4?'#7a7482':'#8c8694');
  R(x+4,y-34,24,13,'#1a1020');R(x+5,y-33,22,12,'#5a5462');R(x+5,y-33,22,2,'#8c8694');R(x+3,y-6,26,17,'#1a1020');R(x+4,y-5,24,15,'#3a1410');hsSchein(x+16,y+4,30,'#ff8a30',.16+.06*p);
  R(x+5,y+3,22,6,'#c83a14');R(x+7,y+2-u%2,18,5,'#ff7a20');R(x+10,y+1+u%2,12,4,'#ffc040');R(x+13,y+3,5,2,'#fff4c0');for(let i=0;i<4;i++){const k=(now/1100+i*.27)%1;if(k<.9)R(Math.round(x+9+i*4+Math.sin(k*7+i)*3),Math.round(y-2-k*28),1,1,k<.5?'#ffd060':'#ff7a30')}
  R(x-1,y+9,34,4,'#4a4450');R(x-1,y+9,34,1,'#9a94a2');for(let i=0;i<3;i++){const k=(now/3000+i/3)%1;g.globalAlpha=.3*(1-k);R(Math.round(x+14+Math.sin(k*5+i)*4),Math.round(y-36-k*20),4,4,'#a8a0b0')}g.globalAlpha=1},
 amboss(R,x,y,e){R(x+3,y+9,11,6,'#1a1020');R(x+4,y+9,9,5,'#6a4a2e');R(x+4,y+9,9,1,'#9a7248');R(x-1,y+1,18,6,'#1a1020');R(x,y+2,15,3,'#9aa2b2');R(x,y+2,15,1,'#e8ecf6');R(x-1,y+3,3,2,'#7a8292');R(x+5,y+5,7,4,'#5a6272');if(e.an){R(x+5,y+1,6,1,'#ffb040');hsSchein(x+8,y+1,8,'#ff9a40',.25)}},
 gildentafel(R,x,y){R(x,y+12,96,5,'rgba(0,0,0,.3)');for(const a of[3,46,88]){R(x+a,y+8,5,8,'#1a1020');R(x+a+1,y+8,3,7,'#5a3a22')}R(x-1,y-2,98,12,'#1a1020');R(x,y-1,96,8,'#8a5e36');R(x,y-1,96,2,'#b88650');for(let i=0;i<5;i++)R(x+4+i*19,y+3,13,1,'#6e4826');R(x,y+7,96,2,'#5a3a22');
  // vier Plätze, vier Becher: rot, grün, blau, grau
  for(const[i,c]of['#a84030','#4a7a3a','#3a5a9a','#6a6478'].entries()){R(x+12+i*22,y-4,5,6,'#1a1020');R(x+13+i*22,y-3,3,4,c);R(x+13+i*22,y-3,1,4,'rgba(255,255,255,.35)')}
  R(x+27,y-1,7,4,'#e8dcc0');R(x+66,y,8,3,'#d8c8a0');R(x+68,y+1,4,1,'#8a7a5a')},
 buchpult(R,x,y){R(x+5,y+6,6,10,'#1a1020');R(x+6,y+6,4,9,'#6a4426');R(x-2,y-3,20,11,'#1a1020');R(x-1,y-2,18,9,'#8a5a32');R(x,y-4,16,8,'#f0e6cc');R(x+8,y-4,1,8,'#a89870');for(let i=0;i<3;i++){R(x+2,y-2+i*2,5,1,'#7a6a5a');R(x+10,y-2+i*2,4,1,'#7a6a5a')}const p=Math.floor(now/600)%5;R(x+14,y-9,1,6,'#e8e4f0');R(x+13,y-10,2,3,p?'#ffffff':'#d8d4e8')},
 // Siebzehn Helme an der Wand der Esse
 helmwand(R,x,y){x-=14;R(x-1,y-13,50,24,'#1a1020');R(x,y-12,48,22,'#5a4030');R(x,y-12,48,1,'#8a6644');for(let i=0;i<17;i++){const a=i%6,b=i/6|0,X=x+2+a*8+(b===2?4:0),Y=y-10+b*7;R(X,Y+1,6,4,'#1a1020');R(X+1,Y,4,3,i%4?'#a89058':'#c8b070');R(X,Y+3,6,1,'#7a663a');R(X+2,Y+1,1,1,'#fff0b0')}},
 gehelme(R,x,y,e){for(let i=0;i<(e.n||5);i++){const X=x-3+(i*5)%17,Y=y+9-(i/4|0)*4;R(X,Y,7,5,'#1a1020');R(X+1,Y+1,5,3,'#a89058');R(X+2,Y+1,1,1,'#fff0b0');R(X,Y+4,7,1,'#6a5630')}},
 gespaten(R,x,y,e){R(x-1,y+9,18,6,'#1c140e');R(x,y+10,16,4,'#3a2a1c');for(let i=0;i<3;i++)R(x+1+i*5,y+8,4,3,i%2?'#4a3624':'#5a4230');if(e.leer)return;R(x+7,y-9,3,19,'#1a1020');R(x+8,y-8,1,17,'#e0b880');R(x+5,y-10,7,2,'#c89a60');R(x+6,y+4,5,6,'#6a6e7a')},
 gepfosten(R,x,y){for(const a of[-4,14]){R(x+a,y-9,6,24,'#1a1020');R(x+a+1,y-8,4,22,'#4a4048');R(x+a+1,y-8,1,22,'#7a6e78')}R(x-2,y-3,3,3,'#8a8c98');for(let i=0;i<7;i++){const b=Math.round(Math.sin(i/6*Math.PI)*5);R(x+1+i*2,y+b,3,2,i%2?'#8a8c98':'#5a5c68')}},
 geketten(R,x,y,e){for(const a of[1,6,11])for(let i=0;i<8;i++){R(x+a+(i%2),y-14+i*3,2,3,'#1a1020');R(x+a+(i%2),y-14+i*3,1,2,i%3?'#8a8c98':'#c0c4d0')}if(!e.frei){R(x-2,y+10,20,5,'#1a1020');R(x-1,y+11,18,3,'#4a4450')}},
 gelade(R,x,y){R(x-1,y-1,33,16,'#1a1020');R(x,y,31,14,'#6a4a2e');R(x,y,31,3,'#96683e');for(let i=0;i<4;i++){R(x+3+i*7,y+4,1,7,'#e0e4f0');R(x+2+i*7,y+10,3,1,'#c89a40');R(x+3+i*7,y+11,1,2,'#4a2a1a')}}
});

/* ---------- Texte ---------- */
const geKoloss=()=>!!geFl().koloss,geNicht=fn=>()=>!fn();
szNeu({
 geTuerZu:[['','Eine schwere Tür. Am Balken darüber hängen vier Wappen: ein Hammer, eine Pfote, ein Rad. Das vierte hat jemand zerkratzt.','A heavy door. Four crests hang from the beam above it: a hammer, a paw, a wheel. Someone has scratched out the fourth.'],
  ['','Dahinter hämmert jemand. Auf Klopfen öffnet niemand.','Someone is hammering behind it. Nobody answers a knock.']],
 geTuerAuf:[['','Die Tür mit den vier Zeichen steht einen Spalt offen. Es riecht nach Kohle und nach Suppe.','The door with the four signs stands ajar. It smells of coal and soup.']],
 geHof:[['','Ein Hof, vier Türen, ein langer Tisch. An keiner Wand hängt eine Sonne.','A yard, four doors, one long table. There is no sun on any wall.'],
  ['Lyra','Vier Becher stehen da. Als käme gleich jemand zum Essen.','Four cups are set out. As if someone were about to come and eat.',rjHat('lyra')],
  ['K','Der Hohepriester hat von diesem Ort nie etwas gesagt.','The High Priest never said anything about this place.',hsBlind],
  ['Brann','Was der Orden nicht sagt, ist meistens das Interessante.','What the Order doesn’t mention is usually the interesting part.',rjHat('brann')]],
 geWill:[['Thekla','Ihr kommt also doch mal hinter die Tür. Am Stand draußen verkaufe ich. Hier schmiede ich.','So you’ve made it past the door after all. At the stall outside, I sell. In here, I forge.'],
  ['Thekla','Ich heiße Thekla. Nach dem Namen hat mich draußen noch keiner gefragt.','My name is Thekla. Nobody out there has ever asked.'],
  ['K','Was ist das hier?','What is this place?'],
  ['Thekla','Vier Gilden. Wer jagt, wer fährt, wer schmiedet. Und die Schlosserei. Die Krone lässt uns in Ruhe, und wir reden nicht darüber, warum.','Four guilds. Those who hunt, those who haul, those who forge. And the locksmiths. The Crown leaves us alone, and we don’t talk about why.'],
  ['Thekla','Mir fehlen Hände, die keine Angst vor Hitze haben. Wer mitmacht, schreibt seinen Namen ins Buch. Selbst. Das macht hier keiner für Euch.','I’m short of hands that don’t fear the heat. If you join, you write your name in the book. Yourself. Nobody does that for you here.']],
 geSpaeter:[['Thekla','Das Buch läuft nicht weg.','The book isn’t going anywhere.']],
 geEin:[['','Das Gildenbuch ist schwer wie ein Amboss. Seite um Seite stehen Namen darin, jeder in einer anderen Schrift.','The guild book is as heavy as an anvil. Page after page of names, each in a different hand.'],
  ['','Kael schreibt den eigenen Namen darunter. Die Tinte braucht lange zum Trocknen.','Kael writes one more name beneath them. The ink takes a long time to dry.'],
  ['K','In den Listen des Ordens stehe ich mit einer Nummer.','In the Order’s lists I am a number.'],
  ['Thekla','Dann steht Ihr jetzt zum ersten Mal irgendwo richtig drin.','Then this is the first list that has you right.']],
 // 1 Der erste Nagel
 ge1a:[['Thekla','Jeder fängt mit einem Nagel an. Ein Nagel verzeiht nichts. Zu früh, und er reißt. Zu spät, und er bleibt krumm.','Everyone starts with a nail. A nail forgives nothing. Too early and it splits. Too late and it stays crooked.'],
  ['Thekla','Der Amboss steht da drüben. Schlagt, wenn das Eisen hell ist.','The anvil is over there. Strike when the iron is bright.']],
 ge1b:[['','Der Hammer liegt gut in der Hand. Kael schlägt, bevor Thekla etwas erklärt.','The hammer sits well in the hand. Kael strikes before Thekla explains a thing.']],
 ge1c:[['','Ein Nagel. Er ist gerade.','A nail. It is straight.'],
  ['K','Ich habe das noch nie gemacht.','I’ve never done this before.'],
  ['','Die Hände sagen etwas anderes.','The hands say otherwise.']],
 ge1d:[['Thekla','Zeigt her. ...Wer hat Euch beigebracht, den Kopf zum Schluss noch einmal zu drehen?','Let me see. ...Who taught you to give the head one last turn?'],
  ['K','Niemand. Glaube ich.','No one. I think.'],
  ['Thekla','So drehen sie ihn nur in Weidenau.','Only in Weidenau do they turn it like that.'],
  ['','Thekla schlägt den Nagel in den Türbalken, neben hundert andere.','Thekla drives the nail into the door beam, next to a hundred others.']],
 // 2 Schuppen für den Ofen
 ge2a:[['Thekla','Die große Esse braucht eine neue Haut. Ziegel springen mir weg, wenn ich sie richtig heiß mache.','The great forge needs a new skin. Bricks crack on me when I really heat it up.'],
  ['Thekla','Wyrmschuppen halten. Auf dem Bergpass liegt ein Wyrm auf dem alten Trägerweg. Ein echter, kein Schatten. Fragt die Träger, wen er schon gebissen hat.','Wyrm scales hold. There’s a wyrm lying on the old porters’ trail up on the pass. A real one, not a shadow. Ask the porters who it has bitten.']],
 ge2b:[['','Der Wyrm liegt zusammengerollt auf dem Weg. Unter ihm klemmt ein Tragekorb.','The wyrm lies coiled on the trail. A pack basket is wedged beneath it.']],
 ge2c:[['','Kael löst die Schuppen vorsichtig ab. Sie sind noch warm.','Kael carefully pries off the scales. They are still warm.'],
  ['','Im Tragekorb liegen Decken und ein Laib Brot, hart wie Stein. Kael stellt den Korb an den Wegrand, wo man ihn sieht.','In the basket are blankets and a loaf of bread, hard as stone. Kael sets the basket by the trail, where it can be seen.']],
 ge2d:[['Thekla','Die sind dick genug. Tretet zurück.','These are thick enough. Step back.'],
  ['','Thekla setzt die Schuppen in den Rauchfang und legt nach. Zum ersten Mal seit Jahren wird die Esse weiß.','Thekla sets the scales in the hood and stokes the fire. For the first time in years, the forge burns white.'],
  ['Ludo','Das sieht man bis zur Kathedrale!','You can see that all the way to the cathedral!'],
  ['Thekla','Sollen sie es sehen.','Let them see it.']],
 // 3 Torf
 ge3a:[['Thekla','Kohle brennt heiß. Torf brennt lange. Für gutes Eisen braucht man beides.','Coal burns hot. Peat burns long. Good iron needs both.'],
  ['Thekla','Früher kam jede Woche ein Karren aus dem Irrmoor. Dann hat Euer Orden dort sauber gemacht. Seitdem kommt keiner mehr.','There used to be a cart from the Misty Bog every week. Then your Order cleaned up there. Nobody has come since.'],
  ['K','Dort leben Schatten.','There are shadows living there.',hsBlind],
  ['Thekla','So. Dann habe ich wohl zwölf Jahre lang bei Schatten eingekauft. Sie haben immer pünktlich geliefert.','I see. Then I suppose I bought from shadows for twelve years. They always delivered on time.',hsBlind],
  ['K','Ich weiß, wer dort gewohnt hat.','I know who lived there.',hsSieht],
  ['Thekla','Drei Stiche reichen. Die Stellen erkennt Ihr an den Spaten.','Three cuts will do. You’ll know the spots by the spades.']],
 ge3t1:[['','Ein Spaten steckt im Torf. Der Griff ist blank vom Arbeiten.','A spade is stuck in the peat. The handle is worn smooth from work.'],
  ['K','Wer Spaten blank arbeitet, hat Hände.','Whoever wears a spade smooth has hands.'],
  ['Lyra','Und jemanden, der abends fragt, wie der Tag war.','And someone who asks in the evening how the day was.',rjHat('lyra')]],
 ge3t2:[['','Neben dem zweiten Spaten steht ein Paar Holzschuhe, ordentlich nebeneinander. Dahinter blubbert es.','Next to the second spade stands a pair of clogs, neatly side by side. Something bubbles behind them.']],
 ge3t3:[['','Der dritte Spaten ist kleiner als die anderen. Er passt einem Kind.','The third spade is smaller than the others. It would fit a child.'],
  ['','Kael will ihn aus dem Boden ziehen. Etwas zieht von unten.','Kael goes to pull it from the ground. Something pulls from below.']],
 ge3c:[['','Der Sack ist voll. Die Spaten bleiben stehen.','The sack is full. The spades stay where they are.']],
 ge3d:[['Thekla','Guter, schwarzer Torf. Der brennt bis übermorgen.','Good black peat. This will burn until the day after tomorrow.'],
  ['Thekla','Habt Ihr die Spaten mitgebracht?','Did you bring the spades back?'],
  ['K','Nein. Vielleicht kommt noch jemand.','No. Someone might still come.'],
  ['','Thekla sagt nichts. Aber sie legt den ersten Stich selbst auf das Feuer.','Thekla says nothing. But she lays the first piece on the fire herself.']],
 // 4 Das falsche Zeichen
 ge4a:[['','Auf dem Amboss liegt ein Schwert, in zwei Teilen.','A sword lies on the anvil, in two pieces.'],
  ['Thekla','Das ist einer Wache beim Üben zerbrochen. Mein Zeichen ist drauf. Ich habe es nicht geschmiedet.','A guard broke this in training. It has my mark on it. I didn’t forge it.'],
  ['Thekla','Jedes Stück trägt ein Zeichen. Wenn das Zeichen lügt, sind wir nicht besser als andere Leute mit schönen Zeichen.','Every piece bears a mark. If the mark lies, we’re no better than other people with pretty emblems.'],
  ['Thekla','In der Stadt steht seit einer Woche ein Krämer mit billigen Klingen. Fangt bei dem an.','A peddler has been selling cheap blades in the city for a week. Start with him.']],
 ge4k:[['Krämer','Echte Gildenklingen! Halber Preis! Der Hammer im Kreis, seht Ihr?','Genuine guild blades! Half price! The hammer in the circle, see?'],
  ['','Kael biegt eine Klinge über das Knie. Sie bleibt krumm.','Kael bends a blade over one knee. It stays bent.'],
  ['Krämer','...Die war schon so.','...It was like that before.'],
  ['K','Von wem sind sie?','Who made them?'],
  ['Krämer','Von so einem Jungen mit Ruß an den Ohren. Er will immer nur Kupfer, nie Silber. Silber fällt auf, sagt er. Mehr weiß ich nicht!','Some boy with soot on his ears. He only ever takes copper, never silver. Silver gets noticed, he says. That’s all I know!'],
  ['','Der Krämer packt so schnell zusammen, dass er die Hälfte vergisst.','The peddler packs up so fast that he forgets half his wares.']],
 ge4l:[['','Ludo sieht die krumme Klinge und wird unter dem Ruß ganz weiß.','Ludo sees the bent blade and goes white beneath the soot.'],
  ['Ludo','Das waren nur die Reste. Aus der Kiste. Die wollte sie einschmelzen.','They were just scraps. From the crate. She was going to melt them down.'],
  ['Ludo','Meine Schwester hustet Blut. Die Apothekerin will hundert Gold. Ich verdiene vier Kupfer am Tag, das dauert ...','My sister is coughing blood. The apothecary wants a hundred gold. I earn four coppers a day, that would take ...'],
  ['Ludo','Ich habe es ausgerechnet. Das dauert zu lange.','I worked it out. It takes too long.']],
 ge4l1:[['K','Das musst du Thekla sagen. Oder ich tue es.','You have to tell Thekla. Or I will.'],['Ludo','Dann sagt Ihr es. Ich kann das nicht.','Then you tell her. I can’t.'],['','Ludo hängt seine Schürze an den Haken. Ganz gerade.','Ludo hangs his apron on the hook. Perfectly straight.']],
 ge4l2:[['','Kael zählt hundert Gold auf den Amboss.','Kael counts a hundred gold onto the anvil.'],['Ludo','Das kann ich nie zurückzahlen.','I can never pay that back.'],['K','Dann schmiede Klingen, die halten.','Then forge blades that hold.'],['Ludo','Ich sage es ihr selbst. Heute noch. Bevor ich mich nicht mehr traue.','I’ll tell her myself. Today. Before I lose my nerve.']],
 ge4l3:[['K','Der Krämer kommt nicht wieder. Und ich habe nichts gesehen.','The peddler won’t be back. And I didn’t see anything.'],['Ludo','Danke. Danke! Es kommt nie wieder vor.','Thank you. Thank you! It’ll never happen again.'],['','Hinter ihm in der Kiste fehlen noch immer vierzehn Klingen.','In the crate behind him, fourteen blades are still missing.']],
 ge4d1:[['Thekla','Ludo also.','So it was Ludo.'],['Thekla','Ich habe ihn weggeschickt. So ist die Regel. Ein falsches Zeichen, und man geht.','I sent him away. That’s the rule. One false mark and you go.'],['','Sie sieht zu dem leeren Haken hinüber.','She looks over at the empty hook.'],['Thekla','Warum er es getan hat, habe ich erst danach gefragt. Das war falsch herum.','I only asked why he did it afterward. That was the wrong way around.']],
 ge4d2:[['Thekla','Ludo war schon da. Er hat alles gesagt, sehr schnell und mit geschlossenen Augen.','Ludo has already been here. He told me everything, very fast, with his eyes closed.'],['Thekla','Er schmiedet jede Klinge nach, bis sie hält. Und die Apothekerin schreibt ab jetzt bei mir an.','He’ll reforge every blade until it holds. And from now on, the apothecary puts it on my tab.'],['Thekla','Von dem Gold hat er auch erzählt. Das war anständig. Sagt es nicht weiter, sonst wollen alle.','He told me about the gold, too. That was decent of you. Don’t spread it around, or they’ll all want some.']],
 ge4d3:[['K','Der Krämer ist weg. Woher er sie hatte, wollte er nicht sagen.','The peddler is gone. He wouldn’t say where he got them.'],['','Thekla sieht Kael lange an. Dann sieht sie zu Ludo hinüber.','Thekla looks at Kael for a long time. Then she looks over at Ludo.'],['Thekla','So. Dann hoffen wir, dass nicht noch mehr davon im Umlauf sind.','I see. Then let’s hope there aren’t any more of them going around.']],
 ge4x:[['Thekla','Eine der Klingen ist gebrochen. Bei der Torwache. Der Junge hat zwei Finger weniger und eine Mutter, die mich gefragt hat, ob das mein Zeichen ist.','One of those blades broke. At the gate watch. The boy has lost two fingers, and his mother asked me whether that is my mark.'],['Thekla','Ludo hat mir gestern alles erzählt. Auch, dass Ihr es wusstet.','Ludo told me everything yesterday. Including that you knew.'],['K','Ich wollte ihm helfen.','I wanted to help him.'],['Thekla','Das weiß ich. Schweigen fühlt sich immer so an, als würde es jemandem helfen.','I know. Keeping quiet always feels as if it helps someone.']],
 // 5 Siebzehn Helme
 ge5a:[['Thekla','In der Mine am Grenzweg haben Leute für uns Erz geschlagen. Siebzehn. Der Orden sagt, es war ein Einsturz.','In the mine on the border road, people dug ore for us. Seventeen of them. The Order says there was a cave-in.'],
  ['Thekla','Wir schlagen jedem seinen Namen in den Helm, damit man weiß, wen man ausgräbt. Bringt mir die Helme.','We stamp every miner’s name into their helmet, so you know who you’re digging out. Bring me the helmets.'],
  ['Thekla','Ein Wyrm hat sie sich ins Nest geschleppt, ganz hinten. Der sammelt alles, was glänzt.','A wyrm dragged them off to its nest, all the way in the back. It collects anything that shines.']],
 ge5h1:[['','Sechs Helme. In jedem steht innen ein Name.','Six helmets. There is a name inside each of them.'],
  ['','Kael hält einen ins Licht. Die Schrift verschwimmt, als läge Wasser darüber.','Kael holds one up to the light. The writing blurs, as if there were water over it.',hsBlind],
  ['','Mit den Fingern geht es. Man kann die Buchstaben fühlen. B, A, L ...','It works with fingertips. You can feel the letters. B, A, L ...',hsBlind],
  ['','„Baldur. Henrike. Tom. Tom der Kleine. Agathe. Wenzel.“','“Baldur. Henrike. Tom. Little Tom. Agathe. Wenzel.”']],
 ge5h2:[['','Sechs weitere Helme. Die Knochen daneben stehen auf, als Kael danach greift.','Six more helmets. As Kael reaches for them, the bones beside them rise.']],
 ge5h2b:[['','„Lorenz. Gudrun. Elias. Edda. Wilm. Noch ein Elias.“','“Lorenz. Gudrun. Elias. Edda. Wilm. Another Elias.”']],
 ge5h3:[['','Die letzten fünf. „Rieke. Falk. Ottilie. Hinnerk.“','The last five. “Rieke. Falk. Ottilie. Hinnerk.”'],
  ['','Im letzten Helm steht kein Name. Darin steht: „Sagt Mama, es war schnell.“','There is no name in the last helmet. It says: “Tell Mama it was quick.”'],
  ['','Die Kratzer sind tief. Es war nicht schnell.','The scratches run deep. It was not quick.']],
 ge5d:[['','Kael stellt die Helme auf den langen Tisch, einen neben den anderen. Es dauert, bis alle siebzehn stehen.','Kael sets the helmets on the long table, one beside the other. It takes a while until all seventeen are there.'],
  ['Thekla','Ein Einsturz macht Beulen.','A cave-in leaves dents.'],
  ['','Sie dreht einen Helm nach dem anderen um. Keiner hat eine Beule.','She turns over one helmet after another. Not one of them is dented.'],
  ['K','Im Förderbuch steht, der Orden hat den Stollen zugemauert.','The mine ledger says the Order walled up the tunnel.',()=>!!geFl().mineLeute],
  ['Thekla','Haltet mal die Leiter.','Hold the ladder for me.'],
  ['','Danach hängen siebzehn Helme an der Wand, die Namen nach vorn.','Afterward, seventeen helmets hang on the wall, their names facing out.']],
 // 6 Dreihundert Fassungen
 ge6a:[['Thekla','Rochus schläft schlecht. Er war hier Meister, bevor ich es war. Seit die Helme an der Wand hängen, sitzt er nachts am Tisch.','Rochus isn’t sleeping well. He was master here before me. Since the helmets went up on the wall, he sits at the table all night.'],
  ['Thekla','Er sagt, in der Kammer liegt ein Auftragsbuch, das ich lesen soll. Ich will nicht. Lest Ihr es.','He says there’s an order book in the storeroom that I should read. I don’t want to. You read it.']],
 ge6k:[['','In der Kammer riecht es nach altem Öl. Das Auftragsbuch liegt oben auf dem Regal, als hätte es dort jemand vergessen wollen.','The storeroom smells of old oil. The order book lies on top of the shelf, as if someone had wanted to forget it there.'],
  ['','„Aurenhall, vor zwanzig Jahren. Dreihundert Fassungen aus Gold, rund, mit Strahlen. Auftraggeber: Feldherr Magnus. Eilig.“','“Aurenhall, twenty years ago. Three hundred mounts of gold, round, with rays. Client: General Magnus. Urgent.”'],
  ['','Daneben das Zeichen des Meisters: ein kleiner Haken, wie ein Angelhaken.','Beside it the master’s mark: a small hook, like a fishhook.'],
  ['K','Dieses Zeichen kenne ich. Ich sehe es jeden Morgen.','I know this mark. I see it every morning.',hsBlind],
  ['K','Das Zeichen war auf der Rückseite von meinem Siegel.','That mark was on the back of my seal.',hsSieht]],
 ge6r:[['Altmeister Rochus','Dreihundert. Meine Hände wissen es noch. Dreihundert Mal derselbe Kreis.','Three hundred. My hands still remember. The same circle, three hundred times.'],
  ['Altmeister Rochus','Beim zehnten habe ich gefragt, wofür. „Für Helden“, hat er gesagt.','At the tenth I asked what they were for. “For heroes,” he said.'],
  ['Altmeister Rochus','Beim hundertsten kam eine Kiste zurück. Die waren zu groß. Ich sollte sie kleiner machen.','At the hundredth, a crate came back. They were too big. I was to make them smaller.'],
  ['K','Kleiner? Wofür?','Smaller? For what?'],
  ['Altmeister Rochus','Kinder haben schmale Schultern.','Children have narrow shoulders.'],
  ['','Rochus streckt die Hand aus und berührt das Siegel. Sein Daumen findet den Haken sofort.','Rochus reaches out and touches the seal. His thumb finds the hook at once.',hsBlind],
  ['Altmeister Rochus','Das ist eins von den kleinen.','This is one of the small ones.',hsBlind],
  ['','Rochus sieht auf die leere Stelle an Kaels Brust.','Rochus looks at the empty spot on Kael’s chest.',hsSieht],
  ['Altmeister Rochus','Ihr habt es aufbekommen. Ich habe die Schließe extra schlecht gemacht. Bei allen dreihundert.','You got it open. I made the clasp badly on purpose. On all three hundred.',hsSieht]],
 ge6d:[['Thekla','Und?','Well?'],['K','Fassungen für Siegel. Dreihundert Stück. Auch für Kinder.','Mounts for seals. Three hundred of them. For children, too.'],
  ['','Thekla geht zum Tisch. Sie setzt sich neben Rochus und schiebt ihm den Becher hin. Beide sagen lange nichts.','Thekla goes to the table. She sits down beside Rochus and pushes the cup toward him. For a long time, neither of them speaks.']],
 // 7 Die Sperrketten
 ge7a:[['Thekla','Hinter dem Auftragsbuch lag noch etwas. Ein Freibrief der Krone, aus dem Jahr 782. Und eine Seite, die an die Wand geklebt war.','There was something else behind the order book. A charter from the Crown, from the year 782. And a page that had been glued to the wall.'],
  ['Thekla','Dieser Brief schützt uns bis heute. Ich habe nie gefragt, was wir dafür gegeben haben. Heute frage ich.','That charter protects us to this day. I never asked what we gave for it. Today I’m asking.']],
 ge7k:[['','Unter einem Tuch liegt eine Kette, jedes Glied so dick wie ein Handgelenk. Daneben die Seite.','Under a cloth lies a chain, each link as thick as a wrist. Beside it, the page.'],
  ['','„Vierzig Sperrketten mit Haken. Für den Straßenbau bei Kessel. Lieferung eilig, bei Nacht.“','“Forty barrier chains with hooks. For road construction near Kessel. Urgent delivery, by night.”'],
  ['K','Für den Straßenbau braucht man keine Ketten.','You don’t need chains to build a road.'],
  ['','Darunter haben neun Schmiede unterschrieben. Der zehnte Name ist ausgekratzt, so tief, dass das Papier ein Loch hat.','Nine smiths signed below. The tenth name is scratched out, so deeply that there is a hole in the paper.'],
  ['','Das Schmiedezeichen daneben hat man vergessen.','They forgot the smith’s mark beside it.'],
  ['K','Dasselbe Zeichen war auf dem Kettenglied aus dem Kerker.','The same mark was on the chain link from the dungeon.',geKoloss],
  ['K','Dieses Zeichen. Ich habe es schon gesehen. Als Kind, von unten, über einem Feuer.','That mark. I’ve seen it before. As a child, from below, above a fire.',geNicht(geKoloss)]],
 ge7p:[['','An der Straße nach Kessel stehen zwei Pfosten. Dazwischen hängt noch ein Stück Kette. Niemand hat hier je eine Straße gebaut.','Two posts stand by the road to Kessel. A length of chain still hangs between them. No one ever built a road here.'],
  ['','Die Haken sitzen auf der Seite, die zum Dorf zeigt.','The hooks are on the side facing the village.'],
  ['Brann','Mira war schnell. Ich habe mich immer gefragt, warum sie nicht weggelaufen ist.','Mira was fast. I always wondered why she didn’t run away.',rjHat('brann')],
  ['K','Die Ketten sollten niemanden draußen halten.','These chains weren’t meant to keep anyone out.']],
 ge7d:[['','Kael legt die Seite auf den Tisch.','Kael lays the page on the table.'],
  ['Thekla','Vierzig Ketten. Neun Namen. Rochus ist der dritte.','Forty chains. Nine names. Rochus is the third.'],
  ['Altmeister Rochus','Er hat den Hammer hingelegt und gesagt: Fragt sie, warum die Haken innen sind. Dann ist er gegangen.','He put down his hammer and said: Ask them why the hooks are on the inside. Then he left.'],
  ['K','Wer?','Who?'],
  ['Altmeister Rochus','Ansgar. Der Beste, den wir hatten. Er ging nach Weidenau und machte Hufeisen.','Ansgar. The best we ever had. He went to Weidenau and made horseshoes.'],
  ['Altmeister Rochus','Ketten machte er nur noch für Brunnen und Brücken. Auch die hat sich der Orden geholt.','The only chains he still made were for wells and bridges. The Order took those, too.'],
  ['','Kael dreht das Kettenglied in der Hand und sagt lange nichts.','Kael turns the chain link over and over and says nothing for a long time.',()=>geKoloss()&&!!S.seal],
  ['K','Der Koloss im Kerker trug dieses Zeichen. Er muss die Ketten gestohlen haben.','The colossus in the dungeon bore this mark. It must have stolen the chains.',()=>geKoloss()&&!!S.seal],
  ['Thekla','Ja. Das muss er wohl.','Yes. I suppose it must have.',()=>geKoloss()&&!!S.seal],
  ['K','Ich bin ihm begegnet, Rochus. Im Kerker. Ich habe ihn nicht erkannt.','I met him, Rochus. In the dungeon. I didn’t recognize him.',()=>geKoloss()&&!S.seal],
  ['Thekla','Der Name kommt zurück ins Buch. Aber nicht von mir. Das macht, wer sein Meisterstück geschafft hat.','The name goes back in the book. But not by my hand. That’s for whoever completes a masterpiece.']],
 // 8 Meisterstück: Der Schlüssel
 ge8warte:[['Thekla','Für das Meisterstück ist es zu früh. Ein Meister unterschreibt mit offenen Augen.','It’s too soon for your masterpiece. A master signs with open eyes.'],
  ['','Dabei sieht sie auf das Siegel.','She is looking at the seal as she says it.',hsBlind]],
 ge8a:[['Thekla','Ihr habt es abgelegt.','You took it off.'],
  ['Thekla','Dann jetzt. Jede Kette, die diese Gilde je gemacht hat, hat dasselbe Schloss. Faulheit, sagt Rochus. Glück, sage ich.','Then now. Every chain this guild ever made has the same lock. Laziness, says Rochus. Luck, say I.'],
  ['Thekla','Schmiedet einen Schlüssel, der in alle passt. Und tragt ihn dorthin, wo sie hängen. In den Kerker der Sonnenburg.','Forge a key that fits them all. And carry it to where they hang. To the dungeon of Sunhold Castle.'],
  ['Altmeister Rochus','Macht den Bart nicht zu fein. Ansgar hat immer gesagt, ein Schlüssel muss auch mit zitternden Händen gehen.','Don’t make the bit too fine. Ansgar always said a key has to work with trembling hands, too.']],
 ge8b:[['','Diesmal weiß Kael, woher die Hände das können. Ein Blasebalg, größer als das Kind, das ihn tritt. Ein Mann, der lacht.','This time Kael knows where these hands learned it. A bellows, bigger than the child working it. A man laughing.']],
 ge8c:[['','Ein Schlüssel. Er ist nicht schön. Er passt.','A key. It isn’t pretty. It fits.']],
 ge8k:[['','Im unteren Gewölbe hängen die Ketten noch. Zwei Siegelwächter stehen davor, dazwischen ein Inquisitor mit einer Liste.','In the lower vault, the chains still hang. Two Seal Wardens stand before them, and between them an Inquisitor with a list.'],
  ['Inquisitor','Hier ist nichts mehr zu holen. Nur Eisen.','There’s nothing left here to take. Only iron.'],
  ['K','Dann stört es Euch ja nicht.','Then you won’t mind.']],
 ge8n:[['','Der Schlüssel dreht sich beim ersten Versuch. Eine Kette fällt, dann die nächste. In den Zellen wird es still, dann laut.','The key turns on the first try. One chain falls, then the next. The cells go quiet, then loud.'],
  ['','Elf Gefangene gehen an Kael vorbei die Treppe hinauf. Der letzte bleibt stehen und bindet seinen Schal um das Geländer, damit andere den Weg finden.','Eleven prisoners walk past Kael and up the stairs. The last one stops and ties a scarf around the railing, so that others will find the way.'],
  ['','Ansgar liegt, wo er gefallen ist. Kael schließt das letzte Schloss auf und trägt ihn hinaus.','Ansgar lies where he fell. Kael opens the last lock and carries him out.'],
  ['','Unter ihm liegt ein Hammer. Im Stiel ist eine Kerbe, auf der Höhe einer Kinderhand.','Beneath him lies a hammer. There is a notch in the handle, at the height of a child’s hand.'],
  ['K','Da habe ich immer angefasst.','That’s where I always held it.']],
 ge8d:[['','Sie begraben Ansgar in Weidenau, unter der Linde hinter der Schmiede. Rochus schlägt den Stein selbst.','They bury Ansgar in Weidenau, under the linden behind the smithy. Rochus carves the stone himself.'],
  ['','Zurück im Hof liegt das Gildenbuch offen. An der Stelle mit dem Loch hat Thekla ein Stück neues Papier eingesetzt.','Back in the yard, the guild book lies open. Where the hole was, Thekla has set in a piece of new paper.'],
  ['','Kael schreibt: Ansgar.','Kael writes: Ansgar.']],
 geMeisterJa:[['Thekla','Dann schreibt Euch daneben. Er hätte sich beschwert, wie krumm Eure Buchstaben sind.','Then sign beside him. He would have complained about how crooked your letters are.'],
  ['Thekla','Behaltet den Hammer. Er kennt Euch länger als ich.','Keep the hammer. It has known you longer than I have.']],
 geMeisterNein:[['Thekla','Gut. Wer hier Meister wird, wird es nirgendwo sonst. Überlegt es Euch.','Good. Whoever becomes a master here won’t become one anywhere else. Think it over.']],
 // Leute und Dinge im Hof
 geLudo:[['Ludo','Ich bin Ludo. Ich trage Kohle. Morgen trage ich auch Kohle.','I’m Ludo. I carry coal. Tomorrow I’ll carry coal, too.'],['Ludo','Aber übermorgen darf ich vielleicht den kleinen Hammer halten!','But the day after tomorrow, I might get to hold the small hammer!']],
 geLudo2:[['Ludo','Thekla sagt, man hört am Klang, ob ein Eisen lügt. Ich höre nur Pling.','Thekla says you can hear from the sound whether iron is lying. All I hear is ping.']],
 geLudoGut:[['Ludo','Meine Schwester war gestern draußen. Zum ersten Mal seit dem Winter. Sie hat eine Taube angeschrien.','My sister went outside yesterday. For the first time since winter. She yelled at a pigeon.'],['Ludo','Und meine Klingen halten jetzt. Fast alle!','And my blades hold now. Almost all of them!']],
 geLudoStill:[['','Ludo hämmert, ohne aufzusehen.','Ludo hammers without looking up.']],
 geHaken:[['','Ein leerer Haken. Darunter steht eine Kiste mit krummen Klingen.','An empty hook. Below it stands a crate of bent blades.']],
 geRochus:[['Altmeister Rochus','Setzt Euch. An diesem Tisch hat jede Gilde eine Seite. Früher haben wir uns gestritten, wer am meisten geschwiegen hat.','Sit down. Each guild has a side at this table. We used to argue over who had kept quiet the most.'],['Altmeister Rochus','Das war ein Witz. Glaube ich.','That was a joke. I think.']],
 geRochus2:[['Altmeister Rochus','Ich nicke manchmal ein. Das ist kein Alter. Das ist Übung.','I nod off now and then. That isn’t age. It’s practice.']],
 geRochus3:[['Altmeister Rochus','Seit ich es gesagt habe, schlafe ich. Schlecht. Aber ich schlafe.','Since I said it out loud, I sleep. Badly. But I sleep.']],
 geRochus4:[['Altmeister Rochus','Der Name steht wieder da. Ich schaue jeden Morgen nach. Man weiß ja nie.','The name is back where it belongs. I check every morning. You never know.']],
 geTisch:[['','Ein Tisch für zwanzig Leute. Vier Becher: rot, grün, blau und grau. Im grauen liegt ein Zettel: „Der hier war es nicht.“','A table for twenty. Four cups: red, green, blue and gray. In the gray one lies a note: “This one didn’t do it.”']],
 geTuerF:[['','Am Türgriff hängt eine Feder. Auf dem Zettel steht: „Sind draußen. Wenn etwas blutet: erst abbinden, dann klopfen. Hadwig.“','A feather hangs from the door handle. The note says: “Out hunting. If something is bleeding: tie it off first, then knock. Hadwig.”']],
 geTuerH:[['','„Inventur. Zweimal. Barthel.“','“Taking inventory. Twice. Barthel.”'],['','Drinnen zählt jemand laut bis vierhundert und fängt dann von vorn an.','Inside, someone counts aloud to four hundred and then starts over.']],
 geTuerS:[['','„Schlosserei. Vorübergehend geschlossen.“','“Locksmith. Temporarily closed.”'],['','Die Tür hat kein Schloss.','The door has no lock.']],
 geTuerS2:[['','Der Zettel ist neu. „Schlosserei. Immer noch geschlossen. Euer Beutel sitzt übrigens etwas locker.“','The note is new. “Locksmith. Still closed. Your purse is hanging a little loose, by the way.”']],
 geKammer:[['','Die Kammer der Essegilde. Die Tür klemmt, und Thekla sieht herüber.','The storeroom of the Forge Guild. The door sticks, and Thekla is looking over.']],
 geKammer2:[['','In der Kammer ist es still. Auf dem Regal ist ein sauberer Fleck, wo das Buch lag.','The storeroom is quiet. There is a clean spot on the shelf where the book used to be.']],
 geWand:[['','Siebzehn Helme, die Namen nach vorn. Jemand hat sie heute schon abgestaubt.','Seventeen helmets, names facing out. Someone has already dusted them today.']],
 geAmboss:[['','Der Amboss ist warm. In seiner Mitte ist eine Mulde, von hundert Jahren Hämmern.','The anvil is warm. There is a hollow in the middle, from a hundred years of hammering.']],
 geEsse:[['','Die große Esse. Man spürt die Hitze bis in die Zähne.','The great forge. You can feel the heat in your teeth.']],
 // Jette am Stand in der Stadt
 geJette:[['Jette','Thekla ist drüben im Gildenhof, hinter der Tür mit den vier Zeichen. Ich mache jetzt den Stand. Jette. Gesellin.','Thekla is over in the Guild Yard, behind the door with the four signs. I run the stall now. Jette. Journeywoman.'],['Jette','Sie sagt, ich soll freundlich sein. Bin ich freundlich?','She says I should be friendly. Am I being friendly?']]
});
Object.assign(I18N_D,{
 'Klingen, Rüstungen und Verbesserungen. Schnell, der Stahl wird kalt.':'Blades, armor and upgrades. Quick, the steel is getting cold.','Thekla schmiedet, ich verkaufe. So rum ist es besser für alle.':'Thekla forges, I sell. It’s better for everyone that way.',
 'Was braucht Ihr?':'What do you need?','Was gibt es zu tun?':'What needs doing?','Waren ansehen':'Browse wares','Ausrüstung verbessern':'Upgrade equipment',
 'Ins Gildenbuch eintragen':'Sign the guild book','Hineingehen':'Go in','Wonach sieht es hier aus?':'What do you want to do?',
 'Melden':'Report him','Die Medizin bezahlen (100 Gold)':'Pay for the medicine (100 gold)','Schweigen':'Keep quiet','Was macht Kael mit Ludo?':'What does Kael do about Ludo?','So viel Gold hat Kael nicht dabei.':'Kael doesn’t have that much gold.',
 '{Meister|Meisterin} der Essegilde werden? Das geht in diesem Durchgang nur bei einer Gilde.':'Become a master of the Forge Guild? You can only do this in one guild per playthrough.','Ja, unterschreiben':'Yes, sign','Noch nicht':'Not yet',
 'Der Wyrm versperrt den Trägerweg!':'The wyrm blocks the porters’ trail!','Der Schlick hebt sich aus dem Torf!':'The sludge rises from the peat!','Etwas Großes schiebt sich aus dem Loch!':'Something big pushes its way out of the hole!','Die Knochen stehen auf!':'The bones rise!','Die Siegelwächter ziehen blank!':'The Seal Wardens draw their weapons!',
 'Mission angenommen':'Mission accepted','Mission erfüllt':'Mission complete','Neuer Rang':'New rank',
 'Schlag zu, wenn das Eisen hell ist!':'Strike when the iron is bright!','Guter Schlag':'Good strike','Zu früh oder zu spät':'Too early or too late',
 'Gildenbuch der Essegilde':'Book of the Forge Guild','Essegilde':'Forge Guild','Rang':'Rank','Missionen':'Missions','Vorteile':'Benefits','läuft':'in progress','zurück zu Thekla':'back to Thekla','erledigt':'done',
 'Leitsatz: Jedes Stück trägt ein Zeichen.':'Motto: Every piece bears a mark.','Ab Geselle: persönliche Rüstungen, Gluttracht, 15 Prozent weniger Schmiedekosten.':'From Journeyman: personal armor, ember garb, 15 percent off smithing.','Ab Altgeselle: vollendete Rüstungen mit Wirkung, ein Meisterstück je Held: Waffe +4 oder Rüstung +5.':'From Senior Journeyman: finished armor with effects, one masterpiece per hero: weapon +4 or armor +5.','Als Meister: Ansgars Hammer, Namen in den Rüstungen, goldener Saum.':'As a master: Ansgar’s Hammer, names in the armor, a golden hem.',
 'Fünf Ränge, acht Missionen. Meister wird man nur in einer Gilde.':'Five ranks, eight missions. You can only become a master in one guild.',
 'Ein langer Arbeitstag.':'A long day’s work.'});
wrEN({'{Anwärter|Anwärterin}':'Applicant','{Geselle|Gesellin}':'Journeyman','{Altgeselle|Altgesellin}':'Senior Journeyman','{Meister|Meisterin}':'Master'});
I18N_D.Lehrling='Apprentice';for(const[de,en]of[['Geselle','Journeyman'],['Gesellin','Journeyman'],['Altgeselle','Senior Journeyman'],['Altgesellin','Senior Journeyman'],['Meister','Master'],['Meisterin','Master'],['Anwärter','Applicant'],['Anwärterin','Applicant']])I18N_D[de]??=en;
wrEN({'{Meister|Meisterin} der Essegilde werden? Das geht in diesem Durchgang nur bei einer Gilde.':'Become a master of the Forge Guild? You can only do this in one guild per playthrough.'});
fRegel('{0} trägt schon ein Meisterstück. Mehr gibt der Ofen nicht her.','{0} already has a masterpiece. The furnace won’t give more than that.');
fRegel('Neuer Rang: {0}','New rank: {0}');fRegel('Mission: „{0}“','Mission: “{0}”');fRegel('Geschafft: „{0}“. {1} Gold.','Complete: “{0}”. {1} gold.');

/* ---------- Missionen ---------- */
// ab: frei ab hier; ziel: [Text, englisch, Karte, Figur] je nach Zustand
const geZ=(de,en,map,id)=>{I18N_D[de]??=en;return{t:de,z:{map,id}}};
const GE_ESSE=[null,
 {t:'Der erste Nagel',en:'The First Nail',g:80,ziel:()=>geZ('Essegilde: Schmiede am Amboss deinen ersten Nagel.','Forge Guild: Forge your first nail at the anvil.','gildenhof','geamboss')},
 {t:'Schuppen für den Ofen',en:'Scales for the Furnace',g:120,ziel:()=>geZ('Essegilde: Besiege den Wyrm auf dem Bergpass und hol seine Schuppen.','Forge Guild: Defeat the wyrm on the mountain pass and bring back its scales.','pass','gewyrm')},
 {t:'Torf',en:'Peat',g:120,ziel:()=>{const n=[1,2,3].find(i=>!geFl()['ge_t'+i])||3;return geZ('Essegilde: Stich Torf an drei Stellen im Irrmoor. Dort stecken noch Spaten.','Forge Guild: Cut peat at three spots in the Misty Bog. The spades are still there.','moor','getorf'+n)}},
 {t:'Das falsche Zeichen',en:'The False Mark',g:120,ziel:()=>geFl().ge_kraemer?geZ('Essegilde: Ein Junge mit Ruß an den Ohren. Sprich mit Ludo im Gildenhof.','Forge Guild: A boy with soot on his ears. Talk to Ludo in the Guild Yard.','gildenhof','geludo'):geZ('Essegilde: Frag den Krämer in Aurenhall, woher seine Klingen sind.','Forge Guild: Ask the peddler in Aurenhall where he got his blades.','stadt','gekraemer')},
 {t:'Siebzehn Helme',en:'Seventeen Helmets',g:180,ab:3,ziel:()=>{if(!geFl().minenwyrm)return geZ('Essegilde: Die Helme liegen im Nest des Minenwyrms. Besiege ihn in der verlassenen Mine.','Forge Guild: The helmets are in the Mine Wyrm’s nest. Defeat it in the abandoned mine.','mine','minenwyrm');const n=[1,2,3].find(i=>!geFl()['ge_h'+i])||3;return geZ('Essegilde: Sammle die siebzehn Helme im Nest des Minenwyrms ein.','Forge Guild: Collect the seventeen helmets in the Mine Wyrm’s nest.','mine','gehelm'+n)}},
 {t:'Dreihundert Fassungen',en:'Three Hundred Mounts',g:180,ab:3,ziel:()=>geFl().ge_s6?geZ('Essegilde: Sprich mit Altmeister Rochus am langen Tisch.','Forge Guild: Talk to Old Master Rochus at the long table.','gildenhof','gerochus'):geZ('Essegilde: Lies das alte Auftragsbuch in der Kammer.','Forge Guild: Read the old order book in the storeroom.','gildenhof','gekammer')},
 {t:'Die Sperrketten',en:'The Barrier Chains',g:180,ab:3,ziel:()=>geFl().ge_s7?geZ('Essegilde: Such an der Straße nach Kessel nach Spuren der Ketten.','Forge Guild: Look for traces of the chains by the road to Kessel.','kessel','gepfosten'):geZ('Essegilde: Sieh dir an, was in der Kammer unter dem Tuch liegt.','Forge Guild: See what lies under the cloth in the storeroom.','gildenhof','gekammer')},
 {t:'Meisterstück: Der Schlüssel',en:'Masterpiece: The Key',g:400,ab:3,ziel:()=>geFl().ge_s8?geZ('Essegilde: Bring den Schlüssel in das untere Gewölbe im Kerker der Sonnenburg.','Forge Guild: Take the key to the lower vault in the dungeon of Sunhold Castle.','kerker','geketten'):geZ('Essegilde: Schmiede am Amboss den Schlüssel.','Forge Guild: Forge the key at the anvil.','gildenhof','geamboss')}];
for(const m of GE_ESSE)if(m)I18N_D[m.t]=m.en;
geZ('Essegilde: Melde dich bei Thekla im Gildenhof.','Forge Guild: Report to Thekla in the Guild Yard.');geZ('Essegilde: Thekla hat einen neuen Auftrag.','Forge Guild: Thekla has a new job for you.');geZ('In Aurenhall steht die Tür mit den vier Zeichen offen. Dahinter liegt der Gildenhof.','In Aurenhall, the door with the four signs stands open. The Guild Yard lies behind it.');
for(const m of GE_ESSE)if(m){const f0=S;S={flags:{},chap:2};m.ziel();S={flags:{ge_kraemer:1,minenwyrm:1,ge_s6:1,ge_s7:1,ge_s8:1},chap:2};m.ziel();S=f0}
const geLaeuft=()=>{for(let n=1;n<=8;n++)if(geM(n)===1||geM(n)===2)return n;return 0};
// Nächste freie Mission; 0 heißt: gerade keine
function geNaechste(){
  if(!geFl().ge_ein||geLaeuft())return 0;let n=1;while(n<=8&&geM(n)===3)n++;
  if(n>8||S.chap<(GE_ESSE[n].ab||2))return 0;return n===8&&(S.seal||!geFl().route||geMeister())?0:n}
const geFertig=n=>{S.flags['ge_m'+n]=2;sfx('lvl');save()};

/* ---------- Schmieden im Takt ---------- */
// Ein heller Streifen wandert über das Eisen. OK im hellen Feld zählt. Nach zwölf Schlägen ist das Stück in jedem Fall fertig.
function geTakt(n){return new Promise(res=>{
  const d=el('panel getakt',`<h3>${esc(tr('Schlag zu, wenn das Eisen hell ist!'))}</h3><div class="gt-b"><i class="gt-z"></i><i class="gt-m"></i></div><p class="gt-t"></p><p class="gt-n"></p>`);
  const m=d.querySelector('.gt-m'),z=d.querySelector('.gt-z'),t=d.querySelector('.gt-t'),q=d.querySelector('.gt-n');let gut=0,alle=0,zu=.42,x=0,aus=0,t0=performance.now();
  const br=()=>.24-gut*.015,setz=()=>{z.style.left=zu*100+'%';z.style.width=br()*100+'%';q.textContent='●'.repeat(gut)+'○'.repeat(n-gut)};setz();
  const lauf=()=>{if(aus)return;const k=(performance.now()-t0)/(1500-gut*90);x=1-Math.abs(k%2-1);m.style.left=x*100+'%';requestAnimationFrame(lauf)};requestAnimationFrame(lauf);
  const h={on(a){if(a!=='ok'||aus)return;alle++;const ok=x>=zu-.015&&x<=zu+br()+.015;sfx(ok?'hit':'no');if(ok){gut++;zu=.08+Math.random()*(.84-br())}t.textContent=tr(ok?'Guter Schlag':'Zu früh oder zu spät');d.classList.remove('gut','schlecht');void d.offsetWidth;d.classList.add(ok?'gut':'schlecht');setz();
    if(gut>=n||alle>=12){aus=1;setTimeout(()=>{stack.splice(stack.indexOf(h),1);d.remove();res(gut)},450)}}};
  d.addEventListener('click',()=>h.on('ok'));stack.push(h)})}
{const st=document.createElement('style');st.textContent=`.getakt{text-align:center;cursor:pointer;bottom:auto!important;height:auto!important}.getakt .gt-b{position:relative;height:26px;margin:14px 0 10px;border-radius:6px;background:linear-gradient(#5a2016,#8a3018 45%,#4a1810);overflow:hidden;box-shadow:inset 0 0 0 2px #1a1020}
.getakt .gt-z{position:absolute;top:0;bottom:0;background:linear-gradient(#ffb040,#fff4c0 50%,#ff9a30);box-shadow:0 0 14px #ffb040}.getakt .gt-m{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;background:#fff;box-shadow:0 0 0 2px #1a1020}
.getakt .gt-t{min-height:1.4em;margin:0}.getakt .gt-n{margin:4px 0 0;letter-spacing:4px;color:#ffc860}.getakt.gut .gt-b{animation:gtg .18s}.getakt.schlecht .gt-b{animation:gts .22s}@keyframes gtg{50%{transform:scaleY(1.25);filter:brightness(1.6)}}@keyframes gts{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}`;document.head.appendChild(st)}

/* ---------- Thekla ---------- */
async function geAnnehmen(n){await sz(`ge${n}a`);S.flags['ge_m'+n]=1;toast('Mission angenommen');save()}
async function geAbschluss(n){
  const f=S.flags,vor=geRang('esse');
  if(n===4)await sz('ge4d'+(f.ge_ludo||3));else await sz(`ge${n}d`);
  if(n===8){
    f.ge_buch=1;if(geMeister()){f.ge_m8=3;await sz('gwSchonMeister');return geLohn(8,vor)}
    if(await ask('{Meister|Meisterin} der Essegilde werden? Das geht in diesem Durchgang nur bei einer Gilde.',['Ja, unterschreiben','Noch nicht'])!==0){f.ge_m8w=1;save();return sz('geMeisterNein')}
    return geMeisterWerden()}
  f['ge_m'+n]=3;await geLohn(n,vor)}
async function geMeisterWerden(){const f=S.flags,vor=geRang('esse');await sz('geMeisterJa');f.ge_m8=3;f.gMeister='esse';await gainGear('ansgarhammer','Erhalten');await geLohn(8,vor)}
async function geLohn(n,vor){
  const g=GE_ESSE[n].g;S.gold+=g;sfx('lvl');await Nar(`Geschafft: „${tr(GE_ESSE[n].t)}“. ${g} Gold.`);
  const r=geRang('esse');if(r>vor){sfx('lvl');toast('Neuer Rang');await Nar(`Neuer Rang: ${gT(GE_RANG[r][0])}`)}save()}
I18N_D.Erhalten??='Received';
async function talkThekla(){
  const f=S.flags;
  if(!f.ge_ein){
    if(!f.ge_will){f.ge_will=1;await sz('geWill')}
    if(await ask('Was braucht Ihr?',['Ins Gildenbuch eintragen','Später'],'Thekla')!==0)return sz('geSpaeter');
    await sz('geEin');f.ge_ein=1;sfx('lvl');await Nar(`Neuer Rang: ${gT(GE_RANG[1][0])}`);save();return geAnnehmen(1)}
  if(f.ge_m8w&&geM(8)===2&&!geMeister()){if(await ask('{Meister|Meisterin} der Essegilde werden? Das geht in diesem Durchgang nur bei einer Gilde.',['Ja, unterschreiben','Noch nicht'],'Thekla')===0){f.ge_m8w=0;return geMeisterWerden()}}
  const l=geLaeuft();if(l&&geM(l)===2&&!(l===8&&f.ge_m8w))await geAbschluss(l);
  if(f.ge_ludo===3&&!f.ge_ludoX&&geM(5)===3){f.ge_ludoX=1;await sz('ge4x');save()}
  const n=geNaechste();if(n)return geAnnehmen(n);
  if(geRang('esse')===4&&!geLaeuft()&&!f.ge_warte&&!geMeister()){f.ge_warte=1;await sz('ge8warte')}
  const r=geRang('esse');
  while(true){
    const o=[r>=3&&['Persönliche Rüstung schmieden',rsSchmieden],r>=3&&['Gluttracht kaufen',gtKaufen],['Ausrüstung verbessern',()=>smithMenu('Thekla')],['Alte Rüstungen einschmelzen',()=>schmelzMenu('Thekla')],['Waren ansehen',()=>shop('Thekla','Jedes Stück trägt ein Zeichen. Meins könnt Ihr nachprüfen.',{cats:[0,1],wide:1})],['Nichts']].filter(Boolean);
    const i=await ask('Was braucht Ihr?',o.map(x=>x[0]),'Thekla');if(i<0||!o[i][1])return;await o[i][1]()}
}
I18N_D['Jedes Stück trägt ein Zeichen. Meins könnt Ihr nachprüfen.']='Every piece bears a mark. You’re welcome to check mine.';
async function geEsseBuch(){
  if(!S.flags.ge_ein)return Nar('Das Gildenbuch. Wer mitmachen will, spricht zuerst mit Thekla.');
  const r=geRang('esse'),L=GE_ESSE.map((m,n)=>{if(!m)return'';const z=geM(n);if(!z&&n>1&&geM(n-1)!==3)return'';return`<p>${z===3?'✓':z?'✱':'○'} <span>${esc(m.t)}</span>${z===1?' · <span>läuft</span>':z===2?' · <span>zurück zu Thekla</span>':''}</p>`}).join('');
  await info(`<h3>Gildenbuch der Essegilde</h3><p>Leitsatz: Jedes Stück trägt ein Zeichen.</p><p><span>Rang</span> ${r}/5 · <span>${esc(gT(GE_RANG[r][0]))}</span></p><h3>Missionen</h3>${L}<h3>Vorteile</h3><p>${r>=3?'✓':'○'} <span>Ab Geselle: persönliche Rüstungen, Gluttracht, 15 Prozent weniger Schmiedekosten.</span></p><p>${r>=4?'✓':'○'} <span>Ab Altgeselle: vollendete Rüstungen mit Wirkung, ein Meisterstück je Held: Waffe +4 oder Rüstung +5.</span></p><p>${r>=5?'✓':'○'} <span>Als Meister: Ansgars Hammer, Namen in den Rüstungen, goldener Saum.</span></p>`)}
I18N_D['Das Gildenbuch. Wer mitmachen will, spricht zuerst mit Thekla.']='The guild book. If you want to join, talk to Thekla first.';

/* ---------- Schauplätze ---------- */
async function geAmboss(){
  if(geM(1)===1){await sz('ge1b');await geTakt(5);await sz('ge1c');return geFertig(1)}
  if(geM(8)===1&&!S.flags.ge_s8){await sz('ge8b');await geTakt(7);await sz('ge8c');S.flags.ge_s8=1;return save()}
  return sz('geAmboss')}
async function geKammer(){
  const f=S.flags;if(geM(6)===1&&!f.ge_s6){await sz('ge6k');f.ge_s6=1;return save()}
  if(geM(7)===1&&!f.ge_s7){await sz('ge7k');f.ge_s7=1;return save()}
  return sz(geM(6)>1?'geKammer2':'geKammer')}
async function geRochusTalk(){
  if(geM(6)===1&&S.flags.ge_s6){await sz('ge6r');return geFertig(6)}
  if(geM(8)===3||S.flags.ge_buch)return sz('geRochus4');if(geM(6)>1)return sz('geRochus3');return szReihe('gerochus',['geRochus','geRochus2'])}
async function geLudoTalk(){
  const f=S.flags;
  if(geM(4)===1&&f.ge_kraemer){
    await sz('ge4l');let w=0;
    while(!w){const r=await ask('Was macht Kael mit Ludo?',['Melden','Die Medizin bezahlen (100 Gold)','Schweigen']);if(r===1&&S.gold<100){await Nar('So viel Gold hat Kael nicht dabei.');continue}w=r+1}
    if(w===2)S.gold-=100;f.ge_ludo=w;await sz('ge4l'+w);return geFertig(4)}
  if(f.ge_ludo===2)return sz('geLudoGut');if(f.ge_ludo===3)return sz('geLudoStill');return szReihe('geludo',['geLudo','geLudo2'])}
async function geKraemer(){await sz('ge4k');S.flags.ge_kraemer=1;save()}
async function geWyrm(){await sz('ge2b');if(await battle(['wyrm','harpyie'],{intro:'Der Wyrm versperrt den Trägerweg!'})!=='win')return;S.mat=S.mat||{};S.mat.schuppe=(S.mat.schuppe||0)+3;await sz('ge2c');geFertig(2)}
async function geTorf(n){
  await sz('ge3t'+n);
  if(n===2&&await battle(['schlick','schlick'],{intro:'Der Schlick hebt sich aus dem Torf!'})!=='win')return;
  if(n===3&&await battle(['kroete','schlick','kroete'],{intro:'Etwas Großes schiebt sich aus dem Loch!'})!=='win')return;
  S.flags['ge_t'+n]=1;sfx('ok');if([1,2,3].every(i=>S.flags['ge_t'+i])){await sz('ge3c');geFertig(3)}else save()}
async function geHelm(n){
  await sz('ge5h'+n);if(n===2){if(await battle(['skelett','golem','skelett'],{intro:'Die Knochen stehen auf!'})!=='win')return;await sz('ge5h2b')}
  S.flags['ge_h'+n]=1;sfx('ok');if([1,2,3].every(i=>S.flags['ge_h'+i]))geFertig(5);else save()}
async function gePfosten(){await sz('ge7p');geFertig(7)}
async function geKerker(){await sz('ge8k');if(await battle(['waechter','inquis','waechter'],{intro:'Die Siegelwächter ziehen blank!'})!=='win')return;await sz('ge8n');geFertig(8)}
async function geTuer(){
  if(!gOffen())return sz('geTuerZu');const f=S.flags;if(!f.ge_tuer){f.ge_tuer=1;await sz('geTuerAuf')}
  await go('gildenhof',12,13);S.dir=0;if(!f.ge_hof){f.ge_hof=1;await sz('geHof');save()}}
async function geJette(){
  const f=S.flags;if(!f.ge_jette){f.ge_jette=1;await sz('geJette')}
  const r=await ask('Klingen, Rüstungen und Verbesserungen. Schnell, der Stahl wird kalt.',['Waren ansehen','Ausrüstung verbessern','Alte Rüstungen einschmelzen','Nichts'],'Jette');
  if(r===0)await shop('Jette','Thekla schmiedet, ich verkaufe. So rum ist es besser für alle.',{cats:[0,1],wide:1});if(r===1)await smithMenu('Jette');if(r===2)await schmelzMenu('Jette')}
BR.gildenhof={schmiedin:{...BR.stadt.schmiedin,w:'Thekla'}};

/* ---------- Auf den Karten ---------- */
const GE_TORF=[null,[17,3],[7,12],[17,16]],GE_HELM=[null,[17,1],[20,2],[16,3]];
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!S||S.tt||S.rb||S.auR)return a;const m=S.map,f=S.flags,frei=(x,y)=>!(S.x===x&&S.y===y)&&!a.some(e=>e.x===x&&e.y===y),p=(id,x,y,o)=>{if(frei(x,y))a.push({id,x,y,...o})};
  if(m==='stadt'){a.push({id:'gehof',x:3,y:3,prop:'getuer',an:gOffen()?1:0,ortsname:gOffen()?'Gildenhof':'',talk:geTuer});if(geM(4)===1&&!f.ge_kraemer)p('gekraemer',8,11,{look:'gekraemer',talk:geKraemer})}
  if(m==='pass'&&geM(2)===1)p('gewyrm',9,4,{look:'wyrm',talk:geWyrm});
  if(m==='moor'&&(geM(3)===1||geM(3)===2))for(const n of[1,2,3]){const weg=f['ge_t'+n];if(!weg||geM(3)===1)p('getorf'+n,...GE_TORF[n],{prop:'gespaten',an:weg?0:1,talk:weg?()=>Nar('Hier hat Kael schon gestochen. Der Spaten steht wieder da.'):()=>geTorf(n)})}
  if(m==='mine'&&geM(5)===1&&f.minenwyrm)for(const n of[1,2,3])if(!f['ge_h'+n])p('gehelm'+n,...GE_HELM[n],{prop:'gehelme',n:n===3?5:6,talk:()=>geHelm(n)});
  if(m==='kessel'&&(geM(7)===1&&f.ge_s7||geM(7)>1))p('gepfosten',10,2,{prop:'gepfosten',talk:geM(7)===1?gePfosten:()=>Nar('Zwei Pfosten, ein Rest Kette. Die Haken zeigen zum Dorf.')});
  if(m==='kerker'&&geM(8)===1&&f.ge_s8)p('geketten',12,12,{prop:'geketten',talk:geKerker});
  if(m==='gildenhof'){
    const e=(id,x,y,o)=>a.push({id,x,y,...o});
    e('gekammer',3,3,{prop:'geschild',g:'esse',ortsname:geGilde('esse'),talk:geKammer});e('getuerf',9,3,{prop:'geschild',g:'faehrte',ortsname:geGilde('faehrte'),zettel:!gwDa('faehrte'),talk:()=>gwTuer('faehrte')});e('getuerh',15,3,{prop:'geschild',g:'handel',ortsname:geGilde('handel'),zettel:!gwDa('handel'),talk:()=>gwTuer('handel')});e('getuers',20,3,{prop:'geschild',g:'hand',ortsname:geGilde('hand'),zettel:1,talk:()=>gwTuer('hand')});
    e('geesse',1,8,{prop:'esse',talk:()=>sz('geEsse')});e('geesse2',2,8,{spot:1,talk:()=>sz('geEsse')});e('geamboss',4,8,{prop:'amboss',an:1,talk:geAmboss});e('gebuch',12,5,{prop:'buchpult',talk:geBuchLesen});
    e('getisch',9,9,{prop:'gildentafel',talk:geTischTalk});for(let i=1;i<6;i++)e('getisch'+i,9+i,9,{spot:1,talk:geTischTalk});
    e('schmiedin',5,7,{look:'schmiedin',talk:talkThekla});e('gerochus',13,8,{look:'gealt',talk:geRochusTalk});
    if(f.ge_ludo===1&&geM(4)===3)e('geludo',3,10,{prop:'gehelme',n:0,talk:()=>sz('geHaken')});else e('geludo',5,10,{look:'gelehrling',talk:geLudoTalk});
    if(geM(5)===3)e('gewand',5,4,{prop:'helmwand',talk:()=>sz('geWand')});
    e('feuer',18,9,{fire:1,talk:campfire})}
  return a}}
Object.assign(I18N_D,{'Hier hat Kael schon gestochen. Der Spaten steht wieder da.':'Kael has already cut peat here. The spade is back in its place.','Zwei Pfosten, ein Rest Kette. Die Haken zeigen zum Dorf.':'Two posts, a remnant of chain. The hooks point toward the village.'});
// Am Stand in Aurenhall verkauft jetzt Jette, Thekla steht im Gildenhof
{const alt=ents;ents=function(){const a=alt();if(S&&S.map==='stadt'&&!S.tt&&!S.rb&&S.flags.hirte)for(const e of a)if(e.id==='schmiedin'){e.look='gejette';e.talk=geJette}return a}}
// Hat Kael die Helme heimgebracht, liegen am dritten Siegelstein nur noch Mulden
{const r=SZ.kStein3[0];r[3]=()=>geM(5)<2;const neu=['','Unter dem Geröll des Wyrms schimmert grauer Stein. Rundherum sind siebzehn runde Mulden im Staub. Die Helme hängen im Gildenhof.','Gray stone gleams beneath the wyrm’s rubble. All around it are seventeen round hollows in the dust. The helmets hang in the Guild Yard.',()=>geM(5)>=2];SZ.kStein3.splice(1,0,neu);I18N_D[neu[1]]=neu[2]}

/* ---------- Ziele, Tagebuch, Ende ---------- */
{const alt=fqSide;fqSide=function(){const s=alt();if(!gOffen())return s;const f=S.flags,z=(t,map,id)=>s.push(nz('ge_esse',t,{map,id}));
  if(!f.ge_ein){if(f.stadt)z('In Aurenhall steht die Tür mit den vier Zeichen offen. Dahinter liegt der Gildenhof.',...(f.ge_hof?['gildenhof','schmiedin']:['stadt','gehof']));return s}
  const n=geLaeuft();if(n&&geM(n)===2){if(!f.ge_m8w)z('Essegilde: Melde dich bei Thekla im Gildenhof.','gildenhof','schmiedin')}
  else if(n){const o=GE_ESSE[n].ziel();z(o.t,o.z.map,o.z.id)}else if(geNaechste())z('Essegilde: Thekla hat einen neuen Auftrag.','gildenhof','schmiedin');
  return s}}
TB.push({k:'gilde',w:f=>f.ge_ein,n:'Das Gildenbuch',t:[
  'Ich habe mich in das Buch der Essegilde eingetragen. Der Orden muss davon nichts wissen. Es ist nur ein Name auf Papier.',
  'Ich habe einen Nagel geschmiedet, und meine Hände wussten wie. Beim Orden habe ich nie einen Hammer gehalten.',
  'Im Gildenhof stehen Namen in einem Buch, und niemand streicht sie durch. Einen haben sie ausgekratzt. Ich würde gern wissen, welchen.',
  'Ich habe meinen Namen selbst geschrieben. Das war das erste Mal.'],r:'Die Hände haben sich früher erinnert als ich.'},
 {k:'gilde7',w:f=>f.ge_m7===3,n:'Vierzig Ketten',t:[
  'Die Essegilde hat Ketten nach Kessel geliefert. Bestimmt gab es einen Grund. Es gibt immer einen Grund.',
  'Vierzig Sperrketten, die Haken auf der Innenseite. Ein Schmied hat Nein gesagt. Sie haben seinen Namen ausgekratzt.',
  'Neun haben unterschrieben, einer nicht. Ich frage mich, bei welchen ich gestanden hätte. Ich glaube, ich weiß es.',
  'Ansgar hat gefragt, warum die Haken innen sind. Mehr hätte es nicht gebraucht. Nur einen, der fragt.'],r:'Er hieß Ansgar. Ich habe an seinem Blasebalg gestanden.'});
Object.assign(I18N_D,{'Das Gildenbuch':'The Guild Book','Vierzig Ketten':'Forty Chains',
 'Ich habe mich in das Buch der Essegilde eingetragen. Der Orden muss davon nichts wissen. Es ist nur ein Name auf Papier.':'I signed the book of the Forge Guild. The Order doesn’t need to know. It’s only a name on paper.',
 'Ich habe einen Nagel geschmiedet, und meine Hände wussten wie. Beim Orden habe ich nie einen Hammer gehalten.':'I forged a nail, and my hands knew how. I never held a hammer while I was with the Order.',
 'Im Gildenhof stehen Namen in einem Buch, und niemand streicht sie durch. Einen haben sie ausgekratzt. Ich würde gern wissen, welchen.':'In the Guild Yard there are names in a book, and nobody crosses them out. They scratched one away. I’d like to know which.',
 'Ich habe meinen Namen selbst geschrieben. Das war das erste Mal.':'I wrote my name myself. That was the first time.','Die Hände haben sich früher erinnert als ich.':'My hands remembered before I did.',
 'Die Essegilde hat Ketten nach Kessel geliefert. Bestimmt gab es einen Grund. Es gibt immer einen Grund.':'The Forge Guild delivered chains to Kessel. There must have been a reason. There is always a reason.',
 'Vierzig Sperrketten, die Haken auf der Innenseite. Ein Schmied hat Nein gesagt. Sie haben seinen Namen ausgekratzt.':'Forty barrier chains, the hooks on the inside. One smith said no. They scratched out his name.',
 'Neun haben unterschrieben, einer nicht. Ich frage mich, bei welchen ich gestanden hätte. Ich glaube, ich weiß es.':'Nine signed, one did not. I wonder which side I would have stood on. I think I know.',
 'Ansgar hat gefragt, warum die Haken innen sind. Mehr hätte es nicht gebraucht. Nur einen, der fragt.':'Ansgar asked why the hooks were on the inside. That’s all it would have taken. Just one person asking.',
 'Er hieß Ansgar. Ich habe an seinem Blasebalg gestanden.':'His name was Ansgar. I stood at his bellows.',
 'In Weidenau brennt wieder eine Esse. Neben der Tür steckt ein Nagel, der Kopf nach Weidenauer Art gedreht. Ludo hat ihn geschmiedet.':'A forge burns in Weidenau again. Beside the door there is a nail, its head turned the Weidenau way. Ludo made it.',
 'In Weidenau brennt wieder eine Esse. Neben der Tür steckt ein Nagel, der Kopf nach Weidenauer Art gedreht.':'A forge burns in Weidenau again. Beside the door there is a nail, its head turned the Weidenau way.'});
{const alt=endeTag;endeTag=async function(art){await alt(art);if(art==='wandel'&&geMeister()==='esse')await Nar(S.flags.ge_ludo===1?'In Weidenau brennt wieder eine Esse. Neben der Tür steckt ein Nagel, der Kopf nach Weidenauer Art gedreht.':'In Weidenau brennt wieder eine Esse. Neben der Tür steckt ein Nagel, der Kopf nach Weidenauer Art gedreht. Ludo hat ihn geschmiedet.')}}
