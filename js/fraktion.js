// Sunseal · Aufträge der drei Glaubensrichtungen: Sonnenorden (Bruder Benedikt), Alter Kreis (Mutter Hedda), Letzte Dämmerung (Schwester Nyra)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach mutter.js, vor start.js).
/* Jede Seite hat drei Aufträge, die nacheinander kommen. Sie spielen nur in Gebieten, die es schon gibt.
   Zustand je Auftrag in S.flags['fq_'+id]: 1 angenommen, 2 erledigt (zurück zum Auftraggeber), 3 abgeschlossen.
   Wer sich einem Bund angeschlossen hat, bekommt von den anderen beiden Seiten keine neuen Aufträge mehr. */

/* ---------- Neue Risse ---------- */
Object.assign(RISS_K,{
 wagen:'Eine Wiege mit einem Namen aus Weidenau. Auf einem Siedlerwagen.',
 deserteur:'Er hat seinen Bruder im Siegel gesehen. Als Schatten. Sein Bruder war Bäcker.',
 verhoer:'Sie hat Wurzeln für ihren toten Mann aufgehängt. Mehr nicht.',
 wurzel:'Die Toten, um die keiner weint... In Weidenau war keiner mehr da, der weinen konnte.',
 flucht:'Die Wachen sehen eine Familie. Ich sehe Schatten. Einer von uns ist blind.',
 hain:'Das erste Siegel sollte die Toten zeigen, damit man um sie weint. Was haben wir daraus gemacht?',
 glas:'Das Glas war einmal ein Fenster. Sie haben drinnen gewartet.',
 weihe:'Zweite Weihe. Auf Befehl des Feldherrn. Das Siegel war nicht immer so.',
 ritual:'Sie hat mich bei meinem Namen gerufen. Nicht Kael. Den anderen. Den, den ich vergessen habe.'
});

/* ---------- Belohnungen ---------- */
const FQ_ALLE=['kael','lyra','brann','sigrun','ivette','morla','cassian','tarek','serana'];
EQ.ordensklinge={n:'Ordensklinge',s:'w',who:['kael'],atk:21,mag:2,v:{t:'klinge',L:16,th:3,c:'#eef2fa',g:'#e0a92c',gs:'sun',gem:'#ffe080',fx:'#fff4c0'}};
EQ.wurzelreif={n:'Wurzelreif',s:'r',who:FQ_ALLE,def:4,mag:4,fx:'regen'};
EQ.nachtglas={n:'Nachtglas',s:'r',who:FQ_ALLE,atk:3,mag:6,spd:2};
for(const k of ['ordensklinge','wurzelreif','nachtglas'])RZ_NO.add(k);
PORT['Schwester Nyra']='kultistin';PORT.Emmerich='ritter';PORT['Hüterin Hedda']='hedda';

/* ---------- Die Aufträge ---------- */
const FQ_GEBER={orden:'Bruder Benedikt',kreis:'Mutter Hedda',daemmerung:'Schwester Nyra'};
const FQ_ORT={orden:'Bruder Benedikt in der Sonnenburg',kreis:'Mutter Hedda im Kräutergarten',daemmerung:'Schwester Nyra in den Ruinen von Kessel'};
const FQ={
 o1:{fac:'orden',ch:2,t:'Geleit für die Siedler',wo:'Grenzweg, Wagenzug im Süden'},
 o2:{fac:'orden',ch:2,t:'Der Deserteur',wo:'Irrmoor, im Norden'},
 o3:{fac:'orden',ch:3,t:'Das Verhör',wo:'Weidenau, bei Witwe Gesa'},
 k1:{fac:'kreis',ch:2,t:'Mondwurzeln',wo:'Nebelwald, drei Wurzeln'},
 k2:{fac:'kreis',ch:2,t:'Die Familie im Nebel',wo:'Kräutergarten, dann der Posten am Grenzweg'},
 k3:{fac:'kreis',ch:3,t:'Der Hain der ersten Wurzel',wo:'Nebelwald, ganz im Norden'},
 d1:{fac:'daemmerung',ch:2,t:'Schwarzes Glas',wo:'Ruinen von Kessel, drei Scherben'},
 d2:{fac:'daemmerung',ch:2,t:'Das geweihte Siegel',wo:'Archiv unter der Kathedrale, hinten rechts'},
 d3:{fac:'daemmerung',ch:3,t:'Das Ritual',wo:'Irrmoor, in der Mitte'}};
const FQ_REIHE={orden:['o1','o2','o3'],kreis:['k1','k2','k3'],daemmerung:['d1','d2','d3']};
const fq=id=>(S&&S.flags['fq_'+id])||0;
const fqSet=(id,n)=>{S.flags['fq_'+id]=n;save()};
const fqAktiv=()=>S&&!S.flags.route&&!S.flags.endB;
function fqEnde(fac){return fac==='daemmerung'&&S.flags.dEnde||fac==='orden'&&S.flags.oEnde}

async function fqGeber(fac){
  if(!fqAktiv()||fqEnde(fac))return;
  if(fac==='orden'&&S.flags.bund==='')return;// aus dem Orden ausgetreten
  const wer=FQ_GEBER[fac],reihe=FQ_REIHE[fac];
  // Erledigtes zuerst abgeben
  for(const id of reihe)if(fq(id)===2){await FQ_ABGABE[id]();if(fq(id)===2)fqSet(id,3);return}
  const offen=reihe.find(id=>fq(id)===1);
  if(offen){await say(wer,`Noch offen: „${FQ[offen].t}“ – ${FQ[offen].wo}.`);return}
  const id=reihe.find(id=>!fq(id));if(!id)return;
  const b=bund();
  if(S.chap<FQ[id].ch){if(!b||b===fac)toast(`Der nächste Auftrag kommt in Kapitel ${FQ[id].ch}.`);return}
  if(b&&b!==fac){await say(wer,fac==='orden'?'Ihr habt Euch anderen angeschlossen, Kael. Für Euch habe ich keine Aufträge mehr.':fac==='kreis'?'Du gehst jetzt einen anderen Weg, Kael. Ich bitte dich um nichts mehr.':'Du hast dich entschieden. Gegen die Nacht. Geh.');return}
  if(fac==='orden'&&ruf('ruf_orden')<0){await say(wer,'Man erzählt sich Dinge über Euch. Ich gebe Euch keine Aufträge, bis das Licht wieder auf Euch scheint.');return}
  if(fac==='kreis'&&ruf('ruf_kreis')<0){await say(wer,'Ich kann dir nichts anvertrauen, Kael. Noch nicht.');return}
  await FQ_ANGEBOT[id]();
  if(await ask(`Auftrag: ${FQ[id].t}`,['Annehmen','Später'])!==0){await say(wer,fac==='orden'?'Wie Ihr wollt. Das Licht wartet nicht ewig.':fac==='kreis'?'Die Wurzeln haben Geduld. Ich auch.':'Die Nacht kommt so oder so.');return}
  fqSet(id,1);sfx('ok');toast(gT('Neuer Auftrag: ')+gT(FQ[id].t));
  if(!S.flags.h_fq){S.flags.h_fq=1;await info(`<h3>${gT('Aufträge der drei Seiten')}</h3><p>${gT('Bruder Benedikt, Mutter Hedda und Schwester Nyra haben je drei Aufträge. Sie kommen nacheinander und verändern Kaels Ruf.')}</p><p>${gT('Offene Aufträge stehen im Menü unter „Ziele“. Wer sich einem Bund anschließt, bekommt von den anderen beiden Seiten keine neuen Aufträge mehr.')}</p>`)}
  save();
}

