// Test für die verletzten Helden (js/verletzt.js): Stufen, gebeugte Haltung, Risse bei jedem Helden und jeder Rüstung, Heilung, echter Kampf
// Aufruf (im Ordner tests):  node verletzt-test.mjs   (etwa 20 Sekunden; BILDER=/ordner legt Bilder ab)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HIER = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HIER, '..');
const EINSTIEG = 'window.claude?.hot?.ready', STAND = fs.readFileSync(path.join(HIER, 'stand-kap3.json'), 'utf8');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(REPO, p); if (!f.startsWith(REPO) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' });
  if (p !== '/js/start.js') { r.end(fs.readFileSync(f)); return; }
  const t = fs.readFileSync(f, 'utf8'), i = t.lastIndexOf(EINSTIEG); r.end(t.slice(0, i) + 'window.__ev=c=>eval(c);' + t.slice(i));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
let gut = 0, schlecht = 0; const soll = (ok, t) => { ok ? gut++ : schlecht++; if (!ok) console.log('✗', t); };
async function seite(geraet) {
  const ctx = await browser.newContext({ ...geraet, serviceWorkers: 'block' }), page = await ctx.newPage(), fehler = [];
  await ctx.addInitScript(s => { localStorage.setItem('sonnensiegel-opt', JSON.stringify({ lang: 'de', lsel: 1, fast: 0, mus: 0, sfx: 0, vib: 0, kh: 0, pcv: 1 })); localStorage.setItem('sonnensiegel-mute', '1'); localStorage.setItem('sonnensiegel-v1', s); }, STAND);
  page.on('pageerror', e => fehler.push(String(e.stack).slice(0, 300))); page.on('console', m => m.type() === 'error' && fehler.push(m.text().slice(0, 300)));
  const ev = c => page.evaluate(c => window.__ev(c), c);
  await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__ev); await page.waitForTimeout(500);
  for (const k of ['ArrowDown', 'Enter']) { await page.keyboard.press(k); await page.waitForTimeout(250); }
  await page.waitForFunction(() => window.__ev("mode==='walk'&&!!S"));
  await ev('achCheck=()=>0;realTalk=async()=>{};firstFightTalk=async()=>{};0');
  return { page, ev, fehler, bild: n => process.env.BILDER && page.screenshot({ path: path.join(process.env.BILDER, n + '.png') }), zu: () => ctx.close() };
}
// Jeder Held in jeder Rüstung und mit jeder Waffe: verletzt anders gemalt als gesund, gültige Striche, nichts im Boden, wenige verschiedene Bilder
async function figuren(p) {
  const r = JSON.parse(await p.ev(`(()=>{const F=[],s0=S;S=newState();S.seal=true;let n=0;const d0=draw;draw=()=>{};
    const pruef=(id,m,lk)=>{lk=hfFein(lk);const bau=(pose,w)=>{const k={};now+=5000;BW.zeit=0;return hdBuild(bwFigur(k,{...lk,pose,eye:'open',...(w?{wund:w}:{})}))};n++;
      try{const a=JSON.stringify(bau('idle',0)),b=JSON.stringify(bau('idle',1)),P=bau('matt',2),c=JSON.stringify(P);if(a===b)F.push(id+': Stufe 1 ohne Risse');if(c===b||c===a)F.push(id+': Stufe 2 wie gesund');
        if(P.some(q=>!Number.isInteger(q[0])||!Number.isInteger(q[1])||typeof q[4]!=='string'))F.push(id+': ungültige Striche '+JSON.stringify(P.find(q=>!Number.isInteger(q[0])||!Number.isInteger(q[1])||typeof q[4]!=='string')));
        if(bwArt(lk)==='mensch'&&!lk.vampX&&!lk.wolfX){if(P.some(q=>q[1]>32))F.push(id+': steckt im Boden');if(!P.some(q=>q[4]==='EYE'||q[4]==='IRI'))F.push(id+': Auge fehlt')}
        for(const pose of['run','wind','strike','cast','hurt','guard','victory','ko'])for(const w of[1,2])if(!hdBuild(pose==='ko'?{...lk,pose,wund:w,fr:0,sw:0,eye:'closed'}:bwFigur({},{...lk,pose,wund:w,eye:'open'})).length)F.push(id+' '+pose+': leer')}catch(e){F.push(id+': '+e.stack.slice(0,200))}};
    for(const[id,fem]of[['kael',0],['kael',1],['lyra'],['brann'],['cassian'],['serana'],['ivette'],['morla'],['sigrun'],['hasel'],['levin'],['tarek'],['wolf']]){S.fem=fem||0;const m=mkMember(id,12),name=id+(fem?'a':'');pruef(name,m,lookOf(m));
      const l=lookOf(m);for(const k in EQ){const v=EQ[k].v;if(!v||id==='wolf'||EQ[k].who&&!EQ[k].who.includes(id))continue;if(EQ[k].s==='a')pruef(name+' '+k,m,{...l,a:v});else if(EQ[k].s==='w'&&id!=='levin')pruef(name+' '+k,m,{...l,w:v})}
      if(id==='kael'||id==='wolf'){pruef(name+' Wolf',m,lookOf({...m,wolfG:1}))}if(id==='kael')pruef(name+' Vampir',m,lookOf({...m,vampG:1}));
      const s=new Set(),k={};for(let j=0;j<300;j++){now+=17;BW.zeit=0;s.add(JSON.stringify(bwFigur(k,{...l,pose:'matt',wund:2,eye:'open'})))}if(s.size>50)F.push(name+': '+s.size+' verschiedene Bilder')}
    S=s0;draw=d0;return JSON.stringify({F,n})})()`));
  soll(r.n > 100, 'nur ' + r.n + ' Figuren geprüft'); soll(!r.F.length, r.F.length + ' Fehler: ' + r.F.slice(0, 12).join('\n  ')); console.log(r.n + ' Figuren gemalt');
}
async function kampf(p, name, party, fem) {
  await p.ev(`stack.length=0;UI.innerHTML='';B=null;S.fem=${fem};S.party='${party}'.split(',').map(i=>mkMember(i,20));S.map='wald';placePlayer(10,10);busy=true;window.LK_={};if(!window.haken){window.haken=1;const alt=bwHeld;bwHeld=(m,l)=>{LK_[m.id]=l;return alt(m,l)}}battle(['schrat'],{safe:1,noFlee:1}).catch(e=>console.error(e.stack));0`);
  await p.page.waitForSelector('.cmd');
  const lage = async q => { await p.ev(`B.pa.forEach(m=>{m.hp=Math.max(1,Math.round(m.st.mhp*${q}))});updPanel();0`); await p.page.waitForTimeout(700); return JSON.parse(await p.ev("JSON.stringify(Object.values(LK_).map(l=>l.pose+(l.wund||0)))")); };
  const alle = (l, w, t) => soll(l.length === party.split(',').length && l.every(x => x === w), `${name} ${t}: ${l}`);
  alle(await lage(1), 'idle0', 'gesund'); await p.bild(name + '-1-gesund');
  alle(await lage(.4), 'idle1', 'halb'); await p.bild(name + '-2-halb');
  alle(await lage(.1), 'matt2', 'schwer verletzt'); await p.page.waitForTimeout(900); await p.bild(name + '-3-schwer');
  soll(await p.ev('B.pa.every(m=>vwStufe(m)===2)'), name + ': Stufe');
  // Heilung wie mit einem Trank: im nächsten Bild wieder gesund
  alle(await lage(.9), 'idle0', 'geheilt'); soll(await p.ev("S.party.every(m=>!('wund' in m))"), 'nichts am Helden gespeichert');
  // Bewegung abgeschaltet: die alte kniende Haltung bleibt
  await p.ev('BW.an=0;0'); alle(await lage(.1), 'kneel2', 'ohne Bewegung'); await p.ev('BW.an=1;0'); await lage(.1);
  await p.ev('endBattleUI();B=null;0');
}
const PC = await seite({ viewport: { width: 1280, height: 720 } }), HANDY = await seite({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
await kampf(PC, 'pc-kael', 'kael,brann,cassian,lyra', 0); await kampf(HANDY, 'handy-kaela', 'kael,serana,wolf,hasel', 1); await figuren(PC);
for (const p of [PC, HANDY]) { soll(!p.fehler.length, 'Seitenfehler: ' + [...new Set(p.fehler)].slice(0, 4).join('\n')); await p.zu(); }
await browser.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler, ${gut} in Ordnung` : `Alles in Ordnung (${gut} geprüft)`); process.exit(schlecht ? 1 : 0);
