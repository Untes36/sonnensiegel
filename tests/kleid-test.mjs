// Test für Kaelas Kleiderrüstungen: jede Rüstung in jeder Haltung, Karte, Porträt; Kael bleibt unverändert; Kampf mit altem Spielstand
// Aufruf (im Ordner tests):  node kleid-test.mjs   (Bilder landen in tests/ergebnis)
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'),HIER=path.dirname(fileURLToPath(import.meta.url)),REPO=path.resolve(HIER,'..'),OUT=path.join(HIER,'ergebnis');fs.mkdirSync(OUT,{recursive:true});
const E='window.claude?.hot?.ready',TYP={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(REPO,p);if(!f.startsWith(REPO)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':TYP[path.extname(f)]||'application/octet-stream'});let t=fs.readFileSync(f);if(p==='/js/start.js'){t=t.toString();const i=t.lastIndexOf(E);t=t.slice(0,i)+'window.__ev=c=>eval(c);'+t.slice(i)}r.end(t)});
await new Promise(r=>srv.listen(0,r));
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/opt/pw-browsers/chromium'}),err=[];let schlecht=0;const soll=(ok,t)=>{if(!ok)schlecht++;console.log(ok?'ok    ':'FEHLER',t)};
const STAND=fs.readFileSync(path.join(HIER,'stand-kap3.json'),'utf8');
async function seite(fem,viewport,mobil){const s=JSON.parse(STAND);if(fem){s.fem=1;s.party.find(m=>m.id==='kael').n='Kaela'}
  const ctx=await b.newContext({viewport,deviceScaleFactor:2,serviceWorkers:'block',...(mobil?{hasTouch:true,isMobile:true}:{})});
  await ctx.addInitScript(s=>{localStorage.setItem('sonnensiegel-opt',JSON.stringify({lang:'de',lsel:1,pcv:1,fast:0,mus:0,sfx:0,voice:0,vib:0,wx:0}));localStorage.setItem('sonnensiegel-mute','1');localStorage.setItem('sonnensiegel-v1',s)},JSON.stringify(s));
  const p=await ctx.newPage();p.on('pageerror',e=>err.push(String(e.stack).slice(0,300)));p.on('console',m=>m.type()==='error'&&err.push(m.text().slice(0,300)));
  await p.goto(`http://127.0.0.1:${srv.address().port}/`);await p.waitForFunction(()=>window.__ev);await p.waitForTimeout(600);for(const k of['ArrowDown','Enter']){await p.keyboard.press(k);await p.waitForTimeout(250)}
  await p.waitForFunction(()=>window.__ev("mode==='walk'&&!!S"));return[p,c=>p.evaluate(c=>window.__ev(c),c)]}
const alle="Object.keys(EQ).filter(k=>EQ[k].s==='a'&&(!EQ[k].who||EQ[k].who.includes('kael')))";
const [p,ev]=await seite(1,{width:390,height:844},1);
const r=JSON.parse(await ev(`JSON.stringify((()=>{const L=${alle},F=[],m=S.party.find(m=>m.id==='kael'),bild=new Set(),gut=P=>P.length&&P.every(p=>Number.isInteger(p[0])&&Number.isInteger(p[1])&&/^#[0-9a-f]{6}$|^[A-Z]+$/.test(p[4]));
  for(const k of L){m.eq={...m.eq,a:k};if(!kpArt(EQ[k].v))F.push(k+': keine eigene Farbe');for(const seal of[0,1]){const o={...lookOf(m),seal};
    for(const pose of['idle','run','wind','strike','cast','hurt','kneel','victory'])for(const fr of[0,1]){const P=hdBuild({...o,pose,fr});if(!gut(P))F.push(k+' '+pose)}
    for(const lf of[null,{p:2,a:1,g:0},{p:8,a:.5,g:1}])if(!gut(build({...o,lf},0))||!gut(build({...o,lf},1))||!gut(sideBuild({...o,lf})))F.push(k+' Karte');
    const c=animeBild(o,'neutral',0,0);if(!c)F.push(k+' Porträt');else if(!seal)bild.add(c.toDataURL())}}
  return{n:L.length,b:bild.size,F}})())`));
soll(!r.F.length,r.n+' Rüstungen in allen Haltungen, auf der Karte und im Porträt '+r.F.slice(0,6).join(' | '));soll(r.b===r.n,'jede Rüstung hat ein eigenes Porträt: '+r.b);
soll(await ev(`(()=>{const m=S.party.find(m=>m.id==='kael'),o={...lookOf(m),vampX:1};return hdBuild(o).length>50&&!!animeBild(o,'neutral',0,0)})()`),'Vampirgestalt wird gemalt');
await ev(`stack.length=0;UI.innerHTML='';S.flags.planTipp=1;{const m=S.party.find(m=>m.id==='kael');m.eq={...m.eq,a:'ordensplatte',h:null};m.hp=stats(m).mhp}enemyTurn=async()=>{};S.map='wacht';busy=false;0`);await p.waitForTimeout(500);await p.screenshot({path:path.join(OUT,'kleid-karte.png')});
await ev(`busy=true;battle(['kraehe','kraehe'],{safe:1}).catch(e=>console.error(e.stack));0`);await p.waitForSelector('.cmd');await p.waitForTimeout(700);await p.screenshot({path:path.join(OUT,'kleid-kampf.png')});
await ev(`for(const e of B.en)e.hp=e.mhp=9999;window.FERTIG=0;doCmd(B.pa.find(m=>m.id==='kael'),{type:'atk',t:B.en[0]}).then(()=>window.FERTIG=1);0`);for(let i=0;i<6;i++){await p.waitForTimeout(170);await p.screenshot({path:path.join(OUT,'kleid-schlag'+i+'.png')})}
await p.waitForFunction(()=>window.FERTIG,null,{timeout:15000}).catch(()=>{});soll(await p.evaluate(()=>window.FERTIG===1),'Angriff läuft durch');
const [q,ek]=await seite(0,{width:1000,height:800});
soll(await ek(`(()=>{const o=lookOf(S.party.find(m=>m.id==='kael')),z=()=>JSON.stringify([hdBuild({...o}),build({...o},0)]),a=z(),r=HELD.haar.kaela.ruest,k=HE_KARTE.kaela.kleid;HELD.haar.kaela.ruest=0;HE_KARTE.kaela.kleid=0;const c=z();HELD.haar.kaela.ruest=r;HE_KARTE.kaela.kleid=k;return a===c&&!HELD.haar.kael.ruest})()`),'Kael trägt kein Kleid');
soll(!err.length,'keine Seitenfehler '+[...new Set(err)].slice(0,3).join('\n'));
await b.close();srv.close();console.log(schlecht?schlecht+' Fehler':'Alles in Ordnung');process.exit(schlecht?1:0);