/* ---------- Angebote ---------- */
const Be=t=>say('Bruder Benedikt',t),He=t=>say('Mutter Hedda',t),Ny=t=>say('Schwester Nyra',t);
const FQ_ANGEBOT={
 o1:async()=>{await Be('Kael. Ein Wagenzug mit Siedlern steht am Grenzweg im Süden. Treue Familien aus dem Kernland, unterwegs in ihre neuen Häuser.');
  await Be('Letzte Nacht wurden sie von Schatten angefallen. Echten Schatten. Geleitet sie sicher bis Weidenau.')},
 o2:async()=>{await Be('Ein junger Ritter ist geflohen. Emmerich. Er hat sein Siegel weggeworfen und ist ins Irrmoor gelaufen.');
  await Be('Bringt ihn zurück, Kael. Ein Ritter ohne Siegel ist eine offene Tür für die Dunkelheit.')},
 o3:async()=>{await Be('In Weidenau lebt eine Witwe. Gesa. Sie schläft in einem Stall. Man sagt, sie hängt Wurzeln an die Tür.');
  await Be('Der Inquisitor wartet bei ihr auf einen Zeugen. Ein Siegelträger sieht, was andere nicht sehen. Bezeugt, was Ihr seht.');
  if(has('lyra'))await Ly('Wurzeln an der Tür. Dafür braucht man jetzt einen Zeugen?')},
 k1:async()=>{await He('Ich brauche Mondwurzeln. Drei Stück. Sie wachsen im Nebelwald, dort, wo jemand gestorben ist und keiner geweint hat.');
  await He('Bring sie mir. Dann erzähle ich dir, was der Orden über die echten Schatten nicht weiß.')},
 k2:async()=>{await He('Eine Familie versteckt sich hier im Garten. Die Linds. Ihr Haus in Weidenau gehört jetzt Siedlern.');
  await He('Am Grenzweg im Süden steht ein Ordensposten. Bring sie daran vorbei. Mit einem Ritter an der Seite fragt keiner nach.')},
 k3:async()=>{await He('Es ist Zeit, dass du den Hain siehst. Den Hain der ersten Wurzel. Ganz im Norden des Nebelwalds.');
  await He('Ich gehe voraus. Komm allein. Oder mit denen, denen du traust.')},
 d1:async()=>{await Nar('Zwischen den verkohlten Mauern sitzt eine junge Frau in violetter Kutte. Sie zeichnet ein Auge in die Asche.');
  await Ny('Ein Ritter des Lichts in Kessel. Wie mutig. Oder wie dumm. Ich bin Nyra. Ich höre der Nacht zu.');
  await Ny('In den Ruinen liegt schwarzes Glas. Drei große Scherben. Bring sie mir, und ich erzähle dir, woraus sie gemacht sind.')},
 d2:async()=>{await Ny('Unter der Kathedrale in Aurenhall liegt ein Kasten mit Siegeln. Geweihten Siegeln, wie deins.');
  await Ny('Hol mir eins. Hinten rechts im Archiv. Ich will sehen, was sie damit gemacht haben.');
  if(has('cassian'))await say('Cassian','Kael, das ist Diebstahl am Orden. Das könnt Ihr nicht ernst meinen.')},
 d3:async()=>{await Ny('Bei Neumond rufen wir sie. Die Mondlose. Die Herrin der Toten, um die keiner weint.');
  await Ny('Komm ins Irrmoor, in die Mitte. Sieh es dir an. Oder halt uns auf. Hauptsache, du siehst hin.');
  if(has('lyra'))await Ly('Kael... die Mondlose. Imperia hat auch zu ihr gebetet.')}
};

