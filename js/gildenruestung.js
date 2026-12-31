// Sunseal · Rüstungen der Essegilde: elf persönliche Stücke in drei Stufen, dazu die Gluttracht der Gilde
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach waechter.js, vor gilden.js und monsterbuch.js).
/* Jede Figur hat genau ein Stück: rs_<Figur>. Die Stufe steht in S.flags.rs_<Figur>:
     1 Grundform (ab Geselle), 2 vollendet mit Erinnerungsstück und Wirkung (ab Altgeselle), 3 mit Namen (Meister, stärkere Wirkung)
   Im Neuen Spiel+ kommt das Stück mit, die Stufe fängt wieder bei 1 an.
   Die Gluttracht gibt es in drei Schnitten (gt_*). Ihre Wirkung beginnt mit dem Rang Altgeselle.
   Ränge und Gildenhof stehen in gilden.js (geRang, geMeister). Zustand im Kampf: B.gx. */

/* ---------- Stufen und Werte ---------- */
const RS_IDS=['kael','lyra','brann','cassian','sigrun','ivette','morla','tarek','serana','wolf','hasel','levin'];
let RS_VOR={};// Vorschau an der Esse: so sieht das Stück auf der nächsten Stufe aus
const rsSt=id=>RS_VOR[id]||(S&&S.flags&&S.flags['rs_'+id])||1;
const rsHat=id=>!!S&&((S.gear['rs_'+id]||0)>0||S.party.some(m=>m.eq&&m.eq.a==='rs_'+id));
const rsPlatz=id=>{const c=S?S.chap:2;return rsSt(id)>1?(c>=4?3:2):c>=3?1:0};
// w: Werte für [Kapitel 2 Grundform, ab Kapitel 3 Grundform, vollendet, vollendet ab Kapitel 4]
const RS={
 kael:{n:'Letztes Glied',en:'Last Link',w:{def:[10,12,14,17],mag:[1,2,2,3]},m:[{knochen:3,holz:2},{schuppe:3,splitter:2}],
  v:{t:'platte',k:'rsglied',c:'#8e97aa',trim:'#5c6478',cape:'#2b3f86'},v2:{c:'#c2cad8',trim:'#e0a92c',glow:'#ffd860'},
  fx:['übersteht einmal je Kampf einen tödlichen Treffer','survives one deadly blow per battle'],fx3:['übersteht einmal je Kampf einen tödlichen Treffer und heilt danach ein Viertel der LP','survives one deadly blow per battle, then recovers a quarter of HP'],
  stk:['Das Kettenglied aus dem Kerker','The chain link from the dungeon'],wenn:()=>S.memo.includes('kette')},
 lyra:{n:'Moorlichtkleid',en:'Moorlight Gown',w:{def:[6,7,9,11],mag:[5,6,7,8]},m:[{seide:3,gel:2},{seide:3,hfeder:3}],
  v:{t:'robe',k:'rsmoor',c:'#c4d2c4',trim:'#5a7a5a',sash:'#7a9a7a'},v2:{c:'#e4f2e4',trim:'#4a9a7a',sash:'#8ad8b0',glow:'#a8ffd0'},
  fx:['ihre Heilung wirkt zwei Runden nach','her healing lingers for two rounds'],fx3:['ihre Heilung wirkt drei Runden nach','her healing lingers for three rounds'],
  stk:['Ein Faden aus dem blauen Band um ihren Zettel','A thread from the blue ribbon around her note']},
 brann:{n:'Miras Wacht',en:'Mira’s Watch',w:{def:[11,13,15,18],atk:[0,1,1,2]},m:[{panzer:3,knochen:2},{schuppe:2,panzer:3}],
  v:{t:'leder',k:'rsmira',c:'#6a5240',trim:'#8a6a44'},v2:{c:'#7a4a34',trim:'#d8a860',glow:'#ffc070'},
  fx:['fängt Treffer für Gefährten ab, die fast am Boden sind','takes hits for companions who are nearly down'],fx3:['fängt Treffer für Gefährten ab, die fast am Boden sind, und hält dabei mehr aus','takes hits for companions who are nearly down, and shrugs off more of them'],
  stk:['Das Holzamulett seiner Schwester','His sister’s wooden amulet']},
 cassian:{n:'Löwenschwur',en:'Lion’s Oath',w:{def:[11,12,14,17],mag:[1,1,2,2]},m:[{knochen:2,panzer:2},{schuppe:3,hfeder:2}],
  v:{t:'kette',k:'rsloewe',c:'#9aa2b0',tab:'#5a2a34',trim:'#8a7a5a'},v2:{c:'#c0c8d6',tab:'#a8202f',trim:'#e0a92c',glow:'#ffd050'},
  fx:['der erste Angriff auf die Gruppe trifft nur halb so stark','the first attack on the party hits only half as hard'],fx3:['die ersten zwei Angriffe auf die Gruppe treffen nur halb so stark','the first two attacks on the party hit only half as hard'],
  stk:['Die Schnalle seiner ersten Ordensrüstung','The buckle from his first Order armor']},
 sigrun:{n:'Die Letzte der Einheit',en:'Last of the Company',w:{def:[9,11,13,15],spd:[1,2,2,3]},m:[{hfeder:3,knochen:2},{schuppe:2,hfeder:3}],
  v:{t:'schuppe',k:'rsbanner',c:'#6a7a8a',trim:'#5a6470'},v2:{c:'#8aa0b8',trim:'#c8d0dc',tab:'#8a2a3a',glow:'#ff8a7a'},
  fx:['wird stärker, wenn ein Gefährte fällt','grows stronger when a companion falls'],fx3:['wird viel stärker, wenn ein Gefährte fällt','grows much stronger when a companion falls'],
  stk:['Ein Fetzen vom Banner ihrer Einheit','A scrap of her company’s banner']},
 ivette:{n:'Blauglasrobe',en:'Blue Glass Robe',w:{def:[6,7,8,10],mag:[5,6,8,9]},m:[{seide:3,knochen:1},{splitter:3,seide:3}],
  v:{t:'robe',k:'rsglas',c:'#8a9ac4',trim:'#5a6a9a',sash:'#4a5a8a'},v2:{c:'#a8c0f4',trim:'#3a6ad8',sash:'#2a4ab8',glow:'#7ac8ff'},
  fx:['Schlaf und Blindheit wirken nicht','immune to sleep and blindness'],fx3:['Schlaf, Blindheit und Gift wirken nicht','immune to sleep, blindness and poison'],
  stk:['Eine Scherbe der blauen Gläser aus dem Archiv','A shard of the blue glasses from the archive']},
 morla:{n:'Hebammenrobe',en:'Midwife’s Robe',w:{def:[5,6,7,9],mag:[6,7,9,10]},m:[{holz:3,gel:2},{holz:4,seide:3}],
  v:{t:'robe',k:'rshebamme',c:'#5a4a5a',trim:'#8a8068',sash:'#a89a80'},v2:{c:'#6a4a6a',trim:'#e8dcc0',sash:'#f4ecd8',glow:'#b8ff9a'},
  fx:['Tränke, die sie benutzt, heilen um die Hälfte mehr','potions she uses heal half as much again'],fx3:['Tränke, die sie benutzt, heilen doppelt so viel','potions she uses heal twice as much'],
  stk:['Die Schürze ihrer Mutter','Her mother’s apron']},
 tarek:{n:'Siegelbrecher',en:'Sealbreaker',w:{def:[11,12,14,17],atk:[0,1,1,2]},m:[{knochen:3,panzer:2},{schuppe:3,splitter:2}],
  v:{t:'platte',k:'rsbruch',c:'#6a6e7c',trim:'#8a7a5a'},v2:{c:'#7e8496',trim:'#e0a92c',glow:'#ff9a5a'},
  fx:['schwächt den stärksten Gegner zu Beginn für zwei Runden','weakens the strongest enemy for two rounds at the start'],fx3:['schwächt den stärksten Gegner zu Beginn für drei Runden','weakens the strongest enemy for three rounds at the start'],
  stk:['Ein Splitter seines zerbrochenen Siegels','A splinter of his broken seal']},
 serana:{n:'Elf Türen',en:'Eleven Doors',w:{def:[8,9,12,14],spd:[2,2,3,4]},m:[{seide:2,hfeder:3},{hfeder:4,seide:3}],
  v:{t:'leder',k:'rstueren',c:'#4a3a44',trim:'#7a6a5a'},v2:{c:'#5a2a3a',trim:'#d8dce8',glow:'#ffd0a0'},
  fx:['weicht dem ersten Angriff in jedem Kampf aus','dodges the first attack in every battle'],fx3:['weicht den ersten zwei Angriffen in jedem Kampf aus','dodges the first two attacks in every battle'],
  stk:['Das Silberstück aus Eschgrund','The silver piece from Eschgrund']},
 wolf:{n:'Asches Harnisch',en:'Asche’s Harness',w:{def:[9,11,13,16],atk:[0,1,1,2]},m:[{knochen:3,hfeder:2},{knochen:4,schuppe:2}],
  v:{t:'wolf',k:'rsasche',c:'#5a5664',trim:'#8a8698'},v2:{c:'#3e3a52',trim:'#c8ccdc',glow:'#ffd890'},
  fx:['beißt härter zu, wenn Kael unter der Hälfte der LP ist','bites harder while Kael is below half HP'],fx3:['beißt viel härter zu, wenn Kael unter der Hälfte der LP ist','bites much harder while Kael is below half HP'],
  stk:['Ein Ring vom Halsband seiner Mutter Asche','A ring from the collar of his mother, Asche']},
 hasel:{n:'Erste Ernte',en:'First Harvest',w:{def:[5,6,8,10],mag:[5,7,8,9]},m:[{holz:3,seide:2},{holz:4,hfeder:2}],
  v:{t:'robe',k:'rsernte',c:'#7a6238',trim:'#a89a6a',sash:'#5a7a3a'},v2:{c:'#c89a3a',trim:'#f4e4b0',sash:'#4a8a3a',glow:'#fff0a0'},
  fx:['ihre Saatkörner platzen mit der Hälfte mehr Kraft','her seeds burst with half as much force again'],fx3:['ihre Saatkörner platzen mit doppelter Kraft','her seeds burst with twice the force'],
  stk:['Eine Haselnuss, die nie keimen wollte','A hazelnut that never would sprout']},
 levin:{n:'Letztes Gesellenstück',en:'Last Journeyman’s Piece',w:{def:[7,8,10,12],mag:[5,7,8,9]},m:[{seide:3,panzer:2},{schuppe:3,seide:3}],
  v:{t:'robe',k:'rsguss',c:'#3a3e54',trim:'#8a7a6a',sash:'#6a3a2a'},v2:{c:'#2a3058',trim:'#f0b05a',sash:'#8a3a5a',glow:'#ffd890'},
  fx:['„Arsenal der Sechs“ trifft, als hätte er ein Element mehr geladen','“Arsenal of Six” hits as if one more element were charged'],fx3:['„Arsenal der Sechs“ trifft, als hätte er zwei Elemente mehr geladen','“Arsenal of Six” hits as if two more elements were charged'],
  stk:['Der Schlagstempel aus seiner Lehrzeit','The maker’s stamp from his apprenticeship']}
};
const RS_PREIS=[0,250,500,0],RS_BUND=2;
for(const id of RS_IDS){const z=RS[id],e={n:z.n,s:'a',who:[id]};
  // Aussehen je Stufe: feste Objekte, damit die gespeicherten Bilder greifen
  const bild=[null,z.v,{...z.v,...z.v2,st:2},{...z.v,...z.v2,st:3}];
  for(const k in z.w)Object.defineProperty(e,k,{get:()=>z.w[k][rsPlatz(id)],enumerable:true});
  Object.defineProperty(e,'v',{get:()=>bild[rsSt(id)],enumerable:true});
  Object.defineProperty(e,'gfx',{get:()=>rsSt(id)>2?z.fx3[0]:rsSt(id)>1?z.fx[0]:'',enumerable:true});
  EQ['rs_'+id]=e;RZ_NO.add('rs_'+id);
  Object.assign(I18N_D,{[z.n]:z.en,[z.fx[0]]:z.fx[1],[z.fx3[0]]:z.fx3[1],[z.stk[0]]:z.stk[1]})}

