// Sunseal · Die Saat der Nacht: Der Orden erschafft die echten Schatten mit Absicht, der König bezahlt dafür
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach fraktion.js, vor start.js).
/* Lore (David, 21.12.2026): Jede Säuberung lässt Tote zurück, um die keiner weint. Der Orden verbietet Gräber und Namen,
   damit aus ihnen echte Schatten werden. Die Angst davor rechtfertigt den nächsten Feldzug. Severus weiß es und zahlt
   aus der Kriegskasse, die leeren Dörfer bekommen seine Siedler. Aurelian plant, Magnus führt aus. Livia bleibt die Herrin dieser Toten. */

Object.assign(RISS_K,{
 saat:'Keine Gräber. Keine Namen. Damit die Nacht hungrig bleibt.',
 kasse:'Tausend Gold für jedes leere Dorf. Weidenau hatte einen Preis.'
});

/* ---------- Das schwarze Buch im Archiv ---------- */
async function saatBuch(){
  const f=S.flags;
  if(f.saatbuch)return Nar('Das schwarze Buch. Kael will es nicht noch einmal aufschlagen.');
  f.saatbuch=1;
  await Nar('Hinter dem letzten Regal liegt ein Buch in schwarzem Leder. Auf dem Deckel: „Die Saat der Nacht. Nur für die Augen des Hohepriesters.“');
  await Nar('„Erstens: Nach jeder Reinigung keine Gräber. Keine Namen. Die Toten bleiben, wo sie gefallen sind.“');
  await Nar('„Zweitens: Wer um sie weint, ist verdächtig. Wer sie begräbt, ist Ketzer.“');
  await Nar('„Drittens: Wo keiner weint, kommt die Nacht. Die Nacht treibt die Grenzlande in die Arme des Ordens. Jede Angst ist ein neuer Feldzug.“');
  if(has('lyra'))await Ly('Sie machen die Schatten selbst. Kael. Sie machen sie selbst.');
  if(has('cassian'))await say('Cassian','Das... das kann eine Fälschung sein. Die Dämmerung fälscht ständig Bücher.');
  if(has('brann'))await Br('In Kessel durfte keiner die Toten holen. Drei Tage lang. Ich dachte, die hatten einfach Angst vor der Glut.');
  if(S.seal){await K('Das ist eine Lüge. Das muss eine Lüge sein.');await addRiss('saat')}
  else await K('Jede Nacht, in der wir Schatten gejagt haben, haben wir neue gemacht.');
  save();
}
/* ---------- Der Brief im Thronsaal ---------- */
async function saatBrief(){
  const f=S.flags;
  if(f.kasse)return Nar('Der Seitentisch ist leer. Jemand hat den Brief weggeräumt.');
  f.kasse=1;
  await Nar('Auf einem Seitentisch liegt ein Brief mit dem goldenen Sonnensiegel des Königs. Er ist an Aurelian gerichtet.');
  await Nar('„Für jedes geleerte Dorf zahlt die Krone tausend Gold aus der Kriegskasse. Jeder Schatten ist ein Morgen Land für meine Siedler.“');
  await Nar('„Sorgt dafür, dass die Nacht hungrig bleibt. Ein Volk, das sich fürchtet, fragt nicht, wem die Felder gehören. – S.“');
  if(has('cassian'))await say('Cassian','Der König... Ich habe ihm Treue geschworen. Auf diese Hand.');
  if(S.seal){await K('Tausend Gold. Für Weidenau auch?');await addRiss('kasse')}
  else await K('Tausend Gold für Weidenau. So viel waren sie ihm wert.');
  save();
}

