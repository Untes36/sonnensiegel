// Sunseal · Kaels Ruf in den Orten: Leute grüßen, tuscheln oder laufen weg, Händler ändern ihre Preise
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach questwechsel.js, vor start.js).
/* Der Ruf steht nicht im Spielstand. Er wird jedes Mal aus den Taten ausgerechnet, darum haben ihn auch alte Spielstände sofort.
   RF_TAT[ort] = [[Bedingung(f = S.flags), Punkte, Deutsch, Englisch, 'korn'?]]. Punkte dürfen eine Funktion sein, 0 zählt nicht.
     'korn': verändert den Preis nicht, weil auPreis (aufstand.js) das Korn von Aurenhall schon einrechnet.
   Stufen: 2 beliebt (ab 4), 1 geachtet (ab 2), 0 kaum bekannt, -1 gemieden (ab -2), -2 gefürchtet (ab -4).
   Neue Entscheidung mit Folgen für einen Ort: hier eine Zeile eintragen. Der Text steht im Menü unter „Ruf“, also nichts verraten.
   Merker: S.rfS[ort] zuletzt gezeigte Stufe, S.rfP[ort] Stufe, zu der der Händler schon etwas gesagt hat,
     S.flags.rfG/rfT/rfF erstes Mal gegrüßt/getuschelt/geflohen (Gespräche unterwegs), rfg_<ort> Geschenk erhalten. */

