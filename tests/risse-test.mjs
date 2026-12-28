// Test für die Verteilung der Risse (js/welt.js, js/risse.js): Funde pro Kapitel und Weg, Grenzen, Rückkehr verdrängter Risse, alte Spielstände
// Aufruf (im Ordner tests):  node risse-test.mjs   (etwa eine halbe Minute)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };

/* ---------- Alle Fundstellen ----------
   haupt: liegt auf dem Weg der Geschichte · neben: freiwillig oder vom Verhalten abhängig
   Ein neuer Riss im Spiel muss hier eingetragen werden, sonst schlägt der Test an. */
const FUNDE = {
  1: { haupt: 'vogel puppe seite brot logbuch urkunde', neben: 'haknoten' },
  2: { haupt: 'brief bericht gerd heilerin banner muschel boot karte laterne gebet oda amulett brann',
    neben: 'sigrun torf wiegenlied schattenlied ignacius lvklinge reiter gklied gkbruecke owrieke|owpferd owjannik|owflasche wagen deserteur wurzel flucht glas isolde' },
  3: { haupt: 'buch kette landbuch kreisbrief erz bergmann tafel tarek severus', neben: 'saat kasse imma tbuch nacht morla zwinger weihe gkeschgrund gkheimweh owmarken|owofen|owjobst abjost abemm ablind abgesa absack sockel' },
  orden: { haupt: 'aubrot aubann auduett auschuerze', neben: 'verhoer' },
  kreis: { haupt: 'aubrot aubann aufalle steine', neben: 'hain' },
  daemmerung: { haupt: 'aubrot aubann auschuerze|auasche', neben: 'ritual kammer' }
};
const liste = s => s.split(' ').filter(Boolean), alle = new Set(Object.values(FUNDE).flatMap(k => liste(k.haupt + ' ' + k.neben).flatMap(x => x.split('|'))));
const quell = fs.readdirSync(path.join(REPO, 'js')).map(f => fs.readFileSync(path.join(REPO, 'js', f), 'utf8')).join('\n');
const imSpiel = new Set([...quell.matchAll(/addRiss\('([a-z]\w*)'\)/g), ...quell.matchAll(/riss:'(ow\w+)'/g), ...quell.matchAll(/addMemo\('(\w+)'\)/g)].map(m => m[1]).filter(k => k !== 'oa_'));
const fehlt = [...imSpiel].filter(k => !alle.has(k)), zuviel = [...alle].filter(k => !imSpiel.has(k));
soll(!fehlt.length && !zuviel.length, `Fundliste vollständig (${imSpiel.size} Fundstellen)${fehlt.length ? ', fehlt: ' + fehlt : ''}${zuviel.length ? ', gibt es nicht: ' + zuviel : ''}`);

const EINSTIEG = 'window.claude?.hot?.ready', TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p); if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  if (p !== '/js/start.js') { r.end(fs.readFileSync(f)); return; }
  const t = fs.readFileSync(f, 'utf8'), i = t.lastIndexOf(EINSTIEG); r.end(t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });

for (const lang of ['de', 'en']) {
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, serviceWorkers: 'block' });
  const alt = JSON.parse(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'));
  delete alt.rissV; alt.chap = 3; alt.seal = true; alt.riss = Array.from({ length: 25 }, (_, i) => 'x' + i);
  await ctx.addInitScript(([o, s]) => { if (sessionStorage.i) return; sessionStorage.i = 1; localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast: 2, mus: 0, sfx: 0 }, JSON.stringify(alt)]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), js = async c => JSON.parse(await ev(`JSON.stringify(${c})`));
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await page.waitForTimeout(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));

  // Alter Spielstand aus Kapitel 3 mit 25 Funden: vorher 17 zu sehen, alle 22 schon verdient
  let a = await js('{r:riss(),roh:rissRaw(),v:S.rissV,n:S.riss.length}');
  soll(a.r >= 17 && a.roh === 22 && a.v === 2 && a.n === 25, `${lang}: alter Spielstand behält seine Risse (${a.r}, verdient ${a.roh})`);
  const mig = await js(`[1,2,3,4].flatMap(ch=>[0,3,5,8,12,17,22,30].map(n=>{const st={chap:ch,flags:{},riss:Array.from({length:n},(_,i)=>'x'+i)},v=rissVon(st);rissNeu(st);const w=rissVon(st);rissNeu(st);st.chap=4;return[ch,n,v,w,rissVon(st)]}))`);
  soll(mig.every(([, n, v, w, e]) => w >= v && e >= Math.min(n, 22)), `${lang}: kein alter Stand verliert Risse, in keinem Kapitel`);

  // Durchspielen als Rechnung: erst Hauptweg, dann alles
  const F1 = [{}, { bericht: 1, kessel: 1, hauke: 1, gunnar: 1, bertold: 1 }, { archiv: 1, koloss: 1, minenwyrm: 1, tw5: 1 }];
  for (const weg of ['orden', 'kreis', 'daemmerung']) for (const art of ['haupt', 'alles']) {
    const nimm = k => liste(FUNDE[k].haupt + (art === 'alles' ? ' ' + FUNDE[k].neben : '')).map(x => x.split('|')[0]);
    let L = [], fl = {}; const z = [];
    for (const [ch, k] of [[1, 1], [2, 2], [3, 3], [3, weg]]) { L = L.concat(nimm(k)); fl = { ...fl, ...(k === weg ? { auEnde: 1 } : F1[ch - 1]) }; z.push([L.length, ...await js(`(()=>{const st={rissV:2,chap:${ch},flags:${JSON.stringify(fl)},riss:${JSON.stringify(L)}};return[rissVon(st),rissRohVon(st)]})()`)]); }
    const ende = await ev(`rissVon({rissV:2,chap:4,flags:{},riss:${JSON.stringify(L)}})`);
    if (lang === 'de') console.log(`  ${weg}, ${art}: ` + z.map(([n, r, roh], i) => `${['Kap 1', 'Kap 2', 'Kap 3', 'Aufstand'][i]} ${n} Funde → ${r}${roh > r ? ' (verdient ' + roh + ')' : ''}`).join(' · ') + ` · Höhle ${ende}`);
    soll(ende === (art === 'alles' ? 22 : ende), `${lang}: ${weg}, ${art}: am Ende ${ende} Risse`);
    if (art === 'haupt') soll(z.every((x, i) => !i || x[1] > z[i - 1][1]), `${lang}: ${weg}: in jedem Abschnitt kommen Risse dazu`);
  }

  // Verdrängtes kommt beim nächsten Schritt zurück, sobald die Geschichte weiter ist; danach nicht noch einmal
  await ev("window.__t=[];say=async(n,t)=>{__t.push(t)};sealGlimpse=async()=>{};rissBild=async()=>{};mbNachRiss=async()=>{};S.flags.h_riss=1;S.rissB=S.rissMin=0;S.chap=2;S.flags={intro:1,hirte:1,h_riss:1,h_ruf:1};S.riss=Array.from({length:20},(_,i)=>'y'+i);S.rissG=riss();0");
  soll(await ev('riss()') === 7, `${lang}: zu Beginn von Kapitel 2 höchstens 7`);
  // ein echter Schritt auf der Karte: alle Teile, die auf Schritte reagieren, laufen mit
  await ev("S.map='kloster';placePlayer(10,12);S.steps=0;S.ab=null;0");
  const schritt = async () => { await ev("__t.length=0;window.__f=0;S.zb=null;run(async()=>{await onStep();window.__f=1});0"); await page.waitForFunction(() => window.__f, null, { timeout: 15000 }); return (await js('__t')).filter(x => /Siegel/.test(x)); };
  await ev('S.flags.bericht=1;0'); let t = await schritt();
  soll(await ev('riss()') === 8 && t.length === 1 && /neuen Riss/.test(t[0]), `${lang}: ein verdrängter Riss kehrt zurück`);
  soll((await schritt()).length === 0, `${lang}: er kehrt nur einmal zurück`);
  const en = await js("['Ein Haarriss im Siegel, kaum zu sehen.','Ein Haarriss im Siegel, kaum zu sehen. Noch einer, und es springt weiter.','Ein Gedanke, den Kael weggeschoben hat, kommt zurück. Das Siegel bekommt einen neuen Riss.'].map(x=>gT(x))");
  soll(lang === 'de' || en.every(x => !/Riss|Siegel/.test(x)), `${lang}: Texte übersetzt`);
  soll(!fehler.length, `${lang}: keine Fehler ${fehler.slice(0, 3).join(' | ')}`); await ctx.close();
}
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
