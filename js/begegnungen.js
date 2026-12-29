// Sunseal · Zufällige Begegnungen unterwegs: Reisende, Überfälle und fremde Lagerfeuer
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach questwechsel.js, vor start.js: braucht alle Aussehen, ents() und onStep()).
/* Etwa alle ZB_ABSTAND Schritte passiert draußen etwas. Jede Begegnung kommt nur einmal, außer sie hat mehr:n (dann bis zu n-mal, jedes Mal anders).
   Neue Begegnung: ein Eintrag in ZB, die Texte in szNeu.
     a     'r' Reisende, 'u' Überfall, 'f' fremdes Feuer. Nie zweimal dieselbe Art hintereinander, wenn es anders geht.
     w     Bedingung (f = S.flags), k: [erstes, letztes Kapitel], nacht: 1 nur nachts, 0 nur am Tag, weg: 1 auch auf dem Weg ohne Siegel
     bau   Figuren und Dinge [dx, dy, {…}] um das Ankerfeld; b = Breite in Feldern, p:1 Person, g:1 Angreifer. Ohne bau beginnt die Szene sofort.
     ruf   Hinweis, der beim Erscheinen aufgeht
     spiel Szene. a.n = wie oft schon da gewesen, a.v = Würfel 0 bis 1. Rückgabe false: noch nicht vorbei, Ansprechen beginnt von vorn
     bleibt:1 die Leute bleiben danach stehen, nach(a) = was sie dann sagen, rast:1 am Feuer kann man danach rasten
   Keine Begegnung gibt Risse, keine ist für die Geschichte nötig.
   S.zb={n: Schritte bis zur nächsten, l: letzte Art, i: Zähler, g:{id: wie oft}, z:{id: Zähler beim letzten Mal}, m:{eigene Merker}, a: was gerade auf der Karte steht}
   Damit sich nichts häuft: zbRuhe() hält Reiter, Gilden, Rudel, Inquisition und Wolfsritter zurück, und nach deren Angriffen wartet die nächste Begegnung. */

const ZB_ABSTAND=[130,220],ZB_ERST=[50,90],ZB_NACHKAMPF=80,ZB_NACHRUHE=35,ZB_WARTEN=140,ZB_WIEDER=4;
const ZB_KARTEN=new Set(['feld','wald','garten','bucht','pass','moor','klamm']);
const zbSt=()=>S.zb=S.zb||{n:rwZahl(ZB_ERST),l:'',i:0,g:{},z:{},m:{}};
const zbDa=()=>S&&S.zb&&S.zb.a&&S.zb.a.map===S.map?S.zb.a:null;
// Steht gerade eine Begegnung an oder ist eben eine vorbei? Dann greift sonst niemand Besonderes an.
function zbRuhe(){return!!(S&&S.zb&&(zbDa()&&!S.zb.a.f||S.zb.r>0))}
// Ganz nah: auch keine gewöhnlichen Kämpfe, damit man hinkommt
function zbNah(){const a=zbDa();return!!(a&&!a.f&&Math.abs(a.x-S.x)+Math.abs(a.y-S.y)<=7)}

/* ---------- Aussehen ---------- */
Object.assign(LK,{
  zbfips:{hair:'#c87838',hs:'short',skin:'#f0c8a0',a:{t:'tunic',c:'#3a7a6a'},belt:'#e0a92c',cape:'#8a4a6a',legs:'#4a3a2a',h:{t:'hut',c:'#5a3a6a',band:'#e0a92c'}},
  zbbote:{hair:'#e0c070',hs:'short',skin:'#f6d8bc',a:{t:'tunic',c:'#a82a3a'},belt:'#f0e8d0',cape:'#e8dcb8',legs:'#e8e0d0',boots:'#4a2a1c'},
  zbzirza:{hair:'#2a1c34',hs:'long',fem:1,skin:'#c89068',a:{t:'robe',c:'#5a2a7a',trim:'#e0b040',sash:'#c83a5a'}},
  zbkunibert:{hair:'#b8b4b0',hs:'short',beard:'#b8b4b0',skin:'#d8a47c',a:{t:'leder',c:'#6a5a48',trim:'#8a7a60'},cape:'#4a5a4a',legs:'#3a3630'},
  zbhanka:{hair:'#c03a24',hs:'long',fem:1,skin:'#ecbc94',a:{t:'leder',c:'#3a2c30',trim:'#d8a040'},w:{t:'krumm',c:'#c8ccd4'},cape:'#7a1c24',legs:'#2a2228'},
  zbbarde:{hair:'#d8a860',hs:'long',hmid:1,fem:1,skin:'#f4d0ac',a:{t:'tunic',c:'#4a5aa8'},belt:'#e0c060',cape:'#d8a83a',legs:'#5a2a4a',h:{t:'hut',c:'#d8a83a',band:'#4a5aa8',feder:'#e85a4a'}},
  zbkoechin:{hair:'#6a3a24',hs:'long',hmid:1,fem:1,skin:'#eebc98',a:{t:'robe',c:'#a84a2a',trim:'#f0e4cc'}},
  zbzoll:{hair:'#3a3a44',hs:'short',skin:'#e8b890',a:{t:'tunic',c:'#4a5a78'},belt:'#c8ccd8',legs:'#3a3440',h:{t:'hut',c:'#28304a',band:'#c8ccd8'}},
  zbfuhr:{hair:'#8a6a4a',hs:'short',skin:'#eab890',a:{t:'tunic',c:'#c8a040'},belt:'#5a3a22',legs:'#4a5a48',h:{t:'hut',c:'#e0c078'}},
  zbmimi:{...LK.smaedchen,nf:undefined,hair:'#e08a3a',a:{t:'tunic',c:'#6a8a3a'}}});
Object.assign(NF,{
  zbfips:{f:'wirr',bart:'schnauz',auge:'rund',iris:'#4a9a7a',hut:'filz',band:'#e0a92c',schal:'#e0c040',spott:1},
  zbbote:{f:'kurz',auge:'rund',iris:'#5a9ac8',freck:1,schal:'#f0e8d0'},
  zbzirza:{f:'lockig',auge:'schmal',iris:'#b080e0',hut:'kopftuch',kette:'#e0b040',spott:1},
  zbkunibert:{f:'stoppel',bart:'voll',auge:'klein',iris:'#7a8a8a',alt:2,breit:1,schal:'#a84a3a'},
  zbhanka:{f:'zoepfe',auge:'schmal',iris:'#5aa06a',freck:1,schal:'#2a2228',spott:1},
  zbbarde:{f:'offen',auge:'klar',iris:'#5a80d0',hut:'feder',feder:'#e85a4a',band:'#4a5aa8'},
  zbkoechin:{f:'dutt',auge:'rund',iris:'#7a5a3a',alt:1,schuerze:'#f0e4cc'},
  zbzoll:{f:'seite',bart:'backen',auge:'klein',iris:'#6a7a9a',alt:1,hut:'filz',band:'#c8ccd8',krause:'#e8e4dc'},
  zbfuhr:{f:'locken',bart:'backen',auge:'rund',iris:'#6a8a5a',breit:2,hut:'stroh',schuerze:'#f0e8d8'},
  zbmimi:{...NF.smaedchen,f:'zoepfe',freck:1}});
for(const id of['zbfips','zbbote','zbzirza','zbkunibert','zbhanka','zbbarde','zbkoechin','zbzoll','zbfuhr','zbmimi'])nfAnmelden(id);
Object.assign(PORT,{'Hausierer Fips':'zbfips','Eilbote':'zbbote','Zirza':'zbzirza','Alter Soldat Kunibert':'zbkunibert','Rote Hanka':'zbhanka','Spielfrau Malvine':'zbbarde','Feldköchin Babette':'zbkoechin','Brückenzöllner':'zbzoll','Räuberhauptfrau Mimi':'zbmimi',
  'Alter Pilger':'salt','Pilgerin':'trude','Sargträger':'sbauer','Kleiner Hirte':'sjunge','Ritter ohne Umhang':'ritter','Verletzter':'taglohn','Fuhrhändler':'zbfuhr','Mann im Baum':'holzfaeller'});

/* ---------- Dinge auf der Karte ---------- */
Object.assign(ORT_BILD,{
  // Sprechblase mit Ausrufezeichen über Leuten, die man ansprechen kann (gleiche Form wie svcBubble)
  zbzeichen(R,x,y){const h=y-25+Math.round(Math.sin(now/420+x));R(x+2,h,13,12,'#1a1020');R(x+7,h+12,3,1,'#1a1020');R(x+3,h+1,11,10,'#f8f0dc');R(x+8,h+11,1,1,'#f8f0dc');R(x+7,h+2,3,5,'#c8342c');R(x+7,h+8,3,2,'#c8342c')},
  // Bretter der Brücke, zwei Felder breit
  zbbrett(R,x,y){R(x,y+13,32,2,'rgba(0,0,0,.22)');for(let i=0;i<2;i++){R(x+i,y+4+i*5,30,5,'#1a1020');R(x+1+i,y+5+i*5,28,3,'#9a6c3e');R(x+1+i,y+5+i*5,28,1,'#c89a62');R(x+3+i,y+6+i*5,1,1,'#3a2414');R(x+26+i,y+6+i*5,1,1,'#3a2414')}},
  // Sarg, zwei Felder breit
  zbsarg(R,x,y){R(x,y+14,32,2,'rgba(0,0,0,.25)');R(x,y+3,32,11,'#1a1020');R(x+1,y+4,30,9,'#7a5030');R(x+1,y+4,30,2,'#a87444');R(x+1,y+9,30,1,'#54361e');R(x+13,y+5,2,6,'#e0c070');R(x+11,y+7,6,1,'#e0c070');
    const n=(now/1000)%7;if(n<.35){R(x+27,y-1,2,2,'#e8e0d0');R(x+30,y-4,1,1,'#e8e0d0');R(x+24,y-3,1,1,'#e8e0d0')}},
  // Zerbrochener Handkarren, zwei Felder breit
  zbwrack(R,x,y){R(x-1,y+13,34,3,'rgba(0,0,0,.28)');for(let i=0;i<22;i++){const h=Math.round(i*.3);R(x+2+i,y+2+h,1,9,'#1a1020');R(x+2+i,y+3+h,1,7,i%6===5?'#4a3020':'#8a5c34');R(x+2+i,y+3+h,1,1,'#b88650')}
    R(x+22,y+4,9,9,'#1a1020');R(x+23,y+5,7,7,'#6a4a2e');R(x+25,y+7,3,3,'#1a1020');R(x+26,y+3,1,11,'#8a6a44');R(x-1,y+9,6,5,'#1a1020');R(x,y+10,4,3,'#c8b088')},
  // Kleiner Baum, in dem jemand sitzt: Stamm und unterer Blätterkranz liegen vor der Figur
  zbbaum(R,x,y){const K=(a,b,r,c)=>{for(let i=-r;i<=r;i++){const w=Math.round(Math.sqrt(r*r-i*i)*1.15);R(x+a-w,y+b+i,w*2,1,c)}};
    R(x-6,y+13,28,3,'rgba(0,0,0,.28)');R(x+4,y-10,9,25,'#1a1020');R(x+5,y-10,7,24,'#6a4628');R(x+5,y-10,2,24,'#8e6238');R(x+2,y+12,13,3,'#1a1020');R(x+3,y+12,11,2,'#6a4628');
    const L=[[-7,-15,8],[23,-16,8],[1,-7,6],[15,-7,6]];for(const[a,b,r]of L)K(a,b,r+1,'#14241a');for(const[a,b,r]of L)K(a,b,r,'#2a6232');for(const[a,b,r]of L){K(a-1,b-2,r-3,'#3f8a3e');R(x+a-3,y+b-r+2,4,1,'#7cc45c');R(x+a+2,y+b-2,2,1,'#6ab04e');R(x+a-4,y+b+2,2,1,'#1f4c28')}},
  // Topf und Löffel neben dem Feuer
  zbtopf(R,x,y){R(x+1,y+13,14,2,'rgba(0,0,0,.25)');R(x+2,y+5,12,9,'#1a1020');R(x+1,y+6,14,6,'#1a1020');R(x+2,y+6,12,6,'#4a4a58');R(x+3,y+12,10,1,'#34343e');R(x+3,y+6,2,6,'#8a8a9a');R(x+2,y+4,12,3,'#1a1020');R(x+3,y+5,10,2,'#e0c890');
    for(let i=0;i<3;i++){R(x+4+i*3,y-1-i%2*2,2,7,'#1a1020');R(x+4+i*3,y-1-i%2*2,1,7,'#b8844c')}
    const k=(now/1700)%1;g.globalAlpha=.4*(1-k);R(x+7+Math.round(Math.sin(k*6)*2),y-1-Math.round(k*10),2,2,'#e8e4e0');g.globalAlpha=1}
});
LI_FLACH.add('zbzeichen');

