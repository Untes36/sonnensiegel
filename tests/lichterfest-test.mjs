// Test für das Lichterfest (js/festbild.js, js/festspiele.js, js/lichterfest.js)
// Aufruf (im Ordner tests):  node lichterfest-test.mjs   (--nur=orden-de,kreis-en,allein-en,alt; --bilder)   Dauer: etwa 3 Minuten
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'lichterfest'); fs.mkdirSync(OUT, { recursive: true });
const ARG = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const BOT = fs.readFileSync(path.join(HIER, 'bot-im-spiel.js'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  if (f.endsWith('.js') && path.dirname(f) === path.join(REPO, 'js')) { r.writeHead(200, { 'content-type': TYP['.js'] }); r.end(haken(fs.readFileSync(f, 'utf8'))); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL_ = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ headless: !ARG.sichtbar, executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const ev = (page, code) => page.evaluate(c => window.__ev(c), code);
async function warteAuf(page, code, ms = 15000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(page, code).catch(() => false)) return true; await sleep(100); } return false; }

const fehler = [], deutschReste = new Map(), ergebnisse = [];
async function seite(f) {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, serviceWorkers: 'block' });
  await ctx.addInitScript(opt => { if (sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i', '1'); localStorage.setItem('sonnensiegel-opt', JSON.stringify(opt)); localStorage.setItem('sonnensiegel-mute', '1'); },
    { lang: f.lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => fehler.push(`${f.name}: ${String(e.stack || e).slice(0, 600)}`));
  page.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.location().url)) fehler.push(`${f.name}: ${m.text().slice(0, 400)}`); });
  await page.goto(URL_); await page.waitForFunction(() => window.__ev);
  await ev(page, BOT);
  // Neues Spiel (Leicht), dann bis zum ersten Laufen
  await warteAuf(page, "mode==='title'&&stack.length>0");
  for (const k of ['Enter', 'Enter', 'ArrowUp', 'Enter']) { await page.keyboard.press(k); await sleep(150); }
  const t0 = Date.now();
  while (Date.now() - t0 < 90000) { const r = await ev(page, '__bot()'); if (await ev(page, "mode==='walk'&&!!S&&!!S.flags.intro&&!stack.length&&!busy")) break; await sleep(r === 'warten' ? 60 : 25); }
  if (f.fem) await ev(page, "S.fem=1;S.party[0].n='Kaela';0");
  return { ctx, page };
}
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Blasius','Hubert','Selma','Ferdl','Annegret','Philipp','Gesine','Emmi','Paul','Rufus','Adelgund','Gerold','Alwin','Dora','Ottilie','Lutz','Lienhard','Mara','Kael','Kaela','Lyra','Brann','Cassian','Serana','Ivette','Sigrun','Hasel','Levin','Nox','Jonte','Gundel','Weidenau','Aurenhall','Kessel','Severus','Lene','Mira','Trine','Kuno','Jule'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };


