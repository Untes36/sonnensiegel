// Sunseal · „Der Biss“: Lyra gesteht am Lagerfeuer, dass sie einen Ritter verbunden hat, den ein Kind gebissen hatte
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach riegel.js, vor start.js).
/* Einmal am Lagerfeuer nach Kapitel 7, ohne Siegel und nur mit Lyra in der Gruppe. Die Szene kommt vor der Nacht vor Aurenhall;
   die folgt dann beim nächsten Rasten oder vor den Mauern. Lyras Siegel verhüllte nur Menschen, darum konnte sie die Wunde sehen.
   S.flags.biss: 1 = die Perle hängt an der Gebetskette, 2 = an einem Faden (Mutter Oda nie besucht) · S.flags.bissW: Kaels Antwort (1 nicht gewusst, 2 gewusst) */

/* ---------- Texte ---------- */
const bsKette=()=>S.memo.includes('gebet');
szNeu({
 bs1:[['','Das Feuer ist klein. Die anderen schlafen. Lyra wäscht Binden aus.','The fire is small. The others are asleep. Lyra is washing bandages.',()=>S.party.length>2],
  ['','Das Feuer ist klein. Lyra wäscht Binden aus.','The fire is small. Lyra is washing bandages.',()=>S.party.length<3],
  ['K','Die sind sauber.','Those are clean.'],['Lyra','Ich weiß.','I know.'],
  ['','Sie wringt die Binde aus und taucht sie wieder ein.','She wrings out the bandage and dips it in again.'],
  ['Lyra','In meinem ersten Winter in Aurenhall lag ein Ritter im Spital. Eckart. Er hatte eine Wunde am Arm, nicht tief.','My first winter in Aurenhall, there was a knight in the infirmary. Eckart. He had a wound on his arm. Not a deep one.'],
  ['K','Von einem Schatten?','From a shadow?'],['Lyra','Von einem kleinen, hat er gesagt. Er hat dabei gelacht.','A little one, he said. He laughed when he said it.'],
  ['','Lyra legt zwei Finger auf ihren Unterarm, als wäre die Stelle dort.','Lyra lays two fingers on her forearm, as if the mark were there.'],
  ['Lyra','Es war ein Biss. Ein ganz kleiner Bogen. Und vorn war eine Lücke.','It was a bite. A very small curve. And there was a gap at the front.'],['K','Eine Lücke?','A gap?'],
  ['Lyra','Da haben zwei Zähne gefehlt. Ich habe im Kloster jeden Winter Kinder gepflegt, Kael. Ich weiß, wie alt man ist, wenn die fehlen.','Two teeth were missing. I nursed children at the monastery every winter, Kael. I know how old you are when you lose those.'],
  ['','Ein Ast bricht in der Glut. Keiner von beiden sieht hin.','A branch snaps in the embers. Neither of them looks.'],
  ['Lyra','Das Siegel hat mir die Menschen versteckt. Den Biss hat es mir gezeigt.','The seal hid the people from me. It let me see the bite.'],['K','Was hast du getan?','What did you do?'],
  ['Lyra','Ich habe ihn ausgewaschen und verbunden. Und dann habe ich Eckart geraten, beim nächsten Mal Leder unter dem Ärmel zu tragen.','I washed it and bandaged it. And then I told Eckart to wear leather under his sleeve next time.'],
  ['','Das Wasser im Eimer ist längst kalt.','The water in the bucket went cold long ago.'],['Lyra','Beim nächsten Mal. Das habe ich gesagt.','Next time. That’s what I said.'],
  ['K','Und er ist wieder losgeritten.','And he rode out again.'],
  ['Lyra','Nach vier Tagen. Er kam ohne einen Kratzer zurück und hat mir einen Topf Honig mitgebracht. Zum Dank. Auf dem Deckel stand ein Name.','Four days later. He came back without a scratch and brought me a pot of honey. As a thank-you. There was a name on the lid.'],
  ['K','Welcher?','What name?'],['Lyra','Ich habe ihn mir nicht gemerkt. Den Honig habe ich gegessen.','I didn’t remember it. The honey, I ate.'],
  ['Lyra','Danach habe ich mir eingeredet, dass es Kranke sind. Kranke kann man heilen. Darum habe ich am ersten Tag nach einem Heilmittel gefragt, weißt du noch?','After that I talked myself into believing they were sick. Sick people can be healed. That’s why I asked about a cure on the very first day, remember?'],
  ['K','Es war nicht nur Eckart.','It wasn’t only Eckart.'],
  ['Lyra','Nein. Und ich weiß nicht, wie viele es waren. Für jedes kranke Kind im Kloster habe ich eine Perle aufgezogen. Für die Ritter nie. Ich dachte, das ist nur Arbeit.','No. And I don’t know how many there were. I strung a bead for every sick child at the monastery. Never for the knights. I thought that was just work.'],
  ['K','Aurelian weiß die Zahl noch. Nur die Gesichter nicht mehr.','Aurelian still knows the number. Just not the faces.',()=>rbHat(8)],
  ['Lyra','Bei mir ist es umgekehrt. Die Zahl weiß ich nicht. Aber den Biss könnte ich dir aufzeichnen.','With me it’s the other way around. I don’t know the number. But I could draw you that bite.',()=>rbHat(8)],
  ['K','Mich hast du auch geheilt. In Weidenau.','You healed me, too. In Weidenau.'],
  ['Lyra','Jedes Mal, wenn du gewankt hast. Ich stand hinter dir und habe dich wieder aufgerichtet. Und du bist weitergegangen.','Every time you swayed. I stood behind you and got you back on your feet. And you kept going.']],
 bsNein:[['Lyra','Doch. Einen Atemzug lang. Dann habe ich nach der Binde gegriffen.','I did. For the space of a breath. Then I reached for the bandage.']],
 bsJa:[['Lyra','Einen Atemzug lang. Dann habe ich nach der Binde gegriffen.','For the space of a breath. Then I reached for the bandage.'],
  ['Lyra','...Danke. Jeder andere hätte Nein gesagt.','...Thank you. Anyone else would have said no.']],
 bs2:[['Lyra','Ich war so wütend auf dich, weil du nicht hinsehen wolltest. Ich wusste ja, wie das geht.','I was so angry with you for refusing to look. I knew how that’s done, after all.'],
  ['Lyra','Das ändert nichts zwischen uns. Ich wollte nur, dass du weißt, wer neben dir sitzt.','This doesn’t change anything between us. I just wanted you to know who’s sitting next to you.'],
  ['','Kael nimmt ein Stück Feuerholz und ein Messer. Es dauert lange. Am Ende liegt da eine Perle, schief und viel zu groß.','Kael picks up a piece of firewood and a knife. It takes a long time. In the end there is a bead, crooked and much too big.'],
  ['K','Für das Kind mit der Zahnlücke.','For the child with the missing teeth.'],
  ['','Lyra zieht sie auf ihre Gebetskette. Zwischen den glatten Perlen sieht man sie sofort.','Lyra strings it onto her prayer beads. Among the smooth ones, it stands out at once.',bsKette],
  ['','Lyra zieht einen Faden aus der Binde und fädelt sie auf. Sie hängt ganz allein daran.','Lyra pulls a thread from the bandage and strings the bead on it. It hangs there all alone.',()=>!bsKette()],
  ['Lyra','Sie ist schief.','It’s crooked.'],['K','Ich übe noch.','I’m still practicing.'],['Lyra','Dann üb. Wir brauchen mehr davon.','Then practice. We’re going to need more of them.']]
});
Object.assign(I18N_D,{'Lyra sieht ins Feuer und wartet.':'Lyra looks into the fire and waits.','„Du hast es nicht gewusst.“':'“You didn’t know.”','„Du hast es gewusst.“':'“You knew.”'});

