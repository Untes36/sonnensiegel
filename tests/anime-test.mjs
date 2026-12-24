// Prüft die gezeichneten Porträts (js/anime.js): jede Figur, jedes Rüstungsteil, alle Ausdrücke und die Schattenbilder.
// Aufruf: node tests/anime-test.mjs   (rund 15 Sekunden)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.join(HIER, '..'), EINSTIEG = 'window.claude?.hot?.ready';
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(REPO, p);
  if (!f.startsWith(path.resolve(REPO)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  let t = fs.readFileSync(f); if (p === '/js/start.js') { t = t.toString(); const i = t.lastIndexOf(EINSTIEG); t = t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i); } r.end(t);
});
await new Promise(r => server.listen(0, r));
const b = await chromium.launch(), p = await b.newPage(); let fehler = 0; p.on('pageerror', e => { fehler++; console.log('FEHLER', e.message); });
await p.goto(`http://127.0.0.1:${server.address().port}/`); await p.waitForFunction(() => window.__ev);
const r = await p.evaluate(() => window.__ev(`(()=>{const F=[];let n=0;S=newState();
  const pruef=(wer,o,ex,t,b,sh)=>{n++;try{const c=document.createElement('canvas');c.width=64;c.height=60;drawPortrait(c,{o,sh},b,ex,t);if(c.width!==448)return F.push(wer+': altes Pixelbild');const d=c.getContext('2d').getImageData(200,150,40,40).data;let v=0;for(let i=3;i<d.length;i+=4)v+=d[i]>200;if(v<1500)F.push(wer+': Gesicht fehlt')}catch(e){F.push(wer+': '+e.message)}};
  const fig=id=>BASE[id]?lookOf(mkMember(id,10)):LK[id]?{...LK[id],fid:id}:{...rbLook(),nf:id};
  for(const id of [...Object.keys(BASE),...Object.keys(NF)]){pruef(id,fig(id),'neutral',0,0);if(id!=='wolf')pruef(id+' Schatten',fig(id),'neutral',0,0,1)}
  for(const w in PORT){const l=portraitLook(w);if(l)pruef('Name '+w,l.o,'neutral',1,0)}
  for(const k in EQ){const e=EQ[k];if(e.s!=='a'&&e.s!=='h')continue;for(const f of[0,1]){S.fem=f;const w=(e.who||['kael'])[0];if(f&&w!=='kael')continue;const m=mkMember(w,20);m.eq={...m.eq,[e.s]:k};pruef(k+' '+w+f,lookOf(m),'ernst',0,0)}}S.fem=0;
  for(const id of['kael','wolf','imperia','aurel','mila','nonne','wolfsritter'])for(const ex of PEX)for(const t of[0,1])for(const b of[0,1])pruef(id+' '+ex,fig(id),ex,t,b);
  // Rhovan: am Hain und bei den Angeboten davor
  for(const h of[0,1]){S.flags.wa_rhovan=h;for(const w of['Rhovan','Werwolf'])for(const ex of PEX)for(const t of[0,1])for(const b of[0,1])pruef(w+' '+h+' '+ex,portraitLook(w).o,ex,t,b);if(portraitLook('Werwolf').o.rp!==(h?'hain':'nacht'))F.push('Rhovan: falsches Fell')}delete S.flags.wa_rhovan;
  return{n,F}})()`));
for (const f of r.F) console.log('FEHLER', f);
console.log(`${r.n} Porträts geprüft, ${r.F.length + fehler} Fehler`);
await b.close(); server.close(); process.exit(r.F.length + fehler ? 1 : 0);
