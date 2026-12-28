// Test für den zweiten Durchgang „Mit offenen Augen“ (js/offeneaugen.js)
// Aufruf (im Ordner tests):  node offeneaugen-test.mjs   (--nur=schluessel,auswahl,saetze,szenen-de,szenen-en,alt; mehrere Aufrufe dürfen gleichzeitig laufen)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'offeneaugen'); fs.mkdirSync(OUT, { recursive: true });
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
  await ctx.addInitScript(opt => { if (sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i', '1'); localStorage.setItem('sonnensiegel-opt', JSON.stringify(opt)); localStorage.setItem('sonnensiegel-mute', '1'); if (opt.meta) localStorage.setItem('sunseal-meta', JSON.stringify(opt.meta)); if (opt.stand) localStorage.setItem('sonnensiegel-v1', opt.stand); },
    { lang: f.lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1, meta: f.meta, stand: f.stand });
  const page = await ctx.newPage();
  page.on('pageerror', e => fehler.push(`${f.name}: ${String(e.stack || e).slice(0, 600)}`));
  page.on('console', m => { if (m.type() === 'error') fehler.push(`${f.name}: ${m.text().slice(0, 400)}`); });
  await page.goto(URL_); await page.waitForFunction(() => window.__ev);
  await ev(page, BOT);
  await warteAuf(page, "mode==='title'&&stack.length>0");
  return { ctx, page };
}
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Serana', 'Ivette', 'Oda', 'Almut', 'Runhild', 'Jutta', 'Lennart', 'Oskar', 'Grimbald', 'Balduin', 'Pia', 'Theda', 'Emil', 'Erlenbruch', 'Eschgrund', 'Alma', 'Gerold', 'Jorunn', 'Bente', 'Florian', 'Johanna', 'Paul', 'Ortwin', 'Rieke', 'Ekkehard', 'Elmar', 'Volkmar', 'Ottilie', 'Hartwig', 'Jobst', 'Lotte', 'Grete', 'Bertram', 'Wenzel', 'Fiete', 'Enno', 'Wiebke', 'Gesa', 'Jannik', 'Ole', 'Tilda', 'Fenja', 'Hauke', 'Ute', 'Clara', 'Kuno', 'Jule', 'Trine', 'Wendel', 'Grit', 'Hannes', 'Aurelian'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };


// ---------- Hilfen ----------
async function bis(page, bed, ms) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (await ev(page, bed).catch(() => false)) return 'ok';
    await sleep(r === 'warten' ? 60 : 25);
  }
  log('Hängt:', JSON.stringify(await ev(page, 'Object.assign(__info(),{ui:UI.innerText.slice(0,300),fade,pend:!!pending,flags:0})').catch(e => String(e).slice(0, 200))));
  return 'zeit';
}
const ruhig = "mode==='walk'&&!stack.length&&!busy&&!B";
const shot = (page, n) => page.screenshot({ path: path.join(OUT, n + '.png') });
async function texte(page, f) {
  const R = await ev(page, '({texte:[...__R.texts]})');
  if (f.lang === 'en') for (const t of R.texte) if (deutsch(t)) deutschReste.set(t, f.name);
  return R.texte;
}

const CARRY = fem => ({ ng: 1, lv: { kael: 30, lyra: 30, brann: 30 }, eq: {}, gear: {}, gold: 500, fem, bes: {}, up: {}, mat: {}, diff: 0, helmAus: {} });
const META = (ends, mehr = {}) => ({ ends, ach: [], carry: CARRY(0), ...mehr });
const nur = ARG.nur ? String(ARG.nur).split(',') : null, dran = n => !nur || nur.includes(n);
const soll = (ok, t) => { if (!ok) { ergebnisse.push(t); log('FEHLER', t); } };
// Neues Spiel+ im Titel: fünfter Eintrag, dann Figur
async function neuPlus(page, fem) {
  await ev(page, "[...UI.querySelectorAll('.menu button')].find(b=>/Neues Spiel\\+|New Game\\+/.test(b.textContent)).click();0"); await sleep(250);
  await ev(page, `[...UI.querySelectorAll('.menu button')].filter(b=>/Kael/.test(b.textContent))[${fem}].click();0`); await sleep(400);
}
const wahlDa = page => ev(page, "[...UI.querySelectorAll('.menu button')].some(b=>/offenen Augen|Open Eyes/.test(b.textContent))");
const GELAUFEN = "mode==='walk'&&!!S&&!!S.flags.intro&&!stack.length&&!busy";
// Der Testspieler kann gerade noch einen Schritt machen: erst dann starten, wenn nichts mehr läuft
const starte = async (page, code) => { await warteAuf(page, '!busy&&!stack.length&&!pending'); await ev(page, `(()=>{for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}${code}})();0`); await sleep(100); };
const leer = page => ev(page, '__R.texts.clear();0');
const hat = async (page, t) => (await ev(page, '[...__R.texts].join("\\n")')).includes(t);

