// Sunseal · Verbotene Waffen: zehn sehr starke Waffen mit Fluch, vom Orden in Ketten gelegt
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach questwechsel.js, vor start.js).
/* VW[id] = {nr, map, x, y Fundort der Truhe, fluch Art des Fluchs, d Erklärung [de, en], ort Hinweis im Verzeichnis, zettel Text auf der Truhe, szene beim ersten Anlegen}
   Die Waffe selbst steht in VW_EQ. Ihre Stärke wächst mit dem Kapitel (vwKraft), dafür kann sie kein Schmied verbessern.
   Neue Waffe: Eintrag in VW und VW_EQ, Bild in SW_BILD (für Kael auch in SENSE). Neuer Fluch: Wirkung unten bei „Flüche“.
   Spielstand: S.flags['vw_'+id] = Truhe offen, S.flags['vwA_'+id] = Szene gesehen, S.flags.vwBuch = Verzeichnis gelesen. */

/* ---------- Stärke ---------- */
const VW_KRAFT=[30,30,30,46,62];// je Kapitel; gewöhnliche Waffen liegen bei etwa 13, 20 und 28
const vwKraft=()=>!S?VW_KRAFT[4]:S.ng>0?VW_KRAFT[4]:VW_KRAFT[S.chap]||VW_KRAFT[4];
const VW_BLUT=.08,VW_ZWIST=.9,VW_FREUND=.25,VW_FREUND_LP=.12,VW_LEBEN=.65,VW_GOLD=2,VW_SCHLAF=.2,VW_BLICK=.6,VW_WILD=.35,VW_HEIL=.25,VW_ABWEHR=.5;

