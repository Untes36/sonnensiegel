// Sunseal · Enden: „Das Vergessen“, „Die Laterne“, die letzte Szene hinter den Bergen, zurück zur letzten Entscheidung, Hinweise
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (direkt vor start.js).
/* Neues Ende: Eintrag in ENDS (Galerie), in EZ_HINWEIS (Hinweis auf der Endkarte), Tafeln über absTafeln, dann endCard(…,id).
   Neue Entscheidung, zu der man zurückkehren können soll: an ihrem Anfang ezMerken() aufrufen. */

/* ---------- Zurück zur letzten Entscheidung ---------- */
const EZ_KEY='sonnensiegel-weiche';
let EZ_W=null;// {id, st}: Spielstand kurz vor der letzten Entscheidung, als Text
function ezMerken(){
  if(!S||S.rb||S.tt)return;
  S.weiche=Date.now();EZ_W={id:S.weiche,st:JSON.stringify(S)};
  try{localStorage.setItem(EZ_KEY,JSON.stringify(EZ_W))}catch(e){}
}
// Nur die Entscheidung dieses Durchgangs zählt. Nach dem Neuladen der Seite liegt sie noch im Gerät
function ezLesen(){
  if(!S||!S.weiche)return null;
  let w=EZ_W;if(!w||w.id!==S.weiche)try{w=JSON.parse(localStorage.getItem(EZ_KEY)||'null')}catch(e){w=null}
  if(!w||w.id!==S.weiche)return null;
  try{const st=JSON.parse(w.st);return st&&st.party&&MAPS[st.map]?st:null}catch(e){return null}
}
const ezDa=()=>!!ezLesen();
function ezZurueck(){
  const st=ezLesen();if(!st){pending=title_;return}
  // In der Höhle löst das Feld selbst die Szene aus: einen Schritt davor hinstellen
  if(st.map==='hoehle'){if(st.y===0){st.y=1;st.dir=0}else if(st.y===12){st.y=11;st.dir=0}}
  pending=()=>resume(st);
}
{const alt=finale;finale=async function(){ezMerken();return alt()}}
{const alt=hoehleExit;hoehleExit=async function(){ezMerken();return alt()}}
{const alt=bossAurelian;bossAurelian=async function(){ezMerken();return alt()}}

/* ---------- Hinweise auf fehlende Enden ---------- */
const EZ_HINWEIS={
 licht:['Vertrau dem Siegel bis zuletzt.','Trust the seal to the very end.'],
 vergessen:['Leg das Siegel in der Höhle ab und geh nach Aurenhall. Aurelian hat dort ein Angebot für dich.','Take off the seal in the cave and go to Aurenhall. Aurelian has an offer for you there.'],
 wahrheit:['Leg das Siegel in der Höhle ab und lass Aurenhall hinter dir.','Take off the seal in the cave and leave Aurenhall behind.'],
 urteil:['Leg das Siegel in der Höhle ab und stell Aurelian zur Rede.','Take off the seal in the cave and confront Aurelian.'],
 wandel:['Finde alle Risse und geh wenigstens einmal ein Risiko für andere ein: Lass Menschen fliehen, oder sei im Bericht ehrlich. Dann liegt am Altar mehr als eine Wahl.','Find every crack, and take a risk for others at least once: let people escape, or be honest in your report. Then the altar offers more than one choice.'],
 hain:['Hör der alten Hedda zu und tritt dem Alten Kreis bei.','Listen to old Hedda and join the Old Circle.'],
 nacht:['Tritt der Letzten Dämmerung bei und tu, was Imperia verlangt.','Join the Last Dusk and do what Imperia asks.'],
 laterne:['Tritt der Letzten Dämmerung bei und brich mit ihr, obwohl du zu selten genau hingesehen hast.','Join the Last Dusk and break with it, even though you too rarely looked closely.']
};
for(const k in EZ_HINWEIS)I18N_D[EZ_HINWEIS[k][0]]=EZ_HINWEIS[k][1];
function ezHinweise(M=meta()){
  const e=M.ends||[];
  return `<div class="ezh"><h2>Hinweise auf fehlende Enden</h2>${ENDS.filter(([k])=>!e.includes(k)&&EZ_HINWEIS[k]).map(([k])=>`<p class="nt">◇ ${esc(tr(EZ_HINWEIS[k][0]))}</p>`).join('')}</div>`;
}

/* ---------- Galerie und Erfolge ---------- */
ENDS.splice(1,0,['vergessen','Das Vergessen']);ENDS.push(['laterne','Die Laterne']);
ACH.push({id:'vergessen',n:'Das Vergessen',d:'Erreiche das Ende „Das Vergessen“.',t:M=>(M.ends||[]).includes('vergessen')},{id:'laterne',n:'Die Laterne',d:'Erreiche das Ende „Die Laterne“.',t:M=>(M.ends||[]).includes('laterne')});

/* ---------- Ende „Das Vergessen“: Kael kennt die Wahrheit und nimmt das Siegel trotzdem zurück ---------- */
let VG_SZENE=null;// die Gefährten als Schatten in der Kathedrale
const VG_PLATZ=[[9,5],[12,5],[8,6],[13,6],[9,7],[12,7],[8,8],[13,8],[9,9],[12,9],[10,8]];
{const alt=ents0;ents0=function(){const r=alt();return VG_SZENE&&S.map==='dom'?[...r.filter(e=>e.id==='aurel'),...VG_SZENE]:r}}
async function endingVergessen(){
  const f=S.flags,wer=S.party.filter(m=>m.id!=='kael'&&m.id!=='wolf'),nox=has('wolf');
  f.vergessen=1;
  VG_SZENE=wer.map((m,i)=>({id:'vg'+m.id,x:VG_PLATZ[i%VG_PLATZ.length][0],y:VG_PLATZ[i%VG_PLATZ.length][1],lk:lookOf(m),shadow:1}));
  if(nox)VG_SZENE.push({id:'vgwolf',x:11,y:5,lk:lookOf(S.party.find(m=>m.id==='wolf'))});
  const ruf=async t=>say('Schatten',garble(gT(t),.45));
  await K('Schatten. In der Kathedrale. Wie sind sie hereingekommen?');
  await say('Aurelian','Dir hinterher, Kael. Sie laufen dir immer hinterher.');
  if(has('lyra'))await ruf('Kael... sieh mich an...');
  if(has('tarek'))await ruf('Nicht schon wieder. Bitte nicht schon wieder.');
  if(has('cassian'))await ruf('Legt es ab! Ihr habt es mir selbst gezeigt!');
  if(await ask('Die Schatten rühren sich nicht. Sie greifen nicht an.',['Angreifen','Warten'])===0){
    await Nar('Kael hebt die Waffe. Der vorderste Schatten hebt nur die Hände.');
    await Nar('Sie laufen erst, als Kael schon läuft.')
  }else{
    await Nar('Kael wartet. Die Schatten warten auch. Einer von ihnen weint.');
    await say('Aurelian','Lass sie gehen. Heute ist ein Festtag.');
    await Nar('Einer nach dem anderen gehen sie rückwärts zum Portal. Keiner dreht {ihm|ihr} den Rücken zu.')}
  await fadeTo(1,500);VG_SZENE=VG_SZENE.filter(e=>e.id==='vgwolf');await fadeTo(0,700);
  if(nox)await Nar('Nur Nox bleibt sitzen, mitten auf dem Teppich. Niemand hat ihn gerufen.');
  await fadeTo(1,900);mode='black';VG_SZENE=null;await fadeTo(0,10);
  await Nar('Am nächsten Morgen wusste Kael nicht mehr, dass es eine Höhle gegeben hatte.');
  await Nar('Feldherr Magnus fragte nach Lyra. Kael fragte, wer das sei.');
  await Nar('Magnus nickte. Dann ging er sehr schnell hinaus.');
  await Nar('Im Herbst zog Kael nach Morgenstein. Das Kloster war leer. Auf dem Tisch stand Suppe, und sie war noch warm.');
  await K('Einen Tag zu spät.');
  await endeTag('licht');
  await Nar('Im Winter fand Kael unter der Matratze ein Tagebuch. Die Schrift sah aus wie die eigene. Lesen ließ sich kein Wort.');
  await K('Dämonenschrift.');
  await Nar('{Er|Sie} warf es ins Feuer und sah zu, bis nichts mehr davon übrig war.');
  await K('Das Licht irrt nicht.');
  await endCard('Ende · Das Vergessen','Kael hat die Wahrheit gesehen.\n{Er|Sie} wollte sie nicht behalten.','Es gibt andere Enden. In den meisten kniet Kael nicht.','vergessen');
}
// Tarek und die Gefährten sind entkommen, auch wenn der Orden siegt
{const alt=tarekAusgang;tarekAusgang=art=>art==='licht'&&S.flags.vergessen?'gejagt':alt(art)}

