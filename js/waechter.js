// Sunseal · Die Wächter in der Geschichte: Hain, Morgengesang, acht Begegnungen, Kaels Wahl und was daraus wird
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach kopfgeld.js und waechterkampf.js, vor monsterbuch.js und start.js).
/* Die Wächter sind älter als der Orden. Er ließ ihre Namen aus den Steinen im Hain schlagen, damit niemand sie mehr rufen kann.
   Kael besiegt einen Wächter und entscheidet dann. Verschont schließt er sich an, sonst gibt es Beute und er ist für diesen Durchgang fort.
   Zum Rufen braucht Kael den Morgengesang (wmLied) und den Namen. Unter WA_RISS Rissen bleibt der Name ein Rauschen, der Wächter wartet dann.
   S.flags: wmLied Kael kennt den Morgengesang
     wa_<id>  1 folgt Kael, 2 fort (Beute genommen), 5 nach dem Finale gegangen; nur Ilvar: 3 Kette abgelehnt, 4 folgt an der Kette
     wn_<id>  Kael hat den Namen verstanden
     waSchwach Ilvar wurde an der Kette benutzt und bleibt geschwächt, waKampf_<id> schon besiegt, Wahl noch offen
   Vharn hat seinen Namen behalten, Ysmera nennt ihren selbst. Ysmera gibt es nur im Neuen Spiel+.
   Rhovan (js/rhovan.js) gehört nicht zu den acht: Er ist der letzte Hainwächter und kommt ohne Lied, auf ein Heulen. */

const WA_RISS=6;
const waSt=id=>(S&&S.flags['wa_'+id])||0;
const waKlar=()=>!!S&&(!S.seal||riss()>=WA_RISS);
const waNameDa=id=>id==='rhovan'||id==='vharn'||id==='ysmera'||!!S.flags['wn_'+id];
const waMitLied=()=>!!S.flags.wmLied;
function waFrei(id){const s=waSt(id);if(id==='rhovan')return s===1?2:0;if(id==='ilvar'&&s===4)return 2;return s===1?(waNameDa(id)&&waMitLied()?2:1):0}
const waNormal=()=>!!S&&!S.tt&&!S.rb&&!S.auR;
const waHirsch=()=>kgSt('kghirsch')===2||kgSt('kghirsch')===4;

