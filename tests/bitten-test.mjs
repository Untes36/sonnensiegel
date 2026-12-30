// Test für die Bitten von Ungeheuern (js/bitten.js): vier Aufgaben in allen Ausgängen, mit und ohne Siegel, Lager, Abspann, Frieden, alte Spielstände
// Aufruf (im Ordner tests):  node bitten-test.mjs [--bilder=ordner] [--nur=gut,boese]   (etwa eine Minute)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const BILDER = (process.argv.find(a => a.startsWith('--bilder=')) || '').slice(9), NUR = (process.argv.find(a => a.startsWith('--nur=')) || '').slice(6).split(',');
const STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'), EINSTIEG = 'window.claude?.hot?.ready';
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p); if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  if (p !== '/js/start.js') { r.end(fs.readFileSync(f)); return; }
  const t = fs.readFileSync(f, 'utf8'), i = t.lastIndexOf(EINSTIEG); r.end(t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
let schlecht = 0; const soll = (ok, t) => { if (!ok) schlecht++; console.log(ok ? '✓' : '✗', t); };
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;

// name, Sprache, Heldin?, Siegel?, Handy?, Schritte [Karte, Figur, Tageszeit, Antworten, Bedingung danach, Bild?]
const T = 20, N = 260, ALLE = ['bucht', 'moor', 'garten', 'feld', 'stadt', 'pass'];
const GUT = [
  ['bucht', 'ubwitwer', T, [], '!S.flags.ubM'], ['bucht', 'ubmuriel', T, [1], '!S.flags.ubM&&!S.flags.ubMe'], ['bucht', 'ubmuriel', T, [0], 'S.flags.ubM===1'], ['bucht', 'ubwitwer', T, [1], 'S.flags.ubM===4'], ['bucht', 'ubmuriel', T, [], 'S.flags.ubMe===2&&isNight()&&S.gear.ubperlen>0'],
  ['moor', 'ubwalda', T, [0], 'S.flags.ubW===1'], ['garten', 'ubkraut', T, [], 'S.flags.ubW===2'], ['moor', 'ubwalda', T, [], 'S.flags.ubW===3'], ['moor', 'ubplatz', N, [0], 'S.flags.ubWe===1&&!isNight()'], ['moor', 'ubwalda', T, [], 'S.flags.ubWl===1'], ['moor', 'ubwalda', T, [1, 2], 'S.flags.ubWl===1'],
  ['feld', 'ubsibbe', T, [0], 'S.flags.ubS===1'], ['stadt', 'ubulrike', T, [0], 'S.flags.ubSe===1'], ['feld', 'ubsibbe', T, [], 'S.gear.ubumhang>0'],
  ['stadt', 'ubschau', T, [], '!S.flags.ubK'], ['pass', 'ubskadi', T, [0], 'S.flags.ubK===1'], ['stadt', 'ubschau', T, [1], 'S.flags.ubK===2'], ['stadt', 'ubschau', N, [1], 'S.flags.ubK===3'], ['pass', 'ubskadi', T, [], 'S.flags.ubKe===1&&S.gear.ubfeder>0'],
];
const LAEUFE = [
  ['gut-de', 'de', 0, 1, 0, GUT, 'alle'],
  ['gut-en', 'en', 1, 1, 1, GUT, 'alle'],
  ['ohne-siegel-de', 'de', 1, 0, 1, [['bucht', 'ubmuriel', T, [0], 'S.flags.ubM===1'], ['bucht', 'ubwitwer', T, [0], 'S.flags.ubM===3'], ['bucht', 'ubmuriel', T, [], 'S.flags.ubMe===1'], ...GUT.slice(5, 8), ['moor', 'ubplatz', T, [], 'S.flags.ubWe===1'], ...GUT.slice(9, 14),
    ['pass', 'ubskadi', T, [0], 'S.flags.ubK===1'], ['stadt', 'ubschau', T, [0], 'S.flags.ubK===3&&S.gold<4099'], ['pass', 'ubskadi', T, [], 'S.flags.ubKe===1']], 'alle'],
  ['boese-en', 'en', 0, 1, 0, [['bucht', 'ubmuriel', T, [0], 'S.flags.ubM===1'], ['bucht', 'ubwitwer', T, [2], 'S.flags.ubMe===3'], ['bucht', 'ubwitwer', T, [], '1'], ...GUT.slice(5, 8), ['moor', 'ubplatz', T, [1], 'S.flags.ubWe===2'], ['moor', 'ubwalda', T, [], '1'],
    ['feld', 'ubsibbe', T, [0], 'S.flags.ubS===1'], ['stadt', 'ubulrike', T, [1], 'S.flags.ubSe===2'], ['feld', 'ubsibbe', T, [], '1'], ['pass', 'ubskadi', T, [0], '1'], ['stadt', 'ubschau', T, [2], 'S.flags.ubKe===3'], ['pass', 'ubskadi', T, [], 'S.flags.ubKr===1'], ['pass', 'ubskadi', T, [], '1'],
    'ABLEGEN', ['moor', 'ubwalda', T, [], 'S.flags.ubW===3&&!S.flags.ubWe'], ['moor', 'ubplatz', T, [], 'S.flags.ubWe===1&&S.flags.ubWs===1'], ['stadt', 'ubulrike', T, [], 'S.flags.ubSe===1'], ['stadt', 'ubschau', T, [0], 'S.flags.ubK===3'], ['pass', 'ubskadi', T, [], 'S.flags.ubKe===1']], 'gut'],
  ['angriff-de', 'de', 0, 1, 1, [['bucht', 'ubmuriel', T, [2], 'S.flags.ubMe===9'], ['bucht', 'ubwitwer', T, [], '1'], ['moor', 'ubwalda', T, [2], 'S.flags.ubWe===9'], ['feld', 'ubsibbe', T, [0], '1'], ['stadt', 'ubulrike', T, [2], 'S.flags.ubSe===3'], ['feld', 'ubtasche', T, [], '1'], ['pass', 'ubskadi', T, [2], 'S.flags.ubKe===9'],
    'ABLEGEN', ['stadt', 'ubulrike', T, [], 'S.flags.ubSt===1'], ['stadt', 'ubulrike', T, [], '1'], ['feld', 'ubtasche', T, [], '1']], 'bos'],
];
async function lauf(name, lang, fem, siegel, handy, schritte, ende) {
  const fehler = [], texte = new Set(), en = lang === 'en', ctx = await browser.newContext({ viewport: handy ? { width: 390, height: 844 } : { width: 1100, height: 800 }, deviceScaleFactor: BILDER ? 2 : 1, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, vib: 0, guide: 1, wx: 1, uw: 0, kh: 0 }, STAND]);
  const page = await ctx.newPage(), w = ms => page.waitForTimeout(ms), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 400))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  const pruef = (ok, t) => soll(ok, `${name}: ${t}`), bild = async n => { if (BILDER) { fs.mkdirSync(BILDER, { recursive: true }); await page.screenshot({ path: path.join(BILDER, `${name}-${n}.png`) }); } };
  const durch = async (antw, was) => { const a = [...antw]; let erst = 1; const t0 = Date.now(); let ruhe = 0;
    while (Date.now() - t0 < 90000) {
      if (await ev("mode==='walk'&&!stack.length&&!busy&&!B&&fade<.05")) { if (++ruhe > 3) return a.length === 0; await w(40); continue; } ruhe = 0;
      for (const t of await ev("[...UI.querySelectorAll('.dlg,.menu,.card,.bm,.toast')].map(e=>e.innerText)")) texte.add(t);
      if (await ev('!!B')) { if (await ev("!!UI.querySelector('.menu.cmd')")) await ev('for(const e of B.en)e.hp=Math.min(e.hp,1);0'); await page.keyboard.press('Enter'); await w(60); continue; }
      if (await ev("!!UI.querySelector('.menu.choice')")) { await w(120); await bild(was + '-wahl' + a.length); const n = a.length ? a.shift() : 9; for (let i = 0; i < n; i++) { await page.keyboard.press(n === 9 ? 'ArrowDown' : 'ArrowDown'); await w(40); } await page.keyboard.press('Enter'); await w(120); continue; }
      if (erst && await ev("!!UI.querySelector('.dlg')")) { await w(500); await bild(was); erst = 0; }
      await page.keyboard.press('Enter'); await w(35);
    } return false; };
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await w(400);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'"));
  pruef(await ev('!Object.keys(S.flags).some(k=>/^ub/.test(k))&&!!ents()'), 'alter Spielstand lädt');
  const ablegen = "S.chap=4;S.seal=false;Object.assign(S.flags,{endB:1,route:1,vorNacht:1,auEnde:1,hoehle:1});0";
  await ev(`Math.random=()=>.99;S.fem=${fem};S.party[0].n='${fem ? 'Kaela' : 'Kael'}';S.gold=5000;S.flags.wolfNein=3;S.flags.noxNein=3;S.flags.vampNein=3;S.flags.halbwolf=${fem};for(const m of S.party){m.lv=20;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}for(const m of ['bucht','moor','pass','feld','dorf'])S.flags['bes_'+m]=1;S.zb={n:9999,l:'',i:0,g:{},z:{},m:{}};S.ab={t:{},z:9999};0`);
  if (!siegel) await ev(ablegen);
  // Jede Figur zu Fuß erreichbar, nichts doppelt belegt, alle Ausgänge offen
  const wege = async wann => { for (const m of ALLE) for (const clk of [T, N]) { const p = await ev(`(()=>{S.map='${m}';S.clk=12000+${clk};S.x=-5;S.y=-5;const M=MAPS[S.map],E=ents(),zu=new Set(E.filter(e=>!e.flach&&e.prop!=='zbzeichen'||e.id==='ubplatz').map(e=>e.x+','+e.y)),frei=(x,y)=>M.rows[y]&&M.rows[y][x]!=null&&!SOLID.has(tileAt(M,x,y))&&!zu.has(x+','+y),st={bucht:[1,8],moor:[24,10],garten:[22,7],feld:[1,8],stadt:[1,8],pass:[24,17]}[S.map],s=new Set([st+'']),q=[st];
      for(const[x,y]of q)for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0]]){const k=(x+a)+','+(y+b);if(!s.has(k)&&frei(x+a,y+b)){s.add(k);q.push([x+a,y+b])}}
      const nah=e=>[[0,1],[1,0],[0,-1],[-1,0]].some(([a,b])=>s.has((e.x+a)+','+(e.y+b))),u=E.filter(e=>/^ub/.test(e.id)&&e.id!=='ubzeichen');
      return{n:u.length,weg:u.filter(e=>!nah(e)).map(e=>e.id),doppelt:u.filter(e=>E.some(o=>o!==e&&o.prop!=='zbzeichen'&&o.x===e.x&&o.y===e.y)||SOLID.has(tileAt(M,e.x,e.y))).map(e=>e.id),aus:M.exits.filter(e=>!nah(e)&&!s.has(e.x+','+e.y)).map(e=>e.to)}})()`);
      if (p.weg.length || p.doppelt.length || p.aus.length) pruef(false, `${wann} ${m}: ${JSON.stringify(p)}`); } };
  await wege('Anfang');
  let i = 0;
  for (const z of schritte) { i++;
    if (z === 'ABLEGEN') { await ev(ablegen); continue; }
    const [m, id, clk, antw, bed] = z;
    await ev(`S.map='${m}';S.clk=12000+${clk};S.steps=0;0`);
    const da = await ev(`(()=>{const e=ents().find(e=>e.id==='${id}');if(!e)return 0;const M=MAPS[S.map],zu=new Set(ents().map(e=>e.x+','+e.y));const p=[[0,1],[-1,0],[1,0],[0,-1]].map(([a,b])=>[e.x+a,e.y+b]).find(([x,y])=>M.rows[y]&&!SOLID.has(tileAt(M,x,y))&&!zu.has(x+','+y));if(p)placePlayer(p[0],p[1]);return 1})()`);
    if (!da) { pruef(false, `${i} ${m}/${id} fehlt`); continue; }
    if (BILDER) { await w(500); await bild(i + '-' + id + '-karte'); }
    await ev(`run(()=>ents().find(e=>e.id==='${id}').talk());0`); await w(120);
    const fertig = await durch(antw, i + '-' + id); const ok = await ev(`!!(${bed})`); if (!ok || !fertig) pruef(false, `${i} ${m}/${id} ${antw}: ${ok} ${fertig} ` + await ev('JSON.stringify(Object.fromEntries(Object.entries(S.flags).filter(([k])=>/^ub/.test(k))))')); else pruef(true, `${i} ${id} ${antw}`);
    for (const t of await ev('goalTeile().side.filter(x=>/^ub/.test(x.k)).map(x=>gT(x.t))')) texte.add(t);
    const zfehl = await ev("goalTeile().side.filter(x=>/^ub/.test(x.k)&&x.z).filter(x=>{const a=S.map,c=S.clk;S.map=x.z.map;const d=[20,260].some(t=>{S.clk=12000+t;return ents().some(e=>e.id===x.z.id)});S.map=a;S.clk=c;return!d}).map(x=>x.t)"); if (zfehl.length) pruef(false, 'Ziel führt ins Leere: ' + zfehl);
  }
  await wege('Ende');
  if (ende === 'alle') {
    pruef(await ev("goalTeile().side.some(x=>x.k==='ubl')"), 'Ziel: Gäste im Lager');
    await ev("S.clk=12000+230;run(()=>go('rastplatz',12,15));0"); await w(300); const f = await durch([], 'lager'); pruef(f && await ev('S.flags.ubFest===1&&S.gear.ubloeffel>0&&!isNight()'), 'alle vier am Feuer');
    if (BILDER) { await ev('delete S.flags.ubFest;S.clk=12000+260;placePlayer(12,12);0'); await w(900); await bild('lager-karte'); await ev('S.flags.ubFest=1;0'); }
    await ev('Math.random=()=>.1;0'); pruef(await ev("ubFriede(['harpyie'])&&ubFriede(['sirene','krabbe'])&&ubFriede(['moorhexe'])&&ubFriede(['halbwoelfin'])&&!ubFriede(['golem'])"), 'die vier Arten lassen Kael durch'); await ev('Math.random=()=>.99;0'); pruef(await ev("!ubFriede(['harpyie'])"), 'aber nicht immer');
    // Die Feder im Kampf
    await ev("S.party[0].eq.r='ubfeder';S.map='feld';run(()=>battle(['golem','golem'],{}));0"); await page.waitForFunction(() => window.__ev("!!B&&!!UI.querySelector('.menu.cmd')"), null, { timeout: 20000 });
    const t0 = Date.now(); let wind = 0; await ev('for(const e of B.en){e.mhp=e.hp=9999}0'); while (Date.now() - t0 < 30000 && !wind) { await page.keyboard.press('Enter'); await w(60); wind = await ev('!B||!!B.ubWind'); for (const t of await ev("[...UI.querySelectorAll('.bm')].map(e=>e.innerText)")) texte.add(t); }
    await page.waitForFunction(() => window.__ev('!B||B.en.every(e=>e.hp<9999)'), null, { timeout: 8000 }).catch(() => 0);
    pruef(wind && await ev('!!B&&B.en.every(e=>e.hp<9999)'), 'Feder: Windstoß trifft alle'); await w(800); await ev('for(const e of B.en)e.hp=1;0'); await durch([], 'feder'); await ev('S.clk=12020;0');
    pruef(await ev("(()=>{const m=S.party[0];m.eq.r='ubumhang';S.clk=12020;const a=stats(m).spd;S.clk=12260;return a-stats(m).spd})()") === 5, 'Umhang: am Tag schneller');
  }
  const enden = await ev("['licht','wahrheit','urteil','wandel','hain','nacht','vergessen','laterne'].map(a=>absTafeln(a).filter(t=>t.ub).map(t=>gT(t.n)+' '+gT(t.t)))"); pruef(enden.every(e => e.length === 1) && await ev(`absTafeln('wandel').find(t=>t.ub).t===UB_ABS.${ende}.t[0]`), 'Abspann: ein Bild, ' + ende); enden.flat().forEach(t => texte.add(t));
  // Fenna in Kapitel 8
  if (await ev('!!S.flags.ubWe&&S.flags.ubWe!==9')) { await ev("S.flags.mdFe=1;S.flags.k8End=1;S.flags.k8=6;S.map='schilfgrund';placePlayer(10,10);run(mdFenna);0"); await w(150); await durch([], 'fenna'); pruef(await ev('S.flags.ubFenna===1'), 'Fenna erinnert sich'); }
  pruef(await ev("(()=>{const k=JSON.parse(JSON.stringify(S));fixState(k);return Object.keys(S.flags).filter(i=>/^ub/.test(i)).every(i=>k.flags[i]===S.flags[i])})()"), 'Speichern behält alles');
  // Alle Texte dieser Datei
  for (const t of await ev("(()=>{const r=[];for(const k in SZ)if(/^ub/.test(k))for(const z of SZ[k])r.push(gT(z[0]),gT(z[1]));for(const e of TB)if(/^ub/.test(e.k))r.push(gT(e.n),gT(e.r),...e.t.map(gT));for(const z of UB_FRIEDE)r.push(gT(z[2]));for(const k of['ubperlen','ubumhang','ubfeder','ubloeffel'])r.push(gT(EQ[k].n),EQ[k].gfx?gT(EQ[k].gfx):'');for(const l of[...EN.ubskadi.lines,...LORE.ubskadi,...FAEH.ubskadi.map(x=>x.n[0])])r.push(gT(l));return r})()")) texte.add(t);
  const alle = [...texte].filter(Boolean); pruef(!alle.some(t => /\{[^}]*\||undefined|\[object|NaN/.test(t)), `${alle.length} Texte ohne Platzhalter`);
  if (en) { const de = alle.filter(t => DE.test(t.replace(/Schilfgrund|Weidenau/g, ''))); pruef(!de.length, 'alles auf Englisch ' + de.slice(0, 6).join(' | ')); }
  if (fem) { const k = alle.filter(t => /\bKael\b/.test(t)); pruef(!k.length, 'Texte sprechen von Kaela ' + k.slice(0, 3).join(' | ')); }
  pruef(!fehler.length, 'keine Fehler' + (fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : '')); await ctx.close();
}
await Promise.all(LAEUFE.filter(([n]) => NUR.some(x => n.startsWith(x))).map(l => lauf(...l).catch(e => soll(false, l[0] + ' Abbruch: ' + String(e.stack).slice(0, 500)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
