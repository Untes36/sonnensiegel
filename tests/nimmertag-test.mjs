// Test für Nimmertag (js/nimmertag.js, js/nimmerstory.js, js/nimmerboss.js, js/nimmergegner.js): Kutsche, Tal, Schloss, vier Aufgaben, Preise, Finale, alter Spielstand
// Aufruf (im Ordner tests):  node nimmertag-test.mjs [--nur=vampir-de,altstand] [--bilder]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'nimmertag'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Isaura', 'Adalbert', 'Vinzenz', 'Egmont', 'Balthas', 'Jolanda', 'Ewald', 'Quirin', 'Walpurga', 'Rufina', 'Friede', 'Linnea', 'Alrun', 'Juli', 'Kaspar', 'Lioba', 'Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Ottokar'];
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

const EIN = { feld: '16,13', nimmertag: '13,19', nimmerschloss: '11,16', nimmerkeller: '9,12', burg: '13,6' };

async function lauf(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [], fl = k => ev(page, `S.flags.${k}||0`);
  const soll = async (code, text) => { const r = await ev(page, code); if (r !== true) abw.push(`${text} (${r})`); };
  const vorgabe = (...v) => ev(page, `__R.vorgabe=[${v.join(',')}];0`);
  const ruhe = async (ms = 60000) => { if (await bis(page, ruhig, ms) !== 'ok') { abw.push('kommt nicht zur Ruhe: ' + await ev(page, 'mode+stack.length+busy+!!B')); await shot(page, f.name + '-haengt'); } };
  const an = async (map, id, bild) => {
    const r = await ev(page, HIN(map, id, EIN[map])); if (r !== 'ok') { abw.push(`${id}: ${r}`); return; }
    await sleep(150); if (bild && ARG.bilder) await shot(page, `${f.name}-${id}`);
    await page.keyboard.press('Enter'); await sleep(150); if (!await ev(page, 'stack.length>0||busy||!!B')) abw.push(id + ': Ansprechen öffnet nichts');
    await ruhe();
  };
  const kampf = async sieg => {
    const t0 = Date.now(); while (Date.now() - t0 < 60000 && !await ev(page, '!!B&&!!UI.querySelector(".menu.cmd")')) { await ev(page, '__bot()'); await sleep(50); }
    if (!await ev(page, "!!B&&B.en[0].id==='adalbert'")) { abw.push('kein Kampf'); return; }
    if (ARG.bilder) await shot(page, `${f.name}-kampf-${sieg}`);
    await ev(page, sieg ? "for(const m of B.pa){m.st.mhp=m.hp=99999}B.en[0].hp=1;0" : 'for(const m of B.pa){m.hp=1;m.st.def=0;m.st.spd=1}B.en[0].st.atk=B.en[0].st.mag=9999;B.en[0].st.spd=999;0');
    await ruhe(120000);
  };
  await ev(page, '__R.texts.clear();0');
  // Zu früh, in Tareks Tag: keine Kutsche
  await ev(page, KAP(2)); await ev(page, `S.flags.hirte=0;${f.flags || ''};0`);
  await soll("(S.map='feld',!fraktionEnts().some(e=>/^nm/.test(e.id)))", 'Kutsche zu früh da');
  await ev(page, `S.flags.hirte=1;S.seal=${!f.ohne};S.clk=20;0`); if (f.kap) await ev(page, `S.chap=${f.kap};0`);
  await soll("(S.tt=1,S.map='feld',!fraktionEnts().some(e=>/^nm/.test(e.id)))", 'Kutsche in Tareks Tag'); await ev(page, 'delete S.tt;0');
  await ev(page, 'for(const s of SIEDLER.nimmertag)delete s.w;0');// sonst laufen die Leute vor dem Ansprechen weg
  await ev(page, 'S.zb=null;0'); const riss0 = await ev(page, 'riss()');
  // Hinfahrt mit echter Taste
  await vorgabe('[/Nach Nimmertag|Ride to Nevermorn/,0]'); await an('feld', 'nmkutsche', 1);
  await soll("S.map==='nimmertag'&&S.flags.nm===1&&isNight()", 'nicht im Tal'); if (ARG.bilder) await shot(page, f.name + '-tal');
  const V = !!f.vampir, st = V ? 2 : -1; await soll(`nmStand()===${st}`, 'Stellung'); await soll(`nmFaktor()===${V ? .8 : 1.3}`, 'Preis');
  // Jede Figur im Tal ist zu Fuß erreichbar und sagt etwas
  await vorgabe('[/Später|Later/,2]', '[/Nein danke|No thanks/,1]', '[/Gehen|Leave/,2]', '[/Noch nicht|Not yet/,2]', '[/Zum Grenzweg|Border Road/,1]', '[/Fertig|Done/,3]');
  for (const id of ['nmfriede', 'nmjuli', 'nmkaspar', 'nmfremd', 'nmewald', 'nmgrab']) await an('nimmertag', id);
  if (V) await soll("!ents().some(e=>e.id==='nmegmont')", 'Egmont folgt einem Vampir');
  else { // Egmont folgt mit der echten Taste und steht nie im Weg
    await ev(page, "S.map='nimmertag';placePlayer(13,18);nmSpur();0"); for (let i = 0; i < 6; i++) { const y = await ev(page, 'S.y'); await page.keyboard.down('ArrowUp'); await warteAuf(page, `S.y<${y}`, 2000); await page.keyboard.up('ArrowUp'); await sleep(120); }
    await soll("ents().some(e=>e.id==='nmegmont')", 'Egmont folgt nicht'); if (ARG.bilder) await shot(page, f.name + '-egmont');
    const y = await ev(page, 'S.y'); for (let i = 0; i < 4; i++) { const y1 = await ev(page, 'S.y'); await page.keyboard.down('ArrowDown'); await warteAuf(page, `S.y>${y1}`, 1500); await page.keyboard.up('ArrowDown'); await sleep(120); if (!await ev(page, ruhig)) await ruhe(); }
    if (await ev(page, 'S.y') < y + 3) abw.push('Egmont blockiert den Weg');
  }
  // Audienz, Keller noch zu
  await an('nimmerschloss', 'nmisaura', 1); if (await fl('nmI') !== 1) abw.push('keine Audienz');
  await an('nimmerschloss', 'nmtreppe'); await soll("S.map==='nimmerschloss'", 'Keller zu früh offen');
  await vorgabe('[/Später|Later/,1]'); await an('nimmerschloss', 'nmbett', 1); await an('nimmerschloss', 'nmregal1');
  // Das leere Bild
  await an('nimmerschloss', 'nmbild', 1);
  await vorgabe('[/Wer ist das M|Who is the girl/,0]', '[/Gehen|Leave/,1]'); await ev(page, "window.__geh=0;0");
  await ev(page, "{const a=ask;window.__ask=a;ask=async(q,o,w)=>{if(o.some(x=>/Gehen$/.test(x))&&w==='Isaura'){const i=o.findIndex(x=>window.__w&&x.includes(window.__w));window.__w=null;return i>=0?i:o.length-1}return a(q,o,w)}}0");
  const isa = async (w, bild) => { await ev(page, `window.__w=${JSON.stringify(w)};0`); await an('nimmerschloss', 'nmisaura', bild); };
  await isa('Mädchen auf dem Bild'); if (await fl('nmB') !== 1) abw.push('Bild nicht angenommen'); await isa('Wo soll ich'); await isa('Stifter');
  await soll("fqSide().filter(z=>/^nmb/.test(z.k)).length===2", 'Ziele zum Bild');
  await an('nimmerschloss', 'nmbild'); if (await fl('nmB3')) abw.push('Rahmen geht ohne Schlüssel auf');
  await an('nimmertag', 'nmgrab', 1); await an('nimmerschloss', 'nmbild'); await an('burg', 'nmkerben', 1); if (await fl('nmB') !== 2) abw.push('Bild nicht vollständig');
  await vorgabe(f.schweigen ? '[/Schweigen|Keep silent/,1]' : '[/Gesicht zeigen|Show Isaura/,0]', '[/Später|Later/,5]'); await an('nimmerschloss', 'nmisaura');
  if (await fl('nmB') !== (f.schweigen ? 4 : 3)) abw.push('Entscheidung zum Bild: ' + await fl('nmB')); await soll("!!S.gear.nmspieluhr", 'Spieluhr fehlt');
  if (f.ohne) await an('nimmerschloss', 'nmisaura'); else await isa('Warum ich'); if (await fl('nmWahr') !== (f.ohne ? 2 : 1)) abw.push('Wahrheit: ' + await fl('nmWahr'));
  await isa('Wie geht es'); await isa('junge Priester'); await an('nimmerschloss', 'nmbild', 1);
  // Der Blutzoll
  await vorgabe('[/Später|Later/,9]', '[/Nein danke|No thanks/,1]', '[/Noch nicht|Not yet/,2]');
  await an('nimmertag', 'nmfriede'); if (await fl('nmZ') !== 1) abw.push('Blutzoll nicht begonnen'); await an('nimmertag', 'nmfriede');
  await an('nimmertag', 'nmvinzenz', 1); await an('nimmertag', 'nmbalthas', 1); if (await fl('nmZ') !== 2) abw.push('Spuren: ' + await fl('nmZ'));
  await an('nimmerschloss', 'nmisaura'); if (await fl('nmZ') !== 3) abw.push('Keller nicht offen');
  await an('nimmerschloss', 'nmtreppe'); await soll("S.map==='nimmerkeller'", 'Treppe führt nicht in den Keller'); await an('nimmerkeller', 'nmgef1');
  const kampfAn = async () => { const r = await ev(page, HIN('nimmerkeller', 'nmadalbert', EIN.nimmerkeller)); if (r !== 'ok') abw.push('Adalbert: ' + r); await sleep(200); if (ARG.bilder) await shot(page, f.name + '-keller'); await page.keyboard.press('Enter'); await sleep(200); };
  await kampfAn(); await kampf(0); await soll("S.map==='nimmerschloss'&&S.party.every(m=>m.hp>0)&&S.flags.nmZ===3", 'Niederlage läuft falsch');
  await vorgabe('[/Später|Later/,9]'); await kampfAn(); await kampf(1); if (await fl('nmZ') !== 4) abw.push('Adalbert nicht besiegt'); await soll('!!S.gear.nmstifterklinge', 'Klinge fehlt');
  await an('nimmerkeller', 'nmsarg', 1); await an('nimmerschloss', 'nmisaura'); await soll('S.flags.nmZe===1&&!!S.gear.nmstifterring', 'Dank fehlt');
  await soll(`nmStand()===${V ? 2 : 1}&&nmFaktor()===${V ? .8 : 1}`, 'Stellung nach Adalbert'); await an('nimmertag', 'nmquirin', 1); await an('nimmertag', 'nmwalpurga'); await an('nimmerschloss', 'nmegmont');
  if (V) { // Die erste Jagd
    const wahl = { gut: ['[/^Ja$|^Yes$/,0]', '[/Loslassen|Let go/,0]'], tot: ['[/^Ja$|^Yes$/,0]', '[/Loslassen|Let go/,1]', '[/Später|Later/,9]'], ohne: ['[/Ohne Blut|Live without/,1]'] }[f.jagd];
    await vorgabe(...wahl); await an('nimmertag', 'nmbalthas'); const z = { gut: 2, tot: 3, ohne: 4 }[f.jagd]; if (await fl('nmJ') !== z) abw.push('Jagd: ' + await fl('nmJ'));
    if (z === 3) { await soll('nmStand()===0&&nmFaktor()===1.15', 'Tal wird nicht kühl'); await an('nimmerschloss', 'nmisaura'); await an('nimmertag', 'nmewaldgrab', 1); for (const id of ['nmfriede', 'nmjuli', 'nmkaspar', 'nmquirin', 'nmwalpurga', 'nmbalthas']) await an('nimmertag', id); await an('nimmerschloss', 'nmegmont'); }
    await an('nimmertag', 'nmbalthas'); await an('nimmertag', 'nmjolanda'); if (await fl('nmG')) abw.push('Gast für Vampire');
  } else { // Der Gast
    await vorgabe('[/Später|Later/,9]', '[/bringe Euch|get you out/,' + (f.gast === 'verrat' ? 1 : 0) + ']', '[/Wahrheit sagen|Tell the truth/,' + (f.gast === 'luege' ? 1 : 0) + ']', '[/Mit Jolanda|Leave with/,1]');
    await an('nimmertag', 'nmjolanda', 1);
    if (f.gast === 'verrat') { if (await fl('nmG') !== 3) abw.push('Verrat: ' + await fl('nmG')); await an('nimmertag', 'nmjolanda'); }
    else { await an('nimmertag', 'nmjolanda'); if (f.gast === 'offen') await isa('Jolanda möchte'); else await an('nimmertag', 'nmkutsche', 1);
      await soll("S.flags.nmG===2&&S.map==='feld'&&!!S.gear.nmlaterne&&!isNight()", 'Gast nicht frei ' + await ev(page, 'S.flags.nmG+S.map+!!S.gear.nmlaterne+S.clk')); if (ARG.bilder) await shot(page, f.name + '-morgen'); await soll("(S.map='nimmertag',!ents().some(e=>e.id==='nmjolanda'))", 'Jolanda noch da'); }
  }
  // Laden: Waren unter dem Ladentisch, Zimmer, Rückfahrt
  await vorgabe(); await ev(page, 'S.gold=5000;0');
  const l = await ev(page, HIN('nimmertag', 'nmrufina', EIN.nimmertag)); if (l !== 'ok') abw.push('Laden: ' + l);
  await page.keyboard.press('Enter'); const waren = '/Nachtseide|Nightsilk/.test(UI.textContent)', kalt = f.jagd === 'tot';
  for (let i = 0; i < 40 && !await ev(page, waren) && !(kalt && i > 6); i++) { // Sätze wegdrücken, bei der Auswahl die zweite Zeile nehmen
    if (await ev(page, '/Ladentisch sehen|Look under/.test(UI.textContent)')) await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await sleep(150); }
  if (await ev(page, waren) === kalt) abw.push('Waren unter dem Ladentisch: ' + !kalt); if (ARG.bilder) await shot(page, f.name + '-laden');
  for (let i = 0; i < 25 && !await ev(page, ruhig); i++) { await page.keyboard.press('Escape'); await sleep(120); } if (!await ev(page, ruhig)) { abw.push('Laden schließt nicht'); await ruhe(); }
  await vorgabe('[/Schlafen|Sleep/,0]', '[/^Übernachten$|^Stay the night$/,0]'); await ev(page, 'S.party[0].hp=1;0'); if (V && f.jagd !== 'tot') await an('nimmerschloss', 'nmbett'); else await an('nimmertag', 'nmvinzenz'); await soll('S.party[0].hp>1', 'Bett heilt nicht');
  await vorgabe('[/Zum Grenzweg|Border Road/,0]'); await an('nimmertag', 'nmkutsche'); await soll("S.map==='feld'", 'Rückfahrt');
  await soll("fqSide().filter(z=>/^nm/.test(z.k)).length===0", 'Ziele bleiben stehen'); await soll("ACH.find(a=>a.id==='nimmertag').t()", 'Erfolg fehlt'); if (await ev(page, 'riss()') !== riss0) abw.push('Risse verändert');
  // Finale und alle Tafeln im Abspann
  await ev(page, 'busy=true;saatAurelian().then(()=>{busy=false});0'); await sleep(200); await ruhe(); if (await fl('nmFin') !== 1) abw.push('Finale fehlt');
  const taf = JSON.parse(await ev(page, "JSON.stringify(['licht','wahrheit','urteil','wandel'].map(a=>absTafeln(a).filter(t=>t.n==='Nimmertag').map(t=>gT(t.t)).join('|')))")); if (taf.some(t => !t || t.includes('|'))) abw.push('Abspanntafel: ' + taf);
  // Texte, die sonst erst in Menüs auftauchen
  const mehr = JSON.parse(await ev(page, "JSON.stringify([...TB.filter(e=>e.k==='nimmertag').flatMap(e=>[e.n,...e.t]),...Object.keys(EQ).filter(k=>/^nm/.test(k)).map(k=>EQ[k].n),EN.adalbert.n,...LORE.adalbert,...EN.adalbert.lines,...PHASE.adalbert,...BOSSRUF.adalbert,BOA_ZEILE.adalbert[OPT.lang==='en'?1:0],...FAEH.adalbert.map(x=>x.n[0]),...ACH.filter(a=>a.id==='nimmertag').flatMap(a=>[a.n,a.d]),...SIEDLER.nimmertag.flatMap(s=>[s.n[0],...Object.values(s.nm).flat().map(x=>x[0])]),...[...NM_KARTEN].map(k=>MAPS[k].name),...Object.keys(SZ).filter(k=>/^nm/.test(k)).flatMap(k=>SZ[k].flatMap(z=>[z[0],z[1]])),NO_TRAVEL.nimmerkeller].map(t=>gT(tr(t))))")).concat(taf);
  if (f.lang === 'en') for (const t of mehr) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f); if ([...alle, ...mehr].some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern: ' + [...alle, ...mehr].find(t => /\{[^}]*\|/.test(t)));
  if (f.fem) { const k = [...alle].find(t => /\bKael\b/.test(t)); if (k) abw.push('Kael statt Kaela: ' + k); }
  // Speichern im Tal und neu laden
  await ev(page, "S.map='nimmertag';placePlayer(13,17);save();0"); await laden(page); await soll("S.map==='nimmertag'&&S.flags.nmZ===4", 'Speicherstand im Tal');
  ergebnisse.push({ name: f.name, abw }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Alter Spielstand aus Kapitel 3: Kutsche steht da, niemand steckt fest, Ankunft klappt
async function altstand() {
  const f = { name: 'altstand', lang: 'de', stand: fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8') }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  if (!await ev(page, "!!S&&mode==='walk'&&!SOLID.has(tileAt(MAPS[S.map],S.x,S.y))")) abw.push('lädt nicht');
  if (!await ev(page, "nmDa()")) abw.push('Tal nicht offen (Hirte ' + await ev(page, 'S.flags.hirte') + ', Kapitel ' + await ev(page, 'S.chap') + ')');
  const r = await ev(page, HIN('feld', 'nmkutsche', EIN.feld)); if (r !== 'ok') abw.push('Kutsche: ' + r);
  await ev(page, "__R.vorgabe=[[/Nach Nimmertag/,0]];0"); await page.keyboard.press('Enter'); await sleep(200); await bis(page, ruhig, 40000);
  if (!await ev(page, "S.map==='nimmertag'&&S.flags.nm===1")) abw.push('Ankunft klappt nicht: ' + await ev(page, 'S.map'));
  ergebnisse.push({ name: f.name, abw }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

const VAMP = 'S.flags.vampir=1;S.flags.vampJa=1';
const FAELLE = [
  { name: 'vampir-de', lang: 'de', vampir: 1, flags: VAMP, jagd: 'gut' }, { name: 'geduldet-de', lang: 'de', gast: 'wahr' },
  { name: 'vampir-en', lang: 'en', vampir: 1, flags: VAMP, jagd: 'tot', schweigen: 1, fem: 1 }, { name: 'geduldet-en', lang: 'en', gast: 'offen', ohne: 1, kap: 4, fem: 1 },
  { name: 'wolf-de', lang: 'de', flags: 'S.flags.halbwolf=1', gast: 'luege', schweigen: 1, fem: 1 }, { name: 'vampir-ohne', lang: 'de', vampir: 1, flags: VAMP, ohne: 1, kap: 4, jagd: 'ohne' }, { name: 'verrat-en', lang: 'en', gast: 'verrat' }, { name: 'altstand', alt: 1 }];
const L = FAELLE.filter(f => !ARG.nur || ARG.nur.split(',').includes(f.name));
if (L.some(f => !f.alt)) { const { ctx } = await seite({ name: 'start', lang: 'de' }); await ctx.close(); }// legt STAND0 an
const Q = [...L]; const arbeiter = async () => { while (Q.length) { const f = Q.shift(); try { await (f.alt ? altstand() : lauf(f)); } catch (e) { ergebnisse.push({ name: f.name, abw: ['Abbruch: ' + String(e.stack || e).slice(0, 400)] }); log(f.name, String(e).slice(0, 300)); } } };
await Promise.all([arbeiter(), arbeiter()]); await browser.close(); server.close();
let schlecht = 0; for (const e of ergebnisse) { console.log(e.abw.length ? 'FEHLER' : 'ok', e.name, e.abw.join('; ')); if (e.abw.length) schlecht++; }
if (fehler.length) { schlecht++; console.log('Seitenfehler:', [...new Set(fehler)].join('\n')); }
if (deutschReste.size) { schlecht++; console.log('Deutsch im Englischen:'); for (const [t, n] of deutschReste) console.log(' ', n, '|', t); }
process.exit(schlecht ? 1 : 0);
