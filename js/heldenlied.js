// Sunseal · Das Lied über Kael: Spielmann Lienhard singt in der Taverne von Kaels Taten
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach schueler.js, vor risse.js und start.js).
/* Mit Siegel ist es ein Heldenlied (h), ohne Siegel dieselbe Melodie in Moll mit dem, was wirklich war (o).
   Neue Strophe: ein Eintrag in HL_STROPHEN.
     w(f)  wann die Tat geschehen ist (f = S.flags) · g Gewicht: höher kommt bei gleich oft gehörten Strophen zuerst
     h, o  [deutsch, englisch], vier Zeilen mit / getrennt. Versmaß: 8, 6, 8, 6 Silben, unbetont beginnen (da-DAM). Zeile 2 und 4 reimen sich
     b     Bild auf dem Wandteppich (HL_BILD) · rh, ro: [wer, deutsch, englisch] ein Gast ruft nach der Strophe dazwischen
   Fehlt h oder o, gibt es die Strophe nur in der anderen Fassung. Bei jedem Vortrag kommen höchstens HL_MAX Taten dran, ungehörte zuerst.
   hlVortrag() läuft an jedem Ort, auch außerhalb der Taverne.
   S.lied={h:{id: wie oft gehört}, o:{…}} · S.flags: hl 1 Heldenlied gehört, hlW 1 wahres Lied gehört,
     hlWahl 1 „genau so“, 2 „sing die Namen“ (anderer Kehrreim), hlRiss 1 Kael hat sich wegen einer Zeile gewundert */
const HL_MAX=4,HL_RISS=12;

/* ---------- Strophen ---------- */
const HL_AUF={b:'auf',
 h:['Der Morgen kam, das Tor ging auf,/der Hof war voller Leut./Das Siegel brannte hell wie Gold,/das brennt es auch noch heut.','The morning came, the gates swung wide,/the yard was packed that day./The seal shone out as bright as gold/and never fades away.'],
 o:['Man hängte einem Kind ein Licht/an einer Kette um./Es sah nur Schatten, wo wir stehn,/und alle blieben stumm.','They hung a light upon a child,/a chain to hold it tight./It saw us all as shadows then,/and no one set it right.']};
const HL_ENDE={b:'ende',
 h:['So zieht {er|sie} weiter, Tag für Tag,/und macht die Grenze rein./Und wer {ihn|sie} kommen hört, der weiß:/Bald wird es stille sein.','And so {he|she} travels, day by day,/and makes the borders clean./And where {he|she} goes, it’s soon so still,/the stillest place you’ve seen.'],
 o:['Ein Ende hat das Lied noch nicht,/{der Held|die Maid} sitzt hier im Raum./Was {er|sie} jetzt tut, das sing ich dann./Schön singen kann ich’s kaum.','This song has not an ending yet./{He|She}’s sitting over there./Whatever {he|she} does next, I’ll sing./I’ll sing it fair and square.']};
const HL_REFRAIN={
 h:['Drum hebt den Krug und singt es laut,/{der Held|die Maid} kommt übers Land!/Wo Kael geht, da wird es Licht,/die Sonne in der Hand.','So raise your mugs and sing it loud,/our hero walks the land!/Wherever {he|she} may roam, there’s light,/the sun held in {his|her} hand.'],
 o:['Drum senkt den Krug und singt es leis,/{der Held|die Maid} ging durch das Land./Wo Kael ging, da blieb es still,/das Siegel in der Hand.','So set your mugs down, sing it low,/our hero walked the land./And where {he|she} went, the doors stood wide,/the seal held in {his|her} hand.'],
 // Wenn Kael Lienhard bittet, lieber die Namen zu singen
 n:['Drum senkt den Krug und nennt sie laut,/die Namen hier im Land./Wer sie noch weiß, der hält sie fest/wie Kerzen in der Hand.','So set your mugs down, say them loud,/the names of all this land./Whoever knows them, hold them tight/like candles in your hand.']};
