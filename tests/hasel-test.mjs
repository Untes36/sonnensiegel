// Test für Hasel (js/hasel.js, js/haselstory.js): Beitritt in neuen und alten Spielständen, Zauber, Begleiterquest, beide Enden, Texte
// Aufruf (im Ordner tests):  node hasel-test.mjs   (etwa eine halbe Minute)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const EINSTIEG = 'window.claude?.hot?.ready', STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p); if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  if (p !== '/js/start.js') { r.end(fs.readFileSync(f)); return; }
  const t = fs.readFileSync(f, 'utf8'), i = t.lastIndexOf(EINSTIEG); r.end(t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };

async function lauf(lang) {
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast: 2, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  page.on('response', r => r.status() === 404 && fehler.push('404 ' + r.url()));
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms), ja = async (c, t) => soll(await ev(c), `${lang}: ${t}`);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  // Szenen laufen ohne Tippen durch und werden mitgeschrieben
  await ev(`achCheck=()=>0;window.__log=[];say=async(n,t)=>{__log.push([n,t,tr(t)])};ask=async()=>0;window.__alt=JSON.stringify(S);window.__neu=(f)=>{S=JSON.parse(__alt);__log.length=0;if(f)f()};window.__hat=t=>__log.some(z=>z[1].includes(t));0`);

  // Alter Spielstand: sie wartet an der Hecke
  await ja("!has('hasel')&&!!S.flags.wauftrag&&fqSide().some(z=>JSON.stringify(z).includes('haselW'))", 'alter Spielstand lädt, Nebenziel zeigt zu Hasel');
  await ja("(()=>{const m=S.map;S.map='feld';const a=ents();S.map=m;const h=a.filter(e=>e.id&&e.id.startsWith('hahecke')),x=a.find(e=>e.id==='haselW');return h.length===2&&!!x&&h.concat(x).every(e=>a.filter(o=>o.x===e.x&&o.y===e.y).length===1)})()", 'Hecke und Hasel stehen am Grenzweg, nichts steht auf demselben Feld');
  await ja("(async()=>{S.map='feld';await ents().find(e=>e.id==='haselW').talk();return has('hasel')&&S.flags.hasel===1&&__hat('Sehr viel Klee')&&!ents().some(e=>e.id==='haselW')&&!fqSide().some(z=>JSON.stringify(z).includes('haselW'))})()", 'Hasel schließt sich an und wartet danach nicht mehr dort');
  await ja("(async()=>{await haselJoin();return S.party.filter(m=>m.id==='hasel').length===1})()", 'sie kommt nie doppelt');
  await ja("(async()=>{__neu(()=>{S.seal=0;S.map='feld';S.flags.hasel=0});await ents().find(e=>e.id==='haselW').talk();return S.flags.haselTreu===2&&__hat('Kinderschuh')})()", 'ohne Siegel: Hasel hat ihres schon zerbrochen');
  // Neues Spiel: Rudger stellt sie vor
  await ja("(async()=>{__neu(()=>{const s=newState();s.party=['kael','lyra','brann','wolf'].map(i=>mkMember(i,3));S=s;S.map='wacht'});await talkRudger();const eins=has('hasel');const lv=S.party.find(m=>m.id==='hasel').lv,n=__log.length;await talkRudger();return eins&&S.party.length===5&&lv>=1&&lv<=5&&__hat('Feldsegnerin des Ordens')&&__hat('Woher hast du den Knoten')&&!__hat('im Traum')&&S.party.filter(m=>m.id==='hasel').length===1})()", 'neues Spiel: Rudger stellt Hasel am Wachturm vor');
  await ja("(async()=>{__log.length=0;S.flags.logbuch=0;await readLogbuch();return __hat('Nacht mit meiner Hecke')})()", 'Wachbuch: Hasel erkennt ihre Nacht');
  // Hinweise
  await ja("(async()=>{__neu(()=>{joinMember('hasel');S.flags.hasel=1;S.flags.hedda=1;S.flags.kreisVerrat=0});await talkHedda();const a=S.flags.haHedda===1&&__hat('nach Sträuchern');S.flags.haselTreu=2;await talkHedda();return a&&S.flags.haHedda===2&&__hat('hieß Linde')})()", 'Hedda erkennt Hasel, später nennt sie die Mutter');
  await ja("(async()=>{S.flags.haselTreu=undefined;S.party=S.party.filter(m=>['kael','hasel'].includes(m.id));S.bond={};S.pq={};S.flags.haBlum=1;S.flags.h_bond=1;info=async()=>{};for(let i=0;i<3;i++){S.bondW=-99;await campTalk()}return S.bond.hasel===3&&skillsOf(S.party.find(m=>m.id==='hasel')).includes('bluetenmeer')&&__hat('Zweimal links')})()", 'drei Gespräche am Feuer, danach Blütenmeer');
  await ja("(async()=>{const c=S.memo?S.memo.length:0,r=rissRaw();battle=async()=>'win';await campTalk();if(S.pq.hasel!==1)return false;S.map='feld';const e=ents().find(e=>e.id==='pq_hasel');if(!e)return false;await e.talk();return S.pq.hasel===2&&S.party.find(m=>m.id==='hasel').eq.w==='rosenstab'&&rissRaw()===r+1&&ents().find(e=>e.id==='hahecke13').an===true&&__hat('Dann hat ihn ein Schatten')})()", 'Begleiterquest „Der Knoten“: Stab Heckenrose, ein Riss, die Hecke blüht');
  // Ende
  await ja("(async()=>{__neu(()=>{joinMember('hasel');S.flags.hasel=1;S.bond={hasel:3};S.party=S.party.filter(m=>m.id!=='cassian')});await cassianEntscheidet(0);return S.flags.haselTreu===2&&has('hasel')&&__hat('reißt sich das Siegel')})()", 'mit Vertrauen bleibt sie');
  await ja("['licht','wahrheit','urteil','wandel','hain','nacht'].every(a=>absTafeln(a).filter(t=>t.n==='Hasel').length===1&&absTafeln(a).at(-1).n!=='Hasel')", 'Abspann zeigt sie in jedem Ende einmal');
  await ja("(async()=>{__neu(()=>{joinMember('hasel');S.flags.hasel=1;S.bond={};S.party.find(m=>m.id==='hasel').lv=17;S.party=S.party.filter(m=>m.id!=='cassian')});await cassianEntscheidet(0);const c=mkCarry();return S.flags.haselTreu===0&&!has('hasel')&&S.haselM.lv===17&&c.lv.hasel===17&&absTafeln('wahrheit').some(t=>/bis vierzig/.test(t.t))&&!haWartet()})()", 'ohne Vertrauen geht sie, Stufe bleibt für Neues Spiel+');
  // Texte
  if (lang === 'en') {
    const r = await ev(`(()=>{const L=[];for(const k in SZ)if(/^ha[A-Z]/.test(k))for(const z of SZ[k])L.push(z[1]);for(const r of UW_REDEN)if(/^ha[A-Z]/.test(r.id))for(const z of r.z)L.push(z[1]);for(const k in HA_TAFEL)L.push(HA_TAFEL[k].t[0]);for(const b of'kdn')for(const z of BR_FEUER.hasel[b])L.push(z[0]);
      for(const k of['dornenstich','wurzelgriff','saatkorn','dornenhecke','blaettersturm','bluetenmeer'])L.push(SK[k].n,SK[k].d);for(const k in EQ)if(EQ[k].who.join()==='hasel')L.push(EQ[k].n);L.push('Hasel',PQ.hasel.t,PQ.hasel.where,'Hasel schließt sich an!','Hasel setzt sich zu Kael ans Feuer.','Vertrauen · Hasel 1/3','Hasel vertraut Kael jetzt ganz. Neue Technik: Blütenmeer!','Begleiterquest „Der Knoten“: Grenzweg, an der Hecke vor dem Wachturm.','Neue Begleiterquest: „Der Knoten“ (Grenzweg, an der Hecke vor dem Wachturm).');
      return L.filter(t=>{const e=tr(t);return e===t||/Hasel|[äöüß„]|Grenzweg|Knoten/.test(e)}).map(t=>t+' → '+tr(t))})()`);
    soll(!r.length, 'en: alle Texte übersetzt' + (r.length ? ', es fehlen: ' + r.slice(0, 12).join(' | ') : ''));
  }
  // Kampf (die Seite wird neu geladen, damit nichts Umgebogenes übrig bleibt)
  await page.reload(); await page.waitForFunction(() => window.__ev); await w(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  await ev("stack.length=0;UI.innerHTML='';achCheck=()=>0;S.flags.bund='';S.party=['kael','lyra','hasel','wolf'].map(i=>mkMember(i,12));S.flags.planTipp=1;enemyTurn=async()=>{};bmsg=async()=>{};busy=true;battle(['schrat','skelett','ratte'],{safe:1}).catch(e=>console.error(e.stack));0");
  await page.waitForSelector('.cmd'); await w(200);
  await ev("window.__h=B.pa.find(m=>m.id==='hasel');window.__frei=()=>{for(const m of B.pa){m.mp=m.st.mmp=300;m.hp=m.st.mhp;delete m.buf}for(const e of B.en){e.hp=e.mhp=99999;delete e.buf;delete e.sts;delete e.saatD}};window.__tu=(k,t)=>doCmd(__h,{type:'sk',k,t:t||B.en[0]});0");
  await ja("['dornenstich','wurzelgriff','saatkorn','dornenhecke','blaettersturm'].every(k=>skillsOf(__h).includes(k)&&TK[k]&&HK_PSK[k])", 'auf Stufe 12 kann sie fünf Zauber');
  for (const [k, pr, t] of [['dornenstich', 'd[0]>0&&!d[1]', 'trifft einen'], ['wurzelgriff', 'd[0]>0&&B.en[0].buf.lahm', 'trifft und verlangsamt'], ['blaettersturm', 'd.every(x=>x>0)', 'trifft alle'], ['bluetenmeer', 'd.every(x=>x>0)&&B.pa[0].hp>1', 'trifft alle und heilt']])
    await ja(`(async()=>{__frei();B.pa[0].hp=1;await __tu('${k}');const d=B.en.map(e=>99999-e.hp);return !!(${pr})})()`, `${k} ${t}`);
  await ja("(async()=>{__frei();await __tu('blaettersturm');const ohne=99999-B.en[0].hp;__frei();await __tu('saatkorn');const e=B.en[0],a=e.hp===99999&&e.buf.saat>0&&e.saatD>0;await __tu('blaettersturm');return a&&!e.saatD&&!(e.buf&&e.buf.saat)&&99999-e.hp>1.5*ohne})()", 'Saatkorn keimt, Blättersturm lässt es platzen');
  await ja("(async()=>{__frei();await __tu('saatkorn');const e=B.en[0];await roundEnd();const a=e.hp===99999&&e.saatD>0;await roundEnd();return a&&e.hp<99999&&!e.saatD})()", 'sonst platzt es am Ende der nächsten Runde');
  await ja("(async()=>{__frei();await __tu('dornenhecke');const a=B.pa.every(m=>m.buf&&m.buf.hecke&&m.heckeD>0),e=B.en[1];B.tid=(B.tid||0)+1;B.pa[0].hitT=B.tid;await konter(e);return a&&e.hp<99999})()", 'Dornenhecke verletzt den Angreifer');
  await ja("(async()=>{__frei();await LBK.hasel(__h);return B.en.every(e=>e.hp<99999&&e.saatD>0)})()", 'Tausend Wurzeln trifft alle und pflanzt Saatkörner');
  await ja("(async()=>{__frei();for(const e of B.en)e.saatD&&delete e.saatD;const c=haAuto(__h);return !!c&&!!SK[c.k]})()", 'der Auto-Knopf wählt einen Zauber');
  await ja("(async()=>{__frei();await __tu('saatkorn');B.en[0].hp=1;B.en[1].hp=1;B.en[2].hp=1;await __tu('blaettersturm');return B.en.every(e=>e.hp<=0)})()", 'Sieg durch Blättersturm mit Saatkorn hängt nicht');
  soll(!fehler.length, `${lang}: keine Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
await Promise.all([lauf('de'), lauf('en')].map(p => p.catch(e => soll(false, 'Abbruch: ' + String(e.message).slice(0, 500)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
