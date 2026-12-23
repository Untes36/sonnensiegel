// Sunseal · Der Weg zum Ende: Tarek als Mitstreiter, die Nacht vor Aurenhall, Helfer in der Kathedrale, Magnus und Kael
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach gefaehrten.js, vor start.js).

/* ---------- Tarek als Gefährte ---------- */
const tarekGetroffen=()=>!!(S.flags.tarek1||S.flags.tarek2||S.flags.tarek3);
const Ta=t=>say('Tarek',t);
// Tarek kurz für einen Kampf an Kaels Seite holen (vor der Höhle ist er noch kein fester Gefährte)
async function mitTarek(foes,o){
  const neu=!has('tarek');
  if(neu){const m=mkMember('tarek',joinLv());if(S.seal)m.n='Schattenklinge';S.party.splice(1,0,m)}
  try{return await battle(foes,o)}
  finally{if(neu)S.party=S.party.filter(m=>m.id!=='tarek')}
}
// Tarek in die kämpfende Reihe stellen, falls er auf der Reservebank sitzt
function tarekVorne(){const i=S.party.findIndex(m=>m.id==='tarek');if(i>=FIGHTERS){const j=FIGHTERS-1;[S.party[i],S.party[j]]=[S.party[j],S.party[i]]}}

/* ---------- Viertes Treffen: Weidenau bei Nacht, Tarek schützt Ordenssiedler vor echten Schatten ---------- */
async function tarekNacht(){
  const f=S.flags;f.tarek4=1;
  await Nar('Weidenau bei Nacht. Aus den Feldern kriecht kalter Rauch auf die Häuser der Siedler zu.');
  await Nar(S.seal?'Vor der Tür einer Siedlerfamilie steht die Schattenklinge. Sie hebt ihr Schwert gegen die Nacht.':'Vor der Tür einer Siedlerfamilie steht Tarek. Er hebt sein Schwert gegen die Nacht.');
  await say('Siedlerin','Hilfe! Die Nacht hat Zähne! Bitte, Ritter!');
  await tSay('Kael. Das sind Ordensleute. Sie schlafen in den Betten der Toten. Und trotzdem lasse ich sie nicht fressen.');
  if(S.seal){await K('Ein Schatten, der Menschen gegen Schatten verteidigt? Das Siegel... flackert.');await addRiss('nacht')}
  const r=await ask('Echte Schatten umzingeln das Haus.',['An seiner Seite kämpfen','Zusehen','Die Schattenklinge angreifen'].map((x,i)=>i===2&&!S.seal?'Tarek angreifen':x));
  if(r===0){
    if(S.seal){
      await K('Rücken an Rücken, Schatten. Nur für diese Nacht.');await tSay('Wie früher, Kael.');
      await K(rbHat(2)?'Früher? ...Der Junge mit den Äpfeln? Nein. Das kann nicht sein.':'Früher? Ich kenne dich nicht.');
    }else{await K('Rücken an Rücken. Wie früher?');await tSay('Wie früher.')}
    const res=await mitTarek(['nachtmahr','schatten','schatten'],{boss:1,noFlee:1,intro:'Die Schatten der Nacht greifen an!'});
    if(res!=='win')return;
    f.tarekG=(f.tarekG||0)+1;f.tarekNacht=1;
    await say('Siedlerin','Danke, Ritter. Und... Euch auch, Fremder.');
    await tSay('Siehst du? Ich schütze nicht die Feinde des Ordens. Ich schütze Menschen. Auch die, die in fremden Häusern schlafen.');
    await K('Warum? Sie haben genommen, was nicht ihnen gehört.');
    await tSay('Weil die Toten von Weidenau keine weiteren Toten wollen. Frag sie, wenn du sie irgendwann sehen kannst.');
  }else if(r===1){
    await Nar('Kael bleibt im Schatten der Mauer stehen und sieht zu.');
    await Nar('Der Kampf dauert lange. Am Ende sinken die Schatten zu Rauch zusammen. Der Mann blutet an der Schulter.');
    await tSay('Du hast zugesehen, Kael. Das kannst du gut. Das hat man dir beigebracht.');
  }else{
    f.tarekB=(f.tarekB||0)+1;
    await say('Siedlerin','Nein! Er beschützt uns doch!');
    const res=await battle(['tarek'],{boss:1,intro:S.seal?'Kael greift die Schattenklinge an!':'Kael greift Tarek an!'});
    if(res==='win')await Nar('Der Fremde taumelt zurück in die Nacht. Hinter ihm schlägt die Siedlerin die Tür zu. Vor Kael.');
  }
  save();
}

