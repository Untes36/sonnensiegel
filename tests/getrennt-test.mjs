// Test für das Zwischenkapitel „Getrennte Wege“ und seine Folgen (js/getrennt.js)
// Aufruf (im Ordner tests):  node getrennt-test.mjs   (Optionen: --nur=name1,name2)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'getrennt'); fs.mkdirSync(OUT, { recursive: true });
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
  await ev(page, '__R.texts.clear();0');
  return { ctx, page };
}
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };



// ---------- Hilfen ----------
const ruhig = "mode==='walk'&&!stack.length&&!busy&&!B&&fade<.05";
async function bis(page, bed, ms, neben) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const r = await ev(page, '__bot()').catch(() => 'fehler');
    if (neben) await neben();
    if (await ev(page, bed).catch(() => false)) return 'ok';
    if (r === 'ende') return 'ende';
    await sleep(r === 'warten' ? 60 : 25);
  }
  return 'zeit';
}
const js = async (page, code) => JSON.parse(await ev(page, `JSON.stringify(${code})`));
const bild = (page, n) => page.screenshot({ path: path.join(OUT, n + '.png') });
// Spielstand in der Dornenklamm nach dem Wächterkampf
const KLAMM = (wer, fl = {}, x = 20, y = 19) => `(()=>{Object.assign(S.flags,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,hexe:1,bericht3:1,archiv:1,koloss:1,ch3:1,stadt:1,klamm:1,stein:1,riss22:1,ttDone:1,ttInit:1,waTutor:1},${JSON.stringify(fl)});
  S.chap=3;S.seal=true;S.kapNeu=0;S.party=S.party.filter(m=>m.id==='kael');for(const id of ${JSON.stringify(wer)})S.party.push(mkMember(id));
  if(!${JSON.stringify(wer)}.includes('lyra')&&!S.lyraM)S.lyraM=mkMember('lyra');
  S.riss=[];for(let i=0;i<12;i++)S.riss.push('t'+i);
  for(const m of S.party){m.lv=26;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.items.trank=20;S.items.feder=5;S.map='klamm';placePlayer(${x},${y});save();return 1})()`;
function pruefeTexte(f, texte) {
  const abw = [];
  for (const t of texte) {
    if (f.lang === 'en' && deutsch(t)) deutschReste.set(t, f.name);
    if (/\{[^}]*\|[^}]*\}|undefined|NaN/.test(t)) abw.push('Platzhalter: ' + t);
    if (f.fem && /\bKael\b/.test(t)) abw.push('Kael statt Kaela: ' + t);
  }
  return abw;
}
function fertig(name, abw, daten) { ergebnisse.push({ name, ok: !abw.length, abw, daten }); log(abw.length ? 'FEHLER' : 'ok', name, abw.join('; ')); }
const alleTexte = page => js(page, '[...__R.texts]');
const WAHL = { // Antworten je Sprache
  de: { a: v => [['Kael herausziehen', v === 2 ? 0 : 1], ['Den Mann herausziehen', v === 1 ? 0 : 1]], c: v => [['Was sagt Cassian', v - 1]], l: v => [['Was entscheidet Lyra', v - 1]], s: v => [['Was sagt Brann', v - 1]] },
  en: { a: v => [['Pull Kaela? out', v === 2 ? 0 : 1], ['Pull the man out', v === 1 ? 0 : 1]], c: v => [['What does Cassian say', v - 1]], l: v => [['What does Lyra decide', v - 1]], s: v => [['What does Brann say', v - 1]] }
};

// Wege: vom Standort aus alle Felder ablaufen, ohne zu springen
const WEGE = `(()=>{const m=MAPS[S.map],es=ents(),occ=new Set(es.map(e=>e.x+','+e.y)),von={[S.x+','+S.y]:''},q=[[S.x,S.y]];
  while(q.length){const[x,y]=q.shift();for(const[d,a,b]of[['ArrowRight',1,0],['ArrowLeft',-1,0],['ArrowDown',0,1],['ArrowUp',0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(k in von||X<0||Y<0||Y>=m.rows.length||X>=m.rows[0].length||SOLID.has(tileAt(m,X,Y))||occ.has(k))continue;von[k]=von[x+','+y]+' '+d;q.push([X,Y])}}
  return{von,es:es.filter(e=>/^nk/.test(e.id)&&e.talk).map(e=>({id:e.id,x:e.x,y:e.y,n:[['ArrowRight',-1,0],['ArrowLeft',1,0],['ArrowDown',0,-1],['ArrowUp',0,1]].map(([d,a,b])=>[d,(e.x+a)+','+(e.y+b)]).filter(([,k])=>k in von)}))}})()`;
