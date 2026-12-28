// Sunseal · Unser Lager: eine Lichtung, die mit der Geschichte wächst. Zelte, Trophäen, ein Platz für Nox
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach questwechsel.js, vor start.js).
/* Hinein geht es an jedem Lagerfeuer („Ins eigene Lager“) und, sobald man einmal da war, über „Reisen“. Der Weg nach Süden führt
   dorthin zurück, wo Kael hergekommen ist (S.lager.von). Wo Reisen gesperrt ist, bleibt auch das Lager zu.
   S.lager={von:{map,x,y}, da:{id:1} wer je ein Zelt hatte, st: höchste Stufe, tro:{id:1} Trophäen, ab:1 Trophäen abgenommen,
            neu:{…} was Kael beim letzten Besuch schon kannte, g:{id:n} gehörte Gespräche, fund: Stufe, in der Nox zuletzt etwas gebracht hat}
   Neuer Gefährte: Zeile in LG_ZELT und LG_REDE. Neue Trophäe: Zeile in LG_SCHATTEN (zwei Wahrheiten) oder LG_BEUTE. */

/* ---------- Karte ---------- */
MAPS.rastplatz={name:'Unser Lager',bg:'wald',rows:[
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTT..F.......F..TTTTTT',
  'TTT.....................TT',
  'TT.......................T',
  'TT..F.................F..T',
  'TT.......................T',
  'T.........,,,,,,.........T',
  'T........,,,,,,,,........T',
  'T........,,,,,,,,........T',
  'T........,,,,,,,,.......TT',
  'TT........,,,,,,........TT',
  'TT..........,,...........T',
  'T...........,,...........T',
  'T...........,,...........T',
  'TT.F........,,........F.TT',
  'TTTTT.......,,.......TTTTT',
  'TTTTTTTTTTTT,,TTTTTTTTTTTT'],exits:[]};
const LG_HEIM={map:'feld',x:6,y:7};// falls ein Spielstand nicht weiß, woher Kael kam
const lgVon=()=>{const v=S&&S.lager&&S.lager.von;return v&&MAPS[v.map]&&v.map!=='rastplatz'?v:LG_HEIM};
for(const x of[12,13])MAPS.rastplatz.exits.push({x,y:17,get to(){return lgVon().map},get tx(){return lgVon().x},get ty(){return lgVon().y}});
OUTDOOR.add('rastplatz');
LI_ORT.rastplatz={...LI_WARM,t:['#fdf4d2','#b8c4cc'],strahl:['246,250,196',.42,7],sonne:['250,216,130',.22]};
WE_ORT.rastplatz={w:WE_TAL};
TRAVEL.push(['rastplatz',12,15,()=>S.map!=='rastplatz']);

/* ---------- Was wächst wann? ---------- */
const lgS=()=>S.lager=S.lager||{da:{},tro:{},g:{}};
// 1 Kapitel 1, 2 Kapitel 2, 3 Kapitel 3, 4 ab Kaels Aufbruch ohne Siegel. Das Lager schrumpft nie
const lgJetzt=()=>S.flags.endB||S.flags.route?4:Math.max(1,Math.min(3,S.chap||1));
// Alles Neue ins Lager eintragen. Auch alte Spielstände bekommen so nachträglich, was ihnen zusteht
function lgSync(){
  if(!S||S.tt||S.rb||S.auR)return;const L=lgS(),f=S.flags;
  L.st=Math.max(L.st||1,lgJetzt());
  for(const id in LG_ZELT)if(id!=='kael'&&(has(id)&&(id!=='tarek'||!S.seal)||S.away&&S.away[id]||S[id+'M']||(id==='lyra'||id==='brann')&&f.intro))L.da[id]=1;
  for(const t of LG_SCHATTEN)if(f[t.f]&&(S.memo||[]).includes(t.m))L.tro[t.id]=1;
  for(const t of LG_BEUTE)if(S.kills&&S.kills[t.id]||t.f&&f[t.f])L.tro[t.id]=1;
}
const lgTro=l=>l.filter(t=>lgS().tro[t.id]&&!(t.id==='hirte'&&S.flags.k6J));// Jorins Stab steht ab Kapitel 6 auf seinem Grab

