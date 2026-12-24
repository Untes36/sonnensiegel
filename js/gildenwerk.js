// Sunseal · Gildenwerk: gemeinsamer Unterbau der drei jüngeren Gilden (Ränge, Aufträge, Buch, Vorteile, Trachten) und das Schleichen
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gilden.js, vor gildenhand.js, gildenfaehrte.js, gildenhandel.js, gildenschluss.js).
/* Eine Gilde meldet sich mit gwNeu(g, {...}) an. Ihre S.flags beginnen mit der Vorsilbe aus GE_P (gilden.js), hier p:
     p_ein eingetragen, p_m<n> Mission: 1 angenommen, 2 erledigt (zurück zur Leitung), 3 abgeschlossen
     p_m8w Meisterstück geschafft, aber noch nicht unterschrieben, p_warte Hinweis zum Meisterstück gehört
   Texte: p+'Will', p+'Ein', p+'<n>a' beim Annehmen, p+'<n>d' beim Abschluss, p+'Warte', p+'Ja', p+'Nein', p+'Rede…'
   Meister wird Kael je Durchgang nur in einer Gilde (S.flags.gMeister). */

/* ---------- Unterbau ---------- */
const GW={};
let GW_KRIT=0;
const gwM=(g,n)=>geFl()[GE_P[g]+'_m'+n]||0;
const gwDa=g=>!!GW[g]&&gOffen();
const gwLaeuft=g=>{for(let n=1;n<=8;n++)if(gwM(g,n)===1||gwM(g,n)===2)return n;return 0};
function gwNaechste(g){
  if(!geFl()[GE_P[g]+'_ein']||gwLaeuft(g))return 0;let n=1;while(n<=8&&gwM(g,n)===3)n++;
  if(n>8||S.chap<(n>4?3:2))return 0;return n===8&&(S.seal||!geFl().route||geMeister())?0:n}
const gwFertig=(g,n)=>{S.flags[GE_P[g]+'_m'+n]=2;sfx('lvl');save()};
const GW_GOLD=[0,80,120,120,120,180,180,180,400];
const gwZ=(t,map,id)=>({t,z:{map,id}});
function gwNeu(g,c){
  GW[g]=c;I18N_D[c.n]=c.en;for(const m of c.m)if(m)I18N_D[m[0]]=m[1];for(const[de,en]of[c.leit,...c.v,...c.ziele])I18N_D[de]=en;
  c.frage=`{Meister|Meisterin} der ${c.n} werden? Das geht in diesem Durchgang nur bei einer Gilde.`;wrEN({[c.frage]:`Become a master of the ${c.en}? You can only do this in one guild per playthrough.`})}
async function gwAnnehmen(g,n){const p=GE_P[g];await sz(p+n+'a');S.flags[p+'_m'+n]=1;if(GW[g].an&&GW[g].an[n])await GW[g].an[n]();toast('Mission angenommen');save()}
async function gwLohn(g,n,vor){
  const G=GW_GOLD[n];S.gold+=G;sfx('lvl');await Nar(`Geschafft: „${tr(GW[g].m[n][0])}“. ${G} Gold.`);
  const r=geRang(g);if(r>vor){sfx('lvl');toast('Neuer Rang');await Nar(`Neuer Rang: ${gT(GE_RANG[r][0])}`)}save()}
async function gwMeisterWerden(g){
  const f=S.flags,p=GE_P[g],vor=geRang(g);await sz(p+'Ja');f[p+'_m8']=3;f[p+'_m8w']=0;f.gMeister=g;await gainGear(GW[g].stueck,'Erhalten');await gwLohn(g,8,vor)}
async function gwAbschluss(g,n){
  const f=S.flags,p=GE_P[g],vor=geRang(g);if(GW[g].ab&&GW[g].ab[n])await GW[g].ab[n]();else await sz(p+n+'d');
  if(n===8){
    if(geMeister()){f[p+'_m8']=3;await sz('gwSchonMeister');return gwLohn(g,8,vor)}
    if(await ask(GW[g].frage,['Ja, unterschreiben','Noch nicht'])!==0){f[p+'_m8w']=1;save();return sz(p+'Nein')}
    return gwMeisterWerden(g)}
  f[p+'_m'+n]=3;await gwLohn(g,n,vor)}