/* ---------- Tarek sucht das Gespräch: am Ausgang der Höhle, nachdem das Siegel gefallen ist ---------- */
async function tarekRede(){
  const f=S.flags;f.tarekRede=1;
  const freund=tarekHilft();
  await Nar('Am Ausgang der Höhle sitzt ein Mann auf einem Stein. Silbernes Haar, ein zerbrochenes Siegel an einer Schnur um den Hals.');
  if(freund){
    await Ta('Du hast es abgenommen. Ich habe es an deinen Augen gesehen, schon von weitem.');
    await K('Tarek. Du warst die ganze Zeit vor mir. In Weidenau, in Kessel, im Garten.');
    await Ta('Immer einen Tag vor dir. Damit weniger Gräber hinter dir liegen.');
  }else{
    await Ta('Ich habe dir dreimal die Hand gereicht, Kael. Jetzt reiche ich sie dir ein letztes Mal.');
    await K('Nach allem, was ich getan habe?');
    await Ta('Gerade deswegen. Wer jetzt sieht, braucht jemanden, der ihm sagt, was er da sieht.');
    const r=await ask('Tarek wartet. Seine Hand ist ausgestreckt.',['Ihn anhören','Ihn fortschicken']);
    if(r===1){f.tarekWeg=1;
      await K('Geh, Tarek. Ich brauche keinen Lehrer.');
      await Ta('Dann sehen wir uns bei Magnus. Auf seiner Seite oder auf deiner. Das entscheidest du, nicht ich.');
      await Nar('Tarek steht auf und verschwindet zwischen den Felsen.');
      save();return}
    f.tarekVers=1;
    await K('...Ich höre zu.');
  }
  await K('Du kennst mich von früher. Warum weiß ich nichts mehr davon?');
  await Ta('Wegen dem Siegel. Jedes Kind im Orden bekommt am ersten Tag ein Novizensiegel. Es nimmt ihm, was vorher war. Eltern, Freunde, Namen.');
  await Ta('Wer nichts mehr weiß, läuft nicht nach Hause. Jetzt ist deins ab. Es kommt zurück, Stück für Stück.');
  const fr=[['Erzähl mir vom Apfelbaum',tarekApfel],['Warum hast du dein Siegel zerbrochen?',tarekSiegel],['Was weißt du über meinen Vater?',tarekVater]];
  // Jede Frage nur einmal; was gefragt ist, verschwindet aus der Liste
  let offen=fr.slice();
  while(offen.length){
    const r=await ask('Was fragt Kael?',[...offen.map(([t])=>t),'Genug geredet']);
    if(r<0||r===offen.length)break;
    await offen[r][1]();offen=offen.filter((_,i)=>i!==r);
  }
  await Ta('Du gehst nach Aurenhall, zu Aurelian. Und danach kommt Magnus. Er kommt immer.');
  const r=await ask('Tarek steht auf und klopft sich den Staub vom Mantel.',['„Komm mit mir.“','„Das ist mein Kampf.“']);
  if(r===0){
    await K('Komm mit, Tarek. Wie früher. Ich klettere, du fängst mich auf.');
    await Ta('...Ich habe lange darauf gewartet, dass du das sagst.');
    f.tarekMit=1;joinMember('tarek');tarekVorne();
    if(has('wolf'))await No('*schnuppert an Tareks Hand und wedelt*','freundlich');
    if(has('lyra'))await Ly('Ein Siegelbrecher und ein Ritter ohne Siegel. Aurelian wird sich freuen.');
    if(!f.h_tarek){f.h_tarek=1;await info(`<h3>Tarek</h3><p>${gT('Tarek kämpft ab jetzt in deiner Gruppe. Er beherrscht den Klingenstoß, schwächt Gegner mit seinem zerbrochenen Siegel und schützt Verbündete mit dem Knappenschild.')}</p><p>${gT('Unter „Aufstellung“ legst du fest, wer kämpft.')}</p>`)}
  }else{
    await K('Das ist mein Kampf, Tarek. Den kann mir keiner abnehmen.');
    await Ta('Dann stehe ich trotzdem da, wenn es zählt. Das habe ich dir schon einmal versprochen.');
    await Nar('Tarek geht voraus in die Nacht. Er dreht sich nicht um, aber er geht langsam.');
  }
  save();
}
async function tarekApfel(){
  await Ta('Hinter der Kaserne stand ein Apfelbaum. Du warst sechs, ich neun. Du bist immer zu hoch geklettert, und ich habe dich aufgefangen.');
  await Ta('Einmal hat uns Magnus erwischt. Er hat nicht geschimpft. Er hat dir den schönsten Apfel gegeben und mir die Rute.');
  await K('...Ich erinnere mich an einen roten Apfel. Und an jemanden, der hinter dem Stall geweint hat.');
  await Ta('Das war ich. Sag es keinem.');
}
async function tarekSiegel(){
  await Ta('Mit sechzehn hat Magnus mich zum Gedenktag nach Kessel mitgenommen. Ich trug mein erstes Siegel. In den Ruinen standen Schatten, still, als würden sie warten.');
  await Ta('Ich habe es abgenommen, nur um es zu putzen. Da waren keine Schatten. Da standen Holzkreuze, zweiundzwanzig, und eine alte Frau legte Blumen hin.');
  await Ta('Für mehr Kreuze hatte das Holz nicht gereicht. Aber sie wusste alle Namen. Zweihundertzwölf. Ich habe sie aufgeschrieben, bis es dunkel war. So hat mein Notizbuch angefangen.');
  await Ta('Ich habe das Siegel mit einem Stein zerschlagen, gleich dort, am Brunnen. Die Splitter trage ich noch. Damit ich nie vergesse, wie leicht man blind wird.');
  if(S.memo.includes('banner'))await K('Zweihundertzwölf. Das steht auf dem Banner, das ich in Kessel gefunden habe.');
  if(has('brann'))await Br('Einer davon war Mira. Meine Schwester.');
}
async function tarekVater(){
  S.flags.vaterWahr=1;
  await K('Man hat mir gesagt, er sei gefallen.');
  await Ta('Er lebt, Kael. Dein Vater ist Magnus, der Feldherr des Königs.');
  await K('Magnus... Aurelian hat mich mein Leben lang belogen.');
  await Ta('Magnus ist kein Ungeheuer. Das macht es schlimmer. Er glaubt an das Licht. Jeden Tag.');
  await Ta('Er hat dich zum Orden gegeben, weil er dachte, das Siegel schützt dich. Vor der Welt. Vor ihm selbst.');
  await Ta('Als ich mein Siegel zerbrochen habe, hätte er mich hängen lassen müssen. Er hat mich nur fortgejagt. Das war seine Art, jemanden zu lieben.');
  await K('Und mich? Mich hat er weggegeben.');
  await Ta('Ja. Frag ihn, warum. Er wird dir antworten. Er lügt nicht. Er sieht nur nicht hin.');
}

