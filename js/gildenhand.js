// Sunseal · Die Stille Hand: Versteck, Velten und die acht Missionen der Diebesgilde
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gildenwerk.js).
/* Die Stille Hand stiehlt vom Orden und von Reichen und gibt zurück, was anderen gehört. 782 holte sie im Auftrag der Krone die Glocke
   aus Kessel, damit niemand Alarm läuten konnte. Nur Bertold sagte Nein und stellt seither im Irrmoor ein Licht ins Fenster.
   S.flags (Vorsilbe gs, Ränge und Missionen siehe gildenwerk.js):
     gs_zettel Zettel gelesen, gs_beutel den eigenen Beutel zurückgestohlen
     gs_pass   1 Pass der Familie gegeben, 2 dem Hehler verkauft; gs_passX Kael kennt die Folge
     gs_pferd  1 Holzpferd mitgenommen, 2 beim schlafenden Kind gelassen
     gs_s7     Glocke und Freibrief gesehen; gs_laut Kael will schwachen Gegnern nicht ausweichen */

/* ---------- Leute ---------- */
Object.assign(LK,{
  gsvelten:{hair:'#b8b4c0',hs:'short',beard:'#b8b4c0',skin:'#e0b898',a:{t:'tunic',c:'#3a4258',trim:'#a8b0c8'},legs:'#262c40',cape:'#2a3048'},
  gsmathilde:{hair:'#7a4a3a',hs:'bun',fem:1,skin:'#e8c0a0',a:{t:'robe',c:'#5a4a6a',trim:'#c8b890'},legs:'#3a3048'},
  gsfritzi:{hair:'#2a2430',hs:'short',fem:1,skin:'#b88060',a:{t:'leder',c:'#40485e',trim:'#6a7490'},legs:'#262c3a',kid:1}
});
Object.assign(NF,{
  gsvelten:{f:'seite',bart:'spitz',auge:'schmal',iris:'#7a90b8',alt:1,spott:1},
  gsmathilde:{f:'dutt',auge:'klar',iris:'#6a8a6a',alt:1},
  gsfritzi:{f:'wirr',auge:'rund',iris:'#b08a40',spott:1}
});
for(const id of['gsvelten','gsmathilde','gsfritzi'])nfAnmelden(id);
Object.assign(PORT,{Velten:'gsvelten',Mathilde:'gsmathilde',Fritzi:'gsfritzi'});

/* ---------- Karten ---------- */
MAPS.versteck={name:'Versteck der Stillen Hand',bg:'kerker',rows:[
  'KKKKKKKKKKKKKKKKKK',
  'KkkkkkkkkkkkkkkkkK',
  'KkkkkkkkkkkkkkkkkK',
  'KkkkkkkkkkkkkkkkkK',
  'KkkkkkkkkkkkkkkkkK',
  'KkkkkkkkkkkkkkkkkK',
  'KkkkkkkkkkkkkkkkkK',
  'KkkkkkkkkkkkkkkkkK',
  'KkkkkkkkkkkkkkkkkK',
  'KKKKKKKKKSKKKKKKKK'],
  exits:[{x:9,y:9,to:'gildenhof',tx:20,ty:4}]};
MAPS.gs_schreib={name:'Schreibstube des Ordens',bg:'archiv',exits:[],rows:[
  '##################',
  '#QQoQQQoQQQQoQQQQ#',
  '#oooooooooooooooo#',
  '#QQQooQQQQQoooQQQ#',
  '#oooooooooooooooo#',
  '#oooooooooooooooo#',
  '#ooQQQoooooQQQooo#',
  '#oooooooooooooooo#',
  '#QQooooQQQoooooQQ#',
  '#oooooooooooooooo#',
  '########o#########']};
MAPS.gs_lager={name:'Lager des Ordens',bg:'kerker',exits:[],rows:[
  'KKKKKKKKKKKKKKKKKKKK',
  'KkkkkkkkKkkkkkkkkkkK',
  'KkkkkkkkKkkkkkkkkkkK',
  'KkkKKkkkkkkkkKKkkkkK',
  'KkkKKkkkkkkkkKKkkkkK',
  'KkkkkkkkKkkkkkkkkkkK',
  'KkkkkkkkKkkkkkkkkkkK',
  'KKKkkKKKKKKkkkKKkkkK',
  'KkkkkkkkkkkkkkkkkkkK',
  'KkkkkkkkkkkkkkkkkkkK',
  'KKKKKKKKKKkKKKKKKKKK']};
MAPS.gs_archiv={name:'Archiv bei Nacht',bg:'archiv',exits:[],rows:MAPS.archiv.rows};
MAPS.gs_thron={name:'Schloss bei Nacht',bg:MAPS.thron.bg,exits:[],rows:MAPS.thron.rows};
slNacht('stadt','stadt','Aurenhall bei Nacht');slNacht('dorf','dorf','Weidenau bei Nacht');
slKarte('versteck','stadt');for(const k of['gs_schreib','gs_archiv','gs_thron'])slKarte(k,'stadt');slKarte('gs_lager','burg');
Object.assign(I18N_D,{'Versteck der Stillen Hand':'Hideout of the Silent Hand','Schreibstube des Ordens':'The Order’s Scriptorium','Lager des Ordens':'The Order’s Storehouse','Archiv bei Nacht':'The Archive at Night','Schloss bei Nacht':'The Castle at Night','Aurenhall bei Nacht':'Aurenhall at Night','Weidenau bei Nacht':'Weidenau at Night'});

/* ---------- Dinge ---------- */
Object.assign(ORT_BILD,{
 gsbeutel(R,x,y){hsSchein(x+8,y+8,12,'#ffe08a',.2);R(x+3,y+13,11,2,'rgba(0,0,0,.35)');R(x+3,y+5,10,9,'#1a1020');R(x+4,y+6,8,7,'#9a6238');R(x+4,y+6,3,6,'#c08a50');R(x+5,y+3,6,3,'#1a1020');R(x+6,y+3,4,2,'#c08a50');R(x+5,y+6,6,1,'#f0c060');R(x+9,y+9,2,2,'#ffe07a')},
 gszettel(R,x,y){hsSchein(x+8,y+6,11,'#fff0c0',.16);R(x+1,y+6,14,9,'#1a1020');R(x+2,y+7,12,7,'#7a5232');R(x+2,y+7,12,1,'#a87848');for(let i=0;i<4;i++){R(x+3+i%2,y+4-i*2+3,9,3,'#1a1020');R(x+4+i%2,y+4-i*2+3,8,2,i%2?'#f0e6c8':'#e0d2ac')}R(x+6,y,5,1,'#b03a30')},
 gswiege(R,x,y){const w=Math.sin(now/700)>.4?1:0;R(x,y+13,17,2,'rgba(0,0,0,.35)');R(x,y+3+w,17,10,'#1a1020');R(x+1,y+6,15,6,'#a8743e');R(x+1,y+6,15,1,'#d8a468');R(x+1,y+3+w,4,4,'#c08a50');R(x+4,y+4,10,3,'#e8dcc8');for(const a of[4,8,12])R(x+a,y+8,2,2,'#f0d8a0');R(x+1,y+13,4,2,'#5a3a20');R(x+12,y+13,4,2,'#5a3a20')},
 gsbuch(R,x,y){hsSchein(x+8,y+7,12,'#ffd8a0',.18);R(x+1,y+4,14,11,'#1a1020');R(x+2,y+5,12,9,'#7a2030');R(x+2,y+5,2,9,'#b04050');R(x+5,y+7,7,2,'#e8c060');R(x+5,y+11,7,1,'#e8c060');R(x+3,y+14,11,1,'#f0e6c8')},
 gsding(R,x,y){hsSchein(x+8,y+8,20,'#ffd080',.3+.08*Math.sin(now/400));R(x+3,y,11,16,'#1a1020');R(x+4,y+1,9,15,'#ffca6a');R(x+4,y+1,9,5,'#fff0b8');R(x+4,y+13,9,3,'#d88a3a');const k=Math.floor(now/260)%6;if(k<3){R(x+8,y+5-k,1,5+k*2,'#ffffff');R(x+6-k,y+7,5+k*2,1,'#ffffff')}},
 gskrone(R,x,y){hsSchein(x+8,y+7,13,'#ffe08a',.2);R(x,y+9,16,6,'#1a1020');R(x+1,y+10,14,4,'#7a2038');R(x+3,y+3,11,7,'#1a1020');R(x+4,y+6,9,3,'#f0c040');for(const a of[4,8,12])R(x+a,y+4,1,3,'#ffe88a');R(x+8,y+6,1,2,'#d03a4a')},
 // Glocke: unter dem Tuch, dann offen
 gsglocke(R,x,y,e){R(x-6,y+13,30,3,'rgba(0,0,0,.4)');R(x-7,y-13,3,27,'#1a1020');R(x+21,y-13,3,27,'#1a1020');R(x-6,y-12,1,26,'#7a5232');R(x+22,y-12,1,26,'#7a5232');R(x-8,y-15,33,4,'#1a1020');R(x-7,y-14,31,2,'#96683e');
  if(!e.an){for(let i=0;i<20;i++){const h=Math.round(20+Math.sin(i*.9)*2);R(x-2+i,y-10+Math.round(Math.abs(i-9.5)*.5),1,h,i%5===0?'#4a4660':i%5<3?'#6a6684':'#5a5672')}R(x-2,y+11,20,1,'#2a2638');return}
  R(x+1,y-10,14,21,'#1a1020');R(x-1,y+6,18,6,'#1a1020');R(x+2,y-9,12,19,'#a87c34');R(x+3,y-9,3,19,'#e0b860');R(x+11,y-9,2,19,'#7a5420');R(x,y+7,16,3,'#c89a44');R(x,y+7,16,1,'#f0d080');R(x+4,y-2,8,1,'#7a5420');R(x+7,y+11,3,3,'#5a4020')},
 gsglockenpfahl(R,x,y,e){R(x-3,y+12,22,3,'rgba(0,0,0,.35)');for(const a of[-3,17]){R(x+a,y-18,4,33,'#1a1020');R(x+a+1,y-17,2,31,'#4a3c38');R(x+a+1,y-17,1,31,'#6a5850')}R(x-5,y-21,28,5,'#1a1020');R(x-4,y-20,26,3,'#5a4840');R(x+8,y-16,2,3,'#8a8c98');
  if(e.an){const w=Math.round(Math.sin(now/420)*2);R(x+3+w,y-13,12,14,'#1a1020');R(x+4+w,y-12,10,11,'#b8883a');R(x+5+w,y-12,2,11,'#f0cc70');R(x+2+w,y-2,14,4,'#1a1020');R(x+3+w,y-1,12,2,'#e0b050');R(x+8+w*2,y+2,2,2,'#5a4020')}},
 // Wand voller Schlösser, alle offen
 gsschloesser(R,x,y){R(x-1,y-13,50,22,'#1a1020');R(x,y-12,48,20,'#4a3a34');for(let i=0;i<14;i++){const X=x+3+(i%7)*6+(i>6?2:0),Y=y-9+(i/7|0)*9;R(X,Y+2,5,5,'#1a1020');R(X+1,Y+3,3,3,i%3?'#a8a0b0':'#c8a050');R(X+1,Y,1,2,'#c8c8d8');R(X+1,Y,3,1,'#c8c8d8')}},
 gswerktisch(R,x,y){R(x-1,y+3,35,12,'#1a1020');R(x,y+4,33,4,'#8a5e36');R(x,y+4,33,1,'#b88650');R(x+1,y+8,31,6,'#5a3a22');R(x+3,y+1,8,5,'#f0e6c8');R(x+13,y+2,7,4,'#e0d2ac');R(x+5,y+3,4,1,'#7a6a5a');R(x+23,y-3,2,7,'#f0e8d8');R(x+22,y+4,4,1,'#c8a050');const u=Math.floor(now/140)%3;R(x+23,y-6-u%2,2,3,'#ffc850');hsSchein(x+24,y-4,20,'#ffb850',.18)}
});

