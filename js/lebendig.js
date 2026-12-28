// Sunseal · Lebendige Gesichter: Porträts blinzeln, sehen sich um, bewegen den Mund zum Text und zeigen Wut, Trauer und Freude
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach rhovanbild.js, vor start.js).
/* lebendig(feld, pl, {text, ex, ruf}) macht aus einem Porträtfeld ein lebendiges Gesicht; pl wie bei drawPortrait ({o, sh}).
   Zurück kommt null (Figur ohne gezeichnetes Porträt) oder {sage(text, ex), zeige(ex, stark), wer(pl), still(), ende()}.
   Es hört von selbst auf, sobald das Feld aus der Seite verschwindet. Gezeichnet wird mit den Zahlen aus aMiene (anime.js).
   miene(text) liest aus einem deutschen Satz das Gefühl. Wer es selbst bestimmen will: say(name, text, {ex:'traurig'}). */

/* ---------- Gefühl aus dem Text ---------- */
// Je Gefühl: [Muster, Punkte]; ab 2 Punkten zeigt es sich, ab 4 stark (Lachen, Tränen, Zähne)
const LE_WORT={
  freundlich:[
    [/\b(haha|hehe|hihi|juhu|hurra|jippie|heissa)|\*(sie |er |es )?(lacht|kichert|strahlt|grinst|jubelt)/,5],[/\*[^*]*(lächel|wedelt|schnurrt|schmunzel|zwinker)/,3],
    [/\b(danke|dankeschön|herzlichen dank|vielen dank|gut gemacht|willkommen|wunderbar|wunderschön|großartig|herrlich|fantastisch|prächtig|ausgezeichnet|köstlich|endlich wieder|glückwunsch|bravo|zum wohl)\b/,2],
    [/\b(ich freu|freut mich|freue mich|wir freuen|bin (so )?froh|bin (so )?stolz|bin (so )?glücklich|stolz auf (dich|euch)|gern geschehen|lieb von|du lebst|ihr lebt|(sie leben|er lebt|sie lebt)(?=[!.])|geschafft|gerettet|wir sind frei|ich hab(e)? dich lieb)\b/,2.4],
    [/\b(lach(st|en|e|t|te|ten)?|lächel\w*|witz|schätzchen|hübsch|lecker|fröhlich|glück|feiern|geburtstag|schön(e|er|es|en)?|freund(e|in)?|schmeckt|kuchen)\b/,1.2],[/\b(gut|gerne?|bestens|prima)\b[^.?]*!/,1]],
  wuetend:[
    [/\*[^*]*(knurr|fletsch|faucht|brüllt|zischt|schreit|ballt)/,4],
    [/\b(verräter\w*|lügner\w*|ketzer\w*|abschaum|elende\w*|feigling\w*|mörder\w*|verflucht\w*|verdammt\w*|bestie|ungeheuer|gesindel|narr|schurke|dreckig\w*|schande)\b[^.?]*!/,3],
    [/\b(verräter\w*|lügner\w*|mörder\w*|verdammt\w*|verflucht\w*|abschaum|feigling\w*)\b/,1.4],
    [/\b(schweig\w*|stirb|sterbt|niemals|nie im leben|verschwinde\w*|hinaus|weg da|beiseite|ergib dich|ergebt euch|packt|ergreift|tötet|vernichtet|brennt|wagt es|wage es|hör(t)? auf|lass(t)? (ihn|sie|mich|uns) los|finger weg)\b[^.?]*!/,2.2],
    [/\b(wie kannst du|wie könnt ihr|was habt ihr getan|was hast du getan|du wagst|ihr wagt|büßen|bezahlen (dafür|werdet|wirst)|rache|ich hasse|hass|zorn|wütend|wut)\b/,2.2],[/\b(lüge|gelogen|belogen|betrogen|verraten|verbrannt habt|umgebracht|ermordet)\b/,1.4]],
  // die Toten, um die keiner weint: ein stehender Ausdruck, oft nur erklärend gemeint
  traurig:[
    [/\*[^*]*(weint|schluchz|winsel|jault|wimmert|tränen|fiept)/,5],[/\b(ich vermisse|vermisse (dich|ihn|sie|euch)|verzeih\w*|vergib\w*|vergebt|es tut mir (so )?leid|tut mir (so )?leid|bitte nicht|nie wieder|nie mehr)\b/,2.6],
    [/\b(?<!keiner )(wein(t|e|te|en|ten|st)|geweint|tränen|trauer\w*|traurig|begraben|begrab|leichen?|beerdig\w*)\b/,2.2],
    [/\b(tot|tote|toter|gestorben|starb(en)?|umgekommen|ertrunken|verhungert|verbrannt|erfroren|verloren|gefallen|leblos|sterbe|sterben muss\w*)\b/,2],
    [/\b(allein|einsam|angst|fürchte|schuld|zu spät|hoffnungslos|vergessen|heimweh|die toten|kam(en)? nicht (zurück|wieder|mehr|heim)|kommt nicht (zurück|wieder|mehr)|keiner mehr|niemand mehr|nicht mehr da|sind weg|ist weg|leer|leere|grab|gräber|vermisst|kaputt|warum ich)\b/,1.4],
    [/\b(mein(e|en)? (sohn|tochter|kind|kinder|mann|frau|mutter|vater|bruder|schwester|dorf))\b/,.8],[/^\s*\.\.\.|\.\.\.\s*$|…/,.7]],
  ernst:[
    [/\b(vorsicht|pass(t)? auf|leise|still|schwör\w*|wir müssen|gefahr|gefährlich|achtung|hört zu|hör zu|seid bereit|bereit|aufpassen|warnung|warne|beeil\w*|schnell)\b/,2],
    [/\b(krieg|blut|befehl|pflicht|schatten|siegel|feind\w*|kampf|soldaten|schwert|gericht|wahrheit|urteil|wache(n)?|beweis\w*)\b/,1.1],[/\b(muss|müsst|nicht|kein(e|er|en)?|nie|nichts)\b/,.45],[/^\s*\.\.\./,1]]};