/* ---------- Das Siegel auf dem Altar zerschlagen ---------- */
async function siegelBruch(){
  await Nar('Kael hebt den Sonnenstab vom Boden auf. Er ist leichter, als er aussah.');
  await Nar('Der erste Schlag macht nur einen Kratzer. Der zweite klingt wie eine Glocke.');
  await fadeTo(1,120);sfx('lvl');await sleep(400);await fadeTo(0,900);
  await Nar('Beim dritten zerspringt das große Siegel. In ganz Aurenhall fassen sich Menschen an die Brust, und keiner weiß, warum.');
}

/* ---------- Hinter den Bergen: die letzte spielbare Szene im Ende „Die Wahrheit“ ---------- */
// Nicht in OUTDOOR: Hier überfällt Kael niemand mehr, und es bleibt immer Abend.
MAPS.bergheim={name:'Hinter den Bergen',bg:'feld',rows:[
  'GGGGGGGGGGGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGGGGGGGGGG',
  'GGG..g.g.gGG....RRRRR.GG',
  'GG...........F..HHHHH.GG',
  'GG...g.g.g......HHDHH..G',
  'G.................,....G',
  'G....F...........,,....G',
  'G.........,,,,,,,,..T..G',
  'GT........,............T',
  'T...xxx...,......F.....T',
  'T...xxx...,.........T..T',
  'TT.......,,...........TT',
  'TTTT.....,.......F..TTTT',
  'TTTTTTTTT,TTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTT'],exits:[]};
LI_ORT.bergheim={...LI_WARM,...LI_ABEND};
GB_STIL.bergheim={dach:['stroh','braun'],wand:['#c8b48c','#94805a','#e0d0a8'],balken:'#5a4028',bretter:1};
WMN.bergheim='Hinter den Bergen';NO_TRAVEL.bergheim='Kael will nirgendwo mehr hin.';
const bhDrei=()=>!!(S.flags.bhHanne&&S.flags.bhStein&&S.flags.bhLyra);
const BH_REDE={// wer mitgekommen ist, hat einen Platz und einen Satz: [x, y, Deutsch, Englisch]
 tarek:[7,9,'Der Baum am Feld ist ein Apfelbaum. Er trägt erst in fünf Jahren. Ich habe Zeit. Du auch.','That tree by the field is an apple tree. It won’t bear fruit for five years. I have time. So do you.'],
 cassian:[11,10,'Ich halte Wache. Es kommt nie jemand. Das ist der beste Posten, den ich je hatte.','I’m on watch. Nobody ever comes. It’s the best post I’ve ever had.'],
 ivette:[19,7,'Die Kinder husten nicht mehr. Ich schreibe jeden Abend auf, was geholfen hat. Falls es jemand braucht.','The children have stopped coughing. Every evening I write down what helped. In case someone needs it.'],
 sigrun:[3,6,'Im Winter wird es hier hart. Gut. Hart kann ich.','Winters are hard up here. Good. Hard I can do.'],
 morla:[21,5,'Haferbrei? Es gibt immer Haferbrei, Ritterlein.','Porridge? There’s always porridge, little knight.'],
 serana:[14,11,'Hier gibt es nichts zu stehlen. Ich habe zweimal nachgesehen.','There’s nothing to steal here. I checked twice.'],
 hasel:[7,11,'Der Boden ist mager. Ich rede ihm gut zu. Die Rüben haben schon geantwortet.','The soil is thin. I’ve been talking to it nicely. The turnips have already answered.'],
 levin:[19,9,'Sechs Lichter am Pass, jede Nacht. Falls noch jemand unterwegs ist.','Six lights at the pass, every night. In case someone is still on the way.']};
for(const k in BH_REDE)I18N_D[BH_REDE[k][2]]=BH_REDE[k][3];
{const alt=ents0;ents0=function(){
  if(S.map!=='bergheim')return alt();
  const f=S.flags,r=[
   {id:'bhLyra',x:18,y:6,wx:-16,lk:lookOf(S.lyraM||mkMember('lyra')),talk:bhLyra},
   {id:'bhHanne',x:13,y:6,look:'hanne',talk:bhHanne},
   {id:'mila',x:15,y:9,look:'mila',talk:()=>say('Mila','Lyra sagt, ich kann jetzt alle Buchstaben. Nur das Q mag ich nicht.')},
   {id:'tomek',x:6,y:8,look:'tomek',talk:()=>say('Tomek','Du hackst zu große Stücke. Mein Papa hat sie immer kleiner gemacht.')}];
  [[5,2],[7,2],[9,2],[5,4],[7,4],[9,4]].forEach(([x,y],i)=>r.push({id:'bhStein'+(i||''),x,y,spot:1,talk:bhStein}));
  for(const id in BH_REDE)if(has(id)){const[x,y,t]=BH_REDE[id];r.push({id:'bh_'+id,x,y,lk:lookOf(S.party.find(m=>m.id===id)),talk:()=>say(BASE[id].n,t)})}
  if(has('wolf'))r.push({id:'bhNox',x:14,y:8,lk:lookOf(S.party.find(m=>m.id==='wolf')),talk:()=>Nar('Nox liegt in der Sonne. Er macht ein Auge auf, sieht Kael an und macht es wieder zu.')});
  if(bhDrei())r.push({id:'bhGast',x:9,y:12,look:'fluechtling',talk:bhGast});
  return r}}
{const alt=mutterZiel;mutterZiel=function(){
  if(S.map!=='bergheim')return alt();
  const f=S.flags,z=(id,t)=>({map:'bergheim',id,t});
  return!f.bhHanne?z('bhHanne','Ziel: Hanne hat etwas in der Hand'):!f.bhStein?z('bhStein','Ziel: Zu den Steinen am Hang'):!f.bhLyra?z('bhLyra','Ziel: Mit Lyra sprechen'):z('bhGast','Ziel: Unten am Weg steht jemand')}}
{const alt=fqSide;fqSide=function(){return S.map==='bergheim'?[]:alt()}}

async function bhStart(){
  await fadeTo(1,700);mode='black';await fadeTo(0,10);
  await Nar('Kael kehrte nie in die Sonnenburg zurück.');
  await Nar('Sie gingen neun Tage. Am zehnten roch die Luft nach Holz und nicht mehr nach Rauch.');
  await Nar('Ein Jahr später, in einem Tal hinter den Bergen.');
  await fadeTo(1,10);S.dir=0;await go('bergheim',11,8);
  await K('Die Axt braucht eine neue Schneide. Morgen.');
  save();
}
async function bhWeiter(){if(bhDrei()&&!S.flags.bhDa){S.flags.bhDa=1;await Nar('Unten am Weg steht ein Mann mit einem Bündel. Er muss lange gegangen sein.')}save()}
async function bhHanne(){
  if(S.flags.bhHanne)return say('Hanne','Er fliegt nur nach links. Das macht nichts.');
  await say('Hanne','Der Vogel fliegt wieder schief.');
  await Nar('Hanne hält Kael den Holzvogel hin. Der neue Flügel ist heller als der alte.');
  await K('Soll ich ihn noch einmal machen?');
  await say('Hanne','Nein. Er soll so bleiben. Damit man sieht, dass er kaputt war.');
  S.flags.bhHanne=1;await bhWeiter();
}
async function bhStein(){
  const f=S.flags;
  if(f.bhStein)return Nar('Jemand hat Blumen hingelegt. Es war nicht Kael.');
  const N=['Jorin','Hauke','Gunnar',...(f.bertoldV===1||f.tarek_bertold===1?[]:['Bertold']),'Ansgar'];
  await Nar('Steine am Hang. Unter ihnen liegt niemand. Kael hat sie trotzdem gesetzt.');
  await Nar(N.join('. ')+'.');
  await Nar('Der letzte Stein hat keinen Namen. Er ist für alle, nach denen Kael nie gefragt hat.');
  if(S.memo.includes('brief')){
    await Nar('Im Winter hat Kael einen Brief in die Sonnenburg geschickt, an Jorins Mutter. Darin stand alles. Eine Antwort kam nie.');
    await Nar('Aber im Frühjahr lag ein Kümmelbrot vor der Tür, in ein blaues Tuch gewickelt.')}
  f.bhStein=1;await bhWeiter();
}
async function bhLyra(){
  if(S.flags.bhLyra)return Ly('Das Essen wird kalt.');
  await Ly('Du hast wieder das ganze Holz allein gehackt.');
  await K('Ich war wach.');
  await Ly('Ich weiß. Ich auch.');
  await Nar('Eine Weile sieht sie ins Tal hinunter.');
  await Ly('Ich sage es auch heute nicht, Kael.');
  await K('Ich weiß.');
  await Ly('Kommst du zum Essen?');
  S.flags.bhLyra=1;await bhWeiter();
}
async function bhGast(){
  await say('Fremder','Man hat mir gesagt, hier oben darf man bleiben.');
  await K('Ja. Es ist noch Suppe da.');
  await say('Fremder','Ich komme aus Weidenau. Aus dem, was davon übrig ist.');
  await Nar('Er sieht Kael an. Dann die Narbe, wo einmal ein Siegel war.');
  await say('Fremder','Und wer bist du?');
  const r=await ask('Was sagt Kael?',['„Ich war {der Ritter|die Ritterin} aus Weidenau.“','„Ich hacke hier das Holz.“']);
  S.flags.bhWort=r===0?1:2;
  if(r===0){
    await Nar('Der Mann stellt sein Bündel ab. Sehr langsam.');
    await say('Fremder','Mein Bruder hatte eine Mistgabel. Mehr hatte er nicht.');
    await K('Ich erinnere mich an ihn. Er hatte einen Sohn. Tomek ist hier.');
    await Nar('Der Mann rennt los. An der Tür bleibt er stehen und dreht sich um. Er sagt nichts. Aber er hat es gehört.');
    await Nar('An diesem Abend isst Kael draußen auf den Stufen. Nach einer Weile kommt Hanne heraus und setzt sich dazu.');
  }else{
    await say('Fremder','Dann danke für das Feuer.');
    await Nar('Er geht hinein. Drinnen ruft Tomek einen Namen, und jemand fängt an zu weinen.');
    await Nar('Durch die Tür hört Kael, wie Tomek seinem Onkel erklärt, wer da draußen das Holz hackt.');
    await Nar('Danach ist es lange still.')}
  return endingB3();
}