/* ---------- Helfer ---------- */
const zbSiegel=()=>!!S.seal,zbOhne=()=>!S.seal,zbOrden=()=>!!S.seal&&!brSeite(),zbHat=id=>()=>has(id);
const zbGold=n=>{S.gold=Math.max(0,S.gold+n);sfx(n>0?'ok':'blip');toast(`${n>0?'+':'−'}${Math.abs(n)} Gold`)};
const zbDing=(k,n=1)=>{S.items[k]=(S.items[k]||0)+n;sfx('ok');toast(`${gT(IT[k].n)} ×${n}`)};
const zbNimm=k=>{if(!(S.items[k]>0))return false;S.items[k]--;return true};
const zbLp=k=>{for(const m of S.party){const s=stats(m);m.hp=Math.max(1,Math.min(s.mhp,Math.round(m.hp+s.mhp*k)))}};
const zbMp=()=>{for(const m of S.party)m.mp=stats(m).mmp};
// Kampf zur Begegnung. Danach sind die Angreifer von der Karte verschwunden. true = gewonnen
async function zbKampf(a,ids,intro,o={}){
  const nacht=o.nacht;if(nacht)ESC=Math.max(.45,Math.min(1.6,avgLv()/18));
  try{const r=await battle(ids,{intro});if(r==='win'&&a.w!==2)a.w=o.alle?2:1;return r==='win'}finally{if(nacht)ESC=null}}
const zbDrei=(a,b,c)=>S.chap>=3?c:S.chap>=2?b:a;
const zbM=()=>zbSt().m;

