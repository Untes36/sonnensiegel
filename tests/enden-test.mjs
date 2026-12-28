// Test für die Enden (js/enden.js)
// Aufruf (im Ordner tests):  node enden-test.mjs [de|en] [--nur=urteil]   (Bilder landen in tests/ergebnis/enden)
// Prüft mit echter Bedienung: letzte Szene hinter den Bergen, „Das Vergessen“, Endkarte mit Hinweisen, zurück zur letzten Entscheidung
// (auch nach dem Neuladen), dazu alle Tafeln je Ende in beiden Sprachen für Kael und Kaela
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'enden'); fs.mkdirSync(OUT, { recursive: true });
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
// So weit ist Kael am Ausgang der Höhle: Siegel ab, alle dabei
const HOEHLE = `S.seal=false;Object.assign(S.flags,{ch3:1,klamm:1,stein:1,hoehle:1,final:1,endB:1,tarek1:1,tarek2:1,tarekRede:1,cassian:1,cassianTreue:2,nyra:1});S.chap=4;S.memo=[...new Set([...S.memo,'brief'])];S.riss=Object.keys(RISS_K).slice(0,34);
  for(const id of ['wolf','cassian','ivette','tarek','sigrun','morla','serana','hasel','levin'])if(!has(id))S.party.push(mkMember(id,18));S.party=S.party.filter(m=>m.id!=='brann'&&m.id!=='lyra');S.lyraM=S.lyraM||mkMember('lyra',18);`;

