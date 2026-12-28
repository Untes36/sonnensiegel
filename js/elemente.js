// Sunseal · Elemente: wer wogegen schwach oder geschützt ist, für Gegner, Helden und alle Angriffe
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach vampir.js, vor start.js).
// Sechs Elemente: feuer, eis (auch Wasser), blitz (auch Wind), natur (auch Erde und Gift), licht, dunkel.
// Neuer Gegner: Zeile in EL_GEGNER. Neue Technik: el in SK oder Eintrag in EL_TECHNIK. Neuer Held: Zeile in EL_HELD.
// Neuer Angriff eines Gegners: el in FAEH, sonst gilt EL_ANGRIFF (nach Namen), sonst EL_BILD (nach Bild).

Object.assign(ELN,{blitz:'Blitz',natur:'Natur',dunkel:'Dunkelheit'});
Object.assign(ELC,{blitz:'#c8b0ff',natur:'#a8e07a',dunkel:'#b088f0'});

/* ---------- Gegner: [schwach gegen, geschützt vor] ---------- */
const EL_GEGNER={
 hznamenlos:['licht','eis'],hzglaeubiger:['licht feuer','dunkel'],// Pfandhaus im Irrmoor
  // Weidenau, Wachturm und das Umland
  hund:['feuer'],laeufer:['licht'],laeuferin:['eis natur'],grau:['licht','dunkel'],dorn:['feuer','natur'],horn:['eis','natur'],
  hirte:['feuer blitz','dunkel'],hexe:['eis licht','natur'],lyra:['natur','licht eis'],
  bandit:['natur'],banditin:['dunkel'],raeuber:['blitz'],jost:['licht','dunkel'],
  kraehe:['blitz','dunkel'],kraehenkoenigin:['blitz feuer','dunkel'],schleim:['feuer','natur'],spinne:['eis','natur'],flatter:['blitz','dunkel'],
  // Kessel, Kerker, Hafen
  aschhund:['eis','feuer'],aschwurm:['eis','feuer'],skelett:['licht','dunkel'],
  ratte:['feuer'],gefangen:['blitz','eis'],fluester:['natur','dunkel'],koloss:['blitz eis','feuer'],
  netz:['blitz'],gischt:['blitz','eis'],salz:['natur','eis'],hauke:['blitz feuer','eis'],krabbe:['blitz','eis'],
  sirene:['blitz','eis'],sirenep:['dunkel','licht eis'],sirenem:['licht blitz','dunkel eis'],
  // Gebietsgegner (gebietsgegner.js)
  scheuche:['feuer','natur'],rostwache:['blitz','dunkel'],glutgeist:['eis','feuer'],eisgeist:['feuer blitz','eis'],moorhexe:['licht','natur'],nebeleule:['blitz','dunkel'],alraune:['eis','natur'],
  fangbluete:['feuer','natur'],buchbeisser:['feuer','dunkel'],eisenjungfrau:['blitz','eis'],kristallskorpion:['dunkel','licht feuer'],grabwicht:['licht','dunkel eis'],grottenolm:['blitz','eis'],marmorengel:['dunkel natur','licht'],
  // Pass, Moor, Wald
  pilz:['feuer','natur'],kerze:['dunkel','feuer'],schnee:['feuer','eis'],frostwolf:['feuer','eis'],frosttroll:['feuer','eis'],gunnar:['feuer blitz','eis'],
  harpyie:['eis','blitz'],golem:['natur','feuer'],wyrm:['eis','feuer'],
  moorleiche:['licht','natur'],sumpfhexe:['blitz','natur'],irrlicht2:['dunkel','licht'],bertold:['feuer licht','natur'],kroete:['blitz','natur'],schlick:['eis','natur'],
  schrat:['feuer','natur'],wurzler:['feuer','natur'],
  // Archiv, Mine, Klamm, Gräber, Turm, Arena
  tinte:['licht','dunkel'],archivar:['feuer','dunkel'],minenwyrm:['eis','feuer'],steinwaechter:['natur','feuer'],huegelkoenig:['licht','dunkel'],dornmutter:['feuer','natur'],
  sternkoloss:['dunkel natur','feuer'],sturmkoenigin:['natur','blitz'],arenawyrm:['eis blitz','feuer'],urdrache:['eis','feuer'],
  // Nacht
  schatten:['licht','dunkel'],nachtmahr:['licht','dunkel eis'],schattenhund:['licht','dunkel'],schattenreiter:['licht feuer','dunkel eis'],rittmeister:['licht feuer','dunkel eis'],knochenbanner:['licht','dunkel eis'],
  werwolf:['feuer'],werwolfalt:['feuer','natur'],halbwolf:['feuer'],halbwoelfin:['eis'],vampir:['licht feuer','dunkel'],vampirin:['licht','dunkel eis'],
  rwblut:['feuer','dunkel'],rwbleich:['feuer','eis'],rwkette:['blitz'],
  // Orden, Krone, Dämmerung
  ritter:['blitz','licht'],inquis:['dunkel eis','feuer'],waechter:['natur','licht'],kritter:['blitz'],veit:['blitz','licht'],kasimir:['dunkel eis','licht feuer'],benedikt:['dunkel','licht'],
  wolfsritter:['blitz'],wolfsritterin:['natur'],kriegswolf:['feuer'],wulfhart:['blitz feuer'],magnus:['dunkel blitz','licht'],aurelian:['natur blitz','licht'],
  kultist:['licht','dunkel'],kultistin:['licht','dunkel'],ignacius:['licht','dunkel'],tarek:['eis','feuer'],mondlose:['licht','eis'],
  // Kapitel der Gefährten, Aufstand
  gkecho:['blitz','eis'],runhild:['natur'],grimbald:['dunkel'],balduin:['blitz'],heimweh:['feuer','eis'],
  hungerschatten:['natur'],fackelgeist:['eis','feuer'],kellerratte:['eis'],rattenkoenig:['eis feuer','natur'],schattenpaar:['licht','feuer'],hungerkoenigin:['natur licht','dunkel'],torhauptmann:['blitz'],
  // Kopfgeld
  kgkeiler:['feuer','natur'],kgfaehr:['blitz','eis'],kgghul:['licht','dunkel'],kgwurm:['feuer','eis'],kgsack:['licht','dunkel'],kghirsch:['feuer','natur licht'],kgjaegerin:['natur','dunkel'],
  // Wächter
  wvesper:['licht','dunkel'],wilvar:['dunkel','licht'],wlinnar:['feuer','natur'],wmarun:['blitz','eis'],wodrun:['eis','natur feuer'],wysmera:['eis','feuer'],wrhovan:['feuer','natur'],
  // Geheime Bosse
  adalbert:['licht','dunkel'],gbglocke:['blitz licht','eis'],gbstern:['natur dunkel','licht blitz'],gbspiegel:['licht','dunkel eis'],
  // Geister früherer Helden
  ehwalram:['dunkel natur','licht'],
  // Jägergilden
  silberjaeger:['natur','licht'],silberjaegerin:['dunkel','licht'],silberveteran:['natur'],silbermeisterin:['dunkel','licht'],
  vampirjaeger:['dunkel'],vampirjaegerin:['eis','natur'],vampirveteran:['blitz'],vampirmeister:['dunkel','licht']
};
const elListe=s=>s?s.split(' '):[];
for(const id in EL_GEGNER){const d=EN[id],[wk,rs]=EL_GEGNER[id];if(d){d.wk=elListe(wk);d.rs=elListe(rs)}}
for(const id in EN)for(const a of['wk','rs'])if(typeof EN[id][a]==='string')EN[id][a]=elListe(EN[id][a]);// wk:'eis' direkt am Gegner geht auch

