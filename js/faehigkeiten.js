// Sunseal · Fähigkeiten der Gegner und angekündigte Angriffe
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig.
//
// Jeder Gegner hat in FAEH eigene Fähigkeiten. Starke Angriffe (gross:1) kündigt er einen Zug vorher an:
// Oben stehen dann Name und Ziel des Angriffs, unter dem Gegner erscheint ein Balken. In der nächsten Runde kommt der Angriff.
// Die Gruppe kann abwehren, vorher heilen oder unterbrechen: genug Schaden füllt den Balken, Schlaf und Fesseln brechen sofort ab.
//
// Felder einer Fähigkeit:
//  n/w   Name [deutsch, englisch]; w steht für das, was wirklich geschieht (ohne Siegel, nur bei verkannten Menschen)
//  a     hieb (Nahkampf) · wurf (Geschoss) · alle (trifft die ganze Gruppe) · stat (nur Zustand) · selbst (Stärkung) · heil · ruf (Verstärkung)
//  m     Stärke; mag:1 rechnet mit Magie statt Angriff; mal: Anzahl der Treffer
//  st    [Zustand, Chance, Runden]; b: [Wirkung, Runden] auf Helden (schwach, mark) bzw. bei selbst/freunde auf Gegner (atk, def)
//  alle/freunde  gilt für alle Helden bzw. alle Gegner; sauge: heilt sich um diesen Anteil; mp: zieht MP ab; weg: nimmt Stärkungen; raub: stiehlt Gold
//  h     Heilung als Anteil der LP; max: so oft je Kampf; wer: gerufene Gegner; ph: erst ab dieser Bossphase
//  Die großen Szenen der Bosse für gross:1 stehen in js/bossangriffe.js.
//  g     Gewicht bei der Auswahl (Standard 1); c Farben; fx Bild; v Ankündigung [deutsch, englisch]
const FAEH={
  /* ---------- Weidenau und das Umland ---------- */
  hund:[{n:['Schattenbiss','Shadow Bite'],w:['Zuschnappen','Snap'],a:'hieb',m:1.2,fx:'klaue',c:['#ff6a6a']},
    {n:['Schauriges Geheul','Ghastly Howl'],w:['Warnendes Bellen','Warning Bark'],a:'selbst',freunde:1,b:['atk',2],fx:'welle',c:['#d0a0ff']}],
  laeufer:[{n:['Klauenschlag','Claw Swipe'],w:['Verzweifelter Stoß','Desperate Shove'],a:'hieb',m:1.25,fx:'hieb',c:['#ff8080']},
    {n:['Schattenflucht','Shadow Slip'],w:['Arme vors Gesicht','Shielding His Face'],a:'selbst',b:['def',2],c:['#a090c0']}],
  laeuferin:[{n:['Schattenkrallen','Shadow Claws'],w:['Kratzen und Schlagen','Scratching and Slapping'],a:'hieb',m:.65,mal:2,fx:'klaue',c:['#ff9a9a']},
    {n:['Klagelaut','Wail'],w:['Hilfeschrei','Cry for Help'],a:'selbst',freunde:1,b:['def',2],fx:'welle',c:['#c0b0e0']}],
  grau:[{n:['Dunkler Fluch','Dark Curse'],w:['Zittrige Verwünschung','Trembling Curse'],a:'wurf',mag:1,m:1.2,c:['#a040ff','#3a1a50','#ff3a5c']},
    {n:['Grabesblick','Grave Stare'],w:['Fester Blick','Steady Gaze'],a:'stat',b:['schwach',2],c:['#d0c0ff']}],
  dorn:[{n:['Dornenpeitsche','Thorn Whip'],w:['Bündel Brennnesseln','Bundle of Nettles'],a:'wurf',mag:1,m:1,st:['gift',.35,1],fx:'dorn',c:['#4a7a3a','#8ad07a']},
    {n:['Giftblüte','Poison Bloom'],w:['Heilkräuter','Healing Herbs'],a:'heil',h:.25,max:2,c:['#8ad07a']},
    {gross:1,n:['Dornenkäfig','Cage of Thorns'],w:['Dornenhecke','Bramble Hedge'],a:'alle',mag:1,m:1.3,fx:'dorn',c:['#4a7a3a','#8ad07a']}],
  horn:[{gross:1,n:['Hornstoß','Horn Charge'],w:['Mistgabelstoß','Pitchfork Thrust'],a:'hieb',m:2.1,fx:'hieb',c:['#ff8080']},
    {n:['Mauer aus Hörnern','Wall of Horns'],w:['Vor die anderen stellen','Standing Before the Others'],a:'selbst',freunde:1,b:['def',2],c:['#c0a080']}],
  hirte:[{gross:1,n:['Schattenhieb','Shadow Smash'],w:['Hirtenstab-Hieb','Shepherd’s Crook Blow'],a:'hieb',m:2.2,fx:'wucht',c:['#e0c080'],v:['hebt den Stab über den Kopf.','raises the crook overhead.']},
    {n:['Ruf der Bestien','Call of the Beasts'],w:['Pfiff nach dem Hofhund','Whistle for the Farm Dog'],a:'ruf',wer:['hund'],max:1,c:['#5a4a90']},
    {n:['Schattenherde','Shadow Flock'],w:['Aufgescheuchte Schafe','Panicked Sheep'],a:'alle',m:.65,fx:'staub',c:['#e8e4d8','#a08a6a']}],
  hexe:[{gross:1,n:['Dornenranken','Thorn Vines'],w:['Brennnesselstaub','Nettle Dust'],a:'alle',mag:1,m:1.5,fx:'dorn',c:['#4a7a3a','#8ad07a'],v:['lässt den Boden erzittern.','makes the ground tremble.']},
    {n:['Hexentrank','Witch’s Brew'],w:['Kräutertrank','Herbal Draught'],a:'heil',h:.13,max:2,c:['#9fff9f']},
    {n:['Fiebertraum','Fever Dream'],w:['Betäubender Dampf','Numbing Steam'],a:'stat',st:['schlaf',.6,2],fx:'nebel',c:['#b0d8a0']},
    {n:['Hexenfeuer','Witchfire'],w:['Kochender Sud','Boiling Brew'],a:'wurf',mag:1,m:1.15,c:['#8ad07a','#ffd060']}],
  lyra:[{n:['Heilung','Healing'],a:'heil',h:.12,max:3,g:2,c:['#9fff9f']},
    {gross:1,n:['Heiliges Licht','Holy Light'],a:'wurf',mag:1,m:2.2,fx:'saeule',c:['#fff0a0','#ffe07a'],v:['faltet die Hände. Licht sammelt sich um sie.','folds her hands. Light gathers around her.']},
    {n:['Lichtfessel','Binding Light'],a:'stat',b:['schwach',2],fx:'runen',c:['#ffe07a']}],
  bandit:[{n:['Beutegriff','Grab the Loot'],a:'hieb',m:.8,raub:1,fx:'hieb',c:['#ffe07a']},
    {gross:1,n:['Hinterhalt','Ambush'],a:'hieb',m:2.1,fx:'hieb',c:['#ff8a6a']}],
  banditin:[{n:['Sand in die Augen','Sand in the Eyes'],a:'wurf',m:.5,st:['blind',1,2],c:['#d8c090','#a08a5a']},
    {n:['Speerstich','Spear Jab'],a:'hieb',m:1.3,fx:'hieb',c:['#e8ecf4']}],
  raeuber:[{gross:1,n:['Raubritterhieb','Robber Knight’s Blow'],a:'hieb',m:2.1,fx:'wucht',c:['#ffb070']},
    {n:['Schildstoß','Shield Bash'],a:'hieb',m:.95,b:['schwach',2],fx:'wucht',c:['#c0c4d0']}],
  jost:[{gross:1,n:['Schwarze Klinge','Black Blade'],a:'hieb',m:2.2,fx:'hieb',c:['#8a6ac0'],v:['zieht die zweite Klinge.','draws his second blade.']},
    {n:['Sand in die Augen','Sand in the Eyes'],a:'wurf',m:.5,st:['blind',1,2],c:['#d8c090','#a08a5a']},
    {n:['Beutezug','Plunder'],a:'hieb',m:.9,raub:1,fx:'hieb',c:['#ffe07a']},
    {n:['Pfiff der Bande','Gang Whistle'],a:'ruf',wer:['bandit'],max:1,c:['#8a6a4a']}],
  /* ---------- Kerker und Hafen ---------- */
  ratte:[{n:['Rattenbiss','Rat Bite'],a:'hieb',m:1,st:['gift',.5,1],fx:'klaue',c:['#9aff6a']},
    {n:['Fiepen im Dunkeln','Squeaking in the Dark'],a:'ruf',wer:['ratte'],max:1,g:.5,c:['#5a5048']}],
  gefangen:[{n:['Kettenhieb','Chain Lash'],a:'hieb',m:1.4,fx:'wucht',c:['#c0c4d0']},
    {gross:1,n:['Kettensturm','Chain Storm'],w:['Losreißen','Breaking Free'],a:'alle',m:1.15,fx:'hieb',c:['#c0c4d0']}],
  fluester:[{n:['Fremdes Flüstern','Strange Whispers'],w:['Wiegenlied','Lullaby'],a:'stat',alle:1,st:['schlaf',.4,2],fx:'noten',c:['#c8d8ff']},
    {n:['Schattenfaden','Shadow Thread'],w:['Wunden verbinden','Bandaging Wounds'],a:'heil',h:.3,max:3,c:['#a0c0ff']}],
  koloss:[{gross:1,n:['Kettenschwung','Chain Swing'],a:'alle',m:1.3,fx:'hieb',c:['#c0c4d0'],v:['wickelt die Ketten um beide Fäuste.','wraps the chains around both fists.']},
    {n:['Kettenhieb','Chain Lash'],a:'hieb',m:1.4,fx:'wucht',c:['#c0c4d0']},
    {n:['Glutschlag','Ember Strike'],w:['Glühendes Eisen','Red-Hot Iron'],a:'hieb',m:1.2,b:['mark',2],fx:'wucht',c:['#ff8a40','#ffd060']}],
  netz:[{n:['Schattennetz','Shadow Net'],w:['Fischernetz','Fishing Net'],a:'hieb',m:.7,st:['schlaf',.8,1],fx:'netz',c:['#c8a040','#8a6a2a']},
    {n:['Dunkle Harpune','Dark Harpoon'],w:['Harpune','Harpoon'],a:'wurf',m:1.3,c:['#c0c4d0']}],
  gischt:[{n:['Salzgischt','Salt Spray'],w:['Handvoll Salz','Handful of Salt'],a:'wurf',mag:1,m:.6,st:['blind',1,2],c:['#ffffff','#d0d0e0']},
    {gross:1,n:['Brandung','Breaking Surf'],w:['Schwall Hafenwasser','Splash of Harbour Water'],a:'alle',mag:1,m:1.25,fx:'flut',c:['#4a9ad8','#cff0ff']}],
  salz:[{n:['Faulender Hauch','Rotting Breath'],w:['Giftige Qualle','Poisonous Jellyfish'],a:'wurf',mag:1,m:.8,st:['gift',1,1],c:['#7ad04a','#b0ff7a']},
    {n:['Salzkruste','Salt Crust'],w:['Hinter Planken ducken','Ducking Behind Planks'],a:'selbst',b:['def',2],c:['#e8e8f0']}],
  hauke:[{gross:1,n:['Flutwelle','Tidal Wave'],w:['Losgerissene Hafenwinde','Runaway Harbour Winch'],a:'alle',mag:1,m:1.55,fx:'flut',c:['#4a9ad8','#cff0ff'],v:['blickt aufs Meer. Das Wasser zieht sich zurück.','looks out to sea. The water draws back.']},
    {gross:1,n:['Ankerwurf','Anchor Throw'],a:'hieb',m:2.3,fx:'wucht',c:['#8a8c98'],v:['lässt den Anker kreisen.','swings the anchor in a circle.']},
    {n:['Sog der Tiefe','Pull of the Deep'],w:['Taue um die Füße','Ropes Around the Feet'],a:'stat',alle:1,b:['schwach',2],fx:'nebel',c:['#4a9ad8']},
    {n:['Ruf der Ertrunkenen','Call of the Drowned'],w:['Alle Mann zu mir','All Hands to Me'],a:'ruf',wer:['netz'],max:1,c:['#4a9ad8']}],
  /* ---------- Nebelwald, Pass und Moor ---------- */
  pilz:[{n:['Modersporen','Rot Spores'],w:['Handvoll Giftpilze','Handful of Toadstools'],a:'wurf',mag:1,m:.8,st:['gift',1,1],c:['#7ad04a','#b0ff7a']},
    {n:['Sporenwolke','Spore Cloud'],w:['Geplatzter Bovist','Burst Puffball'],a:'stat',alle:1,st:['blind',.35,2],fx:'nebel',c:['#c0b890']}],
  kerze:[{n:['Gleißender Schein','Searing Glare'],w:['Kerze vors Gesicht','Candle to the Face'],a:'wurf',mag:1,m:.6,st:['blind',1,2],c:['#ffffff','#fff6c0']},
    {gross:1,n:['Irrfeuer','Ghost Fire'],w:['Brennendes Laub','Burning Leaves'],a:'alle',mag:1,m:1.2,fx:'feuer',c:['#ffb060','#ffd060']}],
  schnee:[{n:['Schneegestöber','Snow Flurry'],w:['Schnee in die Augen','Snow in the Eyes'],a:'wurf',mag:1,m:.7,st:['blind',.8,2],c:['#ffffff','#cff0ff']},
    {n:['Eisige Umarmung','Icy Embrace'],w:['Festklammern','Clinging On'],a:'hieb',m:.8,b:['schwach',2],fx:'eis',c:['#8ad8ff']}],
  frostwolf:[{n:['Frostbiss','Frostbite'],w:['Zuschnappen','Snap'],a:'hieb',m:1.2,fx:'klaue',c:['#8ad8ff']},
    {n:['Heulen im Sturm','Howl in the Storm'],w:['Warnendes Bellen','Warning Bark'],a:'selbst',freunde:1,b:['atk',2],fx:'welle',c:['#cff0ff']},
    {gross:1,n:['Sprung an die Kehle','Leap for the Throat'],a:'hieb',m:2.1,sprung:1,fx:'klaue',c:['#cff0ff']}],
  frosttroll:[{gross:1,n:['Eiskeule','Ice Club'],w:['Axthieb','Axe Blow'],a:'hieb',m:2.2,fx:'wucht',c:['#cff0ff']},
    {n:['Trollgebrüll','Troll Roar'],w:['Warnruf','Shouted Warning'],a:'stat',alle:1,b:['schwach',2],fx:'welle',c:['#cff0ff']}],
  gunnar:[{gross:1,n:['Eislawine','Ice Avalanche'],w:['Losgetretene Schneewehe','Loosened Snowdrift'],a:'alle',mag:1,m:1.55,st:['blind',.25,2],fx:'eis',c:['#ffffff','#cff0ff','#8ad8ff'],v:['stampft auf. Über euch knirscht der Schnee.','stamps the ground. The snow creaks above you.']},
    {n:['Eisfaust','Fist of Ice'],w:['Eispickel','Ice Axe'],a:'hieb',m:1.4,fx:'eis',c:['#cff0ff']},
    {n:['Frosthaut','Frost Skin'],w:['Den Mantel enger ziehen','Pulling the Coat Tighter'],a:'selbst',b:['def',3],c:['#8ad8ff']}],
  moorleiche:[{gross:1,n:['Griff aus dem Moor','Grip from the Bog'],w:['Schlag mit dem Torfspaten','Peat Spade Blow'],a:'hieb',m:2.1,fx:'haende',c:['#8a7a50']},
    {n:['Schlammwurf','Mud Throw'],a:'wurf',m:.7,st:['blind',.6,2],c:['#5a4a2a','#8a7a50']}],
  sumpfhexe:[{n:['Sumpfgift','Swamp Poison'],w:['Brackiger Sud','Brackish Brew'],a:'wurf',mag:1,m:.85,st:['gift',1,1],c:['#7ad04a','#b0ff7a']},
    {n:['Schilfschlingen','Reed Snares'],w:['Weidenruten','Willow Switches'],a:'wurf',mag:1,m:.8,b:['schwach',2],fx:'dorn',c:['#6a8a3a','#a8e07a']}],
  irrlicht2:[{n:['Irrlichttanz','Will-o’-the-Wisp Dance'],w:['Schwingende Laterne','Swinging Lantern'],a:'stat',alle:1,st:['schlaf',.35,2],fx:'noten',c:['#ffe9a0']},
    {n:['Lockendes Licht','Luring Light'],w:['Den anderen leuchten','Lighting the Way'],a:'selbst',freunde:1,b:['def',2],c:['#ffe9a0']}],
  bertold:[{gross:1,n:['Faulgas','Foul Gas'],w:['Entzündetes Sumpfgas','Burning Marsh Gas'],a:'alle',mag:1,m:1.3,st:['gift',.6,1],fx:'nebel',c:['#7ad04a','#b0ff7a'],v:['senkt die Laterne zum Moor. Es blubbert.','lowers the lantern to the bog. It bubbles.']},
    {n:['Kraft des Moores','Strength of the Bog'],w:['Schluck aus der Feldflasche','Sip from the Canteen'],a:'heil',h:.12,max:2,c:['#9fff9f']},
    {n:['Grüne Flamme','Green Flame'],w:['Laternenhieb','Lantern Swing'],a:'wurf',mag:1,m:1.3,c:['#9aff6a','#ffffff']},
    {n:['Nebel der Verirrten','Mist of the Lost'],w:['Tiefer Moornebel','Deep Bog Mist'],a:'stat',alle:1,st:['blind',.4,2],fx:'nebel',c:['#c0d0b0']}],
  /* ---------- Echte Biester ---------- */
  golem:[{gross:1,n:['Felsschlag','Rock Slam'],a:'hieb',m:2.2,fx:'wucht',c:['#cbb89a']},
    {n:['Versteinern','Turn to Stone'],a:'selbst',b:['def',3],c:['#a0a0a8']}],
  skelett:[{n:['Knochenwurf','Bone Throw'],a:'wurf',m:1.15,c:['#e8e0d0','#ffffff']},
    {n:['Zusammensetzen','Reassemble'],a:'heil',eigen:1,h:.3,max:1,c:['#e8e0d0']}],
  schrat:[{n:['Schlafpollen','Sleep Pollen'],a:'stat',alle:1,st:['schlaf',.35,2],fx:'nebel',c:['#d8e08a']},
    {n:['Wurzelschlag','Root Strike'],a:'wurf',m:1.2,fx:'dorn',c:['#6a4a2a','#8ad07a']},
    {n:['Rindenpanzer','Bark Armour'],a:'selbst',b:['def',2],c:['#8a6a4a']}],
  harpyie:[{n:['Lockgesang','Siren Song'],a:'stat',st:['schlaf',.8,2],fx:'noten',c:['#ffb0d8']},
    {n:['Krallenhieb','Talon Strike'],a:'hieb',m:1.35,sprung:1,fx:'klaue',c:['#ffb0d8']},
    {gross:1,n:['Sturzflug','Diving Strike'],a:'hieb',m:2.1,sprung:2,fx:'klaue',c:['#ffffff','#ffb0d8']}],
  kroete:[{n:['Giftspeichel','Poison Spit'],a:'wurf',mag:1,m:.85,st:['gift',1,1],c:['#7ad04a','#b0ff7a']},
    {n:['Zungenschlag','Tongue Lash'],a:'wurf',m:1.1,b:['schwach',2],c:['#ff9ab0']},
    {gross:1,n:['Bauchplatscher','Belly Flop'],a:'alle',m:1.1,fx:'beben',c:['#cbb89a']}],
  kraehe:[{n:['Augenhacken','Eye Peck'],a:'hieb',m:.9,st:['blind',.5,2],sprung:1,fx:'klaue',c:['#c0c0d0']},
    {n:['Glitzerdieb','Glitter Thief'],a:'hieb',m:.6,raub:.5,sprung:1,fx:'klaue',c:['#ffe07a'],g:.6}],
  kraehenkoenigin:[{gross:1,n:['Federsturm','Feather Storm'],a:'alle',mag:1,m:1.5,st:['blind',.2,2],fx:'staub',c:['#2a2434','#8a84a8'],v:['breitet die Flügel aus. Federn wirbeln auf.','spreads her wings. Feathers whirl up.']},
    {n:['Krähenruf','Crow Call'],a:'ruf',wer:['kraehe'],max:2,c:['#2a2434']},
    {n:['Augenhacken','Eye Peck'],a:'hieb',m:1.1,st:['blind',.5,2],sprung:1,fx:'klaue',c:['#c0c0d0']}],
  aschhund:[{n:['Glutbiss','Ember Bite'],a:'hieb',m:1.2,fx:'klaue',c:['#ff8a40']},
    {n:['Aschewolke','Ash Cloud'],a:'stat',alle:1,st:['blind',.3,2],fx:'nebel',c:['#a8a098']}],
  aschwurm:[{gross:1,n:['Glutregen','Rain of Embers'],a:'alle',mag:1,m:1.45,fx:'feuer',c:['#ff8a40','#ffd060'],v:['bäumt sich auf. In seinem Schlund glüht es.','rears up. Something glows in its throat.']},
    {n:['Ätzende Asche','Caustic Ash'],a:'wurf',mag:1,m:.9,st:['gift',1,1],c:['#a8a098','#ff8a40']},
    {n:['Verschlingen','Devour'],a:'hieb',m:1.2,sauge:.6,fx:'klaue',c:['#ff8a40']}],
  wurzler:[{n:['Wurzelschlingen','Root Snare'],a:'wurf',m:.9,b:['schwach',2],fx:'dorn',c:['#6a4a2a','#8ad07a']},
    {n:['Wurzeln schlagen','Take Root'],a:'heil',eigen:1,h:.22,max:2,c:['#8ad07a']}],
  tinte:[{n:['Tintenspritzer','Ink Splash'],a:'wurf',mag:1,m:.7,st:['blind',1,2],c:['#1a1a3a','#4a4a8a']},
    {n:['Wortfresser','Word Eater'],a:'wurf',mag:1,m:.6,mp:6,c:['#4a4a8a','#9fd0ff']}],
  archivar:[{gross:1,n:['Buch der Toten','Book of the Dead'],a:'alle',mag:1,m:1.45,fx:'haende',c:['#d8d4f0','#6a5aa0'],v:['schlägt ein schwarzes Buch auf und liest vor.','opens a black book and begins to read.']},
    {n:['Fluch der Feder','Curse of the Quill'],a:'wurf',mag:1,m:1.3,c:['#1a1a3a','#a040ff']},
    {n:['Aus dem Buch streichen','Strike from the Record'],a:'stat',weg:1,b:['schwach',2],fx:'runen',c:['#d0c0ff']},
    {n:['Vergessene Namen','Forgotten Names'],a:'wurf',mag:1,m:.7,mp:10,c:['#d8d4f0','#9fd0ff']}],
  schleim:[{n:['Säurespritzer','Acid Splash'],a:'wurf',mag:1,m:.8,st:['gift',.6,1],c:['#7ad04a','#b0ff7a']},
    {n:['Teilen','Split'],a:'ruf',wer:['schleim'],max:1,g:.5,c:['#7ad04a']}],
  schlick:[{n:['Giftschlamm','Toxic Sludge'],a:'wurf',mag:1,m:.85,st:['gift',1,1],c:['#5a6a2a','#b0ff7a']},
    {n:['Einsaugen','Engulf'],a:'hieb',m:1.05,sauge:.7,fx:'staub',c:['#5a6a2a']}],
  spinne:[{n:['Giftbiss','Venom Bite'],a:'hieb',m:1,st:['gift',.7,1],fx:'klaue',c:['#9aff6a']},
    {n:['Spinnennetz','Spider Web'],a:'wurf',m:.4,st:['schlaf',.7,1],fx:'netz',c:['#e8e8f0','#c0c0d0']}],
  flatter:[{n:['Blutsauger','Bloodsucker'],a:'hieb',m:1,sauge:.8,sprung:1,fx:'klaue',c:['#ff4a5a']},
    {n:['Schriller Schrei','Piercing Shriek'],a:'stat',alle:1,b:['schwach',1],fx:'welle',c:['#d0c0ff'],g:.6}],
  krabbe:[{gross:1,n:['Scherenzwick','Pincer Crush'],a:'hieb',m:2.1,fx:'hieb',c:['#ff8a6a']},
    {n:['Panzer schließen','Close the Shell'],a:'selbst',b:['def',3],c:['#ff8a6a']}],
  wyrm:[{gross:1,n:['Felsbrocken','Boulder Hurl'],a:'wurf',m:2.1,fx:'wucht',c:['#cbb89a','#8a7050']},
    {n:['Felsbiss','Rock Bite'],a:'hieb',m:1.3,fx:'klaue',c:['#ffd080']},
    {n:['Fauchen','Hiss'],a:'stat',alle:1,b:['schwach',2],fx:'welle',c:['#ffd080'],g:.6}],
  steinwaechter:[{gross:1,n:['Erdbeben','Earthquake'],a:'alle',m:1.3,fx:'beben',c:['#cbb89a'],v:['hebt beide Fäuste. Der Boden bebt.','raises both fists. The ground shakes.']},
    {gross:1,n:['Felsfaust','Stone Fist'],a:'hieb',m:2.3,fx:'wucht',c:['#cbb89a'],v:['ballt die Faust. Stein knirscht auf Stein.','clenches a fist. Stone grinds on stone.']},
    {n:['Steinschlag','Rockfall'],a:'wurf',m:1.2,fx:'wucht',c:['#cbb89a','#8a7050']},
    {n:['Moospanzer','Moss Armour'],a:'selbst',b:['def',3],c:['#8aa05a']}],
  minenwyrm:[{gross:1,n:['Stolleneinsturz','Tunnel Collapse'],a:'alle',m:1.3,fx:'beben',c:['#8a7050','#cbb89a'],v:['wirft sich gegen die Stollenwand. Balken brechen.','slams into the tunnel wall. Beams snap.']},
    {n:['Giftbiss','Venom Bite'],a:'hieb',m:1.2,st:['gift',.5,1],fx:'klaue',c:['#9aff6a']},
    {n:['Schwanzhieb','Tail Swipe'],a:'hieb',m:1.4,fx:'wucht',c:['#ffd080']},
    {n:['Eingraben','Burrow'],a:'selbst',b:['def',2],fx:'staub',c:['#8a7050'],g:.6}],
  huegelkoenig:[{gross:1,n:['Urteil des Königs','The King’s Judgement'],a:'hieb',m:2.4,fx:'hieb',c:['#d8c080'],v:['hebt das rostige Schwert zum Urteil.','raises the rusted sword in judgement.']},
    {n:['Grabeslicht','Grave Light'],a:'alle',mag:1,m:.6,st:['blind',.35,2],fx:'saeule',c:['#9ad8c0']},
    {n:['Ruf der Toten','Call of the Dead'],a:'ruf',wer:['skelett'],max:2,c:['#e8e0d0']},
    {n:['Rostklinge','Rusted Blade'],a:'hieb',m:1.25,st:['gift',.5,1],fx:'hieb',c:['#c07a4a']}],
  urdrache:[{gross:1,n:['Feueratem','Fire Breath'],a:'alle',mag:1,m:1.6,fx:'feuer',c:['#ff8a40','#ffd060','#ff4020'],v:['holt tief Luft. Glut leuchtet zwischen den Schuppen.','draws a deep breath. Embers glow between his scales.']},
    {gross:1,n:['Schwanzhieb','Tail Swipe'],a:'hieb',m:2.4,sprung:1,fx:'wucht',c:['#ff8a40'],v:['peitscht mit dem Schwanz.','lashes his tail.']},
    {gross:1,ph:3,g:2,n:['Urfeuer','Primal Fire'],a:'wurf',mag:1,m:2.8,fx:'saeule',c:['#ffb040','#ff8a40'],v:['glüht von innen weiß auf.','glows white from within.']},
    {n:['Flügelsturm','Wing Storm'],a:'alle',m:.65,st:['blind',.35,2],fx:'staub',c:['#ffffff','#d0d0e0']},
    {n:['Drachenklaue','Dragon Claw'],a:'hieb',m:1.45,fx:'klaue',c:['#ff8a40']}],
  arenawyrm:[{gross:1,n:['Flammenwalze','Rolling Flames'],a:'alle',mag:1,m:1.6,fx:'feuer',c:['#ff8a40','#ffd060'],v:['reißt das Maul auf. Rauch quillt heraus.','opens his jaws. Smoke pours out.']},
    {n:['Kettenpeitsche','Chain Whip'],a:'alle',m:.7,fx:'hieb',c:['#c0c4d0']},
    {n:['Raserei','Frenzy'],a:'selbst',b:['atk',3],c:['#ff5a5a']},
    {n:['Giftbiss','Venom Bite'],a:'hieb',m:1.25,st:['gift',.5,1],fx:'klaue',c:['#9aff6a']}],
  sternkoloss:[{gross:1,n:['Sternensturz','Falling Stars'],a:'alle',mag:1,m:1.75,fx:'saeule',c:['#cfe0ff','#ffffff'],v:['blickt nach oben. Die Sterne werden größer.','looks up. The stars grow larger.']},
    {gross:1,n:['Kometenfaust','Comet Fist'],a:'hieb',m:2.3,fx:'wucht',c:['#cfe0ff'],v:['zieht Sternenlicht in die Faust.','draws starlight into its fist.']},
    {n:['Sternenhaut','Skin of Stars'],a:'selbst',b:['def',3],c:['#cfe0ff']},
    {n:['Splitterregen','Shard Rain'],a:'alle',m:.6,fx:'staub',c:['#cfe0ff','#ffffff']}],
  sturmkoenigin:[{gross:1,n:['Zepterblitz','Sceptre Bolt'],a:'wurf',mag:1,m:2.2,fx:'saeule',c:['#c8ffff','#fff6a0'],v:['hebt das Zepter. Es knistert.','raises her sceptre. It crackles.']},
    {gross:1,n:['Auge des Sturms','Eye of the Storm'],a:'alle',mag:1,m:1.4,fx:'staub',c:['#ffffff','#7af0ff'],v:['schließt die Augen. Der Wind steht plötzlich still.','closes her eyes. Suddenly the wind stands still.']},
    {n:['Orkan','Hurricane'],a:'alle',mag:1,m:.7,st:['blind',.25,2],fx:'staub',c:['#ffffff','#a8b8e0']},
    {n:['Windklinge','Wind Blade'],a:'wurf',mag:1,m:1.2,c:['#d0f0ff','#ffffff']}],
  /* ---------- Die Letzte Dämmerung und die Nacht ---------- */
  kultist:[{n:['Die Nacht rufen','Call the Night'],a:'ruf',wer:['schatten','schatten','schattenhund'],max:1,c:['#1e1830','#5a4a90','#d02040']},
    {n:['Schwarzer Segen','Black Blessing'],a:'selbst',freunde:1,b:['atk',2],c:['#d02040']},
    {n:['Nachtsplitter','Night Shard'],a:'wurf',mag:1,m:1.15,c:['#5a4a90','#d02040']}],
  kultistin:[{n:['Die Nacht rufen','Call the Night'],a:'ruf',wer:['schatten','schatten','schattenhund'],max:1,c:['#1e1830','#5a4a90','#d02040']},
    {n:['Schlaflied der Schatten','Shadow Lullaby'],a:'stat',st:['schlaf',.65,2],fx:'noten',c:['#c8b0ff']},
    {gross:1,n:['Gebet an die Nacht','Prayer to the Night'],a:'alle',mag:1,m:1.2,fx:'finster',c:['#5a4a90','#d02040']}],
  schatten:[{n:['Finsternis','Darkness'],a:'wurf',mag:1,m:.7,st:['blind',.8,2],c:['#1e1830','#5a4a90']},
    {n:['Kältehauch','Chilling Breath'],a:'wurf',mag:1,m:1.15,c:['#8ad8ff','#5a4a90']}],
  nachtmahr:[{n:['Alptraum','Nightmare'],a:'stat',alle:1,st:['schlaf',.35,2],fx:'nebel',c:['#5a4a90']},
    {n:['Traumfresser','Dream Eater'],a:'wurf',mag:1,m:1.1,sauge:.7,c:['#c8b0ff','#5a4a90']},
    {gross:1,n:['Nachtschrecken','Night Terror'],a:'wurf',mag:1,m:2.1,fx:'haende',c:['#5a4a90','#e8e0ff']}],
  schattenhund:[{n:['Rauchbiss','Smoke Bite'],a:'hieb',m:1.15,b:['schwach',1],sprung:1,fx:'klaue',c:['#8a84a8']},
    {n:['Lautloses Heulen','Soundless Howl'],a:'selbst',freunde:1,b:['atk',2],fx:'welle',c:['#8a84a8']}],
  schattenreiter:[{gross:1,n:['Lanzenansturm','Lance Charge'],a:'hieb',m:2.3,sprung:1,fx:'wucht',c:['#d8f4ff'],v:['wendet das Pferd und senkt die Lanze.','wheels the horse around and lowers the lance.']},
    {n:['Nachtsturm','Night Storm'],a:'alle',mag:1,m:.75,st:['blind',.3,2],fx:'finster',c:['#1e1830','#5a4a90']},
    {n:['Kalter Stahl','Cold Steel'],a:'hieb',m:1.3,b:['schwach',2],fx:'eis',c:['#d8f4ff']}],
  werwolf:[{gross:1,n:['Zerfleischen','Maul'],a:'hieb',m:2.2,st:['gift',.4,1],sprung:1,fx:'klaue',c:['#ff4a3a'],v:['duckt sich zum Sprung.','crouches to leap.']},
    {n:['Blutmondgeheul','Blood Moon Howl'],a:'selbst',b:['atk',3],angst:.3,fx:'welle',c:['#ff6a4a']},
    {n:['Prankenhieb','Paw Swipe'],a:'hieb',m:1.3,fx:'klaue',c:['#ff8a6a']}],
  vampir:[{n:['Blutbiss','Blood Bite'],a:'hieb',m:1.3,sauge:.8,fx:'klaue',c:['#c0102a','#ff4a5a']},
    {n:['Bezaubernder Blick','Enthralling Gaze'],a:'stat',st:['schlaf',.7,2],c:['#ff3a5a'],g:.7},
    {n:['Fledermausschwarm','Bat Swarm'],a:'alle',mag:1,m:.6,st:['blind',.25,2],fx:'staub',c:['#2a1a34','#5a3a6a','#ff3a5a']}],
  vampirin:[{n:['Blutbiss','Blood Bite'],a:'hieb',m:1.3,sauge:.8,fx:'klaue',c:['#c0102a','#ff4a5a']},
    {n:['Bezaubernder Blick','Enthralling Gaze'],a:'stat',st:['schlaf',.8,2],c:['#ff3a5a']},
    {gross:1,n:['Kuss der Nacht','Kiss of the Night'],a:'wurf',mag:1,m:1.9,sauge:.8,fx:'finster',c:['#c0102a','#ff9aa8'],v:['lächelt und winkt jemanden zu sich.','smiles and beckons someone closer.']}],
  halbwolf:[{n:['Krallenwirbel','Claw Flurry'],a:'hieb',m:.85,mal:2,sprung:1,fx:'klaue',c:['#ffd080']},
    {n:['Wittern','Catch the Scent'],a:'selbst',b:['atk',3],c:['#ffd080']}],
  halbwoelfin:[{n:['Krallenwirbel','Claw Flurry'],a:'hieb',m:.85,mal:2,sprung:1,fx:'klaue',c:['#ffd080']},
    {n:['Schweifschlag','Tail Lash'],a:'hieb',m:1,b:['schwach',2],fx:'staub',c:['#ffd080']}],
  /* ---------- Orden und Königshof ---------- */
  ritter:[{gross:1,n:['Richtschwert','Executioner’s Sword'],a:'hieb',m:2.1,fx:'hieb',c:['#ffe07a']},
    {n:['Schildwall','Shield Wall'],a:'selbst',freunde:1,b:['def',2],c:['#c0d8ff']}],
  inquis:[{n:['Läuterndes Feuer','Purging Fire'],a:'wurf',mag:1,m:1.25,c:['#ff8a40','#ffe07a']},
    {n:['Bannspruch','Ban'],a:'stat',weg:1,b:['schwach',2],fx:'runen',c:['#ffe07a']},
    {gross:1,n:['Scheiterhaufen','Burning Stake'],a:'alle',mag:1,m:1.25,fx:'feuer',c:['#ff8a40','#ffe07a']}],
  waechter:[{n:['Blick ins Siegel','Gaze into the Seal'],a:'wurf',mag:1,m:.7,st:['blind',1,2],c:['#ffffff','#fff6c0']},
    {n:['Schild des Altars','Altar Shield'],a:'selbst',b:['def',3],c:['#ffe07a']},
    {gross:1,n:['Siegelschlag','Seal Strike'],a:'hieb',m:2.1,fx:'saeule',c:['#ffe07a']}],
  kritter:[{gross:1,n:['Hieb im Namen des Königs','Strike in the King’s Name'],a:'hieb',m:2.1,fx:'hieb',c:['#e0a92c']},
    {n:['Königstreue','Loyal to the King'],a:'selbst',freunde:1,b:['atk',2],c:['#e0a92c']},
    {n:['Schildstoß','Shield Bash'],a:'hieb',m:.95,b:['schwach',2],fx:'wucht',c:['#c0c4d0']}],
  tarek:[{gross:1,n:['Klingenstoß','Blade Thrust'],a:'hieb',m:2.2,sprung:1,fx:'hieb',c:['#e8ecf4'],v:['tritt einen Schritt zurück und nimmt Maß.','takes a step back and measures the distance.']},
    {n:['Siegelbruch','Seal Break'],a:'stat',weg:1,b:['schwach',2],fx:'runen',c:['#c8ccd8']},
    {n:['Knappenschild','Squire’s Shield'],a:'selbst',b:['def',2],c:['#c8ccd8']}],
  veit:[{gross:1,n:['Befehl: Vernichten','Order: Destroy'],a:'hieb',m:2.3,fx:'wucht',c:['#ffb070'],v:['murmelt einen alten Befehl.','mutters an old order.']},
    {n:['Schildstoß','Shield Bash'],a:'hieb',m:1.1,b:['schwach',2],fx:'wucht',c:['#c0c4d0']},
    {n:['Narben von Kessel','Scars of Kessel'],a:'selbst',b:['atk',3],c:['#ff6a4a']}],
  knochenbanner:[{gross:1,n:['Marsch der Toten','March of the Dead'],a:'alle',mag:1,m:1.6,fx:'haende',c:['#d8d4c0','#9ad8c0'],v:['stößt das Banner in den Boden. Die Knochen antworten.','drives the banner into the ground. The bones answer.']},
    {n:['Bannerfluch','Banner Curse'],a:'wurf',mag:1,m:1.35,c:['#9ad8c0','#3a5a50']},
    {n:['Zwölf Stimmen','Twelve Voices'],a:'stat',alle:1,b:['schwach',2],fx:'welle',c:['#d8d4c0']},
    {n:['Gefallene wecken','Wake the Fallen'],a:'ruf',wer:['skelett'],max:1,c:['#e8e0d0']}],
  kasimir:[{gross:1,n:['Heiliges Feuer','Holy Fire'],a:'alle',mag:1,m:1.45,fx:'feuer',c:['#ff8a40','#ffe07a','#ffffff'],v:['entzündet das Öl auf dem Boden.','lights the oil on the ground.']},
    {n:['Brandmal','Branding'],a:'wurf',mag:1,m:1.05,b:['mark',2],c:['#ff8a40','#ff4020']},
    {n:['Bannspruch','Ban'],a:'stat',weg:1,b:['schwach',2],fx:'runen',c:['#ffe07a']},
    {n:['Läuterung','Purification'],a:'heil',eigen:1,h:.08,max:2,c:['#ffe07a']}],
  dornmutter:[{gross:1,n:['Dornenmeer','Sea of Thorns'],a:'alle',mag:1,m:1.45,fx:'dorn',c:['#2a1a10','#8ad07a'],v:['gräbt die Wurzeln tief in den Stein.','digs her roots deep into the stone.']},
    {n:['Schlafpollen','Sleep Pollen'],a:'stat',alle:1,st:['schlaf',.3,2],fx:'nebel',c:['#d8e08a']},
    {n:['Wurzelkuss','Root’s Kiss'],a:'wurf',mag:1,m:1.15,sauge:.8,fx:'dorn',c:['#8ad07a']}],
  benedikt:[{gross:1,n:['Zwölftes Gebet','Twelfth Prayer'],a:'alle',mag:1,m:1.3,fx:'saeule',c:['#ffe07a'],v:['beginnt das zwölfte Gebet.','begins the Twelfth Prayer.']},
    {n:['Heilige Kette','Holy Chain'],a:'wurf',mag:1,m:1.25,st:['blind',.4,2],c:['#ffe07a']},
    {n:['Segen des Morgens','Blessing of the Morning'],a:'heil',freunde:1,h:.08,max:3,c:['#a0ffb0']}],
  ignacius:[{gross:1,n:['Ewige Nacht','Endless Night'],a:'alle',mag:1,m:1.35,fx:'finster',c:['#1e1830','#5a4a90','#d02040'],v:['löscht mit einer Geste alle Lichter.','puts out every light with one gesture.']},
    {n:['Schwarzes Glas','Black Glass'],a:'wurf',mag:1,m:.7,mal:2,c:['#c8b0ff','#4a2f88']},
    {n:['Ruf der Halle','Call of the Hall'],a:'ruf',wer:['schatten','schattenhund'],max:2,c:['#1e1830','#5a4a90','#d02040']}],
  wolfsritter:[{gross:1,n:['Wolfsklinge','Wolf Blade'],a:'hieb',m:2.1,fx:'hieb',c:['#e8ecf4']},
    {n:['Schildwall','Shield Wall'],a:'selbst',b:['def',3],c:['#c0c8d4']},
    {n:['Fass!','Fetch!'],a:'selbst',freunde:1,b:['atk',2],c:['#ffd23a']}],
  kriegswolf:[{n:['Reißen','Rend'],a:'hieb',m:1.25,st:['gift',.45,1],sprung:1,fx:'klaue',c:['#ff6a5a']},
    {n:['Rudelbiss','Pack Bite'],a:'hieb',m:.8,mal:2,rudel:1,sprung:1,fx:'klaue',c:['#ffd080']}],
  wulfhart:[{gross:1,n:['Wolfsansturm','Wolf Charge'],a:'hieb',m:2.4,sprung:1,fx:'wucht',c:['#e8ecf4','#ff6a5a'],v:['senkt die Lanze. Grau scharrt mit den Pfoten.','lowers his lance. Grau paws at the ground.']},
    {n:['Ruf des Rudels','Call of the Pack'],a:'ruf',wer:['kriegswolf'],max:2,c:['#6a6a74','#ffd23a']},
    {n:['Graus Geheul','Grau’s Howl'],a:'selbst',b:['atk',3],angst:.4,max:1,fx:'welle',c:['#ffd23a']},
    {n:['Lanzenkreis','Lance Sweep'],a:'alle',m:.75,fx:'hieb',c:['#e8ecf4']}],
  magnus:[{gross:1,n:['Feldherrnhieb','Commander’s Blow'],a:'hieb',m:2.4,fx:'wucht',c:['#ffe07a'],v:['hebt das Schwert mit beiden Händen.','raises his sword with both hands.']},
    {n:['Siegelglut','Seal Ember'],a:'alle',mag:1,m:.8,st:['blind',.25,2],fx:'saeule',c:['#ffe07a']},
    {n:['Haltung!','Stand Fast!'],a:'selbst',b:['def',2],c:['#ffe07a'],g:.6}],
  // Aurelian kämpft erst in seiner zweiten Phase mit diesen Künsten (js/aurelian.js)
  aurelian:[{gross:1,n:['Schwarzes Urteil','Black Judgement'],a:'alle',mag:1,m:1.75,fx:'finster',c:['#3a2a5a','#5a4a90'],v:['spricht das Urteil. Die Kerzen brennen schwarz.','speaks his judgement. The candles burn black.']},
    {n:['Speer der Nacht','Spear of Night'],a:'wurf',mag:1,m:1.8,g:2,fx:'wucht',c:['#1e1830','#d02040']},
    {n:['Dunkle Glut','Dark Embers'],a:'alle',mag:1,m:.85,fx:'feuer',c:['#d02040','#5a4a90']}],
  mondlose:[{gross:1,n:['Schwarzer Mond','Black Moon'],a:'alle',mag:1,m:1.5,fx:'finster',c:['#1e1830','#5a4a90','#e8e0ff'],v:['hebt die Arme. Der Mond wird schwarz.','raises her arms. The moon turns black.']},
    {n:['Wiegenlied der Nacht','Lullaby of the Night'],a:'stat',alle:1,st:['schlaf',.4,2],fx:'noten',c:['#d8d0ff'],g:.8},
    {n:['Hände der Vergessenen','Hands of the Forgotten'],a:'wurf',m:1.5,st:['blind',.3,2],fx:'haende',c:['#8a84b8','#d8d4f0']}]
};
FAEH.werwolfalt=FAEH.werwolf;FAEH.wolfsritterin=FAEH.wolfsritter;

