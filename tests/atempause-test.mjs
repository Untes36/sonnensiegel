// Test für die zwei Atempausen im Finale (js/atempause.js): rasten, speichern, neu laden, verlieren, alte Spielstände
// Aufruf (im Ordner tests):  node atempause-test.mjs   (Bilder landen in tests/ergebnis)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis'); fs.mkdirSync(OUT, { recursive: true });
const BOT = fs.readFileSync(path.join(HIER, 'bot-im-spiel.js'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));

const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  if (f.endsWith('.js') && path.dirname(f) === path.join(REPO, 'js')) { r.writeHead(200, { 'content-type': TYP['.js'] }); r.end(haken(fs.readFileSync(f, 'utf8'))); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL_ = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const ev = (page, code) => page.evaluate(c => window.__ev(c), code);
async function warteAuf(page, code, ms = 15000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(page, code).catch(() => false)) return true; await sleep(100); } return false; }
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|wenn|auch|nach|sich|sind|kann|nur|hier|jetzt|mein|kein)\b/;
const fehler = []; let n = 0;
const soll = (ok, t) => { n++; if (!ok) fehler.push(t); console.log(ok ? 'ok  ' : 'FEHLER', t); };
// Gruppe vor dem Altar, alle Vorbedingungen erfüllt
const DOM = `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,hexe:1,bericht3:1,archiv:1,koloss:1,ch3:1,klamm:1,stein:1,hoehle:1,final:1,endB:1,stadt:1,route:1,livGrab:1,turmTop:1,wulfhart:1,domIn:1,domHilfe:1,brannBack:1,vorNacht:1,wiegenlied:1,ttInit:1,ttDone:1,planTipp:1});
  S.chap=4;S.seal=false;S.riss=Object.keys(RISS_K).slice(0,34);
  for(const id of ['lyra','brann','wolf'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=24;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.map='dom';placePlayer(10,3);S.dir=0;save();return 1})()`;
