// Test für Dialoge je nach Fraktion (js/bundrede.js)
// Aufruf (im Ordner tests):  node bundrede-test.mjs


import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis'); fs.mkdirSync(OUT, { recursive: true });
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

const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|noch|schon|wenn|auch|nach|sich|sind|haben|wird|kann|doch|nur|hier|jetzt|mehr|wie|dein|mein|kein)\b/;
const NAMEN = ['Nyra', 'Emmerich', 'Gesa', 'Cassian', 'Serana', 'Lind', 'Livia', 'Kael', 'Kaela', 'Lyra', 'Brann', 'Tarek', 'Magnus', 'Weidenau', 'Aurenhall', 'Kessel', 'Mira', 'Nox', 'Benedikt', 'Hedda', 'Imperia'];
const deutsch = s => { let t = s; for (const n of NAMEN) t = t.split(n).join(''); return DE.test(t); };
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
  // Tarek benutzt im Test seine Techniken reihum, damit jede einmal läuft
  await ev(page, `(()=>{const alt=autoCmd;let i=0;autoCmd=m=>{if(m.id==='tarek'){const k=['klingenstoss','siegelbruch','knappenschild','kesselschwur'][i++%4];window.__tk=(window.__tk||{});window.__tk[k]=(window.__tk[k]||0)+1;if(m.mp<SK[k].mp)m.mp=SK[k].mp;return{type:'sk',k,t:SK[k].t==='ally'?alivePa()[0]:aliveEn()[0]}}return alt(m)}})();0`);
  return { ctx, page };
}
const frei = "mode==='walk'&&!stack.length&&!busy&&!B";
// Eine Figur ansprechen und alles spielen lassen, bis wieder Ruhe ist
async function rede(page, map, id, vorgabe = []) {
  const da = await ev(page, `(()=>{S.map=${JSON.stringify(map)};GPc=null;const e=ents().find(e=>e.id===${JSON.stringify(id)});if(!e)return false;__R.vorgabe=${JSON.stringify(vorgabe)};run(()=>e.talk());return true})()`);
  if (!da) return false;
  const t0 = Date.now(); let ruhig = 0;
  while (Date.now() - t0 < 180000) {
    if (await ev(page, frei).catch(() => false)) { if (++ruhig >= 4) break; await sleep(80); continue; }
    ruhig = 0; const r = await ev(page, '__bot()').catch(() => 'fehler'); await sleep(r === 'warten' ? 60 : 25);
  }
  return true;
}
const start = (f, chap = 3) => `(()=>{Object.assign(S.flags,{intro:1,wolf:1,dorf:1,wacht:1,jost:1,hirte:1,bericht:1,kessel:1,stadt:1,benedikt:1,hedda:1,kreisHilfe:1,kdaem:1,nyra:1,ttDone:1,ruf_orden:1,ruf_kreis:2,kontakt_daemmerung:2,${f}});
  S.chap=${chap};S.seal=true;S.gold=800;S.items.trank=20;for(const id of ['wolf','cassian','lyra'])if(!has(id))S.party.push(mkMember(id,1));
  for(const m of S.party){m.lv=20;const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}save();return 1})()`;