/* ---------- Texte ---------- */
const fRegel=(de,en)=>{const names=[];const src=de.split(/(\{\d+\})/).map(p=>{const m=/^\{(\d+)\}$/.exec(p);if(m){names.push(m[1]);return'([\\s\\S]+?)'}return p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('');I18N_P.push([de,en]);I18N_RX.unshift({rx:new RegExp('^'+src+'$'),names,en})};
for(const l of new Set(Object.values(FAEH)))for(const f of l){
  for(const x of[f.n,f.w])if(x&&I18N_D[x[0]]==null)I18N_D[x[0]]=x[1];
  if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1]);
}
for(const[de,en]of[['{0} holt weit aus.','{0} winds up for a heavy blow.'],['{0} sammelt Kraft.','{0} gathers strength.'],['{0} taumelt und verliert den Zug.','{0} staggers and loses the turn.'],
  ['{0} stiehlt {1} Gold!','{0} steals {1} gold!'],['{0} kommt dazu!','{0} joins the fight!'],
  ['Achtung: {0} bereitet „{1}“ vor. Ziel: {2}','Watch out: {0} is preparing “{1}”. Target: {2}'],['Fähigkeiten: {0}','Abilities: {0}']])fRegel(de,en);
Object.assign(I18N_D,{'alle':'everyone','Unterbrochen!':'Interrupted!','Abgewehrt':'Blocked','Angst':'Fear','Schutzlos':'Exposed','Stärkung weg':'Boosts gone',
  'Ein starker Angriff kündigt sich an! Er kommt in der nächsten Runde. Geh in Abwehr, heile vorher oder unterbrich ihn.':'A powerful attack is coming! It will hit next round. Defend, heal up first or interrupt it.',
  'Genug Schaden füllt den Balken unter dem Gegner und bricht den Angriff ab. Seine Schwäche zählt mehr, Schlaf wirkt sofort.':'Enough damage fills the bar below the enemy and breaks the attack. Its weakness counts for more, and sleep works at once.'});

