// Test für Aelis (js/aelis.js): Künste, Ultimate und ihre zwei mächtigen Angriffe als Gegnerin; jedes Kampftempo, viele Gegner, ein Boss, tödlicher Treffer, alter Spielstand
// Aufruf (im Ordner tests):  node aelis-test.mjs   (unter einer Minute; die Uhr des Browsers wird vorgestellt)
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

async function lauf(lang, fast, breit) {
  const fehler = [], ctx = await browser.newContext({ viewport: breit ? { width: 1280, height: 720 } : { width: 390, height: 780 }, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms), name = `${lang}, Tempo ${fast + 1}${breit ? ', Breitbild' : ', Handy'}`;
  await vor(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`);
  await ev(`stack.length=0;UI.innerHTML='';S.flags.planTipp=1;bossIntro=async()=>{};window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);
    drawBattle=(alt=>()=>{try{alt()}catch(e){console.error('Zeichnen: '+e.stack)}})(drawBattle);const eAlt=ulBild;ulBild=(ms,d,...r)=>eAlt(ms,k=>{try{d(k)}catch(e){console.error('Bild: '+e.stack)}},...r);
    busy=true;battle(['golem'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0`);
  for (let i = 0; i < 40 && !(await ev('!!B&&!!__los')); i++) await vor(200);
  await ev('window.__h=S.party.slice(0,4);0');
  const faelle = [['golem', 'skelett', 'skelett', 'ratte'], ['sturmkoenigin']];
  for (const w of ['blitzspeer', 'sturmboee', 'aufladen', 'ultimate']) for (const g of faelle) for (const tot of [0, 1]) {
    await ev(`{const h=__h,ws=waWerte('aelis',h),m={id:'w_aelis',wm:'aelis',n:'Aelis',lv:20,ws,st:{...ws},hp:ws.mhp,mp:0,lb:0,eq:{},guard:0};for(const x of h){x.st=stats(x);x.hp=x.st.mhp;x.ox=x.oy=0}
      B.en=${JSON.stringify(g)}.map((k,i,a)=>mkEnemy(k,i,a.length));for(const e of B.en)e.hp=e.mhp=${tot}?1:99999;B.eff=[];B.parts=[];B.pa=[m];B.wa={m,id:'aelis',helden:h,rest:5};window.__m=m;window.__f=0;window.__z=0;
      if(!window.__s){window.__s=waSchaden;waSchaden=(...a)=>{window.__z++;return __s(...a)}}
      ('${w}'==='ultimate'?waUltimate(m):doCmd(m,{type:'wa',f:WA.aelis.k.find(f=>f.k==='${w}'),t:B.en[0]})).then(()=>window.__f=1).catch(e=>{window.__f=2;console.error(e.stack)})}0`);
    let ms = 0; while (!(await ev('__f')) && ms < 14000) { await vor(200); ms += 200; }
    const r = await ev(`({f:__f,z:__z,laden:!!__m.laden,ruhe:[...B.en.filter(e=>e.hp>0),...B.pa].every(x=>!x.rot&&!x.run&&!x.cast&&!x.ox&&!x.oy&&!x.pose),helden:B.pa.length===__h.length&&!B.wa,tot:B.en.every(e=>e.hp<=0)})`);
    // Besiegte Gegner kippen um, darum zählen für die Ruhe nur die lebenden
    const treffer = { blitzspeer: 1, sturmboee: g.length, aufladen: 0, ultimate: 9 }[w], ok = r.f === 1 && r.ruhe && (w === 'ultimate' ? r.helden && (tot ? r.tot : r.z === 9) : r.z === treffer) && (w !== 'aufladen' || r.laden);
    soll(ok, `${name}: ${w} gegen ${g.length}${tot ? ', tödlich' : ''} (${ms} ms)${ok ? '' : ' ' + JSON.stringify(r)}`);
    await vor(1500);
  }
  for (const a of ['Zepterblitz', 'Auge des Sturms']) {
    await ev(`{B.pa=__h;B.wa=null;for(const m of __h){m.st=stats(m);m.hp=m.st.mhp=99999}B.en=[mkEnemy('sturmkoenigin',0,1)];B.eff=[];window.__f=0;const e=B.en[0],f=FAEH.sturmkoenigin.find(x=>x.n[0]==='${a}'),b=bossBild(e,f);if(!b)console.error('Szene fehlt');bossZeig(e,f,__h[0],b).then(()=>window.__f=1)}0`);
    let ms = 0; while (!(await ev('__f')) && ms < 9000) { await vor(200); ms += 200; }
    soll(await ev('__f===1&&__h.filter(m=>m.hp<99999).length>0&&!B.en[0].ox&&!B.en[0].oy&&!B.en[0].pose'), `${name}: ${a} (${ms} ms)`); await vor(1500);
  }
  soll(!fehler.length, `${name}: keine Fehler ${[...new Set(fehler)].slice(0, 3).join(' | ')}`); await ctx.close();
}
await Promise.all([lauf('de', 0, 0), lauf('en', 1, 1), lauf('de', 2, 0)]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
