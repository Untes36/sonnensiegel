// Test für die Handysteuerung (js/handy.js): kein Druck geht verloren, Umkehren ohne Warten, Antippen auf Karte und im Kampf,
// große Tasten, Linkshänder, PC bleibt unverändert, alter Spielstand
// Aufruf (im Ordner tests):  node handy-test.mjs   (etwa 40 Sekunden; BILDER=/ordner legt Bilder ab)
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

async function auf(name, geraet, lang = 'de') {
  const fehler = [], ctx = await browser.newContext({ ...geraet, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { if (localStorage.getItem('sonnensiegel-opt')) return; localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-gesehen', '99999'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, fast: 2, mus: 0, sfx: 0, vib: 0, pcv: 1 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300)));
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms);
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await w(500);
  await page.keyboard.press('ArrowDown'); await w(200); await page.keyboard.press('Enter'); await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  await ev("achCheck=()=>0;PC.finger=" + (geraet.hasTouch ? 'true' : 'false') + ";fitFS();0"); await w(300);
  const bild = async n => { if (process.env.BILDER) { await w(300); await page.screenshot({ path: path.join(process.env.BILDER, `${name}-${n}.png`) }); } };
  return { name, page, ev, w, fehler, bild, ctx };
}
// Freie Wiese ohne Zufälle und Figuren: {F: Feld mit Platz rundum}
const WIESE = `ents=()=>window.E_||[];window.alteSchritte=onStep;window.SCHR=0;onStep=async()=>{SCHR++};S.map='feld';S.pq=null;
window.F=(()=>{const M=MAPS.feld.rows;for(let y=3;y<M.length-3;y++)for(let x=3;x<M[0].length-7;x++){let ok=1;for(let j=-2;j<3;j++)for(let i=-1;i<5;i++)if(solidAt(x+i,y+j))ok=0;if(ok)return[x,y]}})();placePlayer(...F);
window.tippFeld=(x,y)=>{const m=MAPS[S.map],[cx,cy]=kamera(m.rows[0].length*T,m.rows.length*T),r=cv.getBoundingClientRect();return[r.left+(x*T+8-Math.floor(cx))/PC.breit*r.width,r.top+(y*T+8-Math.floor(cy))/H*r.height]};0`;

async function handy(name, geraet, lang) {
  const g = await auf(name, geraet, lang), { page, ev, w, bild } = g, t = x => `${name}: ${x}`, hoch = geraet.viewport.height > geraet.viewport.width;
  soll(await ev("document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth"), t('Seite passt ohne Scrollen'));
  soll(await ev("[...document.querySelectorAll('.dpad,.ab button,.mid button:not([hidden])')].every(b=>{const r=b.getBoundingClientRect();return r.left>=6&&r.right<=innerWidth-6&&r.top>=0&&r.bottom<=innerHeight})"), t('alle Tasten im Bild'));
  soll(await ev("[...document.querySelectorAll('.ab button')].every(b=>Math.abs(b.offsetWidth-b.offsetHeight)<2)"), t('A und B sind rund'));
  await ev(WIESE); await w(200);
  // Steuerkreuz
  const lauf = JSON.parse(await ev(`(async()=>{const dp=document.querySelector('.dpad'),w=ms=>new Promise(r=>setTimeout(r,ms)),fr=()=>new Promise(requestAnimationFrame);let id=50;
    const ab=d=>{const r=dp.getBoundingClientRect(),m={right:[.85,.5],left:[.15,.5],up:[.5,.15],down:[.5,.85]}[d];dp.dispatchEvent(new PointerEvent('pointerdown',{pointerId:id,clientX:r.left+r.width*m[0],clientY:r.top+r.height*m[1],bubbles:true,cancelable:true}))},hoch=()=>dp.dispatchEvent(new PointerEvent('pointerup',{pointerId:id++,bubbles:true}));
    const los=async()=>{placePlayer(...F);S.dir=0;held.length=0;P.w=null;P.zur=false;await w(40);SCHR=0;ab('right');while(!P.moving)await fr();await w(20)},o={quer:0,menue:0,um:[],einfach:0,zur:0};
    for(let i=0;i<4;i++){await los();hoch();ab('down');await w(40);hoch();await w(500);if(S.x===F[0]+1&&S.y===F[1]+1)o.quer++;
      await los();hoch();act('menu');await w(400);if(stack.length)o.menue++;act('cancel');await w(100);
      await los();hoch();const n=performance.now();ab('left');while(S.dir!==3)await fr();o.um.push(Math.round(performance.now()-n));await w(10);hoch();await w(400);if(S.x===F[0]&&SCHR===0||S.x===F[0]-1&&SCHR===1)o.zur++; /* wer noch drückt, geht gleich ein Feld weiter */
      await los();hoch();await w(500);if(S.x===F[0]+1&&SCHR===1)o.einfach++}
    return JSON.stringify(o)})()`));
  soll(lauf.quer === 4, t(`kurzer Druck mitten im Schritt zählt (${lauf.quer}/4)`));
  soll(lauf.menue === 4, t(`Menü mitten im Schritt zählt (${lauf.menue}/4)`));
  soll(Math.max(...lauf.um) < 80 && lauf.zur === 4, t(`Umkehren sofort (${lauf.um} ms), kein Schritt in die alte Richtung`));
  soll(lauf.einfach === 4, t(`ein Druck ist genau ein Schritt (${lauf.einfach}/4)`));
  // Karte antippen
  const tipp = async (x, y) => page.touchscreen.tap(...await ev(`tippFeld(${x},${y})`)), [fx, fy] = await ev('F');
  await ev("placePlayer(...F);0"); await w(100); await tipp(fx + 3, fy + 1); await w(150); await bild('0-ring'); await w(1500);
  soll(await ev("S.x===F[0]+3&&S.y===F[1]+1"), t('Boden antippen: Kael läuft hin'));
  await ev("window.G_=0;window.E_=[{id:'x',x:F[0]+1,y:F[1],look:'bauer',talk:async()=>{G_++;await say('Bauer','Hallo.')}}];placePlayer(F[0]+3,F[1]);0"); await w(100);
  await tipp(fx + 1, fy); await w(1200);
  soll(await ev("G_===1&&S.x===F[0]+2&&S.dir===3&&stack.length===1"), t('Figur antippen: hingehen und ansprechen'));
  const s = await page.locator('#screen').boundingBox();
  for (let i = 0; i < 2; i++) { await page.touchscreen.tap(s.x + s.width / 2, s.y + 30); await w(150); }
  await w(200); soll(await ev("!stack.length&&!busy"), t('Tippen irgendwo ins Bild blättert das Gespräch weiter'));
  soll(await ev("document.querySelector('.ab .a').dataset.cap===gT('Sprechen').toUpperCase()"), t('A zeigt „Sprechen“'));
  await ev("window.E_=[];placePlayer(...F);0"); await w(100); await tipp(fx + 3, fy); await w(250); await ev("act('left');0"); await w(700);
  soll(await ev("HW===null&&S.x<F[0]+3"), t('ein Druck auf eine Taste bricht den Weg ab'));
  // Ausgang antippen: Kael erreicht ihn; sonst meidet der Weg Ausgänge
  soll(await ev("(()=>{const M=MAPS.feld,e=M.exits[0],z=hyWeg(...F,e.x,e.y,null);const q=hyWeg(...F,F[0]+3,F[1],null);return q.w.length===3&&(!z||z.x===e.x&&z.y===e.y||Math.abs(z.x-e.x)+Math.abs(z.y-e.y)<=3)})()"), t('Wegsuche mit Ausgang'));
  // Große Tasten
  if (hoch) {
    await w(300); soll(await ev("LEI.querySelectorAll('[data-k]').length===6&&!LEI.classList.contains('ruht')"), t('Schnelltasten beim Laufen')); await bild('1-karte');
    await page.locator('#leiste [data-k="3"]').tap(); await w(400);
    soll(await ev("stack.length>0"), t('Schnelltaste öffnet Gegenstände')); await ev("kurzZu().then(()=>0)"); await w(400);
    await ev("act('menu');0"); await w(400); await bild('2-menue');
    soll(await ev("LEI.querySelectorAll('[data-j]').length===16&&[...LEI.querySelectorAll('button')].every(b=>b.scrollWidth<=b.clientWidth+1&&b.offsetHeight>=37)"), t('Menü in Fingergröße, kein Wort abgeschnitten'));
    await page.locator('#leiste [data-j="14"]').tap(); await w(400);
    soll(await ev("!!UI.querySelector('.shopm')&&LEI.classList.contains('lang')"), t('Einstellungen über die großen Tasten'));
    const alt = await ev('OPT.hand'), j = await ev("[...LEI.querySelectorAll('[data-j]')].findIndex(b=>b.textContent.includes(tr('Steuerkreuz')))");
    await page.locator('#leiste [data-j]').nth(j).tap(); await w(300);
    soll(await ev(`OPT.hand!==${alt}&&document.querySelector('.dpad').getBoundingClientRect().left>innerWidth/2`), t('Steuerkreuz rechts')); await bild('3-links');
    await ev("OPT.hand=0;handAn();0"); await ev("kurzZu().then(()=>0)"); await w(400);
  }
  // Kampf
  await ev("stack.length=0;UI.innerHTML='';busy=true;enemyTurn=async()=>{};battle(['golem','skelett','ratte'],{safe:1}).catch(()=>{});0"); await page.waitForSelector('.cmd', { timeout: 30000 }); await w(400); await bild('4-kampf');
  if (hoch) await page.locator('#leiste [data-j="0"]').tap(); else await ev("act('ok');0");
  await page.waitForSelector('.menu.tgt'); await w(300);
  const [gx, gy] = await ev("(()=>{const r=cv.getBoundingClientRect(),[x,y]=eC(B.en[1]);return[r.left+(x+pcRand())/PC.breit*r.width,r.top+y/H*r.height]})()");
  await page.touchscreen.tap(s.x + s.width * .5, s.y + 12); await w(200); soll(await ev("!!UI.querySelector('.menu.tgt')"), t('Tipp daneben wählt nichts'));
  await page.touchscreen.tap(gx, gy); await w(300);
  soll(await ev("B.cmds[0]&&B.cmds[0].c.t===B.en[1]"), t('Gegner antippen wählt ihn'));
  soll(!g.fehler.length, t('keine Fehler ' + g.fehler.join(' | '))); await g.ctx.close();
}
async function pc() {
  const g = await auf('PC', { viewport: { width: 1280, height: 760 } }), { page, ev, w } = g;
  soll(await ev("PC.an&&!document.body.classList.contains('handy')&&getComputedStyle(LEI).display==='none'"), 'PC: keine Handytasten');
  await ev(WIESE); await ev('OPT.licht=0;PC.grenze=1;fitFS();0'); await w(500); await page.keyboard.down('ArrowRight'); await w(700); await page.keyboard.up('ArrowRight'); await w(500);
  const x = await ev("S.x-F[0]"); await w(400); soll(x >= 2 && x <= 5 && await ev(`S.x-F[0]===${x}`), `PC: laufen mit Pfeiltaste, kein Nachlaufen (${x} Felder)`);
  soll(!g.fehler.length, 'PC: keine Fehler ' + g.fehler.join(' | ')); await g.ctx.close();
}
const H_ = (width, height) => ({ viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
await Promise.all([handy('iPhone', H_(390, 664)), handy('klein', H_(375, 548), 'en'), handy('quer', H_(750, 342))]);
await Promise.all([pc(), handy('schmal', H_(360, 640))]);
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