/* ---------- Trophäen der „Schatten“: a = was Kael mit Siegel sieht, b = was es wirklich ist ---------- */
const LG_K='#1a1020';
const LG_SCHATTEN=[
 {id:'hirte',f:'hirte',m:'brief',n:['Dornenstab des Schattenhirten','The Shadow Shepherd’s Thorn Staff'],a:['Oben klingelt etwas, wenn der Wind geht. Vermutlich ein Fluch.','Something at the top jingles when the wind blows. Probably a curse.'],
  w:['Jorins Hirtenstab','Jorin’s Crook'],b:['Oben hängt ein Glöckchen. Damit hat er seine Schafe gerufen.','A little bell hangs from the top. He used it to call his sheep.'],
  z(R,x,y,o){const c=o?'#a8743a':'#3a2438';R(x+4,y,3,13,LG_K);R(x+5,y+1,1,12,c);R(x+4,y-1,6,3,LG_K);R(x+5,y,4,1,c);R(x+8,y,3,5,LG_K);R(x+9,y+1,1,3,c);if(o){R(x+8,y+5,3,3,LG_K);R(x+9,y+5,1,2,'#ffd34a')}else for(const[a,b]of[[3,4],[7,7],[3,10]])R(x+a,y+b,1,1,'#d8406a')}},
 {id:'hauke',f:'hauke',m:'muschel',n:['Fanghaken des Gezeitenfürsten','The Tide Lord’s Gaff'],a:['Damit zog er seine Opfer in die Tiefe.','He used it to drag his victims into the deep.'],
  w:['Haukes Bootshaken','Hauke’s Boat Hook'],b:['Damit hat er Boote an den Steg gezogen. Zuletzt eins voller Kinder.','He used it to pull boats up to the pier. The last one was full of children.'],
  z(R,x,y,o){const c=o?'#8a5e38':'#2a4a58',e=o?'#c8ccd8':'#7af0e0';for(let i=0;i<10;i++){R(x+1+i,y+11-i,3,3,LG_K)}for(let i=0;i<10;i++)R(x+2+i,y+12-i,1,1,c);R(x+9,y-1,4,3,LG_K);R(x+10,y,2,1,e);R(x+11,y+1,3,4,LG_K);R(x+12,y+1,1,3,e)}},
 {id:'gunnar',f:'gunnar',m:'karte',n:['Eiszahn des Riesen','The Giant’s Ice Fang'],a:['Zwanzig Striche sind in den Griff geritzt. Er hat wohl mitgezählt.','Twenty notches are carved into the grip. I suppose he kept count.'],
  w:['Gunnars Eispickel','Gunnar’s Ice Axe'],b:['Zwanzig Striche im Griff. Einer für jede Familie, die er über den Pass gebracht hat.','Twenty notches in the grip. One for every family he brought over the pass.'],
  z(R,x,y,o){const c=o?'#a8743a':'#5a7aa8',e=o?'#c0c6d2':'#c8f0ff';R(x+6,y+1,3,12,LG_K);R(x+7,y+2,1,10,c);R(x+1,y+1,12,3,LG_K);R(x+2,y+2,10,1,e);R(x+1,y+3,2,3,LG_K);R(x+1,y+3,1,2,e)}},
 {id:'bertold',f:'bertold',m:'laterne',n:['Knochen des Moorwächters','The Bog Warden’s Bone'],a:['Dreißig Kerben. Dreißig Opfer, nehme ich an.','Thirty notches. Thirty victims, I assume.'],
  w:['Bertolds Wanderstock','Bertold’s Walking Stick'],b:['Dreißig Kerben. Eine für jedes Jahr, das er allein im Moor gewartet hat.','Thirty notches. One for every year he waited alone in the bog.'],
  z(R,x,y,o){const c=o?'#8a6238':'#d8d0b8',d=o?'#5e4026':'#8a7a68';R(x+5,y,4,14,LG_K);R(x+6,y+1,2,12,c);for(let i=3;i<12;i+=2)R(x+6,y+i,1,1,d);R(x+4,y-1,6,3,LG_K);R(x+5,y,4,1,c)}},
 {id:'hexe',f:'hexe',m:'buch',n:['Giftbeutel der Nebelhexe','The Mist Witch’s Poison Pouch'],a:['Er riecht nach Kamille. Gute Tarnung.','It smells of chamomile. A clever disguise.'],
  w:['Ilsas Kräuterbeutel','Ilsa’s Herb Pouch'],b:['Kamille gegen Fieber. Davon hat Kael als Kind auch getrunken.','Chamomile for fevers. Kael drank some too, as a child.'],
  z(R,x,y,o){const c=o?'#c8a870':'#4a3a62',h=o?'#e8d0a0':'#6e5a90';R(x+2,y+4,10,9,LG_K);R(x+3,y+5,8,7,c);R(x+3,y+5,2,6,h);R(x+4,y+2,6,3,LG_K);R(x+5,y+3,4,1,o?'#a8502e':'#9ae05a');if(o)for(const[a,b]of[[4,0],[8,-1]]){R(x+a,y+b,3,3,'#ffffff');R(x+a+1,y+b+1,1,1,'#ffd34a');R(x+a+1,y+b+3,1,1,'#5a8a3a')}else{R(x+6,y+7,3,2,'#e8e0f0');R(x+6,y+9,1,1,'#e8e0f0');R(x+8,y+9,1,1,'#e8e0f0')}}},
 {id:'koloss',f:'koloss',m:'kette',n:['Faust des Kettenkolosses','The Chain Colossus’s Fist'],a:['Schwarz und schwer. Der Griff ist ganz glatt gescheuert.','Black and heavy. The grip is worn completely smooth.'],
  w:['Ansgars Schmiedehammer','Ansgar’s Hammer'],b:['Der Griff ist glatt von den vielen Jahren Arbeit. Kael hat ihm früher am Blasebalg geholfen.','The grip is smooth from years of work. Kael used to help him at the bellows.'],
  z(R,x,y,o){const c=o?'#a8743a':'#3a3444',e=o?'#8a90a4':'#4a4456',h=o?'#c8ceda':'#8a6ab8';R(x+5,y+5,4,9,LG_K);R(x+6,y+6,2,7,c);R(x+1,y,12,7,LG_K);R(x+2,y+1,10,5,e);R(x+2,y+1,10,1,h);if(!o)for(const a of[3,6,9])R(x+a,y+5,2,2,h)}}
];
/* ---------- Beute von echten Ungeheuern ---------- */
const LG_BEUTE=[
 {id:'kraehenkoenigin',f:'wk',n:['Feder der Krähenkönigin','Feather of the Crow Queen'],a:['So lang wie ein Arm. Nachts dreht sie sich zum Turm.','As long as an arm. At night it turns toward the tower.'],
  z(R,x,y){for(let i=0;i<12;i++){const b=i<2?2:i>9?2:4;R(x+3+(i>>2),y+i,b+2,1,LG_K);R(x+4+(i>>2),y+i,b,1,i%3?'#3a3a5a':'#5a5a8a')}R(x+7,y+11,1,3,'#d8d0c0')}},
 {id:'aschwurm',n:['Zahn des Aschenwurms','Tooth of the Ash Worm'],a:['Immer noch warm. Brann wärmt sich daran die Hände.','Still warm. Brann warms his hands on it.'],
  z(R,x,y){for(let i=0;i<12;i++){const b=Math.max(1,8-i*.65|0);R(x+3+(i>>2),y+1+i,b+2,1,LG_K);R(x+4+(i>>2),y+1+i,b,1,i<3?'#a8482a':'#e8dcc0')}R(x+4,y+1,7,1,'#ff9a4a')}},
 {id:'archivar',f:'archivar',n:['Feder des Archivars','The Archivist’s Quill'],a:['Sie schreibt von allein. Bisher nur Mahnungen.','It writes by itself. So far, nothing but overdue notices.'],
  z(R,x,y){for(let i=0;i<11;i++){R(x+9-i*.6|0,y+i,5,1,LG_K);R(x+10-i*.6|0,y+i,3,1,i<7?'#f4ecd8':'#c8b890')}R(x+3,y+11,3,3,LG_K);R(x+4,y+11,1,2,'#3a5ad0')}},
 {id:'steinwaechter',f:'stein',n:['Rune des Steinwächters','Rune of the Stone Guardian'],a:['Ein Splitter von seiner Stirn. Er leuchtet, wenn jemand lügt. Er leuchtet ziemlich oft.','A shard from his brow. It glows when someone lies. It glows quite a lot.'],
  z(R,x,y){R(x+2,y+1,10,12,LG_K);R(x+3,y+2,8,10,'#7a7a86');R(x+3,y+2,8,1,'#a8a8b4');const c=Math.sin(now/600)>0?'#c8faff':'#7af0ff';R(x+6,y+4,2,6,c);R(x+4,y+6,6,1,c)}},
 {id:'minenwyrm',f:'minenwyrm',n:['Schuppe des Minenwyrms','Scale of the Mine Wyrm'],a:['Brann isst davon. Sie ist besser als jeder Teller.','Brann eats off it. It’s better than any plate.'],
  z(R,x,y){for(let i=0;i<11;i++){const b=i<7?5:5-(i-6)*1.2|0;R(x+7-b-1,y+1+i,b*2+2,1,LG_K);R(x+7-b,y+1+i,b*2,1,i<3?'#5ab088':i%3?'#2e7a5c':'#3e9470')}R(x+4,y+3,2,4,'#a0e8c4')}},
 {id:'huegelkoenig',f:'huegelkoenig',n:['Schwertknauf des Hügelkönigs','Pommel of the Barrow King'],a:['Größer als Kaels Faust. Der Rest vom Schwert ging nicht durch die Tür.','Bigger than Kael’s fist. The rest of the sword wouldn’t fit through the door.'],
  z(R,x,y){R(x+3,y+1,8,8,LG_K);R(x+4,y+2,6,6,'#b8862a');R(x+4,y+2,6,1,'#ffe48a');R(x+6,y+4,2,2,'#c8343a');R(x+5,y+9,4,5,LG_K);R(x+6,y+9,2,4,'#6a4426')}},
 {id:'rattenkoenig',n:['Krone des Rattenkönigs','Crown of the Rat King'],a:['Aus Löffeln gebogen. Sie riecht noch nach Käse.','Bent out of spoons. It still smells of cheese.'],
  z(R,x,y){R(x+1,y+7,12,6,LG_K);R(x+2,y+8,10,4,'#a8a8b4');R(x+2,y+8,10,1,'#e0e4ec');for(const a of[1,5,10]){R(x+a,y+2,4,6,LG_K);R(x+a+1,y+3,1,6,'#c8ccd8');R(x+a+2,y+3,1,2,'#c8ccd8')}R(x+6,y+9,2,2,'#e0b040')}},
 {id:'arenawyrm',n:['Kette von Gorm','Gorm’s Chain'],a:['Die Arena wollte sie wiederhaben. Nox hat Nein gesagt.','The arena wanted it back. Nox said no.'],
  z(R,x,y){for(const[a,b]of[[2,0],[5,4],[8,8]]){R(x+a,y+b,6,6,LG_K);R(x+a+1,y+b+1,4,4,'#9a9aa8');R(x+a+2,y+b+2,2,2,LG_K);R(x+a+1,y+b+1,4,1,'#d8d8e4')}}}
];
for(const t of[...LG_SCHATTEN,...LG_BEUTE])for(const k of['n','a','w','b'])if(t[k])I18N_D[t[k][0]]=t[k][1];

