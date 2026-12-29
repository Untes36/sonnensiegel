// Sunseal · „Der Riegel“: die Nacht vor vierzig Jahren, in der Aurelian das Tor der Kathedrale nicht öffnete
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach rueckblenden.js, vor start.js).
/* Im Hungerwinter vor vierzig Jahren klopften siebenunddreißig Leute an die Kathedrale. Aurelian hatte den Schlüssel, zählte das Korn
   und ließ zu. Sein Siegel zeigte ihm danach jeden Morgen ihre Gesichter, darum ging er zu Isaura (js/nimmerstory.js) und drehte es um.
   Die Gesichter sind fort, die Zahl und das Klopfen sind geblieben. Im Frühjahr waren noch neun Säcke übrig.
   Ablauf: 1 Sonnenburg, vor dem ersten Bericht (rgKlopf) · 2 Mutter Oda im Kloster, sobald das Siegel gefallen ist (rgKey, Fundstück torschluessel)
   3 Rückblende 8, gespielt als junger Aurelian; rbHat(8) = Kael kennt die Nacht · 4 und 5 Kathedrale, nur mit rbHat(8) (rgFin, rgOffen).
   Freiwillig: Ohne Oda bleibt das Finale, wie es war. Nur Isaura fragt jetzt nach und bekommt eine kurze Antwort. */

/* ---------- Karte ---------- */
MAPS.rg_dom={name:'Kathedrale des Lichts · vor vierzig Jahren',bg:'dom',rows:[
  'CCCCCCCCCCCCCCCCCCCCCC',
  'CCCCCCCCCCCCCCCCCCCCCC',
  'CoOoooooLLooooOoCooooC',
  'CoooooooLLooooooCooooC',
  'CoooooooLLooooooCooooC',
  'CoooooooLLooooooCooooC',
  'CoOoooooLLooooOoCooooC',
  'CoooooooLLooooooCooooC',
  'CoooooooLLoooooooooooC',
  'CoooooooLLooooooCooooC',
  'CoOoooooLLooooOoCCCCCC',
  'CoooooooLLooooooCCCCCC',
  'CoooooooLLooooooCCCCCC',
  'CCCCCCCCCCCCCCCCCCCCCC'],exits:[]};
KG_KARTE.rg_dom='burg';LS_KARTE.rg_dom=LS_KARTE.dom;OHNE_KIRCHE.add('rg_dom');
const RG_NACHT={art:'innen',t:['#8e98cc','#4c5488'],kante:['150,180,240',.6],radius:[60,'255,196,120',.3]},RG_MORGEN={art:'innen',t:['#eef2fa','#a4acc8'],kante:['220,234,255',.8]};
Object.defineProperty(LI_ORT,'rg_dom',{enumerable:true,configurable:true,get:()=>S&&S.rbF&&S.rbF.auf?RG_MORGEN:RG_NACHT});

/* ---------- Klopfen ---------- */
// Je später in der Nacht, desto seltener und leiser: [Pause in ms, Lautstärke]
const RG_POCH=[[1900,1],[2600,.7],[3400,.5],[4400,.32],[6000,.16]];
const rgStufe=()=>{const f=S&&S.rbF||{};return f.still||f.auf?-1:f.st===2?2+(f.r||0):f.st||0};
let rgT=0;
function rgPoch(v){
  if(muted||!OPT.sfx||!audio()||AC.state!=='running')return;
  try{const v0=VOL[OPT.sfx]*.2*v;for(const d of[0,.24,.48]){const c=AC.currentTime+d,o=AC.createOscillator(),q=AC.createGain();o.type='sine';o.frequency.setValueAtTime(130,c);o.frequency.exponentialRampToValueAtTime(48,c+.12);
    q.gain.setValueAtTime(.0001,c);q.gain.linearRampToValueAtTime(v0,c+.006);q.gain.exponentialRampToValueAtTime(.0001,c+.17);o.connect(q).connect(AC.destination);o.start(c);o.stop(c+.19)}}catch(e){}
}

