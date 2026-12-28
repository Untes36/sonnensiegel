// Test für das Leben in der Unterstadt und den Suppenabend (js/unterleben.js, js/suppenabend.js)
// Aufruf (im Ordner tests):  node unterleben-test.mjs   (--nur=orden-de,kreis-en,daemmerung-en,alt; --bilder)   Dauer: etwa 2 Minuten
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'unterleben'); fs.mkdirSync(OUT, { recursive: true });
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
  page.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.location().url)) fehler.push(`${f.name}: ${m.text().slice(0, 400)}`); });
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
const NAMEN = ['Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Bartel', 'Rosine', 'Klaas', 'Berte', 'Ilse', 'Pauline', 'Gustl', 'Nele', 'Wigand', 'Jorg', 'Mattis', 'Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Serana', 'Ivette', 'Oda', 'Almut', 'Runhild', 'Jutta', 'Lennart', 'Oskar', 'Grimbald', 'Balduin', 'Pia', 'Theda', 'Emil', 'Erlenbruch', 'Eschgrund', 'Alma', 'Gerold', 'Jorunn', 'Bente', 'Florian', 'Johanna', 'Paul', 'Ortwin', 'Rieke', 'Ekkehard', 'Elmar', 'Volkmar', 'Ottilie', 'Hartwig', 'Jobst', 'Lotte', 'Grete', 'Bertram', 'Wenzel', 'Fiete', 'Enno', 'Wiebke', 'Gesa', 'Jannik', 'Ole', 'Tilda', 'Fenja', 'Hauke', 'Ute', 'Clara', 'Kuno', 'Jule', 'Trine', 'Wendel', 'Grit', 'Hannes', 'Aurelian'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };


