// Test für die Tiere auf der Karte (js/tierbild.js, js/tiere.js): Bilder, Verhalten, freie Wege, Streicheln, Zeitbedarf
// Aufruf (im Ordner tests):  node tiere-test.mjs   (etwa eine halbe Minute)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const EINSTIEG = 'window.claude?.hot?.ready', STAND = JSON.parse(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'));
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
const fehler = [], ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
await ctx.addInitScript(s => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: 'de', lsel: 1, mus: 0, sfx: 0, vib: 0, wx: 1 })); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, JSON.stringify({ ...STAND, map: 'feld', x: 4, y: 8 }));
const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && fehler.push(m.text().slice(0, 300)));
await page.clock.install(); await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms);
await vor(500); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
soll(await ev("mode==='walk'&&S.map==='feld'"), 'alter Spielstand lädt');
await ev("S.flags.planTipp=1;onEnter=async()=>{};onStep=async()=>{};stack.length=0;UI.innerHTML='';busy=false;0");

// Alle Bilder: nicht leer, nicht am Rand abgeschnitten, zwölf Bilder je Gangart
const b = JSON.parse(await ev(`(()=>{const r={n:0,leer:[],rand:[],wenig:[]},voll=(q,k)=>{r.n++;const d=q.t.getImageData(0,0,TB_W,TB_H).data;let n=0,am=0;for(let y=0;y<TB_H;y++)for(let x=0;x<TB_W;x++)if(d[(y*TB_W+x)*4+3]){n++;if(!x||!y||x===TB_W-1||y===TB_H-1)am=1}if(n<25)r.leer.push(k);if(am)r.rand.push(k);return q.c.toDataURL()};
  for(const k in{...TB_ART,...TB_HENNE}){const h=!!TB_HENNE[k];for(const g of h?['geh','lauf']:['geh','trab','lauf'])for(const a of h?['s']:['s','v','h']){const s=new Set();for(let p=0;p<12;p++)s.add(voll(tbBild(k,{a,g,p,f:p&1?0:0,w:1}),k+g+a));if(s.size<(a==='s'?h?4:9:2))r.wenig.push(k+g+a+s.size)}
    for(const g of h?['steh','sitz']:['steh','sitz','lieg','schlaf','putz'])for(const f of[0,1])for(const kopf of[0,2,4])voll(tbBild(k,{a:'s',g,f,k:kopf,w:-2,m:2,d:g==='steh'?1:0}),k+g)}
  return JSON.stringify(r)})()`));
soll(!b.leer.length && !b.rand.length, `${b.n} Tierbilder in Ordnung ${[...b.leer, ...b.rand].slice(0, 6)}`); soll(!b.wenig.length, 'jede Gangart hat genug verschiedene Bilder ' + b.wenig.slice(0, 8));

// Zeitraffer: Tiere leben lassen, während Kael über die Karte streift
await ev(`window.__los=(m,o={})=>{S.map=m;S.clk=o.clk??9;S.flags.auEnde=1;stack.length=0;busy=false;mode='walk';const M=MAPS[m],e=M.exits[0];placePlayer(o.x??Math.min(M.rows[0].length-2,Math.max(1,e.x)),o.y??Math.min(M.rows.length-2,Math.max(1,e.y)));P.moving=false;TI.map=null;TI.t=now;window.__dt=0};
window.__zeit=(ms,f)=>{const L=ents().map(e=>({...e,py:0}));for(let t=0;t<ms;t+=16){now+=16;tiereListe(L);if(f)f(L)}};
window.__zu=(x,y,ms)=>{P.moving=true;const L=ents();for(let t=0;t<ms;t+=16){now+=16;const dx=x-P.px,dy=y-P.py,d=Math.hypot(dx,dy);if(d<2)break;P.px+=dx/d*1.28;P.py+=dy/d*1.28;tiereListe(L)}P.moving=false};0`);
await ev("requestAnimationFrame=()=>0;window.__fl=JSON.stringify(S.flags);0"); await vor(100);
for (const [name, set] of [['Kapitel 3', "S.chap=3;S.flags.bes_dorf=S.flags.bes_bucht=1"], ['Anfang', "S.chap=1;for(const k in S.flags)if(k.startsWith('bes_')||k==='hirte')delete S.flags[k]"], ['Kapitel 4', "S.chap=4;S.seal=false;S.flags.route=1"]]) {
  await ev(`S.flags=JSON.parse(window.__fl);${set};0`);
  const r = JSON.parse(await ev(`(()=>{const aus=new Set(),zahl={};for(const m in TI_ORT){__los(m);__zeit(16);zahl[m]=TI.l.length;const M=MAPS[m],soll=TI_ORT[m].filter(e=>!e.wenn||e.wenn()).length;if(TI.l.length<soll)aus.add(m+': '+(soll-TI.l.length)+' Tiere ohne Platz');
    for(let k=0;k<14;k++){const x=rnd(1,M.rows[0].length-2)*16,y=rnd(1,M.rows.length-2)*16;__zu(x,y,2500);__zeit(3000,()=>{for(const a of TI.l){if(!(a.x>=0&&a.y>=0&&a.x<=M.rows[0].length*16&&a.y<=M.rows.length*16+2))aus.add(m+' '+a.art+' außerhalb');const c=tiKachel(Math.floor(a.x/16),Math.floor((a.y-2)/16));if(SOLID.has(c)&&!(c==='T'&&a.z==='reh'))aus.add(m+' '+a.art+' steht auf '+c);if(![a.al,a.v,a.p,a.h].every(Number.isFinite))aus.add(m+' '+a.art+' kaputte Zahl')}})}
    if(ents().some(e=>String(e.id).startsWith('ti_')))aus.add(m+': Tier sperrt ein Feld')}return JSON.stringify({aus:[...aus],zahl})})()`));
  soll(!r.aus.length, `${name}: ${Object.entries(r.zahl).map(e => e.join(' ')).join(', ')} ${r.aus.slice(0, 6).join(' | ')}`);
}

