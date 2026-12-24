// Test für die Wächter (js/waechter.js, js/waechterkampf.js): Begegnungen, Wahl, Namen, Rufen im Kampf
// Aufruf (im Ordner tests):  node waechter-test.mjs [--nur=schonen-de,rufen-en]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'waechter'); fs.mkdirSync(OUT, { recursive: true });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Adele', 'Eckhart', 'Rosalie', 'Swantje', 'Lambert', 'Ruppert', 'Ivette', 'Aurelian', 'Morgenstein', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Jannik'];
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
const VON = { kessel: '12,1', stadt: '26,8', wald: '13,18', bucht: '1,8', klamm: '4,1', dom: '10,17', turm: '9,12' };
const heil = "for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}0";

// Zur Figur gehen, ansprechen, Szene und Kampf bis zum Ende spielen
async function treffen(page, f, abw, map, fig, fertig, ms = 150000) {
  await ev(page, heil); const r = await ev(page, HIN(map, fig, VON[map])); if (r !== 'ok') { abw.push(`${fig}: ${r}`); return false; }
  await sleep(600); if (f.bilder) await shot(page, `${f.name}-karte-${fig}`);
  await page.keyboard.press('Enter'); await sleep(400);
  if (!await ev(page, 'stack.length>0||busy')) abw.push(fig + ': Ansprechen öffnet nichts');
  if (f.bilder) { const t0 = Date.now(); while (Date.now() - t0 < 20000 && !await ev(page, '!!B&&!!UI.querySelector(".menu.cmd")') && !await ev(page, ruhig)) { await ev(page, '__bot()'); await sleep(50); } if (await ev(page, '!!B')) await shot(page, `${f.name}-kampf-${fig}`); }
  if (await bis(page, `(${fertig})&&` + ruhig, ms) !== 'ok') { abw.push(`${fig} endet nicht: ` + await ev(page, "JSON.stringify({mode,busy,B:!!B,t:UI.innerText.slice(0,200)})")); return false; }
  return true;
}
const ziele = async (page, abw, da, weg = '') => { const l = await ev(page, "fqSide().map(z=>z.k).filter(k=>/^wa_/.test(k)||k==='drache').join()"); for (const k of da.split(' ').filter(Boolean)) if (!l.split(',').includes(k)) abw.push(`Nebenziel ${k} fehlt (${l})`); for (const k of weg.split(' ').filter(Boolean)) if (l.split(',').includes(k)) abw.push(`Nebenziel ${k} bleibt`); };

