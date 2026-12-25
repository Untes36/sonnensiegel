// Test für Natur und Stadtplatz (js/natur.js, js/stadtplatz.js): Wind, Gras gibt nach, Tauben, freie Wege in Aurenhall, Tempo
// Aufruf (im Ordner tests):  node natur-test.mjs   (etwa eine halbe Minute)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const EINSTIEG = 'window.claude?.hot?.ready', STAND = JSON.parse(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'));
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p); if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  if (p !== '/js/start.js') { r.end(fs.readFileSync(f)); return; }
  const t = fs.readFileSync(f, 'utf8'), i = t.lastIndexOf(EINSTIEG); r.end(t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };
const fehler = [], ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
// Alter Spielstand: Kael steht zwischen den beiden Marktständen, wo jetzt ein großer Stand ist
const alt = { ...STAND, map: 'stadt', x: 4, y: 6 };
await ctx.addInitScript(s => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: 'de', lsel: 1, mus: 0, sfx: 0, vib: 0, wx: 1 })); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, JSON.stringify(alt));
const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300)));
await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms);
await vor(500); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
soll(await ev("mode==='walk'&&S.map==='stadt'&&S.x===4&&S.y===6"), 'alter Spielstand mitten im neuen Marktstand lädt');
await ev("S.flags.planTipp=1;onEnter=async()=>{};stack.length=0;UI.innerHTML='';busy=false;0"); await ev("tryMove('down');0"); await vor(600);
soll(await ev('S.y===7'), 'Kael kommt dort heraus'); await ev('busy=true;0');

// Aurenhall: Bei jedem Stand der Geschichte müssen Figuren und Ausgänge erreichbar bleiben
const r = JSON.parse(await ev(`(()=>{const F=S.flags,ch=S.chap,sl=S.seal,ck=S.clk,bad={};let n=0,q=7;const zf=()=>(q=(q*16807)%2147483647)/2147483647;
  for(let i=0;i<1500;i++){const m={};S.chap=1+i%4;S.seal=i%3>0;S.clk=(i%9)*45;const p=[.1,.3,.5,.7,.9][i%5];
    S.flags=new Proxy(m,{get(t,k){if(typeof k!=='string')return undefined;if(!(k in t))t[k]=zf()<p?(zf()*4|0)||1:undefined;return t[k]},has:()=>true});
    try{ents();ents();const E=ents(),R=MAPS.stadt.rows,zu=new Set(E.map(e=>e.x+','+e.y)),sp=e=>/^sp_|^st(dame|traeger|lini)/.test(e.id);n++;
      const lauf=z=>{const s=new Set(['13,8']),l=[[13,8]];while(l.length){const[x,y]=l.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(s.has(k)||!R[Y]||!R[Y][X]||SOLID.has(R[Y][X])||z.has(k))continue;s.add(k);l.push([X,Y])}}return s};
      const da=(s,e)=>s.has(e.x+','+e.y)||[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>s.has((e.x+a)+','+(e.y+b))),A=lauf(new Set(E.filter(e=>!sp(e)).map(e=>e.x+','+e.y))),B=lauf(zu);
      for(const e of[...E.filter(e=>e.talk&&!sp(e)),...MAPS.stadt.exits.map(x=>({...x,id:'Ausgang '+x.to}))])if(da(A,e)&&!da(B,e))bad[e.id]=1;
      const o={};for(const e of E){const k=e.x+','+e.y;if(o[k]&&(sp(e)||sp(o[k])))bad[e.id+' auf '+o[k].id]=1;o[k]=e}}catch(e){}}
  S.flags=F;S.chap=ch;S.seal=sl;S.clk=ck;return JSON.stringify([n,Object.keys(bad)])})()`));
soll(r[0] > 900 && !r[1].length, `Aurenhall: ${r[0]} Spielstände, nichts verstellt ${r[1].join(', ')}`);