/* ---------- Texte ---------- */
szNeu({
 /* Reisende */
 zbFips0:[['Hausierer Fips','Stehen bleiben! Gucken kostet nichts. Anfassen schon.','Stop right there! Looking is free. Touching isn’t.'],
  ['K','Was macht Ihr hier draußen, so ganz allein?','What are you doing out here all alone?'],
  ['Hausierer Fips','Geschäfte. In der Stadt gibt es zwanzig Händler. Hier gibt es mich.','Business. In the city there are twenty merchants. Out here, there’s me.']],
 zbFips1:[['Hausierer Fips','Ihr schon wieder! Ich verfolge Euch nicht. Ihr verfolgt mich.','You again! I’m not following you. You’re following me.']],
 zbFips2:[['Hausierer Fips','Das Rad quietscht mit Absicht. Dann denken die Räuber, bei mir ist nichts zu holen.','The wheel squeaks on purpose. That way the robbers think I’ve got nothing worth taking.'],
  ['Brann','Und? Stimmt es?','And? Is it true?',zbHat('brann')],['Hausierer Fips','Seit sie nachgesehen haben, ja.','Ever since they checked, yes.']],
 zbFips3:[['Hausierer Fips','Früher habe ich in den Dörfern verkauft. Jetzt sind es weniger Dörfer. Man läuft länger.','I used to sell in the villages. There are fewer villages now. It makes for longer walks.'],
  ['K','Dafür ist es dort jetzt sicher.','But at least it’s safe there now.',zbSiegel],['Hausierer Fips','Ja. Sehr ruhig. Kein einziger Kunde.','Oh, yes. Very quiet. Not one customer.',zbSiegel],
  ['K','Das liegt an mir.','That’s because of me.',zbOhne],['Hausierer Fips','Ich weiß. Ich verkaufe Euch trotzdem was.','I know. I’ll sell you something anyway.',zbOhne]],
 zbFips4:[['Hausierer Fips','Heute ist alles billiger. Fragt nicht, warum. Und falls jemand fragt: Ihr habt mich nie gesehen.','Everything’s cheaper today. Don’t ask why. And if anyone asks, you never saw me.']],
 zbBote:[['Eilbote','{Herr Ritter|Frau Ritterin}! Wo geht es nach Aurenhall? Ich bin heute schon dreimal an diesem Baum vorbeigekommen.','{Sir knight|My lady}! Which way to Aurenhall? I’ve passed this tree three times today.'],
  ['Eilbote','Es ist eine eilige Nachricht. Also, es war eine. Gestern.','It’s an urgent message. Well, it was. Yesterday.']],
 zbBoteTasche:[['Eilbote','Nur eine Liste. Dörfer, die geräumt werden. Die Leute dort wissen es noch gar nicht. Soll eine Überraschung werden.','Just a list. Villages to be cleared. The people there don’t even know yet. I guess it’s meant to be a surprise.'],
  ['K','Leute? Du meinst Schatten.','People? You mean shadows.',zbSiegel],['Eilbote','Steht hier nicht. Hier steht „Haushalte“.','Doesn’t say that. It says “households”.',zbSiegel]],
 zbBoteRecht:[['K','Immer der Sonne nach, dann den Berg hinauf. Der Pass ist beschildert.','Follow the sun, then head up the mountain. There are signs at the pass.'],
  ['Eilbote','Danke! Ich sage dem Hohepriester, wer mir geholfen hat!','Thank you! I’ll tell the High Priest who helped me!']],
 zbBoteFalsch:[['K','Dort entlang. Immer weiter. Wenn du denkst, es ist falsch, dann ist es richtig.','That way. Just keep going. If it feels wrong, you’re on the right path.'],
  ['Eilbote','Das klingt weise!','That sounds wise!'],
  ['','Er läuft los, direkt ins Moor. Irgendwo haben ein paar Haushalte jetzt eine Woche mehr.','He runs off, straight toward the bog. Somewhere, a few households now have one more week.'],
  ['Cassian','Kael, das war die falsche... Ach so. Nein, ich verstehe es doch nicht.','Kael, that was the wrong... Oh, I see. No, actually, I don’t.',zbHat('cassian')]],
 zbPilger:[['Alter Pilger','Seht nur, Marthe, {ein echter Siegelritter|eine echte Siegelritterin}!','Look, Marthe, a real knight of the seal!'],
  ['Pilgerin','Dann frag {ihn|sie} schon. Du hast doch die ganze Woche geübt.','Then go on and ask {him|her}. You’ve been practicing all week.'],
  ['Alter Pilger','Meine Frau hustet seit dem Herbst. Wenn Ihr die Hand auflegt, mit dem Siegel... Es heißt, das hilft.','My wife has been coughing since autumn. If you laid your hand on her, with the seal... They say it helps.']],
 zbPilgerHand:[['','Kael legt die Hand auf. Das Siegel wird warm. Sonst passiert nichts.','Kael lays a hand on her. The seal grows warm. Nothing else happens.'],
  ['Pilgerin','Oh! Ja. Viel besser. *hustet*','Oh! Yes. Much better. *coughs*'],
  ['Alter Pilger','Ich habe es dir gesagt! Hier, das war unser Reisegeld. Wir müssen ja jetzt nicht mehr weiter.','I told you so! Here, this was our travel money. We don’t need to go any farther now.'],
  ['Lyra','Kael. Sie hat nur gehustet, als er weggesehen hat.','Kael. She only coughed when he looked away.',zbHat('lyra')]],
 zbPilgerTee:[['K','Eine Tasse am Abend. Und nicht im Nassen schlafen.','One cup in the evening. And don’t sleep in the damp.'],
  ['Pilgerin','Und das Handauflegen?','And the laying on of hands?'],['K','Das ist der Tee. Er ist gesegnet.','That’s the tea. It’s blessed.'],
  ['','Er ist nicht gesegnet. Aber sie trinkt ihn.','It isn’t blessed. But she drinks it.'],
  ['Alter Pilger','Nehmt das hier. Es war für den Hohepriester. Aber der hat ja nichts gemacht.','Take this. It was for the High Priest. But he didn’t do anything, did he?']],
 zbKarren:[['','Zwei Schatten ziehen einen Karren. Obenauf steht ein Korb, und im Korb sitzt ein Huhn.','Two shadows are pulling a cart. On top sits a basket, and in the basket sits a chicken.'],
  ['','Sie sehen Kael und bleiben stehen. Das Huhn auch. Es saß aber schon vorher.','They see Kael and stop. So does the chicken. To be fair, it was already sitting.'],
  ['K','Gestohlene Ware. Oder Zauberei. Was will ein Schatten mit einem Huhn?','Stolen goods. Or sorcery. What would a shadow want with a chicken?'],
  ['Lyra','Eier, Kael.','Eggs, Kael.',zbHat('lyra')]],
 zbKarrenKampf:[['','Der Karren ist voller Decken. Dazwischen liegen ein Kochtopf und ein halber Kamm.','The cart is full of blankets. Between them lie a cooking pot and half a comb.'],
  ['K','Beute. Die Menschen, denen das gehört hat, bekommen es zurück.','Loot. The people it belonged to will get it back.'],
  ['','Das Huhn sieht Kael an. Es sieht sehr lange.','The chicken looks at Kael. It keeps looking for a very long time.']],
 zbKarrenFrei:[['','Kael tritt zur Seite. Der Karren rollt vorbei. Er quietscht.','Kael steps aside. The cart rolls past. It squeaks.'],
  ['','Der kleinere Schatten hebt die Hand. Fast wie ein Gruß.','The smaller shadow raises a hand. Almost like a greeting.'],
  ['K','Ein Zauber. Ganz bestimmt.','A spell. Definitely.'],['Cassian','Mir ist nichts passiert. Mir war nur kurz... warm.','I feel fine. I just felt a little... warm.',zbHat('cassian')],
  ['','Auf dem Weg liegt etwas, das vorher nicht da lag.','Something is lying on the road that wasn’t there before.']],
 zbFamilie:[['','Eine Familie mit einem Karren. Der Vater stellt sich vor die Kinder, bevor er überhaupt nachdenkt.','A family with a cart. The father steps in front of the children before he even thinks about it.'],
  ['Familienvater','Ihr habt das Siegel nicht mehr.','You aren’t wearing the seal anymore.'],['K','Nein.','No.'],
  ['Familienvater','Dann seht Ihr uns jetzt.','Then you can see us now.'],['K','Ja.','Yes.'],['Familienvater','...Das Rad klemmt.','...The wheel is stuck.']],
 zbFamilieHilf:[['','Kael kniet sich in den Schlamm und zieht das Rad gerade. Niemand sagt Danke. Niemand läuft weg.','Kael kneels in the mud and straightens the wheel. No one says thank you. No one runs away.'],
  ['','Das kleinste Kind legt einen Apfel auf den Boden, genau in die Mitte zwischen ihnen, und geht drei Schritte zurück.','The smallest child puts an apple on the ground, exactly halfway between them, and takes three steps back.']],
 zbFamilieGeh:[['','Kael geht weiter. Hinter ihm zählt der Vater leise die Kinder durch. Zweimal.','Kael walks on. Behind him, the father quietly counts the children. Twice.']],
 zbLied:[['Spielfrau Malvine','Ein Lied für die Reise? Ich habe ein neues über {einen Ritter|eine Ritterin} mit einer Sonne. Es kommt überall gut an. Nur die Ritter lachen nie.','A song for the road? I have a new one about a {knight|lady knight} with a sun. It’s a hit everywhere. Only the knights never laugh.']],
 zbLied2:[['Spielfrau Malvine','Mein liebstes Publikum! Ich habe eine neue Strophe. Ihr liefert ja schneller, als ich reimen kann.','My favorite audience! I have a new verse. You give me material faster than I can rhyme.']],
 zbLiedNach:[['K','Das Lied stimmt nicht. So war das nicht.','That song is wrong. It wasn’t like that.',zbSiegel],['Spielfrau Malvine','Ich weiß. Ich habe es netter gemacht.','I know. I made it nicer.',zbSiegel],
  ['K','Sing es weiter. So, wie es ist.','Keep singing it. Just the way it is.',zbOhne],['Spielfrau Malvine','Das hat noch keiner gesagt, der darin vorkommt.','No one who’s in it has ever said that before.',zbOhne]],
 zbZoll0:[['','Mitten im Gras steht eine Schranke. Links und rechts davon ist nichts.','A barrier stands in the middle of the grass. There is nothing to the left or right of it.'],
  ['Brückenzöllner','Halt! Fünf Gold Brückenzoll.','Halt! Five gold, bridge toll.'],['K','Hier ist keine Brücke.','There’s no bridge here.'],
  ['Brückenzöllner','Noch nicht. Deshalb sammle ich ja.','Not yet. That’s why I’m collecting.']],
 zbZoll0Ja:[['Brückenzöllner','Ihr seid {der Erste|die Erste}, {der|die} zahlt! Ich schreibe Euren Namen auf die Brücke. Sobald es eine gibt.','You’re the first one to pay! I’ll put your name on the bridge. As soon as there is one.']],
 zbZollNein:[['','Kael geht um die Schranke herum. Der Zöllner sieht zu. Dann öffnet er sie trotzdem, damit alles seine Ordnung hat.','Kael walks around the barrier. The toll collector watches. Then he opens it anyway, for the sake of good order.']],
 zbZoll1:[['Brückenzöllner','Ah, {mein Kunde|meine Kundin}! Seht: ein Brett! Das ist der Anfang. Zwanzig Gold, dann kommt das zweite.','Ah, my customer! Look: a plank! That’s the beginning. Twenty gold, and I can get the second one.'],
  ['K','Und wo ist der Fluss?','And where is the river?'],['Brückenzöllner','Eins nach dem anderen.','One thing at a time.']],
 zbZoll1Ja:[['Brückenzöllner','Zwei Bretter! Meine Frau hat gesagt, ich schaffe höchstens eins.','Two planks! My wife said I’d never get past one.'],['Brann','Ich mag den Mann. Ich weiß nur nicht, warum.','I like that man. I just don’t know why.',zbHat('brann')]],
 zbZoll2:[['Brückenzöllner','Da seid Ihr ja! Sie ist fertig!','There you are! It’s finished!'],
  ['','Hinter der Schranke liegen drei Bretter im Gras. Es gibt ein Geländer. Auf dem Geländer steht: KAEL.','Behind the barrier, three planks lie in the grass. There is a railing. On the railing it says: KAEL.'],
  ['Brückenzöllner','Gestern sind vier Leute darüber gegangen. Einer zweimal. Alle haben gezahlt. Hier ist Euer Anteil.','Four people crossed it yesterday. One of them twice. They all paid. Here’s your share.'],
  ['','Kael geht über die Brücke. Es ist ein gutes Gefühl. Schwer zu sagen, warum.','Kael walks across the bridge. It feels good. It’s hard to say why.']],
 zbKarten:[['Zirza','Setzt Euch. Die Karten haben mir gesagt, dass jemand kommt. Und dass er zehn Gold hat.','Sit down. The cards told me someone would come. And that they would have ten gold.']],
 zbKarten2:[['Zirza','Ihr wollt es noch einmal wissen. Das ist mutig. Oder Ihr habt beim letzten Mal nicht zugehört.','You want to know again. How brave. Or you weren’t listening last time.']],
 zbSarg:[['','Zwei Männer tragen einen Sarg über den Weg. Sie ziehen die Hüte. Der Sarg niest.','Two men are carrying a coffin across the road. They take off their hats. The coffin sneezes.'],
  ['Sargträger','Das war ich.','That was me.'],['','Es war nicht er.','It was not him.']],
 zbSargGes:[['K','Gesundheit.','Bless you.'],['','„Danke“, sagt der Sarg.','“Thank you,” says the coffin.'],
  ['','Die Männer sehen Kael an. Kael sieht in den Himmel, wo gerade nichts Besonderes ist. Dann tragen sie den Sarg weiter, sehr schnell für eine Beerdigung.','The men look at Kael. Kael looks up at the sky, where nothing special is happening. Then they carry the coffin on, very fast for a funeral.']],
 zbSargAuf:[['','Im Sarg liegt ein Schattenkind und hält sich die Nase zu. Zu spät.','In the coffin lies a shadow child, pinching its nose. Too late.',zbSiegel],
  ['Sargträger','Bitte. Es sind noch zwei Stunden bis zum Pass.','Please. It’s only two more hours to the pass.']],
 zbSargZu:[['','Kael legt den Deckel zurück. Vorsichtig, damit nichts klemmt.','Kael puts the lid back. Carefully, so nothing gets pinched.'],
  ['K','Darin liegt ein Toter. Ich habe nachgesehen.','There’s a dead man inside. I checked.'],['Cassian','Aber er hat doch gen...','But he snee...',zbHat('cassian')],['Brann','Er ist tot, Junge.','He’s dead, lad.',zbHat('brann')]],
 zbSargMelden:[['','Die nächste Streife nimmt den Sarg mit. Sie tragen ihn schlechter als die beiden Männer.','The next patrol takes the coffin away. They carry it worse than the two men did.'],
  ['K','Ein Schatten in einem Sarg. Wie passend.','A shadow in a coffin. How fitting.'],['','Keiner lacht.','No one laughs.']],
 zbZiege:[['Kleiner Hirte','Habt Ihr Trulla gesehen? Sie ist weiß und hat schlechte Laune.','Have you seen Trulla? She’s white and in a bad mood.'],['K','Ist das deine Schwester?','Is that your sister?'],['Kleiner Hirte','Meine Ziege.','My goat.']],
 zbZiegeNox:[['','Nox schnuppert, läuft einen Bogen und kommt mit einer Ziege zurück. Eigentlich kommt die Ziege mit Nox zurück. Sie hat ihn am Ohr.','Nox sniffs, runs in a circle and comes back with a goat. Actually, the goat comes back with Nox. She has him by the ear.']],
 zbZiegeSuch:[['','Sie suchen hinter jedem Busch. Nach einer halben Stunde merkt Kael, dass jemand die ganze Zeit an {seinem|ihrem} Umhang kaut.','They search behind every bush. After half an hour, Kael notices that someone has been chewing on {his|her} cloak the whole time.']],
 zbZiegeNach:[['Kleiner Hirte','Trulla! ...Sie mag Euch. Das heißt nichts. Sie mag auch Disteln. Hier, ihr Käse. Der ist besser als sie.','Trulla! ...She likes you. That doesn’t mean much. She likes thistles, too. Here, have some of her cheese. It’s nicer than she is.']],
 zbDeser:[['','Hinter einem Busch vergräbt jemand eine Ordensrüstung. Er ist schon bei den Handschuhen.','Behind a bush, someone is burying a suit of Order armor. He’s already down to the gauntlets.'],
  ['Ritter ohne Umhang','Ich... pflanze.','I’m... planting.'],['K','Eine Rüstung?','A suit of armor?'],['Ritter ohne Umhang','Vielleicht wächst was Besseres nach.','Maybe something better will grow.']],
 zbDeserHilf:[['','Kael drückt die Erde fest. Der Mann steht im Hemd da und atmet, als hätte er es gerade erst gelernt.','Kael presses the soil down. The man stands there in his shirt and breathes as if he had only just learned how.'],
  ['Ritter ohne Umhang','Auf meiner Liste stand das Dorf, in dem ich geboren bin. Mehr war es nicht.','The village I was born in was on my list. That’s all it was.'],
  ['Cassian','Ich habe Euch nie gesehen. ...Ich werde darin langsam gut.','I never saw you. ...I’m getting good at this.',zbHat('cassian')]],
 zbDeserMeld:[['K','Ein Eid ist ein Eid.','An oath is an oath.'],['','Der Mann nickt. Er gräbt die Rüstung wieder aus und putzt sie, bevor die Streife kommt.','The man nods. He digs the armor back up and polishes it before the patrol arrives.']],
 /* Überfälle */
 zbHanka0:[['Rote Hanka','Geld oder Leben! Eins von beidem reicht. Wir sind ja keine Unmenschen.','Your money or your life! Either one will do. We’re not monsters.']],
 zbHankaSieg:[['Rote Hanka','Schon gut, schon gut! Behaltet beides!','All right, all right! Keep them both!']],
 zbHankaZahlt:[['Rote Hanka','Sehr vernünftig. Beehrt uns bald wieder.','Very sensible. Do come again.']],
 zbHankaSonne:[['K','Im Namen der Sonne, tretet zur Seite!','In the name of the Sun, step aside!']],
 zbHankaFlucht:[['Rote Hanka','Moment. Sonne. Siegel. Diese Augen... Jungs, das ist {der aus dem Lied|die aus dem Lied}!','Hold on. Sun. Seal. Those eyes... Boys, it’s the one from the song!'],
  ['','Sie sind so schnell weg, dass ein Stiefel stehen bleibt. Im Stiefel ist Gold.','They’re gone so fast that a boot stays behind. There’s gold in the boot.']],
 zbHankaLach:[['Rote Hanka','Welche Sonne? Es ist bewölkt.','What Sun? It’s cloudy.']],
 zbHankaA:[['Rote Hanka','Geld oder... Ach. Ihr. Meine Rippe tut immer noch weh.','Your money or... Oh. You. My rib still hurts.'],['Rote Hanka','Heute sind wir mehr. Das ist der ganze Plan.','There are more of us today. That’s the whole plan.']],
 zbHankaB:[['Rote Hanka','Unser Lieblingskunde! Der Preis ist gestiegen. Alles wird teurer.','Our favorite customer! The price has gone up. Everything’s getting more expensive.']],
 zbHankaC:[['Rote Hanka','Wir haben beraten. Ab heute machen wir es andersherum: Wir zahlen, und Ihr geht vorbei.','We’ve talked it over. From today we’ll do it the other way around: we pay, and you walk past.'],
  ['K','Das ist Schutzgeld.','That’s protection money.'],['Rote Hanka','Nein, nein. Schutzgeld nimmt der Orden. Das hier ist freiwillig.','No, no. Protection money is what the Order takes. This is voluntary.']],
 zbKoeder:[['Verletzter','Hilfe! Mein Bein! Es ist gebrochen. Dieses hier. Glaube ich.','Help! My leg! It’s broken. This one. I think.']],
 zbKoederFalsch:[['','Das Bein ist gesund. Es ist sogar das falsche. Im Gebüsch hustet jemand und sagt: „Pssst.“','The leg is fine. It’s even the wrong one. In the bushes, someone coughs and says, “Shhh.”'],['Verletzter','...Jetzt?','...Now?'],['','„Jetzt“, sagt das Gebüsch.','“Now,” say the bushes.']],
 zbKoederTrank:[['','Der Mann trinkt den Heiltrank in einem Zug und springt auf.','The man downs the potion in one gulp and jumps up.'],['Verletzter','Ein Wunder! Jungs, ein Wunder! Kommt raus!','A miracle! Boys, it’s a miracle! Come on out!']],
 zbKoederEcht:[['','Das Bein ist wirklich gebrochen. An zwei Stellen. Der Mann versucht zu lächeln und lässt es dann.','The leg really is broken. In two places. The man tries to smile, then gives up.'],['Verletzter','Es ist wohl doch dieses.','It’s this one after all.']],
 zbKoederDank:[['Verletzter','Drei sind vorbeigegangen. Alle drei haben gesagt, es ist bestimmt eine Falle. Ich kann es ihnen nicht verdenken.','Three people walked past. All three said it had to be a trap. I can’t blame them.'],['Verletzter','Hier. Ich wollte es verkaufen, aber heute verkaufe ich nichts mehr.','Here. I was going to sell it, but I’m not selling anything else today.']],
 zbKoederWegF:[['','Kael geht weiter. Hinter dem Busch sagt jemand: „Ich hab dir gesagt, nimm das andere Bein.“','Kael walks on. Behind the bush someone says, “I told you to use the other leg.”']],
 zbKoederWegE:[['','Kael geht weiter. Der Mann ruft noch eine Weile. Dann ruft er nicht mehr.','Kael walks on. The man keeps calling for a while. Then he stops calling.']],
 zbWagen:[['Fuhrhändler','Hilfe! Sie nehmen den Käse! ALLES, nur nicht den Käse!','Help! They’re taking the cheese! ANYTHING but the cheese!']],
 zbWagenSieg:[['Fuhrhändler','Er ist unverletzt! Der Käse, meine ich. Ich auch, danke der Nachfrage. Was schulde ich Euch?','It’s unharmed! The cheese, I mean. So am I, thanks for asking. What do I owe you?']],
 zbWagenGold:[['Fuhrhändler','Ehrlich verdient. Der Käse hätte mehr gekostet.','Honestly earned. The cheese would have cost me more.']],
 zbWagenNix:[['Fuhrhändler','Nichts? Gar nichts? Das glaubt mir ja keiner. Dann nehmt wenigstens das. Es lag auf dem Käse.','Nothing? Nothing at all? No one’s going to believe me. Then at least take this. It was lying on the cheese.']],
 zbWagenWeg:[['','Kael geht weiter. Hinter {ihm|ihr} fängt ein erwachsener Mann an zu weinen.','Kael walks on. Behind {him|her}, a grown man begins to cry.']],
 zbKorn:[['Ordensritter','{Bruder|Schwester}! Sie nehmen die Säcke! Haltet sie auf!','{Brother|Sister}! They’re taking the sacks! Stop them!'],['','Drei Schatten stehen am Wagen des Ordens. Einer hat einen Sack auf dem Rücken und kommt kaum vom Fleck.','Three shadows stand by the Order’s wagon. One has a sack on its back and can barely move.']],
 zbKornFrag:[['K','Woher kommt das Korn?','Where does the grain come from?'],['Ordensritter','Aus den Dörfern. Also, aus denen, die jetzt leer sind.','From the villages. Well, the ones that are empty now.'],['','Auf jedem Sack steht ein Name. Nicht der des Ordens.','There is a name on every sack. It isn’t the Order’s.']],
 zbKornKampf:[['Ordensritter','Danke! Der Hohepriester wird davon hören. Und Ihr bekommt einen Teil. Vom Gold, nicht vom Korn. Das Korn ist abgezählt.','Thank you! The High Priest will hear of this. And you’ll get a share. Of the gold, not the grain. The grain has been counted.']],
 zbKornFrei:[['','Kael bindet sich den Schuh. Es dauert sehr lange. Es ist ein komplizierter Schuh.','Kael ties a shoelace. It takes a very long time. It’s a complicated shoe.'],
  ['Ordensritter','...Seid Ihr bald fertig?','...Are you almost done?'],['K','Gleich.','Almost.'],['','Als Kael aufsteht, sind die Schatten fort. Auf dem Boden liegt eine Spur aus Körnern. Ein Vogel frisst sie auf, von hinten nach vorn.','When Kael stands up, the shadows are gone. A trail of grain lies on the ground. A bird is eating it up, from the far end first.']],
 zbMimi:[['','Drei Kinder springen aus dem Gebüsch. Sie haben Holzschwerter und einen Plan. Der Plan hört hier auf.','Three children jump out of the bushes. They have wooden swords and a plan. The plan ends here.'],
  ['Räuberhauptfrau Mimi','Überfall! Gebt uns Euer ganzes Gold! Oder was Süßes!','This is a robbery! Give us all your gold! Or something sweet!']],
 zbMimiGold:[['Räuberhauptfrau Mimi','Fünf?! ...Das hat noch nie geklappt. Was macht man jetzt?','Five?! ...That’s never worked before. What do we do now?'],['Brann','Weglaufen, Kleine.','Now you run, kid.',zbHat('brann')]],
 zbMimiFall:[['','Kael greift sich an die Brust, taumelt dreimal im Kreis und fällt um. Sehr überzeugend.','Kael clutches at {his|her} chest, staggers around in three circles and falls over. Very convincing.'],
  ['Cassian','KAEL! ...Oh. Ach so. AAAH, ICH AUCH!','KAEL! ...Oh. I see. AAAH, ME TOO!',zbHat('cassian')],['Räuberhauptfrau Mimi','Gewonnen! Gewonnen! Hier, das ist die Belohnung für gutes Verlieren.','We won! We won! Here, this is a prize for losing nicely.']],
 zbMimiStreng:[['','Kael guckt streng. Das kleinste Kind fängt an zu weinen. Mimi gibt ihm ihr Schwert zum Festhalten.','Kael looks stern. The smallest child starts to cry. Mimi gives it her sword to hold.']],
 zbMimiEnde:[['Räuberhauptfrau Mimi','Wir üben nur. Für den Fall, dass die Echten kommen.','We’re just practicing. In case the real ones come.'],['K','Welche Echten? Räuber?','The real ones? Robbers?'],
  ['Räuberhauptfrau Mimi','Nein. Die mit der Sonne drauf.','No. The ones with the sun on.'],['','Sie sieht auf Kaels Brust. Dann winkt sie trotzdem.','She looks at Kael’s chest. Then she waves anyway.']],
 zbGabel:[['','Drei Schatten treten auf den Weg. Sie haben Mistgabeln und halten sie falsch herum. Dann richtig.','Three shadows step onto the road. They have pitchforks and are holding them the wrong way around. Then the right way.'],
  ['Schatten','Das ist für Weidenau.','This is for Weidenau.'],['K','Weidenau ist befreit.','Weidenau has been freed.'],['Schatten','Ja. Von uns.','Yes. Of us.']],
 zbGabelTot:[['','Es war kein langer Kampf. Am Stiel einer Mistgabel sind Kerben, eine für jede Ernte. Es sind einunddreißig.','It wasn’t a long fight. There are notches on the handle of one pitchfork, one for every harvest. There are thirty-one.']],
 zbGabelWehr:[['','Kael wehrt nur ab. Einen Schlag, zehn Schläge, dreißig. Irgendwann stehen alle nur noch da und keuchen.','Kael only blocks. One blow, ten blows, thirty. In the end, everyone just stands there, panting.'],
  ['Schatten','Warum schlägst du nicht zurück?','Why don’t you hit back?'],['K','Ich weiß es nicht.','I don’t know.'],['','Sie gehen. Einer lässt seine Gabel liegen. Er sieht aus, als wäre er sie gern los.','They leave. One of them drops his pitchfork. He looks glad to be rid of it.']],
 zbWrack:[['','Ein Handkarren mit gebrochener Achse. Niemand ist da. Unter der Plane liegt noch etwas.','A handcart with a broken axle. No one is around. Something is still lying under the canvas.']],
 zbWrackGut:[['','Unter der Plane: ein Beutel, eine Flasche und ein Zettel. „Nehmt es, wir können es nicht mehr tragen.“','Under the canvas: a purse, a bottle and a note. “Take it. We can’t carry it any farther.”']],
 zbWrackFalle:[['','Unter der Plane bewegt es sich. Dann bewegt es sich nicht mehr unter der Plane.','Something moves under the canvas. Then it isn’t under the canvas anymore.']],
 zbWrackBrief:[['','Unter der Plane liegt ein Brief ohne Umschlag. „Liebe Jette, wenn du das liest, sind wir schon drüben. Der Kessel steht im Karren. Bring ihn mit. Und komm.“','Under the canvas lies a letter without an envelope. “Dear Jette, if you’re reading this, we’re already across. The kettle is in the cart. Bring it with you. And come.”'],
  ['','Der Kessel steht noch im Karren.','The kettle is still in the cart.'],['','Kael legt den Brief zurück, genau so, wie er lag.','Kael puts the letter back exactly the way it lay.']],
 zbBaum:[['','Ein Mann sitzt auf einem Baum. Unter dem Baum sitzen drei Schattenhunde und warten.','A man is sitting in a tree. Beneath the tree sit three shadow hounds, waiting.'],['Mann im Baum','Guten Abend! Schöne Nacht. Falls Ihr gerade nichts vorhabt...','Good evening! Lovely night. If you’re not doing anything right now...']],
 zbBaumNox:[['','Nox setzt sich vor die drei Hunde und gähnt. Man sieht dabei alle Zähne. Die Hunde erinnern sich an einen Termin.','Nox sits down in front of the three hounds and yawns. It shows all his teeth. The hounds remember they have somewhere to be.']],
 zbBaumDank:[['Mann im Baum','Danke! Wartet, ich komme runter. ...Ich bleibe noch kurz. Fangt!','Thank you! Wait, I’m coming down. ...I’ll stay a bit longer. Catch!']],
 zbBaumWeg:[['Mann im Baum','Kein Problem! Ich wohne jetzt einfach hier!','No problem! I’ll just live here now!']],
 /* Fremde Lagerfeuer */
 zbKuni0:[['Alter Soldat Kunibert','Setzt Euch. Das Feuer reicht für alle, die Suppe für zwei.','Sit down. There’s fire enough for everyone, and soup enough for two.'],
  ['Alter Soldat Kunibert','Ich war auch mal ein Held. Drei Tage haben wir eine Brücke gehalten. Dafür gab es eine Medaille.','I was a hero once, too. We held a bridge for three days. They gave me a medal for it.'],
  ['K','Das muss eine große Schlacht gewesen sein.','It must have been a great battle.'],['Alter Soldat Kunibert','Am vierten Tag haben wir gefragt, was die anderen eigentlich wollten. Sie wollten nach Hause.','On the fourth day, we asked the others what they actually wanted. They wanted to go home.'],
  ['','Er rührt lange in der Suppe.','He stirs the soup for a long time.']],
 zbKuni1:[['Alter Soldat Kunibert','Ihr wieder. Rutscht rüber, ich stricke.','You again. Shove over, I’m knitting.'],['K','Socken?','Socks?'],
  ['Alter Soldat Kunibert','Für jeden, der wegen mir keine mehr braucht, ein Paar. Ich bin bei vierundvierzig. Das Stricken hilft. Das Zählen nicht.','A pair for everyone who doesn’t need them anymore because of me. I’m at forty-four. The knitting helps. The counting doesn’t.'],
  ['Alter Soldat Kunibert','Zählt Ihr?','Do you count?'],['K','Das Licht zählt für mich.','The Light counts for me.',zbSiegel],['Alter Soldat Kunibert','Praktisch. So einen hatte ich auch.','Convenient. I had someone like that, too.',zbSiegel],['K','Seit Kurzem.','I’ve just started.',zbOhne],['Alter Soldat Kunibert','Dann braucht Ihr mehr Wolle.','Then you’ll need more wool.',zbOhne]],
 zbKuni2:[['Alter Soldat Kunibert','Heute ist es ganz still in meinem Kopf. Das ist selten. Setzt Euch dazu und macht es nicht voll.','It’s all quiet in my head tonight. That’s rare. Sit with me and don’t fill it up.'],
  ['','Sie sitzen da und sagen nichts. Das Holz knackt. Irgendwann schläft Kunibert im Sitzen ein.','They sit there and say nothing. The wood crackles. At some point, Kunibert falls asleep sitting up.'],['','Neben Kaels Stiefeln liegt ein Paar Socken. Es passt.','Next to Kael’s boots lies a pair of socks. They fit.']],
 zbKuniNach:[['Alter Soldat Kunibert','Schlaft ruhig. Ich halte Wache. Ich kann das nicht mehr abstellen.','Go ahead and sleep. I’ll keep watch. I can’t switch it off anymore.']],
 zbLeer:[['','Das Feuer brennt, der Topf dampft, und in der Grütze stecken noch die Löffel. Niemand ist da.','The fire is burning, the pot is steaming, and the spoons are still standing in the porridge. No one is here.'],
  ['K','Sie sind vor den Schatten geflohen. Wir kommen gerade rechtzeitig.','They fled from the shadows. We’re just in time.'],['Lyra','Vor wem, Kael? Wir sind die Einzigen auf dem Weg.','From whom, Kael? We’re the only ones on the road.',zbHat('lyra')]],
 zbLeerEss:[['','Es schmeckt gut. Sieben Löffel stecken im Topf. Einer davon ist sehr klein.','It tastes good. There are seven spoons in the pot. One of them is very small.']],
 zbLeerWart:[['','Kael wartet. Im Gebüsch knackt es, und dann knackt es sehr lange nicht mehr.','Kael waits. Something cracks in the bushes, and then, for a very long time, nothing does.'],['','Da wartet noch jemand. Und zwar darauf, dass Kael geht.','Someone else is waiting, too. They’re waiting for Kael to leave.']],
 zbLeerGib:[['','Kael legt etwas neben den Topf und geht ein paar Schritte. Als {er|sie} sich umdreht, ist der kleinste Löffel weg.','Kael puts something down beside the pot and walks a few steps away. When {he|she} turns around, the smallest spoon is gone.'],['K','Dankbar sind sie jedenfalls. Wer auch immer.','They’re grateful, at any rate. Whoever they are.']],
 zbWiege:[['','Drei Schatten sitzen am Feuer. Einer von ihnen singt. Das Siegel macht ein Kratzen daraus.','Three shadows are sitting by the fire. One of them is singing. The seal turns it into a scratching sound.'],['','Sie haben Kael nicht bemerkt.','They haven’t noticed Kael.']],
 zbWiegeKampf:[['','Es ist sehr still ohne das Kratzen.','It is very quiet without the scratching.'],['K','So ist es besser.','That’s better.'],['','Kael summt den ganzen Weg etwas. Als Lyra fragt, was es ist, weiß {er|sie} es nicht.','Kael hums something all the way. When Lyra asks what it is, {he|she} doesn’t know.',zbHat('lyra')]],
 zbWiegeHoer:[['','Kael bleibt hinter einem Baum stehen. Nur kurz. Nach einer Weile kennt {er|sie} die Melodie unter dem Kratzen. Drei Töne, immer wieder.','Kael stops behind a tree. Just for a moment. After a while, {he|she} knows the melody beneath the scratching. Three notes, over and over.'],
  ['','Der kleinste Schatten schläft ein. Der größte deckt ihn mit seinem Mantel zu und friert.','The smallest shadow falls asleep. The biggest one covers it with a coat and shivers.'],['K','Gehen wir. Es sind zu viele.','Let’s go. There are too many of them.'],['Brann','Es sind drei. Und eins davon schläft.','There are three. And one of them’s asleep.',zbHat('brann')]],
 zbOffen:[['Flüchtende','Setzt Euch. Aber auf die andere Seite.','Sit down. But on the other side.'],['','Kael setzt sich auf die andere Seite. Zwischen ihnen brennt das Feuer. Jemand schiebt eine Schüssel herüber, mit einem langen Stock.','Kael sits down on the other side. The fire burns between them. Someone pushes a bowl across, with a long stick.'],
  ['Flüchtende','Mein Junge will wissen, ob Ihr das Lied kennt.','My boy wants to know if you know the song.'],['','Drei Töne, immer wieder. Diesmal kratzt nichts.','Three notes, over and over. This time, there’s no scratching.'],['K','Ja. Ich kenne es.','Yes. I know it.']],
 zbKoch:[['Feldköchin Babette','Ihr kommt genau richtig! Probiert! Nicht riechen. Probieren.','You’re just in time! Taste this! Don’t smell it. Taste it.']],
 zbKoch2:[['Feldköchin Babette','Ihr lebt ja noch! Dann war das letzte Rezept gut. Hier ist ein neues.','You’re still alive! Then the last recipe was a good one. Here’s a new one.']],
 zbKochGut:[['','Es ist das Beste, was Kael je gegessen hat. Cassian hat Tränen in den Augen.','It’s the best thing Kael has ever eaten. Cassian has tears in his eyes.',zbHat('cassian')],['','Es ist das Beste, was Kael je gegessen hat.','It’s the best thing Kael has ever eaten.',()=>!has('cassian')],['Feldköchin Babette','Wirklich? Verflixt. Ich habe mir nicht gemerkt, was drin ist.','Really? Drat. I didn’t write down what’s in it.']],
 zbKochSchlecht:[['','Es schmeckt nach Stiefel. Dann nach heißem Stiefel. Dann schmeckt Kael eine Weile gar nichts mehr.','It tastes of boot. Then of hot boot. Then, for a while, Kael can’t taste anything at all.'],['Feldköchin Babette','Zu viel Stiefel?','Too much boot?'],['Feldköchin Babette','Nehmt den Tee. Den hat meine Schwester gemacht.','Have some tea. My sister made it.']],
 zbKochScharf:[['','Es ist scharf. Kael sieht kurz die Zukunft. Sie ist auch scharf.','It’s spicy. For a moment, Kael sees the future. It’s spicy, too.'],['','Aber alle sind hellwach.','But everyone is wide awake.']],
 zbKochNox:[['','Nox leckt den Löffel ab. Dann den Topf. Dann die Köchin.','Nox licks the spoon. Then the pot. Then the cook.'],['Feldköchin Babette','ENDLICH jemand mit Geschmack!','FINALLY, someone with taste!']],
 zbKochNein:[['Feldköchin Babette','Das sagen alle. Dann kocht Euch selbst was, das Feuer ist ja da.','That’s what they all say. Then cook something yourselves. The fire’s right there.']],
 zbStreife:[['Ordensritter','Kael! Setz dich zu uns! Wir reden gerade über Weidenau. Wie viele waren es? Hundert?','Kael! Come sit with us! We were just talking about Weidenau. How many were there? A hundred?']],
 zbStreifeA:[['Ordensritter','HUNDERT! Ich habe es doch gesagt! Trinkt, Leute! Auf hundert!','A HUNDRED! I told you! Drink up, everyone! To a hundred!'],['','Alle trinken. Es ist ein guter Abend. Nur Lyra sitzt auf der anderen Seite, wo der Rauch hinzieht.','Everyone drinks. It’s a good evening. Only Lyra sits on the other side, where the smoke is blowing.',zbHat('lyra')]],
 zbStreifeB:[['K','Ich habe nicht gezählt.','I didn’t count.'],['Ordensritter','So viele, dass {er|sie} nicht mehr zählen konnte!','So many that {he|she} lost count!'],['','Das hatte Kael nicht gesagt.','That isn’t what Kael said.']],
 zbStreifeC:[['K','Einer hatte Schafe.','One of them had sheep.'],['Ordensritter','...Was?','...What?'],['K','Der Hirte. Er hatte Schafe. Ich denke manchmal daran, wer die jetzt füttert.','The shepherd. He had sheep. Sometimes I wonder who feeds them now.'],
  ['','Danach reden sie über das Wetter. Der jüngste Ritter schenkt Kael nach, ohne etwas zu sagen, und seine Hand zittert.','After that, they talk about the weather. The youngest knight refills Kael’s cup without a word, and his hand is shaking.']],
 zbDoppel:[['','Am Feuer sitzt jemand. Kaels Rüstung. Kaels Haare. Kaels Hände.','Someone is sitting by the fire. Kael’s armor. Kael’s hair. Kael’s hands.'],['','Die anderen sehen niemanden.','The others don’t see anyone.'],['','„Setz dich“, sagt die Gestalt. „Du bist spät dran.“','“Sit down,” the figure says. “You’re late.”']],
 zbDoppelSitz:[['','„Wie viele?“, fragt die Gestalt.','“How many?” the figure asks.'],['K','Ich habe nicht gezählt.','I didn’t count.'],['','„Doch“, sagt die Gestalt freundlich. „Ich schon.“','“Yes, you did,” the figure says kindly. “I did.”'],
  ['','Kael blinzelt. Das Feuer ist kalt. Hier hat seit Tagen keines gebrannt. In der Asche liegt etwas.','Kael blinks. The fire is cold. None has burned here for days. Something is lying in the ashes.']],
 zbDoppelAus:[['','Kael tritt das Feuer aus. Darunter ist die Asche kalt, als hätte hier nie eines gebrannt.','Kael stamps out the fire. The ashes underneath are cold, as if none had ever burned here.'],['K','Ein Trugbild. Die Schatten werden besser.','An illusion. The shadows are getting better.'],['','Auf dem Boden sind zwei Sitzabdrücke. Beide passen zu Kael.','There are two marks on the ground where someone sat. Both of them fit Kael.']]
});

