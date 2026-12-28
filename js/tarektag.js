// Sunseal · Zwischenkapitel „Einen Tag voraus“: Tarek allein in Möwenbucht, am Bergpass und im Irrmoor
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach aurelian.js, vor start.js).
/* David, 21.12.2026: Pflichtkapitel zwischen Kapitel 2 und 3, nach der Nebelhexe. Man spielt Tarek, der immer einen Tag
   vor Kael unterwegs ist, und sieht die Folgen von Kaels Entscheidungen. Alte Spielstände ab Kapitel 3 werden nicht
   gezwungen: Dort liegt das Kapitel unter „Erinnerungen“. Im Neuen Spiel+ darf man es überspringen.
   Flags: tarek_hauke / tarek_gunnar / tarek_bertold (0 offen, 1 gerettet, 2 verloren), tarek_buch, tarek_rettung (0-3). */

/* ---------- Stellschrauben ---------- */
const TT_VORSPRUNG=2;            // ab so vielen Punkten hat Tarek am Pass genug Vorsprung (keine Patrouille, nur die Lawinenfalle)
const TT_VORSPRUNG_RISSE=4;      // Risse, die als ein Punkt Vorsprung zählen
const TT_HOFFNUNG=2;             // ab so vielen Rettungen ist Tarek in Weidenau müde, aber hoffnungsvoll
const TAREK_RETTUNG_FINALE=2;    // ab so vielen Rettungen kämpft Tarek im Finale eher an Kaels Seite
const TAREK_RETTUNG_BONUS=2;     // so viel zählt das wie zusätzliche gute Begegnungen (TAREK_HILFE = 2)
const TT_FLAGS=['tarek_hauke','tarek_gunnar','tarek_bertold'];
// Namen in Tareks Notizbuch: gut = [gerettet], schlecht = [gerettet, verloren]; am Pass je nach Patrouille (1) oder Lawine (2)
const TT_NAMEN={
 tarek_hauke:{gut:['Fenja','Ole','die kleine Tilda','Jannik'],schlecht:[['Fenja','Ole','die kleine Tilda'],['Jannik, sieben Jahre']]},
 tarek_gunnar:{gut:['Sieglinde Brandt','Matthis Brandt','Ebba Brandt'],schlecht:[[],['Familie Brandt, vom Orden verschleppt']],lawine:[['Sieglinde Brandt','Ebba Brandt'],['Matthis Brandt']]},
 tarek_bertold:{gut:['Arnulf','Luise'],schlecht:[['Arnulf'],['Luise','Bertold, der Einsiedler']]}
};
const ttNamen=k=>{const f=S.flags,n=TT_NAMEN[k];if(f[k]===1)return[n.gut,[]];if(f[k]===2)return k==='tarek_gunnar'&&f.ttGunArt===2?n.lawine:n.schlecht;return[[],[]]};
// Zeilen in den Enden (nur wenn das Zwischenkapitel gespielt wurde)
const TT_ENDE={
 wahrheit:['Auf der Flucht über die Berge trafen Kael und Lyra Fremde, die sie nicht kannten.',
  'Auf der Flucht über die Berge trafen Kael und Lyra eine Familie. Ein Mädchen erzählte von einem Mann mit silbernem Haar.',
  'Auf der Flucht über die Berge trafen Kael und Lyra Familien, deren Namen Kael schon einmal gelesen hatte. In Tareks Schrift.',
  'Auf der Flucht über die Berge kannte Kael fast jedes Gesicht. Fenja. Die Brandts. Arnulf. Sie alle hatte Tarek über die Grenze gebracht.'],
 urteil:['Nach Weidenau kehrten nur wenige zurück. An den meisten Türen klopfte niemand.',
  'Nach Weidenau kehrten einige zurück. Genug für eine Ernte.',
  'Nach Weidenau kehrten viele zurück. Im Herbst gab es wieder ein Erntefest.',
  'Nach Weidenau kehrten so viele zurück, dass die Siedler neue Häuser bauen mussten. Neben den alten, nicht an ihrer Stelle.'],
 licht:{2:'Im Orden feierte man den Fang eines Schmugglerboots in der Möwenbucht. Man nannte es „das Schmugglerwrack“.'}
};
// Feste Schlusszeile zu Tarek in jedem Ende, je nach seinem Ausgang
const TAREK_SCHLUSS={
 freund:'Tarek ist noch immer einen Tag voraus. Aber jetzt wartet er an jeder Kreuzung, bis Kael nachkommt.',
 weidenau:'Tarek ist noch immer einen Tag voraus. Aber auf dem Rückweg kommt er jetzt jedes Mal in Weidenau vorbei.',
 fort:'Tarek ist noch immer einen Tag voraus. Kael hat ihn nie wieder eingeholt.',
 gejagt:'Der Orden jagt Tarek bis heute. Er ist ihm immer einen Tag voraus.',
 tot:'Der Orden meldete Tarek tot. Sein Notizbuch hat nie jemand gefunden.'
};

/* ---------- Zustand ---------- */
const tarekRettung=()=>TT_FLAGS.filter(k=>S.flags[k]===1).length;
// Tarek geht dieselben Wege wie Kael, nur einen Tag früher. Das Kapitel kommt deshalb erst, wenn Kael in allen drei Gebieten war.
const ttBereit=()=>!!S&&C2_REG.every(r=>S.flags[r[0]]);
const ttFehlt=()=>C2_REG.find(r=>!S.flags[r[0]]);
const ttGespielt=()=>!!(S&&S.flags.ttDone);
const tarekRettungBonus=()=>ttGespielt()&&tarekRettung()>=TAREK_RETTUNG_FINALE?TAREK_RETTUNG_BONUS:0;
// Neue Spiele kennen das Kapitel von Anfang an
{const alt=newState;newState=function(){const s=alt();s.flags.ttInit=1;return s}}
// Alte Spielstände: Standardwerte; wer schon in Kapitel 3 ist, bekommt das Kapitel unter „Erinnerungen“
function fixTag(st){
  const f=st.flags||(st.flags={});
  for(const k of TT_FLAGS)if(f[k]==null)f[k]=0;
  if(f.tarek_buch==null)f.tarek_buch=false;
  if(f.tarek_rettung==null)f.tarek_rettung=0;
  if(!f.ttInit){f.ttInit=1;if(!f.ttDone&&(f.hexe||f.ch3||(st.chap||1)>=3))f.ttOffen=1}
  if(st.tt){const s=ttRueck(st);Object.assign(st,s)}
  return st;
}
{const alt=fixState;fixState=function(st){return fixTag(alt(st))}}
// Während des Kapitels wird Kaels Stand gespeichert; beim Laden beginnt das Kapitel von vorn
function ttRueck(s){const r=s.ttRet||{map:'wald',x:12,y:4,dir:0};
  return{...s,party:s.ttP||s.party,seal:s.ttSeal!=null?s.ttSeal:s.seal,clk:s.ttClk!=null?s.ttClk:s.clk,map:r.map,x:r.x,y:r.y,dir:r.dir||0,
    tt:0,ttF:null,ttP:null,ttRet:null,ttSeal:null,ttClk:null,vis:(s.vis||[]).filter(k=>!k.startsWith('tt_')),flags:{...s.flags,ttPflicht:s.flags.ttDone?0:1}}}
{const alt=wrSave;wrSave=function(k){if(!S||!S.tt)return alt(k);const keep=S;S=ttRueck(S);try{return alt(k)}finally{S=keep}}}
{const alt=onStep;onStep=async function(){
  const f=S.flags;
  if(!S.tt&&!S.rb&&f.ttPflicht&&!f.ttDone&&mode==='walk'&&ttBereit()&&!f.endB)return ttStart();
  return alt();
}}
// Dämmerlicht im Kapitel
{const alt=nightA;nightA=function(){if(S&&S.tt)return S.ttF&&S.ttF.abend?.5:.24;return alt()}}

/* ---------- Karten: vorhandene Gebiete, am Abend ---------- */
MAPS.tt_bucht={name:'Möwenbucht · einen Tag vor Kael',bg:'bucht',rows:MAPS.bucht.rows,exits:[]};
MAPS.tt_pass={name:'Bergpass · einen Tag vor Kael',bg:'pass',rows:MAPS.pass.rows,exits:[]};
MAPS.tt_moor={name:'Irrmoor · einen Tag vor Kael',bg:'moor',rows:MAPS.moor.rows,exits:[]};

