// Test der Aufträge für Orden, Alten Kreis und Dämmerung (js/fraktion.js)
// Aufruf (im Ordner tests):  node fraktion-test.mjs   (Optionen: --nur=name1,name2)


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
const NAMEN = ['Nyra', 'Emmerich', 'Gesa', 'Lind', 'Livia', 'Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia'];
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
// Hier geht es nur um die Aufträge: Beitritte werden abgelehnt (dafür gibt es bund-test.mjs)
// Eine Figur ansprechen und alles spielen lassen, bis wieder Ruhe ist
async function rede(page, map, id, vorgabe = []) {
  const da = await ev(page, `(()=>{S.map=${JSON.stringify(map)};GPc=null;const e=ents().find(e=>e.id===${JSON.stringify(id)});if(!e)return false;__R.vorgabe=${JSON.stringify([['\\|.*(Anschließen|Join)', 1], ['Weiter dienen|Keep serving', 0], ...vorgabe])};run(()=>e.talk());return true})()`);
  if (!da) return false;
  const t0 = Date.now(); let ruhig = 0;
  while (Date.now() - t0 < 180000) {
    if (await ev(page, frei).catch(() => false)) { if (++ruhig >= 4) break; await sleep(80); continue; }
    ruhig = 0; const r = await ev(page, '__bot()').catch(() => 'fehler'); await sleep(r === 'warten' ? 60 : 25);
  }
  return true;
}
const START = `(()=>{Object.assign(S.flags,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,stadt:1,benedikt:1,hedda:1,kreisHilfe:1,kdaem:1,ruf_orden:0,ruf_kreis:0,kontakt_daemmerung:0});
  S.chap=2;S.seal=true;S.gold=800;S.items.trank=20;for(const id of ['lyra','brann'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=24;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}save();return 1})()`;
const stand = page => ev(page, "JSON.stringify({o:[fq('o1'),fq('o2'),fq('o3')],k:[fq('k1'),fq('k2'),fq('k3')],d:[fq('d1'),fq('d2'),fq('d3')],ruf:[ruf('ruf_orden'),ruf('ruf_kreis'),ruf('kontakt_daemmerung')],riss:(S.riss||[]).slice(),gear:Object.keys(S.gear).filter(k=>S.gear[k]>0||S.party.some(m=>Object.values(m.eq).includes(k))),wl:!!S.flags.wiegenlied})").then(JSON.parse);

async function lauf(f, schritte, pruefe) {
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, START);
  if (f.extra) await ev(page, f.extra + ';0');
  const abw = [], ziele = [];
  for (const [map, id, vorgabe, nach] of schritte) {
    if (nach) await ev(page, nach + ';0');
    const ok = await rede(page, map, id, vorgabe || []);
    if (!ok) abw.push(`${id} auf ${map} nicht da`);
    const z = await ev(page, "(()=>{const d=document.createElement('div');d.innerHTML=goalHTML();trNode(d);return d.innerText})()");
    if (/Nebenziele|Side/.test(z)) ziele.push(z.split('\n').filter(l => /„|“|Order|Circle|Dusk|Orden|Kreis|Dämmerung/.test(l)).join(' | '));
  }
  const s = await stand(page);
  abw.push(...pruefe(s));
  await page.screenshot({ path: path.join(OUT, `fraktion-${f.name}.png`) });
  const R = await ev(page, '({texte:[...__R.texts]})');
  if (f.lang === 'en') for (const t of [...R.texte, ...ziele]) if (deutsch(t)) deutschReste.set(t, f.name);
  ergebnisse.push({ name: f.name, ok: !abw.length, abw, texte: [JSON.stringify(s), ...ziele.slice(0, 12), ...R.texte.slice(0, 50)] });
  log('Ende', f.name, abw.join('; ') || 'ok', JSON.stringify(s));
  await ctx.close();
}
const A = ['Auftrag|Task', 0];
const orden = () => lauf({ name: 'orden-de', lang: 'de' }, [
  ['burg', 'benedikt', [A]], ['feld', 'fqwagen'], ['burg', 'benedikt'],
  ['burg', 'benedikt', [A]], ['moor', 'fqemmerich', [['Emmerich', 0]]], ['burg', 'benedikt'],
  ['burg', 'benedikt', [A]], ['burg', 'benedikt', [A], 'S.chap=3'], ['dorf', 'fqinquis', [['Zeugnis', 0]]], ['burg', 'benedikt']],
  s => [s.o.join() !== '3,3,3' && 'Orden nicht alle abgeschlossen: ' + s.o, !s.gear.includes('ordensklinge') && 'Ordensklinge fehlt', !s.riss.includes('wagen') && 'Riss wagen fehlt', s.ruf[0] < 4 && 'Ruf Orden zu niedrig: ' + s.ruf[0]].filter(Boolean));
const kreis = () => lauf({ name: 'kreis-en', lang: 'en' }, [
  ['garten', 'hedda', [A]], ['wald', 'fqmw1'], ['wald', 'fqmw2'], ['wald', 'fqmw3'], ['garten', 'hedda'],
  ['garten', 'hedda', [A]], ['garten', 'fqlind'], ['feld', 'fqposten', [['inquisitor waits', 0]]], ['garten', 'hedda'],
  ['garten', 'hedda', [A], 'S.chap=3'], ['wald', 'fqhain']],
  s => [s.k.join() !== '3,3,3' && 'Kreis nicht alle abgeschlossen: ' + s.k, !s.gear.includes('wurzelreif') && 'Wurzelreif fehlt', !s.wl && 'Wiegenlied nicht gelernt', !['wurzel', 'flucht', 'hain'].every(r => s.riss.includes(r)) && 'Risse fehlen: ' + s.riss].filter(Boolean));