/* ---------- Weidenau: das Urteil, die letzte spielbare Szene im Ende „Das Urteil“ ---------- */
// S.flags.ur: 1 = Kael kommt an, 2 = der erste Morgen. S.flags.urW: was Kael geantwortet hat (1 gestanden, 2 geschwiegen, 3 Namen)
MAPS.urteilsplatz={name:'Weidenau',bg:'dorf',rows:[
  'TTTTTTTTTTTTTTTTTTTTTTTT',
  'T..RRRR.......RRRR.....T',
  'T..HHHH.......HHHH..F..T',
  'T..HDHH.......HHDH.....T',
  'T....,..........,......T',
  'T....,....,,,,,,,..g.g.T',
  'T....,,,,,,,,,,,.......T',
  'T.......,,,~,,,,...g.g.T',
  'T,,,,,,,,,,,,,,,,,,,,,,T',
  'T.........,,,,,........T',
  'T....,,,,,,............T',
  'T..RRRR.,.....RRRRRR...T',
  'T..HHHH.,.....HHHHHH...T',
  'T..HHDH.,.....HHHDHH...T',
  'T....,,,,.......,......T',
  'T...F............F.....T',
  'T......................T',
  'TTTTTTTTTTTTTTTTTTTTTTTT'],exits:[]};
LI_ORT.urteilsplatz={...LI_WARM,...LI_ABEND};
GB_STIL.urteilsplatz=GB_STIL.dorf;
WMN.urteilsplatz='Weidenau';NO_TRAVEL.urteilsplatz='Kael bleibt hier.';
OS_DINGE.urteilsplatz=[['heu',10,3],['kuebel',3,4,{v:1}],['kuebel',18,4,{v:2}],['holz',21,13]];
let UR_T=-1e9,UR_DA=0;// letzter Glockenschlag, Mara steht daneben
const urAmZiel=()=>S.map==='urteilsplatz';
// Allein und ohne Waffe
{const alt=lookOf;lookOf=function(m){const l=alt(m);if(!S||!urAmZiel()||m.id!=='kael')return l;const o={...l,w:null,ohneSch:1};delete o.sch;return o}}
Object.assign(PORT,{'Müllerin':'muellerin'});
Object.assign(ORT_BILD,{
 urglocke(R,x,y){// Zwei Pfosten, ein Balken, noch kein Dach. Die Glocke schwingt nach jedem Schlag aus
  const d=(now-UR_T)/1000,w=d<4?Math.round(Math.sin(d*7)*4*Math.exp(-d*.9)):0;
  R(x-8,y+12,33,3,'rgba(0,0,0,.35)');
  for(const a of[-8,20]){R(x+a,y-30,5,45,'#1a1020');R(x+a+1,y-29,3,43,'#8a5e36');R(x+a+1,y-29,1,43,'#b88650')}
  R(x-10,y-34,37,6,'#1a1020');R(x-9,y-33,35,4,'#96683e');R(x-9,y-33,35,1,'#c08a50');R(x+7,y-29,3,4,'#8a8c98');
  const g=x+w;R(g+2,y-26,13,4,'#1a1020');R(g+3,y-25,11,3,'#e0b050');R(g,y-23,17,15,'#1a1020');R(g+1,y-22,15,13,'#c8963a');R(g+2,y-22,4,13,'#f6d880');R(g+12,y-22,3,13,'#8e6222');R(g+1,y-15,15,1,'#8e6222');
  R(g-2,y-9,21,5,'#1a1020');R(g-1,y-8,19,3,'#e0b050');R(g-1,y-8,19,1,'#fff0b0');R(g+7+Math.sign(w),y-4,3,4,'#5a4020');R(x+8,y,1,9,'#d8c8a0');R(x+7,y+8,3,2,'#b09868')},
 urbrief(R,x,y){R(x+1,y+13,14,2,'rgba(0,0,0,.35)');R(x+1,y+5,14,9,'#1a1020');R(x+2,y+6,12,7,'#8a8a90');R(x+2,y+6,12,2,'#b4b4bc');R(x+4,y+3,9,5,'#1a1020');R(x+5,y+4,7,3,'#f0e6c8');R(x+6,y+5,5,1,'#9a8a70')}
});
// Eigener Glockenton: ein tiefer Schlag, der lange ausklingt
function urKlang(){
  UR_T=now;if(muted||!OPT.sfx||!audio()||AC.state!=='running')return;
  const t=AC.currentTime+.01,out=AC.createGain();out.gain.value=VOL[OPT.sfx];out.connect(AC.destination);
  for(const[q,v,d]of[[.5,.10,4.5],[1,.12,3.4],[1.19,.07,2.4],[1.5,.05,1.9],[2,.06,1.5],[2.74,.03,.8],[4.1,.02,.35]]){
    const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=294*q;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.05)}
  setTimeout(()=>out.disconnect(),5200);
}
// Wer durch Kaels Hand starb, je nach Durchgang. Jorin kommt immer zuletzt
function urNamen(){
  const f=S.flags,lebt=f.bertoldV===1||f.tarek_bertold===1,N=['Hauke','Gunnar',...(lebt?[]:['Bertold']),'Ansgar'];
  for(const k of TT_FLAGS)N.push(...ttNamen(k)[1].map(x=>tr(x).split(',')[0]));
  return[...new Set(N)].filter(n=>!lebt||n!=='Bertold')}
// Die Toten aus Kapitel 6 (K6_NAMEN in weidenau.js; Jorin steht schon für sich). Was Kael dort gefunden hat, steht auf dem Blatt.
// Den Rest ruft der Platz dazu, auch alles, wenn das Kapitel übersprungen wurde oder der Spielstand älter ist
const UR_GRUPPEN=['hilde','muehle','rieke','zaun'];
const urK6Hat=k=>!!S.flags.k6End&&(k==='zaun'||!!S.flags['k6n_'+k]);
const urBlatt=()=>UR_GRUPPEN.filter(urK6Hat),urFehlt=()=>UR_GRUPPEN.filter(k=>!urK6Hat(k));
const UR_RUF={
  hilde:[['Alter Mann','Enna. Tilo. Hedwig. Marlis. Burkhard.'],['Bäuerin','Ilse. Dietlind. Hiltrud. Notburga. Frauke. Alwin.']],
  muehle:[['Müllerin','Merle. Eike. Klara. Sie sind stehen geblieben, damit die Kleinen laufen konnten.']],
  rieke:[['Alter Mann','Gottlieb. Der mit dem Bart.']],
  zaun:[['Tomek','Linhart. So heißt mein Papa.']]};
// Wofür Kael am Morgen läutet: je Eintrag die Namen, die zusammen gesprochen werden
const urLaeuten=()=>[...urNamen().map(n=>[n]),...[...urBlatt(),...(S.flags.urW===3?urFehlt():[])].map(k=>K6_NAMEN[k]),['Jorin']];
{const alt=ents0;ents0=function(){
  if(!urAmZiel())return alt();
  const f=S.flags,r=[{id:'urGlocke',x:15,y:6,prop:'urglocke',talk:f.ur===2?urMorgen:()=>Nar('Die Glocke hängt an zwei Pfosten. Ein Dach hat der Turm noch nicht.')}];
  [[19,5],[21,5],[19,7],[21,7]].forEach(([x,y],i)=>r.push({id:'urGrab'+i,x,y,spot:1,talk:()=>Nar('Ein Grab. Die Blumen sind frisch.')}));
  if(f.ur===2){
    if(UR_DA)r.push(f.urW===3?{id:'urMuellerin',x:14,y:7,look:'muellerin'}:{id:'mara',x:14,y:7,look:'mara'});
    if(f.urW===2)r.push({id:'urBrief',x:12,y:7,prop:'urbrief',talk:()=>Nar('Der Brief liegt auf dem Stein am Brunnen. Jemand hat ihn glatt gestrichen.')});
    return r}
  const weg=()=>Nar('Niemand antwortet. Alle sehen zu Mara.');
  r.push({id:'mara',x:10,y:7,look:'mara',talk:urGericht},
   {id:'tomek',x:9,y:9,look:'tomek',talk:()=>say('Tomek','Ich habe gesagt, du kommst. Die anderen haben gewettet.')},
   {id:'urBauer',x:12,y:9,look:'bauer',talk:weg},{id:'urBaeuerin',x:13,y:7,look:'baeuerin',talk:weg},{id:'urAlter',x:8,y:5,look:'alter',talk:weg},
   {id:'urFrau',x:10,y:5,look:'fluechtlingin',talk:weg},{id:'urMann',x:12,y:5,look:'fluechtling',talk:weg},{id:'urMuellerin',x:14,y:9,look:'muellerin',talk:weg});
  return r}}
{const alt=mutterZiel;mutterZiel=function(){
  if(!urAmZiel())return alt();
  return S.flags.ur===2?{map:'urteilsplatz',id:'urGlocke',t:'Ziel: Die Glocke läuten'}:{map:'urteilsplatz',id:'mara',t:'Ziel: Mara wartet am Brunnen'}}}
{const alt=fqSide;fqSide=function(){return urAmZiel()?[]:alt()}}