/* ---------- Die Aufträge selbst ---------- */
async function fqWagen(){
  await Nar('Ein Wagenzug steht schief am Wegrand. Ein Rad ist gebrochen. Siedler drängen sich um ein kleines Feuer.');
  await say('Siedlerin','Ritter! Dem Licht sei Dank. Sie kommen jede Nacht. Kalt wie Brunnenwasser.');
  const r=await battle(['nachtmahr','schatten','schatten'],{noFlee:1,intro:'Echte Schatten fallen über den Wagenzug her!'});
  if(r!=='win')return;
  await say('Siedlerin','Ihr habt uns gerettet. Bis Weidenau schaffen wir es jetzt allein. Die Häuser sollen schon eingerichtet sein.');
  await Nar('Auf dem Wagen liegt eine Wiege. In das Holz ist ein Name geschnitzt: „Für Mira. Weidenau.“');
  if(has('brann'))await Br('Die Wiege ist nicht neu. Die hat schon ein Kind geschaukelt. Ein anderes.');
  if(has('cassian'))await say('Cassian','Sie haben sie sicher gekauft, Kael. Ganz sicher.');
  if(S.seal)await addRiss('wagen');
  fqSet('o1',2);
}
async function fqDeserteur(){
  await Nar('Zwischen den Binsen kauert ein junger Mann in einer verschlammten Ordensrüstung. Er zittert.');
  if(S.seal)await Nar('Das Siegel zeigt ihn als Schatten. Aber der Schatten hält die Hände über den Kopf.');
  await say('Emmerich','Bitte nicht! Ich gehe nicht zurück. Ich kann nicht.');
  await say('Emmerich','Ich habe meinen Bruder im Siegel gesehen. Bei den Geflohenen im Nebelwald. Als Schatten. Er war Bäcker, Kael. Er hat Brot gebacken.');
  await say('Emmerich','Ich habe auf ihn gezielt. Erst als er meinen Namen gerufen hat, habe ich verstanden. Da war es zu spät.');
  const r=await ask('Was geschieht mit Emmerich?',['Zurück nach Aurenhall bringen','Laufen lassen']);
  if(r===0){
    await say('Emmerich','Dann nicht ohne Kampf. Lieber sterbe ich hier im Moor!');
    if(await battle(['ritter'],{noFlee:1,intro:'Emmerich zieht sein Schwert!'})!=='win')return;
    S.flags.desert=1;await Nar('Emmerich lässt das Schwert fallen. Kael fesselt ihm die Hände. Er wehrt sich nicht mehr.');
    if(has('lyra'))await Ly('Er hat seinen Bruder getötet, Kael. Mit deinem Siegel vor den Augen. Und wir bringen ihn zum Henker.')}
  else{S.flags.desert=2;
    await say('Emmerich','Danke. Ich... ich gehe nach Süden. Ans Meer. Dort gibt es keine Siegel.');
    await Nar('Emmerich verschwindet im Nebel. Im Schlamm liegt sein Siegel, mit einem Riss quer durch die Sonne.');
    if(S.seal)await addRiss('deserteur')}
  fqSet('o2',2);
}
async function fqVerhoer(){
  await Nar('Vor dem Stall, in dem die Witwe Gesa schläft, steht ein Inquisitor in roter Kutte. Gesa steht in der Stalltür, die Hände um ein Bündel Wurzeln.');
  await say('Inquisitor','Ritter Kael. Endlich. Seht sie an, mit Eurem Siegel. Und sagt mir, was Ihr seht.');
  await say('Witwe Gesa','Es sind Wurzeln für meinen Mann, Ritter. Er liegt hinter unserem Haus. Ich will nur, dass er nicht vergessen wird.');
  if(S.seal)await Nar('Das Siegel zeigt Gesa als Schatten. Aber der Schatten weint.');
  const r=await ask('Der Inquisitor wartet auf Kaels Zeugnis.',['Gegen Gesa aussagen','Für Gesa lügen','Den Inquisitor fortjagen']);
  if(r===0){S.flags.gesaV=1;addRuf('ruf_orden',2);addRuf('ruf_kreis',-1);
    await K('Ich sehe einen Schatten. Sie gehört zum Schattenglauben.');
    await say('Inquisitor','Danke, Ritter. Das Licht vergisst keine Treue.');
    await Nar('Zwei Ordensritter führen Gesa ab. Die Wurzeln fallen in den Staub.');
    if(has('brann'))await Br('Und das nennst du Licht, Kael?')}
  else if(r===1){S.flags.gesaV=2;addRuf('ruf_orden',-1);addRuf('ruf_kreis',1);
    await K('Ich sehe eine alte Frau mit Unkraut in der Hand. Nichts weiter.');
    await say('Inquisitor','...Wie Ihr meint. Ich werde Bruder Benedikt berichten, was Ihr gesehen habt.');
    await say('Witwe Gesa','Ihr habt gelogen. Für mich. Warum?');
    if(S.seal)await addRiss('verhoer')}
  else{
    await K('Geh. Lass die Frau in Ruhe.');
    await say('Inquisitor','Ihr wagt es? Ketzer! Ritter, zu mir!');
    if(await battle(['inquis','ritter'],{noFlee:1,intro:'Der Inquisitor ruft die Wachen!'})!=='win')return;
    S.flags.gesaV=3;addRuf('ruf_orden',-2);addRuf('ruf_kreis',2);
    await say('Witwe Gesa','Jetzt kommen sie wieder. Mit mehr Männern. Aber heute Nacht schlafe ich in meinem Stall und nicht in ihrem Kerker. Danke.');
    if(S.seal)await addRiss('verhoer')}
  fqSet('o3',2);
}
async function fqWurzel(n){
  const f=S.flags;f['mw'+n]=1;const k=[1,2,3].filter(i=>f['mw'+i]).length;
  await Nar('Unter einem Stein wächst eine silbrige Wurzel. Sie glimmt im Dunkeln wie ein Stück Mond.');
  toast(gT(`Mondwurzel ${k}/3`));
  if(k===3){
    await Nar('Als Kael die letzte Wurzel zieht, wird es kalt. Aus dem Boden steigen Gestalten ohne Gesicht.');
    if(await battle(['schatten','nachtmahr','schatten'],{noFlee:1,intro:'Die Toten wollen ihre Wurzeln behalten!'})!=='win'){f['mw'+n]=0;return}
    fqSet('k1',2);await Nar('Drei Mondwurzeln. Hedda wartet im Kräutergarten.')}
  save();
}
async function fqFamilie(){
  const f=S.flags;
  if(f.famMit)return say('Vater Lind','Wir folgen dir, Ritter. Zum Posten im Süden des Grenzwegs.');
  await Nar('Hinter den Kräuterbeeten kauert eine Familie. Ein Mann, eine Frau, zwei Kinder mit großen Augen.');
  if(S.seal)await Nar('Das Siegel zeigt vier Schatten. Der kleinste hält einen Holzvogel.');
  await say('Vater Lind','Hedda sagt, Ihr bringt uns am Posten vorbei. Wir wollen nur an die Küste. Meine Schwester lebt dort.');
  f.famMit=1;save();
}
async function fqPosten(){
  const f=S.flags;
  await Nar('Ein Ordensposten versperrt den Weg nach Süden. Ein Ritter und ein Inquisitor prüfen jeden Wagen.');
  await say('Inquisitor','Ritter Kael. Wer sind die Leute hinter Euch?');
  if(S.seal)await Nar('Die Wachen sehen eine müde Familie. Das Siegel zeigt Kael vier Schatten.');
  const r=await ask('Der Inquisitor wartet.',['Bestechen (200 Gold)','Kämpfen','Die Familie ausliefern']);
  if(r===0&&S.gold<200){await Nar('Kael hat nicht genug Gold.');return}
  if(r===0){S.gold-=200;await K('Meine Begleiter. Und das hier ist für Eure Mühe.');await say('Inquisitor','...Gute Reise, Ritter.');f.fam=1}
  else if(r===1){
    if(await battle(['ritter','inquis'],{noFlee:1,intro:'Kael zieht {das Schwert|die Sense} gegen den Ordensposten!'})!=='win')return;
    addRuf('ruf_orden',-1);f.fam=2}
  else{f.fam=3;addRuf('ruf_kreis',-2);addRuf('ruf_orden',1);
    await K('Flüchtlinge aus Weidenau. Nehmt sie mit.');
    await say('Vater Lind','Nein! Hedda hat gesagt, Ihr seid anders!');
    await Nar('Die Ritter führen die Familie ab. Der kleine Holzvogel bleibt im Gras liegen.');
    fqSet('k2',2);return}
  await say('Vater Lind','Danke, Ritter. Wir werden Euren Namen nicht vergessen. Auch wenn wir ihn nicht laut sagen dürfen.');
  if(S.seal)await addRiss('flucht');
  fqSet('k2',2);
}
async function fqHain(){
  const f=S.flags;
  await Nar('Ganz im Norden des Nebelwalds stehen sieben alte Steine im Kreis. In der Mitte wächst eine Wurzel, dick wie ein Baumstamm.');
  await He('Der Hain der ersten Wurzel. Hier hat alles angefangen. Auch dein Siegel.');
  await K('Mein Siegel? Das hat der Orden geschmiedet.');
  await He('Den Rahmen, ja. Den Stein in der Mitte haben wir geschnitten. Vor dreihundert Jahren. Er sollte die Toten zeigen. Die, um die keiner weint.');
  await He('Wer sie sieht, kann um sie weinen. Und wer beweint wird, findet Ruhe. So war es gedacht.');
  await He('Dann hat der Orden die Steine neu geweiht. Jetzt zeigen sie nicht mehr die Toten. Sondern jeden, den der Orden tot sehen will.');
  await He('Eine Frau kam früher oft hierher. Sie hat hier gesungen. Livia hieß sie. Sie hatte deine Augen.');
  await He('Sie war die Letzte, die noch für die Toten gesungen hat. Die Toten hatten sie gern. Zu gern. Eines Tages kam sie nicht mehr.');
  if(!f.wiegenlied){await He('Ihr Lied geht so:');await say('Mutter Hedda',LIED);f.wiegenlied=1;await K('...Das kenne ich. Ich weiß nicht, woher. Aber ich kenne es.')}
  else await K('Das Lied. Sie hat das Lied gesungen.');
  if(typeof waHain==='function')await waHain();
  if(S.seal)await addRiss('hain');
  await Nar('Fackeln zwischen den Bäumen. Rote Kutten. Die Inquisition hat euch verfolgt.');
  await say('Inquisitor','Der Hain des Schattenglaubens! Brennt ihn nieder!');
  if(await battle(['inquis','ritter','inquis'],{noFlee:1,intro:'Die Inquisition greift den Hain an!'})!=='win')return;
  addRuf('ruf_orden',-1);addRuf('ruf_kreis',1);
  await He('Der Hain steht noch. Dank dir. Nimm das hier. Ein Reif aus der ersten Wurzel. Er erinnert sich an alle, die du verloren hast.');
  await gainGear('wurzelreif','Erhalten');
  fqSet('k3',3);
}
async function fqGlas(n){
  const f=S.flags;f['sg'+n]=1;const k=[1,2,3].filter(i=>f['sg'+i]).length;
  await Nar('In der Asche liegt eine Scherbe aus schwarzem Glas. An einer Kante hängt noch ein Stück Fensterrahmen.');
  toast(gT(`Schwarzes Glas ${k}/3`));
  if(k===3){await Nar('Drei Scherben. Sie sind schwer und seltsam warm.');
    if(S.seal)await addRiss('glas');
    fqSet('d1',2)}
  save();
}
async function fqSiegel(){
  const f=S.flags;
  await Nar('Hinter einem Regal steht ein eisenbeschlagener Kasten. Darin liegen Siegel, Dutzende. Jedes trägt einen Zettel: „Zweite Weihe“.');
  await Nar('Ganz unten liegt ein älteres Siegel. Eingraviert: „Magnus. Erste Weihe. Im Jahr vor der Mondlosen.“');
  await K('Magnus? Der Feldherr des Königs? Er hat ein Siegel getragen... Und wozu braucht ein Siegel eine zweite Weihe?');
  if(S.seal)await addRiss('weihe');
  const r=await ask('Was tut Kael mit dem Siegel?',['Für Nyra mitnehmen','Liegen lassen und den Orden warnen']);
  if(r===1){f.dEnde=1;addRuf('ruf_orden',1);addRuf('kontakt_daemmerung',-1);
    await Nar('Kael schließt den Kasten und meldet dem Archivpriester, dass die Dämmerung hinter den Siegeln her ist.');
    await say('Archivpriester','Danke, Ritter. Wir stellen eine Wache auf.');fqSet('d2',3);return}
  await Nar('Kael steckt das alte Siegel ein. Schritte im Gang!');
  if(await battle(['inquis','ritter'],{noFlee:1,intro:'Die Wache des Archivs hat euch gesehen!'})!=='win')return;
  fqSet('d2',2);
}
async function fqRitual(){
  const f=S.flags;
  await Nar('In der Mitte des Moors brennt ein Kreis aus schwarzem Glas. Kultisten knien darin und singen ohne Worte.');
  await Ny('Du bist gekommen. Hör zu. Sie antwortet.');
  await Nar('Aus dem Nebel kommt eine Stimme. Eine Frauenstimme, kalt und sehr müde.');
  await say('Stimme aus dem Nebel','Mein Licht... Bist du das? Sie haben dich mir genommen. Drei Tage warst du alt.');
  if(!f.wiegenlied){await say('Stimme aus dem Nebel',LIED);f.wiegenlied=1}
  await K('...Wer bist du?');
  if(S.seal)await addRiss('ritual');
  if(has('wolf'))await No('*stellt sich vor Kael und knurrt den Nebel an. Dann winselt er*','traurig');
  const r=await ask('Die Kultisten singen lauter. Der Nebel wird dichter.',['Das Ritual stören','Weiter zuhören']);
  if(r===0){
    await Ny('Nein! Nicht jetzt! Sie war so nah!');
    if(await battle(['kultist','kultistin','nachtmahr'],{noFlee:1,intro:'Kael stürmt in den Glaskreis!'})!=='win')return;
    f.ritual=1;addRuf('ruf_orden',1);addRuf('kontakt_daemmerung',-1);
    await Nar('Der Glaskreis zerspringt. Die Stimme verstummt mitten im Lied. Nyra ist im Nebel verschwunden.');
    S.items.aether=(S.items.aether||0)+3;toast(gT('3 Äther gefunden'))}
  else{f.ritual=2;addRuf('kontakt_daemmerung',1);
    await say('Stimme aus dem Nebel','Komm zu mir, wenn das Siegel bricht. Ich warte. Ich habe immer gewartet.');
    await Nar('Der Nebel zieht sich zurück. Im Glaskreis liegt eine Scherbe, die das Mondlicht festhält.');
    await Ny('Sie hat mit dir gesprochen. Mit dir! Nimm das. Es gehört jetzt dir.');
    await gainGear('nachtglas','Erhalten')}
  fqSet('d3',3);
}