/* ---------- Bilder ---------- */
Object.assign(ORT_BILD,{
  // Das Tor von innen, zwei Felder breit. e.hoch: der Riegel liegt einen Finger breit höher, e.auf: offen
  rgtor(R,x,y,e){
    const s=rgStufe();if(s>=0&&now-rgT>RG_POCH[Math.min(4,s)][0]){rgT=now;rgPoch(RG_POCH[Math.min(4,s)][1])}
    const k=(now-rgT)/240,z=s>=0&&k<3&&k%1<.3?1:0;
    R(x-5,y-31,42,47,'#1a1020');R(x-4,y-30,40,46,'#8a8498');R(x-4,y-30,40,2,'#b8b2c8');for(let i=0;i<5;i++){R(x-4,y-22+i*8,4,1,'#5e586e');R(x+32,y-22+i*8,4,1,'#5e586e')}
    if(e.auf){
      R(x,y-26,32,42,'#dfe9f8');R(x,y-26,32,12,'#b8cbe8');for(let i=0;i<9;i++)R(x+(i*13)%31,y-26+((now/60+i*17)%34|0),1,2,'#ffffff');
      R(x,y+4,32,12,'#f6faff');R(x+3,y+1,11,4,'#f6faff');R(x+17,y+2,13,3,'#eaf2ff');R(x,y+13,32,3,'#c8d8f0');
      for(const a of[-3,29]){R(x+a,y-27,6,43,'#1a1020');R(x+a+1,y-26,4,41,'#5a3a24')}
      return}
    for(const a of[0,16]){R(x+a,y-26-z,16,42,'#1a1020');R(x+a+1,y-25-z,14,40,'#6a4528');for(const b of[4,9])R(x+a+b,y-25-z,1,40,'#4a2e1a');for(const c of[-20,8]){R(x+a+1,y+c-z,14,3,'#3a3a4a');R(x+a+1,y+c-z,14,1,'#7a7a90')}}
    const h=e.hoch?3:0;for(const a of[3,25]){R(x+a,y-9-z,5,10,'#1a1020');R(x+a+1,y-8-z,3,8,'#7a7a90')}
    R(x-2,y-7-h-z,36,6,'#1a1020');R(x-1,y-6-h-z,34,4,'#a87848');R(x-1,y-6-h-z,34,1,'#d0a068');
    if(z)for(let i=0;i<6;i++)R(x+4+i*5,y-2+(i*7)%9,1,1,'#d8c8b0');
    for(let i=0;i<5;i++){const q=(now/1400+i/5)%1;g.save();g.globalAlpha=.7*(1-q);R(x+2+i*7+q*4,y+14+q*5,1,1,'#ffffff');g.restore()}},
  // Schläfer unter einer Decke, knapp zwei Felder breit
  rgschlaf(R,x,y,e){const c=['#5a4a6a','#4a5a4a','#6a4a3a','#46506e'][e.v%4],d=adj(c,1.3),h=Math.sin(now/1300+e.x*2+e.y)>.1?1:0,w=e.kl?17:26;
    R(x,y+12,w+1,3,'rgba(6,6,16,.45)');R(x-1,y+3,9,8,'#1a1020');R(x,y+4,7,6,['#f0c8a8','#d8a888','#e8bc98'][e.v%3]);R(x,y+4,7,2,['#3a2a1a','#c8c4c8','#8a4a26','#6a4a30','#1e1a24'][e.v%5]);R(x,y+4,2,6,['#3a2a1a','#c8c4c8','#8a4a26','#6a4a30','#1e1a24'][e.v%5]);
    R(x+6,y+4-h,w-5,10+h,'#1a1020');R(x+7,y+5-h,w-7,8+h,c);R(x+7,y+5-h,w-7,1,d);R(x+12,y+7,1,5,adj(c,.75));if(!e.kl)R(x+18,y+7,1,5,adj(c,.75))},
  rgbank(R,x,y){R(x,y+13,31,3,'rgba(6,6,16,.4)');R(x-1,y+1,33,8,'#1a1020');R(x,y+2,31,6,'#6a4a32');R(x,y+2,31,1,'#96704c');R(x-1,y+8,33,5,'#1a1020');R(x,y+9,31,3,'#805a3c');for(const a of[1,27])R(x+a,y+12,3,3,'#1a1020')},
  // Kornsäcke; e.ok: schon gezählt, ein Kreidestrich
  rgsack(R,x,y,e){R(x-1,y+12,18,4,'rgba(6,6,16,.45)');for(const[a,b]of[[0,3],[8,4],[4,-6]]){R(x+a-1,y+b,10,11,'#1a1020');R(x+a,y+b+1,8,9,'#a88a5a');R(x+a,y+b+1,8,2,'#caa974');R(x+a+2,y+b-1,4,3,'#1a1020');R(x+a+3,y+b,2,2,'#caa974');R(x+a+5,y+b+4,2,5,'#8a6e44')}
    if(e.ok){R(x+6,y,4,1,'#ffffff');R(x+7,y-2,1,5,'#ffffff')}},
  // Odas Kerze, neben ihrer Hand
  rglicht(R,x,y){const f=Math.floor(now/170)%2;R(x+12,y+2,3,6,'#1a1020');R(x+13,y+3,1,4,'#f0e8d8');rbGlanz(x+13,y,9,'#ffb060',.2);R(x+12,y-1-f,2,3+f,'#ffc040')}
});
Object.assign(LI_DING,{rglicht:[58,'255,190,100',13,2,.75]});

