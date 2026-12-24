// Automatischer Spieltest für „Das Sonnensiegel“ / Sunseal
//
// Aufruf (im Ordner tests):  npm install  &&  node spieltest.mjs
// Optionen:
//   --minuten=15       wie lange der Bot pro Lauf höchstens spielt (Echtzeit)
//   --sprachen=de,en   welche Sprachen
//   --laeufe=lauf-en   nur bestimmte Läufe (lauf-de, lauf-en, lauf-de-urteil)
//   --ohne-alt         alte Spielstände aus früheren Versionen nicht prüfen
//   --sichtbar         Browserfenster zeigen
//
// Was passiert:
//  1. Textprüfung: alle Texte im Spielcode werden durch die englische Übersetzung geschickt.
//     Was danach noch deutsch aussieht, landet im Bericht.
//  2. Durchspielen: ein Bot startet ein neues Spiel (Deutsch und Englisch), folgt der Zielhilfe,
//     kämpft mit "Auto" und drückt Texte weiter. Alles, was im Englischen auf dem Bildschirm
//     steht, wird auf deutsche Reste geprüft.
//  3. Speichern und Laden: Platz 1 speichern, Seite neu laden, "Fortsetzen" und "Spielstand laden"
//     prüfen, ob alles wieder da ist.
//  4. Alle Menüpunkte einmal öffnen.
//  5. Alte Spielstände: ältere Versionen des Spiels (aus der Git-Geschichte) kurz spielen,
//     deren Spielstand in die aktuelle Version laden und weiterspielen.
//  Dabei wird jeder JavaScript-Fehler mitgeschrieben.
//
// index.html wird dabei NICHT verändert: der Test-Haken wird nur beim Ausliefern eingefügt.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
let acorn = null; try { acorn = require('acorn'); } catch { }