/* ---------- Taten ---------- */
const RF_WOLF=[[f=>f.hzS===1,-2,'Du wirfst keinen Schatten mehr. Die Leute sehen es, bevor sie wissen, was fehlt.','You no longer cast a shadow. People notice before they know what’s missing.'],[f=>f.halbwolf,-1,'Nachts hat man dich mit Wolfsaugen gesehen.','People have seen you at night with the eyes of a wolf.'],[f=>f.vampir,-1,'Man erzählt sich, du wirfst nachts keinen Schatten.','They say you cast no shadow at night.']];
const rfOrden=(plus,minus)=>[[f=>(f.ruf_orden||0)>=2,plus,'Der Orden spricht gut von dir.','The Order speaks well of you.'],[f=>(f.ruf_orden||0)<=-2,minus,'Der Orden spricht schlecht von dir.','The Order speaks ill of you.']];
const RF_TAT={
 burg:[[f=>f.hirte&&!f.route,2,'Auf der Burg feiern sie dich als Befreier von Weidenau.','At the castle they celebrate you as the liberator of Weidenau.'],
  [f=>f.maraBrot,1,'Du hast Mara einen Gefallen getan.','You did Mara a favor.'],...rfOrden(2,-3),
  [f=>f.desert===2,-1,'Du hast den Deserteur Emmerich laufen lassen.','You let the deserter Emmerich go.'],
  [f=>f.bund==='kreis'||f.bund==='daemmerung',-3,'Du hast den Orden verlassen.','You left the Order.'],
  [f=>f.route,-9,'Du trägst das Siegel nicht mehr. Auf der Burg nennen sie das Verrat.','You no longer wear the seal. At the castle they call that treason.'],...RF_WOLF],
 feld:[[f=>f.jost,1,'Am Grenzweg lauern keine Räuber mehr.','No more robbers lie in wait on the Border Road.'],
  [f=>f.jostFrei,1,'Du hast den Schwarzen Jost am Leben gelassen. Er hatte hier Freunde.','You spared Black Jost. He had friends here.'],
  [f=>f.ab_jost===2,1,'Du hast Wanka den Hut des Schwarzen Jost gelassen.','You let Wanka keep Black Jost’s hat.'],[f=>f.ab_jost===3,-1,'An der Straße hängen jetzt zwei Bänder. Jeder hier weiß, für wen.','Two ribbons hang by the road now. Everyone here knows who they are for.'],
  [f=>f.ab_faehr===4,1,'Du hast dem Fährmann endgültig das Handwerk gelegt.','You put a stop to the Ferryman for good.'],
  [()=>rfAuftrag('schleimq'),1,'Dank dir sind die Brunnen wieder sauber.','Thanks to you, the wells are clean again.'],
  [f=>f.kg_kgkeiler>=2,1,'Der Borstenkönig wirft keine Karren mehr um.','The Bristle King no longer overturns carts.'],
  [f=>f.kreisHilfe,1,'Du hast der alten Hedda geholfen.','You helped old Hedda.'],[f=>f.kreisVerrat,-3,'Du hast die alte Hedda an den Orden verraten.','You betrayed old Hedda to the Order.'],
  [f=>f.fam===1||f.fam===2,1,'Du hast eine Familie ziehen lassen.','You let a family go on its way.'],[f=>f.fam===3,-3,'Du hast eine Familie ausgeliefert.','You handed over a family.'],
  [f=>f.route,1,'Du hast das Siegel abgelegt.','You took off the seal.'],...RF_WOLF],
 dorf:[[()=>true,1,'Die Siedler wohnen hier, weil du ihnen den Weg frei gemacht hast.','The settlers live here because you cleared the way for them.'],
  [f=>f.bericht1===1,-1,'In deinem Bericht steht „Keine Überlebenden“. Manche schlafen schlecht damit.','Your report says “No survivors.” Some people here don’t sleep well because of it.'],
  [f=>f.bericht1===2,1,'In deinem Bericht steht „geflohen“. Das fanden viele anständig.','Your report says “fled.” Many people thought that was decent of you.'],
  [f=>f.gesaV===1,-2,'Du hast gegen die alte Gesa ausgesagt.','You testified against old Gesa.'],[f=>f.gesaV>=2,2,'Du hast die alte Gesa beschützt.','You protected old Gesa.'],
  [f=>f.ab_gesa===2,1,'Abends steht wieder Milch vor Gesas Stall. Du hast sie getragen.','There’s milk outside Gesa’s barn again in the evenings. You carried it.'],[f=>f.ab_gesa===3,-1,'Lotte spricht nicht mehr mit dir.','Lotte doesn’t talk to you anymore.'],
  [f=>f.owg_w1===1,3,'Lotte erzählt allen, dass du nett bist.','Lotte tells everyone that you’re nice.'],[f=>f.owg_w1===2,-3,'Vom Dachboden wurde jemand abgeholt, weil du gerufen hast.','Someone was taken from the attic because you called for the guards.'],
  [f=>f.owg_w2===1,2,'Du hast den Spurensucher fortgejagt.','You chased the tracker away.'],[f=>f.owg_w2===2,-4,'Zwei Häuser wurden zu früh frei. Jeder hier weiß, warum.','Two houses were vacated too soon. Everyone here knows why.'],
  [f=>f.route,1,'Du hast das Siegel abgelegt.','You took off the seal.'],...RF_WOLF],
 bucht:[[()=>true,1,'Seit du hier warst, sind die Häuser wieder bewohnt.','People have lived in the houses again since you came through.'],
  [f=>f.boot===1,-2,'Das letzte Boot wurde eingeholt. Die Fischer wissen, wer die Richtung gezeigt hat.','The last boat was caught. The fishermen know who pointed the way.'],
  [f=>f.boot===2,1,'Das letzte Boot ist entkommen. Du hast geschwiegen.','The last boat got away. You kept quiet.'],
  [f=>f.owg_m1===1,3,'Du hast dem alten Fischer zurückgegeben, was das Meer gebracht hat.','You gave the old fisherman back what the sea had washed up.'],[f=>f.owg_m1===2,-3,'Du hast das Strandgut ins Feuer geworfen.','You threw the flotsam into the fire.'],
  [f=>f.owg_m2===1,2,'Enno durfte einmal rudern. Mehr sagt hier keiner.','Enno got to row for once. That’s all anyone here will say.'],[f=>f.owg_m2===2,-5,'Enno wurde abgeholt, weil du einen Brief weitergegeben hast.','Enno was taken away because you passed on a letter.'],
  [f=>f.ab_lind===1,1,'Marits Neffe hat dir einen Holzvogel geschenkt.','Marit’s nephew gave you a wooden bird.'],[f=>f.ab_lind===2,2,'In Marits Haus sind endlich alle vier Betten belegt.','All four beds in Marit’s house are taken at last.'],[f=>f.ab_lind===3,-3,'In Marits Haus stehen vier leere Betten.','Four empty beds stand in Marit’s house.'],
  [f=>f.tq===3,-1,'Am Bootshaus lagen Ketten. Du hattest es gemeldet.','There were chains at the boathouse. You had reported it.'],
  [f=>f.route,1,'Du hast das Siegel abgelegt.','You took off the seal.'],...RF_WOLF],
 stadt:[[f=>f.hirte,1,'Die Siedler freuen sich über das neue Land.','The settlers are happy about the new land.'],...rfOrden(1,-1),
  [()=>Object.values(S.arena||{}).some(x=>x),1,'In der Arena kennt man deinen Namen.','They know your name in the arena.'],
  [()=>Object.values(S.quest||{}).filter(q=>q&&q.done).length>=3,1,'Du hast viele Aushänge vom Brett erledigt.','You have finished many jobs from the notice board.'],
  [f=>f.tvJunge===2,-1,'Der Küchenjunge aus der Taverne ist fort.','The kitchen boy from the tavern is gone.'],
  [f=>f.auEnde&&f.auKorn===1,-2,'Das Korn liegt beim König, und die Leute stehen Schlange.','The King has the grain, and the people are standing in line.','korn'],
  [f=>f.auEnde&&f.auKorn===2,3,'Du hast den Kornspeicher für alle geöffnet.','You opened the granary for everyone.','korn'],
  [f=>f.auEnde&&f.auKorn===3,-3,'Der Kornspeicher ist verbrannt.','The granary burned down.','korn'],
  [f=>f.owg_a1===1,2,'Sechs Familien haben Brotmarken von dir.','Six families got their bread tokens from you.'],[f=>f.owg_a1===2,-3,'Du hast dem Schreiber drei Namen genannt.','You gave the clerk three names.'],
  [f=>f.owg_a2===1,2,'Du hast dich vor die Bäckerei gestellt.','You stood up for the bakery.'],[f=>f.owg_a2===2,-7,'Du hast dem Kornvogt gezeigt, wo das Brot versteckt war.','You showed the grain reeve where the bread was hidden.'],
  [f=>f.owg_a3===1,3,'Du hast das Feuer zugegeben und Jobst befreit.','You owned up to the fire and freed Jobst.'],[f=>f.owg_a3===2,-3,'Für das Feuer musste Jobst büßen. Du standest auf der Liste der Zeugen.','Jobst paid for the fire. You were on the list of witnesses.'],
  [f=>f.route,-1,'Der König lässt nach dir suchen.','The King has people looking for you.'],...RF_WOLF],
 kloster:[[f=>f.oda,1,'Mutter Oda betet für dich.','Mother Oda prays for you.'],
  [f=>f.boot===2,1,'Jemand hat von einem Boot erzählt, das entkommen ist.','Someone told of a boat that got away.'],[f=>f.boot===1,-1,'Jemand hat von einem Boot erzählt, das eingeholt wurde.','Someone told of a boat that was caught.'],
  [f=>f.kreisHilfe,1,'Du hast der alten Hedda geholfen.','You helped old Hedda.'],[f=>f.kreisVerrat,-1,'Du hast die alte Hedda an den Orden verraten.','You betrayed old Hedda to the Order.'],
  [f=>f.gesaV===1,-1,'Du hast gegen die alte Gesa ausgesagt.','You testified against old Gesa.'],[f=>f.gesaV>=2,1,'Du hast die alte Gesa beschützt.','You protected old Gesa.'],
  [f=>f.fam===3,-1,'Du hast eine Familie ausgeliefert.','You handed over a family.'],
  [()=>Object.keys(KG).filter(kgVerschont).length>=2,1,'Du hast Gesuchte laufen lassen.','You let wanted people go.'],
  [f=>f.route,2,'Du hast das Siegel abgelegt.','You took off the seal.']]
};
const RF_ORT={taverne:'stadt'};// gehört zu diesem Ort
const RF_NAME={burg:'Sonnenburg',feld:'Grenzweg',dorf:'Weidenau',bucht:'Möwenbucht',stadt:'Aurenhall',kloster:'Kloster'};
const RF_STUFE={2:['Beliebt','Well loved','#8ae08a'],1:['Geachtet','Respected','#c8e08a'],0:['Kaum bekannt','Hardly known','#ccd4ea'],'-1':['Gemieden','Shunned','#ffc070'],'-2':['Gefürchtet','Feared','#ff8a7a']};
const RF_PREIS={2:.85,1:.93,0:1,'-1':1.1,'-2':1.25};
const rfAuftrag=id=>{const q=(S.quest||{})[id];return!!(q&&q.done)};
const rfOrt=(m=S.map)=>RF_ORT[m]||m;
// Gilt der Ruf hier gerade? Nicht in Rückblenden, im Aufstand und bevor jemand im Dorf wohnt
function rfAn(m=S&&S.map){if(!S||S.tt||S.rb||S.auR||S.flags.endA||S.flags.lichtWeg)return false;const o=rfOrt(m);
  if(!RF_TAT[o]||o==='stadt'&&auAktiv())return false;return o==='dorf'||o==='bucht'?besiedelt(o):true}
