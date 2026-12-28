// Sunseal · Kaels Tagebuch, Rückblenden, neue Begleiter-Aufgaben, Speicherstand-Vorschau
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach story.js, vor start.js).

/* ---------- Kaels Tagebuch ----------
   Einträge entstehen von selbst, sobald ein Abschnitt der Geschichte geschafft ist.
   Wie Kael schreibt, hängt von den Rissen im Siegel ab, als er schrieb: 0 = sicher, 1 = unruhig, 2 = zweifelnd.
   Hat das Siegel später mehr Risse (oder ist es abgelegt), steht neben alten Einträgen eine Randnotiz. */
const tbStufe=()=>!S.seal?3:riss()>=13?2:riss()>=6?1:0;
const TB=[
 {k:'aufbruch',w:f=>f.intro||f.koenig,n:'Der Auftrag',t:[
  'Heute hat Hohepriester Aurelian mein altes Novizensiegel zum Sonnensiegel geweiht. Es ist warm wie eine Hand auf der Brust. Durch das Siegel sehe ich die Schatten, wie sie wirklich sind. Ich werde die Grenzlande reinigen.',
  'Aurelian hat mir das Sonnensiegel angelegt. Er sagt, es zeigt die Wahrheit. Ich schreibe das auf, damit ich es nicht vergesse.',
  'Ich schreibe diesen ersten Eintrag spät. Aurelian hat mir das Siegel angelegt und gesagt, es zeige die Wahrheit. Damals habe ich ihm geglaubt.'],
  r:'Warm wie eine Hand. Wessen Hand?'},
 {k:'koenig',w:f=>f.koenig,n:'Der Sonnenkönig',t:[
  'König Severus hat mit mir gesprochen. Mein Vater hat das Siegel auch getragen, bevor er gefallen ist. Das hatte mir nie jemand gesagt. Ich bin stolz.',
  'König Severus sagt, mein Vater habe das Siegel getragen. Er lächelte dabei, als wüsste er mehr. Ich habe nicht gefragt.',
  'Severus sprach von meinem Vater wie von einem Werkzeug, das gut funktioniert hat. Warum fällt mir das erst jetzt auf?'],
  r:'Er hat nicht gesagt, mein Vater war tapfer. Er meinte: nützlich.'},
 {k:'wacht',w:f=>f.wacht,n:'Der Wachturm',t:[
  'Die Krähen sind vertrieben, das Signalfeuer brennt. Hauptmann Rudger ist ein guter Mann. Die Grenze ist sicher.',
  'Das Signalfeuer brennt. Im Logbuch des Turms standen Zahlen. Rudger sagt, es seien Schatten. Es sah aus wie eine Liste mit Namen.',
  'Im Logbuch standen Flüchtlinge, keine Schatten. Rudger hat weggesehen, als ich es gelesen habe. Ich auch.'],
  r:'Das Feuer war keine Warnung. Es war ein Zeichen für die Jäger.'},
 {k:'jost',w:f=>f.jost,n:'Der Schwarze Jost',t:[
  'Jost ist vertrieben. Ein Räuber, der vom Elend anderer lebt. Cassian hat tapfer gekämpft. Ich glaube, wir werden Freunde.',
  'Jost sagt, er jage Ordensleute, weil wir Bauern jagen. Ein Räuber lügt. Trotzdem geht mir der Satz nicht aus dem Kopf.',
  'Jost hat Hungrige gefüttert, und wir haben ihn dafür gejagt. Cassian war so stolz auf mich.'],
  r:'Wer hat hier eigentlich wen beraubt?'},
 {k:'weidenau',w:f=>f.hirte,n:'Weidenau',t:[
  'Weidenau ist gereinigt. Die Schatten waren zahlreich, der Schattenhirte war stark. Das Siegel hat nicht einmal geflackert. Das Licht hat gesiegt.',
  'Weidenau ist gereinigt. Der Hirte trug einen Brief bei sich. Ich habe ihn eingesteckt und nicht gelesen. Warum trägt ein Schatten einen Brief?',
  'In Weidenau gab es Wiegenlieder, Puppen und einen Brief an eine Mutter. Ich habe alles eingesteckt. Ich weiß nicht, was ich damit beweisen will.'],
  r:'Jorin. Er hieß Jorin.'},
 {k:'bericht',w:f=>f.bericht,n:'Bericht an Aurelian',t:[
  'Aurelian war zufrieden. Er nannte mich sein bestes Werkzeug. So ein Lob habe ich noch nie bekommen.',
  'Aurelian nannte mich sein bestes Werkzeug. Ein Werkzeug fragt nicht. Ich hatte trotzdem eine Frage, und ich habe sie hinuntergeschluckt.',
  'Ich habe Aurelian Bericht erstattet. Er wollte nur wissen, ob die Felder jetzt frei sind. Nicht, wer dort gestorben ist.'],
  r:'Werkzeug. Ich habe es als Lob verstanden.'},
 {k:'tarek',w:f=>f.tarek2,n:'Der Siegelbrecher',t:[
  'In Kessel hat eine Schattenklinge auf mich gewartet. Sie nennt sich Tarek und redet von einem Apfelbaum. Schatten haben gute Geschichten.',
  'Die Schattenklinge nennt sich Tarek. Sie sprach von einem Apfelbaum. Ich erinnere mich an keinen. Aber als sie es sagte, roch ich Äpfel.',
  'Tarek kennt mich. Von früher, von einem Hof hinter einer Kaserne. Warum habe ich das vergessen?'],
  r:'Die Äpfel waren sauer. Er hat trotzdem gelacht.'},
 {k:'kessel',w:f=>f.kessel,n:'Kessel',t:[
  'Kessel ist eine alte Ruine. Brann war den ganzen Tag still. Damals hat der Orden den Süden von Schatten befreit, und Brann hat es als Kind erlebt.',
  'In Kessel hing ein Ordensbanner zwischen verkohlten Balken. Schatten hissen keine Banner. Brann hat nichts gesagt. Das war schlimmer als jedes Wort.',
  'Kessel war kein Sieg. Kessel war ein Dorf. Brann war acht. Ich hätte ihn fragen sollen, wie seine Schwester hieß, statt auf das Siegel zu schauen.'],
  r:'Mira. Sie hieß Mira.'},
 {k:'grenze',w:()=>c2n()>=C2_ALLE,n:'Die Grenzgebiete',t:[
  'Die drei Grenzgebiete sind gesäubert. Die Schatten fliehen über Meer und Berge. Wir sind schneller.',
  'Die Schatten fliehen über das Meer, über den Pass, durch das Moor. Fliehende Schatten. Warum fliehen sie, wenn sie Dämonen sind?',
  'Hauke, Gunnar, Bertold. Sie alle haben andere in Sicherheit gebracht, bevor wir sie erreicht haben. Das tun keine Dämonen. Das tun Helden.'],
  r:'Ihre Namen habe ich erst nach den Kämpfen erfahren.'},
 {k:'bund',w:f=>!!f.bund,n:'Ein Schwur',b:{
  orden:'Ich habe dem Orden die Treue geschworen. Bruder Benedikt sagt, jetzt stehe ich ganz im Licht. Es fühlt sich an wie Heimkommen.',
  kreis:'Mutter Hedda hat mir Wurzelgarn um das Handgelenk gebunden. Ein Ordensritter im Alten Kreis. Aurelian würde mich dafür verbrennen.',
  daemmerung:'Ich habe für Imperia ein Ordenssiegel zerbrochen. Die Splitter waren kalt. Ich weiß nicht, ob ich die Nacht gewählt habe oder nur gegen den Tag.'},
  r:'Ein Schwur ist leicht. Danach weiterzugehen ist schwer.'},
 {k:'wald',w:f=>f.hexe,n:'Die Hexe im Nebel',t:[
  'Die Nebelhexe ist besiegt. Sie hat Gift für die Brut gekocht. Lyra ist seit dem Kampf seltsam still.',
  'Die Hexe hatte nur Kräuter in ihrem Korb. Lyra hat geweint. Ich habe gesagt, das sei der Schattenzauber. Ich weiß nicht, wen ich trösten wollte.',
  'Ilsa hat Fieber geheilt. Auch die Fieber von Ordenskindern. Lyra ist gegangen, und ich habe sie nicht aufgehalten.'],
  r:'Sie wollte nur, dass ich hinsehe.'},
 {k:'archiv',w:f=>f.archiv,n:'Das Landbuch',t:[
  'Im Archiv lag das Landbuch. Neue Siedler für das gereinigte Land. Der Orden plant gut voraus.',
  'Im Landbuch stehen die Namen der neuen Siedler. Die Dörfer darin waren schon gereinigt, bevor wir sie betreten haben. Wie kann man vorher wissen, wo Schatten sein werden?',
  'Das Landbuch ist ein Plan. Erst kommen die Siedler auf das Papier, dann kommen wir mit dem Siegel. Die Schatten waren nie der Grund.'],
  r:'Sie haben die Felder verteilt, bevor wir losgeritten sind.'},
 {k:'koloss',w:f=>f.koloss,n:'Der Kerker',t:[
  'Der Kettenkoloss ist gebannt. Ein Dämon, tief unter der Burg. Gut, dass der Orden ihn angekettet hielt.',
  'Der Koloss war angekettet. Mit Ketten aus einer Dorfschmiede. Wer kettet einen Dämon an, statt ihn zu töten?',
  'Unter der Sonnenburg hängen Menschen in Ketten. Ich habe einen von ihnen getötet. Er hat meinen Namen gerufen.'],
  r:'Ansgar. Als Kind habe ich in seiner Schmiede den Blasebalg getreten.'},
 {k:'klamm',w:f=>f.stein,n:'Die Dornenklamm',t:[
  'Der Steinwächter ist gefallen. Morgen erreichen wir die Höhle. Dort versteckt sich der Rest der Brut. Dann ist es vorbei.',
  'Morgen die Höhle. Ich schreibe nachts, weil ich nicht schlafen kann. Das Siegel ist so schwer geworden.',
  'Morgen die Höhle. Ich glaube, ich weiß, wer dort wartet. Ich weiß nicht, ob ich es sehen will.'],
  r:'Ich wusste es. Ich wusste es schon lange.'},
 {k:'hoehle',w:f=>f.endB,n:'Ohne Siegel',t:['Ich habe das Siegel abgenommen. In der Höhle waren Kinder. Nur Kinder. Mein ganzes Leben lang habe ich sie Brut genannt. Ich höre nicht mehr auf, ihre Gesichter zu sehen. Ich will es auch nicht mehr.']},
 {k:'route',w:f=>f.route,n:'Nach Aurenhall',t:['Ich gehe nach Aurenhall. Aurelian soll mir in die Augen sehen. Lyra geht neben mir. Sie hat mir nicht verziehen. Aber sie geht neben mir.']},
 // Rückblenden hinterlassen eigene Einträge
 {k:'rb1',w:()=>rbHat(1),n:'Erinnerung · {Das Holzschwert|Die Holzsense}',t:['Am Feuer kam eine Erinnerung zurück. Ein Hof hinter einer Kaserne, {ein Holzschwert|eine Holzsense}, ein Mann im roten Mantel. „{Ein Ritter sieht nicht hin. Er schlägt zu.|Wer mäht, zählt die Halme nicht.}“ Ich war vielleicht fünf.']},
 {k:'rb2',w:()=>rbHat(2),n:'Erinnerung · Saure Äpfel',t:['Ein Junge mit Sommersprossen und ich haben Äpfel gestohlen. Der Mann im roten Mantel hat nur ihn bestraft. „Ein Erbe wird nicht geschlagen.“ Ich habe mich damals geschämt. Ich schäme mich heute noch.'],
  wahr:'Ich habe gesagt, dass es meine Idee war. Es hat nichts geändert. Aber der Junge hat mich danach angegrinst.'},
 {k:'rb3',w:()=>rbHat(3),n:'Erinnerung · Durch das Siegel',t:['Der Mann ließ mich durch sein Siegel sehen. Die Wäscherin und der Junge wurden zu Schatten mit roten Augen. Ich habe geschrien. Er hat gesagt: „Gewöhn dich daran.“ Ich habe mich daran gewöhnt.']},
 {k:'rb4',w:()=>rbHat(4),n:'Erinnerung · Das Tor',t:['Die letzte Nacht auf dem Hof. Der Mann hat mich zum Tor gebracht, wo Aurelian wartete. Er hat sich nicht umgedreht. Aurelian hat mir ein kleines Siegel umgelegt, und am nächsten Morgen war alles weg. Man hat mir erzählt, er habe mich auf einem Schlachtfeld gefunden.']}
];
function tbCheck(){
  if(!S||!S.flags)return 0;S.tb=S.tb||{};let n=0;
  for(const e of TB){if(S.tb[e.k]||!e.w(S.flags))continue;
    S.tb[e.k]={l:tbStufe(),c:S.chap};if(e.b)S.tb[e.k].b=S.flags.bund;if(e.wahr&&S.flags.rbWahr)S.tb[e.k].w=1;n++}
  if(n&&mode==='walk'&&S.flags.intro)toast(n>1?`Tagebuch: ${n} neue Einträge`:'Tagebuch: neuer Eintrag');
  return n;
}
function tbText(e){const s=S.tb[e.k];if(e.b&&(e.b[s.b]||e.b.orden))return e.b[s.b]||e.b.orden;const t=e.t[Math.min(s.l,e.t.length-1)];return s.w&&e.wahr?t+' '+e.wahr:t}
// Randnotiz: nur wenn Kael heute mehr zweifelt als beim Schreiben
const tbRand=e=>e.r&&tbStufe()>S.tb[e.k].l?e.r:'';
function tbList(){return TB.filter(e=>S.tb&&S.tb[e.k])}
async function tagebuchMenu(){
  tbCheck();const L=tbList();
  if(!L.length)return say('','Das Tagebuch ist noch leer.');
  if(!S.flags.h_tb){S.flags.h_tb=1;await info(`<h3>Kaels Tagebuch</h3><p>Kael schreibt auf, was {er|sie} erlebt, so wie {er|sie} es in diesem Moment sieht. Je mehr Risse das Siegel hat, desto mehr zweifelt {er|sie} beim Schreiben.</p><p>Wenn Kael später klarer sieht, stehen neben alten Einträgen Randnotizen.</p>`)}
  let st=L.length-1;
  while(true){
    const r=await menu(L.map(e=>({l:e.n,r:tbRand(e)?'✎':''})).concat([{l:'Zurück'}]),{cls:'side tbm',title:`Tagebuch · ${L.length} Einträge`,start:st});
    if(r<0||r===L.length)return;st=r;
    const e=L[r],rd=tbRand(e);
    await info(`<div class="tbs"><h3>${esc(gT(e.n))}</h3><p class="tbk">${esc(gT(CHAP[S.tb[e.k].c]||''))}</p><p class="tbt">${esc(gT(tbText(e)))}</p>${rd?`<p class="rand">${esc(gT(rd))}</p>`:''}</div>`);
  }
}