const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const ARG = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const MINUTEN = +(ARG.minuten || 15);
const SPRACHEN = String(ARG.sprachen || 'de,en').split(',');
const OUT = path.join(HIER, 'ergebnis');
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) fs.rmSync(path.join(OUT, f), { recursive: true, force: true });
const BOT = fs.readFileSync(path.join(HIER, 'bot-im-spiel.js'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

// ---------- Deutsch-Erkennung ----------
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Sigrun', 'Ivette', 'Morla', 'Aurelian', 'Mara', 'Mila', 'Tomek', 'Hanne', 'Weidenau', 'Aurenhall', 'Jost', 'Hauke', 'Gunnar', 'Bertold', 'Oda'];
const DE_WORT = /\b(und|der|das|dem|den|des|nicht|ist|mit|ein|eine|einen|einem|ich|du|wir|ihr|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|dort|jetzt|mehr|wie|wer|oder|dein|deine|mein|meine|sein|seine|kein|keine|zum|zur|vom|beim|bist|habe|wurde|werden|euch|uns|dich|mich|dir|mir|ihn|ihm|gegen|über|unter|zurück|weiter|Ziel|Kampf|Stufe|Platz|leer|Gegenstand|Speichern|Laden|Schließen|Einstellungen)\b/;
function siehtDeutschAus(s) {
  let t = s; for (const n of NAMEN) t = t.split(n).join('');
  if (/[äöüßÄÖÜ]/.test(t)) return true;
  return DE_WORT.test(t);
}

// ---------- kleiner Webserver ----------
// Der Haken kommt vor den Einstiegspunkt: bei alten Versionen in index.html, seit v38 in js/start.js
const EINSTIEG = 'window.claude?.hot?.ready';
function haken(html) {
  const i = html.lastIndexOf(EINSTIEG);
  if (i < 0) { if (/<script src=/.test(html)) return html; throw new Error('Test-Haken: Einstiegspunkt nicht gefunden'); }
  return html.slice(0, i) + 'window.__ev=c=>eval(c);' + html.slice(i);
}
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
let aktuellesHtml = () => haken(fs.readFileSync(path.join(REPO, 'index.html'), 'utf8'));
// Bei alten Versionen kommen auch js/ und stil.css aus der Git-Geschichte (seit v38 ist das Spiel aufgeteilt)
let ALT = null; const altCache = new Map();
function altDatei(p) {
  const k = ALT + ':' + p; if (altCache.has(k)) return altCache.get(k);
  let b = null; try { b = execSync(`git show ${ALT}:${p}`, { cwd: REPO, maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { }
  altCache.set(k, b); return b;
}
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]);
  if (p === '/' || p === '/index.html') { r.writeHead(200, { 'content-type': 'text/html' }); r.end(aktuellesHtml()); return; }
  if (ALT && /^\/(js\/[a-z]+\.js|stil\.css)$/.test(p)) {
    const b = altDatei(p.slice(1)); if (!b) { r.writeHead(404); r.end(); return; }
    let t = b.toString(); if (p.startsWith('/js/') && t.includes(EINSTIEG)) t = haken(t);
    r.writeHead(200, { 'content-type': TYP[path.extname(p)] }); r.end(t); return;
  }
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  if (f.endsWith('.js') && path.dirname(f) === path.join(REPO, 'js')) { const t = fs.readFileSync(f, 'utf8'); if (t.includes(EINSTIEG)) { r.writeHead(200, { 'content-type': TYP['.js'] }); r.end(haken(t)); return; } }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL_ = `http://127.0.0.1:${server.address().port}/`;

// ---------- Bericht ----------
const B = { fehler: [], deutschStatisch: [], deutschLaufzeit: new Map(), laeufe: [], speichern: [], menues: [], alt: [], ungetestet: [] };

const browser = await chromium.launch({ headless: !ARG.sichtbar, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });

async function neueSeite(lang, label, vorher = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, serviceWorkers: 'block' });
  const opt = { lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 };
  await ctx.addInitScript(([opt, vorher]) => {
    if (sessionStorage.getItem('__init')) return; sessionStorage.setItem('__init', '1');
    localStorage.setItem('sonnensiegel-opt', JSON.stringify(opt));
    localStorage.setItem('sonnensiegel-mute', '1');
    for (const [k, v] of Object.entries(vorher)) localStorage.setItem(k, v);
  }, [opt, vorher]);
  const page = await ctx.newPage();
  page.on('pageerror', e => B.fehler.push({ wo: label, art: 'Absturz', text: String(e.stack || e).slice(0, 800) }));
  page.on('console', m => { if (m.type() === 'error') B.fehler.push({ wo: label, art: 'Konsole', text: m.text().slice(0, 800) }); });
  page.on('requestfailed', q => B.fehler.push({ wo: label, art: 'Datei fehlt', text: q.url() }));
  page.on('response', r => { if (r.status() >= 400 && !r.url().endsWith('favicon.ico')) B.fehler.push({ wo: label, art: 'Datei fehlt', text: r.status() + ' ' + r.url() }); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.__ev, null, { timeout: 15000 });
  await ev(page, BOT);
  return { ctx, page };
}
const ev = (page, code) => page.evaluate(c => window.__ev(c), code);
const info = page => ev(page, '__info()');
const taste = async (page, k, n = 1) => { for (let i = 0; i < n; i++) { await page.keyboard.press(k); await sleep(120); } };
async function warteAuf(page, code, ms = 15000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { if (await ev(page, code)) return true; await sleep(100); }
  return false;
}
async function bild(page, name) { try { await page.screenshot({ path: path.join(OUT, name + '.png') }); } catch { } }

// Neues Spiel über das echte Titelmenü (Tastatur), Schwierigkeit Leicht
async function neuesSpiel(page) {
  await warteAuf(page, "mode==='title'&&stack.length>0");
  await taste(page, 'Enter');            // Neues Spiel
  await taste(page, 'Enter');            // Kael
  await taste(page, 'ArrowUp'); await taste(page, 'Enter'); // Leicht
}

async function botSpielt(page, label, ms, sprache, bis = null) {
  const t0 = Date.now();
  let letztesZiel = '', zielSeit = Date.now(), overs = 0, letzteKarte = '', schritte = 0, stand = null;
  while (Date.now() - t0 < ms) {
    let r;
    try { r = await ev(page, '__bot()'); } catch (e) { B.fehler.push({ wo: label, art: 'Bot', text: String(e).slice(0, 300) }); await sleep(500); continue; }
    schritte++;
    if (r === 'ende') { log(label, 'Ende erreicht'); break; }
    if (schritte % 25 === 0) {
      stand = await info(page);
      if (bis && bis(stand)) break;
      if (stand.map && stand.map !== letzteKarte) { letzteKarte = stand.map; await bild(page, `${label}-karte-${stand.map}`); }
      if (ARG.debug && schritte % 200 === 0) log(label, JSON.stringify(stand), await ev(page, '__R.overs'));
      const z = stand.goal + '|' + stand.chap;
      if (z !== letztesZiel) { letztesZiel = z; zielSeit = Date.now(); log(label, 'Ziel:', stand.goal || '(keins)', '· Kapitel', stand.chap, '·', stand.lv); }
      const o = await ev(page, '__R.overs');
      if (o > overs) { overs = o; await bild(page, `${label}-niederlage-${o}`); }
      if (Date.now() - zielSeit > 360000) { log(label, 'steckt fest bei', stand.goal); await bild(page, `${label}-fest`); break; }
    }
    await sleep(r === 'warten' ? 60 : 25);
  }
  stand = await info(page).catch(() => null);
  const ende = await ev(page, "mode==='end'?(JSON.parse(localStorage.getItem('sunseal-meta')||'{}').ends||[]).join(','):''").catch(() => '');
  if (ende) { await sleep(800); await bild(page, `${label}-ende-karte`); }
  const R = await ev(page, '({texte:[...__R.texts],karten:[...__R.maps],overs:__R.overs,hilfe:__R.cheats})');
  if (sprache === 'en') for (const t of R.texte) if (siehtDeutschAus(t)) { const k = B.deutschLaufzeit.get(t) || new Set(); k.add(label); B.deutschLaufzeit.set(t, k); }
  return { stand, ende, karten: R.karten, niederlagen: R.overs, hilfe: R.hilfe, texte: R.texte.length, sekunden: Math.round((Date.now() - t0) / 1000) };
}

// ---------- 1. Textprüfung im Code ----------
async function textpruefung() {
  if (!acorn) { B.ungetestet.push('Textprüfung im Code (Paket acorn fehlt, bitte npm install)'); return; }
  // Spielcode: die Teile in js/ (seit v38) oder, bei alten Versionen, das große <script> in index.html
  const html = fs.readFileSync(path.join(REPO, 'index.html'), 'utf8');
  const teile = [...html.matchAll(/<script src="([^"?]+)[^"]*"><\/script>/g)].map(m => ({ datei: m[1], src: fs.readFileSync(path.join(REPO, m[1]), 'utf8'), vor: 0 }));
  if (!teile.length) {
    const src = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).sort((a, b) => b.length - a.length)[0];
    teile.push({ datei: 'index.html', src, vor: html.slice(0, html.indexOf(src)).split('\n').length - 1 });
  }
  const strs = new Map();
  const gehe = (n, inDict) => {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'VariableDeclarator' && n.id && /^I18N_/.test(n.id.name || '')) return;
    if (n.type === 'CallExpression' && n.callee && n.callee.type === 'MemberExpression' && n.callee.object.name === 'Object' && n.arguments[0] && /^I18N_/.test(n.arguments[0].name || '')) return;
    if (n.type === 'CallExpression' && n.callee && /^(mumBurst|mumStart|mumble|sfx|voxOf)$/.test(n.callee.name || '')) return; // nur Klang, kein sichtbarer Text
    if (n.type === 'Literal' && typeof n.value === 'string') add(n.value, n.loc.start.line, false, T);
    if (n.type === 'TemplateLiteral') add(n.quasis.map(q => q.value.cooked).join('{0}'), n.loc.start.line, true, T);
    for (const k in n) { if (k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => gehe(x)); else if (v && typeof v === 'object') gehe(v); }
  };
  const add = (s, line, tpl, T) => { if (!/Choose your language/.test(s) && s.length > 2 && siehtDeutschAus(s) && !strs.has(s)) strs.set(s, { datei: T.datei, nr: teile.indexOf(T), line: line + T.vor, tpl }); };
  let T;
  for (T of teile) gehe(acorn.parse(T.src, { ecmaVersion: 'latest', locations: true }));
  const { page, ctx } = await neueSeite('en', 'textpruefung');
  const liste = [...strs.entries()].map(([s, v]) => ({ s, ...v }));
  const res = await page.evaluate(liste => window.__ev(`(${(liste => liste.map(o => {
    let s = o.s;
    const one = x => { const y = gG(tr(x)); return y; };
    let out;
    if (/<[a-z]/i.test(s)) {
      const d = document.createElement('div'); d.innerHTML = s.replace(/\{0\}/g, '3');
      const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT); const parts = [];
      while (w.nextNode()) { const v = w.currentNode.nodeValue; if (v.trim()) parts.push(one(v)); }
      out = parts.join(' ‖ ');
    } else out = one(o.tpl ? s.replace(/\{0\}/g, '3') : s);
    return { ...o, en: out };
  })).toString()})(${JSON.stringify(liste)})`), liste);
  for (const o of res) if (siehtDeutschAus(o.en)) B.deutschStatisch.push(o);
  await ctx.close();
  log('Textprüfung:', liste.length, 'deutsche Texte im Code,', B.deutschStatisch.length, 'davon im Englischen noch deutsch');
}