/* ---------- Figuren ---------- */
LK.rgaurel={hair:'#6a4a30',hs:'short',skin:'#efc9a4',a:{t:'robe',c:'#d4ccb8',trim:'#8a6a3a',sash:'#8a6a3a'}};
LK.rgoda={hair:'#b8793a',hs:'long',fem:1,skin:'#ecc8a8',a:{t:'robe',c:'#8a94b4',trim:'#d8dcec',sash:'#d8dcec'}};
LK.rgalt={hair:'#d0ccd0',hs:'short',beard:'#d0ccd0',skin:'#e4c0a0',a:{t:'robe',c:'#7a4a4a',trim:'#c8a050',sash:'#c8a050'},w:{t:'stock'}};
Object.assign(NF,{rgaurel:{f:'seite',auge:'klein',iris:'#6a90d0',kette:'#a8a8b8'},rgoda:{f:'mittel',auge:'rund',iris:'#6a8ac8',freck:1},rgalt:{f:'glatze',auge:'klein',iris:'#7a8a9a',bart:'lang',alt:2}});
for(const id of['rgaurel','rgoda','rgalt'])nfAnmelden(id);
Object.assign(PORT,{'Junger Aurelian':'rgaurel','Junge Oda':'rgoda','Alter Priester':'rgalt'});
Object.assign(I18N_D,{'Junger Aurelian':'Young Aurelian','Junge Oda':'Young Oda','Alter Priester':'Old Priest','Stimme von draußen':'Voice Outside'});
{const alt=rbLook;rbLook=function(){return S&&S.rb===8?{...LK.rgaurel,nf:'rgaurel'}:alt()}}