// Gespräch mit der Leitung einer Gilde
async function gwChef(g){
  const c=GW[g],f=S.flags,p=GE_P[g];
  if(!f[p+'_ein']){
    if(!f[p+'_will']){f[p+'_will']=1;await sz(p+'Will')}
    if(await ask('Was braucht Ihr?',['Ins Gildenbuch eintragen','Später'],c.chef)!==0)return sz(p+'Spaeter');
    await sz(p+'Ein');f[p+'_ein']=1;sfx('lvl');await Nar(`Neuer Rang: ${gT(GE_RANG[1][0])}`);save();
    if(!c.probe)return gwAnnehmen(g,1);f[p+'_m1']=2}// die Probe lag schon vor dem Eintritt
  if(f[p+'_m8w']&&gwM(g,8)===2&&!geMeister()&&await ask(c.frage,['Ja, unterschreiben','Noch nicht'],c.chef)===0)return gwMeisterWerden(g);
  const l=gwLaeuft(g);if(l&&gwM(g,l)===2&&!(l===8&&f[p+'_m8w']))await gwAbschluss(g,l);
  if(c.zwischen&&await c.zwischen())return;
  const n=gwNaechste(g);if(n)return gwAnnehmen(g,n);
  if(geRang(g)===4&&!gwLaeuft(g)&&!f[p+'_warte']&&!geMeister()){f[p+'_warte']=1;await sz(p+'Warte')}
  while(true){
    const o=[...(c.menue?c.menue():[]),geRang(g)>=3&&[c.tracht,()=>gtKaufen(g)],['Reden',()=>szReihe(p+'rede',c.reden)],['Nichts']].filter(Boolean);
    const i=await ask('Was braucht Ihr?',o.map(x=>x[0]),c.chef);if(i<0||!o[i][1])return;if(await o[i][1]()==='weg')return}}
// Türen im Gildenhof: ein Zettel, solange die Gilde nichts mit Kael zu tun hat, sonst ihre Kammer
async function gwTuer(g){const c=GW[g];if(!c||!gOffen())return sz({hand:'geTuerS',faehrte:'geTuerF',handel:'geTuerH'}[g]);return c.tuer()}
I18N_D.Reden='Talk';
// Gildenbuch: erst die Gilde wählen, wenn Kael in mehreren steht
async function geBuchLesen(){
  const f=S.flags,da=Object.keys(GE_P).filter(g=>f[GE_P[g]+'_ein']);if(da.length<2&&(!da.length||da[0]==='esse'))return geEsseBuch();
  let g=da[0];if(da.length>1){const r=await menu(da.map(g=>({l:g==='esse'?'Essegilde':GW[g].n,r:gT(GE_RANG[geRang(g)][0])})).concat([{l:'Zurück'}]),{cls:'center shopm',title:'Das Gildenbuch'});if(r<0||r>=da.length)return;g=da[r]}
  if(g==='esse')return geEsseBuch();
  const c=GW[g],r=geRang(g),L=c.m.map((m,n)=>{if(!m)return'';const z=gwM(g,n);if(!z&&n>1&&gwM(g,n-1)!==3)return'';return`<p>${z===3?'✓':z?'✱':'○'} <span>${esc(m[0])}</span>${z===1?' · <span>läuft</span>':z===2?` · <span>zurück zu</span> ${c.chef}`:''}</p>`}).join('');
  await info(`<h3>${c.n}</h3><p>${c.leit[0]}</p><p><span>Rang</span> ${r}/5 · <span>${esc(gT(GE_RANG[r][0]))}</span></p><h3>Missionen</h3>${L}<h3>Vorteile</h3>${c.v.map((v,i)=>`<p>${r>=i+3?'✓':'○'} <span>${v[0]}</span></p>`).join('')}`)}
I18N_D['zurück zu']='back to';
{const alt=fqSide;fqSide=function(){
  const s=alt();if(!gOffen())return s;
  for(const g in GW){const c=GW[g],p=GE_P[g],f=S.flags,z=o=>s.push(nz('ge_'+g,o.t,{map:o.z.map,id:o.z.id}));
    if(!f[p+'_ein']){if(f.ge_hof&&c.neu)z(c.neu());continue}
    const n=gwLaeuft(g);if(n&&gwM(g,n)===2){if(!f[p+'_m8w'])z(c.melden)}else if(n)z(c.ziel(n));else if(gwNaechste(g))z(c.auftrag)}
  return s}}
szNeu({gwSchonMeister:[['','Der Platz für den Meister bleibt leer. Diesen Titel trägt Kael schon in einer anderen Gilde.','The line for the master stays empty. Kael already holds that title in another guild.']]});

