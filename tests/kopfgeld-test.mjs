// Test für die Kopfgeldjagden (js/kopfgeld.js, js/kopfgeldgegner.js)
// Aufruf (im Ordner tests):  node kopfgeld-test.mjs [--nur=schonen-de,altstand]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'kopfgeld'); fs.mkdirSync(OUT, { recursive: true });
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
  const ctx = await browser.newContext({ viewport: f.handy ? { width: 390, height: 780 } : { width: 1000, height: 800 }, serviceWorkers: 'block' });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf'];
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
const VON = { pass: '24,17', wald: '13,18', garten: '22,7' };
const REIHE = [['kgkeiler', 'feld', '1,8'], ['kgfaehr', 'moor', '24,10'], ['kgghul', 'kessel', '12,1'], ['kgwurm', 'pass', VON.pass], ['kgsack', 'wald', VON.wald], ['kghirsch', 'garten', VON.garten], ['kgjaegerin', 'feld', '1,8']];
const taste = async (page, k, n = 1) => { for (let i = 0; i < n; i++) { await page.keyboard.press(k); await sleep(120); } };
const brett = async (page, abw) => { const r = await ev(page, HIN('stadt', 'brett', '26,8')); if (r !== 'ok') abw.push('Brett: ' + r); await sleep(300); };
// Annehmen über das echte Menü: Kopfgelder öffnen, Aushang suchen, „Jagd annehmen“
async function annehmen(page, f, id, abw, bild) {
  await brett(page, abw); await page.keyboard.press('Enter');
  if (!await warteAuf(page, "!!UI.querySelector('.shopm')||stack.length>0", 5000)) { abw.push('Brett öffnet nicht'); return; }
  const oben = "[...UI.querySelectorAll('.shopm')].pop()", kopf = `${oben}&&${oben}.innerText.includes(gT('Anschlagbrett'))`;
  for (let t = 0; t < 100 && !await ev(page, kopf); t++) { await ev(page, "stack.length&&!UI.querySelector('.shopm')&&__bot();0"); await sleep(80); }
  await taste(page, 'ArrowDown'); await taste(page, 'Enter');
  const liste = `${oben}&&!(${kopf})&&${oben}.innerText.includes(gT(kgTitel('${id}')))`;
  for (let t = 0; t < 120 && !await ev(page, liste); t++) { await ev(page, `!UI.querySelector('.shopm')&&__bot();0`); await sleep(80); }
  if (!await ev(page, liste)) { abw.push(id + ' hängt nicht aus'); return; }
  if (bild) await shot(page, f.name + '-liste');
  await taste(page, 'ArrowDown', await ev(page, `kgHaengt().indexOf('${id}')`)); await taste(page, 'Enter');
  for (let t = 0; t < 120 && !await ev(page, "!!UI.querySelector('.kgp button')"); t++) { await ev(page, "!UI.querySelector('.shopm,.kgp')&&__bot();0"); await sleep(80); }
  await sleep(250); if (f.bilder) await shot(page, `${f.name}-aushang-${id}`);
  const breit = await ev(page, "(()=>{const p=UI.querySelector('.kgp');if(!p)return 'kein Aushang';const r=p.getBoundingClientRect(),z=p.querySelector('.kgz').getBoundingClientRect(),b=p.querySelector('button').getBoundingClientRect();return r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1||[...p.querySelectorAll('button')].some(k=>k.getBoundingClientRect().bottom>r.bottom)||p.scrollHeight>p.clientHeight+2||p.scrollWidth>p.clientWidth+2?'Aushang ragt hinaus':''})()");
  if (breit) abw.push(`${id}: ${breit}`);
  await taste(page, 'Enter'); await sleep(200);
  if (await ev(page, `S.flags.kg_${id}`) !== 1) abw.push(id + ' nicht angenommen');
  for (let t = 0; t < 20 && !await ev(page, ruhig); t++) await taste(page, 'Escape');
}
const heil = "for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0";