/* ---------- Texte ---------- */
const rgWeiss=()=>rbHat(8),rgNicht=()=>!rbHat(8),rgIsa=()=>!!S.flags.nmWahr;
szNeu({
 // 1 · Sonnenburg
 rgKlopf:[['','Aurelian steht mit dem Rücken zu Kael über einem Schreibpult. Kael klopft auf das Holz.','Aurelian is bent over a writing desk with his back to Kael. Kael knocks on the wood.'],
  ['','Aurelian fährt zusammen. Die Tinte läuft über das Blatt.','Aurelian flinches. Ink runs across the page.'],
  ['Aurelian','Du sollst nicht klopfen, Kael. Das weißt du doch.','You’re not supposed to knock, Kael. You know that.'],
  ['K','Verzeih. Die anderen klopfen auch.','Forgive me. The others knock, too.'],
  ['Aurelian','Du bist nicht die anderen. Meine Tür ist immer offen. Komm einfach herein.','You are not the others. My door is always open. Just come in.']],
 // 2 · Kloster Morgenstein
 rgOda:[['Mutter Oda','Ihr geht also zu ihm. Zu Aurelian.','So you are going to him. To Aurelian.'],['K','Ihr kennt ihn?','You know him?'],
  ['Mutter Oda','Wir haben zusammen in der Kathedrale gedient. Ich war sechzehn und trug die Kerze. Er war vierundzwanzig und trug den Schlüssel.','We served in the cathedral together. I was sixteen and carried the candle. He was twenty-four and carried the key.'],
  ['','Sie nimmt etwas vom Haken hinter dem Teekessel. Ein Schlüssel, so lang wie eine Hand, voller Rost.','She takes something from the hook behind the kettle. A key as long as a hand, covered in rust.'],
  ['Mutter Oda','Er hat ihn in den Schnee geworfen. Ich habe ihn wieder herausgeholt. Ich dachte, einer von uns sollte ihn behalten.','He threw it into the snow. I dug it out again. I thought one of us ought to keep it.'],
  ['K','Was hat er damit aufgeschlossen?','What did he unlock with it?'],['Mutter Oda','Nichts. Darum geht es ja.','Nothing. That is the point.'],
  ['K','Er hat einmal gesagt, er sieht zu viele Gesichter.','He once said he saw too many faces.',rgIsa],['Mutter Oda','Siebenunddreißig. Setzt Euch, Kind. Ich koche diesmal keinen Tee.','Thirty-seven. Sit down, child. I won’t be making tea this time.',rgIsa],
  ['K','Was ist damals passiert?','What happened back then?',()=>!rgIsa()],['Mutter Oda','Siebenunddreißig Leute sind gekommen. Setzt Euch, Kind. Ich koche diesmal keinen Tee.','Thirty-seven people came. Sit down, child. I won’t be making tea this time.',()=>!rgIsa()]],
 rgOda2:[['Mutter Oda','Der Stuhl steht noch da. Es ist eine Geschichte über ein Tor.','The chair is still there. It is a story about a gate.']],
 // 3 · Die Nacht
 rg8Auf:[['','Ein Winter ohne Korn. Zweihundert Menschen schlafen in der Kathedrale, weil es sonst nirgends warm ist.','A winter without grain. Two hundred people are sleeping in the cathedral, because nowhere else is warm.'],
  ['','Der Hohepriester liegt im Fieber. Den Schlüssel hat ein junger Priester. Er heißt Aurelian.','The High Priest lies sick with fever. A young priest has the key. His name is Aurelian.'],['','Es klopft.','There is a knock.']],
 rg8Tor0:[['Stimme von draußen','Bitte. Wir kommen aus den Grenzlanden. Wir sind siebenunddreißig. Wir brauchen nicht viel Platz.','Please. We’ve come from the borderlands. There are thirty-seven of us. We don’t need much room.'],
  ['Junge Oda','Soll ich den Riegel nehmen?','Shall I take the bar?'],['Junger Aurelian','Warte. Ich muss erst zählen.','Wait. I have to count first.']],
 rg8Tor1:[['Junge Oda','Die Kornkammer ist hinten rechts. Beeilt Euch. Sie haben keine Schuhe.','The granary is at the back, on the right. Please hurry. They have no shoes.']],
 rg8S1:[['','Zwölf Säcke Roggen.','Twelve sacks of rye.']],
 rg8S2:[['','Acht Säcke Gerste. Einer ist feucht geworden.','Eight sacks of barley. One of them has gone damp.']],
 rg8S3:[['','Sieben Säcke Bohnen. Etwas Kleines raschelt dahinter und zählt mit.','Seven sacks of beans. Something small is rustling behind them, counting along.']],
 rg8Zahl:[['Junger Aurelian','Siebenundzwanzig. Zweihundert drinnen. Damit kommen wir bis zum Tauwetter.','Twenty-seven. Two hundred inside. That will see us through to the thaw.'],
  ['Junger Aurelian','Mit siebenunddreißig mehr kommen wir nicht so weit.','With thirty-seven more, it won’t.'],['Junge Oda','Seid Ihr sicher?','Are you sure?'],['Junger Aurelian','Nein.','No.']],
 rg8Zurueck:[['','Die Zahlen bleiben dieselben, auch beim zweiten Mal.','The numbers stay the same, even the second time.']],
 rg8R1:[['','Der Riegel liegt vor ihm. Ein Balken aus Eiche, zwei Handgriffe.','The bar lies before him. A beam of oak. One good lift.']],
 rg8O1:[['','Er legt die Hand auf den Riegel. Hinter ihm hustet ein Kind im Schlaf. Er nimmt die Hand wieder weg.','He lays his hand on the bar. Behind him, a child coughs in its sleep. He takes his hand away again.']],
 rg8W1:[['Junger Aurelian','Vielleicht gehen sie weiter. An der Brücke ist ein Gasthaus.','Perhaps they’ll move on. There’s an inn by the bridge.'],['Junge Oda','Das hat seit dem Herbst zu.','It’s been closed since autumn.']],
 rg8R2:[['Stimme von draußen','Dann nur die Kleinen. Bitte. Nur die Kleinen.','Then just the little ones. Please. Just the little ones.']],
 rg8O2:[['','Er greift nach dem Riegel und hält inne.','He reaches for the bar and stops.'],['Junger Aurelian','Wenn ich aufmache, muss ich den Großen in die Augen sehen. Und dann mache ich nicht mehr zu.','If I open it, I’ll have to look the grown ones in the eye. And then I won’t shut it again.']],
 rg8W2:[['','Er antwortet nicht. Oda sieht ihn an, und er sieht den Riegel an.','He gives no answer. Oda looks at him, and he looks at the bar.']],
 rg8R3:[['','Das Klopfen ist jetzt so leise, dass man es mit dem eigenen Herzen verwechseln kann.','The knocking is so soft now that you could mistake it for your own heartbeat.']],
 rg8O3:[['','Der Riegel ist nicht schwer. Das ist das Schlimme. Er hebt ihn einen Finger breit.','The bar is not heavy. That is the worst of it. He lifts it by a finger’s breadth.'],
  ['','Dann lässt er ihn wieder sinken, ganz leise, damit es draußen keiner hört.','Then he lowers it again, very softly, so that no one outside will hear.']],
 rg8W3:[['','Er setzt sich mit dem Rücken an das Tor. So hört er es nicht mehr. Er spürt es nur noch.','He sits down with his back against the gate. That way he no longer hears it. He only feels it.']],
 rg8Still:[['','Gegen Morgen hört es auf.','Toward morning, it stops.']],
 rg8Morgen:[['','Oda hebt den Riegel allein. Schnee fällt herein. Sie sieht lange hinaus.','Oda lifts the bar by herself. Snow falls in. She looks out for a long time.'],
  ['','Aurelian sieht auf den Boden.','Aurelian looks at the floor.'],['Alter Priester','Es hat geklopft heute Nacht. Wer war das?','There was knocking last night. Who was it?'],
  ['Junger Aurelian','Niemand. Schatten.','No one. Shadows.']],
 rg8Aus:[['','Oda dreht sich zu ihm um. Der Wind bläst ihre Kerze aus.','Oda turns to look at him. The wind blows out her candle.']],
 rg8Kloster:[['','Der Tee ist nicht gekocht. Draußen im Hof lachen Kinder.','No tea has been made. Out in the courtyard, children are laughing.'],
  ['Mutter Oda','Das Wort gab es schon. Er hat es nur gebraucht. Und ich stand daneben und habe nichts gesagt.','The word already existed. He merely needed it. And I stood there and said nothing.'],
  ['K','Was ist aus dem Korn geworden?','What became of the grain?'],
  ['Mutter Oda','Im Frühjahr habe ich die Kammer ausgefegt. Es waren neun Säcke übrig. Ich habe es ihm gesagt.','In spring I swept out the granary. There were nine sacks left. I told him.'],
  ['Mutter Oda','Am Tag darauf war er fort, und mit ihm ein Pferd. Als er zurückkam, sah er ausgeruht aus.','The next day he was gone, and a horse with him. When he came back, he looked rested.'],
  ['K','Darum steht Euer Tor immer offen.','That is why your gate is always open.'],['Mutter Oda','Darum steht mein Tor immer offen.','That is why my gate is always open.'],
  ['Mutter Oda','Nehmt den Schlüssel mit. Ich weiß nicht, was Ihr damit tun sollt. Aber er hat lange genug an meiner Wand gehangen.','Take the key with you. I don’t know what you should do with it. But it has hung on my wall long enough.']],
 // 4 · Vor dem Altar
 rgAltar:[['','Kael legt einen rostigen Schlüssel auf den Altar. Aurelian sieht ihn an, als könnte er sich bewegen.','Kael lays a rusty key on the altar. Aurelian looks at it as if it might move.'],
  ['Aurelian','Woher hast du den?','Where did you get that?'],['K','Von einer, die eine Kerze gehalten hat.','From someone who held a candle.'],
  ['Aurelian','Oda. ...Sie hat nie etwas gesagt.','Oda. ...She never said a word.'],['K','Du auch nicht.','Neither did you.'],
  ['Aurelian','Zweihundert habe ich durch den Winter gebracht. Zweihundert, Kael. Frag mich nach denen.','I brought two hundred through that winter. Two hundred, Kael. Ask me about them.'],['K','Ich frage nach den anderen.','I’m asking about the others.'],
  ['Aurelian','Ich weiß nicht mehr, wie sie ausgesehen haben. Das war ja der Sinn. Ich weiß nur noch die Zahl. Und dass sie klopfen.','I no longer know what they looked like. That was the whole idea. All I still know is the number. And that they knock.'],
  ['K','Neun Säcke.','Nine sacks.'],['','Aurelian schließt die Augen.','Aurelian closes his eyes.'],
  ['Aurelian','Wenn das hier falsch war, dann war es das auch. Dann habe ich sie umsonst draußen gelassen.','If all of this was wrong, then so was that. Then I left them out there for nothing.'],
  ['Aurelian','Ich kann nicht aufhören, Kael. Sonst wird es wieder laut.','I can’t stop, Kael. If I do, it will get loud again.'],
  ['K','Und mir hast du das Siegel gegeben, damit ich schlafen kann.','And you gave me the seal so that I could sleep.'],['Aurelian','Es war das Beste, was ich hatte.','It was the best thing I had.']],
 // 5 · Nach dem Kampf
 rgKlopft:[['','Der Sonnenstab rollt über die Stufen und bleibt liegen. Aurelian hebt den Kopf, als hätte er etwas gehört.','The Sun Staff rolls down the steps and lies still. Aurelian raises his head as if he had heard something.'],
  ['Aurelian','Kael. Klopft da jemand?','Kael. Is someone knocking?']],
 rgNein:[['K','Nein. Es klopft niemand.','No. No one is knocking.'],['Aurelian','Gut. ...Gut. Dann kann ich ja schlafen.','Good. ...Good. Then I can sleep.']],
 rgAuf:[['K','Das Tor ist offen.','The gate is open.'],['Aurelian','Wer hat es aufgemacht?','Who opened it?'],['K','Ich. Als ich hereinkam.','I did. When I came in.'],
  ['','Er lächelt ein wenig.','He smiles a little.'],['Aurelian','Es war nie schwer, oder?','It was never heavy, was it?']]
});
// Isaura fragt im Finale endlich nach. Kennt Kael die Nacht am Tor, weiß auch Isaura, was sie hört
{const L=SZ.nmFinale,neu=(vor,...z)=>{const i=L.findIndex(r=>r[1].startsWith(vor));L.splice(i+1,0,...z);for(const r of z)I18N_D[r[1]]=r[2]};
 neu('Ihr. Ihr habt mir das Schönste',['Isaura','Stille? Du hörst sie doch klopfen.','Silence? But you hear them knocking.',rgWeiss],
  ['Isaura','Du hast die Zahl behalten. Darum bist du alt geworden und ich nicht. Ich habe damals alles weggegeben.','You kept the number. That is why you grew old and I did not. I gave everything away.',rgWeiss]);
 neu('Du hast gesagt, du siehst zu viele',['Isaura','Also frage ich jetzt. Wessen waren es?','So I am asking now. Whose were they?',rgNicht],
  ['Aurelian','Siebenunddreißig Leute vor einem Tor. Mehr weiß ich nicht mehr. Dafür habt Ihr gesorgt.','Thirty-seven people outside a gate. That is all I know anymore. You saw to that.',rgNicht])}