const UNERREICHBAR = `${WEGE}.es.filter(e=>!e.n.length).map(e=>e.id)`;
async function gehe(page, id) {
  const w = await js(page, WEGE), e = w.es.find(e => e.id === id); if (!e || !e.n.length) return;
  const n = e.n.sort((a, b) => w.von[a[1]].length - w.von[b[1]].length)[0], [zx, zy] = n[1].split(',').map(Number);
  for (const t of [...w.von[n[1]].trim().split(' ').filter(Boolean), n[0]]) {
    await page.keyboard.down(t); await sleep(40); await page.keyboard.up(t); await warteAuf(page, '!P.moving', 1500); await sleep(60);
  }
  const da = await js(page, '[S.x,S.y]'); log('Zu Fuß bei', id, da.join() === [zx, zy].join() ? 'ja' : 'nein ' + da);
  await page.keyboard.press('Enter'); await sleep(200);
}

// ---------- Die Nacht durchspielen ----------
const NACHT = [
  { name: 'nacht-luege-de', lang: 'de', wer: ['brann', 'cassian', 'levin', 'hasel'], a: 1, c: 2, l: 1, s: 1, soll: { nkA: 1, nkC: 2, nkF: 1, nkSag: 1, nkWunde: 1 }, bilder: 1 },
  { name: 'nacht-verrat-en', lang: 'en', fem: 1, wer: ['brann', 'cassian', 'ivette'], a: 2, c: 1, l: 2, s: 2, soll: { nkA: 2, nkC: 1, nkF: 3, nkSag: 2, nkWunde: 0 } },
  { name: 'nacht-allein-en', lang: 'en', wer: [], a: 1, c: 3, l: 2, soll: { nkA: 1, nkC: 3, nkF: 2, nkWunde: 1 } },
  { name: 'nacht-hoehle-gehalten', lang: 'de', wer: ['morla', 'brann'], a: 1, c: 1, l: 1, s: 2, soll: { nkA: 1, nkC: 1, nkF: 1, nkWunde: 0 } },
  { name: 'nacht-alles-verloren', lang: 'de', fem: 1, wer: ['wolf', 'sigrun'], verliert: 1, a: 2, c: 3, l: 1, soll: { nkA: 2, nkC: 3, nkVerr: 1, nkF: 3, nkWunde: 0 } }
];
async function nacht(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), W = WAHL[f.lang];
  await ev(page, KLAMM(f.wer));
  await ev(page, `__R.vorgabe=${JSON.stringify([...W.a(f.a), ...W.c(f.c), ...W.l(f.l), ...(f.s ? W.s(f.s) : [])])};0`);
  if (f.verliert) await ev(page, "(()=>{const a=battle;battle=async function(l,o){if(S.nk&&o&&o.safe){(window.__v=window.__v||[]).push(S.nk);for(const m of S.party)m.hp=1;const st=stats;stats=function(m){const s=st(m);return S.nk&&S.party.includes(m)?{...s,atk:1,def:0,mag:1,spd:1}:s};try{return await a(l,o)}finally{stats=st}}return a(l,o)}})();0");
  const vorher = await js(page, "({wer:S.party.map(m=>m.id).join(),lv:S.party.map(m=>m.lv).join(),clk:S.clk})");
  await ev(page, 'run(onStep);0');
  const teile = {}, gez = {}, unerreichbar = [];
  const r = await bis(page, '!!S.flags.nkDone&&' + ruhig, 100000, async () => {
    const z = await js(page, "({t:S.nk||0,ruhe:" + ruhig + ",wer:S.party.map(m=>m.id+m.lv).join(),map:S.map,sl:S.seal,n:nightA(),pat:!!(S.ttF&&S.ttF.pat)})").catch(() => null);
    if (z && z.t && z.ruhe && !teile[z.t]) teile[z.t] = z;
    if (z && z.ruhe && z.t && !(z.t + '' + z.pat in gez)) { gez[z.t + '' + z.pat] = 1; const zu = await js(page, UNERREICHBAR); if (zu.length) unerreichbar.push(z.t + ': ' + zu); }
    // Ohne Pfeil sucht der Testspieler lange herum: hier geht er Schritt für Schritt über die Tasten zu seiner Wahl
    if (z && z.ruhe && z.t === 1 && z.pat && !gez.nah) { gez.nah = 1; await gehe(page, f.a === 2 ? 'nkkael' : 'nkarndt'); }
    const k = z && z.ruhe && z.t ? z.t + (z.pat ? 'b' : '') : 0;
    if (f.bilder && k && !gez[k]) { gez[k] = 1; await sleep(500); await bild(page, f.name + '-teil' + k); }
  });
  if (r !== 'ok') await bild(page, f.name + '-haengt');
  await sleep(400); if (f.bilder) await bild(page, f.name + '-morgen');
  const e = await js(page, "({fl:Object.fromEntries(Object.entries(S.flags).filter(([k])=>/^nk/.test(k))),map:S.map,x:S.x,y:S.y,wer:S.party.map(m=>m.id).join(),tt:S.tt,nk:S.nk,sl:S.seal,mhp:stats(S.party[0]).mhp,hp:S.party[0].hp,voll:(()=>{const w=S.flags.nkWunde;S.flags.nkWunde=0;const v=stats(S.party[0]).mhp;S.flags.nkWunde=w;return v})(),tag:nightA(),vis:(S.vis||[]).filter(k=>/^tt_/.test(k)).length,v:window.__v||0,ziel:goalTgt()&&goalTgt().t})");
  const abw = [];
  if (unerreichbar.length) abw.push('Nicht zu Fuß erreichbar: ' + unerreichbar.join('; '));
  if (r !== 'ok') abw.push('Nacht nicht beendet: ' + r + ' ' + JSON.stringify(await js(page, '__info()')));
  for (const k in f.soll) if ((e.fl[k] || 0) !== f.soll[k]) abw.push(`${k}: soll ${f.soll[k]}, ist ${e.fl[k]}`);
  if (Object.keys(teile).join() !== '1,2,3') abw.push('Teile: ' + JSON.stringify(teile));
  if (e.wer !== vorher.wer || e.map !== 'klamm' || e.tt || e.nk || !e.sl || e.vis || e.tag > .2) abw.push('Rückkehr falsch');
  if (f.soll.nkWunde ? !(e.mhp < e.voll && e.hp <= e.mhp) : e.mhp !== e.voll) abw.push('Wunde: ' + [e.hp, e.mhp, e.voll]);
  // nicht noch einmal, und der Weg zur Höhle ist frei
  await ev(page, 'run(onStep);0'); await sleep(500);
  if (await ev(page, '!!S.nk')) abw.push('Beginnt noch einmal');
  const h = await bis(page, "S.map==='hoehle'&&" + ruhig, 60000); if (h !== 'ok') abw.push('Höhle nicht erreicht');
  const tx = await alleTexte(page); abw.push(...pruefeTexte(f, tx));
  fertig(f.name, abw, { teile, e, tx }); await ctx.close();
}

