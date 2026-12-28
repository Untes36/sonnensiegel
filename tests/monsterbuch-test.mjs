// Test für das Monsterbuch mit zwei Seiten (js/monsterbuch.js)
// Aufruf (im Ordner tests):  node monsterbuch-test.mjs [Bilderordner]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const BILDER = process.argv[2]; if (BILDER) fs.mkdirSync(BILDER, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = q.url.split('?')[0]; if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  r.end(f.endsWith('.js') ? haken(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|auf|für|von|aber|noch|wenn|auch|nach|sich|sind|wird|nur|hier|wie|kein|steht)\b/;
const fehler = [];
const pruef = (ok, was) => { if (!ok) fehler.push(was); console.log(ok ? 'ok    ' : 'FEHLER', was); };

for (const f of [{ n: 'pc-de', lang: 'de', vp: { width: 1000, height: 800 } }, { n: 'handy-en-kaela', lang: 'en', fem: 1, vp: { width: 375, height: 700 } }]) {
  const ctx = await browser.newContext({ viewport: f.vp, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(([l, st]) => {
    if (sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i', '1');
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', st);
  }, [f.lang, fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8')]);
  const page = await ctx.newPage();
  page.on('pageerror', e => fehler.push(f.n + ': ' + String(e.stack || e).slice(0, 500)));
  page.on('console', m => { if (m.type() === 'error') fehler.push(f.n + ': ' + m.text().slice(0, 300)); });
  const ev = c => page.evaluate(x => window.__ev(x), c);
  const taste = async k => { await page.keyboard.press(k); await sleep(120); };
  const bild = async n => { if (BILDER) { await sleep(1500); await page.locator('#screen').screenshot({ path: path.join(BILDER, `${f.n}-${n}.png`) }); } };
  const auf = id => ev(`window.__zu=0;mbSeite(['${id}','wyrm'],0).then(()=>window.__zu=1);0`);
  const text = () => page.locator('.panel.mb').innerText();
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  await sleep(700); await taste('ArrowDown'); await taste('Enter');
  for (let i = 0; i < 100 && !await ev("mode==='walk'&&!!S&&!stack.length&&!busy"); i++) { await sleep(100); if (await ev('stack.length>0')) await taste('Enter'); }
  pruef(await ev("mode==='walk'&&!!S"), f.n + ': alter Spielstand lädt');
  if (f.fem) await ev("S.fem=1;S.party[0].n='Kaela';0");

  // Über das Hauptmenü öffnen und wieder schließen
  const alt = await ev('Object.keys(S.bes||{}).filter(k=>S.bes[k].s).length');
  await taste('Escape'); await bild('menue');
  await page.locator('button', { hasText: f.lang === 'de' ? 'Monsterbuch' : 'Monster Book' }).first().click(); await sleep(200);
  await bild('liste');
  pruef(await page.locator('.shopm button').count() === alt + 1, `${f.n}: Liste zeigt ${alt} alte Einträge`);
  await taste('Enter'); pruef(await page.locator('.panel.mb').count() === 1, f.n + ': Eintrag öffnet sich');
  await taste('Escape'); await taste('Escape'); await taste('Escape'); await sleep(200);
  pruef(await ev('!stack.length&&!busy'), f.n + ': alles wieder geschlossen');

  // Stufen: leer, erste Zeile, zweite Zeile, alle Risse, Siegel abgelegt
  const setz = (n, siegel, chap) => ev(`S.chap=${chap};S.seal=${siegel};S.rissB=S.rissMin=0;S.riss=Array.from({length:rissFunde(${n})},(_,i)=>'t'+i);S.bes={};for(const id in EN)S.bes[id]={s:1,k:3,wk:1,rs:1,an:1};0`);
  for (const [name, n, siegel, chap, st] of [['leer', 0, true, 1, 0], ['zeile1', 3, true, 1, 1], ['zeile2', 10, true, 2, 2], ['kap4-21', 21, true, 4, 2], ['voll', 22, true, 4, 3], ['frei', 5, false, 4, 3]]) {
    await setz(n, siegel, chap);
    const ist = await ev("mbStufe('laeufer')"); pruef(ist === st, `${f.n}: ${name} Stufe ${ist}`);
    await auf('laeufer'); if (st === 0) { await bild('vorn'); await taste('ArrowRight'); }
    const t = await text(), wahr = f.lang === 'de' ? /Flüchtender Bauer|Bauern aus Weidenau/ : /Fleeing Farmer|Fleeing Peasant|Weidenau/;
    pruef(wahr.test(t) === (st === 3), `${f.n}: ${name} Wahrheit ${st === 3 ? 'sichtbar' : 'verborgen'}`);
    await bild('hinten-' + name); await taste('Escape'); pruef(await ev('__zu===1'), f.n + ': ' + name + ' schließt');
  }
  // Ein passender Fund füllt früher, ein weggeschobener Riss noch nicht
  await setz(0, true, 1); await ev("S.riss=['vogel'];0"); pruef(await ev("mbStufe('laeufer')") === 1, f.n + ': Holzvogel füllt die erste Zeile');
  await auf('laeufer'); await bild('fund'); await taste('Escape');
  await ev("S.riss=['a','b','c','d','e','f','g','vogel'];0"); pruef(await ev("mbStufe('laeufer')") === 1, f.n + ': weggeschobener Fund zählt noch nicht');
  // Neuer Riss meldet sich einmal ausführlich, danach kurz; Neues Spiel+ behält die Rückseiten
  await setz(1, true, 1); await ev('delete S.flags.h_buch;run(()=>addRiss("vogel"));0');
  let hinweis = false; for (let i = 0; i < 80; i++) { await sleep(100); if (/Monsterbuch|Monster Book/.test(await page.locator('.panel').allInnerTexts().then(a => a.join()))) { if (!hinweis) await bild('hinweis'); hinweis = true; } if (await ev('!stack.length&&!busy')) break; await taste('Enter'); }
  pruef(hinweis && await ev('S.flags.h_buch===1'), f.n + ': Hinweis nach dem Riss');
  await setz(22, true, 4); pruef(await ev("(()=>{const c=mkCarry();const s=S;S={...s,riss:[],seal:true,chap:1,bes:c.bes};const r=mbStufe('laeufer');S=s;return r})()") === 3, f.n + ': Neues Spiel+ behält die Rückseite');
  // Kapitelwechsel: zurückkehrende Zweifel füllen Seiten
  await setz(12, true, 2); await ev("window.__m=0;{const a=mbNachRiss;mbNachRiss=async v=>{if(mbListe().some(id=>mbStufe(id)>(v[id]||0)))window.__m=1;mbNachRiss=a}}run(()=>rissZurueck(5));0");
  for (let i = 0; i < 40 && !await ev('__m===1&&!stack.length&&!busy'); i++) { await sleep(80); await taste('Enter'); }
  pruef(await ev('__m===1'), f.n + ': Kapitelwechsel füllt Rückseiten');

  await page.addStyleTag({ content: '.mbs.um{animation:none!important}' });
  // Alle Einträge auf beiden Seiten: Texte vorhanden, Bild nicht leer, nichts ragt heraus, Englisch vollständig
  for (const [n, siegel] of [[0, true], [21, true], [22, true], [0, false]]) {
    await setz(n, siegel, 4);
    const r = JSON.parse(await ev(`(()=>{const R=[];for(const id in EN){let zu;mbSeite([id],0);const h=stack[stack.length-1];
      for(let s=0;s<2;s++){const p=UI.querySelector('.panel.mb'),c=p.querySelector('canvas');let voll=1;if(c){const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data;voll=0;for(let i=3;i<a.length;i+=4)if(a[i])voll++}
        R.push([id,p.innerText,voll,p.scrollWidth-p.clientWidth,p.scrollHeight-p.clientHeight]);h.on('right')}h.on('cancel')}return JSON.stringify(R)})()`));
    const m = [];let rolle = 0;
    for (const [id, t, voll, breit, hoch] of r) {
      if (!voll) m.push(id + ' Bild leer'); if (breit > 1) m.push(id + ' zu breit'); if (hoch > 1) rolle++;
      if (/undefined|NaN|\{|null/.test(t)) m.push(id + ' ' + t);
      if (f.lang === 'en') for (const z of t.split('\n')) if (DE.test(z.replace(/Möwenbucht/g, ''))) m.push(id + ' deutsch: ' + z);
      if (f.fem && /Kael(?!a)/.test(t)) m.push(id + ' Kael statt Kaela');
    }
    pruef(!m.length, `${f.n}: ${r.length} Seiten bei ${siegel ? n + ' Rissen' : 'abgelegtem Siegel'} (${rolle} zum Scrollen) ${[...new Set(m)].slice(0, 12).join(' | ')}`);
  }
  const ohne = await ev("Object.keys(EN).filter(id=>!LORE[id]||!LORE[id][0]||!LORE[id][1]||mbOpfer(id)&&!MB_OPFER[id]).join()");
  pruef(!ohne, f.n + ': jeder Gegner hat beide Seiten ' + ohne);
  // Speichern und neu laden
  await setz(10, true, 2); await auf('laeufer'); await taste('Escape'); await ev('save();0');
  pruef(await ev("JSON.parse(localStorage.getItem('sonnensiegel-v1')).bes.laeufer.g===2"), f.n + ': gelesene Stufe gespeichert');
  if (BILDER) for (const id of ['hund', 'wyrm', 'hirte', 'aurelian']) { await setz(22, id !== 'hirte', 4); await auf(id); await bild('voll-' + id); await taste('Escape'); }
  await ctx.close();
}
console.log(fehler.length ? `\n${fehler.length} Fehler:\n` + fehler.join('\n') : '\nAlles in Ordnung');
await browser.close(); server.close(); process.exit(fehler.length ? 1 : 0);
