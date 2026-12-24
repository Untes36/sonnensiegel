// Test für den Frauenchor im Titelmenü (js/titelchor.js)
// Aufruf (im Ordner tests):  node titelchor-test.mjs   (--wav=datei.wav speichert die Mischung aus dem Spiel)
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
let sperre = false; await page.route('**/titelchor.mp3', r => sperre ? r.abort() : r.continue());
const fehler = []; let n = 0;
const soll = (ok, t) => { n++; console.log(ok ? 'ok    ' : 'FEHLER', t); if (!ok) fehler.push(t); };
page.on('pageerror', e => fehler.push(String(e.stack || e)));
await page.addInitScript(() => localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: 'de', lsel: 1, txt: 3, fast: 2, mus: 3, sfx: 0, voice: 0, amb: 0, wx: 0 })));
// Alter Spielstand aus Kapitel 3, ohne jede Angabe zur Musik
const alt = JSON.parse(fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'));
await page.addInitScript(s => { if (!localStorage.getItem('sonnensiegel-v1')) localStorage.setItem('sonnensiegel-v1', JSON.stringify(s)); }, alt);
await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
const ev = c => page.evaluate(c => window.__ev(c), c);
const warte = async (c, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(c).catch(() => 0)) return true; await sleep(60); } return false; };
await sleep(400);
// Der erste Tastendruck schaltet den Ton frei
soll(await ev("mode==='title'&&!CHOR"), 'vor der ersten Berührung singt niemand');
await page.keyboard.press('ArrowDown');
soll(await warte("!!CHOR&&MU.name==='title'"), 'Chor singt im Titelmenü');
soll(await ev("CHOR_BUF.duration>=CHOR_RAND*2+CHOR_LEN&&Math.abs(TR.title.v[0].len*2*60/TR.title.bpm/2-CHOR_LEN)<1e-6"), 'Schleife ist genau zwei Durchgänge der Titelmusik lang');
await ev("window.__q=CHOR.q;document.querySelector('#mute')?.click();0"); await sleep(300);
soll(await ev("!muted||MB.gain.value<.05"), 'stumm: auch der Chor ist still');
if (await ev('muted')) await ev("document.querySelector('#mute').click();0");
// Naht: Das Stück nach dem Ende der Schleife muss genau wie ihr Anfang klingen (Abstand zur eigenen Lautstärke)
const naht = await ev(`(()=>{const d=CHOR_BUF.getChannelData(0),r=CHOR_BUF.sampleRate,a=Math.round(CHOR_RAND*r),L=Math.round(CHOR_LEN*r);let x=0,y=0;for(let i=-Math.round(.3*r);i<.3*r;i++){const p=d[a+i],q=d[a+L+i];x+=(p-q)**2;y+=p*p}return 10*Math.log10(x/y)})()`);
soll(naht < -15, `Schleife ohne hörbare Naht (Unterschied ${naht.toFixed(1)} dB)`);
// Mischung durch die echte Klangkette des Spiels
const misch = JSON.parse(await page.evaluate(async () => {
  const E = window.__ev, aus = {}; 
  for (const was of ['musik', 'chor', 'beides']) {
    const off = new OfflineAudioContext(2, 44100 * 54, 44100); window.__off = off; window.__was = was;
    E("window.__alt=[AC,MB,ECHO,NZ,TR,MU];MU=null;MB=null;AC=window.__off;audio();MB.gain.value=.72;0");
    E(`(()=>{const tr=TR.title,e=60/tr.bpm/2,dry=AC.createGain(),wet=AC.createGain();dry.connect(MB);wet.connect(ECHO);
      if(window.__was!=='chor')for(const v of tr.v)for(let b=0;b*e<54;b+=v.len)for(const ev of v.ev){const t=.1+(b+ev.t)*e;if(t<54)for(const n of ev.n)tone(v,mf(n),t,ev.d*e*.95,{dry,wet})}
      if(window.__was!=='musik'){const q=AC.createBufferSource(),g=AC.createGain();q.buffer=CHOR_BUF;q.loop=true;q.loopStart=CHOR_RAND;q.loopEnd=CHOR_RAND+CHOR_LEN;g.gain.value=CHOR_VOL;q.connect(g).connect(MB);q.start(.1,CHOR_RAND)}})();0`);
    E('[AC,MB,ECHO,NZ,TR,MU]=window.__alt;0');
    const b = await off.startRendering(), d = [b.getChannelData(0), b.getChannelData(1)]; let s = 0, p = 0;
    for (const c of d) for (const x of c) { s += x * x; p = Math.max(p, Math.abs(x)); } aus[was] = { db: 10 * Math.log10(s / d[0].length / 2), p };
    if (was === 'beides') { const i16 = new Int16Array(d[0].length * 2); for (let i = 0; i < d[0].length; i++) for (const c of [0, 1]) i16[i * 2 + c] = Math.max(-1, Math.min(1, d[c][i])) * 32767; const u = new Uint8Array(i16.buffer); let o = ''; for (let i = 0; i < u.length; i += 32768) o += String.fromCharCode(...u.subarray(i, i + 32768)); aus.pcm = btoa(o); }
  }
  return JSON.stringify(aus);
}));
const { musik, chor, beides } = misch;
soll(Math.abs(chor.db - musik.db) < 1.5 && beides.p < .99, `Lautstärke: Musik ${musik.db.toFixed(1)}, Chor ${chor.db.toFixed(1)}, zusammen ${beides.db.toFixed(1)} dB, Spitze ${beides.p.toFixed(2)}`);
if (ARG.wav) { const d = Buffer.from(misch.pcm, 'base64'), h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + d.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(44100, 24); h.writeUInt32LE(176400, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(d.length, 40); fs.writeFileSync(ARG.wav, Buffer.concat([h, d])); }
// Alter Spielstand: im Spiel ist der Chor weg
await page.keyboard.press('Enter');
soll(await warte("mode==='walk'&&!!S&&!!MU&&MU.name!=='title'"), 'alter Spielstand lädt, Ortsmusik läuft'); soll(await ev('!CHOR'), 'im Spiel singt der Chor nicht');
// Fehlende Datei: Titelmusik läuft trotzdem
sperre = true; await page.reload(); await page.waitForFunction(() => window.__ev); await sleep(400); await page.keyboard.press('ArrowDown'); await sleep(1500);
soll(await ev("!CHOR&&!!MU&&MU.name==='title'"), 'ohne Chordatei läuft die Titelmusik allein');
await browser.close(); server.close();
console.log(`\n${n - fehler.length} von ${n} in Ordnung`); fehler.forEach(f => console.log('FEHLER', f)); process.exit(fehler.length ? 1 : 0);
