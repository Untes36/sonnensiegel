// Test für die Kamera im Kampf (js/kamera.js): jede Ultimate, jeder starke Bossangriff, letzter Treffer, Schalter, Handy, alter Spielstand
// Aufruf (im Ordner tests):  node kamera-test.mjs   (etwa eine Minute; die Uhr des Browsers wird vorgestellt)
// Bilder dazu:  BILDER=/pfad node kamera-test.mjs   legt je Szene ein paar Bilder ab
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
const BILDER = process.env.BILDER; if (BILDER) fs.mkdirSync(BILDER, { recursive: true });

async function seite(name, opt = {}, vp = { width: 960, height: 570 }, mehr = {}) {
  const fehler = [], ctx = await browser.newContext({ viewport: vp, serviceWorkers: 'block', ...mehr });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang: 'de', lsel: 1, pcv: 1, fast: 0, mus: 0, sfx: 0, vib: 0, licht: 1, ...opt }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms); await vor(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
  for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
  soll(await ev("mode==='walk'&&!!S"), `${name}: alter Spielstand lädt`);
  // __m: größte Nähe und ob der Ausschnitt je über den Rand des Kampfbildes ragt
  await ev(`stack.length=0;UI.innerHTML='';S.flags.planTipp=1;toast=()=>{};bossIntro=async()=>{};window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);window.__m={z:1,raus:0};
    drawBattle=(alt=>()=>{try{alt();const l=kaLage();if(l){__m.z=Math.max(__m.z,l[0]);const h=(160+pcRand())/l[0],e=.01;if(!(l[1]-h>=-pcRand()-e&&l[1]+h<=320+pcRand()+e&&l[2]-88/l[0]>=-e&&l[2]+92/l[0]<=180+e))__m.raus++}}catch(e){console.error('Zeichnen: '+e.stack)}})(drawBattle);
    const eAlt=ulBild;ulBild=(ms,d,...r)=>eAlt(ms,k=>{try{d(k)}catch(e){console.error('Bild: '+e.stack)}},...r);busy=true;battle(['golem'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0`);
  for (let i = 0; i < 40 && !(await ev('!!B&&!!__los')); i++) await vor(200);
  await ev('window.__pa=B.pa;0'); return { page, ev, vor, fehler, ctx, name };
}
const vorbereiten = (o, g, hp) => `{B.pa=${JSON.stringify(o)}.map(k=>mkMember(k,20));for(const m of B.pa){m.lv=20;m.st=stats(m);m.hp=m.st.mhp=9999;m.lb=0}B.en=${JSON.stringify(g)}.map((k,i,a)=>mkEnemy(k,i,a.length));for(const e of B.en)e.hp=e.mhp=${hp};
  B.eff=[];B.parts=[];B.fx=[];B.ka=null;B.kaStoss=B.kaEnde=0;B.act=-1;__m.z=1;__m.raus=0;window.__f=0;updPanel()}0`;