/* ---------- Gluttracht: die Tracht der Essegilde ---------- */
const GT={},GT_WIRKT={};
const gtPlatz=()=>S?Math.max(0,Math.min(2,S.chap-2)):0,GT_PREIS=()=>[260,440,680][gtPlatz()];
// Tracht einer Gilde anmelden: drei Schnitte, die Wirkung beginnt mit dem Rang Altgeselle, der Goldsaum mit dem Meister
function gtNeu(g,L,fx,fxEn){
  GT_WIRKT[g]=fx;I18N_D[fx]=fxEn;
  for(const id in L){const z=GT[id]={...L[id],g},e={n:z.n,s:'a',who:z.who},gold={...z.v,trim:'#f0b840',st:3};
    for(const k in z.w)Object.defineProperty(e,k,{get:()=>z.w[k][gtPlatz()],enumerable:true});
    Object.defineProperty(e,'v',{get:()=>S&&geMeister()===g?gold:z.v,enumerable:true});
    Object.defineProperty(e,'gfx',{get:()=>S&&geRang(g)>=4?fx:'',enumerable:true});
    EQ[id]=e;RZ_NO.add(id);I18N_D[z.n]=z.en}}
const GT_FX='halbiert Feuerschaden, und wer zuschlägt, verbrennt sich';
gtNeu('esse',{
 gt_ruestung:{n:'Glutrüstung',en:'Ember Armor',who:['kael','brann','cassian','sigrun','tarek'],w:{def:[10,13,16]},v:{t:'platte',k:'glut',c:'#38343c',trim:'#6a5a50',glow:'#ff7a2a'}},
 gt_gewand:{n:'Glutgewand',en:'Ember Garb',who:['lyra','ivette','morla','serana'],w:{def:[6,8,10],mag:[4,6,8]},v:{t:'robe',k:'glut',c:'#3e3236',trim:'#7a5040',sash:'#8a3a1a',glow:'#ff7a2a'}},
 gt_harnisch:{n:'Glutharnisch',en:'Ember Harness',who:['wolf'],w:{def:[9,12,15],atk:[0,1,1]},v:{t:'wolf',k:'glut',c:'#38343c',trim:'#7a5a48',glow:'#ff7a2a'}}
},GT_FX,'halves fire damage, and attackers burn themselves');
// Belohnung für das Meisterstück
EQ.ansgarhammer={n:'Ansgars Hammer',s:'r',who:['kael','lyra','brann','sigrun','ivette','morla','cassian','wolf','serana','tarek'],atk:8,def:8};RZ_NO.add('ansgarhammer');I18N_D['Ansgars Hammer']='Ansgar’s Hammer';

/* ---------- Schmuck der Rüstungen: Schulter, Brust, Karte, Porträt (wie SM_RUEST in schmiede.js) ----------
   st 2 trägt das Erinnerungsstück sichtbar, st 3 dazu einen Goldrand */
