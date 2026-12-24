// Test für "Kopfschutz anzeigen" (Helm tragen, aber nicht zeigen)
// Aufruf (im Ordner tests):  node helm-test.mjs   (Bilder landen in tests/ergebnis)
// Benutzt den alten Spielstand stand-kap3.json, der das Feld S.helmAus noch nicht kennt.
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
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `helm-${name}-${lang}.png`) });
  const taste = async (k, ms = 200) => { await page.keyboard.press(k); await sleep(ms); };
  const laden = async () => {
    await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
    for (let i = 0; i < 60 && !await ev("mode==='title'&&stack.length>0"); i++) await sleep(100);
    await taste('ArrowDown'); await taste('Enter', 700);
    for (let i = 0; i < 80 && !await ev("mode==='walk'&&!busy&&!stack.length&&fade<.05"); i++) { if (await ev('stack.length>0')) await taste('Enter'); await sleep(100); }
  };
  const waehle = async t => { await page.locator('.eqp .menu button', { hasText: t }).last().click(); await sleep(300); };
  const zeile = lang === 'de' ? 'Kopfschutz anzeigen' : 'Show headgear', kopf = lang === 'de' ? 'Kopf' : 'Head';
  await laden();
  soll(await ev("mode==='walk'&&!S.helmAus"), lang + ': alter Spielstand lädt');
  await ev("equipMember(S.party[0]);0"); await sleep(300);
  soll(await page.locator('.eqp button', { hasText: zeile }).count() === 0, lang + ': ohne Helm kein Schalter');
  await taste('Escape');
  await ev("S.gear.eisenhelm=1;S.gear.sonnenhelm=1;equip(S.party[0],'h','sonnenhelm');equipMember(S.party[0]);0"); await sleep(300);
  await bild('an');
  const werte = await ev('JSON.stringify(stats(S.party[0]))');
  soll(await ev('!!lookOf(S.party[0]).h'), lang + ': Helm sichtbar');
  await waehle(zeile);
  soll(await ev("!lookOf(S.party[0]).h&&S.party[0].eq.h==='sonnenhelm'"), lang + ': Helm ausgeblendet, aber angelegt');
  soll(await ev('JSON.stringify(stats(S.party[0]))') === werte, lang + ': Werte bleiben gleich');
  await bild('aus');
  await page.locator('.eqp .menu button').nth(2).click(); await sleep(300);
  await bild('anprobe');
  await taste('Escape'); await taste('Escape');
  soll(await ev('!stack.length'), lang + ': Menü schließt sauber');
  await ev('save();0'); await laden();
  soll(await ev("!lookOf(S.party[0]).h&&S.party[0].eq.h==='sonnenhelm'"), lang + ': bleibt nach dem Laden ausgeblendet');
  soll(await ev('!svLook(S.party[0],S).h'), lang + ': auch in der Speicher-Vorschau');
  soll(await ev("mkCarry().helmAus.kael===1"), lang + ': Neues Spiel+ übernimmt es');
  await ev("S.party[2].eq.h='eisenhelm';0");
  soll(await ev("!!lookOf(S.party[2]).h"), lang + ': gilt nur für die eine Figur');
  await bild('karte');
  await ev("battle(['minenwyrm'],{});0"); await sleep(5000);
  await bild('kampf');
  soll(await ev("mode==='battle'"), lang + ': Kampf läuft');
  await ctx.close();
}
await browser.close(); server.close();
console.log(`${n} Prüfungen, ${fehler.length} Fehler`); fehler.forEach(f => console.log(' -', f));
process.exit(fehler.length ? 1 : 0);
