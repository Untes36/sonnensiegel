// Test für das Pfandhaus im Irrmoor (js/pfandhaus.js, hexengegner.js, hexenboss.js, hexenstory.js): Handel, drei Aufgaben, Gläubiger, Schuldbuch, Abspann, alter Spielstand
// Aufruf (im Ordner tests):  node hexenzirkel-test.mjs [--nur=brennt-de,altstand] [--bilder]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'hexenzirkel'); fs.mkdirSync(OUT, { recursive: true });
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
async function warteAuf(page, code, ms = 15000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(page, code).catch(() => false)) return true; await sleep(30); } return false; }

const fehler = [], deutschReste = new Map(), ergebnisse = [];
let STAND0 = null;
async function laden(page) {
  await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0");
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(200); } await bis(page, ruhig, 30000);
}
async function seite(f) {
  const ctx = await browser.newContext({ viewport: f.handy ? { width: 390, height: 780 } : { width: 1000, height: 800 }, serviceWorkers: 'block' });
  await ctx.addInitScript(opt => { if (sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i', '1'); localStorage.setItem('sonnensiegel-opt', JSON.stringify(opt)); localStorage.setItem('sonnensiegel-mute', '1'); },
    { lang: f.lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => fehler.push(`${f.name}: ${String(e.stack || e).slice(0, 600)}`));
  page.on('console', m => { if (m.type() === 'error') fehler.push(`${f.name}: ${m.text().slice(0, 400)}`); });
  await page.goto(URL_); await page.waitForFunction(() => window.__ev);
  await ev(page, BOT);
  // Ein neues Spiel nur einmal bis zum ersten Laufen spielen, danach lädt jede Seite diesen Stand
  await warteAuf(page, "mode==='title'&&stack.length>0");
  if (!f.stand && !STAND0) {
    for (const k of ['Enter', 'Enter', 'ArrowUp', 'Enter']) { await page.keyboard.press(k); await sleep(150); }
    const t0 = Date.now();
    while (Date.now() - t0 < 90000) { const r = await ev(page, '__bot()'); if (await ev(page, "mode==='walk'&&!!S&&!!S.flags.intro&&!stack.length&&!busy")) break; await sleep(r === 'warten' ? 60 : 25); }
    await ev(page, 'save();0'); STAND0 = await ev(page, "localStorage.getItem('sonnensiegel-v1')");
  } else {
    await ev(page, `localStorage.setItem('sonnensiegel-v1',${JSON.stringify(f.stand || STAND0)});0`); await laden(page);
  }
  if (f.fem) await ev(page, "S.fem=1;S.party[0].n='Kaela';0");
  return { ctx, page };
}
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Ortrud', 'Griet', 'Wencke', 'Tilla', 'Jorrit', 'Rosa', 'Morla', 'Hedda', 'Isaura', 'Adalbert', 'Vinzenz', 'Egmont', 'Balthas', 'Jolanda', 'Ewald', 'Quirin', 'Kunhild', 'Rufina', 'Friede', 'Linnea', 'Alrun', 'Juli', 'Kaspar', 'Lioba', 'Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Ottokar'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };


// ---------- Hilfen ----------
async function bis(page, bed, ms) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (await ev(page, bed).catch(() => false)) return 'ok';
    const r = await ev(page, '__bot()').catch(() => 'fehler');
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

const KAP = (ch, stand) => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,rHirte:1,wsignal:1,wauftrag:1,wk:1,wf1:1,wf2:1,bericht:1,kessel:1,khaus:1,kgrab:1,kbanner:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,ef1:1,ef2:1,ef3:1,ef4:1,tarek2:1,auSkip:1${ch > 2 ? ',hexe:1,ch3:1' : ''}});
  S.chap=${ch};S.seal=true;S.riss=['vogel','puppe'];
  for(const id of ['lyra','brann','ivette','wolf'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=${stand || 24};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.map='wacht';placePlayer(9,10);S.clk=20;save();return 1})()`;
// Kürzester Weg vom Eingang bis neben die Figur; stellt Kael davor
const HIN = (map, id, von) => `(()=>{S.map='${map}';placePlayer(${von});const M=MAPS.${map},es=ents(),z=es.find(e=>e.id==='${id}');if(!z)return 'fehlt';
  const zu=new Set(es.map(e=>e.x+','+e.y)),h=M.rows.length,w=M.rows[0].length,q=[[${von}]],s=new Set(['${von}']);
  while(q.length){const[x,y]=q.shift();const d=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const X=x+d[i][0],Y=y+d[i][1];if(X===z.x&&Y===z.y){placePlayer(x,y);S.dir=i;return 'ok'}
    if(X<0||Y<0||X>=w||Y>=h||s.has(X+','+Y)||zu.has(X+','+Y)||SOLID.has(tileAt(M,X,Y)))continue;s.add(X+','+Y);q.push([X,Y])}}
  return 'kein Weg'})()`;
const heil = "for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0";

const EIN = { moor: '24,10', pfandhaus: '9,9', pfandkeller: '8,11', klamm: '13,6' };

async function lauf(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [], fl = k => ev(page, `S.flags.${k}||0`);
  const soll = async (code, text) => { const r = await ev(page, code).catch(e => String(e).slice(0, 200)); if (r !== true) abw.push(`${text} (${r})`); };
  const vorgabe = (...v) => ev(page, `__R.vorgabe=[${v.join(',')}];0`);
  const ruhe = async (ms = 60000) => { if (await bis(page, ruhig, ms) !== 'ok') { abw.push('kommt nicht zur Ruhe: ' + await ev(page, 'mode+stack.length+busy+!!B')); await shot(page, f.name + '-haengt'); } };
  const vor = async (map, id, bild) => { const r = await ev(page, HIN(map, id, EIN[map])); if (r !== 'ok') { abw.push(`${id}: ${r}`); return false; } await sleep(200); if (bild && ARG.bilder) await shot(page, `${f.name}-${typeof bild === 'string' ? bild : id}`); return true; };
  const taste = async id => { await page.keyboard.press('Enter'); await sleep(150); if (id !== 'hzgriet' && !await ev(page, 'stack.length>0||busy||!!B')) abw.push(id + ': Ansprechen öffnet nichts'); };
  const an = async (map, id, bild) => { if (!await vor(map, id, bild)) return; await taste(id); await ruhe(); };
  // w: Antworten der Reihe nach, erkannt am Anfang des Wortlauts auf Deutsch
  const sprich = async (map, id, w, bild) => { await ev(page, `window.__w=${JSON.stringify(w)};0`); await an(map, id, bild); const rest = await ev(page, 'window.__w.length'); if (rest) abw.push(`${id}: Antwort nicht angeboten: ${await ev(page, 'window.__w.join("|")')}`); };
  const kampf = async (id, sieg) => {
    const t0 = Date.now(); while (Date.now() - t0 < 60000 && !await ev(page, '!!B&&!!UI.querySelector(".menu.cmd")')) { await ev(page, '__bot()'); await sleep(50); }
    if (!await ev(page, `!!B&&B.en[0].id==='${id}'`)) { abw.push('kein Kampf gegen ' + id); return; }
    if (ARG.bilder) await shot(page, `${f.name}-kampf-${id}-${sieg}`);
    // Die Kalte Flamme muss in jedem Kampf laufen und Schaden machen (Zufall fest, damit sie sicher schwächt)
    if (sieg) { await ev(page, "(async()=>{const r=Math.random;for(const e of B.en)e.hp=e.mhp=99999;B.pa[0].mp=99;window.__fl=0;Math.random=()=>.3;try{await doCmd(B.pa[0],{type:'sk',k:'hzflamme'});window.__fl=B.en.every(e=>e.hp<e.mhp&&e.buf&&e.buf.schwach)?1:3}catch(x){window.__fl='Fehler '+x}Math.random=r})();0"); await warteAuf(page, 'window.__fl', 20000); await soll('window.__fl===1', 'Kalte Flamme gegen ' + id); }
    await ev(page, sieg ? "for(const m of B.pa){m.st.mhp=m.hp=99999}for(const e of B.en)e.hp=1;0" : 'for(const m of B.pa){m.hp=1;m.st.def=0;m.st.spd=1}for(const e of B.en){e.st.atk=e.st.mag=9999;e.st.spd=999}0');
    await ruhe(120000); await ev(page, heil);
  };
  await ev(page, "window.__hat=k=>!!S.gear[k]||S.party.some(m=>Object.values(m.eq).includes(k));0");
  // Vor Bertold: kein Haus, die Karte bleibt wie früher
  await ev(page, KAP(2, 24)); await ev(page, `S.flags.bertold=0;S.gold=9000;${f.flags || ''};0`);
  await soll("(S.map='moor',!fraktionEnts().some(e=>/^hz/.test(e.id)))", 'Haus zu früh da');
  await ev(page, `S.flags.bertold=1;S.seal=${!f.ohne};S.zb=null;S.clk=20;0`); const riss0 = await ev(page, 'riss()');
  await ev(page, "{window.__a=ask;ask=async(q,o,n)=>{const l=(o||[]).map(x=>typeof x==='string'?x:x.l||''),w=window.__w;if(w&&w.length){const i=l.findIndex(x=>x.startsWith(w[0]));if(i>=0){w.shift();return i}}const g=l.findIndex(x=>/^(Gehen|Zurück|Doch nichts|Noch überlegen|Zurückgehen|Zurückweichen|Nichts sagen|Es stehen lassen|Das Glas behalten)$/.test(x));if(g>=0&&S&&(/^pfand/.test(S.map)||S.map==='moor'))return g;return window.__a(q,o,n)}}0");
  // Ankunft
  await sprich('moor', 'hzhaus', ['Hineingehen'], 1); await soll("S.map==='pfandhaus'&&S.flags.hz===1", 'nicht im Pfandhaus'); if (ARG.bilder) await shot(page, f.name + '-haus');
  for (const id of ['hzwencke', 'hzspiegel', 'hzritter', 'hztreppe']) await an('pfandhaus', id, 1);
  await sprich('pfandhaus', 'hzortrud', ['„Du kennst', '„Was steht', '„Was ist im']);
  // Handel: zwei Pfänder, das dritte wird abgelehnt, die Kindheit klappt nie
  const P = f.pfand || ['A', 'K'], NAME = { A: 'Ein Abend', K: 'Ein Stück', S: 'Der eigene', L: 'Das eigene' };
  await ev(page, 'window.__vor=JSON.stringify(stats(S.party[0]));0'); const gold = await ev(page, 'S.gold');
  await sprich('pfandhaus', 'hzgriet', ['Etwas versetzen', 'Etwas aus der', 'Etwas versetzen', NAME[P[0]], 'Ja, nehmt', 'Etwas versetzen', NAME[P[1]], 'Ja, nehmt'], 1);
  await soll(`hzOffen().join('')==='${['A', 'K', 'S', 'L'].filter(k => P.includes(k)).join('')}'&&S.flags.hzKi===1`, 'Pfänder'); await sprich('pfandhaus', 'hzgriet', ['Etwas versetzen']); await soll('hzOffen().length===2', 'drittes Pfand');
  if (P.includes('K')) await soll("(()=>{const a=JSON.parse(window.__vor),b=stats(S.party[0]);return b.mhp<a.mhp&&b.atk>a.atk&&b.mag>a.mag})()", 'Lebenskraft wirkt nicht');
  if (P.includes('A')) { await soll("skillsOf(S.party[0]).includes('hzflamme')&&!!S.flags.hzSeite", 'Kalte Flamme'); await soll("(()=>{const e=TB.find(x=>x.k===S.flags.hzSeite);return/Diese Seite ist leer/.test(tbText(e))})()", 'Seite nicht leer'); await ev(page, 'busy=true;campTalk().then(()=>{busy=false});0'); await sleep(150); await ruhe(); await soll('S.flags.hzAn===1', 'Gefährten merken nichts'); }
  if (P.includes('L')) await soll(`S.gold===${gold}+S.flags.hzLg`, 'Gold für das Lachen'); if (P.includes('S')) await soll("RF_WOLF.some(r=>r[0](S.flags)&&r[1]===-2)", 'Ruf ohne Schatten');
  // Gold auslösen, danach Gefallen
  const g1 = await ev(page, `[S.gold,hzPreis('${P[0]}')]`); await sprich('pfandhaus', 'hzgriet', ['Ein Pfand', NAME[P[0]], 'Bezahlen']); await soll(`S.gold===${g1[0] - g1[1]}&&S.flags.hz${P[0]}===2`, 'Auslösen mit Gold');
  if (P[0] === 'A') await soll("!skillsOf(S.party[0]).includes('hzflamme')&&!S.flags.hzSeite", 'Flamme bleibt');
  if (f.gefallen) { await sprich('pfandhaus', 'hzgriet', ['Ein Pfand', NAME[P[1]], 'Einen Gefallen']);
    for (let n = 1; n <= 3; n++) { await ev(page, `S.flags.hzGefN=${n};0`); if (!await vor('moor', 'hzdieb')) abw.push('Diebe Stelle ' + n); } await ev(page, 'S.flags.hzGefN=1;0');
    if (await vor('moor', 'hzdieb', 1)) { await taste('hzdieb'); await kampf('bandit', 1); } await soll('S.flags.hzGef===2', 'Gefallen'); await an('pfandhaus', 'hzgriet'); await soll(`S.flags.hz${P[1]}===2&&!S.flags.hzGef`, 'Gefallen löst nicht aus'); }
  // Das Mädchen am Tresen
  await an('pfandhaus', 'hztilla', 1); await soll('S.flags.hzT===1', 'Tilla'); await an('moor', 'hzjorrit', 1); await soll('S.flags.hzT===2', 'Jorrit');
  if (f.tilla === 'zahlen') { await sprich('pfandhaus', 'hzgriet', ['Nach Jorrits', 'Mit einer eigenen']); await soll('S.flags.hzT===4&&!!S.flags.hzSeite2', 'bezahlt'); await an('moor', 'hzjorrit', 'vereint'); await soll('__hat(\'hzente\')', 'Ente'); await an('moor', 'hztilla'); }
  else if (f.tilla === 'stehlen') { await sprich('pfandhaus', 'hzgriet', ['Nach Jorrits', 'Das Glas heimlich']); await an('moor', 'hzjorrit'); await soll('S.flags.hzT===5&&__hat(\'hzente\')', 'gestohlen'); }
  else if (f.tilla === 'weg') { await sprich('pfandhaus', 'hztilla', ['Ihr sagen']); await soll('S.flags.hzT===6&&__hat(\'hzmarke\')', 'weggeschickt'); await an('moor', 'hzjorrit', 'allein'); await an('moor', 'hzenten'); await an('pfandhaus', 'hzhocker', 'hocker'); }
  // Die Namenlose
  await ev(page, `S.chap=3;for(const m of S.party){m.lv=32}${heil}`);
  if (f.namen) { await sprich('pfandhaus', 'hzgriet', ['„Warum ist']); await an('moor', 'hzpfahl', 1);
    if (f.namen === 'rosa') { await sprich('moor', 'hznamenlos', ['Einen Namen', 'Ruth'], 1); await soll('S.party.some(m=>m.hp<stats(m).mhp)&&S.flags.hzN===1', 'falscher Name'); await sprich('moor', 'hznamenlos', ['Einen Namen', 'Rosa']); await soll('S.flags.hzN===2', 'Rosa'); await an('pfandhaus', 'hzgriet'); await soll('__hat(\'hznadel\')', 'Nadel'); await an('pfandhaus', 'hzrosa', 1); }
    else { for (const s of [0, 1]) { await ev(page, "window.__w=['Sie bekämpfen'];0"); if (await vor('moor', 'hznamenlos')) { await taste('hznamenlos'); await kampf('hznamenlos', s); } await soll(`(S.flags.hzN===3)===${!!s}&&S.party.every(m=>m.hp>0)`, 'Kampf Namenlose ' + s); } await soll('__hat(\'hzschild\')', 'Schild'); await an('pfandhaus', 'hzgriet'); }
    await soll("!ents().some(e=>e.id==='hznamenlos')", 'Namenlose bleibt'); }
  await ev(page, heil);
  // Kapitel 4: Keller, Gläubiger, Schuldbuch
  await ev(page, `S.chap=4;S.flags.kaelaF=1;for(const m of S.party)m.lv=42;${f.morla ? "if(!has('morla')){S.party.push(mkMember('morla',42));S.flags.morlaMet=1}" : ''}${heil}`);
  if (f.offen) { const k = ['A', 'K', 'S', 'L'].filter(x => !P.includes(x)); await sprich('pfandhaus', 'hzgriet', ['Etwas versetzen', NAME[k[0]], 'Ja, nehmt']); }
  if (f.morla) await ev(page, "busy=true;(async()=>{await go('pfandhaus',9,9)})().then(()=>{busy=false});0"), await sleep(300), await ruhe(); else await an('pfandhaus', 'hzortrud');
  await soll('S.flags.hzM===1', 'Keller nicht offen'); await an('pfandhaus', 'hztreppe', 'treppe'); await soll("S.map==='pfandkeller'&&S.flags.hzKe===1", 'Treppe'); if (ARG.bilder) await shot(page, f.name + '-keller'); await an('pfandkeller', 'hzsockel', 1);
  for (const s of f.kurz ? [1] : [0, 1]) { await ev(page, `window.__w=['Ihn herausfordern'];0`); if (await vor('pfandkeller', 'hzglaeubiger', 1)) { await taste('hzglaeubiger'); await kampf('hzglaeubiger', s); } if (!s) await soll("S.map==='pfandhaus'&&S.party.every(m=>m.hp>0)&&S.flags.hzM===1", 'Niederlage'); }
  await soll('S.flags.hzM===2&&!S.flags.hzBuch', 'Gläubiger nicht besiegt'); await soll("fqSide().some(z=>z.k==='hzm')", 'Ziel Schuldbuch');
  const B_ = { brennt: ['Es verbrennen', 1, 'hzasche'], zurueck: ['Es Ortrud', 2, 'hzwaage'], behalten: ['Es selbst', 3, 'hzbuch'] }[f.buch], bringen = !f.morla && f.buch !== 'brennt';
  await sprich('pfandkeller', 'hzpult', [B_[0], ...(bringen ? ['Das Glas zu'] : [])], 1); await soll(`hzBuch()===${B_[1]}&&__hat(\'${B_[2]}\')`, 'Schuldbuch'); await soll("hzOffen().length===0||hzBuch()===2", 'eigene Pfänder');
  await soll(`S.flags.hzV===${f.buch === 'brennt' ? 4 : f.morla ? 2 : 1}`, 'Stimme'); if (f.morla) await soll('__hat(\'hzstimme\')', 'Morlas Geschenk');
  await an('pfandkeller', 'hzsockel'); await an('pfandkeller', 'hzasche');
  if (!f.morla) { await ev(page, "S.flags.morlaGone=0;S.flags.morlaMet=1;0"); await an('klamm', 'morla', 1); await soll(f.buch === 'brennt' ? 'S.flags.hzMb===1' : "S.flags.hzV===2&&__hat(\'hzstimme\')", 'Morla bekommt die Stimme'); }
  // Danach
  if (f.buch === 'behalten') { const g = await ev(page, 'S.gold'); await an('pfandhaus', 'hzortrud'); await soll(`S.gold===${g}+${f.ohne ? 140 : 180}`, 'Zinsen'); await an('pfandhaus', 'hzortrud'); await soll(`S.gold===${g}+${f.ohne ? 140 : 180}`, 'Zinsen doppelt');
    const l = await ev(page, "HZ_PFAND.filter(k=>!S.flags['hz'+k])"); for (const k of l) { await sprich('pfandhaus', 'hzgriet', ['Sich etwas', NAME[k]]); await soll(`S.flags.hz${k}===3`, 'nimmt sich ' + k); } if (f.tilla === 'offen') { await sprich('pfandhaus', 'hzgriet', ['Nach Jorrits']); await soll('S.flags.hzT===5', 'Jorrits Glas geöffnet'); await an('moor', 'hzjorrit'); } await sprich('pfandhaus', 'hzwencke', ['Ihr das Glas']); await an('pfandhaus', 'hzwencke', 'alt'); }
  else for (const id of ['hzortrud', 'hzgriet', 'hzwencke', 'hzritter']) await an('pfandhaus', id, 'nach-' + id);
  if (f.buch === 'brennt') await an('moor', 'hzjorrit', 'jorrit-danach');
  await ev(page, "S.map='moor';0"); await soll("fqSide().filter(z=>/^hz/.test(z.k)).length===0", 'Ziele bleiben stehen'); if (f.namen || f.buch === 'brennt') await soll("ACH.find(a=>a.id==='pfandhaus').t()", 'Erfolg fehlt'); if (await ev(page, 'riss()') !== riss0) abw.push('Risse verändert');
  const taf = JSON.parse(await ev(page, "JSON.stringify(['licht','wahrheit','urteil','wandel'].map(a=>absTafeln(a).filter(t=>t.n==='Das Pfandhaus').map(t=>gT(t.t)).join('|')))")); if (taf.some(t => !t || t.includes('|'))) abw.push('Abspanntafel: ' + taf);
  // Texte, die sonst erst in Menüs auftauchen
  const mehr = [...taf, ...JSON.parse(await ev(page, "JSON.stringify([...TB.filter(e=>e.k==='pfandhaus').flatMap(e=>[e.n,...e.t]),...Object.keys(EQ).filter(k=>/^hz/.test(k)).flatMap(k=>[EQ[k].n,EQ[k].d||'']),...['hznamenlos','hzglaeubiger'].flatMap(k=>[EN[k].n,...LORE[k],...(EN[k].lines||[]),...(PHASE[k]?[PHASE[k].say,PHASE[k].t].flat():[]),...[BOSSRUF[k]||[]].flat(2)]),SK.hzflamme.n,SK.hzflamme.d,MAPS.pfandhaus.name,MAPS.pfandkeller.name,TV_GERUECHT[0].z[1],RF_WOLF[0][2]].filter(x=>typeof x==='string'&&x).map(x=>gT(x)))"))];
  if (f.lang === 'en') for (const t of mehr) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f); if ([...alle, ...mehr].some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern: ' + [...alle, ...mehr].find(t => /\{[^}]*\|/.test(t)));
  if (f.fem) { const k = [...alle].find(t => /\bKaels?\b/.test(t)); if (k) abw.push('Kael statt Kaela: ' + k); }
  await ev(page, "S.map='pfandhaus';placePlayer(9,9);save();0"); await laden(page); await soll(`S.map==='pfandhaus'&&hzBuch()===${B_[1]}`, 'Speicherstand im Pfandhaus');
  ergebnisse.push({ name: f.name, abw }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Alter Spielstand aus Kapitel 3: das Haus steht da, der Eintritt klappt
async function altstand() {
  const f = { name: 'altstand', lang: 'de', stand: fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8') }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  if (!await ev(page, "!!S&&mode==='walk'&&!SOLID.has(tileAt(MAPS[S.map],S.x,S.y))")) abw.push('lädt nicht');
  await ev(page, 'S.flags.bertold=1;0');// der Stand liegt vor dem Kampf gegen Bertold
  if (!await ev(page, "hzDa()")) abw.push('Pfandhaus nicht offen (Bertold ' + await ev(page, 'S.flags.bertold') + ', Kapitel ' + await ev(page, 'S.chap') + ')');
  const r = await ev(page, HIN('moor', 'hzhaus', EIN.moor)); if (r !== 'ok') abw.push('Haus: ' + r);
  await ev(page, "__R.vorgabe=[[/Hineingehen/,0]];0"); await page.keyboard.press('Enter'); await sleep(200); await bis(page, ruhig, 40000);
  if (!await ev(page, "S.map==='pfandhaus'&&S.flags.hz===1")) abw.push('Eintritt klappt nicht: ' + await ev(page, 'S.map'));
  ergebnisse.push({ name: f.name, abw }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

const FAELLE = [
  { name: 'brennt-de', lang: 'de', buch: 'brennt', tilla: 'zahlen', namen: 'rosa', morla: 1, gefallen: 1, offen: 1 },
  { name: 'behalten-en', lang: 'en', buch: 'behalten', tilla: 'weg', namen: 'kampf', fem: 1, pfand: ['L', 'S'] },
  { name: 'zurueck-de', lang: 'de', buch: 'zurueck', tilla: 'stehlen', namen: 'kampf', ohne: 1, fem: 1, pfand: ['S', 'L'], gefallen: 1 },
  { name: 'brennt-en', lang: 'en', handy: 1, buch: 'brennt', tilla: 'stehlen', ohne: 1, kurz: 1 },
  { name: 'zurueck-en', lang: 'en', buch: 'zurueck', tilla: 'zahlen', namen: 'rosa', morla: 1, pfand: ['K', 'A'], gefallen: 1, kurz: 1 },
  { name: 'behalten-de', lang: 'de', buch: 'behalten', tilla: 'offen', namen: 'rosa', morla: 1, offen: 1, kurz: 1 }, { name: 'altstand', alt: 1 }];
const L = FAELLE.filter(f => !ARG.nur || ARG.nur.split(',').includes(f.name));
if (L.some(f => !f.alt)) { const { ctx } = await seite({ name: 'start', lang: 'de' }); await ctx.close(); }// legt STAND0 an
const Q = [...L]; const arbeiter = async () => { while (Q.length) { const f = Q.shift(); try { await (f.alt ? altstand() : lauf(f)); } catch (e) { ergebnisse.push({ name: f.name, abw: ['Abbruch: ' + String(e.stack || e).slice(0, 400)] }); log(f.name, String(e).slice(0, 300)); } } };
await Promise.all([arbeiter(), arbeiter()]); await browser.close(); server.close();
let schlecht = 0; for (const e of ergebnisse) { console.log(e.abw.length ? 'FEHLER' : 'ok', e.name, e.abw.join('; ')); if (e.abw.length) schlecht++; }
if (fehler.length) { schlecht++; console.log('Seitenfehler:', [...new Set(fehler)].join('\n')); }
if (deutschReste.size) { schlecht++; console.log('Deutsch im Englischen:'); for (const [t, n] of deutschReste) console.log(' ', n, '|', t); }
process.exit(schlecht ? 1 : 0);
