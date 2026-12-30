// Test für die Inseln vor der Möwenbucht (js/inselbild.js, js/inselgegner.js, js/inseln.js): Auftrag, Überfahrt, Glockenrätsel, Nebenaufgaben, Entscheidung, Folgen, nach dem Siegelfall, Abspann
// Aufruf (im Ordner tests):  node inseln-test.mjs   (--bild macht Bilder, --nur=stumm-de, --sichtbar)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'inseln'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Möwenholm', 'Glockenholm', 'Nebelholm', 'Klabauter', 'Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia', 'Tomek', 'Mila', 'Hanne', 'Tobi', 'Linhart', 'Jorin', 'Rieke', 'Gottlieb', 'Lotte', 'Bertram', 'Grete', 'Hilde', 'Harm', 'Wenzel', 'Korbin', 'Mara', 'Morgensang', 'Ansgar', 'Theda', 'Oda', 'Isaura', 'Morgenstein', 'Philippa', 'Lindenfels', 'Rabenau', 'Rosenau', 'Goldacker', 'Hohenlicht', 'Leopold', 'Konstanze', 'Ottmar', 'Leberecht', 'Florin', 'Burga', 'Rautgard', 'Bertha', 'Alois', 'Eusebius', 'Adelheid', 'Ferdinand', 'Momme', 'Marga', 'Ambros', 'Swantje', 'Adelgund', 'Hieronymus', 'Minna', 'Hedwig', 'Tilo', 'Marlis', 'Enna', 'Irmi'];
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
  S.map='stadt';placePlayer(19,5);S.dir=0;S.clk=20;save();return 0})()`;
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
const bild = async (s, f, n) => { if (ARG.bild) { await sleep(700); await shot(s.page, `${f.name}-${n}`); } };
const ziel = (page, k) => ev(page, `(()=>{const x=goalTeile().side.find(x=>x.k==='${k}');return x?(__R.texts.add(gT(x.t)),x.z?x.z.map+':'+(x.z.id||''):'ohne'):''})()`);
const soll = (abw, was, ist, s) => { if (String(ist) !== String(s)) abw.push(`${was}: ${ist} statt ${s}`); };

const wahlen = (f) => [['befreien|free the knights', 0], ['hinausfahren|boat out', 0], ['Nacht über|through the night', 0], ['Was sagt Kaela?|does Kaela? say', f.luege ? 1 : 0], ['Flut|flood', 0], ['Was tut Kaela?|does Kaela? do', f.kampflied ? 1 : 0], ['Harms wartet|Harms is waiting', f.boese ? 0 : 1], ['Fisch ausmalen|fourth fish', 0], ['anlegen|equip', 0]];
// Die ganze Geschichte. f.boese: Harms den Weg zeigen, f.boot: Entscheidung aus Kapitel 2, f.weg: nach dem Siegelfall
async function ganz(f) {
  const s = await start(f), { page, abw } = s, W = wahlen(f), r = id => rede(s, id, W), z = async (w, k = 'inz') => soll(abw, 'Ziel ' + k, await ziel(page, k), w);
  if (f.fem) await ev(page, "S.fem=1;S.party[0].n='Kaela';0");
  await ev(page, `S.flags.boot=${f.boot};window.__G=[];battle=async(ids,o)=>{__G.push(ids.join());__R.texts.add(gT(o.intro));return'win'};0`);
  if (!f.weg) { await geh(page, 'stadt', 16, 8); await r('inwerber'); await r('inwerber'); await z('bucht:inharms'); await bild(s, f, '01-werber'); }
  await geh(page, 'bucht', 18, 4); await bild(s, f, '02-harms');
  if (!f.weg) { await r('inboot'); soll(abw, 'Boot zu früh', await ev(page, 'S.map'), 'bucht'); await rede(s, 'inharms', [['befreien|free the knights', 1]]); soll(abw, 'Absage', await flag(page, 'inA'), undefined); await r('inharms'); await r('inharms'); await z('bucht:inboot'); }
  await rede(s, 'inboot', W); soll(abw, 'Karte', await ev(page, 'S.map'), 'inselmeer'); soll(abw, 'inA', await flag(page, 'inA'), 1); await bild(s, f, '03-see');
  await z('moewenholm:injesper'); await r('inzu'); for (const t of ['inT1', 'inT2', 'inT3', 'inT4', 'inB1', 'inB2']) await r(t);
  // Möwenholm
  await geh(page, 'moewenholm', 13, 12); await bild(s, f, '04-moewenholm'); await r('injesper');
  if (!f.weg) { await z('moewenholm:inkutter2114'); await r('injesper'); await r('inkutter2114'); await z('moewenholm:injesper'); await r('injesper'); soll(abw, 'Tangritter', await ev(page, '__G.join("|")'), 'tangritter,tangritter'); await z('glockenholm:inglocke'); }
  else { await r('inkutter2114'); await z('nebelholm:inilsabe'); }
  soll(abw, 'inJ', await flag(page, 'inJ'), 2); await z('moewenholm:injesper', 'inwa'); await r('intopf'); await r('inzelt1'); await r('injesper'); soll(abw, 'inWa', await flag(page, 'inWa'), f.luege ? 2 : 1); soll(abw, 'Knoten', await ev(page, "S.gear.inknoten!==undefined"), true); await r('injesper');
  // Glockenholm
  await geh(page, 'glockenholm', 9, 12); await bild(s, f, '05-ebbe'); await r('inglocke'); soll(abw, 'Flut ohne Schlüssel', await flag(page, 'inFlut'), undefined);
  for (const id of ['inh212', 'inh319', 'inh418', 'inh525', 'inki20']) await r(id); if (!f.weg) await z('glockenholm:inkeller12');
  await r('inkeller12'); await r('inkeller12'); await r('inglocke'); soll(abw, 'Flut', await flag(page, 'inFlut'), 1); await bild(s, f, '06-flut'); if (!f.weg) await z('glockenholm:inturmluke');
  await r('inturmluke'); soll(abw, 'inBuch', await flag(page, 'inBuch'), 2); await r('inturmluke'); await r('inmalerluke'); soll(abw, 'inFa', await flag(page, 'inFa'), 1);
  await rede(s, 'invorsaenger', [['Was tut Kaela?|does Kaela? do', 2]]); await z('glockenholm:invorsaenger', 'inlied'); await r('invorsaenger'); soll(abw, 'inLied', await flag(page, 'inLied'), f.kampflied ? 2 : 3); soll(abw, 'Perle', await ev(page, "S.gear.introddel!==undefined"), true); await r('invorsaenger'); await geh(page, 'glockenholm', 7, 10); await r('inglocke'); soll(abw, 'Ebbe', await flag(page, 'inFlut'), 0);
  // Nebelholm
  await z('nebelholm:inilsabe'); await geh(page, 'nebelholm', 2, 11); await bild(s, f, '07-nebelholm');
  for (const id of ['inboie', 'intede', 'intede', 'ingeske', 'innetz', 'intisch', 'inhuette1', 'inleut1', 'inleut2', 'inleut3', ...(f.boot === 1 ? ['inbett0'] : ['inole', 'intilda', 'infenja'])]) await r(id);
  await geh(page, 'nebelholm', 14, 10); await r('inbrett'); if (f.boot === 1) { await z('bucht:' + 'inkreuzb', 'inblau'); } else soll(abw, 'inBlau', await flag(page, 'inBlau'), 9);
  await r('inilsabe'); await r('inilsabe'); soll(abw, 'inI', await flag(page, 'inI'), 1); await bild(s, f, '08-ilsabe'); await z('nebelholm:'); await ev(page, 'window.__g=S.gold;0');
  // Zum Steg hinaus: dort wartet Harms
  await ev(page, wahl(W)); await ev(page, "placePlayer(1,11);0"); await page.keyboard.down('ArrowLeft'); await sleep(900); await page.keyboard.up('ArrowLeft');
  if (!await warteAuf(page, `S.flags.inE&&${ruhig}||(__bot(),false)`, 60000)) abw.push('Entscheidung endet nicht'); await frei(page);
  soll(abw, 'inE', await flag(page, 'inE'), f.boese ? 1 : 2); soll(abw, 'inJe', await flag(page, 'inJe'), f.boese ? 2 : 1); soll(abw, 'Boss', await ev(page, '__G.at(-1)'), f.boese ? 'innebel' : 'inharms,inmatrose,inmatrose');
  soll(abw, 'Karte danach', await ev(page, 'S.map'), f.boese ? 'bucht' : 'nebelholm'); soll(abw, 'Gold', await ev(page, 'S.gold-__g'), f.boese ? 1500 : 0); soll(abw, 'Beute', await ev(page, f.boese ? "S.gear.insaebel!==undefined&&S.gear.inorden!==undefined" : "S.gear.inglocke!==undefined"), true); await bild(s, f, '09-danach');
  if (f.boot === 1) { await geh(page, 'bucht', 6, 15); await r('inkreuzb'); soll(abw, 'inBlau', await flag(page, 'inBlau'), 9); await r('inkreuzb'); await bild(s, f, '10-kreuz'); }
  await z('', 'inz'); await z('', 'inblau'); await z('', 'inwa');
  const nach = async () => { if (f.boese) { await geh(page, 'bucht', 18, 4); await r('injesper'); await geh(page, 'nebelholm', 14, 10); await bild(s, f, '11-leer'); for (const id of ['inkr2', 'innetz', 'intisch', 'inhuette0']) await r(id); await geh(page, 'moewenholm', 13, 12); await r('intopf'); }
    else { await geh(page, 'nebelholm', 14, 10); for (const id of ['injesper', 'inilsabe', 'intede', 'ingeske', 'inboie', 'innetz', 'inbrett']) await r(id); await geh(page, 'inselmeer', 19, 13); await bild(s, f, '11-grund'); await r('ingrund'); } };
  await nach(); if (!f.weg) { await ev(page, "S.seal=false;S.chap=4;Object.assign(S.flags,{route:1,endB:1,stadtR:1,auEnde:1,au:7,auW:'o',k6End:1,k6:7,k7End:1,k7:6,livGrab:1,turmTop:1});0"); await nach(); }
  soll(abw, 'Heimweg', await ev(page, "MAPS.inselmeer.exits[0].to"), 'bucht');
  soll(abw, 'Tafeln', await ev(page, "absTafeln('urteil').filter(t=>t.n==='Nebelholm').length+','+absTafeln('licht').filter(t=>t.n==='Nebelholm').length"), '1,0');
  await ev(page, "for(const e of TB)if(/^in[a-z]/.test(e.k)&&['injesper','innebel','inweg1','inweg2','inlied','inblau'].includes(e.k)){__R.texts.add(gT(e.n));__R.texts.add(gT(e.t[0]));if(e.r)__R.texts.add(gT(e.r))}for(const k in IN_ABS)__R.texts.add(gT(IN_ABS[k].t[0]));for(const k in SZ)if(/^in[A-Z]/.test(k))for(const z of SZ[k]){__R.texts.add(gT(z[1]));z[0]&&z[0]!=='K'&&__R.texts.add(gT(z[0]))}for(const k of['klabauter','wrackkrebs','galionsgeist','nebelqualle','tangritter','innebel','inharms','inmatrose','invorsaenger']){const e=EN[k];for(const t of[e.n,e.tn,...e.lines,...LORE[k],...(PHASE[k]||[]),...(BOSSRUF[k]||[])])__R.texts.add(gT(t))}0");
  await ende(f, s);
}
// Rudern mit den Tasten, Strömung, Kämpfe auf See, Speichern im Boot, wann das Boot da ist
async function rudern(f) {
  const s = await start(f), { page, abw } = s;
  await ev(page, "window.__G=[];battle=async(ids,o)=>{__G.push(ids.join()+':'+(o&&o.ort||''));__R.texts.add(gT(o&&o.intro||''));return'win'};S.flags.inA=1;S.flags.inSee=1;0");
  const druck = async (t, bed, ms) => { await page.keyboard.down(t); const ok = await warteAuf(page, bed, ms); await page.keyboard.up(t); return ok; };
  await geh(page, 'inselmeer', 5, 13); if (!await druck('ArrowLeft', "S.map==='bucht'", 8000)) abw.push('kein Weg zurück in die Bucht'); await sleep(300); await frei(page); soll(abw, 'Steg', await ev(page, "S.y===4&&S.x>19"), true);
  // Strömung trägt nach Süden bis in ruhiges Wasser
  await geh(page, 'inselmeer', 9, 12); await druck('ArrowRight', "S.x===10", 3000); if (!await warteAuf(page, 'S.y>16&&!P.moving', 12000)) abw.push('Strömung trägt nicht: ' + await ev(page, "S.x+','+S.y")); await bild(s, f, 'stroemung');
  await geh(page, 'inselmeer', 12, 11); if (!await druck('ArrowUp', "S.map==='moewenholm'", 6000)) abw.push('Möwenholm nicht erreicht'); await sleep(300); await frei(page);
  await ev(page, "S.flags.inFlut=1;S.flags.inGl=1;0"); await geh(page, 'glockenholm', 9, 12); await druck('ArrowRight', 'S.x>11', 5000); soll(abw, 'im Boot bei Flut', await ev(page, 'inImBoot()'), true);
  // Strömungen führen nirgends im Kreis
  soll(abw, 'Kreisel', await ev(page, "(()=>{const R=IN_ROWS.inselmeer,b=[];for(let y=0;y<R.length;y++)for(let x=0;x<36;x++){let a=x,c=y,n=0;while(IN_STROM[R[c]?.[a]]&&n++<200){const d=DV[IN_STROM[R[c][a]]];const u=a+d[0],v=c+d[1];if(!R[v]||!R[v][u]||SOLID.has(R[v][u]))break;a=u;c=v}if(n>=200)b.push(x+','+y)}return b.join(' ')})()"), '');
  await ev(page, "S.map='inselmeer';placePlayer(8,14);window.__z=Math.random;0"); for (let i = 0; i < 40 && !await ev(page, '__G.length'); i++) { await ev(page, "Math.random=()=>.01;S.inS=20;run(onStep);0"); await sleep(60); } await ev(page, 'Math.random=__z;0'); await frei(page); if (!/:inmeer$/.test(await ev(page, '__G[0]||""'))) abw.push('kein Kampf im Boot: ' + await ev(page, '__G.join()'));
  await ev(page, 'save();0'); const laden = async () => { await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(300); } await warteAuf(page, '!!S', 5000); await frei(page); }; await laden();
  // wann etwas da ist
  const da = async (c, id) => ev(page, `(()=>{S.map='bucht';${c};return ents().some(e=>e.id==='${id}')})()`);
  soll(abw, 'geladen', await ev(page, "S&&S.map"), 'inselmeer');
  soll(abw, 'Kap. 2', await da('S.flags.inA=0;S.chap=2', 'inharms'), false); soll(abw, 'Kap. 3', await da('S.chap=3', 'inharms'), true); soll(abw, 'ohne Hauke', await da('S.flags.hauke=0', 'inboot'), false); soll(abw, 'Rückblende', await da('S.flags.hauke=1;S.rb=1', 'inboot'), false); soll(abw, 'Finale', await da('S.rb=0;S.flags.endB=1', 'inharms'), false); soll(abw, 'Weg', await da('S.flags.route=1;S.seal=false', 'inboot'), true); soll(abw, 'Weg Harms', await da('0', 'inharms'), false);
  // Alter Spielstand von früher, der die Inseln noch nicht kennt
  await ev(page, `localStorage.clear();localStorage.setItem('sonnensiegel-v1',${JSON.stringify(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'))});0`); await laden();
  soll(abw, 'alter Stand', await ev(page, "[!!S,Object.keys(S.flags).some(k=>/^in[A-Z]/.test(k))].join()"), 'true,false'); await ev(page, "S.chap=3;S.flags.hauke=1;0"); await geh(page, 'bucht', 18, 4); await rede(s, 'inharms', [['befreien|free the knights', 0]]); await rede(s, 'inboot', [['hinausfahren|boat out', 0]]); soll(abw, 'alter Stand im Boot', await ev(page, 'S.map'), 'inselmeer');
  await ende(f, s);
}
// Echte Kämpfe gegen die drei Bosse und eine Runde gegen jeden neuen Gegner
async function kaempfe(f) {
  const s = await start(f), { page, abw } = s;
  await ev(page, `for(const m of S.party){m.lv=${f.lv || 30};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0`);
  for (const [m, x, y, e, o, ohne] of f.liste) {
    await ev(page, `S.seal=${!ohne};S.map='${m}';placePlayer(${x},${y});for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}window.__e=null;run(async()=>{window.__e=await battle(${JSON.stringify(e)},${JSON.stringify(o)})});0`);
    await sleep(ARG.bild ? 5500 : 300); await bild(s, f, e[0]);
    if (!await warteAuf(page, `__e||(__bot(),false)`, 150000)) abw.push(e.join() + ': Kampf endet nicht'); else soll(abw, e.join(), await ev(page, '__e'), 'win'); await frei(page); }
  await ende(f, s);
}
const D = { ort: 'indeck', boss: 1, noFlee: 1 };
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const q = [
  [ganz, { name: 'stumm-de', lang: 'de', boot: 2 }], [ganz, { name: 'zeigen-en-kaela', lang: 'en', fem: 1, boot: 1, boese: 1, luege: 1 }], [ganz, { name: 'stumm-en', lang: 'en', boot: 1, luege: 1, kampflied: 1 }], [ganz, { name: 'zeigen-de', lang: 'de', boot: 2, boese: 1 }],
  [ganz, { name: 'weg-de', lang: 'de', weg: 1, boot: 1 }], [ganz, { name: 'weg-en', lang: 'en', weg: 1, boot: 2 }], [rudern, { name: 'rudern', lang: 'de' }],
  [kaempfe, { name: 'kampf-ilsabe', lang: 'en', lv: 45, liste: [['inselmeer', 25, 13, ['innebel'], D]] }], [kaempfe, { name: 'kampf-harms', lang: 'en', lv: 45, liste: [['inselmeer', 25, 13, ['inharms', 'inmatrose', 'inmatrose'], D]] }],
  [kaempfe, { name: 'kampf-lied', lang: 'en', lv: 45, liste: [['glockenholm', 7, 10, ['invorsaenger'], { ort: 'inmeer', boss: 1, noFlee: 1 }]] }],
  [kaempfe, { name: 'kampf-gegner', lang: 'en', lv: 20, liste: [['inselmeer', 8, 14, ['klabauter', 'nebelqualle'], { ort: 'inmeer' }], ['glockenholm', 12, 13, ['wrackkrebs', 'galionsgeist'], {}], ['moewenholm', 13, 12, ['tangritter', 'tangritter'], { boss: 1 }], ['moewenholm', 13, 12, ['wrackkrebs', 'klabauter'], {}, 1]] }],
].filter(([, f]) => !nur || nur.includes(f.name));
await Promise.all(Array.from({ length: Number(ARG.parallel || 3) }, async () => { while (q.length) { const [fn, f] = q.shift(); try { await fn(f); } catch (e) { ergebnisse.push({ name: f.name, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', f.name, e.message); } } }));
let md = '# Test „Die Inseln“\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md + ergebnisse.map(e => `\n### Texte ${e.name}\n${e.texte.map(t => '- ' + t).join('\n')}\n`).join(''));
console.log(md.slice(0, 6000));
await browser.close(); server.close();
process.exitCode = fehler.length || deutschReste.size || ergebnisse.some(e => e.abw.length) ? 1 : 0;
