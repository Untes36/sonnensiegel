// Test für die Ultimates (js/ultimates.js): alle Helden, der Halbwolf und Nox als Werwolf, jedes Kampftempo, viele Gegner, ein Boss, tödlicher Treffer, alter Spielstand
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
const KAEL = ['halbwolf', 'vampir', 'weltenbaum', 'ewigenacht'];
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };

async function lauf(lang, fast) {
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 760, height: 620 }, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms), name = `${lang}, Tempo ${fast + 1}`;
  await vor(500);
  // Alter Spielstand über das Titelmenü
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`);
  await ev(`stack.length=0;UI.innerHTML='';S.flags.planTipp=1;bossIntro=async()=>{};window.__los=null;window.__alt=chooseCmd;chooseCmd=()=>new Promise(r=>window.__los=r);
    drawBattle=(alt=>()=>{try{alt()}catch(e){console.error('Zeichnen: '+e.stack)}})(drawBattle);const eAlt=ulBild;ulBild=(ms,d,...r)=>eAlt(ms,k=>{try{d(k)}catch(e){console.error('Bild: '+e.stack)}},...r);
    busy=true;battle(['golem'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0`);
  for (let i = 0; i < 40 && !(await ev('!!B&&!!__los')); i++) await vor(200);
  await ev('window.__pa=B.pa;0');
  const helden = await ev('Object.keys(LB)'), faelle = [['golem', 'skelett', 'skelett', 'ratte'], ['sturmkoenigin']];
  soll(helden.length === 16 && await ev('Object.keys(LB).every(k=>LBK[k]&&UL_FARBE[k])'), `${name}: jeder Held hat sein eigenes Bild`);
  for (const h of helden) for (const g of faelle) for (const tot of [0, 1]) {
    await ev(`{const wf='${h}'==='halbwolf',nw='${h}'==='noxwolf',bd={weltenbaum:'kreis',ewigenacht:'daemmerung'}['${h}'],id=wf||bd||'${h}'==='vampir'?'kael':nw?'wolf':'${h}',o=['kael',id,'lyra','brann'].filter((x,i,a)=>a.indexOf(x)===i);B.pa=o.map(k=>mkMember(k,20));for(const m of B.pa){m.lv=20;m.st=stats(m);m.hp=Math.ceil(m.st.mhp/2);m.lb=100}if(id!=='brann')B.pa[B.pa.length-1].hp=0;
      B.en=${JSON.stringify(g)}.map((k,i,a)=>mkEnemy(k,i,a.length));for(const e of B.en)e.hp=e.mhp=${tot}?1:99999;B.eff=[];B.parts=[];window.__f=0;delete B.pa[0].vampG;if(wf)B.pa[0].wolfG=1;if(nw){const u=B.pa[1];u.wolfG=1;u.wolfVor={atk:u.st.atk,spd:u.st.spd,def:u.st.def}}if('${h}'==='vampir')B.pa[0].vampG=1;if(bd)S.flags.bund=bd;else delete S.flags.bund;if(lbId(B.pa.find(m=>m.id===id))!=='${h}')console.error('falsche Ultimate');doLB(B.pa.find(m=>m.id===id)).then(()=>window.__f=1).catch(e=>{window.__f=2;console.error(e.stack)})}0`);
    let ms = 0; while (!(await ev('__f')) && ms < 12000) { await vor(200); ms += 200; }
    const r = await ev(`(()=>{const u=B.pa.find(m=>m.id==='${KAEL.includes(h) ? 'kael' : h === 'noxwolf' ? 'wolf' : h}');return{f:__f,ruhe:!u.ox&&!u.oy&&!u.rot&&!u.pose&&!u.cast&&!u.run&&!u.back&&!('schwebt'in u),lb:u.lb,dim:B.dimT,dmg:B.en.some(e=>e.hp<e.mhp),band:document.querySelectorAll('.lbcut').length}})()`);
    const heil = h === 'lyra' || h === 'ivette', ok = r.f === 1 && r.ruhe && r.lb === 0 && !r.dim && r.dmg !== heil && !r.band;
    if (!ok || fehler.length) soll(false, `${name}: ${h} gegen ${g.length} Gegner${tot ? ', tödlich' : ''}: ${JSON.stringify(r)}`);
    await vor(1800); await ev("{const u=B.pa.find(m=>m.id==='" + (KAEL.includes(h) ? 'kael' : h === 'noxwolf' ? 'wolf' : h) + "');if(u.ox||u.oy)console.error('verrutscht: '+u.id)}0");
  }
  await ev('delete S.flags.bund;0');
  // Wolfsgestalt: eigener Punkt im Kampfmenü, nicht mehr unter Technik; danach steht „Blutmond“ bereit
  await ev("window.__wahl=null;S.flags.halbwolf=1;S.flags.wolfG1=1;{const u=mkMember('kael',20);u.lv=20;u.st=stats(u);u.hp=u.st.mhp;u.mp=u.st.mmp;u.lb=100;B.pa=[u];B.en=[mkEnemy('golem',0,1)];B.en[0].hp=B.en[0].mhp=99999;__alt(u).then(c=>window.__wahl=c)}0");
  const text = () => page.evaluate(() => document.querySelector('#ui').innerText), tief = lang === 'en' ? ['Wolf Form', 'Blood Moon'] : ['Wolfsgestalt', 'Blutmond'];
  await vor(200); let m1 = await text(); soll(m1.includes(tief[0]) && !m1.includes(tief[1]), `${name}: Wolfsgestalt steht im Kampfmenü`);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(100); }
  soll(await ev("!!__wahl&&__wahl.type==='sk'&&__wahl.k==='wolfsgestalt'"), `${name}: Auswahl verwandelt sofort`);
  await ev("window.__f=0;doCmd(B.pa[0],__wahl).then(()=>{window.__f=1;__alt(B.pa[0]).then(c=>window.__wahl2=c)}).catch(e=>console.error(e.stack));0");
  for (let i = 0; i < 40 && !(await ev('__f')); i++) await vor(200); await vor(300);
  // Ultimate im Untermenü: erste Zeile ist der normale Angriff, erst zwei Schritte weiter wird sie eingesetzt
  const drueck = async (...ks) => { for (const k of ks) { await page.keyboard.press(k); await vor(100); } }, an = () => page.evaluate(() => document.querySelector('#ui .menu:last-of-type button.on').innerText.trim());
  m1 = await text(); soll(m1.includes('✦ Ultimate') && !m1.includes(tief[1]) && !m1.includes(tief[0]), `${name}: als Halbwolf steht „Ultimate“ im Menü`);
  soll((await an()) === (lang === 'en' ? 'Claws' : 'Krallen'), `${name}: das Menü beginnt mit dem Angriff (${await an()})`);
  await drueck('ArrowDown', 'ArrowDown', 'ArrowDown', 'Enter'); soll((await text()).includes(tief[1]) && !(await ev('!!window.__wahl2')), `${name}: das Untermenü zeigt die eigene Ultimate, eingesetzt ist noch nichts`);
  const hinweis = await ev('B.msgEl.textContent'); soll(hinweis.includes(lang === 'en' ? 'ready' : 'bereit'), `${name}: Hinweis „${hinweis}“`);
  await drueck('Escape'); soll(await ev('!window.__wahl2&&B.pa[0].lb===100'), `${name}: Abbrechen lässt sie aufgeladen`);
  await drueck('ArrowDown', 'ArrowDown', 'ArrowDown', 'Enter', 'ArrowDown', 'Enter'); soll(await ev('!window.__wahl2&&B.pa[0].lb===100'), `${name}: „Zurück“ lässt sie aufgeladen`);
  await drueck('ArrowDown', 'ArrowDown', 'ArrowDown', 'Enter', 'Enter'); soll(await ev("__wahl2&&__wahl2.type==='lb'"), `${name}: eigene Ultimate lässt sich wählen`);
  // Mit zu wenig MP ist der Punkt gesperrt
  await ev("{const u=B.pa[0];delete u.wolfG;u.mp=2;u.lb=0;window.__wahl3=null;__alt(u).then(c=>window.__wahl3=c)}0"); await vor(200);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(100); }
  soll(await ev("!__wahl3||__wahl3.k!=='wolfsgestalt'"), `${name}: ohne MP keine Verwandlung`);
  await ev("UI.querySelectorAll('.cmd,.sub,.tgt').forEach(e=>e.remove());stack.length=0;0");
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
