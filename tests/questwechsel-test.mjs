// Test für Quests über die Kapitelgrenzen (js/questwechsel.js)
// Aufruf (im Ordner tests):  node questwechsel-test.mjs   (--nur=de,en)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'questwechsel'); fs.mkdirSync(OUT, { recursive: true });
const ARG = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const BOT = fs.readFileSync(path.join(HIER, 'bot-im-spiel.js'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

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
const browser = await chromium.launch({ headless: !ARG.sichtbar, executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const ev = (page, code) => page.evaluate(c => window.__ev(c), code);
async function warteAuf(page, code, ms = 15000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(page, code).catch(() => false)) return true; await sleep(100); } return false; }

const fehler = [], deutschReste = new Map(), ergebnisse = [];
async function seite(f) {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, serviceWorkers: 'block' });
  await ctx.addInitScript(opt => { if (sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i', '1'); localStorage.setItem('sonnensiegel-opt', JSON.stringify(opt)); localStorage.setItem('sonnensiegel-mute', '1'); },
    { lang: f.lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => fehler.push(`${f.name}: ${String(e.stack || e).slice(0, 600)}`));
  page.on('console', m => { if (m.type() === 'error') fehler.push(`${f.name}: ${m.text().slice(0, 400)}`); });
  await page.goto(URL_); await page.waitForFunction(() => window.__ev);
  await ev(page, BOT);
  // Neues Spiel (Leicht), dann bis zum ersten Laufen
  await warteAuf(page, "mode==='title'&&stack.length>0");
  for (const k of ['Enter', 'Enter', 'ArrowUp', 'Enter']) { await page.keyboard.press(k); await sleep(150); }
  const t0 = Date.now();
  while (Date.now() - t0 < 90000) { const r = await ev(page, '__bot()'); if (await ev(page, "mode==='walk'&&!!S&&!!S.flags.intro&&!stack.length&&!busy")) break; await sleep(r === 'warten' ? 60 : 25); }
  if (f.fem) await ev(page, "S.fem=1;S.party[0].n='Kaela';0");
  return { ctx, page };
}

const STAND = JSON.parse(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'));
const W = "mode==='walk'&&!stack.length&&!busy&&!B";
const AU = "f.au=2;f.auW='o';f.auDa=1;", NACH = "f.au=7;f.auW='o';f.auEnde=1;f.auKorn=1;f.klamm=f.stein=1;f.hoehle=1;S.chap=4;";
const WEG = NACH + "f.final=f.endB=f.route=f.vorNacht=1;S.seal=false;S.party=S.party.filter(m=>m.id!=='brann');";
// Ein älterer Stand aus Kapitel 3 mit vielen angenommenen Aufgaben
const BASIS = `S=JSON.parse(JSON.stringify(window.__st));{const f=S.flags;Object.assign(f,{bericht3:1,archiv:1,archivIn:1,bischof:1,stadt:1,stadtR:1,brett:1,koenig:1,severus2:1,hedda:1,kreisHilfe:1,benedikt:1,kdaem:1,koloss:1,kgate:1,minenwyrm:1,mineLeute:1,mineLied:1,tw5:1,oda:1,bertold:1,tq:1,rj:3,ge_hof:1,ge_ein:1,ge_m1:1,kgErst:1,ttDone:1,ruf_kreis:2,
 kg_kgghul:1,kg_kgwurm:2,fq_o1:2,fq_k1:1,gk_cassian:2,bes_bucht:1,ow_m1:1,owN_m1:1});
 S.quest={wyrmq:{base:0},moor:{base:0}};S.kills={wyrm:3,moorleiche:1};S.pq={brann:1,cassian:1};S.steps=0;`;
const pruefe = (n, b, extra = '') => { ergebnisse.push([n, b]); log(b ? 'ok    ' : 'FEHLER', n, extra); };
async function lade(page, code, ziele) {
  await page.evaluate(s => { window.__st = s; }, STAND);
  await ev(page, BASIS + code + `S.ziele=${JSON.stringify(ziele)};}healAll();save();0`);
  await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT);
  await page.evaluate(() => { window.__t = []; new MutationObserver(m => { for (const x of m) for (const n of x.addedNodes) if (n.textContent) window.__t.push(n.textContent); }).observe(document.body, { childList: true, subtree: true }); });
  await warteAuf(page, "mode==='title'&&stack.length>0"); await page.keyboard.press('ArrowDown'); await sleep(100); await page.keyboard.press('Enter');
  await warteAuf(page, "mode==='walk'"); await ruhe(page);
}
async function ruhe(page) { const t0 = Date.now(); let n = 0; while (Date.now() - t0 < 25000) { if (await ev(page, W)) { if (++n > 6) return; await sleep(100); } else { n = 0; await ev(page, '__bot()'); await sleep(30); } } }
const seiten = page => ev(page, 'goalTeile().side.map(x=>[x.k,gT(x.t),!!x.z])');
const texte = page => page.evaluate(() => window.__t.join('\n'));

async function lauf(lang) {
  const f = { name: lang, lang }, { ctx, page } = await seite(f), de = lang === 'de', n = s => `${lang}: ${s}`;
  // Kapitel 4
  await lade(page, AU, ['ge_esse', 'tarek']); await sleep(1300);
  let L = await seiten(page), g_ = L.find(x => x[0] === 'ge_esse');
  pruefe(n('Gildenauftrag steht als ruhend in der Liste'), !!g_ && !g_[2] && g_[1].includes(de ? 'Ruht bis' : 'On hold'), g_ && g_[1]);
  pruefe(n('Markierung bleibt, keine falsche Meldung'), await ev(page, "S.ziele[0]==='ge_esse'&&S.ziele[1]==='tarek'") && !/abgeschlossen|Side goal done/.test(await texte(page)));
  pruefe(n('Gilde ist während des Kapitels wirklich zu'), await ev(page, '!gOffen()'));
  await ev(page, 'window.__f=0;zieleMenu().then(()=>window.__f=1);0').catch(() => 0); await sleep(300); await page.screenshot({ path: path.join(OUT, `kap4-${lang}.png`) }); await page.keyboard.press('Escape'); await sleep(200);
  await ev(page, "S.flags.auEnde=1;S.flags.auKorn=1;0"); await sleep(900);
  pruefe(n('Nach dem Kapitel führt der Pfeil wieder zur Gilde'), await ev(page, "nebenziele().some(x=>x.k==='ge_esse')"));
  // Höhle
  await lade(page, NACH, ['q_moor', 'tarek']);
  await ev(page, "S.map='hoehle';window.__x=[...Array(22).keys()].find(x=>tileAt(MAPS.hoehle,x,12)==='c'&&tileAt(MAPS.hoehle,x,11)==='c');placePlayer(__x,11);window.__g=S.gold;window.__fin=0;finale=async()=>{window.__fin=1};MAPS.hoehle.enc=null;0"); await ruhe(page);
  const runter = async () => { await page.keyboard.down('ArrowDown'); await warteAuf(page, 'stack.length>0||window.__fin', 4000); await page.keyboard.up('ArrowDown'); await sleep(300); };
  await page.evaluate(() => { window.__t = []; }); await runter(); await page.screenshot({ path: path.join(OUT, `hoehle-${lang}.png`) });
  const T = await texte(page);
  pruefe(n('Warnung mit offenen Aufgaben'), T.includes(de ? 'Ab hier gibt es kein Zurück' : 'no turning back') && (await ev(page, "qwEndet().map(x=>x.k).sort().join()")) === ['q_moor', 'fq_k1', 'gk_cassian', 'kgghul', 'reiterjagd', 'ow_m1', 'pq_brann'].sort().join(), await ev(page, "qwEndet().map(x=>x.k).join()"));
  if (!de) pruefe(n('kein Deutsch in der Warnung'), !/[äöüß]|\b(und|der|die|das|nicht|wenn)\b/.test(T), T.slice(0, 900));
  await page.keyboard.press('Enter'); await sleep(400); await page.keyboard.press('ArrowDown'); await sleep(120); await page.keyboard.press('Enter'); await sleep(600);
  pruefe(n('Umkehren geht'), await ev(page, `${W}&&S.y===11&&!window.__fin&&!S.quest.wyrmq.done`));
  await runter(); await page.keyboard.press('Enter'); await sleep(400); await page.keyboard.press('Enter');
  const t0 = Date.now(); while (Date.now() - t0 < 20000 && !await ev(page, 'window.__fin')) { await ev(page, '__bot()'); await sleep(60); }
  pruefe(n('Weitergehen zahlt aus und startet das Finale'), await ev(page, "!!window.__fin&&S.quest.wyrmq.done===1&&S.flags.kg_kgwurm===4&&S.flags.fq_o1===3&&S.gold-window.__g===200+KG.kgwurm.gold+250"), await ev(page, 'S.gold-window.__g'));
  // Beim Ablegen des Siegels
  await ev(page, "window.__t=[];S.flags.final=S.flags.endB=1;S.seal=false;S.party=S.party.filter(m=>m.id!=='brann');mode='walk';0"); await sleep(1300);
  pruefe(n('Ehrliche Meldung, Tareks Bitte bleibt markiert'), (await texte(page)).includes(de ? 'zu Ende gegangen' : 'have ended') && await ev(page, "S.ziele[0]===null&&S.ziele[1]==='tarek'"));
  // Weg nach Aurenhall
  await lade(page, WEG, ['tarek']); L = await seiten(page); const k = L.map(x => x[0]);
  pruefe(n('Lösbares steht in der Liste, Branns Quest nicht'), ['tarek', 'kasse', 'hkstein', 'arena', 'drache', 'morla', 'pq_cassian'].every(x => k.includes(x)) && !k.includes('pq_brann') && new Set(k).size === k.length, k.join());
  const orte = await ev(page, "(()=>{const m=S.map,r=goalTeile().side.filter(x=>x.z&&x.z.id).filter(x=>{S.map=x.z.map;return!ents().some(e=>e.id===x.z.id)}).map(x=>x.k);S.map=m;return r.join()})()");
  pruefe(n('Jedes Ziel auf dem Weg ist auch da'), !orte, orte);
  // Fertiges Brett: nur ohne offene und fertige Aufgaben keine Frage
  await ev(page, "S.quest={};S.pq={};for(const k of Object.keys(S.flags))if(/^(kg_|fq_|gk_|ow_|rj)/.test(k))delete S.flags[k];S.flags.endB=S.flags.route=S.flags.final=0;S.seal=true;0");
  pruefe(n('Ohne offene Aufgaben keine Warnung'), await ev(page, 'qwWarnung()') === false);
  await ctx.close();
}
await Promise.all((ARG.nur || 'de,en').split(',').map(lauf));
const schlecht = ergebnisse.filter(e => !e[1]);
console.log(`${ergebnisse.length - schlecht.length}/${ergebnisse.length} bestanden`); if (fehler.length) console.log('JS-Fehler:\n' + [...new Set(fehler)].join('\n'));
await browser.close(); server.close(); process.exit(schlecht.length || fehler.length ? 1 : 0);
