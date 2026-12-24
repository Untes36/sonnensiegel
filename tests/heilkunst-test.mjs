// Test für das Technik-Menü mit Reitern und die neuen Heiler-Techniken (js/heilkunst.js), mit altem Spielstand
// Aufruf (im Ordner tests):  node heilkunst-test.mjs   (etwa 20 Sekunden)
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
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms), taste = async k => { await page.keyboard.press(k); await w(120); };
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  soll(await ev("S.party.some(m=>m.id==='ivette')"), `${lang}: alter Spielstand lädt`);
  const alt = await ev("(()=>{const m=S.party.find(m=>m.id==='ivette');return[m.lv,skillsOf(m)]})()");
  soll(alt[1].includes('kraftgebet'), `${lang}: Ivette aus dem alten Spielstand (Stufe ${alt[0]}) kann das Gebet der Kraft`);
  // Jede Technik steht in genau einem Reiter; alles für Verbündete ist kein Angriff
  soll(await ev("Object.keys(SK).every(k=>skArt(k)==='angriff'?['en','all'].includes(SK[k].t):true)&&[...SK_ART.heilung,...SK_ART.hilfe].every(k=>SK[k])"), `${lang}: alle Techniken richtig einsortiert`);
  await ev("stack.length=0;UI.innerHTML='';achCheck=()=>0;S.party=['kael','lyra','wolf','ivette'].map(i=>mkMember(i,18));S.flags.halbwolf=1;S.flags.wolfG1=1;S.flags.planTipp=1;enemyTurn=async()=>{};window.__ende=0;busy=true;battle(['golem'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0");
  await page.waitForSelector('.cmd'); await w(300);
  const menue = () => page.$$eval('.sub button[data-j] span', b => b.map(x => x.textContent)), reiter = () => page.$eval('.sub .mr .on', b => b.textContent), technik = lang === 'en' ? await ev("tr('Technik')") : 'Technik';
  const namen = lang === 'en' ? ['Attack', 'Heal', 'Support'] : ['Angriff', 'Heilung', 'Unterstützung'];
  const zuTechnik = async () => { await page.locator('.cmd button', { hasText: technik }).first().click(); await page.waitForSelector('.sub'); await w(80); };
  await zuTechnik();
  soll((await reiter()) === namen[0], `${lang}: Menü öffnet mit „${await reiter()}“`);
  await taste('ArrowRight'); soll((await reiter()) === namen[1], `${lang}: rechts wechselt zu „${await reiter()}“`);
  await page.locator('.mr button').nth(2).tap(); await w(120); soll((await reiter()) === namen[2], `${lang}: Antippen wechselt zu „${await reiter()}“`);
  await taste('ArrowRight'); soll((await reiter()) === namen[0], `${lang}: am Ende geht es von vorn los`); await taste('ArrowLeft');
  await taste('Escape'); await zuTechnik(); soll((await reiter()) === namen[2], `${lang}: der letzte Reiter bleibt gemerkt`);
  const kaelHilfe = await menue(); await taste('Enter'); // Lichtschild
  // Lyra: Große Heilung auf Kael, mit Taste und Zielwahl; Nox und Ivette gehen in Abwehr
  await ev("B.pa[0].hp=20;0"); await page.waitForSelector('.cmd'); await zuTechnik(); await taste('ArrowRight'); const lh = await menue();
  soll(lh.length === 5, `${lang}: Lyra heilt mit ${lh.join(', ')}`);
  await page.locator('.sub button', { hasText: lang === 'en' ? 'Greater Heal' : 'Große Heilung' }).tap(); await w(150); await taste('Enter');
  await page.waitForSelector('.cmd'); await zuTechnik(); await taste('Escape');
  await page.locator('.cmd button').nth(3).click(); await w(200); if (await page.locator('.sub,.tgt').count()) await taste('Escape');
  // Ivette: Gebet der Kraft lässt sich nicht auf sie selbst richten
  await page.waitForSelector('.cmd'); await w(200);
  await zuTechnik(); for (let i = 0; i < 3 && (await reiter()) !== namen[2]; i++) await taste('ArrowRight');
  await page.locator('.sub button', { hasText: lang === 'en' ? 'Prayer of Power' : 'Gebet der Kraft' }).tap(); await w(150);
  soll((await page.$$eval('.tgt button', b => b.map(x => x.classList.contains('dis')))).join() === 'false,false,false,true', `${lang}: Gebet der Kraft geht nur an andere`);
  await taste('Enter'); await page.waitForFunction(() => window.__ev("B&&!stack.length||B&&B.pa[0].hp>20"), null, { timeout: 15000 });
  await page.waitForFunction(() => window.__ev("B.pa[0].hp===B.pa[0].st.mhp"), null, { timeout: 15000 }).then(() => soll(true, `${lang}: Große Heilung füllt Kael ganz auf`), () => soll(false, `${lang}: Große Heilung wirkt nicht`));
  await page.waitForSelector('.cmd', { timeout: 20000 });
  if (lang === 'en') soll(!/[äöüß]/.test([...kaelHilfe, ...lh].join()), 'en: Menü ohne deutsche Reste');
  // Wirkungen direkt
  const tu = (u, k, t) => ev(`(async()=>{const f=i=>B.pa.find(m=>m.id===i);for(const m of B.pa){m.mp=m.st.mmp}await doCmd(f('${u}'),{type:'sk',k:'${k}',t:${t === 'en' ? 'B.en[0]' : `f('${t}')`}});})()`);
  await ev("for(const m of B.pa){delete m.buf;m.hp=m.st.mhp}0");
  await tu('lyra', 'lichthuelle', 'kael');
  soll(await ev("(()=>{const k=B.pa[0],h=k.hp,p=k.huelleP;hurt(k,p-5,0);const a=k.hp===h&&k.huelleP===5;hurt(k,25,0);return a&&k.hp===h-20&&!(k.buf&&k.buf.huelle)})()"), `${lang}: Lichthülle fängt Schaden ab und bricht`);
  await tu('ivette', 'schutzengel', 'kael');
  soll(await ev("(()=>{const k=B.pa[0];hurt(k,9999,0);const a=k.hp===Math.ceil(k.st.mhp*ENGEL_LP);hurt(k,9999,0);return a&&k.hp===0})()"), `${lang}: Schutzengel rettet genau einmal`);
  await tu('lyra', 'weckruf', 'kael'); soll(await ev("B.pa[0].hp===Math.ceil(B.pa[0].st.mhp/2)"), `${lang}: Weckruf bringt Kael zurück`);
  await tu('lyra', 'mutlied', 'kael'); soll(await ev("B.pa.every(m=>m.buf.atk&&m.buf.zauber)&&bufM(B.pa[1],B.en[0],1)>1.2"), `${lang}: Lied des Mutes stärkt Angriff und Zauber`);
  await ev("B.pa[2].hp=10;B.en[0].hp=B.en[0].mhp=9999;0"); await tu('lyra', 'lichtregen', 'en'); soll(await ev("B.pa[2].hp>10&&B.en[0].hp<9999"), `${lang}: Lichtregen trifft und heilt den Schwächsten`);
  await ev("B.pa[0].wolfG=1;for(const m of B.pa){m.hp=20;delete m.buf}0"); await tu('kael', 'rudelwaerme', 'kael'); soll(await ev("B.pa.every(m=>m.hp>20)&&B.pa[2].hp>B.pa[1].hp"), `${lang}: Rudelwärme heilt alle, Nox am meisten`);
  await tu('kael', 'dickesfell', 'kael'); soll(await ev("!!(B.pa[0].buf.def&&B.pa[0].buf.quell)"), `${lang}: Dickes Fell`);
  await tu('ivette', 'heiligerboden', 'kael'); soll(await ev("B.pa.every(m=>m.buf.def&&m.buf.quell)"), `${lang}: Heiliger Boden`);
  // Wolfsgestalt: eigenes Menü mit denselben Reitern
  await taste('Escape'); await ev("technikMenu(B.pa[0],wolfsKuenste(B.pa[0]),'x');0"); await w(150);
  const wolf = await page.locator('.sub').last().locator('.mr button').count(); soll(wolf === 3, `${lang}: Wolfskünste haben ${wolf} Reiter`);
  soll(!fehler.length, `${lang}: keine Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
await Promise.all([lauf('de'), lauf('en')].map(p => p.catch(e => soll(false, 'Abbruch: ' + String(e.message).slice(0, 400)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
