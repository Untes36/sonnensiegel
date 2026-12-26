// Sunseal · Gebietsgegner: Werte, Fähigkeiten, Texte und Fundorte. Die Bilder stehen in gebietsbilder.js
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gebietsbilder.js, vor monsterbuch.js und elemente.js).
/* Jedes Gebiet hat ein Wesen, das es nur dort gibt. Alle sind echt: Das Siegel zeigt sie, wie sie sind.
   Schwächen: EL_GEGNER (elemente.js), Ende im Kampf: ZF_ART (zerfall.js), Rückseite im Buch: MB_ECHT (monsterbuch.js).
   Die Möwenbucht hat die Sirenen (sirenen.js). */
Object.assign(EN,{
  scheuche:{real:1,n:'Feldscheuche',tn:'Feldscheuche',look:'scheuche',hp:44,atk:12,def:4,mag:9,spd:5,xp:12,g:6,lines:['*Stroh raschelt, obwohl kein Wind geht*','*Die Sichel kratzt über Stein*','*Die Krähe auf ihrem Arm lacht*']},
  rostwache:{real:1,n:'Rostwächter',tn:'Rostwächter',look:'rostwache',hp:58,atk:13,def:9,mag:6,spd:4,xp:16,g:14,lines:['*Leeres Eisen scheppert*','„Losung...?“','„Wann... kommt... die Ablösung?“']},
  glutgeist:{real:1,n:'Glutgeist',tn:'Glutgeist',look:'glutgeist',hp:60,atk:13,def:5,mag:14,spd:9,xp:21,g:8,lines:['*Es knistert wie ein Dachstuhl*','*Funken steigen auf*','*Der Boden unter ihm wird schwarz*']},
  eisgeist:{real:1,n:'Eisgeist',tn:'Eisgeist',look:'eisgeist',hp:84,atk:12,def:7,mag:17,spd:10,xp:29,g:16,lines:['„So warm. Wie lange noch?“','*Ihr Atem lässt die Luft gefrieren*','*Eis singt, wenn sie sich bewegt*']},
  moorhexe:{real:1,n:'Moorhexe',tn:'Moorhexe',look:'moorhexe',hp:80,atk:11,def:6,mag:17,spd:7,xp:31,g:20,lines:['„Na, wer trampelt mir da durch die Suppe?“','„Halt still. Ich brauche nur ein paar Haare.“','*Die Kröte auf ihrer Schulter rülpst*']},
  nebeleule:{real:1,n:'Nebeleule',tn:'Nebeleule',look:'nebeleule',hp:78,atk:17,def:5,mag:11,spd:16,xp:25,g:8,lines:['*Lautloser Flügelschlag*','*Zwei Monde öffnen sich im Nebel*','*Schuhuu*']},
  alraune:{real:1,n:'Alraune',tn:'Alraune',look:'alraune',hp:76,atk:14,def:8,mag:16,spd:6,xp:25,g:10,lines:['*Ein Schrei, der in den Zähnen wehtut*','*Erde rieselt von ihren Wurzeln*','*Sie stampft wütend auf*']},
  fangbluete:{real:1,n:'Fangblüte',tn:'Fangblüte',look:'fangbluete',hp:120,atk:19,def:8,mag:14,spd:6,xp:33,g:10,lines:['*Sie duftet nach frischem Honig*','*Schnapp*','*Ranken tasten über den Boden*']},
  buchbeisser:{real:1,n:'Buchbeißer',tn:'Buchbeißer',look:'buchbeisser',hp:74,atk:18,def:7,mag:16,spd:12,xp:30,g:18,lines:['*Seiten rascheln wütend*','*Es kaut auf einem Lesezeichen*','*Eine Kette schleift über den Boden*']},
  eisenjungfrau:{real:1,n:'Eiserne Jungfrau',tn:'Eiserne Jungfrau',look:'eisenjungfrau',hp:98,atk:16,def:13,mag:9,spd:3,xp:26,g:12,lines:['*Eine Tür quietscht in den Angeln*','*Eiserne Haken schleifen über Stein*','*Die Maske lächelt*']},
  kristallskorpion:{real:1,n:'Kristallskorpion',tn:'Kristallskorpion',look:'kristallskorpion',hp:104,atk:18,def:13,mag:12,spd:8,xp:34,g:30,lines:['*Kristalle klirren*','*Scheren schaben an der Stollenwand*','*Sein Stachel fängt das Licht*']},
  grabwicht:{real:1,n:'Grabwicht',tn:'Grabwicht',look:'grabwicht',hp:112,atk:18,def:10,mag:15,spd:8,xp:40,g:26,lines:['„Leg zurück, was du genommen hast.“','*Bronze klirrt unter der Erde*','*Kaltes Licht in leeren Augen*']},
  grottenolm:{real:1,n:'Grottenolm',tn:'Grottenolm',look:'grottenolm',hp:118,atk:17,def:7,mag:14,spd:7,xp:32,g:6,lines:['*Platsch*','*Er wiegt den blinden Kopf hin und her*','*Ein Ton, den man eher spürt als hört*']},
  marmorengel:{real:1,n:'Marmorengel',tn:'Marmorengel',look:'marmorengel',hp:190,atk:24,def:16,mag:24,spd:6,xp:88,g:40,lines:['*Stein mahlt auf Stein*','*Ihre Lippen bewegen sich nicht, und doch singt etwas*','*Eine goldene Träne fällt*']}
});
Object.assign(LORE,{
  scheuche:['Eine Strohpuppe, in die ein Schatten gefahren ist. Der Orden verbrennt sie, wo er sie findet.','Eine Vogelscheuche. Der Bauer, der sie aufgestellt hat, ist fort. Sie bewacht sein Feld trotzdem.'],
  rostwache:['Die Rüstung eines gefallenen Grenzwächters, von dunklen Mächten bewegt.','Eine leere Rüstung. Der Mann darin sollte bis zur Ablösung stehen bleiben. Es kam nie eine, und die Rüstung wartet noch.'],
  glutgeist:['Dämonisches Feuer. Es zeigt, wie verdorben Kessel war.','Das Feuer von Kessel. Der Orden hat es gelegt und ist weggeritten. Es brennt seit dreißig Jahren und sucht nach Häusern, die es noch nicht kennt.'],
  eisgeist:['Der Hauch des Dämonenwinters. Sie lockt müde Wanderer in den Schnee.','Ein Eisgeist, so alt wie der Gletscher. Sie friert nie. Sie versteht nicht, warum die Leute am Pass aufhören, sich zu bewegen.'],
  moorhexe:['Eine Hexe. Sie kocht Kinder und verdirbt Brunnen.','Eine echte Moorhexe, älter als jeder Weg durchs Moor. Kinder hat sie nie gekocht. Ritter manchmal.'],
  nebeleule:['Das Auge der Nebelhexe. Was sie sieht, weiß auch ihre Herrin.','Eine Eule, groß wie ein Pferd. Sie gehört niemandem. Sie jagt nach Gehör, und Rüstungen hört sie meilenweit.'],
  alraune:['Hexenkraut. Ihr Schrei bringt fromme Leute um den Verstand.','Eine Alraune. Sie schreit, weil man sie aus der Erde gezogen hat. Jeder würde schreien.'],
  fangbluete:['Eine Blume, die Fleisch frisst. Der Duft nach Honig ist eine Falle.','Eine Blume, die Fleisch frisst. Der Duft nach Honig ist eine Falle. Manchmal ist es wirklich so einfach.'],
  buchbeisser:['Ein verfluchtes Buch, von Ketzern geschrieben. Darum liegt es an der Kette.','Ein Buch, das die Wahrheit enthielt und deshalb angekettet wurde. Seitdem beißt es jeden, der eine Seite herausreißen will.'],
  eisenjungfrau:['Ein Gerät aus finsterer Vorzeit. Der Orden würde so etwas niemals benutzen.','Ein Gerät des Ordens. Die Scharniere sind frisch geölt.'],
  kristallskorpion:['Ein Skorpion, dem Kristalle aus dem Panzer wachsen. Sein Stich ist giftig.','Ein Skorpion, der Erz frisst, bis es ihm aus dem Rücken wächst. Die Bergleute haben ihm Reste hingelegt. Uns kennt er nicht.'],
  grabwicht:['Ein heidnischer Krieger, dem das Licht die Ruhe verweigert.','Ein Krieger des Hügelkönigs. Er bewacht, was man ihm mitgegeben hat: eine Schale, einen Kamm und ein kleines Holzpferd.'],
  grottenolm:['Eine bleiche Bestie aus der Tiefe. Das Licht hat sie verstoßen.','Ein Olm, blind und uralt. Er hat noch nie Licht gesehen und vermisst es nicht.'],
  marmorengel:['Ein Wunder der Kathedrale: Marmor, vom Licht selbst beseelt.','Eine Statue mit einem alten Siegel in der Brust. Sie weint. Das hat keiner der Steinmetze so gemeißelt.']
});
Object.assign(FAEH,{
  scheuche:[{n:['Sichelschnitt','Sickle Cut'],a:'hieb',m:1.25,fx:'hieb',c:['#e8ecf4','#ffe08a']},
    {n:['Starrer Blick','Fixed Stare'],a:'stat',b:['schwach',2],c:['#ffb050']},
    {gross:1,n:['Ernte','Harvest'],a:'alle',m:1.1,fx:'hieb',c:['#ffe08a','#e8ecf4'],v:['holt mit der Sichel weit aus.','swings the sickle far back.']}],
  rostwache:[{gross:1,n:['Rostige Hellebarde','Rusty Halberd'],a:'hieb',m:2,fx:'wucht',c:['#c0c4d0','#c87a4a'],v:['hebt die Hellebarde. Der Rost rieselt.','raises the halberd. Rust trickles down.']},
    {n:['Auf Posten','Standing Guard'],a:'selbst',b:['def',2],c:['#8ae0ff']},
    {n:['Halt! Wer da?','Halt! Who Goes There?'],a:'wurf',mag:1,m:1.1,b:['schwach',1],c:['#8ae0ff','#ffffff'],el:'dunkel'}],
  glutgeist:[{n:['Glühende Hand','Burning Hand'],a:'hieb',mag:1,m:1.1,el:'feuer',b:['mark',2],fx:'wucht',c:['#ff8a28','#ffd050']},
    {n:['Funkenflug','Flying Sparks'],a:'wurf',mag:1,m:.6,mal:2,el:'feuer',c:['#ffd050','#ff8a28']},
    {gross:1,n:['Das Feuer von Kessel','The Fire of Kessel'],a:'alle',mag:1,m:1.2,el:'feuer',fx:'feuer',c:['#ff8a28','#ffe080'],v:['wird heller. Die Asche am Boden beginnt zu glühen.','grows brighter. The ash on the ground begins to glow.']}],
  eisgeist:[{n:['Eiskuss','Kiss of Ice'],a:'hieb',mag:1,m:1,el:'eis',sauge:.5,fx:'eis',c:['#cff0ff','#8ad8ff']},
    {n:['Eissplitter','Ice Shards'],a:'wurf',mag:1,m:.55,mal:3,g:.8,el:'eis',c:['#8ad8ff','#ffffff']},
    {n:['Weißer Schlaf','White Sleep'],a:'stat',st:['schlaf',.65,2],fx:'nebel',c:['#e8f6ff']},
    {gross:1,n:['Gletscheratem','Glacier Breath'],a:'alle',mag:1,m:1.2,el:'eis',st:['blind',.25,2],fx:'eis',c:['#ffffff','#8ad8ff'],v:['atmet ein. Ringsum gefriert der Schnee zu Glas.','breathes in. All around, the snow freezes to glass.']}],
  moorhexe:[{n:['Krötenfluch','Toad Curse'],a:'stat',b:['schwach',3],c:['#a8f060']},
    {n:['Brodelndes Gift','Bubbling Poison'],a:'wurf',mag:1,m:.85,el:'natur',st:['gift',1,1],c:['#7ad04a','#b0ff7a']},
    {n:['Krötenruf','Toad Call'],a:'ruf',wer:['kroete'],max:1,g:.5,c:['#7ad04a']},
    {gross:1,n:['Hexensud','Witch’s Stew'],a:'alle',mag:1,m:1.2,el:'natur',st:['gift',.4,1],fx:'nebel',c:['#a8f060','#5a8a3a'],v:['rührt mit dem Stab im Tümpel. Es riecht furchtbar.','stirs the pool with her staff. The smell is awful.']}],
  nebeleule:[{n:['Lautloser Griff','Silent Grip'],a:'hieb',m:1.25,sprung:1,fx:'klaue',c:['#d8e0f4']},
    {n:['Nebelschwingen','Mist Wings'],a:'stat',alle:1,st:['blind',.4,2],fx:'nebel',c:['#b8c4e0']},
    {n:['Mondaugen','Moon Eyes'],a:'stat',st:['schlaf',.7,2],fx:'noten',c:['#ffd848']},
    {gross:1,n:['Sturz aus dem Nebel','Plunge from the Mist'],a:'hieb',m:2.1,sprung:2,fx:'klaue',c:['#ffffff','#b8c4e0'],v:['steigt auf. Der Nebel schließt sich unter ihr.','rises. The mist closes beneath her.']}],
  alraune:[{gross:1,n:['Alraunenschrei','Mandrake Scream'],a:'alle',mag:1,m:1.1,el:'natur',st:['schlaf',.25,1],fx:'welle',c:['#fff0b0','#c8ff70'],v:['holt tief Luft. Halt dir die Ohren zu!','takes a deep breath. Cover your ears!']},
    {n:['Wurzelhieb','Root Slap'],a:'hieb',m:1.25,fx:'dorn',c:['#c49464','#8ad07a']},
    {n:['Wurzeln wässern','Watering the Roots'],a:'heil',eigen:1,h:.22,max:2,c:['#8ad07a']}],
  fangbluete:[{n:['Zuschnappen','Snap'],a:'hieb',m:1.2,sauge:.5,fx:'klaue',c:['#ff8aa8','#ffffff']},
    {n:['Honigduft','Scent of Honey'],a:'stat',alle:1,st:['schlaf',.35,2],fx:'nebel',c:['#ffd8a0']},
    {n:['Dornenranken','Thorn Vines'],a:'wurf',m:.9,b:['schwach',2],fx:'dorn',el:'natur',c:['#4e8a3e','#d8f088']},
    {gross:1,n:['Ganz verschlingen','Swallow Whole'],a:'hieb',m:2.1,sauge:.3,fx:'klaue',c:['#ff8aa8','#ffffff'],v:['sperrt den Rachen auf. Ranken zerren an euch.','opens its maw. Vines tug at you.']}],
  buchbeisser:[{n:['Eselsohr','Dog-Ear'],a:'hieb',m:1.2,b:['mark',2],fx:'klaue',c:['#ecdcb4','#ffffff']},
    {n:['Papierschnitt','Paper Cut'],a:'wurf',m:.45,mal:3,c:['#ffffff','#ecdcb4']},
    {n:['Seiten fressen','Eat the Pages'],a:'wurf',mag:1,m:.6,mp:8,c:['#c8b8ff','#9fd0ff']},
    {gross:1,n:['Das letzte Kapitel','The Final Chapter'],a:'alle',mag:1,m:1.2,el:'dunkel',fx:'runen',c:['#c8b8ff','#ffffff'],v:['blättert rasend schnell bis zur letzten Seite.','flips at a furious pace to the last page.']}],
  eisenjungfrau:[{n:['Kettenhaken','Chain Hook'],a:'wurf',m:1.1,b:['schwach',2],c:['#c0c4d0','#ffffff']},
    {n:['Türen schließen','Close the Doors'],a:'selbst',b:['def',3],c:['#c0c4d0']},
    {gross:1,n:['Eiserne Umarmung','Iron Embrace'],a:'hieb',m:2.1,fx:'wucht',c:['#e82c3c','#c0c4d0'],v:['öffnet weit die Türen. Die Ketten spannen sich.','opens her doors wide. The chains pull tight.']}],
  kristallskorpion:[{n:['Kristallstachel','Crystal Sting'],a:'hieb',m:1,st:['gift',.7,1],fx:'klaue',c:['#58d8e8','#c878f0']},
    {n:['Splitterregen','Shower of Shards'],a:'wurf',mag:1,m:.6,mal:2,el:'natur',c:['#58d8e8','#ffffff']},
    {n:['Kristallpanzer','Crystal Armour'],a:'selbst',b:['def',3],c:['#c878f0']},
    {gross:1,n:['Berstendes Licht','Bursting Light'],a:'alle',mag:1,m:1.3,st:['blind',.3,2],el:'licht',fx:'eis',c:['#58d8e8','#ffffff'],v:['sammelt das Licht in seinem Stachel.','gathers the light in its stinger.']}],
  grabwicht:[{n:['Klinge des Hügels','Blade of the Barrow'],a:'hieb',m:1.3,fx:'hieb',el:'dunkel',c:['#7affd8','#ffffff']},
    {n:['Grabeskälte','Chill of the Grave'],a:'wurf',mag:1,m:.8,b:['schwach',2],el:'eis',c:['#7affd8','#8ab0ff']},
    {n:['Schildwall','Shield Wall'],a:'selbst',freunde:1,b:['def',2],c:['#e8d08a']},
    {gross:1,n:['Hände aus der Tiefe','Hands from Below'],a:'alle',mag:1,m:1.2,el:'dunkel',fx:'haende',c:['#7affd8','#2c6a70'],v:['stößt das Schwert in die Erde.','drives his sword into the earth.']}],
  grottenolm:[{n:['Echoruf','Echo Call'],a:'stat',alle:1,b:['schwach',2],fx:'welle',c:['#c8f0ff']},
    {n:['Schleimbiss','Slimy Bite'],a:'hieb',m:1.2,fx:'klaue',c:['#ffc0b0','#ffffff']},
    {n:['Haut erneuern','Shed Skin'],a:'heil',eigen:1,h:.2,max:2,c:['#ffd8d0']},
    {gross:1,n:['Schwall aus der Tiefe','Surge from the Deep'],a:'alle',mag:1,m:1.25,el:'eis',fx:'flut',c:['#4a9ad8','#c8f0ff'],v:['bläht die Kiemen. Irgendwo steigt Wasser.','puffs up its gills. Somewhere, water is rising.']}],
  marmorengel:[{n:['Marmorklinge','Marble Blade'],a:'hieb',m:1.25,fx:'hieb',c:['#ffffff','#ffe07a']},
    {n:['Goldene Träne','Golden Tear'],a:'heil',h:.15,max:2,c:['#ffe07a']},
    {n:['Steinerner Gesang','Song of Stone'],a:'stat',weg:1,b:['schwach',2],fx:'noten',c:['#fff0a0']},
    {gross:1,n:['Gericht des Marmors','Judgment of Marble'],a:'alle',mag:1,m:1.3,el:'licht',fx:'saeule',c:['#fff0a0','#ffffff'],v:['schlägt zum ersten Mal die Augen auf.','opens her eyes for the first time.']}]
});

