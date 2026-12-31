// Test für das Vertrauen (js/vertrauen.js): Urteil je Gefährte, alte Spielstände, Hinweis, Herzen im Menü, Folgen für Cassian und Hasel
// Aufruf (im Ordner tests):  node vertrauen-test.mjs   (etwa eine halbe Minute; BILDER=/ordner legt Bilder ab)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const EINSTIEG = 'window.claude?.hot?.ready', STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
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
let gut = 0, schlecht = 0; const soll = (ok, t) => { ok ? gut++ : schlecht++; if (!ok) console.log('✗', t); };
const PC = { viewport: { width: 1280, height: 720 } }, HANDY = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true };

async function seite(geraet, fast = 0) {
  const ctx = await browser.newContext({ ...geraet, serviceWorkers: 'block' }), page = await ctx.newPage(), fehler = [];
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang: 'de', lsel: 1, fast, mus: 0, sfx: 0, vib: 0, kh: 0, pcv: 1 }, STAND]);
  page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  const ev = c => page.evaluate(c => window.__ev(c), c);
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await page.waitForTimeout(250); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  await ev('achCheck=()=>0;realTalk=async()=>{};firstFightTalk=async()=>{};0');
  return { page, ev, fehler, zu: () => ctx.close() };
}
const bild = (p, n) => process.env.BILDER ? p.page.screenshot({ path: path.join(process.env.BILDER, n + '.png') }) : 0;
const js = async (p, c) => JSON.parse(await p.ev(`JSON.stringify((()=>{${c}})())`));
const warte = (p, c, t = 6000) => p.page.waitForFunction(c => window.__ev(c), c, { timeout: t }).then(() => 1, () => 0);

