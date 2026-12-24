// Test für die Gilden (js/gilden.js, js/gildenruestung.js): Gildenhof, acht Missionen, Ränge, Rüstungen, Wirkungen im Kampf
// Aufruf (im Ordner tests):  node gilden-test.mjs [--nur=bilder,weg-de,weg-en,wirkung]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'gilden'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Jannik', 'Thekla', 'Ludo', 'Jette', 'Rochus', 'Ansgar', 'Hadwig', 'Barthel', 'Weidenauer', 'Baldur', 'Henrike', 'Agathe', 'Wenzel', 'Gudrun', 'Ottilie', 'Hinnerk'];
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
const VON = { stadt: '26,8', gildenhof: '12,13', pass: '24,17', moor: '24,10', mine: '11,14', kessel: '12,1', kerker: '12,2' };
const heil = "for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0";
const alleDa = "for(const id of RS_IDS)if(!has(id))S.party.push(mkMember(id,1));for(const m of S.party){m.lv=24;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}S.bond=S.bond||{};for(const id of RS_IDS)S.bond[id]=3;0";

// Zur Figur gehen und ansprechen, bis die Bedingung stimmt und Ruhe ist
async function zu(page, f, abw, map, id, fertig, ms = 60000) {
  await ev(page, heil); const r = await ev(page, HIN(map, id, VON[map])); if (r !== 'ok') { abw.push(`${map}/${id}: ${r}`); return false; }
  await sleep(450); if (f.bilder) await shot(page, `${f.name}-${map}-${id}`);
  await page.keyboard.press('Enter'); await sleep(250);
  if (await bis(page, `(${fertig})&&` + ruhig, ms) !== 'ok') { abw.push(`${map}/${id} endet nicht: ` + await ev(page, "JSON.stringify({mode,busy,B:!!B,m:S.map,t:UI.innerText.slice(0,200)})")); return false; }
  return true;
}
const zielId = page => ev(page, "(fqSide().find(z=>z.k==='ge_esse')||{z:{id:'-'}}).z.id");

// Übersicht: jede Rüstung in jeder Stufe, auf der Karte, im Kampf und im Porträt
async function bilder(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(3, 24)); await ev(page, alleDa);
  const uri = await ev(page, `(()=>{S.flags.ge_ein=1;for(let n=1;n<8;n++)S.flags['ge_m'+n]=3;const c=document.createElement('canvas');c.width=2000;c.height=1560;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#2c3a78';x.fillRect(0,0,2000,1560);
    const mal=(m,a,X,Y)=>{const o={...lookOf({...m,eq:{...m.eq,a,h:null}}),eye:'open'};fig({...o,pose:'idle'},X,Y,3,{ctx:x,hd:1});fig(o,X+82,Y+10,2,{ctx:x});fig(o,X+82,Y+56,2,{ctx:x,back:1});const p=document.createElement('canvas');p.width=64;p.height=60;try{aGrob?0:0}catch(e){}drawPort(p,o,'neutral');x.drawImage(p,X+118,Y+8,64,60)};
    RS_IDS.forEach((id,i)=>{const m=S.party.find(q=>q.id===id);[1,2,3].forEach((st,j)=>{S.flags['rs_'+id]=st;mal(m,'rs_'+id,(i%5)*400+(j%2)*200,Math.floor(i/5)*520+(j>1?130:0)+(j>1?130:0)+10)});const g=Object.keys(GT).find(k=>GT[k].who.includes(id));mal(m,g,(i%5)*400+200,Math.floor(i/5)*520+270)});
    return c.toDataURL('image/png')})()`);
  fs.writeFileSync(path.join(OUT, 'ruestungen.png'), Buffer.from(uri.split(',')[1], 'base64'));
  await ev(page, "S.map='gildenhof';placePlayer(8,7);0"); await sleep(700); await shot(page, 'hof'); await ev(page, "S.clk=0;placePlayer(13,12);0"); await sleep(500); await shot(page, 'hof2');
  await ev(page, "S.map='stadt';placePlayer(3,5);0"); await sleep(600); await shot(page, 'tuer');
  for (const [w, h, n] of [[1000, 800, 'pc'], [390, 780, 'handy']]) {
    await page.setViewportSize({ width: w, height: h }); await ev(page, "S.map='gildenhof';placePlayer(8,7);S.gold=900;S.mat={schuppe:4,splitter:3};for(const id of RS_IDS)delete S.flags['rs_'+id];S.gear.rs_kael=1;S.flags.rsZuerst=1;addMemo('kette');run(rsSchmieden);0"); await sleep(900); await shot(page, 'esse-' + n);
    await page.keyboard.press('Escape'); await sleep(400); await ev(page, 'run(()=>geTakt(5));0'); await sleep(700); await shot(page, 'takt-' + n);
    for (let i = 0; i < 14; i++) { await page.keyboard.press('Enter'); await sleep(60); } if (await bis(page, ruhig, 8000) !== 'ok') abw.push('Hammerspiel endet nicht'); }
  ergebnisse.push({ name: f.name, abw, texte: [] }); await ctx.close();
}