// Tauben fliegen auf und kommen zurück
await ev("S.clk=20;placePlayer(4,8);0"); await vor(300); const ruhig = await ev("TAUBEN.every(p=>p.art==='pick')");
await ev('placePlayer(13,13);0'); await vor(300); const auf = await ev("TAUBEN.filter(p=>p.art==='auf').length");
await ev('placePlayer(4,8);0'); await vor(17000); soll(ruhig && auf >= 3 && await ev("TAUBEN.every(p=>p.art==='pick')"), `Tauben: ${auf} fliegen auf, alle kehren zurück`);

// Gras gibt nach und richtet sich wieder auf
await ev("S.map='feld';S.clk=20;placePlayer(0,8);0"); await vor(200);
const [hx, hy] = JSON.parse(await ev("(()=>{const h=landBild('feld').natur.halm.filter(e=>!e.fein&&e.x>60&&e.x<420&&e.y>60&&e.y<250),z=h.map(e=>[e,h.filter(q=>Math.hypot(q.x-e.x,q.y-e.y)<10).length]).sort((a,b)=>b[1]-a[1])[0][0];return JSON.stringify([z.x>>4,z.y-6>>4])})()"));
await ev(`placePlayer(${hx},${hy});0`); await vor(250);
const druck = await ev("landBild('feld').natur.halm.filter(e=>Math.abs(e.b)>1).length"); await ev('placePlayer(0,8);0'); await vor(200);
await ev(`placePlayer(${hx + 4},${hy});0`); await vor(2500); const rest = await ev(`landBild('feld').natur.halm.filter(e=>Math.abs(e.b)>.2&&Math.abs(e.x-${hx * 16 + 8})<12&&Math.abs(e.y-${hy * 16 + 12})<12).length`);
soll(druck > 0 && rest === 0, `Gras: ${druck} Halme weichen aus und richten sich wieder auf`);

// Wind: mit Wetter bewegt sich das Bild, ohne nicht
const haltung = () => ev("landBild('feld').natur.baum.map(e=>ntHalt(wind(e.x,e.y))).join('')");
const a = new Set(); for (let i = 0; i < 12; i++) { a.add(await haltung()); await vor(250); } await ev('OPT.wx=0;0'); const b = new Set(); for (let i = 0; i < 4; i++) { b.add(await haltung()); await vor(250); } await ev('OPT.wx=1;0');
soll(a.size > 6 && b.size === 1, 'Wind weht, und mit „Wetter aus" steht alles still');

// Kein Baum verdeckt das Feld hinter sich, wenn man dort stehen kann (kahle Äste dürfen etwas höher ragen)
const v = JSON.parse(await ev("(()=>{const o=[];for(const k in MAPS){const L=landBild(k),R=MAPS[k].rows;for(const e of L.natur.baum){const x=Math.floor(e.x/16),y=e.k/16;if(y>0&&!'TYZ'.includes(R[y-1][x])&&e.y-e.q[3]<y*16-(e.q[0]==='kahl'?10:5))o.push(k+' '+x+','+y)}}return JSON.stringify(o)})()"));
soll(!v.length, 'Bäume verdecken keine Wege ' + v.slice(0, 5).join(' | '));
const z = JSON.parse(await ev("(()=>{const o=[];for(const k of Object.keys(MAPS)){S.map=k;const t0=performance.now();lsSpeicher.delete(k);const L=landBild(k);L.natur.baum.forEach(e=>e.s=ntSorte(...e.q));o.push([k,Math.round(performance.now()-t0)])}S.map='feld';return JSON.stringify(o.sort((a,b)=>b[1]-a[1]).slice(0,3))})()"));
soll(ntOk(z), 'Karten sind schnell gemalt: ' + z.map(q => q.join(' ') + ' ms').join(', ')); function ntOk(z) { return z[0][1] < 2500; }
await vor(300); soll(!fehler.length, 'ohne Fehler ' + fehler.slice(0, 2).join(' | '));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