// ---------- 1. Jeder alte Satz steht noch in einer Szene ----------
if (dran('schluessel')) {
  log('Schlüssel');
  const f = { name: 'schluessel', lang: 'de' }, { ctx, page } = await seite(f);
  const keys = JSON.parse(await ev(page, 'JSON.stringify(Object.keys(OA_SATZ))'));
  const src = fs.readdirSync(path.join(REPO, 'js')).filter(n => !['offeneaugen.js', 'texte.js'].includes(n)).map(n => fs.readFileSync(path.join(REPO, 'js', n), 'utf8')).join('\n');
  for (const k of keys) soll(src.includes(`'${k}'`), 'Satz gibt es nicht mehr: ' + k);
  await ctx.close();
}

// ---------- 2. Auswahl im Titel ----------
if (dran('auswahl')) for (const [name, meta, frage, wahl] of [['licht', META(['licht']), false, 0], ['wahr-auf', META(['licht', 'wahrheit']), true, 0], ['wahr-zu', META(['urteil']), true, 1], ['zu-spaet', META(['licht'], { augenFrei: 1 }), true, 0]]) {
  log('Auswahl', name);
  const f = { name, lang: 'de', meta }, { ctx, page } = await seite(f);
  await neuPlus(page, 0);
  soll(await wahlDa(page) === frage, `${name}: Frage ${frage ? 'fehlt' : 'kommt zu früh'}`);
  if (frage) { if (name === 'wahr-auf') await shot(page, 'auswahl'); if (wahl) await page.keyboard.press('ArrowDown'); await sleep(100); await page.keyboard.press('Enter'); await sleep(300); }
  await warteAuf(page, '!!S'); const auf = frage && !wahl;
  soll(!!(await ev(page, 'S.augen||0')) === auf, name + ': S.augen falsch');
  soll(await bis(page, GELAUFEN, 90000) === 'ok', name + ': Anfang endet nicht');
  soll(await hat(page, 'Kael träumt.') === auf, name + ': Traum falsch');
  soll(await hat(page, 'Wie hast du geschlafen') === auf, name + ': Aurelians Frage falsch');
  soll(await hat(page, 'Für das Licht.'), name + ': alter Text fehlt');
  soll(await ev(page, 'S.ng===1&&S.party[0].lv===30&&newState().augen===undefined'), name + ': Neues Spiel+ übernimmt nicht richtig');
  if (auf && name === 'wahr-auf') { // Speichern und Laden behält die Wahl
    await ev(page, 'save();0'); await page.reload(); await page.waitForFunction(() => window.__ev); await warteAuf(page, "mode==='title'&&stack.length>0");
    await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); soll(await warteAuf(page, "mode==='walk'&&S.augen===1"), 'Wahl geht beim Laden verloren');
  }
  await ctx.close();
}

// ---------- 3. Jeder neue Satz in beiden Sprachen und für beide Figuren ----------
if (dran('saetze')) for (const lang of ['de', 'en']) for (const fem of [0, 1]) {
  const f = { name: `saetze-${lang}-${fem}`, lang, meta: META(['wahrheit']) }; log(f.name);
  const { ctx, page } = await seite(f);
  const R = JSON.parse(await ev(page, `(()=>{S=newState();S.augen=1;S.fem=${fem};if(S.fem)S.party[0].n='Kaela';const a=[];
    for(const k in OA_SATZ)for(const x of['v','st','n'])for(const r of OA_SATZ[k][x]||[])a.push([r[1],gT(r[1])]);
    for(const k in OA_NAMEN){for(const r of OA_NAMEN[k].ja)a.push([r[1],gT(r[1])]);a.push([k,gT(RISS_K['oa_'+k])],[k,gT('„'+OA_NAMEN[k].n+'“')])}
    for(const k in OA_TB)a.push([k,gT(OA_TB[k][0])]);a.push(['tb',gT(TB[0].t[0])],['tb',gT(TB[0].r)],['tb',gT(TB[0].n)]);
    for(const r of UW_REDEN)if(/^oa/.test(r.id))for(const z of r.z)a.push([z[1],gT(z[1])]);
    for(const t of['Es ist nur ein Traum','Mit offenen Augen','Wie beim ersten Mal','Wie beginnt es diesmal?'])a.push([t,gT(t)]);S=null;return JSON.stringify(a)})()`));
  for (const [k, t] of R) { if (/[{}|]/.test(t)) soll(false, `${f.name}: Klammern in „${t}“`); if (lang === 'en' && deutsch(t)) soll(false, `${f.name}: deutsch geblieben „${t}“`); if (fem && /Kael(?!a)/.test(t)) soll(false, `${f.name}: Kael statt Kaela in „${t}“`); }
  log(R.length, 'Sätze'); await ctx.close();
}