const HL_STROPHEN={
 weidenau:{w:f=>f.hirte,g:9,b:'weidenau',
  h:['In Weidenau, da saß die Brut,/der Schattenhirt am Rain./Ein Sonnenstrahl, da war er fort,/und Siedler zogen ein.','In Weidenau the shadows swarmed,/their shepherd at the head./One ray of sun and he was gone,/and settlers came instead.'],
  o:['In Weidenau, da stand ein Hirt/mit Schafen und mit Stab./Er schrieb der Mutter einen Brief./Den gab er nie mehr ab.','In Weidenau a shepherd wrote/his mother, neat and small./They found the letter in his coat./It wasn’t sent at all.'],
  rh:['Gardist Bodo','Es waren DREI Schatten!','It was THREE shadows!'],ro:['Fassbinder Egon','Jorin. Er hieß Jorin.','Jorin. His name was Jorin.']},
 jostfrei:{w:f=>f.jostFrei,g:4,b:'jost',
  h:['Der Schwarze Jost, der Räuberfürst,/der lag im Straßenstaub./Und weil ein Held auch gnädig ist,/verschwand er dann im Laub.','Black Jost, the terror of the road,/lay beaten in the dust./A hero can be merciful./{He|She} let him go on trust.'],
  o:['Der Schwarze Jost nahm, was er fand,/und gab es wieder her./{Er|Sie} ließ ihn gehn. Das war nicht viel./Für viele war es mehr.','Black Jost left bread he’d robbed at night/by many a hungry door./{He|She} let him go. A little thing./To some, it was much more.']},
 jostorden:{w:f=>f.jostOrden,g:4,b:'jost',
  h:['Der Schwarze Jost, der Räuberfürst,/der nahm uns Geld und Hut./{Er|Sie} brachte ihn zum Wachturm hin./Jetzt schläft die Straße gut.','Black Jost, the terror of the road,/stole purses, boots and sheep./Our hero took him to the tower,/and now the road can sleep.'],
  o:['Der Schwarze Jost gab jedem Brot,/der hungrig vor ihm stand./Jetzt liegt am Turm ein frisches Brot/an jedem Tag im Sand.','Black Jost gave bread to hungry folk/who had no bread to eat./Now every day, beside the tower,/there’s bread laid in the street.']},
 boot1:{w:f=>f.boot===1,g:8,b:'boot',
  h:['Ein Schattenboot schlich auf das Meer,/das wär uns fast entwischt./{Er|Sie} zeigte, wo das Segel stand,/da hat man es gefischt.','A shadow boat slipped out to sea/and nearly got away./{He|She} pointed where the sail had gone./We caught it in the bay.'],
  o:['Im letzten Boot, da saßen sie,/drei groß und vier noch klein./{Er|Sie} zeigte, wo das Segel stand./Da holte man sie ein.','The last boat carried seven souls,/and four of them were small./{He|She} pointed where the sail had gone./The Order took them all.']},
 boot2:{w:f=>f.boot===2,g:8,b:'boot',
  h:['Ein Boot lief aus, man fragte: Wo?/{Er|Sie} sagte nichts dazu./So klug und tief schweigt nur ein Held./Das Boot verschwand im Nu.','A boat slipped out. They asked, “Which way?”/{He|She} did not say a word./No hero ever kept so still./The wisest thing we’ve heard.'],
  o:['Das letzte Boot fuhr auf das Meer/mit Kindern, dicht an dicht./Man fragte laut, wohin es fuhr./{Er|Sie} sah es. Und sprach nicht.','The last boat sailed with children in,/packed tight and out of sight./They asked which way. {He|She} saw it go,/said nothing, and did right.']},
 hauke:{w:f=>f.hauke,g:7,b:'hauke',
  h:['Der Fürst der Fluten stieg ans Land,/die Wellen hinterher./Ein Hieb, da fiel er um wie Holz/und platschte in das Meer.','The Prince of Tides rose from the deep,/the waves rolled in his wake./One blow, and down he went, and splash,/he made the whole pier shake.'],
  o:['Der Fürst der Fluten war ein Mann,/der Boote fahren ließ./Er blieb am Steg fürs letzte Boot./Wisst ihr noch, wie er hieß?','The Prince of Tides was just a man/who helped the boats to sea./He stayed behind to guard the last./Now tell me, who was he?'],
  ro:['Alte Trude','Hauke.','Hauke.']},
 gunnar:{w:f=>f.gunnar,g:7,b:'gunnar',
  h:['Ein Riese stand am hohen Pass,/aus Eis vom Kopf zum Schuh./{Er|Sie} schlug ihn klein. Im nächsten Bier/schwimmt noch ein Stück dazu.','A giant stood upon the pass,/all ice from head to toe./{He|She} chipped him down. There’s still some left/for drinks, if you run low.'],
  o:['Ein Führer stand am hohen Pass/und zählte, wer noch fehlt./Bis zwanzig kam er, Haus für Haus./Dann hat er ausgezählt.','A guide stood watch upon the pass/and counted them all through./He got as far as twenty homes,/and then along came you.'],
  ro:['Fassbinder Egon','Gunnar. Zwanzig Familien, und keine hat er verloren.','Gunnar. Twenty families, and he never lost one.']},
 bertold:{w:f=>f.bertold,g:7,b:'bertold',
  h:['Im Irrmoor saß ein böser Geist,/uralt und grün und krumm./Er schwang die Lampe hin und her./Ein Hieb, da fiel sie um.','A wicked thing lived in the bog,/as old as mud and stout./It swung its lantern left and right/until {he|she} put it out.'],
  o:['Im Irrmoor stand ein alter Mann/mit seinem Licht bei Nacht./Er hat an hundert Leute so/durchs tiefe Moor gebracht.','An old man stood out in the bog/and held his lantern high./A hundred people crossed by night/because he stood close by.'],
  ro:['Alte Trude','Bertold. Mich auch. Da war ich elf.','Bertold. Me too. I was eleven.']},
 fam3:{w:f=>f.fam===3,g:8,b:'familie',
  h:['Vier Schatten schlichen durch den Wald,/verkleidet, so ein Graus,/als Vater, Mutter und zwei Kind./{Er|Sie} fand es gleich heraus.','Four shadows crept along the road,/dressed up, of all the cheek,/as mother, father and two kids./{He|She} caught them, so to speak.'],
  o:['Vier Leute gingen still vorbei,/das Kleinste auf dem Arm./Nun stehn vier Betten leer am Meer,/und keins davon ist warm.','Four people passed by quietly,/the smallest fast asleep./Four beds stand empty by the sea/that someone tries to keep.']},
 fam1:{w:f=>f.fam===1||f.fam===2,g:8,b:'familie',
  h:['Vier Schatten liefen auf {ihn|sie} zu,/da rief {er|sie} einmal: Halt!/Sie rannten fort vor lauter Angst/und sind noch heut im Wald.','Four shadows met {him|her} on the road./{He|She} only shouted, “Boo!”/They ran so far, they must have reached/the farthest ocean, too.'],
  o:['Vier Leute standen auf dem Weg,/das Kleinste auf dem Arm./{Er|Sie} trat beiseite. Heute sind/am Meer vier Betten warm.','Four people stopped {him|her} on the road,/the smallest fast asleep./{He|She} stepped aside. There’s now a house/with four warm beds to keep.']},
 hexe:{w:f=>f.hexe,g:7,b:'hexe',
  h:['Die Hexe rührt’ im Nebelwald/ihr Gift im großen Topf./{Er|Sie} goss es aus und setzte ihr/den Kessel auf den Kopf.','The witch brewed poison in the mist/and stirred it in her pot./{He|She} kicked it over, splash, and that/was all the witch had got.'],
  o:['Das Gift der Hexe war ein Tee/für jedes Kind, das kam./Die Becher stehn noch auf dem Brett,/seit man ihr alles nahm.','Her poison was a pot of tea/for children sick with cold./The little cups still line the shelf./Her hands were kind and old.'],
  ro:['Schankmagd Elsbeth','Ilsa. Ich hatte als Kind den blauen Becher.','Ilsa. When I was little, mine was the blue cup.']},
 koloss:{w:f=>f.koloss,g:7,b:'koloss',
  h:['Im Kerker tobte ein Koloss,/aus Ketten war sein Kleid./{Er|Sie} schlug ihm eins, da fiel er um./Es schepperte sehr weit.','A giant raged beneath the keep,/all chains from head to heel./One blow, and down he came, and oh,/you should have heard the steel.'],
  o:['Im Kerker hing ein alter Schmied/an Ketten, selbst gemacht./Er kannte Kael schon als Kind./Es hat nichts ausgemacht.','A blacksmith hung beneath the keep/in chains his hands had made./He’d known our hero as a child./He called, and got the blade.'],
  ro:['Fassbinder Egon','Ansgar. Meine Fassreifen sind alle von ihm.','Ansgar. Every hoop on my barrels is his.']},
 korn1:{w:f=>f.auEnde&&f.auKorn===1,g:10,b:'korn',
  h:['Das Korn war knapp in Aurenhall,/da war {der Held|die Maid} so nett:/{Er|Sie} brachte es dem König heim./Nun geht er satt ins Bett.','When Aurenhall ran short of grain,/{he|she} saved it, every sack./{He|She} took it safely to the King./He’s never sent it back.'],
  o:['Das Korn liegt hoch im Königsschloss,/davor der Wachen vier./Wir stehn ab Mitternacht nach Brot./Und trotzdem singt ihr hier.','The grain is in the royal vaults,/with guards on every stair./We queue for bread from midnight on,/and still there’s none to spare.'],
  rh:['Tuchhändlerin Alheit','Pst! Lutz, du hast nichts gehört.','Shh! Lutz, you didn’t hear that.']},
 korn2:{w:f=>f.auEnde&&f.auKorn===2,g:10,b:'korn',
  h:['Der Speicher war in Aurenhall/mit Ketten zugemacht./{Er|Sie} machte alle Tore auf./Wir aßen bis zur Nacht.','The granary in Aurenhall/was chained from door to door./{He|She} opened it for everyone./We ate, and then some more.'],
  o:['Die Strophe mit dem Korn bleibt stehn,/so, wie ich sie gemacht./{Er|Sie} sperrte uns den Speicher auf./Wir aßen bis zur Nacht.','The verse about the grain can stay./I’ve sung it true before./{He|She} opened it for everyone./We ate, and then some more.'],
  rh:['Wirtin Gundel','Und das ist sogar wahr!','And that one’s even true!']},
 korn3:{w:f=>f.auEnde&&f.auKorn===3,g:10,b:'brand',
  h:['Der Speicher brannte lichterloh,/das hat {der Held|die Maid} gemacht,/damit kein Schatten davon isst./So hell war nie die Nacht.','The granary went up in flames./{He|She} lit it, so they say,/so not one shadow got a bite./The night was bright as day.'],
  o:['Der Speicher brannte lichterloh,/der Wind trug Ruß aufs Dach./Es roch drei Tage lang nach Brot./Der Hunger kam danach.','The granary went up in flames,/and ash fell on the town./For three whole days it smelled of bread,/and then the smell died down.']},
 jonte2:{w:f=>f.tvJunge===2,g:9,b:'jonte',
  h:['Und hier bei uns, am Spülstein dort,/da stand ein Schatten, klein./{Er|Sie} rief die Wache, eins, zwei, drei./Jetzt spülen wir allein.','And in this very tavern, too,/a shadow washed a cup./{He|She} called the guards, and one, two, three,/the guards had locked it up.'],
  o:['Und hier bei uns, am Spülstein dort,/stand Jonte, viel zu klein./Die Kiste steht noch, wo sie stand./Es räumt sie keiner rein.','And in this very tavern, too,/young Jonte washed a cup./The crate he stood on is still there./We never cleared it up.']},
 // Mit Siegel gibt es sie nicht: Die Garde sitzt zwei Tische weiter
 jonte1:{w:f=>f.tvJunge===1||f.tvJunge===3,g:9,b:'jonte',
  o:['Und hier bei uns, am Spülstein dort,/stand Jonte, viel zu klein./{Er|Sie} sah ihn stehn und sagte bloß:/„Hier muss es dunkel sein.“','And in this very tavern, too,/young Jonte washed away./{He|She} looked at him and only said,/“The light is bad today.”'],
  ro:['Jonte','Das bin ich! Der in dem Lied, das bin ich!','That’s me! The one in the song, that’s me!']},
 wyrm:{w:f=>f.minenwyrm,g:3,b:'wyrm',
  h:['Ein Wyrm saß tief im alten Berg/und fraß die Loren leer./{Er|Sie} schlug ihm zweimal auf das Haupt./Nun frisst er keine mehr.','A wyrm lived down inside the mine/and ate the wagons whole./{He|She} hit it twice upon the nose,/and that was that, poor soul.'],
  o:['Der Wyrm im Berg, der war ein Wyrm./Ich habe nachgefragt./Er fraß die Loren wirklich auf/und wird hier nicht beklagt.','The wyrm, I checked, was just a wyrm./It had it coming, too./It really ate the wagons whole./That verse, at least, is true.']},
 truhe:{w:()=>true,g:1,b:'truhe',
  h:['Und jede Truhe, die {er|sie} fand,/hat {er|sie} genau beschaut,/damit kein Schatten sich versteckt/und uns das Gold noch klaut.','And every chest along the way/{he|she} opened with great care,/and took the gold away with {him|her}/in case of shadows there.'],
  o:['Und jede Truhe, die {er|sie} fand,/die machte {er|sie} auch auf./Es war das Gold von irgendwem./Da kam {er|sie} gar nicht drauf.','And every chest along the way/{he|she} opened, left and right./The gold in there was someone’s gold./It slipped {his|her} mind, all right.']},
 siegel:{w:f=>f.endB,g:12,b:'siegel',
  o:['In einer Höhle brannte Licht,/da saßen Kinder drin./{Er|Sie} nahm das Siegel von der Brust/und legte es dort hin.','There were but children in the cave,/one candle for them all./{He|She} took the seal from off {his|her} chest/and let the bright thing fall.']},
 namen:{w:f=>f.k6End,g:11,b:'namen',
  o:['In Weidenau, da stehn sie jetzt,/die Namen, Stein an Stein./Die Gräber hob {er|sie} selber aus/und grub die Namen ein.','In Weidenau the names now stand,/a stone for everyone./{He|She} dug the graves with {his|her} own hands/until the work was done.']}
};
const hlArt=()=>S.seal?'h':'o';
const hlS=()=>S.lied=S.lied||{h:{},o:{}};
const hlTaten=(a=hlArt())=>Object.keys(HL_STROPHEN).filter(k=>HL_STROPHEN[k][a]&&HL_STROPHEN[k].w(S.flags));
const hlDa=()=>!!(S&&S.flags&&S.chap>=2&&S.flags.hirte&&!S.tt&&!S.rb);
const hlNeu=()=>hlDa()&&hlTaten().some(k=>!hlS()[hlArt()][k]);
// Welche Taten kommen heute dran? Ungehörte zuerst, dann die wichtigen; gesungen wird in der Reihenfolge der Geschichte
function hlAuswahl(a=hlArt()){
  const L=hlTaten(a),n=k=>hlS()[a][k]||0;
  const da=L.slice().sort((x,y)=>n(x)-n(y)||HL_STROPHEN[y].g-HL_STROPHEN[x].g).slice(0,HL_MAX);
  return L.filter(k=>da.includes(k))}