/* ---------- Ablauf ---------- */
// Geständnisse am Feuer nach Kapitel 7, auch für js/punkt.js
function feuerZeit(){const f=S.flags;return!!f.route&&!S.seal&&!S.rb&&!S.tt&&!!(f.k7End||f.k7Skip)&&!f.aurelBoss&&!f.endA&&!f.lichtWeg&&!f.final}
// Die anderen schlafen schon: Am Tag wird es erst Nacht, wie bei „Bis zur Nacht warten“
async function feuerNacht(){if(!isNight()){await fadeTo(1,500);const c=S.clk||0;S.clk=c-c%DAYN+245;await sleep(300);await fadeTo(0,700)}}
const bsBereit=()=>feuerZeit()&&!S.flags.biss&&has('lyra');
async function bsSzene(){
  await feuerNacht();
  await sz('bs1');
  const r=await ask('Lyra sieht ins Feuer und wartet.',['„Du hast es nicht gewusst.“','„Du hast es gewusst.“']);
  await sz(r===1?'bsJa':'bsNein');await sz('bs2');
  S.flags.bissW=r===1?2:1;S.flags.biss=bsKette()?1:2;save();
}
// seranaFeuer() fragt das Lagerfeuer als Erstes (campfire in js/story.js); true = für diesmal ist genug geredet
{const alt=seranaFeuer;seranaFeuer=async function(){
  if(await alt())return true;
  if(!bsBereit())return false;
  await bsSzene();return true}}

/* ---------- Gebetskette und Tagebuch ---------- */
{const m=MEMO.gebet,b=m.b,neu=b+' Eine ist schief und viel zu groß. Die ist von Kael.';
 Object.defineProperty(m,'b',{enumerable:true,configurable:true,get:()=>S&&S.flags&&S.flags.biss===1?neu:b});
 I18N_D[neu]='Lyra’s prayer beads. One bead for every sick child she nursed at the monastery. One is crooked and much too big. That one is from Kael.';
 const t='Lyra hat einen Ritter verbunden, den ein Kind gebissen hatte. Sie weiß noch, welche Zähne gefehlt haben. Ich habe eine Perle geschnitzt. Sie ist schief geworden. Ich mache noch eine.';
 TB.push({k:'biss',w:f=>f.biss,n:'Der Biss',t:[t]});
 Object.assign(I18N_D,{'Der Biss':'The Bite',[t]:'Lyra once bandaged a knight who had been bitten by a child. She still knows which teeth were missing. I carved a bead. It came out crooked. I’ll make another one.'})}
