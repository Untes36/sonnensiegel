// Test für die Fähigkeiten der Gegner und die angekündigten Angriffe (js/faehigkeiten.js)
// Aufruf (im Ordner tests):  node faehigkeiten-test.mjs   (etwa eine Minute)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis'); fs.mkdirSync(OUT, { recursive: true });
const ARG = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const BOT = fs.readFileSync(path.join(HIER, 'bot-im-spiel.js'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  if (f.endsWith('.js') && path.dirname(f) === path.join(REPO, 'js')) { r.writeHead(200, { 'content-type': TYP['.js'] }); r.end(haken(fs.readFileSync(f, 'utf8')).replace('const sleep=', 'let sleep=')); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL_ = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ headless: !ARG.sichtbar, executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const ev = (page, code) => page.evaluate(c => window.__ev(c), code);
async function warteAuf(page, code, ms = 15000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(page, code).catch(() => false)) return true; await sleep(100); } return false; }

const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const fehler = [], maengel = [];
const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) maengel.push(t); };
async function seite(f) {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, serviceWorkers: 'block' });
  await ctx.addInitScript(opt => { if (sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i', '1'); localStorage.setItem('sonnensiegel-opt', JSON.stringify(opt)); localStorage.setItem('sonnensiegel-mute', '1'); },
    { lang: f.lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => fehler.push(`${f.name}: ${String(e.stack || e).slice(0, 600)}`));
  page.on('console', m => { if (m.type() === 'error') fehler.push(`${f.name}: ${m.text().slice(0, 400)}`); });
  await page.goto(URL_); await page.waitForFunction(() => window.__ev);
  await ev(page, BOT);
  // Neues Spiel (Leicht), dann bis zum ersten Laufen
  await warteAuf(page, "mode==='title'&&stack.length>0");
  for (const k of ['Enter', 'Enter', 'ArrowUp', 'Enter']) { await page.keyboard.press(k); await sleep(150); }
  const t0 = Date.now();
  while (Date.now() - t0 < 90000) { const r = await ev(page, '__bot()'); if (await ev(page, "mode==='walk'&&!!S&&!!S.flags.intro&&!stack.length&&!busy")) break; await sleep(r === 'warten' ? 60 : 25); }
  return { ctx, page };
}
// Kampf aufbauen, ohne dass die Runden laufen: So lässt sich jeder Zug einzeln prüfen
const KAMPF = `window.__kampf=async(ids,karte)=>{S.map=karte||'feld';S.chap=3;S.gold=500;S.flags.planTipp=1;for(const id of['lyra','brann','wolf'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=15;delete m.sts;delete m.buf;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  window.__alt=window.__alt||chooseCmd;window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);run(()=>battle(ids,{safe:1}).catch(()=>{}));
  while(!B||!__los)await new Promise(r=>setTimeout(r,20))};
  window.__voll=()=>{for(const m of B.pa){m.hp=m.st.mhp;m.mp=30;m.guard=0;m.koR=0;delete m.koMsg;delete m.sts;delete m.buf}for(const e of B.en){delete e.sts;delete e.buf}};
  0`;

for (const lang of ['de', 'en']) {
  const { ctx, page } = await seite({ name: lang, lang }); await ev(page, KAMPF);
  await ev(page, 'window.__schlaf=sleep;sleep=ms=>__schlaf(ms*.1);window.__anim=anim;anim=(ms,f,e)=>__anim(ms*.15,f,e);window.__bm=bmsg;window.__t=new Set();bmsg=(t,ms)=>{__t.add(gT(t));return __schlaf(1)};window.__no=note;note=t=>{__t.add(gT(t));__no(t)};0');
  // 1. Jeder Gegner hat Fähigkeiten, und jede läuft ohne Fehler, mit und ohne Siegel
  const r = await ev(page, `(async()=>{const aus=[],ohne=Object.keys(EN).filter(k=>!FAEH[k]||FAEH[k].length<2),fremd=Object.keys(FAEH).filter(k=>!EN[k]);let n=0;
    await __kampf(['golem']);
    for(const siegel of [true,false])for(const id of Object.keys(EN)){S.seal=siegel;B.en=[mkEnemy(id,0,1)];const e=B.en[0];
      for(const f of FAEH[id]||[]){B.en=[e];e.hp=Math.round(e.mhp*.5);__voll();planStart(e,f,B.pa[0]);__t.add(gT(planText()));__t.add(gT(eName(e)+' '+(f.v?f.v[0]:'holt weit aus.')));e.plan=null;
        const hp=B.pa.reduce((a,m)=>a+m.hp,0),eh=e.hp;let t;try{await fMach(e,f,B.pa[0]);n++}catch(x){aus.push(id+' '+f.n[0]+': '+x.message)}
        const weniger=B.pa.reduce((a,m)=>a+m.hp,0)<hp;if(f.m&&!weniger)aus.push(id+' '+f.n[0]+': kein Schaden');if(f.a==='heil'&&e.hp<=eh)aus.push(id+' '+f.n[0]+': heilt nicht');if(f.a==='ruf'&&B.en.length<2)aus.push(id+' '+f.n[0]+': ruft niemanden');
        if(f.a==='selbst'&&!(e.buf&&e.buf[f.b[0]]))aus.push(id+' '+f.n[0]+': stärkt nicht')}
    }
    S.seal=true;B.en=[mkEnemy('golem',0,1)];return JSON.stringify({aus,ohne,fremd,n,t:[...__t]})})()`).then(JSON.parse);
  soll(!r.aus.length, `${lang}: ${r.n} Fähigkeiten ausgeführt ${r.aus.join('; ')}`);
  soll(!r.ohne.length && !r.fremd.length, `${lang}: jeder Gegner hat eigene Fähigkeiten ${r.ohne} ${r.fremd}`);
  if (lang === 'en') { const d = r.t.filter(t => DE.test(t.replace(/Kael|Lyra|Brann|Nox/g, ''))); soll(!d.length, 'en: keine deutschen Reste ' + d.slice(0, 20).join(' | ')); }
  if (lang === 'de') {
    // 2. Abwehren, Unterbrechen, Schlaf und Phasenwechsel
    const p = await ev(page, `(async()=>{const o={};B.en=[mkEnemy('urdrache',0,1)];const d=B.en[0],f=FAEH.urdrache[1],m=B.pa[0];
      const mittel=async g=>{let s=0;for(let i=0;i<12;i++){__voll();m.guard=g;const h=m.hp=99999;await fMach(d,f,m);s+=h-m.hp}return s/12};
      o.offen=await mittel(0);o.abwehr=await mittel(1);__voll();
      B.runde=5;planStart(d,f,m);hurt(d,d.plan.max-1,1);o.haelt=!!d.plan;hurt(d,5,1);o.bruch=!d.plan&&d.taumel===1;o.pause=d.planAb;delete d.taumel;
      const g=B.en[1]=mkEnemy('golem',1,2);planStart(g,FAEH.golem[0],m);addSt(g,'schlaf',2,1);o.schlaf=!g.plan;delete g.sts;
      planStart(d,f,m);d.ph=2;await bossPhase(d,3);o.phase=!d.plan;
      B.runde=9;planStart(d,f,m);await enemyTurn(d);o.nichtSofort=!!d.plan;B.runde=10;__voll();const h=m.hp;await enemyTurn(d);o.kommt=!d.plan&&m.hp<h;
      const gold=S.gold,b=mkEnemy('bandit',0,1);B.en=[b];__voll();await fMach(b,FAEH.bandit[0],m);o.raub=S.gold+(b.beute||0)===gold&&b.beute>0;
      return JSON.stringify(o)})()`).then(JSON.parse);
    soll(p.abwehr < p.offen * .4, `Abwehr senkt den starken Angriff von ${Math.round(p.offen)} auf ${Math.round(p.abwehr)}`);
    soll(p.haelt && p.bruch && p.pause === 8, 'genug Schaden unterbricht'); soll(p.schlaf, 'Schlaf unterbricht'); soll(p.phase, 'Phasenwechsel räumt die Ankündigung ab');
    soll(p.nichtSofort && p.kommt, 'der Angriff kommt erst in der nächsten Runde'); soll(p.raub, 'gestohlenes Gold wird gemerkt');
  }
  await ctx.close();
}
soll(!fehler.length, 'keine JavaScript-Fehler ' + fehler.slice(0, 5).join(' | '));
await browser.close(); server.close();
process.exit(maengel.length ? 1 : 0);