/* ---------- Melodie und Begleitung ----------
   Eine Einheit = eine Achtel, sechs Achtel wiegen wie ein Schritt. Jede Zeile dauert zwölf Einheiten und beginnt mit einem Auftakt. */
const HL_LANG={h:.2,o:.27};// Sekunden je Einheit
const HL_NOTEN={
 s:['A3 D4 E4 F#4 G4 A4 F#4 D4','E4 G4 F#4 E4 D4 E4','A3 D4 E4 F#4 G4 B4 A4 F#4','E4 G4 F#4 E4 C#4 D4'],
 r:['A4 B4 A4 G4 B4 A4 F#4 D4','F#4 G4 F#4 E4 G4 A4','A4 D5 C#5 B4 A4 B4 A4 F#4','E4 G4 F#4 E4 C#4 D4']};
const HL_AKKORD={s:['D D D D','G A A A','D D G D','G A D D'],r:['G G D D','G A A A','Bm G G D','G A D D']};
// Dieselbe Melodie in Moll. Nur der letzte Leitton (C#4) bleibt
const hlMoll=n=>({'F#4':'F4','B4':'A#4','C#5':'C5'})[n]||n;
const HL_MOLL={D:'Dm',G:'Gm',A:'A',Bm:'Bb'};
const hlRhythmus=n=>n===8?[1,2,1,2,1,2,1,2]:[1,2,1,2,1,4];
function hlMelodie(teil,zeile,moll){
  const N=HL_NOTEN[teil][zeile].split(' '),D=hlRhythmus(N.length);let t=0;
  return N.map((n,i)=>{const r={t,d:D[i],m:midi(moll?hlMoll(n):n)};t+=D[i];return r})}
