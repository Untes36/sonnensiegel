// Sunseal · „Kerzen löschen“: das Kartenspiel in der Taverne. Karten aus besiegten Gegnern, Spieltisch, fünf Gäste, Gewinne
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach nimmerstory.js, vor risse.js).
/* Regeln: 7 Karten und 3 Kerzen je Seite, 6 Runden, die Seiten greifen abwechselnd an. Der Angreifer legt offen, der andere wehrt mit einer
   Karte ab. Angriff höher als Verteidigung: beim Verteidiger geht eine Kerze aus. Beide Karten sind danach weg.
   Mehr Kerzen gewinnt, bei Gleichstand entscheidet die übrige Karte (Angriff + Verteidigung, dann der höhere Angriff).
   Zustand: S.karten={stapel:[ids], sieg:{gast:1}, da:{id:1} schon angesehene Karten} (bleibt im Neuen Spiel+)
     S.flags: kpRuf Lutz hat eingeladen, kpRegeln Regeln gelesen, kpKipp gekippte Karte bemerkt, kpAlle alle geschlagen,
              kpGold / kpGoldK was Kael in diesem Kapitel gewonnen hat
   Neuer Gegner im Spiel: nichts zu tun, die Werte kommen aus EN. */

/* ---------- Karten und Werte ---------- */
const KP_QUOTE=[[.25,0],[.39,.25],[.455,.5],[.53,.75],[.69,.9],[1.4,1]]; // Verteidigung/Angriff im Kampf: wie viel davon auf die Verteidigung der Karte geht
const kpKlemm=(x,a,b)=>Math.max(a,Math.min(b,x));
const KP_WERT={};
for(const id in EN){const e=EN[id],s=8+Math.round(6*kpKlemm((Math.log(e.atk*Math.sqrt(e.hp))-3.9)/3.4,0,1)),r=kpKlemm(e.def/e.atk,.25,1.4);
  let q=1;for(let i=1;i<KP_QUOTE.length;i++){const[a,b]=KP_QUOTE[i-1],[c,d]=KP_QUOTE[i];if(r<=c){q=b+(d-b)*(r-a)/(c-a);break}}
  const v=Math.round(s*(.22+.42*q));KP_WERT[id]=[s-v,v]}
// Besondere Karten: gibt es nur für den ersten Sieg gegen einen Gast
const KP_EXTRA={
  kpkruemel:{n:'Krümel',en:'Crumb',v:[3,8]},kpelsbeth:{n:'Schankmagd Elsbeth',v:[7,5],look:'elsbeth'},kpgundel:{n:'Wirtin Gundel',en:'Innkeeper Gundel',v:[5,8],look:'gundel'},
  kpwim:{n:'Würfel-Wim',v:[9,4],look:'wim'},kpnox:{n:'Nox',v:[9,5],look:'nox'}};
for(const id in KP_EXTRA)if(KP_EXTRA[id].en)I18N_D[KP_EXTRA[id].n]=I18N_D[KP_EXTRA[id].n]||KP_EXTRA[id].en;
const kpS=()=>S.karten=S.karten||{stapel:[],sieg:{},da:{}};
// Steht im Monsterbuch die Wahrheit über einen „Schatten“, zeigt auch seine Karte den Menschen: kaum Angriff, viel Schutz
const kpKippt=id=>!KP_EXTRA[id]&&mbOpfer(id)&&(!S.seal||mbStufe(id)===mbMax(id));
let kpWert=id=>{if(KP_EXTRA[id])return KP_EXTRA[id].v;const v=KP_WERT[id];return kpKippt(id)?[1,Math.min(7,v[0]+v[1]-1)]:v};
const kpSumme=id=>{const v=kpWert(id);return v[0]+v[1]};
const kpBoss=id=>!KP_EXTRA[id]&&!!EN[id].boss;
const kpName=id=>gT(KP_EXTRA[id]?KP_EXTRA[id].n:kpKippt(id)?EN[id].tn:EN[id].n);
const KP_LEIH=['schleim','kraehe','spinne','bandit','golem','krabbe','skelett']; // für alle, die noch kaum etwas besiegt haben
function kpMeine(){
  const a=Object.keys(EN).filter(id=>S.bes&&S.bes[id]&&S.bes[id].k>0);
  for(const g in KP_GAST)if(kpS().sieg[g])a.push(KP_GAST[g].karte);
  if(a.filter(id=>!kpBoss(id)).length<7)for(const id of KP_LEIH)if(!a.includes(id))a.push(id);
  return a.sort((a,b)=>kpSumme(b)-kpSumme(a));
}
// Ein ordentlicher Stapel aus dem, was da ist: drei zum Angreifen, drei zum Abwehren, eine für den Schluss
function kpAuto(ids,fest=[]){
  const st=fest.filter(id=>ids.includes(id)).slice(0,7);let boss=st.some(kpBoss);
  const nimm=f=>{if(st.length>=7)return;const k=ids.filter(id=>!st.includes(id)&&!(boss&&kpBoss(id))).sort((a,b)=>f(kpWert(b))-f(kpWert(a)))[0];if(k){st.push(k);boss=boss||kpBoss(k)}};
  const A=v=>v[0]+.3*v[1],V=v=>v[1]+.3*v[0];for(const f of[A,V,A,V,A,V,v=>v[0]+v[1]])nimm(f);
  while(st.length<7&&st.length<ids.length){const n=st.length;nimm(v=>v[0]+v[1]);if(st.length===n)break}
  return st;
}
function kpStapel(){const K_=kpS(),m=kpMeine();let b=0;K_.stapel=K_.stapel.filter((id,i,l)=>m.includes(id)&&l.indexOf(id)===i&&!(kpBoss(id)&&b++));if(K_.stapel.length<7)K_.stapel=kpAuto(m,K_.stapel);return K_.stapel}

