// Test für die Zielliste nach Ort und Kapitel (js/zielliste.js)
// Aufruf (im Ordner tests):  node zielliste-test.mjs   (--nur=de,en)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'zielliste'); fs.mkdirSync(OUT, { recursive: true });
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
  const ctx = await browser.newContext({ viewport: f.lang === 'de' ? { width: 390, height: 844 } : { width: 1000, height: 800 }, deviceScaleFactor: 2, hasTouch: f.lang === 'de', serviceWorkers: 'block' });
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

// Alle Ziele mit Frist als Text: „ge_esse:0“ = ohne Frist
const fristen = page => ev(page, "(()=>{const s=goalTeile().side,F=zlFristen(s);return Object.fromEntries(s.map(x=>[x.k,F.get(x.k)||0]))})()");
const gruppen = (page, art) => ev(page, `(()=>{const s=goalTeile().side;return (${art === 'ort' ? 'zlNachOrt(s)' : 'zlNachKapitel(s,zlFristen(s),kapStand().nr)'}).map(g=>[g.n,...g.L.map(x=>x.k)])})()`);
const auf = async page => { await ev(page, 'window.__f=0;zieleMenu().then(()=>window.__f=1);0'); await sleep(350); };
const bild = (page, n) => page.locator('#screen').screenshot({ path: path.join(OUT, n + '.png') });