const VW={
 galgengold:{nr:6,map:'bucht',x:1,y:1,fluch:'gold',
  d:['Fluch: Jeder Angriff kostet Gold. Ist der Beutel leer, kostet er Leben.','Curse: every attack costs gold. If your purse is empty, it costs HP.'],
  ort:['Möwenbucht, hinter den Häusern im Nordwesten','Gull Bay, behind the houses in the north-west'],
  zettel:['„Nr. 6. Galgengold. Gegossen aus dem Lohn von dreißig Henkern. Verlangt für jeden Stich seinen Anteil.“','“No. 6. Gallows Gold. Cast from the wages of thirty hangmen. Demands its share of every stab.”'],
  szene:[['Serana','Ein Dolch aus Gold, der Gold will. Wir verstehen uns.','A golden dagger that wants gold. We understand each other.'],['K','Und wenn der Beutel leer ist?','And when the purse is empty?'],['Serana','Dann frag mich nicht, womit ich zahle.','Then don’t ask me what I pay with.']]},
 blutzoll:{nr:1,map:'kessel',x:24,y:16,fluch:'blut',
  d:['Fluch: Jeder Angriff kostet 8 % der eigenen LP.','Curse: every attack costs 8% of the wielder’s HP.'],
  ort:['Ruinen von Kessel, ganz im Südosten','Ruins of Kessel, far south-east corner'],
  zettel:['„Nr. 1. Blutzoll. Eingezogen in Kessel. Der letzte Träger stand drei Tage vor dem Tor. Dann war kein Blut mehr in ihm.“','“No. 1. Blood Toll. Seized in Kessel. Its last bearer held the gate for three days. Then he had no blood left.”'],
  szene:[['Lyra','Der Griff ist nass, Kael. Das ist dein Blut.','The grip is wet, Kael. That’s your blood.'],['','Der Griff ist warm und feucht. Kael wischt sich die Hand am Umhang ab. Sie wird nicht trocken.','The grip is warm and damp. Kael wipes a hand on the cloak. It won’t dry.'],['K','Es fließt für etwas Gutes. Dann darf es auch wehtun.','It’s being shed for something good. So it’s allowed to hurt.']]},
 meineid:{nr:5,map:'pass',x:24,y:13,fluch:'leben',
  d:['Fluch: Ein Drittel der LP ist fort, solange man sie trägt.','Curse: a third of the wielder’s HP is gone while it is equipped.'],
  ort:['Bergpass, in der Felsnische am östlichen Rand','Mountain Pass, in the rocky nook on the eastern edge'],
  zettel:['„Nr. 5. Meineid. Wer sie führt, lebt nur noch zu zwei Dritteln. Der Rest gehört dem, dem er geschworen hat.“','“No. 5. False Oath. Whoever wields it is only two-thirds alive. The rest belongs to the one they swore to.”'],
  szene:[['Cassian','Die Lanze kennt meinen Eid. Sie hat ihn mir eben aufgesagt. Ein Wort war falsch.','The spear knows my oath. It just recited it to me. One word was wrong.'],['K','Welches?','Which one?'],['Cassian','„Schützen“. Sie hat etwas anderes gesagt.','“Protect.” It said something else.']]},
 totenlilie:{nr:3,map:'moor',x:24,y:17,fluch:'heil',
  d:['Fluch: Im Kampf wirkt Heilung bei ihr nur zu einem Viertel.','Curse: in battle, the wielder receives only a quarter of all healing.'],
  ort:['Irrmoor, im Schilf am südöstlichen Rand','Misty Bog, in the reeds on the south-eastern edge'],
  zettel:['„Nr. 3. Totenlilie. Die Heilerin gab allen anderen Leben. Für sie selbst blieb nichts übrig.“','“No. 3. Grave Lily. The healer gave life to everyone else. Nothing was left for her.”'],
  szene:[['Lyra','Sie ist wunderschön. Und so kalt.','It’s beautiful. And so cold.'],['K','Gib sie mir, wenn sie dir wehtut.','Give it to me if it hurts you.'],['Lyra','Tut sie nicht. Das macht mir ja Angst.','It doesn’t. That’s what scares me.']]},
 witwenmacher:{nr:4,map:'mine',x:20,y:1,fluch:'freund',
  d:['Fluch: Manchmal trifft der Hieb auch einen Gefährten.','Curse: sometimes the blow hits a companion, too.'],
  ort:['Verlassene Mine, in der Kammer ganz im Nordosten','Abandoned Mine, in the chamber far to the north-east'],
  zettel:['„Nr. 4. Witwenmacher. Unterscheidet nicht zwischen Feind und Freund. Die Witwen tun es auch nicht mehr.“','“No. 4. Widowmaker. Makes no difference between friend and foe. Nor do the widows, any more.”'],
  szene:[['Brann','Keiner steht neben mir. Das meine ich ernst.','Nobody stands next to me. I mean it.'],['K','Du hast sie doch im Griff.','You’ve got it under control.'],['Brann','Ich sie schon. Sie mich nicht. Noch nicht.','I’ve got hold of it. It hasn’t got hold of me. Not yet.']]},
 siebenauge:{nr:8,map:'klamm',x:1,y:19,fluch:'blick',
  d:['Fluch: Die Gegner greifen am liebsten die Trägerin an.','Curse: enemies prefer to attack the wielder.'],
  ort:['Dornenklamm, ganz unten im Südwesten','Thorn Gorge, at the very bottom in the south-west'],
  zettel:['„Nr. 8. Siebenauge. Er sieht jeden. Darum sieht auch jeder dich.“','“No. 8. Seven Eyes. It sees everyone. That is why everyone sees you.”'],
  szene:[['Morla','Alle sieben haben mich angesehen. Dann haben sie sich umgedreht und euch angesehen.','All seven of them looked at me. Then they turned round and looked at you.'],['K','Und jetzt?','And now?'],['Morla','Jetzt sieht uns jeder. Lächle, Ritterlein.','Now everyone can see us. Smile, little knight.']],
  szeneH:[['Hasel','Der Stab blinzelt! Stöcke dürfen nicht blinzeln!','The staff is blinking! Sticks aren’t allowed to blink!'],['K','Leg ihn weg, wenn er dir Angst macht.','Put it away if it scares you.'],['Hasel','Nein. Wer so viel sieht, hatte bestimmt lange niemanden zum Reden.','No. Anyone who sees that much must have gone a long time with nobody to talk to.']]},
 zwietracht:{nr:2,map:'archiv',x:1,y:4,fluch:'zwist',
  d:['Fluch: Die Gefährten werden misstrauisch. Sie richten 10 % weniger Schaden an, und niemand setzt sich zu Kael ans Feuer.','Curse: your companions grow wary. They deal 10% less damage, and nobody sits down with Kael by the fire.'],
  ort:['Archiv der Kathedrale, hinter den Regalen im Westen','Cathedral Archive, behind the shelves in the west'],
  zettel:['„Nr. 2. Zwietracht. Zwölf Freunde haben sie geschmiedet. Als sie fertig war, waren es elf.“','“No. 2. Discord. Twelve friends forged it. By the time it was done, there were eleven.”'],
  szene:[['','Am Abend rücken alle ein Stück vom Feuer weg. Nur ein kleines Stück.','That evening, everyone moves a little further from the fire. Only a little.'],['K','Sie sind müde. Das ist alles.','They’re tired. That’s all.']]},
 kettenbiss:{nr:10,map:'kerker',x:7,y:13,fluch:'wild',
  d:['Fluch: Manchmal hört Nox nicht und fällt an, was er gerade sieht.','Curse: sometimes Nox won’t listen and goes for whatever he sees.'],
  ort:['Kerker der Sonnenburg, unten in der großen Halle','Sunhold Dungeon, at the bottom of the great hall'],
  zettel:['„Nr. 10. Kettenbiss. Vom Kriegswolf in Zwinger drei. Nicht abzurichten. Er hat die Tür geöffnet. Von innen.“','“No. 10. Chainbite. From the war wolf in kennel three. Could not be trained. He opened the door. From the inside.”'],
  szene:[['','Nox legt die Ohren an. Einen Moment lang sieht er Kael an, als wäre da ein Fremder.','Nox flattens his ears. For a moment he looks at Kael as if at a stranger.'],['K','Ist gut, Junge. Ich bin es.','It’s all right, boy. It’s me.'],['','Er kommt zurück. Langsam.','He comes back. Slowly.']]},
 schlafmohn:{nr:7,map:'kloster',x:7,y:1,fluch:'schlaf',
  d:['Fluch: Am Ende einer Runde kann die Trägerin einschlafen.','Curse: the wielder may fall asleep at the end of a round.'],
  ort:['Kloster Morgenstein, hinter dem Haus im Nordwesten','Morgenstein Monastery, behind the building in the north-west'],
  zettel:['„Nr. 7. Schlafmohn. Die Schwester, die damit Wache hielt, schläft noch immer. Bitte nicht wecken.“','“No. 7. Sleeping Poppy. The sister who kept watch with it is still asleep. Please do not wake her.”'],
  szene:[['Ivette','Er summt. Hört ihr das? Wie jemand, der einen zudeckt und dann...','It’s humming. Can you hear it? Like someone tucking you in and then...'],['','Ivette schläft im Stehen ein. Nur kurz.','Ivette falls asleep on her feet. Only for a moment.'],['Ivette','...ich bin wach. Ich bin wach!','...I’m awake. I’m awake!']]},
 letzterbefehl:{nr:9,map:'grab',x:6,y:1,fluch:'offen',
  d:['Fluch: Die Abwehr zählt nur noch zur Hälfte.','Curse: the wielder’s defense is cut in half.'],
  ort:['Hügelgräber, in der engen Spalte im Nordwesten','Barrow Hills, in the narrow gap in the north-west'],
  zettel:['„Nr. 9. Letzter Befehl. Auf der Klinge steht ein Wort: Vorwärts. Von Deckung steht da nichts.“','“No. 9. Last Order. There is one word on the blade: Forward. It says nothing about cover.”'],
  szene:[['Sigrun','Vorwärts. So hieß auch unser letzter Befehl.','Forward. That was our last order, too.'],['K','Und ihr habt gehorcht?','And you obeyed?'],['Sigrun','Zwölf sind losgegangen. Zähl nach.','Twelve of us set out. Count again.']],
  szeneT:[['Tarek','So eine Klinge hatte mein Hauptmann in Kessel. Er hat sich nie umgesehen.','My captain in Kessel had a blade like this. He never looked back.'],['K','Ein mutiger Mann.','A brave man.'],['Tarek','Nein. Er wollte nur nicht sehen, was hinter ihm lag.','No. He just didn’t want to see what he’d left behind him.']]}
};
const VW_N=Object.keys(VW).length;
const VW_EQ={
 blutzoll:{n:'Blutzoll',s:'w',who:['kael'],atk:1,v:{t:'klinge',k:'vwblut',c:'#a01828',fx:'#ff4a5a',glow:'#ff5a6a'}},
 zwietracht:{n:'Zwietracht',s:'w',who:['kael'],atk:1,plus:14,v:{t:'klinge',k:'vwzwist',c:'#2a2438',fx:'#c8f070',glow:'#c8f070'}},
 totenlilie:{n:'Totenlilie',s:'w',who:['lyra'],atk:5,mag:1,v:{t:'stab',k:'vwlilie',c:'#4a4a58',o:'#f0f0ff',fx:'#d8e8ff',glow:'#b8ffe8'}},
 witwenmacher:{n:'Witwenmacher',s:'w',who:['brann'],atk:1,spd:-1,v:{t:'doppel',k:'vwwitwe',big:1,c:'#3a3440',fx:'#ff5a4a',glow:'#ff3a4a'}},
 meineid:{n:'Meineid',s:'w',who:['cassian'],atk:1,v:{t:'speer',k:'vwmeineid',c:'#d8c890',fx:'#ffd0a0',glow:'#ff7a5a'}},
 galgengold:{n:'Galgengold',s:'w',who:['serana'],atk:1,spd:4,v:{t:'klinge',k:'vwgalgen',c:'#f0b830',fx:'#ffe07a',glow:'#fff0a0'}},
 schlafmohn:{n:'Schlafmohn',s:'w',who:['ivette'],atk:4,mag:1,v:{t:'stab',k:'vwmohn',c:'#3a4a34',o:'#d8283c',fx:'#ffb0c8',glow:'#c8a0ff'}},
 siebenauge:{n:'Siebenauge',s:'w',who:['morla','hasel'],atk:4,mag:1,v:{t:'stab',k:'vwauge',c:'#3a2438',o:'#e8e0c8',fx:'#ffd060',glow:'#ffd060'}},
 letzterbefehl:{n:'Letzter Befehl',s:'w',who:['sigrun','tarek'],atk:1,spd:2,v:{t:'klinge',k:'vwbefehl',c:'#8a90a0',fx:'#ff8a4a',glow:'#ffb070'}},
 kettenbiss:{n:'Kettenbiss',s:'w',who:['wolf'],atk:1,spd:1,v:{t:'kralle',c:'#4a4458',fx:'#ff5a6a',glow:'#ff4a5a'}}
};
for(const id in VW_EQ){const e=VW_EQ[id],k=e.mag?'mag':'atk',plus=e.plus||0;delete e.plus;
  Object.defineProperty(e,k,{enumerable:true,get:()=>vwKraft()+plus});
  e.gfx=VW[id].d[0];EQ[id]=e;RZ_NO.add(id)}
