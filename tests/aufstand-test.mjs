// Test für das Kapitel „Das Brot von Aurenhall“ (js/aufstand.js, js/unterstadt.js)
// Aufruf (im Ordner tests):  node aufstand-test.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'aufstand'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Bartel', 'Rosine', 'Mattis', 'Klaas', 'Berte', 'Ilse', 'Pauline', 'Gustl', 'Nele', 'Wigand', 'Jorg', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia'];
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
// Stand kurz vor dem Kapitel. w: '' (Orden), 'k' oder 'd'
const KAP = (w, frei, ng) => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,rHirte:1,wsignal:1,wauftrag:1,wk:1,wf1:1,wf2:1,bericht:1,kessel:1,khaus:1,kgrab:1,kbanner:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,ef1:1,ef2:1,ef3:1,ef4:1,tarek2:1,hexe:1,ch3:1,benedikt:1,hedda:1,severus2:1,severus:1,rj:9,bericht3:1,gift2:1,archiv:1,archivar:1,koloss:1,kgate:1,minenwyrm:1,mineLeute:1,mineLied:1,tw5:1});for(const k in MAPS)if(k!=='kornkeller'&&MAPS[k].enc)try{MAPS[k].enc=null}catch{}
  S.tmax=6;S.chap=3;S.ng=${ng ? 1 : 0};S.seal=${!frei};S.riss=['vogel','puppe','kinder','lied','grab','brief'];
  ${w === 'k' ? "Object.assign(f,{bund:'kreis',titel_kreis:1,ruf_kreis:3,hk:1,hsDa_k:1,hs_kreis:1,hkS1:1,hkS2:1,hkS3:1});" : w === 'd' ? "Object.assign(f,{bund:'daemmerung',titel_daemmerung:1,kontakt_daemmerung:3,kdaem:1,nyra:1,hd:1,hsDa_d:1,hs_daemmerung:1,hdF1:1,hdF2:1,hdF3:1});" : "f.bund='';"}
  for(const id of ['lyra','brann','cassian','serana','wolf'])if(!has(id)&&S.party.length<5)S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=26;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.items.aether=10;S.gold=500;const [m,x,y]=${w === 'k' ? "['wald',10,10]" : w === 'd' ? "['kessel',12,12]" : "['stadt',13,12]"};S.map=m;placePlayer(x,y);S.clk=20;save();return hsWeg()+'|'+auFaellig()})()`;
const LAGE = "JSON.stringify({m:S.map,x:S.x,y:S.y,au:S.flags.au,w:S.flags.auW,ziel:goalTgt()&&goalTgt().t,gp:goalPoint(),br:auBruecken(),d:S.flags.auDorte,k:S.flags.auKorn,l:S.flags.auLos,riss:S.riss.filter(r=>r.startsWith('au')),overs:__R.overs})";
const wahl = a => `__R.vorgabe=${JSON.stringify(a)}.map(([r,i])=>[new RegExp(r),i]);0`;
// Feste Antworten; k = Nummer der Wahl
const ANTW = f => [['Dem Ruf|Answer the King', 0], ['Neues Spiel|New Game', f.skip ? 1 : 0], ['Kellerluke|cellar hatch', 0], ['spät geworden|getting late', 0], ['Die Schatten warten|shadows are waiting', f.los || 0], ['Hungerkönigin\\?|Hunger Queen\\?', f.dorte || 0], ['mit dem Korn|of the grain', f.korn || 0], ['Fackel über|torch above', f.korn || 0], ['mitnehmen|take with them', f.korn || 0], ['Fallgitter|portcullis', f.dorte || 0], ['Was tut Kael|What does Kael', 0], ['anlegen|Equip|equip', 0]];

async function spiel(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0');
  const vor = await ev(page, KAP(f.w || '', f.frei, f.ng)); if (vor !== `${f.w || ''}|${f.w || 'o'}`) abw.push('Beginn nicht fällig: ' + vor);
  await ev(page, wahl(ANTW(f)));
  if (f.w) { // Kreis und Dämmerung: Hedda bzw. Imperia ansprechen
    await ev(page, `S.map='${f.w === 'k' ? 'wurzelgrund' : 'glashalle'}';placePlayer(...Object.values((()=>{const e=ents().find(e=>e.id==='${f.w === 'k' ? 'hedda' : 'ignacius'}');return{x:e.x,y:e.y+1}})()));0`);
    await sleep(500); await ev(page, f.w === 'k' ? 'run(hsRitualKreis);0' : 'run(hsImperia);0');
  } else await ev(page, 'run(onStep);0');
  await sleep(500);
  const t0 = Date.now(), gesehen = new Set(); let letzte = '', seit = Date.now();
  while (true) {
    const r = await ev(page, '__bot()').catch(e => 'fehler ' + e.message);
    const L = JSON.parse(await ev(page, `JSON.stringify([S.flags.au||0,auBruecken(),!!S.flags.auEnde,!!S.flags.auSkip,S.map,!!B&&!!UI.querySelector('.menu.cmd'),B?B.en.map(e=>e.id).join('+'):'',${ruhig},auZahl(AU_BROT)+auZahl(AU_LAMPE)+auZahl(AU_NEST.map(n=>n[0]))+'/'+(S.flags.auGa||0)+(S.flags.auR1||0)+(S.flags.auFeier||0)+(S.flags.auKW||0)])`));
    const key = `${L[0]}-${L[4]}-${L[1]}`; // Bilder: jede neue Lage und jeder Kampf
    if (f.bild) {
      if (L[7] && !gesehen.has(key)) { gesehen.add(key); await sleep(1500); await shot(page, `${f.name}-${String(gesehen.size).padStart(2, '0')}-${key}`); }
      if (L[5] && !gesehen.has(L[6])) { gesehen.add(L[6]); await sleep(300); await shot(page, `${f.name}-kampf-${L[6]}`); }
    }
    const neu = JSON.stringify([L[0], L[1], L[4], L[8], L[6]]); if (neu !== letzte) { if (ARG.laut) log(f.name, neu); letzte = neu; seit = Date.now(); }
    if (L[7] && (L[2] || L[3])) break;
    if (Date.now() - seit > (L[6] ? 400000 : 90000)) { abw.push('steckt fest: ' + await ev(page, LAGE)); await shot(page, f.name + '-fest'); break; }
    if (Date.now() - t0 > 1500000) { abw.push('Zeit um'); break; }
    await sleep(r === 'warten' ? 50 : 20);
  }
  const L = JSON.parse(await ev(page, LAGE)); log(f.name, JSON.stringify(L), Math.round((Date.now() - t0) / 1000) + ' s');
  if (f.skip) { if (L.au) abw.push('trotz Überspringen begonnen'); }
  else {
    const soll = { '': ['aubrot', 'aubann', 'auduett', 'auschuerze'], k: ['aubrot', 'aubann', 'aufalle'], d: ['aubrot', 'aubann', f.korn ? 'auschuerze' : 'auasche'] }[f.w || ''];
    for (const r of soll) if (!f.frei && !L.riss.includes(r)) abw.push('Riss fehlt: ' + r);
    if (L.k !== f.sollK) abw.push(`Korn ${L.k} statt ${f.sollK}`); if (L.d !== f.sollD) abw.push(`Dorte ${L.d} statt ${f.sollD}`);
    if (await ev(page, 'chapName(S)') !== 'Kapitel 4 · Das Brot von Aurenhall') abw.push('Kapitelname');
    if (await ev(page, 'riss()') > 20) abw.push('mehr als 20 Risse');
    // Danach: Unterstadt und Speicher ansehen und jede Figur ansprechen
    for (const [m, x, y] of [['unterstadt', 14, 2], ['stadt', 13, 13], ['korn', 10, 15]]) {
      await ev(page, `S.map='${m}';placePlayer(${x},${y});0`); await sleep(700); if (f.bild) await shot(page, `${f.name}-danach-${m}`);
      const n = await ev(page, 'ents().filter(e=>/^au/.test(e.id)&&e.talk&&e.id!=="autor").length');
      for (let i = 0; i < n; i++) { await ev(page, `{const e=ents().filter(e=>/^au/.test(e.id)&&e.talk&&e.id!=="autor")[${i}];if(e)run(e.talk);0}`); await sleep(60); if (await bis(page, ruhig, 60000) !== 'ok') abw.push(m + ' danach endet nicht: ' + i); }
    }
  }
  if (await ev(page, "ents().some(e=>e.id==='aubote')||!!auZiel()")) abw.push('Ziel bleibt stehen');
  if (!f.w && !await ev(page, 'S.map="feld",ch3Open()')) abw.push('Klamm nicht offen');
  if (f.lang === 'en') for (const t of JSON.parse(await ev(page, `JSON.stringify([...TB.filter(e=>/^au/.test(e.k)).flatMap(e=>[e.n,...(e.t||[]),...Object.values(e.b||{})]),...Object.keys(RISS_K).filter(k=>/^au/.test(k)).map(k=>RISS_K[k]),...['hungerschatten','fackelgeist','kellerratte','rattenkoenig','schattenpaar','hungerkoenigin','torhauptmann'].flatMap(k=>[EN[k].n,EN[k].tn,...LORE[k],...EN[k].lines,...(PHASE[k]||[]),...(BOSSRUF[k]||[])]),...['goldaehre','brotbeutel','aschering'].map(k=>EQ[k].n),...['unterstadt','kornkeller','korn'].map(k=>MAPS[k].name||'')].filter(x=>typeof x==='string').map(t=>gT(t)))`))) if (deutsch(t)) deutschReste.set(t, f.name + ' (Listen)');
  const alle = await texte(page, f);
  if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
  if (alle.some(t => /undefined|NaN/.test(t))) abw.push('undefined im Text: ' + alle.find(t => /undefined|NaN/.test(t)));
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.filter(t => /\bKael\b/.test(t)).slice(0, 4).join(' / '));
  if (L.overs) abw.push('Hinweis: ' + L.overs + ' Niederlagen (Auto-Kampf)');
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}

// Alte Spielstände: Kapitel 3 vor und nach der Klamm; Nachspielen über „Erinnerungen“ und zurück
async function alt() {
  const f = { name: 'altstand', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  const laden = async () => { await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(250); } await bis(page, ruhig, 30000); };
  const roh = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
  await ev(page, `localStorage.setItem('sonnensiegel-v1',${JSON.stringify(roh)});0`); await laden();
  log('alter Stand', await ev(page, "JSON.stringify([S.map,S.chap,auFaellig(),auNachDa(),ch3Open(),S.flags.klamm||0,chapName(S)])"));
  if (await ev(page, 'S.flags.au||S.flags.auEnde')) abw.push('alter Stand hat schon Kapitelstand');
  // schon in der Klamm: kein Ruf, aber Nachspielen möglich
  await ev(page, "Object.assign(S.flags,{hexe:1,klamm:1,stein:1});S.chap=3;S.map='stadt';placePlayer(13,12);save();0");
  if (await ev(page, 'auFaellig()')) abw.push('Ruf trotz Klamm'); if (!await ev(page, 'auNachDa()')) abw.push('Nachspielen fehlt');
  const v = await ev(page, "JSON.stringify([S.map,S.x,S.y,S.gold,S.riss.length,S.party.length,S.chap,S.flags.klamm])");
  await ev(page, wahl(ANTW(f))); await ev(page, 'run(auNachspiel);0'); await sleep(800);
  if (await bis(page, ruhig + '&&S.flags.au>0', 90000) !== 'ok') abw.push('Nachspiel beginnt nicht: ' + await ev(page, LAGE));
  if (!await ev(page, '!!S.auR')) abw.push('alter Stand nicht aufgehoben');
  await shot(page, 'altstand-nachspiel'); await ev(page, 'save();0'); await laden();
  if (!await ev(page, '!!S.auR&&S.flags.au>0')) abw.push('Nachspiel nach dem Laden weg');
  await ev(page, 'run(()=>auZurueck(false));0'); await sleep(600); await bis(page, ruhig, 60000);
  const z = await ev(page, "JSON.stringify([S.map,S.x,S.y,S.gold,S.riss.length,S.party.length,S.chap,S.flags.klamm])");
  if (v !== z) abw.push(`Rückkehr: ${v} wird ${z}`); if (await ev(page, '!!S.auR||!!S.flags.au')) abw.push('Reste nach Rückkehr'); if (!await ev(page, 'auNachDa()')) abw.push('nach Abbruch nicht mehr spielbar');
  // ganz zu Ende: die Rückkehr merkt sich das
  await ev(page, 'run(auNachspiel);0'); await sleep(800); await bis(page, ruhig + '&&S.flags.au>0', 90000); await ev(page, 'S.flags.auKorn=2;run(auSchluss);0'); await sleep(800); await bis(page, ruhig, 60000);
  if (await ev(page, '!S.flags.auGespielt||!!S.auR||S.map!=="stadt"')) abw.push('Ende des Nachspielens falsch');
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
// Abspann, Helfer in der Kathedrale, Erinnerungen-Menü und Bilder der Angriffe
async function rest(lang) {
  const f = { name: 'rest-' + lang, lang }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP('', false)); await ev(page, "Object.assign(S.flags,{au:7,auW:'o',auEnde:1,auLos:1,auDorte:1,auKorn:1});0");
  const r = JSON.parse(await ev(page, `(()=>{const aus=[],t=[],bild=document.createElement('canvas');bild.width=ABS_W*3;bild.height=ABS_H*6;const q=bild.getContext('2d');let z=0;
    for(const art of ['licht','wahrheit','urteil','wandel','hain','nacht'])for(const d of [1,2,3])for(const k of [1,2,3]){S.flags.auDorte=d;S.flags.auKorn=k;let T;try{T=absTafeln(art)}catch(e){aus.push(art+': '+e.message);continue}
      const i=T.findIndex(x=>x.n==='Die Unterstadt');if(i<0||!T[i+1]){aus.push(art+' ohne Unterstadt');continue}
      for(const x of T.slice(i,i+2)){for(const p of x.p||[])if(!ABS_P[p[0]])aus.push(art+': '+p[0]);for(const g of x.f||[])if(!absLook(g[0]))aus.push(art+': Figur '+g[0]);t.push(gT(x.t))}
      if(k===1){const c=document.createElement('canvas');c.width=ABS_W;c.height=ABS_H;if(d===1){absZeichnen(c,T[i],900);q.drawImage(c,0,z*ABS_H)}if(art==='wahrheit'){absZeichnen(c,T[i+1],900);q.drawImage(c,ABS_W,(d-1)*ABS_H)}if(d===3)z++}}
    return JSON.stringify({aus,t:[...new Set(t)],b:bild.toDataURL()})})()`));
  abw.push(...r.aus); fs.writeFileSync(path.join(OUT, `abspann-${lang}.png`), Buffer.from(r.b.split(',')[1], 'base64'));
  if (lang === 'en') for (const t of r.t) if (deutsch(t)) deutschReste.set(t, f.name);
  // Zutaten, Goldene Ähre und Zahlen im Englischen
  if (lang === 'en') { const g = await ev(page, "gT('Erhalten: Goldene Ähre!')+'|'+gT('Rattenkönig: Goldzahn!')+'|'+gT('Schmiede · 50 Gold')+'|'+gT('50 Gold.')"); log(g); if (/hre|zahn|Gold/.test(g.replace('Golden Wheat Ear', '').replace('Gold Tooth', ''))) abw.push('Übersetzung: ' + g); }
  // Helfer in der Kathedrale
  for (const w of ['o', 'k']) { await ev(page, `Object.assign(S.flags,{auW:'${w}',auKorn:2,auDorte:3});delete S.flags.domHilfe;S.map='dom';window.__tr=S.items.trank||0;run(domHelfer);0`); await sleep(300); if (await bis(page, ruhig, 60000) !== 'ok') abw.push('Domhelfer endet nicht'); if (await ev(page, '(S.items.trank||0)<__tr+2')) abw.push('Domhelfer bringt nichts'); }
  // Briefe des Königs
  for (const k of [2, 3]) { await ev(page, `S.flags.auKorn=${k};S.map='stadt';run(()=>koenigsBrief(4));0`); await sleep(300); if (await bis(page, ruhig, 60000) !== 'ok') abw.push('Brief endet nicht'); }
  // Erinnerungen-Menü bei übersprungenem Kapitel
  await ev(page, "for(const k of ['au','auW','auEnde'])delete S.flags[k];S.flags.auSkip=1;run(memoMenu);0"); await sleep(700); await shot(page, `rest-${lang}-erinnerungen`);
  const m = await ev(page, "document.querySelector('#ui').innerText"); if (!/Brot von Aurenhall|Bread of Aurenhall/.test(m)) abw.push('Nachspielen fehlt im Menü');
  if (lang === 'en' && deutsch(m)) deutschReste.set(m.slice(0, 200), f.name + ' Menü');
  await texte(page, f);
  ergebnisse.push({ name: f.name, abw, texte: r.t }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
// Bilder vom Bann und von den großen Angriffen
async function bilder() {
  const f = { name: 'bilder', lang: 'de' }, abw = []; log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, KAP('', false)); await ev(page, "Object.assign(S.flags,{au:4,auW:'o'});S.map='stadt';placePlayer(13,11);S.dir=0;0"); await sleep(900); await shot(page, 'bild-bann-1');
  await ev(page, 'S.flags.auBan=1;0'); await sleep(300); await shot(page, 'bild-bann-2'); await ev(page, 'S.flags.au=5;S.map="unterstadt";0');
  for (const [id, map] of [['rattenkoenig', 'kornkeller'], ['schattenpaar', 'unterstadt'], ['hungerkoenigin', 'korn'], ['torhauptmann', 'unterstadt']]) {
    await ev(page, `S.map='${map}';for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}run(()=>battle(['${id}'],{boss:1,noFlee:1}));0`);
    if (!await warteAuf(page, '!!B&&!!UI.querySelector(".menu.cmd")', 20000)) { abw.push(id + ': Kampf beginnt nicht'); break; }
    for (const [i, a] of JSON.parse(await ev(page, `JSON.stringify(Object.keys(BA_BILD.${id}))`)).entries()) {
      await ev(page, `{const e=B.en[0];window.__z=0;bossZeig(e,FAEH.${id}.find(x=>x.n[0]===${JSON.stringify(a)}),B.pa[0],BA_BILD.${id}[${JSON.stringify(a)}]).then(()=>__z=1);0}`);
      for (let n = 1; n <= 5; n++) { await sleep(n < 3 ? 550 : 300); await shot(page, `bild-${id}-${i}-${n}`); }
      if (!await warteAuf(page, '__z===1', 15000)) abw.push(a + ' endet nicht');
    }
    if (await bis(page, ruhig, 200000) !== 'ok') abw.push(id + ' endet nicht');
  }
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  { name: 'orden-de', lang: 'de', los: 0, dorte: 0, korn: 0, sollD: 1, sollK: 1, bild: 1 },
  { name: 'kreis-de', lang: 'de', w: 'k', dorte: 0, korn: 0, sollD: 3, sollK: 2, bild: 1 },
  { name: 'daemmerung-de', lang: 'de', w: 'd', korn: 0, sollD: 1, sollK: 3, bild: 1 },
  { name: 'orden-en-kaela', lang: 'en', fem: 1, los: 1, dorte: 1, korn: 1, sollD: 2, sollK: 2 },
  { name: 'kreis-en-kaela', lang: 'en', fem: 1, w: 'k', dorte: 1, korn: 1, sollD: 2, sollK: 1 },
  { name: 'daemmerung-en-kaela', lang: 'en', fem: 1, w: 'd', korn: 1, sollD: 3, sollK: 2 },
  { name: 'frei-de', lang: 'de', frei: 1, los: 1, dorte: 2, korn: 1, sollD: 3, sollK: 2, bild: 1 },
  { name: 'ngplus-skip', lang: 'de', ng: 1, skip: 1 },
].map(f => [f.name, () => spiel(f)]).concat([['altstand', alt], ['rest-de', () => rest('de')], ['rest-en', () => rest('en')], ['bilder', bilder]]).filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Test „Das Brot von Aurenhall“\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n<details><summary>Texte</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
console.log(md.slice(0, 6000));
await browser.close(); server.close();