// Vokale der Zeile, auf die Noten verteilt. z: davor steht ein Zischlaut
function hlVokale(text,n){
  const L=[...text.toLowerCase().matchAll(/([^aeiouäöüy]*)(ei|ai|au|eu|äu|ie|ee|oo|ou|ea|[aeiouäöüy])/g)].map(m=>({v:({ei:'a',ai:'a',au:'a',eu:'o','äu':'o',ie:'i',ee:'i',oo:'u',ou:'a',ea:'i'})[m[2]]||m[2],z:/[sfzßx]|ch/.test(m[1])}));
  if(!L.length)L.push({v:'a'});
  return Array.from({length:n},(_,i)=>L[L.length===n?i:Math.min(L.length-1,Math.floor(i*L.length/n))])}
// Eine gesungene Zeile: ein durchgehender Ton, durch drei Klangfilter zum Vokal geformt
function hlStimme(out,N,t0,e,o){
  const os=[AC.createOscillator(),AC.createOscillator()],v=AC.createGain(),vib=AC.createOscillator(),vt=AC.createGain(),F=[0,1,2].map(()=>AC.createBiquadFilter()),G=[1,.62,.3];
  os.forEach((x,i)=>{x.type='sawtooth';x.detune.value=(o.det||0)+(i?6:-6);x.connect(v)});v.gain.value=0;
  const g2=AC.createGain();g2.gain.value=0;F.forEach((f,i)=>{const a=AC.createGain();a.gain.value=G[i];f.type='bandpass';f.Q.value=[5,8,9][i];v.connect(f);f.connect(a).connect(g2)});
  v.gain.value=1;g2.connect(out.dry);g2.connect(out.wet);
  vib.frequency.value=5.3+(o.det||0)*.02;vt.gain.value=0;vib.connect(vt);os.forEach(x=>vt.connect(x.detune));
  const ende=t0+(N[N.length-1].t+N[N.length-1].d)*e,k=o.hoch?1.14:1;g2.gain.setValueAtTime(0,t0);
  N.forEach((n,i)=>{const t=t0+n.t*e+(o.spaet||0),d=n.d*e,f=mf(n.m+(o.okt||0)),fm=FORM[n.v]||FORM.a;
    os.forEach(x=>i?x.frequency.setTargetAtTime(f,t,.022):x.frequency.setValueAtTime(f,t0));
    [Math.max(f*1.02,fm[0]*k),fm[1]*k,(fm[1]>1700?2900:2550)*k].forEach((q,j)=>i?F[j].frequency.setTargetAtTime(q,t,.02):F[j].frequency.setValueAtTime(q,t0));
    if(i)g2.gain.setTargetAtTime(o.vol*.3,t-.035,.012);g2.gain.setTargetAtTime(o.vol*(i%2?1:.8),t+.012,.025);
    vt.gain.setTargetAtTime(d>.35?16:3,t+Math.min(.15,d*.4),.12);
    if(n.z&&!o.chor){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),a=AC.createGain(),b=Math.max(AC.currentTime,t-.05);s.buffer=NZ;fl.type='highpass';fl.frequency.value=4200;a.gain.setValueAtTime(o.vol*.09,b);a.gain.exponentialRampToValueAtTime(.0001,b+.08);s.connect(fl).connect(a).connect(out.dry);s.start(b,Math.random()*.5);s.stop(b+.1)}});
  g2.gain.setTargetAtTime(0,ende-.07,.04);
  for(const x of[...os,vib]){x.start(t0);x.stop(ende+.3)}
}
// Legt eine ganze Strophe in die Zukunft; gibt eine Funktion zurück, die sie sofort ausblendet
function hlSpielen(teil,zeilen,a,t0){
  const e=HL_LANG[a],moll=a==='o',dry=AC.createGain(),wet=AC.createGain(),out={dry,wet};dry.connect(MB);wet.gain.value=.6;wet.connect(ECHO);
  for(let z=0;z<4;z++){
    const tz=t0+z*12*e,N=hlMelodie(teil,z,moll),V_=hlVokale(zeilen[z],N.length);N.forEach((n,i)=>Object.assign(n,V_[i]));
    if(OPT.voice)hlStimme(out,N,tz,e,{vol:.5});
    // Die Laute spielt die Melodie mit, ohne Stimme etwas lauter
    for(const n of N)tone({type:'arp',w:'triangle',vol:OPT.voice?.045:.13,fx:1},mf(n.m+(OPT.voice?12:0)),tz+n.t*e,n.d*e*.9,out);
    if(teil==='r'&&OPT.voice)for(const[det,okt,spaet,hoch]of moll?[[-9,-12,.02,0]]:[[-14,-12,.025,0],[11,0,.03,1],[19,-12,.045,0]])hlStimme(out,N,tz,e,{vol:moll?.14:.2,det,okt,spaet,hoch,chor:1});
    if(teil==='r'&&!moll)for(const n of N)tone({type:'lead',w:'sawtooth',vol:.017,cut:2300,fx:1,vib:1},mf(n.m+12),tz+n.t*e,n.d*e*.95,out);
    HL_AKKORD[teil][z].split(' ').forEach((k,i)=>{
      const c=chs((moll?HL_MOLL[k]:k)+':3')[0],t=tz+(1+i*3)*e,z_=[0,1,2].map(j=>48+(c.r+c.tn[j]-4+12)%12+4);
      tone({type:'bass',w:'triangle',vol:.15},mf(36+(c.r+(i%2&&!moll?7:0))%12),t,e*2.4,out);
      for(const[j,u]of moll?[[0,0],[1,.5],[2,1],[1,2]]:[[0,1],[1,1.04],[2,1.08],[0,2],[1,2.04],[2,2.08]])tone({type:'arp',w:'triangle',vol:moll?.05:.038,fx:1},mf(z_[j]),t+u*e,e*(moll?2:.9),out);
      if(!moll){drum('k',t,.4,out);if(teil==='r'){drum('s',t+2*e,.3,out);drum('h',t+e,.5,out)}}});
  }
  return()=>{const c=AC.currentTime;for(const x of[dry,wet])x.gain.setTargetAtTime(0,c,.05);setTimeout(()=>{dry.disconnect();wet.disconnect()},700)}
}

/* ---------- Wandteppich: ein Bild je Strophe, einmal wie im Lied, einmal wie es war ---------- */
const HL_TB=200,HL_TH=112;
function hlFig(x,lk,mx,fuss,s,o={}){
  if(!lk)return;const k=gbKasten(lk);
  if(!s)s=Math.max(1,Math.min(3,Math.floor(Math.min((o.b||104)/k.w,(o.h||84)/k.h)*2)/2));
  fig({...lk,pose:o.pose||'idle',eye:o.eye||'open',fr:0,sw:0},Math.round(mx-(k.x+k.w/2)*s),Math.round(fuss-(k.y+k.h)*s),s,{ctx:x,hd:1,shadow:!!o.sch,flip:!!o.flip,alpha:o.alpha})}