/* ---------- Texte ---------- */
const gsKampf=()=>!!(S.memo&&S.memo.includes('laterne')),gsLebt=()=>gsKampf()&&geFl().bertoldV===1;
szNeu({
 // Der Zettel an der Tür
 gsZettel:[['','Ein neuer Zettel. „Verehrte Kundschaft. Euer Geldbeutel saß wirklich zu locker. Das Gold ist noch in Eurer Tasche, wir sind ja keine Unmenschen.“','A new note. “Esteemed customer. Your purse really was too loose. The gold is still in your pocket, we aren’t monsters.”'],
  ['','„Den Beutel findet Ihr heute Nacht auf dem Marktplatz. Stehlt ihn zurück. Gesehen werden gilt nicht. Hochachtungsvoll, V.“','“You will find the purse on the market square tonight. Steal it back. Being seen doesn’t count. Respectfully, V.”'],
  ['','Kael greift an den Gürtel. Der Beutel ist weg.','Kael reaches for the belt. The purse is gone.'],
  ['Nox','Wuff.','Woof.',rjHat('wolf')],
  ['Brann','Die haben Manieren. Das macht mir mehr Sorgen als alles andere.','They have manners. That worries me more than anything else.',rjHat('brann')]],
 gsZettel2:[['','„Der Marktplatz. Heute Nacht. Wir warten gern.“','“The market square. Tonight. We don’t mind waiting.”']],
 gs1p:[['','Der Beutel liegt ordentlich auf einem Taschentuch. Darin steckt ein Bonbon.','The purse lies neatly on a handkerchief. There is a sweet inside.']],
 gs1n:[['','Kael steht wieder im Gildenhof. Die Tür der Schlosserei ist nur angelehnt.','Kael is back in the Guild Yard. The locksmith’s door is ajar.'],
  ['','Auf dem Zettel steht jetzt: „Geöffnet.“','The note now says: “Open.”']],
 gsKeller:[['','Hinter der Tür führt eine Treppe nach unten. Weit nach unten. Von irgendwo über der Decke hört man die Unterstadt.','Behind the door, stairs lead down. A long way down. Somewhere beyond the walls you can hear the Undercity.'],
  ['','An der Wand hängen vierzehn Schlösser. Alle sind offen.','Fourteen locks hang on the wall. All of them are open.']],
 gsWill:[['Velten','Willkommen in der Schlosserei. Velten. Ich leite dieses Haus, und ich bitte um Entschuldigung für den Beutel.','Welcome to the locksmith’s. Velten. I run this house, and I apologize about the purse.'],
  ['K','Ihr seid Diebe.','You are thieves.'],
  ['Velten','Diebe nehmen, was sie wollen. Wir nehmen, was jemand anders schon einmal genommen hat. Der Orden hat zum Beispiel sehr viele Dinge, die ihm nicht gehören.','Thieves take what they want. We take what somebody else has already taken once. The Order, for example, owns a great many things that aren’t its own.'],
  ['K','Der Orden stiehlt nicht. Er beschlagnahmt.','The Order doesn’t steal. It confiscates.',hsBlind],
  ['Velten','Ein schönes Wort. Ich habe es mir aufgeschrieben.','A lovely word. I wrote it down.',hsBlind],
  ['K','Ich weiß, was in seinen Lagern steht.','I know what’s in its storehouses.',hsSieht],
  ['Velten','Eine Regel haben wir. Nimm nie das Letzte. Wer nur einen Löffel hat, behält ihn.','We have one rule. Never take the last one. Whoever has only one spoon keeps it.']],
 gsSpaeter:[['Velten','Selbstverständlich. Die Tür hat kein Schloss.','Of course. The door has no lock.']],
 gsEin:[['','Das Buch der Stillen Hand ist dünn. Hier stehen keine großen Unterschriften, nur kleine, saubere Namen.','The book of the Silent Hand is thin. There are no grand signatures here, only small, tidy names.'],
  ['K','Ihr schreibt auf, wer hier stiehlt?','You write down who steals here?'],
  ['Velten','Der Orden streicht Leute. Wir schreiben sie auf. Falls einer von uns nicht heimkommt, soll jemand wissen, wie er hieß.','The Order crosses people out. We write them down. If one of us doesn’t come home, someone should know their name.']],
 gs1d:[['Velten','Und Euer Beutel?','And your purse?'],['','Kael hält ihn hoch.','Kael holds it up.'],['Velten','Sehr schön. Das Bonbon dürft Ihr behalten.','Very good. You may keep the sweet.'],
  ['Fritzi','Ich hab ihn geklaut! Beim ersten Versuch!','I nicked it! On the first try!'],['Velten','Beim dritten, Fritzi.','On the third, Fritzi.']],
 // 2 Nägel ohne Zettel
 gs2a:[['Velten','Morgen früh hängt der Orden neue Kopfgelder ans Brett. Drei Stapel, frisch geschrieben. Sie liegen noch in der Schreibstube.','Tomorrow morning the Order will put new bounties on the board. Three stacks, freshly written. They’re still in the scriptorium.'],
  ['Velten','Ich fände es schön, wenn morgen nur Nägel am Brett sind.','I’d find it lovely if there were nothing but nails on the board tomorrow.'],
  ['K','Kopfgelder gibt es nur für Verbrecher und Dämonen.','Bounties are only for criminals and demons.',hsBlind],
  ['Velten','Dann lest unterwegs ruhig ein paar davon. Vor der Schatzkammer gibt es eine Luke im Pflaster, ein Stück links vom Schloss.','Then do read a few on the way. There’s a hatch in the pavement, a little to the left of the castle.']],
 gs2z1:[['','„Gesucht: ein Schatten, der Brot verteilt.“ Darunter hat jemand in kleiner Schrift gerechnet, wie viel das Brot gekostet hat.','“Wanted: a shadow that hands out bread.” Beneath it, someone has worked out in small writing what the bread cost.',hsBlind],
  ['','„Gesucht: Irmgard, Bäckerin. Verteilt Brot an Vertriebene.“ Darunter hat jemand ausgerechnet, wie viel das Brot gekostet hat.','“Wanted: Irmgard, baker. Hands out bread to the displaced.” Beneath it, someone has worked out what the bread cost.',hsSieht]],
 gs2z2:[['','„Gesucht: zwei Dämonen, klein, schnell. Zuletzt gesehen auf einem Apfelbaum.“','“Wanted: two demons, small, fast. Last seen in an apple tree.”',hsBlind],
  ['K','Auf einem Apfelbaum.','In an apple tree.',hsBlind],
  ['','„Gesucht: Hanno und Lisbet, Geschwister. Zuletzt gesehen auf einem Apfelbaum.“','“Wanted: Hanno and Lisbet, brother and sister. Last seen in an apple tree.”',hsSieht],
  ['K','Das sind Kinder.','They’re children.',hsSieht]],
 gs2z3:[['','Der dritte Stapel ist noch leer. Hundert Zettel, die Summe steht schon da. Nur die Namen fehlen.','The third stack is still blank. A hundred notes, the sums already filled in. Only the names are missing.'],
  ['K','Sie wissen noch nicht, wen sie suchen. Nur, wie viele.','They don’t know yet who they’re looking for. Only how many.']],
 gs2d:[['Velten','Wie war die Lektüre?','How was the reading?'],
  ['K','Ein Stapel hatte noch keine Namen.','One stack had no names on it yet.'],
  ['Velten','Ja. Das ist der Stapel, über den ich nachts nachdenke.','Yes. That’s the stack I think about at night.'],
  ['','Fritzi kommt die Treppe herunter und lacht so sehr, dass sie sich setzen muss. Am Brett hängen hundertzwölf Nägel.','Fritzi comes down the stairs laughing so hard that she has to sit down. There are a hundred and twelve nails in the board.']],
 // 3 Die Wiege
 gs3a:[['Velten','In der Sonnenburg steht eine Wiege im Lager des Ordens. Beschlagnahmt, Beweisstück einundvierzig.','There’s a cradle in the Order’s storehouse at Sunhold Castle. Confiscated, exhibit forty-one.'],
  ['K','Beweis wofür?','Evidence of what?'],
  ['Velten','Das steht nicht dabei. Die Mutter wohnt jetzt in der Unterstadt. Das Kind schläft in einer Kohlenkiste.','It doesn’t say. The mother lives in the Undercity now. The child sleeps in a coal box.',()=>!S.flags.auEnde],['Velten','Das steht nicht dabei. Die Mutter versteckt sich in der Stadt. Das Kind schläft in einer Kohlenkiste.','It doesn’t say. The mother is hiding in the city. The child sleeps in a coal box.',()=>!!S.flags.auEnde],
  ['Fritzi','Die Wiege quietscht. Fürchterlich. Ich war schon mal da und bin ohne sie gegangen. Schnell gegangen.','The cradle squeaks. Horribly. I’ve been there once and left without it. Left fast.'],
  ['Velten','Der Eingang ist die Kohlenluke unten in der Burg, rechts vom Hauptweg.','The way in is the coal hatch in the lower part of the castle, to the right of the main path.']],
 gs3w:[['','Eine kleine Wiege aus Birnenholz. Am Kopfende sind drei Vögel geschnitzt, der dritte ist noch nicht fertig.','A small cradle of pear wood. Three birds are carved at the head. The third isn’t finished.'],
  ['','Kael hebt sie an. Sie quietscht.','Kael lifts it. It squeaks.']],
 gs3n:[['','Draußen hört Kael die Wachen streiten, ob es in der Burg Mäuse gibt. Sehr große Mäuse.','Outside, Kael hears the guards arguing over whether there are mice in the castle. Very large mice.']],
 gs3d:[['Velten','Sie ist schon oben. Fritzi hat sie getragen und die ganze Zeit geflucht.','It’s already up there. Fritzi carried it and swore the whole way.'],
  ['Fritzi','Das Kleine ist eingeschlafen, als es gequietscht hat! Beim Quietschen! Das kannte es!','The little one fell asleep when it squeaked! From the squeaking! It knew the sound!'],
  ['','Mathilde putzt sich an ihrem Tisch lange die Brille. Sie trägt gar keine.','At her table, Mathilde spends a long time polishing her glasses. She doesn’t wear any.']],
 // 4 Der falsche Pass
 gs4a:[['Mathilde','Ein Reisebrief für vier Personen, mit Siegel, Unterschrift und einem Kaffeefleck. Echte haben immer einen Fleck.','A travel letter for four, with seal, signature and a coffee stain. Real ones always have a stain.'],
  ['Mathilde','Drei Wochen Arbeit. Bitte nicht falten.','Three weeks of work. Please don’t fold it.'],
  ['Velten','Die Familie wartet in Aurenhall, unten bei den Bäumen. Sie wollen morgen durch das Osttor. Ohne Papier kommen sie bis zur Wache und nicht weiter.','The family is waiting in Aurenhall, down by the trees. They want to go through the east gate tomorrow. Without papers they’ll get as far as the guard and no farther.'],
  ['Velten','Der Hehler hat Wind davon bekommen. Er wird Euch ein Angebot machen. Er macht immer ein Angebot.','The fence has caught wind of it. He’ll make you an offer. He always makes an offer.']],
 gs4h:[['Hehler','Pssst. Ihr tragt da einen Reisebrief spazieren. Vier Personen, Osttor. Ich habe einen Kunden, der zahlt das Dreifache.','Psst. That’s a travel letter you’re carrying around. Four people, east gate. I have a customer who’ll pay triple.'],
  ['Hehler','Dreihundertsechzig Gold. Ein Kaufmann, der seine Steuern nicht mag. Tut keinem weh.','Three hundred and sixty gold. A merchant who doesn’t care for taxes. Doesn’t hurt anyone.']],
 gs4h1:[['','Der Hehler zählt das Gold auf ein Fass. Er zählt sehr leise.','The fence counts the gold out onto a barrel. He counts very quietly.'],['','Unten bei den Bäumen steht am Abend niemand mehr.','By evening, there is no one down by the trees anymore.']],
 gs4h0:[['Hehler','Ehrlich? Bei uns? Na schön. Man lernt nie aus.','Honest? In our line of work? Well, well. You live and learn.']],
 gs4f:[['','Vier Schatten drücken sich an den Baum. Der größte hält die anderen hinter sich.','Four shadows press against the tree. The tallest holds the others behind it.',hsBlind],
  ['','Kael hält das Papier hin. Eine Hand aus Rauch nimmt es, sehr vorsichtig, an den Rändern. Ungefaltet.','Kael holds out the paper. A hand of smoke takes it, very carefully, by the edges. Unfolded.',hsBlind],
  ['K','Dämonen brauchen keinen Reisebrief.','Demons don’t need travel letters.',hsBlind],
  ['Familienvater','Wir haben schon gedacht, es kommt keiner mehr.','We’d started to think no one was coming.',hsSieht],
  ['','Er liest das Papier zweimal. Dann zeigt er es der Kleinsten, die noch nicht lesen kann.','He reads the paper twice. Then he shows it to the smallest one, who can’t read yet.',hsSieht],
  ['Familienvater','Da steht dein Name drin. Siehst du? Der falsche. Aber schön geschrieben.','That’s your name in there. See? The wrong one. But beautifully written.',hsSieht]],
 gs4d1:[['Velten','Sie sind durch. Die Wache hat sich über den Kaffeefleck beschwert.','They’re through. The guard complained about the coffee stain.'],['Mathilde','Ha!','Ha!']],
 gs4d2:[['Velten','Der Hehler hat bezahlt, höre ich.','The fence paid up, I hear.'],['','Er sagt es höflich. Mathilde dreht sich zur Wand und ordnet Federn, die schon geordnet sind.','He says it politely. Mathilde turns to the wall and sorts quills that are already sorted.'],['Velten','Ich mache niemandem Vorschriften. Ihr habt heute selbst eine gebrochen, das reicht für uns beide.','I don’t lay down rules for anyone. You broke one of your own today. That’s enough for both of us.']],
 gs4x1:[['Velten','Ein Brief, für Euch. Ohne Absender, mit sehr schlechter Schrift.','A letter for you. No sender, terrible handwriting.'],['','„Angekommen. Es gibt hier Schafe. Eins heißt jetzt wie Ihr.“','“Arrived. There are sheep here. One of them is named after you now.”']],
 gs4x2:[['Velten','Die Familie hat es ohne Papier versucht. Drei sind durchgekommen.','The family tried it without papers. Three of them made it through.'],['K','Es waren vier.','There were four.'],['Velten','Ja.','Yes.'],['','Er stellt eine Tasse Tee vor Kael hin und lässt den Satz so stehen.','He sets a cup of tea in front of Kael and leaves it at that.']],
 // 5 Stille Rückgabe
 gs5a:[['Velten','Ein Auftrag aus der Unterstadt. Drei Leute haben früher in Weidenau gewohnt. Sie möchten je ein Ding aus ihrem alten Haus.','A commission from the Undercity. Three people used to live in Weidenau. Each would like one thing from their old house.',()=>!S.flags.auEnde],['Velten','Ein Auftrag ohne Absender. Drei Leute haben früher in Weidenau gewohnt. Sie möchten je ein Ding aus ihrem alten Haus.','A commission with no sender. Three people used to live in Weidenau. Each would like one thing from their old house.',()=>!!S.flags.auEnde],
  ['Velten','Einen Kochlöffel. Eine Haarbürste. Ein Holzpferd.','A cooking spoon. A hairbrush. A wooden horse.'],
  ['K','Nichts davon ist etwas wert.','None of that is worth anything.'],
  ['Velten','Genau. Deshalb fragt der Orden auch nicht danach.','Exactly. That’s why the Order won’t ask about it.'],
  ['Velten','Die Siedler, die jetzt dort wohnen, wissen von nichts. Bitte erschreckt sie nicht. Fritzi wartet am Dorfrand auf Euch.','The settlers who live there now know nothing about it. Please don’t frighten them. Fritzi is waiting for you at the edge of the village.']],
 gs5f:[['Fritzi','Da bist du ja! Heute Nacht laufen zwei Siedler mit Laterne herum. Die haben Angst vor Schattenhunden.','There you are! Two settlers are walking around with lanterns tonight. They’re afraid of shadow hounds.'],['Fritzi','Nicht hauen, wenn sie dich sehen. Einfach weg und noch mal.','No hitting if they see you. Just get away and try again.']],
 gs5l:[['','Der Kochlöffel hängt neben fünf anderen. Am Stiel ist eine Kerbe für jedes Jahr, sechzehn Stück.','The cooking spoon hangs beside five others. There is a notch on the handle for every year, sixteen in all.']],
 gs5b:[['','Die Haarbürste liegt hinter dem Ofen. Niemand hat sie vermisst. Es hängen noch graue Haare darin.','The hairbrush lies behind the stove. No one has missed it. There are still gray hairs in it.']],
 gs5p:[['','Das Holzpferd liegt nicht im Regal. Ein kleines Siedlerkind schläft und hält es mit beiden Händen fest.','The wooden horse isn’t on the shelf. A small settler child is asleep, holding on to it with both hands.'],['','Sonst liegt in dem Zimmer kein Spielzeug.','There are no other toys in the room.']],
 gs5p1:[['','Kael löst Finger um Finger. Das Kind wird nicht wach. Es greift nur noch einmal ins Leere.','Kael loosens one finger after another. The child doesn’t wake. It only reaches out once more, for nothing.']],
 gs5p2:[['','Kael zieht die Decke hoch und geht. Das Pferd bleibt, wo es ist.','Kael pulls up the blanket and leaves. The horse stays where it is.']],
 gs5d1:[['Velten','Alle drei. Danke.','All three. Thank you.'],['','Der alte Mann, dem das Pferd gehört, dreht es lange in den Händen.','The old man the horse belongs to turns it over in his hands for a long time.'],['','„Lag es im Regal?“, fragt er. Kael nickt. Das geht schneller als die Wahrheit.','“Was it on the shelf?” he asks. Kael nods. It is quicker than the truth.']],
 gs5d2:[['Velten','Löffel, Bürste. Und das Pferd?','Spoon, brush. And the horse?'],['K','Es war das Letzte. Ein Kind hat damit geschlafen.','It was the last one. A child was sleeping with it.'],['','Der alte Mann, dem das Pferd gehört, sagt erst nichts. Dann lacht er.','The old man the horse belongs to says nothing at first. Then he laughs.'],['','„Dann wird es wenigstens geritten“, sagt er. „Ich bin sowieso zu schwer.“','“Then at least someone’s riding it,” he says. “I’m too heavy anyway.”'],['Velten','Ihr habt die Regel verstanden. Das schaffen manche nie.','You’ve understood the rule. Some never do.']],
 // 6 Das Steuerbuch
 gs6a:[['Velten','Im Archiv der Kathedrale liegt das Steuerbuch der Unterstadt. Ohne das Buch weiß niemand, wer wie viel schuldet.','The tax book of the Undercity is kept in the cathedral archive. Without it, no one knows who owes how much.'],
  ['Mathilde','Einen Winter lang. So lange brauchen sie, um es neu zu schreiben. Ich habe es ausgerechnet, ich kenne ihre Schreiber.','For one winter. That’s how long they need to rewrite it. I worked it out. I know their scribes.'],
  ['Velten','Die Wache dort zählt jede Stunde nach, ob alle Bücher da sind. Rechnet damit, dass sie gut zählt.','The guard there counts every hour to see whether all the books are present. Assume that they count well.'],
  ['Velten','Ihr kennt die Luke schon. Diesmal am Gang links abbiegen.','You already know the hatch. This time, turn left in the passage.']],
 gs6b:[['','Das Buch ist so schwer wie zwei Kinder. Kael schlägt es auf. Neben manchen Namen steht „bezahlt mit Bett“.','The book weighs as much as two children. Kael opens it. Next to some names it says “paid with bed”.'],['','Eine Seite weiter: „bezahlt mit Tür“.','A page further on: “paid with door”.']],
 gs6k:[['Siegelwächter','Achthundertelf. Achthundertzwölf. ...Da fehlt eins.','Eight hundred and eleven. Eight hundred and twelve. ...There’s one missing.'],['','Er dreht sich um. Kael hat das Buch unter dem Arm.','He turns around. Kael has the book under one arm.']],
 gs6d:[['Velten','Achthundertzwölf Bücher, und er merkt es. Wir sollten ihn einstellen.','Eight hundred and twelve books, and he notices. We ought to hire him.'],
  ['','Mathilde trägt das Buch zum Ofen. Dann bleibt sie stehen.','Mathilde carries the book to the stove. Then she stops.'],
  ['Mathilde','Nein. Das verbrennen wir nicht. Irgendwann fragt jemand, wo die Betten geblieben sind.','No. We won’t burn it. Someday someone will ask where the beds went.']],
 // 7 Die Glocke von Kessel
 gs7a:[['Velten','Ihr habt mich nie gefragt, was unter dem Tuch ist.','You’ve never asked me what’s under the cloth.'],
  ['K','Ich dachte, Ihr sagt es, wenn Ihr wollt.','I thought you’d tell me when you wanted to.'],
  ['Velten','Das denke ich seit dreißig Jahren auch. Seht nach. Ich mache so lange Tee.','I’ve been thinking that for thirty years, too. Take a look. I’ll make tea in the meantime.']],
 gs7k:[['','Unter dem Tuch steht eine Glocke. Sie ist nicht groß. Eine Dorfglocke, mit einem Rand aus Ähren.','Under the cloth stands a bell. It isn’t large. A village bell, with a rim of wheat ears.'],
  ['','Auf der Innenseite steht: „Kessel. Ich rufe, wenn es brennt.“','On the inside it says: “Kessel. I call when there is fire.”'],
  ['','Daneben liegen ein Freibrief der Krone aus dem Jahr 782 und ein Blatt aus dem Gildenbuch.','Beside it lie a charter from the Crown, dated 782, and a page from the guild book.'],
  ['','„Eine Glocke, still zu entfernen. Drei Tage vor dem Termin. Sechs Hände.“ Darunter fünf Namen. Der sechste ist ausgekratzt.','“One bell, to be removed quietly. Three days before the date. Six hands.” Five names below. The sixth is scratched out.'],
  ['Brann','Ich saß im Brunnen und habe geschrien, einer soll die Glocke läuten.','I was down in the well, screaming for someone to ring the bell.',rjHat('brann')],
  ['Brann','Wir dachten, der Glöckner schläft.','We thought the bell ringer was asleep.',rjHat('brann')]],
 gs7p:[['','Zwei verkohlte Pfosten und ein Balken. In der Mitte hängt ein leerer Haken.','Two charred posts and a beam. An empty hook hangs in the middle.'],
  ['','Unter dem Haken ist der Boden glatt getreten. Hier stand jeden Abend jemand.','Beneath the hook, the ground is worn smooth. Someone stood here every evening.'],
  ['','Der Haken ist sauber aufgebogen. Nicht gebrochen. Jemand hat gute Arbeit geleistet.','The hook has been bent open cleanly. Not broken. Someone did good work.']],
 gs7d:[['Velten','Ich war neunzehn und der Schnellste. Ich habe den Haken aufgebogen. Man hat uns gesagt, die Glocke sei gestohlen und gehöre der Krone.','I was nineteen and the fastest. I bent the hook open. They told us the bell was stolen and belonged to the Crown.'],
  ['Velten','Drei Tage später wusste ich, wozu man eine Glocke abhängt.','Three days later I knew why someone takes down a bell.'],
  ['K','Wer ist der sechste Name?','Who is the sixth name?'],
  ['Velten','Bertold. Mein Lehrer. Er hat gefragt, wer dann läutet, wenn es brennt. Als niemand antwortete, hat er seine Laterne genommen und ist gegangen. Ins Irrmoor, heißt es.','Bertold. My teacher. He asked who would ring if there was a fire. When nobody answered, he picked up his lantern and left. To the Misty Bog, they say.'],
  ['K','Im Irrmoor war ein Licht. Und ein Dämon, der es hielt.','There was a light in the Misty Bog. And a demon holding it.',()=>gsKampf()&&!!S.seal],
  ['Velten','Dreißig Jahre lang jede Nacht ein Licht im Fenster. Seltsamer Dämon.','A light in the window every night for thirty years. A strange sort of demon.',()=>gsKampf()&&!!S.seal],
  ['K','Ich bin ihm begegnet. Ich habe gegen ihn gekämpft. Er hat das Licht bis zuletzt nicht aus der Hand gelegt.','I met him. I fought him. He never once put down the light, right to the end.',()=>gsKampf()&&!S.seal&&!gsLebt()],
  ['K','Er lebt. Ich habe gegen ihn gekämpft, und dann habe ich aufgehört. Seine Laterne brennt noch.','He’s alive. I fought him, and then I stopped. His lantern is still burning.',()=>!S.seal&&gsLebt()],
  ['K','Er lebt. Er stellt jede Nacht eine Laterne ins Fenster.','He’s alive. He puts a lantern in the window every night.',()=>!gsKampf()&&!!geFl().bertold],
  ['Velten','Er konnte die Glocke nicht zurückbringen. Also hat er wenigstens ein Licht aufgestellt.','He couldn’t bring back the bell. So he put up a light, at least.']],
 // 8 Meisterstück: Ein Blatt Papier
 gsWarte:[['Velten','Für das Meisterstück fehlt Euch noch etwas. Oder besser gesagt, Ihr habt etwas zu viel. Man hört es klimpern.','You’re still missing something for your masterpiece. Or rather, you have one thing too many. I can hear it jingling.'],
  ['','Er sieht dabei auf das Siegel.','He is looking at the seal as he says it.',hsBlind]],
 gs8a:[['Velten','Ihr klimpert nicht mehr. Schön.','You don’t jingle anymore. Good.'],
  ['Velten','Im Schloss, oben neben dem Thron, liegt ein Blatt Papier. Eine Liste. Darauf stehen die Dörfer, die als Nächstes dran sind.','In the castle, up beside the throne, there’s a sheet of paper. A list. On it are the villages that are next.'],
  ['Velten','Links und rechts davon liegt mehr Gold, als ich je gesehen habe. Ich möchte, dass Ihr daran vorbeigeht.','To the left and right of it lies more gold than I’ve ever seen. I’d like you to walk past it.'],
  ['K','Warum?','Why?'],
  ['Velten','Wegen Gold schicken sie Wachen los. Wegen eines Zettels müssten sie zugeben, dass es ihn gibt.','For gold, they’d send out guards. For a list, they’d have to admit that it exists.'],
  ['Fritzi','Die Luke geht bis zur Schlossküche. Riecht gut da. Nicht stehen bleiben!','The hatch goes all the way to the castle kitchen. Smells good there. Don’t stop!']],
 gs8g:[['','Eine Krone auf einem Kissen. Daneben eine Schale voller Goldstücke. Kael geht vorbei.','A crown on a cushion. Beside it a bowl full of gold coins. Kael walks past.']],
 gs8g2:[['','Eine Truhe, der Deckel steht offen. Von dem Gold darin könnte die Unterstadt zehn Jahre leben. Kael zögert, dann geht es weiter.','A chest with its lid open. The Undercity could live for ten years on the gold inside. Kael hesitates, then moves on.']],
 gs8l:[['','Ein einziges Blatt. Sieben Dörfer, sauber untereinander. Hinter jedem eine Zahl und ein Datum.','A single sheet. Seven villages, neatly listed. After each, a number and a date.'],
  ['','Das erste Datum ist übermorgen.','The first date is the day after tomorrow.'],
  ['K','Die Zahlen sind Einwohner.','The numbers are inhabitants.']],
 gs8k:[['Königlicher Ritter','Halt! Taschen leeren!','Halt! Empty your pockets!'],['K','Da ist nur ein Blatt Papier.','There’s only a sheet of paper.'],['Königlicher Ritter','...Welches Blatt?','...Which sheet?']],
 gs8n:[['','In derselben Nacht laufen sieben Kinder mit sieben Abschriften aus der Stadt. Fritzi ist die Erste.','That same night, seven children run out of the city with seven copies. Fritzi is the first.']],
 gs8d:[['Velten','Drei der Dörfer waren heute Morgen leer. In den Öfen war noch Glut, und auf einem Tisch lag ein Zettel: „Sind umgezogen.“','Three of the villages were empty this morning. There were still embers in the stoves, and a note on one table: “We’ve moved.”'],
  ['Velten','Die anderen vier packen noch.','The other four are still packing.'],
  ['','Er schlägt das dünne Buch auf. Neben fünf Namen klebt ein neues Stück Papier.','He opens the thin book. Beside five names, a new piece of paper has been glued in.'],
  ['','Kael schreibt: Bertold.','Kael writes: Bertold.']],
 gsJa:[['Velten','Und darunter Ihr. Klein und sauber, bitte.','And you, below him. Small and tidy, please.'],['Velten','Das hier hat er vergessen. Oder dagelassen, ich habe nie gewusst, welches von beiden. Es öffnet fast alles.','He forgot this. Or left it here. I never knew which. It opens almost anything.']],
 gsNein:[['Velten','Selbstverständlich. {Meister|Meisterin} wird man hier nur, wenn man es nirgendwo sonst ist. Lasst Euch Zeit.','Of course. You only become a master here if you aren’t one anywhere else. Take your time.']],
 // Leute und Dinge
 gsRede1:[['Velten','Ein guter Dieb klopft an. Meistens macht dann jemand auf.','A good thief knocks. Usually somebody opens the door.']],
 gsRede2:[['Velten','Ich habe einmal einen Bischof bestohlen. Er hat sich bei mir für das Gespräch bedankt.','I once robbed a bishop. He thanked me for the conversation.']],
 gsRede3:[['Velten','Fritzi schreibt mir Entschuldigungen für Dinge, die ich noch gar nicht gemerkt habe. Das ist sehr hilfreich.','Fritzi writes me apologies for things I haven’t even noticed yet. It’s very helpful.']],
 gsMath1:[['Mathilde','Ich war Schreiberin beim Orden. Elf Jahre. Ich kann jede Unterschrift dort, auch die von Leuten, die es gar nicht gibt.','I was a scribe for the Order. Eleven years. I can do every signature there, even those of people who don’t exist.']],
 gsMath2:[['Mathilde','Wisst Ihr, wie viele Totenscheine man mir ohne Namen hingelegt hat? Darum bin ich hier.','Do you know how many death certificates they gave me with no name on them? That’s why I’m here.']],
 gsFritz1:[['Fritzi','Velten sagt, ich soll nicht mit Fremden reden. Aber dich hab ich ja schon beklaut.','Velten says I shouldn’t talk to strangers. But I’ve already robbed you.']],
 gsFritz2:[['Fritzi','Ich kann durch das Gitter am Dom passen. Noch. Ich esse extra wenig Kuchen. Ein bisschen wenig.','I can fit through the grate at the cathedral. For now. I’m eating less cake on purpose. A little less.']],
 gsTuch:[['','Etwas Großes unter einem Tuch. Velten sieht herüber und dann sehr höflich wieder weg.','Something large under a cloth. Velten looks over, and then, very politely, away again.']],
 gsGlocke2:[['','„Kessel. Ich rufe, wenn es brennt.“ Jemand hat die Glocke poliert.','“Kessel. I call when there is fire.” Someone has polished the bell.']],
 gsGlockeWeg:[['','Das Gestell ist leer. Das Tuch liegt gefaltet daneben.','The frame is empty. The cloth lies folded beside it.']],
 gsSchloss:[['','Vierzehn Schlösser, alle offen. Unter jedem steht ein Datum und wie lange es gedauert hat. Das letzte: „Fritzi, vier Minuten, mit Reden.“','Fourteen locks, all open. Under each is a date and how long it took. The last one: “Fritzi, four minutes, including talking.”']]
});
I18N_D.Familienvater='Father';PORT.Familienvater='fluechtling';