const vwId=m=>{const w=m&&!m.d&&!m.wm&&m.eq&&m.eq.w;return w&&VW[w]?w:null};
const vwFluch=(m,art)=>{const id=vwId(m);return!!id&&VW[id].fluch===art};
const vwOffen=()=>Object.keys(VW).filter(id=>S.flags['vw_'+id]).length;

/* ---------- Flüche ---------- */
{const alt=stats;stats=function(m){const s=alt(m);if(vwFluch(m,'leben'))s.mhp=Math.max(1,Math.round(s.mhp*VW_LEBEN));if(vwFluch(m,'offen'))s.def=Math.round(s.def*VW_ABWEHR);return s}}
// Zwietracht: Die anderen kämpfen mit einem Auge auf Kael
const vwZwist=u=>B&&u&&!u.d&&!u.wm&&!vwFluch(u,'zwist')&&B.pa.some(m=>m.hp>0&&vwFluch(m,'zwist'))?VW_ZWIST:1;
{const alt=phys;phys=function(u,t,mult){const r=alt(u,t,mult),f=vwZwist(u);if(f!==1&&r.d>0)r.d=Math.max(1,Math.round(r.d*f));return r}}
{const alt=magi;magi=function(u,t,mult){return Math.max(1,Math.round(alt(u,t,mult)*vwZwist(u)))}}
// Totenlilie: Das Leben kommt an und versickert
{const alt=healFx;healFx=function(m,v,mp){
  if(!mp&&B&&v>1&&vwFluch(m,'heil')){const w=v-Math.max(1,Math.round(v*VW_HEIL));m.hp=Math.max(1,m.hp-w);v-=w}
  return alt(m,v,mp)}}