const LE_KEIN=/\b(kein(e|en|er)?|nicht|nie|ohne|statt) (\w+ )?(angst|witz|schuld|glück|schön|gut|allein|tot|traurig|wütend|freund|freunde|danke|lachen|lache)\b/;
// Schlüsselsätze, bei denen die Wörter allein nichts verraten: Satzanfang (deutsch) und Miene, ein ! dahinter heißt stark
const LE_FEST={};
for(const[ex,L]of[
  ['traurig!',['Schlaf, mein Licht','Mein Licht... Bist du gekommen','Mein Licht... Du hast es nicht','Bring sie nach Hause, mein Kind','Luise! Sie war direkt hinter mir','Der Kutter hat sie eingeholt','Drei Kinder hat die Brandung','...Schreib ihn auf. In dein Buch','Matthis... Matthis!','Da oben... wären wir jetzt','Die Höhle. Sie hatten Kinderstimmen','...Das ist seine Schrift','Er hatte eigene Schafe','Er hat jeden aufgeschrieben. Ich habe keinen','Ich wollte dich doch nur... beschützen','Ohne das Siegel... sehe ich nur','Zwanzig Jahre... und ich habe nie hingesehen','Kael... nimm es ab. Sieh sie an','Bitte... tu uns nichts','Nimm das Siegel ab. Nur für einen Atemzug','Ich... kann nicht. Wenn ich es abnehme','Sie haben sich hier versteckt. Vor uns','Hier hat Mira mich reingesteckt','Die Stoffreste... das sind Kinderkleider','Arnulf und Luise sind heute Morgen']],
  ['traurig',['Aurelian hat mich mein Leben lang belogen','Leer. Sie liegt nicht hier','Deine Mutter hieß Livia','Du hast ihr ein Grab gebaut','Mein Licht. Du bist groß','Jetzt siehst du es, ','Sie haben mit Kinderstimmen gesprochen','Warum fühlt es sich nicht an','Warum höre ich dann immer noch','Mein Siegel hat Risse','Er hat dich wirklich geliebt','Ich weiß. Das macht es nicht leichter','Und mich? Mich hat er weggegeben','Einer davon war Mira','Nach allem, was ich getan habe','Zweihundertzwölf. Ich habe nie gezählt','Das sind... Namen','Ich weiß nichts mehr von der Zeit davor','Kael! Vielleicht gibt es ein Heilmittel','...Dreißig Jahre. Und es riecht','Der Brunnen... zuletzt','Ich war acht. Die Ritter kamen','Er stand in der Tür. Mit dem Hammer','Für die anderen hat das Holz','Zweiundzwanzig... und die anderen','Das ist ein Schuh, Kael','Kinder malen so','Ich weiß es noch. Jedes einzelne Haus','Kael... sie haben','Kael. Ein Schuh, eine Zeichnung','...Und die, die dort schon wohnen','Und die, die dort gelebt haben','Kael. Du bist also gekommen','Hinter mir stehen Mila','Ritterlein. Ich habe diesen Kindern','Ich... kann das nicht mehr','Jemand hat ihnen die Richtung gezeigt','Sie haben dich gefragt, wohin es fährt','{Er|Sie} hat mich nicht erkannt','{Er|Sie} hat sie stehen lassen','Mein Haus ist leer','{Herr Ritter|Frau Ritterin}! Habt Ihr meinen Jorin','{Herr Ritter|Frau Ritterin}... habt Ihr meinen Jorin','Geht weg. Bitte','Seit wir in Kessel waren','...Darf ich sie behalten','...Der Wind. Nur der Wind','Diese Melodie... ich kenne sie nicht','Ich habe dich fortgegeben','Kein einziger Fluch','Sie liegen im Irrmoor','Ich habe ihm alles erzählt, Kael','Mein Junge, Jorin, ist Schäfer','Ich... ich habe nichts gesagt','Ich wasche nur','Weidenau ist gesäubert? Dann... dann','Kael. Bitte. Hilf mir']],
  ['wuetend!',['Nein. ...Nein. Wenn du gehst','Im Namen des Lichts: fahr zur Hölle','Weg mit euch. Sagt Aurelian','Noch einer! Ein Schatten ohne Siegel','Ein Siegelbrecher! Kael, das ist Verrat']],
  ['wuetend',['Du enttäuschst mich. Dann richte','Setz das Siegel wieder auf','Dann richte mich','Dann ist dein Licht nichts wert','Aurelian hat mich mein Leben','Nein. Ich mache nicht weiter','Du wolltest mich schützen. Indem','Ihr füttert die Dunkelheit','Nie wiederfinden? Wer schreibt','Geflohen. Du schreibst','Unterschreib deinen Bericht','Du dienst mir. Das Licht','Die Grenzlande verweigern mir','Ich frage Euch einmal','Ihr seid mir etwas schuldig','Und du bringst eine Hexe','Du hast mir gesagt, es zeigt','Du hast mir das Novizensiegel umgelegt','Tritt beiseite, Lyra','Dann musst du erst an mir vorbei','Ein Schatten, der mit meinem Namen lockt','Kael. KAEL. Das ist eine Frau','Warum? Sie haben genommen','Geh, Tarek. Ich brauche keinen Lehrer','Deine Gifte vergiften','Kael! Das ist gegen jeden Befehl','Diese Leute sind Ketzer','Ketzerin. Kael, der Befehl','Das... das ist eine Fälschung','Das ist eine Fälschung','Er ist es nicht wert, Brann','Hört nicht auf sie, Kael','Nein! Er beschützt uns','Dämmerkultisten. Sie rufen','Halt! Im Namen des Lichts','So schreibt man an einen Hund','Du hättest auf sie geachtet','Und mir hast du nichts gesagt','Lasst die Kinder in Ruhe','Lyra hat uns also verlassen']],
  ['freundlich!',['Seht {ihn|sie} an! Kael','Sie kommt! Die Mutter der Nacht']],
  ['freundlich',['Dass meine Flüche doppelt','Aurelian? Oh, da komme ich mit','Der Axtmann! Ich wusste','Feuer, Gift und schlechte Laune','Weißt du, was das Schönste an einer Hexe','Na sieh mal an','Ihr tragt ein bisschen Erde','Komm mit, Tarek. Wie früher','...Ich habe lange darauf gewartet','...Na gut. Vielleicht auch für euch','Hinter der Kaserne stand ein Apfelbaum','Einmal hat uns Magnus erwischt','Das war ich. Sag es keinem','Ich habe einen Kessel Haferbrei','Du hast immer so genau hingesehen','Siehst du? Jetzt ist alles wieder gut','Du bist mein bestes Werkzeug','Gut geschlafen?','Habt Ihr das Brot noch','{Herr|Herrin} Kael! Endlich','{Ritter|Ritterin} Kael! Die Kathedrale','{Ritter|Ritterin} Kael! Hauptmann','Die ersten Wagen sind schon','Dreihundert Familien! Wir ziehen','Sold gibt es nach der Rückkehr','Lach nicht. Eine Söldnerin','Sie sind unordentlich. Und schöner','Das werde ich. Unter echten Sternen','Gemalte Sterne brauche ich','Mit dir trau ich mich','Ich rede, als wärst du mir wichtig','Weißt du, warum ich bei dir bleibe','Wenn’s hart auf hart kommt','Zwei Sechsen und eine Eins','Mira hat immer auf dem Amboss','So geht es mir auch','Dann sehen wir es eben zu zweit','Bist du ein Ritter? Du hast','Fenja, Ole, Tilda, Jannik. Alle drüben','Jawohl, Herr Ritter. Alles','Hinter dem Pass liegt Morgenstein','Zuhause... Hier bin ich','Meine Schwester hat auch immer Sonnen','Ritter Kael! Nehmt Euch einen Apfel','Das war mal ein echtes Monster']]])for(const t of L)LE_FEST[t]=ex;
