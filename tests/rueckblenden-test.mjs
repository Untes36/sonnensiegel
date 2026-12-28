// Test für die drei späten Rückblenden (js/rueckblenden.js) und das Gespräch in Kapitel 10
// Aufruf (im Ordner tests):  node rueckblenden-test.mjs   (--bild macht Bilder, --nur=kette-de, --sichtbar)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'rueckblenden'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia', 'Tomek', 'Mila', 'Hanne', 'Tobi', 'Linhart', 'Jorin', 'Rieke', 'Gottlieb', 'Lotte', 'Bertram', 'Grete', 'Hilde', 'Harm', 'Wenzel', 'Korbin', 'Mara', 'Morgensang', 'Ansgar', 'Theda'];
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
const wahl = a => `__R.vorgabe=${JSON.stringify(a)}.map(([r,i])=>[new RegExp(r),i]);0`;
// Stand auf dem Weg nach Aurenhall, Kael steht in der Stadt. k6, k7: Kapitel vorbei
const STAND = f => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,feld:1,dorf:1,wacht:1,jost:1,f1:1,f2:1,f3:1,hirte:1,rHirte:1,wauftrag:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,tarek1:1,tarek2:1,hexe:1,ch3:1,klamm:1,stein:1,endB:1,archiv:1,koloss:1,bes_dorf:1,bes_feld:1,bund:'',auEnde:1,au:7,auW:'o',route:1,livHinweis:1,vaterWahr:1,k6:7,k6End:1,k6Tobi:2,huegelkoenig:1,wulfhart:1,wulfhartW:1});
  for(const k of K6_ORT)f["k6n_"+k]=1;if(${!f.nur6})Object.assign(f,{k7:6,k7End:1,k7Kinder:1,livGrab:1,turmTop:1});
  S.chap=4;S.seal=false;S.lager={da:{},tro:{},g:{}};S.rbSeen=${JSON.stringify(f.hat || [])};
  for(const id of ${f.allein ? '[]' : "['lyra','cassian','tarek','wolf']"})if(!has(id)&&S.party.length<5)S.party.push(mkMember(id,1));
  if(${!!f.allein})S.party=S.party.filter(m=>m.id==='kael');
  for(const m of S.party){m.lv=40;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.map='stadt';placePlayer(13,8);S.dir=0;S.clk=20;save();return 0})()`;
async function start(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0'); await ev(page, STAND(f));
  await ev(page, wahl([['Rasten\\?|Rest\\?', 0], ['festen Speicherplatz|fixed (save )?slot|permanent', 0], ['drängt nach oben|pushes|rises|forces|surfac', 0], ['Aurelian wartet|Aurelian waits', f.wand ? 1 : 0], ['Eimer steht|bucket stands', f.gleich ? 1 : 0], ['streckt die Hand aus|holds out|extends', f.gehorcht ? 1 : 0]]));
  return { ctx, page, abw };
}
async function ende(f, { ctx, page, abw }) { const t = await texte(page, f); ergebnisse.push({ name: f.name, abw, texte: t }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close(); return t; }
// Spielt laufende Rückblenden zu Ende. Unterwegs: Bilder, und Kael muss immer ein erreichbares Ziel haben
async function traeume(page, f, abw, ms = 240000) {
  const t0 = Date.now(), gesehen = new Set(), folge = [];
  while (Date.now() - t0 < ms) {
    const [rb, map, z, frei] = JSON.parse(await ev(page, `JSON.stringify([S.rb||0,S.map,S.rbF?Object.keys(S.rbF).filter(k=>k!=='t').join('')+(S.rbF.b||''):'',${ruhig}])`));
    if (rb && folge.at(-1) !== rb) folge.push(rb);
    if (rb && frei) { if (!await ev(page, "(()=>{const t=goalTgt();return !!t&&t.map===S.map&&ents().some(e=>e.id===t.id)})()")) abw.push(`kein Ziel in ${rb}/${map}/${z}`); }
    const key = `${rb}-${map}-${z}`;
    if (ARG.bild && rb && !gesehen.has(key) && await ev(page, 'fade<.02')) { gesehen.add(key); await sleep(900); await shot(page, `${f.name}-${String(gesehen.size).padStart(2, '0')}-${key}`); }
    if (!rb && frei && !await ev(page, '!!S.flags.rbSoll')) return folge;
    await ev(page, '__bot()'); await sleep(25);
  }
  abw.push('Rückblenden enden nicht: ' + await ev(page, 'JSON.stringify([S.rb,S.map,S.x,S.y,S.rbF])')); return folge;
}
const ORT = "JSON.stringify([S.map,S.x,S.y])";
const sauber = async (page, abw) => { const r = JSON.parse(await ev(page, "JSON.stringify([S.rb||0,S.rbF||0,BGM||0,document.body.className.split(' ').filter(c=>/^rb/.test(c)).join(),(S.vis||[]).filter(k=>/^rb_/.test(k)).join()])")); if (r.join() !== '0,0,0,,') abw.push('Rest nach der Rückblende: ' + JSON.stringify(r)); };

// Die ganze Nacht: vorNacht spielt, was fehlt, der Reihe nach
async function kette(f) {
  const s = await start(f), { page, abw } = s, ort = await ev(page, ORT);
  await ev(page, 'run(vorNacht);0'); await warteAuf(page, 'S.rb>0||(__bot(),false)', 60000);
  const folge = await traeume(page, f, abw), soll = [5, 6, 7].filter(n => !(f.hat || []).includes(n));
  if (folge.join() !== soll.join()) abw.push(`Reihenfolge ${folge}, erwartet ${soll}`);
  if (await ev(page, ORT) !== ort) abw.push('Kael wacht woanders auf: ' + await ev(page, ORT));
  await sauber(page, abw);
  const tb = JSON.parse(await ev(page, "JSON.stringify([...[5,6,7].map(n=>!!S.tb['rb'+n]),rbNext()])"));
  if (tb.join() !== 'true,true,true,0') abw.push('Tagebuch oder Lagerfeuer: ' + tb);
  for (const n of soll) await ev(page, `for(const e of TB)if(e.k==='rb${n}')__R.texts.add(gT(e.n)),__R.texts.add(gT(e.t[0]));0`);
  await ende(f, s);
}
// Am Lagerfeuer: nach Kapitel 6 nur die 5, nach Kapitel 7 die 6, die 7 nie vor der letzten Nacht
async function feuer(f) {
  const s = await start({ ...f, nur6: 1 }), { page, abw } = s, n = () => ev(page, 'rbNext()');
  if (await n() !== 5) abw.push('nach Kapitel 6: ' + await n());
  await ev(page, 'run(()=>rbFrage(rbNext()));0'); await warteAuf(page, 'S.rb>0||(__bot(),false)', 30000);
  // Mitten in der Erinnerung speichern und laden
  const l = JSON.parse(await ev(page, "(()=>{save();const k=Object.keys(localStorage).map(k=>localStorage.getItem(k)).filter(t=>t&&t.includes('\"rbSeen\"'));return JSON.stringify(k.map(t=>{try{const s=JSON.parse(t),q=s.S||s.s||s;return[q.map,q.rb||0]}catch(e){return['?',String(e)]}}))})()"));
  if (!l.length || l.some(x => x[0] !== 'stadt' || x[1])) abw.push('Spielstand mitten in der Erinnerung: ' + JSON.stringify(l));
  if ((await traeume(page, f, abw)).join() !== '5') abw.push('mehr als die 5');
  await sauber(page, abw);
  if (await n() !== 0) abw.push('6 kommt vor dem Ende von Kapitel 7');
  await ev(page, 'S.flags.k7End=1;0'); if (await n() !== 6) abw.push('nach Kapitel 7: ' + await n());
  await ev(page, 'S.rbSeen.push(6);0'); if (await n() !== 0) abw.push('7 kommt vor der letzten Nacht');
  await ev(page, 'S.flags.vorNacht=1;0'); if (await n() !== 7) abw.push('alter Stand nach der letzten Nacht: ' + await n());
  await ev(page, 'S.flags.aurelBoss=1;0'); if (await n() !== 0) abw.push('noch nach Aurelian');
  await ende(f, s);
}
// Vor der Kathedrale: letztes Lager, Rückblenden, Titelkarte, danach ist der Weg frei
async function tor(f) {
  const s = await start(f), { page, abw } = s;
  await ev(page, "{const e=MAPS.stadt.exits.find(e=>e.to==='dom');placePlayer(e.x,e.y+1);S.dir=0;run(async()=>{P.fx=e.x;P.fy=e.y+1;S.x=e.x;S.y=e.y;window.__zu=await routeDeny()});0}");
  await warteAuf(page, 'S.rb>0||(__bot(),false)', 60000);
  await traeume(page, f, abw);
  if (await ev(page, '__zu') !== true) abw.push('Tür bleibt nicht zu, solange Kael träumt');
  if (await ev(page, "(()=>{const e=MAPS.stadt.exits.find(e=>e.to==='dom');return S.x===e.x&&S.y===e.y})()")) abw.push('Kael steht auf dem Ausgang');
  if (!await warteAuf(page, `!S.kapNeu&&${ruhig}||(__bot(),false)`, 20000)) abw.push('Titelkarte kommt nicht');
  if (!await warteAuf(page, "S.map==='dom'||(__bot(),false)", 20000)) abw.push('Kael kommt danach nicht in die Kathedrale');
  // Neu geladen mitten in der Nacht: geht am nächsten Ort weiter
  await ev(page, "S.rbSeen=[5,6];S.flags.rbSoll=1;run(()=>go('burg',13,8));0");
  if (!await warteAuf(page, 'S.rb===7||(__bot(),false)', 20000)) abw.push('geht nach dem Laden nicht weiter');
  await ende(f, s);
}
// Kapitel 10: das neue Gespräch nur mit Rückblende 7
async function aurel(f) {
  const s = await start(f), { page, abw } = s;
  await ev(page, "S.flags.vorNacht=1;window.__k=0;battle=async()=>{__k=1;throw{go:1}};endingVergessen=async()=>{__k=2;throw{go:1}};S.map='dom';placePlayer(10,3);run(async()=>{try{await bossAurelian()}catch(e){if(!e.go)throw e}});0");
  if (!await warteAuf(page, '__k>0||(__bot(),false)', 60000)) abw.push('Gespräch endet nicht');
  if (await ev(page, '__k') !== (f.gehorcht ? 2 : 1)) abw.push('falscher Weg');
  const T = (await ende(f, s)).join('\n'), mit = (f.hat || []).includes(7), soll = [[/Ich war neun\.|I was nine\./, mit], [/Diesmal lasse ich|This time I’ll/, mit && !f.gehorcht], [/kennt das Geräusch|knows that sound/, mit && !!f.gehorcht]];
  for (const [r, da] of soll) if (r.test(T) !== da) abw.push(`${r} ${da ? 'fehlt' : 'zu viel'}`);
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const q = [
  [kette, { name: 'kette-de', lang: 'de' }], [kette, { name: 'kette-en-kaela', lang: 'en', fem: 1, wand: 1, gleich: 1 }], [kette, { name: 'nur7-de-allein', lang: 'de', allein: 1, hat: [1, 2, 3, 4, 5, 6] }],
  [feuer, { name: 'feuer-de', lang: 'de' }], [tor, { name: 'tor-en', lang: 'en', hat: [5, 6] }],
  [aurel, { name: 'aurel-kampf-de', lang: 'de', hat: [5, 6, 7] }], [aurel, { name: 'aurel-gehorcht-en', lang: 'en', hat: [5, 6, 7], gehorcht: 1 }], [aurel, { name: 'aurel-ohne', lang: 'de' }],
].filter(([, f]) => !nur || nur.includes(f.name));
await Promise.all(Array.from({ length: Number(ARG.parallel || 3) }, async () => { while (q.length) { const [fn, f] = q.shift(); try { await fn(f); } catch (e) { ergebnisse.push({ name: f.name, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', f.name, e.message); } } }));
let md = '# Test der späten Rückblenden\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md + ergebnisse.map(e => `\n### Texte ${e.name}\n${e.texte.map(t => '- ' + t).join('\n')}\n`).join(''));
console.log(md.slice(0, 6000));
await browser.close(); server.close();
process.exitCode = fehler.length || deutschReste.size || ergebnisse.some(e => e.abw.length) ? 1 : 0;
