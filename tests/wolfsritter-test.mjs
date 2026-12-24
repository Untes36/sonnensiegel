// Test für die Wolfsritter (js/wolfsritter.js)
// Aufruf (im Ordner tests):  node wolfsritter-test.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'wolfsritter'); fs.mkdirSync(OUT, { recursive: true });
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

// ---------- 1. Bilder der neuen Figuren ----------
async function bilder() {
  const f = { name: 'bilder', lang: 'de' };
  const { ctx, page } = await seite(f);
  const url = await ev(page, `(()=>{const c=document.createElement('canvas');c.width=760;c.height=420;const x=c.getContext('2d');x.fillStyle='#3a5a3a';x.fillRect(0,0,760,420);x.imageSmoothingEnabled=false;
    const P=['idle','strike','cast','hurt'];let y=10;
    for(const[k,s,fl]of[['wolfsritter',3,1],['wolfsritterin',3,1],['kriegswolf',3,1],['wulfhart',2,0]]){P.forEach((p,i)=>fig({...LK[k],pose:p,fr:0,sw:0,eye:p==='hurt'?'hurt':'open'},20+i*180,y+(k==='wulfhart'?30:0),s,{ctx:x,hd:1,flip:!!fl}));y+=k==='wulfhart'?0:100}
    return c.toDataURL()})()`);
  fs.writeFileSync(path.join(OUT, 'figuren.png'), Buffer.from(url.split(',')[1], 'base64'));
  const url2 = await ev(page, `(()=>{const c=document.createElement('canvas');c.width=520;c.height=140;const x=c.getContext('2d');x.fillStyle='#3a5a3a';x.fillRect(0,0,520,140);x.imageSmoothingEnabled=false;
    ['wolfsritter','wolfsritterin','kriegswolfK','asche','ragna','wulfhartP'].forEach((k,i)=>fig({...LK[k],pose:'idle'},10+i*85,20,4,{ctx:x}));return c.toDataURL()})()`);
  fs.writeFileSync(path.join(OUT, 'karte-figuren.png'), Buffer.from(url2.split(',')[1], 'base64'));
  await ctx.close(); log('Bilder fertig');
}

// ---------- 2. Kapitel 3: Wache und Zwinger ----------
async function zwinger(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, KAP3);
  if (!f.wolf) await ev(page, "S.party=S.party.filter(m=>m.id!=='wolf');S.flags.wolf=0;0");
  await sleep(500); await shot(page, f.name + '-stadt');
  const da = JSON.parse(await ev(page, "JSON.stringify(ents().filter(e=>['wrw1','wrw2','wrwh','ragna','asche','zwolf'].includes(e.id)).map(e=>e.id))"));
  const rv = await ev(page, 'S.riss.length');
  await ev(page, "run(talkWolfswache);0"); await bis(page, ruhig, 30000);
  await ev(page, "run(talkRagna);0");
  let geschossen = false;
  const t0 = Date.now();
  while (Date.now() - t0 < 60000) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (!geschossen && await ev(page, "[...document.querySelectorAll('#ui .box')].some(n=>/Ragna/.test(n.innerText))").catch(() => false)) { await sleep(700); await shot(page, f.name + '-ragna'); geschossen = true; }
    if (await ev(page, "!!S.flags.zwinger&&" + ruhig).catch(() => false)) break;
    await sleep(r === 'warten' ? 60 : 25);
  }
  const erg = JSON.parse(await ev(page, "JSON.stringify({zwinger:S.flags.zwinger,riss:S.riss.includes('zwinger'),hinweis:S.flags.wrHinweis})"));
  erg.rissNeu = (await ev(page, 'S.riss.length')) - rv;
  const abw = [];
  if (da.length !== 6) abw.push('Figuren in Aurenhall: ' + da.join(','));
  if (!erg.zwinger || !erg.riss || erg.rissNeu !== 1) abw.push('Zwinger: ' + JSON.stringify(erg));
  if (f.wolf && !erg.hinweis) abw.push('Wache hat keinen Hinweis auf Ragna gegeben');
  const tx = (await texte(page, f)).filter(t => /Ragna|Asche|Nox|Wolf|wolf|Zwinger|kennel/i.test(t)).slice(0, 40);
  ergebnisse.push({ name: f.name, abw, texte: [JSON.stringify(erg), ...tx] }); log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}

