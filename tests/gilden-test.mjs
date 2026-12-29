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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Jannik', 'Thekla', 'Ludo', 'Jette', 'Rochus', 'Ansgar', 'Hadwig', 'Barthel', 'Weidenauer', 'Baldur', 'Henrike', 'Agathe', 'Wenzel', 'Eckbert', 'Dagmar', 'Ortrud', 'Reinold', 'Gudrun', 'Ottilie', 'Hinnerk', 'Velten', 'Mathilde', 'Fritzi', 'Bertold', 'Gerlind', 'Gesche', 'Käthe', 'Bruno', 'Rasmus', 'Fiete', 'Lene', 'Irmgard', 'Hanno', 'Lisbet', 'Hanna', 'Kunibert', 'Trude', 'Emil', 'Karl'];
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
const VON = { stadt: '26,8', gildenhof: '12,13', handwerk: '13,14', pass: '24,17', moor: '24,10', mine: '11,14', kessel: '12,1', kerker: '12,2', versteck: '9,8', feld: '15,1', bucht: '1,8', wald: '13,18', grab: '12,16', dorf: '1,8', wacht: '9,12', burg: '1,8' };
const heil = "for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0";
const alleDa = "for(const id of RS_IDS)if(!has(id))S.party.push(mkMember(id,1));for(const m of S.party){m.lv=24;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}S.bond=S.bond||{};for(const id of RS_IDS)S.bond[id]=3;0";