// ---------- 2.–4. Durchspielen, Speichern/Laden, Menüs ----------
const MENUE = ['Ziele', 'Karte', 'Status', 'Aufstellung', 'Ausrüstung', 'Gegenstände', 'Erinnerungen', 'Tagebuch', 'Monsterbuch', 'Erfolge', 'Reisen', 'Speichern', 'Laden', 'Einstellungen'];
async function menuesOeffnen(page, label, sprache) {
  const erg = [];
  for (let i = 0; i < MENUE.length; i++) {
    if (!await warteAuf(page, "mode==='walk'&&!busy&&!stack.length&&!P.moving", 20000)) { erg.push([MENUE[i], 'Spiel war nicht frei']); continue; }
    const f0 = B.fehler.length;
    await ev(page, "act('menu');0"); await sleep(200);
    for (let k = 0; k < i; k++) await ev(page, "act('down');0");
    await ev(page, "act('ok');0"); await sleep(400);
    await ev(page, '__texte();0');
    await bild(page, `${label}-menue-${i + 1}`);
    let n = 0; while (n++ < 12 && await ev(page, 'stack.length>0')) { await ev(page, "act('cancel');0"); await sleep(150); }
    erg.push([MENUE[i], B.fehler.length > f0 ? 'FEHLER' : 'ok']);
  }
  if (sprache === 'en') { const t = await ev(page, '[...__R.texts]'); for (const x of t) if (siehtDeutschAus(x)) { const k = B.deutschLaufzeit.get(x) || new Set(); k.add(label + ' (Menü)'); B.deutschLaufzeit.set(x, k); } }
  B.menues.push({ label, erg });
}

