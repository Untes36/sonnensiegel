// Test für die alten Bekannten (js/altebekannte.js): Wer verschont oder verraten wurde, kommt zurück, als Helfer oder als Rächer
// Aufruf (im Ordner tests):  node altebekannte-test.mjs [--bilder=ordner] [--nur=gut,boese]   (etwa zwei Minuten)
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
const BOT = fs.readFileSync(path.join(HIER, 'bot-im-spiel.js'), 'utf8');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };

const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Jannik', 'Reinhild', 'Wendel'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };


// Jede Begegnung: Flags der Tat, Karte je Seite, Antwort 0 (freundlich) oder 1 (hart), erwarteter Merker
const TAT = {
  jost: { 1: ['jostFrei=1', 'feld', 1, 1], 2: ['jostOrden=1', 'feld', 2, 3] },
  emm: { 1: ['desert=2', 'bucht', 1, 1], 2: ['desert=1', 'pass', 2, 2] },
  lind: { 1: ['fam=2', 'bucht', 1, 1], 2: ['fam=3', 'bucht', 2, 3] },
  gesa: { 1: ['gesaV=3', 'wald', 1, 1], 2: ['gesaV=1', 'dorf', 2, 3] },
  faehr: { 1: ['kg_kgfaehr=3', 'klamm', 4, 4], 2: ['kg_kgfaehr=4', 'moor', 1, 1] },
  sack: { 1: ['kg_kgsack=3', 'garten', 1, 1], 2: ['kg_kgsack=4', 'wald', 2, 3] },
  dorte: { 1: ['auDorte=3', 'feld', 1, 1] }
};
const IDS = Object.keys(TAT);
async function lauf(name, lang, fem, seite, antwort, siegel) {
  const fehler = [], en = lang === 'en', ctx = await browser.newContext({ viewport: en ? { width: 390, height: 844 } : { width: 1000, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); },
    [{ lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, vib: 0, guide: 1, wx: 1 }, STAND]);
  const page = await ctx.newPage(), w = ms => page.waitForTimeout(ms), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 400))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  const pruef = (ok, t) => soll(ok, `${name}: ${t}`), bild = async n => { if (BILDER) { fs.mkdirSync(BILDER, { recursive: true }); await page.screenshot({ path: path.join(BILDER, `${name}-${n}.png`) }); } };
  const ruhig = "mode==='walk'&&!stack.length&&!busy&&!B";
  const bis = async (bed, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const r = await ev('__bot()'); if (await ev(bed)) return true; await w(r === 'warten' ? 50 : 20); } pruef(false, 'hängt bei ' + bed + ' ' + await ev('JSON.stringify(__info())')); return false; };
  // Nur zusehen: der Bot würde sonst selbst weiterlaufen
  const seh = async (bed, ms = 8000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(bed)) return true; await w(40); } return false; };
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await w(400);
  await ev(BOT); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'"));
  const aufKarte = m => ev(`S.map='${m}';placePlayer(...MAPS['${m}'].rows.flatMap((r,y)=>[...r].map((c,x)=>[x,y])).find(([x,y])=>x>4&&y>4&&x<MAPS['${m}'].rows[0].length-4&&!SOLID.has(tileAt(MAPS['${m}'],x,y))&&!ents().some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<2)));0`);
  // Ein Schritt ohne Zufallskampf und ohne Jäger
  const schritt = async () => { await ev(`window.__zuf=Math.random;Math.random=()=>.99;S.steps=0;delete S.flags.halbwolf;delete S.flags.vampir;(async()=>{busy=true;try{await onStep()}finally{busy=false}})();0`); await w(90); await ev('Math.random=__zuf;0'); };
  await ev(`S.fem=${fem};S.party[0].n='${fem ? 'Kaela' : 'Kael'}';S.chap=3;S.seal=true;S.clk=DAYN*30+20;for(const k of['endA','endB','route','lichtWeg'])delete S.flags[k];Object.assign(S.flags,{wolfNein:3,noxNein:3,vampNein:3,hexe:1,auEnde:1,klamm:1});for(const m of S.party){m.lv=26;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
    for(const k of['jostFrei','jostOrden','desert','fam','gesaV','kg_kgfaehr','kg_kgsack','auDorte'])delete S.flags[k];delete S.ab;0`);
  // Alter Spielstand: Zuerst wird nur gemerkt, dann vergehen Kämpfe
  const da = IDS.filter(id => TAT[id][seite]);
  await ev(`Object.assign(S.flags,{${da.map(id => { const [k, v] = TAT[id][seite][0].split('='); return `${k}:${v}`; }).join(',')}});(S.fq=S.fq||{});0`);
  await ev(`fqSet('o2',3);fqSet('k2',3);0`);
  await aufKarte(TAT[da[0]][seite][1]); await schritt(); await w(200);
  pruef(await ev(`!!S.ab&&${JSON.stringify(da)}.every(k=>S.ab.t[k]===S.bw)&&!abWer()`), 'alter Spielstand: Taten gemerkt, noch kommt niemand');
  await ev('S.bw+=7;0'); pruef(!await ev('abWer()'), 'nach sieben Kämpfen noch nicht'); await ev('S.bw+=1;0'); pruef(await ev(`abWer()==='${da[0]}'`), 'nach acht Kämpfen kommt der Erste');
  await ev("S.flags.auEnde=0;0"); await ev("S.flags.auEnde=1;S.chap=2;0"); pruef(!await ev('abWer()'), 'vor Kapitel 3 kommt niemand'); await ev('S.chap=3;0');
  if (!siegel) await ev("S.seal=false;S.flags.endB=1;S.flags.route=1;S.flags.vorNacht=1;0");
  const a = antwort;
  await ev(`__R.vorgabe=[[/gehen lassen|Let Wanka/,${a}],[/Abbeißen|Take a bite/,${a}],[/Freibrief|letter of release/,${a}],[/Stehen bleiben|Stand still/,${a}],[/Wachturm übergeben|Hand him over/,${a}],[/habe ihn getötet|I killed him/,${a}]];0`);
  for (const id of da) {
    const [, karte, gut, hart] = TAT[id][seite], soll2 = a ? hart : gut;
    await ev(`S.bw+=6;S.ab.t['${id}']=-99;0`); await aufKarte(karte);
    const wer = await ev('abWer()'); pruef(wer === id, `${id} ist auf ${karte} dran` + (wer === id ? '' : ` (statt dessen ${wer})`));
    await ev(`S.ab.k='${karte}';S.ab.n=2;0`); await schritt(); await w(150); pruef(await ev(`(${ruhig})&&!abSt('${id}')&&S.ab.n===1`), `${id}: nicht schon beim ersten Schritt`);
    await ev('for(const m of S.party)m.hp=Math.max(1,Math.round(stats(m).mhp*.6));0'); await schritt();
    pruef(await seh("stack.length>0&&!!UI.querySelector('.dlg')"), `${id}: die Szene beginnt`); await w(700); await bild(id + '-1');
    for (let i = 0; i < 400; i++) {
      await bis(`(!!B&&!!UI.querySelector('.menu.cmd'))||(${ruhig})||!!UI.querySelector('.menu.choice')`);
      if (await ev("!!B&&!!UI.querySelector('.menu.cmd')")) {
        await w(500); await bild(id + '-kampf');
        if (id === 'jost' && seite === 1 || id === 'gesa' && seite === 1) pruef(await ev(`B.en.every(e=>e.hp<e.mhp*.9&&e.buf&&e.buf.${id === 'jost' ? 'schwach' : 'lahm'})`), `${id}: die Hilfe wirkt schon vor der ersten Runde`);
        await ev('for(const e of B.en)e.hp=1;for(const m of B.pa){m.st.atk=900;m.st.def=900}0'); await bis('!B'); continue;
      }
      if (await ev("!!UI.querySelector('.menu.choice')&&!B")) { await w(250); await bild(id + '-wahl'); await bis("!UI.querySelector('.menu.choice')"); continue; }
      break;
    }
    const st = await ev(`abSt('${id}')`); pruef(st === soll2, `${id}: Merker ${st}, erwartet ${soll2}`);
    pruef(!await ev('abWer()'), `${id}: danach ist erst einmal Ruhe`);
  }
  await bild('buch'); pruef(await ev('(()=>{const k=JSON.parse(JSON.stringify(S));fixState(k);return JSON.stringify(k.ab)===JSON.stringify(S.ab)&&' + JSON.stringify(da) + '.every(i=>k.flags["ab_"+i]===S.flags["ab_"+i])})()'), 'Speichern und Laden behält alles');
  // Finale: Wer hilft in der Kathedrale? (die beiden anderen Gruppen von Wächtern bleiben)
  const n = await ev('abDa().length'); await ev('delete S.flags.domHilfe;delete S.flags.df4;S.flags.wulfhartW=1;S.seal=false;0');
  await ev('(async()=>{busy=true;try{await domHelfer();await vorNacht()}finally{busy=false}})();0'); await w(200); await bis(ruhig, 120000);
  pruef(await ev('!!S.flags.df4') === (n >= 4), `${n} Bekannte am Portal, eine Wache ${n >= 4 ? 'weniger' : 'bleibt'}`);
  // Alle Texte aller Fassungen: mit und ohne Siegel, Enden, Buch, Tagebuch
  await ev(`(async()=>{busy=true;try{for(const s of[true,false]){S.seal=s;for(const k of Object.keys(SZ).filter(k=>/^ab(Jost|Emm|Lind|Gesa|Faehr|Sack|Dorte|Nacht|Dom)/.test(k)))await sz(k)}}finally{busy=false}})();0`); await w(200); await bis(ruhig, 150000);
  const tafeln = await ev(`(()=>{const r=[],f=S.flags;for(const art of['licht','wahrheit','urteil','wandel'])for(const v of[1,2,3]){for(const id in AB)f['ab_'+id]=v;for(const t of absTafeln(art))r.push(gT(t.n||''),gT(t.t))}return r})()`);
  const texte = [...await ev(`[...__R.texts,...TB.filter(e=>/^ab(gut|schlecht)/.test(e.k)).flatMap(e=>[e.n,...e.t]),...Object.values(AB_DOM).flatMap(o=>Object.values(o).flatMap(z=>[z[0],z[1]])),...['abfeder','abstempel','abvogel','abknoten','abstiefel','abweide'].map(k=>EQ[k].n),...['abwanka','abmarit','abfischer'].flatMap(k=>[...LORE[k],...EN[k].lines,EN[k].n,...FAEH[k].map(f=>f.n[0])]),...Object.values(RISS_K).slice(-5)].map(t=>gT(String(t)))`), ...tafeln];
  pruef(!texte.some(t => /\{[^}]*\||undefined/.test(t)), `${texte.length} Texte ohne Platzhalter`);
  if (en) { const de = texte.filter(deutsch); pruef(!de.length, 'alles auf Englisch ' + de.slice(0, 8).join(' | ')); }
  if (fem) { const k = texte.filter(t => /\bKael\b/.test(t)); pruef(!k.length, 'Texte sprechen von Kaela ' + k.slice(0, 4).join(' | ')); }
  pruef(!fehler.length, 'keine Fehler' + (fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : '')); await ctx.close();
}
const NUR = (process.argv.find(a => a.startsWith('--nur=')) || '').slice(6).split(',');
await Promise.all([['gut-de', 'de', 0, 1, 0, 1], ['boese-en', 'en', 1, 2, 0, 1], ['boese-hart-de', 'de', 0, 2, 1, 1], ['gut-ohnesiegel-en', 'en', 1, 1, 1, 0]].filter(([n]) => NUR.some(x => n.startsWith(x))).map(a => lauf(...a).catch(e => soll(false, a[0] + ' Abbruch: ' + String(e.message).slice(0, 400)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
