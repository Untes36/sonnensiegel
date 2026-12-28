// Test für das Verfolgen von Nebenzielen, den Zielpfeil und die Weltkarte (js/verfolgen.js)
// Aufruf (im Ordner tests):  node verfolgen-test.mjs   (Bilder landen in tests/ergebnis)
// Benutzt den alten Spielstand stand-kap3.json, der das Feld S.ziel noch nicht kennt.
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

await Promise.all([['de', { width: 1000, height: 800 }, 2], ['en', { width: 390, height: 844 }, 2]].map(async ([lang, viewport, dsf]) => {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: dsf, hasTouch: lang === 'en', serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => {
    if (localStorage.getItem('sonnensiegel-v1')) return;
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, STAND]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fehler.push(lang + ': ' + m.text().slice(0, 300)); });
  const bild = async name => { await page.locator('#screen').screenshot({ path: path.join(OUT, `verfolgen-${name}-${lang}.png`) }); };
  const taste = async (k, ms = 180) => { await page.keyboard.press(k); await sleep(ms); };
  const laden = async () => {
    await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
    for (let i = 0; i < 60 && !await ev("mode==='title'&&stack.length>0"); i++) await sleep(100);
    await taste('ArrowDown'); await taste('Enter', 700);
    for (let i = 0; i < 80 && !await ev("mode==='walk'&&!busy&&!stack.length&&fade<.05"); i++) { if (await ev('stack.length>0')) await taste('Enter'); await sleep(100); }
  };
  const nach = async (m, x, y) => { await ev(`(()=>{S.map='${m}';placePlayer(${x},${y});GPc=null;return 1})()`); await sleep(400); };
  await laden();
  soll(await ev("mode==='walk'"), lang + ': alter Spielstand lädt');
  soll(await ev('!nebenziele().length&&!goalPoint().neben'), lang + ': ohne Auswahl gilt das Hauptziel');
  await bild('pfeil-haupt');

  // Jedes Nebenziel mit Ort muss auch wirklich zu einer Figur oder einem Ausgang führen
  // (auch mit allen Aufträgen der drei Seiten, allen Begleiterquests und in Kapitel 3)
  for (const [lage, code] of [['jetzt', ''], ['alle Aufträge', "for(const id in FQ)S.flags['fq_'+id]=1;S.pq={};for(const id in PQ)S.pq[id]=1;S.flags.tq=1;"], ['Aufträge abgeben', "S.flags.kdaem=1;for(const id in FQ)S.flags['fq_'+id]=2;"],
    ['Kapitel 3', "S.chap=3;for(const k of ['hexe','ch3','hauke','gunnar','bertold','bericht3','archivar','archiv','koloss','kgate','klamm','tarek_buch','stadt','brett','dorf','hirte'])S.flags[k]=1;S.flags.fq_o3=S.flags.fq_k3=S.flags.fq_d2=S.flags.fq_d3=1;S.ng=1;"]]) {
    const tot = JSON.parse(await ev(`(()=>{const merk=S;S=JSON.parse(JSON.stringify(S));const aus=[];let n=0;try{${code}
      const alt=S.map;for(const x of goalTeile().side){if(!x.z)continue;n++;if(!MAPS[x.z.map]){aus.push(x.k+': Karte');continue}
      S.ziel=x.k;const p=goalPoint();if(p.x==null&&x.z.map!==alt)aus.push(x.k+': kein Weg');S.map=x.z.map;const q=(goalTeile().side.find(y=>y.k===x.k)||{}).z;if(q&&q.id&&q.map===S.map&&!ents().some(e=>e.id===q.id))aus.push(x.k+': '+q.id+' fehlt');S.map=alt}}finally{S=merk}
      return JSON.stringify([n,...aus])})()`));
    soll(tot.length === 1, `${lang}: ${lage}: ${tot[0]} Nebenziele sind erreichbar ${tot.slice(1).join(', ')}`);
  }

  // Über das Menü auswählen
  const start = await ev('S.map'); await taste('Escape'); await bild('menue'); await taste('Enter', 300);
  soll(await ev("!!UI.querySelector('.zielm')"), lang + ': Zielauswahl öffnet sich'); await bild('auswahl');
  await taste('ArrowDown'); await taste('Enter', 300);
  const k = await ev('S.ziele[0]'); soll(!!k, lang + ': Nebenziel gewählt: ' + k);
  soll(await ev("zielTgts().map(z=>z.art).join()==='haupt,neben'"), lang + ': Hauptziel und Nebenziel sind markiert');
  // Drei weitere dazu, das fünfte wird abgelehnt, dann eins abwählen: Die übrigen behalten ihre Farbe
  for (let i = 0; i < 3; i++) { await taste('ArrowDown'); await taste('Enter', 300); }
  soll(await ev("zielTgts().map(z=>z.art).join()==='haupt,neben,gruen,lila,rosa'"), lang + ': vier Nebenziele gleichzeitig');
  await sleep(300); await bild('auswahl-vier');
  await taste('ArrowDown'); await taste('Enter', 300); soll(await ev('nebenziele().length===4&&S.ziele.length===4'), lang + ': ein fünftes wird abgelehnt');
  await taste('Escape'); await taste('Escape', 500); await sleep(1500); await bild('pfeile-fuenf');
  await nach('burg', 9, 8); await bild('pfeile-burg'); await nach('stadt', 20, 11); await bild('pfeile-stadt'); await nach('feld', 12, 9); await bild('pfeile-feld');
  await taste('Escape', 400); await bild('menue-vier'); await taste('Escape', 300);
  await taste('KeyK', 700); await bild('weltkarte-vier'); await taste('KeyK', 300);
  await ev("(()=>{run(()=>mapView(S.map));return 1})()"); await sleep(500); await bild('gebiet-vier'); await taste('Escape', 300);
  // Der Ort, an dem man steht, kommt in der Liste zuerst: zurück an den Anfang, damit die Reihenfolge dieselbe ist
  await ev(`(()=>{S.map='${start}';GPc=null;run(()=>zieleMenu());return 1})()`); await sleep(300);
  await taste('ArrowDown'); await taste('ArrowDown'); await taste('Enter', 300);
  soll(await ev("zielTgts().map(z=>z.art).join()==='haupt,neben,lila,rosa'"), lang + ': Abwählen lässt die anderen Farben stehen');
  await taste('ArrowDown'); await taste('Enter', 300); await taste('ArrowDown'); await taste('Enter', 300);
  await taste('ArrowUp'); await taste('ArrowUp'); await taste('ArrowUp'); await taste('ArrowUp'); await taste('Enter', 300);
  soll(await ev("zielTgts().map(z=>z.art).join()==='neben'"), lang + ': Hauptziel lässt sich abwählen');
  await sleep(1700); await bild('auswahl-aktiv');
  await taste('Escape'); await taste('Escape', 500); await bild('pfeil-neben');
  if (lang === 'en') { const t = await page.locator('#screen .goalc').innerText(); soll(/^Side Goal: /.test(t) && !/[äöüß]/.test(t), 'en: Hinweiszeile „' + t + '“'); }
  // Bleibt nach dem Neuladen erhalten
  await ev('save()'); await laden(); soll(await ev('S.ziele[0]') === k && await ev('S.zielOhne===1'), lang + ': Auswahl steht im Spielstand');
  await taste('KeyK', 700); await bild('weltkarte'); soll(await ev("!!UI.querySelector('.weltk')"), lang + ': Weltkarte öffnet sich');
  await taste('KeyK', 300); soll(await ev('!stack.length'), lang + ': Weltkarte schließt sich');
  await ev("(()=>{S.visAlt=S.vis;S.vis=Object.keys(WM);return 1})()"); await taste('KeyK', 700); await bild('weltkarte-alles'); await taste('Escape', 300);
  await ev("(()=>{S.vis=['burg','feld'];return 1})()"); await taste('KeyK', 700); await bild('weltkarte-anfang'); await taste('Escape', 300); await ev("(()=>{S.vis=S.visAlt;delete S.visAlt;return 1})()");

  // Gebietskarte aus dem Menü
  await taste('Escape', 300); await taste('ArrowDown'); await taste('Enter', 500); await bild('gebiet'); await taste('Escape', 300); await taste('Escape', 300); await taste('Escape', 300);
  soll(await ev('!stack.length'), lang + ': Gebietskarte öffnet und schließt sich');
  // Pfeil über einer Figur, am Ausgang und außerhalb des Bildes
  await ev("(()=>{S.ziel='arena';return 1})()");
  soll(await ev("zielTgts().map(z=>z.art).join()==='neben'&&!S.ziel&&S.ziele[0]==='arena'"), lang + ': altes Feld S.ziel wird übernommen');
  if (await ev("nebenziele().length>0")) { await nach('stadt', 20, 11); await bild('pfeil-figur'); await ev("(()=>{S.fog=S.fog||{};const m=MAPS.stadt.rows;S.fog[fogKey('stadt')]='1'.repeat(m.length*m[0].length);run(()=>mapView('stadt'));return 1})()"); await sleep(400); await bild('gebiet-stadt'); await taste('Escape', 300); await nach('stadt', 8, 12); await bild('pfeil-rand'); await nach('burg', 3, 8); await bild('pfeil-ausgang'); }
  // Geschafft: springt zurück zum Hauptziel
  await ev("(()=>{S.arena=S.arena||{};S.arena[2]=1;return 1})()"); await sleep(900);
  soll(await ev('!nebenziele().length&&!S.zielOhne&&!goalPoint().neben'), lang + ': erledigtes Nebenziel gibt den Pfeil zurück');
  // Auftrag vom Anschlagbrett: erst Gebiet, dann Brett
  await ev("(()=>{S.quest=S.quest||{};S.quest.schleimq={base:(S.kills||{}).schleim||0};S.flags.brett=1;S.ziel='q_schleimq';return 1})()");
  soll(await ev("zielTgt().map==='feld'"), lang + ': Auftrag führt ins Gebiet');
  await ev("(()=>{S.kills=S.kills||{};S.kills.schleim=(S.kills.schleim||0)+6;return 1})()");
  soll(await ev("zielTgt().map==='stadt'&&zielTgt().id==='brett'"), lang + ': fertiger Auftrag führt zum Brett');
  if (lang === 'en') soll(JSON.parse(await ev("JSON.stringify(goalTeile().side.map(x=>gT(x.t)).filter(t=>/[äöüß]|\\b(der|die|und|im|ist)\\b/.test(t)))")).length === 0, 'en: Nebenziele sind übersetzt');
  // Von zweien ist eins geschafft: Das andere bleibt markiert
  await ev("(()=>{S.ziele=['q_schleimq','stein0'];S.zielOhne=0;const x=goalTeile().side.find(x=>x.z&&x.k!=='q_schleimq');S.ziele[1]=x.k;S.quest.schleimq.done=1;return 1})()"); await sleep(900);
  soll(await ev("!S.ziele[0]&&nebenziele().length===1&&nebenziele()[0].art==='gruen'"), lang + ': ein geschafftes Nebenziel lässt das andere stehen');
  await ctx.close();
}));
await browser.close(); server.close();
console.log(fehler.length ? `\n${fehler.length} Fehler:\n` + fehler.join('\n') : `\nAlle ${n} Prüfungen bestanden.`);
process.exit(fehler.length ? 1 : 0);
