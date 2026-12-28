// Test für das Lied über Kael (js/heldenlied.js)
// Aufruf (im Ordner tests):  node heldenlied-test.mjs   (--nur=de,en,handy,bilder,klang   --wav=ordner speichert Hörproben)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..'), OUT = path.join(HIER, 'ergebnis', 'heldenlied'); fs.mkdirSync(OUT, { recursive: true });
const ARG = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const sleep = ms => new Promise(r => setTimeout(r, ms)), EIN = 'window.claude?.hot?.ready';
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  if (f.endsWith('start.js')) { const t = fs.readFileSync(f, 'utf8'), i = t.lastIndexOf(EIN); r.end(t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i)); } else fs.createReadStream(f).pipe(r); });
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium', args: ['--autoplay-policy=no-user-gesture-required'] });
const fehler = [], alt = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
async function seite(name, lang, opt = {}) {
  const ctx = await browser.newContext({ viewport: opt.handy ? { width: 390, height: 844 } : { width: 1280, height: 720 }, hasTouch: !!opt.handy, isMobile: !!opt.handy, deviceScaleFactor: opt.handy ? 2 : 1, serviceWorkers: 'block' });
  await ctx.addInitScript(([s, o]) => { if (!localStorage.getItem('sonnensiegel-v1')) { localStorage.setItem('sonnensiegel-v1', s); localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); } }, [alt, { lang, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 3, sfx: 1, voice: 1, amb: 0, wx: 0, hyT: 1 }]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(`${name}: ${String(e.stack || e).slice(0, 500)}`)); page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fehler.push(`${name}: ${m.text().slice(0, 300)}`); });
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
  const ev = c => page.evaluate(c => window.__ev(c), c), warte = async (c, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(c).catch(() => 0)) return true; await sleep(50); } return false; };
  await warte("mode==='title'&&stack.length>0"); await sleep(400); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  const soll = (ok, t) => { console.log(ok ? 'ok    ' : 'FEHLER', name, t); if (!ok) fehler.push(name + ': ' + t); };
  soll(await warte("mode==='walk'&&!!S&&!busy&&!stack.length"), 'alter Spielstand lädt'); soll(await ev('!S.lied'), 'alter Stand kennt das Lied noch nicht');
  await ev("S.flags.kpRuf=1;S.flags.taverne=1;S.flags.auSkip=1;S.flags.hirte=1;S.map='taverne';placePlayer(8,2);S.dir=0;0"); await sleep(300);
  return { ctx, page, ev, warte, soll, shot: n => page.screenshot({ path: path.join(OUT, `${name}-${n}.png`) }) };
}
const ALLE = "Object.assign(S.flags,{jostFrei:1,boot:1,hauke:1,gunnar:1,bertold:1,fam:3,hexe:1,koloss:1,tvJunge:2,minenwyrm:1});";
// Drückt Gespräche weiter, das Lied selbst nur, wenn es soll
const weiter = async (p, bis, ms = 60000, wahl = 0) => { const t = Date.now(); while (Date.now() - t < ms) { if (await p.ev(bis)) return true;
  if (await p.ev("!!document.querySelector('.menu.choice')")) { for (let i = 0; i < wahl; i++) await p.page.keyboard.press('ArrowDown'); await p.page.keyboard.press('Enter'); await sleep(120); }
  else if (await p.ev('stack.length>0')) await p.page.keyboard.press('Enter'); await sleep(60); } return false; };
const RUHE = "mode==='walk'&&!busy&&!stack.length", LIED = "!!document.querySelector('.hlv')";

