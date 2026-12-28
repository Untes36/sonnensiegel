// Test für das große Siegel beim Riss (js/risseffekt.js): neuer, verdrängter, letzter und mehrere Risse, Abkürzen, mit altem Spielstand
// Aufruf (im Ordner tests):  node risseffekt-test.mjs   (etwa eine halbe Minute)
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

const VP = { pc: { viewport: { width: 1280, height: 720 } }, handy: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, quer: { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, ruhig: { viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' } };
async function lauf(name, lang) {
  const fehler = [], ctx = await browser.newContext({ ...VP[name], serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast: 0, mus: 0, sfx: 2, vib: 1 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms), da = () => ev("!!document.querySelector('.rissbild')");
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  // Die Texte danach laufen von allein weiter; gemerkt wird, was erschienen ist
  await ev("achCheck=()=>0;S.flags.h_riss=1;say=async(n,t)=>{__text.push(t)};sealGlimpse=async()=>{__blick++};mbNachRiss=async()=>{};window.__text=[];window.__blick=0;0");
  const riss = async (chap, n, was, taste) => {
    await ev(`__text.length=0;__blick=0;__fertig=0;stack.length=0;busy=true;S.seal=true;S.chap=${chap};S.rissB=S.rissMin=0;S.riss=Array.from({length:rissFunde(${n})},(_,i)=>'q'+i);${was}.then(()=>__fertig=1);0`);
    await w(250); const auf = await da(), t = Date.now(); if (taste) { await w(700); await taste(); }
    await page.waitForFunction(() => window.__ev('__fertig'), null, { timeout: 20000 }); const ms = Date.now() - t;
    await page.waitForFunction(() => !document.querySelector('.rissbild'), null, { timeout: 10000 });
    return { auf, ms, text: await ev('__text.join()'), blick: await ev('__blick'), n: await ev('rissRaw()'), stapel: await ev('stack.length') };
  };
    let r = await riss(4, 5, "addRiss('neu')"); soll(r.auf && r.n === 6 && r.blick === 1 && !r.stapel && /feiner Riss/.test(r.text), `${name}: neuer Riss, Siegel erscheint und verschwindet wieder`);
  r = await riss(1, 6, "S.riss.push('q');addRiss('neu')"); soll(r.auf && r.n === 7 && /schiebt den Gedanken weg/.test(r.text), `${name}: verdrängter Riss`);
  r = await riss(4, 21, "addRiss('neu')"); soll(r.auf && r.n === 22 && /brechendes Eis/.test(r.text), `${name}: letzter Riss`);
  r = await riss(4, 22, "addRiss('neu')"); soll(!r.auf && r.n === 22 && !r.stapel, `${name}: mehr als 22 Risse stören nicht`);
  r = await riss(4, 8, "addRiss('neu')"); soll(!r.auf && r.n === 8 && r.blick === 1 && /Haarriss/.test(r.text), `${name}: der erste von zwei Funden macht nur einen Haarriss`);
  r = await riss(2, 9, 'rissZurueck(5)'); soll(r.auf && r.n === 9 && /4 neue Risse/.test(r.text), `${name}: mehrere Risse zum neuen Kapitel`);
  r = await riss(4, 5, "addRiss('neu')", name === 'pc' ? () => page.keyboard.press('Enter') : () => ev("document.querySelector('.rissbild')?.click();0")); soll(r.auf && r.ms < 1700 && !r.stapel, `${name}: lässt sich abkürzen (${r.ms} ms)`);
  r = await riss(4, 5, "addRiss('q1')"); soll(!r.auf && r.n === 5, `${name}: derselbe Riss kommt nicht zweimal`);
  await ev('busy=false;0'); soll(!fehler.length, `${name}: keine Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
await Promise.all([lauf('pc', 'de').then(() => lauf('quer', 'en')), lauf('handy', 'de').then(() => lauf('ruhig', 'de'))]);
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
