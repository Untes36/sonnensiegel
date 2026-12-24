// Test für die eigene Musik der Fraktionen (js/fraktionsmusik.js)
// Aufruf (im Ordner tests):  node fraktionsmusik-test.mjs   (--wav=ordner speichert Hörproben)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const ARG = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MARKE = 'window.claude?.hot?.ready', TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  let t = fs.readFileSync(f); if (f.endsWith('start.js')) { t = String(t); const i = t.lastIndexOf(MARKE); t = t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); r.end(t);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium', args: ['--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ serviceWorkers: 'block' });
const fehler = []; let n = 0;
const soll = (ok, t) => { n++; console.log(ok ? 'ok    ' : 'FEHLER', t); if (!ok) fehler.push(t); };
page.on('pageerror', e => fehler.push(String(e.stack || e)));
await page.addInitScript(() => localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: 'de', lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 3, sfx: 0, voice: 0, amb: 0, wx: 0 })));
// Alter Spielstand aus Kapitel 3, ohne jede Angabe zur Musik
const alt = JSON.parse(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'));
await page.addInitScript(s => { if (!localStorage.getItem('sonnensiegel-v1')) localStorage.setItem('sonnensiegel-v1', JSON.stringify(s)); }, alt);
await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
const ev = c => page.evaluate(c => window.__ev(c), c);
const warte = async (c, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(c).catch(() => 0)) return true; await sleep(60); } return false; };
await sleep(500); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
soll(await warte("mode==='walk'&&!!S&&!!MU"), 'alter Spielstand lädt und Musik läuft');
const NEU = ['wurzelgrund', 'glashalle', 'imperia', 'imperiakampf', 'benedikt', 'benediktkampf'];

// Noten: Alle Stimmen gehen im selben Takt auf, keine kaputten Töne
for (const k of NEU) {
  const v = await ev(`TR['${k}'].v.map(v=>({typ:v.type,len:v.len,ok:v.ev.every(e=>v.type==='drum'||e.n.every(x=>x>20&&x<110))}))`);
  const L = v[0].len; soll(v.every(x => x.ok && L % x.len === 0), `${k}: Stimmen passen zusammen (${L} Achtel)`);
}
// Karten
const spielt = k => warte(`!!MU&&MU.name==='${k}'`, 4000);
const setz = m => ev(`(()=>{S.map='${m}';placePlayer(${m === 'glashalle' ? '9,13' : '12,13'});return 1})()`);
for (const k of ['wurzelgrund', 'glashalle']) { await setz(k); soll(await spielt(k), `Karte ${k} spielt ihr eigenes Stück`); }
// Gespräche
const satz = async (wer, erwartet, t) => { await ev(`(()=>{window.__fertig=0;run(async()=>{await say('${wer}','Eins.');await say('${wer}','Zwei.');window.__fertig=1});return 1})()`);
  await sleep(500); const vor = await ev('MU.name'); for (let i = 0; i < 6 && await ev('FM&&FM.n["' + wer + '"]<2'); i++) { await page.keyboard.press('Enter'); await sleep(250); }
  const da = await spielt(erwartet); for (let i = 0; i < 8 && !await ev('window.__fertig'); i++) { await page.keyboard.press('Enter'); await sleep(250); } return [vor, da]; };