/* ---------- Angekündigte Angriffe ---------- */
const PLAN_ERST=2;// frühestens ab dieser Runde
const PLAN_CH=[.16,.4],KOENNEN_CH=[.38,.5];// Chance je Zug: [normal, Boss]
const GRAD_CH=[1,1,1.3,1.5],GRAD_PAUSE=[3,3,2,2];// je Schwierigkeit: Chancen mal diesem Wert, Pause bis zum nächsten starken Angriff
const PLAN_ABWEHR=.55;// wer abwehrt, erleidet zusätzlich zur normalen Abwehr nur diesen Anteil
const PLAN_BALKEN=[1.4,1.7,1.9,2.1],PLAN_HP=.45;// Balken je Schwierigkeit: so viel wie eine Runde normaler Angriffe der Gruppe, höchstens dieser Anteil der LP
// Unter dem Siegel sieht Kael nur den Dämon, sonst das, was wirklich geschieht
const fName=(e,f)=>(f.w&&!(S.seal&&!unveil()&&!trueF(e.d))?f.w:f.n)[0];
const planZiel=p=>p.f.a==='alle'?'alle':p.t.n;
function planStart(e,f,t){
  const kraft=alivePa().reduce((a,m)=>a+Math.max(1,m.st.atk-e.st.def*.5),0);
  e.plan={f,t,r:B.runde,d:0,max:Math.max(1,Math.round(Math.min(e.mhp*PLAN_HP,kraft*PLAN_BALKEN[S.diff??1])))};
}
function planWeg(e){if(e.plan){e.plan=null;e.planAb=B.runde+GRAD_PAUSE[S.diff??1];updPanel()}}
function planBruch(e){
  planWeg(e);e.taumel=1;const[x,y]=eC(e);
  fx(x,y-e.s*12-6,'Unterbrochen!','#9ad0ff',0);fxShards(x,y);shake(5,260);sfx('ok');
}
// Wird bei jedem Treffer auf einen Gegner gerufen (hurt in js/kampf.js)
function planTreffer(e,dmg,schwach){
  if(!e.plan)return;if(e.hp<=0){e.plan=null;return}
  e.plan.d+=dmg*(schwach?1.5:1);if(e.plan.d>=e.plan.max)planBruch(e);
}
// Unter den Füßen des Gegners: rotes Ausrufezeichen und der Balken zum Unterbrechen.
// Name und Ziel des Angriffs stehen im Textfeld oben (planText), dort sind sie auch auf dem Handy lesbar.
function planBild(e,x,y){
  const p=e.plan;if(!p||e.hp<=0||B.lbk)return;
  const w=e.s>1?44:32,X=Math.round(Math.max(12,x+e.s*12-w/2)),Y=Math.round(y+e.s*32+3),hell=now%500<250;
  g.fillStyle='#1a0c14';g.fillRect(X-9,Y-3,8,11);g.fillStyle=hell?'#ff6a5a':'#c03a3a';g.fillRect(X-8,Y-2,6,9);g.fillStyle='#ffffff';g.fillRect(X-6,Y-1,2,4);g.fillRect(X-6,Y+4,2,2);
  g.fillStyle='#1a0c14';g.fillRect(X-1,Y-1,w+2,7);g.fillStyle='#4a2030';g.fillRect(X,Y,w,5);
  const v=Math.round(w*Math.min(1,p.d/p.max));g.fillStyle='#6ab8ff';g.fillRect(X,Y,v,5);g.fillStyle='#c8e8ff';g.fillRect(X,Y,v,1);
}
// Zeichen am Helden, dem der Angriff gilt
function planMarke(m,x,y){
  if(m.hp<=0||B.lbk||!B.en.some(e=>e.plan&&e.hp>0&&(e.plan.f.a==='alle'||e.plan.t===m)))return;
  const k=Math.floor(now/220)%2,X=Math.round(x+11),Y=Math.round(y-13-k);
  g.fillStyle='#1a0c14';g.fillRect(X-1,Y-1,4,10);g.fillStyle='#ff5a4a';g.fillRect(X,Y,2,5);g.fillRect(X,Y+6,2,2);
}
const planText=()=>{const e=B&&B.en.find(x=>x.plan&&x.hp>0);return e?`Achtung: ${eName(e)} bereitet „${fName(e,e.plan.f)}“ vor. ${e.plan.f.el?`Element: ${tr(ELN[e.plan.f.el])}. `:''}Ziel: ${planZiel(e.plan)}`:''};

