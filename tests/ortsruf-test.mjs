// Test für den Ruf in den Orten (js/ortsruf.js): Stufen, Grüßen, Tuscheln, Weglaufen, Preise, Menü, Englisch, Zeitbedarf
// Aufruf (im Ordner tests):  node ortsruf-test.mjs   (etwa eine halbe Minute; --bilder=ordner legt Bilder ab)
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
const fehler = [], ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
await ctx.addInitScript(s => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: 'de', lsel: 1, mus: 0, sfx: 0, vib: 0, wx: 1 })); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, JSON.stringify({ ...STAND, map: 'feld', x: 4, y: 8 }));
const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && fehler.push(m.text().slice(0, 300)));
await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms);
await vor(500); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
soll(await ev("mode==='walk'&&S.map==='feld'"), 'alter Spielstand lädt');
await ev("S.flags.planTipp=1;onEnter=async()=>{};onStep=async()=>{};stack.length=0;UI.innerHTML='';busy=false;0");

const BILDER = (process.argv.find(a => a.startsWith('--bilder=')) || '').slice(9), bild = async n => BILDER && page.screenshot({ path: path.join(BILDER, n + '.png') });
const GUT = { bericht1: 2, gesaV: 2, owg_w2: 1, boot: 2, owg_m2: 1, auEnde: 1, auKorn: 2, owg_a2: 1, kreisHilfe: 1, jost: 1, jostFrei: 1, oda: 1, hirte: 1, ruf_orden: 0, ruf_kreis: 2, fam: 2 };
const ARG = { bericht1: 1, gesaV: 1, owg_w2: 2, boot: 1, owg_m1: 2, auEnde: 1, auKorn: 3, owg_a3: 2, kreisVerrat: 1, hirte: 1, ruf_orden: 0, fam: 3, tvJunge: 2 };
const SICHER = JSON.stringify({ ...STAND.flags });
await ev(`window.__los=(m,F,o={})=>{S.flags={...${SICHER},planTipp:1,bes_dorf:1,bes_bucht:1,...F};S.quest={};S.arena={};S.rfS={};S.rfP={};S.map=m;S.chap=o.chap||3;S.seal=o.seal??true;S.clk=o.clk??60;stack.length=0;UI.innerHTML='';busy=false;mode='walk';placePlayer(o.x,o.y);P.moving=false;RF.map=null};0`);
// Kael läuft über freie Felder zu jemandem hin. Dabei wird in jedem Bild geprüft, ob alle auf erlaubten Feldern stehen
await ev(`window.__pr=()=>{const L=ents(),m=MAPS[S.map];for(const id in RF.l){const r=RF.l[id];if(SOLID.has(tileAt(m,r.x,r.y)))__F.push('fest '+id);if(r.x===S.x&&r.y===S.y)__F.push('auf Kael '+id);if(L.some(e=>e.id!==id&&e.x===r.x&&e.y===r.y))__F.push('doppelt '+id)}
  for(const b of RF.sp)__SP.add(b.art);__MAX=Math.max(__MAX,Object.keys(RF.l).length)};window.__F=[];window.__SP=new Set();window.__MAX=0;0`);
const weg = ziel => ev(`(()=>{const w=rfWege(S.x,S.y,60,rfZu('${ziel}')),e=ents().find(e=>e.id==='${ziel}');if(!e)return 'null';const n=[...w.values()].filter(n=>Math.abs(n[0]-e.x)+Math.abs(n[1]-e.y)===1).sort((a,b)=>a[2]-b[2])[0];return JSON.stringify(n?rfPfad(n):null)})()`).then(JSON.parse);
async function hin(ziel, max = 40) {
  for (let i = 0; i < max; i++) { const w = await weg(ziel); if (!w) return false; if (!w.length) return true; const [x, y] = w[0];
    await ev(`tryMove(${x}>S.x?'right':${x}<S.x?'left':${y}>S.y?'down':'up');0`); for (let t = 0; t < 12; t++) { await vor(34); await ev('__pr();0'); if (BILDER && !hin.b && await ev("S.map==='dorf'&&Object.values(RF.l).some(r=>now-r.t0<200)&&RF.sp.some(b=>b.art==='angst'&&now-b.ab>250)")) { hin.b = 1; await ev("for(const b of RF.sp)b.bis=now+4000;0"); await bild('flucht'); } if (!(await ev('P.moving'))) break; } }
  return false;
}
const neu = () => ev('__F=[];__SP=new Set();__MAX=0;0'), stand = async () => JSON.parse(await ev("JSON.stringify({F:__F,SP:[...__SP],MAX:__MAX,st:rfStufe(),p:rfProzent()})"));