const FREI = "mode==='walk'&&!!S&&!busy&&!stack.length&&fade<.05&&!pending";
async function seite(lang, stand, viewport) {
  const ctx = await browser.newContext({ viewport: viewport || { width: 1000, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => { if (sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i', '1'); localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 })); localStorage.setItem('sonnensiegel-mute', '1'); if (s) localStorage.setItem('sonnensiegel-v1', s); }, [lang, stand]);
  const page = await ctx.newPage();
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fehler.push(lang + ': ' + m.text().slice(0, 300)); });
  await page.goto(URL_); await page.waitForFunction(() => window.__ev); await ev(page, BOT);
  return page;
}
// Kämpfe kurz halten: Gegner fallen schnell; mit window.__stark gewinnen sie sofort
const KURZ = `(()=>{const alt=mkEnemy;mkEnemy=(...a)=>{const e=alt(...a);(window.__g=window.__g||{})[e.id]=[e.mhp,e.st.atk];if(window.__stark){e.st.atk=e.st.mag=99999;e.st.spd=999}else e.hp=1;return e};return 1})()`;
async function dialoge(page, wahl, bis = FREI, ms = 90000) {// drückt Texte weiter, bis man wieder laufen kann
  await ev(page, `__R.vorgabe=${JSON.stringify(wahl)};0`); const t0 = Date.now(); await warteAuf(page, `!(${FREI})`, 1200);
  while (Date.now() - t0 < ms) { if (await ev(page, bis)) return true; if (await ev(page, 'stack.length>0')) await ev(page, '__bot()'); await sleep(35); }
  return false;
}
async function laden(page) {// Titel -> Fortsetzen
  await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await ev(page, KURZ);
  await warteAuf(page, "mode==='title'&&stack.length>0"); await page.keyboard.press('ArrowDown'); await sleep(150); await page.keyboard.press('Enter'); await sleep(700);
  return dialoge(page, []);
}
const voll = page => ev(page, 'S.party.every(m=>m.hp===stats(m).mhp&&m.mp===stats(m).mmp)');
const bild = (page, name) => page.screenshot({ path: path.join(OUT, `atempause-${name}.png`) });
const schritt = (page, x, y, dir) => ev(page, `placePlayer(${x},${y});S.dir=${dir};0`);
async function neu(page) {
  await warteAuf(page, "mode==='title'&&stack.length>0"); await ev(page, "S=newState();mode='walk';stack.length=0;UI.innerHTML='';busy=false;fade=0;0");
  await ev(page, DOM); await ev(page, KURZ);
}

async function ganz() {// Deutsch, Kael: jede Stufe mit Rast, Neuladen und einer Niederlage gegen die Mondlose
  const p = await seite('de'); await neu(p); await laden(p);
  soll(await ev(p, "S.map==='dom'&&finaleStufe()===0&&ents().some(e=>e.id==='aurel')&&!!MAPS.dom.enc"), 'vor Aurelian ist alles wie bisher');
  await schritt(p, 10, 3, 0); await ev(p, 'run(bossAurelian);0');
  soll(await dialoge(p, [['streckt die Hand aus', 0]]), 'nach Aurelian kann man wieder laufen');
  soll(await ev(p, "finaleStufe()===1&&!MAPS.dom.enc&&!ents().some(e=>/^df/.test(e.id)||e.id==='aurel')"), 'Stufe 1, keine Gegner mehr im Weg');
  await ev(p, 'for(const m of S.party){m.hp=5;m.mp=0}0'); await schritt(p, 8, 3, 3); await sleep(500); await bild(p, 'nach-aurelian');
  await p.keyboard.press('Enter'); await sleep(500); await bild(p, 'rast');
  soll(await dialoge(p, [['Kurz rasten', 0], ['festen Speicherplatz', 0]]), 'Rast 1 läuft durch'); soll(await voll(p), 'Rast 1 heilt alle');
  await laden(p); soll(await ev(p, "finaleStufe()===1&&S.map==='dom'") && await voll(p), 'Neuladen nach Rast 1');
  await schritt(p, 10, 6, 2); await p.keyboard.press('ArrowDown', { delay: 90 }); soll(await dialoge(p, [['hallen Stiefel', 1]]) && await ev(p, 'S.y===6&&!S.flags.magnus'), '„Noch einen Moment“ führt zurück');
  await p.keyboard.press('ArrowDown', { delay: 90 }); soll(await dialoge(p, [['hallen Stiefel', 0], ['wartet auf ein Urteil', 0]]) && await ev(p, "finaleStufe()===2&&ents().some(e=>e.id==='domMagnus')"), 'Magnus besiegt, zweite Pause');
  await sleep(600); await bild(p, 'nach-magnus');
  await ev(p, 'for(const m of S.party){m.hp=5;m.mp=0}0'); await schritt(p, 8, 3, 3); await p.keyboard.press('Enter');
  soll(await dialoge(p, [['Kurz rasten', 0], ['festen Speicherplatz', 0]]) && await voll(p), 'Rast 2 heilt alle');
  await schritt(p, 10, 17, 2); await p.keyboard.press('ArrowDown', { delay: 90 }); soll(await dialoge(p, []) && await ev(p, "S.y===17&&S.map==='dom'"), 'Portal bleibt zu');
  // Niederlage gegen die Mondlose, dann letzten Spielstand laden
  await ev(p, 'window.__stark=1;0'); await schritt(p, 10, 2, 0); await p.keyboard.press('Enter');
  soll(await dialoge(p, [['Durch die Sprünge', 0], ['zittert auf dem Altar', 0]], "mode==='over'&&stack.length>0"), 'Niederlage gegen die Mondlose');
  await p.keyboard.press('Enter'); await sleep(1200); await dialoge(p, []); await ev(p, 'window.__stark=0;0');
  soll(await ev(p, "finaleStufe()===2&&S.map==='dom'") && await voll(p), 'nach der Niederlage geht es bei der zweiten Pause weiter');
  await schritt(p, 10, 2, 0); await p.keyboard.press('Enter');
  soll(await dialoge(p, [['zittert auf dem Altar', 0], ['kennt, ohne es zu kennen', 0], ['gesprungen auf dem Altar', 0]], "S.map==='urteilsplatz'&&S.flags.ur===1&&mode==='walk'") && await ev(p, 'S.flags.livia===1'), 'Mondlose erlöst, letzte Szene in Weidenau erreicht (weiter: enden-test)');
  console.log('     Gegner [LP, Angriff]', await ev(p, 'JSON.stringify(window.__g)'));
}
async function haenger() {// Englisch, Kaela, Handy: alter Spielstand, der bisher in der leeren Kathedrale festhing; der Bot folgt nur dem Pfeil
  const p = await seite('en', null, { width: 390, height: 844 }); await neu(p);
  await ev(p, "S.fem=1;S.party[0].n='Kaela';Object.assign(S.flags,{aurelBoss:1,magnus:1,magnusW:1,df1:0});save();0"); await laden(p); await bild(p, 'alter-stand-handy');
  await schritt(p, 8, 3, 3); await p.keyboard.press('Enter'); await dialoge(p, [['Rest for a moment', 0]]);
  await ev(p, "__R.vorgabe=[['trembles on the altar',0],['cracked upon the altar',1]];0"); const t0 = Date.now(); let e = '';
  while (Date.now() - t0 < 100000 && e !== 'ende') { e = await ev(p, '__bot()'); await sleep(35); }
  soll(e === 'ende', 'alter festhängender Spielstand kommt mit dem Zielpfeil ans Ende');
}
async function englisch() {// Englisch: Stufe 1 bis Magnus, danach Stufe 3 (Ende wurde vor dem Schluss geschlossen)
  const p = await seite('en'); await neu(p); await ev(p, 'S.flags.aurelBoss=1;save();0'); await laden(p);
  await schritt(p, 8, 3, 3); await p.keyboard.press('Enter'); await dialoge(p, [['Rest for a moment', 0]]);
  await schritt(p, 10, 6, 2); await p.keyboard.press('ArrowDown', { delay: 90 }); soll(await dialoge(p, [['beyond the portal', 0]]) && await ev(p, 'finaleStufe()===2'), 'en: Magnus');
  await ev(p, "S.flags.mondlose=1;S.flags.livia=1;save();0"); await laden(p); await schritt(p, 10, 2, 0); await p.keyboard.press('Enter');
  soll(await dialoge(p, [['cracked upon the altar', 0]], "S.map==='urteilsplatz'&&S.flags.ur===1&&mode==='walk'"), 'en: Spielstand nach der Mondlosen führt zum Ende');
  const de = await ev(p, `[...__R.texts]`); const rest = de.filter(t => DE.test(t.replace(/Kael|Lyra|Brann|Aurenhall/g, ''))); soll(!rest.length, 'en: kein Deutsch übrig ' + rest.slice(0, 5).join(' | '));
}
async function unberuehrt() {// Kapitel 3 und der Weg mit Siegel bleiben, wie sie waren
  const p = await seite('de', fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8')); await laden(p);
  soll(await ev(p, "finaleStufe()===0&&!!goalTgt()&&!ents().some(e=>e.id==='domfeuer')"), 'alter Spielstand aus Kapitel 3 lädt unverändert');
  await ev(p, "S.flags.lichtWeg=1;S.flags.aurelBoss=1;0"); soll(await ev(p, 'finaleStufe()===0'), 'Weg mit Siegel: keine Atempause');
}
await Promise.all([ganz(), haenger(), englisch(), unberuehrt()].map(x => x.catch(e => fehler.push(String(e.stack || e).slice(0, 500)))));
await browser.close(); server.close();
console.log(`\n${n} geprüft, ${fehler.length} Fehler`); fehler.forEach(f => console.log('FEHLER', f)); process.exit(fehler.length ? 1 : 0);
