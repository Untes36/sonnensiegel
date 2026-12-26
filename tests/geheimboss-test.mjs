// Test für die geheimen Bosse (js/geheimboss.js, js/geheimgegner.js): Seiten, Rätsel, Kämpfe, Beute, alter Spielstand
// Aufruf (im Ordner tests):  node geheimboss-test.mjs [--nur=siegel-de,altstand]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'geheimboss'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Ottokar'];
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
const EIN = { bucht: '2,8', pass: '24,17', moor: '24,10' };
// Ein Schritt mit der echten Taste; Weg als Liste von Feldern
const TASTE = { '0,-1': 'ArrowUp', '1,0': 'ArrowRight', '0,1': 'ArrowDown', '-1,0': 'ArrowLeft' };
async function schritt(page, dx, dy) {
  const [x, y] = JSON.parse(await ev(page, '`[${S.x},${S.y}]`')), k = TASTE[`${dx},${dy}`];
  await page.keyboard.down(k); const ok = await warteAuf(page, `P.moving||S.x!==${x}||S.y!==${y}`, 2500); await page.keyboard.up(k);
  await warteAuf(page, `!P.moving&&S.x===${x + dx}&&S.y===${y + dy}`, 2000); await sleep(40); return ok;
}
// Runde um den Tümpel über freie Felder (Winkel fallend = gegen die Sonne)
const RUNDE = links => `(()=>{const M=MAPS.moor,zu=new Set(ents().map(e=>e.x+','+e.y)),frei=(x,y)=>!SOLID.has(tileAt(M,x,y))&&!zu.has(x+','+y)&&Math.hypot(x-GB_TEICH.mx,(y-GB_TEICH.my)*1.2)<=GB_TEICH.r;
  const st=[S.x,S.y],W=(x,y)=>Math.atan2(y-GB_TEICH.my,x-GB_TEICH.mx);let q=[[...st,0,[]]];const s=new Set();
  while(q.length){const[x,y,a,p]=q.shift();if(x===st[0]&&y===st[1]&&Math.abs(a)>6)return JSON.stringify(p);
    for(const[dx,dy]of[[0,-1],[1,0],[0,1],[-1,0]]){const X=x+dx,Y=y+dy;if(!frei(X,Y))continue;let d=W(X,Y)-W(x,y);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;const A=a+d;if(${links ? 'A>1.5' : 'A<-1.5'})continue;const k=X+','+Y+','+Math.round(A*2);if(s.has(k))continue;s.add(k);q.push([X,Y,A,[...p,[dx,dy]]])}}
  return '[]'})()`;