const KERN = "JSON.stringify({map:S.map,x:S.x,y:S.y,chap:S.chap,gold:S.gold,party:S.party.map(m=>[m.id,m.lv,m.xp]),items:S.items,flags:S.flags,memo:S.memo,fem:!!S.fem})";
async function speichernLaden(page, ctx, label, sprache) {
  const ok = await warteAuf(page, "mode==='walk'&&!busy&&!stack.length&&!P.moving", 120000);
  if (!ok) { B.speichern.push({ label, ergebnis: 'konnte nicht testen: Spiel wurde nicht frei' }); return page; }
  // Über das echte Menü in Platz 1 speichern
  await taste(page, 'KeyM'); await taste(page, 'ArrowDown', MENUE.indexOf('Speichern')); await taste(page, 'Enter');
  await sleep(300); await taste(page, 'Enter'); await sleep(300);
  if (await ev(page, "!!UI.querySelector('.menu.choice')")) await taste(page, 'Enter'); // überschreiben
  await sleep(300); await taste(page, 'Enter'); await sleep(200);
  let n = 0; while (n++ < 6 && await ev(page, 'stack.length>0')) { await taste(page, 'Escape'); }
  const vorher = await ev(page, KERN);
  const slot = await ev(page, "!!localStorage.getItem('sonnensiegel-s1')");
  // Neu laden und "Fortsetzen"
  await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT);
  await warteAuf(page, "mode==='title'&&stack.length>0");
  await taste(page, 'ArrowDown'); await taste(page, 'Enter');
  const w1 = await warteAuf(page, "mode==='walk'&&!!S");
  const nach1 = w1 ? await ev(page, KERN) : null;
  // Neu laden und "Spielstand laden" → Platz 1
  await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT);
  await warteAuf(page, "mode==='title'&&stack.length>0");
  await taste(page, 'ArrowDown', 2); await taste(page, 'Enter'); await sleep(300);
  await taste(page, 'ArrowDown'); await taste(page, 'Enter');
  const w2 = await warteAuf(page, "mode==='walk'&&!!S");
  const nach2 = w2 ? await ev(page, KERN) : null;
  await bild(page, `${label}-nach-laden`);
  const diff = (a, b) => { if (!b) return 'nicht geladen'; const A = JSON.parse(a), Bb = JSON.parse(b); const d = Object.keys(A).filter(k => JSON.stringify(A[k]) !== JSON.stringify(Bb[k])); return d.length ? 'Unterschiede bei: ' + d.join(', ') : 'gleich'; };
  B.speichern.push({ label, platz1: slot ? 'gespeichert' : 'FEHLT', fortsetzen: diff(vorher, nach1), laden: diff(vorher, nach2) });
  return page;
}

