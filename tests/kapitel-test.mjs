// Test für die Kapitelanzeige (js/kapitel.js): Zeile auf der Karte, Kasten im Menü, Titelkarten, alter Spielstand
// Aufruf (im Ordner tests):  node kapitel-test.mjs   (etwa eine Minute). Bilder landen in tests/ergebnis/
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..'), OUT = path.join(HIER, 'ergebnis');
fs.mkdirSync(OUT, { recursive: true });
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
const sleep = ms => new Promise(r => setTimeout(r, ms));
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };

await Promise.all([['de', { viewport: { width: 1600, height: 900 } }], ['en', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }]].map(async ([lang, sicht]) => {
  const de = lang === 'de', K = (n, name) => `${de ? 'Kapitel' : 'Chapter'} ${n} · ${name}`, von = n => de ? `Kapitel ${n} von 10` : `Chapter ${n} of 10`;
  const ctx = await browser.newContext({ ...sicht, serviceWorkers: 'block' }), page = await ctx.newPage(), fehler = [];
  page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300)));
  await ctx.addInitScript(([l, s]) => {
    if (localStorage.getItem('sonnensiegel-v1')) return;
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, licht: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, STAND]);
  const ev = c => page.evaluate(c => window.__ev(c), c);
  const warte = async (c, ms = 12000) => { for (let t = 0; t < ms; t += 50) { if (await ev(c)) return true; await sleep(50); } return false; };
  const bild = n => page.locator('#screen').screenshot({ path: path.join(OUT, `kapitel-${n}-${lang}.png`) });
  const chip = () => ev("GCel?[GCel.dataset.kap||'',GCel.textContent,GCel.style.opacity].join('|'):''");
  const frei = "mode==='walk'&&!busy&&!stack.length&&fade===0", karte = "!!UI.querySelector('.ttk')&&fade===1";
  const start = async () => {
    await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
    await warte("mode==='title'&&stack.length>0"); await sleep(300); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await warte("mode==='walk'&&!!S");
    await ev("window.__onEnter=onEnter;onEnter=async()=>{};S.flags.planTipp=1;0");
  };
  await start(); soll(await warte(frei), lang + ': alter Spielstand lädt'); await sleep(1500);
  const n0 = await ev('kapStand().nr');
  soll(await ev(`!UI.querySelector('.ttk')&&!S.kapNeu`), lang + ': alter Spielstand zeigt keine Titelkarte');
  let c = await chip(); soll(c.startsWith(`${de ? 'Kapitel' : 'Chapter'} ${n0} · `) && c.endsWith('|1'), `${lang}: Zeile auf der Karte „${c}“`); await bild('karte');
  await ev('OPT.guide=0;0'); await sleep(300); c = await chip(); soll(/ \d · [^|]+\|\|1$/.test(c), `${lang}: ohne Zielhilfe bleibt nur das Kapitel „${c}“`); await ev('OPT.guide=1;0');
  await page.keyboard.press('Escape'); await sleep(500); await bild('menue');
  soll((await ev("UI.querySelector('.kapm').innerText")).startsWith(K(n0, '')), lang + ': Kasten im Menü');
  soll(await ev("(()=>{const l=UI.querySelector('.gml').getBoundingClientRect(),q=document.getElementById('screen').getBoundingClientRect();return l.bottom<=q.bottom+1&&[...UI.querySelectorAll('.gml>.box')].every(b=>b.getBoundingClientRect().bottom<=q.bottom&&b.scrollHeight<=b.clientHeight+2)})()"), lang + ': Menü passt ins Bild, nichts abgeschnitten');
  const voll = await ev("S.party.length"); await page.keyboard.press('Escape'); await sleep(300);
  await ev("S.partyMerk=S.party;S.party=[...S.party,...['serana','cassian','ivette','lyra'].filter(i=>!has(i)).map(i=>mkMember(i))].slice(0,6);0");
  await page.keyboard.press('Escape'); await sleep(500); await bild('menue-voll');
  soll(await ev("(()=>{const q=document.getElementById('screen').getBoundingClientRect();return[...UI.querySelectorAll('.gml>.box')].every(b=>b.getBoundingClientRect().bottom<=q.bottom&&b.scrollHeight<=b.clientHeight+2)})()"), `${lang}: Menü passt auch mit 6 statt ${voll} Gefährten`);
  await ev("UI.querySelector('.goalm span').textContent=gT('Die drei Grenzgebiete säubern (0/3) – die Möwenbucht im Osten von Weidenau');0"); await sleep(100); await bild('menue-langes-ziel');
  soll(await ev("[...UI.querySelectorAll('.gml>.box')].every(b=>b.scrollHeight<=b.clientHeight+2)"), lang + ': Menü passt auch mit einem langen Ziel');
  await page.keyboard.press('Escape'); await sleep(300); await ev('S.party=S.partyMerk;delete S.partyMerk;0');

  // Jeder Kapitelwechsel bringt genau eine Karte
  await ev("delete S.flags.au;delete S.flags.auEnde;0");
  for (const [chap, nr] of [[2, 2], [3, 3], [4, 5]]) {
    await ev(`S.chap=${chap};S.kapNeu=1;0`);
    soll(await warte(karte), `${lang}: Titelkarte ${nr}`); const t = await ev("UI.querySelector('.ttk').innerText"); soll(t.includes(von(nr)), `${lang}: „${t.replace(/\n+/g, ' / ')}“`);
    if (!de) soll(!/[äöüß]|Kapitel/.test(t), 'en: Karte ist englisch');
    if (nr === 3) await bild('titelkarte');
    const t0 = Date.now(); if (nr === 2) { await sleep(700); await page.keyboard.press('Enter'); }
    soll(await warte(frei), `${lang}: danach geht das Spiel weiter`); if (nr === 2) soll(Date.now() - t0 < 2600, lang + ': OK überspringt die Karte');
    await sleep(300); soll(await ev(`!UI.querySelector('.ttk')&&!S.kapNeu&&loadSave().chap===${chap}&&!loadSave().kapNeu`), `${lang}: Karte ${nr} kommt nur einmal und ist gespeichert`);
  }
  // Zwischenkapitel, Rückblende, Kapitel 4
  await ev("S.chap=3;S.kapNeu=1;S.tt=1;ttTitel().then(()=>{fade=0});0"); await warte(karte); soll((await ev("UI.querySelector('.ttk').innerText")).includes('Tarek'), lang + ': Titelkarte Zwischenkapitel'); await warte(frei); await sleep(300); soll(await ev("!UI.querySelector('.ttk')&&S.kapNeu===1"), lang + ': Kapitel 3 wartet, bis das Zwischenkapitel vorbei ist');
  soll((await ev('kapZeile()')).startsWith(de ? 'Zwischenkapitel · ' : 'Interlude · '), lang + ': Zeile im Zwischenkapitel'); await ev('S.tt=0;S.rb=1;0'); soll(await ev("kapZeile()===''"), lang + ': in einer Rückblende steht kein Kapitel'); await ev('S.rb=0;0'); soll(await warte(karte) && (await ev("UI.querySelector('.ttk').innerText")).includes(von(3)), lang + ': danach kommt Karte 3'); await warte(frei);
  await ev("auTitel().then(()=>{S.flags.au=1;fade=0});0"); await warte(karte); soll((await ev("UI.querySelector('.ttk').innerText")).includes(von(4)), lang + ': Titelkarte Kapitel 4'); await warte(frei); await sleep(400);
  soll(await ev("!UI.querySelector('.ttk')&&!S.kapNeu") && (await chip()).startsWith(K(4, '')), lang + ': Kapitel 4 kommt nicht doppelt');
  // Echte Szene: Der Weg in die alte Höhle beginnt Kapitel 5
  await ev("S.flags.auEnde=1;delete S.flags.hoehle;S.seal=false;S.map='hoehle';run(async()=>{await __onEnter()});0"); let h = false; for (let i = 0; i < 150 && !h; i++) { h = await ev(karte); if (!h) { await page.keyboard.press('Enter'); await sleep(100); } }
  soll(h && (await ev("UI.querySelector('.ttk').innerText")).includes(von(5)), lang + ': Betreten der Höhle zeigt Kapitel 5'); await warte(frei);
  // Neues Spiel: die Karte kommt nach dem Vorspann, vor der ersten Szene
  await ev("S=newState();intro();0"); let da = false; for (let i = 0; i < 120 && !da; i++) { da = await ev(karte); if (!da) { await page.keyboard.press('Enter'); await sleep(120); } }
  soll(da && (await ev("UI.querySelector('.ttk').innerText")).includes(von(1)), lang + ': neues Spiel zeigt Kapitel 1'); await sleep(200); await bild('neues-spiel');
  soll(!fehler.length, lang + ': keine Fehler ' + fehler.slice(0, 2).join(' | ')); await ctx.close();
}));
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