/* ---------- Gegner ---------- */
EN.urdrache.look='vharn';EN.sturmkoenigin.look='aelis';
Object.assign(EN,{
  wvesper:{boss:1,real:1,lvS:1,n:'Der Nachtfalter',tn:'Vesper',look:'vesper',hp:1020,atk:26,def:12,mag:28,spd:15,xp:105,g:0,wk:'licht',lines:['*Hunderte Gesichter flüstern durcheinander*','*Seine Flügel machen kein Geräusch*','*Ein Gesicht auf dem Flügel öffnet den Mund*']},
  wilvar:{boss:1,real:1,lvS:1,n:'Der Sonnenlöwe',tn:'Ilvar',look:'ilvarkette',hp:1000,atk:29,def:14,mag:24,spd:12,xp:100,g:0,wk:'eis',rs:'licht',lines:['*Etwas klirrt an seinem Hals*','*Die Mähne lodert auf*','*Er sieht zum Fenster, nicht zu Kael*']},
  wlinnar:{boss:1,real:1,lvS:1,n:'Der Lindenbär',tn:'Linnar',look:'linnar',hp:1280,atk:30,def:14,mag:20,spd:8,xp:110,g:0,wk:'feuer',lines:['*Lindenblüten rieseln aus seinem Fell*','*Ein Brummen, das man in den Füßen spürt*','*Wurzeln knacken unter seinen Tatzen*']},
  wmarun:{boss:1,real:1,lvS:1,n:'Die Flut',tn:'Marun',look:'marun',hp:1200,atk:28,def:13,mag:29,spd:12,xp:110,g:0,wk:'feuer',rs:'eis',lines:['*Das Wasser steigt bis zu den Knien*','*Sie schiebt sich zwischen Kael und das Meer*','*Ein tiefer Ton, wie in einer Muschel*']},
  wodrun:{boss:1,real:1,lvS:1,n:'Die Bergschildkröte',tn:'Odrun',look:'odrun',hp:1650,atk:30,def:21,mag:20,spd:4,xp:130,g:0,wk:'eis',rs:'feuer',lines:['Noch. Nicht. Genug.','Ich trage. Mehr als dich.','Zeig. Es. Mir.']},
  wysmera:{boss:1,real:1,lvS:1,n:'Der Phönix',tn:'Ysmera',look:'ysmera',hp:1000,atk:28,def:13,mag:32,spd:15,xp:150,g:0,wk:'eis',rs:'feuer',lines:['Diesen Hieb kenne ich noch.','Beim letzten Mal hast du hier gezögert.','Du wirst besser. Jedes Mal ein wenig.']},
  wrhovan:{boss:1,real:1,lvS:1,n:'Der alte Werwolf',tn:'Der alte Werwolf',look:'rhovan',hp:1280,atk:31,def:13,mag:18,spd:15,xp:130,g:0,wk:'feuer',lines:['Zeig mir, warum einer bei dir bleibt.','Bei Tag mit dem Speer. Bei Nacht mit den Zähnen.','Der Kleine sieht zu. Also streng dich an.']}
});
const WA_FEIND={vesper:'wvesper',ilvar:'wilvar',linnar:'wlinnar',marun:'wmarun',odrun:'wodrun',ysmera:'wysmera',rhovan:'wrhovan',vharn:'urdrache',aelis:'sturmkoenigin'};
// David, 24.12.2026: Die Wächter waren als Gegner zu stark, LP und Angriff (auch Magie) sind halbiert. Gerufen kämpfen sie unverändert, siehe waWerte.
const WA_HALB=.5;
for(const id of Object.values(WA_FEIND)){const d=EN[id];for(const k of['hp','atk','mag'])d[k]=Math.round(d[k]*WA_HALB)}
for(const[id,en]of Object.entries({wvesper:['The Night Moth','Vesper'],wilvar:['The Sun Lion','Ilvar'],wlinnar:['The Linden Bear','Linnar'],wmarun:['The Tide','Marun'],wodrun:['The Mountain Turtle','Odrun'],wysmera:['The Phoenix','Ysmera'],wrhovan:['The Old Werewolf','The Old Werewolf']})){I18N_D[EN[id].n]=en[0];I18N_D[EN[id].tn]=en[1]}
Object.assign(LORE,{
  wvesper:['Ein Falter aus Schatten. Er frisst die Seelen der Toten von Kessel.','Vesper. Er trug die Toten heim, wenn jemand ihren Namen sagte. In Kessel hat das keiner mehr gedurft. Da ist er bei ihnen geblieben.'],
  wilvar:['Der heilige Löwe der Kathedrale. Er dient dem Orden seit dreihundert Jahren aus freiem Willen.','Ilvar. Die Kette aus Mondsilber ist so alt wie der Orden. Sie wurde nie weiter gemacht.'],
  wlinnar:['Ein Ungeheuer unter dem Nebelwald. Seinetwegen wächst der Wald jede Lichtung wieder zu.','Linnar. Auf seinem Rücken steht die erste Linde. Solange er schläft, wächst der Wald nach. Der Hirsch passt auf, dass ihn keiner weckt.'],
  wmarun:['Eine Seeschlange. Sie zieht die Kutter des Ordens unter Wasser.','Marun. Sie hat die Boote der Flüchtlinge unter dem Kiel getragen. Hauke hielt es für gute Strömung.'],
  wodrun:['Kein Eintrag. Der Orden hat den Berg für einen Berg gehalten.','Odrun. Der Fels in der Klamm war ihr Rücken. Den Steinwächter hat sie aus Splittern ihres Panzers geformt.'],
  wysmera:['Kein Eintrag. Kael weiß genau, dass hier gestern noch etwas stand.','Ysmera. Am Ende jeder Geschichte verbrennt sie, und aus der Asche fängt alles neu an. Die Federn in den Truhen sind von ihr.'],
  sturmkoenigin:['Die Herrin der Turmspitze. Sie wirft Blitze nach jedem, der ihr zu nahe kommt.','Aelis. Sie hielt den Himmel über dem Land offen. Als ihr Name verschwand, hat sie vergessen, wofür.'],
  urdrache:['Vharn, der Urdrache. Er schlief schon in der Klamm, als es noch keine Menschen gab.','Vharn. An seinen Stein im Hain hat sich kein Meißel getraut. Darum weiß er als Einziger noch, wer er ist.']
});
Object.assign(I18N_D,{
  'Ein Falter aus Schatten. Er frisst die Seelen der Toten von Kessel.':'A moth made of shadow. It devours the souls of the dead of Kessel.',
  'Vesper. Er trug die Toten heim, wenn jemand ihren Namen sagte. In Kessel hat das keiner mehr gedurft. Da ist er bei ihnen geblieben.':'Vesper. He carried the dead home when someone spoke their names. In Kessel, no one was allowed to anymore. So he stayed with them.',
  'Der heilige Löwe der Kathedrale. Er dient dem Orden seit dreihundert Jahren aus freiem Willen.':'The holy lion of the cathedral. It has served the Order for three hundred years of its own free will.',
  'Ilvar. Die Kette aus Mondsilber ist so alt wie der Orden. Sie wurde nie weiter gemacht.':'Ilvar. The chain of moonsilver is as old as the Order. It was never let out.',
  'Ein Ungeheuer unter dem Nebelwald. Seinetwegen wächst der Wald jede Lichtung wieder zu.':'A monster beneath the Misty Wood. Because of it, the forest grows back over every clearing.',
  'Linnar. Auf seinem Rücken steht die erste Linde. Solange er schläft, wächst der Wald nach. Der Hirsch passt auf, dass ihn keiner weckt.':'Linnar. The first linden stands on his back. As long as he sleeps, the forest grows back. The stag makes sure no one wakes him.',
  'Eine Seeschlange. Sie zieht die Kutter des Ordens unter Wasser.':'A sea serpent. It drags the Order’s cutters under the water.',
  'Marun. Sie hat die Boote der Flüchtlinge unter dem Kiel getragen. Hauke hielt es für gute Strömung.':'Marun. She carried the refugees’ boats beneath their keels. Hauke took it for a good current.',
  'Kein Eintrag. Der Orden hat den Berg für einen Berg gehalten.':'No entry. The Order took the mountain for a mountain.',
  'Odrun. Der Fels in der Klamm war ihr Rücken. Den Steinwächter hat sie aus Splittern ihres Panzers geformt.':'Odrun. The rock in the gorge was her back. She shaped the Stone Warden from splinters of her shell.',
  'Kein Eintrag. Kael weiß genau, dass hier gestern noch etwas stand.':'No entry. Kael is quite sure there was something here yesterday.',
  'Ysmera. Am Ende jeder Geschichte verbrennt sie, und aus der Asche fängt alles neu an. Die Federn in den Truhen sind von ihr.':'Ysmera. At the end of every story she burns, and from the ashes everything begins again. The feathers in the chests are hers.',
  'Die Herrin der Turmspitze. Sie wirft Blitze nach jedem, der ihr zu nahe kommt.':'The mistress of the tower’s peak. She hurls lightning at anyone who comes too close.',
  'Aelis. Sie hielt den Himmel über dem Land offen. Als ihr Name verschwand, hat sie vergessen, wofür.':'Aelis. She kept the sky open above the land. When her name vanished, she forgot what for.',
  'Vharn. An seinen Stein im Hain hat sich kein Meißel getraut. Darum weiß er als Einziger noch, wer er ist.':'Vharn. No chisel dared touch his stone in the grove. That is why he alone still knows who he is.'
});
Object.assign(FAEH,{
  wvesper:[{gross:1,n:['Heimflug','Flight Home'],a:'alle',mag:1,m:1.45,fx:'finster',c:['#b8a0ff','#1c1048'],v:['breitet die Flügel aus. Alle Gesichter schließen die Augen.','spreads his wings. All the faces close their eyes.']},
    {n:['Seelenstaub','Soul Dust'],a:'wurf',mag:1,m:1.05,st:['blind',.5,2],c:['#d8c8ff','#7a5ad0']},{n:['Schwingen der Nacht','Wings of Night'],a:'alle',mag:1,m:.72,fx:'hieb',c:['#b8a0ff']}],
  wilvar:[{gross:1,n:['Mittagsglut','Blaze of Noon'],a:'alle',mag:1,m:1.5,st:['blind',.3,2],fx:'saeule',c:['#ffe07a'],v:['hebt den Kopf. In der Kathedrale wird es Mittag.','raises his head. Inside the cathedral, it turns to noon.']},
    {n:['Sonnenpranke','Sun Paw'],a:'hieb',m:1.4,fx:'klaue',c:['#ffd860']},{n:['Goldenes Gebrüll','Golden Roar'],a:'stat',alle:1,b:['schwach',2],fx:'welle',c:['#ffd860']}],
  wlinnar:[{gross:1,n:['Die erste Linde','The First Linden'],a:'alle',m:1.4,fx:'dorn',c:['#a8e07a','#6a4a2a'],v:['richtet sich auf. Die Wurzeln an der Decke zittern.','rears up. The roots on the ceiling tremble.']},
    {n:['Wurzelpranke','Root Paw'],a:'hieb',m:1.45,fx:'klaue',c:['#c8f09a']},{n:['Waldbeben','Forest Quake'],a:'alle',m:.75,fx:'beben',c:['#a8e07a','#6a4a2a']},{n:['Lindenhonig','Linden Honey'],a:'heil',eigen:1,h:.09,max:2,c:['#ffd060']}],
  wmarun:[{gross:1,n:['Große Flut','Great Flood'],a:'alle',mag:1,m:1.5,fx:'flut',c:['#8ad8ff','#ffffff'],v:['taucht unter. Das Wasser zieht sich weit vom Strand zurück.','dives. The water draws far back from the beach.']},
    {n:['Eisbiss','Ice Bite'],a:'hieb',mag:1,m:1.3,fx:'eis',c:['#c8f4ff']},{n:['Strudel','Whirlpool'],a:'alle',mag:1,m:.72,fx:'flut',c:['#4a9ad8','#c8f0ff']}],
  wodrun:[{gross:1,n:['Tor des Berges','Gate of the Mountain'],a:'alle',m:1.55,fx:'beben',c:['#ffc070','#6a5240'],v:['senkt den Kopf. In dem Tor auf ihrem Rücken wird es hell.','lowers her head. A light grows in the gate on her back.']},
    {n:['Bergstoß','Mountain Ram'],a:'hieb',m:1.55,fx:'wucht',c:['#ffc070']},{n:['Im Panzer','In the Shell'],a:'selbst',b:['def',3],c:['#ffc070']},{n:['Erdbeben','Earthquake'],a:'alle',m:.78,fx:'beben',c:['#cbb89a','#6a5240']}],
  wysmera:[{gross:1,n:['Neuer Morgen','New Morning'],a:'alle',mag:1,m:1.6,fx:'saeule',c:['#fff4c0','#ff9a50'],v:['steigt auf. Hinter ihr wird der Himmel hell.','rises. Behind her, the sky grows light.']},
    {n:['Tagschwinge','Wing of Day'],a:'hieb',mag:1,m:.8,mal:2,fx:'hieb',c:['#ffb060']},{n:['Nachtschwinge','Wing of Night'],a:'alle',mag:1,m:.78,fx:'finster',c:['#a080ff','#1c1048']}]
});
for(const id of['wvesper','wilvar','wlinnar','wmarun','wodrun','wysmera'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
Object.assign(PHASE,{wvesper:['Die Gesichter auf den Flügeln öffnen alle gleichzeitig die Augen.'],wilvar:['Der Löwe reißt an der Kette. Sie hält.'],wlinnar:['Der Bär brüllt. Von der Decke fallen Erde und Blüten.'],wmarun:['Das Meer hinter ihr steht still. Dann steigt es.'],wodrun:['Bäume brechen von ihrem Panzer. Sie wird schneller. Ein wenig.'],wysmera:['Der brennende Flügel und der dunkle tauschen die Farbe.']});
Object.assign(I18N_D,{
  'Die Gesichter auf den Flügeln öffnen alle gleichzeitig die Augen.':'All at once, the faces on the wings open their eyes.','Der Löwe reißt an der Kette. Sie hält.':'The lion strains against the chain. It holds.',
  'Der Bär brüllt. Von der Decke fallen Erde und Blüten.':'The bear roars. Earth and blossoms fall from the ceiling.','Das Meer hinter ihr steht still. Dann steigt es.':'The sea behind her stands still. Then it rises.',
  'Bäume brechen von ihrem Panzer. Sie wird schneller. Ein wenig.':'Trees break from her shell. She grows faster. A little.','Der brennende Flügel und der dunkle tauschen die Farbe.':'The burning wing and the dark one trade colors.',
  '*Hunderte Gesichter flüstern durcheinander*':'*Hundreds of faces whisper over one another*','*Seine Flügel machen kein Geräusch*':'*His wings make no sound*','*Ein Gesicht auf dem Flügel öffnet den Mund*':'*A face on the wing opens its mouth*',
  '*Etwas klirrt an seinem Hals*':'*Something clinks at his neck*','*Die Mähne lodert auf*':'*His mane flares up*','*Er sieht zum Fenster, nicht zu Kael*':'*He looks at the window, not at Kael*',
  '*Lindenblüten rieseln aus seinem Fell*':'*Linden blossoms drift from his fur*','*Ein Brummen, das man in den Füßen spürt*':'*A growl you can feel in your feet*','*Wurzeln knacken unter seinen Tatzen*':'*Roots crack beneath his paws*',
  '*Das Wasser steigt bis zu den Knien*':'*The water rises to your knees*','*Sie schiebt sich zwischen Kael und das Meer*':'*She slides between Kael and the sea*','*Ein tiefer Ton, wie in einer Muschel*':'*A deep note, like the inside of a shell*',
  'Noch. Nicht. Genug.':'Not. Yet. Enough.','Ich trage. Mehr als dich.':'I carry. More than you.','Zeig. Es. Mir.':'Show. Me.',
  'Diesen Hieb kenne ich noch.':'I remember that blow.','Beim letzten Mal hast du hier gezögert.':'Last time, you hesitated here.','Du wirst besser. Jedes Mal ein wenig.':'You are getting better. A little each time.'});
// Die Wächter sind auf großem Raster gemalt: einfache Größe, dafür höher und breiter. Der Fußpunkt bleibt in der Mitte des Kampfplatzes
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(!e.lk||!WA[e.lk.mon])return e;
  Object.assign(e,{s:1,x:72,y:102,hoch:34,breit:30});
  if(id==='wysmera')e.auf=0;
  // Mit Siegel sieht Kael den Löwen golden und hört die Kette nur klirren
  if(id==='wilvar'&&S.seal)e.lk={...LK.ilvar};
  // Wer das Geweih verkauft hat, riecht danach: Der Bär ist wütend
  if(id==='wlinnar'&&waHirsch()){e.hp=e.mhp=Math.round(e.hp*1.2);e.st.atk=Math.round(e.st.atk*1.15);e.st.mag=Math.round(e.st.mag*1.15)}
  return e}}
