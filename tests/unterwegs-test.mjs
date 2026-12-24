// Test für die Gespräche unterwegs (js/unterwegs.js)
// Aufruf (im Ordner tests):  node unterwegs-test.mjs   (Bilder landen in tests/ergebnis)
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


const lauf = async (lang, viewport, fem) => {
  const N = lang + (fem ? '/Kaela' : '');
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: lang === 'en', serviceWorkers: 'block' });
  // Alter Spielstand: kennt weder S.uw noch die neue Einstellung
  await ctx.addInitScript(([l, s, w]) => {
    if (localStorage.getItem('sonnensiegel-v1')) return;
    const st = JSON.parse(s); if (w) st.fem = 1;
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', JSON.stringify(st));
  }, [lang, STAND, fem]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c), ok = (b, t) => soll(b, `${N}: ${t}`);
  page.on('pageerror', e => fehler.push(N + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fehler.push(N + ': ' + m.text().slice(0, 300)); });
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `unterwegs-${name}-${lang}${fem ? '-kaela' : ''}.png`) });
  const taste = async (k, ms = 200) => { await page.keyboard.press(k); await sleep(ms); };
  const frei = "mode==='walk'&&!busy&&!stack.length&&fade<.05";
  const warte = async (c, n = 80) => { for (let i = 0; i < n; i++) { if (await ev(`!!(${c})`)) return true; await sleep(100); } return false; };
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  await warte("mode==='title'&&stack.length>0"); await taste('ArrowDown'); await taste('Enter', 700);
  for (let i = 0; i < 80 && !await ev(frei); i++) { if (await ev('stack.length>0')) await taste('Enter'); await sleep(100); }
  ok(await ev(frei), 'alter Spielstand lädt'); ok(await ev('OPT.uw===1'), 'Gespräche sind von Anfang an eingeschaltet');

  // Schritte ohne Laufweg und ohne Zufallskämpfe
  await ev(`window.schritte=async n=>{for(let i=0;i<n;i++){S.steps=0;S.nwS=0;await onStep()}};0`);
  await ev(`(()=>{S.map='burg';placePlayer(13,9);S.clk=10;return 1})()`);
  await page.evaluate(() => window.schritte(45)); ok(!await ev('!!UW.r'), 'in den ersten 45 Schritten bleibt es ruhig');
  await page.evaluate(() => window.schritte(12)); ok(await ev('!!UW.r'), 'danach beginnt ein Gespräch');
  const erst = await ev('UW.r&&UW.r.id'); console.log('      zuerst:', erst);
  ok(await warte("UW.el&&UW.el.classList.contains('an')"), 'die Blase erscheint'); await sleep(250); await bild('burg');
  // Weiterlaufen ist möglich
  const x0 = await ev('S.x+","+S.y'); await page.keyboard.down('ArrowLeft'); await sleep(500); await page.keyboard.up('ArrowLeft'); await sleep(200);
  ok(await ev('S.x+","+S.y') !== x0, 'Kael läuft beim Reden weiter');
  // Menü: Pause, danach geht es weiter
  await warte(frei); await taste('Escape', 400); const r1 = await ev('UW.rest');
  ok(await ev("!UW.el.classList.contains('an')"), 'im Menü ist die Blase weg'); await sleep(400); ok(await ev('UW.rest') === r1, 'im Menü läuft keine Zeit ab');
  await taste('Escape', 300); ok(await warte("UW.r&&UW.el.classList.contains('an')"), 'nach dem Menü geht es weiter');
  // Kampf: Pause, danach geht es weiter
  await ev("(()=>{run(()=>battle(['schleim']));return 1})()"); await warte("mode==='battle'"); await sleep(400);
  ok(await ev("!UW.el.classList.contains('an')&&!!UW.r"), 'im Kampf wartet das Gespräch'); await bild('kampf');
  for (let i = 0; i < 200 && await ev("mode!=='walk'"); i++) { await ev("(()=>{if(B)for(const e of B.en)e.hp=Math.min(e.hp,1);return 1})()"); await taste('Enter', 90); }
  for (let i = 0; i < 60 && !await ev(frei); i++) await taste('Enter', 150);
  ok(await warte("UW.r&&UW.el.classList.contains('an')"), 'nach dem Kampf geht es weiter');
  ok(await warte('!UW.r', 200), 'das Gespräch endet von selbst'); ok(await ev(`S.uw.g['${erst}']===1&&S.uw.n<5`), 'es ist als gehört gemerkt');
  // Speichern und laden
  await ev('(()=>{save();return 1})()'); ok(await ev(`JSON.parse(localStorage.getItem('sonnensiegel-v1')).uw.g['${erst}']===1`), 'das bleibt im Spielstand');
  // Neueste Tat zuerst
  await ev("(()=>{S.flags.kasse=1;S.uw.n=60;return 1})()"); await page.evaluate(() => window.schritte(15));
  ok(await ev("UW.r&&UW.r.id==='kasse'"), 'die neueste Tat kommt zuerst dran'); await ev('(()=>{uwEnde();return 1})()');
  // Ausgeschaltet
  await ev("(()=>{OPT.uw=0;S.uw.n=300;return 1})()"); await page.evaluate(() => window.schritte(5)); ok(!await ev('!!UW.r'), 'ausgeschaltet redet keiner'); await ev('(()=>{OPT.uw=1;return 1})()');
  // Wer fort ist, redet nicht; nach dem Austritt schweigen Kael und Cassian zum Glauben
  ok(await ev("(()=>{const p=S.party;S.party=p.filter(m=>m.id!=='brann');const a=UW_REDEN.filter(uwPasst).every(r=>!r.ids.includes('brann'));S.party=p;return a})()"), 'ohne Brann kein Gespräch mit Brann');
  ok(await ev("(()=>{const b=S.flags.bund;S.flags.bund='kreis';const a=UW_REDEN.filter(uwPasst).every(r=>r.frei||!r.ids.includes('cassian'));S.flags.bund=b;return a})()"), 'nach dem Austritt nur passende Gespräche');
  // Jede Zeile einmal anzeigen: passt sie ins Bild, ist sie übersetzt?
  const alle = await ev(`(()=>{const P0=S.party,aus=[];
    S.party=['kael','lyra','brann','cassian','wolf','ivette','sigrun','morla','serana','tarek'].map(i=>P0.find(m=>m.id===i)||mkMember(i));
    const sch=document.getElementById('screen').getBoundingClientRect();
    for(const r of UW_REDEN)for(let i=0;i<r.z.length;i++){UW.r=r;UW.st=S;UW.i=i;uwZeile();const b=UW.el.getBoundingClientRect(),t=UW.el.querySelector('p').textContent;
      if(b.height>sch.height*.3||b.left<sch.left||b.right>sch.right||UW.el.scrollWidth>UW.el.clientWidth+1)aus.push('zu groß: '+t);
      if(/[{}|]/.test(t)||OPT.lang==='en'&&t===gG(r.z[i][1])||S.fem&&/Kael(?!a)/.test(t))aus.push('Text: '+t)}
    uwEnde();S.party=P0;return aus.concat(new Set(UW_REDEN.map(r=>r.id)).size===UW_REDEN.length?[]:['id doppelt'])})()`);
  ok(!alle.length, 'alle Zeilen passen und sind übersetzt ' + alle.join(' | '));
  // Oben im Bild rückt die Blase nach unten; dazu ein Bild vor dem Pass
  await ev("(()=>{S.map='pass';placePlayer(12,3);S.flags.pass=1;UW.r=null;uwStart(UW_REDEN.find(r=>r.id==='kalt'));return 1})()"); await sleep(700);
  ok(await ev("UW.el.classList.contains('unten')&&UW.el.classList.contains('an')"), 'steht Kael oben, ist die Blase unten'); await bild('pass');
  // Laden mitten im Gespräch bricht es ab
  await ev("(()=>{S=fixState(JSON.parse(localStorage.getItem('sonnensiegel-v1')));placePlayer(S.x,S.y);return 1})()"); await sleep(300); ok(!await ev('!!UW.r'), 'beim Laden endet das Gespräch');
  // Einstellung im Menü
  await ev('(()=>{run(optMenu);return 1})()'); await sleep(400);
  ok((await ev('UI.textContent')).includes(lang === 'de' ? 'Gespräche unterwegs' : 'Talk on the road'), 'Schalter in den Einstellungen');
  await ctx.close();
};
await Promise.all([lauf('de', { width: 1000, height: 800 }), lauf('en', { width: 390, height: 844 }, 1)]);
await browser.close(); server.close();
console.log(fehler.length ? `\n${fehler.length} Fehler:\n` + fehler.join('\n') : `\nAlles in Ordnung (${n} Prüfungen).`);
process.exit(fehler.length ? 1 : 0);
