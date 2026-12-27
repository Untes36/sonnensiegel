// Sunseal · Passende Ausrüstung: Waffe, Rüstung und Kopfschutz derselben Gruppe geben zusammen einen Bonus
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach verboten.js, vor start.js).
/* GN[k] = {n Name [de, en], teile: Zeilen [Helden, Waffen, Rüstungen, Kopfschutz], dazu der Bonus:
     st   Anteil auf Werte (mhp, mmp, atk, def, mag, spd), .1 = +10 %
     el   Element, das weniger Schaden macht (Zahl: GN_EL)
     krit mehr kritische Treffer · lpr / mpr Anteil LP / MP am Ende jeder Runde
     fx   Wirkung wie beim Schmuck: gift, wach, konter (accFx in daten.js)}
   Neue Gruppe: nur hier eintragen. Der Text zum Bonus entsteht von selbst (gnBonus).
   Verbotene Waffen und die Beute der geheimen Bosse gehören absichtlich zu keiner Gruppe: Sie sind schon für sich stark. */
const GN_EL=.7;
const GN={
  hexe:{n:['Hexe','Witch'],st:{mmp:.1},teile:[[['morla'],['hexenstab'],['hexenrobe'],['hexenhut']]]},
  bluete:{n:['Blüte','Blossom'],st:{mmp:.15},lpr:.05,teile:[[['lyra'],['weidenrute','hirschstab','sonnenblumenstab'],['bluetenkleid'],['bluetenkranz']]]},
  wald:{n:['Wald und Wiese','Wood and Meadow'],st:{mag:.08},lpr:.05,teile:[[['hasel'],['rosenstab','farnstab','wurzelring'],['wiesenkleid','herbstkleid','immergruen'],['bluetenkranz']]]},
  katze:{n:['Katze','Cat'],st:{spd:.1},krit:.08,teile:[[['serana'],['stilett'],['katzenleder'],['katzenkapuze']]]},
  eis:{n:['Schnee und Eis','Snow and Ice'],st:{mag:.06},el:'eis',teile:[[['ivette'],['eiszapfenstab','polarstern'],['schneerobe'],['eiskrone']]]},
  greif:{n:['Greif','Griffin'],st:{atk:.06,spd:.1},el:'blitz',teile:[[['kael'],['greifenschwert'],['greifenruestung'],['greifenhelm']]]},
  frostwolf:{n:['Frostwolf','Frostwolf'],st:{atk:.06,spd:.1},el:'eis',teile:[[['sigrun'],['eisbrecher','nordklinge','nordlicht'],['frostwolfpanzer'],['frostwolfhelm']]]},
  asche:{n:['Asche','Ash'],st:{mhp:.08},krit:.08,teile:[[['tarek'],['aschenklinge'],['aschenpanzer'],['aschenhelm']]]},
  eber:{n:['Eber','Boar'],st:{mhp:.15},fx:'gift',teile:[[['brann'],['eberaxt'],['eberpanzer'],['eberhelm']]]},
  spinne:{n:['Spinne','Spider'],st:{mag:.06},el:'natur',fx:'gift',teile:[[['morla'],['spinnenstab'],['spinnenseide'],['spinnenschleier']]]},
  nacht:{n:['Nachtstahl','Nightsteel'],krit:.1,el:'dunkel',teile:[[['kael'],['schattenfaenger','schwarzesonne'],['nachtstahl'],['nachthelm']],[['sigrun','tarek'],['schattenfaenger'],['nachtstahl'],['nachthelm']],[['cassian'],['letztewache'],['nachtstahl'],['nachthelm']]]},
  schatten:{n:['Schatten','Shadow'],st:{spd:.1},krit:.1,teile:[[['serana'],['schattendolch','mondsichel'],['schattenmantel'],['schattenkapuze']]]},
  sonne:{n:['Sonne','Sun'],st:{def:.1},el:'licht',teile:[[['kael'],['sonnenklinge','morgenroete','ordensklinge'],['sonnenharnisch'],['sonnenhelm']],[['sigrun','tarek'],['sonnenklinge','morgenroete'],['sonnenharnisch'],['sonnenhelm']],[['cassian'],['sonnenpike','wachteid'],['sonnenharnisch'],['sonnenhelm']]]},
  mond:{n:['Mondritter','Moon Knight'],st:{atk:.06,mag:.1},fx:'wach',teile:[[['kael'],['mondsichelklinge'],['mondharnisch'],['mondhelm']],[['wolf'],['mondkrallen'],['nachtharnisch'],['mondstirn']]]},
  hain:{n:['Hainwächter','Grove Warden'],st:{mhp:.1},lpr:.05,teile:[[['kael'],['dornenklinge'],['rindenpanzer'],['geweihhelm']],[['wolf'],['dornenkrallen'],['wurzelharnisch'],['geweihstirn']]]},
  drache:{n:['Drache','Dragon'],st:{atk:.1},el:'feuer',teile:[[['kael','brann'],['drachenzahn'],['drachenpanzer'],['drachenhelm']],[['cassian'],['wyrmstachel'],['drachenpanzer'],['drachenhelm']],[['wolf'],['drachenkrallen'],['drachenharnisch'],['drachenstirn']]]},
  garde:{n:['Königsgarde','Royal Guard'],st:{def:.1},fx:'konter',teile:[[['cassian'],['koenigsspeer'],['koenigsgarde'],['gardehelm']]]},
  walkuere:{n:['Walküre','Valkyrie'],st:{mhp:.1},fx:'konter',teile:[[['sigrun'],['walkuerenschwinge'],['walkuerenpanzer'],['walkuerenhelm']]]},
  phoenix:{n:['Phönix','Phoenix'],st:{mag:.08},el:'feuer',lpr:.05,teile:[[['lyra'],['phoenixstab'],['phoenixgewand'],['phoenixreif']]]},
  stern:{n:['Sterne','Stars'],st:{mag:.08},mpr:.04,teile:[[['ivette'],['sternenzepter','kometenstab','himmelsstab'],['sternenrobe'],['sternendiadem']],[['levin'],['himmelsreif'],['sternenmantel'],['sternendiadem']]]},
  rabe:{n:['Rabe','Raven'],st:{mag:.08},fx:'wach',teile:[[['morla'],['rabenstab'],['rabenrobe'],['rabenhut']]]}
};
const GN_ZEILEN=Object.entries(GN).flatMap(([k,G])=>G.teile.map(([who,w,a,h])=>({k,G,who,w,a,h}))),GN_SLOT=['w','a','h'];
for(const G of Object.values(GN))I18N_D[G.n[0]]??=G.n[1];