// ---------- Hilfen ----------
async function bis(page, bed, ms) {
  if (fehler.length) throw new Error('Abbruch: ' + fehler[0]);
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const r = await ev(page, `(()=>{let d=false;try{d=!!(${bed})}catch{}return d?'!da':FE.spiel?'warten':__bot()})()`).catch(() => 'fehler'); // in einem Zug, sonst drückt der Bot am gesuchten Text vorbei
    if (r === '!da') return 'ok';
    await sleep(r === 'warten' ? 60 : 25);
  }
  return 'zeit';
}
const ruhig = "mode==='walk'&&!stack.length&&!busy&&!B";
const shot = (page, n) => page.screenshot({ path: path.join(OUT, n + '.png') });
async function texte(page, f) {
  const R = await ev(page, '({texte:[...__R.texts]})');
  if (f.lang === 'en') for (const t of R.texte) if (deutsch(t)) deutschReste.set(t, f.name);
  return R.texte;
}
const KAP = w => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,rHirte:1,wsignal:1,wauftrag:1,wk:1,wf1:1,wf2:1,bericht:1,kessel:1,khaus:1,kgrab:1,kbanner:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,ef1:1,ef2:1,ef3:1,ef4:1,tarek2:1,hexe:1,benedikt:1,hedda:1,rj:9,bericht3:1,tvJunge:1});for(const k in MAPS)if(MAPS[k].enc)try{MAPS[k].enc=null}catch{}
  S.tmax=6;S.chap=3;S.seal=true;S.riss=['vogel','puppe'];
  ${w === 'k' ? "Object.assign(f,{bund:'kreis',titel_kreis:1,ruf_kreis:3,hk:1,hsDa_k:1,hs_kreis:1});" : "f.bund='';"}
  S.party=S.party.filter(m=>m.id!=='lyra');${w === 'allein' ? 'S.party=S.party.slice(0,1);' : "for(const id of ['brann','cassian','serana','wolf'])if(!has(id))S.party.push(mkMember(id,1));"}
  for(const m of S.party){m.lv=20;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.gold=500;S.map='stadt';placePlayer(13,9);S.clk=20;save();return hsWeg()+'|'+auFaellig()+'|'+feDa()})()`;
// Anspringen statt laufen: neben die Figur stellen und sie ansprechen. Vorher prüft PRUEF, dass sie zu Fuß erreichbar ist
const REDE = id => `(()=>{const e=ents().find(e=>e.id==='${id}');if(!e)return 'fehlt';if(busy)return 'beschäftigt';run(e.talk);return 'ok'})()`;
async function rede(page, abw, id, map) {
  if (map) await ev(page, `if(S.map!=='${map}'){S.map='${map}';placePlayer(14,8)}0`);
  // run() verschluckt den Aufruf, solange das Spiel noch beschäftigt ist: erst warten, bis es wirklich ruht
  let r = ''; const t0 = Date.now();
  do { if (await bis(page, ruhig, 60000) !== 'ok') { abw.push(`${id}: Spiel kommt nicht zur Ruhe`); return; } r = await ev(page, REDE(id)); } while (r === 'beschäftigt' && Date.now() - t0 < 60000);
  if (r !== 'ok') { abw.push(`${map || ''} ${id}: ${r}`); return; }
  await sleep(40); if (await bis(page, ruhig, 60000) !== 'ok') abw.push(`${id}: endet nicht`);
}
const PRUEF = (map, x, y) => `(()=>{S.map='${map}';placePlayer(${x},${y});const M=MAPS['${map}'],es=ents(),aus=[],zu=new Set(es.map(e=>e.x+','+e.y)),q=[[${x},${y}]],s=new Set(['${x},${y}']),da=new Set(s);
  while(q.length){const[x,y]=q.shift();for(const[a,b]of[[0,-1],[1,0],[0,1],[-1,0]]){const X=x+a,Y=y+b,k=X+','+Y;da.add(k);if(s.has(k)||X<0||Y<0||Y>=M.rows.length||X>=M.rows[0].length||zu.has(k)||SOLID.has(tileAt(M,X,Y)))continue;s.add(k);q.push([X,Y])}}
  for(const e of es){if(es.some(o=>o!==e&&o.x===e.x&&o.y===e.y))aus.push('doppelt '+e.id);if(e.talk&&e.id!=='ultafel2'&&!da.has(e.x+','+e.y))aus.push('unerreichbar '+e.id);if(e.prop&&!ORT_BILD[e.prop])aus.push('kein Bild '+e.prop);if(e.look&&!LK[e.look])aus.push('kein Aussehen '+e.look);if(e.look&&/^fe/.test(e.id)&&SOLID.has(tileAt(M,e.x,e.y)))aus.push('in der Wand '+e.id)}
  for(const x of M.exits)if(!/gildenhof|dom/.test(x.to)&&!s.has(x.x+','+x.y))aus.push('Ausgang zu '+x.to);return JSON.stringify(aus)})()`;
async function pruefe(page, abw, name, karte, x, y) { for (const t of JSON.parse(await ev(page, PRUEF(karte, x, y)))) abw.push(`${name}/${karte}: ${t}`); }
// Beide Spiele spielt der Test so gut, wie ein geübter Mensch es kann
const TANZ = `(()=>{clearInterval(window.__sp);const weg=new Set();window.__sp=setInterval(()=>{const s=FE.spiel;if(!s||!s.N)return;const t=s.zeit();for(const n of s.N)if(!n.r&&!weg.has(n)&&t>n.t-.03&&t<n.t+.15){weg.add(n);if(FE.gut!==0)act(n.a)}},12)})()`;
const WURF = `(()=>{clearInterval(window.__sw);window.__sw=setInterval(()=>{const s=FE.spiel;if(!s||!s.F||!s.frei())return;if(FE.frau!==0&&s.reihe()!==0&&s.F.some(f=>f.a==='frau')){act('up');return}const t=s.zeit()+.05,x=s.kreuz(t);const nurFrau=FE.frau!==0&&s.F.some(f=>f.a==='frau'&&!f.um);for(const f of s.F)if(!f.um&&(nurFrau?f.a==='frau':f.a!=='frau')&&f.s===s.reihe()&&Math.abs(f.x+f.v*.27-x)<(f.v?6:9)){act('ok');return}const f=s.F.find(f=>f.a==='frau');if(f&&s.reihe()!==0&&FE.frau!==0)act('up')},16)})()`;
const wahl = (page, l) => ev(page, `__R.vorgabe=[${l.map(([r, i]) => `[/${r}/,${i}]`)}];0`);
async function spielen(page, abw, name, id, flag, antw) {
  await wahl(page, [['Noch einmal|Again', 1], ['Mitspielen|Nicht jetzt|Not now', 0], ...antw]); await rede(page, abw, id); const v = await ev(page, `S.flags.${flag}||0`); if (!(v >= 2)) abw.push(`${name}: nur ${v} Marken`);
}
async function lauf(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [], soll = (ok, t) => { if (!ok) abw.push(t); };
  const bild = async (n, ms = 700) => { if (ARG.bilder) { await sleep(ms); await shot(page, `${f.name}-${n}`); } }, flag = k => ev(page, `S.flags.${k}||0`);
  // Bild mitten in einer Szene: weiterdrücken, bis der gesuchte Text dasteht
  const szene = async (text, n) => { const da = `[...document.querySelectorAll('.dlg')].some(d=>d.innerText.includes(${JSON.stringify(text)}))`; let still = 0; const t0 = Date.now(); let ok = false; while (Date.now() - t0 < 90000 && still < 20 && !fehler.length) { const r = await ev(page, `(${da})?'da':(${ruhig})?'still':FE.spiel?'warten':__bot()`); if (r === 'da') { ok = true; break; } still = r === 'still' ? still + 1 : 0; await sleep(r === 'ok' ? 25 : 60); } if (!ok) abw.push('Text fehlt: ' + text); else await bild(n, 900); };
  const starte = async id => { let r = ''; for (let i = 0; i < 40 && r !== 'ok'; i++) { await bis(page, ruhig, 20000); await sleep(150); r = await ev(page, REDE(id)); if (r !== 'ok') await sleep(100); } if (r !== 'ok') abw.push('starte ' + id + ': ' + r); }, en = f.lang === 'en';
  const start = await ev(page, KAP(f.w || '')); soll(/true$/.test(start), 'Fest nicht verfügbar: ' + start);
  await ev(page, '__R.texts.clear();' + TANZ + ';' + WURF + ';0'); await wahl(page, [['Hingehen|^.*Go to the Festival', 0]]);
  await bis(page, ruhig, 20000); await pruefe(page, abw, 'stadt', 'stadt', 13, 9);
  soll(await ev(page, "goalTeile().side.some(s=>s.k==='febote')"), 'Nebenziel fehlt'); await bild('bote');
  await starte('febote'); await szene(f.w === 'k' ? 'straw figure' : en ? 'So many people' : 'So viele Menschen', 'ankunft'); await bis(page, ruhig, 60000);
  soll(await ev(page, "S.map==='lichterfest'&&S.flags.fe===1&&S.flags.feAnk===1"), 'Ankunft'); await bild('platz');
  await pruefe(page, abw, 'fest', 'lichterfest', 13, 8); await ev(page, 'placePlayer(13,9);0');
  for (const [x, y, n] of [[5, 9, 'west'], [20, 9, 'ost'], [13, 13, 'brunnen']]) { await ev(page, `placePlayer(${x},${y});0`); await bild(n); }
  soll(await ev(page, 'nightA()>.3&&wetterArt("lichterfest")==="klar"&&wantMusic()==="lichterfest"').catch(() => 'x'), 'Licht, Wetter, Musik');
  // Mit allen reden, zu früh kommen
  await rede(page, abw, 'feblasius'); await rede(page, abw, 'feannegret'); soll(!await flag('feLat'), 'Laterne zu früh'); await rede(page, abw, 'fephilipp');
  const alle = async () => { for (const id of JSON.parse(await ev(page, "JSON.stringify(ents().filter(e=>e.talk&&!/^(fst|fbu|febude|fetisch|ftheater|feselma|feferdl|ferost|fephilipp|fegesine|feblasius|fehubert|feannegret)/.test(e.id)).map(e=>e.id))"))) await rede(page, abw, id); };
  await alle(); await rede(page, abw, 'femara');
  // Schattenwerfen: beim ersten Mal ohne die Figur mit dem Kopftuch
  await ev(page, 'FE.frau=0;0'); await wahl(page, [['Noch einmal|Again', 1]]); await starte('feselma'); await warteAuf(page, '!!FE.spiel', 1).catch(() => 0); await bis(page, '!!FE.spiel', 20000); await bild('wurf', 3500); await bis(page, ruhig, 60000); soll(await flag('feWleer') === 1, 'Selma: Figur stehen gelassen');
  await ev(page, 'FE.frau=1;0'); await spielen(page, abw, 'Schattenwerfen', 'feselma', 'feW', []); soll(await flag('feWfrau') === 1, 'Selmas Bruder');
  // Tanz
  await wahl(page, [['Noch einmal|Again', 1]]); await starte('fegesine'); await bis(page, '!!FE.spiel', 20000); await bild('tanz', 5200); await bis(page, ruhig, 60000); soll(await flag('feT') === 3, 'Tanz: ' + await flag('feT')); soll(await ev(page, 'BGM===null'), 'Tanzmusik läuft weiter');
  if (f.w !== 'allein') for (const i of [1, 2]) { await wahl(page, [['Noch einmal|Again', 1], ['Tanz am Brunnen|Dance', i]]); await rede(page, abw, 'fegesine'); }
  // Nox: der Test läuft ihm über die Wege nach
  await wahl(page, [['Noch einmal|Again', 1]]); await starte('feferdl'); await bis(page, 'feNoxAn()&&' + ruhig, 20000); await bild('nox', 900); { const t0 = Date.now(); while (Date.now() - t0 < 60000 && await ev(page, 'feNoxAn()')) { if (!await ev(page, ruhig)) { await ev(page, '__bot()'); await sleep(40); continue; } await ev(page, "(()=>{if(P.moving||busy||stack.length||!feNoxAn())return;const N=FE.nox,zu=new Set(ents().filter(e=>e.id!=='fenox').map(e=>e.x+','+e.y)),zx=N.weg.length>2?N.weg[2][0]:N.x,zy=N.weg.length>2?N.weg[2][1]:N.y,q=[[S.x,S.y,null]],da=new Set([S.x+','+S.y]);for(let i=0;i<q.length;i++){const p=q[i];if(p[0]===zx&&p[1]===zy){let c=p;while(c[2]&&c[2][2])c=c[2];if(!c[2])return;const d=Object.keys(DV).find(k=>S.x+DV[k][0]===c[0]&&S.y+DV[k][1]===c[1]);tryMove(d);return}for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const X=p[0]+a,Y=p[1]+b,k=X+','+Y;if(da.has(k)||zu.has(k)||!feNoxFrei(X,Y))continue;da.add(k);q.push([X,Y,p])}}})()"); await sleep(15); } }
  await bis(page, ruhig, 30000); const nm = await flag('feN'); log(f.name, 'Marken Wurf/Tanz/Nox', await flag('feW'), await flag('feT'), nm); if (!nm) await ev(page, 'S.flags.feN=2;0');
  // Preise: alles kaufen
  const vorher = await ev(page, 'feMarken()'); if (vorher < 8) await ev(page, 'Object.assign(S.flags,{feW:3,feT:3,feN:3});0'); await wahl(page, [['Festsonne|Festival Sun', 0]]);
  await starte('fephilipp'); await szene(en ? 'Hand me tokens' : 'Marken her', 'philipp0'); { let i = 0; while (!await ev(page, "!!UI.querySelector('.menu')") && i++ < 40) { await ev(page, "act('ok')"); await sleep(120); } await bild('preise', 300); for (const n of [1, 1, 0]) { if (n) await page.keyboard.press('ArrowDown'); await sleep(120); await page.keyboard.press('Enter'); await sleep(250); let j = 0; while (await ev(page, "!!UI.querySelector('.dlg')") && j++ < 30) { await ev(page, "act('ok')"); await sleep(120); } } }
  await bis(page, ruhig, 20000); soll(await ev(page, 'S.flags.feKette===1&&S.flags.feRing===1&&S.items.lebkuchen>0'), 'Preise: ' + await ev(page, 'JSON.stringify([S.flags.feKette,S.flags.feRing,S.items.lebkuchen,feMarken()])'));
  // Weggehen, wiederkommen, speichern, laden
  if (f.w !== 'k') { await wahl(page, [['Das Fest verlassen|Leave the festival', 1]]); await ev(page, 'placePlayer(1,8);S.dir=3;0'); await page.keyboard.down('ArrowLeft'); await sleep(350); await page.keyboard.up('ArrowLeft'); await bis(page, "S.map==='stadt'&&" + ruhig, 15000); soll(await ev(page, "S.map==='stadt'&&S.flags.fe===0&&feDa()"), 'Gehen'); await wahl(page, [['.', 0]]); await rede(page, abw, 'febote'); soll(await ev(page, "S.map==='lichterfest'"), 'Wiederkommen'); }
  // Puppenspiel
  await ev(page, 'placePlayer(17,8);0'); await wahl(page, [['Was antwortet|What does Kaela? say', f.wahl || 0]]); await starte('fehubert'); await szene(en ? 'In the name of the Sun' : 'Im Namen der Sonne', 'puppen1'); await szene(en ? 'Please don’t' : 'Bitte nicht', 'puppen2'); await szene(en ? 'nice and quiet' : 'wieder schön still', 'puppen3'); await bis(page, ruhig, 60000); soll(await flag('fePup') === 1 && await flag('feBitte') === 1 + (f.wahl || 0), 'Puppenspiel');
  await alle(); await rede(page, abw, 'fehubert');
  // Laternen und der kleine Schatten
  await wahl(page, [['Für wen|Who does', f.lat], ['kleine Schatten|little shadow', f.wahl || 0]]); await starte('feannegret'); await szene(en ? 'hums an old song' : 'summt jemand', 'laterne1'); await szene(en ? 'A shadow is standing' : 'steht ein Schatten', 'laterne2'); await szene(en ? 'the letters crawl' : 'die Zeichen kriechen', 'laterne3'); await bis(page, ruhig, 60000);
  soll(await flag('feLat') === f.lat + 1 && await flag('feKind') === 1 + (f.wahl || 0) && await ev(page, 'BGM===null'), 'Laternen'); await rede(page, abw, 'feannegret');
  // Feuerwerk, Schlaf, Morgen
  await ev(page, 'placePlayer(13,8);0'); await wahl(page, [['Das Feuerwerk|Let the fireworks', 0]]); await starte('feblasius'); await szene(en ? 'The first rocket' : 'Die erste Rakete', 'feuerwerk1'); await szene(en ? 'This is why' : 'Dafür machen wir das', 'feuerwerk2'); await szene(en ? 'cold smoke' : 'kaltem Rauch', 'morgen'); await bis(page, ruhig, 60000);
  soll(await ev(page, "S.map==='stadt'&&S.flags.fe===9&&!feDa()&&!FE.feuer&&!isNight()&&riss()===(S.riss||[]).length&&S.riss.length===2&&!auN()"), 'Ende'); await pruefe(page, abw, 'danach', 'stadt', 13, 9);
  await rede(page, abw, 'feemmi'); await rede(page, abw, 'feemmi'); await rede(page, abw, 'mara', 'burg'); soll(await flag('feMara') === 1, 'Mara später');
  if (f.w !== 'k') soll(await ev(page, "rfTaten('stadt').some(t=>/Lichterfest/.test(t[2]||t[0]||JSON.stringify(t)))"), 'Ruf');
  await ev(page, "S.lgVon=S.lgVon||null;S.map='rastplatz';placePlayer(12,8);0"); await sleep(400); await bis(page, ruhig, 20000); await pruefe(page, abw, 'Lager', 'rastplatz', 12, 8); await ev(page, 'placePlayer(11,5);0'); await bild('lager'); await rede(page, abw, 'fekette');
  // Lebkuchen heilt im Menü und im Kampf
  await ev(page, "S.map='stadt';placePlayer(13,9);S.party[0].hp=1;S.items={lebkuchen:2};run(itemMenu);0"); await sleep(300); for (const k of ['Enter', 'Enter']) { await page.keyboard.press(k); await sleep(250); } soll(await ev(page, 'S.items.lebkuchen===1&&S.party[0].hp>1'), 'Lebkuchen im Menü'); for (let i = 0; i < 3; i++) { await page.keyboard.press('Escape'); await sleep(150); } await bis(page, ruhig, 8000);
  // Unterstadt erinnert sich; später ohne Siegel
  for (const k of ['auTrine', 'auKuno', 'auJule']) { await ev(page, `run(()=>sz('${k}'));0`); await sleep(50); await bis(page, ruhig, 20000); }
  await ev(page, "Object.assign(S.flags,{auEnde:1,auKorn:2,route:1,rf1:1,rf2:1,maraBrief:1,stadtR:1});S.chap=4;S.seal=false;0"); await pruefe(page, abw, 'ohne Siegel', 'stadt', 13, 9); await ev(page, 'placePlayer(13,13);0'); await bild('spaeter');
  await rede(page, abw, 'felaterneS', 'stadt'); soll(await flag('feFund') === 1, 'Fund'); await rede(page, abw, 'felaterneS'); await rede(page, abw, 'feemmi'); await rede(page, abw, 'feemmi'); soll(await flag('feEmmi') === 2, 'Emmi ohne Siegel'); await rede(page, abw, 'mara', 'burg'); soll(await flag('feMara') === 2, 'Mara ohne Siegel');
  const T = await texte(page, f); fs.writeFileSync(path.join(OUT, f.name + '.txt'), T.join('\n')); log(f.name, abw.length ? 'ABWEICHUNGEN' : 'ok', abw.join('\n   ')); ergebnisse.push(...abw.map(a => f.name + ': ' + a)); await ctx.close();
}
// Alte Spielstände: einer aus Kapitel 3, dazu derselbe viel weiter (Fest als Erinnerung nachspielen)
async function alt() {
  const { ctx, page } = await seite({ name: 'alt', lang: 'de' }), abw = [], soll = (ok, t) => { if (!ok) abw.push(t); }, st = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
  const lade = async s => { const start = page.url(); await page.goto(new URL('stil.css', start).href); await page.evaluate(s => localStorage.setItem('sonnensiegel-v1', s), s); await page.goto(start); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); await page.keyboard.press('ArrowDown'); await sleep(150); await page.keyboard.press('Enter'); await warteAuf(page, "mode==='walk'&&!!S", 15000); await sleep(400); return await bis(page, ruhig, 60000) === 'ok'; };
  soll(await lade(st), 'Stand aus Kapitel 3 lädt nicht'); log('alt: Fest möglich?', await ev(page, "JSON.stringify([feDa(),feNachDa(),S.chap,S.map,auN(),!!S.flags.hexe,!!S.flags.bericht3])"));
  const k = JSON.parse(st), d = k.S || k; Object.assign(d.flags, { hexe: 1, bericht3: 1, auEnde: 1, auKorn: 1, route: 1, klamm: 1, endB: 1, rbSoll: 0 }); d.chap = 4; d.seal = false; d.map = 'stadt'; d.x = 13; d.y = 9; d.items = { trank: 1 };
  soll(await lade(JSON.stringify(k)), 'später Stand lädt nicht'); const vor = await ev(page, "JSON.stringify([S.map,S.chap,S.seal,S.gold,S.party.map(m=>m.id),S.riss])");
  soll(await ev(page, 'feNachDa()'), 'Erinnerung nicht angeboten: ' + await ev(page, 'JSON.stringify(S.flags)')); await wahl(page, [['Lichterkette', 0]]); await ev(page, '__R.vorgabe.push([/./,0]);run(memoMenu);0'); await bis(page, "S.map==='lichterfest'&&S.flags.feAnk===1&&" + ruhig, 60000); soll(await ev(page, "!!S.feR&&S.seal===true&&S.chap===3"), 'Nachspielen beginnt nicht');
  // Abbrechen ändert nichts
  await wahl(page, [['Erinnerung beenden', 1]]); await ev(page, 'placePlayer(26,8);S.dir=1;0'); await page.keyboard.down('ArrowRight'); await sleep(350); await page.keyboard.up('ArrowRight'); await bis(page, '!S.feR&&' + ruhig, 20000); soll(await ev(page, "JSON.stringify([S.map,S.chap,S.seal,S.gold,S.party.map(m=>m.id),S.riss])") === vor && await ev(page, 'feNachDa()'), 'Abbruch verändert den Stand');
  // Ganz durch, mit Laden mittendrin
  await wahl(page, [['Lichterkette', 0]]); await ev(page, 'run(memoMenu);0'); await bis(page, "S.map==='lichterfest'&&S.flags.feAnk===1&&" + ruhig, 60000); const mitte = await ev(page, 'JSON.stringify(S)'); soll(await lade(mitte), 'Laden mitten im Fest'); soll(await ev(page, "S.map==='lichterfest'&&!!S.feR"), 'Fest nach dem Laden');
  await ev(page, 'S.flags.feRing=1;S.items.lebkuchen=2;0'); await wahl(page, [['kleine Schatten', 0]]); await rede(page, abw, 'fehubert'); await rede(page, abw, 'feannegret'); await rede(page, abw, 'feblasius'); await bis(page, '!S.feR&&' + ruhig, 60000);
  soll(await ev(page, "JSON.stringify([S.map,S.chap,S.seal,S.gold,S.party.map(m=>m.id),S.riss])") === vor && await ev(page, "S.flags.fe===9&&S.flags.route===1&&S.flags.feKind===1&&S.gear.festsonne===1&&S.items.lebkuchen===2&&!feNachDa()"), 'Rückkehr: ' + await ev(page, "JSON.stringify([S.map,S.flags.fe,S.flags.feKind,S.gear.festsonne,S.items])"));
  log('alt', abw.length ? abw.join('\n') : 'ok'); ergebnisse.push(...abw.map(a => 'alt: ' + a)); await ctx.close();
}
const nur = ARG.nur && String(ARG.nur).split(',');
const alle_ = [{ name: 'orden-de', lang: 'de', lat: 2 }, { name: 'kreis-en', lang: 'en', fem: 1, w: 'k', wahl: 1, lat: 1 }, { name: 'allein-en', lang: 'en', w: 'allein', lat: 0 }];
await Promise.all([...alle_.filter(f => !nur || nur.includes(f.name)).map(f => lauf(f).catch(e => ergebnisse.push(f.name + ': ' + e))), ...(!nur || nur.includes('alt') ? [alt().catch(e => ergebnisse.push('alt: ' + e))] : [])]);
await browser.close(); server.close();
if (deutschReste.size) ergebnisse.push('Deutsch im Englischen: ' + [...deutschReste.keys()].slice(0, 20).join(' | '));
if (fehler.length) ergebnisse.push('Fehler: ' + [...new Set(fehler)].slice(0, 5).join('\n'));
console.log(ergebnisse.length ? 'NICHT BESTANDEN\n' + ergebnisse.join('\n') : 'BESTANDEN'); process.exit(ergebnisse.length ? 1 : 0);
