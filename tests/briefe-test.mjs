// Test für die Post im Lager (js/briefe.js)
// Aufruf (im Ordner tests):  node briefe-test.mjs   (Bilder landen in tests/ergebnis/briefe)
// Schneller: beide Sprachen getrennt und gleichzeitig, mit de oder en dahinter
// Prüft: alter Spielstand, Zustellen und Abstände, Lagerfeuer, Lesen mit und ohne Siegel, Beilagen, alle Bedingungen, Übersetzung, Platz auf dem Bildschirm
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'briefe'); fs.mkdirSync(OUT, { recursive: true });
const M = 'window.claude?.hot?.ready', haken = t => { const i = t.lastIndexOf(M); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p); if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); r.end(f.endsWith('.js') ? haken(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'), sleep = ms => new Promise(r => setTimeout(r, ms));
const fehler = []; let n = 0; const soll = (ok, t) => { n++; if (!ok) fehler.push(t); console.log(ok ? 'ok  ' : 'FEHLER', t); };

for (const [lang, viewport] of [['de', { width: 1100, height: 820 }], ['en', { width: 390, height: 844 }]].filter(l => !process.argv[2] || l[0] === process.argv[2])) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: lang === 'en', serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => {
    if (localStorage.getItem('sonnensiegel-v1')) return;
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, STAND]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fehler.push(lang + ': ' + m.text().slice(0, 300)); });
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `${name}-${lang}.png`) });
  const taste = async (k, ms = 200) => { await page.keyboard.press(k); await sleep(ms); };
  const frei = "mode==='walk'&&!busy&&!stack.length&&fade<.05";
  const warte = async c => { for (let i = 0; i < 90; i++) { if (await ev(c)) return true; await sleep(100); } return false; };
  let texte = [];
  const durch = async (bis) => { for (let i = 0; i < 160 && !await ev(frei); i++) { const t = await ev('UI.textContent'); if (t && texte.at(-1) !== t) texte.push(t); if (bis && await ev(bis)) return true; if (await ev('stack.length>0')) await taste('Enter', 120); else await sleep(80); } return ev(frei); };
  const T = (d, e) => lang === 'de' ? d : e, lauf = c => ev(`(()=>{run(async()=>{${c}});return 1})()`);
  const laden = async () => { await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await warte("mode==='title'&&stack.length>0"); await taste('ArrowDown'); await taste('Enter', 700); return durch(); };
  const wahl = "!!UI.querySelector('.choice')", nimm = async t => { await warte(wahl); const l = await ev("[...UI.querySelectorAll('.choice button')].map(e=>e.textContent.trim())"), i = l.indexOf(t); if (i < 0) return false; for (let k = 0; k < i; k++) await taste('ArrowDown', 110); await taste('Enter', 300); return true; };

  // Alter Spielstand: kennt keine Post, bekommt höchstens drei Briefe auf einmal, danach mit Abstand
  soll(await laden() && await ev('!S.post'), lang + ': alter Spielstand ohne Post lädt');
  await ev("(()=>{S.map='feld';placePlayer(5,6);S.dir=1;S.clk=60;S.chap=2;S.seal=true;S.bw=40;S.flags={intro:1,feld:1,riss22:1,hirte:1,ch2:1,bes_dorf:1,maraBrot:1,jostFrei:1,bericht1:1,boot:2,gesaV:2};S.memo=['brief'];S.away=undefined;S.party=S.party.filter(m=>m.id==='kael');for(const i of['lyra','brann','wolf'])S.party.push(mkMember(i,8));S.lager={st:2,da:{lyra:1,brann:1},tro:{hirte:1},g:{},neu:{st:2,z:['lyra','brann'],t:1}};return 1})()");
  soll(await ev('brPost()') === 3 && await ev('brPost()') === 0, lang + ': beim ersten Mal drei Briefe, danach erst einmal keiner');
  await ev('S.bw+=BR_PAUSE;0'); soll(await ev('brPost()') === 1, lang + ': nach ein paar Kämpfen der nächste');
  await ev("S.flags.kreisHilfe=1;S.post.z=S.bw;brPost();0"); const t0 = await ev('S.post.t.hedda'); soll(t0 === await ev('S.bw'), lang + ': neue Tat wird gemerkt');
  soll(await ev("(()=>{const p=S.post,d=[...p.da];for(let i=0;i<BR_NACH-1;i++){S.bw++;p.z=-99;brPost()}const zu=!p.da.includes('hedda');for(let i=0;i<20;i++){S.bw++;p.z=-99;brPost()}const da=p.da.includes('hedda');p.da=d;return zu&&da})()"), lang + ': ihr Brief kommt später, nicht sofort');
  soll(await ev("(()=>{S.auR=1;const a=brNeu().length,b=brPost();delete S.auR;return a===0&&b===0})()"), lang + ': in Rückblenden kommt nichts');

  // Lagerfeuer nennt die Post, der Kasten steht im Lager
  await ev("S.post.da=['mara','ole','gesa'];S.post.g={};S.post.z=S.bw;0"); await lauf('await campfire()'); await sleep(300); await bild('lagerfeuer');
  soll(await nimm(T('Ins eigene Lager (Post!)', 'Go to our camp (mail!)')), lang + ': Lagerfeuer weist auf Post hin'); await durch();
  soll(await ev("S.map==='rastplatz'&&ents().some(e=>e.id==='lgpost'&&e.v===1)"), lang + ': Kasten mit Post steht im Lager');
  await sleep(1700); await bild('kasten-voll');
  await ev("(()=>{placePlayer(12,15);S.dir=1;return 1})()");

  // Mit Siegel lesen: Mara klar, Ole unlesbar bis auf ein paar Wörter
  const tee = await ev('S.items.tee||0'); texte = []; await page.keyboard.down('ArrowLeft'); await sleep(150); await page.keyboard.up('ArrowLeft'); await sleep(250); await taste('Enter', 300);
  soll(await durch("!!UI.querySelector('.brb')"), lang + ': Brief öffnet sich'); await sleep(350); await bild('mara');
  soll(texte.join(' ').includes(T('KAEL. LAGER.', 'KAEL. CAMP.')) && texte.join(' ').includes(T('Hosenbein', 'trouser leg')), lang + ': erste Szene am Kasten');
  soll((await ev('UI.textContent')).includes(T('Glöckchen', 'little bell')), lang + ': Maras Brief ist lesbar');
  await durch(wahl); soll(await nimm(T('Den nächsten Brief lesen', 'Read the next letter')), lang + ': nächster Brief'); await durch("!!UI.querySelector('.brb')"); await sleep(350); await bild('ole-siegel');
  const k1 = await ev('UI.textContent'); soll(k1.includes(T('Möwen', 'seagulls')) && !k1.includes(T('geklaut', 'stealing')) && !k1.includes(T('Der alte Fischer', 'The old fisherman')) && !k1.includes('Tilda'), lang + ': Oles Brief ist mit Siegel unlesbar, einzelne Wörter bleiben');
  await durch(wahl); await nimm(T('Den nächsten Brief lesen', 'Read the next letter')); await durch();
  soll(await ev('S.items.tee||0') === tee + 2, lang + ': Gesas Tee liegt im Beutel'); soll(await ev("brNeu().length===0&&ents().some(e=>e.id==='lgpost'&&e.v===0)"), lang + ': Kasten ist danach leer');
  await sleep(400); await bild('kasten-leer');
  // Alte Briefe: Liste, keine doppelte Beilage
  await lauf('await brKasten()'); await nimm(T('Alte Briefe lesen', 'Read old letters')); await sleep(300); await bild('liste');
  const li = await ev("[...UI.querySelectorAll('.brl button')].map(b=>b.textContent)"); soll(li.length === 4 && li[0] === T('Unlesbarer Brief', 'Unreadable letter') && li[2] === 'Mara', lang + ': Liste zeigt die alten Briefe ' + li.join(' | '));
  await taste('Enter', 300); await taste('Enter', 300); for (let i = 0; i < 6 && !await ev("!!UI.querySelector('.brl')"); i++) await taste('Enter', 250); await taste('Escape', 300); await durch(); soll(await ev('S.items.tee||0') === tee + 2, lang + ': Beilage gibt es nur einmal');

  // Speichern und laden, dann ohne Siegel: alte Schattenbriefe sind wieder offen
  await ev('save();0'); soll(await laden() && await ev("S.post.da.length===3&&S.map==='rastplatz'"), lang + ': Post übersteht Speichern und Laden');
  await ev("(()=>{S.seal=false;S.chap=4;Object.assign(S.flags,{endB:1,route:1});placePlayer(12,15);return 1})()");
  soll(await ev("brNeu().join()") === 'ole,gesa', lang + ': ohne Siegel sind die unlesbaren Briefe wieder neu');
  texte = []; await lauf('await brKasten()'); await durch("!!UI.querySelector('.brb')"); await sleep(350); await bild('ole-frei');
  soll(texte.join(' ').includes(T('kriechen nicht mehr', 'stopped crawling')) && (await ev('UI.textContent')).includes('Tilda'), lang + ': jetzt lesbar'); await durch(wahl); await nimm(T('Den nächsten Brief lesen', 'Read the next letter')); await durch();
  soll(await ev('S.items.tee||0') === tee + 2 && await ev('S.post.g.gesa===3&&!brNeu().length'), lang + ': gelesen, ohne zweite Beilage');
  soll(await ev("(()=>{const f=S.flags,p=S.post;S.bw+=30;const a=[];for(let i=0;i<60;i++){S.bw+=5;brPost()}return p.da.includes('orden2')&&!p.da.some(i=>BRF[i].siegel&&i!=='mara')})()"), lang + ': ohne Siegel kommt keine Ordenspost mehr, nur die Kündigung');

  // Jede Bedingung lässt sich erfüllen
  const nie = await ev(`(()=>{const S0=S,aus=[];const Z={mattis1:s=>Object.assign(s.flags,{auEnde:1,auG1:9,auG1w:1}),mattis2:s=>Object.assign(s.flags,{auEnde:1,auG1:9,auG1w:2}),orden1:s=>s.bw=9,orden2:s=>{s.seal=false;s.flags.route=1},mara:s=>{s.flags.maraBrot=1;s.flags.hirte=1},junge1:s=>s.flags.hirte=1,junge2:s=>{s.seal=false;s.flags.route=1;s.post={da:['junge1'],g:{},t:{}}},jost:s=>s.flags.jostFrei=1,rudger:s=>s.flags.jostOrden=1,siedler:s=>{s.flags.bericht1=1;s.flags.bes_dorf=1},kanzlei:s=>s.flags.bericht1=2,boot1:s=>s.flags.boot=1,ole:s=>s.flags.boot=2,emmHenker:s=>{s.flags.desert=1;s.flags.fq_o2=3},emmerich:s=>s.flags.ab_emm=1,baecker:s=>s.flags.ab_emm=2,gesa:s=>s.flags.gesaV=2,lotte:s=>s.flags.gesaV=1,lind:s=>s.flags.fam=1,marit:s=>s.flags.fam=3,hedda:s=>s.flags.kreisHilfe=1,garten:s=>s.flags.kreisVerrat=1,faehr:s=>s.flags.kg_kgfaehr=3,lambert:s=>s.flags.kg_kgghul=3,adele:s=>s.flags.kg_kgwurm=3,rosalie:s=>s.flags.kg_kgsack=3,hirsch:s=>s.flags.kg_kghirsch=3,swantje:s=>s.flags.kg_kgjaegerin=3,
    rieke:s=>{s.flags.ow_w1=9;s.flags.owg_w1=1},ortwin:s=>{s.flags.ow_w1=9;s.flags.owg_w1=2},fischer:s=>{s.flags.ow_m1=9;s.flags.owg_m1=1},enno:s=>{s.flags.ow_m2=9;s.flags.owg_m2=2},ottilie:s=>{s.flags.ow_a2=9;s.flags.owg_a2=1},hartwig:s=>{s.flags.ow_a2=9;s.flags.owg_a2=2},jobst:s=>{s.flags.ow_a3=9;s.flags.owg_a3=1},dorte:s=>s.flags.ab_dorte=1,gundel1:s=>s.flags.tvJunge=1,gundel2:s=>s.flags.tvJunge=2,oskar:s=>{s.flags.gw_cassian=1;s.flags.gk_cassian=9;s.party.push(mkMember('cassian',9))},pia1:s=>{s.flags.gw_ivette=1;s.flags.gk_ivette=9},pia2:s=>{s.flags.gw_ivette=2;s.flags.gk_ivette=9}};
    try{for(const id in BRF){S=newState();if(id!=='orden1'&&brGut(id))aus.push(id+' kommt ohne Tat');if(!Z[id]){aus.push(id+' ungeprüft');continue}Z[id](S);if(!brGut(id))aus.push(id+' kommt nie')}}finally{S=S0}return aus})()`);
  soll(!nie.length, lang + ': alle ' + await ev('Object.keys(BRF).length') + ' Briefe haben eine erreichbare Bedingung ' + nie.join(', '));
  // Übersetzt, Beilagen gültig, Sprecher bekannt
  const roh = await ev("Object.entries(BRF).flatMap(([id,b])=>[...[b.von,b.g,...b.t].filter(Boolean).map(z=>z.length===2&&z[1]?null:id),...[...(b.s||[]),...(b.o||[])].map(z=>(z.length===3||z.length===5&&typeof z[4]==='function')&&(z[0]===''||z[0]==='K'||BASE[z[0]])?null:id+' Sprecher '+z[0]),...Object.keys(b.gib||{}).map(k=>IT[k]||k==='gold'?null:id+' '+k)]).filter(Boolean)"); soll(!roh.length, lang + ': alles übersetzt ' + roh.join(', '));
  if (lang === 'en') { const de = await ev("Object.values(BRF).flatMap(b=>[...b.t,b.von,...(b.g?[b.g]:[]),...[...(b.s||[]),...(b.o||[])].map(z=>[z[1],z[2]])]).map(z=>[gT(z[0]),gG(z[1])]).filter(z=>z[0]!==z[1]).map(z=>z[0].slice(0,60))"); soll(!de.length, 'en: jeder Text erscheint auf Englisch ' + de.join(' | ')); }

  // Jeder Brief passt auf den Bildschirm oder lässt sich bis zum Ende blättern
  for (const siegel of [true, false]) {
    await ev(`S.seal=${siegel};0`); const weit = [];
    for (const id of await ev('Object.keys(BRF)')) { await lauf(`await brZeig('${id}')`); await sleep(230); const m = await ev("(()=>{const d=UI.querySelector('.brp'),b=d.querySelector('.brb');return[b.scrollWidth-b.clientWidth,d.scrollHeight-d.clientHeight]})()"); if (m[0] > 1) weit.push(id + ' zu breit'); if (m[1] > 4) weit.push(id + ' blättern'); if (['familie', 'lind', 'rieke', 'junge1', 'boot1', 'hirsch', 'adele', 'faehr'].includes(id)) await bild(`brief-${id}-${siegel ? 's' : 'o'}`); for (let i = 0; i < 6 && await ev("!!UI.querySelector('.brp')"); i++) await taste('Enter', 120); if (await ev("!!UI.querySelector('.brp')")) weit.push(id + ' geht nicht zu'); }
    soll(!weit.some(w => /breit|zu$/.test(w)), `${lang}: alle Briefe ${siegel ? 'mit' : 'ohne'} Siegel lassen sich lesen (${weit.join(', ') || 'keiner zu lang'})`);
  }
  soll(await ev('!newState().post'), lang + ': neues Spiel beginnt ohne Post');
  await ctx.close();
}
await browser.close(); server.close();
console.log(`\n${n} Prüfungen, ${fehler.length} Fehler`); fehler.forEach(f => console.log('FEHLER', f)); process.exit(fehler.length ? 1 : 0);