const FQ3 = "fq_o1:3,fq_o2:3,fq_o3:3,fq_k1:3,fq_k2:3,fq_k3:3,fq_d1:3,fq_d2:3,fq_d3:3";
const stand = page => ev(page, "JSON.stringify({bund:S.flags.bund===undefined?null:S.flags.bund,zeile:bundZeile(S),party:S.party.map(m=>m.id),away:Object.keys(S.away||{}),k:S.party[0].eq,w:(S.party.find(m=>m.id==='wolf')||{}).eq,sk:skillsOf(S.party[0]),ruf:[ruf('ruf_orden'),ruf('ruf_kreis'),ruf('kontakt_daemmerung')]})").then(JSON.parse);
async function ruhe(page) { let n = 0; const t0 = Date.now(); while (n < 4 && Date.now() - t0 < 120000) { if (await ev(page, frei).catch(() => false)) n++; else { n = 0; await ev(page, '__bot()').catch(() => 0); } await sleep(40); } }
// Kampf mit festgelegten Techniken; prüft Wirkung im Kampf selbst
async function kampf(page, liste, gegner, bild) {
  await ev(page, `(()=>{window.__log=[];window.__alt=window.__alt||chooseCmd;let i=0;const L=${JSON.stringify(liste)};
    chooseCmd=async m=>{if(m.id!=='kael')return{type:'def'};const k=L[i++%L.length];m.mp=99;m.hp=Math.round(m.st.mhp*.6);__log.push('nutzt '+k);return{type:'sk',k,t:SK[k].t==='ally'?m:aliveEn()[0]}};
    if(!window.__h){window.__h=hurt;hurt=function(t,d,e,o){const r0=t.rindeP||0,hp=t.hp,q=__h(t,d,e,o);if(!e&&r0>(t.rindeP||0))__log.push('rinde fängt ab');if(!e&&d>0&&t.hp===hp&&t.buf&&t.buf.nacht)__log.push('daneben');return q};
      const b=bmsg;bmsg=function(t,ms){if(/Dornen fest/.test(t))__log.push('gefesselt');return b(t,Math.min(ms||0,300))}}
    __R.vorgabe=[];run(()=>battle(${JSON.stringify(gegner)},{noFlee:1}));return 1})();0`);
  await warteAuf(page, '!!B', 20000); let n = 0;
  if (bild) { for (; n < 200; n++) { if (await ev(page, "!!B&&__log.length>1").catch(() => 0)) break; await sleep(60); } await page.screenshot({ path: path.join(OUT, bild) }); }
  const t0 = Date.now(); while (Date.now() - t0 < 60000 && await ev(page, `!!B&&__log.filter(x=>x.startsWith('nutzt')).length<=${liste.length * 2}`).catch(() => false)) await sleep(150);
  await ev(page, "chooseCmd=__alt;if(B)for(const e of B.en)e.hp=Math.min(e.hp,1);0"); await ruhe(page);
  const l = await ev(page, '__log.slice()'); await ev(page, 'chooseCmd=__alt;0'); return l;
}
async function lauf(f, tun) {
  log('Start', f.name); const { ctx, page } = await seite(f); const abw = [], soll = (ok, t) => { if (!ok) abw.push(t); };
  try { await tun(page, soll); } catch (e) { abw.push('Abbruch: ' + e.message.slice(0, 300)); }
  const R = await ev(page, '[...__R.texts]'); if (f.lang === 'en') for (const t of R) if (deutsch(t)) deutschReste.set(t, f.name);
  ergebnisse.push({ name: f.name, ok: !abw.length, abw, texte: R.slice(0, 80) }); log('Ende', f.name, abw.join('; ') || 'ok'); await ctx.close();
}

