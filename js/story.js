// Sunseal · Story: alle Szenen und Kapitel
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig.
/* ---------- Szenen ---------- */
async function intro(){
  mode='black';
  await Nar('Im 812. Jahr nach der Lichtweihe.');
  await Nar('In den Grenzlanden breitet sich die Schattenseuche aus. Wer ihr verfällt, wird zum Dämon.');
  await Nar('Der Sonnenorden ruft seine Ritter zum Feldzug.');
  await say('Kael','Ich bin Kael, {Ritter|Ritterin} des Ordens. Ich habe geschworen, das Licht zu schützen. Was immer es kostet.',{narr:1});
  await fadeTo(1,10);mode='walk';placePlayer(13,7);S.dir=0;await kapJetzt();await fadeTo(0,500);
  await wolfIntro();
  await koenigSzene();
  await say('Aurelian','Kael, {mein Sohn|meine Tochter}. Weidenau, das Dorf jenseits des Grenzwegs, ist gefallen. Seine Bewohner sind zu Schatten geworden.');
  await Nar('Aurelian greift nach dem kleinen Siegel an Kaels Hals. {Er|Sie} trägt es, seit {er|sie} als Kind in den Orden kam.');
  await say('Aurelian','Dein Novizensiegel. Du hast es nie abgelegt, wie ich es dir gesagt habe. Bis heute hat es geschlafen.');
  await Nar('Aurelian setzt das kleine Siegel in eine Fassung aus Gold und spricht die Weihe. Es wird zum Sonnensiegel.');
  await say('Aurelian','Jetzt ist es wach. Es zeigt dir die wahre Gestalt der Verderbnis. Was es dir als Schatten zeigt, ist nicht mehr menschlich.');
  await Nar('Kael legt das Sonnensiegel an. Warmes Licht durchströmt {seine|ihre} Brust.');
  await say('Aurelian','Lyra, unsere Heilerin, und Brann, ein Schwert aus dem Süden, begleiten dich. Auch sie tragen ein Siegel.');
  await say('Aurelian','Reinige das Land. Danach werden unsere Siedler es neu bestellen, wie es dem Licht gefällt.');
  S.party.push(mkMember('lyra'),mkMember('brann'));
  await Nar('Lyra und Brann schließen sich an.');
  await Ly('Kael! Vielleicht gibt es ein Heilmittel. Vielleicht können wir die Leute dort zurückholen.');
  await Br('Sold gibt es nach der Rückkehr, ja? Gut. Hübsches Ding, so ein Siegel.');
  await K('Für das Licht.');
  S.flags.intro=1;save();
  await say('','Pfeiltasten laufen, Leertaste spricht, Esc öffnet das Menü. Das Stadttor liegt im Osten.',{narr:1});
  if(OPT.guide)await say('','Unten links steht immer dein aktuelles Ziel, und der goldene Pfeil zeigt dir den Weg dorthin. Abschalten kannst du die Zielhilfe in den Einstellungen.',{narr:1});
}
// Spielanfang: König Severus segnet den Feldzug, kurz und herablassend
async function koenigSzene(){
  BGM='koenig';music('koenig');
  try{await koenigSzene0()}finally{BGM=null}
}
async function koenigSzene0(){
  await Nar('Der Hof der Sonnenburg. König Severus, der Sonnenkönig, ist selbst gekommen, um den Feldzug zu segnen.');
  await say('König Severus','Das also ist {der Ritter|die Ritterin}, von {dem|der} mir Aurelian so viel erzählt. Kleiner, als ich dachte.');
  if(has('wolf'))await wolfKoenig();
  await K('Majestät. Ich diene dem Licht.');
  await say('König Severus','Du dienst mir. Das Licht ist nur der Weg, auf dem du gehst.');
  await say('König Severus','Die Grenzlande verweigern mir seit drei Jahren den Zehnten. Undankbares Land. Es braucht neue Hände. Treuere.');
  await say('Aurelian','...Majestät. Kael muss bald aufbrechen.');
  await say('König Severus','Dann soll {er|sie} gehen. Säubere mir das Land, Kael. Um den Rest kümmere ich mich.');
  await say('König Severus','Und Kael... das Siegel wird dir stehen. Deinem Vater stand es auch.');
  await Nar('Der König wendet sich ab, bevor Kael antworten kann. Aurelian sieht ihm lange nach.');
  await K('Mein Vater hat ein Siegel getragen? Du hast mir nur gesagt, dass er gefallen ist.');
  await say('Aurelian','Er war ein Siegelträger, und er ist für das Licht gefallen. Auf seinem Schlachtfeld habe ich dich gefunden. Mehr musst du nicht wissen.');
  await K('Ich weiß nichts mehr von der Zeit davor. Nicht einmal sein Gesicht.');
  await say('Aurelian','Das Licht hat dir diese Last abgenommen. Sei dankbar.');
  S.flags.koenig=1;
}
async function talkAurel(){
  if(S.chap<=1&&!S.flags.hirte)return say('Aurelian','Das Licht ist mit dir, Kael. Weidenau liegt im Osten, hinter dem Grenzweg.');
  if(!S.flags.ch3){
    if(!S.flags.bericht){S.flags.bericht=1;
      await say('Aurelian','Weidenau ist rein? Gut gemacht. Jedes gesäuberte Haus ist ein Haus für einen Gläubigen.');
      await say('Aurelian','Du bist mein bestes Werkzeug. Das beste, das ich je hatte.');
      await berichtWahl();
      await say('Aurelian','Doch die Brut ist geflohen. Zur Küste, in die Berge, ins Moor. Wo sie sich sammelt, keimt die Seuche neu.');
      await say('Aurelian','Säubere alle drei Gebiete: die Möwenbucht, den Bergpass und das Irrmoor. Danach der Nebelwald im Norden.');
      if(has('brann')&&!S.flags.kessel){await Br('Kessel liegt auf dem Weg. Südlich vom Grenzweg.');await Br('Ich will da einmal hin, {Kleiner|Kleine}. Nur einmal. Kommst du mit?');await K('Natürlich, Brann.')}
      save();
    }else await say('Aurelian',ch2Open()?'Der Nebelwald wartet, Kael. Die Brut darf keine Zuflucht finden.':'Alle drei Gebiete, Kael: die Bucht, der Pass und das Moor. Erst dann der Wald.');
    if(!S.flags.gift1){S.flags.gift1=1;await say('Aurelian','Nimm die {Sonnenklinge|Sonnensense}. Geschmiedet aus dem Gold, das die Siedler dem Orden für das neue Land gezahlt haben.');await gainGear('sonnenklinge','Erhalten')}
    return;
  }
  if(!S.flags.bericht3){S.flags.bericht3=1;
    await say('Aurelian','Lyra hat uns also verlassen. Bedauerlich. Zweifel ist die erste Stufe der Verderbnis.');
    if(has('ivette')){
      await K('Schwester Ivette war schon unterwegs, bevor Lyra gegangen ist.');
      await say('Aurelian','Lyra hat an Mutter Oda geschrieben. „Wenn wir im Nebelwald wieder auf Kinder treffen, gehe ich.“ Ich lese, was meine Siegelträger schreiben.');
      await K('Und mir hast du nichts gesagt?');
      await say('Aurelian','Du hättest auf sie geachtet statt auf den Wald. Du solltest eine Heilerin haben, keine Sorge.')}
    await say('Aurelian','Die Brut flieht nach Süden, in die Dornenklamm. Dort gibt es Höhlen, älter als der Orden. Welche, steht im Landbuch.');
    await say('Aurelian','Geh nach Aurenhall. Das Landbuch liegt im Archiv unter der Kathedrale. Der Erzbischof lässt dich ein.');
    await say('Aurelian','Und noch etwas. Unten im Kerker tobt der Kettenkoloss. Bann ihn, bevor du aufbrichst. Ich dulde keine Schatten in meinem Haus, während du fort bist.');
    await say('Aurelian','Die Mine am Grenzweg liefert kein Mondsilber mehr. Ohne Silber keine neuen Siegel. Sieh nach, was dort unten haust.');
    await say('Aurelian','Und vom Sternenturm am Pass aus sieht man den Weg in die Klamm. Steig bis zur fünften Etage. Dort steht eine Tafel, die den Weg beschreibt.');
    if(has('ivette'))await say('Ivette','Das Archiv... Dort durfte ich nie hinein.');
    save();
  }else await say('Aurelian',ch3Open()?'Vollende dein Werk in der alten Höhle, Kael.':'Das Landbuch und der Koloss, Kael. Dann die Höhle.');
  if(!S.flags.gift2){S.flags.gift2=1;await say('Aurelian','Trage Harnisch und Helm der Sonne. Wer sie sieht, soll wissen, wem das Land gehört.');await gainGear('sonnenharnisch','Erhalten');await gainGear('sonnenhelm','Erhalten')}
}
async function talkMara(){
  if(!S.flags.hirte){if(S.memo.includes('brot'))return say('Mara','Habt Ihr das Brot noch? Gut. Jorin wird sich so freuen.');await say('Mara','Mein Junge, Jorin, ist Schäfer in Weidenau. Wenn du ihn siehst, sag ihm, seine Mutter wartet.');return K('Ich halte die Augen offen, Mutter.')}
  if(S.memo.includes('brot')&&!S.flags.maraFrage){S.flags.maraFrage=1;
    await say('Mara','{Herr Ritter|Frau Ritterin}! Habt Ihr meinem Jorin das Brot gegeben?');
    const r=await ask('Mara sieht Kael an. Ihre Hände zittern.',['„Er hat sich sehr gefreut.“','Schweigen']);
    if(r===0){await K('Er hat sich sehr gefreut.');await say('Mara','Das Licht segne Euch! Ich wusste es. Ich wusste, dass er lebt.');if(has('lyra'))await Nar('Lyra dreht sich weg.')}
    else{await Nar('Kael sagt nichts. Mara nickt langsam, als hätte sie verstanden.');await say('Mara','...Danke, dass Ihr nicht lügt.')}
    return}
  await say('Mara','{Herr Ritter|Frau Ritterin}! Habt Ihr meinen Jorin gesehen? Weidenau... ist er...?');
  await K('Weidenau ist gefallen. Es tut mir leid.');
  if(S.memo.includes('brief')&&S.seal)await Nar('Der Brief in Kaels Tasche ist voller Schattenrunen. Er hat nichts mit ihr zu tun.');
}
async function talkBischof(){
  const f=S.flags;
  if(!f.bischof){f.bischof=1;
    await say('Erzbischof','{Ritter|Ritterin} Kael! Die Kathedrale des Lichts segnet Euren Feldzug.');
    await say('Erzbischof','Aurelian schreibt, die Grenzlande seien bald rein. Dann kann das Werk beginnen.');
    await K('Welches Werk, Eminenz?');
    await say('Erzbischof','Die Besiedlung natürlich. Dreihundert Familien warten. Gottes Erde gehört den Gläubigen, {mein Sohn|meine Tochter}.');
    if(has('lyra'))await Ly('...Und die, die dort schon wohnen?');
    await say('Erzbischof','Dort wohnen nur Schatten, Kind. Das Siegel lügt nicht.');if(!(f.hexe&&(f.bericht3||f.gift2)&&!f.route))return}
  if(f.hexe&&(f.bericht3||f.gift2)&&!f.route)return enterArchiv();
  await say('Erzbischof',S.seal?'Das Licht ist mit Euch, {Ritter|Ritterin}. Kehrt zurück, wenn das Land rein ist.':'Ihr tragt das Siegel nicht mehr? ...Wache!');
}
async function talkSchreiber(){
  if(S.memo.includes('urkunde')){await say('Schreiber','Ich kopiere Landkarten. Weidenau wird in Parzellen geteilt. Die Brunnen sind schon eingetragen.');return}
  await say('Schreiber','Ah, {Ritter|Ritterin} Kael! Könnt Ihr diese Abschrift dem Hohepriester bringen? Sie gehört in die Burg.');
  addMemo('urkunde');sfx('ok');
  if(S.seal){await Nar('Ein Erlass voller heiliger Formeln. Die Buchstaben verschwimmen. Kael liest nur ein Wort: „Reinigung“.');await K('Die Grenzlande werden gereinigt. Wie es sein soll.')}
  else{await Nar('„Landzuteilung Weidenau: 300 Familien. Die bisherigen Bewohner sind zu entfernen.“');await K('...Zu entfernen.')}
}
async function talkSiedler(){
  if(S.chap>=3){await say('Siedler','Die ersten Wagen sind schon in Weidenau. Wir fahren mit den nächsten.');await say('Siedler','Man sagt, die Häuser waren noch eingerichtet. Mit Brunnen und bestellten Feldern. Ganz leer!');if(has('lyra'))await Ly('...Ganz leer.');return}
  await say('Siedler','Dreihundert Familien! Wir ziehen nach Weidenau, sobald die Ritter fertig sind.');
  await say('Siedler','Man sagt, dort stehen schon Häuser. Mit Brunnen und bestellten Feldern. Ganz leer!');
  if(has('lyra'))await Ly('...Ganz leer.');
}
async function talkSiedlerin(){
  await say('Siedlerin',S.flags.hirte?'Ihr wart in Weidenau? Wie ist es dort? Sind die Gärten schön?':'Wann ist es endlich so weit? Unsere Wagen stehen seit Wochen gepackt.');
  if(S.flags.hirte&&S.seal)await K('Die Gärten... sind sehr gepflegt.');
}
async function talkGefangener(){
  if(S.seal){await say('Gefangener',garble(gT('{Herr|Herrin} Kael... Ihr kennt mich. Ich habe Euch Brot verkauft. Bitte...'),GP()));await K('Ein Schatten, der mit meinem Namen lockt. Widerlich.');await Nar('Und doch... Kael kennt diese Stimme. Der Geruch von frischem Brot, irgendwo auf dem Markt.');await addRiss('gerd');return}
  await say('Gefangener','{Herr|Herrin} Kael? Ihr seht mich an. Ihr seht mich wirklich an.');
  await say('Gefangener','Ich bin Gerd, der Bäcker aus Weidenau. Sie haben mich geholt, weil ich nicht gehen wollte.');
}
async function talkHeilerin(){
  if(S.seal){await say('Gefangene',garble(gT('Leise... die Wärter hören alles. Ihr seid krank, {Ritter|Ritterin}. Eure Augen sind krank.'),GP()));if(has('lyra'))await Ly('Was hat sie gesagt, Kael?');await K('Nur Zischen. Weiter.');await Nar('Krank. Das Wort bleibt hängen, so klar, als hätte sie es ohne Zischen gesagt.');await addRiss('heilerin');return}
  await say('Gefangene','Das Siegel ist ab. Gut. Dann seht Ihr jetzt, was Euer Orden ist.');
}
async function bossKoloss(){
  await say('Kettenkoloss',garble(gT('Kael? Bist du das, {Junge|Mädchen}? Du hast mir früher am Blasebalg geholfen! Hol mich hier raus!'),GP()));
  await K(S.seal?'Ein Koloss aus Ketten. Er kennt meinen Namen. Schattenzauber.':'...Ansgar?');
  await battle(['koloss'],{boss:1,intro:'Der Kettenkoloss reißt an seinen Ketten!'});
  S.flags.koloss=1;addMemo('kette');
  await Nar(S.seal?'Der Koloss zerfällt. Zurück bleibt ein einzelnes Kettenglied.':'Ansgar sinkt in seine Ketten zurück. Er rührt sich nicht mehr.');
  if(S.seal){await sealGlimpse('schmied','Ein Schmied hängt in seinen eigenen Ketten. Er hat Kaels Namen gerufen.');await K('Schattenzauber. Er will, dass ich zweifle.')}
  if(has('lyra'))await Ly('Das Kettenglied trägt das Zeichen des Ordens, Kael.');
  await K(S.seal?'Natürlich. Der Orden hat ihn gebannt.':'Ich weiß. Ich weiß es jetzt.');
  const g2=['riesenhammer','schattenfaenger','lebensbaum'].find(k=>EQ[k]&&!S.gear[k]&&EQ[k].who.some(id=>has(id)));
  if(g2)await gainGear(g2,'Gefunden');
  save();
}
async function bossHauke(){
  await say('Gezeitenfürst',garble('Keinen Schritt weiter! Das letzte Boot legt gerade ab!',GP()));
  if(has('brann'))await Br('Da draußen auf dem Wasser. Ein Boot. Voll mit... Schatten, was?');
  await K('Das Licht lässt keinen entkommen.');
  await battle(['hauke'],{boss:1,intro:'Der Gezeitenfürst hebt seinen Anker!'});
  S.flags.hauke=1;addMemo('muschel');
  await Nar(S.seal?'Der Gezeitenfürst stürzt ins Wasser. Am Steg hängt eine Muschelkette.':'Hauke fällt ins Wasser. Draußen auf dem Meer wird ein Segel kleiner und kleiner.');
  if(S.seal){await sealGlimpse('kapitaen','Ein alter Mann treibt im Hafenwasser. Draußen ein Boot voller Kinder.');await K('Nein. Das Siegel irrt nicht.')}
  if(has('lyra'))await Ly(S.seal?'Das Boot... es ist entkommen.':'Sie haben es geschafft. Wenigstens die.');
  S.items.feder=(S.items.feder||0)+2;await Nar('Gefunden: Phönixfeder ×2');
  await bootWahl();
  save();
}
/* ---------- Entscheidungen in Kapitel 2: bequem oder unbequem ---------- */
async function berichtWahl(){
  if(S.flags.bericht1!=null)return;
  await say('Aurelian','Unterschreib deinen Bericht. Ich habe ihn schon aufgesetzt: „Weidenau: keine Überlebenden. Land frei zur Ansiedlung.“');
  await K('Der König liest diese Berichte?');
  await say('Aurelian','...Der König liest alles. Unterschreib.');
  const r=await ask('Der Bericht liegt vor Kael. Die Feder ist schon getaucht.',['Unterschreiben','„Die Bewohner sind geflohen“ dazuschreiben']);
  if(r===0){S.flags.bericht1=1;S.gold+=150;addRuf('ruf_orden',1);await say('Aurelian','So spricht {ein treuer Ritter|eine treue Ritterin}. Nimm das. Der Orden vergisst seine Getreuen nicht.');await Nar('Erhalten: 150 Gold.');
    if(has('cassian'))await say('Cassian','Recht so. Wer flieht, ist schuldig. Das weiß jedes Kind.')}
  else{S.flags.bericht1=2;addRuf('ruf_orden',-1);await say('Aurelian','Geflohen. Du schreibst „geflohen“ in einen Bericht an den König?');await say('Aurelian','Dann ohne Lohn. Ich hoffe, das Siegel sieht klarer als du.');
    if(has('brann'))await Br('Hm. Hätte ich nicht gedacht.');await addRiss('bericht')}
}
async function bootWahl(){
  if(S.flags.boot!=null||!S.seal)return;
  await Nar('Am Steg wartet eine Ordenspatrouille mit einem schnellen Kutter. Draußen wird das Segel des letzten Boots kleiner.');
  await say('Ordensritter','{Herr|Herrin} Kael! Habt Ihr gesehen, wohin es fährt? Wir holen es ein, wenn Ihr es uns sagt.');
  const r=await ask('Das Boot ist noch zu sehen.',['Der Patrouille die Richtung zeigen','Schweigen']);
  if(r===0){S.flags.boot=1;S.gold+=120;addRuf('ruf_orden',1);await say('Ordensritter','Nach Süden, zu den Inseln. Danke! Der Orden zahlt für jeden Fang.');await Nar('Erhalten: 120 Gold.');
    if(has('cassian'))await say('Cassian','Gut gemacht, Kael. Keiner entkommt dem Licht.')}
  else{S.flags.boot=2;addRuf('ruf_kreis',1);await K('Ich habe nichts gesehen.');await say('Ordensritter','Nichts? Wie Ihr meint. Dann ist es verloren.');
    if(has('cassian'))await say('Cassian','Kael? Ihr habt doch... Nein. Ihr werdet Eure Gründe haben.');
    if(has('lyra'))await Ly('Danke.');await addRiss('boot')}
}
async function talkKind(){
  await say('Junge',S.chap<3?'Wenn ich groß bin, krieg ich auch ein Siegel! Dann seh ich auch die Dämonen!':'Stimmt es, dass Dämonen wie Menschen weinen können? Meine Schwester sagt das.');
}
async function talkBuerger(){
  await say('Bürger',S.chap<2?'Die Siedler warten schon. Sobald das Land rein ist, ziehen wir los. Ich nehme das Haus mit dem roten Dach!':'Weidenau ist gesäubert? Wunderbar. Mein Vetter will die Mühle. Habt Ihr sie heil gelassen?');
}
const STATN=()=>isEN()?{atk:'Attack',def:'Defence',mag:'Magic',spd:'Speed'}:{atk:'Angriff',def:'Abwehr',mag:'Magie',spd:'Tempo'};
function shopInfo(x){
  if(!x.gear)return`<h4>${esc(x.l)}</h4><p>${esc(IT[x.k].d)}</p>`;
  const it=EQ[x.k],N=STATN(),ks=['atk','def','mag','spd'];
  const bon=ks.filter(k=>it[k]).map(k=>`<span class="sb"><span>${N[k]}</span> <b class="${it[k]>0?'up':'dn'}">${it[k]>0?'+':''}${it[k]}</b></span>`).join('')+(it.fx||it.gfx?`<span class="sb">✦ <span>${esc(it.gfx||FXD[it.fx])}</span></span>`:'');
  const rows=S.party.filter(m=>it.who.includes(m.id)).map(m=>{const a=stats(m),b=stats({...m,eq:{...m.eq,[it.s]:x.k}}),cur=m.eq[it.s]===x.k;
    const ch=ks.filter(k=>b[k]!==a[k]).map(k=>`<span class="sb"><span>${N[k]}</span> ${a[k]} → <b class="${b[k]>a[k]?'up':'dn'}">${b[k]}</b></span>`).join('');
    return`<div class="sr"><em>${esc(m.n)}</em>${cur?'<span class="sb">✓ <span>angelegt</span></span>':ch||'<span class="sb">±0</span>'}</div>`}).join('');
  return`<h4><span>${esc(it.n)}</span> · <span>${esc(SLOT[it.s])}</span></h4><div>${bon||'<span class="sb">–</span>'}</div>${gnLaden(x.k)}${rows}`;
}
// Im Laden: was schon im Gepäck steckt. Bei Gegenständen alle Vorräte, das gewählte Stück hervorgehoben.
function shopBeutel(x,c){
  const p=c===2?Object.keys(IT).filter(k=>S.items[k]>0||x&&x.k===k).map(k=>`<span class="sb${x&&x.k===k?' jetzt':''}"><span>${esc(IT[k].n)}</span> <b>×${S.items[k]||0}</b></span>`).join(''):`<span class="sb"><b>×${S.gear[x.k]||0}</b></span>`;
  return`<div class="btl"><span>Im Gepäck</span> ${p||'<span class="sb">–</span>'}</div>`;
}
async function shop(who,greet,o={}){
  await say(who,greet);await rfHandelSatz(who);
  const tier=k=>(EQ[k].ch||1)<=S.chap&&(o.wide||(EQ[k].ch||1)>=S.chap-1);
  const cats=o.cats||(o.only!=null?[o.only]:[0,1,2]);
  while(true){
    const CN=['Waffen','Rüstungen, Helme, Schmuck','Gegenstände'];
    let c;
    if(cats.length===1){c=cats[0];if(o._once)break;o._once=1}
    else{c=await menu(cats.map(i=>({l:CN[i]})).concat([{l:'Fertig'}]),{cls:'side',title:`Gold: ${S.gold}`+rfLadenTitel()});if(c<0||c===cats.length)break;c=cats[c]}
    let st=0;
    while(true){
      let list;
      if(c===2)list=Object.keys(IT).filter(k=>(o.city||!IT[k].city)&&!IT[k].fest).map(k=>({k,l:IT[k].n,p:auPreis(IT[k].p)}));
      else list=Object.keys(EQ).filter(k=>EQ[k].p&&!EQ[k].nm===!o.nm&&(EQ[k].s==='r'?o.wide:tier(k))&&(c===0?EQ[k].s==='w':EQ[k].s!=='w')&&EQ[k].who.some(id=>has(id)))
        .sort((a,b)=>EQ[a].p-EQ[b].p).map(k=>({k,gear:1,l:EQ[k].n,p:auPreis(EQ[k].p),who:S.party.filter(m=>EQ[k].who.includes(m.id)).map(m=>m.n).join('/')}));
      const inf=el('shopi'),info=i=>{const x=list[i];if(!x&&c!==2){inf.style.visibility='hidden';return}inf.style.visibility='';inf.innerHTML=(x?shopInfo(x):'')+shopBeutel(x,c);if(!x)return;
        const it=x.gear&&EQ[x.k],m=it&&it.v&&S.party.find(m=>it.who.includes(m.id)); // so sieht das Stück an der Figur aus
        if(m){const c=document.createElement('canvas');c.width=150;c.height=166;c.className='shopfig';drawPrev(c,{...m,zeigH:it.s==='h',eq:{...m.eq,[it.s]:x.k}});inf.append(c)}};
      const r=await menu(list.map(x=>({l:x.l+(x.gear&&S.gear[x.k]?' ✓':''),r:(x.who?x.who+' · ':'')+(x.gear?'':`×${S.items[x.k]||0} · `)+x.p+' G',dis:S.gold<x.p})).concat([{l:'Zurück'}]),{cls:'side shopm shopl',title:`Gold: ${S.gold}`+rfLadenTitel(),start:st,move:info});
      inf.remove();
      if(r<0||r===list.length)break;
      const x=list[r];st=r;S.gold-=x.p;
      if(x.gear)await gainGear(x.k,'Gekauft');
      else{S.items[x.k]=(S.items[x.k]||0)+1;toast(`${x.l} gekauft`)}
    }
  }
}
async function inn(){
  const p=rfBett();// Preis je nach Ruf (ortsruf.js)
  const r=await ask(p===0?'Ein Bett für die Nacht? Für Euch kostet das nichts. Bleibt Ihr?':p===15?'Ein Bett für die Nacht kostet... fünfzehn Gold. Bleibt Ihr?':'Ein Bett für die Nacht kostet 10 Gold. Bleibt Ihr?',[p===0?'Übernachten (umsonst)':`Übernachten (${p} G)`,'Nein danke'],'Wirt');
  if(r!==0)return;
  if(S.gold<p)return say('Wirt','Ohne Gold kein Bett. Nicht mal für Helden.');
  S.gold-=p;await fadeTo(1,400);healAll();save();await sleep(400);await fadeTo(0,400);
  await say('Wirt','Gut geschlafen? Alle Kräfte sind zurück. (Spielstand gespeichert.)');
  if(S.flags.hehler&&has('brann')&&!S.flags.brannstory)await brannStory();
  else await campTalk();
}
const TALKS={
 cassian:[async()=>{await say('Cassian','Darf ich Euch etwas fragen, Kael? Habt Ihr je gezweifelt?');await K('Am Anfang. Einmal. Dann hat das Siegel geleuchtet, und ich wusste es wieder.');
   await say('Cassian','So geht es mir auch. Wenn ich unsicher bin, schaue ich auf Euer Siegel. Dann ist alles wieder klar.')},
  async()=>{await say('Cassian','Lyra und Brann sehen Euch manchmal so an. Als würden sie auf etwas warten.');await K('Sie haben nicht gesehen, was ich sehe.');
   await say('Cassian','Dann sehen wir es eben zu zweit. Einer allein kann sich irren. Zwei nicht.')},
  async()=>{await say('Cassian','Mein Vater war Stallmeister. Er hat gesagt, ein Mann ist nur so viel wert wie sein Eid.');await K('Und dein Eid?');
   await say('Cassian','Gilt dem König. Und dem Licht. Und seit dem Grenzweg auch Euch, Kael. Was auch kommt.')},
  async()=>{await say('Cassian','Feldherr Magnus hat mich ausgebildet. Er sagte immer: Ein Siegelträger, der zweifelt, ist schon tot.');await K('Und was denkst du?');
   await say('Cassian','Ich denke, er hat noch nie jemanden gehabt, der neben ihm sitzt, wenn er zweifelt.');
   await say('Cassian','Wenn Ihr je zweifelt, Kael, dann sagt es mir. Ich laufe nicht weg. Auch nicht, wenn ich Euch nicht verstehe.')}],
 morla:[async()=>{await say('Morla','Weißt du, was das Schönste an einer Hexe ist? Niemand erwartet, dass sie nett ist.');await K('Bist du denn nett?');
   await say('Morla','Ich koche Haferbrei für Leute, die sich vor deinem Orden verstecken. Entscheide selbst.')},
  async()=>{await say('Morla','Meine Mutter war Hebamme. Sie hat den halben Süden auf die Welt geholt. Dann nannte der Orden sie Hexe.');
   await K('Und du?');await say('Morla','Ich hab beschlossen, dass sie recht hatten. Wenn man schon brennen soll, dann mit Stil.')},
  async()=>{await say('Morla','Der Mond ist heute voll. Weißt du, was das heißt?');await K('Dass es hell ist?');
   await say('Morla','Dass meine Flüche doppelt wirken. Und dass ich dir vertraue, Ritterlein. Ein bisschen. Erzähl es keinem.')}],
 lyra:[async()=>{await Ly('Kannst du auch nicht schlafen?');await K('Ich denke an morgen. An den Feldzug.');
   await Ly('Weißt du, dass ich ein Findelkind bin? Mutter Oda hat mich vor der Klosterpforte gefunden. In einem Korb, mit einem Lied auf einem Zettel.');
   await K('Aurelian hat mich auch aufgelesen. Auf einem Schlachtfeld. Er sagt, das Licht hat mich ihm gezeigt.');
   await Ly('Dann sind wir beide Kinder von jemand anderem. Seltsam, oder?')},
  async()=>{await Nar('Lyra summt leise. Eine einfache Melodie, drei Töne, immer wieder.');await K('Das Lied von deinem Zettel?');
   await Ly(S.seal?'Ja. In Weidenau habe ich es wieder gehört. Eine Frau hat es gesungen, bevor... bevor wir kamen.':'Ja. In Weidenau haben es die Mütter gesungen. Man singt es überall in den Grenzlanden.');
   await K(S.seal?'Dämonen singen keine Wiegenlieder, Lyra.':'Und wir haben sie... diese Mütter...');
   await Ly(S.seal?'Nein. Das tun sie nicht.':'Sag es nicht. Bitte. Noch nicht.')},
  async()=>{await Ly('Kael, versprich mir etwas. Wenn ich einmal nicht mehr neben dir stehe: Sieh trotzdem hin. Auch wenn es weh tut.');
   await K('Du redest, als würdest du gehen.');await Ly('Ich rede, als wärst du mir wichtig. Das ist ein Unterschied.');
   await Nar('Lyra singt das Lied jetzt laut. Kael merkt sich jeden Ton.')}],
 brann:[async()=>{
   // Wer Kessel schon kennt, hört die Geschichte nicht noch einmal
   if(S.flags.kgrab||S.flags.kessel||S.flags.brannstory){await Br('Siehst du die Narbe? Die ist vom Brunnen in Kessel. Vom Rausklettern.');await K('Mit acht Jahren?');
     await Br('Einen halben Tag hab ich gebraucht. Seitdem mag ich keine Brunnen.');
     await K('Und trotzdem reitest du für den Orden?');await Br('Ich reite für Sold, {Kleiner|Kleine}. Hass macht nicht satt.');return}
   await Br('Siehst du die Narbe? Kessel, vor dreißig Jahren.');await K('Eine Schlacht?');
   await Br('Eine „Säuberung“. Der Orden kam in den Süden. Danach gab es mein Haus nicht mehr. Und meine Schwester auch nicht.');
   await K('Und trotzdem reitest du für den Orden?');await Br('Ich reite für Sold, {Kleiner|Kleine}. Hass macht nicht satt.')},
  async()=>{await Nar('Brann wirft drei Würfel in den Staub.');await Br('Zwei Sechsen und eine Eins. Selbst das Glück hat schlechte Tage.');
   await K('Du spielst um Geld?');await Br('Ich spiel um Zeit. Wenn ich nachts die Würfel zähle, zähl ich nicht die Gesichter.');await K('Welche Gesichter?');
   await Br(S.seal?'Vergiss es. Das Feuer macht mich alt.':'Die von Weidenau. Du zählst sie jetzt auch, oder?')},
  async()=>{await Br('Weißt du, warum ich bei dir bleibe? Nicht wegen dem Sold.');await K('Warum dann?');
   await Br('Weil du fragst. Die anderen Ritter fragen nie. Das ist gefährlich. Für dich und für die da oben.');
   await Br('Wenn’s hart auf hart kommt, steh ich neben dir. Schulter an Schulter.')}],
 sigrun:[async()=>{await say('Sigrun','Im Norden zünden wir an solchen Abenden ein zweites Feuer an. Für die, die nicht mehr am ersten sitzen.');
   await K('Für wen würdest du es anzünden?');await say('Sigrun','Für meine Einheit. Zwölf Leute. Unser Fürst kannte uns nach dem Krieg nicht mehr.');
   await say('Sigrun','Seitdem trage ich kein Wappen. Und kein Siegel.')},
  async()=>{await K('Was machst du mit dem ganzen Gold?');await say('Sigrun','Meine Schwester hat drei Kinder. Ihr Mann ist im Krieg geblieben. Ich schicke ihnen jeden Sold.');
   await say('Sigrun','Lach nicht. Eine Söldnerin mit Herz ist schlecht fürs Geschäft.');await K('Ich lache nicht.');await say('Sigrun','Gut. Sonst hätte ich dich in den Schnee geworfen.')},
  async()=>{await say('Sigrun','Im Norden gibt es einen Schwur, den man nur einmal im Leben spricht.');
   await say('Sigrun','„Meine Klinge an deiner Seite, bis einer von uns fällt. Und dann noch drei Hiebe länger.“');await K('Du schwörst ihn mir?');
   await say('Sigrun','Ich schwöre ihn {dem|der}, die du gerade wirst. {Den Ritter|Die Ritterin} von vorher mochte ich nicht besonders.')}],
 ivette:[async()=>{await say('Ivette','Ich habe noch nie draußen geschlafen. In der Kathedrale gibt es keinen Himmel, nur gemalte Sterne.');
   await K('Und? Gefallen dir die echten?');await say('Ivette','Sie sind unordentlich. Und schöner.')},
  async()=>{await say('Ivette','Der Hohepriester hat mir aufgetragen, über Euch zu berichten. Jeden Abend ein Brief.');await K('Und was schreibst du?');
   await say('Ivette',S.seal?'Dass Ihr tapfer seid. Und dass Ihr im Schlaf redet. Den zweiten Teil lasse ich weg.':'Nichts mehr. Den letzten Brief habe ich verbrannt.')},
  async()=>{await say('Ivette','In der Kathedrale lehrt man, Heilung sei ein Geschenk des Lichts. Nur für die Würdigen.');
   await say('Ivette','Aber das Licht fragt nicht, wen es wärmt. Das habe ich hier draußen gelernt.');await K('Dann heil, wen du willst, Ivette.');
   await say('Ivette','Das werde ich. Unter echten Sternen.')}]
};
// Persönliche Quests der Begleiter
const PQN={cassian:'Cassian',brann:'Brann',sigrun:'Sigrun',ivette:'Ivette',morla:'Morla'};
const PQ={
 brann:{t:'Asche von Kessel',map:'pass',x:21,y:4,look:'raeuber',where:'Bergpass, oben im Nordosten',
  start:async()=>{await Br('Kael. In der letzten Schenke hab ich was gehört. Über den Mann, der Kessel angezündet hat.');await K('Der Hauptmann der Säuberung?');
   await Br('Veit. Hat den Orden verlassen, mit vollen Taschen. Jetzt hält er mit ein paar Raubrittern den Bergpass. Oben im Nordosten.');
   await Br('Ich will ihm ins Gesicht sehen. Nur einmal. Kommst du mit?');await K('Natürlich.')},
  run:async()=>{await Nar('Ein Mann in einem zerschlissenen Ordensmantel wärmt sich an einem Feuerkorb. Neben ihm lehnt ein altes Ordensschwert.');
   await say('Veit','Ordensleute. Hat Aurelian mich am Ende doch noch gefunden?');await Br('Nicht Aurelian. Kessel.');
   await say('Veit','Kessel... Das war ein Befehl. Ich hab tausend Befehle befolgt. Ich weiß nicht mal mehr, welches Dorf das war.');
   await Br('Ich weiß es noch. Jedes einzelne Haus.');await say('Veit','Dann komm und hol dir, weswegen du gekommen bist, Söldner.');
   if(await battle(['veit'],{boss:1,intro:'Hauptmann Veit zieht sein altes Ordensschwert!'})!=='win')return false;
   await Nar('Veit liegt im Schnee. Brann hebt die Axt über den Kopf.');
   const r=await ask('Was sagst du zu Brann?',['„Es ist deine Entscheidung.“','„Er ist es nicht wert.“']);
   if(r===1)await K('Er ist es nicht wert, Brann. Lass ihn mit dem leben, was er getan hat.');else await K('Es ist deine Entscheidung. Ich stehe hinter dir, egal wie.');
   await Nar('Lange steht Brann über ihm. Dann lässt er die Axt sinken.');
   await Br('Wenn ich ihn erschlage, bin ich nur der nächste Veit. Kessel hätte nichts davon.');
   await Br('Steh auf. Geh. Und erzähl jedem, den du triffst, was in Kessel passiert ist. Jedem.');
   await Nar('Veit stolpert davon. In seinem Lager liegt eine Axt mit Brandspuren am Griff.');
   await Br('Die ist aus Kessel. Aus der Schmiede meines Vaters. Ich dachte, die gibt es nicht mehr.');
   await gainGear('kesselglut','Erhalten');
   await Br('Danke, {Kleiner|Kleine}. Dass du mitgekommen bist. Und dass du mich hast entscheiden lassen.')}},
 sigrun:{t:'Das zweite Feuer',map:'moor',x:3,y:10,look:'knochenbanner',where:'Irrmoor, am Westrand',
  start:async()=>{await say('Sigrun','Erinnerst du dich an meine Einheit? Die Zwölf?');await K('Die dein Fürst vergessen hat.');
   await say('Sigrun','Sie liegen im Irrmoor. Unsere letzte Schlacht war dort, und das Moor hat keinen zurückgegeben. Man sagt, ihre Knochen wandern nachts.');
   await say('Sigrun','Ich will das zweite Feuer für sie anzünden. Dort, wo sie gefallen sind. Am Westrand. Hilfst du mir?');await K('Zeig mir den Weg.')},
  run:async()=>{await Nar('Zwischen den Binsen steckt ein zerrissenes Banner im Schlamm. Darum liegen Knochen, sorgfältig im Kreis.');
   await say('Sigrun','Das ist unser Banner. Der weiße Wolf.');
   await Nar('Die Knochen beginnen zu klappern. Sie fügen sich zusammen, zu etwas Großem.');
   await say('Sigrun','Das sind nicht meine Leute. Das ist etwas, das sich ihre Knochen genommen hat. Gib sie her!');
   if(await battle(['knochenbanner'],{boss:1,intro:'Ein Knochenbannerträger erhebt sich aus dem Moor!'})!=='win')return false;
   await Nar('Die Knochen fallen still zurück in den Schlamm.');
   await Nar('Sigrun schichtet Schilf und Treibholz auf und entzündet ein zweites Feuer. Leise spricht sie zwölf Namen.');
   await say('Sigrun','Jetzt können sie schlafen.');
   await say('Sigrun','Das Schwert unter dem Banner gehörte unserem Hauptmann. Er hätte gewollt, dass es weiterkämpft. An meiner Seite. An deiner.');
   await gainGear('zwoelfschwur','Erhalten');
   await say('Sigrun','Das Feuer brennt weiter. Hier kann man jetzt rasten.')}},
 ivette:{t:'Gemalte Sterne',map:'kloster',x:14,y:13,look:'inquis',where:'Kloster Morgenstein',
  start:async()=>{await say('Ivette','Ich habe einen Brief bekommen. Von Schwester Agnes im Kloster Morgenstein.');await K('Was schreibt sie?');
   await say('Ivette','Bruder Kasimir ist dort. Mein alter Lehrer, ein Inquisitor. Er sucht nach Flüchtlingen.');
   await say('Ivette','Er hat mir beigebracht, dass Heilung nur den Würdigen gehört. Ich muss ihm sagen, dass er sich irrt. Bevor er jemanden verbrennt.')},
  run:async()=>{await say('Kasimir','Ivette. Mein Kind. Du hast aufgehört, Briefe zu schreiben.');await say('Ivette','Ich habe angefangen hinzusehen, Bruder Kasimir.');
   await say('Kasimir','Diese Leute sind Ketzer. Sie verstecken Schatten hinter Klostermauern.');
   await say('Ivette','Es sind Bauern. Kinder. Ich habe ihre Wunden verbunden.');
   await say('Kasimir','Dann hat die Dunkelheit dich schon erreicht. Ich werde dich reinigen. So, wie ich es versprochen habe.');
   await say('Ivette','Kael. Bitte. Hilf mir, sie zu schützen.');
   if(await battle(['kasimir'],{boss:1,intro:'Bruder Kasimir entfacht heiliges Feuer!'})!=='win')return false;
   await say('Kasimir','Ein Inquisitor... besiegt von einer Novizin.');
   await say('Ivette','Von einer Heilerin. Halt still. Ich verbinde deine Wunden. Das Licht fragt nicht, wen es wärmt.');
   await Nar('Kasimir starrt sie lange an. Dann lässt er sich verbinden, ohne ein Wort.');
   await say('Schwester Agnes','Ivette, nimm das. Ein Stab aus unserer alten Sternwarte. Unter seinem Licht sieht man den echten Himmel.');
   await gainGear('himmelsstab','Erhalten');
   await say('Ivette','Gemalte Sterne brauche ich nicht mehr.')}},
 morla:{t:'Mutters Buch',map:'wald',x:22,y:12,look:'dornmutter',where:'Nebelwald, Lichtung im Osten',
  start:async()=>{await say('Morla','Ritterlein. Ich muss dir was beichten. Mein Kessel ist nicht meiner.');await K('Wessen dann?');
   await say('Morla','Der meiner Mutter. Aber ihr Buch fehlt. Sie hat es im Nebelwald vergraben, unter der alten Eiche auf der östlichen Lichtung. Kurz bevor der Orden sie holte.');
   await say('Morla','Ich hab mich nie hingetraut. Dort wächst jetzt etwas. Etwas mit Dornen.');await say('Morla','Mit dir trau ich mich. Ein bisschen.')},
  run:async()=>{await Nar('Unter einer uralten Eiche wuchert ein Geflecht aus schwarzen Dornen. Es atmet.');
   await say('Morla','Da drunter liegt es. Mutters Buch. Und das Ding hat sich daran sattgefressen.');await Nar('Die Dornen richten sich auf.');
   if(await battle(['dornmutter'],{boss:1,intro:'Die Dornenmutter erwacht!'})!=='win')return false;
   await Nar('Die Dornen verdorren. Zwischen den Wurzeln liegt ein Bündel in Wachstuch.');
   await say('Morla','Ihre Handschrift. Rezepte gegen Fieber. Gegen Wehen. Gegen Angst.');
   await say('Morla','Kein einziger Fluch. Nicht ein einziger, Kael. Sie war nie eine Hexe.');await K('Und du?');
   await say('Morla','Ich bin die Tochter einer Hebamme. Das ist viel gefährlicher.');
   await Nar('Im Wachstuch steckt auch ein Stab. Am Kopf hängt ein silberner Mond.');
   await gainGear('hebammenstab','Erhalten')}}
};
async function pqStart(){
  S.pq=S.pq||{};
  const m=S.party.find(x=>PQ[x.id]&&!S.pq[x.id]&&(S.bond||{})[x.id]>=3);if(!m)return false;
  await Nar(`${m.n} setzt sich zu Kael ans Feuer. Sie wirkt ernster als sonst.`.replace('Sie wirkt',['brann','cassian'].includes(m.id)?'Er wirkt':'Sie wirkt'));
  await PQ[m.id].start();
  S.pq[m.id]=1;sfx('lvl');await Nar(`Neue Begleiterquest: „${PQ[m.id].t}“ (${PQ[m.id].where}).`);save();return true;
}
async function pqRun(id){
  const q=PQ[id];if(await q.run()===false)return;
  S.pq[id]=2;sfx('lvl');
  await Nar(`Begleiterquest abgeschlossen: „${q.t}“. ${PQN[id]} kämpft jetzt entschlossener: +10 % LP, +3 Angriff und Magie.`);save();
}
const BOND_GAP=4;
async function campTalk(){
  S.bond=S.bond||{};
  if(await pqStart())return;
  const c=S.party.filter(m=>TALKS[m.id]&&(S.bond[m.id]||0)<TALKS[m.id].length).sort((a,b)=>(S.bond[a.id]||0)-(S.bond[b.id]||0));
  if(!c.length)return;
  // Ein neues Gespräch gibt es erst nach ein paar gewonnenen Kämpfen, nicht bei jedem Rasten
  const left=BOND_GAP-((S.bw||0)-(S.bondW??-BOND_GAP));
  if(left>0){toast(left>1?`Nächstes Gespräch am Feuer nach ${left} weiteren Kämpfen`:'Nächstes Gespräch am Feuer nach einem weiteren Kampf');return}
  const m=c[0],i=S.bond[m.id]||0;
  await Nar(`${m.n} setzt sich zu Kael ans Feuer.`);
  await TALKS[m.id][i]();
  S.bond[m.id]=i+1;S.bondW=S.bw||0;
  const mx=TALKS[m.id].length;
  // S.bond zählt die Gespräche, vtWert (vertrauen.js) rechnet Kaels Taten dazu
  const v=vtWert(m.id);
  if(i+1===3){sfx('lvl');await Nar(v>=3?`${m.n} vertraut Kael jetzt ${mx>3?'tief':'ganz'}. Neue Technik: ${SK[BOND[m.id]].n}!`:`${m.n} hat viel mit Kael geredet, aber manche Tat steht noch zwischen ihnen. Neue Technik: ${SK[BOND[m.id]].n}!`)}
  if(i+1===mx&&mx>3){sfx('lvl');await Nar(v>=mx?`${m.n} vertraut Kael jetzt ganz. Was auch kommt, er bleibt.`:`${m.n} kennt Kael jetzt besser als die meisten. Aber manche Tat steht noch zwischen ihnen.`)}
  vtZeig([[m.id,1]]);
  if(!S.flags.h_bond){S.flags.h_bond=1;await info(`<h3>Vertrauen</h3><p>Nach gewonnenen Kämpfen setzt sich ein Gefährte am Lagerfeuer zu Kael. Jedes Gespräch stärkt das Vertrauen.</p><p>Bei vollem Vertrauen lernt der Gefährte eine besondere Technik. Und wer Kael ganz vertraut, bleibt eher bei ihm, wenn es schwer wird.</p><p>Auch deine Taten zählen: Jeder Gefährte beurteilt sie auf seine Art. Was den einen freut, enttäuscht vielleicht den anderen. Die Herzen im Menü zeigen, wie sehr dir jeder vertraut.</p>`)}
  save();
}
// Anschlagbrett in Aurenhall: Aufträge des Ordens
const QUESTS=[
 {id:'schleimq',t:'Schleimplage',d:'Grünschleime verstopfen die Brunnen am Grenzweg. Kopfgeld für 6 erlegte Grünschleime.',kill:'schleim',n:6,gold:120,it:{trank:3}},
 {id:'kraut',t:'Mondkraut gesucht',d:'Die Apothekerin zahlt für 3 Bündel Mondkraut. Es wächst im Irrmoor und am Bergpass.',herb:1,n:3,gold:150,it:{aether:2},need:'hirte'},
 {id:'wyrmq',t:'Der Wyrm vom Pass',d:'Felswyrme fallen Händler am Bergpass an. Erlegt 3 von ihnen.',kill:'wyrm',n:3,gold:200,it:{feuerfl:2},need:'hirte'},
 {id:'moor',t:'Was im Moor geht',d:'Moorleichen ziehen Wanderer in den Sumpf. Erlegt 4 von ihnen.',kill:'moorleiche',n:4,gold:220,it:{feder:2},need:'hirte'},
 {id:'gelehrt',t:'Für die Bibliothek',d:'Ein Gelehrter zahlt für Wissen: 20 Gegnerarten im Monsterbuch.',bes:1,n:20,gold:300,it:{feder:2,aether:2}}
];
// Wo die Aufträge spielen (erstes Gebiet ist das Ziel des Pfeils)
const Q_ORT={schleimq:['feld'],kraut:['moor','pass'],wyrmq:['pass'],moor:['moor']};
const qAvail=q=>!q.need||S.flags[q.need];
function qProg(q){const st=(S.quest||{})[q.id];if(!st)return 0;
  if(q.kill)return Math.min(q.n,((S.kills||{})[q.kill]||0)-st.base);
  if(q.herb)return Math.min(q.n,S.herb||0);
  if(q.bes)return Math.min(q.n,Object.keys(S.bes||{}).filter(k=>S.bes[k].s).length);return 0}