/* ---------- Die Nacht vor Aurenhall: ein letztes Lagerfeuer ---------- */
async function vorNacht(){
  const f=S.flags;f.vorNacht=1;
  await fadeTo(1,600);healAll();await sleep(300);await fadeTo(0,600);
  await Nar('Die Nacht vor Aurenhall. Das Feuer brennt niedrig, und keiner will schlafen.');
  if(has('lyra')){await Ly('Als Kind dachte ich, Ritter sind wie Sonnenaufgänge. Man muss nur warten, dann kommen sie.');await K('Und jetzt?');await Ly('Jetzt warte ich nicht mehr. Ich gehe mit.')}
  if(has('cassian')){await say('Cassian','Ich habe heute zum ersten Mal ohne Siegel gebetet. Es fühlte sich an, als hätte jemand zugehört.');await K('Vielleicht hat zum ersten Mal jemand zugehört, der nicht der Orden ist.')}
  if(has('sigrun'))await say('Sigrun','Zwölf aus meiner Einheit liegen im Moor. Morgen kämpfe ich für dreizehn. Mich mitgezählt.');
  if(has('ivette'))await say('Ivette','Ich habe Aurelian jeden Morgen den Tee gebracht. Morgen bringe ich ihm die Wahrheit. Die ist bitterer.');
  if(has('morla'))await say('Morla','Ich habe einen Kessel Haferbrei für morgen früh angesetzt. Wer stirbt, bekommt keinen. Also stirbt keiner.');
  if(has('brann'))await Br('Ich hab mal gesagt, Sold ist Sold. Für morgen will ich keinen.');
  if(has('serana')){await say('Serana','Falls es schiefgeht: Ich habe mir den Weg durch die Krypta gemerkt. Für mich, nicht für euch.');await say('Serana','...Na gut. Vielleicht auch für euch.')}
  if(has('tarek')){
    await Ta('Als wir Kinder waren, hast du nachts immer gefragt, ob die Schatten kommen. Ich habe gesagt: Nicht, solange das Feuer brennt.');
    await K('Und? Brennt es noch?');
    await Ta('Solange wir es nicht ausgehen lassen.');
  }
  if(has('wolf')){await Nar('Nox legt sich quer vor Kaels Füße, als wolle er {ihn|sie} morgen nicht gehen lassen.');await No('*seufzt tief*','traurig')}
  await gkNacht(); // Nachklang der Kapitel der Gefährten (gefaehrtenkapitel.js)
  await K('Morgen fragen wir Aurelian, warum. Und dann müssen wir mit der Antwort leben.');
  await Nar('Einer nach dem anderen schläft ein. Kael wacht bis zum Morgengrauen und sieht in die Glut.');
  save();
}

/* ---------- Helfer in der Kathedrale, je nach Ruf bei den Glaubensrichtungen ---------- */
async function domHelfer(){
  const f=S.flags;if(f.domHilfe)return;f.domHilfe=1;
  let n=0;
  if(rufE('ruf_kreis')>=1){n++;
    await Nar('Durch eine Seitentür der Krypta schlüpfen Leute in grünen und braunen Mänteln. Der Alte Kreis.');
    await say('Mutter Hedda','Wir holen die Gefangenen aus den Zellen unter der Kathedrale. Die Ritter am linken Pfeiler sind beschäftigt. Mit uns.');
    f.df1=1;S.items.trank=(S.items.trank||0)+2;await Nar('Erhalten: 2 Heiltränke.')}
  if(rufE('kontakt_daemmerung')>=1){n++;
    if(f.hsIgn){// Imperia ist in der Höhle gefallen, Nyra kommt an ihrer Stelle
      await Nar('Violetter Rauch zieht durch das Seitenschiff, und die Wächter rennen los.');
      await say('Schwester Nyra','Ich halte dir die Wächter vom Hals, Kael. Nicht für die Nacht. Für die Namen.')}
    else{await Nar('Irgendwo im Seitenschiff zerspringt Glas. Violetter Rauch steigt auf, und die Wächter rennen los.');
    await say('Imperia','Ich halte euch die Wächter vom Hals, Kael. Nicht aus Freundschaft. Wer Aurelian stürzt, macht mir die Nacht leichter.');}
    f.df2=1}
  if(rufE('ruf_orden')>=BEWAHREN_ORDEN||bund()==='orden'){n++;
    await Nar('Im Mittelgang steht Bruder Benedikt vor den Inquisitoren. Er hält eine Kerze in beiden Händen.');
    await say('Bruder Benedikt','Ich habe Euch den Eid abgenommen, Kael. Ich weiß nicht mehr, wem von uns beiden er gilt.');
    await say('Bruder Benedikt','Geht. Ich habe Euch nicht gesehen. Brüder, zurück in die Sakristei!');
    f.df3=1}
  if(n&&has('lyra'))await Ly('Wir sind nicht allein, Kael.');
  save();
}

