// Test für Kael mit Schwert und Schild (js/schwertschild.js): Aussehen in jeder Rüstung, fünf Techniken, Kaela unverändert; mit altem Spielstand
// Aufruf (im Ordner tests):  node schwertschild-test.mjs   (Bilder landen in tests/ergebnis)
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'),HIER=path.dirname(fileURLToPath(import.meta.url)),REPO=path.resolve(HIER,'..'),OUT=path.join(HIER,'ergebnis');fs.mkdirSync(OUT,{recursive:true});
const E='window.claude?.hot?.ready',TYP={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(REPO,p);if(!f.startsWith(REPO)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':TYP[path.extname(f)]||'application/octet-stream'});let t=fs.readFileSync(f);if(p==='/js/start.js'){t=t.toString();const i=t.lastIndexOf(E);t=t.slice(0,i)+'window.__ev=c=>eval(c);'+t.slice(i)}r.end(t)});
await new Promise(r=>srv.listen(0,r));
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/opt/pw-browsers/chromium'}),err=[];let schlecht=0;const soll=(ok,t)=>{if(!ok)schlecht++;console.log(ok?'ok    ':'FEHLER',t)};
const STAND=fs.readFileSync(path.join(HIER,'stand-kap3.json'),'utf8');
async function seite(fem,viewport,mobil,lang='de'){const s=JSON.parse(STAND);if(fem){s.fem=1;s.party.find(m=>m.id==='kael').n='Kaela'}
  const ctx=await b.newContext({viewport,deviceScaleFactor:2,serviceWorkers:'block',...(mobil?{hasTouch:true,isMobile:true}:{})});
  await ctx.addInitScript(([s,lang])=>{localStorage.setItem('sonnensiegel-opt',JSON.stringify({lang,lsel:1,pcv:1,fast:2,mus:0,sfx:0,voice:0,vib:0,wx:0}));localStorage.setItem('sonnensiegel-mute','1');localStorage.setItem('sonnensiegel-v1',s)},[JSON.stringify(s),lang]);
  const p=await ctx.newPage();p.on('pageerror',e=>err.push(String(e.stack).slice(0,300)));p.on('console',m=>m.type()==='error'&&err.push(m.text().slice(0,300)));
  await p.goto(`http://127.0.0.1:${srv.address().port}/`);await p.waitForFunction(()=>window.__ev);await p.waitForTimeout(600);for(const k of['ArrowDown','Enter']){await p.keyboard.press(k);await p.waitForTimeout(250)}
  await p.waitForFunction(()=>window.__ev("mode==='walk'&&!!S"));return[p,c=>p.evaluate(c=>window.__ev(c),c)]}
const KS=['schildstoss','konterstellung','schildwurf','bollwerk','dreischlag'];
async function held(){
  const[p,ev]=await seite(0,{width:390,height:844},1);
  const r=JSON.parse(await ev(`JSON.stringify((()=>{const L=Object.keys(EQ).filter(k=>EQ[k].s==='a'&&(!EQ[k].who||EQ[k].who.includes('kael'))),F=[],m=S.party.find(m=>m.id==='kael'),alt=m.eq,bild=new Set(),gut=P=>P.length&&P.every(p=>Number.isInteger(p[0])&&Number.isInteger(p[1])&&/^#[0-9a-f]{6}$|^[A-Z]+$/.test(p[4]));
    for(const k of L){m.eq={...alt,a:k,h:null};const v=ksVon(EQ[k].v);if(!KS_SCHILD[v.k])F.push(k+': kein eigener Schild');const o=lookOf(m);if(!o.sch)F.push(k+': trägt keinen Schild');
      for(const pose of['idle','run','wind','strike','cast','hurt','kneel','victory','guard','stoss','wurf']){if(!gut(hdBuild({...o,pose,fr:0})))F.push(k+' '+pose);if(!gut(hdBuild(bwFigur({},{...o,pose,eye:'open'}))))F.push(k+' '+pose+' fließend')}
      for(const lf of[null,{p:2,a:1,g:0},{p:8,a:.5,g:1}]){const mit=JSON.stringify([build({...o,lf},0),build({...o,lf},1),sideBuild({...o,lf})]),ohne=JSON.stringify([build({...o,lf,sch:null},0),build({...o,lf,sch:null},1),sideBuild({...o,lf,sch:null})]);if(mit===ohne)F.push(k+' Karte ohne Schild');if(!gut(build({...o,lf},0))||!gut(sideBuild({...o,lf})))F.push(k+' Karte')}
      const c=animeBild(o,'neutral',0,0);if(!c)F.push(k+' Porträt');else bild.add(c.toDataURL());
      const b=ksBild(o.sch).getContext('2d').getImageData(0,0,32,32).data;let n=0,rand=0;for(let i=3;i<b.length;i+=4)if(b[i]){n++;const q=i>>2,x=q%32,y=q/32|0;if(!x||!y||x>30||y>30)rand++}if(n<60||rand)F.push(k+' Flugbild')}
    m.eq=alt;return{n:L.length,b:bild.size,F}})())`));
  soll(!r.F.length,r.n+' Rüstungen mit Schild in allen Haltungen, auf der Karte und im Porträt '+r.F.slice(0,6).join(' | '));soll(r.b>=r.n-2,'Porträts unterscheiden sich: '+r.b);
  soll(await ev("(()=>{const m={...S.party.find(m=>m.id==='kael'),wolfG:1};return!ksTraegt(m)&&!lookOf(m).sch&&!lookOf(S.party.find(m=>m.id!=='kael')).sch})()"),'Wolfsgestalt und Gefährten tragen keinen Schild');
  soll(await ev("lookOf({...S.party.find(m=>m.id==='kael'),vampG:1}).sch.k==='vampir'"),'Vampirgestalt trägt den dunklen Schild')}
async function kampf(lang){
  const[p,ev]=await seite(0,{width:1000,height:700},0,lang);
  soll(await ev("skillsOf(S.party.find(m=>m.id==='kael')).includes('schildstoss')"),lang+': alter Spielstand kann den Schildstoß sofort');
  for(const b of['','orden','kreis','daemmerung'])soll(await ev(`(()=>{const f=S.flags.bund;S.flags.bund='${b}';const k=skillsOf(mkMember('kael',15)),j=skillsOf(mkMember('kael',8));S.flags.bund=f;return ${JSON.stringify(KS)}.every(x=>k.includes(x))&&new Set(k).size===k.length&&j.includes('konterstellung')&&!j.includes('schildwurf')})()`),`${lang}: lernt alle fünf, Bund „${b}“`);
  if(lang==='en'){const r=await ev(`${JSON.stringify(KS)}.flatMap(k=>[SK[k].n,SK[k].d]).concat(WK.wehr.n,WK.bollwerk.n).filter(t=>tr(t)===t)`);soll(!r.length,'en: alles übersetzt '+r)}
  await ev("achCheck=()=>0;S.flags.bund='';S.party=['kael','cassian','lyra','brann'].map(i=>mkMember(i,20));window.__et=enemyTurn;enemyTurn=async()=>{};bmsg=async()=>{};busy=true;battle(['golem','skelett','ratte'],{safe:1}).catch(e=>console.error(e.stack));0");
  await p.waitForSelector('.cmd');await ev("window.__frei=()=>{for(const m of B.pa){m.mp=m.st.mmp=300;m.hp=m.st.mhp=5000;delete m.buf}for(const e of B.en){e.hp=e.mhp=99999;delete e.buf;delete e.sts;e.plan=null}};window.__k=B.pa[0];window.__tu=async(k,t)=>{__frei();const h=B.en.map(e=>e.hp);let leer=0;const z=setInterval(()=>{if(!lookOf(__k).sch)leer++},25);await doCmd(__k,{type:'sk',k,t});clearInterval(z);return{d:B.en.map((e,i)=>h[i]-e.hp),leer,ruhe:!__k.ox&&!__k.oy&&!__k.rot&&!__k.pose&&!!lookOf(__k).sch}};0");
  let r=await ev("__tu('schildstoss',B.en[0])");soll(r.d[0]>0&&!r.d[1]&&r.ruhe&&await ev("B.en[0].buf.schwach===2"),lang+': Schildstoß trifft und schwächt '+r.d);
  soll(await ev("(async()=>{__frei();const e=B.en[0],f=()=>({f:{a:'einer',n:['x','x']},t:__k,r:B.runde,d:0,max:1e9});e.plan=f();const h=e.hp;await doCmd(__k,{type:'sk',k:'schildstoss',t:e});const v=e.plan.d/(h-e.hp);e.plan=null;return Math.abs(v-2)<.01})()"),lang+': zählt beim Unterbrechen doppelt');
  r=await ev("__tu('schildwurf',B.en[0])");soll(r.d.every(x=>x>0)&&r.leer>2&&r.ruhe,`${lang}: Schildwurf trifft alle (${r.d}), der Schild fliegt und kommt zurück`);
  await ev("__frei();for(const e of B.en)e.hp=1;0");await ev("(async()=>{const f=__frei;__frei=()=>0;const a=B.en.map(e=>e.hp);await doCmd(__k,{type:'sk',k:'schildwurf',t:B.en[0]});__frei=f})()");soll(await ev("B.en.every(e=>e.hp<=0)&&!!lookOf(__k).sch"),lang+': tödlicher Wurf, Schild ist wieder da');
  await ev("for(const e of B.en){delete e.dying}__frei();0");r=await ev("__tu('dreischlag',B.en[0])");soll(r.d[0]>0&&r.ruhe,lang+': Schild und Klinge '+r.d[0]);
  await ev("__tu('konterstellung',__k)");r=await ev("(async()=>{const e=B.en[0],w=__k.buf.wehr,f=bufM(e,__k),h=e.hp;B.tid=(B.tid||0)+1;hurt(__k,5,0);await konter(e);const d=h-e.hp;B.tid++;await konter(e);return{w,f,d,noch:h-e.hp}})()");soll(r.w===3&&Math.abs(r.f-.7)<.01&&r.d>0&&r.noch===r.d,`${lang}: Konterstellung mindert Schaden und schlägt genau einmal zurück (${r.d})`);
  await ev("__tu('bollwerk',__k)");r=await ev("(()=>{const[k,c]=B.pa,a=k.hp,b=c.hp;hurt(c,90,0);const x=[a-k.hp,b-c.hp];k.hp=0;const b2=c.hp;hurt(c,90,0);x.push(b2-c.hp);k.hp=k.st.mhp;delete k.koR;return x})()");soll(r[0]>0&&r[0]<30&&r[1]===60&&r[2]===90,`${lang}: Bollwerk teilt den Schaden, ohne Kael nicht (${r})`);
  soll(await ev("(()=>{__frei();__k.lb=0;__k.hp=__k.st.mhp;const e=B.en[1];e.plan={f:{a:'einer',n:['x','x']},t:B.pa[1],r:B.runde-1,d:0,max:1e9};const c=autoCmd(__k);e.plan=null;return c.k==='schildstoss'&&c.t===e})()"),lang+': Auto-Kampf stört angekündigte Angriffe');
  await ev("__frei();enemyTurn=__et;0");await p.screenshot({path:path.join(OUT,'schwertschild-'+lang+'.png')})}
async function kaela(){const[,ev]=await seite(1,{width:390,height:844},1);
  soll(await ev(`(()=>{const m=S.party.find(m=>m.id==='kael');return!lookOf(m).sch&&!${JSON.stringify(KS)}.some(k=>skillsOf(mkMember('kael',20)).includes(k))&&!!HELD.haar.kaela.ruest&&!HELD.haar.kaela.panzer})()`),'Kaela behält Sense und Kleid, ohne Schild und Schildkünste')}
await Promise.all([held(),kampf('de'),kampf('en'),kaela()].map(q=>q.catch(e=>soll(false,'Abbruch: '+String(e.message).slice(0,400)))));
soll(!err.length,'keine Seitenfehler '+[...new Set(err)].slice(0,3).join('\n'));
await b.close();srv.close();console.log(schlecht?schlecht+' Fehler':'Alles in Ordnung');process.exit(schlecht?1:0);
