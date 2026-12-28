// Kurzer Test für den Weg zum Ende (js/ende.js): Tarek als Mitstreiter, die Nacht vor Aurenhall,
// Helfer in der Kathedrale, das Gespräch mit Magnus und die Enden.
// Aufruf (im Ordner tests):  node ende-test.mjs   (Optionen: --nur=name1,name2  --sichtbar)
// Jeder Fall baut sich aus einem neuen Spiel einen Spielstand kurz vor dem Ende, dann spielt der Bot weiter.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis'); fs.mkdirSync(OUT, { recursive: true });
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

const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };

// Spielstand kurz vor dem Höhlenausgang: Siegel ab, Lyra und Kinder befreit
const VOR_ENDE = `(()=>{const f=S.flags;Object.assign(f,{intro:1,k6Skip:1,k7Skip:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,hexe:1,bericht3:1,archiv:1,koloss:1,ch3:1,klamm:1,stein:1,hoehle:1,final:1,endB:1,stadt:1,brannBack:0,turmTop:1,schmiede:1,tw5:1,minenwyrm:1,riss22:1});
  S.chap=4;S.seal=false;S.riss=['vogel','puppe','seite','brot','logbuch','brief','urkunde','buch','kette','muschel','karte','gebet'];
  for(const id of ['lyra','cassian'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=30;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.items.aether=10;S.map='hoehle';placePlayer(S.x,S.y);save();return 1})()`;

