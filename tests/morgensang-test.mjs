// Test für Kapitel 7 „Drei Nächte“ (js/morgensang.js, js/morgensangbild.js)
// Aufruf (im Ordner tests):  node morgensang-test.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'morgensang'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia', 'Tomek', 'Mila', 'Hanne', 'Tobi', 'Linhart', 'Jorin', 'Rieke', 'Gottlieb', 'Lotte', 'Bertram', 'Grete', 'Hilde', 'Harm', 'Wenzel', 'Korbin', 'Mara', 'Morgensang'];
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
// Stand am Morgen nach Kapitel 6: Kael steht im Norden von Weidenau und kann zu den Hügelgräbern
const KAP = f => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,feld:1,dorf:1,wacht:1,jost:1,f1:1,f2:1,f3:1,hirte:1,rHirte:1,wauftrag:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,tarek1:1,tarek2:1,hexe:1,ch3:1,klamm:1,stein:1,endB:1,archiv:1,koloss:1,bes_dorf:1,bes_feld:1,bund:'',auEnde:1,au:7,auW:'o',route:1,livHinweis:1,vaterWahr:1});
  ${f.ohne6 ? 'f.k6Skip=1;' : 'f.k6=7;f.k6End=1;f.k6Tobi=2;for(const k of K6_ORT)f["k6n_"+k]=1;'}${f.koenig || f.alt ? 'f.huegelkoenig=1;' : ''}${f.alt ? 'f.livGrab=1;' : ''}${f.imma ? 'f.ipWahr=1;' : ''}S.chap=4;S.ng=${f.ng ? 1 : 0};S.seal=false;S.lager={da:{},tro:{},g:{}};
  for(const id of ${f.allein ? '[]' : "['lyra','cassian','tarek','wolf']"})if(!has(id)&&S.party.length<5)S.party.push(mkMember(id,1));
  if(${!!f.allein}){S.party=S.party.filter(m=>m.id==='kael');f.bund='daemmerung'}
  for(const m of S.party){m.lv=${f.lv || 32};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.items.aether=10;S.gold=500;S.map='dorf';placePlayer(11,2);S.clk=20;save();return chapName(S)})()`;
const wahl = a => `__R.vorgabe=${JSON.stringify(a)}.map(([r,i])=>[new RegExp(r),i]);0`;
const LAGE = "JSON.stringify({m:S.map,x:S.x,y:S.y,k7:S.flags.k7,v:S.flags.k7v,ziel:goalTgt()&&goalTgt().t,gp:goalPoint(),kinder:S.flags.k7Kinder,overs:__R.overs})";
async function spiel(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0'); await ev(page, KAP(f));
  await ev(page, wahl([['Neues Spiel|New Game', f.skip ? 1 : 0], ['Unter dem Reif|beneath the frost', 0], ['Was tut Livia|What does Livia', f.schweigt ? 1 : 0], ['Kinder ohne Namen|nameless children', f.kinder === 2 ? 1 : 0], ['Hügelkönig herausfordern|Barrow King|challenge', 0]]));
  if (f.alt) { await ev(page, "S.map='grab';placePlayer(12,12);0"); await sleep(400); if (await ev(page, 'k7N()')) abw.push('Altstand wird gezwungen'); await ev(page, "run(ents().find(e=>e.id==='livgrab').talk);0"); }
  else await ev(page, "run(()=>go('grab',12,16));0");
  await sleep(400);
  const t0 = Date.now(), gesehen = new Set(); let letzte = '', seit = Date.now(), geladen = !f.laden;
  while (true) {
    const r = await ev(page, '__bot()').catch(e => 'fehler ' + e.message);
    const L = JSON.parse(await ev(page, `JSON.stringify([S.flags.k7||0,!!S.flags.k7End,!!S.flags.k7Skip,S.map,!!B&&!!UI.querySelector('.menu.cmd'),B?B.en.map(e=>e.id).join('+'):'',${ruhig},(S.flags.k7v||0)+'n'+(S.k7t||0)+(S.ttF?Object.keys(S.ttF).join(''):''),!!K7ZUG])`));
    const key = `${L[0]}-${L[3]}-${L[7]}${L[8] ? '-zug' : ''}`;
    if (f.bild) {
      if ((L[6] || L[8]) && !gesehen.has(key)) { gesehen.add(key); await sleep(1300); await shot(page, `${f.name}-${String(gesehen.size).padStart(2, '0')}-${key}`); }
      if (L[4] && !gesehen.has(L[5])) { gesehen.add(L[5]); await sleep(300); await shot(page, `${f.name}-kampf-${L[5]}`); }
    }
    // Mitten in der zweiten Nacht speichern und laden: Kael steht wieder im Haus, die Nacht beginnt von vorn
    if (!geladen && L[6] && L[7].startsWith('1n2')) {
      geladen = true;
      const z = JSON.parse(await ev(page, "(()=>{const s=ttRueck(JSON.parse(JSON.stringify(S)));return JSON.stringify([s.tt,s.k7t,s.map,s.party[0].id,s.flags.k7v,s.flags.ttPflicht||0])})()"));
      if (z.join() !== '0,0,morgensang,kael,1,0') abw.push('Laden mitten in der Nacht: ' + z);
      await ev(page, 'S=ttRueck(S);placePlayer(S.x,S.y);BGM=null;0');
    }
    const neu = JSON.stringify([L[0], L[3], L[5], L[7]]); if (neu !== letzte) { if (ARG.laut) log(f.name, neu); letzte = neu; seit = Date.now(); }
    if (L[6] && (L[1] || L[2])) break;
    if (Date.now() - seit > (L[5] ? 400000 : 90000)) { abw.push('steckt fest: ' + await ev(page, LAGE)); await shot(page, f.name + '-fest'); break; }
    if (Date.now() - t0 > 1500000) { abw.push('Zeit um'); break; }
    await sleep(r === 'warten' ? 50 : 20);
  }
  const L = JSON.parse(await ev(page, LAGE)); log(f.name, JSON.stringify(L), Math.round((Date.now() - t0) / 1000) + ' s');
  if (f.skip) { if (L.k7) abw.push('trotz Überspringen begonnen'); }
  else {
    if (L.kinder !== f.kinder) abw.push(`Kinder ${L.kinder} statt ${f.kinder}`);
    if (await ev(page, "S.tt||S.k7t||S.party[0].id!=='kael'")) abw.push('Livia ist noch da');
    if (!await ev(page, "JSON.stringify(S).includes('k7tuch')")) abw.push('Wiegentuch fehlt');
    if (await ev(page, 'chapName(S)') !== 'Kapitel 7 · Drei Nächte') abw.push('Kapitelname');
    for (const [m, x, y] of [['grab', 13, 12], ['morgenhang', 9, 7], ['morgensang', 9, 7]]) {
      await ev(page, `S.map='${m}';placePlayer(${x},${y});0`); await sleep(700); if (f.bild) await shot(page, `${f.name}-danach-${m}`);
      const wen = "ents().filter(e=>e.talk&&!e.fire&&(/^k7/.test(e.id)||e.id==='livgrab'))", n = await ev(page, wen + '.length');
      for (let i = 0; i < n; i++) { await ev(page, `{const e=${wen}[${i}];if(e)run(e.talk);0}`); await sleep(60); if (await bis(page, ruhig, 60000) !== 'ok') abw.push(m + ' danach endet nicht: ' + i); }
    }
    if (await ev(page, 'k6NachtOk()')) abw.push('Nacht vor Aurenhall zu früh');
    if (!/Sternenturm/.test(await ev(page, 'goalTgt().t'))) abw.push('Ziel danach: ' + await ev(page, 'goalTgt().t'));
    // Kapitel 10: Magnus und die Mondlose wissen, was geschehen ist
    await ev(page, "S.flags.turmTop=1;S.flags.vorNacht=1;S.flags.aurelBoss=1;S.flags.magnus=1;S.map='dom';placePlayer(10,11);for(const m of S.party){m.lv=99;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}run(async()=>{await magnusLivia();await mondlose()});0");
    await ev(page, wahl([['Sie sieht Kael|She looks at|looks at Kael', f.schlag ? 1 : 0]])); await sleep(300);
    const m0 = Date.now(); let foto = 0;
    while (Date.now() - m0 < 600000) { await ev(page, '__bot()').catch(() => 0); if (f.bild && !foto && await ev(page, "!!B&&!!UI.querySelector('.menu.cmd')")) { foto = 1; await shot(page, f.name + '-mondlose'); } if (await ev(page, ruhig + '&&!!S.flags.livia')) break; await sleep(25); }
    if (await ev(page, 'S.flags.livia') !== (f.schlag ? 2 : 1)) abw.push('Finale endet nicht richtig: ' + await ev(page, 'S.flags.livia'));
    for (const art of ['licht', 'wahrheit', 'urteil', 'wandel', 'hain', 'nacht']) if (await ev(page, `absTafeln('${art}').some(t=>t.n==='Haus Morgensang')`) !== (art !== 'licht')) abw.push('Abspann: ' + art);
  }
  if (await ev(page, '!!k7Ziel()')) abw.push('Ziel bleibt stehen');
  const roh = JSON.parse(await ev(page, `JSON.stringify([...Object.keys(SZ).filter(k=>/^k7/.test(k)).flatMap(k=>SZ[k].flatMap(r=>[r[0],r[1]])),...TB.filter(e=>/^k7/.test(e.k)).flatMap(e=>[e.n,...e.t,e.r]),...K7_HAUPT,...K7_ANTWORT,...K7_NACHT,EQ.k7tuch.n,SK.k7lied.n,SK.k7lied.d,...['morgenhang','morgensang','tt_morgensang'].map(k=>MAPS[k].name),...['wiegenkind'].flatMap(k=>[EN[k].n,...LORE[k],...EN[k].lines,...PHASE[k],...BOSSRUF[k],BOA_ZEILE[k][0],...FAEH[k].flatMap(x=>[x.n[0],x.v&&x.v[0]&&''])])].filter(t=>t&&t!=='K'&&!['Lyra','Brann','Tarek','Cassian'].includes(t)&&I18N_D[t]==null))`));
  if (roh.length) abw.push('ohne Englisch: ' + [...new Set(roh)].slice(0, 8).join(' | '));
  const alle = await texte(page, f);
  if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
  if (alle.some(t => /undefined|NaN/.test(t))) abw.push('undefined im Text: ' + alle.find(t => /undefined|NaN/.test(t)));
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.filter(t => /\bKael\b/.test(t)).slice(0, 4).join(' / '));
  if (f.imma !== undefined && !alle.some(t => /^Imma\.$/.test(t)) && f.imma) abw.push('Imma fehlt');
  if (!f.imma && !f.skip && alle.some(t => /^Imma\.$/.test(t))) abw.push('Kael sagt Imma, ohne es zu wissen');
  if (L.overs) abw.push('Hinweis: ' + L.overs + ' Niederlagen (Auto-Kampf)');
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
// Alles, was man ansprechen muss, ist erreichbar
async function karte() {
  const f = { name: 'karte', lang: 'de' }, { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(f));
  for (const [name, extra, m, x, y, wen] of [
    ['Hügelkönig', 'f.k7=1;', 'grab', 12, 16, ['huegelkoenig', 'livgrab']], ['Grab', 'f.k7=2;f.huegelkoenig=1;', 'grab', 12, 16, ['livgrab']], ['Nordweg', 'f.k7=3;f.livGrab=1;', 'grab', 12, 16, ['livgrab', '@17,0']],
    ['Hang', 'f.k7=3;', 'morgenhang', 9, 12, ['@9,5']], ['Haus', 'f.k7=3;f.k7v=0;', 'morgensang', 9, 11, ['k7s1', 'k7s2', 'k7s3', 'k7wiege', 'k7bett', 'k7truhe', 'k7herd', '@9,12']], ['Brief', 'f.k7=4;f.k7v=3;', 'morgensang', 15, 4, ['k7brief', '@9,12']],
    ['Boss', 'f.k7=5;', 'morgenhang', 9, 6, ['k7boss']], ['Rückweg', 'f.k7=6;', 'morgenhang', 9, 7, ['@9,13']],
    ['Nacht 1', 'S.tt=1;S.k7t=1;S.ttF={};', 'tt_morgensang', 3, 6, ['k7wiege', 'k7f1', 'k7mag']], ['Nacht 2', 'S.tt=1;S.k7t=2;S.ttF={};', 'tt_morgensang', 10, 6, ['k7f1', 'k7f2', 'k7f3', 'k7mag']], ['Nacht 3', 'S.tt=1;S.k7t=3;S.ttF={};', 'tt_morgensang', 15, 5, ['k7f3', 'k7wiege']]]) {
    const r = JSON.parse(await ev(page, `(()=>{const f=S.flags;S.tt=0;S.k7t=0;S.ttF=null;${extra}S.map='${m}';placePlayer(${x},${y});const seen=new Set([S.x+','+S.y]),q=[[S.x,S.y]];
      while(q.length){const[x,y]=q.shift();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(x+a)+','+(y+b);if(seen.has(k)||solidAt(x+a,y+b))continue;seen.add(k);q.push([x+a,y+b])}}
      const E=ents(),aus=[];for(const id of ${JSON.stringify(wen)}){if(id[0]==='@'){if(!seen.has(id.slice(1)))aus.push('Weg '+id+' zu');continue}const e=E.find(e=>e.id===id);if(!e){aus.push(id+' fehlt');continue}if(![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>seen.has((e.x+a)+','+(e.y+b))))aus.push(id+' nicht erreichbar')}
      for(const e of E)if(/^k7/.test(e.id)&&E.some(o=>o!==e&&o.x===e.x&&o.y===e.y))aus.push(e.id+' doppelt belegt');S.tt=0;S.k7t=0;S.ttF=null;return JSON.stringify(aus)})()`));
    if (r.length) abw.push(`${name}: ` + r.join(', '));
  }
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
// Bilder der Angriffe, und: Klingen besiegen das Wiegenkind nicht, das Lied schon
async function bilder() {
  const f = { name: 'bilder', lang: 'de' }, { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(f)); await ev(page, "S.flags.k7=5;S.flags.k7v=3;S.map='morgenhang';placePlayer(9,7);S.items={trank:9};for(const m of S.party){m.lv=60;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0");
  await ev(page, "run(()=>battle(['wiegenkind'],{boss:1}));0");
  for (let n = 0; n < 6; n++) { await sleep(700); await shot(page, `auftritt-${n}`); }
  if (!await warteAuf(page, '!!B&&!!UI.querySelector(".menu.cmd")', 20000)) abw.push('Kampf beginnt nicht');
  await shot(page, 'kampf');
  for (const [i, a] of JSON.parse(await ev(page, 'JSON.stringify(Object.keys(BA_BILD.wiegenkind))')).entries()) {
    await ev(page, `{const e=B.en[0];window.__z=0;bossZeig(e,FAEH.wiegenkind.find(x=>x.n[0]===${JSON.stringify(a)}),B.pa[0],BA_BILD.wiegenkind[${JSON.stringify(a)}]).then(()=>__z=1);0}`);
    for (let n = 1; n <= 5; n++) { await sleep(n < 3 ? 550 : 300); await shot(page, `bild-${i}-${n}`); }
    if (!await warteAuf(page, '__z===1', 15000)) abw.push(a + ' endet nicht');
  }
  const k = JSON.parse(await ev(page, "(()=>{const e=B.en[0];for(let i=0;i<30;i++)hurt(e,900,1,{});return JSON.stringify([e.hp,e.mhp,e.dying===undefined])})()"));
  if (k[0] !== Math.ceil(k[1] * .4) || !k[2]) abw.push('Klinge: ' + k);
  await sleep(300); await shot(page, 'kampf-klinge');
  const z = JSON.parse(await ev(page, "(async()=>{const e=B.en[0],u=B.pa[0],a=[e.hp],t=skillsOf(u).includes('k7lied'),t2=skillsOf(B.pa[1]).includes('k7lied');for(let i=0;i<3;i++){await doCmd(u,{type:'sk',k:'k7lied',t:e});a.push(e.hp)}return JSON.stringify([a,t,t2])})()"));
  if (z[0][3] !== 0 || !z[1] || z[2]) abw.push('Lied: ' + JSON.stringify(z));
  await shot(page, 'schlaeft');
  if (await bis(page, ruhig, 200000) !== 'ok') abw.push('Kampf endet nicht');
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const q = [
  { name: 'heimsingen-de', lang: 'de', kinder: 1, bild: 1, imma: 1 },
  { name: 'schicken-en-kaela', lang: 'en', fem: 1, kinder: 2, schweigt: 1, schlag: 1, koenig: 1, imma: 0, laden: 1 },
  { name: 'heimsingen-en-schlag', lang: 'en', kinder: 1, schlag: 1, ohne6: 1 },
  { name: 'allein-de-kaela', lang: 'de', fem: 1, allein: 1, kinder: 2, lv: 45, koenig: 1 },
  { name: 'altstand-de', lang: 'de', alt: 1, kinder: 2 },
  { name: 'ngplus-skip', lang: 'de', ng: 1, skip: 1 },
].map(f => [f.name, () => spiel(f)]).concat([['karte', karte], ['bilder', bilder]]).filter(([n]) => !nur || nur.includes(n));
await Promise.all(Array.from({ length: Number(ARG.parallel || 3) }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Test „Drei Nächte“\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md + ergebnisse.map(e => `\n### Texte ${e.name}\n${e.texte.map(t => '- ' + t).join('\n')}\n`).join(''));
console.log(md.slice(0, 6000));
await browser.close(); server.close();
process.exitCode = fehler.length || deutschReste.size || ergebnisse.some(e => e.abw.some(a => !a.startsWith('Hinweis'))) ? 1 : 0;
