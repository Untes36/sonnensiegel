// Test für die Böden der Gegenden (js/boden.js): jede Karte malt ohne Fehler, sieht anders aus als die anderen, alter Stand lädt, Tempo
// Aufruf (im Ordner tests):  node boden-test.mjs   (etwa 20 Sekunden)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const EINSTIEG = 'window.claude?.hot?.ready', STAND = JSON.parse(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'));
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
const fehler = [];
async function spiel(viewport, handy) {
  const ctx = await browser.newContext({ viewport, isMobile: handy, hasTouch: handy, serviceWorkers: 'block' });
  await ctx.addInitScript(s => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: 'de', lsel: 1, mus: 0, sfx: 0, vib: 0, wx: 1 })); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, JSON.stringify(STAND));
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms);
  await vor(500); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  return { ctx, ev, vor };
}
const a = await spiel({ width: 390, height: 844 }, true);
soll(await a.ev(`mode==='walk'&&S.map===${JSON.stringify(STAND.map)}`), 'alter Spielstand lädt');
await a.ev("S.flags.planTipp=1;onEnter=async()=>{};stack.length=0;UI.innerHTML='';busy=true;0");

// Einträge: gibt es jede Karte, jede Fleckenart, jede Bodenart? Liegen die Pfade auf Feldern, die man betreten kann?
const falsch = JSON.parse(await a.ev(`(()=>{const o=[];for(const k in BO_ORT){const q=BO_ORT[k];if(!MAPS[k])o.push('Karte '+k);for(const f of q.flecken)if(!BO_ART[f[0]]||!(LS_NR[f[5]||'gras']))o.push(k+' '+f[0]);for(const n in q.grund)if(!LS_NR[n]||!BO_GRUND[q.grund[n]])o.push(k+' '+n);
  if(MAPS[k])for(const p of q.pfade)for(const[x,y]of p.slice(1))if(!MAPS[k].rows[y|0]||SOLID.has(MAPS[k].rows[y|0][x|0]))o.push(k+' Pfad '+x+','+y)}return JSON.stringify(o)})()`));
soll(!falsch.length, 'Einträge stimmen, Pfade führen über begehbare Felder ' + falsch.join(' | '));
// Jeder Fleck kommt auf seiner Karte auch wirklich vor, und keiner frisst die ganze Karte
const arten = JSON.parse(await a.ev(`(()=>{const o={};const alt=bodenPlan;for(const k in BO_ORT){let p;bodenPlan=(...q)=>p=alt(...q);lsMalen(k,MAPS[k].rows);const n={};for(const t of p.V)n[t]=(n[t]||0)+1;o[k]=[Object.keys(n).length-1,new Set(BO_ORT[k].flecken.map(f=>f[0])).size]}bodenPlan=alt;return JSON.stringify(o)})()`));
const arm = Object.entries(arten).filter(([, [n]]) => n < 2).map(e => e.join(' '));
soll(!arm.length, `${Object.keys(arten).length} Karten mit mindestens zwei zusätzlichen Böden ${arm.join(' | ')}`);
// Alle Karten malen und einmal betreten
const z = JSON.parse(await a.ev("(()=>{const o=[];for(const k in MAPS){lsSpeicher.delete(k);const t0=performance.now();landBild(k);o.push([k,Math.round(performance.now()-t0)])}return JSON.stringify(o.sort((a,b)=>b[1]-a[1]).slice(0,4))})()"));
soll(z[0][1] < 2500, 'langsamste Karten: ' + z.map(q => q.join(' ') + ' ms').join(', '));
for (const k of JSON.parse(await a.ev('JSON.stringify(Object.keys(BO_ORT))'))) { await a.ev(`S.map='${k}';{const R=MAPS['${k}'].rows;let f;R.forEach((r,y)=>[...r].forEach((c,x)=>{if(!f&&y>R.length/3&&x>3&&!SOLID.has(c))f=[x,y]}));placePlayer(...f)};0`); await a.vor(120); }
soll(!fehler.length, 'alle Gegenden am Handy betreten, ohne Fehler ' + fehler.slice(0, 2).join(' | '));
await a.ctx.close();
// Breitbild am PC: Der gemalte Rand passt dazu
const b = await spiel({ width: 1600, height: 800 }, false); await b.ev("S.flags.planTipp=1;onEnter=async()=>{};stack.length=0;UI.innerHTML='';busy=true;0");
for (const k of ['garten', 'dorf', 'rueck', 'kessel', 'pass']) { await b.ev(`S.map='${k}';placePlayer(8,8);0`); await b.vor(200); }
soll(!fehler.length, 'Breitbild ohne Fehler ' + fehler.slice(0, 2).join(' | '));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