const rsG=(a,r)=>a.st>2?smGold:r||smR(a.trim||'#8a8a98');
const rsPSchulter=(M,a,c,rx=11,ry=7)=>smSeiten((X,h)=>{M.k(X(21),56,rx,ry,smR(c),{rand:1,h:h+.04});M.s([[X(11),59.6,.9],[X(21),62,1],[X(31),58,.8]],rsG(a),{rand:1,h})});
// Kettenring: x,y Mitte, r Radius
const rsRing=(M,x,y,r,c,offen)=>{for(let i=0;i<12;i++){if(offen&&i>9)continue;const t=i*Math.PI/6;M.k(x+Math.cos(t)*r,y+Math.sin(t)*r*.82,r*.3+.35,r*.3+.35,c,{h:.62})}};
const RS_ZIER={
 // Kael: Kette quer über der Brust, das letzte Glied ist offen
 rsglied:{b(M,a){const c=a.st?smGold:smStahl;for(const[x,y]of[[9,14.6],[11,16.6],[13,18.6]])M.k(x,y,1.3,1.1,smStahl,{rand:1,h:.66});rsRing(M,14.4,21.4,2.3,c,1);if(a.glow)M.p(14,21,a.glow,2,2);M.ln(9,25,17,25,rsG(a)[4])},
  s(M,a){M.k(13,15.6,4.2,3.2,smR(a.c),{rand:1,h:.66});M.s([[9.6,18,.7],[13.4,18.8,.8],[17,17.8,.6]],rsG(a),{rand:1});rsRing(M,13,14.8,1.8,a.st?smGold:smStahl,1)},
  v(A,a,r){for(const x of[1,11])A(x,11,4,2,a.c,1);if(!r){A(5,12,2,1,'#d8dce8');A(7,13,2,1,'#d8dce8');A(9,14,2,2,a.st?'#ffd860':'#aab0c0')}},q(A,a){A(6,10,4,2,a.c,1);A(7,13,2,2,a.st?'#ffd860':'#aab0c0')},
  p(M,a){rsPSchulter(M,a,a.c);for(const[x,y]of[[18,49],[22,53],[27,56],[37,56],[42,53],[46,49]])M.k(x,y,2.6,2,smStahl,{rand:1,h:.62});rsRing(M,32,56,4.4,a.st?smGold:smStahl,1);if(a.glow)M.p(31,55,a.glow,3,3)}},
 // Lyra: Wollgras und Irrlichter am Saum
 rsmoor:{b(M,a){for(const[x,y]of[[7,29],[10,27.6],[13.6,28.6],[17,27]]){M.s([[x,31,.4],[x+.4,y,.4]],smR('#5a8a5a'),{h:.6});M.k(x+.4,y-1,1.2,1.1,smR('#ffffff','#6a8a7a'),{h:.64})}if(a.glow)for(const[x,y]of[[12,18],[15,23],[9,22]])M.p(x,y,a.glow,1,1);M.s([[9,20.6,.6],[13,21.4,.6],[16.6,20.4,.5]],rsG(a),{rand:1})},
  s(M,a){M.k(12.8,14.8,3.8,2.2,smR(a.c),{rand:1,h:.6});for(const[x,y]of[[10,12.6],[13,11.6],[16,12.8]])M.k(x,y,1.3,1.2,smR('#ffffff','#6a8a7a'),{rand:1,h:.64});if(a.glow){M.p(18,9,a.glow,2,2);M.p(8,10,a.glow)}},
  v(A,a){for(const x of[2,12])A(x,12,2,1,'#ffffff');for(const x of[4,7,10])A(x,21,1,2,'#ffffff');if(a.glow)A(6,19,1,1,a.glow)},q(A,a){A(6,11,3,1,'#ffffff');A(6,21,1,2,'#ffffff');A(9,21,1,2,'#ffffff')},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),56,10.6,5.6,smR(a.c),{rand:1,h});for(const[d,y]of[[13,52],[19,50],[25,52]]){M.s([[X(d-1),58,.7],[X(d),y,.6]],smR('#5a8a5a'),{h});M.k(X(d),y-1,2.4,2.2,smR('#ffffff','#6a8a7a'),{rand:1,h})}if(a.glow)M.p(X(29),46,a.glow,2,2)});smBrosche(M,a.glow||a.trim,rsG(a))}},
 // Brann: Holzamulett an einem Riemen, breite Schulterplatten aus Panzer
 rsmira:{b(M,a){M.s([[9,14.6,.7],[12,18,.7],[16,14.6,.7]],smR('#3a2418'),{rand:1});if(a.st){M.k(12.2,20.4,2.2,2.5,smR('#c89a5a','#4a2a14','#ffe8b8'),{rand:1,h:.66});M.p(12,19,'#6a3a1a',1,3);M.p(11,20,'#6a3a1a',3,1)}else M.k(12.2,19.4,1.3,1.3,smStahl,{rand:1,h:.62});M.ln(8,25,17,25,rsG(a)[4])},
  s(M,a){M.k(13,15.4,4.8,3.6,smR('#8a8c98'),{rand:1,h:.66});M.s([[9,18,.8],[13.4,19.2,.9],[17.6,17.8,.7]],rsG(a),{rand:1});for(const[x,y]of[[11,15],[13,14],[15,15]])M.p(x,y,'#f0f4ff')},
  v(A,a,r){for(const x of[0,12]){A(x,11,4,3,'#8a8c98',1)}if(!r&&a.st){A(7,14,2,2,'#c89a5a',1)}},q(A,a){A(6,10,5,3,'#8a8c98',1);if(a.st)A(4,14,1,2,'#c89a5a')},
  p(M,a){rsPSchulter(M,a,'#8a8c98',11.6,7.4);M.s([[22,49,1],[32,55,1],[42,49,1]],smR('#3a2418'),{rand:1});if(a.st){M.k(32,56,3.8,4.2,smR('#c89a5a','#4a2a14','#ffe8b8'),{rand:1,h:.66});M.p(31,53,'#6a3a1a',2,6);M.p(29,55,'#6a3a1a',6,2)}}},
 // Cassian: Löwenkopf, Sonnenschnalle am Gürtel
 rsloewe:{b(M,a){M.s([[9,14.8,.7],[13,14.8,.7]],rsG(a));if(a.st){const l=smR('#ffd050','#8a3a10','#fff8d0');for(let i=0;i<8;i++){const t=i*Math.PI/4;M.k(11.4+Math.cos(t)*2.3,18.6+Math.sin(t)*2.2,1,1,l,{h:.6})}M.k(11.4,18.6,1.6,1.6,smR('#fff0a0','#a06010'),{h:.66})}M.k(12.6,25,1.7,1.4,rsG(a),{rand:1,h:.66})},
  s(M,a){M.k(13,15.6,4.1,3.1,smR(a.c),{rand:1,h:.64});for(let i=0;i<7;i++){const t=i*Math.PI/3.5;M.k(12.8+Math.cos(t)*2.4,15+Math.sin(t)*2,1,1,smR(a.st?'#d0821c':'#6a625a','#3a1a10','#ffe8a0'),{h:.62})}M.k(12.8,15,1.6,1.4,rsG(a,smStahl),{rand:1,h:.66});M.p(12,15,'#2a1410');M.p(14,15,'#2a1410')},
  v(A,a,r){for(const x of[1,11])A(x,11,4,3,a.st?'#e0a92c':'#8a8a94',1);if(!r&&a.st){A(6,14,3,2,'#ffd050');A(7,13,1,4,'#ffd050')}},q(A,a){A(6,10,4,3,a.st?'#e0a92c':'#8a8a94',1)},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),56,11,7,smR(a.c),{rand:1,h:h+.04});for(let i=0;i<10;i++){const t=i*Math.PI/5;M.k(X(21)+Math.cos(t)*4.6,55.6+Math.sin(t)*4,1.8,1.8,smR(a.st?'#d0821c':'#6a625a','#3a1a10','#ffe8a0'),{h})}M.k(X(21),55.6,3.4,3,rsG(a,smStahl),{rand:1,h:.64});M.p(X(21)-2,55,'#2a1410');M.p(X(21)+1,55,'#2a1410')});smBrosche(M,a.glow||'#a8202f',rsG(a))}},
 // Sigrun: zerrissenes Bannertuch über der Schulter
 rsbanner:{h(M,a){if(!a.st)return;M.v([[14,14],[19,14],[23.6,20],[22,23],[24,28],[20.6,26],[19,30],[16.6,24]],smR('#8a2a3a','#2a0a14','#ffb0a0'),{rand:1,h:.54,tx:(x,y)=>Math.sin((x-y*.4)*1.3)*.12})},
  b(M,a){if(a.st){M.s([[8.8,22,1.3],[12.4,18.4,1.4],[16.4,14.8,1.2]],smR('#8a2a3a','#2a0a14','#ffb0a0'),{rand:1,h:.62});M.p(12,18,'#f0e0c0',2,1);M.p(12,17,'#f0e0c0',1,3)}else for(const x of[10,12,14])M.p(x,17,'#c8d0dc',1,2)},
  s(M,a){M.k(13,15.4,4,3,smR(a.c),{rand:1,h:.64,tx:HE_SCHUPPE});M.s([[9.6,17.8,.7],[13.4,18.6,.8],[17,17.6,.6]],rsG(a),{rand:1});if(a.st)M.s([[9.4,13,1.1],[13,12.6,1.5],[17,13.6,1.2]],smR('#8a2a3a','#2a0a14','#ffb0a0'),{rand:1,h:.62})},
  v(A,a,r){for(const x of[1,11])A(x,11,4,2,a.c,1);if(a.st){A(2,11,3,1,'#a83a4a');if(r)A(9,12,4,9,'#8a2a3a',1);else{A(5,13,2,1,'#a83a4a');A(7,14,2,1,'#a83a4a');A(9,15,2,1,'#a83a4a')}}},q(A,a){A(6,10,4,2,a.c,1);if(a.st)A(9,11,3,8,'#8a2a3a',1)},
  p(M,a){rsPSchulter(M,a,a.c);if(a.st){M.s([[17,49,2.4],[25,54,3],[33,58,2.8],[42,62,2]],smR('#8a2a3a','#2a0a14','#ffb0a0'),{rand:1,h:.62,tx:(x,y)=>Math.sin((x+y)*.7)*.1});M.p(27,54,'#f0e0c0',4,1);M.p(28,52,'#f0e0c0',1,5)}}},
 // Ivette: blaue Scherben wie ein Kirchenfenster
 rsglas:{b(M,a){for(const[x,y,q]of[[8,29,0],[11,27.6,1],[14.4,28.8,0],[17.4,27,1]])M.v([[x-1.4,y+2],[x,y-2.4],[x+1.6,y+1.6]],smR(q?'#3a6ad8':'#6ab8f4','#101a4a','#ffffff'),{rand:1,h:.68});if(a.st){M.v([[10,15],[13.6,15],[13,19],[11.4,20.6],[10,18.4]],smR('#3a8af0','#0a1a5a','#ffffff'),{rand:1,h:.74});M.p(11,16,'#ffffff')}else M.k(11.6,16.6,1.2,1.2,smStahl,{rand:1})},
  s(M,a){M.k(12.8,14.8,3.8,2.4,smR(a.c),{rand:1,h:.6});for(const[x,y,b]of[[10,13.6,9.4],[13,12.8,7.4],[16,13.6,9.6]])M.v([[x-1.2,y+1.4],[x+1.3,y+1.4],[x+.4,b+(a.st?0:2)]],smR(x===13?'#3a6ad8':'#6ab8f4','#101a4a','#ffffff'),{rand:1,h:.72});M.s([[9.6,17,.6],[16.6,17,.6]],rsG(a),{rand:1})},
  v(A,a,r){for(const[x,c]of[[1,'#6ab8f4'],[3,'#3a6ad8'],[11,'#3a6ad8'],[13,'#6ab8f4']])A(x,11,2,1,c);for(const[x,c]of[[4,'#3a6ad8'],[7,'#6ab8f4'],[10,'#3a6ad8']])A(x,21,2,2,c);if(!r&&a.st)A(7,13,2,3,'#3a8af0',1)},q(A){A(6,10,2,1,'#6ab8f4');A(8,10,2,1,'#3a6ad8');A(6,21,2,2,'#3a6ad8');A(9,21,2,2,'#6ab8f4')},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),57,10.6,5.6,smR(a.c),{rand:1,h});for(const[d,y,q]of[[12,45,0],[17,42,1],[22,41,0],[27,44,1]])M.v([[X(d-2.4),54],[X(d+2.4),54],[X(d+.6),y+(a.st?0:4)]],smR(q?'#3a6ad8':'#6ab8f4','#101a4a','#ffffff'),{rand:1,h:h+.08})});smBrosche(M,'#3a8af0',rsG(a,smStahl))}},
 // Morla: weiße Schürze mit Kräuterbund
 rshebamme:{b(M,a){const w=smR(a.st?'#f4ecd8':'#b8ac94','#5a4a5a','#ffffff');M.v([[9.4,20],[15.6,20],[17,30.6],[8,30.6]],w,{rand:1,h:.62});M.s([[8.6,20,.8],[16.4,20,.8]],w,{rand:1});if(a.st){for(const[x,y,c]of[[11,23,'#6aa84a'],[13,22.6,'#8aca5a'],[14.6,23.4,'#6aa84a']])M.s([[12.8,26,.5],[x,y,.7]],smR(c),{h:.64});M.p(11,22,'#ffb0d0');M.p(14,22,'#ffe07a')}},
  s(M,a){M.k(12.8,14.8,3.8,2.4,smR(a.c),{rand:1,h:.6});M.s([[10,12.6,.8],[12,15,.9],[13,18,.8]],smR(a.st?'#f4ecd8':'#b8ac94','#5a4a5a','#ffffff'),{rand:1,h:.62});M.s([[9.6,17,.5],[16.6,17,.5]],rsG(a),{rand:1})},
  v(A,a,r){if(!r){A(5,17,6,6,a.st?'#f4ecd8':'#b8ac94',1);if(a.st){A(7,18,2,1,'#6aa84a');A(8,17,1,1,'#ffb0d0')}}else A(5,17,6,1,a.st?'#f4ecd8':'#b8ac94')},q(A,a){A(4,17,3,6,a.st?'#f4ecd8':'#b8ac94',1)},
  p(M,a){const w=smR(a.st?'#f4ecd8':'#b8ac94','#5a4a5a','#ffffff');smSeiten((X,h)=>{M.k(X(21),57,10.6,5.6,smR(a.c),{rand:1,h});M.s([[X(9),47,1.6],[X(11),54,2],[X(10),62,2.2]],w,{rand:1,h:h+.04})});M.v([[24,57],[40,57],[42,64],[22,64]],w,{rand:1,h:.6});if(a.st){for(const x of[29,32,35])M.s([[32,60,.8],[x,54,1.2]],smR('#6aa84a'),{h:.62});M.p(29,52,'#ffb0d0',2,2);M.p(35,52,'#ffe07a',2,2)}}},
 // Tarek: zersprungene Sonnenscheibe, mit Gold wieder zusammengefügt
 rsbruch:{b(M,a){M.k(11.8,18.4,3.2,3.2,smR(a.st?'#c8901c':'#5a5e6a'),{rand:1,h:.62});const c=a.glow||'#1a1420';M.ln(11,15,12,18,c);M.ln(12,18,10,21,c);M.ln(12,18,15,19,c);if(a.st)M.p(12,18,'#ffffff');M.ln(9,25,17,25,rsG(a)[4])},
  s(M,a){M.v([[8.8,17.6],[9.6,13.4],[13,11.8],[17.4,13.2],[18.2,17],[14,19]],smR(a.c),{rand:1,h:.66});const c=a.glow||'#1a1420';M.ln(11,13,13,16,c);M.ln(13,16,16,14,c);M.ln(13,16,12,18,c);M.s([[9.6,18,.6],[14,19,.7],[17.4,17.4,.6]],rsG(a),{rand:1})},
  v(A,a,r){for(const x of[1,11]){A(x,11,4,2,a.c,1);if(a.glow)A(x+1,12,2,1,a.glow)}if(!r){A(6,13,4,3,a.st?'#c8901c':'#5a5e6a',1);A(7,14,1,1,a.glow||'#1a1420');A(8,15,1,1,a.glow||'#1a1420')}},q(A,a){A(6,10,4,2,a.c,1);A(5,13,1,3,a.st?'#c8901c':'#5a5e6a')},
  p(M,a){rsPSchulter(M,a,a.c);const c=a.glow||'#1a1420';smSeiten(X=>{M.ln(X(14),53,X(20),57,c);M.ln(X(20),57,X(27),53,c)});M.k(32,57,5.4,5,smR(a.st?'#c8901c':'#5a5e6a'),{rand:1,h:.62});M.ln(30,53,32,57,c);M.ln(32,57,29,61,c);M.ln(32,57,37,58,c)}},
 // Serana: elf kleine Türen aus Silber am Gürtel und Kragen
 rstueren:{b(M,a){const c=a.st?smR('#e4e8f4','#4a4a6a','#ffffff'):smR('#8a7a6a');for(const x of[8,10.4,12.8,15.2,17.4])M.k(x,24.6,1,1.3,c,{rand:1,h:.66});M.s([[9,15,.6],[12.6,18.6,.7],[16.4,21.6,.5]],smR('#2a1a22'),{rand:1});if(a.st){M.k(12.4,18.4,1.6,1.6,c,{rand:1,h:.66});M.p(12,18,'#5a4a6a')}},
  s(M,a){M.k(13,15,3.8,2.6,smR(a.c),{rand:1,h:.64});M.k(15.6,13.4,2,1.4,smR('#2a1a22'),{rand:1});const c=a.st?'#ffffff':'#a89a8a';for(const[x,y]of[[10,17],[12,18],[14,18],[16,17]])M.p(x,y,c);M.s([[9.6,13.4,.5],[12.6,12.6,.5]],rsG(a),{rand:1})},
  v(A,a,r){const c=a.st?'#e4e8f4':'#8a7a6a';for(const x of[4,6,8,10])A(x,17,1,2,c);A(2,11,3,1,c);A(11,11,3,1,c);if(!r&&a.st)A(7,13,2,2,'#e4e8f4',1)},q(A,a){const c=a.st?'#e4e8f4':'#8a7a6a';for(const x of[5,7,9])A(x,17,1,2,c);A(6,11,4,1,c)},
  p(M,a){const c=a.st?smR('#e4e8f4','#4a4a6a','#ffffff'):smR('#8a7a6a');smSeiten((X,h)=>{M.k(X(21),57,10.4,5.6,smR(a.c),{rand:1,h:h+.04});for(const d of[12,17,22,27])M.k(X(d),58-(d===12||d===27?1:0),1.5,2.2,c,{rand:1,h:h+.08})});M.k(32,56,3.2,3.2,c,{rand:1,h:.64});M.p(31,54,'#5a4a6a',2,4)}},
 // Hasel: Ähren am Saum und über der Brust, vollendet mit der Haselnuss als Brosche
 // Levin: erstarrte Tropfen aus geschmolzenem Stahl laufen über Schultern und Saum, darin sechs Farben
 rsguss:{b(M,a){const F=['#ff6a24','#4ab0f0','#a878ff','#4aa83a','#ffc83c','#6a34a8'];M.s([[9,14.6,.7],[12.6,17.4,.8],[16.8,14.8,.7]],smStahl,{rand:1,h:.66});for(let i=0;i<6;i++){const x=7.4+i*2.4,y=28.4-(i%2)*1.6;M.s([[x,31,.9],[x,y,.6]],smStahl,{rand:1,h:.62});if(a.st)M.k(x,y-.6,.9,.9,smR(F[i]),{rand:1,h:.66})}M.s([[9,21,.6],[13,21.8,.6],[16.6,20.8,.5]],rsG(a),{rand:1});if(a.glow)M.p(12,17,a.glow,2,1)},
  s(M,a){M.k(12.8,14.6,4.1,2.8,smStahl,{rand:1,h:.62});for(const[x,y]of[[10.4,17.4],[13,18.6],[15.8,17.2]])M.s([[x,y-1.6,1],[x,y,.6]],smStahl,{rand:1,h:.66});if(a.glow)M.p(12,13,a.glow,2,1)},
  v(A,a,r){for(const x of[1,12])A(x,11,3,2,'#aab2c8',1);for(let i=0;i<6;i++)A(2+i*2,21,1,2,'#aab2c8');if(!r)A(7,13,2,2,a.glow||a.trim)},q(A,a){A(6,10,4,2,'#aab2c8',1);for(let i=0;i<4;i++)A(5+i*2,21,1,2,'#aab2c8')},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),56,10.6,5.6,smStahl,{rand:1,h});for(const[d,y]of[[12,59],[18,61],[25,60]])M.s([[X(d),55,2],[X(d),y,1.1]],smStahl,{rand:1,h:h+.05})});smBrosche(M,a.glow||a.trim,rsG(a))}},
 rsernte:{b(M,a){const w=smR(a.st?'#f0c848':'#b8a060','#5a3a10','#fff8d0');for(const x of[8,11,14,17]){M.s([[x,31,.4],[x+.3,26,.5]],w,{h:.6});for(const y of[24.4,26.2,28])M.k(x+.3,y,1.1,.9,w,{rand:1,h:.64})}M.s([[9,21,.6],[13,21.8,.6],[16.6,20.8,.5]],rsG(a),{rand:1});if(a.st)M.k(12.6,17.4,1.5,1.7,smR('#c8783a','#4a2410','#ffe8b0'),{rand:1,h:.66})},
  s(M,a){M.k(12.8,14.8,3.8,2.3,smR(a.c),{rand:1,h:.6});const w=smR(a.st?'#f0c848':'#b8a060','#5a3a10','#fff8d0');for(const[x,y]of[[9.6,12.6],[12.6,11.6],[15.6,12.6]])M.k(x,y,1.1,1.5,w,{rand:1,h:.64});M.s([[9.6,17,.5],[16.6,17,.5]],rsG(a),{rand:1})},
  v(A,a,r){const c=a.st?'#f0c848':'#b8a060';for(const x of[4,7,10])A(x,20,1,3,c);if(!r)A(7,13,2,2,a.st?'#c8783a':c,1)},q(A,a){const c=a.st?'#f0c848':'#b8a060';for(const x of[6,9])A(x,20,1,3,c)},
  p(M,a){const w=smR(a.st?'#f0c848':'#b8a060','#5a3a10','#fff8d0');smSeiten((X,h)=>{M.k(X(21),57,10.6,5.6,smR(a.c),{rand:1,h});for(const[d,y]of[[13,53],[18,51],[23,52],[28,55]]){M.k(X(d),y,1.5,2.4,w,{rand:1,h:h+.08});M.k(X(d+1),y+3.4,1.4,2,w,{rand:1,h:h+.04})}});if(a.st){M.k(32,56,3.4,3.8,smR('#c8783a','#4a2410','#ffe8b0'),{rand:1,h:.64});M.p(30,53,'#fff0c8',2,2)}}},
 // Gluttracht: geschwärzter Stahl, glühende Nähte
 glut:{b(M,a){const g=a.glow;for(const[x,y,u,v]of[[9,15,11,18],[11,18,10,22],[14,15,15,19],[15,19,14,23]])M.ln(x,y,u,v,g);M.p(11,18,'#ffe08a');M.p(15,19,'#ffe08a');M.ln(8,25,17,25,a.st?smGold[4]:'#ffb060')},
  s(M,a){M.k(13,15.4,4.2,3.1,smR(a.c,'#0c080c','#a89088'),{rand:1,h:.64});M.s([[9.4,17.8,.6],[13.4,18.6,.7],[17,17.6,.5]],a.st?smGold:smR('#8a4a2a','#2a0c08','#ffc080'),{rand:1});M.ln(10,15,13,14,a.glow);M.ln(13,14,16,15,'#ffb060')},
  v(A,a,r){for(const x of[1,11]){A(x,11,4,2,a.c,1);A(x+1,12,2,1,a.glow)}A(4,16,8,1,a.st?'#f0b840':a.glow);if(!r)A(7,13,1,3,a.glow)},q(A,a){A(6,10,4,2,a.c,1);A(7,12,2,1,a.glow);A(5,16,6,1,a.st?'#f0b840':a.glow)},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),56,11,7,smR(a.c,'#0c080c','#a89088'),{rand:1,h:h+.04});M.s([[X(11),59.6,.8],[X(21),62,.9],[X(31),58,.7]],a.st?smGold:smR('#8a4a2a','#2a0c08','#ffc080'),{rand:1});M.ln(X(13),55,X(20),53,a.glow);M.ln(X(20),53,X(28),55,'#ffb060')});smBrosche(M,a.glow,a.st?smGold:smR('#6a5a54'))}}
};
for(const k in RS_ZIER){const z=RS_ZIER[k],e=ERUEST[k]||(ERUEST[k]={});for(const t of['h','b','s'])if(z[t])e[t]=(A,a)=>z[t](smAuf(A),a);if(z.p)e.p=(D,a)=>z.p(smAufP(D),a);if(z.v)e.v=z.v;if(z.q)e.q=z.q}
// Nox: Ringe vom Halsband auf dem Rückengeschirr, bei der Gluttracht glühende Nähte
SM_NOX.rsasche=(M,y,ar)=>{for(const[x,c]of[[10,0],[13.6,1],[17.2,0]]){M.k(x,15+y,1.7,1.5,smR(ar.c),{rand:1,h:.66});rsRing(M,x,13.4+y,1.4,c&&ar.st?smGold:smStahl)}if(ar.glow)M.p(13,13+y,ar.glow,2,1);M.ln(9,18+y,18,18+y,rsG(ar)[4])};
SM_NOX.glut=(M,y,ar)=>{for(const x of[10,13.6,17.2]){M.v([[x-1.5,15+y],[x+1.7,15+y],[x,10.4+y]],smR(ar.c,'#0c080c','#a89088'),{rand:1,h:.66});M.p(Math.round(x),14+y,ar.glow)}M.ln(9,17+y,18,17+y,ar.st?smGold[4]:ar.glow)};