function qReady(){return QUESTS.filter(q=>{const st=(S.quest||{})[q.id];return st&&!st.done&&qProg(q)>=q.n})}
async function matDrop(o){
  S.mat=S.mat||{};const got={};
  for(const e of B.en){const k=MATDROP[e.id];if(k&&Math.random()<gwBeute())got[k]=(got[k]||0)+1}
  if(B.en.some(e=>e.id==='steinwaechter'))got.splitter=(got.splitter||0)+3;
  if(B.en.some(e=>e.id==='urdrache'))got.drachen=(got.drachen||0)+3;
  const ks=Object.keys(got);if(!ks.length)return;
  for(const k of ks)S.mat[k]=(S.mat[k]||0)+got[k];
  await bmsg('Material: '+ks.map(k=>`${MAT[k]} ×${got[k]}`).join(', '),1200);
}
function matHTML(){const ks=Object.keys(MAT).filter(k=>(S.mat||{})[k]>0);return '<h3>Materialien</h3>'+(ks.length?ks.map(k=>`<p>${MAT[k]} ×${S.mat[k]}</p>`).join(''):'<p>Noch keine. Echte Monster lassen Materialien fallen.</p>')}
async function smithMenu(wer='Schmiedin'){
  S.up=S.up||{};S.mat=S.mat||{};
  while(true){
    const m=S.party.length>1?S.party[await menu(S.party.map(x=>({l:x.n})).concat([{l:'Fertig'}]),{cls:'side',title:'Wessen Ausrüstung?'})]:S.party[0];
    if(!m)return;
    while(true){
      const sl=['w','a','h'].filter(k=>m.eq[k]);
      const r=await menu(sl.map(k=>{const id=m.eq[k],u=upOf(id);return{l:`${SLOT[k]}: ${eqN(id,m)}`,r:u>=upMax(m,id)?'Maximum':`→ +${u+1}`}}).concat([{l:'Materialien ansehen'},{l:'Zurück'}]),{cls:'center shopm',title:`Schmiede · ${S.gold} Gold`});
      if(r===sl.length){await info(matHTML());continue}
      if(r<0||r>sl.length)break;
      const k=sl[r],id=m.eq[k],u=upOf(id);
      if(u>=upMax(m,id)){await info(`<h3>${esc(eqN(id,m))}</h3><p>${VW[id]?'Kein Schmied fasst diese Waffe an. Sie wird von allein stärker, mit jedem Kapitel.':geRang('esse')>=4&&u===upBasis(k)?`${esc(m.n)} trägt schon ein Meisterstück. Mehr gibt der Ofen nicht her.`:u===upBasis(k)&&u>3?'Weiter kommt nur die Essegilde, ab dem Rang Altgeselle.':'Besser geht es nicht mehr.'}</p>`);continue}
      const gold=upGold(k,u),wege=upWege(k,u);let weg;
      if(k==='w'){
        weg=wege[0];const ok=S.gold>=gold&&matDa(weg);
        const a=await ask(`${eqN(id,m)} auf +${u+1} schmieden? Kosten: ${gold} Gold, ${matTxt(weg)}.`,[ok?'Schmieden':'Es fehlt noch etwas','Zurück'],wer);
        if(a!==0)continue;
      }else{ // Rüstung und Kopfschutz: Schmelzstahl oder Monstermaterial (js/schmelze.js)
        const a=await ask(`${eqN(id,m)} auf +${u+1} schmieden? Das kostet ${gold} Gold`+(wege.length>1?' und eins von beiden:':'. So weit geht es nur mit Schmelzstahl.'),wege.map(matTxt).concat(['Zurück']),wer);
        weg=wege[a];if(!weg)continue;
      }
      if(S.gold<gold||!matDa(weg)){sfx('no');toast(S.gold<gold?'Zu wenig Gold':'Es fehlt noch etwas');continue}
      if(u===upBasis(k))S.flags['vier_'+m.id]=id;
      S.gold-=gold;for(const[q,n] of Object.entries(weg))S.mat[q]-=n;S.up[id]=u+1;
      await fadeTo(.6,150);sfx('hit');await sleep(250);sfx('hit');await sleep(250);sfx('lvl');await fadeTo(0,200);
      await say(wer,`Fertig. ${eqN(id,m)}. Pass gut darauf auf.`);save();
    }
    if(S.party.length===1)return;
  }
}
async function questDrop(o){
  const st=(S.quest||{}).kraut;if(!st||st.done||o.boss||(S.herb||0)>=3||!['moor','pass'].includes(S.map)||Math.random()>.45)return;
  S.herb=(S.herb||0)+1;await bmsg(`Gefunden: Mondkraut (${S.herb}/3)`,1000);
}
async function qZahlen(q){
  S.quest[q.id].done=1;S.gold+=q.gold;for(const[k,n] of Object.entries(q.it))S.items[k]=(S.items[k]||0)+n;if(q.herb)S.herb=0;
  sfx('lvl');await Nar(`Auftrag erledigt! Belohnung: ${q.gold} Gold`+Object.entries(q.it).map(([k,n])=>`, ${IT[k].n} ×${n}`).join('')+'.');
  if(q.id==='moor'){await Nar('Auf der Quittung steht: „Torfstecher, Irrmoor, 4 Köpfe.“ Kael liest es zweimal.');await addRiss('torf')}
  save();
}
async function questBoard(){
  if(!S.seal){
    if(!S.flags.brettR){S.flags.brettR=1;await Nar('Das Anschlagbrett des Ordens. Ohne Siegel liest Kael, was wirklich darunter steht.');
      await Nar('„Kopfgeld: Bauern aus Weidenau.“ „Kopfgeld: Torfstecher im Moor.“ „Zahlung pro Kopf.“');await K('Pro Kopf...');await Nar('Kael reißt die Aushänge ab, einen nach dem anderen.')}
    else await Nar('Das Brett ist leer. Nur die Nägel stecken noch im Holz.');return}
  S.quest=S.quest||{};
  if(!S.flags.brett){S.flags.brett=1;await Nar('Ein Anschlagbrett des Ordens, voller Aushänge. Kopfgelder, Gesuche, Belohnungen.')}
  while(true){
    const qs=QUESTS.filter(qAvail);
    const items=qs.map(q=>{const st=S.quest[q.id],p=qProg(q);return{l:(st&&st.done?'✓ ':'')+q.t,r:st?(st.done?'erledigt':p>=q.n?'Abgeben!':`${p}/${q.n}`):'neu'}}).concat([{l:'Zurück'}]);
    const r=await menu(items,{cls:'center shopm',title:'Anschlagbrett · Aufträge'});
    if(r<0||r>=qs.length)return;
    const q=qs[r],st=S.quest[q.id],rew=`${q.gold} Gold`+Object.entries(q.it).map(([k,n])=>`, ${IT[k].n} ×${n}`).join('');
    if(!st){const a=await ask(`${q.d} Belohnung: ${rew}.`,['Annehmen','Später'],q.t);
      if(a===0){S.quest[q.id]={base:q.kill?((S.kills||{})[q.kill]||0):0};sfx('ok');toast('Auftrag angenommen');if(q.herb)S.herb=0}continue}
    if(st.done){await info(`<h3>${esc(q.t)}</h3><p>Erledigt.</p>`);continue}
    if(qProg(q)<q.n){await info(`<h3>${esc(q.t)}</h3><p>${esc(q.d)}</p><p>Fortschritt: ${qProg(q)}/${q.n}<br>Belohnung: ${esc(rew)}</p>`);continue}
    await qZahlen(q);
  }
}
async function bossJost(){
  await say('Schwarzer Jost','Na sieh mal an. Ein Ordensritter, ganz allein auf meinem Weg.');
  if(S.seal)await K('Das Siegel zeigt ihn als Menschen. Keinen Schatten. Nur einen Räuber.');
  await say('Schwarzer Jost','Die Rüstung, das Gold und das hübsche Amulett. Dann darfst du gehen.');
  if(has('brann'))await Br('Jost! Du schuldest mir noch zwanzig Gold vom Würfeln.');
  const ritter=!S.flags.cassian;
  if(ritter){await Nar('Hufschlag von Westen. Ein Trupp in Rot und Gold hält auf das Lager zu: königliche Ritter.');
    await say('Cassian','Im Namen des Königs! Hauptmann Cassian, Königliche Garde. Wir nehmen die Flanke, {Herr|Herrin} Kael!');
    await Nar('Die Ritter treiben die Räuberin und zwei Wegelagerer ins Gebüsch. Jost bleibt mit einem Mann allein zurück.')}
  await say('Schwarzer Jost','Holt sie euch!');
  const r=await battle(ritter?['bandit','jost']:['bandit','jost','banditin'],{intro:'Die Räuber vom Grenzweg greifen an!'});
  if(r!=='win')return;
  S.flags.jost=1;S.gold+=100;S.items.trank=(S.items.trank||0)+2;
  await Nar('Jost liegt geschlagen im Staub. Im Lager finden sich 100 Gold und 2 Heiltränke.');
  if(has('lyra'))await Ly('Sie haben Händler überfallen. Ich bin froh, dass es vorbei ist.');
  await say('Schwarzer Jost','Wartet. Ihr wollt nach Weidenau? Da ist keiner mehr. Die sind vor zwei Wochen hier durch, mit Sack und Pack. Ich hab ihnen Brot gegeben.');
  await K(S.seal?'Schatten brauchen kein Brot.':'...');
  await say('Schwarzer Jost','Ihr jagt die Falschen, Ritter.');
  const jr=await ask('Was geschieht mit Jost?',['Laufen lassen','Dem Wachturm übergeben']);
  if(jr===0){S.flags.jostFrei=1;await K('Verschwinde. Und lass dich nie wieder am Grenzweg blicken.');await say('Schwarzer Jost','Das vergess ich nicht, Ritter.');if(has('brann'))await Br('Und meine zwanzig Gold?')}
  else{S.flags.jostOrden=1;addRuf('ruf_orden',1);await K('Hauptmann Rudger wird sich um dich kümmern.');await say('Schwarzer Jost','Der Turm? Da hängen sie Leute wie mich an die Mauer. Und Leute wie die aus Weidenau.');if(has('lyra'))await Ly('Kael...')}
  save();
  if(!S.flags.cassian)await cassianJoin();
  await Nar('Am Lagerfeuer der Räuber kann die Gruppe jetzt rasten.');
}
/* ---------- Hauptmann Cassian ---------- */
async function cassianJoin(late){
  if(late){await say('Cassian','{Herr|Herrin} Kael! Endlich. Ich warte seit Tagen auf Euch. Hauptmann Cassian, Königliche Garde.')}
  await say('Cassian','Der König hat mich geschickt. Ich soll Euch begleiten, bis die Grenzlande rein sind.');
  await say('Cassian','Ich bin erst seit einer Woche Hauptmann. Aber ich habe Euer Siegel gesehen. Wer so ein Licht trägt, irrt nicht.');
  await K('Willkommen, Cassian. Das Licht braucht jeden, der fest steht.');
  if(has('lyra'))await Ly('Noch einer mit leuchtenden Augen. Schön.');
  if(has('brann'))await Br('Ein Königsjunge. Hat der überhaupt schon mal Blut gesehen?');
  if(has('wolf'))await wolfCassian();
  await say('Cassian','Genug, um zu wissen, wofür ich kämpfe. Meine Ritter lagern am Grenzweg. Holt Euch dort Tränke, wann immer Ihr wollt.');
  S.flags.cassian=1;S.flags.cassianTreue=S.flags.cassianTreue??1;joinMember('cassian');save();
}
async function talkKRitter(){
  const f=S.flags;
  if(has('wolf')&&!f.wolfKR&&f.rkGift){f.wolfKR=1;return wolfRitter()}
  if(!f.rkGift){f.rkGift=1;S.items.trank=(S.items.trank||0)+3;await say('Königlicher Ritter','Befehl vom Hauptmann: Ihr bekommt, was Ihr braucht. Drei Heiltränke, {Herr|Herrin} Kael.');await Nar('Erhalten: 3 Heiltränke.');save();return}
  if(S.chap>=3)return say('Königlicher Ritter','Feldherr Magnus ist auf dem Weg nach Süden. Er sagt, die Grenzlande sind bald leer genug für die Wagen.');
  if(f.hirte)return say('Königlicher Ritter','Weidenau ist rein, hört man. Feldherr Magnus wird zufrieden sein.');
  return say('Königlicher Ritter','Wir halten den Grenzweg frei. Seit Jost weg ist, schlafen die Händler wieder ruhig.');
}
async function realTalk(ens){
  const f=S.flags,band=ens.some(e=>e.d.human&&['bandit','banditin','raeuber','jost'].includes(e.id)),mon=ens.some(e=>e.d.real);
  if(await wolfZoegern(ens))return;
  if(mon&&!f.monTalk){f.monTalk=1;
    await K('Das war anders. Kein Flimmern, kein Schatten. Nur ein Ungeheuer.');
    if(has('lyra'))await Ly('Diesmal habe ich es auch gesehen, Kael. Ein echtes Monster.');
    else if(has('ivette'))await say('Ivette','Das war wirklich ein Monster. Ich habe es mit eigenen Augen gesehen.');
    if(has('brann'))await Br('Ein echtes Biest. Ehrliche Arbeit für einen Söldner: Es will dich fressen, sonst nichts.');
  }else if(band&&!f.bandTalk){f.bandTalk=1;
    if(S.seal)await K('Seltsam. Bei denen bleibt das Siegel ruhig. Es zeigt sie, wie sie sind: Räuber.');
    else await K('Räuber. Diesmal waren wir die, die überfallen wurden.');
    if(has('brann'))await Br('Wegelagerer. Die hätten uns die Kehle durchgeschnitten, {Kleiner|Kleine}.');
    if(has('lyra'))await Ly('Sie haben zuerst angegriffen. Das hier war Notwehr.');
  }
}
async function talkMorla(){
  const f=S.flags;
  if(!f.morlaMet){f.morlaMet=1;
    await Nar('Vor der Hütte rührt eine Frau in einem rußigen Kessel. Auf ihrem Hut sitzt eine Krähe.');
    await say('Morla','Ein Ordensritter in meiner Klamm. Na, das ist neu.');
    if(S.seal){await K('Das Siegel flackert bei dir. Mal Schatten, mal Mensch.');
      await say('Morla','Es weiß nicht, was es aus mir machen soll. Ich bin nämlich wirklich eine Hexe, Schätzchen. Echte gibt es auch.')}
    else await say('Morla','Kein Siegel? Dann siehst du ja, was ich bin: eine Hexe. Eine echte.');
    await say('Morla','Die Klamm ist voller Biester. Und unten vor der alten Höhle steht der Steinwächter.');
    await K('Was ist in der Höhle?');
    await say('Morla','Leute, die dein Orden sucht. Ich koche ihnen Haferbrei.');
    if(S.seal)await addRiss('morla');
  }
  const r=await ask('Nimm mich mit. Ich will sehen, was du tust, wenn du unten ankommst.',['Mitnehmen','Später'],'Morla');
  if(r!==0)return say('Morla','Mein Kessel läuft nicht weg. Ich auch nicht.');
  joinMember('morla');
  await say('Morla','Feuer, Gift und schlechte Laune. Du wirst mich mögen.');
  if(has('brann'))await Br('Eine Hexe in der Gruppe. Meine Mutter würde sich im Grab umdrehen.');
  if(has('ivette'))await say('Ivette','Der Orden verbrennt Hexen...');
  if(has('ivette'))await say('Morla','Und trotzdem stehst du hier, Schwester. Wir verstehen uns schon.');
}
async function pullLever(k){
  const f=S.flags;if(f.kgate){await Nar('Der Hebel steht fest. Das Gitter ist offen.');return}
  const seq=(f.kseq||'')+k;if((f.kseq||'').includes(k)){await Nar('Dieser Hebel ist schon umgelegt.');return}
  sfx('blip');
  if('abc'.startsWith(seq)){f.kseq=seq;
    if(seq==='abc'){f.kgate=1;sfx('lvl');await Nar('Ein tiefes Rasseln. Ketten ziehen an. Das Gitter zum unteren Gewölbe hebt sich!');save()}
    else await Nar('Klack. Der Hebel rastet ein. Irgendwo bewegt sich eine Kette.')}
  else{f.kseq='';sfx('no');await Nar('Ein hässliches Knirschen. Alle Hebel springen zurück in ihre Ausgangsstellung.')}
}
async function touchRune(k){
  const f=S.flags;if(f.runes){await Nar('Die Rune leuchtet hell.');return}
  if((f.rseq||'').includes(k)){await Nar('Diese Rune leuchtet bereits.');return}
  const seq=(f.rseq||'')+k;sfx('blip');
  if('abc'.startsWith(seq)){f.rseq=seq;
    if(seq==='abc'){f.runes=1;sfx('lvl');await Nar('Alle drei Runen glühen auf. Tief in der Schlucht grollt es. Etwas ist erwacht.');save()}
    else await Nar('Die Rune glimmt blau auf.')}
  else{f.rseq='';sfx('no');await Nar('Die Rune flackert und erlischt. Auch die anderen werden dunkel.')}
}
async function bossStein(){
  if(!S.flags.runes){await Nar('Ein riesiger Felsen versperrt die Schlucht. In ihn sind drei Runen geritzt, alle erloschen.');
    if(has('morla'))await say('Morla','Der Steinwächter schläft. Die Runensteine in der Klamm wecken ihn. Lies die Tafel, Ritterlein.');return}
  await Nar('Ein Felsen versperrt die Schlucht. Dann öffnet er zwei glühende Augen.');
  if(has('morla'))await say('Morla','Der Steinwächter. Er lässt niemanden durch, der Böses im Herzen trägt. Und bei dir ist er sich wohl nicht sicher.');
  await battle(['steinwaechter'],{boss:1,intro:'Der Uralte Steinwächter erhebt sich!'});
  S.flags.stein=1;
  await Nar('Der Wächter zerfällt zu Geröll. Der Weg zur Höhle ist frei.');
  if(has('brann'))await Br('Das war mal ein echtes Monster. Fühlt sich gut an, oder?');
}
async function campfire(){
  const out=OUTDOOR.has(S.map)&&!IMMER_NACHT.has(S.map),opts=['Rasten und speichern'];if(out)opts.push(isNight()?'Bis zum Morgen schlafen':'Bis zur Nacht warten');opts.push('Reisen');if(S.map!=='rastplatz')opts.push('Ins eigene Lager');opts.push('Weitergehen');
  let wahl;
  while(true){
    wahl=opts[await ask(S.map==='hoehle'&&has('brann')?'Brann hat ein kleines Feuer entfacht. Rasten?':'Ein Lagerfeuer knistert. Rasten?',opts.map(o=>o==='Ins eigene Lager'&&brNeu().length?'Ins eigene Lager (Post!)':o))];
    if(!wahl||wahl==='Weitergehen')return;
    if(wahl==='Ins eigene Lager'){if(await lgHin())return;continue}
    if(wahl!=='Reisen')break;
    if(await travelMenu())return;// abgebrochen oder hier nicht möglich: zurück ans Feuer
  }
  if(wahl!==opts[0]){const c=(S.clk||0)%DAYN,base=(S.clk||0)-c;S.clk=isNight()?base+DAYN:base+245}
  await fadeTo(1,400);healAll();const ok=save();await sleep(400);await fadeTo(0,400);
  // Kurze, deutliche Bestätigung; auf Wunsch zusätzlich in einen festen Platz (der automatische wird beim nächsten Gebietswechsel überschrieben)
  if(ok){sfx('ok');toast('✓ Spielstand gespeichert')}
  await Nar(ok?'Die Gruppe ist erholt. Spielstand gespeichert.':'Die Gruppe ist erholt. Speichern ist in diesem Browser nicht möglich.');
  if(ok&&await ask('Zusätzlich in einen festen Speicherplatz schreiben?',['Nein, weiter','Platz wählen'])===1)await saveMenu();
  if(await seranaFeuer())return;
  if(S.flags.route&&!S.flags.vorNacht&&!S.flags.aurelBoss&&k6NachtOk()){await vorNacht();if(S.flags.k6||S.flags.k6Skip)S.kapNeu=1;save();return}
  await campTalk();
  const rb=rbNext();if(rb&&mode==='walk')await rbFrage(rb);
}
async function chest(id,k,n){S.flags[id]=1;
  if(S.ng>0&&Math.random()<.35){const g=rzRoll(null);if(g)return rzGive(g)}
  if(S.ng>0){n=n*2;if(Math.random()<.4)k=pick(['feder','aether','trank']);}
  S.items[k]=(S.items[k]||0)+n;sfx('ok');await Nar(`Gefunden: ${IT[k].n} ×${n}`)}
