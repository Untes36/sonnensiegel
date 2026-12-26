// Test für das Wetter (js/wetter.js): jede Wetterart auf jeder Karte im Freien und im Kampf, Schalter, Übergänge, Blitze
// Aufruf (im Ordner tests):  node wetter-test.mjs   (etwa eine halbe Minute)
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


async function lauf(name, sicht, opt, teil) {
  const fehler = [], ctx = await browser.newContext({ ...sicht, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang: 'de', lsel: 1, mus: 0, sfx: 0, vib: 0, wx: 1, fast: 2, pcv: 1, ...opt }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms);
  await vor(500); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`); await vor(1000);
  await ev("S.flags.planTipp=1;onEnter=async()=>{};bossIntro=async()=>{};PC.grenze=1;fitFS();busy=true;stack.length=0;UI.innerHTML='';0");
  const orte = await ev('Object.keys(WE_ORT)');
  // Verteilung und Beginn
  const v = await ev("(()=>{const o={},c=S.clk;let erst=1;for(const k in WE_ORT){o[k]={};S.map=k;for(let n=0;n<1000;n++){S.clk=n*WE_LANG+5;const a=wetterArt(k);o[k][a]=(o[k][a]||0)+1;if(n<1&&a!=='klar'&&k!=='bucht')erst=0}}S.clk=c;return{o,erst}})()");
  soll(v.erst === 1 && orte.every(k => k === 'bucht' || (Object.keys(v.o[k]).length >= 3 && v.o[k].klar > 180)), `${name}: überall wechselt das Wetter, zu Beginn scheint die Sonne; Feld ${JSON.stringify(v.o.feld)}`);
  soll(await ev("Object.keys(MAPS).filter(k=>!WE_ORT[k.replace(/^(tt|gs)_/,'')]).every(k=>{const z=weZiel(k);return WE_WERTE.every(w=>!z[w])})"), `${name}: in Häusern und Höhlen kein Wetter`);
  // Jede Art auf jeder Karte, Tag und Nacht
  let n = 0; for (const k of orte) for (const clk of [20, 300]) for (const art of ['klar', 'nebel', 'regen', 'gewitter']) {
    const vorher = fehler.length; await ev(`S.map='${k}';S.clk=${clk};S.flags.wetter='${art}';WE.ort=null;LI.stufe=2;WX.cap=1;{const r=MAPS['${k}'].rows;placePlayer(r[0].length>>1,r.length>>1)}0`); await vor(80); n++;
    const q = JSON.parse(await ev("JSON.stringify([wetterArt(S.map),WX.p.filter(p=>p.t==='r').length,WX.p.filter(p=>p.t==='s').length,WE.nebel])"));
    const ok = { klar: q[1] === 0, nebel: q[3] > .5, regen: q[1] > 80, gewitter: q[1] > 80, schnee: q[2] > 80, sturm: q[2] > 80 }[q[0]];
    if (!ok || fehler.length > vorher) soll(false, `${name}: ${k} ${clk} ${art} ${q} ${fehler.slice(vorher, vorher + 1)}`);
  }
  soll(!fehler.length, `${name}: ${n} Ansichten auf ${orte.length} Karten ohne Fehler`);
  // Langsam aufziehen, Blitze mit Abstand, keine Spur im Spielstand
  await ev("S.map='feld';S.clk=20;S.flags.wetter='klar';WE.ort=null;0"); await vor(100); const st = await ev('delete S.flags.wetter,JSON.stringify(S)');
  await ev("S.flags.wetter='gewitter';0"); await vor(1000); const m1 = await ev('WE.regen'); await vor(16000); const m2 = await ev('WE.regen');
  soll(m1 > .02 && m1 < .6 && m2 > .97, `${name}: Regen zieht langsam auf (${m1.toFixed(2)} → ${m2.toFixed(2)})`);
  if (teil === 1) { const bl = []; let l = await ev('WE.blitzT'); for (let i = 0; i < 90; i++) { await vor(500); const t = await ev('WE.blitzT'); if (t !== l) bl.push(t - l); l = t; }
  soll(bl.length >= 2 && bl.slice(1).every(t => t > 5000), `${name}: ${bl.length} Blitze in 45 Sekunden, nie dicht hintereinander`); }
  const st2 = await ev('delete S.flags.wetter,JSON.stringify(S)'), a1 = JSON.parse(st), a2 = JSON.parse(st2), anders = Object.keys(a2).filter(k => JSON.stringify(a1[k]) !== JSON.stringify(a2[k]));
  soll(!anders.filter(k => k !== 'pt').length, `${name}: der Spielstand bleibt unberührt ${anders}`);
  // Schalter
  await ev("S.flags.wetter='gewitter';OPT.wx=0;0"); await vor(200); soll(await ev('WE_WERTE.every(w=>!WE[w])&&!WX.p.length&&wetterHell()===0'), `${name}: mit „Wetter aus" ist alles weg`); await ev('OPT.wx=1;0');
  // Kampf: an jedem Ort einmal, Wetter je Ort verschieden, bis zum Ende
  const K = orte.map((k, i) => [k, i % 2 ? 300 : 20, ['gewitter', 'nebel', 'regen'][(i / 3 | 0) % 3]]).filter((_, i) => i % 3 === teil);// die drei Läufe teilen sich die Orte
  for (const [k, clk, art] of K) {
    const vorher = fehler.length; await ev(`S.map='${k}';S.clk=${clk};S.flags.wetter='${art}';window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);for(const m of S.party)m.hp=stats(m).mhp;window.__fertig=0;battle(${clk > 200 ? "['schatten','schatten']" : "(MAPS[S.map].enc||[['ritter','inquis']])[0]"},{safe:1}).then(()=>window.__fertig=1).catch(e=>{window.__fertig=1;console.error(e.stack)});0`);
    for (let i = 0; i < 40 && !(await ev('!!B&&!!__los')); i++) await vor(200); await vor(300);
    const q = await ev("JSON.stringify([weKampf(kgOrt()),B.wx&&B.wx[0].length+B.wx[1].length,WE.nebel>.5])");const [a, t, f] = JSON.parse(q);
    if (!a || !(t > 20 || f)) soll(false, `${name}: Kampf ${k} ${art} ohne Wetter ${q}`);
    await ev("wetterBlitz();for(const e of B.en){e.hp=1;e.d={...e.d}}for(const m of B.pa)m.st.atk=9999;chooseCmd=async()=>({type:'atk',t:B.en.find(e=>e.hp>0)});__los({type:'atk',t:B.en[0]});0");
    for (let i = 0; i < 60 && !(await ev('__fertig')); i++) { await vor(300); await page.keyboard.press('Enter'); }
    if (!(await ev('__fertig')) || fehler.length > vorher) { soll(false, `${name}: Kampf ${k} ${fehler.slice(vorher, vorher + 2).join(' | ')}`); break; }
  }
  await ev("S.map='dom';S.flags.wetter='gewitter';window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);battle(['ritter'],{safe:1});0"); await vor(3000);
  soll(await ev('!!B&&!weKampf(kgOrt())&&WE.regen===0'), `${name}: im Dom bleibt es trocken, ${K.length} Kämpfe im Freien mit Wetter`);
  await ev("B=null;mode='walk';0"); await vor(200); soll(!fehler.length, `${name}: ohne Fehler ${fehler.slice(0, 2).join(' | ')}`);
  await ctx.close();
}
const HANDY = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
await Promise.all([lauf('pc', { viewport: { width: 1000, height: 760 } }, { licht: 2 }, 0), lauf('handy', HANDY, { licht: 1 }, 1), lauf('einfach', HANDY, { licht: 0 }, 2)]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
