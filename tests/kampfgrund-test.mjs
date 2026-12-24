// Test für die Kampfhintergründe (js/kampfgrund.js, js/kampforte.js): echter Kampf auf jeder Karte, Tag und Nacht, ohne Fehler, mit eigenem Bild
// Aufruf (im Ordner tests):  node kampfgrund-test.mjs [Ordner für Bilder]   (etwa eine Minute; die Uhr des Browsers wird vorgestellt)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..'), BILDER = process.argv[2];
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
if (BILDER) fs.mkdirSync(BILDER, { recursive: true });

async function lauf(name, sicht, wx) {
  const fehler = [], ctx = await browser.newContext({ ...sicht, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang: 'de', lsel: 1, fast: 2, mus: 0, sfx: 0, vib: 0, wx }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms);
  await vor(500); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`); await vor(1500);
  await ev("S.flags.planTipp=1;bossIntro=async()=>{};PC.grenze=2;fitFS();0");
  const karten = await ev('Object.keys(MAPS)'), falsch = await ev('Object.keys(MAPS).filter(k=>!KG_BILD[MAPS[k].bg]&&MAPS[k].bg)'), ohne = await ev('Object.keys(MAPS).filter(k=>!MAPS[k].bg)');
  soll(!falsch.length && !ohne.length, `${name}: jede der ${karten.length} Karten hat ein Bild${falsch.length || ohne.length ? ' – fehlt: ' + [...falsch, ...ohne] : ''}`);
  const faelle = []; for (const k of karten) { faelle.push([k, 0, '']); if (await ev(`OUTDOOR.has('${k}')`)) faelle.push([k, 1, '']); } faelle.push(['dorf', 0, 'leer'], ['dorf', 0, 'neu'], ['hoehle', 0, 'ohneSiegel']);
  for (const [k, nacht, art] of faelle) {
    const vorher = fehler.length;
    await ev(`{stack.length=0;UI.innerHTML='';S.map='${k}';S.clk=${nacht ? 300 : 0};S.flags.hirte=${art === 'leer' || art === 'neu' ? 1 : 0};S.flags.bes_dorf=${art === 'neu' ? 1 : 0};S.seal=${art === 'ohneSiegel' ? 0 : 1};busy=true;window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);
      for(const m of S.party)m.hp=stats(m).mhp;window.__fertig=0;battle(${nacht ? "['schatten','schatten']" : "(MAPS[S.map].enc||[['ritter','inquis']])[0]"},{safe:1}).then(()=>window.__fertig=1).catch(e=>{window.__fertig=1;console.error(e.stack)})}0`);
    for (let i = 0; i < 40 && !(await ev('!!B&&!!__los')); i++) await vor(200);
    await vor(600);
    if (BILDER) await page.locator('#cv').evaluate(c => c.closest('body') && 0).then(() => page.screenshot({ path: path.join(BILDER, `${name}-${k}${nacht ? '-nacht' : ''}${art ? '-' + art : ''}.png`) }));
    const q = await ev(`(()=>{const D=g.getImageData(0,0,cv.width,cv.height*17/24).data;let n=new Set();for(let i=0;i<D.length;i+=52)n.add(D[i]>>4<<8|D[i+1]>>4<<4|D[i+2]>>4);return n.size})()`);
    if (q < 12 || fehler.length > vorher) soll(false, `${name}: ${k}${nacht ? ' nachts' : ''} ${art} (${q} Farben) ${fehler.slice(vorher, vorher + 2).join(' | ')}`);
    await ev("for(const e of B.en){e.hp=1;e.d={...e.d}}for(const m of B.pa)m.st.atk=9999;chooseCmd=async()=>({type:'atk',t:B.en.find(e=>e.hp>0)});__los({type:'atk',t:B.en[0]});0");
    for (let i = 0; i < 60 && !(await ev('__fertig')); i++) { await vor(300); await page.keyboard.press('Enter'); }
    if (!(await ev('__fertig'))) { soll(false, `${name}: Kampf auf ${k} endet nicht`); break; }
  }
  soll(await ev('kgFertig.size') <= 6, `${name}: höchstens sechs Bilder bleiben im Speicher`);
  soll(!fehler.length, `${name}: ${faelle.length} Kämpfe ohne Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
const HANDY = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
await Promise.all([lauf('pc', { viewport: { width: 1000, height: 760 } }, 1), lauf('handy', HANDY, 0)]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
