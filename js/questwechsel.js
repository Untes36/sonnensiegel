// Sunseal · Quests über die Kapitelgrenzen: was ruht, was weitergeht und was in der alten Höhle endet
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach kamera.js, vor start.js).
/* Kapitel 4 (Das Brot von Aurenhall): Der Gildenhof ist zu, die Aufträge der Gilden bleiben als „ruht“ in der Liste.
   Alte Höhle: Ohne Siegel enden Brett, Kopfgelder, Bünde, Gefährtenkapitel, Reiterjagd und die Aufgaben der Orte. Davor warnt qwWarnung().
   Danach stehen weiter die Nebenziele in der Liste, die ohne Siegel lösbar sind. */

/* ---------- Kapitel 4: Die Gilden ruhen ---------- */
const qwRuht=()=>[!geFl().ge_ein&&geFl().ge_hof?nz('ge_esse','Der Gildenhof in Aurenhall ist bis nach diesem Kapitel geschlossen.'):null,
  ...gildenZiele().filter(x=>Object.keys(GE_P).some(g=>x.k==='ge_'+g&&geFl()[GE_P[g]+'_ein'])||x.k==='ge_schluss').map(x=>nz(x.k,gT(x.t)+' '+gT('(Ruht bis nach diesem Kapitel.)')))].filter(Boolean);
function gildenZiele(){G_ZEIGT=1;try{return fqSide().filter(x=>/^ge_/.test(x.k))}finally{G_ZEIGT=0}}
{const alt=geTuer;geTuer=async function(){await alt();if(auAktiv()&&!S.auR&&geFl().ge_hof)await Nar('Der Gildenhof öffnet wieder, wenn in Aurenhall Ruhe eingekehrt ist.')}}

/* ---------- Welche Nebenziele stehen in der Liste? ---------- */
{const alt=goalTeile;goalTeile=function(){
  const G=alt(),f=S.flags,neu=(k,t,z)=>{if(!G.side.some(x=>x.k===k))G.side.push(nz(k,t,z))};
  if(auAktiv()&&!S.auR)G.side.push(...qwRuht());
  // Mit neuem Siegel in Aurenhall lässt der Erzbischof niemanden mehr ins Archiv
  if(f.lichtWeg)G.side=G.side.filter(x=>!['saatbuch','hkbuch','ipakte'].includes(x.k));
  if(!f.endB||f.endA)return G;
  // Wer fortgegangen ist, dessen Quest steht erst wieder da, wenn er zurück ist
  G.side=G.side.filter(x=>!x.k.startsWith('pq_')||has(x.k.slice(3)));
  if(f.tq===1)neu('tarek','Tareks Bitte: Drei Heiltränke zur Familie am Bootshaus in der Möwenbucht bringen.',{map:'bucht',id:'tfam'});
  if(!f.kasse)neu('kasse','Im Thronsaal von Aurenhall liegt ein Brief des Königs auf dem Seitentisch.',{map:'thron',id:'saatbrief'});
  if(f.wald&&!f.hkStein)neu('hkstein','Am Rand der Lichtung im Norden des Nebelwalds steht ein alter Stein mit einem Wolfskopf.',{map:'wald',id:'hkstein'});
  if(!has('morla')&&!f.morlaGone)neu('morla','In der Dornenklamm wohnt eine Hexe. Sie sucht Gesellschaft.',{map:'klamm',id:'morla'});
  if(!f.wa_vharn)neu('drache','Tief in der Dornenklamm, im Osten der oberen Wiese, schläft etwas Uraltes.',{map:'klamm',id:'drache'});
  if(f.stadt&&!(S.arena||{})[2])neu('arena','Die Arena in Aurenhall sucht Herausforderer.',{map:'stadt',id:'arena'});
  return G}}

/* ---------- Vor der alten Höhle ---------- */
// Lohn der Bund-Aufträge, die fertig sind, aber noch nicht gemeldet wurden: [Gold, Gegenstände, Ansehen, Ausrüstung]
const QW_BUND={
 o1:()=>[250,{},['ruf_orden',1]],o2:()=>[200,{},S.flags.desert===1?['ruf_orden',1]:null],o3:()=>S.flags.gesaV===1?[0,{},null,'ordensklinge']:null,
 k1:()=>[0,{aether:2},['ruf_kreis',1]],k2:()=>S.flags.fam===3?null:[0,{trank:3},['ruf_kreis',1]],
 d1:()=>[0,{aether:2},['kontakt_daemmerung',1]],d2:()=>[300,{},['kontakt_daemmerung',1]]};
