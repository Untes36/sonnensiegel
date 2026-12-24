// Test für die Logik der Geschichte: Erinnerungen, Vater, Siegel, Tarek und Kessel, Brann, Werwolf, Abspann.
// Aufruf (im Ordner tests):  node logik-test.mjs   (Optionen: --nur=name1,name2  --parallel=4  --sichtbar)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'logik'); fs.mkdirSync(OUT, { recursive: true });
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
  // Tarek benutzt im Test seine Techniken reihum, damit jede einmal läuft
  await ev(page, `(()=>{const alt=autoCmd;let i=0;autoCmd=m=>{if(m.id==='tarek'){const k=['klingenstoss','siegelbruch','knappenschild','kesselschwur'][i++%4];window.__tk=(window.__tk||{});window.__tk[k]=(window.__tk[k]||0)+1;if(m.mp<SK[k].mp)m.mp=SK[k].mp;return{type:'sk',k,t:SK[k].t==='ally'?alivePa()[0]:aliveEn()[0]}}return alt(m)}})();0`);
  return { ctx, page };
}
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };

// Spielstand kurz vor dem Höhlenausgang: Siegel ab, Lyra und Kinder befreit

// ---------- Zustände ----------
const RISS9 = "['vogel','puppe','seite','brot','logbuch','brief','urkunde','buch','kette']";
const VOR_HEXE = (fl, risse) => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,wald:1,stadt:1,riss22:1},${JSON.stringify(fl)});
  S.chap=2;S.seal=true;S.riss=${risse};
  if(!has('brann'))S.party.push(mkMember('brann',1));if(!has('lyra'))S.party.push(mkMember('lyra',1));
  for(const m of S.party){m.lv=16;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.map='wald';placePlayer(12,4);save();return 1})()`;
const VOR_ENDE = `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,hexe:1,bericht3:1,archiv:1,koloss:1,ch3:1,klamm:1,stein:1,hoehle:1,final:1,endB:1,stadt:1,brannBack:0,turmTop:1,schmiede:1,tw5:1,minenwyrm:1,riss22:1,livGrab:1,wiegenlied:1});
  S.chap=4;S.seal=false;S.riss=['vogel','puppe','seite','brot','logbuch','brief','urkunde','buch','kette','muschel','karte','gebet'];let i=0;while(S.riss.length<22)S.riss.push('t'+i++);
  for(const id of ['lyra','cassian'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=32;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.items.aether=10;S.map='hoehle';placePlayer(S.x,S.y);save();return 1})()`;
async function bis(page, bed, ms) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (r === 'ende') return 'ende';
    if (await ev(page, bed).catch(() => false)) return 'ok';
    await sleep(r === 'warten' ? 60 : 25);
  }
  return 'zeit';
}
const ruhig = "mode==='walk'&&!stack.length&&!busy&&!B";
function bericht(name, abw, texte, extra = '') { ergebnisse.push({ name, ok: !abw.length, ende: extra || '—', abw, texte }); log('Ende', name, abw.join('; ') || 'ok'); }

const ja = (abw, wert, text) => { if (!wert) abw.push(text); };
// Eine Szene spielen und alle Texte zurückgeben, die dabei zu sehen waren
async function szene(page, f, vorher, code, wahl = [], ms = 90000) {
  await ev(page, `(()=>{__R.texts.clear();__R.vorgabe=${JSON.stringify(wahl)};window.__fertig=0;${vorher};return 1})()`);
  await ev(page, `run(async()=>{await ${code};window.__fertig=1});0`);
  const r = await bis(page, 'window.__fertig===1', ms);
  const t = await ev(page, '[...__R.texts]');
  if (f.lang === 'en') for (const x of t) if (deutsch(x)) deutschReste.set(x, f.name);
  return { r, t, s: t.join(' ') };
}

// 1. Das Zwischenkapitel wartet auf das dritte Gebiet
async function warten() {
  const f = { name: 'zwischenkapitel-wartet', lang: 'de', fem: 1 }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, VOR_HEXE({ boot: 2, hauke: 1, gunnar: 1 }, RISS9));
  await ev(page, 'run(bossHexe);0');
  await bis(page, '!!S.flags.hexe&&' + ruhig, 180000); await sleep(1500);
  const a = JSON.parse(await ev(page, "JSON.stringify({tt:!!S.tt,pflicht:S.flags.ttPflicht,offen:c2n(),neben:fqSide?1:0})"));
  ja(abw, !a.tt && a.pflicht === 1, 'mit zwei Gebieten: ' + JSON.stringify(a));
  // speichern, laden, laufen: wartet weiter
  await ev(page, "save();S=fixState(JSON.parse(localStorage.getItem(SAVEKEY)));run(async()=>{await onStep()});0"); await sleep(1500);
  ja(abw, await ev(page, '!S.tt'), 'nach dem Laden zu früh gestartet');
  await ev(page, "S.flags.bertold=1;S.flags.bertoldV=1;run(async()=>{await onStep()});0");
  const r = await bis(page, "S.tt===1&&S.map==='tt_bucht'&&" + ruhig, 60000);
  ja(abw, r === 'ok', 'startet nach dem dritten Gebiet nicht');
  await ev(page, "S.tt=1;0");
  bericht(f.name, abw, [JSON.stringify(a)]); await ctx.close();
}

// 2. Neuer Spielanfang: Siegel seit der Kindheit
async function anfang(lang) {
  const f = { name: 'anfang-' + lang, lang }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  const t = await ev(page, '[...__R.texts]');
  if (lang === 'en') for (const x of t) if (deutsch(x)) deutschReste.set(x, f.name);
  const s = t.join(' ');
  ja(abw, lang === 'de' ? /Novizensiegel/.test(s) : /novice/i.test(s), 'Novizensiegel fehlt im Vorspann');
  bericht(f.name, abw, t.slice(0, 120)); await ctx.close();
}

// 3. Einzelne Szenen
async function szenen(lang, fem) {
  const f = { name: `szenen-${lang}${fem ? '-kaela' : ''}`, lang, fem }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [], aus = []; const D = lang === 'de';
  const merk = (n, x) => { aus.push('**' + n + '** ' + x.r, ...x.t); ja(abw, x.r === 'ok', n + ': ' + x.r); };
  await ev(page, VOR_HEXE({ hauke: 1, gunnar: 1, bertold: 1 }, RISS9));
  // Weidenau: mit Siegel erkennt Kael Tarek nicht
  let x = await szene(page, f, "Object.assign(S.flags,{hirte:1,tarek1:1,tarekG:1,hexe:1,ch3:1,ttDone:1,tarek4:0,kessel:1,bericht3:1});S.chap=3;S.seal=true;S.clk=250;S.map='dorf';placePlayer(12,7)", 'tarekNacht()');
  merk('Weidenau nachts mit Siegel', x);
  ja(abw, !(D ? /wie früher/ : /like (the )?old times|like before/i).test(x.s), 'Weidenau: Kael erkennt Tarek trotz Siegel');
  // Kessel
  x = await szene(page, f, "S.chap=2;S.map='kessel';S.clk=20;S.flags.kessel=0;S.flags.kgrab=0;S.flags.kbrunnen=0;S.flags.brannstory=0;placePlayer(13,3);S.seal=true", 'kTafel()'); merk('Tafel', x);
  x = await szene(page, f, '0', 'kBrunnen()'); merk('Brunnen', x);
  ja(abw, /[Zz]weihundertzwölf|two hundred and twelve/i.test(aus.join(' ')), 'Kessel: 212 Einwohner fehlen');
  x = await szene(page, f, "S.flags.kessel=1;S.flags.kgrab=1;S.flags.brannstory=0", 'brannStory()'); merk('Brann beim Rasten nach Kessel', x);
  ja(abw, !(D ? /in den Brunnen gesteckt/ : /stuffed me|in the well/).test(x.s), 'Brann erzählt seine Geschichte ein zweites Mal');
  x = await szene(page, f, "S.flags.tarekK=0", 'tarekWarumKessel()'); merk('Tarek und Kessel, mit Siegel', x);
  x = await szene(page, f, "S.seal=false", 'tarekWarumKessel()'); merk('Tarek und Kessel, ohne Siegel', x);
  // Vater
  x = await szene(page, f, "S.chap=4;S.flags.vaterWahr=0;S.map='garten'", 'routeHinweis()'); merk('Hinweis auf Grab 7', x);
  ja(abw, await ev(page, '!!S.flags.vaterWahr'), 'vaterWahr nicht gesetzt');
  x = await szene(page, f, "S.flags.vaterWahr=1", 'routeHinweis()'); merk('Hinweis, Vater schon bekannt', x);
  // Brann verlässt die Gruppe in der Höhle
  for (const mit of [1, 0]) {
    x = await szene(page, f, `S.map='hoehle';S.seal=true;S.chap=4;S.flags.endB=0;S.flags.brannBack=0;S.party=S.party.filter(m=>m.id!=='brann');if(S.bank)S.bank=S.bank.filter(m=>m.id!=='brann');if(${mit})S.party.push(mkMember('brann',16));while(S.riss.length<22)S.riss.push('t'+S.riss.length)`, 'endingB()', [], 180000);
    merk('Höhle, ' + (mit ? 'mit' : 'ohne') + ' Brann', x);
    const da = await ev(page, "S.party.some(m=>m.id==='brann')||(S.bank||[]).some(m=>m.id==='brann')");
    ja(abw, !da, 'Brann nach der Höhle noch in der Gruppe');
    ja(abw, (D ? /Axt und steigt allein/ : /shoulders his axe/).test(x.s) === !!mit, 'Abschied von Brann falsch, mit=' + mit);
  }
  bericht(f.name, abw, aus); await ctx.close();
}

// 4. Werwolf-Angebot kommt sicher
async function werwolf() {
  const f = { name: 'werwolf-angebot', lang: 'de', fem: 1 }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, VOR_HEXE({ hauke: 1 }, RISS9));
  const n = await ev(page, `(()=>{S.map='wald';S.clk=250;S.flags.nacht1=0;S.nwS=0;const r=Math.random;Math.random=()=>.999;let i=0;try{while(i<200){i++;if(nwAngebotOk())break}}finally{Math.random=r}return isNight()?i:-1})()`);
  ja(abw, n > 0 && n <= 70, 'Angebot nach Schritten: ' + n);
  await ev(page, "S.nwS=69;__R.texts.clear();run(async()=>{await nwNacht()});0");
  await sleep(500); await bis(page, '!!S.flags.wolfAngN&&' + ruhig, 60000);
  const t = await ev(page, '[...__R.texts]');
  ja(abw, t.some(x => /Werwolf|Mond/.test(x)), 'kein Gespräch');
  bericht(f.name, abw, ['Schritte: ' + n, ...t]); await ctx.close();
}

// 5. Unsichtbare Blockaden auf allen Karten: Figuren ohne Bild dürfen keinen Weg abschneiden
async function blockaden() {
  const f = { name: 'unsichtbare-blockaden', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, VOR_HEXE({ hauke: 1, gunnar: 1, bertold: 1 }, RISS9));
  const erg = JSON.parse(await ev(page, `JSON.stringify((()=>{const raus=new Set();
    const staende=[{chap:2,seal:true,fl:{}},{chap:3,seal:true,fl:{hexe:1,ch3:1,bericht3:1}},{chap:4,seal:false,fl:{hexe:1,ch3:1,bericht3:1,archiv:1,klamm:1,stein:1,hoehle:1,endB:1,final:1}},{chap:4,seal:false,fl:{hexe:1,ch3:1,bericht3:1,archiv:1,klamm:1,stein:1,hoehle:1,endB:1,route:1,final:1}}];
    const f0=JSON.stringify(S.flags);
    for(const st of staende){S.flags={...JSON.parse(f0),...st.fl};S.chap=st.chap;S.seal=st.seal;
      for(const k of Object.keys(MAPS)){if(k==='rueck'||k.startsWith('tt_'))continue;S.map=k;const m=MAPS[k],h=m.rows.length,w=m.rows[0].length;let es;try{es=ents()}catch(e){raus.add(k+': '+e.message);continue}
        const unsicht=es.filter(e=>e.spot&&!e.look&&!e.sign);
        const fest=new Set(es.filter(e=>!e.foe&&!unsicht.includes(e)).map(e=>e.x+','+e.y));
        const teile=(mit)=>{const zu=new Set(fest);if(mit)unsicht.forEach(e=>zu.add(e.x+','+e.y));const id={};let n=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const s=x+','+y;if(id[s]!=null||SOLID.has(tileAt(m,x,y))||zu.has(s))continue;const q=[[x,y]];id[s]=n;while(q.length){const[a,b]=q.pop();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=a+dx,Y=b+dy,t=X+','+Y;if(X<0||Y<0||X>=w||Y>=h||id[t]!=null||SOLID.has(tileAt(m,X,Y))||zu.has(t))continue;id[t]=n;q.push([X,Y])}}n++}return id};
        const ohne=teile(false),mit=teile(true);
        for(const e of unsicht){const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>(e.x+a)+','+(e.y+b)).filter(s=>mit[s]!=null);if(new Set(nb.map(s=>mit[s])).size>1&&new Set(nb.map(s=>ohne[s])).size===1)raus.add(k+': '+e.id+' '+e.x+','+e.y)}
      }}return[...raus]})())`));
  for (const e of erg) abw.push(e);
  // Truhen: jede hat ihren eigenen Merker, auch auf verschiedenen Karten
  const doppelt = JSON.parse(await ev(page, `JSON.stringify((()=>{const wo={},o=S.map,raus=[];for(const k of Object.keys(MAPS)){if(k==='rueck'||k.startsWith('tt_'))continue;S.map=k;for(const e of ents())if(e.chest){if(wo[e.id]&&wo[e.id]!==k)raus.push('Truhe '+e.id+' in '+wo[e.id]+' und '+k);wo[e.id]=k}}S.map=o;return raus})())`));
  abw.push(...doppelt);
  await ev(page, VOR_HEXE({ hauke: 1, gunnar: 1, bertold: 1 }, RISS9));
  // Bilder: Lager in der Mine, Tarek mit den Kindern in Weidenau, Tafel in Kessel
  for (const [n, c] of [['mine', "S.map='mine';placePlayer(4,12);S.chap=3"], ['weidenau', "S.map='dorf';S.chap=1;S.flags.hirte=0;S.flags.tarek1=0;S.clk=20;placePlayer(18,15)"], ['garten', "S.map='garten';S.chap=3;S.flags.hexe=1;S.flags.tarek3=0;S.seal=false;S.clk=20;placePlayer(12,11)"], ['kessel', "S.map='kessel';S.clk=20;placePlayer(13,3)"]]) {
    await ev(page, `(()=>{${c};return 1})()`); await sleep(1200); await page.screenshot({ path: path.join(OUT, `ort-${n}.png`) });
  }
  bericht(f.name, abw, erg); await ctx.close();
}

// 6. Abspann
async function abspannTexte() {
  const f = { name: 'abspann', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, VOR_ENDE);
  const T = JSON.parse(await ev(page, "JSON.stringify(Object.fromEntries(['licht','wahrheit','urteil','wandel'].map(a=>[a,absTafeln(a).map(t=>gT(t.n)+': '+gT(t.t))]).concat([['zuspaet',(()=>{S.flags.zuSpaet=1;const r=absTafeln('licht').map(t=>gT(t.n)+': '+gT(t.t));S.flags.zuSpaet=0;return r})()]])))"));
  for (const [a, t] of Object.entries(T)) {
    ja(abw, !/Mara/.test(t.join(' ')), a + ': Mara');
    if (a === 'urteil' || a === 'wandel') ja(abw, /Severus floh/.test(t.join(' ')), a + ': Flucht fehlt');
  }
  bericht(f.name, abw, Object.entries(T).flatMap(([a, t]) => ['**' + a + '**', ...t])); await ctx.close();
}

const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const alle = [['zwischenkapitel-wartet', warten], ['anfang-de', () => anfang('de')], ['anfang-en', () => anfang('en')], ['szenen-de-kaela', () => szenen('de', 1)], ['szenen-en', () => szenen('en')], ['werwolf-angebot', werwolf], ['unsichtbare-blockaden', blockaden], ['abspann', abspannTexte]];
const liste = alle.filter(([n]) => !nur || nur.includes(n));
let idx = 0;
await Promise.all(Array.from({ length: +(ARG.parallel || 4) }, async () => { while (idx < liste.length) { const [, fn] = liste[idx++]; try { await fn(); } catch (e) { fehler.push(String(e.stack || e).slice(0, 700)); } } }));
const md = ['# Test: Logik der Geschichte', ''];
for (const e of ergebnisse) { md.push(`## ${e.ok ? '✓' : '✗'} ${e.name}`); for (const a of e.abw) md.push(`- ${a}`); md.push('', ...e.texte.map(t => `- ${t}`), ''); }
md.push('## JavaScript-Fehler', ...(fehler.length ? fehler.map(x => `- ${x}`) : ['Keine.']), '', '## Deutsche Reste im Englischen', ...(deutschReste.size ? [...deutschReste].map(([t, n]) => `- (${n}) ${t}`) : ['Keine.']));
fs.writeFileSync(path.join(OUT, 'logik-bericht.md'), md.join('\n'));
log('Bericht:', path.join(OUT, 'logik-bericht.md'));
await browser.close(); server.close();
process.exit(ergebnisse.every(e => e.ok) && !fehler.length && !deutschReste.size ? 0 : 1);