/* ---------- Zelte: Form, Farben [dunkel, mittel, hell], Streifen, Platz und Texte (da / leer) ---------- */
const LG_ZELT={
 kael:{x:12,y:5,form:'pav',F:['#b8ab90','#e6dcc4','#fffaf0'],S:['#b8821e','#e0a92c','#ffe07a']},
 lyra:{x:7,y:6,form:'spitz',F:['#8a9ab8','#c4d2e8','#f2f7ff'],S:['#4a6aa8','#6a8ed0','#a4c0f0'],
  da:['Lyras Zelt. Kräuter trocknen an der Stange, und innen brennt immer ein kleines Licht.','Lyra’s tent. Herbs are drying on the pole, and there’s always a small light burning inside.'],leer:['Lyras Zelt. Die Kräuter an der Stange sind trocken. Niemand hat sie abgenommen.','Lyra’s tent. The herbs on the pole have dried. Nobody has taken them down.']},
 brann:{x:17,y:6,form:'spitz',F:['#5a3a20','#8a5e34','#b88650'],S:['#6a2418','#9a3a24','#c85a38'],
  da:['Branns Zelt. Davor steckt eine Axt im Holz. Es schnarcht, auch wenn niemand drin ist.','Brann’s tent. There’s an axe stuck in the block outside. It snores even when nobody’s in it.'],leer:['Branns Zelt. Der Hackklotz steht noch da. So still war es hier noch nie.','Brann’s tent. The chopping block is still there. It has never been this quiet.']},
 cassian:{x:4,y:9,form:'pav',F:['#24386a','#3a5698','#6a88cc'],S:['#b0a890','#e8e2d0','#ffffff'],
  da:['Cassians Zelt. Jeder Hering sitzt genau eine Elle vom nächsten entfernt.','Cassian’s tent. Every peg is exactly one ell from the next.'],leer:['Cassians Zelt. Innen liegt eine Decke, sauber gefaltet. Er hat sogar noch ausgefegt.','Cassian’s tent. Inside lies a blanket, neatly folded. He even swept the floor.']},
 serana:{x:20,y:9,form:'plane',F:['#3a2450','#5c3c7c','#8a64ac'],S:['#a8842e','#d8b454','#f4e09a'],
  da:['Seranas Hängematte. Darunter steht eine Kiste mit vier Schlössern. Das fünfte sieht man nicht.','Serana’s hammock. Under it stands a chest with four locks. The fifth one you can’t see.'],leer:['Seranas Hängematte schaukelt leer im Wind. Die Kiste ist weg.','Serana’s hammock sways in the wind, empty. The chest is gone.']},
 ivette:{x:4,y:13,form:'pav',F:['#7a1c2c','#a83444','#d86a70'],S:['#c8bca8','#f0e8dc','#ffffff'],
  da:['Ivettes Zelt. Verbände, Salben, saubere Tücher. Alles beschriftet, auch der Löffel.','Ivette’s tent. Bandages, salves, clean cloths. Everything is labeled, even the spoon.'],leer:['Ivettes Zelt. Auf der Kiste steht noch ihre Schrift: „Zuerst Hände waschen.“','Ivette’s tent. Her handwriting is still on the box: “Wash your hands first.”']},
 sigrun:{x:20,y:13,form:'rund',F:['#4e463e','#7a6e62','#a89c8c'],S:['#d8d0c0','#f0ebe0','#ffffff'],
  da:['Sigruns Fellzelt. Über dem Eingang hängt ein Geweih. Nox hat Hausverbot.','Sigrun’s fur tent. Antlers hang above the entrance. Nox is not allowed in.'],leer:['Sigruns Fellzelt. Das Geweih hängt noch. Drinnen ist es kalt.','Sigrun’s fur tent. The antlers are still there. It’s cold inside.']},
 morla:{x:3,y:5,form:'rund',F:['#33244a','#54406e','#7e689a'],S:['#4a6a2a','#7a9a3a','#b0cc62'],
  da:['Morlas Zelt. Auf dem Dach wachsen Pilze. Sie sagt, das muss so sein.','Morla’s tent. There are mushrooms growing on the roof. She says they’re meant to be there.'],leer:['Morlas Zelt. Die Pilze auf dem Dach wachsen weiter.','Morla’s tent. The mushrooms on the roof keep growing.']},
 hasel:{x:21,y:5,form:'laub',F:['#5a7a1c','#94b434','#d2e272'],S:['#c84a7a','#f08aa8','#ffd0dc'],
  da:['Hasels Zelt. Sie hat es nicht gebaut, sie hat es gebeten zu wachsen.','Hazel’s tent. She didn’t build it. She asked it to grow.'],leer:['Hasels Zelt. Die Blüten sind zugegangen.','Hazel’s tent. The blossoms have closed.']},
 tarek:{x:8,y:14,form:'spitz',F:['#3c3c48','#5e5e6e','#8c8c9e'],S:['#6a5a3a','#9a8450','#c8b078'],
  da:['Tareks Zelt. Jeder Flicken ist aus einem anderen Stoff. Er sagt, so vergisst er keinen Ort.','Tarek’s tent. Every patch is a different cloth. He says that way he never forgets a place.'],leer:['Tareks Zelt. Er hat gelernt, nichts zurückzulassen. Nur ein Apfelkern liegt da.','Tarek’s tent. He’s learned to leave nothing behind. There’s only an apple seed.']},
 levin:{x:17,y:9,p:[16,9],form:'spitz',F:['#20224a','#343a72','#565e9c'],S:['#a04a24','#e07a3a','#ffb878'],
  da:['Levins Zelt. Kein Nagel, kein Hering aus Eisen, alles nur geknotet. Über dem Eingang schweben sechs kleine Lichter.','Levin’s tent. Not one nail, not one iron peg, only knots. Six small lights float above the entrance.'],leer:['Levins Zelt. Die sechs Lichter schweben noch über dem Eingang. Sie warten.','Levin’s tent. The six lights are still floating above the entrance. They’re waiting.']}
};
for(const id in LG_ZELT)for(const k of['da','leer'])if(LG_ZELT[id][k])I18N_D[LG_ZELT[id][k][0]]=LG_ZELT[id][k][1];
const LG_FOLGE=Object.keys(LG_ZELT);
// Kaels Zelt trägt die Farbe seines Bundes: v 0 Orden, 1 Alter Kreis, 2 Letzte Dämmerung, 3 niemand
const LG_BUND=[LG_ZELT.kael,{F:['#5c6a48','#8ea06c','#c4d29a'],S:['#2a4a24','#44743a','#78a85c']},{F:['#231a38','#3e3060','#66548e'],S:['#7a6aa8','#b0a0e0','#e4dcff']},{F:['#847a6a','#b4a890','#dcd2bc'],S:['#6a6054','#948874','#b8ac94']}];
const lgBund=()=>({orden:0,kreis:1,daemmerung:2}[S.seal&&bundVon(S)||bundVon(S)]??3);