// Strophen von Malvine: die neueste passende zuerst
const ZB_LIED=[
 {w:f=>f.koloss,de:'„Im Kerker, da stand einer, groß und in Ketten, / der schmiedete Eisen für Sonnen und Betten. / Er kannte den Ritter noch klein wie ein Kind. / Nun schmiedet kein Schmied mehr, nun heult nur der Wind.“',
  en:'“A giant in chains in the dungeon once stood, / who’d hammered their horseshoes and mended their wood. / He’d known that same knight as a child at his door. / The wind works the bellows. There’s no smith anymore.”'},
 {w:f=>f.hexe,de:'„Die Hexe im Nebel, die kochte Tee, / der half gegen Husten und Heimweh und Weh. / Der Kessel ist kalt, und das Kraut ist verdorrt. / Nun hustet das Tal, und der Nebel ist fort.“',
  en:'“The witch in the mist had a kettle of tea / that cured you of coughing and scrapes on the knee. / The kettle is cold and the herbs have gone brown. / The mist’s lifted now, and there’s coughing in town.”'},
 {w:f=>f.hauke,de:'„Ein Käpten fuhr Boote hinaus in die Nacht, / wer mitfuhr, das hat er dem Meer nur gesagt. / Er selbst blieb am Ufer und winkte dem Kahn. / Dann kam eine Sonne, noch vor Morgen, an.“',
  en:'“A captain sent boats out to sea in the night, / and nobody knows where they went with their light. / He stayed on the shore and he waved them away. / A sun came to meet him, and it wasn’t day.”'},
 {w:f=>f.hirte,de:'„In Weidenau stand ein Hirt vor der Tür / mit Schafen und Stock und sonst nichts dafür. / Nun grast dort die Herde, zufrieden und dick, / und keiner zählt abends die Schafe zurück.“',
  en:'“A shepherd stood guard at Weidenau’s gate / with a crook and some sheep and a supper gone late. / The flock’s on its own now and growing quite stout, / and no one counts in what the dawn counted out.”'},
 {w:()=>1,de:'„Da kam wer geritten mit Sonne im Schild, / die Augen so blank und der Blick so mild. / Es klopfte, es hieß: Nun wird alles gut. / Da griffen die Leute ganz schnell nach dem Hut.“',
  en:'“There came someone riding, the sun on their chest, / who knocked and said, ‘Now it will be for the best.’ / The people all nodded, all smiling and bright, / and packed up their things and were gone in the night.”'}];
