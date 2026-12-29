// Sunseal · „Der Punkt“ und „Falsch herum“: Tareks Geständnis am Lagerfeuer und Magnus' offene Marschbefehle
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach biss.js, vor start.js).
/* Der Punkt: einmal am Lagerfeuer nach Kapitel 7, ohne Siegel und mit Tarek in der Gruppe. „Der Biss“ geht vor, die Nacht vor Aurenhall folgt danach.
   Falsch herum: in der Kathedrale nach dem Kampf gegen Magnus, mit Tarek. An der Feuerschale (rastMagnus in js/atempause.js) oder wenn man Magnus anspricht.
   S.flags.pkT: 1 = Tarek hat gestanden · pkTW: Kaels Antwort (1 die Kleinen leben, 2 du hättest es sagen müssen)
   S.flags.pkM: 1 = Magnus hat geantwortet · pkMW: Kaels Antwort (0 geschwiegen, 1 gerettet, 2 zu wenig) */

/* ---------- Texte ---------- */
// Wer hat das Notizbuch? Kael aus Jorins Stall, sonst Tarek. Liegt es dort noch, hat Tarek es selbst wieder geholt und gibt es Kael am Ende.
const pkBuch=()=>!!S.flags.ttBuchGelesen,pkStall=()=>!!S.flags.tarek_buch&&!pkBuch();
szNeu({
 pkT1:[['','Das Feuer ist fast aus. Kael blättert in Tareks Notizbuch. Tarek sieht zu und sagt nichts.','The fire has almost gone out. Kael is leafing through Tarek’s notebook. Tarek watches and says nothing.',pkBuch],
  ['','Das Feuer ist fast aus. Tarek hat sein Notizbuch auf den Knien. Er schreibt nicht, er liest.','The fire has almost gone out. Tarek has his notebook on his knees. He isn’t writing. He is reading.',()=>!pkBuch()],
  ['K','Neben manchen Namen ist ein Punkt. Nur rechts, bei den Toten.','There’s a dot next to some of the names. Only on the right, with the dead.'],
  ['Tarek','Kein Punkt heißt, ich kam zu spät. Ein Punkt heißt, ich war da.','No dot means I came too late. A dot means I was there.'],
  ['','Kael zählt die Punkte. Bei neun ist die Seite noch nicht zu Ende.','Kael counts the dots. At nine, there is still more of the page to go.'],
  ['K','Woher wusstest du immer, wohin wir reiten?','How did you always know where we were headed?'],
  ['Tarek','Aus Magnus’ Zelt am Grenzweg. Die Marschbefehle lagen auf dem Feldtisch, immer am letzten Abend. Ich war sein Knappe. Ich weiß, wie man da hineinkommt.','From Magnus’s tent on the Border Road. The marching orders lay on his camp table, always on the last evening. I was his squire. I know how to get in there.'],
  ['K','Magnus lässt Befehle herumliegen?','Magnus leaves orders lying around?'],
  ['Tarek','Mit Papier war er schon immer nachlässig.','He was always careless with paper.'],
  ['','Kael blättert zurück bis Weidenau.','Kael leafs back to Weidenau.',pkBuch],['','Tarek blättert zurück bis Weidenau.','Tarek leafs back to Weidenau.',()=>!pkBuch()],
  ['Tarek','Die meisten sind noch in der Nacht losgegangen. Am Morgen standen drei Kleine in der Mühle, und über dem Grenzweg hing schon Staub.','Most of them set out while it was still night. In the morning there were three little ones in the mill, and dust was already hanging over the Border Road.'],
  ['Tarek','Und drei Große. Merle, Eike, Klara.','And three big ones. Merle, Eike, Klara.'],
  ['K','Ich habe sie in den Stein geritzt.','I carved them into the stone.',()=>!!S.flags.k6n_muehle],
  ['K','Auf dem Anger stehen noch leere Steine.','There are still blank stones on the green.',()=>!!S.flags.k6End&&!S.flags.k6n_muehle],
  ['Tarek','Dann gehören drei davon ihnen.','Then three of them are theirs.',()=>!!S.flags.k6End&&!S.flags.k6n_muehle],
  ['K','Drei Schatten, nebeneinander. Sie sind einfach stehen geblieben. Ich habe nie verstanden, warum.','Three shadows, side by side. They just stood there. I never understood why.'],
  ['Tarek','Weil ich sie darum gebeten habe.','Because I asked them to.'],
  ['','Ein Scheit rutscht in die Glut. Tarek lässt es liegen.','A log slides into the embers. Tarek leaves it there.'],
  ['Tarek','Mit drei Kleinen ist man langsam. Jemand musste euch aufhalten, bis wir am Wald sind. Ich habe gesagt: Nur kurz. Dann komme ich zurück und hole euch.','You’re slow with three little ones. Somebody had to hold you up until we reached the woods. I said: Just for a moment. Then I’ll come back and get you.'],
  ['K','Und du bist nicht mehr rechtzeitig gekommen.','And you didn’t make it back in time.'],
  ['Tarek','Ich bin gar nicht gekommen. Ich wusste es schon, als ich es gesagt habe.','I didn’t come back at all. I knew that even as I said it.'],
  ['Tarek','Merle hatte die Schuhe schon an. Sie hat gefragt, ob sie sie anlassen soll. Ich habe Ja gesagt.','Merle already had her shoes on. She asked if she should keep them on. I said yes.'],
  ['','Lange sagt keiner etwas.','For a long time, neither of them speaks.'],
  ['K','Getötet habe ich sie.','I’m the one who killed them.'],
  ['Tarek','Ja. Und ich habe sie dir in den Weg gestellt. Das eine macht das andere nicht kleiner.','Yes. And I put them in your way. The one doesn’t make the other any smaller.']],
 pkTa:[['Tarek','Ja. Am Waldrand haben sie gefragt, wann Merle nachkommt. Ich habe gesagt: Bald.','Yes. At the edge of the woods, they asked when Merle was coming. I said: Soon.']],
 pkTb:[['Tarek','Dann wären sie vielleicht gelaufen. Und die Kleinen hätten es nicht bis zum Wald geschafft. Das wusste ich auch. Darum habe ich es nicht gesagt.','Then they might have run. And the little ones wouldn’t have made it to the woods. I knew that, too. That’s why I didn’t tell them.']],
 pkT2:[['K','Wer weiß davon?','Who knows about this?'],['Tarek','Du.','You.'],
  ['','Kael streckt die Hand nach dem Stift aus. Neben den Punkt hinter Merles Namen passt gerade noch eine Zeile.','Kael reaches for the pencil. Beside the dot after Merle’s name, there is just enough room for one line.'],
  ['','„Sie hatte die Schuhe schon an.“','“She already had her shoes on.”'],
  ['','Tarek liest es zweimal. Dann legt er Holz nach, obwohl es bald hell wird.','Tarek reads it twice. Then he puts more wood on the fire, though it will be light soon.']],
 pkT3:[['','Das Notizbuch gibt er Kael. Auf der letzten Seite steht ohnehin: „Für Kael. Falls du irgendwann hinsehen willst.“','He gives the notebook to Kael. The last page says so anyway: “For Kael. In case you ever want to look.”']],

 pkM1:[['Tarek','Eine Frage habe ich noch.','I have one more question.'],
  ['','Er geht zu Magnus hinüber. Magnus dreht sein Siegel in den Händen und sieht nicht auf.','He walks over to Magnus. Magnus turns his seal over in his hands and does not look up.'],
  ['Tarek','Euer Zelt am Grenzweg, Herr. Die Marschbefehle auf dem Tisch. Ich habe sie gelesen. Jahrelang.','Your tent on the Border Road, my lord. The marching orders on the table. I read them. For years.'],
  ['Feldherr Magnus','Du hast sie immer falsch herum zurückgelegt.','You always put them back the wrong way around.'],
  ['','Tarek öffnet den Mund. Es kommt nichts.','Tarek opens his mouth. Nothing comes out.'],
  ['Feldherr Magnus','Mein Schreiber wollte eine Truhe mit Schloss. Ich habe ihm gesagt, ich verliere nur den Schlüssel.','My clerk wanted a chest with a lock. I told him I’d only lose the key.'],
  ['Tarek','Und die Wache? Vor dem Zelt stand nie eine.','And the guard? There was never one outside the tent.'],
  ['Feldherr Magnus','Die habe ich mitgenommen. Ich bin abends spazieren gegangen. Eine Stunde, bei jedem Wetter.','I took him with me. I went for a walk in the evenings. One hour, whatever the weather.'],
  ['K','Du hast ihm den Vorsprung gegeben.','You gave him his head start.'],
  ['Feldherr Magnus','Ich habe Papier liegen lassen. Mehr habe ich mir selbst nie eingestanden.','I left some paper lying around. I never admitted more than that, even to myself.'],
  ['','Tareks Stimme ist ganz leise.','Tarek’s voice is very quiet.'],
  ['Tarek','Immer erst am letzten Abend. Warum nicht drei Tage früher?','Always on the last evening. Why not three days sooner?'],
  ['Feldherr Magnus','Dann wären die Dörfer leer gewesen. Das hätte jemand gemerkt.','Then the villages would have been empty. Somebody would have noticed.'],
  ['','Kael reicht Tarek das Notizbuch. Tarek schlägt es auf und legt es vor Magnus auf den Marmor. Die rechte Seite.','Kael hands Tarek the notebook. Tarek opens it and lays it on the marble in front of Magnus. The right-hand page.',pkBuch],
  ['','Tarek schlägt das Notizbuch auf und legt es vor Magnus auf den Marmor. Die rechte Seite.','Tarek opens the notebook and lays it on the marble in front of Magnus. The right-hand page.',()=>!pkBuch()],
  ['Tarek','Lest.','Read.'],
  ['','Vorhin hat Magnus nur auf die Spalte gestarrt. Jetzt liest er. Seine Lippen bewegen sich bei jedem Namen. Bei Merle hält er an.','Earlier, Magnus only stared at the column. Now he reads. His lips move with every name. At Merle, he stops.',()=>!!S.flags.ttMagnus],
  ['','Magnus liest. Seine Lippen bewegen sich bei jedem Namen. Bei Merle hält er an.','Magnus reads. His lips move with every name. At Merle, he stops.',()=>!S.flags.ttMagnus],
  ['Feldherr Magnus','Was bedeutet der Punkt?','What does the dot mean?'],
  ['Tarek','Dass ich da war. Dass ich aussuchen musste.','That I was there. That I had to choose.'],
  ['Feldherr Magnus','Dann fehlt neben jedem noch einer. Für mich.','Then there’s one missing beside every name. For me.'],
  ['Tarek','Nein, Herr. Ihr wart nie da.','No, my lord. You were never there.']],
 pkMa:[['Feldherr Magnus','Er hat Menschen gerettet. Ich war spazieren.','He saved people. I went for a walk.']],
 pkMb:[['Feldherr Magnus','Das wusste ich. Jeden Abend, auf dem Rückweg.','I knew that. Every evening, on the way back.']],
 pkMC:[['Cassian','„Ein Siegelträger, der zweifelt, ist schon tot.“ Das habe ich von Euch, Feldherr.','“A seal bearer who doubts is already dead.” I learned that from you, Lord Marshal.'],
  ['Feldherr Magnus','Ja.','Yes.'],['Cassian','Wie nennt Ihr dann das mit dem Zelt?','Then what do you call that business with the tent?'],
  ['','Magnus sucht nach einem Wort. Es dauert zu lange.','Magnus searches for a word. It takes him too long.'],
  ['Cassian','Ich habe Euch geglaubt. Ich dachte, nur mir geht es so.','I believed you. I thought I was the only one.'],
  ['Cassian','Emil hat Gesichter gesehen und wollte es mir sagen. Ich habe ihm den Mund verboten.','Emil saw faces and tried to tell me. I told him to be quiet.',()=>!!(S.pq&&S.pq.cassian===2)],
  ['Feldherr Magnus','Ich hätte es dir sagen müssen.','I should have told you.'],['Cassian','Ja. Das hättet Ihr.','Yes. You should have.']],
 pkM2:[['','Tarek hebt das Notizbuch auf. Er wischt den Staub vom Einband, sorgfältiger als nötig.','Tarek picks up the notebook. He wipes the dust from the cover, more carefully than he needs to.'],
  ['Tarek','Ich dachte immer, ich wäre ein guter Dieb.','I always thought I was a good thief.'],['Feldherr Magnus','Du warst ein furchtbarer Dieb.','You were a terrible thief.'],
  ['','Tarek lacht nicht. Aber er bleibt noch einen Moment stehen, bevor er geht.','Tarek doesn’t laugh. But he stands there a moment longer before he goes.']]
});
Object.assign(I18N_D,{'Tarek sieht Kael nicht an.':'Tarek does not look at Kael.','„Die drei Kleinen leben.“':'“The three little ones are alive.”','„Du hättest es ihnen sagen müssen.“':'“You should have told them.”',
 'Magnus sieht von der Seite auf.':'Magnus looks up from the page.','„Es hat Menschen gerettet.“':'“It saved people.”','„Es war zu wenig.“':'“It wasn’t enough.”'});

