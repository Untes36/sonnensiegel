// Test für die Siegesposen (js/siegespose.js): Stimmung aus Schuld und Vertrauen, Plätze, Nox bei Kael, Aufräumen nach dem Kampf
// Aufruf (im Ordner tests):  node siegespose-test.mjs   (etwa eine halbe Minute; BILDER=/ordner legt Bilder ab)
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
// Ein Kampf, der sofort gewonnen ist. Liefert die Lage, wenn alle ihre Haltung haben, und was danach übrig bleibt
async function sieg(p, name, { party, bond = {}, chap = 1, seal = true, fem = 0, flags = {}, vor = '', ruf = 0 }, erwartet) {
  await p.ev(`stack.length=0;UI.innerHTML='';B=null;S=newState();Object.assign(S.flags,{wolf:1,fb:1},${JSON.stringify(flags)});S.fem=${fem};S.chap=${chap};S.seal=${seal};S.party='${party}'.split(',').map(i=>mkMember(i,12));Object.assign(S.bond=S.bond||{},${JSON.stringify(bond)});S.map='wald';placePlayer(10,10);mode='walk';busy=true;window.__ende=0;window.__t=0;battle(['schrat'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0`);
  await p.page.waitForSelector('.cmd'); await p.ev(`${vor};updPanel();for(const e of B.en){e.hp=0;e.dying=now}window.__t0=performance.now();bmsg=async()=>{await sleep(1300)};stack.length=0;UI.querySelectorAll('.cmd').forEach(e=>e.remove());winBattle({safe:1}).then(()=>window.__t=performance.now()-__t0);0`);
  await p.page.waitForTimeout(2550);
  const l = JSON.parse(await p.ev(`JSON.stringify({n:B.pa.map((m,i)=>{const[x,y]=pPos(i);return[m.id,{sp:m.sp||'',pose:m.pose||'',back:m.back||0,x:Math.round(x+(m.ox||0)),y:Math.round(y+(m.oy||0)),hp:m.hp}]}),si:B.si||0})`)), n = Object.fromEntries(l.n);
  if (process.env.BILDER) await p.page.screenshot({ path: path.join(process.env.BILDER, name.replace(/\W+/g, '-') + '.png') });
  for (const [id, sp] of Object.entries(erwartet)) soll(n[id].sp === sp, `${name}: ${id} ist „${n[id].sp}“ (${n[id].pose}) statt „${sp}“`);
  const steh = Object.entries(n).filter(([, m]) => m.hp > 0);
  for (const [id, m] of steh) soll(m.x >= 90 && m.x <= 290 && m.y + 32 >= 88 && m.y + 32 <= 166, `${name}: ${id} steht bei ${m.x},${m.y}`);
  if (l.si) for (let i = 0; i < steh.length; i++) for (let j = 0; j < i; j++) soll(Math.hypot(steh[i][1].x - steh[j][1].x, (steh[i][1].y - steh[j][1].y) * 1.2) > 17, `${name}: ${steh[i][0]} steht in ${steh[j][0]}`);
  await p.page.waitForFunction(() => window.__t, null, { timeout: 9000 }); await p.ev('endBattleUI();0');
  if (l.si) soll(await p.ev("S.party.every(m=>!['sp','pose','back','ox','oy','rot'].some(k=>k in m))"), name + ': nicht aufgeräumt'); await p.ev("mode='walk';0");
  return n;
}