/* ---------- Wirkungen im Kampf ---------- */
const rsAn=m=>!!m&&!m.wm&&!!m.eq&&m.eq.a==='rs_'+m.id&&m.hp>0?rsSt(m.id):0;
const rsHeld=id=>B&&B.pa.find(m=>m.id===id&&rsAn(m)>1);
const gtAn=(m,g='esse')=>!!m&&!m.wm&&!!m.eq&&!!GT[m.eq.a]&&GT[m.eq.a].g===g&&geRang(g)>=4;
const rsRuf=(m,t,c='#ffe0a0')=>{const[x,y]=pC(m);fx(x,y-30,t,c)};
// Aufruf in battle() (kampf.js), bevor die erste Runde beginnt
async function gKampfStart(){
  B.gx={cas:[],ser:0};const t=rsHeld('tarek');if(!t)return;
  const e=[...aliveEn()].sort((a,b)=>b.st.atk+b.st.mag-a.st.atk-a.st.mag)[0];if(!e)return;
  setBuf(e,'schwach',rsAn(t)>2?3:2);const[x,y]=eC(e);burst(x,y,22,['#ffd060','#ff9a5a','#ffffff'],{vmax:90});sfx('hit');updPanel();await bmsg(`Siegelbrecher: ${eName(e)} ist geschwächt.`,900)
}
fRegel('Siegelbrecher: {0} ist geschwächt.','Sealbreaker: {0} is weakened.');
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(!B||isEnemy||!t||t.wm||dmg<=0||o.poison||!B.gx)return alt(t,dmg,isEnemy,o);
  const X=B.gx;
  if(!o.treu&&!o.wacht){
    const n=t.id==='serana'?rsAn(t):0;
    if(n>1&&X.ser<n-1){X.ser++;rsRuf(t,'Elf Türen','#e4e8f4');return alt(t,0,isEnemy,o)}
    const b=t.id!=='brann'&&t.hp>0&&t.hp<(t.st?t.st.mhp:stats(t).mhp)*.3&&rsHeld('brann');
    if(b){rsRuf(b,'Miras Wacht');return hurt(b,Math.max(1,Math.round(dmg*(rsAn(b)>2?.6:.8))),0,{...o,wacht:1})}
  }
  const c=!o.treu&&!o.wacht&&rsHeld('cassian');
  if(c&&B.tid!=null){if(!X.cas.includes(B.tid)&&X.cas.length<rsAn(c)-1){X.cas.push(B.tid);rsRuf(c,'Löwenschwur','#ffd050')}if(X.cas.includes(B.tid))dmg=Math.max(1,Math.round(dmg*.5))}
  if(B.gFeuer&&gtAn(t))dmg=Math.max(1,Math.round(dmg*.5));
  const k=t.id==='kael'?rsAn(t):0;
  if(k>1&&!X.glied&&dmg>=t.hp&&!(t.buf&&t.buf.engel)){
    X.glied=1;if(t.hp<2)t.hp=2;alt(t,t.hp-1,isEnemy,o);if(!B)return;rsRuf(t,'Letztes Glied','#ffd860');
    if(k>2)setTimeout(()=>{if(!B||t.hp<=0)return;const mh=stats(t).mhp,v=Math.min(mh-t.hp,Math.round(mh*.25));t.hp+=v;const[x,y]=pC(t);fxHeal(x,y);healFx(t,v)},420*spdF());
    return}
  return alt(t,dmg,isEnemy,o)}}
