/* ---------- Auftritte und Abgänge ----------
   Figuren tauchen in Szenen nicht mehr einfach auf, sie kommen ins Bild und gehen wieder hinaus.
   Es gibt drei Fälle, alle nur fürs Auge: am Spielstand und an gesperrten Feldern ändert sich nichts.
   1. Kartenfiguren (ents()): Kommt eine dazu, läuft sie herein. Fällt eine weg, läuft sie hinaus,
      nach einem Kampf löst sie sich auf. Während einer Szene wartet sie damit bis zum Schluss oder bis zum Stichwort.
   2. Gäste: Wer in einer Szene spricht und nicht auf der Karte steht. Gefährten treten neben Kael und
      schließen sich danach wieder an, alle anderen kommen vom Bildrand.
   3. Stichwörter (AU_STICH): Erzähltexte, bei denen jemand kommt oder geht.
   Neue Szene: meist reicht say(). Nur wenn der Text einen Auftritt oder Abgang erzählt, eine Zeile in AU_STICH. */
const AU={S:null,map:null,x:0,y:0,alt:new Map(),geister:[],an:{},gaeste:{},frueher:{},fort:new Set(),stich:new Set(),kampf:false,kael:null,rein:false};
const AU_FELD=125,AU_RENN=80,AU_MAX=9; // Millisekunden je Feld (gehen, rennen), längster Weg in Feldern
// Bleiben nach dem Kampf stehen, weil die Szene mit ihnen weitergeht
const AU_BLEIBT=new Set(['tarek2','tarek3','tarek3a','tarek3b']);
const AU_RENNT=/^tarek(1|3)/;
// Erscheinen erst beim Stichwort, obwohl der Spielstand sie schon früher kennt
const AU_WARTET={ef4:'Schritte zwischen den Mauern.'};
// Stimmen ohne Körper: hier läuft niemand ins Bild
const AU_OHNE=new Set(['Kael','Kaela','Schatten','Schattenkind','Huhn']);
// Figuren ohne eigenes Porträt, die trotzdem ins Bild kommen
const AU_LOOK={Werwolf:'werwolf','Kopfgeldjäger':'raeuber'};
// [Anfang des Textes, wer kommt, wer geht, Art]. Art: 'geist' blendet ein oder aus, 'renn' läuft schnell. #name:look ist jemand ohne Namen.
const AU_STICH=[
 ['Der König wendet sich ab','','König Severus'],
 ['Lyra und Brann schließen sich an.','Lyra,Brann',''],
 ['Hinter einer Säule tritt Aurelian hervor.','Aurelian',''],
 ['Gestalten in violetten Kutten treten aus der Dunkelheit.','Dämmerkultist,#k2:kultistin',''],
 ['Sie verneigen sich und verschwinden zwischen den Bäumen.','','Dämmerkultist,#k2:kultistin'],
 ['Ein Bote in Rot und Gold reitet heran','#bote:koenigsritter','','renn'],
 ['Zwischen den Bäumen leuchten zwei gelbe Augen.','Werwolf',''],
 ['Wieder diese gelben Augen am Waldrand.','Werwolf',''],
 ['Der Werwolf verschwindet zwischen den Bäumen','','Werwolf'],
 ['Eine Gestalt kniet über Kaels Gepäck.','Serana','','geist'],
 ['Am Morgen führt Serana die Gruppe','','Serana'],
 ['Als der letzte Jäger fällt, tritt Serana','Serana',''],
 ['Serana verschwindet zwischen den Felsen.','','Serana'],
 ['Schritte im Nebel. Eine junge Frau','Ivette',''],
 ['Lyra verschwindet im Nebel.','','Lyra'],
 ['Cassian geht.','','Cassian'],
 ['Cassian geht, ohne sich umzudrehen.','','Cassian'],
 ['Brann geht, ohne sich umzudrehen.','','Brann'],
 ['Brann schultert seine Axt und steigt allein','','Brann'],
 ['Schritte hinter euch. Eine vertraute Axt','Brann',''],
 ['Der Fremde verschwindet zwischen den Bäumen.','','Tarek','renn'],
 ['Als die Ordensritter kommen, sind Tarek','','Tarek','renn'],
 ['Tarek flieht mit den Kindern','','Tarek','renn'],
 ['Kaels Klinge fährt herab. Doch da ist nur Asche.','','Tarek','geist'],
 ['Tarek steht auf und verschwindet zwischen den Felsen.','','Tarek'],
 ['Tarek geht voraus in die Nacht.','','Tarek'],
 ['Tarek wischt sich das Blut von der Lippe und geht.','','Tarek'],
 ['Der Fremde taumelt zurück in die Nacht.','','Tarek,Siedlerin'],
 ['Emmerich verschwindet im Nebel.','','Emmerich'],
 ['Als ihr euch umdreht, ist Hedda im Nebel verschwunden.','','Mutter Hedda','geist'],
 ['Imperia tritt zurück in die Dunkelheit.','','Imperia','geist'],
 ['Imperia nickt Kael zu und tritt in die Dunkelheit.','','Imperia','geist'],
 ['Der Bergmann lächelt und löst sich auf.','','Bergmann','geist'],
 ['Schritte auf dem Steg. Eine Streife','Inquisitor,#rt:ritter',''],
 ['Schritte zwischen den Mauern.','',''],
 ['Hörner hinter euch.','Wolfsritter,#kw:kriegswolfK','','renn'],
 ['Wulfhart führt den hinkenden Grau','','Marschall Wulfhart'],
 ['Durch eine Seitentür der Krypta schlüpfen','Mutter Hedda',''],
 ['Irgendwo im Seitenschiff zerspringt Glas.','Imperia','','geist'],
 ['Im Mittelgang steht Bruder Benedikt','Bruder Benedikt',''],
 ['Schwere Schritte auf dem Marmor.','Feldherr Magnus,#g1:koenigsritter,#g2:koenigsritter',''],
 ['Neben ihm steht Cassian.','Cassian',''],
 ['Am Rand der Halle stehen Leute','Mutter Hedda',''],
 ['Aus den Schatten der Säulen tritt','Imperia','','geist'],
 ['Ein Mann mit zerbrochenem Siegel tritt neben Kael.','Tarek',''],
 ['Hinter Magnus tritt ein Mann','Tarek',''],
 ['Zwischen den Säulen steht eine Frau aus Schatten.','Die Mondlose','','geist'],
 ['Livia legt Kael die Hand an die Wange.','','Die Mondlose,Livia','geist'],
 ['Die Schatten hinter ihr zerfallen.','','Die Mondlose','geist']
];

