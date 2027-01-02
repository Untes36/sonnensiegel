// Test für die fein gezeichneten Helden im Kampf (js/heldenfein.js): Größe, Füße, alle Haltungen und Rüstungen, Plätze, alte Spielstände
// Aufruf (im Ordner tests):  node heldenfein-test.mjs   (etwa eine halbe Minute; BILDER=/ordner legt Bilder ab)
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

// Jede Figur in jeder Haltung, dazu jede Rüstung, jede Waffe, jeder Helm und jede Frisur einmal
async function figuren() {
  const p = await seite(PC);
  const r = JSON.parse(await p.ev(`(()=>{const aus=[],n={z:0},POS=['idle','run','wind','strike','cast','hurt','guard','victory','kneel'],
    kasten=P=>{let x=99,y=99,r=-99,u=-99;for(const e of P){x=Math.min(x,e[0]);y=Math.min(y,e[1]);r=Math.max(r,e[0]+e[2]);u=Math.max(u,e[1]+e[3])}return[x,y,r,u]},
    mal=(was,m,pose,mehr={})=>{n.z++;try{const o=bwHeld({...m,bwS:null,bwL:null},{...lookOf(m),pose,eye:'open',fr:0,sw:0,...mehr});if(!o.fein)aus.push(was+': nicht fein');const k=kasten(hdMake({...o,w:null,sch:null}));
      if(k[3]<31||k[3]>33)aus.push(was+': Füße bei '+k[3]);if(pose==='idle'&&m.id!=='wolf'&&(k[1]>-8||k[1]<-34))aus.push(was+': Kopf bei '+k[1]);const voll=hdMake(o);if(voll.some(e=>e.slice(0,4).some(z=>!Number.isFinite(z))))aus.push(was+': Zahl fehlt')}catch(e){aus.push(was+': '+e.message)}};
    const alle=['kael','lyra','brann','cassian','ivette','morla','sigrun','serana','hasel','levin','tarek','wolf'];
    for(const fem of[0,1]){S.fem=fem;for(const id of fem?['kael']:alle){const m=mkMember(id,20),N=fem?'kaela':id;for(const q of POS)mal(N+' '+q,m,q);mal(N+' ko',m,'ko',{eye:'closed'});
      for(const g of['wolfG','vampG'])if(id==='kael'||g==='wolfG'&&id==='wolf')for(const q of POS)mal(N+' '+g+' '+q,{...m,[g]:1},q);
      for(const[k,e]of Object.entries(EQ))if('wah'.includes(e.s)&&(!e.who||e.who.includes(id)))mal(N+' '+k,{...m,eq:{...m.eq,[e.s]:k}},'idle');
      if(id!=='wolf')for(let f=1;f<=10;f++){S.fri={[id]:f,[N]:f};mal(N+' Frisur '+f,m,'idle')}S.fri={}}}
    S.fem=0;const a=hdMake({...lookOf(mkMember('kael',9)),pose:'idle',eye:'open'});if(kasten(a)[1]<-12)aus.push('auf der Karte ist Kael auch groß');
    return JSON.stringify({aus,n:n.z})})()`));
  soll(!r.aus.length, r.aus.length + ' Figuren falsch: ' + r.aus.slice(0, 12).join(' | ')); soll(r.n > 300, 'nur ' + r.n + ' Figuren'); gut += r.n;
  soll(!p.fehler.length, 'Fehler: ' + p.fehler[0]); await p.zu();
}
// Alter Spielstand, echter Kampf: alle stehen auf dem Boden, der Tempo-Knopf verdeckt niemanden, der Kampf läuft bis zum Sieg
async function kampf(geraet, name) {
  const p = await seite(geraet, 2);
  for (const n of [1, 2, 3, 4]) {
    await p.ev(`stack.length=0;UI.innerHTML='';B=null;S.party=['kael','lyra','brann','levin'].slice(0,${n}).map(i=>mkMember(i,30));for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}window.__f=0;battle(['wegelagerer'in EN?'wegelagerer':Object.keys(EN)[0]],{ort:'indeck',noFlee:1}).then(()=>{window.__f=1},e=>{window.__f=String(e.stack)});0`);
    await p.page.waitForSelector('.cmd', { timeout: 20000 }); await p.page.waitForTimeout(300);
    const l = JSON.parse(await p.ev('JSON.stringify(B.pa.map((m,i)=>pPos(i)))'));
    l.forEach(([x, y], i) => { soll(y + 32 >= 98 && y + 32 <= 162, `${name} ${n}: Füße von ${i} bei ${y + 32}`); soll(x >= 170 && x + 22 <= 312, `${name} ${n}: Platz ${i} bei x ${x}`); });
    if (process.env.BILDER) await p.page.screenshot({ path: path.join(process.env.BILDER, `kampf-${name}-${n}.png`) });
    if (n < 4) await p.ev("endBattleUI();B=null;stack.length=0;UI.innerHTML='';mode='walk';0");
  }
  await p.ev('for(const e of B.en)e.hp=Math.min(e.hp,60);0');
  await p.page.getByText('Auto').last().click();
  await p.page.waitForFunction(() => window.__f || !window.__ev('B&&B.en.some(e=>e.hp>0)'), null, { timeout: 30000 }).catch(() => soll(false, name + ': Kampf endet nicht'));
  if (process.env.BILDER) { await p.page.waitForTimeout(900); await p.page.screenshot({ path: path.join(process.env.BILDER, `sieg-${name}.png`) }); }
  soll(!p.fehler.length, `${name}: Fehler ${p.fehler[0]}`); await p.zu();
}
await Promise.all([figuren(), kampf(PC, 'pc'), kampf(HANDY, 'handy')]);
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Fehler, ${gut} in Ordnung` : `Alles in Ordnung (${gut} geprüft)`); process.exit(schlecht ? 1 : 0);
