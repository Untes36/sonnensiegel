// Schnelle Probekämpfe für die Balance auf allen vier Schwierigkeiten
// Aufruf (im Ordner tests):  node balance-test.mjs [--n=30] [--grad=0,1,2,3] [--nur=benedikt,hexe] [--json=datei] [--bund=kreis|daemmerung] [--gestalt] [--ng=1]
// --gestalt: Kael und Nox verwandeln sich in Runde 1 (die Gegner geraten in Panik); --ng: Durchgang von Neues Spiel+ (Stufe 21 und Ausrüstung vom Ende des ersten Durchgangs)
// --fluch=blutzoll,witwenmacher: wer eine dieser verbotenen Waffen führen kann, trägt sie (ab Kapitel 2)
// --satz=an|aus: jeder trägt die beste passende Ausrüstung seines Kapitels, mit Bonus oder ohne ihn (zum Vergleich)
// --tausch=brann:hasel: in jeder Gruppe Brann durch Hasel ersetzen, für den Vergleich zweier Gefährten
// Die Kämpfe laufen im echten Spielcode, nur ohne Bilder und Wartezeiten.
// Zwei Spielweisen: „auto“ (Auto-Knopf im Spiel) und „klug“ (nutzt Techniken, heilt, wehrt angekündigte Angriffe ab).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HIER, '..');
const ARG = Object.fromEntries(process.argv.slice(2).map(a => { const [k, ...v] = a.replace(/^--/, '').split('='); return [k, v.length ? v.join('=') : true]; }));
const N = +(ARG.n || 30), GRADE = String(ARG.grad || '0,1,2,3').split(',').map(Number), BUND = ARG.bund || '', GESTALT = ARG.gestalt ? 1 : 0, NG = +(ARG.ng || 0), SATZ = ARG.satz ? String(ARG.satz) : '', FLUCH = ARG.fluch ? String(ARG.fluch).split(',') : [], TAUSCH = ARG.tausch ? String(ARG.tausch).split(':') : null, NUR = ARG.nur ? String(ARG.nur).split(',') : null;
const NAME = ['Leicht', 'Normal', 'Schwer', 'Alptraum'];