// Der ganze Weg: Eintritt bis Meisterstück, dazu Rüstungen schmieden, vollenden und benennen
async function weg(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(2, 30)); await ev(page, `${f.fem ? 'S.fem=1;' : ''}S.flags.koloss=0;S.gold=9000;S.mat={};for(const k in MAT)S.mat[k]=60;S.riss=['a','b'];__R.texts.clear();0`);
  await ev(page, `__R.vorgabe=[[/Waren ansehen|Browse wares/,2],[/Ins Gildenbuch|Sign the guild book/,0],[/Melden|Report him/,${f.ludo - 1}],[/Ja, unterschreiben|Yes, sign/,0],[/Persönliche Rüstung|Forge a personal|Gluttracht kaufen/,99]];0`);
  const rang = async soll => { const r = await ev(page, "geRang('esse')"); if (r !== soll) abw.push(`Rang ${r} statt ${soll}`); };
  const ziel = async soll => { const z = await zielId(page); if (z !== soll) abw.push(`Ziel ${z} statt ${soll}`); };
  const thekla = (bed, ms) => zu(page, f, abw, 'gildenhof', 'schmiedin', bed, ms);
  await ev(page, 'S.flags.hirte=0;0'); if (await ev(page, 'gOffen()')) abw.push('Hof vor Weidenau offen'); await ev(page, 'S.flags.hirte=1;0');
  await ziel('gehof'); await zu(page, f, abw, 'stadt', 'gehof', "S.map==='gildenhof'&&S.flags.ge_hof===1");
  await thekla('S.flags.ge_m1===1'); await rang(1); await ziel('geamboss');
  await zu(page, f, abw, 'gildenhof', 'geamboss', 'S.flags.ge_m1===2'); await thekla('S.flags.ge_m2===1'); await rang(2); await ziel('gewyrm');
  await zu(page, f, abw, 'pass', 'gewyrm', 'S.flags.ge_m2===2', 90000); await thekla('S.flags.ge_m3===1'); await ziel('getorf1');
  await zu(page, f, abw, 'moor', 'getorf1', 'S.flags.ge_t1'); await zu(page, f, abw, 'moor', 'getorf2', 'S.flags.ge_t2', 90000); await zu(page, f, abw, 'moor', 'getorf3', 'S.flags.ge_m3===2', 90000);
  await thekla('S.flags.ge_m4===1'); await ziel('gekraemer'); await zu(page, f, abw, 'stadt', 'gekraemer', 'S.flags.ge_kraemer'); await ziel('geludo');
  const g0 = await ev(page, 'S.gold'); await zu(page, f, abw, 'gildenhof', 'geludo', 'S.flags.ge_m4===2'); if (await ev(page, 'S.flags.ge_ludo') !== f.ludo) abw.push('Ludos Wahl falsch'); if (g0 - await ev(page, 'S.gold') !== (f.ludo === 2 ? 100 : 0)) abw.push('Medizin falsch berechnet');
  await thekla('S.flags.ge_m4===3'); await rang(3); await ziel('-');
  // Grundform: das Stück gibt es, die Wirkung noch nicht; vollenden geht erst als Altgeselle
  await ev(page, `(async()=>{const m=S.party[0];if(rsFehlt(m,1))throw 1;S.flags.rs_kael=1;S.gear.rs_kael=1;equip(m,'a','rs_kael')})();0`);
  if (await ev(page, 'EQ.rs_kael.gfx') !== '') abw.push('Wirkung schon in der Grundform'); if (!await ev(page, 'rsFehlt(S.party[0],2)')) abw.push('Vollenden als Geselle möglich');
  if (await ev(page, "upMax(S.party[0],'x')") !== 3 || await ev(page, "upRezept('w',0).g") !== 70) abw.push('Nachlass oder +4 falsch: ' + await ev(page, "upRezept('w',0).g"));
  await ev(page, "S.chap=3;S.flags.hexe=1;S.flags.ch3=1;S.flags.minenwyrm=0;0"); await thekla('S.flags.ge_m5===1'); await ziel('minenwyrm'); await ev(page, 'S.flags.minenwyrm=1;S.flags.mineLeute=1;0'); await ziel('gehelm1');
  await zu(page, f, abw, 'mine', 'gehelm1', 'S.flags.ge_h1'); await zu(page, f, abw, 'mine', 'gehelm2', 'S.flags.ge_h2', 90000); await zu(page, f, abw, 'mine', 'gehelm3', 'S.flags.ge_m5===2');
  await thekla('S.flags.ge_m6===1'); if (f.ludo === 3 && !await ev(page, 'S.flags.ge_ludoX')) abw.push('Folge des Schweigens fehlt'); await ziel('gekammer');
  await zu(page, f, abw, 'gildenhof', 'gekammer', 'S.flags.ge_s6'); await ziel('gerochus'); await zu(page, f, abw, 'gildenhof', 'gerochus', 'S.flags.ge_m6===2');
  await ev(page, 'S.flags.koloss=1;addMemo("kette");0');
  await thekla('S.flags.ge_m7===1'); await zu(page, f, abw, 'gildenhof', 'gekammer', 'S.flags.ge_s7'); await ziel('gepfosten'); await zu(page, f, abw, 'kessel', 'gepfosten', 'S.flags.ge_m7===2');
  await thekla('S.flags.ge_m7===3&&S.flags.ge_warte'); await rang(4); await ziel('-');
  if (!await ev(page, 'EQ.gt_ruestung.gfx')) abw.push('Gluttracht ohne Wirkung'); if (await ev(page, "upMax(S.party[0],'x')") !== 4) abw.push('+4 fehlt');
  // Alle zehn über das echte Menü vollenden
  await ev(page, alleDa); await ev(page, "S.gold=20000;__R.vorgabe.unshift([/^(Schmieden|Vollenden|Name schlagen|Forge|Finish it|Strike the name)/,0]);window.__rs=async st=>{const m0=menu;let i=0;const L=S.party.filter(m=>RS[m.id]);menu=async(l,o)=>o&&o.title==='Für wen?'?(o.move&&o.move(Math.min(i,L.length-1)),await sleep(30),i<L.length?i++:l.length-1):m0(l,o);try{await rsSchmieden()}finally{menu=m0}S.flags.rsT=st};0");
  await ev(page, 'run(()=>__rs(1));0'); if (await bis(page, 'S.flags.rsT===1&&' + ruhig, 90000) !== 'ok') abw.push('Schmieden hängt');
  await ev(page, 'run(()=>__rs(2));0'); if (await bis(page, 'S.flags.rsT===2&&' + ruhig, 120000) !== 'ok') abw.push('Vollenden hängt');
  let st = await ev(page, "RS_IDS.map(id=>S.flags['rs_'+id]).join()"); log(f.name, 'Stufen', st);
  await ev(page, 'run(()=>__rs(3));0'); await bis(page, 'S.flags.rsT===3&&' + ruhig, 120000);
  st = await ev(page, "RS_IDS.map(id=>S.flags['rs_'+id]).join()"); if (st !== Array(10).fill(2).join()) abw.push('Stufen als Altgeselle: ' + st);
  // Kapitel 5 ohne Siegel: das Meisterstück
  await ev(page, "S.chap=4;S.seal=false;S.flags.route=1;0"); await ziel('schmiedin'); await thekla('S.flags.ge_m8===1'); await ziel('geamboss'); await zu(page, f, abw, 'gildenhof', 'geamboss', 'S.flags.ge_s8'); await ziel('geketten');
  await zu(page, f, abw, 'kerker', 'geketten', 'S.flags.ge_m8===2', 120000); await thekla('S.flags.ge_m8===3'); await rang(5); if (!await ev(page, "S.gear.ansgarhammer>0||S.party.some(m=>m.eq.r==='ansgarhammer')")) abw.push('Hammer fehlt');
  await ev(page, 'run(()=>__rs(4));0'); if (await bis(page, 'S.flags.rsT===4&&' + ruhig, 90000) !== 'ok') abw.push('Namen hängen'); st = await ev(page, "RS_IDS.map(id=>S.flags['rs_'+id]).join()"); if (st !== Array(10).fill(3).join()) abw.push('Stufen als Meister: ' + st);
  // Alles, was im Hof noch zu lesen ist
  for (const id of ['getuerf', 'getuerh', 'getuers', 'getuers', 'geesse', 'getisch', 'gewand', 'gekammer', 'geludo', 'gerochus', 'geamboss']) await zu(page, f, abw, 'gildenhof', id, '1', 15000);
  await zu(page, f, abw, 'stadt', 'schmiedin', 'S.flags.ge_jette', 20000); await zu(page, f, abw, 'gildenhof', 'gebuch', '1', 10000);
  await ev(page, "run(async()=>{await endeTag('wandel');await sz('kStein3');S.flags.geEnde=1});0"); if (await bis(page, 'S.flags.geEnde===1&&' + ruhig, 60000) !== 'ok') abw.push('Ende hängt');
  const mehr = JSON.parse(await ev(page, "JSON.stringify([...TB.filter(e=>/^gilde/.test(e.k)).flatMap(e=>[e.n,...e.t,e.r]),...RS_IDS.flatMap(id=>[RS[id].n,...[1,2,3].map(s=>{S.flags['rs_'+id]=s;return EQ['rs_'+id].gfx}),RS[id].stk[0]]),...Object.keys(GT).map(k=>GT[k].n),GT_FX,...GE_ESSE.filter(Boolean).map(m=>m.t),...Object.keys(SZ).filter(k=>/^(ge|rs)/.test(k)).flatMap(k=>SZ[k].flatMap(z=>[z[0],z[1]]))].map(t=>gT(t)))"));
  if (f.lang === 'en') for (const t of mehr) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f); if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern: ' + alle.find(t => /\{[^}]*\|/.test(t)));
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.find(t => /\bKael\b/.test(t)));
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Jede Wirkung einzeln im laufenden Kampf
async function wirkung(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(3, 24)); await ev(page, alleDa); await ev(page, "S.flags.ge_ein=1;for(let n=1;n<8;n++)S.flags['ge_m'+n]=3;EN.geTest={...EN.golem,hp:60000,atk:14,mag:14,lvS:0};S.items.trank=20;0");
  const satz = async (ids, st, code) => {
    await ev(page, `S._p=S._p||S.party.slice();S.party=${JSON.stringify(ids)}.map(id=>S._p.find(m=>m.id===id));for(const m of S.party){delete m.sts;delete m.buf;m.eq={...m.eq,a:RS[m.id]?'rs_'+m.id:m.eq.a};S.flags['rs_'+m.id]=${st}}${heil};(async()=>{await battle(['geTest','geTest'],{})})();0`);
    if (!await warteAuf(page, '!!B&&!!UI.querySelector(".menu.cmd")', 20000)) { abw.push('Kampf startet nicht'); return null; }
    const r = await ev(page, `(async()=>{const P=id=>B.pa.find(m=>m.id===id);${code}})()`); await ev(page, 'for(const e of B.en)e.hp=1;0'); if (await bis(page, ruhig, 60000) !== 'ok') abw.push('Kampf endet nicht'); return r; };
  const gleich = (n, a, b) => { log(n, JSON.stringify(a)); if (JSON.stringify(a) !== JSON.stringify(b)) abw.push(`${n}: ${JSON.stringify(a)} statt ${JSON.stringify(b)}`); };
  gleich('Kael', await satz(['kael', 'lyra'], 2, "const k=P('kael');B.tid=99;hurt(k,9999,0);const a=k.hp;hurt(k,9999,0);const b=k.hp;k.hp=50;return[a,b]"), [1, 0]);
  gleich('Kael Grundform', await satz(['kael', 'lyra'], 1, "const k=P('kael');B.tid=99;hurt(k,9999,0);const a=k.hp;k.hp=50;return a"), 0);
  gleich('Brann', await satz(['kael', 'brann'], 2, "const k=P('kael'),b=P('brann'),h=b.hp;k.hp=10;B.tid=99;hurt(k,50,0);return[k.hp,h-b.hp]"), [10, 40]);
  gleich('Cassian', await satz(['kael', 'cassian'], 2, "const k=P('kael');k.hp=200;const h=k.hp;B.tid=98;hurt(k,40,0);const a=h-k.hp;B.tid=99;hurt(k,40,0);return[a,h-k.hp-a]"), [20, 40]);
  gleich('Serana', await satz(['kael', 'serana'], 3, "const k=P('serana'),h=k.hp;for(let i=0;i<3;i++){B.tid=90+i;hurt(k,10,0)}return h-k.hp"), 10);
  gleich('Tarek', await satz(['kael', 'tarek'], 2, "return B.en.filter(e=>e.buf&&e.buf.schwach).length"), 1);
  gleich('Sigrun', await satz(['kael', 'sigrun', 'lyra'], 2, "const s=P('sigrun'),a=rsKraft(s);P('lyra').hp=0;const b=rsKraft(s);return[a,b]"), [1, 1.25]);
  gleich('Nox', await satz(['kael', 'wolf'], 3, "const s=P('wolf'),a=rsKraft(s);P('kael').hp=5;const b=rsKraft(s);return[a,b]"), [1, 1.5]);
  gleich('Ivette', await satz(['kael', 'ivette'], 2, "const s=P('ivette');return[addSt(s,'schlaf',2,0),addSt(s,'gift',1,0)]"), [false, true]);
  gleich('Morla', await satz(['kael', 'morla'], 3, "const k=P('kael');k.hp=5;await doCmd(P('morla'),{type:'it',k:'trank',t:k});return k.hp"), 125);
  gleich('Lyra', await satz(['kael', 'lyra'], 2, "const k=P('kael');k.hp=20;await doCmd(P('lyra'),{type:'sk',k:'heil',t:k});return[(k.buf||{}).quell,k.hp>20]"), [2, true]);
  gleich('Gluttracht', await satz(['kael', 'lyra'], 1, "const k=P('kael');k.eq.a='gt_ruestung';const h=k.hp,e=B.en[0],eh=e.hp;B.gFeuer=1;B.tid=99;hurt(k,40,0);B.gFeuer=0;const a=h-k.hp;await konter(e);return[a,e.hp<eh]"), [20, true]);
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['weg-de', () => weg({ name: 'weg-de', lang: 'de', ludo: 3, bilder: 1 })],
  ['weg-en', () => weg({ name: 'weg-en', lang: 'en', fem: 1, handy: 1, ludo: 2, bilder: 1 })],
  ['weg-en2', () => weg({ name: 'weg-en2', lang: 'en', ludo: 1 })],
  ['wirkung', () => wirkung({ name: 'wirkung', lang: 'de' })],
  ['bilder', () => bilder({ name: 'bilder', lang: 'de' })],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Gilden-Test\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n<details><summary>Texte</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, ARG.nur ? 'bericht-' + ARG.nur.split(',')[0] + '.md' : 'bericht.md'), md);
console.log(md.slice(0, 6000));
await browser.close(); server.close();
