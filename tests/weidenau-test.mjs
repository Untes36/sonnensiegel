// Test für Kapitel 6 „Die Namen von Weidenau“ (js/weidenau.js, js/weidenaubild.js)
// Aufruf (im Ordner tests):  node weidenau-test.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'weidenau'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia', 'Tomek', 'Mila', 'Hanne', 'Tobi', 'Linhart', 'Jorin', 'Rieke', 'Gottlieb', 'Lotte', 'Bertram', 'Grete', 'Hilde', 'Harm', 'Wenzel', 'Korbin', 'Mara'];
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
// Stand am Ausgang der Höhle, kurz bevor Kael nach Aurenhall aufbricht
const KAP = f => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,feld:1,dorf:1,wacht:1,jost:1,f1:1,f2:1,f3:1,hirte:1,rHirte:1,wauftrag:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,tarek1:1,tarek2:1,hexe:1,ch3:1,klamm:1,stein:1,endB:1,archiv:1,koloss:1,bes_dorf:1,bes_feld:1,bund:'',auEnde:1,au:7,auW:'o',auKorn:2,auDorte:3,owg_w1:${f.rieke || 0}});
  ${f.alt ? 'f.route=1;f.vorNacht=1;' : ''}S.chap=4;S.ng=${f.ng ? 1 : 0};S.seal=false;S.lager={da:{},tro:{hirte:1},g:{}};
  for(const id of ${f.allein ? '[]' : "['lyra','cassian','serana','wolf']"})if(!has(id)&&S.party.length<5)S.party.push(mkMember(id,1));
  if(${!!f.allein}){S.party=S.party.filter(m=>m.id==='kael');f.bund='daemmerung'}
  for(const m of S.party){m.lv=${f.lv || 30};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.items.aether=10;S.gold=500;S.map='${f.alt ? 'feld' : 'hoehle'}';placePlayer(${f.alt ? '26,8' : '11,2'});S.clk=20;save();return chapName(S)})()`;
const wahl = a => `__R.vorgabe=${JSON.stringify(a)}.map(([r,i])=>[new RegExp(r),i]);0`;
const LAGE = "JSON.stringify({m:S.map,x:S.x,y:S.y,k6:S.flags.k6,ziel:goalTgt()&&goalTgt().t,gp:goalPoint(),namen:k6Da(),tobi:S.flags.k6Tobi,overs:__R.overs})";
async function spiel(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0');
  await ev(page, KAP(f));
  await ev(page, wahl([['Ausgang der H|way out|exit of the cave|Where to', 1], ['Neues Spiel|New Game', f.skip ? 1 : 0], ['Tomek braucht|Tomek needs', 0], ['Mit Tomek zur Linde|to the linden with', f.wenig ? 0 : 1], ['Siegel glüht|seal glows', f.tobi === 1 ? 0 : 1]]));
  if (f.alt) await ev(page, "S.map='dorf';placePlayer(9,7);run(ents().find(e=>e.id==='k6tomek').talk);0"); else await ev(page, 'run(hoehleExit);0');
  await sleep(400);
  const t0 = Date.now(), gesehen = new Set(); let letzte = '', seit = Date.now();
  while (true) {
    const r = await ev(page, '__bot()').catch(e => 'fehler ' + e.message);
    const L = JSON.parse(await ev(page, `JSON.stringify([S.flags.k6||0,!!S.flags.k6End,!!S.flags.k6Skip,S.map,!!B&&!!UI.querySelector('.menu.cmd'),B?B.en.map(e=>e.id).join('+'):'',${ruhig},k6Zahl()+'/'+k6Gegraben()+'/'+K6_RITTER.filter(q=>S.flags[q[0]]).length,!!K6ZUG,K6SICHT])`));
    if (!f.wenig && L[7][0] === '5') await ev(page, "__R.vorgabe=__R.vorgabe.map(([r,i])=>/Linde/.test(r.source)?[r,0]:[r,i]);0");
    if (f.wenig && L[6] && L[0] === 2 && +L[7][0] >= 2) { await ev(page, 'run(k6TomekTalk);0'); await sleep(150); }
    const key = `${L[0]}-${L[3]}-${L[7].replaceAll('/', '')}${L[8] ? '-zug' : ''}${L[9] ? '-sicht' : ''}`;
    if (f.bild) {
      if ((L[6] || L[8] || L[9]) && !gesehen.has(key)) { gesehen.add(key); await sleep(L[9] ? 200 : 1300); await shot(page, `${f.name}-${String(gesehen.size).padStart(2, '0')}-${key}`); }
      if (L[4] && !gesehen.has(L[5])) { gesehen.add(L[5]); await sleep(300); await shot(page, `${f.name}-kampf-${L[5]}`); }
    }
    const neu = JSON.stringify([L[0], L[3], L[5], L[7]]); if (neu !== letzte) { if (ARG.laut) log(f.name, neu); letzte = neu; seit = Date.now(); }
    if (L[6] && (L[1] || L[2])) break;
    if (Date.now() - seit > (L[5] ? 400000 : 90000)) { abw.push('steckt fest: ' + await ev(page, LAGE)); await shot(page, f.name + '-fest'); break; }
    if (Date.now() - t0 > 1500000) { abw.push('Zeit um'); break; }
    await sleep(r === 'warten' ? 50 : 20);
  }
  const L = JSON.parse(await ev(page, LAGE)); log(f.name, JSON.stringify(L), Math.round((Date.now() - t0) / 1000) + ' s');
  if (f.skip) { if (L.k6) abw.push('trotz Überspringen begonnen'); if (await ev(page, 'S.map') !== 'feld') abw.push('nach Überspringen nicht auf dem Grenzweg'); }
  else {
    if (L.tobi !== f.tobi) abw.push(`Tobi ${L.tobi} statt ${f.tobi}`);
    if (!await ev(page, "S.gear&&JSON.stringify(S).includes('k6band')")) abw.push('Band fehlt');
    if (await ev(page, 'chapName(S)') !== 'Kapitel 6 · Die Namen von Weidenau') abw.push('Kapitelname');
    for (const [m, x, y] of [['lindenanger', 11, 2], ['dorf', 13, 9]]) {
      await ev(page, `S.map='${m}';placePlayer(${x},${y});0`); await sleep(700); if (f.bild) await shot(page, `${f.name}-danach-${m}`);
      const wen = "ents().filter(e=>e.talk&&!e.fire&&(/^k6/.test(e.id)||['grete','bertram','hilde','lotte','ordenswa'].includes(e.id)))", n = await ev(page, wen + '.length');
      for (let i = 0; i < n; i++) { await ev(page, `{const e=${wen}[${i}];if(e)run(e.talk);0}`); await sleep(60); if (await bis(page, ruhig, 60000) !== 'ok') abw.push(m + ' danach endet nicht: ' + i); }
    }
    // Folgen vor und in der Kathedrale
    if (await ev(page, 'k6NachtOk()') && !f.alt) abw.push('Nacht vor Aurenhall zu früh');
    await ev(page, `Object.assign(S.flags,{livGrab:1,turmTop:1,huegelkoenig:1});${f.alt ? '' : 'S.flags.vorNacht=0;'}S.map='stadt';placePlayer(13,7);0`);
    await ev(page, "run(async()=>{if(!await MAPS.stadt.exits.find(e=>e.to==='dom').deny())await go('dom',10,18)});0"); await sleep(300);
    // In der Nacht davor kommen die späten Rückblenden (js/rueckblenden.js). Danach steht Kael wieder vor der Tür und geht noch einmal hinein
    if (await bis(page, ruhig + "&&!S.rb&&!S.flags.rbSoll&&(S.map==='dom'||rbHat(7))", 200000) !== 'ok') abw.push('Rückblenden enden nicht: ' + await ev(page, LAGE));
    if (await ev(page, "S.map!=='dom'")) await ev(page, "run(async()=>{if(!await MAPS.stadt.exits.find(e=>e.to==='dom').deny())await go('dom',10,18)});0");
    if (await bis(page, ruhig + "&&S.map==='dom'", 300000) !== 'ok') abw.push('kein Weg in die Kathedrale: ' + await ev(page, LAGE));
    if (!await ev(page, 'S.flags.vorNacht')) abw.push('Nacht vor Aurenhall fehlt');
    if (await ev(page, 'chapName(S)') !== 'Kapitel 10 · Aurenhall') abw.push('Kapitel 10 fehlt: ' + await ev(page, 'chapName(S)'));
    const da = JSON.parse(await ev(page, "JSON.stringify(ents().filter(e=>/^k6/.test(e.id)).map(e=>e.id))")), soll = { 1: 'k6speer', 2: 'k6domfrei', 3: 'k6domtobi' }[f.tobi];
    if (!da.includes(soll)) abw.push('Kathedrale: ' + soll + ' fehlt, da: ' + da);
    if (f.bild) { await ev(page, 'placePlayer(10,11);0'); await sleep(500); await shot(page, f.name + '-dom'); }
    await ev(page, `run(ents().find(e=>e.id==='${soll}').talk);0`); await sleep(200);
    if (await bis(page, ruhig, 400000) !== 'ok') abw.push('Kathedrale endet nicht');
    if (f.tobi === 3 && await ev(page, 'S.flags.k6Tobi') !== 4) abw.push('Tobi im Dom nicht befreit');
    for (const art of ['licht', 'wahrheit', 'urteil', 'wandel', 'hain', 'nacht']) if (!await ev(page, `absTafeln('${art}').some(t=>t.n==='Weidenau')`)) abw.push('Abspann fehlt: ' + art);
  }
  if (await ev(page, '!!k6Ziel()')) abw.push('Ziel bleibt stehen');
  // Jeder neue Text braucht eine englische Fassung
  const roh = JSON.parse(await ev(page, `JSON.stringify([...Object.keys(SZ).filter(k=>/^k6/.test(k)).flatMap(k=>SZ[k].map(r=>r[1])),...TB.filter(e=>/^k6/.test(e.k)).flatMap(e=>[e.n,...e.t,e.r]),...K6_HAUPT,...Object.values(K6_GRABREDE),...['ungenannt','rittertobi'].flatMap(k=>[EN[k].n,...LORE[k],...EN[k].lines,...PHASE[k],...BOSSRUF[k],BOA_ZEILE[k][0],...FAEH[k].flatMap(x=>[x.n[0],x.v&&x.v[0]&&''])])].filter(t=>t&&t!=='K'&&I18N_D[t]==null))`));
  if (roh.length) abw.push('ohne Englisch: ' + roh.slice(0, 8).join(' | '));
  const alle = await texte(page, f);
  if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
  if (alle.some(t => /undefined|NaN/.test(t))) abw.push('undefined im Text: ' + alle.find(t => /undefined|NaN/.test(t)));
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.filter(t => /\bKael\b/.test(t)).slice(0, 4).join(' / '));
  if (f.allein && alle.some(t => /Das sind echte|Bei uns im Moor singt/.test(t))) abw.push('Lyra spricht, obwohl sie nicht dabei ist');
  if (L.overs) abw.push('Hinweis: ' + L.overs + ' Niederlagen (Auto-Kampf)');
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
// Alle Felder, zu denen man kommen muss, sind erreichbar; nichts steht doppelt oder im Baum
async function karte() {
  const f = { name: 'karte', lang: 'de' }, { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(f)); await ev(page, 'S.flags.route=1;0');
  for (const [n, extra, wen] of [[2, '', ['k6tomek', 'k6zaun', 'k6jorin', 'grete', 'hilde', 'lotte']], [3, '', ['k6g1', 'k6g2', 'k6g3', 'k6g4']], [4, '', ['k6boss', 'k6feuer', 'k6tomek']], [5, '', ['k6r1', 'k6r2', 'k6r3', 'ordenswa']], [6, '', ['k6tobi', 'k6feuer']], [7, 'S.flags.k6End=1;', Array.from({ length: 17 }, (_, i) => 'k6s' + i)]]) {
    const r = JSON.parse(await ev(page, `(()=>{S.flags.k6=${n};${extra}S.map=${n === 2 || n === 5 ? "'dorf'" : "'lindenanger'"};placePlayer(${n === 2 || n === 5 ? '13,8' : '11,1'});const R=MAPS[S.map].rows,seen=new Set([S.x+','+S.y]),q=[[S.x,S.y]];
      while(q.length){const[x,y]=q.shift();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(x+a)+','+(y+b);if(seen.has(k)||solidAt(x+a,y+b))continue;seen.add(k);q.push([x+a,y+b])}}
      const E=ents(),aus=[];for(const id of ${JSON.stringify(wen)}){const e=E.find(e=>e.id===id);if(!e){aus.push(id+' fehlt');continue}if(![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>seen.has((e.x+a)+','+(e.y+b))))aus.push(id+' nicht erreichbar')}
      for(const e of E)if(/^k6/.test(e.id)){if(SOLID.has(R[e.y][e.x])&&!e.spot)aus.push(e.id+' steht in '+R[e.y][e.x]);if(E.some(o=>o!==e&&o.x===e.x&&o.y===e.y))aus.push(e.id+' doppelt belegt')}
      if(S.map==='dorf'&&!seen.has('13,17'))aus.push('Weg zum Anger zu');return JSON.stringify(aus)})()`));
    if (r.length) abw.push(`Schritt ${n}: ` + r.join(', '));
  }
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
// Bilder der Angriffe beider Bosse
async function bilder() {
  const f = { name: 'bilder', lang: 'de' }, { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(f)); await ev(page, "S.flags.route=1;S.flags.k6=4;for(const k of K6_ORT)S.flags['k6n_'+k]=1;S.map='lindenanger';placePlayer(11,4);S.items={trank:9};for(const m of S.party){m.lv=60;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0");
  for (const id of ['ungenannt', 'rittertobi']) {
    await ev(page, `run(()=>battle(['${id}'],{boss:1}));0`);
    for (let n = 0; n < 6; n++) { await sleep(700); await shot(page, `auftritt-${id}-${n}`); }
    if (!await warteAuf(page, '!!B&&!!UI.querySelector(".menu.cmd")', 20000)) { abw.push(id + ': Kampf beginnt nicht'); break; }
    await shot(page, 'kampf-' + id);
    for (const [i, a] of JSON.parse(await ev(page, `JSON.stringify(Object.keys(BA_BILD.${id}))`)).entries()) {
      await ev(page, `{const e=B.en[0];window.__z=0;bossZeig(e,FAEH.${id}.find(x=>x.n[0]===${JSON.stringify(a)}),B.pa[0],BA_BILD.${id}[${JSON.stringify(a)}]).then(()=>__z=1);0}`);
      for (let n = 1; n <= 5; n++) { await sleep(n < 3 ? 550 : 300); await shot(page, `bild-${id}-${i}-${n}`); }
      if (!await warteAuf(page, '__z===1', 15000)) abw.push(a + ' endet nicht');
    }
    if (id === 'ungenannt') { // jeder Name schwächt, am Ende bleibt kaum etwas übrig
      const z = JSON.parse(await ev(page, "(async()=>{const e=B.en[0],u=B.pa[0],a=[e.hp];for(let i=0;i<5;i++){await doCmd(u,{type:'sk',k:'k6namen',t:e});a.push(e.hp)}return JSON.stringify([a,e.mhp,skillsOf(u).includes('k6namen')])})()"));
      if (z[0][5] > z[1] * .12 || z[0][5] < 1) abw.push('Namen wirken falsch: ' + z[0]); if (z[2]) abw.push('Technik bleibt, obwohl alle Namen gerufen sind');
    }
    if (await bis(page, ruhig, 200000) !== 'ok') abw.push(id + ' endet nicht');
  }
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const q = [
  { name: 'alle-bitten-de', lang: 'de', tobi: 2, rieke: 1, bild: 1 },
  { name: 'wenig-bitten-en-kaela', lang: 'en', fem: 1, wenig: 1, tobi: 3 },
  { name: 'abreissen-en', lang: 'en', tobi: 1, rieke: 2 },
  { name: 'allein-de-kaela', lang: 'de', fem: 1, allein: 1, tobi: 2, lv: 45 },
  { name: 'altstand-de', lang: 'de', alt: 1, tobi: 2 },
  { name: 'ngplus-skip', lang: 'de', ng: 1, skip: 1 },
].map(f => [f.name, () => spiel(f)]).concat([['karte', karte], ['bilder', bilder]]).filter(([n]) => !nur || nur.includes(n));
await Promise.all(Array.from({ length: Number(ARG.parallel || 3) }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Test „Die Namen von Weidenau“\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md + ergebnisse.map(e => `\n### Texte ${e.name}\n${e.texte.map(t => '- ' + t).join('\n')}\n`).join(''));
console.log(md.slice(0, 6000));
await browser.close(); server.close();
process.exitCode = fehler.length || deutschReste.size || ergebnisse.some(e => e.abw.some(a => !a.startsWith('Hinweis'))) ? 1 : 0;