/* ---------- Wege ---------- */
function auKamera(){const m=MAPS[S.map],mw=m.rows[0].length*T,mh=m.rows.length*T;return[Math.max(0,Math.min(mw-W,P.px+8-W/2)),Math.max(0,Math.min(mh-H,P.py+8-H/2))]}
function auImBild(x,y){const[ox,oy]=auKamera(),a=x*T-ox,b=y*T-oy;return a>-T&&a<W&&b>-T/2&&b<H+T/2}
// Alle Felder, die man von (x,y) aus erreicht, die nächsten zuerst. Jedes kennt über „von“ den Weg zurück.
function auFelder(x,y,max,voll){
  const m=MAPS[S.map],start={x,y,d:0,von:null},da=new Set([x+','+y]),r=[start];
  for(let i=0;i<r.length;i++){const f=r[i];if(f.d>=max)continue;
    for(const[dx,dy]of[[0,1],[1,0],[-1,0],[0,-1]]){const a=f.x+dx,b=f.y+dy,k=a+','+b;
      if(da.has(k)||b<0||a<0||b>=m.rows.length||a>=m.rows[0].length||SOLID.has(tileAt(m,a,b))||voll&&voll.has(k))continue;
      da.add(k);r.push({x:a,y:b,d:f.d+1,von:f})}}
  return r;
}
const auWeg=f=>{const w=[];for(;f;f=f.von)w.push([f.x,f.y]);return w};// vom gefundenen Feld zurück zum Start
function auVoll(){const v=new Set(ents().map(e=>e.x+','+e.y));for(const k in AU.gaeste){const e=AU.gaeste[k].e;v.add(e.x+','+e.y)}return v}
// Weg vom Bildrand oder nächsten Ausgang bis (x,y)
function auRandweg(x,y){
  const v=auVoll();v.add(S.x+','+S.y);v.delete(x+','+y);
  const r=auFelder(x,y,AU_MAX,v),ex=MAPS[S.map].exits||[];
  return auWeg(r.find(f=>f.d&&(!auImBild(f.x,f.y)||ex.some(e=>e.x===f.x&&e.y===f.y)))||r.filter(f=>f.d<=4).pop());
}
function auZu(x,y,zx,zy){const v=auVoll();v.delete(zx+','+zy);const f=auFelder(x,y,14,v).find(f=>f.x===zx&&f.y===zy);return f?auWeg(f).reverse():null}

