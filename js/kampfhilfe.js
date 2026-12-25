// Sunseal · Kampfhinweise: kurze Erklärungen, jede genau einmal, und erst dann, wenn sie gerade gebraucht wird
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach waechterkampf.js und wirkungen.js, vor start.js).
// Neuer Hinweis: hier in KH eintragen, dazu Titel und Text ins Englische. Texte nicht an einzelne Helden, Gegner oder Elemente binden.
if(OPT.kh==null)OPT.kh=1;

/* ---------- Tabelle: t Titel, x Text ({N} = Name des Helden), zeig = Befehl im Menü, feld = Stelle in der Heldenleiste, wann = Auslöser ---------- */
// Der erste passende Eintrag gewinnt; pro Runde kommt höchstens einer
const KH=[
  {k:'start',t:'So läuft der Kampf',x:'Du wählst für jeden Helden einen Befehl, dann handeln alle nacheinander, die Schnellen zuerst. „Angriff“ kostet nichts. Mit „Zurück“ änderst du den Befehl davor.',zeig:'Angriff',
    wann:()=>true},
  {k:'not',t:'Heilen und schützen',x:'{N} hat nur noch wenig LP. Tränke liegen unter „Gegenstand“, manche Helden heilen auch mit „Technik“. Wer in „Abwehr“ geht, nimmt in dieser Runde nur etwa halb so viel Schaden.',zeig:'Abwehr',
    wer:()=>alivePa().find(m=>m.hp<m.st.mhp*.4),wann(){return!!this.wer()}},
  {k:'ultimate',t:'Ultimate bereit',x:'Der goldene Balken unter {N} ist voll. Er wächst mit jedem Treffer, den ein Held einsteckt. „Ultimate“ ist die stärkste Kunst eines Helden. Du kannst sie dir auch für einen Boss aufheben, sie bleibt geladen.',zeig:'✦ Ultimate',feld:'.pr.on .nm',
    wann:m=>(m.lb||0)>=100&&!!LB[lbId(m)]},
  {k:'schwaeche',t:'Schwäche gefunden',x:'Dieser Gegner verträgt ein Element schlecht und nimmt davon viel mehr Schaden. Was du herausgefunden hast, steht ab jetzt oben im Bild, wenn du ihn als Ziel wählst.',zeig:'Technik',
    wann:()=>aliveEn().some(e=>elKennt(bes(e.id),e.d,'wk').length)},
  {k:'technik',t:'Techniken',x:'Techniken sind stärker als ein Angriff, kosten aber MP. Links und rechts wechselst du zwischen Angriff, Heilung und Unterstützung. Probier verschiedene Elemente aus, jeder Gegner reagiert anders.',zeig:'Technik',feld:'.pr.on>span:nth-child(3)',
    wann:m=>B.runde>1&&!m.wolfG&&!m.vampG&&skillsOf(m).some(k=>!GESTALTEN.includes(k)&&SK[k].mp<=m.mp)},
  {k:'wirkung',t:'Kleine Symbole',x:'Die Symbole an den Figuren zeigen, was gerade wirkt: Ein goldener Rand hilft, ein roter schadet. Die Zahl sagt, wie viele Runden es noch anhält.',
    wann:()=>[...alivePa(),...aliveEn()].some(u=>wkListe(u).length)},
  {k:'tauschen',t:'Helden tauschen',x:'Vier Helden kämpfen, die anderen warten. Mit „Tauschen“ holst du jemanden herein. Das kostet den Zug, und Kael bleibt immer dabei.',zeig:'Tauschen',
    wann:m=>swapRes(m).length>0}];
// Kommt nicht im Befehlsmenü, sondern sobald ein Gegner zum ersten Mal ausholt
const KH_PLAN={t:'Starker Angriff',x:'Ein starker Angriff kommt in der nächsten Runde! Geh in „Abwehr“, heile vorher oder unterbrich ihn: Genug Schaden füllt den Balken unter dem Gegner. Seine Schwäche zählt mehr, Schlaf wirkt sofort.'};

/* ---------- Was wurde schon gezeigt? ---------- */
// Wer schon länger spielt oder ein Neues Spiel+ beginnt, braucht die Hinweise nicht. „An“ in den Einstellungen zeigt sie noch einmal.
function khStand(){
  const f=S.flags;
  if(!f.kh){f.kh={};if(S.ng>0||S.bw>0||S.chap>1||avgLv()>2)for(const h of KH)f.kh[h.k]=1}
  return f.kh}
function khSchalter(an){if(an&&S){S.flags.kh={};delete S.flags.planTipp}}

