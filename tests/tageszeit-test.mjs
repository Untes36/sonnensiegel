// Test für die Tageszeiten (js/tageszeit.js): Regeln für Tag und Nacht unverändert, Übergänge ohne Sprung, Fenster und Laternen, Schatten, alte Spielstände
// Aufruf (im Ordner tests):  node tageszeit-test.mjs   (etwa eine Minute)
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


async function lauf(name, sicht, opt, stand) {
  const fehler = [], ctx = await browser.newContext({ ...sicht, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang: 'de', lsel: 1, mus: 0, sfx: 0, vib: 0, wx: 1, ...opt }, stand]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms);
  await vor(500); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: Spielstand lädt`); await vor(1200);
  await ev("S.flags.planTipp=1;S.flags.wetter='klar';S.flags.hirte=1;S.flags.bes_dorf=1;S.riss=[];onEnter=async()=>{};busy=true;stack.length=0;UI.innerHTML='';0");
  // 1. Spielregeln: Nacht ist genau von Schritt 200 bis 395, Kessel ist immer dunkel
  soll(await ev("(()=>{S.map='feld';for(let c=0;c<800;c++){S.clk=c;const m=c%400;if(isNight()!==(m>=200&&m<395))return false;if((nightA()>=.31-1e-9)!==isNight()&&m!==395)return false}return true})()"), `${name}: Nacht wie bisher von 200 bis 395, zur Hälfte dunkel beim Wechsel`);
  soll(await ev("(()=>{S.map='kessel';for(let c=0;c<400;c+=7){S.clk=c;if(!isNight()||nightA()!==.62||tzOrt())return false}return true})()"), `${name}: Kessel bleibt immer Nacht`);
  // 2. Ein ganzer Tag, Schritt für Schritt: nirgends ein Sprung in der Helligkeit
  const stelle = { dorf: [10, 9], pass: [10, 8] };
  for (const k in stelle) {
    const q = await ev(`(()=>{Math.random=()=>.5;S.map='${k}';S.clk=0;TZ.uhr=0;placePlayer(${stelle[k]});const l=[],t0=now,ms=[];TZ.uhr=0;for(let c=0;c<=400;c+=2){S.clk=c;TZ.uhr=c;LI.stufe=2;LI.avg=16;const a=performance.now();g.setTransform(1,0,0,1,0,0);draw();ms.push(performance.now()-a);const D=g.getImageData(0,0,cv.width,cv.height).data;const s=[0,0,0];for(let i=0;i<D.length;i+=68)for(let j=0;j<3;j++)s[j]+=D[i+j];l.push(s.map(v=>v/(D.length/68)))}
      let sp=0,wo=0;for(let i=1;i<l.length;i++)for(let j=0;j<3;j++){const d=Math.abs(l[i][j]-l[i-1][j]);if(d>sp){sp=d;wo=i*2}}ms.sort((a,b)=>a-b);return[sp,wo,l[47],l[95],l[150],ms[ms.length>>1],ms.at(-3)]})()`);
    soll(q[0] < 6, `${name}: ${k}: größter Unterschied zwischen zwei Schritten ${q[0].toFixed(1)} von 255 (bei Schritt ${q[1]})`);
    const [mi, ab, na] = q.slice(2, 5);
    soll(ab[0] / ab[1] > mi[0] / mi[1] * 1.08 && na[0] + na[1] + na[2] < (mi[0] + mi[1] + mi[2]) * .8, `${name}: ${k}: abends röter, nachts dunkler`);
    console.log(`  ${name}: ${k}: ${q[5].toFixed(1)} ms je Bild, langsamste ${q[6].toFixed(1)} ms`);
  }
  // 3. Fenster und Laternen gehen nacheinander an und spät wieder aus
  const f = await ev(`(()=>{const z=(m,c)=>{S.map=m;S.clk=TZ.uhr=c;tzTick();let n=0;for(const b of gebaeude(m))for(const[x,y]of b.licht)if(tzFenster(b,x,y)>.5)n++;return n},an=new Set();let v=0;for(let c=150;c<235;c++){const n=z('dorf',c);if(n!==v)an.add(c);v=n}
    const la=c=>{S.map='stadt';S.clk=TZ.uhr=c;tzTick();const l=ents().filter(e=>e.prop==='gasslaterne').map(e=>({...e}));tzLaternen(l);return l.filter(e=>e.an).length+'/'+l.length};return{mittag:z('dorf',100),abend:z('dorf',214),nacht:z('dorf',350),stufen:an.size,l:[100,183,260].map(la)}})()`);
  soll(f.mittag === 0 && f.abend > 10 && f.nacht > 0 && f.nacht < f.abend * .6 && f.stufen >= 8, `${name}: Fenster mittags ${f.mittag}, abends ${f.abend} (in ${f.stufen} Schüben), spät nachts ${f.nacht}`);
  soll(f.l[0].startsWith('0/') && f.l[2].split('/')[0] === f.l[2].split('/')[1] && f.l[1] !== f.l[0] && f.l[1] !== f.l[2], `${name}: Laternen ${f.l.join(', ')}`);
  // 4. Schatten: morgens nach rechts, abends nach links, wenige Bilder im Speicher
  if (opt.licht !== 0) soll(await ev("(()=>{S.map='dorf';const k=c=>{S.clk=TZ.uhr=c;tzTick();return[TZ.kx,TZ.k]};const a=k(20),b=k(170),n=k(290);draw();return a[0]<-.3&&b[0]>.3&&n[1]>.2&&landBild('dorf').li.sch.size<=5})()"), `${name}: Schatten wandern von rechts nach links`);
  // 5. Jeder Ort zu jeder Tageszeit, dazu Kämpfe
  let n = 0; for (const k of await ev('Object.keys(MAPS)')) for (const c of [398, 25, 95, 192, 212, 300]) { const v = fehler.length; await ev(`S.map='${k}';S.clk=${c};{const r=MAPS['${k}'].rows;placePlayer(r[0].length>>1,r.length>>1)};draw();0`); n++; if (fehler.length > v) soll(false, `${k} ${c} ${fehler[v]}`); }
  soll(!fehler.length, `${name}: ${n} Ansichten ohne Fehler`);
  await ev("bossIntro=async()=>{};window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);0");
  for (const [k, c] of [['feld', 0], ['bucht', 190], ['wald', 95], ['burg', 212], ['kessel', 95]]) {
    await ev(`mode='walk';stack.length=0;UI.innerHTML='';window.__los=null;S.map='${k}';S.clk=${c};placePlayer(8,9);battle(['schleim']);0`); for (let i = 0; i < 40 && !(await ev('!!window.__los')); i++) await vor(200);
    soll(await ev('!!window.__los&&!!B.tz&&B.night===isNight()') && !fehler.length, `${name}: Kampf ${k} Schritt ${c} ${fehler[0] || ''}`);
  }
  soll(!(await ev('JSON.stringify(S)')).includes('"tz"'), `${name}: nichts Neues im Spielstand`);
  await ctx.close();
}
const HANDY = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, alt = JSON.parse(STAND); delete alt.clk;
await Promise.all([lauf('pc', { viewport: { width: 1000, height: 760 } }, {}, STAND), lauf('handy', HANDY, {}, JSON.stringify(alt)), lauf('einfach', HANDY, { licht: 0 }, STAND)]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