for (const [m, w, k] of [['glashalle', 'Imperia', 'imperia'], ['burg', 'Bruder Benedikt', 'benedikt']]) {
  await setz(m); await spielt(m); await warte('!busy&&!stack.length'); const [vor, da] = await satz(w, k);
  soll(vor === m, `${w}: beim ersten Satz bleibt die Ortsmusik (${vor})`); soll(da, `${w}: ab dem zweiten Satz eigenes Stück`); soll(await spielt(m), `${w}: danach wieder ${m}`);
}
await setz('dom'); await spielt('dom'); await warte('!busy&&!stack.length'); const [, da] = await satz('Imperia', 'dom'); soll(da && await ev('!FM'), 'Kathedrale behält ihre Musik');
// Bosskämpfe
soll(await ev("bossMus(['veit'])==='orden'&&bossMus(['lyra'])==='trauer'&&bossMus(['harpyie'])==='boss'"), 'andere Bosse unverändert');
for (const [ids, k] of [[['benedikt', 'inquis'], 'benediktkampf'], [['ignacius'], 'imperiakampf']]) {
  await setz('hoehle'); await warte('!busy&&!stack.length'); await ev(`(()=>{run(()=>battle(${JSON.stringify(ids)},{boss:1,intro:'Test'}));return 1})()`);
  soll(await spielt(k), `Kampf gegen ${ids[0]} spielt ${k}`); await warte("mode==='battle'&&!!B&&!!B.en"); await sleep(1500);
  soll(await ev(`MU.name==='${k}'&&mode==='battle'`), `${k} läuft im Kampf weiter`);
  await page.reload(); await page.waitForFunction(() => window.__ev); await sleep(500); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await warte("mode==='walk'&&!!S&&!!MU&&!busy&&!stack.length");
}
// Lautstärke: jedes Stück im echten Klangcode ausgeben und mit den vorhandenen vergleichen
const klang = async (k, sek) => JSON.parse(await page.evaluate(async ([k, sek]) => {
  const E = window.__ev, off = new OfflineAudioContext(1, 44100 * sek, 44100); window.__off = off;
  E("window.__alt=[AC,MB,ECHO,NZ,TR,MU];MU=null;MB=null;AC=window.__off;audio();MB.gain.value=.72;0");
  E(`(()=>{const tr=TR['${k}'],e=60/tr.bpm/2,dry=AC.createGain(),wet=AC.createGain();dry.connect(MB);wet.connect(ECHO);
    for(const v of tr.v)for(let b=0;b*e<${sek};b+=v.len)for(const ev of v.ev){const t=.1+(b+ev.t)*e;if(t>=${sek})break;if(v.type==='drum')drum(ev.k,t,v.vol,{dry,wet});else for(const n of ev.n)tone(v,mf(n),t,ev.d*e*.95,{dry,wet})}})();0`);
  E('[AC,MB,ECHO,NZ,TR,MU]=window.__alt;0');
  const d = (await off.startRendering()).getChannelData(0); let s = 0, p = 0; const i16 = new Int16Array(d.length);
  for (let i = 0; i < d.length; i++) { s += d[i] * d[i]; p = Math.max(p, Math.abs(d[i])); i16[i] = Math.max(-1, Math.min(1, d[i])) * 32767; }
  const u = new Uint8Array(i16.buffer); let b = ''; for (let i = 0; i < u.length; i += 32768) b += String.fromCharCode(...u.subarray(i, i + 32768));
  return JSON.stringify({ db: 10 * Math.log10(s / d.length), p, pcm: btoa(b) });
}, [k, sek]));
const PAAR = { wurzelgrund: ['dorf', 'wald', 'garten'], glashalle: ['kessel', 'moor'], imperia: ['wald', 'koenig'], benedikt: ['kloster', 'dom'], imperiakampf: ['boss', 'orden'], benediktkampf: ['boss', 'orden'] };
const db = {}; const laut = async k => db[k] ??= (await klang(k, 20)).db;
for (const k of NEU) {
  const r = await klang(k, ARG.wav ? Math.ceil(await ev(`TR['${k}'].v[0].len*30/TR['${k}'].bpm`)) + 3 : 20), v = []; for (const a of PAAR[k]) v.push(await laut(a));
  const m = v.reduce((a, b) => a + b) / v.length;
  soll(r.p < .99 && Math.abs(r.db - m) < 3.5, `${k}: Lautstärke ${r.db.toFixed(1)} dB, Vergleich ${v.map(x => x.toFixed(1)).join(' / ')}, Spitze ${r.p.toFixed(2)}`);
  if (ARG.wav) { const d = Buffer.from(r.pcm, 'base64'), h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + d.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(44100, 24); h.writeUInt32LE(88200, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(d.length, 40);
    fs.mkdirSync(ARG.wav, { recursive: true }); fs.writeFileSync(path.join(ARG.wav, k + '.wav'), Buffer.concat([h, d])); }
}
await browser.close(); server.close();
console.log(`\n${n - fehler.length} von ${n} in Ordnung`); fehler.forEach(f => console.log('FEHLER', f)); process.exit(fehler.length ? 1 : 0);
