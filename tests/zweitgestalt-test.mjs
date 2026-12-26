// Test für die zweite Gestalt der Bosse (js/zweitgestalt.js): jeder Boss, jede Haltung, mit und ohne Siegel, echte Verwandlung im Kampf
// Aufruf (im Ordner tests):  node zweitgestalt-test.mjs   (etwa zwei Minuten; die Uhr des Browsers wird vorgestellt)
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
    drawBattle=(alt=>()=>{try{alt()}catch(e){console.error('Zeichnen: '+e.stack)}})(drawBattle);
    window.__bossOhneRuf=bossRuf;bossRuf=async()=>{};busy=true;battle(['golem'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0`);
  for (let i = 0; i < 40 && !(await ev('!!B&&!!__los')); i++) await vor(200);
  const bosse = await ev("Object.keys(EN).filter(k=>EN[k].boss)");
  const ohne = await ev("Object.keys(EN).filter(k=>EN[k].boss&&!ZG[k])"), fremd = await ev("Object.keys(ZG).filter(k=>!EN[k]||!EN[k].boss)");
  soll(!ohne.length && !fremd.length, `${name}: alle ${bosse.length} Bosse haben eine zweite Gestalt ${[...ohne, ...fremd]}`);
  // Jede Gestalt in jeder Haltung, im Kampf gemalt wie immer (Schatten unter dem Siegel, Mensch ohne)
  if (!fast) for (const siegel of [true, false]) {
    const l = [];
    for (const id of bosse) l.push(...await ev(`(()=>{const l=[];S.seal=${siegel};const c=document.createElement('canvas');c.width=500;c.height=420;const x=c.getContext('2d',{willReadFrequently:true});
      for(const ph of EN['${id}'].phasen3||'${id}'==='urdrache'?[2,3]:[2]){const e=mkEnemy('${id}',0,1),vorher=JSON.stringify(e.lk);e.ph=ph;const n=zgLook(e);if(!n||JSON.stringify(n)===vorher){l.push('${id} '+ph+': keine neue Gestalt');continue}
        const m={},sh=S.seal&&!trueF(e.d);let T=now;const merk=now;
        for(const pose of['idle','wind','strike','cast','hurt','idle'])for(let j=0;j<3;j++){now=T+=70;BW.zeit=0;try{const o=bwFigur(m,{...n,pose,eye:pose==='hurt'?'hurt':'open'}),P=hdBuild(o);
          if(!P.length||P.some(p=>!Number.isInteger(p[0])||!Number.isInteger(p[1])||typeof p[4]!=='string')){l.push('${id} '+ph+' '+pose+': ungültige Striche');break}
          x.clearRect(0,0,500,420);fig(o,240,300,1,{hd:1,ctx:x,shadow:sh,flip:!n.dog});if(!x.getImageData(0,0,500,420).data.some(v=>v))l.push('${id} '+ph+' '+pose+': leer')}catch(f){l.push('${id} '+ph+' '+pose+': '+f.message);break}}now=merk}
      S.seal=true;return l})()`));
    soll(!l.length, `${name}: alle Gestalten in allen Haltungen, ${siegel ? 'mit' : 'ohne'} Siegel ${l.slice(0, 6).join(' | ')}`);
  }
  // Die Verwandlung selbst, für jeden Boss: Werte wie bisher, Füße im Bild, niemand bleibt halb verwandelt
  const l2 = []; let laengste = 0;
  for (const id of bosse) {
    await ev(`{S.seal=${bosse.indexOf(id) % 3 !== 2};B.en=[mkEnemy('${id}',0,1)];B.eff=[];B.parts=[];B.fx=[];const e=B.en[0];mittig(e);e.ph=1;e.hp=Math.floor(e.mhp*.28);window.__a={atk:e.st.atk,def:e.st.def,hp:e.hp,mhp:e.mhp,lk:JSON.stringify(e.lk)};if('${id}'==='urdrache')e.hp=Math.floor(e.mhp*.5);window.__f=0;phaseCheck().then(()=>__f=1).catch(f=>{__f=2;console.error(f.stack)})}0`);
    let ms = 0; while (!(await ev('__f')) && ms < 30000) { await vor(300); ms += 300; await page.keyboard.press('Enter'); }
    laengste = Math.max(laengste, ms); await vor(700); // die Abdunkelung eines Zaubers endet kurz danach
    const r = await ev(`(()=>{const e=B.en[0],a=__a,k=gbKasten(e.lk);return{f:__f,neu:JSON.stringify(e.lk)!==a.lk,ph:e.ph,atk:e.st.atk===Math.round(a.atk*(e.id==='aurelian'?1.3:1.22)),hp:e.hp<=e.mhp&&e.mhp===a.mhp,dim:!B.dimT,fuss:Math.round(e.y+32*e.s),x:Math.round(e.x+k.x*e.s),oben:Math.round(e.y+k.y*e.s),rechts:Math.round(e.x+(k.x+k.w)*e.s),jit:!(e.jit>now)}})()`);
    if (r.f !== 1 || !r.neu || r.ph !== 2 || !r.atk || !r.hp || !r.dim || r.fuss > 174 || r.fuss < 90 || r.x < -6 || r.oben < -24 || r.rechts > 214 || !r.jit) l2.push(id + ' ' + JSON.stringify(r));
  }
  soll(!l2.length, `${name}: Verwandlung aller Bosse, längste ${laengste} ms ${l2.slice(0, 5).join(' | ')}`);
  // Ein Fehler beim Malen hält den Kampf nicht auf, der Boss behält sein altes Bild
  await ev(`{window.__ce=console.error;console.error=()=>{};window.__zw=zgPlatz;zgPlatz=()=>{throw new Error('Probe')};S.seal=true;B.en=[mkEnemy('hirte',0,1)];B.en[0].ph=1;B.en[0].hp=5;window.__f=0;phaseCheck().then(()=>__f=1)}0`);
  for (let i = 0; i < 80 && !(await ev('__f')); i++) { await vor(300); await page.keyboard.press('Enter'); }
  soll(await ev("console.error=__ce,zgPlatz=__zw,__f===1&&B.en[0].lk.mon!=='zghirte'&&!B.dimT"), `${name}: Fehler im Bild hält den Kampf nicht auf`);
  // Echter Ablauf: Der Hirte fällt unter die Hälfte, verwandelt sich, kämpft weiter und wird besiegt
  await ev(`{bossRuf=__bossOhneRuf;S.seal=true;for(const m of B.pa){m.lv=20;m.st=stats(m);m.hp=99999;m.lb=0}B.en=[mkEnemy('hirte',0,1)];const e=B.en[0];e.mhp=99999;e.hp=50100;e.st.def=1;window.__z=0;chooseCmd=async()=>{__z++;return{type:'atk',t:aliveEn()[0]}};__los({type:'atk',t:e})}0`);
  for (let i = 0; i < 160 && !(await ev("B.en[0].lk.mon==='zghirte'&&__z>6")); i++) { await vor(300); await page.keyboard.press('Enter'); }
  soll(await ev("B.en[0].lk.mon==='zghirte'&&B.en[0].ph===2&&__z>6"), `${name}: Hirte verwandelt sich im echten Kampf und kämpft weiter`);
  await ev('B.en.forEach(e=>e.hp=1);0'); for (let i = 0; i < 160 && !(await ev('window.__ende')); i++) { await vor(300); await page.keyboard.press('Enter'); }
  soll(await ev("window.__ende==='win'"), `${name}: Kampf endet mit ${await ev('String(window.__ende)')}`);
  soll(!fehler.length, `${name}: keine Fehler auf der Seite ${[...new Set(fehler)].slice(0, 3).join(' | ')}`);
  await ctx.close();
}
await Promise.all([lauf('de', 0), lauf('en', 2)]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
