// Test für die Geister früherer Helden (js/geister.js, js/geistgegner.js): Halle, vier Begegnungen, Walram, Erbstücke, „Die vor mir“, Finale, alter Spielstand
// Aufruf (im Ordner tests):  node geister-test.mjs [--nur=wahrheit-de,altstand]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'geister'); fs.mkdirSync(OUT, { recursive: true });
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
async function warteAuf(page, code, ms = 15000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(page, code).catch(() => false)) return true; await sleep(30); } return false; }

const fehler = [], deutschReste = new Map(), ergebnisse = [];
async function seite(f) {
  const ctx = await browser.newContext({ viewport: f.handy ? { width: 390, height: 780 } : { width: 1000, height: 800 }, serviceWorkers: 'block' });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Alrun', 'Walram', 'Isolde', 'Rainald', 'Hartwin'];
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

const KAP = (ch, stand) => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,rHirte:1,wsignal:1,wauftrag:1,wk:1,wf1:1,wf2:1,bericht:1,kessel:1,khaus:1,kgrab:1,kbanner:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,ef1:1,ef2:1,ef3:1,ef4:1,tarek2:1,auSkip:1${ch > 2 ? ',hexe:1,ch3:1' : ''}});
  S.chap=${ch};S.seal=true;S.riss=['vogel','puppe'];
  for(const id of ['lyra','brann','ivette','wolf'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=${stand || 24};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.map='wacht';placePlayer(9,10);S.clk=20;save();return 1})()`;
// Kürzester Weg vom Eingang bis neben die Figur; stellt Kael davor
const HIN = (map, id, von) => `(()=>{S.map='${map}';placePlayer(${von});const M=MAPS.${map},es=ents(),z=es.find(e=>e.id==='${id}');if(!z)return 'fehlt';
  const zu=new Set(es.map(e=>e.x+','+e.y)),h=M.rows.length,w=M.rows[0].length,q=[[${von}]],s=new Set(['${von}']);
  while(q.length){const[x,y]=q.shift();const d=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const X=x+d[i][0],Y=y+d[i][1];if(X===z.x&&Y===z.y){placePlayer(x,y);S.dir=i;return 'ok'}
    if(X<0||Y<0||X>=w||Y>=h||s.has(X+','+Y)||zu.has(X+','+Y)||SOLID.has(tileAt(M,X,Y)))continue;s.add(X+','+Y);q.push([X,Y])}}
  return 'kein Weg'})()`;
const heil = "for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0";
const EIN = { burg: '1,8', heldenhalle: '9,11', pass: '24,17', moor: '24,10', kessel: '12,1', wald: '13,18' };

const IDS = ['alrun', 'walram', 'isolde', 'rainald'], ORT = { alrun: 'pass', walram: 'moor', isolde: 'kessel', rainald: 'wald' };
// weg: 'w' überall die Wahrheit, 'h' überall weiter feiern, 'm' gemischt
async function lauf(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [], fl = k => ev(page, `S.flags.${k}`);
  const zeit = n => ev(page, `S.clk=${n ? 250 : 20};0`), vorgabe = (...v) => ev(page, `__R.vorgabe=[${v.join(',')}];0`);
  const an = async (map, id, bild) => {
    const r = await ev(page, HIN(map, id, EIN[map])); if (r !== 'ok') { abw.push(`${id}: ${r}`); return; }
    await sleep(350); if (bild) await shot(page, `${f.name}-${id}`);
    await page.keyboard.press('Enter'); await sleep(200); if (!await ev(page, 'stack.length>0||busy||!!B')) abw.push(id + ': Ansprechen öffnet nichts');
  };
  const ruhe = async (ms = 60000) => { if (await bis(page, ruhig, ms) !== 'ok') { abw.push('kommt nicht zur Ruhe: ' + await ev(page, 'mode+stack.length+busy+!!B')); await shot(page, f.name + '-haengt'); } };
  const kampf = async (sieg, bild) => {
    const t0 = Date.now(); while (Date.now() - t0 < 60000 && !await ev(page, '!!B&&!!UI.querySelector(".menu.cmd")')) { await ev(page, '__bot()'); await sleep(50); }
    if (!await ev(page, "!!B&&B.en[0].id==='ehwalram'")) { abw.push('Walram: kein Kampf'); return; }
    if (bild) await shot(page, `${f.name}-kampf`);
    await ev(page, sieg ? "for(const m of B.pa){m.st.mhp=m.hp=99999}B.en[0].hp=1;0" : 'for(const m of B.pa){m.hp=1;m.st.def=0;m.st.spd=1}B.en[0].st.atk=B.en[0].st.mag=9999;B.en[0].st.spd=999;0');
    await ruhe(120000);
  };
  const sicht = m => ev(page, `(S.map='${m}',fraktionEnts().filter(e=>/^eh/.test(e.id)&&!/^ehmauer/.test(e.id)&&!(e.id==='ehtor'&&!e.ortsname)).map(e=>e.id).join())`);
  await ev(page, '__R.texts.clear();0');
  // Das Haus der Halle steht immer in der Sonnenburg, ist aber erst ab Kapitel 2 offen (dann trägt es seinen Namen)
  // Zu früh, in Tareks Tag, in Kapitel 2, bei Tag
  await ev(page, KAP(3)); await ev(page, 'S.flags.hirte=0;0'); for (const m of ['burg', ...Object.values(ORT)]) if (await sicht(m)) abw.push('zu früh sichtbar: ' + m);
  await ev(page, 'S.flags.hirte=1;S.tt=1;0'); if (await sicht('burg')) abw.push('in Tareks Tag sichtbar'); await ev(page, 'delete S.tt;S.chap=2;S.clk=250;0');
  const k2 = []; for (const id of IDS) k2.push(await sicht(ORT[id])); if (k2.join('|') !== '|ehg_walram,eh_walram|ehg_isolde,eh_isolde|') abw.push('Kapitel 2: ' + k2.join('|'));
  await ev(page, KAP(3)); await ev(page, `${f.ohne ? 'S.seal=false;' : ''}${f.risse ? "S.riss=Array.from({length:34},(_,i)=>'x'+i);S.chap=4;S.flags.archiv=S.flags.koloss=S.flags.minenwyrm=S.flags.tw5=1;" : ''}0`);
  await zeit(0); const tag = []; for (const id of IDS) tag.push(await sicht(ORT[id])); if (tag.join('|') !== 'ehg_alrun|ehg_walram|ehg_isolde,eh_isolde|ehg_rainald') abw.push('bei Tag: ' + tag.join('|'));
  const ziele = async () => JSON.parse(await ev(page, "JSON.stringify(fqSide().filter(z=>/^eh/.test(z.k)).map(z=>z.k))"));
  if ((await ziele()).join() !== 'ehhalle') abw.push('Nebenziel am Anfang: ' + await ziele());
  // Halle: Tür in der Sonnenburg, alles ansprechen
  await an('burg', 'ehtor', f.bilder); await ruhe(); if (await ev(page, 'S.map') !== 'heldenhalle') abw.push('Tür führt nicht in die Halle: ' + await ev(page, 'S.map'));
  if (!(await ziele()).includes('ehlesen')) abw.push('Nebenziel Inschriften fehlt');
  for (const id of IDS) { await an('heldenhalle', 'ehs_' + id); await ruhe(); }
  await an('heldenhalle', 'ehsockel', f.bilder); await ruhe(); if (f.risse) { if (await sicht('heldenhalle').then(t => t.includes('hartwin'))) abw.push('Hartwin in Kapitel 4'); } else for (let i = 0; i < 2; i++) { await an('heldenhalle', 'ehhartwin'); await ruhe(); }
  if ((await ziele()).join() !== 'eh_alrun,eh_walram,eh_isolde,eh_rainald') abw.push('Nebenziele: ' + await ziele());
  await an('pass', 'ehg_alrun'); await ruhe();
  // Hinaus mit echten Schritten
  await ev(page, "S.map='heldenhalle';placePlayer(9,12);0"); await sleep(200); await page.keyboard.down('ArrowDown'); await warteAuf(page, "S.map==='burg'", 4000); await page.keyboard.up('ArrowDown'); if (await ev(page, 'S.map') !== 'burg') abw.push('Ausgang führt nicht zurück'); await ruhe();
  // Die vier Geister; ohne Risse erst gehen, dann nachfragen
  await zeit(1); const n0 = await ev(page, 'S.riss.length'), wahr = id => f.weg === 'w' || f.weg === 'm' && (id === 'alrun' || id === 'rainald');
  for (const id of IDS) {
    const w = wahr(id) ? 1 : 0, wahl = `[${await ev(page, `'/'+tr(EH_WAHL.${id}[0]).slice(1,-1).replace(/[.?]/g,'.')+'/'`)},${w}]`;
    if (!f.ohne && !f.risse) { await vorgabe('[/Sich verneigen|Bow and/,1]'); await an(ORT[id], 'eh_' + id, f.bilder); await ruhe(); if (await fl('eh_' + id) !== 1) abw.push(id + ': Weggehen'); }
    if (id === 'walram') {
      await vorgabe('[/Sich verneigen|Bow and/,0]', '[/Zurückweichen|Back away/,1]', wahl); await an('moor', 'eh_walram'); await ruhe(); if (await fl('eh_wkampf') !== 1) abw.push('Walram: Zurückweichen');
      await vorgabe('[/Zurückweichen|Back away/,0]', wahl); await an('moor', 'eh_walram'); await kampf(0, f.bilder); if (await ev(page, "mode!=='walk'||S.flags.eh_walram!==1||S.party.some(m=>m.hp<=0)")) abw.push('Walram: Niederlage läuft falsch');
      await an('moor', 'eh_walram'); await kampf(1);
    } else { await vorgabe('[/Sich verneigen|Bow and/,0]', wahl); await an(ORT[id], 'eh_' + id); await ruhe(); }
    if (await fl('eh_' + id) !== (w ? 3 : 2)) abw.push(`${id}: Wahl nicht gemerkt (${await fl('eh_' + id)})`);
    if (!await ev(page, `JSON.stringify(S).includes('"eh${id}_${w ? 'w' : 'h'}')`)) abw.push(id + ': Erbstück fehlt');
    if ((await sicht(ORT[id])).includes('eh_' + id) === !!w) abw.push(id + ': Geist ' + (w ? 'noch da' : 'weg'));
    if (!w) { await an(ORT[id], 'eh_' + id); await ruhe(); } else { await an(ORT[id], 'ehg_' + id); await ruhe(); }
    if (await ev(page, 'ehWahr!==""||PORT.' + { alrun: 'Alrun', walram: 'Walram', isolde: 'Isolde', rainald: 'Rainald' }[id] + `!=='eh${id}'`)) abw.push(id + ': Farben nicht zurückgesetzt');
  }
  if ((await ziele()).join() !== 'ehtuch') abw.push('Nebenziel Sockel: ' + await ziele());
  if (!f.risse && await ev(page, `["pass"].length&&!!skillsOf(S.party[0]).includes('dievormir')`)) abw.push('Technik zu früh');
  await an('burg', 'ehtor'); await ruhe(); if (!f.risse) { await an('heldenhalle', 'ehhartwin'); await ruhe(); }
  await an('heldenhalle', 'ehsockel', f.bilder); await ruhe(); await an('heldenhalle', 'ehsockel', f.bilder); await ruhe(); if (!f.risse) { await an('heldenhalle', 'ehhartwin'); await ruhe(); }
  if (await fl('eh_tuch') !== 1 || !await ev(page, "skillsOf(S.party[0]).includes('dievormir')")) abw.push('„Die vor mir“ nicht gelernt');
  if ((await ziele()).length) abw.push('Nebenziel bleibt stehen');
  const neu = await ev(page, "S.riss.slice(" + n0 + ").join()"); if (neu !== (f.ohne ? '' : 'isolde,sockel')) abw.push('Risse: ' + neu);
  if (await ev(page, "ACH.find(a=>a.id==='ehelden').t()+'|'+ACH.find(a=>a.id==='ehblumen').t()") !== `true|${f.weg === 'w'}`) abw.push('Erfolge falsch');
  // Finale: Auftritt in der Kathedrale
  await ev(page, "S.map='dom';{const r=MAPS.dom.exits[0];placePlayer(r?r.x:10,(r?r.y:14)-3)}for(const m of S.party)m.hp=1;0"); await sleep(200);
  await ev(page, "window.__f=0;S.flags.domHilfe=0;run(async()=>{await domHelfer();__f=1});0");
  if (f.weg !== 'h') { const t0 = Date.now(); while (Date.now() - t0 < 30000 && !await ev(page, '!!ehDomZeig')) { await ev(page, '__bot()'); await sleep(40); } await sleep(500); if (f.bilder) await shot(page, f.name + '-dom'); if (await ev(page, 'ehDomZeig?ehDomZeig.length:0') !== IDS.filter(wahr).length) abw.push('Finale: falsche Zahl Geister'); }
  await ruhe(); if (await ev(page, '__f') !== 1 || await ev(page, 'ehDomZeig')) abw.push('Finale hängt'); if ((await ev(page, 'S.party[0].hp') > 1) !== (f.weg !== 'h')) abw.push('Finale: Heilung falsch');
  const mehr = JSON.parse(await ev(page, "JSON.stringify([...TB.filter(e=>e.k==='ehelden').flatMap(e=>[e.n,...e.t]),...Object.keys(EQ).filter(k=>/^eh(alrun|walram|isolde|rainald)_/.test(k)).flatMap(k=>[EQ[k].n,EQ[k].gfx||'']),SK.dievormir.n,SK.dievormir.d,EN.ehwalram.n,...LORE.ehwalram,...EN.ehwalram.lines,...PHASE.ehwalram,...BOSSRUF.ehwalram,BOA_ZEILE.ehwalram[0],...FAEH.ehwalram.map(x=>x.n[0]),...Object.values(EH_ZIEL),...ACH.filter(a=>/^eh/.test(a.id)).flatMap(a=>[a.n,a.d]),MAPS.heldenhalle.name].map(t=>gT(t)))"));
  if (f.lang === 'en') for (const t of mehr) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f);
  if ([...alle, ...mehr].some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.find(t => /\bKael\b/.test(t)));
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Erbstücke und „Die vor mir“, im echten Kampf nachgemessen
async function beute() {
  const f = { name: 'beute', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = []; await ev(page, KAP(3)); await ev(page, heil + ';S.flags.eh_tuch=1;S.flags.eh_alrun=3;S.flags.eh_walram=2;S.flags.eh_isolde=3;S.flags.eh_rainald=3;0');
  await ev(page, "window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);bossIntro=async()=>{};0");
  const start = async k => { await ev(page, `for(const m of S.party){m.eq.r=null;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}S.party[0].eq.r='${k}';window.__ende=null;__los=null;busy=true;battle(['golem'],{safe:1}).then(r=>{__ende=r;busy=false});0`); await warteAuf(page, '!!__los', 20000); await ev(page, "B.en[0].hp=B.en[0].mhp=99999;0"); };
  const schluss = async () => { await ev(page, "B.en.forEach(e=>e.hp=1);for(const m of B.pa){m.hp=m.st.mhp=99999}chooseCmd=async()=>({type:'atk',tgt:B.en[0]});__los({type:'atk',tgt:B.en[0]});0"); const t = Date.now(); while (Date.now() - t < 40000 && !await ev(page, 'window.__ende')) { await ev(page, '__bot()'); await sleep(60); } if (!await ev(page, 'window.__ende')) abw.push('Kampf endet nicht'); await ev(page, "chooseCmd=()=>new Promise(r=>window.__los=r);0"); await bis(page, ruhig, 20000); };
  const mess = (t, wer) => ev(page, `(()=>{const t=${t},h=t.hp;B.ehWer=${wer || 'null'};hurt(t,100,${/en\[/.test(t) ? 1 : 0},{});B.ehWer=null;return h-t.hp})()`);
  const soll = (ok, t) => { log(ok ? '✓' : '✗', t); if (!ok) abw.push(t); };
  await start('ehalrun_h'); soll(await ev(page, 'B.pa.every(m=>m.buf&&m.buf.zauber===3)'), 'Vergoldete Laterne: Zauberkraft'); await schluss();
  await start('ehrainald_h'); soll(await ev(page, 'B.pa.every(m=>m.buf&&m.buf.atk===3)'), 'Roter Mantel: Angriff'); await schluss();
  await start('ehalrun_w'); await ev(page, 'for(const m of B.pa){m.st.mhp=1000;m.hp=500}window.__f=0;roundEnd().then(()=>__f=1);0'); await warteAuf(page, '__f', 9000); soll(await ev(page, 'B.pa.every(m=>m.hp>=550)'), 'Alruns Laterne heilt die Gruppe'); await schluss();
  await start('ehwalram_h'); const a = [await mess('B.en[0]', 'B.pa[1]'), await mess('B.en[0]', 'B.pa[0]'), await mess('B.en[0]', 'B.pa[0]')]; soll(a.join() === '100,200,100', 'Blanker Handschuh: ' + a); await schluss();
  await start('ehwalram_w'); await ev(page, 'for(const m of B.pa)m.hp=m.st.mhp=9999;0'); const b1 = await mess('B.pa[1]'); await ev(page, 'B.runde=2;0'); const b2 = await mess('B.pa[1]'); soll(b1 === 50 && b2 === 100, `Offener Handschuh: ${b1}, ${b2}`); await schluss();
  await start('ehisolde_w'); await ev(page, 'B.pa[0].st.mhp=1000;B.pa[0].hp=1000;0'); const c1 = await mess('B.en[0]', 'B.pa[0]'); await ev(page, 'B.pa[0].hp=1;0'); const c2 = await mess('B.en[0]', 'B.pa[0]'); soll(c1 === 100 && c2 === 145, `Letzte Scherbe: ${c1}, ${c2}`); await schluss();
  await start('ehrainald_w'); await ev(page, 'for(const m of B.pa)m.hp=m.st.mhp=9999;0'); const d1 = await mess('B.pa[1]'), d2 = 9999 - await ev(page, 'B.pa[0].hp'); soll(d1 === 67 && d2 === 33, `Grauer Mantel: ${d1}, Träger ${d2}`); await ev(page, 'B.pa[0].hp=1;0'); soll(await mess('B.pa[1]') === 100 && await ev(page, 'B.pa[0].hp') === 1, 'Grauer Mantel bringt niemanden um'); await schluss();
  await start('ehisolde_h'); soll(await ev(page, "addSt(B.pa[0],'blind',2)") === false, 'Brusttuch schützt vor Blindheit'); await schluss();
  // „Die vor mir“: heilt, schützt, trifft, nur einmal
  await start('ehisolde_h'); await ev(page, "B.en=['golem','flatter'].map((q,i)=>mkEnemy(q,i,2));for(const e of B.en)e.hp=e.mhp=9999;for(const m of B.pa){m.st.mhp=1000;m.hp=300;m.st.mmp=m.mp=100}window.__f=0;doCmd(B.pa[0],{type:'sk',k:'dievormir'}).then(()=>__f=1);0");
  await sleep(700); await shot(page, 'dievormir'); await warteAuf(page, '__f', 20000);
  soll(await ev(page, 'B.pa.every(m=>m.hp===600&&m.buf.def)&&B.en.every(e=>e.hp<9999)&&B.pa[0].mp===88'), '„Die vor mir“ wirkt'); log('Schaden', await ev(page, 'B.en.map(e=>9999-e.hp).join()'));
  await ev(page, "window.__h=B.en[0].hp;window.__f=0;doCmd(B.pa[0],{type:'sk',k:'dievormir'}).then(()=>__f=1);0"); await warteAuf(page, '__f', 9000); soll(await ev(page, 'B.en[0].hp===__h&&B.pa[0].mp===88'), '„Die vor mir“ nur einmal je Kampf'); soll(await ev(page, "technikReiter(B.pa[0],skillsOf(B.pa[0])).some(r=>r.ks.some((k,i)=>k==='dievormir'&&r.items[i].dis))"), 'danach im Menü grau'); await schluss();
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Alter Spielstand aus Kapitel 3: lädt, alles steht da, der Stand bleibt nach dem Speichern erhalten
async function altstand() {
  const f = { name: 'altstand', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  const laden = async () => { await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(200); } await bis(page, ruhig, 30000); };
  await ev(page, `localStorage.setItem('sonnensiegel-v1',${JSON.stringify(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'))});0`); await laden();
  const n = await ev(page, "(()=>{const m0=S.map;S.clk=250;const r=['burg','heldenhalle','pass','moor','kessel','wald'].map(m=>(S.map=m,fraktionEnts().filter(e=>/^eh/.test(e.id)).length)).join();S.map=m0;return r})()"); if (!/^9,1[01],2,2,2,2$/.test(n)) abw.push('Dinge auf den Karten: ' + n);
  await ev(page, "S.flags.eh_alrun=3;S.flags.eh_wkampf=1;S.map='heldenhalle';placePlayer(9,9);save();0"); await laden();
  if (await ev(page, "S.flags.eh_alrun!==3||S.flags.eh_wkampf!==1||S.map!=='heldenhalle'")) abw.push('Stand nicht gespeichert');
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['wahrheit-de', () => lauf({ name: 'wahrheit-de', lang: 'de', weg: 'w', bilder: 1 })],
  ['lied-en-kaela', () => lauf({ name: 'lied-en-kaela', lang: 'en', fem: 1, handy: 1, weg: 'h', bilder: 1 })],
  ['ohne-en', () => lauf({ name: 'ohne-en', lang: 'en', ohne: 1, weg: 'm' })],
  ['risse-de-kaela', () => lauf({ name: 'risse-de-kaela', lang: 'de', fem: 1, risse: 1, weg: 'm' })],
  ['beute', beute], ['altstand', altstand],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 2);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Test der Geister früherer Helden\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n<details><summary>Texte</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
console.log(md.slice(0, 6000));
await browser.close(); server.close();