/* ---------- Rückblenden: kurze spielbare Erinnerungen an Kaels Kindheit ----------
   Am Lagerfeuer kann Kael sich erinnern. Dann spielt man den kleinen Kael auf dem Hof hinter der Kaserne. */
const rbHat=n=>(S.rbSeen||[]).includes(n);
const RB_N={1:'{Das Holzschwert|Die Holzsense}',2:'Saure Äpfel',3:'Durch das Siegel',4:'Das Tor'};
const RB_W={1:f=>f.wacht,2:f=>f.hirte,3:f=>f.kessel||f.hexe,4:f=>f.archiv||f.koloss};
// Ohne Siegel: die drei späten Rückblenden (js/rueckblenden.js)
const rbNext=()=>{if(S.flags.route&&!S.rb)return rbSpaet();if(!S.seal||S.flags.endB||S.flags.final||S.rb)return 0;for(let n=1;n<=4;n++){if(rbHat(n))continue;return RB_W[n](S.flags)?n:0}return 0};
const MANN='Mann im roten Mantel',RB_MANN={...LK.magnus,beard:null,hair:'#d8c48a'};
const rbKnappe=()=>S.flags.tarek2||S.flags.tarek1&&!S.seal?'Tarek':'Knappe';
const RB_KNAPPE={child:1,hair:'#5a3a22',hs:'short',skin:'#e0b08a',a:{c:'#6a5a48'},legs:'#3a3028'};
MAPS.rueck={get name(){return gT(S&&S.rb===4?'Hof hinter der Kaserne · die letzte Nacht':'Hof hinter der Kaserne · vor vielen Jahren')},bg:'burg',rows:[
  "######################",
  "#.RRRR........TTT.TTT#",
  "#.HHHH.........TTTTTT#",
  "#.HDHH..........T.TT.#",
  "#..,.............F...#",
  "#..,,,,,,,,,..F....F.#",
  "#..........,.........#",
  "#..........,.........#",
  "#~~~.......,.........#",
  "#~~~.......,....F....#",
  "#..........,,,.......#",
  "#............,.......#",
  "#.F..........,....F..#",
  "#............,.......#",
  "#............,.......#",
  "######################"],exits:[]};