// ---------- 4. Bekannte Szenen, echt gespielt ----------
const VOR = `Object.assign(S.flags,{intro:1,wolf:1,feld:1,dorf:1,wacht:1,jost:1,cassian:1,f1:1,f2:1,f3:1,riss22:1,h_riss:1,h_ruf:1,h_bond:1,nacht1:1,ttDone:1,bucht:1,pass:1,moor:1,wald:1,kerker:1,stadt:1,tarek1:1,brannstory:1})`;
const SZENEN = [
  // Name, Karte, Ort, Kapitel, Flag danach, Aufruf, erwarteter neuer Satz (de, en)
  ['hirte', 'dorf', '10,8', 1, 'hirte', 'bossHirte', 'So lag er im Traum da.', 'That’s how he lay there'],
  ['hauke', 'bucht', '8,8', 2, 'hauke', 'bossHauke', 'Hauke. Er hieß Hauke.', 'His name was Hauke.'],
  ['gunnar', 'pass', '8,8', 2, 'gunnar', 'bossGunnar', 'Es ist nicht der Wind.', 'It’s not the wind.'],
  ['bertold', 'moor', '8,8', 2, 'bertold', 'bossBertold', 'Ein alter Mann mit einer Laterne.', 'An old man with a lantern.'],
  ['hexe', 'wald', '12,6', 2, 'hexe', 'bossHexe', 'Und du bist trotzdem hergekommen?', 'And you came here anyway?'],
  ['koloss', 'kerker', '8,8', 3, 'koloss', 'bossKoloss', 'An seinem Feuer durfte ich', 'warm up by his fire']
];
for (const [lang, fem, ja] of [['de', 0, 1], ['en', 1, 0]]) if (dran('szenen-' + lang)) {
  const f = { name: `szenen-${lang}`, lang, meta: META(['wahrheit']) }; log(f.name);
  const { ctx, page } = await seite(f);
  await ev(page, `window.__fem=${fem};(async()=>{OA_WAHL=1;S=newState();OA_WAHL=0;S.ng=1;S.diff=0;S.fem=${fem};if(S.fem)S.party[0].n='Kaela';for(const id of['lyra','brann','cassian','wolf'])S.party.push(mkMember(id));for(const m of S.party){m.lv=70;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}${VOR};S.memo.push('brot');S.map='feld';mode='walk';placePlayer(9,10)})();0`);
  await sleep(500); await ev(page, `for(const x of UI.querySelectorAll('.box'))x.remove();stack.length=0;busy=false;fade=0;0`);
  await ev(page, `__R.vorgabe=[[/./,0],[/aus dem Traum|From the dream/,${ja ? 0 : 1}]];0`);
  // Geprüft werden die Szenen, nicht die Kampfstärke: Die Gegner halten nur kurz durch
  await ev(page, "for(const k of['hirte','hauke','gunnar','bertold','hexe','koloss','lyra','aurelian'])if(EN[k])EN[k].hp=60;0");
  for (const [n, map, xy, ch, flag, fn, de, en] of SZENEN) {
    if (ARG.szene && !String(ARG.szene).split(',').includes(n)) continue;
    await leer(page); await starte(page, `S.map='${map}';S.chap=${ch};placePlayer(${xy});run(${fn})`); log(f.name, n);
    if (n === 'hirte' || n === 'koloss') { const t0 = Date.now(); while (Date.now() - t0 < 30000) { if (await ev(page, "(()=>{__texte();if(UI.querySelector('.menu.choice'))return true;act('ok');return false})()")) break; await sleep(50); } // prüfen und drücken in einem Schritt, sonst wird die Frage versehentlich beantwortet
      await sleep(200); await shot(page, `${f.name}-${n}`); }
    soll(await bis(page, `!!S.flags.${flag}&&` + ruhig, 60000) === 'ok', `${f.name}/${n}: Szene endet nicht`);
    soll(await hat(page, lang === 'de' ? de : en), `${f.name}/${n}: neuer Satz fehlt`);
    soll(await ev(page, `S.flags.oaN_${n}===${ja ? 1 : 2}&&(S.riss||[]).includes('oa_${n}')===${!!ja}`), `${f.name}/${n}: Namensfrage falsch`);
    await texte(page, f);
  }
  // Tagebuch
  await ev(page, 'tbCheck();0'); soll(await ev(page, `tbList()[0].k==='traum'&&tbText(TB.find(e=>e.k==='weidenau'))===OA_TB.weidenau[0]`), f.name + ': Tagebuch');
  // Höhle: beide Ausgänge
  for (const rc of ja ? [22] : [3]) {
    await leer(page); log(f.name, 'finale', rc); await starte(page, `S.chap=4;S.riss=Array.from({length:rissFunde(${rc})},(_,i)=>'t'+i);S.flags.hoehle=1;S.map='hoehle';placePlayer(10,12);run(finale)`);
    soll(await bis(page, (rc === 22 ? 'S.flags.endB&&' : 'S.flags.lichtWeg&&') + ruhig, 60000) === 'ok', f.name + ': Finale endet nicht');
    soll(await hat(page, lang === 'de' ? 'Du hast mich darum gebeten' : 'You asked me to'), f.name + ': Lyras Versprechen fehlt');
    if (rc === 22) { soll(await hat(page, 'Mila. Tomek. Hanne.'), f.name + ': Namen der Kinder fehlen');
      await leer(page); await starte(page, 'run(talkLyraEnd)'); await bis(page, ruhig, 20000); soll(await hat(page, 'jedem ins Gesicht'), f.name + ': alle Namen genannt, aber nicht erwähnt');
      await leer(page); await ev(page, 'window.__abs=abspann;abspann=async()=>{};0'); await starte(page, 'run(endingB2)'); }
    else { soll(await hat(page, 'chose to call it a dream'), f.name + ': Entscheidungssatz fehlt');
      await leer(page); await starte(page, "__R.vorgabe=[[/./,1]];abspann=async()=>{};S.map='dom';placePlayer(9,8);run(bossAurelian)"); }
    soll(await warteAuf(page, '(__bot(),mode==="end"&&!!UI.querySelector(".card h3"))', 120000), f.name + ': kein Ende'); await sleep(300); await ev(page, '__texte();0');
    const karte = await ev(page, 'UI.querySelector(".card").innerText'); soll(/geahnt|suspected/.test(karte), f.name + ': Schlusskarte'); await shot(page, f.name + '-ende');
    soll(await ev(page, "(meta().ach||[]).includes('augen')"), f.name + ': Erfolg fehlt');
    if (lang === 'en') for (const z of karte.split('\n')) if (deutsch(z)) soll(false, 'Schlusskarte deutsch: ' + z);
  }
  await texte(page, f); await ctx.close();
}