Object.assign(BA_FARBE,Object.fromEntries(Object.entries(WA_FEIND).filter(([,f])=>f[0]==='w').map(([id,f])=>[f,WA[id].c])));
for(const[id,f]of Object.entries(WA_FEIND))if(f[0]==='w')BA_BILD[f]={[WA[id].u[0]]:(e,z)=>WA_ULT[id]({u:e,mx:z.mx,my:z.my,P:z.ziele.map(m=>pF(m)),hit:z.hit,r:1})};

/* ---------- Beute ---------- */
{const alle=['kael','lyra','brann','sigrun','ivette','morla','cassian','wolf','serana','tarek'];
Object.assign(EQ,{
  schattenseide:{n:'Schattenseide',s:'r',who:alle,def:5,mag:7,spd:4},
  lindenherz:{n:'Lindenherz',s:'r',who:alle,def:6,mag:4,fx:'regen'},
  drachenherz:{n:'Drachenherz',s:'r',who:alle,atk:12,def:4,mag:12},
  sturmkrone:{n:'Sturmkrone',s:'h',who:['kael','lyra','brann','sigrun','ivette','morla','cassian','serana','tarek'],atk:6,def:7,mag:9,spd:4,v:{t:'reif',k:'eis',c:'#a8f8ff'}},
  bergschild:{n:'Bergschild',s:'r',who:alle,def:16,spd:-2},
  phoenixglut:{n:'Phönixglut',s:'r',who:alle,def:4,mag:6,fx:'phoenix'}
})}
for(const k of['schattenseide','lindenherz','drachenherz','sturmkrone','bergschild','phoenixglut'])RZ_NO.add(k);
FXD.phoenix='rettet einmal pro Kampf vor dem Tod';
Object.assign(I18N_D,{'Schattenseide':'Shadow Silk','Lindenherz':'Linden Heart','Drachenherz':'Dragon Heart','Sturmkrone':'Storm Crown','Bergschild':'Mountain Shield','Phönixglut':'Phoenix Ember','rettet einmal pro Kampf vor dem Tod':'saves the wearer from death once per battle'});