/* ---------- Bewegung: b={weg,t0,ms,art,raus} ---------- */
function auBewegung(weg,raus,art){
  if(art==='geist'||art==='fall'||!weg||weg.length<2)return{weg:null,t0:now,ms:art==='fall'?620:700,raus,art:art||'geist'};
  const[ex,ey]=raus?weg[weg.length-1]:weg[0];
  return{weg,t0:now,ms:(weg.length-1)*(art==='renn'?AU_RENN:AU_FELD),raus,art:art||'geh',blende:auImBild(ex,ey)&&art!=='kael'};
}
const auFertig=b=>now-b.t0>=b.ms;
function auStell(e,b){
  const k=Math.max(0,Math.min(1,(now-b.t0)/b.ms));
  if(!b.weg)return{...e,alpha:b.raus?1-k:k};
  const n=b.weg.length-1,p=k*n,i=Math.min(n-1,Math.floor(p)),q=p-i,[ax,ay]=b.weg[i],[bx,by]=b.weg[i+1];
  const r={...e,wx:(e.wx||0)+(ax+(bx-ax)*q-e.x)*T,wy:(e.wy||0)+(ay+(by-ay)*q-e.y)*T};
  if(k<1)r.geh={x:bx-ax,y:by-ay};
  if(b.blende){const s=(now-b.t0)/260,z=(b.t0+b.ms-now)/260;r.alpha=Math.max(0,Math.min(1,b.raus?z:s))}
  return r;
}

/* ---------- Wer ist wer ---------- */
function auWer(name){// Name aus say() oder #name:look (name darf auch die Kennung einer Kartenfigur sein)
  if(name[0]==='#'){const[id,look]=name.split(':');return LK[look]?{name,keys:[id,id.slice(1)],lk:LK[look]}:null}
  if(AU_OHNE.has(name)||S.party[0]&&S.party[0].n===name)return null;
  const m=S.party.find(x=>x.n===name),id=m?m.id:BASE[name.toLowerCase()]?name.toLowerCase():name===BASE.wolf.n?'wolf':null,look=AU_LOOK[name]||PORT[name];
  if(!id&&!look)return null;
  const p=AU_LOOK[name]?{o:LK[look]}:portraitLook(name);if(!p||!p.o)return null;
  return{name,keys:[id,look].filter(Boolean),lk:p.o,shadow:p.sh,held:id};
}
const auPasst=(e,w)=>w.keys.some(k=>k===e.look||k===e.id||e.lk&&(k===e.lk.pid||e.lk===LK[k]));
const auGefolge=w=>!!w.held&&has(w.held);
function auGast(w){for(const k in AU.gaeste){const q=AU.gaeste[k];if(!q.geht&&w.keys.some(x=>q.w.keys.includes(x)))return q}return null}
function auDa(w){return auGast(w)||AU.geister.find(q=>q.wartet&&auPasst(q.e,w))
  // auch wer eben erst aus dem Spielstand gefallen ist und noch im letzten Bild stand
  ||[...ents(),...(AU.map===S.map?AU.alt.values():[])].find(e=>!AU.fort.has(e.id)&&(e.look||e.lk)&&auPasst(e,w))}

