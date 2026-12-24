// Test für Imperias Vergangenheit (js/imperia.js)
// Aufruf (im Ordner tests):  node imperia-test.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'imperia'); fs.mkdirSync(OUT, { recursive: true });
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
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Nyra', 'Adela', 'Imma', 'Livia'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };


// ---------- Hilfen ----------
async function bis(page, bed, ms) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (await ev(page, bed).catch(() => false)) return 'ok';
    await sleep(r === 'warten' ? 60 : 25);
  }
  return 'zeit';
}
const ruhig = "mode==='walk'&&!stack.length&&!busy&&!B";
const shot = (page, n) => page.screenshot({ path: path.join(OUT, n + '.png') });
async function texte(page, f) {
  const R = await ev(page, '({texte:[...__R.texts]})');
  if (f.lang === 'en') for (const t of R.texte) if (deutsch(t)) deutschReste.set(t, f.name);
  return R.texte;
}
const KAP3 = `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,wald:1,hexe:1,ch3:1,stadt:1,riss22:1,ttDone:1,ttInit:1});
  S.chap=3;S.seal=true;S.riss=['vogel','puppe','seite','brot','logbuch','brief','urkunde','buch','kette'];
  for(const id of ['lyra','brann'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=18;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.map='stadt';placePlayer(4,6);S.clk=20;save();return 1})()`;
const ROUTE = `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,hexe:1,bericht3:1,archiv:1,koloss:1,ch3:1,klamm:1,stein:1,hoehle:1,stadt:1,stadtR:1,turmTop:1,riss22:1,livGrab:1,route:1,vorNacht:1,ttDone:1,ttInit:1,zwinger:1});
  S.chap=4;S.seal=false;S.riss=[];let i=0;while(S.riss.length<22)S.riss.push('t'+i++);
  for(const id of ['lyra','cassian'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=30;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.items.aether=10;S.map='stadt';placePlayer(13,7);S.clk=20;save();return 1})()`;