// ---------- Höhle: Siegel fällt, Ausgang ----------
const HOEHLE = [
  { name: 'hoehle-verrat', lang: 'de', wer: ['cassian', 'brann'], fl: { nkA: 1, nkC: 1, nkF: 1, nkSag: 1, nkWunde: 0, nkDabei: 1 }, rot: 1, rx: [/Ich habe ihnen den Weg hierher gezeigt/, /Euer Axtmann/, /Rotger lässt den Stab/, /Die Mütter passen/], ent: ['nkarndt', 'nkroswitha'] },
  { name: 'hoehle-gefangen-en', lang: 'en', fem: 1, wer: ['cassian', 'serana'], fl: { nkA: 2, nkC: 3, nkVerr: 1, nkF: 3, nkDabei: 1 }, rot: 1, rx: [/I said no/, /He has big boots/, /The Order took nine/, /Mother Oda knows/], ent: [], treu: 1 },
  { name: 'hoehle-frei-en', lang: 'en', wer: ['cassian'], fl: { nkA: 1, nkC: 2, nkF: 2, nkSag: 2, nkWunde: 1, nkDabei: 1 }, rot: 0, rx: [/I lied to an inquisitor/, /needle and thread/, /Nine are already beyond/, /Mother Oda knows/], ent: ['nkarndt'], treu: 1 },
  { name: 'hoehle-ohne-kapitel', lang: 'de', wer: ['cassian'], fl: { nkDone: 0, hoehle: 1 }, rot: 0, rx: [/Die Mütter passen/], nicht: /Arndt|Roswitha|Rotger/, ent: [] }
];
async function hoehle(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, KLAMM(f.wer, { nkDone: 1, ...f.fl }, 20, 21));
  await ev(page, "S.map='hoehle';placePlayer(10,8);S.dir=2;for(const m of S.party){m.lv=60;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}run(async()=>{await onEnter()});0");
  await bis(page, '!!S.flags.hoehle&&' + ruhig, 60000); await sleep(300);
  await bild(page, f.name + '-1');
  await ev(page, "for(let i=0;S.riss.length<36;i++)S.riss.push('u'+i);0");
  for (let i = 0; i < 20 && !await ev(page, '!!window.__los'); i++) { await ev(page, "if(S.map!=='hoehle')S.map='hoehle';placePlayer(18,12);S.dir=2;run(async()=>{window.__los=1;await trig(18,12)});0"); await sleep(200); } // der Testspieler liefe sonst am Eingang hin und her
  const r1 = await bis(page, '!!S.flags.endB&&' + ruhig, 70000); await sleep(500);
  log(f.name, 'Siegel:', r1, r1 === 'ok' ? '' : JSON.stringify(await js(page, "({m:mode,b:B&&B.en.map(e=>[e.id,e.hp]),p:S.party.map(m=>[m.id,m.lv,m.hp]),d:document.getElementById('ui').innerText.slice(0,300),n:S.riss.length})")));
  const da = await js(page, "ents().filter(e=>/^nk/.test(e.id)).map(e=>e.id)"); await bild(page, f.name + '-2');
  const wo = await js(page, "({map:S.map,treu:S.flags.cassianTreue,cas:has('cassian'),mhpOhneWunde:stats(S.party[0]).mhp===(()=>{const w=S.flags.nkWunde;S.flags.nkWunde=0;const v=stats(S.party[0]).mhp;S.flags.nkWunde=w;return v})()})");
  // Mit allen reden
  await ev(page, "run(async()=>{for(const e of ents().filter(e=>/^nk/.test(e.id)&&e.talk)){await e.talk();await e.talk()}});0"); await bis(page, ruhig, 60000);
  log(f.name, 'zum Ausgang');
  await ev(page, "__R.vorgabe=[['Wohin jetzt|Where to',1]];0");
  await ev(page, "if(S.map==='hoehle'){placePlayer(11,0);S.dir=0;run(onStep)}0");
  const r2 = await bis(page, "!!S.flags.route&&" + ruhig, 90000);
  const e = await js(page, "({map:S.map,rot:S.flags.nkRot||0,route:S.flags.route,wer:S.party.map(m=>m.id).join()})");
  const tx = await alleTexte(page), abw = pruefeTexte(f, tx), alles = tx.join('\n');
  if (r1 !== 'ok') abw.push('Siegel fiel nicht: ' + r1 + JSON.stringify(await js(page, '__info()')));
  if (r2 !== 'ok') abw.push('Ausgang nicht erreicht: ' + r2 + JSON.stringify(await js(page, '__info()')));
  for (const x of f.rx) if (!x.test(alles)) abw.push('Text fehlt: ' + x);
  if (f.nicht && f.nicht.test(alles)) abw.push('Text zu viel: ' + alles.match(f.nicht)[0]);
  if ((e.rot || 0) !== f.rot) abw.push('Rotger: ' + e.rot);
  for (const id of f.ent) if (!da.includes(id)) abw.push(id + ' fehlt in der Höhle');
  if (!wo.mhpOhneWunde) abw.push('Wunde bleibt');
  if (f.treu && !(wo.treu > 1)) abw.push('Cassian blieb nicht: ' + JSON.stringify(wo));
  if (e.wer.split(',').filter(x => x === 'lyra').length !== 1) abw.push('Lyra doppelt oder fehlt: ' + e.wer);
  fertig(f.name, abw, { da, wo, e, tx }); await ctx.close();
}