/* ---------- Texte ---------- */
for(const n of['Vharn','Odrun','Ysmera','Aelis','Sturmkönigin'])AU_OHNE.add(n);
const wmHat=id=>()=>has(id),wmOhne=id=>()=>!has(id),wmKlar=()=>waKlar(),wmDumpf=()=>!waKlar();
szNeu({
 waHain:[['K','Sieben Steine. Warum sieben?','Seven stones. Why seven?'],
  ['Mutter Hedda','Für jeden, der auf uns aufgepasst hat. Lange bevor jemand Rüstung trug.','One for each of those who watched over us. Long before anyone wore armor.'],
  ['K','Die Namen fehlen.','The names are missing.'],
  ['Mutter Hedda','Der Orden kam mit Hammer und Meißel. Sieben Tage lang, ein Stein am Tag. Seitdem antwortet keiner mehr.','The Order came with hammer and chisel. Seven days, one stone a day. Since then, none of them answers.'],
  ['Mutter Hedda','Das Lied kennst du. Aber du kennst nur den Abend. Es gibt auch einen Morgen.','You know the song. But you only know the evening. There is a morning, too.'],
  ['Mutter Hedda','Wach auf, mein Land, die Nacht ist um. Wer deinen Namen kennt, bleibt nicht stumm.','Awake, my land, the night is through. Whoever knows your name will sing to you.'],
  ['Mutter Hedda','Wenn du einen von ihnen findest, sieh genau hin. Er wird dich angreifen. Das heißt nicht, dass er böse ist.','If you find one of them, look closely. It will attack you. That doesn’t mean it is evil.']],
 waWurzel:[['','Zwischen den Steinen liegt eine Wurzel, dick wie ein Baumstamm. Unter dem Moos sind zwei Zeilen eingeritzt. Die hat der Meißel übersehen.','Between the stones lies a root as thick as a tree trunk. Under the moss, two lines are carved. The chisel missed them.'],
  ['','„Wach auf, mein Land, die Nacht ist um. Wer deinen Namen kennt, bleibt nicht stumm.“','“Awake, my land, the night is through. Whoever knows your name will sing to you.”'],
  ['K','Das hat dieselbe Melodie wie... Ich weiß nicht, wie was.','It goes to the same tune as... I don’t know what.']],

 waVesper1:[['','Auf dem Brunnenrand sitzt etwas Großes, Dunkles. Es faltet die Flügel auf. Darin sind Gesichter, Hunderte.','Something large and dark is sitting on the rim of the well. It unfolds its wings. There are faces in them, hundreds.'],
  ['K','Ein Schatten. Es hat sie gefressen!','A shadow. It has eaten them!',()=>!!S.seal],
  ['K','Das sind die Leute von Kessel. Was tut es mit ihnen?','Those are the people of Kessel. What is it doing to them?',()=>!S.seal]],
 waVesper2:[['','Danach liegt der Falter still vor dem Brunnen.','Afterward, the moth lies still before the well.'],
  ['Brann','Warte. Es hat sich nur gewehrt. Sieh dir den Flügel an.','Wait. It was only defending itself. Look at the wing.',wmHat('brann')],
  ['','Ein Gesicht darin ist sehr jung.','One of the faces is very young.'],
  ['Brann','Mira. Sie heißt Mira.','Mira. Her name is Mira.',wmHat('brann')],
  ['K','Das Kreuz am Brunnen. Mira. Du bist Mira.','The cross by the well. Mira. You are Mira.',wmOhne('brann')],
  ['','Das Gesicht lächelt und wird hell. Dann ist die Stelle auf dem Flügel leer.','The face smiles and grows bright. Then the spot on the wing is empty.']],
 waVesperJa:[['Brann','Er hat sie nicht gejagt. Er hat sie getragen. All die Jahre.','He didn’t hunt them. He carried them. All these years.',wmHat('brann')],
  ['K','Er hat sie nicht gejagt. Er hat sie getragen. All die Jahre.','He didn’t hunt them. He carried them. All these years.',wmOhne('brann')],
  ['','Der Falter steigt auf, ohne ein Geräusch. Er kreist einmal über dem Brunnen. Dann ist er nur noch ein Stück Nacht.','The moth rises without a sound. It circles once above the well. Then it is only a piece of the night.']],
 waVesperNein:[['','Kael treibt den Falter ins Licht. Er zerfällt zu Staub, und alle Gesichter mit ihm.','Kael drives the moth into the light. It crumbles to dust, and all the faces with it.'],
  ['','Brann sagt den Rest des Tages kein Wort.','Brann doesn’t say a word for the rest of the day.',wmHat('brann')],
  ['','Zwischen den Steinen bleibt ein Stück Schattenseide liegen.','A piece of shadow silk is left among the stones.']],

 waLoewe1:[['Erzbischof','Unser heiligster Diener. Wer ihn bezwingt, dem gehorcht er.','Our holiest servant. He obeys whoever defeats him.']],
 waLoewe2:[['','Danach senkt der Löwe den Kopf. Etwas klirrt leise.','Afterward, the lion lowers his head. Something clinks softly.'],
  ['K','Was klirrt da?','What is that clinking?'],['Erzbischof','Sein Schmuck. Hier, nehmt.','His jewelry. Here, take it.']],
 waLoeweKette:[['','Der Erzbischof legt Kael das Ende einer Kette in die Hand. Sie ist kalt. Der Löwe steht auf und stellt sich neben Kael, ohne aufzusehen.','The archbishop places the end of a chain in Kael’s hand. It is cold. The lion gets up and stands beside Kael without looking up.'],
  ['K','Er gehorcht aufs Wort.','He obeys every word.']],
 waLoeweFrei:[['K','Er soll selbst entscheiden.','He should decide for himself.'],
  ['','Der Erzbischof lacht, als hätte Kael einen Witz gemacht. Der Löwe sieht Kael lange nach und bleibt zurück.','The archbishop laughs as if Kael had made a joke. The lion watches Kael for a long time and stays behind.']],
 waLoeweDom0:[['','Vor dem Altar liegt der Sonnenlöwe. Er steht auf, weil man es ihm beigebracht hat.','The Sun Lion lies before the altar. He gets up, because that is what he was taught.']],
 waLoeweDom:[['','Der Löwe ist grau und mager. Um seinen Hals liegt eine Kette aus Mondsilber, tief ins Fell gewachsen.','The lion is gray and thin. Around his neck lies a chain of moonsilver, grown deep into his fur.'],
  ['','Unter der Kette sind Buchstaben zu fühlen: Ilvar.','Beneath the chain, letters can be felt: Ilvar.']],
 waLoeweLos:[['','Kael schlägt auf die Kette ein, bis sie reißt. Unter dem Silber ist das Fell noch golden.','Kael strikes the chain until it breaks. Beneath the silver, the fur is still golden.'],
  ['K','Du musst nicht mitkommen, Ilvar.','You don’t have to come along, Ilvar.'],
  ['','Der Löwe schüttelt sich. Dann kommt er mit.','The lion shakes himself. Then he comes along.',()=>!S.flags.waSchwach],
  ['','Der Löwe schüttelt sich und schwankt. Er war lange an dieser Kette, und Kael hat oft daran gezogen. Er kommt trotzdem mit.','The lion shakes himself and sways. He was on that chain for a long time, and Kael often pulled on it. He comes along anyway.',()=>!!S.flags.waSchwach]],
 waLoeweLass:[['','Kael lässt die Kette, wie sie ist. Der Löwe legt den Kopf auf die Pfoten.','Kael leaves the chain as it is. The lion lays his head on his paws.']],

 waHirschFuehrt:[['','Der Weiße Hirsch steht zwischen den Bäumen und wartet. Als Kael näher kommt, geht er voraus.','The White Stag stands among the trees, waiting. When Kael comes closer, it leads the way.'],
  ['K','Du hast mich gesucht.','You were looking for me.',()=>kgVerschont('kghirsch')],
  ['','Eine Höhle unter dem Nebelwald. Durch die Decke hängen Wurzeln.','A cave beneath the Misty Wood. Roots hang through the ceiling.'],
  ['','Der Hügel in der Mitte atmet. Dann hebt er den Kopf.','The mound in the middle is breathing. Then it raises its head.'],['K','Das ist kein Hügel.','That is no mound.']],
 waBaerKommt:[['','Zwischen den Bäumen steht ein Bär, so groß wie ein Haus. Auf seinem Rücken wächst eine Linde.','Between the trees stands a bear as big as a house. A linden tree grows on its back.'],
  ['','Er riecht an Kaels Händen. Am Geweih war Blut, und das Blut riecht er noch.','He sniffs at Kael’s hands. There was blood on the antlers, and he can still smell it.']],
 waLinnar2:[['','Der Bär lässt sich schwer ins Moos fallen. Eine Lindenblüte landet auf Kaels Hand.','The bear drops heavily into the moss. A linden blossom lands on Kael’s hand.']],
 waLinnarJa:[['','Der Bär schnaubt, legt den Kopf auf die Pfoten und lässt Kael nicht mehr aus den Augen.','The bear snorts, lays his head on his paws and doesn’t take his eyes off Kael.'],
  ['','Er wartet auf seinen Namen.','He is waiting for his name.',wmDumpf]],
 waLinnarNein:[['','Das Herz der Linde ist aus Harz und noch warm. Der Bär steht nicht mehr auf.','The heart of the linden is made of resin and still warm. The bear does not get up again.'],
  ['','Auf dem Rückweg fällt es Kael auf: Im Nebelwald blüht nichts mehr.','On the way back, Kael notices: nothing blooms in the Misty Wood anymore.']],

 waMarun1:[['','Der Strand ist leer. Dann hebt sich das Wasser, langsam, wie ein Atemzug.','The beach is empty. Then the water rises, slowly, like a breath.'],
  ['','Ein Kopf, größer als ein Boot. Er sieht die Rüstung und das Schwert. Er sieht einen Jäger.','A head, larger than a boat. It sees the armor and the blade. It sees a hunter.']],
 waMarun2:[['','Ihr Kopf sinkt in den Sand. Neben ihr liegt ein kleiner Schuh, trocken und heil.','Her head sinks into the sand. Beside her lies a small shoe, dry and whole.',()=>S.flags.tarek_hauke!==2],
  ['K','Du hast sie hinübergebracht.','You brought them across.',()=>S.flags.tarek_hauke!==2],
  ['','Ihr Kopf sinkt in den Sand. Neben ihr liegt eine verkohlte Planke. Sie hat sie den ganzen Weg heraufgetragen. Darauf steht ein Name: Jannik.','Her head sinks into the sand. Beside her lies a charred plank. She carried it all the way up here. There is a name on it: Jannik.',()=>S.flags.tarek_hauke===2]],
 waMarunName:[['K','Jannik. Er hieß Jannik. Er war sieben.','Jannik. His name was Jannik. He was seven.'],['','Das Meer wird still. Zum ersten Mal, seit Kael hier ist.','The sea falls silent. For the first time since Kael came here.']],
 waMarunJa:[['','Sie gleitet zurück ins Wasser und bleibt nah am Ufer.','She glides back into the water and stays close to the shore.'],['','Sie wartet auf ihren Namen.','She is waiting for her name.',wmDumpf]],
 waMarunNein:[['','Ein Kutter des Ordens holt den Kopf am selben Abend. Man zahlt gut und stellt keine Fragen.','A cutter of the Order fetches the head that same evening. They pay well and ask no questions.'],
  ['','Danach kommt kein Boot mehr heil aus der Bucht.','After that, no boat leaves the bay in one piece.']],

 waVharn1:[['','Auf einem Felsvorsprung schläft ein riesiger Drache. Seine Schuppen glühen wie Kohlen.','A gigantic dragon sleeps on a rocky ledge. His scales glow like embers.']],
 waVharn2:[['','Vharn liegt am Boden und öffnet ein Auge. Es ist größer als Kaels Kopf.','Vharn lies on the ground and opens one eye. It is larger than Kael’s head.'],
  ['Vharn','Könige kamen. Orden kamen. Ich habe mir keinen gemerkt. Wie heißt du?','Kings came. Orders came. I remembered none of them. What is your name?'],['K','Kael.','Kael.']],
 waVharnJa:[['Vharn','Kael. Gut. Ruf mich nicht wegen Kleinigkeiten.','Kael. Good. Do not call me over trifles.'],['','Das Auge fällt wieder zu. Der Boden wird warm.','The eye falls shut again. The ground grows warm.']],
 waVharnNein:[['','Das Herz ist so schwer, dass Kael es mit beiden Händen tragen muss. Es schlägt noch, einmal am Tag.','The heart is so heavy that Kael has to carry it with both hands. It still beats, once a day.'],
  ['','In der Klamm wird es kalt.','The gorge turns cold.']],
 waVharnAlt:[['','Vharn liegt noch da, wo der Kampf ihn zurückgelassen hat. Er atmet.','Vharn still lies where the battle left him. He is breathing.']],

 waAelis1:[['','Der Sturm legt sich. Die Krone aus Blitzen liegt vor Kaels Füßen.','The storm subsides. The crown of lightning lies at Kael’s feet.'],
  ['Sturmkönigin','Nimm sie. Ich weiß nicht mehr, wofür ich sie trage.','Take it. I no longer know what I wear it for.']],
 waAelisJa:[['','Kael hebt die Krone auf und gibt sie ihr zurück.','Kael picks up the crown and gives it back to her.'],
  ['K','Aelis.','Aelis.',wmKlar],['Aelis','So lange hat es hier oben nur gedonnert. Und keiner hat gefragt, nach wem ich rufe.','For so long there was only thunder up here. And no one asked who I was calling for.',wmKlar],
  ['Sturmkönigin','Du siehst mich an, als wüsstest du etwas. Komm wieder, wenn du es sagen kannst.','You look at me as if you knew something. Come back when you can say it.',wmDumpf]],
 waAelisNein:[['','Die Krone knistert in Kaels Händen. Die Sturmkönigin setzt sich auf den Rand des Turms und sieht hinunter.','The crown crackles in Kael’s hands. The Storm Queen sits down on the edge of the tower and looks below.'],
  ['','Als Kael sich umdreht, ist dort niemand mehr. Der Turm bleibt für immer still.','When Kael turns around, no one is there anymore. The tower stays silent forever.']],
 waAelisAlt:[['','Neben dem leeren Horst sitzt die Sturmkönigin. Sie ist die ganze Zeit hier oben geblieben.','The Storm Queen sits beside the empty nest. She has stayed up here all this time.']],

 waOdrun1:[['','Das Geröll des Steinwächters rollt bergauf. Dann bewegt sich der ganze Fels.','The rubble of the Stone Warden rolls uphill. Then the entire rock begins to move.'],
  ['Odrun','Beim ersten Mal. Hatte ich recht. Mit dir.','The first time. I was right. About you.'],['K','Ja. Du hättest mich nicht durchlassen dürfen.','Yes. You should never have let me pass.'],
  ['Odrun','Dann zeig mir. Wer jetzt kommt.','Then show me. Who comes now.']],
 waOdrun2:[['','Das Tor auf ihrem Rücken öffnet sich, und warmes Licht fällt heraus.','The gate on her back opens, and warm light falls out.']],
 waOdrunJa:[['Odrun','Geh. Ich trage. Den Rest.','Go. I will carry. The rest.']],
 waOdrunNein:[['','Das Stück ist so groß wie eine Tür. Der Schmied in Aurenhall macht daraus den besten Schild, den er je gebaut hat. Er fragt nicht, woher der Stein kommt.','The piece is as big as a door. The smith in Aurenhall turns it into the best shield he has ever made. He doesn’t ask where the stone came from.'],
  ['','Odrun zieht den Kopf ein. Sie kommt nie wieder heraus.','Odrun draws in her head. She never comes out again.']],

 waYsmera1:[['','In der leeren Mitte zwischen den sieben Steinen liegt warme Asche.','In the empty center between the seven stones lies warm ash.'],
  ['','Die Asche hebt sich. Ein Flügel ist aus Feuer, der andere aus Sternen.','The ash rises. One wing is made of fire, the other of stars.'],
  ['Ysmera','Du warst schon einmal hier. Du weißt es nur nicht mehr.','You have been here before. You just don’t remember.'],['K','Manchmal kenne ich einen Satz, bevor ihn jemand sagt.','Sometimes I know a sentence before anyone says it.'],
  ['Ysmera','Dann zeig mir, was du behalten hast.','Then show me what you have kept.']],
 waYsmera2:[['','Diesmal steht sie nicht wieder auf. Die Glut in der Asche ist noch hell.','This time she doesn’t rise again. The embers in the ash are still bright.']],
 waYsmeraJa:[['','Kael setzt sich neben die Asche und wacht, bis es hell wird.','Kael sits down beside the ash and keeps watch until daylight.'],
  ['Ysmera','Das hast du noch nie getan. Alle anderen Male bist du gegangen.','You have never done that before. All the other times, you left.'],['Ysmera','Ich heiße Ysmera. Merk es dir diesmal.','My name is Ysmera. Remember it this time.']],
 waYsmeraNein:[['','Kael nimmt die Glut mit bloßen Händen heraus. Sie brennt nicht.','Kael lifts out the ember with bare hands. It doesn’t burn.'],['','Im Hain bleibt es dunkel, auch am nächsten Morgen.','The grove stays dark, even the next morning.']]
});
Object.assign(I18N_D,{
 'Was tut Kael?':I18N_D['Was tut Kael?']||'What does Kael do?','Verschonen':'Spare it','Ins Licht treiben':'Drive it into the light','Die Kette nehmen':'Take the chain','Die Kette ablehnen':'Refuse the chain','Die Kette zerbrechen':'Break the chain','Die Kette lassen':'Leave the chain',
 'Das Lindenherz nehmen':'Take the Linden Heart','Für den Orden erlegen':'Kill it for the Order','„Jannik“ sagen':'Say “Jannik”','Seinen Schlaf achten':'Let him sleep','Sein Herz nehmen':'Take his heart','Die Krone lassen':'Leave the crown','Die Krone nehmen':'Take the crown',
 'Den Panzer heil lassen':'Leave the shell whole','Ein Stück herausbrechen':'Break off a piece','Brennen lassen':'Let it burn','Die Glut nehmen':'Take the ember',
 'Der Erzbischof zeigt auf die Seitentür der Kathedrale. „Die heilige Prüfung, {Ritter|Ritterin}. Der Sonnenlöwe wartet.“':'The archbishop points to the side door of the cathedral. “The holy trial, Knight. The Sun Lion awaits.”',
 'Zur Prüfung':'To the trial','Kael versteht jetzt, was der Wächter gesagt hat. Es war ein Name.':'Now Kael understands what the guardian said. It was a name.',
 'Am Brunnen von Kessel bewegt sich etwas Großes, Dunkles.':'Something large and dark is moving by the well of Kessel.','Der Erzbischof in Aurenhall spricht von einer heiligen Prüfung.':'The archbishop in Aurenhall speaks of a holy trial.',
 'Der Sonnenlöwe liegt vor dem Altar in der Kathedrale.':'The Sun Lion lies before the altar in the cathedral.','Im Westen des Nebelwalds steht der Weiße Hirsch und wartet.':'The White Stag stands waiting in the west of the Misty Wood.',
 'Im Westen des Nebelwalds geht etwas sehr Schweres umher.':'Something very heavy is prowling in the west of the Misty Wood.','Am Strand der Möwenbucht steigt das Wasser.':'The water is rising at the beach of Gull Bay.',
 'Auf der Spitze des Sternenturms sitzt noch jemand.':'Someone is still sitting at the top of the Star Tower.','In der Dornenklamm rollt das Geröll des Steinwächters bergauf.':'In the Thorn Gorge, the rubble of the Stone Warden is rolling uphill.',
 'Im Hain der ersten Wurzel liegt warme Asche zwischen den Steinen.':'Warm ash lies between the stones in the Grove of the First Root.','Im Norden des Nebelwalds stehen sieben alte Steine. An der Wurzel dazwischen steht ein Lied.':'Seven old stones stand in the north of the Misty Wood. A song is carved into the root between them.',
 'Vharn schläft. Der Stein unter ihm ist warm wie ein Ofen.':'Vharn is asleep. The stone beneath him is as warm as an oven.','Der Fels ist kalt. Hier hat sehr lange etwas Warmes gelegen.':'The rock is cold. Something warm lay here for a very long time.',
 'Die Turmspitze. Über euch nur noch der Nachthimmel. Auf einem Horst aus Blitzen thront eine Königin mit Flügeln aus Sturm.':'The top of the tower. Nothing above you but the night sky. On a nest of lightning sits a queen with wings of storm.'
});

