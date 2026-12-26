// Sunseal · Zwischenkapitel „Getrennte Wege“: Eine Nacht in der Dornenklamm, in der die Gefährten ohne Kael entscheiden
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach barbier.js, vor start.js).
/* David, 26.12.2026: Ab einem Punkt trennt sich die Gruppe und muss ohne Kael Entscheidungen treffen, die Folgen haben.
   Beginn: nach dem Steinwächter, vor der alten Höhle. Kael stürzt ab, danach spielt man nacheinander Brann, Cassian und Lyra.
   Benutzt das Gerüst von Tareks Zwischenkapitel (S.tt: kein Menü, eigene Gruppe). S.nk = laufender Teil (1 Brann, 2 Cassian, 3 Lyra).
   Flags: nkT nächster Teil (auch zum Fortsetzen nach dem Laden), nkDone 1 gespielt / 2 übersprungen, nkDabei 1 Cassian war in Kaels Gruppe,
   nkA Arndt 1 gerettet / 2 ertrunken, nkC Cassian 1 Höhle verraten / 2 gelogen / 3 verweigert, nkVerr 1 verweigert, aber die Karte verloren,
   nkF die neun aus der Höhle 1 geblieben / 2 über die Berge / 3 gefangen / 4 aus den Zellen befreit,
   nkWunde 1 Kael ist verletzt, bis das Siegel fällt, nkSag 1 Brann sagt die Wahrheit / 2 er schweigt, nkRot 1 Rotger ist besiegt. */
const NK_WUNDE=.9; // so viel LP bleiben Kael mit der Wunde

/* ---------- Neue Gesichter ---------- */
Object.assign(LK,{
  arndt:{hair:'#7a4a28',hs:'short',beard:'#7a4a28',skin:'#dca882',a:{t:'tunic',c:'#5a6a4a',trim:'#8a7a4a'},cape:'#4a4232',legs:'#4a3a2c'},
  roswitha:{hair:'#c4bcb4',hs:'long',fem:1,skin:'#dcb498',a:{t:'robe',c:'#6a4a3c',trim:'#b08a5a',sash:'#8a6a4a'},w:{t:'stock'}},
  rotger:{hair:'#3a3034',hs:'short',skin:'#dcb8a0',a:{t:'robe',c:'#5a1420',trim:'#e0c070',sash:'#1c1418'},cape:'#2a1016',w:{t:'stab',c:'#3a2618',o:'#ff8a3a'}},
  utz:{hair:'#d8a860',hs:'short',skin:'#f4ceb0',a:{t:'kette',c:'#9aa0b0',trim:'#2b49b8',tab:'#2b49b8'},w:{t:'speer',c:'#c0c4d0'},legs:'#4a4e64'},
  thea:{hair:'#8a4a34',hs:'long',fem:1,skin:'#e8bc9c',a:{t:'robe',c:'#d8d4cc',trim:'#8a3a34',sash:'#8a3a34'}}
});
Object.assign(NF,{
  arndt:{f:'wirr',bart:'voll',auge:'klar',iris:'#5a7a4a',breit:1,schal:'#6a5a3a'},
  roswitha:{f:'dutt',auge:'klein',iris:'#6a6a8a',alt:2,schal:'#8a5a4a'},
  rotger:{f:'kurz',auge:'schmal',iris:'#c07a3a',narbe:1,braue:1.2,kette:'#e0c070'},
  utz:{f:'locken',auge:'rund',iris:'#5a90b0',freck:1},
  thea:{f:'dutt',auge:'klar',iris:'#5a6a4a'}
});
for(const id of['arndt','roswitha','rotger','utz','thea'])nfAnmelden(id);
Object.assign(PORT,{Arndt:'arndt',Roswitha:'roswitha','Inquisitor Rotger':'rotger','Knappe Utz':'utz','Feldscherin Thea':'thea'});

/* ---------- Zustand ---------- */
const nkGruppe=()=>S.ttP||S.party;                          // Kaels Gruppe, auch während sie getrennt ist
const nkMit=id=>nkGruppe().some(m=>m.id===id);
const nkWissen=()=>S.flags.nkC===1||!!S.flags.nkVerr;       // kennt der Orden die Höhle?
const nkFaellig=()=>{const f=S&&S.flags;return !!f&&!S.tt&&!S.rb&&!S.auR&&S.map==='klamm'&&!!f.stein&&!f.hoehle&&!f.endB&&!f.route&&!f.nkDone&&!f.nkT};
// Wer nicht in Kaels Gruppe ist, spielt als Kopie mit: Stufe höchstens eine unter dem Schnitt, der eigene Stand bleibt, wie er war
function nkGast(id){
  const alt=id==='lyra'?S.lyraM:id==='brann'?(S.away&&S.away.brann)||S.brannM:id==='cassian'?(S.away&&S.away.cassian)||S.cassianM:null;
  const m=alt?JSON.parse(JSON.stringify(alt)):mkMember(id),g=nkGruppe();
  for(const k of['jit','flash','hurtT'])delete m[k];
  m.lv=Math.max(m.lv,Math.round(g.reduce((a,x)=>a+x.lv,0)/g.length)-1);return m;
}
const nkHeld=id=>nkGruppe().find(m=>m.id===id)||nkGast(id);
function nkParty(t){
  if(t===2)return[nkHeld('cassian'),...(nkMit('ivette')?[nkHeld('ivette')]:[])];
  if(t===3)return[nkHeld('lyra'),...(nkMit('morla')||!S.flags.morlaGone?[nkHeld('morla')]:[])];
  return[nkHeld('brann'),...nkGruppe().filter(m=>!['kael','brann','cassian','ivette','morla','lyra'].includes(m.id))];
}
// Laden während der Nacht: Kaels Stand kommt zurück, und der laufende Teil beginnt noch einmal (nkT)
{const alt=ttRueck;ttRueck=function(s){
  if(!s.nk)return alt(s);
  const pf=s.flags.ttPflicht,r=alt(s);r.nk=0;r.flags={...r.flags,ttPflicht:pf};return r}}
{const alt=onStep;onStep=async function(){
  if(S.flags.nkT&&!S.flags.nkDone&&!S.tt&&!S.rb&&mode==='walk')return nkTeil(S.flags.nkT);
  if(nkFaellig()&&mode==='walk')return nkBeginn();
  return alt();
}}
{const alt=bossStein;bossStein=async function(){await alt();if(nkFaellig())await nkBeginn()}}
{const alt=nightA;nightA=function(){return S&&S.nk?(S.map==='tt_hoehle'?0:.4):alt()}}
// Es regnet, und wenn der Bach steigt, gewittert es
{const alt=wetterArt;wetterArt=function(k,...r){return S&&S.nk&&/klamm$/.test(k)?S.nk===1&&S.ttF&&S.ttF.pat?'gewitter':'regen':alt(k,...r)}}
{const alt=kapStand;kapStand=function(){return S&&S.nk?{kopf:gT('Zwischenkapitel'),name:gT('Getrennte Wege')}:alt()}}
// Die Wunde aus der Klamm
{const alt=stats;stats=function(m){const s=alt(m),f=S&&S.flags;
  if(m&&m.id==='kael'&&f&&f.nkWunde&&!f.endB&&!f.lichtWeg&&!f.endA)s.mhp=Math.max(1,Math.round(s.mhp*NK_WUNDE));return s}}

/* ---------- Karten: dieselben Orte bei Nacht ---------- */
MAPS.tt_klamm={name:'Dornenklamm · in derselben Nacht',bg:MAPS.klamm.bg,rows:[...MAPS.klamm.rows],exits:[]};
// Der Baum bei (26,15) sperrt sonst das Ufer im Osten, an dem Kael hängt
MAPS.tt_klamm.rows[15]=MAPS.tt_klamm.rows[15].replace(/^(.{26})T/,'$1.');
MAPS.tt_hoehle={name:'Alte Höhle · in derselben Nacht',bg:MAPS.hoehle.bg,rows:MAPS.hoehle.rows,exits:[]};
// Die Höhle sieht aus wie im Finale (js/finalhoehle.js)
for(const L of[LS_KARTE,LS_NACH,LS_LEBEN])L.tt_hoehle=L.hoehle;
SOLL_LV.tt_klamm=SOLL_LV.klamm;SOLL_LV.tt_hoehle=SOLL_LV.klamm;