// Die beiden letzten Szenen gehören zu keinem Kapitel mehr
{const alt=kapStand;kapStand=function(){return S&&(urAmZiel()||S.map==='bergheim')&&!S.rb?{kopf:gT('Epilog'),name:gT(MAPS[S.map].name)}:alt()}}
async function urStart(){
  await Nar('Als die Glocke fertig war, ging Kael nach Weidenau. Allein und ohne Waffe.');
  S.flags.ur=1;UR_DA=0;await fadeTo(1,10);S.dir=1;await go('urteilsplatz',2,8);
  await Nar('Am Brunnen stehen Menschen. Als sie Kael sehen, hören sie auf zu reden.');
  save();
}
async function urGericht(){
  const f=S.flags,brief=!!f.maraBrief;
  await say('Mara',brief?'Du wolltest mir von ihm erzählen.':'Du weißt, was mit meinem Jorin ist. Erzähl es mir.');
  const r=await ask('Der ganze Platz ist still.',['„Ich habe ihn getötet.“','Schweigen','Die Namen vorlesen']);
  f.urW=r+1;
  if(r===0){
    await K('Ich habe ihn getötet.');
    await K('Er stand vor dem Stall. Er hatte nur seinen Hirtenstab. Er hat etwas gerufen, und ich habe nicht zugehört.');
    await say('Mara','Hatte er Angst?');
    await K('Ja. Er ist trotzdem nicht weggegangen.');
    await say('Mara','Nein. Das wäre er nie.');
  }else if(r===1){
    await Nar('Kael macht den Mund auf. Es kommt nichts.');
    await say('Mara','Dann rede ich.');
    await Nar(brief?'Sie faltet Jorins Brief auseinander. Die Knicke sind schon ganz weich.':'Aus Kaels Tasche ragt ein Stück Papier. Mara erkennt die Schrift. Sie zieht den Brief heraus und faltet ihn auf.');
    await say('Mara','„Ich habe jetzt eigene Schafe. Komm uns besuchen.“');
    await Nar('Sie hält Kael den Brief hin.');
    await say('Mara','Jetzt du. Laut.');
    await K('„Ich habe jetzt... eigene Schafe. Komm uns...“');
    await Nar('Kael liest ihn dreimal, bis {er|sie} ans Ende kommt.');
  }else{
    const N=urNamen(),h=N.pop();
    await Nar('Kael zieht ein Blatt aus der Tasche. Es ist auf beiden Seiten beschrieben.');
    await K('Jorin.');
    await K(N.join('. ')+'.');
    if(urBlatt().length)await K(urBlatt().flatMap(k=>K6_NAMEN[k]).join('. ')+'.');
    await K(h.slice(0,2)+'...');
    await Nar('Weiter kommt Kael nicht.');
    await say('Bäuerin',h+'. '+gT('Sag ihn ganz.'));
    await K(h+'.');
    if(urFehlt().length){
      await Nar('Das Blatt ist zu Ende. Da ruft jemand von hinten einen Namen.');
      for(const k of urFehlt())for(const z of UR_RUF[k])await say(...z);
      await Nar('Kael schreibt alles auf. Es dauert, bis niemand mehr ruft.');
    }else await Nar('Das Blatt ist zu Ende. Alle warten, ob noch jemand einen Namen ruft. Es fehlt keiner.');
  }
  await say('Bauer','Aufhängen sollte man {ihn|sie}.');
  await say('Tomek','Dann muss {er|sie} nie wieder daran denken.');
  await Nar('Danach sagt lange niemand etwas.');
  await say('Mara','Du bleibst hier. Jeden Morgen läutest du die Glocke, einmal für jeden Namen. Danach fragst du, was zu tun ist.');
  await K('Wie lange?');
  await say('Mara','Bis keiner von uns mehr wach liegt.');
  await fadeTo(1,900);mode='black';await fadeTo(0,10);
  await Nar('Der erste Morgen.');
  f.ur=2;UR_DA=0;await fadeTo(1,10);S.dir=2;await go('urteilsplatz',5,14);
  save();
}
// Erzähltext unten, damit man die Glocke schwingen sieht
function urUnten(t){const p=Nar(t),d=[...UI.querySelectorAll('.dlg.narr')].pop();if(d){d.classList.remove('oben');d.classList.add('unten')}return p}
async function urMorgen(){
  const w=S.flags.urW,L=urLaeuten();
  await urUnten('Das Seil ist noch neu und kratzt in der Hand.');
  for(let i=0;i<L.length;i++){
    const letzter=i===L.length-1;
    if(letzter&&w===1){UR_DA=1;sfx('step');await urUnten('Mara steht neben Kael. Sie sagt nichts.')}
    if(w===3&&i===L.length-3)await urUnten('Hinter einem Fenster spricht jemand den Namen leise mit.');
    if(w===3&&letzter)await urUnten('Dann noch jemand. Dann das ganze Dorf.');
    for(let j=0;j<L[i].length;j++){urKlang();await sleep(j<L[i].length-1?OPT.fast===2?120:320:OPT.fast===2?250:700)}
    await urUnten(L[i].join('. ')+'.')}
  await sleep(900);
  if(w===1){await K('Was ist zu tun?');await say('Mara','Das Dach.')}
  else if(w===2){await Nar('Niemand ist gekommen. Nur der Brief liegt auf dem Stein am Brunnen.');await K('Was ist zu tun?');await Nar('Am Glockenturm lehnt eine Leiter. Kael holt den Hammer.')}
  else{await K('Was ist zu tun?');UR_DA=1;sfx('step');await say('Müllerin','Der Turm braucht ein Dach. Fang damit an.')}
  await fadeTo(1,1200);mode='black';UR_DA=0;await fadeTo(0,10);
  await endingC2();
}

