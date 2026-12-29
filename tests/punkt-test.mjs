// Test für „Der Punkt“ und „Falsch herum“ (js/punkt.js): Tareks Geständnis am Lagerfeuer, Magnus in der Kathedrale
// Aufruf (im Ordner tests):  node punkt-test.mjs   (--bild macht Bilder, --nur=feuer-de, --sichtbar)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'punkt'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Eike', 'Merle', 'Klara', 'Emil', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia', 'Tomek', 'Mila', 'Hanne', 'Tobi', 'Linhart', 'Jorin', 'Rieke', 'Gottlieb', 'Lotte', 'Bertram', 'Grete', 'Hilde', 'Harm', 'Wenzel', 'Korbin', 'Mara', 'Morgensang', 'Ansgar', 'Theda', 'Oda', 'Isaura', 'Morgenstein'];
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
  S.party=S.party.filter(m=>m.id==='kael');for(const id of ['lyra','cassian','tarek','wolf'])S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=40;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.map='stadt';placePlayer(13,8);S.dir=0;S.clk=20;save();return 0})()`;
async function start(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0'); await ev(page, STAND(f));
  await ev(page, wahl([['zweiten Stuhl|second chair', 0], ['Tor der Kathedrale|gate of the cathedral', f.warten ? 1 : 0], ['Aurelian sieht zum Tor|looks toward the gate', f.nein ? 0 : 1], ['streckt die Hand aus|holds out|extends', f.gehorcht ? 1 : 0]]));
  return { ctx, page, abw };
}
async function ende(f, { ctx, page, abw }) { const t = await texte(page, f); ergebnisse.push({ name: f.name, abw, texte: t }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close(); return t; }
const flag = (page, k) => ev(page, `S.flags.${k}`);
const pruefe = (T, abw, soll) => { for (const [r, da] of soll) if (r.test(T) !== !!da) abw.push(`${r} ${da ? 'fehlt' : 'zu viel'}`); };
// Rasten am Lagerfeuer; __n zählt die Szene, __v die Nacht vor Aurenhall
async function rast(page, abw, was) {
  await ev(page, 'window.__z=0;run(async()=>{await campfire();__z=1});0');
  if (!await warteAuf(page, '__z>0||(__bot(),false)', 60000)) abw.push(was + ': Rast endet nicht');
}
async function feuer(f) {
  const s = await start(f), { page, abw } = s;
  await ev(page, wahl([['knistert|crackl', 0], ['festen Speicherplatz|save slot', 0], ['sieht Kael nicht an|does not look at', f.w ? 1 : 0], ['drängt nach oben|image', 1]]));
  await ev(page, `{const m=['pass','feld','moor'].find(m=>{S.map=m;return ents().some(e=>e.fire&&e.talk===campfire)}),e=ents().find(e=>e.fire&&e.talk===campfire);if(!m)throw Error('kein Lagerfeuer');placePlayer(e.x,e.y+1);S.dir=3}window.__n=0;window.__v=0;window.__b=0;{const alt=pkTarek;pkTarek=async()=>{__n++;return alt()}}{const alt=bsSzene;bsSzene=async()=>{__b++;return alt()}}vorNacht=async()=>{__v++;S.flags.vorNacht=1};if(${!f.bissOffen})S.flags.biss=1;${f.vor || ''};__R.texts.clear();0`);
  if (f.bissOffen) { await rast(page, abw, 'Biss'); if (await ev(page, '__n+":"+__b') !== '0:1') abw.push('Der Biss kommt nicht zuerst allein'); }
  const da = !f.aus;
  if (ARG.bild && da) { await ev(page, 'run(campfire);0'); if (await warteAuf(page, "/Kein Punkt heißt|No dot means/.test([...__R.texts].join())||(__bot(),false)", 40000)) { await sleep(400); await shot(page, f.name); } await warteAuf(page, `S.flags.pkT&&${ruhig}||(__bot(),false)`, 60000); }
  else await rast(page, abw, 'erste');
  if (await ev(page, '__n') !== (da ? 1 : 0)) abw.push('Szene kam ' + await ev(page, '__n') + ' mal');
  if (da) {
    if (await ev(page, '__v')) abw.push('Nacht vor Aurenhall in derselben Rast');
    if (!await ev(page, 'isNight()')) abw.push('Es ist nicht Nacht');
    const st = await ev(page, '[S.flags.pkT,S.flags.pkTW,!!S.tb.pkT,!!S.flags.ttBuchGelesen,S.memo.includes("tbuch")].join()');
    const buch = !!(f.buch || f.stall); if (st !== [1, f.w ? 2 : 1, true, buch, buch].join()) abw.push('Stand: ' + st);
    await rast(page, abw, 'zweite');
    if (await ev(page, '__n') !== 1) abw.push('Szene kommt zweimal');
    if (await ev(page, '__v') !== 1) abw.push('Nacht vor Aurenhall fehlt danach');
    await ev(page, "__R.texts.add(gT(MEMO.tbuch.b));for(const e of TB)if(/^pk/.test(e.k))__R.texts.add(gT(e.n)),__R.texts.add(gT(e.t[0]));0");
  }
  const T = (await ende(f, s)).join('\n');
  if (da) pruefe(T, abw, [[/Kael blättert in Tareks|Kaela? is leafing through/, f.buch], [/auf den Knien|on his knees/, !f.buch], [/in den Stein geritzt|into the stone/, !f.leer], [/noch leere Steine|still blank stones/, f.leer],
    [/wann Merle nachkommt|when Merle was coming/, !f.w], [/vielleicht gelaufen|might have run/, f.w], [/Notizbuch gibt er Kael|gives the notebook to Kael/, f.stall], [/Schuhe schon an.“|had her shoes on.”/, true]]);
  else pruefe(T, abw, [[/Neben manchen Namen|dot next to some/, false]]);
}
async function magnus(f) {
  const s = await start(f), { page, abw } = s;
  await ev(page, wahl([['ruhig weiter|calm and steady', 0], ['festen Speicherplatz|save slot', 0], ['von der Seite auf|up from the page', f.w === 2 ? 1 : 0]]));
  await ev(page, `Object.assign(S.flags,{aurelBoss:1,magnus:1,magnusW:${f.stumm ? 3 : 1},vorNacht:1,biss:1,domIn:1,domHilfe:1,wiegenlied:1});S.map='dom';placePlayer(12,8);S.pq=S.pq||{};S.pq.cassian=${f.emil ? 2 : 0};${f.vor || ''};__R.texts.clear();0`);
  const weg = f.reden ? "ents().find(e=>e.id==='domMagnus').talk()" : 'finalRast()', los = w => ev(page, `window.__z=0;run(async()=>{await ${w};__z=1});0`);
  await los(weg);
  if (ARG.bild && !f.aus && await warteAuf(page, "/falsch herum zurück|wrong way around/.test([...__R.texts].join())||(__bot(),false)", 30000)) { await sleep(400); await shot(page, f.name); }
  if (!await warteAuf(page, '__z>0||(__bot(),false)', 60000)) abw.push('Szene endet nicht');
  const st = await ev(page, '[S.flags.pkM,S.flags.pkMW,!!S.tb.pkM].join()');
  if (!f.aus && st !== [1, f.stumm ? 0 : f.w || 1, true].join()) abw.push('Stand: ' + st);
  if (f.aus && await flag(page, 'pkM')) abw.push('Szene ohne Tarek');
  const T = (await texte(page, f)).join('\n');
  // Auf dem anderen Weg darf sie nicht noch einmal kommen
  await ev(page, '__R.texts.clear();0'); await los(f.reden ? 'finalRast()' : "ents().find(e=>e.id==='domMagnus').talk()"); if (!await warteAuf(page, '__z>0||(__bot(),false)', 30000)) abw.push('zweiter Weg endet nicht');
  pruefe((await texte(page, f)).join('\n'), abw, [[/falsch herum zurück|wrong way around/, false], [/waren es Äpfel|it was apples/, false]]);
  await ende(f, s); ergebnisse.find(e => e.name === f.name).texte = T.split('\n');
  const da = !f.aus;
  pruefe(T, abw, [[/falsch herum zurück|wrong way around/, da], [/waren es Äpfel|it was apples/, da], [/Ich war spazieren|I went for a walk\./, da && !f.stumm && f.w !== 2], [/auf dem Rückweg|on the way back/, da && f.w === 2], [/Das hättet Ihr|You should have\./, da && !f.ohneC],
    [/Emil hat Gesichter|Emil saw faces/, da && f.emil], [/Kael reicht Tarek|Kaela? hands Tarek/, da && f.buch], [/nur auf die Spalte gestarrt|only stared at the column/, da && f.buch], [/furchtbarer Dieb|terrible thief/, da]]);
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const BUCH = "S.flags.tarek_buch=true;S.flags.ttBuchGelesen=1;S.memo.push('tbuch')", OHNE = id => `S.party=S.party.filter(m=>m.id!=='${id}')`;
const q = [
  [feuer, { name: 'feuer-de', lang: 'de' }], [feuer, { name: 'feuer-en-kaela', lang: 'en', fem: 1, w: 1, buch: 1, vor: BUCH }],
  [feuer, { name: 'stall-leere-steine-en', lang: 'en', stall: 1, leer: 1, vor: 'S.flags.tarek_buch=true;S.flags.k6n_muehle=0' }], [feuer, { name: 'nach-dem-biss', lang: 'de', bissOffen: 1, w: 1 }],
  [feuer, { name: 'ohne-tarek', lang: 'de', aus: 1, vor: OHNE('tarek') }], [feuer, { name: 'nur-kapitel-6', lang: 'de', nur6: 1, aus: 1 }], [feuer, { name: 'mit-siegel', lang: 'de', aus: 1, vor: 'S.seal=true' }],
  [magnus, { name: 'magnus-de', lang: 'de', emil: 1 }], [magnus, { name: 'magnus-en-kaela', lang: 'en', fem: 1, w: 2, emil: 1, buch: 1, reden: 1, vor: BUCH + ';S.flags.ttMagnus=1' }],
  [magnus, { name: 'magnus-stumm-ohne-cassian', lang: 'en', stumm: 1, ohneC: 1, vor: OHNE('cassian') }], [magnus, { name: 'magnus-ohne-tarek', lang: 'de', aus: 1, vor: OHNE('tarek') }],
].filter(([, f]) => !nur || nur.includes(f.name));
await Promise.all(Array.from({ length: Number(ARG.parallel || 4) }, async () => { while (q.length) { const [fn, f] = q.shift(); try { await fn(f); } catch (e) { ergebnisse.push({ name: f.name, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', f.name, e.message); } } }));
let md = '# Test „Der Punkt“ und „Falsch herum“\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md + ergebnisse.map(e => `\n### Texte ${e.name}\n${e.texte.map(t => '- ' + t).join('\n')}\n`).join(''));
console.log(md.slice(0, 6000));
await browser.close(); server.close();
process.exitCode = fehler.length || deutschReste.size || ergebnisse.some(e => e.abw.length) ? 1 : 0;