/* ---------- Die sieben Steine im Hain ---------- */
// Was der Meißel übrig ließ: Bild, dazu ein Hinweis auf den Ort
const WA_STEIN={
 vesper:{x:8,y:2,de:'Der Name ist weggemeißelt. Übrig ist ein Flügel und darunter ein Brunnen.',en:'The name has been chiseled away. What remains is a wing, and beneath it a well.'},
 ilvar:{x:9,y:1,de:'Der Name ist weggemeißelt. Übrig ist eine Pranke vor einem hohen Fenster.',en:'The name has been chiseled away. What remains is a paw before a tall window.'},
 linnar:{x:9,y:3,de:'Der Name ist weggemeißelt. Übrig sind Wurzeln und ein Tier, das darunter schläft. Daneben steht ein Hirsch.',en:'The name has been chiseled away. What remains are roots and an animal sleeping beneath them. A stag stands beside it.'},
 vharn:{x:15,y:1,de:'Auf diesem Stein steht der Name noch, tief wie am ersten Tag: Vharn. Daneben liegt ein zerbrochener Meißel.',en:'On this stone the name still stands, as deep as on the first day: Vharn. A broken chisel lies beside it.'},
 aelis:{x:17,y:2,de:'Der Name ist weggemeißelt. Übrig ist eine Krone über einem Turm.',en:'The name has been chiseled away. What remains is a crown above a tower.'},
 marun:{x:16,y:3,de:'Der Name ist weggemeißelt. Übrig sind Wellen, die ein Boot tragen.',en:'The name has been chiseled away. What remains are waves carrying a boat.'},
 odrun:{x:14,y:3,de:'Der Name ist weggemeißelt. Übrig ist ein Berg mit einem Tor. Der Berg hat Füße.',en:'The name has been chiseled away. What remains is a mountain with a gate. The mountain has feet.'}};