/* ---------- Beginn und Ende ---------- */
// Nach der Nebelhexe: Pflicht beim ersten Durchgang, im Neuen Spiel+ überspringbar
{const alt=bossHexe;bossHexe=async function(){
  await alt();
  const f=S.flags;if(!f.hexe||f.ttDone||S.tt)return;
  // Alte Spielstände können ohne das dritte Gebiet hier sein: dann wartet das Kapitel, bis auch das geschafft ist
  if(!ttBereit()){f.ttPflicht=1;save();return}
  if(S.ng>0){
    const r=await ask('Neues Spiel+: Das Zwischenkapitel „Einen Tag voraus“ spielen?',['Spielen','Überspringen']);
    if(r===1){f.ttOffen=1;f.ttPflicht=0;save();await Nar('Du kannst das Kapitel später im Menü unter „Erinnerungen“ spielen.');return}
  }
  await ttStart();
}}
async function ttTitel(){
  await kapKarte(gT('Zwischenkapitel'),gT('Einen Tag voraus'),0,'Tarek');
}
async function ttStart(){
  const f=S.flags;if(S.tt)return;
  f.ttPflicht=f.ttOffen?0:1;
  const lv=Math.max(1,Math.round(avgLv()));
  S.ttRet={map:S.map,x:S.x,y:S.y,dir:S.dir};S.ttP=S.party;S.ttSeal=S.seal;S.ttClk=S.clk||0;
  const m=mkMember('tarek',Math.max(lv,(S.ngLv&&S.ngLv.tarek)||1));
  S.party=[m];S.seal=false;S.tt=1;S.ttF={};
  for(const k of TT_FLAGS)f[k]=0;f.tarek_buch=false;f.tarek_rettung=0;
  await ttTitel();
  S.map='tt_bucht';placePlayer(1,8);S.dir=1;mode='walk';
  await fadeTo(0,700);toast(MAPS.tt_bucht.name);
  if(!f.h_tt){f.h_tt=1;await info(`<h3>${esc(gT('Einen Tag voraus'))}</h3><p>${esc(gT('Du spielst Tarek. Er ist Kael immer einen Tag voraus und bringt die Menschen fort, bevor der Orden kommt.'))}</p><p>${esc(gT('Was du hier erlebst, hängt davon ab, was Kael in Kapitel 2 getan hat. Folge dem goldenen Pfeil. Ein Menü gibt es hier nicht.'))}</p>`)}
  await Nar('Möwenbucht. Ein Tag, bevor Kael kommt. Die Sonne steht schon tief.');
  await Ta('Morgen ist {er|sie} hier. Bis dahin muss jedes Kind auf Haukes Boot sein.');
}
async function ttEnde(){
  const f=S.flags,r=S.ttRet||{map:'wald',x:12,y:4,dir:0};
  f.tarek_rettung=tarekRettung();f.ttDone=1;f.ttPflicht=0;f.ttOffen=0;
  await fadeTo(1,700);
  S.party=S.ttP||S.party;S.seal=S.ttSeal!=null?S.ttSeal:S.seal;S.clk=S.ttClk!=null?S.ttClk:S.clk;
  S.tt=0;S.ttF=null;S.ttP=null;S.ttRet=null;S.ttSeal=null;S.ttClk=null;S.vis=(S.vis||[]).filter(k=>!k.startsWith('tt_'));
  S.map=r.map;placePlayer(r.x,r.y);S.dir=r.dir||0;mode='walk';BGM=null;
  await fadeTo(0,700);
  await Nar(f.hexe&&!f.klamm?'Der Nebelwald. Kael wischt sich den Nebel aus dem Gesicht. Irgendwo vor {ihm|ihr} geht jemand, einen Tag voraus.':'Kael hält inne. Für einen Atemzug war es, als hätte {er|sie} durch fremde Augen gesehen.');
  save();tbCheck();
}

/* ---------- Ziele ---------- */
function ttGoal(){
  const F=S.ttF||{},f=S.flags,m=S.map;
  if(m==='tt_bucht'){
    if(!F.abend){const k=['k1','k2','k3'].find(x=>!F[x]);return{map:m,id:k?'tt'+k:'tthauke',t:k?`Kinder zum Boot bringen (${['k1','k2','k3'].filter(x=>F[x]).length}/3)`:'Zu Hauke am Steg'}}
    if(f.boot===1){if(!F.pat)return{map:m,id:'ttpat',t:'Die Patrouille am Strand aufhalten'};const k=['s1','s2'].find(x=>!F[x]);if(k)return{map:m,id:'tt'+k,t:'Die Kinder aus der Brandung ziehen'};return{map:m,id:'tthauke',t:'Zu Hauke'}}
    return{map:m,id:'tthauke',t:'Zu Hauke'};
  }
  if(m==='tt_pass'){if(!F.gun)return{map:m,id:'ttgunnar',t:'Gunnar am Fuß des Passes treffen'};return{map:m,id:'ttgabel',t:'Die Familie Brandt über den Pass führen'}}
  if(m==='tt_moor'){
    if(!F.bert)return{map:m,id:'ttbertold',t:'Die Flüchtlinge zu Bertolds Hütte bringen'};
    if(F.abend&&!F.lat)return{map:m,id:'ttlat',t:'Nach Bertolds Laterne sehen'};
    if(F.dunkel){const k=['v1','v2'].find(x=>!F[x]);if(k)return{map:m,id:'tt'+k,t:'Die Verirrten im Moor suchen'}}
    return{map:m,id:'ttbuch',t:'Tareks Notizbuch'};
  }
  return null;
}
// goalTgt in start.js fragt ttGoal() ab

/* ---------- Figuren ---------- */
function ttEnts(){
  const F=S.ttF||{},f=S.flags,a=[],m=S.map;
  if(m==='tt_bucht'){
    a.push({id:'ttspur',x:6,y:9,trace:1,talk:ttSpur});
    if(!F.abend){
      if(!F.k1)a.push({id:'ttk1',x:4,y:4,look:'kind',talk:()=>ttKind('k1')});
      if(!F.k2)a.push({id:'ttk2',x:13,y:13,look:'kind',talk:()=>ttKind('k2')});
      if(!F.k3)a.push({id:'ttk3',x:1,y:12,look:'kind',talk:()=>ttKind('k3')});
      a.push({id:'tthauke',x:21,y:4,look:'kapitaen',talk:ttHaukeTag});
      a.push({id:'ttmutter',x:16,y:5,look:'fischerin',talk:()=>say('Fischerin',F.k3?'Tilda sitzt schon im Boot, neben meinem Jannik. Danke, Tarek.':'Mein Jannik sitzt schon im Boot. Aber Tilda ist noch nicht da. Sie versteckt sich immer, wenn es laut wird. Hinter den Häusern im Süden.')});
    }else if(f.boot===1){
      a.push({id:'ttbrand1',x:20,y:11,fire:1,talk:()=>Nar('Das Boot brennt bis auf die Wasserlinie.')});
      a.push({id:'ttbrand2',x:23,y:6,fire:1,talk:()=>Nar('Treibgut. Ein Kinderschuh.')});
      if(!F.pat)a.push({id:'ttpat',x:15,y:9,look:'ritter',talk:ttPatrouille});
      if(!F.s1)a.push({id:'tts1',x:17,y:12,look:'kind',talk:()=>ttSurf('s1')});
      if(!F.s2)a.push({id:'tts2',x:18,y:14,look:'kind',talk:()=>ttSurf('s2')});
      a.push({id:'tthauke',x:20,y:4,look:'kapitaen',talk:ttHaukeAbend});
    }else a.push({id:'tthauke',x:20,y:4,look:'kapitaen',talk:ttHaukeAbend});
  }
  if(m==='tt_pass'){
    if(!F.gun){a.push({id:'ttgunnar',x:21,y:15,look:'bergfuehrer',talk:ttGunnar})}
    a.push({id:'ttfam1',x:22,y:16,look:'fluechtlingin',talk:()=>say('Sieglinde Brandt','Ebba hat seit gestern nichts gegessen. Wie weit ist es noch?')});
    a.push({id:'ttfam2',x:23,y:16,look:'kind',talk:()=>say('Ebba','Bist du ein Ritter? Du hast ja gar kein Siegel.')});
    a.push({id:'ttfam3',x:22,y:15,look:'fluechtling',talk:()=>say('Matthis Brandt','Gunnar sagt, Ihr kennt den Weg. Ich hoffe, er hat recht.')});
    if(!F.m1)a.push({id:'ttm1',x:17,y:13,sign:1,stone:1,talk:()=>ttMann('m1')});
    if(!F.m2)a.push({id:'ttm2',x:8,y:8,sign:1,stone:1,talk:()=>ttMann('m2')});
    a.push({id:'ttgabel',x:11,y:7,sign:1,talk:ttGabel});
  }
  if(m==='tt_moor'){
    const brennt=ttLaterne();
    if(!F.dunkel)a.push({id:'ttbertold',x:5,y:3,look:'einsiedler',talk:ttBertold});
    if(F.bert&&!F.abend)a.push({id:'ttfl1',x:8,y:4,look:'fluechtling',talk:()=>say('Arnulf','Ein Licht im Fenster. Das erste seit Tagen.')},{id:'ttfl2',x:9,y:4,look:'fluechtlingin',talk:()=>say('Luise','Wir gehen morgen weiter. Er sagt, die Laterne zeigt uns den Weg.')});
    if(F.abend)a.push({id:'ttlat',x:6,y:3,lantern:1,lit:brennt,talk:ttLat});
    if(F.dunkel){if(!F.v1)a.push({id:'ttv1',x:7,y:12,look:'fluechtling',talk:()=>ttVerirrt('v1')});if(!F.v2)a.push({id:'ttv2',x:19,y:16,look:'fluechtlingin',talk:()=>ttVerirrt('v2')})}
    if(F.lat&&(!F.dunkel||(F.v1&&F.v2)))a.push({id:'ttbuch',x:8,y:2,item:1,talk:ttBuch});
  }
  return a;
}
{const alt=extraEnts;extraEnts=function(){if(S&&S.tt)return ttEnts();return alt()}}

