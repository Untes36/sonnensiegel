// Test für das Marktviertel (js/markt.js, js/marktbild.js): Fischtisch, Markttage, „Fisch am Freitag“, Folgen nach dem Siegelfall, Abspann
// Aufruf (im Ordner tests):  node markt-test.mjs   (--bild macht Bilder, --nur=tot-de, --sichtbar)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'markt'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Veronika', 'Gottfried', 'Ludolf', 'Berthild', 'Morgenstein', 'Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia', 'Tomek', 'Mila', 'Hanne', 'Tobi', 'Linhart', 'Jorin', 'Rieke', 'Gottlieb', 'Lotte', 'Bertram', 'Grete', 'Hilde', 'Harm', 'Wenzel', 'Korbin', 'Mara', 'Morgensang', 'Ansgar', 'Theda', 'Oda', 'Isaura', 'Morgenstein', 'Philippa', 'Lindenfels', 'Rabenau', 'Rosenau', 'Goldacker', 'Hohenlicht', 'Leopold', 'Konstanze', 'Ottmar', 'Leberecht', 'Florin', 'Burga', 'Rautgard', 'Bertha', 'Alois', 'Eusebius', 'Adelheid', 'Ferdinand', 'Momme', 'Marga', 'Ambros', 'Swantje', 'Adelgund', 'Hieronymus', 'Minna', 'Hedwig', 'Tilo', 'Marlis', 'Enna', 'Irmi', 'Wendelin', 'Emmeline', 'Jakob', 'Mechthild', 'Kunigunde', 'Lukas', 'Ursel', 'Tilman', 'Apollonia', 'Prior'];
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
  S.map='stadt';placePlayer(4,6);S.dir=0;S.clk=20;save();return 0})()`;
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
const bild = async (s, f, n) => { if (ARG.bild) { await sleep(2600); await shot(s.page, `${f.name}-${n}`); } };
const ziel = (page, k) => ev(page, `(()=>{const x=goalTeile().side.find(x=>x.k==='${k}');return x?(__R.texts.add(gT(x.t)),x.z?x.z.map+':'+(x.z.id||''):'ohne'):''})()`);
const soll = (abw, was, ist, s) => { if (String(ist) !== String(s)) abw.push(`${was}: ${ist} statt ${s}`); };
// Die Aufgabe von Anfang bis Ende. f.wahl: 1 tot, 2 verreist. f.weg: erst nach dem Siegelfall. f.halb: Buch geholt, aber vor dem Siegelfall nichts gesagt
const TAG = n => `S.clk=S.clk-S.clk%DAYN;while(nachtNr()%3!==${n})S.clk+=DAYN;S.clk+=20;0`;
const FALL = "S.seal=false;S.chap=4;Object.assign(S.flags,{route:1,endB:1,stadtR:1,auEnde:1,au:7,auW:'o',k6End:1,k6:7,k7End:1,k7:6,livGrab:1,turmTop:1});0";
async function ganz(f) {
  const s = await start(f), { page, abw } = s, Z = () => ziel(page, 'mvz'), da = id => ev(page, `ents().some(e=>e.id==='${id}')`);
  if (f.fem) await ev(page, "S.fem=1;S.party[0].n='Kaela';0");
  if (!f.weg) {
    // Gewöhnlicher Tag, dann Markttag
    await ev(page, TAG(0)); soll(abw, 'Markt an falschem Tag', await da('mvludolf'), false); await ev(page, TAG(1));
    await geh(page, 'stadt', 15, 8); await bild(s, f, '01-markttag'); await geh(page, 'stadt', 4, 11); await bild(s, f, '01-kaese'); for (const id of ['mvtisch', 'mvludolf', 'mvberthild', 'mvfiedler']) soll(abw, id, await da(id), true);
    for (const id of ['mvkaese', 'mvludolf', 'mveier', 'mvberthild', 'mvfiedler', 'mvfiedler', 'mvhut']) await rede(s, id);
    await geh(page, 'kloster', 10, 8); soll(abw, 'Schatten', await ev(page, "ents().find(e=>e.id==='gottfried').shadow"), true); for (let i = 0; i < 5; i++) await rede(s, 'gottfried'); await bild(s, f, '02-schatten');
    await geh(page, 'bucht', 5, 4); await rede(s, 'mvfass'); soll(abw, 'Fass zu früh', await flag(page, 'mvQ'), undefined);
    soll(abw, 'Ziel 1', await Z(), 'stadt:veronika'); await geh(page, 'stadt', 9, 14); await bild(s, f, '03-tisch'); await rede(s, 'mvtisch'); soll(abw, 'mvQ', await flag(page, 'mvQ'), 1); await rede(s, 'veronika');
    soll(abw, 'Ziel 2', await Z(), 'bucht:mvfass'); await geh(page, 'bucht', 4, 3); await bild(s, f, '04-fass'); await rede(s, 'mvfass'); soll(abw, 'mvQ 2', await flag(page, 'mvQ'), 2); soll(abw, 'Fass weg', await da('mvfass'), false); soll(abw, 'Ziel 3', await Z(), 'stadt:veronika');
    if (!f.halb) {
      await geh(page, 'stadt', 9, 14); await ev(page, 'window.__g=S.gold;0'); await rede(s, 'veronika', [['Was sagt Kael|What does Kael', f.wahl - 1]]); soll(abw, 'Wahl', await flag(page, 'mvWahl'), f.wahl); soll(abw, 'Gold', await ev(page, 'S.gold-__g'), 250); soll(abw, 'Ziel weg', await Z(), '');
      for (const id of ['veronika', 'veronika', 'mvplatz']) await rede(s, id); await bild(s, f, '05-danach');
    }
    await geh(page, 'stadt', 9, 14);
    // Während des Aufstands ist der Markt zu, danach steht der Tisch wieder da
    await ev(page, "S.flags.au=3;S.flags.auW='o';0"); soll(abw, 'Aufstand', await da('mvtisch'), false); await Z(); soll(abw, 'nach dem Aufstand', await ev(page, "S.flags.au=7;S.flags.auEnde=1;ents().some(e=>e.id==='mvtisch')+' '+S.map+' '+!!S.rb+!!S.tt"), 'true stadt falsefalse');
    await ev(page, FALL);
  }
  await ev(page, TAG(2)); await geh(page, 'stadt', 9, 14); soll(abw, 'Wachen', await da('mvwache12'), true); await rede(s, 'mvwache12'); await bild(s, f, '06-nach-dem-siegelfall');
  soll(abw, 'Ziel 4', await Z(), 'stadt:veronika'); await geh(page, 'kloster', 10, 8); await rede(s, 'gottfried'); await rede(s, 'gottfried'); soll(abw, 'Gottfried zu früh', await flag(page, 'mvG'), undefined);
  if (f.weg) { await geh(page, 'bucht', 5, 4); await rede(s, 'mvfass'); soll(abw, 'Buch zu früh', await flag(page, 'mvBuch'), undefined); }
  await geh(page, 'stadt', 9, 14); await rede(s, 'veronika'); soll(abw, 'mvW', await flag(page, 'mvW'), 1); await rede(s, 'veronika');
  if (f.weg) { soll(abw, 'Ziel 5', await Z(), 'bucht:mvfass'); await geh(page, 'bucht', 5, 4); await rede(s, 'mvfass'); }
  soll(abw, 'mvBuch', await flag(page, 'mvBuch'), 1); soll(abw, 'Ziel 6', await Z(), 'kloster:gottfried'); await geh(page, 'kloster', 10, 8); await bild(s, f, '07-gottfried'); await rede(s, 'gottfried'); await rede(s, 'gottfried'); soll(abw, 'mvG', await flag(page, 'mvG'), 1);
  soll(abw, 'Ziel 7', await Z(), 'stadt:veronika'); await geh(page, 'stadt', 9, 14); await rede(s, 'veronika', [['anlegen|equip', 0]]); soll(abw, 'mvEnde', await flag(page, 'mvEnde'), 1); soll(abw, 'Ring', await ev(page, 'S.gear.mvgraete!==undefined'), true); soll(abw, 'Ziele übrig', await Z(), '');
  soll(abw, 'Platz leer', await da('mvplatz'), false); await rede(s, 'veronika'); await rede(s, 'veronika'); await geh(page, 'kloster', 10, 8); await rede(s, 'gottfried');
  // Freitags ist sie im Kloster
  await ev(page, TAG(1)); await sleep(200); soll(abw, 'Veronika am Teich', await da('veronika'), true); await rede(s, 'veronika'); await rede(s, 'gottfried'); await bild(s, f, '08-freitag');
  await geh(page, 'stadt', 9, 14); soll(abw, 'Veronika fort', await da('veronika'), false); await rede(s, 'mvtisch'); await bild(s, f, '09-zettel');
  soll(abw, 'Tafeln', await ev(page, `absTafeln('urteil').filter(t=>t.n==='Fisch am Freitag').length+','+absTafeln('licht').filter(t=>t.n==='Fisch am Freitag').length`), '1,0');
  await ev(page, "for(const e of TB)if(/^mv/.test(e.k)){__R.texts.add(gT(e.n));__R.texts.add(gT(e.t[0]));if(e.r)__R.texts.add(gT(e.r))}__R.texts.add(gT(MV_ABS.t[0]));for(const k in SZ)if(/^mv[A-Z]/.test(k))for(const z of SZ[k]){__R.texts.add(gT(z[1]));z[0]&&z[0]!=='K'&&__R.texts.add(gT(z[0]))}for(const t of['Marktviertel','Grätenring','Heute ist Markttag'])__R.texts.add(gT(t));0");
  await ende(f, s);
}
// Alles erreichbar, nichts versperrt: in jedem Zustand mit und ohne das Viertel verglichen
async function wege(f) {
  const s = await start(f), { page, abw } = s;
  const flut = `(m,x,y,ohne)=>{S.map=m;placePlayer(x,y);const E=ents().filter(e=>!ohne||!/^(mv|veronika|gottfried)/.test(e.id)),zu=new Set(E.map(e=>e.x+','+e.y)),M=MAPS[m],Q=[[x,y]],D=new Set([x+','+y]);while(Q.length){const[a,b]=Q.shift();for(const[i,j]of[[0,1],[1,0],[0,-1],[-1,0]]){const u=a+i,v=b+j,k=u+','+v;if(D.has(k)||!M.rows[v]||!M.rows[v][u]||SOLID.has(M.rows[v][u])||zu.has(k))continue;D.add(k);Q.push([u,v])}}
    const nah=e=>[[0,1],[1,0],[0,-1],[-1,0]].some(([i,j])=>D.has((e.x+i)+','+(e.y+j)));return{D:[...D],E:E.map(e=>[e.id,e.x,e.y,nah(e)])}}`;
  const st = { Tag: TAG(0), Markttag: TAG(1), Korb: 'S.flags.mvQ=2;S.flags.mvWahl=1;0', Glas: 'S.flags.mvWahl=2;0', Lichterfest: 'S.flags.fe=9;S.flags.feKind=1;0', FestMarkt: TAG(1), AufO: "S.flags.au=7;S.flags.auEnde=1;S.flags.auW='o';0", AufK: "S.flags.auW='k';0", AufA: "S.flags.auW='a';0", Weg: FALL, Ende: 'S.flags.mvEnde=1;0' };
  for (const [n, code] of Object.entries(st)) { await ev(page, code);
    for (const [m, x, y] of [['stadt', 13, 15], ['bucht', 1, 8], ['kloster', 10, 14]]) {
      const [mit, ohne] = JSON.parse(await ev(page, `(()=>{const F=${flut};return JSON.stringify([F('${m}',${x},${y},0),F('${m}',${x},${y},1)])})()`)), M = new Set(mit.D), neu = new Set(mit.E.map(e => e[1] + ',' + e[2]));
      const weg = ohne.D.filter(k => !M.has(k) && !neu.has(k)); if (weg.length) abw.push(`${n} ${m}: abgeschnitten ${weg.join(' ')}`);
      const vorher = new Map(ohne.E.map(e => [e[0], e[3]])); for (const [id, , , nah] of mit.E) if (!nah && (vorher.get(id) || /^(mvtisch|mvplatz|mvfass|mvwache|mvkaese|mveier|mvfiedler|gottfried)/.test(id) && !/_\d$/.test(id))) abw.push(`${n} ${m}: ${id} nicht erreichbar`);
      const feld = new Map(); for (const [id, a, b] of mit.E) { const k = a + ',' + b; if (feld.has(k) && /^(mv|veronika|gottfried)/.test(id + feld.get(k)) ) abw.push(`${n} ${m}: ${id} und ${feld.get(k)} auf ${k}`); feld.set(k, id); }
    } }
  await ende(f, s);
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const q = [[ganz, { name: 'tot-de', lang: 'de', wahl: 1 }], [ganz, { name: 'verreist-en-kaela', lang: 'en', fem: 1, wahl: 2 }], [ganz, { name: 'halb-en', lang: 'en', halb: 1 }], [ganz, { name: 'weg-de', lang: 'de', weg: 1 }], [wege, { name: 'wege-de', lang: 'de' }],
].filter(([, f]) => !nur || nur.includes(f.name));
await Promise.all(Array.from({ length: Number(ARG.parallel || 3) }, async () => { while (q.length) { const [fn, f] = q.shift(); try { await fn(f); } catch (e) { ergebnisse.push({ name: f.name, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', f.name, e.message); } } }));
let md = '# Test „Das Marktviertel“\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md + ergebnisse.map(e => `\n### Texte ${e.name}\n${e.texte.map(t => '- ' + t).join('\n')}\n`).join(''));
console.log(md.slice(0, 6000));
await browser.close(); server.close();
process.exitCode = fehler.length || deutschReste.size || ergebnisse.some(e => e.abw.length) ? 1 : 0;
