// Test für die Jagd auf die Schattenreiter (js/reiterjagd.js)
// Aufruf (im Ordner tests):  node reiterjagd-test.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'reiterjagd'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf'];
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

const KAP = (ch, frei) => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,rHirte:1,wsignal:1,wauftrag:1,wk:1,wf1:1,wf2:1,bericht:1,kessel:1,khaus:1,kgrab:1,kbanner:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,ef1:1,ef2:1,ef3:1,ef4:1,tarek2:1${ch > 2 ? ',hexe:1,ch3:1' : ''}});
  S.chap=${ch};S.seal=${!frei};S.riss=['vogel','puppe'];
  for(const id of ['lyra','brann','cassian','wolf'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=${ch > 2 ? 24 : 18};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.map='wacht';placePlayer(9,10);S.clk=20;save();return 1})()`;
// Kürzester Weg vom Eingang bis neben die Figur; stellt Kael davor und spricht sie an
const HIN = (map, id, von) => `(()=>{S.map='${map}';placePlayer(${von});const M=MAPS.${map},es=ents(),z=es.find(e=>e.id==='${id}');if(!z)return 'fehlt';
  const zu=new Set(es.map(e=>e.x+','+e.y)),h=M.rows.length,w=M.rows[0].length,q=[[${von}]],s=new Set(['${von}'.replace(' ','')]);
  while(q.length){const[x,y]=q.shift();const d=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const X=x+d[i][0],Y=y+d[i][1];if(X===z.x&&Y===z.y){placePlayer(x,y);S.dir=i;return 'ok'}
    if(X<0||Y<0||X>=w||Y>=h||s.has(X+','+Y)||zu.has(X+','+Y)||SOLID.has(tileAt(M,X,Y)))continue;s.add(X+','+Y);q.push([X,Y])}}
  return 'kein Weg'})()`;

async function jagd(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0');   await ev(page, KAP(f.ch || 2, f.frei)); await ev(page, `__R.vorgabe=[[/vorlesen|Read out/,${f.weg}],[/anlegen|Equip|equip/,0]];0`);
  const ziel = () => ev(page, "(fqSide().find(z=>z.k==='reiterjagd')||{t:''}).t");
  const geh = async (map, id, von, n, bild) => {
    const zv = await ev(page, "JSON.stringify((fqSide().find(z=>z.k==='reiterjagd')||{}).z)");
    if (!zv || JSON.parse(zv).map !== map) abw.push(`Pfeil zeigt nicht nach ${map}: ${zv}`);
    const r = await ev(page, HIN(map, id, von)); if (r !== 'ok') { abw.push(`${id}: ${r}`); return; }
    await sleep(700); if (bild) await shot(page, `${f.name}-${bild}`);
    await page.keyboard.press('Enter'); await sleep(900);
    if (!await ev(page, 'stack.length>0||busy')) abw.push(id + ': Ansprechen öffnet nichts');
    if (bild) await shot(page, `${f.name}-${bild}-text`);
    if (await bis(page, n + '&&' + ruhig, 400000) !== 'ok') abw.push(`${id} endet nicht`);
  };
  await geh('wacht', 'rudger', '9,12', 'S.flags.rj===1');
  await geh('feld', 'rjspur', '1,8', 'S.flags.rj===2', 'spur');
  await ev(page, 'S.clk=20;0');
  await geh('moor', 'rjlanze', '24,10', '!!S.flags.rjTag', 'moor-tag');
  if (await ev(page, 'S.flags.rj') !== 2) abw.push('Moor bei Tag geht zu weit');
  await ev(page, 'S.clk=250;0');
  await geh('moor', 'rjlanze', '24,10', 'S.flags.rj===3', 'moor-nacht');
  await ev(page, 'S.clk=20;0');
  await geh('stadt', 'walburga', '26,8', 'S.flags.rj===4', 'walburga');
  if (!f.frei && !await ev(page, "S.riss.includes('reiter')")) abw.push('Riss fehlt');
  await ev(page, 'for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0');
  if (f.kampfbild) { // Bilder aus dem Endkampf
    await ev(page, HIN('kessel', 'rittmeister', '12,1')); await sleep(900); await shot(page, f.name + '-kessel');
    await ev(page, "window.__p=0;run(rjFinale);0");
    while (!await ev(page, '!!B&&!!UI.querySelector(".menu.cmd")')) { await ev(page, '__bot()'); await sleep(60); }
    await shot(page, f.name + '-kampf');
    await ev(page, "{const e=B.en[0];bossZeig(e,FAEH.rittmeister[0],B.pa[0],BA_BILD.rittmeister['Ritt nach Kessel']);0}");
    for (const [i, ms] of [[1, 500], [2, 350], [3, 250], [4, 250], [5, 250]]) { await sleep(ms); await shot(page, `${f.name}-ritt${i}`); }
    await sleep(2500);
    if (await bis(page, 'S.flags.rj===5&&' + ruhig, 400000) !== 'ok') abw.push('Endkampf endet nicht');
  } else await geh('kessel', 'rittmeister', '12,1', 'S.flags.rj===5', 'kessel');
  if (await ev(page, 'S.flags.rjW') !== f.weg + 1) abw.push('falscher Ausgang');
  const g = await ev(page, "['rjsporen','nachteisen'].map(k=>(S.gear[k]||0)+S.party.filter(m=>m.eq.r===k).length).join()"); if (g !== (f.weg ? '0,1' : '1,0')) abw.push('Belohnung: ' + g);
  await ev(page, "S.map='feld';S.clk=250;0"); if (!await ev(page, 'riderOk()')) abw.push('Überfälle danach falsch');
  await ev(page, 'S.clk=20;0');
  await geh('stadt', 'walburga', '26,8', 'S.flags.rjWal===1', 'dank');
  if (await ziel()) abw.push('Nebenziel bleibt stehen');
  for (const [m, id, von] of [['stadt', 'walburga', '26,8'], ['wacht', 'rudger', '9,12'], ['wacht', 'rudger', '9,12']]) { await ev(page, HIN(m, id, von)); await sleep(200); await page.keyboard.press('Enter'); await sleep(400); if (await bis(page, ruhig, 60000) !== 'ok') abw.push(id + ' danach endet nicht'); }
  if (await ev(page, 'S.flags.rjRud') !== 1) abw.push('Rudger sagt nichts dazu');
  { await ev(page, "S.map='feld';placePlayer(10,10);S.clk=250;run(riderAmbush);0"); await sleep(300); if (await bis(page, ruhig, 300000) !== 'ok') abw.push('Einzelner Reiter endet nicht'); if (f.weg === 0 && !await ev(page, '!!S.flags.rjAlt')) abw.push('Alter Reiter ohne Gespräch'); }
  const tb = JSON.parse(await ev(page, "JSON.stringify([...TB.filter(e=>e.k==='reiterjagd').flatMap(e=>[e.n,...e.t]),...['schattenreiter','rittmeister'].flatMap(k=>[EN[k].n,...LORE[k],...EN[k].lines,...FAEH[k].flatMap(x=>[x.n[0],...(x.v?['Roderich '+x.v[0]]:[])])])].map(t=>gT(t)))"));
  if (f.lang === 'en') for (const t of tb) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f);
  if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.find(t => /\bKael\b/.test(t)));
  ergebnisse.push({ name: f.name, abw, texte: alle.slice(-170) }); log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}

// Alter Spielstand aus Kapitel 3: Aufgabe startet, wird gespeichert und geladen
async function altstand() {
  const f = { name: 'altstand', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  const laden = async () => { await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(200); } await bis(page, ruhig, 30000); };
  await ev(page, `localStorage.setItem('sonnensiegel-v1',${JSON.stringify(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'))});0`);
  await laden();
  if (!/Rudger/.test(await ev(page, "(fqSide().find(z=>z.k==='reiterjagd')||{t:''}).t"))) abw.push('Nebenziel fehlt');
  for (let i = 0; i < 4 && !await ev(page, '!!S.flags.rj'); i++) { const r = await ev(page, HIN('wacht', 'rudger', '9,12')); if (r !== 'ok') { abw.push('Rudger: ' + r); break; } await sleep(300); await page.keyboard.press('Enter'); await sleep(400); await bis(page, ruhig, 60000); }
  await laden();
  if (await ev(page, 'S.flags.rj') !== 1) abw.push('Aufgabe nicht gespeichert');
  // Auf dem Weg ohne Siegel (Kapitel 4) ruht die Aufgabe
  await ev(page, 'S.flags.route=1;S.chap=4;0'); if (await ev(page, "S.map='stadt',ents().some(e=>e.id==='walburga')||fqSide().some(z=>z.k==='reiterjagd')")) abw.push('Aufgabe in Kapitel 4 noch da');
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['siegel-namen-de', () => jagd({ name: 'siegel-namen-de', lang: 'de', weg: 0, kampfbild: 1 })],
  ['siegel-tod-de', () => jagd({ name: 'siegel-tod-de', lang: 'de', weg: 1 })],
  ['frei-namen-en-kaela', () => jagd({ name: 'frei-namen-en-kaela', lang: 'en', fem: 1, frei: 1, ch: 3, weg: 0 })],
  ['siegel-tod-en-kaela', () => jagd({ name: 'siegel-tod-en-kaela', lang: 'en', fem: 1, ch: 3, weg: 1 })],
  ['altstand', () => altstand()],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Reiterjagd-Test\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n<details><summary>Texte</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
console.log(md.slice(0, 6000));
await browser.close(); server.close();