const FAELLE = [
  { name: 'freund-de', lang: 'de', extra: { wiegenlied: 1 }, tarek: { tarek1: 1, tarek2: 1, tarek3: 1, tarekG: 3 }, ruf: { ruf_kreis: 2, kontakt_daemmerung: 1 },
    wahl: [['Ausgang der Höhle', 1], ['Was fragt Kael', 0], ['klopft sich den Staub', 0], ['Magnus sieht zu Kael', 1], ['kennt, ohne es zu kennen', 0], ['gesprungen auf dem Altar', 0]],
    pruefe: "({livGrab:!!S.flags.livGrab,livia:S.flags.livia,tarekRede:!!S.flags.tarekRede,tarekMit:!!S.flags.tarekMit,vorNacht:!!S.flags.vorNacht,domHilfe:!!S.flags.domHilfe,df1:!!S.flags.df1,df2:!!S.flags.df2,magnusW:S.flags.magnusW,tarekInGruppe:has('tarek'),ende:(JSON.parse(localStorage.getItem('sunseal-meta')||'{}').ends||[]).join(',')})",
    soll: { livGrab: true, livia: 1, tarekRede: true, tarekMit: true, vorNacht: true, domHilfe: true, df1: true, df2: true, magnusW: 2, tarekInGruppe: true } },
  { name: 'feind-en-kaela', lang: 'en', fem: 1, tarek: { tarek1: 1, tarek2: 1, tarek3: 1, tarekG: 0, tarekB: 3 }, ruf: { ruf_orden: 3 }, bund: 'orden',
    wahl: [['mouth of the cave', 1], ['hand is held out', 1], ['waiting for a verdict', 2], ['cracked upon the altar', 0]],
    pruefe: "({tarekRede:!!S.flags.tarekRede,tarekWeg:!!S.flags.tarekWeg,tarekFort:!!S.flags.tarekFort,df3:!!S.flags.df3,magnusW:S.flags.magnusW,tarekInGruppe:has('tarek'),ende:(JSON.parse(localStorage.getItem('sunseal-meta')||'{}').ends||[]).join(',')})",
    soll: { tarekRede: true, tarekWeg: true, tarekFort: true, df3: true, magnusW: 3, tarekInGruppe: false } },
  { name: 'versoehnt-en', lang: 'en', tarek: { tarek1: 1, tarek2: 1, tarekG: 0, tarekB: 2 },
    wahl: [['mouth of the cave', 1], ['hand is held out', 0], ['What does Kael ask', 3], ['brushes the dust', 1], ['waiting for a verdict', 0], ['cracked upon the altar', 0]],
    pruefe: "({livia:S.flags.livia,tarekVers:!!S.flags.tarekVers,tarekMit:!!S.flags.tarekMit,magnusW:S.flags.magnusW,tarekInGruppe:has('tarek'),ende:(JSON.parse(localStorage.getItem('sunseal-meta')||'{}').ends||[]).join(',')})",
    soll: { livia: 2, tarekVers: true, magnusW: 1, tarekInGruppe: true } },
  { name: 'wahrheit-de', lang: 'de', tarek: { tarek1: 1, tarek2: 1, tarek3: 1, tarekG: 3 },
    wahl: [['Was fragt Kael', 0], ['klopft sich den Staub', 0], ['Ausgang der Höhle', 0]],
    pruefe: "({tarekMit:!!S.flags.tarekMit,ende:(JSON.parse(localStorage.getItem('sunseal-meta')||'{}').ends||[]).join(',')})",
    soll: { tarekMit: true } },
];
const NACHT = { name: 'nacht-weidenau', lang: 'en' };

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
  // Tarek benutzt im Test seine Techniken reihum, damit jede einmal läuft
  await ev(page, `(()=>{const alt=autoCmd;let i=0;autoCmd=m=>{if(m.id==='tarek'){const k=['klingenstoss','siegelbruch','knappenschild','kesselschwur'][i++%4];window.__tk=(window.__tk||{});window.__tk[k]=(window.__tk[k]||0)+1;if(m.mp<SK[k].mp)m.mp=SK[k].mp;return{type:'sk',k,t:SK[k].t==='ally'?alivePa()[0]:aliveEn()[0]}}return alt(m)}})();0`);
  return { ctx, page };
}
async function spielen(page, f, ms) {
  const t0 = Date.now(); let ende = '';
  while (Date.now() - t0 < ms) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (r === 'ende') { ende = 'ja'; break; }
    await sleep(r === 'warten' ? 60 : 25);
  }
  const R = await ev(page, '({texte:[...__R.texts],overs:__R.overs})');
  if (f.lang === 'en') for (const t of R.texte) if (deutsch(t)) deutschReste.set(t, f.name);
  return { ende, overs: R.overs };
}
async function fall(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, VOR_ENDE);
  await ev(page, `Object.assign(S.flags,${JSON.stringify({ ruf_orden: 0, ruf_kreis: 0, kontakt_daemmerung: 0, ...(f.ruf || {}), ...f.tarek, ...(f.extra || {}), bund: f.bund || ARG.bund || '' })});0`);
  // Nach einer Niederlage kommt Aurelians Frage noch einmal; auch dann kämpfen, sonst endet der Lauf im Vergessen
  await ev(page, `__R.vorgabe=${JSON.stringify([...f.wahl, ['neues Sonnensiegel|new Sunseal', 0]])};run(hoehleExit);0`);
  let shot = false;
  const t0 = Date.now(); let ende = '';
  while (Date.now() - t0 < 20 * 60000) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (!shot && await ev(page, "!!B&&B.pa.some(m=>m.id==='tarek')").catch(() => false)) { await sleep(1500); await page.screenshot({ path: path.join(OUT, `ende-${f.name}-kampf.png`) }); shot = true; }
    if (r === 'ende') { ende = 'ja'; break; }
    await sleep(r === 'warten' ? 60 : 25);
  }
  await sleep(600); await page.screenshot({ path: path.join(OUT, `ende-${f.name}-schluss.png`) });
  const R = await ev(page, '({texte:[...__R.texts],overs:__R.overs})');
  if (f.lang === 'en') for (const t of R.texte) if (deutsch(t)) deutschReste.set(t, f.name);
  const erg = JSON.parse(await ev(page, `JSON.stringify(${f.pruefe})`));
  const tk = await ev(page, 'JSON.stringify(window.__tk||{})');
  const abw = Object.entries(f.soll).filter(([k, v]) => erg[k] !== v).map(([k, v]) => `${k}: erwartet ${v}, ist ${erg[k]}`);
  ergebnisse.push({ name: f.name, ok: !!ende && !abw.length, ende: erg.ende || '—', abw, niederlagen: R.overs, techniken: tk, texte: R.texte.filter(t => /Tarek|Magnus|Apfel|apple|Aurenhall/.test(t)).slice(0, 60) });
  log('Ende', f.name, ende ? erg.ende : 'nicht erreicht', abw.join('; '));
  await ctx.close();
}
async function nacht() {
  const f = NACHT; log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, `(()=>{Object.assign(S.flags,{dorf:1,hirte:1,tarek1:1,tarekG:1,hexe:1,ch3:1});S.chap=3;S.seal=true;for(const m of S.party){m.lv=25;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}S.clk=250;S.map='dorf';placePlayer(12,7);return 1})()`);
  const da = await ev(page, "ents().some(e=>e.id==='tarek4')");
  await ev(page, `__R.vorgabe=[['surround the house',0]];run(tarekNacht);0`);
  const t0 = Date.now(); let shot = false;
  while (Date.now() - t0 < 120000) {
    const r = await ev(page, '__bot()');
    if (!shot && await ev(page, "!!B&&B.pa.some(m=>m.id==='tarek')").catch(() => false)) { await sleep(1500); await page.screenshot({ path: path.join(OUT, `ende-${f.name}-kampf.png`) }); shot = true; }
    if (await ev(page, "!!S.flags.tarek4&&mode==='walk'&&!stack.length&&!busy&&!B")) break;
    await sleep(r === 'warten' ? 60 : 25);
  }
  const R = await ev(page, '({texte:[...__R.texts]})');
  for (const t of R.texte) if (deutsch(t)) deutschReste.set(t, f.name);
  const erg = JSON.parse(await ev(page, "JSON.stringify({tarek4:!!S.flags.tarek4,tarekG:S.flags.tarekG,tarekNacht:!!S.flags.tarekNacht,tarekInGruppe:has('tarek'),weg:!ents().some(e=>e.id==='tarek4')})"));
  const abw = [];
  if (!da) abw.push('Tarek stand nachts nicht in Weidenau');
  if (!erg.tarekNacht || erg.tarekG !== 2) abw.push('Kampf an Tareks Seite nicht gezählt');
  if (erg.tarekInGruppe) abw.push('Tarek blieb nach dem Kampf in der Gruppe');
  if (!erg.weg) abw.push('Tarek steht noch da');
  ergebnisse.push({ name: f.name, ok: !abw.length, ende: '—', abw, texte: R.texte.filter(t => /Tarek|Shadow Blade|settler/i.test(t)) });
  log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}