// Jede Figur mit Fraktionstext einmal ansprechen: ihr Satz muss erscheinen, danach darf nichts hängen bleiben
const alleLeute = (seite, lang, fem) => lauf({ name: `leute-${seite}-${lang}`, lang, fem }, async (page, soll) => {
  const B = { k: "'kreis'", d: "'daemmerung'", n: "''" }[seite];
  await ev(page, start(`fq_o1:3,fq_o2:3,fq_o3:3,fq_k1:3,fq_k2:3,fq_k3:3,fq_d1:3,fq_d2:3,fq_d3:3,bund:${B},titel_kreis:1,titel_daemmerung:1,ausr_kreis_kael:1,ausr_kreis_wolf:1,ausr_daemmerung_kael:1,ausr_daemmerung_wolf:1,hauke:1,gunnar:1,bertold:1,hexe:1,wald:1,bericht3:1,gift1:1,gift2:1,archiv:1,archivar:1,oda:1,bischof:1,ute:1,gesa:1,wsold:1,wauftrag:1,wsignal:1,minenwyrm:1,nacht1:1`, 3));
  await ev(page, "S.clk=210;for(const m in SIEDLER)S.flags['bes_'+m]=1;if(brSeite()!=='k')S.party=S.party.filter(m=>m.id!=='cassian');0");
  const L = await ev(page, "Object.keys(BR).flatMap(m=>Object.keys(BR[m]).filter(i=>BR[m][i][brSeite()]).map(i=>[m,i]))"); let n = 0;
  for (const [m, i] of L) {
    const da = await rede(page, m, i, [['Zum Orden zurückkehren|Return to the Order', 1]]); if (!da) { soll(false, `${m}/${i} steht nicht da`); continue; } n++;
    if (await ev(page, 'brSeite()') !== seite) { soll(false, `${m}/${i}: Seite gewechselt`); await ev(page, `S.flags.bund=${B};0`); }
    soll(await ev(page, `(()=>{const t=gT(BR[${JSON.stringify(m)}][${JSON.stringify(i)}]['${seite}'][0][0]);return [...__R.texts].some(x=>x.includes(t))})()`), `${m}/${i}: Satz fehlt`);
  }
  // Kaels eigene Sätze und die Gefährten am Feuer. Beginnt beim ersten Rasten ein Gefährtenkapitel (Ivette), muss der Satz beim nächsten kommen
  await ev(page, "(()=>{const b=brSeite();run(async()=>{for(const t in BR_SATZ)if(BR_SATZ[t][b])await say('Kael',t);for(const id in BR_FEUER){S.party=[S.party[0],mkMember(id,1)];await campTalk();if(BR_FEUER[id][b]&&!(S.br||{})['feuer_'+id+'_'+b])await campTalk()}});return 1})()"); await ruhe(page);
  soll(await ev(page, "(()=>{const b=brSeite(),T=[...__R.texts];return Object.values(BR_SATZ).every(e=>!e[b]||T.some(x=>x.includes(gT(e[b][0]))))&&Object.values(BR_FEUER).every(e=>!e[b]||T.some(x=>x.includes(gT(e[b][0][0]))))})()"), 'Kaels Sätze oder Lagerfeuer fehlen');
  await ev(page, `run(async()=>{window.__k=await battle(['kultist','schatten'],{intro:BR_KULT,noFlee:1})});0`); if (seite !== 'd') await warteAuf(page, '!!B', 6000); else await sleep(1500);
  soll(await ev(page, '!!B') === (seite !== 'd'), 'Kultisten verhalten sich falsch');
  log(seite, lang, n + ' Leute');
});
const alle = {
  k: () => alleLeute('k', 'en', 1), d: () => alleLeute('d', 'en', 1), n: () => alleLeute('n', 'en', 1), kde: () => alleLeute('k', 'de', 1),
  // Im Orden bleibt alles beim Alten; in Kapitel 4 reden nur noch die passenden Figuren über die Fraktion
  rest: () => lauf({ name: 'rest', lang: 'de', fem: 1 }, async (page, soll) => {
    await ev(page, start('gesa:1', 3)); await rede(page, 'burg', 'wache');
    soll(await ev(page, "[...__R.texts].some(x=>x.includes('Nebelwald gesäubert'))"), 'Orden: normaler Satz fehlt');
    await ev(page, "S.flags.bund='kreis';S.flags.route=1;S.flags.endB=1;S.seal=false;0"); await rede(page, 'burg', 'wache');
    soll(!await ev(page, "[...__R.texts].some(x=>x.includes('durchsuchen'))"), 'Kapitel 4: Wache redet falsch');
    await rede(page, 'dorf', 'gesa'); soll(await ev(page, "[...__R.texts].some(x=>x.includes('unser Zeichen'))"), 'Kapitel 4: Gesa schweigt');
  }),
  // Echter alter Spielstand
  alt: () => lauf({ name: 'alt', lang: 'de', fem: 1 }, async (page, soll) => {
    const st = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
    await ev(page, `(()=>{let o=${st};if(o.state)o=o.state;S=fixState(o);S.fem=1;S.flags.bund='kreis';S.flags.titel_kreis=1;delete S.br;mode='walk';return 1})()`); await ruhe(page);
    soll(await rede(page, 'stadt', 'markt'), 'Marktfrau fehlt');
    soll(await ev(page, "[...__R.texts].some(x=>x.includes('Vom Baum meiner Großmutter'))&&S.br.markt_k===1&&fixState(JSON.parse(JSON.stringify(S))).br.markt_k===1"), 'alter Stand: Satz fehlt oder wird nicht gespeichert');
  }),
};
const nur = ARG.nur ? String(ARG.nur).split(',') : null;
await Promise.all(Object.entries(alle).filter(([n]) => !nur || nur.includes(n)).map(([, f]) => f()));
const md = ['# Test: Dialoge je nach Fraktion', ''];
for (const e of ergebnisse) { md.push(`## ${e.ok ? '✓' : '✗'} ${e.name}`); for (const a of e.abw) md.push(`- ${a}`); md.push(''); }
md.push('## JavaScript-Fehler', ...(fehler.length ? fehler.map(x => `- ${x}`) : ['Keine.']), '', '## Deutsche Reste im Englischen', ...(deutschReste.size ? [...deutschReste].map(([t, n]) => `- (${n}) ${t}`) : ['Keine.']));
fs.writeFileSync(path.join(OUT, 'bundrede-bericht.md'), md.join('\n')); console.log(md.join('\n'));
await browser.close(); server.close();
process.exit(ergebnisse.every(e => e.ok) && !fehler.length ? 0 : 1);