function rbLook(){const b=LK[S.fem?'kaela':'kael'];return{child:1,hair:b.hair,hs:S.fem?'long':'short',skin:b.skin,a:{c:'#3a5aa8'},legs:'#4a4a5a'}}
function rbEnts(){
  const n=S.rb,f=S.rbF||{},a=[];
  if(n===1){
    a.push({id:'rbm',x:8,y:6,lk:RB_MANN,talk:rb1Mann});
    if(!f.s)a.push({id:'rbs',x:5,y:9,item:1,bild:S.fem&&seHolz,talk:rb1Schwert});
    a.push({id:'rbwolf',x:10,y:7,look:'wolfjung',talk:rbWelpe});
    a.push({id:'rbp',x:16,y:7,dummy:1,talk:rb1Puppe});
  }
  if(n===2){
    a.push({id:'rbk',x:15,y:4,lk:RB_KNAPPE,talk:rb2Knappe});
    a.push({id:'rbwolf',x:13,y:5,look:'wolfjung',talk:rbWelpe});
    if(!f.a)a.push({id:'rba',x:17,y:3,item:1,talk:rb2Apfel});
    if(f.a)a.push({id:'rbm',x:11,y:7,lk:RB_MANN,talk:rb2Mann});
  }
  if(n===3){
    a.push({id:'rbm',x:4,y:9,lk:RB_MANN,talk:rb3Mann});
    a.push({id:'rbk',x:14,y:7,lk:RB_KNAPPE,shadow:!!f.sg,talk:rb3Knappe});
    a.push({id:'rbw',x:17,y:10,look:'baeuerin',shadow:!!f.sg,talk:rb3Frau});
  }
  if(n===4){
    a.push({id:'rbm',x:12,y:12,lk:RB_MANN,talk:rb4Mann});
    a.push({id:'rbau',x:13,y:14,lk:{...LK.aurel,hair:'#a8a8a8',beard:'#a8a8a8'},talk:rb4Mann});
  }
  return a;
}
function rbGoal(){
  const n=S.rb,f=S.rbF||{},t='Erinnerung: '+RB_N[n];
  if(n===1)return{map:'rueck',id:!f.m?'rbm':!f.s?'rbs':(f.h||0)<3?'rbp':'rbm',t};
  if(n===2)return{map:'rueck',id:!f.k?'rbk':!f.a?'rba':'rbm',t};
  if(n===3)return{map:'rueck',id:!f.sg?'rbm':!f.k?'rbk':'rbm',t};
  return{map:'rueck',id:'rbm',t};
}
async function rbFrage(n){
  if(riss()>0&&!(S.rbSeen||[]).length)await Nar('Seit das Siegel Risse hat, kommen nachts Bilder zurück. Von einer Zeit, an die sich Kael nie erinnern konnte.');
  const r=await ask('Kael starrt in die Flammen. Ein Bild drängt nach oben, alt und verschwommen.',['Sich erinnern','Nicht jetzt']);
  if(r!==0)return;
  S.rbRet={map:S.map,x:S.x,y:S.y,dir:S.dir};S.rb=n;S.rbF={};BGM='kloster';
  document.body.classList.add('rb');document.body.classList.toggle('rbn',n===4);
  await go('rueck',4,5);
  await Nar({1:'Ein Hof hinter einer Kaserne. Alles ist riesig. Kael ist klein, vielleicht fünf Jahre alt.',2:'Derselbe Hof, ein Sommer später. Hinter der Mauer hängen Äpfel, und ein älterer Junge winkt.',3:'Der Hof im Herbst. Der Mann im roten Mantel sitzt am Brunnen. Auf seiner Brust glänzt etwas Goldenes.',4:'Nacht. Der Hof ist still. Am Tor brennt eine einzelne Laterne.'}[n]);
  if(!S.flags.h_rb){S.flags.h_rb=1;await info('<h3>Rückblende</h3><p>Du spielst eine Erinnerung aus Kaels Kindheit. Folge dem goldenen Pfeil. Ein Menü gibt es hier nicht. Wenn die Erinnerung endet, wacht Kael am Lagerfeuer wieder auf.</p>')}
}
async function rbEnde(){
  const n=S.rb,r=S.rbRet||{map:'burg',x:13,y:7,dir:0};
  await fadeTo(1,500);
  S.rbSeen=S.rbSeen||[];if(!S.rbSeen.includes(n))S.rbSeen.push(n);
  S.rb=0;S.rbF=null;S.rbRet=null;BGM=null;document.body.classList.remove('rb','rbn');
  S.map=r.map;placePlayer(r.x,r.y);S.dir=r.dir||0;mode='walk';
  await fadeTo(0,500);
  await Nar('Das Feuer knackt. Kael ist wieder in der Gegenwart.');
  if(n===4)await K('Ich erinnere mich nicht an sein Gesicht. Nur an den roten Mantel.');
  save();tbCheck();
}
// 1 · Das Holzschwert
async function rb1Mann(){const f=S.rbF;
  if(!f.m){f.m=1;await say(MANN,'Da bist du ja. Steh gerade. Ein Ritter krümmt sich nicht.');await K('Ja, Herr.');
    await say(MANN,'Dort drüben liegt {ein Schwert. Heb es|eine Sense. Heb sie} auf und zeig der Strohpuppe, wer du bist.');return}
  if((f.h||0)<3)return say(MANN,f.s?'Die Puppe wartet. Dreimal. Und nicht die Augen zumachen.':'{Das Schwert. Heb es|Die Sense. Heb sie} auf.');
  await say(MANN,'Nicht schlecht. Du hast gezögert, beim ersten Schlag.');await K('Die Puppe hat ein Gesicht, Herr. Jemand hat ihr eins gemalt.');
  await say(MANN,'{Ein Ritter sieht nicht hin. Er schlägt zu.|Wer mäht, zählt die Halme nicht.} Merk dir das.');await K('...Ja, Herr.');
  await Nar('Der Mann geht. Er dreht sich nicht um. Kael hält {das Holzschwert|die Holzsense} noch lange fest.');
  await rbEnde();
}
async function rb1Schwert(){const f=S.rbF;
  if(!f.m)return Nar('{Ein kleines Holzschwert|Eine kleine Holzsense} liegt im Gras. Ohne Erlaubnis traut sich Kael nicht, {es|sie} zu nehmen.');
  f.s=1;sfx('ok');await Nar('Kael hebt {das Holzschwert auf. Es ist schwerer, als es|die Holzsense auf. Sie ist schwerer, als sie} aussieht.');
}
async function rb1Puppe(){const f=S.rbF;
  if(!f.s)return Nar('Eine Strohpuppe an einem Pfahl. Jemand hat ihr mit Kohle ein Gesicht gemalt.');
  if((f.h||0)>=3)return Nar('Die Puppe hängt schief. Das gemalte Gesicht ist verwischt.');
  f.h=(f.h||0)+1;sfx('hit');GL=now+200;
  await Nar(['Kael schlägt zu. Das Stroh raschelt.','Noch einmal. Fester. Das gemalte Gesicht verschmiert.','Ein dritter Schlag. Kael macht die Augen nicht zu.'][f.h-1]);
}
// 2 · Saure Äpfel
async function rb2Knappe(){const f=S.rbF,N=rbKnappe();
  if(!f.k){f.k=1;await say(N,'Psst! Kael! Die Äpfel hinter der Mauer sind endlich reif. Du bist klein, du passt durch das Loch.');
    await K('Wenn er uns erwischt...');await say(N,'Er erwischt uns nicht. Und wenn doch, sage ich, es war meine Idee. Wie immer.');return}
  if(!f.a)return say(N,'Na los. Am Baum rechts, ganz unten hängen sie.');
  return say(N,'Oh nein. Da kommt er.');
}
async function rb2Apfel(){const f=S.rbF;
  if(!f.k)return Nar('Rote Äpfel hängen tief an einem Ast. Kael schaut sich um. Niemand da.');
  f.a=1;sfx('ok');await Nar('Kael pflückt zwei Äpfel. Sie sind sauer. Der Knappe lacht trotzdem, als hätte er nie etwas Besseres gegessen.');
  await Nar('Dann knirscht Kies. Der Mann im roten Mantel steht im Hof.');
}
async function rb2Mann(){const N=rbKnappe();
  await say(MANN,'Äpfel aus dem Garten des Königs. Wer?');
  const r=await ask('Der Knappe tritt vor. Er sieht Kael nicht an.',['„Es war meine Idee.“','Schweigen']);
  if(r===0){S.flags.rbWahr=1;await K('Es war meine Idee, Herr.');await say(MANN,'Ein Erbe lügt nicht für einen Knappen. Und ein Erbe wird nicht geschlagen.');await Nar('Der Knappe bekommt die Strafe trotzdem. Danach grinst er Kael durch die Tränen an.')}
  else{S.flags.rbWahr=0;await say(N,'Ich war es, Herr. Allein.');await say(MANN,'Das weiß ich. Ein Erbe wird nicht geschlagen.');await Nar('Kael sieht zu, wie der Knappe bestraft wird. Er sagt kein Wort.')}
  await rbEnde();
}
// 3 · Durch das Siegel
async function rb3Mann(){const f=S.rbF;
  if(!f.sg){
    await say(MANN,'Komm her. Siehst du das? Das Sonnensiegel. Damit sehe ich, was die Menschen verbergen.');
    await K('Darf ich durchschauen?');
    const r=await ask('Der Mann hält Kael das goldene Siegel hin.',['Hindurchsehen','Lieber nicht']);
    if(r!==0)await say(MANN,'Ein Ritter hat keine Angst vor der Wahrheit. Sieh hin.');
    f.sg=1;sfx('hit');GL=now+700;
    await Nar('Die Welt wird kalt. Die Wäscherin am Brunnen hat keine Augen mehr, nur rote Glut. Der Knappe wird zu einem Schatten mit Hörnern.');
    await say(MANN,'So sieht ein Ritter die Welt. Geh. Sieh sie dir genau an.');return}
  if(!f.k)return say(MANN,'Geh hin. Sieh ihn dir an.');
  await K('Herr, ich will das nicht mehr sehen. Bitte.');
  await say(MANN,'Gewöhn dich daran. Eines Tages trägst du es selbst.');
  await Nar('Das Siegel wird wieder warm. Die Wäscherin ist wieder eine Wäscherin. Aber Kael vergisst die roten Augen nicht.');
  await rbEnde();
}
async function rb3Knappe(){const f=S.rbF,N=rbKnappe();
  if(!f.sg)return say(N,'Er hat dir das Siegel gezeigt? Mir zeigt er es nie.');
  f.k=1;await say(N,garble('Kael? Was ist los? Warum guckst du mich so an?',.5));
  await Nar('Kael weicht zurück. Der Schatten streckt eine Hand nach ihm aus. Es ist dieselbe Hand, mit der er ihm gestern einen Apfel gegeben hat.');
}
async function rb3Frau(){const f=S.rbF;
  if(!f.sg)return say('Wäscherin','Na, Kleines? Der Herr ist heute gut gelaunt. Das kommt selten vor.');
  return say('Wäscherin',garble('Was hast du denn, Kleines? Du bist ja ganz blass.',.5));
}
// 4 · Das Tor
async function rb4Mann(){
  await say(MANN,'Es ist so weit. Der Hohepriester nimmt dich auf. Im Orden wirst du stark.');
  await K('Kommst du mich besuchen, Herr?');
  await say(MANN,'Ein Ritter des Königs hat keine Kinder. Nur Erben.');
  await say('Aurelian','Gib mir die Hand, Kind. Von heute an ist das Licht deine Familie.');
  const r=await ask('Der Mann im roten Mantel dreht sich zum Hof.',['Ihm nachrufen','Aurelians Hand nehmen']);
  if(r===0){await K('Bitte! Lass mich nicht hier!');await Nar('Der Mann bleibt einen Herzschlag lang stehen. Dann geht er weiter.')}
  else await Nar('Kael nimmt die Hand. Sie ist kalt. Der rote Mantel verschwindet in der Dunkelheit.');
  await say('Aurelian','Das hier ist dein Novizensiegel. Leg es nie ab. Es nimmt dir das Heimweh.');
  await Nar('Das kleine Siegel ist warm. Der Hof, der Baum, der Mann am Tor: Schon am nächsten Morgen wird Kael nichts mehr davon wissen.');
  await say('Aurelian','Gut. Und wenn dich jemand fragt: Ich habe dich auf einem Schlachtfeld gefunden. Das Licht hat dich mir gezeigt.');
  await rbEnde();
}

