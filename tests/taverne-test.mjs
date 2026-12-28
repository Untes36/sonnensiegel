// Test für die Taverne und das belebte Kloster (js/taverne.js, js/klosterleben.js)
// Aufruf (im Ordner tests):  node taverne-test.mjs   (--nur=de-leute,de-spiel,en-leute,en-spiel,alt)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'taverne'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Serana', 'Ivette', 'Oda', 'Almut', 'Runhild', 'Jutta', 'Lennart', 'Oskar', 'Grimbald', 'Balduin', 'Pia', 'Theda', 'Emil', 'Erlenbruch', 'Eschgrund', 'Alma', 'Gerold', 'Jorunn', 'Bente', 'Florian', 'Johanna', 'Paul', 'Ortwin', 'Rieke', 'Ekkehard', 'Elmar', 'Volkmar', 'Ottilie', 'Hartwig', 'Jobst', 'Lotte', 'Grete', 'Bertram', 'Wenzel', 'Fiete', 'Enno', 'Wiebke', 'Gesa', 'Jannik', 'Ole', 'Tilda', 'Fenja', 'Hauke', 'Ute', 'Clara', 'Kuno', 'Jule', 'Trine', 'Wendel', 'Grit', 'Hannes', 'Aurelian'];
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
const KAP = ch => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,rHirte:1,wsignal:1,wauftrag:1,wk:1,wf1:1,wf2:1,bericht:1,kessel:1,khaus:1,kgrab:1,kbanner:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,h_bond:1,ef1:1,ef2:1,ef3:1,ef4:1,tarek2:1,mineIn:1${ch > 2 ? ',hexe:1,ch3:1,archiv:1,archivar:1,archivIn:1,koloss:1,bericht3:1,seranaVerz:1,seranaFalle:1' : ''}});
  S.chap=${ch};S.seal=true;S.riss=['vogel','puppe'];S.pq={cassian:2,brann:2,ivette:2,sigrun:2,morla:2};S.bw=20;
  S.party=S.party.filter(m=>m.id==='kael');
  for(const id of ${ch > 2 ? "['brann','cassian','ivette','serana']" : "['lyra','brann','cassian','wolf']"})S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=${ch > 2 ? 24 : 18};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.bond={cassian:1};S.items.trank=20;S.map='feld';placePlayer(9,10);S.clk=20;save();return 1})()`;
// Kürzester Weg vom Eingang bis neben die Figur; stellt Kael davor
const HIN = (map, id, von) => `(()=>{S.map='${map}';placePlayer(${von});const M=MAPS.${map},es=ents(),z=es.find(e=>e.id==='${id}');if(!z)return 'fehlt';
  const zu=new Set(es.map(e=>e.x+','+e.y)),h=M.rows.length,w=M.rows[0].length,q=[[${von}]],s=new Set(['${von}'.replace(' ','')]);
  while(q.length){const[x,y]=q.shift();const d=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const X=x+d[i][0],Y=y+d[i][1];if(X===z.x&&Y===z.y){placePlayer(x,y);S.dir=i;return 'ok'}
    if(X<0||Y<0||X>=w||Y>=h||s.has(X+','+Y)||zu.has(X+','+Y)||SOLID.has(tileAt(M,X,Y)))continue;s.add(X+','+Y);q.push([X,Y])}}
  return 'kein Weg'})()`;


const VON = { taverne: '9,12', kloster: '10,14', stadt: '26,8' };
const setze = (map, ch, siegel) => `(()=>{kpSpielen=async()=>{};for(const k of Object.keys(S.flags))if(/^tv/.test(k))delete S.flags[k];S.chap=${ch};S.seal=${siegel};S.flags.route=${siegel ? 0 : 1};S.map='${map}';placePlayer(${VON[map]});return 1})()`;
// Jede Figur steht frei, hat ein Bild und ist erreichbar; Ausgänge und Haustüren bleiben frei
const PRUEF = map => `(()=>{const M=MAPS.${map},es=ents(),aus=[],zu=new Set(es.map(e=>e.x+','+e.y)),q=[[${VON[map]}]],s=new Set(['${VON[map]}']),da=new Set(s);
  while(q.length){const[x,y]=q.shift();for(const[a,b]of[[0,-1],[1,0],[0,1],[-1,0]]){const X=x+a,Y=y+b,k=X+','+Y;da.add(k);if(s.has(k)||X<0||Y<0||Y>=M.rows.length||X>=M.rows[0].length||zu.has(k)||SOLID.has(tileAt(M,X,Y)))continue;s.add(k);q.push([X,Y])}}
  for(const e of es){if(es.some(o=>o!==e&&o.x===e.x&&o.y===e.y))aus.push('doppelt '+e.id);if(e.talk&&!da.has(e.x+','+e.y)&&!['tvwirtin','tvjonte','tvfass2','tvfass3','tvtheke_13','tvschild'].includes(e.id))aus.push('unerreichbar '+e.id);if(e.prop&&!ORT_BILD[e.prop])aus.push('Bild fehlt '+e.prop);if(e.look&&!LK[e.look])aus.push('Aussehen fehlt '+e.look)}
  for(const x of M.exits)if(!s.has(x.x+','+x.y))aus.push('Ausgang zu '+x.to);return JSON.stringify(aus)})()`;
async function reden(page, f, abw, map, id, vorgabe = '') {
  await ev(page, `__R.vorgabe=[[/./,0]${vorgabe ? ',' : ''}${vorgabe}];0`);
  for (let i = 0; i < 12; i++) {
    const r = await ev(page, HIN(map, id, VON[map])); if (r !== 'ok') { if (i > 10) abw.push(`${map}/${id}: ${r}`); await sleep(120); continue; }
    await sleep(50); await page.keyboard.press('Enter'); await sleep(140); if (await ev(page, 'stack.length>0||busy')) break;
    if (i === 11) { abw.push(`${map}/${id}: Ansprechen öffnet nichts`); return; }
  }
  if (await bis(page, ruhig, 45000) !== 'ok') abw.push(`${map}/${id}: Gespräch endet nicht`);
}
async function lauf(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [], soll = (ok, t) => { if (!ok) abw.push(t); };
  await ev(page, KAP(3)); await ev(page, 'S.flags.auSkip=1;S.gold=2000;S.flags.kloster=1;__R.texts.clear();0');
  if (f.teil === 'leute') {
  // Hinein durch die Haustür in Aurenhall und wieder hinaus
  await ev(page, "S.map='stadt';S.flags.stadt=1;placePlayer(22,16);S.dir=0;0"); await sleep(1500);
  await page.keyboard.down('ArrowUp'); await sleep(500); await page.keyboard.up('ArrowUp');
  soll(await bis(page, "S.map==='taverne'&&S.flags.taverne===1&&" + ruhig, 20000) === 'ok', 'Haustür führt nicht in die Taverne');
  await sleep(2500); await shot(page, `${f.name}-taverne`);
  await ev(page, "placePlayer(9,12);0"); await page.keyboard.down('ArrowDown'); await sleep(500); await page.keyboard.up('ArrowDown');
  soll(await warteAuf(page, "S.map==='stadt'&&S.x===22&&S.y===16&&" + ruhig), 'Ausgang führt nicht vor die Haustür'); await sleep(300); await shot(page, `${f.name}-haus`);
  for (const [ch, siegel] of [[1, true], [2, true], [3, true], [4, false]]) for (const map of ['taverne', 'kloster', 'stadt']) {
    await ev(page, setze(map, ch, siegel)); await sleep(100);
    const p = JSON.parse(await ev(page, PRUEF(map))); if (map !== 'stadt' || siegel) for (const t of p) if (map !== 'stadt' || /tv|taverne/.test(t)) abw.push(`${map} Kapitel ${ch}: ${t}`);
    if (map === 'stadt' || ch === 1) continue;
    const ids = JSON.parse(await ev(page, `JSON.stringify(ortLeute().map(s=>s.id))`));
    for (const id of ids) await reden(page, f, abw, map, id);
    await ev(page, `placePlayer(${map === 'taverne' ? '9,8' : '11,9'});0`); await sleep(700); await shot(page, `${f.name}-${map}-${ch}`);
  }
  } else {
  // Essen, Runde, Zimmer
  const T = async (ch, siegel) => { await ev(page, setze('taverne', ch, siegel)); };
  await T(3, true); await ev(page, 'delete S.essen;S.gold=2000;0');
  await reden(page, f, abw, 'taverne', 'tvtheke_15'); soll(await ev(page, "S.essen&&S.essen.k==='eintopf'&&S.essen.n===5&&S.gold===1985"), 'Eintopf wirkt nicht');
  await ev(page, 'delete S.essen;S.gold=2000;0');
  soll(await ev(page, "(()=>{const b=B,p={},e={};B={pa:[p],en:[e]};delete S.essen;const r=(u,t)=>bufM(u,t,0),x=[r(p,e),r(e,p)];S.essen={k:'braten',n:1};const y=[r(p,e),r(e,p)];S.essen={k:'eintopf',n:1};const z=[r(p,e),r(e,p)];delete S.essen;B=b;return y[0]>x[0]&&y[1]===x[1]&&z[0]===x[0]&&z[1]<x[1]})()"), 'Essen ändert den Schaden falsch');
  // Gerüchte: jedes kommt genau einmal, dann Gerede
  await ev(page, "S.flags.feld=1;S.flags.pass=1;S.flags.moor=1;for(const k of['minenwyrm','huegelkoenig','oda','pc1','mc1'])delete S.flags[k];0");
  const ger = await ev(page, 'TV_GERUECHT.filter(g=>g.w(S.flags)).length'); soll(ger >= 7, 'zu wenige Gerüchte: ' + ger);
  await ev(page, 'window.__ask=ask;ask=async(t,o)=>2;0');
  for (let i = 0; i <= ger; i++) { await ev(page, 'run(tvWirtin);0'); await sleep(50); await bis(page, ruhig, 20000); }
  soll(await ev(page, "Object.keys(S.flags).filter(k=>/^tvg_/.test(k)).length") === ger, 'Gerüchte fehlen');
  await ev(page, 'ask=async()=>3;S.party[0].hp=1;run(tvWirtin);0'); await sleep(300); await bis(page, ruhig, 20000); soll(await ev(page, 'S.party[0].hp>1'), 'Zimmer heilt nicht');
  await ev(page, 'ask=window.__ask;0');
  // Lieder, Hund, Tische
  for (const [ch, s] of [[3, true], [4, false]]) { await T(ch, s); for (let i = 0; i < 3; i++) { await ev(page, `window.__ask=ask;ask=async()=>${i};run(tvLied);0`); await sleep(50); await bis(page, ruhig, 20000); await ev(page, 'ask=window.__ask;0'); } }
  soll(await ev(page, 'BGM===null'), 'Musik bleibt nach dem Lied hängen');
  for (const id of ['tvhund', 'tvkamin', 'tvstamm', 'tvgarde', 'tvtreppe']) await reden(page, f, abw, 'taverne', id);
  await ev(page, 'window.__pt=S.party;0');
  for (const s of [true, false]) { await T(s ? 3 : 4, s); await ev(page, "S.party=[window.__pt[0],...['brann','lyra','cassian','serana','wolf','sigrun','ivette','morla','tarek','hasel','levin'].map(id=>mkMember(id,1))];0"); for (let i = 0; i < 10; i++) { await ev(page, 'run(tvTisch);0'); await sleep(50); if (s && i === 0) { await sleep(300); await shot(page, `${f.name}-gruppentisch`); } await bis(page, ruhig, 20000); } soll(await ev(page, `TV_TISCH.every(t=>!!S.flags['tvt_'+t.id]===(t.siegel==null||!!t.siegel===${s}))`), 'Gruppentisch: Gespräche fehlen, Siegel ' + s); }
  await ev(page, 'S.party=window.__pt;0');
  // Küchenjunge: wegsehen und melden, danach ohne Siegel
  for (const w of [0, 1]) {
    await T(3, true); await reden(page, f, abw, 'taverne', 'tvtheke_17', `[/./,${w}]`); soll(await ev(page, 'S.flags.tvJunge') === w + 1, 'Küchenjunge, Wahl ' + w);
    await reden(page, f, abw, 'taverne', 'tvtheke_17'); soll(await ev(page, "ents().some(e=>e.id==='tvjonte')") === !w, 'Küchenjunge steht falsch, Wahl ' + w);
    await ev(page, 'S.chap=4;S.seal=false;S.flags.route=1;S.items.aether=0;0'); await reden(page, f, abw, 'taverne', 'tvtheke_17'); soll(await ev(page, 'S.items.aether||0') === (w ? 0 : 3), 'Dank des Küchenjungen, Wahl ' + w);
  }
  await T(4, false); await reden(page, f, abw, 'taverne', 'tvtheke_17'); soll(await ev(page, 'S.flags.tvJunge') === 3, 'Jonte ohne Vorgeschichte');
  // Würfeln: Einsatz weg, Auszahlung stimmt, Wims Beutel hat ein Ende
  await T(3, true); await ev(page, 'S.gold=100;__R.vorgabe=[[/./,0]];run(tvWim);0'); await warteAuf(page, "!!document.querySelector('.tvw')", 20000).catch(() => 0);
  for (let i = 0; i < 40 && !await ev(page, "!!document.querySelector('.tvw')&&stack.length>0"); i++) { if (await ev(page, 'stack.length>0')) await page.keyboard.press('Enter'); await sleep(100); }
  await sleep(300); await shot(page, `${f.name}-wuerfeln`); soll(await ev(page, 'S.gold') === 90, 'Einsatz wird nicht abgezogen');
  await ev(page, `__R.vorgabe=[[/Aufhören|Stop|Genug|Enough/,1],[/./,0]];0`); await ev(page, `ask=(a=>async(t,o,n)=>o.length===2?1:a(t,o,n))(ask);0`); await bis(page, ruhig, 30000);
  soll(await ev(page, "[90,100,110].includes(S.gold)&&S.flags.tvWim===S.gold-100&&!document.querySelector('.tvw')"), 'Auszahlung stimmt nicht: ' + await ev(page, 'S.gold+"/"+S.flags.tvWim'));
  await ev(page, 'ask=window.__ask;S.flags.tvWim=200;S.gold=100;0'); await reden(page, f, abw, 'taverne', 'tvwim'); soll(await ev(page, 'S.gold') === 100, 'Wim spielt mit leerem Beutel');
  // Essen läuft nach fünf Kämpfen aus
  await ev(page, "S.essen={k:'braten',n:2};S.party.forEach(m=>{m.lv=60;const s=stats(m);m.hp=s.mhp});S.map='feld';placePlayer(9,10);0");
  for (let i = 0; i < 2; i++) { await ev(page, "run(()=>battle(['ratte']));0"); await sleep(500); soll(await bis(page, ruhig, 90000) === 'ok', 'Kampf endet nicht'); soll(await ev(page, i ? '!S.essen' : 'S.essen.n===1'), 'Essen zählt Kämpfe falsch ' + i); }
  // Speichern und Laden in der Taverne
  await T(3, true); await ev(page, "S.essen={k:'eintopf',n:3};S.flags.taverne=1;save();0"); await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0");
  await page.keyboard.press('ArrowDown'); await sleep(150); await page.keyboard.press('Enter'); soll(await warteAuf(page, "mode==='walk'&&S.map==='taverne'&&S.essen.n===3", 8000), 'Laden in der Taverne klappt nicht');
  }
  await texte(page, f); log(f.name, abw.length ? 'ABWEICHUNGEN' : 'ok', abw.join('\n   ')); ergebnisse.push(...abw.map(a => f.name + ': ' + a)); await ctx.close();
}
// Spielstand aus der Zeit vor der Taverne (tests/stand-kap3.json)
async function alt() {
  const { ctx, page } = await seite({ name: 'alt', lang: 'de' }), st = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
  await ev(page, `localStorage.setItem('sonnensiegel-v1',${JSON.stringify(st)});0`); await page.reload(); await page.waitForFunction(() => window.__ev); await warteAuf(page, "mode==='title'&&stack.length>0");
  await page.keyboard.press('ArrowDown'); await sleep(150); await page.keyboard.press('Enter'); if (!await warteAuf(page, "mode==='walk'", 8000)) ergebnisse.push('alt: lädt nicht');
  for (const m of ['taverne', 'kloster', 'stadt']) { await ev(page, `S.map='${m}';placePlayer(${VON[m]});0`); await sleep(500); const p = JSON.parse(await ev(page, PRUEF(m))).filter(t => m !== 'stadt' || /tv|taverne/.test(t)); if (p.length) ergebnisse.push(`alt ${m}: ${p}`); }
  log('alt fertig'); await ctx.close();
}
const nur = ARG.nur && String(ARG.nur).split(',');
const alle = [['de', {}], ['en', { fem: 1 }]].flatMap(([lang, o]) => ['leute', 'spiel'].map(teil => ({ name: lang + '-' + teil, lang, teil, ...o })));
// Alle Teile laufen gleichzeitig in eigenen Fenstern
await Promise.all([...alle.filter(f => !nur || nur.includes(f.name)).map(lauf), ...(!nur || nur.includes('alt') ? [alt()] : [])]);
await browser.close(); server.close();
if (deutschReste.size) ergebnisse.push('Deutsch im Englischen: ' + [...deutschReste.keys()].slice(0, 12).join(' | '));
if (fehler.length) ergebnisse.push('Fehler: ' + [...new Set(fehler)].slice(0, 5).join('\n'));
console.log(ergebnisse.length ? 'NICHT BESTANDEN\n' + ergebnisse.join('\n') : 'BESTANDEN'); process.exit(ergebnisse.length ? 1 : 0);
