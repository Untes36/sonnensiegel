// Test für das Laufen auf der Karte (js/laufen.js): zwölf Bilder je Schritt für alle Figuren, gleichmäßiges Tempo, Anhalten, Tempo des Malens
// Aufruf (im Ordner tests):  node laufen-test.mjs   (etwa eine halbe Minute)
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
const fehler = [], ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
await ctx.addInitScript(s => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: 'de', lsel: 1, mus: 0, sfx: 0, vib: 0, wx: 1 })); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, JSON.stringify({ ...STAND, map: 'feld', x: 4, y: 8 }));
const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && fehler.push(m.text().slice(0, 300)));
await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms);
await vor(500); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
soll(await ev("mode==='walk'&&S.map==='feld'"), 'alter Spielstand lädt');
await ev("S.flags.planTipp=1;onEnter=async()=>{};onStep=async()=>{};stack.length=0;UI.innerHTML='';busy=false;0");

// Alle Figuren in allen Bildern
const b = JSON.parse(await ev(`(()=>{const r={n:0,wenig:[],leer:[]};const bild=(o,opt)=>JSON.stringify(opt.side?sideBuild(o):build(o,opt.back));
  for(const k in LK){const l=LK[k];if(l.mon||!l.dog&&!l.skin)continue;for(const opt of[{side:1},{back:1},{}])for(const g of[0,1]){if(l.dog&&!opt.side)continue;const s=new Set();
    for(let p=0;p<12;p++){const o={...l,fr:0,eye:'open',lf:{p,a:1,g}},P=l.dog?JSON.stringify(build(o)):bild(o,opt);r.n++;if(/null|NaN/.test(P.replace(/,null\]/g,']')))r.leer.push(k);s.add(P)}
    if(s.size<(opt.side?8:4))r.wenig.push(k+(opt.side?' Seite':opt.back?' Rücken':' vorn')+(g?' gehen ':' rennen ')+s.size)}}return JSON.stringify(r)})()`));
soll(!b.wenig.length, `${b.n} Bilder, jede Figur hat genug verschiedene ${b.wenig.slice(0, 8).join(', ')}`); soll(!b.leer.length, `keine kaputten Punkte ${[...new Set(b.leer)].slice(0, 8)}`);
soll(await ev("(()=>{const o={...LK.wache,fr:0,eye:'open'};return JSON.stringify(sideBuild(o))===JSON.stringify(sideBuild({...o,lf:undefined}))})()"), 'im Stand bleibt das Bild wie bisher');

// Gleichmäßiges Tempo über Feldgrenzen: Kael hält die Richtung
await ev(`window.__w=[];{const y=MAPS.feld.rows.findIndex((r,y)=>{for(let x=2;x<10;x++)if(solidAt(x,y))return false;return true});placePlayer(2,y);S.dir=1}
  {const alt=update;update=function(dt){alt(dt);if(window.__mit)window.__w.push([P.px,dt,JSON.stringify(lfTaktLetzt())])}};var lfTaktLetzt=()=>{const s=LF.wer.get('_p');return s&&s.r};0`);
await page.keyboard.down('ArrowRight'); await vor(60); await ev('window.__mit=1;0'); await vor(900); await ev('window.__mit=0;0'); await page.keyboard.up('ArrowRight');
const w = await page.evaluate(() => window.__w), dx = w.slice(1).map((e, i) => e[0] - w[i][0]);
soll(dx.length > 30 && dx.every(d => d > .2), `kein Stocken an Feldgrenzen: ${dx.length} Bilder, Schritt ${Math.min(...dx).toFixed(2)} bis ${Math.max(...dx).toFixed(2)}`);
const soviel = new Set(w.map(e => e[2])).size; soll(soviel >= 12, `${soviel} verschiedene Bilder in einer Sekunde`);
await vor(700); soll(await ev("!P.moving&&LF.wer.get('_p').r===null"), 'nach dem Anhalten steht Kael wieder ruhig');
await ev("S.x===Math.round(P.px/16)&&0"); soll(await ev('P.px===S.x*16&&P.py===S.y*16'), 'Kael steht genau auf seinem Feld');

// Andere Figuren: Spaziergänger in Aurenhall und Gäste in Szenen
await ev("S.map='stadt';S.clk=20;placePlayer(13,9);window.__g={};{const alt=lfTakt;lfTakt=function(id,x,y){const r=alt(id,x,y);if(r&&id!=='_p')(window.__g[id]=window.__g[id]||new Set()).add(r.p+'/'+r.g);return r}};0");
await vor(20000); const g = await page.evaluate(() => Object.entries(window.__g).map(([k, v]) => [k, v.size]));
soll(g.length > 1 && g.some(e => e[1] >= 10), `Leute in Aurenhall laufen: ${g.map(e => e.join(' ')).join(', ')}`);

// Tempo: ein Dutzend Läufer zugleich
const ms = JSON.parse(await ev(`(()=>{const L=Object.keys(LK).filter(k=>LK[k].skin&&!LK[k].mon).slice(0,12),t=[];for(let r=0;r<48;r++){const a=performance.now();L.forEach((k,i)=>figLicht({...LK[k],fr:0,eye:'open',lf:{p:(r+i)%12,a:1,g:0}},20+i*20,100,1,{side:1}));t.push(performance.now()-a)}return JSON.stringify([t.slice(0,12).reduce((a,b)=>a+b)/12,t.slice(24).reduce((a,b)=>a+b)/24])})()`));
soll(ms[1] < 6, `12 Läufer zugleich: ${ms[0].toFixed(1)} ms je Bild beim ersten Mal, danach ${ms[1].toFixed(1)} ms`);
soll(!fehler.length, 'keine Fehler ' + fehler.slice(0, 3).join(' | '));
await browser.close(); server.close(); console.log(schlecht ? schlecht + ' Fehler' : 'alles gut'); process.exit(schlecht ? 1 : 0);
