// Sunseal · Die Sonnenseite: der Adelsbezirk von Aurenhall, dazu die Aufgaben für Haus Lindenfels und Haus Rabenau
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach sonnenseitebild.js, vor start.js).
/* Offen ab Kapitel 3 (sobald man ins Schloss darf), geschlossen während des Aufstands. Beide Aufgaben sind freiwillig.
   Alles steht in S.flags:
   ss      1 schon einmal auf der Sonnenseite gewesen       ssTor  das offene Tor in Aurenhall gesehen
   ssL     Lindenfels „Das Licht in der Bucht“: 1 Brief dabei, 2 Krake besiegt, 3 Bodenbuch dabei, 9 fertig
   ssTurm  schon im Leuchtturm gewesen
   ssBuch  1 Philippa hat das Bodenbuch, 2 im Schloss abgegeben (dann bleibt der Leuchtturm dunkel)
   ssE     Rabenau „Efeu“: 1 der Inquisitor war da, die Tür ist zu sehen, 9 fertig      ssTee  so oft hat Kael den Inquisitor stutzig gemacht
   ssEfeu  1 geschwiegen, 2 gemeldet
   Für Kapitel 8: ssBuch 1 = Beweis vorhanden, ssEfeu 1 = heimlicher Weg hinter dem Efeu */

/* ---------- Zustand ---------- */
const ssFrei=()=>!!S&&!S.tt&&!S.rb;
const ssZu=()=>!ssFrei()||S.chap<3&&!S.flags.route||auAktiv();
const ssOhne=()=>!S.seal,ssMit=()=>!!S.seal,ssWeg=()=>!!S.flags.route,ssDa=id=>()=>has(id);
const ssLicht=()=>{if(!ssFrei())return true;const f=S.flags;return f.ssL!==1&&f.ssBuch!==2};
let SSTEE=0;// Der Inquisitor sitzt gerade am Tisch

/* ---------- Belohnungen ---------- */
EQ.ssbrosche={n:'Leuchtturmbrosche',s:'r',who:FQ_ALLE,def:5,mag:4};
EQ.ssefeuring={n:'Ring aus Efeuholz',s:'r',who:FQ_ALLE,def:4,mag:2,spd:2};
for(const k of['ssbrosche','ssefeuring'])RZ_NO.add(k);

/* ---------- Die Laternenkrake ---------- */
EN.laternenkrake={boss:1,real:1,lvS:1,n:'Die Laternenkrake',tn:'Die Laternenkrake',look:'laternenkrake',hp:1150,atk:26,def:11,mag:26,spd:9,xp:380,g:260,lines:['*Das Glas in ihren Armen klirrt*','*Sie zieht die Laterne enger an sich*','*Acht Arme, und keiner lässt los*'],wk:['blitz'],rs:['licht','eis']};
LORE.laternenkrake=['Ein Tier aus der Tiefe, das jedes Licht für sich haben will. Es hat die Lampe des Leuchtturms gelöscht.','Sie hat das Licht nie gefressen. Sie hat es gewärmt, wie man Eier wärmt. Zwischen den Gläsern lag ihr Gelege.'];
FAEH.laternenkrake=[
  {gross:1,n:['Alles Licht für mich','All the Light Is Mine'],a:'alle',mag:1,m:1.35,st:['blind',.35,2],el:'dunkel',fx:'finster',c:['#ffe48a','#24102c'],v:['legt alle Arme um die Laterne. Es wird dunkel.','wraps every arm around the lantern. It grows dark.']},
  {n:['Saugnäpfe','Suckers'],a:'hieb',m:1.2,b:['schwach',2],fx:'wucht',c:['#ffd8d0','#b04e62']},
  {n:['Acht auf einmal','Eight at Once'],a:'wurf',m:.5,mal:3,c:['#b04e62','#ffffff']},
  {n:['Tinte','Ink'],a:'stat',alle:1,st:['blind',.4,2],fx:'nebel',c:['#24102c']},
  {n:['An der Glut wärmen','Warm by the Glow'],a:'heil',eigen:1,h:.1,max:2,c:['#ffe48a']}];