/* Neues Spiel+: Zufallsfunde. Truhen und Funde würfeln bessere Ausrüstung aus. */
const RZ_NO=new Set(['ordensschwert','kettenhemd','novizenrobe','lederwams','hexenstab','hexenhut','hexenrobe','eschenstab','kriegsaxt','sonnenklinge','sonnenharnisch','sonnenhelm','kesselglut','zwoelfschwur','himmelsstab','hebammenstab','sternenherz','championsguertel']);
const rzPow=it=>(it.atk||0)+(it.def||0)+(it.mag||0)+Math.max(0,it.spd||0)+(it.fx?5:0);
function rzRoll(orig){
  const ng=Math.min(S.ng||0,3),ids=S.party.map(m=>m.id);
  const pool=Object.keys(EQ).filter(k=>!RZ_NO.has(k)&&EQ[k].who.some(id=>ids.includes(id))&&(!orig||EQ[k].s===EQ[orig].s||Math.random()<.3));
  if(!pool.length)return null;
  const base=orig?rzPow(EQ[orig]):6+S.chap*3,lo=base+1,hi=Math.round(base*(1.25+.2*ng))+4;
  let c=pool.filter(k=>{const p=rzPow(EQ[k]);return p>=lo&&p<=hi});if(!c.length)c=pool.filter(k=>rzPow(EQ[k])>=lo);if(!c.length)c=pool;
  const fresh=c.filter(k=>!S.gear[k]);return pick(fresh.length&&Math.random()<.75?fresh:c);
}
async function rzGive(gid){
  if(S.gear[gid]&&upOf(gid)<3&&Math.random()<.6){S.up=S.up||{};S.up[gid]=upOf(gid)+1;sfx('lvl');toast('Zufallsfund');return Nar(`Zufallsfund: ${EQ[gid].n} wird stärker (+${S.up[gid]})!`)}
  toast('Zufallsfund');return gainGear(gid,'Zufallsfund');
}
function bonusTxt(it){const N=STATN();return['atk','def','mag','spd'].filter(k=>it[k]).map(k=>`${N[k]} ${it[k]>0?'+':''}${it[k]}`).concat(it.fx||it.gfx?[tr(it.gfx||FXD[it.fx])]:[]).join(', ')}
async function chestGear(id,gid){S.flags[id]=1;if(S.ng>0){const g=rzRoll(gid);if(g)return rzGive(g)}await gainGear(gid,'Gefunden')}
async function gainGear(gid,verb){
  const it=EQ[gid];S.gear[gid]=(S.gear[gid]||0)+1;sfx('lvl');
  await Nar(`${verb}: ${it.n}! (${tr(SLOT[it.s])}, ${bonusTxt(it)})`);
  const who=S.party.filter(m=>it.who.includes(m.id));
  if(!who.length)return;
  const r=await ask(`${it.n} gleich anlegen?`,who.map(m=>`${m.n} ausrüsten`).concat(['Später']));
  if(r>=0&&r<who.length){equip(who[r],it.s,gid);await Nar(`${who[r].n} trägt jetzt: ${eqName(gid,who[r])}.`);await senseUmbau(who[r],gid)}
}
function equip(m,slot,gid){
  const old=m.eq[slot];if(old)S.gear[old]=(S.gear[old]||0)+1;
  if(gid)S.gear[gid]--;m.eq[slot]=gid;
  const s=stats(m);m.hp=Math.min(m.hp,s.mhp);m.mp=Math.min(m.mp,s.mmp);sfx('ok');
}
async function firstFightTalk(){
  await Ly('Kael... hast du das gehört? Es klang fast wie... Worte.');
  await K('Aurelian hat uns gewarnt. Sie ahmen Stimmen nach, um uns zu täuschen.');
  await Ly('...Ja. Natürlich.');
}
async function onEnter(){
  const f=S.flags;
  if(S.map==='feld'&&!f.feld){f.feld=1;await Ly('Wie still es hier ist. Kein einziger Vogel.');await Br('Still ist gut. Still heißt, sie haben Angst.')}
  if(S.map==='dorf'&&!f.dorf){f.dorf=1;
    await Br('Kein Rauch aus den Kaminen. Aber die Feuer sind frisch gelöscht.');
    await Ly('Die Felder sind bestellt... Dämonen bestellen keine Felder. Oder?');
    await K('Sie haben es den Menschen gestohlen, bevor sie sie verschlungen haben.');}
  if(S.map==='wald'&&!f.wald){f.wald=1;
    await Ly('Hier wurden Kräuter geschnitten. Sauber, mit einem Messer.');
    await K('Die Hexe des Waldes. Aurelian sagt, sie braut Gifte für die Brut.');}
  if(S.map==='stadt'&&!f.stadt){f.stadt=1;
    await Nar('Aurenhall, Hauptstadt des Reiches. Über allem thront die Kathedrale des Lichts.');
    if(has('lyra'))await Ly('So viele Menschen... und alle haben Wagen gepackt.');
    if(has('brann'))await Br('Siedler. Riecht nach Landvergabe. Und nach Steuern.');}
  if(S.map==='kerker'&&!f.kerker){f.kerker=1;
    await K('Der Kerker der Sonnenburg. Aurelian verwahrt hier gefangene Schatten. Zur Untersuchung.');
    if(has('brann'))await Br('Untersuchung. So nennt man das also.');
    if(has('lyra'))await Ly('Hörst du das? Da unten weint jemand.');}
  if(S.map==='bucht'&&!f.bucht){f.bucht=1;
    await Nar('Möwenbucht. Die Netze hängen noch zum Trocknen. Niemand ist hier.');
    if(has('lyra'))await Ly('Sie haben Fisch für die ganze Burg gefangen. Jeden Freitag.');
    await K('Jetzt fängt hier niemand mehr etwas. Die Schatten haben die Küste genommen.');}
  if(S.map==='pass'&&!f.pass){f.pass=1;
    await Nar('Der Bergpass. Der Wind schneidet wie Glas.');
    if(has('lyra'))await Ly('Hinter dem Pass liegt Morgenstein. Mein Kloster. Ich war lange nicht mehr dort.');
    if(has('sigrun'))await say('Sigrun','Fußspuren. Viele. Alle bergauf.');}
  if(S.map==='kloster'&&!f.kloster){f.kloster=1;
    await Nar('Kloster Morgenstein. Aus allen Schornsteinen steigt Rauch.');
    if(has('lyra'))await Ly('Zuhause... Hier bin ich aufgewachsen.');
    if(S.seal)await K('Und überall Schatten. Was ist hier geschehen?');}
  if(S.map==='moor'&&!f.moor){f.moor=1;
    await Nar('Das Irrmoor. Irgendwo im Nebel brennt ein einzelnes Licht.');
    if(has('brann'))await Br('Pass auf, wohin du trittst. Das Moor frisst Stiefel.');}
  if(S.map==='stadt'&&f.route&&!f.stadtR){f.stadtR=1;
    await Nar('Aurenhall. Die Glocken der Kathedrale läuten Sturm.');
    await Ly('Sie wissen, dass wir kommen.');}
  if(S.map==='dom'&&!f.domIn){f.domIn=1;
    await Nar('Die Kathedrale des Lichts. Hunderte Siegel glänzen an den Wänden.');
    await K('Jedes davon hat jemandem die Augen verbunden.');}
  if(S.map==='dom'&&f.route&&!f.domHilfe)await domHelfer();
  if(S.map==='klamm'&&!f.klamm){f.klamm=1;
    await Nar('Die Dornenklamm. Steile Felswände, wilde Dornen und irgendwo das Plätschern eines Bachs.');
    if(has('brann'))await Br('Hier unten gibt’s keine Bauern, {Kleiner|Kleine}. Nur Biester. Echte.');
    else await K('Die Spuren führen tief in die Schlucht.');}
  if(S.map==='garten'&&!f.gartenIn){f.gartenIn=1;
    await Nar('Mitten im Nebelwald liegt ein Garten. Beete mit Kamille und Salbei, ordentlich gejätet.');
    if(has('lyra'))await Ly('Jemand pflegt das hier. Jeden Tag.');
    await K('Die Hexe braut hier ihre Gifte. Sucht nach Spuren.')}
  if(S.map==='archiv'&&!f.archivEnter){f.archivEnter=1;
    await Nar('Das Archiv. Regale bis unter die Decke, und es riecht nach Staub und kalter Tinte.');
    if(has('ivette'))await say('Ivette','So viele Bücher. Und keiner liest sie.')}
  if(S.map==='mine'&&!f.mineIn){f.mineIn=1;
    await Nar('Eine verlassene Mine. Hier wurde Eisen für die Schwerter des Ordens geschlagen und Mondsilber für seine Siegel. Jetzt hausen hier Ungeheuer.');
    await K('Echte Bestien. Das Siegel bleibt ruhig.');
    if(has('brann'))await Br('Die sind ein ganzes Stück zäher als die Räuber draußen. Pass auf dich auf, {Kleiner|Kleine}.')}
  if(S.map==='grab'&&!f.grabIn){f.grabIn=1;
    await Nar('Alte Hügelgräber nördlich von Weidenau. Sie sind älter als der Orden. Der Wind pfeift zwischen den Grabsteinen.');
    if(has('lyra'))await Ly('Im Kloster hieß es immer, hier schlafen die Toten nicht.');
    await K('Dann sorgen wir dafür, dass sie es wieder tun.')}
  if(S.map==='wacht'&&!f.wachtIn){f.wachtIn=1;
    await Nar('Der Wachturm der Grenzwacht. Es riecht nach kaltem Rauch und nach Vögeln.');
    if(has('brann'))await Br('Hörst du das Krächzen? Da oben sitzt was.')}
  if(S.map==='kessel'&&!f.kesselIn){f.kesselIn=1;
    await Nar('Kessel. Oder was davon übrig ist. Schwarze Mauerreste, verkohlte Bäume und überall Asche, als wäre der Brand gestern gewesen.');
    if(has('brann'))await Br('...Dreißig Jahre. Und es riecht immer noch nach Rauch.');
    if(S.seal){await K('Seltsam. Das Siegel zeigt nichts. Keine Schatten, kein Flimmern.');if(has('brann'))await Br('Weil hier keiner mehr lebt, den es dir verdrehen könnte.')}
    if(has('lyra'))await Ly('Was ist hier passiert, Brann?');
    if(has('brann'))await Br('Komm mit. Ich zeig es euch.')}
  if(S.map==='hoehle'&&!f.hoehle){f.hoehle=1;{const a=riss();S.chap=4;S.kapNeu=1;await rissZurueck(a)}if(S.seal)await koenigsBrief(4);if(has('serana'))await seranaKap4()}
}
// Weg nach Süden zur Dornenklamm: Sperre auf beiden Feldern vor dem Ausgang und auf dem Ausgang selbst,
// damit man nicht seitlich am Nebel vorbeilaufen kann.
async function klammDeny(){
  if(!S.flags.ch3){await Nar('Dichter, kalter Nebel versperrt den Weg nach Süden.');await stepBack();return true}
  if(!ch3Open()){await ch3Block();await stepBack();return true}
  return false;
}
async function trig(x,y){
  if(S.map==='dom'&&y<=5&&!S.flags.brannBack){await brannReturn();return false}
  if(S.map==='feld'){
    if(x===15&&y===1&&!S.flags.hirte){await Br('Erst Weidenau, im Osten. Der Wald läuft nicht weg.');await stepBack();return true}
    if(x===15&&y===1&&!ch2Open()){await ch2Block();await stepBack();return true}
    if(x===22&&(y===17||y===18)&&await klammDeny())return true;
  }
  if(S.map==='hoehle'&&y===12&&S.flags.ch3&&!S.flags.final){await finale();return true}
  return false;
}
async function pickPuppe(){S.flags.puppe=1;addMemo('puppe');await Nar('Im Staub liegt eine Stoffpuppe.');await K('Ein Köder. Sie wollen, dass wir Mitleid haben.');await Ly('...Darf ich sie behalten?');await K('Wenn es dich tröstet.')}
async function pickSeite(){S.flags.seite=1;addMemo('seite');await Nar('An der Tür klebt eine beschriebene Seite.');await Nar('„Tag 12. Die Ritter vom Orden waren wieder da. Sie sagen, wir seien ver...“');await Nar('Der Rest verschwimmt vor Kaels Augen. Dämonenschrift.');await Ly('Kael, das ist ganz normale Schrift. Lies doch weiter!');await K('Für dich vielleicht. Dein Siegel zeigt nur die Schatten selbst. Meins hat Aurelian geweiht. Es zeigt auch, was sie hinterlassen.')}
/* ---------- Kapitel 1 und 2: Wachturm, Räuber, Kessel, Grenzgebiete ---------- */
const C2_REG=[['hauke','bucht','Möwenbucht'],['gunnar','pass','Bergpass'],['bertold','moor','Irrmoor']];
const C2_ALLE=C2_REG.length;   // alle drei Gebiete vor dem Nebelwald: Tareks Kapitel „Einen Tag voraus“ spielt in ihnen
const c2n=()=>C2_REG.filter(r=>S.flags[r[0]]).length;
function ch2Open(){const f=S.flags;return !!(f.wald||f.hexe||((f.bericht||f.gift1)&&(f.kessel||!has('brann'))&&c2n()>=C2_ALLE))}
// Nach Weidenau geht es der Reihe nach: erst Bericht bei Aurelian, dann Kessel (mit Brann), dann die Grenzgebiete.
// Alte Spielstände, die schon weiter sind, werden nicht gesperrt.
const c2Late=()=>{const f=S.flags;return !!(f.wald||f.hexe||f.ch3||f.route||f.endB||f.final||c2n()>0)};
const c2Rep=()=>!!(S.flags.bericht||S.flags.gift1);
function c2Ready(){return c2Late()||(c2Rep()&&(S.flags.kessel||!has('brann')))}
async function c2Deny(){if(!S.flags.hirte||c2Ready())return false;await ch2Block();await stepBack();return true}
async function kesselDeny(){
  const f=S.flags;
  if(!f.hirte){if(has('brann'))await Br('Da unten liegt Kessel. ...Nicht jetzt. Weidenau zuerst.');else await Nar('Ein zugewachsener Pfad führt nach Süden.');await stepBack();return true}
  if(f.kessel||f.kesselIn||c2Late()||c2Rep())return false;
  if(has('brann'))await Br('Kessel läuft nicht weg, {Kleiner|Kleine}. Erst zur Burg, Aurelian wartet auf deinen Bericht.');else await Nar('Erst Aurelian in der Sonnenburg Bericht erstatten.');
  await stepBack();return true;
}
// Freiwillige Gebiete: kurze Warnung, solange die Gruppe deutlich schwächer ist als die Gegner dort
async function optDeny(mk){
  const m=MAPS[mk],al=Math.round(avgLv());if(al>=m.lv-2)return false;
  const r=await ask(`${m.name}: Die Gegner dort haben etwa Stufe ${m.lv}. Eure Gruppe hat im Schnitt Stufe ${al}. Trotzdem hinein?`,['Hinein','Lieber umkehren']);
  if(r===0)return false;await stepBack();return true;
}
async function bossMinenwyrm(){
  await Nar('Im hinteren Stollen liegt ein riesiger Wyrm zwischen Erzbrocken. Er hebt den Kopf.');
  if(has('brann'))await Br('Der ist größer als jedes Pferd. Willst du das wirklich?');
  if(await ask('Den Minenwyrm herausfordern?',['Angreifen','Noch nicht'])!==0)return;
  if(await battle(['minenwyrm'],{boss:1,intro:'Der Minenwyrm greift an!'})!=='win')return;
  S.flags.minenwyrm=1;S.gold+=300;await Nar('Unter dem Wyrm glitzert etwas im Geröll. 300 Gold und ein Ring.');await gainGear('kraftring','Gefunden');save();
}
async function bossHuegel(){
  await Nar('Auf dem größten Grabhügel sitzt ein Gerippe mit einer rostigen Krone. Es dreht langsam den Kopf.');
  if(has('lyra'))await Ly('Kael, der da ist wirklich ein Toter, oder? Kein Schatten?');
  await K('Ein Toter, der nicht liegen bleibt. Das reicht mir.');
  if(await ask('Den Hügelkönig herausfordern?',['Angreifen','Noch nicht'])!==0)return;
  if(await battle(['huegelkoenig'],{boss:1,intro:'Der Hügelkönig erhebt sich!'})!=='win')return;
  S.flags.huegelkoenig=1;S.gold+=500;await Nar('Die Krone zerfällt zu Staub. Darunter liegt ein alter Ring. Dazu 500 Gold aus der Grabbeigabe.');await gainGear('ahnenring','Gefunden');save();
}
async function ch1Deny(){
  const f=S.flags;if(f.hirte||f.dorf||(f.wacht&&f.jost))return false;
  if(!f.wacht){if(has('brann'))await Br('Halt, {Kleiner|Kleine}. Erst Meldung beim Wachturm, ganz im Südosten vom Grenzweg. So will es Aurelian.');else await Nar('Erst Meldung beim Wachturm im Südosten machen.')}
  else{await Nar('Auf der Straße nach Osten stehen Räuber mit Speeren und lassen niemanden durch.');if(has('brann'))await Br('Josts Leute. Ihr Boss hockt oben im Nordosten in seinem Lager.')}
  await stepBack();return true;
}
async function ch2Block(){
  const f=S.flags;
  if(!f.bericht&&!f.gift1){if(has('brann'))await Br('Erst zur Burg. Aurelian will hören, dass Weidenau rein ist.');else await Nar('Erst Aurelian in der Sonnenburg Bericht erstatten.');return}
  if(!f.kessel&&has('brann')){await Br('Erst Kessel, {Kleiner|Kleine}. Du hast es versprochen. Der Pfad geht unten im Südwesten ab.');return}
  await Nar(`Dichter Nebel. Aurelians Befehl: erst alle drei Grenzgebiete säubern. (${c2n()}/3)`);
}
async function maraBrot(){
  S.flags.maraBrot=1;
  await say('Mara','{Herr|Herrin} Kael! Wartet, bitte!');
  await Nar('Eine alte Frau läuft über den Hof. In den Armen hält sie ein Bündel in einem blauen Tuch.');
  await say('Mara','Ich bin Mara. Mein Junge, Jorin, hütet Schafe in Weidenau. Seit dem Frühjahr kein Brief mehr.');
  await say('Mara','Das ist Brot. Frisch gebacken, mit Kümmel, so wie er es mag. Gebt es ihm, wenn Ihr ihn seht. Und sagt ihm, er soll heimkommen.');
  await K('Weidenau ist gefallen, Mutter. Ich weiß nicht, ob...');
  await say('Mara','Er lebt. Eine Mutter spürt so etwas. Bitte.');
  const r=await ask('Mara drückt Kael das Bündel in die Hände.',['„Ich bringe es ihm.“','„Ich halte die Augen offen.“']);
  await K(r===0?'Ich bringe es ihm. Versprochen.':'Ich halte die Augen offen. Mehr kann ich nicht versprechen.');
  addMemo('brot');sfx('ok');await Nar('Erhalten: Maras Brot');
  if(has('lyra'))await Ly('Wir finden ihn, Mara.');
  if(has('brann'))await Br('...Gehen wir.');
  save();
}
async function talkRudger(){
  const f=S.flags;
  if(!f.wauftrag){f.wauftrag=1;
    await say('Rudger','{Ritter|Ritterin} Kael! Hauptmann Rudger, Grenzwacht des Ordens. Der Hohepriester hat Euch angekündigt.');
    await say('Rudger','Seit zwei Wochen brennt das Signalfeuer oben nicht mehr. Aaskrähen haben sich im Turm eingenistet. Hunderte. Sie kamen, als die Schatten hier vorbeizogen.');
    if(has('lyra'))await Ly('Schatten? Hier, am Turm?');
    await say('Rudger','Vierzig Stück. Mit Karren.');
    await Nar('Rudger sieht zu Boden.');
    await say('Rudger','Räumt die Nester in den Kammern links und rechts aus. Dann die Brutkammer oben in der Mitte. Und zündet das Signalfeuer wieder an.');
    await say('Rudger','Die Siedler in Aurenhall warten auf das Zeichen, dass der Weg sicher ist.');
    await K('Für das Licht, Hauptmann.');save();return}
  if(!f.wsignal)return say('Rudger',f.wk?'Die Königin ist tot? Dann das Feuer, {Ritter|Ritterin}. Oben in der Mitte.':(f.wf1&&f.wf2?'Die Seitenkammern sind frei. Jetzt die Brutkammer oben in der Mitte.':'Die Nester sind in den Kammern links und rechts. Oben in der Mitte sitzt das große Biest.'));
  if(!f.wacht){f.wacht=1;
    await say('Rudger','Das Feuer brennt. Man sieht es bis Aurenhall. Sobald Weidenau rein ist, rollen die ersten Wagen.');
    await say('Rudger','Noch etwas. Der Schwarze Jost sperrt mit seinen Räubern die Straße nach Weidenau. Sein Lager liegt oben im Nordosten am Grenzweg.');
    if(has('brann'))await Br('Jost. Der alte Geizhals.');
    await say('Rudger','Nehmt das. Für den Weg.');
    S.items.trank=(S.items.trank||0)+3;S.items.feder=(S.items.feder||0)+1;sfx('ok');await Nar('Erhalten: Heiltrank ×3, Phönixfeder ×1');
    if(S.seal)await Nar('Als Rudger sich abwendet, flackert das Siegel. Für einen Herzschlag sieht er sehr müde aus.');
    save();return}
  if(f.jostOrden&&!f.rJost){f.rJost=1;await say('Rudger','Ihr habt uns Jost geschickt? Morgen früh hängt er an der Mauer. Wie die anderen.');if(has('lyra'))await Ly('Wie welche anderen?');await say('Rudger','...Gute Reise, {Ritter|Ritterin}.');return}
  if(f.hirte&&!f.rHirte){f.rHirte=1;await say('Rudger','Weidenau ist gesäubert? Dann... dann war es also richtig. Alles.');await Nar('Er sagt es, als wollte er sich selbst überzeugen.');return}
  await say('Rudger',f.hirte?'Die Siedlerwagen rollen. Der Orden dankt Euch.':'Möge das Licht Euren Weg erhellen.');
}
async function talkWSold(){
  if(!S.flags.wsold){S.flags.wsold=1;
    await say('Wachsoldat','Ich stehe hier seit drei Jahren. Noch nie hat einer von uns ein Schwert gezogen. Bis vor zwei Wochen.');
    await K('Die Schatten?');
    await say('Wachsoldat','Ja. Die Schatten. Sie hatten Karren dabei. Und Hühner in Käfigen.');
    if(has('brann'))await Br('Komische Schatten.');return}
  await say('Wachsoldat','Der Hauptmann schläft nicht mehr. Er liest jede Nacht im Wachbuch.');
}
async function readLogbuch(){
  if(!S.memo.includes('logbuch')){addMemo('logbuch');sfx('ok');await Nar('Auf einem Pult liegt das Wachbuch des Turms.')}
  if(S.seal){await Nar('„Tag 3: Vierzig ... aus Weidenau am Turm. Befehl aus der Sonnenburg: ...“');
    await Nar('Der Rest verschwimmt. Schattenschrift, mitten im Wachbuch des Ordens.');
    await K('Wie kommt Schattenschrift in ein Buch des Ordens?');
    if(has('lyra'))await Ly('Vielleicht ist es gar keine, Kael.')}
  else await Nar(MEMO.logbuch.b);
}
async function wGate(){await Nar('Ein Gitter. Dahinter krächzt und raschelt es.');await say('Wachsoldat','Erst die Nester links und rechts, {Herr|Herrin}. Sonst fallen sie Euch in den Rücken.')}
async function bossKraehen(){
  await Nar('In der Brutkammer stinkt es nach Aas. Auf einem Nest aus Stroh und Stoffresten hockt eine Krähe, groß wie ein Kalb.');
  if(has('lyra'))await Ly('Die Stoffreste... das sind Kinderkleider.');
  await K('Beute. Mehr nicht.');
  if(await battle(['kraehenkoenigin'],{boss:1,intro:'Die Krähenkönigin breitet die Flügel aus!'})!=='win')return;
  S.flags.wk=1;
  await Nar('Die Krähenkönigin fällt. Im ganzen Turm verstummt das Krächzen.');
  if(has('brann'))await Br('Ein ehrliches Biest. Wollte uns fressen, sonst nichts.');
  save();
}
async function lightSignal(){
  if(!S.flags.wk)return Nar('Eine kalte Feuerschale. Erst muss die Brutkammer frei sein.');
  S.flags.wsignal=1;sfx('lvl');
  await Nar('Kael entzündet das Signalfeuer. Hoch über dem Grenzweg lodert eine Flamme auf.');
  await Nar('Weit im Westen, über Aurenhall, antwortet ein zweites Feuer. Die Siedler haben das Zeichen gesehen.');
  if(has('lyra'))await Ly('Dreihundert Familien... für ein leeres Dorf.');
  await K('Zurück zu Rudger.');save();
}
async function kHaus(){
  const f=S.flags;if(f.khaus)return Nar('Die Reste der Schmiede. Der Amboss liegt noch da, schwarz und kalt.');
  f.khaus=1;
  await Nar('Ein Haus ohne Dach. In der Asche liegt ein Amboss, schwarz und kalt.');
  if(!has('brann')){await Nar('Hier stand einmal eine Schmiede.');save();return}
  await Br('Die Schmiede meines Vaters. Er hat für das halbe Tal Pflugscharen gemacht. Und Hufeisen für die Ordenspferde.');
  await Br('Mira hat immer auf dem Amboss gesessen und mit den Beinen gebaumelt. Bis Vater sie runtergescheucht hat.');
  await K('Was ist mit deinem Vater passiert?');
  await Br('Er stand in der Tür. Mit dem Hammer. Wie der Hirte in Weidenau vor seinem Stall.');
  await Nar('Kael denkt an den Schattenhirten. An den Stab, den er gehalten hat wie ein Hirte.');
  save();
}
async function kGrab(){
  const f=S.flags;if(f.kgrab)return Nar('Zweiundzwanzig Holzkreuze. An manchen hängen verblichene Bänder.');
  f.kgrab=1;
  await Nar('Hinter dem Dorf stehen Holzkreuze. Zweiundzwanzig. Von Hand gezimmert, manche schief.');
  if(!has('brann')){save();return}
  await Br('Die Leute aus dem Nachbardorf haben sie gemacht. Nachts, heimlich. Der Orden hatte verboten, Brut zu begraben.');
  if(has('lyra'))await Ly('Zweiundzwanzig... und die anderen?');
  await Br('Für die anderen hat das Holz nicht gereicht.');
  await Nar('Brann bleibt vor einem kleinen Kreuz stehen. Mit einem Messer ist ein Name hineingeritzt: „Mira“.');
  await Nar('Um das Kreuz ist ein Kreis aus Wurzeln gelegt. Jemand hat ihn frisch geflochten.');
  await Br('Wir waren Kreisleute, Mira und ich. Wurzeln an der Tür, Kerzen für die Ahnen. Mehr nicht. Für den Orden war das genug, um uns Brut zu nennen.');
  if(S.seal){await K('Brut. So stand es in den Berichten. Die Grenzlande waren damals verseucht. Das lernt jeder Novize.');await Br('Ja. Das lernt jeder.')}
  else{await K('Es tut mir leid, Brann.');await Br('Ich weiß, {Kleiner|Kleine}. Ich weiß.')}
  save();
}
async function kBanner(){
  S.flags.kbanner=1;addMemo('banner');sfx('ok');
  await Nar('Zwischen den Trümmern steckt ein Ordensbanner im Boden. Verblichen, aber noch lesbar.');
  if(S.seal){
    await Nar('„Kessel, im Jahr 782 vom Licht gereinigt.“ Darunter eine lange Liste. Die Buchstaben verschwimmen.');
    const r=await ask('Kael hält das Banner in den Händen.',['Genauer hinsehen','Zusammenrollen']);
    if(r===0){GL=now+400;await Nar(MEMO.banner.b);await addRiss('banner');
      await K('Aurelian... Er war damals schon Hohepriester.');if(has('brann'))await Br('Jetzt stellst du die richtigen Fragen.')}
    else await K('Ein Siegeszeichen. Der Orden hat hier gesiegt.');
  }else{await Nar(MEMO.banner.b);await K('Aurelian. Schon damals.')}
  save();
}
async function kBrunnen(){
  const f=S.flags;
  if(f.kessel)return Nar('Der alte Brunnen. Unten glimmt nichts mehr.');
  if(!(f.khaus&&f.kgrab&&f.kbanner)){await Nar('Ein alter Brunnen. Aus der Tiefe steigt warme Luft.');if(has('brann'))await Br('Der Brunnen... zuletzt. Erst will ich den Rest sehen.');return}
  if(has('brann')){
    if(f.brannstory)await Br('Das ist der Brunnen, von dem ich dir erzählt hab. Er war mal größer. Oder ich kleiner.');
    else await Br('Hier hat Mira mich reingesteckt. Ich war acht. Sie hat den Deckel draufgeschoben und gesagt: Keinen Mucks, egal was du hörst.');
    await Br('Zwei Tage hab ich da unten gesessen. Bis es still war.')}
  await Nar('Aus dem Brunnen dringt ein Grollen. Asche stiebt auf, tief unten leuchtet Glut.');
  if(await battle(['aschwurm'],{boss:1,intro:'Ein Aschenwurm bricht aus dem Brunnen!'})!=='win')return;
  f.kessel=1;
  await Nar('Der Aschenwurm zerfällt zu glühendem Staub. Der Brunnen ist wieder still.');
  if(has('brann')){
    await Br('Dreißig Jahre hat er sich von der Glut unter dem Dorf genährt. Kessel brennt immer noch, nur eben unten.');
    if(has('lyra'))await Ly('Und die Siedler, die das Land bekommen haben?');
    await Br('Zwei Winter haben sie es versucht. Aber seit dem Brand hängt die Asche über dem Tal. Keine Sonne, kein Korn.');
    await Br('Und nachts haben sie Stimmen aus dem Brunnen gehört. Zweihundertzwölf. Da sind auch die Letzten gegangen. Seitdem will hier keiner mehr wohnen.');
    await Br('Danke, {Kleiner|Kleine}. Dass du mitgekommen bist. Das hab ich noch keinem gezeigt.');
    await K(S.seal?'Der Orden hat hier gegen die Seuche gekämpft, Brann. Ich glaube das. Ich muss das glauben.':'Ich wünschte, ich hätte es früher gesehen.');
    await Br('Wir reden, wenn du so weit bist.')}
  await Nar(`Aurelians Befehl bleibt: alle drei Grenzgebiete säubern. (${c2n()}/3)`);
  save();
}
async function kTafel(){
  await Nar('Eine verwitterte Tafel des Ordens: „Kessel. Siedlung im Jahr 784 aufgegeben. Keine Sonne, kein Korn.“');
  await Nar('Darunter hat jemand mit dem Messer geritzt: „Nachts rufen sie aus dem Brunnen. Alle zweihundertzwölf.“');
}
async function kesselKiste(){
  S.flags.ksc1=1;sfx('ok');
  if(S.flags.jostFrei){
    await Nar('In der Truhe liegt ein Zettel, mit Kohle geschrieben: „Für den Ritter, der zugehört hat. Die Weidenauer sind in den Nebelwald und über den Pass. Sag es keinem. – J.“');
    S.items.trank=(S.items.trank||0)+3;S.gold+=150;await Nar('Gefunden: Heiltrank ×3 und 150 Gold');
    if(has('brann'))await Br('Jost. Der alte Geizhals hat doch ein Herz.');
  }else{S.items.trank=(S.items.trank||0)+1;await Nar('Gefunden: Heiltrank ×1. Jemand hat hier Vorräte versteckt.')}
  save();
}
/* ---------- Kapitel 3: Spuren der Kinder, Bericht, Archiv, Kerker ---------- */
const SPUR=['gs1','gs2','gs3'];
const spuren=()=>S.flags.hexe?3:SPUR.filter(k=>S.flags[k]).length;
function ch3Open(){const f=S.flags;return !!(f.klamm||f.stein||f.hoehle||f.route||f.endB||((f.bericht3||f.gift2)&&f.archiv&&f.koloss&&mineOk()&&turm5Ok()))}
async function ch3Block(){
  const f=S.flags;
  if(!f.bericht3&&!f.gift2){if(has('brann'))await Br('Erst zur Burg, {Kleiner|Kleine}. Aurelian wartet auf Bericht.');else await Nar('Erst Aurelian in der Sonnenburg Bericht erstatten.');return}
  if(!f.archiv){await Nar('Dichter Nebel. Ohne das Landbuch aus dem Archiv von Aurenhall findet ihr die alte Höhle nie.');return}
  if(!f.koloss){await Nar('Aurelians Befehl: erst den Kettenkoloss im Kerker der Sonnenburg bannen.');return}
  if(!mineOk()){await Nar('Aurelians Befehl: Die Mine am Grenzweg liefert kein Mondsilber mehr. Sieh nach, was dort haust.');return}
  await Nar('Dichter Nebel. Im Landbuch steht: Den Weg zur alten Höhle zeigt nur der Sternenturm. Etage fünf, die Steintafel.');
}
async function spurDone(){
  const n=spuren();if(n<3){toast(`Spuren der Kinder: ${n}/3`);save();return}
  if(has('lyra'))await Ly('Kael. Ein Schuh, eine Zeichnung, ein Versteck. Hier haben Kinder gelebt. Viele.');
  await K(S.seal?'Die Hexe hält sie gefangen. Umso mehr Grund, sie zu finden.':'...Ich weiß.');
  if(has('brann'))await Br('Die Spuren führen zurück zur Lichtung im Norden des Waldes. Da wartet jemand.');
  await Nar('Irgendwo im Norden des Nebelwalds raschelt es. Jemand ist auf der Lichtung.');save();
}
async function spurSchuh(){S.flags.gs1=1;sfx('ok');
  await Nar(S.seal?'Im Gras liegt ein Stück dunkles Leder, verdreht wie eine Klaue.':'Im Gras liegt ein Kinderschuh. Das Leder ist vom Tau dunkel, die Schnur doppelt geknotet.');
  if(has('lyra'))await Ly('Das ist ein Schuh, Kael. Ein Kinderschuh. Siehst du das nicht?');
  await K(S.seal?'Ich sehe Schattenleder. Sonst nichts.':'Doch. Ich sehe es.');
  await spurDone()}