/* ---------- Wo sie leben ---------- */
const GG_ORT={
  feld:[['scheuche'],['scheuche'],['scheuche','schleim']],
  wacht:[['rostwache'],['rostwache','kraehe']],
  kessel:[['glutgeist'],['glutgeist','aschhund'],['glutgeist','glutgeist']],
  pass:[['eisgeist'],['eisgeist'],['eisgeist','harpyie'],['eisgeist','eisgeist']],
  moor:[['moorhexe'],['moorhexe'],['moorhexe','kroete'],['moorhexe','moorhexe']],
  wald:[['nebeleule'],['nebeleule','spinne'],['nebeleule','schrat'],['nebeleule','nebeleule']],
  garten:[['alraune'],['alraune','alraune'],['alraune','wurzler']],
  klamm:[['fangbluete'],['fangbluete','spinne'],['fangbluete','fangbluete']],
  archiv:[['buchbeisser'],['buchbeisser','buchbeisser'],['buchbeisser','tinte']],
  kerker:[['eisenjungfrau'],['eisenjungfrau','flatter'],['eisenjungfrau','skelett']],
  mine:[['kristallskorpion'],['kristallskorpion','flatter'],['kristallskorpion','kristallskorpion']],
  grab:[['grabwicht'],['grabwicht','skelett'],['grabwicht','grabwicht']],
  hoehle:[['grottenolm'],['grottenolm','flatter'],['grottenolm','grottenolm']],
  dom:[['marmorengel'],['marmorengel','waechter']]
};
for(const k in GG_ORT)MAPS[k].enc.push(...GG_ORT[k]);
const GG_AUF={
  scheuche:['Mitten auf dem Weg steht eine Vogelscheuche. Eben stand sie noch nicht da!','A scarecrow stands in the middle of the road. It wasn’t there a moment ago!'],
  rostwache:['Eine Rüstung steht vom Boden auf. Es ist niemand darin!','A suit of armor gets up off the floor. There is no one inside!'],
  glutgeist:['Die Asche glüht auf. Etwas steigt aus dem Boden!','The ash begins to glow. Something rises from the ground!'],
  eisgeist:['Der Wind steht plötzlich still. Ein Eisgeist!','The wind suddenly drops. An ice spirit!'],
  moorhexe:['Jemand kichert im Schilf. Eine Moorhexe!','Someone cackles in the reeds. A bog witch!'],
  nebeleule:['Über euch gleitet lautlos ein Schatten durch den Nebel!','A shape glides silently through the mist above you!'],
  alraune:['Ein Beet bricht auf. Etwas schreit!','A garden bed bursts open. Something screams!'],
  fangbluete:['Hier riecht es nach Honig. Die Blume dreht sich um!','It smells of honey here. The flower turns around!'],
  buchbeisser:['Im Regal reißt eine Kette. Ein Buch hat Zähne!','A chain snaps on the shelf. One of the books has teeth!'],
  eisenjungfrau:['Quietschend öffnet sich eine eiserne Tür. Dahinter ist kein Raum!','An iron door creaks open. There is no room behind it!'],
  kristallskorpion:['Die Kristalle an der Wand bewegen sich!','The crystals on the wall are moving!'],
  grabwicht:['Kaltes Licht dringt aus dem Hügel. Jemand steht auf!','Cold light seeps from the mound. Someone is getting up!'],
  grottenolm:['Im schwarzen Wasser hebt sich ein bleicher Kopf!','A pale head rises from the black water!'],
  marmorengel:['Einer der Sockel ist leer. Der Engel steht hinter euch!','One of the pedestals is empty. The angel is standing behind you!']
};
{const alt=battle;battle=function(ids,o){const w=ids.find(id=>GG_AUF[id]);if(w&&!(o&&o.intro))o={...o,intro:GG_AUF[w][0]};return alt(ids,o)}}
// Breite Wesen rücken zu zweit weiter auseinander
const GG_BREIT=new Set(['glutgeist','alraune','nebeleule','buchbeisser','eisenjungfrau','kristallskorpion','grottenolm','eisgeist','grabwicht','marmorengel','moorhexe','fangbluete','scheuche']);
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(n===2&&GG_BREIT.has(id))e.x+=i?16:-8;return e}}

