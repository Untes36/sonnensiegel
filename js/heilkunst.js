// Sunseal · Heilkunst: neue Techniken für Lyra und Ivette, dazu die Einteilung aller Techniken im Kampfmenü
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach wolfsgestalt.js, vor techniken.js).
// Hier stehen die Wirkungen. Das Aussehen steht wie bei allen Techniken in techniken.js (TK).

/* ---------- Werte ---------- */
Object.assign(SK,{
  lichthuelle:{n:'Lichthülle',mp:6,t:'ally',d:'Eine Hülle aus Licht fängt 3 Runden lang Schaden ab, bis sie bricht.'},
  mutlied:{n:'Lied des Mutes',mp:9,t:'party',d:'Angriff und Zauberkraft der Gruppe steigen für 3 Runden.'},
  grossheil:{n:'Große Heilung',mp:12,t:'ally',d:'Heilt einen Verbündeten ganz und nimmt alles, was ihn schwächt.'},
  weckruf:{n:'Weckruf',mp:16,t:'dead',d:'Weckt einen Gefallenen mit halben LP.'},
  lichtregen:{n:'Lichtregen',mp:14,t:'all',el:'licht',d:'Trifft alle Gegner. Das Licht heilt danach den Schwächsten der Gruppe.'},
  kraftgebet:{n:'Gebet der Kraft',mp:8,t:'ally',nichtSelbst:1,d:'Ivette schenkt einem anderen MP.'},
  schutzengel:{n:'Schutzengel',mp:11,t:'ally',d:'Wer in den nächsten 3 Runden fällt, steht einmal sofort wieder auf.'},
  heiligerboden:{n:'Heiliger Boden',mp:15,t:'party',d:'3 Runden lang steigt die Abwehr der Gruppe, und jede Runde heilt etwas.'}
});
// Neue Techniken in die Lernlisten einreihen; Techniken hängen an der Stufe, alte Spielstände können sie also sofort
for(const[id,neu]of Object.entries({
  lyra:[['lichthuelle',5],['mutlied',8],['grossheil',11],['weckruf',13],['lichtregen',15]],
  ivette:[['kraftgebet',6],['schutzengel',10],['grossheil',11],['heiligerboden',14]]})){
  LEARN[id].push(...neu);LEARN[id].sort((a,b)=>(a[0]==='analyse')-(b[0]==='analyse')||a[1]-b[1])}
const huelleWert=u=>Math.round(u.st.mag*1.2+20),ENGEL_LP=.35;

/* ---------- Angriff, Heilung, Unterstützung ---------- */
// Was hier nicht steht, ist ein Angriff.
const SK_ART={
  heilung:['heil','heilhand','segen','auferst','quell','hoffnung','lecken','wurzelheilung','mondtau','bluetenhand','grossheil','weckruf','wildesblut','rudelwaerme'],
  hilfe:['schild','schlummer','bann','analyse','eisenhaut','kriegsschrei','wacht','banner','blendpulver','stehlen','heulen','faehrte','treuschutz','siegelbruch','knappenschild','nachtmantel','rindenschild','wiegenlied',
    'lichthuelle','mutlied','kraftgebet','schutzengel','heiligerboden','wolfsgestalt','wolfsruf','dickesfell','menschengestalt']};
const skArt=k=>SK_ART.heilung.includes(k)?'heilung':SK_ART.hilfe.includes(k)?'hilfe':'angriff';
const REITER=[['angriff','Angriff'],['heilung','Heilung'],['hilfe','Unterstützung']],REITER_ZULETZT={};
// Reiter für das Technik-Menü: nur Gruppen, in denen der Held etwas kann. Jeder Held merkt sich seinen letzten Reiter.
function technikReiter(m,ks){
  const L=REITER.map(([a,l])=>({a,l,ks:ks.filter(k=>skArt(k)===a)})).filter(r=>r.ks.length);
  for(const r of L)r.items=r.ks.map(k=>({l:SK[k].n+(meister(m,k)?' ✦':''),el:r.ks.some(q=>SK[q].el)?SK[k].el||'':undefined,r:SK[k].mp,dis:m.mp<SK[k].mp}));
  return L}
