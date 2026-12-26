/* Alte Rüstungen einschmelzen: Die Schmiedinnen machen aus Rüstungen und Kopfschutz im Gepäck Schmelzstahl.
   Damit verstärken sie Rüstungen und Kopfschutz statt mit Monstermaterial. +4 geht so für alle.
   Ab Altgeselle der Essegilde kommt ein Stück je Held eine Stufe weiter: Waffe +4, Rüstung oder Kopfschutz +5 (upMax in gilden.js). */
MAT.stahl='Schmelzstahl';
const STAHL_KOST={a:[2,3,5,6,8],h:[1,2,4,5,6]};         // Schmelzstahl je Stufe
const STAHL_GOLD={a:[500,700],h:[420,600]};             // Gold für +4 und +5, darunter gilt RECIPE
const upBasis=slot=>STAHL_KOST[slot]?4:3;               // so weit kommt jeder, auch ohne Gilde
function upGold(slot,u){
  if(slot==='w'||RECIPE[slot][u])return upRezept(slot,u).g;
  const g=STAHL_GOLD[slot][u-3];return geRang('esse')>=3?Math.round(g*.085)*10:g;
}
// Womit die nächste Stufe geht: jede Zeile ist eine Möglichkeit
function upWege(slot,u){
  if(slot==='w')return[upRezept(slot,u).m];
  const w=[{stahl:STAHL_KOST[slot][u]}];
  if(RECIPE[slot][u])w.push(RECIPE[slot][u].m);return w;
}
const matDa=m=>Object.entries(m).every(([q,n])=>(S.mat[q]||0)>=n);
const matTxt=m=>Object.entries(m).map(([q,n])=>`${tr(MAT[q])} ${S.mat[q]||0}/${n}`).join(', ');

// Auch wer die Gruppe gerade verlassen hat, trägt seine Rüstung noch
const smTraegt=id=>[...S.party,S.lyraM,S.brannM,S.cassianM,S.haselM,S.levinM].some(m=>m&&m.eq&&Object.values(m.eq).includes(id));
// Verbesserungen gelten für alle gleichen Stücke. Sie fließen erst mit dem letzten in den Tiegel.
const smLetztes=id=>S.gear[id]===1&&!smTraegt(id);
const smErtrag=id=>Math.max(1,Math.round(rzPow(EQ[id])/4))+(smLetztes(id)?upOf(id):0);
const SM_START=new Set(Object.values(DEF_EQ).flatMap(e=>Object.values(e)));
// Weder im Laden noch als Beute zu bekommen
const smEinmalig=id=>smLetztes(id)&&!EQ[id].p&&!(EQ[id].drop<=4)&&!SM_START.has(id)&&!/^gt_/.test(id);// gt_…: Gildentrachten kann man nachkaufen
// rs_…: persönliche Rüstungen der Essegilde, die wachsen mit und bleiben ganz
const smListe=()=>Object.keys(S.gear).filter(id=>S.gear[id]>0&&EQ[id]&&STAHL_KOST[EQ[id].s]&&!/^rs_/.test(id)).sort((a,b)=>rzPow(EQ[a])-rzPow(EQ[b]));

async function schmelzMenu(wer='Schmiedin'){
  S.up=S.up||{};S.mat=S.mat||{};let st=0;
  if(!smListe().length)return say(wer,'Ihr habt keine Rüstung übrig. Was Ihr am Leib tragt, schmelze ich nicht ein.');
  while(true){
    const L=smListe();if(!L.length)return;
    const inf=el('shopi'),zeig=i=>{const id=L[i];inf.style.visibility=id?'':'hidden';if(!id)return;
      inf.innerHTML=shopInfo({gear:1,k:id})+`<div class="btl"><span>Ergibt</span> <span class="sb"><span>${esc(MAT.stahl)}</span> <b class="up">×${smErtrag(id)}</b></span>${smEinmalig(id)?'<b class="dn">Dieses Stück gibt es nur einmal.</b>':''}</div>`};
    const r=await menu(L.map(id=>({l:eqN(id)+(S.gear[id]>1?' ×'+S.gear[id]:''),r:'+'+smErtrag(id)})).concat([{l:'Zurück'}]),{cls:'side shopm shopl',title:`${MAT.stahl}: ${S.mat.stahl||0}`,start:Math.min(st,L.length-1),move:zeig});
    inf.remove();if(r<0||r===L.length)return;
    st=r;const id=L[r],n=smErtrag(id),name=eqN(id);
    if(await ask(smEinmalig(id)?`${name} einschmelzen? Dieses Stück bekommt Ihr nie wieder.`:`${name} einschmelzen?`,['Einschmelzen','Behalten'],wer)!==0)continue;
    if(smLetztes(id)){delete S.up[id];for(const f in S.flags)if(/^vier_/.test(f)&&S.flags[f]===id)delete S.flags[f]}// ein Meisterstück weniger, der Held darf ein neues haben
    S.gear[id]--;S.mat.stahl=(S.mat.stahl||0)+n;
    await fadeTo(.6,150);sfx('heal');await sleep(300);sfx('hit');await fadeTo(0,200);
    toast(`${MAT.stahl} +${n}`);save();
  }
}

Object.assign(I18N_D,{
 'Weiter kommt nur die Essegilde, ab dem Rang Altgeselle.':'Only the Forge Guild can take it further, from the rank of Senior Journeyman.',
 'Schmelzstahl':'Scrap Steel','Alte Rüstungen einschmelzen':'Melt down old armour','Einschmelzen':'Melt down','Behalten':'Keep it','Ergibt':'Yields',
 'Zu wenig Gold':'Not enough gold', 'Dieses Stück gibt es nur einmal.':'There is only one of these.','Im Gepäck':'In your pack',
 'Ihr habt keine Rüstung übrig. Was Ihr am Leib tragt, schmelze ich nicht ein.':'You have no armour to spare. I won’t melt down what you’re wearing.'
});
fRegel('{0} einschmelzen?','Melt down {0}?');
fRegel('{0} einschmelzen? Dieses Stück bekommt Ihr nie wieder.','Melt down {0}? You’ll never get this piece back.');
fRegel('{0} auf +{1} schmieden? Das kostet {2} Gold und eins von beiden:','Forge {0} to +{1}? That takes {2} gold and one of these:');
fRegel('{0} auf +{1} schmieden? Das kostet {2} Gold. So weit geht es nur mit Schmelzstahl.','Forge {0} to +{1}? That takes {2} gold. Only scrap steel will get it this far.');
// „Ordensplatte +2“ und „Eisenhelm ×2“ blieben im Englischen deutsch, weil nur der Name allein im Wörterbuch steht
I18N_RX.push({rx:/^([^,.:]+) \+(\d)$/,names:['0','1'],en:'{0} +{1}'},{rx:/^([^,.:]+) ×(\d+)$/,names:['0','1'],en:'{0} ×{1}'});