// Sigrun und Nox schlagen härter zu
function rsKraft(u){
  if(!B||!u||u.d||u.wm)return 1;const n=rsAn(u);if(n<2)return 1;
  if(u.id==='sigrun')return 1+(n>2?.4:.25)*B.pa.filter(m=>m!==u&&m.hp<=0).length;
  if(u.id==='wolf'){const k=B.pa.find(m=>m.id==='kael');if(k&&k.hp<stats(k).mhp/2)return n>2?1.5:1.3}
  return 1}
{const alt=phys;phys=function(u,t,mult){const r=alt(u,t,mult),f=rsKraft(u);if(f!==1&&r.d>0)r.d=Math.round(r.d*f);return r}}
{const alt=addSt;addSt=function(t,k,n,isEnemy){
  if(B&&!isEnemy&&t&&t.id==='ivette'){const s=rsAn(t);if(s>1&&(k==='schlaf'||k==='blind'||s>2&&k==='gift')){const[x,y]=pC(t);fx(x,y-20,'Immun','#8ad0ff');return false}}
  return alt(t,k,n,isEnemy)}}
// Lyra: Heilung wirkt nach. Morla: Tränke heilen mehr
let RS_HEILT=0;
{const alt=healFx;healFx=function(m,v,mp){if(RS_HEILT&&!mp&&B&&m.hp>0&&!m.wm&&!((m.buf||{}).quell>=RS_HEILT))setBuf(m,'quell',RS_HEILT);return alt(m,v,mp)}}
{const alt=doCmd;doCmd=async function(u,c){
  const n=rsAn(u);
  if(n>1&&u.id==='lyra'&&c.type==='sk'){RS_HEILT=n;try{return await alt(u,c)}finally{RS_HEILT=0}}
  if(n>1&&u.id==='morla'&&c.type==='it'&&(c.k==='trank'||c.k==='aether')&&c.t&&c.t.hp>0&&S.items[c.k]>0){
    await alt(u,c);const t=c.t,s=stats(t);if(!B||t.hp<=0||t.wm)return;
    const mp=c.k==='aether',v=Math.min(Math.round((mp?25:60)*(n>2?1:.5)),mp?s.mmp-t.mp:s.mhp-t.hp);if(v<=0)return;
    if(mp)t.mp+=v;else t.hp+=v;const[x,y]=pC(t);fxHeal(x,y,'#b8ff9a');healFx(t,v,mp);await sleep(350);return}
  return alt(u,c)}}