/* ---------- Abspann ---------- */
// Was aus Aurelian wird, wenn das große Siegel fällt (aufgerufen in js/abspann.js)
function aurelTafel(art){
  const x=S.flags.aurelTot?{ton:'abend',bg:['huegel'],p:[['burg',30],['graeber',190,{n:1}]],f:[],t:'Aurelian liegt hinter der Kathedrale. Auf dem Stein steht, wie viele Kinder er großgezogen hat. Darunter steht, wie viele er nicht groß werden ließ.'}
   :art==='wandel'?{ton:'morgen',p:[['burg',170],['siegel',50,{kalt:1}]],f:[['aurel',110,'idle']],t:'Aurelian trägt das dritte neue Siegel. Jeden Morgen steht er vor der Kathedrale und grüßt jeden mit Namen. Viele grüßen nicht zurück.'}
   :{ton:'morgen',p:[['burg',170]],f:[['aurel',110,'idle']],t:'Aurelian fegt den Hof vor der Kathedrale. Ohne Siegel erkennt er jeden, der vorbeigeht. Er hört nie früh auf.'};
  return{n:'Aurelian',...x};
}
const VG_TAFEL={
 'Das Königreich':{ton:'tag',p:[['burg',120],['wagen',240]],f:[['severus',90,'victory']],t:['König Severus gab ein Fest, weil Kael wieder gesund war. Krank sei {er|sie} gewesen, hieß es. Nur ein paar Tage.','King Severus gave a feast because Kael was well again. {He|She} had been ill, people were told. Only for a few days.']},
 Aurelian:{ton:'nacht',p:[['kerze',160]],f:[['aurel',110,'idle']],t:['Aurelian sitzt jeden Abend an Kaels Bett, bis {er|sie} schläft. Er sagt sich, dass es Gnade ist. Der Stab lehnt dabei immer in Reichweite.','Every evening Aurelian sits at Kael’s bedside until {he|she} falls asleep. He tells himself it is mercy. His staff is always within reach.']},
 Lyra:{ton:'abend',bg:['berge'],p:[['feuer',160]],f:[['lyra',100,'idle'],['mila',190,'idle',1,1.5],['hanne',220,'idle',1,1.5]],t:['Lyra brachte die Kinder über die Berge. Sie lehrt sie lesen, und sie lehrt sie rennen. Fragt Hanne, vor wem, sagt Lyra: vor einem Freund.','Lyra took the children over the mountains. She teaches them to read, and she teaches them to run. When Hanne asks from whom, Lyra says: from a friend.']},
 Brann:{ton:'winter',bg:['berge'],p:[['wegweiser',220]],f:[['brann',110,'idle'],['fluechtling',160,'idle',1]],t:['Brann bringt jetzt Leute über den Pass, bevor Kael kommt. Am Gipfel lässt er jedes Mal einen Schluck in der Flasche. Für {den Kleinen|die Kleine}.','Brann takes people over the pass now, before Kael gets there. At the summit he always leaves one swallow in the bottle. For the kid.']},
 Cassian:{ton:'morgen',bg:['huegel'],p:[['wegweiser',210]],f:[['cassian',110,'idle']],t:['Cassian kennt Kaels Wege und Kaels Uhrzeiten. Deshalb findet Kael in letzter Zeit nur noch leere Dörfer.','Cassian knows Kael’s routes and Kael’s hours. That is why Kael only ever finds empty villages these days.']},
 cassianFort:{ton:'nacht',p:[['burg',180]],f:[['cassian',100,'idle']],t:['Cassian wurde zum Ritter geschlagen. Magnus bat ihn zu vergessen, was in der Höhle war. Er versucht es jeden Tag.','Cassian was knighted. Magnus asked him to forget what was in the cave. He tries to, every day.']},
 Tarek:{ton:'tag',bg:['huegel'],p:[['baum',170,{aepfel:1}]],f:[['tarek',100,'idle']],t:['Tarek ist Kael wieder einen Tag voraus. Er lässt jedes Mal einen Apfel auf dem Zaun liegen. Kael hält es für eine Falle und isst ihn trotzdem.','Tarek is one day ahead of Kael again. Each time, he leaves an apple on the fence. Kael thinks it’s a trap and eats it anyway.']},
 Nox:{ton:'nacht',p:[['kerze',170]],f:[['wolf',120,'idle']],t:['Nox blieb. Er schläft so nah an Kaels Hals, wie er kann. Manchmal knurrt er dabei das Siegel an.','Nox stayed. He sleeps as close to Kael’s throat as he can. Sometimes he growls at the seal.']},
 Serana:{ton:'nacht',p:[['burg',150]],f:[['serana',100,'idle']],t:['Serana stieg dreimal in die Sonnenburg ein, um Kaels Siegel zu stehlen. Es ist das Einzige, was sie nie bekommen hat.','Serana broke into Sunhold Castle three times to steal Kael’s seal. It is the only thing she never managed to get.']},
 Ivette:{ton:'morgen',p:[['kloster',180]],f:[['ivette',100,'cast']],t:['Ivette hat gelernt, wie man ein Siegel abnimmt, ohne dass es wehtut. Siebzehn Ritter kamen schon zu ihr, bei Nacht. Auf Kael wartet sie noch.','Ivette has learned to take off a seal without it hurting. Seventeen knights have come to her already, by night. She is still waiting for Kael.']},
 Morla:{ton:'abend',bg:['wald'],p:[['feuer',150]],f:[],t:['Morla ist umgezogen. In der leeren Höhle ließ sie einen Topf Haferbrei stehen, mit Kaels Namen darauf. Kael konnte ihn nicht lesen.','Morla has moved. In the empty cave she left a pot of porridge with Kael’s name on it. Kael couldn’t read it.']},
 Sigrun:{ton:'winter',bg:['berge'],p:[['feuer',160]],f:[['sigrun',110,'idle']],t:['Sigrun zündet jeden Winter ein Feuer an für alle, die nicht mehr da sind. Seit diesem Jahr brennt eines für Kael.','Every winter Sigrun lights a fire for everyone who is gone. This year, for the first time, there is one for Kael.']},
 Hasel:{ton:'abend',bg:['berge'],p:[['blumen',30]],f:[['hasel',120,'cast']],t:['Hasel ließ um das Tal hinter den Bergen eine Hecke wachsen. Sie hat eine Lücke darin gelassen, genau so breit wie Kael.','Hazel grew a hedge around the valley beyond the mountains. She left a gap in it, exactly as wide as Kael.']},
 Levin:{ton:'nacht',bg:['berge'],p:[['wegweiser',230]],f:[['levin',120,'cast']],t:['Levin lässt nachts am Pass sechs Lichter brennen. Eines zeigt immer zur Sonnenburg. Falls dort einmal jemand aufwacht.','Levin keeps six lights burning at the pass at night. One of them always points toward Sunhold Castle. In case someone there ever wakes up.']},
 Magnus:{ton:'abend',p:[['burg',170]],f:[['magnus',100,'idle']],t:['Feldherr Magnus gab im Frühjahr sein Amt ab. Die Knie, sagte er. Er war der Einzige im Saal, der beim Fest nicht geklatscht hatte.','Lord Marshal Magnus stepped down in the spring. His knees, he said. He had been the only one in the hall who did not clap at the feast.']},
 'Die Mondlose':{ton:'winter',bg:['huegel'],p:[['burg',140],['schatten',30],['mond',260,{schwarz:1}]],f:[],t:['Im Winter hörte Kael nachts ein Lied vor dem Fenster und ließ die Läden zunageln. Seitdem summt {er|sie} es im Schlaf.','That winter Kael heard a song outside the window at night and had the shutters nailed shut. Ever since, {he|she} hums it in {his|her} sleep.']},
 Kael:{ton:'nacht',p:[['burg',200],['siegel',60]],f:[['kael',110,'idle']],t:['Kael schläft tief und fest. Nur einen Arm streckt {er|sie} jede Nacht aus, als hielte {er|sie} jemandem die Hand hin. Am Morgen weiß {er|sie} nichts davon.','Kael sleeps soundly. But every night {he|she} stretches out one arm, as if offering someone a hand. In the morning {he|she} remembers nothing.']}
};
for(const k in VG_TAFEL)I18N_D[VG_TAFEL[k].t[0]]=VG_TAFEL[k].t[1];
const vgT=(k,n=k)=>({n,...VG_TAFEL[k],t:VG_TAFEL[k].t[0]});
function vgTafeln(L){
  const f=S.flags,treu=has('cassian')||f.cassianTreue===2,nk=nkDa()?['Neun Leute','Arndt','Der Stiefel']:[],raus=['Lyra','Brann','Cassian','Tarek','Magnus',...nk],T=[];
  for(const t of L){
    if(raus.includes(t.n))continue;
    if(t.n==='Hasel'&&!haMit()||t.n==='Levin'&&!lvMit()){T.push(t);continue}
    T.push(VG_TAFEL[t.n]?vgT(t.n):t);
    if(t.n==='Das Königreich')T.push(vgT('Aurelian'));
  }
  const an=(n,...neu)=>{const i=T.findIndex(t=>t.n===n);T.splice(i<0?T.length-1:i+1,0,...neu)};
  // Nach Weidenau kommen die, die Kael verlassen mussten. Danach geht es in der gewohnten Reihenfolge weiter
  an('Weidenau',vgT('Lyra'),vgT('Brann'),...(treu?[vgT('Cassian')]:f.cassian?[vgT('cassianFort','Cassian')]:[]),...(tarekGetroffen()?[vgT('Tarek')]:[]));
  const m=T.findIndex(t=>t.n==='Die Mondlose');T.splice(m<0?T.length-1:m,0,vgT('Magnus'));
  if(nk.length)T.splice(T.length-1,0,...[f.nkF,f.nkA===2?'a2':f.nkA===1?'a1':''].map(k=>NK_TAFEL[k]).filter(Boolean).map(t=>({...t,t:t.t[0]})));
  return T;
}
// Die beiden Enden der Bünde: Tafeln für alle, die bisher fehlten
const EZ_MEHR={
 hain:f=>[
  tarekAusgang('hain')==='freund'?{n:'Tarek',ton:'abend',bg:['wald'],p:[['feuer',170]],f:[['tarek',110,'idle']],t:['Tarek schläft nie zwei Nächte an einem Ort. Im Wurzelgrund hat er es auf elf gebracht. Er schiebt es auf die Suppe.','Tarek never sleeps in the same place two nights running. In Rootdeep he has made it to eleven. He blames the soup.']}
   :tarekGetroffen()&&{n:'Tarek',ton:'nacht',bg:['wald'],p:[['wurzeln',210]],f:[['tarek',90,'idle'],['fluechtling',140,'idle',1]],t:['Tarek bringt seine Leute jetzt in den Wurzelgrund. Er übergibt sie am Tor und geht wieder. Beim letzten Mal hat er Kael zugenickt.','Tarek brings his people to Rootdeep now. He hands them over at the gate and leaves again. Last time, he gave Kael a nod.']},
  (has('brann')||S.brannM)&&{n:'Brann',ton:'winter',bg:['wald'],p:[['haus',190]],f:[['brann',110,'idle']],t:['Brann stand im ersten Schnee mit einem Sack Mehl vor dem Wurzeltor. Er sagte, er mache Urlaub. Er ist immer noch da.','Brann turned up at the root gate in the first snow with a sack of flour. He said he was on vacation. He is still there.']},
  !has('cassian')&&f.cassian&&{n:'Cassian',ton:'abend',bg:['wald'],f:[['cassian',110,'idle']],t:['Cassian durchsuchte den Nebelwald dreimal. In seinen Berichten steht: nichts gefunden. Beim dritten Mal hatte er einen Korb Brot dabei.','Cassian searched the Mistwood three times. His reports read: nothing found. The third time, he was carrying a basket of bread.']},
  has('ivette')&&{n:'Ivette',ton:'morgen',bg:['wald'],p:[['wurzeln',220]],f:[['ivette',110,'cast']],t:['Ivette sammelt die Siegel der siebenundzwanzig in einer Holzkiste. Sie hat jedem versprochen, dass er sie nie wiederbekommt.','Ivette keeps the seals of the twenty-seven in a wooden box. She has promised each of them that they will never get them back.']},
  has('sigrun')&&{n:'Sigrun',ton:'winter',bg:['wald'],p:[['feuer',160]],f:[['sigrun',110,'idle']],t:['Sigrun bringt den Kindern bei, wie man Feuer macht. Und dem Alten Kreis, wie man es bewacht.','Sigrun teaches the children how to make a fire. And she teaches the Old Circle how to guard one.']},
  {n:'Magnus',ton:'nacht',bg:['wald'],p:[['wegweiser',220]],f:[['magnus',110,'idle']],t:['Magnus bekam den Befehl, den Wald niederzubrennen. Er stand drei Tage vor den ersten Bäumen. In seinem Bericht steht nur ein Wort: Nebel.','Magnus was ordered to burn down the forest. He stood before the first trees for three days. His report contains a single word: fog.']}],
 nacht:f=>[
  tarekGetroffen()&&{n:'Tarek',ton:'nacht',bg:['berge'],f:[['tarek',110,'idle']],t:f.hsNachtB?['Tarek folgte vier Spuren im Schnee, einer großen und drei kleinen. Irgendwann waren es fünf.','Tarek followed four sets of tracks through the snow, one large and three small. At some point there were five.']:['Tarek kam einen Tag zu spät. Zum ersten Mal. Er setzte sich vor die Höhle, und es wurde nicht mehr hell.','Tarek came one day too late. For the first time. He sat down outside the cave, and it never grew light again.']},
  (has('cassian')||f.cassian)&&{n:'Cassian',ton:'nacht',p:[['burg',170],['feuer',60]],f:[['cassian',110,'idle']],t:['Cassian zündete auf jeder Mauer der Sonnenburg ein Feuer an. Als das Holz ausging, verbrannte er die Banner.','Cassian lit a fire on every wall of Sunhold Castle. When the wood ran out, he burned the banners.']},
  has('ivette')&&{n:'Ivette',ton:'nacht',p:[['kerze',170]],f:[['ivette',110,'cast']],t:['Ivette hat gelernt, im Dunkeln zu verbinden. Sie tastet nach der Wunde und fragt dabei nach dem Namen. Es hilft beiden.','Ivette has learned to bandage in the dark. She feels for the wound and asks for a name as she does. It helps them both.']}]
};
{const alt=absTafeln;absTafeln=function(art){
  if(art==='laterne')return absTafeln('nacht');// „Die Laterne“ ist die Nacht, in der Kael das Ritual gebrochen hat (hsNachtB)
  if(art==='vergessen')return vgTafeln(alt('licht'));
  const T=alt(art);if(!S)return T;
  if(EZ_MEHR[art]){
    const i=T.findIndex(t=>t.n==='Lyra');
    T.splice(i+1,0,...EZ_MEHR[art](S.flags).filter(Boolean).map(t=>{I18N_D[t.t[0]]=t.t[1];return{...t,t:t.t[0]}}))}
  if(art==='wahrheit'&&S.flags.bhWort&&T.length){
    T[T.length-1].t=S.flags.bhWort===1?'Wer neu ins Tal kommt, den empfängt Kael am Weg und sagt als Erstes, wer {er|sie} war. Manche kehren um. Die meisten bleiben zum Essen.':'Kael hackt das Holz und schnitzt Kindern Holzvögel. Fragt jemand, wer {er|sie} früher war, antworten die Kinder. Sie lügen nie.'}
  return T}}

