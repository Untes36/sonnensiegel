// Test für die Bilder der Techniken (js/techniken.js): jede Technik jedes Helden, viele Gegner, ein Boss, tödlicher Treffer, alter Spielstand
// Aufruf (im Ordner tests):  node techniken-test.mjs   (einige Minuten; die Uhr des Browsers wird vorgestellt)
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

async function lauf(lang, fast, teil, teile) {
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 760, height: 620 }, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms), name = `${lang}, Tempo ${fast + 1}, Teil ${teil + 1}`;
  await vor(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`);
  // Alle Techniken mit ihren Helden, auch die der Fraktionen, der Freundschaft und der Wolfsgestalt
  await ev(`stack.length=0;UI.innerHTML='';S.flags.planTipp=1;S.flags.halbwolf=1;S.flags.wolfG1=1;S.flags.noxWerwolf=1;S.flags.noxWolf1=1;bossIntro=async()=>{};bmsg=async()=>{};window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);
    drawBattle=(alt=>()=>{try{alt()}catch(e){console.error('Zeichnen: '+e.stack)}})(drawBattle);const eAlt=ulBild;ulBild=(ms,d,...r)=>eAlt(ms,k=>{try{d(k)}catch(e){console.error('Bild: '+e.stack)}},...r);
    window.__ende=0;busy=true;battle(['golem'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0`);
  for (let i = 0; i < 40 && !(await ev('!!B&&!!__los')); i++) await vor(200);
  await ev('window.__pa=B.pa;0');
  const liste = await ev(`(()=>{const L=[];for(const id in LEARN)for(const[k]of LEARN[id])L.push([id,k]);for(const id in BOND)L.push([id,BOND[id]]);for(const b in BUND_LERN)for(const[k]of BUND_LERN[b])if(k!=='analyse')L.push(['kael',k]);L.push(...KS_LERN.map(([k])=>['kael',k]),['wolf','werwolfgestalt'],...NX_LERN.map(([k])=>['wolf',k]),['wolf','vierpfoten'],['kael','wolfsgestalt'],...WG_LERN.map(([k])=>['kael',k]),['kael','menschengestalt']);return L.filter(([,k])=>SK[k])})()`);
  const ohne = await ev(`(L=>[...new Set(L.map(l=>l[1]))].filter(k=>!TK[k]&&!['wolfsgestalt','menschengestalt','werwolfgestalt','vierpfoten'].includes(k)))(${JSON.stringify(liste)})`);
  soll(liste.length > 60 && !ohne.length, `${name}: alle ${liste.length} Techniken haben ein eigenes Bild${ohne.length ? ', es fehlen ' + ohne : ''}`);
  const nur = (process.argv.find(a => a.startsWith('--nur=')) || '').slice(6).split(',').filter(Boolean), meine = liste.filter((l, i) => i % teile === teil && (!nur.length || nur.includes(l[1]))), faelle = [[['golem', 'skelett', 'skelett', 'ratte'], 0], [['sturmkoenigin'], 0], [['skelett', 'ratte'], 1]]; let gut = 0;
  for (const [h, k] of meine) for (const [g, tot] of faelle) {
    await ev(`{const id='${h}',k='${k}',o=['kael',id,'lyra','brann'].filter((x,i,a)=>a.indexOf(x)===i);B.pa=o.map(q=>mkMember(q,20));for(const m of B.pa){m.lv=20;m.st=stats(m);m.hp=Math.ceil(m.st.mhp/2);m.mp=m.st.mmp=200;m.lb=0}
      const u=B.pa.find(m=>m.id===id);if(WG_LERN.some(l=>l[0]===k)||k==='menschengestalt'||k==='vierpfoten'||NX_LERN.some(l=>l[0]===k)){u.wolfG=1}if(VP_LERN.some(l=>l[0]===k)||k==='blutruhe'){u.vampG=1}const T=SK[k].t,fr=B.pa.find(m=>m!==u);if(T==='dead'||k==='hoffnung')fr.hp=0;
      if(k==='kraftgebet')fr.mp=10;window.__mp=B.pa.map(m=>m.mp);B.en=${JSON.stringify(g)}.map((q,i,a)=>mkEnemy(q,i,a.length));for(const e of B.en)e.hp=e.mhp=${tot}?1:99999;B.eff=[];B.parts=[];window.__f=0;window.__hp=B.pa.map(m=>m.hp);
      doCmd(u,{type:'sk',k,t:T==='en'?B.en[0]:T==='self'?u:fr}).then(()=>window.__f=1).catch(e=>{window.__f=2;console.error(e.stack)})}0`);
    let ms = 0; while (!(await ev('__f')) && ms < 9000) { await vor(100); ms += 100; }
    const r = await ev(`(()=>{const u=B.pa.find(m=>m.id==='${h}');return{f:__f,ruhe:!u.ox&&!u.oy&&!u.rot&&!u.pose&&!u.cast&&!u.run&&!u.back,dim:B.dimT,an:!!TK_AN,dmg:B.en.some(e=>e.hp<e.mhp),wirkt:B.pa.some((m,i)=>m.hp>__hp[i]||m.mp>__mp[i]||m.buf||m.wolfG||m.vampG)||B.en.some(e=>e.hp<e.mhp||e.buf||e.sts||e.an||e.stolen)}})()`);
    const angriff = await ev(`!['analyse','siegelbruch','faehrte','stehlen','schlummer','blendpulver','heulen','saatkorn'].includes('${k}')&&['en','all'].includes(SK['${k}'].t)`);
    // Gift, Blindheit, Wucht und Diebstahl gelingen nicht immer
    const ok = r.f === 1 && r.ruhe && !r.dim && !r.an && ms <= 5200 && (r.wirkt || ['stehlen', 'schlummer', 'wucht', 'menschengestalt', 'vierpfoten'].includes(k)) && (!angriff || r.dmg || k === 'wucht');
    if (!ok) soll(false, `${name}: ${h}/${k} gegen ${g.length} Gegner${tot ? ', tödlich' : ''}: ${ms} ms ${JSON.stringify(r)}`); else gut++;
    await vor(2600); const rest = await ev('B.eff.length'); if (rest > 0) soll(false, `${name}: ${k} lässt ${rest} Bilder stehen`);
    if (fehler.length) { soll(false, `${name}: ${h}/${k}: ${fehler.splice(0).slice(0, 2).join(' | ')}`); }
  }
  soll(gut === meine.length * faelle.length, `${name}: ${gut} von ${meine.length * faelle.length} Durchläufen in Ordnung`);
  // Nach der Technik sind die gewöhnlichen Effekte wieder da
  soll(await ev("(()=>{const n=B.eff.length;fxSlash(50,50,'#ffffff',true);return B.eff.length>n})()"), `${name}: gewöhnliche Angriffe behalten ihr Bild`);
  // Echter Zug: eine Technik beendet den Kampf
  await ev("{B.pa=__pa;for(const m of B.pa){m.st=stats(m);m.hp=m.st.mhp;m.mp=m.st.mmp}B.en=[mkEnemy('ratte',0,1)];B.en[0].hp=1;const z={type:'sk',k:'licht',t:B.en[0]};chooseCmd=async()=>z;__los(z)}0");
  for (let i = 0; i < 60 && !(await ev('window.__ende')); i++) { await vor(300); await page.keyboard.press('Enter'); }
  soll(await ev('window.__ende'), `${name}: Kampf endet nach der Technik mit ${await ev('String(window.__ende)')}`);
  soll(!fehler.length, `${name}: keine Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
await Promise.all([lauf('de', 0, 0, 2), lauf('de', 0, 1, 2), lauf('en', 2, 0, 2), lauf('en', 2, 1, 2)]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