/* ---------- Helden ---------- */
const EL_HELD={
  kael:['dunkel','licht'],lyra:['natur','eis'],brann:['eis','feuer'],morla:['licht','dunkel'],ivette:['feuer','licht'],sigrun:['dunkel','blitz'],
  cassian:['blitz','natur'],wolf:['feuer','dunkel'],serana:['licht','dunkel'],tarek:['eis','feuer'],hasel:['feuer','natur'],levin:['dunkel','licht'],
  // Kael trägt, wozu er gehört: Fraktion und Gestalt gehen vor
  kreis:['feuer','natur'],daemmerung:['licht','dunkel'],halbwolf:['feuer','eis'],vampir:['licht feuer','dunkel']
};
const EL_HELD_SW=1.3,EL_HELD_RS=.7;// Schaden an Helden bei Schwäche und Schutz
const elHeldId=m=>m.id!=='kael'?m.id:m.wolfG?'halbwolf':m.vampG?'vampir':kunstVon(m)||'kael';
const elHeld=m=>(EL_HELD[elHeldId(m)]||[]).map(elListe);

/* ---------- Angriffe der Helden ---------- */
const EL_TECHNIK={
  blitz:'sturm donnerhieb kettenblitz himmelsspeer',
  natur:'erdstoss giftklinge giftnebel irrlichter dornenfessel rankenhieb dornensturm wurzelspeer waldzorn hornissen hirschruf',
  dunkel:'fluch mondfluch seelenraub rabenschwarm schattenhieb schattenflut mondspeer mondsichel schwarzmond schattenbild sichelregen hinterhalt schattenschritt nachtjagd schemenlauf schattenhatz blutbiss fledermaus blutlanze blutnebel rotestunde',
  feuer:'kesselschwur',licht:'scherbentanz'
};
for(const el in EL_TECHNIK)for(const k of elListe(EL_TECHNIK[el]))if(SK[k])SK[k].el=el;
const EL_ULTIMATE={kael:'licht',cassian:'licht',morla:'feuer',weltenbaum:'natur',ewigenacht:'dunkel',vampir:'dunkel',brann:'natur',sigrun:'blitz',hasel:'natur'};
// Solange ein Held handelt, trägt jeder Treffer das Element seiner Technik, außer der Treffer nennt ein eigenes
let EL_JETZT;
{const alt=doCmd;doCmd=async function(u,c){
  const vor=EL_JETZT;EL_JETZT=!c||u.wm?undefined:c.type==='sk'?SK[c.k].el:c.type==='lb'?EL_ULTIMATE[lbId(u)]:undefined;
  try{return await alt(u,c)}finally{EL_JETZT=vor}}}
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(EL_JETZT&&isEnemy&&!o.poison&&!('el' in o))o={...o,el:EL_JETZT};
  return alt(t,dmg,isEnemy,o)}}