/* ---------- Fenster: liegt über dem Menü und fängt alle Eingaben ab ---------- */
const KH_SPERRE=350; // ms, damit das Durchdrücken der letzten Meldung den Hinweis nicht gleich schließt
function khZeig(h,name='',letzter=''){
  return new Promise(res=>{
    const d=document.createElement('div'),t0=performance.now();d.className='kh';
    d.innerHTML=`<div class="box"><b>${esc(gT(h.t))}</b><p>${esc(gT(h.x).replace('{N}',gT(name)))}</p>${letzter?`<p class="klein">${esc(gT(letzter))}</p>`:''}<i>${esc(gT(weiterText()))}</i></div>`;
    UI.appendChild(d);
    const m=UI.querySelector('.menu.cmd'),oben=m?m.scrollTop:0,an=[];
    // Erst nach dem Menü zeichnen, das seine Auswahl selbst in den Blick rollt
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(!d.isConnected)return;
      const z=h.zeig&&m&&[...m.querySelectorAll('button')].find(b=>[h.zeig,tr(h.zeig)].includes(b.querySelector('span').textContent));
      if(z){an.push(z);m.scrollTop=z.offsetTop-(m.clientHeight-z.offsetHeight)/2}
      const f=h.feld&&B&&B.paEl.querySelector(h.feld);if(f)an.push(f);
      for(const q of an)q.classList.add('khz')}));
    const s={on(a){if(a!=='ok'&&a!=='cancel'||performance.now()-t0<KH_SPERRE)return;
      stack.splice(stack.indexOf(s),1);d.remove();for(const q of an)q.classList.remove('khz');if(m)m.scrollTop=oben;sfx('blip');res()}};
    d.addEventListener('click',()=>s.on('ok'));stack.push(s);
  });
}
{const alt=chooseCmd;chooseCmd=function(m){
  const r=alt(m); // öffnet das Menü sofort; der Hinweis legt sich darüber
  if(!OPT.kh||m.wm||S.rb||S.tt||B.khR===B.runde)return r;
  const st=khStand(),h=KH.find(h=>!st[h.k]&&h.wann(m));
  if(h){const erster=!Object.keys(st).length;st[h.k]=1;B.khR=B.runde;khZeig(h,(h.wer?h.wer():m).n,erster?'Abschalten kannst du diese Hinweise in den Einstellungen.':'')}
  return r}}
// Ersetzt die alten Meldungen, die nach vier Sekunden von selbst verschwanden. Im Auto-Kampf wartet der Hinweis auf das nächste Mal.
planTipp=async function(){
  if(!OPT.kh||S.flags.planTipp||B.auto)return;
  S.flags.planTipp=1;quiet();await khZeig(KH_PLAN)};

Object.assign(I18N_D,{'Kampfhinweise':'Battle tips','Abschalten kannst du diese Hinweise in den Einstellungen.':'You can turn these tips off in the settings.',
 'So läuft der Kampf':'How battles work',[KH[0].x]:'Choose a command for each hero, then everyone acts in turn, fastest first. "Attack" costs nothing. Go back to change the previous command.',
 'Heilen und schützen':'Healing and defending',[KH[1].x]:'{N} is low on HP. Potions are under "Item", and some heroes can heal with "Skill". Anyone who chooses "Defend" takes only about half damage this round.',
 'Ultimate bereit':'Ultimate ready',[KH[2].x]:'The golden bar under {N} is full. It grows with every hit a hero takes. An "Ultimate" is a hero\'s most powerful move. You can also save it for a boss, it stays charged.',
 'Schwäche gefunden':'Weakness found',[KH[3].x]:'This enemy can\'t stand one of the elements and takes much more damage from it. From now on, what you\'ve found out appears at the top when you target it.',
 'Techniken':'Skills',[KH[4].x]:'Skills are stronger than a plain attack but cost MP. Press left and right to switch between attack, healing and support. Try different elements, every enemy reacts differently.',
 'Kleine Symbole':'Little icons',[KH[5].x]:'The icons next to each fighter show what is affecting them: a gold frame helps, a red one hurts. The number tells you how many rounds are left.',
 'Helden tauschen':'Swapping heroes',[KH[6].x]:'Four heroes fight while the others wait. Use "Swap" to bring someone in. It costs the turn, and Kael always stays in the fight.',
 'Starker Angriff':'Powerful attack',[KH_PLAN.x]:'A powerful attack is coming next round! Choose "Defend", heal up first, or interrupt it: enough damage fills the bar under the enemy. Hitting its weakness counts for more, and sleep stops it at once.'});
