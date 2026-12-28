// Test für Aurelians neue Konfrontation (js/aurelian.js) und das Zwischenkapitel „Einen Tag voraus“ (js/tarektag.js).
// Aufruf (im Ordner tests):  node tarektag-test.mjs   (Optionen: --nur=name1,name2  --parallel=4  --sichtbar)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'tarektag'); fs.mkdirSync(OUT, { recursive: true });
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
  // Tarek benutzt im Test seine Techniken reihum, damit jede einmal läuft
  await ev(page, `(()=>{const alt=autoCmd;let i=0;autoCmd=m=>{if(m.id==='tarek'){const k=['klingenstoss','siegelbruch','knappenschild','kesselschwur'][i++%4];window.__tk=(window.__tk||{});window.__tk[k]=(window.__tk[k]||0)+1;if(m.mp<SK[k].mp)m.mp=SK[k].mp;return{type:'sk',k,t:SK[k].t==='ally'?alivePa()[0]:aliveEn()[0]}}return alt(m)}})();0`);
  return { ctx, page };
}
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };

// Spielstand kurz vor dem Höhlenausgang: Siegel ab, Lyra und Kinder befreit

// ---------- Zustände ----------
const RISS9 = "['vogel','puppe','seite','brot','logbuch','brief','urkunde','buch','kette']";
const VOR_HEXE = (fl, risse) => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,wald:1,stadt:1,riss22:1},${JSON.stringify(fl)});
  S.chap=2;S.seal=true;S.riss=${risse};
  if(!has('brann'))S.party.push(mkMember('brann',1));if(!has('lyra'))S.party.push(mkMember('lyra',1));
  for(const m of S.party){m.lv=16;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.map='wald';placePlayer(12,4);save();return 1})()`;
const VOR_ENDE = `(()=>{const f=S.flags;Object.assign(f,{intro:1,k6Skip:1,k7Skip:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,hexe:1,bericht3:1,archiv:1,koloss:1,ch3:1,klamm:1,stein:1,hoehle:1,final:1,endB:1,stadt:1,brannBack:0,turmTop:1,schmiede:1,tw5:1,minenwyrm:1,riss22:1,livGrab:1,wiegenlied:1});
  S.chap=4;S.seal=false;S.riss=['vogel','puppe','seite','brot','logbuch','brief','urkunde','buch','kette','muschel','karte','gebet'];let i=0;while(S.riss.length<34)S.riss.push('t'+i++);
  for(const id of ['lyra','cassian'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=32;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.items.aether=10;S.map='hoehle';placePlayer(S.x,S.y);save();return 1})()`;
const TT_GUT = { ttDone: 1, ttInit: 1, tarek_hauke: 1, tarek_gunnar: 1, tarek_bertold: 1, tarek_rettung: 3, tarek_buch: true, ttBuchGelesen: 1 };
const TT_SCHLECHT = { ttDone: 1, ttInit: 1, tarek_hauke: 2, tarek_gunnar: 2, tarek_bertold: 2, tarek_rettung: 0, tarek_buch: false };
const PH = `(()=>{const a=bossPhase;bossPhase=async function(e,n){await a(e,n);if(e.id==='aurelian')window.__ph={wut:!!e.wut,schatten:B.en.filter(x=>x.d.real&&x.hp>0).length,lk:e.lk===AUREL_NACHT}}})();0`;
const metaEnde = "(JSON.parse(localStorage.getItem('sunseal-meta')||'{}').ends||[]).join(',')";

async function bis(page, bed, ms) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (r === 'ende') return 'ende';
    if (await ev(page, bed).catch(() => false)) return 'ok';
    await sleep(r === 'warten' ? 60 : 25);
  }
  return 'zeit';
}
const ruhig = "mode==='walk'&&!stack.length&&!busy&&!B";
function bericht(name, abw, texte, extra = '') { ergebnisse.push({ name, ok: !abw.length, ende: extra || '—', abw, texte }); log('Ende', name, abw.join('; ') || 'ok'); }
async function texte(page, f, rx) {
  const R = await ev(page, '({texte:[...__R.texts],overs:__R.overs})');
  if (f.lang === 'en') for (const t of R.texte) if (deutsch(t)) deutschReste.set(t, f.name);
  return R.texte.filter(t => rx.test(t)).slice(0, 80);
}

// ---------- Zwischenkapitel durchspielen ----------
const TAG = [
  { name: 'tag-gut-de', lang: 'de', fl: { boot: 2, bericht1: 2, hauke: 1, gunnar: 1, bertold: 1, bertoldV: 1, tarekG: 2, tarek1: 1, tarek2: 1 }, risse: RISS9, memo: ['muschel', 'laterne'],
    wahl: [['teilt sich', 1], ['Steinmännchen folgen', 0], ['Notizbuch\\?', 1]], soll: { tarek_hauke: 1, tarek_gunnar: 1, tarek_bertold: 1, tarek_rettung: 3, tarek_buch: true } },
  { name: 'tag-schlecht-en', lang: 'en', fl: { boot: 1, bericht1: 1, hauke: 1, gunnar: 1, bertold: 1, bertoldV: 2, tarekG: 0, tarek1: 1 }, risse: "['vogel']", memo: ['muschel', 'karte', 'laterne'],
    wahl: [['notebook\\?', 0]], soll: { tarek_hauke: 2, tarek_bertold: 2, tarek_buch: false } },
  { name: 'tag-grat-kaela', lang: 'de', fem: 1, fl: { boot: 2, bericht1: 1, hauke: 1, gunnar: 1, bertold: 1, bertoldV: 1, tarekG: 1, tarek1: 1 }, risse: RISS9, memo: ['karte', 'laterne'],
    wahl: [['teilt sich', 0], ['Steinmännchen folgen', 1], ['Notizbuch\\?', 1]], soll: { tarek_hauke: 1, tarek_gunnar: 2, tarek_bertold: 1, tarek_rettung: 2, tarek_buch: true } },
];
async function tag(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, VOR_HEXE(f.fl, f.risse));
  await ev(page, `S.memo.push(...${JSON.stringify(f.memo)});__R.vorgabe=${JSON.stringify(f.wahl)};run(bossHexe);0`);
  const a = await bis(page, "S.tt===1&&S.map==='tt_bucht'&&" + ruhig, 120000);
  await sleep(800); await page.screenshot({ path: path.join(OUT, `tag-${f.name}-bucht.png`) });
  const imTag = JSON.parse(await ev(page, "JSON.stringify({wer:S.party.map(m=>m.id),siegel:S.seal,menue:(()=>{try{return 1}catch(e){return 0}})()})"));
  let shotP = false, shotM = false;
  const t0 = Date.now(); let r = 'zeit';
  while (Date.now() - t0 < 10 * 60000) {
    const x = await ev(page, '__bot()').catch(() => 'fehler');
    if (!shotP && await ev(page, "S.map==='tt_pass'&&" + ruhig).catch(() => false)) { await sleep(600); await page.screenshot({ path: path.join(OUT, `tag-${f.name}-pass.png`) }); shotP = true; }
    if (!shotM && await ev(page, "S.map==='tt_moor'&&S.ttF&&S.ttF.abend&&" + ruhig).catch(() => false)) { await sleep(600); await page.screenshot({ path: path.join(OUT, `tag-${f.name}-moor.png`) }); shotM = true; }
    if (await ev(page, "!!S.flags.ttDone&&" + ruhig).catch(() => false)) { r = 'ok'; break; }
    await sleep(x === 'warten' ? 60 : 25);
  }
  const erg = JSON.parse(await ev(page, "JSON.stringify({tarek_hauke:S.flags.tarek_hauke,tarek_gunnar:S.flags.tarek_gunnar,tarek_bertold:S.flags.tarek_bertold,tarek_rettung:S.flags.tarek_rettung,tarek_buch:S.flags.tarek_buch,karte:S.map,wer:S.party.map(m=>m.id).join(','),siegel:S.seal,tt:S.tt,kap:S.chap,ziel:goalTgt()&&goalTgt().t,vis:S.vis.filter(k=>k.startsWith('tt_')).length})"));
  // Kapitel 3: Notizbuch in Weidenau
  let buch = null;
  if (erg.tarek_buch) {
    await bis(page, '!S.kapNeu&&' + ruhig, 20000); // Titelkarte von Kapitel 3 abwarten
    await ev(page, "S.map='dorf';placePlayer(10,16);S.clk=20;0");
    buch = JSON.parse(await ev(page, "JSON.stringify({da:ents().some(e=>e.id==='tbuch'),frei:!entsOf('dorf').filter(e=>e.id!=='tbuch').some(e=>e.x===9&&e.y===16)})"));
    const rv = await ev(page, 'S.riss.length');
    await ev(page, "run(tbuchLesen);0"); await bis(page, "!!S.flags.ttBuchGelesen&&" + ruhig, 60000);
    buch.riss = (await ev(page, 'S.riss.length')) - rv;
  }
  const abw = [];
  if (a !== 'ok') abw.push('Kapitel startete nicht');
  if (imTag.wer.join() !== 'tarek' || imTag.siegel) abw.push('Im Kapitel: ' + JSON.stringify(imTag));
  if (r !== 'ok') abw.push('Kapitel nicht beendet');
  for (const [k, v] of Object.entries(f.soll)) if (erg[k] !== v) abw.push(`${k}: erwartet ${v}, ist ${erg[k]}`);
  if (erg.karte !== 'wald' || !erg.wer.startsWith('kael') || !erg.siegel || erg.tt || erg.vis) abw.push('Rückkehr zu Kael falsch: ' + JSON.stringify(erg));
  if (buch && (!buch.da || !buch.frei || buch.riss !== 1)) abw.push('Notizbuch in Weidenau: ' + JSON.stringify(buch));
  const tx = await texte(page, f, /Tarek|Hauke|Gunnar|Bertold|Brandt|Laterne|lantern|Boot|boat|Notizbuch|notebook|Steinmännchen|cairn|Kind|child|Jannik|Luise|Arnulf/i);
  bericht(f.name, abw, [JSON.stringify(erg), JSON.stringify(buch), ...tx]);
  await ctx.close();
}

// ---------- Speichern im Kapitel, Laden, Neustart des Kapitels ----------
async function speichern() {
  const f = { name: 'tag-speichern-laden', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, VOR_HEXE({ boot: 2, hauke: 1, gunnar: 1, bertold: 1 }, RISS9));
  await ev(page, "run(bossHexe);0");
  await bis(page, "S.tt===1&&S.map==='tt_bucht'&&" + ruhig, 120000);
  await bis(page, "S.map==='tt_pass'&&" + ruhig, 240000);
  await ev(page, "save();0");
  const sv = JSON.parse(await ev(page, "JSON.stringify((()=>{const s=JSON.parse(localStorage.getItem(SAVEKEY));return{map:s.map,wer:s.party.map(m=>m.id).join(','),tt:s.tt,pflicht:s.flags.ttPflicht,siegel:s.seal,h:s.flags.tarek_hauke}})())"));
  await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT);
  await warteAuf(page, "mode==='title'&&stack.length>0");
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(200); }
  await warteAuf(page, ruhig, 20000);
  const geladen = JSON.parse(await ev(page, "JSON.stringify({map:S.map,tt:S.tt,pflicht:S.flags.ttPflicht})"));
  await bis(page, "S.tt===1&&S.map==='tt_bucht'&&" + ruhig, 60000);
  const neu = JSON.parse(await ev(page, "JSON.stringify({map:S.map,tt:S.tt,wer:S.party.map(m=>m.id).join(',')})"));
  const abw = [];
  if (sv.map !== 'wald' || !sv.wer.startsWith('kael') || sv.tt || sv.pflicht !== 1 || !sv.siegel) abw.push('Gespeichert: ' + JSON.stringify(sv));
  if (geladen.map !== 'wald' || geladen.tt) abw.push('Geladen: ' + JSON.stringify(geladen));
  if (neu.map !== 'tt_bucht' || neu.wer !== 'tarek') abw.push('Kapitel nicht neu gestartet: ' + JSON.stringify(neu));
  bericht(f.name, abw, [JSON.stringify(sv), JSON.stringify(geladen), JSON.stringify(neu)]);
  await ctx.close();
}

// ---------- Alte Spielstände und Neues Spiel+ ----------
async function altstand() {
  const f = { name: 'tag-altstand', lang: 'en' }; log('Start', f.name);
  const { ctx, page } = await seite(f);
  const e = JSON.parse(await ev(page, `JSON.stringify((()=>{const a=JSON.parse(JSON.stringify(S));a.flags={intro:1,hirte:1,hexe:1,ch3:1,bericht3:1,tarek1:1,tarek2:1};a.chap=3;a.map='burg';a.x=13;a.y=7;
    const b=JSON.parse(JSON.stringify(a));b.flags={intro:1,hirte:1,hauke:1};b.chap=2;
    const A=fixState(a),Bs=fixState(b);return{offen:A.flags.ttOffen,pflicht:A.flags.ttPflicht,h:A.flags.tarek_hauke,buch:A.flags.tarek_buch,r:A.flags.tarek_rettung,offenB:Bs.flags.ttOffen,initB:Bs.flags.ttInit}})())`));
  // Kapitel-3-Stand laden, laufen: kein Zwang; dann über die Erinnerungen starten
  await ev(page, `(()=>{const a=JSON.parse(JSON.stringify(S));a.flags={intro:1,wolf:1,hirte:1,hexe:1,ch3:1,bericht3:1,tarek1:1,hauke:1,gunnar:1,bertold:1,boot:2};delete a.flags.ttInit;a.chap=3;a.map='burg';S=fixState(a);for(const m of S.party){m.lv=16;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}placePlayer(13,8);return 1})()`);
  await ev(page, "run(async()=>{placePlayer(13,9);await onStep()});0"); await sleep(1500);
  const kein = await ev(page, "!S.tt");
  await ev(page, "__R.vorgabe=[['One Day Ahead. Tarek',0],['notebook\\\\?',1]];run(async()=>{if(await memoMenu()==='ende')return});0");
  const st = await bis(page, "S.tt===1&&" + ruhig, 60000);
  const r = await bis(page, "!!S.flags.ttDone&&" + ruhig, 8 * 60000);
  const erg = JSON.parse(await ev(page, "JSON.stringify({map:S.map,chap:S.chap,offen:S.flags.ttOffen,done:S.flags.ttDone,h:S.flags.tarek_hauke,buch:S.flags.tarek_buch})"));
  const abw = [];
  if (e.offen !== 1 || e.pflicht || e.h !== 0 || e.buch !== false || e.r !== 0) abw.push('Kap-3-Stand Standardwerte: ' + JSON.stringify(e));
  if (e.offenB || !e.initB) abw.push('Kap-2-Stand: ' + JSON.stringify(e));
  if (!kein) abw.push('Kapitel wurde beim alten Stand erzwungen');
  if (st !== 'ok' || r !== 'ok' || erg.map !== 'burg' || erg.chap !== 3 || erg.offen || erg.h !== 1) abw.push('Über Erinnerungen: ' + JSON.stringify(erg));
  const tx = await texte(page, f, /Tarek|memor|One Day/i);
  bericht(f.name, abw, [JSON.stringify(e), JSON.stringify(erg), ...tx.slice(0, 30)]);
  await ctx.close();
}
async function ngplus() {
  const f = { name: 'tag-ngplus', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, VOR_HEXE({ hauke: 1, gunnar: 1, bertold: 1 }, RISS9));
  await ev(page, "S.ng=1;__R.vorgabe=[['Neues Spiel\\\\+',1]];run(bossHexe);0");
  await bis(page, "!!S.flags.hexe&&" + ruhig, 120000); await sleep(1500);
  const erg = JSON.parse(await ev(page, "JSON.stringify({tt:S.tt,offen:S.flags.ttOffen,pflicht:S.flags.ttPflicht,map:S.map})"));
  const abw = []; if (erg.tt || erg.offen !== 1 || erg.pflicht) abw.push(JSON.stringify(erg));
  bericht(f.name, abw, [JSON.stringify(erg)]);
  await ctx.close();
}
// ---------- Teil A: Thronsaal ----------
async function thron() {
  const f = { name: 'aurel-thronsaal', lang: 'en' }; log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, `(()=>{Object.assign(S.flags,{hirte:1,hexe:1,ch3:1});S.chap=3;S.map='thron';placePlayer(12,8);return 1})()`);
  await ev(page, "__R.vorgabe=[['answer',1]];run(talkSeverusThron);0");
  await bis(page, "!!S.flags.severus2&&" + ruhig, 60000);
  await page.screenshot({ path: path.join(OUT, `tag-${f.name}.png`) });
  const erg = JSON.parse(await ev(page, "JSON.stringify({schutz:S.flags.aurelian_schutz,sev:S.flags.severus2})"));
  const tx = await texte(page, f, /Aurelian|Majesty|belongs|throne/i);
  bericht(f.name, erg.schutz === true ? [] : ['aurelian_schutz nicht gesetzt'], [JSON.stringify(erg), ...tx]);
  await ctx.close();
}
// ---------- Teil A + Enden ----------
const ENDE = [
  { name: 'urteil-gut-de', lang: 'de', fl: { ...TT_GUT, aurelian_schutz: true, tarek1: 1, tarek2: 1, tarek3: 1, tarekG: 0, tarekB: 3 }, memo: ['tbuch'],
    wahl: [['Ausgang der Höhle', 1], ['Was fragt Kael', 3], ['klopft sich den Staub', 0], ['neues Sonnensiegel', 0], ['Notizbuch noch', 0], ['Magnus sieht zu Kael', 1], ['kennt, ohne es zu kennen', 0], ['gesprungen auf dem Altar', 0]],
    soll: { ende: 'urteil', aurelTot: true, tarekMit: true, ttMagnus: 1, wut: true } },
  { name: 'urteil-schlecht-en', lang: 'en', fl: { ...TT_SCHLECHT, aurelian_schutz: false, tarek1: 1, tarek2: 1, tarek3: 1, tarekG: 0, tarekB: 3 },
    wahl: [['mouth of the cave', 1], ['hand is held out', 1], ['new Sunseal', 2], ['waiting for a verdict', 1], ['cracked upon the altar', 0]],
    soll: { ende: 'urteil', aurelTot: false, aurelGehen: 1, tarekFort: 1, wut: true } },
  { name: 'wandel-gut-en', lang: 'en', fl: { ...TT_GUT, boot: 2, tarek1: 1, tarek2: 1, tarekG: 2 }, memo: ['tbuch'],
    wahl: [['mouth of the cave', 1], ['What does Kael ask', 3], ['brushes the dust', 0], ['new Sunseal', 0], ['still has Tarek', 0], ['waiting for a verdict', 0], ['cracked upon the altar', 1]],
    soll: { ende: 'wandel', tarekMit: true } },
  { name: 'wandel-schlecht-de', lang: 'de', fem: 1, fl: { ...TT_SCHLECHT, boot: 2, tarek1: 1, tarekG: 0, tarekB: 1 },
    wahl: [['Ausgang der Höhle', 1], ['ausgestreckt', 1], ['neues Sonnensiegel', 0], ['Magnus sieht zu Kael', 2], ['gesprungen auf dem Altar', 1]],
    soll: { ende: 'wandel' } },
  { name: 'wahrheit-gut-de', lang: 'de', fl: { ...TT_GUT, tarek1: 1, tarek2: 1, tarek3: 1, tarekG: 3 },
    wahl: [['Was fragt Kael', 3], ['klopft sich den Staub', 0], ['Ausgang der Höhle', 0]], soll: { ende: 'wahrheit' } },
  { name: 'wahrheit-schlecht-en', lang: 'en', fl: { ...TT_SCHLECHT, tarek_gunnar: 1, tarek_rettung: 1, tarek1: 1, tarekG: 0, tarekB: 2 },
    wahl: [['hand is held out', 1], ['mouth of the cave', 0]], soll: { ende: 'wahrheit' } },
  { name: 'licht-gut-en', lang: 'en', fl: { ...TT_GUT, tarek1: 1, tarekG: 1 },
    wahl: [['mouth of the cave', 1], ['hand is held out', 0], ['What does Kael ask', 3], ['brushes the dust', 1], ['new Sunseal', 1]], soll: { ende: 'licht', aurelGehorsam: 1 } },
  { name: 'licht-schlecht-de', lang: 'de', klassisch: 1, fl: { ...TT_SCHLECHT, tarek1: 1, tarekG: 0 }, wahl: [], soll: { ende: 'licht', lichtWeg: 1, zuSpaet: 1 } },
  { name: 'licht-siegel-gehorchen-de', lang: 'de', klassisch: 1, fl: { ...TT_GUT, tarek1: 1, tarekG: 1 }, wahl: [['neue Siegel hin', 1]], soll: { ende: 'licht', lichtWeg: 1, aurelGehorsam: 1, zuSpaet: undefined } },
  { name: 'licht-siegel-kampf-en', lang: 'en', klassisch: 1, risse: 20, fl: { ...TT_GUT, aurelian_schutz: true, tarek1: 1, tarekG: 1 }, wahl: [['Kael can take it off now', 1], ['holds out the new seal', 0]], soll: { ende: 'licht', lichtWeg: 1, zuSpaet: 1, aurelTot: true, wut: true } },
];
async function ende(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, VOR_ENDE);
  await ev(page, PH);
  await ev(page, `Object.assign(S.flags,{ruf_orden:0,ruf_kreis:0,kontakt_daemmerung:0,bund:''},${JSON.stringify(f.fl)});S.memo.push(...${JSON.stringify(f.memo || [])});0`);
  if (f.klassisch) await ev(page, `S.flags.final=0;S.flags.endB=0;S.flags.route=0;S.flags.aurelBoss=0;S.seal=true;S.chap=4;S.riss=S.riss.slice(0,${f.risse || 10});__R.vorgabe=${JSON.stringify(f.wahl)};run(finale);0`);
  else await ev(page, `__R.vorgabe=${JSON.stringify(f.wahl)};run(hoehleExit);0`);
  const t0 = Date.now(); let fertig = ''; let shot = false;
  while (Date.now() - t0 < 20 * 60000) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (!shot && await ev(page, "!!B&&B.en.some(e=>e.id==='aurelian'&&e.wut)").catch(() => false)) { await sleep(1200); await page.screenshot({ path: path.join(OUT, `tag-${f.name}-aurelian2.png`) }); shot = true; }
    if (r === 'ende') { fertig = 'ja'; break; }
    if (process.env.TTDBG && Date.now() % 20000 < 40) log(f.name, r, await ev(page, "JSON.stringify({m:S.map,x:S.x,y:S.y,mode,lw:S.flags.lichtWeg,seal:S.seal})").catch(()=>'?'));
    await sleep(r === 'warten' ? 60 : 25);
  }
  await sleep(500); await page.screenshot({ path: path.join(OUT, `tag-${f.name}-schluss.png`) });
  const erg = JSON.parse(await ev(page, `JSON.stringify({ende:${metaEnde},aurelTot:!!S.flags.aurelTot,aurelGehen:S.flags.aurelGehen,aurelGehorsam:S.flags.aurelGehorsam,tarekMit:!!S.flags.tarekMit,tarekFort:S.flags.tarekFort,ttMagnus:S.flags.ttMagnus,lichtWeg:S.flags.lichtWeg,zuSpaet:S.flags.zuSpaet,wut:window.__ph?window.__ph.wut:null,ph:window.__ph||null,overs:__R.overs})`));
  const abw = [];
  if (!fertig) abw.push('Ende nicht erreicht');
  for (const [k, v] of Object.entries(f.soll)) if (erg[k] !== v) abw.push(`${k}: erwartet ${v}, ist ${erg[k]}`);
  const tx = await texte(page, f, /Tarek|Aurelian|Hauke|Brandt|Weidenau|Notizbuch|notebook|Schmuggler|smuggler|Gräbern|graves|Fenja|Berge|mountains|Siehst du|You see|hingesehen|looked so closely|beschützen|protect/i);
  bericht(f.name, abw, [JSON.stringify(erg), ...tx], erg.ende);
  await ctx.close();
}

// ---------- Weidenau bei Nacht und Kaels Wahl beim Moorwächter ----------
async function kleinkram() {
  const f = { name: 'weidenau-moorwaechter', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f);
  const out = {};
  for (const [n, fl] of [['bitter', { tarek_hauke: 2, tarek_gunnar: 2, tarek_bertold: 1 }], ['hoffnung', { tarek_hauke: 1, tarek_gunnar: 1, tarek_bertold: 2 }]]) {
    await ev(page, `(()=>{__R.texts.clear();Object.assign(S.flags,{dorf:1,hirte:1,tarek1:1,tarekG:1,hexe:1,ch3:1,ttDone:1,tarek4:0},${JSON.stringify(fl)});S.chap=3;S.seal=false;for(const m of S.party){m.lv=25;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}S.clk=250;S.map='dorf';placePlayer(12,7);return 1})()`);
    await ev(page, "__R.vorgabe=[['umzingeln das Haus',1]];run(tarekNacht);0");
    await bis(page, "!!S.flags.tarek4&&" + ruhig, 90000);
    out[n] = (await ev(page, '[...__R.texts]')).filter(t => /gerettet, was übrig|Vorsprung/.test(t));
  }
  await ev(page, "(()=>{S.flags.bertold=0;S.flags.bertoldV=null;S.seal=true;S.flags.ch3=0;S.flags.hexe=0;S.chap=2;S.map='moor';placePlayer(6,3);return 1})()");
  await ev(page, "__R.vorgabe=[['atmet noch',0]];run(bossBertold);0");
  await bis(page, "!!S.flags.bertold&&S.flags.bertoldV!=null&&" + ruhig, 120000);
  out.bertoldV = await ev(page, 'S.flags.bertoldV');
  const abw = [];
  if (out.bitter.length !== 1 || !/übrig/.test(out.bitter[0])) abw.push('bitter: ' + JSON.stringify(out.bitter));
  if (out.hoffnung.length !== 1 || !/Vorsprung/.test(out.hoffnung[0])) abw.push('hoffnung: ' + JSON.stringify(out.hoffnung));
  if (out.bertoldV !== 1) abw.push('Moorwächter verschont nicht gespeichert: ' + out.bertoldV);
  bericht(f.name, abw, [JSON.stringify(out)]);
  await ctx.close();
}

// ---------- Der Zielpfeil wandert in jeder Rückblende mit dem Fortschritt weiter ----------
async function pfeil() {
  const f = { name: 'pfeil-rueckblenden', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f);
  const abw = [], weg = [];
  // [Feld für den Fortschritt, Karte, Vorbereitung, Schritte: je ein Fortschritt und die Figur, auf die der Pfeil danach zeigen muss]
  const WEGE = [
    ['ttF', 'tt_bucht', 'S.flags.boot=1', [['', 'ttk1'], ['k1', 'ttk2'], ['k2', 'ttk3'], ['k3', 'tthauke'], ['abend', 'ttpat'], ['pat', 'tts1'], ['s1', 'tts2'], ['s2', 'tthauke']]],
    ['ttF', 'tt_pass', '0', [['', 'ttgunnar'], ['gun', 'ttgabel']]],
    ['ttF', 'tt_moor', 'S.flags.bertoldV=2', [['', 'ttbertold'], ['bert,abend,dunkel', 'ttlat'], ['lat', 'ttv1'], ['v1', 'ttv2'], ['v2', 'ttbuch']]],
    ['rbF', 'rueck', 'S.rb=1', [['', 'rbm'], ['m', 'rbs'], ['s', 'rbp']]],
    ['rbF', 'rueck', 'S.rb=2', [['', 'rbk'], ['k', 'rba'], ['a', 'rbm']]],
    ['rbF', 'rueck', 'S.rb=3', [['', 'rbm'], ['sg', 'rbk'], ['k', 'rbm']]],
  ];
  for (const [feld, karte, vor, schritte] of WEGE) {
    await ev(page, `S.tt=${feld === 'ttF' ? 1 : 0};S.rb=0;S.ttF={};S.rbF={};${vor};S.map='${karte}';placePlayer(4,8);0`);
    for (const [dazu, ziel] of schritte) {
      await ev(page, `for(const k of '${dazu}'.split(',').filter(Boolean))S.${feld}[k]=1;0`); await sleep(150);
      const r = await ev(page, `(()=>{const e=ents().find(e=>e.id==='${ziel}'),p=GPc&&GPc.p[0];return{soll:e?e.x+','+e.y:'fehlt',ist:p?p.x+','+p.y:'kein Pfeil'}})()`);
      weg.push(`${karte} ${vor} ${ziel}: ${r.ist}`);
      if (r.soll !== r.ist) abw.push(`${karte} (${vor}): Pfeil soll zu ${ziel} (${r.soll}), zeigt auf ${r.ist}`);
    }
    if (karte === 'tt_bucht') await page.screenshot({ path: path.join(OUT, 'pfeil-bucht.png') });
  }
  bericht(f.name, abw, weg);
  await ctx.close();
}

const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const alle = [...TAG.map(f => [f.name, () => tag(f)]), ['tag-speichern-laden', speichern], ['tag-altstand', altstand], ['tag-ngplus', ngplus], ['aurel-thronsaal', thron], ['weidenau-moorwaechter', kleinkram], ['pfeil-rueckblenden', pfeil], ...ENDE.map(f => [f.name, () => ende(f)])];
const liste = alle.filter(([n]) => !nur || nur.includes(n));
const par = +(ARG.parallel || 4); let idx = 0;
await Promise.all(Array.from({ length: par }, async () => { while (idx < liste.length) { const [, fn] = liste[idx++]; try { await fn(); } catch (e) { fehler.push(String(e.stack || e).slice(0, 500)); } } }));
const md = ['# Test: Aurelian und „Einen Tag voraus“', ''];
for (const e of ergebnisse) { md.push(`## ${e.ok ? '✓' : '✗'} ${e.name}`, `Ende: ${e.ende}`); for (const a of e.abw) md.push(`- ${a}`); md.push('', '<details><summary>Texte</summary>', '', ...e.texte.map(t => `- ${t}`), '', '</details>', ''); }
md.push('## JavaScript-Fehler', ...(fehler.length ? fehler.map(x => `- ${x}`) : ['Keine.']), '', '## Deutsche Reste im Englischen', ...(deutschReste.size ? [...deutschReste].map(([t, n]) => `- (${n}) ${t}`) : ['Keine.']));
fs.writeFileSync(path.join(OUT, 'tarektag-bericht.md'), md.join('\n'));
log('Bericht:', path.join(OUT, 'tarektag-bericht.md'));
await browser.close(); server.close();
process.exit(ergebnisse.every(e => e.ok) && !fehler.length ? 0 : 1);