async function technikMenu(m,ks,titel){
  const R=technikReiter(m,ks),o={cls:'sub rt',title:titel,reiter:R,ri:Math.max(0,R.findIndex(r=>r.a===REITER_ZULETZT[m.id])),
    move(i){const r=R[o.ri],k=r.ks[i],sk=SK[k];REITER_ZULETZT[m.id]=r.a;B.msgEl.innerHTML=`${esc(gT(sk.n))} (${sk.mp} MP): ${sk.el?elWort(sk.el)+' · ':''}${esc(gT(tgtTxt(sk.t))+(sk.d?' · '+gT(sk.d):'')+(meister(m,k)?' '+gT('Meisterhaft: ein Viertel stärker.'):''))}`;B.msgEl.style.visibility='visible'}};
  const s=await menu(R[o.ri].items,o);
  B.msgEl.style.visibility='hidden';return s<0?null:R[o.ri].ks[s]}

/* ---------- Wirkungen ---------- */
const HK_PSK={
  async lichthuelle(u,c){const t=c.t;await castP(u,'#a8e0ff');
    if(t.hp>0){const[x,y]=pC(t);t.huelleP=huelleWert(u);setBuf(t,'huelle',3);fx(x,y-20,'Hülle '+t.huelleP,'#a8e0ff');sfx('heal')}
    await sleep(600);await uncastP(u);quiet()},
  async mutlied(u){await castP(u,'#ffc070');
    for(const m of alivePa()){const[x,y]=pC(m);setBuf(m,'atk',3);setBuf(m,'zauber',3);fx(x,y-20,'Mut ↑','#ffd080');await sleep(90)}
    sfx('heal');await sleep(600);await uncastP(u);quiet()},
  async grossheil(u,c){const t=c.t;await castP(u,'#a0ffb0');
    if(t.hp<=0)await bmsg('Zu spät für Heilung.',600);
    else{const v=stats(t).mhp-t.hp;t.hp+=v;delete t.sts;if(t.buf){delete t.buf.schwach;delete t.buf.mark}healFx(t,v);await sleep(750)}
    await uncastP(u);quiet()},
  async weckruf(u,c){const t=c.t;await castP(u,'#ffd880');
    if(t.hp>0)await bmsg('Keine Wirkung.',600);
    else{t.hp=Math.ceil(stats(t).mhp/2);t.koMsg=0;anim(400,q=>t.koR=1-q);healFx(t,t.hp);await sleep(650)}
    await uncastP(u);quiet()},
  async lichtregen(u){const ts=aliveEn();await castP(u,'#e0f4ff');
    for(const t of ts)hurt(t,magi(u,t,1.15),1,{el:'licht'});await sleep(420);
    const m=alivePa().sort((a,b)=>a.hp/stats(a).mhp-b.hp/stats(b).mhp)[0],v=m?Math.min(stats(m).mhp-m.hp,Math.round(u.st.mag*1.1+10)):0;
    if(v>0){m.hp+=v;healFx(m,v);await sleep(450)}
    await uncastP(u);quiet();for(const t of ts)await afterHit(t)},
  async kraftgebet(u,c){const t=c.t;await castP(u,'#8ac0ff');
    const v=t.hp>0&&t!==u?Math.min(stats(t).mmp-t.mp,Math.round(u.st.mag*.25+10)):0;
    if(v>0){t.mp+=v;healFx(t,v,1);await sleep(550)}else await bmsg('Keine Wirkung.',600);
    await uncastP(u);quiet()},
  async schutzengel(u,c){const t=c.t;await castP(u,'#fff0c0');
    if(t.hp>0){const[x,y]=pC(t);setBuf(t,'engel',3);fx(x,y+34,'Schutzengel','#fff0c0');sfx('heal')}
    await sleep(800);await uncastP(u);quiet()},
  async heiligerboden(u){await castP(u,'#ffe08a');
    for(const m of alivePa()){const[x,y]=pC(m);setBuf(m,'def',3);setBuf(m,'quell',3);fx(x,y-20,'Abwehr ↑','#ffe08a');await sleep(90)}
    sfx('heal');await sleep(700);await uncastP(u);quiet()}
};
{const alt=doCmd;doCmd=async function(u,c){
  if(!(c&&c.type==='sk'&&HK_PSK[c.k]))return alt(u,c);
  const sk=SK[c.k];B.stepI=B.pa.indexOf(u);
  if(u.mp<sk.mp){await bmsg(`${u.n} hat zu wenig MP.`,700);return}
  u.mp-=sk.mp;updPanel();B.dimT=1;note(`${u.n}: ${sk.n}!`);await HK_PSK[c.k](u,c);B.dimT=0;B.stepI=-1}}