/* ---------- Gäste ---------- */
// ki 0 spielt drauflos, 1 legt immer die stärkste Karte, 2 überlegt. ab: So viel schwächer als Kaels bester Stapel sind seine Karten (Durchschnitt aus Angriff + Verteidigung)
const KP_GAST={
  tvlutz:{n:'Gardist Lutz',kurz:'Lutz',ki:0,ab:-0.4,karte:'kpkruemel',
    frage:['Eine Runde „Kerzen löschen“? Bodo spielt nicht mehr mit mir. Er verliert so ungern.','How about a round of Candles Out? Bodo won’t play me anymore. He hates losing.'],
    sieg:['Verloren! Sagt es bloß nicht Bodo. ...Er hat zugesehen, oder?','I lost! Don’t you dare tell Bodo. ...He was watching, wasn’t he?'],
    verl:['Gewonnen! Gegen Euch! Das glaubt mir in der Kaserne kein Mensch.','I won! Against you! Nobody at the barracks is going to believe me.'],
    gabe:['Hier, die habe ich selbst gemalt. Krümel hat eine Stunde lang stillgehalten. Er hat geschlafen.','Here, I painted this one myself. Crumb held still for a whole hour. He was asleep.']},
  tvalheit:{n:'Tuchhändlerin Alheit',kurz:'Alheit',ki:1,ab:-0.8,karte:'kpelsbeth',
    frage:['Eine Partie? Ich spiele nie, um zu gewinnen. Es passiert mir einfach.','A game? I never play to win. It just keeps happening to me.'],
    sieg:['Nun gut. Verluste gehören zum Geschäft. Man sollte sie nur nicht zur Gewohnheit machen.','Very well. Losses are part of the business. One just shouldn’t make a habit of them.'],
    verl:['Seht Ihr? Schon wieder passiert.','You see? It happened again.'],
    gabe:['Die hier wollte man mir auf jedem Markt abkaufen. Elsbeth mit acht Krügen. Ein seltener Druck.','People have tried to buy this one off me at every market. Elsbeth with eight mugs. A rare print.']},
  tvtrude:{n:'Alte Trude',kurz:'Trude',ki:2,ab:-0.8,karte:'kpgundel',
    frage:['Setz dich, {Junge|Mädchen}. Ich spiele das seit einundvierzig Jahren. Früher standen auf den Karten noch Namen, keine Fratzen.','Sit down, {lad|lass}. I’ve been playing this for forty-one years. The cards used to have names on them back then, not monsters.'],
    sieg:['Gut gespielt. Du überlegst, bevor du etwas opferst. Das tun die wenigsten.','Well played. You think before you sacrifice something. Very few people do.'],
    verl:['Zu hastig, {Junge|Mädchen}. Man muss nicht jeden Angriff abwehren. Manchmal lässt man eine Kerze ausgehen und behält die gute Karte.','Too hasty, {lad|lass}. You don’t have to stop every attack. Sometimes you let a candle go out and keep the good card.'],
    gabe:['Nimm die mit Gundel. An der kommt keiner vorbei. Im Spiel auch nicht.','Take the one with Gundel. Nobody gets past her. Not in the game, either.']},
  tvwim:{n:'Würfel-Wim',kurz:'Wim',ki:2,ab:-1.1,karte:'kpwim',
    frage:['Karten? Gern! Ich spiele immer ehrlich. Merkt Euch trotzdem gut, was schon auf dem Tisch lag.','Cards? Gladly! I always play fair. Still, you might want to remember what’s already been on the table.'],
    sieg:['Das gibt’s doch nicht. Ich hatte alles genau geplant! Also... gehofft. Ich hatte gehofft.','I don’t believe it. I had it all planned out! I mean... hoped. I had hoped.'],
    verl:['Reines Können! Und ein klein wenig Ärmel.','Pure skill! And just a little bit of sleeve.'],
    gabe:['Meine Lieblingskarte. Das bin ich. Den Hut haben sie gut getroffen.','My favorite card. That’s me. They got the hat just right.']},
  tvkapuze:{n:'Gast mit Kapuze',kurz:'Gast',ki:2,ab:-0.6,karte:'kpnox',
    frage:['Am Ende geht jede Kerze aus. Die Frage ist nur, welche zuletzt.','Every candle goes out in the end. The only question is which one goes last.'],
    sieg:['Eine brennt noch. Eure. Das hatte ich nicht erwartet.','One is still burning. Yours. I didn’t expect that.'],
    verl:['Dunkel. Seht Ihr, wie ruhig es dann wird?','Dark. Do you see how quiet it gets?'],
    gabe:['Den habe ich nachts am Stadtrand gesehen. Nox heißt er, sagen die Leute. Er sah mich an, als wüsste er alles.','I saw him one night at the edge of the city. Nox is his name, they say. He looked at me as if he knew everything.']}
};
const KP_ZU=['Vier Leute hier spielen besser, als sie zugeben. Lutz, Alheit, Trude und Wim. Schlagt sie alle, dann mische ich die Karten.','Four people here play better than they let on. Lutz, Alheit, Trude and Wim. Beat them all, and I’ll shuffle the cards.'];
const KP_STARK=[10.8,11.4,12.4]; // stärker werden die Karten der Gäste in Kapitel 2, 3, 4 nicht. Wer mehr sammelt, hat es leichter
const KP_GRENZE=300,KP_EINSATZ=[10,25,50]; // mehr Gold gibt es in einem Kapitel nicht zu gewinnen
// Diese Karten dürfen die Gäste immer haben. Alles andere nur, wenn Kael es schon gesehen hat (sonst verraten sie etwas)
const KP_FREI=['schleim','kraehe','spinne','bandit','banditin','raeuber','skelett','kroete','krabbe','golem','schrat','harpyie','flatter','wyrm','schlick','aschhund','scheuche','rostwache','glutgeist','eisgeist','nebeleule','alraune','fangbluete','kristallskorpion','grabwicht','grottenolm','sirene','sirenep','sirenem'].filter(id=>EN[id]);
const kpPool=()=>[...new Set([...KP_FREI,...Object.keys(EN).filter(id=>S.bes&&S.bes[id]&&S.bes[id].s)])];
const kpStufe=()=>kpKlemm((S.chap||2)-2,0,2);
let KP_STREU=3.2; // Zufall beim Zusammenstellen
function kpGegner(g){
  const mein=kpAuto(kpMeine()).reduce((s,id)=>s+kpSumme(id),0)/7,G=KP_GAST[g];
  const t=Math.min(KP_STARK[kpStufe()],mein)+G.ab,pool=kpPool(),st=[];
  for(const rolle of[1,-1,1,-1,1,-1,0]){const boss=st.some(kpBoss);
    const k=pool.filter(id=>!st.includes(id)&&!(boss&&kpBoss(id))).map(id=>{const v=kpWert(id);return[Math.abs(v[0]+v[1]-t)-.5*rolle*(v[0]-v[1])+Math.random()*KP_STREU,id]}).sort((a,b)=>a[0]-b[0])[0];st.push(k[1])}
  return st;
}
// Was legt der Gast?
const kpMax=(h,f)=>h.reduce((b,id)=>b==null||f(kpWert(id))>f(kpWert(b))?id:b,null);
const kpKiA=(ki,h)=>ki===0&&Math.random()<.5?pick(h):kpMax(h,v=>ki<2?v[0]:v[0]-.6*v[1]);
function kpKiV(ki,h,a){if(ki===0&&Math.random()<.4)return pick(h);if(ki<2)return kpMax(h,v=>v[1]);
  const ok=h.filter(id=>kpWert(id)[1]>=a);return ok.length?kpMax(ok,v=>-v[0]-.8*v[1]):kpMax(h,v=>-v[0]-v[1])}