/* ---------- 1 · Möwenbucht: Hauke ---------- */
async function ttSpur(){
  await Nar('Im Sand stehen Stiefelabdrücke. Schwere Stiefel, mit einer Sonne in der Sohle.');
  await Ta(S.ttF.abend?'{Er|Sie} war hier. Heute. Genau dort, wo ich gestern stand.':'Ordensstiefel. Eine Vorhut. Morgen kommen die anderen.');
}
async function ttKind(k){
  const F=S.ttF;F[k]=1;
  if(k==='k1'){await say('Fenja','Ich will nicht ohne meine Katze!');await Ta('Die Katze kommt mit. Versprochen. Lauf zu Hauke, zum Steg.')}
  if(k==='k2'){await say('Ole','Mama sagt, die Ritter sehen uns nicht richtig. Stimmt das?');await Ta('Sie sehen nur, was man ihnen zeigt. Darum gehst du jetzt aufs Boot, bevor sie kommen.')}
  if(k==='k3'){await say('Tilda','...Ist es schon vorbei?');await Ta('Noch nicht. Aber gleich bist du weit weg. Komm, ich trag dich.')}
  await Nar('Das Kind läuft zum Steg.');
}
async function ttHaukeTag(){
  const F=S.ttF;
  if(!(F.k1&&F.k2&&F.k3))return say('Hauke','Drei fehlen noch, Tarek. Ohne die lege ich nicht ab.');
  await say('Hauke','Alle da. Gut gemacht, Junge.');
  await Ta('Komm mit, Hauke. Morgen kommt Kael. Mit dem Siegel sieht {er|sie} dich nicht als Menschen.');
  await say('Hauke','Einer muss am Steg bleiben und die Ritter aufhalten, bis das Segel hinter den Inseln ist. Ich bin zu alt für die Inseln.');
  await Nar('Das Boot legt ab. Hauke steht am Ende des Stegs und winkt, bis das Segel klein wird.');
  await say('Hauke','Bring sie gut rüber, Tarek. Und frag {deinen|deine} Kael mal, ob {er|sie} noch weiß, wie Fisch schmeckt. {Er|Sie} hat früher bei mir gekauft.');
  await fadeTo(1,600);F.abend=1;await sleep(400);await fadeTo(0,800);
  const f=S.flags;
  await Nar('Am nächsten Abend. Tarek liegt auf den Klippen und sieht hinunter in die Bucht. Kael war hier.');
  if(f.boot===1){
    await Nar('Draußen, vor den Inseln, brennt ein Segel. Ein schneller Kutter mit dem Sonnenbanner dreht ab.');
    await Ta('Jemand hat ihnen die Richtung gezeigt. ...Kael. Du hast ihnen die Richtung gezeigt.');
    await Nar('Unten am Strand sucht eine Patrouille nach allem, was an Land treibt.');
  }else{
    await Nar('Draußen ist das Meer leer. Kein Kutter, kein Rauch. Das Segel ist hinter den Inseln verschwunden.');
    if(f.boot===2)await Ta('Sie haben dich gefragt, wohin es fährt. Und du hast geschwiegen. Das vergesse ich dir nicht, Kael.');
    else await Ta('Sie sind durch. Alle.');
  }
}
async function ttPatrouille(){
  const F=S.ttF;
  await say('Ordensritter','Noch einer! Ein Schatten ohne Siegel!');
  await Ta('Lasst die Kinder in Ruhe. Die Brandung hat genug genommen.');
  const res=await battle(['ritter','ritter'],{safe:1,noFlee:1,intro:'Die Patrouille zieht die Schwerter!'});
  F.pat=1;
  if(res==='win')await Ta('Weg mit euch. Sagt Aurelian, die Bucht ist leer.');
  else{await Nar('Tarek geht in die Knie. Die Ritter lachen und ziehen weiter. Sie halten ihn für tot.');healAll()}
}
async function ttSurf(k){
  const F=S.ttF;F[k]=1;
  await Nar(k==='s1'?'Ein Junge klammert sich an eine Planke. Tarek watet hinein und zieht ihn heraus.':'Ein Mädchen liegt im Sand, nass und zitternd. Es hält die kleine Tilda fest. Beide leben.');
  await say(k==='s1'?'Ole':'Fenja',k==='s1'?'Das Boot... es hat gebrannt... Jannik war hinter mir...':'Meine Katze ist weg. Alle sind weg.');
}
async function ttHaukeAbend(){
  const F=S.ttF,f=S.flags,kaelHauke=S.memo.includes('muschel')||f.hauke;
  if(f.boot===1&&!(F.pat&&F.s1&&F.s2))return Nar('Hauke liegt am Steg und rührt sich kaum. Erst die Kinder am Strand.');
  if(kaelHauke)await Nar('Am Steg hängt Hauke im Wasser, an einen Pfahl geklammert. Tarek zieht ihn heraus. Eine tiefe Wunde quer über der Brust.');
  else await Nar('Hauke sitzt auf seinem Steg und flickt ein Netz, als wäre nichts gewesen.');
  if(kaelHauke)await say('Hauke','{Er|Sie} hat mich nicht erkannt, Tarek. {Er|Sie} hat mich angesehen wie ein Ungeheuer.');
  if(f.boot===1){
    await say('Hauke','Der Kutter hat sie eingeholt. Ich hab das Feuer von hier gesehen.');
    await Ta('Drei Kinder hat die Brandung zurückgegeben. Jannik nicht.');
    await say('Hauke','...Schreib ihn auf. In dein Buch. Damit ihn einer kennt.');
    f.tarek_hauke=2;
  }else{
    await say('Hauke','Fenja, Ole, Tilda, Jannik. Alle drüben. Mein Boot war immer schneller als der Orden.');
    await Ta('Und du? Du solltest auch fort.');
    await say('Hauke','Bald. Wenn meine Brust wieder hält. Geh, Tarek. Der Nächste wartet auf dich.');
    f.tarek_hauke=1;
  }
  await ttWeiter('tt_pass',24,17,'Bergpass. Ein Tag, bevor Kael kommt. Der Wind schneidet.');
}

/* ---------- 2 · Bergpass: Gunnar ---------- */
function ttVorsprung(){const f=S.flags;
  return (riss()>=TT_VORSPRUNG_RISSE?1:0)+(f.bericht1===2?1:0)+(f.boot===2?1:0)+((f.tarekG||0)>=1?1:0)+(f.gunnar?0:1)}
async function ttGunnar(){
  const F=S.ttF;F.gun=1;F.vor=ttVorsprung()>=TT_VORSPRUNG?1:0;
  await say('Gunnar','Tarek. Gut, dass du kommst. Ich muss zurück ins Tal, da warten noch zwei Familien.');
  await say('Gunnar','Die Brandts gehen mit dir. Hinauf zum Kloster. Der Orden hat oben am Grat Pulverfässer vergraben, sagen die Hirten.');
  await say('Gunnar','Ich habe Steinmännchen gesetzt, wo der Weg sicher ist. Achte darauf.');
  if(!F.vor)await say('Gunnar','Und beeil dich. Ich habe Hufe gehört. Die Patrouille ist näher, als mir lieb ist.');
  else await say('Gunnar','Die Ritter sind noch weit unten. Du hast Zeit. Nutze sie.');
}
async function ttMann(k){
  const F=S.ttF;F[k]=1;
  await Nar(k==='m1'?'Ein Steinmännchen aus drei flachen Steinen. Der oberste zeigt nach Westen, weg vom Grat.':'Noch ein Steinmännchen. Hier knickt der Weg nach Süden ab, in die Schlucht.');
  await Ta('Gunnars Zeichen. Er setzt sie seit zwanzig Jahren.');
}
async function ttGabel(){
  const F=S.ttF,f=S.flags;
  if(!F.gun)return Nar('Ein Wegweiser. „Kloster Morgenstein“. Ein Pfeil zum Grat, einer in die Schlucht.');
  if(F.weg)return;
  F.weg=1;
  if(!F.vor){
    await Nar('Hinter der Familie klirren Hufe. Die Patrouille hat sie eingeholt.');
    await say('Ordensritter','Halt! Im Namen des Lichts!');
    await say('Sieglinde Brandt','Tarek! Die Kinder!');
    await Ta('Lauft weiter. Ich halte sie hier.');
    const res=await battle(['ritter','ritter','ritter'].slice(0,(S.diff??1)>=1?3:2),{safe:1,noFlee:1,intro:'Die Ordenspatrouille greift an!'});
    if(res==='win'){f.tarek_gunnar=1;await Nar('Die Ritter fliehen den Hang hinunter. Oben am Grat winkt Matthis Brandt.')}
    else{f.tarek_gunnar=2;f.ttGunArt=1;healAll();await Nar('Als Tarek wieder zu sich kommt, ist der Schnee zertrampelt. Die Brandts sind fort. Nur Ebbas Mütze liegt noch da.')}
  }else{
    const opt=['Über den Grat (kürzer)','Durch die Schlucht'];
    if(F.m1||F.m2)opt.unshift('Gunnars Steinmännchen folgen');
    const r=await ask('Der Weg teilt sich. Der Grat ist kürzer, die Schlucht ist steil.',opt);
    const wahl=opt[r];
    if(wahl==='Über den Grat (kürzer)'){
      await Nar('Auf halber Höhe knackt etwas unter dem Schnee. Dann donnert der ganze Hang.');
      await Nar('Tarek gräbt mit bloßen Händen. Er findet Ebba und Sieglinde. Matthis findet er nicht.');
      await say('Sieglinde Brandt','Matthis... Matthis!');
      f.tarek_gunnar=2;f.ttGunArt=2;
    }else{
      await Nar('Der Weg durch die Schlucht ist steil und eng. Hoch über ihnen rutscht ein Schneebrett vom Grat, genau dort, wo der kürzere Weg verlief.');
      await say('Matthis Brandt','Da oben... wären wir jetzt da oben gewesen...');
      f.tarek_gunnar=1;
    }
  }
  await fadeTo(1,500);await sleep(300);await fadeTo(0,600);
  if(f.tarek_gunnar===1){
    await Nar('Am Tor des Klosters nimmt Mutter Oda die Brandts in Empfang. Ebba schläft auf Tareks Rücken.');
    await say('Ebba','Kommst du morgen wieder?');
    await Ta('Morgen nicht. Morgen kommt ein anderer. Versteckt euch gut.');
  }else{
    await Nar('Tarek geht allein hinauf zum Kloster, um Mutter Oda zu sagen, wen sie nicht erwarten muss.');
  }
  if(S.memo.includes('karte'))await Ta('Gunnar ist am nächsten Tag zurück auf den Pass. Kael war schon dort. Von Gunnar habe ich nur noch seinen Stock gefunden.');
  await ttWeiter('tt_moor',24,10,'Irrmoor. Ein Tag, bevor Kael kommt. Nebel liegt über dem Wasser.');
}