// Gluttracht: Feuer erkennen, Angreifer verbrennen sich
{const alt=fMach;fMach=async function(e,f,t){const an=f&&(f.fx==='feuer'||f.el==='feuer');if(an&&B)B.gFeuer=1;try{return await alt(e,f,t)}finally{if(an&&B)B.gFeuer=0}}}
{const alt=konter;konter=async function(e){
  if(B&&e.hp>0){const m=B.pa.find(m=>m.hp>0&&m.hitT===B.tid&&gtAn(m));
    if(m&&aliveEn().length){const[x,y]=eC(e);burst(x,y,16,['#ff7a2a','#ffd060','#ff4020'],{vmax:70,g:-30});hurt(e,Math.round(8+m.lv*.8),1,{el:'feuer'});await sleep(260);await afterHit(e);if(!B)return}}
  return alt(e)}}

/* ---------- An der großen Esse ---------- */
const RS_SPRUCH={// Beim Einarbeiten des Erinnerungsstücks
 kael:[['','Kael legt das Kettenglied auf den Amboss. Es ist nicht ganz geschlossen.','Kael lays the chain link on the anvil. It isn’t quite closed.'],['Thekla','Wer das geschmiedet hat, konnte es besser. Der hat die Lücke mit Absicht gelassen.','Whoever forged this knew better. They left that gap on purpose.'],['K','Warum macht man eine Kette, die nicht hält?','Why make a chain that doesn’t hold?'],['Thekla','Vielleicht, weil man will, dass sie nicht hält.','Maybe because you don’t want it to hold.']],
 lyra:[['Lyra','Das Band war um meinen Zettel gewickelt, als Mutter Oda mich fand. Älter ist nichts, was ich habe.','This ribbon was wrapped around my note when Mother Oda found me. I own nothing older.'],['Thekla','Ich nehme einen Faden. Den Rest behältst du.','I’ll take one thread. You keep the rest.'],['','Lyra zieht den Faden selbst heraus. Das dauert lange, und niemand drängt sie.','Lyra draws out the thread herself. It takes a long time, and nobody rushes her.']],
 brann:[['','Brann nimmt das Amulett vom Hals. Er hält es noch eine Weile fest.','Brann takes the amulet from his neck. He holds on to it a while longer.'],['Brann','Nicht einschmelzen.','Don’t melt it.'],['Thekla','Es ist aus Holz, mein Großer. Ich baue ihm eine Fassung. Genau über dem Herzen.','It’s wood, big man. I’ll build a setting for it. Right above your heart.'],['Brann','...Gut. Da war sie sowieso.','...Good. That’s where she was anyway.']],
 cassian:[['Cassian','Die Schnalle hat mir mein Vater angelegt, am Tag meines Eids. Er war Stallmeister. Er hat sie zugezogen wie einen Sattelgurt.','My father fastened this buckle on the day of my oath. He was a stable master. He pulled it tight like a saddle girth.'],['Thekla','Deshalb ist sie krumm.','That’s why it’s bent.'],['Cassian','Ich habe zwei Tage kaum Luft bekommen. Lasst sie bitte krumm.','I could barely breathe for two days. Please leave it bent.']],
 sigrun:[['Sigrun','Das ist alles, was vom Banner übrig ist. Von uns auch.','That’s all that’s left of the banner. Of us, too.'],['Thekla','Soll ich es innen einnähen? Dann wird es nicht schmutzig.','Shall I sew it inside? It’ll stay clean that way.'],['Sigrun','Außen. Die sollen es sehen.','Outside. I want them to see it.']],
 ivette:[['Ivette','Ich habe eine Scherbe eingesteckt. Ich weiß, dass man das im Archiv nicht darf.','I pocketed a shard. I know that isn’t allowed in the archive.'],['Thekla','Blaues Glas. Das hält sonst Schrift fest, sagt man.','Blue glass. They say it’s used to hold on to writing.'],['Ivette','Dann hält es mich vielleicht wach.','Then maybe it will keep me awake.']],
 morla:[['Morla','In der Schürze hat meine Mutter zweihundert Kinder auf die Welt geholt. Dann hat der Orden sie eine Hexe genannt.','My mother brought two hundred children into the world in this apron. Then the Order called her a witch.'],['Thekla','Meine Schwester war eins von den zweihundert.','My sister was one of the two hundred.'],['','Danach arbeiten die beiden, ohne zu reden.','After that, the two of them work without talking.']],
 tarek:[['Tarek','Vorsicht. Der ist noch scharf.','Careful. It’s still sharp.'],['Thekla','Das Metall kenne ich. Mondsilber mit Gold darüber. Warum setzt man so etwas unter Druck?','I know this metal. Moonsilver under gold. Why would anyone put that under so much strain?'],['Tarek','Fragt lieber, was passiert, wenn der Druck aufhört.','Better to ask what happens when the strain stops.']],
 serana:[['Serana','Ein Silberstück. So viel war ich wert. Elf Türen, ein Silberstück.','One silver piece. That’s what I was worth. Eleven doors, one silver piece.'],['Thekla','Ich kann es flach hämmern, bis man das Gesicht nicht mehr sieht.','I can hammer it flat until you can’t see the face anymore.'],['Serana','Mach elf Stücke daraus.','Make eleven pieces out of it.']],
 wolf:[['','Nox hält still, als Thekla den Ring einsetzt. Dann riecht er daran und jault einmal, ganz leise.','Nox holds still as Thekla sets the ring in place. Then he sniffs it and whines once, very softly.'],['K','Er weiß, von wem das ist.','He knows whose it was.'],['Thekla','Natürlich weiß er das. Eisen vergisst keinen Geruch.','Of course he knows. Iron never forgets a scent.']],
 hasel:[['Hasel','Die habe ich überall eingepflanzt. In fünf Dörfern. Sie ist die Einzige, die bei mir nie gekeimt hat.','I’ve planted this one everywhere. In five villages. It’s the only one that never sprouted for me.'],['Thekla','Vielleicht wartet sie auf den richtigen Boden.','Maybe it’s waiting for the right soil.'],['Hasel','Dann soll sie mitkommen und selbst aussuchen.','Then it can come along and choose for itself.']],
 levin:[['Levin','Mein Stempel. Den hat jeder Lehrling im Zeughaus. Damit schlägt man seinen Namen in den Stahl.','My stamp. Every apprentice in the armory has one. You use it to strike your name into the steel.'],['Thekla','Das L mit dem Funken? Davon hatte ich mal eins in der Hand. Beste Klinge, die ich je flicken durfte.','The L with the spark? I once held one of those. Finest blade I ever got to mend.'],['Levin','Schmelz ihn ein, bitte.','Melt it down, please.'],['Thekla','Nein. Den setze ich dir in den Kragen. Diesmal steht dein Name auf etwas, das schützt.','No. I’ll set it in your collar. This time your name will be on something that protects.']],
};
szNeu(Object.fromEntries(RS_IDS.map(id=>['rs2_'+id,RS_SPRUCH[id]])));
szNeu({
 rsZuerst:[['Thekla','Das hier ist keine Ladenware. Ich messe einmal, dann passt es nur noch einem Menschen auf der Welt.','This isn’t shop stock. I measure once, and then it fits only one person in the world.'],['Thekla','Oder einem Wolf.','Or one wolf.',rjHat('wolf')]],
 rsName:[['','Kael nimmt den kleinen Hammer und setzt die Buchstaben. Innen am Kragen, wo sie niemand sieht.','Kael takes the small hammer and sets the letters. Inside the collar, where no one will see them.'],['Thekla','Jetzt gehört es jemandem.','Now it belongs to someone.']]
});
const rsStufe=['','Grundform','Vollendete Form','Mit Namen'];
Object.assign(I18N_D,{Grundform:'Basic form','Vollendete Form':'Finished form','Mit Namen':'With a name','Wirkung':'Effect','Erinnerungsstück':'Keepsake','kostenlos':'free','fertig':'finished','Für wen?':'For whom?','Die große Esse':'The Great Forge',
 'Persönliche Rüstung schmieden':'Forge a personal armor','Gluttracht kaufen':'Buy ember garb','Name schlagen':'Strike the name','Vollenden':'Finish it','Noch keine Wirkung. Die kommt mit der vollendeten Form.':'No effect yet. That comes with the finished form.',
 'Die vollendete Form braucht den Rang Altgeselle.':'The finished form requires the rank of Senior Journeyman.','Den Namen darf nur ein Meister schlagen.':'Only a master may strike the name.','Die Wirkung beginnt mit dem Rang Altgeselle.':'The effect begins with the rank of Senior Journeyman.','Den Goldsaum tragen nur Meister.':'Only masters wear the golden hem.',
 'Hier muss ein bestimmtes Stück Metall hinein. Du findest es im Kerker der Sonnenburg.':'A certain piece of metal belongs in here. You’ll find it in the dungeon of Sunhold Castle.','Nichts':'Nothing'});