Object.assign(I18N_D,{'Kathedrale des Lichts · vor vierzig Jahren':'Cathedral of Light · forty years ago','Der Riegel':'The Bar','Erinnerung: Der Riegel':'Memory: The Bar','Erinnerung · Der Riegel':'Memory · The Bar',
 'Mutter Oda rückt einen zweiten Stuhl heran.':'Mother Oda pulls up a second chair.','Setzen und zuhören':'Sit down and listen','Das Tor der Kathedrale. Draußen klopft es.':'The gate of the cathedral. Outside, someone is knocking.',
 'Gefunden: Der Torschlüssel':'Found: The Gate Key','Aurelian sieht zum Tor.':'Aurelian looks toward the gate.','„Nein. Es klopft niemand.“':'“No. No one is knocking.”','„Das Tor ist offen.“':'“The gate is open.”',
 'Mutter Oda im Kloster Morgenstein kennt Aurelian von früher. Sprich mit ihr, bevor du in die Kathedrale gehst.':'Mother Oda at Morgenstein Monastery knew Aurelian long ago. Talk to her before you enter the cathedral.'});
// Kleine Antworten am Rand: [deutsch, englisch]
const RG_RAND={schlaf:['Sie schlafen dicht an dicht. So ist es wärmer.','They sleep side by side. It’s warmer that way.'],kind:['Ein Kind mit einem Husten, der nicht weggeht.','A child with a cough that won’t go away.'],
 bank:['Eine Kirchenbank. Die anderen hat man längst verheizt.','A pew. The others were burned for firewood long ago.'],oda:['Oda hält die Kerze mit beiden Händen.','Oda is holding the candle with both hands.'],alt:['Der alte Priester friert.','The old priest is shivering.']};