const hlKael=(x,mx,o={})=>{const lk=absLook('kael');hlFig(x,{...lk,seal:o.seal!==false},mx,104,2,o)};
const hlFeind=(id,mx=52)=>(x,h)=>hlFig(x,LK[EN[id].look],mx,104,0,{sch:h&&mbOpfer(id)});
const hlRest=(c,x,y,w,h)=>(q)=>{q.fillStyle=c;q.fillRect(x,y,w,h)};
const HL_BILD={
 auf:{o:'burg',m(x,h){if(h){hlKael(x,100,{pose:'cast'});for(const[k,a]of[['elsbeth',30],['lutz',58],['trude',146],['bodo',174]])hlFig(x,LK[k],a,106,1.5,{flip:a>100})}else hlFig(x,rbLook(),100,102,2)}},
 weidenau:{o:'dorf',m:hlFeind('hirte')},jost:{o:'feld',m:hlFeind('jost')},hauke:{o:'bucht',m:hlFeind('hauke')},gunnar:{o:'pass',m:hlFeind('gunnar')},bertold:{o:'moor',m:hlFeind('bertold')},
 hexe:{o:'garten',m:hlFeind('hexe')},koloss:{o:'kerker',m:hlFeind('koloss')},wyrm:{o:'mine',m:hlFeind('minenwyrm',60)},
 boot:{o:'bucht',m(x,h){
   for(const[k,a]of[['mila',36],['grau',54],['tomek',72]]){const l=k==='grau'?LK[EN.grau.look]:LK[k];hlFig(x,l,a,82,1.5,{sch:h})}
   for(const[c,y,l,r]of[['#2a1810',74,14,96],['#8a5a32',75,16,94],['#a8743a',77,16,94],['#6a4426',82,20,90],['#2a1810',86,24,86]])hlRest(c,l,y,r-l,c==='#2a1810'?2:6)(x);
   hlRest('#5a3a22',86,34,3,44)(x);x.fillStyle=h?'#3a3050':'#f0e8d8';x.beginPath();x.moveTo(90,34);x.lineTo(118,68);x.lineTo(90,70);x.fill();for(let i=0;i<8;i++)hlRest('#bfe0ff',8+i*14,88+i%2*3,8,1)(x)}},
 familie:{o:'feld',m(x,h){for(const[k,a,s]of[['laeufer',28,2],['laeuferin',56,2]])hlFig(x,LK[EN[k].look],a,100,s,{sch:h});for(const[k,a]of[['hanne',80],['kind',98]])hlFig(x,LK[k],a,104,1.5,{sch:h})}},
 korn:{o:'korn',m(x){for(const[a,b]of[[20,100],[42,102],[64,99],[31,86],[53,87]]){hlRest('#2a1810',a-1,b-16,22,17)(x);hlRest('#c8a468',a,b-15,20,15)(x);hlRest('#e4c890',a+1,b-14,6,12)(x);hlRest('#8a6a3a',a+7,b-18,6,4)(x)}}},
 brand:{o:'korn',nacht:1,m(x){for(let i=0;i<150;i++){const a=lsRnd(i,1,901)*HL_TB,b=lsRnd(i,2,901),r=2+lsRnd(i,3,901)*7*b;x.fillStyle=['#7a1c18','#d8481c','#ff8a2a','#ffd060'][Math.min(3,b*4|0)];x.fillRect(a|0,(38+b*70)|0,r|0,(r*1.6)|0)}}},
 jonte:{holz:1,m(x,h){hlRest('#2a1810',30,82,44,24)(x);hlRest('#a8743a',32,84,40,20)(x);for(const y of[90,97])hlRest('#6a4426',32,y,40,2)(x);hlFig(x,LK.jonte,52,84,2,{sch:h});for(let i=0;i<3;i++){hlRest('#1a1020',84+i*9,96-i%2,8,10)(x);hlRest('#c0c6d2',85+i*9,97-i%2,6,8)(x)}},
   ohne:f=>f.tvJunge===2,leer(x){hlRest('#2a1810',30,82,44,24)(x);hlRest('#a8743a',32,84,40,20)(x);for(const y of[90,97])hlRest('#6a4426',32,y,40,2)(x);hlRest('#e8e0d0',42,80,20,5)(x);hlRest('#9ab0d0',42,82,20,1)(x)}},
 truhe:{o:'wald',m(x){hlRest('#1a1020',34,70,46,36)(x);hlRest('#8a5a32',36,86,42,18)(x);hlRest('#6a4020',36,72,42,10)(x);hlRest('#ffd34a',40,80,34,7)(x);for(let i=0;i<9;i++)hlRest(i%2?'#fff0a0':'#e0a92c',40+i*4,78+i%3*2,3,3)(x);hlRest('#e0a92c',54,88,6,6)(x)}},
 siegel:{o:'urhoehle',m(x){for(const[k,a]of[['mila',22],['tomek',46],['hanne',70],['kind',92]])hlFig(x,LK[k],a,102,1.5);hlRest('#f4ecd8',112,94,4,9)(x);hlRest('#ffd060',112,89,4,5)(x);x.fillStyle='rgba(255,210,110,.22)';x.beginPath();x.arc(114,90,30,0,7);x.fill()}},
 namen:{o:'lindenanger',m(x){for(let i=0;i<5;i++){const a=10+i*22,y=98+i%2*5;hlRest('#2a2832',a-1,y-23,17,24)(x);hlRest('#a0a0aa',a,y-22,15,22)(x);hlRest('#c4c4ce',a,y-22,3,22)(x);for(let j=0;j<3;j++)hlRest('#5a5a66',a+4,y-17+j*4,8-j%2*2,1)(x);hlRest(i%2?'#f0e8ff':'#e8c860',a+3,y-2,3,3)(x)}}},
 ende:{o:'feld',m(){}}
};
function hlTafel(b,h,wer){
  const B_=HL_BILD[b],c=document.createElement('canvas');c.width=HL_TB;c.height=HL_TH;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  if(B_.holz){for(let j=0;j<8;j++)for(let i=0;i<5;i++){x.fillStyle=['#5e4028','#6a4a2e','#54381f'][(i*2+j)%3];x.fillRect(i*46-(j%2)*20,j*12,45,11)}x.fillStyle='#8a5e3a';x.fillRect(0,92,HL_TB,20)}
  else{const b=kgBild(B_.o,!h&&!B_.tag||!!B_.nacht),lege=i=>x.drawImage(i,KG_R+70,24,HL_TB,HL_TH,0,0,HL_TB,HL_TH);lege(b.c);if(b.v)lege(b.v);for(const l of b.L){if(l.vx||l.nur&&!l.nur())continue;x.globalAlpha=(l.alpha||1)*(l.pulse?l.pulse[1]:1);lege(l.b[0])}x.globalAlpha=1}
  if(h&&b!=='auf'){// Strahlen hinter dem Helden, wie auf alten Bannern
    x.save();x.globalAlpha=.34;x.fillStyle='#ffe48a';for(let i=0;i<16;i+=2){const w=i*Math.PI/8;x.beginPath();x.moveTo(152,66);x.arc(152,66,74,w,w+Math.PI/8);x.fill()}x.globalAlpha=.6;x.beginPath();x.arc(152,66,25,0,7);x.fill();x.restore()}
  if(!h&&B_.ohne&&B_.ohne(S.flags))B_.leer(x);else B_.m(x,h);
  if(b!=='auf')hlKael(x,b==='ende'?(h?152:100):152,{pose:h?'strike':'idle',eye:h?'open':'blink',seal:h});
  // Gewebe: Kette und Schuss, ein warmer oder ein kalter Ton, Fransen unten
  x.globalAlpha=h?.2:.4;x.fillStyle=h?'#d8902c':'#38406a';x.fillRect(0,0,HL_TB,HL_TH);x.globalAlpha=.13;x.fillStyle='#000';for(let i=0;i<HL_TB;i+=2)x.fillRect(i,0,1,HL_TH);x.globalAlpha=.16;for(let i=0;i<HL_TH;i+=2)x.fillRect(0,i,HL_TB,1);x.globalAlpha=1;
  const r=h?['#6a1420','#e0a92c','#a82838']:['#23263c','#8a90a8','#3a4060'];
  for(let i=0;i<6;i++){x.strokeStyle=i===2||i===4?r[1]:i===3?r[2]:r[0];x.strokeRect(i+.5,i+.5,HL_TB-1-i*2,HL_TH-1-i*2)}
  x.fillStyle=r[1];for(let i=8;i<HL_TB-8;i+=8){x.fillRect(i,3,2,1);x.fillRect(i,HL_TH-4,2,1)}
  return c}