async function spurKreide(){if(S.flags.gs2)return Nar('Die Zeichnung auf dem Stein ist vom Nebel schon halb verwischt.');S.flags.gs2=1;sfx('ok');
  await Nar(S.seal?'Auf dem Stein sind krumme Linien, wie Runen. Sie flimmern.':'Auf dem Stein ist eine Kreidezeichnung. Fünf Strichmännchen und eine große Frau mit Korb. Darüber eine Sonne mit Gesicht.');
  if(has('lyra'))await Ly('Kinder malen so. Alle Kinder.');
  if(has('brann'))await Br('Meine Schwester hat auch immer Sonnen mit Gesicht gemalt.');
  await spurDone()}
async function spurVersteck(){if(S.flags.gs3)return Nar('Das Erdloch unter der Hütte ist leer.');S.flags.gs3=1;sfx('ok');
  await Nar('Unter der Hütte führt ein Erdloch in die Tiefe. Darin liegen Decken, ein Krug Milch und eine Holzpfeife.');
  await Nar(S.seal?'Kael greift nach der Pfeife. Das Siegel brennt kurz auf der Brust.':'Kael nimmt die Pfeife. Sie ist noch warm von einer Hand.');
  if(has('lyra'))await Ly('Sie haben sich hier versteckt. Vor uns, Kael. Vor uns.');
  await K(S.seal?'Vor den Schatten.':'...Ja. Vor uns.');
  await spurDone()}
async function enterArchiv(){
  const f=S.flags;
  if(!f.archivIn){f.archivIn=1;
    await say('Erzbischof','Ihr kommt wegen des Landbuchs? Aurelian hat geschrieben.');
    await say('Erzbischof','Das Archiv liegt unter uns. Seit Wochen ist es dort unruhig. Die Schreiber sagen, Bruder Anselm geht wieder um.');
    await K('Bruder Anselm?');
    await say('Erzbischof','Ein Archivar. Vor hundert Jahren. Er hat... zu viel aufgeschrieben. Geht nur. Das Licht ist mit Euch.');
    if(has('ivette'))await say('Ivette','In das Archiv durfte ich nie. Nicht einmal zum Putzen.')}
  const r=await ask('Ins Archiv unter der Kathedrale hinabsteigen?',['Hinabsteigen','Später'],'Erzbischof');
  if(r===0)await go('archiv',10,11);
}
async function talkArchivPriester(){
  await say('Schreiberin',S.flags.archivar?'Es ist still geworden. Zum ersten Mal seit Wochen. Danke.':'Die Tintenschleime fressen die alten Bücher. Und hinten am großen Pult... steht er. Jede Nacht.');
}
async function bossArchivar(){
  await Nar('Vor dem großen Pult steht eine Gestalt in einer Kutte. Unter der Kapuze grinst ein Schädel. In der Knochenhand hält sie eine Schreibfeder.');
  if(has('ivette'))await say('Ivette','Bruder Anselm... In der Kathedrale erzählt man Kindern von ihm, damit sie nachts nicht ins Archiv schleichen.');
  await K('Ein Untoter im Haus des Lichts. Das Siegel zeigt ihn, wie er ist.');
  if(await battle(['archivar'],{boss:1,intro:'Der Archivar hebt seine Feder!'})!=='win')return;
  S.flags.archivar=1;
  await Nar('Die Knochen fallen in sich zusammen. Zwischen ihnen liegt ein Zettel in alter Schrift: „Schreibt auf, was wahr ist.“');
  if(has('brann'))await Br('Ein ehrlicher Toter. Die sind mir die liebsten.');
  save();
}
async function readLandbuch(){
  const f=S.flags;
  if(!f.archivar)return Nar('Ein schweres Buch auf einem Pult. Die Gestalt in der Kutte steht davor und rührt sich nicht.');
  if(f.archiv)return Nar('Das Landbuch. Die Seite mit der Dornenklamm ist eingeknickt.');
  f.archiv=1;addMemo('landbuch');sfx('ok');
  await Nar('Das Landbuch des Ordens. Seite um Seite Dörfer, Felder und Brunnen.');
  await Nar('Ganz hinten, mit frischer Tinte: „Dornenklamm. Alte Höhle am Grund der Schlucht. Möglicher Unterschlupf.“');
  await K('Da ist sie. Die Höhle.');
  if(S.seal){
    const r=await ask('Auf der Seite davor steht Weidenau. Die Schrift verschwimmt.',['Genauer hinsehen','Umblättern']);
    if(r===0){GL=now+400;await Nar(MEMO.landbuch.b);await addRiss('landbuch');
      await K('Das Datum... Das war vor dem ersten Bericht über die Seuche. Wochen davor.');
      if(has('ivette'))await say('Ivette','Dann wussten sie es vorher. Dass Weidenau leer sein würde.');
      if(has('brann'))await Br('Kessel steht auch drin. Ganz vorne.')}
    else await K('Weidenau. Gereinigtes Land. Wie es sein soll.');
  }else{await Nar(MEMO.landbuch.b);await K('Wochen vor dem ersten Bericht über die Seuche. Sie hatten das Land längst verteilt.')}
  await Nar('Zwischen den Seiten steckt ein Brief mit Aurelians Siegel: „Der Alte Kreis ist harmlos. Gerade deshalb taugt er als Feind. Nennt ihn Schattenglauben, und das Volk liefert uns die Dörfer selbst aus.“');
  if(S.seal){await addRiss('kreisbrief');if(has('cassian'))await say('Cassian','Das... das ist eine Fälschung. Muss es sein.')}
  else await K('Sie haben den Kreis zum Feind gemacht, weil er keiner war.');
  await Nar(f.koloss?'Jetzt nach Süden, in die Dornenklamm.':'Bleibt noch Aurelians zweiter Befehl: der Kettenkoloss im Kerker der Sonnenburg.');
  save();
}
/* ---------- Glaubensrichtungen: Orden, Alter Kreis, Letzte Dämmerung ---------- */
/* ---------- Bund: Kael kann sich einer Glaubensrichtung anschließen oder neutral bleiben ---------- */
const BUND_N={orden:'Sonnenorden',kreis:'Alter Kreis',daemmerung:'Letzte Dämmerung'};
const BUND_RUF={orden:'ruf_orden',kreis:'ruf_kreis',daemmerung:'kontakt_daemmerung'};
const BUND_MIN=2;
const bund=()=>(S&&S.flags.bund)||'';
// Ruf für die Enden: wer sich angeschlossen hat, zählt doppelt so viel
const rufE=k=>ruf(k)+(BUND_RUF[bund()]===k?2:0);
function awayLeave(id){const m=S.party.find(x=>x.id===id);if(!m)return false;S.away=S.away||{};S.away[id]=JSON.parse(JSON.stringify(m));S.party=S.party.filter(x=>x.id!==id);return true}
function awayBack(id){if(!S.away||!S.away[id]||has(id))return false;const m=S.away[id];delete S.away[id];for(const k of ['jit','flash','hurtT'])delete m[k];const s=stats(m);m.hp=s.mhp;m.mp=s.mmp;S.party.push(m);toast(`${m.n} ist zurück!`);return true}
// Wer geht, wer kommt zurück
async function bundFolgen(){
  const b=bund();
  const cGeht=b==='daemmerung'||(b==='kreis'&&!vtCassian());
  if(cGeht&&has('cassian')){
    await say('Cassian',b==='kreis'?'Der Alte Kreis? Kael, das sind Ketzer. Ich kann nicht mit Euch gehen. Nicht dorthin.':'Die Dämmerung? Die rufen die Schatten, die wir jagen! Nein. Hier trennen sich unsere Wege.');
    await say('Cassian','Wenn Ihr zurückfindet, warte ich in der Sonnenburg.');awayLeave('cassian');await Nar('Cassian geht.')}
  else if(!cGeht&&S.away&&S.away.cassian){S.flags.cassianWarte=1}
  const bGeht=b==='orden'&&S.chap>=3&&riss()<11;
  if(bGeht&&has('brann')){
    await Br('Du schwörst denen die Treue? Denen, die Kessel angezündet haben?');
    await Br('Ich hab dir lange genug den Rücken freigehalten, {Kleiner|Kleine}. Such mich in Kessel, wenn du wieder klar siehst.');awayLeave('brann');await Nar('Brann geht, ohne sich umzudrehen.')}
  else if(!bGeht&&S.away&&S.away.brann){S.flags.brannWarte=1}
  save();
}
// Beitritt, Titel, Fähigkeiten und Ausrüstung der Fraktionen: js/bund.js (bundWahl)
/* ---------- Das Königreich Regnum Solis Ortūs ---------- */
// Erlasse des Königs, je Kapitel
const ERLASS=[null,
 'Hört, hört! Erlass Seiner Majestät König Severus: Der Zehnte der Grenzlande wird verdoppelt, bis die Schatten vertrieben sind!',
 'Hört, hört! Erlass Seiner Majestät: Die Grenzlande werden neu besiedelt! Dreihundert treue Familien erhalten Haus und Feld!',
 'Hört, hört! Erlass Seiner Majestät: Wer Wurzelzeichen an seiner Tür trägt, verliert sein Haus. Der Alte Kreis ist verboten!',
 'Hört, hört! Erlass Seiner Majestät: Ausgangssperre nach Sonnenuntergang! Wer eine Sonnenfahne herunterreißt, hängt daneben!'];
async function talkHerold(){
  await say('Ausrufer',ERLASS[S.chap]||ERLASS[1]);
  if(S.chap>=3&&!S.flags.severus2&&!S.flags.route)await say('Ausrufer','Und: Ritter Kael wird in den Palast gerufen! Seine Majestät wünscht {ihn|sie} zu sprechen!');
}
async function talkMarktfrau(){
  const o=ruf('ruf_orden');
  if(o>=2)return say('Marktfrau','Ritter Kael! Nehmt Euch einen Apfel, umsonst. Ihr schützt uns vor den Schatten.');
  if(o<0)return say('Marktfrau','Ich... ich habe nichts gesagt. Ich verkaufe nur Äpfel. Bitte.');
  await say('Marktfrau',S.chap>=3?'Der Zehnte frisst uns auf. Und der alte Hannes von nebenan ist seit drei Tagen fort. Einfach fort.':'Das Brot wird teurer, seit der König den Zehnten verdoppelt hat. Aber was soll man machen.');
}
async function talkBauerStimmung(){
  const o=ruf('ruf_orden'),k=ruf('ruf_kreis');
  if(k>=2)return say('Bauer','Ihr seid der Ritter, der Hedda geholfen hat? Dann seid Ihr hier willkommen. Leise, aber willkommen.');
  if(o>=2)return say('Bauer','Jawohl, Herr Ritter. Alles in Ordnung hier. Wir zahlen, wir beten. Alles in Ordnung.');
  await say('Bauer',S.chap>=2?'Die Ordensleute haben das halbe Saatgut mitgenommen. Für die Siedler, sagen sie. Und wovon leben wir?':'Hunger im Winter, Steuern im Sommer. So war es immer. Nur die Schatten sind neu.');
}
async function talkDorfSiedler(){
  await say('Siedler',S.chap>=4?'Nachts klopft es an die Fenster. Die Alten sagen, das sind die, denen die Häuser gehörten.':'Schön hier, oder? Die Häuser waren schon eingerichtet. Sogar die Töpfe standen noch auf dem Herd.');
  if(S.seal&&!S.flags.siedlerR){S.flags.siedlerR=1;await K('...Die Töpfe standen noch auf dem Herd.')}
}
// Briefe des Königs zwischen den Kapiteln: jeder kälter als der letzte
const BRIEF=[null,null,
 ['Ritter Kael','Weidenau ist frei. Gut gemacht. Meine Siedler warten schon. Haltet Euch an Aurelian und fragt nicht zu viel.','Severus, König von Regnum Solis Ortūs'],
 ['Kael','Man berichtet mir von Zögern. Von Gesprächen mit Hexen und Ketzern. Ein Siegelträger zögert nicht. Euer Vater hat nie gezögert.','S.'],
 ['Kael','Ihr seid mir etwas schuldig. Euer Leben, Euer Siegel, Euren Namen. Ich erwarte, dass Ihr bezahlt. So oder so.','S.']];
async function koenigsBrief(n){
  const b=BRIEF[n];if(!b||S.flags['brief'+n])return;S.flags['brief'+n]=1;
  await Nar('Ein Bote in Rot und Gold reitet heran und überreicht einen versiegelten Brief. Das Wachs trägt die goldene Sonne des Königs.');
  await info(`<h3>${gT('Brief des Königs')}</h3><p><i>${esc(gT(b[0]))},</i></p><p>${esc(gT(b[1]))}</p><p style="text-align:right"><i>${esc(gT(b[2]))}</i></p>`);
  if(n===3&&has('lyra'))await Ly('Er droht dir. Der König droht dir.');
  if(n===4&&has('brann'))await Br('So schreibt man an einen Hund, nicht an einen Ritter.');
}
// Zweite Begegnung mit Severus im Thronsaal
async function talkSeverusThron(){
  const f=S.flags;
  if(f.severus2)return say('König Severus',f.severus2===2?'Ihr seid noch hier? Geht, bevor ich es mir anders überlege.':'Geht, Kael. Und tut Eure Pflicht.');
  if(S.chap<3)return say('König Severus','Später, Ritter.');
  await Nar('Der Thronsaal glänzt in Gold. König Severus sitzt erhöht, eine Hand auf dem Knauf seines Schwertes.');
  await say('König Severus','Kael. Man erzählt sich Dinge über Euch. Ihr redet mit Hexen. Ihr lasst Bauern laufen. Ihr lest Bücher, die Euch nichts angehen.');
  await say('König Severus','Ich frage Euch einmal: Wem gehört Ihr?');
  if(has('cassian'))await say('Cassian','Majestät, Kael ist {der treueste Ritter|die treueste Ritterin}, {den|die} ich kenne.');
  if(typeof aurelSchutz==='function')await aurelSchutz();
  const r=await ask('Severus wartet auf eine Antwort.',['Schweigen und knien','Ihn zur Rede stellen']);
  if(r===0){f.severus2=1;addRuf('ruf_orden',1);await Nar('Kael kniet nieder. Der Marmor ist kalt.');await say('König Severus','So ist es recht. Euer Vater hat auch so gekniet. Jedes Mal.')}
  else{f.severus2=2;addRuf('ruf_orden',-1);
    await K('Weidenau war voller Menschen. Ihr habt Euren Siedlern Häuser versprochen, bevor ich überhaupt losgeritten bin.');
    await say('König Severus','Natürlich. Ein König plant voraus. Die Grenzlande waren widerspenstig. Jetzt werden sie treu sein.');
    await say('König Severus','Das Siegel zeigt Euch, was Ihr sehen sollt. Wollt Ihr etwas anderes sehen, braucht Ihr kein Siegel. Nur einen Strick.');
    await addRiss('severus')}
  save();
}
/* ---------- */
async function talkBenedikt(){
  const f=S.flags;
  if(f.benedikt){await say('Bruder Benedikt',S.chap>=3?'Man sagt, der Alte Kreis versteckt Kinder im Nebel. Wie Ratten.':'Das Licht ist Ordnung, Kael. Vergesst das nie.');if(S.chap>=2&&!f.route)await bundWahl('orden','Bruder Benedikt');return}
  f.benedikt=1;
  await say('Bruder Benedikt','Das Licht ist Ordnung, {Herr|Herrin} Kael. Was ordentlich ist, steht im Licht. Was sich versteckt, ist Schatten.');
  await say('Bruder Benedikt','Vor 812 Jahren wurde das erste Licht geweiht. Seitdem zählen wir die Jahre. Unser Orden hütet es nun seit dreihundert.');
  await say('Bruder Benedikt','Darum segnen wir die Siegel. Sie zeigen uns, wer sich versteckt. Und darum reinigen wir, was verdorben ist.');
  await say('Bruder Benedikt','Hütet Euch vor dem Schattenglauben. In den Grenzlanden beten sie noch zu Wurzeln und Ahnen. Sie nennen sich den Alten Kreis.');
  await K('Wurzeln?');
  await say('Bruder Benedikt','Sie sagen, Tag und Nacht gehören zusammen. Wer der Nacht einen Platz gibt, lädt die Schatten ein. So beginnt die Verderbnis.');
  if(has('brann'))await Br('Meine Großmutter hat Wurzeln an die Tür gehängt. Gegen Fieber. Hat sie das zur Hexe gemacht?');
  await say('Bruder Benedikt','Es hat sie zu einer Frau gemacht, die das Licht nicht verstand. Gesegnet seid Ihr, Kael.');
  save();
}
async function kDaemmer(){
  const f=S.flags;if(f.kdaem)return Nar('Das schwarze Auge an der Mauer. Die Farbe ist noch nicht ganz trocken.');
  f.kdaem=1;
  await Nar('An einer verkohlten Mauer prangt ein frisch gemaltes Zeichen: eine zerbrochene Sonne, in der Mitte ein schwarzes Auge.');
  if(has('brann'))await Br('Das ist neu. Das war nicht hier, als ich klein war.');
  await Nar('Darunter liegt ein Amulett aus schwarzem Glas, daneben ein Zettel: „Die Letzte Dämmerung kommt. Wer die Sonne hasst, ruft uns.“');
  if(has('cassian'))await say('Cassian','Dämmerkultisten. Sie rufen die echten Schatten. Verbrennt das Ding, Kael.');
  const r=await ask('Das schwarze Amulett liegt kalt in Kaels Hand.',['Verbrennen','Einstecken']);
  if(r===0){addRuf('ruf_orden',1);await Nar('Das Glas zerspringt im Feuer. Irgendwo in den Ruinen schreit jemand auf.')}
  else{addRuf('kontakt_daemmerung',1);f.daemAuge=1;await Nar('Kael steckt das Amulett ein. Es ist schwerer, als es aussieht.');if(has('lyra'))await Ly('Kael... wozu?')}
  await Nar('Schritte zwischen den Mauern. Gestalten in violetten Kutten kommen näher.');
  save();
}
async function talkHedda(){
  const f=S.flags;
  if(f.hedda){await say('Mutter Hedda',f.kreisHilfe?'Die Kinder schlafen wieder ruhig. Das Licht hat sie diesmal übersehen.':'Geh in Frieden, Kael. Oder geh einfach.');if(f.kreisHilfe&&!f.route)await bundWahl('kreis','Mutter Hedda');return}
  f.hedda=1;
  await Nar('Zwischen den Kräutern steht eine alte Frau. Um ihren Hals hängt ein Kreis aus geflochtenen Wurzeln.');
  if(S.seal)await Nar('Das Siegel flackert, aber es zeigt keinen Schatten. Nur Nebel, wo ihr Gesicht sein sollte.');
  await say('Mutter Hedda','Ein Ritter mit Siegel. Keine Sorge, ich habe mir Wurzelsaft auf die Haut gerieben. Dein Ding sieht mich nicht richtig.');
  await say('Mutter Hedda','Ich bin Hedda. Ich hüte den Garten für den Alten Kreis. Tag und Nacht gehören zusammen, wie Wurzel und Blatt. Mehr glauben wir nicht.');
  await say('Mutter Hedda','Der Orden nennt uns Schattenglauben. Die Dämmerkultisten nennen uns Feiglinge. Wir pflanzen einfach weiter.');
  if(has('cassian'))await say('Cassian','Ketzerin. Kael, der Befehl ist klar. Wer zum Kreis gehört, wird dem Orden gemeldet.');
  if(has('brann'))await Br('Meine Großmutter hätte sie gemocht.');
  await say('Mutter Hedda','Im Garten verstecken sich Kinder. Aus Weidenau, aus dem Nebelwald. Ich bitte dich nicht um Hilfe. Ich bitte dich nur, nicht hinzusehen.');
  const r=await ask('Hedda wartet.',['Schweigen und ihr Tränke dalassen','Sie dem Orden melden']);
  if(r===0){f.kreisHilfe=1;addRuf('ruf_kreis',1);addRuf('ruf_orden',-1);S.items.trank=Math.max(0,(S.items.trank||0)-2);
    await say('Mutter Hedda','Zwei Tränke. Das reicht für eine Nacht Fieber. Danke, Kael.');
    if(has('cassian')){await say('Cassian','Kael! Das ist gegen jeden Befehl.');await K('Dann vergiss, dass du es gesehen hast.');await say('Cassian','...Ich versuche es.')}
    await Nar('Die Quelle am Teich gehört jetzt auch euch. Der Wurzelhändler verkauft euch Kräuter.')}
  else{f.kreisVerrat=1;addRuf('ruf_orden',1);addRuf('ruf_kreis',-1);
    await say('Mutter Hedda','Natürlich. Ich hätte es wissen müssen.');
    if(has('cassian'))await say('Cassian','Richtig so, Kael. Der Orden wird sich um sie kümmern.');
    await Nar('Als ihr euch umdreht, ist Hedda im Nebel verschwunden.')}
  save();
}
async function kreisQuelle(){
  if(!S.flags.kreisHilfe)return Nar('Ein kleiner Teich, klar wie Glas. An den Wurzeln hängen Bänder.');
  for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp;delete m.sts}sfx('heal');
  await Nar('Ihr trinkt aus der Quelle des Alten Kreises. Alle Wunden schließen sich.');save();
}
async function inqAmbush(){
  await Nar('Rote Kutten auf dem Weg. Die Inquisition des Ordens versperrt euch den Weg.');
  await say('Inquisitor',S.flags.kreisHilfe?'Ihr habt dem Schattenglauben geholfen, Kael. Man hat es gesehen.':'Euer Ruf eilt Euch voraus, Kael. Kein guter.');
  if(has('cassian'))await say('Cassian','Das muss ein Irrtum sein! Kael ist {ein Ritter|eine Ritterin} des Lichts!');
  const res=await battle(['inquis','ritter','inquis'],{intro:'Die Inquisition greift an!'});
  if(res==='win'){S.flags.inqW=(S.flags.inqW||0)+1;save()}
}

