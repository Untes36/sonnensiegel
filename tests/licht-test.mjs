// Test für das Licht (js/licht.js): alle Karten bei Tag, Abend und Nacht, Schalter, Schatten, Regen in der Möwenbucht, Englisch
// Aufruf (im Ordner tests):  node licht-test.mjs   (etwa eine halbe Minute). Kämpfe auf allen Karten prüft kampfgrund-test.mjs.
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

async function lauf(name, sicht, opt) {
  const PC = !sicht.isMobile, fehler = [], ctx = await browser.newContext({ ...sicht, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { if (!localStorage.getItem('sonnensiegel-opt')) localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang: 'de', lsel: 1, mus: 0, sfx: 0, vib: 0, ...opt }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms);
  await vor(500); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`); await vor(1500);
  soll(await ev('OPT.licht') === (opt.licht ?? (PC ? 2 : 1)), `${name}: Licht steht auf ${opt.licht === 0 ? 'Einfach' : PC ? 'Sehr schön' : 'Schön'}`);
  await ev("S.flags.planTipp=1;onEnter=async()=>{};busy=true;stack.length=0;UI.innerHTML='';0");
  const karten = (await ev('Object.keys(MAPS)')); let anz = 0;
  for (const k of karten) for (const uhr of await ev(`OUTDOOR.has('${k}')`) ? [20, 185, 300] : [20]) for (const siegel of [1, 0]) {
    const v = fehler.length; await ev(`S.map='${k}';S.clk=${uhr};S.seal=${!!siegel};{const r=MAPS['${k}'].rows;placePlayer(r[0].length>>1,r.length>>1)}LI.stufe=2;LI.avg=16;0`); await vor(120); anz++;
    const q = await ev('(()=>{const D=g.getImageData(0,0,cv.width,cv.height).data;let n=new Set(),h=0;for(let i=0;i<D.length;i+=52){n.add(D[i]>>4<<8|D[i+1]>>4<<4|D[i+2]>>4);h+=D[i]+D[i+1]+D[i+2]}return[n.size,h/(D.length/52)/3]})()');
    if (q[0] < 12 || q[1] < 14 || fehler.length > v) soll(false, `${name}: ${k} Uhr ${uhr} Siegel ${siegel}: ${q[0]} Farben, Helligkeit ${q[1].toFixed(0)} ${fehler.slice(v, v + 2).join(' | ')}`);
  }
  soll(!fehler.length, `${name}: ${anz} Ansichten auf ${karten.length} Karten ohne Fehler`);
  soll(await ev('lsSpeicher.size<=5&&liBilder.size<=601'), `${name}: der Bildspeicher bleibt klein`);
  if (opt.licht !== 0) {
    soll(await ev("[...new Set(Object.values(MAPS).map(m=>m.bg))].every(k=>LI_KAMPF[k])") && await ev("Object.keys(MAPS).every(k=>LI_ORT[k]||LI_ORT[k.replace(/^(tt|gs)_/,'')])"), `${name}: jeder Ort und jedes Kampfbild hat eigenes Licht`);
    await ev("S.map='bucht';S.clk=20;placePlayer(17,12);0"); await vor(200); soll(await ev("!WX.p.some(p=>p.t==='r')"), `${name}: Möwenbucht tagsüber ohne Regen`);
    await ev('S.clk=300;0'); await vor(200); soll(await ev("OPT.wx===0||WX.p.some(p=>p.t==='r')"), `${name}: nachts regnet es dort`);
    await ev('OPT.licht=0;0'); await ev('S.clk=20;0'); await vor(200); soll(await ev("OPT.wx===0||WX.p.some(p=>p.t==='r')"), `${name}: bei einfachem Licht regnet es wie früher`); await ev(`OPT.licht=${PC ? 2 : 1};0`);
  }
  // Schalter im Menü, Deutsch und Englisch
  for (const [l, w, a, b] of PC ? [['de', 'Licht', 'Sehr schön', 'Einfach'], ['en', 'Light', 'Stunning', 'Simple']] : [['de', 'Licht', 'Schön', 'Einfach'], ['en', 'Light', 'Beautiful', 'Simple']]) {
    await ev(`stack.length=0;UI.innerHTML='';OPT.lang='${l}';OPT.licht=${PC ? 2 : 1};I18N_C.clear();trAll();optMenu();0`); await vor(200);
    const zeile = () => page.evaluate(w => [...document.querySelectorAll('#ui *')].map(e => e.textContent.trim()).find(t => t.startsWith(w) && t.length < 34 && t.includes('◂')) || '', w);
    const z1 = await zeile();
    for (let i = 0; i < 20 && !(await page.evaluate(w => { const s = document.querySelector('#ui .sel,#ui .on,#ui [aria-selected=true]'); return s && s.textContent.trim().startsWith(w); }, w)); i++) { await page.keyboard.press('ArrowUp'); await vor(60); }
    await page.keyboard.press('ArrowRight'); await vor(100); const z2 = await zeile();
    soll(z1.includes(a) && z2.includes(b) && await ev('OPT.licht') === 0 && JSON.parse(await page.evaluate(() => localStorage.getItem('sonnensiegel-opt'))).licht === 0, `${name}: Schalter ${l}: „${z1}" → „${z2}", gespeichert`);
  }
  await ctx.close();
}
const HANDY = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
await Promise.all([lauf('pc', { viewport: { width: 1000, height: 760 } }, { wx: 1 }), lauf('handy', HANDY, { wx: 0 }), lauf('einfach', HANDY, { wx: 1, licht: 0 })]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