/* ---------- 3 · Irrmoor: Bertold ---------- */
// Brennt Bertolds Laterne noch? Aus, wenn Kael den Moorwächter erschlagen hat.
const ttLaterne=()=>S.flags.bertoldV!==2;
async function ttBertold(){
  const F=S.ttF,f=S.flags;
  if(!F.bert){F.bert=1;
    await say('Bertold','Tarek. Wen bringst du mir diesmal?');
    await Ta('Arnulf und Luise aus Weidenau. Sie brauchen eine Nacht und dein Licht.');
    await say('Bertold','Die Laterne steht jede Nacht im Fenster. Wer ihr folgt, versinkt nicht.');
    await say('Bertold','Morgen kommen die Ritter, sagst du? Dann stelle ich sie trotzdem hin. Wer sie auslöscht, muss mich erst ansehen.');
    await fadeTo(1,600);F.abend=1;await sleep(400);await fadeTo(0,800);
    await Nar('Am nächsten Abend kehrt Tarek zurück. Kael war hier.');
    if(!ttLaterne()){F.dunkel=1;await Nar('Bertolds Fenster ist dunkel. Im Schlamm vor der Hütte liegt ein alter Mann.')}
    else if(f.bertold)await Nar('In Bertolds Fenster brennt die Laterne. Bertold sitzt davor, blass, den Arm verbunden.');
    else await Nar('In Bertolds Fenster brennt die Laterne, ruhig wie immer.');
    return}
  if(F.dunkel)return Nar('Bertold rührt sich nicht mehr. Seine Hand liegt noch am Griff der Laterne.');
  if(f.bertold)return say('Bertold','{Dein|Deine} Kael hat mich verschont, Tarek. {Er|Sie} hat lange auf die Laterne gesehen. Dann ist {er|sie} gegangen.');
  return say('Bertold','Kein Ritter ist gekommen. Vielleicht haben sie das Moor vergessen. Ich nicht.');
}
async function ttLat(){
  const F=S.ttF,f=S.flags;if(F.lat)return Nar(ttLaterne()?'Die Laterne brennt.':'Die Laterne ist kalt.');
  F.lat=1;
  if(ttLaterne()){
    await Nar('Die Laterne brennt. In der Nacht sind die nächsten Flüchtlinge durchs Moor gekommen. Alle.');
    await Ta('{Er|Sie} hat sie stehen lassen. Kael hat das Licht stehen lassen.');
    f.tarek_bertold=1;
  }else{
    await Nar('Die Laterne ist gelöscht. Das Glas ist gesprungen.');
    await Ta('Arnulf und Luise sind heute Morgen losgegangen. Ohne Licht. Ins Moor.');
    await Nar('Aus dem Nebel steigen Schatten. Echte. Tote, um die keiner geweint hat.');
    const res=await battle(['schatten','schatten'],{safe:1,noFlee:1,intro:'Die Schatten des Moors kommen näher!'});
    if(res!=='win'){healAll();await Nar('Tarek schlägt sich mit letzter Kraft frei.')}
    f.tarek_bertold=2;
  }
}
async function ttVerirrt(k){
  const F=S.ttF;F[k]=1;
  if(k==='v1'){await Nar('Arnulf steht bis zu den Knien im Schlamm und ruft nach seiner Frau.');await say('Arnulf','Luise! Sie war direkt hinter mir! Es war so dunkel...');await Ta('Ich bring dich raus. Halt dich an mir fest.')}
  else{await Nar('Zwischen den Binsen liegt ein Tuch. Darunter ist es still.');await Ta('Luise. ...Es tut mir leid.')}
}
async function ttBuch(){
  const f=S.flags;
  await Nar('Auf Bertolds Fensterbrett liegt Tareks Notizbuch. Er hatte es gestern dort vergessen.');
  await Nar('Darin stehen Namen. Seit Kessel jeden einzelnen. Links die Geretteten, rechts die Toten.');
  const L=[],R=[];for(const k of TT_FLAGS){const[a,b]=ttNamen(k);L.push(...a);R.push(...b)}
  await Nar(`${gT('Heute dazugekommen:')} ${L.map(tr).join(', ')}${R.length?' · '+gT('rechts:')+' '+R.map(tr).join(', '):''}`);
  await Ta('Ich bin immer einen Tag vor {ihm|ihr}. Ich frage mich, ob {er|sie} es nicht sieht, oder nicht sehen will.');
  await Ta('Ich habe {ihm|ihr} beim Apfelbaum die Hälfte meines Apfels gegeben. Ich dachte, das hält.');
  const r=await ask('Was tut Tarek mit dem Notizbuch?',['Zurücklassen','Für Kael bereitlegen']);
  if(r===1){f.tarek_buch=true;await Ta('Weidenau. In Jorins Stall. {Er|Sie} kommt immer zurück dorthin. Vielleicht liest {er|sie} es.')}
  else await Ta('Nein. Es sind meine Toten. {Er hat seine|Sie hat ihre} eigenen.');
  await ttEnde();
}
async function ttWeiter(map,x,y,txt){
  await fadeTo(1,700);healAll();
  S.map=map;placePlayer(x,y);S.dir=3;S.ttF={};mode='walk';
  await fadeTo(0,700);toast(MAPS[map].name);
  await Nar(txt);
}

/* ---------- Kael und der Moorwächter: verschonen oder zuschlagen ---------- */
{const alt=bossBertold;bossBertold=async function(){
  const vor=S.flags.bertold;await alt();
  const f=S.flags;if(vor||!f.bertold||!S.memo.includes('laterne')||f.bertoldV!=null)return;
  const r=await ask('Die Gestalt im Schlamm atmet noch. Die Laterne in ihrer Hand flackert.',['Liegen lassen','Zuschlagen']);
  if(r===0){f.bertoldV=1;await Nar('Kael wendet sich ab. Hinter {ihm|ihr} brennt die Laterne weiter.')}
  else{f.bertoldV=2;await Nar('Kaels Klinge fährt herab. Die Laterne erlischt.')}
  save();
}}

/* ---------- Kapitel 3: Kael findet das Notizbuch in Weidenau ---------- */
Object.assign(RISS_K,{tbuch:'Namen. Links die Geretteten, rechts die Toten. Er hat sie alle gezählt. Ich keinen.'});
async function tbuchLesen(){
  const f=S.flags;f.ttBuchGelesen=1;
  await Nar('In Jorins Stall, unter dem Futtertrog, liegt ein abgegriffenes Notizbuch.');
  await Nar('Seite um Seite Namen. Links die Geretteten, rechts die Toten. Ganz vorne steht: „Kessel. Zweihundertzwölf.“');
  if(f.tarek_hauke===2)await Nar('„Möwenbucht. Jannik, sieben Jahre. Der Kutter kam, weil ein Ritter die Richtung gezeigt hat.“');
  if(f.tarek_gunnar===2)await Nar(f.ttGunArt===2?'„Bergpass. Matthis Brandt, unter dem Schnee.“':'„Bergpass. Familie Brandt, vom Orden verschleppt.“');
  if(f.tarek_bertold===2)await Nar('„Irrmoor. Luise. Bertold. Die Laterne war aus.“');
  await Nar('Auf der letzten Seite: „Für Kael. Falls du irgendwann hinsehen willst.“');
  if(S.seal){await K('Das sind... Namen. Nur Namen. Schatten haben keine Namen.');await addRiss('tbuch')}
  else await K('Er hat jeden aufgeschrieben. Ich habe keinen einzigen gefragt, wie er heißt.');
  addMemo('tbuch');save();
}
MEMO.tbuch={n:'Tareks Notizbuch',a:'Ein abgegriffenes Notizbuch voller Schattenschrift. Zwei Spalten. Die rechte ist länger.',b:'Tareks Notizbuch. Links die Geretteten, rechts die Toten. Auf der letzten Seite steht Kaels Name.'};
{const alt=extraEnts;extraEnts=function(){const a=alt(),f=S.flags;if(S.tt)return a;
  if(S.map==='dorf'&&f.tarek_buch&&!f.ttBuchGelesen&&S.chap>=3)a.push({id:'tbuch',x:9,y:16,item:1,talk:tbuchLesen});
  // Spuren der schlechten Ausgänge
  if(ttGespielt()&&S.chap>=3){
    if(S.map==='bucht'&&f.tarek_hauke===2)a.push({id:'ttwrack',x:16,y:16,sign:1,talk:()=>Nar(f.ttWrack++?'Das Wrack.':'Am Strand liegt ein verkohltes Boot. In eine Planke hat jemand einen Namen geritzt: Jannik.')});
    if(S.map==='moor'&&f.tarek_bertold===2)a.push({id:'ttlat2',x:6,y:3,lantern:1,lit:false,talk:()=>Nar('Bertolds Laterne steht im Schlamm. Das Glas ist gesprungen. Jemand hat einen Kranz aus Binsen darum gelegt.')});
    if(S.map==='pass'&&f.tarek_gunnar===2)a.push({id:'ttmuetze',x:17,y:13,sign:1,stone:1,talk:()=>Nar('Ein umgestoßenes Steinmännchen. Daneben eine Kindermütze, steif gefroren.')});
  }
  return a}}
{const alt=fqSide;fqSide=function(){const s=alt(),f=S&&S.flags;if(!f||f.endB)return s;
  if(f.tarek_buch&&!f.ttBuchGelesen&&S.chap>=3)s.push(nz('tbuch','In Weidenau, in Jorins Stall, liegt etwas für Kael.',{map:'dorf',id:'tbuch'}));
  if((f.ttOffen||f.ttPflicht)&&!f.ttDone&&!ttBereit())s.push(nz('ttfehlt',`Ein Grenzgebiet fehlt noch: ${ttFehlt()[2]}.`,{map:ttFehlt()[1],id:ttFehlt()[0]}));
  else if(f.ttOffen&&!f.ttDone)s.push(nz('tttag','Unter „Erinnerungen“ wartet ein Kapitel, das nicht Kaels ist: Einen Tag voraus.'));
  return s}}