// Die Wächter schlagen mit ihrem eigenen Element zu, wenn die Kunst kein anderes nennt
const EL_WAECHTER={vesper:'dunkel',linnar:'natur',aelis:'blitz',odrun:'natur',marun:'eis',ysmera:'dunkel',rhovan:'natur'},EL_KUNST={tagschwinge:'feuer'};
{const alt=waSchaden;waSchaden=(u,t,f,o={})=>alt(u,t,f,{...o,el:o.el||EL_WAECHTER[u.wm]})}

/* ---------- Angriffe der Gegner ---------- */
const EL_BILD={eis:'eis',flut:'eis',feuer:'feuer',finster:'dunkel',haende:'dunkel',dorn:'natur',beben:'natur',saeule:'licht'};
const EL_ANGRIFF={
  feuer:['Hexenfeuer','Grüne Flamme','Glutbiss','Ätzende Asche','Läuterndes Feuer','Brandmal','Glutschlag','Urfeuer','Neuer Morgen','Tagschwinge'],
  eis:['Salzgischt','Schneegestöber','Frostbiss','Eiskeule','Kältehauch','Nasser Griff','Frostfang','Weißes Heulen','Eisfaust'],
  blitz:['Zepterblitz','Auge des Sturms','Orkan','Windklinge','Federsturm','Flügelsturm','Sturzflug'],
  natur:['Modersporen','Schlammwurf','Sumpfgift','Faulgas','Giftspeichel','Säurespritzer','Giftschlamm','Einsaugen','Giftbiss','Rattenbiss','Griff aus dem Moor','Felsschlag','Felsfaust','Steinschlag','Felsbrocken','Kometenfaust','Moorgas','Hundert Sommer','Wurzelpranke','Bergstoß','Die letzte Wacht','Knoblauchsud'],
  licht:['Gleißender Schein','Blick ins Siegel','Heilige Kette','Irrlichter','Splitterregen','Sonnenpranke','Silberstaub','Silbermond','Spiegelblitz','Spiegelscherben','Tagesanbruch'],
  dunkel:['Schattenbiss','Schattenkrallen','Schattenhieb','Dunkler Fluch','Faulender Hauch','Dunkle Harpune','Tintenspritzer','Wortfresser','Fluch der Feder','Vergessene Namen','Nachtsplitter','Finsternis','Traumfresser','Rauchbiss','Bannerfluch','Speer der Nacht','Blutbiss','Fledermausschwarm','Schwarzes Glas','Stimme verschlucken','Grabeslicht','Schwarzer Pfeil','Seelenstaub','Schwingen der Nacht','Nachtschwinge','Mondriss'],
  '':['Bauchplatscher']
};
{const nach={};for(const el in EL_ANGRIFF)for(const n of EL_ANGRIFF[el])nach[n]=el;
  for(const l of new Set(Object.values(FAEH)))for(const f of l)if(f.el===undefined&&f.m)f.el=(nach[f.n[0]]??EL_BILD[f.fx])||undefined}
// Schwäche und Schutz des getroffenen Helden
{const alt=fSchaden;fSchaden=function(e,f,m){
  const r=alt(e,f,m);if(!f.el||m.wm||r.d<=0)return r;
  const[sw,st]=elHeld(m);if(!sw)return r;
  const s=sw.includes(f.el);if(!s&&!st.includes(f.el))return r;
  const[x,y]=pC(m);fx(x,y-36,s?'Schwäche!':'Widerstand',s?ELC[f.el]:'#b0b0c0');
  return{...r,d:Math.max(1,Math.round(r.d*(s?EL_HELD_SW:EL_HELD_RS)))}}}