// 1. Stufen
const st = JSON.parse(await ev(`(()=>{const r={};for(const[n,F]of[['gut',${JSON.stringify(GUT)}],['arg',${JSON.stringify(ARG)}]])for(const m of Object.keys(RF_TAT)){__los(m,F,{x:3,y:3});r[n+m]=[rfStufe(),rfProzent()]}return JSON.stringify(r)})()`));
console.log('  ', JSON.stringify(st));
soll(['feld', 'dorf', 'bucht', 'stadt', 'kloster'].every(m => st['gut' + m][0] === 2), 'gute Taten: überall beliebt'); soll(['feld', 'dorf', 'bucht', 'stadt'].every(m => st['arg' + m][0] === -2), 'schlechte Taten: überall gefürchtet');
soll(st.gutfeld[1] === -15 && st.argfeld[1] === 25 && st.argkloster[1] <= 0, 'Preise −15 % bis +25 %, im Kloster nie teurer');
soll(await ev("__los('dorf',{bericht1:null,owg_w1:0},{x:12,y:7});rfStufe()===0") && await ev("S.flags={};S.map='burg';rfStufe()===0"), 'ohne Taten kennt ihn kaum jemand');
soll(await ev("__los('stadt',{auR1:1},{x:12,y:7});(()=>{const m=S.map;for(const b of['kreis','daemmerung','',undefined,'orden']){S.flags.bund=b;for(const m of Object.keys(RF_TAT)){S.map=m;rfStufe()}}S.map=m;return true})()"), 'alle Bünde ohne Fehler');

// 2. Weidenau gefürchtet: Leute laufen weg und kommen zurück
await ev(`__los('dorf',${JSON.stringify(ARG)},{x:12,y:12})`); await vor(1500); await neu();
for (const z of ['lotte', 'bertram', 'hilde', 'pit', 'grete']) await hin(z, 14);
let e = await stand(); soll(e.st === -2 && e.MAX >= 2 && e.SP.includes('angst'), `Weidenau: bis zu ${e.MAX} laufen zugleich weg, Blasen: ${e.SP}`); soll(!e.F.length, 'niemand steht in Wänden, auf Kael oder auf anderen ' + [...new Set(e.F)].slice(0, 5));
soll(await hin('hilde', 60), 'Kael kann Leute trotzdem erreichen');
await ev("window.__h=JSON.stringify(Object.entries(RF.l).map(([k,r])=>[k,r.hx,r.hy]));{const q=MAPS.dorf.exits[0];placePlayer(Math.max(1,Math.min(MAPS.dorf.rows[0].length-2,q.x)),Math.max(1,Math.min(MAPS.dorf.rows.length-2,q.y)))};0"); for (let i = 0; i < 50; i++) { await vor(500); await ev('__pr();0'); }
soll(await ev("Object.keys(RF.l).length===0"), 'danach sind alle wieder auf ihrem Platz ' + await ev('JSON.stringify(RF.l)')); e = await stand(); soll(!e.F.length, 'auch der Rückweg ist sauber ' + e.F.slice(0, 4));

await ev("RF.sp=[];rfSag('hilde','angst',RF_SATZ.lauf[0]);busy=true;0"); await vor(100); const bleibt = await ev("RF.sp.length===1"); await ev("busy=false;0"); soll(bleibt, 'Blasen überstehen Kaels nächsten Schritt');

// 3. Tuscheln (gemieden) und Grüßen (beliebt)
await ev(`__los('stadt',{auEnde:1,auKorn:1,tvJunge:2,hirte:1,ruf_orden:0},{x:9,y:10})`); await vor(600); await neu(); let tb = 0;
for (let i = 0; i < 90; i++) { await vor(150); await ev('__pr();0'); if (!tb && await ev("RF.sp.filter(b=>b.art==='leise'&&b.ab<now-300).length>1")) { tb = 1; await bild('tuscheln'); } }
e = await stand(); soll(e.st === -1 && e.SP.includes('leise'), `Aurenhall gemieden: Tuscheln ${e.SP}, zu zweit: ${tb}`);
await ev(`__los('dorf',${JSON.stringify(GUT)},{x:12,y:9})`); await vor(600); await neu(); let gb = 0;
for (let i = 0; i < 40; i++) { await vor(150); await ev('__pr();0'); if (!gb && await ev("RF.sp.some(b=>b.art==='gruss'&&b.ab<now-400)")) { gb = 1; await bild('gruss'); } }
e = await stand(); soll(gb && !e.MAX && !e.SP.includes('leise'), 'Weidenau beliebt: Grüße, niemand läuft weg');
const text = () => page.evaluate(() => document.querySelector('#ui')?.innerText || ''), weiter = async n => { for (let i = 0; i < n; i++) { await page.keyboard.press('Enter'); await vor(1200); } };
await ev("window.__g=S.items.trank||0;run(()=>ents().find(e=>e.id==='hilde').talk());0"); await vor(1500); const t1 = await text(); await weiter(8);
soll(/Lieblings|Nur Gutes|immer Zeit/.test(t1) && await ev("S.items.trank===__g+3&&S.flags.rfg_dorf===1"), 'ein freundlicher Satz und einmal ein Geschenk: ' + t1.replace(/\s+/g, ' ').slice(0, 90));
await ev("window.__g=S.items.trank;run(()=>ents().find(e=>e.id==='bertram').talk());0"); await vor(1500); for (let i = 0; i < 20 && await ev('stack.length>0||busy'); i++) await weiter(1); soll(await ev("S.items.trank===__g&&!stack.length"), 'kein zweites Geschenk ' + await ev("JSON.stringify([__g,S.items.trank,stack.length])") + (await text()).slice(0, 80));