/* ---------- Ablauf ---------- */
async function nkBeginn(){
  const f=S.flags;
  if(S.ng>0&&await ask('Neues Spiel+: Das Zwischenkapitel „Getrennte Wege“ spielen?',['Spielen','Überspringen'])===1){f.nkDone=2;save();return}
  await sz('nkSturz');sfx('hit');
  await nkTeil(1);
}
const NK_START={1:['tt_klamm',20,19,0,'Brann'],2:['tt_klamm',6,12,0,'Cassian'],3:['tt_hoehle',11,14,0,'Lyra']};
async function nkTeil(t){
  const f=S.flags;
  await fadeTo(1,700);
  if(!S.nk){S.ttRet={map:S.map,x:S.x,y:S.y,dir:S.dir};S.ttP=S.party;S.ttSeal=S.seal;S.ttClk=S.clk||0;f.nkDabei=has('cassian')?1:0}
  if(t>3)return nkSchluss();
  const[map,x,y,dir,wer]=NK_START[t];
  f.nkT=t;S.party=nkParty(t);S.nk=t;S.tt=1;S.ttF={};S.seal=t===2;S.clk=(S.ttClk-S.ttClk%DAYN)+245;healAll();
  await kapKarte(gT('Zwischenkapitel'),gT('Getrennte Wege'),0,wer);
  S.map=map;placePlayer(x,y);S.dir=dir;mode='walk';BGM=null;
  await fadeTo(0,700);toast(MAPS[map].name);
  if(t===1&&!f.h_nk){f.h_nk=1;await info(`<h3>${esc(gT('Getrennte Wege'))}</h3><p>${esc(gT('Eine Nacht lang spielst du die Gefährten, ohne Kael. Was sie entscheiden, gilt, auch später noch.'))}</p><p>${esc(gT('Folge dem goldenen Pfeil. Ein Menü gibt es hier nicht.'))}</p>`)}
  await sz('nkStart'+t);
}
async function nkSchluss(){
  const f=S.flags,r=S.ttRet;
  S.party=S.ttP;S.seal=S.ttSeal;S.clk=(S.ttClk-S.ttClk%DAYN)+DAYN+10;
  S.tt=0;S.nk=0;S.ttF=null;S.ttP=null;S.ttRet=null;S.ttSeal=null;S.ttClk=null;S.vis=(S.vis||[]).filter(k=>!k.startsWith('tt_'));
  // Wer zuerst Arndt aus dem Wasser holt, lässt Kael warten. Nur die Feldscherin des Ordens kann das noch richten.
  f.nkWunde=f.nkA===1&&f.nkC!==1?1:0;
  f.nkT=0;f.nkDone=1;healAll();
  S.map=r.map;placePlayer(r.x,r.y);S.dir=r.dir||0;mode='walk';BGM=null;
  await fadeTo(0,900);
  await sz('nkMorgen');
  if(has('brann')){
    await sz('nkFrage');
    const w=await ask('Was sagt Brann?',['„Ja. Einen Mann.“','„Nur das Wasser.“']);
    f.nkSag=w+1;await sz('nkSag'+(w+1));
  }else await sz('nkSpuren');
  await sz('nkWeiter');
  if(f.nkWunde){const m=S.party.find(m=>m.id==='kael');if(m)m.hp=Math.min(m.hp,stats(m).mhp);await Nar('Kael ist verletzt: 10 % weniger LP, bis jemand die Wunde versorgt.')}
  save();tbCheck();
}

/* ---------- Ziele ---------- */
{const alt=ttGoal;ttGoal=function(){return S.nk?nkGoal():alt()}}
function nkGoal(){
  const F=S.ttF||{},map=S.map,z=(id,t)=>({map,id,t});
  if(S.nk===1){
    if(!F.spur)return z('nkspur','Nach Spuren von Kael suchen');
    if(!F.pat)return z('nkpat','Den Rittern im Westen in den Weg treten');
    return z('','Kael im Osten oder den Mann im Westen retten');
  }
  if(S.nk===2){
    if(!F.utz)return z('nkutz','Mit dem Knappen am Feuer sprechen');
    if(!F.thea)return z('nkthea','Die Feldscherin um Hilfe bitten');
    return z('nkrotger','Mit Inquisitor Rotger sprechen');
  }
  if(!F.hanne)return z('nkhanne','Nach Hanne sehen');
  if(!F.spalt)return z('nkspalt','Durch den Felsspalt am Ausgang der Kammer sehen');
  return z('nkroswitha','Mit Roswitha sprechen');
}

/* ---------- Figuren ---------- */
// Wer im Wasser hängt oder verletzt am Boden sitzt: Die Figur steckt halb in der Flut oder unter einer Decke
function nkHalb(lk,x,y,tief,flip){
  g.save();g.beginPath();g.rect(x-8,y-24,32,24+16-tief);g.clip();
  figLicht({...lk,w:null,fr:0,eye:now%4200<2600?'closed':'open'},x,y-8+tief-3,1,{side:true,flip});g.restore();
}
function nkFlut(lk,flip){return(x,y)=>{
  const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},t=now/260;
  for(let j=0;j<26;j++){const q=j/25,w=Math.round(34*Math.sqrt(Math.max(0,1-(q*q)))+Math.sin(j*1.7+t*.6)*2);R(8-w,-10+j,w*2,1,j>22?'#5a7ab8':j%5===0?'#3a5a9c':'#2c4684')}
  R(-9,2,7,3,'#1a1020');R(-22,1,40,4,'#1a1020');R(-21,2,38,2,'#6a4a2c');R(-21,2,38,1,'#8a6640');
  nkHalb(lk,x,y,8,flip);
  R(-4,8,24,2,'#2c4684');for(let i=0;i<9;i++){const a=((i*13+t*7)%64)-26,b=-7+(i*5)%20;R(Math.round(a),b,5+i%3,1,i%3?'#7a9ad0':'#d8e6f8')}
  R(-1+Math.round(Math.sin(t)*1),8,18,1,'#d8e6f8')}}
function nkDecke(lk){return(x,y)=>{
  const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};gshadow(x,y);nkHalb(lk,x,y,5);
  R(-1,8,20,8,'#1a1020');R(0,9,18,6,'#7a4a3a');R(0,9,18,1,'#a87050');R(4,9,1,6,'#c8a060');R(12,9,1,6,'#c8a060');R(15,12,6,3,'#1a1020');R(15,12,5,2,'#c8b08a')}}
// Der Felsspalt, durch den man in die Klamm sieht
function nkSpaltBild(x,y){y+=8;
  const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},f=nkWissen(),k=.6+.4*Math.sin(now/180);
  [[7,-15,2],[6,-13,4],[5,-10,5],[6,-7,5],[5,-4,6],[4,-1,6],[5,2,4]].forEach(([a,b,w])=>{R(a-1,b-1,w+2,4,'#1a1626');R(a,b,w,3,'#26345a')});
  R(7,-8,1,1,'#8a9cd0');R(8,-12,1,1,'#c8d4f4');if(f){g.globalAlpha=k;R(6,-3,1,2,'#ff9a3a');R(8,-2,1,2,'#ffc060');R(9,-5,1,2,'#ff9a3a');g.globalAlpha=1}}
{const alt=extraEnts;extraEnts=function(){return S&&S.nk?nkEnts():alt()}}
function nkEnts(){
  const F=S.ttF||{},f=S.flags,a=[],p=(id,x,y,o)=>a.push({id,x,y,...o});
  if(S.nk===1){
    if(!F.spur)p('nkspur',17,18,{item:1,talk:nkSpur});
    if(!F.pat){p('nkpat',12,18,{look:'inquis',talk:nkPatrouille});p('nkpat2',12,17,{look:'ritter',talk:nkPatrouille})}
    if(F.pat&&!F.wahl){
      const k=nkGruppe().find(m=>m.id==='kael');
      const lk=lookOf(k||mkMember('kael'));p('nkkael',29,15,{lk,bild:nkFlut(lk,1),talk:nkKael});p('nkarndt',3,15,{look:'arndt',bild:nkFlut(LK.arndt),talk:nkArndt})}
  }
  if(S.nk===2){
    p('nkfeuer',11,6,{fire:1,talk:()=>Nar('Das Feuer brennt hoch. Hier muss sich niemand verstecken.')});
    p('nkzelt',7,6,{prop:'zelt',b:2,talk:()=>Nar('Ein Zelt des Ordens. Die Schnüre sind auf den Finger genau gespannt.')});p('nkzelt2',8,6,{spot:1,talk:()=>Nar('Ein Zelt des Ordens. Die Schnüre sind auf den Finger genau gespannt.')});
    for(const x of[17,18])p('nkfass'+x,x,7,{prop:'tvfass',talk:()=>Nar('Ein Fass Pech. Es ist noch warm.')});
    p('nkutz',11,8,{look:'utz',talk:nkUtz});p('nkthea',14,8,{look:'thea',talk:nkThea});p('nkrotger',15,6,{look:'rotger',talk:nkRotger});
    p('nkwache',17,5,{look:'ritter',talk:()=>say('Ordensritter','Zwanzig Mann für ein Loch im Boden. Ich habe schon größere Löcher für weniger Leute gesehen.')});
  }
  if(S.nk===3){
    p('nkherd',7,13,{fire:1,talk:()=>Nar('Morlas Kessel. Haferbrei, wie jeden Tag.')});
    p('nkmila',9,15,{look:'mila',talk:()=>say('Mila','Ich bin nicht müde. Ich passe auf Hanne auf.')});
    p('nktomek',11,16,{look:'tomek',talk:()=>say('Tomek','Wenn der Ritter kommt, haue ich ihn. Mit dem Löffel.')});
    p('nkhanne',13,15,{look:'hanne',talk:nkHanne});
    p('nkroswitha',16,14,{look:'roswitha',talk:nkRoswitha});
    p('nkfl1',6,16,{look:'fluechtlingin',talk:()=>say('Flüchtende','Ich habe die Schuhe schon an. Seit drei Wochen.')});
    p('nkfl2',5,15,{look:'alter',talk:()=>say('Alter Mann','In Weidenau hatte ich zwei Kühe. Ich frage mich, wer sie jetzt melkt.')});
    if(f.nkA===1)p('nkarndt',10,13,{look:'arndt',bild:nkDecke(LK.arndt),talk:()=>say('Arndt','Der Axtmann hat nicht gefragt, wo wir sind. Er hat mich gebeten, es ihm nicht zu sagen.')});
    p('nkspalt',17,11,{bild:nkSpaltBild,talk:nkSpalt});
  }
  return a;
}