let nr = 0;
async function ablauf(p, titel, los, { nah = 1.3 } = {}) {
  await p.ev(`(async()=>{${los}})().then(()=>window.__f=1).catch(e=>{window.__f=2;console.error(e.stack)});0`);
  let ms = 0, n = nr++, i = 0; while (ms < 14000 && !(await p.ev('__f'))) { await p.vor(200); ms += 200; if (BILDER && ms % 400 === 0) await p.page.screenshot({ path: `${BILDER}/${titel.replace(/[^\wäöüß]+/gi, '_')}-${String(i++).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 80 }); }
  await p.vor(2200); const r = await p.ev(`({f:__f,z:+__m.z.toFixed(2),raus:__m.raus,zu:!B.ka,ult:B.kaUlt||0,boss:B.kaBoss||0})`);
  const ok = r.f === 1 && !r.raus && r.zu && !r.ult && !r.boss && (nah ? r.z >= nah : r.z === 1) && !p.fehler.length;
  if (!ok) soll(false, `${p.name}: ${titel} ${JSON.stringify(r)} ${p.fehler.splice(0).slice(0, 2).join(' | ')}`); return ok;
}
const boss = (k, i) => `const e=B.en[0];await fMach(e,FAEH['${k}'][${i}],B.pa[0])`;

// Alle Ultimates und alle starken Bossangriffe, auf vier Seiten verteilt
async function teil(t, n) {
  const p = await seite(`Teil ${t + 1}`), L = await p.ev(`[...Object.keys(LB).map(h=>['u',h]),...Object.keys(EN).filter(k=>EN[k].boss).flatMap(k=>(FAEH[k]||[]).map((f,i)=>['b',k,i,f.n[0],f.gross&&!!(BA_BILD[k]||{})[f.n[0]]]).filter(x=>x[4]))]`); let gut = 0, da = 0;
  for (let i = t; i < L.length; i += n) {
    const [a, h, j, titel] = L[i]; da++;
    if (a === 'b') { await p.ev(vorbereiten(['kael', 'lyra', 'brann', 'morla'], [h], 99999)); gut += await ablauf(p, `Boss ${h} ${titel}`, boss(h, j), { nah: 1.1 }); }
    else { const bd = { weltenbaum: 'kreis', ewigenacht: 'daemmerung' }[h], id = bd || h === 'halbwolf' || h === 'vampir' ? 'kael' : h === 'noxwolf' ? 'wolf' : h;
      await p.ev(vorbereiten([...new Set(['kael', id, 'lyra', 'brann'])], ['golem', 'skelett', 'ratte'], 99999)); await p.ev(`{const u=B.pa.find(m=>m.id==='${id}');${h === 'halbwolf' ? 'u.wolfG=1;' : ''}${h === 'noxwolf' ? 'u.wolfG=1;u.wolfVor={atk:u.st.atk,spd:u.st.spd,def:u.st.def};' : ''}${h === 'vampir' ? 'u.vampG=1;' : ''}${bd ? `S.flags.bund='${bd}';` : 'delete S.flags.bund;'}window.__u=u}0`);
      gut += await ablauf(p, `Ultimate ${h}`, 'await doLB(__u)', { nah: 1.8 }); }
  }
  soll(gut === da, `${p.name}: Kamera fährt bei ${gut} von ${da} Ultimates und Bossangriffen heran und kehrt zurück`); await p.ctx.close();
}
async function rest() {
  // Letzter Treffer: normaler Hieb, Zauber, Ultimate, und nicht beim vorletzten Gegner
  const HIEB = "await doCmd(B.pa[0],{type:'sk',k:'licht',t:B.en[0]})";
  const p = await seite('Letzter Treffer', { fast: 1 });
  for (const [t, g, los] of [['Hieb', ['minenwyrm'], HIEB], ['Hieb auf Ratte', ['ratte'], HIEB], ['Ultimate', ['golem', 'skelett', 'ratte'], 'await doLB(B.pa[0])']]) { await p.ev(vorbereiten(['kael', 'lyra', 'brann', 'morla'], g, 1)); await p.ev('for(const m of B.pa)m.mp=200;0'); soll(await ablauf(p, 'Letzter ' + t, los), `letzter Treffer (${t}): Bild fährt heran und zurück`); }
  await p.ev(vorbereiten(['kael', 'lyra'], ['ratte', 'golem'], 99999)); await p.ev('B.en[0].hp=1;for(const m of B.pa)m.mp=200;0'); soll(await ablauf(p, 'Vorletzter', HIEB, { nah: 0 }), 'solange noch ein Gegner steht, bleibt das Bild ruhig');
  // Ganzer Kampf bis zum Sieg
  await p.ev("{B.pa=__pa;for(const m of B.pa){m.st=stats(m);m.hp=m.st.mhp;m.lb=100}B.en=[mkEnemy('ratte',0,1)];B.en[0].hp=1;chooseCmd=async()=>({type:'lb'});__los({type:'lb'})}0");
  for (let i = 0; i < 80 && !(await p.ev('window.__ende')); i++) { await p.vor(300); await p.page.keyboard.press('Enter'); }
  soll(await p.ev("__ende==='win'&&!B"), 'echter Kampf endet nach der Ultimate mit einem Sieg'); await p.ctx.close();
  // Schalter aus
  const a = await seite('Kamera aus', { kam: 0 }); await a.ev(vorbereiten(['kael', 'lyra', 'brann', 'morla'], ['urdrache'], 99999)); soll(await ablauf(a, 'aus Boss', boss('urdrache', 0), { nah: 0 }), 'Schalter aus: Bossangriff ohne Fahrt');
  await a.ev(vorbereiten(['kael', 'lyra', 'brann', 'morla'], ['golem'], 1)); soll(await ablauf(a, 'aus Ultimate', 'await doLB(B.pa[0])', { nah: 0 }), 'Schalter aus: Ultimate ohne Fahrt');
  await a.ev('optMenu();0'); await a.vor(300); soll((await a.page.evaluate(() => document.querySelector('#ui').innerText)).includes('Kamerafahrten'), 'Schalter steht in den Einstellungen'); await a.ctx.close();
}
async function handy(quer) {
  const n = quer ? 'Handy quer' : 'Handy hoch', p = await seite(n, { fast: 2 }, quer ? { width: 844, height: 390 } : { width: 390, height: 844 }, { hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  await p.ev(vorbereiten(['kael', 'lyra', 'brann', 'morla'], ['urdrache'], 99999)); soll(await ablauf(p, n + ' Boss', boss('urdrache', await p.ev('FAEH.urdrache.findIndex(f=>f.gross)')), { nah: 1.1 }), `${n}: Bossangriff`);
  await p.ev(vorbereiten(['kael', 'lyra', 'brann', 'morla'], ['golem', 'skelett'], 1)); soll(await ablauf(p, n + ' Ultimate', 'await doLB(B.pa[0])', { nah: 1.8 }), `${n}: Ultimate`); await p.ctx.close();
}
const N = 4; await Promise.all([...Array.from({ length: N }, (_, t) => teil(t, N)), rest(), handy(0).then(() => handy(1))]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