/* ---------- Aurelian und Magnus gestehen ---------- */
async function saatAurelian(){
  const f=S.flags;
  if(f.saatbuch||f.kasse){
    await K(f.saatbuch?'Ich habe dein schwarzes Buch gelesen. Die Saat der Nacht.':'Ich habe den Brief des Königs gelesen. Tausend Gold für jedes leere Dorf.');
    await say('Aurelian','Dann weißt du es also. Gut. Dann muss ich nicht mehr lügen.')}
  else await K('Und die echten Schatten? Die in der Nacht?');
  await say('Aurelian','Die echten Schatten machen wir selbst, Kael. Tote ohne Namen, ohne Grab. Die Nacht nimmt sie gern.');
  await say('Aurelian','Und wenn die Nacht hungrig ist, betet das Volk zum Licht. Der König zahlt, der Orden reinigt, die Siedler kommen. So wächst ein Reich.');
  if(has('lyra'))await Ly('Ihr füttert die Dunkelheit, damit man euch braucht.');
  await say('Aurelian','Jemand muss es tun. Ohne Angst gibt es keinen Glauben.');
}
{const alt=magnusLivia;magnusLivia=async function(){
  await alt();
  await say('Feldherr Magnus','Als ich sie sah, wusste ich: Die Nacht nimmt nur, was man ihr lässt. Also haben wir ihr gegeben. Dorf um Dorf.');
  await say('Feldherr Magnus','Keine Gräber, keine Namen. Aurelian hat es aufgeschrieben, der König hat es bezahlt. Und ich habe die Befehle gegeben.');
  await K('Du hast meine Mutter zu dem gemacht, was sie ist. Mit jedem Toten, den du ihr geschickt hast.');
  await say('Feldherr Magnus','...Ja.');
}}
// Im Wandel-Ende bekommen die Toten Namen
{const alt=endeLivia;endeLivia=async function(art){
  await alt(art);
  if(art==='wandel')await Nar('Kael ließ in jedem leeren Dorf Gräber anlegen. Mit Namen. Die Nächte in den Grenzlanden wurden ruhiger.');
  if(art==='urteil'&&S.flags.kasse)await Nar('Den Brief des Königs schlug Kael an das Tor von Aurenhall. Tausend Gold für jedes leere Dorf. Jeder konnte ihn lesen.');
}}

/* ---------- Figuren und Hinweise ---------- */
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt(),f=S.flags;
  if(S.map==='archiv'&&f.archiv&&S.chap>=3)a.push({id:'saatbuch',x:5,y:1,item:!f.saatbuch,spot:!!f.saatbuch,talk:saatBuch});
  if(S.map==='thron'&&S.chap>=3)a.push({id:'saatbrief',x:16,y:2,item:!f.kasse,spot:!!f.kasse,talk:saatBrief});
  return a;
}}
{const alt=fqSide;fqSide=function(){
  const s=alt(),f=S&&S.flags;if(!f||f.endB)return s;
  if(S.chap>=3&&f.archiv&&!f.saatbuch)s.push(nz('saatbuch','Im Archiv unter der Kathedrale liegt hinten links ein schwarzes Buch, das niemand lesen darf.',archivZiel('saatbuch')));
  if(S.chap>=3&&!f.kasse)s.push(nz('kasse','Im Thronsaal von Aurenhall liegt ein Brief des Königs auf dem Seitentisch.',{map:'thron',id:'saatbrief'}));
  return s;
}}

TB.push(
 {k:'saatbuch',w:f=>f.saatbuch,n:'Die Saat der Nacht',t:[
  'Im Archiv lag ein Buch, das behauptet, der Orden lasse die Toten absichtlich ohne Grab. Die Dämmerung fälscht solche Bücher. Ich habe es zugeschlagen.',
  'Die Saat der Nacht: keine Gräber, keine Namen. Wo keiner weint, kommt die Nacht. Ich habe das Buch zugeschlagen. Die Worte bleiben.',
  'Der Orden macht die Schatten selbst. Jede Säuberung sät die nächste Nacht. Und ich war der Bauer.']},
 {k:'kasse',w:f=>f.kasse,n:'Tausend Gold',t:[
  'Ein Brief des Königs an Aurelian. Tausend Gold für jedes geleerte Dorf. Gewiss geht es um Wiederaufbau.',
  'Tausend Gold für jedes leere Dorf. Der König bezahlt den Orden dafür, dass die Grenzlande leer werden.']}
);

