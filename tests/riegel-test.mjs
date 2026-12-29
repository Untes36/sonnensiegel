// Test für „Der Riegel“ (js/riegel.js): Sonnenburg, Mutter Oda, die Nacht am Tor, Aurelian in Kapitel 10, Abspann
// Aufruf (im Ordner tests):  node riegel-test.mjs   (--bild macht Bilder, --nur=nacht-de, --sichtbar)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'riegel'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia', 'Tomek', 'Mila', 'Hanne', 'Tobi', 'Linhart', 'Jorin', 'Rieke', 'Gottlieb', 'Lotte', 'Bertram', 'Grete', 'Hilde', 'Harm', 'Wenzel', 'Korbin', 'Mara', 'Morgensang', 'Ansgar', 'Theda', 'Oda', 'Isaura', 'Morgenstein'];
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
  await ev(page, wahl([['zweiten Stuhl|second chair', 0], ['Tor der Kathedrale|gate of the cathedral', f.warten ? 1 : 0], ['Aurelian sieht zum Tor|looks toward the gate', f.nein ? 0 : 1], ['streckt die Hand aus|holds out|extends', f.gehorcht ? 1 : 0]]));
  return { ctx, page, abw };
}
async function ende(f, { ctx, page, abw }) { const t = await texte(page, f); ergebnisse.push({ name: f.name, abw, texte: t }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close(); return t; }
const flag = (page, k) => ev(page, `S.flags.${k}`);
const pruefe = (T, abw, soll) => { for (const [r, da] of soll) if (r.test(T) !== !!da) abw.push(`${r} ${da ? 'fehlt' : 'zu viel'}`); };
// Mutter Oda: Nebenziel, Schlüssel, die Nacht am Tor, zurück ins Kloster
async function nacht(f) {
  const s = await start(f), { page, abw } = s;
  if (f.isaura) await ev(page, 'S.flags.nmWahr=1;0');
  if (f.neuOda) await ev(page, 'delete S.flags.oda;0'); else await ev(page, 'S.flags.oda=1;0');
  await ev(page, "S.map='kloster';placePlayer(11,5);S.dir=0;0"); await sleep(300);
  const ziel = () => ev(page, "goalTeile().side.some(x=>x.k==='rgoda')");
  if (!await ziel()) abw.push('Nebenziel fehlt');
  await ev(page, "for(const x of goalTeile().side)if(x.k==='rgoda')__R.texts.add(gT(x.t));0");
  await ev(page, 'run(talkOda);0');
  if (!await warteAuf(page, 'S.rb===8||(__bot(),false)', 60000)) abw.push('Rückblende beginnt nicht');
  const l = JSON.parse(await ev(page, "(()=>{save();return JSON.stringify(Object.keys(localStorage).map(k=>localStorage.getItem(k)).filter(t=>t&&t.includes('torschluessel')||t&&t.includes('\"rgKey\"')).map(t=>{const s=JSON.parse(t),q=s.S||s.s||s;return[q.map,q.rb||0]}))})()"));
  if (!l.length || l.some(x => x[0] !== 'kloster' || x[1])) abw.push('Spielstand mitten in der Nacht: ' + JSON.stringify(l));
  const t0 = Date.now(), gesehen = new Set();
  while (Date.now() - t0 < 200000 && await ev(page, 'S.rb===8')) {
    const [z, frei] = JSON.parse(await ev(page, `JSON.stringify([S.rbF?[S.rbF.st,S.rbF.r||0,S.rbF.hoch||0,S.rbF.auf||0,S.rbF.aus||0,['s1','s2','s3'].filter(k=>S.rbF[k]).length].join('-'):'',${ruhig}])`));
    if (frei && !await ev(page, "(()=>{const t=goalTgt();return !!t&&t.map===S.map&&ents().some(e=>e.id===t.id)})()")) abw.push('kein Ziel bei ' + z);
    if (ARG.bild && !gesehen.has(z) && await ev(page, 'fade<.02')) { gesehen.add(z); await sleep(700); await shot(page, `${f.name}-${String(gesehen.size).padStart(2, '0')}-${z}`); }
    await ev(page, '__bot()'); await sleep(25);
  }
  if (!await warteAuf(page, `!S.rb&&${ruhig}||(__bot(),false)`, 30000)) abw.push('Nacht endet nicht: ' + await ev(page, 'JSON.stringify([S.rb,S.x,S.y,S.rbF])'));
  const r = JSON.parse(await ev(page, "JSON.stringify([S.map,S.x,S.y,rbHat(8),S.memo.includes('torschluessel'),!!S.tb.rb8,BGM||0,document.body.className.split(' ').filter(c=>/^rb/.test(c)).join(),(S.vis||[]).includes('rg_dom'),rbNext()])"));
  if (r.join() !== 'kloster,11,5,true,true,true,0,,false,5') abw.push('Stand danach: ' + JSON.stringify(r));
  if (await ziel()) abw.push('Nebenziel bleibt stehen');
  // Danach ist Oda wieder die alte
  await ev(page, "for(const e of TB)if(e.k==='rb8'||e.k==='rgklopf')__R.texts.add(gT(e.n)),__R.texts.add(gT(e.t[0]));__R.texts.add(gT(MEMO.torschluessel.n));__R.texts.add(gT(MEMO.torschluessel.b));for(const k in RG_RAND)__R.texts.add(gT(RG_RAND[k][0]));for(const k in RG_TAFEL)__R.texts.add(gT(RG_TAFEL[k][0]));for(const k of Object.keys(SZ))if(/^rg/.test(k))for(const z of SZ[k])__R.texts.add(gT(z[1])),z[0]&&__R.texts.add(gT(z[0]));0");
  await ende(f, s);
}
// Sonnenburg: nur einmal, nur vor dem ersten Bericht, nur mit Siegel
async function klopf(f) {
  const s = await start(f), { page, abw } = s;
  await ev(page, "S.seal=true;S.chap=2;S.clk=8;for(const k of['bericht','ch3','route','gift1','hexe','rgKlopf','bericht1','bericht3','gift2'])delete S.flags[k];S.map='burg';placePlayer(13,6);S.dir=0;__R.texts.clear();window.__n=0;{const alt=sz;sz=async k=>{if(k==='rgKlopf')__n++;return alt(k)}};run(talkAurel);0");
  if (!await warteAuf(page, `S.flags.bericht&&${ruhig}||(__bot(),false)`, 60000)) abw.push('Gespräch endet nicht');
  await ev(page, 'run(talkAurel);0'); await sleep(200); await warteAuf(page, `${ruhig}||(__bot(),false)`, 30000);
  if (await ev(page, '__n') !== 1) abw.push('Klopfen kam ' + await ev(page, '__n') + ' mal');
  await ev(page, 'delete S.flags.rgKlopf;run(talkAurel);0'); await sleep(200); await warteAuf(page, `${ruhig}||(__bot(),false)`, 30000);
  if (await ev(page, '__n') !== 1) abw.push('Klopfen kommt noch nach dem Bericht');
  await ende(f, s);
}
// Kapitel 10: Gespräch, Isaura, Frage nach dem Kampf, Abspann
async function aurel(f) {
  const s = await start(f), { page, abw } = s, mit = (f.hat || []).includes(8);
  await ev(page, `S.flags.vorNacht=1;S.flags.aurelian_schutz=${!!f.schutz};if(${!!f.isaura})S.flags.nmWahr=1;window.__k=0;battle=async()=>'win';endingVergessen=async()=>{__k=2;throw{go:1}};S.map='dom';placePlayer(10,3);run(async()=>{try{await bossAurelian();__k=1}catch(e){if(!e.go)throw e}});0`);
  if (ARG.bild && mit && await warteAuf(page, "/als könnte er|as if it might/.test(document.body.innerText)||(__bot(),false)", 40000)) { await sleep(500); await shot(page, f.name + '-altar'); }
  if (!await warteAuf(page, '__k>0||(__bot(),false)', 60000)) abw.push('Gespräch endet nicht');
  if (await ev(page, '__k') !== (f.gehorcht ? 2 : 1)) abw.push('falscher Weg');
  if (await flag(page, 'rgOffen') !== (mit && !f.gehorcht ? (f.nein ? 1 : 2) : undefined)) abw.push('rgOffen ' + await flag(page, 'rgOffen'));
  const taf = JSON.parse(await ev(page, "JSON.stringify([gT(aurelTafel('urteil').t),gT(aurelTafel('wandel').t),gT(vgT('Aurelian').t)])"));
  const neu = JSON.parse(await ev(page, `JSON.stringify([${f.schutz && !f.gehorcht ? "'tot','tot'" : "'lebt','wandel'"},'vergessen'].map(k=>gT(RG_TAFEL[k][0])))`));
  taf.forEach((t, i) => { if ((t === neu[i]) !== mit) abw.push(`Tafel ${i}: ${t}`); });
  const T = (await ende(f, s)).join('\n');
  pruefe(T, abw, [[/Neun Säcke\.|Nine sacks\./, mit], [/Klopft da jemand|Is someone knocking/, mit && !f.gehorcht], [/nie schwer, oder|never heavy, was it/, mit && !f.gehorcht && !f.nein],
    [/hörst sie doch klopfen|you hear them knocking/, mit && f.isaura], [/Wessen waren es|Whose were they/, !mit && f.isaura], [/Zu spät für mich|es ist zu spät für mich|too late for me/i, f.isaura]]);
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const q = [
  [nacht, { name: 'nacht-de', lang: 'de' }], [nacht, { name: 'nacht-en-kaela', lang: 'en', fem: 1, warten: 1, isaura: 1 }], [nacht, { name: 'nacht-erst-kennenlernen', lang: 'de', neuOda: 1 }],
  [klopf, { name: 'klopf-de', lang: 'de' }], [klopf, { name: 'klopf-en', lang: 'en' }],
  [aurel, { name: 'altar-de', lang: 'de', hat: [5, 6, 7, 8], isaura: 1, schutz: 1 }], [aurel, { name: 'altar-en-nein', lang: 'en', fem: 1, hat: [8], nein: 1 }],
  [aurel, { name: 'altar-gehorcht', lang: 'en', hat: [7, 8], gehorcht: 1 }], [aurel, { name: 'nur-isaura-en', lang: 'en', isaura: 1 }], [aurel, { name: 'ohne-beides', lang: 'de' }],
].filter(([, f]) => !nur || nur.includes(f.name));
await Promise.all(Array.from({ length: Number(ARG.parallel || 3) }, async () => { while (q.length) { const [fn, f] = q.shift(); try { await fn(f); } catch (e) { ergebnisse.push({ name: f.name, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', f.name, e.message); } } }));
let md = '# Test „Der Riegel“\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md + ergebnisse.map(e => `\n### Texte ${e.name}\n${e.texte.map(t => '- ' + t).join('\n')}\n`).join(''));
console.log(md.slice(0, 6000));
await browser.close(); server.close();
process.exitCode = fehler.length || deutschReste.size || ergebnisse.some(e => e.abw.length) ? 1 : 0;