for(const k in RG_RAND)I18N_D[RG_RAND[k][0]]=RG_RAND[k][1];
const rgRand=k=>()=>Nar(RG_RAND[k][0]);

/* ---------- Fundstück und Tagebuch ---------- */
{const t='Ein langer, rostiger Schlüssel. Er gehört zum Tor der Kathedrale von Aurenhall. Mutter Oda hat ihn vierzig Jahre lang aufgehoben.';
 MEMO.torschluessel={n:'Der Torschlüssel',a:t,b:t};Object.assign(I18N_D,{'Der Torschlüssel':'The Gate Key',[t]:'A long, rusty key. It belongs to the gate of the cathedral in Aurenhall. Mother Oda kept it for forty years.'})}
RB_N[8]='Der Riegel';
{const E=[['rgklopf',()=>!!S.flags.rgKlopf,'Nicht klopfen','Don’t Knock','Aurelian mag es nicht, wenn man klopft. Seine Tür steht immer offen, auch im Winter. Als Kind dachte ich, er tut das für mich.','Aurelian doesn’t like it when people knock. His door is always open, even in winter. As a child I thought he did it for me.'],
  ['rb8',()=>rbHat(8),'Erinnerung · Der Riegel','Memory · The Bar','Es ist nicht meine Erinnerung, sondern Odas. Siebenunddreißig Leute vor einem Tor, und innen einer, der zählt. Er war vierundzwanzig. Neun Säcke waren übrig. Ich wollte ihn hassen, das war einfacher.','This memory isn’t mine, it’s Oda’s. Thirty-seven people outside a gate, and inside, someone counting. He was twenty-four. There were nine sacks left. I wanted to hate him. That was easier.']];
 for(const[k,w,n,en,t,te]of E){TB.push({k,w,n,t:[t]});I18N_D[n]=en;I18N_D[t]=te}}