/* ---------- Bühne ---------- */
const HL_PUBLIKUM=['elsbeth','lutz','trude','bodo','egon','alheit'];
// Erhobener Arm mit Holzkrug, von hinten gesehen
function hlKrug(x,a,b,l){for(const[c,i,j,m,n]of[['#1a1020',-1,6,8,20],[l.a.c,0,12,6,13],[l.skin,0,7,6,5],['#1a1020',-3,-7,12,14],['#1a1020',8,-4,6,9],['#a8743a',9,-3,4,7],['#1a1020',9,-1,2,3],['#a8743a',-2,-3,10,9],['#7a4e26',5,-3,3,9],['#d8b060',-2,-1,10,1],['#d8b060',-2,3,10,1],['#fff6e0',-2,-6,10,3],['#fff6e0',0,-8,5,2]]){x.fillStyle=c;x.fillRect(a+i,b+j,m,n)}}
function hlBuehne(z){
  const d=el('hlv',`<canvas width="${W}" height="240"></canvas><div class="hlk">${esc(gT('Das Lied über Kael'))}</div><div class="hlr"></div><div class="hlt ${z.h?'':'ohne'}"></div><i>${esc(gT(weiterText()))}</i>`),c=d.querySelector('canvas'),x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const w=c.width,tx=Math.round(Math.max(94,(w-HL_TB)/2+18)),grund=document.createElement('canvas');grund.width=w;grund.height=240;
  {const q=grund.getContext('2d');for(let j=0;j<16;j++)for(let i=-1;i<w/44;i++){q.fillStyle=['#33221a','#3a281c','#2d1e18'][(i*2+j+3)%3];q.fillRect(i*44+(j%2)*21,j*9,43,8)}q.fillStyle='#4e341f';q.fillRect(0,144,w,96);q.fillStyle='#7a5430';q.fillRect(0,144,w,2);q.fillStyle='#2a1810';q.fillRect(tx-8,3,HL_TB+16,4);q.fillStyle='#c89a4a';q.fillRect(tx-8,4,HL_TB+16,1);
   const l=q.createRadialGradient(46,96,6,46,96,92);l.addColorStop(0,z.h?'rgba(255,206,120,.55)':'rgba(170,180,230,.34)');l.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=l;q.fillRect(0,0,w,160)}
  const dunkel=x.createLinearGradient(70,0,150,0);dunkel.addColorStop(0,'rgba(8,8,20,0)');dunkel.addColorStop(1,z.h?'rgba(20,8,4,.34)':'rgba(8,8,30,.5)');
  let auf=true;
  const male=()=>{if(!auf||!d.isConnected)return;const t=performance.now(),takt=z.e?z.zeit()/(z.e*3):t/900,wipp=z.h&&!z.ruf;
    x.drawImage(grund,0,0);
    if(z.tafel){const k=Math.min(1,(t-z.tAb)/260),b=Math.round((1-k)*(HL_TH+8));if(z.vor&&k<1)x.drawImage(z.vor,tx,7);x.drawImage(z.tafel,0,0,HL_TB,HL_TH-b,tx,7,HL_TB,HL_TH-b);if(z.flimmer){x.globalAlpha=.85;x.drawImage(z.flimmer,tx+(Math.random()*4-2|0),7);x.globalAlpha=1}}
    // Lienhard auf dem Podest
    x.fillStyle='#1a1020';x.fillRect(10,146,72,12);x.fillStyle='#a8743a';x.fillRect(11,147,70,5);
    const hb=wipp?Math.round(Math.abs(Math.sin(takt*Math.PI))*2):0;x.save();x.translate(92,0);x.scale(-1,1);hlFig(x,{...LK.lienhard,w:null},46,148-hb,2,{eye:z.h?t%3100<130?'blink':'open':'blink'});
    x.save();x.translate(47,120-hb);x.rotate(-.42);for(const[c_,a,b,m,n]of[['#1a1020',-13,-7,24,15],['#c8843a',-12,-6,22,13],['#e8b060',-11,-5,9,5],['#1a1020',-4,-2,5,5],['#1a1020',9,-3,24,6],['#7a4a26',9,-2,22,3],['#1a1020',30,-5,5,9],['#f0e0b0',-9,0,40,1]]){x.fillStyle=c_;x.fillRect(a,b,m,n)}x.restore();x.restore();
    if(z.e)for(let i=0;i<3;i++){const k=((takt*.5+i/3)%1+1)%1,a=62+k*26+Math.sin(k*9+i)*3,b=96-k*44;x.globalAlpha=(1-k)*.9;x.fillStyle=z.h?'#ffe07a':'#a8b8e8';x.fillRect(a|0,b|0,4,3);x.fillRect((a|0)+3,(b|0)-7,1,8);if(i%2)x.fillRect((a|0)+4,(b|0)-7,3,2)}x.globalAlpha=1;
    // Gäste von hinten
    HL_PUBLIKUM.forEach((k,i)=>{const a=Math.round(96+i*(w-112)/6),o=wipp&&k!=='trude'?Math.round(Math.sin(takt*Math.PI/2+(i%2)*Math.PI)*(z.teil==='r'?4:2)):0,b=126+(i%2)*5-(wipp&&z.teil==='r'&&k!=='trude'?Math.round(Math.abs(Math.sin(takt*Math.PI))*3):0);
      fig(LK[k],a+o,b,2,{ctx:x,back:1});if(wipp&&z.teil==='r'&&i%2){hlKrug(x,a+o+24,b,LK[k])}});
    x.fillStyle=dunkel;x.fillRect(70,120,w-70,120);
    requestAnimationFrame(male)};male();
  return{d,zu(){auf=false;d.remove()},
    text(L,mitte){const k=d.querySelector('.hlt');k.innerHTML=L.map(l=>`<p>${esc(l)}</p>`).join('');k.classList.toggle('kehr',!!mitte)},
    zeile(n,l,irr){const P_=d.querySelectorAll('.hlt p');P_.forEach((p,i)=>{p.classList.toggle('an',i===n);p.classList.toggle('war',i<n)});if(l!=null&&P_[n]){P_[n].textContent=l;P_[n].classList.toggle('irr',!!irr)}},
    rufe(r){const k=d.querySelector('.hlr');k.innerHTML=r?`<b>${esc(gT(r[0]))}</b> ${esc(gG(isEN()?r[2]:r[1]))}`:'';k.classList.toggle('an',!!r);if(r)mumBurst(r[0],isEN()?r[2]:r[1])}}}