const rfTaten=(o,ohneKorn)=>RF_TAT[o].filter(t=>!(ohneKorn&&t[4])&&t[0](S.flags));
const rfZuStufe=n=>n>=4?2:n>=2?1:n<=-4?-2:n<=-2?-1:0;
const rfStufe=(m=S.map,ohneKorn)=>rfAn(m)?rfZuStufe(rfTaten(rfOrt(m),ohneKorn).reduce((a,t)=>a+t[1],0)):0;

/* ---------- Preise ---------- */
// Im Kloster wird niemand mit höheren Preisen bestraft
const rfPreisStufe=(m=S.map)=>{const s=rfStufe(m,1);return rfOrt(m)==='kloster'?Math.max(0,s):s};
const rfFaktor=(m=S&&S.map)=>S?nmHier(m)?nmFaktor():RF_PREIS[rfPreisStufe(m)]:1;// aufgerufen von auPreis (aufstand.js)
const rfProzent=()=>Math.round((auPreis(1000)/1000-1)*100);
const rfProzText=p=>`${gT('Preise')} ${p>0?'+':'−'}${Math.abs(p)} %`;
const rfLadenTitel=()=>{const p=rfProzent();return p?' · '+rfProzText(p):''};
const RF_HANDEL={
 2:['Für Euch mache ich einen guten Preis. Nach allem, was man sich hier über Euch erzählt.','I’ll give you a good price. After everything people here say about you.'],
 1:['Euer Name hat hier einen guten Klang. Ich lasse ein wenig nach.','You have a good name around here. I’ll knock a little off.'],
 '-1':['Die Preise sind gestiegen. Nicht für alle. Nur für manche.','Prices have gone up. Not for everyone. Just for some.'],
 '-2':['Für Euch kostet es mehr. Bitte, nehmt, was Ihr braucht, und geht dann.','It costs more for you. Please, take what you need and then go.']};