fRegel('{0} muss Kael erst mehr vertrauen. Redet am Lagerfeuer.','{0} needs to trust Kael more first. Talk at the campfire.');
fRegel('{0} für {1} schmieden?','Forge {0} for {1}?');fRegel('{0} für {1} vollenden?','Finish {0} for {1}?');fRegel('{0}s Namen in die Rüstung schlagen?','Strike {0}’s name into the armor?');
const rsMat=o=>Object.entries(o).map(([q,n])=>`${tr(MAT[q])} ${(S.mat||{})[q]||0}/${n}`).join(', ');
const rsReicht=(g,o)=>S.gold>=g&&Object.entries(o||{}).every(([q,n])=>((S.mat||{})[q]||0)>=n);
// Was fehlt für den nächsten Schritt? Leer heißt: Es geht
function rsFehlt(m,st){
  const r=geRang('esse');if(st===2&&r<4)return'Die vollendete Form braucht den Rang Altgeselle.';if(st===3&&geMeister()!=='esse')return'Den Namen darf nur ein Meister schlagen.';
  if(st===2){if(RS[m.id].wenn&&!RS[m.id].wenn())return'Hier muss ein bestimmtes Stück Metall hinein. Du findest es im Kerker der Sonnenburg.';
    if(m.id!=='kael'&&Math.max((S.bond||{})[m.id]||0,vtWert(m.id))<RS_BUND)return`${m.n} muss Kael erst mehr vertrauen. Redet am Lagerfeuer.`}
  return''}
