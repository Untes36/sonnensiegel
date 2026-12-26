// Test für die verbotenen Waffen: Truhen, Verzeichnis, Flüche, Schmiede, Bilder
// Aufruf (im Ordner tests):  node verboten-test.mjs   (Bilder landen in tests/ergebnis)
// Nimmt den alten Spielstand stand-kap3.json: Deutsch mit Kael, Englisch mit Kaela am Handy.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis'); fs.mkdirSync(OUT, { recursive: true });
const STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  r.end(f.endsWith('.js') ? haken(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const fehler = []; let n = 0;
const soll = (ok, t) => { n++; if (!ok) fehler.push(t); console.log(ok ? 'ok  ' : 'FEHLER', t); };

await Promise.all([['de', 0, { width: 1000, height: 800 }], ['en', 1, { width: 390, height: 844 }]].map(async ([lang, fem, viewport]) => {
  const o = JSON.parse(STAND); if (fem) { o.fem = 1; o.party.find(m => m.id === 'kael').n = 'Kaela'; }
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => {
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 0, kh: 0 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, JSON.stringify(o)]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c), J = c => ev(`JSON.stringify(${c})`).then(JSON.parse);
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => m.type() === 'error' && fehler.push(lang + ' Konsole: ' + m.text().slice(0, 300)));
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `verboten-${name}-${lang}.png`) });
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await sleep(700);
  for (const t of ['ArrowDown', 'Enter']) { await page.keyboard.press(t); await sleep(250); }
  for (let i = 0; i < 40 && !(await ev("mode==='walk'&&!!S")); i++) await sleep(200);
  soll(await ev("mode==='walk'&&!!S"), lang + ': alter Spielstand lädt');
  await ev("stack.length=0;UI.innerHTML='';busy=false;0");
  const alleIds = await J('Object.keys(VW)');

  // Fundorte: frei, erreichbar, von nichts anderem belegt und kein Durchgang wird versperrt
  const orte = await J(`(()=>{const map=S.map,fl=S.flags,ch=S.chap,r=[];for(const id in VW){const V=VW[id],m=MAPS[V.map],w=m.rows[0].length,h=m.rows.length;S.map=V.map;
    const frei=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&!SOLID.has(tileAt(m,x,y));let doppelt='',da=0;
    for(const F of[fl,{},{...fl,ch3:1,klamm:1,stein:1,vwBuch:1,archiv:1,koloss:1}])for(const c of[2,3,4]){S.flags=F;S.chap=c;const l=ents().filter(e=>e.x===V.x&&e.y===V.y);if(l.some(e=>e.id==='vw_'+id))da++;if(l.length>1)doppelt+=l.map(e=>e.id)+' '}
    S.flags=fl;S.chap=1;const kap1=ents().some(e=>e.id==='vw_'+id);S.chap=ch;
    const ex=(m.exits||[])[0],bau=zu=>{const s=new Set([ex.x+','+ex.y]),q=[[ex.x,ex.y]];while(q.length){const[a,b]=q.pop();for(const[c,d]of[[a+1,b],[a-1,b],[a,b+1],[a,b-1]])if(frei(c,d)&&!(zu&&c===V.x&&d===V.y)&&!s.has(c+','+d)){s.add(c+','+d);q.push([c,d])}}return s};
    const ohne=bau(0),mit=bau(1);r.push({id,boden:frei(V.x,V.y),da,doppelt,kap1,erreichbar:ohne.has(V.x+','+V.y),sperrt:ohne.size-mit.size-1})}
    S.map=map;return r})()`);
  for (const r of orte) soll(r.boden && r.da === 9 && !r.doppelt && !r.kap1 && r.erreichbar && r.sperrt === 0, `${lang}: Truhe ${r.id} steht frei ${JSON.stringify(r)}`);

  // Eine Truhe wirklich öffnen: hingehen, ansprechen, Ketten lösen, anlegen
  const klick = async (max = 60) => { for (let i = 0; i < max; i++) { if (await ev('window.__f===1')) return true; await page.keyboard.press('Enter'); await sleep(170); } return false; };
  await ev(`S.map='archiv';placePlayer(2,4);S.dir=3;0`); await sleep(500); await bild('truhe');
  await ev(`window.__f=0;window.__txt=[];(async()=>{await interact();window.__f=1})().catch(e=>{window.__f=String(e.stack)});0`);
  soll(await klick(), lang + ': Truhe lässt sich öffnen ' + await ev('window.__f'));
  soll(await ev(`S.flags.vw_zwietracht===1&&S.party[0].eq.w==='zwietracht'&&S.flags.vwA_zwietracht===1`), lang + ': Waffe gefunden und angelegt');
  soll(!(await ev(`ents().some(e=>e.id==='vw_zwietracht')`)), lang + ': Truhe ist danach weg');
  await ev(`placePlayer(12,2);S.dir=0;window.__f=0;(async()=>{await interact();window.__f=1})();0`);
  for (let i = 0; i < 30 && !(await ev(`!!UI.querySelector('h3')`)); i++) { await page.keyboard.press('Enter'); await sleep(200); }
  await sleep(300); await bild('verzeichnis');
  const reg = await ev('UI.textContent'); soll(/1\/10/.test(reg), lang + ': Verzeichnis zeigt 1/10'); if (lang === 'en') soll(!/[äöüß]|Kapitel|Fluch/.test(reg), 'en: Verzeichnis übersetzt: ' + reg.slice(0, 120));
  soll(await klick(20), lang + ': Verzeichnis schließt');
  const ziel = await ev(`JSON.stringify(goalTeile().side.filter(x=>x.k==='vw').map(x=>[gT(x.t),x.z]))`); soll(/vw_/.test(ziel), lang + ': Nebenziel ' + ziel); if (lang === 'en') soll(!/[äöüß]|Waffen/.test(ziel), 'en: Nebenziel übersetzt');

  // Alte Welt am Lagerfeuer
  await ev(`window.__f=0;(async()=>{await campTalk();window.__f=1})();0`); await sleep(500);
  soll(/Niemand setzt sich|Nobody sits/.test(await ev('UI.textContent')), lang + ': mit Zwietracht bleibt Kael am Feuer allein'); await klick(10);

  // Werte wachsen mit dem Kapitel, Schmiede lehnt ab, Zufallsfunde enthalten sie nicht
  soll(await ev(`(()=>{const c=S.chap,r=[2,3,4].map(k=>{S.chap=k;return EQ.blutzoll.atk+','+EQ.siebenauge.mag});S.chap=c;return r.join()})()`) === '30,30,46,46,62,62', lang + ': Stärke wächst mit dem Kapitel');
  soll(await ev(`Object.keys(VW).every(id=>upMax(S.party[0],id)===0&&RZ_NO.has(id)&&!EQ[id].p&&!EQ[id].drop)`), lang + ': weder Schmiede noch Laden noch Zufall');
  soll(await ev(`Object.keys(VW).every(id=>EQ[id].v.t==='kralle'||smWaffe(EQ[id].v).length>60)&&['blutzoll','zwietracht'].every(id=>smWaffe(SENSE[id].v).length>60)`), lang + ': jede Waffe hat ein Bild');
  if (lang === 'en') for (const t of await J(`(()=>{const l=[];for(const id in VW){const V=VW[id];l.push(EQ[id].n,V.d[0],V.ort[0],V.zettel[0]);for(const z of[V.szene,V.szeneH,V.szeneT])for(const r of z||[])l.push(r[1])}return l.filter(t=>gT(t)===t||/[äöüß]/.test(gT(t)))})()`)) soll(false, 'en: fehlt „' + t + '“');

  // Ausrüstungsmenü mit Fluchzeile
  await ev(`S.gear.blutzoll=1;S.party[0].eq.w='blutzoll';equipMember(S.party[0]);0`); await sleep(500); await bild('ausruesten');
  soll(/☠/.test(await ev('UI.textContent')), lang + ': Fluch steht im Ausrüstungsmenü');
  await ev("stack.length=0;UI.innerHTML='';busy=false;0");

  // Kampf mit jedem Fluch
  await ev(`window.__r=Math.random;bossIntro=async()=>{};S.flags.planTipp=1;chooseCmd=()=>new Promise(()=>{});busy=true;battle(['golem','skelett'],{safe:1});0`);
  for (let i = 0; i < 60 && !(await ev('!!B&&B.pa.length>0')); i++) await sleep(200); await sleep(1200);
  const paar = { gold: ['serana', 'galgengold'], blut: ['kael', 'blutzoll'], leben: ['cassian', 'meineid'], heil: ['lyra', 'totenlilie'], freund: ['brann', 'witwenmacher'], blick: ['morla', 'siebenauge'], zwist: ['kael', 'zwietracht'], wild: ['wolf', 'kettenbiss'], schlaf: ['ivette', 'schlafmohn'], offen: ['sigrun', 'letzterbefehl'] };
  soll(Object.keys(paar).length === alleIds.length, lang + ': jeder Fluch wird geprüft');
  const neu = (art, extra = '') => ev(`(()=>{const[q,w]=${JSON.stringify(paar[art])};B.pa=[q,...['brann','lyra','kael'].filter(k=>k!==q)].slice(0,3).map(k=>mkMember(k,18));if(S.fem)for(const m of B.pa)if(m.id==='kael')m.n='Kaela';B.pa[0].eq.w=w;for(const m of B.pa){m.st=stats(m);m.hp=m.st.mhp;m.mp=m.st.mmp}for(const e of B.en){e.hp=e.mhp=99999;e.sts=null;e.buf=null}${extra};return 0})()`);
  const tu = async c => { await ev(`window.__f=0;(async()=>{${c};window.__f=1})().catch(e=>{window.__f=String(e.stack)});0`); for (let i = 0; i < 120 && !(await ev('window.__f')); i++) await sleep(80); const f = await ev('window.__f'); if (f !== 1) fehler.push(lang + ' ' + c + ': ' + f); };
  const lp = () => J('B.pa.map(m=>m.hp/m.st.mhp)');
  await neu('blut'); await sleep(300); await bild('kampf-blutzoll'); await tu(`await doCmd(B.pa[0],{type:'atk',t:B.en[0]})`); soll(Math.abs((await lp())[0] - .92) < .01, lang + ': Blutzoll kostet 8 %');
  await neu('blut', 'B.pa[0].hp=1'); await tu(`await doCmd(B.pa[0],{type:'atk',t:B.en[0]})`); soll(await ev('B.pa[0].hp') === 1, lang + ': Blutzoll tötet nicht');
  await neu('gold', 'S.gold=100'); await tu(`await doCmd(B.pa[0],{type:'atk',t:B.en[0]})`); soll(await ev('S.gold') === 64, lang + ': Galgengold kostet Gold');
  await neu('gold', 'S.gold=5'); await tu(`await doCmd(B.pa[0],{type:'atk',t:B.en[0]})`); soll(await ev('S.gold') === 0 && (await lp())[0] < .93, lang + ': ohne Gold kostet es Leben');
  await neu('leben'); soll(await ev(`(()=>{const m=B.pa[0],a=m.st.mhp;return Math.abs(a/stats({...m,eq:{...m.eq,w:'ritterlanze'}}).mhp-.65)<.01})()`), lang + ': Meineid nimmt ein Drittel der LP');
  await neu('offen'); soll(await ev(`(()=>{const m=B.pa[0];return Math.abs(m.st.def/stats({...m,eq:{...m.eq,w:'langschwert'}}).def-.5)<.05})()`), lang + ': Letzter Befehl halbiert die Abwehr');
  await neu('heil', 'S.items.trank=9;for(const m of B.pa)m.hp=1'); await tu(`await doCmd(B.pa[0],{type:'it',k:'trank',t:B.pa[0]});await doCmd(B.pa[0],{type:'it',k:'trank',t:B.pa[1]})`);
  { const h = await J('B.pa.map(m=>m.hp)'); soll(h[0] > 1 && h[0] < h[1] / 2, `${lang}: Totenlilie, Trank heilt ${h[0] - 1} statt ${h[1] - 1}`); }
  await neu('freund', 'Math.random=()=>.1'); await tu(`await doCmd(B.pa[0],{type:'atk',t:B.en[0]})`); soll((await lp()).slice(1).some(k => Math.abs(k - .88) < .01), lang + ': Witwenmacher trifft einen Freund');
  await ev('Math.random=window.__r;0'); await neu('wild'); await tu(`Math.random=()=>.1;await doCmd(B.pa[0],{type:'sk',k:'heulen'})`); soll(await ev('B.en.some(e=>e.hp<99999)'), lang + ': Nox greift von allein an');
  await ev('Math.random=window.__r;0'); await neu('blick'); { const t = await ev(`(()=>{let n=0;for(let i=0;i<600;i++)if(vwZiel(alivePa())===B.pa[0])n++;return n/600})()`); soll(t > .65 && t < .82, `${lang}: Siebenauge zieht ${Math.round(t * 100)} % der Angriffe an`); }
  await neu('schlaf'); await tu(`Math.random=()=>.1;await roundEnd()`); soll(await ev('!!(B.pa[0].sts&&B.pa[0].sts.schlaf)&&!(B.pa[1].sts&&B.pa[1].sts.schlaf)'), lang + ': Schlafmohn schläfert ein');
  await tu(`Math.random=()=>.9;await roundEnd()`); soll(!(await ev('!!(B.pa[0].sts&&B.pa[0].sts.schlaf)')), lang + ': sie wacht nach einer Runde auf');
  await neu('zwist', 'Math.random=()=>.5'); soll(await ev(`(()=>{const b=B.pa[1],t=B.en[0],mit=phys(b,t,1).d;B.pa[0].eq.w='langschwert';const ohne=phys(b,t,1).d;return Math.abs(mit/ohne-.9)<.03})()`), lang + ': Zwietracht schwächt die Gefährten um 10 %');
  await ev('Math.random=window.__r;0');
  // Alle Waffen im Bild
  for (const [i, l] of [['kael:blutzoll', 'cassian:meineid', 'lyra:totenlilie', 'brann:witwenmacher'], ['serana:galgengold', 'morla:siebenauge', 'ivette:schlafmohn', 'kael:zwietracht'], ['sigrun:letzterbefehl', 'wolf:kettenbiss', 'hasel:siebenauge', 'tarek:letzterbefehl']].entries()) {
    await ev(`B.pa=${JSON.stringify(l)}.map(z=>{const[k,w]=z.split(':'),m=mkMember(k,18);if(S.fem&&k==='kael')m.n='Kaela';m.eq.w=w;m.st=stats(m);m.hp=m.st.mhp;m.mp=m.st.mmp;return m});updPanel();0`); await sleep(700); await bild('alle' + (i + 1));
  }
  await ctx.close();
}));
await browser.close(); server.close();
console.log(fehler.length ? `\n${fehler.length} Fehler:\n` + fehler.join('\n') : `\nAlle ${n} Prüfungen bestanden.`); process.exit(fehler.length ? 1 : 0);