const qwFertig=()=>({brett:qReady(),kopf:kgAktiv()?Object.keys(KG).filter(id=>kgSt(id)===2):[],bund:Object.keys(FQ).filter(id=>fq(id)===2&&QW_BUND[id]&&QW_BUND[id]())});
// Angenommene Aufgaben, die mit dem Siegel enden. Bloße Hinweise auf Neues gehören nicht dazu.
function qwEndet(){
  const F=qwFertig(),fertig=new Set([...F.brett.map(q=>'q_'+q.id),...F.kopf,...F.bund.map(id=>'fq_'+id)]);
  return goalTeile().side.filter(x=>!fertig.has(x.k)&&(/^(q_|fq_|gk_)/.test(x.k)||x.k==='pq_brann'||KG[x.k]||x.k==='reiterjagd'&&rjN()>0||x.k.startsWith('ow_')&&owN(x.k.slice(3))>0));
}
async function qwAuszahlen(){
  const F=qwFertig();
  for(const q of F.brett)await qZahlen(q);
  for(const id of F.kopf)await kgZahlen(id);
  for(const id of F.bund){const[gold,it,r,gear]=QW_BUND[id]();
    fqSet(id,3);S.gold+=gold;for(const k in it)S.items[k]=(S.items[k]||0)+it[k];if(r)addRuf(...r);
    const L=[gold?`${gold} Gold`:'',...Object.entries(it).map(([k,n])=>`${IT[k].n} ×${n}`)].filter(Boolean).join(', ');
    if(L){sfx('lvl');await Nar(`Auftrag erledigt! Belohnung: ${L}.`)}
    if(gear)await gainGear(gear,'Erhalten')}
  save();
}
// Gibt true zurück, wenn Kael noch einmal umkehrt
async function qwWarnung(){
  const F=qwFertig(),offen=qwEndet(),n=F.brett.length+F.kopf.length+F.bund.length;
  if(!offen.length&&!n)return false;
  await info(`<h3>${gT('Ab hier gibt es kein Zurück')}</h3>`+(offen.length?`<p>${gT('Diese Aufgaben enden, wenn du weitergehst:')}</p>`+offen.map(x=>`<p>• ${esc(gT(x.t))}</p>`).join(''):'')
    +(n?`<p>${gT(n===1?'Ein fertiger Auftrag wird jetzt ausgezahlt.':'Alle fertigen Aufträge werden jetzt ausgezahlt.')}</p>`:''));
  if(await ask('Tiefer in die alte Höhle gehen?',['Weitergehen','Noch nicht'])!==0){await stepBack();return true}
  await qwAuszahlen();return false;
}
{const alt=trig;trig=async function(x,y){
  if(S.map==='hoehle'&&y===12&&S.flags.ch3&&!S.flags.final&&!S.tt&&!S.rb&&await qwWarnung())return true;
  return alt(x,y)}}

wrEN({
 '(Ruht bis nach diesem Kapitel.)':'(On hold until after this chapter.)',
 'Der Gildenhof in Aurenhall ist bis nach diesem Kapitel geschlossen.':'The Guild Yard in Aurenhall is closed until after this chapter.',
 'Der Gildenhof öffnet wieder, wenn in Aurenhall Ruhe eingekehrt ist.':'The Guild Yard will open again once things have calmed down in Aurenhall.',
 'Ab hier gibt es kein Zurück':'There is no turning back from here',
 'Diese Aufgaben enden, wenn du weitergehst:':'These tasks will end if you go on:',
 'Ein fertiger Auftrag wird jetzt ausgezahlt.':'One finished job will be paid out now.',
 'Alle fertigen Aufträge werden jetzt ausgezahlt.':'All finished jobs will be paid out now.',
 'Tiefer in die alte Höhle gehen?':'Go deeper into the old cave?','Weitergehen':'Go on',
 'Einige Nebenziele sind mit diesem Abschnitt zu Ende gegangen.':'Some side goals have ended with this part of the story.'});