/* ---------- Bilder ---------- */
// Der Fuß liegt auf Höhe 14, das Zelt ist zwei Felder breit (0 bis 32)
function lgZeltMalen(R,Z,form,F,S_,v){
  const strich=(x0,x1,y,c)=>{x0=Math.round(x0);x1=Math.round(x1);if(x1>x0)R(x0,y,x1-x0,1,c)};
  const loch=(cx,o,u,b,c='#1c1424')=>{for(let y=o;y<=u;y++){const h=b*(.25+.75*(y-o)/(u-o));strich(cx-h,cx+h,y,c)}strich(cx-b-1,cx-b+1,u,S_[1]);for(let y=o+2;y<=u;y++){const h=b*(.25+.75*(y-o)/(u-o));R(cx-h-1,y,2,1,F[2]);R(cx+h,y,2,1,F[0])}};
  if(form==='spitz'||form==='laub'){
    if(form==='spitz'){Z.linie(13,-28,18,-22,1,OS_HOLZ[2]);Z.linie(19,-28,14,-22,1,OS_HOLZ[1]);Z.linie(3,4,-3,13,1,'#c8b890');Z.linie(29,4,35,13,1,'#a89870')}
    for(let y=-23;y<=14;y++){const k=(y+23)/37,h=1+Math.pow(k,1.12)*15;for(let x=Math.round(16-h);x<16+h;x++){const q=(x-16)/h;let c=q<-.35?F[2]:q<.3?F[1]:F[0];
      if(form==='laub'){const r=lsRnd(x>>1,y>>1,871);c=F[Math.max(0,Math.min(2,(q<-.2?2:1)-(r<.3?1:0)+(r>.8?1:0)))];if(r>.955)c=S_[1+(r>.98?1:0)]}
      else if(Math.abs(Math.abs(q)-.62)<.09)c=q<0?S_[2]:S_[0];else if(y>10)c=q<0?S_[1]:S_[0];R(x,y,1,1,c)}}
    loch(16,-6,14,6);
  }else if(form==='pav'){
    R(16,-32,1,8,OS_HOLZ[1]);R(17,-31,7,4,S_[1]);R(17,-31,7,1,S_[2]);R(22,-29,2,2,S_[0]);
    for(let y=-3;y<=14;y++)for(let x=2;x<30;x++){const s=(x-2)/5.6|0;R(x,y,1,1,(s&1?S_:F)[x<9?2:x<22?1:0])}
    for(let y=-25;y<=-3;y++){const k=(y+25)/22,h=1.5+Math.pow(k,1.5)*16;for(let x=Math.round(16-h);x<16+h;x++){const q=(x-16)/h,s=Math.floor((q+1)*2.5);R(x,y,1,1,(s&1?S_:F)[q<-.3?2:q<.35?1:0])}}
    for(let i=0;i<7;i++)R(-1+i*5,-2,4,3,(i&1?S_:F)[i<3?2:i<5?1:0]);loch(16,1,14,5);
  }else if(form==='rund'){
    for(let y=-2;y<=14;y++)for(let x=1;x<31;x++)R(x,y,1,1,F[x<9?2:x<22?1:0]);
    for(let y=-19;y<=-1;y++){const h=16*Math.sqrt(Math.max(0,1-Math.pow((y+1)/19,2)));for(let x=Math.round(16-h);x<16+h;x++){const r=lsRnd(x,y,872+v);R(x,y,1,1,F[Math.max(0,Math.min(2,(x<11?2:x<23?1:0)+(r>.88?1:r<.12?-1:0)))])}}
    R(0,-2,32,2,S_[1]);R(0,-2,32,1,S_[2]);for(let x=2;x<31;x+=4)R(x,0,1,3,S_[0]);loch(16,2,14,5);
  }else{// Plane über einer Hängematte
    for(const x of[0,29]){R(x,-18,3,32,OS_HOLZ[1]);R(x,-18,1,32,OS_HOLZ[2])}
    for(let y=-22;y<=-9;y++){const k=(y+22)/13;for(let x=Math.round(3-k*5);x<29+k*5;x++)R(x,y,1,1,F[y<-19?2:x<20?1:0])}for(let i=0;i<9;i++)R(-1+i*4,-9,3,2,S_[i&1]);
    for(let i=0;i<27;i++){const d=Math.sin(i/26*Math.PI)*7;R(3+i,-3+d,1,4,i%4?S_[1]:S_[0]);R(3+i,-3+d,1,1,S_[2])}R(9,1,14,3,F[2]);R(7,-1,5,3,'#f0e8dc');
  }
}
osDing('lgzelt',[5,34,43,50],(R,v,Z)=>{const id=LG_FOLGE[v]||'kael',k=v>=20?LG_BUND[v-20]:LG_ZELT[id],form=v>=20?'pav':k.form;
  lgZeltMalen(R,Z,form,k.F,k.S,v);if(v>=20){if(v===20){Z.kugel(16,-14,3,3,OS_GOLD);for(const[a,b]of[[16,-19],[16,-9],[11,-14],[21,-14]])R(a,b,1,1,'#ffe48a')}return}
  if(id==='lyra'){for(let i=0;i<4;i++){R(-3+i*2,4,1,3,'#8a7a50');R(-4+i*2,7,2,4,i%2?'#6a9a4a':'#9a7ac0')}R(-4,3,9,1,OS_HOLZ[1])}
  if(id==='brann'){R(29,8,8,6,OS_HOLZ[1]);R(29,8,8,2,'#d8b080');Z.linie(32,8,36,0,1,OS_HOLZ[2]);R(30,3,4,5,'#a8b0c0');R(30,3,1,5,'#e8ecf4')}
  if(id==='cassian'){Z.kugel(33,8,4,5.5,['#24386a','#3a5698','#6a88cc']);R(32,4,2,9,'#f0e8d0');R(30,7,6,2,'#f0e8d0')}
  if(id==='serana'){R(11,8,11,6,'#6a4426');R(11,8,11,1,'#a8743a');for(const x of[12,15,18,20])R(x,10,1,2,'#e0b040')}
  if(id==='ivette'){R(-4,7,8,7,'#e8e0d0');R(-4,7,8,1,'#ffffff');R(-1,8,2,5,'#c8343a');R(-3,9,6,2,'#c8343a')}
  if(id==='sigrun'){for(const s of[-1,1]){Z.linie(16+s*2,-3,16+s*8,-9,1,'#f0e8d0');Z.linie(16+s*5,-6,16+s*5,-11,1,'#f0e8d0');Z.linie(16+s*8,-9,16+s*9,-13,1,'#f0e8d0')}}
  if(id==='morla')for(const[x,y]of[[7,-13],[12,-19],[23,-15]]){R(x+1,y,2,4,'#f0e4cc');R(x-1,y-3,6,3,'#8a4a9a');R(x,y-3,2,1,'#e0b0f0');R(x+3,y-2,1,1,'#f0e4cc')}
  if(id==='levin')['#ff7a3a','#7ad8ff','#ffe45a','#9ae06a','#d8b48a','#c89aff'].forEach((c,i)=>{const x=3+i*5,y=-9-Math.round(Math.sin((i+.5)/6*Math.PI)*8)*2;R(x-1,y,4,2,LG_K);R(x,y-1,2,4,LG_K);R(x,y,2,2,c);R(x,y,1,1,'#ffffff')});
  if(id==='tarek'){for(const[x,y,c]of[[9,1,'#8a4a3a'],[21,4,'#4a6a8a'],[12,-10,'#7a8a4a'],[19,-5,'#b09a5a']]){R(x,y,4,4,c);R(x-1,y,1,1,'#e8e0d0');R(x+4,y+2,1,1,'#e8e0d0')}}
 },{fuss:[16,14,18]});
osDing('lgsitz',[2,2,36,20],(R,v,Z)=>{R(0,5,28,8,'#6e4a2e');R(0,5,28,3,'#a87c50');R(0,5,28,1,'#cda274');R(0,11,28,2,'#46301e');Z.kugel(28,9,3,4,['#a87c50','#cda274','#e6c498']);R(28,8,1,2,'#8a5e38');if(v){R(5,2,9,6,'#8a3a3a');R(5,2,9,1,'#c86a5a');R(6,8,7,2,'#6a2a2c')}},{fuss:[15,13,16]});
osDing('lgsack',[2,2,20,20],(R,v,Z)=>{Z.kugel(5,9,5,5,['#8a7450','#b89c70','#dcc498'],.15);R(3,3,4,2,'#6a5436');Z.kugel(11,10,4.5,4,['#7a4a34','#a86a48','#cc9068'],.15);R(10,5,3,2,'#5a3020')},{fuss:[8,14,8]});
osDing('lgschaedel',[6,26,46,44],(R,v,Z)=>{const a=['#9a8c72','#d0c4a4','#f0e8d0'];// der Schädel von Vharn auf zwei Balken
  R(2,8,28,6,OS_HOLZ[1]);R(2,8,28,1,OS_HOLZ[2]);for(const s of[-1,1])for(let i=0;i<15;i++)R(16+s*(8+i*.6)-1,-8-i*1.05,3-(i>8?1:0),2,i%4?a[0]:a[1]);
  Z.kugel(16,-4,11,9,a,.12);Z.kugel(16,5,7,6,a,.12);for(const s of[-1,1]){Z.kugel(16+s*5,-4,2.6,2.6,['#1a1020','#2a1c30']);R(16+s*2.4-1,6,2,2,'#2a1c30')}for(let i=0;i<6;i++)R(10+i*2.2,10,1,3,'#fffaf0')},{fuss:[16,14,17],leben:(R,x,y)=>{const k=.5+.5*Math.sin(now/900);g.globalAlpha=.35+.5*k;for(const s of[10,20])R(x+s,y-5,2,2,'#ff8a3a');g.globalAlpha=1}});
// Nox: v 1 Decke am Feuer, 2 Mulde mit Fellen, 3 eigene Hütte, 4 Hütte mit Laterne und Knochenschatz
osDing('lgdecke',[8,6,34,24],(R,v,Z)=>{if(v<2){Z.kugel(8,8,12,5.5,['#5e2430','#8a3444','#a84c58']);for(let i=-3;i<20;i+=4)R(i,7+(i&3?0:1),2,2,'#e0b86a')}
  else{Z.kugel(8,8,14,6.5,['#4a3c30','#7a6650','#a89272'],.4);Z.kugel(8,8,9,4,['#6a5a48','#94806a','#c4b090'],.4)}
  R(18,9,6,1,'#f0e8d0');R(17,8,2,3,'#f0e8d0');R(23,8,2,3,'#f0e8d0')},{flach:1});
osDing('lghuette',[4,26,42,44],(R,v,Z)=>{for(let y=-6;y<=14;y++)for(let x=2;x<30;x++)R(x,y,1,1,(y+6)%5===4?OS_HOLZ[0]:x<8?OS_HOLZ[2]:x<24?OS_HOLZ[1]:'#6e4a2c');
  for(let y=-21;y<=-5;y++){const h=2+(y+21)*1.05;for(let x=Math.round(16-h);x<16+h;x++)R(x,y,1,1,(y+21)%4===3?'#3e2c40':x<13?'#8a6a8a':x<22?'#6a4e6c':'#523a56')}
  Z.kugel(16,6,7,8,['#120c18','#1e1626']);R(9,6,14,9,'#17101e');R(9,-8,14,5,'#d8b888');R(9,-8,14,1,'#f4dcb0');for(const[a,b]of[[11,-6],[13,-7],[15,-7],[17,-6]])R(a,b,1,1,'#4a2c18');R(13,-5,3,1,'#4a2c18');// Schild mit Pfotenabdruck
  if(v>3){R(29,-8,4,1,OS_EISEN[1]);R(31,-7,3,5,'#ffd070');R(31,-7,3,1,OS_EISEN[0]);for(const[x,y]of[[26,11],[28,13],[31,10]]){R(x,y,5,1,'#f0e8d0');R(x-1,y-1,2,3,'#f0e8d0');R(x+4,y-1,2,3,'#f0e8d0')}}},{fuss:[16,14,17]});
