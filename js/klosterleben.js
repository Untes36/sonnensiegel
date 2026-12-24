// Sunseal · Leben im Kloster Morgenstein: Mönche und Schwestern, Flüchtlinge, Kinder und Tiere
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach taverne.js, vor monsterbuch.js).
/* Aufbau der Einträge wie in orte.js (SIEDLER): t[2] = Kapitel 2, t[3] = Kapitel 3, t[4] = Kael trägt kein Siegel mehr.
   sch:1  Flüchtling. Mit Siegel sieht Kael nur einen Schatten und versteht je nach Kapitel kaum ein Wort.
   ab:n   erst ab dieser Stufe da: Das Kloster füllt sich im Lauf der Geschichte. */
ORT_IMMER.add('kloster');

const klKutte=(hair,skin,mehr={})=>({hair,hs:'short',skin,a:{t:'robe',c:'#7a5c40',trim:'#d8c8a0',sash:'#e8dcc0'},...mehr});
Object.assign(LK,{
  wunibald:klKutte('#c8c0b4','#e8b890',{beard:'#c8c0b4',h:{t:'hut',c:'#c8a850'}}),
  kilian:klKutte('#6a3a20','#ecc09a'),
  osric:klKutte('#e4e0dc','#e4bc9c',{hs:'bald',beard:'#e4e0dc',w:{t:'stock',c:'#8a6440'}}),
  matz:klKutte('#3a2a22','#c89470'),
  severinm:klKutte('#8a6a3a','#f0c8a0'),
  friederun:{hair:'#a89888',hs:'long',fem:1,skin:'#ecc4a4',a:{t:'robe',c:'#e0dcd4',trim:'#6a8ac8'},h:{t:'hut',c:'#4a5a8a'}},
  elin:{hair:'#d88a4a',hs:'long',fem:1,skin:'#f8dcc4',a:{t:'robe',c:'#c8d4e8',trim:'#6a8ac8'}},
  imme:{child:1,hair:'#e8c878',hs:'long',skin:'#f6d8bc',a:{c:'#6a8ac8'},legs:'#6a8ac8'}
});
Object.assign(NF,{
  wunibald:{f:'kurz',bart:'voll',auge:'klein',iris:'#5a8a4a',alt:2,breit:1,hut:'stroh'},kilian:{f:'tonsur',auge:'rund',iris:'#7a5a3a',breit:2,freck:1,schuerze:'#f0e8d8'},
  osric:{f:'glatze',bart:'lang',auge:'klein',iris:'#8a9ab0',alt:2},matz:{f:'tonsur',bart:'kurz',auge:'klar',iris:'#5a4a3a',breit:2},
  severinm:{f:'tonsur',auge:'weich',iris:'#5a90a0',stoppel:1,schal:'#a8c0d8'},friederun:{f:'mittel',auge:'klar',iris:'#6a7a5a',alt:1,hut:'schleier',band:'#c8d4ec',schuerze:'#f4f0e6'},
  elin:{f:'zoepfe',auge:'rund',iris:'#5a9ab8',freck:1},imme:{f:'zoepfe',auge:'rund',iris:'#5a80b8',freck:1}
});
for(const id of['wunibald','kilian','osric','matz','severinm','friederun','elin','imme'])nfAnmelden(id);

