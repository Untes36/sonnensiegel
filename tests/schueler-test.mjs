// Test für Kaels Schüler (js/schueler.js): fünf Begegnungen, Mettes Heft, der Kampf ohne Gegenwehr, Abspann, alte Spielstände
// Aufruf (im Ordner tests):  node schueler-test.mjs [--bilder=ordner] [--nur=mild,hart]   (etwa eine Minute)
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
const NAMEN = ['Kael', 'Kaela', 'Jaro', 'Mette', 'Benno', 'Theo', 'Else', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Jannik', 'Reinhild', 'Wendel'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };



const MILD = { jostFrei: 1, bericht1: 2, boot: 2 }, HART = { jostOrden: 1, bericht1: 1, boot: 1, fam: 3 }, MAL = { jostFrei: 1, boot: 1 };
// Taten, Antworten (1 bis 4, 0 = mildere), Richtung je Begegnung, ks4 am Ende, im Kampf reden?
const LAEUFE = [
  ['mild-de', 'de', 0, MILD, [0, 0, 0, 0], 'mmm', 1],
  ['mild-streng-en', 'en', 1, MILD, [2, 1, 1, 0], 'mmm', 1],
  ['hart-en', 'en', 1, HART, [1, 1, 1, 1], 'hhh', 4],
  ['hart-wahrheit-de', 'de', 1, HART, [1, 1, 1, 0], 'hhh', 3],
  ['hart-einmal-de', 'de', 0, HART, [1, 0, 1, 0], 'hhh', 2],
  ['gemischt-de', 'de', 0, MAL, [2, 0, 0, 0], 'ggg', 2],
  ['gemischt-en', 'en', 0, MAL, [2, 1, 0, 1], 'ggg', 4],
  ['vorbei-de', 'de', 0, HART, null, '', 3],
];
async function lauf(name, lang, fem, taten, antw, wege, ende) {
  const fehler = [], en = lang === 'en', ctx = await browser.newContext({ viewport: en ? { width: 390, height: 844 } : { width: 1000, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); },
    [{ lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, vib: 0, guide: 1, wx: 1, uw: 0, kh: 0 }, STAND]);
  const page = await ctx.newPage(), w = ms => page.waitForTimeout(ms), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 400))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  const pruef = (ok, t) => soll(ok, `${name}: ${t}`), bild = async n => { if (BILDER) { fs.mkdirSync(BILDER, { recursive: true }); await page.screenshot({ path: path.join(BILDER, `${name}-${n}.png`) }); } };
  const ruhig = "mode==='walk'&&!stack.length&&!busy&&!B&&fade<.05";
  const texte = new Set();
  const lies = async () => { for (const t of await ev("[...UI.querySelectorAll('.dlg,.menu,.card,.bm')].map(e=>e.innerText)")) texte.add(t); };
  // Drückt Texte weiter und beantwortet Fragen; im Kampf wird je nach reden geredet oder abgewehrt
  const durch = async (antwort, reden, kennung) => { const t0 = Date.now(); let erst = 1, runden = 0, kampf = 0;
    while (Date.now() - t0 < 90000) {
      if (await ev(ruhig)) return { runden, kampf };
      await lies(); runden = Math.max(runden, await ev('B&&KS_K?B.runde||0:0'));
      if (await ev("!!B&&!!UI.querySelector('.menu.cmd')")) {
        const l = await ev("[...UI.querySelectorAll('.menu.cmd button[data-j]')].map(b=>b.innerText.trim())"); if (!kampf) { kampf = 1; pruef(l.length === 2, `im Kampf nur zwei Befehle (${l.join(', ')})`); await w(300); await bild(kennung + '-kampf'); }
        if (reden) { await page.keyboard.press('ArrowDown'); await w(60); } await page.keyboard.press('Enter'); await w(150); continue; }
      if (await ev("!B&&!!UI.querySelector('.menu.choice')")) { await w(200); await bild(kennung + '-wahl'); for (let i = 0; i < antwort; i++) { await page.keyboard.press('ArrowDown'); await w(60); } await page.keyboard.press('Enter'); await w(150); continue; }
      if (erst && await ev("!!UI.querySelector('.dlg')")) { await w(500); await bild(kennung + '-szene'); erst = 0; }
      await page.keyboard.press('Enter'); await w(45);
    }
    pruef(false, `${kennung} hängt`); return { runden, kampf }; };
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await w(400);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'"));
  await ev(`Math.random=()=>.99;S.fem=${fem};S.party[0].n='${fem ? 'Kaela' : 'Kael'}';S.seal=true;S.clk=DAYN*30+20;for(const k of['endA','endB','route','lichtWeg','hexe','ch3'])delete S.flags[k];S.chap=2;Object.assign(S.flags,{wolfNein:3,noxNein:3,vampNein:3,rfg_feld:1,rfg_dorf:1});S.flags.hirte=1;
    for(const m of S.party){m.lv=20;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}for(const k of['jostFrei','jostOrden','bericht1','desert','fam','gesaV','boot'])delete S.flags[k];Object.assign(S.flags,${JSON.stringify(taten)});S.zb={n:9999,l:'',i:0,g:{},z:{},m:{}};S.ab={t:{},z:9999};0`);
  // Stellt Kael neben Jaro. Prüft vorher, dass jeder der drei zu Fuß erreichbar ist und niemand auf einem anderen steht
  const hin = async karte => { await ev(`S.map='${karte}';0`);
    const p = await ev(`(()=>{const m=MAPS[S.map],E=ents(),ks=E.filter(e=>/^ks/.test(e.id)&&e.id!=='kszeichen');S.x=-5;S.y=-5;
      const zu=new Set(E.map(e=>e.x+','+e.y)),frei=(x,y)=>m.rows[y]&&m.rows[y][x]!=null&&!SOLID.has(tileAt(m,x,y))&&!zu.has(x+','+y);
      const q=[[1,8]],s=new Set(['1,8']);for(const[x,y]of q)for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0]]){const k=(x+a)+','+(y+b);if(!s.has(k)&&frei(x+a,y+b)){s.add(k);q.push([x+a,y+b])}}
      const zug=e=>[[0,1],[1,0],[0,-1],[-1,0]].map(([a,b])=>[e.x+a,e.y+b]).find(([x,y])=>s.has(x+','+y));
      const doppelt=ks.filter(e=>E.some(o=>o!==e&&o.id!=='kszeichen'&&o.x===e.x&&o.y===e.y)||SOLID.has(tileAt(m,e.x,e.y))).map(e=>e.id);
      const aus=(m.exits||[]).filter(e=>![[0,1],[1,0],[0,-1],[-1,0],[0,0]].some(([a,b])=>s.has((e.x+a)+','+(e.y+b)))).map(e=>e.to);
      return{n:ks.length,weg:ks.filter(e=>/ks(jaro|mette|benno)$/.test(e.id)&&!zug(e)).map(e=>e.id),doppelt,aus,steh:ks.length?zug(ks[0]):null,j:ks[0]&&[ks[0].x,ks[0].y]}})()`);
    pruef(p.n >= 3 && !p.weg.length && !p.doppelt.length && !p.aus.length, `${karte}: ${p.n} Figuren, frei erreichbar, Ausgänge offen` + (p.n >= 3 && !p.weg.length && !p.doppelt.length && !p.aus.length ? '' : ' ' + JSON.stringify(p)));
    await ev(`S.steps=0;placePlayer(${p.steh});S.dir=${JSON.stringify([[0, -1], [1, 0], [0, 1], [-1, 0]])}.findIndex(([a,b])=>S.x+a===${p.j[0]}&&S.y+b===${p.j[1]});0`); await w(500); };
  const reden = async (karte, a, kennung, imKampf) => { await hin(karte); pruef(await ev("goalTeile().side.some(g=>g.k==='ks')"), `${kennung}: steht bei den Nebenzielen`); await bild(kennung + '-karte');
    await ev("run(()=>ents().find(e=>e.id==='ksjaro').talk());0"); await w(150); return durch(a, imKampf, kennung); };
  if (antw) {
    pruef(await ev('ksDran()===1'), 'ab Kapitel 2 warten sie am Grenzweg');
    await ev('S.map="feld";S.flags.ksDa=1;0'); await reden('feld', antw[0], 'ks1');
    pruef(await ev(`S.flags.ks1===${[1, 2, 3][antw[0]]}&&ksDran()===0`), 'erste Begegnung gemerkt, danach Pause');
    await ev('S.bw+=6;0'); pruef(await ev(`ksDran()===2&&ksWeg()==='${wege[1]}'`), 'zweite Begegnung, Richtung ' + await ev('ksWeg()')); await reden('feld', antw[1], 'ks2'); pruef(await ev(`S.flags.ks2===${antw[1] + 1}`), 'zweite Antwort gemerkt');
    await ev('S.bw+=9;0'); pruef(await ev('ksDran()===0'), 'dritte Begegnung nicht vor Kapitel 3');
    await ev('S.chap=3;S.flags.hexe=1;S.flags.ch3=1;S.flags.bes_dorf=1;0'); pruef(await ev(`ksDran()===3&&ksWeg()==='${wege[2]}'`), 'dritte Begegnung, Richtung ' + await ev('ksWeg()')); await reden('dorf', antw[2], 'ks3'); pruef(await ev(`S.flags.ks3===${antw[2] + 1}`), 'dritte Antwort gemerkt');
    const sonne = await ev("[S.flags.ksS_ksbenno||0,S.flags.ksS_ksjaro||0]"); pruef(sonne[0] === +(wege[2] === 'm' && !antw[2]) && sonne[1] === +(wege[2] === 'h' && !!antw[2]), 'Blechsonne passt: ' + sonne);
  } else { await ev('S.map="feld";placePlayer(11,8);S.steps=0;0'); await ev('(async()=>{busy=true;try{await onStep()}finally{busy=false}})();0'); await w(200); pruef(await ev('S.flags.ksDa===1&&!S.flags.ks1'), 'vorbeigegangen: Sie haben Kael gesehen'); }
  // Abspann, solange Kael das Siegel behält
  const tafel = art => ev(`(absTafeln('${art}').find(t=>t.ks)||{}).t||''`);
  const licht = await tafel('licht'); pruef(licht && gleichEins(await ev(`absTafeln('licht').filter(t=>t.ks).length`)), 'eine Tafel im Ende „Das Licht“');
  await ev("S.chap=4;S.seal=false;Object.assign(S.flags,{endB:1,route:1,vorNacht:1});0"); pruef(await ev('ksDran()===4'), 'ohne Siegel stehen sie wieder am Grenzweg');
  const r = await reden('feld', antw ? antw[3] : 0, 'ks4', name.includes('wahrheit') || name.includes('einmal') || name.startsWith('gemischt-de'));
  const erwartet = ende; const ist = await ev('S.flags.ks4'); pruef(ist === erwartet, `Ausgang ${ist}, erwartet ${erwartet}`);
  pruef(ende === 1 || name.startsWith('mild') ? !r.kampf : r.runden === 3, `Kampf: ${r.runden} Runden`); pruef(await ev('S.party.every(m=>m.hp===stats(m).mhp)&&ksDran()===0'), 'danach alle erholt, niemand mehr da');
  const enden = await ev("['licht','wahrheit','urteil','wandel','hain','nacht','vergessen','laterne'].map(a=>{try{const T=absTafeln(a);return[a,T.filter(t=>t.ks).length,T.filter(t=>t.ks).map(t=>gT(t.n)+' '+gT(t.t)).join()]}catch(e){return[a,-1,String(e)]}})");
  pruef(enden.every(e => e[1] === 1), 'jedes Ende hat genau eine Tafel ' + enden.filter(e => e[1] !== 1).map(e => e[0] + ':' + e[1] + ' ' + e[2]).join()); enden.forEach(e => texte.add(e[2]));
  // Heft (vor den Erinnerungen fragt manchmal erst ein Zwischenkapitel)
  if (antw) { await ev('run(ksHeft);0'); await w(300); await lies(); await bild('heft'); const h = await ev("UI.innerText"); pruef(/(Regel|Rule) 3/.test(h), 'das Heft hat Regeln'); await page.keyboard.press('Enter'); await w(200);
    await ev('run(memoMenu);0'); await w(300);
    if (await ev("!!UI.querySelector('.menu.choice')")) { await page.keyboard.press('ArrowDown'); await w(80); await page.keyboard.press('Enter'); await w(400); } pruef(/Mettes Heft|Mette’s Notebook/.test(await ev('UI.innerText')), 'das Heft liegt bei den Erinnerungen'); await page.keyboard.press('Escape'); await w(200); }
  pruef(await ev('(()=>{const k=JSON.parse(JSON.stringify(S));fixState(k);return["ks1","ks2","ks3","ks4","ksDa"].every(i=>k.flags[i]===S.flags[i])&&k.ksB===S.ksB})()'), 'Speichern und Laden behält alles');
  // Wirklich alle Texte dieser Datei, in beiden Zuständen
  for (const t of await ev(`(()=>{const r=[];for(const k in SZ)if(/^ks\d/.test(k))for(const z of SZ[k])r.push(gT(z[0]),gT(z[1]));for(const k in KS_TAT)r.push(gT(KS_TAT[k][2][0]),gT(KS_TAT[k][3][0]));for(const n in KS_SEITE)for(const a in KS_SEITE[n])r.push(gT(KS_SEITE[n][a]));for(const o of[KS_LETZTE,KS_RAND])for(const k in o)r.push(gT(o[k]));for(const k in KS_SPRUCH)KS_SPRUCH[k].concat(KS_REDE[k]).forEach(t=>r.push(gT(t)));for(const k in KS_TAFEL)r.push(gT(KS_TAFEL[k].n),gT(KS_TAFEL[k].t[0]));for(const n in KS_WAHL)for(const w in KS_WAHL[n])KS_WAHL[n][w].forEach(t=>r.push(gT(t)));for(const e of TB)if(/^ks/.test(e.k))[e.n,...e.t,e.r||''].forEach(t=>r.push(gT(t)));for(const k of['ksjaro','ksmette','ksbenno'])[...LORE[k],...EN[k].lines].forEach(t=>r.push(gT(t)));r.push(gT(EQ.ksbenno.n),gT(EQ.ksjaro.n));return r})()`)) texte.add(t);
  const alle = [...texte].filter(Boolean); pruef(!alle.some(t => /\{[^}]*\||undefined|\[object/.test(t)), `${alle.length} Texte ohne Platzhalter ` + alle.filter(t => /\{[^}]*\||undefined|\[object/.test(t)).slice(0, 2).join(' | '));
  if (en) { const de = alle.filter(deutsch); pruef(!de.length, 'alles auf Englisch ' + de.slice(0, 6).join(' | ')); }
  if (fem) { const k = alle.filter(t => /\bKael\b/.test(t)); pruef(!k.length, 'Texte sprechen von Kaela ' + k.slice(0, 4).join(' | ')); }
  pruef(!fehler.length, 'keine Fehler' + (fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : '')); await ctx.close();
}
const gleichEins = n => n === 1;
const NUR = (process.argv.find(a => a.startsWith('--nur=')) || '').slice(6).split(',');
const L = LAEUFE.filter(([n]) => NUR.some(x => n.startsWith(x))); // je drei gleichzeitig
await Promise.all([0, 1, 2].map(async k => { for (let i = k; i < L.length; i += 3) await lauf(...L[i]).catch(e => soll(false, L[i][0] + ' Abbruch: ' + String(e.stack).slice(0, 500))); }));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