async function reise(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(3, 32)); await ev(page, `S.riss=['a','b','c'${f.klar ? ",'d','e','f','g'" : ''}];S.flags.bischof=1;S.flags.tw10=1;${f.jannik ? 'S.flags.tarek_hauke=2;' : ''}${f.fem ? 'S.fem=1;' : ''}__R.texts.clear();0`);
  await ev(page, f.gut ? '__R.vorgabe=[[/Zur Prüfung|To the trial|Herausfordern|Challenge|Verschonen|Spare it|Schlaf achten|Let him sleep|Krone lassen|Leave the crown|Panzer heil|Leave the shell|Brennen lassen|Let it burn/,0],[/Die Kette nehmen|Take the chain/,1]];0' : '__R.vorgabe=[[/Zur Prüfung|To the trial|Herausfordern|Challenge|Die Kette nehmen|Take the chain|Die Kette zerbrechen|Break the chain/,0],[/Verschonen|Spare it|Jannik|Schlaf achten|Let him sleep|Krone lassen|Leave the crown|Panzer heil|Leave the shell|Brennen lassen|Let it burn/,1]];0');
  await ziele(page, abw, 'wa_vesper wa_ilvar wa_aelis wa_marun', 'wa_linnar wa_odrun wa_ysmera');
  await treffen(page, f, abw, 'wald', 'wastein_vesper', 'S.flags.wmLied===1', 20000);
  if (await ev(page, "goalTeile().side.some(z=>z.z&&z.z.id==='drache')") !== true) abw.push('Nebenziel für Vharn fehlt');
  const J = f.gut ? 1 : 2, st = async (id, soll) => { const s = await ev(page, `waSt('${id}')`); if (s !== soll) abw.push(`${id}: Zustand ${s} statt ${soll}`); };
  await treffen(page, f, abw, 'kessel', 'wa_vesper', 'waSt("vesper")>0'); await st('vesper', J);
  await treffen(page, f, abw, 'stadt', 'bischof', 'waSt("ilvar")>0'); await st('ilvar', f.gut ? 3 : 4);
  await ev(page, `S.flags.kg_kghirsch=${f.gut ? 3 : 4};0`); await ziele(page, abw, 'wa_linnar');
  await treffen(page, f, abw, 'wald', 'wa_linnar', 'waSt("linnar")>0'); await st('linnar', J);
  await treffen(page, f, abw, 'bucht', 'wa_marun', 'waSt("marun")>0'); await st('marun', J);
  await treffen(page, f, abw, 'klamm', 'drache', 'waSt("vharn")>0', 240000); await st('vharn', J);
  if (!await ev(page, "'drachenzahn' in S.gear")) abw.push('Drachenzahn fehlt');
  await ev(page, 'S.tf=10;0'); await ev(page, "(async()=>{S.map='turm';await waAelis(1)})();0"); await sleep(200); if (await bis(page, 'waSt("aelis")>0&&' + ruhig, 60000) !== 'ok') abw.push('aelis endet nicht'); await st('aelis', J);
  if (f.gut && !f.klar) { // Unter sechs Rissen fehlen die Namen, Vharn kommt trotzdem
    if (await ev(page, 'WA_IDS.filter(id=>waFrei(id)===2).join()') !== 'vharn') abw.push('ohne Risse frei: ' + await ev(page, 'WA_IDS.filter(id=>waFrei(id)===2).join()'));
    await ev(page, "S.riss=['a','b','c','d','e','f'];S.map='wacht';placePlayer(9,10);run(onStep);0"); await sleep(300); if (await bis(page, 'S.flags.wn_linnar===1&&' + ruhig, 20000) !== 'ok') abw.push('Namen kommen nicht');
  }
  if (f.gut && await ev(page, 'WA_IDS.filter(id=>waFrei(id)===2).length') !== 5) abw.push('rufbar: ' + await ev(page, 'WA_IDS.map(id=>waFrei(id)).join()'));
  // Ohne Siegel: Ilvar in der Kathedrale und Odrun in der Klamm; im Neuen Spiel+ Ysmera
  await ev(page, 'S.seal=false;S.ng=1;S.flags.route=1;S.flags.stein=1;S.flags.livGrab=1;S.flags.turmTop=1;0'); await ziele(page, abw, 'wa_odrun wa_ysmera');
  await treffen(page, f, abw, 'klamm', 'wa_odrun', 'waSt("odrun")>0'); await st('odrun', J);
  await ev(page, '__R.vorgabe.unshift([/Die Kette zerbrechen|Break the chain/,0]);0');
  await treffen(page, f, abw, 'dom', 'wa_ilvar', 'waSt("ilvar")===1'); await st('ilvar', 1); if (await ev(page, '!!S.flags.waSchwach') !== !f.gut) abw.push('Schwäche der Kette falsch');
  await treffen(page, f, abw, 'wald', 'wa_ysmera', 'waSt("ysmera")>0'); await st('ysmera', J);
  await ziele(page, abw, '', 'wa_vesper wa_linnar wa_marun wa_odrun wa_ysmera wa_aelis wa_lied drache');
  await ev(page, "S.map='wald';placePlayer(13,6);0"); await sleep(500); await shot(page, f.name + '-hain');
  await ev(page, "S.map='klamm';placePlayer(30,6);0"); await sleep(500); await shot(page, f.name + '-vharn-danach');
  const gear = await ev(page, "['schattenseide','lindenherz','drachenherz','sturmkrone','bergschild','phoenixglut'].filter(k=>k in S.gear).length"); if (gear !== (f.gut ? 0 : 6)) abw.push('Beute: ' + gear);
  await ev(page, "(async()=>{await waHain();await waFinale(true);await waFinale(false);S.flags.wa_ilvar=4;await endeTag('licht');S.flags.wa_ilvar=1;await endeTag('wandel');await endeTag('wahrheit');S.flags.waTestEnde=1})();0"); await sleep(200);
  if (await bis(page, 'S.flags.waTestEnde===1', 90000) !== 'ok') abw.push('Enden hängen');
  await ev(page, 'save();0');
  // Monsterbuch, Tagebuch, Beute, Namen
  const mehr = JSON.parse(await ev(page, "JSON.stringify([...TB.filter(e=>e.k==='waechter').flatMap(e=>[e.n,...e.t]),...Object.values(WA_STEIN).map(x=>x.de),...Object.values(WA_ORT).map(o=>o.ziel),...Object.values(WA_FEIND).flatMap(k=>[...LORE[k],...(EN[k].lines||[]),...(PHASE[k]||[]),...FAEH[k].map(x=>x.n[0])]),...['schattenseide','lindenherz','drachenherz','sturmkrone','bergschild','phoenixglut'].map(k=>EQ[k].n)].map(t=>gT(t)))"));
  if (f.lang === 'en') for (const t of mehr) if (deutsch(t)) deutschReste.set(t, f.name);
  for (const id of JSON.parse(await ev(page, 'JSON.stringify(Object.values(WA_FEIND))'))) { const h = String(await ev(page, `trHtml(String(mbHinten('${id}')))`)).replace(/<[^>]*>/g, ' '); if (f.lang === 'en' && deutsch(h)) deutschReste.set('Buch ' + id + ': ' + h.slice(0, 200), f.name); }
  const alle = await texte(page, f);
  if (alle.some(t => /\{[^}]*\|/.test(t))) abw.push('offene Klammern im Text');
  if (f.fem && alle.some(t => /\bKael\b/.test(t))) abw.push('Kael statt Kaela: ' + alle.find(t => /\bKael\b/.test(t)));
  ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Rufen im Kampf über das echte Menü: fünf Runden, Ultimate, Rückkehr der Helden; einmal pro Kampf