for(const l of ZB_LIED)I18N_D[l.de]=l.en;
// Zirzas Karten: [Deutsch, Englisch, Bedingung]
const ZB_KARTEN_TEXT=[
 ['Ich sehe jemanden, der sich für die Sonne hält. Er wirft einen sehr langen Schatten.','I see someone who thinks they are the sun. They cast a very long shadow.'],
 ['Hier liegt der Wolf. Er wird Euch treu sein. Das kostet nichts extra, das sieht man ja.','Here is the wolf. He will be true to you. No extra charge, anyone can see that.',()=>has('wolf')],
 ['Ein Apfelbaum. Zwei Kinder darunter. Eines davon seid Ihr. Das andere sucht Euch noch.','An apple tree. Two children beneath it. One of them is you. The other is still looking for you.',()=>S.chap>=2],
 ['Hütet Euch vor Leuten mit einem Siegel auf der Brust. ...Oh. Na ja. Die Karten meinen das bestimmt allgemein.','Beware of people with a seal on their chest. ...Oh. Well. I’m sure the cards mean that in general.',zbSiegel],
 ['Ihr werdet einen Fehler machen. Nein, wartet. Ihr habt ihn schon gemacht. Die Karten sind etwas langsam.','You will make a mistake. No, wait. You already have. The cards are a little slow.'],
 ['Diese Karte ist leer. Sie war noch nie leer. ...Zehn Gold zurück. Und jetzt geht, bitte.','This card is blank. It has never been blank before. ...Here’s your ten gold back. And now please go.',()=>S.chap>=3]];
