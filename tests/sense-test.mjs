// Test für Kaelas Sensen: Haltung, Schwung, Namen, Techniken, Ultimate, Rückblende
// Aufruf (im Ordner tests):  node sense-test.mjs   (Bilder landen in tests/ergebnis)
// Nimmt den alten Spielstand stand-kap3.json einmal als Kaela und einmal als Kael.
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


const stand = fem => { const o = JSON.parse(STAND); if (fem) { o.fem = 1; o.party.find(m => m.id === 'kael').n = 'Kaela'; } return JSON.stringify(o); };
const LAEUFE = [['de', 1, { width: 1000, height: 800 }], ['en', 1, { width: 390, height: 844 }], ['de', 0, { width: 1000, height: 800 }]], schaden = {};
await Promise.all(LAEUFE.map(async ([lang, fem, viewport]) => {
  const wer = (fem ? 'kaela-' : 'kael-') + lang, ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => {
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, stand(fem)]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(wer + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => m.type() === 'error' && fehler.push(wer + ' Konsole: ' + m.text().slice(0, 300)));
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `sense-${name}-${wer}.png`) });
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await sleep(700);
  await bild('titel');
  for (const t of ['ArrowDown', 'Enter']) { await page.keyboard.press(t); await sleep(250); }
  for (let i = 0; i < 40 && !(await ev("mode==='walk'&&!!S")); i++) await sleep(200);
  soll(await ev("mode==='walk'&&!!S"), wer + ': alter Spielstand lädt');
  await ev("stack.length=0;UI.innerHTML='';busy=false;0"); await sleep(400); await bild('karte');

  // Namen, Werte und Bild jeder Waffe
  const W = await ev(`JSON.stringify(Object.keys(SENSE).map(k=>{const h=S.party.find(m=>m.id==='kael'),alt=h.eq.w;h.eq.w=k;const r={k,n:gT(eqName(k,h)),t:lookOf(h).w.t,atk:EQ[k].atk,fremd:gT(eqName(k,{id:'brann',eq:{w:k}})),ft:waffenBild({id:'brann'},k).t};h.eq.w=alt;return r}))`).then(JSON.parse);
  if (fem) {
    soll(W.every(w => w.t === 'sense'), wer + `: alle ${W.length} Waffen sehen bei Kaela wie Sensen aus`);
    soll(W.every(w => !/schwert|säbel|rapier|klinge$|sword|sabre|saber|rapier|blade/i.test(w.n)), wer + ': kein Sensenname klingt nach Schwert: ' + W.map(w => w.n).join(', '));
    if (lang === 'en') soll(W.every(w => !/sense/i.test(w.n)), 'en: alle Sensennamen übersetzt');
  } else soll(W.every(w => w.t !== 'sense' && !/sense|scythe/i.test(w.n)), wer + ': Kael behält das Schwert');
  soll(W.every(w => w.ft !== 'sense' && !/sense|scythe/i.test(w.fremd)), wer + ': an Gefährten bleibt es ein Schwert');
  soll(await ev(`(()=>{return Object.keys(EQ).filter(k=>EQ[k].s==='w'&&EQ[k].v&&['schwert','saebel','rapier'].includes(EQ[k].v.t)&&(!EQ[k].who||EQ[k].who.includes('kael'))&&!SENSE[k]).join()})()`) === '', wer + ': jedes Schwert für Kael hat eine Sense');

  // Texte: keine Klammern, keine Schwerter in Kaelas Hand
  const T = await ev(`JSON.stringify([...Object.keys(I18N_D)].filter(k=>/[{][^{}]*(chwert|Sense|sense)[^{}]*[}]/.test(k)).map(gT))`).then(JSON.parse);
  soll(T.length > 20 && T.every(t => !/[{}|]/.test(t.replace(/\{\d\}/g, ''))), wer + `: ${T.length} Texte ohne Klammern`);
  fs.writeFileSync(path.join(OUT, `sense-texte-${wer}.txt`), T.join('\n'));

  // Schwung, Techniken und Ultimate; mit festem Zufall muss der Schaden bei Kael und Kaela gleich sein
  await ev(`window.__zufall=Math.random;bossIntro=async()=>{};S.flags.planTipp=1;chooseCmd=()=>new Promise(()=>{});busy=true;battle(['golem','skelett'],{safe:1});0`);
  for (let i = 0; i < 60 && !(await ev('!!B&&B.pa.length>0')); i++) await sleep(200); await sleep(1500);
  await ev(`B.pa=['kael','lyra','brann'].map(q=>mkMember(q,20));if(S.fem)B.pa[0].n='Kaela';for(const m of B.pa){m.lv=20;m.st=stats(m);m.hp=m.st.mhp;m.mp=m.st.mmp=300}for(const e of B.en)e.hp=e.mhp=99999;0`);
  await sleep(300); await bild('kampf');
  schaden[wer] = {};
  for (const k of ['atk', 'licht', 'sonnenspeer', 'schattenhieb', 'mondsichel', 'mondspeer', 'rankenhieb', 'ordensultimate']) {
    await ev(`window.__f=0;window.__wa=0;for(const e of B.en){e.hp=99999;e.sts=null;e.buf=null}B.pa[0].hp=B.pa[0].st.mhp;Math.random=()=>.5;
      (async()=>{const u=B.pa[0];if(!bwSense.__t){const alt=bwSense;bwSense=(p,...r)=>{if(p==='strike')window.__wa=1;return alt(p,...r)};bwSense.__t=1}const w=setInterval(()=>{if(u.wa)window.__wa=1},15);if('${k}'==='ordensultimate')await LBK.kael(u);else await doCmd(u,'${k}'==='atk'?{type:'atk',t:B.en[0]}:{type:'sk',k:'${k}',t:B.en[0]});clearInterval(w);window.__f=1})().catch(e=>{window.__f='Fehler '+e.stack});0`);
    for (let i = 0; i < 150 && !(await ev('window.__f')); i++) await sleep(100);
    schaden[wer][k] = await ev('B.en.map(e=>99999-e.hp).join()');
    soll(await ev('window.__f') === 1, `${wer}: ${k} läuft durch, Schaden ${schaden[wer][k]}`);
    soll(!(await ev('B.pa[0].wa||B.pa[0].pose||B.pa[0].ox')), `${wer}: ${k} endet in der Grundhaltung`);
    if (k === 'atk') soll(await ev('window.__wa') === fem, `${wer}: ${fem ? 'mäht' : 'schlägt wie bisher'}`);
  }
  await ev(`Math.random=window.__zufall;0`);
  const N = await ev(`JSON.stringify([SK.licht.n,SK.licht.d,SK.sonnenspeer.n,SK.sonnenspeer.d,SK.mondspeer.n,SK.mondspeer.d,LB.kael.n].map(gT))`);
  soll(fem ? !/speer|spear|urteil|judg|schwert|sword/i.test(N) && !(lang === 'en' && /[äöüß]|Sichel|Ernte/.test(N)) : /Sonnenspeer/.test(N), wer + ': Namen der Techniken ' + N);
  await ctx.close();

  // Rückblende
  const c2 = await browser.newContext({ viewport, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await c2.addInitScript(([l, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, guide: 1 })); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [lang, stand(fem)]);
  const p2 = await c2.newPage(), e2 = c => p2.evaluate(c => window.__ev(c), c); p2.on('pageerror', e => fehler.push(wer + ' Rückblende: ' + String(e.stack || e).slice(0, 400)));
  await p2.goto(`http://127.0.0.1:${server.address().port}/`); await p2.waitForFunction(() => window.__ev); await sleep(600);
  for (const t of ['ArrowDown', 'Enter']) { await p2.keyboard.press(t); await sleep(250); }
  for (let i = 0; i < 40 && !(await e2("mode==='walk'&&!!S")); i++) await sleep(200);
  await e2(`stack.length=0;UI.innerHTML='';busy=false;S.rb=1;S.rbF={m:1};S.map='rueck';S.x=6;S.y=9;S.dir='left';0`); await sleep(1200);
  await p2.locator('#screen').screenshot({ path: path.join(OUT, `sense-rueckblende-${wer}.png`) });
  const z = await e2('gT(rbGoal().t)'); soll(!/[{}|]/.test(z) && (fem ? /Holzsense|Scythe/ : /Holzschwert/).test(z), `${wer}: Ziel in der Rückblende „${z}“`);
  await e2('rb1Schwert();0'); await sleep(2500);
  const s = await e2('UI.textContent'); soll((fem ? /Holzsense|wooden scythe/ : /Holzschwert/).test(s) && !/[{}|]/.test(s), `${wer}: „${s}“`);
  await c2.close();
}));
soll(JSON.stringify(schaden['kaela-de']) === JSON.stringify(schaden['kael-de']), 'Kael und Kaela richten gleich viel Schaden an');
await browser.close(); server.close();
console.log(fehler.length ? `\n${fehler.length} Fehler:\n` + fehler.join('\n') : `\nAlle ${n} Prüfungen bestanden.`); process.exit(fehler.length ? 1 : 0);