function rsTafel(m,id,st,zeile){
  RS_VOR=RS[m.id]&&id==='rs_'+m.id?{[m.id]:st}:{};
  try{const it=EQ[id],N=STATN(),z=RS[m.id],a=stats(m),b=stats({...m,eq:{...m.eq,a:id}}),ks=['atk','def','mag','spd'];
    const d=el('shopi',trHtml(`<h4><span>${esc(it.n)}</span></h4><div>${ks.filter(k=>it[k]).map(k=>`<span class="sb"><span>${N[k]}</span> <b class="up">+${it[k]}</b></span>`).join('')}</div>`
      +`<div class="sr"><span class="sb">✦ <span>${esc(it.gfx||(id==='rs_'+m.id?'Noch keine Wirkung. Die kommt mit der vollendeten Form.':'Die Wirkung beginnt mit dem Rang Altgeselle.'))}</span></span></div>`
      +(id==='rs_'+m.id&&st===2?`<div class="sr"><em>Erinnerungsstück</em><span class="sb"><span>${esc(z.stk[0])}</span></span></div>`:'')
      +`<div class="sr"><em>${esc(m.n)}</em>${ks.filter(k=>b[k]!==a[k]).map(k=>`<span class="sb"><span>${N[k]}</span> ${a[k]} → <b class="${b[k]>a[k]?'up':'dn'}">${b[k]}</b></span>`).join('')||'<span class="sb">±0</span>'}</div>`)
      +(zeile?`<div class="sr"><span class="sb">${zeile}</span></div>`:''));
    const c=document.createElement('canvas');c.width=150;c.height=166;c.className='shopfig';drawPrev(c,{...m,eq:{...m.eq,a:id}});d.append(c);return d}
  finally{RS_VOR={}}
}
const rsKosten=(g,o)=>g||o?[g?`${g} ${tr('Gold')}`:'',o?rsMat(o):''].filter(Boolean).join(', '):tr('kostenlos');
async function rsHammer(){await fadeTo(.6,150);for(let i=0;i<3;i++){sfx('hit');await sleep(220)}sfx('lvl');await fadeTo(0,200)}
async function rsSchmieden(){
  if(!S.flags.rsZuerst){S.flags.rsZuerst=1;await sz('rsZuerst')}
  let pos=0;
  while(true){
    const L=S.party.filter(m=>RS[m.id]).map(m=>{const da=rsHat(m.id),ist=da?rsSt(m.id):0,st=Math.min(3,ist+1);return{m,ist,st,fertig:ist>=3,fehlt:ist<3?rsFehlt(m,st):''}});
    let inf=null;const zeig=i=>{if(inf)inf.remove();inf=null;const x=L[i];if(x)inf=rsTafel(x.m,'rs_'+x.m.id,x.st,x.fertig?tr('fertig'):x.fehlt?esc(gT(x.fehlt)):esc(rsKosten(RS_PREIS[x.st],RS[x.m.id].m[x.st-1])))};
    const r=await menu(L.map(x=>({l:x.m.n,r:x.fertig?'fertig':'→ '+tr(rsStufe[x.st]),})).concat([{l:'Zurück'}]),{cls:'side shopm shopl',title:'Für wen?',start:pos,move:zeig});
    if(inf)inf.remove();if(r<0||r>=L.length)return;pos=r;const x=L[r],id=x.m.id,z=RS[id];
    if(x.fertig)continue;if(x.fehlt){await say('Thekla',x.fehlt);continue}
    const g=RS_PREIS[x.st],o=z.m[x.st-1],ok=rsReicht(g,o);
    const a=await ask(x.st===1?`${z.n} für ${x.m.n} schmieden?`:x.st===2?`${z.n} für ${x.m.n} vollenden?`:`${x.m.n}s Namen in die Rüstung schlagen?`,[!ok?'Es fehlt noch etwas':x.st===1?'Schmieden':x.st===2?'Vollenden':'Name schlagen','Zurück'],'Thekla');
    if(a!==0)continue;if(!ok){sfx('no');continue}
    S.gold-=g;for(const q in o||{})S.mat[q]-=o[q];
    if(x.st===2)await sz('rs2_'+id);if(x.st===3)await sz('rsName');
    await rsHammer();S.flags['rs_'+id]=x.st;
    if(x.st===1)await gainGear('rs_'+id,'Geschmiedet');else{toast(tr(z.n)+' · '+tr(rsStufe[x.st]));await Nar(`${z.n}: ${tr(EQ['rs_'+id].gfx)}.`)}
    save();
  }
}
I18N_D.Geschmiedet='Forged';for(const id of RS_IDS)for(const k of['fx','fx3'])I18N_D[`${RS[id].n}: ${RS[id][k][0]}.`]=`${RS[id].en}: ${RS[id][k][1]}.`;
async function gtKaufen(g='esse'){
  let pos=0;
  while(true){
    const L=Object.keys(GT).filter(id=>GT[id].g===g).map(id=>({id,ms:S.party.filter(m=>GT[id].who.includes(m.id))})).filter(x=>x.ms.length),p=GT_PREIS();
    let inf=null;const zeig=i=>{if(inf)inf.remove();inf=null;const x=L[i];if(x)inf=rsTafel(x.ms[0],x.id,0,'')};
    const r=await menu(L.map(x=>({l:tr(GT[x.id].n)+(S.gear[x.id]?' ✓':''),r:x.ms.map(m=>m.n).join('/')+' · '+p+' G',dis:S.gold<p})).concat([{l:'Zurück'}]),{cls:'side shopm shopl',title:`Gold: ${S.gold}`,start:pos,move:zeig});
    if(inf)inf.remove();if(r<0||r>=L.length)return;pos=r;S.gold-=p;await gainGear(L[r].id,'Gekauft');save();
  }
}
