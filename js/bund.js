// Sunseal · Beitritt zu den Fraktionen: Titel, eigene Fähigkeiten, Rüstung und Waffen für Kael und Nox
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach orte.js, vor start.js).
/* S.flags.bund:
     nicht gesetzt   Kael gehört zum Sonnenorden (so beginnt das Spiel, ohne Beitritt)
     'orden'         alte Spielstände mit Treueschwur, zählt wie oben (nur der Ruf wiegt mehr)
     'kreis'         Alter Kreis: Hainwächter / Hainwächterin
     'daemmerung'    Letzte Dämmerung: Mondritter / Mondritterin
     ''              ausgetreten, neutral
   Beim Alten Kreis und bei der Letzten Dämmerung verliert Kael die Lichttechniken und das Sonnenurteil.
   Dafür gibt es eine eigene Lernliste (BUND_LERN) und eine eigene Ultimate (BUND_LB). Nach dem Austritt kommt das Licht zurück.
   Die Wolfsgestalt bleibt überall gleich. */

/* ---------- Titel ---------- */
const BUND_T={orden:['Sonnenritter','Sonnenritterin'],kreis:['Hainwächter','Hainwächterin'],daemmerung:['Mondritter','Mondritterin']};
const imOrden=st=>{const b=st.flags&&st.flags.bund;return b==='orden'||b==null&&!!st.seal&&!st.flags.route};
const bundVon=st=>imOrden(st)?'orden':(st.flags&&st.flags.bund)||'';
const titelVon=st=>{const b=bundVon(st);return b?BUND_T[b][st.fem?1:0]:''};
function bundZeile(st){const b=bundVon(st);return b?`${tr(titelVon(st))} · ${tr(BUND_N[b])}`:tr('Neutral')}

/* ---------- Ausrüstung: wächst mit den Kapiteln mit ---------- */
const jeKap=(k2,k3,k4)=>{const c=typeof S!=='undefined'&&S?S.chap:2;return c>=4?k4:c===3?k3:k2};
Object.assign(EQ,{
  mondsichelklinge:{n:'Mondsichelklinge',s:'w',who:['kael'],get atk(){return jeKap(12,16,21)},get mag(){return jeKap(3,5,7)},spd:1,v:{t:'klinge',L:16,th:3,cv:3,c:'#8a90c8',edge:'#f0f2ff',g:'#c8ccf0',mond:'#c8ccf0',gem:'#b070ff',rune:'#d8c0ff',grip:'#2a1a40',fx:'#c8b8ff'}},
  mondharnisch:{n:'Mondharnisch',s:'a',who:['kael'],get def(){return jeKap(9,12,16)},get mag(){return jeKap(2,3,5)},spd:1,v:{t:'platte',c:'#3a3658',trim:'#c8ccf0',mond:'#e8ecff',cape:'#3a1f63',scarf:'#8a5ad0'}},
  dornenklinge:{n:'Dornenklinge',s:'w',who:['kael'],get atk(){return jeKap(11,15,19)},get mag(){return jeKap(3,4,6)},get def(){return jeKap(2,3,4)},v:{t:'klinge',L:15,th:3,wave:1,c:'#8a6238',edge:'#c89a5a',g:'#5a3a20',gs:'wide',gem:'#8ad06a',dorn:'#a8e07a',grip:'#3a2614',fx:'#a8e07a'}},
  rindenpanzer:{n:'Rindenpanzer',s:'a',who:['kael'],get def(){return jeKap(11,15,19)},get mag(){return jeKap(1,2,3)},v:{t:'schuppe',c:'#7a5632',blatt:1,cape:'#2f5a2c',scarf:'#6aa04a'}},
  mondkrallen:{n:'Mondkrallen',s:'w',who:['wolf'],get atk(){return jeKap(11,15,20)},get mag(){return jeKap(2,3,4)},spd:2,v:{t:'kralle',c:'#c8ccf0',fx:'#c8b8ff'}},
  nachtharnisch:{n:'Nachtharnisch',s:'a',who:['wolf'],get def(){return jeKap(8,11,14)},spd:2,v:{t:'wolf',c:'#4a4478',trim:'#d8dcff',tab:'#5a2f96',mond:1}},
  dornenkrallen:{n:'Dornenkrallen',s:'w',who:['wolf'],get atk(){return jeKap(10,14,18)},get def(){return jeKap(1,2,3)},spd:1,v:{t:'kralle',c:'#a8804a',fx:'#a8e07a'}},
  wurzelharnisch:{n:'Wurzelharnisch',s:'a',who:['wolf'],get def(){return jeKap(10,13,17)},v:{t:'wolf',c:'#7a5632',trim:'#8ad06a',tab:'#2f5a2c',blatt:1}},
  mondhelm:{n:'Mondhelm',s:'h',who:['kael'],get def(){return jeKap(4,6,8)},get mag(){return jeKap(2,3,4)},v:{t:'helm',c:'#3a3658',wings:'#c8ccf0',mond:1}},
  geweihhelm:{n:'Geweihhelm',s:'h',who:['kael'],get def(){return jeKap(5,7,9)},get mag(){return jeKap(1,2,3)},v:{t:'helm',c:'#7a5632',wings:'#6aa04a',geweih:'#dcc8a0'}},
  mondstirn:{n:'Mondstirnplatte',s:'h',who:['wolf'],get def(){return jeKap(3,5,7)},spd:1,v:{t:'stirn',c:'#5a5488',mond:'#d8dcff'}},
  geweihstirn:{n:'Geweihstirnplatte',s:'h',who:['wolf'],get def(){return jeKap(4,6,8)},v:{t:'stirn',c:'#7a5632',geweih:'#dcc8a0'}}
});
const BUND_EQ={kreis:{kael:['dornenklinge','rindenpanzer','geweihhelm'],wolf:['dornenkrallen','wurzelharnisch','geweihstirn']},daemmerung:{kael:['mondsichelklinge','mondharnisch','mondhelm'],wolf:['mondkrallen','nachtharnisch','mondstirn']}};
for(const b in BUND_EQ)for(const id in BUND_EQ[b])for(const k of BUND_EQ[b][id])RZ_NO.add(k);
const hatStueck=k=>S.gear[k]>0||S.party.some(m=>m.eq&&Object.values(m.eq).includes(k));
const bundEqOffen=()=>{const b=bund(),L=BUND_EQ[b];return L?Object.keys(L).find(id=>has(id)&&!S.flags['ausr_'+b+'_'+id]):null};
async function bundAusruestung(){
  let id;
  while(id=bundEqOffen()){
    const b=bund(),m=S.party.find(x=>x.id===id);S.flags['ausr_'+b+'_'+id]=1;
    const neu=BUND_EQ[b][id].filter(k=>!hatStueck(k));if(!neu.length)continue;
    for(const k of neu)S.gear[k]=1;
    sfx('lvl');
    await Nar(id==='wolf'?(b==='kreis'?'Auch für Nox ist etwas dabei: Dornenkrallen, ein Harnisch aus geflochtenen Wurzeln und eine Stirnplatte mit kleinem Geweih.':'Auch für Nox ist etwas dabei: silberne Mondkrallen, ein Harnisch, dunkel wie die Nacht, und eine Stirnplatte mit Sichelmond.')
      :(b==='kreis'?'Der Kreis übergibt Kael die {Dornenklinge|Dornensense}, den Rindenpanzer und den Geweihhelm.':'Die Dämmerung übergibt Kael die {Mondsichelklinge|Mondsichelsense}, den Mondharnisch und den Mondhelm.'));
    const r=await ask(id==='wolf'?'Nox die neue Ausrüstung anlegen?':'Die neue Ausrüstung gleich anlegen?',['Anlegen','Später']);
    if(r===0)for(const k of neu)equip(m,EQ[k].s,k);
    save();
  }
}

