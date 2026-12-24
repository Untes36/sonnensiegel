// Test für Beitritt, Titel, Techniken und Ausrüstung der Fraktionen (js/bund.js)
// Aufruf (im Ordner tests):  node bund-test.mjs   (Optionen: --nur=name1,name2)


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
const NAMEN = ['Nyra', 'Emmerich', 'Gesa', 'Cassian', 'Serana', 'Lind', 'Livia', 'Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };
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
const frei = "mode==='walk'&&!stack.length&&!busy&&!B";
// Eine Figur ansprechen und alles spielen lassen, bis wieder Ruhe ist
async function rede(page, map, id, vorgabe = []) {
  const da = await ev(page, `(()=>{S.map=${JSON.stringify(map)};GPc=null;const e=ents().find(e=>e.id===${JSON.stringify(id)});if(!e)return false;__R.vorgabe=${JSON.stringify(vorgabe)};run(()=>e.talk());return true})()`);
  if (!da) return false;
  const t0 = Date.now(); let ruhig = 0;
  while (Date.now() - t0 < 180000) {
    if (await ev(page, frei).catch(() => false)) { if (++ruhig >= 4) break; await sleep(80); continue; }
    ruhig = 0; const r = await ev(page, '__bot()').catch(() => 'fehler'); await sleep(r === 'warten' ? 60 : 25);
  }
  return true;
}
const start = (f, chap = 3) => `(()=>{Object.assign(S.flags,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,stadt:1,benedikt:1,hedda:1,kreisHilfe:1,kdaem:1,nyra:1,ttDone:1,ruf_orden:1,ruf_kreis:2,kontakt_daemmerung:2,${f}});
  S.chap=${chap};S.seal=true;S.gold=800;S.items.trank=20;for(const id of ['wolf','cassian','lyra'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=20;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}save();return 1})()`;
const FQ3 = "fq_o1:3,fq_o2:3,fq_o3:3,fq_k1:3,fq_k2:3,fq_k3:3,fq_d1:3,fq_d2:3,fq_d3:3";
const stand = page => ev(page, "JSON.stringify({fem:S.fem,bund:S.flags.bund===undefined?null:S.flags.bund,zeile:bundZeile(S),party:S.party.map(m=>m.id),away:Object.keys(S.away||{}),k:S.party[0].eq,w:(S.party.find(m=>m.id==='wolf')||{}).eq,sk:skillsOf(S.party[0]),lb:LB[lbId(S.party[0])].n,ruf:[ruf('ruf_orden'),ruf('ruf_kreis'),ruf('kontakt_daemmerung')]})").then(JSON.parse);
async function ruhe(page) { let n = 0; const t0 = Date.now(); while (n < 4 && Date.now() - t0 < 120000) { if (await ev(page, frei).catch(() => false)) n++; else { n = 0; await ev(page, '__bot()').catch(() => 0); } await sleep(40); } }
// Kampf mit festgelegten Techniken; prüft Wirkung im Kampf selbst
async function kampf(page, liste, gegner, bild) {
  await ev(page, `(()=>{window.__log=[];window.__alt=window.__alt||chooseCmd;let i=0;const L=${JSON.stringify(liste)};
    chooseCmd=async m=>{if(m.id!=='kael')return{type:'def'};const k=L[i++%L.length];m.mp=99;m.hp=Math.round(m.st.mhp*.6);__log.push('nutzt '+k);return{type:'sk',k,t:SK[k].t==='ally'?m:aliveEn()[0]}};
    if(!window.__h){window.__h=hurt;hurt=function(t,d,e,o){const r0=t.rindeP||0,hp=t.hp,q=__h(t,d,e,o);if(!e&&r0>(t.rindeP||0))__log.push('rinde fängt ab');if(!e&&d>0&&t.hp===hp&&t.buf&&t.buf.nacht)__log.push('daneben');return q};
      const b=bmsg;bmsg=function(t,ms){if(/Dornen fest/.test(t))__log.push('gefesselt');return b(t,Math.min(ms||0,300))}}
    __R.vorgabe=[];run(()=>battle(${JSON.stringify(gegner)},{noFlee:1}));return 1})();0`);
  await warteAuf(page, '!!B', 20000); let n = 0;
  if (bild) { for (; n < 200; n++) { if (await ev(page, "!!B&&__log.length>1").catch(() => 0)) break; await sleep(60); } await page.screenshot({ path: path.join(OUT, bild) }); }
  const t0 = Date.now(); while (Date.now() - t0 < 60000 && await ev(page, `!!B&&__log.filter(x=>x.startsWith('nutzt')).length<=${liste.length * 2}`).catch(() => false)) await sleep(150);
  await ev(page, "chooseCmd=__alt;if(B)for(const e of B.en)e.hp=Math.min(e.hp,1);0"); await ruhe(page);
  const l = await ev(page, '__log.slice()'); await ev(page, 'chooseCmd=__alt;0'); return l;
}
async function lauf(f, tun) {
  log('Start', f.name); const { ctx, page } = await seite(f); const abw = [], soll = (ok, t) => { if (!ok) abw.push(t); };
  try { await tun(page, soll); } catch (e) { abw.push('Abbruch: ' + e.message.slice(0, 300)); }
  const R = await ev(page, '[...__R.texts]'); if (f.lang === 'en') for (const t of R) if (deutsch(t)) deutschReste.set(t, f.name);
  ergebnisse.push({ name: f.name, ok: !abw.length, abw, texte: R.slice(0, 80) }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
// Beitritt gibt es seit v75 nur noch im Hauptsitz
const HQ = "Object.assign(S.flags,{hexe:1,ch3:1,hs_kreis:1,hs_daemmerung:1,hsDa_k:1,hsDa_d:1});0";
const LICHT = ['licht', 'heilhand', 'schild', 'urteil', 'sonnenspeer', 'sonnenzorn'];
const alle = {
  // Spielstand von v72 bis v99: Titel und Ausrüstung schon da, der Tausch der Techniken wird genau einmal erzählt
  'alt-mond-en': () => lauf({ name: 'alt-mond-en', lang: 'en', fem: 1 }, async (page, soll) => {
    await ev(page, start(FQ3 + ",bund:'daemmerung',titel_daemmerung:1,ausr_daemmerung_kael:1,ausr_daemmerung_wolf:1")); await ev(page, "S=fixState(JSON.parse(JSON.stringify(S)));__R.texts.clear&&__R.texts.clear();run(onStep);0"); await ruhe(page);
    const s = await stand(page), t = () => ev(page, "[...__R.texts].join('|')"); soll(/What remains is the moon/.test(await t()) && await ev(page, 'S.flags.kunst_daemmerung===1'), 'Tausch nicht erzählt ' + await t());
    soll(LICHT.every(k => !s.sk.includes(k)) && s.lb === 'Ewige Nacht', 'alter Stand hat noch Licht ' + s.sk);
    await ev(page, '__R.texts.clear&&__R.texts.clear();run(onStep);0'); await ruhe(page); soll(!/What remains is the moon/.test(await t()), 'Tausch doppelt erzählt');
  }),
  // Kaela wird bei Nyra Mondritterin, Cassian geht, Nox bleibt; danach zurück zum Orden
  'mond-en-kaela': () => lauf({ name: 'mond-en-kaela', lang: 'en', fem: 1 }, async (page, soll) => {
    await ev(page, start(FQ3)); let s = await stand(page); soll(s.bund === null && /Sun Knight/.test(s.zeile), 'Anfang nicht im Orden: ' + s.zeile);
    await ev(page, HQ); await rede(page, 'glashalle', 'ignacius', [['Join|Equip', 0]]); s = await stand(page);
    soll(s.bund === 'daemmerung' && /Moon Knight/.test(s.zeile), 'nicht beigetreten ' + JSON.stringify(s));
    soll(s.k.w === 'mondsichelklinge' && s.k.a === 'mondharnisch' && s.k.h === 'mondhelm' && s.w.h === 'mondstirn' && s.w && s.w.w === 'mondkrallen' && s.w.a === 'nachtharnisch', 'Ausrüstung ' + JSON.stringify([s.k, s.w]));
    soll(s.party.includes('wolf') && s.away.includes('cassian'), 'Gruppe ' + s.party);
    soll(LICHT.every(k => !s.sk.includes(k)) && ['schattenhieb', 'mondtau', 'schattenflut', 'mondspeer', 'schwarzmond', 'analyse'].every(k => s.sk.includes(k)) && s.lb === 'Ewige Nacht', 'Licht nicht ersetzt ' + s.sk + ' ' + s.lb);
    soll(await ev(page, "(()=>{const m=S.party[0];m.wolfG=1;const n=lbId(m);delete m.wolfG;return n==='halbwolf'})()"), 'Wolfsgestalt hat ihre Ultimate verloren');
    const l = await kampf(page, ['nachtmantel', 'mondsichel', 'schwarzmond'], ['golem', 'golem'], 'bund-mond.png'); soll(l.includes('nutzt schwarzmond') && l.includes('nutzt mondsichel'), 'Techniken ' + l); soll(l.includes('daneben'), 'Nachtmantel ohne Wirkung ' + l);
    await ev(page, "S.flags.ruf_orden=0;0"); await rede(page, 'burg', 'benedikt', [['Return', 0], ['Keep serving', 0]]); s = await stand(page);
    soll(s.bund === null && !s.sk.includes('mondsichel') && LICHT.every(k => s.sk.includes(k)) && s.lb === (s.fem ? 'Sonnenernte' : 'Sonnenurteil'), 'Rückkehr ' + JSON.stringify(s));
    soll(await rede(page, 'burg', 'cassianW'), 'Cassian wartet nicht in der Burg'); s = await stand(page); soll(s.party.includes('cassian') && s.party.includes('wolf'), 'Cassian nicht zurück');
  }),
  'hain-de': () => lauf({ name: 'hain-de', lang: 'de' }, async (page, soll) => {
    await ev(page, start(FQ3)); await rede(page, 'burg', 'benedikt', [['Weiter dienen', 1]]); let s = await stand(page); soll(s.bund === '' && s.zeile === 'Neutral', 'Austritt ' + JSON.stringify(s));
    await ev(page, HQ); await rede(page, 'wurzelgrund', 'hedda', [['Anschließen|Anlegen', 0]]); s = await stand(page);
    soll(s.bund === 'kreis' && s.zeile.startsWith('Hainwächter ·'), 'Beitritt ' + JSON.stringify(s)); soll(LICHT.every(k => !s.sk.includes(k)) && ['rankenhieb', 'bluetenhand', 'dornensturm', 'wurzelspeer', 'waldzorn', 'wurzelheilung'].every(k => s.sk.includes(k)) && s.lb === 'Weltenbaum', 'Licht nicht ersetzt ' + s.sk + ' ' + s.lb); soll(s.k.w === 'dornenklinge' && s.k.h === 'geweihhelm' && s.w.a === 'wurzelharnisch', 'Ausrüstung');
    const l = await kampf(page, ['dornenfessel', 'rindenschild', 'wurzelheilung'], ['golem'], 'bund-hain.png'); soll(l.filter(x => x === 'gefesselt').length === 2, 'Fessel nicht genau 2 Runden ' + l);
    const l2 = await kampf(page, ['rindenschild', 'rindenschild', 'rindenschild'], ['golem', 'golem', 'golem']); soll(l2.includes('rinde fängt ab'), 'Rinde ohne Wirkung ' + l2);
    await rede(page, 'wurzelgrund', 'hedda', [['Dabei bleiben', 0]]); s = await stand(page); soll(s.bund === 'kreis', 'Bund verloren');
  }),
  // Kapitel 2: Benedikt bietet keinen Beitritt mehr an
  'orden-kap2-de': () => lauf({ name: 'orden-kap2-de', lang: 'de' }, async (page, soll) => {
    await ev(page, start(FQ3 + ',ruf_orden:5', 2)); await rede(page, 'burg', 'benedikt'); const s = await stand(page), t = await ev(page, "[...__R.texts].join('|')");
    soll(s.bund === null && !/Anschließen|anzuschließen/.test(t), 'Orden bietet noch Beitritt an');
  }),
  // Alter Spielstand mit Bund, aber ohne Titel und Ausrüstung: wird beim ersten Schritt nachgereicht
  'alt-kreis-de': () => lauf({ name: 'alt-kreis-de', lang: 'de' }, async (page, soll) => {
    await ev(page, start(FQ3 + ",bund:'kreis'")); await ev(page, "S=fixState(JSON.parse(JSON.stringify(S)));__R.vorgabe=[['Anlegen',0]];run(onStep);0"); await ruhe(page); let s = await stand(page);
    soll(s.k.a === 'rindenpanzer' && s.k.h === 'geweihhelm' && s.w.h === 'geweihstirn' && s.w.w === 'dornenkrallen', 'nicht nachgereicht ' + JSON.stringify([s.k, s.w]));
    await ev(page, 'run(onStep);0'); await ruhe(page); soll(await ev(page, "(S.gear.rindenpanzer||0)===0"), 'doppelt vergeben');
  }),
  'alt-orden-de': () => lauf({ name: 'alt-orden-de', lang: 'de' }, async (page, soll) => {
    await ev(page, start(FQ3 + ",bund:'orden'")); await ev(page, "S=fixState(JSON.parse(JSON.stringify(S)));run(onStep);0"); await ruhe(page); const s = await stand(page);
    soll(s.zeile === 'Sonnenritter · Sonnenorden', 'Anzeige ' + s.zeile); soll(LICHT.every(k => s.sk.includes(k)) && s.lb === 'Sonnenurteil', 'Orden ohne Licht ' + s.sk); await page.keyboard.press('Escape'); await sleep(500); await page.screenshot({ path: path.join(OUT, 'bund-menue.png') });
  })
};
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
for (const [n, f] of Object.entries(alle)) if (!nur || nur.includes(n)) await f();
const md = ['# Test: Beitritt zu den Fraktionen', ''];
for (const e of ergebnisse) { md.push(`## ${e.ok ? '✓' : '✗'} ${e.name}`); for (const a of e.abw) md.push(`- ${a}`); md.push(''); }
md.push('## JavaScript-Fehler', ...(fehler.length ? fehler.map(x => `- ${x}`) : ['Keine.']), '', '## Deutsche Reste im Englischen', ...(deutschReste.size ? [...deutschReste].map(([t, n]) => `- (${n}) ${t}`) : ['Keine.']));
fs.writeFileSync(path.join(OUT, 'bund-bericht.md'), md.join('\n')); console.log(md.join('\n'));
await browser.close(); server.close();
process.exit(ergebnisse.every(e => e.ok) && !fehler.length ? 0 : 1);