/* ---------- Vortrag ---------- */
const hlZeilen=p=>gG(isEN()?p[1]:p[0]).split('/');
// Singt Anfang, Kehrreim, Taten, Schluss, Kehrreim. A blättert zur nächsten Strophe, B beendet das Lied. Gibt zurück, ob es bis zum Schluss lief.
async function hlVortrag(ids=hlAuswahl()){
  const a=hlArt(),h=a==='h',e=HL_LANG[a],vor=BGM,L=hlS()[a],kehr=!h&&S.flags.hlWahl===2?HL_REFRAIN.n:HL_REFRAIN[a];
  const T_=[['s',HL_AUF],['r'],...ids.map(k=>['s',HL_STROPHEN[k],k]),['s',HL_ENDE],['r']];
  // Bei einem fast zerbrochenen Siegel schimmert in einer Heldenstrophe kurz die wahre letzte Zeile durch
  const irr=h&&riss()>=HL_RISS?ids.filter(k=>HL_STROPHEN[k].o&&hlZeilen(HL_STROPHEN[k].o)[3]!==hlZeilen(HL_STROPHEN[k].h)[3]).pop():null;
  BGM='hlstill';music('hlstill');// Dieses Stück gibt es nicht: Die Musik des Ortes schweigt, solange Lienhard singt
  const z={h,e:0,zeit:()=>0,teil:'s'},B_=hlBuehne(z);let weiter=null,schluss=false,stumm=null;
  const H_={on(k){if(k==='cancel')schluss=true;else if(k!=='ok')return;if(weiter){const w=weiter;weiter=null;w()}}};
  B_.d.addEventListener('click',()=>H_.on('ok'));stack.push(H_);
  // Wartet, bis es Zeit ist oder jemand weiterdrückt; true = weitergedrückt
  const warte=(bis,uhr)=>new Promise(res=>{let zu=false;const fertig=v=>{if(zu)return;zu=true;clearInterval(iv);weiter=null;res(v)},iv=setInterval(()=>{if(uhr()>=bis)fertig(false)},40);weiter=()=>fertig(true)});
  try{
    for(const[teil,p,id]of T_){
      if(schluss)break;
      const zeilen=hlZeilen(teil==='r'?kehr:p[a]);
      if(p){z.vor=z.tafel;z.tafel=hlTafel(p.b,h);z.tAb=performance.now()}
      const ton=!!(audio()&&AC.state==='running'),uhr=ton?()=>AC.currentTime:()=>performance.now()/1000,t0=uhr()+.12;
      Object.assign(z,{e,teil,zeit:()=>uhr()-t0});B_.text(zeilen,teil==='r');
      if(ton)try{stumm=hlSpielen(teil,zeilen,a,t0)}catch(x){console.error(x)}
      let skip=false;
      for(let i=0;i<4&&!skip;i++){
        B_.zeile(i);
        if(i===3&&id&&id===irr){skip=await warte(t0+39*e,uhr);if(!skip){z.flimmer=hlTafel(p.b,false);B_.zeile(3,hlZeilen(p.o)[3],1);skip=await warte(t0+44*e,uhr);z.flimmer=null;B_.zeile(3,zeilen[3])}}
        if(!skip&&i===3&&h&&p&&p.rh)B_.rufe(p.rh);
        if(!skip)skip=await warte(t0+(i+1)*12*e-(i===3?.12:0),uhr)}
      if(id)L[id]=(L[id]||0)+1;
      if(skip&&stumm)stumm();
      if(!skip&&!h&&p&&p.ro){z.ruf=1;z.e=0;B_.zeile(4);B_.rufe(p.ro);const u=()=>performance.now()/1000;await warte(u()+2.6,u);z.ruf=0}
      B_.rufe(null)}
  }finally{z.flimmer=null;if(schluss&&stumm)stumm();const i=stack.indexOf(H_);if(i>=0)stack.splice(i,1);B_.zu();BGM=vor}
  return{ganz:!schluss,irr:!schluss&&!!irr}}