/* ---------- Beitritt ---------- */
const BUND_FRAGE={kreis:'Mutter Hedda bietet Kael an, {Hainwächter|Hainwächterin} des Alten Kreises zu werden. Dafür verlässt Kael jede andere Seite.',
  daemmerung:'Die Letzte Dämmerung bietet Kael an, {Mondritter|Mondritterin} zu werden. Dafür verlässt Kael jede andere Seite.'};
const BUND_TXT={
  kreis:['Neue Techniken: Rankenhieb, Heilende Blüte, Dornenfessel, Rindenschild, Wurzelheilung und mehr. Neue Ultimate: Weltenbaum.','Kael ist jetzt {Hainwächter|Hainwächterin} des Alten Kreises.',
    'Das Licht in Kaels Händen wird still. An seiner Stelle antworten Wurzeln, Dornen und Blüten.'],
  daemmerung:['Neue Techniken: Schattenhieb, Mondtau, Mondsichel, Nachtmantel, Schwarzer Mond und mehr. Neue Ultimate: Ewige Nacht.','Kael ist jetzt {Mondritter|Mondritterin} der Letzten Dämmerung.',
    'Das Licht in Kaels Händen erlischt. Was bleibt, ist der Mond.']};
const LICHT_ZURUECK='In Kaels Händen wird es wieder hell. Die Techniken des Lichts sind zurück.';
// Das Licht weicht den Techniken der Fraktion
async function bundKunst(b){S.flags['kunst_'+b]=1;await Nar(BUND_TXT[b][2]);await Nar(BUND_TXT[b][0])}
const RUECK_RUF=-2;// schlechter darf der Ruf beim Orden für eine Rückkehr nicht sein
async function bundWahl(fac,wer){
  if(fac==='orden')return ordenWahl();
  const b=bund(),rk=BUND_RUF[fac];
  if(b===fac){
    await bundAusruestung();
    await say(wer,fac==='kreis'?'{Hainwächter|Hainwächterin}. Die Wurzeln wissen, dass du da bist.':'{Mondritter|Mondritterin}. Die Nacht kennt deinen Schritt.');
    if(await ask(fac==='kreis'?'Kael gehört zum Alten Kreis.':'Kael gehört zur Letzten Dämmerung.',['Dabei bleiben','Den Bund lösen'])!==1)return;
    S.flags.bund='';addRuf(rk,-1);await Nar('Kael legt den Titel ab. Die Techniken des Bundes sind verloren, die Ausrüstung darf {er|sie} behalten.');await Nar(LICHT_ZURUECK);
    await bundFolgen();return}
  if(ruf(rk)<BUND_MIN)return;
  if(await ask(BUND_FRAGE[fac],['Anschließen','Nicht jetzt'])!==0)return;
  const warOrden=imOrden(S);
  if(fac==='daemmerung'){
    await say(wer,'Dann brich das hier. Ein Ordenssiegel, gesegnet in Aurenhall. Zerbrich es, und du gehörst der Nacht.');
    await Nar('Das fremde Siegel zerspringt in Kaels Hand. Die Splitter sind kalt.');
    await say(wer,'Knie nicht. Bei uns kniet keiner. Heb den Kopf, bis du den Mond siehst.');
    await say(wer,'Von heute an bist du {Mondritter|Mondritterin}. Du kämpfst für die, um die keiner weint.')}
  else{
    await say(wer,'Dann trag das hier. Wurzelgarn. Es macht dich nicht unsichtbar. Aber es erinnert dich.');
    await Nar('Hedda drückt Kaels Hand in die feuchte Erde. Etwas darunter drückt zurück.');
    await say(wer,'Von heute an bist du {Hainwächter|Hainwächterin}. Du hütest, was wächst. Und die, die sich darin verstecken.')}
  if(warOrden)addRuf('ruf_orden',fac==='daemmerung'?-2:-1);
  else if(b)addRuf(BUND_RUF[b],-1);
  S.flags.bund=fac;addRuf(rk,1);sfx('lvl');
  await Nar(BUND_TXT[fac][1]);await bundKunst(fac);
  S.flags['titel_'+fac]=1;
  await bundAusruestung();
  if(has('serana'))await seranaBund(fac);
  if(!S.flags.h_bund2){S.flags.h_bund2=1;await info(`<h3>${gT('Fraktionen')}</h3><p>${gT('Kael beginnt im Sonnenorden. Beim Alten Kreis und bei der Letzten Dämmerung gibt es einen eigenen Titel, eigene Techniken, eine eigene Ultimate und Ausrüstung für Kael und Nox.')}</p><p>${gT('Sie ersetzen die Techniken des Lichts, solange Kael dazugehört. Die Ausrüstung wird mit jedem Kapitel stärker.')}</p><p>${gT('Nicht jeder Gefährte geht jeden Weg mit. Bei Bruder Benedikt kann Kael zum Orden zurückkehren.')}</p>`)}
  await bundFolgen();
  if(has('wolf')){await say('Nox','*setzt sich dicht neben Kael und legt den Kopf an {sein|ihr} Knie*');await Nar('Nox ist es gleich, welches Zeichen Kael trägt. Er bleibt.')}
  save();
}
// Beim Orden gibt es keinen Beitritt, nur Austritt und Rückkehr
async function ordenWahl(){
  const f=S.flags,b=bund();
  if(imOrden(S)){
    if(S.chap<3||FQ_REIHE.orden.some(id=>fq(id)===1||fq(id)===2))return;// mit offenem Auftrag nicht fragen
    if(await ask('Kael trägt die Sonne des Ordens.',['Weiter dienen','Den Orden verlassen'])!==1)return;
    f.bund='';addRuf('ruf_orden',-1);
    await say('Bruder Benedikt','Ihr legt den Eid ab? Einfach so? ...Dann geht. Das Siegel bleibt an Euch, Kael. Das könnt Ihr nicht ablegen wie einen Mantel.');
    await Nar('Kael gehört zu keiner Seite mehr.');await bundFolgen();return}
  if(ruf('ruf_orden')<RUECK_RUF){await say('Bruder Benedikt','Zurück zum Orden? Nach allem, was man über Euch hört? Nein, Kael. Nicht so.');return}
  if(await ask('Bruder Benedikt hält Kael die Tür zum Orden offen.',['Zum Orden zurückkehren','Nicht jetzt'])!==0)return;
  await say('Bruder Benedikt','Das Licht vergibt, Kael. Der Orden merkt es sich nur.');
  delete f.bund;if(b)addRuf(BUND_RUF[b],-1);addRuf('ruf_orden',1);sfx('lvl');
  await Nar(b?'Kael ist wieder {Sonnenritter|Sonnenritterin}. Die Techniken des alten Bundes sind verloren, die Ausrüstung darf {er|sie} behalten.':'Kael ist wieder {Sonnenritter|Sonnenritterin}.');if(b)await Nar(LICHT_ZURUECK);
  await bundFolgen();
}
// Alte Spielstände, die schon beigetreten sind, und Nox, falls er erst später dazukommt
{const alt=onStep;onStep=async function(){
  const b=bund();
  if(BUND_TXT[b]&&!S.tt&&!S.rb&&mode==='walk'&&!busyKampf()&&(!S.flags['titel_'+b]||!S.flags['kunst_'+b]||bundEqOffen())){
    if(!S.flags['titel_'+b]){S.flags['titel_'+b]=1;await Nar(BUND_TXT[b][1])}
    if(!S.flags['kunst_'+b])await bundKunst(b);
    await bundAusruestung();save()}
  return alt();
}}
function busyKampf(){return !!B}

