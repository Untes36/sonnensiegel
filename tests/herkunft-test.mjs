// Test für die Hinweise auf die Herkunft der Nachtwesen (js/herkunft.js)
// Aufruf (im Ordner tests):  node herkunft-test.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'herkunft'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian'];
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

// ---------- 1. Alle Hinweise nacheinander ----------
async function hinweise(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  const abw = [], lauf = async (code, name) => { await ev(page, `run(async()=>{${code}});0`); await sleep(100); if (await bis(page, ruhig, 60000) !== 'ok') abw.push(name + ' endet nicht'); };
  await ev(page, f.frei ? ROUTE : KAP3);
  await ev(page, `for(const id of ['lyra','brann','cassian','wolf'])if(!has(id))S.party.push(mkMember(id,1));Object.assign(S.flags,{archiv:1,archivar:1,hedda:1,kreisHilfe:1,zwinger:1,gf1:1,gf2:1,gf3:1});${f.frei ? "S.flags.halbwolf=1;S.flags.bund='kreis';" : ''}0`);
  // Liegen die Fundorte erreichbar?
  for (const [map, id, x, y] of [['wald', 'hkstein', 16, 2], ['archiv', 'hkbuch', 13, 2]]) {
    await ev(page, `S.map='${map}';placePlayer(${x},${y});0`); await sleep(700); await shot(page, f.name + '-' + map);
    const o = JSON.parse(await ev(page, `JSON.stringify({da:ents().filter(e=>e.id==='${id}').length,zu:ents().filter(e=>e.x===${x}&&e.y===${y - 1}).length,ziel:fqSide().some(z=>z.k==='${id}'),frei:!solidAt(${x},${y})})`));
    if (o.da !== 1 || o.zu !== 1 || !o.ziel || !o.frei) abw.push(map + ': ' + JSON.stringify(o));
    await page.keyboard.press('ArrowUp'); await sleep(300); await page.keyboard.press('Enter'); await sleep(500);
    if (!await ev(page, 'stack.length>0||busy')) abw.push(map + ': Ansprechen öffnet nichts');
    await sleep(700); await shot(page, f.name + '-' + map + '-text');
    if (await bis(page, `!!S.flags.${id === 'hkstein' ? 'hkStein' : 'hkBuch'}&&` + ruhig, 60000) !== 'ok') abw.push(id + ' endet nicht');
    if (await ev(page, `fqSide().some(z=>z.k==='${id}')`)) abw.push(id + ': Nebenziel bleibt stehen');
    await lauf(`await ents().find(e=>e.id==='${id}').talk()`, id + ' zweites Mal');
  }
  await ev(page, "S.map='garten';placePlayer(7,5);0"); await lauf('await talkHedda()', 'Hedda');
  await ev(page, "S.map='stadt';placePlayer(4,5);0"); await lauf('await talkRagna()', 'Ragna');
  const fl = JSON.parse(await ev(page, 'JSON.stringify([S.flags.hkStein,S.flags.hkBuch,S.flags.hkHedda,S.flags.kaefig])'));
  if (fl.some(x => x !== 1)) abw.push('Schalter: ' + JSON.stringify(fl));
  // Geänderte ältere Szenen: Werwolf, Hain, Emmerich, Livia, beide Enden (Kämpfe gelten als gewonnen)
  await ev(page, "window.__k=battle;battle=async()=>'win';S.map='feld';placePlayer(10,10);S.flags.wiegenlied=1;S.flags.liedKampf=3;0");
  await ev(page, "S.flags.wolfNein=0;__R.vorgabe=[[/./,1]];0"); await lauf('await nwAngebot()', 'Werwolf');
  await lauf('await fqHain()', 'Hain'); await lauf('await fqDeserteur()', 'Emmerich');
  if (f.frei) {
    await ev(page, "S.map='dom';placePlayer(10,6);__R.vorgabe=[[/./,0]];S.flags.magnus=1;0"); await lauf('await mondlose()', 'Mondlose');
    if (await ev(page, 'S.flags.livia') !== 1) abw.push('Livia nicht erlöst');
    await lauf("await endeLivia('wandel');await endeLivia('urteil')", 'Enden');
    await lauf("S.flags.livia=2;await endeLivia('urteil')", 'Ende ohne Erlösung');
  }
  // Tagebuch und Bestiarium in allen Stufen
  const tb = JSON.parse(await ev(page, "JSON.stringify([...TB.filter(e=>['hkstein','hkbuch','kaefig'].includes(e.k)).flatMap(e=>[e.n,...e.t]),...['werwolf','werwolfalt','vampir','vampirin'].flatMap(k=>[...LORE[k],...EN[k].lines]),...Object.keys(SZ).flatMap(k=>SZ[k].map(r=>r[1])).filter(t=>/Ruprecht/.test(t)),...fqSide().map(z=>z.t)].map(t=>gT(t)))"));
  if (f.lang === 'en') for (const t of tb) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f);
  if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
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
  await ev(page, "S.map='wald';placePlayer(16,2);0"); await sleep(600); await shot(page, 'altstand-wald');
  const stein = await ev(page, "ents().filter(e=>e.id==='hkstein').length");
  if (stein !== 1) abw.push('Wächterstein fehlt im alten Stand');
  await ev(page, "run(hkStein);0"); if (await bis(page, '!!S.flags.hkStein&&' + ruhig, 60000) !== 'ok') abw.push('Stein endet nicht');
  await ev(page, 'save();0'); await page.reload(); await page.waitForFunction(() => window.__ev); await warteAuf(page, "mode==='title'&&stack.length>0");
  if (!/"hkStein":1/.test(await ev(page, "localStorage.getItem('sonnensiegel-v1')||''"))) abw.push('Stein nicht gespeichert');
  ergebnisse.push({ name: f.name, abw, texte: [JSON.stringify(vor)] }); log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}

const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['siegel-de', () => hinweise({ name: 'siegel-de', lang: 'de' })],
  ['frei-de', () => hinweise({ name: 'frei-de', lang: 'de', frei: 1 })],
  ['siegel-en-kaela', () => hinweise({ name: 'siegel-en-kaela', lang: 'en', fem: 1 })],
  ['frei-en-kaela', () => hinweise({ name: 'frei-en-kaela', lang: 'en', fem: 1, frei: 1 })],
  ['altstand', () => altstand()],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Herkunft-Test\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n<details><summary>Texte</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
console.log(md.slice(0, 6000));
await browser.close(); server.close();