async function lauf(lang) {
  const { ctx, page } = await seite({ name: lang, lang }), de = lang === 'de', n = s => `${lang}: ${s}`;
  const LAGEN = [['kap3', '', 3], ['kap4', AU, 4], ['kap5', NACH, 5], ['weg', WEG + 'f.k6=7;f.k6End=1;', 6]];
  for (const [name, code, nr] of LAGEN) {
    await lade(page, code, ['tarek']);
    pruefe(n(name + ': Kapitel stimmt'), await ev(page, 'kapStand().nr') === nr);
    const vor = await ev(page, 'JSON.stringify(S)'), F = await fristen(page), keys = Object.keys(F);
    const kopie = JSON.parse(await ev(page, 'JSON.stringify(S)')), alt = JSON.parse(vor); delete kopie.pt; delete alt.pt;
    pruefe(n(name + ': Spielstand bleibt unberührt'), JSON.stringify(kopie) === JSON.stringify(alt));
    if (ARG.zeig) console.log(name, JSON.stringify(F), JSON.stringify(await gruppen(page, 'ort')), JSON.stringify(await gruppen(page, 'kapitel')));
    for (const art of ['ort', 'kapitel']) { const L = (await gruppen(page, art)).flatMap(g => g.slice(1)); pruefe(n(`${name}: ${art} enthält jedes Ziel genau einmal`), L.length === keys.length && new Set(L).size === new Set(keys).size, L.length + '/' + keys.length); }
    if (nr <= 5) {
      // Was eine Frist hat, aber später noch genauso dasteht, wäre eine falsche Warnung: zum Nachsehen mit --zeig
      if (ARG.zeig) console.log(name, 'steht später noch da:', await ev(page, "(()=>{const s=goalTeile().side,F=zlFristen(s),e=S;try{S=JSON.parse(JSON.stringify(S));zlWeg(S,{});return s.filter(x=>F.has(x.k)&&x.z&&x.z.id&&(S.map=x.z.map,ents().some(q=>q.id===x.z.id))).map(x=>x.k+'@'+x.z.map+'/'+x.z.id).join()}finally{S=e}})()"));
      const enden = await ev(page, 'qwEndet().map(x=>x.k)');
      pruefe(n(name + ': was die Höhle beendet, hat eine Frist'), enden.length > 3 && enden.every(k => F[k] > 0 && F[k] <= 5), enden.filter(k => !F[k]).join());
      pruefe(n(name + ': was bleibt, hat keine'), ['tarek', 'kasse', 'arena', 'pq_cassian', 'schmied'].every(k => !F[k]), JSON.stringify(F));
      pruefe(n(name + ': die Hauptgeschichte steht nie als verpassbar da'), keys.every(k => !F[k] || !/^(koloss|hauke|bertold|kessel|grenze|turm)$/.test(k)));
      if (nr === 4) { await ev(page, "S.flags.auDo=1;S.flags.auG2=1;0"); const G = await fristen(page); pruefe(n('Hilfe in der Unterstadt endet mit Kapitel 4'), G.ul_auG2 === 4, G.ul_auG2); await ev(page, "S.flags.auDo=0;S.flags.auG2=0;0"); }
    } else pruefe(n(name + ': nach der Höhle keine Fristen mehr'), Object.values(F).every(x => !x));
    await auf(page); await bild(page, `${name}-ort-${lang}`);
    pruefe(n(name + ': öffnet nach Ort'), await ev(page, "UI.querySelector('.zielm .mr .on b').textContent") === (de ? 'Nach Ort' : 'By Place'));
    const t1 = await ev(page, "UI.querySelector('.zielm').innerText");
    if (await ev(page, 'zlReiter') === 0) await page.keyboard.press('ArrowRight'); await sleep(250); await bild(page, `${name}-kapitel-${lang}`);
    const t2 = await ev(page, "UI.querySelector('.zielm').innerText");
    pruefe(n(name + ': Reiter wechselt den Inhalt'), t1 !== t2 && await ev(page, "UI.querySelectorAll('.zielm button.on[data-j]').length===1"));
    pruefe(n(name + ': nichts ragt heraus'), await ev(page, "(()=>{const d=UI.querySelector('.zielm');return d.scrollWidth<=d.clientWidth+1})()"));
    if (!de) pruefe(n(name + ': kein Deutsch'), !/[äöüß]|\b(und|der|die|das|nicht|noch|Nur|Kapitel)\b/.test(t1 + t2), (t1 + t2).match(/.*([äöüß]|\b(und|der|die|das|nicht|noch|Nur|Kapitel)\b).*/)?.[0]);
    // Im zweiten Reiter markieren: Reiter, Zeile und Stelle bleiben
    await page.keyboard.press('ArrowDown'); await sleep(100);
    const j = await ev(page, "UI.querySelector('.zielm .on[data-j] span').firstChild.textContent"); await page.keyboard.press('Enter'); await sleep(350);
    pruefe(n(name + ': Markieren trifft die gewählte Zeile'), await ev(page, `UI.querySelector('.zielm .on[data-j] span').firstChild.textContent===${JSON.stringify(j)}&&UI.querySelectorAll('.zielm .mr .on').length===1&&zlReiter===1`) && await ev(page, `S.ziele.some(k=>k&&gT((goalTeile().side.find(x=>x.k===k)||{}).t||'')===${JSON.stringify(j)})||nebenziele().length===0`), j);
    // Antippen des ersten Reiters
    await page.locator('.zielm .mr button').first().click(); await sleep(200);
    pruefe(n(name + ': Reiter lässt sich antippen'), await ev(page, "UI.querySelectorAll('.zielm .mr button')[0].classList.contains('on')"));
    await page.keyboard.press('Escape'); await sleep(250); pruefe(n(name + ': schließt sich'), await ev(page, '!stack.length&&window.__f===1'));
  }
  // Ganz am Anfang und der unveränderte alte Stand
  await page.evaluate(s => { window.__st = s; }, STAND);
  for (const [name, code] of [['alt', 'S=JSON.parse(JSON.stringify(window.__st));0'], ['anfang', 'S.flags={intro:1};S.chap=1;S.party=S.party.slice(0,1);S.quest={};S.pq={};S.map="burg";S.ziele=[];0']]) {
    await ev(page, code); await auf(page); await bild(page, `${name}-${lang}`); pruefe(n(name + ': Liste öffnet sich'), await ev(page, "!!UI.querySelector('.zielm')"));
    if (ARG.zeig) console.log(name, JSON.stringify(await fristen(page))); await page.keyboard.press('Escape'); await sleep(200);
  }
  await ctx.close();
}
await Promise.all((ARG.nur || 'de,en').split(',').map(lauf));
const schlecht = ergebnisse.filter(e => !e[1]);
console.log(`${ergebnisse.length - schlecht.length}/${ergebnisse.length} bestanden`); if (fehler.length) console.log('JS-Fehler:\n' + [...new Set(fehler)].join('\n'));
await browser.close(); server.close(); process.exit(schlecht.length || fehler.length ? 1 : 0);
