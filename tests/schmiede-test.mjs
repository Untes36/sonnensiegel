// Test für js/schmiede.js: jede Waffe, Rüstung und Kopfbedeckung an jeder Figur, Laden, alter Spielstand, Kampf
// Aufruf (im Ordner tests):  node schmiede-test.mjs   (Bilder landen in tests/ergebnis)
// Benutzt den alten Spielstand stand-kap3.json.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis'); fs.mkdirSync(OUT, { recursive: true });
const STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  r.end(f.endsWith('.js') ? haken(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const fehler = []; let n = 0;
const soll = (ok, t) => { n++; if (!ok) fehler.push(t); console.log(ok ? 'ok  ' : 'FEHLER', t); };

for (const [lang, viewport] of [['de', { width: 1000, height: 800 }], ['en', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: lang === 'en', serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => {
    if (localStorage.getItem('sonnensiegel-v1')) return;
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, STAND]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `schmiede-${name}-${lang}.png`) });
  const taste = async (k, ms = 200) => { await page.keyboard.press(k); await sleep(ms); };
  const laden = async () => {
    await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
    for (let i = 0; i < 60 && !await ev("mode==='title'&&stack.length>0"); i++) await sleep(100);
    await taste('ArrowDown'); await taste('Enter', 700);
    for (let i = 0; i < 80 && !await ev("mode==='walk'&&!busy&&!stack.length&&fade<.05"); i++) { if (await ev('stack.length>0')) await taste('Enter'); await sleep(100); }
  };
  await laden();
  soll(await ev("mode==='walk'&&S.party.length>0"), lang + ': alter Spielstand lädt');
  // jedes Stück an jeder Figur, die es tragen darf: Kampf, Karte vorn/hinten/seitlich, Porträt
  const r = JSON.parse(await ev(`(()=>{const f=[],c=document.createElement('canvas');c.width=c.height=200;const x=c.getContext('2d'),fem=S.fem;let n=0;
    const D=JSON.stringify;for(const id in EQ){const it=EQ[id];if(!it.v)continue;
      if(it.s==='w'&&it.v.t!=='kralle'){const w=smWaffe(it.v);if(w.length<25||w.some(p=>!Number.isFinite(p[0]+p[1])||!/^#[0-9a-f]{6}$/i.test(p[4])))f.push(id+' Waffe');if(smKlein(it.v,'s').length<6||smKlein(it.v,'v').length<6)f.push(id+' klein')}
      if(OPT.lang==='en'&&tr(it.n)===it.n&&!/^(Flammberge|Bastardschwert)$/.test(it.n))f.push(id+' ohne Englisch');
      for(const who of it.who)for(const w of who==='kael'?[0,1]:[0]){S.fem=w;try{const o=lookOf({id:who,zeigH:1,eq:{...DEF_EQ[who],[it.s]:id}});
        for(const pose of['idle','strike','kneel'])fig({...o,pose},50,50,2,{hd:1,ctx:x});fig(o,50,50,2,{ctx:x});fig(o,50,50,2,{ctx:x,back:1});fig(o,50,50,2,{ctx:x,side:1});if(who!=='wolf')drawPort(c,o,'neutral');n++}catch(e){f.push(id+' '+who+' '+e.message)}}}
    S.fem=fem;return D({n,f})})()`));
  soll(r.n > 150 && !r.f.length, `${lang}: ${r.n} Trageproben ${r.f.slice(0, 8).join(', ')}`);
  // zwei Waffen dürfen nicht gleich aussehen
  const gleich = await ev(`(()=>{const m={},d=[];for(const id in EQ)if(EQ[id].s==='w'&&EQ[id].v.t!=='kralle'){const k=JSON.stringify(smWaffe(EQ[id].v));if(m[k])d.push(m[k]+'='+id);m[k]=id}return d.join(',')})()`);
  soll(!gleich, `${lang}: jede Waffe hat ein eigenes Bild ${gleich}`);
  // Laden: neues Stück kaufen und anlegen
  for (const kap of [2, 3, 4]) {
    await ev(`S.chap=${kap};S.gold=9999;shop('Händler','Hallo.',{cats:[0]});0`); await sleep(500); await taste('Enter', 500);
    if (kap === 3) { await page.locator('.menu button', { hasText: await ev("tr('Dämmerklinge')") }).last().hover().catch(() => {}); await sleep(200) }
    await bild('laden' + kap);
    soll(await page.locator('.shopl button').count() > 5, `${lang}: Laden Kapitel ${kap} hat Waffen`);
    if (kap === 3) {
      await page.locator('.shopl button', { hasText: await ev("tr('Dämmerklinge')") }).click();
      for (let i = 0; i < 12 && !await ev("S.party[0].eq.w==='daemmerklinge'"); i++) await taste('Enter', 350);
      soll(await ev("S.party[0].eq.w==='daemmerklinge'"), lang + ': gekauft und angelegt');
    }
    for (let i = 0; i < 12 && await ev('stack.length>0'); i++) await taste('Escape', 250);
  }
  await ev('save();0'); await laden();
  soll(await ev("S.party[0].eq.w==='daemmerklinge'"), lang + ': neues Stück bleibt nach dem Laden');
  await ev("S.party[0].eq.a='greifenruestung';S.party[0].eq.h='greifenhelm';for(const[id,w,a,h]of[['lyra','hirschstab','bluetenkleid','bluetenkranz'],['brann','donnerhammer','eberpanzer','eberhelm'],['cassian','loewenpartisane','loewenrock','gardehelm'],['wolf','drachenkrallen','drachenharnisch','drachenstirn']]){const m=S.party.find(q=>q.id===id);if(m)Object.assign(m.eq,{w,a,h})}0");
  await bild('karte');
  await ev("equipMember(S.party[0]);0"); await sleep(400); await bild('menue'); await taste('Escape');
  await ev("battle(['minenwyrm'],{});0"); await sleep(5000);
  await bild('kampf');
  soll(await ev("mode==='battle'"), lang + ': Kampf läuft');
  await ctx.close();
}
await browser.close(); server.close();
console.log(`${n} Prüfungen, ${fehler.length} Fehler`); fehler.forEach(f => console.log(' -', f));
process.exit(fehler.length ? 1 : 0);
