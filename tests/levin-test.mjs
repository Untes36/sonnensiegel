// Test für Levin (js/levin.js, js/levinstory.js): Beitritt in neuen und alten Spielständen, Zauber, Kugeln, Begleiterquest, Ende, Texte
// Aufruf (im Ordner tests):  node levin-test.mjs   (etwa eine Minute)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const EINSTIEG = 'window.claude?.hot?.ready', STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p); if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  if (p !== '/js/start.js') { r.end(fs.readFileSync(f)); return; }
  const t = fs.readFileSync(f, 'utf8'), i = t.lastIndexOf(EINSTIEG); r.end(t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
let schlecht = 0; const soll = (ok, t) => { console.log(ok ? '✓' : '✗', t); if (!ok) schlecht++; };

async function lauf(lang) {
  const fehler = [], ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, s]) => { localStorage.setItem('sonnensiegel-opt', JSON.stringify(o)); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, [{ lang, lsel: 1, pcv: 1, fast: 2, mus: 0, sfx: 0, vib: 0 }, STAND]);
  const page = await ctx.newPage(); page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  page.on('response', r => r.status() === 404 && fehler.push('404 ' + r.url()));
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  const ev = c => page.evaluate(c => window.__ev(c), c), w = ms => page.waitForTimeout(ms), ja = async (c, t) => soll(await ev(c), `${lang}: ${t}`);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  // Szenen laufen ohne Tippen durch und werden mitgeschrieben
  await ev(`achCheck=()=>0;window.__log=[];say=async(n,t)=>{__log.push([n,t,tr(t)])};ask=async()=>0;window.__alt=JSON.stringify(S);window.__neu=(f)=>{S=JSON.parse(__alt);__log.length=0;if(f)f()};window.__hat=t=>__log.some(z=>z[1].includes(t));0`);

  // Alter Spielstand: er steht am Brunnen
  await ja("!has('levin')&&fqSide().some(z=>JSON.stringify(z).includes('levinW'))", 'alter Spielstand lädt, Nebenziel zeigt zu Levin');
  await ja("(()=>{const m=S.map,c=S.chap;let ok=1;S.map='stadt';for(const k of[2,3,4]){S.chap=k;const a=ents(),l=a.find(e=>e.id==='levinW');ok=ok&&!!l&&!SOLID.has(tileAt(MAPS.stadt,l.x,l.y))&&a.filter(o=>o.x===l.x&&o.y===l.y).length===1&&[[1,0],[-1,0],[0,1],[0,-1]].some(([x,y])=>!solidAt(l.x+x,l.y+y))}S.chap=c;S.map=m;return !!ok})()", 'er steht in jedem Kapitel frei und erreichbar am Brunnen');
  await ja("(async()=>{S.map='stadt';await ents().find(e=>e.id==='levinW').talk();return has('levin')&&S.flags.levin===1&&__hat('Ich habe sechs')&&__hat('worauf ich ziele')&&!ents().some(e=>e.id==='levinW')&&!fqSide().some(z=>JSON.stringify(z).includes('levinW'))})()", 'Levin schließt sich an und steht danach nicht mehr dort');
  await ja("(async()=>{await levinJoin();return S.party.filter(m=>m.id==='levin').length===1})()", 'er kommt nie doppelt');
  await ja("(async()=>{__neu(()=>{S.seal=0});S.map='stadt';await ents().find(e=>e.id==='levinW').talk();return has('levin')&&__hat('Es waren nie Schatten')&&!__hat('Der Orden kann')})()", 'ohne Siegel ein anderes Treffen');
  await ja("(()=>{const s=newState();S=s;S.map='stadt';const a=lvWartet();S.chap=2;const b=lvWartet();S.flags.bericht=1;const c=lvWartet();S.flags.endA=1;return !a&&!b&&c&&!lvWartet()})()", 'neues Spiel: erst nach dem Bericht in Kapitel 2');
  // Keine Waffe
  await ja("(()=>{__neu(()=>joinMember('levin'));const m=S.party.find(m=>m.id==='levin');return !lookOf(m).w&&!!lookOf(m).reif&&Object.keys(EQ).filter(k=>EQ[k].s==='w'&&EQ[k].who.includes('levin')).every(k=>EQ[k].v.t==='elreif')&&Object.keys(EQ).some(k=>EQ[k].s==='h'&&EQ[k].who.includes('levin'))})()", 'er trägt nie eine Waffe, nur Reife');
  // Gespräche und Quest
  await ja("(async()=>{S.party=S.party.filter(m=>['kael','levin'].includes(m.id));S.flags.levin=1;S.bond={};S.pq={};info=async()=>{};for(let i=0;i<3;i++){S.bondW=-99;await campTalk()}return S.bond.levin===3&&skillsOf(S.party.find(m=>m.id==='levin')).includes('leihklingen')&&__hat('Eine Ente')===false&&__hat('Zeugmeister')})()", 'drei Gespräche am Feuer, danach Geliehene Klingen');
  await ja("(async()=>{const r=rissRaw();battle=async()=>'win';S.bondW=-99;await campTalk();if(S.pq.levin!==1)return false;S.map='pass';const e=ents().find(e=>e.id==='pq_levin');if(!e||SOLID.has(tileAt(MAPS.pass,e.x,e.y)))return false;await e.talk();return S.pq.levin===2&&S.party.find(m=>m.id==='levin').eq.w==='schmelzreif'&&rissRaw()===r+1&&__hat('Schatten bluten nicht')})()", 'Begleiterquest „Das letzte Schwert“: Reif und ein Riss');
  await ja("(()=>{const z=MAPS.pass,g=[[24,17]],s=new Set(['24,17']);while(g.length){const[x,y]=g.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(Y<0||X<0||Y>=z.rows.length||X>=z.rows[0].length||s.has(k)||SOLID.has(tileAt(z,X,Y)))continue;s.add(k);g.push([X,Y])}}return s.has(PQ.levin.x+','+PQ.levin.y)})()", 'der Karren am Bergpass ist zu Fuß erreichbar');
  // Ende
  await ja("(async()=>{__neu(()=>{joinMember('levin');S.flags.levin=1;S.party=S.party.filter(m=>m.id!=='cassian')});await cassianEntscheidet(0);const a=S.flags.lvWahr===1&&has('levin')&&__hat('zeigen sie Gesichter');__log.length=0;await cassianEntscheidet(0);return a&&!__hat('zeigen sie Gesichter')})()", 'wenn das Siegel fällt, sagt er einmal die Wahrheit und bleibt');
  await ja("['licht','wahrheit','urteil','wandel','hain','nacht'].every(a=>absTafeln(a).filter(t=>t.n==='Levin').length===1&&absTafeln(a).at(-1).n!=='Levin')", 'Abspann zeigt ihn in jedem Ende einmal');
  await ja("UW_REDEN.filter(r=>/^lv/.test(r.id)).length===6&&TB.some(t=>t.k==='levin')&&mkCarry().lv.levin>0", 'Gespräche unterwegs, Tagebuch, Neues Spiel+');
  // Texte
  if (lang === 'en') {
    const r = await ev(`(()=>{const L=[];for(const k in SZ)if(/^lv[A-Z]/.test(k)||/levin$/.test(k))for(const z of SZ[k])L.push(z[1]);for(const r of UW_REDEN)if(/^lv[A-Z]/.test(r.id))for(const z of r.z)L.push(z[1]);for(const k in LV_TAFEL)L.push(LV_TAFEL[k].t[0]);for(const b of'kdn')for(const z of BR_FEUER.levin[b])L.push(z[0]);
      for(const[k]of LEARN.levin)L.push(SK[k].n,SK[k].d||'');L.push(SK.leihklingen.n,SK.leihklingen.d,LB.levin.n);for(const k in EQ)if(EQ[k].who.join()==='levin')L.push(EQ[k].n);L.push(PQ.levin.t,PQ.levin.where,'Levin schließt sich an!','Levin setzt sich zu Kael ans Feuer.','Levin vertraut Kael jetzt ganz. Neue Technik: Geliehene Klingen!','Neue Begleiterquest: „Das letzte Schwert“ (Bergpass, im Süden abseits des Weges).','Am Brunnen in Aurenhall lässt ein Magier sechs Kugeln um sich kreisen.');
      return L.filter(Boolean).filter(t=>{const e=tr(t);return e===t&&!/^\\*/.test(t)||/[äöüß„]|Bergpass|Schwert/.test(e)}).map(t=>t+' → '+tr(t))})()`);
    soll(!r.length, 'en: alle Texte übersetzt' + (r.length ? ', es fehlen: ' + r.slice(0, 12).join(' | ') : ''));
  }
  // Kampf (die Seite wird neu geladen, damit nichts Umgebogenes übrig bleibt)
  await page.reload(); await page.waitForFunction(() => window.__ev); await w(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await w(200); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  await ev("stack.length=0;UI.innerHTML='';achCheck=()=>0;S.flags.bund='';S.party=['kael','lyra','levin','wolf'].map(i=>mkMember(i,14));S.party[2].lvE=['eis'];S.flags.planTipp=1;enemyTurn=async()=>{};bmsg=async()=>{};busy=true;battle(['schrat','skelett','ratte'],{safe:1}).catch(e=>console.error(e.stack));0");
  await page.waitForSelector('.cmd'); await w(200);
  await ev("window.__h=B.pa.find(m=>m.id==='levin');window.__l0=(__h.lvE||[]).length;window.__frei=()=>{delete __h.lvE;for(const m of B.pa){m.mp=m.st.mmp=300;m.hp=m.st.mhp;delete m.buf}for(const e of B.en){e.hp=e.mhp=99999;e.d={...e.d,wk:[],rs:[]};delete e.buf;delete e.sts}};window.__d=()=>B.en.map(e=>99999-e.hp);window.__tu=(k,t)=>doCmd(__h,{type:'sk',k,t:t||B.en[0]});0");
  await ja("__l0===0", 'jeder Kampf beginnt mit dunklen Kugeln');
  await ja("LEARN.levin.every(([k])=>skillsOf({...__h,lv:17}).includes(k)&&(k==='analyse'||TK[k]&&HK_PSK[k]))", 'auf Stufe 17 kann er alles');
  for (const [k, el, alle] of [['lichtschwerter', 'licht'], ['eisspeer', 'eis'], ['feuerpfeile', 'feuer', 1], ['donneraxt', 'blitz'], ['dornensichel', 'natur', 1], ['nachtdolche', 'dunkel']])
    await ja(`(async()=>{__frei();await __tu('${k}');const d=__d();if(!(d[0]>0&&${alle ? 'd[1]>0&&d[2]>0' : '!d[1]&&!d[2]'})||__h.lvE.join()!=='${el}'||SK.${k}.el!=='${el}')return false;__frei();B.en[0].d.wk=['${el}'];await __tu('${k}');return __d()[0]>d[0]*1.2})()`, `${k} trifft ${alle ? 'alle' : 'einen'}, lädt seine Kugel und nutzt die Schwäche`);
  await ja("(async()=>{__frei();for(let i=0;i<6;i++)await doCmd(__h,{type:'atk',t:B.en[0]});return __h.lvE.length===6&&__d()[0]>0&&!__h.lvWeg&&!__h.pose&&__h.mp===300})()", 'sechs einfache Würfe laden alle sechs Kugeln, ohne MP');
  await ja("(async()=>{__frei();await __tu('arsenal');const a=__d()[0];__frei();__h.lvE=[...LV_EL];await __tu('arsenal');const d=__d();return d[0]>a*1.8&&d.every(x=>x>0)&&__h.lvE.length===0})()", 'Arsenal der Sechs: mehr Kugeln, mehr Schaden, danach sind sie leer');
  await ja("(()=>{const t={d:{wk:['natur'],rs:['feuer']}};return lvBestes(t,['feuer','natur'])==='natur'&&lvBestes(t,['feuer','eis'])==='eis'&&lvBestes(t,['feuer'])==='feuer'})()", 'jeder Gegner bekommt das Element, das ihm am meisten schadet');
  await ja("(async()=>{__frei();await __tu('leihklingen');return __h.lvE.length===6&&B.pa.every(m=>m.buf&&m.buf.atk)})()", 'Geliehene Klingen stärken alle');
  await ja("(async()=>{__frei();__h.hp=1;await __tu('nachtdolche');return __h.hp>1})()", 'Nachtdolche heilen ihn');
  await ja("(async()=>{__frei();await LBK.levin(__h);return __d().every(x=>x>0)&&__h.lvE.length===0&&!__h.pose})()", 'Himmlisches Arsenal trifft alle');
  await ja("(async()=>{__frei();const c=autoCmd(__h);__h.mp=0;const d=autoCmd(__h);return c.type==='sk'&&!!SK[c.k]&&d.type==='atk'})()", 'der Auto-Knopf wählt einen Zauber, ohne MP den Wurf');
  await ja("(async()=>{__frei();await __tu('feuerpfeile');for(const e of B.en)e.hp=1;await __tu('arsenal');return B.en.every(e=>e.hp<=0)})()", 'Sieg durch Arsenal der Sechs hängt nicht');
  soll(!fehler.length, `${lang}: keine Fehler${fehler.length ? ': ' + fehler.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
await Promise.all([lauf('de'), lauf('en')].map(p => p.catch(e => soll(false, 'Abbruch: ' + String(e.message).slice(0, 500)))));
await browser.close(); server.close();
console.log(schlecht ? `${schlecht} Punkte offen` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