async function regeln() {
  const p = await seite(PC);
  // Alter Spielstand: bisherige Taten zählen sofort und ohne Hinweis
  soll(await warte(p, '!!S.vt'), 'alter Spielstand: Taten nicht eingetragen');
  const a = await js(p, "return{g:Object.keys(S.vt.g),br:vtUrteil('brann'),ca:vtUrteil('cassian'),z:VTT.L.length,b:S.bond||{},bub:!!UW.r&&UW.r.id}");
  soll(a.g.includes('jostFrei') && a.g.includes('keine') && a.g.includes('bootV'), 'alter Stand: ' + a.g); soll(a.br === -3 && a.ca === 0 && a.z === 0 && !String(a.bub).startsWith('vt_'), 'alter Stand: ' + JSON.stringify(a));
  // Jeder Satz hat eine Übersetzung und einen Sprecher, jede Kennung gibt es einmal
  const t = await js(p, "const r=[],k=new Set();for(const[id,w,p]of VT_TATEN){if(k.has(id))r.push('doppelt '+id);k.add(id);w(S.flags);w({});for(const m in p){const[n,de,en]=p[m];if(!n||!de||!en||!VT_BRIEF[m]||!BASE[m])r.push(id+m);if(/[{}|]/.test(gG(de)+gG(en)))r.push('Klammer '+id+m)}}return r");
  soll(!t.length, 'Taten: ' + t);
  // Lyra und Cassian sehen dieselbe Tat verschieden; Grenzen und Reihenfolge
  const r = await js(p, `const s0=S,o={};const neu=(ids,fl,bond)=>{S=newState();S.party=ids.map(i=>mkMember(i,9));S.bond=bond||{};vtMerken();for(const x of fl){Object.assign(S.flags,x);vtMerken()}};
    neu(['kael','lyra','cassian'],[{jostFrei:1}],{lyra:2,cassian:2});o.jost=[vtWert('lyra'),vtWert('cassian')];
    neu(['kael','lyra'],[{kreisVerrat:1},{gesaV:1},{fam:3},{boot:1}],{lyra:3});o.boese=vtWert('lyra');
    S.flags.auEnde=1;S.flags.auKorn=2;vtMerken();o.wieder=vtWert('lyra');
    S.flags.endB=1;S.seal=false;vtMerken();o.siegel=vtWert('lyra');
    neu(['kael','brann'],[{gesaV:1}]);S.party.push(mkMember('lyra',9));vtMerken();o.spaeter=[vtUrteil('lyra'),vtUrteil('brann')];
    neu(['kael','cassian'],[{bund:'kreis'}],{cassian:4});o.kreis=[vtWert('cassian'),vtCassian()];S.flags.bund=null;o.zurueck=vtWert('cassian');
    neu(['kael','tarek'],[]);o.tarek=vtWert('tarek');
    neu(['kael','lyra'],[{gesaV:1}],{lyra:3});S.lv=1;for(const m of S.party)m.lv=20;o.technik=skillsOf(S.party[1]).includes(BOND.lyra);o.wert=vtWert('lyra');
    S.chap=1;S.flags={};S.vt.p.lyra=[];S.bond={};o.p1=siStimmung({id:'lyra'});S.flags={gesaV:1};S.vt.p.lyra=['gesaV'];o.p2=siStimmung({id:'lyra'});S=s0;return o`);
  soll(String(r.jost) === '3,1', 'Jost: ' + r.jost); soll(r.boese === 0 && r.wieder === 1 && r.siegel === 4, 'Schlimmes und Wiedergutmachen: ' + JSON.stringify(r));
  soll(String(r.spaeter) === '0,-2', 'wer später kommt, war nicht dabei: ' + r.spaeter); soll(r.kreis[0] === 3 && r.kreis[1] && r.zurueck === 4, 'Kreis: ' + JSON.stringify(r)); soll(r.tarek === 2, 'Tarek');
  soll(r.technik && r.wert === 1, 'Technik bleibt: ' + JSON.stringify(r)); soll(r.p1 === 'jubelt' && r.p2 === 'steht', 'Pose am Anfang: ' + r.p1 + r.p2);
  // Cassian und Hasel am Ende: vier Gespräche reichen nicht, wenn Kael sein Vertrauen verspielt hat
  const e = JSON.parse(await p.ev(`(async()=>{const s0=S,o=[],ss=say;say=async()=>{};
    for(const[b,f]of[[4,{}],[4,{owg_a3:2}],[3,{}],[3,{owg_a3:1}]]){S=newState();S.party=['kael','cassian'].map(i=>mkMember(i,9));S.bond={cassian:b};vtMerken();Object.assign(S.flags,f);vtMerken();await cassianEntscheidet(0);o.push(S.flags.cassianTreue)}
    for(const f of[{},{auEnde:1,auKorn:3}]){S=newState();S.party=['kael','hasel'].map(i=>mkMember(i,9));S.bond={hasel:3};vtMerken();Object.assign(S.flags,f);vtMerken();await haselEntscheidet(0);o.push(S.flags.haselTreu)}
    S=s0;say=ss;return JSON.stringify(o)})()`));
  soll(String(e) === '2,0,0,2,2,0', 'Wer bleibt: ' + e);
  // Lagerfeuer: Gespräche laufen weiter der Reihe nach, auch wenn das Vertrauen sinkt
  const g = JSON.parse(await p.ev(`(async()=>{const s0=S,o=[],nn=say,ii=info,tt=TALKS.lyra;TALKS.lyra=[0,1,2].map(i=>async()=>{o.push(i)});say=async(w,t)=>{o.push(t)};info=async()=>{};
    S=newState();S.party=['kael','lyra'].map(i=>mkMember(i,9));S.pq={lyra:2};S.flags.h_bond=1;S.vt={g:{},p:{}};S.flags.gesaV=1;vtMerken();for(let i=0;i<4;i++){S.bondW=-99;await campTalk()}
    const b=S.bond.lyra;S=s0;say=nn;info=ii;TALKS.lyra=tt;return JSON.stringify([o,b])})()`));
  soll(g[0].filter(x => typeof x === 'number').join() === '0,1,2' && g[1] === 3, 'Gespräche: ' + JSON.stringify(g)); soll(g[0].some(x => /steht noch zwischen ihnen\. Neue Technik/.test(x)), 'Text bei schlechtem Vertrauen: ' + JSON.stringify(g));
  soll(!p.fehler.length, 'Fehler: ' + [...new Set(p.fehler)].join('\n')); await p.zu();
}
async function anzeige(geraet, name, en) {
  const p = await seite(geraet); await warte(p, '!!S.vt');
  await p.ev(`${en ? "OPT.lang='en';" : ''}for(const id of['lyra','hasel'])if(!has(id))S.party.push(mkMember(id,9));S.bond={brann:3,cassian:3,ivette:2,lyra:1};S.uw={t:{},g:{},n:0};S.flags.gesaV=1;0`);
  soll(await warte(p, "!!UW.r&&UW.r.id==='vt_gesaV'&&UW.el.classList.contains('an')", 20000), name + ': kein Hinweis'); await p.page.waitForTimeout(500);
  const h = await p.page.evaluate(() => { const s = document.getElementById('screen').getBoundingClientRect(), e = document.querySelector('.uw.nt'), z = e.getBoundingClientRect(); return { t: e.innerText, drin: z.left >= s.left && z.right <= s.right && z.top >= s.top && z.bottom <= s.bottom, breit: e.scrollWidth <= e.clientWidth + 1, n: e.querySelectorAll('.vth').length }; });
  soll(h.drin && h.breit && h.n === 4, name + ': Hinweis ' + JSON.stringify(h)); if (en) soll(!/[äöüß]|Hasel/i.test(h.t), 'deutsch: ' + h.t); await bild(p, name + '-hinweis');
  // Ohne „Gespräche unterwegs“ bleibt die kleine Leiste
  await p.ev("uwEnde();OPT.uw=0;S.flags.owg_a3=2;0"); soll(await warte(p, "document.querySelectorAll('.vtz .vth').length===2", 20000), name + ': keine Leiste'); await bild(p, name + '-leiste');
  await p.page.waitForTimeout(3900); soll(await p.ev("!document.querySelector('.vtz')"), name + ': Leiste bleibt stehen'); await p.ev('OPT.uw=1;0');
  await p.ev("UW.r=null;UW.el&&UW.el.classList.remove('an');window.__m=mainMenu();0"); await p.page.waitForSelector('.gmp'); await p.page.waitForTimeout(400);
  const m = await p.page.evaluate(() => { const b = document.querySelector('.gmp').getBoundingClientRect(); return [...document.querySelectorAll('.gm .gn')].map(g => { const v = g.querySelector('.vth'), e = g.querySelector('em').getBoundingClientRect(), n = g.querySelector('b'); return { n: n.textContent, voll: v ? v.querySelectorAll('img:not(.leer)').length : -1, gut: !v || v.getBoundingClientRect().right <= e.left + 1 && e.right <= b.right && n.scrollWidth <= n.clientWidth + 1 }; }); });
  soll(m[0].voll === -1 && m.slice(1).every(x => x.voll >= 0) && m.every(x => x.gut), name + ': Menü ' + JSON.stringify(m)); await bild(p, name + '-menue');
  await p.ev("stack.length=0;UI.innerHTML='';info(statusHTML());0"); await p.page.waitForTimeout(400); const st = await p.page.evaluate(() => { const q = document.querySelector('.panel'); const v = q.querySelectorAll('.vts'); v[1] && v[1].scrollIntoView(); return { n: v.length, q: q.querySelectorAll('.vtq').length, t: q.innerText }; });
  soll(st.n >= 5 && st.q >= 4, name + ': Status ' + st.n + ' ' + st.q); await p.page.waitForTimeout(200); await bild(p, name + '-status');
  // Speichern und laden
  const s = await js(p, "save();return[S.vt,JSON.parse(localStorage.getItem(SAVEKEY)).vt]"); soll(JSON.stringify(s[0]) === JSON.stringify(s[1]) && s[1].g.gesaV, 'Spielstand: ' + JSON.stringify(s[1]));
  soll(!p.fehler.length, name + ' Fehler: ' + [...new Set(p.fehler)].join('\n')); await p.zu();
}
await Promise.all([regeln(), anzeige(PC, 'pc'), anzeige(HANDY, 'handy', 1)]);
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler, ${gut} in Ordnung` : `Alles in Ordnung (${gut} geprüft)`); process.exit(schlecht ? 1 : 0);
