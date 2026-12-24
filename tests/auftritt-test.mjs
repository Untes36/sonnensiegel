// Test für Auftritte und Abgänge in Szenen (js/auftritt.js)
// Aufruf (im Ordner tests):  node auftritt-test.mjs   (Bilder landen in tests/ergebnis)
// Benutzt den alten Spielstand stand-kap3.json. Kämpfe werden übersprungen (immer gewonnen).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis'); fs.mkdirSync(OUT, { recursive: true });
const STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  r.end(f.endsWith('.js') ? haken(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const fehler = []; let n = 0;
const soll = (ok, t) => { n++; if (!ok) fehler.push(t); console.log(ok ? 'ok  ' : 'FEHLER', t); };


const DE = ['de', { width: 1000, height: 800 }], EN = ['en', { width: 390, height: 844 }];
for (const gruppe of [[[...DE, -1], [...EN, -1]], [0, 1, 2].map(i => [...DE, i])]) await Promise.all(gruppe.map(async ([lang, viewport, rundgang]) => {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: lang === 'en', serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => {
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, STAND]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fehler.push(lang + ': ' + m.text().slice(0, 300)); });
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `auftritt-${name}-${lang}.png`) });
  const taste = async (k, ms = 180) => { await page.keyboard.press(k); await sleep(ms); };
  const bis = async (c, ms = 8000) => { for (let i = 0; i < ms / 40; i++) { if (await ev(c)) return true; await sleep(40); } return false; };
  const ruhe = () => bis("mode==='walk'&&!busy&&!stack.length&&fade<.05&&!AU.geister.length&&!Object.keys(AU.gaeste).length");
  // Weiterdrücken, bis die Szene vorbei ist (nimmt immer die erste Antwort)
  const durch = async () => { for (let i = 0; i < 150 && await ev('busy'); i++) { await ev("(()=>{if(stack.length)act('ok');return 1})()"); await sleep(30); } return ruhe(); };
  // Neuer Stand aus der Datei, an einen Ort gestellt; code ändert Merkmale, szene startet
  const szene = async (map, x, y, code, start) => { await ev(`(()=>{S=fixState(JSON.parse(${JSON.stringify(STAND)}));S.clk=20;${code};S.map='${map}';placePlayer(${x},${y});return 1})()`); await sleep(120); if (start) await ev(`(()=>{run(async()=>{${start}});return 1})()`); };
  const gast = n => ev(`!!AU.gaeste['${n}']`), laeuft = n => ev(`(()=>{const q=AU.gaeste['${n}'];return !!(q&&q.b&&q.b.weg&&!auFertig(q.b))})()`);

  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  await bis("mode==='title'&&stack.length>0"); await taste('ArrowDown'); await taste('Enter', 700);
  for (let i = 0; i < 80 && !await ev("mode==='walk'&&!busy&&!stack.length&&fade<.05"); i++) { if (await ev('stack.length>0')) await taste('Enter'); await sleep(60); }
  soll(await ruhe(), lang + ': alter Spielstand lädt, niemand läuft beim Laden herum');
  await ev("(()=>{battle=async()=>{const p=mode;mode='battle';await sleep(60);mode=p;AU.kampf=true;for(const k in AU.gaeste)AU.frueher[k]={x:AU.gaeste[k].e.x,y:AU.gaeste[k].e.y};AU.gaeste={};return'win'};return 1})()");

  if (rundgang < 0) {
  // 1 · Gefährten treten neben Kael und schließen sich wieder an
  await szene('feld', 12, 9, "if(!has('brann'))S.party.push(mkMember('brann'))", "await Br('Test');await K('Test')");
  soll(await gast('Brann'), lang + ': Brann tritt neben Kael'); await sleep(450); await bild('gefaehrte');
  soll(await durch(), lang + ': Brann schließt sich wieder an');

  // 2 · Ivette kommt aus dem Nebel und gehört danach zur Gruppe
  await szene('wald', 12, 4, "S.party=S.party.filter(m=>m.id!=='ivette')", 'await ivetteJoin()');
  soll(await laeuft('Ivette'), lang + ': Ivette läuft herein'); await sleep(350); await bild('ivette');
  soll(await durch() && await ev("has('ivette')"), lang + ': Ivette ist dabei');

  // 3 · Lyra geht
  await szene('wald', 12, 4, "if(!has('lyra'))S.party.push(mkMember('lyra'))", "await Ly('Test');S.party=S.party.filter(m=>m.id!=='lyra');await Nar('Lyra verschwindet im Nebel.')");
  await sleep(300); await ev("(()=>{act('ok');act('ok');return 1})()"); await sleep(60); await ev("(()=>{if(!AU.gaeste.Lyra||!AU.gaeste.Lyra.geht)act('ok');return 1})()"); await sleep(250);
  soll(await ev("!!(AU.gaeste.Lyra&&AU.gaeste.Lyra.geht)"), lang + ': Lyra läuft hinaus'); await bild('lyra'); await durch();

  // 4 · Tarek und die Kinder fliehen aus Weidenau, erst beim Stichwort
  await szene('dorf', 19, 15, "S.chap=2;delete S.flags.hirte;delete S.flags.tarek1;S.seal=true", 'await tarekWeidenau()'); await sleep(250);
  soll(await ev("S.flags.tarek1===1&&AU.geister.filter(q=>q.wartet).length===3"), lang + ': Tarek und zwei Kinder stehen noch da, solange er spricht');
  await bild('tarek-1'); const flucht = () => ev("AU.geister.some(q=>q.geht&&q.b.weg)"); let rennt = false; for (let i = 0; i < 40 && await ev("AU.geister.some(q=>q.wartet)"); i++) { await ev("(()=>{if(stack.length)act('ok');return 1})()"); await sleep(10); }
  rennt = await flucht(); await sleep(120); await bild('tarek-2'); soll(rennt, lang + ': dann rennen sie davon'); await durch();

  // 5 · Besiegte lösen sich auf, statt wegzulaufen
  await szene('dorf', 7, 6, "S.chap=2;delete S.flags.f1;delete S.flags.hirte;S.seal=true", "await fightFoe(ents().find(e=>e.id==='f1'))"); await sleep(330);
  soll(await ev("AU.geister.some(q=>q.b&&q.b.art==='fall')||!AU.geister.length&&S.flags.f1===1"), lang + ': Besiegte lösen sich auf'); await bild('besiegt'); await durch();

  // 6 · Der Werwolf tritt zwischen den Bäumen hervor
  await szene('wald', 12, 9, "S.clk=260;delete S.flags.halbwolf;S.flags.wolfNein=0", 'await nwAngebot()'); await sleep(700);
  soll(await gast('Werwolf'), lang + ': Werwolf kommt ins Bild'); await bild('werwolf'); await durch();

  // 7 · Magnus kommt mit der Garde in die Kathedrale
  await szene('dom', 10, 5, "S.chap=4;S.seal=false;S.flags.route=1;S.flags.aurelBoss=1;S.flags.endB=1;S.flags.domHilfe=1;S.flags.domIn=1", 'await bossMagnus()'); await sleep(600);
  soll(await gast('Feldherr Magnus'), lang + ': Magnus läuft herein'); await bild('magnus-1'); await sleep(900); await bild('magnus-2'); await durch();

  // 8 · Kael geht durch einen Ausgang
  await szene('burg', 13, 9, '', ''); await ruhe();
  await ev("(()=>{const e=MAPS.burg.exits[0];S.x=e.x;S.y=e.y;placePlayer(e.x,e.y);S.dir=1;run(()=>go(e.to,e.tx,e.ty));return 1})()"); await sleep(120);
  soll(await ev('!!(AU.kael&&AU.kael.raus)'), lang + ': Kael läuft aus dem Bild'); const da = await durch(); if (!da) console.log(await ev("JSON.stringify([mode,busy,stack.length,fade,S.map,S.x,S.y,AU.geister.map(q=>q.e.id),Object.keys(AU.gaeste)])")); soll(da && await bis('!AU.kael', 1500), lang + ': und kommt auf der anderen Seite an');

  // 9 · Rundgang: jede Figur auf jeder Karte ansprechen. Meldet Gäste, die niemand erwartet, und hängende Szenen
  } else {
    const lagen = [['Kap. 1', 'S.chap=1;S.flags={intro:1};S.seal=true;S.party=S.party.filter(m=>["kael","lyra","brann"].includes(m.id))'], ['Kap. 3', ''], ['Kap. 4', 'S.chap=4;S.seal=false;S.flags.endB=1;S.flags.route=1']], gaeste = {};
    for (const [lage, code] of [lagen[rundgang]]) for (const m of JSON.parse(await ev("JSON.stringify(Object.keys(MAPS).filter(m=>m!=='rueck'))"))) {
      await szene(m, 1, 1, code, '');
      const ids = JSON.parse(await ev("JSON.stringify(ents().filter(e=>(e.look||e.lk)&&(e.talk||e.foe)).map(e=>e.id))"));
      for (const id of ids) {
        await ev(`(()=>{S=fixState(JSON.parse(${JSON.stringify(STAND)}));S.clk=20;${code};S.map='${m}';const e=ents().find(e=>e.id==='${id}');if(!e)return 0;const v=new Set(ents().map(q=>q.x+','+q.y)),f=auFelder(e.x,e.y,3).find(f=>f.d&&!v.has(f.x+','+f.y));if(!f)return 0;placePlayer(f.x,f.y);window.__e=e;return 1})()`);
        await sleep(40); await ev("(()=>{window.__g={};window.__t='';const e=window.__e;if(e)run(()=>e.foe?fightFoe(e):e.talk());return 1})()");
        for (let i = 0; i < 90 && await ev('busy'); i++) {
          const g = JSON.parse(await ev("(()=>{const g=Object.values(AU.gaeste).filter(q=>!auGefolge(q.w)).map(q=>q.w.name);if(stack.length)act(document.querySelector('.menu')&&!document.querySelector('.choice')?'cancel':'ok');return JSON.stringify(g)})()"));
          for (const n of g) (gaeste[n] = gaeste[n] || new Set()).add(`${lage} ${m}/${id}`); await sleep(12);
          if (await ev("S.map!=='" + m + "'||mode==='black'||mode==='title'||mode==='end'")) break;
        }
        if (await ev('busy')) { for (let i = 0; i < 240 && await ev('busy'); i++) { await ev("(()=>{if(stack.length)act(Math.random()<.5?'cancel':'ok');return 1})()"); await sleep(25); } if (await ev('busy')) { console.log('  noch offen:', lage, m, id, await ev('mode'), (await page.locator('#ui').innerText()).slice(0, 80)); await page.goto(page.url()); await page.waitForFunction(() => window.__ev); await bis("mode==='title'&&stack.length>0"); await taste('ArrowDown'); await taste('Enter', 700); await bis("mode==='walk'&&!busy"); await ev("(()=>{battle=async()=>{AU.kampf=true;return'win'};return 1})()"); } }
      }
    }
    console.log('Gäste im Rundgang (ohne Gefährten):'); for (const k in gaeste) console.log('  ', k, '<-', [...gaeste[k]].slice(0, 6).join(' | '));
  }
  await ctx.close();
}));
await browser.close(); server.close();
console.log(`\n${n - fehler.filter(f => !/^(de|en): .*Error/.test(f)).length} von ${n} Prüfungen in Ordnung`);
if (fehler.length) { console.log('Fehler:\n' + fehler.join('\n')); process.exit(1); }