// Drei Läufe, damit alle drei Enden vorkommen:
//  lauf-de:      ganz normal (der Bot sammelt kaum Risse im Siegel → meist Ende „Das Licht“)
//  lauf-en:      Abkürzung: vor dem Finale werden die Risse auf 6 gesetzt, am Höhlenausgang „über die Berge“ → „Die Wahrheit“
//  lauf-de-urteil: wie lauf-en, aber am Höhlenausgang „Nach Aurenhall“ → „Das Urteil“
const LAEUFE = [
  { name: 'lauf-de', sprache: 'de' },
  { name: 'lauf-en', sprache: 'en', risse: true },
  { name: 'lauf-de-urteil', sprache: 'de', risse: true, vorgabe: [['Ausgang der Höhle|mouth of the cave', 1]] },
];
async function lauf(L) {
  const label = L.name, sprache = L.sprache;
  log('Starte', label);
  const { page, ctx } = await neueSeite(sprache, label);
  if (L.vorgabe) await ev(page, `__R.vorgabe=${JSON.stringify(L.vorgabe)};0`);
  await neuesSpiel(page);
  const t0 = Date.now(), rest = () => Math.max(30000, MINUTEN * 60000 - (Date.now() - t0));
  // Teil 1: bis Kapitel 3, dann Menüs und Speichern/Laden mitten im Spiel
  const r = await botSpielt(page, label, rest(), sprache, st => st.chap >= 3 && st.mode === 'walk' && !st.stack && !st.busy);
  B.laeufe.push({ label: label + ' (bis Kapitel 3)', ...r });
  if (!r.ende) {
    if (!STAND3 && !ARG['stand-fest']) { STAND3 = await ev(page, 'JSON.stringify(S)'); log(label, 'Spielstand in Kapitel 3 für die Weichen gemerkt'); }
    await menuesOeffnen(page, label, sprache);
    await speichernLaden(page, ctx, label, sprache);
    if (L.vorgabe) await ev(page, `__R.vorgabe=${JSON.stringify(L.vorgabe)};0`);
    if (L.risse) { await ev(page, "S.riss=Array.from({length:22},(_,i)=>'t'+(i+1));0"); }
    // Teil 2: nach dem Laden weiter bis zum Ende
    const r2 = await botSpielt(page, label + '-teil2', rest(), sprache);
    B.laeufe.push({ label: label + ' (nach Laden bis zum Schluss)' + (L.risse ? ' · Abkürzung: Risse im Siegel auf 22 gesetzt' : ''), ...r2 });
  }
  await ctx.close();
}