// ---------- Hilfen ----------
async function bis(page, bed, ms) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (await ev(page, bed).catch(() => false)) return 'ok'; // zuerst fragen, sonst läuft der Bot von selbst los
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
const KAP = (w, frei, ng) => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,rHirte:1,wsignal:1,wauftrag:1,wk:1,wf1:1,wf2:1,bericht:1,kessel:1,khaus:1,kgrab:1,kbanner:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,ef1:1,ef2:1,ef3:1,ef4:1,tarek2:1,hexe:1,ch3:1,benedikt:1,hedda:1,severus2:1,severus:1,rj:9,bericht3:1,gift2:1,archiv:1,archivar:1,koloss:1,kgate:1,minenwyrm:1,mineLeute:1,mineLied:1,tw5:1});for(const k in MAPS)if(k!=='kornkeller'&&MAPS[k].enc)try{MAPS[k].enc=null}catch{}
  S.tmax=6;S.chap=3;S.ng=${ng ? 1 : 0};S.seal=${!frei};S.riss=['vogel','puppe','kinder','lied','grab','brief'];
  ${w === 'k' ? "Object.assign(f,{bund:'kreis',titel_kreis:1,ruf_kreis:3,hk:1,hsDa_k:1,hs_kreis:1,hkS1:1,hkS2:1,hkS3:1});" : w === 'd' ? "Object.assign(f,{bund:'daemmerung',titel_daemmerung:1,kontakt_daemmerung:3,kdaem:1,nyra:1,hd:1,hsDa_d:1,hs_daemmerung:1,hdF1:1,hdF2:1,hdF3:1});" : "f.bund='';"}
  for(const id of ['lyra','brann','cassian','serana','wolf'])if(!has(id)&&S.party.length<5)S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=26;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.items.aether=10;S.gold=500;const [m,x,y]=${w === 'k' ? "['wald',10,10]" : w === 'd' ? "['kessel',12,12]" : "['stadt',13,12]"};S.map=m;placePlayer(x,y);S.clk=20;save();return hsWeg()+'|'+auFaellig()})()`;

// Anspringen statt laufen: neben die Figur stellen und sie ansprechen. Vorher prüft PRUEF, dass sie zu Fuß erreichbar ist
const REDE = id => `(()=>{const e=ents().find(e=>e.id==='${id}');if(!e)return 'fehlt';if(busy)return 'beschäftigt';run(e.talk);return 'ok'})()`;
async function rede(page, abw, id, map) {
  if (map) await ev(page, `if(S.map!=='${map}'){S.map='${map}';placePlayer(...(MAPS['${map}'].rows.length===15&&/^us/.test('${map}')?[5,11]:[14,7]))}0`);
  // run() verschluckt den Aufruf, solange das Spiel noch beschäftigt ist: erst warten, bis es wirklich ruht
  let r = ''; const t0 = Date.now();
  do { if (await bis(page, ruhig, 60000) !== 'ok') { abw.push(`${id}: Spiel kommt nicht zur Ruhe`); return; } r = await ev(page, REDE(id)); } while (r === 'beschäftigt' && Date.now() - t0 < 60000);
  if (r !== 'ok') { abw.push(`${map || ''} ${id}: ${r}`); return; }
  await sleep(40); if (await bis(page, ruhig, 60000) !== 'ok') abw.push(`${id}: endet nicht`);
}
// Alles, was man ansprechen kann, ist zu Fuß erreichbar, steht allein auf seinem Feld und hat ein Bild
const PRUEF = (map, x, y) => `(()=>{S.map='${map}';placePlayer(${x},${y});const M=MAPS['${map}'],es=ents(),aus=[],zu=new Set(es.map(e=>e.x+','+e.y)),q=[[${x},${y}]],s=new Set(['${x},${y}']),da=new Set(s);
  while(q.length){const[x,y]=q.shift();for(const[a,b]of[[0,-1],[1,0],[0,1],[-1,0]]){const X=x+a,Y=y+b,k=X+','+Y;da.add(k);if(s.has(k)||X<0||Y<0||Y>=M.rows.length||X>=M.rows[0].length||zu.has(k)||SOLID.has(tileAt(M,X,Y)))continue;s.add(k);q.push([X,Y])}}
  for(const e of es){if(es.some(o=>o!==e&&o.x===e.x&&o.y===e.y))aus.push('doppelt '+e.id);if(e.talk&&e.id!=='ultafel2'&&!da.has(e.x+','+e.y))aus.push('unerreichbar '+e.id);if(e.prop&&!ORT_BILD[e.prop])aus.push('kein Bild '+e.prop);if(e.look&&!LK[e.look])aus.push('kein Aussehen '+e.look);if(SOLID.has(tileAt(M,e.x,e.y))&&!/^(ultuer|autor|ausued|auloch)/.test(e.id))aus.push('in der Wand '+e.id)}
  for(const x of M.exits)if(!s.has(x.x+','+x.y))aus.push('Ausgang zu '+x.to);return JSON.stringify(aus)})()`;
const HAEUSER = ['ustrine', 'uskuno', 'usjule', 'usrosine', 'usdorte'];
async function pruefe(page, abw, name, karten = ['unterstadt']) { for (const m of karten) for (const t of JSON.parse(await ev(page, PRUEF(m, ...(m === 'unterstadt' ? [14, 1] : [5, 11]))))) abw.push(`${name}/${m}: ${t}`); }

async function lauf(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [], soll = (ok, t) => { if (!ok) abw.push(t); };
  const flag = k => ev(page, `S.flags.${k}||0`), bild = async n => { if (ARG.bilder) { await sleep(1800); await shot(page, `${f.name}-${n}`); } };
  await ev(page, KAP(f.w || '', false, false)); await ev(page, `__R.texts.clear();__R.vorgabe=[[/./,${f.wahl || 0}]];0`);
  const vorgabe = n => ev(page, `__R.vorgabe=[[/./,${n}]];0`);
  // Vor dem Kapitel: Leute sind da, gehen aber vor Kael ins Haus. Türen bleiben zu
  await pruefe(page, abw, 'vorher');
  await ev(page, "S.map='unterstadt';placePlayer(6,9);0"); await sleep(400);
  soll(await ev(page, "!ents().some(e=>e.id==='ulilse')&&ents().some(e=>e.id==='ulklaas')"), 'vorher: Ilse weicht nicht aus');
  await rede(page, abw, 'ulklaas', 'unterstadt'); await rede(page, abw, 'ultuer_ustrine', 'unterstadt'); soll(await ev(page, "S.map==='unterstadt'"), 'vorher: Tür offen');
  await ev(page, 'ulLage()') === 'vorher' || abw.push('Lage vorher falsch');
  // Der Tag
  await ev(page, `Object.assign(S.flags,{auW:'${f.w || 'o'}',au:2,auDa:1});S.map='unterstadt';placePlayer(14,7);0`);
  await rede(page, abw, 'audorte'); await rede(page, abw, 'ulbartel'); soll(!await flag('auG4'), 'Bartel fragt zu früh');
  for (const id of ['autrine', 'aukuno', 'aujule', 'auwendel']) await rede(page, abw, id);
  soll(await ev(page, 'auZahl(AU_BROT)===4&&!S.flags.auG1'), 'Brot'); await pruefe(page, abw, 'tag', ['unterstadt', ...HAEUSER.slice(0, 4)]); await bild('tag');
  await vorgabe(0);
  const seite_ = async () => ev(page, "goalTeile().side.filter(s=>/^ul_/.test(s.k)&&s.z).map(s=>{const z=s.z,vor=S.map;S.map=z.map;const e=ents().some(e=>e.id===z.id);S.map=vor;return s.k+':'+z.id+(e?'':' FEHLT')}).join()");
  soll(/ul_mehr/.test(await ev(page, 'goalTeile().side.map(s=>s.k).join()')), 'Hinweis auf Gefallen fehlt');
  const ziel = async w => { const z = await seite_(); if (!z.includes(w) || z.includes('FEHLT')) abw.push(`Nebenziel ${w}: ${z}`); };
  // 1 Brief (zwei mögliche Enden)
  await rede(page, abw, 'autrine', 'unterstadt'); await ziel('ultuer_ustrine'); await vorgabe(f.wahl || 0); await rede(page, abw, 'ultisch', 'ustrine'); soll(await flag('auG1') === 9 && await flag('auG1w') === (f.wahl ? 2 : 1), 'Brief'); await vorgabe(0);
  // 2 Dach
  await rede(page, abw, 'ulleiter', 'uskuno'); soll(!await flag('auG2'), 'Dach ohne Auftrag'); await rede(page, abw, 'aukuno', 'unterstadt'); await ziel('aukar'); await rede(page, abw, 'aukar'); await ziel('ultuer_uskuno'); await rede(page, abw, 'ulleiter', 'uskuno'); soll(await flag('auG2') === 9, 'Dach');
  soll(await ev(page, "!ents().some(e=>e.id==='uleimer')"), 'Eimer steht noch');
  // 3 Wäsche
  await rede(page, abw, 'aujule', 'unterstadt'); await ziel('ultuer_usjule'); await rede(page, abw, 'ulkorb', 'usjule'); await ziel('auwasch'); await rede(page, abw, 'auwasch', 'unterstadt'); soll(await flag('auG3') === 9, 'Wäsche');
  // 4 Saite
  await rede(page, abw, 'ulbartel'); await ziel('augrit'); await rede(page, abw, 'augrit'); await ziel('ulbartel'); await rede(page, abw, 'ulbartel'); soll(await flag('auG4') === 9 && await ev(page, 'BGM===null'), 'Saite');
  // 5 Ofen
  await rede(page, abw, 'ulrosine'); await ziel('ulholz'); await rede(page, abw, 'ulholz'); await ziel('ultuer_usrosine'); await rede(page, abw, 'ulofen', 'usrosine'); soll(await flag('auG5') === 9, 'Ofen'); await bild('ofen');
  for (const m of HAEUSER.slice(0, 4)) { const ids = JSON.parse(await ev(page, `S.map='${m}';placePlayer(5,11);JSON.stringify(ents().filter(e=>e.talk&&!/_\\d$/.test(e.id)).map(e=>e.id))`)); for (const id of ids) await rede(page, abw, id, m); await bild(m); }
  for (const id of ['autrine', 'aukuno', 'aujule', 'ulbartel', 'ulrosine', 'auwendel', 'ulkreide', 'ulbankg', 'ulholz', 'auschuhe', 'ultuer_23_8', 'ultuer_4_8', 'ultuer_usdorte']) await rede(page, abw, id, 'unterstadt');
  for (const s of await ev(page, 'UL_LEUTE.map(s=>s.id)')) await rede(page, abw, s, 'unterstadt');
  // Durch die Tür hinein und unten wieder hinaus, mit den Tasten
  await ev(page, "S.map='unterstadt';placePlayer(2,4);S.dir=0;0"); await sleep(300); await page.keyboard.press('Enter'); soll(await warteAuf(page, "S.map==='ustrine'&&" + ruhig, 12000), 'Tür zu Trine'); await sleep(300);
  await page.keyboard.down('ArrowDown'); await warteAuf(page, "S.y>=12||S.map!=='ustrine'", 6000); await page.keyboard.up('ArrowDown'); await bis(page, ruhig, 15000); /* Kreis und Dämmerung: beim Kartenwechsel spricht erst der Bund */ if (await ev(page, "S.map==='ustrine'")) { await page.keyboard.down('ArrowDown'); await warteAuf(page, "S.map!=='ustrine'", 6000); await page.keyboard.up('ArrowDown'); await bis(page, ruhig, 5000); } soll(await ev(page, "S.map==='unterstadt'&&S.x===2&&(S.y===4||S.y===5)"), /* bei langsamem Rechner ist die Taste einen Schritt länger unten */ 'Ausgang bei Trine: ' + await ev(page, 'S.map+S.x+","+S.y'));
  // Der Abend
  await ev(page, 'S.flags.auL1=S.flags.auL2=S.flags.auL3=1;0'); await rede(page, abw, 'audorte', 'unterstadt'); soll(await flag('auAb') === 1 && await flag('au') === 2, 'Abend beginnt nicht');
  await pruefe(page, abw, 'abend'); await ev(page, 'placePlayer(14,9);0'); await bild('abend');
  soll(await ev(page, "wantMusic()==='unterstadt_fest'&&nightA()>.3"), 'Musik oder Licht am Abend');
  await ev(page, 'placePlayer(14,1);S.dir=0;0'); await page.keyboard.down('ArrowUp'); await sleep(400); await page.keyboard.up('ArrowUp'); await sleep(200); await bis(page, ruhig, 20000); soll(await ev(page, "S.map==='unterstadt'"), 'Abend: Kael läuft davon');
  await vorgabe(f.wahl || 0); for (const id of ['ulkessel', 'ulkessel', 'ulnele', 'ulgustl', 'ulplatz', 'ulplatz']) await rede(page, abw, id); await vorgabe(0);
  for (const id of ['aukuno', 'autrine', 'aujule', 'auwendel', 'augrit', 'ulbartel', 'ulleier', 'ulrosine', 'ulklaas', 'ulilse', 'ulpauline', 'ulberte', 'ulwigand', 'uljorg', 'ultuer_usdorte', 'ultuer_23_8']) await rede(page, abw, id);
  await vorgabe(1); await rede(page, abw, 'audorte'); soll(await flag('auAb') === 1, 'Noch bleiben'); await vorgabe(0);
  // Speichern und Laden mitten im Abend
  await ev(page, 'save();0'); await page.reload(); await page.waitForFunction(() => window.__ev); const alteTexte = f.texte; await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); await page.keyboard.press('ArrowDown'); await sleep(150); await page.keyboard.press('Enter'); soll(await warteAuf(page, "mode==='walk'&&S.flags.auAb===1&&S.map==='unterstadt'", 8000), 'Laden am Abend'); await vorgabe(0); await sleep(600); await bis(page, ruhig, 8000);
  await rede(page, abw, 'audorte'); soll(await ev(page, "S.flags.auAb===2&&S.flags.au===3&&S.map==='usdorte'&&!!S.flags.auBd&&S.gear.gassenband>=0"), 'Nacht bei Dorte: ' + await ev(page, "JSON.stringify([S.flags.auAb,S.flags.au,S.map,S.flags.auBd])"));
  await pruefe(page, abw, 'morgen', ['usdorte', 'unterstadt']); await bild('morgen'); for (const id of ['audorte', 'ulbank', 'ulhut', 'ulofen']) await rede(page, abw, id, 'usdorte'); await rede(page, abw, 'ulgustl', 'unterstadt');
  soll(await ev(page, "S.map='usdorte',auZiel().map==='unterstadt'&&!!goalPoint()"), 'Zielpfeil aus Dortes Stube');
  // Domplatz: auch Bartel und Rosine sind da
  await ev(page, "S.flags.au=4;S.map='stadt';placePlayer(13,13);0"); soll(await ev(page, "ents().filter(e=>/^auM[56]$/.test(e.id)).length===2"), 'Domplatz'); await ev(page, "S.map='unterstadt';0"); soll(await ev(page, "ulLeute().length===0&&!!ulZu('ustrine')"), 'Gasse nicht leer');
  // Die Nacht
  await ev(page, "Object.assign(S.flags,{au:5,auBan:1,auNa:1});S.map='unterstadt';placePlayer(14,7);0"); await ev(page, 'S.flags.auX1=S.flags.auX2=S.flags.auX3=1;0'); await pruefe(page, abw, 'nacht'); await ev(page, 'S.flags.auX1=S.flags.auX2=S.flags.auX3=0;placePlayer(14,7);0'); await bild('nacht'); await vorgabe(f.wahl || 0);
  soll(await ev(page, "ents().filter(e=>/^ulz(Trine|Kuno|Jule|Bartel)$/.test(e.id)).length===4"), 'Wiedersehen fehlt');
  await rede(page, abw, 'ulzTrine'); await rede(page, abw, 'ulzJule'); await rede(page, abw, 'ultuer_uskuno'); soll(await ev(page, "S.map==='unterstadt'"), 'Nacht: Kunos Tür offen');
  await ev(page, "S.flags.auX1=1;placePlayer(3,12);run(async()=>{placePlayer(3,13);await onStep()});0"); await sleep(100); await bis(page, ruhig, 20000); soll(await flag('auMel') === 1, 'Melodie'); await ev(page, 'placePlayer(8,14);0'); await bild('nacht-sued');
  await rede(page, abw, 'ulzKuno'); await rede(page, abw, 'ulzKuno'); await rede(page, abw, 'ulzBartel');
  await rede(page, abw, 'ultuer_usrosine'); soll(await ev(page, "S.map==='usrosine'"), 'Nacht: Backstube zu'); await pruefe(page, abw, 'nacht', ['usrosine']); await ev(page, 'placePlayer(5,9);0'); await bild('nacht-ofen'); await rede(page, abw, 'ulwarm5');
  for (const n of [1, 2, 3, 4, 5]) soll(await flag('auZ' + n) === (f.wahl && n !== 2 ? 2 : 1), 'Nacht, Wahl ' + n);
  soll(await flag('auOf') === (f.wahl ? 2 : 1) && await ev(page, 'BGM===null&&S.map') === (f.wahl ? 'usrosine' : 'unterstadt'), 'Ofen in der Nacht');
  await ev(page, 'S.flags.auX1=S.flags.auX2=S.flags.auX3=1;0'); await pruefe(page, abw, 'nacht danach', ['unterstadt', 'usrosine']);
  soll(await ev(page, 'riss()') <= 20 && await ev(page, "S.riss.every(r=>!/^ul/.test(r))"), 'Risse');
  // Danach: alle drei Ausgänge, mit und ohne Siegel
  for (const [korn, siegel] of [[1, true], [3, true], [2, false]]) {
    await ev(page, `Object.assign(S.flags,{au:7,auEnde:1,auKorn:${korn}});S.seal=${siegel};0`); await pruefe(page, abw, 'danach ' + korn, ['unterstadt', ...HAEUSER]);
    for (const m of HAEUSER) { await ev(page, `S.map='${m}';placePlayer(5,11);0`); if (korn !== 2) await bild(`danach${korn}-${m}`); for (const id of JSON.parse(await ev(page, 'JSON.stringify(ents().filter(e=>e.talk&&!/_\\d$/.test(e.id)).map(e=>e.id))'))) await rede(page, abw, id, m); }
    for (const id of JSON.parse(await ev(page, "S.map='unterstadt';placePlayer(14,7);JSON.stringify(ents().filter(e=>/^ul/.test(e.id)&&!/^ultuer_us/.test(e.id)&&e.talk).map(e=>e.id))"))) await rede(page, abw, id, 'unterstadt');
  }
  soll(await ev(page, `BRF.mattis${f.wahl ? 2 : 1}.w(S.flags)&&!BRF.mattis${f.wahl ? 1 : 2}.w(S.flags)`), 'Brief von Mattis');
  soll(await ev(page, "TB.find(e=>e.k==='auabend').w(S.flags)"), 'Tagebuch');
  // Nachspielen setzt alles zurück
  soll(await ev(page, "Object.keys(S.flags).filter(k=>/^(auG|auZ|auAb|auTo|auTa|auSi|auOf|auMel|auBd)/.test(k)).every(k=>/^au[A-Z]/.test(k))"), 'Nachspielen vergisst etwas');
  await texte(page, f); log(f.name, abw.length ? 'ABWEICHUNGEN' : 'ok', abw.join('\n   ')); ergebnisse.push(...abw.map(a => f.name + ': ' + a)); await ctx.close();
}
// Alte Spielstände: einer aus Kapitel 3 und einer, der mitten im Keller des Kapitels steht (damals gab es keinen Suppenabend)
async function alt() {
  const { ctx, page } = await seite({ name: 'alt', lang: 'de' }), abw = [], st = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
  const lade = async s => { const start = page.url(); await page.goto(new URL('stil.css', start).href); /* erst raus aus dem Spiel, sonst überschreibt dessen Speichern beim Verlassen den Stand */ await page.evaluate(s => localStorage.setItem('sonnensiegel-v1', s), s); await page.goto(start); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); await page.keyboard.press('ArrowDown'); await sleep(150); await page.keyboard.press('Enter'); return warteAuf(page, "mode==='walk'", 8000); };
  if (!await lade(st)) abw.push('Stand aus Kapitel 3 lädt nicht'); await pruefe(page, abw, 'alt');
  const k = JSON.parse(st), d = k.S || k; Object.assign(d.flags, { au: 3, auW: 'o', auDo: 1, auDa: 1, auB1: 1, auB2: 1, auB3: 1, auB4: 1, auL1: 1, auL2: 1, auL3: 1 }); d.map = 'unterstadt'; d.x = 14; d.y = 9; d.chap = 3;
  if (!await lade(JSON.stringify(k))) abw.push('Stand im Kapitel lädt nicht'); await sleep(500); await bis(page, ruhig, 8000); await pruefe(page, abw, 'alt Keller'); await rede(page, abw, 'audorte', 'unterstadt'); if (await ev(page, 'S.flags.au') !== 3 || await ev(page, "S.flags.auAb||0")) abw.push('alter Stand verändert');
  await ev(page, "Object.assign(S.flags,{au:5,auBan:1,auNa:1,auX1:1,auX2:1,auX3:1});0"); await pruefe(page, abw, 'alt Nacht'); if (await ev(page, "ents().some(e=>/^ulz/.test(e.id))")) abw.push('alter Stand: Wiedersehen ohne Gefallen');
  await ev(page, "Object.assign(S.flags,{au:7,auEnde:1,auKorn:1});0"); await pruefe(page, abw, 'alt danach', ['unterstadt', ...HAEUSER]);
  log('alt', abw.length ? abw.join('\n') : 'ok'); ergebnisse.push(...abw.map(a => 'alt: ' + a)); await ctx.close();
}
const nur = ARG.nur && String(ARG.nur).split(',');
const alle = [{ name: 'orden-de', lang: 'de' }, { name: 'kreis-en', lang: 'en', fem: 1, w: 'k', wahl: 1 }, { name: 'daemmerung-en', lang: 'en', w: 'd' }];
await Promise.all([...alle.filter(f => !nur || nur.includes(f.name)).map(lauf), ...(!nur || nur.includes('alt') ? [alt()] : [])]);
await browser.close(); server.close();
if (deutschReste.size) ergebnisse.push('Deutsch im Englischen: ' + [...deutschReste.keys()].slice(0, 20).join(' | '));
if (fehler.length) ergebnisse.push('Fehler: ' + [...new Set(fehler)].slice(0, 5).join('\n'));
console.log(ergebnisse.length ? 'NICHT BESTANDEN\n' + ergebnisse.join('\n') : 'BESTANDEN'); process.exit(ergebnisse.length ? 1 : 0);
