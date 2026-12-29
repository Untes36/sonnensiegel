// Test für das Domviertel (js/domviertel.js, js/domviertelbild.js): Durchgang in Aurenhall, Pilger, „Ein Zettel für später“, Folgen nach dem Siegelfall, Abspann
// Aufruf (im Ordner tests):  node domviertel-test.mjs   (--bild macht Bilder, --nur=behalten-de, --sichtbar)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis', 'domviertel'); fs.mkdirSync(OUT, { recursive: true });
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
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: ARG.bild ? 2 : 1, serviceWorkers: 'block' });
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
const NAMEN = ['Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia', 'Ragna', 'Asche', 'Wulfhart', 'Grau', 'Severus', 'Cassian', 'Roderich', 'Walburga', 'Rudger', 'Albrecht', 'Hagen', 'Ingo', 'Ulf', 'Dorte', 'Trine', 'Kuno', 'Jule', 'Wendel', 'Grit', 'Hannes', 'Gernot', 'Till', 'Aurelian', 'Serana', 'Ivette', 'Livia', 'Tomek', 'Mila', 'Hanne', 'Tobi', 'Linhart', 'Jorin', 'Rieke', 'Gottlieb', 'Lotte', 'Bertram', 'Grete', 'Hilde', 'Harm', 'Wenzel', 'Korbin', 'Mara', 'Morgensang', 'Ansgar', 'Theda', 'Oda', 'Isaura', 'Morgenstein', 'Philippa', 'Lindenfels', 'Rabenau', 'Rosenau', 'Goldacker', 'Hohenlicht', 'Leopold', 'Konstanze', 'Ottmar', 'Leberecht', 'Florin', 'Burga', 'Rautgard', 'Bertha', 'Alois', 'Eusebius', 'Adelheid', 'Ferdinand', 'Momme', 'Marga', 'Ambros', 'Swantje', 'Adelgund', 'Hieronymus', 'Minna', 'Hedwig', 'Tilo', 'Marlis', 'Enna', 'Irmi', 'Wendelin', 'Emmeline', 'Jakob', 'Mechthild', 'Kunigunde', 'Lukas', 'Ursel', 'Tilman', 'Apollonia', 'Prior'];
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
const wahl = a => `__R.vorgabe=${JSON.stringify(a)}.map(([r,i])=>[new RegExp(r),i]);0`;
// Stand in Kapitel 3 mit Siegel (weg: nach dem Siegelfall auf dem Weg nach Aurenhall), Kael steht in der Stadt
const STAND = f => `(()=>{const f=S.flags;Object.assign(f,{intro:1,wolf:1,feld:1,dorf:1,wacht:1,jost:1,f1:1,f2:1,f3:1,hirte:1,rHirte:1,wauftrag:1,bericht:1,bericht1:1,bericht3:1,kessel:1,hauke:1,gunnar:1,bertold:1,wald:1,stadt:1,bucht:1,nacht1:1,riss22:1,ttDone:1,ttInit:1,planTipp:1,tarek1:1,tarek2:1,hexe:1,ch3:1,archiv:1,koloss:1,bund:'',thron:1,rgKlopf:1});
  S.chap=3;S.seal=true;if(${!!f.weg}){Object.assign(f,{klamm:1,stein:1,endB:1,auEnde:1,au:7,auW:'o',route:1,livHinweis:1,vaterWahr:1,k6:7,k6End:1,k6Tobi:2,huegelkoenig:1,wulfhart:1,wulfhartW:1,stadtR:1,k7:6,k7End:1,k7Kinder:1,livGrab:1,turmTop:1});for(const k of K6_ORT)f["k6n_"+k]=1;S.chap=4;S.seal=false}
  S.lager={da:{},tro:{},g:{}};
  for(const id of ${f.weg ? "['lyra','cassian','tarek']" : "['brann','cassian']"})if(!has(id)&&S.party.length<5)S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=${f.weg ? 40 : 15};const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}
  S.map='stadt';placePlayer(4,6);S.dir=0;S.clk=20;save();return 0})()`;
