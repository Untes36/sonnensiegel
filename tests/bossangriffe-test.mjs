// Test für die Szenen der Boss-Angriffe (js/bossangriffe.js): jeder angekündigte Angriff, mit Gruppe, allein und tödlich, alter Spielstand
// Aufruf (im Ordner tests):  node bossangriffe-test.mjs   (einige Minuten; die Uhr des Browsers wird vorgestellt)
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
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast, mus: 0, sfx: 0, vib: 0 }, STAND]);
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
  // Jeder angekündigte Angriff eines Bosses braucht eine Szene, und keine Szene darf ins Leere zeigen
  const lage = await ev(`(()=>{const soll=Object.keys(EN).filter(k=>EN[k].boss).flatMap(k=>(FAEH[k]||[]).map((f,i)=>[k,i,f]).filter(x=>x[2].gross));
    return{alle:soll.map(([k,i,f])=>[k,i,f.n[0],!!f.w]),ohne:soll.filter(([k,,f])=>!BA_BILD[k]||!BA_BILD[k][f.n[0]]).map(([k,,f])=>k+' '+f.n[0]),farbe:soll.filter(([k])=>!BA_FARBE[k]).map(x=>x[0]),
      fremd:Object.keys(BA_BILD).flatMap(k=>Object.keys(BA_BILD[k]).filter(n=>!(FAEH[k]||[]).some(f=>f.gross&&f.n[0]===n)).map(n=>k+' '+n))}})()`);
  soll(!lage.ohne.length && !lage.fremd.length && !lage.farbe.length, `${name}: alle ${lage.alle.length} starken Boss-Angriffe haben eine Szene ${[...lage.ohne, ...lage.fremd, ...lage.farbe]}`);
  // Volle Gruppe mit Abwehr, ein Held allein, tödlicher Treffer
  const nur = (process.argv.find(a => a.startsWith('--nur=')) || '').slice(6); // z. B. --nur=gb nur für Bosse, deren Kennung so anfängt
  for (const [id, nr, an, w] of lage.alle.filter(x => x[0].startsWith(nur))) for (const fall of ['gruppe', 'allein', 'tot']) {
    await ev(`{S.seal=true;B.pa=(${JSON.stringify(fall)}==='allein'?['kael']:['kael','lyra','brann','wolf']).map(k=>mkMember(k,20));for(const m of B.pa){m.lv=20;m.st=stats(m);m.hp=${fall === 'tot' ? 1 : 99999};m.guard=0}
      if(${fall === 'gruppe'})B.pa[1].guard=1;B.en=[mkEnemy('${id}',0,1)];B.eff=[];B.parts=[];B.fx=[];window.__hp=B.pa.map(m=>m.hp);window.__hz=0;window.__s=fTreffer.__alt||fTreffer;fTreffer=(...a)=>{__hz++;return __s(...a)};fTreffer.__alt=__s;
      window.__f=0;fMach(B.en[0],FAEH['${id}'][${nr}],B.pa[0]).then(()=>window.__f=1).catch(e=>{window.__f=2;console.error(e.stack)})}0`);
    let ms = 0; while (!(await ev('__f')) && ms < 14000) { await vor(200); ms += 200; }
    const r = await ev(`(()=>{const e=B.en[0];return{f:__f,ruhe:!e.ox&&!e.oy&&!e.rot&&!e.pose&&!e.cast&&!e.run&&!e.back,ziele:__hz,soll:FAEH['${id}'][${nr}].a==='alle'?B.pa.length:1,dim:B.dimT,band:document.querySelectorAll('.lbcut').length}})()`);
    if (r.f !== 1 || !r.ruhe || r.ziele !== r.soll || r.dim || r.band) soll(false, `${name}: ${id} „${an}“ (${fall}): ${JSON.stringify(r)}`);
    if (fehler.length) { soll(false, `${name}: ${id} „${an}“ (${fall}): ${fehler.splice(0).slice(0, 2).join(' | ')}`); }
    await vor(1500);
    if (w && fall === 'gruppe') { // Ohne Siegel sieht Kael nur, was wirklich geschieht
      const o = await ev(`(()=>{S.seal=false;const e=mkEnemy('${id}',0,1),r=!!bossBild(e,FAEH['${id}'][${nr}]);S.seal=true;return r})()`); if (o) soll(false, `${name}: ${id} zeigt ohne Siegel Dämonenmagie`);
    }
  }
  // Ein Fehler in einer Szene darf den Kampf nicht aufhalten
  await ev(`{window.__b=BA_BILD.hirte['Schattenhieb'];window.__ce=console.error;console.error=()=>{};BA_BILD.hirte['Schattenhieb']=async()=>{throw new Error('Probe')};B.pa=[mkMember('kael',20)];B.pa[0].st=stats(B.pa[0]);B.pa[0].hp=9999;B.en=[mkEnemy('hirte',0,1)];window.__f=0;fMach(B.en[0],FAEH.hirte[0],B.pa[0]).then(()=>__f=1)}0`);
  for (let i = 0; i < 30 && !(await ev('__f')); i++) await vor(200);
  soll(await ev("console.error=__ce,BA_BILD.hirte['Schattenhieb']=__b,__f===1&&__hz>0"), `${name}: Fehler im Bild hält den Kampf nicht auf`);
  // Echter Ablauf: ankündigen, eine Runde später zuschlagen, danach weiterkämpfen und gewinnen
  await ev(`{fTreffer=fTreffer.__alt||fTreffer;B.pa=__pa;for(const m of B.pa){m.lv=20;m.st=stats(m);m.hp=99999;m.lb=0}B.en=[mkEnemy('hauke',0,1)];B.en[0].hp=B.en[0].mhp=99999;planStart(B.en[0],FAEH.hauke[0],B.pa[0]);window.__h0=B.pa.map(m=>m.hp);window.__cut=0;baCut=(a=>(...x)=>{__cut++;return a(...x)})(baCut);chooseCmd=async()=>({type:'guard'});__los({type:'guard'})}0`);
  for (let i = 0; i < 80 && !(await ev('__cut')); i++) { await vor(300); await page.keyboard.press('Enter'); }
  soll(await ev('__cut>0'), `${name}: angekündigter Angriff kommt im echten Kampf als Szene`);
  await vor(6000); await ev("B.en[0].hp=1;for(const m of B.pa)m.lb=100;chooseCmd=async()=>({type:'lb'});0");
  for (let i = 0; i < 120 && !(await ev('window.__ende')); i++) { await vor(300); await page.keyboard.press('Enter'); }
  soll(await ev("window.__ende==='win'"), `${name}: Kampf geht danach weiter und endet mit ${await ev('String(window.__ende)')}`);
  soll(!fehler.length, `${name}: alle Szenen ohne Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
await Promise.all([lauf('de', 0), lauf('en', 2)]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