/* ---------- 1 · Brann: Kael oder der Mann im Wasser ---------- */
async function nkSpur(){S.ttF.spur=1;await sz('nkSpur')}
async function nkPatrouille(){
  const F=S.ttF;if(!F.spur)return sz('nkPatFern');
  await sz('nkPat');
  const res=await battle(S.party.length>1?['inquis','ritter','ritter']:['inquis','ritter'],{safe:1,noFlee:1,intro:'Brann hebt die Axt!'});
  F.pat=1;healAll();await sz(res==='win'?'nkPatWin':'nkPatLos');await sz('nkFlut');
}
async function nkKael(){
  await sz('nkKael');
  if(await ask('Was tut Brann?',['Kael herausziehen','Erst zu dem Mann im Westen'])!==0)return;
  S.ttF.wahl=1;S.flags.nkA=2;await sz('nkZuKael');await nkTeil(2);
}
async function nkArndt(){
  await sz('nkArndt');
  if(await ask('Was tut Brann?',['Den Mann herausziehen','Erst zu Kael im Osten'])!==0)return;
  S.ttF.wahl=1;S.flags.nkA=1;await sz('nkZuArndt');await nkTeil(2);
}

/* ---------- 2 · Cassian: Was erfährt der Orden? ---------- */
async function nkUtz(){const F=S.ttF;if(F.utz)return sz('nkUtz2');F.utz=1;await sz('nkUtz')}
async function nkThea(){const F=S.ttF;if(F.thea)return sz('nkThea2');F.thea=1;await sz('nkThea')}
async function nkRotger(){
  const F=S.ttF,f=S.flags;if(!F.utz||!F.thea)return sz('nkRotger0');
  await sz('nkRotger');
  const w=await ask('Was sagt Cassian?',['Ihm die Höhle zeigen','Ihm einen falschen Weg zeigen','Den Befehl verweigern']);
  f.nkC=w+1;f.nkVerr=0;f.nkDrache=f.wa_vharn?0:1;
  if(w===0){await sz('nkVerrat');S.items.trank=(S.items.trank||0)+3;await Nar('Erhalten: 3 Heiltränke.');addRuf('ruf_orden',1)}
  else if(w===1)await sz('nkLuege');
  else{
    await sz('nkNein');
    const res=await battle(S.party.length>1?['inquis','ritter','ritter']:['inquis','ritter'],{safe:1,noFlee:1,intro:'Die Vorhut umstellt Cassian!'});
    if(res!=='win')f.nkVerr=1;
    healAll();await sz(res==='win'?'nkNeinWin':'nkNeinLos');addRuf('ruf_orden',-1);
  }
  await nkTeil(3);
}

/* ---------- 3 · Lyra: bleiben oder gehen ---------- */
async function nkHanne(){const F=S.ttF;if(F.hanne)return say('Hanne','Mir ist warm. Darf ich trotzdem die Decke behalten?');F.hanne=1;await sz('nkHanne')}
async function nkSpalt(){S.ttF.spalt=1;await sz('nkSpalt')}
async function nkRoswitha(){
  const F=S.ttF,f=S.flags;if(!F.hanne||!F.spalt)return sz('nkRoswitha0');
  await sz('nkRoswitha');
  const w=await ask('Was entscheidet Lyra?',['Alle bleiben zusammen','Die neun gehen heute Nacht']);
  if(w===1){f.nkF=nkWissen()?3:2;await sz(f.nkF===2?'nkGehenFrei':'nkGehenFang')}
  else if(!nkWissen()){f.nkF=1;await sz('nkBleiben')}
  else{
    await sz('nkUeberfall');
    const res=await battle(has('morla')?['ritter','inquis']:['ritter'],{safe:1,noFlee:1,intro:'Der Orden dringt in die Höhle ein!'});
    healAll();f.nkF=res==='win'?1:3;await sz(res==='win'?'nkGehalten':'nkVerloren');
  }
  await nkTeil(4);
}

/* ---------- Folgen in der alten Höhle ---------- */
const nkDa=()=>!!S&&S.flags.nkDone===1;
{const alt=onEnter;onEnter=async function(){
  const neu=S.map==='hoehle'&&!S.flags.hoehle,r=await alt();
  if(neu&&nkDa())await sz('nkHoehle');return r}}
{const alt=finale;finale=async function(){if(nkDa())await sz('nkFinale');return alt()}}
{const alt=endingB;endingB=async function(){const r=await alt();if(nkDa()){await sz('nkOhneSiegel');save()}return r}}
// Wer in der Klamm für die Höhle gelogen oder sich geweigert hat, geht jetzt nicht zu Magnus
{const alt=cassianEntscheidet;cassianEntscheidet=async function(rc){
  const f=S.flags;if(!has('cassian')||!nkDa()||!f.nkDabei)return alt(rc);
  await sz('nkCassian');return alt(f.nkC>1?99:rc)}}
async function nkGeschenk(k,ding,n,erst,dann,wer){
  if(S.flags[k])return say(wer,dann);
  S.flags[k]=1;await say(wer,erst);S.items[ding]=(S.items[ding]||0)+n;sfx('ok');await Nar(`Erhalten: ${IT[ding].n} ×${n}`);save()}
{const alt=extraEnts;extraEnts=function(){
  const a=alt();if(!nkDa()||S.tt||S.rb||S.map!=='hoehle'||S.flags.route||S.flags.lichtWeg)return a;
  const f=S.flags,sl=S.seal,p=(id,x,y,o)=>a.push({id,x,y,shadow:sl,...o});
  if(f.nkA===1)p('nkarndt',15,14,{look:'arndt',...(sl?{}:{bild:nkDecke(LK.arndt)}),talk:f.endB?()=>nkGeschenk('nkGabeA','feder',2,'Ich kann noch nicht laufen, aber packen kann ich. Nehmt das mit.','Hanne hat meine Schiene bemalt. Es soll ein Pferd sein.','Arndt'):null});
  if(f.nkF===1){
    p('nkroswitha',7,14,{look:'roswitha',talk:f.endB?()=>nkGeschenk('nkGabeW','aether',2,'Das hier wollte ich nie brauchen. Jetzt brauchst du es dringender.','Wir sind noch neun. Ich habe eben erst gezählt.','Roswitha'):null});
    p('nkfl1',18,15,{look:'fluechtlingin',talk:f.endB?()=>say('Flüchtende','Drei Wochen lang hatte ich die Schuhe an. Heute Nacht ziehe ich sie aus.'):null});
    p('nkfl2',5,15,{look:'alter',talk:f.endB?()=>say('Alter Mann','Du hast mich angesehen. Eben. Das war das erste Mal, oder?'):null})}
  return a}}
// Kennt der Orden die Höhle, wartet Rotger am Ausgang. Lyra kämpft mit.
{const alt=hoehleExit;hoehleExit=async function(){
  if(nkDa()&&nkWissen()&&!S.flags.nkRot){
    healAll();save();await sz('nkRotAusgang');
    const neu=!has('lyra');if(neu)S.party.splice(1,0,nkGast('lyra'));
    try{await battle(S.party.length>2?['inquis','ritter','ritter']:['inquis','ritter'],{noFlee:1,intro:'Rotgers Männer greifen an!'})}
    finally{if(neu)S.party=S.party.filter(m=>m.id!=='lyra')}
    S.flags.nkRot=1;healAll();await sz('nkRotAusgang2');save()}
  return alt()}}

/* ---------- Folgen in der Kathedrale ---------- */
{const alt=brannReturn;brannReturn=async function(){const weg=!has('brann');await alt();if(weg&&has('brann')&&nkDa())await sz('nkBrann')}}
{const alt=domHelfer;domHelfer=async function(){
  if(S.flags.domHilfe)return alt();
  await alt();const f=S.flags;if(!nkDa())return;
  if(f.nkC===2&&!f.nkRot){await sz('nkRotDom');await battle(['inquis','ritter','ritter'],{noFlee:1,intro:'Rotger will seine Rache!'});f.nkRot=1;await sz('nkRotDom2')}
  if(f.nkC===3&&!f.nkVerr){await sz('nkUtzDom');S.items.trank=(S.items.trank||0)+3;await Nar('Erhalten: 3 Heiltränke.')}
  if(f.nkF===3){
    // Kommt der Alte Kreis zu Hilfe, öffnet er die Zellen ohnehin
    if(f.df1){f.nkF=4;await sz('nkZellenKreis')}
    else if(await ask('Aus dem Gang zu den Zellen hört man jemanden zählen. Bis neun, dann von vorn.',['Die Zellen öffnen','Weiter zu Aurelian'])===0){
      await battle(['inquis','ritter'],{noFlee:1,intro:'Die Kerkerwachen greifen an!'});f.nkF=4;await sz('nkZellen')}
    else await sz('nkZellenZu')}
  healAll();save();
}}

