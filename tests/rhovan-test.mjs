// Test für Rhovan (js/rhovan.js): Wiedersehen am Hain, Kampf, beide Wahlen, Rufen, Jagd des Rudels, Tagebuch und Enden
// Aufruf (im Ordner tests):  node rhovan-test.mjs [--bilder=ordner] [--nur=schonen,toeten]   (etwa eine Minute)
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Jannik'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };

async function lauf(name, lang, fem, schonen) {
  const fehler = [], en = lang === 'en', ctx = await browser.newContext({ viewport: en ? { width: 390, height: 844 } : { width: 1000, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); },
    [{ lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, vib: 0, guide: 1, wx: 1 }, STAND]);
  const page = await ctx.newPage(), w = ms => page.waitForTimeout(ms), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 400))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  const pruef = (ok, t) => soll(ok, `${name}: ${t}`), bild = async n => { if (BILDER) { fs.mkdirSync(BILDER, { recursive: true }); await page.screenshot({ path: path.join(BILDER, `${name}-${n}.png`) }); } };
  const ruhig = "mode==='walk'&&!stack.length&&!busy&&!B";
  const bis = async (bed, ms = 90000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const r = await ev('__bot()'); if (await ev(bed)) return true; await w(r === 'warten' ? 50 : 20); } pruef(false, 'hängt bei ' + bed + ' ' + await ev('JSON.stringify({mode,busy,t:UI.innerText.slice(0,160)})')); return false; };
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await w(400);
  await ev(BOT); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'"));
  const heil = 'for(const m of S.party){m.lv=26;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0', nacht = n => `S.clk=DAYN*${n}+250;isNight()`;
  await ev(`S.fem=${fem};S.party[0].n='${fem ? 'Kaela' : 'Kael'}';S.chap=3;S.seal=true;for(const k of['endA','endB','route','tarekTag'])delete S.flags[k];for(const id of['lyra','brann','wolf'])if(!has(id)&&S.party.length<4)S.party.push(mkMember(id,26));__R.texts.clear();${heil}`);
  pruef(await ev("has('wolf')"), 'Nox ist dabei');
  // Wann er kommt
  await ev(nacht(10)); const N = await ev('nachtNr()');
  await ev('delete S.flags.wolfAngN;delete S.flags.rwDa;0'); pruef(!await ev('rwBereit()'), 'ohne frühere Begegnung kommt er nicht');
  await ev(`S.flags.wolfAngN=${N}-1;S.map='wald';placePlayer(13,10);${nacht(10)};S.steps=0;(async()=>{busy=true;try{await onStep()}finally{busy=false}})();0`); await bis(ruhig); pruef(!await ev('S.flags.rwDa'), 'eine Nacht später noch nicht');
  await ev(`S.flags.wolfAngN=${N}-2;S.chap=2;0`); pruef(!await ev('rwBereit()'), 'in Kapitel 2 noch nicht');
  await ev(`S.chap=3;0`); await ev(`${heil};S.map='wald';placePlayer(13,10);S.steps=0;(async()=>{busy=true;try{await onStep()}finally{busy=false}})();0`); await bis(ruhig); pruef(await ev('S.flags.rwDa===1'), 'nach zwei Nächten in Kapitel 3 wartet er');
  pruef(await ev("fqSide().some(z=>z.k==='wa_rhovan')"), 'Nebenziel steht in der Liste');
  // Bei Tag nur die Spur, der Weg ist frei
  const hin = `(()=>{S.map='wald';placePlayer(13,18);const M=MAPS.wald,es=ents(),z=es.find(e=>e.id==='wa_rhovan');if(!z)return 'fehlt';const zu=new Set(es.filter(e=>!e.flach).map(e=>e.x+','+e.y)),q=[[13,18]],s=new Set(['13,18']);
    while(q.length){const[x,y]=q.shift(),d=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const X=x+d[i][0],Y=y+d[i][1];if(X===z.x&&Y===z.y){placePlayer(x,y);S.dir=i;return 'ok'}if(X<0||Y<0||Y>=M.rows.length||X>=M.rows[0].length||s.has(X+','+Y)||zu.has(X+','+Y)||SOLID.has(tileAt(M,X,Y)))continue;s.add(X+','+Y);q.push([X,Y])}}return 'kein Weg'})()`;
  await ev('S.clk=DAYN*20+20;0'); pruef(await ev(hin) === 'ok', 'Weg zur Spur ist frei'); await w(500); await bild('spur'); await page.keyboard.press('Enter'); await w(200); await bis(ruhig); pruef(!await ev('S.flags.rwRede'), 'bei Tag kein Kampf');
  // Nachts: Gespräch, Kampf, Wahl
  await ev(nacht(12)); await ev(`${heil};__R.vorgabe=[[/Bereit|Ready/,0],[/Ihn verschonen|Spare him/,${schonen ? 0 : 1}]];0`);
  pruef(await ev(hin) === 'ok', 'Weg zu ihm ist frei'); await w(600); await bild('hain'); await page.keyboard.press('Enter'); await w(300); await bild('rede');
  await bis("!!B&&!!UI.querySelector('.menu.cmd')"); await w(500); await bild('kampf');
  pruef(await ev("B.en[0].id==='wrhovan'"), 'der Kampf gegen ihn beginnt'); await ev("for(const m of B.pa){m.st.def=400;m.st.mag=300;m.st.atk=400}0");
  await bis(`waSt('rhovan')>0&&` + ruhig, 150000); pruef(await ev("waSt('rhovan')") === (schonen ? 1 : 2), 'die Wahl zählt'); pruef(!await ev("fqSide().some(z=>z.k==='wa_rhovan')"), 'Nebenziel ist weg');
  await ev(hin); await w(300); await bild('danach');
  const tag = await ev(`TB.filter(e=>/^rhovan/.test(e.k)&&e.w(S.flags)).map(e=>e.k).join()`); pruef(tag === (schonen ? 'rhovan' : 'rhovantot'), 'Tagebuch: ' + tag);
  if (schonen) {
    pruef(await ev(hin) === 'ok', 'er hält nachts am Hain Wache'); await page.keyboard.press('Enter'); await w(200); await bis(ruhig);
    pruef(await ev("waFrei('rhovan')===2&&(S.riss=[],waFrei('rhovan')===2)"), 'rufbar, auch ohne Risse');
    // Rufen über das echte Menü
    await ev(`${heil};EN.rwTest={...EN.golem,hp:60000,atk:14,mag:14,lvS:0};(async()=>{await battle(['rwTest'],{boss:1})})();0`);
    await bis("!!B&&!!UI.querySelector('.menu.cmd')"); const zahl = await ev('S.party.length');
    await page.locator('.menu.cmd button', { hasText: '✧' }).first().click(); await w(300); await bild('rufen'); await page.locator('.menu button', { hasText: 'Rhovan' }).last().click();
    await page.waitForFunction(() => window.__ev('!!B&&!!B.wa'), null, { timeout: 20000 }); const lp = await ev('B.en[0].hp'); await w(2500); await bild('gerufen');
    await bis('!!B&&!B.wa', 120000); pruef(await ev('S.party.length') === zahl && await ev('B.en[0].hp') < lp, 'er kämpft, geht nach seiner Ultimate, die Helden sind zurück');
    await ev('for(const e of B.en)e.hp=1;0'); await bis(ruhig);
    await ev(`${nacht(14)};S.map='feld';0`); pruef(!await ev('rwJagdOk()'), 'keine Jagd, wenn er lebt');
  } else {
    pruef(await ev("'wolfszahn' in S.gear&&!nxOffen()&&!waRufbar({})"), 'Beute da, keine Angebote und kein Rufen mehr');
    await ev(`S.flags.rwNacht=nachtNr();S.map='feld';0`); pruef(!await ev('rwJagdOk()'), 'in der Nacht der Tat noch keine Jagd');
    // Drei Nächte: Warnung, dann je ein anderer Jäger, nur einmal je Nacht
    const schritt = '(async()=>{busy=true;try{await onStep()}finally{busy=false}})()';
    for (const [i, id] of ['rwblut', 'rwbleich', 'rwkette'].entries()) {
      await ev(`${heil};${nacht(15 + i)}`); await ev(`S.map='feld';placePlayer(...MAPS.feld.rows.flatMap((r,y)=>[...r].map((c,x)=>[x,y])).find(([x,y])=>x>4&&y>4&&!SOLID.has(tileAt(MAPS.feld,x,y))&&!ents().some(e=>e.x===x&&e.y===y)));S.steps=0;0`);
      pruef(await ev('rwJagdOk()'), `Nacht ${i + 1}: die Jagd ist offen`);
      await ev(`S.rw={n:nachtNr(),z:1,w:0};window.__zuf=Math.random;Math.random=()=>.99;${schritt};0`); await w(120); await ev('Math.random=__zuf;0'); await bis(ruhig);
      const s = await ev('JSON.stringify(S.rw||null)'); pruef(JSON.parse(s)?.w === 1 && JSON.parse(s).z >= 9, `Nacht ${i + 1}: erst die Warnung ${s}`);
      await ev(`${heil};S.rw.z=1;Math.random=()=>.99;${schritt};0`); await w(120); await ev('Math.random=__zuf;0'); await bis("!!B&&!!UI.querySelector('.menu.cmd')"); await w(500); await bild(id);
      pruef(await ev(`B.en.length===1&&B.en[0].id==='${id}'&&!!B.boss`), `Nacht ${i + 1}: ${id} greift als Boss an`); await ev('for(const e of B.en)e.hp=1;0'); await bis(ruhig);
      pruef(await ev(`S.flags.rwN===${i + 1}&&!rwJagdOk()`), `Nacht ${i + 1}: danach ist Ruhe`);
    }
    await ev(`${nacht(20)};S.map='stadt';0`); pruef(!await ev('rwJagdOk()'), 'in der Stadt keine Jagd'); await ev("S.map='feld';S.clk=DAYN*22+20;0"); pruef(!await ev('rwJagdOk()'), 'bei Tag keine Jagd');
  }
  // Übrige Texte: Varianten, Tagebuch, Buch, Enden
  await ev(`(async()=>{busy=true;for(const s of[true,false]){S.seal=s;for(const p of[1,0]){S.flags.noxWerwolf=p;S.flags.hkStein=p;await sz('rwAnfang')}await sz('rwJa');await sz('rwNein')}await sz('rwSpaeter');await sz('rwNochmal');await endeTag('licht');await endeTag('wandel');busy=false;window.__fertig=1})();0`); await bis('window.__fertig===1');
  const texte = await ev(`[...__R.texts,...TB.filter(e=>/^rhovan/.test(e.k)).flatMap(e=>[e.n,...e.t]),...['wrhovan','rwblut','rwbleich','rwkette'].flatMap(k=>[...LORE[k],...EN[k].lines,EN[k].n,...PHASE[k],...FAEH[k].map(f=>f.n[0]),...FAEH[k].filter(f=>f.v).map(f=>'Rhovan '+f.v[0])])].map(t=>gT(t))`);
  for (const id of ['wrhovan', 'rwblut', 'rwbleich', 'rwkette']) texte.push(String(await ev(`trHtml(String(mbHinten('${id}')))`)).replace(/<[^>]*>/g, ' '));
  pruef(!texte.some(t => /\{[^}]*\||undefined/.test(t)), `${texte.length} Texte ohne Platzhalter`);
  if (en) { const de = texte.filter(deutsch); pruef(!de.length, 'alles auf Englisch ' + de.slice(0, 6).join(' | ')); }
  if (fem) { const k = texte.filter(t => /\bKael\b/.test(t)); pruef(!k.length, 'Texte sprechen von Kaela ' + k.slice(0, 4).join(' | ')); }
  pruef(!fehler.length, 'keine Fehler' + (fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : '')); await ctx.close();
}
const NUR = (process.argv.find(a => a.startsWith('--nur=')) || '').slice(6).split(',');
await Promise.all([['schonen-de', 'de', 0, 1], ['toeten-en', 'en', 1, 0], ['schonen-en', 'en', 1, 1], ['toeten-de', 'de', 0, 0]].filter(([n]) => NUR.some(x => n.startsWith(x))).map(a => lauf(...a).catch(e => soll(false, 'Abbruch: ' + String(e.message).slice(0, 500)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