/* ---------- Englisch ---------- */
for(const id in GG_AUF){I18N_D[GG_AUF[id][0]]=GG_AUF[id][1];for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}}
wrEN({
 'Feldscheuche':'Scarecrow','Rostwächter':'Rust Warden','Glutgeist':'Cinder Wraith','Eisgeist':'Ice Spirit','Moorhexe':'Bog Witch','Nebeleule':'Mist Owl','Alraune':'Mandrake','Fangblüte':'Snapbloom','Buchbeißer':'Book Biter','Eiserne Jungfrau':'Iron Maiden','Kristallskorpion':'Crystal Scorpion','Grabwicht':'Barrow Wight','Grottenolm':'Cave Olm','Marmorengel':'Marble Angel',
 '*Stroh raschelt, obwohl kein Wind geht*':'*Straw rustles, though there is no wind*','*Die Sichel kratzt über Stein*':'*The sickle scrapes across stone*','*Die Krähe auf ihrem Arm lacht*':'*The crow on its arm laughs*',
 '*Leeres Eisen scheppert*':'*Empty iron rattles*','„Losung...?“':'“Password...?”','„Wann... kommt... die Ablösung?“':'“When... does... my relief come?”',
 '*Es knistert wie ein Dachstuhl*':'*It crackles like burning rafters*','*Funken steigen auf*':'*Sparks rise*','*Der Boden unter ihm wird schwarz*':'*The ground beneath it turns black*',
 '„So warm. Wie lange noch?“':'“So warm. For how much longer?”','*Ihr Atem lässt die Luft gefrieren*':'*Her breath freezes the air*','*Eis singt, wenn sie sich bewegt*':'*Ice sings when she moves*',
 '„Na, wer trampelt mir da durch die Suppe?“':'“Now, who’s that trampling through my soup?”','„Halt still. Ich brauche nur ein paar Haare.“':'“Hold still. I only need a few hairs.”','*Die Kröte auf ihrer Schulter rülpst*':'*The toad on her shoulder burps*',
 '*Lautloser Flügelschlag*':'*Silent wingbeats*','*Zwei Monde öffnen sich im Nebel*':'*Two moons open in the mist*','*Schuhuu*':'*Hoo-hoo*',
 '*Ein Schrei, der in den Zähnen wehtut*':'*A scream that makes your teeth ache*','*Erde rieselt von ihren Wurzeln*':'*Soil trickles from its roots*','*Sie stampft wütend auf*':'*It stamps its feet in fury*',
 '*Sie duftet nach frischem Honig*':'*It smells of fresh honey*','*Schnapp*':'*Snap*','*Ranken tasten über den Boden*':'*Vines feel their way across the ground*',
 '*Seiten rascheln wütend*':'*Pages rustle angrily*','*Es kaut auf einem Lesezeichen*':'*It chews on a bookmark*','*Eine Kette schleift über den Boden*':'*A chain drags across the floor*',
 '*Eine Tür quietscht in den Angeln*':'*A door creaks on its hinges*','*Eiserne Haken schleifen über Stein*':'*Iron hooks drag across stone*','*Die Maske lächelt*':'*The mask smiles*',
 '*Kristalle klirren*':'*Crystals clink*','*Scheren schaben an der Stollenwand*':'*Claws scrape along the tunnel wall*','*Sein Stachel fängt das Licht*':'*Its stinger catches the light*',
 '„Leg zurück, was du genommen hast.“':'“Put back what you took.”','*Bronze klirrt unter der Erde*':'*Bronze clinks beneath the earth*','*Kaltes Licht in leeren Augen*':'*Cold light in empty eyes*',
 '*Platsch*':'*Splash*','*Er wiegt den blinden Kopf hin und her*':'*It sways its blind head from side to side*','*Ein Ton, den man eher spürt als hört*':'*A sound you feel more than hear*',
 '*Stein mahlt auf Stein*':'*Stone grinds on stone*','*Ihre Lippen bewegen sich nicht, und doch singt etwas*':'*Her lips do not move, and yet something is singing*','*Eine goldene Träne fällt*':'*A golden tear falls*'
});
{const E={
 scheuche:['A straw dummy possessed by a shadow. The Order burns them wherever it finds them.','A scarecrow. The farmer who put it up is gone. It guards his field all the same.'],
 rostwache:['The armor of a fallen border guard, moved by dark powers.','An empty suit of armor. The man inside was told to stand his post until relieved. No one ever came, and the armor is still waiting.'],
 glutgeist:['Demonic fire. It shows how corrupt Kessel was.','The fire of Kessel. The Order set it and rode away. It has been burning for thirty years, looking for houses it doesn’t know yet.'],
 eisgeist:['The breath of the demon winter. She lures weary travelers into the snow.','An ice spirit, as old as the glacier. She is never cold. She doesn’t understand why the people on the pass stop moving.'],
 moorhexe:['A witch. She boils children and poisons wells.','A real bog witch, older than any path through the moor. She has never boiled a child. A knight, now and then.'],
 nebeleule:['The eye of the Mist Witch. Whatever it sees, its mistress knows.','An owl the size of a horse. It belongs to no one. It hunts by ear, and it can hear armor for miles.'],
 alraune:['Witch’s weed. Its scream drives pious folk out of their minds.','A mandrake. It screams because someone pulled it out of the ground. Anyone would.'],
 fangbluete:['A flower that eats meat. The scent of honey is a trap.','A flower that eats meat. The scent of honey is a trap. Sometimes it really is that simple.'],
 buchbeisser:['A cursed book, written by heretics. That is why it is kept on a chain.','A book that held the truth and was chained up for it. Ever since, it bites anyone who tries to tear out a page.'],
 eisenjungfrau:['A device from a darker age. The Order would never use such a thing.','A device of the Order. The hinges have been freshly oiled.'],
 kristallskorpion:['A scorpion with crystals growing from its shell. Its sting is poisonous.','A scorpion that eats ore until it grows out of its back. The miners used to leave it scraps. It doesn’t know us.'],
 grabwicht:['A heathen warrior whom the Light denies his rest.','A warrior of the Barrow King. He guards what was buried with him: a bowl, a comb and a little wooden horse.'],
 grottenolm:['A pale beast from the depths. The Light has cast it out.','An olm, blind and ancient. It has never seen light and doesn’t miss it.'],
 marmorengel:['A miracle of the cathedral: marble given life by the Light itself.','A statue with an old seal in its chest. She is weeping. None of the masons carved her that way.']};
 for(const id in E)LORE[id].forEach((t,i)=>I18N_D[t]=E[id][i])}