// Der Händler sagt es einmal, wenn sich seine Preise geändert haben (Aufruf in shop, story.js)
async function rfHandelSatz(wer){
  if(!rfAn())return;const o=rfOrt(),s=rfPreisStufe();S.rfP=S.rfP||{};
  if((S.rfP[o]||0)===s)return;S.rfP[o]=s;if(RF_HANDEL[s])await say(wer,RF_HANDEL[s][0]);
}
// Bett im Gasthaus der Sonnenburg: für Beliebte umsonst, für Gefürchtete teurer
const rfBett=()=>{const s=rfStufe();return s===2?0:s===-2?15:10};

/* ---------- Wer reagiert? ---------- */
// Außer den Siedlern (SIEDLER, SP_LEUTE) noch diese Figuren. RF_LAEUFT: Diese dürfen weglaufen
const RF_VOLK={burg:{buerger:'Bürger',kind:'Junge',wache:'Wache',wirt:'Wirt',shop:'Händlerin',ausrufer:'Ausrufer'},feld:{bauerS:'Bauer',haendler:'Wanderhändler'},
 dorf:{dsied:'Siedler',dsied2:'Siedler',owneu1:'Siedlerin',owneu2:'Siedler'},bucht:{},kloster:{agnes:'Schwester Agnes'},
 stadt:{s1:'Siedler',s2:'Siedlerin',skind:'Junge',sw:'Wache',schreiber:'Schreiber',markt:'Marktfrau',ute:'Wäscherin Ute',clara:'Novizin Clara',owq2:'Bürger',owess:'Junge'}};
const RF_LAEUFT=new Set(['buerger','kind','bauerS','dsied','dsied2','owneu1','owneu2','s1','s2','skind']);
const RF_WACHT=new Set(['wache','ritter','zoellner','koenigsritter','wolfsritter']);
const rfSiedler=()=>rfOrt()==='stadt'&&S.map!=='stadt'?SIEDLER[S.map]||[]:ortLeute();
function rfWer(e,L){
  if(!e.talk||e.foe||e.shadow||e.pq||e.prop||e.id==='_p'||!(e.look||e.lk))return null;
  const v=(RF_VOLK[S.map]||{})[e.id],s=v?null:L.find(s=>s.id===e.id&&s.look);
  return v?{n:v}:s?{n:s.n[0],s}:null}
const rfKind=e=>{const l=e.lk||LK[e.look]||{};return!!(l.child||/^(kind|sjunge|smaedchen|imme)$/.test(e.look||''))};
// Wer gerade für ein Ziel gebraucht wird, bleibt stehen und redet wie immer
function rfWichtig(){
  const z=new Set();try{for(const t of zielTgts())if(t.map===S.map)z.add(t.id)}catch(e){}
  for(const a in OW)if(OW[a].map===S.map&&owN(a)>0&&owN(a)<OW_FERTIG){z.add(OW[a].geber);z.add(OW[a].ende);OW[a].stellen.forEach(i=>z.add(i))}
  return z}

/* ---------- Was sie sagen ---------- */
const RF_SATZ={
 gruss1:[['Seid gegrüßt!','Greetings!'],['Guten Tag, {Herr|Herrin} Kael.','Good day, {Sir|Lady} Kael.'],['Schönen Tag noch!','Have a nice day!']],
 gruss2:[['{Herr|Herrin} Kael! Wie schön!','{Sir|Lady} Kael! How nice!'],['Danke für alles!','Thank you for everything!'],['Kommt doch mal zum Essen!','Do come by for supper!'],['Da ist {er|sie} ja!','There {he|she} is!']],
 kindgruss:[['Kael! Hallo, Kael!','Kael! Hello, Kael!'],['Guck mal, Kael ist da!','Look, Kael’s here!'],['Darf ich mal den Helm?','Can I try on the helmet?']],
 paar:[[['Ist {er|sie} das?','Is that {him|her}?'],['Pst. Nicht hinsehen.','Shh. Don’t look.']],[['Hast du gehört, was {er|sie} getan hat?','Did you hear what {he|she} did?'],['Leise! {Er|Sie} hat gute Ohren.','Quiet! {He|She} has good ears.']],
  [['Geh einfach weiter.','Just keep walking.'],['Ich gehe ja schon.','I am, I am.']],[['Was will {er|sie} schon wieder hier?','What does {he|she} want here again?'],['Frag lieber nicht.','Better not ask.']]],
 allein:[['Nicht hinsehen...','Don’t look...'],['Schon wieder {der|die}.','{Him|Her} again.'],['Bloß nichts sagen.','Just don’t say anything.']],
 lauf:[['{Er|Sie} kommt!','{He|She}’s coming!'],['Schnell, weg hier!','Quick, let’s go!'],['Ins Haus, sofort!','Get inside, now!']],
 kindlauf:[['Mama!','Mama!'],['Lauf!','Run!'],['Da ist {er|sie}!','There {he|she} is!']],
 duck:[['Bitte nicht...','Please don’t...'],['Ich habe nichts gesagt!','I didn’t say anything!']],
 still:[['...','...']]};