const EINSTIEG = 'window.claude?.hot?.ready';
const haken = t => { const i = t.lastIndexOf(EINSTIEG); return i < 0 ? t : t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p);
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  if (f.endsWith('.js') && path.dirname(f) === path.join(REPO, 'js')) { r.writeHead(200, { 'content-type': TYP['.js'] }); r.end(haken(fs.readFileSync(f, 'utf8')).replace('const sleep=', 'let sleep=').replace('const gnVon=', 'let gnVon=')); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL_ = `http://127.0.0.1:${server.address().port}/`;

/* Kämpfe: lv = übliche Stufe an dieser Stelle; g = Gruppe; r = Weg ohne Siegel; kette = mehrere Kämpfe hintereinander; rast = dazwischen voll heilen */
const A = ['kael', 'lyra', 'brann', 'wolf'], C3 = ['kael', 'ivette', 'brann', 'wolf'], C3C = ['kael', 'cassian', 'brann', 'wolf'], R = ['kael', 'lyra', 'morla', 'wolf'];
const F = [
  { k: 'kraehenkoenigin', map: 'wacht', ch: 1, lv: 4, g: A }, { k: 'jost', map: 'feld', ch: 1, lv: 4, g: A, en: ['bandit', 'jost', 'banditin'] },
  { k: 'hirte', map: 'dorf', ch: 1, lv: 5, g: A }, { k: 'aschwurm', map: 'kessel', ch: 2, lv: 7, g: A }, { k: 'hauke', map: 'bucht', ch: 2, lv: 8, g: A },
  { k: 'rittmeister', map: 'kessel', ch: 2, lv: 10, g: A }, { k: 'rittmeister-k3', map: 'kessel', ch: 3, lv: 13, g: C3, en: ['rittmeister'] }, { k: 'reiter-moor', map: 'moor', ch: 2, lv: 9, g: A, en: ['schattenreiter', 'schattenhund'] },
  { k: 'kgkeiler', map: 'feld', ch: 2, lv: 8, g: A }, { k: 'kgfaehr', map: 'moor', ch: 2, lv: 9, g: A }, { k: 'kgghul', map: 'kessel', ch: 2, lv: 9, g: A }, { k: 'kgwurm', map: 'pass', ch: 2, lv: 10, g: A },
  { k: 'kgsack', map: 'wald', ch: 3, lv: 13, g: C3 }, { k: 'kghirsch', map: 'garten', ch: 3, lv: 13, g: C3 }, { k: 'kgjaegerin', map: 'feld', ch: 3, lv: 14, g: C3 },
  { k: 'gkecho', map: 'moor', ch: 2, lv: 9, g: A }, { k: 'runhild', map: 'bucht', ch: 2, lv: 9, g: A }, { k: 'runhild-k3', map: 'bucht', ch: 3, lv: 13, g: C3, en: ['runhild'] },
  { k: 'grimbald', map: 'mine', ch: 3, lv: 13, g: C3, en: ['ritter', 'grimbald'] }, { k: 'balduin', map: 'bucht', ch: 3, lv: 13, g: C3 }, { k: 'heimweh', map: 'archiv', ch: 3, lv: 13, g: C3 },
  { k: 'gunnar', map: 'pass', ch: 2, lv: 9, g: A }, { k: 'bertold', map: 'moor', ch: 2, lv: 9, g: A }, { k: 'koloss', map: 'kerker', ch: 2, lv: 10, g: A },
  { k: 'hexe', map: 'wald', ch: 2, lv: 10, g: A },
  { k: 'archivar', map: 'archiv', ch: 3, lv: 12, g: C3 }, { k: 'minenwyrm', map: 'mine', ch: 3, lv: 14, g: C3 }, { k: 'tarek', map: 'feld', ch: 3, lv: 12, g: C3 },
  { k: 'veit', map: 'dorf', ch: 3, lv: 13, g: C3 }, { k: 'kasimir', map: 'stadt', ch: 3, lv: 13, g: C3 }, { k: 'knochenbanner', map: 'moor', ch: 3, lv: 13, g: C3 }, { k: 'dornmutter', map: 'garten', ch: 3, lv: 13, g: C3 },
  { k: 'innebel', map: 'inselmeer', ch: 3, lv: 13, g: C3 }, { k: 'ubskadi', map: 'pass', ch: 3, lv: 13, g: C3, en: ['ubskadi'] }, { k: 'ubskadi-frueh', map: 'pass', ch: 3, lv: 11, g: C3, en: ['ubskadi'] }, { k: 'inharms', map: 'inselmeer', ch: 3, lv: 13, g: C3, en: ['inharms', 'inmatrose', 'inmatrose'] }, { k: 'inharms-weg', map: 'inselmeer', ch: 4, lv: 20, g: R, r: 1, en: ['inharms', 'inmatrose', 'inmatrose'] }, { k: 'intang', map: 'moewenholm', ch: 3, lv: 13, g: C3, en: ['tangritter', 'tangritter'] },
  { k: 'invorsaenger', map: 'glockenholm', ch: 3, lv: 16, g: C3 }, { k: 'invorsaenger-weg', map: 'glockenholm', ch: 4, lv: 20, g: R, r: 1, en: ['invorsaenger'] },
  { k: 'steinwaechter', map: 'klamm', ch: 3, lv: 14, g: C3 }, { k: 'huegelkoenig', map: 'grab', ch: 3, lv: 18, g: C3 },
  { k: 'rattenkoenig', map: 'kornkeller', ch: 3, lv: 13, g: C3 }, { k: 'schattenpaar', map: 'unterstadt', ch: 3, lv: 13, g: C3 }, { k: 'hungerkoenigin', map: 'korn', ch: 3, lv: 14, g: C3 }, { k: 'torhauptmann', map: 'unterstadt', ch: 3, lv: 14, g: C3 },
  { k: 'barrikade', map: 'unterstadt', ch: 3, lv: 13, g: C3, en: ['hungerschatten', 'fackelgeist', 'hungerschatten'] },
  { k: 'lyra', map: 'hoehle', ch: 4, lv: 15, g: C3 }, { k: 'benedikt', map: 'hoehle', ch: 4, lv: 15, g: C3, en: ['benedikt', 'inquis'] }, { k: 'benedikt-ohne-heilerin', map: 'hoehle', ch: 4, lv: 15, g: C3C, en: ['benedikt', 'inquis'] },
  { k: 'ignacius', map: 'hoehle', ch: 4, lv: 15, g: C3 }, { k: 'ignacius-ohne-heilerin', map: 'hoehle', ch: 4, lv: 15, g: C3C, en: ['ignacius'] },
  { k: 'ungenannt', map: 'lindenanger', ch: 4, lv: 17, g: R, r: 1 }, { k: 'rittertobi', map: 'lindenanger', ch: 4, lv: 17, g: R, r: 1 }, { k: 'wiegenkind', map: 'morgenhang', ch: 4, lv: 18, g: R, r: 1 },
  { k: 'wulfhart', map: 'feld', ch: 4, lv: 17, g: R, r: 1 }, { k: 'aurelian', map: 'dom', ch: 4, lv: 19, g: R, r: 1 },
  { k: 'magnus', map: 'dom', ch: 4, lv: 19, g: R, r: 1, en: ['magnus', 'wolfsritter', 'kriegswolf'] }, { k: 'mondlose', map: 'dom', ch: 4, lv: 20, g: R, r: 1 },
  { k: 'sternkoloss', map: 'turm', tf: 5, ch: 4, lv: 16, g: R, r: 1 }, { k: 'sturmkoenigin', map: 'turm', tf: 10, ch: 4, lv: 22, g: R, r: 1 }, { k: 'urdrache', map: 'klamm', ch: 4, lv: 25, g: R, r: 1 },
  // Wächter als Gegner; ruf-…: derselbe Kampf, aber ein Wächter kommt in Runde 1 zu Hilfe
  { k: 'wvesper', map: 'kessel', ch: 2, lv: 10, g: A }, { k: 'wilvar', map: 'stadt', ch: 2, lv: 10, g: A }, { k: 'wlinnar', map: 'wald', ch: 3, lv: 13, g: C3 }, { k: 'wmarun', map: 'bucht', ch: 3, lv: 13, g: C3 },
  { k: 'wodrun', map: 'klamm', ch: 4, lv: 17, g: R, r: 1 }, { k: 'wysmera', map: 'wald', ch: 3, lv: 25, g: C3 },
  // Geheime Bosse (js/geheimboss.js): freiwillig, sollen deutlich schwerer sein als alle anderen Kämpfe derselben Stufe
  ...[['gbglocke', 'bucht'], ['gbstern', 'pass'], ['gbspiegel', 'moor']].flatMap(([k, map]) => [{ k, map, ch: 3, lv: 14, g: C3 }, { k: k + '-weg', map, ch: 4, lv: 20, g: R, r: 1, en: [k] }]),
  { k: 'ehwalram', map: 'moor', ch: 2, lv: 9, g: A }, { k: 'ehwalram-cassian', map: 'moor', ch: 2, lv: 9, g: C3C, en: ['ehwalram'] }, { k: 'ehwalram-spaeter', map: 'moor', ch: 3, lv: 13, g: C3, en: ['ehwalram'] }, { k: 'ehwalram-weg', map: 'moor', ch: 4, lv: 20, g: R, r: 1, en: ['ehwalram'] },
  // Rhovan am Hain; rw…: die Jäger seines Rudels, sie sollen schwerer sein als der stärkste Überfall der Schattenreiter (reiter-drei)
  { k: 'wrhovan', map: 'wald', ch: 3, lv: 13, g: C3 }, { k: 'rwblut', map: 'feld', ch: 3, lv: 13, g: C3 }, { k: 'rwbleich', map: 'feld', ch: 3, lv: 13, g: C3 }, { k: 'rwkette', map: 'feld', ch: 3, lv: 13, g: C3 },
  { k: 'reiter-drei', map: 'feld', ch: 3, lv: 13, g: C3, en: ['schattenreiter', 'schattenreiter', 'schattenreiter'] },
  // Silbergilde: jede Gruppe soll schwerer sein als gleich viele Schattenreiter (reiter-zwei, reiter-drei)
  { k: 'reiter-zwei', map: 'feld', ch: 2, lv: 9, g: A, en: ['schattenreiter', 'schattenreiter'] }, { k: 'silber-zwei', map: 'feld', ch: 2, lv: 9, g: A, en: ['silberjaeger', 'silberjaegerin'] }, { k: 'silber-zwei-alt', map: 'feld', ch: 2, lv: 9, g: A, en: ['silberjaeger', 'silberveteran'] },
  // Weißdorngilde: dieselben Kämpfe mit drei Vierteln der Kraft
  { k: 'dorn-zwei', map: 'feld', ch: 2, lv: 9, g: A, en: ['vampirjaeger', 'vampirjaegerin'] }, { k: 'dorn-drei', map: 'feld', ch: 3, lv: 13, g: C3, en: ['vampirjaeger', 'vampirjaegerin', 'vampirveteran'] }, { k: 'vampirmeister', map: 'feld', ch: 3, lv: 13, g: C3 },
  { k: 'adalbert-k2', map: 'nimmerkeller', ch: 2, lv: 10, g: A, en: ['adalbert'] }, { k: 'adalbert', map: 'nimmerkeller', ch: 3, lv: 13, g: C3 }, { k: 'adalbert-k4', map: 'nimmerkeller', ch: 4, lv: 20, g: R, r: 1, en: ['adalbert'] },
  // Pfandhaus (js/hexenboss.js): die Namenlose ab Kapitel 3, der Gläubiger ab Kapitel 4, freiwillig und schwerer als Aurelian
  { k: 'hznamenlos', map: 'moor', ch: 3, lv: 13, g: C3 }, { k: 'hzglaeubiger', map: 'pfandkeller', ch: 4, lv: 17, g: C3 }, { k: 'hzglaeubiger-spaet', map: 'pfandkeller', ch: 4, lv: 20, g: R, r: 1, en: ['hzglaeubiger'] },
  { k: 'silber-drei', map: 'feld', ch: 3, lv: 13, g: C3, en: ['silberjaeger', 'silberjaegerin', 'silberveteran'] }, { k: 'silbermeisterin', map: 'feld', ch: 3, lv: 13, g: C3 }, { k: 'silbermeisterin-k2', map: 'feld', ch: 2, lv: 10, g: A, en: ['silbermeisterin'] },
  ...['vesper', 'ilvar', 'linnar', 'marun', 'vharn', 'aelis', 'odrun', 'ysmera', 'rhovan'].map(id => ({ k: 'ruf-' + id, map: 'dom', ch: 4, lv: 19, g: R, r: 1, en: ['aurelian'], ruf: id })),
  // Alte Bekannte (js/altebekannte.js), ohne die Hilfe von Jost und Gesa gerechnet
  { k: 'ab-wanka', map: 'feld', ch: 3, lv: 13, g: C3, en: ['abwanka', 'raeuber'] }, { k: 'ab-marit', map: 'bucht', ch: 3, lv: 13, g: C3, en: ['abmarit', 'abfischer', 'abfischer'] }, { k: 'ab-jost', map: 'feld', ch: 3, lv: 13, g: C3, en: ['raeuber', 'raeuber', 'raeuber'] }, { k: 'ab-gesa', map: 'wald', ch: 3, lv: 13, g: C3, en: ['inquis', 'ritter', 'ritter'] }, { k: 'ab-faehr', map: 'pass', ch: 3, lv: 13, g: C3, en: ['kgfaehr'] },
  // Gruppen und normale Kämpfe
  { k: 'w-feld', map: 'feld', ch: 1, lv: 2, g: A, enc: 1 }, { k: 'w-wacht', map: 'wacht', ch: 1, lv: 3, g: A, enc: 1 }, { k: 'w-kessel', map: 'kessel', ch: 2, lv: 6, g: A, enc: 1 },
  { k: 'w-bucht', map: 'bucht', ch: 2, lv: 7, g: A, enc: 1 },  { k: 'w-sirenen', map: 'bucht', ch: 2, lv: 7, g: A, en: ['sirene', 'sirenep'] }, { k: 'w-sirenen-zwei', map: 'bucht', ch: 2, lv: 7, g: A, en: ['sirene', 'sirene'] }, { k: 'w-sirenen-drei', map: 'bucht', ch: 2, lv: 7, g: A, en: ['sirene', 'sirene', 'sirenep'] }, { k: 'w-mondsirene', map: 'bucht', ch: 2, lv: 7, g: A, en: ['sirenem'] }, { k: 'w-pass', map: 'pass', ch: 2, lv: 8, g: A, enc: 1 }, { k: 'w-moor', map: 'moor', ch: 2, lv: 8, g: A, enc: 1 }, { k: 'w-kerker', map: 'kerker', ch: 2, lv: 9, g: A, enc: 1 }, { k: 'w-wald', map: 'wald', ch: 2, lv: 9, g: A, enc: 1 },
  { k: 'w-garten', map: 'garten', ch: 3, lv: 12, g: C3, enc: 1 }, { k: 'w-archiv', map: 'archiv', ch: 3, lv: 11, g: C3, enc: 1 }, { k: 'w-mine', map: 'mine', ch: 3, lv: 12, g: C3, enc: 1 }, { k: 'w-klamm', map: 'klamm', ch: 3, lv: 13, g: C3, enc: 1 }, { k: 'w-grab', map: 'grab', ch: 3, lv: 17, g: C3, enc: 1 }, { k: 'w-hoehle', map: 'hoehle', ch: 4, lv: 15, g: C3, enc: 1 }, { k: 'w-dom', map: 'dom', ch: 4, lv: 19, g: R, r: 1, enc: 1 },
  // Gebietsgegner: die schwerste Gruppe je Gebiet, zum Vergleich mit w-…
  { k: 'gg-feld', map: 'feld', ch: 1, lv: 2, g: A, en: ['scheuche', 'schleim'] },
  { k: 'gg-wacht', map: 'wacht', ch: 1, lv: 3, g: A, en: ['rostwache', 'kraehe'] },
  { k: 'gg-kessel', map: 'kessel', ch: 2, lv: 6, g: A, en: ['glutgeist', 'glutgeist'] },
  { k: 'gg-pass', map: 'pass', ch: 2, lv: 8, g: A, en: ['eisgeist', 'eisgeist'] },
  { k: 'gg-moor', map: 'moor', ch: 2, lv: 8, g: A, en: ['moorhexe', 'moorhexe'] },
  { k: 'gg-kerker', map: 'kerker', ch: 2, lv: 9, g: A, en: ['eisenjungfrau', 'skelett'] },
  { k: 'gg-wald', map: 'wald', ch: 2, lv: 9, g: A, en: ['nebeleule', 'nebeleule'] },
  { k: 'gg-garten', map: 'garten', ch: 3, lv: 12, g: C3, en: ['alraune', 'alraune'] },
  { k: 'gg-archiv', map: 'archiv', ch: 3, lv: 11, g: C3, en: ['buchbeisser', 'buchbeisser'] },
  { k: 'gg-mine', map: 'mine', ch: 3, lv: 12, g: C3, en: ['kristallskorpion', 'kristallskorpion'] },
  { k: 'gg-klamm', map: 'klamm', ch: 3, lv: 13, g: C3, en: ['fangbluete', 'fangbluete'] },
  { k: 'gg-grab', map: 'grab', ch: 3, lv: 17, g: C3, en: ['grabwicht', 'grabwicht'] },
  { k: 'gg-hoehle', map: 'hoehle', ch: 4, lv: 15, g: C3, en: ['grottenolm', 'grottenolm'] },
  { k: 'gg-dom', map: 'dom', ch: 4, lv: 19, g: R, r: 1, en: ['marmorengel', 'waechter'] },
  { k: 'inquisition', map: 'stadt', ch: 3, lv: 13, g: C3, en: ['inquis', 'ritter', 'inquis'] }, { k: 'halbwoelfe', map: 'wald', ch: 3, lv: 12, g: C3, en: ['halbwolf', 'halbwoelfin'] }, { k: 'werwolf', map: 'wald', ch: 3, lv: 12, g: C3 }, { k: 'vampire', map: 'wald', ch: 3, lv: 12, g: C3, en: ['vampir', 'vampirin'] },
  { k: 'reiter', map: 'feld', ch: 3, lv: 13, g: C3, en: ['schattenreiter'] }, { k: 'wolfsjagd', map: 'feld', ch: 4, lv: 17, g: R, r: 1, en: ['wolfsritter', 'wolfsritterin', 'kriegswolf'] },
  { k: 'zu-zweit', map: 'feld', ch: 4, lv: 15, g: ['kael', 'lyra'], r: 1, en: ['ritter', 'inquis'] }, { k: 'tarek-allein-2', map: 'tt_bucht', ch: 3, lv: 12, g: ['tarek'], en: ['ritter', 'ritter'] }, { k: 'tarek-allein-3', map: 'tt_pass', ch: 3, lv: 12, g: ['tarek'], en: ['ritter', 'ritter', 'ritter'] },
  { k: 'tarek-allein-schatten', map: 'tt_moor', ch: 3, lv: 12, g: ['tarek'], en: ['schatten', 'schatten'] },
  { k: 'arena-bronze', map: 'stadt', ch: 2, lv: 10, g: A, arena: 0 }, { k: 'arena-silber', map: 'stadt', ch: 3, lv: 20, g: C3, arena: 1 }, { k: 'arena-gold', map: 'stadt', ch: 4, lv: 30, g: C3, arena: 2 },
  { k: 'finale-kette', map: 'dom', ch: 4, lv: 19, g: R, r: 1, rast: 1, kette: [['aurelian'], ['magnus', 'wolfsritter', 'kriegswolf'], ['mondlose']] },
].filter(f => !NUR || NUR.some(n => f.k === n || n.endsWith('*') && f.k.startsWith(n.slice(0, -1))));
if (TAUSCH) for (const f of F) f.g = f.g.map(id => id === TAUSCH[0] ? TAUSCH[1] : id);

const SIM = `
window.setTimeout=()=>0;
const leer=async()=>{};
sleep=leer;anim=leer;bmsg=leer;swirl=leer;fadeTo=leer;bossIntro=leer;winBattle=leer;lbCut=leer;fxOrb=leer;lungeE=async(e,t,hit)=>{await hit()};
meleeP=async(u,t,hit)=>{await hit()};castP=leer;uncastP=leer;castE=leer;realTalk=leer;firstFightTalk=leer;singLied=()=>0;
for(const f of ['eff','burst','shake','zoom','fx','sfx','music','updPanel','note','quiet','healFx','knock','achCheck','spdBtn','toast','save','buzzL'])try{eval(f+'=()=>{}')}catch(e){}
try{rnd}catch(e){}
waCut=leer;
S=newState();S.flags.planTipp=1;S.flags.fb=1;
// Ausrüstung, die man bis hierhin kaufen kann; kn: ein Kapitel hinterher
window.__ruest=(m,ch)=>{const best=(s,f)=>{let b=null;for(const k in EQ){const q=EQ[k];if(q.s!==s||!q.p||!q.who.includes(m.id)||(q.ch||1)>ch||q.p>[0,130,270,430,620][ch])continue;if(!b||f(q)>f(EQ[b]))b=k}return b};
  const mag=['lyra','ivette','morla','hasel','levin'].includes(m.id),w=best('w',q=>mag?(q.mag||0):(q.atk||0)+(q.mag||0)*.3),a=best('a',q=>q.def+(mag?(q.mag||0):0)),h=best('h',q=>(q.def||0)+(mag?(q.mag||0)*1.5:0));
  const alt={...DEF_EQ[m.id]},wert=k=>k&&EQ[k]?mag?(EQ[k].mag||0)+(EQ[k].def||0)*.5:(EQ[k].atk||0)+(EQ[k].def||0):-1;
  m.eq={...alt};for(const[s,k]of[['w',w],['a',a],['h',h]])if(wert(k)>wert(alt[s]))m.eq[s]=k};
/* ---------- Kluge Spielweise ---------- */
const EIN={morgenklinge:2.9,eichenfaust:2.8,neumond:2.75,titanenhieb:3.2,vorhang:3.6,prismenklinge:['m',3],kehlbiss:2.7,blutsarg:['m',2.65],dornenstich:['m',1.7],wurzelgriff:['m',1.75],saatkorn:['m',2.7],licht:1.7,schattenhieb:1.7,rankenhieb:1.7,mondsichel:2.2,mondspeer:['m',2.2],wurzelspeer:['m',2.2],sonnenspeer:['m',2.2],sturm:1.9,wucht:1.72,glut:1.6,lanze:1.65,sonnenlanze:2.6,klingenstoss:1.8,biss:1.6,reissen:2.2,nachtjagd:3.2,schulter:1.7,schwur:3.1,frostklinge:1.6,hinterhalt:2.4,giftklinge:1.4,laeut:['m',1.9],frost:['m',2.1],feuerball:['m',2],seelenraub:['m',1.2],speerwurf:1.84,himmelsspeer:2.4,schildstoss:1.05,dreischlag:2.7,sonnenkreuz:2.1,hornissen:2.1,schattenbild:2.1,helmspalter:1.8,heiligeflamme:['m',2.1],sturmtanz:2.5,schattenschritt:2.4,schemenlauf:2.2,scherbentanz:2.2},
 ALLE={polarlicht:['m',1.6],dreifluch:['m',2],walkuerenritt:1.6,wildejagd:1.65,phalanx:1.6,kessellichter:1.75,waldriese:['m',1.75],blaettersturm:['m',1.45],bluetenmeer:['m',1.8],schattenflut:['m',1.6],dornensturm:['m',1.6],schwarzmond:['m',1.7],waldzorn:['m',2.1],urteil:['m',1.6],sonnenzorn:['m',2.1],wirbel:.85,erdstoss:1,rudel:1.1,ansturm:.95,dolchregen:1.5,kesselschwur:1.05,hexenkessel:['m',1.5],kettenblitz:['m',1.2],sternlicht:['m',1.4],lichtregen:['m',1.15],speerflug:1.2,schildwurf:1.15,goldketten:['m',1.35],hirschruf:['m',1.4],sichelregen:['m',1.6],eisblumen:['m',1.35],glutspalte:1.4,rabenschwarm:['m',1.3],glockenschlag:['m',1.35],donnerhieb:1.45,silberfaeden:1.35,frostatem:1.35};
const wert=(m,t,x,el)=>{let d=Array.isArray(x)?m.st.mag*x[1]-t.st.def*.25:m.st.atk*x-t.st.def*.5;if(el){if((t.d.wk||[]).includes(el))d*=1.6;else if((t.d.rs||[]).includes(el))d*=.5}return Math.max(1,d*bufM(m,t,Array.isArray(x)))};
const besteTat=(m,ziel,boss)=>{const ks=skillsOf(m).filter(k=>SK[k].mp<=m.mp),en=aliveEn(),z=ziel||en.slice().sort((a,b)=>(a.d.boss?1:0)-(b.d.boss?1:0)||a.hp-b.hp)[0];let b={d:wert(m,z,1),c:{type:'atk',t:z}};
  if(!boss&&m.mp<m.st.mmp*.4)return b;
  const heiler=ks.some(k=>k==='heil'||k==='segen');
  for(const k of ks){if(heiler&&m.mp-SK[k].mp<m.st.mmp*.3)continue;
    if(k==='saatkorn'&&(z.saatD||z.hp<z.mhp*.12))continue;
    if(EIN[k]){const d=wert(m,z,EIN[k],SK[k].el)*(meister(m,k)?HS_KRAFT:1);if(d>b.d*1.12)b={d,c:{type:'sk',k,t:z}}}
    else if(ALLE[k]){const d=en.reduce((a,t)=>a+Math.min(t.hp,wert(m,t,ALLE[k],SK[k].el)*(meister(m,k)?HS_KRAFT:1)),0);if(d>b.d*1.12)b={d,c:{type:'sk',k}}}}
  return b};
window.__klug=m=>{const it=S.items,ks=skillsOf(m),kann=k=>ks.includes(k)&&m.mp>=SK[k].mp,al=alivePa(),en=aliveEn(),boss=en.some(e=>e.d.boss),plan=(B.cmds||[]).map(x=>x.c),schon=f=>plan.some(f),tot=B.pa.find(x=>x.hp<=0&&!schon(c=>c.t===x));
  if(ks.includes('wiegenlied')&&(B.lied||0)<3)return{type:'sk',k:'wiegenlied'};
  if(tot){if(kann('hoffnung'))return{type:'sk',k:'hoffnung'};for(const k of['auferst','weckruf'])if(kann(k))return{type:'sk',k,t:tot};if(it.feder>0)return{type:'it',k:'feder',t:tot}}
  const pl=en.find(e=>e.plan&&B.runde>e.plan.r),trifft=x=>pl&&(pl.plan.f.a==='alle'||pl.plan.t===x),grenze=x=>trifft(x)?.7:.45;
  const tief=al.filter(x=>x.hp<x.st.mhp*grenze(x)&&!schon(c=>c.k==='segen'||c.k==='hoffnung'||c.heilt===x)).sort((a,b)=>a.hp/a.st.mhp-b.hp/b.st.mhp);
  if(tief.length){const l=tief[0];
    if(tief.length>1)for(const k of['hoffnung','segen','wurzelheilung'])if(kann(k))return{type:'sk',k};
    if(kann('grossheil')&&l.st.mhp-l.hp>(m.st.mag*2.4+12)*1.3)return{type:'sk',k:'grossheil',t:l,heilt:l};
    for(const k of['heil','heilhand','mondtau','bluetenhand','lecken'])if(kann(k)&&(!['heilhand','mondtau','bluetenhand'].includes(k)||l.hp<l.st.mhp*.35||l===m))return{type:'sk',k,t:l,heilt:l};
    if(it.trank>0&&l.hp<l.st.mhp*.35)return{type:'it',k:'trank',t:l,heilt:l}}
  if(m.st.mmp>40&&m.mp<14&&it.aether>0&&boss)return{type:'it',k:'aether',t:m};
  if(pl){// Lässt sich der Angriff noch unterbrechen? Sonst wehren die Getroffenen ab
    const rest=pl.plan.max-pl.plan.d,kraft=al.reduce((a,x)=>a+besteTat(x,pl,1).d,0);
    if(kraft>=rest*1.1){if((m.lb||0)>=100)return{type:'lb'};return besteTat(m,pl,1).c}
    const ziel=al.find(x=>trifft(x)&&!(x.buf&&(x.buf.engel||x.buf.huelle))&&!schon(c=>c.schuetzt===x));
    if(ziel)for(const k of['schutzengel','lichthuelle'])if(kann(k))return{type:'sk',k,t:ziel,schuetzt:ziel};
    if(trifft(m))return{type:'def'}}
  if((m.lb||0)>=100&&LB[m.id])return{type:'lb'};
  if(boss){const z=en.find(e=>e.d.boss),ohne=b=>al.filter(x=>!(x.buf&&x.buf[b])).length>=3;
    if(kann('banner')&&ohne('atk')&&!schon(c=>c.k==='banner'||c.k==='kriegsschrei'))return{type:'sk',k:'banner'};
    if(kann('kriegsschrei')&&ohne('atk')&&!schon(c=>c.k==='banner'||c.k==='kriegsschrei'))return{type:'sk',k:'kriegsschrei'};
    if(kann('mutlied')&&ohne('atk')&&!schon(c=>['banner','kriegsschrei','mutlied'].includes(c.k)))return{type:'sk',k:'mutlied'};
    if(kann('heiligerboden')&&ohne('def')&&!schon(c=>['banner','heiligerboden','schild'].includes(c.k)))return{type:'sk',k:'heiligerboden'};
    if(kann('faehrte')&&!(z.buf&&z.buf.mark)&&z.hp>z.mhp*.2)return{type:'sk',k:'faehrte',t:z};
    if(kann('heulen')&&!(z.buf&&z.buf.schwach)&&!schon(c=>c.k==='bann'))return{type:'sk',k:'heulen'};
    if(kann('bann')&&!(z.buf&&z.buf.schwach)&&!schon(c=>c.k==='heulen'))return{type:'sk',k:'bann',t:z};
    if(kann('nachtmantel')&&ohne('nacht')&&B.runde%2===1)return{type:'sk',k:'nachtmantel'};
    if(kann('bollwerk')&&ohne('bollwerk')&&B.runde%4===1)return{type:'sk',k:'bollwerk'};
    if(m.id==='kael'&&kann('schild')&&ohne('def')&&B.runde%2===1&&!schon(c=>c.k==='banner'))return{type:'sk',k:'schild'}}
  return besteTat(m,null,boss).c};
window.__sim=async(f,diff,off,art,n)=>{if(f.enc&&!MAPS[f.map].enc)throw new Error('keine Zufallskämpfe: '+f.map);const o={n,win:0,rd:0,hp:0,ko:0,min:0,gross:0,br:0,mg:0,fehler:0,wo:0};const auto=autoCmd;let wucht=0,wn=0,wmax=0;
  for(let i=0;i<n;i++){
    S=newState();S.diff=diff;S.chap=f.ch;S.map=f.map;S.tf=f.tf||1;Object.assign(S.flags,{planTipp:1,fb:1,intro:1,wolf:1});S.seal=!f.r;if(f.r){S.flags.route=1;S.flags.endB=1}if(f.lied)S.flags.wiegenlied=1;if(f.ruf)Object.assign(S.flags,{wmLied:1,['wa_'+f.ruf]:1,['wn_'+f.ruf]:1});if('${BUND}'&&f.ch>=3)S.flags.bund='${BUND}';if(${GESTALT})Object.assign(S.flags,{noxWerwolf:1,noxWolf1:1,wolfG1:1});if(${NG})S.ng=${NG};
    const lv=Math.max(1,(${NG}?Math.max(f.lv,21):f.lv)+off),ch=${NG}?4:Math.max(1,off<0?f.ch-1:f.ch);S.party=f.g.map((id,j)=>{const m=mkMember(id,Math.max(1,lv-(j?j%2:0)));__ruest(m,ch);for(const w of ${JSON.stringify(FLUCH)})if(EQ[w].who.includes(m.id)&&f.ch>1)m.eq.w=w;if('${SATZ}'){const p=e=>['w','a','h'].reduce((q,k)=>q+(EQ[e[k]]?EQ[e[k]].p||500:0),0),z=GN_ZEILEN.flatMap(z=>z.who.includes(m.id)?z.w.flatMap(w=>z.a.flatMap(a=>z.h.map(h=>({w,a,h})))):[]).filter(e=>['w','a','h'].every(k=>(EQ[e[k]].ch||(EQ[e[k]].p?1:4))<=ch)).sort((a,b)=>p(b)-p(a))[0];if(z)m.eq={...m.eq,...z};if('${SATZ}'==='aus')gnVon=()=>null}const s=stats(m);m.hp=s.mhp;m.mp=s.mmp;return m});
    S.gold=5000;S.items={trank:3+f.ch,aether:1+(f.ch>2?1:0),feder:f.ch>1?2:1};
    const ar=f.arena!=null?ARENA[f.arena]:null,kette=ar?ar.waves:f.kette||[f.enc?MAPS[f.map].enc[i%MAPS[f.map].enc.length]:f.en||[f.k]];let res;o.lauf=0;
    chooseCmd=async m=>m.wm?auto(m):${GESTALT}&&!m.wolfG&&B.runde<=1&&(m.id==='kael'||m.id==='wolf')?{type:'sk',k:m.id==='kael'?'wolfsgestalt':'werwolfgestalt'}:m.wolfG?auto(m):f.ruf&&waRufbar(m)?{type:'ruf',id:f.ruf}:art==='klug'?__klug(m):auto(m);
    for(const ids of kette){if(f.rast&&o.lauf)for(const m of S.party){const s=stats(m);m.hp=s.mhp;m.mp=s.mmp}o.lauf=1;let r=0;const q=roundEnd;let tiefst=1;
      roundEnd=async()=>{r++;tiefst=Math.min(tiefst,B.pa.reduce((a,m)=>a+m.hp/m.st.mhp,0)/B.pa.length);if(r>=70)return'lose';return q()};
      const ps=planStart,pb=planBruch;planStart=(...a)=>{o.gross++;return ps(...a)};planBruch=(...a)=>{o.br++;return pb(...a)};
      const fs=fSchaden;fSchaden=(e,f,m)=>{const x=fs(e,f,m);if(f.gross&&!m.guard){const w=x.d/m.st.mhp;wucht+=w;wn++;wmax=Math.max(wmax,w)}return x};const eb=endBattleUI;endBattleUI=()=>{if(B){o.ko+=B.pa.filter(m=>m.hp<=1).length;window.__ende=B.pa.reduce((a,m)=>a+m.hp/stats(m).mhp,0)/B.pa.length}return eb()};
      try{ESC=ar?ar.esc:null;ARENA_LV=ar?ar.lv:null;mode='title';res=await battle(ids,{boss:1,safe:1})}catch(e){o.fehler++;o.msg=String(e.stack||e).slice(0,300);res='fehler';if(B)eb()}
      roundEnd=q;fSchaden=fs;planStart=ps;planBruch=pb;endBattleUI=eb;o.rd+=r+1;o.min+=tiefst;if(res!=='win')break;o.wo++}
    if(res==='win'){o.win++;o.hp+=window.__ende}
    B=null;ESC=null;ARENA_LV=null}
  return{win:Math.round(100*o.win/n),rd:+(o.rd/n).toFixed(1),hp:o.win?Math.round(100*o.hp/o.win):0,min:Math.round(100*o.min/n),ko:+(o.ko/n).toFixed(1),gr:+(o.gross/n).toFixed(1),br:o.gross?Math.round(100*o.br/o.gross):0,wo:+(o.wo/n).toFixed(1),wu:wn?Math.round(100*wucht/wn):0,wm:Math.round(100*wmax),f:o.fehler,msg:o.msg}};
0`;

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const erg = {}, gemeldet = new Set();
// Jeder Kampf ist unabhängig: je Prozessorkern arbeitet eine Seite die Liste ab
const liste = F.flatMap(f => GRADE.map(d => [f, d]));
await Promise.all(Array.from({ length: Math.min(os.cpus().length, liste.length) }, async () => {
  const ctx = await browser.newContext({ viewport: { width: 500, height: 400 }, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: 'de', lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0 })); localStorage.setItem('sonnensiegel-mute', '1'); });
  const page = await ctx.newPage(); await page.goto(URL_); await page.waitForFunction(() => window.__ev);
  await page.evaluate(c => window.__ev(c), SIM);
  for (let j; (j = liste.shift());) { const [f, d] = j; for (const [off, art] of [[-3, 'auto'], [0, 'auto'], [-3, 'klug'], [0, 'klug'], [4, 'klug']]) {
    const r = await page.evaluate(c => window.__ev(c), `__sim(${JSON.stringify(f)},${d},${off},'${art}',${N})`);
    if (r.f && !gemeldet.has(f.k)) { gemeldet.add(f.k); console.log('FEHLER', f.k, r.msg); }
    ((erg[f.k] ??= {})[d] ??= {})[art + off] = r;
  } }
}));
await browser.close(); server.close();
const zelle = r => `${String(r.win).padStart(3)}% ${String(r.rd).padStart(4)}R ${String(r.hp).padStart(3)}LP ${r.ko}†`.padEnd(23);
console.log('Kampf'.padEnd(24) + 'Grad     ' + ['auto −3', 'auto', 'klug −3', 'klug', 'klug +4'].map(s => s.padEnd(23)).join('') + 'angekündigt/unterbrochen, Schaden davon in % der LP (Schnitt/höchstens)');
for (const f of F) for (const d of GRADE) { const e = erg[f.k][d]; console.log(f.k.padEnd(24) + NAME[d].padEnd(9) + ['auto-3', 'auto0', 'klug-3', 'klug0', 'klug4'].map(k => zelle(e[k])).join('') + `${e.klug0.gr}/${e.klug0.br}%  Wucht ${e.auto0.wu}/${e.auto0.wm}%` + (f.kette || f.arena != null ? ` geschafft ${e.auto0.wo}/${e.klug0.wo}` : '')); }
if (ARG.json) fs.writeFileSync(ARG.json, JSON.stringify(erg));
