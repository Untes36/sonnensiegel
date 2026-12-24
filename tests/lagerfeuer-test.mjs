// Test für das neue Lagerfeuer (js/lagerfeuer.js) und das Reisen vom Feuer aus
// Aufruf (im Ordner tests):  node lagerfeuer-test.mjs   (Bilder landen in tests/ergebnis)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis'); fs.mkdirSync(OUT, { recursive: true });
const STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  r.end(f.endsWith('.js') ? haken(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const fehler = []; let n = 0;
const soll = (ok, t) => { n++; if (!ok) fehler.push(t); console.log(ok ? 'ok  ' : 'FEHLER', t); };

for (const [lang, viewport] of [['de', { width: 1000, height: 800 }], ['en', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: lang === 'en', serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => {
    if (localStorage.getItem('sonnensiegel-v1')) return;
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, STAND]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fehler.push(lang + ': ' + m.text().slice(0, 300)); });
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `lagerfeuer-${name}-${lang}.png`) });
  const taste = async (k, ms = 220) => { await page.keyboard.press(k); await sleep(ms); };
  const frei = "mode==='walk'&&!busy&&!stack.length&&fade<.05";
  const warte = async c => { for (let i = 0; i < 80; i++) { if (await ev(c)) return true; await sleep(100); } return false; };
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  await warte("mode==='title'&&stack.length>0"); await taste('ArrowDown'); await taste('Enter', 700);
  for (let i = 0; i < 80 && !await ev(frei); i++) { if (await ev('stack.length>0')) await taste('Enter'); await sleep(100); }
  soll(await ev(frei), lang + ': alter Spielstand lädt');

  // Feuer an verschiedenen Orten, Tag und Nacht. Kael steht links daneben.
  const ans = async (m, x, y) => { await ev(`(()=>{S.map='${m}';placePlayer(${x}-1,${y});S.dir=3;GPc=null;return 1})()`); await sleep(500); };
  const zeit = c => ev(`(()=>{S.clk=(S.clk||0)-(S.clk||0)%DAYN+${c};return 1})()`);
  for (const [m, x, y] of [['feld', 6, 6], ['pass', 21, 17], ['moor', 22, 8], ['kessel', 22, 15], ['mine', 19, 14], ['wurzelgrund', 6, 12], ['glashalle', 4, 15]]) {
    await zeit(10); await ans(m, x, y); await bild(m);
  }
  await ev('(()=>{S.flags.wsignal=1;return 1})()'); await ans('wacht', 10, 1); await bild('signal');
  await zeit(245); await ans('feld', 6, 6); await bild('feld-nacht');

  // Am Feuer: Reisen öffnen, abbrechen, zurück ans Feuer, dann wirklich reisen
  const wahl = i => ev(`[...UI.querySelectorAll('.choice button, .choice .it, .choice li, .choice > *')].map(e=>e.textContent.trim()).filter(Boolean)`);
  await zeit(10); await ev("(()=>{S.vis=['burg','feld','stadt','dorf','bucht'];return 1})()"); await ans('feld', 6, 6);
  await ev("(()=>{run(campfire);return 1})()"); await sleep(500);
  const l = await wahl(); console.log('     ', l.join(' | ')); await bild('auswahl');
  soll(l.includes(lang === 'de' ? 'Reisen' : 'Travel'), lang + ': Reisen steht zur Wahl');
  await taste('ArrowDown'); await taste('ArrowDown'); await taste('Enter', 400); await bild('reisen');
  soll(await ev("!!UI.querySelector('.shopm')"), lang + ': Reisemenü öffnet sich');
  soll(await ev("UI.querySelector('.shopm').textContent.indexOf(gT(MAPS.kloster.name))<0"), lang + ': nicht besuchte Orte fehlen');
  await taste('Escape', 400); soll(await ev("!UI.querySelector('.shopm')&&!!UI.querySelector('.choice')&&S.map==='feld'"), lang + ': Abbrechen führt zurück ans Feuer');
  await taste('ArrowDown'); await taste('ArrowDown'); await taste('Enter', 400); await taste('Enter', 300);
  await warte(frei); soll(await ev("S.map==='burg'&&S.x===24&&S.y===8"), lang + ': Reise zur Sonnenburg klappt');

  // Im Nebelwald, in der Klamm und in der Höhle bleibt der Weg gesperrt
  for (const [m, x, y, runter] of [['wald', 21, 17, 0], ['klamm', 8, 4, 0], ['hoehle', 7, 4, 0], ['kerker', 9, 11, 0]]) {
    await ans(m, x, y); await ev("(()=>{run(campfire);return 1})()"); await sleep(400);
    const o = await wahl(), i = o.indexOf(lang === 'de' ? 'Reisen' : 'Travel'); for (let k = 0; k < i; k++) await taste('ArrowDown', 120);
    await taste('Enter', 400); if (m === 'wald') await bild('gesperrt');
    soll(await ev(`UI.textContent.includes(gT(NO_TRAVEL['${m}']))&&S.map==='${m}'`), `${lang}: ${m}: Reisen bleibt gesperrt, mit Begründung`);
    await taste('Enter', 400); const z = (await wahl()).length; soll(z === o.length, `${lang}: ${m}: danach wieder am Feuer`);
    for (let k = 0; k < z - 1; k++) await taste('ArrowDown', 120); await taste('Enter', 300); soll(await warte(frei), `${lang}: ${m}: Weitergehen`);
  }

  // Rasten, speichern, warten und das Gespräch am Feuer gehen weiter
  await zeit(10); await ans('feld', 6, 6);
  await ev("(()=>{S.party[0].hp=1;S.bond={};S.bw=99;S.bondW=0;S.gkB=99;S.pq={};for(const id in PQ)S.pq[id]=2;S.flags.serana=1;S.flags.seranaFalle=1;S.rbSeen=[1,2,3,4];S.br={};window.__t0=S.clk;return 1})()");
  await ev("(()=>{run(campfire);return 1})()"); await sleep(400); await taste('ArrowDown'); await taste('Enter', 300);
  for (let i = 0; i < 90 && !await ev(frei); i++) await taste('Enter', 150);
  soll(await ev('S.party[0].hp>1'), lang + ': Rasten heilt'); soll(await ev('isNight()'), lang + ': Bis zur Nacht warten');
  soll(await ev("JSON.parse(localStorage.getItem('sonnensiegel-v1')).map==='feld'"), lang + ': Rasten speichert');
  soll(await ev('Object.values(S.bond).some(v=>v>0)||Object.keys(S.br).length>0'), lang + ': Gespräch am Feuer kommt');
  await ctx.close();
}
await browser.close(); server.close();
console.log(`\n${n - fehler.length} von ${n} in Ordnung`); fehler.forEach(f => console.log('FEHLER', f)); process.exit(fehler.length ? 1 : 0);