const vwRuf=(m,t,c='#ff8a9a')=>{const[x,y]=pC(m);fx(x,y-30,t,c)};
// Schaden durch den Fluch bringt niemanden um
function vwSchaden(m,d){d=Math.min(m.hp-1,Math.max(1,Math.round(d)));if(d<=0)return;const[x,y]=pC(m);burst(x,y,12,['#ff4a5a','#8a1024','#2a0410'],{vmax:60,vy:-20,g:80});hurt(m,d,0,{poison:1})}
const vwAngriff=c=>c.type==='atk'||c.type==='sk'&&['en','all'].includes(SK[c.k]&&SK[c.k].t);
{const alt=doCmd;doCmd=async function(u,c){
  const id=vwId(u);if(!id||!B)return alt(u,c);
  const f=VW[id].fluch;
  if(f==='wild'&&(vwAngriff(c)||c.type==='sk')&&aliveEn().length&&Math.random()<VW_WILD){
    vwRuf(u,'Kettenbiss');await bmsg(`${u.n} hört nicht mehr!`,700);if(!B)return;c={type:'atk',t:pick(aliveEn())}}
  const zahlt=vwAngriff(c)&&(c.type!=='sk'||u.mp>=SK[c.k].mp);
  await alt(u,c);
  if(!B||!zahlt||u.hp<=0)return;
  if(f==='blut'){vwSchaden(u,u.st.mhp*VW_BLUT);await sleep(260)}
  if(f==='gold'){const g=VW_GOLD*u.lv;if(S.gold>=g){S.gold-=g;vwRuf(u,'-'+g+' Gold','#ffe07a')}else{S.gold=0;vwSchaden(u,u.st.mhp*VW_BLUT)}await sleep(260)}
  if(f==='freund'&&Math.random()<VW_FREUND){const l=alivePa().filter(m=>m!==u&&m.hp>1);if(l.length){const t=pick(l);vwRuf(u,'Witwenmacher');shake(4,220);vwSchaden(t,t.st.mhp*VW_FREUND_LP);await bmsg(`Der Hieb streift auch ${t.n}!`,700)}}
}}
{const alt=roundEnd;roundEnd=async function(){
  const r=await alt();if(r||!B)return r;
  for(const m of alivePa())if(vwFluch(m,'schlaf')&&!(m.sts&&m.sts.schlaf)&&Math.random()<VW_SCHLAF&&addSt(m,'schlaf',1,0))await bmsg(`Der Schlafmohn summt. ${m.n} schläft ein.`,700);
  return r}}
// Siebenauge: Wen die Gegner am liebsten angreifen (enemyTurn in faehigkeiten.js)
function vwZiel(al){const m=al.find(m=>vwFluch(m,'blick'));return m&&Math.random()<VW_BLICK?m:pick(al)}
// Dunkle Funken steigen von jedem auf, der eine verbotene Waffe trägt
{const alt=stVis;stVis=function(u,cx,ty){alt(u,cx,ty);const id=vwId(u);if(id&&u.hp>0&&Math.random()<.16)B.parts.push({x:cx+rnd(-11,3),y:ty+rnd(6,24),vx:rnd(-4,4),vy:-16,g:0,t0:T0(),life:700,col:pick(['#1a0a1e','#5a1a3a',EQ[id].v.glow]),sz:1})}}
// Am Lagerfeuer bleibt Kael mit Zwietracht allein
{const alt=campTalk;campTalk=async function(){if(S.party.length>1&&S.party.some(m=>vwFluch(m,'zwist'))){await Nar('Niemand setzt sich zu Kael ans Feuer. Alle sehen auf die Waffe.');return}return alt()}}

/* ---------- Anlegen ---------- */
async function vwSzene(z){const da=z.some(([w])=>w&&w!=='K');for(const[w,t]of z){if(w==='')await Nar(t);else if(w==='K')await K(t);else await say(w,t)}return da}
async function vwAngelegt(m,id){
  if(!VW[id]||S.flags['vwA_'+id])return;S.flags['vwA_'+id]=1;const V=VW[id];
  if(id==='blutzoll'){const l=has('lyra');return vwSzene(V.szene.filter((_,i)=>i!==(l?1:0)))}
  await vwSzene(m.id==='hasel'&&V.szeneH||m.id==='tarek'&&V.szeneT||V.szene)}
{const alt=senseUmbau;senseUmbau=async function(m,k){await alt(m,k);if(m&&k)await vwAngelegt(m,k)}}
const vwZeile=m=>{const id=vwId(m);return id?`<p class="vwf">☠ ${esc(gT(VW[id].d[0]))}</p>`:''};

/* ---------- Truhen und Verzeichnis ---------- */
osDing('kettentruhe',[4,10,26,30],(R,v,Z)=>{const H=['#1e1826','#3a3044','#584a62'],E=['#4a4a58','#8a8c9c','#c8ccd8'];
  Z.block(0,3,17,11,H);Z.kugel(8,2,8.6,5,H);R(0,3,17,1,'#120c18');for(const x of[1,14]){R(x,-1,2,15,'#6a5a34');R(x,-1,1,15,'#a08a4a')}
  for(let i=0;i<9;i++){for(const s of[0,1]){const x=s?15-i*1.9:i*1.9-.5,y=-3+i*1.95;R(x,y,2,2,E[(i+s)%2+1]);R(x+.5,y+.5,1,1,E[0])}}
  R(6,4,5,6,E[0]);R(6,4,4,5,E[1]);R(6,4,4,1,E[2]);R(8,6,1,2,'#120c18');R(3,-1,4,4,'#f0e6cc');R(4,0,2,1,'#c03030')},
 {fuss:[8,14,9],rand:'#0c0812',licht:[26,'190,60,90',8,4,.3],leben:(R,x,y)=>{for(let i=0;i<3;i++){const k=(now/1700+i/3)%1;g.globalAlpha=.6*Math.sin(k*Math.PI);R(x+3+i*5+Math.sin(now/400+i*2)*2|0,y+2-k*15|0,1,1,i%2?'#c04a6a':'#7a3a8a')}g.globalAlpha=1}});