// Schwierigkeit: Gegnerwerte in der Kathedrale mit Stufe 12 und Stufe 20, je Schwierigkeit
async function staerke() {
  const f = { name: 'schwierigkeit', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f);
  const t = await ev(page, `(()=>{S.flags.route=1;S.flags.endB=1;S.chap=4;S.map='dom';const z=[];for(const lv of [12,20])for(const d of [0,1,2,3]){S.diff=d;for(const m of S.party)m.lv=lv;const r=mkEnemy('ritter',0,1),g=mkEnemy('magnus',0,1);z.push({lv,d,ritterLP:r.hp,ritterAng:r.st.atk,ritterStufe:r.lv,magnusLP:g.hp,magnusAng:g.st.atk})}
    S.flags.route=0;S.flags.endB=0;S.chap=1;S.map='feld';S.diff=1;for(const m of S.party)m.lv=1;const e=mkEnemy('laeufer',0,1);z.push({lv:1,d:1,feld_laeuferLP:e.hp});return JSON.stringify(z)})()`);
  ergebnisse.push({ name: f.name, ok: true, ende: '—', abw: [], texte: JSON.parse(t).map(x => JSON.stringify(x)) });
  log('Ende', f.name, t);
  await ctx.close();
}
// Kapitel 3: Mine und Sternenturm (Etage 5) sind Pflicht, bevor es in die Klamm geht
async function kapitel3() {
  const f = { name: 'kapitel3-mine-turm', lang: ARG.sprache || 'en' }; log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, `(()=>{Object.assign(S.flags,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,hexe:1,bericht3:1,gift2:1,archiv:1,koloss:1,ch3:1,stadt:1,wiegenlied:1});
    S.chap=3;S.seal=true;S.riss=['vogel','puppe','seite','brot','logbuch','brief','urkunde','buch','kette'];S.clk=20;
    for(const m of S.party){m.lv=${+(ARG.lv||18)};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}S.items.trank=20;S.map='burg';placePlayer(13,7);save();return 1})()`);
  const vorher = await ev(page, "JSON.stringify({offen:ch3Open(),ziel:goalTgt()&&goalTgt().t})");
  const t0 = Date.now();
  while (Date.now() - t0 < 10 * 60000) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (await ev(page, "ch3Open()&&mode==='walk'&&!stack.length&&!busy").catch(() => false)) break;
    if (ARG.debug && (Date.now() - t0) % 15000 < 40) log('  stand', await ev(page, "S.map+' tf'+S.tf+' '+S.x+','+S.y+' '+mode+' '+JSON.stringify(S.flags.tq3||'')+' tw:'+[1,2,3,4,5].map(i=>S.flags['tw'+i]?1:0).join('')+' overs '+__R.overs+' '+(__R.cheats||[]).length").catch(() => '?'));
    await sleep(r === 'warten' ? 60 : 25);
  }
  await page.screenshot({ path: path.join(OUT, `ende-${f.name}.png`) });
  const R = await ev(page, '({texte:[...__R.texts]})');
  for (const t of R.texte) if (deutsch(t)) deutschReste.set(t, f.name);
  const erg = JSON.parse(await ev(page, "JSON.stringify({offen:ch3Open(),leute:!!S.flags.mineLeute,lied:!!S.flags.mineLied,wyrm:!!S.flags.minenwyrm,tw5:!!S.flags.tw5,tafel:!!S.flags.tafel,risse:S.riss.slice(9),ziel:goalTgt()&&goalTgt().t,karte:S.map})"));
  const abw = [];
  if (JSON.parse(vorher).offen) abw.push('Klamm war vor Mine und Turm schon offen');
  for (const k of ['offen', 'leute', 'lied', 'wyrm', 'tw5', 'tafel']) if (!erg[k]) abw.push(k + ' fehlt (' + JSON.stringify(erg) + ')');
  ergebnisse.push({ name: f.name, ok: !abw.length, ende: '—', abw, texte: [vorher, JSON.stringify(erg), ...R.texte.filter(t => /mine|Miner|tablet|ledger|seal|lullaby|Sleep/i.test(t)).slice(0, 40)] });
  log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}