for(const id in WA_STEIN)I18N_D[WA_STEIN[id].de]=WA_STEIN[id].en;
fRegel('Der Name ist wieder zu lesen: {0}.','The name can be read again: {0}.');
ORT_BILD.wastein=(R,x,y,e)=>{const hell=e.an,z=Math.floor(now/400)%2,c=WA[e.wa].c[0];
  R(x+1,y+13,14,3,'rgba(16,12,28,.4)');R(x+2,y-7,12,22,'#1a1622');R(x+3,y-9,10,3,'#1a1622');R(x+3,y-6,10,20,'#6a6a78');R(x+4,y-8,8,3,'#7e7e8c');R(x+3,y-6,2,20,'#8a8a98');R(x+11,y-6,2,20,'#4a4a58');R(x+3,y+11,10,3,'#4e6a3a');R(x+5,y+10,4,1,'#6a8a4a');
  const F=hell?(z?'#ffffff':c):'#54545f';if(hell){g.save();g.globalAlpha=.22;R(x-1,y-11,18,26,c);g.restore()}
  if(e.wa==='vharn'||hell)for(const[a,b,q,h]of[[6,-4,4,1],[6,-4,1,4],[9,-1,1,3],[6,2,4,1],[7,5,2,1],[7,5,1,4]])R(x+a,y+b,q,h,e.wa==='vharn'&&!hell?'#2c2a36':F);
  else for(const[a,b,q,h]of[[5,-4,3,1],[9,-3,2,1],[6,-1,4,1],[5,1,2,1],[8,2,3,1],[6,5,3,1],[9,6,1,2]])R(x+a,y+b,q,h,'#9a9aa6')};
ORT_BILD.waasche=(R,x,y)=>{R(x-2,y+9,20,6,'#3a3236');R(x,y+7,16,6,'#5a5054');R(x+3,y+6,9,3,'#7a7074');for(let i=0;i<5;i++)if(Math.sin(now/300+i*2)>-.2)R(x+2+i*3,y+8+i%2*3,2,1,i%2?'#ffb060':'#ff7a30')};
async function waSteinTalk(id){
  const f=S.flags;
  if(!f.wmLied&&S.chap>=3){await sz('waWurzel');f.wmLied=1;sfx('lvl');toast('Der Morgengesang');save();return}
  if(waSt(id)===1&&waNameDa(id))return Nar(`Der Name ist wieder zu lesen: ${WA[id].n[0]}.`);
  return Nar(WA_STEIN[id].de);
}
I18N_D['Der Morgengesang']='The Morning Song';
// Im Hain mit Mutter Hedda (fqHain in fraktion.js)
async function waHain(){await sz('waHain');S.flags.wmLied=1}

/* ---------- Die Wahl ---------- */
async function waNimmt(id,ja){
  const f=S.flags;f['wa_'+id]=ja?1:2;delete f['waKampf_'+id];
  if(ja){
    if(waKlar())f['wn_'+id]=1;
    bes(WA_FEIND[id]).w=mbMax(WA_FEIND[id]);sfx('lvl');GL=now+700;
    toast(waNameDa(id)?`${WA[id].n[0]} folgt Kael`:'Ein Wächter wartet auf seinen Namen');
    if(!f.waHilfe){f.waHilfe=1;await info('<h3>Wächter rufen</h3><p>Verschonte Wächter kann Kael im Kampf rufen, einen pro Kampf. Dazu braucht Kael den Namen und den Morgengesang.</p><p>Der Wächter kämpft fünf Runden lang anstelle der Helden. Am Ende der fünften Runde setzt er seine Ultimate ein und geht. Wird er vorher besiegt, entfällt sie.</p>')}
  }
  save();
}
Object.assign(I18N_D,{'Ein Wächter wartet auf seinen Namen':'A guardian is waiting for its name','Wächter rufen':'Calling Guardians',
 'Verschonte Wächter kann Kael im Kampf rufen, einen pro Kampf. Dazu braucht Kael den Namen und den Morgengesang.':'Kael can call spared guardians in battle, one per battle. For this, Kael needs the name and the Morning Song.',
 'Der Wächter kämpft fünf Runden lang anstelle der Helden. Am Ende der fünften Runde setzt er seine Ultimate ein und geht. Wird er vorher besiegt, entfällt sie.':'The guardian fights in place of the heroes for five rounds. At the end of the fifth round it uses its ultimate and leaves. If it is defeated before that, there is no ultimate.'});
fRegel('{0} folgt Kael','{0} follows Kael');
const waFrage=(...o)=>ask('Was tut Kael?',o);
// Der Kampf ist gewonnen, die Wahl folgt sofort. Bricht das Spiel dazwischen ab, bleibt waKampf stehen und der Kampf entfällt beim nächsten Mal
async function waKampf(id,o={}){
  if(S.flags['waKampf_'+id])return true;
  if(await battle([WA_FEIND[id]],{boss:1,noFlee:1,noWa:1,...o})!=='win')return false;
  S.flags['waKampf_'+id]=1;return true;
}
async function waVesper(){
  await sz('waVesper1');if(!await waKampf('vesper',{intro:'Der Nachtfalter breitet die Flügel aus!'}))return;
  await sz('waVesper2');const ja=await waFrage('Verschonen','Ins Licht treiben')===0;
  await sz(ja?'waVesperJa':'waVesperNein');if(!ja)await gainGear('schattenseide','Erhalten');await waNimmt('vesper',ja);
}
async function waLoewePruefung(){
  await sz('waLoewe1');if(!await waKampf('ilvar',{ort:'dom',intro:'Der Sonnenlöwe erhebt sich!'}))return;
  await sz('waLoewe2');const f=S.flags;delete f.waKampf_ilvar;
  if(await waFrage('Die Kette nehmen','Die Kette ablehnen')===0){await sz('waLoeweKette');f.wa_ilvar=4;sfx('ok');toast('Der Sonnenlöwe gehorcht Kael')}
  else{await sz('waLoeweFrei');f.wa_ilvar=3}
  save();
}
I18N_D['Der Sonnenlöwe gehorcht Kael']='The Sun Lion obeys Kael';
async function waLoeweDom(){
  const f=S.flags,s=waSt('ilvar');
  if(!s){await sz('waLoeweDom0');if(!await waKampf('ilvar',{intro:'Der Sonnenlöwe erhebt sich!'}))return}
  await sz('waLoeweDom');
  if(await waFrage('Die Kette zerbrechen','Die Kette lassen')!==0){if(!s)f.wa_ilvar=3;delete f.waKampf_ilvar;await sz('waLoeweLass');save();return}
  if(s===4)f.waSchwach=1;
  sfx('hit');await sz('waLoeweLos');await waNimmt('ilvar',true);
}
{const alt=talkBischof;talkBischof=async function(){
  if(waNormal()&&S.seal&&S.chap>=2&&S.flags.bischof&&!waSt('ilvar')&&!S.flags.route&&!S.flags.lichtWeg&&!S.flags.endA){
    if(await ask('Der Erzbischof zeigt auf die Seitentür der Kathedrale. „Die heilige Prüfung, {Ritter|Ritterin}. Der Sonnenlöwe wartet.“',['Zur Prüfung','Später'])===0)return waLoewePruefung()}
  return alt()}}
