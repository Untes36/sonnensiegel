// Test für die Ultimates (js/ultimates.js): alle zehn Helden, jedes Kampftempo, viele Gegner, ein Boss, tödlicher Treffer, alter Spielstand
// Aufruf (im Ordner tests):  node ultimates-test.mjs   (etwa zwei Minuten; die Uhr des Browsers wird vorgestellt)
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

async function lauf(lang, fast) {
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 760, height: 620 }, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, fast, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms), name = `${lang}, Tempo ${fast + 1}`;
  await vor(500);
  // Alter Spielstand über das Titelmenü
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`);
  await ev(`stack.length=0;UI.innerHTML='';S.flags.planTipp=1;bossIntro=async()=>{};window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);
    drawBattle=(alt=>()=>{try{alt()}catch(e){console.error('Zeichnen: '+e.stack)}})(drawBattle);const eAlt=ulBild;ulBild=(ms,d,...r)=>eAlt(ms,k=>{try{d(k)}catch(e){console.error('Bild: '+e.stack)}},...r);
    busy=true;battle(['golem'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0`);
  for (let i = 0; i < 40 && !(await ev('!!B&&!!__los')); i++) await vor(200);
  await ev('window.__pa=B.pa;0');
  const helden = await ev('Object.keys(LB)'), faelle = [['golem', 'skelett', 'skelett', 'ratte'], ['sturmkoenigin']];
  soll(helden.length === 10 && await ev('Object.keys(LB).every(k=>LBK[k]&&UL_FARBE[k])'), `${name}: jeder Held hat sein eigenes Bild`);
  for (const h of helden) for (const g of faelle) for (const tot of [0, 1]) {
    await ev(`{const id='${h}',o=['kael',id,'lyra','brann'].filter((x,i,a)=>a.indexOf(x)===i);B.pa=o.map(k=>mkMember(k,20));for(const m of B.pa){m.lv=20;m.st=stats(m);m.hp=Math.ceil(m.st.mhp/2);m.lb=100}if(id!=='${h === 'brann' ? '' : 'brann'}')B.pa[B.pa.length-1].hp=0;
      B.en=${JSON.stringify(g)}.map((k,i,a)=>mkEnemy(k,i,a.length));for(const e of B.en)e.hp=e.mhp=${tot}?1:99999;B.eff=[];B.parts=[];window.__f=0;doLB(B.pa.find(m=>m.id===id)).then(()=>window.__f=1).catch(e=>{window.__f=2;console.error(e.stack)})}0`);
    let ms = 0; while (!(await ev('__f')) && ms < 12000) { await vor(200); ms += 200; }
    const r = await ev(`(()=>{const u=B.pa.find(m=>m.id==='${h}');return{f:__f,ruhe:!u.ox&&!u.oy&&!u.rot&&!u.pose&&!u.cast&&!u.run&&!u.back&&!('schwebt'in u),lb:u.lb,dim:B.dimT,dmg:B.en.some(e=>e.hp<e.mhp),band:document.querySelectorAll('.lbcut').length}})()`);
    const heil = h === 'lyra' || h === 'ivette', ok = r.f === 1 && r.ruhe && r.lb === 0 && !r.dim && r.dmg !== heil && !r.band;
    if (!ok || fehler.length) soll(false, `${name}: ${h} gegen ${g.length} Gegner${tot ? ', tödlich' : ''}: ${JSON.stringify(r)}`);
    await vor(1800); await ev("{const u=B.pa.find(m=>m.id==='" + h + "');if(u.ox||u.oy)console.error('verrutscht: '+u.id)}0");
  }
  // Echter Zug: Ultimate beendet den Kampf
  await ev("{B.pa=__pa;for(const m of B.pa){m.st=stats(m);m.hp=m.st.mhp;m.lb=100}B.en=[mkEnemy('ratte',0,1)];B.en[0].hp=1;chooseCmd=async()=>({type:'lb'});__los({type:'lb'})}0");
  for (let i = 0; i < 60 && !(await ev('window.__ende')); i++) { await vor(300); await page.keyboard.press('Enter'); }
  soll(await ev('window.__ende'), `${name}: Kampf endet nach der Ultimate mit ${await ev('String(window.__ende)')}`);
  soll(!fehler.length, `${name}: alle Ultimates ohne Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
await Promise.all([lauf('de', 0), lauf('en', 2)]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
