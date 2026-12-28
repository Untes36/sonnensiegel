// Test für Vharn (js/vharn.js): Feueratem und Ultimate als Wächter, seine drei mächtigen Angriffe als Gegner, Lage des Mauls, Gesicht im Einschub; jedes Kampftempo, viele Gegner, ein Boss, tödlicher Treffer, alter Spielstand
// Aufruf (im Ordner tests):  node vharn-test.mjs   (etwa eine Minute; die Uhr des Browsers wird vorgestellt)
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
  const schritt = fast === 2 ? 40 : 100;
  // Abstand vom errechneten Maul zum gemalten Rachen (dunkles Rot und Glut im offenen Maul), in Bildpunkten der Figur
  await ev(`window.__rachen=u=>{const[x,y]=vhMaul(u),L=hdBuild(u.bwL),s=u.wm?1:u.s,X=u.wm?233+(u.ox||0):u.x+(u.ox||0),Y=(u.wm?112:u.y)+(u.oy||0);let m=99;for(const p of L)if(p[4]==='#5a0c10'||p[4]==='#fff0a0'||p[4]==='#ff9a30')for(let i=0;i<p[2];i++)m=Math.min(m,Math.hypot(X+(u.wm?24-p[0]-i-.5:p[0]+i+.5)*s-x,Y+(p[1]+.5)*s-y)/s);return m};0`);
  const maul = async u => { let m = 0; for (let i = 0; i < 6; i++) { m = Math.max(m, await ev(`__rachen(${u})`)); await vor(schritt / 2); } return m; };
  for (const w of ['feueratem', 'ultimate']) for (const g of [['golem', 'skelett', 'skelett', 'ratte'], ['minenwyrm']]) for (const tot of [0, 1]) {
    await ev(`{const h=__h,ws=waWerte('vharn',h),m={id:'w_vharn',wm:'vharn',n:'Vharn',lv:20,ws,st:{...ws},hp:ws.mhp,mp:0,lb:0,eq:{},guard:0};for(const x of h){x.st=stats(x);x.hp=x.st.mhp;x.ox=x.oy=0}
      B.en=${JSON.stringify(g)}.map((k,i,a)=>mkEnemy(k,i,a.length));for(const e of B.en)e.hp=e.mhp=${tot}?1:99999;B.eff=[];B.parts=[];B.ka=null;B.pa=[m];B.wa={m,id:'vharn',helden:h,rest:5};window.__m=m;window.__f=0;window.__z=0;window.__m3=0;
      if(!window.__s){window.__s=waSchaden;waSchaden=(...a)=>{window.__z++;return __s(...a)}}
      ('${w}'==='ultimate'?waUltimate(m):doCmd(m,{type:'wa',f:WA.vharn.k.find(f=>f.k==='${w}'),t:B.en[0]})).then(()=>window.__f=1).catch(e=>{window.__f=2;console.error(e.stack)})}0`);
    let ms = 0, weg = null, gross = 0; while (!(await ev('__f')) && ms < 14000) { await vor(schritt); ms += schritt; if (weg === null && await ev("__m.pose==='strike'&&(now-__m.bwS.t0)>150*spdF()")) weg = await maul('__m'); if (await ev('!!__m.lkX')) gross = 1; }
    const r = await ev(`({f:__f,z:__z,ruhe:[...B.en.filter(e=>e.hp>0),...B.pa,__m].every(x=>!x.rot&&!x.cast&&!x.pose),zurueck:!__m.lkX,helden:B.pa.length===__h.length&&!B.wa,tot:B.en.every(e=>e.hp<=0)})`);
    const ok = r.f === 1 && r.ruhe && r.zurueck && r.z === g.length && weg !== null && weg < 5 && (!tot || r.tot) && (w === 'ultimate' ? r.helden && gross : !gross);
    soll(ok, `${name}: ${w} gegen ${g.length}${tot ? ', tödlich' : ''} (${ms} ms), Maul ${weg?.toFixed(1)}${ok ? '' : ' ' + JSON.stringify(r)}`);
    await vor(1500);
  }
  for (const [a, ph] of [['Feueratem', 1], ['Feueratem', 2], ['Feueratem', 3], ['Schwanzhieb', 1], ['Urfeuer', 3]]) {
    await ev(`{B.pa=__h;B.wa=null;for(const m of __h){m.st=stats(m);m.hp=m.st.mhp=99999}const e=mkEnemy('urdrache',0,1);B.en=[e];if(${ph}>1){e.ph=${ph};zgSetzen(e,zgLook(e));zgPlatz(e)}B.eff=[];window.__e=e;window.__f=0;const f=FAEH.urdrache.find(x=>x.n[0]==='${a}'),b=bossBild(e,f);if(!b)console.error('Szene fehlt');bossZeig(e,f,__h[0],b).then(()=>window.__f=1)}0`);
    let ms = 0, weg = null; while (!(await ev('__f')) && ms < 9000) { await vor(schritt); ms += schritt; if (weg === null && a !== 'Schwanzhieb' && await ev("__e.pose==='strike'&&(now-__e.bwS.t0)>150*spdF()")) weg = await maul('__e'); }
    soll(await ev('__f===1&&__h.filter(m=>m.hp<99999).length>0&&!__e.ox&&!__e.oy&&!__e.pose') && (a === 'Schwanzhieb' || weg !== null && weg < 5), `${name}: ${a}, Gestalt ${ph} (${ms} ms)${weg === null ? '' : ', Maul ' + weg.toFixed(1)}`); await vor(1500);
  }
  // Einschub: Das Auge des Drachen muss zu sehen sein
  const auge = await ev(`{const e=mkEnemy('urdrache',0,1),p=BA_SCHAU.urdrache;hdBuild({...e.lk,pose:'cast',eye:'open',fr:0,sw:0}).some(q=>q[4]==='#ffd040'&&Math.abs(q[0]-p[0])<20&&Math.abs(q[1]-p[1])<18)}`);
  soll(auge, `${name}: Gesicht im Einschub zu sehen`);
  soll(!fehler.length, `${name}: keine Fehler ${[...new Set(fehler)].slice(0, 3).join(' | ')}`); await ctx.close();
}
// NUR=2 prüft nur einen der drei Läufe
await Promise.all([['de', 0, 0], ['en', 1, 1], ['de', 2, 0]].filter((_, i) => !process.env.NUR || +process.env.NUR === i).map(l => lauf(...l)));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