function leFest(t){for(const k in LE_FEST)if(t.startsWith(k)){const e=LE_FEST[k],s=e.endsWith('!');return{ex:s?e.slice(0,-1):e,stark:s?1:.2}}return null}
function miene(t){
  const fest=t&&leFest(t);if(fest)return fest;
  let s=(t||'').toLowerCase().replace(/\{([^|{}]*)\|[^{}]*\}/g,'$1');if(LE_KEIN.test(s))s=s.replace(LE_KEIN,'nicht');
  let best='neutral',b=0;for(const k in LE_WORT){let n=0;for(const[r,p]of LE_WORT[k])if(leTest(r,s))n+=p;if(k!=='ernst'&&n>=1.4&&/!/.test(s))n+=.6;if(n>b){b=n;best=k}}
  return b<2?{ex:'neutral',stark:0}:{ex:best,stark:best==='ernst'?0:Math.min(1,Math.max(0,(b-2.4)/2))}}
// \b kennt keine Umlaute: „glück“ soll nicht in „glücklos“ und „tot“ nicht in „tötet“ stecken, darum vorher ersetzen
const LE_UML={ä:'ae',ö:'oe',ü:'ue',ß:'ss'},leUml=s=>s.replace(/[äöüß]/g,c=>LE_UML[c]),LE_RE=new Map();
function leTest(r,s){let q=LE_RE.get(r);if(!q)LE_RE.set(r,q=new RegExp(leUml(r.source)));return q.test(leUml(s))}
function exprOf(t){return miene(t).ex}
// Ein Text wird Satz für Satz gespielt: [Ende als Anteil am Text, Miene]. Sätze ohne eigenes Gefühl übernehmen abgeschwächt das vorige
function leSaetze(t){
  const fest=t&&leFest(t);if(fest)return[[1,fest]];
  const T=(t||'').match(/[^.!?…]+[.!?…]+["“”»«*]*\s*|[^.!?…]+$|^[.!?…]+/g)||[t||''],n=T.reduce((a,b)=>a+b.length,0)||1,R=[];let u=0,vor=null;const ganz=miene(t);
  for(const s of T){u+=s.length;let m=miene(s);m.frage=/\?/.test(s)?1:0;m.ausruf=/!/.test(s)?1:0;if(vor&&m.ex===vor.ex)m.stark=Math.max(m.stark,vor.stark*.9);if(m.ex==='neutral'||m.ex==='ernst'&&vor&&vor.ex!=='ernst')m={frage:m.frage,ausruf:m.ausruf,...(vor&&vor.ex!=='ernst'?{ex:vor.ex,stark:vor.stark*.35}:ganz.ex!=='neutral'&&!vor?{ex:ganz.ex,stark:0}:{ex:'neutral',stark:0})};R.push([u/n,m]);vor=m.ex==='neutral'?vor:m}
  return R}

/* ---------- Mund: Buchstaben werden zu Lippenformen [offen, rund] ---------- */
const LE_MUND={a:[1,0],ä:[.9,-.5],e:[.6,-.6],i:[.42,-1],o:[.85,1],ö:[.6,1],u:[.45,1],ü:[.35,1],y:[.35,.8],m:[0,0],b:[0,0],p:[0,0],f:[.12,-.3],v:[.12,-.3],w:[.18,0],l:[.4,-.2],r:[.45,0],h:[.5,0]};
function leMund(t,i){let m=null;for(let k=0;k<3;k++){const c=(t[i+k]||' ').toLowerCase();if(/[\s.,;:!?…„“"*]/.test(c))return m||[0,0];if(/[aeiouäöüy]/.test(c))return LE_MUND[c];m=m||LE_MUND[c]||[.25,-.2]}return m||[.25,0]}

// Grundstimmung: So sieht jemand aus, wenn der Satz selbst kein Gefühl verrät
const LE_ART={hasel:{f:.4},lyra:{f:.14},ivette:{f:.2},cassian:{f:.12},mila:{f:.4},hanne:{f:.35},kind:{f:.3},wirt:{f:.4},haendlerin:{f:.3},haendler:{f:.35},aurel:{f:.3},morla:{f:.22},serana:{f:.18},
  brann:{e:.25},sigrun:{e:.4},tarek:{e:.35},hedda:{e:.25},magnus:{e:.55},severus:{e:.6},imperia:{e:.4},wache:{e:.4},inquis:{e:.7},nyra:{t:.35},livia:{t:.35},mondlose:{t:.4},gesa:{t:.4},mara:{t:.2},fluechtling:{t:.4},fluechtlingin:{t:.4}};

/* ---------- Leben ---------- */
const LE={L:new Set(),an:0,ms:4,takt:33,t:0},LE_RUHIG=matchMedia('(prefers-reduced-motion: reduce)');
const leZ=(a,b)=>a+Math.random()*(b-a);
function lebendig(c,pl,o={}){
  const l={c,G:{...A_RUHE},Z:{w:0,t:0,f:0,e:0,stark:0},ph:Math.random()*9,key:'',t0:performance.now(),lid:performance.now()+leZ(500,2600),lidN:0,blick:0,ziel:[0,0],text:'',saetze:null,redeT:0,rede:0,schrei:0,tr:-1,weg:0,malen:null};
  const wer=q=>{const p=q.sh?{...q.o,w:null}:q.o,id=p.pid||p.fid,F=(id||p.nf)&&(AN_TIER[id]?{id}:aFigur(p));l.pl=q;l.o=p;l.F=F;l.key='';return!!F};
  if(!wer(pl))return null;
  l.b=document.createElement('canvas');l.b.width=A_BREITE;l.b.height=A_HOEHE;
  const h={
    // Spricht einen Text: Mund und Miene laufen in ruhigem Sprechtempo mit, auch wenn der Text schneller erscheint
    // de ist der deutsche Text für das Gefühl, t der sichtbare (kann englisch sein) für die Lippen
    sage(t,ex,de){const n=(t||'').length;l.text=t||'';l.saetze=ex?[[1,typeof ex==='string'?{ex,stark:miene(de??t).ex===ex?miene(de??t).stark:.3}:ex]]:leSaetze(de??t);l.satz=undefined;l.redeT=performance.now();l.dauer=Math.max(700,n*46);l.rede=Math.max(500,Math.min(3200,n*36));const m=l.saetze[0][1];h.zeige(m.ex,m.stark);return h},
    // Hat Kael das Lachen versetzt (hexenstory.js), zeigt das Gesicht keine Freude mehr
    zeige(ex,stark=0){if(ex==='freundlich'&&/^kael/.test(l.F.id)&&hzLast('L')){ex='neutral';stark=0}const M=A_MIENE[ex]||LE_ART[l.F.id]||{},v=l.Z.ex;Object.assign(l.Z,{w:0,t:0,f:0,e:0},M,{stark,ex});if(v&&v!==ex)l.lid=Math.min(l.lid,performance.now()+60);if(!(M.t&&stark>.15))l.weint=0;else if(!l.weint)l.weint=performance.now()+500;return h},
    wer(q){return wer(q)},still(){l.rede=0;return h},ende(){LE.L.delete(l)},
    // sofort: die Zielmiene ohne Übergang
    sofort(){for(const k of'wtfe')l.G[k]=l.Z[k];leMalen(l,performance.now(),16);return h},l};
  l.h=h;if(o.ruf)l.schrei=performance.now()+(o.ruf===1?900:o.ruf);
  if(o.text!=null)h.sage(o.text,o.ex,o.de);else h.zeige(o.ex||'neutral',o.stark||0);
  h.sofort();LE.L.add(l);if(!LE.an){LE.an=1;requestAnimationFrame(leTakt)}return h}
function leTakt(t){
  if(!LE.L.size){LE.an=0;return}requestAnimationFrame(leTakt);if(t-LE.t<LE.takt-4)return;const dt=Math.min(120,t-LE.t);LE.t=t;const jetzt=performance.now();
  for(const l of LE.L){if(!l.c.isConnected){LE.L.delete(l);continue}try{leMalen(l,jetzt,dt)}catch(e){LE.L.delete(l);console.error(e)}}
  // Braucht das Gerät zu lange, werden es weniger Bilder in der Sekunde
  LE.ms+=(performance.now()-jetzt-LE.ms)*.08;LE.takt=LE.ms>30?160:LE.ms>17?100:LE.ms>10?66:33}
const leRund=(v,n)=>Math.round(v*n)/n;
function leMalen(l,t,dt){
  const G=l.G,Z=l.Z,ruhig=LE_RUHIG.matches,zu=(k,z,ms)=>{G[k]+=(z-G[k])*(1-Math.exp(-dt/ms));if(Math.abs(z-G[k])<.004)G[k]=z},u=t-l.redeT,s=t/1000+l.ph;
  // Satz und Miene
  const spricht=l.rede>0&&u<l.rede||t<l.schrei;
  if(l.saetze&&l.saetze.length>1){const p=u/l.dauer;let i=l.saetze.findIndex(([e])=>p<e);if(i<0)i=l.saetze.length-1;if(i!==l.satz){l.satz=i;const m=l.saetze[i][1];l.h.zeige(m.ex,m.stark)}}else l.satz=0;
  const satz=l.saetze&&u<l.dauer+1200?l.saetze[l.satz][1]:{};
  for(const k of'wtfe')zu(k,Z[k]*(k==='e'?1:.8+.2*Z.stark),130);
  // Mund
  let auf=0,rund=0;if(t<l.schrei)auf=1.25+.12*Math.sin(t/38);else if(spricht&&l.text){const i=Math.floor(u/72)*2%Math.max(1,l.text.length),m=leMund(l.text,Math.min(l.text.length-1,Math.round(u/l.rede*l.text.length))||i);auf=m[0]*(Z.stark*.25+(Z.t?.7:.92));rund=m[1]}
  const lacht=Z.f&&Z.stark>.45;if(lacht&&!spricht)auf=u<l.dauer+900?.62+.22*Math.sin(t/62):0;
  zu('auf',auf,34);zu('rund',rund,50);zu('zahn',Z.w&&Z.stark>.3&&!spricht?1:0,90);zu('lach',lacht&&(!spricht||u%2600>900)&&u<l.dauer+2200?1:0,70);
  // Lider: zufällig, manchmal zweimal hintereinander; wer traurig ist, blinzelt langsamer und öfter
  if(t>=l.lid){const d=Z.t?240:165,q=(t-l.lid)/d;if(q>=1){G.zu=0;l.lid=t+(l.lidN?leZ(1500,4600):Math.random()<.16?(l.lidN=1,90):leZ(1500,4600)*(Z.t?.75:Z.w?1.35:1));if(l.lid-t>100)l.lidN=0}else G.zu=q<.32?q/.32:q<.55?1:1-(q-.55)/.45}
  const lid=G.zu;if(t<l.lid)G.zu=0;
  // Blick: meist geradeaus, ab und zu kurz zur Seite; Trauer sieht nach unten
  if(t>l.blick){const a=Math.random(),weg=a<(spricht?.3:.45)&&!Z.w;l.ziel=weg?[leZ(-1,1)<0?-leZ(4,8):leZ(4,8),leZ(-2,3)]:[leZ(-1,1),leZ(-.6,.6)];l.blick=t+(weg?leZ(450,1100):leZ(900,2800))}
  zu('bx',l.ziel[0],34);zu('by',l.ziel[1]+(Z.t?4.5:0),46);
  // Brauen heben sich bei Betonung
  zu('br',spricht&&!Z.w?Math.max(satz.frage?.9:satz.ausruf?.5:0,Math.sin(u/310+l.ph)*.6):satz.frage?.6:0,120);
  // Tränen laufen, solange es sehr traurig ist
  G.tr=l.weint&&t>l.weint?((t-l.weint)/3400)%1.25:-1;if(G.tr>1)G.tr=1;
  // Kopf: atmen, nicken beim Sprechen, zittern vor Wut, wippen beim Lachen
  if(!ruhig&&!l.pl.sh){const k=spricht?1:0;zu('neig',Math.sin(s*.62)*.008+k*Math.sin(u/270)*.012+(Z.t?.022:0)+(Z.f?-.016:0)+(satz.frage?-.022:0),90);
    zu('dx',Math.sin(s*.45)*1.6+(Z.w&&Z.stark>.3?Math.sin(t/17)*1.5:0),Z.w?12:90);zu('dy',Math.sin(s*1.5)*1.1+k*Math.abs(Math.sin(u/190))*2.6+(Z.t?3.5:0)+(Z.w?1.5:0)+(lacht?Math.sin(t/62)*3:0),lacht?30:80)}
  // Nur neu malen, wenn sich im Gesicht etwas bewegt hat; Rundung hält ruhige Gesichter billig
  const R={w:leRund(G.w,24),t:leRund(G.t,24),f:leRund(G.f,24),e:leRund(G.e,12),auf:leRund(G.auf,20),rund:leRund(G.rund,8),zahn:leRund(G.zahn,8),zu:leRund(lid,12),lach:leRund(G.lach,14),bx:leRund(G.bx,2),by:leRund(G.by,2),br:leRund(G.br,8),tr:G.tr<0?-1:leRund(G.tr,90),neig:leRund(G.neig,700),dx:leRund(G.dx,3),dy:leRund(G.dy,3)},key=Object.values(R).join();
  if(key!==l.key){l.key=key;const r=animeMalen(l.b,l.F,l.o,R);l.fertig=l.b;if(l.pl.sh&&r)l.fertig=animeSchatten(l.b,r,R,l.F,l.puffer||(l.puffer=[0,1,2].map(()=>{const c=document.createElement('canvas');c.width=A_BREITE;c.height=A_HOEHE;return c})))}
  const c=l.c;if(c.width!==A_BREITE){c.width=A_BREITE;c.height=A_HOEHE;c.classList.add('fein')}
  const x=c.getContext('2d'),at=ruhig?0:1.6+1.6*Math.sin(s*1.5);x.clearRect(0,0,c.width,c.height);x.drawImage(l.fertig,0,-at,A_BREITE,A_HOEHE+at)}