/* ---------- Abspann ---------- */
const NK_TAFEL={
 1:{n:'Neun Leute',ton:'tag',bg:['berge'],p:[['haus',190]],f:[['roswitha',120,'idle'],['fluechtlingin',80,'idle']],t:['Roswitha und ihre acht Leute erzählen bis heute von der Nacht, in der alle zusammenblieben. Es ist keine lange Geschichte. Keiner fehlt darin.','Roswitha and her eight still tell the story of the night they all stayed together. It isn’t a long story. Nobody is missing from it.']},
 2:{n:'Neun Leute',ton:'abend',bg:['berge'],p:[['haus',180]],f:[['roswitha',110,'idle']],t:['Roswitha kam mit acht Leuten über die Berge. Drüben bauten sie ein Haus, und die Stube wurde viel zu groß. Sie sagten, da kommen noch welche.','Roswitha crossed the mountains with eight others. On the far side they built a house with a room much too big for them. More are coming, they said.']},
 3:{n:'Neun Leute',ton:'nacht',p:[['burg',170]],t:['Neun Leute aus der Höhle blieben in den Zellen unter der Kathedrale. In den Büchern steht: neun Schatten, verwahrt. Mehr steht da nicht.','Nine people from the cave stayed in the cells beneath the cathedral. The books say: nine shadows, in custody. They say nothing more.']},
 '3auf':{n:'Neun Leute',ton:'morgen',p:[['burg',190]],f:[['roswitha',110,'idle']],t:['Als man die Zellen öffnete, waren neun Striche an der Wand, jeden Tag neu gezogen. Roswitha trat als Letzte ins Licht und zählte nach.','When the cells were opened, there were nine marks on the wall, drawn afresh every day. Roswitha was the last to step into the light. She counted again.']},
 4:{n:'Neun Leute',ton:'morgen',p:[['burg',190]],f:[['roswitha',110,'idle'],['alter',70,'idle']],t:['Kael hatte die Zellen geöffnet, bevor {er|sie} zu Aurelian ging. Roswitha zählte ihre Leute, einmal, zweimal. Neun. Sie zählt sie bis heute, jeden Abend.','The cells had been opened before Kael went on to Aurelian. Roswitha counted her people once, then twice. Nine. She still counts them, every evening.']},
 l1:{n:'Neun Leute',ton:'winter',bg:['berge'],p:[['kerze',150]],t:['Neun Leute waren bei Lyra geblieben, weil sie es für sicherer hielt. In Kaels Bericht stand: Nest geräumt.','Nine people had stayed with Lyra because she thought it was safer. Kael’s report read: nest cleared.']},
 l2:{n:'Neun Leute',ton:'nacht',bg:['berge'],p:[['haus',180]],f:[['roswitha',120,'idle']],t:['Neun Leute waren in der Nacht davor gegangen. Sie leben hinter den Bergen. Im Fenster steht eine Laterne, falls noch jemand nachkommt.','Nine people had left the night before. They live beyond the mountains. A lantern stands in the window, in case anyone else is coming.']},
 a1:{n:'Arndt',ton:'tag',bg:['huegel'],p:[['haus',190]],f:[['arndt',110,'idle'],['hanne',150,'victory',1,1.5]],t:['Arndt hinkt. Wenn man ihn fragt, erzählt er von einem Riesen mit einer Axt, der kein Geld wollte. Brann sagt, das müsse ein anderer gewesen sein.','Arndt walks with a limp. If you ask him, he tells you about a giant with an axe who didn’t want any money. Brann says it must have been somebody else.']},
 a1l:{n:'Arndt',ton:'nacht',p:[['haus',180,{w:44}]],f:[['brann',110,'idle']],t:['Brann fragte einmal, ob unter den Schatten einer mit geschientem Bein war. Kael wusste es nicht mehr.','Brann once asked whether one of the shadows had a splint on its leg. Kael couldn’t remember.']},
 a2:{n:'Der Stiefel',ton:'morgen',bg:['wald'],p:[['blumen',130]],t:['Am Bach in der Dornenklamm steht ein einzelner Stiefel auf einem Stein. Im Frühjahr wächst etwas darin. Niemand weiß, wer ihn dort hingestellt hat. Brann weiß es.','By the stream in the Thorn Gorge, a single boot stands on a rock. Something grows in it every spring. Nobody knows who put it there. Brann knows.']}
};
for(const k in NK_TAFEL)I18N_D[NK_TAFEL[k].t[0]]=NK_TAFEL[k].t[1];
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art);if(!nkDa())return T;
  const f=S.flags,l=art==='licht',neun=l&&f.nkF<3?'l'+f.nkF:f.nkF===3&&(art==='urteil'||art==='wandel')?'3auf':f.nkF,L=[neun,f.nkA===2?'a2':f.nkA===1?(l?'a1l':'a1'):''];
  T.splice(Math.max(0,T.length-1),0,...L.map(k=>NK_TAFEL[k]).filter(Boolean).map(t=>({...t,t:t.t[0]})));
  return T}}

/* ---------- Tagebuch und Gespräche unterwegs ---------- */
{const e={k:'nknacht',w:f=>f.nkDone===1,n:'Die fehlende Nacht',t:[
  ['Mir fehlt eine Nacht. Die anderen erzählen sie mir in drei Sätzen. Es war aber eine lange Nacht.','I’m missing a night. The others tell it to me in three sentences. But it was a long night.'],
  ['Mir fehlt eine Nacht. Ich habe jemanden rufen hören. Es klang nicht wie ein Schatten, und es klang auch nicht wie Wasser.','I’m missing a night. I heard someone calling. It didn’t sound like a shadow, and it didn’t sound like water either.'],
  ['In der Klamm haben die anderen eine Nacht lang ohne mich entschieden. Sie mussten dabei hinsehen. Ich lag im Gras.','In the gorge, the others spent a whole night deciding things without me. They had to look at what they were doing. I was lying in the grass.']]};
 for(const[d,x]of e.t)I18N_D[d]=x;TB.push({...e,t:e.t.map(x=>x[0])})}
{const neu=[
 {id:'nkseil',k:[3,4],frei:1,w:f=>f.nkC===1&&f.nkDabei,z:[
  ['C','Ich habe einen Ort gegen ein Seil getauscht.','I traded a place for a rope.'],
  ['B','War das Seil wenigstens gut?','Was it a good rope, at least?'],
  ['C','Wir haben es nicht einmal gebraucht.','We never even used it.']]},
 {id:'nkluege',k:[3,4],frei:1,w:f=>f.nkC===2&&f.nkDabei,z:[
  ['C','Brann. Wenn man gelogen hat, wie lange spürt man das?','Brann. After you’ve told a lie, how long do you feel it?'],
  ['B','Kommt drauf an. Für wen war sie?','Depends. Who was it for?'],
  ['C','Das weiß ich noch nicht.','I don’t know yet.']]},
 {id:'nkbefehl',k:[3,4],frei:1,w:f=>f.nkC===3&&f.nkDabei,z:[
  ['C','Ich habe jetzt keinen Rang mehr, Brann.','I don’t have a rank anymore, Brann.'],
  ['B','Gut. Dann kannst du ja das Holz holen.','Good. Then you can fetch the firewood.'],
  ['C','Das habe ich vorher auch schon gemacht.','I was already doing that before.']]}];
 for(const r of neu){for(const z of r.z)I18N_D[z[1]]=z[2];r.ids=[...new Set(r.z.map(z=>UW_WER[z[0]]))]}
 UW_REDEN.push(...neu)}

