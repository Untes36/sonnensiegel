// Test für die Gebietsgegner (js/gebietsgegner.js, js/gebietsbilder.js): alter Spielstand, Auftauchen je Gebiet, Zeichnung, alle Fähigkeiten, Texte, Monsterbuch
// Aufruf (im Ordner tests):  node gebietsgegner-test.mjs   (etwa 1 Minute)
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

  // Schritte in jedem Gebiet: Das eigene Wesen greift an, und nur dort (Kämpfe werden nur mitgeschrieben)
  await ev(`stack.length=0;UI.innerHTML='';busy=true;save=()=>{};window.__b=[];window.__battle=battle;battle=async ids=>{__b.push(ids);return'win'};trig=async()=>false;nwNacht=async()=>false;for(const f of['riderAmbush','inqAmbush','nwTagKampf','firstNight','say','toast','hoehleExit'])try{eval(f+'=async()=>{}')}catch(e){}delete S.flags.endB;S.flags.nacht1=1;0`);
  const orte = await ev('Object.keys(GG_ORT)'), ids = await ev('Object.keys(GG_AUF)');
  soll(ids.length === 14 && ids.every(id => id), `${lang}: ${ids.length} Wesen in ${orte.length} Gebieten`);
  for (const o of orte) {
    const [n, eigen, fremd] = await ev(`(async()=>{__b.length=0;const wer=new Set(GG_ORT.${o}.flat().filter(i=>GG_AUF[i]));S.map='${o}';MAPS.${o}.exits=[];S.x=8;S.y=9;const dom='${o}'==='dom';if(dom){S.flags.endB=1;S.flags.route=1}for(let i=0;i<900;i++){S.clk=50;S.steps=20;await onStep()}if(dom){delete S.flags.endB;delete S.flags.route}return[__b.length,__b.filter(b=>b.some(i=>wer.has(i))).length/__b.length,__b.filter(b=>b.some(i=>GG_AUF[i]&&!wer.has(i))).length]})()`);
    soll(n > 20 && eigen > .1 && eigen < .5 && !fremd, `${lang}: ${o}: ${Math.round(eigen * 100)} % der Kämpfe mit dem eigenen Wesen`);
  }
  await ev('battle=__battle;0');

  // Zeichnung: jede Haltung hat ein Bild, nichts stößt oben an, zu zweit und zu dritt steht alles im Bild
  const bild = await ev(`(()=>{const l=[];for(const id of Object.keys(GG_AUF)){for(const pose of['idle','strike','cast','hurt','run'])for(const fr of[0,1])if(hdBuild({...LK[id],pose,eye:'open',fr,sw:fr}).length<300)l.push(id+' '+pose);
    for(const n of[1,2,3])for(let i=0;i<n;i++){const e=mkEnemy(id,i,n),k=gbKasten(e.lk);if(n===1)mittig(e);if(e.x+k.x*e.s<-14||e.y+k.y*e.s<-4)l.push(id+' '+(i+1)+'/'+n+' ragt hinaus '+Math.round(e.x+k.x*e.s)+','+Math.round(e.y+k.y*e.s))}}return l})()`);
  soll(!bild.length, `${lang}: alle Haltungen gezeichnet und im Bild ${bild.slice(0, 6).join(' | ')}`);

  // Jede Fähigkeit einmal im echten Kampf, Meldungen mitschreiben
  await ev(`S.map='pass';S.clk=50;S.flags.planTipp=1;window.__m=[];note=(a=>t=>{__m.push(gT(t));return a(t)})(note);bmsg=(a=>(t,ms)=>{__m.push(gT(t));return a(t,ms)})(bmsg);enemyTurn=async()=>{};chooseCmd=()=>new Promise(()=>{});for(const m of S.party){m.hp=stats(m).mhp;m.mp=50}battle(['eisgeist'],{}).catch(e=>console.error(e.stack));0`);
  await page.waitForFunction(() => window.__ev('!!B&&B.en.length===1&&B.pa.length>0&&__m.length>0')); await w(1200);
  soll(await ev(`__m.some(t=>t===gT(GG_AUF.eisgeist[0]))`), `${lang}: eigener Satz zum Kampfbeginn`);
  for (const id of ids) {
    const erg = await ev(`(async()=>{const r=[];S.map=Object.keys(GG_ORT).find(k=>GG_ORT[k][0][0]==='${id}');for(const f of FAEH['${id}']){let ok=0,d=0;for(let i=0;i<12&&!ok;i++){B.en=[mkEnemy('${id}',0,2)];const e=B.en[0];e.hp=Math.round(e.mhp/3);for(const m of B.pa){m.hp=m.st.mhp;delete m.sts;m.mp=30;m.buf=f.weg?{atk:3}:undefined;if(!m.buf)delete m.buf}
      const bild=()=>JSON.stringify([B.pa.map(m=>[m.hp,m.mp,m.sts,m.buf]),B.en.map(q=>[q.id,q.hp,q.buf])]),vor=bild();await fMach(e,f,B.pa[0]);ok=bild()!==vor;d=Math.max(...B.pa.map(m=>1-m.hp/m.st.mhp))}
      if(f.v)__m.push(gT(eName(B.en[0])+' '+f.v[0]));r.push([f.n[0],ok,d])}return r})()`);
    const aus = erg.filter(([, ok, d]) => !ok || d > .85); soll(!aus.length, `${lang}: ${id}: ${erg.length} Fähigkeiten wirken, größter Verlust ${Math.round(Math.max(...erg.map(e => e[2])) * 100)} % ${aus.map(a => a[0]).join(', ')}`);
  }
  const alle = await ev(`[...__m,...Object.keys(GG_AUF).flatMap(i=>[EN[i].n,...EN[i].lines,...LORE[i],GG_AUF[i][0],...FAEH[i].map(f=>f.n[0])])].map(gT)`);
  const rest = lang === 'en' ? alle.filter(t => /[äöüßÄÖÜ„]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|auf|für|von|Ein|Der|Das|Sie|Es)\b/.test(t)) : [];
  soll(!rest.length, `${lang}: ${alle.length} Texte${rest.length ? ', noch deutsch: ' + rest.slice(0, 6).join(' | ') : ' in Ordnung'}`);
  // Monsterbuch
  await ev(`B=null;mode='walk';stack.length=0;UI.innerHTML='';for(const i of Object.keys(GG_AUF)){bes(i).s=1;bes(i).k=1}mbSeite(Object.keys(GG_AUF),4);0`); await w(400);
  const buch = await page.locator('.panel.mb').innerText(); soll(buch.includes(lang === 'en' ? 'Bog Witch' : 'Moorhexe'), `${lang}: Monsterbuch zeigt die Moorhexe`);
  soll(!fehler.length, `${lang}: keine Fehler im Spiel ${[...new Set(fehler)].slice(0, 3).join('\n')}`);
  await ctx.close();
}
await Promise.all(['de', 'en'].map(lauf));
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