async function stimmungen() {
  const p = await seite(PC);
  // Alle Zusammenstellungen: Schuld 0 bis 2, Vertrauen 0 bis 3
  const t = JSON.parse(await p.ev(`(()=>{const r={},s0=S;S=newState();const schuld=siSchuld;for(const id of['lyra','brann','cassian'])for(const s of[0,1,2])for(const v of[0,2,3]){siSchuld=()=>s;S.bond={[id]:v};r[id+s+v]=siStimmung({id})}siSchuld=schuld;S=s0;return JSON.stringify(r)})()`));
  const muss = { lyra00: 'jubelt', lyra10: 'steht', lyra12: 'jubelt', lyra20: 'weg', lyra22: 'steht', lyra23: 'treu', brann20: 'weg', brann23: 'treu', cassian20: 'steht', cassian23: 'treu' };
  for (const k in muss) soll(t[k] === muss[k], `Regel ${k}: ${t[k]} statt ${muss[k]}`);
  const g = JSON.parse(await p.ev(`(()=>{const s0=S,r=[];const f=(chap,fl)=>{S=newState();S.chap=chap;S.seal=true;Object.assign(S.flags,fl);r.push(siSchuld())};
    f(1,{});f(3,{hirte:1});f(3,{hirte:1,bericht1:1,boot:1,fam:3});f(3,{hirte:1,bericht1:2,boot:2,fam:1,gesaV:2,jostFrei:1,kreisHilfe:1});S=s0;return JSON.stringify(r)})()`));
  soll(g[0] === 0 && g[1] === 2 && g[2] === 2 && g[3] < 2, 'Schuld: ' + g);
  await sieg(p, '1 Anfang', { party: 'kael,brann,cassian,lyra' }, { kael: 'jubelt', brann: 'jubelt', cassian: 'jubelt', lyra: 'jubelt' });
  await sieg(p, '2 zerstritten', { party: 'kael,brann,cassian,lyra', chap: 3 }, { kael: 'jubelt', brann: 'weg', cassian: 'steht', lyra: 'weg' });
  await sieg(p, '3 treu und Nox', { party: 'kael,brann,wolf,lyra', chap: 3, bond: { lyra: 3 } }, { kael: 'nox', brann: 'weg', lyra: 'treu' });
  await sieg(p, '4 ohne Siegel', { party: 'kael,brann,wolf,lyra', chap: 4, seal: false, bond: { lyra: 3 } }, { kael: 'nox', brann: 'steht', lyra: 'treu' });
  soll(!p.fehler.length, 'Fehler: ' + [...new Set(p.fehler)].join('\n')); await p.zu();
}
async function nox() {
  const p = await seite(PC);
  const n = await sieg(p, '5 Kaela und Nox', { party: 'kael,lyra,wolf,serana', fem: 1 }, { kael: 'nox', lyra: 'jubelt', serana: 'jubelt' });
  soll(n.wolf.back === 1 && n.wolf.x < n.kael.x && n.kael.x - n.wolf.x < 37, 'Nox steht vor Kaela und sieht sie an: ' + JSON.stringify(n.wolf));
  await sieg(p, '6 nur Kael und Nox', { party: 'kael,wolf' }, { kael: 'nox' });
  await sieg(p, '7 Nox als Werwolf', { party: 'kael,wolf,hasel,levin', vor: "B.pa[1].wolfG=1" }, { kael: 'jubelt', hasel: 'jubelt', levin: 'jubelt' });
  await sieg(p, '8 Kael verwandelt', { party: 'kael,wolf,ivette,morla', vor: "B.pa[0].wolfG=1" }, { kael: '' });
  soll(!p.fehler.length, 'Fehler: ' + [...new Set(p.fehler)].join('\n')); await p.zu();
}
async function handy() {
  const p = await seite(HANDY);
  await sieg(p, '9 Handy alle treu', { party: 'kael,sigrun,cassian,tarek', chap: 3, bond: { cassian: 4, sigrun: 3, tarek: 3 } }, { sigrun: 'treu', cassian: 'treu', tarek: 'treu' });
  await sieg(p, '10 Handy zerstritten', { party: 'kael,serana,ivette,hasel', chap: 3 }, { serana: 'weg', ivette: 'weg', hasel: 'weg' });
  await sieg(p, '11 Kael liegt am Boden', { party: 'kael,wolf,lyra,brann', vor: 'B.pa[0].hp=0' }, { lyra: 'steht', brann: 'steht' });
  const a = await sieg(p, '12 ohne Kael', { party: 'brann,cassian', vor: 'S.tt=1' }, { brann: '', cassian: '' }); soll(!a.brann.pose, 'ohne Kael bleibt der alte Jubel');
  await p.ev('delete S.tt;0'); soll(!p.fehler.length, 'Fehler: ' + [...new Set(p.fehler)].join('\n')); await p.zu();
}
// Ein echter Kampf bis zum Ende, mit dem alten Spielstand und schnellem Tempo
async function echt() {
  const p = await seite(PC, 2);
  await p.ev("stack.length=0;UI.innerHTML='';busy=true;window.__sp=new Set();{const alt=drawBattle;drawBattle=()=>{if(B&&B.si)for(const m of B.pa)__sp.add(m.id+':'+(m.sp||m.pose||'-'));return alt()}}chooseCmd=async()=>({type:'atk',t:aliveEn()[0]});for(const m of S.party){m.lv=30;m.hp=stats(m).mhp}window.__e=0;battle(['ratte','ratte'],{safe:1}).then(r=>window.__e=r).catch(e=>{window.__e='x';console.error(e.stack)});0");
  await p.page.waitForFunction(() => window.__e, null, { timeout: 40000 }).catch(() => {});
  soll(await p.ev('__e') === 'win', 'echter Kampf: ' + await p.ev('__e')); const s = await p.ev("[...__sp].join(' ')"); soll(/kael:(jubelt|nox|still)/.test(s), 'echter Kampf ohne Feier: ' + s);
  soll(await p.ev("!B&&S.party.every(m=>!('sp' in m)&&!('pose' in m)&&!('ox' in m)&&!('back' in m))"), 'echter Kampf: nicht aufgeräumt');
  await p.page.waitForTimeout(400); soll(await p.ev("mode==='walk'"), 'danach geht es auf der Karte weiter'); soll(!p.fehler.length, 'Fehler: ' + [...new Set(p.fehler)].join('\n')); await p.zu();
}
await Promise.all([stimmungen(), nox(), handy(), echt()]);
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler, ${gut} in Ordnung` : `Alles in Ordnung (${gut} geprüft)`); process.exit(schlecht ? 1 : 0);