/* ---------- Der Punkt: am Lagerfeuer ---------- */
// Dieselbe Zeit wie „Der Biss“, nur mit Tarek
const pkBereit=()=>feuerZeit()&&!S.flags.pkT&&has('tarek');
async function pkTarek(){
  const f=S.flags,stall=pkStall();
  await feuerNacht();
  await sz('pkT1');
  const r=await ask('Tarek sieht Kael nicht an.',['„Die drei Kleinen leben.“','„Du hättest es ihnen sagen müssen.“']);
  await sz(r===1?'pkTb':'pkTa');await sz('pkT2');
  if(stall){await sz('pkT3');f.ttBuchGelesen=1;addMemo('tbuch')}
  f.pkTW=r===1?2:1;f.pkT=1;save();
}
{const alt=seranaFeuer;seranaFeuer=async function(){
  if(await alt())return true;
  if(!pkBereit())return false;
  await pkTarek();return true}}

/* ---------- Falsch herum: nach dem Kampf gegen Magnus ---------- */
async function pkMagnus(){
  const f=S.flags;if(f.pkM||!has('tarek'))return false;
  await Ta('Jahrelang habe ich mir ausgemalt, was ich ihm sage. Und dann waren es Äpfel.');
  await sz('pkM1');
  let w=0;
  // Wer Magnus nach dem Kampf mit Schweigen gestraft hat, schweigt auch hier
  if(f.magnusW!==3){w=1+Math.max(0,await ask('Magnus sieht von der Seite auf.',['„Es hat Menschen gerettet.“','„Es war zu wenig.“']));await sz(w===2?'pkMb':'pkMa')}
  if(has('cassian'))await sz('pkMC');
  await sz('pkM2');
  f.pkMW=w;f.pkM=1;save();return true;
}