// Verhalten
await ev("S.flags=JSON.parse(window.__fl);for(const k of['halbwolf','vampir','bund','route'])delete S.flags[k];S.seal=true;S.chap=3;S.flags.bes_dorf=1;0");
const v = JSON.parse(await ev(`(()=>{const r={},T=(art)=>{const a=TI.l.find(a=>a.art===art);a.x=a.hx;a.y=a.hy;return a},dort=(a,dx,dy=0)=>{P.px=a.x+dx-8;P.py=a.y+dy-14;S.x=Math.round(P.px/16);S.y=Math.round(P.py/16)};let a,x,y;
  __los('burg');__zeit(500);a=T('wachhund');dort(a,-55);__zeit(4000);r.hundKommt=a.tun==='freund'&&Math.hypot(a.x-TI.px,a.y-TI.py)<32;__zeit(2500);r.hundSitzt=a.o.g==='sitz';
  S.flags.halbwolf=1;__los('burg');__zeit(500);a=T('wachhund');dort(a,-40);__zeit(1200);r.hundScheu=a.tun==='duck'&&!!a.o.d;delete S.flags.halbwolf;
  __los('dorf');__zeit(300);a=T('huhnbraun');x=a.x;y=a.y;dort(a,-60);__zu(x-8-12,y-14,900);r.huhnFlieht=TI.l.some(b=>b.z==='huhn'&&(b.tun==='flucht'||Math.hypot(b.x-b.hx,b.y-b.hy)>8));
  __los('feld',{x:2,y:16});__zeit(300);a=T('reh');dort(a,-100);__zu(a.x-40,a.y-14,900);r.rehFlieht=a.tun==='flucht'||a.tun==='weg';__zeit(2500);r.rehWeit=Math.hypot(a.x-a.hx,a.y-a.hy)>50||a.tun==='weg';__los('wald');__zeit(300);a=T('rehbock');dort(a,-60);__zu(a.x-30,a.y-14,900);__zeit(4000);r.rehImWald=TI.l.some(b=>b.tun==='weg');P.px=208;P.py=16;__zeit(40000);r.rehWieder=TI.l.every(b=>b.al>0);
  __los('stadt');__zeit(500);a=T('katzerot');dort(a,-34);__zeit(4200);r.katzeSchmust=a.tun==='schmus';a=T('katzeschwarz');dort(a,-60);P.moving=true;P.px=a.x-20;P.py=a.y-14;__zeit(32);P.moving=false;r.katzeScheu=a.tun==='flucht'||a.tun==='duck'||a.tun;
  __los('kloster');__zeit(500);a=T('ziege');dort(a,-34);let k=0;__zeit(7000,()=>{if(a.stoss)k=1});r.ziegeStupst=!!k;return JSON.stringify(r)})()`));
console.log(JSON.stringify(v)); for (const k in v) soll(k === 'katzeScheu' ? v[k] === true : !!v[k], k);

// Streicheln mit der Bestätigen-Taste
const s1 = JSON.parse(await ev(`(async()=>{__los('burg');__zeit(300);const a=TI.l[0];S.x=10;S.y=9;placePlayer(10,9);S.dir=1;a.x=P.px+8+16;a.y=P.py+14;const n=JSON.stringify(S.flags);await interact();return JSON.stringify([a.tun,TI.fx.length,n===JSON.stringify(S.flags)])})()`));
soll(s1[0] === 'kraul' && s1[1] === 3 && s1[2], 'Hund lässt sich streicheln: ' + s1);
soll(!(await ev("SIEDLER.kloster.some(s=>s.prop==='huhn')")), 'keine doppelten Hühner im Kloster');
soll(await ev("tr('*Gack.*')!=null&&!!I18N_D['Klosterhuhn']&&!!I18N_D['Huhn']"), 'englische Namen sind da');

// Zeitbedarf mit und ohne Tiere
for (const m of ['dorf', 'feld', 'stadt']) {
  const t = JSON.parse(await ev(`(()=>{__los('${m}');const a=TI.l[0];const r=[],alt=tiereListe;for(const an of[1,0]){tiereListe=an?alt:()=>[];for(let i=0;i<80;i++){now+=16;drawWalk()}const t=performance.now();for(let i=0;i<150;i++){now+=16;drawWalk()}r.push((performance.now()-t)/150)}tiereListe=alt;return JSON.stringify(r)})()`));
  soll(t[0] < t[1] * 1.4 + 2, `${m}: ${t[0].toFixed(1)} ms je Bild, ohne Tiere ${t[1].toFixed(1)} ms`);
}
soll(!fehler.length, 'keine Fehler ' + fehler.slice(0, 3).join(' | '));
await browser.close(); server.close(); console.log(schlecht ? schlecht + ' Fehler' : 'alles gut'); process.exit(schlecht ? 1 : 0);