async function waLinnar(){
  const zorn=waHirsch();
  await sz(zorn?'waBaerKommt':'waHirschFuehrt');
  if(!await waKampf('linnar',{ort:zorn?undefined:'urhoehle',intro:'Der Lindenbär richtet sich auf!'}))return;
  await sz('waLinnar2');const ja=await waFrage('Verschonen','Das Lindenherz nehmen')===0;
  await sz(ja?'waLinnarJa':'waLinnarNein');if(ja)addRuf('ruf_kreis',1);else await gainGear('lindenherz','Erhalten');await waNimmt('linnar',ja);
}
async function waMarun(){
  await sz('waMarun1');if(!await waKampf('marun',{intro:'Das Meer erhebt sich gegen Kael!'}))return;
  await sz('waMarun2');const tot=S.flags.tarek_hauke===2,ja=await waFrage(tot?'„Jannik“ sagen':'Verschonen','Für den Orden erlegen')===0;
  if(ja){if(tot)await sz('waMarunName');await sz('waMarunJa')}
  else{await sz('waMarunNein');const f=S.flags;S.gold+=900;S.items.eissp=(S.items.eissp||0)+3;sfx('ok');await Nar(`Erhalten: 900 Gold, ${IT.eissp.n} ×3.`);addRuf('ruf_orden',1)}
  await waNimmt('marun',ja);
}
fRegel('Erhalten: 900 Gold, {0} ×3.','Received: 900 gold, {0} ×3.');
// Vharn: der Kampf, danach Zahn und Schuppen wie immer, dann die Frage
async function waVharn(){
  const f=S.flags;
  if(!f.drache){
    await sz('waVharn1');
    if(has('morla'))await say('Morla','Vharn, der Urdrache. Älter als der Orden, älter als die Berge. Weck ihn lieber nicht.');
    if(has('brann'))await Br('Also, ich hätte nichts gegen einen Drachenzahn über dem Kamin.');
    if(await ask('Den Urdrachen herausfordern?',['Herausfordern','Lieber nicht'])!==0)return;
    if(await battle(['urdrache'],{boss:1,noWa:1,music:'final',intro:'Der Urdrache Vharn erhebt sich!'})!=='win')return;
    f.drache=1;save();
  }else await sz('waVharnAlt');
  await sz('waVharn2');const ja=await waFrage('Seinen Schlaf achten','Sein Herz nehmen')===0;
  await sz(ja?'waVharnJa':'waVharnNein');
  if(!f.waSchuppen&&!S.gear.drachenzahn){
    await Nar('Zwischen seinen Klauen glänzen ein Zahn und ein glühender Stab.');
    await gainGear('drachenzahn','Gefunden');await gainGear('drachenstab','Gefunden');
    await Nar('Aus den abgeworfenen Schuppen lässt sich noch mehr machen.');await gainGear('drachenpanzer','Gefunden');await gainGear('drachenhelm','Gefunden')}
  f.waSchuppen=1;if(!ja)await gainGear('drachenherz','Erhalten');await waNimmt('vharn',ja);
}
I18N_D['Zwischen seinen Klauen glänzen ein Zahn und ein glühender Stab.']='Between his claws gleam a tooth and a glowing staff.';
async function waAelis(alt){
  if(alt)await sz('waAelisAlt');await sz('waAelis1');const ja=await waFrage('Die Krone lassen','Die Krone nehmen')===0;
  await sz(ja?'waAelisJa':'waAelisNein');if(!ja)await gainGear('sturmkrone','Erhalten');await waNimmt('aelis',ja);
}
{const alt=turmBoss;turmBoss=async function(n){const war=S.flags.tw10;await alt(n);if(n===10&&S.flags.tw10&&!war&&!waSt('aelis'))await waAelis()}}
async function waOdrun(){
  await sz('waOdrun1');if(!await waKampf('odrun',{intro:'Odrun hebt den Berg!'}))return;
  await sz('waOdrun2');const ja=await waFrage('Den Panzer heil lassen','Ein Stück herausbrechen')===0;
  await sz(ja?'waOdrunJa':'waOdrunNein');if(!ja)await gainGear('bergschild','Erhalten');await waNimmt('odrun',ja);
}
async function waYsmera(){
  await sz('waYsmera1');if(!await waKampf('ysmera',{music:'final',intro:'Die Asche brennt wieder!'}))return;
  await sz('waYsmera2');const ja=await waFrage('Brennen lassen','Die Glut nehmen')===0;
  if(ja)await fadeTo(1,500);if(ja)await fadeTo(0,900);
  await sz(ja?'waYsmeraJa':'waYsmeraNein');if(!ja)await gainGear('phoenixglut','Erhalten');await waNimmt('ysmera',ja);
}
Object.assign(I18N_D,{'Der Nachtfalter breitet die Flügel aus!':'The Night Moth spreads its wings!','Der Sonnenlöwe erhebt sich!':'The Sun Lion rises!','Der Lindenbär richtet sich auf!':'The Linden Bear rears up!','Das Meer erhebt sich gegen Kael!':'The sea rises against Kael!','Odrun hebt den Berg!':'Odrun lifts the mountain!','Die Asche brennt wieder!':'The ashes burn again!'});

/* ---------- Figuren auf der Karte ---------- */
// Die Wächter sind auf der Karte halb so groß wie im Kampf und trotzdem größer als alles andere
const waKarte=(look,q=.5,o={})=>(sx,sy)=>{const t=o.ruht?0:Math.floor(now/600)%2;g.save();g.fillStyle='rgba(8,6,20,.32)';g.beginPath();g.ellipse(sx+8,sy+14,44*q,6*q,0,0,7);g.fill();g.translate(sx+8,sy+15);g.scale(q,q);fig({...LK[look],pose:o.ruht?'hurt':'idle',eye:o.ruht?'blink':'open',fr:0,sw:t},-12,-32,1,{hd:1,flip:o.flip?1:0});g.restore()};
// Wo welcher Wächter wartet; ziel ist das Nebenziel dazu
const WA_ORT={
 vesper:{map:'kessel',x:12,y:7,wenn:f=>f.kessel&&S.chap>=2&&(has('brann')||!S.seal),talk:waVesper,bild:waKarte('vesper',.5),ziel:'Am Brunnen von Kessel bewegt sich etwas Großes, Dunkles.'},
 linnar:{map:'wald',x:5,y:8,wenn:f=>S.chap>=3&&(kgSt('kghirsch')>=2||!S.seal),talk:waLinnar,ziel:'Im Westen des Nebelwalds steht der Weiße Hirsch und wartet.'},
 marun:{map:'bucht',x:22,y:9,wenn:f=>f.hauke&&S.chap>=3,talk:waMarun,bild:waKarte('marun',.5,{flip:1}),ziel:'Am Strand der Möwenbucht steigt das Wasser.'},
 odrun:{map:'klamm',x:22,y:16,wenn:f=>f.stein&&!S.seal,talk:waOdrun,bild:waKarte('odrun',.5,{flip:1}),ziel:'In der Dornenklamm rollt das Geröll des Steinwächters bergauf.'},
 ysmera:{map:'wald',x:12,y:2,wenn:f=>S.ng>0&&S.chap>=3,talk:waYsmera,prop:'waasche',ziel:'Im Hain der ersten Wurzel liegt warme Asche zwischen den Steinen.'},
 ilvar:{map:'dom',x:5,y:8,wenn:f=>!S.seal,talk:waLoeweDom,bild:waKarte('ilvarkette',.5),ziel:'Der Sonnenlöwe liegt vor dem Altar in der Kathedrale.'}};