/* ---------- Wurfgegenstände: So kommt jede Gruppe an jedes Element ---------- */
Object.assign(IT,{
  blitzgl:{n:'Gewitterglas',p:30,d:'Blitzschaden an einem Gegner.',en:1,el:'blitz',city:1},
  dornsa:{n:'Dornensamen',p:30,d:'Naturschaden an einem Gegner.',en:1,el:'natur',city:1},
  nachtst:{n:'Nachtstaub',p:30,d:'Dunkelschaden an einem Gegner.',en:1,el:'dunkel',city:1}
});

/* ---------- Anzeige ---------- */
const elText=l=>l&&l.length?l.map(e=>tr(ELN[e])).join(', '):tr('keine');
// Symbole, 9x9 Punkte: Flamme, Eiskristall, Blitz, Blatt, Sonne, Mond. Neues Element: Muster in EL_MUSTER, Farben [Grund, hell, dunkel]
const EL_MUSTER={
  feuer:['....h....','...hh....','...hhh...','..hhhh.h.','.hhhhhhh.','.hhwwhhh.','.hwwwwhh.','.hhwwwh..','..hhhh...'],
  eis:['....h....','.h..h..h.','..h.h.h..','...hwh...','hhhwwwhhh','...hwh...','..h.h.h..','.h..h..h.','....h....'],
  blitz:['.....hhh.','....hhh..','...hhh...','..hhhhhh.','....hhh..','...hhw...','..hhw....','..hw.....','..h......'],
  natur:['......hhh','...hhhhhh','..hhhhwhh','.hhhhwhh.','.hhhwhhh.','.hhwhhh..','.hwhhh...','.wh......','w........'],
  licht:['....h....','.h.....h.','...hhh...','..hwwwh..','h.hwwwh.h','..hwwwh..','...hhh...','.h.....h.','....h....'],
  dunkel:['...hhh...','..hhh....','.hhh.....','.hhh.....','.hhh.....','.hhhh...h','..hhhhhh.','...hhhh..','.........']
},EL_FARBE={feuer:['#a82410','#ffb050'],eis:['#1a5aa8','#a8e8ff'],blitz:['#5a3aa8','#ffe860'],natur:['#1e6a2a','#a8f078'],licht:['#a87410','#ffe890'],dunkel:['#2a1048','#c898ff']},elUrl={};
function elSymbol(e){
  if(elUrl[e])return elUrl[e];
  const c=document.createElement('canvas');c.width=c.height=13;const x=c.getContext('2d'),[gr,h]=EL_FARBE[e];
  x.fillStyle=h;x.fillRect(1,0,11,13);x.fillRect(0,1,13,11);x.fillStyle=gr;x.fillRect(1,1,11,11);
  EL_MUSTER[e].forEach((z,j)=>{for(let i=0;i<9;i++)if(z[i]!=='.'){x.fillStyle=z[i]==='w'?'#ffffff':h;x.fillRect(i+2,j+2,1,1)}});
  return elUrl[e]=c.toDataURL();
}
// Symbol vor einem Menüpunkt; ohne Element bleibt der Platz frei, damit die Namen untereinander stehen
const elBild=e=>e?`<img class="elsym" src="${elSymbol(e)}" alt="${esc(tr(ELN[e]))}" title="${esc(tr(ELN[e]))}">`:'<i class="elsym"></i>';
const elWort=e=>`${elBild(e)}<b style="color:${ELC[e]}">${esc(tr(ELN[e]))}</b>`;
// Zeile im Status-Menü
function elZeile(m){
  const[sw,st]=elHeld(m);if(!sw)return'';
  const f=l=>l.map(e=>elWort(e)).join(', ');
  return`<p><span>Geschützt vor:</span> ${f(st)} · <span>Anfällig für:</span> ${f(sw)}</p>`}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{'Blitz':'Lightning','Natur':'Nature','Dunkelheit':'Darkness','Widerstand:':'Resistance:','Geschützt vor:':'Resists:','Anfällig für:':'Weak to:',
  'Gewitterglas':'Storm Jar','Dornensamen':'Thorn Seeds','Nachtstaub':'Night Dust',
  'Blitzschaden an einem Gegner.':'Lightning damage to one enemy.','Naturschaden an einem Gegner.':'Nature damage to one enemy.','Dunkelschaden an einem Gegner.':'Dark damage to one enemy.'});
fRegel('Achtung: {0} bereitet „{1}“ vor. Element: {3}. Ziel: {2}','Watch out: {0} is preparing “{1}”. Element: {3}. Target: {2}');
