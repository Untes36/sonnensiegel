// Test für die Kapitel der Gefährten (js/gefaehrtenkapitel.js, js/gefaehrtengegner.js)
// Aufruf (im Ordner tests):  node gefaehrtenkapitel-test.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'gefaehrtenkapitel'); fs.mkdirSync(OUT, { recursive: true });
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
  return { ctx, page };
}
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Serana', 'Ivette', 'Oda', 'Almut', 'Runhild', 'Jutta', 'Lennart', 'Oskar', 'Grimbald', 'Balduin', 'Pia', 'Theda', 'Emil', 'Erlenbruch', 'Eschgrund', 'Alma', 'Gerold', 'Jorunn', 'Bente', 'Florian', 'Johanna', 'Paul'];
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
const KAP = ch => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,rHirte:1,wsignal:1,wauftrag:1,wk:1,wf1:1,wf2:1,bericht:1,kessel:1,khaus:1,kgrab:1,kbanner:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,h_bond:1,ef1:1,ef2:1,ef3:1,ef4:1,tarek2:1,mineIn:1${ch > 2 ? ',hexe:1,ch3:1,archiv:1,archivar:1,archivIn:1,koloss:1,bericht3:1,seranaVerz:1,seranaFalle:1' : ''}});
  S.chap=${ch};S.seal=true;S.riss=['vogel','puppe'];S.pq={cassian:2,brann:2,ivette:2,sigrun:2,morla:2};S.bw=20;
  S.party=S.party.filter(m=>m.id==='kael');
  for(const id of ${ch > 2 ? "['brann','cassian','ivette','serana']" : "['lyra','brann','cassian','wolf']"})S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=${ch > 2 ? 24 : 18};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.bond={cassian:1};S.items.trank=20;S.map='feld';placePlayer(9,10);S.clk=20;save();return 1})()`;
// Kürzester Weg vom Eingang bis neben die Figur; stellt Kael davor
const HIN = (map, id, von) => `(()=>{S.map='${map}';placePlayer(${von});const M=MAPS.${map},es=ents(),z=es.find(e=>e.id==='${id}');if(!z)return 'fehlt';
  const zu=new Set(es.map(e=>e.x+','+e.y)),h=M.rows.length,w=M.rows[0].length,q=[[${von}]],s=new Set(['${von}'.replace(' ','')]);
  while(q.length){const[x,y]=q.shift();const d=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const X=x+d[i][0],Y=y+d[i][1];if(X===z.x&&Y===z.y){placePlayer(x,y);S.dir=i;return 'ok'}
    if(X<0||Y<0||X>=w||Y>=h||s.has(X+','+Y)||zu.has(X+','+Y)||SOLID.has(tileAt(M,X,Y)))continue;s.add(X+','+Y);q.push([X,Y])}}
  return 'kein Weg'})()`;
// Alle Figuren, die ohne die Kapitel erreichbar sind, müssen es auch mit ihnen bleiben
const FREI = (map, von) => `(()=>{const M=MAPS.${map},gk=/^(gk|balduin|pia|runhild|jutta|oskar|lennart|feldschreiber|theda)/,lauf=es=>{const zu=new Set(es.map(e=>e.x+','+e.y)),q=[[${von}]],s=new Set(['${von}'.replace(' ','')]),da=new Set();while(q.length){const[x,y]=q.shift();for(const[a,b]of[[0,-1],[1,0],[0,1],[-1,0]]){const k=(x+a)+','+(y+b);if(zu.has(k)){da.add(k);continue}if(s.has(k)||x+a<0||y+b<0||y+b>=M.rows.length||x+a>=M.rows[0].length||SOLID.has(tileAt(M,x+a,y+b)))continue;s.add(k);q.push([x+a,y+b])}}return da};
  S.map='${map}';const es=ents(),ohne=es.filter(e=>!gk.test(e.id)),a=lauf(ohne),b=lauf(es);return JSON.stringify([...es.filter(e=>es.some(o=>o!==e&&o.x===e.x&&o.y===e.y)).map(e=>'doppelt '+e.id),...ohne.filter(e=>a.has(e.x+','+e.y)&&!b.has(e.x+','+e.y)).map(e=>'versperrt '+e.id)])})()`;
const VON = { kloster: '10,14', moor: '24,10', stadt: '26,8', pass: '24,17', bucht: '1,8', feld: '1,8', mine: '11,14', burg: '24,8', archiv: '10,11' };
// Schritte: [Karte, Figur, Bedingung danach, Uhrzeit]
const WEG = {
  lyra: { ch: 2, boss: 'gkecho', s: [['kloster', 'oda', 'S.flags.gk_lyra===2'], ['moor', 'gksteg', '!!S.flags.gkLTag'], ['moor', 'gksteg', 'S.flags.gk_lyra===3', 250], ['kloster', 'oda', 'S.flags.gk_lyra===9']], lohn: ['gkliedband', 'gkmuetze'], riss: 'gklied' },
  brann: { ch: 2, boss: 'runhild', s: [['stadt', 'gkaushang', 'S.flags.gk_brann===2'], ['pass', 'gkkreuze', 'S.flags.gk_brann===3'], ['bucht', 'runhild', 'S.flags.gk_brann===4'], ['pass', 'gkkreuze', 'S.flags.gk_brann===9']], lohn: ['gkerlenring', 'gkbolzen'], riss: 'gkbruecke' },
  cassian: { ch: 3, boss: 'grimbald', s: [['feld', 'jutta', 'S.flags.gk_cassian===2'], ['mine', 'lennart', 'S.flags.gk_cassian===3'], ['burg', 'feldschreiber', 'S.flags.gk_cassian===9']], lohn: ['gkoskar', 'gkprofos'] },
  serana: { ch: 3, boss: 'balduin', s: [['stadt', 'balduin', 'S.flags.gk_serana===2'], ['bucht', 'gkkisten', 'S.flags.gk_serana===3'], ['stadt', 'gkstand', 'S.flags.gk_serana===9']], lohn: ['gkmuenze', 'gkring'], riss: 'gkeschgrund' },
  ivette: { ch: 3, boss: 'heimweh', s: [['stadt', 'pia', 'S.flags.gk_ivette===2'], ['archiv', 'gkglaeser', 'S.flags.gk_ivette===3'], ['stadt', 'pia', 'S.flags.gk_ivette===9']], lohn: ['gkzimt', 'gkglas'], riss: 'gkheimweh' }
};
const WAHL = [/gehen lassen|Let Lyra|vertreiben|Drive the/, /unterschreiben|to sign|Blatt verbrennen|Burn the sheet/, /laufen lassen|Let them go|Kriegsgericht|court-mart/, /Buch behalten|Keep the book|Seite verbrennen|Burn the page/, /freilassen|Set it free|einschlie|Lock it/];
async function lauf(f) {
  log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0');
  for (const ch of [2, 3]) {
    const L = f.wer.filter(id => WEG[id].ch === ch); if (!L.length) continue;
    await ev(page, KAP(ch));
    await ev(page, `__R.vorgabe=[...[${WAHL.map(r => r.toString()).join(',')}].map((r,i)=>[r,${f.weg}]),[/anlegen|Equip|equip/,0]];0`);
    for (const id of L) {
      const w = WEG[id], z = `(fqSide().find(z=>z.k==='gk_${id}')||null)`;
      // Beginn am Lagerfeuer: alles andere ist für diesen Durchgang schon erledigt
      await ev(page, `for(const i of GK_IDS)if(i!=='${id}'&&!gkN(i))S.flags['gk_'+i]=99;S.gkB=null;S.map='feld';placePlayer(9,10);S.clk=20;run(campTalk);0`); await sleep(300);
      if (await bis(page, `S.flags.gk_${id}===1&&` + ruhig, 60000) !== 'ok') { abw.push(id + ': beginnt nicht am Feuer'); continue; }
      await ev(page, `for(const i of GK_IDS)if(S.flags['gk_'+i]===99)delete S.flags['gk_'+i];0`);
      if (await ev(page, 'gkBereit()') !== null) abw.push(id + ': zweites Kapitel am selben Feuer');
      for (const [i, [map, ent, bed, clk]] of w.s.entries()) {
        await ev(page, `S.clk=${clk || 20};for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0`);
        const ziel = JSON.parse(await ev(page, `JSON.stringify(${z})`)); if (!ziel || ziel.z.map !== map) abw.push(`${id} ${i}: Pfeil zeigt nicht nach ${map}: ${JSON.stringify(ziel)}`);
        const r = await ev(page, HIN(map, ent, VON[map])); if (r !== 'ok') { abw.push(`${ent}: ${r}`); break; }
        const frei = JSON.parse(await ev(page, FREI(map, VON[map]))); if (frei.length) abw.push(`${map}: ${frei}`);
        await ev(page, HIN(map, ent, VON[map]));
        await sleep(700); if (f.bild) await shot(page, `${f.name}-${id}${i}`);
        await page.keyboard.press('Enter'); await sleep(900);
        if (!await ev(page, 'stack.length>0||busy')) { abw.push(ent + ': Ansprechen öffnet nichts'); break; }
        if (f.bild) {
          // Bilder der Szene im Vorbeigehen: Gespräch, Kampf, Entscheidung
          let n = 0, k = 0, w_ = 0; const t0 = Date.now();
          while (Date.now() - t0 < 400000 && !await ev(page, bed + '&&' + ruhig).catch(() => false)) {
            if (await ev(page, 'B&&UI.querySelector(".menu.cmd")?1:0') && k < 2) { k++; await shot(page, `${f.name}-${id}${i}-kampf${k}`); await sleep(100); }
            else if (!w_ && await ev(page, `[...UI.querySelectorAll('.menu')].some(m=>${WAHL[GK.indexOf(id)]}.test(m.textContent))`)) { w_ = 1; await shot(page, `${f.name}-${id}${i}-wahl`); }
            else if ((n++ % 24 === 5 || i && n % 8 === 0) && !await ev(page, '!!B')) await shot(page, `${f.name}-${id}${i}-t${String(n).padStart(3, '0')}`);
            await ev(page, '__bot()'); await sleep(40);
          }
          if (!await ev(page, bed)) abw.push(`${id} ${i} endet nicht`);
        } else if (await bis(page, bed + '&&' + ruhig, 400000) !== 'ok') { abw.push(`${id} ${i} endet nicht`); break; }
      }
      if (await ev(page, `S.flags.gw_${id}`) !== f.weg + 1) abw.push(id + ': falscher Ausgang');
      const g = await ev(page, `${JSON.stringify(w.lohn)}.map(k=>(S.gear[k]||0)+S.party.filter(m=>m.eq.r===k).length).join()`); if (g !== (f.weg ? '0,1' : '1,0')) abw.push(id + ' Belohnung: ' + g);
      if (w.riss && await ev(page, `S.riss.includes('${w.riss}')`) !== (f.weg === 0)) abw.push(id + ': Riss falsch');
      if (await ev(page, `!!${z}`)) abw.push(id + ': Nebenziel bleibt stehen');
    }
  }
  // Danach noch einmal ansprechen
  for (const [id, m, e] of [['serana', 'stadt', 'gkstand'], ['ivette', 'stadt', 'pia'], ['brann', 'pass', 'gkkreuze']]) if (f.wer.includes(id)) { await ev(page, HIN(m, e, VON[m])); await sleep(200); await page.keyboard.press('Enter'); await sleep(400); if (await bis(page, ruhig, 60000) !== 'ok') abw.push(e + ' danach endet nicht'); }
  // Nacht vor Aurenhall, Lyra nach dem Siegel, Cassians Wahl
  await ev(page, `for(const id of ['lyra','serana','ivette','brann','cassian'])if(!has(id))S.party.push(mkMember(id,20));run(async()=>{await gkNacht();await talkLyraEnd();await cassianEntscheidet(0)});0`); await sleep(300);
  if (await bis(page, ruhig, 120000) !== 'ok') abw.push('Nacht endet nicht');
  if (f.weg === 0 && f.wer.includes('cassian') && await ev(page, 'S.flags.cassianTreue') !== 2) abw.push('Cassian bleibt nicht');
  // Tafeln im Abspann, in jedem Ende
  const T = JSON.parse(await ev(page, `JSON.stringify(['licht','wahrheit','urteil','wandel','hain','nacht'].map(a=>{const T=absTafeln(a);return{a,n:T.filter(t=>GK_IDS.some(i=>Object.values(GK_TAFEL[i]).some(x=>x.t===t.t))).length,f:T.flatMap(t=>[...(t.p||[]).filter(p=>!ABS_P[p[0]]).map(p=>p[0]),...(t.f||[]).filter(x=>!absLook(x[0])).map(x=>x[0])]),t:Object.values(GK_TAFEL).flatMap(o=>Object.values(o)).flatMap(x=>[gT(x.n),gT(x.t)])}}))`));
  for (const x of T) { if (x.n !== f.wer.length) abw.push(`Abspann ${x.a}: ${x.n} Tafeln`); if (x.f.length) abw.push(`Abspann ${x.a}: unbekannt ${x.f}`); }
  if (f.lang === 'en') for (const t of T[0].t) if (deutsch(t)) deutschReste.set(t, f.name);
  if (f.bild) {
    await ev(page, `window.__K=document.createElement('canvas');__K.width=ABS_W;__K.height=ABS_H;__K.id='absk';__K.style='position:fixed;left:0;top:0;z-index:99999;width:'+ABS_W*3+'px;image-rendering:pixelated';document.body.append(__K);0`);
    for (const i of f.wer) for (const k of ['1', '2', 'l1', 'l2']) { await ev(page, `absZeichnen(__K,GK_TAFEL.${i}['${k}'],1234);0`); await page.locator('#absk').screenshot({ path: path.join(OUT, `tafel-${i}-${k}.png`) }); }
  }
  const tb = JSON.parse(await ev(page, `JSON.stringify([...TB.filter(e=>/^gk_/.test(e.k)).flatMap(e=>[e.n,...e.t]),...Object.values(GK_ZIEL).flatMap(o=>Object.values(o).map(z=>z[0])),...${JSON.stringify(Object.values(WEG).map(w => w.boss))}.flatMap(k=>[EN[k].n,...LORE[k],...EN[k].lines,...PHASE[k],...BOSSRUF[k],...FAEH[k].flatMap(x=>[x.n[0],...(x.v?['Roderich '+x.v[0]]:[])])])].map(t=>gT(t)))`));
  if (f.lang === 'en') for (const t of tb) if (deutsch(t)) deutschReste.set(t, f.name);
  const alle = await texte(page, f);
  if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.find(t => /\bKael\b/.test(t)));
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok');
  await ctx.close();
}
const GK = ['lyra', 'brann', 'cassian', 'serana', 'ivette'];

// Alle Bilder: Bosse in jeder Haltung, Figuren, große Angriffe
async function bilder() {
  const f = { name: 'bilder', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(3));
  await ev(page, `window.__K=document.createElement('canvas');__K.width=560;__K.height=520;__K.id='gal';__K.style='position:fixed;left:0;top:0;z-index:99999;width:1120px;background:#5a6a5a;image-rendering:pixelated';document.body.append(__K);
    const X=__K.getContext('2d');X.fillStyle='#5a6a5a';X.fillRect(0,0,560,520);['gkecho','heimweh'].forEach((id,j)=>['idle','strike','cast','hurt'].forEach((p,i)=>fig({...LK[id],pose:p,fr:i%2,sw:0,eye:'open'},50+i*135,40+j*130,2,{hd:1,ctx:X})));
    ['runhild','grimbald','balduin','almut','jutta','lennart','oskar','feldschreiber','theda','pia'].forEach((id,i)=>{fig({...LK[id],pose:i%3===2?'strike':'idle',fr:0,sw:0,eye:'open'},10+i%5*108,290+(i/5|0)*110,3,{hd:1,ctx:X})});0`);
  await page.setViewportSize({ width: 1120, height: 1040 }); await page.locator('#gal').screenshot({ path: path.join(OUT, 'figuren.png') });
  await ev(page, '__K.remove();0'); await page.setViewportSize({ width: 1000, height: 800 });
  for (const [id, w] of Object.entries(WEG)) {
    await ev(page, `S.map='${{ lyra: 'moor', brann: 'bucht', cassian: 'mine', serana: 'bucht', ivette: 'archiv' }[id]}';for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}run(async()=>{await battle(['${w.boss}'],{boss:1})});0`);
    while (!await ev(page, '!!B&&!!UI.querySelector(".menu.cmd")')) { await ev(page, '__bot()'); await sleep(60); }
    await shot(page, 'boss-' + id);
    await ev(page, `{const e=B.en[0],f=FAEH['${w.boss}'].find(f=>f.gross);bossZeig(e,f,B.pa[0],BA_BILD['${w.boss}'][f.n[0]]);0}`);
    for (let i = 0; i < 9; i++) { await sleep(230); await shot(page, `angriff-${id}-${i}`); }
    await sleep(2500); if (await bis(page, ruhig, 400000) !== 'ok') abw.push(w.boss + ' endet nicht');
  }
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Alter Spielstand aus Kapitel 3: Kapitel beginnt am Lagerfeuer, wird gespeichert und geladen, ruht ab Kapitel 4
async function altstand() {
  const f = { name: 'altstand', lang: 'de' }; log('Start', f.name);
  const { ctx, page } = await seite(f), abw = [];
  const laden = async () => { await page.reload(); await page.waitForFunction(() => window.__ev); await ev(page, BOT); await warteAuf(page, "mode==='title'&&stack.length>0"); for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await sleep(200); } await bis(page, ruhig, 30000); };
  await ev(page, `localStorage.setItem('sonnensiegel-v1',${JSON.stringify(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'))});0`);
  await laden();
  if (await ev(page, 'GK_IDS.some(i=>gkN(i))||fqSide().some(z=>/^gk_/.test(z.k))')) abw.push('Kapitel schon vor dem Lagerfeuer da');
  const id = await ev(page, 'gkBereit()'); if (!id) abw.push('kein Kapitel bereit: ' + await ev(page, "S.party.map(m=>m.id).join()+' '+S.chap"));
  else {
    // Andere Szenen am Feuer (zum Beispiel Seranas Überfall) dürfen vorgehen, dann eben beim nächsten Rasten
    for (let i = 0; i < 4 && await ev(page, `S.flags.gk_${id}`) !== 1; i++) { await ev(page, '__R.vorgabe=[[/Rasten und speichern/,0],[/Nein, weiter/,0]];S.gkB=null;run(campfire);0'); await sleep(300); await bis(page, ruhig, 40000); }
    if (await ev(page, `S.flags.gk_${id}`) !== 1) abw.push('Lagerfeuer startet nichts: ' + await ev(page, '[...__R.texts].slice(-6).join(" / ")'));
    await laden(); if (await ev(page, 'S.flags.gk_' + id) !== 1) abw.push('nicht gespeichert');
  }
  await ev(page, 'S.flags.route=1;S.chap=4;0'); if (await ev(page, 'gkBereit()||fqSide().some(z=>/^gk_/.test(z.k))')) abw.push('in Kapitel 4 noch da');
  if (await ev(page, "absTafeln('urteil').some(t=>GK_IDS.some(i=>Object.values(GK_TAFEL[i]).some(x=>x.t===t.t)))")) abw.push('Tafel ohne Entscheidung');
  ergebnisse.push({ name: f.name, abw, texte: [] }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['hin-de', () => lauf({ name: 'hin-de', lang: 'de', wer: GK, weg: 0, bild: 1 })],
  ['weg-de', () => lauf({ name: 'weg-de', lang: 'de', wer: GK, weg: 1 })],
  ['hin-en-kaela', () => lauf({ name: 'hin-en-kaela', lang: 'en', fem: 1, wer: GK, weg: 0 })],
  ['weg-en-kaela', () => lauf({ name: 'weg-en-kaela', lang: 'en', fem: 1, wer: GK, weg: 1 })],
  ['bilder', () => bilder()],
  ['altstand', () => altstand()],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Test der Gefährten-Kapitel\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
console.log(md.slice(0, 9000));
for (const e of ergebnisse) if (e.texte.length) md += `\n<details><summary>Texte ${e.name}</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
await browser.close(); server.close();
if (ergebnisse.some(e => e.abw.length) || fehler.length) process.exitCode = 1;
