// Test für die Elemente: Schwächen und Schutz bei Gegnern und Helden (js/elemente.js)
// Aufruf (im Ordner tests):  node elemente-test.mjs [Bilderordner]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const BILDER = process.argv[2]; if (BILDER) fs.mkdirSync(BILDER, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = q.url.split('?')[0]; if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  r.end(f.endsWith('.js') ? haken(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const fehler = [];
const pruef = (ok, was) => { if (!ok) fehler.push(was); console.log(ok ? 'ok    ' : 'FEHLER', was); };

for (const f of [{ n: 'pc-de', lang: 'de', vp: { width: 1000, height: 800 } }, { n: 'handy-en', lang: 'en', vp: { width: 375, height: 700 } }]) {
  const de = f.lang === 'de';
  const ctx = await browser.newContext({ viewport: f.vp, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(([l, st]) => {
    if (sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i', '1');
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 1 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', st);
  }, [f.lang, fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8')]);
  const page = await ctx.newPage();
  page.on('pageerror', e => fehler.push(f.n + ': ' + String(e.stack || e).slice(0, 500)));
  page.on('console', m => { if (m.type() === 'error') fehler.push(f.n + ': ' + m.text().slice(0, 300)); });
  const ev = c => page.evaluate(x => window.__ev(x), c);
  const taste = async k => { await page.keyboard.press(k); await sleep(120); };
  const bild = async n => { if (BILDER) await page.locator('#screen').screenshot({ path: path.join(BILDER, `${f.n}-${n}.png`) }); };
  const bis = async (c, ms = 15000) => { for (let i = 0; i < ms / 100; i++) { if (await ev(c)) return true; await sleep(100); } return false; };
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  await sleep(700); await taste('ArrowDown'); await taste('Enter');
  for (let i = 0; i < 100 && !await ev("mode==='walk'&&!!S&&!stack.length&&!busy"); i++) { await sleep(100); if (await ev('stack.length>0')) await taste('Enter'); }
  pruef(await ev("mode==='walk'&&!!S"), f.n + ': alter Spielstand lädt');

  // Tabellen: jeder Gegner und jeder Held hat eine Zeile, alle Elemente kommen vor, nichts zeigt ins Leere
  pruef((await ev("Object.keys(EN).filter(k=>!EL_GEGNER[k]&&!(EN[k].wk||[]).length).join()")) === '', f.n + ': jeder Gegner hat eine Zeile');
  pruef((await ev("Object.keys(EL_GEGNER).filter(k=>!EN[k]).join()+Object.values(EL_TECHNIK).flatMap(elListe).filter(k=>!SK[k]).join()")) === '', f.n + ': keine unbekannten Namen');
  pruef((await ev("Object.keys(LEARN).filter(k=>!EL_HELD[k]).join()")) === '', f.n + ': jeder Held hat eine Zeile');
  pruef((await ev("[...Object.values(EL_GEGNER),...Object.values(EL_HELD)].flatMap(([a,b])=>[...elListe(a),...elListe(b)]).filter(e=>!ELN[e]||!ELC[e]).join()")) === '', f.n + ': alle Elemente haben Namen und Farbe');
  pruef(await ev("Object.values(EL_GEGNER).every(([a,b])=>!elListe(a).some(e=>elListe(b).includes(e)))"), f.n + ': niemand ist zugleich schwach und geschützt');
  const zahl = await ev("Object.keys(ELN).map(e=>Object.values(EL_GEGNER).filter(([a])=>elListe(a).includes(e)).length)");
  pruef(Math.max(...zahl) <= Math.min(...zahl) * 3, f.n + ': Schwächen verteilt ' + zahl.join('/'));

  // Status zeigt die Elemente der Gruppe
  await ev("window.__zu=0;info(statusHTML()).then(()=>__zu=1);0"); await sleep(300); await bild('status');
  const st = await page.locator('.panel').last().innerText();
  pruef(st.includes(de ? 'Anfällig für:' : 'Weak to:') && !(!de && /Anfällig|Dunkelheit|Geschützt/.test(st)), f.n + ': Status zeigt Schwächen');
  await taste('Escape'); await bis('__zu===1');

  // Kampf: schwere, zahme Gegner mit viel LP, damit genau gemessen werden kann
  await ev("S.bes={};S.party=['kael','lyra','brann','wolf'].map(id=>mkMember(id,14));for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}S.items.blitzgl=2;window.__alt=enemyTurn;enemyTurn=()=>new Promise(r=>setTimeout(r,60));window.__wahl=chooseCmd;window.__naechst=[];chooseCmd=async m=>__naechst.length&&__naechst[0].m===m.id?(c=>({...c,t:c.t??aliveEn()[0]}))(__naechst.shift().c):__halt?__wahl(m):{type:'def'};window.__halt=0;window.__erg=null;battle(['aschhund','kraehe'],{boss:1,safe:1}).then(r=>__erg=r);0");
  pruef(await bis('!!B&&B.en.length===2&&!!B.pa'), f.n + ': Kampf beginnt');
  await ev("for(const e of B.en){e.hp=e.mhp=99999;e.st.def=0}window.__treffer=[];{const h=hurt;hurt=(t,d,e,o)=>{const a=t.hp;h(t,d,e,o);if(e)__treffer.push([t.id,d,a-t.hp])}};0");
  const tat = async (m, c) => { await sleep(1500); await ev(`__treffer.length=0;__naechst.push({m:'${m}',c:${c}});0`); await bis('!__naechst.length&&__treffer.length>0', 40000); await sleep(200); return ev('__treffer.slice()'); };
  const mal = l => l[0] ? +(l[0][2] / l[0][1]).toFixed(1) : null;
  pruef(mal(await tat('lyra', "{type:'sk',k:'frost',t:B.en[0]}")) === 1.6, f.n + ': Eis gegen Aschehund wirkt stark');
  pruef(mal(await tat('brann', "{type:'sk',k:'glut',t:B.en[0]}")) === .5, f.n + ': Feuer gegen Aschehund wirkt halb');
  pruef(mal(await tat('brann', "{type:'atk',t:B.en[0]}")) === 1, f.n + ': einfacher Angriff ohne Element');
  pruef(mal(await tat('wolf', "{type:'sk',k:'schemenlauf',t:B.en[1]}")) === .5, f.n + ': Technik ohne eigene Angabe bekommt ihr Element');
  pruef(mal(await tat('kael', "{type:'it',k:'blitzgl',t:B.en[1]}")) === 1.6, f.n + ': Gewitterglas trifft die Krähe hart');
  const b = await ev("JSON.stringify([S.bes.aschhund.el,S.bes.kraehe.el])");
  pruef(b === '[{"eis":1,"feuer":1},{"dunkel":1,"blitz":1}]', f.n + ': das Spiel merkt sich die Funde ' + b);

  // Helden: gemittelt, weil der Schaden schwankt
  const held = await ev("(()=>{const e=B.en[0],mk=(id,el)=>{const m=B.pa.find(x=>x.id===id),g=m.guard;m.guard=0;let s=0;for(let i=0;i<400;i++)s+=fSchaden(e,{n:['x'],m:9,a:'hieb',el},m).d;m.guard=g;return s/400};return[mk('kael','dunkel')/mk('kael'),mk('kael','licht')/mk('kael'),mk('brann','eis')/mk('brann')]})()");
  pruef(Math.abs(held[0] - 1.3) < .07 && Math.abs(held[1] - .7) < .05 && Math.abs(held[2] - 1.3) < .07, f.n + ': Helden ' + held.map(x => x.toFixed(2)).join(' / '));
  const kael = await ev("(()=>{const m=B.pa[0],r=[];S.flags.bund='kreis';r.push(elHeld(m).join('|'));S.flags.bund='daemmerung';r.push(elHeld(m).join('|'));delete S.flags.bund;m.vampG=1;r.push(elHeld(m).join('|'));delete m.vampG;m.wolfG=1;r.push(elHeld(m).join('|'));delete m.wolfG;return r.join(' ; ')})()");
  pruef(kael === 'feuer|natur ; licht|dunkel ; licht,feuer|dunkel ; feuer|eis', f.n + ': Fraktion und Gestalt ändern Kael ' + kael);

  // Anzeige: Ansage mit Element, Hinweis bei der Zielwahl und im Technik-Menü
  await ev("__halt=1;0"); await bis('stack.length>0', 30000);
  await ev("B.en[0].plan={f:FAEH.aurelian.find(x=>x.gross),t:B.pa[0],r:99,d:0,max:99999};note(planText());0"); await sleep(300); await bild('ansage');
  const an = await ev('B.msgEl.textContent'); pruef(an.includes(de ? 'Element: Dunkelheit. Ziel:' : 'Element: Darkness. Target:') && (de || !/bereitet|Ziel/.test(an)), f.n + ': Ansage „' + an + '“');
  await ev('B.en[0].plan=null;0');
  await taste('Enter'); await sleep(200); await bild('ziel');
  const zi = await ev('B.msgEl.textContent'); pruef(zi.includes(de ? 'Schwäche: Eis' : 'Weakness: Ice') && zi.includes(de ? 'Widerstand: Feuer' : 'Resistance: Fire'), f.n + ': Zielwahl „' + zi + '“');
  await taste('Escape'); await taste('ArrowDown'); await taste('Enter'); await sleep(200);
  if (await ev("!B.msgEl.textContent.includes('MP)')")) { await taste('Escape'); await taste('ArrowDown'); await taste('Enter'); await sleep(200); }
  await bild('technik');
  const te = await ev('B.msgEl.textContent'); pruef(te.includes(de ? 'Licht' : 'Light'), f.n + ': Technik „' + te + '“');
  const zeilen = await ev("[...document.querySelectorAll('.sub button[data-j]')].map(b=>[b.querySelector('span').textContent,(b.querySelector('img.elsym')||{}).alt||''].join('=')).join()");
  pruef(zeilen.split(',').length > 3 && zeilen.split(',').every(z => z.endsWith(de ? '=Licht' : '=Light')), f.n + ': Symbole im Technik-Menü ' + zeilen);
  pruef(await ev("Object.keys(ELN).every(e=>elSymbol(e).length>100)&&new Set(Object.keys(ELN).map(elSymbol)).size===6"), f.n + ': jedes Element hat ein eigenes Symbol');
  // Wurfgegenstände und Ultimate
  await taste('Escape'); await ev("Object.assign(S.items,{feuerfl:1,eissp:1,dornsa:1,nachtst:1});for(const m of B.pa)m.lb=100;0"); await taste('Escape'); await sleep(300);
  const knopf = async i => { await page.locator('.menu.box button[data-j]').nth(i).click(); await sleep(250); };
  const liste = () => ev("[...document.querySelectorAll('.menu.box button[data-j]')].map(b=>[b.querySelector('span').textContent,(b.querySelector('img.elsym')||{}).alt||''].join('=')).join()");
  const haupt = (await liste()).split(','), ui = haupt.findIndex(z => z.includes('Ultimate'));
  pruef(ui > 0 && !haupt[ui].endsWith('='), f.n + ': Ultimate zeigt ihr Element ' + haupt[ui]);
  await knopf(ui); await bild('ultimate'); await taste('Escape'); await knopf(ui + 1); await bild('gegenstand');
  const ge = await liste(); pruef((de ? ['Feuer', 'Eis', 'Blitz', 'Natur', 'Dunkelheit'] : ['Fire', 'Ice', 'Lightning', 'Nature', 'Darkness']).every(e => ge.includes('=' + e)), f.n + ': Wurfgegenstände zeigen ihr Element ' + ge);
  await taste('Escape');
  // Technik-Menü verschiedener Helden
  for (const id of ['lyra', 'brann', 'wolf', 'morla', 'sigrun', 'serana', 'hasel', 'levin']) {
    await ev(`window.__m=mkMember('${id}',20);__m.st=stats(__m);technikMenu(__m,skillsOf(__m),'x');0`); await sleep(150); await bild('technik-' + id);
    pruef(await ev("[...document.querySelectorAll('.sub button[data-j]')].every(b=>b.scrollWidth<=b.clientWidth+1)"), f.n + ': Zeilen passen bei ' + id);
    await taste('Escape');
  }
  await taste('Escape');
  await ev("__halt=0;for(const e of B.en)e.hp=1;chooseCmd=async m=>({type:'atk',t:aliveEn()[0]});0"); await taste('Escape'); await taste('Enter'); await taste('Enter');
  for (let i = 0; i < 100 && !await ev('__erg'); i++) { await sleep(200); await taste('Enter'); }
  pruef(await ev('__erg') === 'win', f.n + ': Kampf endet mit Sieg');
  await ev('enemyTurn=__alt;chooseCmd=__wahl;0'); await bis('!busy&&!stack.length', 5000);

  // Monsterbuch: Gefundenes steht da, der Rest bleibt ???; ein alter Eintrag kennt weiter alles
  await ev("S.bes={koloss:{s:1,k:1,el:{blitz:1}},hexe:{s:1,k:1,wk:1,rs:1}};0");
  pruef(await ev("mbEl(S.bes.koloss,EN.koloss,'wk')") === (de ? 'Blitz, ???' : 'Lightning, ???'), f.n + ': Monsterbuch zeigt nur Gefundenes');
  pruef(await ev("mbEl(S.bes.hexe,EN.hexe,'wk')") === (de ? 'Eis, Licht' : 'Ice, Light'), f.n + ': alte Einträge bleiben bekannt');
  await ev("window.__zu=0;mbSeite(['koloss','hexe'],0).then(()=>window.__zu=1);0"); await sleep(500); await bild('buch'); await taste('Escape');
  await ctx.close();
}
await browser.close(); server.close();
console.log(fehler.length ? '\n' + fehler.length + ' Fehler:\n' + fehler.join('\n') : '\nAlles in Ordnung.');
process.exit(fehler.length ? 1 : 0);