// Zur Figur gehen und ansprechen, bis die Bedingung stimmt und Ruhe ist
async function zu(page, f, abw, map, id, fertig, ms = 60000) {
  if (ARG.laut) log(f.name, map, id); await ev(page, heil); const r = await ev(page, HIN(map, id, VON[map] || await ev(page, `(Object.values(SLM).find(c=>c.map==='${map}')||{start:[]}).start.slice(0,2).join()`))); const dop = await ev(page, `(()=>{const E=ents(),z=E.find(e=>e.id==='${id}');return z?E.filter(e=>e!==z&&e.x===z.x&&e.y===z.y).map(e=>e.id).join():''})()`); if (dop) abw.push(`${map}/${id} steht auf ${dop}`);
  if (r !== 'ok') { abw.push(`${map}/${id}: ${r}`); return false; }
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
  await ev(page, "S.map='gildenhof';placePlayer(17,6);0"); await sleep(600); await shot(page, 'hof3');
await ev(page, "S.map='handwerk';placePlayer(13,5);0"); await sleep(600); await shot(page, 'tor');
  // Kennzeichnung: Bildzeichen in Aurenhall nur bei offenem Hof, Namen an allen vier Türen, die vierte Gilde bleibt zunächst eine Schlosserei
  const zeichen = () => ev(page, "S.map='stadt';['stadt','handwerk'].every(m=>svcList(m).some(e=>e.k==='z'))"), namen = () => ev(page, "entsOf('gildenhof').filter(e=>e.ortsname).map(e=>tr(e.ortsname)).join()");
  if (!await zeichen()) abw.push('Bildzeichen fehlt'); await ev(page, 'S.flags.hirte=0;0'); if (await zeichen()) abw.push('Bildzeichen vor Weidenau'); await ev(page, 'S.flags.hirte=1;0');
  const vor = await namen(); await ev(page, 'S.flags.gs_ein=1;0'); const nach = await namen(); await ev(page, 'delete S.flags.gs_ein;0');
  if (vor !== 'Essegilde,Fährtengilde,Handelsgilde,Schlosserei' || nach !== 'Essegilde,Fährtengilde,Handelsgilde,Stille Hand') abw.push('Namen: ' + vor + ' / ' + nach);
  const en = await ev(page, "['Gildenhof','Gilden','Essegilde','Fährtengilde','Handelsgilde','Stille Hand','Schlosserei'].filter(t=>!I18N_D[t]).join()"); if (en) abw.push('ohne Englisch: ' + en);
  for (const [m, x, y] of [['stadt', 4, 5], ['gildenhof', 12, 7]]) { await ev(page, `S.map='${m}';placePlayer(${x},${y});S.fog={};S.fogOld=1;run(()=>mapView('${m}'));0`); await sleep(500); await shot(page, 'karte-' + m); await page.keyboard.press('Escape'); await sleep(300); }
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
  await ziel('gehof'); await zu(page, f, abw, 'handwerk', 'gehof', "S.map==='gildenhof'&&S.flags.ge_hof===1");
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
  st = await ev(page, "RS_IDS.map(id=>S.flags['rs_'+id]).join()"); if (st !== Array(11).fill(2).join()) abw.push('Stufen als Altgeselle: ' + st);
  // Kapitel 5 ohne Siegel: das Meisterstück
  await ev(page, "S.chap=4;S.seal=false;S.flags.route=1;0"); await ziel('schmiedin'); await thekla('S.flags.ge_m8===1'); await ziel('geamboss'); await zu(page, f, abw, 'gildenhof', 'geamboss', 'S.flags.ge_s8'); await ziel('geketten');
  await zu(page, f, abw, 'kerker', 'geketten', 'S.flags.ge_m8===2', 120000); await thekla('S.flags.ge_m8===3'); await rang(5); if (!await ev(page, "S.gear.ansgarhammer>0||S.party.some(m=>m.eq.r==='ansgarhammer')")) abw.push('Hammer fehlt');
  await ev(page, 'run(()=>__rs(4));0'); if (await bis(page, 'S.flags.rsT===4&&' + ruhig, 90000) !== 'ok') abw.push('Namen hängen'); st = await ev(page, "RS_IDS.map(id=>S.flags['rs_'+id]).join()"); if (st !== Array(11).fill(3).join()) abw.push('Stufen als Meister: ' + st);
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

// ---------- Die drei anderen Gilden ----------
// Gibt es auf jeder Schleichkarte einen ungesehenen Weg? Rechnet Wachen und Kael in Schritten voraus (Kael braucht je Feld 182 ms, hier 230)
const LOESE = `(id=>{const ST=230,alt=[S.sl,S.map],c=SLM[id];S.sl={id,ret:{map:'stadt',x:13,y:15,dir:0},d:{},aus:{},n:0};S.map=c.map;slBauen();
  const ziele=[...Object.keys(c.ding).filter(k=>!c.ding[k].nur).map(k=>[k,c.ding[k].x,c.ding[k].y]),['raus',...c.raus]];let W=SL.w.map(e=>({...e})),[x0,y0]=c.start;const dinge=new Set([...Object.values(c.ding).map(d=>d.x+','+d.y),c.raus.join()]),R=[];
  const vor=W=>{const N=W.map(e=>({...e})),F=[];for(let i=0;i<ST/20;i++){for(const e of N)slGeh(e,20);if(i%3===0)F.push(...N.flatMap(slSicht))}return[N,new Set(F.map(f=>f.join()))]};
  for(const[k,zx,zy]of ziele){const zeit=[[W]];let q=[[x0,y0]],da=null;
    for(let n=0;n<260&&!da&&q.length;n++){zeit[n+1]=vor(zeit[n][0]);const sicht=zeit[n+1][1],N=[],g=new Set();
      for(const[x,y]of q)for(const[dx,dy]of[[0,0],[0,-1],[1,0],[0,1],[-1,0]]){const X=x+dx,Y=y+dy,h=X+','+Y;if(g.has(h)||sicht.has(h)||(dx||dy)&&(slZu(X,Y)||dinge.has(h)||(c.knarr||[]).some(k=>k.join()===h)))continue;g.add(h);N.push([X,Y]);if(Math.abs(X-zx)+Math.abs(Y-zy)===1){da=[X,Y,n+1];break}}q=N}
    if(!da){R.push(k+' ohne Weg');break}W=zeit[da[2]][0];x0=da[0];y0=da[1];if(k!=='raus')dinge.delete(zx+','+zy)}
  [S.sl,S.map]=alt;SL=null;return R.join()})`;
// Eine Schleichkarte zu Ende spielen; die Wachen sind dabei ausgeschaltet
async function schleich(page, f, abw, id, fertig) {
  if (await bis(page, `S.sl&&S.sl.id==='${id}'&&` + ruhig, 20000) !== 'ok') { abw.push(id + ' beginnt nicht'); return; }
  const m = await ev(page, `SLM.${id}.map`); if (f.bilder) { await sleep(700); await shot(page, `${f.name}-schleich-${id}`); }
  await ev(page, 'for(let i=0;i<9;i++)S.sl.aus[i]=1;0');
  for (const k of await ev(page, `Object.keys(SLM.${id}.ding)`)) await zu(page, f, abw, m, k, await ev(page, `SLM.${id}.ding.${k}.nur?'1':"slDa('${k}')"`), 20000);
  await zu(page, f, abw, m, 'slraus', `!S.sl&&(${fertig})`, 90000);
}
const G2_WAHL = w => `[[/Reden\\s+(Nichts|Nothing)|Talk\\s+Nothing/,99],[/Ins Gildenbuch|Sign the guild book/,0],[/Ja, unterschreiben|Yes, sign/,0],[/Zum Anfang|Zurück zum Anfang|Back to the start/,1],[/Weitersuchen|Keep looking/,0],
  [/Nachts zum Marktplatz|to the market square/,0],[/Bis zur Nacht|Wait for nightfall/,0],[/Losschleichen|Start sneaking/,0],[/Für 360 Gold|Sell it for 360/,${w === 1 ? 1 : 0}],[/Das Pferd mitnehmen|Take the horse/,${w - 1 > 0 ? 1 : 0}],
  [/Ein Keiler|A boar/,0],[/Ein Fuchs|A fox/,1],[/Ein Bär|A bear/,2],[/Ein Schild mit|A sign with/,1],[/Ritterhandschuh|gauntlet/,0],[/das man weit|visible from afar/,2],[/Dem Orden melden|Report it to the Order/,${w - 1}],[/Das Rudel vertreiben|Drive off the pack/,${w > 1 ? 1 : 0}],[/Auf die Jäger|Wait for the hunters/,0],
  [/Hineinsehen|Look inside/,${w === 3 ? 1 : 0}],[/Ich habe hineingesehen|I looked inside/,${w - 1 ? 1 : 0}],[/nass geworden|got wet/,${w - 1}],[/Acht Fässer Hering|Eight barrels/,1],[/Den Siedlern abliefern|Deliver them/,${w > 1 ? 1 : 0}],[/Losfahren|Set off/,0],
  [/Auf den Tisch legen|Lay them on/,0],[/Aushängen, wo|Hang them where/,${w > 1 ? 1 : 0}]]`;
async function weg2(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = new Proxy([], { set(t, k, v) { if (/^\d+$/.test(k)) log(f.name, 'ABWEICHUNG', v); t[k] = v; return true; } }), g = f.g, w = f.w, P = { hand: 'gs', faehrte: 'gf', handel: 'gl' }[g], C = { hand: ['versteck', 'gsvelten'], faehrte: ['gildenhof', 'gfhadwig'], handel: ['gildenhof', 'glbarthel'] }[g];
  await ev(page, KAP(2, 32)); await ev(page, `${f.fem ? 'S.fem=1;' : ''}S.flags.koloss=0;S.flags.ge_ein=1;S.flags.ge_hof=1;S.flags.slHilfe=1;S.gold=9000;${f.kalt ? 'S.flags.hdF1=1;' : ''}__R.texts.clear();__R.vorgabe=${G2_WAHL(w)};0`);
  const M = n => `S.flags.${P}_m${n}`, rang = async soll => { const r = await ev(page, `geRang('${g}')`); if (r !== soll) abw.push(`Rang ${r} statt ${soll}`); };
  const ziel = async soll => { const z = await ev(page, `(fqSide().find(z=>z.k==='ge_${g}')||{z:{id:'-'}}).z.id`); if (z !== soll) abw.push(`Ziel ${z} statt ${soll}`); };
  const chef = (bed, ms) => zu(page, f, abw, ...C, bed, ms), geh = (m, id, bed, ms = 90000) => ziel(id).then(() => zu(page, f, abw, m, id, bed, ms));
  if (g === 'hand') {
    for (const id of await ev(page, 'Object.keys(SLM)')) { const r = await ev(page, LOESE + `('${id}')`); if (r) abw.push(`Schleichkarte ${id}: ${r}`); }
    await ziel('getuers'); await zu(page, f, abw, 'gildenhof', 'getuers', "S.sl&&S.sl.id==='beutel'", 30000); 
    // Erwischt: zurück zum Anfang, der Wächter bleibt
    await ev(page, 'placePlayer(SL.w[0].x+SL.w[0].dx,SL.w[0].y+SL.w[0].dy);0'); if (await bis(page, 'S.sl.n===1&&' + ruhig, 15000) !== 'ok') abw.push('Wache sieht nichts'); else if (await ev(page, 'Math.abs(S.x-13)+Math.abs(S.y-15)') > 2) abw.push('nicht zurück am Anfang: ' + await ev(page, "S.x+','+S.y"));
    await schleich(page, f, abw, 'beutel', 'S.flags.gs_beutel'); await ziel('getuers'); await zu(page, f, abw, 'gildenhof', 'getuers', "S.map==='versteck'&&S.flags.gs_keller", 30000);
    await chef(M(1) + '===3&&' + M(2) + '===1'); await rang(2); await geh('stadt', 'gsluke', "S.sl&&S.sl.id==='zettel'", 20000); await schleich(page, f, abw, 'zettel', M(2) + '===2');
    await chef(M(3) + '===1'); await geh('burg', 'gsluke', "S.sl&&S.sl.id==='wiege'", 20000); await schleich(page, f, abw, 'wiege', M(3) + '===2');
    await chef(M(4) + '===1'); await ziel('gsfam'); if (w > 1) await zu(page, f, abw, 'stadt', 'hehler', M(4) + '===2', 30000); else { await zu(page, f, abw, 'stadt', 'hehler', '1', 30000); await zu(page, f, abw, 'stadt', 'gsfam', M(4) + '===2', 30000); }
    await chef(M(4) + '===3'); await rang(3); await ziel('-'); await zu(page, f, abw, 'stadt', 'hehler', '1', 30000); await ev(page, 'S.chap=3;S.flags.hexe=1;S.flags.ch3=1;0');
    await chef(M(5) + '===1'); await geh('dorf', 'gsfritzi', "S.sl&&S.sl.id==='rueckgabe'", 20000); await schleich(page, f, abw, 'rueckgabe', M(5) + '===2');
    await chef(M(6) + '===1&&S.flags.gs_passX'); await geh('stadt', 'gsluke', "S.sl&&S.sl.id==='steuer'", 20000); await schleich(page, f, abw, 'steuer', M(6) + '===2');
    await chef(M(7) + '===1'); await geh('versteck', 'gsglocke', 'S.flags.gs_s7'); await geh('kessel', 'gsglockenpfahl', M(7) + '===2');
  }
  if (g === 'faehrte') {
    await ziel(C[1]); await chef(M(1) + '===1'); await rang(1); for (const n of [1, 2, 3]) await geh('feld', 'gfspur' + n, `S.flags.gf_sp${n}`); await chef(M(2) + '===1'); await rang(2);
    await geh('pass', 'gfnest', M(2) + '===2'); await chef(M(3) + '===1'); await geh('bucht', 'gfnetz', 'S.flags.gf_s3===1'); await geh('bucht', 'gfeimer', M(3) + '===2');
    await chef(M(4) + '===1'); await geh('stadt', 'gfpelz', M(4) + '===2'); await chef(M(4) + '===3'); await rang(3); await ziel('-'); await ev(page, 'S.chap=3;S.flags.hexe=1;S.flags.ch3=1;0');
    await chef(M(5) + '===1'); await geh('wald', 'gfrudel', M(5) + '===2'); await chef(M(6) + '===1'); await geh('grab', 'gfgrab', M(6) + '===2');
    await chef(M(7) + '===1'); await geh('gildenhof', 'getuerf', 'S.flags.gf_s7'); await geh('feld', 'gfpfeil', M(7) + '===2');
  }
  if (g === 'handel') {
    await ziel(C[1]); await chef(M(1) + '===1'); await rang(1);
    // Zu Fuß über den Grenzweg: Der Wagen fährt hinterher, und eines der Fässer gluckert
    if (w < 3) { await ev(page, "S.map='feld';placePlayer(5,8);S.steps=0;0"); await page.keyboard.down('ArrowRight'); await warteAuf(page, 'stack.length>0', 8000); await page.keyboard.up('ArrowRight'); await shot(page, f.name + '-wagen'); if (await bis(page, 'S.flags.gl_fass&&' + ruhig, 20000) !== 'ok') abw.push('Fass gluckert nicht'); if (!await ev(page, "auftrittListe(ents()).some(e=>e.id==='glwagen')")) abw.push('Wagen fehlt'); }
    await geh('wacht', 'glablade', M(1) + '===2'); await chef(M(2) + '===1'); await rang(2); await geh('pass', 'glbruch', M(2) + '===2'); await chef(M(3) + '===1'); await geh('bucht', 'glsalz', M(3) + '===2');
    await chef(M(4) + '===1'); await geh('pass', 'glzoll', M(4) + '===2'); await chef(M(4) + '===3'); await rang(3); await ziel('-'); await ev(page, 'S.chap=3;S.flags.hexe=1;S.flags.ch3=1;0');
    await chef(M(5) + '===1'); await geh('dorf', 'glablade', M(5) + '===2'); await chef(M(6) + '===1'); await geh('moor', 'glkaethe', 'S.flags.gl_nz');
    for (const [i, [x, y]] of [[19, 10], [14, 7], [10, 7], [7, 4]].slice(0, f.kalt ? 4 : 3).entries()) { await ev(page, `${heil};S.map='moor';placePlayer(${x},${y});S.steps=0;run(onStep);0`); if (await bis(page, `S.flags.gl_n===${i + 1}&&` + ruhig, 90000) !== 'ok') abw.push('Überfall ' + (i + 1)); }
    await ev(page, 'S.steps=0;0'); await geh('moor', 'glziel', M(6) + '===2'); await chef(M(7) + '===1&&S.flags.gl_stuhlX'); await geh('gildenhof', 'getuerh', 'S.flags.gl_s7'); await geh('feld', 'glwrack', M(7) + '===2');
  }
  await chef(M(7) + `===3&&S.flags.${P}_warte`); await rang(4); await ziel('-');
  await ev(page, "S.chap=4;S.seal=false;S.flags.route=1;0"); await chef(M(8) + '===1');
  if (g === 'hand') { await geh('stadt', 'gsluke', "S.sl&&S.sl.id==='liste'", 20000); await schleich(page, f, abw, 'liste', M(8) + '===2'); }
  if (g === 'faehrte') { await geh('wald', 'gfast1', 'S.flags.gf_l1'); await geh('wald', 'gfast2', 'S.flags.gf_l2'); await geh('pass', 'gfast3', 'S.flags.gf_l3'); await geh('pass', 'gfende', M(8) + '===2'); }
  if (g === 'handel') { await geh('feld', 'glposten', 'S.flags.gl_s8===1'); await geh('bucht', 'glleute', 'S.flags.gl_s8===2'); await geh('feld', 'glposten', M(8) + '===2'); }
  await chef(M(8) + '===3'); await rang(5); const st = await ev(page, `GW.${g}.stueck`); if (!await ev(page, `S.gear.${st}>0||S.party.some(m=>m.eq.r==='${st}')`)) abw.push(st + ' fehlt');
  // Alles, was noch zu lesen ist, und der gemeinsame Schluss
  for (let i = 0; i < 4; i++) await chef('1', 15000); for (const id of ['getuerf', 'getuerh', 'gebuch', 'getisch']) await zu(page, f, abw, 'gildenhof', id, '1', 15000);
  if (g === 'hand') for (const id of ['gsmathilde', 'gsmathilde', 'gsfritzi', 'gsfritzi', 'gsschloss0', 'gsglocke', 'gskisten', 'gskiste2']) await zu(page, f, abw, 'versteck', id, '1', 15000);
  if (g === 'handel') for (const id of ['glkaethe', 'glkisten']) await zu(page, f, abw, 'gildenhof', id, '1', 15000);
  await ev(page, "for(const g in GE_P){S.flags[GE_P[g]+'_ein']=1;for(let n=1;n<8;n++)S.flags[GE_P[g]+'_m'+n]=3}0"); if (!await ev(page, 'gsBereit()')) abw.push('Schluss nicht frei');
  await zu(page, f, abw, 'gildenhof', 'getisch', 'S.flags.g_schluss', 180000); if (await ev(page, 'S.flags.g_schluss') !== (w > 1 ? 2 : 1)) abw.push('Wahl am Schluss falsch');
  await zu(page, f, abw, 'kessel', 'gsglockenpfahl', 'S.flags.g_glocke', 60000); await zu(page, f, abw, 'gildenhof', 'getisch', '1', 15000); if (w === 1) await zu(page, f, abw, 'stadt', 'gblaetter', '1', 15000);
  if (f.bilder) { await ev(page, "S.map='kessel';placePlayer(16,8);S.dir=0;0"); await sleep(700); await shot(page, f.name + '-glocke'); }
  if (!await ev(page, "absTafeln('wandel').some(t=>t.n==='Die vier Gilden')")) abw.push('Bild im Abspann fehlt'); await ev(page, "run(async()=>{await endeTag('wandel');S.flags.geEnde=1});0"); if (await bis(page, 'S.flags.geEnde===1&&' + ruhig, 60000) !== 'ok') abw.push('Ende hängt');
  const mehr = JSON.parse(await ev(page, `JSON.stringify([...TB.filter(e=>/^gilde/.test(e.k)).flatMap(e=>[e.n,...e.t,e.r]),...Object.values(GW).flatMap(c=>[c.n,c.leit[0],...c.v.map(v=>v[0]),...c.m.filter(Boolean).map(m=>m[0]),...c.ziele.map(z=>z[0]),c.tracht]),...Object.keys(GT).map(k=>GT[k].n),...Object.values(GT_WIRKT),...Object.keys(SLM).flatMap(k=>[SLM[k].ziel,MAPS[SLM[k].map].name,...SLM[k].ruf,...SLM[k].w.map(x=>x[1])]),G_TAFEL[1].t,G_TAFEL[2].t,...Object.keys(SZ).filter(k=>/^g[sfl]/.test(k)).flatMap(k=>SZ[k].flatMap(z=>[z[0],z[1]]))].map(t=>gT(t)))`));
  if (f.lang === 'en') for (const t of mehr) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f); if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern: ' + alle.find(t => /\{[^}]*\|/.test(t))); if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.find(t => /\bKael\b/.test(t)));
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
// Vorteile, Trachten und Meisterstücke der drei anderen Gilden
async function vorteile(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(3, 24)); await ev(page, alleDa);
  await ev(page, "for(const p of['gs','gf','gl']){S.flags[p+'_ein']=1;for(let n=1;n<8;n++)S.flags[p+'_m'+n]=3}EN.geTest={...EN.golem,hp:60000,atk:14,mag:14,lvS:0,real:1,boss:0};EN.geMensch={...EN.geTest,real:0};S.items.trank=20;S._p=S.party.slice();0");
  const gleich = (n, a, b) => { log(n, JSON.stringify(a)); if (JSON.stringify(a) !== JSON.stringify(b)) abw.push(`${n}: ${JSON.stringify(a)} statt ${JSON.stringify(b)}`); };
  const kampf = async (vor, code) => {
    await ev(page, `S.party=['kael','lyra'].map(id=>S._p.find(m=>m.id===id));for(const m of S.party){delete m.sts;delete m.buf}${heil};${vor};(async()=>{await battle(['geTest'])})();0`);
    if (!await warteAuf(page, '!!B&&!!UI.querySelector(".menu.cmd")', 20000)) { abw.push('Kampf startet nicht'); return null; }
    const r = await ev(page, `(async()=>{const k=B.pa.find(m=>m.id==='kael');${code}})()`); await ev(page, 'for(const e of B.en)e.hp=1;0'); if (await bis(page, ruhig, 60000) !== 'ok') abw.push('Kampf endet nicht'); return r; };
  gleich('Ränge', await ev(page, "['hand','faehrte','handel'].map(geRang)"), [4, 4, 4]);
  gleich('Pirschtracht', await kampf("S.party[0].eq.a='pirsch_ruestung'", "k.hp=200;const h=k.hp,e=B.en[0];B.gWer=e;B.tid=98;hurt(k,40,0);const a=h-k.hp;e.d={...e.d,real:0};B.tid=99;hurt(k,40,0);B.gWer=null;return[a,h-k.hp-a]"), [30, 40]);
  gleich('Nachttracht', await kampf("S.party[0].eq.a='nacht_ruestung'", "const z=Math.random,h=k.hp;Math.random=()=>.05;B.tid=98;hurt(k,40,0);const a=h-k.hp;Math.random=()=>.9;B.tid=99;hurt(k,40,0);Math.random=z;return[a,h-k.hp-a]"), [0, 40]);
  const trank = r => kampf(`S.party[0].eq.a='${r}'`, "k.hp=5;await doCmd(B.pa.find(m=>m.id==='lyra'),{type:'it',k:'trank',t:k});return k.hp");
  const ohne = await trank('pirsch_ruestung'), mit = await trank('reise_ruestung'); gleich('Fernreisetracht', mit - ohne, 30);
  gleich('Pfeife', await kampf("S.party[0].eq.r='gerlindspfeife'", "return gwPfeife()"), true);
  gleich('Dietrich', await kampf("S.party[0].eq.r='bertoldsdietrich'", "const z=Math.random;Math.random=()=>.15;let w=0;const p=crit;const a=crit();const alt=GW_KRIT;GW_KRIT=.15;w=crit();GW_KRIT=alt;Math.random=z;phys(k,B.en[0],1);return[a,w,GW_KRIT]"), [false, true, 0]);
  gleich('Beute, Rabatt, Fahrt', await ev(page, "[gwBeute(),gwRabatt(),gwFahrt()]"), [.75, .9, true]);
  gleich('Leise vorbei', await ev(page, "(()=>{const a=avgLv,b=enLv;const v=gwLeise(['geTest']);S.flags.gs_laut=1;const l=gwLeise(['geTest']);delete S.flags.gs_laut;return[v===(enLv('geTest')<=avgLv()-3),l,gwLeise([])]})()"), [true, false, false]);
  gleich('Anfänger ohne Vorteile', await ev(page, "(()=>{const f=S.flags;for(const p of['gs','gf','gl'])for(let n=1;n<8;n++)delete f[p+'_m'+n];return[gwBeute(),gwRabatt(),gwFahrt(),gwLeise(['geTest']),!!EQ.nacht_ruestung.gfx]})()"), [.55, 1, false, false, false]);
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['weg-de', () => weg({ name: 'weg-de', lang: 'de', ludo: 3, bilder: 1 })],
  ['weg-en', () => weg({ name: 'weg-en', lang: 'en', fem: 1, handy: 1, ludo: 2, bilder: 1 })],
  ['weg-en2', () => weg({ name: 'weg-en2', lang: 'en', ludo: 1 })],
  ...['hand', 'faehrte', 'handel'].flatMap(g => [[g + '-de', { lang: 'de', w: 1, bilder: 1 }], [g + '-en', { lang: 'en', w: 2, fem: 1, handy: 1, kalt: 1 }], [g + '-en3', { lang: 'en', w: 3 }]].map(([n, o]) => [n, () => weg2({ name: n, g, ...o })])),
  ['wirkung', () => wirkung({ name: 'wirkung', lang: 'de' })],
  ['vorteile', () => vorteile({ name: 'vorteile', lang: 'de' })],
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