/* ---------- Techniken ---------- */
Object.assign(SK,{
  mondsichel:{n:'Mondsichel',mp:7,t:'en',d:'Zwei Hiebe im Mondlicht. Kael heilt sich um einen Teil des Schadens.'},
  nachtmantel:{n:'Nachtmantel',mp:9,t:'party',d:'Hüllt die Gruppe in Dunkelheit. 3 Runden lang gehen viele Angriffe daneben.'},
  schwarzmond:{n:'Schwarzer Mond',mp:16,t:'all',d:'Der Mond verfinstert sich. Trifft alle und senkt ihren Angriff. Nachts stärker.'},
  dornenfessel:{n:'Dornenfessel',mp:7,t:'en',d:'Dornen halten den Gegner 2 Runden fest, aber nur einmal je Kampf. Danach und bei Bossen schwächen sie nur.'},
  rindenschild:{n:'Rindenschild',mp:7,t:'ally',d:'Rinde fängt 3 Runden lang Schaden ab, bis sie bricht.'},
  wurzelheilung:{n:'Wurzelheilung',mp:14,t:'party',d:'Heilt die Gruppe, nimmt Gift, Schlaf und Blindheit und wirkt 2 Runden nach.'},
  schattenhieb:{n:'Schattenhieb',mp:4,t:'en',d:'Ein schwerer Hieb aus der Dunkelheit.'},
  mondtau:{n:'Mondtau',mp:5,t:'ally',d:'Kühles Mondlicht heilt ein Gruppenmitglied.'},
  schattenflut:{n:'Schattenflut',mp:10,t:'all',d:'Eine Welle aus Dunkelheit trifft alle Gegner. Kann blenden.'},
  mondspeer:{n:'Mondspeer',mp:8,t:'en',d:'Ein Speer aus Mondlicht. Kann blenden.'},
  rankenhieb:{n:'Rankenhieb',mp:4,t:'en',d:'Ein schwerer Hieb, dem Dornenranken folgen.'},
  bluetenhand:{n:'Heilende Blüte',mp:5,t:'ally',d:'Eine Blüte öffnet sich und heilt ein Gruppenmitglied.'},
  dornensturm:{n:'Dornensturm',mp:10,t:'all',d:'Blätter und Dornen fegen durch alle Gegner. Kann vergiften.'},
  wurzelspeer:{n:'Wurzelspeer',mp:8,t:'en',d:'Eine Wurzel bricht unter dem Gegner aus dem Boden. Kann vergiften.'},
  waldzorn:{n:'Zorn des Waldes',mp:18,t:'all',d:'Der Wald selbst schlägt zu. Sehr stark gegen alle Gegner.'}
});
// Ersetzt die Lernliste von Kael (LEARN.kael), solange die Fraktion gilt
const BUND_LERN={
  kreis:[['rankenhieb',1],['bluetenhand',1],['dornenfessel',1],['rindenschild',1],['wurzelheilung',1],['dornensturm',5],['wurzelspeer',8],['waldzorn',14],['analyse',2]],
  daemmerung:[['schattenhieb',1],['mondtau',1],['mondsichel',1],['nachtmantel',1],['schwarzmond',1],['schattenflut',5],['mondspeer',8],['analyse',2]]};