SIEDLER.kloster=[
  {id:'klwunibald',x:14,y:8,look:'wunibald',w:1,n:['Bruder Wunibald','Brother Wunibald'],t:{
   2:[['Kohl, Rüben, Salbei. Im Schnee wächst nur, was stur ist. Das gilt auch für Mönche.','Cabbage, turnips, sage. Only stubborn things grow in the snow. The same goes for monks.'],['Ich pflanze dieses Jahr doppelt so viel. Fragt mich nicht, warum. Doch, fragt mich. Weil doppelt so viele essen.','I’m planting twice as much this year. Don’t ask me why. Actually, do. Because there are twice as many mouths.']],
   3:[['Sieben Reihen Rüben reichten früher für den Winter. Jetzt sind es zwanzig, und ich grabe noch an der einundzwanzigsten.','Seven rows of turnips used to last the winter. Now it’s twenty, and I’m still digging the twenty-first.']],
   4:[['Jetzt habt Ihr freie Hände und klare Augen. Da drüben steht ein Spaten. Nur so ein Gedanke.','Now your hands are free and your eyes are clear. There’s a spade over there. Just a thought.']]}},
  {id:'klkilian',x:12,y:12,look:'kilian',n:['Bruder Kilian','Brother Kilian'],t:{
   2:[['Suppe! Für jeden eine Kelle, für Kinder zwei. Wer fragt, für wen die dritte ist, bekommt keine.','Soup! One ladle each, two for children. Anyone who asks who the third is for gets none.'],['Ihr seht hier Schatten? Merkwürdig. Ich sehe nur leere Schüsseln.','You see shadows here? How odd. All I see is empty bowls.']],
   3:[['Das Geheimnis guter Suppe: Wenn mehr Leute kommen, kommt mehr Wasser hinein. Und danach betet man.','The secret of good soup: when more people come, you add more water. And then you pray.']],
   4:[['Setzt Euch dazu. Hier gibt es keine Rittertafel. Hier gibt es nur einen Topf.','Come and sit with us. We don’t have a knights’ table here. We just have one pot.']]}},
  {id:'klfriederun',x:4,y:8,look:'friederun',w:1,n:['Schwester Friederun','Sister Friederun'],t:{
   2:[['Kinderhemden, lauter Kinderhemden. Nein, {Herr Ritter|Frau Ritterin}, wir haben keine Klosterschule.','Children’s shirts, nothing but children’s shirts. No, {Sir Knight|Lady Knight}, we don’t run a school.']],
   3:[['Aus manchen Hemden geht der Ruß nicht mehr heraus. Ich wasche sie trotzdem jede Woche.','The soot won’t come out of some of these shirts. I wash them every week all the same.']],
   4:[['Diese Decke gehört einem Jungen aus Weidenau. Bringt Ihr sie ihm? Er hat keine Angst vor Euch. Nicht mehr.','This blanket belongs to a boy from Weidenau. Would you take it to him? He isn’t afraid of you. Not anymore.']]}},
  {id:'klelin',x:8,y:12,look:'elin',w:2,n:['Novizin Elin','Novice Elin'],t:{
   2:[['Ich fege den Schnee nach links. Dann kommt der Wind und fegt ihn nach rechts. Mutter Oda nennt das eine Übung in Geduld.','I sweep the snow to the left. Then the wind sweeps it to the right. Mother Oda calls it an exercise in patience.'],['Lyra hat früher auch hier gefegt. In der Glocke steht ihr Name. Eingeritzt. Verratet mich nicht!','Lyra used to sweep here too. Her name is in the bell. Scratched into it. Don’t tell anyone I told you!']],
   3:[['Ich lerne gerade alle Namen auswendig. Von allen, die hier ankommen. Einer muss sie ja wissen.','I’m learning all the names by heart. Everyone who comes here. Somebody has to know them.']],
   4:[['Hundertsechs Namen kann ich jetzt. Euren auch. Ich habe ihn lange nicht gern gesagt. Heute schon.','I know a hundred and six names now. Yours too. For a long time I didn’t like saying it. Today I do.']]}},
  {id:'klosric',x:15,y:4,look:'osric',n:['Bruder Osric','Brother Osric'],t:{
   2:[['Ich bin fast blind, Kind. Ich erkenne Leute an der Stimme. Damit sehe ich hier mehr als Ihr.','I’m nearly blind, child. I know people by their voices. That way I see more around here than you do.'],['Klopf, klopf, schlurf. Das ist die alte Frau aus dem Tal. Tapp, tapp, tapp. Das sind Kinder. Was hört Ihr?','Tap, tap, shuffle. That’s the old woman from the valley. Patter, patter, patter. That’s children. What do you hear?']],
   3:[['Eure Schritte klingen schwerer als beim letzten Mal. Das ist kein Vorwurf. Ich zähle nur mit.','Your footsteps sound heavier than last time. I’m not blaming you. I’m only keeping count.']],
   4:[['Ah. Heute geht Ihr anders. Leiser. Wie einer, der niemanden mehr wecken will.','Ah. You walk differently today. Softer. Like someone who doesn’t want to wake anybody anymore.']]}},
  {id:'klmatz',x:13,y:14,look:'matz',n:['Pförtner Matz','Gatekeeper Matz'],t:{
   2:[['Das Tor ist immer offen. Ich stehe nur hier, damit man weiß, wo es ist.','The gate is always open. I only stand here so people know where it is.'],['Schwerter dürft Ihr behalten. Benutzen dürft Ihr sie nicht. Das ist die ganze Regel.','You may keep your swords. You may not use them. That’s the only rule.']],
   3:[['Letzte Nacht waren es elf. Durch den Schnee, ohne Schuhe. Ich habe ihnen meine gegeben. Jetzt stehe ich auf Stroh.','Eleven came last night. Through the snow, without shoes. I gave them mine. I’m standing on straw now.']],
   4:[['Das Tor ist jetzt zum ersten Mal verriegelt. Aber nur nach unten, zur Stadt hin. Euch mache ich auf.','For the first time the gate is barred. But only to the city below. I’ll open it for you.']]}},
  {id:'klseverin',x:8,y:11,look:'severinm',ab:3,n:['Bruder Severin','Brother Severin'],t:{
   3:[['Erfrorene Zehen, Husten, ein gebrochener Arm. Und Albträume. Gegen die habe ich kein Kraut.','Frostbitten toes, coughs, a broken arm. And nightmares. I have no herb for those.']],
   4:[['Der Mann hier schläft endlich. Zum ersten Mal seit Wochen. Redet leise. Oder gar nicht, das hilft am meisten.','This man is asleep at last. For the first time in weeks. Speak softly. Or not at all, that helps the most.']]}},
  // Flüchtlinge
  {id:'klalte',x:14,y:11,look:'baeuerin',sch:1,n:['Alte Frau aus dem Tal','Old Woman from the Valley'],t:{
   2:[['Nicht hinsehen, Kinder. Einfach weiteressen.','Don’t look, children. Just keep eating.'],['Bitte, wir gehen auch wieder. Nur noch die Suppe.','Please, we’ll be gone soon. Just let us finish the soup.']],
   3:[['{Er|Sie} war schon einmal hier und hat nichts getan. Vielleicht tut {er|sie} wieder nichts.','{He|She} was here before and didn’t do anything. Maybe {he|she} won’t this time either.']],
   4:[['Ich hatte solche Angst vor Eurem Gesicht. Dabei ist es ganz jung. Hier, nehmt meine Schüssel. Ich bin satt.','I was so afraid of your face. And it’s such a young one. Here, take my bowl. I’ve had enough.']]}},
  {id:'klmann',x:15,y:11,look:'bauer',sch:1,n:['Bauer Henner','Farmer Henner'],t:{
   2:[['Weitergehen. Bitte, geh einfach weiter.','Keep walking. Please, just keep walking.']],
   3:[['Mein Feld liegt am Grenzweg. Jetzt steht dort eine Vogelscheuche mit Ordenshelm.','My field is on the Border Road. There’s a scarecrow in an Order helmet standing on it now.']],
   4:[['Wenn das alles vorbei ist, säe ich wieder. Ihr könnt mir helfen. Ihr schuldet mir zwei Ernten.','When all this is over I’ll sow again. You can help me. You owe me two harvests.']]}},
  {id:'klkind',x:14,y:6,look:'kind',sch:1,w:2,flott:1,n:['Kleiner Junge','Little Boy'],t:{
   2:[['Fang mich, Imme! ...Oh. Da ist der Ritter.','Catch me, Imme! ...Oh. The knight is here.']],
   3:[['Imme sagt, du bist gar nicht so groß. Bist du doch!','Imme says you’re not that big. But you are!']],
   4:[['Willst du mitspielen? Du bist der Baum. Der Baum muss nur stehen.','Do you want to play? You’re the tree. The tree just has to stand there.']]}},
  {id:'klimme',x:15,y:6,look:'imme',w:2,flott:1,n:['Waisenmädchen Imme','Orphan Girl Imme'],t:{
   2:[['Das ist mein Freund! Er heißt Jobi. Warum guckst du so? Das ist doch nur Jobi.','That’s my friend! His name is Jobi. Why are you looking like that? It’s only Jobi.'],['Jobi kann auf den Händen laufen. Schatten können das nicht. Also ist er keiner.','Jobi can walk on his hands. Shadows can’t do that. So he isn’t one.']],
   3:[['Jobi und ich haben einen Schneeritter gebaut. Er hat kein Siegel. Darum ist er nett.','Jobi and I built a snow knight. He doesn’t have a seal. That’s why he’s nice.']],
   4:[['Siehst du ihn jetzt? Ich hab’s doch gesagt! Er hat eine Zahnlücke!','Can you see him now? I told you! He’s got a gap in his teeth!']]}},
  {id:'klkranker',x:6,y:12,look:'gefangener',sch:1,ab:3,n:['Kranker Mann','Sick Man'],t:{
   3:[['Ist es schon Morgen? Sagt den Kindern, ich komme gleich nach.','Is it morning yet? Tell the children I’ll be right behind them.']],
   4:[['*schläft und lächelt dabei ein wenig*','*sleeps, smiling a little*']]}},
  {id:'klfamilie',x:12,y:8,look:'siedlerin',ab:4,n:['Siedlerin Dorlis','Settler Dorlis'],t:{
   4:[['Wir hatten ein Haus in Weidenau. Geschenkt. Als wir wussten, wem es gehört hat, sind wir gegangen. Seine Besitzerin stand hier in der Suppenschlange.','We had a house in Weidenau. A gift. When we found out whose it was, we left. The woman who owned it was standing here in the soup line.']]}},
  // Tiere
  {id:'klziege',x:16,y:13,prop:'klziege',w:1,n:['Ziege Bertha','Bertha the Goat'],t:{2:[['*Määäh.* Sie kaut auf etwas, das einmal ein Gesangbuch war.','*Baaah.* She’s chewing on something that used to be a hymn book.']]}},
  {id:'klhuhn1',x:6,y:7,prop:'huhn',w:1,flott:1,n:['Klosterhuhn','Monastery Hen'],t:{2:[['*Gack.*','*Cluck.*']]}},
  {id:'klhuhn2',x:3,y:7,prop:'huhn',w:1,flott:1,n:['Klosterhuhn','Monastery Hen'],t:{2:[['*Gack.*','*Cluck.*']]}}
];
siedlerAnmelden(SIEDLER.kloster);
DEKO.kloster=[
  ['beet',13,9,3,1,'Kohl und Salbei unter einer dünnen Schneedecke.','Cabbage and sage under a thin blanket of snow.'],
  ['kochkessel',13,12,1,1,'Rübensuppe. Sehr viel Suppe, sehr wenig Rübe.','Turnip soup. A lot of soup, very little turnip.'],
  ['waesche',1,9,3,1,'Kinderhemden, steif gefroren. Es sind mehr, als ein Kloster braucht.','Children’s shirts, frozen stiff. There are more of them than a monastery needs.'],
  ['bank',14,4,1,1,'Eine Bank mit Blick auf den Hof. Bruder Osric steht lieber daneben.','A bench overlooking the courtyard. Brother Osric would rather stand next to it.']];
