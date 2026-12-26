// Prüft die lebendigen Gesichter (js/lebendig.js): Gefühl aus dem Text, Blinzeln, Mund, Tränen, alter Spielstand, Englisch, Aufräumen nach dem Gespräch.
// Aufruf: node tests/lebendig-test.mjs   (rund 40 Sekunden; Bilder in tests/ergebnis/lebendig)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.join(HIER, '..'), EINSTIEG = 'window.claude?.hot?.ready', OUT = path.join(HIER, 'ergebnis', 'lebendig'); fs.mkdirSync(OUT, { recursive: true });
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(REPO, p);
  if (!f.startsWith(path.resolve(REPO)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  let t = fs.readFileSync(f); if (p === '/js/start.js') { t = t.toString(); const i = t.lastIndexOf(EINSTIEG); t = t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); } r.end(t);
});
await new Promise(r => server.listen(0, r));
const b = await chromium.launch(), fehler = [], stand = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8'), ok = (w, x) => { console.log(x ? '✓' : '✗', w); if (!x) fehler.push(w); };
for (const [name, lang, vp] of [['pc-de', 'de', { width: 1280, height: 800 }], ['handy-en', 'en', { width: 390, height: 844 }]]) {
  const c = await b.newContext({ viewport: vp, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await c.addInitScript(([l, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 1, mus: 0, sfx: 0, voice: 0 })); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [lang, stand]);
  const p = await c.newPage(); p.on('pageerror', e => ok('Seitenfehler: ' + e.message, false)); p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && ok('Konsole: ' + m.text(), false));
  const ev = x => p.evaluate(q => window.__ev(q), x), warte = ms => p.waitForTimeout(ms);
  await p.goto(`http://127.0.0.1:${server.address().port}/`); await p.waitForFunction(() => window.__ev); await warte(500);
  if (name === 'pc-de') {
    const m = JSON.parse(await ev(`JSON.stringify(['Haha! Das ist wunderbar!','Verräter! Dafür wirst du büßen!','Es tut mir leid. Mein Sohn ist tot.','Ich habe keine Angst.','Der Weg führt nach Süden.','Vorsicht, hier ist es gefährlich.'].map(t=>{const m=miene(t);return m.ex+(m.stark>.45?'!':'')}))`));
    ok('Gefühle aus dem Text: ' + m.join(', '), m.join() === 'freundlich!,wuetend!,traurig!,neutral,neutral,ernst');
    const quelle = fs.readdirSync(path.join(REPO, 'js')).filter(f => f !== 'lebendig.js').map(f => fs.readFileSync(path.join(REPO, 'js', f), 'utf8')).join('').replace(/\\'/g, "'");
    const fest = JSON.parse(await ev('JSON.stringify(Object.keys(LE_FEST))')).filter(t => !quelle.includes(t)); ok('Schlüsselsätze stehen noch im Spiel' + (fest.length ? ': ' + fest : ''), !fest.length);
    // Jede Figur lebt drei Sekunden im Schnelldurchlauf
    const n = await ev(`(()=>{S=newState();const f=id=>BASE[id]?lookOf(mkMember(id,10)):LK[id]?{...LK[id],fid:id}:{...rbLook(),nf:id},aus=[];let n=0;for(const id of[...Object.keys(BASE),...Object.keys(NF)])for(const sh of[0,1]){if(sh&&n%6)continue;n++;const c=document.createElement('canvas');document.body.append(c);const h=lebendig(c,{o:f(id),sh},{text:'Haha! Es tut mir so leid. Verräter, dafür wirst du büßen!'});if(!h){aus.push(id);c.remove();continue}LE.L.delete(h.l);const t=performance.now();for(let i=0;i<14;i++)leMalen(h.l,t+i*210,60);c.remove()}return n+(aus.length?' ohne Leben: '+aus:'')})()`);
    ok('Figuren belebt: ' + n, !/ohne/.test(n));
  }
  // Alter Spielstand
  await ev(`(()=>{S=JSON.parse(localStorage.getItem('sonnensiegel-v1'));return 1})()`); await p.reload(); await p.waitForFunction(() => window.__ev); await warte(800);
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await warte(2500); ok(name + ': alter Spielstand läuft', await ev('!!S&&mode==="walk"'));
  for (const [i, w, t] of [[1, 'Kael', 'Haha! Ich danke dir. Das ist wunderbar!'], [2, 'Brann', 'Verräter! Dafür wirst du büßen!'], [3, 'Mara', '...Das ist seine Schrift.'], [4, 'Nox', '*knurrt leise*'], [5, 'Schattenkind', 'Bitte... tu uns nichts...']]) {
    await ev(`(say(${JSON.stringify(w)},${JSON.stringify(t)}),0)`); const s = [];
    // Der Haken: verschiedene Bilder heißen, das Gesicht bewegt sich
    for (let k = 0; k < 14; k++) { await warte(130); s.push(await ev(`(()=>{const c=document.querySelector('.dlg .por');if(!c)return'';const l=[...LE.L].find(l=>l.c===c);return l?l.key:''})()`)); if (k === 5) await p.screenshot({ path: path.join(OUT, `${name}-${i}.png`) }); }
    const v = new Set(s).size; ok(`${name}: ${w} lebt (${v} verschiedene Bilder)`, v > 6);
    if (i === 3) { await warte(1300); await p.screenshot({ path: path.join(OUT, `${name}-3b.png`) }); }
    await p.keyboard.press('Enter'); await warte(120); if (await ev(`!!document.querySelector('.dlg')`)) { await p.keyboard.press('Enter'); await warte(120); }
  }
  await warte(400); ok(name + ': nach dem Gespräch läuft nichts weiter', await ev('LE.L.size===0||[...LE.L].every(l=>l.c.isConnected&&!l.c.closest(".dlg"))'));
  // Ausrüstung, Sprechblase unterwegs, Siegel-Moment
  await ev(`(equipMember(S.party[0]),0)`); await warte(900); ok(name + ': Gesicht in der Ausrüstung lebt', await ev(`[...LE.L].some(l=>l.c.classList.contains('eqpor'))`)); await p.screenshot({ path: path.join(OUT, name + '-ausr.png') }); await p.keyboard.press('Escape'); await warte(300);
  await ev(`(uwStart({id:'probe',ids:[],k:[0,9],z:[[Object.keys(UW_WER).find(k=>UW_WER[k]===S.party[1].id),'Haha! Das ist wunderbar!']]}),0)`); await warte(900); ok(name + ': Sprechblase unterwegs lebt', await ev(`[...LE.L].some(l=>l.c.closest('.uw'))`)); await p.screenshot({ path: path.join(OUT, name + '-uw.png') });
  await ev(`(S.seal=true,sealGlimpse('mara','Mara. Es ist Mara.'),0)`); await warte(4200); await p.screenshot({ path: path.join(OUT, name + '-siegel.png') }); ok(name + ': Siegel-Moment lebt', await ev(`[...LE.L].filter(l=>l.c.closest('.vision')).length===2`)); await p.keyboard.press('Enter');
  console.log('  Zeichenzeit im Mittel', await ev('LE.ms.toFixed(1)+" ms"')); await c.close();
}
console.log(fehler.length ? fehler.length + ' Fehler' : 'Alles in Ordnung'); await b.close(); server.close(); process.exit(fehler.length ? 1 : 0);