// Ein Satz vorweg, einmal je Besuch und Person
const RF_VORWEG={
 2:[['Da seid Ihr ja, {Herr|Herrin} Kael! Heute früh haben wir noch von Euch gesprochen. Nur Gutes!','There you are, {Sir|Lady} Kael! We were talking about you just this morning. Only good things!'],['{Herr|Herrin} Kael! Für Euch habe ich immer Zeit.','{Sir|Lady} Kael! I always have time for you.']],
 '-2':[['*weicht einen Schritt zurück* Ich habe nichts getan. Wirklich nicht.','*takes a step back* I haven’t done anything. Honestly.'],['Ja, {Herr|Herrin} Kael. Natürlich, {Herr|Herrin} Kael. Was immer Ihr wünscht.','Yes, {Sir|Lady} Kael. Of course, {Sir|Lady} Kael. Whatever you wish.']],
 k2:[['Du bist mein Lieblingsritter! Nicht weitersagen.','You’re my favorite knight! Don’t tell.']],
 'k-2':[['*sieht auf den Boden* Mama sagt, ich darf nicht mit dir reden.','*stares at the ground* Mama says I’m not allowed to talk to you.']]};
const RF_GABE={burg:['feder',1],feld:['trank',2],dorf:['trank',3],bucht:['eissp',2],stadt:['aether',1],kloster:['tee',2]};
Object.assign(I18N_D,{'Ruf':'Reputation','Preise':'Prices','Dein Ruf hier':'Your reputation here','Dein Ruf in den Orten':'Your reputation in each place','Preise wie überall':'Usual prices',
 'Noch redet hier niemand über dich.':'Nobody here is talking about you yet.','Hier wohnt gerade niemand, der über dich reden könnte.':'There is nobody living here right now who could talk about you.',
 'Wer dich mag, grüßt dich und macht dir gute Preise. Wer dich fürchtet, tuschelt, läuft weg und verlangt mehr.':'People who like you greet you and give you good prices. People who fear you whisper, run away and charge you more.',
 'Jemand drückt Kael im Vorbeigehen ein Päckchen in die Hand. „Von uns allen hier.“':'Someone presses a small parcel into Kael’s hand in passing. “From all of us here.”',
 'Ein Bett für die Nacht? Für Euch kostet das nichts. Bleibt Ihr?':'A bed for the night? For you, it’s free. Will you stay?','Übernachten (umsonst)':'Stay the night (free)',
 'Ein Bett für die Nacht kostet... fünfzehn Gold. Bleibt Ihr?':'A bed for the night costs... fifteen gold. Will you stay?','Übernachten (15 G)':'Stay the night (15 G)'});
{const nimm=l=>{for(const z of l)Array.isArray(z[0])?nimm(z):I18N_D[z[0]]=z[1]};for(const o of[RF_SATZ,RF_VORWEG,RF_HANDEL])for(const k in o)nimm(o===RF_HANDEL?[o[k]]:o[k]);
 for(const o in RF_TAT)for(const t of RF_TAT[o])I18N_D[t[2]]=t[3];for(const k in RF_STUFE)I18N_D[RF_STUFE[k][0]]=RF_STUFE[k][1]}

/* ---------- Zustand auf der Karte (nur im Bild, nicht im Spielstand) ---------- */
// l: wer gerade nicht auf seinem Platz ist, sp: Sprechblasen, bl: wohin jemand schaut, ruhe: wann jemand wieder reagiert
const RF={S:null,map:null,l:{},sp:[],bl:{},ruhe:{},vor:new Set(),t:0,ein:0,wort:0};
const RF_SCHRITT=210;
const rfFern=e=>Math.abs(e.x-S.x)+Math.abs(e.y-S.y);
const rfSag=(id,art,z,ab=0,dauer=2300)=>{RF.sp=RF.sp.filter(b=>b.id!==id);RF.sp.push({id,art,t:z,ab:now+ab,bis:now+ab+dauer})};
const rfMerk=(k,v=1)=>{if(!S.flags[k])S.flags[k]=v};

{const alt=ents;ents=function(){
  const a=alt();if(!S||RF.map!==S.map||RF.S!==S||!rfAn())return a;
  const st=rfStufe();let L=null;
  for(const e of a){
    const r=RF.l[e.id];
    if(r){const k=Math.min(1,(now-r.t0)/RF_SCHRITT);delete e.wx;delete e.wy;delete e.geh;e.x=r.x;e.y=r.y;
      if(k<1){e.wx=(r.fx-r.x)*T*(1-k);e.wy=(r.fy-r.y)*T*(1-k);e.geh={x:r.x-r.fx,y:r.y-r.fy}}else if(r.art==='duck'&&r.bis>now)e.zittert=1}
    const b=RF.bl[e.id];if(b){if(b.bis>now){if(b.x!=null)e.blick=b;if(b.hopp)e.hopp=-Math.abs(Math.sin((now-b.ab)/130))*3*(now-b.ab<820?1:0)}else delete RF.bl[e.id]}
    // Ein Satz vorweg bei sehr gutem oder sehr schlechtem Ruf
    if(Math.abs(st)===2&&!RF.vor.has(e.id)&&(st>0||rfAngst())){const w=rfWer(e,L=L||rfSiedler());if(w&&!svcOf(e)&&!RF.wichtig?.has(e.id)&&!RF_WACHT.has(e.look)&&rfOrt()!=='kloster'){const t=e.talk;
      e.talk=async()=>{RF.vor.add(e.id);await say(w.n,pick(RF_VORWEG[(rfKind(e)?'k':'')+st])[0]);await rfGabe();await t()}}}}
  return a}}
