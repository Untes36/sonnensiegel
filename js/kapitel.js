// Sunseal · Kapitelanzeige: Zeile auf der Karte, Kasten im Spielmenü, Titelkarte beim Kapitelwechsel
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach pc.js, vor start.js).
/* Nummer und Name kommen immer aus chapName() (aufstand.js), nie aus S.chap: S.chap 4 ist in der Geschichte Kapitel 5.
   S.kapNeu=1 setzt die Szene, in der ein Kapitel beginnt (js/story.js). Die Titelkarte kommt dann, sobald Kael wieder frei laufen kann.
   Alten Spielständen fehlt das Feld, sie bekommen erst beim nächsten Kapitel eine Karte. */
const KAP_N=10;
// Wo steht die Geschichte gerade? In Rückblenden (S.rb) gibt es keine Antwort.
function kapStand(){
  if(!S||S.rb)return null;
  if(S.tt)return{kopf:gT('Zwischenkapitel'),name:gT('Einen Tag voraus')};
  const t=chapName(S),nr=+(/\d+/.exec(t)||[0])[0];if(!nr)return null;
  return{nr,kopf:gT(`Kapitel ${nr} von ${KAP_N}`),kurz:gT(`Kapitel ${nr}`),name:gT(t).split(' · ').slice(1).join(' · ')};
}
const kapZeile=()=>{const k=kapStand();return k?`${k.kurz||k.kopf} · ${k.name}`:''};
// Zehn kleine Sonnen: golden = geschafft, leuchtend = hier bist du, leer = kommt noch
const kapSonnen=nr=>`<span class="kps" aria-hidden="true">${Array.from({length:KAP_N},(_,i)=>`<i class="${i+1<nr?'alt':i+1===nr?'jetzt':''}"></i>`).join('')}</span>`;
function kapBox(){
  const k=kapStand();if(!k)return null;
  return el('kapm',`<span><b>${esc(k.kurz||k.kopf)}</b> · ${esc(k.name)}</span>${k.nr?kapSonnen(k.nr):''}`);
}
// Titelkarte auf schwarzem Bild. Der Aufrufer blendet danach wieder auf. OK oder ein Tipp überspringt sie.
async function kapKarte(kopf,name,nr,unter=''){
  if(nr)delete S.kapNeu;
  await fadeTo(1,600);
  const d=el('card ttk',`<p class="kpk">${esc(kopf)}</p><h2>${esc(name)}</h2>${unter?`<p class="kpk">${esc(unter)}</p>`:''}${nr?kapSonnen(nr):''}`);
  sfx('lvl');
  await new Promise(res=>{
    const t0=performance.now(),h={on(a){if((a==='ok'||a==='cancel')&&performance.now()-t0>500)fertig()}};
    const fertig=()=>{const i=stack.indexOf(h);if(i<0)return;stack.splice(i,1);res()};
    d.addEventListener('click',()=>h.on('ok'));stack.push(h);sleep(3000).then(fertig);
  });
  d.remove();
}
const kapJetzt=()=>{const k=kapStand();return kapKarte(k.kopf,k.name,k.nr)};
// Läuft in jedem Bild (Aufruf in js/start.js): Beginnt ein neues Kapitel, kommt die Karte, sobald keine Szene mehr läuft
function kapTick(){
  if(!S||!S.kapNeu||mode!=='walk'||busy||stack.length||P.moving||fade>0||S.tt||S.rb)return;
  run(async()=>{await kapJetzt();await fadeTo(0,600);save()});
}
for(let i=1;i<=KAP_N;i++)Object.assign(I18N_D,{[`Kapitel ${i} von ${KAP_N}`]:`Chapter ${i} of ${KAP_N}`,[`Kapitel ${i}`]:`Chapter ${i}`});