const daemmerung = () => lauf({ name: 'daemmerung-en-kaela', lang: 'en', fem: 1 }, [
  ['kessel', 'nyra', [A]], ['kessel', 'fqsg1'], ['kessel', 'fqsg2'], ['kessel', 'fqsg3'], ['kessel', 'nyra'],
  ['kessel', 'nyra', [A]], ['archiv', 'fqkasten', [['do with the seal', 0]]], ['kessel', 'nyra'],
  ['kessel', 'nyra', [A], 'S.chap=3'], ['moor', 'fqritual', [['sing louder', 1]]]],
  s => [s.d.join() !== '3,3,3' && 'Dämmerung nicht alle abgeschlossen: ' + s.d, !s.gear.includes('nachtglas') && 'Nachtglas fehlt', !['glas', 'weihe', 'ritual'].every(r => s.riss.includes(r)) && 'Risse fehlen: ' + s.riss].filter(Boolean));
// Andere Wege: Emmerich laufen lassen, für Gesa lügen, die Familie ausliefern, das Siegel melden, das Ritual stören
const andere = () => lauf({ name: 'andere-wege-de', lang: 'de' }, [
  ['burg', 'benedikt', [A]], ['feld', 'fqwagen'], ['burg', 'benedikt'], ['burg', 'benedikt', [A]], ['moor', 'fqemmerich', [['Emmerich', 1]]], ['burg', 'benedikt'],
  ['burg', 'benedikt', [A], 'S.chap=3'], ['dorf', 'fqinquis', [['Zeugnis', 1]]], ['burg', 'benedikt'],
  ['garten', 'hedda', [A], 'S.chap=2'], ['wald', 'fqmw1'], ['wald', 'fqmw2'], ['wald', 'fqmw3'], ['garten', 'hedda'], ['garten', 'hedda', [A]], ['garten', 'fqlind'], ['feld', 'fqposten', [['Inquisitor wartet', 2]]], ['garten', 'hedda'],
  ['kessel', 'nyra', [A]], ['kessel', 'fqsg1'], ['kessel', 'fqsg2'], ['kessel', 'fqsg3'], ['kessel', 'nyra'], ['kessel', 'nyra', [A]], ['archiv', 'fqkasten', [['mit dem Siegel', 1]]]],
  s => [s.o.join() !== '3,3,3' && 'Orden: ' + s.o, s.k[1] !== 3 && 'Familie: ' + s.k, s.k[2] !== 0 && 'Hain trotz Verrat angeboten', s.d[1] !== 3 && 'Siegel: ' + s.d, s.gear.includes('ordensklinge') && 'Ordensklinge trotz Lüge',
    !['deserteur', 'verhoer'].every(r => s.riss.includes(r)) && 'Risse fehlen: ' + s.riss].filter(Boolean));
// Bund: wer zum Orden gehört, bekommt von Hedda keinen Auftrag
const bundTest = () => lauf({ name: 'bund-orden', lang: 'de', extra: "S.flags.bund='orden'" }, [['garten', 'hedda', [A]]],
  s => [s.k[0] !== 0 && 'Hedda gab trotz Orden-Bund einen Auftrag'].filter(Boolean));

const saat = () => lauf({ name: 'saat-en', lang: 'en', extra: "S.flags.archiv=1;S.chap=3" }, [['archiv', 'saatbuch'], ['thron', 'saatbrief']],
  s => [!['saat', 'kasse'].every(r => s.riss.includes(r)) && 'Risse saat/kasse fehlen: ' + s.riss].filter(Boolean));
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const alle = { 'orden-de': orden, 'kreis-en': kreis, 'daemmerung-en-kaela': daemmerung, 'andere-wege-de': andere, 'bund-orden': bundTest, 'saat-en': saat };
await Promise.all(Object.entries(alle).filter(([n]) => !nur || nur.includes(n)).map(([, f]) => f()));
const md = ['# Test: Aufträge der drei Seiten', ''];
for (const e of ergebnisse) { md.push(`## ${e.ok ? '✓' : '✗'} ${e.name}`); for (const a of e.abw) md.push(`- ${a}`); md.push('', '<details><summary>Texte</summary>', '', ...e.texte.map(t => `- ${t}`), '', '</details>', ''); }
md.push('## JavaScript-Fehler', ...(fehler.length ? fehler.map(x => `- ${x}`) : ['Keine.']), '', '## Deutsche Reste im Englischen', ...(deutschReste.size ? [...deutschReste].map(([t, n]) => `- (${n}) ${t}`) : ['Keine.']));
fs.writeFileSync(path.join(OUT, 'fraktion-bericht.md'), md.join('\n'));
log('Bericht:', path.join(OUT, 'fraktion-bericht.md'));
await browser.close(); server.close();
process.exit(ergebnisse.every(e => e.ok) && !fehler.length ? 0 : 1);