// Ohne Siegel fürchten sich nur noch die Leute des Ordens vor Kael
const rfAngst=()=>S.seal||rfOrt()==='burg';
async function rfGabe(){
  const o=rfOrt(),k='rfg_'+o;if(rfStufe()<2||S.flags[k])return;S.flags[k]=1;const[it,n]=RF_GABE[o];
  S.items[it]=(S.items[it]||0)+n;sfx('ok');await Nar('Jemand drückt Kael im Vorbeigehen ein Päckchen in die Hand. „Von uns allen hier.“');toast(`${gT(IT[it].n)} ×${n}`);save()}

/* ---------- Weglaufen und zurückkommen ---------- */
// Kürzeste Wege über freie Felder. Liefert Map 'x,y' → [x, y, Schritte, Vorgänger]
function rfWege(x,y,weit,zu){
  const m=MAPS[S.map],W=m.rows[0].length,H=m.rows.length,q=[[x,y,0,null]],w=new Map([[x+','+y,q[0]]]);
  for(let i=0;i<q.length;i++){const p=q[i];if(p[2]>=weit)continue;
    for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0]]){const c=p[0]+a,d=p[1]+b,k=c+','+d;if(c<0||d<0||c>=W||d>=H||w.has(k)||zu.has(k)||SOLID.has(tileAt(m,c,d)))continue;const n=[c,d,p[2]+1,p];w.set(k,n);q.push(n)}}
  return w}
const rfPfad=n=>{const p=[];while(n[3]){p.unshift([n[0],n[1]]);n=n[3]}return p};
function rfZu(ohne){const zu=new Set([S.x+','+S.y]);if(P.moving)zu.add(P.tx+','+P.ty);for(const e of ents())if(e.id!==ohne)zu.add(e.x+','+e.y);return zu}
function rfFlieh(e){
  const zu=rfZu(e.id),d0=rfFern(e),ex=MAPS[S.map].exits||[],Z=[...rfWege(e.x,e.y,6,zu).values()].filter(n=>n[2]>=2&&rfFern({x:n[0],y:n[1]})>d0+1&&!ex.some(q=>Math.abs(q.x-n[0])+Math.abs(q.y-n[1])<=1))
    .sort((a,b)=>rfFern({x:b[0],y:b[1]})*2-b[2]*.5-rfFern({x:a[0],y:a[1]})*2+a[2]*.5);
  // Nie an Kael vorbei und nie dorthin, wo jemand einen Durchgang versperrt
  const ziel=Z.slice(0,8).find(n=>rfPfad(n).every(([x,y])=>rfFern({x,y})>=Math.min(2,d0))&&!engstelle(n[0],n[1],e.x,e.y));if(!ziel)return false;
  const g=GANG[e.id];if(g)Object.assign(g,{x:e.x,y:e.y,fx:e.x,fy:e.y,t0:0});
  RF.l[e.id]={x:e.x,y:e.y,fx:e.x,fy:e.y,t0:0,hx:e.x,hy:e.y,art:'lauf',weg:rfPfad(ziel),bis:0};delete RF.bl[e.id];return true}
function rfLaufen(){
  for(const id in RF.l){const r=RF.l[id];if(GANG[id])GANG[id].n=now+3000;// der gewohnte Spaziergang wartet so lange
    if(now-r.t0<RF_SCHRITT)continue;r.fx=r.x;r.fy=r.y;
    if(r.art==='duck'){if(now<r.bis||rfFern(r)<=4&&now<r.bis+9000)continue;
      const n=rfWege(r.x,r.y,24,rfZu(id)).get(r.hx+','+r.hy);if(!n){r.bis=now+1500;continue}r.art='heim';r.weg=rfPfad(n)}
    const w=r.weg[0];
    if(!w){if(r.art==='heim'){delete RF.l[id];RF.ruhe[id]=now+rnd(9000,16000)}else{r.art='duck';r.bis=now+rnd(2200,4200);if(Math.random()<.45)rfSag(id,'angst',pick(RF_SATZ.duck),250,1700)}continue}
    if(rfZu(id).has(w[0]+','+w[1])){r.art='duck';r.bis=now+900;continue}
    r.weg.shift();r.x=w[0];r.y=w[1];r.t0=now}}

