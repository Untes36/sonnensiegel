// Test für die Techniken der hohen Stufen (js/hochstufe.js): Lernlisten, Meisterschaft, Wirkungen, Meldungen, Texte, mit altem Spielstand
// Aufruf (im Ordner tests):  node hochstufe-test.mjs [--sprache=de|en]   (etwa eine halbe Minute)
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
let schlecht = 0;
async function lauf(lang) {
  const soll = (ok, t) => { console.log(ok ? '✓' : '✗', `${lang}: ${t}`); if (!ok) schlecht++; };
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast: 2, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  soll(await ev("S.party.every(m=>skillsOf(m).length>0)"), 'alter Spielstand lädt');
  // Lernlisten: nicht vor der Stufe, dann schon; Bilder und Wirkung vorhanden
  const L = await ev(`(()=>{const f=S.flags.bund,r=[];S.flags.bund='';for(const id in HS_LERN)for(const[k,l]of HS_LERN[id])r.push([k,!skillsOf(mkMember(id,l-1)).includes(k)&&skillsOf(mkMember(id,l)).includes(k)]);
    for(const[b,k]of[['kreis','eichenfaust'],['daemmerung','neumond']]){S.flags.bund=b;const q=skillsOf(mkMember('kael',17));r.push([k,q.includes(k)&&!q.includes('morgenklinge')])}S.flags.bund=f;
    r.push(['kehlbiss',WG_LERN.some(q=>q[0]==='kehlbiss')],['blutsarg',VP_LERN.some(q=>q[0]==='blutsarg')]);return r.map(([k,ok])=>[k,ok&&!!SK[k]&&!!HK_PSK[k]&&!!TK[k]])})()`);
  soll(L.length === 17 && L.every(x => x[1]), `17 neue Techniken zur richtigen Stufe${L.filter(x => !x[1]).map(x => ' ✗' + x[0])}`);
  soll(await ev(`(()=>{const f=S.flags.bund;S.flags.bund='';const r=Object.keys(LEARN).filter(i=>HS_MEISTER[i]).every(i=>HS_MEISTER[i].every(([k,l])=>LEARN[i].some(q=>q[0]===k)&&!meister(mkMember(i,l-1),k)&&meister(mkMember(i,l),k)));S.flags.bund=f;return r&&HS_MEISTER.kreis.every(([k])=>BUND_LERN.kreis.some(q=>q[0]===k))&&HS_MEISTER.daemmerung.every(([k])=>BUND_LERN.daemmerung.some(q=>q[0]===k))&&HS_MEISTER.halbwolf.every(([k])=>WG_LERN.some(q=>q[0]===k))&&HS_MEISTER.vampir.every(([k])=>VP_LERN.some(q=>q[0]===k))})()`), 'jede Meisterschaft gehört zu einer Technik der Figur und kommt auf Stufe 20 und 25');
  if (lang === 'en') { const r = await ev(`${JSON.stringify(L.map(x => x[0]))}.flatMap(k=>[SK[k].n,SK[k].d]).concat(['Meisterhaft: ein Viertel stärker.','Kael beherrscht Himmelslicht jetzt meisterhaft!']).filter(t=>t!=='Phalanx'&&tr(t)===t||/beherrscht/.test(tr(t)))`); soll(!r.length, 'alles übersetzt ' + r); }
  // Kampf
  await ev("stack.length=0;UI.innerHTML='';achCheck=()=>0;S.flags.bund='';S.flags.halbwolf=1;S.party=['kael','cassian','serana','lyra'].map(i=>mkMember(i,20));S.flags.planTipp=1;enemyTurn=async()=>{};window.__msg=[];bmsg=async t=>{__msg.push(t)};busy=true;battle(['golem','skelett','ratte'],{safe:1}).catch(e=>console.error(e.stack));0");
  await page.waitForSelector('.cmd'); await w(200);
  await ev(`window.__auf=(ids,lv)=>{B.pa=ids.map(i=>mkMember(i,lv));for(const m of B.pa){m.lv=lv;m.st=stats(m);m.hp=Math.ceil(m.st.mhp/2);m.mp=m.st.mmp=300}for(const e of B.en){e.hp=e.mhp=99999;delete e.buf;delete e.sts;delete e.saatD}};0`);
  const eins = async (id, k, vor = '') => ev(`(async()=>{S.flags.bund=${JSON.stringify({ eichenfaust: 'kreis', neumond: 'daemmerung' }[k] || '')};__auf(['${id}',${id === 'lyra' ? "'brann'" : "'lyra'"},${id === 'cassian' ? "'serana'" : "'cassian'"}],20);const u=B.pa[0];${{ kehlbiss: 'u.wolfG=1;', blutsarg: 'u.vampG=1;' }[k] || ''}${vor}const mp=u.mp,h=B.en.map(e=>e.hp),p=B.pa.map(m=>m.hp),a=u.st.atk;await doCmd(u,{type:'sk',k:'${k}',t:B.en[0]});
    return{mp:mp-u.mp===SK['${k}'].mp,st:u.st.atk===a,ruhe:!u.ox&&!u.oy&&!u.pose,d:B.en.map((e,i)=>h[i]-e.hp),v:B.pa.map((m,i)=>m.hp-p[i]),eb:B.en.map(e=>Object.keys(e.buf||{})+''),pb:B.pa.map(m=>Object.keys(m.buf||{})+''),x:u.lvE?u.lvE.length:0,s:B.en[0].saatD}})()`);
  const PR = { morgenklinge: ['kael', 1], eichenfaust: ['kael', 1, r => r.eb[0].includes('lahm')], neumond: ['kael', 1, r => r.v[0] > 0], polarlicht: ['lyra', 3, r => r.pb.every(b => b.includes('quell'))], titanenhieb: ['brann', 1], dreifluch: ['morla', 3], himmelspforte: ['ivette', 0, r => r.v.every(v => v > 0), 'B.pa[1].hp=0;'],
    walkuerenritt: ['sigrun', 3, r => r.pb.every(b => b.includes('atk'))], vorhang: ['serana', 1], wildejagd: ['wolf', 3, r => r.eb.every(b => b)], phalanx: ['cassian', 3, r => r.pb.every(b => b.includes('def'))], kessellichter: ['tarek', 3], prismenklinge: ['levin', 1, r => r.x === 6], fruehlingsregen: ['hasel', 0, r => r.v.every(v => v > 0) && r.s === 150, 'B.en[0].saatD=100;'], waldriese: ['hasel', 3, r => r.eb.every(b => b.includes('lahm'))], kehlbiss: ['kael', 1], blutsarg: ['kael', 1, r => r.v[0] > 0] };
  for (const [k, [id, n, f, vor]] of Object.entries(PR)) { const r = await eins(id, k, vor); soll(r.mp && r.st && r.ruhe && (n ? r.d.filter(x => x > 0).length === n : true) && (!f || f(r)), `${k}: Schaden ${r.d.join('/')}, LP ${r.v.join('/')}, Gegner [${r.eb}], Gruppe [${r.pb}]`); }
  // Meisterschaft: gleicher Zufall, gleiche Werte, nur die Stufe der Meisterschaft fehlt
  for (const [id, k] of [['kael', 'licht'], ['lyra', 'heil'], ['brann', 'wucht'], ['cassian', 'himmelsspeer'], ['hasel', 'blaettersturm']]) {
    const r = await ev(`(async()=>{S.flags.bund='';const alt=Math.random,out=[],M=HS_MEISTER['${id}'];for(const an of[0,1]){__auf(['${id}','ivette','serana'],25);HS_MEISTER['${id}']=an?M:[];const u=B.pa[0],z=SK['${k}'].t==='en'||SK['${k}'].t==='all'?B.en[0]:B.pa[1];z.hp=z===B.pa[1]?1:z.hp;const h=z.hp;if(z===B.pa[1])z.st.mhp=9999;Math.random=()=>.5;await doCmd(u,{type:'sk',k:'${k}',t:z});Math.random=alt;out.push(Math.abs(z.hp-h))}return out})()`);
    soll(r[1] > r[0] * 1.12 && r[1] < r[0] * 1.6 || k === 'heil' && r[1] >= r[0], `${id} ${k} ohne/mit Meisterschaft: ${r.join(' / ')}`);
  }
  // Meldungen
  const t = await ev(`(()=>{const f=S.flags.bund;S.flags.bund='';const r=[17,20,25].map(l=>hsAufstieg(mkMember('kael',l)));S.flags.bund=f;return r})()`);
  soll(t[0].some(x => x.includes('Kehlbiss')) && t[1].length === 2 && t[2].length === 2, 'Meldungen beim Aufstieg: ' + t.flat().join(' '));
  soll(!fehler.length, 'keine Fehler ' + fehler.slice(0, 3).join('\n')); await ctx.close();
}
const nur = process.argv.find(a => a.startsWith('--sprache='))?.split('=')[1];
await Promise.all((nur ? [nur] : ['de', 'en']).map(lauf));
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