async function jagd(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0'); await ev(page, KAP(3)); await ev(page, `__R.vorgabe=[[/Zuschlagen|Strike/,${f.weg}]];0`);
  if (f.fem) await ev(page, 'S.fem=1;0');
  const start = await ev(page, 'kgHaengt().join()'); if (start !== 'kgkeiler,kgfaehr') abw.push('am Anfang hängen: ' + start);
  const vorher = await ev(page, 'S.riss.length');
  for (const [i, [id, map, von]] of REIHE.entries()) {
    const w = f.weg && id !== 'kgkeiler';
    await annehmen(page, f, id, abw, i === 0 || i === 6); await ev(page, heil);
    const g0 = await ev(page, 'S.gold');
    const z = JSON.parse(await ev(page, `JSON.stringify((fqSide().find(z=>z.k==='${id}')||{}).z||{})`)); if (z.map !== map) abw.push(id + ': Pfeil zeigt falsch');
    const fig = id === 'kgjaegerin' ? 'kgkorb' : id, r = await ev(page, HIN(map, fig, von)); if (r !== 'ok') { abw.push(`${id}: ${r}`); continue; }
    if (await ev(page, `ents().findIndex(e=>e.id===${JSON.stringify(z.id)})<0`)) abw.push(id + ': Ziel des Pfeils fehlt');
    await sleep(700); if (f.bilder) await shot(page, `${f.name}-karte-${id}`);
    await page.keyboard.press('Enter'); await sleep(500);
    if (!await ev(page, 'stack.length>0||busy')) abw.push(id + ': Ansprechen öffnet nichts');
    if (f.bilder) { const t0 = Date.now(); while (Date.now() - t0 < 60000 && !await ev(page, '!!B&&!!UI.querySelector(".menu.cmd")')) { await ev(page, '__bot()'); await sleep(60); } await shot(page, `${f.name}-kampf-${id}`);
      const t1 = Date.now(); while (Date.now() - t1 < 200000 && await ev(page, '!!B')) { await ev(page, '__bot()'); await sleep(40); } await sleep(400); await shot(page, `${f.name}-danach-${id}`); }
    if (await bis(page, `S.flags.kg_${id}>1&&` + ruhig, 90000) !== 'ok') { abw.push(`${id} endet nicht`); break; }
    const soll = w ? 3 : id === 'kgjaegerin' ? 4 : 2, ist = await ev(page, `S.flags.kg_${id}`); if (ist !== soll) abw.push(`${id}: Zustand ${ist} statt ${soll}`);
    if (await ev(page, 'S.gold') !== g0) abw.push(id + ': Gold schon vor dem Brett');
    const st = await ev(page, `[bes('${id}').w,mbMax('${id}')]`); if (w && st[0] !== st[1]) abw.push(`${id}: Rückseite nicht voll (${st})`);
    if (await ev(page, `ents().some(e=>e.id==='${id}')`)) abw.push(id + ' steht noch da');
    if (soll === 2) { // Belohnung am Brett
      await ev(page, `(async()=>{S.map='stadt';await kgZahlen('${id}')})();0`); await sleep(200); await bis(page, `S.flags.kg_${id}===4&&` + ruhig, 20000);
      if (await ev(page, `S.gold-${g0}!==KG.${id}.gold`)) abw.push(id + ': falsche Belohnung');
    }
  }
  if (await ev(page, 'S.riss.length') !== vorher) abw.push('Risse verändert');
  if (await ev(page, "fqSide().some(z=>z.k.startsWith('kg'))")) abw.push('Nebenziel bleibt stehen');
  if (f.weg) { await ev(page, 'S.bw=(S.bw||0)+9;0'); await ev(page, 'run(kgBrett);0'); await sleep(200); await bis(page, 'S.flags.kgZwoelf===1', 20000); for (let t = 0; t < 30 && !await ev(page, ruhig); t++) await taste(page, 'Escape'); if (await ev(page, 'S.flags.kgZwoelf') !== 1) abw.push('Zwölf fehlt'); }
  // Monsterbuch: Rückseiten; Spielstand; Abspann; ohne Siegel ruht alles
  await ev(page, 'save();0');
  const buch = JSON.parse(await ev(page, "JSON.stringify(Object.keys(KG).map(id=>[id,mbHinten(id)]))"));
  if (f.lang === 'en') for (const [id, h] of buch) { const t = String(await ev(page, `trHtml(${JSON.stringify(String(h))})`)).replace(/<[^>]*>/g, ' '); if (deutsch(t)) deutschReste.set('Buch ' + id + ': ' + t.slice(0, 200), f.name); }
  const taf = JSON.parse(await ev(page, "(()=>{const f=JSON.stringify(S.flags);const T=absTafeln('licht').filter(t=>['Neun Schlaufen','Der Korbmacher'].includes(t.n)).map(t=>[gT(t.n),gT(t.t)]);return JSON.stringify(T)})()"));
  if (taf.length !== 2) abw.push('Abspann-Tafeln: ' + taf.length);
  const mehr = JSON.parse(await ev(page, "JSON.stringify([...TB.filter(e=>e.k==='kopfgeld').flatMap(e=>[e.n,...e.t]),...Object.keys(KG).flatMap(k=>[kgTitel(k),KG[k].a[0],KG[k].z[0],...LORE[k],...EN[k].lines,...FAEH[k].map(x=>x.n[0])])].map(t=>gT(t)))"));
  if (f.lang === 'en') for (const t of [...mehr, ...taf.flat()]) if (deutsch(t)) deutschReste.set(t, f.name);
  if (f.lang === 'en') for (const t of ['neu', 'gesucht', 'verschont', 'erledigt', 'Abholen!']) if (await ev(page, `gT('${t}')`) === t) deutschReste.set(t, f.name);
  await ev(page, 'S.seal=false;0'); if (await ev(page, "fqSide().some(z=>/^kg/.test(z.k))||kgAktiv()")) abw.push('ohne Siegel noch aktiv');
  await ev(page, 'delete S.flags.brettR;run(questBoard);0'); await sleep(200); await bis(page, ruhig, 60000);
  const alle = await texte(page, f);
  if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.find(t => /\bKael\b/.test(t)));
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Alter Spielstand aus Kapitel 3: Brett öffnen, annehmen, speichern, laden; später in Kapitel 4 ruht alles
async function altstand() {
  const f = { name: 'altstand', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  const laden = async () => { await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(200); } await bis(page, ruhig, 30000); };
  await ev(page, `localStorage.setItem('sonnensiegel-v1',${JSON.stringify(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'))});0`);
  await laden();
  if (await ev(page, 'S.seal!==true')) await ev(page, 'S.seal=true;0');
  await annehmen(page, f, 'kgkeiler', abw);
  await ev(page, 'save();0'); await laden();
  if (await ev(page, 'S.flags.kg_kgkeiler') !== 1) abw.push('Jagd nicht gespeichert');
  await ev(page, 'S.flags.route=1;S.chap=4;0'); if (await ev(page, "S.map='feld',ents().some(e=>e.id==='kgkeiler')||fqSide().some(z=>/^kg/.test(z.k))")) abw.push('Jagd in Kapitel 4 noch da');
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['schonen-de', () => jagd({ name: 'schonen-de', lang: 'de', weg: 1, bilder: 1 })],
  ['toeten-en-kaela', () => jagd({ name: 'toeten-en-kaela', lang: 'en', fem: 1, weg: 0, bilder: 1, handy: 1 })],
  ['schonen-en-kaela', () => jagd({ name: 'schonen-en-kaela', lang: 'en', fem: 1, weg: 1 })],
  ['toeten-de', () => jagd({ name: 'toeten-de', lang: 'de', weg: 0 })],
  ['altstand', () => altstand()],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Kopfgeld-Test\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n<details><summary>Texte</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
console.log(md.slice(0, 6000));
await browser.close(); server.close();