/* ---------- Bilder ---------- */
function fBild(k,m,c){
  const[x,y]=pC(m),[fx_,fy]=pF(m),c0=c[0];
  if(k==='klaue')fxClaw(x,y,c0);
  else if(k==='hieb')fxSlash(x,y,c0,true);
  else if(k==='wucht'||k==='beben'){fxImpact(x,y+(k==='beben'?12:4),c0,true);fxDust(fx_,fy)}
  else if(k==='dorn')fxThorns(fx_,fy,c0);
  else if(k==='saeule')fxPillar(x,y+10,c0,14);
  else if(k==='haende')fxHands(fx_,fy-2);
  else if(k==='runen')fxRunes(fx_,fy-4,c0);
  else if(k==='eis')fxStar(x,y,1,'#cff0ff');
  burst(x,y,16,[...c,'#ffffff'],{vmax:k==='feuer'?120:90,g:k==='feuer'?-50:k==='netz'?40:60});
}
// Bild für die ganze Szene, bevor es trifft
async function fSzene(k,e,c,ziele){
  if(k==='flut')B.eff.push({t0:T0(),ms:900,draw(q){g.save();g.globalAlpha=.5*(1-q);g.fillStyle='#4a9ad8';g.fillRect(0,H*(1-q*.8),W,H);g.restore()}});
  else if(k==='nebel')fxFog(c[0],1200);
  else if(k==='finster'){fxEclipse();await sleep(600)}
  else if(k==='noten'){for(const m of ziele)fxNotes(eC(e),pC(m),c[0],3,900);await sleep(750)}
  else if(k==='welle'){const[x,y]=eC(e);fxWave(x,y,c[0],1);shake(3,300)}
  else if(k==='feuer')B.flashAll=T0()+120;
  else if(k==='beben')shake(10,600);
}