/* ---------- Notizbuch und Tagebuch ---------- */
{const m=MEMO.tbuch,b=m.b,neu=b+' Neben Merles Namen steht eine Zeile in Kaels Schrift.';
 Object.defineProperty(m,'b',{enumerable:true,configurable:true,get:()=>S&&S.flags&&S.flags.pkT?neu:b});
 const t1='Merle, Eike und Klara sind stehen geblieben, weil Tarek sie darum gebeten hat. Er wusste, dass er nicht zurückkommt. Außer mir weiß es niemand.',
 t2='Magnus ist jeden Abend eine Stunde spazieren gegangen, damit jemand seine Befehle lesen kann. Er hat es sich nie eingestanden. Tarek hat ihm die Namen hingelegt.';
 TB.push({k:'pkT',w:f=>f.pkT,n:'Der Punkt',t:[t1]},{k:'pkM',w:f=>f.pkM,n:'Falsch herum',t:[t2]});
 Object.assign(I18N_D,{'Der Punkt':'The Dot',[t1]:'Merle, Eike and Klara stood their ground because Tarek asked them to. He knew he wasn’t coming back. Nobody knows but me.',
  'Falsch herum':'The Wrong Way Around',[t2]:'Every evening, Magnus went for an hour’s walk so that somebody could read his orders. He never admitted it to himself. Tarek laid the names in front of him.'});
 I18N_D[neu]=(I18N_D[b]||'')+' Beside Merle’s name is a line in Kael’s handwriting.'}