/* ---------- Die Gilde ---------- */
const gsF=()=>geFl(),gsM=n=>gwM('hand',n);
const GS_ZIEL={
  tuer:['Stille Hand: An der Schlosserei im Gildenhof hängt ein neuer Zettel.','Silent Hand: There’s a new note on the locksmith’s door in the Guild Yard.'],
  rein:['Stille Hand: Die Schlosserei im Gildenhof hat geöffnet. Sprich mit Velten.','Silent Hand: The locksmith in the Guild Yard is open. Talk to Velten.'],
  melden:['Stille Hand: Melde dich bei Velten im Versteck.','Silent Hand: Report to Velten in the hideout.'],
  auftrag:['Stille Hand: Velten hat einen neuen Auftrag.','Silent Hand: Velten has a new job for you.'],
  2:['Stille Hand: Steig durch die Luke in Aurenhall und hol die Kopfgelder aus der Schreibstube.','Silent Hand: Climb through the hatch in Aurenhall and take the bounties from the scriptorium.'],
  3:['Stille Hand: Hol die Wiege aus dem Lager der Sonnenburg. Der Eingang ist die Kohlenluke.','Silent Hand: Fetch the cradle from the storehouse at Sunhold Castle. The way in is the coal hatch.'],
  4:['Stille Hand: Bring der Familie unten in Aurenhall den Reisebrief. Der Hehler bietet das Dreifache.','Silent Hand: Take the travel letter to the family in lower Aurenhall. The fence offers triple.'],
  5:['Stille Hand: Triff Fritzi am Rand von Weidenau.','Silent Hand: Meet Fritzi at the edge of Weidenau.'],
  6:['Stille Hand: Hol das Steuerbuch aus dem Archiv. Die Luke in Aurenhall führt dorthin.','Silent Hand: Take the tax book from the archive. The hatch in Aurenhall leads there.'],
  7:['Stille Hand: Sieh im Versteck nach, was unter dem Tuch steht.','Silent Hand: Look under the cloth in the hideout.'],
  '7b':['Stille Hand: Such in Kessel den Platz, an dem die Glocke hing.','Silent Hand: Find the place in Kessel where the bell used to hang.'],
  8:['Stille Hand: Hol die Liste der Dörfer aus dem Schloss. Der Weg führt durch die Luke in Aurenhall.','Silent Hand: Take the list of villages from the castle. The way leads through the hatch in Aurenhall.']};