/* ---------- 1 · Sonnenburg ---------- */
{const alt=talkAurel;talkAurel=async function(){
  const f=S.flags;if(S.seal&&S.chap===2&&!f.ch3&&!f.bericht&&!f.rgKlopf&&!isNight()){f.rgKlopf=1;await sz('rgKlopf')}
  return alt()}}

/* ---------- 2 · Kloster ---------- */
const rgOffen=()=>{const f=S.flags;return!!f.route&&!S.seal&&!S.tt&&!S.rb&&!f.aurelBoss&&!f.endA&&!f.lichtWeg&&!f.final&&!rbHat(8)};
{const alt=talkOda;talkOda=async function(){
  const f=S.flags;if(!rgOffen()||gkLaeuft('lyra'))return alt();
  if(!f.oda)await alt();
  if(!f.rgKey){await sz('rgOda');f.rgKey=1;save()}else await sz('rgOda2');
  if(await ask('Mutter Oda rückt einen zweiten Stuhl heran.',['Setzen und zuhören','Nicht jetzt'],'Mutter Oda')===0)await rgStart()}}

/* ---------- 3 · Die Nacht am Tor ---------- */
async function rgStart(){
  S.rbRet={map:S.map,x:S.x,y:S.y,dir:S.dir};S.rb=8;S.rbF={st:0};BGM='kloster';rgT=now;
  const b=document.body.classList;b.add('rb','rbk');b.remove('rbn','rbo');
  await go('rg_dom',8,5);S.dir=0;await sz('rg8Auf');
}
async function rgEnde(){
  const r=S.rbRet||{map:'kloster',x:11,y:5,dir:0};await fadeTo(1,700);
  S.rbSeen=S.rbSeen||[];if(!S.rbSeen.includes(8))S.rbSeen.push(8);
  S.rb=0;S.rbF=null;S.rbRet=null;BGM=null;document.body.classList.remove('rb','rbk');S.vis=(S.vis||[]).filter(k=>k!=='rg_dom');
  S.map=r.map;placePlayer(r.x,r.y);S.dir=r.dir||0;mode='walk';await fadeTo(0,700);
  await sz('rg8Kloster');addMemo('torschluessel');sfx('ok');toast('Gefunden: Der Torschlüssel');save();tbCheck();
}
{const alt=rbGoal;rbGoal=function(){
  if(S.rb!==8)return alt();const f=S.rbF||{},t='Erinnerung: '+RB_N[8];if(f.still)return{map:'rg_dom',t};
  return{map:'rg_dom',id:f.st===1?'rgs'+([1,2,3].find(i=>!f['s'+i])||3):'rgtor',t}}}
{const alt=ents;ents=function(){return S&&S.rb===8?rgEnts():alt()}}
// Geht Oda ein paar Schritte (auftritt.js), geht die Kerze in ihrer Hand mit
{const alt=auftrittListe;auftrittListe=function(L){const a=alt(L);if(!S||S.rb!==8)return a;const o=a.find(e=>e.id==='rgoda');
  return o?a.map(e=>e.id==='rgoda_l'?{...e,x:o.x+(o.wx||0)/T,y:o.y+((o.wy||0)+1)/T}:e):a}}
function rgEnts(){
  const f=S.rbF||{},a=[],p=(id,x,y,o)=>a.push({id,x,y,...o}),breit=(id,x,y,o)=>{p(id,x,y,o);p(id+'_1',x+1,y,{spot:1,talk:o.talk})};
  breit('rgtor',8,1,{prop:'rgtor',auf:f.auf?1:0,hoch:f.hoch?1:0,talk:rgTorTalk});
  let v=0;for(const[x,y]of[[3,4],[5,5],[2,7],[5,8],[3,9],[5,11],[2,12],[11,4],[13,5],[11,7],[13,9],[11,10],[13,12],[10,12]])breit('rgsl'+v,x,y,{prop:'rgschlaf',v:v++,talk:rgRand('schlaf')});
  p('rgki1',7,6,{prop:'rgschlaf',kl:1,v:2,talk:rgRand('kind')});p('rgki2',10,8,{prop:'rgschlaf',kl:1,v:5,talk:rgRand('kind')});
  breit('rgba1',4,2,{prop:'rgbank',talk:rgRand('bank')});breit('rgba2',12,2,{prop:'rgbank',talk:rgRand('bank')});
  for(const[i,x,y]of[[1,17,4],[2,20,4],[3,19,8]])p('rgs'+i,x,y,{prop:'rgsack',ok:f['s'+i]?1:0,talk:()=>rgSack(i)});
  p('rgs4',18,3,{prop:'rgsack',talk:()=>rgSack(1)});p('rgs5',19,3,{prop:'rgsack',talk:()=>rgSack(2)});
  const[ox,oy]=f.auf?[9,2]:f.st===1?[15,7]:[10,2],ot=f.st===1&&!f.auf?()=>sz('rg8Tor1'):rgRand('oda');
  p('rgoda',ox,oy,{look:'rgoda',talk:ot});if(!f.aus)p('rgoda_l',ox,oy,{prop:'rglicht',talk:ot});
  if(f.auf)p('rgalt',10,4,{look:'rgalt',talk:rgRand('alt')});
  return a}
