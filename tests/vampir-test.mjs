// Test für die Vampirgestalt: Angebot der Vampirfürstin, Wechsel von und zu Wolfsblut, LP nach Tageszeit,
// Verwandlung, Blutkünste, Ultimate, Menü, alter Spielstand, deutsch und englisch, Kael und Kaela
// Aufruf (im Ordner tests):  node vampir-test.mjs   (Bilder landen in tests/ergebnis)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis'); fs.mkdirSync(OUT, { recursive: true });
const STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'), EINSTIEG = 'window.claude?.hot?.ready';
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p); if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  if (p !== '/js/start.js') { r.end(fs.readFileSync(f)); return; }
  const t = fs.readFileSync(f, 'utf8'), i = t.lastIndexOf(EINSTIEG); r.end(t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
let schlecht = 0, zahl = 0; const soll = (ok, t) => { zahl++; console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };
const DE = /[äöüßÄÖÜ]|\b(und|der|das|nicht|ist|mit|ein|eine|ich|du|wir|auf|für|zu|von|aber|nur|wie|dein|mein|kein|Kael(a)? wird)\b/;

async function lauf(lang, fem, viewport) {
  const name = `${fem ? 'Kaela' : 'Kael'} ${lang}`, kurz = `${fem ? 'kaela' : 'kael'}-${lang}`, fehler = [];
  const o = JSON.parse(STAND); if (fem) { o.fem = 1; o.party.find(m => m.id === 'kael').n = 'Kaela'; }
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 0, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 0 })); localStorage.setItem('sonnensiegel-mute', '1'); if (!localStorage.getItem('sonnensiegel-v1')) localStorage.setItem('sonnensiegel-v1', s); }, [lang, JSON.stringify(o)]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 400))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 400)));
  await page.clock.install();
  const ev = c => page.evaluate(c => window.__ev(c), c), vor = ms => page.clock.runFor(ms), bild = n => page.locator('#screen').screenshot({ path: path.join(OUT, `vampir-${n}-${kurz}.png`) });
  const laden = async () => {
    await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await vor(500);
    for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(200); }
    for (let i = 0; i < 30 && !(await ev("mode==='walk'&&!!S")); i++) await vor(200);
    await ev("stack.length=0;UI.innerHTML='';busy=false;0"); await vor(100);
  };
  await laden();
  soll(await ev("mode==='walk'&&!!S&&!S.flags.vampir&&!S.vpP"), `${name}: alter Spielstand lädt, ohne Vampirblut`);
  const mhp0 = await ev("vpRoh(S.party[0]).mhp"), hp = () => ev("[S.party[0].hp,stats(S.party[0]).mhp].join('/')");
  soll(await ev("stats(S.party[0]).mhp") === mhp0, `${name}: ohne Vampirblut bleiben die LP gleich (${mhp0})`);

  // ---------- Angebot ----------
  await ev("for(const id of ['lyra','cassian','brann','serana','wolf'])if(!has(id))S.party.push(mkMember(id,15));S.map='wald';placePlayer(12,9);S.clk=250;Object.assign(S.flags,{nacht1:1,halbwolf:1,wolfAngN:-5,intro:1});S.chap=3;S.flags.hkBuch=1;for(const k of['vampNein','vampAngN','vampJa'])delete S.flags[k];healAll();0"); await vor(1500);
  soll(await ev("{const r=Math.random;Math.random=()=>.999;S.vpS=0;let i=0;while(i<200&&!vpAngebotOk())i++;Math.random=r;window.__i=i}__i") < 71, `${name}: sie kommt spätestens nach 70 Schritten im Dunkeln`);
  soll(await ev("(()=>{const q=(f,g)=>{const a={...S.flags};S.vpS=99;Object.assign(S.flags,f);if(g)g();const r=vpAngebotOk();S.flags=a;return r};const c=S.clk,r=[q({}),!q({wolfAngN:nachtNr()}),!q({vampNein:3}),!q({vampir:1}),!q({route:1}),(S.clk=20,!q({}))];S.clk=c;return r.every(Boolean)})()"), `${name}: nicht am Tag, nicht in der Nacht des Werwolfs, nicht nach drei Absagen`);
  const texte = new Set();
  const szene = async (code, wahl, fotos) => {
    await ev(`window.__f=0;run(async()=>{await ${code};window.__f=1});0`); let n = 0, gewaehlt = 0;
    for (let i = 0; i < 400 && !(await ev('__f')); i++) {
      await vor(260); const t = (await page.evaluate(() => document.querySelector('#ui').innerText)).trim();
      for (const z of t.split('\n')) if (z.trim()) texte.add(z.trim());
      if (fotos && t && n < 60 && i % 6 === 0) { n++; if (fotos.some(f => t.includes(f))) await bild('angebot-' + n); }
      if (!gewaehlt && await ev("!!stack.length&&/^(Was tut|What does)/.test(document.querySelector('#ui').innerText.trim())||[...document.querySelectorAll('#ui button')].some(b=>/^(Ablehnen|Refuse)$/.test(b.innerText.trim()))")) { gewaehlt = 1; if (fotos) await bild('wahl'); if (wahl) { await page.keyboard.press('ArrowDown'); await vor(80); } }
      await page.keyboard.press('Enter');
    }
    soll(await ev('__f') === 1 && gewaehlt, `${name}: Szene ${code} läuft durch`);
  };
  await szene('vpAngebot()', 1);
  soll(await ev("S.flags.halbwolf&&!S.flags.vampir&&S.flags.vampNein===1"), `${name}: Ablehnen lässt das Wolfsblut, wie es ist`);
  await ev("S.clk+=DAYN;S.flags.vampNein=0;0"); await szene('vpAngebot()', 0, fem ? null : ['Vampirfürstin', 'Vampire Queen']);
  soll(await ev("!S.flags.halbwolf&&S.flags.vampir===1&&skillsOf(S.party[0]).includes('vampirgestalt')&&!skillsOf(S.party[0]).includes('wolfsgestalt')"), `${name}: Wechsel vom Wolfsblut zum Vampirblut`);

  // ---------- LP am Tag und in der Nacht ----------
  await vor(200); const nacht = Math.round(mhp0 * 1.5), tag = Math.round(mhp0 * .5);
  soll(await hp() === `${nacht}/${nacht}`, `${name}: nachts ${await hp()} statt ${mhp0}`);
  await ev("S.clk=20;0"); await vor(100); soll(await hp() === `${tag}/${tag}`, `${name}: am Tag ${await hp()} statt ${mhp0}`);
  await vor(2000); await ev(`S.party[0].hp=${Math.round(tag / 2)};S.clk=250;0`); await vor(100);
  soll(Math.abs(await ev('S.party[0].hp') - nacht / 2) < 4, `${name}: verletzt bleibt der Anteil gleich (${await hp()})`);
  await ev("S.clk=(nachtNr()+1)*DAYN-6;S.party[0].hp=stats(S.party[0]).mhp;vpTick();S.clk+=10;0");
  soll(await ev("(vpTick(),S.party[0].hp===stats(S.party[0]).mhp)"), `${name}: Morgengrauen direkt vor einem Kampf stimmt`);
  await ev("S.clk=20;healAll();0"); await vor(100); soll(await hp() === `${tag}/${tag}`, `${name}: Rasten am Tag füllt nur die halben LP`);
  soll(await ev(`statusHTML().includes('Vampirblut')`), `${name}: das Menü nennt den Preis`);
  await ev("save();0"); await laden(); soll(await ev("S.flags.vampir===1") && await hp() === `${tag}/${tag}`, `${name}: nach Speichern und Laden ${await hp()}`);

  // ---------- Kampf ----------
  await ev(`S.map='wald';placePlayer(12,9);S.clk=250;S.flags.planTipp=1;S.flags.vampG1=1;healAll();bossIntro=async()=>{};window.__los=null;window.__alt=chooseCmd;chooseCmd=()=>new Promise(r=>window.__los=r);
    drawBattle=(alt=>()=>{try{alt()}catch(e){console.error('Zeichnen: '+e.stack)}})(drawBattle);const eAlt=ulBild;ulBild=(ms,d,...r)=>eAlt(ms,k=>{try{d(k)}catch(e){console.error('Bild: '+e.stack)}},...r);
    busy=true;battle(['golem','skelett','ratte'],{safe:1}).then(r=>window.__ende=r).catch(e=>console.error(e.stack));0`);
  for (let i = 0; i < 40 && !(await ev('!!B&&!!__los')); i++) await vor(200);
  await ev("window.__pa=B.pa;B.pa=['kael','lyra','brann'].map(k=>mkMember(k,20));if(S.fem)B.pa[0].n='Kaela';for(const m of B.pa){m.lv=20;m.st=stats(m);m.hp=Math.ceil(m.st.mhp/2);m.mp=m.st.mmp=300}for(const e of B.en)e.hp=e.mhp=99999;0");
  const tu = async (code, fotos = [], n = '') => {
    await ev(`window.__f=0;(async()=>{${code}})().then(()=>window.__f=1).catch(e=>{window.__f=2;console.error(e.stack)});0`); let ms = 0;
    while (!(await ev('__f')) && ms < 14000) { await vor(100); ms += 100; if (fotos.includes(ms)) await bild(`${n}-${ms}`); }
    return await ev('__f') === 1 && await ev("(()=>{const u=B.pa[0];return!u.ox&&!u.oy&&!u.rot&&!u.pose&&!u.cast&&!u.run&&!u.back&&!B.dimT})()");
  };
  const text = () => page.evaluate(() => document.querySelector('#ui').innerText), T = lang === 'en' ? ['Vampire Form', 'Blood Arts', 'Crimson Night'] : ['Vampirgestalt', 'Blutkünste', 'Karmesinnacht'];
  await ev("__alt(B.pa[0]).then(c=>window.__w=c);0"); await vor(200); soll((await text()).includes(T[0]) && !(await text()).includes(lang === 'en' ? 'Wolf' : 'Wolfs'), `${name}: „${T[0]}“ steht im Kampfmenü`);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(100); }
  soll(await ev("__w&&__w.k==='vampirgestalt'"), `${name}: Auswahl verwandelt`);
  const st0 = await ev('B.pa[0].st.mag');
  soll(await tu('await doCmd(B.pa[0],__w)', fem ? [2000] : [700, 1200, 1900, 2700], 'wandel') && await ev(`B.pa[0].vampG===1&&B.pa[0].st.mag>${st0}`), `${name}: Verwandlung`);
  await vor(1500); await bild('gestalt');
  for (const p of ['cast', 'strike', 'run', 'hurt', 'victory', 'kneel']) { await ev(`B.pa[0].pose='${p}';0`); await vor(120); if (lang === 'de') await bild('pose-' + p); } await ev("B.pa[0].pose=null;0");
  await ev("B.pa[0].lb=100;__alt(B.pa[0]).then(c=>window.__w=c);0"); await vor(200); const m1 = await text(); soll(m1.includes(T[1]) && !m1.includes(T[0]), `${name}: danach steht „${T[1]}“ im Menü`);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await vor(150); } await bild('menue');
  if (lang === 'en') for (const z of (await text()).split('\n')) texte.add(z);
  await page.keyboard.press('Escape'); await vor(100); await ev("UI.querySelectorAll('.cmd,.sub,.tgt').forEach(e=>e.remove());stack.length=0;0");
  const r = {};
  for (const k of ['atk', ...await ev("VP_LERN.map(l=>l[0])")]) {
    await ev("for(const e of B.en){e.hp=99999;e.sts=null;e.buf=null}for(const m of B.pa){m.hp=Math.ceil(m.st.mhp/2);delete m.buf;delete m.sts}B.pa[0].mp=300;0");
    const ok = await tu(k === 'atk' ? "await doCmd(B.pa[0],{type:'atk',t:B.en[0]})" : `const sk=SK['${k}'];await doCmd(B.pa[0],{type:'sk',k:'${k}',t:sk.t==='en'?B.en[0]:sk.t==='ally'?B.pa[1]:B.pa[0]})`, fem || lang === 'en' ? [] : [700, 1000, 1300, 1700], k);
    r[k] = await ev("JSON.stringify({schaden:B.en.map(e=>99999-e.hp),lp:B.pa.map(m=>m.hp-Math.ceil(m.st.mhp/2)),b:!!B.pa[0].buf,s:B.en.some(e=>e.buf||e.sts)})").then(JSON.parse);
    const x = r[k], d = x.schaden.some(Boolean), w = { bannblick: x.s, nebelgestalt: x.b, blutpakt: x.lp[0] < 0 && x.lp[1] > 0, blutnebel: d && x.s, blutlanze: d, fledermaus: d, rotestunde: d && x.lp[1] > 0 }[k] ?? (d && x.lp[0] > 0);
    soll(ok && w, `${name}: ${k} ${JSON.stringify(x.schaden)} LP ${JSON.stringify(x.lp)}`); await vor(900);
  }
  for (const [g, tot] of [[['golem', 'skelett', 'skelett', 'ratte'], 0], [['sturmkoenigin'], 0], [['golem', 'ratte'], 1]]) {
    await ev(`B.en=${JSON.stringify(g)}.map((k,i,a)=>mkEnemy(k,i,a.length));for(const e of B.en)e.hp=e.mhp=${tot ? 1 : 99999};B.pa[0].lb=100;for(const m of B.pa)m.hp=Math.ceil(m.st.mhp/2);0`);
    const ok = await tu('await doLB(B.pa[0])', !fem && lang === 'de' && !tot && g.length > 1 ? [900, 2000, 2700, 3300, 4100, 5200, 5700, 6300] : [], 'ultimate');
    soll(ok && await ev(`B.pa[0].lb===0&&B.en.every(e=>e.hp<e.mhp)&&(${tot}||B.pa[0].hp>Math.ceil(B.pa[0].st.mhp/2))`), `${name}: Ultimate gegen ${g.length}${tot ? ', tödlich' : ''}, Schaden ${await ev("B.en.map(e=>e.mhp-e.hp).join()")}`); await vor(1200);
  }
  await ev("B.en=[mkEnemy('golem',0,1)];B.en[0].hp=B.en[0].mhp=99999;0");
  soll(await tu("await doCmd(B.pa[0],{type:'sk',k:'blutruhe',t:B.pa[0]})") && await ev(`!B.pa[0].vampG&&B.pa[0].st.mag===${st0}`), `${name}: Rückwandlung`);
  await ev("B.pa[0].vampG=1;B.pa[0].hp=1;0"); soll(await ev("autoCmd(B.pa[0]).k") === 'blutbiss', `${name}: Auto-Kampf beißt, wenn die LP niedrig sind`);
  await ev("{B.pa=__pa;for(const m of B.pa){m.st=stats(m);m.hp=m.st.mhp}B.pa[0].vampG=1;B.en=[mkEnemy('ratte',0,1)];B.en[0].hp=1;chooseCmd=async m=>({type:'atk',t:B.en[0]});__los({type:'atk',t:B.en[0]})}0");
  for (let i = 0; i < 80 && !(await ev('window.__ende')); i++) { await vor(300); await page.keyboard.press('Enter'); }
  soll(await ev("window.__ende==='win'&&S.party.every(m=>!m.vampG)"), `${name}: nach dem Kampf ist die Gestalt vorbei`);

  // ---------- Zurück zum Wolf ----------
  await vor(1000); await ev("stack.length=0;UI.innerHTML='';busy=false;chooseCmd=__alt;S.clk=(nachtNr()+4)*DAYN+250;S.flags.wolfNein=0;S.nwS=99;healAll();0"); await vor(300);
  await szene('nwNacht()', 0); await vor(200);
  soll(await ev("S.flags.halbwolf===1&&!S.flags.vampir") && await ev("S.party[0].hp===stats(S.party[0]).mhp&&!S.vpP") && await ev("stats(S.party[0]).mhp===vpRoh(S.party[0]).mhp"), `${name}: der Werwolf bietet den Wechsel zurück an, LP wieder normal (${await hp()})`);
  soll(await ev("(S.vpS=99,!vpAngebotOk())"), `${name}: sie lässt einen danach erst einmal in Ruhe`);
  if (lang === 'en') { const d = [...texte].filter(t => DE.test(t)); soll(!d.length, `${name}: nichts bleibt deutsch ${d.slice(0, 5).join(' | ')}`); }
  soll(![...texte].some(t => /[{}|]/.test(t)), `${name}: keine Klammern im Text`);
  if (!fem && lang === 'de') { // Porträts
    await ev(`{const c=document.createElement('canvas');c.id='pp';c.width=1344;c.height=420;c.style='position:fixed;left:0;top:0;z-index:99999;width:1000px;height:312px;background:#223';document.body.append(c);const x=c.getContext('2d'),m=S.party[0];m.vampG=1;const f=S.fem;[()=>LK.vampirfuerstin,()=>(S.fem=0,lookOf(m)),()=>(S.fem=1,lookOf(m))].forEach((o,i)=>x.drawImage(animeBild(o(),'ernst'),i*448,0));S.fem=f;delete m.vampG}0`);
    await page.locator('#pp').screenshot({ path: path.join(OUT, 'vampir-portraets.png') });
  }
  soll(!fehler.length, `${name}: keine Fehler ${[...new Set(fehler)].slice(0, 4).join('\n')}`); await ctx.close();
}
await Promise.all([lauf('de', 0, { width: 1000, height: 800 }), lauf('en', 1, { width: 390, height: 844 }), lauf('de', 1, { width: 1000, height: 800 })]);
await browser.close(); server.close();
console.log(schlecht ? `\n${schlecht} von ${zahl} Prüfungen fehlgeschlagen.` : `\nAlle ${zahl} Prüfungen bestanden.`); process.exit(schlecht ? 1 : 0);
