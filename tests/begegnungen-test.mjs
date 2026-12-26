// Test für die zufälligen Begegnungen unterwegs (js/begegnungen.js)
// Aufruf (im Ordner tests):  node begegnungen-test.mjs   (Bilder landen in tests/ergebnis)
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

const lauf = async (lang, viewport, fem) => {
  const soll = (ok, t) => { n++; if (!ok) fehler.push(lang + ': ' + t); console.log(ok ? 'ok  ' : 'FEHLER', lang, t); };
  const ctx = await browser.newContext({ viewport, serviceWorkers: 'block' });
  const st = JSON.parse(STAND); if (fem) st.fem = 1;
  await ctx.addInitScript(([l, s]) => {
    if (localStorage.getItem('sonnensiegel-v1')) return;
    localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: l, lsel: 1, pcv: 1, txt: 3, fast: 2, mus: 0, sfx: 0, voice: 0, guide: 1, vib: 0, wx: 0 }));
    localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s);
  }, [lang, JSON.stringify(st)]);
  const page = await ctx.newPage(), ev = c => page.evaluate(c => window.__ev(c), c);
  page.on('pageerror', e => fehler.push(lang + ': ' + String(e.stack || e).slice(0, 400)));
  page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fehler.push(lang + ': ' + m.text().slice(0, 300)); });
  const bild = name => page.locator('#screen').screenshot({ path: path.join(OUT, `begegnungen-${name}-${lang}.png`) });
  const taste = async (k, ms = 150) => { await page.keyboard.press(k); await sleep(ms); };
  const frei = "mode==='walk'&&!busy&&!stack.length&&fade<.05&&!P.moving";
  const warte = async (c, i = 80) => { for (; i > 0; i--) { if (await ev(c)) return true; await sleep(100); } return false; };
  const laden = async () => {
    await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev);
    await warte("mode==='title'&&stack.length>0"); await taste('ArrowDown'); await taste('Enter', 500);
    for (let i = 0; i < 60 && !await ev(frei); i++) { if (await ev('stack.length>0')) await taste('Enter'); await sleep(80); }
  };
  await laden(); soll(await ev(frei) && await ev('!S.zb'), 'alter Spielstand ohne Begegnungen lädt');

  // 1. Eine Begegnung ganz normal mit Tasten: ansprechen, kämpfen, Belohnung
  await ev("(()=>{S.map='feld';S.clk=60;S.uw&&(S.uw.n=0);S.zb={n:99,l:'',i:0,g:{},z:{},m:{},a:{id:'wagen',map:'feld',x:8,y:11,n:0,v:.5,t:99}};placePlayer(7,11);S.dir=1;return 1})()"); await sleep(700); await bild('wagen');
  await taste('Enter', 500); let gekaempft = 0;
  for (let i = 0; i < 260 && !await ev(`S.zb.a&&S.zb.a.f===1&&${frei}`); i++) {
    if (await ev("mode==='battle'")) { gekaempft = 1; await ev("(()=>{if(B)for(const e of B.en)e.hp=Math.min(e.hp,1);return 1})()"); }
    await taste('Enter', 90);
  }
  soll(gekaempft, 'Hilfe für den Händler führt in einen echten Kampf'); soll(await ev("S.zb.a&&S.zb.a.f===1&&S.zb.g.wagen===1&&S.zb.n>=130"), 'danach ist die Begegnung vorbei und es ist Ruhe');
  await sleep(900); soll(await ev("!ents().some(e=>e.look==='bandit'&&/^zb/.test(e.id))&&ents().some(e=>/^zb/.test(e.id)&&e.look==='zbfuhr')"), 'die Räuber sind weg, der Händler steht noch da'); await bild('wagen-danach');
  await ev('(()=>{save();return 1})()'); await laden(); soll(await ev("S.zb&&S.zb.g.wagen===1&&!!S.zb.a"), 'die Begegnung bleibt im Spielstand');

  // 2. Alle Begegnungen, alle Antworten, alle Wiederholungen: ohne Oberfläche durchspielen und die Texte prüfen
  const erg = await ev(`(async()=>{
    const alt={say,ask,info,battle,campfire,sealGlimpse,fadeTo,toast},aus=[],gesehen=new Set(),T0=new Set();let weg=[],zahl=[],kampf='win',kaempfe=0,laeufe=0;
    const EN_=isEN(),pruef=t=>{if(!t||T0.has(t))return;T0.add(t);const x=gT(t);if(/[{}|]|undefined|NaN/.test(x))aus.push('Text: '+x);if(EN_&&x===gG(t)&&/[a-zäöü]{3}/i.test(t)&&!['Zirza','Lyra','Brann','Cassian','Kael'].includes(t)&&!vers.has(t)&&!/ ×\\d$/.test(t))aus.push('nicht übersetzt: '+t);if(S.fem&&/Kael(?!a)/.test(x))aus.push('Name: '+x)};
    const vers=new Set(ZB_LIED.flatMap(l=>[l.de,l.en].flatMap(q=>q.split(' / '))));
    const S0=JSON.stringify(S);const T_K=['kael','lyra','brann','cassian','wolf'];
    say=async(w,t)=>{pruef(w);pruef(t)};info=async()=>{};campfire=async()=>{};fadeTo=async()=>{};toast=t=>pruef(t);
    ask=async(t,o)=>{pruef(t);o.forEach(pruef);const i=zahl.length;zahl.push(o.length);return weg[i]||0};
    battle=async(ids,o)=>{kaempfe++;for(const i of ids)if(!EN[i])aus.push('Gegner fehlt: '+i);pruef(o.intro);return kampf};
    try{for(const e of Object.values(ZB))for(let mal=0;mal<(e.mehr||1);mal++)for(const ka of['win','flee'])for(const v of[.1,.45,.9])for(const siegel of e.nurWeg?[0]:e.weg?[1,0]:[1]){
      weg=[];for(let tief=0;tief<80;tief++){
        S=fixState(JSON.parse(S0));S.party=T_K.map(i=>S.party.find(m=>m.id===i)||mkMember(i));S.map='feld';S.seal=!!siegel;S.gold=500;S.clk=e.nacht?300:60;S.items.tee=2;S.items.trank=3;kampf=ka;zahl=[];
        S.zb={n:0,l:'',i:9,g:{[e.id]:mal},z:{},m:{zoll:mal,hanka:mal>1?2:mal,hankaZ:mal===1&&v<.3?1:0,lied:(1<<mal)-1,karte:(1<<mal)-1},r:0,a:{id:e.id,map:'feld',x:8,y:11,n:mal,v,t:9}};
        const a=S.zb.a;zbEnts();await zbReden();laeufe++;gesehen.add(e.id);
        if(e.bau&&!a.f)aus.push(e.id+' wird nicht fertig');zbEnts();if(e.bau&&S.zb.a){await zbReden();zbEnts()}
        if(S.gold<0||Object.values(S.items).some(x=>x<0))aus.push(e.id+': Gold oder Dinge unter null');
        // nächste Folge von Antworten
        const w=zahl.map((_,i)=>weg[i]||0);let i=w.length-1;while(i>=0&&w[i]+1>=zahl[i])i--;if(i<0)break;weg=w.slice(0,i+1);weg[i]++}}
      for(const k in SZ)if(/^zb/.test(k))for(const r of SZ[k]){pruef(r[0]);pruef(r[1])}
    }catch(x){aus.push(String(x.stack||x).slice(0,400))}
    finally{({say,ask,info,battle,campfire,sealGlimpse,fadeTo,toast}=alt);S=fixState(JSON.parse(S0));placePlayer(S.x,S.y)}
    return JSON.stringify({aus:[...new Set(aus)],n:gesehen.size,alle:Object.keys(ZB).length,kaempfe,laeufe})})()`);
  const E = JSON.parse(erg); soll(!E.aus.length, `alle ${E.n} Begegnungen mit allen Antworten durchgespielt (${E.laeufe} Durchläufe) ` + E.aus.slice(0, 12).join(' | ')); soll(E.n === E.alle, 'keine ausgelassen');

  // 3. Platz: nie im Weg, nie auf anderen Dingen
  const platz = await ev(`(()=>{const aus=[];const G={feld:[5,8],wald:[13,16],garten:[14,7],bucht:[5,8],pass:[21,14],moor:[20,10],klamm:[4,6]};let da=0;
    for(const m in G){S.map=m;for(const e of Object.values(ZB)){if(!e.bau)continue;for(let i=0;i<3;i++){delete S.zb.a;placePlayer(...G[m]);
      const vor=auFelder(S.x,S.y,60,auVoll()).length,p=zbPlatz(e,true);if(!p)continue;da++;S.zb.a={id:e.id,map:m,x:p.x,y:p.y,n:0,v:.5,t:9};const nach=auFelder(S.x,S.y,60,auVoll()).length;
      if(vor-nach!==zbFelder(e).length)aus.push(m+' '+e.id+' versperrt etwas');const E=zbEnts();if(E.some(x=>SOLID.has(tileAt(MAPS[m],x.x,x.y))))aus.push(m+' '+e.id+' in der Wand');
      if(!auFelder(S.x,S.y,60,auVoll()).some(f=>E.some(x=>Math.abs(x.x-f.x)+Math.abs(x.y-f.y)===1)))aus.push(m+' '+e.id+' nicht erreichbar')}}}
    delete S.zb.a;return JSON.stringify([aus,da])})()`).then(JSON.parse);
  soll(!platz[0].length && platz[1] > 200, `${platz[1]} Plätze auf sieben Karten sind frei und erreichbar ` + platz[0].join(' | '));

  // 4. Lange laufen: Wie oft passiert etwas, und bleibt Abstand zu Reitern und Jägern?
  const weit = await ev(`(async()=>{
    const alt={say,ask,info,battle,campfire,fadeTo,toast},S0=JSON.stringify(S),wann=[],gross=[],ids=[];let t=0,stoer=0;
    say=async()=>{};info=async()=>{};campfire=async()=>{};fadeTo=async()=>{};toast=()=>{};ask=async(x,o)=>Math.floor(Math.random()*o.length);
    battle=async(i,o={})=>{zbNachKampf(i,o);if(o.noFlee||i.some(x=>/reiter|^inquis|jaeger|^rw/.test(x))){gross.push(t);if(zbDa()&&!S.zb.a.f&&ZB[S.zb.a.id].bau)stoer++}return'win'};
    const uw0=OPT.uw;OPT.uw=0;try{S.flags.halbwolf=1;S.flags.siAb=0;S.flags.ruf_orden=-3;delete S.zb;delete S.flags.bund;S.uw={t:{},g:{},n:0};
      const G=['feld','pass','klamm','moor','bucht'];
      for(t=0;t<6000;t++){if(t%100===0)await new Promise(r=>setTimeout(r));if(t%600===0){S.map=G[(t/600)%5];const g={feld:[5,8],pass:[21,14],klamm:[4,6],moor:[20,10],bucht:[5,8]}[S.map];placePlayer(...g)}
        const n=[[0,1],[1,0],[0,-1],[-1,0]].map(([a,b])=>[S.x+a,S.y+b]).filter(([a,b])=>!solidAt(a,b)&&!MAPS[S.map].exits.some(q=>q.x===a&&q.y===b));if(!n.length){placePlayer(P.fx,P.fy);continue}
        const z=n[Math.floor(Math.random()*n.length)];placePlayer(...z);const v=S.zb&&S.zb.i||0,A=S.zb&&S.zb.a;UW.r=null;await onStep();mode='walk';
        const a=zbDa();if(a&&!a.f&&a!==A&&ZB[a.id].bau){wann.push(t);ids.push(a.id);if(Math.random()<.8)await zbReden()}else if(S.zb&&S.zb.i>v){wann.push(t);ids.push(S.zb.l==='u'?'hanka':'?')}}
    }finally{OPT.uw=uw0;({say,ask,info,battle,campfire,fadeTo,toast}=alt);S=fixState(JSON.parse(S0));placePlayer(S.x,S.y)}
    let min=1e9;for(let i=1;i<wann.length;i++)min=Math.min(min,wann[i]-wann[i-1]);let nah=0;for(const g of gross)if(wann.some(w=>w-g>0&&w-g<40))nah++;
    return JSON.stringify({oft:wann.length,verschieden:new Set(ids).size,min,gross:gross.length,stoer,nah})})()`).then(JSON.parse);
  console.log(lang, 'langer Lauf:', JSON.stringify(weit));
  soll(weit.oft >= 14 && weit.oft <= 45, 'etwa alle 130 bis 400 Schritte eine Begegnung'); soll(weit.verschieden >= 9, 'viele verschiedene'); soll(weit.min >= 30, 'nie dicht hintereinander');
  soll(weit.gross > 3 && !weit.stoer && !weit.nah, 'Reiter, Jäger und Inquisition lassen Abstand');

  // 5. Überfall ohne Figuren auf der Karte (Hanka) läuft als Szene ab
  await ev("(()=>{S.map='feld';S.clk=60;placePlayer(9,10);UW.r=null;S.uw&&(S.uw.n=0);S.zb={n:0,l:'r',i:3,g:Object.fromEntries(Object.keys(ZB).filter(k=>k!=='hanka').map(k=>[k,99])),z:{},m:{}};return 1})()"); await sleep(300);
  await page.keyboard.down('ArrowRight'); await warte('busy', 40); await page.keyboard.up('ArrowRight'); await sleep(1600); await bild('hanka');
  soll(await ev("(UI.textContent||'').includes('Hanka')"), 'Hanka tritt auf'); await ctx.close();
};
if (process.env.NUR) await lauf(process.env.NUR, { width: 1000, height: 800 }, process.env.NUR === 'en'); else await Promise.all([lauf('de', { width: 1000, height: 800 }), lauf('en', { width: 390, height: 844 }, 1)]);
await browser.close(); server.close();
console.log(fehler.length ? `\n${fehler.length} Fehler:\n` + fehler.join('\n') : `\nAlles in Ordnung (${n} Prüfungen).`);
process.exit(fehler.length ? 1 : 0);