/* ---------- mehr Leute der drei Glaubensrichtungen ---------- */
async function talkNovizin(){
  const o=ruf('ruf_orden');
  if(S.flags.route)return say('Novizin Clara','Geht weg. Bitte. Ich bete für Euch, aber geht weg.');
  if(o>=2)return say('Novizin Clara','Man erzählt sich, Ihr hättet den Schattenglauben bis in den Nebel verfolgt. Ich möchte einmal so mutig sein wie Ihr, Kael.');
  if(o<0)return say('Novizin Clara','Bruder Benedikt sagt, ich soll nicht mit Euch reden. Er sagt, Euer Siegel riecht nach Wurzeln.');
  await say('Novizin Clara','Ich lerne gerade die zwölf Sonnengebete. Das schwerste ist das letzte: „Was das Licht nicht sieht, soll nicht sein.“');
  if(S.chap>=2&&has('lyra'))await Ly('Und was ist mit allem, was das Licht nur nicht sehen will?');
  if(!S.flags.clara){S.flags.clara=1;await say('Novizin Clara','Nehmt diesen Tee. Gesegnet am Morgen, er hilft gegen dunkle Gedanken.');S.items.tee=(S.items.tee||0)+1;toast('Tee erhalten');save()}
}
async function talkWaescherin(){
  const k=ruf('ruf_kreis');
  if(k<0)return say('Wäscherin Ute','Ich wasche nur. Ich habe nichts gesehen. Ich weiß nichts.');
  if(!S.flags.ute){S.flags.ute=1;
    await say('Wäscherin Ute','Ihr seht mich so an, {Herr|Herrin} Ritter. Wegen dem Band an meinem Handgelenk? Das ist nur Wurzelgarn. Gegen Gicht.');
    if(has('cassian'))await say('Cassian','Wurzelgarn ist ein Zeichen des Alten Kreises. Das wisst Ihr genau.');
    await say('Wäscherin Ute','Meine Mutter trug es, ihre Mutter auch. Damals hieß das noch nicht Schattenglauben. Damals hieß das Oma.');
    save();return}
  await say('Wäscherin Ute',S.flags.kreisHilfe?'Hedda hat von Euch erzählt. Ein Ritter, der wegsieht. Ihr glaubt nicht, wie selten das ist.':'Im Nebelwald gibt es einen Garten. Mehr sage ich nicht.');
}
const PREDIGER_MAX=4;
const nachtNr=()=>Math.floor((S.clk||0)/DAYN);
const predigerDa=()=>isNight()&&S.chap>=2&&!S.flags.route&&(S.flags.predigK||0)<PREDIGER_MAX&&S.flags.predigN!==nachtNr()||ipRuft();
async function talkPrediger(){
  const f=S.flags;
  await Nar('In einer dunklen Gasse steht eine Frau in schwarz-violetter Kutte. Ein lockerer Zopf, rot wie Korallen, liegt über ihrer Schulter. Auf ihrer Brust glimmt ein rotes Auge.');
  if(!f.predig){f.predig=1;
    await say('Imperia','Ritter des Lichts. Endlich. Ich warte jede Nacht auf einen wie Euch.');
    await say('Imperia','Ich bin Imperia. Predigerin der Letzten Dämmerung. Ich spreche für die, die nachts wach sind.');
    await say('Imperia','Der Orden sagt, die Schatten gehen jetzt am Tag. Lüge. Die echten Schatten gehören der Nacht. Und die Nacht gehört uns.');
    await say('Imperia','Der Kreis will Frieden mit ihr. Wir wollen, dass sie die Sonne frisst. Sie hat lange genug gebrannt.');
    if(has('cassian'))await say('Cassian','Kael, das ist die Anführerin dieser Kultisten! Wir müssen sie fassen!')}
  const r=await ask('Imperia hält Kael eine schwarze Hand hin.',['Zuhören','Sie angreifen','Gehen']);
  if(r===2)return;
  const n=(f.predigK||0)+1,last=n>=PREDIGER_MAX;
  if(r===0){addRuf('kontakt_daemmerung',1);
    await say('Imperia','Euer Siegel hat Risse. Ich sehe es. Wenn es bricht, kommt zu uns. Wir zeigen Euch, was wirklich in der Dunkelheit wartet.');
    if(has('lyra'))await Ly('Kael. Das gefällt mir nicht. Gar nicht.');
    if(S.chap>=3)await bundWahl('daemmerung','Imperia');
    f.predigK=n;f.predigN=nachtNr();
    await Nar(last?'Imperia nickt Kael zu und tritt in die Dunkelheit. Diesmal hört man keine Schritte mehr. Sie wird nicht wiederkommen.':'Imperia tritt zurück in die Dunkelheit. Die Gasse ist leer.');save()}
  else{
    await say('Imperia',n===1?'Wie schade. Kinder der Nacht, zu mir!':last?'Genug. Wenn ich falle, steht die Nacht trotzdem auf. Kinder, ein letztes Mal!':'Schon wieder, Ritter? Die Nacht hat Geduld. Kinder, zu mir!');
    const foes=['kultist','kultistin','kultist'];if(n>=2)foes.push('schatten');if(last)foes[3]='schattenhund';
    const res=await battle(foes,{intro:'Die Letzte Dämmerung greift an!'});
    if(res==='win'){addRuf('ruf_orden',1);f.predigK=n;f.predigN=nachtNr();
      await Nar(last?'Als die Kultisten fallen, zerspringt Imperias schwarzes Glas am Boden. Sie selbst ist fort. Diesmal für immer.':'Als die Kultisten fallen, ist Imperia fort. Nur ein Geruch nach verbranntem Glas bleibt.');
      if(last){S.items.aether=(S.items.aether||0)+2;toast('2 Äther gefunden')}
      save()}}
}
async function talkKnappe(){
  if(S.flags.route)return say('Knappe Tobi','Halt! Ich... ich darf Euch nicht durchlassen. Bitte zwingt mich nicht.');
  await say('Knappe Tobi',has('cassian')?'Hauptmann Cassian! Und {Herr|Herrin} Kael! Wenn ich groß bin, reite ich mit Euch.':'Wenn ich Ritter bin, bekomme ich auch ein Siegel. Dann sehe ich jeden Schatten!');
  if(has('cassian')&&!S.flags.tobi){S.flags.tobi=1;await say('Cassian','Pass auf die Wachen auf, Tobi. Und lerne erst mal, den Speer richtig zu halten.');save()}
}
async function talkWitwe(){
  if(!S.flags.gesa){S.flags.gesa=1;
    await say('Witwe Gesa','Mein Haus ist leer. Die Neuen sagen, es gehört jetzt ihnen. Ich darf im Stall schlafen.');
    await say('Witwe Gesa','Seht Ihr das Zeichen über der Tür? Den Wurzelkreis? Mein Mann hat ihn geschnitzt. Die Ordensleute wollen ihn abschlagen.');
    if(S.seal)await Nar('Das Siegel zeigt nichts. Sie ist einfach eine alte Frau.');
    const r=await ask('Was sagt Kael?',['Das Zeichen bleibt','Der Orden hat recht']);
    if(r===0){addRuf('ruf_kreis',1);await say('Witwe Gesa','Danke. Es ist nur Holz. Aber es ist sein Holz.')}
    else{addRuf('ruf_orden',1);await say('Witwe Gesa','Natürlich. Ihr tragt ja ihre Sonne.')}
    save();return}
  await say('Witwe Gesa','Der Stall ist warm. Mehr kann man nicht verlangen, sagen sie.');
}
async function talkFischer(){
  await say('Alter Fischer','Früher hat man in der Bucht zur Flut gebetet und zur Ebbe. Beides. Jetzt nur noch zur Sonne. Die Fische merken keinen Unterschied.');
  if(ruf('kontakt_daemmerung')>0)await say('Alter Fischer','Ihr riecht nach schwarzem Glas, Ritter. Haltet Euch von der Dämmerung fern. Die rufen Dinge, die nicht gehen, wenn man sie wegschickt.');
  else if(ruf('ruf_kreis')>0)await say('Alter Fischer','Ihr tragt ein bisschen Erde an den Stiefeln. Gut so.');
}
async function talkKapuze(){
  await say('Kapuzengestalt','Schöne Nacht, nicht wahr? Die echten Schatten sind wach. Habt Ihr sie gesehen? Sie sind nicht wie die, die Ihr tötet.');
  if(ruf('kontakt_daemmerung')>=1)await say('Kapuzengestalt','Imperia, die Predigerin, wartet in Aurenhall. In der Gasse, wenn es dunkel ist.');
  else await say('Kapuzengestalt','Fragt in Aurenhall nach der Dämmerung. Nachts.');
}

async function bossHirte(){
  const f0=S.flags;
  if(!(f0.f1&&f0.f2&&f0.f3)){
    await say('Schattenhirte',garble('Bleibt weg! Lasst meine Leute in Ruhe!',GP()));
    await Nar('Der Schattenhirte weicht zwischen die Häuser zurück. Noch streifen andere Schatten durchs Dorf.');
    if(has('brann'))await Br('Erst die anderen, {Kleiner|Kleine}. Sonst fallen sie uns in den Rücken.');
    return}
  await say('Schattenhirte',garble('Bleibt stehen! Das ist unser Dorf! Meine Leute sind schon fort!',GP()));
  if(S.memo.includes('brot'))await Nar('In Kaels Tasche liegt noch Maras Brot.');
  await K('Im Namen des Lichts: fahr zur Hölle, Dämon!');
  await battle(['hirte'],{boss:1,intro:'Der Schattenhirte erhebt seinen Stab!'});
  S.flags.hirte=1;S.flags.ch2=1;{const a=riss();S.chap=2;S.kapNeu=1;addMemo('brief');await rissZurueck(a)}await koenigsBrief(2);
  await Nar('Der Schattenhirte zerfällt. Zurück bleibt ein gefalteter Brief voller Schattenrunen.');
  if(S.seal){await sealGlimpse('hirte','Ein junger Schäfer liegt im Staub. In seiner Hand ein Brief.');await K('...Das Siegel flackert. Nur die Hitze des Kampfes.')}
  if(S.memo.includes('brot'))await Nar(S.seal?'Kael legt Maras Brot neben den Brief. Warum, weiß {er|sie} selbst nicht.':'Kael legt Maras Brot neben Jorin.');
  await Ly('Er stand vor dem Stall. Als hätte er seine Herde beschützt.');
  await K('Ein Wolf verteidigt auch seine Beute.');
  if(has('cassian'))await say('Cassian','Lyra, er hat uns angegriffen. Ihr habt es doch gesehen. Kael hat getan, was getan werden musste.');
  await Br('Der Rest ist nach Norden, in den Nebelwald. Aber erst will Aurelian Bericht. Zurück zur Burg.');
  save();
}
async function bossHexe(){
  await say('Nebelhexe',garble('Geht! Ihr habt genug genommen! Die Kleinen sind längst in Sicherheit!',GP()));
  await K('Deine Gifte vergiften niemanden mehr, Hexe.');
  await battle(['hexe'],{boss:1,intro:'Die Nebelhexe hebt die Arme!'});
  addMemo('buch');
  await Nar('Die Hexe sinkt zu Boden.');
  await Ly('Warte! Sie atmet noch!');
  await Ly('Licht der Gnade, heile, was verwundet ist...');
  await sealGlimpse('hexe','Eine alte Frau. Neben ihr ein Korb voller Kamille.');
  GL=now+2200;sfx('heal');
  await Nar('Ein heller Klang. Lyras Siegel zerspringt.');
  await Ly('Kael. KAEL. Das ist eine Frau. Eine alte Frau mit einem Kräuterkorb!');
  await K('Ein Trugbild. Sie will dich verwirren, Lyra.');
  await Ly('Nimm das Siegel ab. Nur für einen Atemzug. Bitte.');
  const r=await ask('Lyra sieht Kael flehend an.',['Das Siegel abnehmen','Niemals']);
  if(r===0){
    await Nar('Kaels Hand legt sich um das Siegel.');
    await Nar('Sie bewegt sich nicht.');
    await K('Ich... kann nicht. Wenn ich es abnehme und du hast recht... was bin ich dann?');
    await Ly('Ein Mensch, der aufhören kann.');
  }else{
    await K('Das Siegel ist ein Geschenk des Lichts. Wer daran zweifelt, zweifelt am Licht.');
  }
  if(has('cassian'))await say('Cassian','Hört nicht auf sie, Kael. Die Hexe hat ihr den Kopf verdreht. Wir bleiben beim Licht.');
  await Ly('Dann gehe ich allein. Ich warne die, die noch übrig sind.');
  S.lyraM=JSON.parse(JSON.stringify(S.party.find(m=>m.id==='lyra')||mkMember('lyra')));
  S.party=S.party.filter(m=>m.id!=='lyra');
  await Nar('Lyra verschwindet im Nebel.');
  await Br('Lass sie gehen. Mehr Sold für uns zwei.');
  await Br('Ich hab Spuren gesehen. Viele kleine Füße. Nach Süden, auf die Dornenklamm zu. Aber da unten steht der Nebel noch dicht.');
  await ivetteJoin();
  S.flags.hexe=1;S.flags.ch3=1;{const a=riss();S.chap=3;S.kapNeu=1;await rissZurueck(a)}await koenigsBrief(3);save();
}
const joinLv=()=>Math.max(1,S.party[0].lv-1);
function joinMember(id){const m=(id==='brann'&&S.brannM)||mkMember(id,joinLv());for(const k of ['jit','flash','hurtT'])delete m[k];const s=stats(m);m.hp=s.mhp;m.mp=s.mmp;S.party.push(m);sfx('lvl');
  toast(`${m.n} schließt sich an!`);if(S.party.length>FIGHTERS)setTimeout(()=>toast('Im Menü unter „Aufstellung“ wählst du, wer kämpft.'),1700)}
