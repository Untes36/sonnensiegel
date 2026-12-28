// Test für die Anzeige der Wirkungen im Kampf (js/wirkungen.js): Symbole, Restrunden, Texte, mit altem Spielstand
// Aufruf (im Ordner tests):  node wirkungen-test.mjs   (etwa 20 Sekunden; BILDER=/ordner legt Bilder ab)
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

// Alle Wirkungen, die der Spielcode vergibt: setBuf(x,'k',n), x.buf.k=n, x.buf={k:n}, b:['k',n], st:['k',…], addSt(x,'k',…)
const code = fs.readdirSync(path.join(REPO, 'js')).filter(f => f !== 'wirkungen.js').map(f => fs.readFileSync(path.join(REPO, 'js', f), 'utf8')).join('\n');
const SCHLUESSEL = [...new Set([/setBuf\([^,()]+,'(\w+)'/g, /\.buf\.(\w+)=(?!=)/g, /\.buf=\{(\w+):/g, /\bb:\['(\w+)',\d/g, /\bst:\['(\w+)'/g, /addSt\([^,()]+,'(\w+)'/g].flatMap(r => [...code.matchAll(r)].map(m => m[1])))];

async function lauf(lang, name, geraet) {
  const da = `${name}/${lang}`, fehler = [], ctx = await browser.newContext({ ...geraet, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, fast: 2, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms), bild = async n => { if (process.env.BILDER) await page.screenshot({ path: path.join(process.env.BILDER, `${name}-${n}.png`) }); };
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  soll(await ev(`${JSON.stringify(SCHLUESSEL)}.every(k=>WK[k]&&WK_B[WK[k].i])`), `${da}: jede Wirkung im Spiel hat ein Symbol (${SCHLUESSEL.length})`);
  soll(await ev("Object.values(WK_B).every(b=>b.length===9&&b.every(z=>z.length===9&&[...z].every(c=>c==='.'||WK_F[c])))"), `${da}: Symbole sind sauber gezeichnet`);
  if (lang === 'en') { const r = await ev("[...Object.values(WK).map(x=>x.n),'Runde','Runden','LP'].filter(t=>tr(t)===t)"); soll(!r.filter(t => t !== 'Blind').length, `en: alle Namen übersetzt ${r}`); }
  await ev("stack.length=0;UI.innerHTML='';achCheck=()=>0;S.flags.bund='';S.party=['kael','cassian','serana','lyra'].map(i=>mkMember(i,20));S.flags.planTipp=1;busy=true;battle(['golem','skelett','ratte'],{safe:1}).catch(e=>console.error(e.stack));0");
  await page.waitForSelector('.cmd'); await w(300);
  soll(await ev("!document.querySelector('.wk')&&B.msgEl.style.visibility==='hidden'"), `${da}: ohne Wirkung bleibt alles frei`);
  // Ohne updPanel(): Die Leiste muss von selbst nachziehen
  await ev("B.pa[0].buf={atk:3,def:1};B.pa[1].buf={huelle:3};B.pa[1].huelleP=84;B.pa[1].sts={gift:1};B.pa[2].buf={nacht:2,schwach:1};B.pa[3].buf={engel:3,atk:3,zauber:3,def:3,quell:2,mark:2};B.en[0].buf={schwach:3,mark:2};B.en[1].buf={atk:2,def:2};B.en[1].sts={gift:1,blind:2};0"); await w(200);
  const zeilen = await ev("[...B.paEl.querySelectorAll('.pr:not(.ph)')].map(z=>[...z.querySelectorAll('.wk')].map(x=>x.textContent).join())");
  soll(zeilen[0] === '3,1' && zeilen[1] === '3,', `${da}: Leiste zeigt die Restrunden (${zeilen.join(' | ')})`);
  soll(await ev("[...B.paEl.querySelectorAll('.pr:not(.ph)')].every(z=>{const a=z.querySelector('.wks').lastElementChild,b=z.querySelector('span:nth-child(2)>b');if(!a)return true;const r=document.createRange();r.selectNodeContents(b);return a.getBoundingClientRect().right<=r.getBoundingClientRect().left})"), `${da}: Symbole verdecken die LP nicht`);
  soll(await ev("B.enEl.querySelectorAll('.wk').length===6"), `${da}: Gegnerliste zeigt Wirkungen`);
  await bild('befehl');
  await page.keyboard.press('Enter'); await w(200);
  const t1 = await ev('B.msgEl.textContent'); soll(lang === 'de' ? /Angriff ↓ 3 Runden · Abwehr ↓ 2 Runden/.test(t1) : /Attack ↓ 3 rounds · Defense ↓ 2 rounds/.test(t1), `${da}: Zielwahl erklärt: ${t1}`);
  await bild('ziel'); await page.keyboard.press('Escape'); await w(200);
  const t2 = await ev('B.msgEl.textContent'); soll(lang === 'de' ? /Kael: Angriff ↑ 3 Runden · Abwehr ↑ 1 Runde$/.test(t2) : /Attack ↑ 3 rounds · Defense ↑ 1 round$/.test(t2), `${da}: Befehlsmenü erklärt: ${t2}`);
  await ev('roundEnd();0'); await page.waitForFunction(() => window.__ev("!B.pa[0].buf.def&&!stack.some(h=>!h)")); await w(1500);
  soll(await ev("B.pa[0].buf.atk===2&&[...B.paEl.querySelectorAll('.pr:not(.ph)')][0].querySelectorAll('.wk').length===1"), `${da}: nach einer Runde zählt es herunter und Abgelaufenes verschwindet`);
  await ev("B.pa[1].hp=0;updPanel();0"); await w(100); soll(await ev("![...B.paEl.querySelectorAll('.pr:not(.ph)')][1].querySelector('.wk')"), `${da}: Gefallene zeigen nichts`);
  // Echter Kampf: In Runde 1 wirken, danach zu Beginn jeder Runde ablesen. Die Runde des Wirkens zählt nicht mit
  await page.reload(); await page.waitForFunction(() => window.__ev); await w(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  await ev(`stack.length=0;UI.innerHTML='';achCheck=()=>0;S.flags.bund='';S.flags.planTipp=1;S.party=['kael','cassian','serana','lyra'].map(i=>mkMember(i,20));busy=true;window.__r=[];
    enemyTurn=async e=>{if(B.runde===1&&e===B.en[1])fFolgen(e,{b:['mark',2]},B.pa[1])};
    chooseCmd=async m=>{const i=B.pa.indexOf(m),r=B.runde;for(const e of B.en){e.mhp=e.hp=99999}
      if(!i)window.__r[r-1]=[B.pa[0].buf?.def||0,B.pa[3].buf?.atk||0,B.en[0].buf?.schwach||0,B.pa[1].buf?.mark||0,B.en[2].sts?.blind||0];
      if(r===6){await new Promise(()=>0)}
      if(r>1)return{type:'def'};
      m.mp=99;return i===0?{type:'sk',k:'schild'}:i===1?{type:'sk',k:'banner'}:i===2?{type:'sk',k:'heulen'}:(addSt(B.en[2],'blind',3,1),{type:'def'})};
    battle(['golem','skelett','ratte'],{safe:1}).catch(e=>console.error(e.stack));0`);
  await page.waitForFunction(() => window.__r && window.__r.length === 6, null, { timeout: 60000 });
  const lauf6 = await ev('JSON.stringify(window.__r[0].map((_,i)=>window.__r.map(z=>z[i]).join("")))');
  soll(lauf6 === '["032100","032100","032100","021000","032100"]', `${da}: 3 Runden sind drei volle Runden, auch bei Gegnern und Blindheit: ${lauf6}`);
  soll(!fehler.length, `${da}: keine Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
const HANDY = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, PCG = { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 };
await Promise.all([lauf('de', 'handy', HANDY), lauf('en', 'pc', PCG)].map(p => p.catch(e => soll(false, 'Abbruch: ' + String(e.message).slice(0, 400)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