// Lichthülle: fängt Schaden ab, bis sie bricht
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(B&&!isEnemy&&dmg>0&&!o.poison&&t.buf&&t.buf.huelle&&t.huelleP>0){
    const ab=Math.min(t.huelleP,dmg),[x,y]=pC(t);t.huelleP-=ab;dmg-=ab;fx(x+8,y-22,'Hülle −'+ab,'#a8e0ff');
    burst(x,y,t.huelleP>0?8:24,['#a8e0ff','#ffffff','#6ab0f0'],{vmax:t.huelleP>0?70:140});
    if(t.huelleP<=0){delete t.buf.huelle;if(!Object.keys(t.buf).length)delete t.buf}
    if(dmg<=0){sfx('hit');updPanel();return}}
  return alt(t,dmg,isEnemy,o)}}
// Schutzengel: wird in hurt (kampf.js) gerufen, sobald ein Held auf 0 LP fällt
function engelRettet(t){
  delete t.buf.engel;t.hp=Math.ceil(stats(t).mhp*ENGEL_LP);const v=t.hp;
  setTimeout(()=>{if(!B||t.hp<=0)return;const[x,y]=pC(t);tkEngel(t,1100);tkStern(x,y,36,'#ffe9a0',10,480);fx(x,y+34,'Schutzengel','#fff0c0');healFx(t,v)},380*spdF())}
{const alt=battle;battle=async function(ids,o){try{return await alt(ids,o)}finally{if(S&&S.party)for(const m of S.party)delete m.huelleP}}}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
  'Unterstützung':'Support',
  'Lichthülle':'Light Veil','Lied des Mutes':'Song of Courage','Große Heilung':'Greater Heal','Weckruf':'Wake-Up Call','Lichtregen':'Rain of Light',
  'Gebet der Kraft':'Prayer of Power','Schutzengel':'Guardian Angel','Heiliger Boden':'Hallowed Ground','Rudelwärme':'Warmth of the Pack','Dickes Fell':'Thick Fur',
  'Eine Hülle aus Licht fängt 3 Runden lang Schaden ab, bis sie bricht.':'A veil of light absorbs damage for 3 rounds, or until it breaks.',
  'Angriff und Zauberkraft der Gruppe steigen für 3 Runden.':'Raises the party’s attack and magic for 3 rounds.',
  'Heilt einen Verbündeten ganz und nimmt alles, was ihn schwächt.':'Fully heals an ally and cures everything that weakens them.',
  'Weckt einen Gefallenen mit halben LP.':'Revives a fallen ally with half HP.',
  'Trifft alle Gegner. Das Licht heilt danach den Schwächsten der Gruppe.':'Hits all enemies. The light then heals the weakest party member.',
  'Ivette schenkt einem anderen MP.':'Ivette gives MP to someone else.',
  'Wer in den nächsten 3 Runden fällt, steht einmal sofort wieder auf.':'If the ally falls within 3 rounds, they get right back up, once.',
  '3 Runden lang steigt die Abwehr der Gruppe, und jede Runde heilt etwas.':'Raises the party’s defense for 3 rounds and heals a little each round.',
  'Heilt die ganze Gruppe. Nox bekommt doppelt so viel.':'Heals the whole party. Nox gets twice as much.',
  'Die Abwehr steigt stark, und 3 Runden lang schließen sich Wunden.':'Raises your defense sharply, and wounds close for 3 rounds.',
  'Mut ↑':'Courage ↑','Abwehr ↑ Regeneration':'Defense ↑ Regeneration'
});
{const neu=[['Hülle −{0}','Veil −{0}'],['Hülle {0}','Veil {0}']];I18N_P.push(...neu);
for(const[de,en]of neu)I18N_RX.unshift({rx:new RegExp('^'+de.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{\d+\}/g,'([\\s\\S]+?)')+'$'),names:['0'],en})}