// ---------- Kathedrale ----------
const DOM = [
  { name: 'dom-rache-de', lang: 'de', fl: { nkA: 2, nkC: 2, nkF: 1, nkDrache: 1 }, rx: [/Mantel ist bis zu den Schultern/, /unter die Bank gerollt/], soll: { nkRot: 1, nkF: 1 } },
  { name: 'dom-utz-zellen-en', lang: 'en', fem: 1, fl: { nkA: 1, nkC: 3, nkF: 3 }, wahl: [['Open the cells', 0]], rx: [/said no once/, /welcome to count/], soll: { nkF: 4 } },
  { name: 'dom-zellen-zu-de', lang: 'de', fl: { nkA: 1, nkC: 1, nkF: 3, nkRot: 1 }, wahl: [['Die Zellen öffnen', 1]], rx: [/fängt die Stimme wieder bei eins an/], soll: { nkF: 3 } },
  { name: 'dom-kreis-en', lang: 'en', fl: { nkA: 1, nkC: 1, nkF: 3, nkRot: 1, df1: 1, domHilfe: 0 }, kreis: 1, rx: [/Old Circle has freed/], soll: { nkF: 4 } }
];
async function dom(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f);
  await ev(page, KLAMM(['lyra', 'brann'], { nkDone: 1, hoehle: 1, final: 1, endB: 1, route: 'turm', ...f.fl }));
  await ev(page, `S.seal=false;S.chap=5;for(const m of S.party){m.lv=40;healAll()}S.map='dom';placePlayer(Math.floor(MAPS.dom.rows[0].length/2),MAPS.dom.rows.length-4);__R.vorgabe=${JSON.stringify(f.wahl || [])};run(async()=>{await domHelfer();window.__fertig=1});0`);
  const r = await bis(page, 'window.__fertig&&' + ruhig, 3 * 60000);
  const e = await js(page, "Object.fromEntries(Object.entries(S.flags).filter(([k])=>/^nk|^df/.test(k)))");
  const tx = await alleTexte(page), abw = pruefeTexte(f, tx), alles = tx.join('\n');
  if (r !== 'ok') abw.push('Nicht beendet ' + r + JSON.stringify(await js(page, '__info()')));
  for (const x of f.rx) if (!x.test(alles)) abw.push('Text fehlt: ' + x);
  for (const k in f.soll) if (e[k] !== f.soll[k]) abw.push(`${k}: soll ${f.soll[k]}, ist ${e[k]}`);
  // zweites Mal passiert nichts mehr
  await ev(page, 'window.__fertig=0;run(async()=>{await domHelfer();window.__fertig=1});0'); if (await bis(page, 'window.__fertig&&' + ruhig, 8000) !== 'ok') abw.push('Zweiter Aufruf hängt');
  fertig(f.name, abw, { e, tx }); await ctx.close();
}