/* ---------- Trachten ---------- */
const GW_WER={r:['kael','brann','cassian','sigrun','tarek'],g:['lyra','ivette','morla','serana'],h:['wolf']};
// n: [Rüstung, Gewand, Harnisch] mit Übersetzung; v: Farben für die drei Schnitte
function gwTracht(g,k,n,v,fx,fxEn){gtNeu(g,{
  [k+'_ruestung']:{n:n[0][0],en:n[0][1],who:GW_WER.r,w:{def:[9,12,15],spd:[1,1,2]},v:{t:'leder',k:'gw'+k,...v}},
  [k+'_gewand']:{n:n[1][0],en:n[1][1],who:GW_WER.g,w:{def:[6,8,10],mag:[4,6,8]},v:{t:'robe',k:'gw'+k,...v}},
  [k+'_harnisch']:{n:n[2][0],en:n[2][1],who:GW_WER.h,w:{def:[8,11,14],spd:[1,1,2]},v:{t:'wolf',k:'gw'+k,...v}}},fx,fxEn)}
gwTracht('faehrte','pirsch',[['Pirschleder','Stalker’s Leather'],['Pirschgewand','Stalker’s Garb'],['Pirschharnisch','Stalker’s Harness']],{c:'#4e6a3a',trim:'#8a6a3e',sash:'#6a4a2a',glow:'#e8dcb0'},'echte Ungeheuer richten ein Viertel weniger Schaden an','real monsters deal a quarter less damage');
gwTracht('handel','reise',[['Fernreisemantel','Wayfarer’s Coat'],['Fernreisegewand','Wayfarer’s Garb'],['Fernreiseharnisch','Wayfarer’s Harness']],{c:'#3e587c',trim:'#c8983a',sash:'#8a5a30',glow:'#ffd870'},'Tränke heilen um die Hälfte mehr','potions heal half as much again');
gwTracht('hand','nacht',[['Nachtleder','Night Leather'],['Nachtgewand','Night Garb'],['Nachtharnisch','Night Harness']],{c:'#3a4258',trim:'#5e6880',sash:'#262c40',glow:'#a8c0f0'},'weicht jedem siebten Angriff aus','dodges one attack in seven');
const gwSaum=(a,c)=>a.st?smGold:smR(c||a.trim);
const GW_ZIER={
 // Pirschtracht: Federn an der Schulter, Krallen am Kragen
 pirsch:{b(M,a){for(const x of[9,11.4,14,16.4])M.v([[x-.9,14.4],[x+.9,14.4],[x,17.4]],smR(a.glow),{rand:1,h:.66});M.s([[8.6,21,.8],[13,23,.8],[17,24.6,.7]],smR('#5a3a20'),{rand:1});M.ln(8,26,17,26,gwSaum(a)[4])},
  s(M,a){M.k(13,15.6,4,2.8,smR(a.c),{rand:1,h:.62});for(const[x,y,c]of[[13,12.8,'#c8b890'],[15.2,11.8,'#6a5030'],[17.2,12.8,'#c8b890']])M.s([[14,15.6,.9],[x,y,.6]],smR(c),{rand:1,h:.66});M.s([[9.4,17.8,.6],[17,17.6,.5]],gwSaum(a),{rand:1})},
  v(A,a,r){for(const x of[1,11])A(x,11,4,2,a.c,1);A(0,9,1,3,'#c8b890');A(2,8,1,3,'#8a6a40');if(!r)for(const x of[5,7,9])A(x,12,1,2,a.glow);A(4,17,8,1,a.st?'#f0b840':'#6a4a2a')},q(A,a){A(6,10,4,2,a.c,1);A(6,8,1,3,'#c8b890');A(8,7,1,3,'#8a6a40');A(5,17,6,1,a.st?'#f0b840':'#6a4a2a')},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),57,10.6,6,smR(a.c),{rand:1,h});for(const[d,y,c]of[[10,42,'#c8b890'],[15,38,'#6a5030'],[20,42,'#c8b890']])M.s([[X(d+3),56,1.6],[X(d),y,1]],smR(c),{rand:1,h:h+.06});M.s([[X(11),60,.8],[X(31),59,.7]],gwSaum(a),{rand:1})});for(const x of[25,30,35,40])M.v([[x-1.8,52],[x+1.8,52],[x,59]],smR(a.glow),{rand:1,h:.66})}},
 // Fernreisetracht: Mantelkragen, Messingknöpfe, Taschen
 reise:{b(M,a){for(const y of[16,19,22])M.k(12.4,y,1,1,smR('#e0b040','#5a3010','#fff4c0'),{rand:1,h:.68});for(const x of[8,15])M.v([[x,23],[x+3,23],[x+3,26.4],[x,26.4]],smR(a.sash),{rand:1,h:.62});M.ln(8,22,17,22,gwSaum(a)[4])},
  s(M,a){M.v([[8,14],[12,11.8],[18,13],[18.6,19],[13,20.6],[8,18.4]],smR(a.c),{rand:1,h:.62});M.s([[8.4,18.6,.6],[13,20.4,.6],[18,18.8,.5]],gwSaum(a),{rand:1})},
  v(A,a,r){A(1,11,14,3,a.c,1);A(1,14,14,1,a.st?'#f0b840':a.trim);if(!r){for(const y of[13,15,17])A(7,y,1,1,'#ffd870');A(3,17,3,2,a.sash,1);A(10,17,3,2,a.sash,1)}},q(A,a){A(5,10,6,3,a.c,1);A(5,13,6,1,a.st?'#f0b840':a.trim);A(6,17,3,2,a.sash,1)},
  p(M,a){smSeiten((X,h)=>{M.v([[X(8),62],[X(12),48],[X(26),46],[X(33),58],[X(28),64]],smR(a.c),{rand:1,h:h+.04});M.s([[X(9),61,.9],[X(20),62.5,1],[X(32),58,.8]],gwSaum(a),{rand:1})});for(const y of[53,59])M.k(32,y,1.8,1.8,smR('#e0b040','#5a3010','#fff4c0'),{rand:1,h:.68})}},
 // Nachttracht: Kapuze im Nacken, überkreuzte Riemen
 nacht:{b(M,a){M.s([[8.6,15,.7],[13,19,.7],[17,23.4,.7]],smR(a.sash),{rand:1});M.s([[16.6,15,.7],[13,19,.7],[8.6,23.4,.7]],smR(a.sash),{rand:1});M.k(12.8,19,1.2,1.2,a.st?smGold:smR(a.glow),{rand:1,h:.66});M.ln(8,26,17,26,gwSaum(a)[3])},
  s(M,a){M.s([[9,14,2],[13,12.6,2.4],[17.4,14,1.8]],smR(a.c),{rand:1,h:.56});M.k(13,16.2,3.6,2.2,smR(a.sash),{rand:1,h:.6});M.s([[9.6,18.2,.5],[16.6,18,.5]],gwSaum(a),{rand:1})},
  v(A,a,r){A(3,10,10,2,a.c,1);for(const[x,y]of r?[[4,13],[6,15],[8,17]]:[[4,13],[6,14],[8,15],[10,16],[10,13],[8,14],[6,15],[4,16]])A(x,y,2,1,a.sash);if(!r)A(7,14,2,2,a.st?'#f0b840':a.glow)},q(A,a){A(5,10,6,2,a.c,1);A(6,13,2,1,a.sash);A(8,15,2,1,a.st?'#f0b840':a.glow)},
  p(M,a){smSeiten((X,h)=>{M.s([[X(8),58,4],[X(18),52,5.4],[X(28),54,4]],smR(a.c),{rand:1,h:h-.04});M.s([[X(12),62,1],[X(30),58,.9]],gwSaum(a),{rand:1})});M.s([[22,50,1.2],[32,58,1.2],[42,63,1.2]],smR(a.sash),{rand:1});smBrosche(M,a.glow,a.st?smGold:smR('#5a6076'))}}
};
for(const n in GW_ZIER){const z=GW_ZIER[n],k='gw'+n,e=ERUEST[k]={};for(const t of['b','s'])e[t]=(A,a)=>z[t](smAuf(A),a);e.p=(D,a)=>z.p(smAufP(D),a);e.v=z.v;e.q=z.q}
SM_NOX.gwpirsch=(M,y,ar)=>{for(const[x,c]of[[10,'#c8b890'],[13.4,'#6a5030'],[17,'#c8b890']])M.s([[x,16+y,1],[x+1.6,10.6+y,.6]],smR(c),{rand:1,h:.66});M.ln(9,18+y,18,18+y,gwSaum(ar)[4])};
SM_NOX.gwreise=(M,y,ar)=>{for(const x of[10,15.4]){M.v([[x-2,14+y],[x+2.4,14+y],[x+2.4,19+y],[x-2,19+y]],smR(ar.sash),{rand:1,h:.62});M.p(Math.round(x),16+y,'#ffd870')}M.ln(8,14+y,18,14+y,gwSaum(ar)[4])};
SM_NOX.gwnacht=(M,y,ar)=>{M.s([[9,14.4+y,1.6],[13.6,13.4+y,1.9],[18,14.4+y,1.4]],smR(ar.c),{rand:1,h:.6});M.ln(9,18+y,18,18+y,gwSaum(ar)[3]);M.p(13,14+y,ar.st?'#f0b840':ar.glow,2,1)};

