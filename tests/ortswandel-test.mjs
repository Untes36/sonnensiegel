// Test für die Orte, die sich durch Taten verändern (js/ortswandel.js)
// Aufruf (im Ordner tests):  node ortswandel-test.mjs   (--nur=gut-de,schlecht-de,gut-en,schlecht-en,alt)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'ortswandel'); fs.mkdirSync(OUT, { recursive: true });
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

const VON = { dorf: '0,8', bucht: '1,8', stadt: '26,8' };
const FASS = { w1: ['dorf', 'S.flags.bericht1=1'], w2: ['dorf', 'S.flags.bericht1=2'], m1: ['bucht', 'S.flags.boot=1'], m2: ['bucht', 'S.flags.boot=2'], a1: ['stadt', 'S.flags.auEnde=1;S.flags.auKorn=1'], a2: ['stadt', 'S.flags.auEnde=1;S.flags.auKorn=2'], a3: ['stadt', 'S.flags.auEnde=1;S.flags.auKorn=3'] };
const LOHN = { w1: 'owkreide', w2: 'owmehl', m1: 'owfisch', m2: 'owmuschel', a1: 'owmarke', a2: 'owbrezel', a3: 'ownagel' };
// Wer ohne die Änderungen erreichbar ist, muss es auch mit ihnen bleiben; alles Neue muss erreichbar sein; Häuser und Ausgänge auch
const FREI = m => `(()=>{const M=MAPS.${m},es=ents(),wasser=/^(owkutter)$/;S.flags.owAus=1;const h0=S.flags.hirte;S.flags.hirte=0;const alt=new Set(ents().map(e=>e.id));S.flags.hirte=h0;delete S.flags.owAus;
  const lauf=L=>{const zu=new Set(L.map(e=>e.x+','+e.y)),q=[[${'${VON}'}]],s=new Set(['${'${VON}'}']),da=new Set(s);while(q.length){const[x,y]=q.shift();for(const[a,b]of[[0,-1],[1,0],[0,1],[-1,0]]){const X=x+a,Y=y+b,k=X+','+Y;if(da.has(k)&&s.has(k))continue;if(X<0||Y<0||Y>=M.rows.length||X>=M.rows[0].length)continue;da.add(k);if(s.has(k)||zu.has(k)||SOLID.has(tileAt(M,X,Y)))continue;s.add(k);q.push([X,Y])}}return{da,s}};
  const neu=e=>/^ow|^rieke$/.test(e.id),a=lauf(es.filter(e=>!neu(e))),b=lauf(es),aus=[];
  for(const e of es){const k=e.x+','+e.y;if(es.some(o=>o!==e&&o.x===e.x&&o.y===e.y&&(neu(e)||neu(o))))aus.push('doppelt '+e.id);if(!b.da.has(k)&&!wasser.test(e.id)&&(neu(e)||a.da.has(k)))aus.push('unerreichbar '+e.id);if(neu(e)&&!e.spot&&!wasser.test(e.id)&&SOLID.has(tileAt(M,e.x,e.y))&&!/^owbr[12]$/.test(e.id))aus.push('steht in Wand/Wasser '+e.id+' '+tileAt(M,e.x,e.y))}
  const weg=[...a.s].filter(k=>!b.s.has(k)&&!es.some(e=>neu(e)&&e.x+','+e.y===k));if(weg.length)aus.push('abgeschnittene Felder '+weg.join(' '));
  for(const e of es)if(e.prop&&!ORT_BILD[e.prop]&&/^ow/.test(e.id))aus.push('Bild fehlt '+e.prop);return JSON.stringify(aus)})()`;