// ---------- 5. Weichen: alle Enden, Bünde und Tarek-Wege ----------
// Ausgangspunkt ist der Spielstand aus Kapitel 3 (aus lauf-de oder aus der Datei tests/stand-kap3.json).
// Für jede Weiche werden Bund, Ruf, Risse und Tarek-Begegnungen gesetzt, dann spielt der Bot bis zum Ende.
let STAND3 = null;
const RISSE22 = ['vogel', 'puppe', 'seite', 'brot', 'logbuch', 'brief', 'urkunde', 'buch', 'kette', 'muschel', 'karte', 'gebet', 'wiegenlied', 'schattenlied', 'erz', 'bergmann', 'tafel', 'ignacius', 'nacht', 'wagen', 'glas', 'hain'];
const TAREK = { freund: { tarek1: 1, tarek2: 1, tarek3: 1, tarekG: 3, tarekB: 0 }, feind: { tarek1: 1, tarek2: 1, tarek3: 1, tarekG: 0, tarekB: 3 } };
const NEUTRAL = [['bietet Kael an|offers Kael a place', 1], ['gehört zum|belongs to the', 1]];
const WEICHEN = [
  { name: 'licht-orden', ende: 'licht', bund: 'orden', ruf: { ruf_orden: 3 }, risse: 2, tarek: 'feind', wahl: [] },
  { name: 'licht-daemmerung', ende: 'licht', bund: 'daemmerung', ruf: { kontakt_daemmerung: 2 }, risse: 0, tarek: 'freund', wahl: [] },
  { name: 'wahrheit-neutral', ende: 'wahrheit', bund: '', ruf: {}, risse: 22, tarek: 'freund', wahl: [['kann es jetzt abnehmen|can take it off now', 0], ['Ausgang der Höhle|mouth of the cave', 0]] },
  { name: 'urteil-kreis-tarek-hilft', ende: 'urteil', bund: 'kreis', ruf: { ruf_kreis: 2 }, risse: 22, tarek: 'freund', wahl: [['kann es jetzt abnehmen|can take it off now', 0], ['Ausgang der Höhle|mouth of the cave', 1], ['gesprungen auf dem Altar|cracked upon the altar', 0]] },
  { name: 'urteil-daemmerung-tarek-feind', ende: 'urteil', bund: 'daemmerung', ruf: { kontakt_daemmerung: 2 }, risse: 22, tarek: 'feind', wahl: [['kann es jetzt abnehmen|can take it off now', 0], ['Ausgang der Höhle|mouth of the cave', 1]] },
  { name: 'urteil-orden-tarek-feind', ende: 'urteil', bund: 'orden', ruf: { ruf_orden: 2 }, risse: 22, tarek: 'feind', wahl: [['kann es jetzt abnehmen|can take it off now', 0], ['Ausgang der Höhle|mouth of the cave', 1]] },
  { name: 'wandel-neutral-tarek-hilft', ende: 'wandel', bund: '', ruf: {}, boot: 2, risse: 22, tarek: 'freund', wahl: [['kann es jetzt abnehmen|can take it off now', 0], ['Ausgang der Höhle|mouth of the cave', 1], ['gesprungen auf dem Altar|cracked upon the altar', 1]] },
  { name: 'wandel-kreis-en-kaela', sprache: 'en', kaela: true, ende: 'wandel', bund: 'kreis', ruf: { ruf_kreis: 2 }, risse: 22, tarek: 'feind', wahl: [['kann es jetzt abnehmen|can take it off now', 0], ['Ausgang der Höhle|mouth of the cave', 1], ['gesprungen auf dem Altar|cracked upon the altar', 1]] },
];
B.weichen = [];
async function weiche(W) {
  const label = 'weiche-' + W.name, sprache = W.sprache || 'de';
  const st = JSON.parse(STAND3);
  Object.assign(st.flags, { bund: W.bund, ruf_orden: 0, ruf_kreis: 0, kontakt_daemmerung: 0, ...W.ruf, ...TAREK[W.tarek] });
  if (W.boot) st.flags.boot = W.boot;
  if (W.kaela) { st.fem = 1; st.party[0].n = 'Kaela'; }
  st.riss = RISSE22.slice(0, W.risse);
  // Mine und Sternenturm (Etage 5) prüfen die Läufe oben; hier geht es um die Enden
  Object.assign(st.flags, { mineLeute: 1, mineLied: 1, minenwyrm: 1, tw1: 1, tw2: 1, tw3: 1, tw4: 1, tw5: 1, tafel: 1 }); st.tmax = Math.max(st.tmax || 1, 6);
  const f0 = B.fehler.length;
  const { page, ctx } = await neueSeite(sprache, label, { 'sonnensiegel-v1': JSON.stringify(st) });
  await warteAuf(page, "mode==='title'&&stack.length>0");
  await taste(page, 'ArrowDown'); await taste(page, 'Enter');
  const ok = await warteAuf(page, "mode==='walk'&&!!S");
  let erg = { name: W.name, erwartet: W.ende };
  if (ok) {
    await ev(page, `__R.vorgabe=${JSON.stringify([...W.wahl, ...NEUTRAL])};run(bundFolgen);0`);
    const r = await botSpielt(page, label, Math.max(MINUTEN, 25) * 60000, sprache);
    const end = await ev(page, "JSON.stringify({bund:S.flags.bund||'',magnus:!!S.flags.magnus,tarekHilft:tarekHilft(),cassian:S.flags.cassianTreue,gruppe:S.party.map(m=>m.id)})").catch(() => '{}');
    erg = { ...erg, ende: r.ende || '—', karten: r.karten.length, niederlagen: r.niederlagen, hilfe: r.hilfe, ...JSON.parse(end), sekunden: r.sekunden };
  } else erg.ende = 'nicht geladen';
  erg.ok = erg.ende === W.ende;
  erg.fehler = B.fehler.length - f0;
  B.weichen.push(erg);
  log(label, erg.ok ? 'richtiges Ende' : 'FALSCHES Ende', erg.ende);
  await ctx.close();
}
async function weichenTesten() {
  if (!STAND3) { const f = path.join(HIER, 'stand-kap3.json'); if (fs.existsSync(f)) STAND3 = fs.readFileSync(f, 'utf8'); }
  if (!STAND3) { B.ungetestet.push('Weichen (kein Spielstand aus Kapitel 3)'); return; }
  fs.writeFileSync(path.join(OUT, 'stand-kap3.json'), STAND3);
  const liste = WEICHEN.filter(W => !ARG.weichen || String(ARG.weichen).split(',').includes(W.name));
  const n = +(ARG.parallel || 2);
  for (let i = 0; i < liste.length; i += n) await Promise.all(liste.slice(i, i + n).map(weiche));
}