const gsZ=(k,map,id)=>gwZ(GS_ZIEL[k][0],map,id);
gwNeu('hand',{n:'Stille Hand',en:'Silent Hand',chef:'Velten',probe:1,stueck:'bertoldsdietrich',tracht:'Nachttracht kaufen',
  leit:['Leitsatz: Nimm nie das Letzte.','Motto: Never take the last one.'],
  v:[['Ab Geselle: Der Hehler verkauft seltene Ware, Nachttracht.','From Journeyman: the fence sells rare goods, night garb.'],['Ab Altgeselle: Kael schleicht an schwächeren Gegnern vorbei, Wirkung der Nachttracht.','From Senior Journeyman: Kael slips past weaker enemies, night garb effect.'],['Als Meister: Bertolds Dietrich, goldener Saum.','As a master: Bertold’s Lockpick, a golden hem.']],
  m:[null,['Der eigene Beutel','Your Own Purse'],['Nägel ohne Zettel','Nails Without Notes'],['Die Wiege','The Cradle'],['Der falsche Pass','The Forged Papers'],['Stille Rückgabe','A Quiet Return'],['Das Steuerbuch','The Tax Book'],['Die Glocke von Kessel','The Bell of Kessel'],['Meisterstück: Ein Blatt Papier','Masterpiece: A Sheet of Paper']],
  ziele:Object.values(GS_ZIEL),reden:['gsRede1','gsRede2','gsRede3'],
  neu:()=>gsF().gs_beutel?gsZ('rein',S.map==='versteck'?'versteck':'gildenhof',S.map==='versteck'?'gsvelten':'getuers'):gsZ('tuer','gildenhof','getuers'),
  melden:gsZ('melden','versteck','gsvelten'),auftrag:gsZ('auftrag','versteck','gsvelten'),
  ziel:n=>n===3?gsZ(3,'burg','gsluke'):n===4?gsZ(4,'stadt','gsfam'):n===5?gsZ(5,'dorf','gsfritzi'):n===7?(gsF().gs_s7?gsZ('7b','kessel','gsglockenpfahl'):gsZ(7,'versteck','gsglocke')):gsZ(n,'stadt','gsluke'),
  ab:{4:()=>sz('gs4d'+(gsF().gs_pass||1)),5:()=>sz('gs5d'+(gsF().gs_pferd||1))},
  zwischen:async()=>{const f=S.flags;if(f.gs_pass&&!f.gs_passX&&gsM(5)===3){f.gs_passX=1;await sz('gs4x'+f.gs_pass);save()}},
  menue:()=>[geRang('hand')>=4&&[gsF().gs_laut?'Schwachen Gegnern ausweichen: aus':'Schwachen Gegnern ausweichen: an',()=>{S.flags.gs_laut=gsF().gs_laut?0:1;save()}]],
  tuer:async()=>{
    const f=S.flags;if(!f.gs_zettel){f.gs_zettel=1;await sz('gsZettel')}
    if(!f.gs_beutel){if(await ask('Der Zettel wartet.',['Nachts zum Marktplatz schleichen','Später'])===0)await slStart('beutel');return}
    const neu=!f.gs_keller;f.gs_keller=1;await go('versteck',9,8);S.dir=0;if(neu)await sz('gsKeller');save()}
});