TB.push({k:'tbuch',w:f=>f.ttBuchGelesen,n:'Tareks Notizbuch',t:[
  'Ein Notizbuch voller Schattenschrift lag in Jorins Stall. Zwei Spalten. Ich habe es eingesteckt, ich weiß nicht, warum.',
  'Tarek schreibt die Namen auf. Die Geretteten links, die Toten rechts. Die rechte Seite ist meine.',
  'Tarek ist mir immer einen Tag voraus. Er zählt, was ich hinterlasse.']});

/* ---------- Erinnerungen: das Kapitel für alte Spielstände ---------- */
{const alt=memoMenu;memoMenu=async function(){
  const f=S.flags;
  if(f.ttOffen&&!f.ttDone&&ttBereit()&&!S.tt&&!S.rb&&!f.endB&&!f.final){
    const r=await ask('Zwischen Kaels Erinnerungen liegt eine fremde: Einen Tag voraus. Tarek, zwischen Kapitel 2 und 3.',['Einen Tag voraus spielen','Kaels Erinnerungen ansehen','Zurück']);
    if(r===0){pending=ttStart;return'ende'}
    if(r!==1)return;
  }
  return alt();
}}

/* ---------- Kapitel 3: Weidenau bei Nacht ---------- */
{const alt=tarekNacht;tarekNacht=async function(){
  await alt();
  if(!ttGespielt())return;
  const n=tarekRettung();
  if(n<TT_HOFFNUNG){await tSay('Weißt du, was ich in den letzten Tagen getan habe, Kael? Ich habe nur noch gerettet, was übrig war.');await tSay('Ein Boot. Eine Laterne. Eine Mütze im Schnee. Du bist nie weit genug hinter mir.')}
  else{await tSay('Ich bin müde, Kael. Aber die Brandts sind im Kloster. Und Haukes Segel ist hinter den Inseln.');await tSay('Vielleicht reicht ein Tag Vorsprung ja doch.')}
}}

/* ---------- Helfer in der Kathedrale ---------- */
{const alt=domHelfer;domHelfer=async function(){
  const vor=S.flags.domHilfe;await alt();
  const f=S.flags;if(vor||!ttGespielt()||f.ttHelfer)return;f.ttHelfer=1;
  if(f.tarek_hauke===1){await Nar('Am Seitenportal steht ein alter Mann mit Fischernetz über der Schulter. Hauke.');
    await say('Hauke','Tarek hat erzählt, dass du heute hier bist. Unten am Fluss liegt ein Boot, falls es schiefgeht.');
    S.items.feder=(S.items.feder||0)+2;await Nar('Erhalten: Phönixfeder ×2')}
  if(f.tarek_gunnar===1&&!S.memo.includes('karte')){await say('Gunnar','Ich kenne die Krypta. Die Wachen am Ostgang schlafen um diese Zeit. Hier, für den Aufstieg.');
    S.items.aether=(S.items.aether||0)+2;await Nar('Erhalten: Äther ×2')}
  if(f.tarek_bertold===1&&f.bertoldV!==2&&f.bertold){await say('Bertold','Du hast meine Laterne brennen lassen. Jetzt leuchte ich dir.');
    S.items.trank=(S.items.trank||0)+2;await Nar('Erhalten: 2 Heiltränke.')}
  else if(f.tarek_bertold===1){await say('Bertold','Tarek schickt mich. Ein alter Mann mit Laterne fällt in einer Kirche nicht auf.');
    S.items.trank=(S.items.trank||0)+2;await Nar('Erhalten: 2 Heiltränke.')}
  save();
}}

/* ---------- Magnus: Tareks Notizbuch ---------- */
{const alt=magnusLivia;magnusLivia=async function(){
  await alt();
  const f=S.flags;if(!f.ttBuchGelesen||f.ttMagnus)return;
  const r=await ask('Kael hat Tareks Notizbuch noch bei sich.',['„Ich weiß, wie viele du geopfert hast.“','Nichts sagen']);
  if(r!==0)return;f.ttMagnus=1;
  await K('Ich weiß, wie viele du geopfert hast. Tarek hat sie aufgeschrieben. Jeden Namen, seit Kessel.');
  await Nar('Kael hält das Notizbuch hoch. Magnus starrt auf die rechte Spalte.');
  await say('Feldherr Magnus','Zweihundertzwölf. Ich habe nie gezählt. Ich habe mir verboten zu zählen.');
  await say('Feldherr Magnus','Der Junge hat sie gezählt. Mein Knappe. Natürlich hat er das.');
}}

/* ---------- Enden ---------- */
function tarekAusgang(art){const f=S.flags;
  if(art==='licht')return ttGespielt()&&tarekRettung()>=TAREK_RETTUNG_FINALE?'gejagt':'tot';
  if(has('tarek')||f.tarekMit)return'freund';
  return'fort'}
async function endeTag(art){
  const f=S.flags;
  if(ttGespielt()){
    const n=tarekRettung();
    if(art==='licht'&&f.tarek_hauke===2)await Nar(TT_ENDE.licht[2]);
    if(art==='wahrheit')await Nar(TT_ENDE.wahrheit[n]);
    if(art==='urteil')await Nar(TT_ENDE.urteil[n]);
    if(art==='wandel'&&f.tarek_buch&&f.ttBuchGelesen){
      const N=['Jorin','Ilsa','Ansgar'];for(const k of TT_FLAGS)N.push(...ttNamen(k)[1].map(x=>tr(x).split(',')[0]));
      await Nar(`${gT('Die Namen auf den Gräbern las Kael aus Tareks Notizbuch vor:')} ${N.join(', ')}.`)}
  }
  if(tarekGetroffen()){const x=tarekAusgang(art);await Nar(TAREK_SCHLUSS[x==='freund'&&art==='urteil'?'weidenau':x])}
}

