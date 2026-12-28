// Test für den Sturz in der Dornenklamm (js/sturz.js): Ablauf, Abkürzen, alter Spielstand weit weg vom Geröll, das Feld danach, Betreten der Höhle
// Aufruf (im Ordner tests):  node sturz-test.mjs   (etwa eine halbe Minute, Bilder in ergebnis/sturz)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..'), OUT = path.join(HIER, 'ergebnis', 'sturz'); fs.mkdirSync(OUT, { recursive: true });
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
const PC = { viewport: { width: 1280, height: 720 } }, HANDY = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
const LAEUFE = [
  { name: 'pc-kaela', vp: PC, lang: 'de', fem: 1, wer: ['brann', 'cassian'], x: 20, y: 19, soll: /Kaela steigt auf das Geröll\. Unter ihren.*Kleine!.*nie Fels/s },
  { name: 'handy-kael-en-fern', vp: HANDY, lang: 'en', fem: 0, wer: ['brann'], x: 6, y: 12, kurz: 1, soll: /Kael climbs onto the rubble.*beneath his.*Kid!.*never any rock/s },
  { name: 'ruhig-allein', vp: { ...PC, reducedMotion: 'reduce' }, lang: 'de', fem: 1, wer: [], x: 20, y: 21, soll: /ihren Stiefeln(?!.*Kleine!).*rauscht Wasser/s }
];
async function lauf(f) {
  const fehler = [], ctx = await browser.newContext({ ...f.vp, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang: f.lang, lsel: 1, pcv: 1, fast: 0, txt: 3, mus: 0, sfx: 2, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms), bis = (c, ms = 20000) => page.waitForFunction(c => window.__ev(c), c, { timeout: ms, polling: 30 }), bild = n => page.screenshot({ path: path.join(OUT, `${f.name}-${n}.png`) });
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(250); }
  await bis("mode==='walk'&&!!S");
  await ev(`achCheck=()=>0;Object.assign(S.flags,{intro:1,hirte:1,bericht:1,hexe:1,archiv:1,koloss:1,ch3:1,stadt:1,klamm:1,stein:1,riss22:1,ttDone:1,ttInit:1,h_nk:1,h_riss:1});for(const k of['hoehle','nkDone','nkT'])delete S.flags[k];
    S.chap=3;S.seal=true;S.fem=${f.fem};S.party=S.party.filter(m=>m.id==='kael');S.party[0].n='${f.fem ? 'Kaela' : 'Kael'}';for(const id of ${JSON.stringify(f.wer)})S.party.push(mkMember(id));if(!S.lyraM)S.lyraM=mkMember('lyra');
    S.map='klamm';placePlayer(${f.x},${f.y});window.__n=0;{const a=nkTeil;nkTeil=async t=>{window.__n=t;window.__ort=[S.x,S.y].join();if(window.__echt)return a(t)}};0`);
  await w(700); const texte = [];
  const weiter = async () => { await page.waitForFunction(() => document.querySelector('.dlg'), null, { timeout: 15000 }); await w(350); texte.push(await page.evaluate(() => [...document.querySelectorAll('.dlg')].pop().innerText)); };
  const ok = async () => { const vor = texte.at(-1); for (let i = 0; i < 12; i++) { await page.keyboard.press('Enter'); await w(140); if (await page.evaluate(v => { const d = [...document.querySelectorAll('.dlg')].pop(); return !d || d.innerText !== v; }, vor)) return; } };
  await ev('run(onStep);0');
  await bis("!!ST&&ST.was==='oben'"); await weiter(); await bild('1-geroell'); await ok();
  await bis("ST.was==='bruch'"); await w(700); await bild('2-einbruch');
  await bis("ST.was==='haengt'"); await weiter(); await bild('3-kante'); await ok();
  await bis("ST.was==='schacht'"); const t = Date.now(); await w(900); await bild('4-schacht');
  if (f.kurz) { await page.keyboard.press('Enter'); await bis("ST.was==='weg'"); soll(Date.now() - t < 2600, `${f.name}: der Fall lässt sich abkürzen (${Date.now() - t} ms)`); }
  else { await bis("ST.was!=='schacht'||stZeit()>ST_FALL*.84"); await bild('5-wasser'); await bis("ST.was==='weg'"); }
  await w(900); for (let i = 0; i < 6 && !await ev('window.__n'); i++) { if (await page.evaluate(() => !!document.querySelector('.dlg'))) { await weiter(); if (!i) await bild('6-loch'); await ok(); } await w(300); }
  await bis('window.__n===1');
  soll(f.soll.test(texte.join('\n')), `${f.name}: Texte der Reihe nach (${texte.length})`);
  soll(await ev("!ST&&window.__ort==='20,19'"), `${f.name}: endet am Rand des Lochs, nichts bleibt hängen`);
  // Die Nacht: Loch offen und gesperrt. Der Morgen: zugeschüttet und begehbar
  await ev("fade=0;S.nk=1;S.tt=1;S.ttF={};S.map='tt_klamm';placePlayer(20,19);S.dir=2;0"); await w(500); await bild('7-nacht');
  soll(await ev("solidAt(20,20)&&!!entAt(20,20).talk"), `${f.name}: nachts ist das Loch offen`);
  await ev("S.nk=0;S.tt=0;S.ttF=null;S.map='klamm';S.flags.nkDone=1;placePlayer(20,19);0"); await w(500); await bild('8-morgen');
  soll(await ev("!solidAt(20,20)&&!solidAt(20,21)"), `${f.name}: am Morgen ist der Weg frei`);
  // In der Höhle kommt der alte Satz nicht mehr
  await ev("window.__sag=[];say=async(n,t)=>{__sag.push(t)};info=async()=>{};rissZurueck=async()=>{};seranaKap4=async()=>{};S.map='hoehle';placePlayer(11,1);0"); await ev('onEnter().then(()=>window.__drin=1);0'); await bis('window.__drin');
  soll(await ev("!!S.flags.hoehle&&S.chap===4&&!__sag.some(t=>/Dämonenfraß|Haferbrei/.test(t))"), `${f.name}: Höhle ohne „Dämonenfraß“ (${await ev('__sag.length')} Sätze)`);
  soll(!fehler.length, `${f.name}: keine Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
await Promise.all(LAEUFE.map(f => lauf(f).catch(e => soll(false, `${f.name}: ${String(e).slice(0, 300)}`))));
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