/* ---------- Gäste ---------- */
function auPlatz(w,von){
  const v=auVoll();v.delete(S.x+','+S.y);const r=auFelder(S.x,S.y,4,v).filter(f=>f.d&&auImBild(f.x,f.y)&&!(MAPS[S.map].exits||[]).some(e=>e.x===f.x&&e.y===f.y));
  if(!r.length)return null;
  const[dx,dy]=Object.values(DV)[S.dir];
  // Gefährten stehen neben oder hinter Kael, andere ihm gegenüber
  const wert=f=>{const vor=(f.x-S.x)*dx+(f.y-S.y)*dy;return von==='kael'?f.d*2+(vor>0?3:0)+(vor<0?.5:0):Math.abs(f.d-2)*2+(vor>0?0:3)+Math.abs((f.x-S.x)*dy+(f.y-S.y)*dx)};
  return r.sort((a,b)=>wert(a)-wert(b))[0];
}
function auHerein(w,art,rand){
  const alt=AU.frueher[w.name],kael=auGefolge(w)&&!rand,f=alt||auPlatz(w,kael?'kael':'rand');if(!f)return null;
  delete AU.frueher[w.name];for(const k in AU.gaeste)if(AU.gaeste[k].w.name===w.name)delete AU.gaeste[k];
  const weg=alt||art==='geist'?null:kael?auWeg(f).reverse():auRandweg(f.x,f.y);
  const q=AU.gaeste[w.name]={w,e:{id:'gast_'+w.name,x:f.x,y:f.y,lk:w.lk,shadow:w.shadow},b:auBewegung(weg,false,weg?art||(kael?'kael':'geh'):'geist')};
  if(alt)q.b.ms=150;
  return q;
}
function auHinaus(q,art){// Gast oder wartende Figur verlässt das Bild
  if(q.geht)return;q.geht=1;q.wartet=0;
  const mit=q.w?auGefolge(q.w):S.party.some(m=>q.e.lk&&(m.id===q.e.id||q.e.lk.pid&&q.e.lk.pid===lookOf(m).pid));
  const weg=art==='geist'||art==='fall'?null:mit?auZu(q.e.x,q.e.y,S.x,S.y):auRandweg(q.e.x,q.e.y).reverse();
  q.b=auBewegung(weg,true,weg&&mit?'kael':art);
}