// 4. Händler und Gasthaus
await ev(`__los('feld',${JSON.stringify(ARG)},{x:4,y:8});S.gold=500;run(()=>ents().find(e=>e.id==='haendler').talk());0`); await vor(1500); await page.keyboard.press('Enter'); await vor(1500); const t2 = await text(); await page.keyboard.press('Enter'); await vor(900); const t3 = await text(); await bild('laden');
soll(/Für Euch kostet es mehr/.test(t2) && /Preise \+25/.test(t3), 'Händler sagt es und zeigt es an: ' + t3.replace(/\s+/g, ' ').slice(0, 60));
for (let i = 0; i < 5; i++) { await page.keyboard.press('Escape'); await vor(500); }
soll(await ev("!stack.length&&S.rfP.feld===-2"), 'Laden geht zu, Satz ist gemerkt'); soll(await ev("auPreis(100)===125"), 'hundert Gold kosten 125');
for (const [F, p, s] of [[{ ruf_orden: 3, maraBrot: 1, hirte: 1 }, 0, true], [{ route: 1, endB: 1, ruf_orden: 0 }, 15, false], [{ hirte: 1, ruf_orden: 0, maraBrot: 0 }, 10, true]]) soll(await ev(`__los('burg',${JSON.stringify(F)},{x:21,y:6,seal:${s},chap:${s ? 3 : 4}});rfBett()===${p}`), `Bett auf der Burg: ${p} Gold`);
await ev("S.gold=100;run(inn);0"); await vor(1500); await weiter(3); await vor(3000); await weiter(3); for (let i = 0; i < 12 && await ev('busy'); i++) await weiter(1); soll(await ev("S.gold===90&&!busy"), 'Übernachten kostet weiter 10 Gold');

// 5. Menü, deutsch und englisch
await ev(`__los('stadt',${JSON.stringify(ARG)},{x:12,y:10});S.vis=Object.keys(RF_NAME);run(mainMenu);0`); await vor(600); soll(await ev("[...UI.querySelectorAll('.gmenu .menu button')].some(b=>/Ruf/.test(b.textContent))"), 'Menüpunkt „Ruf“'); await bild('menue');
soll(await ev("(()=>{const m=UI.querySelector('.gmenu .menu');return m.scrollHeight<=m.clientHeight+2})()"), 'Menü passt auf den Schirm');
for (let i = 0; i < 2; i++) { await page.keyboard.press('ArrowDown'); await vor(120); } await page.keyboard.press('Enter'); await vor(600); const t4 = await text(); soll(/Gefürchtet/.test(t4) && /Weidenau/.test(t4), 'Seite „Ruf“ zeigt die Orte'); await bild('ruf');
console.log('   Höhe:', await ev("(()=>{const p=UI.querySelector('.panel');return p.scrollHeight+' / '+p.clientHeight+' '+getComputedStyle(p).overflowY})()"));
await ev("stack.length=0;UI.innerHTML='';busy=false;OPT.lang='en';I18N_C.clear();trAll();0");
const de = JSON.parse(await ev(`JSON.stringify((()=>{const f=[],p=(d,e)=>{const t=gT(d);if(t===gG(d)&&d!=='...'&&d!=='Mama!')f.push(d);if(/[{}]/.test(t))f.push('Klammer '+t)};const n=l=>{for(const z of l)Array.isArray(z[0])?n(z):p(z[0])};for(const w of[0,1]){S.fem=w;for(const o of[RF_SATZ,RF_VORWEG])for(const k in o)n(o[k]);for(const k in RF_HANDEL)p(RF_HANDEL[k][0]);for(const m in RF_TAT)for(const t of RF_TAT[m])p(t[2]);for(const r of RF_REDEN)for(const z of r.z)p(z[1])}S.fem=0;return f})())`));
soll(!de.length, 'alles auf Englisch da ' + de.slice(0, 5)); const en = await ev('rufHTML()'); soll(/Feared/.test(en) && !/[äöüß]/.test(en.replace(/<[^>]*>/g, '')), 'Seite „Ruf“ auf Englisch'); await ev("OPT.lang='de';I18N_C.clear();0");

// 6. Zeitbedarf und Speichern
const ms = JSON.parse(await ev(`(()=>{__los('dorf',${JSON.stringify(ARG)},{x:12,y:9});const m=n=>{const t=performance.now();for(let i=0;i<n;i++)ents();return(performance.now()-t)/n};RF.map=null;const a=m(400);RF.S=S;RF.map='dorf';const b=m(400);return JSON.stringify([a,b])})()`)); console.log('   ents() ohne/mit Ruf:', ms.map(x => x.toFixed(3)).join(' / '), 'ms'); soll(ms[1] < ms[0] * 2 + .05, 'bremst nicht');
await ev("save();0"); soll(await ev("JSON.stringify(S).includes('rfS')&&!JSON.stringify(S).includes('hopp')"), 'Spielstand bleibt sauber');
soll(!fehler.length, 'keine Fehler im Spiel ' + fehler.slice(0, 3).join(' | '));
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Punkte nicht in Ordnung` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
