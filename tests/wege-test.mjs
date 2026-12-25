// Test: Niemand, der herumläuft oder herumsteht, versperrt einen Weg (js/orte.js, engstelle)
// Aufruf (im Ordner tests):  node wege-test.mjs
// Geht für jede Figur alle Felder durch, die sie erreichen kann, und prüft, ob von dort etwas abgeschnitten wird.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'wege'); fs.mkdirSync(OUT, { recursive: true });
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
const STUFEN = {
  2: "S.chap=2;S.seal=true;Object.assign(S.flags,{route:0,hexe:0,ch3:0,stein:0})",
  3: "S.chap=3;S.seal=true;Object.assign(S.flags,{route:0,hexe:1,ch3:1})",
  4: "S.chap=4;S.seal=false;Object.assign(S.flags,{route:1,hexe:1,ch3:1,stein:1})"
};
const ALLE = "Object.assign(S.flags,{intro:1,hirte:1,bericht:1,hauke:1,gunnar:1,bertold:1,minenwyrm:1,wk:1,wf1:1,wf2:1,kreisVerrat:1,jost:1,kesselIn:1,feld:1,dorf:1,bucht:1,pass:1,moor:1,wald:1,stadt:1,stadtR:1,klamm:1,mineIn:1,grabIn:1,wachtIn:1,hoehle:1,wolfNeu:0});";

const KARTEN = ['dorf', 'feld', 'bucht', 'pass', 'moor', 'wald', 'garten', 'klamm', 'mine', 'wacht', 'stadt', 'thron', 'kloster', 'taverne'];
// Erreichbare Felder und Figuren vom ersten Ausgang aus, mit fremd = Feld, das zusätzlich besetzt ist
const HILFE = `window.__wege=()=>{const m=MAPS[S.map],W=m.rows[0].length,H=m.rows.length,E=ents(),aus=[],V=[[1,0],[-1,0],[0,1],[0,-1]];
  const weich=e=>e.foe||e.gate||e.item||e.chest,name=e=>e.id+' ('+e.x+','+e.y+')';
  const fest=(x,y,ohne)=>{if(x<0||y<0||x>=W||y>=H||SOLID.has(tileAt(m,x,y)))return true;const e=entAt(x,y);return!!e&&e.id!==ohne&&!weich(e)};
  const flut=(ohne,zu)=>{const seen=new Set(),q=[];for(const s of m.exits.slice(0,1)){q.push([s.x,s.y]);seen.add(s.x+','+s.y)}while(q.length){const[x,y]=q.pop();for(const[a,b]of V){const k=(x+a)+','+(y+b);if(seen.has(k)||k===zu||fest(x+a,y+b,ohne))continue;seen.add(k);q.push([x+a,y+b])}}return seen};
  const L=[...ortLeute(),...(S.map==='dorf'&&besiedelt('dorf')?HUHN:[])];let n=0;
  for(const s of L){const e=E.find(e=>e.id===s.id);if(!e)continue;
    const alle=flut(s.id),felder=[[s.x,s.y]],da=new Set([s.x+','+s.y]);
    if(s.w)for(let i=0;i<felder.length;i++){const[vx,vy]=felder[i];GANG[s.id]={x:vx,y:vy,fx:vx,fy:vy,t0:0,ms:1,n:1e15};
      for(const[a,b]of V){const x=vx+a,y=vy+b,k=x+','+y;if(da.has(k)||Math.abs(x-s.x)>s.w||Math.abs(y-s.y)>s.w||solidAt(x,y)||(window.__alt?0:engstelle(x,y,vx,vy))||m.exits.some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<=1))continue;da.add(k);felder.push([x,y])}}
    delete GANG[s.id];
    for(const[x,y]of felder){n++;const mit=flut(s.id,x+','+y),weg=[...alle].filter(k=>k!==x+','+y&&!mit.has(k));
      if(weg.length)aus.push(s.id+' auf '+x+','+y+' versperrt '+weg.length+' Felder, z.B. '+weg[0]);
      for(const f of E)if((f.talk||f.item||f.chest)&&f.id!==s.id&&!f.id.startsWith('tvtheke')){const geht=S=>V.some(([a,b])=>S.has((f.x+a)+','+(f.y+b)));if(geht(alle)&&!geht(mit))aus.push(s.id+' auf '+x+','+y+' verdeckt '+name(f))}}}
  return{aus,n}};0`;
const { page, ev, ctx } = await seite('de', SPIEL);
if (!await ev("!!S&&mode==='walk'")) abw.push('Alter Spielstand lädt nicht');
await ev(HILFE);
if (process.argv[2] === 'alt') await ev('window.__alt=1;0'); // Gegenprobe ohne die neue Regel
let felder = 0;  // hinter der Theke steht Alheit mit Absicht
// Orte, die sich durch Taten verändern (js/ortswandel.js), in jeder Fassung
const WANDEL = { dorf: ['bericht1', 2], bucht: ['boot', 2], stadt: ['auKorn', 3] };
for (const st of [2, 3, 4]) for (const m of KARTEN) for (let w = 0; w <= (WANDEL[m]?.[1] || 0); w++) {
  await ev(ALLE + STUFEN[st] + `;S.clk=9;S.rb=0;S.flags.bericht1=S.flags.boot=S.flags.auKorn=S.flags.auEnde=0;S.map='${m}';besiedeln('${m}');gangMap='${m}';for(const k in GANG)delete GANG[k];stack.length=0;busy=true;0`);
  if (w) { await ev(`S.flags.auEnde=1;S.flags.${WANDEL[m][0]}=${w};0`); if (!await ev(`owArt('${m}')`)) abw.push(`${m} Fassung ${w} nicht aktiv`); }
  const r = await ev('__wege()'); felder += r.n; for (const x of r.aus) abw.push(`${m} Kapitel ${st}${w ? ' Fassung ' + w : ''}: ${x}`);
}
// Nebelwald in Echtzeit: Säger Oswin läuft, der Weg zur Lichtung bleibt frei
await ev(ALLE + STUFEN[3] + ";S.clk=9;S.rb=0;S.map='wald';besiedeln('wald');placePlayer(12,6);stack.length=0;busy=false;mode='walk';0");
const orte = new Set();
for (let i = 0; i < 150; i++) { const o = await ev("for(const k in GANG)GANG[k].n=0;const o=gangEnt(SIEDLER.wald[1]);o.x+','+o.y"); orte.add(o); await sleep(60); }
if (orte.size < 3) abw.push('Oswin läuft nicht mehr: ' + [...orte]); if (orte.has('12,4')) abw.push('Oswin steht im Durchgang');
await page.screenshot({ path: path.join(OUT, 'wald.png') });
await page.keyboard.down('ArrowUp'); await sleep(1500); await page.keyboard.up('ArrowUp');
if (await ev('S.y') > 4) abw.push('Kael kommt nicht zur Lichtung: ' + await ev("S.x+','+S.y"));
console.log(felder + ' Standplätze geprüft, Oswin war auf ' + [...orte].join(' '));
console.log(abw.length ? 'FEHLER (' + abw.length + ')\n' + [...new Set(abw)].join('\n') : 'Alles in Ordnung');
await browser.close(); server.close(); process.exit(abw.length ? 1 : 0);
