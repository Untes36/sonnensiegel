// Test für die Sirenen der Möwenbucht (js/sirenen.js): alter Spielstand, Auftauchen bei Tag und Nacht, alle Fähigkeiten, Texte, Monsterbuch
// Aufruf (im Ordner tests):  node sirenen-test.mjs   (etwa 30 Sekunden)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const EINSTIEG = 'window.claude?.hot?.ready', STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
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

async function lauf(lang) {
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 900, height: 700 }, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast: 2, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S")); soll(true, `${lang}: alter Spielstand lädt`);

  // Schritte in der Bucht: welche Gruppen greifen an? (Kämpfe werden nur mitgeschrieben)
  await ev(`stack.length=0;UI.innerHTML='';busy=true;save=()=>{};window.__b=[];window.__battle=battle;battle=async ids=>{__b.push(ids);return'win'};trig=async()=>false;nwNacht=async()=>false;for(const f of['riderAmbush','inqAmbush','nwTagKampf','firstNight','say','toast'])try{eval(f+'=async()=>{}')}catch(e){console.log(f)}MAPS.bucht.exits=[];delete S.flags.endB;S.flags.nacht1=1;0`);
  const gehen = (map, clk) => ev(`(async()=>{__b.length=0;S.map='${map}';S.x=8;S.y=9;for(let i=0;i<1500;i++){S.clk=${clk};S.steps=20;await onStep()}const n=__b.length,s=__b.filter(b=>b.some(siSirene)).length,m=__b.filter(b=>b.includes('sirenem')).length;return[n,s/n,m/n]})()`);
  const tag = await gehen('bucht', 50), nacht = await gehen('bucht', 280), wald = await gehen('wald', 280);
  soll(tag[1] > .1 && tag[1] < .5 && !tag[2], `${lang}: am Tag ${Math.round(tag[1] * 100)} % Sirenen, keine Mondsirene`);
  soll(nacht[1] > .1 && nacht[2] > .03, `${lang}: nachts ${Math.round(nacht[1] * 100)} % Sirenen, davon Mondsirene ${Math.round(nacht[2] * 100)} %`);
  soll(!wald[1], `${lang}: im Wald keine Sirenen`);
  await ev('battle=__battle;0');

  // Jede Fähigkeit einmal im echten Kampf, Meldungen mitschreiben
  await ev(`S.map='bucht';S.clk=280;S.flags.planTipp=1;for(const m of S.party){m.hp=stats(m).mhp;m.mp=50}window.__m=[];note=(a=>t=>{__m.push(gT(t));return a(t)})(note);bmsg=(a=>(t,ms)=>{__m.push(gT(t));return a(t,ms)})(bmsg);window.__et=enemyTurn;enemyTurn=async()=>{};chooseCmd=()=>new Promise(()=>{});battle(['sirene','sirenep','sirenem'],{}).catch(e=>console.error(e.stack));0`);
  await page.waitForFunction(() => window.__ev('!!B&&B.en.length===3&&B.pa.length>0&&__m.length>0')); await w(1500);
  const erg = await ev(`(async()=>{const r=[];for(const e of B.en)for(const f of FAEH[e.id]){for(const m of B.pa){m.hp=m.st.mhp;delete m.sts;delete m.buf}for(const q of B.en)q.hp=Math.round(q.mhp/3);
    const vorPa=JSON.stringify(B.pa.map(m=>[m.hp,m.sts,m.buf])),vorEn=JSON.stringify(B.en.map(q=>[q.hp,q.buf]));let ok=0;for(let i=0;i<8&&!ok;i++){await fMach(e,f,B.pa[0]);ok=JSON.stringify(B.pa.map(m=>[m.hp,m.sts,m.buf]))!==vorPa||JSON.stringify(B.en.map(q=>[q.hp,q.buf]))!==vorEn}
    r.push([e.id+' '+f.n[0],ok,Math.max(...B.pa.map(m=>1-m.hp/m.st.mhp))])}return r})()`);
  for (const [n, ok, d] of erg) soll(ok && d < .85, `${lang}: ${n} wirkt (größter Verlust ${Math.round(d * 100)} %)`);
  // Ansage des starken Angriffs
  await ev(`(async()=>{for(const e of [B.en[0],B.en[2]]){B.runde=9;e.planAb=0;for(const q of B.en)planWeg(q);const f=FAEH[e.id].find(f=>f.gross);__m.push(gT(eName(e)+' '+f.v[0]))}})()`);
  const alle = await ev(`[...__m,...['sirene','sirenep','sirenem'].flatMap(i=>[EN[i].n,...EN[i].lines,...LORE[i]]),'Ein Lied weht über den Strand. Sirenen!','Der Mond liegt auf dem Wasser. Jemand singt!'].map(gT)`);
  const rest = lang === 'en' ? alle.filter(t => /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|auf|für|von|die Hände|Sirene|Ein|Der)\b/.test(t)) : [];
  soll(!rest.length, `${lang}: ${alle.length} Texte${rest.length ? ', noch deutsch: ' + rest.slice(0, 5).join(' | ') : ' in Ordnung'}`);
  // Monsterbuch
  await ev(`mode='walk';stack.length=0;UI.innerHTML='';for(const i of['sirene','sirenep','sirenem']){bes(i).s=1;bes(i).k=1}mbSeite(['sirene','sirenep','sirenem'],0);0`); await w(500);
  const buch = await page.locator('.panel.mb').innerText(); soll(buch.includes(lang === 'en' ? 'Siren' : 'Sirene'), `${lang}: Monsterbuch zeigt die Sirene`);
  soll(!fehler.length, `${lang}: keine Fehler im Spiel ${[...new Set(fehler)].slice(0, 3).join('\n')}`);
  await ctx.close();
}
await Promise.all(['de', 'en'].map(lauf));
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