async function ablauf(name, lang, opt = {}) {
  const p = await seite(name, lang, opt), { ev, warte, soll, page, shot } = p;
  if (opt.fem) await ev("S.fem=1;S.party[0].n='Kaela';0");
  await ev(ALLE + 'S.riss=[];0');
  soll(await warte("RF.sp.some(b=>b.id==='tvlied')", 6000), 'Lienhard ruft: neue Strophe'); await shot('0-ruf');
  // Über das Menü: ansprechen, vierter Punkt
  await page.keyboard.press('Enter'); soll(await warte("!!document.querySelector('.menu.choice')", 5000), 'Lienhard antwortet');
  soll(await ev("document.querySelectorAll('.menu.choice button').length===5"), 'fünf Punkte'); await shot('1-menue');
  for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  await sleep(300); soll(await weiter(p, LIED), 'das Lied beginnt');
  soll(await ev("BGM==='hlstill'"), 'die Musik der Taverne schweigt');
  const t0 = Date.now(); await sleep(1500); await shot('2-anfang');
  soll(await warte("document.querySelector('.hlt').classList.contains('kehr')", 20000), 'nach dem Anfang kommt der Kehrreim von selbst'); console.log('       erste Strophe', ((Date.now() - t0) / 1000).toFixed(1), 's'); await sleep(2500); await shot('3-kehrreim');
  await page.keyboard.press('Enter'); soll(await warte("!document.querySelector('.hlt').classList.contains('kehr')", 1500), 'weiterdrücken springt zur nächsten Strophe');
  await sleep(1500); await shot('4-tat');
  soll(await weiter(p, RUHE), 'Lied und Gespräch enden'); soll(await ev("S.flags.hl===1&&BGM===null&&Object.keys(S.lied.h).length===HL_MAX&&!" + LIED), 'Heldenlied gemerkt, Musik wieder frei');
  // Zweites Mal: andere Strophen, ohne Vorrede
  const erst = await ev('JSON.stringify(Object.keys(S.lied.h))'); soll(await ev(`hlAuswahl().every(k=>!${erst}.includes(k))`), 'beim zweiten Mal andere Strophen'); 
  // Abbrechen
  await ev('run(hlLied);0'); await warte(LIED); await sleep(400); await page.keyboard.press('Escape'); soll(await warte('!' + LIED, 3000), 'B beendet das Lied'); soll(await weiter(p, RUHE), 'danach geht es weiter');
  // Fast zerbrochenes Siegel: eine Zeile schimmert durch
  await ev("riss=()=>14;run(hlLied);0"); let irr = false; const t1 = Date.now();
  while (Date.now() - t1 < 110000 && await ev('busy')) { if (await ev("!!document.querySelector('.hlt p.irr')")) { if (!irr) { irr = true; await shot('5-irr'); } } if (!await ev(LIED) && await ev('stack.length>0')) await page.keyboard.press('Enter'); await sleep(50); }
  soll(irr, 'die wahre Zeile schimmert durch'); soll(await ev('S.flags.hlRiss===1'), 'Kael wundert sich');
  // Ohne Siegel
  await ev("S.seal=false;S.chap=4;S.flags.route=1;S.flags.endB=1;S.flags.k6End=1;S.flags.hlRiss=0;0"); await sleep(300); soll(await ev('hlNeu()'), 'ohne Siegel gibt es neue Strophen');
  await ev('run(hlLied);0'); soll(await weiter(p, LIED), 'das wahre Lied beginnt'); await sleep(1500); await shot('6-wahr');
  let rufe = 0; const t2 = Date.now(); while (Date.now() - t2 < 150000 && await ev(LIED)) { if (await ev("!!document.querySelector('.hlr.an')")) { if (!rufe) await shot('7-name'); rufe++; await sleep(2700); } await sleep(60); }
  console.log('       wahres Lied', ((Date.now() - t2) / 1000).toFixed(0), 's'); soll(rufe >= 1, 'Gäste rufen Namen');
  soll(await weiter(p, RUHE, 60000, 1), 'Gespräch danach endet'); soll(await ev("S.flags.hlW===1&&S.flags.hlWahl===2&&S.lied.o.siegel===1&&S.lied.o.namen===1"), 'Wahl gemerkt, wichtigste Strophen dabei');
  await ev('run(hlLied);0'); await warte(LIED); await sleep(300); await page.keyboard.press('Enter'); await sleep(400); soll(await ev("/Kerzen|candles/.test(document.querySelector('.hlt').textContent)"), 'anderer Kehrreim nach der Bitte'); await shot('8-namen');
  await page.keyboard.press('Escape'); await weiter(p, RUHE); await ev('tbCheck();0'); soll(await ev('!!S.tb.lied&&!!S.tb.liedw'), 'Tagebuch');
  // Speichern und Laden
  await ev('save();0'); await page.reload(); await page.waitForFunction(() => window.__ev); await warte("mode==='title'&&stack.length>0"); await sleep(400); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); soll(await warte("mode==='walk'&&S.flags.hlWahl===2&&S.lied.o.siegel===2||mode==='walk'&&S.lied.o.siegel>=1", 8000), 'nach dem Laden noch da');
  await p.ctx.close();
}
async function bilder() {
  const p = await seite('bilder', 'de'), { ev, soll } = p;
  const m = JSON.parse(await ev(`(()=>{const aus=[];for(const[k,s]of[['auf',HL_AUF],['ende',HL_ENDE],...Object.entries(HL_STROPHEN),['r',{h:HL_REFRAIN.h,o:HL_REFRAIN.o}],['n',{o:HL_REFRAIN.n}]])for(const a of['h','o'])if(s[a]){if(s[a].length!==2||s[a].some(t=>t.split('/').length!==4))aus.push(k+a+' Zeilen');if(s[a].some(t=>/undefined/.test(t)))aus.push(k)}return JSON.stringify(aus)})()`)); soll(!m.length, 'jede Strophe hat vier Zeilen in beiden Sprachen ' + m);
  // Silben der deutschen Zeilen: 8, 6, 8, 6
  const silben = JSON.parse(await ev(`(()=>{const aus=[],z=t=>[...t.toLowerCase().replace(/kael/g,'kalel').matchAll(/ei|ai|au|eu|äu|ie|ee|aa|oo|[aeiouäöüy]/g)].length;for(const f of[0,1]){S.fem=f;for(const[k,s]of[['auf',HL_AUF],['ende',HL_ENDE],...Object.entries(HL_STROPHEN),['r',HL_REFRAIN]])for(const a of['h','o','n'])if(s[a])gG(s[a][0]).split('/').forEach((l,i)=>{const n=z(l.replace(/Kaela/g,'Kala'));if(n!==(i%2?6:8))aus.push(k+a+i+' '+n+': '+l)})}S.fem=0;return JSON.stringify(aus)})()`)); console.log('       Silben prüfen:', silben);
  const url = await ev(`(()=>{const L=Object.keys(HL_BILD),c=document.createElement('canvas');c.width=1240;c.height=Math.ceil(L.length/3)*118;const x=c.getContext('2d');S.flags.tvJunge=2;L.forEach((b,i)=>{for(const h of[1,0])x.drawImage(hlTafel(b,!!h),(i%3)*414+(h?0:204),Math.floor(i/3)*118)});return c.toDataURL()})()`);
  fs.writeFileSync(path.join(OUT, 'wandteppiche.png'), Buffer.from(url.split(',')[1], 'base64')); soll(true, 'alle Bilder gemalt'); await p.ctx.close();
}
async function klang() {
  const p = await seite('klang', 'de'), { ev, soll, warte, page } = p; await warte('!!TR', 5000);
  for (const [a, v] of [['h', 1], ['o', 1], ['h', 0]]) {
    const r = JSON.parse(await page.evaluate(async ([a, v]) => { const E = window.__ev, e = a === 'h' ? .2 : .27, sek = Math.ceil(e * 96 + 2), off = new OfflineAudioContext(1, 44100 * sek, 44100); window.__off = off;
      E(`window.__alt=[AC,MB,ECHO,NZ,TR,MU,OPT.voice];MU=null;MB=null;AC=window.__off;audio();MB.gain.value=.72;OPT.voice=${v};hlSpielen('s',hlZeilen(HL_STROPHEN.weidenau.${a}),'${a}',.1);hlSpielen('r',hlZeilen(HL_REFRAIN.${a}),'${a}',.1+48*${e});0`); E('[AC,MB,ECHO,NZ,TR,MU,OPT.voice]=window.__alt;0');
      const d = (await off.startRendering()).getChannelData(0), i16 = new Int16Array(d.length); let s = 0, m = 0; for (let i = 0; i < d.length; i++) { s += d[i] * d[i]; m = Math.max(m, Math.abs(d[i])); i16[i] = Math.max(-1, Math.min(1, d[i])) * 32767; }
      const u = new Uint8Array(i16.buffer); let b = ''; for (let i = 0; i < u.length; i += 32768) b += String.fromCharCode(...u.subarray(i, i + 32768)); return JSON.stringify({ db: 10 * Math.log10(s / d.length), m, pcm: btoa(b) }); }, [a, v]));
    soll(r.db > -34 && r.db < -14 && r.m < .98, `Klang ${a}, Stimme ${v}: ${r.db.toFixed(1)} dB, Spitze ${r.m.toFixed(2)}`);
    const d = Buffer.from(r.pcm, 'base64'), h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + d.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(44100, 24); h.writeUInt32LE(88200, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(d.length, 40);
    const dir = ARG.wav || OUT; fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, `lied-${a}${v ? '' : '-ohne-stimme'}.wav`), Buffer.concat([h, d]));
  } await p.ctx.close();
}
const nur = ARG.nur && String(ARG.nur).split(','), F = { de: () => ablauf('de', 'de'), en: () => ablauf('en', 'en', { fem: 1 }), handy: () => ablauf('handy', 'de', { handy: 1 }), bilder, klang };
await Promise.all(Object.keys(F).filter(k => !nur || nur.includes(k)).map(k => F[k]().catch(e => fehler.push(k + ': ' + e.stack))));
await browser.close(); server.close(); console.log(fehler.length ? 'NICHT BESTANDEN\n' + [...new Set(fehler)].join('\n') : 'BESTANDEN'); process.exit(fehler.length ? 1 : 0);