/* ---------- Ausführen ---------- */
const E_BUF={atk:['Angriff ↑','#ff9a6a'],def:['Abwehr ↑','#c0d8ff']},H_BUF={schwach:['Angriff ↓','#d0c0ff'],mark:['Schutzlos','#ffb060']};
const STAERKUNG=['atk','def','quell','nacht'];
function eBuf(e,b){const[x,y]=eC(e);setBuf(e,b[0],b[1]);fxRing(x,y,E_BUF[b[0]][1]);fx(x,y-e.s*10-8,...E_BUF[b[0]])}
function eHeil(e,v,c){v=Math.min(e.mhp-e.hp,Math.round(v));if(v<=0)return;const[x,y]=eC(e);e.hp+=v;fxHeal(x,y,c);fx(x,y-10,'+'+v,'#9fff9f');sfx('heal');updPanel()}
// Schaden eines Treffers; angekündigte Angriffe lassen sich viel besser abwehren
function fSchaden(e,f,m){
  let d,c=false;if(f.mag)d=magi(e,m,f.m);else({d,c}=phys(e,m,f.m));
  // Angekündigte Angriffe sind stark genug: kein Volltreffer obendrauf
  if(f.gross&&c){d=Math.max(1,Math.round(d/1.5));c=false}
  if(f.gross&&m.guard&&d>0){d=Math.max(1,Math.round(d*PLAN_ABWEHR));const[x,y]=pC(m);fx(x,y-24,'Abgewehrt','#8ac8ff')}
  return{d,c};
}
// Zustände und Schwächungen; wer einen angekündigten Angriff abwehrt, bleibt davon verschont
function fFolgen(e,f,m){
  if(m.hp<=0||f.gross&&m.guard)return;const[x,y]=pC(m);
  if(f.weg&&m.buf){let n=0;for(const k of STAERKUNG)if(m.buf[k]){delete m.buf[k];n=1}if(n)fx(x,y-30,'Stärkung weg','#d0c0ff')}
  if(f.b){setBuf(m,f.b[0],f.b[1]);fx(x,y-20,...H_BUF[f.b[0]])}
  if(f.st){if(Math.random()<f.st[1])addSt(m,f.st[0],f.st[2],0);else if(f.a==='stat')fx(x,y-20,'Wirkt nicht','#b0b0c0')}
  if(f.mp&&m.mp>0){const v=Math.min(m.mp,f.mp+Math.round(e.lv*.3));m.mp-=v;fx(x,y-24,'-'+v+' MP','#9fd0ff');updPanel()}
}
function fTreffer(e,f,m){
  const{d,c}=fSchaden(e,f,m);hurt(m,d,0,{heavy:f.m>1.4||f.gross,crit:c});if(!d)return;
  fFolgen(e,f,m);
  if(f.sauge)eHeil(e,d*f.sauge,'#ff6a7a');
  // Gestohlenes Gold gibt es nach dem Sieg zurück (winBattle)
  if(f.raub){const v=Math.min(S.gold,Math.round((8+e.lv*3)*f.raub));if(v>0){S.gold-=v;e.beute=(e.beute||0)+v;const[x,y]=pC(m);fx(x,y-24,`-${v} G`,'#ffe07a')}}
}
async function alleKo(){for(const m of B.pa)if(m.hp<=0&&!m.koMsg){m.koMsg=1;await bmsg(`${m.n} geht zu Boden!`,600)}}
const FA={
  async hieb(e,f,t,c){const j=f.sprung===2?34:f.sprung?14:6;
    await lungeE(e,t,async()=>{for(let i=0;i<(f.mal||1);i++){if(t.hp<=0)break;fBild(f.fx,t,c);if(f.gross)shake(7,360);fTreffer(e,f,t);if(f.mal)await sleep(150)}},{jump:j,slow:f.gross})},
  async wurf(e,f,t,c){await castE(e,c[0]);
    for(let i=0;i<(f.mal||1);i++){if(t.hp<=0)break;if(f.fx==='finster')await fSzene('finster',e,c,[t]);else if(f.fx!=='dorn'&&f.fx!=='haende')await fxOrb(eC(e),pC(t),c[0],380,f.gross?8:5);
      fBild(f.fx,t,c);if(f.gross){shake(8,400);B.flashAll=T0()+90}fTreffer(e,f,t)}await sleep(420)},
  async alle(e,f,t,c){await castE(e,c[0]);const ziele=alivePa();await fSzene(f.fx,e,c,ziele);
    for(const m of ziele)fBild(f.fx,m,c);if(f.gross){shake(8,500);B.flashAll=T0()+120}await sleep(260);
    for(const m of ziele)if(m.hp>0){fTreffer(e,f,m);if(!f.gross)await sleep(70)}await sleep(450)},
  async stat(e,f,t,c){await castE(e,c[0]);const ziele=f.alle?alivePa():[t];await fSzene(f.fx,e,c,ziele);
    for(const m of ziele){fBild(f.fx,m,c);fFolgen(e,f,m);await sleep(80)}await sleep(420)},
  async selbst(e,f,t,c){await castE(e,c[0]);await fSzene(f.fx,e,c,[]);for(const q of f.freunde?aliveEn():[e]){eBuf(q,f.b);await sleep(80)}
    if(f.angst)for(const m of alivePa())if(Math.random()<f.angst){setBuf(m,'schwach',2);const[x,y]=pC(m);fx(x,y-20,'Angst','#d0c0ff')}await sleep(420)},
  async heil(e,f,t,c){await castE(e,c[0]);
    const ziele=f.freunde?aliveEn():[f.eigen?e:aliveEn().sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp)[0]];for(const q of ziele)eHeil(q,q.mhp*f.h,c[0]);await sleep(600)},
  async ruf(e,f,t,c){await castE(e,c[0]);
    const n=helferPlatz(mkEnemy(pick(f.wer),B.en.length%4,4));n.gerufen=1;B.en.push(n);bes(n.id).s=1;const[x,y]=eC(n);burst(x,y,24,[...c,'#ffffff'],{vmax:90});updPanel();await sleep(300);await bmsg(`${eName(n)} kommt dazu!`,650)}
};
const verletzt=(q,k)=>q.hp<q.mhp*k;
function fKann(e,f){
  if(f.ph&&(e.ph||1)<f.ph)return false;
  if(f.max&&((e.fN||{})[f.n[0]]||0)>=f.max)return false;
  // Gerufene rufen selbst niemanden, sonst wird der Kampf endlos
  if(f.a==='ruf')return !e.gerufen&&aliveEn().length<(e.d.boss?3:4);
  if(f.a==='heil')return f.eigen?verletzt(e,.6):aliveEn().some(q=>verletzt(q,.65));
  if(f.a==='selbst')return !(e.buf&&e.buf[f.b[0]])&&(!f.freunde||e.d.boss||aliveEn().length>1);
  if(f.weg)return alivePa().some(m=>m.buf&&STAERKUNG.some(k=>m.buf[k]));
  if(f.a==='stat'&&f.st)return alivePa().some(m=>!(m.sts&&m.sts[f.st[0]]));
  if(f.a==='stat'&&f.b)return alivePa().some(m=>!(m.buf&&m.buf[f.b[0]]));
  if(f.raub)return S.gold>0;
  if(f.rudel)return aliveEn().length>1;
  return true;
}
const fWahl=l=>{let r=Math.random()*l.reduce((a,f)=>a+(f.g||1),0);for(const f of l)if((r-=f.g||1)<=0)return f;return l[l.length-1]};
// Wer nur einen Zustand verteilt, sucht sich jemanden, der ihn noch nicht hat
function fZiel(f){
  const al=alivePa();let l=al;
  if(f.weg)l=al.filter(m=>m.buf&&STAERKUNG.some(k=>m.buf[k]));else if(f.a==='stat'&&f.st)l=al.filter(m=>!(m.sts&&m.sts[f.st[0]]));else if(f.a==='stat'&&f.b)l=al.filter(m=>!(m.buf&&m.buf[f.b[0]]));
  return pick(l.length?l:al);
}
async function fMach(e,f,t){
  e.fN=e.fN||{};e.fN[f.n[0]]=(e.fN[f.n[0]]||0)+1;const b=bes(e.id);b.f=b.f||{};b.f[f.n[0]]=1;
  note(`${eName(e)}: ${fName(e,f)}!`);const bild=bossBild(e,f);if(bild)await bossZeig(e,f,t,bild);else await FA[f.a](e,f,t,f.c||['#ff9a9a']);quiet();await alleKo();
}
async function angriffE(e,t){
  const{d,c}=phys(e,t,1);note(`${eName(e)} greift ${t.n} an.`);
  await lungeE(e,t,async()=>{const[x,y]=pC(t);if(e.lk&&e.lk.dog)fxClaw(x,y,'#ff6a6a');else fxSlash(x,y,'#ff9a9a',c);hurt(t,d,0,{crit:c})},{jump:e.lk&&e.lk.dog?14:5});
  if(c)await bmsg('Volltreffer!',500);quiet();await alleKo();
}
async function planTipp(){
  if(S.flags.planTipp)return;S.flags.planTipp=1;
  await bmsg('Ein starker Angriff kündigt sich an! Er kommt in der nächsten Runde. Geh in Abwehr, heile vorher oder unterbrich ihn.',4200);
  await bmsg('Genug Schaden füllt den Balken unter dem Gegner und bricht den Angriff ab. Seine Schwäche zählt mehr, Schlaf wirkt sofort.',4200);
}
async function enemyTurn(e){
  const al=alivePa();if(!al.length)return;const boss=e.d.boss?1:0;
  // Nach der dritten Strophe des Wiegenlieds greift die Mondlose nur noch einfach an (js/mutter.js)
  if(e.sanft){planWeg(e);return angriffE(e,pick(al))}
  if(e.plan&&B.runde>e.plan.r){const{f,t}=e.plan;planWeg(e);return fMach(e,f,t.hp>0&&B.pa.includes(t)?t:pick(al))}
  const L=(FAEH[e.id]||[]).filter(f=>fKann(e,f)),gross=L.filter(f=>f.gross),klein=L.filter(f=>!f.gross);
  // Höchstens ein Gegner holt gleichzeitig aus. Bosse zeigen ihren starken Angriff spätestens in Runde 3.
  if(gross.length&&B.runde>=PLAN_ERST&&B.runde>=(e.planAb||0)&&!B.en.some(q=>q.plan&&q.hp>0)&&(Math.random()<PLAN_CH[boss]*GRAD_CH[S.diff??1]||boss&&!e.planAb&&B.runde>PLAN_ERST)){
    const f=fWahl(gross),t=pick(al);planStart(e,f,t);sfx('blip');const[x,y]=eC(e);fxCircle(x,eF(e)[1],'#ff5a4a',900);updPanel();
    await bmsg(eName(e)+' '+(f.v?f.v[0]:f.a==='hieb'?'holt weit aus.':'sammelt Kraft.'),1300);return planTipp();
  }
  if(klein.length&&Math.random()<KOENNEN_CH[boss]*GRAD_CH[S.diff??1]){const f=fWahl(klein);return fMach(e,f,fZiel(f))}
  return angriffE(e,pick(al));
}
