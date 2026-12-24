// Test für die Weißdorngilde (js/weissdorngilde.js): wer gejagt wird, drei Viertel der Kraft der Silbergilde, Warnung und Angriff bei Tag und Nacht, Weißdorn gegen die Vampirgestalt, Korbinian, Wechsel zum Wolfsblut, alter Spielstand
// Aufruf (im Ordner tests):  node weissdorngilde-test.mjs [--bilder=ordner] [--nur=schonen,toeten]   (etwa eine Minute)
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Jannik', 'Korbinian', 'Lioba'];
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
  const heil = 'for(const m of S.party){m.lv=26;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0', tag = n => `S.clk=DAYN*${n}+20;0`, nacht = n => `S.clk=DAYN*${n}+250;0`;
  // Ein Schritt ohne Zufallskampf
  const schritt = async () => { await ev(`window.__zuf=Math.random;Math.random=()=>.99;S.steps=0;(async()=>{busy=true;try{await onStep()}finally{busy=false}})();0`); await w(120); await ev('Math.random=__zuf;0'); };
  const feld = "S.map='feld';placePlayer(...MAPS.feld.rows.flatMap((r,y)=>[...r].map((c,x)=>[x,y])).find(([x,y])=>x>4&&y>4&&!SOLID.has(tileAt(MAPS.feld,x,y))&&!ents().some(e=>e.x===x&&e.y===y)));0";
  await ev(`S.fem=${fem};S.party[0].n='${fem ? 'Kaela' : 'Kael'}';S.chap=3;S.seal=true;for(const k of['endA','endB','route','tarekTag','halbwolf','vampir'])delete S.flags[k];Object.assign(S.flags,{wolfNein:3,noxNein:3,vampNein:3,rwDa:1,wolfAngN:0,vampAngN:0});for(const id of['lyra','brann','wolf'])if(!has(id)&&S.party.length<4)S.party.push(mkMember(id,26));__R.texts.clear();${heil}`);
  // Wen sie jagen: alter Spielstand ohne die neuen Merker
  await ev(tag(30)); await ev(feld); await schritt(); await bis(ruhig); pruef(await ev("S.flags.siAb==null&&!wdJagdOk()"), 'ohne Vampirblut keine Jagd');
  await ev('S.flags.halbwolf=1;0'); await schritt(); await bis(ruhig); pruef(await ev("S.flags.wdAb==null&&S.flags.siAb!=null&&!wdJagdOk()"), 'mit Wolfsblut jagt nur die Silbergilde'); await ev('delete S.flags.halbwolf;0'); await schritt(); await bis(ruhig);
  const kraft = await ev("WD_ALLE.every(k=>{const a=EN[k],b=EN[WD_VORBILD[k]];return a.hp===Math.round(b.hp*.75)&&['atk','def','mag','spd'].every(x=>a[x]===b[x])&&FAEH[k].length===FAEH[WD_VORBILD[k]].length&&FAEH[k].every((f,i)=>f.m===FAEH[WD_VORBILD[k]][i].m&&f.mal===FAEH[WD_VORBILD[k]][i].mal)})"); pruef(kraft, 'LP drei Viertel der Silbergilde, Angriffe gleich gebaut');
  await ev('S.flags.vampir=1;0'); await schritt(); await bis(ruhig); pruef(await ev('S.flags.wdAb===siHaelfte()+1&&!wdJagdOk()'), 'alter Spielstand mit Vampirblut: die erste Tageshälfte bleibt ruhig');
  await ev(`${nacht(30)};S.chap=1;0`); pruef(!await ev('wdJagdOk()'), 'in Kapitel 1 keine Jagd'); await ev('S.chap=3;0');
  const angriff = async (n, name) => {
    pruef(await ev('wdJagdOk()'), `${name}: die Jagd ist offen`); await ev(`${heil};S.wd={z:1,w:0};0`); await schritt(); await bis(ruhig);
    const s = JSON.parse(await ev('JSON.stringify(S.wd||null)')); pruef(s?.w === 1 && s.z >= 8, `${name}: erst die Warnung`); if (n < 2) await bild('warnung-' + n);
    await ev('S.wd.z=1;0'); await schritt(); if (!n) { await w(500); await bild('erste'); }
    await bis("!!B&&!!UI.querySelector('.menu.cmd')"); await w(500); };
  const sieg = async () => { await ev('for(const e of B.en)e.hp=1;for(const m of B.pa){m.st.atk=900;m.st.def=900}0'); await bis(ruhig); };
  // Nacht, Tag, Nacht, Tag, Nacht: fünf Gruppen
  for (let n = 0; n < 5; n++) {
    const t = n % 2 === 1; await ev(t ? tag(30 + (n + 1) / 2) : nacht(30 + n / 2)); await ev(feld); const name = `${t ? 'Tag' : 'Nacht'} ${n + 1}`;
    await angriff(n, name); await bild('gruppe-' + n); pruef(await ev('B.en.length===3&&B.en.every(e=>e.d.dorn&&/^wd/.test(e.lk.w.k))'), `${name}: drei Vampirjäger mit Pflock oder Armbrust`);
    if (n === 1) {
      const v = await ev("(()=>{const e=B.en[0],m=B.pa.find(x=>x.id==='kael'),a=bufM(e,m);m.vampG=1;const b=bufM(e,m),c=bufM(m,e);delete m.vampG;return[a,b/a,c]})()"); pruef(Math.abs(v[0] - .75) < 1e-9 && v[2] === 1, 'ihr Schaden ist drei Viertel, der Schaden an ihnen normal'); pruef(Math.abs(v[1] - 1.25) < 1e-9, 'Weißdorn trifft die Vampirgestalt um ein Viertel härter');
      await ev("(()=>{const x=bmsg;bmsg=async(t,...r)=>{__R.texts.add(gT(t));return x(t,...r)}})();for(const m of B.pa){if(m.id==='kael')m.vampG=1;if(m.id==='wolf')m.wolfG=1}panikPruefen();0"); await w(400); await bild('weissdorn-brennt'); await w(1800); pruef(await ev('!!B.wdTipp&&!B.en.some(e=>e.panik)'), 'Hinweis erscheint, Jäger geraten nicht in Panik'); await ev('for(const m of B.pa){delete m.vampG;delete m.wolfG}0');
    }
    await sieg(); pruef(await ev(`S.flags.wdN===${n + 1}&&!wdJagdOk()`), `${name}: danach Ruhe bis zur nächsten Tageshälfte`);
  }
  // Orte ohne Jagd, Wechsel zum Vampir und zurück
  await ev(`${tag(40)};S.map='stadt';0`); pruef(!await ev('wdJagdOk()'), 'in der Stadt keine Jagd'); await ev(feld); await ev('S.flags.rw=0;S.flags.wa_rhovan=2;0'); await ev(nacht(40)); pruef(!await ev('wdJagdOk()'), 'nachts hat das Rudel Vorrang'); await ev(tag(41)); pruef(await ev('wdJagdOk()'), 'am Tag jagt die Gilde trotzdem'); await ev('delete S.flags.wa_rhovan;0');
  await ev('delete S.flags.vampir;S.flags.halbwolf=1;0'); await schritt(); await w(200); await schritt(); await bis(ruhig); pruef(await ev('S.flags.wdWeg===1&&S.flags.wdAb==null&&!wdJagdOk()'), 'mit Wolfsblut verlieren sie die Spur');
  await ev('delete S.flags.halbwolf;S.flags.vampir=1;0'); await schritt(); await w(200); pruef(await ev('S.flags.siAb==null&&S.flags.wdAb==null'), 'erst meldet sich die Silbergilde ab'); await schritt(); await bis(ruhig); pruef(await ev('!S.flags.wdWeg&&S.flags.wdAb===siHaelfte()+1'), 'zurück beim Vampirblut beginnt die Jagd wieder');
  // Korbinian
  await ev(tag(43)); await ev(feld); await ev(`__R.vorgabe=[[/Korbinian gehen lassen|Let Korbinian go/,${schonen ? 0 : 1}]];0`); await angriff(9, 'Korbinian'); await bild('korbinian');
  pruef(await ev("B.en.length===1&&B.en[0].id==='vampirmeister'&&!!B.boss"), 'nach fünf Gruppen kommt der Gildenmeister');
  await ev(`(async()=>{const e=B.en[0],f=FAEH.vampirmeister[0];window.__sz=0;OPT.fast=0;for(const m of B.pa)m.st.def=900;await bossZeig(e,f,B.pa[0],BA_BILD.vampirmeister.Tagesanbruch);window.__sz=1})();0`); for (let i = 0; BILDER && i < 9; i++) { await w(150); await bild('tagesanbruch-' + i); } await page.waitForFunction(() => window.__ev('__sz===1'), null, { timeout: 20000 });
  await ev('OPT.fast=2;0'); await sieg(); pruef(await ev(`S.flags.wdM===${schonen ? 1 : 2}&&'${schonen ? 'weissdornring' : 'weissdornspiess'}' in S.gear`), 'die Wahl zählt, Beute ist da');
  await ev(nacht(43)); await ev(feld); pruef(await ev('wdJagdOk()') === !schonen, schonen ? 'verschont: in der nächsten Nacht Ruhe' : 'getötet: die Jagd geht weiter');
  await ev(tag(47)); await angriff(10, 'danach'); pruef(await ev('B.en.length') === (schonen ? 2 : 3), schonen ? 'selten kommen noch zwei auf eigene Faust' : 'wieder drei Jäger'); await sieg();
  // Speichern und Laden mit den neuen Merkern
  pruef(await ev("(()=>{const k=JSON.parse(JSON.stringify(S));fixState(k);return k.flags.wdM===S.flags.wdM&&k.flags.wdN===S.flags.wdN})()"), 'Spielstand behält den Stand der Jagd');
  // Übrige Texte: ohne Siegel, Tagebuch, Buch, Enden
  await ev(`(async()=>{busy=true;for(const s of[true,false]){S.seal=s;S.chap=2;await sz('wdErst');S.chap=3;for(const k of['wdErst','wdErstNach','wdVor','wdNochmal','wdNach','wdJa','wdNein','wdRest'])await sz(k)}for(const m of[1,2]){const v=S.flags.wdM;S.flags.wdM=m;await endeTag('licht');S.flags.wdM=v}busy=false;window.__fertig=1})();0`); await bis('window.__fertig===1');
  const texte = await ev(`[...__R.texts,...TB.filter(e=>/^weissdorn/.test(e.k)).flatMap(e=>[e.n,...e.t]),EQ.weissdornspiess.n,EQ.weissdornring.n,...['vampirjaeger','vampirjaegerin','vampirveteran','vampirmeister'].flatMap(k=>[...LORE[k],...EN[k].lines,EN[k].n,...(PHASE[k]||[]),...(BOSSRUF[k]||[]),...FAEH[k].map(f=>f.n[0]),...FAEH[k].filter(f=>f.v).map(f=>EN[k].n+' '+f.v[0])])].map(t=>gT(t))`);
  for (const id of ['vampirjaeger', 'vampirjaegerin', 'vampirveteran', 'vampirmeister']) texte.push(String(await ev(`trHtml(String(mbHinten('${id}')))`)).replace(/<[^>]*>/g, ' '));
  pruef(!texte.some(t => /\{[^}]*\||undefined/.test(t)), `${texte.length} Texte ohne Platzhalter`);
  if (en) { const de = texte.filter(deutsch); pruef(!de.length, 'alles auf Englisch ' + de.slice(0, 6).join(' | ')); }
  if (fem) { const k = texte.filter(t => /\bKael\b/.test(t)); pruef(!k.length, 'Texte sprechen von Kaela ' + k.slice(0, 4).join(' | ')); }
  pruef(!fehler.length, 'keine Fehler' + (fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : '')); await ctx.close();
}
const NUR = (process.argv.find(a => a.startsWith('--nur=')) || '').slice(6).split(',');
await Promise.all([['schonen-de', 'de', 0, 1], ['toeten-en', 'en', 1, 0], ['schonen-en', 'en', 1, 1], ['toeten-de', 'de', 0, 0]].filter(([n]) => NUR.some(x => n.startsWith(x))).map(a => lauf(...a).catch(e => soll(false, 'Abbruch: ' + String(e.message).slice(0, 500)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