const waWartet=id=>{const o=WA_ORT[id],s=waSt(id);return waNormal()&&!S.flags.endA&&(!s||id==='ilvar'&&(s===3||s===4))&&!!o.wenn(S.flags)};
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();if(!waNormal())return a;
  const f=S.flags,frei=(x,y)=>!(S.x===x&&S.y===y)&&!a.some(e=>e.x===x&&e.y===y),p=(id,x,y,o)=>{if(frei(x,y))a.push({id,x,y,...o})};
  for(const id in WA_ORT){const o=WA_ORT[id];if(o.map!==S.map||!waWartet(id))continue;
    p('wa_'+id,o.x,o.y,{talk:o.talk,...(id==='linnar'?waHirsch()?{bild:waKarte('linnar',.5)}:{look:'kghirsch'}:o.prop?{prop:o.prop}:{bild:o.bild})})}
  if(S.map==='wald')for(const id in WA_STEIN){const o=WA_STEIN[id];p('wastein_'+id,o.x,o.y,{prop:'wastein',wa:id,an:waSt(id)===1&&waNameDa(id)?1:0,talk:()=>waSteinTalk(id)})}
  if(S.map==='klamm'){const s=waSt('vharn');
    if(s===2||s===5)p('wa_vharn',31,4,{spot:1,talk:()=>Nar('Der Fels ist kalt. Hier hat sehr lange etwas Warmes gelegen.')});
    else p('drache',31,4,{bild:waKarte('vharn',.55,{ruht:1,flip:1}),talk:s===1?()=>Nar('Vharn schläft. Der Stein unter ihm ist warm wie ein Ofen.'):waVharn})}
  if(S.map==='turm'&&tfl()===10&&f.tw10&&!waSt('aelis'))p('wa_aelis',9,4,{bild:waKarte('aelis',.5),talk:()=>waAelis(1)});
  return a}}
{const alt=fqSide;fqSide=function(){
  const s=alt(),f=S.flags;if(!waNormal()||f.endA)return s;
  for(const id in WA_ORT)if(waWartet(id)&&!(id==='ilvar'&&(waSt(id)||!(f.livGrab&&f.turmTop)))){const o=WA_ORT[id];s.push(nz('wa_'+id,id==='linnar'&&waHirsch()?'Im Westen des Nebelwalds geht etwas sehr Schweres umher.':o.ziel,{map:o.map,id:'wa_'+id}))}
  if(S.seal&&S.chap>=2&&f.bischof&&!waSt('ilvar')&&!f.lichtWeg&&!f.route)s.push(nz('wa_ilvar','Der Erzbischof in Aurenhall spricht von einer heiligen Prüfung.',{map:'stadt',id:'bischof'}));
  if(f.tw10&&!waSt('aelis'))s.push(nz('wa_aelis','Auf der Spitze des Sternenturms sitzt noch jemand.',{map:'pass',id:'turmtor'}));
  if(!f.wmLied&&S.chap>=3&&(!fqAktiv()||WA_IDS.some(id=>id!=='rhovan'&&waSt(id)===1)))s.push(nz('wa_lied','Im Norden des Nebelwalds stehen sieben alte Steine. An der Wurzel dazwischen steht ein Lied.',{map:'wald',id:'wastein_linnar'}));
  return s}}
// Hat das Siegel genug Risse, wird aus dem Rauschen ein Name
{const alt=onStep;onStep=async function(){
  const r=await alt();
  if(r||mode!=='walk'||!waNormal()||!waKlar())return r;
  const l=WA_IDS.filter(id=>waSt(id)===1&&!waNameDa(id));if(!l.length)return r;
  for(const id of l)S.flags['wn_'+id]=1;sfx('lvl');GL=now+700;
  await Nar('Kael versteht jetzt, was der Wächter gesagt hat. Es war ein Name.');
  await Nar(l.map(id=>WA[id].n[0]+'.').join(' '));save();return true}}

/* ---------- Tagebuch ---------- */
TB.push({k:'waechter',w:f=>WA_IDS.some(id=>id!=='rhovan'&&f['wa_'+id]),n:'Die Wächter',t:[
  'Ich habe ein Ungeheuer besiegt, das in keinem Buch des Ordens steht. Es hat mich danach angesehen, als würde es auf etwas warten.',
  'Dieses Wesen hat etwas gesagt. Ich habe nur ein Rauschen gehört. Seit wann rauschen Ungeheuer?',
  'Im Hain stehen sieben Steine. Der Orden hat die Namen herausgeschlagen. Man meißelt keinen Namen weg, den nie jemand gerufen hat.',
  'Sie haben auf dieses Land aufgepasst, lange vor uns. Wir haben ihnen die Namen genommen und uns gewundert, dass sie wild geworden sind.']});
Object.assign(I18N_D,{'Die Wächter':'The Guardians',
 'Ich habe ein Ungeheuer besiegt, das in keinem Buch des Ordens steht. Es hat mich danach angesehen, als würde es auf etwas warten.':'I defeated a monster that isn’t in any book of the Order. Afterward it looked at me as if it were waiting for something.',
 'Dieses Wesen hat etwas gesagt. Ich habe nur ein Rauschen gehört. Seit wann rauschen Ungeheuer?':'That creature said something. All I heard was a rushing sound. Since when do monsters rush?',
 'Im Hain stehen sieben Steine. Der Orden hat die Namen herausgeschlagen. Man meißelt keinen Namen weg, den nie jemand gerufen hat.':'Seven stones stand in the grove. The Order struck out the names. No one chisels away a name that was never called.',
 'Sie haben auf dieses Land aufgepasst, lange vor uns. Wir haben ihnen die Namen genommen und uns gewundert, dass sie wild geworden sind.':'They watched over this land long before us. We took their names and wondered why they had grown wild.'});

/* ---------- Finale und Enden ---------- */
// Aufruf in mondlose() (mutter.js): lied = Kael hat gesungen
async function waFinale(lied){
  if(waSt('vesper')!==1)return;
  if(lied)await Nar('Durch das zerbrochene Fenster kommt Vesper herein und breitet die Flügel aus. Einer nach dem anderen gehen die Toten hinein. Diesmal kennt jemand ihre Namen.');
  else{S.flags.wa_vesper=5;await Nar('Am Fenster sitzt Vesper. Er hat alles gesehen. Er faltet die Flügel und kommt nie wieder.')}
}
{const alt=endeTag;endeTag=async function(art){
  await alt(art);const da=WA_IDS.filter(id=>id!=='ysmera'&&id!=='rhovan'&&waSt(id)===1);
  if(art==='wandel'&&S.flags.wmLied)await Nar('Im Hain meißelte Kael die sieben Namen wieder in die Steine. Der Alte Kreis singt den Morgengesang jetzt jeden Tag.');
  else if(art==='licht'&&waSt('ilvar')===4)await Nar('Der Sonnenlöwe liegt zu Kaels Füßen. Manchmal klirrt etwas. Kael fragt nicht mehr, was es ist.');
  else if((art==='wahrheit'||art==='urteil')&&da.length>1)await Nar('Manchmal singt Kael morgens am offenen Fenster. Dann bebt irgendwo ein Berg, oder das Meer wird still.');
  if(waSt('ysmera')===1)await Nar('Im Hain liegt wieder warme Asche. Irgendwo fängt gerade eine Geschichte an.');
}}
Object.assign(I18N_D,{
 'Durch das zerbrochene Fenster kommt Vesper herein und breitet die Flügel aus. Einer nach dem anderen gehen die Toten hinein. Diesmal kennt jemand ihre Namen.':'Vesper comes in through the broken window and spreads his wings. One after another, the dead step inside. This time, someone knows their names.',
 'Am Fenster sitzt Vesper. Er hat alles gesehen. Er faltet die Flügel und kommt nie wieder.':'Vesper is sitting at the window. He saw everything. He folds his wings and never returns.',
 'Im Hain meißelte Kael die sieben Namen wieder in die Steine. Der Alte Kreis singt den Morgengesang jetzt jeden Tag.':'In the grove, Kael carved the seven names back into the stones. The Old Circle now sings the Morning Song every day.',
 'Der Sonnenlöwe liegt zu Kaels Füßen. Manchmal klirrt etwas. Kael fragt nicht mehr, was es ist.':'The Sun Lion lies at Kael’s feet. Sometimes something clinks. Kael no longer asks what it is.',
 'Manchmal singt Kael morgens am offenen Fenster. Dann bebt irgendwo ein Berg, oder das Meer wird still.':'Some mornings, Kael sings at the open window. Then somewhere a mountain trembles, or the sea falls silent.',
 'Im Hain liegt wieder warme Asche. Irgendwo fängt gerade eine Geschichte an.':'Warm ash lies in the grove once more. Somewhere, a story is just beginning.'});