/* ---------- Reaktionen: läuft in jedem Bild (Aufruf in drawWalk, start.js) ---------- */
function rfTick(){
  if(RF.S!==S||RF.map!==S.map)Object.assign(RF,{S,map:S.map,l:{},sp:[],bl:{},ruhe:{},vor:new Set(),t:now+400,ein:now,wort:now+900,wichtig:null});
  if(mode!=='walk'||B||fade>.05){RF.sp=[];return}
  if(busy||stack.length)return;// nach jedem Schritt ist kurz „busy“, die Blasen bleiben dann stehen
  if(!rfAn()){RF.l={};RF.sp=[];return}
  rfLaufen();if(now<RF.t)return;RF.t=now+140;
  const st=rfStufe(),o=rfOrt();
  if(now>RF.ein+1900){S.rfS=S.rfS||{};if((S.rfS[o]||0)!==st){S.rfS[o]=st;toast(gT('Dein Ruf hier')+': '+gT(RF_STUFE[st][0]))}}
  RF.sp=RF.sp.filter(b=>b.bis>now);
  // Kommt Kael näher, verstummt das Tuscheln
  const alle=ents(),L=rfSiedler(),wo=new Map(alle.map(e=>[e.id,e]));
  for(const b of RF.sp)if(b.art==='leise'&&wo.has(b.id)&&rfFern(wo.get(b.id))<=1){b.art='still';b.t=RF_SATZ.still[0];b.ab=Math.min(b.ab,now);b.bis=now+1100;delete RF.bl[b.id]}
  if(!st)return;
  RF.wichtig=rfWichtig();
  const V=alle.filter(e=>!RF.l[e.id]&&now>(RF.ruhe[e.id]||0)&&!RF.wichtig.has(e.id)&&rfWer(e,L)).map(e=>({e,d:rfFern(e),k:rfKind(e)})).sort((a,b)=>a.d-b.d);
  const Ruhe=(e,a,b)=>{RF.ruhe[e.id]=now+rnd(a,b)};
  if(st>0){// grüßen
    if(now<RF.wort)return;const v=V.find(v=>v.d<=(st===2?4:3)&&v.d>0);if(!v)return;
    rfSag(v.e.id,'gruss',pick(v.k?RF_SATZ.kindgruss:RF_SATZ['gruss'+st]));RF.bl[v.e.id]={x:S.x,y:S.y,ab:now,bis:now+2300,hopp:st===2||v.k};
    Ruhe(v.e,24000,42000);RF.wort=now+(st===2?1500:3200);rfMerk('rfG',o==='burg'?1:2);return}
  // weglaufen: bei „gefürchtet“ alle, die können, bei „gemieden“ nur die Kinder
  if(rfAngst()&&S.map!=='taverne'&&o!=='kloster')for(const v of V){if(v.d>3)break;if(st===-1&&!v.k||RF_WACHT.has(v.e.look)||svcOf(v.e)||v.e.geh)continue;
    if(!L.some(s=>s.id===v.e.id)&&!RF_LAEUFT.has(v.e.id)||!rfFlieh(v.e)){Ruhe(v.e,2500,4000);continue}
    if(now>=RF.wort-600){rfSag(v.e.id,'angst',pick(v.k?RF_SATZ.kindlauf:RF_SATZ.lauf),0,1500);RF.wort=now+1100}
    rfMerk('rfF');return}
  // tuscheln
  if(now<RF.wort)return;const v=V.find(v=>v.d>=2&&v.d<=6&&!v.k);if(!v)return;
  const w=V.find(w=>w!==v&&!w.k&&w.d>=2&&Math.abs(w.e.x-v.e.x)+Math.abs(w.e.y-v.e.y)<=4);
  if(w){const[a,b]=pick(RF_SATZ.paar);rfSag(v.e.id,'leise',a,0,2600);rfSag(w.e.id,'leise',b,1300,2400);
    RF.bl[v.e.id]={x:w.e.x,y:w.e.y,ab:now,bis:now+3700};RF.bl[w.e.id]={x:v.e.x,y:v.e.y,ab:now,bis:now+3700};Ruhe(w.e,16000,30000);RF.wort=now+6500}
  else{rfSag(v.e.id,'leise',pick(RF_SATZ.allein),0,2300);RF.wort=now+4500}
  Ruhe(v.e,16000,30000);rfMerk('rfT')}

/* ---------- Sprechblasen, scharf über dem Bild ---------- */
const RF_BLASE={gruss:['#fffaf0','#1a1020','#1a1020',8.6],angst:['#ffe9b0','#7a1020','#7a1020',8.6],leise:['#d6d8ea','#3a3e5c','#2c3050',8],still:['#d6d8ea','#3a3e5c','#2c3050',9]};
function rfBlasen(ox,oy){
  if(!RF.sp.length||mode!=='walk'||stack.length)return;
  const wo=new Map(ents().map(e=>[e.id,e])),da=[];
  for(const b of RF.sp){const e=wo.get(b.id);if(!e||now<b.ab||now>=b.bis)continue;
    const X=e.x*T-ox+8+(e.wx||0),Y=e.y*T-oy+(e.wy||0);if(X<-8||Y<0||X>W+8||Y>H+8)continue;
    const[bg,rand,fc,px]=RF_BLASE[b.art],t=gT(b.t[0]),w=zBreite(t,px)+9,h=px+5;
    let x=Math.max(3,Math.min(W-w-3,X-w/2)),y=Math.max(3,Y-13-h-(svcOf(e)?14:0));
    for(let i=0;i<4;i++){const q=da.find(q=>x<q[0]+q[2]&&x+w>q[0]&&y<q[1]+q[3]+1&&y+h>q[1]-1);if(!q)break;y=Math.max(2,q[1]-h-2)}da.push([x,y,w,h]);
    const kx=Math.max(x+5,Math.min(x+w-5,X));
    zVoll=true;Z.save();Z.globalAlpha=Math.min(1,(now-b.ab)/140,(b.bis-now)/260);
    const form=()=>{Z.beginPath();Z.roundRect(x,y,w,h,4);Z.moveTo(kx-3,y+h-.4);Z.lineTo(kx+.5,y+h+4);Z.lineTo(kx+3,y+h-.4);Z.closePath()};
    form();Z.lineJoin='round';Z.lineWidth=1.8;Z.strokeStyle=rand;Z.stroke();Z.fillStyle=bg;Z.fill();
    zText(t,x+w/2,y+h-4.6,px,fc,{rand:0});Z.restore()}}