/* ---------- Nach dem Kampf gegen Magnus: Tarek und Magnus, dann Vater und Kind ---------- */
async function nachMagnus(){
  const f=S.flags;
  if(has('tarek')){
    await say('Feldherr Magnus','Tarek. Du hast dein Schwert immer zu tief gehalten.');
    await Ta('Und Ihr Euer Siegel immer zu hoch, Herr.');
    await say('Feldherr Magnus','Du hast {ihn|sie} damals aufgefangen. Am Apfelbaum. Ich habe es vom Fenster aus gesehen.');
    await Ta('Einer musste es ja tun.');
  }else if(tarekGetroffen()&&!tarekHilft()){
    await Ta('Du hast gewonnen, Kael. Schon wieder. Mach wenigstens diesmal etwas Gutes daraus.');
    await Nar('Tarek wischt sich das Blut von der Lippe und geht. Diesmal sieht er sich noch einmal um.');
    f.tarekFort=1;
  }
  await K('Warum hast du mich fortgegeben? Die Wahrheit. Nur dieses eine Mal.');
  await magnusLivia();
  await say('Feldherr Magnus','Und ich dachte, wenn du das Siegel von klein auf trägst, tut es nicht so weh. Dann weißt du nie, wie die Welt ohne es aussieht.');
  await K('Du wolltest mich schützen. Indem du mich blind gemacht hast.');
  await say('Feldherr Magnus','Ja. Und es hat funktioniert. Bis heute.');
  const r=await ask('Magnus sieht zu Kael auf. Er wartet auf ein Urteil.',['„Ich vergebe dir.“','„Du wirst dich verantworten.“','Schweigen']);
  f.magnusW=r+1;
  if(r===0){
    await K('Ich vergebe dir. Nicht, weil du es verdienst. Sondern weil ich nicht so werden will wie du.');
    await Nar('Magnus senkt den Kopf. Zum ersten Mal seit zwanzig Jahren weint er.');
  }else if(r===1){
    await K('Du wirst vor denen stehen, die überlebt haben. In Weidenau. Und du wirst ihnen zuhören, so lange sie reden wollen.');
    await say('Feldherr Magnus','...Das ist gerecht. Das ist mehr, als ich ihnen gegeben habe.');
  }else{
    await Nar('Kael sagt nichts. {Er|Sie} dreht sich um.');
    await Nar('Hinter Kael schleift ein Schwert über den Marmor. Dann ist es still.');
  }
  save();
}
// Kurze Zeilen über Tarek und Magnus für die Enden
async function endeTarek(art){
  const f=S.flags;
  if(has('tarek')||f.tarekMit){
    if(art==='urteil')await Nar('Tarek ging nach Kessel und pflanzte einen Apfelbaum neben den Brunnen. Er sagt, es sei der falsche. Die Äpfel schmecken trotzdem.');
    if(art==='wandel')await Nar('Tarek weigerte sich, ein neues Siegel zu tragen. Ich sehe auch so genug, sagte er. Er wurde der erste Lehrer der neuen Siegelträger.');
    if(art==='wahrheit')await Nar('Tarek kam mit in die Berge. Er und Kael streiten bis heute darüber, wer damals vom Apfelbaum gefallen ist.');
  }else if(f.tarekFort)await Nar('Von Tarek hörte man nur noch Geschichten. An Kreuzungen erzählen Kinder von einem Mann mit silbernem Haar, der sie nachts über die Grenze bringt.');
}
async function endeMagnus(){
  const w=S.flags.magnusW;
  if(w===1)await Nar('Magnus legte sein Amt nieder. Jeden Herbst besucht er Weidenau. Er spricht mit niemandem, aber er repariert die Zäune.');
  else if(w===2)await Nar('Magnus stand ein Jahr lang auf dem Dorfplatz von Weidenau und hörte zu. Als niemand mehr etwas zu sagen hatte, ging er.');
  else if(w===3)await Nar('Was aus Magnus wurde, weiß niemand. Kael hat nie gefragt.');
  else await Nar('Magnus legte sein Amt nieder. Man sagt, er besuche jeden Herbst Weidenau und spreche mit niemandem.');
}

/* ---------- Figuren auf den Karten ---------- */
function endeEnts(){
  const a=[],f=S.flags;
  if(S.map==='dorf'&&S.chap>=3&&isNight()&&tarekGetroffen()&&!f.tarek4&&!f.endB&&!f.route)a.push({id:'tarek4',x:12,y:6,look:'tarek',shadow:S.seal,talk:tarekNacht});
  return a;
}

