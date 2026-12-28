// Test für das Kartenspiel „Kerzen löschen“ (js/kartenspiel.js)
// Aufruf (im Ordner tests):  node kartenspiel-test.mjs   (--nur=de,en,handy,alt)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'kartenspiel'); fs.mkdirSync(OUT, { recursive: true });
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
  const ctx = await browser.newContext({ viewport: { width: f.b || 1000, height: f.h || 800 }, deviceScaleFactor: f.handy ? 2 : 1, hasTouch: !!f.handy, isMobile: !!f.handy, serviceWorkers: 'block' });
  await ctx.addInitScript(opt => { if (sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i', '1'); localStorage.setItem('sonnensiegel-opt', JSON.stringify(opt)); localStorage.setItem('sonnensiegel-mute', '1'); },
    { lang: f.lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => fehler.push(`${f.name}: ${String(e.stack || e).slice(0, 600)}`));
  page.on('console', m => { if (m.type() === 'error') fehler.push(`${f.name}: ${m.text().slice(0, 400)}`); });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Serana', 'Ivette', 'Oda', 'Almut', 'Runhild', 'Jutta', 'Lennart', 'Oskar', 'Grimbald', 'Balduin', 'Pia', 'Theda', 'Emil', 'Erlenbruch', 'Eschgrund', 'Alma', 'Gerold', 'Jorunn', 'Bente', 'Florian', 'Johanna', 'Paul', 'Ortwin', 'Rieke', 'Ekkehard', 'Elmar', 'Volkmar', 'Ottilie', 'Hartwig', 'Jobst', 'Lotte', 'Grete', 'Bertram', 'Wenzel', 'Fiete', 'Enno', 'Wiebke', 'Gesa', 'Jannik', 'Ole', 'Tilda', 'Fenja', 'Hauke', 'Ute', 'Clara', 'Kuno', 'Jule', 'Trine', 'Wendel', 'Grit', 'Hannes', 'Aurelian'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };


// ---------- Hilfen ----------
async function bis(page, bed, ms) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (await ev(page, bed).catch(() => false)) return 'ok';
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
const KAP = ch => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,rHirte:1,wsignal:1,wauftrag:1,wk:1,wf1:1,wf2:1,bericht:1,kessel:1,khaus:1,kgrab:1,kbanner:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,h_bond:1,ef1:1,ef2:1,ef3:1,ef4:1,tarek2:1,mineIn:1${ch > 2 ? ',hexe:1,ch3:1,archiv:1,archivar:1,archivIn:1,koloss:1,bericht3:1,seranaVerz:1,seranaFalle:1' : ''}});
  S.chap=${ch};S.seal=true;S.riss=['vogel','puppe'];S.pq={cassian:2,brann:2,ivette:2,sigrun:2,morla:2};S.bw=20;
  S.party=S.party.filter(m=>m.id==='kael');
  for(const id of ${ch > 2 ? "['brann','cassian','ivette','serana']" : "['lyra','brann','cassian','wolf']"})S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=${ch > 2 ? 24 : 18};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.bond={cassian:1};S.items.trank=20;S.map='feld';placePlayer(9,10);S.clk=20;save();return 1})()`;
// Kürzester Weg vom Eingang bis neben die Figur; stellt Kael davor
const HIN = (map, id, von) => `(()=>{S.map='${map}';placePlayer(${von});const M=MAPS.${map},es=ents(),z=es.find(e=>e.id==='${id}');if(!z)return 'fehlt';
  const zu=new Set(es.map(e=>e.x+','+e.y)),h=M.rows.length,w=M.rows[0].length,q=[[${von}]],s=new Set(['${von}'.replace(' ','')]);
  while(q.length){const[x,y]=q.shift();const d=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const X=x+d[i][0],Y=y+d[i][1];if(X===z.x&&Y===z.y){placePlayer(x,y);S.dir=i;return 'ok'}
    if(X<0||Y<0||X>=w||Y>=h||s.has(X+','+Y)||zu.has(X+','+Y)||SOLID.has(tileAt(M,X,Y)))continue;s.add(X+','+Y);q.push([X,Y])}}
  return 'kein Weg'})()`;



const VON = { taverne: '9,12' };
const ok = (n, b, m = '') => { ergebnisse.push([n, !!b, m]); log(b ? 'ok    ' : 'FEHLER', n, m); };
const GAESTE = ['tvlutz', 'tvalheit', 'tvtrude', 'tvwim', 'tvkapuze'];
// Startet etwas im Spiel, ohne darauf zu warten
const los = (page, code) => ev(page, `run(async()=>{${code}});0`);
const taste = async (page, a, ms = 120) => { await ev(page, `act('${a}');0`); await sleep(ms); };
const wahlDa = "!!(stack.length&&stack[stack.length-1].d&&stack[stack.length-1].d.classList.contains('kpw'))";
const askWahl = async (page, i) => { await warteAuf(page, "!!UI.querySelector('.menu.choice')"); await sleep(120); await ev(page, `UI.querySelector('.menu.choice button[data-j="${i}"]').click();0`); await sleep(120); };
const weiter = async (page, bed, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(page, bed)) return true; if (await ev(page, "!!stack.length&&!UI.querySelector('.menu')")) await ev(page, "act('ok');0"); __t(page); await sleep(90); } return false; };
const __t = page => ev(page, '__texte();0').catch(() => 0);
// Spielt die laufende Partie zu Ende. wie: 'klug' oder 'dumm'
async function partie(page, wie = 'klug', bild) {
  const t0 = Date.now(); let n = 0;
  while (Date.now() - t0 < 60000) {
    if (!await ev(page, "!!UI.querySelector('.kt')")) return n;
    if (await ev(page, wahlDa)) {
      if (bild && n === (bild.n || 0)) { await sleep(400); await shot(page, bild.name); }
      await ev(page, `(()=>{const h=stack[stack.length-1],B=[...h.d.querySelectorAll('button')].filter(b=>b.querySelector('.krt')),w=b=>[...b.querySelectorAll('.kz b')].map(x=>+x.textContent);
        const def=UI.querySelector('.ksag').classList.contains('ro'),gut=B.filter(b=>b.querySelector('.krt.gut'));let b;
        if('${wie}'==='dumm')b=B[0];else if(!def)b=B.sort((p,q)=>w(q)[0]-.6*w(q)[1]-w(p)[0]+.6*w(p)[1])[0];else b=(gut.length?gut:B).sort((p,q)=>w(p)[0]+w(p)[1]-w(q)[0]-w(q)[1])[0];b.click();return 1})()`); n++;
    } else if (await ev(page, "!!stack.length&&!UI.querySelector('.menu')")) await ev(page, "act('ok');0");
    __t(page); await sleep(80);
  }
  return -1;
}

async function voll(f) {
  const { ctx, page } = await seite(f);
  await ev(page, KAP(f.ch || 3));
  // Bekannte Gegner wie in einem alten Spielstand: nur S.bes, noch kein S.karten
  await ev(page, "S.bes={};for(const id of ['hund','laeufer','laeuferin','grau','hirte','bandit','raeuber','schleim','kraehe','golem','spinne','netz','gischt','hauke','moorleiche','bertold','krabbe','vampir','minenwyrm','skelett'])S.bes[id]={s:1,k:1};S.bes.mondlose={s:1};delete S.karten;S.riss=[];S.seal=true;S.gold=500;0");
  ok(f.name + ': Karten aus altem Spielstand', await ev(page, "kpMeine().length===20&&!kpMeine().includes('mondlose')&&kpStapel().length===7&&kpStapel().filter(kpBoss).length===1"));
  await ev(page, "S.map='stadt';placePlayer(22,16);0"); await los(page, "await go('taverne',9,12)");
  await weiter(page, "!!S.flags.kpRuf&&!busy&&!stack.length&&mode==='walk'");
  // Lutz ansprechen: ein Satz, dann Regeln, dann Auswahl
  const hin = await ev(page, HIN('taverne', 'tvlutz', VON.taverne)); await ev(page, "act('ok');0");
  ok(f.name + ': Lutz erreichbar', hin === 'ok', hin);
  await weiter(page, "!!UI.querySelector('.kpr')"); await sleep(250); await shot(page, f.name + '-regeln'); await ev(page, "act('ok');0");
  await askWahl(page, 1); await weiter(page, wahlDa); await sleep(300); await shot(page, f.name + '-stapel');
  // Karte weglegen, zweiter Boss abgelehnt, achte Karte abgelehnt
  const st = async () => +(await ev(page, "UI.querySelector('.kpt').textContent.match(/\\d/)[0]"));
  const tipp = async id => { await ev(page, `[...stack[stack.length-1].d.querySelectorAll('button')].find(b=>b.querySelector('.kn')&&b.querySelector('.kn').textContent===kpName('${id}')).click();0`); await sleep(150); };
  const s7 = await ev(page, 'kpS().stapel.slice()'), frei = await ev(page, 'kpMeine().find(id=>!kpS().stapel.includes(id)&&!kpBoss(id))'), boss2 = await ev(page, 'kpMeine().find(id=>!kpS().stapel.includes(id)&&kpBoss(id))'), kein = s7.find(x => !['hirte', 'hauke', 'bertold', 'minenwyrm'].includes(x));
  await tipp(frei); const a = await st(); await tipp(kein); const b = await st(); await tipp(boss2); const c = await st(); await tipp(frei); const d = await st();
  ok(f.name + ': Stapel bauen', a === 7 && b === 6 && c === 6 && d === 7, [a, b, c, d].join());
  await tipp(frei); await taste(page, 'cancel', 300);
  ok(f.name + ': Rest aufgefüllt', await ev(page, 'S.karten.stapel.length===7'));
  // Partie um 25 Gold
  await askWahl(page, 0); const g0 = await ev(page, 'S.gold'); await askWahl(page, 2); await sleep(200);
  ok(f.name + ': Einsatz sofort weg', await ev(page, 'S.gold') === g0 - 25);
  const n = await partie(page, 'klug', { name: f.name + '-tisch', n: 2 }); ok(f.name + ': Partie läuft durch', n === 6, 'Züge ' + n);
  const g1 = await ev(page, 'S.gold'); ok(f.name + ': Gold stimmt', [g0 - 25, g0, g0 + 25].includes(g1), `${g0} -> ${g1}`);
  await weiter(page, "!!UI.querySelector('.menu.choice')"); await askWahl(page, 3); await weiter(page, "!busy&&!stack.length");
  await ev(page, '(()=>{const st=window.setTimeout;window.setTimeout=(f,ms,...a)=>st(f,ms*.12,...a)})();0');
  // Alle Gäste schlagen (mit gezinktem Zufall: sie bekommen schwache Karten)
  await ev(page, "window.__kg=kpGegner;kpGegner=g=>kpPool().sort((a,b)=>kpSumme(a)-kpSumme(b)).filter(id=>!kpKippt(id)&&!kpBoss(id)).slice(0,7);S.karten.stapel=kpAuto(kpMeine());0");
  await los(page, "await kpSpielen('tvkapuze')"); await sleep(300);
  ok(f.name + ': Gast mit Kapuze wartet', !await ev(page, "!!UI.querySelector('.menu.choice')")); await weiter(page, '!busy&&!stack.length');
  for (const g of GAESTE) {
    for (let v = 0; v < 6 && !await ev(page, `!!S.karten.sieg.${g}`); v++) {
      await los(page, `await kpSpielen('${g}')`); await askWahl(page, 0); await askWahl(page, 0); await partie(page);
      if (await ev(page, `!!S.karten.sieg.${g}`)) { await weiter(page, "!!UI.querySelector('.kpneu')"); await sleep(250); if (g === 'tvkapuze') await shot(page, f.name + '-neue-karte'); }
      await weiter(page, "!!UI.querySelector('.menu.choice')"); await askWahl(page, 3); await weiter(page, '!busy&&!stack.length');
    }
    ok(f.name + ': Sieg gegen ' + g, await ev(page, `!!S.karten.sieg.${g}&&kpMeine().includes(KP_GAST.${g}.karte)`));
  }
  ok(f.name + ': alle geschlagen', await ev(page, '!!S.flags.kpAlle'));
  await ev(page, 'kpGegner=__kg;0');
  // Wim: falsch beschuldigen und erwischen
  await ev(page, "kpWimWann=()=>1;0");
  await los(page, "window.__e=await kpPartie('tvwim')");
  let gesehen = [], falschGerufen = false, erwischt = false; const t0 = Date.now();
  while (Date.now() - t0 < 60000 && await ev(page, "!!UI.querySelector('.kt')")) {
    const er = await ev(page, "(()=>{const k=UI.querySelector('.kfeld .re .kn');return k?k.textContent:null})()");
    if (await ev(page, wahlDa)) {
      const ruf = await ev(page, "stack[stack.length-1].d.querySelectorAll('button:not(:has(.krt))').length");
      if (er && ruf && gesehen.includes(er)) { const k0 = await ev(page, "UI.querySelectorAll('.er .an').length"); if (f.ruf) await shot(page, f.name + '-wim'); await ev(page, "[...stack[stack.length-1].d.children].at(-1).click();0"); await sleep(150); erwischt = await ev(page, "UI.querySelectorAll('.er .an').length") === Math.max(0, k0 - 1); await weiter(page, wahlDa + "||!UI.querySelector('.kt')"); continue; }
      if (er) gesehen.push(er);
      await ev(page, "[...stack[stack.length-1].d.querySelectorAll('button')].find(b=>b.querySelector('.krt')).click();0"); await sleep(120);
      const e2 = await ev(page, "(()=>{const k=UI.querySelector('.kfeld .re .kn');return k?k.textContent:null})()"); if (e2) gesehen.push(e2);
    } else if (await ev(page, "!!stack.length&&!UI.querySelector('.menu')")) await ev(page, "act('ok');0");
    await sleep(80);
  }
  ok(f.name + ': Wim erwischt', erwischt); await weiter(page, '!busy&&!stack.length');
  await los(page, "window.__e=await kpPartie('tvwim')"); await weiter(page, "!!UI.querySelector('.kpw button:not(:has(.krt))')||false", 100);
  for (let i = 0; i < 100 && !falschGerufen; i++) { if (await ev(page, wahlDa)) { if (await ev(page, "stack[stack.length-1].d.querySelectorAll('button:not(:has(.krt))').length")) { await ev(page, "[...stack[stack.length-1].d.children].at(-1).click();0"); await sleep(300); falschGerufen = await ev(page, "UI.querySelectorAll('.ich .an').length<=2&&!!UI.querySelector('.dlg')"); break; } await ev(page, "stack[stack.length-1].d.querySelector('button').click();0"); } await sleep(150); }
  ok(f.name + ': falsche Anschuldigung kostet', falschGerufen);
  // Aufgeben
  await weiter(page, wahlDa); await taste(page, 'cancel', 250); await askWahl(page, 1); await weiter(page, "!busy&&!stack.length&&!UI.querySelector('.kt')");
  ok(f.name + ': Aufgeben', await ev(page, '__e===-1'));
  // Goldgrenze
  await ev(page, "S.flags.kpGoldK=S.chap;S.flags.kpGold=300;0"); await los(page, "await kpSpielen('tvtrude')"); await askWahl(page, 0); await weiter(page, "!!UI.querySelector('.kt')"); const gg = await ev(page, 'S.gold'); await partie(page);
  ok(f.name + ': Goldgrenze', await ev(page, 'S.gold') === gg); await weiter(page, "!!UI.querySelector('.menu.choice')"); await askWahl(page, 3); await weiter(page, '!busy&&!stack.length');
  // Siegel ab: Karten kippen
  await ev(page, "S.seal=false;S.flags.route=1;0");
  ok(f.name + ': Karten kippen', await ev(page, "kpKippt('laeufer')&&kpWert('laeufer')[0]===1&&kpWert('laeufer')[1]>=6&&!kpKippt('golem')"));
  await los(page, "await kpKipp();await kpStapelMenu()"); await weiter(page, wahlDa); await sleep(300); await shot(page, f.name + '-gekippt'); await taste(page, 'cancel', 200); await weiter(page, '!busy&&!stack.length');
  // Trophäe im Lager
  await ev(page, "S.chap=4;S.map='rastplatz';placePlayer(13,5);S.dir=0;lgSync();0"); await sleep(700); await shot(page, f.name + '-lager');
  ok(f.name + ': Trophäe steht frei', await ev(page, "(()=>{let r=true;for(const st of[1,2,3,4]){S.lager.st=st;for(const id in LG_ZELT)S.lager.da[id]=1;const e=ents(),k=e.filter(q=>q.x===KP_PLATZ[0]&&q.y===KP_PLATZ[1]);r=r&&k.length===1&&k[0].id==='kpkerze'}return r&&!SOLID.has(tileAt(MAPS.rastplatz,...KP_PLATZ))})()"));
  // Neues Spiel+ behält die Karten, Speichern und Laden auch
  ok(f.name + ': Neues Spiel+', await ev(page, "(()=>{const c=mkCarry(),alt=S,i=intro;intro=async()=>{};startNG(c,0);const r=!!S.flags.kpAlle&&!!S.karten.sieg.tvwim&&S.karten!==alt.karten&&kpMeine().includes('kpnox');S=alt;intro=i;return r})()"));
  await texte(page, f); await ctx.close();
}
// Kaum Gegner besiegt: geliehene Karten, und jeder Gast bekommt sieben verschiedene mit höchstens einem Boss
async function leer(f) {
  const { ctx, page } = await seite(f); await ev(page, KAP(2)); await ev(page, 'S.bes={};delete S.karten;0');
  ok('leer: geliehene Karten', await ev(page, "kpMeine().length>=7&&kpStapel().length===7"));
  ok('leer: Gäste verraten nichts', await ev(page, "(()=>{for(let i=0;i<60;i++)for(const g in KP_GAST){const d=kpGegner(g);if(new Set(d).size!==7||d.filter(kpBoss).length>1||d.some(id=>!KP_FREI.includes(id)))return false}return true})()"));
  ok('leer: alle Bilder', await ev(page, "Object.keys(EN).concat(Object.keys(KP_EXTRA)).every(id=>/^blob:/.test(kpBild(id))&&kpWert(id).every(v=>v>0&&v<12))"));
  const t = await ev(page, "(()=>{kpBilder.clear();const t=performance.now();Object.keys(EN).forEach(kpBild);return performance.now()-t})()"); log('alle Bilder zeichnen ms', Math.round(t));
  // Stärke: ein überlegter Spieler gegen jeden Gast
  const sim = await ev(page, `(()=>{const R={};const all=Object.keys(EN).filter(id=>!/^(gb|rw|abw|abm|abf|kg|w[a-z]{4,6}$)/.test(id));
   const reihe=['hund','laeufer','laeuferin','grau','hirte','bandit','banditin','raeuber','jost','kraehe','kraehenkoenigin','schleim','skelett','spinne','schrat','wurzler','scheuche','kroete','harpyie','golem'],k2=['netz','gischt','salz','hauke','schnee','frostwolf','frosttroll','gunnar','moorleiche','sumpfhexe','irrlicht2','bertold','krabbe','schlick','alraune','eisgeist','moorhexe','sirene','aschhund','aschwurm','schatten','werwolf','vampir','minenwyrm'],k3=['ratte','gefangen','fluester','koloss','dorn','pilz','hexe','tinte','archivar','kultist','kultistin','fackelgeist','hungerschatten','vampirin','nachtmahr','halbwolf','huegelkoenig','silberjaeger'],k4=['ritter','inquis','horn','kerze','waechter','tarek','kritter','wolfsritter','veit'];
   const mg=(ch)=>[...reihe,...k2.slice(0,ch>2?99:10),...(ch>2?k3.slice(0,ch>3?99:9):[]),...(ch>3?k4:[])];
   for(const ch of[2,3,4])for(const wie of['klug','einfach'])for(const g in KP_GAST){S.chap=ch;S.seal=ch<4;S.riss=[];S.bes={};for(const id of mg(ch))S.bes[id]={s:1,k:1};delete S.karten;S.karten={stapel:[],sieg:{},da:{}};{const m=new Map(),a=window.__kw=window.__kw||kpWert;kpWert=id=>{let v=m.get(id);if(!v)m.set(id,v=a(id));return v}}let w=0,u=0;const N=200;
    for(let n=0;n<N;n++){const ich=kpAuto(kpMeine()),er=kpGegner(g),k=[3,3],G=KP_GAST[g],erst=n%2;let wi=0;const lag=[];const W=pick([1,2]);
     for(let r=0;r<6;r++){if(r%2===erst){const a=kpKiA(wie==='klug'?2:1,ich);ich.splice(ich.indexOf(a),1);const b=kpKiV(G.ki,er,kpWert(a)[0]);er.splice(er.indexOf(b),1);lag.push(b);if(kpWert(a)[0]>kpWert(b)[1])k[1]--}
      else{let a;if(g==='tvwim'&&wi++===W&&lag.length)a=kpMax(lag,v=>v[0]);else{a=kpKiA(G.ki,er);er.splice(er.indexOf(a),1);lag.push(a)}const b=kpKiV(wie==='klug'?2:1,ich,kpWert(a)[0]);ich.splice(ich.indexOf(b),1);if(kpWert(a)[0]>kpWert(b)[1])k[0]--}}
     let e=Math.sign(k[0]-k[1]);if(!e)e=kpStechen(ich[0],kpMax(er,v=>v[0]+v[1]));if(e>0)w++;if(!e)u++}
    R[ch+wie]=(R[ch+wie]||'')+' '+KP_GAST[g].kurz+' '+Math.round(w/N*100)+'%('+Math.round(u/N*100)+')'}return R})()`);
  for (const k in sim) log('Siegquote Kap.', k, sim[k]);
  await ctx.close();
}
const LAEUFE = {
  de: () => voll({ name: 'de', lang: 'de', ruf: 1 }), en: () => voll({ name: 'en', lang: 'en', fem: 1 }),
  handy: () => voll({ name: 'handy', lang: 'de', handy: 1, b: 390, h: 844, ch: 2 }), klein: () => voll({ name: 'klein', lang: 'en', handy: 1, b: 375, h: 667 }), quer: () => voll({ name: 'quer', lang: 'de', handy: 1, b: 844, h: 390 }),
  leer: () => leer({ name: 'leer', lang: 'de' })
};
const nur = ARG.nur ? String(ARG.nur).split(',') : Object.keys(LAEUFE);
for (let i = 0; i < nur.length; i += 3) await Promise.all(nur.slice(i, i + 3).map(n => LAEUFE[n]().catch(e => { fehler.push(n + ': ' + e.message); })));
await browser.close(); server.close();
console.log('\nSkriptfehler:', fehler.length, fehler.slice(0, 8)); console.log('Deutsch im Englischen:', [...deutschReste.keys()].slice(0, 20));
const s = ergebnisse.filter(r => !r[1]); console.log(`${ergebnisse.length - s.length} von ${ergebnisse.length} bestanden`); process.exit(s.length || fehler.length || deutschReste.size ? 1 : 0);