/* ---------- Schleichkarten ---------- */
const GS_RUF=['Wer da?','Halt! Stehen bleiben!','He! Du da!'];
Object.assign(SLM,{
 beutel:{map:'gs_stadt',start:[13,15,0],raus:[13,16],ruf:GS_RUF,kampf:['ritter'],ziel:'Den eigenen Beutel zurückstehlen',
  w:[['wache','Wache',[[4,8],[23,8]]],['wache','Wache',[[10,9],[16,9],[16,12],[10,12]],{rund:1}],['wache','Wache',[[23,11],[18,11]]]],
  ding:{gsd1:{x:21,y:10,prop:'gsbeutel',talk:()=>sz('gs1p')}},fertig:async()=>{S.flags.gs_beutel=1;sfx('lvl');await sz('gs1n')}},
 zettel:{map:'gs_schreib',start:[8,9,0],raus:[8,10],ruf:GS_RUF,kampf:['ritter','inquis'],ziel:'Drei Stapel Kopfgelder einstecken',knarr:[[8,5],[4,7],[13,4]],
  w:[['schreiber','Nachtschreiber',[[2,2],[15,2]],{v:520}],['wache','Wache',[[1,5],[16,5]]],['wache','Wache',[[15,7],[5,7]],{v:470}]],
  ding:{gsd1:{x:3,y:1,prop:'gszettel',talk:()=>sz('gs2z1')},gsd2:{x:12,y:1,prop:'gszettel',talk:()=>sz('gs2z2')},gsd3:{x:7,y:1,prop:'gszettel',talk:()=>sz('gs2z3')}},fertig:async()=>gwFertig('hand',2)},
 wiege:{map:'gs_lager',start:[10,9,0],raus:[10,10],ruf:['Da quietscht doch was!','Halt! Lagerdiebe!'],kampf:['ritter','ritter'],ziel:'Die Wiege aus dem Lager holen',knarr:[[12,7],[3,7],[10,4],[6,4],[17,7]],
  w:[['ritter','Ordensritter',[[1,5],[7,5],[7,2],[1,2]],{rund:1,v:480}],['ritter','Ordensritter',[[10,5],[18,5]],{v:460}],['wache','Wache',[[17,2],[10,2]],{v:520}]],
  ding:{gsd1:{x:1,y:1,prop:'gswiege',talk:async()=>{await sz('gs3w');slLaut(6)}},kiste1:{x:18,y:1,prop:'kisten',nur:1,talk:()=>Nar('Kisten voller Schuhe. Auf jeder steht der Name eines Dorfes.')},kiste2:{x:1,y:9,prop:'kisten',nur:1,talk:()=>Nar('Töpfe, Kerzenhalter, eine Geige ohne Saiten. Alles hat eine Nummer.')}},
  schritt:()=>{if(slDa('gsd1')&&(S.sl.q=(S.sl.q||0)+1)%7===0)slLaut(4)},fertig:async()=>{await sz('gs3n');gwFertig('hand',3)}},
 rueckgabe:{map:'gs_dorf',start:[1,8,1],raus:[0,8],ruf:['Ist da jemand? Karl, ist das einer von den Hunden?','Hallo? Wer ist da draußen?'],kampf:null,ziel:'Drei Dinge aus den alten Häusern holen',
  w:[['siedler','Siedler',[[8,4],[8,8],[19,8],[19,4]],{rund:1,v:500}],['siedlerin','Siedlerin',[[13,14],[13,10],[21,10],[21,14]],{rund:1,v:500}],['siedler','Siedler',[[2,10],[9,10]],{v:560}]],
  ding:{gsd1:{x:4,y:3,prop:'gsding',talk:()=>sz('gs5l')},gsd2:{x:16,y:3,prop:'gsding',talk:()=>sz('gs5b')},gsd3:{x:17,y:13,prop:'gsding',talk:async()=>{await sz('gs5p');const r=await ask('Es ist das einzige Spielzeug im Zimmer.',['Das Pferd mitnehmen','Das Pferd dalassen']);S.flags.gs_pferd=r===0?1:2;await sz('gs5p'+S.flags.gs_pferd)}}},fertig:async()=>gwFertig('hand',5)},
 steuer:{map:'gs_archiv',start:[10,11,0],raus:[10,12],ruf:GS_RUF,kampf:['ritter','inquis'],ziel:'Das Steuerbuch der Unterstadt finden',knarr:[[7,8],[14,6],[4,4]],
  w:[['waechter','Siegelwächter',[[1,2],[20,2]],{v:480}],['waechter','Siegelwächter',[[20,6],[1,6]],{v:450}],['wache','Wache',[[2,10],[19,10]],{v:500}],['wache','Wache',[[18,4],[3,4]],{v:560}]],
  ding:{gsd1:{x:17,y:1,prop:'gsbuch',talk:()=>sz('gs6b')}},vor:async()=>{await sz('gs6k');return await battle(['waechter','inquis','waechter'],{intro:'Der Wächter hat gut gezählt!'})==='win'},fertig:async()=>gwFertig('hand',6)},
 liste:{map:'gs_thron',start:[9,25,0],raus:[9,26],ruf:['Eindringling! Schützt den König!','Halt! Im Namen der Krone!'],kampf:['kritter'],ziel:'Die Liste der Dörfer finden',
  w:[['koenigsritter','Königlicher Ritter',[[4,22],[15,22]],{v:470}],['koenigsritter','Königlicher Ritter',[[4,16],[15,16],[15,19],[4,19]],{rund:1,v:450}],['koenigsritter','Königlicher Ritter',[[4,12],[15,12]],{v:440}],['koenigsritter','Königlicher Ritter',[[14,9],[5,9],[5,6],[14,6]],{rund:1,v:450}],['koenigsritter','Königlicher Ritter',[[9,4],[9,11]],{v:520}]],
  ding:{gsd1:{x:15,y:2,prop:'gsbuch',talk:()=>sz('gs8l')},gold1:{x:4,y:2,prop:'gskrone',nur:1,talk:()=>sz('gs8g')},gold2:{x:12,y:2,prop:'gskrone',nur:1,talk:()=>sz('gs8g2')}},
  vor:async()=>{await sz('gs8k');return await battle(['kritter','kritter'],{intro:'Die Ritter des Königs wollen das Blatt zurück!'})==='win'},fertig:async()=>{await sz('gs8n');gwFertig('hand',8)}}
});