/* ---------- Übersetzungen ---------- */
Object.assign(I18N_D,{
 'Möwenbucht · einen Tag vor Kael':'Gull Bay · a day before Kael','Bergpass · einen Tag vor Kael':'Mountain Pass · a day before Kael','Irrmoor · einen Tag vor Kael':'Misty Bog · a day before Kael',
 'Zwischenkapitel':'Interlude','Einen Tag voraus':'One Day Ahead',
 'Neues Spiel+: Das Zwischenkapitel „Einen Tag voraus“ spielen?':'New Game+: Play the interlude "One Day Ahead"?','Spielen':'Play','Überspringen':'Skip',
 'Du kannst das Kapitel später im Menü unter „Erinnerungen“ spielen.':'You can play the chapter later from the menu under "Memories".',
 'Du spielst Tarek. Er ist Kael immer einen Tag voraus und bringt die Menschen fort, bevor der Orden kommt.':'You are playing Tarek. He is always one day ahead of Kael, getting people out before the Order arrives.',
 'Was du hier erlebst, hängt davon ab, was Kael in Kapitel 2 getan hat. Folge dem goldenen Pfeil. Ein Menü gibt es hier nicht.':'What happens here depends on what Kael did in chapter 2. Follow the golden arrow. There is no menu here.',
 'Möwenbucht. Ein Tag, bevor Kael kommt. Die Sonne steht schon tief.':'Gull Bay. One day before Kael arrives. The sun is already low.',
 'Morgen ist {er|sie} hier. Bis dahin muss jedes Kind auf Haukes Boot sein.':'Tomorrow {he|she}\'ll be here. By then every child has to be on Hauke\'s boat.',
 'Morgen ist sie hier. Bis dahin muss jedes Kind auf Haukes Boot sein.':'Tomorrow she\'ll be here. By then every child has to be on Hauke\'s boat.',
 'Der Nebelwald. Kael wischt sich den Nebel aus dem Gesicht. Irgendwo vor {ihm|ihr} geht jemand, einen Tag voraus.':'The Mistwood. Kael wipes the mist from {his|her} face. Somewhere ahead of {him|her}, someone is walking, one day ahead.',
 'Kael hält inne. Für einen Atemzug war es, als hätte {er|sie} durch fremde Augen gesehen.':'Kael pauses. For a heartbeat it was as if {he|she} had looked through someone else\'s eyes.',
 'Kinder zum Boot bringen (0/3)':'Get the children to the boat (0/3)','Kinder zum Boot bringen (1/3)':'Get the children to the boat (1/3)','Kinder zum Boot bringen (2/3)':'Get the children to the boat (2/3)',
 'Zu Hauke am Steg':'To Hauke on the jetty','Die Patrouille am Strand aufhalten':'Stop the patrol on the beach','Die Kinder aus der Brandung ziehen':'Pull the children out of the surf','Zu Hauke':'To Hauke',
 'Gunnar am Fuß des Passes treffen':'Meet Gunnar at the foot of the pass','Die Familie Brandt über den Pass führen':'Lead the Brandt family over the pass',
 'Die Flüchtlinge zu Bertolds Hütte bringen':'Bring the refugees to Bertold\'s hut','Nach Bertolds Laterne sehen':'Check on Bertold\'s lantern','Die Verirrten im Moor suchen':'Search the bog for the lost','Tareks Notizbuch':'Tarek\'s Notebook',
 'Fischerin':'Fisherwoman','Tilda ist noch nicht da. Sie versteckt sich immer, wenn es laut wird. Hinter den Häusern im Süden.':'Tilda isn\'t here yet. She always hides when things get loud. Behind the houses to the south.',
 'Das Boot brennt bis auf die Wasserlinie.':'The boat has burned down to the waterline.','Treibgut. Ein Kinderschuh.':'Driftwood. A child\'s shoe.',
 'Im Sand stehen Stiefelabdrücke. Schwere Stiefel, mit einer Sonne in der Sohle.':'Bootprints in the sand. Heavy boots, with a sun stamped into the sole.',
 '{Er|Sie} war hier. Heute. Genau dort, wo ich gestern stand.':'{He|She} was here. Today. Right where I stood yesterday.','Sie war hier. Heute. Genau dort, wo ich gestern stand.':'She was here. Today. Right where I stood yesterday.',
 'Ordensstiefel. Eine Vorhut. Morgen kommen die anderen.':'Order boots. A scout. The rest come tomorrow.',
 'Ich will nicht ohne meine Katze!':'I\'m not going without my cat!','Die Katze kommt mit. Versprochen. Lauf zu Hauke, zum Steg.':'The cat comes too. Promise. Run to Hauke, down at the jetty.',
 'Mama sagt, die Ritter sehen uns nicht richtig. Stimmt das?':'Mum says the knights can\'t see us properly. Is that true?','Sie sehen nur, was man ihnen zeigt. Darum gehst du jetzt aufs Boot, bevor sie kommen.':'They only see what they\'re shown. That\'s why you\'re getting on the boat before they come.',
 '...Ist es schon vorbei?':'...Is it over yet?','Noch nicht. Aber gleich bist du weit weg. Komm, ich trag dich.':'Not yet. But soon you\'ll be far away. Come on, I\'ll carry you.',
 'Das Kind läuft zum Steg.':'The child runs to the jetty.',
 'Drei fehlen noch, Tarek. Ohne die lege ich nicht ab.':'Three are still missing, Tarek. I\'m not casting off without them.','Alle da. Gut gemacht, Junge.':'All here. Well done, lad.',
 'Komm mit, Hauke. Morgen kommt Kael. Mit dem Siegel sieht {er|sie} dich nicht als Menschen.':'Come with us, Hauke. Kael comes tomorrow. With that seal, {he|she} won\'t see you as a person.',
 'Einer muss am Steg bleiben und die Ritter aufhalten, bis das Segel hinter den Inseln ist. Ich bin zu alt für die Inseln.':'Someone has to stay on the jetty and hold the knights off until the sail is past the islands. I\'m too old for the islands.',
 'Das Boot legt ab. Hauke steht am Ende des Stegs und winkt, bis das Segel klein wird.':'The boat casts off. Hauke stands at the end of the jetty and waves until the sail is small.',
 'Bring sie gut rüber, Tarek. Und frag {deinen|deine} Kael mal, ob {er|sie} noch weiß, wie Fisch schmeckt. {Er|Sie} hat früher bei mir gekauft.':'Get them across safe, Tarek. And ask your Kael if {he|she} still remembers what fish tastes like. {He|She} used to buy from me.',
 'Am nächsten Abend. Tarek liegt auf den Klippen und sieht hinunter in die Bucht. Kael war hier.':'The next evening. Tarek lies on the cliffs looking down into the bay. Kael has been here.',
 'Draußen, vor den Inseln, brennt ein Segel. Ein schneller Kutter mit dem Sonnenbanner dreht ab.':'Out by the islands, a sail is burning. A fast cutter flying the sun banner turns away.',
 'Jemand hat ihnen die Richtung gezeigt. ...Kael. Du hast ihnen die Richtung gezeigt.':'Someone showed them which way it went. ...Kael. You showed them the way.',
 'Unten am Strand sucht eine Patrouille nach allem, was an Land treibt.':'Down on the beach, a patrol is searching whatever washes ashore.',
 'Draußen ist das Meer leer. Kein Kutter, kein Rauch. Das Segel ist hinter den Inseln verschwunden.':'The sea is empty. No cutter, no smoke. The sail has vanished behind the islands.',
 'Sie haben dich gefragt, wohin es fährt. Und du hast geschwiegen. Das vergesse ich dir nicht, Kael.':'They asked you where it was headed. And you said nothing. I won\'t forget that, Kael.',
 'Sie sind durch. Alle.':'They made it. All of them.',
 'Noch einer! Ein Schatten ohne Siegel!':'Another one! A shadow without a seal!','Lasst die Kinder in Ruhe. Die Brandung hat genug genommen.':'Leave the children alone. The surf has taken enough.',
 'Die Patrouille zieht die Schwerter!':'The patrol draws their swords!','Weg mit euch. Sagt Aurelian, die Bucht ist leer.':'Get out of here. Tell Aurelian the bay is empty.',
 'Tarek geht in die Knie. Die Ritter lachen und ziehen weiter. Sie halten ihn für tot.':'Tarek drops to his knees. The knights laugh and move on. They think he\'s dead.',
 'Ein Junge klammert sich an eine Planke. Tarek watet hinein und zieht ihn heraus.':'A boy is clinging to a plank. Tarek wades in and pulls him out.',
 'Ein Mädchen liegt im Sand, nass und zitternd. Es lebt.':'A girl lies on the sand, soaked and shivering. She\'s alive.',
 'Das Boot... es hat gebrannt... Jannik war hinter mir...':'The boat... it was burning... Jannik was right behind me...','Meine Katze ist weg. Alle sind weg.':'My cat\'s gone. Everyone\'s gone.',
 'Hauke liegt am Steg und rührt sich kaum. Erst die Kinder am Strand.':'Hauke lies on the jetty, barely moving. The children on the beach first.',
 'Am Steg hängt Hauke im Wasser, an einen Pfahl geklammert. Tarek zieht ihn heraus. Eine tiefe Wunde quer über der Brust.':'Hauke hangs in the water by the jetty, clinging to a post. Tarek hauls him out. A deep wound runs across his chest.',
 'Hauke sitzt auf seinem Steg und flickt ein Netz, als wäre nichts gewesen.':'Hauke sits on his jetty mending a net, as if nothing had happened.',
 '{Er|Sie} hat mich nicht erkannt, Tarek. {Er|Sie} hat mich angesehen wie ein Ungeheuer.':'{He|She} didn\'t recognise me, Tarek. {He|She} looked at me like I was a monster.',
 'Sie hat mich nicht erkannt, Tarek. Sie hat mich angesehen wie ein Ungeheuer.':'She didn\'t recognise me, Tarek. She looked at me like I was a monster.',
 'Der Kutter hat sie eingeholt. Ich hab das Feuer von hier gesehen.':'The cutter caught them. I saw the fire from here.',
 'Zwei Kinder hat die Brandung zurückgegeben. Jannik nicht.':'The surf gave back two children. Not Jannik.',
 '...Schreib ihn auf. In dein Buch. Damit ihn einer kennt.':'...Write him down. In your book. So someone knows him.',
 'Fenja, Ole, Tilda. Alle drüben. Mein Boot war immer schneller als der Orden.':'Fenja, Ole, Tilda. All across. My boat was always faster than the Order.',
 'Und du? Du solltest auch fort.':'And you? You should go too.','Bald. Wenn meine Brust wieder hält. Geh, Tarek. Der Nächste wartet auf dich.':'Soon. Once my chest holds together again. Go, Tarek. The next ones are waiting for you.',
 'Bergpass. Ein Tag, bevor Kael kommt. Der Wind schneidet.':'Mountain Pass. One day before Kael arrives. The wind cuts like a knife.',
 'Ebba hat seit gestern nichts gegessen. Wie weit ist es noch?':'Ebba hasn\'t eaten since yesterday. How much further is it?','Bist du ein Ritter? Du hast ja gar kein Siegel.':'Are you a knight? You don\'t even have a seal.',
 'Gunnar sagt, Ihr kennt den Weg. Ich hoffe, er hat recht.':'Gunnar says you know the way. I hope he\'s right.',
 'Tarek. Gut, dass du kommst. Ich muss zurück ins Tal, da warten noch zwei Familien.':'Tarek. Good, you\'re here. I have to go back down to the valley, two more families are waiting.',
 'Die Brandts gehen mit dir. Hinauf zum Kloster. Der Orden hat oben am Grat Pulverfässer vergraben, sagen die Hirten.':'The Brandts go with you. Up to the monastery. The shepherds say the Order buried powder kegs up on the ridge.',
 'Ich habe Steinmännchen gesetzt, wo der Weg sicher ist. Achte darauf.':'I\'ve built cairns where the path is safe. Watch for them.',
 'Und beeil dich. Ich habe Hufe gehört. Die Patrouille ist näher, als mir lieb ist.':'And hurry. I heard hooves. The patrol is closer than I\'d like.',
 'Die Ritter sind noch weit unten. Du hast Zeit. Nutze sie.':'The knights are still far below. You have time. Use it.',
 'Ein Steinmännchen aus drei flachen Steinen. Der oberste zeigt nach Westen, weg vom Grat.':'A cairn of three flat stones. The top one points west, away from the ridge.',
 'Noch ein Steinmännchen. Hier knickt der Weg nach Süden ab, in die Schlucht.':'Another cairn. Here the path bends south, into the gorge.',
 'Gunnars Zeichen. Er setzt sie seit zwanzig Jahren.':'Gunnar\'s marks. He\'s been building them for twenty years.',
 'Ein Wegweiser. „Kloster Morgenstein“. Ein Pfeil zum Grat, einer in die Schlucht.':'A signpost. "Morningstone Monastery". One arrow to the ridge, one into the gorge.',
 'Hinter der Familie klirren Hufe. Die Patrouille hat sie eingeholt.':'Hooves clatter behind the family. The patrol has caught up.',
 'Halt! Im Namen des Lichts!':'Halt! In the name of the Light!','Tarek! Die Kinder!':'Tarek! The children!','Lauft weiter. Ich halte sie hier.':'Keep going. I\'ll hold them here.',
 'Die Ordenspatrouille greift an!':'The Order patrol attacks!','Die Ritter fliehen den Hang hinunter. Oben am Grat winkt Matthis Brandt.':'The knights flee down the slope. Up on the ridge, Matthis Brandt waves.',
 'Als Tarek wieder zu sich kommt, ist der Schnee zertrampelt. Die Brandts sind fort. Nur Ebbas Mütze liegt noch da.':'When Tarek comes to, the snow is trampled. The Brandts are gone. Only Ebba\'s cap is left.',
 'Über den Grat (kürzer)':'Over the ridge (shorter)','Durch die Schlucht':'Through the gorge','Gunnars Steinmännchen folgen':'Follow Gunnar\'s cairns',
 'Der Weg teilt sich. Der Grat ist kürzer, die Schlucht ist steil.':'The path splits. The ridge is shorter, the gorge is steep.',
 'Auf halber Höhe knackt etwas unter dem Schnee. Dann donnert der ganze Hang.':'Halfway up, something cracks beneath the snow. Then the whole slope thunders down.',
 'Tarek gräbt mit bloßen Händen. Er findet Ebba und Sieglinde. Matthis findet er nicht.':'Tarek digs with his bare hands. He finds Ebba and Sieglinde. He doesn\'t find Matthis.',
 'Matthis... Matthis!':'Matthis... Matthis!',
 'Der Weg durch die Schlucht ist steil und eng. Hoch über ihnen rutscht ein Schneebrett vom Grat, genau dort, wo der kürzere Weg verlief.':'The way through the gorge is steep and narrow. High above them, a slab of snow slides off the ridge, right where the shorter path ran.',
 'Da oben... wären wir jetzt da oben gewesen...':'Up there... if we\'d been up there...',
 'Am Tor des Klosters nimmt Mutter Oda die Brandts in Empfang. Ebba schläft auf Tareks Rücken.':'At the monastery gate, Mother Oda takes in the Brandts. Ebba is asleep on Tarek\'s back.',
 'Kommst du morgen wieder?':'Will you come back tomorrow?','Morgen nicht. Morgen kommt ein anderer. Versteckt euch gut.':'Not tomorrow. Tomorrow someone else comes. Hide well.',
 'Tarek geht allein hinauf zum Kloster, um Mutter Oda zu sagen, wen sie nicht erwarten muss.':'Tarek climbs to the monastery alone, to tell Mother Oda who she need not wait for.',
 'Gunnar ist am nächsten Tag zurück auf den Pass. Kael war schon dort. Von Gunnar habe ich nur noch seinen Stock gefunden.':'Gunnar went back up the pass the next day. Kael was already there. All I found of Gunnar was his walking stick.',
 'Irrmoor. Ein Tag, bevor Kael kommt. Nebel liegt über dem Wasser.':'Misty Bog. One day before Kael arrives. Fog lies over the water.',
 'Tarek. Wen bringst du mir diesmal?':'Tarek. Who have you brought me this time?','Arnulf und Luise aus Weidenau. Sie brauchen eine Nacht und dein Licht.':'Arnulf and Luise from Weidenau. They need a night\'s rest and your light.',
 'Die Laterne steht jede Nacht im Fenster. Wer ihr folgt, versinkt nicht.':'The lantern stands in the window every night. Whoever follows it doesn\'t sink.',
 'Morgen kommen die Ritter, sagst du? Dann stelle ich sie trotzdem hin. Wer sie auslöscht, muss mich erst ansehen.':'The knights come tomorrow, you say? Then I\'ll set it out anyway. Whoever puts it out will have to look me in the eye first.',
 'Am nächsten Abend kehrt Tarek zurück. Kael war hier.':'The next evening, Tarek returns. Kael has been here.',
 'Bertolds Fenster ist dunkel. Im Schlamm vor der Hütte liegt ein alter Mann.':'Bertold\'s window is dark. An old man lies in the mud in front of the hut.',
 'In Bertolds Fenster brennt die Laterne. Bertold sitzt davor, blass, den Arm verbunden.':'The lantern burns in Bertold\'s window. Bertold sits in front of it, pale, his arm bandaged.',
 'In Bertolds Fenster brennt die Laterne, ruhig wie immer.':'The lantern burns in Bertold\'s window, steady as ever.',
 'Bertold rührt sich nicht mehr. Seine Hand liegt noch am Griff der Laterne.':'Bertold no longer moves. His hand still rests on the lantern\'s handle.',
 '{Dein|Deine} Kael hat mich verschont, Tarek. {Er|Sie} hat lange auf die Laterne gesehen. Dann ist {er|sie} gegangen.':'Your Kael spared me, Tarek. {He|She} looked at the lantern for a long time. Then {he|she} left.',
 'Kein Ritter ist gekommen. Vielleicht haben sie das Moor vergessen. Ich nicht.':'No knight came. Maybe they forgot the bog. I didn\'t.',
 'Arnulf':'Arnulf','Luise':'Luise','Ein Licht im Fenster. Das erste seit Tagen.':'A light in the window. The first in days.','Wir gehen morgen weiter. Er sagt, die Laterne zeigt uns den Weg.':'We move on tomorrow. He says the lantern will show us the way.',
 'Die Laterne brennt.':'The lantern is burning.','Die Laterne ist kalt.':'The lantern is cold.',
 'Die Laterne brennt. In der Nacht sind die nächsten Flüchtlinge durchs Moor gekommen. Alle.':'The lantern is burning. In the night, the next refugees made it through the bog. All of them.',
 '{Er|Sie} hat sie stehen lassen. Kael hat das Licht stehen lassen.':'{He|She} left it. Kael left the light burning.',
 'Die Laterne ist gelöscht. Das Glas ist gesprungen.':'The lantern has been put out. The glass is cracked.',
 'Arnulf und Luise sind heute Morgen losgegangen. Ohne Licht. Ins Moor.':'Arnulf and Luise set out this morning. Without a light. Into the bog.',
 'Aus dem Nebel steigen Schatten. Echte. Tote, um die keiner geweint hat.':'Shadows rise from the fog. Real ones. The dead nobody wept for.',
 'Die Schatten des Moors kommen näher!':'The shadows of the bog close in!','Tarek schlägt sich mit letzter Kraft frei.':'With the last of his strength, Tarek fights his way free.',
 'Arnulf steht bis zu den Knien im Schlamm und ruft nach seiner Frau.':'Arnulf stands knee-deep in the mud, calling for his wife.',
 'Luise! Sie war direkt hinter mir! Es war so dunkel...':'Luise! She was right behind me! It was so dark...','Ich bring dich raus. Halt dich an mir fest.':'I\'ll get you out. Hold on to me.',
 'Zwischen den Binsen liegt ein Tuch. Darunter ist es still.':'A cloth lies among the rushes. Beneath it, everything is still.','Luise. ...Es tut mir leid.':'Luise. ...I\'m sorry.',
 'Auf Bertolds Fensterbrett liegt Tareks Notizbuch. Er hatte es gestern dort vergessen.':'Tarek\'s notebook lies on Bertold\'s windowsill. He left it there yesterday.',
 'Darin stehen Namen. Seit Kessel jeden einzelnen. Links die Geretteten, rechts die Toten.':'It is full of names. Every single one since Kessel. The saved on the left, the dead on the right.',
 'Heute dazugekommen:':'Added today:','rechts:':'right side:',
 'Ich bin immer einen Tag vor {ihm|ihr}. Ich frage mich, ob {er|sie} es nicht sieht, oder nicht sehen will.':'I\'m always one day ahead of {him|her}. I wonder whether {he|she} doesn\'t see it, or doesn\'t want to.',
 'Ich bin immer einen Tag vor ihr. Ich frage mich, ob sie es nicht sieht, oder nicht sehen will.':'I\'m always one day ahead of her. I wonder whether she doesn\'t see it, or doesn\'t want to.',
 'Ich habe {ihm|ihr} beim Apfelbaum die Hälfte meines Apfels gegeben. Ich dachte, das hält.':'Under the apple tree I gave {him|her} half my apple. I thought that would last.',
 'Ich habe ihr beim Apfelbaum die Hälfte meines Apfels gegeben. Ich dachte, das hält.':'Under the apple tree I gave her half my apple. I thought that would last.',
 'Was tut Tarek mit dem Notizbuch?':'What does Tarek do with the notebook?','Zurücklassen':'Leave it behind','Für Kael bereitlegen':'Leave it out for Kael',
 'Weidenau. In Jorins Stall. {Er|Sie} kommt immer zurück dorthin. Vielleicht liest {er|sie} es.':'Weidenau. In Jorin\'s barn. {He|She} always comes back there. Maybe {he|she}\'ll read it.',
 'Weidenau. In Jorins Stall. Sie kommt immer zurück dorthin. Vielleicht liest sie es.':'Weidenau. In Jorin\'s barn. She always comes back there. Maybe she\'ll read it.',
 'Nein. Es sind meine Toten. {Er hat seine|Sie hat ihre} eigenen.':'No. These are my dead. {He has his|She has her} own.','Nein. Es sind meine Toten. Sie hat ihre eigenen.':'No. These are my dead. She has her own.',
 'Die Gestalt im Schlamm atmet noch. Die Laterne in ihrer Hand flackert.':'The figure in the mud is still breathing. The lantern in its hand flickers.',
 'Liegen lassen':'Leave it be','Zuschlagen':'Strike',
 'Kael wendet sich ab. Hinter {ihm|ihr} brennt die Laterne weiter.':'Kael turns away. Behind {him|her}, the lantern keeps burning.',
 'Kaels Klinge fährt herab. Die Laterne erlischt.':'Kael\'s blade comes down. The lantern goes out.',
 'Namen. Links die Geretteten, rechts die Toten. Er hat sie alle gezählt. Ich keinen.':'Names. The saved on the left, the dead on the right. He counted every one of them. I counted none.',
 'In Jorins Stall, unter dem Futtertrog, liegt ein abgegriffenes Notizbuch.':'In Jorin\'s barn, under the feeding trough, lies a well-worn notebook.',
 'Seite um Seite Namen. Links die Geretteten, rechts die Toten. Ganz vorne steht: „Kessel. Zweihundertzwölf.“':'Page after page of names. The saved on the left, the dead on the right. On the very first page: "Kessel. Two hundred and twelve."',
 '„Möwenbucht. Jannik, sieben Jahre. Der Kutter kam, weil ein Ritter die Richtung gezeigt hat.“':'"Gull Bay. Jannik, seven years old. The cutter came because a knight pointed the way."',
 '„Bergpass. Matthis Brandt, unter dem Schnee.“':'"Mountain Pass. Matthis Brandt, under the snow."','„Bergpass. Familie Brandt, vom Orden verschleppt.“':'"Mountain Pass. The Brandt family, taken by the Order."','„Irrmoor. Luise. Bertold. Die Laterne war aus.“':'"Misty Bog. Luise. Bertold. The lantern was out."',
 'Auf der letzten Seite: „Für Kael. Falls du irgendwann hinsehen willst.“':'On the last page: "For Kael. In case you ever want to look."',
 'Das sind... Namen. Nur Namen. Schatten haben keine Namen.':'These are... names. Just names. Shadows don\'t have names.',
 'Er hat jeden aufgeschrieben. Ich habe keinen einzigen gefragt, wie er heißt.':'He wrote down every one. I never asked a single one of them their name.',
 'Ein abgegriffenes Notizbuch voller Schattenschrift. Zwei Spalten. Die rechte ist länger.':'A well-worn notebook full of shadow-script. Two columns. The right one is longer.',
 'Tareks Notizbuch. Links die Geretteten, rechts die Toten. Auf der letzten Seite steht Kaels Name.':'Tarek\'s notebook. The saved on the left, the dead on the right. Kael\'s name is on the last page.',
 'Das Wrack.':'The wreck.','Am Strand liegt ein verkohltes Boot. In eine Planke hat jemand einen Namen geritzt: Jannik.':'A charred boat lies on the beach. Someone has carved a name into one plank: Jannik.',
 'Bertolds Laterne steht im Schlamm. Das Glas ist gesprungen. Jemand hat einen Kranz aus Binsen darum gelegt.':'Bertold\'s lantern stands in the mud. The glass is cracked. Someone has laid a wreath of rushes around it.',
 'Ein umgestoßenes Steinmännchen. Daneben eine Kindermütze, steif gefroren.':'A toppled cairn. Next to it, a child\'s cap, frozen stiff.',
 'In Weidenau, in Jorins Stall, liegt etwas für Kael.':'In Weidenau, in Jorin\'s barn, something is waiting for Kael.',
 'Unter „Erinnerungen“ wartet ein Kapitel, das nicht Kaels ist: Einen Tag voraus.':'Under "Memories" a chapter is waiting that isn\'t Kael\'s: One Day Ahead.',
 'Ein Notizbuch voller Schattenschrift lag in Jorins Stall. Zwei Spalten. Ich habe es eingesteckt, ich weiß nicht, warum.':'A notebook full of shadow-script was lying in Jorin\'s barn. Two columns. I took it with me. I don\'t know why.',
 'Tarek schreibt die Namen auf. Die Geretteten links, die Toten rechts. Die rechte Seite ist meine.':'Tarek writes down the names. The saved on the left, the dead on the right. The right side is mine.',
 'Tarek ist mir immer einen Tag voraus. Er zählt, was ich hinterlasse.':'Tarek is always one day ahead of me. He counts what I leave behind.',
 'Zwischen Kaels Erinnerungen liegt eine fremde: Einen Tag voraus. Tarek, zwischen Kapitel 2 und 3.':'Among Kael\'s memories lies one that isn\'t his: One Day Ahead. Tarek, between chapters 2 and 3.',
 'Einen Tag voraus spielen':'Play One Day Ahead','Kaels Erinnerungen ansehen':'Look at Kael\'s memories',
 'Weißt du, was ich in den letzten Tagen getan habe, Kael? Ich habe nur noch gerettet, was übrig war.':'Do you know what I\'ve been doing these last few days, Kael? Saving whatever was left.',
 'Ein Boot. Eine Laterne. Eine Mütze im Schnee. Du bist nie weit genug hinter mir.':'A boat. A lantern. A cap in the snow. You\'re never far enough behind me.',
 'Ich bin müde, Kael. Aber die Brandts sind im Kloster. Und Haukes Segel ist hinter den Inseln.':'I\'m tired, Kael. But the Brandts are at the monastery. And Hauke\'s sail is past the islands.',
 'Vielleicht reicht ein Tag Vorsprung ja doch.':'Maybe one day\'s head start is enough after all.',
 'Am Seitenportal steht ein alter Mann mit Fischernetz über der Schulter. Hauke.':'At the side door stands an old man with a fishing net over his shoulder. Hauke.',
 'Tarek hat erzählt, dass du heute hier bist. Unten am Fluss liegt ein Boot, falls es schiefgeht.':'Tarek told me you\'d be here today. There\'s a boat down by the river, in case it goes wrong.',
 'Ich kenne die Krypta. Die Wachen am Ostgang schlafen um diese Zeit. Hier, für den Aufstieg.':'I know the crypt. The guards in the east passage sleep at this hour. Here, for the climb.',
 'Du hast meine Laterne brennen lassen. Jetzt leuchte ich dir.':'You let my lantern burn. Now I\'ll light your way.',
 'Tarek schickt mich. Ein alter Mann mit Laterne fällt in einer Kirche nicht auf.':'Tarek sent me. An old man with a lantern doesn\'t stand out in a church.',
 'Erhalten: Äther ×2':'Received: Ether ×2',
 'Kael hat Tareks Notizbuch noch bei sich.':'Kael still has Tarek\'s notebook.',
 '„Ich weiß, wie viele du geopfert hast.“':'"I know how many you sacrificed."','Nichts sagen':'Say nothing',
 'Ich weiß, wie viele du geopfert hast. Tarek hat sie aufgeschrieben. Jeden Namen, seit Kessel.':'I know how many you sacrificed. Tarek wrote them down. Every name, since Kessel.',
 'Kael hält das Notizbuch hoch. Magnus starrt auf die rechte Spalte.':'Kael holds up the notebook. Magnus stares at the right-hand column.',
 'Zweihundertzwölf. Ich habe nie gezählt. Ich habe mir verboten zu zählen.':'Two hundred and twelve. I never counted. I forbade myself to count.',
 'Der Junge hat sie gezählt. Mein Knappe. Natürlich hat er das.':'The boy counted them. My squire. Of course he did.',
 'Die Namen auf den Gräbern las Kael aus Tareks Notizbuch vor:':'Kael read the names for the graves out of Tarek\'s notebook:',
 'Fenja':'Fenja','Ole':'Ole','Tilda':'Tilda','Ebba':'Ebba','Sieglinde Brandt':'Sieglinde Brandt','Matthis Brandt':'Matthis Brandt'
});
// Endtexte und Namen
for(const [k,v] of [
 ['Auf der Flucht über die Berge trafen Kael und Lyra Fremde, die sie nicht kannten.','On their flight over the mountains, Kael and Lyra met strangers they did not know.'],
 ['Auf der Flucht über die Berge trafen Kael und Lyra eine Familie. Ein Mädchen erzählte von einem Mann mit silbernem Haar.','On their flight over the mountains, Kael and Lyra met a family. A little girl told them about a man with silver hair.'],
 ['Auf der Flucht über die Berge trafen Kael und Lyra Familien, deren Namen Kael schon einmal gelesen hatte. In Tareks Schrift.','On their flight over the mountains, Kael and Lyra met families whose names Kael had read before. In Tarek\'s handwriting.'],
 ['Auf der Flucht über die Berge kannte Kael fast jedes Gesicht. Fenja. Die Brandts. Arnulf. Sie alle hatte Tarek über die Grenze gebracht.','On the flight over the mountains, Kael knew almost every face. Fenja. The Brandts. Arnulf. Tarek had brought every one of them across the border.'],
 ['Nach Weidenau kehrten nur wenige zurück. An den meisten Türen klopfte niemand.','Only a few returned to Weidenau. At most of the doors, nobody knocked.'],
 ['Nach Weidenau kehrten einige zurück. Genug für eine Ernte.','Some returned to Weidenau. Enough for a harvest.'],
 ['Nach Weidenau kehrten viele zurück. Im Herbst gab es wieder ein Erntefest.','Many returned to Weidenau. In autumn there was a harvest festival again.'],
 ['Nach Weidenau kehrten so viele zurück, dass die Siedler neue Häuser bauen mussten. Neben den alten, nicht an ihrer Stelle.','So many returned to Weidenau that the settlers had to build new houses. Next to the old ones, not in their place.'],
 ['Im Orden feierte man den Fang eines Schmugglerboots in der Möwenbucht. Man nannte es „das Schmugglerwrack“.','The Order celebrated the capture of a smugglers\' boat in Gull Bay. They called it "the smugglers\' wreck".'],
 ['Tarek ist noch immer einen Tag voraus. Aber jetzt wartet er an jeder Kreuzung, bis Kael nachkommt.','Tarek is still one day ahead. But now he waits at every crossroads until Kael catches up.'],
 ['Tarek ist noch immer einen Tag voraus. Kael hat ihn nie wieder eingeholt.','Tarek is still one day ahead. Kael never caught up with him again.'],
 ['Der Orden jagt Tarek bis heute. Er ist ihm immer einen Tag voraus.','The Order is still hunting Tarek. He is always one day ahead of them.'],
 ['Der Orden meldete Tarek tot. Sein Notizbuch hat nie jemand gefunden.','The Order reported Tarek dead. No one ever found his notebook.'],
 ['Jannik, sieben Jahre','Jannik, seven years old'],['Familie Brandt, vom Orden verschleppt','the Brandt family, taken by the Order'],
 ['die kleine Tilda','little Tilda'],['Bertold, der Einsiedler','Bertold the Hermit']
]){I18N_D[k]=v}
