// Test für das Wasser (js/wasser.js): Brandung, Spiegelbilder, Pfützen, Spritzer und Spuren auf allen Karten mit Wasser
// Aufruf (im Ordner tests):  node wasser-test.mjs   (etwa eine halbe Minute)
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
  const fehler = [], ctx = await browser.newContext({ ...sicht, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang: 'de', lsel: 1, mus: 0, sfx: 0, vib: 0, wx: 1, fast: 2, pcv: 1, ...opt }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms);
  await vor(500); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`); await vor(1000);
  await ev("S.flags.planTipp=1;onEnter=async()=>{};onStep=async()=>{};busy=true;stack.length=0;UI.innerHTML='';0");
  const da = (k, x, y, clk = 20, w = 'klar') => ev(`S.map='${k}';S.clk=${clk};S.flags.wetter='${w}';WE.ort=null;LI.stufe=2;WX.cap=1;placePlayer(${x},${y});0`);
  // Jede Karte einmal, am Tag, in der Nacht und bei Regen
  const orte = await ev('Object.keys(MAPS)'), nass = [];
  for (const k of orte) {
    const [w, h, b] = JSON.parse(await ev(`{const L=landBild('${k}'),i=[...L.nass][L.nass.size>>1];JSON.stringify([i%L.mw|0,i/L.mw|0,L.nass.size])}`)); if (b) nass.push(k);
    for (const [clk, wx] of b ? [[20, 'klar'], [300, 'klar'], [150, 'regen']] : [[20, 'regen']]) { const v = fehler.length; await da(k, b ? w : 5, b ? h : 5, clk, wx); await vor(120); if (fehler.length > v) soll(false, `${name}: ${k} ${clk} ${wx} ${fehler[v]}`); }
  }
  soll(nass.length > 8 && !fehler.length, `${name}: ${orte.length} Karten ohne Fehler, ${nass.length} mit Wasser`);
  // Brandung: läuft auf den Sand und zieht sich wieder zurück
  await da('bucht', 18, 10); const hub = []; for (let i = 0; i < 28; i++) { await vor(250); hub.push(await ev("(()=>{const L=WS.karte;let n=0;for(let y=0;y<L.h;y+=3)for(let x=200;x<L.w;x+=2)if(L.ws.sand[y*L.w+x]>0&&wsNass(x,y))n++;return n})()")); }
  soll(Math.max(...hub) > 60 && Math.min(...hub) < Math.max(...hub) * .6, `${name}: Wellen kommen und gehen (${Math.min(...hub)} bis ${Math.max(...hub)} nasse Punkte)`);
  soll(await ev("(()=>{const r=MAPS.bucht.rows,L=landBild('bucht');for(const i of L.ws.I)if(!'s~wpbë,.T'.includes(r[(i/L.w|0)>>4][(i%L.w)>>4]))return false;return true})()"), `${name}: die Brandung bleibt am Strand`);
  // Laufen: Pfütze, trockener Weg, Sand
  const lauf = async (k, x, y, taste, ms) => { await da(k, x, y); await ev('busy=false;WS.tropfen=[];WS.ringe=[];WS.spuren=[];0'); await vor(60); await page.keyboard.down(taste); let t = 0, r = 0; for (let i = 0; i < ms / 50; i++) { await vor(50); t = Math.max(t, await ev('WS.tropfen.length')); r = Math.max(r, await ev('WS.ringe.filter(r=>r.p).length')); } await page.keyboard.up(taste); const s = await ev('WS.spuren.length'); await ev('busy=true;0'); return [t, r, s]; };
  const trocken = await lauf('feld', 8, 8, 'ArrowRight', 1500); soll(!trocken[0] && !trocken[2], `${name}: trockener Weg, keine Spritzer`);
  await ev('window.__z=weZiel;weZiel=k=>({...__z(k),nass:1});0'); const pf = await lauf('feld', 8, 8, 'ArrowRight', 1500); soll(pf[0] > 4 && pf[1] > 0, `${name}: durch die Pfütze spritzt es (${pf[0]} Tropfen, ${pf[1]} Ringe)`); await ev('weZiel=__z;0');
  const sp = await lauf('bucht', 17, 15, 'ArrowUp', 1200); soll(sp[2] > 4, `${name}: ${sp[2]} Fußspuren im Sand`); await vor(9500); soll(!(await ev('WS.spuren.length')), `${name}: die Spuren vergehen`);
  // Spiegelbild: Wasser unter der Figur sieht anders aus, wenn sie da steht
  if (opt.licht) { await da('feld', 13, 11); await vor(200); soll(await ev("WS.alt.length>0&&WS.alt.some(e=>Math.abs(e.x-13*16)<8)"), `${name}: Kael spiegelt sich im Teich`); }
  // Zeit je Bild, ohne Grafikkarte gemessen
  for (const [k, x, y] of [['bucht', 19, 9], ['feld', 14, 9]]) { await da(k, x, y, 20, 'regen'); await vor(500); console.log('  ', name, k, 'Millisekunden je Bild:', await page.evaluate(() => { const o = document.createElement('iframe'); document.body.append(o); const p = o.contentWindow.performance, a = p.now(); for (let i = 0; i < 60; i++) window.__ev('drawWalk();0'); const r = ((p.now() - a) / 60).toFixed(1); o.remove(); return r; })); }
  // Der Spielstand bleibt unberührt
  soll(await ev("!JSON.stringify(S).includes('spuren')&&!('ws' in S)"), `${name}: nichts davon steht im Spielstand`);
  soll(!fehler.length, `${name}: ohne Fehler ${fehler.slice(0, 2).join(' | ')}`); await ctx.close();
}
const HANDY = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
await Promise.all([['pc', { viewport: { width: 1400, height: 860 } }, { licht: 2 }], ['handy', HANDY, { licht: 1 }], ['einfach', HANDY, { licht: 0 }]].map(a => lauf(...a)));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