for(const d of DEKO.kloster)I18N_D[d[5]]=d[6];
Object.assign(ORT_BILD,{
  klziege(R,x,y,e){const u=e.geh?Math.floor(now/110)%2:0,k=Math.floor(now/300)%2;R(x+1,y+13,14,3,'rgba(0,0,0,.25)');for(const[a,b]of[[4,0],[7,1],[10,0],[12,1]]){R(x+a-1,y+9,3,6-(b===u?0:1),'#1a1020');R(x+a,y+9,1,5-(b===u?0:1),'#d8d0c4')}
    R(x+3,y+3,11,8,'#1a1020');R(x+4,y+4,9,6,'#f0ebe0');R(x+4,y+8,9,2,'#c8beb0');R(x+13,y+2,3,3,'#1a1020');R(x+14,y+3,1,1,'#f0ebe0');
    R(x,y-2,6,8,'#1a1020');R(x+1,y-1,4,6,'#f8f4ea');R(x+1,y+1,1,1,'#1a1020');R(x+1,y+4+k,2,1,'#c8a0a0');R(x+2,y+6,1,3,'#d8d0c4');R(x+2,y-5,1,4,'#8a7a64');R(x+4,y-5,1,4,'#8a7a64');R(x+5,y,2,1,'#d8d0c4')}
});