const nur = (process.argv.find(a => a.startsWith('--nur=')) || '').slice(6);
for (const [lang, viewport] of [['de', { width: 1100, height: 820 }], ['en', { width: 390, height: 844 }]].filter(l => !process.argv[2] || l[0] === process.argv[2])) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: lang === 'en', serviceWorkers: 'block' });
  ctx.setDefaultTimeout(8000);
  await ctx.addInitScript(([l, s]) => {
    if (localStorage.getItem('sonnensiegel-v1') || localStorage.getItem('sonnensiegel-weiche')) return;
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, STAND]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fehler.push(lang + ': ' + m.text().slice(0, 300)); });
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `${name}-${lang}.png`) });
  const taste = async (k, ms = 120) => { await page.keyboard.press(k); await sleep(ms); };
  const FREI = "mode==='walk'&&!busy&&!stack.length&&fade<.05", WAHL = "!!document.querySelector('.choice')";
  const texte = [];
  // Weiterdrücken, bis das Spiel frei ist, eine Auswahl offen ist oder die Endkarte steht
  const durch = async () => { for (let i = 0; i < 900; i++) {
    if (await ev(WAHL)) return 'wahl'; if (await ev("mode==='end'&&!!document.querySelector('.card')")) return 'ende'; if (await ev(FREI)) { await sleep(150); if (await ev(FREI)) return 'frei'; }
    const t = await ev('UI.textContent'); if (t && texte.at(-1) !== t) texte.push(t);
    if (await ev('stack.length>0')) await taste('Enter', 60); else await sleep(80); } return 'zu lange'; };
  const waehle = async i => { await sleep(250); for (let k = 0; k < i; k++) await taste('ArrowDown', 80); await taste('Enter', 250); };
  const laden = async () => { await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); };
  const stell = async c => { await ev(`S=fixState(JSON.parse(${JSON.stringify(STAND)}));${c};UI.innerHTML='';stack.length=0;busy=false;pending=null;fade=0;mode='walk';placePlayer(S.x,S.y);0`); await sleep(400); };
  const rede = async id => { // neben die Figur stellen, hinsehen, ansprechen
    await ev(`(()=>{const e=ents().find(e=>e.id==='${id}');for(const[d,x,y]of[[0,0,-1],[1,-1,0],[2,1,0],[3,0,1]].map(([,x,y])=>[Object.values(DV).findIndex(v=>v[0]===-x&&v[1]===-y),x,y])){const X=e.x+x,Y=e.y+y;if(!SOLID.has(MAPS[S.map].rows[Y][X])&&!entAt(X,Y)){placePlayer(X,Y);S.dir=d;return}}})()`);
    await sleep(150); await taste('Enter', 200); return durch(); };
  await laden(); await sleep(600);
  if (nur !== 'urteil') {

  /* ---------- Die Wahrheit: hinter den Bergen ---------- */
  await stell(HOEHLE + "S.map='hoehle';S.x=ents0&&12;S.y=1");
  await ev("(()=>{const r=MAPS.hoehle.rows[0];S.x=[...r].findIndex(c=>!SOLID.has(c));placePlayer(S.x,1);S.dir=Object.values(DV).findIndex(v=>v[1]===-1)})()"); await sleep(200);
  await page.keyboard.down('ArrowUp'); await sleep(450); await page.keyboard.up('ArrowUp');
  soll(await durch() === 'wahl', lang + ': am Ausgang der Höhle steht die Wahl'); await waehle(0);
  await durch(); soll(await ev("S.map") === 'bergheim', lang + ': danach steht Kael hinter den Bergen');
  await sleep(2000); await bild('bergheim');
  soll(await ev(`(()=>{const m=MAPS.bergheim.rows,frei=(x,y)=>m[y]&&m[y][x]&&!SOLID.has(m[y][x])&&!entAt(x,y),seen=new Set([S.x+','+S.y]),q=[[S.x,S.y]];while(q.length){const[x,y]=q.pop();for(const[a,b]of Object.values(DV)){const k=(x+a)+','+(y+b);if(!seen.has(k)&&frei(x+a,y+b)){seen.add(k);q.push([x+a,y+b])}}}
    return ents().filter(e=>!Object.values(DV).some(([a,b])=>seen.has((e.x+a)+','+(e.y+b)))).map(e=>e.id).join()})()`) === '', lang + ': jede Figur ist zu Fuß erreichbar');
  soll(await ev("ents().every((e,i,a)=>e.spot||a.every((f,j)=>i===j||f.x!==e.x||f.y!==e.y)&&!SOLID.has(MAPS.bergheim.rows[e.y][e.x]))"), lang + ': niemand steht in einer Wand oder auf jemandem');
  for (const k of ['KeyM', 'KeyK']) { await taste(k, 700); if (k === 'KeyK') await bild('bergheim-karte'); for (let i = 0; i < 4 && await ev('stack.length>0'); i++) await taste('Escape', 400); }
  soll(await durch() === 'frei' && await ev('goalPoint()&&goalPoint().x!=null'), lang + ': Menü und Karte gehen auf und zu, der Pfeil hat ein Ziel');
  for (const id of ['tarek', 'cassian', 'morla']) soll(await rede('bh_' + id) === 'frei', lang + ': ' + id + ' redet');
  soll(!await ev("ents().some(e=>e.id==='bhGast')"), lang + ': der Fremde ist noch nicht da');
  for (const id of ['bhHanne', 'bhStein', 'bhLyra']) await rede(id);
  soll(await ev("ents().some(e=>e.id==='bhGast')"), lang + ': nach drei Gesprächen kommt der Fremde');
  // Seite neu laden: Der Spielstand hier oben gilt weiter
  await ev('save()'); await laden(); await sleep(500); await ev("(()=>{document.querySelectorAll('.card').forEach(c=>c.remove());stack.length=0;busy=false;run(()=>resume(loadSave()))})()"); await sleep(1500);
  soll(await ev("S.map") === 'bergheim', lang + ': nach dem Neuladen geht es hinter den Bergen weiter');
  soll(await rede('bhGast') === 'wahl', lang + ': der Fremde fragt, wer Kael ist'); await bild('fremder'); await waehle(0);
  soll(await durch() === 'ende', lang + ': danach kommt die Endkarte'); await sleep(300); await bild('endkarte');
  soll(await ev("meta().ends.includes('wahrheit')"), lang + ': das Ende steht in der Galerie');
  await waehle(2); await bild('hinweise');
  soll(await ev("document.querySelectorAll('.panel p.nt').length") === 7, lang + ': für jedes fehlende Ende ein Hinweis'); await taste('Enter', 300);
  await waehle(1); await sleep(1500); await durch();
  soll(await ev("S.map==='hoehle'&&S.y===1&&!S.flags.bhWort&&mode==='walk'"), lang + ': zurück vor dem Ausgang der Höhle, auch nach dem Neuladen');
  soll(await ev("(loadSave()||{}).map") === 'hoehle', lang + ': dieser Stand ist auch gespeichert');

  /* ---------- Das Vergessen ---------- */
  await stell(HOEHLE + "Object.assign(S.flags,{route:1,domIn:1,brannBack:1,vorNacht:1,df1:1,df2:1,df3:1,df4:1});S.party.splice(1,0,S.lyraM);S.map='dom';S.x=10;S.y=3;S.dir=Object.values(DV).findIndex(v=>v[1]===-1)");
  await taste('Enter', 300); soll(await durch() === 'wahl', lang + ': Aurelian hält das neue Siegel hin'); await waehle(1);
  soll(await durch() === 'wahl', lang + ': die Schatten stehen im Dom'); await bild('schatten'); 
  soll(await ev("S.seal&&ents().filter(e=>e.shadow&&e.id.startsWith('vg')).length") === 9, lang + ': alle Gefährten sind jetzt Schatten'); await waehle(1);
  soll(await durch() === 'ende', lang + ': Ende „Das Vergessen“'); await sleep(300); await bild('vergessen');
  soll(await ev("meta().ends.includes('vergessen')&&!VG_SZENE"), lang + ': es steht in der Galerie');
  await waehle(1); await sleep(1500);
  soll(await ev("S.map==='dom'&&!S.seal&&has('lyra')&&!S.flags.vergessen&&!S.flags.aurelGehorsam"), lang + ': zurück vor Aurelian, ohne Siegel');

  }
  /* ---------- Das Urteil: Weidenau ---------- */
  for (const w of [0, 1, 2]) {
    texte.length = 0; const wo = `${lang}, Antwort ${w + 1}`;
    await stell(HOEHLE + `Object.assign(S.flags,{route:1,domIn:1,brannBack:1,aurelBoss:1,maraBrief:${w === 0 ? 1 : 0},tarek_hauke:2,tarek_bertold:${w === 2 ? 1 : 0}}${w ? `,{k6End:1,k6n_hilde:1,k6n_muehle:1,k6n_jorin:1${lang === 'en' ? ',k6n_rieke:1' : ''}}` : ''});S.fem=${w % 2 ? 1 : 0};S.party.splice(1,0,S.lyraM);S.map='dom';S.x=10;S.y=3`);
    await ev('(()=>{ezMerken();run(()=>endingC())})()');
    soll(await durch() === 'frei' && await ev("S.map==='urteilsplatz'&&S.flags.ur===1"), wo + ': Kael steht in Weidenau'); await sleep(1800);
    soll(await ev("(()=>{const l=lookOf(S.party[0]);return !l.w&&!l.sch})()"), wo + ': ohne Waffe und Schild');
    if (w === 0) {
      await bild('urteil-ankunft');
      soll(await ev(`(()=>{const m=MAPS.urteilsplatz.rows,frei=(x,y)=>m[y]&&m[y][x]&&!SOLID.has(m[y][x])&&!entAt(x,y),seen=new Set([S.x+','+S.y]),q=[[S.x,S.y]];while(q.length){const[x,y]=q.pop();for(const[a,b]of Object.values(DV)){const k=(x+a)+','+(y+b);if(!seen.has(k)&&frei(x+a,y+b)){seen.add(k);q.push([x+a,y+b])}}}
        return ents().filter(e=>SOLID.has(m[e.y][e.x])&&!e.spot||!Object.values(DV).some(([a,b])=>seen.has((e.x+a)+','+(e.y+b)))).map(e=>e.id).join()})()`) === '', wo + ': jede Figur steht frei und ist erreichbar');
      soll(await rede('tomek') === 'frei' && await rede('urBauer') === 'frei', wo + ': die Leute reden');
      soll(await ev("goalPoint()&&goalPoint().x!=null"), wo + ': der Pfeil zeigt auf Mara');
    }
    soll(await rede('mara') === 'wahl', wo + ': Mara fragt nach Jorin'); if (w === 0) await bild('urteil-frage'); await waehle(w);
    soll(await durch() === 'frei' && await ev('S.flags.ur===2&&S.flags.urW') === w + 1, wo + ': der erste Morgen'); await sleep(1800); await bild('urteil-morgen' + (w + 1));
    if (w === 0) { await laden(); await sleep(500); await ev("(()=>{document.querySelectorAll('.card').forEach(c=>c.remove());stack.length=0;busy=false;run(()=>resume(loadSave()))})()"); await sleep(1500);
      soll(await ev("S.map==='urteilsplatz'&&S.flags.ur") === 2, wo + ': nach dem Neuladen geht es am Morgen weiter'); }
    const N = await ev("urLaeuten().map(l=>l.join('. '))"); texte.length = 0;
    // Die Glocke von Hand läuten und beim letzten Namen ein Bild machen
    await ev(`(()=>{const e=ents().find(e=>e.id==='urGlocke');S.dir=0;placePlayer(e.x,e.y+1)})()`); await sleep(150);
    await ev("(()=>{window.__urT=new Set();window.__urM?.disconnect();window.__urM=new MutationObserver(()=>UI.querySelectorAll('.dlg').forEach(d=>__urT.add(d.textContent.replace('▼','').trim())));__urM.observe(UI,{childList:true,subtree:true,characterData:true})})()"); await taste('Enter', 300);
for (let i = 0; i < 200 && !await ev("__urT.has('Jorin.')"); i++) await taste('Enter', 150);
    await sleep(900); await bild('urteil-glocke' + (w + 1)); texte.push(...await ev('[...__urT]'));
    for (let i = 0; i < 40 && !await ev("[...__urT].some(t=>/\\.$/.test(t)&&/(Das Dach|The roof|Hammer|hammer|Fang damit|Start with)/.test(t))"); i++) await taste('Enter', 150); await sleep(900); await bild('urteil-schluss' + (w + 1));
    const gehoert = N.filter(x => texte.some(t => t.replace('▼', '').trim() === x + '.')); soll(gehoert.length === N.length && N.at(-1) === 'Jorin', `${wo}: ein Schlag je Name (${N.join(', ')})`);
    if (w === 2) soll(['Enna', 'Merle', 'Gottlieb', 'Linhart'].every(x => N.join('. ').includes(x)) && !/Oswin|Grete|Kunz/.test(N.join()), wo + ': alle Toten aus Kapitel 6, keine lebenden Leute');
    soll(w === 2 ? !N.includes('Bertold') : N.includes('Bertold'), wo + ': wer lebt, wird nicht verlesen');
    soll(await ev("ents0().some(e=>e.id==='mara')") === (w === 0), wo + ': Mara kommt nur nach dem Geständnis');
    soll(await durch() === 'ende' && await ev("meta().ends.includes('urteil')"), wo + ': Endkarte und Galerie');
    if (lang === 'en') soll(!texte.some(t => /[äöüßÄÖÜ{}|]/.test(t)), wo + ': alles übersetzt ' + texte.filter(t => /[äöüßÄÖÜ{}|]/.test(t)).join(' / '));
    if (w === 2) { await waehle(1); await sleep(1500); soll(await ev("S.map==='dom'&&!S.flags.ur"), wo + ': zurück zur letzten Entscheidung'); }
  }

  /* ---------- Tafeln aller Enden ---------- */
  const schlecht = await ev(`(()=>{const o=[];OPT.lang='en';I18N_C.clear();
    for(const fem of[0,1])for(const treu of[0,2])for(const nacht of[0,1]){S.fem=fem;Object.assign(S.flags,{cassianTreue:treu,hsNachtB:nacht,bhWort:1+nacht,nkDone:1,nkF:3,nkA:1,aurelTot:nacht,magnus:1,magnusW:1+nacht,livia:1+nacht});
      for(const[art]of ENDS){S.flags.vergessen=art==='vergessen'?1:0;const T=absTafeln(art);if(T.at(-1).n!=='Kael')o.push(art+': letzte Tafel '+T.at(-1).n);
        for(const t of T){const x=gT(t.t);if(x===gG(t.t)||/[{}|äöüß]/.test(x))o.push(art+' '+t.n+': '+x);if(t.n==='Kael'&&(fem?/\\b(he|his|him)\\b/i:/\\b(she|her)\\b/i).test(x))o.push('falsche Form '+art+': '+x)}
        if(!EZ_HINWEIS[art]||tr(EZ_HINWEIS[art][0])===EZ_HINWEIS[art][0])o.push('Hinweis '+art)}}
    S.fem=0;S.flags.vergessen=0;OPT.lang='${lang}';I18N_C.clear();return o.join('\\n')})()`);
  soll(!schlecht, lang + ': Tafeln aller Enden übersetzt, richtige Form, Kael zuletzt' + (schlecht ? '\n' + schlecht : ''));
  await page.close(); await ctx.close();
}
console.log(`\n${n - fehler.length} von ${n} in Ordnung`); if (fehler.length) console.log(fehler.join('\n'));
await browser.close(); server.close(); process.exit(fehler.length ? 1 : 0);
