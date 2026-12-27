// Test für die Hauptsitze, die eigenen Hauptziele und die beiden neuen Enden (js/hauptsitz.js, js/hauptziel.js)
// Aufruf (im Ordner tests):  node hauptsitz-test.mjs   (Optionen: --nur=name1,name2)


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
const start = (f, chap = 3) => `(()=>{Object.assign(S.flags,{auSkip:1,intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,stadt:1,benedikt:1,hedda:1,kreisHilfe:1,kdaem:1,nyra:1,ttDone:1,ruf_orden:1,ruf_kreis:2,kontakt_daemmerung:2,${f}});
  S.chap=${chap};S.seal=true;S.gold=800;S.items.trank=20;for(const id of ['wolf','cassian','lyra'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=20;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}save();return 1})()`;
const FQ3 = "fq_o1:3,fq_o2:3,fq_o3:3,fq_k1:3,fq_k2:3,fq_k3:3,fq_d1:3,fq_d2:3,fq_d3:3";
const stand = page => ev(page, "JSON.stringify({bund:S.flags.bund===undefined?null:S.flags.bund,zeile:bundZeile(S),party:S.party.map(m=>m.id),away:Object.keys(S.away||{}),k:S.party[0].eq,w:(S.party.find(m=>m.id==='wolf')||{}).eq,sk:skillsOf(S.party[0]),ruf:[ruf('ruf_orden'),ruf('ruf_kreis'),ruf('kontakt_daemmerung')]})").then(JSON.parse);
async function ruhe(page) { let n = 0; const t0 = Date.now(); while (n < 4 && Date.now() - t0 < 120000) { if (await ev(page, frei).catch(() => false)) n++; else { n = 0; await ev(page, '__bot()').catch(() => 0); } await sleep(40); } }
async function lauf(f, tun) {
  log('Start', f.name); const { ctx, page } = await seite(f); const abw = [], soll = (ok, t) => { if (!ok) abw.push(t); };
  try { await tun(page, soll); } catch (e) { abw.push('Abbruch: ' + e.message.slice(0, 300)); }
  const R = await ev(page, '[...__R.texts]'); if (f.lang === 'en') for (const t of R) if (deutsch(t)) deutschReste.set(t, f.name);
  ergebnisse.push({ name: f.name, ok: !abw.length, abw, texte: R.slice(0, 80) }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

const F = (page, c) => ev(page, '(()=>{const f=S.flags;return ' + c + '})()');
const LAGE = ",hauke:1,gunnar:1,bertold:1,wald:1,gs1:1,gs2:1,gs3:1,hexe:1,ch3:1";
const ZIEL = page => ev(page, "({t:(goalPoint()||{}).t||'',h:goalHTML()})");
// Eine Szene anstoßen, bis Ruhe ist oder die Endkarte steht
async function spiele(page, code, vorgabe = [], ms = 240000) {
  await ev(page, "(()=>{__R.vorgabe=" + JSON.stringify(vorgabe) + ";GPc=null;run(async()=>{" + code + "});return 1})()"); await sleep(120);
  const t0 = Date.now(); let ruhig = 0;
  while (Date.now() - t0 < ms) {
    if (await ev(page, "mode==='end'").catch(() => false)) return 'ende';
    if (await ev(page, frei).catch(() => false)) { if (++ruhig >= 5) return 'ruhe'; await sleep(70); continue; }
    ruhig = 0; const r = await ev(page, '__bot()').catch(() => 'fehler'); await sleep(r === 'warten' ? 60 : 25);
  }
  return 'hängt';
}
const stark = "for(const m of S.party){m.lv=26;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp;delete m.sts}";
const enden = page => ev(page, "(JSON.parse(localStorage.getItem('sunseal-meta')||'{}').ends||[]).join()");
// Jeden Bewohner zweimal ansprechen
async function bewohner(page, map, soll) {
  const L = await ev(page, "(()=>{S.map='" + map + "';return ents().filter(e=>e.talk&&e.look&&!['hedda','ignacius','nyra'].includes(e.id)&&!/hssied/.test(e.id)).map(e=>e.id)})()");
  soll(L.length >= 6, map + ': nur ' + L.length + ' Bewohner');
  for (const id of [...L, ...L]) soll(await rede(page, map, id), map + '/' + id + ' fehlt');
}
// Burg und Hauptstadt reagieren auf das Ritual
const reaktion = async (page, soll, w) => { for (const [m, i] of await ev(page, "Object.keys(HS_REDEN).flatMap(m=>Object.keys(HS_REDEN[m]).filter(i=>HS_REDEN[m][i]['" + w + "']).map(i=>[m,i]))")) { soll(await rede(page, m, i), m + '/' + i + ' fehlt'); soll(await ev(page, "!!S.hs['hsr_" + m + "_" + i + "_" + w + "']"), m + '/' + i + ' reagiert nicht'); } };
const bisHoehle = async (page, soll, w) => {
  soll(await F(page, "f.hsKlamm==='" + w + "'&&ch3Open()"), 'Klamm nicht offen');
  await ev(page, "S.flags.klamm=1;S.flags.stein=1;0");
  const g = await ZIEL(page); soll(/Höhle|cave/i.test(g.h), 'Zieltext Höhle: ' + g.h.slice(0, 200));
  await ev(page, stark + ";0"); await spiele(page, "S.map='hoehle';placePlayer(17,11);await onEnter()");
};
const alle = {
  // Alter Kreis: Kapitel 2 kein Beitritt, dann Einladung, Beitritt, drei Steine, Benedikt, Ende „Der Hain“
  kreis: () => lauf({ name: 'kreis', lang: 'en', fem: 1 }, async (page, soll) => {
    await ev(page, start(FQ3, 2)); await rede(page, 'garten', 'hedda', [['Join', 0]]);
    soll(await F(page, "f.bund===undefined&&!f.hs_kreis&&f.hsW_kreis"), 'Beitritt schon in Kapitel 2');
    await ev(page, start(FQ3 + LAGE, 3)); let g = await ZIEL(page); soll(/The Old Circle trusts you/.test(g.h) && /The Last Dusk trusts you/.test(g.h), 'Hinweis auf Einladung fehlt');
    await rede(page, 'garten', 'hedda'); soll(await F(page, "f.hs_kreis&&f.bund===undefined"), 'keine Einladung');
    soll(await ev(page, "S.map='feld',S.flags.hk=0,GPc=null,true"), '');
    await rede(page, 'wald', 'hstor', [['Descend', 0]]); soll(await ev(page, "S.map==='wurzelgrund'&&!!S.flags.hsDa_k"), 'nicht im Wurzelgrund');
    await sleep(300); await page.screenshot({ path: path.join(OUT, 'hauptsitz-wurzelgrund.png') });
    await rede(page, 'wurzelgrund', 'hedda', [['Not now', 0]]); soll(await F(page, "f.bund==='kreis'&&f.hk===1"), 'Beitritt oder Auftrag fehlt');
    soll(!await ev(page, "(()=>{S.map='garten';return ents().some(e=>e.id==='hedda')})()"), 'Hedda steht doppelt');
    await bewohner(page, 'wurzelgrund', soll);
    g = await ZIEL(page); soll(/0\/3/.test(g.h) && /Stein/.test(g.t), 'Zieltext: ' + g.t);
    // ohne Bericht bei Aurelian ins Archiv
    await rede(page, 'stadt', 'bischof', [['Descend|Go down|Hinab|Later', 0]]); soll(await ev(page, "S.map==='archiv'"), 'nicht ins Archiv gelassen');
    await rede(page, 'archiv', 'hkS1'); soll(!await F(page, 'f.hkS1'), 'Stein trotz Archivar');
    await ev(page, "S.flags.archivar=S.flags.koloss=S.flags.kgate=S.flags.minenwyrm=1;0");
    for (const [m, i] of [['archiv', 'hkS1'], ['kerker', 'hkS2'], ['mine', 'hkS3']]) soll(await rede(page, m, i), i + ' fehlt');
    soll(!await ev(page, 'ch3Open()'), 'Klamm zu früh offen'); const r0 = await ev(page, 'rissRaw()');
    await rede(page, 'wurzelgrund', 'hedda'); soll(await ev(page, 'S.seal===true&&rissRaw()===' + (r0 + 1)), 'Riss durch das Ritual fehlt');
    await bewohner(page, 'wurzelgrund', soll); await reaktion(page, soll, 'k'); await bisHoehle(page, soll, 'k');
    await rede(page, 'wurzelgrund', 'hedda'); soll(await F(page, "f.bund==='kreis'"), 'Bund in der Klamm verloren');
    await spiele(page, "S.map='hoehle';placePlayer(17,12);await trig(17,12)"); soll(await F(page, "f.endB===1&&f.final===1&&f.hsFin==='k'&&!S.seal"), 'Siegel nicht abgenommen');
    for (const id of ['lyra', 'mila', 'tomek', 'hanne']) soll(await rede(page, 'hoehle', id), id + ' fehlt');
    await bewohner(page, 'wurzelgrund', soll);
    const e = await spiele(page, "S.map='hoehle';placePlayer(11,0);await hoehleExit()", [['Back to Rootdeep', 0]]); soll(e === 'ende' && await enden(page) === 'hain', 'Ende: ' + e + ' ' + await enden(page));
    await page.screenshot({ path: path.join(OUT, 'hauptsitz-hain.png') });
    soll(!await ev(page, "[...__R.texts].some(x=>/undefined|\\{[^}]*\\|/.test(x))"), 'kaputter Text');
  }),
  // Letzte Dämmerung: Ritual vollendet, Ende „Die Nacht“
  nacht: () => lauf({ name: 'nacht', lang: 'en', fem: 1 }, async (page, soll) => { await nachtBis(page, soll);
    const e = await spiele(page, "placePlayer(17,12);await trig(17,12)", [['Break the ritual', 1]]); soll(e === 'ende' && await enden(page) === 'nacht', 'Ende: ' + e);
    soll(await ev(page, "[...__R.texts].some(x=>x.includes('Three pairs of shoes'))"), 'falsche Fassung'); }),
  // Ritual gebrochen, zu wenig Risse: die Nacht bleibt trotzdem
  nachtB: () => lauf({ name: 'nachtB', lang: 'de' }, async (page, soll) => { await nachtBis(page, soll);
    const e = await spiele(page, "placePlayer(17,12);await trig(17,12)", [['Das Ritual brechen', 0]]); soll(e === 'ende' && await enden(page) === 'laterne', 'Ende: ' + e);
    soll(await ev(page, "[...__R.texts].some(x=>x.includes('Holzvogel mit gebrochenem'))"), 'falsche Fassung'); await page.screenshot({ path: path.join(OUT, 'hauptsitz-nacht.png') }); }),
  // Ritual gebrochen, genug Risse: Siegel ab, weiter nach Aurenhall
  nachtW: () => lauf({ name: 'nachtW', lang: 'en' }, async (page, soll) => { await nachtBis(page, soll);
    await ev(page, "S.riss=Object.keys(RISS_K).slice(0,40);S.rissMax=99;0"); soll(await ev(page, 'riss()>=RISS_N'), 'Risse reichen im Test nicht');
    await spiele(page, "placePlayer(17,12);await trig(17,12)", [['Break the ritual', 0]]); soll(await F(page, "f.endB===1&&f.hsIgn===1&&!S.seal"), 'Siegel nicht abgenommen');
    soll(!await ev(page, "S.map='feld',S.clk=20,isNight()"), 'Nacht bleibt trotz gebrochenem Ritual');
    await spiele(page, "S.map='hoehle';placePlayer(11,0);await hoehleExit()", [['Aurenhall', 1]]); soll(await F(page, "f.route===1&&S.map==='feld'"), 'Weg nach Aurenhall fehlt');
    soll(await rede(page, 'glashalle', 'nyra'), 'Nyra fehlt'); soll(!await ev(page, "ents().some(e=>e.id==='ignacius')"), 'Imperia lebt noch'); const g = await ZIEL(page); soll(/Grave|Barrow/i.test(g.t + g.h), 'Ziel danach: ' + g.t); }),
  // Orden: alles wie vorher
  orden: () => lauf({ name: 'orden', lang: 'de' }, async (page, soll) => {
    await ev(page, start(FQ3 + LAGE, 3)); soll(await ev(page, "hsWeg()===''&&!ch3Open()"), 'Orden: Klamm offen'); let g = await ZIEL(page); soll(/Aurelian/.test(g.h) && /Bericht/.test(g.t), 'Orden: Ziel ' + g.t);
    await ev(page, "S.flags.bericht3=S.flags.archiv=S.flags.koloss=S.flags.mineLeute=S.flags.mineLied=S.flags.minenwyrm=S.flags.turm5=1;S.tmax=6;S.flags.klamm=S.flags.stein=1;" + stark + "0");
    await rede(page, 'burg', 'benedikt', [['Weiter dienen', 0]]); await spiele(page, "S.map='hoehle';placePlayer(17,11);await onEnter();placePlayer(17,12);await trig(17,12)");
    soll(await F(page, 'f.lichtWeg===1&&!f.hsFin'), 'Orden: altes Finale fehlt'); soll(!await ev(page, "[...__R.texts].some(x=>/Hedda schickt mich|Imperia/.test(x))"), 'Orden: fremde Szene'); }),
  // Echter alter Spielstand, schon beigetreten: einmal vor der Klamm, einmal mitten darin
  alt: () => lauf({ name: 'alt', lang: 'de', fem: 1 }, async (page, soll) => {
    const st = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
    const lade = b => "(()=>{let o=" + st + ";if(o.state)o=o.state;S=fixState(o);S.fem=1;S.flags.bund='" + b + "';S.flags['titel_" + b + "']=1;S.flags.hexe=S.flags.ch3=S.flags.auSkip=1;S.chap=3;S.flags.ruf_kreis=3;S.flags.kontakt_daemmerung=3;for(const k of ['klamm','stein','hoehle','final','endB','route'])delete S.flags[k];mode='walk';S.map='feld';placePlayer(15,8);return 1})()";
    for (const [b, id, ort] of [['kreis', 'hedda', 'wurzelgrund'], ['daemmerung', 'ignacius', 'glashalle']]) {
      await ev(page, lade(b)); await spiele(page, 'await onStep()'); soll(await F(page, "f.bund==='" + b + "'&&f.hs_" + b + "===1"), b + ': alter Stand nicht eingeladen');
      soll(await rede(page, ort, id, [['Dabei bleiben', 0]]), id + ' fehlt'); soll(await F(page, b === 'kreis' ? 'f.hk===1' : 'f.hd===1'), b + ': Aufgabe fehlt');
      soll(await ev(page, "(()=>{const a=fixState(JSON.parse(JSON.stringify(S)));return !!a.flags.hs_" + b + "})()"), 'Stand nicht gespeichert');
      await ev(page, lade(b)); await ev(page, "S.flags.klamm=1;0"); soll(await ev(page, "hsWeg()===''&&ch3Open()"), b + ': Stand in der Klamm auf falschem Weg'); await rede(page, ort, id); soll(await F(page, "f.bund==='" + b + "'"), b + ': Bund verloren'); } }),
};
async function nachtBis(page, soll) {
  const en = await ev(page, 'isEN()');
  await ev(page, start(FQ3 + LAGE, 3)); await rede(page, 'kessel', 'nyra'); soll(await F(page, "f.hs_daemmerung&&f.bund===undefined"), 'keine Einladung');
  await rede(page, 'kessel', 'hstreppe', [[en ? 'Descend' : 'Hinabsteigen', 0]]); soll(await ev(page, "S.map==='glashalle'&&!!S.flags.hsDa_d"), 'nicht in der Halle');
  await rede(page, 'glashalle', 'ignacius', [[en ? 'Not now' : 'Nicht jetzt', 0]]); soll(await F(page, "f.bund==='daemmerung'&&f.hd===1"), 'Beitritt oder Auftrag fehlt');
  soll(!await ev(page, "(()=>{S.map='kessel';return ents().some(e=>e.id==='nyra')})()"), 'Nyra steht doppelt');
  await bewohner(page, 'glashalle', soll); await rede(page, 'glashalle', 'hsgitter'); soll(await F(page, 'f.hsKammer===1'), 'Gitter zu');
  await rede(page, 'glashalle', 'hssied1', [[en ? 'Set them free' : 'Sie freilassen', en ? 0 : 1]]); soll(await F(page, en ? 'f.hsSiedlerFrei===1' : '!f.hsSiedlerFrei&&!f.hsKammer'), 'Siedler');
  for (const [m, i] of [['wacht', 'signal'], ['burg', 'hdF2'], ['archiv', 'hdF3']]) { await ev(page, stark + ";S.clk=20;0"); soll(await rede(page, m, i, [[en ? 'Not yet' : 'Noch nicht', 0]]), i + ' fehlt'); await rede(page, 'glashalle', 'nyra'); }
  soll(await ev(page, 'hsFeuerN()===3&&!ch3Open()'), 'Feuer nicht gelöscht'); await rede(page, 'wacht', 'rudger'); await rede(page, 'burg', 'tobi');
  await rede(page, 'glashalle', 'ignacius'); soll(await ev(page, "S.map='feld',S.clk=20,isNight()"), 'keine ewige Nacht');
  await bewohner(page, 'glashalle', soll); await rede(page, 'glashalle', 'nyra'); await reaktion(page, soll, 'd'); await bisHoehle(page, soll, 'd');
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
await Promise.all(Object.entries(alle).filter(([n]) => !nur || nur.includes(n)).map(([, f]) => f()));
const md = ['# Test: Hauptsitze und eigene Hauptziele', ''];
for (const e of ergebnisse) { md.push(`## ${e.ok ? '✓' : '✗'} ${e.name}`); for (const a of e.abw) md.push(`- ${a}`); md.push(''); }
md.push('## JavaScript-Fehler', ...(fehler.length ? [...new Set(fehler)].map(x => `- ${x}`) : ['Keine.']), '', '## Deutsche Reste im Englischen', ...(deutschReste.size ? [...deutschReste].map(([t, n]) => `- (${n}) ${t}`) : ['Keine.']));
fs.writeFileSync(path.join(OUT, 'hauptsitz-bericht.md'), md.join('\n')); console.log(md.join('\n'));
await browser.close(); server.close();
process.exit(ergebnisse.every(e => e.ok) && !fehler.length ? 0 : 1);