/* ---------- Abgabe beim Auftraggeber ---------- */
const FQ_ABGABE={
 o1:async()=>{await Be('Der Wagenzug ist in Weidenau angekommen. Er ist der erste von vielen. Dreihundert Familien warten noch auf ihr neues Haus. Gut gemacht.');
  S.gold+=250;toast('250 Gold');addRuf('ruf_orden',1)},
 o2:async()=>{if(S.flags.desert===1){await Be('Emmerich wird morgen vor dem Tor gehängt. So ist Ordnung, Kael. Ordnung ist Gnade für alle anderen.');addRuf('ruf_orden',1);
    if(has('lyra'))await Ly('Gnade. Für alle anderen.')}
  else{await K('Das Moor hat ihn geholt. Ich habe nur sein Siegel gefunden.');await Be('...Das Moor. Natürlich. Möge das Licht ihm gnädig sein.')}
  S.gold+=200;toast('200 Gold')},
 o3:async()=>{const v=S.flags.gesaV;
  if(v===1){await Be('Der Inquisitor lobt Euch. Ein Ritter, der sieht, was gesehen werden muss. Nehmt diese Klinge. Sie wurde für die Treuesten geschmiedet.');await gainGear('ordensklinge','Erhalten')}
  else if(v===2){await Be('Der Inquisitor sagt, Ihr hättet nichts gesehen. Seltsam. Ein Siegelträger, der nichts sieht.');await Be('Geht, Kael. Und betet, dass Euer Siegel klarer wird.');S.flags.oEnde=1}
  else{await Be('Ihr habt einen Inquisitor angegriffen. Für eine Ketzerin. Verlasst die Kapelle, bevor ich die Wachen rufe.');S.flags.oEnde=1}},
 k1:async()=>{await He('Drei Mondwurzeln. Danke. Jetzt hör zu.');
  await He('Die echten Schatten sind keine Dämonen. Es sind die Toten, um die keiner weint. Wer vergessen wird, wird kalt. Und wer kalt ist, wird hungrig.');
  await He('Eine Mondwurzel auf einem Grab, und jemand erinnert sich. Dann finden sie Ruhe. Mehr braucht es nicht. Kein Feuer. Kein Siegel.');
  if(S.seal)await addRiss('wurzel');
  S.items.aether=(S.items.aether||0)+2;toast(gT('2 Äther erhalten'));addRuf('ruf_kreis',1)},
 k2:async()=>{if(S.flags.fam===3){await He('Die Linds sind im Kerker des Ordens. Ich habe dir vertraut, Kael.');await He('Geh. Und komm nicht wieder, bevor du weißt, wer du bist.');S.flags.kEnde=1;return}
  await He('Die Linds sind an der Küste. Die Kinder haben mir einen Holzvogel geschickt. Danke, Kael.');
  S.items.trank=(S.items.trank||0)+3;toast(gT('3 Heiltränke erhalten'));addRuf('ruf_kreis',1)},
 d1:async()=>{await Ny('Drei Scherben. Weißt du, was das ist? Fensterglas. Glas schmilzt nur, wenn ein Feuer sehr heiß ist. Und sehr lange brennt.');
  await Ny('Die Leute in Kessel haben in ihren Häusern gewartet, bis es vorbei war. Es war nicht vorbei.');
  await Ny('Die Mondlose sammelt die Toten, die keiner beweint. Wir sammeln ihr Glas. Damit jemand an sie denkt.');
  S.items.aether=(S.items.aether||0)+2;toast(gT('2 Äther erhalten'));addRuf('kontakt_daemmerung',1)},
 d2:async()=>{await Ny('Magnus. Erste Weihe. Im Jahr vor der Mondlosen. Weißt du, was das heißt?');
  await Ny('Vorher log nur eine Handvoll Siegel. Alle anderen zeigten die Toten. Dann sah Magnus die Mondlose. Und danach bekam jeder Ritter eines, das lügt.');
  await K('Du lügst.');await Ny('Dann sieh dir dein eigenes Siegel an. Und zähl die Risse.');
  S.gold+=300;toast('300 Gold');addRuf('kontakt_daemmerung',1)}
};
// Hedda weist den Verrat zurück
{const alt=fqEnde;fqEnde=function(fac){return alt(fac)||fac==='kreis'&&S.flags.kEnde}}

/* ---------- Auftraggeber an die alten Figuren hängen ---------- */
{const alt=talkBenedikt;talkBenedikt=async function(){const war=S.flags.benedikt;await alt();if(war&&S.chap>=2)await fqGeber('orden')}}
{const alt=talkHedda;talkHedda=async function(){const war=S.flags.hedda;await alt();if(war&&S.flags.kreisHilfe)await fqGeber('kreis')}}
async function talkNyra(){
  const f=S.flags;
  if(f.dEnde)return Ny('Du hast uns verraten, Ritter. Die Nacht vergisst das nicht.');
  if(!f.nyra){f.nyra=1;if(f.daemAuge)await Ny('Du trägst unser Auge. Gut. Dann kannst du auch zuhören.');else await Ny('Du hast unser Auge verbrannt. Und trotzdem bist du hier. Interessant.')}
  const alles=fq('d3')===3;
  await fqGeber('daemmerung');
  if(f.dEnde)return;
  if(S.chap>=3&&(bund()==='daemmerung'||ruf('kontakt_daemmerung')>=BUND_MIN))await bundWahl('daemmerung','Schwester Nyra');
  else if(alles)await Ny('Die Nacht ist still heute. Bleib, wenn du willst.');
}

/* ---------- Figuren auf den Karten ---------- */
function fraktionEnts(){
  const a=[],f=S.flags;if(!fqAktiv())return a;
  const m=S.map;
  if(m==='kessel'&&f.kdaem&&S.chap>=2&&!f.dEnde)a.push({id:'nyra',x:18,y:4,look:'kultistin',shadow:S.seal,talk:talkNyra});
  if(m==='feld'&&fq('o1')===1)a.push({id:'fqwagen',x:20,y:15,look:'siedlerin',talk:fqWagen});
  if(m==='feld'&&fq('k2')===1&&f.famMit)a.push({id:'fqposten',x:15,y:17,look:'inquis',shadow:S.seal,talk:fqPosten});
  if(m==='moor'&&fq('o2')===1)a.push({id:'fqemmerich',x:10,y:4,look:'ritter',shadow:S.seal,talk:fqDeserteur});
  if(m==='moor'&&fq('d3')===1)a.push({id:'fqritual',x:10,y:11,look:'kultistin',shadow:S.seal,talk:fqRitual});
  if(m==='dorf'&&fq('o3')===1)a.push({id:'fqinquis',x:14,y:5,look:'inquis',shadow:S.seal,talk:fqVerhoer});
  if(m==='garten'&&fq('k2')===1&&!f.famMit)a.push({id:'fqlind',x:15,y:9,look:'fluechtling',shadow:S.seal,talk:fqFamilie});
  if(m==='wald'&&fq('k1')===1)[[9,2],[19,6],[13,16]].forEach(([x,y],i)=>{if(!f['mw'+(i+1)])a.push({id:'fqmw'+(i+1),x,y,item:1,talk:()=>fqWurzel(i+1)})});
  if(m==='wald'&&fq('k3')===1)a.push({id:'fqhain',x:13,y:2,look:'hedda',talk:fqHain});
  if(m==='kessel'&&fq('d1')===1)[[2,4],[15,9],[23,12]].forEach(([x,y],i)=>{if(!f['sg'+(i+1)])a.push({id:'fqsg'+(i+1),x,y,item:1,talk:()=>fqGlas(i+1)})});
  if(m==='archiv'&&fq('d2')===1)a.push({id:'fqkasten',x:17,y:1,item:1,talk:fqSiegel});
  return a;
}

/* ---------- Ziele im Menü ---------- */
// Wohin der Pfeil zeigt, wenn ein Auftrag verfolgt wird
const FQ_ZURUECK={orden:{map:'burg',id:'benedikt'},kreis:{map:'garten',id:'hedda'},daemmerung:{map:'kessel',id:'nyra'}};
function fqZiel(id){
  const f=S.flags,n=p=>[1,2,3].find(i=>!f[p+i])||1;
  return{o1:{map:'feld',id:'fqwagen'},o2:{map:'moor',id:'fqemmerich'},o3:{map:'dorf',id:'fqinquis'},k1:{map:'wald',id:'fqmw'+n('mw')},
    k2:f.famMit?{map:'feld',id:'fqposten'}:{map:'garten',id:'fqlind'},k3:{map:'wald',id:'fqhain'},d1:{map:'kessel',id:'fqsg'+n('sg')},d2:archivZiel('fqkasten'),d3:{map:'moor',id:'fqritual'}}[id]||null;
}
// Ins Archiv kommt man nur über den Erzbischof in Aurenhall
const archivZiel=id=>S.map==='archiv'?{map:'archiv',id}:{map:'stadt',id:'bischof'};
function fqSide(){
  const s=[];if(!S||!fqAktiv())return s;
  for(const id in FQ){const q=FQ[id],st=fq(id);
    if(st===1)s.push(nz('fq_'+id,`${BUND_N[q.fac]}: „${q.t}“ – ${q.wo}.`+(id==='k2'&&S.flags.famMit?' Die Familie folgt dir.':''),fqZiel(id)));
    else if(st===2)s.push(nz('fq_'+id,`${BUND_N[q.fac]}: „${q.t}“ erledigt – zurück zu ${FQ_ORT[q.fac]}.`,FQ_ZURUECK[q.fac]))}
  return s;
}

