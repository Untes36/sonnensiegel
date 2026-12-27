// Test für passende Ausrüstung: Gruppen, Boni, Anzeige in Menü und Laden, Wirkung im Kampf
// Aufruf (im Ordner tests):  node garnitur-test.mjs   (Bilder landen in tests/ergebnis)
// Nimmt den alten Spielstand stand-kap3.json: Deutsch mit Kael, Englisch mit Kaela am Handy.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const OUT = path.join(HIER, 'ergebnis'); fs.mkdirSync(OUT, { recursive: true });
const STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  r.end(f.endsWith('.js') ? haken(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const fehler = []; let n = 0;
const soll = (ok, t) => { n++; if (!ok) fehler.push(t); console.log(ok ? 'ok  ' : 'FEHLER', t); };

await Promise.all([['de', 0, { width: 1000, height: 800 }], ['en', 1, { width: 390, height: 844 }]].map(async ([lang, fem, viewport]) => {
  const o = JSON.parse(STAND); if (fem) { o.fem = 1; o.party.find(m => m.id === 'kael').n = 'Kaela'; }
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(([l, s]) => {
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 0, kh: 0 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, JSON.stringify(o)]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c), J = c => ev(`JSON.stringify(${c})`).then(JSON.parse);
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => m.type() === 'error' && fehler.push(lang + ' Konsole: ' + m.text().slice(0, 300)));
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `garnitur-${name}-${lang}.png`) });
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await sleep(700);
  for (const t of ['ArrowDown', 'Enter']) { await page.keyboard.press(t); await sleep(250); }
  for (let i = 0; i < 40 && !(await ev("mode==='walk'&&!!S")); i++) await sleep(200);
  soll(await ev("mode==='walk'&&!!S"), lang + ': alter Spielstand lädt');
  await ev("stack.length=0;UI.innerHTML='';busy=false;0");

  // Tabelle: jedes Teil gibt es, passt an die Stelle, und der Held darf es tragen; alles übersetzt
  const falsch = await J(`(()=>{const r=[];for(const z of GN_ZEILEN)for(const s of GN_SLOT)for(const id of z[s]){const it=EQ[id];if(!it||it.s!==s)r.push(z.k+' '+id);else for(const w of z.who)if(!it.who.includes(w))r.push(z.k+' '+id+' '+w);if(it&&typeof VW!=='undefined'&&VW[id])r.push(id+' ist verboten')}
    for(const w of Object.keys(DEF_EQ))if(!GN_ZEILEN.some(z=>z.who.includes(w)))r.push(w+' ohne Gruppe');return r})()`);
  soll(!falsch.length, `${lang}: Tabelle stimmt ${falsch.join(', ')}`);
  const texte = await J(`Object.values(GN).map(G=>tr(G.n[0])+': '+gnBonus(G))`);
  soll(texte.every(t => !/undefined|NaN/.test(t)) && (lang === 'de' || texte.every(t => !/[äöüß]| jede | durch |kritisch/.test(t))), `${lang}: Texte ${texte.join(' | ')}`);

  // Jede Gruppe wirkt an jedem Helden genau dann, wenn alle drei Teile da sind
  const werte = await J(`(()=>{const r=[];for(const z of GN_ZEILEN)for(const who of z.who)for(const w of z.w)for(const a of z.a)for(const h of z.h){const m=mkMember(who,15),t=eq=>({...m,eq});
    if(gnVon(t({w,a,h}))!==z.G)r.push(z.k+' '+who+' fehlt');for(const q of[{w,a,h:null},{w,a:DEF_EQ[who].a,h}])if(z.k!=='hexe'&&gnVon(t(q)))r.push(z.k+' '+who+' zu früh');
    const s=stats(t({w,a,h})),f=gnVon;gnVonAus=1;const o=(()=>{const st=z.G.st;z.G.st=null;try{return stats(t({w,a,h}))}finally{z.G.st=st}})();
    for(const k of['mhp','mmp','atk','def','mag','spd'])if((s[k]>o[k])!==!!(z.G.st&&z.G.st[k]))r.push(z.k+' '+who+' '+k+' '+o[k]+' '+s[k])}return r})()`.replace('gnVonAus=1;', ''));
  soll(!werte.length, `${lang}: Boni auf Werte ${werte.slice(0, 6).join(', ')}`);

  // Ausrüsten über das echte Menü: Greif mit Waffe und Rüstung, der Helm fehlt noch
  await ev(`S.chap=3;Object.assign(S.party[0].eq,{w:'greifenschwert',a:'greifenruestung',h:null});S.gear.greifenhelm=1;S.gear.eisenhelm=1;delete S.flags.gnTipp;window.__f=0;equipMember(S.party[0]).then(()=>window.__f=1);0`); await sleep(500);
  soll(/2\/3/.test(await ev('UI.textContent')) && (await ev('UI.textContent')).includes(lang === 'en' ? 'missing: Griffin Helm' : 'es fehlt: Greifenhelm'), lang + ': Menü nennt das fehlende Stück'); await bild('menue-2von3');
  await page.keyboard.press('ArrowDown'); await sleep(120); await page.keyboard.press('ArrowDown'); await sleep(120); await page.keyboard.press('Enter'); await sleep(400);
  soll((await page.locator('.menu button', { hasText: lang === 'en' ? 'Griffin Helm' : 'Greifenhelm' }).last().textContent()).includes('◆') && !(await page.locator('.menu button', { hasText: lang === 'en' ? 'Iron Helm' : 'Eisenhelm' }).last().textContent()).includes('◆'), lang + ': ◆ nur beim passenden Helm');
  await page.locator('.menu button', { hasText: lang === 'en' ? 'Griffin Helm' : 'Greifenhelm' }).last().click(); await sleep(700);
  if (await ev(`S.party[0].eq.h!=='greifenhelm'`)) { await page.keyboard.press('Enter'); await sleep(600); }
  soll(await ev(`S.party[0].eq.h==='greifenhelm'&&S.flags.gnTipp===1`) && /Passende Ausrüstung|Matching Gear/.test(await ev('UI.textContent')), lang + ': Erklärung beim ersten Mal'); await bild('erklaerung');
  if (lang === 'en') soll(!/[äöüß]/.test(await ev('UI.textContent')), 'en: Erklärung übersetzt');
  await page.keyboard.press('Enter'); await sleep(500); soll(await ev(`!!UI.querySelector('.gnz.voll')`), lang + ': Menü zeigt den Bonus'); await bild('menue-voll');
  await page.keyboard.press('Escape'); await sleep(400); soll(await ev('window.__f===1'), lang + ': Menü schließt');
  soll(await ev(`statusHTML().includes('gnz voll')`), lang + ': Status zeigt den Bonus');
  await ev(`UI.innerHTML='';stack.length=0;S.gold=9999;shop('Händler','Hallo.',{cats:[1]});0`); await sleep(500); await page.keyboard.press('Enter'); await sleep(500);
  await page.locator('.shopl button', { hasText: lang === 'en' ? 'Griffin Armor' : 'Greifenrüstung' }).hover(); await sleep(300);
  soll(/Greif|Griffin/.test(await ev(`(UI.querySelector('.shopi .gnz')||{}).textContent||''`)), lang + ': Laden nennt die Gruppe'); await bild('laden');
  await ev("stack.length=0;UI.innerHTML='';busy=false;0");

  // Wirkung im Kampf
  await ev(`window.__r=Math.random;bossIntro=async()=>{};S.flags.planTipp=1;chooseCmd=()=>new Promise(()=>{});busy=true;battle(['golem','skelett'],{safe:1});0`);
  for (let i = 0; i < 60 && !(await ev('!!B&&B.pa.length>0')); i++) await sleep(200); await sleep(1200);
  const neu = (k, who, voll = 1) => ev(`(()=>{const z=GN_ZEILEN.find(z=>z.k==='${k}'&&z.who.includes('${who}'));B.pa=['${who}',...['brann','lyra','kael'].filter(k=>k!=='${who}')].slice(0,3).map(k=>mkMember(k,18));if(S.fem)for(const m of B.pa)if(m.id==='kael')m.n='Kaela';B.pa[0].eq={w:z.w[0],a:z.a[0],h:${voll}?z.h[0]:null};for(const m of B.pa){m.st=stats(m);m.hp=m.st.mhp;m.mp=m.st.mmp}for(const e of B.en){e.hp=e.mhp=99999;e.sts=null;e.buf=null}return 0})()`);
  const runde = async () => { await ev(`window.__f=0;roundEnd().then(()=>window.__f=1).catch(e=>window.__f=String(e.stack));0`); for (let i = 0; i < 80 && !(await ev('window.__f')); i++) await sleep(80); soll(await ev('window.__f') === 1, lang + ': Rundenende läuft'); };
  for (const [k, who, el] of [['drache', 'brann', 'feuer'], ['sonne', 'kael', 'licht'], ['greif', 'kael', 'blitz'], ['eis', 'ivette', 'eis']]) {
    const mess = () => ev(`(()=>{Math.random=()=>.5;try{B.pa[0].st.def=20;B.en[0].st.mag=100;return fSchaden(B.en[0],{m:9,mag:1,el:'${el}',n:['x']},B.pa[0]).d}finally{Math.random=window.__r}})()`);
    await neu(k, who, 0); const ohne = await mess(); await neu(k, who); const mit = await mess(); soll(Math.abs(mit / ohne - .7) < .03, `${lang}: ${k} schützt vor ${el} (${ohne} → ${mit})`);
  }
  await neu('hain', 'kael'); await ev('for(const m of B.pa)m.hp=50;0'); await runde(); { const h = await J('B.pa.map(m=>[m.hp-50,m.st.mhp])'); soll(h[0][0] === Math.round(h[0][1] * .05) && h[1][0] === 0, `${lang}: Hainwächter heilt ${h[0][0]}`); }
  await neu('stern', 'ivette'); await ev('for(const m of B.pa)m.mp=1;0'); await runde(); soll(await ev('B.pa[0].mp>1&&B.pa[1].mp===1'), lang + ': Sterne bringt MP');
  await neu('eber', 'brann'); soll(await ev(`!addSt(B.pa[0],'gift',1,0)&&addSt(B.pa[1],'gift',1,0)`), lang + ': Eber ist gegen Gift immun');
  await neu('mond', 'kael'); soll(await ev(`!addSt(B.pa[0],'schlaf',1,0)&&addSt(B.pa[1],'schlaf',1,0)`), lang + ': Mondritter schläft nicht ein');
  await neu('nacht', 'kael'); { const q = await ev(`(()=>{let n=0;for(let i=0;i<4000;i++)if(phys(B.pa[0],B.en[0],1).c)n++;return n/4000})()`), o = await ev(`(()=>{let n=0;for(let i=0;i<4000;i++)if(phys(B.pa[1],B.en[0],1).c)n++;return n/4000})()`); soll(Math.abs(q - .18) < .03 && Math.abs(o - .08) < .025, `${lang}: Nachtstahl trifft öfter kritisch (${q} statt ${o})`); }
  // Neue Stücke und Blütenkranz an Hasel im Bild
  await ev(`B.pa=[['lyra','phoenixstab','phoenixgewand','phoenixreif'],['serana','mondsichel','schattenmantel','schattenkapuze'],['hasel','rosenstab','wiesenkleid','bluetenkranz'],['kael','drachenzahn','drachenpanzer','drachenhelm']].map(([k,w,a,h])=>{const m=mkMember(k,18);if(S.fem&&k==='kael')m.n='Kaela';m.eq={w,a,h};m.st=stats(m);m.hp=m.st.mhp;m.mp=m.st.mmp;return m});updPanel();0`); await sleep(800); await bild('kampf');
  const probe = await page.evaluateHandle(() => window.__ev(`(()=>{const d=document.createElement('div');d.id='gnp';d.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#223;display:grid;grid-template-columns:repeat(3,120px)';for(const m of B.pa.slice(0,3)){const c=document.createElement('canvas');c.width=64;c.height=60;c.style.width='120px';drawPort(c,lookOf(m),'neutral');d.append(c)}for(const s of[{},{side:1},{back:1}])for(const m of B.pa.slice(0,3)){const c=document.createElement('canvas');c.width=60;c.height=70;c.style.cssText='width:120px;image-rendering:pixelated';fig({...lookOf(m),...s},6,4,2,{ctx:c.getContext('2d')});d.append(c)}document.body.append(d);return 0})()`));
  await sleep(500); await page.locator('#gnp').screenshot({ path: path.join(OUT, `garnitur-stuecke-${lang}.png`) });
  await ctx.close();
}));
await browser.close(); server.close();
console.log(fehler.length ? `\n${fehler.length} Fehler:\n` + fehler.join('\n') : `\nAlle ${n} Prüfungen bestanden.`); process.exit(fehler.length ? 1 : 0);
