// Test für den Übergang in den Kampf (js/kampfblende.js): Tag, Nacht, Boss, ohne Siegel, ruhige Fassung, Handy, Breitbild, alter Spielstand
// Aufruf (im Ordner tests):  node kampfblende-test.mjs   (unter einer Minute; die Uhr des Browsers wird vorgestellt)
// Bilder dazu:  BILDER=/pfad node kampfblende-test.mjs   legt alle 40 ms ein Bild ab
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
const BILDER = process.env.BILDER; if (BILDER) fs.mkdirSync(BILDER, { recursive: true });

const PC_ = { viewport: { width: 1280, height: 720 } }, HANDY = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, QUER = { ...HANDY, viewport: { width: 844, height: 390 } };
async function lauf(name, sicht, vorher, ids, o = {}, art = 'siegel') {
  const fehler = [], ctx = await browser.newContext({ ...sicht, serviceWorkers: 'block' });
  await ctx.addInitScript(s => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: 'de', lsel: 1, pcv: 1, fsm: 1, fast: 0, mus: 0, sfx: 0, vib: 0, licht: 2 })); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, STAND);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms); await vor(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`);
  await ev(`stack.length=0;UI.innerHTML='';S.flags.planTipp=1;toast=()=>{};chooseCmd=()=>new Promise(()=>{window.__da=1});${vorher};fade=0;0`); await vor(1200);
  await page.clock.pauseAt(await page.evaluate(() => Date.now()) + 1000);// ab hier läuft die Uhr nur noch mit vor()
  await ev(`window.__t0=performance.now();window.__auf=0;blendeAuf=(alt=>()=>{window.__auf=performance.now()-__t0;return alt()})(blendeAuf);window.__art=null;kbMalen=(alt=>()=>{window.__art=SW.art;alt()})(kbMalen);busy=true;battle(${JSON.stringify(ids)},${JSON.stringify({ safe: 1, ...o })}).catch(e=>console.error(e.stack));0`);
  let zu = 0; for (let i = 0; i < 40; i++) { if (BILDER) await page.screenshot({ path: `${BILDER}/${name.replace(/[^\wäöüß]+/gi, '_')}-${String(i).padStart(2, '0')}.png` }); await vor(40); if (!zu && await ev('!!__auf&&!SW')) zu = (i + 1) * 40; }
  soll(await ev('__art') === art, `${name}: richtige Fassung (${await ev('__art')})`);
  soll(zu >= 1000 && zu <= (o.boss ? 1560 : 1320), `${name}: Kampf ist nach ${zu} ms frei zu sehen`);
  for (let i = 0; i < 120 && !(await ev('!!window.__da')); i++) await vor(200);
  soll(await ev("mode==='battle'&&!!window.__da&&fade===0&&!SW&&W===320"), `${name}: Kampf beginnt normal`);
  soll(!fehler.length, `${name}: keine Fehler ${fehler.slice(0, 2).join(' | ')}`); await ctx.close();
}
const TAG = 'S.clk=S.clk-S.clk%DAYN+60', NACHT = 'S.clk=S.clk-S.clk%DAYN+300';
const F = [
  ['Tag', PC_, `${TAG};placePlayer(S.x,S.y)`, ['ratte', 'ratte'], {}, 'siegel'],
  ['Nacht', PC_, NACHT, ['ratte', 'skelett'], {}, 'nacht'],
  ['Boss', PC_, TAG, ['golem'], { boss: 1 }, 'boss'],
  ['Ohne Siegel', PC_, `${TAG};S.seal=false`, ['ratte'], {}, 'kalt'],
  ['Weniger Bewegung', { ...PC_, reducedMotion: 'reduce' }, TAG, ['ratte'], {}, 'siegel'],
  ['Handy hoch', HANDY, TAG, ['ratte', 'golem'], {}, 'siegel'],
  ['Handy quer Boss', QUER, TAG, ['hirte'], { boss: 1 }, 'boss']];
const NUR = process.env.NUR; await Promise.all([0, 1, 2].map(async n => { for (let i = n; i < F.length; i += 3) if (!NUR || F[i][0] === NUR) await lauf(...F[i]); }));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