/* ---------- Gespräche rund um das Lied ---------- */
const hlHat=k=>()=>has(k);
szNeu({
 hlErst:[['Spielmann Lienhard','Moment. Ihr seid {der|die} aus meinem Lied!','Wait a minute. You’re the one from my song!'],['K','Es gibt ein Lied über mich?','There’s a song about me?'],
  ['Spielmann Lienhard','Es wächst noch. Jedes Mal, wenn jemand von der Grenze kommt, habe ich eine Strophe mehr.','It’s still growing. Every time someone comes in from the border, I have one more verse.']],
 hlDanach:[['','Alle klatschen. Fast alle. Die alte Trude hat ihren Krug umgedreht.','Everyone claps. Almost everyone. Old Trude has turned her mug upside down.'],
  ['Spielmann Lienhard','Und? Habe ich etwas vergessen?','Well? Did I leave anything out?'],['K','Nein. Genau so war es.','No. That’s exactly how it was.',()=>!S.augen],['K','...Ich kenne ein anderes Lied mit dieser Melodie. Ich weiß nur nicht, woher.','...I know a different song with that tune. I just don’t know where from.',()=>!!S.augen],
  ['Brann','Am besten fand ich die Stellen, an denen ich nicht vorkomme. Das waren alle.','My favorite parts were the ones without me in them. That was all of them.',hlHat('brann')],
  ['Lyra','Er singt sehr laut. Vielleicht, damit niemand nachfragt.','He sings very loudly. Maybe so that nobody asks any questions.',hlHat('lyra')],
  ['Spielmann Lienhard','Den Schluss fand der Orden erst traurig. Ich habe gesagt: Stille, das ist doch Frieden. Da durfte er bleiben.','The Order thought the ending was sad at first. I told them: silence, that’s peace, isn’t it? So they let me keep it.']],
 hlIrr:[['K','Was habt Ihr da eben gesungen? In der letzten Zeile.','What was that you sang just now? In the last line.'],['Spielmann Lienhard','Genau das, was der Orden erlaubt hat. Warum? Was habt Ihr gehört?','Exactly what the Order allows. Why? What did you hear?'],['K','...Nichts. Es ist laut hier drin.','...Nothing. It’s loud in here.']],
 hlWahrErst:[['','Als Kael näher kommt, legt Lienhard die Hand flach auf die Saiten.','As Kael comes closer, Lienhard lays his hand flat on the strings.'],
  ['Spielmann Lienhard','Das Lied über Euch singe ich nicht mehr so wie früher. Die Leute haben mir andere Strophen gebracht. Nachts, einer nach dem anderen.','I don’t sing the song about you the way I used to. People have been bringing me other verses. At night, one after another.'],
  ['K','Damals habe ich mitgeklatscht.','I clapped along, back then.',()=>!!S.flags.hl],['K','Dann sing die.','Then sing those.'],['Spielmann Lienhard','Ihr kommt darin nicht gut weg.','You don’t come out of it well.'],['K','Das weiß ich.','I know.']],
 hlWahrDanach:[['','Niemand klatscht. Elsbeth stellt Kael einen Krug hin. Er ist voll.','Nobody claps. Elsbeth puts a mug down in front of Kael. It’s full.'],
  ['Lyra','Du bist sitzen geblieben. Bis zum Schluss.','You stayed in your seat. Right to the end.',hlHat('lyra')],
  ['Spielmann Lienhard','Im Frühjahr ziehe ich weiter, durch die Dörfer. Wie soll ich es dort singen?','In spring I’ll be moving on, from village to village. How should I sing it there?']],
 hlW1:[['Spielmann Lienhard','Dann kennt bald jeder Euren Namen. Und nicht als {Held|Heldin}.','Then everyone will soon know your name. And not as a hero.'],['K','Gut. Dann muss ich es niemandem mehr erklären.','Good. Then I won’t have to explain it to anyone.']],
 hlW2:[['Spielmann Lienhard','Dann braucht der Kehrreim neue Worte. ...Ich glaube, ich habe sie schon.','Then the chorus needs new words. ...I think I already have them.'],['','Trude sagt leise einen Namen. Dann Egon einen. Lienhard schreibt mit.','Trude quietly says a name. Then Egon says one. Lienhard writes them down.']],
 hlAb:[['Spielmann Lienhard','Schon gut. Den Rest hebe ich Euch auf.','That’s all right. I’ll save you the rest.']]
});
Object.assign(I18N_D,{'Das Lied über Kael':'The Song of Kael','Das Lied über Kael (neue Strophen)':'The Song of Kael (new verses)',
 'Ein Lied gefällig? Ich kann vier. Das vierte handelt von Euch.':'Fancy a song? I know four. The fourth is about you.',
 'Genau so wie eben':'Just the way you did','Sing die Namen. Meinen brauchst du nicht':'Sing the names. Leave out mine',
 'Ich habe eine neue Strophe über Euch!':'I have a new verse about you!','Ich habe andere Strophen bekommen. Über Euch.':'I’ve been given other verses. About you.'});
async function hlLied(){
  const f=S.flags,h=!!S.seal,neu=h?!f.hl:!f.hlW;
  if(neu)await sz(h?'hlErst':'hlWahrErst');
  const r=await hlVortrag();save();
  if(!r.ganz)return sz('hlAb');
  if(neu){f[h?'hl':'hlW']=1;await sz(h?'hlDanach':'hlWahrDanach');
    if(!h){const w=await ask('Im Frühjahr ziehe ich weiter, durch die Dörfer. Wie soll ich es dort singen?',['Genau so wie eben','Sing die Namen. Meinen brauchst du nicht'],'Spielmann Lienhard');f.hlWahl=w===1?2:1;await sz('hlW'+f.hlWahl)}}
  if(r.irr&&!f.hlRiss){f.hlRiss=1;await sz('hlIrr')}
  save()}
{const alt=tvLied;tvLied=async function(){
  if(!hlDa())return alt();
  const r=await ask('Ein Lied gefällig? Ich kann vier. Das vierte handelt von Euch.',['Das Lied vom Sonnenkönig','Der müde Ritter','Das alte Lied aus den Grenzlanden',hlNeu()?'Das Lied über Kael (neue Strophen)':'Das Lied über Kael','Heute nicht'],'Spielmann Lienhard');
  if(r===3)return hlLied();if(r>=0&&r<3)return tvLiedSpielen(r)}}
// Gibt es neue Strophen, ruft Lienhard Kael beim Hereinkommen etwas zu
let hlGerufen=0;
{const alt=rfTick;rfTick=function(){alt();
  if(!S||S.map!=='taverne'||RF.S!==S||mode!=='walk'||busy||stack.length||now<RF.ein+1500||hlGerufen===RF.ein)return;
  hlGerufen=RF.ein;if(rfAn()&&hlNeu())rfSag('tvlied','gruss',S.seal?['Ich habe eine neue Strophe über Euch!']:['Ich habe andere Strophen bekommen. Über Euch.'],0,3600)}}

/* ---------- Tagebuch ---------- */
TB.push({k:'lied',w:f=>f.hl,n:'Ein Lied über mich',t:[
  'In der Taverne singen sie ein Lied über mich. Ich habe so getan, als wäre es mir peinlich. Den Kehrreim kann ich schon auswendig.',
  'In der Taverne singen sie ein Lied über mich. Alle haben mitgesungen. Nur die alte Trude nicht. Ich habe sie den ganzen Abend angesehen, statt mich zu freuen.',
  'Das Lied über mich hat viele Strophen. In keiner kommt vor, wie jemand hieß.'],r:'Bald wird es stille sein. Das haben sie gesungen, und ich habe geklatscht.'},
 {k:'liedw',w:f=>f.hlW,n:'Dasselbe Lied',t:['Lienhard hat das Lied noch einmal gesungen, langsamer. Es ist dieselbe Melodie. Bei jeder Strophe hat jemand im Raum einen Namen gesagt. Ich habe sie mir alle gemerkt.']});
Object.assign(I18N_D,{'Ein Lied über mich':'A Song About Me','Dasselbe Lied':'The Same Song',
 'In der Taverne singen sie ein Lied über mich. Ich habe so getan, als wäre es mir peinlich. Den Kehrreim kann ich schon auswendig.':'They sing a song about me at the tavern. I pretended to be embarrassed. I already know the chorus by heart.',
 'In der Taverne singen sie ein Lied über mich. Alle haben mitgesungen. Nur die alte Trude nicht. Ich habe sie den ganzen Abend angesehen, statt mich zu freuen.':'They sing a song about me at the tavern. Everyone sang along. Everyone but old Trude. I spent the whole evening watching her instead of enjoying it.',
 'Das Lied über mich hat viele Strophen. In keiner kommt vor, wie jemand hieß.':'The song about me has many verses. Not one of them says what anyone was called.',
 'Bald wird es stille sein. Das haben sie gesungen, und ich habe geklatscht.':'It’s soon so still. That’s what they sang, and I clapped.',
 'Lienhard hat das Lied noch einmal gesungen, langsamer. Es ist dieselbe Melodie. Bei jeder Strophe hat jemand im Raum einen Namen gesagt. Ich habe sie mir alle gemerkt.':'Lienhard sang the song again, slower. It’s the same tune. With every verse, someone in the room said a name. I’ve memorized them all.'});