ORT_BILD.lggestell=(R,x,y,e)=>{// drei Felder breit, zwei Reihen Haken. e.wer = Liste der Stücke, e.an = Siegel ab
  R(x-1,y+13,50,2,'rgba(10,10,26,.3)');for(const a of[0,44]){R(x+a,y-19,4,34,LG_K);R(x+a+1,y-18,2,32,'#8a5e38');R(x+a+1,y-18,1,32,'#b88a58')}
  for(const b of[-18,-1]){R(x-2,y+b,52,4,LG_K);R(x-1,y+b+1,50,2,'#8a5e38');R(x-1,y+b+1,50,1,'#c89a62')}
  const L=e.liste;L.forEach((t,i)=>{const n=L.length>6?4:3,b=n===4?11:14,X=x+3+(i%n)*b,Y=y-14+(i/n|0)*17;t.z((a,c,w,h,f)=>R(a,c,w,h,f),X,Y,e.an)})};
ORT_BILD.lgtuch=(R,x,y,e)=>{// die Sachen der Toten auf einem weißen Tuch, davor Kerzen
  R(x-2,y-6,52,20,LG_K);R(x-1,y-5,50,18,'#e4dccc');R(x-1,y-5,50,1,'#ffffff');R(x-1,y+11,50,2,'#b8ac98');
  e.liste.forEach((t,i)=>t.z(R,x+1+i*8,y-4+(i&1)*2,1));
  [2,16,30,44].forEach((a,i)=>{const f=Math.floor(now/170+i)%2;R(x+a,y+12,3,5,LG_K);R(x+a+1,y+12,1,4,'#fff6e0');R(x+a+1,y+9-f,1,2+f,'#ffc040')})};
LI_FLACH.add('lgdecke').add('lgtuch');LI_DING.lgtuch=[40,'255,206,130',24,10,.55];LI_DING.lghuette=[20,'255,196,110',30,-5,.3];

/* ---------- Kleinkram, der mit den Kapiteln dazukommt: [Ding, x, y, ab Stufe, Breite, v, Text] ---------- */
const LG_KRAM=[
 ['lgsitz',9,10,1,2,0,['Ein Baumstamm zum Sitzen. Brann hat den Platz am Rauch, weil er zuletzt kam.','A log to sit on. Brann got the smoky spot because he came last.']],
 ['holz',16,6,1,1,0,['Feuerholz. Nox hat an jedem zweiten Stück gekaut.','Firewood. Nox has chewed every other piece.']],
 ['lgsitz',15,10,2,2,1,['Noch ein Stamm. Über einem Ende liegt eine rote Decke.','Another log. A red blanket is draped over one end.']],
 ['kochkessel',11,7,2,1,0,['Der Kessel. Heute gibt es Eintopf. Gestern gab es Eintopf.','The cooking pot. Stew today. Stew yesterday.']],
 ['lgsack',10,6,2,1,0,['Mehl, Bohnen, Zwiebeln. Das reicht für eine Woche. Mit Brann für drei Tage.','Flour, beans, onions. Enough for a week. With Brann, three days.']],
 ['laternefuss',11,13,2,1,0,['Eine Laterne. Wer nachts heimkommt, soll den Weg finden.','A lantern. Whoever comes home at night should find the way.']],
 ['laternefuss',14,13,2,1,0,['Eine Laterne. Wer nachts heimkommt, soll den Weg finden.','A lantern. Whoever comes home at night should find the way.']],
 ['kartentisch',14,7,3,2,0,['Die Karte der Grenzlande. Jemand hat die Dörfer eingekreist und eins wieder ausradiert.','The map of the borderlands. Someone circled the villages and then rubbed one out again.']],
 ['waffenst',19,6,3,1,0,['Der Waffenständer. Alles geölt, alles scharf.','The weapon rack. Everything oiled, everything sharp.']],
 ['uebungspuppe',23,11,3,1,0,['Eine Übungspuppe. Jemand hat ihr eine Mitra aus Stroh aufgesetzt.','A training dummy. Someone has given it a miter made of straw.']],
 ['waesche',1,10,3,3,0,['Frische Wäsche. Kaels Umhang hängt neben dem von allen anderen und sieht genauso aus.','Clean laundry. Kael’s cloak hangs next to everyone else’s and looks just the same.']],
 ['kraeuter',7,3,4,1,1,['Ein kleines Beet. Wer Beete anlegt, will bleiben.','A small herb bed. You don’t plant one unless you mean to stay.']],
 ['kraeuter',11,3,4,1,2,['Ein kleines Beet. Wer Beete anlegt, will bleiben.','A small herb bed. You don’t plant one unless you mean to stay.']],
 ['apfelkorb',19,15,4,1,0,['Äpfel. Niemand weiß, wer sie hingestellt hat. Auf dem Henkel hängt ein Zettel: „Danke.“','Apples. Nobody knows who left them. There’s a note on the handle: “Thank you.”']]
];
for(const k of LG_KRAM)I18N_D[k[6][0]]=k[6][1];
// Was die Meldung beim Heimkommen aufzählt
const LG_NEU={2:['ein Kessel und Laternen','a cooking pot and lanterns'],3:['ein Kartentisch und ein Waffenständer','a map table and a weapon rack'],4:['zwei Kräuterbeete','two herb beds']};
const LG_NOXNEU={2:['eine Mulde aus Fellen für Nox','a bed of furs for Nox'],3:['eine eigene Hütte für Nox','a hut of his own for Nox'],4:['eine Laterne an Nox’ Hütte','a lantern on Nox’s hut']};