async function ivetteJoin(){
  await Nar('Schritte im Nebel. Eine junge Frau in weißer Ordensrobe tritt zwischen den Bäumen hervor.');
  await say('Ivette','Schwester Ivette, Heilerin der Kathedrale von Aurenhall. Der Hohepriester schickt mich.');
  await say('Ivette','Er sagte, Eure Heilerin würde Euch heute verlassen. Und dass Ihr Ersatz braucht.');
  await K('Er wusste es?');
  await say('Ivette','Der Hohepriester weiß vieles. Jeder Brief aus dem Feld geht zuerst über seinen Tisch.');
  await Br('Na wunderbar. Eine Aufpasserin.');
  joinMember('ivette');
}
async function talkSigrun(){
  const route=!S.seal;
  if(!S.flags.sigrunMet){S.flags.sigrunMet=1;
    await say('Sigrun',route?'Du bist der Siegelträger, von dem sie reden. Ohne Siegel. Interessant.':'Du bist der Siegelritter, von dem alle reden? Ich bin Sigrun. Klinge zu vermieten.');}
  if(route){await say('Sigrun','Du willst zur Kathedrale? Dann komm ich umsonst mit. Den Alten da drin mochte ich nie.');joinMember('sigrun');return}
  const r=await ask('Hundertfünfzig Gold, und ich kämpfe, bis der Feldzug vorbei ist.',['Anheuern (150 Gold)','Später'],'Sigrun');
  if(r!==0)return say('Sigrun','Ich bin hier. Noch.');
  if(S.gold<150)return say('Sigrun','Komm wieder, wenn dein Beutel schwerer ist.');
  S.gold-=150;joinMember('sigrun');
  await say('Sigrun','Abgemacht. Eins noch: Ich trag kein Siegel.');
  await K('Kein Siegel? Wie erkennst du dann die Dämonen?');
  await say('Sigrun','Ich seh Leute, die rennen. Und Leute, die hinterherrennen. Mehr muss ich nicht wissen.');
  if(has('brann'))await Br('Kluges Mädchen.');
  await addRiss('sigrun');
}
async function talkHehler(){
  if(!S.seal)return say('Hehler','Siegel? Will keiner mehr kaufen, seit es heißt, die Dinger lügen. Komisch, oder?');
  await say('Hehler','Pssst, Ritter. Ein Sonnensiegel gefällig? Kaum getragen. Fünfhundert Gold.');
  await say('Hehler','Hat mir ein Söldner verkauft. Am ersten Abend des Feldzugs. Struppiges Haar, Bart, große Axt.');
  if(has('brann')&&!S.flags.hehler){S.flags.hehler=1;
    await Br('...Lass gut sein, {Kleiner|Kleine}. Gehen wir.');
    await K('Brann? Warum verkauft jemand sein Siegel?');
    await Br('Vielleicht wollte er sehen, wofür er kämpft. Frag nicht weiter. Heute nicht.');
    await Nar('Brann schweigt den ganzen Weg zurück. Vielleicht redet er, wenn ihr irgendwo übernachtet.');}
}
async function brannStory(){
  S.flags.brannstory=1;
  await Nar('In der Nacht sitzt Brann allein am Fenster des Gasthauses.');
  await Br('Kannst auch nicht schlafen? Setz dich.');
  if(S.flags.kgrab||S.flags.kessel){
    // Kael war mit Brann in Kessel und kennt die Geschichte schon
    await Br('Seit wir in Kessel waren, schlaf ich schlecht. Den Rest kennst du ja.');
    await K('Der Hehler sagt, du hast ihm dein Siegel verkauft.');
    await Br('Ja. Am ersten Abend. Ich hab lange für den Orden gekämpft, für Sold. Aber so ein Ding häng ich mir nicht um.');
  }else{
  await Br('Ich komm aus Kessel. Ein Dorf im Süden. Gibt es nicht mehr.');
  await Br('Ich war acht. Die Ritter kamen mit Siegeln auf der Brust und nannten uns Brut.');
  await Br('Meine Schwester Mira hat mich in den Brunnen gesteckt. Sie selbst hat es nicht mehr geschafft.');
  await K('...Im Süden gab es damals Dämonen. Das weiß jeder.');
  await Br('Ja. Sicher. Das weiß jeder.');
  await Br('Später hab ich für den Orden gekämpft. Für Sold. Und das Siegel hab ich am ersten Abend verkauft.');
  }
  await Br('Ich will sehen, wen ich erschlag. Das bin ich Mira schuldig.');
  if(S.flags.boot===1)await Br('Das Boot in der Möwenbucht... Der Kutter hat es eingeholt. Hab es im Hafen gehört. Kinder waren drauf, sagen die Fischer.');
  if(S.flags.boot===2)await Br('Das Boot in der Bucht. Du hast geschwiegen. Ich hab es gesehen. Vielleicht bist du noch nicht ganz verloren.');
  if(S.flags.bericht1===2)await Br('Und dein Bericht. „Geflohen.“ Aurelian hat geschäumt. Die halbe Burg redet davon.');
  await Nar('Brann legt ein kleines Holzamulett auf den Tisch.');
  await Br('Behalt das. Vielleicht siehst du irgendwann, was draufsteht.');
  addMemo('amulett');
  await addRiss('brann');
}
async function bossGunnar(){
  if(!S.seal){await say('Gunnar','Ihr tragt kein Siegel? Dann geht vorbei. Das Kloster liegt oben.');S.flags.gunnar=1;return}
  await say('Eisriese',garble(gT('Halt! Hinter mir sind nur Familien! Kehrt um, Ritter!'),GP()));
  await K('Ein Riese aus Eis bewacht den Pass. Er muss fallen.');
  await battle(['gunnar'],{boss:1,intro:'Der Eisriese stemmt sich gegen den Sturm!'});
  S.flags.gunnar=1;addMemo('karte');
  await Nar('Der Riese zerbirst. Zurück bleibt eine zerknitterte Karte.');
  await sealGlimpse('bergfuehrer','Ein Bergführer im Schnee. Seine Spuren führen hinauf zum Kloster.');await K('...Der Wind. Nur der Wind in meinen Augen.');
  if(has('lyra'))await Ly('Das ist der Weg zu meinem Kloster, Kael. Warum bewacht ein Dämon den Weg zu einem Kloster?');
  if(has('sigrun'))await say('Sigrun','Gute Stiefel hatte der. Für einen Dämon.');
}
async function bossBertold(){
  if(!S.seal){await say('Bertold','Kein Siegel? Dann seid Ihr kein Jäger. Ruht Euch aus, wenn Ihr wollt.');S.flags.bertold=1;return}
  await say('Moorwächter',garble(gT('Noch mehr Ritter. Sie sind durch, alle! Ihr kommt zu spät!'),GP()));
  await K('Das Licht im Moor. Damit lockt er Wanderer in den Tod.');
  await battle(['bertold'],{boss:1,intro:'Der Moorwächter schwingt seine Laterne!'});
  S.flags.bertold=1;addMemo('laterne');
  await Nar('Die Gestalt versinkt im Schlamm. Die Laterne brennt weiter.');
  await sealGlimpse('einsiedler','Ein alter Mann im Schlamm. Seine Laterne brennt für die, die noch kommen.');await K('Ein Trugbild. Davon habe ich genug gesehen.');
  if(has('brann'))await Br('Komisch. Dämonen, die Licht brauchen.');
}
async function talkOda(){
  const f=S.flags;
  if(f.oda){
    const r=await ask('Möchtet Ihr Euch ausruhen? Das Kloster teilt, was es hat.',['Ausruhen und speichern','Nein danke'],'Mutter Oda');
    if(r!==0)return;await fadeTo(1,400);healAll();save();await sleep(400);await fadeTo(0,400);return say('Mutter Oda','Möge Euch der Morgen klarer sehen lassen als der Abend.');}
  f.oda=1;
  if(has('lyra')){await say('Mutter Oda','Lyra! Kind... du lebst.');await Ly('Mutter Oda!');await Nar('Lyra fällt der alten Frau in die Arme.');}
  else if(f.hexe)await say('Mutter Oda','Ihr reist ohne Lyra? Sie war hier, vor ein paar Tagen. Sie hat die ganze Nacht geweint.');
  if(!has('lyra')&&f.hexe&&S.seal)await say('Mutter Oda','Vorher hatte sie mir geschrieben, dass sie gehen will. Der Brief kam aus Aurenhall. Das Wachs war schon gebrochen.');
  if(!S.seal){await say('Mutter Oda','Ihr tragt kein Siegel. Dann seht Ihr meine Gäste jetzt so, wie sie sind.');}
  else{
    await say('Mutter Oda','Und Ihr seid Kael. Der Ritter mit dem Siegel. Wisst Ihr, wo die Siegel gemacht werden?');
    await K('In der Kathedrale von Aurenhall. Gesegnet vom Hohepriester.');
    await say('Mutter Oda','Geschmiedet, ja. Ich habe dort gedient, bevor ich hierherkam.');
    await say('Mutter Oda','Ein Siegel zeigt nichts, Ritter. Es verhüllt. Es legt einen Schleier über alles, was der Orden zum Feind erklärt.');
    await K('Das ist Ketzerei.');
    await say('Mutter Oda','Vielleicht. Dann seht Euch in meinem Kloster um und sagt mir, wen Ihr seht.');
    await K('...Schatten. Ihr beherbergt Schatten.');
    await say('Mutter Oda','Ich beherberge Kranke. Was Ihr seht, sagt mehr über Euer Siegel als über meine Gäste.');
    if(has('lyra'))await Ly('Kael. Bitte. Nicht hier.');
  }
  await say('Mutter Oda',has('lyra')?'Lyra, deine Gebetskette. Du hast sie hier vergessen. Und nimm diesen Stab. Er hat lange genug an der Wand gehangen.':'Lyra hat ihre Gebetskette hiergelassen. Gebt sie ihr, wenn Ihr sie wiederseht. Und nehmt diesen Stab. Ihr werdet eine Heilerin brauchen.');
  addMemo('gebet');await gainGear('morgensternstab','Geschenk');
  await addRiss('oda');
}
async function talkFluecht(i){
  if(S.seal){await say(['Schatten','Schatten','Schattenkind'][i],garble(['Nicht schon wieder... Bitte, wir haben nichts getan.','Mutter Oda sagt, hier sind wir sicher. Stimmt das?','Bist du ein Ritter? Mama sagt, Ritter sehen uns nicht richtig.'][i],GP()));return}
  await say(['Flüchtling','Flüchtende','Kind'][i],['Wir kommen aus Weidenau. Gunnar hat uns über den Pass gebracht.','Ihr tragt kein Siegel mehr? Dann... seht Ihr uns jetzt?','Mila ist meine Freundin! Ist sie bei dir?'][i]);
}
async function talkMaraRoute(){
  if(S.memo.includes('brief')&&!S.flags.maraBrief){S.flags.maraBrief=1;
    await K('Mara... ich habe einen Brief für Euch. Von Jorin.');
    await say('Mara','...Das ist seine Schrift.');
    await Nar('Sie liest. Lange.');
    await say('Mara','Er hatte eigene Schafe. Er war glücklich dort.');
    await say('Mara','Geh, Kind. Tu, wofür du gekommen bist. Und dann komm zurück und erzähl mir von ihm.');return}
  await say('Mara',S.flags.maraBrief?'Ich warte hier. Komm zurück.':'Ihr tragt das Siegel nicht mehr... Habt Ihr meinen Jorin gesehen?');
  if(!S.flags.maraBrief)await K('...Ja. Ich erzähle Euch alles, wenn es vorbei ist.');
}
async function hoehleExit(){
  if(!S.flags.tarekRede&&!S.flags.route&&tarekGetroffen())await tarekRede();
  const r=await ask('Der Ausgang der Höhle. Wohin jetzt?',['Mit Lyra und den Kindern über die Berge (Ende)','Nach Aurenhall: Aurelian zur Rede stellen','Noch bleiben']);
  if(r===0)return endingB2();
  if(r===2){placePlayer(S.x,S.y+1);return}
  await Ly('Du willst zu ihm? Nach allem?');
  await K('Er hat mir das Siegel gegeben. Er hat Weidenau gewollt. Ich will, dass er mir in die Augen sieht.');
  await Ly((S.flags.nkF||0)>1?'Dann komme ich mit. Mutter Oda weiß Bescheid. Sie holt die Kinder heute noch ab.':'Dann komme ich mit. Die Mütter passen auf die Kinder auf.');
  if(has('morla'))await say('Morla','Aurelian? Oh, da komme ich mit. Ich wollte schon immer mal einen Hohepriester verfluchen.');
  S.flags.route=1;
  if(bund()==='daemmerung'){await Ly('Aber nicht neben der Dämmerung. Nicht neben denen, die die Schatten rufen. Ich gehe allein vor.');}
  else if(!has('lyra')){const m=S.lyraM||mkMember('lyra',joinLv());S.lyraM=null;for(const k of ['jit','flash','hurtT'])delete m[k];const s=stats(m);m.hp=s.mhp;m.mp=s.mmp;S.party.splice(1,0,m);toast('Lyra schließt sich an!')}
  if(await k6Beginn())return;// Kapitel 6: js/weidenau.js
  await routeHinweis();
  await Nar('Ziel: die Kathedrale des Lichts in Aurenhall. Westlich der Sonnenburg.');
  save();await go('feld',22,18);
}
async function brannReturn(){
  S.flags.brannBack=1;
  // Nur wenn Brann wirklich fort ist: wer ihn noch in der Gruppe hat, bekommt keine Rückkehr-Szene
  if(has('brann'))return;
  if(S.away&&S.away.brann&&!S.brannM){S.brannM=S.away.brann;S.flags.brannOrden=1}if(S.away)delete S.away.brann;
  await Nar('Schritte hinter euch. Eine vertraute Axt schleift über den Marmor.');
  await Br('Dachte mir, dass du hier auftauchst, {Kleiner|Kleine}.');
  await K(S.brannM&&!S.flags.brannOrden?'Brann? Du bist in der Höhle einfach gegangen.':'Brann? Du bist gegangen.');
  await Br('Sold ist Sold. Aber den Alten da vorne wollte ich schon immer mal verprügeln.');
  await Br(S.memo.includes('amulett')?'Für Mira.':'Für Kessel. Für alle, die er Brut genannt hat.');
  if(!has('brann'))joinMember('brann');
  if(has('morla'))await say('Morla','Der Axtmann! Ich wusste, dass du ein Herz hast. Ein kleines.');
}
async function bossAurelian(){
  await say('Aurelian','Kael. {Mein Sohn|Meine Tochter}. Du hast das Siegel abgelegt.');
  await K('Du hast mir gesagt, es zeigt die Wahrheit.');
  await say('Aurelian','Es zeigt die Wahrheit, die das Reich braucht. Ein Ritter, der Menschen sieht, zögert. Ein Ritter, der Dämonen sieht, siegt.');
  await say('Aurelian','Weidenau hatte das beste Land diesseits der Berge. Dreihundert Familien warten auf diese Felder.');
  if(has('lyra'))await Ly('Und die, die dort gelebt haben?');
  await say('Aurelian','Wer im Weg steht, ist Schatten. So war es immer. So hält das Licht zusammen.');
  await K('Dann ist dein Licht nichts wert.');
  if(has('morla')){await say('Aurelian','Und du bringst eine Hexe in mein Haus.');await say('Morla','Viel Licht für einen alten Mann. Mal sehen, wie gut es brennt.')}
  if(typeof saatAurelian==='function')await saatAurelian();
  await say('Aurelian','Du enttäuschst mich. Dann richte ich dich selbst.');
  await battle(['aurelian'],{boss:1,music:'final',intro:'Aurelian erhebt den Sonnenstab!'});
  S.flags.aurelBoss=1;
  await bossMagnus();
  await mondlose();
  if(wandelOk()){const r=await ask('Das große Siegel liegt gesprungen auf dem Altar.',['Das Siegel zerschlagen','Das Siegel neu weihen']);if(r===1)return endingW()}
  await endingC();
}
/* ---------- Tarek, der Siegelbrecher: Magnus' früherer Knappe, rettet die Menschen vor Kael ---------- */
const TAREK_HILFE=2;
const tN=()=>S.seal?'Schattenklinge':'Tarek';
const tSay=t=>say(tN(),S.seal?garble(t,GP()):t);
async function tarekWeidenau(){
  const f=S.flags;f.tarek1=1;
  await Nar(S.seal?'Am Dorfrand hastet ein großer Schatten davon. Er trägt etwas Kleines auf dem Arm. Zwei kleinere Schatten klammern sich an seinen Mantel.':'Am Dorfrand hastet ein Mann davon. Er trägt ein Kind auf dem Arm. Zwei weitere klammern sich an seinen Mantel.');
  await tSay('Lauf weiter, Kael. Nicht heute. Nicht diese hier.');
  if(has('brann'))await Br('Der kennt deinen Namen, {Kleiner|Kleine}.');
  const r=await ask('Der Fremde verschwindet zwischen den Bäumen.',['Hinterher','Gehen lassen']);
  if(r===1){f.tarekG=(f.tarekG||0)+1;await K('...Sollen sie laufen. Der Hirte ist wichtiger.')}
  else{f.tarekB=(f.tarekB||0)+1;await Nar('Kael rennt los. Doch zwischen den Bäumen ist niemand mehr.')}
  save();
}
// Warum Tarek gerade in Kessel wartet: Hier hat er mit sechzehn sein Siegel zerschlagen und den ersten Namen aufgeschrieben
async function tarekWarumKessel(){
  await Nar(S.seal?'Die Schattenklinge zeigt zum Brunnen. Zwischen den Steinen steckt ein kleiner goldener Splitter. Er stammt von einem Siegel des Ordens, das hier jemand vor Jahren zerschlagen hat.':'Tarek zeigt zum Brunnen. Zwischen den Steinen steckt ein kleiner goldener Splitter. Er stammt von einem Siegel des Ordens, das hier jemand vor Jahren zerschlagen hat.');
  if(S.seal){
    await Nar('Die Schattenklinge spricht weiter. Zwischen all dem Zischen hört Kael zwei Worte ganz klar: „Tarek“. Und „Apfelbaum“.');
    await K('Tarek? Ist das dein Name? Ich kenne keinen Tarek.');
    if(has('brann')){
      await Br('Er sagt, das war sein Siegel. Mit sechzehn war er als Knappe hier. Er hat es abgenommen, die Kreuze gesehen und es zerschlagen.');
      await Br('Seitdem kommt er jedes Jahr wieder und schreibt die Namen auf. Zweihundertzwölf waren es. Einer muss es ja tun, sagt er.');
      await K('Du verstehst dieses Zischen?');
      await Br('Man muss nur zuhören, {Kleiner|Kleine}.');
    }
  }else{
    await say('Tarek','Mit sechzehn hat Magnus mich hierher mitgenommen. Ich habe mein Siegel abgenommen und die Kreuze gesehen. Da habe ich es zerschlagen.');
    await say('Tarek','Seitdem komme ich jedes Jahr wieder und schreibe die Namen auf. Zweihundertzwölf. Einer muss es ja tun.');
  }
}
async function tarekKessel(){
  const f=S.flags;
  await Nar(S.seal?'Zwischen den verkohlten Mauern wartet die Schattenklinge. Diesmal läuft sie nicht weg.':'Zwischen den verkohlten Mauern wartet der Mann aus Weidenau. Diesmal läuft er nicht weg.');
  await tSay('Kessel. Hier hat es angefangen, Kael. Dein Vater kommt jedes Jahr zum Gedenktag her und sieht nicht hin.');
  if(!S.seal)await say('Tarek','Ich bin Tarek. Ich war Magnus\u2019 Knappe. Wir haben als Kinder hinter der Kaserne Äpfel gestohlen, du und ich.');
  if(has('brann'))await Br('Wenn der was über Kessel weiß, will ich es hören.');
  const res=await battle(['tarek'],{boss:1,intro:S.seal?'Die Schattenklinge greift an!':'Tarek zieht sein Schwert!'});
  if(res!=='win')return;
  f.tarek2=1;
  await tSay('Genug... Ich wollte nur sehen, ob du noch denkst. Oder nur noch gehorchst.');
  await tarekWarumKessel();
  const r=await ask('Die Klinge liegt am Boden. Er wehrt sich nicht.',['Verschonen','Zuschlagen']);
  if(r===0){f.tarekG=(f.tarekG||0)+1;await K('Geh. Bevor ich es mir anders überlege.');await tSay('Danke. Das vergesse ich nicht.');if(!f.tq)await tarekBitte()}
  else{f.tarekB=(f.tarekB||0)+1;await Nar('Kaels Klinge fährt herab. Doch da ist nur Asche. Er ist fort, und an der Mauer klebt Blut.')}
  save();
}
async function tarekKind(){await Nar(S.seal?'Ein kleiner Schatten drückt sich hinter die Schattenklinge.':'Ein Kind versteckt sich hinter Tareks Mantel.')}
async function tarekGarten(){
  const f=S.flags;f.tarek3=1;
  await Nar(S.seal?'Vor dem Versteck der Kinder steht die Schattenklinge. Sie hat das Schwert in den Boden gestoßen.':'Vor dem Versteck der Kinder steht Tarek. Er hat sein Schwert in den Boden gestoßen.');
  await tSay('Ich werde nicht gegen dich kämpfen, Kael. Nicht hier. Hinter mir sind elf Kinder.');
  await tSay('Mein Siegel habe ich zerbrochen, als ich Kessel gesehen habe. Mit eigenen Augen. Weißt du, was ich gesehen habe? Menschen.');
  if(has('cassian'))await say('Cassian','Ein Siegelbrecher! Kael, das ist Verrat am König.');
  const r=await ask('Was tut Kael?',['Zuhören','Dem Orden melden','Angreifen']);
  if(r===0){f.tarekG=(f.tarekG||0)+1;await tSay('Magnus wird kommen. Am Ende. Wenn du dann noch hinsehen kannst, stehe ich neben dir.');await addRiss('tarek')}
  else if(r===1){f.tarekB=(f.tarekB||0)+1;addRuf('ruf_orden',1);await tSay('Dann hol sie. Aber du wirst mich zuerst umbringen müssen.');await Nar('Als die Ordensritter kommen, sind Tarek und die Kinder fort.')}
  else{f.tarekB=(f.tarekB||0)+1;const res=await battle(['tarek'],{boss:1,intro:S.seal?'Die Schattenklinge stellt sich vor die Kinder!':'Tarek stellt sich vor die Kinder!'});
    if(res==='win')await Nar('Tarek flieht mit den Kindern in den Nebel. Er dreht sich nicht mehr um.')}
  save();
}
const tarekHilft=()=>!S.flags.tarekWeg&&((S.flags.tarekG||0)+(typeof tarekRettungBonus==='function'?tarekRettungBonus():0)>=TAREK_HILFE||!!S.flags.tarekVers||!!S.flags.tarekMit);
async function bossMagnus(){
  await Nar('Schwere Schritte auf dem Marmor. Rot und Gold füllen das Portal: die Garde des Königs.');
  await say('Feldherr Magnus','Aurelian am Boden. Und das Siegel... abgelegt. Ich hätte es wissen müssen.');
  if(S.flags.vaterWahr||S.flags.livHinweis){
    await K('Magnus. Mein Vater. Aurelian hat gesagt, du seist gefallen.');
    await say('Feldherr Magnus','Ich habe ihn darum gebeten. Ein toter Held ist ein besserer Vater, als ich es war.');
    await say('Feldherr Magnus','Ich trage mein Siegel seit zwanzig Jahren. Deins hast du bekommen, da warst du noch ein Kind.');
  }else{
    await K('Wer bist du?');
    await say('Feldherr Magnus','Magnus, Feldherr des Sonnenkönigs. Und dein Vater, Kael. Ich trage mein Siegel seit zwanzig Jahren. Deins hat dir Aurelian umgelegt, weil ich es wollte.');
    await K('...Mein Vater ist tot. Das hat man mir immer gesagt.');
  }
  if((S.rbSeen||[]).includes(4))await K('...Der rote Mantel. Am Tor hinter der Kaserne. Das warst du.');
  if(has('wolf'))await wolfMagnus();
  await say('Feldherr Magnus','Ein Ritter des Königs hat keine Kinder. Nur Erben. Ich habe dich zum Orden gegeben, damit du stark wirst.');
  if(S.flags.cassianTreue===0){await Nar('Neben ihm steht Cassian. Er weicht Kaels Blick aus.');await say('Cassian','Ich habe ihm alles erzählt, Kael. Ich musste.')}
  else if(has('cassian'))await say('Cassian','Feldherr. Ich habe gesehen, was Kael gesehen hat. Lasst uns gehen.');
  if(ruf('ruf_kreis')>=1){await Nar('Am Rand der Halle stehen Leute in grünen und braunen Mänteln. Der Alte Kreis ist gekommen.');await say('Mutter Hedda','Diesmal sehen wir nicht weg, Kael. Wir auch nicht.')}
  if(ruf('kontakt_daemmerung')>=1&&!S.flags.hsIgn){await Nar('Aus den Schatten der Säulen tritt eine Frau in violetter Kutte.');await say('Imperia','Lass sie sich zerfleischen, Kael. Wenn die Sonne fällt, gehört die Nacht uns.')}
  await say('Feldherr Magnus','Setz das Siegel wieder auf, und der König vergisst diesen Tag. Weigere dich, und ich richte dich selbst.');
  await K('Dann richte mich. Ich sehe jetzt. Und ich höre nicht mehr auf damit.');
  let foes=['magnus','wolfsritter','kriegswolf'];
  if(has('wolf'))await Nar('Neben Magnus knurrt ein grauer Kriegswolf in Rüstung. Nox knurrt zurück. Zum ersten Mal.');
  if(S.flags.tarek1||S.flags.tarek2||S.flags.tarek3){
    if(has('tarek')){await say('Tarek','Herr. Ich habe ihm versprochen, dass ich neben {ihm|ihr} stehe.');await say('Feldherr Magnus','Tarek. Mein eigener Knappe. Natürlich.');tarekVorne()}
    else if(tarekHilft()){await Nar('Ein Mann mit zerbrochenem Siegel tritt neben Kael. Es ist Tarek.');await say('Tarek','Ich habe gesagt, ich stehe neben dir. Heute kämpfe ich mit.');await say('Feldherr Magnus','Tarek. Mein eigener Knappe. Natürlich.');S.flags.tarekMit=1;joinMember('tarek');tarekVorne()}
    else{await Nar('Hinter Magnus tritt ein Mann mit zerbrochenem Siegel hervor. Es ist Tarek.');await say('Tarek','Ich habe dir dreimal die Hand gereicht, Kael. Jetzt halte ich dich auf. Für die, die du nicht gesehen hast.');foes=['magnus','wolfsritter','tarek']}}
  await battle(foes,{boss:1,music:'final',intro:'Feldherr Magnus zieht sein Schwert!'});
  S.flags.magnus=1;
  await Nar('Magnus sinkt auf ein Knie. Sein Schwert klirrt auf den Marmor.');
  await say('Feldherr Magnus','Zwanzig Jahre... und ich habe nie hingesehen. Du schon.');
  if(S.flags.cassianTreue===0){await say('Cassian','Ich... kann das nicht mehr.');await Nar('Cassian lässt seinen Speer fallen und nimmt sein Siegel ab. Lange starrt er auf die Gesichter der Garde.')}
  await nachMagnus();
}
// Ende „Der Wandel“: nur wer alle Risse gefunden und mindestens einmal den unbequemen Weg gewählt hat
const WANDEL_RISSE=RISS_N;
// Schwellenwerte für die Glaubensrichtungen in den Enden
const BEWAHREN_ORDEN=3,ZERBRECHEN_DAEMMERUNG=2,WANDEL_KREIS=2;
const wandelOk=()=>riss()>=WANDEL_RISSE&&(rufE('ruf_kreis')>=WANDEL_KREIS||S.flags.bericht1===2||S.flags.boot===2);
async function endingW(){
  await Nar('Kael legt die Hand auf das gesprungene Siegel. Es ist noch warm.');
  await K('Es hat gezeigt, was man ihm befohlen hat. Dann befehle ich ihm jetzt etwas anderes.');
  if(has('lyra'))await Ly('Kael... was tust du?');
  await K('Es soll zeigen, was wirklich da ist. Jedem, der es trägt. Ohne Ausnahme.');
  if(S.flags.magnus)await say('Feldherr Magnus','Das hat noch keiner gewagt. Ein Siegel nimmt sich immer seinen Preis, Kael.');
  await K('Dann soll es ihn von mir nehmen.');
  await fadeTo(1,700);mode='black';sfx('lvl');await fadeTo(0,10);
  await Nar('Das Licht des Siegels wird kalt und klar. Es brennt sich in Kaels Augen und erlischt nicht mehr.');
  await Nar('Seitdem sieht Kael jeden Menschen, wie er ist. Und jede Nacht die Gesichter von Weidenau.');
  await Nar('Die neuen Siegel zeigten keine Schatten mehr. Nur Menschen. Der Orden zerbrach daran.');
  await Nar('König Severus fand keinen Ritter mehr, der für ihn Dörfer leerte.');
  if(S.flags.cassianTreue===2)await Nar('Cassian trug das erste neue Siegel. Er sagt, es tue weh. Er nimmt es trotzdem nicht ab.');
  if(S.flags.magnus)await Nar(S.flags.magnusW===3?'Magnus bat darum, das zweite zu tragen. Kael gab es ihm, ohne ein Wort.':'Magnus bat darum, das zweite zu tragen. Kael gab es ihm.');
  await endeLivia('wandel');
  if(typeof endeTag==='function')await endeTag('wandel');
  if(S.flags.boot===2)await Nar('Im Frühjahr legte im Süden ein Boot voller Kinder an. Sie erzählen von {einem Ritter|einer Ritterin}, {der|die} geschwiegen hat.');
  if(rufE('ruf_kreis')>=WANDEL_KREIS)await Nar('Mutter Hedda flocht um jedes neue Siegel einen Kreis aus Wurzeln. Tag und Nacht, sagte sie. Nicht das eine ohne das andere.');
  await endCard('Ende · Der Wandel','Kael zerbrach das Siegel nicht. {Er|Sie} lehrte es, die Wahrheit zu zeigen.\nDer Preis war, sie nie wieder zu vergessen.','Danke fürs Spielen.','wandel');
}
async function endingC(){
  if(S.flags.aurelTot)await Nar('Aurelian liegt still vor dem Altar. Das große Siegel ist zersplittert.');
  else{await Nar('Aurelian sinkt vor dem Altar auf die Knie. Das große Siegel liegt zersplittert auf dem Marmor.');
  await say('Aurelian','Ohne das Siegel... sehe ich nur... alte Männer. Und Kinder.');
  await K('Jetzt siehst du, was ich gesehen habe.')}
  if(has('ivette'))await say('Ivette','Ich werde dafür sorgen, dass alle es sehen. Jeder Ritter. Jeder Priester.');
  if(has('morla')&&!S.flags.aurelTot)await say('Morla','Und ich sorge dafür, dass er nie wieder ein Siegel schmiedet. Ein kleiner Fluch. Nur ein ganz kleiner.');
  await fadeTo(1,700);mode='black';await fadeTo(0,10);
  await Nar('Die Glocken von Aurenhall schwiegen an diesem Tag.');
  await Nar('Der Thron war leer. König Severus war geflohen, noch bevor die Nachricht von Magnus die Straßen erreichte.');
  await Nar('Kein Siedlerwagen verließ mehr die Stadt.');
  if(has('morla'))await Nar('Morla bekam ihre Hütte in der Klamm zurück. An den Toren von Aurenhall hängt kein Steckbrief mehr mit ihrem Gesicht.');
  await Nar('Die Siegel wurden eingeschmolzen. Aus dem Gold goss man eine Glocke für Weidenau.');
  if(rufE('kontakt_daemmerung')>=ZERBRECHEN_DAEMMERUNG)await Nar(S.flags.livia===1?'Die Letzte Dämmerung löschte in dieser Nacht ihre violetten Kerzen. Zum ersten Mal wartete niemand mehr auf die Finsternis.':'Die Letzte Dämmerung wartete in dieser Nacht auf ihre Mutter. Sie kam nicht. Sie beteten bis zum Morgen, und dann gingen sie nach Hause.');
  await endeLivia('urteil');
  if(typeof endeTag==='function')await endeTag('urteil');
  if(S.flags.boot===2)await Nar('Im Frühjahr legte im Süden ein Boot voller Kinder an. Sie erzählen von {einem Ritter|einer Ritterin}, {der|die} geschwiegen hat.');
  await urStart();// Weidenau, die letzte spielbare Szene: js/enden.js
}
async function endingC2(){
  await endCard('Ende · Das Urteil','Kael legte das Siegel ab und stellte sich denen, die es geschmiedet hatten.\nDas ist das wahre Ende.','Danke fürs Spielen.','urteil');
}
/* ---------- Echte Schatten der Nacht ---------- */
async function firstNight(){
  S.flags.nacht1=1;
  await Nar('Die Wesen zerfallen zu Rauch. Kein Gesicht darunter. Kein Name. Nur Kälte, die langsam aus dem Gras weicht.');
  if(has('lyra')){
    await Ly('Kael... die sahen ganz anders aus als die in Weidenau.');
    await K('Weil sie sich nachts nicht verstecken müssen. Bei Tag tragen sie Menschengesichter. Das Siegel sieht durch sie hindurch.');
    if(has('brann'))await Br('Meine Großmutter hat von denen erzählt. Die kamen schon immer nachts aus dem Wald. Dafür brauchte nie einer einen Orden. Man blieb einfach drinnen und ließ das Feuer brennen.');
    await K('Der Orden sagt, sie wandeln jetzt auch am Tag. Weidenau ist der Beweis.');
    await Ly('...Ist es das?');
  }else{
    if(has('brann'))await Br('Echte Schatten. Die kamen schon immer nachts aus dem Wald, sagt man im Süden. Bei Tag hat sie nie einer gesehen.');
    await K('Bis jetzt. Der Orden sagt, sie wandeln nun auch am Tag.');
  }
  save();
}
async function riderAmbush(){
  await Nar('Hufschlag in der Dunkelheit. Kein Pferd auf dieser Welt klingt so.');
  const n=S.chap>=3?3:2;
  await battle(Array(n).fill('schattenreiter'),{intro:'Schattenreiter greifen an! Es gibt kein Entkommen.',noFlee:1,music:'reiter'});
  if(mode!=='walk')return;
  if(!S.flags.reiter1){S.flags.reiter1=1;
    if(has('brann'))await Br('Schattenreiter. Mein Großvater hat geschworen, er hätte mal einen gesehen. Keiner hat ihm geglaubt.');
    if(has('lyra'))await Ly('Sie sind echt. Alle diese Geschichten sind echt. Aber warum haben wir dann in Weidenau Bauern gesehen?');
    await K('Weil die Nacht ihnen Kraft gibt. Bei Tag verstecken sie sich besser. Genau davor warnt der Orden.');
    save()}
}
async function talkAusrufer(){
  if(isNight())await say('Ausrufer','Geht nach Hause, Leute! Die Nacht gehört den Schatten. Und bald auch der Tag, sagt der Orden!');
  else await say('Ausrufer','Hört, hört! Der Sonnenorden verkündet: Die Schatten wandeln nun auch am Tag! Sie tragen Gesichter wie ihr und ich. Wer einen sieht, meldet ihn den Rittern!');
  if(!isNight())await talkHerold();
  if(S.flags.nacht1&&!S.flags.ausruf1){S.flags.ausruf1=1;
    if(has('lyra'))await Ly('Die Schatten, die wir nachts gesehen haben, hatten keine Gesichter.');
    await K('Darum braucht man das Siegel. Ohne es sieht man nur die Maske.')}
}
// Ein Nebenziel: k = fester Name (steht im Spielstand, wenn es verfolgt wird), t = Text, z = Ort {map,id} oder {map,x,y}.
// Ohne z ist es nur ein Hinweis und lässt sich nicht verfolgen.
const nz=(k,t,z)=>({k,t,z:z||null});
function goalTeile(){
  const f=S.flags,side=[];let main;const s=(k,t,z)=>side.push(nz(k,t,z));
  if(f.route)main=!f.livGrab?'Finde Grab sieben in den Hügelgräbern bei Weidenau (Eingang im Norden des Dorfs).':!f.turmTop?'Steig auf die Spitze des Sternenturms am Bergpass.':'Stelle Aurelian in der Kathedrale des Lichts in Aurenhall zur Rede.';
  else if(f.endB)main='Sprich mit Lyra und den Kindern. Am Ausgang im Norden entscheidest du, wohin es geht.';
  else if(f.hexe&&!ch3Open())main=!f.bericht3&&!f.gift2?'Erstatte Aurelian in der Sonnenburg Bericht.':!f.archiv?'Hol das Landbuch aus dem Archiv unter der Kathedrale von Aurenhall. Der Erzbischof lässt dich ein.':!f.koloss?'Banne den Kettenkoloss im Kerker unter der Sonnenburg.':!mineOk()?'Sieh in der Mine am Grenzweg nach, was dort haust (Eingang im Norden).':'Steig im Sternenturm am Bergpass bis zur fünften Etage und lies die Steintafel.';
  else if(f.hexe)main=!f.klamm?'Folge den Spuren nach Süden in die Dornenklamm.':!f.stein?'Durchquere die Dornenklamm. Ein Steinwächter versperrt den Weg zur Höhle.':'Betritt die alte Höhle am Grund der Klamm.';
  else if(f.hirte){
    if(ch2Open())main=spuren()<3?`Durchsuche den Kräutergarten im Westen des Nebelwalds nach Spuren (${spuren()}/3).`:'Geh zur Lichtung im Norden des Nebelwalds.';
    else{const st=[];
      if(!f.bericht&&!f.gift1)st.push('Erstatte Aurelian in der Sonnenburg Bericht.');
      if(!f.kessel&&has('brann'))st.push('Begleite Brann nach Kessel, südlich des Grenzwegs.');
      main=st.length?st[0]:`Säubere die drei Grenzgebiete (${c2n()}/3): Möwenbucht, Bergpass und Irrmoor.`;
      if(st.length){const r=C2_REG.find(r=>!f[r[0]]);s('grenze',`Säubere die drei Grenzgebiete (${c2n()}/3): Möwenbucht, Bergpass und Irrmoor.`,r&&{map:r[1],id:r[0]});
        if(st[1])s('kessel',st[1],{map:'kessel',id:!f.khaus?'khaus':!f.kgrab?'kgrab':!f.kbanner?'kbanner':'kbrunnen'})}}
  }
  else if(!f.dorf&&!f.wacht)main='Melde dich beim Wachturm im Südosten des Grenzwegs.';
  else if(!f.dorf&&!f.jost)main='Vertreibe die Räuber des Schwarzen Jost vom Grenzweg.';
  else main=(f.f1&&f.f2&&f.f3)?'Stelle den Schattenhirten in Weidenau.':'Säubere Weidenau von den Schatten. Ihr Anführer wartet in der Dorfmitte.';
  if(!f.endB){
    if(!f.stadt)s('stadt','Besuche Aurenhall, die Hauptstadt – durch das Westtor der Sonnenburg.',{map:'stadt'});
    if(!has('sigrun')&&!f.sigrunGone)s('sigrun','In Aurenhall wartet eine Söldnerin auf Arbeit.',{map:'stadt',id:'sigrun'});
    if(has('brann')&&!f.hehler)s('hehler','Ein Hehler in Aurenhall handelt mit seltsamer Ware.',{map:'stadt',id:'hehler'});
    if(f.hehler&&has('brann')&&!f.brannstory)s('brann','Übernachte im Gasthaus der Sonnenburg. Brann will reden.',{map:'burg',id:'wirt'});
    if(f.hirte){
      if(!f.koloss)s('koloss','Kerker unter der Sonnenburg: Etwas rasselt in der Tiefe.',{map:'kerker',id:f.kgate?'koloss':'kins'});
      if(!f.hauke)s('hauke','Möwenbucht, östlich von Weidenau: Der Fürst der Gezeiten.',{map:'bucht',id:'hauke'});
      if(!f.oda)s('oda','Bergpass, westlich von Aurenhall: Kloster Morgenstein'+(has('lyra')?' – Lyras Heimat.':'.'),{map:'kloster',id:'oda'});
      if(!f.bertold)s('bertold','Irrmoor, im Westen des Grenzwegs: Ein Licht im Sumpf.',{map:'moor',id:'bertold'});
    }
    if(f.stadt&&!f.smithTip&&Object.keys(S.mat||{}).length)s('schmied','Die Schmiedin in Aurenhall verbessert Ausrüstung mit Materialien von echten Monstern.',{map:'stadt',id:'schmiedin'});
    if(f.stadt&&!f.brett)s('brett','Am Anschlagbrett in Aurenhall hängen Aufträge.',{map:'stadt',id:'brett'});
    // Angenommene Aufträge vom Brett: erst ins Gebiet der Gegner, dann zurück zum Brett
    for(const q of QUESTS){const st=(S.quest||{})[q.id];if(!st||st.done||!S.seal)continue;const p=Math.max(0,qProg(q)),da=p>=q.n;
      s('q_'+q.id,da?`Auftrag „${q.t}“ erledigt: Hol dir am Anschlagbrett in Aurenhall die Belohnung.`:`Auftrag „${q.t}“: ${p}/${q.n}`,da?{map:'stadt',id:'brett'}:Q_ORT[q.id]&&{map:Q_ORT[q.id].includes(S.map)?S.map:Q_ORT[q.id][0]})}
    if(f.klamm&&!has('morla')&&!f.morlaGone)s('morla','In der Dornenklamm wohnt eine Hexe. Sie sucht Gesellschaft.',{map:'klamm',id:'morla'});
    if(f.hirte&&!f.turmTop)s('turm',S.tmax?`Sternenturm am Bergpass: Etage ${Math.min(10,S.tmax)} von 10 erreicht.`:'Am Bergpass steht ein alter Sternenturm. Zehn Etagen bis zu den Sternen.',{map:'pass',id:'turmtor'});
    if(f.stadt&&!(S.arena||{})[2])s('arena','Die Arena in Aurenhall sucht Herausforderer.',{map:'stadt',id:'arena'});
    if(f.hexe&&!f.wa_vharn)s('drache','Tief in der Dornenklamm, im Osten der oberen Wiese, schläft etwas Uraltes.',{map:'klamm',id:'drache'});
    if(S.seal)s('risse',`Risse im Siegel: ${Math.min(riss(),RISS_N)}/${RISS_N}. Sieh dir deine Erinnerungen genau an und hör zu, was man dir sagt.`);
  }else if(f.route){
    if(S.memo.includes('brief')&&!f.maraBrief)s('mara','Bring Mara in der Sonnenburg den Brief ihres Sohnes.',{map:'burg',id:'mara'});
    if(rgOffen())s('rgoda','Mutter Oda im Kloster Morgenstein kennt Aurelian von früher. Sprich mit ihr, bevor du in die Kathedrale gehst.',{map:'kloster',id:'oda'});// js/riegel.js
    if(!has('sigrun')&&!f.sigrunGone)s('sigrun','Sigrun wartet vielleicht noch in Aurenhall.',{map:'stadt',id:'sigrun'});
  }
  if(f.tq===1&&!f.endB)s('tarek','Tareks Bitte: Drei Heiltränke zur Familie am Bootshaus in der Möwenbucht bringen.',{map:'bucht',id:'tfam'});
  if(typeof fqSide==='function')side.push(...fqSide());
  for(const id in PQ)if(S.pq&&S.pq[id]===1)s('pq_'+id,`Begleiterquest „${PQ[id].t}“: ${PQ[id].where}.`+(has(id)?'':` ${PQN[id]} muss in der Gruppe sein.`),{map:PQ[id].map,x:PQ[id].x,y:PQ[id].y});
  return{main,side};
}
function goalHTML(){
  const{main,side}=goalTeile();
  return `<h3>Hauptziel</h3><p>${esc(gT(main))}</p>`+(side.length?`<h3>Nebenziele</h3>`+side.map(x=>`<p>• ${esc(gT(x.t))}</p>`).join(''):'');
}
async function formMenu(){
  if(S.party.length<2)return say('','Noch keine Begleiter.');
  const lab=i=>i===0?'Anführer':i<FIGHTERS?'Kämpft':'Reserve';
  while(true){
    const it=S.party.map((m,i)=>({l:`${m.n} · Stufe ${m.lv}`,r:lab(i),dis:i===0}));
    const a=await menu(it,{cls:'center shopm',title:'Aufstellung – die ersten vier kämpfen'});
    if(a<0)return;
    const b=await menu(S.party.map((m,i)=>({l:`${m.n} · Stufe ${m.lv}`,r:lab(i),dis:i===0||i===a})),{cls:'center shopm',title:`${S.party[a].n} tauschen mit …`});
    if(b<0)continue;
    [S.party[a],S.party[b]]=[S.party[b],S.party[a]];sfx('ok');
  }
}
async function finale(){
  S.flags.final=1;
  await Ly('Kael. Du bist also gekommen.');
  await K('Tritt beiseite, Lyra. Hinter dir lauert die Brut.');
  await Ly('Hinter mir stehen Mila, Tomek und die kleine Hanne. Sie haben Angst vor dir.');
  await say('Brut','Bitte... tu uns nichts...');
  await K('Sie sprechen mit Kinderstimmen. Das ist ihre grausamste List.');
  await Br('...Mach es kurz, {Kleiner|Kleine}.');
  if(has('morla')){await say('Morla','Ritterlein. Ich habe diesen Kindern jeden Morgen Haferbrei gekocht.');await say('Morla','Überleg dir sehr gut, was du jetzt tust.')}
  await Ly('Dann musst du erst an mir vorbei.');
  await battle(['lyra'],{boss:1,intro:'Lyra stellt sich schützend vor die Kinder!'});
  await Nar('Lyra sinkt auf die Knie.');
  await Ly('Kael... nimm es ab. Sieh sie an. Nur einmal.');
  if(riss()<RISS_N){
    await Nar('Kaels Hand hebt sich zum Siegel.');
    await Nar('Es ist heil und warm. Es flüstert {ihm|ihr} zu, wie immer: Das Licht irrt nicht.');
    await Nar('{Er|Sie} hat nie genau genug hingesehen, um daran zu zweifeln.');
    return typeof lichtWeg==='function'?lichtWeg():endingA();
  }
  await Nar('Das Siegel glüht auf Kaels Brust. Durch die Risse sickert kaltes, klares Licht.');
  const r=await ask('Kael kann es jetzt abnehmen.',['Das Siegel abnehmen','Das Licht irrt nicht']);
  if(r===0)await endingB();else if(typeof lichtWeg==='function')await lichtWeg();else await endingA();
}
// Ab so vielen Rissen bleibt Cassian bei Kael, wenn das Siegel fällt
const CASSIAN_RISSE=13;
const CASSIAN_VERTRAUEN=4;
async function cassianEntscheidet(rc){
  if(!has('cassian'))return;
  const risse=rc+ruf('ruf_kreis')*2>=CASSIAN_RISSE,vertrauen=vtCassian();
  if(risse||vertrauen){S.flags.cassianTreue=2;
    if(!risse){await say('Cassian','Ich verstehe es nicht, Kael. Ich sehe nur Schatten, wo Ihr Kinder seht.');
      await say('Cassian','Aber am Feuer habt Ihr mir die Schulter gehalten, als ich nicht mehr konnte. Ich vertraue Euch mehr als meinem Siegel.');
      await K('Dann bleib. Und sieh mit mir hin.');
      await say('Cassian','Ich bleibe. Auch wenn ich es noch nicht sehen kann.');}
    else await say('Cassian','Kael... ich habe auch Risse gesehen. In meinem Siegel. Ich habe sie nie erwähnt.');
    await say('Cassian','Ich habe gesagt, mein Eid gilt Euch. Dann gilt er auch jetzt.');
    await Nar('Cassian legt sein Siegel neben Kaels in den Staub.')}
  else{S.flags.cassianTreue=0;
    await say('Cassian','Nein. Nein, Kael. Das ist die Höhle, das ist ein Zauber. Setzt es wieder auf!');
    await K('Sieh doch hin, Cassian. Es sind Kinder.');
    await say('Cassian','Ich sehe, was das Licht mir zeigt. Ihr habt mir beigebracht, ihm zu trauen.');
    await say('Cassian','Ich reite zu Feldherr Magnus. Er wird wissen, was zu tun ist. Verzeiht mir.');
    S.cassianM=JSON.parse(JSON.stringify(S.party.find(m=>m.id==='cassian')));S.party=S.party.filter(m=>m.id!=='cassian');
    await Nar('Cassian geht, ohne sich umzudrehen.')}
}
async function endingA(){
  if(S.flags.lichtWeg){await fadeTo(1,900);mode='black';await fadeTo(0,10);
    await Nar('Mit dem neuen Siegel auf der Brust kehrte Kael in die Sonnenburg zurück.')}
  else{await K('Das Licht irrt nicht.');
  await fadeTo(1,900);mode='black';await fadeTo(0,10);
  await Nar('Kael tat, wofür {er|sie} gekommen war.');
  await Nar('Drei Tage später kehrte {er|sie} in die Sonnenburg zurück.')}
  await fadeTo(1,10);S.flags.endA=1;S.map='burg';placePlayer(13,7);S.dir=0;mode='walk';await fadeTo(0,700);
  await say('Aurelian','Seht {ihn|sie} an! Kael {der|die} Reine! Die Grenzlande sind frei von Schatten.');
  await say('Aurelian','Die ersten Siedler bestellen schon die Felder von Weidenau. Morgen ziehen die übrigen nach. Das Land ist fruchtbar, wie versprochen.');
  await say('Mara','{Herr Ritter|Frau Ritterin}... habt Ihr meinen Jorin gefunden?');
  await K('Weidenau ist gefallen, Mutter. Ich habe nur Schatten gesehen.');
  if(S.memo.includes('brief'))await Nar('In Kaels Tasche knistert ein Brief, den {er|sie} nie lesen wird.');
  if(S.flags.morlaMet||has('morla'))await Nar('Morla war in jener Nacht verschwunden. Seitdem träumt Kael von einem umgestoßenen Kessel vor einer leeren Höhle.');
  if(has('brann')){await Br('Angenehm, mit dir zu arbeiten, {Kleiner|Kleine}. Mein Siegel hab ich übrigens am ersten Abend verkauft.');
  await K('...Was?');
  await Br('Nichts. Feier schön.')}
  await say('Feldherr Magnus','Gut gemacht, Kael. Du trägst es, wie ich es getragen habe. Mein Kind.');
  if(has('cassian'))await Nar('Am selben Abend schlug König Severus Hauptmann Cassian zum Ritter. Er sah dabei nur Kael an.');
  // Tarek und die Herrin der Schatten: das erzählen die Tafeln im Abspann
  if(typeof endeTag==='function')await endeTag('licht');
  if(rufE('ruf_orden')>=BEWAHREN_ORDEN)await Nar('Im Winter zog Kael gegen den Alten Kreis und die Letzte Dämmerung. Danach gab es in den Grenzlanden keine Wurzeln mehr an den Türen.');
  await K('Das Licht hat gesiegt.');
  const rc=riss();
  if(rc>=RISS_N)await Nar('Das Siegel war voller Risse. {Er|Sie} hätte es abnehmen können. {Er|Sie} wollte es nicht.');
  else if(rc>0)await Nar('Ein paar Mal hatte {er|sie} genauer hingesehen. {Er|Sie} sprach nie darüber.');
  await endCard('Ende · Das Licht','Man sang noch lange Lieder über Kael {den Reinen|die Reine}.\nÜber Weidenau sang niemand.','Es gibt ein anderes Ende. Sieh genauer hin, was du unterwegs findest.','licht');
}
async function endingB(){
  await Nar('Kael löst das Sonnensiegel von {seiner|ihrer} Brust.');
  S.seal=false;S.flags.endB=1;
  await fadeTo(1,120);sfx('lvl');await sleep(500);await fadeTo(0,1400);
  await Nar('Das warme Licht verlischt. Und mit ihm die Schatten.');
  const rcC=riss();
  await K('...Kinder.');
  // Brann ist nur dabei, wenn er nicht schon vorher gegangen ist
  if(has('brann')){
  await Br('Na endlich.');
  await K('Du... du wusstest es?');
  await Br(S.flags.brannstory?'Ich hab dir doch gesagt, dass ich mein Siegel verkauft hab. Am ersten Abend.':'Mein Siegel hab ich am ersten Abend verkauft. Bringt gutes Gold, so ein Ding.');
  await Br('Ich hab jeden einzelnen gesehen. Bauern. Alte. Einen Schäfer. Eine Kräuterfrau.');
  await Br('Du hast nie gefragt, {Kleiner|Kleine}. Sold ist Sold.');
  await K('Bleib hier, Brann. Bitte.');
  await Br('Nein. Der Feldzug ist vorbei, und mein Sold auch. Such dir einen anderen, der dir den Rücken freihält.');
  S.brannM=JSON.parse(JSON.stringify(S.party.find(m=>m.id==='brann')));
  S.party=S.party.filter(m=>m.id!=='brann');
  await Nar('Brann schultert seine Axt und steigt allein zum Ausgang hinauf. Er hat die Gruppe verlassen.');toast('Brann hat die Gruppe verlassen');
  }
  if(has('ivette')){await say('Ivette','Kinder... Es sind Kinder.');await Nar('Ivette nimmt ihr Siegel ab. Ihre Hände zittern.');await say('Ivette','Der Hohepriester hat mich geschickt, damit ich Euch heile. Nicht damit ich das hier sehe.');await say('Ivette','Ich bleibe. Wohin Ihr auch geht.')}
  if(has('sigrun'))await say('Sigrun','Na endlich. Ich dachte schon, du merkst es nie.');
  if(has('morla')){await say('Morla','Na also. Der Haferbrei war nicht umsonst.');await say('Morla','Willkommen auf der anderen Seite, Ritterlein. Hier gibt es kein Siegel. Nur Augen.')}
  {const rc=riss();
   if((S.riss||[]).length+(S.rissB||0)>=rissFunde(RISS_N)+6)await Ly('Du hast alles aufgehoben. Jede Puppe, jeden Brief. Ein Teil von dir hat es die ganze Zeit gewusst.');
   else await Ly('Du hast hingesehen, Kael. Spät. Aber du hast hingesehen.');}
  await Ly('Kael... sieh dir deine Erinnerungen an. Alles, was du eingesteckt hast.');
  await Nar('Ohne das Siegel kommt noch etwas zurück. Ein Hof. Ein Apfelbaum. Ein roter Mantel, der sich nicht umdreht.');
  if(has('ivette'))await say('Ivette','Das Novizensiegel... Wir haben es jedem Kind am ersten Tag umgelegt. Es nimmt ihnen das Heimweh, hieß es. Es nimmt ihnen alles.');
  await K('Ich habe es getragen, seit ich ein Kind war. Es hat mir nicht nur die Augen genommen. Auch alles, was vorher war.');
  await cassianEntscheidet(rcC);
  await Nar('Kael hebt das eigene Siegel vom Boden auf. Mitten hindurch geht ein Sprung. {Er|Sie} steckt es ein.');
  await Nar('Rede mit den Kindern und mit Lyra. Der Ausgang liegt im Norden.');
  await Nar(S.flags.hsFin==='k'?'Hedda wartet auf euch. Am Ausgang entscheidest du, wohin es geht.':'Am Ausgang wirst du wählen: über die Berge fliehen – oder nach Aurenhall gehen und Aurelian zur Rede stellen.');
  save();
}
async function talkLyraEnd(){
  await Ly('Wir bringen sie über die Berge, zu meinen Leuten. Weit weg vom Orden.');
  await Ly('Ich kann dir nicht verzeihen. Noch nicht. Aber du kannst tragen helfen.');
  if(S.memo.includes('brief'))await K('Der Brief des Hirten... er war an Mara. Seine Mutter. Ich habe ihn die ganze Zeit bei mir getragen und ihr nichts gesagt.');
}
// Erst die letzte spielbare Szene hinter den Bergen (js/enden.js), dann der Schluss
async function endingB2(){return bhStart()}
async function endingB3(){
  await fadeTo(1,700);mode='black';await fadeTo(0,10);
  await Nar('Man sagt, in den Bergen lebe {ein Mann|eine Frau}, {der|die} Gräber pflegt und Kindern Holzvögel schnitzt.');
  await Nar('{Er|Sie} trägt kein Siegel mehr.');
  if(has('morla'))await Nar('Morla zog mit in die Berge. Ihr Kessel ist nie leer, und jeder, der an ihre Tür klopft, bekommt Haferbrei.');
  if(typeof endeTag==='function')await endeTag('wahrheit');
  if(S.flags.wiegenlied)await Nar('Nachts summen die Schatten in den Bergen ein Lied. Kael summt mit. {Er|Sie} weiß nicht, warum, und {er|sie} hört nie damit auf.');
  await endCard('Ende · Die Wahrheit','Das Siegel zeigte nie Dämonen.\nEs zeigte nur, was Kael sehen wollte.','Danke fürs Spielen.','wahrheit');
}
// Enden-Galerie und Neues Spiel+ (geräteweit gespeichert)
const ENDS=[['licht','Das Licht'],['wahrheit','Die Wahrheit'],['urteil','Das Urteil'],['wandel','Der Wandel']];
const METAKEY='sunseal-meta';
function meta(){try{return JSON.parse(localStorage.getItem(METAKEY)||'{}')}catch(e){return{}}}
function saveMeta(M){try{localStorage.setItem(METAKEY,JSON.stringify(M))}catch(e){}}
function endsHTML(M){const e=M.ends||[];return `<div class="ends">${ENDS.map(([k,n])=>`<span class="${e.includes(k)?'got':''}">${e.includes(k)?'◆ '+tr(n):'◇ ???'}</span>`).join('')}</div>`}
function mkCarry(){
  const lv={},eq={};for(const m of [...S.party,S.lyraM,S.brannM].filter(Boolean)){if(!lv[m.id]||m.lv>lv[m.id]){lv[m.id]=m.lv;eq[m.id]={...m.eq}}}
  return{ng:(S.ng||0)+1,lv,eq,gear:{...S.gear},gold:S.gold,fem:S.fem?1:0,bes:S.bes||{},up:S.up||{},mat:S.mat||{},diff:S.diff==null?1:S.diff,helmAus:{...(S.helmAus||{})},fri:{...(S.fri||{})}};
}
async function startNG(c,fem){
  S=newState();S.ng=c.ng;S.ngLv=c.lv;S.ngEq=c.eq;S.gear={...c.gear};S.gold=Math.max(60,c.gold);S.bes=JSON.parse(JSON.stringify(c.bes||{}));S.up={...(c.up||{})};S.mat={...(c.mat||{})};S.diff=c.diff==null?1:c.diff;S.helmAus={...(c.helmAus||{})};S.fri={...(c.fri||{})};
  if(fem){S.fem=1}S.party=[mkMember('kael')];if(S.fem)S.party[0].n='Kaela';
  await fadeTo(1,300);await fadeTo(0,10);toast('Neues Spiel+ · Durchgang '+(c.ng+1));setTimeout(()=>toast('Zufallsfunde aktiv: Truhen enthalten bessere Ausrüstung'),2600);await intro();
}
async function endCard(title,text,foot,id){title=gT(title);text=gT(text);foot=gT(foot);
  mode='end';
  const M=meta();M.ends=M.ends||[];const fresh=id&&!M.ends.includes(id);if(fresh)M.ends.push(id);M.carry=mkCarry();saveMeta(M);
  if(S.diff>=2)S.flags.hardEnd=1;if(S.diff===3)S.flags.alpEnd=1;achCheck();
  const d=el('card endk',`<h2>${esc(title)}</h2><p>${esc(text).replace(/\n/g,'<br>')}</p><p style="opacity:.7">${esc(foot)}</p><h3>Enden ${M.ends.length}/${ENDS.length}${fresh?' · neu!':''}</h3>${endsHTML(M)}<p style="opacity:.7;font-size:.85em">Neues Spiel+: Stufen, Ausrüstung und Gold bleiben, die Gegner werden stärker.</p>`);
  let r;while(true){r=await menu([{l:'Neues Spiel+ beginnen'},{l:'Zurück zur letzten Entscheidung',dis:!ezDa()},{l:'Hinweise auf fehlende Enden',dis:M.ends.length>=ENDS.length},{l:'Zum Titel'}],{host:d,cancel:false});
    if(r!==2)break;d.style.visibility='hidden';await info(ezHinweise(M));d.style.visibility=''}
  d.remove();
  if(r===1)return ezZurueck();
  try{localStorage.removeItem(SAVEKEY)}catch(e){}
  const c=M.carry;pending=r===0?()=>startNG(c,c.fem):title_;
}
async function gameOver(){
  mode='over';
  const sv=loadSave();
  const d=el('card',gT('<h2>Das Licht erlischt</h2><p>Kael und {seine|ihre} Gefährten sind gefallen.</p>'));
  const r=await menu([{l:'Letzten Spielstand laden',dis:!sv},{l:'Zum Titel'}],{host:d,cancel:false});
  d.remove();BGM=null;
  if(r===0&&sv){pending=async()=>{S=fixState(sv);await fadeTo(1,10);mode='walk';placePlayer(S.x,S.y);await fadeTo(0,400)}}
  else pending=title_;
}
// Schnellreise zu bereits besuchten Orten
const TRAVEL=[['burg',24,8],['stadt',26,8],['dorf',1,8],['bucht',1,8],['kloster',10,14]];
const NO_TRAVEL={klamm:'Die Klamm ist zu verwinkelt. Erst hinaus auf den Grenzweg.',hoehle:'In der Höhle gibt es keinen schnellen Weg hinaus.',kerker:'Aus dem Kerker führt nur die Treppe hinaus.',dom:'Hier gibt es kein Zurück mehr.',wald:'Der Nebel verschluckt jeden Weg. Erst raus aus dem Wald.'};
async function travelMenu(){
  if(NO_TRAVEL[S.map]){await info(`<h3>Reisen</h3><p>${esc(NO_TRAVEL[S.map])}</p>`);return false}
  const vis=S.vis||[];const opts=TRAVEL.filter(t=>vis.includes(t[0])&&(!t[3]||t[3]()));
  const r=await menu(opts.map(t=>({l:MAPS[t[0]].name,r:t[0]===S.map?'hier':'',dis:t[0]===S.map})).concat([{l:'Abbrechen'}]),{cls:'center shopm',title:'Reisen · besuchte Orte'});
  if(r<0||r>=opts.length)return false;
  const [m,x,y]=opts[r];sfx('ok');await go(m,x,y);return true;
}
// Karte: erkundete Felder, Truhenzähler
let fogK='';
function markFog(){
  const fk=fogKey(S.map),k=fk+','+S.x+','+S.y;if(k===fogK)return;fogK=k;
  const m=MAPS[S.map];if(!m)return;const W=m.rows[0].length,H=m.rows.length;S.fog=S.fog||{};
  let f=S.fog[fk];if(!f||f.length!==W*H)f=(S.fogOld&&S.map!=='turm'?'1':'0').repeat(W*H);
  const a=f.split('');for(let y=S.y-4;y<=S.y+4;y++)for(let x=S.x-5;x<=S.x+5;x++){if(x<0||y<0||x>=W||y>=H)continue;const dx=x-S.x,dy=y-S.y;if(dx*dx*.7+dy*dy<=19)a[y*W+x]='1'}
  S.fog[fk]=a.join('');
}
const fogKey=mk=>mk==='turm'?'turm'+tfl():mk;
let CHL=null;
function chestList(){
  if(CHL)return CHL;CHL={};const src=ents0.toString();
  for(const part of src.split(/case '/).slice(1)){const mk=part.slice(0,part.indexOf("'"));
    for(const mm of part.matchAll(/id:'(\w+)',x:\d+,y:\d+,chest:1/g))(CHL[mk]=CHL[mk]||[]).push(mm[1])}
  CHL.turm=Array.from({length:10},(_,i)=>'tc'+(i+1));
  return CHL;
}
function chestCnt(mk){const l=chestList()[mk]||[];return[l.filter(id=>S.flags[id]).length,l.length]}
function entsOf(mk){const o=S.map;S.map=mk;try{return ents()}catch(e){return[]}finally{S.map=o}}
// Wichtige Orte: Händler, Schmiede, Apotheke, Gasthaus, Auftragstafel, Arena.
// Sie bekommen auf der Karte ein kleines Schild über dem Kopf und sind in der Kartenansicht immer eingezeichnet.
const SVC_ID={shop:'h',haendler:'h',schmiedin:'s',apo:'a',agnes:'a',wurzelh:'a',wirt:'g',brett:'t',arena:'r'};
const SVC={h:['Händler','#ffd34a'],s:['Schmiede','#b8c8da'],a:['Apotheke','#5fd08a'],g:['Gasthaus','#ff9a5a'],t:['Anschlagbrett','#f0e0b0'],r:['Arena','#ff6a6a']};
const svcOf=e=>e&&SVC_ID[e.id];
// Kleines Bildzeichen, 7×7 Pixel ab (x,y), Größe z pro Pixel
function svcIcon(g,k,x,y,z=1){
  const P=(c,a,b,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x+a*z,y+b*z,w*z,h*z)};
  if(k==='h'){P('#7a4a08',1,0,5,7);P('#7a4a08',0,1,7,5);P('#ffd34a',1,1,5,5);P('#fff0a0',2,1,2,1);P('#b07a10',3,2,1,3)}
  else if(k==='s'){P('#2a2a34',0,1,7,3);P('#2a2a34',2,3,3,2);P('#2a2a34',1,5,5,2);P('#b8c8da',1,2,5,1);P('#8a98aa',0,1,2,1);P('#b8c8da',2,1,5,1);P('#8a98aa',3,3,1,2);P('#8a98aa',2,5,3,1)}
  else if(k==='a'){P('#2a2a34',2,0,3,2);P('#1a3a2a',1,2,5,5);P('#1a3a2a',0,3,7,3);P('#e8e8f0',3,0,1,2);P('#5fd08a',1,3,5,3);P('#5fd08a',2,2,3,5);P('#c8ffd8',2,3,1,1)}
  else if(k==='g'){P('#4a2a10',0,1,5,6);P('#4a2a10',5,2,2,4);P('#c88a3a',1,3,3,3);P('#ffffff',0,0,5,2);P('#ffe8b0',1,1,3,1);P('#c88a3a',5,3,1,2)}
  else if(k==='t'){P('#5b3a22',0,0,7,6);P('#3a2414',3,6,1,1);P('#f0e0b0',1,1,5,4);P('#8a6a4a',2,2,3,1);P('#8a6a4a',2,3,2,1)}
  else if(k==='z'){P('#1a1020',0,0,7,5);P('#1a1020',1,5,5,1);P('#1a1020',2,6,3,1);P('#d8604a',1,1,2,2);P('#74a856',4,1,2,2);P('#5e86cc',1,4,2,1);P('#8a84a4',4,4,2,1);P('#5e86cc',2,5);P('#8a84a4',4,5);P('#f0d080',3,1,1,5);P('#f0d080',1,3,5,1)}
  else if(k==='r'){P('#e8e8f0',0,0,2,2);P('#e8e8f0',5,0,2,2);P('#e8e8f0',1,1,2,2);P('#e8e8f0',4,1,2,2);P('#e8e8f0',2,2,3,3);P('#ff6a6a',1,4,2,2);P('#ff6a6a',4,4,2,2);P('#8a5a2a',0,5,2,2);P('#8a5a2a',5,5,2,2)}
}
// Schild über einem wichtigen Ort auf der Laufkarte
function svcBubble(g,k,cx,top){
  const x=Math.round(cx-6),y=Math.round(top-13+Math.sin(now/420+cx)*1);
  g.fillStyle='#1a1020';g.fillRect(x,y,13,12);g.fillRect(x+5,y+12,3,1);
  g.fillStyle='#f8f0dc';g.fillRect(x+1,y+1,11,10);g.fillRect(x+6,y+11,1,1);
  g.fillStyle=SVC[k][1];g.fillRect(x+1,y+10,11,1);
  svcIcon(g,k,x+3,y+2);
}
function svcList(mk){const out=[];for(const e of entsOf(mk)){const k=svcOf(e);if(k)out.push({...e,k})}return out}
// Übersicht: wo welcher wichtige Ort liegt (nur besuchte Gebiete)
async function svcOverview(){
  const ks=[...new Set([S.map,...(S.vis||[])])].filter(k=>MAPS[k]&&k!=='turm');
  const by={};for(const mk of ks)for(const e of svcList(mk))(by[e.k]=by[e.k]||[]).includes(MAPS[mk].name)||(by[e.k]=by[e.k]||[]).push(MAPS[mk].name);
  const rows=Object.keys(SVC).map(k=>`<p style="margin:.25em 0;display:flex;align-items:center;gap:.5em"><canvas class="svci" data-k="${k}" width="9" height="9" style="width:1.3em;height:1.3em;image-rendering:pixelated"></canvas><b>${esc(tr(SVC[k][0]))}</b><span style="opacity:.85">${by[k]?by[k].map(n=>esc(tr(n))).join(', '):esc(tr('noch nicht gefunden'))}</span></p>`).join('');
  const pr=info(`<h3>${esc(tr('Wichtige Orte'))}</h3>${rows}`);
  for(const c of UI.querySelectorAll('canvas.svci')){const x=c.getContext('2d');svcIcon(x,c.dataset.k,1,1)}
  await pr;
}
// Weltkarte: Lage der Orte (gezeichnet wird sie in verfolgen.js)
const WM={kloster:[62,40],pass:[38,92],stadt:[66,142],dom:[100,96],archiv:[58,190],garten:[150,46],moor:[168,186],burg:[138,142],kerker:[112,190],
 wald:[212,64],feld:[212,138],klamm:[252,212],hoehle:[302,248],wacht:[278,178],bucht:[336,140],dorf:[276,126],mine:[166,96],grab:[280,82],kessel:[200,226]};