/* ---------- Tagebuch ---------- */
TB.push(
 {k:'fqOrden',w:f=>f.fq_o1>=2,n:'Aufträge des Ordens',t:[
  'Bruder Benedikt gibt mir Aufträge. Siedler geleiten, Deserteure fangen. Endlich Arbeit, bei der man weiß, wer der Feind ist.',
  'Für Bruder Benedikt habe ich Siedler nach Weidenau gebracht. Auf ihrem Wagen stand eine Wiege mit einem fremden Namen. Ich habe nicht gefragt.',
  'Die Siedler schlafen in den Betten von Weidenau. Ich habe sie hingebracht. Benedikt nennt das Ordnung. Ich nenne es inzwischen anders.']},
 {k:'fqKreis',w:f=>f.fq_k1>=2,n:'Mutter Heddas Wurzeln',t:[
  'Hedda lässt mich Wurzeln sammeln. Ketzerkram. Aber sie hat mir die Wahrheit über die Schatten versprochen, und ich will sie hören, bevor ich sie verurteile.',
  'Hedda sagt, die echten Schatten sind die Toten, um die keiner weint. Eine Wurzel auf dem Grab, und sie finden Ruhe. Kein Feuer nötig.',
  'Die echten Schatten sind die Vergessenen. Und ich habe in Weidenau dafür gesorgt, dass keiner mehr übrig war, der sich erinnert.']},
 {k:'fqDaemmerung',w:f=>f.fq_d1>=2,n:'Nyras schwarzes Glas',t:[
  'Eine Kultistin in Kessel sammelt Glas aus den Ruinen. Ich habe ihr geholfen, um sie besser zu verstehen. So sage ich es mir.',
  'Das schwarze Glas aus Kessel war einmal ein Fenster. Nyra sagt, die Leute haben drinnen gewartet. Ich weiß nicht, warum mir das nachgeht.',
  'Kessel hat gebrannt, bis das Glas schmolz. Die Leute haben drinnen gewartet. Wer hat das Feuer gelegt? Ich glaube, ich weiß es.']},
 {k:'fqHain',w:f=>f.fq_k3>=3,n:'Der Hain der ersten Wurzel',t:[
  'Im Hain der ersten Wurzel hat Hedda von einer Frau erzählt, die dort gesungen hat. Livia. Sie hatte meine Augen.']},
 {k:'fqRitual',w:f=>f.ritual,n:'Die Stimme im Moor',t:[
  'Im Irrmoor hat eine Stimme mich ihr Licht genannt. Drei Tage alt, sagt sie, war ich, als man mich ihr genommen hat. Ich habe niemandem davon erzählt.']}
);