// ---------- 6. Alte Spielstände ----------
const ALTE = String(ARG.alt || '0ab3d41,8da7f6f,401c00c,85bdb65,b713c04,81c3c13,b574f5e,a2abb34').split(',');
async function alteStaende() {
  for (const c of ALTE) {
    let alt; try { alt = execSync(`git show ${c}:index.html`, { cwd: REPO, maxBuffer: 1 << 26 }).toString(); } catch { B.alt.push({ version: c, ergebnis: 'Version nicht gefunden' }); continue; }
    const titel = execSync(`git log -1 --format=%ad·%s --date=format:%d.%m.%H:%M ${c}`, { cwd: REPO }).toString().trim().slice(0, 70);
    const label = 'alt-' + c;
    log('Alte Version', c, titel);
    // a) in der alten Version spielen
    aktuellesHtml = () => haken(alt); ALT = c;
    const f0 = B.fehler.length;
    const { page, ctx } = await neueSeite('de', label + '-alte-version');
    await sleep(800);
    const t0 = Date.now();
    while (Date.now() - t0 < 60000) { // einfacher Bot für alte Versionen: Texte weiter, sonst zufällig laufen
      const st = await ev(page, "({s:stack.length,m:mode,b:busy})").catch(() => ({}));
      if (st.s) { await page.keyboard.press('Enter'); await sleep(90); }
      else { const k = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'][Math.floor(Math.random() * 4)]; await page.keyboard.down(k); await sleep(350); await page.keyboard.up(k); }
    }
    const saves = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => /^(sonnensiegel-(v1|s\d)|sunseal-meta)$/.test(k)).map(k => [k, localStorage.getItem(k)])));
    B.fehler.splice(f0); // Fehler der alten Version interessieren nicht
    await ctx.close();
    aktuellesHtml = () => haken(fs.readFileSync(path.join(REPO, 'index.html'), 'utf8')); ALT = null;
    if (!saves['sonnensiegel-v1']) { B.alt.push({ version: c, titel, ergebnis: 'alte Version hat keinen Spielstand erzeugt' }); continue; }
    // b) in der aktuellen Version laden und weiterspielen
    const f1 = B.fehler.length;
    const p2 = await neueSeite('de', label, saves);
    await warteAuf(p2.page, "mode==='title'&&stack.length>0");
    await taste(p2.page, 'ArrowDown'); await taste(p2.page, 'Enter');
    const geladen = await warteAuf(p2.page, "mode==='walk'&&!!S");
    const st = geladen ? await info(p2.page) : null;
    await bild(p2.page, `${label}-geladen`);
    if (geladen) { await menuesOeffnen(p2.page, label, 'de'); await botSpielt(p2.page, label, 40000, 'de'); }
    B.alt.push({ version: c, titel, ergebnis: geladen ? `geladen (Karte ${st.map}, Kapitel ${st.chap})` : 'NICHT geladen', fehler: B.fehler.length - f1 });
    await p2.ctx.close();
  }
}

// ---------- Ablauf ----------
const start = Date.now();
try {
  await textpruefung();
  for (const L of LAEUFE) if (SPRACHEN.includes(L.sprache) && (!ARG.laeufe || String(ARG.laeufe).split(',').includes(L.name))) await lauf(L);
  if (!ARG['ohne-weichen']) await weichenTesten(); else B.ungetestet.push('Weichen (mit --ohne-weichen abgeschaltet)');
  if (!ARG['ohne-alt']) await alteStaende(); else B.ungetestet.push('Alte Spielstände (mit --ohne-alt abgeschaltet)');
} catch (e) { B.fehler.push({ wo: 'Testablauf', art: 'Test selbst', text: String(e.stack || e).slice(0, 800) }); console.error(e); }
await browser.close(); server.close();