/* ---------- Vorteile und Meisterstücke ---------- */
const GW_ALLE=['kael','lyra','brann','sigrun','ivette','morla','cassian','wolf','serana','tarek'];
Object.assign(EQ,{
  reinhildspfeife:{n:'Reinhilds Pfeife',s:'r',who:GW_ALLE,atk:4,spd:5,gfx:'die Gruppe handelt in der ersten Runde zuerst'},
  geschespeitsche:{n:'Gesches Peitsche',s:'r',who:GW_ALLE,atk:5,spd:3,fx:'gold'},
  bertoldsdietrich:{n:'Bertolds Dietrich',s:'r',who:GW_ALLE,atk:3,spd:6,gfx:'öfter kritische Treffer'}});
for(const k of['reinhildspfeife','geschespeitsche','bertoldsdietrich'])RZ_NO.add(k);
Object.assign(I18N_D,{'Reinhilds Pfeife':'Reinhild’s Whistle','Gesches Peitsche':'Gesche’s Whip','Bertolds Dietrich':'Bertold’s Lockpick','die Gruppe handelt in der ersten Runde zuerst':'the party acts first in the first round','öfter kritische Treffer':'more frequent critical hits'});
const gwTraegt=(m,k)=>!!(m&&m.eq&&m.eq.r===k);
const gwPfeife=()=>!!B&&!B.wa&&B.pa.some(m=>m.hp>0&&gwTraegt(m,'reinhildspfeife'));// Reihenfolge der Runde in kampf.js
const gwBeute=()=>geRang('faehrte')>=4?.75:.55;// matDrop in story.js
const gwRabatt=()=>geRang('handel')>=3?.9:1;// auPreis in aufstand.js
// Altgeselle der Stillen Hand: An deutlich schwächeren Gegnern kommt die Gruppe unbemerkt vorbei (onStep in welt.js)
const gwLeise=E=>geRang('hand')>=4&&!S.flags.gs_laut&&E.length>0&&E.reduce((a,k)=>a+enLv(k),0)/E.length<=avgLv()-3;
{const alt=gKampfStart;gKampfStart=async function(){if(geRang('faehrte')>=3)for(const e of B.en)if(e.d.real&&!e.d.boss){const b=bes(e.id);if(e.d.wk)b.wk=1;if(e.d.rs)b.rs=1}return alt()}}
{const alt=enemyTurn;enemyTurn=async function(e){if(B)B.gWer=e;try{return await alt(e)}finally{if(B)B.gWer=null}}}
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(B&&!isEnemy&&t&&dmg>0&&!o.poison){
    if(!o.treu&&gtAn(t,'hand')&&Math.random()<1/7){rsRuf(t,'Ausgewichen','#a8c0f0');return alt(t,0,isEnemy,o)}
    if(gtAn(t,'faehrte')&&B.gWer&&B.gWer.d.real)dmg=Math.max(1,Math.round(dmg*.75))}
  return alt(t,dmg,isEnemy,o)}}