const frei = m => FREI(m).split('${VON}').join(VON[m]);
const voll = 'for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0';
async function anreden(page, map, id, abw, bild) {
  const r = await ev(page, HIN(map, id, VON[map])); if (r !== 'ok') { abw.push(`${map}/${id}: ${r}`); return false; }
  if (bild) { await sleep(500); await shot(page, bild); }
  // Manche Leute laufen umher; ist jemand gerade weitergegangen, noch einmal hinstellen
  for (let i = 0; i < 10 && !await ev(page, 'stack.length>0||busy'); i++) { if (i) await ev(page, HIN(map, id, VON[map])); await sleep(60); await page.keyboard.press('Enter'); await sleep(350); }
  if (!await ev(page, 'stack.length>0||busy')) { abw.push(id + ': Ansprechen öffnet nichts'); return false; }
  return true;
}
async function lauf(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(3)); await ev(page, 'S.flags.auSkip=1;S.flags.puppe=1;__R.texts.clear();0');
  for (const id of f.wer || Object.keys(FASS)) {
    const [map, setzen] = FASS[id];
    await ev(page, `for(const k of ['bericht1','boot','auKorn','auEnde'])delete S.flags[k];${setzen};S.riss=['vogel'];S.clk=20;S.map='feld';__R.vorgabe=[[/anlegen|[Ee]quip/,0],[/./,${f.weg}]];${voll}`);
    // Betreten: Ankunftsszene genau einmal
    await ev(page, `run(async()=>{await go('${map}',${VON[map]})});0`); await sleep(400);
    if (await bis(page, `S.flags.owN_${id}===1&&` + ruhig, 60000) !== 'ok') { abw.push(id + ': keine Ankunftsszene'); continue; }
    const pruef = async wann => { const p = JSON.parse(await ev(page, `S.map='${map}';` + frei(map))); if (p.length) abw.push(`${id} ${wann}: ${p.join(', ')}`); };
    await pruef('Anfang');
    const ziel = () => ev(page, `(fqSide().find(z=>z.k==='ow_${id}')||{z:{}}).z.id||''`);
    let schritt = 0, letzt = '';
    while (await ev(page, `S.flags.ow_${id}||0`) < 9 && schritt < 8) {
      const z = await ziel(); if (!z) { abw.push(id + ': kein Ziel bei Schritt ' + schritt); break; }
      if (z === letzt && z !== 'owamt' && await ev(page, `S.flags.ow_${id}`) < 2) { abw.push(id + ' hängt bei ' + z); break; }
      letzt = z;
      const ende = await ev(page, `S.flags.ow_${id}===2`), nacht = await ev(page, `!!OW.${id}.nacht`);
      if (ende && nacht) { // erst tagsüber: nur ein Hinweis
        await ev(page, 'S.clk=20;0'); await anreden(page, map, z, abw); await bis(page, ruhig, 60000);
        if (await ev(page, `S.flags.ow_${id}`) !== 2) abw.push(id + ': geht auch am Tag'); await ev(page, 'S.clk=250;0');
      }
      if (ende) await pruef('vor der Entscheidung');
      await ev(page, voll);
      if (!await anreden(page, map, z, abw, f.bild && (schritt === 0 || ende) ? `${id}-${f.name}-${schritt}` : 0)) break;
      if (f.bild && ende) { await bis(page, `[...UI.querySelectorAll('.menu')].some(m=>m.textContent.includes(gT(OW.${id}.wahl[1])))||(${ruhig})`, 300000); await shot(page, `${id}-${f.name}-wahl`); }
      if (await bis(page, ruhig, 400000) !== 'ok') { abw.push(`${id} Schritt ${schritt} endet nicht`); break; }
      schritt++;
    }
    if (await ev(page, `S.flags.ow_${id}`) !== 9) { abw.push(id + ': nicht fertig'); continue; }
    if (await ev(page, `S.flags.owg_${id}`) !== f.weg + 1) abw.push(id + ': falscher Ausgang');
    const l = await ev(page, `(S.gear.${LOHN[id]}||0)+S.party.filter(m=>m.eq.r==='${LOHN[id]}').length`); if (l !== (f.weg ? 0 : 1)) abw.push(id + ': Belohnung ' + l);
    if (await ev(page, 'S.riss.length') !== (f.weg ? 1 : 2)) abw.push(id + ': Riss falsch ' + await ev(page, 'S.riss.join()'));
    if (await ziel()) abw.push(id + ': Nebenziel bleibt stehen');
    await ev(page, 'S.clk=20;0'); await pruef('danach');
    // Alle, die etwas Neues sagen, dreimal ansprechen
    for (const e of JSON.parse(await ev(page, `JSON.stringify([...new Set([...OW_SATZ.filter(z=>z[1]==='${id}').map(z=>z[0]),...ents().filter(e=>/^ow|^rieke$/.test(e.id)&&e.id!=='owkutter').map(e=>e.id)])].filter(k=>ents().some(e=>e.id===k)))`)))
      for (let i = 0; i < (/^ow/.test(e) ? 1 : 2); i++) { await anreden(page, map, e, abw); if (await bis(page, ruhig, 60000) !== 'ok') { abw.push(e + ' danach endet nicht'); break; } await ev(page, `S.map='${map}';0`); }
    // Zweites Betreten bleibt still
    await ev(page, `__R.texts.clear&&0;run(async()=>{await go('feld',9,10);await go('${map}',${VON[map]})});0`); await sleep(500); await bis(page, ruhig, 60000);
    if (f.bild) { await sleep(500); }
    log(f.name, id, 'fertig');
  }
  // Abspann in jedem Ende, Tagebuch, Risse, Ziele
  const T = JSON.parse(await ev(page, `JSON.stringify((S.chap=4,S.flags.auEnde=1,['licht','wahrheit','urteil','wandel','hain','nacht']).map(a=>{const T=absTafeln(a);return{a,n:T.filter(t=>Object.values(OW_TAFEL).some(o=>Object.values(o).some(x=>x.t===t.t))).length,f:T.flatMap(t=>[...(t.p||[]).filter(p=>!ABS_P[p[0]]).map(p=>p[0]),...(t.f||[]).filter(x=>!absLook(x[0])).map(x=>x[0])])}}))`));
  for (const x of T) { if (x.n !== (f.wer || Object.keys(FASS)).length) abw.push(`Abspann ${x.a}: ${x.n} Tafeln`); if (x.f.length) abw.push(`Abspann ${x.a}: unbekannt ${x.f}`); }
  const tb = JSON.parse(await ev(page, `JSON.stringify([...Object.values(OW_TAFEL).flatMap(o=>Object.values(o).flatMap(x=>[x.n,x.t])),...TB.filter(e=>/^ow_/.test(e.k)).flatMap(e=>[e.n,...e.t]),...Object.values(OW).flatMap(q=>[q.n,...q.z,...q.wahl,q.kampf?q.kampf[1]:'']),...Object.keys(RISS_K).filter(k=>/^ow/.test(k)).map(k=>RISS_K[k]),...Object.keys(EQ).filter(k=>/^ow/.test(k)).map(k=>EQ[k].n),...OW_SATZ.flatMap(z=>[z[3],z[4]]),...Object.values(LOHNN={})].map(t=>gT(t)))`.replace(',...Object.values(LOHNN={})', '')));
  if (f.lang === 'en') for (const t of tb) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f);
  if ([...alle, ...tb].some(t => /\{[^}]*\|/.test(t) && alle.includes(t))) abw.push('offene Klammern im Text');
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.find(t => /\bKael\b/.test(t)));
  if (f.bild) {
    await ev(page, `window.__K=document.createElement('canvas');__K.width=ABS_W;__K.height=ABS_H;__K.id='absk';__K.style='position:fixed;left:0;top:0;z-index:99999;width:'+ABS_W*3+'px;image-rendering:pixelated';document.body.append(__K);0`);
    for (const i in FASS) { await ev(page, `absZeichnen(__K,OW_TAFEL.${i}[${f.weg + 1}],1234);0`); await page.locator('#absk').screenshot({ path: path.join(OUT, `tafel-${i}-${f.weg + 1}.png`) }); }
  }
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}
// Alter Spielstand: ohne frühere Entscheidung bleibt alles gleich, mit Entscheidung kommt die Aufgabe; Laden mitten in der Aufgabe; Ruhe ab Kapitel 4; Gesa fehlt nach der Aussage
async function altstand() {
  const f = { name: 'alt', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  const laden = async () => { await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(200); } await bis(page, ruhig, 30000); };
  await ev(page, `localStorage.setItem('sonnensiegel-v1',${JSON.stringify(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'))});0`);
  await laden();
  log('alter Stand', await ev(page, "JSON.stringify({k:S.chap,b:S.flags.bericht1,boot:S.flags.boot,korn:S.flags.auKorn})"));
  await ev(page, "for(const k of ['bericht1','boot','auKorn','auEnde'])delete S.flags[k];0");
  const r = await ev(page, "['dorf','bucht','stadt'].map(m=>{S.map=m;return ents().filter(e=>/^ow|^rieke$/.test(e.id)).length}).join()+'|'+fqSide().some(z=>/^ow_/.test(z.k))+'|'+absTafeln('urteil').some(t=>Object.values(OW_TAFEL).some(o=>Object.values(o).some(x=>x.t===t.t)))");
  if (r !== '0,0,0|false|false') abw.push('ohne Entscheidung verändert: ' + r);
  await ev(page, "S.flags.bericht1=1;S.flags.fqAktiv=1;S.flags.auSkip=1;0"); await ev(page, "run(async()=>{await go('dorf',1,8)});0"); await sleep(400); await bis(page, ruhig, 60000);
  await anreden(page, 'dorf', 'owamt', abw); await bis(page, ruhig, 60000);
  await laden(); if (await ev(page, 'S.flags.ow_w1') !== 2) abw.push('nicht gespeichert');
  await ev(page, "S.map='dorf';S.flags.gesaV=1;0"); if (await ev(page, "ents().some(e=>e.id==='gesa')||!ents().some(e=>e.id==='owwurzeln')")) abw.push('Gesa ist noch da');
  await ev(page, "S.flags.route=1;S.chap=4;0"); if (await ev(page, "ents().some(e=>e.id==='owamt')||fqSide().some(z=>/^ow_/.test(z.k))")) abw.push('Aufgabe in Kapitel 4 noch da');
  if (await ev(page, "absTafeln('urteil').some(t=>Object.values(OW_TAFEL).some(o=>Object.values(o).some(x=>x.t===t.t)))")) abw.push('Tafel ohne Abschluss');
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null, wer = ARG.wer ? String(ARG.wer).split(',') : null;
const AUFG = [
  ['gut-de', () => lauf({ name: 'gut-de', lang: 'de', weg: 0, bild: 1, wer })],
  ['schlecht-en', () => lauf({ name: 'schlecht-en', lang: 'en', fem: 1, weg: 1, wer })],
  ['schlecht-de', () => lauf({ name: 'schlecht-de', lang: 'de', weg: 1, bild: 1, wer })],
  ['gut-en', () => lauf({ name: 'gut-en', lang: 'en', fem: 1, weg: 0, wer })],
  ['alt', () => altstand()],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Test der veränderten Orte\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
console.log(md.slice(0, 9000));
for (const e of ergebnisse) if (e.texte.length) md += `\n<details><summary>Texte ${e.name}</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
await browser.close(); server.close();
if (ergebnisse.some(e => e.abw.length) || fehler.length) process.exitCode = 1;