for(const k of ZB_KARTEN_TEXT)I18N_D[k[0]]=k[1];

wrEN({
 'Hausierer Fips':'Fips the Peddler','Eilbote':'Courier','Zirza':'Zirza','Alter Soldat Kunibert':'Old Soldier Kunibert','Rote Hanka':'Red Hanka','Spielfrau Malvine':'Malvine the Minstrel','Feldköchin Babette':'Babette the Camp Cook','Brückenzöllner':'Bridge Toll Collector','Räuberhauptfrau Mimi':'Robber Chief Mimi',
 'Alter Pilger':'Old Pilgrim','Pilgerin':'Pilgrim','Sargträger':'Coffin Bearer','Kleiner Hirte':'Little Goatherd','Ritter ohne Umhang':'Knight without a Cloak','Verletzter':'Injured Man','Fuhrhändler':'Wagon Merchant','Mann im Baum':'Man in the Tree','Familienvater':'Father',
 'Den richtigen Weg zeigen':'Point him the right way','In die falsche Richtung schicken':'Send him the wrong way','Nach der Nachricht fragen':'Ask about the message',
 'Die Hand auflegen':'Lay a hand on her','Einen Kräutertee geben':'Give her an herbal tea','Angreifen':'Attack','Durchlassen':'Let them pass','Das Rad richten':'Fix the wheel',
 'Zehn Gold für das Lied':'Ten gold for the song','Fünf Gold zahlen':'Pay five gold','Zwanzig Gold zahlen':'Pay twenty gold','Um die Schranke herumgehen':'Walk around the barrier',
 'Zehn Gold für die Karten':'Ten gold for the cards','Den Sarg öffnen':'Open the coffin','„Gesundheit“ sagen':'Say “Bless you”','Den Deckel zumachen':'Close the lid','Der Streife melden':'Report it to the patrol',
 'Suchen helfen':'Help search','Beim Graben helfen':'Help him dig','Ihn melden':'Report him','Kämpfen':'Fight','„Im Namen der Sonne!“':'“In the name of the Sun!”',
 'Einen Heiltrank geben':'Give him a potion','Genauer hinsehen':'Take a closer look','Dem Händler helfen':'Help the merchant','Gold annehmen':'Accept gold','Nichts annehmen':'Accept nothing',
 'Die Schatten verjagen':'Drive off the shadows','Nach dem Korn fragen':'Ask about the grain','Sich den Schuh binden':'Tie a shoelace','Fünf Gold geben':'Give five gold','Sich besiegt geben':'Play dead','Streng gucken':'Look stern',
 'Nur abwehren':'Only block','Durchsuchen':'Search it','Liegen lassen':'Leave it','Die Hunde vertreiben':'Drive off the hounds','Nox gähnen lassen':'Let Nox yawn',
 'Etwas essen':'Eat something','Warten':'Wait','Etwas dalassen (20 Gold)':'Leave something (20 gold)','Zuhören':'Listen','Leise weitergehen':'Walk on quietly',
 'Probieren':'Taste it','Höflich ablehnen':'Politely decline','Nox probieren lassen':'Let Nox taste it','„Hundert.“':'“A hundred.”','„Ich habe nicht gezählt.“':'“I didn’t count.”','„Einer hatte Schafe.“':'“One of them had sheep.”',
 'Sich setzen':'Sit down','Das Feuer austreten':'Stamp out the fire','Nichts kaufen':'Buy nothing','Was darf es sein?':'What will it be?',
 'Im Norden flackert ein fremdes Feuer.':'A stranger’s fire is flickering to the north.','Im Süden flackert ein fremdes Feuer.':'A stranger’s fire is flickering to the south.','Im Westen flackert ein fremdes Feuer.':'A stranger’s fire is flickering to the west.','Im Osten flackert ein fremdes Feuer.':'A stranger’s fire is flickering to the east.',
 'Jemand ruft um Hilfe!':'Someone is calling for help!','Da vorne streitet jemand.':'Someone is arguing up ahead.','Ein zerbrochener Karren liegt am Weg.':'A broken cart lies by the road.',
 'Zwei Schatten lassen den Karren stehen und greifen an!':'Two shadows drop the cart and attack!','Hankas Bande greift an!':'Hanka’s gang attacks!','Das Gebüsch greift an!':'The bushes attack!','Räuber stehen um den Wagen!':'Robbers surround the wagon!','Die Schatten lassen die Säcke fallen!':'The shadows drop the sacks!','Schatten mit Mistgabeln!':'Shadows with pitchforks!','Es war nicht allein!':'It wasn’t alone!','Die Schattenhunde drehen sich um!':'The shadow hounds turn around!','Die Schatten am Feuer springen auf!':'The shadows leap up from the fire!',
 'Hier ist niemand mehr.':'No one is here anymore.','Die Wärme bleibt noch eine Weile.':'The warmth lingers for a while.','Kalte Asche.':'Cold ashes.',
 'Leute am Weg':'People on the Road',
 'Unterwegs treffe ich viele Leute. Sie sind freundlich, sobald sie das Siegel sehen. Manche werden so freundlich, dass sie rückwärts gehen.':'I meet many people on the road. They turn friendly as soon as they see the seal. Some turn so friendly that they walk backward.',
 'Die Leute am Weg reden, bis sie mich sehen. Dann reden sie über das Wetter. Es ist immer dasselbe Wetter.':'The people on the road talk until they see me. Then they talk about the weather. It is always the same weather.',
 'Ich habe angefangen, mir die Leute am Weg zu merken. Eine Köchin, ein Zöllner, ein alter Mann mit Wolle. Ich weiß nicht, wofür. Vielleicht, damit sie jemand gezählt hat, bevor etwas passiert.':'I’ve started remembering the people on the road. A cook, a toll collector, an old man with wool. I don’t know what for. Maybe so that someone has counted them before something happens.'
});
fRegel('{0} Gold zahlen','Pay {0} gold');
fRegel('{0} ({1} Gold)','{0} ({1} gold)');