/* ---------- Englisch ---------- */
I18N_P.push(['Der nächste Auftrag kommt in Kapitel {0}.','The next task comes in chapter {0}.'],['Auftrag: {0}','Task: {0}'],['{0}: „{1}“ – {2}.','{0}: “{1}” – {2}.'],['{0}: „{1}“ – {2}. Die Familie folgt dir.','{0}: “{1}” – {2}. The family is following you.'],['{0}: „{1}“ erledigt – zurück zu {2}.','{0}: “{1}” done – return to {2}.'],['Noch offen: „{0}“ – {1}.','Still open: “{0}” – {1}.'],['Mondwurzel {0}/3','Moonroot {0}/3'],['Schwarzes Glas {0}/3','Black glass {0}/3']);
for(const[de,en]of I18N_P.slice(-8)){const names=[];const src=de.split(/(\{\d+\})/).map(p=>{const m=/^\{(\d+)\}$/.exec(p);if(m){names.push(m[1]);return '([\\s\\S]+?)'}return p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('');I18N_RX.unshift({rx:new RegExp('^'+src+'$'),names,en})}
Object.assign(I18N_D,{
 'Eine Wiege mit einem Namen aus Weidenau. Auf einem Siedlerwagen.':'A cradle with a name from Weidenau. On a settler’s wagon.',
 'Er hat seinen Bruder im Siegel gesehen. Als Schatten. Sein Bruder war Bäcker.':'He saw his brother through the seal. As a shadow. His brother was a baker.',
 'Sie hat Wurzeln für ihren toten Mann aufgehängt. Mehr nicht.':'She hung roots for her dead husband. That’s all.',
 'Die Toten, um die keiner weint... In Weidenau war keiner mehr da, der weinen konnte.':'The dead nobody mourns... In Weidenau there was no one left to mourn.',
 'Die Wachen sehen eine Familie. Ich sehe Schatten. Einer von uns ist blind.':'The guards see a family. I see shadows. One of us is blind.',
 'Das erste Siegel sollte die Toten zeigen, damit man um sie weint. Was haben wir daraus gemacht?':'The first seal was meant to show the dead, so someone would mourn them. What did we turn it into?',
 'Das Glas war einmal ein Fenster. Sie haben drinnen gewartet.':'The glass was a window once. They waited inside.',
 'Zweite Weihe. Auf Befehl des Feldherrn. Das Siegel war nicht immer so.':'Second consecration. By order of the Marshal. The seal wasn’t always like this.',
 'Sie hat mich bei meinem Namen gerufen. Nicht Kael. Den anderen. Den, den ich vergessen habe.':'She called me by my name. Not Kael. The other one. The one I forgot.',
 'Ordensklinge':'Order Blade','Wurzelreif':'Root Circlet','Nachtglas':'Nightglass',
 'Bruder Benedikt':'Brother Benedikt','Mutter Hedda':'Mother Hedda','Schwester Nyra':'Sister Nyra','Hüterin Hedda':'Keeper Hedda',
 'Stimme aus dem Nebel':'Voice in the Mist','Vater Lind':'Father Lind','Witwe Gesa':'Widow Gesa','Archivpriester':'Archive Priest',
 'Geleit für die Siedler':'Escort for the Settlers','Grenzweg, Wagenzug im Süden':'Border Road, wagon train in the south',
 'Der Deserteur':'The Deserter','Irrmoor, im Norden':'Misty Bog, in the north',
 'Das Verhör':'The Hearing','Weidenau, bei Witwe Gesa':'Weidenau, at Widow Gesa’s house',
 'Mondwurzeln':'Moonroots','Nebelwald, drei Wurzeln':'Mistwood, three roots',
 'Die Familie im Nebel':'The Family in the Mist','Kräutergarten, dann der Posten am Grenzweg':'Herb Garden, then the checkpoint on the Border Road',
 'Der Hain der ersten Wurzel':'The Grove of the First Root','Nebelwald, ganz im Norden':'Mistwood, at the far north',
 'Schwarzes Glas':'Black Glass','Ruinen von Kessel, drei Scherben':'Ruins of Kessel, three shards',
 'Das geweihte Siegel':'The Consecrated Seal','Archiv unter der Kathedrale, hinten rechts':'Archive under the cathedral, at the back on the right',
 'Das Ritual':'The Ritual','Irrmoor, in der Mitte':'Misty Bog, in the middle',
 'Bruder Benedikt in der Sonnenburg':'Brother Benedikt at Sunhold Castle','Mutter Hedda im Kräutergarten':'Mother Hedda in the Herb Garden','Schwester Nyra in den Ruinen von Kessel':'Sister Nyra in the ruins of Kessel',
 'Ihr habt Euch anderen angeschlossen, Kael. Für Euch habe ich keine Aufträge mehr.':'You have joined others, Kael. I have no more work for you.',
 'Du gehst jetzt einen anderen Weg, Kael. Ich bitte dich um nichts mehr.':'You walk another path now, Kael. I won’t ask anything more of you.',
 'Du hast dich entschieden. Gegen die Nacht. Geh.':'You’ve made your choice. Against the night. Go.',
 'Man erzählt sich Dinge über Euch. Ich gebe Euch keine Aufträge, bis das Licht wieder auf Euch scheint.':'People say things about you. I’ll give you no work until the Light shines on you again.',
 'Ich kann dir nichts anvertrauen, Kael. Noch nicht.':'I can’t trust you with anything, Kael. Not yet.',
 'Annehmen':'Accept','Später':'Later',
 'Wie Ihr wollt. Das Licht wartet nicht ewig.':'As you wish. The Light won’t wait forever.',
 'Die Wurzeln haben Geduld. Ich auch.':'Roots are patient. So am I.','Die Nacht kommt so oder so.':'The night comes either way.',
 'Neuer Auftrag: ':'New task: ','Aufträge der drei Seiten':'Tasks from the three sides',
 'Bruder Benedikt, Mutter Hedda und Schwester Nyra haben je drei Aufträge. Sie kommen nacheinander und verändern Kaels Ruf.':'Brother Benedikt, Mother Hedda and Sister Nyra each have three tasks. They come one after another and change Kael’s standing.',
 'Offene Aufträge stehen im Menü unter „Ziele“. Wer sich einem Bund anschließt, bekommt von den anderen beiden Seiten keine neuen Aufträge mehr.':'Open tasks are listed in the menu under “Goals”. Whoever joins a faction gets no new tasks from the other two sides.',
 'Kael. Ein Wagenzug mit Siedlern steht am Grenzweg im Süden. Treue Familien aus dem Kernland, unterwegs in ihre neuen Häuser.':'Kael. A wagon train of settlers is stuck on the Border Road, in the south. Loyal families from the heartland, on their way to their new homes.',
 'Letzte Nacht wurden sie von Schatten angefallen. Echten Schatten. Geleitet sie sicher bis Weidenau.':'Last night shadows fell upon them. Real shadows. Escort them safely to Weidenau.',
 'Ein junger Ritter ist geflohen. Emmerich. Er hat sein Siegel weggeworfen und ist ins Irrmoor gelaufen.':'A young knight has fled. Emmerich. He threw away his seal and ran into the Misty Bog.',
 'Bringt ihn zurück, Kael. Ein Ritter ohne Siegel ist eine offene Tür für die Dunkelheit.':'Bring him back, Kael. A knight without a seal is an open door for the darkness.',
 'In Weidenau lebt eine Witwe. Gesa. Sie schläft in einem Stall. Man sagt, sie hängt Wurzeln an die Tür.':'A widow lives in Weidenau. Gesa. She sleeps in a barn. They say she hangs roots on the door.',
 'Der Inquisitor wartet bei ihr auf einen Zeugen. Ein Siegelträger sieht, was andere nicht sehen. Bezeugt, was Ihr seht.':'The inquisitor is waiting at her house for a witness. A seal bearer sees what others cannot. Bear witness to what you see.',
 'Wurzeln an der Tür. Dafür braucht man jetzt einen Zeugen?':'Roots on a door. That needs a witness now?',
 'Ich brauche Mondwurzeln. Drei Stück. Sie wachsen im Nebelwald, dort, wo jemand gestorben ist und keiner geweint hat.':'I need moonroots. Three of them. They grow in the Mistwood, wherever someone died and nobody wept.',
 'Bring sie mir. Dann erzähle ich dir, was der Orden über die echten Schatten nicht weiß.':'Bring them to me. Then I’ll tell you what the Order doesn’t know about the real shadows.',
 'Eine Familie versteckt sich hier im Garten. Die Linds. Ihr Haus in Weidenau gehört jetzt Siedlern.':'A family is hiding here in the garden. The Linds. Their house in Weidenau belongs to settlers now.',
 'Am Grenzweg im Süden steht ein Ordensposten. Bring sie daran vorbei. Mit einem Ritter an der Seite fragt keiner nach.':'There’s an Order checkpoint in the south of the Border Road. Get them past it. With a knight beside them, nobody asks questions.',
 'Es ist Zeit, dass du den Hain siehst. Den Hain der ersten Wurzel. Ganz im Norden des Nebelwalds.':'It’s time you saw the grove. The Grove of the First Root. At the far north of the Mistwood.',
 'Ich gehe voraus. Komm allein. Oder mit denen, denen du traust.':'I’ll go ahead. Come alone. Or with those you trust.',
 'Zwischen den verkohlten Mauern sitzt eine junge Frau in violetter Kutte. Sie zeichnet ein Auge in die Asche.':'Among the charred walls sits a young woman in a violet robe. She is drawing an eye in the ash.',
 'Ein Ritter des Lichts in Kessel. Wie mutig. Oder wie dumm. Ich bin Nyra. Ich höre der Nacht zu.':'A knight of the Light in Kessel. How brave. Or how stupid. I’m Nyra. I listen to the night.',
 'In den Ruinen liegt schwarzes Glas. Drei große Scherben. Bring sie mir, und ich erzähle dir, woraus sie gemacht sind.':'There’s black glass in the ruins. Three large shards. Bring them to me and I’ll tell you what they’re made of.',
 'Unter der Kathedrale in Aurenhall liegt ein Kasten mit Siegeln. Geweihten Siegeln, wie deins.':'Under the cathedral in Aurenhall there’s a chest of seals. Consecrated seals, like yours.',
 'Hol mir eins. Hinten rechts im Archiv. Ich will sehen, was sie damit gemacht haben.':'Bring me one. At the back of the archive, on the right. I want to see what they did to them.',
 'Kael, das ist Diebstahl am Orden. Das könnt Ihr nicht ernst meinen.':'Kael, that’s stealing from the Order. You can’t be serious.',
 'Bei Neumond rufen wir sie. Die Mondlose. Die Herrin der Toten, um die keiner weint.':'At the new moon we call her. The Moonless One. Lady of the dead nobody mourns.',
 'Komm ins Irrmoor, in die Mitte. Sieh es dir an. Oder halt uns auf. Hauptsache, du siehst hin.':'Come to the middle of the Misty Bog. Watch. Or stop us. As long as you look.',
 'Kael... die Mondlose. Imperia hat auch zu ihr gebetet.':'Kael... the Moonless One. Imperia prayed to her too.',
 'Ein Wagenzug steht schief am Wegrand. Ein Rad ist gebrochen. Siedler drängen sich um ein kleines Feuer.':'A wagon train stands crooked at the roadside. A wheel is broken. Settlers huddle around a small fire.',
 'Siedlerin':'Settler','Ritter! Dem Licht sei Dank. Sie kommen jede Nacht. Kalt wie Brunnenwasser.':'Knight! Thank the Light. They come every night. Cold as well water.',
 'Echte Schatten fallen über den Wagenzug her!':'Real shadows fall upon the wagon train!',
 'Ihr habt uns gerettet. Bis Weidenau schaffen wir es jetzt allein. Die Häuser sollen schon eingerichtet sein.':'You saved us. We can make it to Weidenau on our own now. They say the houses are already furnished.',
 'Auf dem Wagen liegt eine Wiege. In das Holz ist ein Name geschnitzt: „Für Mira. Weidenau.“':'There’s a cradle on the wagon. A name is carved into the wood: “For Mira. Weidenau.”',
 'Die Wiege ist nicht neu. Die hat schon ein Kind geschaukelt. Ein anderes.':'That cradle isn’t new. It’s rocked a child before. A different one.',
 'Sie haben sie sicher gekauft, Kael. Ganz sicher.':'I’m sure they bought it, Kael. Quite sure.',
 'Zwischen den Binsen kauert ein junger Mann in einer verschlammten Ordensrüstung. Er zittert.':'Among the reeds crouches a young man in muddy Order armor. He is shaking.',
 'Das Siegel zeigt ihn als Schatten. Aber der Schatten hält die Hände über den Kopf.':'The seal shows him as a shadow. But the shadow holds its hands over its head.',
 'Bitte nicht! Ich gehe nicht zurück. Ich kann nicht.':'Please, no! I’m not going back. I can’t.',
 'Ich habe meinen Bruder im Siegel gesehen. Bei den Geflohenen im Nebelwald. Als Schatten. Er war Bäcker, Kael. Er hat Brot gebacken.':'I saw my brother through the seal. Among the refugees in Mistwood. As a shadow. He was a baker, Kael. He baked bread.',
 'Ich habe auf ihn gezielt. Erst als er meinen Namen gerufen hat, habe ich verstanden. Da war es zu spät.':'I took aim at him. Only when he called my name did I understand. By then it was too late.',
 'Was geschieht mit Emmerich?':'What happens to Emmerich?','Zurück nach Aurenhall bringen':'Take him back to Aurenhall','Laufen lassen':'Let him go',
 'Dann nicht ohne Kampf. Lieber sterbe ich hier im Moor!':'Then not without a fight. I’d rather die here in the moor!',
 'Emmerich zieht sein Schwert!':'Emmerich draws his sword!',
 'Emmerich lässt das Schwert fallen. Kael fesselt ihm die Hände. Er wehrt sich nicht mehr.':'Emmerich drops his sword. Kael binds his hands. He doesn’t resist any more.',
 'Er hat seinen Bruder getötet, Kael. Mit deinem Siegel vor den Augen. Und wir bringen ihn zum Henker.':'He killed his brother, Kael. With a seal like yours before his eyes. And we’re taking him to the hangman.',
 'Danke. Ich... ich gehe nach Süden. Ans Meer. Dort gibt es keine Siegel.':'Thank you. I... I’ll go south. To the sea. There are no seals there.',
 'Emmerich verschwindet im Nebel. Im Schlamm liegt sein Siegel, mit einem Riss quer durch die Sonne.':'Emmerich vanishes into the mist. His seal lies in the mud, a crack running straight through the sun.',
 'Vor dem Stall, in dem die Witwe Gesa schläft, steht ein Inquisitor in roter Kutte. Gesa steht in der Stalltür, die Hände um ein Bündel Wurzeln.':'An inquisitor in a red robe stands outside the barn where Widow Gesa sleeps. Gesa stands in the barn door, her hands around a bundle of roots.',
 'Ritter Kael. Endlich. Seht sie an, mit Eurem Siegel. Und sagt mir, was Ihr seht.':'Sir Kael. At last. Look at her through your seal. And tell me what you see.',
 'Es sind Wurzeln für meinen Mann, Ritter. Er liegt hinter unserem Haus. Ich will nur, dass er nicht vergessen wird.':'These roots are for my husband, sir. He lies behind our house. I just don’t want him to be forgotten.',
 'Das Siegel zeigt Gesa als Schatten. Aber der Schatten weint.':'The seal shows Gesa as a shadow. But the shadow is weeping.',
 'Der Inquisitor wartet auf Kaels Zeugnis.':'The inquisitor waits for Kael’s testimony.',
 'Gegen Gesa aussagen':'Testify against Gesa','Für Gesa lügen':'Lie for Gesa','Den Inquisitor fortjagen':'Chase the inquisitor off',
 'Ich sehe einen Schatten. Sie gehört zum Schattenglauben.':'I see a shadow. She belongs to the shadow faith.',
 'Danke, Ritter. Das Licht vergisst keine Treue.':'Thank you, sir. The Light never forgets loyalty.',
 'Zwei Ordensritter führen Gesa ab. Die Wurzeln fallen in den Staub.':'Two Order knights lead Gesa away. The roots fall into the dust.',
 'Und das nennst du Licht, Kael?':'And you call that Light, Kael?',
 'Ich sehe eine alte Frau mit Unkraut in der Hand. Nichts weiter.':'I see an old woman holding some weeds. Nothing more.',
 '...Wie Ihr meint. Ich werde Bruder Benedikt berichten, was Ihr gesehen habt.':'...As you say. I’ll tell Brother Benedikt what you saw.',
 'Ihr habt gelogen. Für mich. Warum?':'You lied. For me. Why?',
 'Geh. Lass die Frau in Ruhe.':'Go. Leave the woman alone.',
 'Ihr wagt es? Ketzer! Ritter, zu mir!':'You dare? Heretic! Knights, to me!',
 'Der Inquisitor ruft die Wachen!':'The inquisitor calls the guards!',
 'Jetzt kommen sie wieder. Mit mehr Männern. Aber heute Nacht schlafe ich in meinem Stall und nicht in ihrem Kerker. Danke.':'Now they’ll come back. With more men. But tonight I sleep in my barn and not in their dungeon. Thank you.',
 'Unter einem Stein wächst eine silbrige Wurzel. Sie glimmt im Dunkeln wie ein Stück Mond.':'A silvery root grows under a stone. It glows in the dark like a piece of the moon.',
 'Mondwurzel':'Moonroot',
 'Als Kael die letzte Wurzel zieht, wird es kalt. Aus dem Boden steigen Gestalten ohne Gesicht.':'As Kael pulls the last root, it turns cold. Faceless figures rise from the ground.',
 'Die Toten wollen ihre Wurzeln behalten!':'The dead want to keep their roots!',
 'Drei Mondwurzeln. Hedda wartet im Kräutergarten.':'Three moonroots. Hedda is waiting in the Herb Garden.',
 'Wir folgen dir, Ritter. Zum Posten im Süden des Grenzwegs.':'We’ll follow you, sir. To the checkpoint in the south of the Border Road.',
 'Hinter den Kräuterbeeten kauert eine Familie. Ein Mann, eine Frau, zwei Kinder mit großen Augen.':'Behind the herb beds crouches a family. A man, a woman, two children with big eyes.',
 'Das Siegel zeigt vier Schatten. Der kleinste hält einen Holzvogel.':'The seal shows four shadows. The smallest is holding a wooden bird.',
 'Hedda sagt, Ihr bringt uns am Posten vorbei. Wir wollen nur an die Küste. Meine Schwester lebt dort.':'Hedda says you’ll get us past the checkpoint. We only want to reach the coast. My sister lives there.',
 'Ein Ordensposten versperrt den Weg nach Süden. Ein Ritter und ein Inquisitor prüfen jeden Wagen.':'An Order checkpoint blocks the road south. A knight and an inquisitor search every wagon.',
 'Ritter Kael. Wer sind die Leute hinter Euch?':'Sir Kael. Who are the people behind you?',
 'Die Wachen sehen eine müde Familie. Das Siegel zeigt Kael vier Schatten.':'The guards see a tired family. The seal shows Kael four shadows.',
 'Der Inquisitor wartet.':'The inquisitor waits.',
 'Bestechen (200 Gold)':'Bribe (200 gold)','Kämpfen':'Fight','Die Familie ausliefern':'Hand the family over',
 'Kael hat nicht genug Gold.':'Kael doesn’t have enough gold.',
 'Meine Begleiter. Und das hier ist für Eure Mühe.':'My companions. And this is for your trouble.',
 '...Gute Reise, Ritter.':'...Safe travels, sir.',
 'Kael zieht {das Schwert|die Sense} gegen den Ordensposten!':'Kael {draws his sword|raises her scythe} against the checkpoint!',
 'Flüchtlinge aus Weidenau. Nehmt sie mit.':'Refugees from Weidenau. Take them.',
 'Nein! Hedda hat gesagt, Ihr seid anders!':'No! Hedda said you were different!',
 'Die Ritter führen die Familie ab. Der kleine Holzvogel bleibt im Gras liegen.':'The knights lead the family away. The little wooden bird is left lying in the grass.',
 'Danke, Ritter. Wir werden Euren Namen nicht vergessen. Auch wenn wir ihn nicht laut sagen dürfen.':'Thank you, sir. We won’t forget your name. Even if we can’t say it out loud.',
 'Ganz im Norden des Nebelwalds stehen sieben alte Steine im Kreis. In der Mitte wächst eine Wurzel, dick wie ein Baumstamm.':'At the far north of the Mistwood, seven old stones stand in a circle. In the middle grows a root as thick as a tree trunk.',
 'Der Hain der ersten Wurzel. Hier hat alles angefangen. Auch dein Siegel.':'The Grove of the First Root. This is where it all began. Your seal too.',
 'Mein Siegel? Das hat der Orden geschmiedet.':'My seal? The Order forged it.',
 'Den Rahmen, ja. Den Stein in der Mitte haben wir geschnitten. Vor dreihundert Jahren. Er sollte die Toten zeigen. Die, um die keiner weint.':'The frame, yes. The stone in the middle, we cut. Three hundred years ago. It was meant to show the dead. The ones nobody mourns.',
 'Wer sie sieht, kann um sie weinen. Und wer beweint wird, findet Ruhe. So war es gedacht.':'Whoever sees them can mourn them. And whoever is mourned finds rest. That was the idea.',
 'Dann hat der Orden die Steine neu geweiht. Jetzt zeigen sie nicht mehr die Toten. Sondern jeden, den der Orden tot sehen will.':'Then the Order consecrated the stones anew. Now they no longer show the dead. They show anyone the Order wants dead.',
 'Eine Frau kam früher oft hierher. Sie hat hier gesungen. Livia hieß sie. Sie hatte deine Augen.':'A woman used to come here often. She sang here. Her name was Livia. She had your eyes.',
 'Ihr Lied geht so:':'Her song goes like this:',
 '...Das kenne ich. Ich weiß nicht, woher. Aber ich kenne es.':'...I know that. I don’t know where from. But I know it.',
 'Das Lied. Sie hat das Lied gesungen.':'The song. She sang the song.',
 'Fackeln zwischen den Bäumen. Rote Kutten. Die Inquisition hat euch verfolgt.':'Torches between the trees. Red robes. The Inquisition followed you.',
 'Der Hain des Schattenglaubens! Brennt ihn nieder!':'The grove of the shadow faith! Burn it down!',
 'Die Inquisition greift den Hain an!':'The Inquisition attacks the grove!',
 'Der Hain steht noch. Dank dir. Nimm das hier. Ein Reif aus der ersten Wurzel. Er erinnert sich an alle, die du verloren hast.':'The grove still stands. Thanks to you. Take this. A circlet from the first root. It remembers everyone you’ve lost.',
 'In der Asche liegt eine Scherbe aus schwarzem Glas. An einer Kante hängt noch ein Stück Fensterrahmen.':'A shard of black glass lies in the ash. A piece of window frame still clings to one edge.',
 'Drei Scherben. Sie sind schwer und seltsam warm.':'Three shards. They are heavy and strangely warm.',
 'Hinter einem Regal steht ein eisenbeschlagener Kasten. Darin liegen Siegel, Dutzende. Jedes trägt einen Zettel: „Zweite Weihe“.':'Behind a shelf stands an iron-bound chest. Inside lie seals, dozens of them. Each has a note: “Second consecration”.',
 'Ganz unten liegt ein älteres Siegel. Eingraviert: „Magnus. Erste Weihe. Im Jahr vor der Mondlosen.“':'At the very bottom lies an older seal. Engraved: “Magnus. First consecration. In the year before the Moonless One.”',
 'Das Siegel meines Vaters. Das erste. Bevor sie es... verändert haben.':'My father’s seal. The first one. Before they... changed it.',
 'Was tut Kael mit dem Siegel?':'What does Kael do with the seal?','Für Nyra mitnehmen':'Take it for Nyra','Liegen lassen und den Orden warnen':'Leave it and warn the Order',
 'Kael schließt den Kasten und meldet dem Archivpriester, dass die Dämmerung hinter den Siegeln her ist.':'Kael closes the chest and tells the archive priest that the Dusk is after the seals.',
 'Danke, Ritter. Wir stellen eine Wache auf.':'Thank you, sir. We’ll post a guard.',
 'Kael steckt das alte Siegel ein. Schritte im Gang!':'Kael pockets the old seal. Footsteps in the corridor!',
 'Die Wache des Archivs hat euch gesehen!':'The archive guard has seen you!',
 'In der Mitte des Moors brennt ein Kreis aus schwarzem Glas. Kultisten knien darin und singen ohne Worte.':'In the middle of the moor burns a circle of black glass. Cultists kneel inside it, singing without words.',
 'Du bist gekommen. Hör zu. Sie antwortet.':'You came. Listen. She’s answering.',
 'Aus dem Nebel kommt eine Stimme. Eine Frauenstimme, kalt und sehr müde.':'A voice comes out of the mist. A woman’s voice, cold and very tired.',
 'Mein Licht... Bist du das? Sie haben dich mir genommen. Drei Tage warst du alt.':'My light... Is that you? They took you from me. You were three days old.',
 '...Wer bist du?':'...Who are you?',
 '*stellt sich vor Kael und knurrt den Nebel an. Dann winselt er*':'*steps in front of Kael and growls at the mist. Then he whimpers*',
 'Die Kultisten singen lauter. Der Nebel wird dichter.':'The cultists sing louder. The mist grows thicker.',
 'Das Ritual stören':'Disrupt the ritual','Weiter zuhören':'Keep listening',
 'Nein! Nicht jetzt! Sie war so nah!':'No! Not now! She was so close!',
 'Kael stürmt in den Glaskreis!':'Kael storms into the glass circle!',
 'Der Glaskreis zerspringt. Die Stimme verstummt mitten im Lied. Nyra ist im Nebel verschwunden.':'The glass circle shatters. The voice falls silent mid-song. Nyra has vanished into the mist.',
 '3 Äther gefunden':'Found 3 ethers',
 'Komm zu mir, wenn das Siegel bricht. Ich warte. Ich habe immer gewartet.':'Come to me when the seal breaks. I’ll wait. I have always waited.',
 'Der Nebel zieht sich zurück. Im Glaskreis liegt eine Scherbe, die das Mondlicht festhält.':'The mist withdraws. In the glass circle lies a shard that holds the moonlight.',
 'Sie hat mit dir gesprochen. Mit dir! Nimm das. Es gehört jetzt dir.':'She spoke to you. To you! Take this. It’s yours now.',
 'Der Wagenzug ist in Weidenau angekommen. Er ist der erste von vielen. Dreihundert Familien warten noch auf ihr neues Haus. Gut gemacht.':'The wagon train has reached Weidenau. It is the first of many. Three hundred families are still waiting for their new homes. Well done.',
 '250 Gold':'250 gold','200 Gold':'200 gold','300 Gold':'300 gold',
 'Emmerich wird morgen vor dem Tor gehängt. So ist Ordnung, Kael. Ordnung ist Gnade für alle anderen.':'Emmerich will hang before the gate tomorrow. That is order, Kael. Order is mercy for everyone else.',
 'Gnade. Für alle anderen.':'Mercy. For everyone else.',
 'Das Moor hat ihn geholt. Ich habe nur sein Siegel gefunden.':'The moor took him. I only found his seal.',
 '...Das Moor. Natürlich. Möge das Licht ihm gnädig sein.':'...The moor. Of course. May the Light have mercy on him.',
 'Der Inquisitor lobt Euch. Ein Ritter, der sieht, was gesehen werden muss. Nehmt diese Klinge. Sie wurde für die Treuesten geschmiedet.':'The inquisitor praises you. A knight who sees what must be seen. Take this blade. It was forged for the most loyal.',
 'Der Inquisitor sagt, Ihr hättet nichts gesehen. Seltsam. Ein Siegelträger, der nichts sieht.':'The inquisitor says you saw nothing. Strange. A seal bearer who sees nothing.',
 'Geht, Kael. Und betet, dass Euer Siegel klarer wird.':'Go, Kael. And pray that your seal grows clearer.',
 'Ihr habt einen Inquisitor angegriffen. Für eine Ketzerin. Verlasst die Kapelle, bevor ich die Wachen rufe.':'You attacked an inquisitor. For a heretic. Leave the chapel before I call the guards.',
 'Drei Mondwurzeln. Danke. Jetzt hör zu.':'Three moonroots. Thank you. Now listen.',
 'Die echten Schatten sind keine Dämonen. Es sind die Toten, um die keiner weint. Wer vergessen wird, wird kalt. Und wer kalt ist, wird hungrig.':'The real shadows aren’t demons. They’re the dead nobody mourns. Whoever is forgotten grows cold. And whoever is cold grows hungry.',
 'Eine Mondwurzel auf einem Grab, und jemand erinnert sich. Dann finden sie Ruhe. Mehr braucht es nicht. Kein Feuer. Kein Siegel.':'A moonroot on a grave, and someone remembers. Then they find rest. That’s all it takes. No fire. No seal.',
 '2 Äther erhalten':'Received 2 ethers','3 Heiltränke erhalten':'Received 3 potions',
 'Die Linds sind im Kerker des Ordens. Ich habe dir vertraut, Kael.':'The Linds are in the Order’s dungeon. I trusted you, Kael.',
 'Geh. Und komm nicht wieder, bevor du weißt, wer du bist.':'Go. And don’t come back until you know who you are.',
 'Die Linds sind an der Küste. Die Kinder haben mir einen Holzvogel geschickt. Danke, Kael.':'The Linds have reached the coast. The children sent me a wooden bird. Thank you, Kael.',
 'Drei Scherben. Weißt du, was das ist? Fensterglas. Glas schmilzt nur, wenn ein Feuer sehr heiß ist. Und sehr lange brennt.':'Three shards. Do you know what this is? Window glass. Glass only melts when a fire is very hot. And burns for a very long time.',
 'Die Leute in Kessel haben in ihren Häusern gewartet, bis es vorbei war. Es war nicht vorbei.':'The people of Kessel waited in their houses until it was over. It wasn’t over.',
 'Die Mondlose sammelt die Toten, die keiner beweint. Wir sammeln ihr Glas. Damit jemand an sie denkt.':'The Moonless One gathers the dead nobody mourns. We gather their glass. So that someone remembers them.',
 'Magnus. Erste Weihe. Im Jahr vor der Mondlosen. Weißt du, was das heißt?':'Magnus. First consecration. In the year before the Moonless One. Do you know what that means?',
 'Vorher log nur eine Handvoll Siegel. Alle anderen zeigten die Toten. Dann sah Magnus die Mondlose. Und danach bekam jeder Ritter eines, das lügt.':'Before that, only a handful of seals lied. All the others showed the dead. Then Magnus saw the Moonless One. And after that, every knight was given one that lies.',
 'Du lügst.':'You’re lying.','Dann sieh dir dein eigenes Siegel an. Und zähl die Risse.':'Then look at your own seal. And count the cracks.',
 'Du hast uns verraten, Ritter. Die Nacht vergisst das nicht.':'You betrayed us, knight. The night doesn’t forget.',
 'Du trägst unser Auge. Gut. Dann kannst du auch zuhören.':'You carry our eye. Good. Then you can listen, too.',
 'Du hast unser Auge verbrannt. Und trotzdem bist du hier. Interessant.':'You burned our eye. And still you’re here. Interesting.',
 ' Die Familie folgt dir.':' The family is following you.',
 'Aufträge des Ordens':'Tasks for the Order',
 'Bruder Benedikt gibt mir Aufträge. Siedler geleiten, Deserteure fangen. Endlich Arbeit, bei der man weiß, wer der Feind ist.':'Brother Benedikt gives me tasks. Escorting settlers, catching deserters. Finally, work where you know who the enemy is.',
 'Für Bruder Benedikt habe ich Siedler nach Weidenau gebracht. Auf ihrem Wagen stand eine Wiege mit einem fremden Namen. Ich habe nicht gefragt.':'For Brother Benedikt I escorted settlers to Weidenau. On their wagon was a cradle with a stranger’s name. I didn’t ask.',
 'Die Siedler schlafen in den Betten von Weidenau. Ich habe sie hingebracht. Benedikt nennt das Ordnung. Ich nenne es inzwischen anders.':'The settlers sleep in Weidenau’s beds. I brought them there. Benedikt calls it order. I’ve started calling it something else.',
 'Mutter Heddas Wurzeln':'Mother Hedda’s Roots',
 'Hedda lässt mich Wurzeln sammeln. Ketzerkram. Aber sie hat mir die Wahrheit über die Schatten versprochen, und ich will sie hören, bevor ich sie verurteile.':'Hedda has me gathering roots. Heretic nonsense. But she promised me the truth about the shadows, and I want to hear it before I judge her.',
 'Hedda sagt, die echten Schatten sind die Toten, um die keiner weint. Eine Wurzel auf dem Grab, und sie finden Ruhe. Kein Feuer nötig.':'Hedda says the real shadows are the dead nobody mourns. A root on the grave and they find rest. No fire needed.',
 'Die echten Schatten sind die Vergessenen. Und ich habe in Weidenau dafür gesorgt, dass keiner mehr übrig war, der sich erinnert.':'The real shadows are the forgotten. And in Weidenau I made sure there was no one left to remember.',
 'Nyras schwarzes Glas':'Nyra’s Black Glass',
 'Eine Kultistin in Kessel sammelt Glas aus den Ruinen. Ich habe ihr geholfen, um sie besser zu verstehen. So sage ich es mir.':'A cultist in Kessel collects glass from the ruins. I helped her to understand her better. That’s what I tell myself.',
 'Das schwarze Glas aus Kessel war einmal ein Fenster. Nyra sagt, die Leute haben drinnen gewartet. Ich weiß nicht, warum mir das nachgeht.':'The black glass from Kessel was a window once. Nyra says the people waited inside. I don’t know why it stays with me.',
 'Kessel hat gebrannt, bis das Glas schmolz. Die Leute haben drinnen gewartet. Wer hat das Feuer gelegt? Ich glaube, ich weiß es.':'Kessel burned until the glass melted. The people waited inside. Who set the fire? I think I know.',
 'Im Hain der ersten Wurzel hat Hedda von einer Frau erzählt, die dort gesungen hat. Livia. Sie hatte meine Augen.':'In the Grove of the First Root, Hedda told me about a woman who used to sing there. Livia. She had my eyes.',
 'Die Stimme im Moor':'The Voice in the Moor',
 'Im Irrmoor hat eine Stimme mich ihr Licht genannt. Drei Tage alt, sagt sie, war ich, als man mich ihr genommen hat. Ich habe niemandem davon erzählt.':'In the Misty Bog a voice called me her light. I was three days old, she says, when they took me from her. I haven’t told anyone.'
});