/* ---------- Kartenbild ---------- */
const kpBilder=new Map();
function kpBild(id){
  const w=kpKippt(id),key=id+(w?'w':'')+(id==='lyra'?S.chap:'');if(kpBilder.has(key))return kpBilder.get(key);
  const c=document.createElement('canvas');
  if(!KP_EXTRA[id])mbBild(c,id,w?'wahr':'orden');
  else{c.width=240;c.height=192;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
    if(id==='kpkruemel')x.drawImage(tbBild('hundbraun',{a:'s',f:0,g:'steh',k:0,w:0,m:0}).c,-76,-155,48*8,44*8);
    else{const lk=id==='kpnox'?lookOf(mkMember('wolf')):LK[KP_EXTRA[id].look],k=gbKasten(lk),z=Math.max(1,Math.min(6,Math.floor(Math.min(232/k.w,184/k.h)*2)/2));fig({...lk,pose:'idle',eye:'open'},Math.round(120-(k.x+k.w/2)*z),Math.round(96-(k.y+k.h/2)*z),z,{ctx:x,hd:1})}}
  // Kurze Blob-Adresse statt langer Bilddaten: Die großen Tasten am Handy vergleichen ihren Inhalt ständig
  const b=atob(c.toDataURL().split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
  const url=URL.createObjectURL(new Blob([u],{type:'image/png'}));kpBilder.set(key,url);return url;
}
const KP_A='<svg viewBox="0 0 12 12"><path fill="currentColor" d="M12 0v3L6.2 8.8 7.5 10l-1 1-1.6-1.6L2.3 12 0 9.7l2.6-2.6L1 5.5l1-1 1.2 1.3L9 0z"/></svg>'; // Schwert
const KP_V='<svg viewBox="0 0 12 12"><path fill="currentColor" d="M1 1l5-1 5 1v5c0 3-2 5-5 6-3-1-5-3-5-6z"/></svg>';
function kpKarte(id,cls=''){
  const v=kpWert(id),n=kpName(id),lang=Math.max(...n.split(/[\s-]/).map(w=>w.length));
  return`<span class="krt${kpKippt(id)?' w':''}${kpBoss(id)?' bo':''}${KP_EXTRA[id]?' ex':''} ${cls}"><span class="kb"><img src="${kpBild(id)}" alt=""></span><span class="kn${lang>13||n.length>24?' eng eng2':lang>10||n.length>18?' eng':''}">${esc(n)}</span><span class="kz"><b>${KP_A}${v[0]}</b><b>${KP_V}${v[1]}</b></span></span>`;
}

/* ---------- Karten auswählen: im Bild und noch einmal als große Tasten am Handy ---------- */
// o: host, ids, cls(id) Zusatzklasse, vor / nach [Texte] Knöpfe vor und nach den Karten, zeig(id) bei Auswahl, start. Ergebnis: Stelle der Karte, 'v0'.. / 'n0'.. für Knöpfe, -1 zurück
function kpWahl(o){
  return new Promise(res=>{
    const d=document.createElement('div');d.className='box menu kpw';o.host.appendChild(d);
    const vor=o.vor||[],nach=o.nach||[],L=[...vor.map((l,i)=>({l,r:'v'+i})),...o.ids.map((id,i)=>({id,r:i})),...nach.map((l,i)=>({l,r:'n'+i}))];
    let i=o.start!=null?o.start+vor.length:vor.length;
    d.innerHTML=L.map((x,j)=>`<button data-j="${j}">${x.id?kpKarte(x.id,o.cls?o.cls(x.id):''):`<span>${esc(gT(x.l))}</span>`}</button>`).join('');
    const B_=[...d.children],draw=()=>{B_.forEach((b,j)=>b.classList.toggle('on',j===i));const b=B_[i];if(d.scrollHeight>d.clientHeight+2){if(b.offsetTop<d.scrollTop)d.scrollTop=b.offsetTop-4;else if(b.offsetTop+b.offsetHeight>d.scrollTop+d.clientHeight)d.scrollTop=b.offsetTop+b.offsetHeight-d.clientHeight+4}o.zeig&&o.zeig(L[i].id)};
    // Hoch und runter: die nächste Zeile dort, wo die Karten gerade zu sehen sind
    const zeile=s=>{const S_=getComputedStyle(LEI).display!=='none'&&LEI.classList.contains('karten')?[...LEI.querySelectorAll('[data-j]')]:B_,m=e=>e.offsetLeft+e.offsetWidth/2,a=S_[i];if(!a)return;
      const n=S_.map((e,j)=>[e,j]).filter(([e])=>s>0?e.offsetTop>=a.offsetTop+a.offsetHeight-2:e.offsetTop+e.offsetHeight<=a.offsetTop+2).sort((p,q)=>Math.abs(p[0].offsetTop-a.offsetTop)-Math.abs(q[0].offsetTop-a.offsetTop)||Math.abs(m(p[0])-m(a))-Math.abs(m(q[0])-m(a)))[0];if(n)i=n[1]};
    const fertig=r=>{o.scroll=d.scrollTop;stack.splice(stack.indexOf(h),1);d.remove();sfx(r===-1?'back':'ok');res(r)};
    const h={d,on(a){
      if(a==='left'||a==='right'){i=(i+(a==='left'?-1:1)+L.length)%L.length;draw();sfx('blip')}
      else if(a==='up'||a==='down'){zeile(a==='up'?-1:1);draw();sfx('blip')}
      else if(a==='ok')fertig(L[i].r);else if(a==='cancel')fertig(-1)}};
    d.addEventListener('click',e=>{const b=e.target.closest('button');if(b){e.stopPropagation();i=+b.dataset.j;fertig(L[i].r)}});
    d.addEventListener('pointermove',e=>{const b=e.target.closest('button');if(b&&+b.dataset.j!==i){i=+b.dataset.j;draw()}});
    stack.push(h);draw();if(o.scroll)d.scrollTop=o.scroll;
  });
}
{const alt=leisteZeigen;leisteZeigen=function(){const h=stack[stack.length-1],k=!!(h&&h.d&&h.d.classList.contains('kpw'));alt();LEI.classList.toggle('karten',k||LEI.classList.contains('karten')&&LEI.classList.contains('ruht'))}}

/* ---------- Der Stapel ---------- */
async function kpStapelMenu(){
  const K_=kpS(),m=kpMeine(),st=kpStapel().slice(),neu=new Set(m.filter(id=>!K_.da[id]));for(const id of m)K_.da[id]=1;
  const ids=[...st,...m.filter(id=>!st.includes(id))],d=el('kt kpst','<div class="kti"><div class="kvor"></div></div>'),host=d.firstChild,V_=host.firstChild;
  const zeig=id=>{V_.innerHTML=`<p class="kpt">${esc(isEN()?`Your deck: ${st.length} of 7`:`Dein Stapel: ${st.length} von 7`)}</p>${id?kpKarte(id,'gross'):''}<p>${esc(!id?'':st.includes(id)?gT('Im Stapel. Antippen legt sie weg.'):gT('Antippen nimmt sie in den Stapel.'))}</p>`};
  let start=0,scroll=0;
  try{while(true){
    const o={host,ids,vor:['Fertig','Automatisch'],cls:id=>st.includes(id)?'gut':neu.has(id)?'neu':'',zeig,start,scroll},r=await kpWahl(o);scroll=o.scroll;
    if(r===-1||r==='v0')break;
    if(r==='v1'){st.splice(0,7,...kpAuto(m));start=0;scroll=0;continue}
    start=r;const id=ids[r],j=st.indexOf(id);neu.delete(id);
    if(j>=0)st.splice(j,1);else if(st.length>=7){sfx('no');toast('Dein Stapel hat schon sieben Karten')}else if(kpBoss(id)&&st.some(kpBoss)){sfx('no');toast('Nur ein Boss pro Stapel')}else st.push(id);
  }}finally{d.remove()}
  K_.stapel=st;if(st.length<7){kpStapel();toast('Der Rest wurde aufgefüllt')}save();
}
const kpRegeln=()=>info('<h3>Kerzen löschen</h3><p>Jeder hat sieben Karten und drei Kerzen. Ihr greift abwechselnd an, sechs Runden lang.</p>'+
  `<p class="kpr"><i class="ka">${KP_A}</i><span>Rot ist der Angriff.</span> <i class="kv">${KP_V}</i><span>Blau ist die Verteidigung.</span></p>`+
  '<p>Ist der Angriff höher als die Verteidigung, geht beim Verteidiger eine Kerze aus. Danach sind beide Karten weg.</p><p>Wer am Ende mehr Kerzen hat, gewinnt. Bei Gleichstand entscheidet die letzte Karte: Beide Werte zusammen zählen, danach der höhere Angriff.</p><p>Jeder Gegner, den du besiegst, gibt dir seine Karte. In einen Stapel darf nur ein Boss.</p>');

/* ---------- Der Tisch ---------- */
function kpTisch(G){
  const d=el('kt','<div class="kti"><div class="ktuch"></div><div class="kwer er"></div><div class="kwer rd"></div><div class="kfeld"><div></div><div></div></div><div class="ksag"></div><div class="kwer ich"></div></div>'),q=s=>d.querySelector(s),F=[...q('.kfeld').children];
  const kerzen=n=>`<span class="kker">${[0,1,2].map(i=>`<i class="${i<n?'an':''}"></i>`).join('')}</span>`;
  return{d,host:d.firstChild,
    stand(k,r){q('.er').innerHTML=`<span>${esc(gT(G.kurz))}</span>${kerzen(k[1])}`;q('.ich').innerHTML=`<span>${esc(gT('Kael'))}</span>${kerzen(k[0])}`;q('.rd').textContent=isEN()?(r>6?'Tiebreak':`Round ${r} of 6`):r>6?'Stechen':`Runde ${r} von 6`},
    sag(t,c=''){const s=q('.ksag');s.className='ksag '+c;s.innerHTML=t?`<span>${t}</span>`:''},
    // Kael legt links, der Gast rechts. r: 'an' Angriff, 'ab' Abwehr
    leg(w,id,r){F[w].innerHTML=id?kpKarte(id,r):'';F[w].className=id?'da '+(w?'re':'li'):''},
    karte(w,c){const k=F[w].querySelector('.krt');if(k)k.classList.add(c)},
    leer(){for(const f of F){f.innerHTML='';f.className=''}}}
}
// Die letzten Karten: Angriff + Verteidigung, sonst der höhere Angriff
const kpStechen=(a,b)=>Math.sign(kpSumme(a)-kpSumme(b))||Math.sign(kpWert(a)[0]-kpWert(b)[0]);
let kpWimWann=()=>pick([1,2]); // bei seinem zweiten oder dritten Angriff
// Eine Partie. Ergebnis: 1 gewonnen, 0 unentschieden, -1 verloren
async function kpPartie(g){
  const G=KP_GAST[g],T_=kpTisch(G),ich=kpStapel().slice(),er=kpGegner(g),k=[3,3],lag=[],nm=esc(gT(G.kurz)),en=isEN(),erst=Math.random()<.5;
  const wim=g==='tvwim'?{r:kpWimWann(),n:0,rufen:true}:null;let gemerkt=false;
  const waehle=async(o)=>{while(true){const r=await kpWahl({host:T_.host,...o});if(r!==-1)return r;if(await ask('Die Partie aufgeben?',['Weiterspielen','Aufgeben'])===1)return null}};
  const aus=w=>{k[w]=Math.max(0,k[w]-1);sfx('hit')};
  try{
    for(let r=1;r<=6;r++){
      T_.leer();T_.stand(k,r);const dran=(r%2===1)===erst?0:1;let a,b;
      if(!dran){
        T_.sag(en?'Your attack. Choose a card.':'Du greifst an. Wähle eine Karte.');
        const i=await waehle({ids:ich});if(i===null)return-1;a=ich.splice(i,1)[0];T_.leg(0,a,'an');sfx('blip');T_.sag('');await sleep(550);
        b=kpKiV(G.ki,er,kpWert(a)[0]);er.splice(er.indexOf(b),1);lag.push(b);T_.leg(1,b,'ab');sfx('blip');
      }else{
        // Wim zieht einmal je Partie eine Karte aus dem Ärmel, die schon auf dem Tisch lag
        const falsch=wim&&wim.n++===wim.r&&lag.length>0;
        await sleep(350);
        if(falsch)a=kpMax(lag,v=>v[0]);else{a=kpKiA(G.ki,er);er.splice(er.indexOf(a),1)}
        T_.leg(1,a,'an');sfx('blip');const w=kpWert(a)[0];let ruf=false;
        while(true){
          T_.sag(en?`${nm} attacks. You need ${KP_V}${w} to block.`:`${nm} greift an. Zum Abwehren brauchst du ${KP_V}${w}.`,'ro');
          const i=await waehle({ids:ich,cls:id=>kpWert(id)[1]>=w?'gut':'',nach:wim&&wim.rufen?['Die lag schon einmal da!']:[]});if(i===null)return-1;
          if(i!=='n0'){b=ich.splice(i,1)[0];break}
          wim.rufen=false;
          if(falsch){ruf=true;break}
          aus(0);T_.stand(k,r);await say(G.n,'Diese Karte? Nie gesehen, ehrlich! Und wer mich zu Unrecht beschuldigt, verliert eine Kerze. Hausregel.');
        }
        if(ruf){aus(1);T_.karte(1,'weg');T_.stand(k,r);await say(G.n,'...Oh. Die ist mir wohl aus dem Ärmel gefallen. Rein. In den Ärmel. Na gut, eine Kerze für Euch.');gemerkt=true;continue}
        if(falsch)wim.durch=true;else lag.push(a);
        T_.leg(0,b,'ab');sfx('blip');
      }
      await sleep(600);
      const x=kpWert(a)[0],y=kpWert(b)[1],v=dran?0:1,durch=x>y;
      T_.karte(1-v,durch?'hell':'matt');T_.karte(v,durch?'weg':'hell');
      if(durch)aus(v);else sfx('ok');T_.stand(k,r);
      const wer=v?(en?`${nm} loses a candle.`:`Bei ${nm} geht eine Kerze aus.`):en?'You lose a candle.':'Bei dir geht eine Kerze aus.';
      T_.sag(`${KP_A}${x} ${en?'against':'gegen'} ${KP_V}${y}. ${durch?wer:en?'Blocked!':'Abgewehrt!'}`,durch===!!v?'gu':'ro');await sleep(1300);
    }
    let e=Math.sign(k[0]-k[1]);
    if(!e&&ich.length&&er.length){
      T_.leer();T_.stand(k,7);T_.sag(en?'A tie! The last cards decide.':'Gleichstand! Die letzte Karte entscheidet.');await sleep(1100);
      const a=kpMax(ich,v=>v[0]+v[1]),b=kpMax(er,v=>v[0]+v[1]),x=kpSumme(a),y=kpSumme(b);T_.leg(0,a);T_.leg(1,b);sfx('blip');await sleep(900);e=kpStechen(a,b);
      if(e){T_.karte(e>0?0:1,'hell');T_.karte(e>0?1:0,'weg')}T_.sag(`${x} ${en?'against':'gegen'} ${y}. ${x===y&&e?`${KP_A}${kpWert(a)[0]} ${en?'against':'gegen'} ${KP_A}${kpWert(b)[0]}. `:''}${e>0?en?'You win!':'Du gewinnst!':e<0?en?`${nm} wins.`:`${nm} gewinnt.`:en?'It’s a draw.':'Unentschieden.'}`,e>0?'gu':e<0?'ro':'');await sleep(1600);
    }
    if(wim&&wim.durch&&!gemerkt)G.spaet=true;
    return e;
  }finally{T_.d.remove()}
}

/* ---------- Am Tisch der Gäste ---------- */
async function kpKipp(){// das erste Mal fällt Kael ein anderes Bild auf
  const f=S.flags;if(f.kpKipp||!kpMeine().some(kpKippt))return;f.kpKipp=1;
  await Nar('Kael blättert die Karten durch. Eine sieht anders aus als sonst. Auf dem Bild ist ein Mensch.');
  await K(S.seal?'Wer hat die übermalt?':'Niemand hat sie übermalt. Sie sah immer so aus.');save();
}
async function kpSpielen(g){
  const G=KP_GAST[g],f=S.flags,K_=kpS();
  if(g==='tvkapuze'&&Object.keys(KP_GAST).some(x=>x!==g&&!K_.sieg[x]))return say(G.n,KP_ZU[0]);
  if(!f.kpRegeln){f.kpRegeln=1;await say(G.n,G.frage[0]);await kpRegeln()}
  let gefragt=0;
  while(true){
    const neu=kpMeine().filter(id=>!K_.da[id]).length,st=gT('Stapel ansehen')+(neu?isEN()?` (${neu} new)`:` (${neu} neu)`:'');
    const r=await ask(gefragt++?'Noch eine Partie?':G.frage[0],['Spielen',st,'Regeln','Heute nicht'],G.n);
    if(r===1){await kpKipp();await kpStapelMenu();continue}
    if(r===2){await kpRegeln();continue}
    if(r!==0)return;
    if(f.kpGoldK!==S.chap){f.kpGoldK=S.chap;f.kpGold=0}
    const voll=(f.kpGold||0)>=KP_GRENZE,E=voll?[]:KP_EINSATZ.filter(e=>S.gold>=e);let e=0;
    if(voll)await say(G.n,'Um Gold spielt hier keiner mehr mit Euch, dafür habt Ihr zu oft gewonnen. Aber um die Ehre immer.');
    else if(E.length){const w=await ask('Worum spielen wir?',['Um die Ehre',...E.map(e=>e+' Gold'),'Doch nicht'],G.n);if(w<0||w>E.length)continue;e=w?E[w-1]:0}
    await kpKipp();
    // Der Einsatz ist sofort weg, damit Neuladen mitten im Spiel nichts bringt
    S.gold-=e;f.kpGold=(f.kpGold||0)-e;save();
    const erg=await kpPartie(g),zu=erg>0?2*e:erg===0?e:0;S.gold+=zu;f.kpGold+=zu;
    sfx(erg>0?'lvl':erg<0?'no':'blip');toast(erg>0?'Gewonnen':erg<0?'Verloren':e?'Gleichstand, Einsatz zurück':'Unentschieden');
    const erster=erg>0&&!K_.sieg[g];if(erster){K_.sieg[g]=1;K_.da[G.karte]=1}save();
    if(erg)await say(G.n,(erg>0?G.sieg:G.verl)[0]);
    if(G.spaet){G.spaet=false;await Nar('Beim Aufstehen rutscht Wim eine Karte aus dem Ärmel. Eine, die heute schon einmal auf dem Tisch lag.')}
    if(erster){
      await say(G.n,G.gabe[0]);sfx('heal');await info(`<h3>Neue Karte</h3><div class="kpneu">${kpKarte(G.karte,'gross')}</div>`);
      if(!f.kpAlle&&Object.keys(KP_GAST).every(x=>K_.sieg[x])){f.kpAlle=1;save();
        await Nar('Der Gast schiebt Kael die letzte Kerze hin. Sie brennt noch.');await say(G.n,'Nehmt sie mit. Eine muss ja übrig bleiben.');toast('Trophäe: Die letzte Kerze')}
    }
  }
}
{const alt=siedlerReden;siedlerReden=async function(s){const r=await alt(s);if(S&&S.map==='taverne'&&KP_GAST[s.id]&&S.chap>=2)await kpSpielen(s.id);return r}}
{const alt=tvWim;tvWim=async function(){if(S.chap<2)return alt();const r=await ask('Womit darf ich Euch heute ausnehmen? Also, erfreuen?',['Würfeln','Karten','Gar nicht'],'Würfel-Wim');if(r===0)return alt();if(r===1)return kpSpielen('tvwim')}}
// Beim ersten Besuch, bei dem das Spiel schon auf dem Tisch liegt, ruft Lutz herüber
{const alt=go;go=async function(map,x,y){const r=await alt(map,x,y);
  if(S&&S.map==='taverne'&&S.chap>=2&&!S.flags.kpRuf&&!S.tt&&!S.rb){S.flags.kpRuf=1;await Nar('Am Tisch der Garde klatschen Karten auf das Holz. Daneben brennen sechs kleine Kerzen.');await say('Gardist Lutz','Ihr da! Könnt Ihr „Kerzen löschen“? Wir spielen alle. Ich, Alheit, Trude, sogar Wim. Fragt einfach.');save()}return r}}
{const alt=mkCarry;mkCarry=function(){const c=alt();if(S.karten)c.karten=JSON.parse(JSON.stringify(S.karten));return c}}
// startNG legt den neuen Stand an, bevor es zum ersten Mal wartet. Danach kommen die Karten dazu
{const alt=startNG;startNG=function(c,fem){const p=alt(c,fem);if(c.karten){S.karten=JSON.parse(JSON.stringify(c.karten));if(Object.keys(KP_GAST).every(x=>S.karten.sieg[x]))S.flags.kpAlle=1}return p}}

/* ---------- Trophäe im Lager ---------- */
ORT_BILD.kpkerze=(R,x,y)=>{const f=Math.floor(now/170)%2;R(x,y+13,16,3,'rgba(10,10,26,.3)');R(x+1,y+3,14,12,LG_K);R(x+2,y+4,12,3,'#a8743a');R(x+2,y+4,12,1,'#d8a868');R(x+2,y+7,12,7,'#7a4e2c');R(x+7,y+7,1,7,'#5e3a20');
  for(const[a,c]of[[2,'#b02a30'],[10,'#2a4fa8']]){R(x+a-1,y-1,6,7,LG_K);R(x+a,y,4,5,'#f6e8c4');R(x+a+1,y+1,2,3,c)}
  R(x+6,y-5,5,10,LG_K);R(x+7,y-4,3,8,'#fff6e0');R(x+9,y-4,1,8,'#d8c8a0');R(x+7,y-8-f,3,3+f,'#ffb030');R(x+8,y-7,1,2,'#fff6c0')};
LI_DING.kpkerze=[-4,'255,206,130',26,8,.5];
const KP_PLATZ=[14,4];
{const alt=ents;ents=function(){const a=alt();if(S&&S.map==='rastplatz'&&S.flags.kpAlle&&!S.tt&&!S.rb)a.push({id:'kpkerze',x:KP_PLATZ[0],y:KP_PLATZ[1],prop:'kpkerze',talk:()=>Nar('Die letzte Kerze aus dem „Müden Ritter“. Sie ist nie ganz heruntergebrannt. Daneben liegen zwei Karten, falls jemand Lust hat.')});return a}}

/* ---------- Englisch ---------- */
for(const g in KP_GAST)for(const k of['frage','sieg','verl','gabe'])I18N_D[KP_GAST[g][k][0]]=KP_GAST[g][k][1];
I18N_D[KP_ZU[0]]=KP_ZU[1];
Object.assign(I18N_D,{
 'Kerzen löschen':'Candles Out','Lutz':'Lutz','Alheit':'Alheit','Trude':'Trude','Wim':'Wim','Gast':'Guest',
 'Spielen':'Play','Stapel ansehen':'Look at deck','Regeln':'Rules','Heute nicht':'Not today','Um die Ehre':'For honor','Worum spielen wir?':'What are we playing for?',
 'Fertig':'Done','Automatisch':'Automatic','Im Stapel. Antippen legt sie weg.':'In your deck. Tap to take it out.','Antippen nimmt sie in den Stapel.':'Tap to add it to your deck.',
 'Dein Stapel hat schon sieben Karten':'Your deck already has seven cards','Nur ein Boss pro Stapel':'Only one boss per deck','Der Rest wurde aufgefüllt':'The rest was filled in for you',
 'Jeder hat sieben Karten und drei Kerzen. Ihr greift abwechselnd an, sechs Runden lang.':'Each player has seven cards and three candles. You take turns attacking for six rounds.',
 'Rot ist der Angriff.':'Red is attack.','Blau ist die Verteidigung.':'Blue is defense.',
 'Ist der Angriff höher als die Verteidigung, geht beim Verteidiger eine Kerze aus. Danach sind beide Karten weg.':'If the attack is higher than the defense, the defender loses a candle. Both cards are then gone.',
 'Wer am Ende mehr Kerzen hat, gewinnt. Bei Gleichstand entscheidet die letzte Karte: Beide Werte zusammen zählen, danach der höhere Angriff.':'Whoever has more candles at the end wins. If it’s a tie, the last card decides: add its two numbers together. If those are equal too, the higher attack wins.',
 'Jeder Gegner, den du besiegst, gibt dir seine Karte. In einen Stapel darf nur ein Boss.':'Every enemy you defeat gives you its card. A deck can only have one boss.',
 'Die Partie aufgeben?':'Give up this game?','Weiterspielen':'Keep playing','Aufgeben':'Give up','Die lag schon einmal da!':'I’ve seen that one already!','Neue Karte':'New Card','Unentschieden':'Draw',
 'Diese Karte? Nie gesehen, ehrlich! Und wer mich zu Unrecht beschuldigt, verliert eine Kerze. Hausregel.':'This card? Never seen it before, honest! And anyone who accuses me falsely loses a candle. House rule.',
 '...Oh. Die ist mir wohl aus dem Ärmel gefallen. Rein. In den Ärmel. Na gut, eine Kerze für Euch.':'...Oh. That must have fallen out of my sleeve. Into. Into my sleeve. All right, I lose a candle.',
 'Kael blättert die Karten durch. Eine sieht anders aus als sonst. Auf dem Bild ist ein Mensch.':'Kael leafs through the cards. One looks different than usual. There’s a human being in the picture.',
 'Wer hat die übermalt?':'Who painted over this?','Niemand hat sie übermalt. Sie sah immer so aus.':'Nobody painted over it. It always looked like this.',
 'Um Gold spielt hier keiner mehr mit Euch, dafür habt Ihr zu oft gewonnen. Aber um die Ehre immer.':'Nobody here will play you for gold anymore, you’ve won too often. But for honor, any time.',
 'Beim Aufstehen rutscht Wim eine Karte aus dem Ärmel. Eine, die heute schon einmal auf dem Tisch lag.':'As Wim gets up, a card slips out of his sleeve. One that’s already been on the table today.',
 'Der Gast schiebt Kael die letzte Kerze hin. Sie brennt noch.':'The guest slides the last candle over to Kael. It’s still burning.','Nehmt sie mit. Eine muss ja übrig bleiben.':'Take it with you. One of them has to be left.',
 'Trophäe: Die letzte Kerze':'Trophy: The Last Candle',
 'Womit darf ich Euch heute ausnehmen? Also, erfreuen?':'How may I fleece you today? I mean, please you?','Würfeln':'Dice','Karten':'Cards','Gar nicht':'Not at all',
 'Am Tisch der Garde klatschen Karten auf das Holz. Daneben brennen sechs kleine Kerzen.':'Cards slap down on the guards’ table. Six small candles are burning beside them.',
 'Ihr da! Könnt Ihr „Kerzen löschen“? Wir spielen alle. Ich, Alheit, Trude, sogar Wim. Fragt einfach.':'You there! Do you know Candles Out? We all play. Me, Alheit, Trude, even Wim. Just ask.',
 'Die letzte Kerze aus dem „Müden Ritter“. Sie ist nie ganz heruntergebrannt. Daneben liegen zwei Karten, falls jemand Lust hat.':'The last candle from the Weary Knight. It never quite burned down. Two cards lie next to it, in case anyone feels like a game.'
});