/* ---------- Auf den Karten ---------- */
async function gsLuke(){
  const n=[2,6,8].find(n=>gsM(n)===1);if(!n)return;
  if(await ask({2:'Durch die Luke in die Schreibstube steigen?',6:'Durch die Luke ins Archiv steigen?',8:'Durch die Luke ins Schloss steigen?'}[n],['Bis zur Nacht warten und einsteigen','Später'])===0)await slStart({2:'zettel',6:'steuer',8:'liste'}[n])}
async function gsFamilie(){await sz('gs4f');S.flags.gs_pass=1;gwFertig('hand',4)}
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!S||S.tt||S.rb||S.auR)return a;const m=S.map,f=S.flags,e=(id,x,y,o)=>a.push({id,x,y,...o});
  if(m==='stadt'){if([2,6,8].some(n=>gsM(n)===1))e('gsluke',20,6,{prop:'gsluke',talk:gsLuke});
    if(gsM(4)===1)e('gsfam',8,15,{look:'fluechtling',shadow:!!S.seal,talk:gsFamilie})}
  if(m==='burg'&&gsM(3)===1)e('gsluke',17,12,{prop:'gsluke',talk:async()=>{if(await ask('Durch die Kohlenluke ins Lager steigen?',['Bis zur Nacht warten und einsteigen','Später'])===0)await slStart('wiege')}});
  if(m==='dorf'&&gsM(5)===1)e('gsfritzi',2,10,{look:'gsfritzi',talk:async()=>{await sz('gs5f');if(await ask('Es wird dunkel in Weidenau.',['Losschleichen','Später'])===0)await slStart('rueckgabe')}});
  if(m==='kessel'&&(gsM(7)===1&&f.gs_s7||gsM(7)>1))e('gsglockenpfahl',16,6,{prop:'gsglockenpfahl',an:f.g_glocke?1:0,talk:gsM(7)===1?async()=>{await sz('gs7p');gwFertig('hand',7)}:()=>Nar(f.g_glocke?'Die Glocke hängt wieder. Im Wind klingt sie ganz leise, als würde sie üben.':'Zwei Pfosten und ein leerer Haken.')});
  if(m==='versteck'){
    e('gsvelten',9,3,{look:'gsvelten',talk:()=>gwChef('hand')});e('gsmathilde',4,3,{look:'gsmathilde',talk:()=>szReihe('gsmath',['gsMath1','gsMath2'])});
    e('gstisch',4,4,{prop:'gswerktisch',talk:()=>szReihe('gsmath',['gsMath1','gsMath2'])});e('gstisch2',5,4,{spot:1,talk:()=>szReihe('gsmath',['gsMath1','gsMath2'])});
    if(gsM(5)!==1)e('gsfritzi',12,6,{look:'gsfritzi',talk:()=>szReihe('gsfritz',['gsFritz1','gsFritz2'])});
    e('gsglocke',14,3,f.g_glocke?{prop:'gsluke',talk:()=>sz('gsGlockeWeg')}:{prop:'gsglocke',an:f.gs_s7?1:0,talk:async()=>{if(gsM(7)===1&&!f.gs_s7){await sz('gs7k');f.gs_s7=1;return save()}return sz(f.gs_s7?'gsGlocke2':'gsTuch')}});
    for(const[x,i]of[[7,0],[8,1],[9,2]])e('gsschloss'+i,x,1,i?{spot:1,talk:()=>sz('gsSchloss')}:{prop:'gsschloesser',talk:()=>sz('gsSchloss')});
    for(const[i,x,y]of[[0,2,1],[1,15,1],[2,2,7],[3,15,7]])e('gslicht'+i,x,y,{prop:'laternefuss'});e('gskisten',15,8,{prop:'kisten',talk:()=>Nar('Kisten mit der Aufschrift „Orden“. Der Orden weiß vermutlich noch nicht, dass sie fehlen.')});e('gskiste2',1,5,{prop:'kisten',talk:()=>Nar('Lauter einzelne Löffel, jeder mit einem Schild. „Zurück an Hanna.“ „Zurück an Ott.“')});
    e('feuer',12,8,{fire:1,talk:campfire})}
  return a}}

