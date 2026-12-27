// Test für das eigene Lager (js/rastplatz.js)
// Aufruf (im Ordner tests):  node rastplatz-test.mjs   (Bilder landen in tests/ergebnis/rastplatz)
// Schneller: beide Sprachen getrennt und gleichzeitig, mit de oder en dahinter
// Prüft: Hinweg und Rückweg, alte Spielstände, Wachstum in vier Stufen, Trophäen mit und ohne Siegel, Nox, Erreichbarkeit, Übersetzung
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'rastplatz'); fs.mkdirSync(OUT, { recursive: true });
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
  const texte = [];// alles, was beim Durchklicken zu lesen war
  const durch = async () => { for (let i = 0; i < 90 && !await ev(frei); i++) { const t = await ev("UI.textContent"); if (t && texte.at(-1) !== t) texte.push(t); if (await ev('stack.length>0')) await taste('Enter', 120); else await sleep(80); } return ev(frei); };
  const wahl = () => ev("[...UI.querySelectorAll('.choice button, .choice .it, .choice li, .choice > *')].map(e=>e.textContent.trim()).filter(Boolean)");
  const nimm = async t => { await warte("!!UI.querySelector('.choice')"); const i = [...new Set(await wahl())].map(l => l.replace(/ \((Post|mail)!\)$/, '')).indexOf(t);/* „(Post!)“: js/briefe.js */ if (i < 0) return false; for (let k = 0; k < i; k++) await taste('ArrowDown', 110); await taste('Enter', 200); return true; };
  // Text wegklicken, bis wieder eine Auswahl offen ist, ohne sie dabei aus Versehen zu bestätigen
  const bisWahl = async () => { for (let i = 0; i < 90; i++) { if (await ev("!!UI.querySelector('.choice')")) return true; if (await ev('stack.length>0')) await taste('Enter', 250); else await sleep(100); } return false; };
  const T = (d, e) => lang === 'de' ? d : e;
  const lauf = c => ev(`(()=>{run(async()=>{${c}});return 1})()`);
  const laden = async () => { await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await warte("mode==='title'&&stack.length>0"); await taste('ArrowDown'); await taste('Enter', 700); return durch(); };
  soll(await laden(), lang + ': alter Spielstand ohne Lager lädt');
  soll(await ev('!S.lager'), lang + ': er kennt noch kein Lager');

  // Vom Lagerfeuer ins Lager und zurück
  await ev("(()=>{S.map='feld';placePlayer(5,6);S.dir=1;S.clk=60;S.chap=1;S.seal=true;S.kills={};S.flags={intro:1,feld:1,wolf:1,riss22:1};S.memo=[];S.away=undefined;S.party=S.party.filter(m=>m.id==='kael');for(const i of['lyra','brann','wolf'])S.party.push(mkMember(i,3));GPc=null;return 1})()");
  await lauf('await campfire()'); await sleep(300);
  soll(await nimm(T('Ins eigene Lager', 'Go to our camp')), lang + ': Lagerfeuer bietet das Lager an');
  await durch(); soll(await ev("S.map==='rastplatz'&&S.lager.von.map==='feld'"), lang + ': im Lager angekommen');
  soll(await ev("ents().some(e=>e.id==='lgz_brann')&&!ents().some(e=>e.id==='lgz_cassian')"), lang + ': nur wer dabei ist, hat ein Zelt');
  soll(await ev("(()=>{const p=goalPoint({map:'dorf',t:'x'});return p.exit===1&&p.y===17})()"), lang + ': Zielpfeil zeigt zum Ausgang');
  await sleep(1700); await bild('stufe1');
  soll(await ev("JSON.parse(localStorage.getItem('sonnensiegel-v1')).map==='rastplatz'"), lang + ': gespeichert'); soll(await laden() && await ev("S.map==='rastplatz'"), lang + ': Laden im Lager klappt');
  await ev("(()=>{placePlayer(12,16);return 1})()"); await page.keyboard.down('ArrowDown'); await warte("S.map==='feld'"); await page.keyboard.up('ArrowDown'); await durch();
  soll(await ev("S.map==='feld'&&S.x===5&&S.y===6"), lang + ': Weg nach Süden führt zurück ans Feuer');
  // Gesperrte Orte
  await ev("(()=>{S.map='kerker';placePlayer(8,11);return 1})()"); await lauf('await campfire()'); await sleep(300); await nimm(T('Ins eigene Lager', 'Go to our camp')); await sleep(300);
  soll(await ev("S.map==='kerker'&&UI.textContent.includes(gT(NO_TRAVEL.kerker))"), lang + ': aus dem Kerker geht es nicht'); await taste('Enter', 300); await nimm(T('Weitergehen', 'Go on')); for (let i = 0; i < 9 && !await ev(frei); i++) { await taste('ArrowUp', 100); await taste('Enter', 200); }

  // Kapitel 2 und 3: neue Zelte, Trophäen, Nox' Platz
  await ev("(()=>{S.map='feld';placePlayer(5,6);S.chap=2;Object.assign(S.flags,{hirte:1,ch2:1,wk:1,hauke:1});S.memo=['brief','muschel'];S.party.push(mkMember('cassian',5));return 1})()"); texte.length = 0;
  await lauf("await go('rastplatz',12,15)"); await warte("UI.textContent.length>60"); await durch(); const t2 = texte.join(' '); console.log('     ', t2.slice(0, 260));
  soll(t2.includes('Cassian') && t2.includes(T('3 neue Trophäen', '3 new trophies')), lang + ': Meldung nennt Zelt und Trophäen'); await sleep(1700); await bild('stufe2');
  await ev("(()=>{S.map='feld';placePlayer(5,6);S.chap=3;Object.assign(S.flags,{hexe:1,gunnar:1,bertold:1,koloss:1,stein:1,archivar:1,minenwyrm:1,huegelkoenig:1,ch3:1});S.memo=['brief','muschel','karte','laterne','kette','buch'];S.kills={aschwurm:1,rattenkoenig:1,arenawyrm:1,urdrache:1};S.lyraM=S.party.find(m=>m.id==='lyra');S.party=S.party.filter(m=>m.id!=='lyra');for(const i of['serana','ivette','sigrun','morla','hasel','levin'])S.party.push(mkMember(i,12));return 1})()");
  await lauf("await go('rastplatz',12,15)"); await durch(); await ev("(()=>{placePlayer(12,7);S.dir=2;return 1})()"); await sleep(2500); await bild('stufe3');
  await ev("(()=>{placePlayer(12,4+0);placePlayer(14,5);S.dir=0;return 1})()"); await sleep(900); await bild('trophaeen-siegel');
  await ev("(()=>{S.clk=300;placePlayer(14,15);S.dir=1;return 1})()"); await sleep(2500); await bild('nacht'); await ev('S.clk=60;0');
  soll(await ev("ents().some(e=>e.id==='lgz_lyra')&&!ents().some(e=>e.id==='lgp_lyra')"), lang + ': Lyras Zelt bleibt leer stehen');

  // Nox: kraulen, Stock werfen, Fund einmal je Stufe
  const vor = await ev('S.items.feder||0'); await ev("(()=>{placePlayer(16,15);S.dir=0;return 1})()"); await sleep(300); await lauf('await interact()');
  for (let i = 0; i < 20 && !await ev("!!UI.querySelector('.choice')"); i++) await taste('Enter', 150);
  await sleep(300); await bild('nox'); soll(await nimm(T('Kraulen', 'Scratch his ears')), lang + ': Nox lässt sich kraulen'); await bisWahl();
  soll(await nimm(T('Stöckchen werfen', 'Throw a stick')), lang + ': Stock fliegt'); await sleep(200); await bild('stock');
  soll(await ev("!Object.keys(AU.gaeste).length"), lang + ': es gibt Nox nur einmal');
  await bisWahl();
  soll(await ev('S.items.feder||0') === vor + 1 && await ev('S.lager.fund===3'), lang + ': Nox bringt einmal etwas mit');
  await nimm(T('Stöckchen werfen', 'Throw a stick')); await bisWahl();
  soll(await ev('S.items.feder||0') === vor + 1, lang + ': beim zweiten Mal nicht mehr'); await nimm(T('Weitergehen', 'Go on')); await durch();

  // Trophäen: erst mit Siegel, dann die Wahrheit und das Tuch
  await lauf('await lgGestell()'); await sleep(300); const a = await ev('UI.textContent'); await bild('tafel-siegel'); await durch();
  soll(a.includes(T('Dornenstab', 'Thorn Staff')) && !a.includes('Jorin'), lang + ': mit Siegel sieht Kael nur Dämonenbeute');
  await lauf('await lgBeute()'); await sleep(300); await bild('tafel-beute'); await durch();
  await ev("(()=>{S.map='feld';S.chap=4;S.seal=false;Object.assign(S.flags,{endB:1,route:1});S.party=S.party.filter(m=>!['brann','cassian'].includes(m.id));S.cassianM=mkMember('cassian',9);S.party.splice(1,0,S.lyraM);S.lyraM=null;S.party.push(mkMember('tarek',20));return 1})()");
  await lauf("await go('rastplatz',12,15)"); await durch(); await ev("(()=>{placePlayer(10,5);S.dir=0;return 1})()"); await sleep(900); await bild('trophaeen-wahr');
  await lauf('await lgGestell()'); for (let i = 0; i < 20 && !await ev("!!UI.querySelector('.choice')"); i++) { if ((await ev('UI.textContent')).includes('Jorin')) await bild('tafel-wahr'); await taste('Enter', 150); }
  soll(await nimm(T('Abnehmen und ihre Namen sagen', 'Take them down and say their names')), lang + ': ohne Siegel kommt die Wahl'); await sleep(1300); await durch();
  soll(await ev("S.lager.ab===1&&ents().some(e=>e.id==='lgtuch')"), lang + ': danach liegt das Tuch da'); await sleep(500); await bild('tuch');
  await ev("(()=>{placePlayer(12,11);return 1})()"); await sleep(900); await bild('stufe4');

  // Alles erreichbar, auch von Figur zu Figur; niemand steht aufeinander
  const weg = await ev(`(()=>{const aus=[],V=[[1,0],[-1,0],[0,1],[0,-1]],alle=Object.keys(LG_ZELT).filter(i=>i!=='kael'),p0=S.party,L0=S.lager;
    for(const st of[1,2,3,4])for(let z=0;z<120;z++){S.lager={da:{},tro:{},g:{},st,ab:z%2};for(const i of alle)if(Math.random()<.7)S.lager.da[i]=1;for(const t of[...LG_SCHATTEN,...LG_BEUTE])if(Math.random()<.6)S.lager.tro[t.id]=1;S.party=[p0[0],...alle.filter(()=>Math.random()<.7).map(i=>mkMember(i,5))];
      const E=ents(),be=new Map();for(const e of E){const k=e.x+','+e.y;if(be.has(k))aus.push(e.id+' auf '+be.get(k));be.set(k,e.id);if(SOLID.has(tileAt(MAPS.rastplatz,e.x,e.y)))aus.push(e.id+' steht im Wald')}
      const s=new Set(['12,15']),q=[[12,15]];while(q.length){const[x,y]=q.pop();for(const[c,d]of V){const X=x+c,Y=y+d,k=X+','+Y;if(Y>17||s.has(k)||be.has(k)||SOLID.has(tileAt(MAPS.rastplatz,X,Y)))continue;s.add(k);q.push([X,Y])}}
      if(!s.has('12,17')||!s.has('13,17'))aus.push('Ausgang zu');for(const e of E)if(!e.spot&&!V.some(([c,d])=>s.has((e.x+c)+','+(e.y+d))))aus.push(e.id+' nicht erreichbar')}
    S.party=p0;S.lager=L0;return[...new Set(aus)]})()`);
  soll(!weg.length, lang + ': 480 zufällige Lager, alles erreichbar ' + weg.slice(0, 8).join(' | '));
  // Übersetzt? Jeder deutsche Text hat eine englische Fassung
  const roh = await ev("[...Object.values(LG).flat().map(l=>l[1]),...Object.values(LG_REDE).flatMap(r=>[...r.s,...r.o]).map(l=>l[1]),...LG_KRAM.map(k=>k[6][0])].filter(t=>!I18N_D[t])"); soll(!roh.length, lang + ': alles übersetzt');
  // Gespräche mit allen, über Reisen zurück, Weltkarte
  for (const id of await ev("S.party.filter(m=>LG_REDE[m.id]).map(m=>m.id)")) { await lauf(`await lgReden('${id}')`); await sleep(350); if (await ev('Object.keys(AU.gaeste).length')) fehler.push(lang + ': ' + id + ' steht doppelt da'); await durch(); }
  await lauf('await worldMap()'); await sleep(400); soll(await ev("!!UI.querySelector('canvas')"), lang + ': Weltkarte öffnet sich im Lager'); await taste('Enter', 300); await durch();
  await ev("(()=>{S.map='burg';placePlayer(20,8);S.flags.route=0;return 1})()"); await lauf('await travelMenu()'); await sleep(300); soll((await ev('UI.textContent')).includes(T('Unser Lager', 'Our Camp')), lang + ': steht im Reisemenü'); await taste('Escape', 300); await durch();
  // Neues Spiel ohne Lager, Neues Spiel+ übernimmt nichts
  soll(await ev('!newState().lager'), lang + ': neues Spiel beginnt ohne Lager');
  const ms = await ev("(()=>{S.map='rastplatz';placePlayer(12,11);drawWalk();const t=performance.now();for(let i=0;i<40;i++)drawWalk();return(performance.now()-t)/40})()"); console.log('      Zeit je Bild', ms.toFixed(1), 'ms');
  await ctx.close();
}
await browser.close(); server.close();
console.log(`\n${n} Prüfungen, ${fehler.length} Fehler`); fehler.forEach(f => console.log('FEHLER', f)); process.exit(fehler.length ? 1 : 0);
