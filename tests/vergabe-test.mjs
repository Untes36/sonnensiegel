// Test für Kapitel 8 „Die Vergabe“ (js/vergabe.js, js/vergabebild.js)
// Aufruf (im Ordner tests):  node vergabe-test.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'vergabe'); fs.mkdirSync(OUT, { recursive: true });
const ARG = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const BOT = fs.readFileSync(path.join(HIER, 'bot-im-spiel.js'), 'utf8')
  // Der Bot geht nicht durch Haustüren, die nur zufällig auf dem Weg liegen
  .replace("&& !occ[x + ',' + y];", "&& !occ[x + ',' + y] && !(m.exits || []).some(e => e.x === x && e.y === y);");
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia', 'Tomek', 'Mila', 'Hanne', 'Tobi', 'Linhart', 'Jorin', 'Rieke', 'Gottlieb', 'Lotte', 'Bertram', 'Grete', 'Hilde', 'Harm', 'Wenzel', 'Korbin', 'Mara', 'Morgensang', 'Schilfgrund', 'Hohenlicht', 'Fenna', 'Onno', 'Tjark', 'Imke', 'Okko', 'Pelle', 'Almut', 'Lindenfels'];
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
// Stand am Morgen nach Kapitel 7: Kael steht im Norden von Weidenau, der Sternenturm ist noch nicht bestiegen
const KAP = f => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,feld:1,dorf:1,wacht:1,jost:1,f1:1,f2:1,f3:1,hirte:1,rHirte:1,wauftrag:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,tarek1:1,tarek2:1,hexe:1,ch3:1,klamm:1,stein:1,endB:1,archiv:1,koloss:1,bes_dorf:1,bes_feld:1,bund:'',auEnde:1,au:7,auW:'o',route:1,livHinweis:1,vaterWahr:1,huegelkoenig:1,livGrab:1,k6:7,k6End:1,k6Tobi:2,k7:6,k7v:3,k7End:1,k7Kinder:1});
  for(const k of K6_ORT)f["k6n_"+k]=1;
  Object.assign(f,${JSON.stringify(f.neben ? { ssBuch: 1, ssEfeu: 1, ssFenster: 1, ssNamen: 1, hvBogen: 1, dvZettel: 1, mvEnde: 1 } : f.schlecht ? { ssBuch: 2, ssEfeu: 2, ssFenster: 2, hvBogen: 2, dvZettel: 2 } : {})});
  ${f.alt ? 'f.turmTop=1;' : ''}S.chap=4;S.ng=${f.ng ? 1 : 0};S.seal=false;S.lager={da:{},tro:{},g:{}};
  for(const id of ${f.allein ? '[]' : "['lyra','cassian','tarek','wolf']"})if(!has(id)&&S.party.length<5)S.party.push(mkMember(id,1));
  if(${!!f.allein}){S.party=S.party.filter(m=>m.id==='kael');f.bund='daemmerung'}
  for(const m of S.party){m.lv=${f.lv || 36};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.items.aether=10;S.gold=500;S.map='dorf';placePlayer(11,2);S.clk=20;save();return chapName(S)})()`;
const wahl = a => `__R.vorgabe=${JSON.stringify(a)}.map(([r,i])=>[new RegExp(r),i]);0`;
const LAGE = "JSON.stringify({m:S.map,x:S.x,y:S.y,k8:S.flags.k8,c:S.flags.k8c,h:S.flags.k8h,wahl:S.flags.k8Wahl,ziel:goalTgt()&&goalTgt().t,gp:goalPoint(),overs:__R.overs})";
async function spiel(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0'); await ev(page, KAP(f));
  await ev(page, wahl([['Neues Spiel|New Game', f.skip ? 1 : 0], ['jetzt spielen|chapter .*now', 0], ['^(Was antwortet|What does Kaela? say)', f.wahl - 1], ['für Lady|for Lady', f.sagt[0]], ['für Gräfin|for Countess', f.sagt[1]], ['für Graf |for Count ', f.sagt[2]], ['mit der Liste|with the list', f.wahl - 1]]));
  if (f.alt) { await ev(page, "S.map='sonnenseite';placePlayer(12,11);0"); await sleep(500); if (await ev(page, 'k8N()')) abw.push('Altstand wird gezwungen'); if (!await ev(page, "goalTeile().side.some(z=>z.k==='k8alt')")) abw.push('Nebenziel für Altstand fehlt'); await ev(page, "run(ents().find(e=>e.id==='k8philalt').talk);0"); }
  else await ev(page, "run(()=>go('feld',12,3));0");
  await sleep(400);
  const t0 = Date.now(), gesehen = new Set(); let letzte = '', seit = Date.now(), haus = -1;
  while (true) {
    const r = await ev(page, '__bot()').catch(e => 'fehler ' + e.message);
    const L = JSON.parse(await ev(page, `JSON.stringify([S.flags.k8||0,!!S.flags.k8End,!!S.flags.k8Skip,S.map,!!B&&!!UI.querySelector('.menu.cmd'),B?B.en.map(e=>e.id).join('+'):'',${ruhig},(S.flags.k8c||0)+'t'+(S.flags.k8t||0),B?B.en.length:0])`));
    const key = `${L[0]}-${L[3]}-${L[7]}`;
    if (f.bild) {
      if (L[6] && !gesehen.has(key) && /schilf|hohen|siegelw|sonnen|kloster|stadt/.test(L[3])) { gesehen.add(key); await sleep(1100); await shot(page, `${f.name}-${String(gesehen.size).padStart(2, '0')}-${key}`); }
      if (L[4] && !gesehen.has(L[5])) { gesehen.add(L[5]); await sleep(300); await shot(page, `${f.name}-kampf-${L[5]}`); }
    }
    if (/theodora/.test(L[5])) haus = L[8] - 1;
    const neu = JSON.stringify([L[0], L[3], L[5], L[7]]); if (neu !== letzte) { if (ARG.laut) log(f.name, neu); letzte = neu; seit = Date.now(); }
    if (L[6] && (L[1] || L[2])) break;
    if (Date.now() - seit > (L[5] ? 400000 : 120000)) { abw.push('steckt fest: ' + await ev(page, LAGE)); await shot(page, f.name + '-fest'); break; }
    if (Date.now() - t0 > 1500000) { abw.push('Zeit um'); break; }
    await sleep(r === 'warten' ? 50 : 20);
  }
  const L = JSON.parse(await ev(page, LAGE)); log(f.name, JSON.stringify(L), Math.round((Date.now() - t0) / 1000) + ' s');
  if (f.skip) { if (L.k8) abw.push('trotz Überspringen begonnen'); }
  else {
    if (L.wahl !== f.wahl) abw.push(`Wahl ${L.wahl} statt ${f.wahl}`);
    if ((L.h || 0) !== f.haeuser) abw.push(`Häuser ${L.h} statt ${f.haeuser}`);
    if (haus !== f.wachen) abw.push(`${haus} Wachen statt ${f.wachen}`);
    if (!await ev(page, "JSON.stringify(S).includes('k8ring')")) abw.push('Serviettenring fehlt');
    if (!f.alt && await ev(page, 'chapName(S)') !== 'Kapitel 8 · Die Vergabe') abw.push('Kapitelname ' + await ev(page, 'chapName(S)'));
    // Danach: jede Figur und jedes neue Ding hat etwas zu sagen
    for (const [m, x, y] of [['schilfgrund', 11, 14], ['moor', 17, 2], ['siegelwerk', 8, 11], ['hohenlicht', 4, 11], ['hohenlicht', 17, 9], ['sonnenseite', 14, 8], ['sslinden', 8, 11], ['stadt', 4, 13], ['kloster', 10, 13]]) {
      await ev(page, `S.map='${m}';placePlayer(${x},${y});BGM=null;0`); await sleep(900); if (f.bild) await shot(page, `${f.name}-danach-${m}-${x}`);
      if (x === 17 && m === 'hohenlicht') continue;
      const wen = "ents().filter(e=>e.talk&&!e.fire&&!/^hhtafel\\\\d/.test(e.id)&&(/^(k8|md|sw|hh)/.test(e.id)||e.id==='ssphilippa'))".replace(/\\\\/g, '\\'), n = await ev(page, wen + '.length');
      for (let i = 0; i < n; i++) { await ev(page, `{const e=${wen}[${i}];if(e&&e.id!=='k8tuer')run(e.talk);0}`); await sleep(60); if (await bis(page, ruhig, 60000) !== 'ok') abw.push(m + ' danach endet nicht: ' + i); }
    }
    if (!f.alt && !/Sternenturm|Star Tower/.test(await ev(page, 'goalTgt().t'))) abw.push('Ziel danach: ' + await ev(page, 'goalTgt().t'));
    // Kapitel 10: Wer die Liste gelesen hat, kommt in die Kathedrale
    await ev(page, "S.flags.turmTop=1;S.flags.vorNacht=1;S.map='dom';placePlayer(10,17);0"); await sleep(200);
    await ev(page, 'run(domHelfer);0'); await sleep(200); if (await bis(page, ruhig, 60000) !== 'ok') abw.push('Kathedrale endet nicht');
    await sleep(700); if (f.bild) await shot(page, `${f.name}-danach-dom`);
    const D = JSON.parse(await ev(page, "JSON.stringify([ents().filter(e=>/^k8b/.test(e.id)).length,ents().filter(e=>/^k8kr/.test(e.id)).length,S.flags.df2||0])"));
    if (D.join() !== (f.wahl === 1 ? '3,2,1' : `0,0,${D[2]}`)) abw.push('Kathedrale: ' + D);
    for (const art of ['licht', 'wahrheit', 'urteil', 'wandel', 'hain', 'nacht']) for (const t of ['Die Vergabe', 'Schilfgrund']) if (await ev(page, `absTafeln('${art}').some(t=>t.n==='${t}')`) !== (art !== 'licht')) abw.push('Abspann: ' + art);
  }
  if (await ev(page, '!!k8Ziel()')) abw.push('Ziel bleibt stehen');
  const roh = JSON.parse(await ev(page, `JSON.stringify([...Object.keys(SZ).filter(k=>/^(k8|md[A-Z])/.test(k)).flatMap(k=>SZ[k].flatMap(r=>[r[0],r[1]])),...TB.filter(e=>/^k8/.test(e.k)).flatMap(e=>[e.n,...e.t,e.r]),...K8_HAUPT,EQ.k8ring.n,SK.k8namen.n,SK.k8namen.d,...K8_ORT.map(o=>o[0]),...['schilfgrund','hohenlicht','siegelwerk'].map(k=>MAPS[k].name),NO_TRAVEL.hohenlicht,...['theodora','k8hauswache'].flatMap(k=>[EN[k].n,...LORE[k],...EN[k].lines,...(PHASE[k]||[]),...(BOSSRUF[k]||[]),...(FAEH[k]||[]).flatMap(x=>[x.n[0]])])].filter(t=>t&&t!=='K'&&!['Lyra','Brann','Tarek','Cassian','Bertold'].includes(t)&&I18N_D[t]==null))`));
  if (roh.length) abw.push('ohne Englisch: ' + [...new Set(roh)].slice(0, 12).join(' | '));
  const alle = await texte(page, f);
  if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
  if (alle.some(t => /undefined|NaN/.test(t))) abw.push('undefined im Text: ' + alle.find(t => /undefined|NaN/.test(t)));
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.filter(t => /\bKael\b/.test(t)).slice(0, 4).join(' / '));
  if (L.overs) abw.push('Hinweis: ' + L.overs + ' Niederlagen (Auto-Kampf)');
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
// Alles, was man ansprechen muss, ist erreichbar, und nichts steht aufeinander
async function karte() {
  const f = { name: 'karte', lang: 'de', neben: 1 }, { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(f));
  const dorf = ['mdfenna', 'mdonno', 'mdtjark', 'mdimke', 'mdokko', 'mdpelle', 'mdalmut', 'mdlat1', 'mdlat2', 'mdlat3', 'mdtorf1', 'mdtorf2', 'mdreuse', 'mdtisch', 'mdt1', 'mdt2', 'mdt3', 'mdt4', '@11,16'];
  for (const [name, extra, m, x, y, wen] of [
    ['Moor', 'f.k8=1;', 'moor', 11, 15, ['mdmonno', 'mdmimke', '@16,0']], ['Dorf', 'f.k8=1;', 'schilfgrund', 11, 15, dorf], ['Dorf früh', 'f.k8=0;S.chap=2;', 'schilfgrund', 11, 15, dorf],
    ['Pass', 'f.k8=1;', 'pass', 9, 15, [':/^(bergf|k8runa)$/']], ['Kloster', 'f.k8=1;', 'kloster', 10, 13, [':/^(klelin|k8elin)$/']],
    ['Domviertel', 'f.k8=2;', 'domviertel', 13, 5, ['dvwerk', 'dvkunigunde']], ['Werkstatt', 'f.k8=2;', 'siegelwerk', 8, 11, ['swkuni', 'swsilber1', 'swsilber2', 'swofen', 'swbank', 'swregal1', 'swregal2', 'swkisten', '@8,12']],
    ['Leine', 'f.k8=2;', 'sonnenseite', 14, 8, ['sswaesche']], ['Hintertür', 'f.k8=3;f.k8W=1;f.k8S=1;', 'sonnenseite', 14, 8, ['k8tuer', '@16,1', 'sswaesche']],
    ['Haus', 'f.k8=3;f.k8hi=1;f.k8c=0;', 'hohenlicht', 4, 11, ['hhildburg', 'hhanrichte', 'hhminna', 'hhtafel', 'hhtafel2', 'hhtafel8', 'hhtafel4', 'hhw0', 'hhw1', 'hhw2', 'hhw3', '@4,12']], ['Severus', 'f.k8=4;f.k8c=5;', 'hohenlicht', 4, 11, ['hhtafel4']],
    ['Danach Haus', 'f.k8=6;f.k8End=1;f.k8Wahl=1;', 'hohenlicht', 4, 11, ['hhildburg', 'hhtafel']], ['Zettel', '', 'stadt', 10, 12, ['k8zettel0', 'k8zettel1', 'k8zettel2', 'k8zettel3']],
    ['Kathedrale', 'f.turmTop=1;f.domHilfe=1;', 'dom', 10, 17, ['k8b0', 'k8b1', 'k8b2', 'k8kr1', 'k8kr2', '@10,3']]]) {
    const r = JSON.parse(await ev(page, `(()=>{const f=S.flags;S.chap=4;${extra}S.map='${m}';placePlayer(${x},${y});const E=ents(),zu=new Set(E.filter(e=>!e.spot&&!e.flach&&!e.foe).map(e=>e.x+','+e.y)),seen=new Set([S.x+','+S.y]),q=[[S.x,S.y]],aus=[];
      if(solidAt(S.x,S.y))aus.push('Start steht in der Wand');
      while(q.length){const[x,y]=q.shift();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(x+a)+','+(y+b);if(seen.has(k)||solidAt(x+a,y+b)||zu.has(k))continue;seen.add(k);q.push([x+a,y+b])}}
      for(const id of ${JSON.stringify(wen)}){if(id[0]==='@'){if(!seen.has(id.slice(1)))aus.push('Weg '+id+' zu');continue}const e=E.find(e=>id[0]===':'?eval(id.slice(1)).test(e.id):e.id===id);if(!e){aus.push(id+' fehlt');continue}if(![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>seen.has((e.x+a)+','+(e.y+b))))aus.push(id+' nicht erreichbar')}
      for(const e of E)if(/^(k8|md|sw|hh)/.test(e.id)){if(E.some(o=>o!==e&&o.x===e.x&&o.y===e.y))aus.push(e.id+' doppelt belegt');if(e.look&&SOLID.has(tileAt(MAPS[S.map],e.x,e.y)))aus.push(e.id+' steht in der Wand')}return JSON.stringify(aus)})()`));
    if (r.length) abw.push(`${name}: ` + r.join(', '));
    await sleep(900); await shot(page, 'karte-' + name);
  }
  // Mit Siegel ist dort nur Schilf
  const zu = JSON.parse(await ev(page, "(()=>{S.map='moor';S.flags.k8=0;S.flags.k8End=0;S.seal=true;placePlayer(17,2);const r=[k8Moordorf(),solidAt(16,0),ents().some(e=>e.id==='mdschilf'),ents().some(e=>/^mdm/.test(e.id)),MAPS.moor.exits.some(e=>e.to==='schilfgrund')];S.seal=false;return JSON.stringify(r)})()"));
  if (zu.join() !== 'false,true,true,false,false') abw.push('Mit Siegel: ' + zu);
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
// Bilder der Angriffe, und: Die Wachen legen die Waffen weg, wenn man sie beim Namen nennt
async function bilder() {
  const f = { name: 'bilder', lang: 'de' }, { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(f)); await ev(page, "S.flags.k8=3;S.flags.k8c=5;S.map='hohenlicht';placePlayer(15,9);S.items={trank:9};for(const m of S.party){m.lv=60;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0");
  await ev(page, "run(()=>battle(['k8hauswache','theodora','k8hauswache','k8hauswache'],{boss:1}));0");
  for (let n = 0; n < 6; n++) { await sleep(700); await shot(page, `auftritt-${n}`); }
  if (!await warteAuf(page, '!!B&&!!UI.querySelector(".menu.cmd")', 20000)) abw.push('Kampf beginnt nicht');
  await shot(page, 'kampf');
  for (const [i, a] of JSON.parse(await ev(page, 'JSON.stringify(Object.keys(BA_BILD.theodora))')).entries()) {
    await ev(page, `{const e=B.en.find(e=>e.id==='theodora');window.__z=0;bossZeig(e,FAEH.theodora.find(x=>x.n[0]===${JSON.stringify(a)}),B.pa[0],BA_BILD.theodora[${JSON.stringify(a)}]).then(()=>__z=1);0}`);
    for (let n = 1; n <= 5; n++) { await sleep(n < 3 ? 550 : 300); await shot(page, `bild-${i}-${n}`); }
    if (!await warteAuf(page, '__z===1', 15000)) abw.push(a + ' endet nicht');
  }
  const z = JSON.parse(await ev(page, "(async()=>{const t=B.en.find(e=>e.id==='theodora'),u=B.pa[0],a=[];const v=()=>{const h=t.hp;hurt(t,400,1,{});return h-t.hp};a.push(k8Wachen().length,v());const d=skillsOf(u).includes('k8namen'),d2=skillsOf(B.pa[1]).includes('k8namen');for(let i=0;i<3;i++){await doCmd(u,{type:'sk',k:'k8namen',t});a.push(k8Wachen().length)}a.push(v(),skillsOf(u).includes('k8namen'));return JSON.stringify([a,d,d2])})()"));
  log('Wachen', JSON.stringify(z)); if (z[0][0] !== 3 || z[0][4] !== 0 || z[0][5] <= z[0][1] || z[0][6] || !z[1] || z[2]) abw.push('Namen: ' + JSON.stringify(z));
  await shot(page, 'ohne-wachen');
  if (await bis(page, ruhig, 200000) !== 'ok') abw.push('Kampf endet nicht');
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const q = [
  { name: 'drucken-de', lang: 'de', neben: 1, wahl: 1, sagt: [0, 0, 1], haeuser: 7, wachen: 1, bild: 1 },
  { name: 'verbrennen-en-kaela', lang: 'en', fem: 1, wahl: 2, sagt: [0, 0, 0], haeuser: 6, wachen: 1, bild: 1 },
  { name: 'drucken-en-schlecht', lang: 'en', schlecht: 1, wahl: 1, sagt: [0, 1, 2], haeuser: 0, wachen: 3 },
  { name: 'allein-de-kaela', lang: 'de', fem: 1, allein: 1, neben: 1, wahl: 2, sagt: [1, 1, 2], haeuser: 5, wachen: 1, lv: 50 },
  { name: 'altstand-de', lang: 'de', alt: 1, wahl: 1, sagt: [2, 2, 0], haeuser: 0, wachen: 3 },
  { name: 'ngplus-skip', lang: 'de', ng: 1, skip: 1, sagt: [0, 0, 0], wahl: 1 },
].map(f => [f.name, () => spiel(f)]).concat([['karte', karte], ['bilder', bilder]]).filter(([n]) => !nur || nur.includes(n));
await Promise.all(Array.from({ length: Number(ARG.parallel || 3) }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Test „Die Vergabe“\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md + ergebnisse.map(e => `\n### Texte ${e.name}\n${e.texte.map(t => '- ' + t).join('\n')}\n`).join(''));
console.log(md.slice(0, 6000));
await browser.close(); server.close();
process.exitCode = fehler.length || deutschReste.size || ergebnisse.some(e => e.abw.some(a => !a.startsWith('Hinweis'))) ? 1 : 0;