/* ---------- Englisch ---------- */
wrEN({
 'Das Vergessen':'The Forgetting','Die Laterne':'The Lantern','Ende · Das Vergessen':'Ending · The Forgetting','Ende · Die Laterne':'Ending · The Lantern',
 'Erreiche das Ende „Das Vergessen“.':'Reach the ending “The Forgetting”.','Erreiche das Ende „Die Laterne“.':'Reach the ending “The Lantern”.',
 'Zurück zur letzten Entscheidung':'Back to the last decision','Hinweise auf fehlende Enden':'Hints for missing endings',
 'Kael hat die Wahrheit gesehen.\n{Er|Sie} wollte sie nicht behalten.':'Kael saw the truth.\n{He|She} did not want to keep it.','Es gibt andere Enden. In den meisten kniet Kael nicht.':'There are other endings. In most of them, Kael does not kneel.',
 'Kael hat die Kinder beschützt.\nUnd sie dann allein in die Nacht gehen lassen.':'Kael protected the children.\nAnd then let them walk into the night alone.','Kaels Siegel war noch zu heil. Mit genug Rissen endet diese Nacht mit einem Morgen.':'Kael’s seal was still too whole. With enough cracks, this night ends with a morning.',
 'Schatten. In der Kathedrale. Wie sind sie hereingekommen?':'Shadows. In the cathedral. How did they get in?','Dir hinterher, Kael. Sie laufen dir immer hinterher.':'They followed you, Kael. They always follow you.',
 'Kael... sieh mich an...':'Kael... look at me...','Nicht schon wieder. Bitte nicht schon wieder.':'Not again. Please, not again.','Legt es ab! Ihr habt es mir selbst gezeigt!':'Take it off! You showed me yourself!',
 'Die Schatten rühren sich nicht. Sie greifen nicht an.':'The shadows don’t move. They don’t attack.','Warten':'Wait',
 'Kael hebt die Waffe. Der vorderste Schatten hebt nur die Hände.':'Kael raises {his|her} weapon. The shadow in front only raises its hands.','Sie laufen erst, als Kael schon läuft.':'They don’t run until Kael is already running.',
 'Kael wartet. Die Schatten warten auch. Einer von ihnen weint.':'Kael waits. The shadows wait too. One of them is crying.','Lass sie gehen. Heute ist ein Festtag.':'Let them go. Today is a day of celebration.',
 'Einer nach dem anderen gehen sie rückwärts zum Portal. Keiner dreht {ihm|ihr} den Rücken zu.':'One by one they back away toward the portal. None of them turns {his|her} back on Kael.',
 'Nur Nox bleibt sitzen, mitten auf dem Teppich. Niemand hat ihn gerufen.':'Only Nox stays, sitting in the middle of the carpet. Nobody called him.',
 'Am nächsten Morgen wusste Kael nicht mehr, dass es eine Höhle gegeben hatte.':'By the next morning, Kael no longer knew that there had ever been a cave.','Feldherr Magnus fragte nach Lyra. Kael fragte, wer das sei.':'Lord Marshal Magnus asked about Lyra. Kael asked who that was.','Magnus nickte. Dann ging er sehr schnell hinaus.':'Magnus nodded. Then he left the room very quickly.',
 'Im Herbst zog Kael nach Morgenstein. Das Kloster war leer. Auf dem Tisch stand Suppe, und sie war noch warm.':'In the fall Kael marched on Morgenstein. The monastery was empty. There was soup on the table, and it was still warm.','Einen Tag zu spät.':'One day too late.',
 'Im Winter fand Kael unter der Matratze ein Tagebuch. Die Schrift sah aus wie die eigene. Lesen ließ sich kein Wort.':'That winter Kael found a journal under the mattress. The handwriting looked like {his|her} own. Not one word of it could be read.','Dämonenschrift.':'Demon script.',
 '{Er|Sie} warf es ins Feuer und sah zu, bis nichts mehr davon übrig war.':'{He|She} threw it into the fire and watched until there was nothing left of it.',
 'Man könnte das Siegel neu weihen, damit es die Wahrheit zeigt. Aber wer würde Kael dabei vertrauen? Es war nie jemand da, für den {er|sie} etwas riskiert hat.':'The seal could be consecrated anew, so that it shows the truth. But who would trust Kael with that? There was never anyone {he|she} took a risk for.',
 'Man könnte das Siegel neu weihen, damit es die Wahrheit zeigt. Aber dafür hat Kael zu oft weggesehen.':'The seal could be consecrated anew, so that it shows the truth. But Kael has looked away too often for that.',
 'Kael hebt den Sonnenstab vom Boden auf. Er ist leichter, als er aussah.':'Kael picks the sun staff up off the floor. It is lighter than it looked.','Der erste Schlag macht nur einen Kratzer. Der zweite klingt wie eine Glocke.':'The first blow leaves only a scratch. The second rings like a bell.',
 'Beim dritten zerspringt das große Siegel. In ganz Aurenhall fassen sich Menschen an die Brust, und keiner weiß, warum.':'At the third, the great seal shatters. All over Aurenhall people clutch their chests, and nobody knows why.',
 'Das große Siegel auf dem Altar reißt mit einem hellen Ton.':'The great seal on the altar cracks with a bright note.',
 'Kein Siedlerwagen verließ mehr die Stadt.':'No settler wagon left the city again.','König Severus fand keinen Ritter mehr, der für ihn Dörfer leerte.':'King Severus found no knight left who would empty villages for him.',
 'Die Letzte Dämmerung löschte in dieser Nacht ihre violetten Kerzen. Zum ersten Mal wartete niemand mehr auf die Finsternis.':'That night the Last Dusk put out its violet candles. For the first time, nobody was waiting for the dark anymore.',
 'Die Letzte Dämmerung wartete in dieser Nacht auf ihre Mutter. Sie kam nicht. Sie beteten bis zum Morgen, und dann gingen sie nach Hause.':'That night the Last Dusk waited for its Mother. She did not come. They prayed until morning, and then they went home.',
 // Weidenau: das Urteil
 'Epilog':'Epilogue','Müllerin':'Miller’s wife','Ein Grab. Die Blumen sind frisch.':'A grave. The flowers are fresh.',
 'Kael bleibt hier.':'Kael is staying here.','Ziel: Mara wartet am Brunnen':'Goal: Mara is waiting at the well','Ziel: Die Glocke läuten':'Goal: Ring the bell',
 'Die Glocke hängt an zwei Pfosten. Ein Dach hat der Turm noch nicht.':'The bell hangs between two posts. The tower has no roof yet.',
 'Der Brief liegt auf dem Stein am Brunnen. Jemand hat ihn glatt gestrichen.':'The letter lies on the stone by the well. Someone has smoothed it flat.',
 'Niemand antwortet. Alle sehen zu Mara.':'No one answers. They are all looking at Mara.','Ich habe gesagt, du kommst. Die anderen haben gewettet.':'I said you’d come. The others made bets.',
 'Als die Glocke fertig war, ging Kael nach Weidenau. Allein und ohne Waffe.':'When the bell was finished, Kael went to Weidenau. Alone and unarmed.',
 'Am Brunnen stehen Menschen. Als sie Kael sehen, hören sie auf zu reden.':'People are standing at the well. When they see Kael, they stop talking.',
 'Du wolltest mir von ihm erzählen.':'You were going to tell me about him.','Du weißt, was mit meinem Jorin ist. Erzähl es mir.':'You know what happened to my Jorin. Tell me.',
 'Der ganze Platz ist still.':'The whole square is silent.','„Ich habe ihn getötet.“':'“I killed him.”','Die Namen vorlesen':'Read out the names',
 'Ich habe ihn getötet.':'I killed him.','Er stand vor dem Stall. Er hatte nur seinen Hirtenstab. Er hat etwas gerufen, und ich habe nicht zugehört.':'He was standing in front of the barn. All he had was his shepherd’s crook. He was shouting something, and I didn’t listen.',
 'Hatte er Angst?':'Was he afraid?','Ja. Er ist trotzdem nicht weggegangen.':'Yes. He didn’t leave, though.','Nein. Das wäre er nie.':'No. He never would.',
 'Kael macht den Mund auf. Es kommt nichts.':'Kael opens {his|her} mouth. Nothing comes out.','Dann rede ich.':'Then I’ll do the talking.',
 'Sie faltet Jorins Brief auseinander. Die Knicke sind schon ganz weich.':'She unfolds Jorin’s letter. The creases have already worn soft.',
 'Aus Kaels Tasche ragt ein Stück Papier. Mara erkennt die Schrift. Sie zieht den Brief heraus und faltet ihn auf.':'A piece of paper is sticking out of Kael’s pocket. Mara knows the handwriting. She pulls out the letter and unfolds it.',
 '„Ich habe jetzt eigene Schafe. Komm uns besuchen.“':'“I have my own sheep now. Come and visit us.”','Sie hält Kael den Brief hin.':'She holds the letter out to Kael.','Jetzt du. Laut.':'Now you. Out loud.',
 '„Ich habe jetzt... eigene Schafe. Komm uns...“':'“I have my own... sheep now. Come and...”','Kael liest ihn dreimal, bis {er|sie} ans Ende kommt.':'It takes Kael three tries to reach the end.',
 'Kael zieht ein Blatt aus der Tasche. Es ist auf beiden Seiten beschrieben.':'Kael takes out a sheet of paper. Both sides are covered in writing.','Weiter kommt Kael nicht.':'Kael can’t go on.','Sag ihn ganz.':'Say the whole name.',
 'Das Blatt ist zu Ende. Da ruft jemand von hinten einen Namen.':'The list is finished. Then someone at the back calls out a name.','Merle. Eike. Klara. Sie sind stehen geblieben, damit die Kleinen laufen konnten.':'Merle. Eike. Klara. They stood their ground so the little ones could run.','Gottlieb. Der mit dem Bart.':'Gottlieb. The one with the beard.','Linhart. So heißt mein Papa.':'Linhart. That’s my papa’s name.','Kael schreibt alles auf. Es dauert, bis niemand mehr ruft.':'Kael writes it all down. It takes a while before no one calls out anymore.','Das Blatt ist zu Ende. Alle warten, ob noch jemand einen Namen ruft. Es fehlt keiner.':'The list is finished. Everyone waits for someone to call out another name. None are missing.',
 'Kael schreibt sie auf. Es dauert, bis niemand mehr ruft.':'Kael writes them down. It is a long time before the calling stops.',
 'Aufhängen sollte man {ihn|sie}.':'{He|She} ought to hang.','Dann muss {er|sie} nie wieder daran denken.':'Then {he|she} never has to think about it again.','Danach sagt lange niemand etwas.':'For a long time, no one says anything.',
 'Du bleibst hier. Jeden Morgen läutest du die Glocke, einmal für jeden Namen. Danach fragst du, was zu tun ist.':'You’re staying here. Every morning you will ring the bell, once for each name. Then you will ask what needs doing.',
 'Wie lange?':'For how long?','Bis keiner von uns mehr wach liegt.':'Until none of us lies awake anymore.','Der erste Morgen.':'The first morning.',
 'Das Seil ist noch neu und kratzt in der Hand.':'The rope is still new, and rough in the hand.','Mara steht neben Kael. Sie sagt nichts.':'Mara is standing beside Kael. She says nothing.',
 'Hinter einem Fenster spricht jemand den Namen leise mit.':'Behind a window, someone softly says the name too.','Dann noch jemand. Dann das ganze Dorf.':'Then someone else. Then the whole village.',
 'Was ist zu tun?':'What needs doing?','Das Dach.':'The roof.','Niemand ist gekommen. Nur der Brief liegt auf dem Stein am Brunnen.':'No one has come. Only the letter is lying on the stone by the well.',
 'Am Glockenturm lehnt eine Leiter. Kael holt den Hammer.':'A ladder is leaning against the bell tower. Kael fetches the hammer.','Der Turm braucht ein Dach. Fang damit an.':'The tower needs a roof. Start with that.',
 'Tarek ist noch immer einen Tag voraus. Aber auf dem Rückweg kommt er jetzt jedes Mal in Weidenau vorbei.':'Tarek is still one day ahead. But on his way back he always stops in Weidenau now.',
 // Hinter den Bergen
 'Kael will nirgendwo mehr hin.':'There is nowhere else Kael wants to go.','Hinter den Bergen':'Beyond the Mountains','Fremder':'Stranger','Ziel: Hanne hat etwas in der Hand':'Goal: Hanne is holding something','Ziel: Zu den Steinen am Hang':'Goal: Go to the stones on the slope','Ziel: Mit Lyra sprechen':'Goal: Talk to Lyra','Ziel: Unten am Weg steht jemand':'Goal: Someone is standing down by the path',
 'Kael kehrte nie in die Sonnenburg zurück.':'Kael never returned to Sunhold Castle.','Sie gingen neun Tage. Am zehnten roch die Luft nach Holz und nicht mehr nach Rauch.':'They walked for nine days. On the tenth, the air smelled of wood and no longer of smoke.','Ein Jahr später, in einem Tal hinter den Bergen.':'A year later, in a valley beyond the mountains.',
 'Die Axt braucht eine neue Schneide. Morgen.':'The axe needs a new edge. Tomorrow.','Unten am Weg steht ein Mann mit einem Bündel. Er muss lange gegangen sein.':'A man with a bundle is standing down by the path. He must have walked a long way.',
 'Lyra sagt, ich kann jetzt alle Buchstaben. Nur das Q mag ich nicht.':'Lyra says I know all the letters now. I just don’t like the Q.','Du hackst zu große Stücke. Mein Papa hat sie immer kleiner gemacht.':'You chop the pieces too big. My dad always made them smaller.',
 'Nox liegt in der Sonne. Er macht ein Auge auf, sieht Kael an und macht es wieder zu.':'Nox is lying in the sun. He opens one eye, looks at Kael, and closes it again.',
 'Der Vogel fliegt wieder schief.':'The bird is flying crooked again.','Hanne hält Kael den Holzvogel hin. Der neue Flügel ist heller als der alte.':'Hanne holds out the wooden bird to Kael. The new wing is lighter than the old one.','Soll ich ihn noch einmal machen?':'Should I make you another wing?','Nein. Er soll so bleiben. Damit man sieht, dass er kaputt war.':'No. It should stay like this. So you can see that it was broken.','Er fliegt nur nach links. Das macht nichts.':'It only flies to the left. That’s all right.',
 'Steine am Hang. Unter ihnen liegt niemand. Kael hat sie trotzdem gesetzt.':'Stones on the slope. Nobody lies beneath them. Kael put them there all the same.','Der letzte Stein hat keinen Namen. Er ist für alle, nach denen Kael nie gefragt hat.':'The last stone has no name. It is for everyone Kael never asked about.','Jemand hat Blumen hingelegt. Es war nicht Kael.':'Someone has left flowers. It wasn’t Kael.',
 'Im Winter hat Kael einen Brief in die Sonnenburg geschickt, an Jorins Mutter. Darin stand alles. Eine Antwort kam nie.':'In the winter Kael sent a letter to Sunhold Castle, to Jorin’s mother. It said everything. No answer ever came.','Aber im Frühjahr lag ein Kümmelbrot vor der Tür, in ein blaues Tuch gewickelt.':'But in the spring there was a loaf of caraway bread at the door, wrapped in a blue cloth.',
 'Du hast wieder das ganze Holz allein gehackt.':'You chopped all the wood by yourself again.','Ich war wach.':'I was awake.','Ich weiß. Ich auch.':'I know. So was I.','Eine Weile sieht sie ins Tal hinunter.':'For a while she looks down into the valley.','Ich sage es auch heute nicht, Kael.':'I’m not going to say it today either, Kael.','Ich weiß.':'I know.','Kommst du zum Essen?':'Are you coming to eat?','Das Essen wird kalt.':'The food is getting cold.',
 'Man hat mir gesagt, hier oben darf man bleiben.':'They told me a person can stay up here.','Ja. Es ist noch Suppe da.':'Yes. There’s still some soup.','Ich komme aus Weidenau. Aus dem, was davon übrig ist.':'I’m from Weidenau. From what’s left of it.','Er sieht Kael an. Dann die Narbe, wo einmal ein Siegel war.':'He looks at Kael. Then at the scar where a seal used to be.','Und wer bist du?':'And who are you?','Was sagt Kael?':'What does Kael say?',
 '„Ich war {der Ritter|die Ritterin} aus Weidenau.“':'“I was the knight at Weidenau.”','„Ich hacke hier das Holz.“':'“I chop the wood here.”','Der Mann stellt sein Bündel ab. Sehr langsam.':'The man puts down his bundle. Very slowly.','Mein Bruder hatte eine Mistgabel. Mehr hatte er nicht.':'My brother had a pitchfork. That was all he had.','Ich erinnere mich an ihn. Er hatte einen Sohn. Tomek ist hier.':'I remember him. He had a son. Tomek is here.',
 'Der Mann rennt los. An der Tür bleibt er stehen und dreht sich um. Er sagt nichts. Aber er hat es gehört.':'The man starts running. At the door he stops and turns around. He says nothing. But he heard.','An diesem Abend isst Kael draußen auf den Stufen. Nach einer Weile kommt Hanne heraus und setzt sich dazu.':'That evening Kael eats outside on the steps. After a while Hanne comes out and sits down too.',
 'Dann danke für das Feuer.':'Then thank you for the fire.','Er geht hinein. Drinnen ruft Tomek einen Namen, und jemand fängt an zu weinen.':'He goes inside. In there, Tomek shouts a name, and someone starts to cry.','Durch die Tür hört Kael, wie Tomek seinem Onkel erklärt, wer da draußen das Holz hackt.':'Through the door Kael hears Tomek telling his uncle who it is out there chopping the wood.','Danach ist es lange still.':'After that, it is quiet for a long time.',
 'Wer neu ins Tal kommt, den empfängt Kael am Weg und sagt als Erstes, wer {er|sie} war. Manche kehren um. Die meisten bleiben zum Essen.':'Kael meets everyone who comes to the valley down by the path, and the first thing {he|she} tells them is who {he|she} was. Some turn back. Most stay for supper.','Kael hackt das Holz und schnitzt Kindern Holzvögel. Fragt jemand, wer {er|sie} früher war, antworten die Kinder. Sie lügen nie.':'Kael chops the wood and carves wooden birds for the children. If anyone asks who {he|she} used to be, the children answer. They never lie.',
 // Abspann
 'Auf jedem Grab in Weidenau steht jetzt ein Name. Für die aus der Höhle hat Kael keine Namen gefunden. Vor ihren Steinen liegt ein Holzvogel.':'Every grave in Weidenau has a name now. For the ones from the cave, Kael never found any. A wooden bird lies beside their stones.','Kael trägt das kalte Siegel offen auf der Brust. Nachts liegt {er|sie} wach und sagt leise Namen auf. {Er|Sie} sagt, das sei gerecht.':'Kael wears the cold seal openly on {his|her} chest. At night {he|she} lies awake and quietly recites names. {He|She} says that is only fair.',
 'Aurelian liegt hinter der Kathedrale. Auf dem Stein steht, wie viele Kinder er großgezogen hat. Darunter steht, wie viele er nicht groß werden ließ.':'Aurelian lies behind the cathedral. The stone says how many children he raised. Below that, it says how many he never let grow up.','Aurelian trägt das dritte neue Siegel. Jeden Morgen steht er vor der Kathedrale und grüßt jeden mit Namen. Viele grüßen nicht zurück.':'Aurelian wears the third new seal. Every morning he stands outside the cathedral and greets everyone by name. Many do not greet him back.','Aurelian fegt den Hof vor der Kathedrale. Ohne Siegel erkennt er jeden, der vorbeigeht. Er hört nie früh auf.':'Aurelian sweeps the courtyard outside the cathedral. Without his seal he recognizes everyone who walks past. He never stops early.',
 'An jedem Wegweiser in den Grenzlanden hängt ein Steckbrief. Der Mann darauf hat silbernes Haar. Gefunden haben die Ritter bisher nur Apfelkerne.':'A wanted poster hangs on every signpost in the borderlands. The man on it has silver hair. So far, all the knights have found is apple seeds.',
 'Magnus trägt das zweite neue Siegel. Jeden Herbst kommt er nach Weidenau und repariert die Zäune. Er sieht jetzt, wer dahinter wohnt.':'Magnus wears the second new seal. Every fall he comes to Weidenau and mends the fences. Now he sees who lives behind them.','Mit dem zweiten neuen Siegel stand Magnus ein Jahr lang auf dem Dorfplatz von Weidenau und hörte zu. Als niemand mehr etwas zu sagen hatte, ging er.':'Wearing the second new seal, Magnus stood in the village square of Weidenau for a year and listened. When nobody had anything left to say, he went.','Magnus nahm das zweite neue Siegel und ging. Kael hat nie gefragt, wen er darin sieht.':'Magnus took the second new seal and left. Kael never asked whom he sees in it.',
 'Cassian sah zu, wie Kaels Siegel zersprang. Sein eigenes trägt er weiter. Einmal im Jahr schickt er Blumen nach Weidenau, ohne Absender.':'Cassian watched Kael’s seal shatter. He still wears his own. Once a year he sends flowers to Weidenau, with no name on them.','Nox war in der Nacht nach Weidenau fortgelaufen. Als Kael kein Siegel mehr trug, kam er zurück. Er legte sich neben das erste Grab und schlief ein.':'Nox had run off the night after Weidenau. Once Kael no longer wore a seal, he came back. He lay down beside the first grave and fell asleep.','Serana ließ an einem der Gräber einen Beutel Gold liegen. Es war das erste Mal, dass sie irgendwo etwas daließ.':'Serana left a bag of gold at one of the graves. It was the first time she had ever left anything anywhere.','Ivette sollte Hohepriesterin werden. Sie ging stattdessen nach Morgenstein und fragte, ob sie auch eine Kerze anzünden darf.':'Ivette was meant to become High Priestess. Instead she went to Morgenstein and asked if she might light a candle too.',
 'Dreihundert Siedler zogen nach Weidenau. Am Dorfrand gräbt jemand jeden Morgen in der Erde. Die Kinder sollen nicht fragen, wonach.':'Three hundred settlers moved to Weidenau. Every morning someone digs in the earth at the edge of the village. The children are told not to ask what for.'
});