/* ---------- Stichwörter und Sprecher ---------- */
function auStichwort(text){
  if(mode!=='walk'||!S||S.rb||typeof text!=='string')return 0;
  let dauer=0;
  const z=AU_STICH.find(z=>text.startsWith(z[0]));if(!z)return 0;
  AU.stich.add(z[0]);
  for(const n of z[1].split(',').filter(Boolean)){const w=auWer(n);if(w&&!auDa(w)){const q=auHerein(w,z[3],true);if(q)dauer=Math.max(dauer,q.b.ms)}}
  for(const n of z[2].split(',').filter(Boolean)){
    const w=auWer(n)||{keys:[]};let q=auDa(w);
    if(!q&&w.held)q=auHerein(w,'geist');// ging, ohne vorher zu sprechen
    if(!q)continue;
    if(!q.e){AU.fort.add(q.id);q={e:{...q,id:'ab_'+q.id}};AU.geister.push(q)}
    auHinaus(q,z[3]);dauer=Math.max(dauer,q.b.ms);
    if(n==='Tarek')for(const k of AU.geister)if(k.wartet&&/^ab_tarek/.test(k.e.id))auHinaus(k,z[3]);// die Kinder laufen mit
  }
  return dauer;
}
// Wartet, bis die Bewegung vorbei ist. OK oder Zurück überspringt sie
function auWarte(ms,danach){
  return new Promise(res=>{
    let t;const h={on(a){if(a==='ok'||a==='cancel')fertig()}};
    const fertig=()=>{clearTimeout(t);const i=stack.indexOf(h);if(i<0)return;stack.splice(i,1);if(danach)danach();res()};
    stack.push(h);t=setTimeout(fertig,ms);
  });
}
// Gibt nur dann ein Versprechen zurück, wenn der Text auf den Auftritt warten soll
function auSprecher(name){
  if(mode!=='walk'||!S||S.rb||fade>.5||!busy||!name)return null;
  const w=auWer(gG(name));if(!w||auDa(w)||AU.gefallen&&AU.gefallen.some(e=>auPasst(e,w)))return null;
  const q=auHerein(w);if(!q||auGefolge(w)||!q.b.weg)return null;
  return auWarte(q.b.ms,()=>{q.b.t0=now-q.b.ms});
}
{const alt=say;say=function(name,text,o={}){
  if(o.narr){
    const bewegt=!name&&auStichwort(text),p=alt(name,text,o);
    // Der Erzähltext rückt aus der Bildmitte, damit man sieht, wer kommt oder geht
    if(bewegt){const d=[...UI.querySelectorAll('.dlg.narr')].pop();if(d)d.classList.add(P.py-auKamera()[1]>H*.56?'oben':'unten')}
    return p}
  const p=auSprecher(name);return p?p.then(()=>alt(name,text,o)):alt(name,text,o)}}
{const alt=ask;ask=function(text,...r){const ms=auStichwort(text);return ms?auWarte(ms).then(()=>alt(text,...r)):alt(text,...r)}}
{const alt=battle;battle=function(...a){
  // Wer vor dem Kampf da war und danach weiterspricht, steht wieder an seinem Platz
  if(S&&mode==='walk'){for(const k in AU.gaeste){const q=AU.gaeste[k];if(!q.geht)AU.frueher[k]={x:q.e.x,y:q.e.y}}AU.gaeste={};AU.kampf=true}
  return alt(...a)}}

/* ---------- Kael geht durch einen Ausgang und kommt auf der anderen Seite herein ---------- */
{const alt=go;go=async function(map,x,y){
  const ex=(MAPS[S.map].exits||[]).some(e=>e.x===S.x&&e.y===S.y&&e.to===map);
  AU.rein=ex;if(ex)AU.kael={dir:S.dir,t0:now,raus:1};
  return alt(map,x,y)}}
function auKael(){
  const b=AU.kael;if(!b)return null;
  const k=(now-b.t0)/(b.raus?260:360);if(k>=1&&!b.raus){AU.kael=null;return null}
  const[dx,dy]=Object.values(DV)[b.dir],s=(b.raus?Math.min(1,k):k-1)*T*1.4;
  return{x:dx*s,y:dy*s,st:[1,0,2,0][Math.floor(now/90)%4]};
}