// ---------- Abspann, Speichern, alte Stände, Neues Spiel+ ----------
async function abspann() {
  const f = { name: 'abspann', lang: 'en' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, KLAMM(['cassian', 'brann'], { nkDone: 1 }));
  const L = await js(page, `(()=>{const o=[];for(const art of ['licht','wahrheit','urteil','wandel','hain','nacht'])for(const F of [1,2,3,4])for(const A of [1,2]){S.flags.nkF=F;S.flags.nkA=A;
    const T=absTafeln(art).filter(t=>['Neun Leute','Arndt','Der Stiefel'].includes(t.n));o.push({art,F,A,n:T.map(t=>t.n).join(),de:T.map(t=>t.t),en:T.map(t=>I18N_D[t.t]||'')})}return o})()`);
  for (const x of L) { if (x.n.split(',').length !== 2) abw.push(`${x.art} F${x.F} A${x.A}: ${x.n}`); if (x.en.some(t => !t)) abw.push('Englisch fehlt: ' + x.de); }
  const ohne = await js(page, "(S.flags.nkDone=0,absTafeln('wahrheit').filter(t=>['Neun Leute','Arndt','Der Stiefel'].includes(t.n)).length)"); if (ohne) abw.push('Tafeln ohne Kapitel');
  // Tagebuch und Gespräche
  await ev(page, 'S.flags.nkDone=1;0');
  const tb = await js(page, "TB.filter(e=>e.k==='nknacht').map(e=>[e.w(S.flags),e.t.length])[0]"); if (!tb[0] || tb[1] !== 3) abw.push('Tagebuch ' + tb);
  const uw = await js(page, "UW_REDEN.filter(r=>/^nk/.test(r.id)).map(r=>r.ids.join())"); if (uw.length !== 3) abw.push('Gespräche ' + uw);
  // Alle Tafeln wirklich zeichnen
  await ev(page, "S.flags.nkF=1;S.flags.nkA=1;0");
  const mal = await js(page, "Object.keys(NK_TAFEL).length");
  fertig(f.name, abw, { tafeln: L.length, tb, uw, mal }); await ctx.close();
}
async function speichern() {
  const f = { name: 'speichern-laden', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, KLAMM(['brann', 'cassian'], { ttPflicht: 0 })); await ev(page, `__R.vorgabe=${JSON.stringify([...WAHL.de.a(1), ...WAHL.de.c(2), ...WAHL.de.l(2), ...WAHL.de.s(1)])};run(onStep);0`);
  await bis(page, 'S.nk===3&&' + ruhig, 90000);
  await ev(page, 'save();0');
  const sv = await js(page, "(()=>{const s=JSON.parse(localStorage.getItem(SAVEKEY));return{map:s.map,wer:s.party.map(m=>m.id).join(),tt:s.tt||0,nk:s.nk||0,sl:s.seal,t:s.flags.nkT,a:s.flags.nkA,c:s.flags.nkC,pf:s.flags.ttPflicht||0,vis:(s.vis||[]).filter(k=>/^tt_/.test(k)).length}})()");
  await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT);
  await warteAuf(page, "mode==='title'&&stack.length>0"); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(200); }
  await warteAuf(page, ruhig, 20000);
  const gel = await js(page, '({map:S.map,nk:S.nk,wer:S.party.map(m=>m.id).join()})');
  await ev(page, `__R.vorgabe=${JSON.stringify([...WAHL.de.l(2), ...WAHL.de.s(1)])};0`);
  await bis(page, 'S.nk===3&&' + ruhig, 60000);
  const r = await bis(page, '!!S.flags.nkDone&&' + ruhig, 2 * 60000);
  const e = await js(page, "({a:S.flags.nkA,c:S.flags.nkC,l:S.flags.nkF,t:S.flags.nkT,wer:S.party.map(m=>m.id).join()})");
  if (sv.map !== 'klamm' || sv.wer !== 'kael,brann,cassian' || sv.tt || sv.nk || !sv.sl || sv.t !== 3 || sv.pf || sv.vis) abw.push('Gespeichert ' + JSON.stringify(sv));
  if (gel.map !== 'klamm' || gel.nk) abw.push('Geladen ' + JSON.stringify(gel));
  if (r !== 'ok' || e.a !== 1 || e.c !== 2 || e.l !== 2 || e.t || e.wer !== 'kael,brann,cassian') abw.push('Danach ' + JSON.stringify(e));
  fertig(f.name, abw, { sv, gel, e }); await ctx.close();
}
async function altstand() {
  const f = { name: 'altstand', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  const alt = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
  const lade = (fl, map, x, y) => `(()=>{const r=${alt};const s=r.party?r:(r.S||r.state||r);Object.assign(s.flags,${JSON.stringify(fl)});S=fixState(s);S.kapNeu=0;S.map='${map}';placePlayer(${x},${y});mode='walk';return S.party.map(m=>m.id).join()})()`;
  const wer = await ev(page, lade({ stein: 1, klamm: 1 }, 'klamm', 20, 19));
  await ev(page, 'run(onStep);0'); const a = await bis(page, 'S.nk===1&&' + ruhig, 60000); if (a !== 'ok') abw.push('Alter Stand vor der Höhle: beginnt nicht');
  const r = await bis(page, '!!S.flags.nkDone&&' + ruhig, 100000); if (r !== 'ok') abw.push('Alter Stand: nicht beendet ' + JSON.stringify(await js(page, '__info()')));
  const nach = await js(page, 'S.party.map(m=>m.id).join()'); if (nach !== wer) abw.push('Gruppe ' + nach);
  // schon in der Höhle gewesen: nichts passiert
  await ev(page, lade({ stein: 1, klamm: 1, hoehle: 1 }, 'klamm', 20, 19)); await ev(page, 'run(onStep);0'); await sleep(700);
  if (await ev(page, '!!S.nk||!!S.flags.nkT')) abw.push('Beginnt, obwohl die Höhle schon besucht war');
  // Neues Spiel+: überspringen
  await ev(page, lade({ stein: 1, klamm: 1 }, 'klamm', 20, 19)); await ev(page, "S.ng=1;__R.vorgabe=[['Neues Spiel\\\\+',1]];run(onStep);0"); await bis(page, 'S.flags.nkDone===2&&' + ruhig, 20000);
  if (await ev(page, 'S.flags.nkDone!==2||!!S.nk||nkDa()')) abw.push('Überspringen in Neues Spiel+');
  fertig(f.name, abw, { wer, nach }); await ctx.close();
}
async function waechter() {
  const f = { name: 'nach-dem-waechter', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, KLAMM(['brann'], { stein: 0 }, 20, 18)); await ev(page, 'for(const m of S.party)m.lv=45;healAll();run(bossStein);0');
  if (await bis(page, 'S.nk===1&&' + ruhig, 3 * 60000) !== 'ok') abw.push('Beginnt nicht nach dem Kampf ' + JSON.stringify(await js(page, '__info()')));
  // Menü in der Nacht
  await page.keyboard.press('Escape'); await sleep(300); const t = await ev(page, "document.body.innerText"); if (!/Ohne Kael gibt es hier kein Menü/.test(t)) abw.push('Hinweis zum Menü fehlt');
  fertig(f.name, abw, {}); await ctx.close();
}

// Alle Wege, in jedem Abschnitt, nach jeder Entscheidung: Jedes Ziel ist erreichbar, und keine Figur zwingt zu einem Umweg
async function wege() {
  const f = { name: 'wege', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, KLAMM(['brann', 'cassian']));
  const r = await js(page, `(()=>{
    const o=[];let n=0;
    const weite=(x,y,occ)=>{const m=MAPS[S.map],von={[x+','+y]:0},q=[[x,y]];while(q.length){const[x,y]=q.shift();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(k in von||X<0||Y<0||Y>=m.rows.length||X>=m.rows[0].length||SOLID.has(tileAt(m,X,Y))||occ.has(k))continue;von[k]=von[x+','+y]+1;q.push([X,Y])}}return von};
    const pruefe=(name,x,y,felder)=>{n++;const es=ents(),alle=new Set(es.map(e=>e.x+','+e.y)),fest=new Set(es.filter(e=>!/^nk/.test(e.id)||e.prop||e.fire||e.spot).map(e=>e.x+','+e.y));
      if(alle.has(x+','+y))o.push(name+': Start belegt');
      const mit=weite(x,y,alle),ohne=weite(x,y,fest);
      const ziel=(w,a,b)=>Math.min(...[[1,0],[-1,0],[0,1],[0,-1]].map(([c,d])=>w[(a+c)+','+(b+d)]??999));
      for(const e of es)if(/^nk/.test(e.id)&&e.talk){const a=ziel(mit,e.x,e.y),b=ziel(ohne,e.x,e.y);if(a>=999)o.push(name+': '+e.id+' unerreichbar');else if(a-b>2)o.push(name+': '+e.id+' Umweg '+(a-b))}
      for(const[a,b]of felder||[]){const c=mit[a+','+b]??999,d=ohne[a+','+b]??999;if(c>=999)o.push(name+': Feld '+a+','+b+' unerreichbar');else if(c-d>2)o.push(name+': Feld '+a+','+b+' Umweg '+(c-d))}
      const g=S.nk&&nkGoal();if(g&&g.id&&!es.some(e=>e.id===g.id))o.push(name+': Ziel '+g.id+' fehlt')};
    const f=S.flags;f.nkDone=0;
    for(const A of[0,1,2])for(const C of[0,1,2,3]){f.nkA=A;f.nkC=C;
      for(const[t,F]of[[1,{}],[1,{spur:1}],[1,{spur:1,pat:1}],[2,{}],[2,{lutz:1}],[2,{lutz:1,grete:1}],[2,{utz:1}],[2,{utz:1,thea:1}],[3,{}],[3,{hanne:1}],[3,{hanne:1,spalt:1}]]){
        S.nk=t;S.tt=1;S.ttF=F;S.map=NK_START[t][0];const[,x,y]=NK_START[t];pruefe('Teil '+t+' '+JSON.stringify(F)+' A'+A+' C'+C,x,y);
        const g=nkGoal();if(g.id){const z=ents().find(e=>e.id===g.id);for(const e of ents().filter(e=>/^nk/.test(e.id)&&e.talk&&e!==z)){const w=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[e.x+a,e.y+b]).find(([a,b])=>!SOLID.has(tileAt(MAPS[S.map],a,b))&&!entAt(a,b));if(w)pruefe('Teil '+t+' '+JSON.stringify(F)+' von '+e.id,w[0],w[1])}}}}
    S.nk=0;S.tt=0;S.ttF=null;f.nkDone=1;f.hoehle=1;S.map='hoehle';
    for(const A of[1,2])for(const F of[1,2,3])for(const end of[0,1]){f.nkA=A;f.nkF=F;f.endB=end;S.seal=!end;
      pruefe('Höhle A'+A+' F'+F+' E'+end,18,11,[[18,12],[11,14],[7,3],[11,0]].filter(([a,b])=>!SOLID.has(tileAt(MAPS.hoehle,a,b))&&!entAt(a,b)));
      pruefe('Höhle vom Eingang A'+A+' F'+F+' E'+end,11,1,[[18,12]])}
    return{o:[...new Set(o)],n}})()`);
  abw.push(...r.o); if (r.n < 100) abw.push('Zu wenige Lagen: ' + r.n);
  fertig(f.name, abw, r); await ctx.close();
}

const LAEUFE = [['wege', wege], ...NACHT.map(f => [f.name, () => nacht(f)]), ...HOEHLE.map(f => [f.name, () => hoehle(f)]), ...DOM.map(f => [f.name, () => dom(f)]), ['abspann', abspann], ['speichern-laden', speichern], ['altstand', altstand], ['nach-dem-waechter', waechter]];
const nur = ARG.nur ? String(ARG.nur).split(',') : null, liste = LAEUFE.filter(([n]) => !nur || nur.some(x => n.startsWith(x)));
await Promise.all(Array.from({ length: +ARG.parallel || 3 }, async () => { while (liste.length) { const [n, fn] = liste.shift(); try { await fn(); } catch (e) { fertig(n, ['Absturz: ' + String(e.stack || e).slice(0, 400)], {}); } } }));
fs.writeFileSync(path.join(OUT, 'bericht.json'), JSON.stringify({ ergebnisse, fehler, deutsch: [...deutschReste] }, null, 1));
console.log('\nJavaScript-Fehler:', fehler.length, [...new Set(fehler)].slice(0, 10).join('\n'));
console.log('Deutsch in englischen Läufen:', deutschReste.size, [...deutschReste.keys()].slice(0, 30).join('\n'));
const schlecht = ergebnisse.filter(e => !e.ok); console.log(`${ergebnisse.length - schlecht.length} von ${ergebnisse.length} Läufen ok`);
await browser.close(); server.close(); process.exit(schlecht.length || fehler.length ? 1 : 0);