const BUND_LB={kreis:'weltenbaum',daemmerung:'ewigenacht'},KUNST_FARBE={kreis:'#a8e07a',daemmerung:'#a890ff'};
Object.assign(LB,{weltenbaum:{n:'Weltenbaum'},ewigenacht:{n:'Ewige Nacht'}});
// Fraktion, deren Künste dieser Held gerade beherrscht; '' heißt Licht
const kunstVon=m=>m&&m.id==='kael'&&S&&!S.tt&&BUND_LERN[bund()]?bund():'';
{const alt=lernListe;lernListe=function(m){return BUND_LERN[kunstVon(m)]||alt(m)}}
const NACHT_P=.4,NACHT_X=1.2,RINDE=.3;
// Sichel aus Licht, die über den Gegner fegt
function fxSichel(x,y,col,dir=1){eff(320,k=>{const a=(-2.2+k*3.4)*dir;g.save();g.globalAlpha=1-k*.8;g.lineCap='round';for(const[r,w,c]of[[19,5,col],[17,2,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w*(1-k*.4);g.beginPath();g.arc(x,y,r,a,a+dir*1.7,dir<0);g.stroke()}g.restore()})}
// Gemeinsame Abläufe: so stark wie Lichthieb, Heilende Hand, Urteil der Sonne und Sonnenzorn, nur ohne Element
async function bundHieb(u,c,col){const t=retarget(c.t);if(!t)return;const{d}=phys(u,t,1.7);
  await meleeP(u,t,async()=>{const[x,y]=eC(t);fxSlash(x,y,col,true);zoom(x,y,.16,460);hurt(t,d,1,{heavy:1})},{hold:300});quiet();await afterHit(t)}
async function bundHeilen(u,c,col){const t=c.t;await castP(u,col);
  if(t.hp<=0)await bmsg('Zu spät für Heilung.',600);
  else{const v=Math.min(Math.round(u.st.mag*1.9+14),stats(t).mhp-t.hp),[x,y]=pC(t);fxHeal(x,y,col);t.hp+=v;delete t.sts;healFx(t,v);await sleep(450)}
  await uncastP(u);quiet()}
async function bundWelle(u,col,mag,atk,st){await castP(u,col);await sleep(200);shake(7,420);const ts=aliveEn();
  for(const t of ts){hurt(t,Math.round(magi(u,t,mag)+u.st.atk*atk),1,{heavy:1});if(st&&t.hp>0&&Math.random()<.25)addSt(t,st,st==='gift'?1:3,1)}
  await sleep(450);await uncastP(u);quiet();for(const t of ts)await afterHit(t)}
const BUND_PSK={
  async mondsichel(u,c){const t=retarget(c.t);if(!t)return;let sum=0;
    await meleeP(u,t,async()=>{for(let i=0;i<2;i++){if(t.hp<=0)break;const[x,y]=eC(t),h0=t.hp,r=phys(u,t,1);fxSichel(x,y,'#a890ff',i?-1:1);burst(x,y,14,['#c8ccf0','#8a5ad0','#ffffff'],{vmax:110});hurt(t,r.d,1,{heavy:i===1,crit:r.c});sum+=h0-t.hp;await sleep(170)}},{hold:180});
    const v=Math.min(u.st.mhp-u.hp,Math.round(sum*.35));if(v>0){u.hp+=v;const[x,y]=pC(u);fxHeal(x,y,'#c8b8ff');healFx(u,v)}
    quiet();await afterHit(t)},
  async nachtmantel(u){await castP(u,'#6a4ab0');fxFog('#2a1a4a',1100);
    for(const m of alivePa()){const[x,y]=pC(m);fxDome(x,y,'#a890ff');setBuf(m,'nacht',3);fx(x,y-20,'Ausweichen ↑','#c8b8ff');await sleep(90)}
    sfx('heal');await sleep(400);await uncastP(u);quiet()},
  async schwarzmond(u){const ts=aliveEn(),n=isNight()?NACHT_X:1;await castP(u,'#8a5ad0');fxEclipse();await sleep(720);shake(6,420);
    for(const t of ts){const[x,y]=eC(t);fxRing(x,y,'#a890ff');burst(x,y,20,['#1a0e30','#8a5ad0','#e8ecff'],{vmax:120});hurt(t,Math.max(1,Math.round(Math.max(phys(u,t,1.35).d,magi(u,t,1.7))*n)),1,{heavy:1});if(t.hp>0){setBuf(t,'schwach',3);fx(x,y-t.s*10-8,'Angriff ↓','#d0c0ff')}await sleep(90)}
    await sleep(450);await uncastP(u);quiet();for(const t of ts)await afterHit(t)},
  async dornenfessel(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#6aa04a');const[x,y]=eC(t),[fx_,fy]=eF(t);
    fxThorns(fx_-6,fy,'#5a3a20');fxThorns(fx_+6,fy+1,'#4a8a3a');shake(3,240);await sleep(160);hurt(t,phys(u,t,1.2).d,1,{heavy:1});
    if(t.hp>0){if(t.d.boss||t.fesselN){setBuf(t,'schwach',3);fx(x,y-t.s*10-8,'Angriff ↓','#a8e07a')}else{t.fesselN=1;addSt(t,'fessel',2,1)}}
    await sleep(420);await uncastP(u);quiet();await afterHit(t)},
  async rindenschild(u,c){const t=c.t;await castP(u,'#8a6238');if(t.hp>0){const[x,y]=pC(t);fxShield(x,y,'#8a6238');burst(x,y+10,18,['#8a6238','#6aa04a','#a8e07a'],{vmax:60,vy:-30});t.rindeP=Math.round(stats(t).mhp*RINDE);setBuf(t,'rinde',3);fx(x,y-20,'Rinde '+t.rindeP,'#c89a5a');sfx('ok')}
    await sleep(420);await uncastP(u);quiet()},
  async schattenhieb(u,c){return bundHieb(u,c,'#8a5ad0')},
  async rankenhieb(u,c){return bundHieb(u,c,'#6aa04a')},
  async mondtau(u,c){return bundHeilen(u,c,'#c8b8ff')},
  async bluetenhand(u,c){return bundHeilen(u,c,'#a8e07a')},
  async schattenflut(u){return bundWelle(u,'#6a4ab0',1.2,.5,'blind')},
  async dornensturm(u){return bundWelle(u,'#6aa04a',1.2,.5,'gift')},
  async waldzorn(u){return bundWelle(u,'#4a8a3a',1.7,.4)},
  async mondspeer(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#a890ff');await fxOrb(pC(u),eC(t),'#d8ccff',300,3);shake(3,200);
    hurt(t,magi(u,t,2.2),1);if(t.hp>0&&Math.random()<.35)addSt(t,'blind',3,1);await uncastP(u);quiet();await afterHit(t)},
  async wurzelspeer(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#6aa04a');shake(4,260);
    hurt(t,magi(u,t,2.2),1,{heavy:1});if(t.hp>0&&Math.random()<.35)addSt(t,'gift',1,1);await sleep(300);await uncastP(u);quiet();await afterHit(t)},
  async wurzelheilung(u){await castP(u,'#6aa04a');
    for(const m of alivePa()){const s=stats(m),[x,y]=pC(m),v=Math.min(s.mhp-m.hp,Math.round(s.mhp*.22+u.st.mag));fxThorns(x,y+16,'#4a8a3a');fxHeal(x,y,'#a8e07a');delete m.sts;setBuf(m,'quell',2);if(v>0)m.hp+=v;healFx(m,Math.max(0,v));await sleep(90)}
    await sleep(420);await uncastP(u);quiet()}
};
{const alt=doCmd;doCmd=async function(u,c){
  if(!(c&&c.type==='sk'&&BUND_PSK[c.k]))return alt(u,c);
  const sk=SK[c.k];B.stepI=B.pa.indexOf(u);
  if(u.mp<sk.mp){await bmsg(`${u.n} hat zu wenig MP.`,700);return}
  u.mp-=sk.mp;updPanel();B.dimT=1;note(`${u.n}: ${sk.n}!`);await BUND_PSK[c.k](u,c)}}
// Nachtmantel: Angriffe gehen daneben. Rindenschild: fängt Schaden ab, bis er bricht.
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(B&&!isEnemy&&dmg>0&&!o.poison&&t.buf){
    if(t.buf.nacht&&!o.treu&&Math.random()<NACHT_P)dmg=0;
    else if(t.buf.rinde&&t.rindeP>0){const ab=Math.min(t.rindeP,dmg),[x,y]=pC(t);t.rindeP-=ab;dmg-=ab;fx(x+8,y-22,'Rinde −'+ab,'#c89a5a');burst(x,y,8,['#8a6238','#5a3a20'],{vmax:70});
      if(t.rindeP<=0){delete t.buf.rinde;if(!Object.keys(t.buf).length)delete t.buf}
      if(dmg<=0){sfx('hit');updPanel();return}}}
  return alt(t,dmg,isEnemy,o)}}
{const alt=battle;battle=async function(ids,o){try{return await alt(ids,o)}finally{if(S&&S.party)for(const m of S.party)delete m.rindeP}}}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
  'Sonnenritter':'Sun Knight','Sonnenritterin':'Sun Knight','Hainwächter':'Grove Warden','Hainwächterin':'Grove Warden','Mondritter':'Moon Knight','Mondritterin':'Moon Knight',
  'Mondsichelklinge':'Crescent Blade','Mondharnisch':'Moon Armor','Dornenklinge':'Thornblade','Rindenpanzer':'Bark Armor','Mondkrallen':'Moon Claws','Nachtharnisch':'Night Barding','Dornenkrallen':'Thorn Claws','Wurzelharnisch':'Root Barding','Mondhelm':'Moon Helm','Geweihhelm':'Antler Helm','Mondstirnplatte':'Moon Headplate','Geweihstirnplatte':'Antler Headplate',
  'Auch für Nox ist etwas dabei: Dornenkrallen, ein Harnisch aus geflochtenen Wurzeln und eine Stirnplatte mit kleinem Geweih.':'There’s something for Nox, too: thorn claws, a harness of woven roots, and a headplate with small antlers.',
  'Auch für Nox ist etwas dabei: silberne Mondkrallen, ein Harnisch, dunkel wie die Nacht, und eine Stirnplatte mit Sichelmond.':'There’s something for Nox, too: silver moon claws, a harness as dark as the night, and a headplate with a crescent moon.',
  'Der Kreis übergibt Kael die {Dornenklinge|Dornensense}, den Rindenpanzer und den Geweihhelm.':'The Circle gives Kael the {Thornblade|Thorn Scythe}, the Bark Armor and the Antler Helm.',
  'Die Dämmerung übergibt Kael die {Mondsichelklinge|Mondsichelsense}, den Mondharnisch und den Mondhelm.':'The Dusk gives Kael the {Crescent Blade|Crescent Scythe}, the Moon Armor and the Moon Helm.',
  'Nox die neue Ausrüstung anlegen?':'Put the new gear on Nox?','Die neue Ausrüstung gleich anlegen?':'Put on the new gear now?','Anlegen':'Equip',
  'Neue Techniken: Rankenhieb, Heilende Blüte, Dornenfessel, Rindenschild, Wurzelheilung und mehr. Neue Ultimate: Weltenbaum.':'New techniques: Vine Strike, Healing Bloom, Thorn Snare, Bark Shield, Root Mending and more. New ultimate: World Tree.',
  'Neue Techniken: Schattenhieb, Mondtau, Mondsichel, Nachtmantel, Schwarzer Mond und mehr. Neue Ultimate: Ewige Nacht.':'New techniques: Shadow Strike, Moondew, Crescent Cut, Night Cloak, Black Moon and more. New ultimate: Endless Night.',
  'Das Licht in Kaels Händen wird still. An seiner Stelle antworten Wurzeln, Dornen und Blüten.':'The light in Kael’s hands goes quiet. Roots, thorns and blossoms answer in its place.',
  'Das Licht in Kaels Händen erlischt. Was bleibt, ist der Mond.':'The light in Kael’s hands goes out. What remains is the moon.',
  'In Kaels Händen wird es wieder hell. Die Techniken des Lichts sind zurück.':'Kael’s hands grow bright again. The techniques of the Light have returned.',
  'Weltenbaum':'World Tree','Ewige Nacht':'Endless Night',
  'Schattenhieb':'Shadow Strike','Mondtau':'Moondew','Schattenflut':'Shadow Tide','Mondspeer':'Moon Spear','Rankenhieb':'Vine Strike','Heilende Blüte':'Healing Bloom','Dornensturm':'Thorn Storm','Wurzelspeer':'Root Spear','Zorn des Waldes':'Wrath of the Forest',
  'Ein schwerer Hieb aus der Dunkelheit.':'A heavy strike out of the darkness.','Kühles Mondlicht heilt ein Gruppenmitglied.':'Cool moonlight heals one party member.',
  'Eine Welle aus Dunkelheit trifft alle Gegner. Kann blenden.':'A wave of darkness hits all enemies. May blind.','Ein Speer aus Mondlicht. Kann blenden.':'A spear of moonlight. May blind.',
  'Ein schwerer Hieb, dem Dornenranken folgen.':'A heavy strike, followed by thorny vines.','Eine Blüte öffnet sich und heilt ein Gruppenmitglied.':'A blossom opens and heals one party member.',
  'Blätter und Dornen fegen durch alle Gegner. Kann vergiften.':'Leaves and thorns sweep through all enemies. May poison.','Eine Wurzel bricht unter dem Gegner aus dem Boden. Kann vergiften.':'A root bursts from the ground beneath the enemy. May poison.',
  'Der Wald selbst schlägt zu. Sehr stark gegen alle Gegner.':'The forest itself strikes. Very strong against all enemies.',
  'Kael ist jetzt {Hainwächter|Hainwächterin} des Alten Kreises.':'Kael is now a Grove Warden of the Old Circle.','Kael ist jetzt {Mondritter|Mondritterin} der Letzten Dämmerung.':'Kael is now a Moon Knight of the Last Dusk.',
  '{Hainwächter|Hainwächterin}. Die Wurzeln wissen, dass du da bist.':'Grove Warden. The roots know you’re here.','{Mondritter|Mondritterin}. Die Nacht kennt deinen Schritt.':'Moon Knight. The night knows your step.',
  'Kael gehört zum Alten Kreis.':'Kael belongs to the Old Circle.','Kael gehört zur Letzten Dämmerung.':'Kael belongs to the Last Dusk.','Nicht jetzt':'Not now',
  'Kael legt den Titel ab. Die Techniken des Bundes sind verloren, die Ausrüstung darf {er|sie} behalten.':'Kael gives up the title. The faction’s techniques are lost, but the gear stays with {him|her}.',
  'Dann brich das hier. Ein Ordenssiegel, gesegnet in Aurenhall. Zerbrich es, und du gehörst der Nacht.':'Then break this. An Order seal, blessed in Aurenhall. Shatter it, and you belong to the night.',
  'Knie nicht. Bei uns kniet keiner. Heb den Kopf, bis du den Mond siehst.':'Don’t kneel. No one kneels here. Raise your head until you see the moon.',
  'Von heute an bist du {Mondritter|Mondritterin}. Du kämpfst für die, um die keiner weint.':'From today you are a Moon Knight. You fight for those nobody mourns.',
  'Hedda drückt Kaels Hand in die feuchte Erde. Etwas darunter drückt zurück.':'Hedda presses Kael’s hand into the damp earth. Something beneath it presses back.',
  'Von heute an bist du {Hainwächter|Hainwächterin}. Du hütest, was wächst. Und die, die sich darin verstecken.':'From today you are a Grove Warden. You guard what grows. And those who hide in it.',
  'Fraktionen':'Factions','Kael beginnt im Sonnenorden. Beim Alten Kreis und bei der Letzten Dämmerung gibt es einen eigenen Titel, eigene Techniken, eine eigene Ultimate und Ausrüstung für Kael und Nox.':'Kael starts out in the Order of the Sun. The Old Circle and the Last Dusk each offer a title, techniques and an ultimate of their own, and gear for Kael and Nox.',
  'Sie ersetzen die Techniken des Lichts, solange Kael dazugehört. Die Ausrüstung wird mit jedem Kapitel stärker.':'They replace the techniques of the Light as long as Kael belongs to the faction. The gear grows stronger with every chapter.',
  'Nicht jeder Gefährte geht jeden Weg mit. Bei Bruder Benedikt kann Kael zum Orden zurückkehren.':'Not every companion will follow every path. Kael can return to the Order by speaking to Brother Benedikt.',
  '*setzt sich dicht neben Kael und legt den Kopf an {sein|ihr} Knie*':'*sits down close to Kael and rests his head against {his|her} knee*',
  'Nox ist es gleich, welches Zeichen Kael trägt. Er bleibt.':'Nox doesn’t care which emblem Kael wears. He’s staying.',
  'Kael trägt die Sonne des Ordens.':'Kael wears the Order’s sun.','Weiter dienen':'Keep serving','Den Orden verlassen':'Leave the Order',
  'Ihr legt den Eid ab? Einfach so? ...Dann geht. Das Siegel bleibt an Euch, Kael. Das könnt Ihr nicht ablegen wie einen Mantel.':'You renounce your oath? Just like that? ...Then go. The seal stays with you, Kael. You can’t take it off like a cloak.',
  'Kael gehört zu keiner Seite mehr.':'Kael no longer belongs to any side.',
  'Zurück zum Orden? Nach allem, was man über Euch hört? Nein, Kael. Nicht so.':'Back to the Order? After everything they say about you? No, Kael. Not like this.',
  'Bruder Benedikt hält Kael die Tür zum Orden offen.':'Brother Benedikt holds the Order’s door open for Kael.','Zum Orden zurückkehren':'Return to the Order',
  'Das Licht vergibt, Kael. Der Orden merkt es sich nur.':'The Light forgives, Kael. The Order merely remembers.',
  'Kael ist wieder {Sonnenritter|Sonnenritterin}. Die Techniken des alten Bundes sind verloren, die Ausrüstung darf {er|sie} behalten.':'Kael is a Sun Knight once more. The old faction’s techniques are lost, but the gear stays with {him|her}.',
  'Kael ist wieder {Sonnenritter|Sonnenritterin}.':'Kael is a Sun Knight once more.',
  'Die Nacht ist still heute. Bleib, wenn du willst.':'The night is quiet today. Stay, if you like.',
  'Mondsichel':'Crescent Cut','Nachtmantel':'Night Cloak','Schwarzer Mond':'Black Moon','Dornenfessel':'Thorn Snare','Rindenschild':'Bark Shield','Wurzelheilung':'Root Mending',
  'Zwei Hiebe im Mondlicht. Kael heilt sich um einen Teil des Schadens.':'Two slashes in the moonlight. Kael heals for part of the damage.',
  'Hüllt die Gruppe in Dunkelheit. 3 Runden lang gehen viele Angriffe daneben.':'Shrouds the party in darkness. For 3 rounds, many attacks miss.',
  'Der Mond verfinstert sich. Trifft alle und senkt ihren Angriff. Nachts stärker.':'The moon goes dark. Hits all enemies and lowers their attack. Stronger at night.',
  'Dornen halten den Gegner 2 Runden fest, aber nur einmal je Kampf. Danach und bei Bossen schwächen sie nur.':'Thorns hold the enemy for 2 rounds, but only once per battle. After that, and against bosses, they only weaken.',
  'Rinde fängt 3 Runden lang Schaden ab, bis sie bricht.':'Bark absorbs damage for 3 rounds, or until it breaks.',
  'Heilt die Gruppe, nimmt Gift, Schlaf und Blindheit und wirkt 2 Runden nach.':'Heals the party, cures poison, sleep and blindness, and keeps healing for 2 rounds.',
  'Ausweichen ↑':'Evasion ↑','Rinde':'Bark','Gefesselt':'Snared'
});
I18N_D[BUND_FRAGE.kreis]='Mother Hedda offers to make Kael a Grove Warden of the Old Circle. Joining means leaving every other side.';
I18N_D[BUND_FRAGE.daemmerung]='The Last Dusk offers to make Kael a Moon Knight. Joining means leaving every other side.';
{const neu=[['{0} hängt in den Dornen fest.','{0} is caught in the thorns.'],['Rinde −{0}','Bark −{0}']];I18N_P.push(...neu);
for(const[de,en]of neu)I18N_RX.unshift({rx:new RegExp('^'+de.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{\d+\}/g,'([\\s\\S]+?)')+'$'),names:['0'],en})}