// ---------- 5. Ohne die Wahl bleibt alles beim Alten, auch bei alten Spielständen ----------
if (dran('alt')) {
  log('Alter Spielstand');
  const st = JSON.parse(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8')), stand = typeof st === 'string' ? st : JSON.stringify(st.party ? st : Object.values(st)[0]);
  const f = { name: 'alt', lang: 'de', stand }, { ctx, page } = await seite(f);
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  soll(await warteAuf(page, "mode==='walk'&&!!S&&!busy"), 'alter Stand lädt nicht'); soll(await ev(page, '!S.augen&&GP()===[0,.78,.5,.26,.05][S.chap]'), 'alter Stand hat offene Augen');
  await leer(page); await ev(page, "S.map='kerker';S.flags.koloss=0;S.flags.kerker=1;placePlayer(8,8);for(const m of S.party){m.lv=70;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}run(bossKoloss);0"); await sleep(150);
  soll(await bis(page, '!!S.flags.koloss&&' + ruhig, 120000) === 'ok', 'alter Koloss endet nicht');
  soll(await hat(page, 'Er will, dass ich zweifle.') && !(await hat(page, 'aus dem Traum')), 'alter Stand zeigt neue Sätze');
  soll(await ev(page, "tbList().every(e=>e.k!=='traum')"), 'Traum steht im alten Tagebuch');
  await ctx.close();
}

await browser.close(); server.close();
for (const e of new Set(fehler)) console.log('JS-FEHLER', e);
for (const [t, n] of deutschReste) console.log('DEUTSCH in', n, '·', t);
console.log(ergebnisse.length || fehler.length || deutschReste.size ? `NICHT BESTANDEN: ${ergebnisse.length} Abweichungen, ${fehler.length} JS-Fehler, ${deutschReste.size} deutsche Reste` : 'ALLES BESTANDEN');
process.exit(ergebnisse.length || fehler.length ? 1 : 0);