// ---------- 3. Kapitel 4: Jagd, Palastwachen als Gegner, Wulfhart, Magnus ----------
async function kap4(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, ROUTE);
  const abw = [];
  const foes = JSON.parse(await ev(page, "JSON.stringify(ents().filter(e=>e.foe&&/^wrw/.test(e.id)).map(e=>e.id))"));
  if (foes.length !== 2) abw.push('Palastwachen sind keine Gegner: ' + foes.join(','));
  // Jagd draußen (zweimal: erstes Mal mit Szene)
  await ev(page, "S.map='feld';placePlayer(10,10);S.clk=20;run(wrJagd);0");
  await bis(page, 'B&&B.en&&B.en.length>0', 30000); await sleep(1200); await shot(page, f.name + '-jagd');
  const jagdIds = await ev(page, "B.en.map(e=>e.id).join(',')");
  if (await bis(page, '!!S.flags.wrJagd1&&' + ruhig, 120000) !== 'ok') abw.push('Jagd endet nicht');
  if (!/wolfsritter|kriegswolf/.test(jagdIds)) abw.push('Jagd-Gegner falsch: ' + jagdIds);
  // Zufallskampf-Bedingung
  const ok = await ev(page, "(()=>{let n=0;for(let i=0;i<2000;i++)if(wrJagdOk())n++;return n})()");
  if (ok < 200 || ok > 450) abw.push('Jagd-Wahrscheinlichkeit seltsam: ' + ok + '/2000');
  const nachts = await ev(page, "(()=>{S.clk=300;let n=0;for(let i=0;i<500;i++)if(wrJagdOk())n++;S.clk=20;return n})()");
  if (nachts) abw.push('Jagd auch nachts');
  // Wulfhart vor der Kathedrale
  await ev(page, `S.map='stadt';placePlayer(13,6);__R.vorgabe=[[${JSON.stringify(f.wahlRx)},${f.wahl}]];window.__rd=null;run(async()=>{window.__rd=await routeDeny()});0`);
  await bis(page, 'B&&B.en&&B.en.some(e=>e.id==="wulfhart")', 60000); await sleep(1500); await shot(page, f.name + '-wulfhart');
  await bis(page, '!!S.flags.wulfhartW&&' + ruhig, 240000);
  const wu = JSON.parse(await ev(page, "JSON.stringify({w:S.flags.wulfhart,wahl:S.flags.wulfhartW,rd:window.__rd})"));
  if (!wu.w || wu.wahl !== f.wahl + 1 || wu.rd !== true) abw.push('Wulfhart: ' + JSON.stringify(wu));
  // Zweiter Versuch: jetzt kein Wulfhart mehr, Weg frei
  const zweit = await ev(page, "(async()=>{return await routeDeny()})()");
  if (zweit !== false) abw.push('Nach Wulfhart ist die Kathedrale noch gesperrt');
  // Magnus mit Wolfsritter und Kriegswolf
  await ev(page, "S.map='dom';placePlayer(10,4);S.flags.aurelBoss=1;run(bossMagnus);0");
  await bis(page, 'B&&B.en&&B.en.some(e=>e.id==="magnus")', 60000); await sleep(1500); await shot(page, f.name + '-magnus');
  const mIds = await ev(page, "B.en.map(e=>e.id).join(',')");
  if (!/wolfsritter/.test(mIds) || /kritter/.test(mIds)) abw.push('Magnus-Gegner: ' + mIds);
  await bis(page, '!!S.flags.magnus&&' + ruhig, 240000);
  if (!await ev(page, '!!S.flags.magnus')) abw.push('Magnus-Kampf nicht beendet');
  const tx = (await texte(page, f)).filter(t => /Wulfhart|Grau|Wolf|wolf|Nox|Hörner|Horns|Magnus/i.test(t)).slice(0, 60);
  ergebnisse.push({ name: f.name, abw, texte: [mIds, JSON.stringify(wu), ...tx] }); log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}

// ---------- 4. Alter Spielstand aus Kapitel 3 ----------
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
  await ev(page, "S.map='stadt';placePlayer(13,7);0"); await sleep(600); await shot(page, 'altstand-stadt');
  const da = await ev(page, "ents().filter(e=>['wrw1','ragna'].includes(e.id)).length");
  if (vor.chap >= 3 && da !== 2) abw.push('Wolfsritter fehlen im alten Stand: ' + da);
  ergebnisse.push({ name: f.name, abw, texte: [JSON.stringify(vor)] }); log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}

const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['bilder', () => bilder()],
  ['zwinger-de', () => zwinger({ name: 'zwinger-de', lang: 'de', wolf: 1 })],
  ['zwinger-en-kaela', () => zwinger({ name: 'zwinger-en-kaela', lang: 'en', fem: 1, wolf: 1 })],
  ['zwinger-ohne-wolf', () => zwinger({ name: 'zwinger-ohne-wolf', lang: 'de', wolf: 0 })],
  ['kap4-de-verschonen', () => kap4({ name: 'kap4-de-verschonen', lang: 'de', wahlRx: 'Wulfhart', wahl: 0 })],
  ['kap4-en-richten', () => kap4({ name: 'kap4-en-richten', lang: 'en', wahlRx: 'Wulfhart', wahl: 1 })],
  ['altstand', () => altstand()],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Wolfsritter-Test\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n<details><summary>Texte</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
console.log(md.slice(0, 6000));
await browser.close(); server.close();
