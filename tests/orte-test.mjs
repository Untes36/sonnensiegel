// Test für die belebten Orte (js/orte.js) und die großen Figuren (js/grossfiguren.js)
// Aufruf (im Ordner tests):  node orte-test.mjs
// Prüft je Gebiet und Kapitel: nichts steht in Mauern oder übereinander, alle Ausgänge und Figuren
// bleiben erreichbar, alle Texte haben eine Übersetzung. Dazu Bilder nach ergebnis/orte.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'orte'); fs.mkdirSync(OUT, { recursive: true });
const M = 'window.claude?.hot?.ready', haken = t => { const i = t.lastIndexOf(M); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p); if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); r.end(f.endsWith('.js') ? haken(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const abw = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SPIEL = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
async function seite(lang, stand) {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, serviceWorkers: 'block' });
  await ctx.addInitScript(([l, st]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 })); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', st); }, [lang, stand]);
  const page = await ctx.newPage();
  page.on('pageerror', e => abw.push('JS-Fehler: ' + String(e.stack).slice(0, 400))); page.on('console', m => { if (m.type() === 'error') abw.push('Konsole: ' + m.text().slice(0, 300)); });
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c);
  await sleep(500); await page.keyboard.press('ArrowDown'); await sleep(200); await page.keyboard.press('Enter');
  for (let i = 0; i < 60 && !await ev("mode==='walk'&&!!S"); i++) await sleep(150);
  await sleep(800); return { page, ev, ctx };
}
// alter Stand aus Kapitel 3: laden, dann Kapitel und Ort umstellen
const STUFEN = {
  2: "S.chap=2;S.seal=true;Object.assign(S.flags,{route:0,hexe:0,ch3:0,stein:0})",
  3: "S.chap=3;S.seal=true;Object.assign(S.flags,{route:0,hexe:1,ch3:1})",
  4: "S.chap=4;S.seal=false;Object.assign(S.flags,{route:1,hexe:1,ch3:1,stein:1})"
};
const ALLE = "Object.assign(S.flags,{intro:1,hirte:1,bericht:1,hauke:1,gunnar:1,bertold:1,minenwyrm:1,wk:1,wf1:1,wf2:1,kreisVerrat:1,jost:1,kesselIn:1,feld:1,dorf:1,bucht:1,pass:1,moor:1,wald:1,stadt:1,stadtR:1,klamm:1,mineIn:1,grabIn:1,wachtIn:1,hoehle:1,wolfNeu:0});";
const PRUEFE = `(()=>{const m=MAPS[S.map],W0=m.rows[0].length,H0=m.rows.length,E=ents(),bad=[],pos={},neu=new Set(ortEnts().map(e=>e.id));
  if(m.rows.some(r=>r.length!==W0))bad.push('Zeilen ungleich lang');
  for(const e of E){const k=e.x+','+e.y;if(pos[k]&&(neu.has(e.id)||neu.has(pos[k])))bad.push(e.id+' steht auf '+pos[k]);pos[k]=e.id;if(neu.has(e.id)&&e.prop!=='schloss'&&e.prop!=='sonnenbrunnen'&&SOLID.has(tileAt(m,e.x,e.y)))bad.push(e.id+' steckt in '+tileAt(m,e.x,e.y)+' '+k)}
  for(const e of ortEnts())if(!E.some(x=>x.id===e.id))bad.push(e.id+' verdeckt');
  const st=m.exits[0],seen={},q=[[st.x,st.y]];seen[st.x+','+st.y]=1;while(q.length){const[x,y]=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(x+a)+','+(y+b);if(seen[k])continue;const e=entAt(x+a,y+b);if(solidAt(x+a,y+b)&&!(e&&(e.foe||e.gate||e.item||e.chest))){seen[k]=0;continue}seen[k]=1;q.push([x+a,y+b])}}
  for(const x of m.exits)if(!seen[x.x+','+x.y])bad.push('Ausgang '+x.to+' nicht erreichbar');
  for(const e of E)if(e.talk&&!e.prop&&!e.spot&&![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>seen[(e.x+a)+','+(e.y+b)]))bad.push(e.id+' nicht erreichbar');
  return bad})()`;