/* ---------- Gespräche im Lager: s mit Siegel, o ohne Siegel. Reihe nach, der letzte Satz bleibt ---------- */
const LG_REDE={
 lyra:{s:[['Lyra','Weißt du, was ich an diesem Platz mag? Hier muss niemand strahlen.','Do you know what I like about this place? Nobody has to shine here.'],['Lyra','Du hängst Dinge an ein Gestell, Kael. Sachen von... von denen. Warum riecht der Stab nach Schaf?','You’re hanging things on a rack, Kael. Things that belonged to... to them. Why does that staff smell of sheep?'],['Lyra','Setz dich. Nur kurz. Das Licht läuft nicht weg.','Sit down. Just for a moment. The Light isn’t going anywhere.']],
  o:[['Lyra','Mein Zelt stand noch. Du hast es nicht abgebaut.','My tent was still here. You didn’t take it down.'],['Lyra','Ich schlafe besser, seit du schlechter schläfst. Das klingt gemein. Ich meine es nicht so.','I sleep better now that you sleep worse. That sounds cruel. I don’t mean it that way.']]},
 brann:{s:[['Brann','Regel eins: Mein Stamm, mein Platz. Regel zwei: Wer kocht, muss nicht abwaschen. Ich koche.','Rule one: my log, my spot. Rule two: whoever cooks doesn’t wash up. I’m cooking.'],['Brann','Schönes Gestell. Andere sammeln Löffel.','Nice rack. Other people collect spoons.'],['Brann','Hier draußen zahlt mir keiner was. Komisch. Ich bin trotzdem gern da.','Nobody pays me out here. Funny. I like it anyway.']],
  o:[['Brann','Mein Klotz steht noch. Hast du etwa abgestaubt, {Kleiner|Kleine}?','My block’s still here. Did you dust it, {lad|lass}?'],['Brann','Ich hab jetzt länger hier gewohnt als in jedem Haus. Sag’s keinem.','I’ve lived here longer than in any house. Don’t tell anyone.']]},
 cassian:{s:[['Cassian','Ich habe Wachen eingeteilt. Nox hat die erste. Er nimmt sie sehr ernst.','I’ve drawn up a watch. Nox has the first shift. He takes it very seriously.'],['Cassian','In der Kaserne lag ich neben vierzig Männern und war allein. Hier sind wir nur wenige, und ich bin es nicht.','In the barracks I slept beside forty men and was alone. Here there are only a few of us, and I’m not.'],['Cassian','Das Lager ist sicher, Kael. Schlaft ruhig.','The camp is secure, Kael. Sleep well.']],
  o:[['Cassian','Mein Siegel ist fort, und ich falte trotzdem jeden Morgen meine Decke. Manches war wohl einfach ich.','My seal is gone, and I still fold my blanket every morning. I suppose some of it was just me.']]},
 serana:{s:[['Serana','Ein schönes Lager. Drei Ausgänge, einer davon hinter dem Holzstapel. Nur so nebenbei.','A lovely camp. Three ways out, one of them behind the woodpile. Just saying.'],['Serana','Ich habe nichts gestohlen. Seit Dienstag. Ihr dürft stolz auf mich sein.','I haven’t stolen anything. Not since Tuesday. You may be proud of me.'],['Serana','So lange war ich noch nie an einem Ort, ohne dass jemand die Wache rief.','I’ve never stayed this long in one place without somebody calling the guards.']],
  o:[['Serana','Ihr seht jetzt alles, nicht wahr? Dann seht Ihr auch, dass ich noch da bin.','You can see everything now, can’t you? Then you can see that I’m still here.']]},
 ivette:{s:[['Ivette','Bitte zeigt mir Eure Hände. ...Ihr schlaft mit geballten Fäusten, Kael.','Please show me your hands. ...You sleep with your fists clenched, Kael.'],['Ivette','Im Orden gab es eine Glocke fürs Aufstehen. Hier weckt mich Nox. Er ist pünktlicher.','In the Order there was a bell for waking up. Here Nox wakes me. He’s more punctual.']],
  o:[['Ivette','Ich habe angefangen, die Namen aufzuschreiben. Von allen, die wir nicht geheilt haben. Hier ist Ruhe dafür.','I’ve started writing down the names. Of everyone we didn’t heal. It’s quiet enough here.']]},
 sigrun:{s:[['Sigrun','Gutes Gelände. Wald im Rücken, ein Weg hinein. Das hast du nicht ausgesucht, oder?','Good ground. Woods at your back, one way in. You didn’t pick it, did you?'],['Sigrun','Dein Wolf hat meinen Stiefel. Er denkt, ich weiß es nicht.','Your wolf has my boot. He thinks I don’t know.']],
  o:[['Sigrun','Ich hab an vielen Feuern gesessen. An den meisten wurde gelogen. An diesem jetzt nicht mehr.','I’ve sat at a lot of fires. There was lying at most of them. Not at this one anymore.']]},
 morla:{s:[['Morla','Eine Hexe im Lager eines Siegelträgers. Meine Mutter würde lachen, bis sie umfällt.','A witch in a seal bearer’s camp. My mother would laugh until she fell over.'],['Morla','Iss nicht von den Pilzen auf meinem Dach, Ritterlein. Die roten sind für Gäste, die ich nicht mag.','Don’t eat the mushrooms on my roof, little knight. The red ones are for guests I don’t like.']],
  o:[['Morla','Jetzt, wo du siehst: Findest du mein Zelt immer noch hässlich? Ja? Gut. Dann sind deine Augen in Ordnung.','Now that you can see: do you still think my tent is ugly? Yes? Good. Then there’s nothing wrong with your eyes.']]},
 hasel:{s:[['Hasel','Der Boden hier mag uns. Er hat mir heute Nacht Klee unter den Rücken geschoben.','The ground likes us here. Last night it pushed clover under my back.'],['Hasel','Ich habe den Bäumen gesagt, sie sollen aufpassen. Die Birke da hinten schläft aber immer ein.','I told the trees to keep watch. But that birch at the back always nods off.']],
  o:[['Hasel','Neben eurem Gestell wächst nichts mehr. Ich habe es dreimal versucht. Vielleicht wartet der Boden auf etwas.','Nothing grows next to that rack of yours. I’ve tried three times. Maybe the ground is waiting for something.']]},
 tarek:{s:[],o:[['Tarek','Jahrelang habe ich jede Nacht woanders geschlafen. Und jetzt habe ich ein Zelt mit Nachbarn.','For years I slept somewhere different every night. And now I have a tent with neighbors.'],['Tarek','Ich habe einen Apfelkern eingepflanzt. Hinter dem Zelt. Schau nicht so, das dauert zehn Jahre.','I planted an apple seed. Behind the tent. Don’t look at me like that, it’ll take ten years.']]},
 // Mit Siegel deutet Levin nur an; offen spricht er erst nach lvWahr (js/levinstory.js)
 levin:{s:[['Levin','Mein Zelt hält ohne einen einzigen Nagel. Meistens. Bei Wind schlafe ich angezogen.','My tent holds without a single nail. Mostly. When it’s windy, I sleep in my clothes.'],['Levin','Brann hat mich gefragt, ob ich seine Axt schleife. Ich habe ihm eine aus Eis gemacht. Bis zum Frühstück war sie weg, und keiner hat sich wehgetan.','Brann asked me to sharpen his axe. I made him one out of ice. It was gone by breakfast, and nobody got hurt.'],['Levin','An deinem Gestell klingelt etwas, Kael. Ich sage lieber nicht, was ich dort sehe. Du würdest es ja doch einen Trick nennen.','Something on your rack is ringing, Kael. I’d rather not say what I see there. You’d only call it a trick.',()=>lgS().tro.hirte]],
  o:[['Levin','Abends zähle ich noch immer meine Klingen. Aber hier redet ihr alle durcheinander, und ich komme nie bis zweihundert.','I still count my blades in the evening. But you all talk at once around here, and I never make it to two hundred.'],['Levin','Ich habe Menschen gesehen und geschwiegen. An diesem Feuer kann ich es laut sagen, und es rückt trotzdem keiner weg.','I saw people, and I kept quiet. At this fire I can say it out loud, and still nobody moves away.',()=>S.flags.lvWahr]]}
};
for(const id in LG_REDE)for(const l of[...LG_REDE[id].s,...LG_REDE[id].o])I18N_D[l[1]]=l[2];
async function lgReden(id){
  const L=lgS(),k=id+(S.seal?'s':'o'),l=LG_REDE[id][S.seal?'s':'o'].filter(z=>!z[3]||z[3]());if(!l.length)return;
  // Lyras Satz über das Gestell braucht Jorins Stab
  let n=L.g[k]||0;if(id==='lyra'&&S.seal&&n===1&&!L.tro.hirte)n=2;
  const z=l[Math.min(n,l.length-1)];if((L.g[k]||0)<l.length&&!(id==='lyra'&&S.seal&&n===2&&!L.tro.hirte))L.g[k]=n+1;await say(z[0],z[1])}

