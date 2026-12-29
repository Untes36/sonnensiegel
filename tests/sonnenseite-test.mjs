// Test für die Sonnenseite (js/sonnenseite.js, js/adelshaus.js): Tor in Aurenhall, „Das Licht in der Bucht“, „Efeu“, „Das letzte Fenster“, „Der fehlende Becher“, Folgen nach dem Siegelfall, Abspann
// Aufruf (im Ordner tests):  node sonnenseite-test.mjs   (--bild macht Bilder, --nur=gut-de, --sichtbar)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'sonnenseite'); fs.mkdirSync(OUT, { recursive: true });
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
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: ARG.bild ? 2 : 1, serviceWorkers: 'block' });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia', 'Tomek', 'Mila', 'Hanne', 'Tobi', 'Linhart', 'Jorin', 'Rieke', 'Gottlieb', 'Lotte', 'Bertram', 'Grete', 'Hilde', 'Harm', 'Wenzel', 'Korbin', 'Mara', 'Morgensang', 'Ansgar', 'Theda', 'Oda', 'Isaura', 'Morgenstein', 'Philippa', 'Lindenfels', 'Rabenau', 'Rosenau', 'Goldacker', 'Hohenlicht', 'Leopold', 'Konstanze', 'Ottmar', 'Leberecht', 'Florin', 'Burga', 'Rautgard', 'Bertha', 'Alois', 'Eusebius', 'Adelheid', 'Ferdinand', 'Momme', 'Marga', 'Ambros', 'Swantje', 'Adelgund', 'Hieronymus', 'Minna', 'Hedwig', 'Tilo', 'Marlis', 'Enna', 'Irmi'];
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
// Stand in Kapitel 3 mit Siegel (weg: nach dem Siegelfall auf dem Weg nach Aurenhall), Kael steht in der Stadt
const STAND = f => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,feld:1,dorf:1,wacht:1,jost:1,f1:1,f2:1,f3:1,hirte:1,rHirte:1,wauftrag:1,bericht:1,bericht1:1,bericht3:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,bucht:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,tarek1:1,tarek2:1,hexe:1,ch3:1,archiv:1,koloss:1,bund:'',thron:1,rgKlopf:1});
  S.chap=3;S.seal=true;if(${!!f.weg}){Object.assign(f,{klamm:1,stein:1,endB:1,auEnde:1,au:7,auW:'o',route:1,livHinweis:1,vaterWahr:1,k6:7,k6End:1,k6Tobi:2,huegelkoenig:1,wulfhart:1,wulfhartW:1,stadtR:1,k7:6,k7End:1,k7Kinder:1,livGrab:1,turmTop:1});for(const k of K6_ORT)f["k6n_"+k]=1;S.chap=4;S.seal=false}
  S.lager={da:{},tro:{},g:{}};
  for(const id of ${f.weg ? "['lyra','cassian','tarek']" : "['brann','cassian']"})if(!has(id)&&S.party.length<5)S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=${f.weg ? 40 : 15};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.map='stadt';placePlayer(19,5);S.dir=0;S.clk=20;save();return 0})()`;
async function start(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0'); await ev(page, STAND(f)); await ev(page, wahl([]));
  return { ctx, page, abw };
}
async function ende(f, { ctx, page, abw }) { const t = await texte(page, f); ergebnisse.push({ name: f.name, abw, texte: t }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close(); return t; }
const flag = (page, k) => ev(page, `S.flags.${k}`);
const pruefe = (T, abw, soll) => { for (const [r, da] of soll) if (r.test(T) !== !!da) abw.push(`${r} ${da ? 'fehlt' : 'zu viel'}`); };

const frei = async (page, ms = 60000) => warteAuf(page, `${ruhig}||(__bot(),false)`, ms);
// Eine Figur ansprechen, wie es das Spiel tut, und alles weiterdrücken
async function rede(s, id, w = []) {
  const { page, abw } = s; await ev(page, wahl(w));
  if (!await ev(page, `ents().some(e=>e.id==='${id}')`)) { abw.push(`${id} fehlt auf ${await ev(page, 'S.map')}`); return; }
  await ev(page, `run(ents().find(e=>e.id==='${id}').talk);0`); await sleep(150);
  if (!await frei(page)) abw.push(`${id}: Gespräch endet nicht`);
}
const geh = async (page, m, x, y) => { await ev(page, `run(()=>go('${m}',${x},${y}));0`); await sleep(150); await frei(page); };
const bild = async (s, f, n) => { if (ARG.bild) { await sleep(700); await shot(s.page, `${f.name}-${n}`); } };
const ziel = (page, k) => ev(page, `(()=>{const x=goalTeile().side.find(x=>x.k==='${k}');return x?(__R.texts.add(gT(x.t)),x.z?x.z.map+':'+(x.z.id||''):'ohne'):''})()`);
const soll = (abw, was, ist, s) => { if (String(ist) !== String(s)) abw.push(`${was}: ${ist} statt ${s}`); };
// Beide Aufgaben von Anfang bis Ende. f.boese: Buch abgeben und Tür melden, f.weg: nach dem Siegelfall
async function beide(f) {
  const s = await start(f), { page, abw } = s;
  if (f.fem) await ev(page, "S.fem=1;S.party[0].n='Kaela';0");
  if (!f.kampf) await ev(page, "battle=async(ids,o)=>{__R.gegner=ids.join();__R.texts.add(gT(o.intro));return'win'};0");
  // Zu Fuß durch das Tor
  await geh(page, 'stadt', 19, 2); await sleep(ARG.bild ? 6000 : 0); await bild(s, f, '01-tor');
  if (!f.weg) soll(abw, 'Ziel Tor', await ziel(page, 'ssneu'), 'sonnenseite:');
  await page.keyboard.down('ArrowUp'); if (!await warteAuf(page, "S.map==='sonnenseite'", 6000)) abw.push('Tor führt nicht hinauf'); await page.keyboard.up('ArrowUp');
  await sleep(200); await frei(page); await bild(s, f, '02-allee');
  for (let i = 0; i < 3; i++) for (const id of ['ssflorin', 'ssburga', 'ssalois', 'sseusebius', 'ssritter13', 'ssaus5', 'sshecke', 'sstuer4', 'sswaesche'].slice(0, i ? 6 : 99)) await rede(s, id);
  // Lindenfels
  await geh(page, 'sslinden', 7, 9); await bild(s, f, '03-lindenfels');
  await rede(s, 'ssphilippa', [['zum Leuchtturm bringen|to the lighthouse', 1]]); soll(abw, 'Absage', await flag(page, 'ssL'), undefined);
  for (const id of ['sssilber', 'sspult', 'ssbild']) await rede(s, id);
  await rede(s, 'ssphilippa', [['zum Leuchtturm bringen|to the lighthouse', 0]]); soll(abw, 'ssL', await flag(page, 'ssL'), 1); await rede(s, 'ssphilippa');
  soll(abw, 'Ziel Boot', await ziel(page, 'ssl'), 'bucht:ssboot'); soll(abw, 'Licht aus', await ev(page, 'ssLicht()'), false);
  // Leuchtturm
  await geh(page, 'bucht', 19, 15); await bild(s, f, '04-bucht'); await rede(s, 'ssboot', [['zum Leuchtturm fahren|to the lighthouse', 0]]);
  soll(abw, 'Karte', await ev(page, 'S.map'), 'leuchtturm'); soll(abw, 'ssTurm', await flag(page, 'ssTurm'), 1); await bild(s, f, '05-stube');
  soll(abw, 'Ziel Treppe', await ziel(page, 'ssl'), 'leuchtturm:sstreppe'); await rede(s, 'ssottmar'); await rede(s, 'sstreppe');
  soll(abw, 'Karte', await ev(page, 'S.map'), 'leuchtlampe'); await bild(s, f, '06-krake');
  if (f.kampf) {
    await ev(page, wahl([])); await ev(page, "run(ents().find(e=>e.id==='sskrake').talk);0"); await warteAuf(page, "!!B||(__bot(),false)", 40000); await sleep(ARG.bild ? 6500 : 0); await bild(s, f, '07-kampf');
    const t0 = Date.now(); if (!await warteAuf(page, `S.flags.ssL===2&&${ruhig}||(__bot(),false)`, 240000)) abw.push('Kampf endet nicht'); log(f.name, 'Kampf', Math.round((Date.now() - t0) / 1000) + ' s', 'Niederlagen', await ev(page, '__R.overs'), await ev(page, "S.party.map(m=>m.n+' '+m.lv).join()"));
  } else { await rede(s, 'sskrake'); soll(abw, 'Gegner', await ev(page, '__R.gegner'), 'laternenkrake'); }
  soll(abw, 'ssL', await flag(page, 'ssL'), 2); soll(abw, 'Licht an', await ev(page, 'ssLicht()'), true); await bild(s, f, '08-lampe');
  soll(abw, 'Ziel hinunter', await ziel(page, 'ssl'), 'leuchtlampe:sstreppe'); await rede(s, 'sstreppe'); soll(abw, 'Karte', await ev(page, 'S.map'), 'leuchtturm');
  await rede(s, 'ssottmar'); soll(abw, 'ssL', await flag(page, 'ssL'), 3); await rede(s, 'ssottmar'); await rede(s, 'ssottmar');
  // Zurück, die Wahl
  await geh(page, 'sslinden', 7, 9); await ev(page, 'window.__g=S.gold;0'); await rede(s, 'ssphilippa', [['Bodenbuch|Book of Soils', f.boese ? 1 : 0], ['anlegen|equip', 0]]);
  soll(abw, 'ssBuch', await flag(page, 'ssBuch'), f.boese ? 2 : 1); soll(abw, 'Brosche', await ev(page, "S.gear.ssbrosche!==undefined"), !f.boese); soll(abw, 'Gold', await ev(page, 'S.gold-__g'), f.boese ? 900 : 0);
  await rede(s, 'ssphilippa'); await rede(s, 'ssphilippa');
  // Rabenau
  await geh(page, 'ssraben', 8, 10); await bild(s, f, '09-rabenau'); await rede(s, 'sssilber'); await rede(s, 'ssefeu');
  if (!f.weg) {
    await rede(s, 'sskonstanze', [['beim Tee|over tea', 1]]); soll(abw, 'ssE', await flag(page, 'ssE'), undefined); soll(abw, 'Ziel Tee', await ziel(page, 'sse'), 'ssraben:sskonstanze');
    // Antworten: in jeder Runde die richtige Stelle (0, 1, 2) oder zwei falsche
    await ev(page, `__R.vorgabe=[[/beim Tee|over tea/,0]];{const alt=ask;let n=0;ask=async(t,o,...r)=>{if(!/Tut|tut Kael\\?/.test(t))return alt(t,o,...r);for(const x of o)__R.texts.add(gT(x));const i=${JSON.stringify(f.boese ? [1, 0, 0, 1] : [0, 1, 2, 0])}[n++];if(i===undefined)return alt(t,o,...r);${ARG.bild ? 'if(n===2)await sleep(1500);' : ''}return i}};run(ents().find(e=>e.id==='ssleopold').talk);0`);
    if (ARG.bild && await warteAuf(page, "SSTEE||(__bot(),false)", 40000)) { await warteAuf(page, 'fade<.02', 3000); await sleep(900); await shot(page, f.name + '-10-tee'); }
    if (!await warteAuf(page, `S.flags.ssE===9&&${ruhig}||(__bot(),false)`, 60000)) abw.push('Tee endet nicht');
    soll(abw, 'ssTee', await flag(page, 'ssTee'), f.boese ? 3 : 0); soll(abw, 'Schirm weg', await ev(page, 'SSTEE'), 0);
  } else await rede(s, 'sskonstanze', [['anlegen|equip', 0]]);
  soll(abw, 'ssEfeu', await flag(page, 'ssEfeu'), f.boese ? 2 : 1); await bild(s, f, '11-danach');
  for (const id of ['sskonstanze', 'sskonstanze', 'ssleopold', 'ssefeu', 'sstee', ...(f.weg ? ['ssmomme', 'ssmarga', 'ssambros', 'ssgast1', 'ssgast2'] : [])]) await rede(s, id);
  if (!f.weg) { await geh(page, 'sonnenseite', 13, 14); await rede(s, 'ssburga'); await geh(page, 'bucht', 19, 15); await rede(s, 'ssboot', [['zum Leuchtturm fahren|to the lighthouse', 1]]); if (f.boese) { await bild(s, f, '12-dunkel'); soll(abw, 'Licht', await ev(page, 'ssLicht()'), false); }
    // Dieselbe Welt nach dem Siegelfall
    await ev(page, "S.seal=false;S.chap=4;Object.assign(S.flags,{route:1,endB:1,ss:1,stadtR:1,auEnde:1,au:7,auW:'o',k6End:1,k6:7,k7End:1,k7:6,livGrab:1,turmTop:1});0");
    await geh(page, 'sslinden', 7, 9); await rede(s, 'ssphilippa'); await rede(s, 'ssphilippa'); await geh(page, 'ssraben', 8, 10); await bild(s, f, '13-spaeter');
    for (const id of ['sskonstanze', 'ssleopold', 'ssefeu', 'sssilber']) await rede(s, id); if (!f.boese) { await rede(s, 'ssmomme'); await geh(page, 'leuchtturm', 5, 9); await rede(s, 'ssottmar'); }
  }
  soll(abw, 'Ziele übrig', await ev(page, "goalTeile().side.filter(x=>/^ss/.test(x.k)).length"), 0);
  // Tafeln, Tagebuch und alle Szenen auf Deutschreste
  soll(abw, 'Tafeln', await ev(page, `absTafeln('urteil').filter(t=>/Lindenfels|Rabenau/.test(t.n)).length+','+absTafeln('licht').filter(t=>/Lindenfels|Rabenau/.test(t.n)).length`), '2,0');
  await ev(page, "for(const e of TB)if(/^ss/.test(e.k)){__R.texts.add(gT(e.n));__R.texts.add(gT(e.t[0]));if(e.r)__R.texts.add(gT(e.r))}for(const k in SS_ABS)__R.texts.add(gT(SS_ABS[k].t[0]));for(const k in SZ)if(/^ss[A-Z]/.test(k))for(const z of SZ[k]){__R.texts.add(gT(z[1]));z[0]&&z[0]!=='K'&&__R.texts.add(gT(z[0]))}for(const t of[EQ.sshutnadel.n,EQ.sshimmel.n,EQ.ssgans.n,...LORE.laternenkrake,...EN.laternenkrake.lines,...PHASE.laternenkrake,...BOSSRUF.laternenkrake,...FAEH.laternenkrake.map(f=>f.n[0]),BOA_ZEILE.laternenkrake[0],EQ.ssbrosche.n,EQ.ssefeuring.n])__R.texts.add(gT(t));0");
  await ende(f, s);
}
// Haus Rosenau und Haus Goldacker. f.boese: Fenster einschlagen, Becher zurückbringen. f.weg: erst nach dem Siegelfall. f.mitten: das Siegel fällt mitten in den Aufgaben
async function haeuser(f) {
  const s = await start(f), { page, abw } = s;
  await ev(page, 'S.flags.ss=1;0');
  const ziele = async () => (await ev(page, "goalTeile().side.filter(x=>/^ss[rg]/.test(x.k)).map(x=>(__R.texts.add(gT(x.t)),x.k+(x.z?'':'!'))).sort().join()"));
  const siegelfall = () => ev(page, "S.seal=false;S.chap=4;Object.assign(S.flags,{route:1,endB:1,stadtR:1,auEnde:1,au:7,auW:'o',k6End:1,k6:7,k7End:1,k7:6,livGrab:1,turmTop:1});0");
  await geh(page, 'sonnenseite', 13, 14); await bild(s, f, '01-allee');
  // Zu Fuß durch beide Türen
  for (const [x, m] of [[4, 'ssrose'], [23, 'ssgold']]) { await geh(page, 'sonnenseite', x, 7); await page.keyboard.down('ArrowUp'); if (!await warteAuf(page, `S.map==='${m}'`, 6000)) abw.push(m + ': Tür führt nicht hinein'); await page.keyboard.up('ArrowUp'); await sleep(200); await frei(page);
    await page.keyboard.down('ArrowDown'); if (!await warteAuf(page, "S.map==='sonnenseite'", 6000)) abw.push(m + ': kein Weg hinaus'); await page.keyboard.up('ArrowDown'); await sleep(200); await frei(page); }
  const moebel = { ssrose: ['ssglas', 'ssglastisch', 'ssf1', 'sshut0', 'sshut1', 'ssputz', 'sssofa', 'sshiero'], ssgold: ['ssbecher', 'sskamin', 'sskarte', 'sstee', 'sssofa', 'ssherd', 'sspfannen', 'ssmehl', 'ssferdinand'] };
  await geh(page, 'ssrose', 8, 10); await bild(s, f, '02-rosenau');
  if (!f.weg) {
    await rede(s, 'ssadelheid', [['Glas für das Fenster|glass for the window', 1]]); soll(abw, 'Absage', await flag(page, 'ssR'), undefined);
    await rede(s, 'sshiero', [['Glas für das Fenster|glass for the window', 0]]); soll(abw, 'ssR', await flag(page, 'ssR'), 1); soll(abw, 'Ziele', await ziele(), 'ssr1,ssr2,ssr3');
    for (const id of ['ssadelheid', ...moebel.ssrose]) await rede(s, id);
    await geh(page, 'bucht', 16, 12); await bild(s, f, '03-blau'); await rede(s, 'ssblau'); await geh(page, 'kessel', 14, 12); await bild(s, f, '04-schwarz'); await rede(s, 'ssschwarz');
    soll(abw, 'Ziele', await ziele(), 'ssr1');
    if (!f.mitten) {
      await geh(page, 'sonnenseite', 13, 14); await rede(s, 'ssflorin'); await rede(s, 'ssflorin'); soll(abw, 'Ziele', await ziele(), 'ssr'); await geh(page, 'ssrose', 8, 10);
      await rede(s, 'sshiero', [['Was erzählt|What does', f.boese ? 0 : 1], ['anlegen|equip', 0]]); soll(abw, 'ssR', await flag(page, 'ssR'), 2); soll(abw, 'ssRw', await flag(page, 'ssRw'), f.boese ? 0 : 3); soll(abw, 'Nadel', await ev(page, 'S.gear.sshutnadel!==undefined'), true); soll(abw, 'Ziele', await ziele(), '');
      await bild(s, f, '05-sieg'); for (const id of ['ssadelheid', 'ssadelheid', 'sshiero', 'ssglas']) await rede(s, id);
    }
  }
  await geh(page, 'ssgold', 7, 10); await bild(s, f, '06-goldacker');
  if (!f.weg) {
    await rede(s, 'ssminna'); await rede(s, 'ssadelgund', [['fehlenden Becher|missing cup', 1]]); soll(abw, 'Absage', await flag(page, 'ssG'), undefined);
    await rede(s, 'ssadelgund', [['fehlenden Becher|missing cup', 0]]); soll(abw, 'Ziele', (await ziele()).replace(/,?ssr1/, ''), 'ssg1,ssg2,ssg3'); await rede(s, 'ssadelgund');
    for (const id of moebel.ssgold) await rede(s, id); soll(abw, 'Ziele', (await ziele()).replace(/,?ssr1/, ''), 'ssg3');
    await rede(s, 'ssminna'); soll(abw, 'Minna zu früh', await flag(page, 'ssGm'), undefined);
    if (!f.mitten) {
      await geh(page, 'sonnenseite', 13, 14); await rede(s, 'ssburga'); soll(abw, 'Ziele', await ziele(), 'ssg'); await geh(page, 'ssgold', 15, 8); await ev(page, 'window.__g=S.gold;0');
      await rede(s, 'ssminna', [['mit dem Becher|with the cup', f.boese ? 1 : 0], ['anlegen|equip', 0]]); soll(abw, 'ssBecher', await flag(page, 'ssBecher'), f.boese ? 2 : 1); soll(abw, 'Gold', await ev(page, 'S.gold-__g'), f.boese ? 800 : 0); soll(abw, 'Feder', await ev(page, 'S.gear.ssgans!==undefined'), !f.boese);
      soll(abw, 'Ziele', await ziele(), ''); await bild(s, f, '07-danach');
      for (const id of ['ssadelgund', 'ssadelgund', 'ssferdinand', 'ssbecher', 'ssmehl', ...(f.boese ? ['ssbertha', 'ssbertha'] : ['ssminna', 'ssminna'])]) await rede(s, id);
    }
    await siegelfall();
  }
  // Nach dem Siegelfall
  soll(abw, 'Ziele danach', await ziele(), [!f.weg && !f.boese && 'ssg', !f.weg && 'ssr'].filter(Boolean).join());
  await geh(page, 'sonnenseite', 13, 14); await rede(s, 'sseusebius'); await rede(s, 'ssburga'); await rede(s, 'ssflorin');
  await geh(page, 'thron', 9, 24); soll(abw, 'Adelheid im Schloss', await ev(page, "ents().some(e=>e.id==='hof2')"), false);
  await geh(page, 'ssrose', 8, 10); await bild(s, f, '08-war-es-so'); for (const id of moebel.ssrose) await rede(s, id);
  await rede(s, 'ssadelheid', [['War es so|Was it like', f.boese ? 1 : 0], ['anlegen|equip', 0]]); soll(abw, 'ssFenster', await flag(page, 'ssFenster'), f.boese ? 2 : 1); soll(abw, 'Himmel', await ev(page, 'S.gear.sshimmel!==undefined'), true);
  if (f.boese) { soll(abw, 'hinaus', await ev(page, 'S.map'), 'sonnenseite'); await rede(s, 'sseusebius'); await geh(page, 'ssrose', 8, 10); soll(abw, 'Adelheid fort', await ev(page, "ents().some(e=>e.id==='ssadelheid')"), false); }
  else { await bild(s, f, '09-kreide'); await rede(s, 'ssadelheid'); await rede(s, 'ssglas'); await geh(page, 'sonnenseite', 13, 14); await rede(s, 'sseusebius'); await geh(page, 'ssrose', 8, 10); soll(abw, 'neues Bild', await ev(page, 'ssBildV()'), 4); await rede(s, 'ssadelheid'); await rede(s, 'ssadelheid'); }
  await bild(s, f, '10-fenster'); await rede(s, 'ssglas'); await rede(s, 'sshiero'); await rede(s, 'sshut1');
  await geh(page, 'ssgold', 15, 8); await bild(s, f, '11-kueche'); for (const id of [...moebel.ssgold, 'ssadelgund', 'sstruhe1', 'sstruhe2']) await rede(s, id);
  if (f.boese) { await rede(s, 'ssbertha'); await rede(s, 'ssbecher'); soll(abw, 'ssNamen', await flag(page, 'ssNamen'), 2); }
  else { await rede(s, 'ssminna', [['anlegen|equip', 0]]); soll(abw, 'ssNamen', await flag(page, 'ssNamen'), 1); soll(abw, 'Feder', await ev(page, 'S.gear.ssgans'), await ev(page, "S.party.some(m=>Object.values(m.eq).includes('ssgans'))") ? 0 : 1); await rede(s, 'ssminna'); }
  soll(abw, 'Ziele übrig', await ziele(), '');
  soll(abw, 'Tafeln', await ev(page, `absTafeln('urteil').filter(t=>/Rosenau|Goldacker/.test(t.n)).length+','+absTafeln('licht').filter(t=>/Rosenau|Goldacker/.test(t.n)).length`), '2,0');
  await geh(page, 'thron', 9, 24); soll(abw, 'Adelheid im Schloss', await ev(page, "ents().some(e=>e.id==='hof2')"), !f.boese);
  await ende(f, s);
}
// Wann das Tor offen ist, ob man überall hinkommt und wieder hinaus
async function tor(f) {
  const s = await start(f), { page, abw } = s;
  for (const [n, code, zu] of [['Kapitel 2', 'S.chap=2;delete S.flags.hexe;delete S.flags.ch3', true], ['Kapitel 3', 'S.chap=3;S.flags.hexe=1;S.flags.ch3=1', false], ['Aufstand', "S.flags.au=3;S.flags.auW='o'", true], ['danach', 'S.flags.au=7;S.flags.auEnde=1', false], ['Rückblende', 'S.rb=1', true]]) {
    await ev(page, code + ';0'); soll(abw, n, await ev(page, 'ssZu()'), zu); if (n === 'Rückblende') await ev(page, 'S.rb=0;0');
    if (n === 'Rückblende') continue;
    await ev(page, "S.map='stadt';placePlayer(19,0);run(onStep);0"); await sleep(1000); await frei(page); soll(abw, n + ' Karte', await ev(page, 'S.map'), zu ? 'stadt' : 'sonnenseite'); }
  // Von jedem Eingang aus alles erreichen, in jedem Zustand
  const erreicht = `(m,x,y)=>{S.map=m;placePlayer(x,y);const E=ents(),zu=new Set(E.map(e=>e.x+','+e.y)),M=MAPS[m],Q=[[x,y]],D=new Set([x+','+y]),R=[];while(Q.length){const[a,b]=Q.shift();for(const[i,j]of[[0,1],[1,0],[0,-1],[-1,0]]){const u=a+i,v=b+j,k=u+','+v;if(D.has(k)||!M.rows[v]||!M.rows[v][u]||SOLID.has(M.rows[v][u])||zu.has(k))continue;D.add(k);if(!M.exits.some(e=>e.x===u&&e.y===v))Q.push([u,v])}}
    if(zu.has(x+','+y))R.push(m+': Eingang belegt');const nah=e=>[[0,1],[1,0],[0,-1],[-1,0]].some(([i,j])=>D.has((e.x+i)+','+(e.y+j)));for(const e of E)if(/^ss/.test(e.id)&&!/_\\d+$|^ssaus|2$/.test(e.id)&&!nah(e)&&!E.some(o=>o.id.startsWith(e.id+'_')&&nah(o)))R.push(m+': '+e.id+' nicht erreichbar');
    for(const e of M.exits)if(!D.has(e.x+','+e.y))R.push(m+': Ausgang '+e.x+','+e.y);for(const e of M.exits)if(SOLID.has(MAPS[e.to].rows[e.ty][e.tx]))R.push(m+': Ziel fest '+e.to);return R}`;
  for (const z of ['S.flags.ssL=0', 'S.flags.ssL=1;S.flags.ssE=1', 'S.flags.ssL=9;S.flags.ssBuch=1;S.flags.ssE=9;S.flags.ssEfeu=1', 'S.flags.route=1;S.seal=false', 'S.flags.ssEfeu=2;S.flags.ssBuch=2', 'S.flags.ssFenster=1;S.flags.ssBecher=2', 'S.flags.ssFenster=2;S.flags.ssBecher=1', 'S.flags.route=0;S.seal=true;S.flags.ssR=1;S.flags.ssG=1'])
    for (const [m, x, y] of [['sonnenseite', 13, 16], ['sonnenseite', 5, 14], ['sonnenseite', 22, 14], ['sslinden', 7, 11], ['ssraben', 8, 11], ['ssrose', 8, 11], ['ssgold', 7, 11], ['leuchtturm', 5, 10], ['leuchtturm', 8, 5], ['leuchtlampe', 8, 9], ['stadt', 19, 1]])
      for (const r of JSON.parse(await ev(page, `${z};JSON.stringify((${erreicht})('${m}',${x},${y}))`))) if (m !== 'stadt' || /19,0|belegt|sstor/.test(r)) abw.push(z + ' ' + r);
  await ende(f, s);
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const q = [
  [beide, { name: 'gut-de', lang: 'de', kampf: 1 }], [beide, { name: 'boese-en-kaela', lang: 'en', fem: 1, boese: 1 }], [beide, { name: 'gut-en', lang: 'en' }],
  [beide, { name: 'weg-de', lang: 'de', weg: 1 }], [beide, { name: 'weg-en', lang: 'en', weg: 1 }], [tor, { name: 'tor-de', lang: 'de' }],
  [haeuser, { name: 'haus-gut-de', lang: 'de' }], [haeuser, { name: 'haus-boese-en-kaela', lang: 'en', fem: 1, boese: 1 }], [haeuser, { name: 'haus-weg-en', lang: 'en', weg: 1 }], [haeuser, { name: 'haus-mitten-de', lang: 'de', mitten: 1 }],
].filter(([, f]) => !nur || nur.includes(f.name));
await Promise.all(Array.from({ length: Number(ARG.parallel || 3) }, async () => { while (q.length) { const [fn, f] = q.shift(); try { await fn(f); } catch (e) { ergebnisse.push({ name: f.name, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', f.name, e.message); } } }));
let md = '# Test „Die Sonnenseite“\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md + ergebnisse.map(e => `\n### Texte ${e.name}\n${e.texte.map(t => '- ' + t).join('\n')}\n`).join(''));
console.log(md.slice(0, 6000));
await browser.close(); server.close();
process.exitCode = fehler.length || deutschReste.size || ergebnisse.some(e => e.abw.length) ? 1 : 0;