PHASE.laternenkrake=['Die Laterne in ihren Armen flackert. Sie lässt nicht los, und sie weicht nicht zurück.'];
BOSSRUF.laternenkrake=['*Ein Arm schiebt sich vor die große Lampe*','*Sie sinkt über den Gläsern zusammen*'];
BA_FARBE.laternenkrake=['#ffe48a','#24102c'];
BOA_ZEILE.laternenkrake=['Sie will nur, dass es warm bleibt','She Only Wants It to Stay Warm'];
BOSS_LV.laternenkrake=13;ZF_ART.laternenkrake='schaum';ZG.laternenkrake={c:ZG_F.gold};GG_BREIT.add('laternenkrake');
MB_ECHT.laternenkrake={ab:7,ok:1};
for(const f of FAEH.laternenkrake){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
I18N_D[BOA_ZEILE.laternenkrake[0]]=BOA_ZEILE.laternenkrake[1];
BA_BILD.laternenkrake={
 // Die Arme schließen sich um die Laterne, das Bild wird schwarz bis auf einen Ring aus Licht, dann bricht er auf
 async 'Alles Licht für mich'(e,z){
  ulBuehne(3300,['#060a1c','#101c3c','#20345c'],['#241c2c','#0a0812'],(k,a)=>{for(let i=0;i<30;i++){g.globalAlpha=a*.6;g.fillStyle='#8ab0e0';g.fillRect((i*71+now/30)%320,(i*37+now/16)%160,1,4)}});
  await baLaden(e,'#ffe48a',900);const[cx,cy]=ulPC(e);
  ulBild(1500,k=>{const q=EASE.o(ulK(k,0,.55)),r=70-q*52;g.globalAlpha=1-ulK(k,.8,1);for(let i=0;i<8;i++){const w=i*.785+k*2.2;g.strokeStyle=i%2?'#b04e62':'#7c3450';g.lineWidth=5;g.beginPath();for(let j=0;j<=12;j++){const u=w+j*.11,p=r+(12-j)*3.4*(1-q*.5);g.lineTo(cx+Math.cos(u)*p,cy+Math.sin(u)*p*.7)}g.stroke()}tkSchein(cx,cy,14+q*10,'#ffe48a',.8*(1-ulK(k,.7,1)))});
  await sleep(1000);baEin(z,z.mx,z.my,'#ffe48a',['#ffe48a','#24102c','#ffffff'],15,'#fff4c8');await sleep(900)}
};

// Dunkel, nur eine Laterne glimmt. Arme legen sich über die Fenster, dann gehen zwei Augen auf
BOA_SZENE.laternenkrake=async(e,z)=>{B.dimT=1;boaHimmel(z,4200,'#060a18',.92);boaTon('wind',.8);
 z.bild(2600,(k,a)=>{const p=.6+.3*Math.sin(now/140);tkSchein(z.mx,z.my+26,16+k*14,'#ffe48a',a*p);for(let i=0;i<6;i++){const q=EASE.o(ulK(k,i*.08,.5+i*.08)),s=i%2?1:-1,y=z.ob+8+i*13;g.globalAlpha=a*.9;g.strokeStyle=i%3?'#7c3450':'#b04e62';g.lineWidth=7-i*.6;g.beginPath();for(let j=0;j<=14;j++){const u=j/14*q;g.lineTo(z.mx+s*(96-u*92),y+Math.sin(u*5+now/420+i)*7+u*14)}g.stroke()}});
 await z.w(1300);boaAugen(z,[[z.mx-10,z.my],[z.mx+12,z.my]],1300,'#ffd860');await z.w(500);await z.schemen(1000,'#24102c');z.wucht(6,['#ffe48a','#b04e62','#24102c']);boaTon('glocke',.5);z.name();await z.w(900)};

/* ---------- Texte: Bezirk ---------- */
szNeu({
 ssTor:[['','Zwischen Kathedrale und Schloss steht ein Tor offen, das Kael noch nie offen gesehen hat. Dahinter ist es sehr sauber.','Between the cathedral and the castle, a gate stands open that Kael has never seen open before. It is very clean beyond it.']],
 ssZuFrueh:[['Palastwache','Dahinter liegt die Sonnenseite. Dort wohnt, wer beim König zu Abend isst. Ihr seid nicht eingeladen.','Beyond here lies the Sunny Side. It’s where people live who dine with the King. You are not invited.']],
 ssZuAuf:[['Palastwache','Die Sonnenseite ist geschlossen, bis es in der Unterstadt wieder ruhig ist. Die Herrschaften schlafen schlecht bei dem Lärm.','The Sunny Side is closed until things quiet down in the Lower Town. The noise is ruining the nobility’s sleep.']],
 ssWache:[['Palastwache','{Der Held|Die Heldin} von Weidenau. Bitte, geht hinauf. Und tretet Euch vorher die Stiefel ab.','The hero of Weidenau. Please, go on up. And do wipe your boots first.',ssMit]],
 ssAn:[['','Fünf Häuser, eine Allee. Die Blätter der Linden sind aus Gold. Jemand hat sie einzeln angeklebt.','Five houses, one avenue. The leaves of the lindens are made of gold. Someone has glued them on, one by one.'],
  ['K','Hier riecht es nach gar nichts. Nicht einmal nach Rauch.','It doesn’t smell of anything up here. Not even smoke.'],
  ['Brann','Das ist der teuerste Geruch von allen, {Kleiner|Kleine}.','That’s the most expensive smell of all, kid.',ssDa('brann')]],
 ssAnWeg:[['','Fünf Häuser, eine Allee. Das Tor steht offen, die Wachen sind alle bei der Kathedrale. Das Gold an den Linden hat niemand mitgenommen.','Five houses, one avenue. The gate stands open, and the guards are all at the cathedral. No one has taken the gold from the lindens.'],
  ['K','Hier oben hört man die Glocken kaum.','You can hardly hear the bells up here.']],
 // --- Gärtner Florin ---
 ssFlorin1:[['Gärtner Florin','Vorsicht, nicht anlehnen! Der Leim ist noch feucht.','Careful, don’t lean on it! The glue’s still wet.'],
  ['Gärtner Florin','Nachts fallen die Blätter ab, wie bei jedem Baum. Morgens klebe ich sie wieder an. Die Herrschaft mag keinen Herbst.','The leaves drop at night, same as on any tree. In the morning I glue them back on. The nobility don’t care for autumn.']],
 ssFlorin2:[['Gärtner Florin','Vierhundertzwölf Blätter je Baum. Heute früh waren es vierhundertelf. Sagt es bitte keinem.','Four hundred and twelve leaves on each tree. This morning it was four hundred and eleven. Please don’t tell anyone.']],
 ssFlorin3:[['Gärtner Florin','Unter dem Gold sind es übrigens ganz gewöhnliche Linden. Sie würden gern einmal austreiben.','They’re perfectly ordinary lindens under the gold, you know. They’d love to put out some leaves of their own.']],
 ssFlorinW:[['Gärtner Florin','Seit drei Tagen hat keiner nach den Bäumen gefragt. Da habe ich eine nicht geklebt. Seht Ihr die Knospe?','No one’s asked about the trees for three days. So I left one unglued. See the bud there?']],
 // --- Waschfrau Burga, in der Gasse ---
 ssBurga1:[['Waschfrau Burga','Falsche Seite, {gnädiger Herr|gnädige Frau}. Hier hinten ist nur, was vorne keiner sehen soll. Wäsche, Kohlen und wir.','Wrong side, {sir|my lady}. Back here is only what nobody out front should see. Laundry, coal and us.']],
 ssBurga2:[['Waschfrau Burga','Meine Mutter war aus Kessel. Sie ging in Stellung, ein Jahr bevor es brannte. Die Herrschaft hat sie Bertha genannt. Das war einfacher.','My mother came from Kessel. She went into service a year before it burned. The family called her Bertha. It was easier for them.'],
  ['K','Und wie hieß sie?','And what was her name?'],
  ['Waschfrau Burga','Das hat mich hier oben noch nie jemand gefragt. Rautgard.','Nobody up here has ever asked me that. Rautgard.']],
 ssBurga3:[['Waschfrau Burga','Wollt Ihr wissen, wie es einem Haus geht, dann fragt nicht vorne. Seht Euch die Laken an. Bei Lindenfels werden sie geflickt. Bei Goldacker werden sie verbrannt.','If you want to know how a house is doing, don’t ask at the front. Look at the sheets. At Lindenfels they get mended. At Goldacker they get burned.']],
 ssBurgaR:[['Waschfrau Burga','Bei Rabenau waschen wir seit dem Winter fünf Laken mehr. Gefragt hat keiner. Wir auch nicht.','Since winter we’ve been washing five extra sheets for the Rabenaus. Nobody asked. Neither did we.',()=>S.flags.ssEfeu!==2],
  ['Waschfrau Burga','Bei Rabenau waschen wir jetzt fünf Laken weniger. Ihr wisst, warum. Ich habe Euch nichts mehr zu sagen.','We’re washing five fewer sheets for the Rabenaus now. You know why. I have nothing more to say to you.',()=>S.flags.ssEfeu===2]],
 ssBurgaW:[['Waschfrau Burga','Ihr tragt es nicht mehr. Gut. Dann seht Ihr ja selbst, was auf dem Silber steht. Ich putze es seit elf Jahren und lese es jedes Mal laut vor.','You’re not wearing it anymore. Good. Then you can see for yourself what’s written on the silver. I’ve polished it for eleven years, and I read it out loud every time.']],
 // --- Kutscher Alois ---
 ssAlois1:[['Kutscher Alois','Graf Ferdinand hat vier Kutschen und zwei Beine. Fragt nicht. Ich poliere nur.','Count Ferdinand has four coaches and two legs. Don’t ask. I only do the polishing.']],
 ssAlois2:[['Kutscher Alois','Letzte Woche: Weidenau, dreihundert Morgen, vom Wagen aus besichtigt. Er ist nicht ausgestiegen. Es war ihm zu matschig.','Last week: Weidenau, three hundred acres, viewed from the coach. He didn’t get out. Too muddy for him.']],
 ssAloisW:[['Kutscher Alois','Alle vier Kutschen sind gepackt. Nur weiß der Graf nicht, wohin. Er besitzt ja schon alles, wohin man fahren könnte.','All four coaches are packed. The count just doesn’t know where to go. He already owns every place you could drive to.']],
 // --- Türen ---
 ssRosenau:[['Diener Eusebius','Haus Rosenau. Lady Adelheid probiert Hüte. Das dauert erfahrungsgemäß bis Donnerstag.','House Rosenau. Lady Adelheid is trying on hats. In my experience, that takes until Thursday.']],
 ssRosenau2:[['Diener Eusebius','Es sind noch elf Hüte. Ich werde ausrichten, dass Ihr gerüstet wart.','There are eleven hats to go. I shall mention that you came in armor.']],
 ssRosenauW:[['Diener Eusebius','Die Lady hat heute keinen Hut aufgesetzt. Sie steht am Fenster und sieht hinaus. Ich bin seit dreißig Jahren im Haus. Ich weiß nicht, was man da tut.','My lady hasn’t put on a hat today. She’s standing at the window, looking out. I’ve been with the house for thirty years. I don’t know what one does about that.']],
 ssGoldacker:[['','Haus Goldacker. Am Türklopfer hängt ein Schild: „Bittsteller hinten. Pächter nächste Woche.“','House Goldacker. A sign hangs from the door knocker: “Petitioners at the back. Tenants next week.”']],
 ssHohen1:[['Königlicher Ritter','Haus Hohenlicht. Die Herzogin empfängt nicht.','House Hohenlicht. The duchess is not receiving visitors.'],['K','Wen empfängt sie denn?','Whom does she receive?'],['Königlicher Ritter','Das weiß man erst hinterher.','One only knows afterwards.']],
 ssHohen2:[['Königlicher Ritter','Weitergehen. Langsam. Rennen gilt auf der Sonnenseite als Meinung.','Move along. Slowly. On the Sunny Side, running counts as an opinion.']],
 ssHohenT:[['','Eine Tür aus weißem Holz, ohne Klopfer. Wer hier wohnt, wird nicht gestört.','A door of white wood, without a knocker. Whoever lives here isn’t to be disturbed.']],
 // --- Balkon ---
 ssBalkon:[['','Von hier sieht man ganz Aurenhall. Die Dächer sehen aus wie Spielzeug, und keines hat ein Loch.','You can see all of Aurenhall from here. The roofs look like toys, and not one of them has a hole.']],
 ssBalkon2:[['','Unten rollen Wagen zum Tor hinaus. Von oben sieht man nicht, wer darauf sitzt.','Below, wagons are rolling out through the gate. From up here you can’t see who is sitting on them.']],
 ssBalkonW:[['','Über den Dächern steht der Klang der Glocken. Unten laufen Leute. Von hier oben sieht es aus wie ein Fest.','The sound of bells hangs above the roofs. People are running down there. From up here, it looks like a celebration.']],
 ssHecke:[['','Eine Hecke, höher als zwei Männer. Genau dahinter liegt die Unterstadt.','A hedge, taller than two men. Right behind it lies the Lower Town.'],
  ['K','Man hat also gewusst, wo man sie pflanzen muss.','So they knew exactly where to plant it.']]
});

/* ---------- Texte: Haus Lindenfels ---------- */
szNeu({
 ssPh1:[['Philippa','Ihr habt an der richtigen Tür geklopft? Die meisten bemerken hier drüben plötzlich etwas Spannendes auf der anderen Straßenseite.','You knocked on the right door? Most people suddenly notice something fascinating across the street.'],
  ['Philippa','Philippa von Lindenfels. Mein Vater hat den König beim Abendessen gefragt, warum in Kessel nichts mehr wächst. Seitdem hat er einen Leuchtturm.','Philippa of Lindenfels. Over dinner, my father asked the King why nothing grows in Kessel anymore. He’s had a lighthouse ever since.'],
  ['K','Das war alles? Eine Frage?','That was all? One question?'],
  ['Philippa','Es war eine sehr gute Frage. Es wurde sofort Nachtisch serviert.','It was a very good question. Dessert was served at once.']],
 ssPh2:[['Philippa','Ich schreibe ihm jede Woche. Jede Woche kommt der Brief zurück, ungeöffnet und sauber gestempelt. „Empfänger nicht verzeichnet.“','I write to him every week. Every week the letter comes back, unopened and neatly stamped. “Recipient not on record.”'],
  ['Philippa','Bisher war das nur traurig. Aber von unserem Dach sieht man bei klarer Luft die Möwenbucht. Seit neun Nächten brennt dort kein Licht mehr.','Until now that was merely sad. But on a clear night you can see Gull Bay from our roof. For nine nights now, no light has burned there.']],
 ssPhJa:[['Philippa','Hier. Nehmt den, der oben liegt. Es ist der fröhlichste. Bei den anderen habe ich mich gehen lassen.','Here. Take the one on top. It’s the cheerful one. I let myself go in the others.'],
  ['Philippa','Am Strand liegt sein Ruderboot. Und falls er fragt: Es geht mir ausgezeichnet. Bitte sagt es genau so.','His rowing boat is on the beach. And if he asks: I’m doing splendidly. Please say it exactly like that.']],
 ssPhNein:[['Philippa','Natürlich. Ihr habt sicher etwas zu retten. Ich bin hier. Ich bin eigentlich immer hier.','Of course. I’m sure you have something to rescue. I’ll be here. I’m always here, really.']],
 ssPhWarte:[['Philippa','Ich war heute Nacht wieder auf dem Dach. Nichts. Bitte beeilt Euch, und bitte sagt ihm nicht, dass ich auf dem Dach war.','I was on the roof again last night. Nothing. Please hurry, and please don’t tell him I was on the roof.']],
 ssPhLicht:[['Philippa','Es brennt! Heute Nacht war es wieder da! Habt Ihr ihn gesehen? Hat er gegessen?','It’s burning! It was there again last night! Did you see him? Has he been eating?']],
 ssBoot0:[['','Ein Ruderboot. An der Bank steht: „Leuchtturm. Eigentum der Krone.“ Kael hat dort drüben nichts zu suchen.','A rowing boat. The thwart reads: “Lighthouse. Property of the Crown.” Kael has no business over there.']],
 ssBootAus:[['','Das Boot liegt kieloben. Drüben im Turm ist es dunkel, und die Tür schlägt im Wind.','The boat lies keel up. It’s dark in the tower across the water, and the door is banging in the wind.']],
 ssTurm1:[['','Die Stube ist rund und riecht nach Lampenöl. Von oben kommt ein Geräusch, als würde jemand nasse Teppiche schleppen.','The room is round and smells of lamp oil. From above comes a sound like someone dragging wet carpets.'],
  ['Graf Ottmar','Falls Ihr die Ablösung seid: Es gibt keine. Falls Ihr das Abendessen seid: Es ist oben.','If you’re my relief: there isn’t one. If you’re here for dinner: it’s upstairs, and you’re it.'],
  ['K','Eure Tochter schickt mich.','Your daughter sent me.'],
  ['Graf Ottmar','...Philippa? Sie soll nicht... Geht es ihr gut?','...Philippa? She mustn’t... Is she well?'],
  ['K','Ausgezeichnet. Ich soll es genau so sagen.','Splendidly. I was told to say it exactly like that.'],
  ['Graf Ottmar','Dann geht es ihr also schlecht. Sie hat meine Art zu lügen.','So she’s miserable. She lies the way I do.']],
 ssTurm2:[['Graf Ottmar','Vor neun Nächten ist etwas aus dem Wasser gestiegen und hat sich um meine Lampe gelegt. Ich habe es mit einem Besen versucht. Es hat jetzt den Besen.','Nine nights ago, something climbed out of the water and wrapped itself around my lamp. I tried a broom. Now it has the broom.'],
  ['Graf Ottmar','Da draußen fahren nachts Boote. Ohne Licht laufen sie auf die Felsen. Bitte.','There are boats out there at night. Without a light they’ll run onto the rocks. Please.']],
 ssOtWarte:[['Graf Ottmar','Die Treppe hinauf. Ihr könnt es nicht verfehlen. Es hat acht Arme und meinen Besen.','Up the stairs. You can’t miss it. It has eight arms and my broom.']],
 ssKrake:[['','Um die große Lampe liegt etwas, das atmet. In den Armen hält es eine zerbrochene Laterne, darin glimmt noch ein Rest Glut.','Something is wrapped around the great lamp, breathing. In its arms it holds a broken lantern, with the last of its embers still glowing inside.'],
  ['K','Gib das Licht zurück.','Give back the light.']],
 ssKrakeTot:[['','Ein Arm nach dem anderen lässt los. Die Krake gleitet über die Brüstung und klatscht ins Wasser. Zwischen den Gläsern der Lampe liegen kleine, blasse Kugeln.','One arm after another lets go. The kraken slides over the railing and slaps into the water. Between the panes of the lamp lie small, pale globes.'],
  ['K','Eier. Sie hat nur einen warmen Platz gesucht.','Eggs. She was only looking for a warm place.'],
  ['','Kael trägt das Gelege in Ottmars Löscheimer hinunter ans Wasser. Ein Arm kommt aus den Wellen, tastet nach dem Eimer und zieht ihn vorsichtig unter. Den Besen legt er auf die Stufe.','Kael carries the eggs down to the water in Ottmar’s fire bucket. An arm rises from the waves, feels for the bucket and gently draws it under. It leaves the broom on the step.'],
  ['','Dann brennt die Lampe.','Then the lamp is lit.']],
 ssOtBrief:[['','Graf Ottmar liest den Brief im Stehen. Dann setzt er sich und liest ihn noch einmal.','Count Ottmar reads the letter standing up. Then he sits down and reads it again.'],
  ['Graf Ottmar','Sie schreibt, dass sie die Vorhänge neu genäht hat. Sie kann gar nicht nähen.','She writes that she’s sewn new curtains. She can’t sew at all.'],
  ['Graf Ottmar','Ich schreibe ihr auch jede Woche. Meine kommen genauso zurück. Man muss dem Hof lassen, dass er ordentlich ist.','I write to her every week, too. Mine come back just the same. You have to grant the court this much: it is tidy.'],
  ['K','Was für Boote fahren hier nachts?','What kind of boats sail here at night?'],
  ['Graf Ottmar','Kleine. Volle. Ohne Laterne. Ich müsste sie melden. Ich schreibe sie immer in ein sehr nasses Buch.','Small ones. Full ones. Without lanterns. I’m supposed to report them. I always enter them in a very wet book.']],
 ssOtBuch:[['Graf Ottmar','Das hier ist trocken. Das Bodenbuch. Ich habe zwanzig Jahre lang die Ernten der Krone gezählt. Dorf für Dorf.','This one is dry. The Book of Soils. For twenty years I counted the Crown’s harvests. Village by village.'],
  ['','Seite um Seite Zahlen. Scheffel, Morgen, Jahre. Kael liest zwei Zeilen und hat die erste schon vergessen.','Page after page of numbers. Bushels, acres, years. Kael reads two lines and has already forgotten the first.',ssMit],
  ['K','Das sind nur Zahlen.','These are only numbers.',ssMit],
  ['Graf Ottmar','Ja. Das sagen alle, die so etwas um den Hals tragen. Gebt es Philippa. Sie konnte schon mit sechs besser rechnen als der Schatzmeister.','Yes. That’s what everyone says who wears one of those around their neck. Give it to Philippa. At six she was already better at sums than the treasurer.',ssMit],
  ['','Vor jeder Zahl steht ein Name. Kessel, dann andere Dörfer, alle geräumt und neu vergeben. Im ersten Jahr ist die Ernte gut. Danach wird sie jedes Jahr kleiner. In jedem Dorf.','In front of every number stands a name. Kessel, then other villages, all cleared out and given away again. In the first year the harvest is good. After that it shrinks every year. In every village.',ssOhne],
  ['K','In Kessel lag Asche auf den Feldern. Hier auch?','In Kessel there was ash on the fields. Here, too?',ssOhne],
  ['Graf Ottmar','Nein. Eben nicht. Ich habe beim Abendessen gefragt, woran es dann liegt. Gebt es Philippa. Sie soll es verstecken, bis jemand fragt, der auch zuhört.','No. That’s just it. Over dinner I asked what else it could be. Give it to Philippa. Tell her to hide it until somebody asks who will also listen.',ssOhne]],
 ssOt9:[['Graf Ottmar','Grüßt sie von mir. Sagt ihr, es geht mir ausgezeichnet.','Give her my love. Tell her I’m doing splendidly.']],
 ssOt9b:[['Graf Ottmar','Gestern Nacht waren es drei Boote. Im letzten hat jemand gewunken. Ich habe mit der Lampe zurückgewunken. Das steht in keiner Vorschrift.','There were three boats last night. Someone waved from the last one. I waved back with the lamp. There’s no regulation about that.']],
 ssOtW:[['Graf Ottmar','Ihr habt es abgelegt. Dann lest das Buch noch einmal, wenn das hier vorbei ist. Diesmal lest Ihr auch das, was vor den Zahlen steht.','You’ve taken it off. Then read the book again when this is over. This time you’ll read what stands in front of the numbers, too.']],
 ssWahl:[['Philippa','Er lebt. Gut. Dann kann ich jetzt aufhören, höflich zu sein.','He’s alive. Good. Then I can stop being polite now.'],
  ['K','Es geht ihm ausgezeichnet. Ich soll es genau so sagen.','He’s doing splendidly. I was told to say it exactly like that.'],
  ['Philippa','Dieser furchtbare alte Lügner. ...Hat er Euch noch etwas mitgegeben?','That dreadful old liar. ...Did he give you anything else?']],
 ssGeben:[['','Philippa schlägt das Buch auf. Sie liest lange, und ihr Finger wandert dabei immer nur nach unten.','Philippa opens the book. She reads for a long time, and all the while her finger only ever moves downward.'],
  ['Philippa','Das zeige ich heute niemandem. Und morgen auch nicht. Aber ich werfe es nicht weg. Bitte merkt Euch, dass es hier ist.','I won’t show this to anyone today. Nor tomorrow. But I won’t throw it away. Please remember that it’s here.'],
  ['','Sie schiebt es unter eine lose Diele, setzt sich darauf und gießt Tee ein.','She slides it beneath a loose floorboard, sits down on top of it and pours some tea.'],
  ['Philippa','Und das ist für Euch. Er hat sie mir geschenkt, bevor er fort musste. Ich trage zurzeit nur Dinge, die nicht auffallen.','And this is for you. He gave it to me before he had to leave. At present I only wear things that don’t stand out.']],
 ssHof:[['K','Ein Buch. Es gehört der Krone. Ich muss es im Schloss abgeben.','A book. It belongs to the Crown. I have to hand it in at the castle.'],
  ['Philippa','...Natürlich. Ihr tragt ja ihr Zeichen. Ich danke Euch für das Licht.','...Of course. You wear their sign, after all. Thank you for the light.'],
  ['','Im Schloss nimmt ein Schreiber das Buch entgegen. Er liest den Namen auf der ersten Seite und wird sehr freundlich.','At the castle, a scribe accepts the book. He reads the name on the first page and becomes very friendly.'],
  ['Schreiber','Vorbildlich. Der Hof wird sich erkenntlich zeigen. Und beim Leuchtturm sehen wir auch gleich einmal nach dem Rechten.','Exemplary. The court will show its gratitude. And we’ll be sure to look in on the lighthouse right away.']],
 ssPh9:[['Philippa','Ich habe heute alle Nachbarn gegrüßt. Jeden einzeln und sehr laut. Drei sind gestolpert.','I greeted all the neighbors today. One by one, and very loudly. Three of them tripped.']],
 ssPh9b:[['Philippa','Diese Diele knarrt jetzt, wenn man darauf tritt. Ich trete den ganzen Tag darauf. Es klingt wie ein Freund.','That floorboard creaks now when you step on it. I step on it all day. It sounds like a friend.']],
 ssPh9W:[['Philippa','Ich habe es ganz gelesen. Dreimal. Ich weiß noch nicht, vor wem ich es vorlese. Aber ich übe schon. Der Spiegel war erschüttert.','I’ve read all of it. Three times. I don’t know yet whom I’ll read it out to. But I’m practicing. The mirror was shaken.']],
 ssPh0:[['Philippa','Das Licht ist wieder aus. Seit dem Abend, an dem Ihr im Schloss wart.','The light has gone out again. Ever since the evening you went to the castle.'],
  ['Philippa','Sie haben mir seine Brille geschickt. Nur die Brille. „Versetzt“, steht auf dem Zettel. Nicht wohin.','They sent me his glasses. Only his glasses. “Transferred,” says the note. Not where to.']],
 ssPh0b:[['Philippa','Ich schreibe trotzdem jede Woche. Bitte geht jetzt.','I still write every week. Please go now.']],
 ssPh0W:[['Philippa','Jetzt habt Ihr es abgelegt. Jetzt könntet Ihr das Buch lesen.','Now you’ve taken it off. Now you could read the book.'],['K','Es tut mir leid.','I’m sorry.'],['Philippa','Ja. Das glaube ich Euch sogar. Es ist nur kein Buch.','Yes. I even believe you. It just isn’t a book.']],
 // --- Möbel ---
 ssLSilber:[['','Ein Silberschrank ohne Silber. Auf dem obersten Brett steht noch eine Tasse.','A silver cabinet without any silver. A single cup still stands on the top shelf.'],
  ['Philippa','Jedes Jahr schenkt der König jedem Haus eine Kiste. Mein Vater hat gefragt, woher es kommt. Er hat einfach gern gefragt.','Every year, the King gives each house a chest of it. My father asked where it came from. He just liked asking.']],
 ssLBild:[['','Graf Ottmar, in Öl. Er sieht aus, als wollte er gerade etwas fragen.','Count Ottmar, in oils. He looks as if he were just about to ask something.']],
 ssLBriefe:[['','Einunddreißig Briefe, alle ungeöffnet. Auf jedem klebt derselbe saubere Stempel.','Thirty-one letters, all unopened. Each one bears the same neat stamp.']]
});

/* ---------- Texte: Haus Rabenau ---------- */
szNeu({
 ssK1:[['','Eine Dame fährt herum. Sie versteckt eine sehr große Gartenschere hinter einem sehr kleinen Fächer.','A lady whirls around. She is hiding a very large pair of garden shears behind a very small fan.'],
  ['Gräfin Konstanze','Ihr seid nicht der Inquisitor. Dem Himmel sei Dank. Der kommt erst um vier.','You’re not the inquisitor. Thank heavens. He isn’t due until four.'],
  ['Graf Leopold','Es ist vier.','It is four.'],
  ['Gräfin Konstanze','Also gut. Ich hatte einen Topf Efeu im Schlafzimmer. Einen! Er stand mir einfach gut. Verboten ist er seit dem Bann über den Alten Kreis, und jetzt seht Euch das an.','Very well. I had one pot of ivy in the bedroom. One! It simply suited me. It’s been forbidden ever since the ban on the Old Circle, and now look at this.'],
  ['','Die ganze Rückwand ist grün.','The entire back wall is green.'],
  ['Gräfin Konstanze','Ihr tragt Wurzelgarn am Handgelenk. Ihr versteht das. Eine Stunde, mehr brauche ich nicht.','You’re wearing root yarn on your wrist. You understand. One hour, that’s all I need.',()=>hsWeg()==='k'||bund()==='kreis'],
  ['Graf Leopold','Unterhaltet Ihr ihn, solange sie schneidet? Mir fällt unter Druck immer nur Unsinn ein.','Would you keep him entertained while she cuts? Under pressure, I can only ever think of nonsense.']],
 ssKNein:[['Graf Leopold','Verständlich. Dann sage ich ihm, wir hätten Masern. Alle. Auch die Möbel.','Understandable. Then I’ll tell him we have the measles. All of us. The furniture, too.']],
 ssKWarte:[['Gräfin Konstanze','Der Inquisitor hat sich verspätet. Ein Wunder! Würdet Ihr jetzt bleiben? Bitte?','The inquisitor is running late. A miracle! Would you stay now? Please?']],
 ssT0:[['','Ein Wandschirm wird davorgeschoben. Dahinter verschwindet die Gräfin mit der Schere. Dann klopft es.','A folding screen is pushed in front of it. The countess vanishes behind it with the shears. Then there’s a knock.'],
  ['Inquisitor Leberecht','Das Licht mit diesem Haus. Ich komme nur wegen des Tees. Das sage ich immer, und dann finde ich etwas.','The Light be with this house. I’m only here for the tea. I always say that, and then I find something.']],
 ssT1:[['','Hinter dem Wandschirm macht es schnipp.','Behind the screen, something goes snip.'],['Inquisitor Leberecht','Was war das?','What was that?'],['Graf Leopold','Meine Frau. Sie schneidet sich die Haare. Alle.','My wife. She’s cutting her hair. All of it.']],
 ssT1a:[['','Der Inquisitor nimmt drei Stück Kuchen. Er kaut so laut, dass man hinter dem Schirm Bäume fällen könnte.','The inquisitor takes three slices of cake. He chews so loudly you could fell trees behind the screen.']],
 ssT1b:[['Inquisitor Leberecht','Nur die Spitzen? Das klang nach einem Ast.','Just the ends? That sounded like a branch.']],
 ssT1c:[['Inquisitor Leberecht','Eure Rüstung schneidet? Hm. Das schreibe ich mir auf.','Your armor makes a cutting noise? Hm. I’m writing that down.']],
 ssT2:[['','Unter dem Wandschirm kriecht eine Ranke hervor. Sie hat es eilig.','A tendril creeps out from beneath the screen. It’s in a hurry.'],['Inquisitor Leberecht','Da ist etwas Grünes.','There is something green there.'],['Graf Leopold','Petersilie. Wir haben hier sehr tiefe Suppen.','Parsley. Our soups run very deep here.']],
 ssT2a:[['','Kael stellt den Stiefel auf die Ranke und lächelt. Unter der Sohle zappelt es.','Kael sets a boot on the tendril and smiles. Something wriggles beneath the sole.'],['Inquisitor Leberecht','Ihr steht aber gerade. So etwas sieht man gern beim Orden.','What a fine, straight stance. The Order likes to see that.']],
 ssT2b:[['Inquisitor Leberecht','Ein Muster, das wächst? Der Weber gehört befragt.','A pattern that grows? That weaver should be questioned.']],
 ssT2c:[['Inquisitor Leberecht','Ihr... verhaftet Gemüse?','You’re... arresting a vegetable?'],['K','Es hat sich widersetzt.','It resisted.'],['Inquisitor Leberecht','Vorbildlich. So einen Eifer habe ich lange nicht gesehen.','Exemplary. I haven’t seen such zeal in a long time.']],
 ssT3:[['','Hinter dem Schirm hustet jemand. Es ist nicht die Gräfin. Es klingt viel zu klein.','Someone coughs behind the screen. It isn’t the countess. It sounds far too small.'],['Inquisitor Leberecht','Und das?','And that?'],['Graf Leopold','Die Standuhr. Sie hat es auf der Lunge.','The grandfather clock. It’s got a weak chest.']],
 ssT3a:[['','Kael hustet, dass die Tassen klirren. Der Inquisitor rückt mitsamt Stuhl zwei Schritte ab.','Kael coughs until the cups rattle. The inquisitor shifts two paces away, chair and all.'],['Inquisitor Leberecht','Das Grenzfieber! Behaltet Euren Kuchen. Und Euren Atem.','Border fever! Keep your cake. And your breath.']],
 ssT3b:[['Inquisitor Leberecht','Die Uhr geht vor, sagt Ihr. Sie hustet also zu früh.','The clock runs fast, you say. So it’s coughing too early.']],
 ssT3c:[['Inquisitor Leberecht','Ich? Ich soll gehustet haben? Ich huste nie. Es steht in meiner Akte.','Me? You claim I coughed? I never cough. It’s in my file.']],
 ssTGut:[['','Der Inquisitor hat es auf einmal eilig. An der Tür segnet er das Haus aus sicherer Entfernung.','All at once, the inquisitor is in a hurry. At the door he blesses the house from a safe distance.'],
  ['Graf Leopold','Tiefe Suppen! Habt Ihr das gehört? Ich brauche einen Stuhl.','Deep soups! Did you hear that? I need a chair.']],
 ssTSchlecht:[['Inquisitor Leberecht','Genug. Ich sehe jetzt hinter diesen Schirm.','Enough. I’m looking behind that screen now.'],
  ['','Er zieht ihn zur Seite. Dahinter steht die Gräfin im Morgenrock, die Haare voller Nadeln, und schreit, als hätte er die Pest.','He pulls it aside. Behind it stands the countess in a dressing gown, her hair full of pins, screaming as if he had the plague.'],
  ['','So schnell hat noch nie ein Mann der Kirche ein Haus verlassen. Er hat sogar seinen Hut vergessen.','No man of the Church has ever left a house so quickly. He even forgot his hat.'],
  ['Graf Leopold','Den behalte ich. Als Beweis, dass er da war und nichts gefunden hat.','I’m keeping it. As proof that he was here and found nothing.']],
 ssTuer:[['','Der Wandschirm kommt weg. Auf dem Boden liegt Grün bis zu den Knöcheln. Und in der Wand, wo der Efeu am dichtesten war, ist eine Tür.','The screen is moved aside. Cuttings lie ankle-deep on the floor. And in the wall, where the ivy grew thickest, there is a door.'],
  ['K','Die Uhr hat es also auf der Lunge.','So the clock has a weak chest.'],
  ['Graf Leopold','Mäuse. Wir haben Mäuse.','Mice. We have mice.'],
  ['K','Mäuse husten nicht.','Mice don’t cough.'],
  ['Graf Leopold','Es sind... sehr alte Mäuse.','They’re... very old mice.'],
  ['','Hinter der Tür atmet jemand. Mehrere. Das Siegel auf Kaels Brust wird kalt, so wie draußen im Nebel. Schatten.','Someone is breathing behind the door. Several of them. The seal on Kael’s chest turns cold, the way it does out in the mist. Shadows.',ssMit],
  ['Gräfin Konstanze','Der Efeu war kein Zufall. Eine nackte Tür fällt auf. Eine verrückte Gräfin nicht.','The ivy was no accident. A bare door gets noticed. A mad countess doesn’t.'],
  ['Gräfin Konstanze','Ich bitte Euch um nichts. Ich sage nur, dass ich keine Angst vor dem habe, was dahinter ist. Ich habe Angst vor denen, die davor stehen.','I’m not asking you for anything. I’m only saying that I’m not afraid of what’s behind it. I’m afraid of those who stand in front of it.']],
 ssSchweig:[['K','Sehr alte Mäuse. Dann stelle ich ihnen besser keine Falle.','Very old mice. Then I’d better not set them any traps.'],
  ['','Hinter der Tür wird ganz lange ausgeatmet.','Behind the door, someone lets out a very long breath.'],
  ['Graf Leopold','Ich habe seit dem Winter jeden Tag einen Witz gemacht, damit keiner fragt, warum ich so blass bin. Darf ich heute einmal keinen machen?','I’ve made a joke every day since winter so that no one would ask why I look so pale. May I skip it, just for today?'],
  ['Gräfin Konstanze','Nehmt das. Es ist aus dem dicksten Stamm. Er hat sich lange gewehrt.','Take this. It’s made from the thickest stem. It put up quite a fight.']],
 ssMeld:[['K','Das Siegel irrt sich nicht. Ich muss das melden.','The seal doesn’t make mistakes. I have to report this.'],
  ['','Graf Leopold sagt nichts. Es ist das erste Mal, dass Kael ihn schweigen hört.','Count Leopold says nothing. It’s the first time Kael has heard him be silent.'],
  ['','Die Palastwache braucht für den Weg keine fünf Minuten. Am Abend liegt auf der Schwelle ein Beutel Gold.','It takes the palace guard less than five minutes to get there. By evening, a bag of gold lies on the doorstep.']],
 ssK9:[['Gräfin Konstanze','Der Efeu treibt schon wieder. Man muss ihn nur lassen.','The ivy’s already sprouting again. You only have to let it.']],
 ssK9b:[['Gräfin Konstanze','Die Mäuse lassen grüßen. Eine von ihnen hat heute ihren ersten Milchzahn verloren.','The mice send their regards. One of them lost her first baby tooth today.']],
 ssLeo9:[['Graf Leopold','Ich habe dem Inquisitor einen Kuchen geschickt. Mit Petersilie. Er hat ihn gemeldet.','I sent the inquisitor a cake. With parsley. He reported it.']],
 ssK0:[['Gräfin Konstanze','Die Kammer ist leer. Man hat sogar gefegt.','The chamber is empty. They even swept it.']],
 ssLeo0:[['','Graf Leopold sieht auf. Er macht den Mund auf, als käme gleich ein Scherz. Es kommt keiner.','Count Leopold looks up. He opens his mouth as if a joke were on its way. None comes.']],
 // --- nach dem Siegelfall ---
 ssKW:[['Gräfin Konstanze','Seht sie Euch an. Fünf Leute aus drei Dörfern. Im Winter passten sie noch in eine Kammer. Jetzt passen sie nicht einmal mehr an einen Tisch.','Look at them. Five people from three villages. In winter they still fit into one chamber. Now they don’t even fit around one table.',()=>S.flags.ssEfeu===1],
  ['Gräfin Konstanze','Und falls Ihr je ins Schloss müsst, ohne vorne zu klingeln: Der Gang hinter dem Efeu hört nicht bei uns auf.','And if you ever need to get into the castle without ringing at the front: the passage behind the ivy doesn’t end with us.',()=>S.flags.ssEfeu===1],
  ['Gräfin Konstanze','Ihr habt es abgelegt. Dann wisst Ihr jetzt, wer da gehustet hat. Sie hieß Momme und war sechs.','You’ve taken it off. So now you know who was coughing. Her name was Momme, and she was six.',()=>S.flags.ssEfeu===2]],
 ssLeoW:[['Graf Leopold','Ich verliere seit drei Stunden gegen eine Sechsjährige. Sie betrügt. Ich bin sehr stolz auf sie.','I’ve been losing to a six-year-old for three hours. She cheats. I’m very proud of her.']],
 ssLeoW0:[['Graf Leopold','Wisst Ihr, was der Unterschied ist zwischen mir und einem Narren? Nein. Ich auch nicht mehr.','Do you know the difference between me and a fool? No. Neither do I, anymore.']],
 ssKRoute:[['','Eine Dame steht vor einer Wand aus Efeu. Sie sieht auf Kaels Brust, dorthin, wo nichts mehr hängt.','A lady is standing in front of a wall of ivy. She looks at Kael’s chest, at the place where nothing hangs anymore.'],
  ['Gräfin Konstanze','Ihr tragt keines mehr. Dann brauche ich diesmal keinen Tee aufzusetzen.','You’re no longer wearing one. Then I needn’t put the kettle on this time.'],
  ['','Sie greift in die Ranken und zieht. Dahinter ist eine Tür, und dahinter blinzeln fünf Leute ins Licht.','She reaches into the vines and pulls. Behind them is a door, and behind that, five people blink into the light.'],
  ['Graf Leopold','Unsere Mäuse. Bitte erschreckt sie nicht, sie haben gerade erst mit dem Husten aufgehört.','Our mice. Please don’t startle them, they’ve only just stopped coughing.'],
  ['K','Seit wann?','Since when?'],
  ['Gräfin Konstanze','Seit dem Winter. Eine nackte Tür fällt auf. Eine verrückte Gräfin mit Efeu nicht. Hier, aus dem dicksten Stamm. Damit Ihr wisst, wo Ihr klopfen könnt.','Since winter. A bare door gets noticed. A mad countess with ivy doesn’t. Here, from the thickest stem. So you’ll know where you can knock.']],
 ssMomme:[['Momme','Der Graf kann überhaupt nicht Karten spielen. Aber er kann mit den Ohren wackeln.','The count can’t play cards at all. But he can wiggle his ears.']],
 ssMarga:[['Marga','Wir dachten, wenn uns jemand aus Aurenhall findet, dann war es das. Und dann stellt uns eine Gräfin Suppe hin und sagt, wir sollen leise schlürfen.','We thought that if anyone from Aurenhall found us, that would be the end. And then a countess puts soup in front of us and tells us to slurp quietly.']],
 ssAmbros:[['Ambros','Auf dem Löffel da steht der Name von meiner Schwester. Die Gräfin hat ihn mir geschenkt. Sie hat sich geschämt. Ich mich auch, ich weiß nicht, warum.','That spoon has my sister’s name on it. The countess gave it to me. She was ashamed. So was I, I don’t know why.']],
 ssRSilber:[['','Teller, Kannen, Löffel, alles blitzblank. Ein Geschenk des Königs, wie in jedem Haus hier. Wirklich schönes Silber.','Plates, jugs, spoons, all sparkling clean. A gift from the King, as in every house here. Really beautiful silver.',ssMit],
  ['','Auf jedem Stück steht etwas. „Für Swantje und Till zur Hochzeit.“ „Erntefest Weidenau.“ „Unserer Kleinen zum ersten Schritt.“','Every piece has something engraved on it. “For Swantje and Till on their wedding day.” “Harvest Festival, Weidenau.” “For our little one’s first step.”',ssOhne],
  ['K','Hier isst also jeden Tag jemand mit den Löffeln von Toten.','So every day, someone here eats with the spoons of the dead.',ssOhne]],
 ssREfeu:[['','Efeu bis unter die Decke. Eine Ranke hat sich ordentlich um den Bilderrahmen gewickelt.','Ivy right up to the ceiling. One tendril has neatly wrapped itself around the picture frame.']],
 ssRTuer:[['','Hinter der Tür ist es still. Es ist die Stille von Leuten, die sich große Mühe geben.','It’s quiet behind the door. It’s the quiet of people who are trying very hard.']],
 ssRLeer:[['','Eine leere Kammer. Auf dem Boden steht ein kleiner Holzbecher. Den hat beim Fegen jemand übersehen.','An empty chamber. A small wooden cup stands on the floor. Someone missed it when they swept.']],
 ssROffen:[['','Fünf Strohsäcke, ordentlich gemacht. Ganz hinten geht es weiter in die Mauer hinein. Von dort zieht es kalt.','Five straw mattresses, neatly made. At the very back, a passage leads on into the wall. A cold draft comes from it.']]
});

/* ---------- Tor in Aurenhall ---------- */
MAPS.stadt.exits.push({x:19,y:0,to:'sonnenseite',tx:13,ty:16,deny:async()=>{
  if(!ssZu())return false;await sz(auAktiv()?'ssZuAuf':'ssZuFrueh');await stepBack();return true}});
TRAVEL.push(['sonnenseite',13,14,()=>!ssZu()]);

/* ---------- Haus Lindenfels ---------- */
async function ssPhilippa(){
  const f=S.flags,w=ssWeg();
  if(!f.ssL){
    await sz('ssPh1');await sz('ssPh2');
    if(await ask('Den Brief zum Leuchtturm bringen?',['Den Brief mitnehmen','Jetzt nicht'])!==0)return sz('ssPhNein');
    f.ssL=1;sfx('ok');await sz('ssPhJa');save();return}
  if(f.ssL===1)return sz('ssPhWarte');
  if(f.ssL===2)return sz('ssPhLicht');
  if(f.ssL===3){
    await sz('ssWahl');
    // Wer gesucht wird, kann im Schloss nichts mehr abgeben
    const r=w?0:await ask('Was tut Kael mit dem Bodenbuch?',['Philippa das Buch geben','Das Buch im Schloss abgeben']);
    f.ssL=9;
    if(r===0){f.ssBuch=1;await sz('ssGeben');await gainGear('ssbrosche','Geschenkt')}
    else{f.ssBuch=2;await fadeTo(0,1);await sz('ssHof');S.gold+=900;sfx('ok');toast('+900 Gold');addRuf('ruf_orden',1)}
    save();return}
  if(f.ssBuch===2)return w?szReihe('ssPh0W',['ssPh0W','ssPh0b']):szReihe('ssPh0',['ssPh0','ssPh0b']);
  return w?sz('ssPh9W'):szReihe('ssPh9',['ssPh9','ssPh9b']);
}
async function ssBoot(){
  const f=S.flags;if(!f.ssL)return sz('ssBoot0');
  if(f.ssBuch===2)return sz('ssBootAus');
  if(await ask('Mit dem Ruderboot zum Leuchtturm fahren?',['Übersetzen','Hierbleiben'])!==0)return;
  await fadeTo(1,300);sfx('blip');await sleep(400);await go('leuchtturm',5,10);
}
async function ssOttmar(){
  const f=S.flags;
  if(f.ssL===1){if(!f.ssTurm){f.ssTurm=1;await sz('ssTurm1');await sz('ssTurm2');save();return}return sz('ssOtWarte')}
  if(f.ssL===2){await sz('ssOtBrief');await sz('ssOtBuch');f.ssL=3;sfx('lvl');await Nar('Kael nimmt das Bodenbuch an sich.');save();return}
  if(ssWeg())return sz('ssOtW');
  return szReihe('ssOt9',['ssOt9','ssOt9b']);
}
async function ssHinauf(){
  if(S.flags.ssL===1&&!S.flags.ssTurm)return ssOttmar();
  await go('leuchtlampe',8,9)}
async function ssKrake(){
  const f=S.flags;await sz('ssKrake');
  if(await battle(['laternenkrake'],{boss:1,noFlee:1,intro:'Die Laternenkrake gibt das Licht nicht her!'})!=='win')return;
  f.ssL=2;await sz('ssKrakeTot');healAll();save();
}

/* ---------- Haus Rabenau ---------- */
// Drei Fragen beim Tee: [Szene, [Antwort, Folge, verdächtig]…]
const SS_TEE=[
  ['ssT1',['Dem Inquisitor Kuchen anbieten','ssT1a',0],['„Nur die Spitzen.“','ssT1b',1],['„Das war meine Rüstung.“','ssT1c',1]],
  ['ssT2',['„Das gehört zum Teppichmuster.“','ssT2b',1],['Auf die Ranke treten','ssT2a',0],['„Im Namen des Lichts: verhaftet!“','ssT2c',0]],
  ['ssT3',['„Die Uhr geht vor.“','ssT3b',1],['„Das wart doch Ihr.“','ssT3c',1],['Selbst husten','ssT3a',0]]];
async function ssTeestunde(){
  const f=S.flags;let v=0;
  await fadeTo(1,500);SSTEE=1;placePlayer(8,8);S.dir=0;await fadeTo(0,500);
  try{
    await sz('ssT0');
    for(const[k,...A]of SS_TEE){await sz(k);const r=Math.max(0,await ask('Was tut Kael?',A.map(a=>a[0])));await sz(A[r][1]);v+=A[r][2]}
    await sz(v>=2?'ssTSchlecht':'ssTGut');
    await fadeTo(1,500)}finally{SSTEE=0}
  f.ssE=1;f.ssTee=v;await fadeTo(0,600);
  if(!v){S.items.aether=(S.items.aether||0)+2;sfx('ok');toast('Der Inquisitor hat seinen Aether vergessen: 2 Stück')}
  await ssTuer();
}
async function ssTuer(){
  const f=S.flags;await sz('ssTuer');
  const r=await ask('Was tut Kael?',['Nichts gehört haben','Die Tür der Wache melden']);
  f.ssE=9;
  if(r===0){f.ssEfeu=1;await sz('ssSchweig');await gainGear('ssefeuring','Geschenkt')}
  else{f.ssEfeu=2;await sz('ssMeld');S.gold+=700;sfx('ok');toast('+700 Gold');addRuf('ruf_orden',1)}
  save();
}
async function ssKonstanze(){
  const f=S.flags,w=ssWeg();
  if(!f.ssE){
    if(w){f.ssE=9;f.ssEfeu=1;await sz('ssKRoute');await gainGear('ssefeuring','Geschenkt');save();return}
    await sz(f.ssK?'ssKWarte':'ssK1');f.ssK=1;
    if(await ask('Den Inquisitor beim Tee ablenken?',['Bleiben','Jetzt nicht'])!==0)return sz('ssKNein');
    return ssTeestunde()}
  if(f.ssE===1)return ssTuer();
  if(w)return sz('ssKW');
  return f.ssEfeu===2?sz('ssK0'):szReihe('ssK9',['ssK9','ssK9b']);
}
async function ssLeopold(){
  const f=S.flags;if(!f.ssE||f.ssE===1)return ssKonstanze();
  return sz(ssWeg()?f.ssEfeu===2?'ssLeoW0':'ssLeoW':f.ssEfeu===2?'ssLeo0':'ssLeo9');
}

/* ---------- Figuren und Dinge ---------- */
function ssEnts(a){
  const f=S.flags,m=S.map,w=ssWeg(),p=(id,x,y,o)=>a.push({id,x,y,...o}),
    breit=(id,x,y,b,o)=>{p(id,x,y,{...o,b});for(let i=1;i<b;i++)p(id+'_'+i,x+i,y,{spot:1,talk:o.talk})},s=k=>()=>sz(k),r=(id,k)=>()=>szReihe(id,k);
  if(m==='stadt'){if(!w&&!(S.x===20&&S.y===1))p('sstorwache',20,1,{look:'wache',talk:()=>sz(auAktiv()?'ssZuAuf':ssZu()?'ssZuFrueh':'ssWache')})}
  else if(m==='bucht'){if(!w||f.ssL||f.ss)p('ssboot',20,15,{prop:'ruderboot',v:f.ssBuch===2?0:1,talk:ssBoot})}
  else if(m==='sonnenseite'){
    const nacht=nightA()>.2?1:0;
    for(const x of[4,8,19,23])for(const y of[7,9])p('ssl'+x+'_'+y,x,y,{prop:'goldlinde',talk:()=>Nar('Eine Linde mit Blättern aus Gold. An einem klebt noch ein Fingerabdruck.')});
    for(const x of[11,16])for(const y of[7,13])p('ssgl'+x+'_'+y,x,y,{prop:'gasslaterne',an:nacht,talk:()=>Nar('Eine Laterne aus poliertem Messing. Sie brennt auch am Tag, wenn die Herrschaft es dunkel findet.')});
    for(const[x,y]of[[3,14],[9,14],[25,14]])p('ssbk'+x,x,y,{prop:'bank',talk:()=>Nar('Eine Bank mit Kissen. Die Kissen werden abends hereingeholt, die Diener später.')});
    breit('sshecke',17,15,4,{prop:'sshecke',b:4,talk:s('ssHecke')});
    for(let x=2;x<12;x++)p('ssaus'+x,x,15,{spot:1,talk:w?s('ssBalkonW'):r('ssBalkon',['ssBalkon','ssBalkon2'])});
    breit('sswaesche',11,1,3,{prop:'sswaesche',talk:()=>Nar('Laken im Wind. Auf jedem ist ein anderes Wappen gestickt, und jedes hängt mit den gleichen Klammern.')});
    p('ssflorin',10,9,{look:'ssgaertner',talk:w?s('ssFlorinW'):r('ssFlorin',['ssFlorin1','ssFlorin2','ssFlorin3'])});
    p('ssburga',8,2,{look:'sswasch',talk:w?s('ssBurgaW'):f.ssEfeu?s('ssBurgaR'):r('ssBurga',['ssBurga1','ssBurga2','ssBurga3'])});
    p('ssalois',25,6,{look:'sskutscher',talk:w?s('ssAloisW'):r('ssAlois',['ssAlois1','ssAlois2'])});
    p('sseusebius',5,6,{look:'ssdiener',talk:w?s('ssRosenauW'):r('ssEus',['ssRosenau','ssRosenau2'])});
    for(const x of[13,15])p('ssritter'+x,x,6,{look:'koenigsritter',talk:r('ssHohen',['ssHohen1','ssHohen2'])});
    for(const[v,x,y,k]of[[2,4,5,'ssRosenau'],[4,14,5,'ssHohenT'],[3,23,5,'ssGoldacker']])p('sstuer'+v,x,y,{spot:1,talk:k==='ssRosenau'?()=>Nar('Haus Rosenau. Die Tür duftet nach Puder.'):s(k)});
  }
  else if(m==='sslinden'){
    p('ssphilippa',7,7,{look:'ssphilippa',talk:ssPhilippa});
    breit('ssf1',2,3,2,{prop:'ssfenster',v:0,talk:()=>Nar('Von hier sieht man die Allee. Die Allee sieht nicht zurück.')});breit('ssf2',10,3,2,{prop:'ssfenster',v:0,talk:()=>Nar('Von hier sieht man die Allee. Die Allee sieht nicht zurück.')});
    p('ssbild',5,3,{prop:'ssbild',talk:s('ssLBild')});
    breit('sskamin',6,4,3,{prop:'sskamin',an:0,talk:()=>Nar('Der Kamin ist kalt. Daneben liegen zwei Scheite, sorgfältig abgestaubt.')});
    breit('sssilber',10,5,2,{prop:'sssilber',leer:1,talk:s('ssLSilber')});
    breit('sspult',2,6,2,{prop:'sspult',n:f.ssL?5:6,talk:s('ssLBriefe')});
    breit('sssofa',10,9,2,{prop:'sssofa',v:0,talk:()=>Nar('Ein Sofa für Besuch. Es sieht aus wie neu.')});
    p('ssgl',2,10,{prop:'globus',talk:()=>Nar('Ein Globus. Auf der Möwenbucht klebt ein winziger Turm aus Papier.')});
  }
  else if(m==='ssraben'){
    const efeu=f.ssE===9?f.ssEfeu===2?2:w?2:1:f.ssE===1?1:0,gast=w&&f.ssEfeu===1;
    breit('ssefeu',11,3,3,{prop:'ssefeu',v:SSTEE?0:efeu,talk:SSTEE?s('ssREfeu'):s(!efeu?'ssREfeu':f.ssEfeu===2?'ssRLeer':gast?'ssROffen':'ssRTuer')});
    if(SSTEE)breit('ssschirm',11,4,3,{prop:'ssschirm',talk:()=>Nar('Ein Wandschirm. Er wackelt.')});
    else if(f.ssE===1)p('ssschnitt',11,5,{prop:'ssgruenabfall',flach:1,talk:()=>Nar('Ein Berg aus Efeu.')});
    breit('ssf1',2,3,2,{prop:'ssfenster',v:1,talk:()=>Nar('Die Vorhänge sind zugesteckt. Man sieht noch die Nadeln.')});
    breit('sskamin',6,4,3,{prop:'sskamin',talk:()=>Nar('Auf dem Kamin steht eine Uhr. Sie tickt ganz gesund.')});
    breit('sssilber',2,6,2,{prop:'sssilber',v:S.seal?0:1,talk:s('ssRSilber')});
    breit('sstee',7,7,3,{prop:'sstee',tee:SSTEE,v:gast?1:0,talk:()=>Nar(gast?'Ein Kartenspiel. Vor dem kleinsten Stuhl liegen die meisten Münzen.':'Tee für vier Personen. Im Haus wohnen zwei.')});
    breit('sssofa',12,9,2,{prop:'sssofa',v:1,talk:()=>Nar('Ein Sofa. In der Ritze steckt ein Kinderschuh.')});
    if(!SSTEE)p('sskonstanze',10,6,{look:'sskonstanze',talk:ssKonstanze});
    p('ssleopold',6,7,{look:'hoefling',talk:ssLeopold});
    if(SSTEE)p('sslebrecht',10,7,{look:'inquis',talk:()=>{}});
    if(gast){p('ssmomme',10,7,{look:'smaedchen',talk:s('ssMomme')});p('ssmarga',12,6,{look:'fischerin',talk:s('ssMarga')});p('ssambros',4,9,{look:'fischer',talk:s('ssAmbros')});
      p('ssgast1',3,8,{look:'bauer',talk:()=>Nar('Er nickt nur und legt den Finger an die Lippen. Aus Gewohnheit.')});p('ssgast2',12,10,{look:'kind',talk:()=>Nar('Der Junge schläft im Stehen. Er hat noch einen Löffel in der Hand.')})}
  }
  else if(m==='leuchtturm'){
    if(f.ssBuch!==2)p('ssottmar',6,7,{look:'ssottmar',talk:ssOttmar});
    p('sstreppe',8,4,{prop:'sstreppe',talk:ssHinauf});
    breit('ssregal',2,5,2,{prop:'ssregal',talk:()=>Nar('Zwanzig Jahrbücher der Leuchtturmwache. Im letzten steht unter jeder Nacht: „Nichts gesehen.“ Es ist sehr oft unterstrichen.')});
    breit('ssf1',5,3,2,{prop:'ssfenster',meer:1,kahl:1,talk:()=>Nar('Draußen ist nur Wasser. Bei klarer Luft sieht man die Lichter von Aurenhall.')});
    breit('sspult',2,8,2,{prop:'sspult',n:7,talk:()=>Nar('Ein Stapel Briefe an Philippa von Lindenfels. Auf jedem klebt ein sauberer Stempel: „Empfänger nicht verzeichnet.“')});
    p('ssbett',10,7,{prop:'ulbett',c:'#4a5a7a',talk:()=>Nar('Ein schmales Bett. Darüber hängt ein Rock mit goldenen Knöpfen, sorgfältig gebürstet.')});
    p('ssherd',9,9,{prop:'ulherd',an:1,talk:()=>Nar('Fischsuppe. Die elfte Woche in Folge.')});
  }
  else if(m==='leuchtlampe'){
    const da=f.ssL===1;p('sslampe',5,5,{prop:'sslampe',an:da?0:1,ei:da?1:0,talk:da?ssKrake:()=>Nar('Die große Lampe. Sie ist so hell, dass man nicht hineinsehen kann.')});p('sslampe2',6,5,{spot:1,talk:da?ssKrake:()=>Nar('Die große Lampe. Sie ist so hell, dass man nicht hineinsehen kann.')});
    if(da){p('sskrake',5,6,{look:'laternenkrake',talk:ssKrake});p('sskrake1',4,6,{spot:1,talk:ssKrake});p('sskrake2',6,6,{spot:1,talk:ssKrake})}
    for(const[i,x]of[[1,2],[2,5],[3,8]])breit('ssf'+i,x,3,2,{prop:'ssfenster',meer:1,kahl:1,talk:()=>Nar('Von hier oben ist die Bucht ganz klein.')});
    p('sstreppe',8,10,{prop:'sstreppe',ab:1,talk:()=>go('leuchtturm',8,5)});
  }
}
{const alt=ents;ents=function(){const a=alt();if(ssFrei())ssEnts(a);return a}}
{const alt=onEnter;onEnter=async function(){
  const f=S.flags;
  if(ssFrei()){
    if(S.map==='stadt'&&!ssZu()&&!f.ssTor&&!f.ss&&!f.route){f.ssTor=1;const r=await alt();if(S.map==='stadt'&&mode==='walk'&&!f.endA)await sz('ssTor');save();return r}
    if(S.map==='sonnenseite'&&!f.ss){f.ss=1;await sz(ssWeg()?'ssAnWeg':'ssAn');save()}
    if(S.map==='leuchtturm'&&f.ssL===1&&!f.ssTurm)await ssOttmar();
  }
  return alt()}}

/* ---------- Ziele ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt();if(!ssFrei()||S.flags.endB&&!S.flags.route)return s;
  const f=S.flags,z=(k,t,map,id)=>s.push(nz(k,t,{map,id})),zu=ssZu();
  if(f.ssTor&&!f.ss&&!zu)s.push(nz('ssneu','Zwischen Kathedrale und Schloss steht in Aurenhall ein Tor offen.',{map:'sonnenseite'}));
  if(f.ssL===1)f.ssTurm?z('ssl','Das Licht in der Bucht: Oben im Leuchtturm sitzt etwas auf der Lampe.','leuchtlampe','sskrake'):z('ssl','Das Licht in der Bucht: Mit dem Ruderboot in der Möwenbucht zum Leuchtturm fahren und Philippas Brief abgeben.','bucht','ssboot');
  else if(f.ssL===2)z('ssl','Das Licht in der Bucht: Graf Ottmar in der Stube des Leuchtturms den Brief geben.','leuchtturm','ssottmar');
  else if(f.ssL===3)zu?s.push(nz('ssl','Das Licht in der Bucht: Philippa wartet auf Nachricht. Die Sonnenseite ist gerade geschlossen.')):z('ssl','Das Licht in der Bucht: Zurück zu Philippa im Haus Lindenfels.','sslinden','ssphilippa');
  if(f.ssK&&!f.ssE&&!f.route)zu?s.push(nz('sse','Efeu: Haus Rabenau erwartet den Inquisitor. Die Sonnenseite ist gerade geschlossen.')):z('sse','Efeu: Den Inquisitor im Haus Rabenau beim Tee ablenken.','ssraben','sskonstanze');
  return s}}
// Die Karte kennt keinen Weg über das Wasser: Vom Strand aus zeigt der Pfeil auf das Boot, in der Stube auf die Treppe
{const alt=goalTeile;goalTeile=function(){
  const G=alt();if(!ssFrei())return G;const m=S.map;
  for(const x of G.side)if(x.k==='ssl'&&x.z){
    if(/^leucht/.test(x.z.map)&&!/^leucht/.test(m))x.z={map:'bucht',id:'ssboot'};
    else if(x.z.map==='leuchtlampe'&&m==='leuchtturm')x.z={map:m,id:'sstreppe'};
    else if(m==='leuchtlampe'&&x.z.map!==m)x.z={map:m,id:'sstreppe'}}
  return G}}

/* ---------- Abspann ---------- */
const SS_ABS={
 l1:{n:'Haus Lindenfels',ton:'morgen',bg:['meer'],p:[['haus',170,{w:40}]],t:['Philippa von Lindenfels las das Bodenbuch auf der Treppe des Schlosses vor, von der ersten bis zur letzten Seite. Neben ihr saß ein alter Mann und hielt die Lampe.','Philippa of Lindenfels read the Book of Soils aloud on the castle steps, from the first page to the last. An old man sat beside her and held the lamp.']},
 l2:{n:'Haus Lindenfels',ton:'nacht',bg:['meer'],p:[['haus',170,{w:40}]],t:['Der Leuchtturm in der Möwenbucht blieb dunkel. Philippa von Lindenfels schrieb weiter jede Woche einen Brief.','The lighthouse in Gull Bay stayed dark. Philippa of Lindenfels went on writing a letter every week.']},
 e1:{n:'Haus Rabenau',ton:'tag',bg:['huegel'],p:[['haus',90],['haus',160,{w:40}],['blumen',230]],t:['Im Haus Rabenau wächst der Efeu heute aus allen Fenstern. Graf Leopold sagt jedem, es sei Petersilie.','These days, ivy grows out of every window of House Rabenau. Count Leopold tells everyone it’s parsley.']},
 e2:{n:'Haus Rabenau',ton:'abend',bg:['huegel'],p:[['haus',150,{w:40}]],t:['Graf Leopold hat nie wieder einen Witz erzählt. In seinem Salon steht ein kleiner Holzbecher. Niemand darf ihn abspülen.','Count Leopold never told another joke. A small wooden cup stands in his drawing room. No one is allowed to wash it.']}};
for(const k in SS_ABS)I18N_D[SS_ABS[k].t[0]]=SS_ABS[k].t[1];
{const alt=absTafeln;absTafeln=function(art){
  const T_=alt(art),f=S.flags;if(art==='licht')return T_;
  const n=[f.ssBuch&&'l'+f.ssBuch,f.ssEfeu&&'e'+f.ssEfeu].filter(Boolean).map(k=>({...SS_ABS[k],t:SS_ABS[k].t[0]}));
  T_.splice(Math.max(0,T_.length-1),0,...n);return T_}}

/* ---------- Tagebuch ---------- */
TB.push({k:'ssan',w:f=>f.ss&&!f.route,n:'Die Sonnenseite',t:['Dort oben kleben sie morgens die Blätter an die Bäume. Ich habe gefragt, warum. Der Gärtner hat gelacht. Dann hat er sich umgesehen, ob es jemand gehört hat.'],r:'Vor der Unterstadt steht eine Hecke. Sonst sieht man alles.'},
 {k:'sskrake',w:f=>f.ssL>=2,n:'Das Licht in der Bucht',t:['Sie hatte acht Arme und hat mit allen acht dasselbe festgehalten. Ich habe den Eimer hinuntergetragen. Er war warm.'],r:'Der Besen steht wieder an seinem Platz.'},
 {k:'ssbuch1',w:f=>f.ssBuch===1,n:'Das Bodenbuch',t:['Philippa sitzt jetzt auf einem Buch voller Zahlen und trinkt Tee. Sie sagt, ich soll mir merken, wo es liegt. Ich habe es mir gemerkt.'],r:'Vor jeder Zahl stand ein Name. Ich habe nur die Zahlen gesehen.'},
 {k:'ssbuch2',w:f=>f.ssBuch===2,n:'Das Bodenbuch',t:['Ich habe das Buch abgegeben, wie es sich gehört. Der Schreiber war sehr freundlich. In der Bucht brennt wieder kein Licht.'],r:'Es war die einzige Abschrift.'},
 {k:'ssefeu1',w:f=>f.ssEfeu===1&&f.ssTee!==undefined,n:'Sehr alte Mäuse',t:['Ich habe heute mit einem Inquisitor Tee getrunken, viel Unsinn geredet und eine Tür nicht gesehen. Das Siegel war kalt. Ich habe trotzdem nichts gesagt.'],r:'Eine der Mäuse heißt Momme. Sie betrügt beim Kartenspiel.'},
 {k:'ssefeu2',w:f=>f.ssEfeu===2,n:'Die Tür im Efeu',t:['Hinter der Tür waren Schatten. Ich habe es gemeldet. Der Graf hat keinen Witz gemacht.'],r:'Sie war sechs. Sie hatte Husten.'});

/* ---------- Englisch ---------- */
wrEN({
 'Sonnenseite':'Sunny Side','Haus Lindenfels':'House Lindenfels','Haus Rabenau':'House Rabenau','Leuchtturm':'Lighthouse','Leuchtturm, die Stube':'Lighthouse, Keeper’s Room','Leuchtturm, die Lampe':'Lighthouse, Lamp Room',
 'Ringsum ist nur Wasser. Erst zurück mit dem Boot.':'There’s only water all around. Take the boat back first.',
 'Gärtner Florin':'Florin the Gardener','Waschfrau Burga':'Burga the Laundress','Kutscher Alois':'Alois the Coachman','Diener Eusebius':'Eusebius the Butler','Gräfin Konstanze':'Countess Konstanze','Graf Ottmar':'Count Ottmar','Inquisitor Leberecht':'Inquisitor Leberecht','Philippa':'Philippa','Momme':'Momme','Marga':'Marga','Ambros':'Ambros',
 'Leuchtturmbrosche':'Lighthouse Brooch','Ring aus Efeuholz':'Ivywood Ring','Geschenkt':'Received as a gift',
 'Die Laternenkrake':'The Lantern Kraken','*Das Glas in ihren Armen klirrt*':'*The glass clinks in her arms*','*Sie zieht die Laterne enger an sich*':'*She pulls the lantern closer*','*Acht Arme, und keiner lässt los*':'*Eight arms, and not one lets go*',
 'Ein Tier aus der Tiefe, das jedes Licht für sich haben will. Es hat die Lampe des Leuchtturms gelöscht.':'A beast from the deep that wants every light for itself. It put out the lamp of the lighthouse.',
 'Sie hat das Licht nie gefressen. Sie hat es gewärmt, wie man Eier wärmt. Zwischen den Gläsern lag ihr Gelege.':'She never devoured the light. She sat on it, the way one keeps eggs warm. Her clutch lay between the panes.',
 'Die Laterne in ihren Armen flackert. Sie lässt nicht los, und sie weicht nicht zurück.':'The lantern flickers in her arms. She won’t let go, and she won’t retreat.',
 '*Ein Arm schiebt sich vor die große Lampe*':'*An arm slides in front of the great lamp*','*Sie sinkt über den Gläsern zusammen*':'*She slumps over the panes*',
 'Die Laternenkrake gibt das Licht nicht her!':'The Lantern Kraken won’t give up the light!',
 'Den Brief zum Leuchtturm bringen?':'Take the letter to the lighthouse?','Den Brief mitnehmen':'Take the letter','Jetzt nicht':'Not now',
 'Was tut Kael mit dem Bodenbuch?':'What does Kael do with the Book of Soils?','Philippa das Buch geben':'Give the book to Philippa','Das Buch im Schloss abgeben':'Hand the book in at the castle',
 'Mit dem Ruderboot zum Leuchtturm fahren?':'Row across to the lighthouse?','Übersetzen':'Row across','Hierbleiben':'Stay here','Kael nimmt das Bodenbuch an sich.':'Kael takes the Book of Soils.',
 'Den Inquisitor beim Tee ablenken?':'Distract the inquisitor over tea?','Bleiben':'Stay','Was tut Kael?':'What does Kael do?',
 'Dem Inquisitor Kuchen anbieten':'Offer the inquisitor some cake','„Nur die Spitzen.“':'“Just the ends.”','„Das war meine Rüstung.“':'“That was my armor.”',
 '„Das gehört zum Teppichmuster.“':'“It’s part of the carpet pattern.”','Auf die Ranke treten':'Step on the tendril','„Im Namen des Lichts: verhaftet!“':'“In the name of the Light: you’re under arrest!”',
 '„Die Uhr geht vor.“':'“The clock runs fast.”','„Das wart doch Ihr.“':'“That was you.”','Selbst husten':'Cough loudly',
 'Der Inquisitor hat seinen Aether vergessen: 2 Stück':'The inquisitor left his ether behind: 2 vials','Nichts gehört haben':'Heard nothing','Die Tür der Wache melden':'Report the door to the guard','+900 Gold':'+900 Gold','+700 Gold':'+700 Gold',
 'Eine Linde mit Blättern aus Gold. An einem klebt noch ein Fingerabdruck.':'A linden with leaves of gold. One of them still bears a fingerprint.',
 'Eine Laterne aus poliertem Messing. Sie brennt auch am Tag, wenn die Herrschaft es dunkel findet.':'A lantern of polished brass. It burns by day, too, whenever the nobility find it gloomy.',
 'Eine Bank mit Kissen. Die Kissen werden abends hereingeholt, die Diener später.':'A bench with cushions. The cushions are brought in at dusk, the servants later.',
 'Laken im Wind. Auf jedem ist ein anderes Wappen gestickt, und jedes hängt mit den gleichen Klammern.':'Sheets in the wind. Each is embroidered with a different crest, and each hangs from the same pegs.',
 'Haus Rosenau. Die Tür duftet nach Puder.':'House Rosenau. The door smells of face powder.',
 'Von hier sieht man die Allee. Die Allee sieht nicht zurück.':'You can see the avenue from here. The avenue doesn’t look back.',
 'Der Kamin ist kalt. Daneben liegen zwei Scheite, sorgfältig abgestaubt.':'The fireplace is cold. Two logs lie beside it, carefully dusted.',
 'Ein Sofa für Besuch. Es sieht aus wie neu.':'A sofa for visitors. It looks brand new.',
 'Ein Globus. Auf der Möwenbucht klebt ein winziger Turm aus Papier.':'A globe. A tiny paper tower is glued onto Gull Bay.',
 'Er nickt nur und legt den Finger an die Lippen. Aus Gewohnheit.':'He only nods and lays a finger to his lips. Out of habit.','Der Junge schläft im Stehen. Er hat noch einen Löffel in der Hand.':'The boy is asleep on his feet. He’s still holding a spoon.',
 'Ein Wandschirm. Er wackelt.':'A folding screen. It’s wobbling.','Ein Berg aus Efeu.':'A mountain of ivy.',
 'Die Vorhänge sind zugesteckt. Man sieht noch die Nadeln.':'The curtains are pinned shut. You can still see the pins.',
 'Auf dem Kamin steht eine Uhr. Sie tickt ganz gesund.':'There’s a clock on the mantelpiece. Its ticking sounds perfectly healthy.',
 'Ein Kartenspiel. Vor dem kleinsten Stuhl liegen die meisten Münzen.':'A card game. The most coins lie in front of the smallest chair.','Tee für vier Personen. Im Haus wohnen zwei.':'Tea for four. Two people live in this house.',
 'Ein Sofa. In der Ritze steckt ein Kinderschuh.':'A sofa. A child’s shoe is stuck between the cushions.',
 'Zwanzig Jahrbücher der Leuchtturmwache. Im letzten steht unter jeder Nacht: „Nichts gesehen.“ Es ist sehr oft unterstrichen.':'Twenty years of lighthouse logs. In the latest, every night ends with: “Saw nothing.” It has been underlined a great many times.',
 'Draußen ist nur Wasser. Bei klarer Luft sieht man die Lichter von Aurenhall.':'There’s only water outside. When the air is clear, you can see the lights of Aurenhall.',
 'Ein Stapel Briefe an Philippa von Lindenfels. Auf jedem klebt ein sauberer Stempel: „Empfänger nicht verzeichnet.“':'A stack of letters to Philippa of Lindenfels. Each one bears a neat stamp: “Recipient not on record.”',
 'Ein schmales Bett. Darüber hängt ein Rock mit goldenen Knöpfen, sorgfältig gebürstet.':'A narrow bed. A coat with golden buttons hangs above it, carefully brushed.',
 'Fischsuppe. Die elfte Woche in Folge.':'Fish soup. The eleventh week in a row.',
 'Die große Lampe. Sie ist so hell, dass man nicht hineinsehen kann.':'The great lamp. It’s so bright you can’t look into it.','Von hier oben ist die Bucht ganz klein.':'The bay looks tiny from up here.',
 'Zwischen Kathedrale und Schloss steht in Aurenhall ein Tor offen.':'In Aurenhall, a gate stands open between the cathedral and the castle.',
 'Das Licht in der Bucht: Oben im Leuchtturm sitzt etwas auf der Lampe.':'The Light in the Bay: Something is sitting on the lamp at the top of the lighthouse.',
 'Das Licht in der Bucht: Mit dem Ruderboot in der Möwenbucht zum Leuchtturm fahren und Philippas Brief abgeben.':'The Light in the Bay: Take the rowing boat in Gull Bay to the lighthouse and deliver Philippa’s letter.',
 'Das Licht in der Bucht: Graf Ottmar in der Stube des Leuchtturms den Brief geben.':'The Light in the Bay: Give the letter to Count Ottmar in the keeper’s room of the lighthouse.',
 'Das Licht in der Bucht: Philippa wartet auf Nachricht. Die Sonnenseite ist gerade geschlossen.':'The Light in the Bay: Philippa is waiting for news. The Sunny Side is closed right now.',
 'Das Licht in der Bucht: Zurück zu Philippa im Haus Lindenfels.':'The Light in the Bay: Return to Philippa at House Lindenfels.',
 'Efeu: Haus Rabenau erwartet den Inquisitor. Die Sonnenseite ist gerade geschlossen.':'Ivy: House Rabenau is expecting the inquisitor. The Sunny Side is closed right now.',
 'Efeu: Den Inquisitor im Haus Rabenau beim Tee ablenken.':'Ivy: Distract the inquisitor over tea at House Rabenau.',
 'Die Sonnenseite':'The Sunny Side','Das Licht in der Bucht':'The Light in the Bay','Das Bodenbuch':'The Book of Soils','Sehr alte Mäuse':'Very Old Mice','Die Tür im Efeu':'The Door in the Ivy',
 'Dort oben kleben sie morgens die Blätter an die Bäume. Ich habe gefragt, warum. Der Gärtner hat gelacht. Dann hat er sich umgesehen, ob es jemand gehört hat.':'Up there, they glue the leaves onto the trees every morning. I asked why. The gardener laughed. Then he looked around to see if anyone had heard.',
 'Vor der Unterstadt steht eine Hecke. Sonst sieht man alles.':'There’s a hedge in front of the Lower Town. You can see everything else.',
 'Sie hatte acht Arme und hat mit allen acht dasselbe festgehalten. Ich habe den Eimer hinuntergetragen. Er war warm.':'She had eight arms and held on to the same thing with all eight. I carried the bucket down. It was warm.',
 'Der Besen steht wieder an seinem Platz.':'The broom is back in its place.',
 'Philippa sitzt jetzt auf einem Buch voller Zahlen und trinkt Tee. Sie sagt, ich soll mir merken, wo es liegt. Ich habe es mir gemerkt.':'Philippa is sitting on a book full of numbers now, drinking tea. She says I should remember where it is. I’ve remembered.',
 'Vor jeder Zahl stand ein Name. Ich habe nur die Zahlen gesehen.':'There was a name in front of every number. I only saw the numbers.',
 'Ich habe das Buch abgegeben, wie es sich gehört. Der Schreiber war sehr freundlich. In der Bucht brennt wieder kein Licht.':'I handed in the book, as one should. The scribe was very friendly. The light in the bay has gone out again.',
 'Es war die einzige Abschrift.':'It was the only copy.',
 'Ich habe heute mit einem Inquisitor Tee getrunken, viel Unsinn geredet und eine Tür nicht gesehen. Das Siegel war kalt. Ich habe trotzdem nichts gesagt.':'Today I had tea with an inquisitor, talked a great deal of nonsense and failed to notice a door. The seal was cold. I said nothing anyway.',
 'Eine der Mäuse heißt Momme. Sie betrügt beim Kartenspiel.':'One of the mice is called Momme. She cheats at cards.',
 'Hinter der Tür waren Schatten. Ich habe es gemeldet. Der Graf hat keinen Witz gemacht.':'There were shadows behind the door. I reported it. The count didn’t make a joke.',
 'Sie war sechs. Sie hatte Husten.':'She was six. She had a cough.'
});