/* ---------- Die Begegnungen ---------- */
const ZB={
 /* Reisende */
 fips:{a:'r',mehr:9,weg:1,bleibt:1,bau:[[0,0,{look:'zbfips',p:1}],[1,0,{prop:'karren',b:2}]],
  spiel:async a=>{await sz('zbFips'+(a.n?1+(a.n-1)%4:0));await zbLaden(a)},nach:a=>zbLaden(a)},
 bote:{a:'r',k:[2,3],w:()=>zbOrden(),bau:[[0,0,{look:'zbbote',p:1}]],
  spiel:async()=>{await sz('zbBote');let r=await waFrage('Den richtigen Weg zeigen','In die falsche Richtung schicken','Nach der Nachricht fragen');
   if(r===2){await sz('zbBoteTasche');r=await waFrage('Den richtigen Weg zeigen','In die falsche Richtung schicken')}
   if(r===0){await sz('zbBoteRecht');addRuf('ruf_orden',1)}else{await sz('zbBoteFalsch');addRuf('ruf_kreis',1)}}},
 pilger:{a:'r',k:[1,3],w:()=>zbSiegel(),bau:[[0,0,{look:'salt',p:1}],[1,0,{look:'trude',p:1}]],
  spiel:async()=>{await sz('zbPilger');const o=['Die Hand auflegen'];if(S.items.tee>0)o.push('Einen Kräutertee geben');o.push('Weitergehen');const r=o[await waFrage(...o)];
   if(r==='Die Hand auflegen'){await sz('zbPilgerHand');zbGold(15*S.chap)}else if(r!=='Weitergehen'){zbNimm('tee');await sz('zbPilgerTee');zbDing('feder')}}},
 karren:{a:'r',k:[1,3],w:()=>zbSiegel(),bau:[[0,0,{look:'fluechtling',p:1,g:1,shadow:1}],[1,0,{prop:'karren',b:2}],[1,1,{look:'fluechtlingin',p:1,g:1,shadow:1}]],
  spiel:async a=>{await sz('zbKarren');if(await waFrage('Angreifen','Durchlassen')===0){if(await zbKampf(a,['laeufer','laeuferin'],'Zwei Schatten lassen den Karren stehen und greifen an!'))await sz('zbKarrenKampf')}
   else{await sz('zbKarrenFrei');zbDing('trank')}}},
 familie:{a:'r',w:()=>zbOhne(),weg:1,nurWeg:1,bau:[[0,0,{look:'fluechtling',p:1}],[1,0,{prop:'karren',b:2}],[1,1,{look:'fluechtlingin',p:1}],[0,1,{look:'kind',p:1}]],
  spiel:async()=>{await sz('zbFamilie');if(await waFrage('Das Rad richten','Weitergehen')===0){await sz('zbFamilieHilf');zbDing('trank',2)}else await sz('zbFamilieGeh')}},
 lied:{a:'r',mehr:4,weg:1,bleibt:1,w:()=>zbStrophe()!=null,bau:[[0,0,{look:'zbbarde',p:1}]],
  spiel:async a=>{await sz(a.n?'zbLied2':'zbLied');const i=zbStrophe();if(i==null||S.gold<10||await waFrage('Zehn Gold für das Lied','Weitergehen')!==0)return;
   S.gold-=10;const m=zbM();m.lied=(m.lied||0)|1<<i;for(const z of gG(tr(ZB_LIED[i].de)).split(' / '))await Nar(z);await sz('zbLiedNach');zbMp();toast('Alle MP erholt')}},
 zoll:{a:'r',mehr:3,weg:1,w:()=>zbM().zoll!==-1,bleibt:1,bau:()=>[[0,0,{look:'zbzoll',p:1}],[1,0,{prop:'glschranke',b:3}],...(zbM().zoll>=1?[[1,1,{prop:'zbbrett',b:2}]]:[])],
  spiel:async()=>{const m=zbM(),n=m.zoll||0;await sz('zbZoll'+n);if(n===2){zbGold(120);m.zoll=-1;return}
   const p=n?20:5;if(S.gold>=p&&await waFrage(n?'Zwanzig Gold zahlen':'Fünf Gold zahlen','Um die Schranke herumgehen')===0){S.gold-=p;m.zoll=n+1;await sz('zbZoll'+n+'Ja')}else await sz('zbZollNein')}},
 karten:{a:'r',mehr:6,weg:1,w:()=>zbKarte()!=null,bleibt:1,bau:[[0,0,{look:'zbzirza',p:1}]],
  spiel:async a=>{await sz(a.n?'zbKarten2':'zbKarten');const i=zbKarte();if(i==null||S.gold<10||await waFrage('Zehn Gold für die Karten','Weitergehen')!==0)return;
   S.gold-=10;const m=zbM();m.karte=(m.karte||0)|1<<i;await say('Zirza',ZB_KARTEN_TEXT[i][0]);if(i===5)zbGold(10)}},
 sarg:{a:'r',k:[2,3],w:()=>zbSiegel(),bau:[[0,0,{look:'sbauer',p:1}],[1,0,{prop:'zbsarg',b:2,p:1}],[3,0,{look:'szimmer',p:1}]],
  spiel:async()=>{await sz('zbSarg');const r=await waFrage('„Gesundheit“ sagen','Den Sarg öffnen','Weitergehen');if(r===2)return;
   if(r===0){await sz('zbSargGes');addRuf('ruf_kreis',1);return}
   await sz('zbSargAuf');if(await waFrage('Den Deckel zumachen','Der Streife melden')===0){await sz('zbSargZu');addRuf('ruf_kreis',1)}else{await sz('zbSargMelden');zbGold(40*S.chap);addRuf('ruf_orden',1)}}},
 ziege:{a:'r',k:[1,3],nacht:0,bau:[[0,0,{look:'sjunge',p:1}]],
  spiel:async()=>{await sz('zbZiege');if(await waFrage('Suchen helfen','Weitergehen')!==0)return;await sz(has('wolf')?'zbZiegeNox':'zbZiegeSuch');await sz('zbZiegeNach');zbDing('trank',2)}},
 deser:{a:'r',k:[2,3],w:()=>zbOrden(),bau:[[0,0,{look:'ritter',p:1}],[1,0,{prop:'gespaten'}]],
  spiel:async()=>{await sz('zbDeser');const r=await waFrage('Beim Graben helfen','Ihn melden','Weitergehen');
   if(r===0){await sz('zbDeserHilf');zbDing('feder');addRuf('ruf_kreis',1)}else if(r===1){await sz('zbDeserMeld');zbGold(30*S.chap);addRuf('ruf_orden',1)}}},
 /* Überfälle */
 hanka:{a:'u',mehr:5,spiel:async a=>{
   const m=zbM(),st=m.hanka||0,preis=(m.hankaZ?30:20)*S.chap;// hanka = wie oft geschlagen, hankaZ = beim letzten Mal bezahlt
   if(st>=2){await sz('zbHankaC');zbGold(40*S.chap);return}
   await sz(m.hankaZ?'zbHankaB':st?'zbHankaA':'zbHanka0');
   const o=['Kämpfen'];if(S.gold>=preis)o.push(`${preis} Gold zahlen`);if(zbSiegel()&&!m.hankaS)o.push('„Im Namen der Sonne!“');const r=o[await waFrage(...o)];
   if(/zahlen$/.test(r)){zbGold(-preis);m.hankaZ=1;return sz('zbHankaZahlt')}
   if(r!=='Kämpfen'){m.hankaS=1;await sz('zbHankaSonne');if(a.v<.25+S.chap*.1){await sz('zbHankaFlucht');zbGold(25*S.chap);return}await sz('zbHankaLach')}
   if(await zbKampf(a,st?zbDrei(['bandit','banditin'],['raeuber','banditin'],['raeuber','banditin','bandit']):zbDrei(['bandit','banditin'],['bandit','banditin'],['raeuber','banditin']),'Hankas Bande greift an!')){m.hanka=st+1;m.hankaZ=0;await sz('zbHankaSieg')}}},
 koeder:{a:'u',mehr:4,ruf:'Jemand ruft um Hilfe!',bau:[[0,0,{look:'taglohn',p:1}]],
  spiel:async a=>{
   const falsch=a.v<.5,falle=async()=>{if(await zbKampf(a,zbDrei(['bandit','banditin'],['bandit','banditin'],['raeuber','bandit']),'Das Gebüsch greift an!',{alle:1}))zbDing('trank')};
   await sz('zbKoeder');let schau=0;
   while(true){const o=[];if(S.items.trank>0)o.push('Einen Heiltrank geben');if(!schau)o.push('Genauer hinsehen');o.push('Weitergehen');const r=o[await waFrage(...o)];
    if(r==='Einen Heiltrank geben'){zbNimm('trank');if(falsch){await sz('zbKoederTrank');return falle()}await sz('zbKoederDank');zbDing('aether');zbGold(20*S.chap);return}
    if(r==='Genauer hinsehen'){schau=1;await sz(falsch?'zbKoederFalsch':'zbKoederEcht');if(falsch)return falle();continue}
    return sz(falsch?'zbKoederWegF':'zbKoederWegE')}}},
 wagen:{a:'u',k:[1,3],ruf:'Jemand ruft um Hilfe!',bleibt:1,bau:[[0,0,{look:'zbfuhr',p:1}],[1,0,{prop:'karren',b:2}],[-1,1,{look:'bandit',p:1,g:1}],[2,1,{look:'banditin',p:1,g:1}]],
  spiel:async a=>{await sz('zbWagen');if(await waFrage('Dem Händler helfen','Weitergehen')!==0){a.w=2;return sz('zbWagenWeg')}
   if(!await zbKampf(a,zbDrei(['bandit','banditin'],['raeuber','banditin'],['raeuber','banditin','bandit']),'Räuber stehen um den Wagen!')){a.w=2;return}
   await sz('zbWagenSieg');if(await waFrage('Gold annehmen','Nichts annehmen')===0){await sz('zbWagenGold');zbGold(50*S.chap)}else{await sz('zbWagenNix');zbDing('feder');zbDing('aether')}}},
 korn:{a:'u',k:[2,3],w:()=>zbOrden(),ruf:'Da vorne streitet jemand.',bleibt:1,bau:[[0,0,{look:'ritter',p:1}],[1,0,{prop:'karren',b:2}],[1,1,{look:'bauer',p:1,g:1,shadow:1}],[2,1,{look:'gabel',p:1,g:1,shadow:1}]],
  spiel:async a=>{await sz('zbKorn');let r=await waFrage('Die Schatten verjagen','Sich den Schuh binden','Nach dem Korn fragen');if(r===2){await sz('zbKornFrag');r=await waFrage('Die Schatten verjagen','Sich den Schuh binden')}
   if(r===0){if(await zbKampf(a,['laeufer','horn'],'Die Schatten lassen die Säcke fallen!')){await sz('zbKornKampf');zbGold(40*S.chap);addRuf('ruf_orden',1)}else a.w=1}else{await sz('zbKornFrei');a.w=1;addRuf('ruf_kreis',1)}}},
 mimi:{a:'u',k:[1,3],nacht:0,w:()=>zbSiegel(),bau:[[0,0,{look:'zbmimi',p:1}],[1,0,{look:'sjunge',p:1}],[0,1,{look:'smaedchen',p:1}]],
  spiel:async()=>{await sz('zbMimi');const o=['Sich besiegt geben'];if(S.gold>=5)o.push('Fünf Gold geben');o.push('Streng gucken');const r=o[await waFrage(...o)];
   if(r==='Fünf Gold geben'){zbGold(-5);await sz('zbMimiGold')}else if(r==='Streng gucken')await sz('zbMimiStreng');else{await sz('zbMimiFall');zbDing('tee',2)}
   await sz('zbMimiEnde')}},
 gabel:{a:'u',k:[2,3],w:f=>zbSiegel()&&f.hirte,bau:[[0,0,{look:'gabel',p:1,g:1,shadow:1}],[1,0,{look:'bauer',p:1,g:1,shadow:1}],[0,1,{look:'baeuerin',p:1,g:1,shadow:1}]],
  spiel:async a=>{await sz('zbGabel');if(await waFrage('Kämpfen','Nur abwehren')===0){if(await zbKampf(a,['horn','laeufer','laeuferin'],'Schatten mit Mistgabeln!'))await sz('zbGabelTot')}
   else{zbLp(-.2);sfx('hit');await sz('zbGabelWehr')}}},
 wrack:{a:'u',mehr:3,weg:1,ruf:'Ein zerbrochener Karren liegt am Weg.',bau:[[0,0,{prop:'zbwrack',b:2}]],
  // Der erste Fund ist gewürfelt, danach kommt jeder der drei einmal dran
  spiel:async a=>{await sz('zbWrack');if(await waFrage('Durchsuchen','Liegen lassen')!==0)return;const m=zbM();m.wrack??=Math.floor(a.v*3);const i=(m.wrack+a.n)%3;
   if(i===0){await sz('zbWrackGut');zbGold(25*S.chap);zbDing('trank')}else if(i===1){await sz('zbWrackFalle');if(await zbKampf(a,isNight()?['skelett','flatter']:['spinne','spinne'],'Es war nicht allein!',{nacht:1}))zbDing('aether')}else await sz('zbWrackBrief')}},
 baum:{a:'u',nacht:1,bau:[[0,0,{look:'holzfaeller',p:1,wy:-21}],[0,0,{prop:'zbbaum'}],[-1,1,{look:'schattenhund',p:1,g:1}],[1,1,{look:'schattenhund',p:1,g:1}]],ruf:'Jemand ruft um Hilfe!',bleibt:1,
  spiel:async a=>{await sz('zbBaum');const o=['Die Hunde vertreiben'];if(has('wolf'))o.push('Nox gähnen lassen');o.push('Weitergehen');const r=o[await waFrage(...o)];
   if(r==='Weitergehen')return sz('zbBaumWeg');
   if(r==='Nox gähnen lassen')a.w=1;else if(!await zbKampf(a,['schattenhund','schattenhund','schattenhund'],'Die Schattenhunde drehen sich um!',{nacht:1}))return;
   if(r==='Nox gähnen lassen')await sz('zbBaumNox');await sz('zbBaumDank');zbGold(30*S.chap);zbDing('trank')}},
 /* Fremde Lagerfeuer */
 kuni:{a:'f',mehr:3,weg:1,nacht:1,rast:1,bleibt:1,bau:[[0,0,{fire:1}],[-1,0,{look:'zbkunibert',p:1}]],
  spiel:async a=>{await sz('zbKuni'+Math.min(2,a.n));if(a.n===1)zbDing('tee',2);if(a.n>=2)zbDing('feder')},nach:()=>sz('zbKuniNach')},
 leer:{a:'f',k:[1,3],w:()=>zbSiegel(),rast:1,bau:[[0,0,{fire:1}],[1,0,{prop:'zbtopf'}],[-1,1,{prop:'schuhe'}]],
  spiel:async()=>{await sz('zbLeer');const o=['Etwas essen','Warten'];if(S.gold>=20)o.push('Etwas dalassen (20 Gold)');const r=await waFrage(...o);
   if(r===0){await sz('zbLeerEss');zbLp(1)}else if(r===1)await sz('zbLeerWart');else{zbGold(-20);await sz('zbLeerGib');addRuf('ruf_kreis',1)}}},
 wiege:{a:'f',k:[1,3],nacht:1,w:()=>zbSiegel(),rast:1,bau:[[0,0,{fire:1}],[-1,0,{look:'fluechtlingin',p:1,g:1,shadow:1}],[0,-1,{look:'alter',p:1,g:1,shadow:1}],[1,0,{look:'kind',p:1,g:1,shadow:1}]],
  spiel:async a=>{await sz('zbWiege');const r=await waFrage('Zuhören','Angreifen','Leise weitergehen');
   if(r===1){if(await zbKampf(a,['laeuferin','grau'],'Die Schatten am Feuer springen auf!'))await sz('zbWiegeKampf')}else if(r===0){await sz('zbWiegeHoer');zbMp();toast('Alle MP erholt')}}},
 offen:{a:'f',weg:1,nurWeg:1,w:()=>zbOhne(),rast:1,bleibt:1,bau:[[0,0,{fire:1}],[-1,0,{look:'fluechtlingin',p:1}],[1,0,{look:'kind',p:1}]],spiel:async()=>{await sz('zbOffen');zbLp(1);zbMp()}},
 koch:{a:'f',mehr:3,weg:1,rast:1,bleibt:1,bau:[[0,0,{fire:1}],[1,0,{prop:'zbtopf'}],[-1,0,{look:'zbkoechin',p:1}]],
  spiel:async a=>{await sz(a.n?'zbKoch2':'zbKoch');const o=['Probieren'];if(has('wolf')&&!zbM().kochNox)o.push('Nox probieren lassen');o.push('Höflich ablehnen');const r=o[await waFrage(...o)];
   if(r==='Höflich ablehnen')return sz('zbKochNein');if(r!=='Probieren'){zbM().kochNox=1;await sz('zbKochNox');return zbDing('trank',2)}
   const m=zbM();m.koch??=Math.floor(a.v*3);const i=(m.koch+a.n)%3;
   if(i===0){await sz('zbKochGut');zbLp(1)}else if(i===1){zbLp(-.2);sfx('hit');await sz('zbKochSchlecht');zbDing('tee',2)}else{await sz('zbKochScharf');zbMp();toast('Alle MP erholt')}}},
 streife:{a:'f',k:[2,3],nacht:1,w:f=>zbOrden()&&f.hirte,rast:1,bleibt:1,bau:[[0,0,{fire:1}],[-1,0,{look:'ritter',p:1}],[1,0,{look:'ritter',p:1}],[0,-1,{look:'zbbote',p:1}]],
  spiel:async()=>{await sz('zbStreife');const r=await waFrage('„Hundert.“','„Ich habe nicht gezählt.“','„Einer hatte Schafe.“');await sz('zbStreife'+'ABC'[Math.max(0,r)]);if(r===0){addRuf('ruf_orden',1);zbDing('trank')}}},
 doppel:{a:'f',k:[3,3],nacht:1,w:()=>zbSiegel(),bau:()=>[[0,0,{fire:1}],[-1,0,{lk:{...lookOf(S.party[0])},p:1}]],
  spiel:async a=>{await sz('zbDoppel');const r=await waFrage('Sich setzen','Das Feuer austreten');a.w=3;await sz(r===0?'zbDoppelSitz':'zbDoppelAus');if(r===0)zbDing('aether')}}
};
for(const id in ZB)ZB[id].id=id;
wrEN({'Alle MP erholt':'All MP restored'});

