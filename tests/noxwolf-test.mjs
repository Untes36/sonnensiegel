// Test für Nox als Werwolf (js/noxwolf.js): Angebot, Verwandlung, eigene Wolfskünste, Panik der Gegner, alter Spielstand
// Aufruf (im Ordner tests):  node noxwolf-test.mjs [--bilder=ordner]   (etwa eine Minute)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const BILDER = (process.argv.find(a => a.startsWith('--bilder=')) || '').slice(9);
const EINSTIEG = 'window.claude?.hot?.ready', STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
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
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };

async function lauf(lang, fem) {
  const fehler = [], en = lang === 'en', ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast: 2, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms), bild = async n => { if (BILDER) await page.screenshot({ path: path.join(BILDER, `${n}-${lang}.png`) }); };
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  soll(await ev("!S.flags.noxWerwolf&&!skillsOf(mkMember('wolf',20)).includes('werwolfgestalt')"), `${lang}: alter Spielstand lädt, Nox ist noch ein Wolf`);
  // Vorbereitung: Nacht im Wald, Texte mitschreiben, Antworten vorgeben
  await ev(`stack.length=0;UI.innerHTML='';busy=false;achCheck=()=>0;save=()=>{};if(${fem}){S.fem=1;S.party[0].n='Kaela'}if(!has('wolf'))S.party.push(mkMember('wolf',14));for(const i of['lyra','brann'])if(!has(i))S.party.push(mkMember(i,14));
    window.__t=[];window.__a=0;say=async(n,t)=>{__t.push(gT(t))};ask=async(q,o)=>{__t.push(gT(q),...o.map(gT));return typeof __a==='function'?__a(q):__a};
    S.map='wald';S.clk=250;for(const k of['route','endB','halbwolf','wolfNein','wolfAngN'])delete S.flags[k];S.flags.nacht1=1;0`);
  soll(await ev('isNight()&&!nxAngebotOk()'), `${lang}: ohne Begegnung mit dem Werwolf kein Angebot an Nox`);
  await ev('nwAngebot()'); soll(await ev('S.flags.halbwolf===1&&S.flags.noxWerwolf===1'), `${lang}: Der Werwolf fragt gleich nach Kaels Zusage auch nach Nox`);
  // Zwei getrennte Angebote: jede Mischung aus Ja und Nein; __a antwortet je nach Frage
  for (const [k, n] of [[0, 1], [1, 0], [1, 1]]) {
    await ev(`for(const x of['halbwolf','wolfNein','wolfAngN','noxWerwolf','noxNein'])delete S.flags[x];__t.length=0;__a=q=>/Nox/.test(q)?${n}:${k};nwAngebot()`);
    soll(await ev(`!!S.flags.halbwolf===${!k}&&!!S.flags.noxWerwolf===${!n}&&__t.filter(t=>/${en ? 'vanishes|disappears' : 'verschwindet'}/.test(t)).length===1`), `${lang}: Hauptfigur ${k ? 'nein' : 'ja'}, Nox ${n ? 'nein' : 'ja'}: beides gilt getrennt, der Werwolf geht einmal`);
  }
  await ev("for(const x of['halbwolf','wolfNein','wolfAngN','noxWerwolf','noxNein'])delete S.flags[x];S.flags.vampir=1;S.nxS=69;__a=0;nxAngebotOk()?nxAngebot():0"); soll(await ev('S.flags.noxWerwolf===1&&!S.flags.halbwolf'), `${lang}: Ist die Hauptfigur Vampir, kommt der Werwolf trotzdem für Nox`);
  // Trägt die Hauptfigur Vampirblut, bietet der Werwolf ihr den Rückweg an und fragt danach nach Nox
  for (const [k, n] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
    await ev(`for(const x of['halbwolf','wolfNein','wolfAngN','noxWerwolf','noxNein','vampSeitN','vampAngN'])delete S.flags[x];S.flags.vampir=1;S.nwS=999;__t.length=0;__a=q=>/Nox/.test(q)?${n}:${k};nwNacht()`);
    soll(await ev(`!!S.flags.halbwolf===${!k}&&!!S.flags.vampir===${!!k}&&!!S.flags.noxWerwolf===${!n}&&__t.filter(t=>/${en ? 'vanishes|disappears' : 'verschwindet'}/.test(t)).length===1`), `${lang}: als Vampir: Wechsel ${k ? 'nein' : 'ja'}, Nox ${n ? 'nein' : 'ja'}`);
  }
  await ev("for(const x of['wolfAngN','noxWerwolf','noxNein','vampAngN'])delete S.flags[x];S.flags.vampir=1;S.flags.wolfNein=3;S.nxS=69;__a=0;nwNacht()"); soll(await ev('S.flags.noxWerwolf===1&&S.flags.vampir===1'), `${lang}: Auch wenn er die Hauptfigur nicht mehr fragt, kommt er für Nox`);
  await ev("for(const x of['halbwolf','wolfNein','wolfAngN','vampAngN'])delete S.flags[x];S.flags.noxWerwolf=1;S.flags.halbwolf=1;S.flags.wolfAngN=0;S.vpS=999;__a=0;vpAngebot()"); soll(await ev('S.flags.vampir===1&&!S.flags.halbwolf&&S.flags.noxWerwolf===1'), `${lang}: Wird die Hauptfigur Vampir, behält Nox den Werwolf`);
  await ev('delete S.flags.vampAngN;delete S.flags.wolfNein;delete S.flags.vampir;S.flags.halbwolf=1;delete S.flags.noxWerwolf;delete S.flags.wolfAngN;S.nxS=69;__t.length=0;0');
  await ev('__a=1;nwNacht()'); soll(await ev('S.flags.noxNein===1&&!S.flags.noxWerwolf&&!nxAngebotOk()'), `${lang}: Ablehnen geht, in derselben Nacht fragt er nicht noch einmal`);
  await ev('delete S.flags.wolfAngN;S.nxS=69;__a=0;nwNacht()'); soll(await ev('S.flags.noxWerwolf===1&&!nxOffen()'), `${lang}: Wer schon Halbwolf ist, wird später nach Nox gefragt`);
  await ev('delete S.flags.noxWerwolf;delete S.flags.wolfAngN;S.flags.noxNein=2;__a=1;nwNacht();S.nxS=69;nwNacht()'); soll(await ev('S.flags.noxNein===3&&!nxOffen()'), `${lang}: Nach dreimal Nein ist Schluss`);
  const texte = await ev('__t'); soll(!texte.some(t => /[{}|]|undefined/.test(t)), `${lang}: ${texte.length} Texte ohne Platzhalter`);
  if (en) { const de = texte.filter(t => /[äöüß]|\b(der|die|und|nicht|ist)\b/i.test(t.replace(/\bdie\b/g, ''))); soll(!de.length, `en: Angebot ganz auf Englisch ${de.slice(0, 3).join(' | ')}`); }
  if (fem) soll(!texte.some(t => /Kael(?!a)/.test(t)), `${lang}: Texte sprechen von Kaela`);
  // Kampf: beide verwandeln sich über das Menü
  await ev(`S.flags.noxWerwolf=1;S.flags.halbwolf=1;S.flags.planTipp=1;S.flags.wolfG1=1;delete S.flags.noxWolf1;S.party=['kael','wolf','lyra','brann'].map(i=>{const m=mkMember(i,18);if(i==='kael'&&${fem})m.n='Kaela';return m});for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
    enemyTurn=async()=>{};window.__m=[];bmsg=(alt=>(t,ms)=>{__m.push(gT(t));return alt(t,ms)})(bmsg);window.__ende=0;busy=true;battle(['golem','skelett'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0`);
  await page.waitForSelector('.cmd'); await w(300);
  const knopf = async t => { await page.locator('.cmd button', { hasText: t }).first().click(); await w(150); }, werte = () => ev('B.en.map(e=>[e.st.atk,e.st.def,e.st.mag,e.st.spd])');
  const vor = await werte(), nAtk = await ev('B.pa[1].st.atk');
  await knopf(en ? 'Wolf Form' : 'Wolfsgestalt'); await page.waitForFunction(() => window.__ev('B.act===1')); await w(150);
  await bild('menue'); await knopf(en ? 'Werewolf' : 'Werwolf');
  const abwehr = async () => { await page.waitForSelector('.cmd'); await knopf(en ? await ev("tr('Abwehr')") : 'Abwehr'); };
  await page.waitForFunction(() => window.__ev('B.act===2')); await abwehr(); await page.waitForFunction(() => window.__ev('B.act===3')); await abwehr();
  await page.waitForFunction(() => window.__ev('B.en[0].panik'), null, { timeout: 25000 }); await w(250); await bild('panik');
  const nach = await werte(); soll(nach.every((e, i) => e.every((x, j) => x > vor[i][j] || !vor[i][j])), `${lang}: Panik hebt Angriff, Abwehr, Magie und Tempo (${vor[0]} → ${nach[0]})`);
  soll(await ev('(()=>{const m=B.pa[1],a=pPos(1),v=m.wolfVor;delete m.wolfVor;const b=pPos(1);m.wolfVor=v;return !!v&&a+""===b+""})()'), `${lang}: Nox bleibt als Werwolf auf seinem Platz in der Reihe`);
  soll(await ev(`B.pa[1].wolfG===1&&B.pa[1].st.atk>${nAtk}*1.3&&lookOf(B.pa[1]).werwolf===1&&!lookOf(B.pa[0]).werwolf`), `${lang}: Nox ist Werwolf und stärker`);
  soll(await ev(`__m.some(t=>t.startsWith('${en ? 'Two beasts' : 'Zwei Bestien'}'))`), `${lang}: Meldung zur Panik`);
  await page.waitForSelector('.cmd', { timeout: 25000 }); await w(300); await bild('kampf');
  await abwehr(); await page.waitForFunction(() => window.__ev('B.act===1')); await knopf(en ? 'Wolf Arts' : 'Wolfskünste'); await w(150); await bild('kuenste');
  const reiter = await page.locator('.sub .mr button').count(); soll(reiter === 3, `${lang}: Wolfskünste von Nox haben ${reiter} Reiter`);
  const namen = await ev('wolfsKuenste(B.pa[1]).map(k=>gT(SK[k].n)+" "+gT(SK[k].d))'); soll(namen.length === 7 && (!en || !namen.some(t => /[äöüß]/.test(t))), `${lang}: ${namen.length} eigene Künste`);
  soll(await ev("wolfsKuenste(B.pa[0]).every(k=>!wolfsKuenste(B.pa[1]).includes(k))"), `${lang}: Nox und Kael haben verschiedene Künste`);
  await page.keyboard.press('Escape'); await w(150);
  // Wirkungen direkt
  await ev('for(const e of B.en)e.hp=e.mhp=99999;for(const m of B.pa)m.mp=200;0');
  const tu = (i, k) => ev(`doCmd(B.pa[${i}],{type:'sk',k:'${k}',t:B.en[0]}).then(()=>phaseCheck())`);
  await tu(1, 'panzerriss'); soll(await ev('B.en[0].hp<99999&&B.en[0].buf.mark===3'), `${lang}: Panzerriss öffnet die Deckung`);
  await ev('B.pa[1].hp=20;0'); await tu(1, 'blutmahl'); soll(await ev('B.pa[1].hp>20'), `${lang}: Blutmahl heilt Nox`);
  await tu(1, 'waechterfell'); soll(await ev('B.pa.every(m=>m.buf&&m.buf.def)'), `${lang}: Wächterblut schützt alle`);
  for (const k of ['knochenbrecher', 'mondsturz']) { const h = await ev('B.en[0].hp'); await tu(1, k); soll(await ev(`B.en[0].hp<${h}`), `${lang}: ${k} trifft`); }
  { const h = await ev('B.en[1].hp'); await tu(1, 'schattenhatz'); soll(await ev(`B.en[1].hp<${h}`), `${lang}: Schattenhatz trifft alle`); }
  // Panik endet, wenn Nox fällt oder sich zurückverwandelt, und kommt wieder
  await ev('B.pa[1].hp=0;phaseCheck()'); soll(JSON.stringify(await werte()) === JSON.stringify(vor), `${lang}: Fällt Nox, legt sich die Panik, alle Werte wie vorher`);
  await ev('B.pa[1].hp=50;phaseCheck()'); soll(await ev('B.en.every(e=>e.panik)'), `${lang}: Steht er wieder auf, kommt sie zurück`);
  await tu(0, 'menschengestalt'); soll(JSON.stringify(await werte()) === JSON.stringify(vor), `${lang}: Verwandelt sich Kael zurück, endet sie`);
  await tu(1, 'vierpfoten'); soll(await ev(`!B.pa[1].wolfG&&B.pa[1].st.atk===${nAtk}`), `${lang}: Rückwandlung stellt Nox' Werte her`);
  await tu(1, 'werwolfgestalt'); soll(await ev('B.pa[1].wolfG&&!B.en.some(e=>e.panik)'), `${lang}: Nox allein löst keine Panik aus`);
  await ev('S.flags.vampir=1;delete S.flags.halbwolf;0'); await tu(0, 'vampirgestalt'); soll(await ev('B.pa[0].vampG&&B.en.every(e=>e.panik)'), `${lang}: Vampir und Werwolf zusammen lösen Panik aus`); await bild('vampir-panik'); await tu(0, 'blutruhe'); soll(JSON.stringify(await werte()) === JSON.stringify(vor), `${lang}: Legt sich die Vampirgestalt, endet sie`);
  // Kampfende räumt auf: der Auto-Kampf gewinnt mit der neuen Gestalt
  await ev('for(const e of B.en)e.hp=1;0'); await page.waitForSelector('.cmd'); await knopf('Auto');
  await page.waitForFunction(() => window.__ende, null, { timeout: 40000 }); soll(await ev("__ende==='win'&&S.party.every(m=>!m.wolfG&&!m.wolfVor)"), `${lang}: Sieg, danach sind alle wieder sie selbst`);
  soll(!fehler.length, `${lang}: keine Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
await Promise.all([lauf('de', 1), lauf('en', 0)].map(p => p.catch(e => soll(false, 'Abbruch: ' + String(e.message).slice(0, 500)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
