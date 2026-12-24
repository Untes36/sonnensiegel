// Test für die neuen Künste (js/kuenste.js): Lernlisten, Cassians Speerwürfe, Wirkungen und Texte, mit altem Spielstand
// Aufruf (im Ordner tests):  node kuenste-test.mjs   (etwa eine halbe Minute)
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

const SKN = { speerwurf: 'Speerwurf', speerflug: 'Durchbohrender Wurf', himmelsspeer: 'Himmelsspeer', helmspalter: 'Helmspalter', heiligeflamme: 'Heilige Flamme', glockenschlag: 'Glockenschlag', standhaft: 'Standhaft' };
async function lauf(lang) {
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast: 2, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms), taste = async k => { await page.keyboard.press(k); await w(120); };
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  const NEU = { cassian: ['speerwurf', 'speerflug', 'himmelsspeer'], kael: ['sonnenkreuz', 'goldketten'], lyra: ['lichtpfeile', 'eisblumen'], brann: ['helmspalter', 'glutspalte'], morla: ['irrlichter', 'rabenschwarm'], ivette: ['heiligeflamme', 'glockenschlag'], sigrun: ['sturmtanz', 'donnerhieb'], serana: ['schattenschritt', 'silberfaeden'], wolf: ['schemenlauf', 'frostatem'], tarek: ['scherbentanz', 'standhaft'] }, BUND = { kreis: ['hornissen', 'hirschruf'], daemmerung: ['schattenbild', 'sichelregen'] };
  const alt = await ev("S.party.map(m=>[m.id,m.lv,skillsOf(m)])");
  soll(alt.some(([id, , ks]) => (NEU[id] || []).some(k => ks.includes(k))), `${lang}: alter Spielstand lädt und kennt neue Techniken (${alt.map(([id, lv]) => id + ' ' + lv).join(', ')})`);
  for (const id in NEU) soll(await ev(`(()=>{const f=S.flags.bund;S.flags.bund='';const k=skillsOf(mkMember('${id}',20));S.flags.bund=f;return ${JSON.stringify(NEU[id])}.every(x=>k.includes(x))&&skArt('${NEU[id][0]}')==='angriff'})()`), `${lang}: ${id} lernt ${NEU[id].join(', ')}`);
  for (const b in BUND) soll(await ev(`(()=>{const f=S.flags.bund;S.flags.bund='${b}';const k=skillsOf(mkMember('kael',20));S.flags.bund=f;return ${JSON.stringify(BUND[b])}.every(x=>k.includes(x))&&!k.includes('sonnenkreuz')})()`), `${lang}: Kael lernt bei „${b}“ ${BUND[b].join(', ')} statt der Lichtkünste`);
  const alle = [...Object.values(NEU), ...Object.values(BUND)].flat();
  if (lang === 'en') { const r = await ev(`${JSON.stringify(alle)}.flatMap(k=>[SK[k].n,SK[k].d]).filter(t=>tr(t)===t)`); soll(!r.length, `en: alle Namen und Beschreibungen übersetzt${r.length ? ', es fehlen ' + r : ''}`) }
  // Kampf mit Cassian: jeder Speer verlässt die Hand und kommt zurück
  await ev("stack.length=0;UI.innerHTML='';achCheck=()=>0;S.flags.bund='';S.party=['kael','cassian','serana','lyra'].map(i=>mkMember(i,20));S.flags.planTipp=1;enemyTurn=async()=>{};bmsg=async()=>{};busy=true;battle(['golem','skelett','ratte'],{safe:1}).catch(e=>console.error(e.stack));0");
  await page.waitForSelector('.cmd'); await w(200);
  await ev("for(const e of B.en)e.hp=e.mhp=99999;window.__m=i=>B.pa.find(m=>m.id===i);window.__frei=()=>{for(const m of B.pa){m.mp=m.st.mmp=300;delete m.buf}for(const e of B.en){e.hp=99999;delete e.buf;delete e.sts}};0");
  const waffen = await ev("Object.keys(EQ).filter(k=>EQ[k].s==='w'&&EQ[k].who.includes('cassian'))");
  for (const k of NEU.cassian) {
    const r = await ev(`(async()=>{__frei();const u=__m('cassian');let leer=0,n=0,h=B.en.map(e=>e.hp);const z=setInterval(()=>{n++;if(!lookOf(u).w)leer++},30);await doCmd(u,{type:'sk',k:'${k}',t:B.en[0]});clearInterval(z);return{leer,n,w:!!lookOf(u).w,ruhe:!u.ox&&!u.oy&&!u.rot&&!u.pose&&!u.ohneW,d:B.en.map((e,i)=>h[i]-e.hp)}})()`);
    soll(r.leer > 3 && r.leer < r.n && r.w && r.ruhe && (k === 'speerwurf' ? r.d[0] > 0 && !r.d[1] : r.d.every(x => x > 0)), `${lang}: ${SKN[k]} – Speer fliegt, trifft (${r.d.join('/')}) und ist wieder in der Hand`);
  }
  soll(await ev(`${JSON.stringify(waffen)}.every(k=>{const c=kuBild(EQ[k].v),d=c.getContext('2d').getImageData(0,0,80,80).data;let n=0,rand=0;for(let i=3;i<d.length;i+=4)if(d[i]){n++;const p=i>>2,x=p%80,y=p/80|0;if(!x||!y||x===79||y===79)rand++}return n>60&&!rand})`), `${lang}: alle ${waffen.length} Speere haben ein ganzes Flugbild`);
  const tu = (u, k, t = 'B.en[0]') => ev(`(async()=>{await doCmd(__m('${u}'),{type:'sk',k:'${k}',t:${t}})})()`);
  await ev('__frei();0'); await tu('kael', 'goldketten'); soll(await ev('B.en.every(e=>e.buf&&e.buf.schwach===3)'), `${lang}: Goldene Ketten schwächen alle`);
  await ev('__frei();0'); await tu('serana', 'schattenschritt'); soll(await ev("__m('serana').buf.nacht===2&&!__m('serana').ox"), `${lang}: Schattenschritt lässt Serana ausweichen, sie steht wieder am Platz`);
  await ev("__frei();setBuf(B.en[0],'atk',3);0"); await tu('kael', 'hirschruf', 'null'); soll(await ev('B.pa.every(m=>m.buf&&m.buf.def)'), `${lang}: Ruf des Hirsches schützt die Gruppe`);
  for (const [id, k, pr] of [['brann', 'helmspalter', "B.en[0].buf.mark===3"], ['ivette', 'heiligeflamme', "!(B.en[0].buf&&B.en[0].buf.atk)"], ['ivette', 'glockenschlag', 'B.en.every(e=>e.buf.schwach)'], ['tarek', 'standhaft', "__m('tarek').buf.atk&&__m('tarek').hp>10"]]) {
    await ev(`B.pa[3]=mkMember('${id}',20);B.pa[3].st=stats(B.pa[3]);B.pa[3].hp=10;__frei();setBuf(B.en[0],'atk',3);0`); await tu(id, k, k === 'standhaft' ? "__m('tarek')" : 'B.en[0]'); soll(await ev(`!!(${pr})`), `${lang}: ${SKN[k]} wirkt`);
  }
  // Fällt der Gegner beim Rückflug, bleibt der Speer trotzdem nicht weg
  await ev('__frei();for(const e of B.en)e.hp=1;0'); await tu('cassian', 'speerflug'); soll(await ev("B.en.every(e=>e.hp<=0)&&!!lookOf(__m('cassian')).w"), `${lang}: tödlicher Wurf, Speer kommt zurück`);
  soll(!fehler.length, `${lang}: keine Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
await Promise.all([lauf('de'), lauf('en')].map(p => p.catch(e => soll(false, 'Abbruch: ' + String(e.message).slice(0, 400)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
