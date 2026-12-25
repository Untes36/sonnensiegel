// Test für den Hinweis auf eine neue Version (js/update.js, sw.js): Knopf im Titelbild und auf der Karte, Speichern, Neuladen, offline
// Aufruf (im Ordner tests):  node update-test.mjs   (etwa eine Minute). Bilder landen in tests/ergebnis/
// Der Server hier tut so, als käme eine neue Version heraus: Er ersetzt die Nummer in index.html und sw.js.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..'), OUT = path.join(HIER, 'ergebnis');
fs.mkdirSync(OUT, { recursive: true });
const EINSTIEG = 'window.claude?.hot?.ready', STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
const ALT = +/\?v=(\d+)/.exec(fs.readFileSync(path.join(REPO, 'index.html'), 'utf8'))[1];
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });

await Promise.all([['de', { viewport: { width: 1600, height: 900 } }], ['en', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }]].map(async ([lang, sicht]) => {
  const de = lang === 'de', srv = { nr: ALT, seiteAlt: false };
  // Wie bei GitHub Pages darf der Browser alles zehn Minuten lang merken
  const server = http.createServer((q, r) => {
    const [pfad, frage] = q.url.split('?'); let p = decodeURIComponent(pfad); if (p === '/') p = '/index.html';
    const f = path.join(REPO, p); if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream', 'cache-control': 'max-age=600' });
    if (p === '/index.html' || p === '/sw.js') { const nr = srv.seiteAlt && !frage ? ALT : srv.nr; r.end(fs.readFileSync(f, 'utf8').replaceAll('v=' + ALT, 'v=' + nr).replaceAll('sonnensiegel-v' + ALT, 'sonnensiegel-v' + nr)); return; }
    if (p === '/neues.json') { if (srv.ohneListe) { r.end('kaputt'); return; } r.end(JSON.stringify([2, 1, 0].filter(i => ALT + i <= srv.nr).map(i => ({ v: ALT + i, de: [`Neuerung ${ALT + i}: Gegner haben jetzt eigene Schwächen.`, 'Ein zweiter, etwas längerer Satz, der auch am Handy ganz ins Fenster passen muss.'], en: [`News ${ALT + i}: enemies now have weaknesses of their own.`, 'A second and somewhat longer sentence that has to fit the window on a phone as well.'] })))); return; }
    if (p !== '/js/start.js') { r.end(fs.readFileSync(f)); return; }
    const t = fs.readFileSync(f, 'utf8'), i = t.lastIndexOf(EINSTIEG); r.end(t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i));
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const ctx = await browser.newContext(sicht), page = await ctx.newPage(), fehler = [];
  page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300)));
  await ctx.addInitScript(([l, s]) => {
    if (localStorage.getItem('sonnensiegel-v1')) return;
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, licht: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, STAND]);
  const ev = c => page.evaluate(c => window.__ev(c), c);
  const warte = async (c, ms = 12000) => { for (let t = 0; t < ms; t += 50) { try { if (await ev(c)) return true; } catch (e) { /* Seite lädt gerade neu */ } await sleep(50); } return false; };
  const bild = async n => { await sleep(350); await page.locator('#screen').screenshot({ path: path.join(OUT, `update-${n}-${lang}.png`) }); };
  const titel = "mode==='title'&&stack.length===1&&!!UI.querySelector('.card.ttl .menu')", frei = "mode==='walk'&&!busy&&!stack.length&&fade===0", knopf = "!!UPD.el&&UPD.el.classList.contains('an')";
  const pruefe = () => ev('UPD.zuletzt=-1e9;updPruefen().then(()=>0)');
  const druecke = () => de ? page.keyboard.press('KeyU') : page.locator('.neuv').tap();
  const weiter = async () => { await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await warte("mode==='walk'&&!!S"); await ev('window.__onEnter=onEnter;onEnter=async()=>{};S.flags.planTipp=1;0'); return warte(frei); };
  const neuGeladen = nr => warte(`VNR===${nr}&&${titel}`, 25000);
  const platz = () => ev(`(()=>{const k=UPD.el.getBoundingClientRect(),s=document.getElementById('screen').getBoundingClientRect();
    const quer=q=>{const e=document.querySelector(q);if(!e||e.style.opacity==='0')return false;const b=e.getBoundingClientRect();return k.left<b.right&&b.left<k.right&&k.top<b.bottom&&b.top<k.bottom};
    return k.left>=s.left&&k.right<=s.right&&k.top>=s.top&&k.bottom<=s.bottom&&UPD.el.scrollWidth<=UPD.el.clientWidth+30&&!quer('.goalc')&&!quer('.card.ttl .menu')&&!quer('.card.ttl .vnr')&&!quer('.card.ttl .ends')})()`);

  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  soll(await warte(titel) && await ev(`VNR===${ALT}`), `${lang}: Spiel kennt seine Nummer ${ALT}`);
  soll(await page.evaluate(() => navigator.serviceWorker.ready.then(() => true)), lang + ': Offline-Speicher ist aktiv');
  for (let i = 0; i < 100 && !await page.evaluate(() => !!navigator.serviceWorker.controller); i++) await sleep(100);
  // Wer schon spielt und die Version ohne den Knopf bekommen hat, sieht „Das ist neu“ einmal im Titelbild
  const news = "UPD.an&&UPD.art==='news'";
  soll(await warte(news), lang + ': „Das ist neu“ im Titelbild'); await bild('neu-knopf'); soll(await platz(), lang + ': Knopf „Das ist neu“ verdeckt nichts');
  await druecke(); soll(await warte("!!UI.querySelector('.panel .neul')") && (await ev("UI.querySelector('.neul').innerText")).includes(`${de ? 'Neuerung' : 'News'} ${ALT}`), lang + ': Liste der eigenen Version'); await bild('neu-liste');
  await page.keyboard.press('Enter'); await warte(titel); await page.reload(); await page.waitForFunction(() => window.__ev); await warte(titel);
  await sleep(3500); soll(await ev('!UPD.an&&!UPD.news&&UPD.zuletzt>0'), lang + ': ohne neue Version kein Knopf');

  // Titelbild: Knopf, später, dann aktualisieren
  const vorher = await page.evaluate(() => localStorage.getItem('sonnensiegel-v1'));
  srv.nr = ALT + 1; await pruefe(); soll(await warte(knopf), lang + ': Knopf im Titelbild'); await bild('titel'); soll(await platz(), lang + ': Knopf im Titelbild verdeckt nichts');
  soll((await page.locator('.neuv').innerText()).includes(de ? 'Neue Version' : 'New version'), lang + ': Beschriftung');
  soll((await ev("UI.querySelector('.vnr').innerText")) .startsWith('Version ' + ALT), lang + ': eigene Nummer steht im Titelbild');
  await ev("document.querySelectorAll('.card.ttl .menu button').forEach((b,i)=>{if(i===4)b.innerHTML='<span>'+gT('Neues Spiel+')+'</span><em>'+gT('Durchgang 2')+'</em>'});0"); await bild('titel-breit'); soll(await platz(), lang + ': Knopf passt auch neben „Neues Spiel+“');
  await druecke(); soll(await warte("!!UI.querySelector('.choice,.updp .menu')"), lang + ': Frage erscheint'); await bild('frage');
  soll((await ev("UI.querySelector('.updp').innerText")).includes(`${ALT + 1}: `) && !(await ev("UI.querySelector('.updp').innerText")).includes(`${ALT}: `), lang + ': Frage zeigt nur die Neuerungen, die noch fehlen');
  soll(await ev("(()=>{const p=UI.querySelector('.updp').getBoundingClientRect(),m=UI.querySelector('.updp .menu').getBoundingClientRect(),n=UI.querySelector('.updp .neul').getBoundingClientRect();return m.bottom<=p.bottom&&n.bottom<=m.top+1})()"), lang + ': Knöpfe passen unter die Liste');
  if (!de) soll(!/[äöüß]|Version des/.test(await ev("UI.innerText")), 'en: Frage ist englisch');
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await warte(titel); await sleep(300);
  soll(await ev(`!UPD.el.classList.contains('an')&&UI.querySelector('.card.ttl').style.visibility===''`), lang + ': „Später“ blendet den Knopf aus, Titelmenü ist wieder da');
  await ev('UPD.ruhe=0;0'); await warte(knopf); await druecke(); await warte("!!UI.querySelector('.choice,.updp .menu')"); await page.keyboard.press('Enter');
  soll(await neuGeladen(ALT + 1), `${lang}: nach dem Neuladen läuft ${ALT + 1}`);
  soll(await warte("!!UI.querySelector('.toast')", 3000) && (await ev("UI.querySelector('.toast').innerText")).includes(ALT + 1), lang + ': kurze Bestätigung'); await bild('fertig');
  soll(await page.evaluate(() => localStorage.getItem('sonnensiegel-v1')) === vorher, lang + ': alter Spielstand ist unverändert');
  soll(await ev('!UPD.news'), lang + ': schon gelesene Neuerungen kommen nicht noch einmal'); await sleep(1800);
  await page.locator('.vnr').click(); soll(await warte("UI.querySelectorAll('.neul ul').length===2"), lang + ': Tipp auf die Nummer zeigt die letzten Versionen'); await page.keyboard.press('Enter'); await warte(titel);

  // Auf der Karte
  soll(await weiter(), lang + ': alter Spielstand lädt'); srv.nr = ALT + 2;
  await ev("UPD.zuletzt=-1e9;document.dispatchEvent(new Event('visibilitychange'));0"); soll(await warte(knopf), lang + ': Zurückkommen aus dem Hintergrund meldet die neue Version');
  await sleep(700); await bild('karte'); soll(await platz(), lang + ': Knopf auf der Karte verdeckt das Ziel nicht');
  await page.keyboard.press('Escape'); await warte("!!UI.querySelector('.gmenu')"); await sleep(100); soll(await ev(`!(${knopf})`), lang + ': im Menü kein Knopf');
  await page.keyboard.press('Escape'); await warte(frei);
  for (const [was, an, aus] of [['Kampf', "mode='battle'", "mode='walk'"], ['Rückblende', 'S.rb=1', 'S.rb=0'], ['Szene', 'busy=true', 'busy=false']]) { const w = await ev(`(()=>{const d=draw;${an};updTick();const r=UPD.an;${aus};updTick();return r})()`); soll(w === false, `${lang}: kein Knopf: ${was}`); }

  // Speichern geht nicht: dann wird nicht neu geladen
  await ev('window.__w=wrSave;wrSave=()=>false;0'); await warte(knopf); await druecke(); await warte("!!UI.querySelector('.choice,.updp .menu')"); await page.keyboard.press('Enter');
  await sleep(800); soll(await ev(`VNR===${ALT + 1}&&mode==='walk'&&!!UI.querySelector('.dlg')`), lang + ': ohne Speichern kein Neuladen'); await ev('wrSave=window.__w;0');
  for (let i = 0; i < 5 && !await ev(frei); i++) { await page.keyboard.press('Enter'); await sleep(200); }
  // Netz liefert noch die alte Seite: Meldung statt Neuladen im Kreis
  srv.ohneListe = true; srv.seiteAlt = true; await ev('UPD.ruhe=0;0'); await warte(knopf); await druecke(); await warte("!!UI.querySelector('.choice,.updp .menu')"); await page.keyboard.press('Enter');
  await sleep(1200); soll(await ev(`VNR===${ALT + 1}&&mode==='walk'&&!!UI.querySelector('.dlg')`), lang + ': alte Seite im Netz lädt nicht neu'); srv.seiteAlt = false;
  for (let i = 0; i < 5 && !await ev(frei); i++) { await page.keyboard.press('Enter'); await sleep(200); }

  // Jetzt klappt es, mit frisch gespeichertem Stand
  await ev('S.gold=4321;UPD.ruhe=0;0'); await warte(knopf); await druecke(); await warte("!!UI.querySelector('.choice,.updp .menu')"); await page.keyboard.press('Enter');
  soll(await neuGeladen(ALT + 2), `${lang}: von der Karte aus läuft danach ${ALT + 2}`); soll(await ev('loadSave().gold===4321'), lang + ': vorher wurde gespeichert');
  await sleep(1500); soll(await weiter() && await ev('S.gold===4321'), lang + ': Fortsetzen geht genau dort weiter');

  soll(await ev('UPD.liste===null'), lang + ': fehlt die Liste, läuft trotzdem alles');
  // Offline: alles läuft wie immer, ohne Meldung
  for (let i = 0; i < 100; i++) { if (await page.evaluate(n => caches.keys().then(k => k.length === 1 && k[0].endsWith('v' + n)), ALT + 2)) break; await sleep(200); }
  soll(await page.evaluate(() => caches.keys().then(async k => { const a = await (await caches.open(k[0])).keys(); return !a.some(q => q.url.includes('neu=')); })), lang + ': Nachsehen hinterlässt nichts im Speicher');
  await ctx.setOffline(true); await pruefe(); soll(await ev('!UPD.an'), lang + ': offline kein Knopf');
  await page.reload(); soll(await neuGeladen(ALT + 2), lang + ': offline startet das Spiel weiter');
  soll(!fehler.length, lang + ': keine Fehler ' + fehler.slice(0, 2).join(' | ')); await ctx.close(); server.close();
}));
await browser.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