/* ---------- Texte: [wer, Deutsch, Englisch, nur wenn] ---------- */
const nkG=id=>()=>has(id),nkM=id=>()=>nkMit(id),nkW=(k,v)=>()=>S.flags[k]===v;
szNeu({
 nkSturz:[['','Kael steigt auf das Geröll. Unter dem Steinwächter war nie Fels. Da war nur ein Loch, und auf dem hat er tausend Jahre gesessen.','Kael climbs onto the rubble. There was never any rock beneath the Stone Guardian. There was only a hole, and it had been sitting on it for a thousand years.'],
  ['','Der Boden gibt nach. Kael greift nach der Kante und greift ins Leere.','The ground gives way. Kael grabs for the edge and finds only air.'],
  ['Brann','{Kleiner|Kleine}!','Kid!',nkG('brann')],
  ['','Dann ist es still. Weit unten rauscht Wasser.','Then it is quiet. Far below, water is rushing.']],
 nkStart1:[['','Brann hat Kael den Rücken gekehrt. Gefolgt ist er {ihm|ihr} trotzdem, mit einem halben Tag Abstand. Er nennt das Zufall.','Brann had turned his back on Kael. He followed {him|her} anyway, half a day behind. He calls it a coincidence.',()=>!nkMit('brann')],
  ['Brann','Kein Rufen, kein Fluchen. Das gefällt mir nicht.','No shouting, no cursing. I don’t like it.'],
  ['Cassian','Wir brauchen Seile und eine Feldscherin. Am Eingang der Klamm lagert eine Vorhut des Ordens. Ich hole Hilfe.','We need ropes and a field surgeon. The Order has an advance party camped at the mouth of the gorge. I’ll get help.',nkM('cassian')],
  ['Brann','Beim Orden. Großartig. Und wenn sie fragen, wo wir hinwollen?','From the Order. Wonderful. And when they ask where we’re headed?',nkM('cassian')],
  ['Cassian','Dann sage ich die Wahrheit. Was denn sonst?','Then I’ll tell the truth. What else would I do?',nkM('cassian')],
  ['Ivette','Ich gehe mit dem Hauptmann. Verbandszeug kann ich tragen. Felsen nicht.','I’ll go with the Captain. I can carry bandages. I can’t carry boulders.',()=>nkMit('ivette')&&nkMit('cassian')],
  ['Morla','Und ich gehe vor. Ich habe einen Kessel auf dem Feuer und Leute, die ihn leer essen.','And I’m going on ahead. I’ve got a pot on the fire and people waiting to empty it.',nkM('morla')],
  ['Brann','Dann geht. Ich steige runter. Einer muss ja nachsehen, ob es noch was zu retten gibt.','Go, then. I’m climbing down. Somebody has to see if there’s anything left to save.',()=>nkGruppe().length>2],
  ['','Niemand sagt ihnen, ob das richtig ist. Das hat bisher immer Kael getan.','No one tells them whether this is right. Until now, that was always Kael.']],
 nkSpur:[['','Im Schlamm steckt Kaels Umhangspange. Eine Schleifspur führt nach Osten, zum Wasser.','Kael’s cloak pin is stuck in the mud. Drag marks lead east, toward the water.'],
  ['','Daneben beginnt eine zweite Spur. Schwere Schritte, und ein Bein zieht nach. Sie führt nach Westen.','Beside it, a second trail begins. Heavy steps, one leg dragging. It leads west.'],
  ['','Nox schnuppert an der Spange und winselt. Dann knurrt er nach Westen.','Nox sniffs at the pin and whines. Then he growls toward the west.',nkG('wolf')],
  ['Brann','Zwei sind hier gefallen. Kael war nur einer davon.','Two people fell here. Kael was only one of them.']],
 nkPatFern:[['','Zwei Ordensleute mit Fackeln suchen das Ufer ab. Erst einmal nachsehen, was hier im Schlamm liegt.','Two of the Order’s men are searching the bank by torchlight. First, a look at whatever is lying in the mud here.']],
 nkPat:[['Inquisitor','Ach, der Söldner. Habt Ihr hier einen Schatten gesehen? Er hinkt. Weit kommt er nicht.','Ah, the sellsword. Have you seen a shadow around here? It’s limping. It won’t get far.'],
  ['Brann','Einen Schatten. Der hinkt.','A shadow. With a limp.'],
  ['Inquisitor','Er kennt den Weg zu ihrem Nest. Bis zum Morgen redet er, oder er brennt.','It knows the way to their nest. By morning it will talk, or it will burn.'],
  ['Brann','Wisst Ihr, was komisch ist? Mich hat noch nie einer gefragt, was ich da sehe.','You know what’s funny? Nobody’s ever asked me what I see.'],
  ['Inquisitor','Was soll das heißen?','What is that supposed to mean?']],
 nkPatWin:[['','Die beiden rennen, bis man ihre Fackeln nicht mehr sieht.','The two of them run until their torches are out of sight.'],
  ['Brann','Den Sold für diesen Monat kann ich wohl vergessen.','Guess I can forget about this month’s pay.']],
 nkPatLos:[['','Sie lassen Brann im Schlamm liegen und ziehen weiter. Als er wieder aufsteht, regnet es.','They leave Brann lying in the mud and move on. By the time he gets up again, it is raining.']],
 nkFlut:[['','Donner über der Klamm. Der Bach steigt, und er steigt schnell.','Thunder over the gorge. The stream is rising, and rising fast.'],
  ['','Im Osten schlägt Metall gegen Stein. Das ist Kaels Rüstung.','To the east, metal strikes stone. That is Kael’s armor.'],
  ['','Im Westen ruft ein Mann um Hilfe. Dann ruft er einen Namen: Hanne.','To the west, a man calls for help. Then he calls a name: Hanne.'],
  ['Brann','Für beide reicht die Zeit nicht. ...Natürlich nicht.','There isn’t time for both. ...Of course there isn’t.']],
 nkKael:[['','Kael hängt bewusstlos an einer Wurzel. Das Wasser steht {ihm|ihr} bis zur Brust.','Kael is hanging unconscious from a root. The water is up to {his|her} chest.'],
  ['','Im Westen ruft der Mann noch immer.','To the west, the man is still calling.']],
 nkArndt:[['','Ein Mann steckt unter einem Balken fest. Das Wasser steht ihm bis zum Kinn. Er sieht Branns Axt und schließt die Augen.','A man is trapped beneath a beam. The water is up to his chin. He sees Brann’s axe and closes his eyes.'],
  ['','Im Osten schlägt noch immer Metall gegen Stein. Es wird langsamer.','To the east, metal is still striking stone. It is slowing down.']],
 nkZuKael:[['','Brann zieht Kael die Böschung hinauf. {Er|Sie} atmet.','Brann drags Kael up the bank. {He|She} is breathing.'],
  ['','Im Westen ruft der Mann noch einmal. Danach hört man nur noch das Wasser.','To the west, the man calls once more. After that, there is only the water.'],
  ['Serana','Da war noch einer, Brann.','There was someone else, Brann.',nkG('serana')],
  ['Brann','Ich weiß.','I know.',nkG('serana')],
  ['','Er geht trotzdem hinüber. Er findet einen Stiefel, sonst nichts.','He goes over there anyway. He finds a boot, and nothing else.']],
 nkZuArndt:[['','Brann hebt den Balken an, bis ihm die Arme zittern. Der Mann kriecht heraus.','Brann lifts the beam until his arms shake. The man crawls free.'],
  ['Arndt','Ihr gehört zum Orden. Warum helft Ihr mir?','You’re with the Order. Why are you helping me?'],
  ['Brann','Die bezahlen mich. Hierfür nicht.','They pay me. Not for this.'],
  ['Arndt','Ich heiße Arndt. Ich halte Wache für die Leute in der Höhle. Meine Nichte ist da unten, sie...','My name’s Arndt. I stand watch for the people in the cave. My niece is down there, she...'],
  ['Brann','Sag mir nicht, wo die Höhle ist. Sag es keinem.','Don’t tell me where the cave is. Don’t tell anyone.'],
  ['','Als Brann zu Kael kommt, hält sich {der Ritter|die Ritterin} nur noch mit einem Arm. Der Fels hat {ihm|ihr} die Seite aufgerissen.','By the time Brann reaches Kael, {he|she} is holding on by one arm. The rock has torn {his|her} side open.'],
  ['','Nox steht bis zum Hals im Wasser und hält Kaels Kragen zwischen den Zähnen.','Nox stands up to his neck in the water, holding Kael’s collar between his teeth.',nkG('wolf')],
  ['Brann','Ich hab dich warten lassen, {Kleiner|Kleine}. Das erzähl ich dir ein andermal.','I kept you waiting, kid. I’ll tell you about it some other time.'],
  ['','Danach trägt er Arndt bis vor einen Spalt im Fels und geht, bevor jemand herauskommt.','Afterward he carries Arndt as far as a crack in the rock, and leaves before anyone comes out.']],

 nkStart2:[['','Der Eingang der Klamm, zur selben Stunde. Zelte, ein großes Feuer, zwanzig Mann.','The mouth of the gorge, at the same hour. Tents, a large fire, twenty men.'],
  ['','Cassian ist der Vorhut zugeteilt worden. Er hat nicht gefragt, warum.','Cassian has been assigned to the advance party. He did not ask why.',()=>!nkMit('cassian')],
  ['Cassian','Die Späher sagen, der Steinwächter ist gefallen. Und Kael mit ihm. Ich muss dort hinunter.','The scouts say the Stone Guardian has fallen. And Kael with it. I have to get down there.',()=>!nkMit('cassian')],
  ['Cassian','Ein Seil, eine Feldscherin und jemand, der es erlaubt. Mehr brauche ich nicht.','A rope, a field surgeon and someone to give permission. That’s all I need.']],
 nkUtz:[['Knappe Utz','Hauptmann? Darf ich etwas fragen? Nachts hört man es von unten weinen. Schatten weinen doch nicht, oder?','Captain? May I ask you something? At night you can hear crying from down there. Shadows don’t cry, do they?'],
  ['Cassian','Nein. Sie ahmen es nach.','No. They imitate it.'],
  ['Knappe Utz','Das sagt meine Mutter auch. Sie musste aber nicht so lange überlegen wie Ihr.','That’s what my mother says, too. She didn’t have to think about it as long as you did, though.']],
 nkUtz2:[['Knappe Utz','Ich halte Wache. Also, ich höre zu.','I’m standing watch. Well, I’m listening.']],
 nkThea:[['Feldscherin Thea','Ein Sturz? Dann zählt jede Stunde. Aber ohne Befehl darf ich hier nicht weg. Fragt Rotger.','A fall? Then every hour counts. But I can’t leave without orders. Ask Rotger.'],
  ['Feldscherin Thea','Und wenn Ihr schon dabei seid, fragt ihn, wozu er zwölf Fässer Pech braucht. Mir sagt er es nicht.','And while you’re at it, ask him what he needs twelve barrels of pitch for. He won’t tell me.']],
 nkThea2:[['Feldscherin Thea','Meine Tasche ist gepackt. Mir fehlt nur noch ein Ja.','My bag is packed. All I’m missing is a yes.']],
 nkRotger0:[['Inquisitor Rotger','Gleich, Hauptmann. Seht Euch um, wärmt Euch auf. Ich bin noch nicht fertig mit der Karte.','In a moment, Captain. Look around, warm yourself. I’m not finished with this map.']],
 nkRotger:[['Inquisitor Rotger','Ein Seil, eine Feldscherin, dazu vier Mann. Könnt Ihr alles haben, Hauptmann.','A rope, a field surgeon, and four men besides. You can have all of it, Captain.'],
  ['Inquisitor Rotger','Dafür will ich nur eines wissen. Ihr habt die Seite im Landbuch gesehen. Wo ist die Höhle?','I want just one thing in return. You’ve seen the page in the land register. Where is the cave?'],
  ['Cassian','Kael will selbst hineingehen. Und selbst hinsehen, bevor etwas geschieht.','Kael means to go in personally. And to look, before anything is done.'],
  ['Inquisitor Rotger','Kael liegt am Grund der Klamm. Ich schütte Pech vor den Eingang und warte, bis es still ist. So muss keiner hinein. So muss keiner etwas sehen.','Kael is lying at the bottom of the gorge. I’ll pour pitch at the entrance and wait until it’s quiet. That way no one has to go in. That way no one has to see anything.'],
  ['Ivette','Hauptmann... er hat nicht einmal gefragt, wie viele es sind.','Captain... he didn’t even ask how many there are.',nkG('ivette')],
  ['','Cassians Siegel ist warm. Zum ersten Mal wünscht er sich, es würde ihm etwas raten.','Cassian’s seal is warm. For the first time, he wishes it would give him some advice.']],
 nkVerrat:[['Cassian','Am Grund der Klamm, hinter dem Geröll des Steinwächters. Ein Spalt im Fels.','At the bottom of the gorge, behind the Stone Guardian’s rubble. A crack in the rock.'],
  ['Inquisitor Rotger','Das Licht dankt Euch. Thea, geht mit ihm! Alle anderen zu mir, und bringt die Fässer mit!','The Light thanks you. Thea, go with him! Everyone else to me, and bring the barrels!'],
  ['','Thea findet Kael noch vor Mitternacht. Cassian hält ihr die Lampe und zählt die Fackeln, die unten vorbeiziehen.','Thea finds Kael before midnight. Cassian holds the lamp for her and counts the torches passing below.']],
 nkLuege:[['Cassian','Im Osten der oberen Wiese. Hinter dem Drachengerippe. Geht leise, der Eingang ist eng.','In the east of the upper meadow. Behind the dragon skeleton. Go quietly, the entrance is narrow.'],
  ['','Es ist die erste Lüge seines Lebens. Er wartet darauf, dass das Siegel brennt. Es brennt nicht.','It is the first lie of his life. He waits for the seal to burn him. It doesn’t.'],
  ['Inquisitor Rotger','Im Osten also. Alle Mann auf! Nehmt Euch das Seil, Hauptmann. Die Feldscherin brauche ich selbst.','The east, then. On your feet, all of you! Take the rope, Captain. The surgeon I need myself.'],
  ['','Im Osten der oberen Wiese schläft etwas Uraltes. Es hat einen leichten Schlaf.','In the east of the upper meadow, something ancient is sleeping. It is a light sleeper.',()=>!!S.flags.nkDrache],
  ['','Im Osten der oberen Wiese ist nur Gras. Bis sie das merken, wird es hell.','In the east of the upper meadow, there is only grass. By the time they realize it, it will be light.',()=>!S.flags.nkDrache]],
 nkNein:[['Cassian','Nein.','No.'],['Inquisitor Rotger','Das war keine Bitte.','That was not a request.'],
  ['Cassian','Ich weiß. Ich befolge Befehle, seit ich vierzehn bin. Ich erkenne einen, wenn ich ihn höre. Nein.','I know. I’ve been following orders since I was fourteen. I know one when I hear it. No.'],
  ['Inquisitor Rotger','Er hat die Karte bei sich. Nehmt sie ihm ab.','He has the map on him. Take it.']],
 nkNeinWin:[['','Rotger kniet im Gras und hält sich den Arm. Die anderen sehen Cassian an, und keiner rührt sich.','Rotger kneels in the grass, holding his arm. The others stare at Cassian, and nobody moves.'],
  ['Knappe Utz','Ich habe nichts gesehen, Hauptmann. Ich hatte das Siegel gerade in der Tasche.','I didn’t see anything, Captain. I had my seal in my pocket just then.'],
  ['','Cassian nimmt das Seil selbst vom Haken. Einen Rang hat er jetzt nicht mehr.','Cassian takes the rope off the hook himself. He no longer has a rank.']],
 nkNeinLos:[['','Sie finden die Karte in Cassians Stiefel. Rotger faltet sie sorgfältig auseinander.','They find the map in Cassian’s boot. Rotger unfolds it with care.'],
  ['Inquisitor Rotger','Ihr hättet ein Seil dafür bekommen, Hauptmann. Jetzt habt Ihr gar nichts.','You could have had a rope for it, Captain. Now you have nothing at all.']],

 nkStart3:[['','Die alte Höhle, in derselben Nacht. Lyra zählt die Decken. Es sind sieben. Die Leute zählt sie lieber nicht noch einmal.','The old cave, that same night. Lyra counts the blankets. There are seven. She would rather not count the people again.'],
  ['Lyra','Arndt ist noch nicht zurück. Er kommt sonst immer vor dem Regen.','Arndt isn’t back yet. He’s always home before the rain.',nkW('nkA',2)],
  ['','Arndt sitzt am Feuer, das Bein geschient. Jemand hat ihn vor den Spalt gelegt und ist gegangen.','Arndt sits by the fire with his leg in a splint. Someone left him outside the crack in the rock and walked away.',nkW('nkA',1)]],
 nkHanne:[['Hanne','Onkel Arndt sagt, ein Riese mit einer Axt hat ihn getragen. Gibt es gute Riesen?','Uncle Arndt says a giant with an axe carried him. Are there good giants?',nkW('nkA',1)],
  ['Lyra','Einen kenne ich vielleicht.','I might know one.',nkW('nkA',1)],
  ['Hanne','Wo ist Onkel Arndt? Er hat gesagt, er ist da, bevor ich einschlafe.','Where’s Uncle Arndt? He said he’d be back before I fell asleep.',nkW('nkA',2)],
  ['Lyra','Dann schlaf noch nicht ein. Wir warten zusammen.','Then don’t fall asleep yet. We’ll wait together.',nkW('nkA',2)],
  ['','Lyra legt ihr die Hand auf die Stirn. Sie glüht.','Lyra puts a hand on her forehead. It is burning hot.']],
 nkSpalt:[['','Durch den Spalt sieht man die Klamm. Ein Dutzend Fackeln kommt den Weg herunter, auf die Höhle zu.','Through the crack you can see the gorge. A dozen torches are coming down the path, straight toward the cave.',nkWissen],
  ['','Der Pfad in die Berge führt mitten durch sie hindurch.','The trail into the mountains runs right through the middle of them.',nkWissen],
  ['','Durch den Spalt sieht man die Klamm. Ein Dutzend Fackeln zieht nach Osten, weg von hier. Dann brüllt etwas, und sie laufen durcheinander.','Through the crack you can see the gorge. A dozen torches are moving east, away from here. Then something roars, and they scatter.',()=>S.flags.nkC===2&&!!S.flags.nkDrache],
  ['','Durch den Spalt sieht man die Klamm. Ein Dutzend Fackeln irrt weit im Osten über die Wiese.','Through the crack you can see the gorge. Far to the east, a dozen torches are wandering around the meadow.',()=>S.flags.nkC===2&&!S.flags.nkDrache],
  ['','Durch den Spalt sieht man die Klamm. Oben am Eingang brennt ein einzelnes Lagerfeuer. Niemand geht davon weg.','Through the crack you can see the gorge. A single campfire burns up at the entrance. No one is leaving it.',()=>S.flags.nkC===3&&!S.flags.nkVerr],
  ['','Der Pfad in die Berge liegt dunkel und leer da.','The trail into the mountains lies dark and empty.',()=>!nkWissen()]],
 nkRoswitha0:[['Roswitha','Erst das Kind. Und dann sieh für mich durch den Spalt, meine Augen taugen nichts mehr.','The child first. And then look through the crack for me. My eyes are no good anymore.']],
 nkRoswitha:[['Roswitha','Neun von uns können laufen, Lyra. Vielleicht kommt so eine Nacht nicht wieder.','Nine of us can walk, Lyra. We may not get another night like this.'],
  ['Lyra','Hanne hat Fieber. Und ohne sie gehen Mila und Tomek keinen Schritt.','Hanne has a fever. And Mila and Tomek won’t take a step without her.'],
  ['Roswitha','Dann bleibst du mit den dreien, und wir gehen. Oder wir bleiben alle. Du hast uns hergebracht, also sagst du es.','Then you stay with the three of them, and we go. Or we all stay. You brought us here, so it’s your call.'],
  ['Lyra','Kael hätte das sofort gewusst. Kael hat immer alles sofort gewusst. Das war ja das Schlimme.','Kael would have known right away. Kael always knew everything right away. That was the trouble.'],
  ['Morla','Sieh nicht mich an. Ich entscheide hier nur, wann der Brei fertig ist.','Don’t look at me. All I decide around here is when the porridge is done.',nkG('morla')]],
 nkBleiben:[['','Sie löschen das Feuer und rücken zusammen. Sieben Decken reichen, wenn sich niemand umdreht.','They put out the fire and huddle together. Seven blankets are enough, as long as nobody rolls over.'],
  ['','In dieser Nacht kommt niemand.','No one comes that night.']],
 nkUeberfall:[['','Sie löschen das Feuer und rücken zusammen. Kurz vor dem Morgen kratzt Stahl an Fels.','They put out the fire and huddle together. Just before dawn, steel scrapes against rock.'],
  ['Ordensritter','Hier ist der Spalt! Holt das Pech!','Here’s the opening! Bring the pitch!'],
  ['Lyra','Alle hinter mich.','Everyone behind me.'],
  ['Morla','Na endlich. Und ich dachte, ich langweile mich bis zum Frühstück.','At last. And here I thought I’d be bored until breakfast.',nkG('morla')]],
 nkGehalten:[['','Die Ritter lassen die Fässer fallen und rennen. Vor dem Spalt wird es wieder dunkel.','The knights drop the barrels and run. Outside the crack, it goes dark again.'],
  ['Roswitha','Und wenn sie wiederkommen?','And if they come back?'],['Lyra','Dann stehe ich wieder hier.','Then I’ll be standing here again.']],
 nkVerloren:[['','Als Lyra zu sich kommt, ist es still. Neun Schlafplätze sind leer.','When Lyra comes to, it is quiet. Nine sleeping places are empty.'],
  ['Mila','Wir waren hinter dem Kessel. Wir haben keinen Mucks gemacht.','We were behind the pot. We didn’t make a sound.']],
 nkGehenFrei:[['Roswitha','Dann los. Wer zuerst hustet, trägt den Topf.','Let’s go, then. First one to cough carries the pot.'],
  ['','Neun Leute steigen in die Dunkelheit. Lyra hört ihnen nach, bis nur noch der Regen zu hören ist.','Nine people climb into the darkness. Lyra listens after them until only the rain is left.'],
  ['','Kurz vor dem Morgen blinkt hoch oben am Grat ein Licht, dreimal. Das heißt: Wir sind drüben.','Just before dawn, a light blinks three times high on the ridge. It means: we’re across.']],
 nkGehenFang:[['Roswitha','Dann los. Wer zuerst hustet, trägt den Topf.','Let’s go, then. First one to cough carries the pot.'],
  ['','Neun Leute steigen in die Dunkelheit. Unten werden aus einem Dutzend Fackeln zwei Dutzend. Jemand ruft.','Nine people climb into the darkness. Below, a dozen torches become two dozen. Someone calls out.'],
  ['','Dann ruft niemand mehr.','Then no one calls anymore.'],
  ['Lyra','Ich habe die Fackeln gesehen. Ich habe sie gesehen und trotzdem gesagt: Geht.','I saw the torches. I saw them, and I still told them to go.']],

 nkMorgen:[['','Kael wacht im nassen Gras auf. Es ist hell. Der Bach hat Geröll in das Loch geschoben, man kann darüber laufen.','Kael wakes in the wet grass. It is light out. The stream has pushed rubble into the hole, and it can be crossed on foot.'],
  ['','An {seiner|ihrer} Seite klebt Blut. Jeder Atemzug sticht.','There is blood caked on {his|her} side. Every breath stings.',nkW('nkWunde',1)],
  ['','Jemand hat eine Wunde an {seiner|ihrer} Seite genäht. Die Stiche sind sehr sauber.','Someone has stitched a wound in {his|her} side. The stitches are very neat.',()=>S.flags.nkA===1&&S.flags.nkC===1],
  ['K','Was ist passiert?','What happened?',()=>S.party.length>1],
  ['Cassian','Ich habe Hilfe geholt. Der Orden weiß jetzt, wo die Höhle ist. Das war... das war doch richtig?','I went for help. The Order knows where the cave is now. That was... that was right, wasn’t it?',()=>has('cassian')&&S.flags.nkC===1],
  ['Cassian','Ich habe ein Seil geholt. Sonst war nichts.','I fetched a rope. Nothing else happened.',()=>has('cassian')&&S.flags.nkC===2],
  ['','Cassian wird rot bis über beide Ohren.','Cassian turns red to the tips of his ears.',()=>has('cassian')&&S.flags.nkC===2],
  ['Cassian','Ich habe einen Befehl verweigert. Bitte fragt mich nicht, welchen.','I refused an order. Please don’t ask me which one.',()=>has('cassian')&&S.flags.nkC===3]],
 nkFrage:[['K','War da unten noch jemand? Ich habe jemanden rufen hören.','Was there someone else down there? I heard someone calling.']],
 nkSag1:[['Brann','Ja. Einen Mann.','Yes. A man.'],
  ['K','Einen Mann? Hier unten gibt es nur Schatten.','A man? There are only shadows down here.',()=>!!S.seal],
  ['Brann','Dann hab ich eben einen Schatten getragen. Er war schwer, und er hat sich bedankt.','Then I guess I carried a shadow. He was heavy, and he said thank you.',nkW('nkA',1)],
  ['Brann','Dann ist eben ein Schatten ertrunken. Er hatte Stiefel an.','Then I guess a shadow drowned. He was wearing boots.',nkW('nkA',2)],
  ['','Kael sieht lange auf das Wasser.','Kael looks at the water for a long time.']],
 nkSag2:[['Brann','Nur das Wasser.','Just the water.'],['','Er sagt es sehr schnell. Kael fragt nicht nach.','He says it very quickly. Kael doesn’t ask again.']],
 nkSpuren:[['','Im Schlamm sind Stiefelabdrücke, groß und tief. Jemand hat Kael aus dem Wasser gezogen und ist gegangen.','There are boot prints in the mud, large and deep. Someone pulled Kael from the water and walked away.']],
 nkWeiter:[['','Hinter dem Geröll liegt die Höhle.','Beyond the rubble lies the cave.']],

 nkHoehle:[['','Vor dem Eingang liegen umgestürzte Fässer. Pech klebt an den Steinen.','Overturned barrels lie outside the entrance. Pitch clings to the stones.',()=>nkWissen()&&S.flags.nkF===1],
  ['','Im Gang liegen neun Bündel, hastig fallen gelassen. Aus einem ragt ein Kochlöffel.','Nine bundles lie in the passage, dropped in a hurry. A wooden spoon sticks out of one of them.',nkW('nkF',3)],
  ['K','Der Orden war schon hier. Warum hat mir das niemand gesagt?','The Order has already been here. Why didn’t anyone tell me?',nkWissen],
  ['','Kalte Feuerstellen, alle sauber gefegt. Hier haben einmal mehr gewohnt.','Cold fire pits, all swept clean. There were more living here once.',nkW('nkF',2)],
  ['','Aus der Tiefe kommt Gemurmel, viele Stimmen. Sie verstummen alle auf einmal.','A murmur rises from below, many voices. They all fall silent at once.',()=>!nkWissen()&&S.flags.nkF===1]],
 nkFinale:[['','Weiter hinten drängen sich Gestalten an die Wand.','Farther back, figures press themselves against the wall.',nkW('nkF',1)],
  ['','Der hintere Teil der Höhle ist leer. Die Schlafplätze sind ordentlich aufgeräumt.','The back of the cave is empty. The sleeping places have been tidied up.',nkW('nkF',2)],
  ['','Neun Schlafplätze sind leer. Niemand hat sie aufgeräumt.','Nine sleeping places are empty. No one has tidied them.',nkW('nkF',3)]],
 nkCassian:[['Cassian','Ich habe ihnen den Weg hierher gezeigt, Kael. In der Nacht in der Klamm. Für ein Seil.','I showed them the way here, Kael. That night in the gorge. For a rope.',nkW('nkC',1)],
  ['Cassian','In der Klamm habe ich einen Inquisitor belogen. Ich dachte, ich tue es für Euch. Es war für die da.','In the gorge, I lied to an inquisitor. I thought I was doing it for you. It was for them.',nkW('nkC',2)],
  ['Cassian','In der Klamm wollte jemand wissen, wo diese Höhle ist. Ich habe Nein gesagt und wusste nicht, warum. Jetzt weiß ich es.','In the gorge, someone wanted to know where this cave was. I said no, and I didn’t know why. Now I do.',nkW('nkC',3)]],
 nkOhneSiegel:[['','Lyra sieht das Blut an Kaels Seite. Sie sagt nichts und holt Nadel und Faden.','Lyra sees the blood on Kael’s side. She says nothing and fetches a needle and thread.',nkW('nkWunde',1)],
  ['Arndt','Euer Axtmann hat mich aus dem Wasser geholt. Richtet ihm das aus, wenn Ihr ihn seht.','Your axeman pulled me out of the water. Tell him I said so, if you see him.',nkW('nkA',1)],
  ['K','Er hat es mir gesagt. Ich habe ihn ausgelacht. Nein, schlimmer: Ich habe ihn verbessert.','He told me. I laughed at him. No, worse: I corrected him.',()=>S.flags.nkA===1&&S.flags.nkSag===1],
  ['K','Er hat gesagt, da war nur das Wasser.','He said it was just the water.',()=>S.flags.nkA===1&&S.flags.nkSag===2],
  ['Hanne','Onkel Arndt ist nicht zurückgekommen. Hast du ihn gesehen? Er hat große Stiefel.','Uncle Arndt didn’t come back. Did you see him? He has big boots.',nkW('nkA',2)],
  ['K','...Ich habe ihn rufen hören.','...I heard him calling.',nkW('nkA',2)],
  ['Lyra','Neun hat der Orden geholt. Sie sitzen in den Zellen unter der Kathedrale. Ich zähle sie jeden Abend mit.','The Order took nine of us. They’re in the cells beneath the cathedral. I still count them every evening.',nkW('nkF',3)],
  ['Lyra','Neun sind schon hinter den Bergen. Das habe ich entschieden, ohne dich. Ich wollte, dass du das weißt.','Nine are already beyond the mountains. I made that decision without you. I wanted you to know.',nkW('nkF',2)],
  ['Roswitha','So siehst du also aus ohne das Ding. Jünger, als ich dachte.','So that’s what you look like without that thing. Younger than I thought.',nkW('nkF',1)]],
 nkRotAusgang:[['','Am Ausgang brennen Fackeln. Dort hat jemand gewartet.','Torches are burning at the exit. Someone has been waiting there.'],
  ['Inquisitor Rotger','Kael. Und kein Siegel. Dann stimmt es also.','Kael. And no seal. So it’s true, then.'],
  ['K','Geht zur Seite. Da unten sind Kinder.','Step aside. There are children down there.'],
  ['Inquisitor Rotger','In meinem Befehl steht eine Höhle. Von Kindern steht da nichts.','My orders mention a cave. They don’t say anything about children.'],
  ['Lyra','Ich bin bei dir, Kael. Für die Kinder.','I’m with you, Kael. For the children.']],
 nkRotAusgang2:[['','Rotger lässt den Stab fallen und rennt. Das Pech bleibt stehen.','Rotger drops his staff and runs. The pitch stays behind.']],
 nkRotDom:[['','Aus dem Seitenschiff humpelt ein Inquisitor. Sein Mantel ist bis zu den Schultern verbrannt.','An inquisitor limps out of the side aisle. His cloak is burned up to the shoulders.',()=>!!S.flags.nkDrache],
  ['','Aus dem Seitenschiff tritt ein Inquisitor. In seinem Mantel stecken noch Dornen.','An inquisitor steps out of the side aisle. There are still thorns in his cloak.',()=>!S.flags.nkDrache],
  ['Inquisitor Rotger','Euer Cassian hat mir eine Höhle versprochen. Zwanzig Mann haben die ganze Nacht nach ihr gesucht.','Your Cassian promised me a cave. Twenty men spent the whole night looking for it.'],
  ['Cassian','Das tut mir leid. Nein. Tut es nicht.','I’m sorry about that. No. I’m not.',nkG('cassian')],
  ['K','Cassian hat gelogen? Unser Cassian?','Cassian lied? Our Cassian?',()=>!has('cassian')]],
 nkRotDom2:[['','Rotger setzt sich auf eine Kirchenbank und sucht nach seinem Siegel. Es ist unter die Bank gerollt.','Rotger sits down on a pew and searches for his seal. It has rolled under the bench.']],
 nkUtzDom:[['','Hinter einem Pfeiler steht ein Knappe. An seinem Kragen fehlt das Siegel.','A squire is standing behind a pillar. The seal is missing from his collar.'],
  ['Knappe Utz','Ich sollte Euch aufhalten. Ich habe gesagt, ich hole Verstärkung.','I was supposed to stop you. I said I’d fetch reinforcements.'],
  ['Knappe Utz','Hauptmann Cassian hat einmal Nein gesagt. Ich wollte wissen, ob ich das auch kann.','Captain Cassian said no once. I wanted to see if I could do it, too.']],
 nkZellenKreis:[['','Unter den Befreiten des Alten Kreises sind neun Leute aus der Höhle. Roswitha geht als Letzte und zählt.','Among those the Old Circle has freed are nine people from the cave. Roswitha walks last, counting.']],
 nkZellen:[['','Die Tür springt auf. Neun Gesichter blinzeln in das Licht.','The door bursts open. Nine faces blink into the light.'],
  ['Roswitha','Neun. Du darfst gern nachzählen.','Nine. You’re welcome to count.'],['K','Neun.','Nine.']],
 nkZellenZu:[['','Kael geht weiter. Hinter {ihm|ihr} fängt die Stimme wieder bei eins an.','Kael walks on. Behind {him|her}, the voice starts again at one.']],
 nkBrann:[['Brann','In der Klamm hab ich einen aus dem Wasser gezogen. Ohne Sold. Seitdem schlafe ich besser. Unheimlich ist das.','I pulled a man out of the water in the gorge. No pay. I’ve slept better ever since. It’s creepy.',nkW('nkA',1)],
  ['Brann','In der Klamm hat einer gerufen, und ich hab dich zuerst geholt. Seinen Stiefel hab ich noch. Ich weiß nicht, wohin damit.','A man was calling in the gorge, and I got you out first. I’ve still got his boot. I don’t know where to put it.',nkW('nkA',2)]]
});
wrEN({
 'Getrennte Wege':'Parted Ways','Dornenklamm · in derselben Nacht':'Thorn Gorge · that same night','Alte Höhle · in derselben Nacht':'Old Cave · that same night',
 'Neues Spiel+: Das Zwischenkapitel „Getrennte Wege“ spielen?':'New Game+: Play the interlude “Parted Ways”?',
 'Eine Nacht lang spielst du die Gefährten, ohne Kael. Was sie entscheiden, gilt, auch später noch.':'For one night you play the companions, without Kael. What they decide will stand, and it will matter later.',
 'Folge dem goldenen Pfeil. Ein Menü gibt es hier nicht.':'Follow the golden arrow. There is no menu here.',
 'Ohne Kael gibt es hier kein Menü':'There is no menu here without Kael',
 'Arndt':'Arndt','Roswitha':'Roswitha','Inquisitor Rotger':'Inquisitor Rotger','Knappe Utz':'Squire Utz','Feldscherin Thea':'Surgeon Thea','Neun Leute':'Nine People','Der Stiefel':'The Boot','Die fehlende Nacht':'The Missing Night',
 'Nach Spuren von Kael suchen':'Search for traces of Kael','Den Rittern im Westen in den Weg treten':'Stand in the way of the knights to the west','Kael im Osten oder den Mann im Westen retten':'Save Kael in the east or the man in the west',
 'Mit dem Knappen am Feuer sprechen':'Talk to the squire by the fire','Die Feldscherin um Hilfe bitten':'Ask the surgeon for help','Mit Inquisitor Rotger sprechen':'Talk to Inquisitor Rotger',
 'Nach Hanne sehen':'Check on Hanne','Durch den Felsspalt am Ausgang der Kammer sehen':'Look through the crack in the rock by the chamber exit','Mit Roswitha sprechen':'Talk to Roswitha',
 'Was tut Brann?':'What does Brann do?','Kael herausziehen':'Pull Kael out','Erst zu dem Mann im Westen':'Go to the man in the west first','Den Mann herausziehen':'Pull the man out','Erst zu Kael im Osten':'Go to Kael in the east first',
 'Was sagt Cassian?':'What does Cassian say?','Ihm die Höhle zeigen':'Show him the cave','Ihm einen falschen Weg zeigen':'Send him the wrong way','Den Befehl verweigern':'Refuse the order',
 'Was entscheidet Lyra?':'What does Lyra decide?','Alle bleiben zusammen':'Everyone stays together','Die neun gehen heute Nacht':'The nine leave tonight',
 'Was sagt Brann?':'What does Brann say?','„Ja. Einen Mann.“':'“Yes. A man.”','„Nur das Wasser.“':'“Just the water.”',
 'Kael ist verletzt: 10 % weniger LP, bis jemand die Wunde versorgt.':'Kael is wounded: 10% less HP until someone treats the wound.',
 'Brann hebt die Axt!':'Brann raises his axe!','Die Vorhut umstellt Cassian!':'The advance party surrounds Cassian!','Der Orden dringt in die Höhle ein!':'The Order storms the cave!','Rotgers Männer greifen an!':'Rotger’s men attack!','Rotger will seine Rache!':'Rotger wants his revenge!','Die Kerkerwachen greifen an!':'The dungeon guards attack!',
 'Aus dem Gang zu den Zellen hört man jemanden zählen. Bis neun, dann von vorn.':'From the passage to the cells comes the sound of someone counting. Up to nine, then over again.','Die Zellen öffnen':'Open the cells','Weiter zu Aurelian':'On to Aurelian',
 'Das Feuer brennt hoch. Hier muss sich niemand verstecken.':'The fire burns high. No one has to hide here.','Ein Zelt des Ordens. Die Schnüre sind auf den Finger genau gespannt.':'A tent of the Order. Its ropes are stretched with perfect precision.','Ein Fass Pech. Es ist noch warm.':'A barrel of pitch. It is still warm.',
 'Zwanzig Mann für ein Loch im Boden. Ich habe schon größere Löcher für weniger Leute gesehen.':'Twenty men for one hole in the ground. I’ve seen bigger holes get fewer people.',
 'Morlas Kessel. Haferbrei, wie jeden Tag.':'Morla’s pot. Porridge, same as every day.','Ich bin nicht müde. Ich passe auf Hanne auf.':'I’m not tired. I’m looking after Hanne.','Wenn der Ritter kommt, haue ich ihn. Mit dem Löffel.':'If the knight comes, I’ll hit him. With the spoon.',
 'Ich habe die Schuhe schon an. Seit drei Wochen.':'I’ve already got my shoes on. I’ve had them on for three weeks.','In Weidenau hatte ich zwei Kühe. Ich frage mich, wer sie jetzt melkt.':'I had two cows back in Weidenau. I wonder who’s milking them now.',
 'Der Axtmann hat nicht gefragt, wo wir sind. Er hat mich gebeten, es ihm nicht zu sagen.':'The axeman didn’t ask where we were. He asked me not to tell him.','Mir ist warm. Darf ich trotzdem die Decke behalten?':'I’m hot. Can I keep the blanket anyway?',
 'Ich kann noch nicht laufen, aber packen kann ich. Nehmt das mit.':'I can’t walk yet, but I can pack. Take this with you.','Hanne hat meine Schiene bemalt. Es soll ein Pferd sein.':'Hanne painted my splint. It’s supposed to be a horse.',
 'Das hier wollte ich nie brauchen. Jetzt brauchst du es dringender.':'I hoped I’d never need these. Now you need them more than I do.','Wir sind noch neun. Ich habe eben erst gezählt.':'There are still nine of us. I only just counted.',
 'Drei Wochen lang hatte ich die Schuhe an. Heute Nacht ziehe ich sie aus.':'I’ve had my shoes on for three weeks. Tonight I’m taking them off.','Du hast mich angesehen. Eben. Das war das erste Mal, oder?':'You looked at me. Just now. That was the first time, wasn’t it?',
 'Dann komme ich mit. Mutter Oda weiß Bescheid. Sie holt die Kinder heute noch ab.':'Then I’m coming with you. Mother Oda knows. She’ll come for the children today.'
});
