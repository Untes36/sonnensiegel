// Test für die Zurufe im Kampf (js/zurufe.js): jeder Anlass, Lautstärke der Zweifel, Kaels Antwort, Flucht, Schalter, Übersetzung
// Aufruf (im Ordner tests):  node zurufe-test.mjs   (etwa eine Minute; BILDER=/ordner legt Bilder ab)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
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
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };



async function lauf(lang, name, geraet, teil) {
  const da = `${name}/${lang}`, fehler = [], ctx = await browser.newContext({ ...geraet, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { if (localStorage.getItem('sonnensiegel-opt')) return; localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, fast: 2, mus: 0, sfx: 0, vib: 0, kh: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms), taste = async k => { await page.keyboard.press(k); await w(200); };
  const bild = async n => { if (process.env.BILDER) await page.screenshot({ path: path.join(process.env.BILDER, `${name}-${lang}-${n}.png`) }); };
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await w(500); await taste('ArrowDown'); await taste('Enter'); await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));

  await ev("achCheck=()=>0;window.__zug=enemyTurn;window.__still=0;{const alt=enemyTurn;enemyTurn=async e=>window.__still?undefined:alt(e)}0");
  // Beginnt einen Kampf; der Zufall ist auf den kleinsten Wert gestellt, damit jeder Anlass zählt
  const kampf = async (ids, { party = 'kael,lyra,brann,cassian', chap = 1, seal = true, map = 'feld', extra = '', o = '{}' } = {}) => {
    await ev(`stack.length=0;UI.innerHTML='';B=null;zuEnde();S=newState();S.flags.wolf=1;S.chap=${chap};S.seal=${seal};S.party='${party}'.split(',').map(i=>mkMember(i));for(const m of S.party)m.lv=12;S.map='${map}';placePlayer(10,10);mode='walk';${extra};busy=true;battle(${JSON.stringify(ids)},{safe:1,...${o}}).catch(e=>{if(!String(e).includes('null'))console.error(e.stack)});0`);
    await page.waitForSelector('.cmd'); await ev("zuEnde();B.zu=null;Math.__r=Math.__r||Math.random;0");
  };
  const blase = () => ev("(()=>{const e=document.querySelector('.uw.zu.an');return e?{wer:e.querySelector('b').textContent,text:e.querySelector('p').textContent,id:ZU.r&&ZU.r.id}:null})()");
  const warte = async (ms = 1500) => { const t = Date.now(); while (Date.now() - t < ms) { const b = await blase(); if (b) return b; await w(60); } return null; };
  // Löst einen Anlass aus, bis alle passenden Zeilen einmal dran waren
  const alle = async (art, o = '{}') => ev(`(()=>{const a=[];const p=ZU_ART['${art}'].p;ZU_ART['${art}'].p=99;for(let i=0;i<60;i++){B.zu=null;zuEnde();if(zuRuf('${art}',${o}))a.push(ZU.r.id+':'+ZU.z.map(z=>z[0]).join(''))}ZU_ART['${art}'].p=p;zuEnde();return[...new Set(a)].sort()})()`);

  if (teil === 'anlass') {
  // 0. Alter Spielstand ohne Zurufe: Kampf, Speichern, Laden; Schalter in den Einstellungen
  soll(await ev("S.zu===undefined&&OPT.zu===1"), `${da}: alter Spielstand geladen, Zurufe an`);
  await ev("window.__et=enemyTurn;enemyTurn=async()=>{};busy=true;battle(['schnee','schnee'],{safe:1}).catch(()=>0);0"); await page.waitForSelector('.cmd');
  soll(await ev("zuEnde(),B.zu=null,hurt(B.pa[0],99999,0),!!ZU.r"), `${da}: Zuruf im alten Spielstand`);
  soll(await ev("(()=>{save();const s=loadSave();return !!s&&Object.keys(s.zu||{}).length>0})()"), `${da}: Gehörtes steht im Spielstand`);
  await ev("enemyTurn=window.__et;stack.length=0;UI.innerHTML='';B=null;zuEnde();mode='walk';busy=false;optMenu();0"); await w(200);
  { const i = await ev("[...UI.querySelectorAll('.menu button')].findIndex(b=>b.textContent.includes(tr('Zurufe im Kampf')))"); await page.locator('.menu button').nth(i).click(); await w(200); soll(i >= 0 && await ev('OPT.zu===0'), `${da}: Einstellung schaltet aus`); await page.locator('.menu button').nth(i).click(); await w(150); soll(await ev('OPT.zu===1'), `${da}: und wieder ein`); }

  // 1. Tabelle: Kennungen eindeutig, alles übersetzt, Kaels Antwort nie ohne Anlass davor
  const tab = await ev(`(()=>{const L=Object.values(ZU_RUFE).flat(),ids=L.map(r=>r.id);return{n:L.length,doppelt:ids.filter((x,i)=>ids.indexOf(x)!==i),fremd:L.filter(r=>r.ids.some(i=>!i)).map(r=>r.id),offen:L.flatMap(r=>r.z).filter(z=>!z[2]||tr(z[1])!==(OPT.lang==='en'?z[2]:z[1])).map(z=>z[1])}})()`);
  soll(!tab.doppelt.length && !tab.fremd.length && !tab.offen.length, `${da}: ${tab.n} Zurufe, Kennungen eindeutig, alle übersetzt ${JSON.stringify([tab.doppelt, tab.fremd, tab.offen])}`);
  // Wer kann fliehen?
  const fl = await ev("Object.keys(EN).filter(i=>!EN[i].boss&&zuMensch({id:i,d:EN[i],lk:LK[EN[i].look]})).map(i=>EN[i].tn)");
  if (lang === 'de' && name === 'handy') console.log('  fliehen können:', fl.join(', '));

  await ev('window.__still=1;0');
  // 2. Zweifel werden mit den Kapiteln lauter
  const stufen = [[1, '', 'fL1', 'fB1'], [2, '', 'fL3', 'fB3'], [2, 'S.flags.hauke=S.flags.gunnar=S.flags.kessel=1;', 'fL7', 'fB4'], [3, 'S.flags.kessel=1;', null, 'fB6']];
  for (const [chap, extra, l, b] of stufen) {
    await kampf(['laeufer', 'laeuferin'], { chap, extra });
    const a = await alle('flieht');
    soll((!l || a.some(x => x.startsWith(l + ':'))) && a.some(x => x.startsWith(b + ':')) && !a.some(x => /x:/.test(x)), `${da}: Kapitel ${chap}${extra ? ' später' : ''}: ${a.join(' ')}`);
  }
  await kampf(['laeufer', 'laeuferin'], { chap: 2, extra: 'S.augen=1' });
  soll((await alle('flieht')).every(x => !x.split(':')[1].includes('K')), `${da}: mit offenen Augen verteidigt Kael sich nicht`);
  await kampf(['ritter', 'ritter'], { chap: 4, seal: false, party: 'kael,lyra,brann,tarek' });
  { const a = await alle('flieht'); soll(a.includes('fLx:L') && !a.some(x => x.includes('K')), `${da}: ohne Siegel: ${a.join(' ')}`); }

  // 3. Echte Anlässe im Kampf
  await kampf(['laeufer', 'laeufer', 'laeuferin']);
  await ev("window.__still=0;B.en[0].hp=Math.ceil(B.en[0].mhp*.3);B.en[0].mhp=B.en[0].hp*3;Math.random=()=>.01;enemyTurn(B.en[0]).then(()=>window.__f=1);0"); await page.waitForFunction(() => window.__f); 
  soll(await ev("!!B.en[0].flieht&&B.en[0].back===1"), `${da}: Verletzter wendet sich ab`); await bild('1-flucht');
  await ev("ZU.u=B.pa[0];hurt(B.en[0],1,1);ZU.u=null;0");
  { const b = await warte(); soll(b && /^f/.test(b.id), `${da}: Kael trifft ihn: ${b && b.wer + ': ' + b.text}`); await w(350); await bild('2-zuruf');
    await page.waitForFunction(() => { const e = document.querySelector('.uw.zu.an b'); return e && /Kael/.test(e.textContent); }, null, { timeout: 9000 }).catch(() => 0);
    const k = await blase(); soll(k && /Kael/.test(k.wer), `${da}: Kael antwortet: ${k && k.text}`); await bild('3-antwort'); }
  soll(await ev("!!UI.querySelector('.cmd')"), `${da}: das Befehlsmenü bleibt bedienbar`);
  await ev("zuEnde();window.__f=0;enemyTurn(B.en[0]).then(()=>window.__f=1);0"); await page.waitForFunction(() => window.__f, null, { timeout: 15000 });
  soll(await ev("!B.en[0].flieht&&!B.en[0].back&&B.en[0].x>=0"), `${da}: in Ruhe gelassen kämpft er weiter`);
  await ev("window.__still=1;Math.random=Math.__r;0");
  // 3b. Ziehen lassen: eigener Punkt im Kampfmenü, kostet keinen Zug, halbe EP, kein Gold, zählt nicht als besiegt
  const punkt = () => ev("[...UI.querySelectorAll('.cmd button')].findIndex(b=>b.textContent.includes(tr('Ziehen lassen')))");
  const flucht = i => ev(`B.en[${i}].hp=Math.ceil(B.en[${i}].mhp*.3);B.en[${i}].back=1;B.en[${i}].flieht={weg:0};0`);
  // Menü neu aufbauen: einmal in die Technik und zurück
  const neu = async () => { await ev("[...UI.querySelectorAll('.cmd button')].find(b=>b.textContent.includes(tr('Technik'))).click();0"); await w(200); await taste('Escape'); await page.waitForSelector('.cmd'); };
  await kampf(['laeufer', 'laeufer']); soll(await punkt() < 0, `${da}: ohne Fliehenden kein „Ziehen lassen“`);
  await flucht(0); await neu();
  { const i = await punkt(), r = i < 0 ? null : await ev(`(()=>{const m=UI.querySelector('.cmd').getBoundingClientRect(),b=UI.querySelectorAll('.cmd button')[${i}].getBoundingClientRect();return b.top>=m.top-1&&b.bottom<=m.bottom+1})()`);
    soll(i > 0 && r, `${da}: „Ziehen lassen“ steht ohne Scrollen im Menü (Platz ${i + 1}); Hinweis: ${await ev('B.msgEl.textContent')}`); await bild('7-menue');
    const held = await ev('B.act'); await page.locator('.cmd button').nth(i).click(); await w(150); await bild('8-geht');
    await page.waitForSelector('.cmd', { timeout: 9000 }); soll(await ev(`B.en.length===1&&B.weg.length===1&&S.zog===1&&B.act===${held}`) && await punkt() < 0, `${da}: er ist fort, derselbe Held ist noch dran`);
    const b = await warte(); soll(b && /^z/.test(b.id), `${da}: Zuruf dazu: ${b && b.wer + ': ' + b.text}`); await bild('9-zuruf'); }
  await flucht(0); await neu();
  { const vor = await ev("({g:S.gold,x:S.party[0].xp,l:S.party[0].lv,voll:Math.round(B.weg[0].d.xp*(1+XP_LV*Math.max(0,(B.weg[0].lv||1)-1))+B.en[0].d.xp*(1+XP_LV*Math.max(0,(B.en[0].lv||1)-1)))})");
    await page.locator('.cmd button').nth(await punkt()).click(); await page.waitForFunction(() => window.__ev('!B'), null, { timeout: 25000 });
    const n = await ev("({g:S.gold,x:S.party[0].xp,l:S.party[0].lv,k:(S.kills||{}).laeufer||0,z:S.zog})");
    soll(n.g === vor.g && n.l === vor.l && Math.abs(n.x - vor.x - vor.voll / 2) <= 1 && n.k === 0 && n.z === 2, `${da}: alle fort, Kampf endet: ${n.x - vor.x} statt ${vor.voll} EP, kein Gold, keiner besiegt`); }
  // Ein Befehl gegen jemanden, der danach gehen darf, trifft einen anderen
  await kampf(['laeufer', 'laeufer']); await flucht(0); await neu();
  await page.locator('.cmd button').nth(0).click(); await page.waitForSelector('.tgt'); await page.locator('.tgt button').nth(0).click(); await w(250); await page.waitForSelector('.cmd');
  await ev('window.__zt=B.en[1];window.__zh=B.en[1].hp;0'); await page.locator('.cmd button').nth(await punkt()).click(); await page.waitForSelector('.cmd', { timeout: 9000 });
  for (let i = 0; i < 3; i++) { await ev("[...UI.querySelectorAll('.cmd button')].find(b=>b.textContent.includes(tr('Abwehr'))).click();0"); await w(250); }
  await page.waitForFunction(() => window.__ev('__zt.hp<__zh'), null, { timeout: 15000 }).catch(() => 0);
  soll(await ev('__zt.hp<__zh'), `${da}: vorher gewählter Angriff trifft den, der bleibt`);
  const anlass = async (was, code, o) => { await kampf(o && o.ids || ['skelett', 'skelett'], o); await ev(`for(const k in ZU_ART)ZU_ART[k].p0=ZU_ART[k].p0??ZU_ART[k].p,ZU_ART[k].p=99;${code};0`); const b = await warte(2200); await ev('for(const k in ZU_ART)ZU_ART[k].p=ZU_ART[k].p0;0'); soll(b && b.id.startsWith(was) && !/[{}]/.test(b.text), `${da}: ${b && b.wer + ': ' + b.text}`); return b; };
  await anlass('g', "B.en[0].flieht={weg:0};ZU.u=B.pa[0];hurt(B.en[0],9999,1);ZU.u=null", { ids: ['laeufer', 'laeufer', 'laeufer'] });
  await anlass('o', 'hurt(B.pa[1],9999,0)'); await bild('4-gefallen');
  await anlass('k', 'hurt(B.pa[0],9999,0)');
  await anlass('n', 'hurt(B.pa[2],Math.floor(B.pa[2].hp*.9),0)');
  await anlass('p', 'planStart(B.en[0],{a:"hieb",n:["x"]},B.pa[0])');
  await anlass('d', 'ZU.u=B.pa[1];healFx(B.pa[2],500);ZU.u=null');
  await anlass('a', 'B.pa[2].hp=0;S.items.feder=1;doCmd(B.pa[1],{type:"it",k:"feder",t:B.pa[2]})');
  await anlass('t', 'ZU.u=B.pa[0];hurt(B.en[0],1,1,{crit:1});ZU.u=null');
  await anlass('l', 'B.en[0].hp=0;phaseCheck()', { ids: ['laeufer', 'laeufer'] });
  await anlass('s', "ZU.ruft=B.en[0];bmsg('X: »hallo«',900);ZU.ruft=null", { ids: ['laeufer', 'laeufer'] });
  await anlass('b', "bossRuf(B.en[0],0)", { ids: ['hirte'], o: '{boss:1}' }); await w(300); await bild('5-boss');

  // Die längste Zeile passt über die Helden, auch im Auto-Kampf
  await ev("(()=>{let b=null;for(const r of Object.values(ZU_RUFE).flat())for(const z of r.z)if(!b||gT(z[1]).length>gT(b[1]).length)b=z;zuEnde();ZU.r={};ZU.B=B;ZU.v=9;ZU.z=[['L',b[1]]];ZU.i=0;ZU.name='';ZU.warte=0;ZU.offen=0;B.autoEl=B.autoEl||el('autob','⟳ AUTO')})();0"); await w(500);
  { const r = await ev("(()=>{const a=document.querySelector('.uw.zu.an').getBoundingClientRect(),s=document.getElementById('screen').getBoundingClientRect();return[(a.bottom-s.top)/s.height,(a.right-s.left)/s.width]})()"); soll(r[0] < .44 && r[1] <= 1, `${da}: längste Zeile endet bei ${Math.round(r[0] * 100)} % der Bildhöhe`); await bild('6-lang'); }

  // 4. Ruhe: Ausschalter, Arena, alte Spielstände
  await kampf(['laeufer', 'laeufer']); await ev('OPT.zu=0;0'); soll(await ev("!zuRuf('kael')"), `${da}: Ausschalter wirkt`); await ev('OPT.zu=1;0');
  await kampf(['laeufer', 'laeufer']); soll(await ev("(()=>{let n=0;for(let i=1;i<40;i++){B.runde=i*3;zuEnde();if(zuRuf('not',{wen:B.pa[1]}))n++}return n})()") <= 2, `${da}: höchstens zwei gewöhnliche Zurufe je Kampf`);
  } else {
  // 5. Ganze Kämpfe im Auto-Modus
  await ev('window.__still=0;0');
  for (const [ids, o] of [[['laeufer', 'grau', 'laeuferin'], {}], [['schnee', 'frosttroll', 'schnee'], { chap: 2, map: 'pass', extra: 'S.flags.hauke=S.flags.gunnar=1' }], [['gefangen', 'fluester', 'gefangen'], { chap: 3, map: 'kerker', party: 'kael,wolf,brann,cassian,ivette' }]].filter((_, i) => teil === 'kampf' + i)) {
    await kampf(ids, o); await ev("window.__zz=[];if(!window.__zw){window.__zw=1;const a=zuRuf;zuRuf=function(...q){const r=a(...q);if(r)window.__zz.push(ZU.r.id);return r}}autoOn();0"); await taste('Enter').catch(() => 0);
    await ev("if(!B.auto)autoOn();const q=UI.querySelector('.cmd button');q&&q.click();0"); const t = Date.now();
    while (Date.now() - t < 60000 && await ev('!!B')) { await ev("if(B&&!B.auto)autoOn();if(UI.querySelector('.tgt button'))UI.querySelector('.tgt button').click();else if(UI.querySelector('.cmd button'))UI.querySelector('.cmd button').click();0").catch(() => 0); await w(250); }
    soll(await ev('!B'), `${da}: Kampf ${ids.join('+')} endet, Zurufe: ${await ev('window.__zz.join(" ")')}`); await w(400);
    soll(!(await blase()), `${da}: keine Blase bleibt stehen`);
  }
  }
  soll(!fehler.length, `${da}: ${teil}: keine Fehler ${fehler.slice(0, 3).join(' | ')}`);
  await ctx.close();
}
const HANDY = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, PCG = { viewport: { width: 1280, height: 720 } };
const nur = (process.argv.find(a => a.startsWith('--nur=')) || '').slice(6);// anlass oder kampf
await Promise.all([['de', 'handy', HANDY, 'anlass'], ['en', 'pc', PCG, 'anlass'], ['de', 'handy', HANDY, 'kampf0'], ['en', 'pc', PCG, 'kampf1'], ['de', 'handy', HANDY, 'kampf2']].filter(l => !nur || l[3].startsWith(nur)).map(l => lauf(...l).catch(e => soll(false, `Abbruch ${l[1]} ${l[3]}: ` + String(e.message).slice(0, 400)))));
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