I18N_D.Ausgewichen??='Dodged';
{const alt=phys;phys=function(u,t,m){GW_KRIT=u&&!u.d&&gwTraegt(u,'bertoldsdietrich')?.15:0;try{return alt(u,t,m)}finally{GW_KRIT=0}}}
{const alt=doCmd;doCmd=async function(u,c){
  const t=c.type==='it'&&c.k==='trank'&&c.t&&c.t.hp>0&&S.items.trank>0&&gtAn(c.t,'handel')?c.t:null,r=await alt(u,c);
  if(t&&B&&t.hp>0){const v=Math.min(30,stats(t).mhp-t.hp);if(v>0){t.hp+=v;const[x,y]=pC(t);fxHeal(x,y,'#ffd870');healFx(t,v);await sleep(300)}}
  return r}}
// Altgeselle der Handelsgilde: Mitfahrt auch zu den Haltestellen unterwegs
const gwFahrt=()=>geRang('handel')>=4;
TRAVEL.push(['feld',14,8,gwFahrt],['wacht',9,12,gwFahrt],['pass',24,17,gwFahrt],['moor',24,10,gwFahrt]);

/* ---------- Schleichen ----------
   Eine Schleichkarte ist ein vorhandenes Gebiet bei Nacht (gs_<Karte>) oder ein eigener Raum. Wachen gehen feste Wege, ihr Blickfeld liegt als heller Teppich am Boden.
   SLM[id]={map, start:[x,y,Blick], raus:[x,y], w:[[Aussehen, Name, [[x,y],…], {rund, sicht, v}]], ding:{id:{x,y,prop,talk}}, kampf:[…] oder null, ruf:Text, fertig()}
   knarr: [[x,y],…] lose Dielen, die Lärm machen; schritt(): nach jedem Schritt
   S.sl={id, ret:{map,x,y,dir}, d:{gefunden}, aus:{Wache ausgeschaltet}, n:Mal gesehen}. Bleibt im Spielstand, die Wachen beginnen nach dem Laden wieder am Anfang ihres Wegs. */