// ---------- 1. Beide Spuren, Aussprache, Folgen ----------
async function geschichte(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  const abw = [], soll = (ok, t) => { if (!ok) abw.push(t); };
  const lauf = async (code, name, vorgabe = '[]') => { await ev(page, `__R.vorgabe=${vorgabe};run(async()=>{${code}});0`); await sleep(100); if (await bis(page, ruhig, 90000) !== 'ok') abw.push(name + ' endet nicht'); };
  const sah = async re => (await ev(page, '({t:[...__R.texts]})')).t.some(t => re.test(t));
  await ev(page, KAP3);
  await ev(page, `for(const id of ['brann','cassian'])if(!has(id))S.party.push(mkMember(id,1));Object.assign(S.flags,{archiv:1,archivar:1,kdaem:1,nyra:1,predig:1,predigK:4,mondPredigt:1,kontakt_daemmerung:2,wiegenlied:1${f.halle ? ',hsDa_d:1,hs_daemmerung:1' : ''}});0`);
  soll(!await ev(page, "ipReif()||S.flags.ipWahr"), 'Aussprache zu früh möglich');
  for (const [map, id, x, y, fl] of [['kessel', 'ipkerze', 5, 9, 'ipKerze'], ['archiv', 'ipakte', 18, 2, 'ipAkte']]) {
    await ev(page, `S.map='${map}';placePlayer(${x},${y});0`); await sleep(700); await shot(page, f.name + '-' + map);
    const o = JSON.parse(await ev(page, `JSON.stringify({da:ents().filter(e=>e.id==='${id}').length,zu:ents().filter(e=>e.x===${x}&&e.y===${y - 1}).map(e=>e.id),ziel:fqSide().some(z=>z.k==='${id}'),frei:!solidAt(${x},${y})})`));
    soll(o.da === 1 && o.zu.length === 1 && o.ziel && o.frei, map + ': ' + JSON.stringify(o));
    await page.keyboard.press('ArrowUp'); await sleep(300); await page.keyboard.press('Enter'); await sleep(900); await shot(page, f.name + '-' + map + '-text');
    soll(await bis(page, `!!S.flags.${fl}&&` + ruhig, 60000) === 'ok', id + ' endet nicht');
    soll(!await ev(page, `fqSide().some(z=>z.k==='${id}')`), id + ': Nebenziel bleibt'); await lauf(`await ents().find(e=>e.id==='${id}').talk()`, id + ' zweites Mal');
  }
  soll(await ev(page, "S.riss.includes('imma')"), 'Riss fehlt'); soll(await ev(page, "fqSide().some(z=>z.k==='ipwahr')"), 'Ziel Aussprache fehlt');
  if (f.halle) { await ev(page, "S.map='glashalle';placePlayer(9,5);0"); for (let i = 0; i < 3; i++) await lauf("await ents().find(e=>e.id==='adela').talk()", 'Adela'); await lauf("await ents().find(e=>e.id==='ignacius').talk()", 'Aussprache', '[[/trusted|vertraut/,0]]'); }
  else { await ev(page, "S.map='stadt';S.clk=20;placePlayer(3,9);0"); soll(!await ev(page, "ents().some(e=>e.id==='praed')"), 'am Tag in der Gasse');
    await ev(page, "S.clk=260;0"); soll(await ev(page, "ents().some(e=>e.id==='praed')"), 'nachts nicht in der Gasse'); await sleep(500); await lauf("await ents().find(e=>e.id==='praed').talk()", 'Aussprache', '[[/trusted|vertraut/,1]]');
    soll(!await ev(page, "ents().some(e=>e.id==='praed')"), 'bleibt nach der Aussprache stehen'); }
  soll(await ev(page, "S.flags.ipWahr===1&&S.flags.ipWort===" + (f.halle ? 1 : 2)), 'Schalter: ' + await ev(page, "[S.flags.ipWahr,S.flags.ipWort].join()")); soll(!await ev(page, "fqSide().some(z=>z.k==='ipwahr')"), 'Ziel Aussprache bleibt');
  soll(await ev(page, "BOSSRUF.ignacius[0].startsWith('Bleibt')"), 'Kampfruf');
  await ev(page, "window.__k=battle;battle=async()=>'win';0");
  // Zusätze in der Höhle
  await lauf("await sz('dBruch');await sz('dVoll2');await sz('dBruch2');await sz('nyraNach')", 'Höhle');
  // Kathedrale: erlöst, erschlagen, Imperia schon tot
  await ev(page, ROUTE); await ev(page, "Object.assign(S.flags,{magnus:1,kontakt_daemmerung:2,wiegenlied:1,ipWahr:1});S.map='dom';placePlayer(10,6);0");
  await lauf('await mondlose()', 'Mondlose erlöst', '[[/./,0]]'); soll(await sah(/Du frierst ja|You’re freezing/), 'Livia erkennt Imperia nicht');
  await ev(page, "delete S.flags.mondlose;0"); await lauf('await mondlose()', 'Mondlose erschlagen', '[[/./,1]]'); soll(await ev(page, "S.flags.livia===2") && await sah(/Nur ein Lied, habe ich gesagt\.$|^Just one song, I said\.$/), 'Imperia nach dem Schlag fehlt');
  await ev(page, "S.flags.hsIgn=1;delete S.flags.mondlose;delete S.flags.domHilfe;delete S.flags.df2;__R.texts.clear();0"); await lauf('await domHelfer();await mondlose()', 'Imperia tot', '[[/./,0]]');
  soll(!await sah(/^Imperia$/), 'tote Imperia spricht'); soll(await ev(page, "S.flags.df2===1"), 'Nyra hilft nicht');
  // Abspann in allen Fassungen
  const ab = JSON.parse(await ev(page, `JSON.stringify([['urteil',1,0,0],['wandel',2,0,0],['wahrheit',0,0,0],['urteil',1,1,0],['hain',0,0,0],['nacht',0,0,0],['nacht',0,0,1],['licht',0,0,0]].map(([a,l,t,b])=>{S.flags.livia=l;S.flags.hsIgn=t;S.flags.hsNachtB=b;const L=absTafeln(a),k=L.filter(t=>t.n==='Imperia');return[a,k.length,k[0]?gT(k[0].t):'',L[L.length-1].n]}))`));
  for (const [a, n, t, z] of ab) { soll(n === (a === 'licht' ? 0 : 1), 'Abspann ' + a + ': ' + n + ' Tafeln'); soll(z !== 'Imperia', 'Abspann ' + a + ' endet mit Imperia'); if (f.lang === 'en' && deutsch(t)) deutschReste.set(t, f.name); }
  const tb = JSON.parse(await ev(page, "JSON.stringify([...TB.filter(e=>/^imma/.test(e.k)).flatMap(e=>[e.n,...e.t]),RISS_K.imma,...BOSSRUF.ignacius].map(t=>gT(t)))"));
  if (f.lang === 'en') for (const t of tb) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f); soll(!alle.some(t => /undefined|\{[^}]*\|/.test(t)), 'kaputter Text');
  ergebnisse.push({ name: f.name, abw, texte: alle.slice(-140) }); log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}

// ---------- 2. Alter Spielstand aus Kapitel 3 ----------
async function altstand() {
  const f = { name: 'altstand', lang: 'de' };
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  const st = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
  await ev(page, `localStorage.setItem('sonnensiegel-v1',${JSON.stringify(st)});0`);
  await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT);
  await warteAuf(page, "mode==='title'&&stack.length>0");
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(200); }
  await bis(page, ruhig, 30000);
  const abw = [];
  const vor = JSON.parse(await ev(page, "JSON.stringify({map:S.map,chap:S.chap})"));
  await ev(page, "S.flags.kessel=1;S.map='kessel';placePlayer(5,9);0"); await sleep(600); await shot(page, 'altstand-kessel');
  const stein = await ev(page, "ents().filter(e=>e.id==='ipkerze').length");
  if (stein !== 1) abw.push('Fenster fehlt im alten Stand');
  await ev(page, "run(ipKerze);0"); if (await bis(page, '!!S.flags.ipKerze&&' + ruhig, 60000) !== 'ok') abw.push('Fenster endet nicht');
  await ev(page, 'save();0'); await page.reload(); await page.waitForFunction(() => window.__ev); await warteAuf(page, "mode==='title'&&stack.length>0");
  if (!/"ipKerze":1/.test(await ev(page, "localStorage.getItem('sonnensiegel-v1')||''"))) abw.push('Fenster nicht gespeichert');
  ergebnisse.push({ name: f.name, abw, texte: [JSON.stringify(vor)] }); log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}

const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['gasse-de', () => geschichte({ name: 'gasse-de', lang: 'de' })],
  ['halle-en-kaela', () => geschichte({ name: 'halle-en-kaela', lang: 'en', fem: 1, halle: 1 })],
  ['altstand', () => altstand()],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Imperia-Test\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n<details><summary>Texte</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
console.log(md.slice(0, 6000));
await browser.close(); server.close();