/* ---------- Wer trägt was? ---------- */
const gnZahl=(z,e)=>GN_SLOT.filter(s=>z[s].includes(e[s])).length;
// Die Gruppe, der jemand am nächsten ist: {z Zeile, n getragene Teile}; erst ab zwei Teilen
function gnStand(m){
  const e=m&&(m.eq||DEF_EQ[m.id]);if(!e)return null;let b=null;
  for(const z of GN_ZEILEN)if(z.who.includes(m.id)){const n=gnZahl(z,e);if(n>1&&(!b||n>b.n))b={z,n}}
  return b}
const gnVon=m=>{const b=gnStand(m);return b&&b.n===3?b.z.G:null};
const gnFx=(m,f)=>{const G=gnVon(m);return!!G&&G.fx===f};// gefragt von accFx in daten.js
const gnKrit=u=>{const G=u&&!u.d&&!u.wm&&gnVon(u);return G&&G.krit||0};// gefragt von phys in gildenwerk.js

/* ---------- Wirkung ---------- */
{const alt=stats;stats=function(m){
  const s=alt(m),G=m&&!m.wm&&gnVon(m);
  if(G&&G.st)for(const k in G.st)s[k]+=Math.max(1,Math.round(s[k]*G.st[k]));// mindestens 1, sonst ginge der Bonus auf niedrigen Stufen verloren
  return s}}
{const alt=fSchaden;fSchaden=function(e,f,m){
  const r=alt(e,f,m),G=f.el&&!m.wm&&r.d>0&&gnVon(m);if(!G||G.el!==f.el)return r;
  if(!elHeld(m).flat().includes(f.el)){const[x,y]=pC(m);fx(x,y-36,'Widerstand','#b0b0c0')}
  return{...r,d:Math.max(1,Math.round(r.d*GN_EL))}}}
{const alt=roundEnd;roundEnd=async function(){
  const r=await alt();if(r||!B)return r;
  for(const m of alivePa()){const G=!m.wm&&gnVon(m);if(!G)continue;
    if(G.lpr&&m.hp<m.st.mhp){const v=Math.min(m.st.mhp-m.hp,Math.max(1,Math.round(m.st.mhp*G.lpr)));m.hp+=v;healFx(m,v)}
    if(G.mpr&&m.mp<m.st.mmp){const v=Math.min(m.st.mmp-m.mp,Math.max(1,Math.round(m.st.mmp*G.mpr)));m.mp+=v;healFx(m,v,1)}}
  return r}}