const SLM={};let SL=null;
const slNacht=(k,von,name)=>{MAPS['gs_'+k]={name,bg:MAPS[von].bg,rows:MAPS[von].rows,exits:[]};OUTDOOR.add('gs_'+k);IMMER_NACHT.add('gs_'+k);slKarte('gs_'+k,von)};
function slKarte(k,von){KG_KARTE[k]=von;WMN[k]??=MAPS[k].name}
const slAn=()=>!!(S&&S.sl&&SLM[S.sl.id]&&SLM[S.sl.id].map===S.map);
const slDa=id=>!!(S.sl&&S.sl.d[id]);
{const alt=nightA;nightA=function(){return S&&S.map&&S.map.startsWith('gs_')?.42:alt()}}
function slBauen(){
  const c=SLM[S.sl.id];SL={id:S.sl.id,S,t:0,w:c.w.map(([look,n,weg,o={}],i)=>{const e={i,look,n,weg,o,k:0,r:1,x:weg[0][0],y:weg[0][1],px:0,py:0,dx:0,dy:1,ruhe:300+i*250,horch:0};slBlick(e);return e})}}
function slBlick(e){const z=e.weg[slNext(e)];if(!z)return;const dx=Math.sign(z[0]-e.x),dy=Math.sign(z[1]-e.y);if(dx||dy){e.dx=dx;e.dy=dx?0:dy}}
const slNext=e=>{const n=e.weg.length;if(n<2)return 0;if(e.o.rund)return(e.k+1)%n;return e.k+e.r<0||e.k+e.r>=n?e.k-e.r:e.k+e.r};
const slZu=(x,y)=>{const m=MAPS[S.map];return x<0||y<0||y>=m.rows.length||x>=m.rows[0].length||SOLID.has(tileAt(m,x,y))};
// Felder, die eine Wache sieht: geradeaus und ab dem zweiten Feld auch daneben. Wände halten den Blick auf.
function slSicht(e){
  const F=[[e.x,e.y]],n=(e.o.sicht||3)+(S.sl&&S.sl.n>2?-1:0);
  for(let d=1;d<=n;d++){const x=e.x+e.dx*d,y=e.y+e.dy*d;if(slZu(x,y))break;F.push([x,y]);
    if(d>1)for(const s of[-1,1]){const a=x+(e.dx?0:s),b=y+(e.dx?s:0);if(!slZu(a,b))F.push([a,b])}}
  return F}
