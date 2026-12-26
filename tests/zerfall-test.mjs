// Test für das Vergehen besiegter Gegner (js/zerfall.js): jeder Gegner, mit und ohne Siegel, dazu echte Kämpfe
// Aufruf (im Ordner tests):  node zerfall-test.mjs   (etwa eine Minute; die Uhr des Browsers wird vorgestellt)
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

async function lauf(lang, fast, licht) {
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 760, height: 620 }, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast, licht, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms), name = `${lang}, Tempo ${fast + 1}, Licht ${licht}`;
  await vor(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`);
  await ev(`stack.length=0;UI.innerHTML='';S.flags.planTipp=1;bossIntro=async()=>{};bossRuf=async()=>{};window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);
    drawBattle=(alt=>()=>{try{alt()}catch(e){console.error('Zeichnen: '+e.stack)}})(drawBattle);
    busy=true;battle(['golem'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0`);
  for (let i = 0; i < 40 && !(await ev('!!B&&!!__los')); i++) await vor(200);

  // Regeln: Unter dem Siegel sieht kein Opfer anders aus, als die Geschichte es erzählt; Menschen zerfallen nie
  const regel = await ev(`(()=>{const l=[],merk=S.seal;for(const id in EN){const d=EN[id],e={id,d};S.seal=true;const a=zfArt(e);S.seal=false;const b=zfArt(e);S.seal=merk;
      if(!ZF_WERK[a]&&a!=='fall')l.push(id+': unbekannte Art '+a);
      if(!trueF(d)&&!['asche','bleibt','eis','wasser','schlamm'].includes(a))l.push(id+': Schatten vergeht als '+a);
      if((d.human||!trueF(d))&&!['fall','bleibt'].includes(b))l.push(id+': Mensch vergeht als '+b);
      if(d.human&&a!==b)l.push(id+': Mensch mit Siegel '+a);
      if(d.real&&!ZF_ART[id]&&!ZF_BLEIBT.has(id))l.push(id+': kein Eintrag in ZF_ART')}
    for(const id of[...Object.keys(ZF_ART),...Object.keys(ZF_SCHATTEN),...ZF_BLEIBT,...Object.keys(ZF_HAUCH)])if(!EN[id])l.push(id+': gibt es nicht');
    for(const id in KG)if(SZ[id+'_vor']&&!ZF_BLEIBT.has(id))l.push(id+': Kael entscheidet erst nach dem Kampf');
    for(const k in WA_FEIND)if(!ZF_BLEIBT.has(WA_FEIND[k]))l.push(WA_FEIND[k]+': Wächter überlebt');return l})()`);
  soll(!regel.length, `${name}: Regeln für alle Gegner ${regel.slice(0, 6).join(' | ')}`);
  const deutsch = lang === 'en' ? await ev(`Object.keys(ZF_TEXT).filter(k=>{const t=gT(ZF_TEXT[k][0].replace('{0}','Steinbrocken'));return t===ZF_TEXT[k][0].replace('{0}','Steinbrocken')||/Steinbrocken/.test(t)})`) : [];
  soll(!deutsch.length, `${name}: alle Meldungen übersetzt ${deutsch}`);

  // Jeder Gegner einmal besiegt, Bild für Bild
  for (const siegel of licht ? [true, false] : [true]) {
    const l = [], ids = await ev('Object.keys(EN)'); let max = 0;
    for (let i = 0; i < ids.length; i += 12) {
      const r = await ev(`(()=>{const l=[];let max=0;S.seal=${siegel};const b0=B.en;for(const id of ${JSON.stringify(ids.slice(i, i + 12))}){const e=mkEnemy(id,0,1);if(e.d.boss)mittig(e);B.en=[e];e.hp=0;e.dying=T0()+120;const da=zfBeginn(e),a=e.zfA;
        if(da!==(a!=='fall')){l.push(id+': '+a+' beginnt nicht');continue}if(!da)continue;const merk=now;ZF.bild=0;
        g.save();for(const k of[0,.05,.15,.3,.5,.7,.9,1,1.5,2.2,3]){now=e.zf?e.zf.t0+k*e.zf.ms:now;const t=performance.now();if(!zfMalen(e)){l.push(id+' '+k+': Fehler');break}if(k)max=Math.max(max,performance.now()-t)}g.restore();now=merk;
        if(e.zf&&!e.zf.n)l.push(id+': leeres Bild')}B.en=b0;S.seal=true;return{l,max}})()`);
      l.push(...r.l); max = Math.max(max, r.max); await vor(50);
    }
    soll(!l.length, `${name}: alle ${ids.length} Gegner vergehen, ${siegel ? 'mit' : 'ohne'} Siegel ${l.slice(0, 6).join(' | ')}`);
  }
  // Ein Fehler beim Malen hält nichts auf: Der Gegner verblasst wie früher
  soll(await ev(`(()=>{const ce=console.error,b=zfBild,b0=B.en;console.error=()=>{};zfBild=()=>{throw new Error('Probe')};const e=mkEnemy('golem',0,1);B.en=[e];e.hp=0;e.dying=T0();zfBeginn(e);ZF.bild=0;const r=zfMalen(e)===false&&!e.zf;drawBattle();zfBild=b;console.error=ce;B.en=b0;return r})()`), `${name}: Fehler im Bild hält nichts auf`);
  // Echter Kampf bis zum Sieg, gemischte Gegner
  await ev(`{S.seal=true;for(const m of B.pa){m.lv=20;m.st=stats(m);m.hp=99999;m.lb=0}B.en=['skelett','schleim','laeufer','bandit'].map((id,i)=>mkEnemy(id,i,4));for(const e of B.en){e.hp=1;e.st.def=0}window.__m=[];bmsg=(alt=>(t,ms)=>{__m.push(gT(t));return alt(t,ms)})(bmsg);chooseCmd=async()=>({type:'atk',t:aliveEn()[0]});__los({type:'atk',t:B.en[0]})}0`);
  for (let i = 0; i < 200 && !(await ev('window.__ende')); i++) { await vor(300); await page.keyboard.press('Enter'); }
  const m = await ev('__m.join(" / ")');
  soll(await ev("window.__ende==='win'") && (lang === 'de' ? /auseinander/.test(m) && /zerfließt/.test(m) && /zu Asche/.test(m) && /bricht zusammen/.test(m) : /clatter/.test(m) && /puddle/.test(m) && /ash/.test(m) && /collapses/.test(m)), `${name}: echter Kampf gewonnen: ${m.slice(0, 260)}`);
  soll(!fehler.length, `${name}: keine Fehler auf der Seite ${[...new Set(fehler)].slice(0, 3).join(' | ')}`);
  await ctx.close();
}
await Promise.all([lauf('de', 0, 1), lauf('en', 2, 0)]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