/* ---------- Anzeige ---------- */
const gnPz=k=>Math.round(k*100)+(isEN()?'%':' %');
function gnBonus(G){
  const N={mhp:tr('LP'),mmp:tr('MP'),...STATN()},en=isEN(),t=Object.entries(G.st||{}).map(([k,v])=>`+${gnPz(v)} ${N[k]}`);
  if(G.krit)t.push(en?`+${gnPz(G.krit)} critical hits`:`+${gnPz(G.krit)} kritische Treffer`);
  if(G.el){const p=gnPz(1-GN_EL),e=tr(ELN[G.el]);t.push(en?`${p} less ${e} damage`:`${p} weniger Schaden durch ${e}`)}
  if(G.lpr)t.push(en?`restores ${gnPz(G.lpr)} HP each round`:`heilt jede Runde ${gnPz(G.lpr)} LP`);
  if(G.mpr)t.push(en?`restores ${gnPz(G.mpr)} MP each round`:`bringt jede Runde ${gnPz(G.mpr)} MP`);
  if(G.fx)t.push(tr(FXD[G.fx]));
  return t.join(', ')}
// Zeile für Ausrüstung und Status: ab zwei passenden Teilen, mit dem fehlenden Stück
function gnZeile(m){
  const b=gnStand(m);if(!b)return'';const{z,n}=b,name=`<b>${esc(tr(z.G.n[0]))}</b>`;
  if(n===3)return`<p class="gnz voll">◆ ${name}: ${esc(gnBonus(z.G))}</p>`;
  const s=GN_SLOT.find(s=>!z[s].includes((m.eq||DEF_EQ[m.id])[s])),was=z[s].length===1?tr(eqName(z[s][0],m)):tr(SLOT[s]);
  return`<p class="gnz">◇ ${name} 2/3 · ${isEN()?'missing':'es fehlt'}: ${esc(was)}<br>${esc(gnBonus(z.G))}</p>`}
// Zeile für den Laden: zu welcher Gruppe ein Stück gehört
function gnLaden(id){
  const it=EQ[id];if(!GN_SLOT.includes(it.s))return'';
  const l=[...new Set(GN_ZEILEN.filter(z=>z[it.s].includes(id)&&z.who.some(w=>has(w))).map(z=>z.G))];
  return l.map(G=>`<div class="gnz">◇ <b>${esc(tr(G.n[0]))}</b>: ${esc(gnBonus(G))}</div>`).join('')}
// Beim ersten vollständigen Satz einmal erklären, danach genügt eine kurze Meldung
{const alt=senseUmbau;senseUmbau=async function(m,k){
  await alt(m,k);const G=m&&k&&GN_ZEILEN.some(z=>GN_SLOT.some(s=>z[s].includes(k)))&&gnVon(m);if(!G)return;
  if(S.flags.gnTipp){toast(`◆ ${tr(G.n[0])}: ${gnBonus(G)}`);return}
  S.flags.gnTipp=1;sfx('lvl');
  await info(`<h3>${gT('Passende Ausrüstung')}</h3><p>${gT('Waffe, Rüstung und Kopfschutz gehören zusammen. Wer alle drei Teile einer Gruppe trägt, bekommt einen Bonus.')}</p><p><b>${esc(tr(G.n[0]))}</b>: ${esc(gnBonus(G))}</p><p class="hint">${gT('Was zusammenpasst, steht im Laden und unter „Ausrüstung“. Dort zeigt ◆, welches Stück eine Gruppe vollständig macht.')}</p>`)}}

/* ---------- Englisch ---------- */
wrEN({
  'Passende Ausrüstung':'Matching Gear',
  'Waffe, Rüstung und Kopfschutz gehören zusammen. Wer alle drei Teile einer Gruppe trägt, bekommt einen Bonus.':'Weapon, armor, and headgear belong together. Anyone wearing all three pieces of a set gets a bonus.',
  'Was zusammenpasst, steht im Laden und unter „Ausrüstung“. Dort zeigt ◆, welches Stück eine Gruppe vollständig macht.':'Shops and the “Equipment” menu show what goes together. There, ◆ marks the piece that completes a set.'
});