/* ---------- Tareks Bitte: eine Aufgabe für Kael, wenn er Tarek in Kessel verschont hat ---------- */
async function tarekBitte(){
  const f=S.flags;f.tq=1;
  await tSay('Wenn du wirklich noch denkst, Kael: In der Möwenbucht versteckt sich eine Familie im Bootshaus. Das Kind hat Fieber. Sie brauchen drei Heiltränke, bevor das Boot ablegt.');
  await tSay('Bring sie hin. Oder verrat sie. Dann weiß ich wenigstens, wer du bist.');
  sfx('lvl');await Nar('Neue Aufgabe: „Tareks Bitte“ (Möwenbucht, am Bootshaus im Süden).');save();
}
async function tarekFamilie(){
  const f=S.flags,sh=S.seal;
  if((S.items.trank||0)<3){await Nar(sh?'Im Schatten des Bootshauses kauern dunkle Gestalten. Sie zucken zurück.':'Im Schatten des Bootshauses kauert eine Familie. Das Kind hustet.');return Nar(`Kael hat nur ${S.items.trank||0} Heiltränke dabei. Tarek hat um drei gebeten.`)}
  const r=await ask(sh?'Dunkle Gestalten kauern am Bootshaus. Eine davon ist klein und hustet.':'Eine Familie kauert am Bootshaus. Das Kind glüht vor Fieber.',sh?['Drei Heiltränke geben','Dem Orden melden','Später']:['Drei Heiltränke geben','Später']);
  if(r===(sh?2:1)||r<0)return;
  if(r===1){f.tq=3;f.tarekB=(f.tarekB||0)+1;addRuf('ruf_orden',1);S.gold+=150;
    await Nar('Kael meldet das Bootshaus. Am Abend legen Ordensritter Ketten an. Der Orden zahlt 150 Gold.');
    if(has('lyra'))await Ly('Hundertfünfzig Gold. Für ein Kind mit Fieber.');save();return}
  S.items.trank-=3;
  await Nar(sh?'Die Schatten greifen zögernd nach den Fläschchen. Einer flüstert etwas, das fast wie Danke klingt.':'Die Mutter nimmt die Fläschchen mit zitternden Händen. Sie flüstert Danke.');
  await Nar('Schritte auf dem Steg. Eine Streife der Inquisition.');
  await say('Inquisitor','Ritter Kael? Was tut Ihr bei diesem Gesindel? Tretet beiseite.');
  if(has('cassian'))await say('Cassian','Kael... das ist die Inquisition.');
  await K('Nein. Heute nicht.');
  if(await battle(['inquis','ritter'],{intro:'Die Streife der Inquisition greift an!'})!=='win')return;
  f.tq=2;f.tarekG=(f.tarekG||0)+1;addRuf('ruf_orden',-1);
  await Nar('Als die Streife flieht, ist das Boot schon draußen auf dem Wasser.');
  await Nar('Im Bootshaus liegt ein zerbrochenes Siegel an einer Lederschnur. Daneben ein Zettel: „Für Kael. Damit du dich erinnerst. T.“');
  await gainGear('bruchsiegel','Gefunden');save();
}
EQ.wachteid={n:'Wachteid',s:'w',who:['cassian'],atk:20,def:2,spd:1,v:{t:'speer',k:'wacht',c:'#f6f0dc',fx:'#8ab0ff'}};
EQ.bruchsiegel={n:'Zerbrochenes Siegel',s:'r',who:['kael','lyra','brann','sigrun','ivette','morla','cassian'],atk:2,def:2,mag:3,fx:'wach'};
RZ_NO.add('wachteid');RZ_NO.add('bruchsiegel');

/* ---------- Cassians Aufgabe: Die verlorene Wache ---------- */
PQ.cassian={t:'Die verlorene Wache',map:'wacht',x:15,y:9,look:'koenigsritter',where:'Wachturm am Grenzweg, große Halle',
 start:async()=>{await say('Cassian','Kael. Eine Bitte. Nicht als Hauptmann.');await say('Cassian','Drei meiner Männer sind vor einer Woche zum Wachturm geritten. Sie sind nicht zurückgekommen.');
  await K('Deine erste Einheit?');await say('Cassian','Meine erste und einzige. Junge Burschen, jünger als ich. Rudger sagt, nachts kommen Dinge aus dem Wald, die selbst er nicht kennt.');
  await say('Cassian','Ich will sie finden. Lebend, wenn das Licht gnädig ist. Kommt Ihr mit?');await K('Immer.')},
 run:async()=>{
  await Nar('In der Halle kauert ein junger Ritter hinter einem umgestürzten Tisch. Sein Schild ist zerkratzt, als hätten Krallen daran gezogen.');
  await say('Rekrut Emil','Hauptmann! Ihr seid gekommen! Die anderen beiden... Sie wurden nachts geholt. Aus den Wänden. Aus den Schatten.');
  await say('Cassian','Halt durch, Emil. Wir sind hier.');
  await Nar('Die Fackeln flackern. Etwas Kaltes kriecht über den Boden. Diesmal flackert das Siegel nicht. Es glüht.');
  await K('Echte Schatten. Cassian, hinter mich!');await say('Cassian','Nein. Neben Euch.');
  if(await battle(['nachtmahr','schattenhund','schattenhund'],{boss:1,intro:'Die Schatten der Nacht greifen an!'})!=='win')return false;
  await Nar('Die Schatten zerfasern im Licht der Fackeln.');
  await say('Rekrut Emil','Die waren echt, Hauptmann. Nicht wie die Bauern in Weidenau. Die hatten...');await say('Cassian','Still, Emil.');
  const r=await ask('Cassian sieht Kael an. Er wartet.',['„Das Licht hat uns beschützt.“','„Was war mit den Bauern?“']);
  if(r===0){await K('Das Licht hat uns beschützt. Heute und immer.');await say('Cassian','Ja. Ja, das hat es. Danke, Kael.');addRuf('ruf_orden',1)}
  else{S.flags.cassianFrage=1;await K('Emil. Was meintest du mit den Bauern in Weidenau?');await say('Rekrut Emil','Nichts, Herr. Die hatten... Gesichter. Ich habe mich wohl geirrt.');
   await say('Cassian','Er hat Fieber, Kael. Lasst ihn.');await Nar('Cassian sieht lange auf seinen Speer. Er sagt nichts mehr.')}
  await say('Cassian','Emil will nie wieder kämpfen. Seine Lanze soll trotzdem weiterkämpfen, sagt er. Für die, die wir beschützen.');
  await gainGear('wachteid','Erhalten');
  await say('Cassian','Ich werde nicht vergessen, dass Ihr mitgekommen seid. Nie.')}};

/* ---------- Zusätzliche Figuren auf den Karten ---------- */
function extraEnts(){
  const a=[],f=S.flags;
  if(S.map==='rueck'&&S.rb)return rbEnts();
  if(S.map==='kessel'&&f.tarek2&&(f.tarekG||0)>=1&&!f.tq&&!f.endB&&!f.route)a.push({id:'tarekq',x:8,y:11,look:'tarek',shadow:S.seal,talk:async()=>{await tSay('Du bist zurückgekommen. Gut. Ich habe eine Bitte.');await tarekBitte()}});
  if(S.map==='bucht'&&f.tq===1)a.push({id:'tfam',x:12,y:15,look:'fischerin',shadow:S.seal,talk:tarekFamilie});
  if(typeof seranaEnts==='function')a.push(...seranaEnts());
  if(typeof endeEnts==='function')a.push(...endeEnts());
  if(typeof mutterEnts==='function')a.push(...mutterEnts());
  if(typeof fraktionEnts==='function')a.push(...fraktionEnts());
  return a;
}

