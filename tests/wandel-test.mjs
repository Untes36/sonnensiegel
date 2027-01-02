// Test für den Wandel (js/wandel.js): Stufen aus Taten und Rissen, Schatten, Augen, Siegel, alte Spielstände, Gespräche dazu
// Aufruf (im Ordner tests):  node wandel-test.mjs   (etwa eine halbe Minute; BILDER=/ordner legt Bilder ab)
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
let gut = 0, schlecht = 0; const soll = (ok, t) => { ok ? gut++ : schlecht++; if (!ok) console.log('✗', t); };
const PC = { viewport: { width: 1280, height: 720 } }, HANDY = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true };

async function seite(geraet, fast = 0) {
  const ctx = await browser.newContext({ ...geraet, serviceWorkers: 'block' }), page = await ctx.newPage(), fehler = [];
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang: 'de', lsel: 1, fast, mus: 0, sfx: 0, vib: 0, kh: 0, pcv: 1 }, STAND]);
  page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  const ev = c => page.evaluate(c => window.__ev(c), c);
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await page.waitForTimeout(250); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  await ev('achCheck=()=>0;realTalk=async()=>{};firstFightTalk=async()=>{};0');
  return { page, ev, fehler, zu: () => ctx.close() };
}
const bild = (p, n) => process.env.BILDER ? p.page.screenshot({ path: path.join(process.env.BILDER, n + '.png') }) : 0;
const js = async (p, c) => JSON.parse(await p.ev(`JSON.stringify((()=>{${c}})())`));
const warte = (p, c, t = 6000) => p.page.waitForFunction(c => window.__ev(c), c, { timeout: t }).then(() => 1, () => 0);