// Schon vorher gesperrt: Felsen in der Klamm, Bischof vor dem Dom, Stollen in der Mine
const BEKANNT = /^(klamm Kapitel [23]: (Ausgang hoehle|kc6)|stadt Kapitel [23]: Ausgang dom) nicht erreichbar/;
const BILD = { dorf: [12, 12], feld: [16, 10], bucht: [8, 8], pass: [10, 9], moor: [9, 4], wald: [12, 2], garten: [14, 9], klamm: [9, 5], mine: [17, 3], wacht: [11, 10], stadt: [22, 6], thron: [9, 5], grab: [15, 12], kessel: [12, 9] };
async function orte() {
  const { page, ev, ctx } = await seite('de', SPIEL);
  if (!await ev("!!S&&mode==='walk'")) abw.push('Alter Spielstand lädt nicht');
  for (const st of [2, 3, 4]) for (const m in BILD) {
    if (m === 'thron' && st === 2) continue;
    await ev(ALLE + STUFEN[st] + `;S.clk=20;S.rb=0;S.map='${m}';besiedeln('${m}');placePlayer(${BILD[m]});stack.length=0;0`); await sleep(120);
    for (const b of await ev(PRUEFE)) if (!BEKANNT.test(`${m} Kapitel ${st}: ${b}`)) abw.push(`${m} Kapitel ${st}: ${b}`);
    const n = await ev('ortLeute().length'); if (m !== 'grab' && m !== 'stadt' && m !== 'kessel' && !n && !(m === 'wald' && st === 2) && !(m === 'garten' && st === 2) && !(m === 'klamm' && st < 4)) abw.push(`${m} Kapitel ${st}: keine Siedler`);
    if (m === 'kessel') { if (n) abw.push('Kessel ist besiedelt'); if (!await ev('isNight()&&nightA()>.5')) abw.push('Kessel ist nicht dunkel'); }
    if (st !== 3 || m === 'thron' || m === 'dorf') { await sleep(500); await page.screenshot({ path: path.join(OUT, `${m}-${st}.png`) }); }
  }
  await ev("S.map='thron';placePlayer(9,20);0"); await sleep(300); await page.screenshot({ path: path.join(OUT, 'thron-halle.png') });
  // Weidenau vor den Siedlern: Mühle steht still
  await ev("S.map='dorf';S.flags.bes_dorf=0;S.flags.route=0;S.chap=2;S.seal=true;placePlayer(12,13);0"); await sleep(300);
  for (const b of await ev(PRUEFE)) abw.push('dorf vorher: ' + b); await page.screenshot({ path: path.join(OUT, 'dorf-vorher.png') });
  // Laufen: 20 Sekunden zusehen, niemand landet in Mauern oder auf Kael
  await ev("S.flags.bes_dorf=1;S.chap=3;placePlayer(12,9);0"); const p0 = await ev("JSON.stringify(ents().filter(e=>GANG[e.id]||1).map(e=>[e.id,e.x,e.y]))");
  for (let i = 0; i < 20; i++) { await sleep(1000); const b = await ev("ents().filter(e=>(e.x===S.x&&e.y===S.y)||(GANG[e.id]&&SOLID.has(tileAt(MAPS.dorf,e.x,e.y)))).map(e=>e.id)"); for (const x of b) abw.push('Laufen: ' + x); }
  if (p0 === await ev("JSON.stringify(ents().map(e=>[e.id,e.x,e.y]))")) abw.push('Niemand läuft herum');
  // echter Übergang per go(): Flag wird gesetzt und mitgespeichert
  await ev("S.flags.bes_bucht=0;S.flags.owN_m1=1;run(()=>go('bucht',1,8));0"); await sleep(2500); if (!await ev("S.flags.bes_bucht===1&&JSON.parse(localStorage.getItem('sonnensiegel-v1')).flags.bes_bucht===1")) abw.push('Besiedlung wird nicht gespeichert');
  await ctx.close();
}
async function kampf([n, ids, karte]) { // Bilder der neuen Gegner
  const { page, ev, ctx } = await seite('de', SPIEL);
  await ev(`S.map='${karte}';placePlayer(9,9);battle(${JSON.stringify(ids)},{boss:1});0`); await sleep(3500); await page.screenshot({ path: path.join(OUT, `kampf-${n}.png`) });
  await ctx.close();
}
const KAEMPFE = [['minenwyrm', ['minenwyrm'], 'mine'], ['wyrm', ['wyrm', 'wyrm', 'golem'], 'mine'], ['huegelkoenig', ['huegelkoenig'], 'grab'], ['magnus', ['magnus', 'wolfsritter', 'kriegswolf'], 'dom'], ['gorm', ['arenawyrm'], 'stadt'], ['urdrache', ['urdrache'], 'klamm']];
async function englisch() { // alle neuen Texte übersetzt
  const { ev, ctx } = await seite('en', SPIEL);
  const r = await ev("[...Object.values(SIEDLER),HOF].flat().flatMap(s=>[s.n[0],...Object.values(s.t).flat().map(z=>z[0])]).concat([...Object.values(DEKO),SCHLOSS].flat().map(d=>d[5]),GRAEBER.map(x=>x[3]),['Schloss von Aurenhall']).filter(t=>/[äöüß]| (der|die|das|und|ist|nicht) /i.test(gT(t)))");
  for (const t of r) abw.push('Nicht übersetzt: ' + t); await ctx.close();
}
await Promise.all([orte(), englisch(), (async () => { for (const k of KAEMPFE) await kampf(k); })()]);
console.log(abw.length ? 'FEHLER (' + abw.length + ')\n' + [...new Set(abw)].join('\n') : 'Alles in Ordnung');
await browser.close(); server.close(); process.exit(abw.length ? 1 : 0);