Object.assign(I18N_D,{
 'Keine Gräber. Keine Namen. Damit die Nacht hungrig bleibt.':'No graves. No names. So the night stays hungry.',
 'Tausend Gold für jedes leere Dorf. Weidenau hatte einen Preis.':'A thousand gold for every empty village. Weidenau had a price.',
 'Das schwarze Buch. Kael will es nicht noch einmal aufschlagen.':'The black book. Kael doesn’t want to open it again.',
 'Hinter dem letzten Regal liegt ein Buch in schwarzem Leder. Auf dem Deckel: „Die Saat der Nacht. Nur für die Augen des Hohepriesters.“':'Behind the last shelf lies a book bound in black leather. On the cover: “The Sowing of the Night. For the High Priest’s eyes only.”',
 '„Erstens: Nach jeder Reinigung keine Gräber. Keine Namen. Die Toten bleiben, wo sie gefallen sind.“':'“First: after every cleansing, no graves. No names. The dead stay where they fell.”',
 '„Zweitens: Wer um sie weint, ist verdächtig. Wer sie begräbt, ist Ketzer.“':'“Second: whoever mourns them is suspect. Whoever buries them is a heretic.”',
 '„Drittens: Wo keiner weint, kommt die Nacht. Die Nacht treibt die Grenzlande in die Arme des Ordens. Jede Angst ist ein neuer Feldzug.“':'“Third: where no one mourns, the night comes. The night drives the borderlands into the Order’s arms. Every fear is a new campaign.”',
 'Sie machen die Schatten selbst. Kael. Sie machen sie selbst.':'They make the shadows themselves. Kael. They make them themselves.',
 'Das... das kann eine Fälschung sein. Die Dämmerung fälscht ständig Bücher.':'That... that could be a forgery. The Dusk forges books all the time.',
 'In Kessel durfte keiner die Toten holen. Drei Tage lang. Ich dachte, die hatten einfach Angst vor der Glut.':'In Kessel nobody was allowed to fetch the dead. For three days. I thought they were just afraid of the embers.',
 'Das ist eine Lüge. Das muss eine Lüge sein.':'That’s a lie. It has to be a lie.',
 'Jede Nacht, in der wir Schatten gejagt haben, haben wir neue gemacht.':'Every night we hunted shadows, we made new ones.',
 'Der Seitentisch ist leer. Jemand hat den Brief weggeräumt.':'The side table is empty. Someone has cleared the letter away.',
 'Auf einem Seitentisch liegt ein Brief mit dem goldenen Sonnensiegel des Königs. Er ist an Aurelian gerichtet.':'On a side table lies a letter bearing the King’s golden sun seal. It is addressed to Aurelian.',
 '„Für jedes geleerte Dorf zahlt die Krone tausend Gold aus der Kriegskasse. Jeder Schatten ist ein Morgen Land für meine Siedler.“':'“For every emptied village the Crown pays a thousand gold from the war chest. Every shadow is an acre of land for my settlers.”',
 '„Sorgt dafür, dass die Nacht hungrig bleibt. Ein Volk, das sich fürchtet, fragt nicht, wem die Felder gehören. – S.“':'“See to it that the night stays hungry. A frightened people doesn’t ask who owns the fields. – S.”',
 'Der König... Ich habe ihm Treue geschworen. Auf diese Hand.':'The King... I swore loyalty to him. On this hand.',
 'Tausend Gold. Für Weidenau auch?':'A thousand gold. For Weidenau too?',
 'Tausend Gold für Weidenau. So viel waren sie ihm wert.':'A thousand gold for Weidenau. That’s what they were worth to him.',
 'Ich habe dein schwarzes Buch gelesen. Die Saat der Nacht.':'I read your black book. The Sowing of the Night.',
 'Ich habe den Brief des Königs gelesen. Tausend Gold für jedes leere Dorf.':'I read the King’s letter. A thousand gold for every empty village.',
 'Dann weißt du es also. Gut. Dann muss ich nicht mehr lügen.':'So you know. Good. Then I needn’t lie any more.',
 'Und die echten Schatten? Die in der Nacht?':'And the real shadows? The ones at night?',
 'Die echten Schatten machen wir selbst, Kael. Tote ohne Namen, ohne Grab. Die Nacht nimmt sie gern.':'We make the real shadows ourselves, Kael. Dead without names, without graves. The night takes them gladly.',
 'Und wenn die Nacht hungrig ist, betet das Volk zum Licht. Der König zahlt, der Orden reinigt, die Siedler kommen. So wächst ein Reich.':'And when the night is hungry, the people pray to the Light. The King pays, the Order cleanses, the settlers come. That is how a kingdom grows.',
 'Ihr füttert die Dunkelheit, damit man euch braucht.':'You feed the darkness so that people need you.',
 'Jemand muss es tun. Ohne Angst gibt es keinen Glauben.':'Someone has to. Without fear there is no faith.',
 'Als ich sie sah, wusste ich: Die Nacht nimmt nur, was man ihr lässt. Also haben wir ihr gegeben. Dorf um Dorf.':'When I saw her, I knew: the night only takes what it is left. So we gave it. Village after village.',
 'Keine Gräber, keine Namen. Aurelian hat es aufgeschrieben, der König hat es bezahlt. Und ich habe die Befehle gegeben.':'No graves, no names. Aurelian wrote it down, the King paid for it. And I gave the orders.',
 'Du hast meine Mutter zu dem gemacht, was sie ist. Mit jedem Toten, den du ihr geschickt hast.':'You made my mother what she is. With every dead soul you sent her.',
 'Kael ließ in jedem leeren Dorf Gräber anlegen. Mit Namen. Die Nächte in den Grenzlanden wurden ruhiger.':'Kael had graves dug in every empty village. With names. The nights in the borderlands grew quieter.',
 'Den Brief des Königs schlug Kael an das Tor von Aurenhall. Tausend Gold für jedes leere Dorf. Jeder konnte ihn lesen.':'Kael nailed the King’s letter to the gate of Aurenhall. A thousand gold for every empty village. Everyone could read it.',
 'Im Archiv unter der Kathedrale liegt hinten links ein schwarzes Buch, das niemand lesen darf.':'In the archive under the cathedral, at the back on the left, lies a black book nobody may read.',
 'Im Thronsaal von Aurenhall liegt ein Brief des Königs auf dem Seitentisch.':'In the throne room of Aurenhall, a letter from the King lies on the side table.',
 'Die Saat der Nacht':'The Sowing of the Night','Tausend Gold':'A Thousand Gold',
 'Im Archiv lag ein Buch, das behauptet, der Orden lasse die Toten absichtlich ohne Grab. Die Dämmerung fälscht solche Bücher. Ich habe es zugeschlagen.':'In the archive lay a book claiming the Order leaves the dead unburied on purpose. The Dusk forges books like that. I shut it.',
 'Die Saat der Nacht: keine Gräber, keine Namen. Wo keiner weint, kommt die Nacht. Ich habe das Buch zugeschlagen. Die Worte bleiben.':'The Sowing of the Night: no graves, no names. Where no one mourns, the night comes. I shut the book. The words stay.',
 'Der Orden macht die Schatten selbst. Jede Säuberung sät die nächste Nacht. Und ich war der Bauer.':'The Order makes the shadows itself. Every purge sows the next night. And I was the farmer.',
 'Ein Brief des Königs an Aurelian. Tausend Gold für jedes geleerte Dorf. Gewiss geht es um Wiederaufbau.':'A letter from the King to Aurelian. A thousand gold for every emptied village. Surely it’s for rebuilding.',
 'Tausend Gold für jedes leere Dorf. Der König bezahlt den Orden dafür, dass die Grenzlande leer werden.':'A thousand gold for every empty village. The King pays the Order to empty the borderlands.'
});