function slTick(dt){
  if(!slAn()){SL=null;return}
  if(!SL||SL.id!==S.sl.id||SL.S!==S)slBauen();
  if(mode!=='walk'||busy||stack.length||fade>.3)return;
  for(const e of SL.w){
    if(S.sl.aus[e.i])continue;slGeh(e,dt);
    const kx=P.moving?P.tx:S.x,ky=P.moving?P.ty:S.y;
    if(slSicht(e).some(([x,y])=>x===kx&&y===ky)){run(()=>slErwischt(e));return}}
}
function slGeh(e,dt){
    if(e.horch>0){e.horch-=dt;if(e.horch<=0)slBlick(e)}
    else if(e.ruhe>0){e.ruhe-=dt;if(e.ruhe<=0)slBlick(e)}
    else{
      const v=16/((e.o.v||430)*(S.sl.n>2?1.3:1))*dt;e.px+=e.dx*v;e.py+=e.dy*v;
      if(Math.abs(e.px)>=16||Math.abs(e.py)>=16){e.x+=e.dx;e.y+=e.dy;e.px=e.py=0;const z=e.weg[slNext(e)];
        if(e.x===z[0]&&e.y===z[1]){const n=slNext(e);if(!e.o.rund&&n===e.k-e.r)e.r*=-1;e.k=n;e.ruhe=e.o.rund?350:900}}}
}
// Aufruf in jedem Bild aus uwTick (unterwegs.js); wahr heißt: Hier wird geschlichen, sonst tut sich nichts
function slUhr(dt){if(S&&S.sl&&slAn()){slTick(dt);return true}if(SL)SL=null;return false}
{const alt=onStep;onStep=async function(){if(!slAn())return alt();const c=SLM[S.sl.id];if(c.knarr&&c.knarr.some(([x,y])=>x===S.x&&y===S.y))slLaut(6);if(c.schritt)c.schritt()}}
// Geräusch: Wachen in der Nähe drehen sich zu Kael um (die Wiege quietscht, Dielen knarren)
function slLaut(r=5){if(!SL)return;sfx('no');for(const e of SL.w){const dx=S.x-e.x,dy=S.y-e.y;if(S.sl.aus[e.i]||Math.abs(dx)+Math.abs(dy)>r)continue;if(Math.abs(dx)>Math.abs(dy)){e.dx=Math.sign(dx);e.dy=0}else{e.dx=0;e.dy=Math.sign(dy)||1}e.horch=1100}}
async function slErwischt(e){
  const c=SLM[S.sl.id];P.moving=false;P.px=S.x*T;P.py=S.y*T;sfx('no');shake(3,200);S.sl.n=(S.sl.n||0)+1;
  await say(e.n,pick(c.ruf));
  const r=c.kampf?await ask('Kael wurde gesehen.',['Kämpfen','Zurück zum Anfang']):1;
  if(r===0){if(await battle(c.kampf,{intro:'Die Wache schlägt Alarm!'})==='win'){S.sl.aus[e.i]=1;return save()}}
  await fadeTo(1,200);const[x,y,d]=c.start;placePlayer(x,y);S.dir=d||0;SL=null;await fadeTo(0,200);
  if(!c.kampf)toast('Zurück zum Anfang');save()}
async function slStart(id){
  const c=SLM[id];S.sl={id,ret:{map:S.map,x:S.x,y:S.y,dir:S.dir},d:{},aus:{},n:0};SL=null;
  await fadeTo(1,350);S.map=c.map;const[x,y,d]=c.start;placePlayer(x,y);S.dir=d||0;S.steps=0;await fadeTo(0,350);toast(MAPS[c.map].name);
  if(!S.flags.slHilfe){S.flags.slHilfe=1;await info('<h3>Schleichen</h3><p>Der helle Teppich am Boden zeigt, wohin eine Wache sieht. Wände und Regale halten den Blick auf.</p><p>Lose Dielen knarren. Dann drehen sich Wachen in der Nähe um.</p><p>Wirst du gesehen, musst du kämpfen oder von vorn anfangen. Was du schon eingesteckt hast, behältst du.</p>')}
  save()}
async function slEnde(ok){
  const c=SLM[S.sl.id],r=S.sl.ret;if(ok&&c.vor&&await c.vor()===false)return;
  await fadeTo(1,350);S.sl=null;SL=null;S.map=r.map;placePlayer(r.x,r.y);S.dir=r.dir;await fadeTo(0,350);toast(MAPS[r.map].name);if(ok)await c.fertig();save()}