osDing('vwbuch',[2,6,20,24],(R,v,Z)=>{Z.block(6,4,4,9,['#2a1a14','#5a3a26','#7a5638']);R(3,12,10,2,'#3a2418');R(1,1,14,4,'#1c1420');R(2,-1,6,5,'#d8ccb0');R(8,-1,6,5,'#f0e6cc');R(7,-1,2,6,'#8a7a5a');for(const y of[0,2]){R(3,y,4,1,'#6a5a4a');R(9,y,4,1,'#6a5a4a')}R(11,3,2,3,'#a8202f')},{fuss:[8,14,7]});

// Truhe in dieser Karte. Vor Kapitel 2 und in Rückblenden ist nichts da.
function vwEnts(){
  const a=[];if(!S||S.rb||S.tt||S.chap<2)return a;
  for(const id in VW)if(VW[id].map===S.map&&!S.flags['vw_'+id])a.push({id:'vw_'+id,x:VW[id].x,y:VW[id].y,prop:'kettentruhe',auf:1,talk:()=>vwTruhe(id)});
  if(S.map==='archiv')a.push({id:'vwbuch',x:12,y:1,prop:'vwbuch',lies:1,talk:vwBuch});
  return a}
{const alt=extraEnts;extraEnts=function(){return alt().concat(vwEnts())}}
{const alt=vorKael;vorKael=function(){const[dx,dy]=Object.values(DV)[S.dir|0]||[0,0],e=entAt(S.x+dx,S.y+dy);return e&&e.auf?'Öffnen':e&&e.lies?'Lesen':alt()}}

async function vwTruhe(id){
  const f=S.flags,V=VW[id];
  if(!f.vwErste)await Nar('Eine schwarze Truhe, mit Ketten umwickelt. Auf dem Deckel klebt ein Zettel mit dem Stempel des Ordens.');
  await Nar(V.zettel[0]);
  if(!f.vwErste){f.vwErste=1;await K(S.seal?'Der Orden hat sie weggesperrt, damit sie keinem Bösen in die Hände fällt.':'Der Orden hat also auch das hier weggesperrt. Und einen Zettel drangeklebt.')}
  if(await ask('Die Ketten lösen?',['Ketten lösen','Finger weg'])!==0)return;
  sfx('hit');await sleep(180);sfx('hit');await sleep(180);sfx('no');await fadeTo(.7,200);await sleep(250);await fadeTo(0,300);
  await Nar('Die Ketten fallen. Einen Moment lang ist es sehr still.');
  if(!f.vwKael){f.vwKael=1;if(S.seal)await K('In guten Händen wird auch so etwas zu Licht.')}
  f['vw_'+id]=1;await gainGear(id,'Gefunden');
  if(!f.vwTipp){f.vwTipp=1;await info(`<h3>${gT('Verbotene Waffen')}</h3><p>${gT('Sie sind viel stärker als jede andere Waffe und werden mit jedem Kapitel stärker. Kein Schmied kann sie verbessern.')}</p><p>${gT('Dafür liegt auf jeder ein Fluch. Er wirkt nur, solange du die Waffe trägst. Du kannst sie jederzeit wieder ablegen.')}</p><p>${gT('Im ganzen Land liegen zehn davon.')}</p>`)}
  save();
}
async function vwBuch(){
  const f=S.flags;
  if(!f.vwBuch){f.vwBuch=1;await Nar('Ein Buch, an das Pult gekettet: „Verzeichnis der verbotenen Waffen. Nur für den Hohepriester.“');
    if(S.seal)await K('Es liegt offen da. Dann darf ich es auch lesen.');save()}
  await info(`<h3>${gT('Verzeichnis der verbotenen Waffen')} · ${vwOffen()}/${VW_N}</h3>`+Object.keys(VW).sort((a,b)=>VW[a].nr-VW[b].nr).map(id=>`<p style="margin:.3em 0;${f['vw_'+id]?'opacity:.55':''}">${f['vw_'+id]?'✓':VW[id].nr+'.'} <b>${esc(gT(EQ[id].n))}</b><br>${esc(gT(VW[id].ort[0]))}</p>`).join(''));
}
{const alt=goalTeile;goalTeile=function(){
  const G=alt(),f=S.flags;if(!f.vwBuch&&!f.vwErste||S.rb||S.tt)return G;
  const offen=Object.keys(VW).filter(id=>!f['vw_'+id]);if(!offen.length)return G;
  if(!f.vwBuch){G.side.push(nz('vw','Verbotene Waffen: Im Archiv unter der Kathedrale von Aurenhall soll ein Verzeichnis liegen.',f.lichtWeg||f.endB?null:{map:'archiv',id:'vwbuch'}));return G}
  const id=offen.find(id=>(S.vis||[]).includes(VW[id].map))||offen[0],V=VW[id];
  G.side.push(nz('vw',`Verbotene Waffen (${VW_N-offen.length}/${VW_N}): ${EQ[id].n}. ${V.ort[0]}.`,{map:V.map,id:'vw_'+id}));return G}}
ACH.push({id:'verboten',n:'Verbotenes Wissen',d:'Finde alle zehn verbotenen Waffen.',t:()=>vwOffen()>=VW_N});