async function regeln() {
  const p = await seite(PC);
  // Alter Spielstand hat den Wandel sofort, und nichts davon wird gespeichert
  const a = await js(p, "save();return{s:wdRechnen(),wd:lookOf(S.party[0]).wd,and:S.party.slice(1).some(m=>lookOf(m).wd),n:/\"wd\"/.test(localStorage.getItem(SAVEKEY))}");
  soll(a.s.b >= 1 && a.wd && !a.and && !a.n, 'alter Stand: ' + JSON.stringify(a));
  const r = await js(p, `const s0=S,o={},neu=(ch,n,f,x)=>{S=newState();S.chap=ch;S.rissV=2;S.riss=Array.from({length:n},(_,i)=>'t'+i);Object.assign(S.flags,f);Object.assign(S,x);const w=wdRechnen();return[w.b,w.r,w.s]};
    const hart={gesaV:1,owg_w1:2,owg_w2:2,owg_m1:2,owg_m2:2,owg_a1:2,owg_a2:2,owg_a3:2},mild={gesaV:2,owg_w1:1,owg_w2:1,owg_m1:1,owg_m2:1,owg_a1:1,owg_a2:1,owg_a3:1};
    o.anfang=neu(1,0,{});o.k1hart=neu(1,4,hart);o.k3=neu(3,24,{});o.k4=neu(4,34,{});o.k4hart=neu(4,34,hart);o.k4mild=neu(4,34,mild);o.k4ohne=neu(4,0,mild);
    o.ab=neu(4,34,hart,{seal:false});o.rb=neu(3,24,hart,{rb:1});o.tt=neu(3,24,hart,{tt:1});S=s0;return o`);
  soll(String(r.anfang) === '0,0,0', 'Anfang: ' + r.anfang); soll(r.k1hart[0] === 1 && r.k1hart[2] === 1, 'Kapitel 1 hart: ' + r.k1hart);
  soll(r.k4hart[0] === 4 && r.k4hart[1] === 22 && r.k4hart[2] === 4, 'Ende hart: ' + r.k4hart); soll(r.k4mild[0] === 2 && r.k4mild[2] === 3 && r.k4ohne[2] < 3, 'Ende mild: ' + r.k4mild + ' ' + r.k4ohne);
  for (const k of ['ab', 'rb', 'tt']) soll(String(r[k]) === '0,0,0', k + ': ' + r[k]);
  // Schatten auf jeder Stufe, in jeder Rüstung und Gestalt, auf der Karte und im Kampf
  const s = await js(p, `const o=[],alt=wdStand,K=S.party[0];for(const fem of[0,1]){S.fem=fem;for(const ge of['','wolfG','vampG']){if(ge)K[ge]=1;for(let st=0;st<5;st++){wdStand=()=>({b:st,r:st*5,s:st});const l={...lookOf(K),eye:'open'};
      const l0=l;for(const hd of[0,1]){const l=hd?hfFein(l0):l0;WD.l.karte=[];WD.l.kampf=[];const q=hd?{hd:1}:{},b=liUmriss(l,1,q,1,'255,214,150'),ok=wdSchatten(b,100,100,130,.3,.3,.3,l,1,q);if(ok!==st>0)o.push([fem,ge,st,hd]);
        if(st>1){const w=wdBild(b,st,hd?24:16,3,hd?.72:1),d=w.c.getContext('2d').getImageData(0,0,w.c.width,w.oben*3).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>99)n++;if(n<20)o.push(['ohne Hörner',fem,ge,st,hd])}}
      if(!animeBild(l))o.push('Porträt')}delete K[ge]}}wdStand=alt;S.fem=0;return o`);
  soll(!s.length, 'Schatten: ' + JSON.stringify(s));
  // Versetzter Schatten (Pfandhaus): Es gibt auch keinen fremden
  const h = await js(p, "const a=wdSchatten;let n=0;wdSchatten=(...x)=>{n++;return a(...x)};const f=S.flags.hzS;const z=()=>{n=0;draw();return n};const o=[z()];S.flags.hzS=1;o.push(z());S.flags.hzS=f;wdSchatten=a;return o");
  soll(h[0] > 0 && h[1] === 0, 'Pfandhaus: ' + h);
  // Gespräche: nur wenn es so weit ist, nicht mit offenen Augen, übersetzt
  const t = await js(p, "const a=wdStand,o={},R=UW_REDEN.filter(r=>r.id.startsWith('wd_')),f=()=>R.filter(r=>r.w(S.flags)).length;wdStand=()=>({b:4,r:22,s:4});o.an=f();S.augen=1;o.augen=f();delete S.augen;wdStand=()=>({b:1,r:3,s:1});o.frueh=f();wdStand=a;o.n=R.length;o.en=R.every(r=>r.ids.length&&r.z.every(z=>I18N_D[z[1]]===z[2]));return o");
  soll(t.n === 3 && t.an === 3 && !t.augen && !t.frueh && t.en, 'Gespräche: ' + JSON.stringify(t));
  soll(!p.fehler.length, 'Fehler: ' + [...new Set(p.fehler)].join('\n')); await p.zu();
}
async function spiel(geraet, name, licht, fem) {
  const p = await seite(geraet); await p.ev(`OPT.licht=${licht};S.fem=${fem};wdStand=()=>({b:4,r:22,s:4});S.map='burg';S.clk=20;placePlayer(12,12);S.dir=2;0`); await p.page.waitForTimeout(4500); await bild(p, name + '-karte');
  soll(await p.ev('wdRegung(4)') > 0, name + ': Schatten regt sich nicht'); const x0 = await p.ev('P.px'); await p.page.keyboard.down('ArrowLeft'); await p.page.waitForTimeout(250); await p.page.keyboard.up('ArrowLeft'); soll(await p.ev('P.px') !== x0, name + ': Kael läuft nicht'); soll(await p.ev('wdRegung(4)') === 0, name + ': Schatten ertappt');
  const ms = await p.ev("(()=>{const t=performance.now();for(let i=0;i<40;i++)draw();return(performance.now()-t)/40})()"), ohne = await p.ev("(()=>{const a=wdStand;wdStand=()=>WD_NICHTS;const t=performance.now();for(let i=0;i<40;i++)draw();const m=(performance.now()-t)/40;wdStand=a;return m})()"); console.log(name, 'Bild', ms.toFixed(1), 'ms, ohne Wandel', ohne.toFixed(1)); soll(ms < ohne + 6, name + ': zu langsam');
  await p.ev("busy=false;stack.length=0;UI.innerHTML='';battle(['bandit'],{}).catch(()=>0);0"); soll(await warte(p, "!!B&&!!document.querySelector('.cmd,.panel,button')", 9000), name + ': kein Kampf'); await p.page.waitForTimeout(4500); await bild(p, name + '-kampf');
  await p.ev("B.pa[0].hp=0;0"); await p.page.waitForTimeout(600); await p.ev("B.pa[0].hp=20;B.pa[0].wolfG=1;0"); await p.page.waitForTimeout(600);
  soll(!p.fehler.length, name + ' Fehler: ' + [...new Set(p.fehler)].join('\n')); await p.zu();
}
await Promise.all([regeln(), spiel(PC, 'pc', 1, 0), spiel(HANDY, 'handy', 0, 1)]);
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler, ${gut} in Ordnung` : `Alles in Ordnung (${gut} geprüft)`); process.exit(schlecht ? 1 : 0);
