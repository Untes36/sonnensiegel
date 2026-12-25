// Test für die Kampfhinweise (js/kampfhilfe.js): Reihenfolge, genau einmal, abschaltbar, alte Spielstände bleiben frei
// Aufruf (im Ordner tests):  node kampfhilfe-test.mjs   (etwa 30 Sekunden; BILDER=/ordner legt Bilder ab)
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


async function lauf(lang, name, geraet) {
  const da = `${name}/${lang}`, fehler = [], ctx = await browser.newContext({ ...geraet, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { if (localStorage.getItem('sonnensiegel-opt')) return; localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, fast: 2, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms), taste = async k => { await page.keyboard.press(k); await w(200); };
  const bild = async n => { if (process.env.BILDER) { await w(500); await page.screenshot({ path: path.join(process.env.BILDER, `${name}-${n}.png`) }); } };
  const laden = async () => { await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await w(500); await taste('ArrowDown'); await taste('Enter'); await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S")); };
  const da_ = async () => { await w(450); return ev("(UI.querySelector('.kh b')||{}).textContent||''"); };
  // Beginnt einen Kampf, in dem die Gegner nichts tun und nichts umfällt
  const kampf = (ids, o = '{}') => ev(`stack.length=0;UI.innerHTML='';B=null;busy=true;battle(${JSON.stringify(ids)},{safe:1,...${o}}).catch(e=>{if(!String(e).includes('null'))console.error(e.stack)});0`);
  const cmd = () => page.waitForSelector('.cmd');
  const T = await (async () => { await laden(); return ev("Object.fromEntries([...KH.map(h=>[h.k,gT(h.t)]),['plan',gT(KH_PLAN.t)]])"); })();

  // 1. Alter Spielstand: keine Hinweise
  await ev("achCheck=()=>0;window.__zug=enemyTurn;enemyTurn=async()=>{};0");
  await kampf(['golem', 'skelett']); await cmd();
  soll(await da_() === '', `${da}: alter Spielstand bleibt ohne Hinweise`);
  // 2. In den Einstellungen wieder einschalten
  await ev("stack.length=0;UI.innerHTML='';B=null;mode='walk';OPT.kh=0;optMenu();0"); await w(200);
  const zeile = await ev("[...UI.querySelectorAll('.menu button')].findIndex(b=>b.textContent.includes(tr('Kampfhinweise')))");
  await page.locator('.menu button').nth(zeile).click(); await w(200);
  soll(await ev("OPT.kh===1&&Object.keys(S.flags.kh).length===0"), `${da}: Einstellung „An“ zeigt alles noch einmal`);

  // 3. Neues Spiel: erster Kampf
  await ev("S=newState();S.flags.wolf=1;S.party=['kael','wolf','lyra','brann'].map(i=>mkMember(i));S.map='feld';placePlayer(10,10);mode='walk';0");
  await kampf(['ratte', 'ratte']); await cmd();
  soll(await da_() === T.start, `${da}: erster Kampf erklärt den Ablauf`);
  soll(await ev("[...UI.querySelectorAll('.cmd .khz')].map(b=>b.textContent).join()===tr('Angriff')"), `${da}: „Angriff“ leuchtet`);
  await bild('1-start');
  await page.mouse.click(...await page.locator('.cmd').evaluate(c => { const r = c.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })); await w(200);
  soll(await ev("!UI.querySelector('.kh')&&!!UI.querySelector('.cmd')&&!UI.querySelector('.khz')&&stack.length===1"), `${da}: Antippen schließt nur den Hinweis, nicht das Menü`);
  // Eine Runde lang alle in Abwehr
  const runde = async () => { const r = await ev('B.runde'); for (let i = 0; i < 6 && await ev(`B.runde===${r}&&!!UI.querySelector('.cmd')`); i++) { await ev("[...UI.querySelectorAll('.cmd button')].find(b=>b.textContent===tr('Abwehr')).click();0"); await w(250); if (await ev("!!UI.querySelector('.kh')")) return; } await page.waitForFunction(r => window.__ev(`B.runde>${r}&&!!UI.querySelector('.cmd')`), r); };
  const zu = async () => { await w(400); await taste('Enter'); };
  await runde();
  soll(await da_() === T.technik, `${da}: zweite Runde erklärt Techniken`); await bild('2-technik');
  await zu(); soll(await ev("!UI.querySelector('.kh')&&!!UI.querySelector('.cmd')"), `${da}: OK schließt den Hinweis`);
  await runde(); soll(await da_() === '', `${da}: ohne Anlass kommt nichts`);
  await ev('B.pa[2].hp=3;updPanel();0'); await runde();
  soll(await da_() === T.not, `${da}: wenig LP erklärt Heilung und Abwehr`);
  soll(await ev("(()=>{const b=UI.querySelector('.cmd .khz');if(!b||b.textContent!==tr('Abwehr'))return false;const r=b.getBoundingClientRect(),m=UI.querySelector('.cmd').getBoundingClientRect();return r.top>=m.top-2&&r.bottom<=m.bottom+2})()"), `${da}: „Abwehr“ leuchtet und ist im Bild`);
  soll(await ev("UI.querySelector('.kh p').textContent.includes('Lyra')&&!UI.querySelector('.kh').textContent.includes('{')"), `${da}: Name eingesetzt`);
  await bild('3-not'); await zu();
  await ev('B.pa[2].hp=B.pa[2].st.mhp;B.pa[0].lb=100;updPanel();0'); await runde();
  soll(await da_() === T.ultimate, `${da}: voller Balken erklärt die Ultimate`); await bild('4-ultimate'); await zu();
  await ev("B.pa[0].lb=0;B.en[0].d={...B.en[0].d,wk:['eis']};bes(B.en[0].id).wk=1;0"); await runde();
  soll(await da_() === T.schwaeche, `${da}: gefundene Schwäche wird erklärt`); await bild('5-schwaeche'); await zu();
  await ev("B.pa[1].buf={atk:9};B.pa[0].sts={gift:1};0"); await runde();
  soll(await da_() === T.wirkung, `${da}: Symbole werden erklärt`); await bild('6-wirkung'); await zu();
  // 4. Starker Angriff: Der Hinweis wartet auf OK, der Kampf geht danach weiter
  await ev("B.pa[0].sts=null;delete B.pa[0].sts;enemyTurn=async e=>{if(e===B.en[0]&&!window.__pl){window.__pl=1;await planTipp()}};0");
  await runde(); await page.waitForSelector('.kh');
  soll(await da_() === T.plan, `${da}: starker Angriff wird erklärt`); await bild('7-stark');
  await w(1500); soll(await ev("!!UI.querySelector('.kh')"), `${da}: Hinweis wartet auf den Spieler`);
  await zu(); await cmd(); soll(await da_() === '', `${da}: danach geht der Kampf weiter`);
  // 5. Speichern, neu laden, neuer Kampf mit fünftem Helden: nur noch „Tauschen“
  await ev("stack.length=0;UI.innerHTML='';B=null;mode='walk';busy=false;S.party=S.party.map(m=>mkMember(m.id,2)).concat(mkMember('cassian',2));S.chap=2;save();0");
  await laden(); await ev("enemyTurn=async()=>{};0"); await kampf(['ratte', 'ratte']); await cmd();
  soll(await da_() === '', `${da}: Gesehenes bleibt gespeichert`);
  await ev("[...UI.querySelectorAll('.cmd button')].find(b=>b.textContent===tr('Abwehr')).click();0"); await w(200);
  soll(await da_() === T.tauschen, `${da}: fünfter Held erklärt das Tauschen`); await bild('8-tauschen'); await zu();
  soll(await ev("KH.every(h=>S.flags.kh[h.k])&&S.flags.planTipp===1"), `${da}: alles genau einmal gezeigt`);
  // 6. Ausgeschaltet und Auto-Kampf
  await ev("OPT.kh=0;S=newState();S.party=['kael','wolf','lyra','brann'].map(i=>mkMember(i));mode='walk';0"); await kampf(['ratte']); await cmd();
  soll(await da_() === '' && await ev("planTipp().then(()=>!UI.querySelector('.kh')&&!S.flags.planTipp)"), `${da}: ausgeschaltet kommt nichts`);
  await ev("OPT.kh=1;B.auto=1;0"); soll(await ev("planTipp().then(()=>!UI.querySelector('.kh')&&!S.flags.planTipp)"), `${da}: Auto-Kampf wird nicht angehalten`);
  // 7. Neues Spiel+ braucht keine Hinweise
  await ev("S=newState();S.ng=1;S.party=['kael','lyra'].map(i=>mkMember(i));mode='walk';0"); await kampf(['ratte']); await cmd(); soll(await da_() === '', `${da}: Neues Spiel+ ohne Hinweise`);
  if (lang === 'en') soll(await ev("[...KH,KH_PLAN].every(h=>tr(h.t)!==h.t&&tr(h.x)!==h.x)"), 'en: alles übersetzt');
  soll(!fehler.length, `${da}: keine Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
const HANDY = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, PCG = { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 };
await Promise.all([lauf('de', 'handy', HANDY), lauf('en', 'pc', PCG)].map(p => p.catch(e => soll(false, 'Abbruch: ' + String(e.message).slice(0, 400)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