async function slRaus(){
  const c=SLM[S.sl.id];if(Object.keys(c.ding).every(k=>c.ding[k].nur||slDa(k)))return slEnde(1);
  if(await ask('Hier geht es hinaus. Es fehlt noch etwas.',['Weitersuchen','Abbrechen'])===1)await slEnde(0)}
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!slAn())return a;const c=SLM[S.sl.id];
  for(const k in c.ding){const d=c.ding[k];if(d.nur||!slDa(k))a.push({id:k,x:d.x,y:d.y,prop:d.prop,look:d.look,talk:async()=>{const r=await d.talk();if(!d.nur&&r!==false){S.sl.d[k]=1;sfx('ok');save()}}})}
  a.push({id:'slraus',x:c.raus[0],y:c.raus[1],prop:'slpfeil',talk:slRaus});return a}}
{const alt=auftrittListe;auftrittListe=function(es){const l=alt(es);
  if(slAn()&&SL)for(const e of SL.w)if(!S.sl.aus[e.i])l.push({id:'sl'+e.i,x:e.x,y:e.y,wx:e.px,wy:e.py,look:e.look,geh:{x:e.dx,y:e.dy,steh:e.ruhe>0||e.horch>0}});return l}}
{const alt=landZeichnen;landZeichnen=function(ox,oy){const r=alt(ox,oy);
  if(slAn())for(const[x,y]of SLM[S.sl.id].knarr||[]){const X=x*T-ox,Y=y*T-oy;g.fillStyle='#1a1020';g.fillRect(X+1,Y+1,14,14);for(let i=0;i<3;i++){g.fillStyle=['#b07c46','#9a6a3a','#b8864e'][i];g.fillRect(X+2,Y+2+i*4,12,3);g.fillStyle='#e0b478';g.fillRect(X+2,Y+2+i*4,12,1)}g.fillStyle='#1a1020';for(const[a,b]of[[7,2],[6,3],[7,4],[6,5],[7,6],[8,7],[7,8],[6,9],[7,10],[8,11],[7,12]])g.fillRect(X+a,Y+b,1,1);for(const a of[3,12])for(const b of[3,7,11])g.fillRect(X+a,Y+b,1,1)}
  if(slAn()&&SL&&mode==='walk'){const p=.5+.5*Math.sin(now/300);
    for(const e of SL.w){if(S.sl.aus[e.i])continue;const F=slSicht(e),K=new Set(F.map(f=>f.join()));
      for(const[x,y]of F){const X=Math.round(x*T-ox+e.px),Y=Math.round(y*T-oy+e.py);g.fillStyle=e.horch>0?'rgba(255,90,60,.5)':`rgba(255,220,100,${.4+.08*p})`;g.fillRect(X,Y,16,16);
        g.fillStyle=e.horch>0?'rgba(255,190,170,.9)':'rgba(255,248,200,.95)';if(!K.has(x+','+(y-1)))g.fillRect(X,Y,16,1);if(!K.has(x+','+(y+1)))g.fillRect(X,Y+15,16,1);if(!K.has((x-1)+','+y))g.fillRect(X,Y,1,16);if(!K.has((x+1)+','+y))g.fillRect(X+15,Y,1,16)}}}
  return r}}
// Ziel beim Schleichen: das nächste fehlende Ding, danach der Ausgang
{const alt=zielTgts;zielTgts=function(){
  if(!slAn())return alt();const c=SLM[S.sl.id],k=Object.keys(c.ding).find(k=>!c.ding[k].nur&&!slDa(k));
  return[{map:S.map,id:k||'slraus',t:k?c.ziel:'Zurück zum Ausgang',neben:1,art:'neben'}]}}
{const alt=travelMenu;travelMenu=async function(){if(slAn()){await info('<h3>Reisen</h3><p>Nicht jetzt. Erst muss Kael hier ungesehen hinaus.</p>');return false}return alt()}}
// Dinge zum Schleichen
Object.assign(ORT_BILD,{
 slpfeil(R,x,y){const h=Math.round(Math.sin(now/250)*2);hsSchein(x+8,y+8,12,'#8ad0ff',.18);R(x+3,y+12,10,2,'rgba(20,16,40,.4)');for(const[a,b,w]of[[7,0,2],[7,2,2],[7,4,2],[4,6,8],[5,8,6],[7,10,2]])R(x+a,y+b+h-4,w,2,'#bfe8ff')},
 gsluke(R,x,y,e){R(x-1,y+1,18,14,'#1a1020');R(x,y+2,16,12,'#4a4452');R(x+1,y+3,14,10,e.an?'#120c1a':'#6a4a30');if(!e.an)for(const a of[4,8,12])R(x+a,y+3,1,10,'#4a3020');else for(let i=0;i<3;i++)R(x+3,y+5+i*3,10,1,'#5a4a40');R(x+11,y+7,2,2,'#c8a050')}});
Object.assign(I18N_D,{'Schleichen':'Sneaking','Lose Dielen knarren. Dann drehen sich Wachen in der Nähe um.':'Loose floorboards creak. Guards nearby will turn around.','Der helle Teppich am Boden zeigt, wohin eine Wache sieht. Wände und Regale halten den Blick auf.':'The bright patch on the ground shows where a guard is looking. Walls and shelves block their view.',
 'Wirst du gesehen, musst du kämpfen oder von vorn anfangen. Was du schon eingesteckt hast, behältst du.':'If you are seen, you must fight or start over. Whatever you have already picked up, you keep.',
 'Kael wurde gesehen.':'Kael has been spotted.','Kämpfen':'Fight','Zurück zum Anfang':'Back to the start','Die Wache schlägt Alarm!':'The guard raises the alarm!','Hier geht es hinaus. Es fehlt noch etwas.':'This is the way out. Something is still missing.','Weitersuchen':'Keep looking','Abbrechen':'Give up','Zurück zum Ausgang':'Back to the exit','Nicht jetzt. Erst muss Kael hier ungesehen hinaus.':'Not now. First Kael has to get out of here unseen.'});
