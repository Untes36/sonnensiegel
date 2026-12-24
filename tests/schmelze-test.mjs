// Test für js/schmelze.js: Rüstungen einschmelzen, mit Schmelzstahl verstärken, Vorrat im Laden, alter Spielstand
// Aufruf (im Ordner tests):  node schmelze-test.mjs [de|en]   (Bilder landen in tests/ergebnis)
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
  if (process.argv[2] && process.argv[2] !== lang) continue;
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: lang === 'en', serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => {
    if (localStorage.getItem('sonnensiegel-v1')) return;
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, STAND]);
  const page = await ctx.newPage(); page.setDefaultTimeout(5000); const ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `schmelze-${name}-${lang}.png`) });
  const taste = async (k, ms = 200) => { await page.keyboard.press(k); await sleep(ms); };
  const laden = async () => {
    await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
    for (let i = 0; i < 60 && !await ev("mode==='title'&&stack.length>0"); i++) await sleep(100);
    await taste('ArrowDown'); await taste('Enter', 700);
    for (let i = 0; i < 80 && !await ev("mode==='walk'&&!busy&&!stack.length&&fade<.05"); i++) { if (await ev('stack.length>0')) await taste('Enter'); await sleep(100); }
  };
  await laden();
  soll(await ev("mode==='walk'&&S.party.length>0"), lang + ': alter Spielstand lädt');
  const knopf = async t => { await page.locator('.menu button', { hasText: await ev(`tr(${JSON.stringify(t)})`) }).last().click(); await sleep(350); };
  const text = () => page.locator('#ui').innerText();
  const zu = async () => { for (let i = 0; i < 20 && await ev('stack.length>0'); i++) await taste('Escape', 200); };
  const deutsch = async wo => { if (lang === 'en') { const t = await text(); soll(!/[äöüß]|Gepäck|Ergibt|Rüstung|[Ss]chmelz|[Ss]eide|Zurück|Gold und/.test(t.replace(/Kaela?|Königs/g, '')), 'en: ' + wo + ' ganz auf Englisch: ' + t.replace(/\s+/g, ' ').slice(0, 260)); } };
  soll(await ev("S.up===undefined||!S.mat.stahl"), lang + ': alter Spielstand kennt keinen Schmelzstahl');

  // Ohne Rüstung im Gepäck
  await ev('schmelzMenu();0'); await sleep(400); soll(await page.locator('.shopl').count() === 0, lang + ': ohne Rüstung nur ein Satz'); await deutsch('leeres Gepäck'); await zu();

  // Über das Gespräch mit der Schmiedin
  await ev("S.gold=5000;S.gear.kettenhemd=1;S.gear.ordensplatte=2;S.gear.sonnenharnisch=1;S.gear.eisenhelm=1;S.up={ordensplatte:2,sonnenharnisch:1};0");
  await ev("(()=>{const m=S.map;S.map='stadt';const n=ents0().filter(Boolean).find(x=>x.id==='schmiedin');S.map=m;n.talk()})();0"); await sleep(500);
  await bild('gespraech'); await deutsch('Gespräch'); await knopf('Alte Rüstungen einschmelzen');
  soll(await page.locator('.shopl button').count() === 5, lang + ': vier Stücke und Zurück'); await deutsch('Liste');
  const zeile = id => page.locator('.shopl button', { hasText: id });
  const nm = async id => ev(`tr(EQ.${id}.n)`);
  const schmelze = async (id, ja = true) => { await zeile(await nm(id)).click(); await sleep(400); await deutsch('Frage ' + id); await bild('frage-' + id); await knopf(ja ? 'Einschmelzen' : 'Behalten'); await sleep(900); };
  await zeile(await nm('ordensplatte')).hover(); await sleep(200); await bild('liste');
  await schmelze('kettenhemd', false); soll(await ev('S.gear.kettenhemd===1&&!S.mat.stahl'), lang + ': Behalten ändert nichts');
  await schmelze('kettenhemd'); soll(await ev("S.gear.kettenhemd===0&&S.mat.stahl===1&&S.party[0].eq.a==='kettenhemd'"), lang + ': Kettenhemd weg, das getragene bleibt');
  const vor = await ev('S.mat.stahl'); await schmelze('ordensplatte'); soll(await ev('S.up.ordensplatte===2&&S.gear.ordensplatte===1') && await ev('S.mat.stahl') === vor + 3, lang + ': von zwei gleichen bleibt die Verbesserung am zweiten');
  await schmelze('ordensplatte'); soll(await ev('S.up.ordensplatte===undefined&&S.gear.ordensplatte===0') && await ev('S.mat.stahl') === vor + 8, lang + ': letztes Stück gibt die Verbesserung als Stahl zurück');
  await zeile(await nm('sonnenharnisch')).hover(); await sleep(200); soll((await text()).includes(await ev("tr('Dieses Stück gibt es nur einmal.')")), lang + ': Warnung bei Einzelstück'); await bild('einzelstueck');
  await zu();

  // Abwesende Gefährten behalten ihre Verbesserung
  soll(await ev("(()=>{const a=S.lyraM;S.lyraM={eq:{a:'novizenrobe'}};S.gear.novizenrobe=1;const r=smLetztes('novizenrobe');S.lyraM=a;delete S.gear.novizenrobe;return !r})()"), lang + ': Rüstung abwesender Gefährten zählt mit');

  // Verstärken mit Schmelzstahl bis +5
  await ev('S.mat={stahl:24,seide:2,gel:1};S.up={};S.gold=1810;0'); const abw = await ev('stats(S.party[0]).def');
  await ev('smithMenu();0'); await sleep(400); await page.locator('.menu button').first().click(); await sleep(400);
  const fertig = async () => { await sleep(1000); for (let i = 0; i < 20 && !await page.locator('.menu.shopm').count(); i++) await taste('Enter', 250); };
  const inLaden = async () => { for (let i = 0; i < 10 && !await page.locator('.shopl').count(); i++) await taste('Enter', 300); };
  const ruest = async () => { await page.locator('.menu.shopm button').nth(1).click(); await sleep(400); };
  await ruest(); await bild('verstaerken'); await deutsch('Verstärken');
  soll(await page.locator('.choice button').count() === 3, lang + ': +1 mit Stahl oder Material');
  await page.locator('.choice button').first().click(); await fertig();
  soll(await ev('S.up.kettenhemd===1&&S.mat.stahl===22&&S.mat.seide===2&&S.gold===1730'), lang + ': +1 kostet 2 Schmelzstahl, kein Material');
  const max = async () => (await page.locator('.menu.shopm button').nth(1).innerText()).includes('Maximum');
  for (let u = 2; u <= 4; u++) { await ruest(); if (u === 4) { await bild('stufe4'); await deutsch('Stufe 4'); soll(await page.locator('.choice button').count() === 2, lang + ': +4 nur mit Schmelzstahl'); } await page.locator('.choice button').first().click(); await fertig(); }
  soll(await ev('S.up.kettenhemd===4&&S.mat.stahl===8&&S.gold===700') && await max(), lang + ': +4 ohne Gilde, dann Schluss ' + await ev("JSON.stringify([S.up,S.mat.stahl,S.gold])"));
  await ruest(); await deutsch('Hinweis Gilde'); await bild('hinweis-gilde'); await zu();
  // Altgeselle der Essegilde: ein Meisterstück je Held bis +5, 15 Prozent Nachlass
  await ev("Object.assign(S.flags,{ge_ein:1});for(let i=1;i<8;i++)S.flags['ge_m'+i]=3;0"); soll(await ev("geRang('esse')===4"), lang + ': Altgeselle');
  await ev("smithMenu('Thekla');0"); await sleep(400); await page.locator('.menu button').first().click(); await sleep(400); await ruest(); await bild('stufe5'); await deutsch('Stufe 5');
  await page.locator('.choice button').first().click(); await fertig();
  soll(await ev("S.up.kettenhemd===5&&S.mat.stahl===0&&S.gold===100&&S.flags.vier_kael==='kettenhemd'"), lang + ': Meisterstück +5 ' + await ev("JSON.stringify([S.up,S.mat.stahl,S.gold])"));
  soll(await ev('stats(S.party[0]).def') === abw + 10 && await max(), lang + ': +5 gibt 10 Abwehr, danach Maximum'); await bild('maximum');
  soll(await ev("upMax(S.party[0],'kettenhemd')===5&&upMax(S.party[0],'ordensplatte')===4&&upMax(S.party[0],'sonnenklinge')===3&&upMax(S.party[2],'kriegsaxt')===4"), lang + ': nur ein Meisterstück je Held'); await zu();
  // Schmiedinnen der Gilde und Gildenrüstungen
  await ev("(()=>{const o=[...S.party];S.gear.rs_kael=1;S.gear.gt_ruestung=1})();0"); soll(await ev("!smListe().includes('rs_kael')&&smListe().includes('gt_ruestung')&&!smEinmalig('gt_ruestung')"), lang + ': persönliche Rüstung geschützt, Gluttracht nicht');
  for (const [wer, f] of [['Jette', "S.flags.ge_jette=1;geJette();0"], ['Thekla', "S.flags.ge_warte=1;S.flags.ge_ludoX=1;talkThekla();0"]]) {
    await ev(f); for (let i = 0; i < 30 && !await page.locator('.choice button', { hasText: await ev("tr('Alte Rüstungen einschmelzen')") }).count(); i++) await taste('Enter', 200);
    await bild('menue-' + wer); await knopf('Alte Rüstungen einschmelzen'); soll(await page.locator('.shopl').count() === 1, `${lang}: Einschmelzen bei ${wer}`); await deutsch('bei ' + wer); await page.locator('.shopl button').last().click(); await sleep(300);
    for (let i = 0; i < 6 && await page.locator('.choice').count(); i++) { await page.locator('.choice button').last().click(); await sleep(300); } await zu();
  }
  await ev("for(const k in S.flags)if(/^(ge_|vier_)/.test(k))delete S.flags[k];0");
  // Material statt Stahl, und zu wenig von allem
  await ev("S.up={};S.mat={seide:2,gel:1};S.gold=100;smithMenu();0"); await sleep(400); await page.locator('.menu button').first().click(); await sleep(400);
  await ruest(); await page.locator('.choice button').first().click(); await sleep(500); soll(await ev('!S.up.kettenhemd&&S.gold===100'), lang + ': ohne Stahl geschieht nichts');
  await ruest(); await page.locator('.choice button').nth(1).click(); await sleep(1500); await zu(); soll(await ev('S.up.kettenhemd===1&&S.mat.seide===0&&S.mat.gel===0&&S.gold===20'), lang + ': Material geht weiterhin');

  // Laden: Vorrat sichtbar, Zahl steigt, Auswahl bleibt stehen
  await ev("S.gold=200;S.items={trank:8,aether:1,feder:4};shop('Händlerin','Hallo.',{cats:[2],city:1});0"); await sleep(400); await inLaden();
  await bild('laden'); await deutsch('Laden'); soll((await page.locator('.shopl button').first().innerText()).includes('×8'), lang + ': Heiltränke ×8 in der Liste');
  soll(/×8[\s\S]*×1[\s\S]*×4/.test(await page.locator('.shopi').innerText()), lang + ': ganzer Vorrat im Kasten');
  await page.locator('.shopl button', { hasText: await ev('tr(IT.aether.n)') }).click(); await sleep(400);
  soll(await ev('S.items.aether===2') && (await page.locator('.shopl button.on').innerText()).includes('×2'), lang + ': gekauft, Zahl steigt, Auswahl bleibt'); await zu();
  await ev("shop('Händlerin','Hallo.',{cats:[1]});0"); await sleep(400); await inLaden(); await bild('laden-ruestung'); await deutsch('Laden Rüstung'); await zu();

  await ev('S.mat.stahl=7;save();0'); await laden(); soll(await ev('S.mat.stahl===7&&S.up.kettenhemd===1'), lang + ': bleibt nach Speichern und Laden');
  await ctx.close();
}
await browser.close(); server.close();
console.log(`\n${n - fehler.length}/${n} in Ordnung`); if (fehler.length) { console.log(fehler.join('\n')); process.exit(1); }