/* ---------- Bilder ---------- */
// Ein Stück zerrissene Kette, das am Griff hängt
const VW_EISEN=smR('#7a7c8c','#14101c','#f0f0ff');
const vwKetteD=(M,u,v,n=4)=>{for(let i=0;i<n;i++)M.dk(u-i*1.5,v+Math.sin(i*1.3)*.9+i*.7,i%2?.6:1,i%2?.6:1,VW_EISEN,{rand:1,h:.62})};
const vwKette=(M,x,y,n=4)=>{for(let i=0;i<n;i++)M.k(x+Math.sin(i*1.2)*.8,y+i*2,i%2?.6:1,1.1,VW_EISEN,{rand:1,h:.6})};
Object.assign(SW_BILD,{
  vwblut(M,v){smKlinge(M,{L:33,hw:2.3,c:'#74101e',edge:'#ff8a96',spitz:.8,form:(q,u)=>1+(Math.floor(u*.55)%2?.26:-.08),tx:(u,e,q)=>Math.abs(e)<.6&&q<.86?(Math.floor(u*.8)%3?'#e02840':'#ff9aa4'):q>.1&&gbZ(Math.floor(u*1.3),Math.floor(e*1.6))>.84?'#4a0814':null});
    for(const s of[-1,1]){M.ds([[2.8,0,1.4],[4.4,s*3.4,1.2],[8.6,s*5.6,.9],[11.4,s*4.4,.4]],smR('#3a2030','#0c0410','#c88a9a'),{rand:1,h:s<0?.56:.7});M.ds([[5.4,s*4,.7],[4.6,s*6.6,.4]],smR('#3a2030','#0c0410','#c88a9a'),{rand:1})}
    M.dk(3.2,0,2,2,smR('#e02038','#3a0410','#ffd0d0'),{rand:1,h:.64});M.dp(2.8,-.4,'#ffffff');for(const[a,b]of[[17,3.6],[24,3.4]])M.dk(a,b,.8,1.1,smR('#d01830'),{h:.62});smGriff(M,'#3a0c18',smR('#a01828'),1.4);vwKetteD(M,-6,1.4)},
  vwzwist(M,v){// zwei Klingen aus einem Heft, die sich voneinander wegbiegen
    smKlinge(M,{L:30,hw:1.25,c:'#e4e8f0',edge:'#ffffff',mitte:q=>-1.3-q*q*4.6,spitz:.7});smKlinge(M,{L:32,hw:1.35,c:'#2a2438',edge:'#b8e860',mitte:q=>1.4+q*q*4.4,spitz:.7,tx:(u,e,q)=>Math.abs(e)<.45&&q<.8&&Math.floor(u*.7)%2?v.glow:null});
    const r=smR('#5a5468','#120c1c','#e8e4ff');M.ds([[6,-5.6,.5],[3.6,-3.2,1],[2.8,0,1.5],[3.6,3.2,1],[6,5.6,.5]],r,{rand:1,h:.62});M.dk(3.2,0,1.8,1.8,smR('#a8d840','#1c3010','#ffffff'),{rand:1,h:.62});M.dl(2,-1.2,4.4,1.2,'#16200c');smGriff(M,'#2a2034',r,1.4);vwKetteD(M,-6,1.4)},
  vwlilie(M,v){smSchaft(M,'#4a4a58',2,smR('#8a8c9c'));const w=smR('#e8ecfa','#3a4468','#ffffff'),l=smR('#4a6a5a','#101c20','#b8ffe0');M.s([[3.5,9,.7],[0,6.6,1.4],[-3.4,8.6,.4]],l,{rand:1,h:.62});M.s([[3.5,12,.7],[7,9.6,1.4],[10.4,12,.4]],l,{rand:1,h:.5});
    for(const[a,b,c,d]of[[9.6,-3.6,12.4,.6],[-2.6,-3.6,-5.4,.6],[8.6,-9,11.6,-11],[-1.6,-9,-4.6,-11],[3.5,-10,3.5,-16]])M.s([[3.5,-1,1.5],[a,b,2],[c,d,.4]],w,{rand:1,h:a<3.5?.66:.54});M.k(3.5,-3.4,2.4,2.4,smR('#a8c8d8','#2a3a5a','#ffffff'),{rand:1,h:.6});
    for(const[x,y]of[[1,-8],[3.5,-9],[6,-8]]){M.ln(3.5,-4,x,y,'#b8ffe8');M.k(x,y,.8,.8,smR(v.glow,'#1a6a5a','#ffffff'),{h:.66})}M.p(3,-4,'#1a2438',2,2);vwKette(M,6.4,17,4)},
  vwwitwe(M,v){smStiel(M,23,'#2a1c20',smR('#5a5468'));const o={edge:'#ff5a64',tx:(x,y)=>gbZ(x>>1,y)>.8?-.2:0};smBlatt(M,16.6,-1,11,9,'#4a4452',o);smBlatt(M,16.6,1,8,7,'#4a4452',o);
    for(const s of[-1,1])M.ds([[16.6,s,2.2],[16.6,s*5,1.7],[16.6,s*7,1.9]],smR('#4a4452'),{rand:1,h:s<0?.62:.52});for(const s of[-1,1])for(const u of[12.4,20.8])M.ds([[u,s*7,.8],[u+(u>16?2.6:-2.6),s*9.4,.4]],smR('#6a6474'),{rand:1,h:.66});M.dk(16.6,0,2.8,2.6,smBein,{rand:1,h:.6});for(const b of[-1,1])M.dk(17,b*1.1,.75,.75,'#1a0610');M.dp(17,-1.1,v.glow);M.dp(17,1.1,v.glow);M.ds([[22.4,0,1.2],[27,0,.4]],smR('#6a6474'),{rand:1,h:.64});
    for(const u of[9,6.4])M.ds([[u,-1.3,.6],[u,1.3,.6]],smR('#a8202f'));vwKetteD(M,-6,1.6)},
  vwmeineid(M,v){smSchaft(M,'#e4dcc4',2,smGold);for(let y=8;y<16;y+=3)M.p(3+(y%2),y,'#8a1a24',1,2);
    // eine Seite gold und heil, die andere schwarz und gesplittert
    const h=smR('#f0d890','#6a4414','#ffffff'),d=smR('#2c2430','#08040c','#a08898');M.v([[3.5,0],[.4,-1],[-1.4,-7],[.8,-13],[3.5,-20]],h,{rand:1,h:.66});M.v([[3.5,0],[6.6,-1],[8.4,-5],[6.6,-7.4],[8,-10],[5.4,-12],[5.6,-15],[3.5,-20]],d,{rand:1,h:.52});M.ln(3,-18,3,-1,'#fff8d8');for(const[x,y]of[[4,-15],[5,-12],[4,-10],[5,-7],[4,-5],[5,-3]])M.p(x,y,v.glow);
    M.s([[3.5,.6,1.4],[-1.4,0,1.1],[-3.4,-3,.4]],smGold,{rand:1,h:.62});M.s([[3.5,.6,1.4],[8.4,0,1.1],[10.4,3,.4]],d,{rand:1,h:.56});M.k(3.5,.6,1.5,1.5,smR('#d02838','#3a0410','#ffffff'),{rand:1,h:.62});vwKette(M,7,18,4)},
  vwgalgen(M,v){smKlinge(M,{L:23,hw:1.5,c:'#f0b830',edge:'#fffbe0',cv:0,mitte:q=>Math.sin(q*5)*.9,tx:(u,e,q)=>q<.8&&q>.1&&Math.abs(e)<.5&&Math.floor(u)%3===0?'#8a4a10':null});M.ds([[5.8,-4.4,.4],[3.4,-2.8,.9],[2.9,0,1.3],[3.4,2.8,.9],[5.8,4.4,.4]],smGold,{rand:1,h:.62});M.dk(3,0,1.6,1.6,smR('#ffe07a','#6a3a08','#ffffff'),{rand:1,h:.66});M.dl(2.4,-.6,3.6,.6,'#6a3a08');
    // Schlinge am Knauf
    smGriff(M,'#4a2418',smGold);const s=smR('#c8a878','#4a2e1c','#fff4d8');for(let i=0;i<10;i++){const a=i*Math.PI/5;M.dk(-9.6+Math.cos(a)*2.6,.6+Math.sin(a)*2.2,.7,.7,s,{h:.6})}M.ds([[-5,.2,.7],[-7,.4,.8]],s,{rand:1})},
  vwmohn(M,v){smSchaft(M,'#3a4a34',2,smR('#6a5a80'));const r=smR('#d8283c','#4a0420','#ffb8c0'),l=smR('#5a7a4a','#14200f','#d8f0a8');M.s([[3.5,8,.7],[-.4,6.4,.9],[-2.8,8.4,.4]],l,{rand:1,h:.6});M.s([[3.5,3,.7],[7.6,.6,.7],[8.6,-3,.7]],l,{h:.52});M.k(8.8,-4.4,1.7,2.1,l,{rand:1,h:.56});M.p(8,-7,l[5],3,1);
    M.k(-.6,-5.4,3.6,3.4,r,{rand:1,h:.62});M.k(6,-7.4,3.4,3.2,r,{rand:1,h:.52});M.k(2.4,-9.6,3.6,3.2,r,{rand:1,h:.58});M.k(3,-4,3.6,3,r,{rand:1,h:.66});M.k(2.8,-6.4,1.7,1.7,smR('#1c1024','#08040c','#8a6ab0'),{rand:1,h:.6});for(let i=0;i<8;i++){const a=i*Math.PI/4;M.p(2.8+Math.cos(a)*2.8,-6.4+Math.sin(a)*2.6,i%2?v.glow:'#f0e0ff')}
    for(const[x,y]of[[-3,-12],[8,-13],[1,-15]])M.p(x,y,v.glow);vwKette(M,6.4,17,4)},
  vwauge(M,v){smSchaft(M,'#3a2438',1,smR('#8a7a9a'));const r=smR('#5a3454','#14081c','#d8a0d0');M.s([[3.5,4,1.4],[0,0,1.4],[-2.4,-5,1.1],[-.6,-10,.8]],r,{rand:1,h:.62});M.s([[3.5,4,1.4],[7.4,-1,1.4],[9.6,-6,1.1],[7.4,-11,.8]],r,{rand:1,h:.5});M.s([[3.5,3,1.4],[3.8,-3,1.3],[3.2,-13,.7]],r,{rand:1,h:.56});
    [[3.4,-5,2.9,'#ffd060'],[-2.6,-5.4,1.7,'#8ad86a'],[9.4,-6.4,1.7,'#ff6a5a'],[-.8,-11,1.4,'#ffd060'],[7.6,-12,1.4,'#8ac8ff'],[3.2,-14.6,1.5,'#d08aff'],[4.4,2.6,1.4,'#ff9a4a']].forEach(([x,y,q,c],i)=>{M.k(x,y,q,q*.86,smR('#f0e8d4','#6a4a5a','#ffffff'),{rand:1,h:.64});const w=q>2?2:1,px=Math.round(x-w/2-.4),py=Math.round(y-w/2);M.p(px-(q>2?1:0),py,c,w+(q>2?1:0),w);M.p(px,py,'#1a0610',1,w)});vwKette(M,6.6,17,4)},
  vwbefehl(M,v){smKlinge(M,{L:32,hw:2.2,c:'#8a90a0',edge:'#ffffff',spitz:.93,form:(q,u)=>1-(gbZ(Math.floor(u*.8),7)>.78?.3:0),tx:(u,e,q,w)=>q>.12&&q<.74&&Math.abs(e)<.9?(['#ffb070',null,'#ff7a3a',null,null][Math.floor(u*1.1)%5]):e>w-1.1&&gbZ(Math.floor(u),4)>.7?'#5a3428':null});
    const m=smR('#6a5a4a','#1a100c','#f0d8b0');SM_HEFT.wide(M,m);M.dk(3.2,0,1.6,1.6,smR('#a8202f','#2a0410','#ffc0b0'),{rand:1,h:.62});
    // Rest einer Fahne am Heft
    M.ds([[2.4,2.6,1.1],[-.6,5.4,1.3],[-4.6,6.4,.9],[-7.6,8.4,.4]],smR('#8a2028','#2a0410','#ffa090'),{rand:1,h:.62});smGriff(M,'#3a2a24',m,1.4);vwKetteD(M,-6,-.6)}
});
Object.assign(SE_MEHR,{
  vwblut:{vorn(M,v){const r=smR('#3a2030','#0c0410','#c88a9a');for(const[a,x,y]of[[-9,10,-15],[-6,12,-9],[-3,9.6,-2]])M.s([[4.4,a,1.3],[(4.4+x)/2+.6,(a+y)/2,1.1],[x,y,.4]],r,{rand:1,h:.6});M.k(3.5,-6.2,2,2.2,smR('#e02038','#3a0410','#ffd0d0'),{rand:1,h:.64});M.p(3,-7,'#ffffff');for(const[x,y]of[[-6,4],[-11,8],[-2,1]])M.k(x,y,.8,1.3,smR('#d01830'),{h:.62});vwKette(M,1.4,25,3)}},
  vwzwist:{hinten(M,v){// zweites, helles Blatt nach hinten
    const r=smR('#e4e8f0');for(let i=0;i<17;i++){const q=i/17,o=-9-9*q*(1-q)*1.6+q*q*9,w=Math.max(.6,4.4*(1-q*q));for(let y=0;y<w;y++)M.p(4+i,Math.round(o+y),y<1?r[5]:y>w-1.2?r[6]:r[3])}},
    vorn(M,v){M.k(3.5,-6.2,2.3,2.3,smR('#a8d840','#1c3010','#ffffff'),{rand:1,h:.62});M.ln(2,-8,5,-4,'#16200c');vwKette(M,1.4,25,3)}}
});
SENSE.blutzoll={v:{t:'sense',c:'#a01828',bis:'#4a0814',edge:'#ffb0b8',l:25,b:7,h:5,f:11,zahn:1,s:'#241018',g:SE_NACHT,rune:'#ff4a5a',m:'vwblut',dorn:0,fx:'#ff4a5a',glow:'#ff5a6a'}};
SENSE.zwietracht={v:{t:'sense',c:'#2a2438',edge:'#b8e860',l:24,b:6,h:5,f:10,s:'#3a3444',g:SE_STAHL,rune:'#c8f070',m:'vwzwist',dorn:0,fx:'#c8f070',glow:'#c8f070'}};

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{'Blutzoll':'Blood Toll','Zwietracht':'Discord','Totenlilie':'Grave Lily','Witwenmacher':'Widowmaker','Meineid':'False Oath','Galgengold':'Gallows Gold','Schlafmohn':'Sleeping Poppy','Siebenauge':'Seven Eyes','Letzter Befehl':'Last Order','Kettenbiss':'Chainbite'});
{const o={};for(const id in VW){const V=VW[id];o[V.d[0]]=V.d[1];o[V.ort[0]]=V.ort[1];o[V.zettel[0]]=V.zettel[1];for(const z of[V.szene,V.szeneH,V.szeneT])for(const[,de,en]of z||[])o[de]=en}
 wrEN({...o,
  'Eine schwarze Truhe, mit Ketten umwickelt. Auf dem Deckel klebt ein Zettel mit dem Stempel des Ordens.':'A black chest wrapped in chains. On the lid is a note with the Order’s stamp.',
  'Der Orden hat sie weggesperrt, damit sie keinem Bösen in die Hände fällt.':'The Order locked it away so it wouldn’t fall into evil hands.',
  'Der Orden hat also auch das hier weggesperrt. Und einen Zettel drangeklebt.':'So the Order locked this away, too. And stuck a note on it.',
  'Die Ketten lösen?':'Undo the chains?','Ketten lösen':'Undo the chains','Finger weg':'Leave it alone',
  'Die Ketten fallen. Einen Moment lang ist es sehr still.':'The chains fall. For a moment, everything is very quiet.',
  'In guten Händen wird auch so etwas zu Licht.':'In good hands, even something like this turns to light.',
  'Verbotene Waffen':'Forbidden Weapons',
  'Sie sind viel stärker als jede andere Waffe und werden mit jedem Kapitel stärker. Kein Schmied kann sie verbessern.':'They are far stronger than any other weapon and grow stronger with every chapter. No smith can improve them.',
  'Dafür liegt auf jeder ein Fluch. Er wirkt nur, solange du die Waffe trägst. Du kannst sie jederzeit wieder ablegen.':'In return, each one carries a curse. It only works while the weapon is equipped. You can put it away at any time.',
  'Im ganzen Land liegen zehn davon.':'There are ten of them across the land.',
  'Ein Buch, an das Pult gekettet: „Verzeichnis der verbotenen Waffen. Nur für den Hohepriester.“':'A book chained to its lectern: “Register of Forbidden Weapons. For the High Priest only.”',
  'Es liegt offen da. Dann darf ich es auch lesen.':'It’s lying open. So I’m allowed to read it.',
  'Verzeichnis der verbotenen Waffen':'Register of Forbidden Weapons',
  'Verbotene Waffen: Im Archiv unter der Kathedrale von Aurenhall soll ein Verzeichnis liegen.':'Forbidden Weapons: there is said to be a register in the archive under Aurenhall Cathedral.',
  'Niemand setzt sich zu Kael ans Feuer. Alle sehen auf die Waffe.':'Nobody sits down with Kael by the fire. Everyone is looking at the weapon.',
  'Verbotenes Wissen':'Forbidden Knowledge','Finde alle zehn verbotenen Waffen.':'Find all ten forbidden weapons.',
  'Kein Schmied fasst diese Waffe an. Sie wird von allein stärker, mit jedem Kapitel.':'No smith will touch this weapon. It grows stronger by itself, with every chapter.'})}
fRegel('{0} hört nicht mehr!','{0} won’t listen anymore!');
fRegel('Der Hieb streift auch {0}!','The blow catches {0}, too!');
fRegel('Der Schlafmohn summt. {0} schläft ein.','The Sleeping Poppy hums. {0} falls asleep.');
fRegel('Verbotene Waffen ({0}/{1}): {2}. {3}.','Forbidden Weapons ({0}/{1}): {2}. {3}.');
