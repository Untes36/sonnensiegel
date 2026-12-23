// Baut die App-Symbole aus der Grafik im Spiel: Kaelas Porträt vor der Siegelsonne
// Aufruf (im Ordner tests):  node icon-bauen.mjs [Zielordner]   (ohne Angabe: direkt in den Hauptordner)
// Raster 76x76, erst scharf stark vergrößert und dann auf die Zielgröße verkleinert, damit alle Pixel gleich breit wirken.
// Gesicht und Siegel liegen in der Mitte, deshalb passt dasselbe Bild auch, wenn Android einen Kreis ausschneidet.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ZIEL = path.resolve(process.argv[2] || REPO); fs.mkdirSync(ZIEL, { recursive: true });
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
const page = await (await browser.newContext({ serviceWorkers: 'block' })).newPage();
await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);

const bilder = await page.evaluate(() => window.__ev(`(()=>{
  const N=76,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{alpha:false});
  const misch=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return'rgb('+p.map((v,i)=>Math.round(v+(q[i]-v)*t))+')'};
  const verlauf=(l,t)=>{for(let i=1;i<l.length;i++)if(t<=l[i][0]){const[a,ca]=l[i-1],[b,cb]=l[i];return misch(ca,cb,(t-a)/(b-a))}return l[l.length-1][1]};
  const SX=N/2+.5,SY=N/2-7,R=N*.4;
  // Himmel wie auf dem Startbildschirm, dazu der Schein der Sonne; Stufen mit Schachbrettmuster statt glattem Verlauf
  const stufe=(t,n,i,y)=>Math.min(1,Math.max(0,Math.floor(t*n+((i+y)&1?.5:0))/n));
  for(let y=0;y<N;y++)for(let i=0;i<N;i++){
    x.fillStyle=verlauf([[0,'#120830'],[.5,'#2a1660'],[1,'#4a2068']],stufe(y/N,14,i,y));x.fillRect(i,y,1,1);
    const d=Math.hypot(i+.5-SX,y+.5-SY),s=stufe(1-(d-R)/17,6,i,y);if(d>R&&s>0){x.fillStyle='rgba(255,170,80,'+(s*.3)+')';x.fillRect(i,y,1,1)}}
  // Strahlen: abwechselnd lang und kurz
  for(let y=0;y<N;y++)for(let i=0;i<N;i++){const dx=i+.5-SX,dy=y+.5-SY,d=Math.hypot(dx,dy),w=Math.PI/8,a=Math.atan2(dy,dx),k=Math.round(a/w),q=Math.abs(Math.sin(a-k*w)*d),lang=!(k&1),e=lang?R+13:R+8;
    if(d>R+2.4&&d<e){const b=(lang?2.5:1.7)*(1-(d-R-2.4)/(e-R-1)*.75);if(q<b){x.fillStyle=q<b-1.1?'#ffe08a':'#f0a830';x.fillRect(i,y,1,1)}}}
  // Sonnenscheibe mit Siegelring
  for(let y=0;y<N;y++)for(let i=0;i<N;i++){const d=Math.hypot(i+.5-SX,y+.5-SY);if(d>R)continue;
    x.fillStyle=d>R-1.2?'#8a4a14':d>R-3?'#ffe9a0':d>R-4.2?'#c87818':verlauf([[0,'#fffbe6'],[.75,'#fff0b0'],[1,'#ffd860']],stufe(d/R,9,i,y));x.fillRect(i,y,1,1)}
  // Kaela
  const p=document.createElement('canvas');p.width=64;p.height=60;drawPort(p,{...lookOf(mkMember('kael')),...LK.kaela,seal:true},'neutral');
  const px=(N-64)/2,py=N-60;
  // beim breiteren Raster laufen abgeschnittene Haare und Schultern am Rand weiter und werden dabei schmaler
  const q=p.getContext('2d').getImageData(0,0,64,60).data;
  for(const[sx,dx]of[[0,-1],[63,1]])for(let a=0;a<60;a++)if(q[(a*64+sx)*4+3]){let b=a;while(b<59&&q[((b+1)*64+sx)*4+3])b++;
    for(let k=1;k<=px;k++){const o=Math.round(a+k*.9),u=b>58?60:Math.round(b-k*.1);for(let y=o;y<=u;y++){const h=Math.min(b,Math.max(a,Math.round(y-k*.45)));
      const n=(h*64+sx)*4,rand=y===o||y===u&&b<59;x.fillStyle=rand?'#3a1608':'rgb('+q[n]+','+q[n+1]+','+q[n+2]+')';x.fillRect(px+sx+dx*k,py+y,1,1)}}
    a=b}
  x.drawImage(p,px,py);
  const G=N*24,gross=document.createElement('canvas');gross.width=gross.height=G;const y=gross.getContext('2d',{alpha:false});y.imageSmoothingEnabled=false;y.drawImage(c,0,0,G,G);
  const aus=g=>{const o=document.createElement('canvas');o.width=o.height=g;const z=o.getContext('2d',{alpha:false});z.imageSmoothingQuality='high';z.drawImage(gross,0,0,g,g);return o.toDataURL('image/png').split(',')[1]};
  return{'icon-512.png':aus(512),'icon-maskable.png':aus(512),'icon-192.png':aus(192),'apple-touch-icon.png':aus(180)}})()`));
for (const n in bilder) { fs.writeFileSync(path.join(ZIEL, n), Buffer.from(bilder[n], 'base64')); console.log('geschrieben', path.join(ZIEL, n)); }
await browser.close(); server.close();