// ---------- Bericht schreiben ----------
const md = [];
const fehlerGruppen = new Map();
for (const f of B.fehler) { const k = f.art + ': ' + f.text.split('\n').slice(0, 2).join(' '); const g = fehlerGruppen.get(k) || { ...f, wo: new Set(), n: 0 }; g.wo.add(f.wo); g.n++; fehlerGruppen.set(k, g); }
md.push(`# Spieltest ${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })}`, '');
md.push(`Dauer: ${Math.round((Date.now() - start) / 60000)} Minuten · höchstens ${MINUTEN} Minuten Bot-Spielzeit je Lauf`, '');
md.push('## Kurz gesagt', '');
md.push(`- JavaScript-Fehler: **${fehlerGruppen.size}** verschiedene`);
md.push(`- Deutsche Texte, die im Englischen nicht übersetzt werden (laut Code): **${B.deutschStatisch.length}**`);
md.push(`- Deutsche Texte, die im Englischen wirklich auf dem Bildschirm standen: **${B.deutschLaufzeit.size}**`);
for (const s of B.speichern) md.push(`- Speichern/Laden (${s.label}): Platz 1 ${s.platz1 || ''}, Fortsetzen ${s.fortsetzen || s.ergebnis}, Laden ${s.laden || ''}`);
for (const a of B.alt) md.push(`- Alter Spielstand ${a.version} (${a.titel || ''}): ${a.ergebnis}${a.fehler ? `, ${a.fehler} Fehler` : ''}`);
md.push('', '## Wie weit der Bot kam', '');
for (const l of B.laeufe) md.push(`- **${l.label}**: ${l.sekunden} s, Kapitel ${l.stand?.chap ?? '?'}, Karte ${l.stand?.map ?? '?'}, Ziel „${l.stand?.goal ?? ''}“, Gruppe ${l.stand?.lv ?? ''}${l.ende ? `; **Ende erreicht** (bisher gesehene Enden: ${l.ende})` : ''}; besuchte Karten: ${l.karten.join(', ')}; Niederlagen: ${l.niederlagen}${l.hilfe.length ? '; Hilfe: ' + l.hilfe.join(', ') : ''}`);
md.push('', '## Weichen: Enden, Bünde, Tarek', '');
if (!B.weichen.length) md.push('Nicht getestet.');
for (const w of B.weichen) md.push(`- ${w.ok ? '✓' : '✗'} **${w.name}**: erwartet „${w.erwartet}“, erreicht „${w.ende}“; Bund ${w.bund || 'neutral'}; Tarek ${w.tarekHilft ? 'hilft' : 'nicht auf Kaels Seite'}; Magnus ${w.magnus ? 'besiegt' : '—'}; Gruppe am Ende: ${(w.gruppe || []).join(', ')}; ${w.sekunden || 0} s${w.hilfe && w.hilfe.length ? '; Hilfe: ' + w.hilfe.join(', ') : ''}${w.fehler ? `; **${w.fehler} Fehler**` : ''}`);
md.push('', '## Menüs', '');
for (const m of B.menues) md.push(`- ${m.label}: ` + m.erg.map(([a, b]) => `${a} ${b}`).join(' · '));
md.push('', '## JavaScript-Fehler', '');
if (!fehlerGruppen.size) md.push('Keine.');
for (const [, g] of fehlerGruppen) md.push(`- **${g.art}** (${g.n}×, in ${[...g.wo].join(', ')}):`, '  ```', '  ' + g.text.replace(/\n/g, '\n  '), '  ```');
md.push('', '## Deutsch im Englischen: gesehen beim Spielen', '');
if (!B.deutschLaufzeit.size) md.push('Keine.');
for (const [t, w] of B.deutschLaufzeit) md.push(`- „${t}“ (${[...w].join(', ')})`);
md.push('', '## Deutsch im Englischen: laut Code', '', 'Texte aus dem Spielcode, die nach der Übersetzung noch deutsch aussehen. Datei und Zeilennummer, dann Original → Ergebnis. Manche sind Fehlalarme (z. B. Namen oder Texte, die nur im deutschen Spiel vorkommen).', '');
for (const o of B.deutschStatisch.sort((a, b) => a.nr - b.nr || a.line - b.line)) md.push(`- ${o.datei} Zeile ${o.line}: „${o.s.slice(0, 160)}“ → „${o.en.slice(0, 160)}“`);
if (B.ungetestet.length) md.push('', '## Nicht getestet', '', ...B.ungetestet.map(x => '- ' + x));
fs.writeFileSync(path.join(OUT, ARG.bericht || 'bericht.md'), md.join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'bericht.json'), JSON.stringify({ ...B, deutschLaufzeit: [...B.deutschLaufzeit].map(([t, w]) => ({ t, wo: [...w] })) }, null, 1));
log('Bericht:', path.join(OUT, ARG.bericht || 'bericht.md'));
process.exit(fehlerGruppen.size || B.weichen.some(w => !w.ok) ? 1 : 0);