/* ---------- Beim Hehler ---------- */
const gsPreis=k=>{const e=EQ[k];return 160+Math.round(((e.atk||0)+(e.def||0)+(e.mag||0)+Math.abs(e.spd||0))*2.6)*10};
async function gsWare(){
  while(true){
    const L=Object.keys(EQ).filter(k=>EQ[k].drop&&EQ[k].drop<=S.chap&&!S.gear[k]&&!worn(k)&&EQ[k].who.some(id=>has(id))).map(k=>({k,gear:1,l:EQ[k].n,p:auPreis(gsPreis(k)),who:S.party.filter(m=>EQ[k].who.includes(m.id)).map(m=>m.n).join('/')})).sort((a,b)=>a.p-b.p).slice(0,8);
    if(!L.length)return say('Hehler','Alles weg. Kommt wieder, wenn jemand Wichtiges etwas verloren hat.');
    const inf=el('shopi'),zeig=i=>{const x=L[i];if(!x){inf.style.visibility='hidden';return}inf.style.visibility='';inf.innerHTML=shopInfo(x);const it=EQ[x.k],m=it.v&&S.party.find(m=>it.who.includes(m.id));
      if(m){const c=document.createElement('canvas');c.width=150;c.height=166;c.className='shopfig';drawPrev(c,{...m,zeigH:it.s==='h',eq:{...m.eq,[it.s]:x.k}});inf.append(c)}};
    const r=await menu(L.map(x=>({l:x.l,r:x.who+' · '+x.p+' G',dis:S.gold<x.p})).concat([{l:'Zurück'}]),{cls:'side shopm shopl',title:`Gold: ${S.gold}`,move:zeig});inf.remove();
    if(r<0||r>=L.length)return;S.gold-=L[r].p;await gainGear(L[r].k,'Gekauft');save()}}
{const alt=talkHehler;talkHehler=async function(){
  if(gsM(4)===1&&!S.flags.gs_pass){await sz('gs4h');
    if(await ask('Der Reisebrief gehört einer Familie.',['Für 360 Gold verkaufen','Behalten'])===0){S.gold+=360;sfx('ok');S.flags.gs_pass=2;await sz('gs4h1');return gwFertig('hand',4)}
    return sz('gs4h0')}
  if(geRang('hand')<3)return alt();
  const r=await ask('Für Freunde von Velten habe ich noch eine zweite Kiste.',['Seltene Ware ansehen','Reden','Nichts'],'Hehler');if(r===0)return gsWare();if(r===1)return alt()}}