/* ---------- Speicherstand-Vorschau beim Laden und Speichern ---------- */
function svLook(m,st){const e=m.eq||DEF_EQ[m.id]||{};return{...LK[m.id==='kael'&&st.fem?'kaela':m.id],...stoff(e.a),seal:m.id==='kael'&&!!st.seal,w:EQ[e.w]&&EQ[e.w].v,a:EQ[e.a]?EQ[e.a].v:{t:'tunic',c:'#777777'},h:kopfBild(m,st)}}
function svVorschau(st){
  if(!st)return`<p class="hint">${esc(gT('Leerer Platz'))}</p>`;
  const f=st.flags||{},rc=rissVon(st);
  const siegel=st.seal?gT(`Risse im Siegel: ${rc}/${RISS_N}`):gT('Siegel abgelegt');
  const bd=bundZeile(st);
  const por=st.party.map(m=>{let h='';try{h=portImg(svLook(m,st))}catch(e){}return`<span class="svm">${h}<b>${esc(m.n)}</b><small>${esc(gT('Stufe'))} ${m.lv}</small></span>`}).join('');
  return`<p class="svk">${esc(gT(chapName(st)))}</p><p>${esc(MAPS[st.map]?tr(MAPS[st.map].name):'')} · ${esc(fmtPT(st.pt))}${st.ng?' · NG+'+st.ng:''}</p><p class="svr"><span>${esc(siegel)}</span><span>${esc(bd)}</span></p><div class="svp">${por}</div>`;
}
async function svMenu(withAuto,title){
  const it=svItems(withAuto),d=el('panel svl','<div class="svv"></div>'),v=d.querySelector('.svv');
  const show=i=>{v.innerHTML=svVorschau(it[i]&&it[i].st)};
  const start=Math.max(0,it.findIndex(x=>!x.dis));
  const r=await menu(it,{host:d,title,start,move:show});
  d.remove();return{it,r};
}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
 "Tagebuch":"Journal","Das Tagebuch ist noch leer.":"The journal is still empty.","Tagebuch: neuer Eintrag":"Journal: new entry",
 "Kaels Tagebuch":"Kael's Journal","Kael schreibt auf, was {er|sie} erlebt, so wie {er|sie} es in diesem Moment sieht. Je mehr Risse das Siegel hat, desto mehr zweifelt {er|sie} beim Schreiben.":"Kael writes down what happens, the way {he|she} sees it in that moment. The more cracks the seal has, the more {he|she} doubts as {he|she} writes.",
 "Wenn Kael später klarer sieht, stehen neben alten Einträgen Randnotizen.":"When Kael sees more clearly later on, notes appear in the margins of old entries.",
 "Der Auftrag":"The Mission","Heute hat mir Hohepriester Aurelian das Sonnensiegel angelegt. Es ist warm wie eine Hand auf der Brust. Durch das Siegel sehe ich die Schatten, wie sie wirklich sind. Ich werde die Grenzlande reinigen.":"Today High Priest Aurelian fastened the Sun Seal on me. It's warm, like a hand on my chest. Through the seal I see the shadows as they really are. I will cleanse the borderlands.",
 "Aurelian hat mir das Sonnensiegel angelegt. Er sagt, es zeigt die Wahrheit. Ich schreibe das auf, damit ich es nicht vergesse.":"Aurelian fastened the Sun Seal on me. He says it shows the truth. I'm writing that down so I don't forget it.",
 "Ich schreibe diesen ersten Eintrag spät. Aurelian hat mir das Siegel angelegt und gesagt, es zeige die Wahrheit. Damals habe ich ihm geglaubt.":"I'm writing this first entry late. Aurelian fastened the seal on me and said it shows the truth. Back then, I believed him.",
 "Warm wie eine Hand. Wessen Hand?":"Warm like a hand. Whose hand?",
 "Der Sonnenkönig":"The Sun King","König Severus hat mit mir gesprochen. Er sagt, mein Vater habe das Siegel auch getragen. Ich wusste nicht, dass mein Vater ein Ritter war. Ich bin stolz.":"King Severus spoke to me. He says my father wore the seal too. I never knew my father was a knight. I'm proud.",
 "König Severus sagt, mein Vater habe das Siegel getragen. Er lächelte dabei, als wüsste er mehr. Ich habe nicht gefragt.":"King Severus says my father wore the seal. He smiled as he said it, as if he knew more. I didn't ask.",
 "Severus sprach von meinem Vater wie von einem Werkzeug, das gut funktioniert hat. Warum fällt mir das erst jetzt auf?":"Severus talked about my father like a tool that worked well. Why am I only noticing that now?",
 "Er hat nicht gesagt, mein Vater war tapfer. Er meinte: nützlich.":"He didn't say my father was brave. He meant useful.",
 "Der Wachturm":"The Watchtower","Die Krähen sind vertrieben, das Signalfeuer brennt. Hauptmann Rudger ist ein guter Mann. Die Grenze ist sicher.":"The crows are gone, the signal fire is burning. Captain Rudger is a good man. The border is safe.",
 "Das Signalfeuer brennt. Im Logbuch des Turms standen Zahlen. Rudger sagt, es seien Schatten. Es sah aus wie eine Liste mit Namen.":"The signal fire is burning. The tower's logbook was full of numbers. Rudger says they're shadows. It looked like a list of names.",
 "Im Logbuch standen Flüchtlinge, keine Schatten. Rudger hat weggesehen, als ich es gelesen habe. Ich auch.":"The logbook listed refugees, not shadows. Rudger looked away while I read it. So did I.",
 "Das Feuer war keine Warnung. Es war ein Zeichen für die Jäger.":"The fire wasn't a warning. It was a signal for the hunters.",
 "Jost ist vertrieben. Ein Räuber, der vom Elend anderer lebt. Cassian hat tapfer gekämpft. Ich glaube, wir werden Freunde.":"Jost is gone. A bandit who lives off other people's misery. Cassian fought bravely. I think we'll be friends.",
 "Jost sagt, er jage Ordensleute, weil wir Bauern jagen. Ein Räuber lügt. Trotzdem geht mir der Satz nicht aus dem Kopf.":"Jost says he hunts Order folk because we hunt farmers. Bandits lie. Still, I can't get that out of my head.",
 "Jost hat Hungrige gefüttert, und wir haben ihn dafür gejagt. Cassian war so stolz auf mich.":"Jost fed hungry people, and we hunted him for it. Cassian was so proud of me.",
 "Wer hat hier eigentlich wen beraubt?":"Who was robbing whom, really?",
 "Weidenau ist gereinigt. Die Schatten waren zahlreich, der Schattenhirte war stark. Das Siegel hat nicht einmal geflackert. Das Licht hat gesiegt.":"Weidenau is cleansed. There were many shadows, and the Shadow Shepherd was strong. The seal didn't flicker once. The Light has won.",
 "Weidenau ist gereinigt. Der Hirte trug einen Brief bei sich. Ich habe ihn eingesteckt und nicht gelesen. Warum trägt ein Schatten einen Brief?":"Weidenau is cleansed. The shepherd was carrying a letter. I pocketed it without reading it. Why would a shadow carry a letter?",
 "In Weidenau gab es Wiegenlieder, Puppen und einen Brief an eine Mutter. Ich habe alles eingesteckt. Ich weiß nicht, was ich damit beweisen will.":"In Weidenau there were lullabies, dolls and a letter to a mother. I kept all of it. I don't know what I'm trying to prove.",
 "Jorin. Er hieß Jorin.":"Jorin. His name was Jorin.",
 "Bericht an Aurelian":"Report to Aurelian","Aurelian war zufrieden. Er nannte mich sein bestes Werkzeug. So ein Lob habe ich noch nie bekommen.":"Aurelian was pleased. He called me his finest tool. I've never been praised like that.",
 "Aurelian nannte mich sein bestes Werkzeug. Ein Werkzeug fragt nicht. Ich hatte trotzdem eine Frage, und ich habe sie hinuntergeschluckt.":"Aurelian called me his finest tool. Tools don't ask questions. I had one anyway, and I swallowed it.",
 "Ich habe Aurelian Bericht erstattet. Er wollte nur wissen, ob die Felder jetzt frei sind. Nicht, wer dort gestorben ist.":"I made my report to Aurelian. All he wanted to know was whether the fields were free now. Not who died there.",
 "Werkzeug. Ich habe es als Lob verstanden.":"Tool. I took it as praise.",
 "Der Siegelbrecher":"The Sealbreaker","Ein Siegelbrecher namens Tarek sagt, wir hätten als Kinder zusammen Äpfel gestohlen. Ich erinnere mich nicht. Lügner haben gute Geschichten.":"A sealbreaker called Tarek says we stole apples together as children. I don't remember. Liars tell good stories.",
 "Tarek sagt, wir hätten als Kinder Äpfel gestohlen. Ich erinnere mich nicht. Aber als er es sagte, roch ich Äpfel.":"Tarek says we stole apples as children. I don't remember. But when he said it, I could smell apples.",
 "Tarek kennt mich. Von früher, von einem Hof hinter einer Kaserne. Warum habe ich das vergessen?":"Tarek knows me. From long ago, from a yard behind a barracks. Why did I forget that?",
 "Die Äpfel waren sauer. Er hat trotzdem gelacht.":"The apples were sour. He laughed anyway.",
 "Kessel ist eine alte Ruine. Brann war den ganzen Tag still. Damals hat der Orden den Süden von Schatten befreit, und Brann hat es als Kind erlebt.":"Kessel is an old ruin. Brann was quiet all day. Back then the Order freed the south from shadows, and Brann lived through it as a child.",
 "In Kessel hing ein Ordensbanner zwischen verkohlten Balken. Schatten hissen keine Banner. Brann hat nichts gesagt. Das war schlimmer als jedes Wort.":"In Kessel an Order banner hung between charred beams. Shadows don't raise banners. Brann said nothing. That was worse than anything he could have said.",
 "Kessel war kein Sieg. Kessel war ein Dorf. Brann war acht. Ich hätte ihn fragen sollen, wie seine Schwester hieß, statt auf das Siegel zu schauen.":"Kessel wasn't a victory. Kessel was a village. Brann was eight. I should have asked him his sister's name instead of looking at the seal.",
 "Mira. Sie hieß Mira.":"Mira. Her name was Mira.",
 "Die Grenzgebiete":"The Borderlands","Zwei Grenzgebiete gesäubert. Die Schatten fliehen über Meer und Berge. Wir sind schneller.":"Two border regions cleansed. The shadows are fleeing over sea and mountains. We're faster.",
 "Die Schatten fliehen über das Meer, über den Pass, durch das Moor. Fliehende Schatten. Warum fliehen sie, wenn sie Dämonen sind?":"The shadows flee across the sea, over the pass, through the bog. Fleeing shadows. Why would demons run?",
 "Hauke, Gunnar, Bertold. Sie alle haben andere in Sicherheit gebracht, bevor wir sie erreicht haben. Das tun keine Dämonen. Das tun Helden.":"Hauke, Gunnar, Bertold. Every one of them got others to safety before we reached them. Demons don't do that. Heroes do.",
 "Ihre Namen habe ich erst nach den Kämpfen erfahren.":"I only learned their names after the fighting.",
 "Ein Schwur":"An Oath","Ich habe dem Orden die Treue geschworen. Bruder Benedikt sagt, jetzt stehe ich ganz im Licht. Es fühlt sich an wie Heimkommen.":"I swore loyalty to the Order. Brother Benedikt says I stand fully in the Light now. It feels like coming home.",
 "Mutter Hedda hat mir Wurzelgarn um das Handgelenk gebunden. Ein Ordensritter im Alten Kreis. Aurelian würde mich dafür verbrennen.":"Mother Hedda tied root-thread around my wrist. An Order knight in the Old Circle. Aurelian would burn me for it.",
 "Ich habe für Imperia ein Ordenssiegel zerbrochen. Die Splitter waren kalt. Ich weiß nicht, ob ich die Nacht gewählt habe oder nur gegen den Tag.":"I broke an Order seal for Imperia. The shards were cold. I don't know if I chose the night, or just turned against the day.",
 "Ein Schwur ist leicht. Danach weiterzugehen ist schwer.":"Swearing is easy. Walking on afterwards is hard.",
 "Die Hexe im Nebel":"The Witch in the Mist","Die Nebelhexe ist besiegt. Sie hat Gift für die Brut gekocht. Lyra ist seit dem Kampf seltsam still.":"The Mist Witch is defeated. She brewed poison for the brood. Lyra has been strangely quiet since the fight.",
 "Die Hexe hatte nur Kräuter in ihrem Korb. Lyra hat geweint. Ich habe gesagt, das sei der Schattenzauber. Ich weiß nicht, wen ich trösten wollte.":"The witch only had herbs in her basket. Lyra cried. I told her it was the shadow magic. I don't know which of us I was trying to comfort.",
 "Ilsa hat Fieber geheilt. Auch die Fieber von Ordenskindern. Lyra ist gegangen, und ich habe sie nicht aufgehalten.":"Ilsa cured fevers. Even the fevers of Order children. Lyra left, and I didn't stop her.",
 "Sie wollte nur, dass ich hinsehe.":"All she wanted was for me to look.",
 "Das Landbuch":"The Land Register","Im Archiv lag das Landbuch. Neue Siedler für das gereinigte Land. Der Orden plant gut voraus.":"The Land Register was in the archive. New settlers for the cleansed land. The Order plans ahead.",
 "Im Landbuch stehen die Namen der neuen Siedler. Die Dörfer darin waren schon gereinigt, bevor wir sie betreten haben. Wie kann man vorher wissen, wo Schatten sein werden?":"The Land Register lists the new settlers by name. The villages in it were marked cleansed before we ever set foot in them. How can anyone know in advance where the shadows will be?",
 "Das Landbuch ist ein Plan. Erst kommen die Siedler auf das Papier, dann kommen wir mit dem Siegel. Die Schatten waren nie der Grund.":"The Land Register is a plan. First the settlers go on paper, then we arrive with the seal. The shadows were never the reason.",
 "Sie haben die Felder verteilt, bevor wir losgeritten sind.":"They handed out the fields before we even rode out.",
 "Der Kerker":"The Dungeon","Der Kettenkoloss ist gebannt. Ein Dämon, tief unter der Burg. Gut, dass der Orden ihn angekettet hielt.":"The Chain Colossus is banished. A demon, deep beneath the castle. Good thing the Order kept it chained.",
 "Der Koloss war angekettet. Mit Ketten aus einer Dorfschmiede. Wer kettet einen Dämon an, statt ihn zu töten?":"The colossus was chained up. With chains from a village forge. Who chains a demon instead of killing it?",
 "Unter der Sonnenburg hängen Menschen in Ketten. Ich habe einen von ihnen getötet. Er hat meinen Namen gerufen.":"There are people hanging in chains beneath Sunkeep. I killed one of them. He called my name.",
 "Ansgar. Als Kind habe ich in seiner Schmiede den Blasebalg getreten.":"Ansgar. As a child I worked the bellows in his forge.",
 "Die Dornenklamm":"The Thorn Gorge","Der Steinwächter ist gefallen. Morgen erreichen wir die Höhle. Dort versteckt sich der Rest der Brut. Dann ist es vorbei.":"The Stone Guardian has fallen. Tomorrow we reach the cave. The rest of the brood is hiding there. Then it's over.",
 "Morgen die Höhle. Ich schreibe nachts, weil ich nicht schlafen kann. Das Siegel ist so schwer geworden.":"The cave tomorrow. I'm writing at night because I can't sleep. The seal has grown so heavy.",
 "Morgen die Höhle. Ich glaube, ich weiß, wer dort wartet. Ich weiß nicht, ob ich es sehen will.":"The cave tomorrow. I think I know who's waiting there. I don't know if I want to see it.",
 "Ich wusste es. Ich wusste es schon lange.":"I knew. I'd known for a long time.",
 "Ohne Siegel":"Without the Seal","Ich habe das Siegel abgenommen. In der Höhle waren Kinder. Nur Kinder. Mein ganzes Leben lang habe ich sie Brut genannt. Ich höre nicht mehr auf, ihre Gesichter zu sehen. Ich will es auch nicht mehr.":"I took off the seal. There were children in the cave. Only children. All my life I called them brood. I can't stop seeing their faces now. And I don't want to.",
 "Nach Aurenhall":"To Aurenhall","Ich gehe nach Aurenhall. Aurelian soll mir in die Augen sehen. Lyra geht neben mir. Sie hat mir nicht verziehen. Aber sie geht neben mir.":"I'm going to Aurenhall. Aurelian will look me in the eye. Lyra walks beside me. She hasn't forgiven me. But she walks beside me.",
 "Erinnerung · {Das Holzschwert|Die Holzsense}":"Memory · The Wooden {Sword|Scythe}","Am Feuer kam eine Erinnerung zurück. Ein Hof hinter einer Kaserne, {ein Holzschwert|eine Holzsense}, ein Mann im roten Mantel. „{Ein Ritter sieht nicht hin. Er schlägt zu.|Wer mäht, zählt die Halme nicht.}“ Ich war vielleicht fünf.":"By the fire, a memory came back. A yard behind a barracks, a wooden {sword|scythe}, a man in a red cloak. “{A knight doesn't look. He strikes.|A reaper doesn't count the stalks.}” I was maybe five.",
 "Erinnerung · Saure Äpfel":"Memory · Sour Apples","Ein Junge mit Sommersprossen und ich haben Äpfel gestohlen. Der Mann im roten Mantel hat nur ihn bestraft. „Ein Erbe wird nicht geschlagen.“ Ich habe mich damals geschämt. Ich schäme mich heute noch.":"A freckled boy and I stole apples. The man in the red cloak only punished him. “An heir is not beaten.” I was ashamed back then. I still am.",
 "Ich habe gesagt, dass es meine Idee war. Es hat nichts geändert. Aber der Junge hat mich danach angegrinst.":"I said it was my idea. It didn't change anything. But the boy grinned at me afterwards.",
 "Erinnerung · Durch das Siegel":"Memory · Through the Seal","Der Mann ließ mich durch sein Siegel sehen. Die Wäscherin und der Junge wurden zu Schatten mit roten Augen. Ich habe geschrien. Er hat gesagt: „Gewöhn dich daran.“ Ich habe mich daran gewöhnt.":"The man let me look through his seal. The washerwoman and the boy turned into shadows with red eyes. I screamed. He said, “Get used to it.” I got used to it.",
 "Erinnerung · Das Tor":"Memory · The Gate","Die letzte Nacht auf dem Hof. Der Mann hat mich zum Tor gebracht, wo Aurelian wartete. Er hat sich nicht umgedreht. Später hat man mir erzählt, Aurelian habe mich auf einem Schlachtfeld gefunden.":"The last night in the yard. The man took me to the gate where Aurelian was waiting. He didn't turn around. Later they told me Aurelian found me on a battlefield.",
 "{Das Holzschwert|Die Holzsense}":"The Wooden {Sword|Scythe}","Saure Äpfel":"Sour Apples","Durch das Siegel":"Through the Seal","Das Tor":"The Gate","Erinnerung":"Memory",
 "Hof hinter der Kaserne · die letzte Nacht":"Yard behind the barracks · the last night","Hof hinter der Kaserne · vor vielen Jahren":"Yard behind the barracks · many years ago",
 "Mann im roten Mantel":"Man in the Red Cloak","Knappe":"Squire","Wäscherin":"Washerwoman","Rekrut Emil":"Recruit Emil",
 "Kael starrt in die Flammen. Ein Bild drängt nach oben, alt und verschwommen.":"Kael stares into the flames. An image pushes its way up, old and blurred.","Sich erinnern":"Remember","Nicht jetzt":"Not now",
 "Ein Hof hinter einer Kaserne. Alles ist riesig. Kael ist klein, vielleicht fünf Jahre alt.":"A yard behind a barracks. Everything is huge. Kael is small, maybe five years old.",
 "Ein Hof hinter einer Kaserne. Alles ist riesig. Kaela ist klein, vielleicht fünf Jahre alt.":"A yard behind a barracks. Everything is huge. Kaela is small, maybe five years old.",
 "Derselbe Hof, ein Sommer später. Hinter der Mauer hängen Äpfel, und ein älterer Junge winkt.":"The same yard, a summer later. Apples hang behind the wall, and an older boy is waving.",
 "Der Hof im Herbst. Der Mann im roten Mantel sitzt am Brunnen. Auf seiner Brust glänzt etwas Goldenes.":"The yard in autumn. The man in the red cloak sits by the well. Something golden gleams on his chest.",
 "Nacht. Der Hof ist still. Am Tor brennt eine einzelne Laterne.":"Night. The yard is silent. A single lantern burns at the gate.",
 "Rückblende":"Flashback","Du spielst eine Erinnerung aus Kaels Kindheit. Folge dem goldenen Pfeil. Ein Menü gibt es hier nicht. Wenn die Erinnerung endet, wacht Kael am Lagerfeuer wieder auf.":"You're playing a memory from Kael's childhood. Follow the golden arrow. There's no menu here. When the memory ends, Kael wakes up by the campfire again.",
 "Das Feuer knackt. Kael ist wieder in der Gegenwart.":"The fire crackles. Kael is back in the present.","Das Feuer knackt. Kaela ist wieder in der Gegenwart.":"The fire crackles. Kaela is back in the present.",
 "Ich erinnere mich nicht an sein Gesicht. Nur an den roten Mantel.":"I don't remember his face. Only the red cloak.",
 "In einer Erinnerung gibt es kein Menü":"There's no menu inside a memory","In einer Erinnerung gibt es keine Karte":"There's no map inside a memory",
 "Da bist du ja. Steh gerade. Ein Ritter krümmt sich nicht.":"There you are. Stand up straight. A knight doesn't slouch.","Ja, Herr.":"Yes, sir.",
 "Dort drüben liegt {ein Schwert. Heb es|eine Sense. Heb sie} auf und zeig der Strohpuppe, wer du bist.":"There's a {sword|scythe} over there. Pick it up and show that straw dummy who you are.",
 "Die Puppe wartet. Dreimal. Und nicht die Augen zumachen.":"The dummy is waiting. Three times. And don't close your eyes.","{Das Schwert. Heb es|Die Sense. Heb sie} auf.":"The {sword|scythe}. Pick it up.",
 "Nicht schlecht. Du hast gezögert, beim ersten Schlag.":"Not bad. You hesitated on the first strike.","Die Puppe hat ein Gesicht, Herr. Jemand hat ihr eins gemalt.":"The dummy has a face, sir. Someone painted one on it.",
 "{Ein Ritter sieht nicht hin. Er schlägt zu.|Wer mäht, zählt die Halme nicht.} Merk dir das.":"{A knight doesn't look. He strikes.|A reaper doesn't count the stalks.} Remember that.","...Ja, Herr.":"...Yes, sir.",
 "Der Mann geht. Er dreht sich nicht um. Kael hält {das Holzschwert|die Holzsense} noch lange fest.":"The man walks away. He doesn't turn around. Kael holds on to the wooden {sword|scythe} for a long time.",
 "{Ein kleines Holzschwert|Eine kleine Holzsense} liegt im Gras. Ohne Erlaubnis traut sich Kael nicht, {es|sie} zu nehmen.":"A little wooden {sword|scythe} lies in the grass. Kael doesn't dare take it without permission.",
 "Kael hebt {das Holzschwert auf. Es ist schwerer, als es|die Holzsense auf. Sie ist schwerer, als sie} aussieht.":"Kael picks up the wooden {sword|scythe}. It's heavier than it looks.",
 "Eine Strohpuppe an einem Pfahl. Jemand hat ihr mit Kohle ein Gesicht gemalt.":"A straw dummy on a post. Someone has drawn a face on it in charcoal.",
 "Die Puppe hängt schief. Das gemalte Gesicht ist verwischt.":"The dummy hangs crooked. The painted face is smudged.",
 "Kael schlägt zu. Das Stroh raschelt.":"Kael strikes. The straw rustles.","Kaela schlägt zu. Das Stroh raschelt.":"Kaela strikes. The straw rustles.",
 "Noch einmal. Fester. Das gemalte Gesicht verschmiert.":"Again. Harder. The painted face smears.",
 "Ein dritter Schlag. Kael macht die Augen nicht zu.":"A third strike. Kael keeps both eyes open.","Ein dritter Schlag. Kaela macht die Augen nicht zu.":"A third strike. Kaela keeps both eyes open.",
 "Psst! Kael! Die Äpfel hinter der Mauer sind endlich reif. Du bist klein, du passt durch das Loch.":"Psst! Kael! The apples behind the wall are finally ripe. You're small, you'll fit through the gap.",
 "Psst! Kaela! Die Äpfel hinter der Mauer sind endlich reif. Du bist klein, du passt durch das Loch.":"Psst! Kaela! The apples behind the wall are finally ripe. You're small, you'll fit through the gap.",
 "Wenn er uns erwischt...":"If he catches us...","Er erwischt uns nicht. Und wenn doch, sage ich, es war meine Idee. Wie immer.":"He won't. And if he does, I'll say it was my idea. Like always.",
 "Na los. Am Baum rechts, ganz unten hängen sie.":"Go on. On the tree to the right, the low branches.","Oh nein. Da kommt er.":"Oh no. Here he comes.",
 "Rote Äpfel hängen tief an einem Ast. Kael schaut sich um. Niemand da.":"Red apples hang low on a branch. Kael looks around. Nobody there.","Rote Äpfel hängen tief an einem Ast. Kaela schaut sich um. Niemand da.":"Red apples hang low on a branch. Kaela looks around. Nobody there.",
 "Kael pflückt zwei Äpfel. Sie sind sauer. Der Knappe lacht trotzdem, als hätte er nie etwas Besseres gegessen.":"Kael picks two apples. They're sour. The squire laughs anyway, as if he'd never eaten anything better.",
 "Kaela pflückt zwei Äpfel. Sie sind sauer. Der Knappe lacht trotzdem, als hätte er nie etwas Besseres gegessen.":"Kaela picks two apples. They're sour. The squire laughs anyway, as if he'd never eaten anything better.",
 "Dann knirscht Kies. Der Mann im roten Mantel steht im Hof.":"Then gravel crunches. The man in the red cloak is standing in the yard.",
 "Äpfel aus dem Garten des Königs. Wer?":"Apples from the King's garden. Who?","Der Knappe tritt vor. Er sieht Kael nicht an.":"The squire steps forward. He doesn't look at Kael.","Der Knappe tritt vor. Er sieht Kaela nicht an.":"The squire steps forward. He doesn't look at Kaela.",
 "„Es war meine Idee.“":"“It was my idea.”","Schweigen":"Stay silent","Es war meine Idee, Herr.":"It was my idea, sir.",
 "Ein Erbe lügt nicht für einen Knappen. Und ein Erbe wird nicht geschlagen.":"An heir doesn't lie for a squire. And an heir is not beaten.",
 "Der Knappe bekommt die Strafe trotzdem. Danach grinst er Kael durch die Tränen an.":"The squire is punished anyway. Afterwards he grins at Kael through his tears.","Der Knappe bekommt die Strafe trotzdem. Danach grinst er Kaela durch die Tränen an.":"The squire is punished anyway. Afterwards he grins at Kaela through his tears.",
 "Ich war es, Herr. Allein.":"It was me, sir. Just me.","Das weiß ich. Ein Erbe wird nicht geschlagen.":"I know. An heir is not beaten.",
 "Kael sieht zu, wie der Knappe bestraft wird. Er sagt kein Wort.":"Kael watches the squire being punished and doesn't say a word.","Kaela sieht zu, wie der Knappe bestraft wird. Er sagt kein Wort.":"Kaela watches the squire being punished and doesn't say a word.",
 "Komm her. Siehst du das? Das Sonnensiegel. Damit sehe ich, was die Menschen verbergen.":"Come here. See this? The Sun Seal. With it I see what people hide.","Darf ich durchschauen?":"Can I look through it?",
 "Der Mann hält Kael das goldene Siegel hin.":"The man holds the golden seal out to Kael.","Der Mann hält Kaela das goldene Siegel hin.":"The man holds the golden seal out to Kaela.","Hindurchsehen":"Look through it","Lieber nicht":"Better not",
 "Ein Ritter hat keine Angst vor der Wahrheit. Sieh hin.":"A knight isn't afraid of the truth. Look.",
 "Die Welt wird kalt. Die Wäscherin am Brunnen hat keine Augen mehr, nur rote Glut. Der Knappe wird zu einem Schatten mit Hörnern.":"The world turns cold. The washerwoman at the well has no eyes any more, only red embers. The squire becomes a horned shadow.",
 "So sieht ein Ritter die Welt. Geh. Sieh sie dir genau an.":"That's how a knight sees the world. Go on. Take a good look.","Geh hin. Sieh ihn dir an.":"Go over there. Look at him.",
 "Herr, ich will das nicht mehr sehen. Bitte.":"Sir, I don't want to see it any more. Please.","Gewöhn dich daran. Eines Tages trägst du es selbst.":"Get used to it. One day you'll wear it yourself.",
 "Das Siegel wird wieder warm. Die Wäscherin ist wieder eine Wäscherin. Aber Kael vergisst die roten Augen nicht.":"The seal grows warm again. The washerwoman is just a washerwoman again. But Kael doesn't forget the red eyes.",
 "Das Siegel wird wieder warm. Die Wäscherin ist wieder eine Wäscherin. Aber Kaela vergisst die roten Augen nicht.":"The seal grows warm again. The washerwoman is just a washerwoman again. But Kaela doesn't forget the red eyes.",
 "Er hat dir das Siegel gezeigt? Mir zeigt er es nie.":"He showed you the seal? He never shows me.",
 "Kael? Was ist los? Warum guckst du mich so an?":"Kael? What's wrong? Why are you looking at me like that?","Kaela? Was ist los? Warum guckst du mich so an?":"Kaela? What's wrong? Why are you looking at me like that?",
 "Kael weicht zurück. Der Schatten streckt eine Hand nach ihm aus. Es ist dieselbe Hand, mit der er ihm gestern einen Apfel gegeben hat.":"Kael backs away. The shadow reaches out a hand. It's the same hand that gave Kael an apple yesterday.",
 "Kaela weicht zurück. Der Schatten streckt eine Hand nach ihm aus. Es ist dieselbe Hand, mit der er ihm gestern einen Apfel gegeben hat.":"Kaela backs away. The shadow reaches out a hand. It's the same hand that gave Kaela an apple yesterday.",
 "Na, Kleines? Der Herr ist heute gut gelaunt. Das kommt selten vor.":"Well, little one? The master's in a good mood today. That doesn't happen often.",
 "Was hast du denn, Kleines? Du bist ja ganz blass.":"What's the matter, little one? You've gone all pale.",
 "Es ist so weit. Der Hohepriester nimmt dich auf. Im Orden wirst du stark.":"It's time. The High Priest will take you in. In the Order you'll grow strong.","Kommst du mich besuchen, Herr?":"Will you come and visit me, sir?",
 "Ein Ritter des Königs hat keine Kinder. Nur Erben.":"A knight of the King has no children. Only heirs.","Gib mir die Hand, Kind. Von heute an ist das Licht deine Familie.":"Give me your hand, child. From today, the Light is your family.",
 "Der Mann im roten Mantel dreht sich zum Hof.":"The man in the red cloak turns back towards the yard.","Ihm nachrufen":"Call after him","Aurelians Hand nehmen":"Take Aurelian's hand",
 "Bitte! Lass mich nicht hier!":"Please! Don't leave me here!","Der Mann bleibt einen Herzschlag lang stehen. Dann geht er weiter.":"The man stops for a heartbeat. Then he keeps walking.",
 "Kael nimmt die Hand. Sie ist kalt. Der rote Mantel verschwindet in der Dunkelheit.":"Kael takes the hand. It's cold. The red cloak disappears into the dark.","Kaela nimmt die Hand. Sie ist kalt. Der rote Mantel verschwindet in der Dunkelheit.":"Kaela takes the hand. It's cold. The red cloak disappears into the dark.",
 "Gut. Und wenn dich jemand fragt: Ich habe dich auf einem Schlachtfeld gefunden. Das Licht hat dich mir gezeigt.":"Good. And if anyone asks: I found you on a battlefield. The Light showed you to me.",
 "...Der rote Mantel. Am Tor hinter der Kaserne. Das warst du.":"...The red cloak. At the gate behind the barracks. That was you.",
 "Wenn du wirklich noch denkst, Kael: In der Möwenbucht versteckt sich eine Familie im Bootshaus. Das Kind hat Fieber. Sie brauchen drei Heiltränke, bevor das Boot ablegt.":"If you really still think for yourself, Kael: a family is hiding in the boathouse at Gull Bay. The child has a fever. They need three healing potions before the boat leaves.",
 "Wenn du wirklich noch denkst, Kaela: In der Möwenbucht versteckt sich eine Familie im Bootshaus. Das Kind hat Fieber. Sie brauchen drei Heiltränke, bevor das Boot ablegt.":"If you really still think for yourself, Kaela: a family is hiding in the boathouse at Gull Bay. The child has a fever. They need three healing potions before the boat leaves.",
 "Bring sie hin. Oder verrat sie. Dann weiß ich wenigstens, wer du bist.":"Take them there. Or betray them. Then at least I'll know who you are.",
 "Neue Aufgabe: „Tareks Bitte“ (Möwenbucht, am Bootshaus im Süden).":"New task: “Tarek's Request” (Gull Bay, by the boathouse in the south).",
 "Du bist zurückgekommen. Gut. Ich habe eine Bitte.":"You came back. Good. I have a favour to ask.",
 "Im Schatten des Bootshauses kauern dunkle Gestalten. Sie zucken zurück.":"Dark figures huddle in the shadow of the boathouse. They flinch away.","Im Schatten des Bootshauses kauert eine Familie. Das Kind hustet.":"A family huddles in the shadow of the boathouse. The child is coughing.",
 "Dunkle Gestalten kauern am Bootshaus. Eine davon ist klein und hustet.":"Dark figures huddle by the boathouse. One of them is small and coughing.","Eine Familie kauert am Bootshaus. Das Kind glüht vor Fieber.":"A family huddles by the boathouse. The child is burning with fever.",
 "Drei Heiltränke geben":"Give three healing potions","Dem Orden melden":"Report to the Order","Später":"Later",
 "Kael meldet das Bootshaus. Am Abend legen Ordensritter Ketten an. Der Orden zahlt 150 Gold.":"Kael reports the boathouse. That evening, Order knights put them in chains. The Order pays 150 gold.",
 "Kaela meldet das Bootshaus. Am Abend legen Ordensritter Ketten an. Der Orden zahlt 150 Gold.":"Kaela reports the boathouse. That evening, Order knights put them in chains. The Order pays 150 gold.",
 "Hundertfünfzig Gold. Für ein Kind mit Fieber.":"A hundred and fifty gold. For a child with a fever.",
 "Die Schatten greifen zögernd nach den Fläschchen. Einer flüstert etwas, das fast wie Danke klingt.":"The shadows reach hesitantly for the vials. One of them whispers something that sounds almost like thank you.",
 "Die Mutter nimmt die Fläschchen mit zitternden Händen. Sie flüstert Danke.":"The mother takes the vials with trembling hands. She whispers thank you.",
 "Schritte auf dem Steg. Eine Streife der Inquisition.":"Footsteps on the jetty. An Inquisition patrol.","Ritter Kael? Was tut Ihr bei diesem Gesindel? Tretet beiseite.":"Sir Kael? What are you doing with this rabble? Stand aside.","Ritterin Kaela? Was tut Ihr bei diesem Gesindel? Tretet beiseite.":"Lady Kaela? What are you doing with this rabble? Stand aside.",
 "Kael... das ist die Inquisition.":"Kael... that's the Inquisition.","Kaela... das ist die Inquisition.":"Kaela... that's the Inquisition.","Nein. Heute nicht.":"No. Not today.","Die Streife der Inquisition greift an!":"The Inquisition patrol attacks!",
 "Als die Streife flieht, ist das Boot schon draußen auf dem Wasser.":"By the time the patrol flees, the boat is already out on the water.",
 "Im Bootshaus liegt ein zerbrochenes Siegel an einer Lederschnur. Daneben ein Zettel: „Für Kael. Damit du dich erinnerst. T.“":"In the boathouse lies a broken seal on a leather cord. Next to it, a note: “For Kael. So you remember. T.”",
 "Im Bootshaus liegt ein zerbrochenes Siegel an einer Lederschnur. Daneben ein Zettel: „Für Kaela. Damit du dich erinnerst. T.“":"In the boathouse lies a broken seal on a leather cord. Next to it, a note: “For Kaela. So you remember. T.”",
 "Tareks Bitte: Drei Heiltränke zur Familie am Bootshaus in der Möwenbucht bringen.":"Tarek's Request: bring three healing potions to the family by the boathouse in Gull Bay.",
 "Wachteid":"Watch Oath","Zerbrochenes Siegel":"Broken Seal",
 "Die verlorene Wache":"The Lost Watch","Wachturm am Grenzweg, große Halle":"Border Road Watchtower, great hall",
 "Kael. Eine Bitte. Nicht als Hauptmann.":"Kael. A favour. Not as a captain.","Kaela. Eine Bitte. Nicht als Hauptmann.":"Kaela. A favour. Not as a captain.",
 "Drei meiner Männer sind vor einer Woche zum Wachturm geritten. Sie sind nicht zurückgekommen.":"Three of my men rode to the watchtower a week ago. They never came back.",
 "Deine erste Einheit?":"Your first unit?","Meine erste und einzige. Junge Burschen, jünger als ich. Rudger sagt, nachts kommen Dinge aus dem Wald, die selbst er nicht kennt.":"My first and only. Young lads, younger than me. Rudger says things come out of the woods at night that even he doesn't recognise.",
 "Ich will sie finden. Lebend, wenn das Licht gnädig ist. Kommt Ihr mit?":"I want to find them. Alive, if the Light is merciful. Will you come?","Immer.":"Always.",
 "In der Halle kauert ein junger Ritter hinter einem umgestürzten Tisch. Sein Schild ist zerkratzt, als hätten Krallen daran gezogen.":"In the hall, a young knight crouches behind an overturned table. His shield is scored as if claws had raked it.",
 "Hauptmann! Ihr seid gekommen! Die anderen beiden... Sie wurden nachts geholt. Aus den Wänden. Aus den Schatten.":"Captain! You came! The other two... they were taken at night. Out of the walls. Out of the shadows.",
 "Halt durch, Emil. Wir sind hier.":"Hold on, Emil. We're here.",
 "Die Fackeln flackern. Etwas Kaltes kriecht über den Boden. Diesmal flackert das Siegel nicht. Es glüht.":"The torches flicker. Something cold creeps across the floor. This time the seal doesn't flicker. It blazes.",
 "Echte Schatten. Cassian, hinter mich!":"Real shadows. Cassian, behind me!","Nein. Neben Euch.":"No. Beside you.","Die Schatten der Nacht greifen an!":"The shadows of the night attack!",
 "Die Schatten zerfasern im Licht der Fackeln.":"The shadows fray apart in the torchlight.",
 "Die waren echt, Hauptmann. Nicht wie die Bauern in Weidenau. Die hatten...":"Those were real, Captain. Not like the farmers in Weidenau. Those had...","Still, Emil.":"Quiet, Emil.",
 "Cassian sieht Kael an. Er wartet.":"Cassian looks at Kael. He's waiting.","Cassian sieht Kaela an. Er wartet.":"Cassian looks at Kaela. He's waiting.",
 "„Das Licht hat uns beschützt.“":"“The Light protected us.”","„Was war mit den Bauern?“":"“What about the farmers?”",
 "Das Licht hat uns beschützt. Heute und immer.":"The Light protected us. Today and always.","Ja. Ja, das hat es. Danke, Kael.":"Yes. Yes, it did. Thank you, Kael.","Ja. Ja, das hat es. Danke, Kaela.":"Yes. Yes, it did. Thank you, Kaela.",
 "Emil. Was meintest du mit den Bauern in Weidenau?":"Emil. What did you mean about the farmers in Weidenau?","Nichts, Herr. Die hatten... Gesichter. Ich habe mich wohl geirrt.":"Nothing, sir. They had... faces. I must have been mistaken.",
 "Er hat Fieber, Kael. Lasst ihn.":"He's feverish, Kael. Leave him be.","Er hat Fieber, Kaela. Lasst ihn.":"He's feverish, Kaela. Leave him be.","Cassian sieht lange auf seinen Speer. Er sagt nichts mehr.":"Cassian stares at his spear for a long time. He says nothing more.",
 "Emil will nie wieder kämpfen. Seine Lanze soll trotzdem weiterkämpfen, sagt er. Für die, die wir beschützen.":"Emil never wants to fight again. But his lance should keep fighting, he says. For the people we protect.",
 "Ich werde nicht vergessen, dass Ihr mitgekommen seid. Nie.":"I won't forget that you came with me. Ever.",
 "Leerer Platz":"Empty slot","Siegel abgelegt":"Seal removed",
 "Der Schwarze Jost":"Black Jost","*winselt*":"*whimpers*","*fiep*":"*squeak*","*quiekt*":"*squeals*","*knurrt*":"*growls*","*Knirsch*":"*Crunch*","*Rumpel*":"*Rumble*","*Klapper*":"*Rattle*","*Knarr*":"*Creak*","*Kreisch!*":"*Screech!*","*Quaak*":"*Croak*","*Schlabber*":"*Slurp*","*Blubb*":"*Blub*","*Gluck*":"*Glug*","*Schmatz*":"*Smack*","*Zisch*":"*Hiss*","*Kreisch*":"*Screech*","*Fiep!*":"*Squeak!*","*Zwick!*":"*Snip!*","*Grollen*":"*Rumbling*","*Fauchen*":"*Hissing*",
 "Stahl-Langschwert":"Steel Longsword","Pilger-Ringstab":"Pilgrim's Ring Staff","Analyse":"Scan"
});
I18N_P.push(["Tagebuch: {0} neue Einträge","Journal: {0} new entries"],["Tagebuch · {0} Einträge","Journal · {0} entries"],["Kael hat nur {0} Heiltränke dabei. Tarek hat um drei gebeten.","Kael only has {0} healing potions. Tarek asked for three."],["Kaela hat nur {0} Heiltränke dabei. Tarek hat um drei gebeten.","Kaela only has {0} healing potions. Tarek asked for three."]);
for(const[de,en]of I18N_P.slice(-4)){const names=[];const src=de.split(/(\{\d+\})/).map(p=>{const m=/^\{(\d+)\}$/.exec(p);if(m){names.push(m[1]);return '([\\s\\S]+?)'}return p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('');I18N_RX.unshift({rx:new RegExp('^'+src+'$'),names,en})}