// Alter Spielstand (vor diesem Stand, also auch ohne die Felder der neuen Riss-Zählung aus js/risse.js): Kapitel 4 mit 12 Rissen darf weiterhin die Wahrheit sehen; wer in der Klamm war, muss nicht zurück
async function altstand() {
  const f = { name: 'altstand', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f);
  const erg = await ev(page, `(()=>{const a=JSON.parse(JSON.stringify(S));for(const k of['rissV','rissB','rissMin','rissG'])delete a[k];a.flags={intro:1,hirte:1,hexe:1,klamm:1,stein:1,hoehle:1,ch3:1};a.chap=4;a.seal=true;a.riss=['vogel','puppe','seite','brot','logbuch','brief','urkunde','buch','kette','muschel','karte','gebet'];
    const b=JSON.parse(JSON.stringify(a));b.chap=3;b.flags={intro:1,hirte:1,hexe:1,bericht3:1,archiv:1,koloss:1};b.riss=['vogel'];
    const A=fixState(a),Bs=fixState(b);S=A;const r1=riss();S=Bs;const o2=ch3Open();return JSON.stringify({risseKap4:r1,ch3Alt:!!A.flags.ch3Alt,kap3OhneMineOffen:o2})})()`);
  const e = JSON.parse(erg), abw = [];
  if (e.risseKap4 !== 22) abw.push('Kapitel-4-Stand hat ' + e.risseKap4 + ' statt 22 Risse');
  if (!e.ch3Alt) abw.push('Klamm-Stand muss Mine/Turm nicht nachholen: fehlt');
  if (e.kap3OhneMineOffen) abw.push('Kapitel-3-Stand vor der Klamm: Klamm schon offen');
  ergebnisse.push({ name: f.name, ok: !abw.length, ende: '—', abw, texte: [erg] });
  log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const jobs = [];
if (!nur || nur.includes(NACHT.name)) jobs.push(nacht());
if (!nur || nur.includes('schwierigkeit')) jobs.push(staerke());
if (!nur || nur.includes('kapitel3-mine-turm')) jobs.push(kapitel3());
if (!nur || nur.includes('altstand')) jobs.push(altstand());
for (const f of FAELLE) if (!nur || nur.includes(f.name)) jobs.push(fall(f));
await Promise.all(jobs);
const md = ['# Test: Weg zum Ende', ''];
for (const e of ergebnisse) { md.push(`## ${e.ok ? '✓' : '✗'} ${e.name}`, `Ende: ${e.ende}${e.niederlagen ? `, Niederlagen: ${e.niederlagen}` : ''}${e.techniken ? `, Tareks Techniken: ${e.techniken}` : ''}`); for (const a of e.abw) md.push(`- ${a}`); md.push('', '<details><summary>Texte</summary>', '', ...e.texte.map(t => `- ${t}`), '', '</details>', ''); }
md.push('## JavaScript-Fehler', ...(fehler.length ? fehler.map(x => `- ${x}`) : ['Keine.']), '', '## Deutsche Reste im Englischen', ...(deutschReste.size ? [...deutschReste].map(([t, n]) => `- (${n}) ${t}`) : ['Keine.']));
fs.writeFileSync(path.join(OUT, 'ende-bericht.md'), md.join('\n'));
log('Bericht:', path.join(OUT, 'ende-bericht.md'));
await browser.close(); server.close();
process.exit(ergebnisse.every(e => e.ok) && !fehler.length ? 0 : 1);
