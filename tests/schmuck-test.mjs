// Test für den Schmuck aller Orte (js/ortsbild.js, js/ortsdeko.js)
// Aufruf (im Ordner tests):  node schmuck-test.mjs
// Viele zufällige Spielstände je Ort: Mit Schmuck bleibt alles erreichbar, was ohne ihn erreichbar war. Dazu Texte, Bilder und Zeitbedarf.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'schmuck'); fs.mkdirSync(OUT, { recursive: true });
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


const { page, ev, ctx } = await seite('de', SPIEL);
if (!await ev("!!S&&mode==='walk'")) abw.push('Alter Spielstand lädt nicht');
const HILFE = `window.__os=(m,n)=>{const M=MAPS[m],w=M.rows[0].length,h=M.rows.length,aus=new Set(),V=[[1,0],[-1,0],[0,1],[0,-1]],f0=JSON.stringify(S.flags),da=new Set();let summe=0;
  const F=['hirte','bericht','bericht1','boot','auEnde','auKorn','hauke','gunnar','bertold','hexe','ch3','route','stein','minenwyrm','jost','kesselIn','wk','wf1','wf2','kreisVerrat','endA','endB','lichtWeg','bes_'+m,'intro','maraBrot','drache','huegelkoenig'];
  let z=7;const zz=()=>(z=(z*16807)%2147483647)/2147483647;S.map=m;
  for(let i=0;i<n;i++){S.flags=JSON.parse(f0);S.chap=1+(zz()*4|0);S.seal=zz()<.6;S.clk=zz()<.5?9:200;for(const k of F){const q=zz();if(q<.45)S.flags[k]=1;else if(q<.55&&(k==='bericht1'||k==='boot'||k==='auKorn'))S.flags[k]=2;else delete S.flags[k]}if(zz()<.5){for(const o of ['dorf','bucht','stadt'])for(const p of ['ow_','owg_']){const a=owArt(o);if(a)S.flags[p+a]=1+(zz()*2|0)}}
    osMerk.map=null;let E;try{E=ents()}catch(e){aus.add('ents: '+String(e.stack).slice(0,200));continue}
    const O=E.filter(e=>String(e.id).startsWith('os_')),B=E.filter(e=>!String(e.id).startsWith('os_'));for(const e of O)da.add(e.prop+e.x+','+e.y);summe+=O.length;
    const weich=e=>e.foe||e.gate||e.item||e.chest,karte=(L)=>{const s=new Set();for(const e of L)if(!weich(e))s.add(e.x+','+e.y);return s};
    const flut=L=>{const zu=karte(L),s=new Set(),q=[];const a=M.exits[0]||{x:2,y:8};q.push([a.x,a.y]);s.add(a.x+','+a.y);while(q.length){const[x,y]=q.pop();for(const[c,d]of V){const X=x+c,Y=y+d,k=X+','+Y;if(X<0||Y<0||X>=w||Y>=h||s.has(k)||zu.has(k)||SOLID.has(tileAt(M,X,Y)))continue;s.add(k);q.push([X,Y])}}return s};
    const ohne=flut(B),mit=flut([...B,...O]),os=karte(O);for(const k of ohne)if(!mit.has(k)&&!os.has(k))aus.add(m+': Feld '+k+' abgeschnitten');
    for(const e of B){const g=s=>V.some(([a,b])=>s.has((e.x+a)+','+(e.y+b)));if((e.talk||e.chest||e.item||e.foe)&&g(ohne)&&!g(mit))aus.add(m+': '+e.id+' nicht mehr erreichbar')}
    for(const q in MAPS)for(const e of MAPS[q].exits||[])if(e.to===m&&os.has(e.tx+','+e.ty))aus.add(m+': Ding auf dem Ankunftsplatz '+e.tx+','+e.ty)}
  S.flags=JSON.parse(f0);osMerk.map=null;return{aus:[...aus],summe:summe/n,nie:OS_DINGE[m].filter(d=>!da.has(d[0]+d[1]+','+d[2])).map(d=>d[0]+' '+d[1]+','+d[2])}};0`;
await ev(HILFE); await ev('busy=true;0');
const karten = await ev('Object.keys(OS_DINGE)');
for (const m of karten) { const r = await ev(`__os('${m}',250)`); r.aus.forEach(x => abw.push(x)); console.log(`${m}: im Schnitt ${r.summe.toFixed(1)} Dinge` + (r.nie.length ? `, nie zu sehen: ${r.nie.join(' | ')}` : '')); }
// Jeder Text hat eine Übersetzung, jedes Ding eine Zeichnung und einen Text
for (const x of await ev("Object.values(OS_DINGE).flat().flatMap(([p,x,y,o={}])=>{const t=o.t||OS_ART[p]&&OS_ART[p].o.t||OS_TEXT[p],a=[];if(!ORT_BILD[p])a.push('keine Zeichnung: '+p);if(!t)a.push('kein Text: '+p);else{if(!t[1])a.push('nicht übersetzt: '+t[0]);I18N_D[t[0]]=t[1]}return a})")) abw.push(x);
// Zeitbedarf je Bild, mit und ohne Schmuck
await ev(ALLE + STUFEN[3] + ";S.clk=9;0");
for (const m of karten) {
  await ev(`stack.length=0;UI.innerHTML='';mode='walk';S.map='${m}';if('${m}'!=='kessel')besiedeln('${m}');{const e=MAPS['${m}'].exits[0]||{x:2,y:8};placePlayer(e.x,Math.min(e.y,MAPS['${m}'].rows.length-1))};0`); await sleep(260);
  const t = await ev("(()=>{const a=[];for(const an of[1,0]){const z=ortsZier,l=ortsLeben,d=ortsDunkel,o=osErlaubt;if(!an){ortsZier=()=>[];ortsLeben=ortsDunkel=()=>{};osErlaubt=()=>[]}drawWalk();const t=performance.now();for(let i=0;i<25;i++){now+=16;drawWalk()}a.push((performance.now()-t)/25);ortsZier=z;ortsLeben=l;ortsDunkel=d;osErlaubt=o}return a})()");
  console.log(`${m}: ${t[0].toFixed(1)} ms je Bild, ohne Schmuck ${t[1].toFixed(1)} ms`);
  if (t[0] > t[1] * 2 + 6) abw.push(`${m} ist langsam: ${t[0].toFixed(1)} statt ${t[1].toFixed(1)} ms`);
}
console.log(abw.length ? 'FEHLER (' + abw.length + ')\n' + [...new Set(abw)].slice(0, 60).join('\n') : 'Alles in Ordnung');
await browser.close(); server.close(); process.exit(abw.length ? 1 : 0);