const WMN={kerker:'Kerker',wacht:'Wachturm',garten:'Kräutergarten',archiv:'Archiv',dom:'Kathedrale',kloster:'Kloster',kessel:'Kessel',mine:'Mine',grab:'Hügelgräber',hoehle:'Höhle'};
function wmLinks(){const L=[];for(const a in WM)for(const e of (MAPS[a]&&MAPS[a].exits)||[]){const b=e.to;if(WM[b]&&a<b&&!L.some(([x,y])=>x===a&&y===b))L.push([a,b])}
  for(const a in WM)for(const e of (MAPS[a]&&MAPS[a].exits)||[]){const b=e.to;if(WM[b]&&b<a&&!L.some(([x,y])=>x===b&&y===a))L.push([b,a])}return L}
async function mapView(mk){
  const m=MAPS[mk],W=m.rows[0].length,H=m.rows.length,Z=16,f=(S.fog||{})[fogKey(mk)]||(S.fogOld||mk!==S.map?'1':'0').repeat(W*H);
  const seen=(x,y)=>f[y*W+x]==='1',pct=Math.round(f.split('').filter(c=>c==='1').length/(W*H)*100);
  const [co,ct]=chestCnt(mk);
  const ziele=mk===S.map&&!S.rb&&!S.tt?zielTgts().map(goalPoint):[];
  const dot=(c)=>`<i style="display:inline-block;width:.7em;height:.7em;border-radius:2px;background:${c};margin:0 .25em 0 .7em;vertical-align:-.05em"></i>`;
  const pr=info(`<h3>${esc(m.name)} · Truhen ${co}/${ct} · Erkundet ${pct} %</h3><p class="hint" style="margin:0;font-size:.8em">${mk===S.map?dot('#ff4a6a')+'Du':''}${ziele.map((z,i)=>dot(WK_FAHNE[z.art][0])+(!z.neben?'Ziel':i<ziele.length-1?'':ziele.filter(q=>q.neben).length>1?'Nebenziele':'Nebenziel')).join('')}${dot('#d08a3a')}Truhe${dot('#ff8a3a')}Feuer${dot('#c080ff')}Begleiterquest${dot('#ffffff')}Ausgang${[...new Set(svcList(mk).map(e=>e.k))].map(k=>dot(SVC[k][1])+SVC[k][0]).join('')}</p>`+
    `<canvas class="mmap" width="${W*Z}" height="${H*Z}" style="display:block;width:100%;height:15.5em;object-fit:contain;image-rendering:pixelated;margin:.3em 0 0"></canvas>`);
  const c=UI.querySelector('canvas.mmap');
  if(c){const g=c.getContext('2d');g.imageSmoothingEnabled=true;
    landKlein(g,mk,Z);
    kartenZeichen(g,mk,W,H,Z,seen,ziele)}
  await pr;
}
// Sternenturm: 10 Etagen am Bergpass
const TL={
 A:["KKKKKKKKKKKKKKKKKKKK","KKKKKKKKKSKKKKKKKKKK","KkkkkkkkkkkkkkkkkkKK","KkKkkkkkkkkkkkkkKkKK","KkkkkkkkkkkkkkkkkkKK","KkkkkKkkkkkkkKkkkkKK","KkkkkkkkkkkkkkkkkkKK","KkKkkkkkkkkkkkkkKkKK","KkkkkkkkkkkkkkkkkkKK","KkkkkKkkkkkkkKkkkkKK","KkkkkkkkkkkkkkkkkkKK","KkKkkkkkkkkkkkkkKkKK","KkkkkkkkkkkkkkkkkkKK","KKKKKKKKKSKKKKKKKKKK","KKKKKKKKKKKKKKKKKKKK"],
 B:["KKKKKKKKKKKKKKKKKKKK","KKKKKKKKKSKKKKKKKKKK","KkkkkkkkkkkkkkkkkkKK","KkkkkkkkkkkkkkkkkkKK","KkkkkkkkkkkkkkkkkkKK","KKKKKKKkkkkkKKKKKKKK","KkkkkkkkkkkkkkkkkkKK","KkkkkkkkkkkkkkkkkkKK","KkkkkkkkkkkkkkkkkkKK","KkkkKKKKKKKKKKKkkkKK","KkkkkkkkkkkkkkkkkkKK","KkkkkkkkkkkkkkkkkkKK","KkkkkkkkkkkkkkkkkkKK","KKKKKKKKKSKKKKKKKKKK","KKKKKKKKKKKKKKKKKKKK"],
 C:["KKKKKKKKKKKKKKKKKKKK","KKKKKKKKKSKKKKKKKKKK","KkkkkkkkkkkkkkkkkkKK","KkKkkkkkkkkkkkkkKkKK","KkkkkkkkkkkkkkkkkkKK","KkkkkkkkkkkkkkkkkkKK","KkkkkkkKKKKKkkkkkkKK","KkkkkkkKKKKKkkkkkkKK","KkkkkkkKKKKKkkkkkkKK","KkkkkkkkkkkkkkkkkkKK","KkkkkkkkkkkkkkkkkkKK","KkKkkkkkkkkkkkkkKkKK","KkkkkkkkkkkkkkkkkkKK","KKKKKKKKKSKKKKKKKKKK","KKKKKKKKKKKKKKKKKKKK"]};
const TF=[null,
 {lay:'A',foe:['schleim','spinne','spinne'],ch:['trank',5]},
 {lay:'B',foe:['harpyie','harpyie','flatter'],gear:'lebensamulett'},
 {lay:'C',puz:'nswo',hint:'Erst der Norden, dann der Süden. Dann der Westen, zuletzt der Osten.',ch:['aether',3]},
 {lay:'A',foe:['golem','skelett','skelett'],gear:'wachamulett'},
 {lay:'C',boss:'sternkoloss',gear:'lehrbrosche'},
 {lay:'B',puz:'oswn',hint:'Folge der Sonne: Sie erwacht im Osten, steht im Süden am höchsten und sinkt im Westen. Die Nacht gehört dem Norden.',ch:['feder',3]},
 {lay:'A',foe:['wyrm','schrat','harpyie'],gear:'weisheitsring'},
 {lay:'B',foe:['skelett','skelett','skelett','flatter'],gear:'quellstein'},
 {lay:'C',puz:'nsow',hint:'Die Wächter zählen: einer im Norden, zwei im Süden, drei im Osten, vier im Westen. Beginne beim Kleinsten.',ch:['feder',5]},
 {lay:'A',boss:'sturmkoenigin',gear:'sternenherz'}];
const TPOS={n:[9,3],s:[9,11],w:[3,7],o:[15,7]};
const tfl=()=>Math.max(1,Math.min(10,(S&&S.tf)||1));
MAPS.turm={get name(){return 'Sternenturm · Etage '+tfl()},bg:'kerker',get rows(){return TL[TF[tfl()].lay]},
 get exits(){const e=[{x:9,y:13,to:'pass',tx:4,ty:14}];if(tfl()<10)e.push({x:9,y:1,to:'turm',tx:9,ty:12,deny:turmUp});return e},
 get enc(){const f=tfl();return f<=3?[['schleim','spinne'],['harpyie','flatter'],['spinne','spinne']]:f<=6?[['skelett','skelett'],['golem'],['schrat','spinne'],['kroete','harpyie']]:[['wyrm'],['schlick','skelett'],['krabbe','skelett'],['wyrm','harpyie']]}};
async function turmUp(){
  const n=tfl();
  if(!S.flags['tw'+n]){await Nar(TF[n].puz?'Ein Lichtsiegel versperrt die Treppe. Die Kristalle dieser Etage müssen leuchten.':'Ein Lichtsiegel versperrt die Treppe. Besiege den Wächter dieser Etage.');await stepBack();return true}
  S.tf=n+1;S.tmax=Math.max(S.tmax||1,S.tf);return false;
}
function turmEnts(){
  const n=tfl(),t=TF[n],f=S.flags,a=[];
  const cid='tc'+n;
  if(!f[cid])a.push({id:cid,x:17,y:2,chest:1,talk:()=>t.gear?chestGear(cid,t.gear):chest(cid,t.ch[0],t.ch[1])});
  if(t.foe&&!f['tw'+n])a.push({id:'tf'+n,x:9,y:4,look:EN[t.foe[0]].look,foe:t.foe,flag:'tw'+n});
  if(t.boss&&!f['tw'+n])a.push({id:'tb'+n,x:9,y:4,look:EN[t.boss].look,talk:()=>turmBoss(n)});
  if(t.puz){const sq=f['tq'+n]||'';
    for(const k of 'nswo'){const[x,y]=TPOS[k];a.push({id:'tk'+k,x,y,rune:1,lit:!!f['tw'+n]||sq.includes(k),talk:()=>turmRune(n,k)})}
    a.push({id:'tsign',x:7,y:2,sign:1,stone:1,talk:()=>Nar(isEN()?'An inscription: "'+tr(t.hint)+'"':'Eine Inschrift: „'+t.hint+'“')})}
  return a;
}
async function turmRune(n,k){
  const f=S.flags,ord=TF[n].puz;if(f['tw'+n]){await Nar('Der Kristall leuchtet hell.');return}
  const sq=f['tq'+n]||'';if(sq.includes(k)){await Nar('Dieser Kristall leuchtet bereits.');return}
  const nx=sq+k;sfx('blip');
  if(ord.startsWith(nx)){f['tq'+n]=nx;if(nx===ord){f['tw'+n]=1;sfx('lvl');await Nar('Alle vier Kristalle strahlen. Das Lichtsiegel über der Treppe erlischt.');save()}else await Nar('Der Kristall glimmt auf.')}
  else{f['tq'+n]='';sfx('no');await Nar('Ein scharfes Klirren. Alle Kristalle verlöschen wieder.')}
}
async function turmBoss(n){
  const id=TF[n].boss;
  if(n===5)await Nar('Ein Koloss aus dunklem Stein, gespickt mit funkelnden Splittern. Sternenlicht pulsiert in seinen Fugen.');
  else{await Nar('Die Turmspitze. Über euch nur noch der Nachthimmel. Auf einem Horst aus Blitzen thront eine Königin mit Flügeln aus Sturm.');if(has('morla'))await say('Morla','Die Sturmkönigin. Meine Mutter hat mir Geschichten über sie erzählt. Keine davon ging gut aus.')}
  if(await ask(`${EN[id].n} herausfordern?`,['Kämpfen','Noch nicht'])!==0)return;
  if(await battle([id],{boss:1,music:n===10?'final':undefined,intro:`${EN[id].n} erhebt sich!`})!=='win')return;
  S.flags['tw'+n]=1;
  if(n===10){S.flags.turmTop=1;await Nar('Der Sturm legt sich. Zum ersten Mal seit Jahrhunderten ist die Turmspitze still.');await Nar('Von hier oben sieht man das ganze Land. Die Burg, die Klamm, das Moor. Und unendlich viele Sterne.')}
  else await Nar('Der Koloss zerfällt zu glitzerndem Staub. Die Treppe nach oben ist frei.');
  save();
}
async function turmEnter(){
  await Nar('Ein schmaler Turm aus dunklem Stein ragt aus dem Fels. Über dem Tor leuchtet ein Kristall: „Zehn Stufen bis zu den Sternen.“');
  const mx=Math.min(10,S.tmax||1);let n=1;
  if(mx>1){const r=await menu(Array.from({length:mx},(_,i)=>({l:'Etage '+(i+1),r:S.flags['tw'+(i+1)]?'◆':''})).concat([{l:'Nicht hinein'}]),{cls:'center',title:'Kristallkreis: Wohin?',start:mx-1});if(r<0||r===mx)return;n=r+1}
  else if(await ask('Den Sternenturm betreten?',['Hinein','Später'])!==0)return;
  S.tf=n;S.tmax=Math.max(S.tmax||1,n);await go('turm',9,12);
}
// Arena in Aurenhall
const ARENA=[
 {n:'Bronze',lv:10,esc:1,waves:[['schleim','spinne','spinne'],['harpyie','harpyie'],['golem','skelett']],gold:300,gear:'glueckstaler',mat:{gel:2,seide:2}},
 {n:'Silber',lv:20,esc:1.5,waves:[['schrat','spinne','spinne'],['krabbe','krabbe','harpyie'],['wyrm','skelett','skelett'],['steinwaechter']],gold:700,gear:'dornenring',mat:{holz:2,panzer:2,splitter:2}},
 {n:'Gold',lv:30,esc:2.1,waves:[['wyrm','wyrm','golem'],['schlick','schrat','kroete'],['skelett','skelett','harpyie','harpyie'],['wyrm','krabbe','golem'],['arenawyrm']],gold:1500,gear:'championsguertel',gear2:'himmelsspalter',mat:{schuppe:3,splitter:3}}];