/* ---------- Jedes Bild: Kartenfiguren vergleichen, Bewegungen anwenden ---------- */
function auftrittListe(es){
  const figur=e=>(e.look||e.lk)&&!e.prop,sprung=Math.abs(S.x-AU.x)+Math.abs(S.y-AU.y)>2,neu=S!==AU.S||S.map!==AU.map;
  if(neu){AU.gaeste={};AU.frueher={};AU.fort.clear();
    AU.kael=null;if(AU.rein){const[dx,dy]=Object.values(DV)[S.dir],t=tileAt(MAPS[S.map],S.x-dx,S.y-dy);
      if(!(MAPS[S.map].rows[S.y-dy]||[])[S.x-dx]||!SOLID.has(t))AU.kael={dir:S.dir,t0:now}}
    AU.rein=false}
  if(!busy){AU.stich.clear();if(AU.kael&&AU.kael.raus)AU.kael=null}
  es=es.filter(e=>!(busy&&AU_WARTET[e.id]&&!AU.stich.has(AU_WARTET[e.id])&&!AU.alt.has(e.id)));
  const jetzt=new Map(es.filter(figur).map(e=>[e.id,e]));
  if(neu||sprung||fade>.5){AU.geister=[];AU.an={}}
  else{
    for(const[id,e]of AU.alt)if(!jetzt.has(id)&&!AU.fort.has(id)&&auImBild(e.x,e.y)){
      const q={e:{...e,id:'ab_'+id},b:null,wartet:1};delete q.e.wx;delete q.e.wy;delete q.e.geh;if(e.wx&&!e.geh)q.e.wx=e.wx;
      AU.geister.push(q);
      if(AU.kampf&&!AU_BLEIBT.has(id)){(AU.gefallen=AU.gefallen||[]).push(e);auHinaus(q,'fall')}}
    for(const[id,e]of jetzt){const v=AU.alt.get(id);
      if(v){if((v.x!==e.x||v.y!==e.y)&&!e.geh&&!v.geh&&auImBild(e.x,e.y)){const w=auZu(v.x,v.y,e.x,e.y);if(w)AU.an[id]=auBewegung(w,false,'kael')}continue}
      // Dieselbe Person unter neuem Namen (zum Beispiel ein Gast, der jetzt auf der Karte steht) geht von ihrem alten Platz aus los
      const g=AU.geister.find(q=>q.wartet&&(q.e.look&&q.e.look===e.look||q.e.lk&&e.lk&&q.e.lk.pid&&q.e.lk.pid===e.lk.pid)),k=g?null:Object.keys(AU.gaeste).find(k=>auPasst(e,AU.gaeste[k].w));
      const a=g?g.e:k?AU.gaeste[k].e:null;
      if(g)AU.geister.splice(AU.geister.indexOf(g),1);if(k)delete AU.gaeste[k];
      if(!auImBild(e.x,e.y)||a&&a.x===e.x&&a.y===e.y)continue;
      AU.an[id]=auBewegung(a?auZu(a.x,a.y,e.x,e.y):auRandweg(e.x,e.y),false)}
  }
  if(!busy){// Szene vorbei: alle gehen ihrer Wege
    for(const q of AU.geister)if(q.wartet)auHinaus(q,AU_RENNT.test(q.e.id.slice(3))?'renn':undefined);
    for(const k in AU.gaeste)auHinaus(AU.gaeste[k]);
    AU.kampf=false;AU.gefallen=null;AU.frueher={}}
  AU.S=S;AU.map=S.map;AU.x=S.x;AU.y=S.y;AU.alt=jetzt;
  for(const id of AU.fort)if(!jetzt.has(id))AU.fort.delete(id);
  AU.geister=AU.geister.filter(q=>q.wartet||!auFertig(q.b));
  for(const k in AU.gaeste){const q=AU.gaeste[k];if(q.geht&&auFertig(q.b))delete AU.gaeste[k]}
  const r=es.filter(e=>!AU.fort.has(e.id)).map(e=>{const b=AU.an[e.id];if(!b)return e;if(auFertig(b)){delete AU.an[e.id];return e}return auStell(e,b)});
  for(const q of[...AU.geister,...Object.values(AU.gaeste)]){
    const e=q.b?auStell(q.e,q.b):q.e;r.push(e);
    if(q.b&&q.b.art==='fall'&&WX.wisp.length<60)for(let i=0;i<2;i++)WX.wisp.push({x:e.x*T+2+Math.random()*12,y:e.y*T-6+Math.random()*20,t0:now,life:500+Math.random()*500,col:pick(e.shadow?['#2a1040','#4b206b','#6c3399']:['#f4e8c0','#c8b890','#8a7a6a'])})}
  return r;
}