async function rgSack(i){
  const f=S.rbF;if(f.st!==1||f['s'+i])return sz(f.st?'rg8Zurueck':'rg8S'+i);
  sfx('ok');await sz('rg8S'+i);f['s'+i]=1;if(!(f.s1&&f.s2&&f.s3))return;
  await sz('rg8Zahl');f.st=2}
async function rgTorTalk(){
  const f=S.rbF;if(!f.st){await sz('rg8Tor0');f.st=1;return}
  if(f.st===1)return sz('rg8Tor1');if(f.still)return;
  for(let i=1;i<=3;i++){
    f.r=i-1;await sz('rg8R'+i);
    const o=await ask('Das Tor der Kathedrale. Draußen klopft es.',['Öffnen','Warten'])!==1;
    if(o&&i===3){f.hoch=1;sfx('step')}
    await sz(`rg8${o?'O':'W'}${i}`);f.hoch=0;
  }
  f.still=1;await fadeTo(1,1200);await sleep(600);await sz('rg8Still');
  f.auf=1;placePlayer(8,4);S.dir=0;await fadeTo(0,1600);await sz('rg8Morgen');
  f.aus=1;await sleep(300);await sz('rg8Aus');await rgEnde();
}

/* ---------- 4 und 5 · Kathedrale ---------- */
{const alt=saatAurelian;saatAurelian=async function(){const f=S.flags;if(rbHat(8)&&!S.seal){f.rgFin=1;await sz('rgAltar')}return alt()}}
{const alt=nachAurelian;nachAurelian=async function(){
  if(S.flags.rgFin&&!S.seal){await sz('rgKlopft');const r=await ask('Aurelian sieht zum Tor.',['„Nein. Es klopft niemand.“','„Das Tor ist offen.“']);S.flags.rgOffen=r===1?2:1;await sz(r===1?'rgAuf':'rgNein')}
  return alt()}}

/* ---------- Abspann ---------- */
const RG_TAFEL={
 tot:['Aurelian liegt hinter der Kathedrale. Mutter Oda wollte ihm den Schlüssel mitgeben. Dann hat sie es sich anders überlegt. Er hängt wieder hinter ihrem Teekessel.','Aurelian lies behind the cathedral. Mother Oda meant to bury the key with him. Then she changed her mind. It hangs behind her kettle again.'],
 wandel:['Aurelian trägt das dritte neue Siegel. Jeden Morgen stehen siebenunddreißig vor der Kathedrale. Er hält ihnen das Tor auf, bis der Letzte drinnen ist.','Aurelian wears the third new seal. Every morning, thirty-seven people stand outside the cathedral. He holds the gate open until the last of them is inside.'],
 lebt:['Aurelian fegt den Hof vor der Kathedrale. Das Tor hat er ausgehängt. Es lehnt an der Mauer, und im Winter liegt Schnee im Mittelgang.','Aurelian sweeps the yard in front of the cathedral. He has taken the gate off its hinges. It leans against the wall, and in winter there is snow in the nave.'],
 vergessen:['Aurelian hat den Schlüssel eingesteckt. Kael fragt manchmal, wofür er ist. „Für nichts“, sagt er dann und bleibt sitzen, bis Kael schläft.','Aurelian has pocketed the key. Sometimes Kael asks what it is for. “Nothing,” he says then, and stays until Kael is asleep.']};
for(const k in RG_TAFEL)I18N_D[RG_TAFEL[k][0]]=RG_TAFEL[k][1];
{const alt=aurelTafel;aurelTafel=function(art){const t=alt(art);return S.flags.rgFin?{...t,t:RG_TAFEL[S.flags.aurelTot?'tot':art==='wandel'?'wandel':'lebt'][0]}:t}}
{const t=VG_TAFEL.Aurelian.t;Object.defineProperty(VG_TAFEL.Aurelian,'t',{enumerable:true,get:()=>S&&S.flags&&S.flags.rgFin?RG_TAFEL.vergessen:t})}