const zbStrophe=()=>{const m=zbM().lied||0,i=ZB_LIED.findIndex((l,i)=>!(m&1<<i)&&l.w(S.flags));return i<0?null:i};
const zbKarte=()=>{const m=zbM().karte||0,i=ZB_KARTEN_TEXT.findIndex((k,i)=>!(m&1<<i)&&(!k[2]||k[2]()));return i<0?null:i};
// Fips hat jedes Mal drei andere Dinge dabei, jedes nur einmal, billiger oder teurer als in der Stadt
async function zbLaden(a){
  if(!a.ware){const l=Object.keys(IT).filter(k=>(!IT[k].city||S.chap>=2)&&!IT[k].fest).sort(()=>Math.random()-.5).slice(0,3);a.ware=l.map(k=>[k,Math.max(5,Math.round(IT[k].p*(a.n%4===0&&a.n?.5:.6+Math.random()*.55)))])}
  while(a.ware.length){
    const da=a.ware.filter(([,p])=>S.gold>=p);if(!da.length)break;
    const r=await ask('Was darf es sein?',[...da.map(([k,p])=>`${gT(IT[k].n)} (${p} Gold)`),'Nichts kaufen'],'Hausierer Fips');
    if(r<0||r>=da.length)break;const w=da[r];S.gold-=w[1];zbDing(w[0]);a.ware=a.ware.filter(x=>x!==w)}
}

/* ---------- Auf der Karte ---------- */
const zbBau=e=>typeof e.bau==='function'?e.bau():e.bau||[];
const zbFelder=e=>{const m=new Map();for(const[dx,dy,o]of zbBau(e))for(let i=0;i<(o.b||1);i++)m.set(dx+i+','+dy,[dx+i,dy]);return[...m.values()]};
function zbEnts(){
  const a=zbDa(),e=a&&ZB[a.id];if(!e)return[];
  const weg=o=>a.w===3||a.w===2&&o.p||a.w===1&&o.g,l=[],mensch=[];
  zbBau(e).forEach(([dx,dy,o],i)=>{if(weg(o))return;const{b,p,g:_,shadow,...r}=o,x=a.x+dx,y=a.y+dy;
    l.push({id:'zb'+i,x,y,...r,...(shadow?{shadow:!!S.seal}:{}),talk:zbReden});
    for(let k=1;k<(b||1);k++)l.push({id:`zb${i}_${k}`,x:x+k,y,spot:1,talk:zbReden});
    if(!mensch.length&&(p||!e.bau.some?.(z=>z[2].p)))mensch.push([x,y,r.wy||0])});
  // Solange noch niemand geredet hat, steht ein Zeichen darüber
  if(!a.f&&mensch.length)l.push({id:'zbz',x:mensch[0][0],y:mensch[0][1],wy:mensch[0][2],prop:'zbzeichen'});
  return l}
{const alt=ents;ents=function(){const a=alt();return S&&S.zb&&S.zb.a&&!S.tt&&!S.rb&&!S.auR?[...a,...zbEnts()]:a}}

// Sucht einen Platz: erreichbar, nicht an Ausgängen oder anderen Dingen, und kein Weg wird dadurch versperrt
function zbPlatz(e,frisch){
  const m=MAPS[S.map],voll=auVoll(),r=auFelder(S.x,S.y,60,voll),frei=new Set(r.map(f=>f.x+','+f.y)),fl=zbFelder(e),feuer=e.a==='f';
  const nahDing=(x,y)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(voll.has((x+i)+','+(y+j)))return true;return false};
  const passt=(x,y)=>{
    for(const[a,b]of fl){const X=x+a,Y=y+b;if(!frei.has(X+','+Y)||nahDing(X,Y)||Math.abs(X-S.x)+Math.abs(Y-S.y)<3||m.exits.some(q=>Math.abs(q.x-X)+Math.abs(q.y-Y)<4))return false;
      if(feuer&&!frisch&&auImBild(X,Y))return false}
    const v=new Set(voll);for(const[a,b]of fl)v.add((x+a)+','+(y+b));
    return auFelder(S.x,S.y,60,v).length===r.length-fl.length};
  const l=r.filter(f=>f.d>=4&&f.d<=(feuer||frisch?24:11)).map(f=>[Math.random(),f]).sort((a,b)=>a[0]-b[0]).slice(0,60);
  const f=l.find(([,f])=>passt(f.x,f.y));return f&&f[1]}

const zbFrei=()=>rwFrei()&&!auAktiv()&&S.flags.feld&&S.party.length>=2&&ZB_KARTEN.has(S.map);
function zbAuswahl(){
  const z=zbSt(),f=S.flags,n=isNight();
  let l=Object.values(ZB).filter(e=>(z.g[e.id]||0)<(e.mehr||1)&&(!e.k||S.chap>=e.k[0]&&S.chap<=e.k[1])&&(f.route?e.weg:!e.nurWeg)&&(e.nacht==null||!!e.nacht===n)&&(z.z[e.id]==null||z.i-z.z[e.id]>=ZB_WIEDER)&&(!e.w||e.w(f)));
  // Erst die Art, dann die Begegnung: Neues kommt eher als Bekanntes
  const arten=[...new Set(l.map(e=>e.a))],w=arten.filter(a=>a!==z.l),art=(w.length?w:arten).sort(()=>Math.random()-.5);
  return art.flatMap(a=>l.filter(e=>e.a===a).map(e=>[Math.random()+(z.g[e.id]||0)*.5,e]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]))}
// Stellt die nächste Begegnung auf. frisch = Kael betritt die Karte gerade erst. Gibt die Begegnung zurück
function zbStart(frisch){
  const z=zbSt();
  for(const e of zbAuswahl()){
    if(!e.bau&&frisch)continue;
    const p=e.bau?zbPlatz(e,frisch):{x:S.x,y:S.y};if(!p)continue;
    z.a={id:e.id,map:S.map,x:p.x,y:p.y,n:z.g[e.id]||0,v:Math.random(),t:ZB_WARTEN};
    return e}
  z.n=12;return null}
const zbHimmel=a=>{const dx=a.x-S.x,dy=a.y-S.y;return Math.abs(dy)>=Math.abs(dx)?dy<0?'Norden':'Süden':dx<0?'Westen':'Osten'};
function zbRufen(){const a=zbDa(),e=a&&ZB[a.id];if(!e)return;const t=e.ruf||(e.a==='f'?`Im ${zbHimmel(a)} flackert ein fremdes Feuer.`:'');if(t)toast(t)}
async function zbReden(){
  const a=zbDa(),e=a&&ZB[a.id];if(!e)return;
  if(a.f){
    if(e.nach&&a.w!==2&&a.w!==3)await e.nach(a);
    if(e.rast)return campfire();
    if(!e.nach)await Nar(a.w===3?'Kalte Asche.':'Hier ist niemand mehr.');return}
  if(await e.spiel(a)===false)return;
  zbFertig(a,e);
  if(e.rast&&mode==='walk')await campfire()}
function zbFertig(a,e){
  const z=zbSt();if(z.a!==a)return;
  a.f=1;if(!e.bleibt&&a.w!==3)a.w=2;
  z.g[e.id]=(z.g[e.id]||0)+1;z.z[e.id]=++z.i;z.l=e.a;z.n=rwZahl(ZB_ABSTAND);z.r=ZB_NACHRUHE;
  if(S.uw)S.uw.n=Math.min(S.uw.n||0,UW_PAUSE-20);
  if(!e.bau)delete z.a;save()}

// Kael ist weitergegangen. Wer stehen gelassen wurde, dem folgt nicht gleich der Nächste
function zbVorbei(){const z=S.zb,a=z.a;delete z.a;if(a&&!a.f)z.n=Math.max(z.n||0,60)}
// Nach Bossen und Angriffen ohne Flucht (Reiter, Gilden, Rudel) ist erst einmal Ruhe
function zbNachKampf(ids,o){if(S&&S.zb&&(o.boss||o.noFlee||ids.some(i=>/reiter|^inquis|^wolfsritter|^kultist/.test(i))))S.zb.n=Math.max(S.zb.n||0,ZB_NACHKAMPF)}
{const alt=battle;battle=async function(ids,o={}){zbNachKampf(ids,o);return alt(ids,o)}}
{const alt=onStep;onStep=async function(){
  const karte=S.map,vor=S.steps,uhr=S.clk,r=await alt();
  if(!S||r||mode!=='walk'||S.map!==karte||S.steps<vor||S.clk!==uhr+1)return r;
  const z=zbSt();if(z.r>0)z.r--;
  const a=z.a;
  if(a&&(a.map!==S.map||!ZB[a.id]))zbVorbei();
  else if(a&&(a.f||--a.t<=0)&&!zbFelder(ZB[a.id]).some(([x,y])=>auImBild(a.x+x,a.y+y)))zbVorbei();
  if(z.n>0)z.n--;
  if(z.n>0||!zbFrei()||UW.r||B||stack.length)return r;
  if(z.a&&!z.a.f)return r;
  const alt_=z.a;delete z.a;// Karte ganz im Bild: Die alte Begegnung macht der neuen Platz
  const e=zbStart();if(!e){if(alt_)z.a=alt_;return r}
  if(e.bau){zbRufen();return r}
  const n=z.a;delete z.a;z.a=n;await e.spiel(n);zbFertig(n,e);return true}}
// Beim Betreten einer Karte darf die Begegnung schon dastehen
{const alt=go;go=async function(map,x,y){
  if(S&&S.zb&&S.zb.a&&S.zb.a.map!==map)zbVorbei();
  let neu=0;
  if(S&&S.zb&&!S.zb.a&&(S.zb.n||0)<=15&&ZB_KARTEN.has(map)){
    const w=[S.map,S.x,S.y];S.map=map;S.x=x;S.y=y;
    try{if(zbFrei()&&zbStart(true))neu=1}finally{[S.map,S.x,S.y]=w}}
  const r=await alt(map,x,y);
  if(neu&&zbDa()&&mode==='walk')zbRufen();
  return r}}

/* ---------- Tagebuch ---------- */
TB.push({k:'zbleute',w:()=>!!(S.zb&&S.zb.i>=5),n:'Leute am Weg',t:[
  'Unterwegs treffe ich viele Leute. Sie sind freundlich, sobald sie das Siegel sehen. Manche werden so freundlich, dass sie rückwärts gehen.',
  'Die Leute am Weg reden, bis sie mich sehen. Dann reden sie über das Wetter. Es ist immer dasselbe Wetter.',
  'Ich habe angefangen, mir die Leute am Weg zu merken. Eine Köchin, ein Zöllner, ein alter Mann mit Wolle. Ich weiß nicht, wofür. Vielleicht, damit sie jemand gezählt hat, bevor etwas passiert.']});
