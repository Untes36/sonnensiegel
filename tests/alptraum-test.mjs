// Test für den Schwierigkeitsgrad Alptraum: neues Spiel, alter Spielstand, Speichern, Kampf, Erfolge
// Aufruf (im Ordner tests):  node alptraum-test.mjs   (Bilder landen in tests/ergebnis)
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


const stand = fem => { const o = JSON.parse(STAND); if (fem) { o.fem = 1; o.party.find(m => m.id === 'kael').n = 'Kaela'; } return JSON.stringify(o); };
await Promise.all([['de', { viewport: { width: 1000, height: 800 } }], ['en', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]].map(async ([lang, geraet]) => {
  const DE = lang === 'de', NAME = DE ? 'Alptraum' : 'Nightmare';
  const seite = async stand => {
    const ctx = await browser.newContext({ ...geraet, deviceScaleFactor: 2, serviceWorkers: 'block' });
    await ctx.addInitScript(([l, s]) => {
      if (localStorage.getItem('sonnensiegel-opt')) return;// nach dem Neuladen nichts überschreiben
      localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
      localStorage.setItem('sonnensiegel-mute', '1'); if (s) localStorage.setItem('sonnensiegel-v1', s);
    }, [lang, stand]);
    const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c);
    page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
    page.on('console', m => m.type() === 'error' && fehler.push(lang + ' Konsole: ' + m.text().slice(0, 300)));
    const auf = async () => { await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await sleep(700); };
    await auf();
    const taste = async (...t) => { for (const k of t) { await page.keyboard.press(k); await sleep(300); } };
    return { ctx, page, ev, taste, auf, text: () => page.locator('body').innerText(), bild: name => page.screenshot({ path: path.join(OUT, `alptraum-${name}-${lang}.png`) }) };
  };
  const warte = async (ev, c, s = 12) => { for (let i = 0; i < s * 5; i++) { if (await ev(c)) return true; await sleep(200); } return false; };

  // Neues Spiel über das Titelmenü
  const a = await seite(null);
  await a.taste('Enter', 'Enter');
  soll((await a.text()).includes(NAME), lang + ': Alptraum steht in der Auswahl'); await a.bild('auswahl');
  await a.taste('ArrowDown', 'ArrowDown', 'Enter');
  soll(await warte(a.ev, '!!S&&S.diff===3'), lang + ': neues Spiel startet auf Alptraum');
  await a.ctx.close();

  // Alter Spielstand: bleibt, wie er war, lässt sich umstellen und merkt es sich
  const b = await seite(STAND), weiter = async () => { await b.taste('ArrowDown', 'Enter'); return warte(b.ev, "mode==='walk'&&!!S"); };
  soll(await weiter(), lang + ': alter Spielstand lädt');
  const alt = JSON.parse(STAND).diff; soll(await b.ev('S.diff') === (alt ?? await b.ev('S.diff')) && await b.ev('S.diff!==3'), lang + ': alter Spielstand behält seine Schwierigkeit');
  const werte = d => b.ev(`(()=>{const m=S.diff;S.diff=${d};const e=mkEnemy('ritter',0,1);S.diff=m;return [e.mhp,e.st.atk,e.lv]})()`);
  const w = []; for (const d of [0, 1, 2, 3]) w.push(await werte(d));
  soll([1, 2, 3].every(i => w[i][0] > w[i - 1][0] && w[i][1] > w[i - 1][1]), lang + ': jede Stufe stärker als die davor: ' + JSON.stringify(w));
  await b.ev("stack.length=0;UI.innerHTML='';busy=false;optMenu();0"); await sleep(500);
  const vor = await b.ev('S.diff'), platz = i => b.ev(`JSON.parse(localStorage.getItem(SVK(${i})))`), autoVor = await platz(0);
  // die Zeile Schwierigkeit suchen und nach rechts bis Alptraum schalten
  for (let i = 0; i < 25 && !/Schwierigkeit|Difficulty/.test(await b.page.locator('.menu button.on').last().innerText()); i++) await b.taste('ArrowDown');
  for (let i = vor; i < 3; i++) await b.taste('ArrowRight');
  soll(await b.ev('S.diff') === 3 && (await b.text()).includes(NAME), lang + ': in den Einstellungen umstellbar'); await sleep(3500); await b.bild('einstellungen');
  // Ohne erneutes Speichern neu laden: die Umstellung bleibt, der übrige Stand auch
  const auto = await platz(0);
  soll(autoVor.diff !== 3 && JSON.stringify(auto) === JSON.stringify({ ...autoVor, diff: 3 }), lang + ': Umstellung steht im Spielstand, sonst ist nichts verändert');
  await b.auf(); await weiter(); soll(await b.ev('S.diff') === 3, lang + ': nach dem Neuladen ohne Speichern noch Alptraum');
  // Feste Plätze: der eigene zieht mit, ein fremder Durchgang nicht, ein neues Spiel fasst keinen an
  await b.ev("localStorage.setItem(SVK(2),JSON.stringify({...S,diff:0}));saveSlot(1);setDiff(2);0");
  soll((await platz(0)).diff === 2 && (await platz(1)).diff === 2 && (await platz(2)).diff === 0, lang + ': nur die Plätze dieses Durchgangs ziehen mit');
  await b.ev("window.__s=S;S=newState();setDiff(0);S=window.__s;0"); soll((await platz(0)).diff === 2 && (await platz(1)).diff === 2, lang + ': neues Spiel ändert keinen fremden Stand');
  await b.ev("S=fixState(rdSave(SVK(2)));setDiff(3);0"); soll((await platz(2)).diff === 3 && (await platz(0)).diff === 2, lang + ': geladener Platz zieht mit, der automatische nicht');
  await b.ev("localStorage.removeItem(SVK(1));localStorage.removeItem(SVK(2));stack.length=0;UI.innerHTML='';busy=false;save();0");
  await b.auf(); await weiter(); soll(await b.ev('S.diff') === 3, lang + ': nach Speichern und Laden noch Alptraum');

  // Ein echter Bosskampf mit Bildern, danach Erfolge
  await b.ev("stack.length=0;UI.innerHTML='';busy=true;S.flags.planTipp=1;for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}window.__k=0;window.__auto=chooseCmd;chooseCmd=async m=>autoCmd(m);battle(['hexe'],{boss:1,safe:1}).then(r=>window.__k=r,e=>window.__k='Fehler '+e.stack);0");
  soll(await warte(b.ev, '!!B&&B.en.length>0&&B.runde>=1', 30), lang + ': Kampf beginnt'); await sleep(1500); await b.bild('kampf');
  let erg = 0, plan = false, t0 = Date.now(); while (Date.now() - t0 < 60000 && !(erg = await b.ev('window.__k'))) { plan = plan || await b.ev('!!B&&B.en.some(e=>e.plan)'); if (await b.ev('!!B&&B.runde>12')) await b.ev('for(const e of B.en)e.hp=Math.min(e.hp,1);0'); await b.page.keyboard.press('Enter'); await sleep(150); }
  soll(['win', 'lose'].includes(erg), lang + ': Kampf läuft bis zum Ende: ' + erg); soll(plan, lang + ': Boss kündigt starke Angriffe an');
  await b.ev("stack.length=0;UI.innerHTML='';busy=false;mode='walk';abspann=async()=>{};window.__e=endCard('Das Licht','Test','Test','licht');0"); await sleep(800);
  soll(await b.ev('!!S.flags.hardEnd&&!!S.flags.alpEnd'), lang + ': Ende auf Alptraum zählt auch für Schwer');
  soll(await b.ev("(meta().ach||[]).includes('alptraum')&&(meta().ach||[]).includes('schwer')"), lang + ': beide Erfolge vergeben');
  soll(await b.ev('mkCarry().diff') === 3, lang + ': Neues Spiel+ übernimmt Alptraum');
  if (!DE) { const h = await b.ev('ACH.filter(a=>a.id==="alptraum").map(a=>tr(a.n)+tr(a.d)).join()+tr("gnadenlos")'); soll(!/Hellwach|Alptraum|gnadenlos/.test(h), 'en: Texte übersetzt'); }
  await b.ctx.close();
}));
await browser.close(); server.close();
console.log(`${n} Prüfungen, ${fehler.length} Fehler`); fehler.forEach(f => console.log('  -', f)); process.exit(fehler.length ? 1 : 0);