/* ---------- Texte der Szenen ---------- */
const LG={
 erst:[['','Eine Lichtung abseits der Straße. Kein Banner, kein Wachturm, kein Befehl. Nur Bäume, die dicht beieinanderstehen.','A clearing away from the road. No banner, no watchtower, no orders. Only trees standing close together.'],['Kael','Hier schlagen wir unser Lager auf.','We’ll make our camp here.'],['Brann','Endlich ein Ort, an dem mir keiner Miete abnimmt.','Finally, a place where nobody charges me rent.','brann'],['Nox','*dreht sich dreimal im Kreis und legt sich hin*','*turns around three times and lies down*','wolf']],
 erstOhne:[['','Eine Lichtung abseits der Straße. Kein Banner, kein Wachturm, kein Befehl.','A clearing away from the road. No banner, no watchtower, no orders.'],['Kael','Hier sucht uns niemand. Hier bleiben wir.','Nobody will look for us here. This is where we’ll stay.']],
 seh:[['','Kael sieht das Gestell zum ersten Mal ohne das Siegel.','Kael sees the rack for the first time without the seal.'],['Kael','Ein Hirtenstab. Ein Kräuterbeutel. Ich habe sie aufgehängt wie Geweihe.','A shepherd’s crook. A pouch of herbs. I hung them up like antlers.']],
 sehEins:[['','Kael sieht das Gestell zum ersten Mal ohne das Siegel.','Kael sees the rack for the first time without the seal.'],['Kael','Das hat jemandem gehört. Ich habe es aufgehängt wie ein Geweih.','This belonged to someone. I hung it up like a pair of antlers.']],
 ab:[['','Kael nimmt alles ab, Stück für Stück, und breitet ein weißes Tuch auf dem Boden aus.','Kael takes everything down, piece by piece, and spreads a white cloth on the ground.'],['','Zu jedem Stück sagt Kael leise einen Namen.','For each piece, Kael quietly says a name.'],['Lyra','Ich bringe Kerzen.','I’ll bring candles.','lyra']],
 bleib:[['Kael','Sie bleiben hängen. Ich will jeden Morgen daran vorbeigehen müssen.','They stay up. I want to have to walk past them every morning.']],
 // Kaels Zelt
 zeltS:[['','Kaels Zelt. Innen liegt alles ordentlich. Nur das Kissen ist auf den Boden gefallen, wie jede Nacht.','Kael’s tent. Everything inside is tidy. Only the pillow has fallen on the floor, as it does every night.']],
 zeltO:[['','Kaels Zelt. Auf der Truhe ist ein heller, runder Fleck. Dort lag nachts das Siegel.','Kael’s tent. There’s a pale round mark on the trunk. That’s where the seal used to lie at night.']],
 vharn:[['','Der Schädel des Urdrachen Vharn. Manchmal glimmt es noch in den Augen. Nox knurrt ihn jeden Abend einmal an, der Ordnung halber.','The skull of Vharn, the primordial dragon. Sometimes the eyes still glow. Nox growls at it once every evening, for the sake of order.']],
 // Nox
 nox1:[['','Eine alte rote Decke und ein Knochen. Das ist der Platz von Nox.','An old red blanket and a bone. This is Nox’s spot.']],
 nox2:[['','Eine Mulde aus Fellen. Nox hat sie selbst gegraben und dann alle Felle geholt, die nicht festgebunden waren.','A hollow lined with furs. Nox dug it himself and then collected every fur that wasn’t tied down.']],
 nox3:[['','Eine kleine Hütte mit einem Pfotenabdruck auf dem Schild. Nox schläft trotzdem davor. Von hier sieht er alle Zelte.','A little hut with a paw print on the sign. Nox sleeps in front of it anyway. From here he can see every tent.']],
 noxWolf:[['','Die Felle sind zerwühlt, und in der Hüttenwand sind Kratzspuren, viel höher als ein Wolf reicht. Nox sieht zur Seite.','The furs are churned up, and there are claw marks on the wall, much higher than a wolf can reach. Nox looks away.']],
 noxWeg:[['','Der Platz von Nox. Die Decke ist noch warm.','Nox’s spot. The blanket is still warm.']],
 kraul:[['Nox','*lehnt sich mit seinem ganzen Gewicht gegen Kael*','*leans against Kael with all his weight*'],['Nox','*klopft mit dem Schwanz auf den Boden*','*thumps his tail on the ground*'],['Nox','*legt den Kopf auf Kaels Stiefel und seufzt*','*rests his head on Kael’s boot and sighs*']],
 stock:[['Nox','*legt den Stock vor Kaels Füße und wartet*','*drops the stick at Kael’s feet and waits*'],['Nox','*gibt den Stock nicht her*','*refuses to give up the stick*'],['Nox','*bringt einen größeren Stock zurück*','*brings back a bigger stick*']],
 fund:[['','Nox kommt ohne den Stock zurück. Dafür trägt er etwas anderes im Maul.','Nox comes back without the stick. He’s carrying something else instead.']]
};
for(const k in LG)for(const l of LG[k])I18N_D[l[1]]=l[2];
async function lgSpiel(k){for(const[w,de,,wer]of LG[k])if(!wer||has(wer))w?await say(w,de):await Nar(de)}
Object.assign(I18N_D,{'Unser Lager':'Our Camp','Ins eigene Lager':'Go to our camp','Trophäen':'Trophies','Was Kael von den „Schatten“ mitgenommen hat':'What Kael took from the “shadows”','Von echten Ungeheuern':'From real monsters','Was von ihnen geblieben ist':'What is left of them',
 'Ein leeres Gestell aus frischem Holz. Hier ist Platz für Trophäen.':'An empty rack of fresh wood. There’s room for trophies here.',
 'Was soll mit den Sachen geschehen?':'What should happen to these things?','Abnehmen und ihre Namen sagen':'Take them down and say their names','Hängen lassen':'Leave them up',
 'Nox sieht Kael erwartungsvoll an.':'Nox looks up at Kael expectantly.','Kraulen':'Scratch his ears','Stöckchen werfen':'Throw a stick'});

/* ---------- Trophäen ansehen ---------- */
const lgTafel=(titel,L,offen)=>info(`<h3>${esc(tr(titel))}</h3>`+L.map(t=>`<p><b>${esc(gT((offen&&t.w||t.n)[0]))}</b><br>${esc(gT((offen&&t.b||t.a)[0]))}</p>`).join(''));
async function lgGestell(){
  const L=lgS(),da=lgTro(LG_SCHATTEN);if(!da.length)return Nar('Ein leeres Gestell aus frischem Holz. Hier ist Platz für Trophäen.');
  if(S.seal)return lgTafel('Was Kael von den „Schatten“ mitgenommen hat',da,0);
  if(L.ab)return lgTafel('Was von ihnen geblieben ist',da,1);
  if(!L.seh){L.seh=1;await lgSpiel(L.tro.hirte&&L.tro.hexe?'seh':'sehEins')}
  await lgTafel('Was von ihnen geblieben ist',da,1);
  if(await ask('Was soll mit den Sachen geschehen?',['Abnehmen und ihre Namen sagen','Hängen lassen'])!==0)return lgSpiel('bleib');
  await fadeTo(1,500);L.ab=1;await fadeTo(0,700);await lgSpiel('ab');save();
}
async function lgBeute(){const da=lgTro(LG_BEUTE.filter(t=>t.id!=='urdrache'));return da.length?lgTafel('Von echten Ungeheuern',da,0):Nar('Ein leeres Gestell aus frischem Holz. Hier ist Platz für Trophäen.')}

/* ---------- Nox ---------- */
const LG_NOX=[16,14];// sein Platz; die Hütte steht dahinter
TB_ART.nox={...TB_WOLF,c:['#16131f','#2b2738','#4a4460'],bauch:'#3a3450',bein:'#211d2c',pfote:'#39334a',ohr:'#14111c',maehne:'#565070',auge:'#ffc030',rand:'#07050c'};
TI_ORT.rastplatz=[{art:'nox',x:LG_NOX[0]-1,y:LG_NOX[1]+1,r:5,treu:1,wenn:()=>has('wolf')},{art:'katzegrau',x:9,y:12,r:3,wenn:()=>lgS().st>=3}];
const lgNox=()=>TI.map==='rastplatz'?TI.l.find(a=>a.art==='nox'):null;
const lgPlatz=()=>[LG_NOX[0]*16+8,LG_NOX[1]*16+11];
// Nachts und wenn nichts los ist, liegt er auf seinem Platz
{const alt=tiRuhe;tiRuhe=function(a){
  if(a.art!=='nox')return alt(a);const[x,y]=lgPlatz(),da=Math.hypot(a.x-x,a.y-y)<9,n=nightA()>.35;
  if(da&&Math.random()<(n?.92:.7))return tiTu(a,n||Math.random()<.4?'schlaf':'lieg',rnd(6000,12000));
  if(!da&&Math.random()<(n?.9:.4))return tiTu(a,'geh',12000,[x,y]);return alt(a)}}
// Sein Platz ist für ihn frei, für alle anderen belegt
{const alt=tiFrei;tiFrei=function(a,x,y){if(a.art==='nox'){const[X,Y]=lgPlatz();if(Math.abs(x-X)<15&&Math.abs(y-Y)<11)return true}return alt(a,x,y)}}
const LG_ST={t0:0,ms:0,von:null,zu:null,bei:0};
async function lgStock(){
  const a=lgNox(),L=lgS();if(!a)return;
  // Ziel: die weiteste freie Stelle in einer von acht Richtungen, zufällig aus den besten drei
  const W_=[];for(let i=0;i<8;i++){const w=i*Math.PI/4;let d=0;for(let s=8;s<=88;s+=8){if(!tiFrei(a,a.x+Math.cos(w)*s,a.y+Math.sin(w)*s))break;d=s}if(d>20)W_.push([d,a.x+Math.cos(w)*d,a.y+Math.sin(w)*d])}
  if(!W_.length)return;W_.sort((p,q)=>q[0]-p[0]);const z=pick(W_.slice(0,3)),heim=[a.x,a.y];
  LG_ST.von=[P.px+8,P.py+4];LG_ST.zu=[z[1],z[2]];LG_ST.t0=now;LG_ST.ms=520;LG_ST.bei=0;sfx('blip');
  const lauf=async(x,y)=>{tiTu(a,'husch',4000,[x,y]);const t=performance.now();while(performance.now()-t<3000&&Math.hypot(a.x-x,a.y-y)>5)await sleep(40)};
  try{await sleep(260);tiStimme('wuff',.8);await lauf(z[1],z[2]);
    const fund=(L.fund||0)<L.st;LG_ST.bei=fund?0:1;LG_ST.von=null;await lauf(...heim);LG_ST.bei=0;tiTu(a,'sitz',2500);tiHerz(a);
    if(fund){L.fund=L.st;await lgSpiel('fund');const[k,n]=[['trank',3],['aether',2],['feder',1],['feder',2]][L.st-1];S.items[k]=(S.items[k]||0)+n;sfx('ok');await Nar(`Gefunden: ${IT[k].n} ×${n}`);save()}
    else{const l=pick(LG.stock);await say(l[0],l[1])}
  }finally{LG_ST.von=null;LG_ST.bei=0}
}
// Nox läuft im Lager frei herum. Spricht er, soll kein zweiter Nox neben Kael auftauchen
{const alt=auWer;auWer=function(name){return S&&S.map==='rastplatz'&&name===BASE.wolf.n?null:alt(name)}}
async function lgNoxPlatz(){
  const L=lgS(),a=lgNox(),f=S.flags;if(!has('wolf'))return lgSpiel('noxWeg');
  if(L.noxT!==L.st+(f.noxWerwolf?10:0)){L.noxT=L.st+(f.noxWerwolf?10:0);await lgSpiel(f.noxWerwolf&&L.st>=3?'noxWolf':'nox'+Math.min(3,L.st))}
  if(!a)return;
  // Er kommt angelaufen, wenn jemand an seinem Platz steht
  const k=[P.px+8,P.py+14];if(Math.hypot(a.x-k[0],a.y-k[1])>34){tiTu(a,'husch',2500,lgPlatz());const t=performance.now();while(performance.now()-t<1800&&Math.hypot(a.x-lgPlatz()[0],a.y-lgPlatz()[1])>6)await sleep(40)}
  tiTu(a,'sitz',60000);
  while(true){const r=await ask('Nox sieht Kael erwartungsvoll an.',['Kraulen','Stöckchen werfen','Weitergehen']);
    if(r===0){tiStimme('wuff',.5);tiTu(a,'kraul',2200);tiHerz(a);const l=pick(LG.kraul);await say(l[0],l[1]);tiTu(a,'sitz',60000)}else if(r===1){await lgStock();tiTu(a,'sitz',60000)}else break}
  tiTu(a,'sitz',1500)}