async function start(f) {
  log('Start', f.name); const { ctx, page } = await seite(f), abw = [];
  await ev(page, '__R.texts.clear();0'); await ev(page, STAND(f)); await ev(page, wahl([]));
  return { ctx, page, abw };
}
async function ende(f, { ctx, page, abw }) { const t = await texte(page, f); ergebnisse.push({ name: f.name, abw, texte: t }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close(); return t; }
const flag = (page, k) => ev(page, `S.flags.${k}`);
const pruefe = (T, abw, soll) => { for (const [r, da] of soll) if (r.test(T) !== !!da) abw.push(`${r} ${da ? 'fehlt' : 'zu viel'}`); };

const frei = async (page, ms = 60000) => warteAuf(page, `${ruhig}||(__bot(),false)`, ms);
// Eine Figur ansprechen, wie es das Spiel tut, und alles weiterdrücken
async function rede(s, id, w = []) {
  const { page, abw } = s; await ev(page, wahl(w));
  if (!await ev(page, `ents().some(e=>e.id==='${id}')`)) { abw.push(`${id} fehlt auf ${await ev(page, 'S.map')}`); return; }
  await ev(page, `run(ents().find(e=>e.id==='${id}').talk);0`); await sleep(150);
  if (!await frei(page)) abw.push(`${id}: Gespräch endet nicht`);
}
const geh = async (page, m, x, y) => { await ev(page, `run(()=>go('${m}',${x},${y}));0`); await sleep(150); await frei(page); };
const bild = async (s, f, n) => { if (ARG.bild) { await sleep(2600); await shot(s.page, `${f.name}-${n}`); } };
const ziel = (page, k) => ev(page, `(()=>{const x=goalTeile().side.find(x=>x.k==='${k}');return x?(__R.texts.add(gT(x.t)),x.z?x.z.map+':'+(x.z.id||''):'ohne'):''})()`);
const soll = (abw, was, ist, s) => { if (String(ist) !== String(s)) abw.push(`${was}: ${ist} statt ${s}`); };
// Die Aufgabe von Anfang bis Ende. f.boese: Zettel abgeben, f.weg: erst nach dem Siegelfall ins Viertel, f.iv: Ivette hat das Heimweh vorher freigelassen
const PF = [['aufgemalt|malt man|draw that|Pfiff|whistle go', 1]];
async function ganz(f) {
  const s = await start(f), { page, abw } = s, w = f.weg, Z = () => ziel(page, 'dvz');
  if (f.fem) await ev(page, "S.fem=1;S.party[0].n='Kaela';0");
  if (f.iv) await ev(page, 'S.flags.gw_ivette=1;0');
  // Zu Fuß durch den Durchgang
  await geh(page, 'stadt', 5, 5); await sleep(ARG.bild ? 5000 : 0); await bild(s, f, '01-durchgang');
  await page.keyboard.down('ArrowUp'); if (!await warteAuf(page, "S.map==='domviertel'", 8000)) abw.push('Durchgang führt nicht hinein'); await page.keyboard.up('ArrowUp'); await sleep(200); await frei(page);
  soll(abw, 'dv', await flag(page, 'dv'), 1); await sleep(ARG.bild ? 4000 : 0); await bild(s, f, '02-unten'); await geh(page, 'domviertel', 13, 7); await bild(s, f, '03-werkstatt'); await geh(page, 'domviertel', 8, 14); await bild(s, f, '04-garten'); await geh(page, 'domviertel', 20, 8); await bild(s, f, '05-pilger');
  const alle = ['dvwerk', 'dvkunigunde', 'dvkunigunde', 'dvfahne1', 'dvfahne2', 'dvt1', 'dvs1', 'dvt2', 'dvs2', 'dvbaum1', 'dvbaum2', 'dvuhr', 'dvmechthild', 'dvmechthild', 'dvlukas', 'dvlukas', 'dvursel', 'dvursel', 'dvtilman', 'dvtilman', 'dvgans', 'dvl9_6'];
  if (!w) {
    for (const id of [...alle, 'dvwache1', 'dvwache1', 'dvwache2', 'dvwache2', 'dvjakob', 'dvjakob', 'dvemmeline', 'dvemmeline', 'dvschacht']) await rede(s, id);
    soll(abw, 'Emmeline zu früh', await flag(page, 'dvQ'), undefined);
    await rede(s, 'dvapollonia', [['Gans|goose', 1]]); soll(abw, 'Gans', await flag(page, 'dvGans'), undefined); await rede(s, 'dvapollonia', [['Gans|goose', 0]]); await rede(s, 'dvapollonia'); soll(abw, 'Gans gesegnet', await flag(page, 'dvGans'), 1);
    await ev(page, 'S.gold=8;0'); await rede(s, 'dvkerzen1', [['Kerze|candle', 0]]); await rede(s, 'dvkerzen2', [['Kerze|candle', 0]]); soll(abw, 'Kerzengold', await ev(page, 'S.gold'), 3);
    // Bei Nacht ist der Garten leer, auf der Bank wird es Morgen
    await ev(page, 'S.clk=S.clk-S.clk%DAYN+280;0'); await sleep(300); soll(abw, 'nachts im Garten', await ev(page, "ents().filter(e=>/dvwendelin|dvemmeline|dvjakob/.test(e.id)).length"), 0); soll(abw, 'Ziel nachts', await Z(), 'domviertel:dvbank'); await rede(s, 'dvmechthild'); await geh(page, 'domviertel', 8, 14); await bild(s, f, '06-nacht');
    await rede(s, 'dvbank', [['Bank|bench', 1]]); soll(abw, 'aufgestanden', await ev(page, 'isNight()'), true); await rede(s, 'dvbank', [['Bank|bench', 0]]); soll(abw, 'Morgen', await ev(page, 'isNight()'), false);
    soll(abw, 'Ziel', await Z(), 'domviertel:dvwendelin'); await rede(s, 'dvwendelin', PF); soll(abw, 'dvQ', await flag(page, 'dvQ'), 1); await rede(s, 'dvwendelin');
    soll(abw, 'Ziel Emmeline', await Z(), 'domviertel:dvemmeline'); await rede(s, 'dvemmeline'); soll(abw, 'dvQ 2', await flag(page, 'dvQ'), 2); soll(abw, 'Ziel zurück', await Z(), 'domviertel:dvwendelin');
    await ev(page, 'window.__g=S.gold;window.__r=ruf("ruf_orden");0'); await rede(s, 'dvwendelin', [['Was tut Kael|What does Kael', f.boese ? 1 : 0]]);
    soll(abw, 'dvZettel', await flag(page, 'dvZettel'), f.boese ? 2 : 1); soll(abw, 'Gold', await ev(page, 'S.gold-__g'), f.boese ? 500 : 0); soll(abw, 'Ruf', await ev(page, 'ruf("ruf_orden")-__r'), f.boese ? 1 : 0);
    await rede(s, 'dvwendelin'); soll(abw, 'Siegel zu früh', await ev(page, 'dvNeu()'), false); soll(abw, 'Ziel danach', await Z(), f.boese ? '' : 'domviertel:dvbank');
    await rede(s, 'dvbank', [['Bank|bench', 0]]); soll(abw, 'Siegel', await ev(page, "dvNeu()+','+ents().find(e=>e.id==='dvwendelin').look"), 'true,dvwendelin2'); soll(abw, 'Ziel morgens', await Z(), f.boese ? '' : 'domviertel:dvwendelin');
    for (let i = 0; i < 4; i++) await rede(s, 'dvwendelin'); soll(abw, 'dvMorgen', await flag(page, 'dvMorgen'), 1); soll(abw, 'Ziel weg', await Z(), ''); await geh(page, 'domviertel', 8, 14); await bild(s, f, '07-danach');
    // Dieselbe Welt nach dem Siegelfall
    await ev(page, "S.seal=false;S.chap=4;Object.assign(S.flags,{route:1,endB:1,stadtR:1,auEnde:1,au:7,auW:'o',k6End:1,k6:7,k7End:1,k7:6,livGrab:1,turmTop:1});0"); await geh(page, 'domviertel', 13, 14);
  }
  soll(abw, 'dvW', await flag(page, 'dvW'), 1); soll(abw, 'Garten leer', await ev(page, "ents().filter(e=>/dvwendelin|dvemmeline|dvjakob|dvwache/.test(e.id)).length"), 0);
  soll(abw, 'Ziel Schacht', await Z(), 'domviertel:dvschacht'); await geh(page, 'domviertel', 7, 15); await bild(s, f, '08-schacht');
  if (w) { await rede(s, 'dvbank'); soll(abw, 'Zettel zu früh', await flag(page, 'dvSuch'), undefined); await rede(s, 'dvschacht'); await rede(s, 'dvschacht'); soll(abw, 'Ziel Bank', await Z(), 'domviertel:dvbank'); await rede(s, 'dvbank'); soll(abw, 'gefunden', await flag(page, 'dvSuch'), 2); await rede(s, 'dvbank'); soll(abw, 'Ziel Zettel', await Z(), 'domviertel:dvschacht'); }
  for (let i = 0; i < 3; i++) await rede(s, 'dvschacht', [...PF, ['anlegen|equip', 0]]);
  soll(abw, 'dvSpaet', await flag(page, 'dvSpaet'), 1); soll(abw, 'dvZettel später', await flag(page, 'dvZettel'), f.boese ? 2 : w ? 3 : 1); soll(abw, 'Pfeife', await ev(page, 'S.gear.dvpfeife!==undefined'), !f.boese); soll(abw, 'Ziele übrig', await Z(), '');
  for (const id of [...alle, 'dvapollonia', 'dvbank']) await rede(s, id); await rede(s, 'dvkerzen1', [['Kerze|candle', 0]]); await rede(s, 'dvkerzen1'); soll(abw, 'Kerzen', await flag(page, 'dvKerzeW'), 1);
  await geh(page, 'domviertel', 20, 12); await bild(s, f, '09-pilger-spaeter'); await geh(page, 'domviertel', 13, 7); await bild(s, f, '10-werkstatt-spaeter');
  // Zu Fuß wieder hinaus
  await geh(page, 'domviertel', 13, 15); await page.keyboard.down('ArrowDown'); if (!await warteAuf(page, "S.map==='stadt'", 6000)) abw.push('kein Weg hinaus'); await page.keyboard.up('ArrowDown'); await sleep(200); await frei(page);
  soll(abw, 'Tafeln', await ev(page, `absTafeln('urteil').filter(t=>t.n==='Drei Töne').length+','+absTafeln('licht').filter(t=>t.n==='Drei Töne').length`), '1,0');
  await ev(page, "for(const e of TB)if(/^dv/.test(e.k)){__R.texts.add(gT(e.n));__R.texts.add(gT(e.t[0]));if(e.r)__R.texts.add(gT(e.r))}for(const k in DV_ABS)__R.texts.add(gT(DV_ABS[k].t[0]));for(const k in SZ)if(/^dv[A-Z]/.test(k))for(const z of SZ[k]){__R.texts.add(gT(z[1]));z[0]&&z[0]!=='K'&&__R.texts.add(gT(z[0]))}for(const t of[EQ.dvpfeife.n,'Der Weg zum Domviertel ist heute zu.','Ein Zettel für später: Das Domviertel ist gerade geschlossen.','Siegelwerkstatt','Domviertel','Bis es hell wird','Aufstehen','Weitergehen','Anzünden','Segnen','Lieber nicht'])__R.texts.add(gT(t));0");
  await ende(f, s);
}
// Wann der Durchgang offen ist, ob man überall hinkommt und wieder hinaus
async function tor(f) {
  const s = await start(f), { page, abw } = s;
  for (const [n, code, zu] of [['Kapitel 1', 'S.chap=1;delete S.flags.hirte', false], ['Aufstand', "S.chap=3;S.flags.hirte=1;S.flags.au=3;S.flags.auW='o'", true], ['danach', 'S.flags.au=7;S.flags.auEnde=1', false]])
    for (const x of [5, 6]) { await ev(page, code + ';0'); soll(abw, n, await ev(page, 'dvZu()'), zu); await ev(page, `S.map='stadt';placePlayer(${x},0);run(onStep);0`); await sleep(1000); await frei(page); soll(abw, n + ' Karte', await ev(page, 'S.map'), zu ? 'stadt' : 'domviertel'); if (zu) { await rede(s, 'dvtorwache'); await rede(s, 'dvtor'); await bild(s, f, 'aufstand'); } }
  const erreicht = `(m,x,y)=>{S.map=m;placePlayer(x,y);const E=ents(),zu=new Set(E.map(e=>e.x+','+e.y)),M=MAPS[m],Q=[[x,y]],D=new Set([x+','+y]),R=[];while(Q.length){const[a,b]=Q.shift();for(const[i,j]of[[0,1],[1,0],[0,-1],[-1,0]]){const u=a+i,v=b+j,k=u+','+v;if(D.has(k)||!M.rows[v]||!M.rows[v][u]||SOLID.has(M.rows[v][u])||zu.has(k))continue;D.add(k);if(!M.exits.some(e=>e.x===u&&e.y===v))Q.push([u,v])}}
    if(zu.has(x+','+y))R.push(m+': Eingang belegt');const nah=e=>[[0,1],[1,0],[0,-1],[-1,0]].some(([i,j])=>D.has((e.x+i)+','+(e.y+j)));for(const e of E)if(/^dv/.test(e.id)&&!/_\\d+$/.test(e.id)&&!nah(e)&&!E.some(o=>o.id.startsWith(e.id+'_')&&nah(o)))R.push(m+': '+e.id+' nicht erreichbar');
    for(const e of E)if(m==='stadt'&&e.y<3&&e.x>4&&e.x<9)R.push(m+': '+e.id+' steht im Durchgang');for(const e of M.exits)if(!D.has(e.x+','+e.y))R.push(m+': Ausgang '+e.x+','+e.y);for(const e of M.exits)if(SOLID.has(MAPS[e.to].rows[e.ty][e.tx]))R.push(m+': Ziel fest '+e.to);return R}`;
  for (const z of ['S.clk=20', 'S.clk=280', 'S.flags.dvZettel=1;S.flags.dvTag=0;S.clk=420', 'S.flags.route=1;S.seal=false', 'S.flags.dvSpaet=1'])
    for (const [m, x, y] of [['domviertel', 13, 16], ['domviertel', 14, 16], ['stadt', 5, 1], ['stadt', 6, 1]])
      for (const r of JSON.parse(await ev(page, `${z};JSON.stringify((${erreicht})('${m}',${x},${y}))`))) if (m !== 'stadt' || /Ausgang [2356],0|belegt|dvtor|Durchgang/.test(r)) abw.push(z + ' ' + r);
  await ende(f, s);
}
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
const q = [[ganz, { name: 'behalten-de', lang: 'de' }], [ganz, { name: 'abgeben-en-kaela', lang: 'en', fem: 1, boese: 1 }], [ganz, { name: 'ivette-de', lang: 'de', iv: 1 }], [ganz, { name: 'weg-en', lang: 'en', weg: 1 }], [tor, { name: 'tor-de', lang: 'de' }],
].filter(([, f]) => !nur || nur.includes(f.name));
await Promise.all(Array.from({ length: Number(ARG.parallel || 3) }, async () => { while (q.length) { const [fn, f] = q.shift(); try { await fn(f); } catch (e) { ergebnisse.push({ name: f.name, abw: ['Absturz: ' + String(e.stack || e).slice(0, 400)], texte: [] }); log('Absturz', f.name, e.message); } } }));
let md = '# Test „Das Domviertel“\n\n';
for (const e of ergebnisse) md += `## ${e.name}: ${e.abw.length ? 'FEHLER' : 'ok'}\n${e.abw.map(a => '- ' + a).join('\n')}\n\n`;
md += `## JS-Fehler (${fehler.length})\n${fehler.map(x => '- ' + x).join('\n')}\n\n## Deutsch im englischen Spiel (${deutschReste.size})\n${[...deutschReste].map(([t, n]) => `- [${n}] ${t}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'bericht.md'), md + ergebnisse.map(e => `\n### Texte ${e.name}\n${e.texte.map(t => '- ' + t).join('\n')}\n`).join(''));
console.log(md.slice(0, 6000));
await browser.close(); server.close();
process.exitCode = fehler.length || deutschReste.size || ergebnisse.some(e => e.abw.length) ? 1 : 0;