async function rufen(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [];
  await ev(page, KAP(3, 24)); await ev(page, "S.riss=['a','b','c','d','e','f','g'];S.flags.wmLied=1;for(const id of WA_IDS){S.flags['wa_'+id]=1;S.flags['wn_'+id]=1}S.map='wald';placePlayer(13,10);__R.texts.clear();0");
  for (const id of f.ids) {
    await ev(page, heil); await ev(page, "EN.waTest={...EN.golem,hp:60000,atk:14,mag:14,lvS:0};(async()=>{await battle(['waTest'],{boss:1})})();0");
    const menue = '!!B&&!!UI.querySelector(".menu.cmd")';
    for (let t = 0; t < 400 && !await ev(page, menue); t++) { await ev(page, '__bot()'); await sleep(60); }
    const ruf = `(()=>{const b=[...UI.querySelectorAll('.menu.cmd button')].find(b=>b.textContent.includes('✧'));if(!b)return 0;const r=b.getBoundingClientRect();window.__rand=r.bottom>innerHeight+1||r.right>innerWidth+1;b.click();return 1})()`;
    if (id === f.ids[0]) await shot(page, f.name + '-menue');
    const lp = await ev(page, "S.party.map(m=>m.hp).join()"), zahl = await ev(page, "S.party.length");
    if (!await ev(page, ruf)) { abw.push(id + ': kein Rufen im Menü'); break; }
    if (await ev(page, '__rand')) abw.push('Rufen ragt aus dem Bild');
    await sleep(300); if (id === f.ids[0]) await shot(page, f.name + '-wahl');
    if (!await ev(page, `(()=>{const b=[...[...UI.querySelectorAll('.menu')].pop().querySelectorAll('button')].find(b=>b.textContent.includes(gT(WA['${id}'].n[0]))||b.textContent.includes(WA['${id}'].n[1]));if(!b)return 0;b.click();return 1})()`)) { abw.push(id + ' fehlt in der Auswahl'); break; }
    if (!await warteAuf(page, `!!B&&!!B.wa`, 20000)) { abw.push(id + ' kommt nicht'); break; }
    for (let t = 0; t < 200 && !await ev(page, menue); t++) { await ev(page, '__bot()'); await sleep(60); } await shot(page, `${f.name}-${id}`);
    let wieder = 0; const t0 = Date.now();
    while (Date.now() - t0 < 120000 && await ev(page, '!!B&&!!B.wa')) { if (await ev(page, menue) && await ev(page, "[...UI.querySelectorAll('.menu.cmd button')].some(b=>b.textContent.includes('✧'))")) wieder = 1; await ev(page, '__bot()'); await sleep(40); }
    if (await ev(page, '!!B&&!!B.wa')) { abw.push(id + ' geht nicht'); break; }
    if (wieder) abw.push(id + ': zweites Rufen angeboten');
    if (await ev(page, 'S.party.length') !== zahl) abw.push(id + ': Helden fehlen');
    if (await ev(page, 'S.party.map(m=>m.hp).join()') !== lp && await ev(page, '!!B')) log(id, 'LP', lp, await ev(page, 'S.party.map(m=>m.hp).join()'));
    await ev(page, 'if(B)for(const e of B.en)e.hp=1;0'); if (await bis(page, ruhig, 60000) !== 'ok') { abw.push(id + ': Kampf endet nicht'); break; }
  }
  const alle = await texte(page, f); ergebnisse.push({ name: f.name, abw, texte: alle }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const AUFG = [
  ['schonen-de', () => reise({ name: 'schonen-de', lang: 'de', gut: 1, bilder: 1 })],
  ['nehmen-en-kaela', () => reise({ name: 'nehmen-en-kaela', lang: 'en', fem: 1, klar: 1, handy: 1, bilder: 1 })],
  ['schonen-en-jannik', () => reise({ name: 'schonen-en-jannik', lang: 'en', gut: 1, klar: 1, jannik: 1 })],
  ['rufen-de-handy', () => rufen({ name: 'rufen-de-handy', lang: 'de', handy: 1, ids: ['vesper', 'ilvar', 'linnar', 'aelis'] })],
  ['rufen-en', () => rufen({ name: 'rufen-en', lang: 'en', ids: ['odrun', 'marun', 'vharn', 'ysmera'] })],
].filter(([n]) => !nur || nur.includes(n));
const par = Number(ARG.parallel || 3);
const q = [...AUFG];
await Promise.all(Array.from({ length: par }, async () => { while (q.length) { const [n, fn] = q.shift(); try { await fn(); } catch (e) { ergebnisse.push({ name: n, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', n, e.message); } } }));
let md = '# Wächter-Test\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n<details><summary>Texte</summary>\n\n${e.texte.map(t => '- ' + t).join('\n')}\n</details>\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md);
console.log(md.slice(0, 6000));
await browser.close(); server.close();
