// Test für den PC (js/pc.js): großes Bild, Schnelltasten, Tastenhinweise, Lichtstufe „Sehr schön", und dass am Handy alles beim Alten bleibt
// Aufruf (im Ordner tests):  node pc-test.mjs   (etwa eine Minute)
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

async function auf(name, sicht, opt = {}) {
  const fehler = [], ctx = await browser.newContext({ ...sicht, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { if (!localStorage.getItem('sonnensiegel-opt')) localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang: 'de', lsel: 1, mus: 0, sfx: 0, vib: 0, ...opt }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms), druck = async k => { await page.keyboard.press(k); await vor(300); };
  await vor(500); await druck('ArrowDown'); await druck('Enter');
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`); await vor(1500);
  await ev("S.flags.planTipp=1;onEnter=async()=>{};stack.length=0;UI.innerHTML='';busy=false;0"); await vor(300);
  return { page, ev, vor, druck, fehler, ctx };
}
const bild = p => p.page.evaluate(() => { const r = document.getElementById('screen').getBoundingClientRect(), z = e => e && getComputedStyle(e).display !== 'none'; return { w: r.width, h: r.height, x: r.left, y: r.top, iw: innerWidth, ih: innerHeight, pad: z(document.querySelector('.pad')), kopf: z(document.querySelector('header')), hinweis: z(document.getElementById('tasten')), text: document.getElementById('tasten').innerText.replace(/\s+/g, ' ') }; });

async function pc() {
  const p = await auf('PC', { viewport: { width: 1920, height: 950 } }, { licht: 1, fsm: 0 }), { ev, vor, druck } = p;
  let b = await bild(p);
  soll(b.h >= 918 && Math.abs(b.w / b.h - 440 / 240) < .01 && !b.pad && !b.kopf, `PC: Bild ${b.w.toFixed(0)}x${b.h.toFixed(0)} füllt die Höhe im Breitbild, keine Handytasten`);
  soll(await ev('OPT.licht===2&&OPT.fsm===1&&PC.k===4&&cv.width===1760&&W===440'), 'PC: alte Einstellungen werden einmal auf „Sehr schön" und „Fenster füllen" gestellt');
  soll(b.hinweis && b.text.includes('Menü') && b.text.includes('Steuerung'), `PC: Hinweise: ${b.text}`);
  // Schnelltasten: öffnen und mit derselben Taste schließen
  for (const [k, w] of [['i', ''], ['r', 'ausrüsten'], ['t', ''], ['g', 'Kael'], ['n', ''], ['b', ''], ['h', 'Schnelltasten'], ['m', 'Schließen'], ['k', '']]) {
    await druck(k); const auf_ = await ev('stack.length>0&&busy'), t = await ev('UI.innerText'); await druck(k);
    soll(auf_ && t.includes(w) && await ev('stack.length===0&&!busy'), `PC: Taste ${k.toUpperCase()} öffnet und schließt`);
  }
  await druck('m'); soll((await bild(p)).text === '↑↓Wählen EnterOK EscZurück' || (await bild(p)).text.includes('Zurück'), 'PC: Hinweise im Menü'); await p.page.mouse.click(960, 400, { button: 'right' }); await vor(300); soll(await ev('stack.length===0'), 'PC: rechte Maustaste geht zurück');
  await p.page.click('#tasten [data-a=menu]'); await vor(300); soll(await ev('stack.length>0'), 'PC: Klick auf einen Hinweis wirkt'); await druck('Escape');
  await ev('S.rb=1;0'); await druck('i'); soll(await ev('stack.length===0'), 'PC: in einer Erinnerung bleiben die Schnelltasten zu'); await ev('S.rb=0;0');
  await ev("S.map='stadt';placePlayer(12,12);{const e=ents().find(e=>e.look&&e.talk&&!e.foe);placePlayer(e.x,e.y+1);S.dir=0}0"); await vor(400); soll((await bild(p)).text.includes('Sprechen'), 'PC: vor einer Figur steht „Sprechen"');
  // Gespräch: Halten geht nur einen Schritt weiter, jeder neue Druck einen
  for (const [taste, name] of [['Space', 'Leertaste'], ['Enter', 'Enter'], ['Escape', 'Esc']]) {
    await ev("window.__n=0;run(async()=>{for(let i=0;i<4;i++){await say('Lyra','Satz '+i);window.__n++}});0"); await vor(3000);
    for (let i = 0; i < 25; i++) { await p.page.keyboard.down(taste); await vor(100); } const nHalt = await ev('__n'); await p.page.keyboard.up(taste); await vor(2000);
    for (let i = 0; i < 12 && await ev('__n') < 4; i++) { await p.page.keyboard.press(taste); await vor(2000); }
    soll(nHalt === 1 && await ev('__n===4&&!busy'), `PC: ${name} halten geht nur einen Satz weiter (${nHalt}), einzeln drücken bis zum Ende`);
  }
  await ev("S.map='stadt';placePlayer(12,12);0"); const x0 = await ev('S.x+S.y*100'); for (let i = 0; i < 8; i++) { await p.page.keyboard.down('ArrowDown'); await vor(100); } await p.page.keyboard.up('ArrowDown'); await vor(300); soll(await ev('S.x+S.y*100') !== x0, 'PC: Laufen mit gehaltener Taste geht weiter');
  // Zuschneide-Effekt der Ultimates auf der feinen Zeichenfläche, danach Kampf und Tempo
  await ev("busy=true;battle(['bandit','banditin']);0"); for (let i = 0; i < 20; i++) await vor(200);
  soll(await ev("mode==='battle'") && (await bild(p)).text.includes('Tempo'), 'PC: Kampf mit Tempo-Hinweis');
  await ev("ulSpalt(160,90,.4,20,900,'#ffd060');0"); await vor(400); soll(await ev('(()=>{const n=(x,y)=>{const d=g.getImageData(x,y,1,1).data;return d[0]+d[1]+d[2]>0};return n(1720,40)&&n(1500,600)&&n(60,60)})()'), 'PC: Bildriss füllt das ganze Bild');
  await breit(p);
  await ev("B=null;stack.length=0;UI.innerHTML='';mode='walk';busy=false;fade=0;0"); await vor(100);
  // Bildgröße und Hinweise umstellen, kleines Fenster
  await ev('OPT.fsm=0;fitFS();0'); b = await bild(p); soll(b.h === 720 && b.w === 1320, `PC: „Ganze Pixel" ergibt ${b.w}x${b.h}`);
  await ev('OPT.fsm=1;OPT.tast=0;fitFS();0'); await vor(300); b = await bild(p); soll(b.h === 950 && !b.hinweis, 'PC: ohne Hinweise nutzt das Bild die ganze Höhe');
  await ev('OPT.licht=1;OPT.fsm=0;fitFS();0'); await vor(100); soll(await ev('PC.k===1&&cv.width===440'), 'PC: „Schön" mit ganzen Pixeln malt wie früher');
  await ev('OPT.licht=2;OPT.fsm=1;OPT.tast=1;PC.grenze=9;fitFS();PC.avg=40;0'); await vor(100); soll(await ev('PC.k<=2'), 'PC: bei Ruckeln wird das Bild von selbst einfacher'); await ev('PC.grenze=9;PC.avg=16;fitFS();0');
  await p.page.setViewportSize({ width: 800, height: 600 }); await vor(200); b = await bild(p); soll(b.x >= 0 && b.y >= 0 && b.x + b.w <= 800.5 && b.y + b.h <= 600, 'PC: kleines Fenster passt');
  // Englisch
  await ev("OPT.lang='en';I18N_C.clear();trAll();0"); await vor(300); await druck('h'); const en = await ev("UI.innerText+' '+document.getElementById('tasten').innerText"); soll(!/Taste|Zurück|Weiter|Gruppe|Laufen|Leertaste|Kampf/.test(en) && en.includes('Shortcuts'), 'PC: Englisch ohne deutsche Reste'); await druck('h');
  soll(!p.fehler.length, 'PC: keine Fehler ' + p.fehler.slice(0, 2).join(' | ')); await p.ctx.close();
}
// Breitbild: Kampf und Karten füllen das Bild bis zum Rand, die Plätze im Kampf bleiben, Größe ändern mitten im Kampf stört nicht
const RAND = "(()=>{const n=(x,y)=>{const d=g.getImageData(x*PC.k,y*PC.k,PC.k*4,PC.k*4).data;let m=0;for(let i=0;i<d.length;i+=4)m=Math.max(m,d[i]+d[i+1]+d[i+2]);return m>12};let v=0;for(let y=20;y<170;y+=10)v+=(n(1,y)?1:0)+(n(PC.breit-6,y)?1:0);return v})()";
async function breit(p) {
  const { ev, vor } = p;
  soll(await ev('W===320&&pcRand()===60'), 'Breitbild: im Kampf bleiben die Plätze gleich');
  const leer = []; for (const bg of await ev('Object.keys(LI_KAMPF)')) { await ev(`S.map='stadt';MAPS.stadt.bg='${bg}';0`); await vor(50); const v = await ev(RAND); if (v < 24) leer.push(bg + ':' + v); }
  soll(!leer.length, 'Breitbild: alle Kampfhintergründe reichen bis zum Rand ' + leer.join(' '));
  await p.page.setViewportSize({ width: 1000, height: 780 }); await vor(200); soll(await ev('W===320&&PC.breit===320&&cv.width===320*PC.k&&!!B'), 'Breitbild: schmales Fenster mitten im Kampf');
  await p.page.setViewportSize({ width: 1920, height: 950 }); await vor(200); soll(await ev('W===320&&PC.breit===440'), 'Breitbild: und zurück');
  await ev("B=null;stack.length=0;UI.innerHTML='';mode='walk';busy=false;fade=0;0"); await vor(100); soll(await ev('W===440'), 'Breitbild: nach dem Kampf wieder die breite Karte');
  const eng = await ev("Object.keys(MAPS).filter(k=>MAPS[k].rows[0].length*16<440)"), schlecht_ = [];
  for (const m of eng) { await ev(`S.map='${m}';placePlayer(MAPS['${m}'].rows[0].length>>1,MAPS['${m}'].rows.length>>1);0`); await vor(60); if (!(await ev("mode==='walk'&&S.map==='" + m + "'"))) schlecht_.push(m); }
  soll(eng.length > 0 && !schlecht_.length && !p.fehler.length, `Breitbild: ${eng.length} schmale Karten ohne Fehler ${schlecht_.join(' ')}`);
  await ev("S.map='stadt';placePlayer(12,12);0"); await vor(100);
}
async function handy() {
  for (const [name, vp] of [['Handy hoch', { width: 390, height: 844 }], ['Handy quer', { width: 844, height: 390 }]]) {
    const p = await auf(name, { viewport: vp, isMobile: true, hasTouch: true }), b = await bild(p);
    soll(b.pad && !b.hinweis && await p.ev('!PC.an&&cv.width===320&&W===320&&!licht2()&&OPT.licht===1&&!document.body.classList.contains("pc")'), `${name}: Tasten da, alles wie vorher (${b.w.toFixed(0)}x${b.h.toFixed(0)})`);
    await p.ev('optMenu();0'); await p.vor(200); soll(!(await p.ev('UI.innerText')).match(/Bildgröße|Tastenhinweise/), `${name}: keine PC-Punkte in den Einstellungen`);
    soll(!p.fehler.length, `${name}: keine Fehler ` + p.fehler.slice(0, 2).join(' | ')); await p.ctx.close();
  }
}
await Promise.all([pc(), handy()]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