/* ---------- Tagebuch ---------- */
TB.push(
 {k:'tarekNacht',w:f=>f.tarek4,n:'Die Nacht in Weidenau',t:[
  'In Weidenau hat ein Schatten Siedler gegen Schatten verteidigt. Das ergibt keinen Sinn. Ich habe beschlossen, nicht weiter darüber nachzudenken.',
  'In Weidenau hat ein Schatten Ordensleute verteidigt. Das Siegel hat geflackert, als wüsste es selbst nicht, was es zeigen soll.',
  'Tarek hat in Weidenau Siedler beschützt. Ordensleute. Er fragt nicht, wem er hilft. Ich frage zu viel und helfe zu wenig.']},
 {k:'tarekRede',w:f=>f.tarekRede&&!f.tarekWeg,n:'Der Apfelbaum',t:[
  'Tarek hat am Ausgang der Höhle auf mich gewartet. Er erinnert sich an alles, was ich vergessen habe. Ich habe ihn fast nicht wiedererkannt. Er mich sofort.']},
 {k:'vorNacht',w:f=>f.vorNacht,n:'Die Nacht vor Aurenhall',t:[
  'Die letzte Nacht vor Aurenhall. Alle haben etwas gesagt, das sie sonst nie sagen. Ich habe nur zugehört. Das lerne ich gerade erst.']},
 {k:'vater',w:f=>f.magnusW,n:'Mein Vater',t:[
  'Mein Vater wollte mich schützen und hat mich blind gemacht. Ich weiß nicht, ob das Liebe war. Ich weiß nur, dass ich es anders machen will.']}
);

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
 "Klingenstoß":"Blade Thrust","Ein gezielter Stoß, der jede Deckung durchbricht.":"A precise thrust that breaks through any guard.",
 "Zerbrochenes Siegel":"Broken Seal","Tarek hält die Splitter seines Siegels hoch. Der Gegner wird schwächer und verliert seine Stärkungen.":"Tarek raises the shards of his seal. The enemy weakens and loses its boosts.",
 "Knappenschild":"Squire's Shield","Tarek stellt sich vor einen Verbündeten: Abwehr steigt für 3 Runden, dazu etwas Heilung.":"Tarek steps in front of an ally: defense rises for 3 rounds, plus a little healing.",
 "Kesselschwur":"Kessel Oath","Ein Rundumschlag für die 212 von Kessel. Trifft alle Gegner.":"A sweeping strike for the 212 of Kessel. Hits all enemies.",
 "Für die Vergessenen":"For the Forgotten",
 "Herr. Ich habe ihm versprochen, dass ich neben {ihm|ihr} stehe.":"My lord. I promised {him|her} I'd stand beside {him|her}.",
 "Ich habe gesagt, ich stehe neben dir. Heute kämpfe ich mit.":"I said I'd stand beside you. Today I fight with you.",
 "Magnus bat darum, das zweite zu tragen. Kael gab es ihm, ohne ein Wort.":"Magnus asked to wear the second. Kael gave it to him without a word.","Stärkung weg · Angriff ↓":"Boost gone · Attack ↓","Bruchklinge":"Broken Blade","Wanderleder":"Wanderer's Leather",
 "Weidenau bei Nacht. Aus den Feldern kriecht kalter Rauch auf die Häuser der Siedler zu.":"Weidenau by night. Cold smoke creeps from the fields toward the settlers' houses.",
 "Vor der Tür einer Siedlerfamilie steht die Schattenklinge. Sie hebt ihr Schwert gegen die Nacht.":"The Shadow Blade stands at the door of a settler family. It raises its sword against the night.",
 "Vor der Tür einer Siedlerfamilie steht Tarek. Er hebt sein Schwert gegen die Nacht.":"Tarek stands at the door of a settler family. He raises his sword against the night.",
 "Hilfe! Die Nacht hat Zähne! Bitte, Ritter!":"Help! The night has teeth! Please, knight!",
 "Kael. Das sind Ordensleute. Sie schlafen in den Betten der Toten. Und trotzdem lasse ich sie nicht fressen.":"Kael. These are Order folk. They sleep in dead people's beds. And still I won't let them be eaten.",
 "Ein Schatten, der Menschen gegen Schatten verteidigt? Das Siegel... flackert.":"A shadow defending people against shadows? The seal... is flickering.",
 "Echte Schatten umzingeln das Haus.":"Real shadows surround the house.",
 "An seiner Seite kämpfen":"Fight at his side","Zusehen":"Watch","Die Schattenklinge angreifen":"Attack the Shadow Blade","Tarek angreifen":"Attack Tarek",
 "Rücken an Rücken. Wie früher?":"Back to back. Like old times?","Wie früher.":"Like old times.",
 "Die Schatten der Nacht greifen an!":"The shadows of the night attack!",
 "Danke, Ritter. Und... Euch auch, Fremder.":"Thank you, knight. And... you too, stranger.",
 "Siehst du? Ich schütze nicht die Feinde des Ordens. Ich schütze Menschen. Auch die, die in fremden Häusern schlafen.":"See? I don't protect the Order's enemies. I protect people. Even the ones sleeping in someone else's house.",
 "Warum? Sie haben genommen, was nicht ihnen gehört.":"Why? They took what isn't theirs.",
 "Weil die Toten von Weidenau keine weiteren Toten wollen. Frag sie, wenn du sie irgendwann sehen kannst.":"Because the dead of Weidenau don't want more dead. Ask them, if you're ever able to see them.",
 "Kael bleibt im Schatten der Mauer stehen und sieht zu.":"Kael stays in the shadow of the wall and watches.",
 "Der Kampf dauert lange. Am Ende sinken die Schatten zu Rauch zusammen. Der Mann blutet an der Schulter.":"The fight goes on a long time. In the end the shadows sink into smoke. The man is bleeding from the shoulder.",
 "Du hast zugesehen, Kael. Das kannst du gut. Das hat man dir beigebracht.":"You watched, Kael. You're good at that. They taught you well.",
 "Nein! Er beschützt uns doch!":"No! He's protecting us!",
 "Kael greift die Schattenklinge an!":"Kael attacks the Shadow Blade!","Kael greift Tarek an!":"Kael attacks Tarek!",
 "Der Fremde taumelt zurück in die Nacht. Hinter ihm schlägt die Siedlerin die Tür zu. Vor Kael.":"The stranger staggers back into the night. Behind him the settler slams the door. In Kael's face.",
 "Am Ausgang der Höhle sitzt ein Mann auf einem Stein. Silbernes Haar, ein zerbrochenes Siegel an einer Schnur um den Hals.":"At the cave exit a man sits on a rock. Silver hair, a broken seal on a cord around his neck.",
 "Du hast es abgenommen. Ich habe es an deinen Augen gesehen, schon von weitem.":"You took it off. I saw it in your eyes, from far away.",
 "Tarek. Du warst die ganze Zeit vor mir. In Weidenau, in Kessel, im Garten.":"Tarek. You were ahead of me the whole time. In Weidenau, in Kessel, in the garden.",
 "Immer einen Tag vor dir. Damit weniger Gräber hinter dir liegen.":"Always a day ahead of you. So fewer graves lie behind you.",
 "Ich habe dir dreimal die Hand gereicht, Kael. Jetzt reiche ich sie dir ein letztes Mal.":"I offered you my hand three times, Kael. Now I'm offering it one last time.",
 "Nach allem, was ich getan habe?":"After everything I've done?",
 "Gerade deswegen. Wer jetzt sieht, braucht jemanden, der ihm sagt, was er da sieht.":"Because of it. Someone who's just started to see needs someone to tell them what they're looking at.",
 "Tarek wartet. Seine Hand ist ausgestreckt.":"Tarek waits. His hand is held out.",
 "Ihn anhören":"Hear him out","Ihn fortschicken":"Send him away",
 "Geh, Tarek. Ich brauche keinen Lehrer.":"Go, Tarek. I don't need a teacher.",
 "Dann sehen wir uns bei Magnus. Auf seiner Seite oder auf deiner. Das entscheidest du, nicht ich.":"Then we'll meet at Magnus's side. His side or yours. That's your choice, not mine.",
 "Tarek steht auf und verschwindet zwischen den Felsen.":"Tarek stands and disappears between the rocks.",
 "...Ich höre zu.":"...I'm listening.",
 "Erzähl mir vom Apfelbaum":"Tell me about the apple tree","Warum hast du dein Siegel zerbrochen?":"Why did you break your seal?","Was weißt du über meinen Vater?":"What do you know about my father?",
 "Genug geredet":"Enough talk","Was fragt Kael?":"What does Kael ask?",
 "Du gehst nach Aurenhall, zu Aurelian. Und danach kommt Magnus. Er kommt immer.":"You're going to Aurenhall, to Aurelian. And after that comes Magnus. He always comes.",
 "Tarek steht auf und klopft sich den Staub vom Mantel.":"Tarek stands and brushes the dust off his coat.",
 "„Komm mit mir.“":"“Come with me.”","„Das ist mein Kampf.“":"“This is my fight.”",
 "Komm mit, Tarek. Wie früher. Ich klettere, du fängst mich auf.":"Come with me, Tarek. Like old times. I climb, you catch me.",
 "...Ich habe lange darauf gewartet, dass du das sagst.":"...I've waited a long time for you to say that.",
 "*schnuppert an Tareks Hand und wedelt*":"*sniffs Tarek's hand and wags*",
 "Ein Siegelbrecher und ein Ritter ohne Siegel. Aurelian wird sich freuen.":"A sealbreaker and a knight without a seal. Aurelian will be thrilled.",
 "Tarek kämpft ab jetzt in deiner Gruppe. Er beherrscht den Klingenstoß, schwächt Gegner mit seinem zerbrochenen Siegel und schützt Verbündete mit dem Knappenschild.":"Tarek now fights in your party. He knows Blade Thrust, weakens enemies with his broken seal and protects allies with Squire's Shield.",
 "Unter „Aufstellung“ legst du fest, wer kämpft.":"Under “Formation” you choose who fights.",
 "Das ist mein Kampf, Tarek. Den kann mir keiner abnehmen.":"This is my fight, Tarek. No one can fight it for me.",
 "Dann stehe ich trotzdem da, wenn es zählt. Das habe ich dir schon einmal versprochen.":"Then I'll still be there when it counts. I promised you that once already.",
 "Tarek geht voraus in die Nacht. Er dreht sich nicht um, aber er geht langsam.":"Tarek walks ahead into the night. He doesn't turn around, but he walks slowly.",
 "Hinter der Kaserne stand ein Apfelbaum. Du warst sechs, ich neun. Du bist immer zu hoch geklettert, und ich habe dich aufgefangen.":"There was an apple tree behind the barracks. You were six, I was nine. You always climbed too high, and I caught you.",
 "Einmal hat uns Magnus erwischt. Er hat nicht geschimpft. Er hat dir den schönsten Apfel gegeben und mir die Rute.":"Once Magnus caught us. He didn't scold. He gave you the best apple and me the switch.",
 "...Ich erinnere mich an einen roten Apfel. Und an jemanden, der hinter dem Stall geweint hat.":"...I remember a red apple. And someone crying behind the stable.",
 "Das war ich. Sag es keinem.":"That was me. Don't tell anyone.",
 "Mit sechzehn hat Magnus mich zum Gedenktag nach Kessel mitgenommen. Ich trug mein erstes Siegel. In den Ruinen tanzten Schatten.":"At sixteen Magnus took me to Kessel for the day of remembrance. I wore my first seal. Shadows danced in the ruins.",
 "Ich habe es abgenommen, nur um es zu putzen. Und da standen Grabsteine. Zweihundertzwölf. Jeder mit einem Namen.":"I took it off, just to polish it. And there were gravestones. Two hundred and twelve. Each with a name.",
 "Ich habe das Siegel mit einem Stein zerschlagen, gleich dort, am Brunnen. Die Splitter trage ich noch. Damit ich nie vergesse, wie leicht man blind wird.":"I smashed the seal with a stone, right there by the well. I still carry the shards. So I never forget how easy it is to go blind.",
 "Zweihundertzwölf. Das steht auf dem Banner, das ich in Kessel gefunden habe.":"Two hundred and twelve. That's what the banner I found in Kessel says.",
 "Einer davon war Mira. Meine Schwester.":"One of them was Mira. My sister.",
 "Magnus ist kein Ungeheuer. Das macht es schlimmer. Er glaubt an das Licht. Jeden Tag.":"Magnus isn't a monster. That makes it worse. He believes in the Light. Every day.",
 "Er hat dich zum Orden gegeben, weil er dachte, das Siegel schützt dich. Vor der Welt. Vor ihm selbst.":"He gave you to the Order because he thought the seal would protect you. From the world. From himself.",
 "Als ich mein Siegel zerbrochen habe, hätte er mich hängen lassen müssen. Er hat mich nur fortgejagt. Das war seine Art, jemanden zu lieben.":"When I broke my seal, he should have had me hanged. He only drove me away. That was his way of loving someone.",
 "Und mich? Mich hat er weggegeben.":"And me? He gave me away.",
 "Ja. Frag ihn, warum. Er wird dir antworten. Er lügt nicht. Er sieht nur nicht hin.":"Yes. Ask him why. He'll answer you. He doesn't lie. He just doesn't look.",
 "Die Nacht vor Aurenhall. Das Feuer brennt niedrig, und keiner will schlafen.":"The night before Aurenhall. The fire burns low, and no one wants to sleep.",
 "Als Kind dachte ich, Ritter sind wie Sonnenaufgänge. Man muss nur warten, dann kommen sie.":"As a child I thought knights were like sunrises. You just have to wait, and they come.",
 "Und jetzt?":"And now?","Jetzt warte ich nicht mehr. Ich gehe mit.":"Now I don't wait anymore. I go with them.",
 "Ich habe heute zum ersten Mal ohne Siegel gebetet. Es fühlte sich an, als hätte jemand zugehört.":"Today I prayed without a seal for the first time. It felt like someone was listening.",
 "Vielleicht hat zum ersten Mal jemand zugehört, der nicht der Orden ist.":"Maybe for the first time someone was listening who isn't the Order.",
 "Zwölf aus meiner Einheit liegen im Moor. Morgen kämpfe ich für dreizehn. Mich mitgezählt.":"Twelve from my unit lie in the moor. Tomorrow I fight for thirteen. Counting me.",
 "Ich habe Aurelian jeden Morgen den Tee gebracht. Morgen bringe ich ihm die Wahrheit. Die ist bitterer.":"I brought Aurelian his tea every morning. Tomorrow I bring him the truth. It's more bitter.",
 "Ich habe einen Kessel Haferbrei für morgen früh angesetzt. Wer stirbt, bekommt keinen. Also stirbt keiner.":"I've put on a pot of porridge for tomorrow morning. Whoever dies gets none. So nobody dies.",
 "Ich hab mal gesagt, Sold ist Sold. Für morgen will ich keinen.":"I once said pay is pay. For tomorrow I don't want any.",
 "Falls es schiefgeht: Ich habe mir den Weg durch die Krypta gemerkt. Für mich, nicht für euch.":"In case it goes wrong: I've memorized the way through the crypt. For me, not for you.",
 "...Na gut. Vielleicht auch für euch.":"...Fine. Maybe for you too.",
 "Als wir Kinder waren, hast du nachts immer gefragt, ob die Schatten kommen. Ich habe gesagt: Nicht, solange das Feuer brennt.":"When we were kids, you always asked at night if the shadows were coming. I said: not while the fire's burning.",
 "Und? Brennt es noch?":"And? Is it still burning?","Solange wir es nicht ausgehen lassen.":"As long as we don't let it go out.",
 "Nox legt sich quer vor Kaels Füße, als wolle er {ihn|sie} morgen nicht gehen lassen.":"Nox lies down across Kael's feet, as if he won't let {him|her} go tomorrow.",
 "*seufzt tief*":"*sighs deeply*",
 "Morgen fragen wir Aurelian, warum. Und dann müssen wir mit der Antwort leben.":"Tomorrow we ask Aurelian why. And then we have to live with the answer.",
 "Einer nach dem anderen schläft ein. Kael wacht bis zum Morgengrauen und sieht in die Glut.":"One by one they fall asleep. Kael keeps watch until dawn, staring into the embers.",
 "Durch eine Seitentür der Krypta schlüpfen Leute in grünen und braunen Mänteln. Der Alte Kreis.":"People in green and brown cloaks slip through a side door of the crypt. The Old Circle.",
 "Wir holen die Gefangenen aus den Zellen unter der Kathedrale. Die Ritter am linken Pfeiler sind beschäftigt. Mit uns.":"We're getting the prisoners out of the cells under the cathedral. The knights by the left pillar are busy. With us.",
 "Erhalten: 2 Heiltränke.":"Received: 2 healing potions.",
 "Irgendwo im Seitenschiff zerspringt Glas. Violetter Rauch steigt auf, und die Wächter rennen los.":"Somewhere in the side aisle glass shatters. Violet smoke rises, and the guards run off.",
 "Ich halte euch die Wächter vom Hals, Kael. Nicht aus Freundschaft. Wer Aurelian stürzt, macht mir die Nacht leichter.":"I'll keep the guards off you, Kael. Not out of friendship. Whoever topples Aurelian makes my night easier.",
 "Im Mittelgang steht Bruder Benedikt vor den Inquisitoren. Er hält eine Kerze in beiden Händen.":"Brother Benedikt stands before the inquisitors in the nave. He holds a candle in both hands.",
 "Ich habe Euch den Eid abgenommen, Kael. Ich weiß nicht mehr, wem von uns beiden er gilt.":"I took your oath, Kael. I no longer know which of us it binds.",
 "Geht. Ich habe Euch nicht gesehen. Brüder, zurück in die Sakristei!":"Go. I haven't seen you. Brothers, back to the sacristy!",
 "Wir sind nicht allein, Kael.":"We're not alone, Kael.",
 "Tarek. Du hast dein Schwert immer zu tief gehalten.":"Tarek. You always held your sword too low.",
 "Und Ihr Euer Siegel immer zu hoch, Herr.":"And you your seal too high, my lord.",
 "Du hast {ihn|sie} damals aufgefangen. Am Apfelbaum. Ich habe es vom Fenster aus gesehen.":"You caught {him|her} back then. At the apple tree. I saw it from the window.",
 "Einer musste es ja tun.":"Someone had to.",
 "Du hast gewonnen, Kael. Schon wieder. Mach wenigstens diesmal etwas Gutes daraus.":"You won, Kael. Again. At least this time, make something good of it.",
 "Tarek wischt sich das Blut von der Lippe und geht. Diesmal sieht er sich noch einmal um.":"Tarek wipes the blood from his lip and leaves. This time he looks back once.",
 "Warum hast du mich fortgegeben? Die Wahrheit. Nur dieses eine Mal.":"Why did you give me away? The truth. Just this once.",
 "Und ich dachte, wenn du das Siegel von klein auf trägst, tut es nicht so weh. Dann weißt du nie, wie die Welt ohne es aussieht.":"And I thought if you wore the seal from childhood, it wouldn't hurt so much. Then you'd never know what the world looks like without it.",
 "Du wolltest mich schützen. Indem du mich blind gemacht hast.":"You wanted to protect me. By making me blind.",
 "Ja. Und es hat funktioniert. Bis heute.":"Yes. And it worked. Until today.",
 "Magnus sieht zu Kael auf. Er wartet auf ein Urteil.":"Magnus looks up at Kael. He's waiting for a verdict.",
 "„Ich vergebe dir.“":"“I forgive you.”","„Du wirst dich verantworten.“":"“You will answer for this.”","Schweigen":"Say nothing",
 "Ich vergebe dir. Nicht, weil du es verdienst. Sondern weil ich nicht so werden will wie du.":"I forgive you. Not because you deserve it. Because I don't want to become like you.",
 "Magnus senkt den Kopf. Zum ersten Mal seit zwanzig Jahren weint er.":"Magnus lowers his head. For the first time in twenty years, he weeps.",
 "Du wirst vor denen stehen, die überlebt haben. In Weidenau. Und du wirst ihnen zuhören, so lange sie reden wollen.":"You will stand before those who survived. In Weidenau. And you will listen to them for as long as they want to talk.",
 "...Das ist gerecht. Das ist mehr, als ich ihnen gegeben habe.":"...That is just. It's more than I gave them.",
 "Kael sagt nichts. {Er|Sie} dreht sich um.":"Kael says nothing. {He|She} turns away.",
 "Hinter Kael schleift ein Schwert über den Marmor. Dann ist es still.":"Behind Kael a sword scrapes across the marble. Then it's quiet.",
 "Tarek ging nach Kessel und pflanzte einen Apfelbaum neben den Brunnen. Er sagt, es sei der falsche. Die Äpfel schmecken trotzdem.":"Tarek went to Kessel and planted an apple tree by the well. He says it's the wrong one. The apples taste good anyway.",
 "Tarek weigerte sich, ein neues Siegel zu tragen. Ich sehe auch so genug, sagte er. Er wurde der erste Lehrer der neuen Siegelträger.":"Tarek refused to wear a new seal. I see enough as it is, he said. He became the first teacher of the new seal bearers.",
 "Tarek kam mit in die Berge. Er und Kael streiten bis heute darüber, wer damals vom Apfelbaum gefallen ist.":"Tarek came along to the mountains. He and Kael still argue about who fell out of the apple tree back then.",
 "Von Tarek hörte man nur noch Geschichten. An Kreuzungen erzählen Kinder von einem Mann mit silbernem Haar, der sie nachts über die Grenze bringt.":"Of Tarek there were only stories. At crossroads, children tell of a silver-haired man who takes them across the border at night.",
 "Magnus legte sein Amt nieder. Jeden Herbst besucht er Weidenau. Er spricht mit niemandem, aber er repariert die Zäune.":"Magnus resigned his post. Every autumn he visits Weidenau. He speaks to no one, but he mends the fences.",
 "Magnus stand ein Jahr lang auf dem Dorfplatz von Weidenau und hörte zu. Als niemand mehr etwas zu sagen hatte, ging er.":"For a year Magnus stood in the square of Weidenau and listened. When no one had anything left to say, he left.",
 "Was aus Magnus wurde, weiß niemand. Kael hat nie gefragt.":"No one knows what became of Magnus. Kael never asked.",
 "Im Frühjahr fing der Orden einen Siegelbrecher mit silbernem Haar. Kael war dabei. {Er|Sie} sah nur einen Schatten, der etwas von einem Apfelbaum murmelte.":"In spring the Order caught a silver-haired sealbreaker. Kael was there. {He|She} saw only a shadow muttering something about an apple tree.",
 "Die Nacht in Weidenau":"The Night in Weidenau","Der Apfelbaum":"The Apple Tree","Die Nacht vor Aurenhall":"The Night Before Aurenhall","Mein Vater":"My Father",
 "In Weidenau hat ein Schatten Siedler gegen Schatten verteidigt. Das ergibt keinen Sinn. Ich habe beschlossen, nicht weiter darüber nachzudenken.":"In Weidenau a shadow defended settlers against shadows. It makes no sense. I've decided not to think about it any more.",
 "In Weidenau hat ein Schatten Ordensleute verteidigt. Das Siegel hat geflackert, als wüsste es selbst nicht, was es zeigen soll.":"In Weidenau a shadow defended Order folk. The seal flickered, as if it didn't know itself what to show.",
 "Tarek hat in Weidenau Siedler beschützt. Ordensleute. Er fragt nicht, wem er hilft. Ich frage zu viel und helfe zu wenig.":"Tarek protected settlers in Weidenau. Order folk. He doesn't ask whom he helps. I ask too much and help too little.",
 "Tarek hat am Ausgang der Höhle auf mich gewartet. Er erinnert sich an alles, was ich vergessen habe. Ich habe ihn fast nicht wiedererkannt. Er mich sofort.":"Tarek waited for me at the cave exit. He remembers everything I forgot. I almost didn't recognize him. He knew me at once.",
 "Die letzte Nacht vor Aurenhall. Alle haben etwas gesagt, das sie sonst nie sagen. Ich habe nur zugehört. Das lerne ich gerade erst.":"The last night before Aurenhall. Everyone said something they never say. I only listened. I'm only just learning how.",
 "Mein Vater wollte mich schützen und hat mich blind gemacht. Ich weiß nicht, ob das Liebe war. Ich weiß nur, dass ich es anders machen will.":"My father wanted to protect me and made me blind. I don't know if that was love. I only know I want to do it differently."
});
