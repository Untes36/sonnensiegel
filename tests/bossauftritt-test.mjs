// Test für die Auftritte der Bosse (js/bossauftritt.js): jeder Boss, mit und ohne Siegel, Überspringen, Fehler im Bild, ganzer Kampf
// Aufruf (im Ordner tests):  node bossauftritt-test.mjs   (etwa eine Minute; die Uhr des Browsers wird vorgestellt)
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
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };

async function lauf(lang, fast, siegel, ganz, teil) {
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 640, height: 480 }, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms), name = `${lang}, Tempo ${fast + 1}, ${siegel ? 'mit' : 'ohne'} Siegel`;
  const bis = async (c, n = 80, ms = 100) => { for (let i = 0; i < n; i++) { if (await ev(c)) return true; await vor(ms); } return ev(c); };
  await vor(500);
  // Alter Spielstand über das Titelmenü
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  soll(await bis("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`);
  await ev(`S.flags.planTipp=1;window.__swirl=swirl;swirl=async()=>{};window.__los=null;window.__wahl=chooseCmd;chooseCmd=()=>new Promise(r=>window.__los=r);
    drawBattle=(alt=>()=>{try{alt()}catch(e){console.error('Zeichnen: '+e.stack)}})(drawBattle);
    window.__kampf=(ids,s)=>{stack.length=0;UI.innerHTML='';ANIMS.length=0;B=null;mode='walk';busy=true;S.seal=s;__los=null;window.__ende=0;battle(ids,{boss:1,noFlee:1,safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack))};0`);
  const bosse = await ev("Object.keys(EN).filter(k=>EN[k].boss)");
  if (ganz) {
    soll(!(await ev("Object.keys(EN).filter(k=>EN[k].boss&&(!BOA_SZENE[k]||!BOA_ZEILE[k]||!BA_FARBE[k]||(!trueF(EN[k])&&(BOA_ZEILE[k].length<4||!BOA_MENSCH[k]))))")).length, `${name}: alle ${bosse.length} Bosse haben Auftritt und Beinamen`);
    soll(!(await ev("[...Object.keys(BOA_SZENE),...Object.keys(BOA_ZEILE)].filter(k=>!EN[k]||!EN[k].boss)")).length, `${name}: keine Einträge ohne Boss`);
  }
  // Jeder Auftritt einmal bis zum ersten Befehl: Name kommt, danach steht der Boss genau an seinem Platz
  const l = []; let laengste = 0;
  for (const id of siegel ? bosse.filter((_, i) => !teil || i % 3 === teil - 1) : await ev("Object.keys(EN).filter(k=>EN[k].boss&&!trueF(EN[k]))")) {
    await ev(`__kampf(['${id}'],${siegel});0`); await bis('!!(B&&B.lbk>0)', 60, 50);
    let ms = 0, n = null; while (ms < 9000 && await ev('!!(B&&B.lbk>0)')) { await vor(150); ms += 150; n = n || await ev(`B&&B.bname&&(()=>{Z.font=zTitel(38);return{n:B.bname.n,sub:B.bname.sub,still:!!B.bname.still}})()`); }
    laengste = Math.max(laengste, ms);
    const r = await ev(`(()=>{const e=B.en[0];return{boa:!!e.boa,ox:e.ox||0,oy:e.oy||0,rot:e.rot||0,lbk:B.lbk,dim:B.dimT||0,cast:e.cast||0,pose:e.pose||0,stapel:stack.length,tipp:!!UI.querySelector('.boatipp'),pan:B.enEl.parentNode.style.opacity+B.enEl.parentNode.style.pointerEvents}})()`);
    if (!n || !n.n || !n.sub || n.still === siegel || r.boa || r.ox || r.oy || r.rot || r.lbk || r.dim || r.cast || r.pose || r.stapel > 1 || r.tipp || r.pan || ms > 6500) l.push(`${id} ${ms} ${JSON.stringify(n)} ${JSON.stringify(r)}`);
  }
  soll(!l.length, `${name}: alle Auftritte, längster ${laengste} ms ${l.slice(0, 4).join(' | ')}`);
  if (ganz) {
    // Überspringen an drei Stellen: mitten im Auftritt, beim Namen, durch Tippen ins Bild
    for (const [wann, wie] of [[700, 'Enter'], [2600, 'Escape'], [700, 'tipp']]) {
      await ev("__kampf(['urdrache'],true);0"); await bis("!!UI.querySelector('.boatipp')", 60, 50); await vor(wann);
      if (wie === 'tipp') await page.mouse.click(320, 150); else await page.keyboard.press(wie);
      await vor(350); const ok = await ev("!B.lbk&&!B.en[0].boa&&!B.bname&&!B.en[0].oy&&!UI.querySelector('.boatipp')&&!B.enEl.parentNode.style.opacity"); await vor(2500);
      soll(ok && await ev("!B.en[0].boa&&!B.en[0].oy&&!B.en[0].ox&&!B.bname&&!B.lbk&&!B.dimT"), `${name}: überspringen (${wie} nach ${wann} ms), nichts läuft nach`);
    }
    // Ein Fehler im Bild hält den Kampf nicht auf
    await ev("{window.__ce=console.error;console.error=()=>{};window.__sz=BOA_SZENE.veit;BOA_SZENE.veit=async()=>{throw new Error('Probe')};__kampf(['veit'],true)}0");
    soll(await bis('!!(B&&B.runde)', 120), `${name}: Fehler im Bild hält den Kampf nicht auf`); await ev('console.error=__ce;BOA_SZENE.veit=__sz;0');
    // Mit Begleiter und ohne echten Boss (Nachtmahr im Tagebuch)
    for (const ids of [['benedikt', 'inquis'], ['ritter', 'grimbald'], ['nachtmahr', 'schattenhund', 'schattenhund']]) { await ev(`__kampf(${JSON.stringify(ids)},true);0`); soll(await bis('!!(B&&B.runde)', 120) && await ev('B.en.every(e=>!e.boa&&!e.ox&&!e.oy)'), `${name}: ${ids.join(', ')}`); }
    // Echter Kampf bis zum Sieg, dann läuft Kael wieder
    await ev("{swirl=__swirl;__kampf(['hirte'],true)}0"); await bis('!!(B&&B.runde&&__los)', 120);
    await ev("{B.en.forEach(e=>{e.hp=1;e.st.def=1});for(const m of B.pa){m.lv=30;m.st=stats(m);m.hp=999}chooseCmd=async()=>({type:'atk',t:aliveEn()[0]});__los({type:'atk',t:B.en[0]})}0");
    for (let i = 0; i < 160 && !(await ev('__ende')); i++) { await vor(300); await page.keyboard.press('Enter'); }
    soll(await ev("__ende==='win'&&!B&&mode==='walk'"), `${name}: Kampf endet mit ${await ev('String(__ende)')}`);
  }
  soll(!fehler.length, `${name}: keine Fehler auf der Seite ${[...new Set(fehler)].slice(0, 3).join(' | ')}`);
  await ctx.close();
}
// Vier Browserfenster nebeneinander; mit Siegel teilen sich drei davon die Bosse, in verschiedenem Kampftempo
await Promise.all([lauf('de', 0, true, 1, 1), lauf('en', 2, true, 0, 2), lauf('de', 0, true, 0, 3), lauf('en', 1, false, 0)]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