async function arenaMenu(){
  S.arena=S.arena||{};
  if(!S.flags.arenaMet){S.flags.arenaMet=1;
    await say('Arenameister','Willkommen in der Arena von Aurenhall! Hier kämpfen Mutige gegen eingefangene Bestien. Keine Menschen, keine Schatten. Nur Ungeheuer.');
    await say('Arenameister','Drei Ränge: Bronze, Silber, Gold. Wer alle Wellen übersteht, bekommt Gold, Ruhm und etwas Glänzendes.')}
  while(true){
    const r=await menu(ARENA.map((a,i)=>({l:a.n+'-Rang',r:S.arena[i]?'◆ bezwungen':'ab Stufe '+a.lv})).concat([{l:'Gehen'}]),{cls:'center shopm',title:'Arena von Aurenhall'});
    if(r<0||r===ARENA.length)return;
    const A=ARENA[r],N=A.waves.length;
    if(avgLv()<A.lv&&await ask(`Der ${A.n}-Rang ist erst ab Stufe ${A.lv} zu empfehlen. Trotzdem antreten?`,['Trotzdem','Lieber nicht'],'Arenameister')!==0)continue;
    if(await ask(`${A.n}-Rang: ${N} Wellen hintereinander, ohne Rast. Gegenstände sind erlaubt. Bereit?`,['Antreten','Noch nicht'],'Arenameister')!==0)continue;
    let res='win';
    for(let i=0;i<N&&res==='win';i++){
      const w=A.waves[i];ESC=A.esc;ARENA_LV=A.lv;
      try{res=await battle(w,{safe:1,boss:w.length===1&&!!EN[w[0]].boss,intro:`${A.n}-Rang · Welle ${i+1} von ${N}!`})}finally{ESC=null;ARENA_LV=null}
    }
    healAll();
    if(res!=='win'){await say('Arenameister',res==='flee'?'Aufgegeben? Komm wieder, wenn du bereit bist.':'Die Heiler kümmern sich um euch. Kopf hoch und versucht es noch einmal!');continue}
    sfx('lvl');
    if(!S.arena[r]){S.arena[r]=1;S.gold+=A.gold;S.mat=S.mat||{};for(const[k,v] of Object.entries(A.mat))S.mat[k]=(S.mat[k]||0)+v;
      await say('Arenameister',`Unglaublich! Der ${A.n}-Rang gehört euch! ${A.gold} Gold und Materialien: `+Object.entries(A.mat).map(([k,v])=>`${MAT[k]} ×${v}`).join(', ')+'.');
      await gainGear(A.gear,'Siegerpreis');if(A.gear2)await gainGear(A.gear2,'Siegerpreis')}
    else{const g=Math.round(A.gold*.4),k=pick(Object.keys(A.mat));S.gold+=g;S.mat=S.mat||{};S.mat[k]=(S.mat[k]||0)+2;await say('Arenameister',`Wieder gewonnen! ${g} Gold und ${MAT[k]} ×2.`)}
    save();
  }
}
// Erfolge
const ACH=[
 {id:'sieg',n:'Erster Sieg',d:'Gewinne deinen ersten Kampf.',t:()=>Object.keys(S.kills||{}).length>0},
 {id:'jost',n:'Wegezoll',d:'Besiege den Schwarzen Jost am Grenzweg.',t:()=>S.flags.jost},
 {id:'risse',n:'Gesprungenes Siegel',d:'Finde alle Risse im Sonnensiegel.',t:()=>rissRaw()>=RISS_N},
 {id:'licht',n:'Das Licht',d:'Erreiche das Ende „Das Licht“.',t:M=>(M.ends||[]).includes('licht')},
 {id:'wahrheit',n:'Die Wahrheit',d:'Erreiche das Ende „Die Wahrheit“.',t:M=>(M.ends||[]).includes('wahrheit')},
 {id:'urteil',n:'Das Urteil',d:'Erreiche das Ende „Das Urteil“.',t:M=>(M.ends||[]).includes('urteil')},
 {id:'wandel',n:'Der Wandel',d:'Erreiche das Ende „Der Wandel“.',t:M=>(M.ends||[]).includes('wandel')},
 {id:'schwer',n:'Eiserner Wille',d:'Beende das Spiel auf „Schwer“.',t:()=>S.flags.hardEnd},
 {id:'alptraum',n:'Hellwach',d:'Beende das Spiel auf „Alptraum“.',t:()=>S.flags.alpEnd},
 {id:'ng',n:'Noch einmal',d:'Beginne ein Neues Spiel+.',t:()=>(S.ng||0)>=1},
 {id:'bes',n:'Gelehrte Feder',d:'Trage 30 Gegnerarten ins Monsterbuch ein.',t:()=>Object.values(S.bes||{}).filter(b=>b.s).length>=30},
 {id:'schmied',n:'Meisterstück',d:'Schmiede ein Ausrüstungsteil auf +3.',t:()=>Object.values(S.up||{}).some(v=>v>=3)},
 {id:'bond',n:'Am Lagerfeuer',d:'Gewinne das volle Vertrauen von fünf Begleitern.',t:()=>Object.values(S.bond||{}).filter(v=>v>=3).length>=5},
 {id:'pq',n:'Treue Gefährten',d:'Schließe alle Begleiterquests ab.',t:()=>Object.keys(PQ).every(k=>(S.pq||{})[k]===2)},
 {id:'arena',n:'Champion',d:'Bezwinge den Gold-Rang der Arena.',t:()=>(S.arena||{})[2]},
 {id:'turm',n:'Unter den Sternen',d:'Erreiche die Spitze des Sternenturms.',t:()=>S.flags.turmTop},
 {id:'drache',n:'Drachentöter',d:'Besiege den Urdrachen Vharn.',t:()=>S.flags.drache},
 {id:'nacht',n:'Nachtwanderer',d:'Gewinne 15 Kämpfe in der Nacht.',t:()=>(S.nw||0)>=15},
 {id:'reiter',n:'Reiterbezwinger',d:'Besiege sechs Schattenreiter.',t:()=>((S.kills||{}).schattenreiter||0)>=6||S.flags.rjW===1},
 {id:'truhen',n:'Schatzsucher',d:'Öffne alle Truhen im Land.',t:()=>Object.values(chestList()).flat().every(id=>S.flags[id])},
 {id:'schmuck',n:'Juwelier',d:'Besitze sechs verschiedene Schmuckstücke.',t:()=>{const o=new Set(Object.keys(S.gear||{}).filter(k=>S.gear[k]>0&&EQ[k]&&EQ[k].s==='r'));for(const m of S.party)if(m.eq.r)o.add(m.eq.r);return o.size>=6}},
 {id:'gold',n:'Prall gefüllt',d:'Besitze 5000 Gold.',t:()=>S.gold>=5000},
 {id:'lv',n:'Veteran',d:'Erreiche mit einer Figur Stufe 40.',t:()=>S.party.some(m=>m.lv>=40)}];
function achCheck(){
  if(!S||!S.party)return;const M=meta();M.ach=M.ach||[];const nw=[];
  for(const a of ACH)if(!M.ach.includes(a.id)){let ok=false;try{ok=!!a.t(M)}catch(e){}if(ok){M.ach.push(a.id);nw.push(a)}}
  if(!nw.length)return;saveMeta(M);
  nw.forEach((a,i)=>setTimeout(()=>{toast('◆ Erfolg: '+a.n);sfx('lvl')},400+i*1900));
}
function achHTML(){const M=meta(),got=M.ach||[];
  return `<h3>Erfolge · ${got.length}/${ACH.length}</h3>`+ACH.map(a=>{const ok=got.includes(a.id);return `<p style="margin:.15em 0;${ok?'':'opacity:.45'}">${ok?'<b style="color:var(--gold)">◆</b>':'◇'} <b>${esc(a.n)}</b> – ${esc(a.d)}</p>`}).join('')}
async function mapMenu(){
  markFog();await mapView(S.map);
  const ks=[...new Set([S.map,...(S.vis||[])])].filter(k=>MAPS[k]&&(k!=='turm'||S.map==='turm'));let st=0;
  while(true){
    const r=await menu([{l:'Weltkarte',r:'Taste K'},{l:'Wichtige Orte',r:'Schmiede, Händler …'}].concat(ks.map(k=>{const[a,b]=chestCnt(k);return{l:MAPS[k].name+(MAPS[k].lv?` (Lv ${MAPS[k].lv})`:''),r:b?`Truhen ${a}/${b}`:'–'}})).concat([{l:'Zurück'}]),{cls:'center shopm',title:'Karte · Gebiete',start:st});
    if(r<0||r===ks.length+2)return;st=r;if(r===0)await worldMap();else if(r===1)await svcOverview();else await mapView(ks[r-2]);
  }
}
// Kurzer Hinweis links im Hauptmenü: was als Nächstes zu tun ist (auch bei abgeschalteter Zielhilfe)
// Siegel-Anzeige im Menü: unversehrt, gesprungen oder gebrochen
const SEAL_STATE=()=>!S.seal?2:riss()>0?1:0;
function sealIcon(c,n,st){
  const x=c.getContext('2d'),W2=c.width,cx=W2/2;x.clearRect(0,0,W2,W2);x.imageSmoothingEnabled=false;
  const gold=st===2?'#7a7468':'#e0a92c',lite=st===2?'#a8a294':'#fff0b0',dark=st===2?'#4a463e':'#8a5a10';
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.fillStyle=i%2?gold:lite;x.fillRect(Math.round(cx+Math.cos(a)*13)-1,Math.round(cx+Math.sin(a)*13)-1,3,3)}
  x.fillStyle=dark;x.beginPath();x.arc(cx,cx,10,0,7);x.fill();x.fillStyle=gold;x.beginPath();x.arc(cx,cx,9,0,7);x.fill();
  x.fillStyle=lite;x.beginPath();x.arc(cx-2,cx-2,4,0,7);x.fill();
  const L=[[0,-1],[.9,.4],[-.8,.6],[.3,.95],[-.95,-.3],[.7,-.7]],k=st===2?6:Math.min(6,Math.ceil(n/RISS_N*6));
  x.strokeStyle='#2a1424';x.lineWidth=1;
  for(let i=0;i<k;i++){const[dx,dy]=L[i];x.beginPath();x.moveTo(cx+.5,cx+.5);x.lineTo(cx+dx*5+(i%2?2:-2)*dy,cx+dy*5+(i%2?-2:2)*dx);x.lineTo(cx+dx*10,cx+dy*10);x.stroke()}
  if(st===2){x.clearRect(cx-1,0,2,W2)}
}
function sealBox(){
  if(!S)return null;const st=SEAL_STATE(),n=Math.min(riss(),RISS_N);
  const t=st===2?gT('Gebrochen'):st===1?gT(`Risse ${n}/${RISS_N}`):gT('Unversehrt');
  const rf=Object.keys(RUF).map(k=>`<i title="${esc(gT(RUF[k][1]))}"><img class="sym" src="${symURL(RUF[k][0])}" alt="">${ruf(k)}</i>`).join('');
  const d=el('sealm',`<canvas width="32" height="32"></canvas><span><b>${esc(gT('Sonnensiegel'))}</b>${esc(t)}<em class="ruf">${rf}</em><small class="bund">${esc(bundZeile(S))}</small></span><span class="sgo"><b>${S.gold} ${esc(gT('Gold'))}</b><small>${fmtPT(S.pt)}</small></span>`);
  sealIcon(d.querySelector('canvas'),n,st);return d;
}
function goalBox(){
  let t,n,L=[];try{L=zielTgts();const g=L[0];t=g&&g.t;n=g&&g.neben}catch(e){t=null}
  if(!t)return null;
  t=gT(t).replace(/^(Ziel|Goal):\s*/,'');
  return el('goalm',`<b>${esc(gT(n?'Nebenziel':'Nächstes Ziel'))}</b><span>${esc(t)}</span>`+(L.length>1?`<small>${L.slice(1).map(g=>`<img src="${zielFahne(g.art)}" alt="">`).join('')}${esc(gT(`Dazu ${L.length-1} ${L.length>2?'Nebenziele':'Nebenziel'}`))}</small>`:''));
}
async function mainMenu(){
  let st=0;
  while(true){
    if(S.rb||S.tt){toast(S.nk?'Ohne Kael gibt es hier kein Menü':'In einer Erinnerung gibt es kein Menü');return}
    const L=['Ziele','Karte','Ruf','Status','Aufstellung','Ausrüstung','Gegenstände','Erinnerungen','Tagebuch','Monsterbuch','Erfolge','Reisen','Speichern','Laden','Einstellungen','Schließen'];
    const d=menueRahmen();
    const r=await menu(L.map(l=>({l,ic:miURL(l)})),{host:d,start:st});
    d.remove();if(r>=0)st=r;
    const k=L[r];
    if(r<0||k==='Schließen')return;
    if(k==='Ziele')await zieleMenu();
    if(k==='Karte')await mapMenu();
    if(k==='Ruf')await info(rufHTML());
    if(k==='Status')await info(statusHTML());
    if(k==='Aufstellung')await formMenu();
    if(k==='Ausrüstung')await equipMenu();
    if(k==='Gegenstände')await itemMenu();
    if(k==='Erinnerungen'&&await memoMenu()==='ende')return;
    if(k==='Tagebuch')await tagebuchMenu();
    if(k==='Monsterbuch')await besMenu();
    if(k==='Erfolge'){achCheck();await info(achHTML())}
    if(k==='Reisen'&&await travelMenu())return;
    if(k==='Speichern')await saveMenu();
    if(k==='Laden'&&await loadMenu(true))return;
    if(k==='Einstellungen')await optMenu();
  }
}
// Monsterbuch: gefüllt in js/monsterbuch.js
let besMenu=async()=>{};
async function optMenu(){
  const L={mus:['Aus','25 %','50 %','75 %','100 %'],sfx:['Aus','25 %','50 %','75 %','100 %'],txt:['Langsam','Normal','Schnell','Sofort'],fast:['Normal','Schnell','Turbo'],vib:['Aus','An'],wx:['Aus','An'],kam:['Aus','An'],licht:PC.an?['Einfach','Schön','Sehr schön']:['Einfach','Schön'],amb:['Aus','An'],lang:['Deutsch','English'],voice:['Aus','An'],uw:['Aus','An'],guide:['Aus','An'],kh:['Aus','An'],zu:['Aus','An'],fsm:['Ganze Pixel','Fenster füllen'],tast:['Aus','An'],hand:['Links','Rechts']};
  const keys=['lang','voice','uw','guide','kh','zu','mus','sfx','amb','txt','fast','vib','wx','kam','licht'],names=['Sprache / Language','Stimmen','Gespräche unterwegs','Zielhilfe','Kampfhinweise','Zurufe im Kampf','Musik','Effekte','Schritte und Wetterklang','Textgeschwindigkeit','Kampftempo','Vibration','Wetter','Kamerafahrten','Licht'];
  if(PC.an){keys.push('fsm','tast');names.push('Bildgröße','Tastenhinweise')}else{keys.push('hand');names.push('Steuerkreuz')}
  if(S&&mode!=='title'){keys.push('diff');names.push('Schwierigkeit');L.diff=DIFF}
  const gv=k=>k==='diff'?(S.diff==null?1:S.diff):k==='lang'?Math.max(0,LANGS.indexOf(OPT.lang)):Math.min(OPT[k],L[k].length-1);
  const items=keys.map((k,j)=>({l:names[j],r:'◂ '+L[k][gv(k)]+' ▸'})).concat([{l:'Spielstand exportieren'},{l:'Spielstand importieren'},{l:'Vollbild',dis:!document.fullscreenEnabled},{l:'Steuerung'},{l:'Fertig'}]);
  while(true){
  const r=await menu(items,{cls:'center shopm',title:'Einstellungen',start:keys.length,lr(i,d){if(i>=keys.length)return false;const k=keys[i],n=L[k].length,v=(gv(k)+d+n)%n;if(k==='diff')setDiff(v);else if(k==='lang'){OPT.lang=LANGS[v];OPT.lsel=1;I18N_C.clear();trAll()}else OPT[k]=v;items[i].r='◂ '+L[k][v]+' ▸';saveOpt();if(k==='kh')khSchalter(v);if(k==='hand')handAn();if(k==='sfx')sfx('ok');if(k==='fsm'||k==='licht'||k==='tast'){PC.grenze=9;LI.stufe=2;LI.avg=16;fitFS()};if(k==='voice'&&v)mumBurst('Lyra','hallo ihr da');return true}});
  if(r===keys.length){await exportSave();continue}
  if(r===keys.length+1){await importSave();continue}
  if(r===keys.length+2){toggleFS();continue}
  if(r===keys.length+3){await(PC.an?tastenHilfe():handyHilfe());continue}
  break}
}
function svPanel(html,acts){
  return new Promise(res=>{
    const d=el('panel svp',html);
    const h={on(a){if(a==='cancel'){fin(null)}}};
    function fin(v){stack.splice(stack.indexOf(h),1);d.remove();res(v)}
    d.addEventListener('click',async e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a;if(a==='close')return fin(null);const v=await acts[a](d);if(v!==undefined)fin(v)});
    stack.push(h);
  });
}
async function exportSave(){
  const st=S||loadSave();if(!st)return say('','Es gibt noch keinen Spielstand zum Exportieren.');
  if(S){S.at=Date.now()}
  const code=btoa(unescape(encodeURIComponent(JSON.stringify(st))));
  await svPanel(`<h3>Spielstand exportieren</h3><p>Kopiere den Code oder speichere ihn als Datei. Mit „Spielstand importieren“ holst du ihn auf jedem Gerät zurück.</p><textarea class="svc" readonly>${code}</textarea><div class="svb"><button data-a="copy">Kopieren</button><button data-a="file">Als Datei</button><button data-a="close">Schließen</button></div>`,{
    async copy(d){const ta=d.querySelector('textarea');try{await navigator.clipboard.writeText(code);toast('Code kopiert')}catch(e){ta.select();try{document.execCommand('copy');toast('Code kopiert')}catch(e2){toast('Bitte manuell kopieren')}}},
    async file(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code],{type:'text/plain'}));a.download='sunseal-spielstand.txt';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Datei gespeichert')}
  });
}
function parseSave(txt){try{const st=JSON.parse(decodeURIComponent(escape(atob(txt.trim()))));return st&&st.party&&st.map&&MAPS[st.map]?st:null}catch(e){return null}}
async function importSave(){
  const st=await svPanel(`<h3>Spielstand importieren</h3><p>Füge den exportierten Code ein oder wähle die Datei. Der Spielstand ersetzt den automatischen Speicherplatz.</p><textarea class="svc" placeholder="Code hier einfügen"></textarea><input type="file" accept=".txt,text/plain" class="svf" hidden><div class="svb"><button data-a="pick">Datei wählen</button><button data-a="load">Laden</button><button data-a="close">Abbrechen</button></div>`,{
    async pick(d){const inp=d.querySelector('.svf');inp.onchange=()=>{const f=inp.files[0];if(!f)return;f.text().then(t=>{d.querySelector('textarea').value=t.trim()})};inp.click()},
    async load(d){const st=parseSave(d.querySelector('textarea').value);if(!st){toast('Ungültiger Code');sfx('no');return}return st}
  });
  if(!st)return;
  try{localStorage.setItem(SAVEKEY,JSON.stringify(fixState(st)))}catch(e){return say('','Speichern ist in diesem Browser nicht möglich.')}
  await say('','Spielstand importiert. Das Spiel startet neu.');
  location.reload();
}
async function saveMenu(){
  const{it,r}=await svMenu(false,'Speichern – welcher Platz?');
  if(r<0)return;
  if(it[r].st&&await ask(`Platz ${r+1} überschreiben?`,['Überschreiben','Abbrechen'])!==0)return;
  await say('',saveSlot(r+1)?`In Platz ${r+1} gespeichert.`:'Speichern ist in diesem Browser nicht möglich.');
}
async function loadMenu(inGame){
  const{it,r}=await svMenu(true,'Spielstand laden');
  if(r<0||!it[r].st)return false;
  if(inGame&&await ask('Diesen Spielstand laden? Nicht gespeicherter Fortschritt geht verloren.',['Laden','Abbrechen'])!==0)return false;
  await resume(it[r].st);return true;
}
async function resume(st){
  await fadeTo(1,200);S=fixState(st);mode='walk';placePlayer(S.x,S.y);await fadeTo(0,300);toast(MAPS[S.map].name);
}
let eqPick=0;
async function equipMenu(){
  if(eqPick>=S.party.length)eqPick=0;
  while(true){
    let m=S.party[0];
    if(S.party.length>1){const pk=el('pickpor','<canvas width="64" height="60"></canvas>'),pc=pk.querySelector('canvas');
      const r=await menu(S.party.map(x=>({l:x.n,r:'Stufe '+x.lv})),{cls:'side',title:'Wen ausrüsten?',start:eqPick,move:i=>{eqPick=i;drawPort(pc,lookOf(S.party[i]),'neutral')}});pk.remove();if(r<0)return;m=S.party[r]}
    await equipMember(m);
    if(S.party.length===1)return;
  }
}
function statRows(a,b){const N=STATN();
  return[['atk',N.atk],['def',N.def],['mag',N.mag],['spd',N.spd]].map(([k,n])=>{const d=b[k]-a[k];return`<span>${n}</span><span>${a[k]}${d?` → <b class="${d>0?'up':'dn'}">${b[k]}</b>`:''}</span>`}).join('');
}
function diffTxt(m,trial){
  const a=stats(m),b=stats({...m,eq:{...m.eq,...trial}});
  return[['atk','ANG'],['def','ABW'],['mag','MAG'],['spd','TEM']].map(([k,n])=>{const d=b[k]-a[k];return d?`${n}${d>0?'+':''}${d}`:''}).filter(Boolean).join(' ')||'±0';
}
function drawPrev(c,m){
  const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,c.width,c.height);
  x.fillStyle='#16246e';x.fillRect(0,0,c.width,c.height);x.fillStyle='#22358f';x.fillRect(0,c.height-14,c.width,14);
  const l=lookOf(m);if(l.w&&l.w.t==='sense')l.wa=SE_ZEIGEN;
  fig({...hfFein(l),pose:'idle',eye:'open'},c.width-72-16,c.height-32*3-5,3,{ctx:x,hd:1});
}
async function equipMember(m){
  const slots=['w','a','h','r'];let pos=0;
  while(true){
    const d=el('panel eqp','<div class="eqg"><canvas class="eqpor" width="64" height="60"></canvas><canvas class="eqfig" width="150" height="166"></canvas><div><h3></h3><div class="est"></div></div></div>');
    const cvs=d.querySelector('.eqfig'),pc=d.querySelector('.eqpor'),est=d.querySelector('.est');d.querySelector('h3').textContent=m.n+' · Stufe '+m.lv;
    let pl=null,pex='neutral',leb=null;
    const shut=()=>d.remove();
    const show=trial=>{const tm={...m,zeigH:!!trial.h,eq:{...m.eq,...trial}},a=stats(m),b=stats(tm),dd=['atk','def','mag','spd'].reduce((q,k)=>q+b[k]-a[k],0);
      pl=lookOf(tm);pex=dd>0?'freundlich':dd<0?'ernst':'neutral';if(leb){leb.wer({o:pl});leb.zeige(pex)}else if(!(leb=lebendig(pc,{o:pl},{ex:pex})))drawPort(pc,pl,pex);drawPrev(cvs,tm);est.innerHTML=statRows(a,b)+gnZeile(tm)+vwZeile(tm)};
    show({});
    const r=await menu(slots.map(k=>({l:SLOT[k],r:eqN(m.eq[k],m)})).concat(m.eq.h?[{l:'Kopfschutz anzeigen',r:S.helmAus&&S.helmAus[m.id]?'Aus':'An'}]:[],[{l:'Fertig'}]),{host:d,start:pos});
    if(r<0||r===slots.length+(m.eq.h?1:0)){shut();return}
    pos=r;
    if(r===slots.length){S.helmAus=S.helmAus||{};if(S.helmAus[m.id])delete S.helmAus[m.id];else S.helmAus[m.id]=1;shut();continue}
    const k=slots[r];
    const opts=Object.keys(S.gear).filter(id=>S.gear[id]>0&&EQ[id].s===k&&EQ[id].who.includes(m.id)).map(id=>({l:eqN(id,m)+(S.gear[id]>1?' ×'+S.gear[id]:''),r:diffTxt(m,{[k]:id}),id}));
    if((k==='h'||k==='r')&&m.eq[k])opts.push({l:'Ablegen',r:diffTxt(m,{[k]:null}),id:null});
    opts.forEach(o=>{if(o.id&&(EQ[o.id].fx||EQ[o.id].gfx))o.r=(o.r==='±0'?'':o.r+' ')+'✦';if(o.id&&k!=='r'&&gnVon({...m,eq:{...m.eq,[k]:o.id}}))o.r+=' ◆'});
    if(!opts.length){shut();await say('',k==='r'?'Kein Schmuck im Gepäck.':`Keine passende ${SLOT[k]==='Kopf'?'Kopfbedeckung':SLOT[k]} im Gepäck.`);continue}
    const c=await menu(opts,{host:d,title:SLOT[k],move:i=>show({[k]:opts[i].id})});
    if(c>=0)equip(m,k,opts[c].id);
    shut();if(c>=0)await senseUmbau(m,opts[c].id);
  }
}
function statusHTML(){
  return`<h3>${esc(chapName(S))}</h3><p>Sonnensiegel: ${S.seal?'angelegt':'abgelegt'}${S.seal&&riss()?` · Risse: ${Math.min(riss(),RISS_N)}/${RISS_N}`:''}</p>`+S.party.map(m=>{const s=stats(m);return`<div class="stm">${portImg(lookOf(m))}<h3>${esc(m.n)} · Stufe ${m.lv}</h3>${m.id==='kael'?`<p>${esc(bundZeile(S))}</p>${vpZeile()?`<p>${esc(vpZeile())}</p>`:''}`:''}${vtZeile(m)}${elZeile(m)}<p>${['w','a','h','r'].filter(k=>k!=='r'||m.eq.r).map(k=>esc(eqN(m.eq[k],m))).join(' · ')}</p>${gnZeile(m)}${vwZeile(m)}</div><div class="row"><span>LP ${m.hp}/${s.mhp}</span><span>MP ${m.mp}/${s.mmp}</span><span>Angriff ${s.atk}</span><span>Abwehr ${s.def}</span><span>Magie ${s.mag}</span><span>Tempo ${s.spd}</span><span>Nächste Stufe: ${nextXp(m.lv)-m.xp} EP</span></div>`}).join('');
}
async function itemMenu(){
  while(true){
    const ks=Object.keys(IT).filter(k=>S.items[k]>0);
    const r=await menu(ks.map(k=>({l:IT[k].n,r:'×'+S.items[k]})).concat([{l:'Materialien',r:'›'}]),{cls:'side',title:'Gegenstände'});
    if(r<0)return;if(r===ks.length){await info(matHTML());continue}const k=ks[r];
    const t=await menu(S.party.map(m=>{const s=stats(m);return{l:m.n,r:`LP ${m.hp}/${s.mhp} MP ${m.mp}`}}),{cls:'center',title:IT[k].d});
    if(t<0)continue;const m=S.party[t],s=stats(m);
    if((k==='trank'||k==='lebkuchen')&&m.hp<s.mhp){m.hp=Math.min(s.mhp,m.hp+(k==='trank'?60:120));S.items[k]--;sfx('heal')}
    else if(k==='aether'&&m.mp<s.mmp){m.mp=Math.min(s.mmp,m.mp+25);S.items[k]--;sfx('heal')}
    else{sfx('no');toast('Keine Wirkung')}
  }
}
async function memoMenu(){
  const heft=ksHeftDa();// Mettes Heft: js/schueler.js
  if(!S.memo.length&&!heft)return say('','Noch keine Erinnerungsstücke.');
  let st=0;
  while(true){
    const r=await menu(S.memo.map(k=>({l:MEMO[k].n,r:S.seal&&(S.riss||[]).includes(k)?'✦':''})).concat(heft?[{l:'Mettes Heft',r:'✎'}]:[]),{cls:'side',title:S.seal?`Erinnerungen · Risse ${Math.min(riss(),RISS_N)}/${RISS_N}`:'Erinnerungen',start:st});
    if(r<0)return;st=r;if(r===S.memo.length){await ksHeft();continue}const m=MEMO[S.memo[r]];
    const key=S.memo[r];
    await info(`<h3>${esc(m.n)}</h3><p>${esc(S.seal?m.a:m.b)}</p>`);
    if(S.seal&&!(S.riss||[]).includes(key)){
      const look=await ask('Kael hält es in der Hand. Etwas daran lässt {ihn|sie} nicht los.',['Genauer hinsehen','Weglegen']);
      if(look===0){GL=now+400;await info(`<h3>${esc(m.n)}</h3><p class="hint">Für einen Herzschlag verschwimmt das Licht des Siegels:</p><p><i>${esc(m.b)}</i></p>`);await addRiss(key)}
    }
  }
}
async function pickHero(){
  const d=el('card herok','<h2>Wer bist du?</h2><canvas class="herop" width="96" height="96"></canvas><p class="ht"></p>');
  const c=d.querySelector('canvas'),p=d.querySelector('.ht');
  const opts=[{n:'Kael',t:'Ritter des Sonnenordens',lk:'kael'},{n:'Kaela',t:'Ritterin des Sonnenordens',lk:'kaela'}];
  const show=i=>{if(i<0||i>1)return;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,96,96);
    fig({...LK[opts[i].lk],w:i?SENSE.ordensschwert.v:EQ.ordensschwert.v,a:EQ.kettenhemd.v,seal:1,pose:'idle',eye:'open'},12,0,3,{ctx:x,hd:1});p.textContent=opts[i].t};
  show(0);
  const r=await menu(opts.map(o=>({l:o.n})),{host:d,cancel:true,move:show});
  d.remove();return r;
}
const DIFF=['Leicht','Normal','Schwer','Alptraum'];
async function pickDiff(){
  const d=el('card','<h2>Schwierigkeit</h2><p>Lässt sich später in den Einstellungen ändern.</p>');
  const r=await menu([{l:'Leicht',r:'für die Geschichte'},{l:'Normal',r:'wie gedacht'},{l:'Schwer',r:'stärkere Gegner'},{l:'Alptraum',r:'gnadenlos'}],{host:d,start:1});
  d.remove();return r;
}
async function title_(){
  mode='title';B=null;BGM=null;
  if(!OPT.lsel){const c=el('card','<h2>Sunseal</h2><p class="nt">Sprache wählen · Choose your language</p>');
    const r=await menu([{l:'Deutsch'},{l:'English'}],{host:c,cancel:false,start:isEN()?1:0,move(i){const l=LANGS[i];if(l!==OPT.lang){OPT.lang=l;I18N_C.clear();trAll()}}});
    c.remove();OPT.lang=LANGS[r];OPT.lsel=1;I18N_C.clear();trAll();saveOpt()}
  const sv=loadSave();let fem=0,dif=1;
  const M=meta(),ng=M.carry;
  const d=el('card ttl','<h2>Sunseal</h2><p>Ein Feldzug. Ein Siegel, das die Wahrheit zeigt.</p>'+((M.ends||[]).length?endsHTML(M):'')+(VNR?`<button type="button" class="vnr">Version ${VNR} · Was ist neu?</button>`:''));
  while(true){
    const its=[{l:'Neues Spiel'},{l:'Fortsetzen',dis:!sv},{l:'Spielstand laden',dis:!sv},{l:'Einstellungen'}];if(ng)its.push({l:'Neues Spiel+',r:'Durchgang '+(ng.ng+1)});its.push({l:'Erfolge',r:((M.ach||[]).length)+'/'+ACH.length});
    const r=await menu(its,{host:d,cancel:false});
    if(its[r]&&its[r].l==='Erfolge'){d.style.visibility='hidden';await info(achHTML());d.style.visibility='';continue}
    if(r===4){d.style.visibility='hidden';fem=await pickHero();d.style.visibility='';if(fem<0)continue;d.remove();await startNG(ng,fem===1);return}
    if(r===3){d.style.visibility='hidden';await optMenu();d.style.visibility='';continue}
    if(r===1&&sv){d.remove();await resume(sv);return}
    if(r===2){d.style.visibility='hidden';const ok=await loadMenu(false);d.style.visibility='';if(ok){d.remove();return}continue}
    d.style.visibility='hidden';fem=await pickHero();if(fem<0){d.style.visibility='';continue}dif=await pickDiff();d.style.visibility='';if(dif<0)continue;
    break;
  }
  d.remove();
  S=newState();S.diff=dif;if(fem===1){S.fem=1;S.party[0].n='Kaela'}await fadeTo(1,300);await fadeTo(0,10);await intro();
}