async function lauf(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [], fl = k => ev(page, `S.flags.${k}`);
  const zeit = async n => { await ev(page, `S.clk=${n ? 250 : 20};0`); if (await ev(page, 'isNight()') !== !!n) abw.push('Uhrzeit nicht gestellt'); };
  const vorgabe = (...v) => ev(page, `__R.vorgabe=[${v.join(',')}];0`);
  // Dinge auf der Karte mit der echten Taste ansprechen und alles wegdrücken
  const an = async (map, id, von, bild) => {
    const r = await ev(page, HIN(map, id, von || EIN[map])); if (r !== 'ok') { abw.push(`${id}: ${r}`); return; }
    await sleep(350); if (bild) await shot(page, `${f.name}-${id}`);
    await page.keyboard.press('Enter'); await sleep(200); if (!await ev(page, 'stack.length>0||busy||!!B')) abw.push(id + ': Ansprechen öffnet nichts');
  };
  const ruhe = async (ms = 60000) => { if (await bis(page, ruhig, ms) !== 'ok') { abw.push('kommt nicht zur Ruhe: ' + await ev(page, 'mode+stack.length+busy+!!B')); await shot(page, f.name + '-haengt'); } };
  const kampf = async (id, sieg, bild) => {
    const t0 = Date.now(); while (Date.now() - t0 < 60000 && !await ev(page, '!!B&&!!UI.querySelector(".menu.cmd")')) { await ev(page, '__bot()'); await sleep(50); }
    if (!await ev(page, `!!B&&B.en[0].id==='${id}'`)) { abw.push(id + ': kein Kampf'); return; }
    if (bild) await shot(page, `${f.name}-kampf-${id}`);
    await ev(page, sieg ? "for(const m of B.pa){m.st.mhp=m.hp=99999}B.en[0].hp=1;0" : 'for(const m of B.pa){m.hp=1;m.st.def=0;m.st.spd=1}B.en[0].st.atk=B.en[0].st.mag=9999;B.en[0].st.spd=999;0');
    await ruhe(120000);
  };
  await ev(page, '__R.texts.clear();0');
  // Vor dem Hirten ist noch nichts zu sehen
  await ev(page, KAP(3)); await ev(page, 'S.flags.hirte=0;0');
  if (await ev(page, "['bucht','pass','moor','taverne','archiv','dorf'].some(m=>(S.map=m,fraktionEnts().some(e=>/^gb/.test(e.id))))")) abw.push('zu früh sichtbar');
  await ev(page, KAP(3)); if (f.ohne) await ev(page, 'S.seal=false;0');
  if (await ev(page, "(S.tt=1,S.map='bucht',fraktionEnts().some(e=>/^gb/.test(e.id)))")) abw.push('in Tareks Tag sichtbar'); await ev(page, 'delete S.tt;0');
  await vorgabe('[/Läuten|Ring it/,0]', '[/Weglaufen wie|Run like/,0]', '[/Lieber nicht|Better not/,0]');

  // Seiten
  for (const [n, map, id, von] of [[1, 'taverne', 'gbbuch', '9,12'], [2, 'archiv', 'gbstapel', '10,11'], [3, 'dorf', 'gbblatt', '12,10']]) {
    await an(map, id, von, f.bilder); await ruhe(); if (await fl('gbv' + n) !== 1) abw.push(`Seite ${n} nicht gelesen`);
  }
  const verse = await ev(page, "fqSide().filter(z=>/^gbv/.test(z.k)).length"); if (verse !== 3) abw.push('Verse bei den Nebenzielen: ' + verse);

  // Glocken: bei Tag, falsche Reihenfolge, Fisch dazwischen, dann richtig; weglaufen, verlieren, gewinnen
  const laeuten = async (...k) => { for (const g of k) { await an('bucht', 'gbg_' + g); await ruhe(); } };
  await zeit(0); await laeuten('mond', 'anker', 'stern'); if (await fl('gb_gbglocke')) abw.push('Glocken lösen bei Tag');
  await zeit(1); await laeuten('stern', 'anker', 'mond'); if (await fl('gb_gbglocke')) abw.push('falsche Reihenfolge löst');
  await laeuten('mond', 'anker', 'fisch', 'stern'); if (await fl('gb_gbglocke')) abw.push('Fisch stört nicht');
  await ev(page, 'gbReihe=[];0');
  await vorgabe('[/Läuten|Ring it/,0]', '[/Weglaufen wie|Run like/,1]');
  await laeuten('mond', 'anker', 'stern'); if (await fl('gb_gbglocke') !== 1) abw.push('Glocken lösen nicht');
  await vorgabe('[/Lieber nicht|Better not/,0]', '[/Weglaufen wie|Run like/,0]');
  await an('bucht', 'gbg_mond', 0, f.bilder); await kampf('gbglocke', 0, f.bilder); if (await ev(page, "mode!=='walk'||S.flags.gb_gbglocke!==1||S.party.some(m=>m.hp<=0)")) abw.push('Niederlage läuft falsch');
  await an('bucht', 'gbg_mond'); await kampf('gbglocke', 1); if (await fl('gb_gbglocke') !== 2) abw.push('Glöckner nicht besiegt');

  // Steine: 1+3+2 sind sechs, dann 1+2+4
  const stein = async n => { await an('pass', 'gbs_' + n, 0, f.bilder && n === 5); await ruhe(); };
  await zeit(0); await stein(1); if (await fl('gbLicht')) abw.push('Stein brennt bei Tag');
  await zeit(1); for (const n of [1, 3, 2]) await stein(n); if (await fl('gb_gbstern')) abw.push('sechs Sterne lösen');
  await stein(5); if (await fl('gbLicht') !== 23) abw.push('Licht: ' + await fl('gbLicht')); await stein(5); await stein(3);
  if (f.bilder) { await sleep(300); await shot(page, f.name + '-steine'); }
  await an('pass', 'gbs_4'); await kampf('gbstern', 1, f.bilder); if (await fl('gb_gbstern') !== 2) abw.push('Sternzähler nicht besiegt');

  // Tümpel: hineinsehen ohne Runden, falsch herum, richtig herum
  await zeit(0); await an('moor', 'gbteich'); await ruhe(); if (await fl('gb_gbspiegel')) abw.push('Teich löst von selbst');
  if (f.bilder) await shot(page, f.name + '-teich');
  const runde = async links => { const w = JSON.parse(await ev(page, RUNDE(links))); if (!w.length) { abw.push('kein Rundweg'); return; } for (const [x, y] of w) { if (!await schritt(page, x, y)) abw.push(`Schritt ${x},${y} hängt`); if (!await ev(page, ruhig)) await ruhe(); } };
  await ev(page, 'gbKreis={w:null,s:0,n:0};0'); await runde(false); if (await fl('gb_gbspiegel')) abw.push('falsche Richtung löst');
  await ev(page, 'gbKreis={w:null,s:0,n:0};0'); for (let i = 0; i < 3; i++) await runde(true);
  if (await fl('gb_gbspiegel') !== 1) { await runde(true); if (await fl('gb_gbspiegel') !== 1) abw.push('drei Runden lösen nicht'); }
  await an('moor', 'gbteich', 0, f.bilder);
  if (f.ohne) { await ruhe(); if (await fl('gb_gbspiegel') !== 3) abw.push('ohne Siegel kein Frieden'); }
  else { await kampf('gbspiegel', 1, f.bilder); if (await fl('gb_gbspiegel') !== 2) abw.push('Spiegelbild nicht besiegt'); }

  // Beute, Schlusszettel, Erfolg, Nebenziele, Speichern
  if (await fl('gbEnde') !== 1) abw.push('letzte Seite fehlt');
  const fehlt = await ev(page, "Object.values(GB_BEUTE).flat().filter(k=>!JSON.stringify(S).includes('\"'+k)).join()"); if (fehlt) abw.push('Beute fehlt: ' + fehlt);
  if (await ev(page, "fqSide().some(z=>/^gbv/.test(z.k))")) abw.push('Verse bleiben stehen');
  if (!await ev(page, "ACH.find(a=>a.id==='geheim').t()")) abw.push('Erfolg fehlt');
  await an('moor', 'gbteich'); await ruhe(); await an('bucht', 'gbg_mond'); await ruhe(); await an('pass', 'gbs_1'); await ruhe();
  if (await ev(page, 'S.riss.length') !== 2) abw.push('Risse verändert');
  // Alles, was sonst erst in Menüs auftaucht
  const mehr = JSON.parse(await ev(page, "JSON.stringify([...TB.filter(e=>e.k==='geheim').flatMap(e=>[e.n,...e.t]),...Object.values(GB_BEUTE).flat().flatMap(k=>[EQ[k].n,EQ[k].d||'']),...GB_IDS.flatMap(k=>[EN[k].n,...LORE[k],...EN[k].lines,...PHASE[k],...BOSSRUF[k],BOA_ZEILE[k][OPT.lang==='en'?1:0],...FAEH[k].map(x=>x.n[0])]),ACH.find(a=>a.id==='geheim').n,ACH.find(a=>a.id==='geheim').d].map(t=>gT(t)))"));
  if (f.lang === 'en') for (const t of mehr) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f);
  if ([...alle, ...mehr].some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.find(t => /\bKael\b/.test(t)));
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Wirkung der drei Schmuckstücke, im echten Kampf nachgemessen
async function beute() {
  const f = { name: 'beute', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = []; await ev(page, KAP(3)); await ev(page, heil);
  await ev(page, "window.__los=null;chooseCmd=()=>new Promise(r=>window.__los=r);bossIntro=async()=>{};0");
  const start = async (k, e) => { await ev(page, `for(const m of S.party)m.eq.r=null;S.party[0].eq.r='${k}';window.__ende=null;__los=null;busy=true;battle(['${e}'],{safe:1}).then(r=>{__ende=r;busy=false});0`); await warteAuf(page, '!!__los', 20000); };
  const schluss = async () => { await ev(page, "B.en.forEach(e=>e.hp=1);for(const m of B.pa){m.hp=m.st.mhp=99999}chooseCmd=async()=>({type:'atk',tgt:B.en[0]});__los({type:'atk',tgt:B.en[0]});0"); const t = Date.now(); while (Date.now() - t < 40000 && !await ev(page, 'window.__ende')) { await ev(page, '__bot()'); await sleep(60); } if (!await ev(page, 'window.__ende')) abw.push('Kampf endet nicht'); await ev(page, "chooseCmd=()=>new Promise(r=>window.__los=r);0"); await bis(page, ruhig, 20000); };
  // Stumme Glocke: Eine Ankündigung verpufft, die zweite nicht
  await start('gbstummeglocke', 'gunnar');
  await ev(page, "for(const m of B.pa){m.hp=m.st.mhp=99999}B.en[0].hp=B.en[0].mhp=99999;window.__n=0;{const a=planBruch;planBruch=function(...x){__n++;return a(...x)}}window.__r=Math.random;Math.random=()=>0;0");
  const ausholen = async () => { await ev(page, 'B.runde+=8;window.__f=0;enemyTurn(B.en[0]).then(()=>__f=1);0'); await warteAuf(page, '__f', 15000); return JSON.parse(await ev(page, 'JSON.stringify([__n,!!B.en[0].plan])')); };
  const g1 = await ausholen(), g2 = await ausholen(); await ev(page, 'Math.random=__r;0');
  if (g1[0] !== 1 || g1[1]) abw.push('Stumme Glocke bricht nicht ab: ' + g1); if (g2[0] !== 1 || !g2[1]) abw.push('Stumme Glocke wirkt zweimal: ' + g2); await schluss();
  // Stiller Spiegel: ein Drittel zurück
  await start('gbstillerspiegel', 'golem');
  await ev(page, "B.pa[0].hp=B.pa[0].st.mhp=99999;B.en[0].hp=B.en[0].mhp=99999;window.__f=0;(async()=>{B.pa[0].guard=0;window.__v=[B.pa[0].hp,B.en[0].hp];B.akt=B.en[0];let n=0;while(B.pa[0].hp===__v[0]&&n++<20){for(const m of B.pa.slice(1))m.hp=0;await enemyTurn(B.en[0])}__v.push(B.pa[0].hp,B.en[0].hp);for(const m of B.pa)m.hp=99999;__f=1})();0");
  await warteAuf(page, '__f', 30000); const [a, b, c, d] = await ev(page, '__v'); if (!(a > c && b > d)) abw.push(`Stiller Spiegel wirft nichts zurück (${[a, b, c, d]})`); else log('Spiegel:', a - c, 'erhalten,', b - d, 'zurück'); await schluss();
  // Der siebte Stern: jede siebte Handlung doppelt
  await start('gbsiebenstern', 'golem');
  const s7 = JSON.parse(await ev(page, "(()=>{const w=[];const e=B.en[0];for(const d of[0,1]){e.hp=e.mhp=99999;B.gbDoppelt=d;const h=e.hp;hurt(e,100,1,{});w.push(h-e.hp)}B.gbDoppelt=0;return JSON.stringify(w)})()")); if (s7[1] !== s7[0] * 2) abw.push('Siebter Stern verdoppelt nicht: ' + s7);
  await ev(page, "B.en[0].hp=99999;window.__h=[];window.__f=0;(async()=>{for(let i=0;i<8;i++){const p=doCmd(B.pa[0],{type:'def'});__h.push(B.gbDoppelt?1:0);await p}__f=1})();0"); await warteAuf(page, '__f', 20000);
  const h = await ev(page, '__h.join("")'); if (h !== '00000010') abw.push('Siebter Stern zählt falsch: ' + h); await schluss();
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Alter Spielstand aus Kapitel 3: lädt, alles steht da, niemand steckt fest, Speichern behält den Stand
async function altstand() {
  const f = { name: 'altstand', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  const laden = async () => { await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(200); } await bis(page, ruhig, 30000); };
  await ev(page, `localStorage.setItem('sonnensiegel-v1',${JSON.stringify(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'))});0`);
  await laden();
  const n = await ev(page, "(()=>{const m0=S.map;const r=['bucht','pass','moor','taverne','archiv','dorf'].map(m=>(S.map=m,fraktionEnts().filter(e=>/^gb/.test(e.id)).length)).join();S.map=m0;return r})()"); if (n !== '4,5,2,1,1,1') abw.push('Dinge auf den Karten: ' + n);
  await ev(page, "S.flags.gbLicht=5;S.flags.gb_gbspiegel=1;save();0"); await laden();
  if (await ev(page, 'S.flags.gbLicht!==5||S.flags.gb_gbspiegel!==1')) abw.push('Stand nicht gespeichert');
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['siegel-de', () => lauf({ name: 'siegel-de', lang: 'de', bilder: 1 })],
  ['siegel-en-kaela', () => lauf({ name: 'siegel-en-kaela', lang: 'en', fem: 1, handy: 1, bilder: 1 })],
  ['ohne-en', () => lauf({ name: 'ohne-en', lang: 'en', ohne: 1 })],
  ['beute', beute], ['altstand', altstand],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Test der geheimen Bosse\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n<details><summary>Texte</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
console.log(md.slice(0, 6000));
await browser.close(); server.close();