// Der Stock: erst in der Luft, dann im Maul
OS_LEBEN.rastplatz=(ox,oy)=>{
  OS_TIER.falter(ox,oy,[[5,4,'#ffffff'],[22,8,'#f4d84c'],[10,15,'#9ad0ff'],[18,3,'#f0a0c0']]);OS_TIER.funken(ox,oy,[[3,8],[8,3],[18,4],[23,13],[6,16],[19,16],[11,14]]);
  const stab=(x,y,w)=>{g.save();g.translate(Math.round(x-ox),Math.round(y-oy));g.rotate(w);g.fillStyle=LG_K;g.fillRect(-6,-2,12,4);g.fillStyle='#a8743a';g.fillRect(-5,-1,10,2);g.restore()};
  if(LG_ST.von){const k=Math.min(1,(now-LG_ST.t0)/LG_ST.ms),[x,y]=LG_ST.von,[u,v]=LG_ST.zu;stab(x+(u-x)*k,y+(v-y)*k-Math.sin(k*Math.PI)*26,k<1?k*14:.3)}
  const a=LG_ST.bei&&lgNox();if(a)stab(a.x+(a.o.a==='s'?(a.o.f?-13:13):0),a.y-(a.o.a==='h'?16:11),0)};

/* ---------- Was im Lager steht ---------- */
function lgEnts(){
  const L=lgS(),a=[],o=S.seal?0:1;
  // Breite Dinge: ein Bild, die übrigen Felder sind unsichtbar belegt
  const e=(id,prop,x,y,b,h,talk,m={})=>{for(let j=0;j<h;j++)for(let i=0;i<b;i++)if(i||j)a.push({id:id+'_'+i+j,x:x+i,y:y-j,spot:1,talk});a.push({id,x,y,prop,talk,...m})};
  a.push({id:'feuer',x:12,y:9,fire:1,talk:campfire});
  LG_KRAM.forEach(([p,x,y,st,b,v,t],i)=>{if(L.st>=st)e('lgk'+i,p,x,y,b,1,()=>Nar(t[0]),{v})});
  LG_FOLGE.forEach((id,v)=>{const z=LG_ZELT[id];if(id==='kael')return e('lgz_kael','lgzelt',z.x,z.y,2,2,()=>lgSpiel(S.seal?'zeltS':'zeltO'),{v:20+lgBund()});
    if(!L.da[id])return;const da=has(id);e('lgz_'+id,'lgzelt',z.x,z.y,2,2,()=>Nar((da?z.da:z.leer)[0]),{v});
    if(da)a.push({id:'lgp_'+id,x:z.p?z.p[0]:z.x+(z.x<12?2:-1),y:z.p?z.p[1]:z.y+1,lk:lookOf(S.party.find(m=>m.id===id)),talk:()=>lgReden(id)})});
  const s=lgTro(LG_SCHATTEN),b=lgTro(LG_BEUTE),key=l=>l.map(t=>t.id).join()+o;
  if(L.ab&&s.length)e('lgtuch','lgtuch',8,3,3,1,lgGestell,{liste:s,wer:key(s)});else e('lgtro1','lggestell',8,3,3,1,lgGestell,{liste:s,an:o,wer:key(s)});
  e('lgtro2','lggestell',15,3,3,1,lgBeute,{liste:b,an:0,wer:key(b)});
  if(S.kills&&S.kills.urdrache)e('lgvharn','lgschaedel',19,3,2,1,()=>lgSpiel('vharn'));
  a.push({id:'lgnox',x:LG_NOX[0],y:LG_NOX[1],prop:'lgdecke',flach:1,v:L.st,talk:lgNoxPlatz});
  if(L.st>=3)e('lghuette','lghuette',LG_NOX[0]-1,LG_NOX[1]-1,2,1,lgNoxPlatz,{v:L.st});
  return a}
{const alt=ents;ents=function(){const a=alt();if(S&&S.map==='rastplatz'&&!S.tt&&!S.rb)a.push(...lgEnts());return a}}

/* ---------- Hin und zurück ---------- */
const lgListe=()=>{// was ist neu seit dem letzten Besuch?
  const L=lgS(),n=L.neu||{},da=[],w=isEN()?1:0,neu={st:L.st,z:Object.keys(L.da),t:Object.keys(L.tro).length};
  if(L.neu){const z=neu.z.filter(i=>!n.z.includes(i)).map(i=>tr(BASE[i].n));
    if(z.length){const l=z.length>1?z.slice(0,-1).join(', ')+(w?' and ':' und ')+z.at(-1):z[0];da.push(w?(z.length>1?`tents for ${l}`:`a tent for ${l}`):(z.length>1?`Zelte für ${l}`:`ein Zelt für ${l}`))}
    if(L.st>n.st){da.push(LG_NEU[L.st][w]);if(has('wolf'))da.push(LG_NOXNEU[L.st][w])}
    const t=neu.t-n.t;if(t>0&&!L.ab)da.push(w?(t>1?`${t} new trophies`:'a new trophy'):(t>1?`${t} neue Trophäen`:'eine neue Trophäe'))}
  L.neu=neu;return da};
async function lgHin(){
  if(NO_TRAVEL[S.map]){await info(`<h3>${esc(tr('Unser Lager'))}</h3><p>${esc(NO_TRAVEL[S.map])}</p>`);return false}
  if(typeof slAn==='function'&&slAn())return travelMenu();
  sfx('ok');await go('rastplatz',12,15);return true}
{const alt=go;go=async function(map,x,y){
  if(S&&map==='rastplatz'&&S.map!=='rastplatz')lgS().von={map:S.map,x:S.x,y:S.y};
  lgSync();const r=await alt(map,x,y);
  if(S&&S.map==='rastplatz'&&mode==='walk'){S.dir=0;const L=lgS();
    if(!L.neu){lgListe();await lgSpiel(S.seal?'erst':'erstOhne')}
    else{const n=lgListe();if(n.length)await Nar(isEN()?`Something has changed at the camp: ${n.join(', ')}.`:`Im Lager hat sich etwas getan: ${n.join(', ')}.`)}save()}
  return r}}

/* ---------- Musik: ruhig, im Dreiertakt ---------- */
{const alt=mkTracks;mkTracks=function(){
  const T_=alt(),c=chs('G:6 D:6 Em:6 C:6 G:6 C:6 D:6 D:6 Em:6 Bm:6 C:6 G:6 Am:6 C:6 D:6 G:6');
  const m='B4:3 D5:3 A4:4 .:2 G4:3 B4:3 E4:4 .:2 D4:2 G4:2 B4:2 C5:3 B4:3 A4:6 .:6 B4:3 E5:3 D5:4 B4:2 C5:3 E5:3 D5:4 .:2 C5:2 B4:2 A4:2 G4:3 E4:3 F#4:3 A4:3 G4:4 .:2';
  T_.rastplatz={bpm:104,loop:1,v:[V('lead',{w:'triangle',vol:.085,fx:1,vib:1},sq(m)),V('pad',{vol:.012,cut:600,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.12},bassV(c,'0:6')),V('arp',{w:'triangle',vol:.045,fx:1},arpV(c,'0 1 2 1 2 1',4))]};
  return T_}}