Object.assign(I18N_D,{
 'Der Zettel wartet.':'The note is waiting.','Nachts zum Marktplatz schleichen':'Sneak to the market square at night','Bis zur Nacht warten und einsteigen':'Wait for nightfall and climb in','Losschleichen':'Start sneaking','Es wird dunkel in Weidenau.':'Night is falling in Weidenau.',
 'Durch die Luke in die Schreibstube steigen?':'Climb through the hatch into the scriptorium?','Durch die Luke ins Archiv steigen?':'Climb through the hatch into the archive?','Durch die Luke ins Schloss steigen?':'Climb through the hatch into the castle?','Durch die Kohlenluke ins Lager steigen?':'Climb through the coal hatch into the storehouse?',
 'Den eigenen Beutel zurückstehlen':'Steal back your own purse','Drei Stapel Kopfgelder einstecken':'Pocket three stacks of bounties','Die Wiege aus dem Lager holen':'Get the cradle out of the storehouse','Drei Dinge aus den alten Häusern holen':'Fetch three things from the old houses','Das Steuerbuch der Unterstadt finden':'Find the tax book of the Undercity','Die Liste der Dörfer finden':'Find the list of villages',
 'Wer da?':'Who goes there?','Halt! Stehen bleiben!':'Halt! Stay where you are!','He! Du da!':'Hey! You there!','Da quietscht doch was!':'Something’s squeaking!','Halt! Lagerdiebe!':'Halt! Thieves!','Ist da jemand? Karl, ist das einer von den Hunden?':'Is someone there? Karl, is that one of the hounds?','Hallo? Wer ist da draußen?':'Hello? Who’s out there?','Eindringling! Schützt den König!':'Intruder! Protect the king!','Halt! Im Namen der Krone!':'Halt! In the name of the Crown!',
 'Nachtschreiber':'Night Scribe','Königlicher Ritter':'Royal Knight','Der Wächter hat gut gezählt!':'The warden counted well!','Die Ritter des Königs wollen das Blatt zurück!':'The king’s knights want that sheet back!',
 'Es ist das einzige Spielzeug im Zimmer.':'It is the only toy in the room.','Das Pferd mitnehmen':'Take the horse','Das Pferd dalassen':'Leave the horse',
 'Kisten voller Schuhe. Auf jeder steht der Name eines Dorfes.':'Crates full of shoes. Each bears the name of a village.','Töpfe, Kerzenhalter, eine Geige ohne Saiten. Alles hat eine Nummer.':'Pots, candlesticks, a fiddle without strings. Everything has a number.','Die Glocke hängt wieder. Im Wind klingt sie ganz leise, als würde sie üben.':'The bell hangs again. It rings very softly in the wind, as if it were practicing.','Zwei Pfosten und ein leerer Haken.':'Two posts and an empty hook.',
 'Kisten mit der Aufschrift „Orden“. Der Orden weiß vermutlich noch nicht, dass sie fehlen.':'Crates marked “Order.” The Order probably doesn’t know yet that they’re missing.','Lauter einzelne Löffel, jeder mit einem Schild. „Zurück an Hanna.“ „Zurück an Ott.“':'Nothing but single spoons, each with a tag. “Back to Hanna.” “Back to Ott.”',
 'Alles weg. Kommt wieder, wenn jemand Wichtiges etwas verloren hat.':'All gone. Come back when somebody important has lost something.','Der Reisebrief gehört einer Familie.':'The travel letter belongs to a family.','Für 360 Gold verkaufen':'Sell it for 360 gold','Behalten':'Keep it','Für Freunde von Velten habe ich noch eine zweite Kiste.':'For friends of Velten, I have a second crate.','Seltene Ware ansehen':'Browse rare goods',
 'Nachttracht kaufen':'Buy night garb','Schwachen Gegnern ausweichen: aus':'Avoid weaker enemies: off','Schwachen Gegnern ausweichen: an':'Avoid weaker enemies: on'});

/* ---------- Tagebuch ---------- */
TB.push({k:'gildes',w:f=>f.gs_ein,n:'Die Schlosserei',t:[
  'Ich bin jetzt in einer Diebesgilde. Ich schreibe das auf, um es einmal zu lesen und dann die Seite herauszureißen.',
  'Sie haben mir den Beutel gestohlen und ein Bonbon hineingelegt. Ich weiß nicht, was ich beim nächsten Verhör sagen soll.',
  'Velten sagt, sie nehmen nur, was schon einmal genommen wurde. Im Lager des Ordens steht sehr viel.',
  'Nimm nie das Letzte. Ich kenne Leute mit Kathedralen, die das nie gelernt haben.'],r:'Das Bonbon war aus Honig. Ich habe es mir aufgehoben.'},
 {k:'gildes7',w:f=>f.gs_m7===3,n:'Eine Glocke',t:[
  'Die Glocke von Kessel steht in einem Keller. Drei Tage vor dem Feuer hat man sie abgehängt. Sicher war sie nur zur Reparatur.',
  '„Ich rufe, wenn es brennt.“ Es hat gebrannt, und sie stand unter einem Tuch.',
  'Einer hat gefragt, wer dann läutet. Mehr hat Bertold nicht getan. Es hätte fast gereicht.',
  'Bertold hat dreißig Jahre lang ein Licht ins Fenster gestellt, weil er keine Glocke mehr hatte.'],r:'Er hieß Bertold. Ich habe sein Licht gesehen und nicht verstanden, wofür es war.'});
Object.assign(I18N_D,{'Die Schlosserei':'The Locksmith’s','Eine Glocke':'A Bell',
 'Ich bin jetzt in einer Diebesgilde. Ich schreibe das auf, um es einmal zu lesen und dann die Seite herauszureißen.':'I’m in a thieves’ guild now. I’m writing this down so I can read it once and then tear out the page.',
 'Sie haben mir den Beutel gestohlen und ein Bonbon hineingelegt. Ich weiß nicht, was ich beim nächsten Verhör sagen soll.':'They stole my purse and put a sweet in it. I don’t know what I’ll say at the next questioning.',
 'Velten sagt, sie nehmen nur, was schon einmal genommen wurde. Im Lager des Ordens steht sehr viel.':'Velten says they only take what has already been taken once. There is a great deal in the Order’s storehouse.',
 'Nimm nie das Letzte. Ich kenne Leute mit Kathedralen, die das nie gelernt haben.':'Never take the last one. I know people with cathedrals who never learned that.','Das Bonbon war aus Honig. Ich habe es mir aufgehoben.':'The sweet was made of honey. I saved it.',
 'Die Glocke von Kessel steht in einem Keller. Drei Tage vor dem Feuer hat man sie abgehängt. Sicher war sie nur zur Reparatur.':'The bell of Kessel stands in a cellar. They took it down three days before the fire. Surely it was only for repairs.',
 '„Ich rufe, wenn es brennt.“ Es hat gebrannt, und sie stand unter einem Tuch.':'“I call when there is fire.” There was a fire, and it stood under a cloth.',
 'Einer hat gefragt, wer dann läutet. Mehr hat Bertold nicht getan. Es hätte fast gereicht.':'One man asked who would ring it then. That was all Bertold did. It was almost enough.',
 'Bertold hat dreißig Jahre lang ein Licht ins Fenster gestellt, weil er keine Glocke mehr hatte.':'For thirty years Bertold put a light in the window, because he no longer had a bell.','Er hieß Bertold. Ich habe sein Licht gesehen und nicht verstanden, wofür es war.':'His name was Bertold. I saw his light and didn’t understand what it was for.'});