/* ---------- Menüpunkt „Ruf“ ---------- */
MI['Ruf']=['.kkkkkkkkkk.','kwwwwwwwwwwk','kwwrrwwrrwwk','kwrrrrrrrrwk','kwrrrrrrrrwk','kwwrrrrrrwwk','kwwwrrrrwwwk','kwwwwrrwwwwk','kwwwwwwwwwwk','.kkkwwkkkkk.','...kwk......','...kk.......'];
function rufHTML(){
  const V=S.vis||[],M=Object.keys(RF_NAME).filter(m=>m===rfOrt()||V.includes(m)).sort((a,b)=>(b===rfOrt())-(a===rfOrt()));
  return`<h3>${esc(gT('Dein Ruf in den Orten'))}</h3><p class="rfh">${esc(gT('Wer dich mag, grüßt dich und macht dir gute Preise. Wer dich fürchtet, tuschelt, läuft weg und verlangt mehr.'))}</p>`+M.map(m=>{
    const an=rfAn(m),k=S.map;let st=0,p=0;if(an){st=rfStufe(m);try{S.map=m;p=rfProzent()}finally{S.map=k}}
    const L=an?rfTaten(m).slice().sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])):[];
    return`<div class="rfo"><b>${esc(gT(RF_NAME[m]))}</b>`+(an?`<em style="color:${RF_STUFE[st][2]}">${esc(gT(RF_STUFE[st][0]))}</em><small>${m==='dorf'||m==='bucht'?'':esc(p?rfProzText(p):gT('Preise wie überall'))}</small>`:'')+
      `<ul>${an?L.length?L.map(t=>`<li class="${t[1]>0?'gut':'arg'}">${esc(gT(t[2]))}</li>`).join(''):`<li>${esc(gT('Noch redet hier niemand über dich.'))}</li>`:`<li>${esc(gT('Hier wohnt gerade niemand, der über dich reden könnte.'))}</li>`}</ul></div>`}).join('')}

/* ---------- Was Kael und die anderen davon halten (Gespräche unterwegs) ---------- */
const RF_REDEN=[
 {id:'rfLauf1',k:[1,4],w:f=>f.rfF&&!f.endB,z:[
  ['K','Habt ihr gesehen, wie schnell sie laufen? Sie sagen allen, dass wir da sind.','Did you see how fast they run? They’re off to tell everyone we’re here.'],
  ['L','Sie haben die Türen zugemacht, Kael.','They shut their doors, Kael.'],
  ['K','Es zieht ja auch.','Well, it is drafty.']]},
 {id:'rfLauf2',k:[1,4],w:f=>f.rfF&&!f.endB,z:[
  ['C','Die Leute sind ganz ehrfürchtig, wenn Ihr kommt.','People are quite in awe when you arrive.'],
  ['K','Das Licht kann einen blenden.','The Light can be blinding.'],
  ['B','Klar. Daran wird es liegen.','Sure. That must be it.']]},
 {id:'rfTuschel',k:[1,4],w:f=>f.rfT&&!f.endB,z:[
  ['K','Sie reden leiser, wenn wir kommen. Sehr höflich.','They lower their voices when we come by. Very polite.'],
  ['B','Höflich. Ja. So kann man das nennen.','Polite. Yeah. That’s one word for it.']]},
 {id:'rfGrussB',k:[1,4],w:f=>f.rfG===1&&!f.endB,z:[
  ['B','Für die auf der Burg bist du ein Held.','You’re a hero to that lot at the castle.'],
  ['K','Du sagst das, als wäre es etwas Schlechtes.','You say that like it’s a bad thing.'],
  ['B','Ich sage nur: für die auf der Burg.','I’m just saying: to that lot at the castle.']]},
 {id:'rfGrussL',k:[1,4],w:f=>f.rfG===2&&!f.endB,z:[
  ['L','Sie winken dir zu. Weißt du, warum?','They’re waving at you. Do you know why?'],
  ['K','Weil ich das Siegel trage.','Because I wear the seal.'],
  ['L','Nein. Weil du ihnen geholfen hast.','No. Because you helped them.']]},
 {id:'rfNach',k:[4,4],w:f=>(f.rfF||f.rfT)&&f.endB&&f.route,frei:1,z:[
  ['K','Früher dachte ich, sie laufen aus Freude.','I used to think they were running for joy.'],
  ['L','Und jetzt?','And now?'],
  ['K','Jetzt laufe ich ihnen nicht mehr nach.','Now I don’t go after them anymore.']]}];
for(const r of RF_REDEN){for(const z of r.z)I18N_D[z[1]]=z[2];r.ids=[...new Set(r.z.map(z=>UW_WER[z[0]]))];UW_REDEN.push(r)}
