// Fließende Bewegungen (js/bewegung.js): jede Figur in jeder Haltung, auch als Schatten; Größe und Platz der Gegner; ein Kampf mit Kaela.
// Aufruf: node tests/bewegung-test.mjs  (etwa 40 Sekunden)
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import{createRequire}from'node:module';import{fileURLToPath}from'node:url';
const{chromium}=createRequire(import.meta.url)('playwright');const HIER=path.dirname(fileURLToPath(import.meta.url)),REPO=path.join(HIER,'..'),TYP={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const srv=http.createServer((q,r)=>{let p=q.url.split('?')[0];if(p==='/')p='/index.html';const f=path.join(REPO,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYP[path.extname(f)]||'application/octet-stream'});if(p!=='/js/start.js')return r.end(fs.readFileSync(f));
  const t=fs.readFileSync(f,'utf8'),i=t.lastIndexOf('window.claude?.hot?.ready');r.end(t.slice(0,i)+'window.__ev=c=>eval(c);'+t.slice(i))});await new Promise(r=>srv.listen(0,r));
let ok=0,schlecht=0;const pruef=(b,t)=>{b?ok++:schlecht++;if(!b)console.log('FEHLER',t)};
const b=await chromium.launch(),err=[];
async function seite(){const ctx=await b.newContext({viewport:{width:900,height:600},serviceWorkers:'block'});
  await ctx.addInitScript(([s])=>{localStorage.setItem('sonnensiegel-opt',JSON.stringify({lang:'de',lsel:1,mus:0,sfx:0,vib:0,licht:1,fsm:1,pcv:1}));localStorage.setItem('sonnensiegel-mute','1');localStorage.setItem('sonnensiegel-v1',s)},[fs.readFileSync(path.join(HIER,'stand-kap3.json'),'utf8')]);
  const p=await ctx.newPage();p.on('pageerror',e=>err.push(e.stack.slice(0,400)));p.on('console',m=>m.type()==='error'&&err.push(m.text().slice(0,300)));
  await p.goto('http://127.0.0.1:'+srv.address().port);await p.waitForFunction(()=>window.__ev);await p.waitForTimeout(700);
  for(const k of['ArrowDown','Enter']){await p.keyboard.press(k);await p.waitForTimeout(400)}await p.waitForTimeout(1200);return[p,c=>p.evaluate(c=>window.__ev(c),c)]}
// 1. alle Aussehen, alle Haltungen, alle Übergänge vom Stand aus
async function figuren(){const[p,ev]=await seite();
  await ev(`draw=()=>{};window.F={l:[],n:0,bilder:{}};window.LISTE=[...Object.entries(LK),...['kael','lyra','brann','cassian','serana','ivette','wolf','hasel','levin','tarek'].filter(k=>{try{mkMember(k);return 1}catch(e){return 0}}).map(k=>['held '+k,lookOf(mkMember(k))])].filter(([,l])=>l&&typeof l==='object'&&(l.mon||l.dog||l.wolf||l.skin||l.hair));0`);
  const n=await ev('LISTE.length');pruef(n>100,'nur '+n+' Aussehen gefunden');
  for(let i=0;i<n;i+=12)await ev(`{const c=document.createElement('canvas');c.width=300;c.height=260;const x=c.getContext('2d',{willReadFrequently:true});for(const[id,lk]of LISTE.slice(${i},${i+12})){const m={};let T=1e6;
    for(const pose of['idle','run','wind','strike','idle','cast','hurt','guard','victory','kneel','matt','ko','idle'])for(let j=0;j<4;j++){now=T+=45;try{
      const l=pose==='ko'?bwHeld(m,{...lk,pose}):bwFigur(m,{...lk,pose,eye:pose==='hurt'?'hurt':'open'}),P=hdBuild(l);F.n++;
      if(!P.length||P.some(p=>!Number.isInteger(p[0])||!Number.isInteger(p[1])||typeof p[4]!=='string')){F.l.push(id+' '+pose+': ungültige Striche');break}
      x.clearRect(0,0,300,260);fig(l,130,170,1,{hd:1,ctx:x,shadow:j===2});if(j===3&&!lk.eigen&&!x.getImageData(0,0,300,260).data.some(v=>v))F.l.push(id+' '+pose+': leer')}catch(e){F.l.push(id+' '+pose+': '+e.message);break}}
    // im Stand wiederholen sich die Bilder, sonst müsste ständig neu gemalt werden
    const s=new Set();BW.zeit=0;for(let j=0;j<400;j++){now=T+=17;BW.zeit=0;s.add(JSON.stringify(bwFigur(m,{...lk,pose:'idle',eye:'open'})))}if(s.size>44)F.l.push(id+': '+s.size+' verschiedene Bilder im Stand')}};0`);
  const f=JSON.parse(await ev('JSON.stringify(F)'));pruef(!f.l.length,f.l.slice(0,12).join('\\n  '));ok+=n;console.log(n+' Aussehen, '+f.n+' Bilder gemalt');
  // 2. Größe und Platz
  const g=JSON.parse(await ev(`JSON.stringify(Object.keys(EN).flatMap(id=>[1,2,3,4].flatMap(n=>{if(EN[id].boss&&n>1)return[];const r=[];for(let i=0;i<n;i++){const e=mkEnemy(id,i,n);if(!e.lk||e.lk.eigen)continue;if(n===1)mittig(e);const k=gbKasten(e.lk);if(e.y+32*e.s>172||e.x+k.x*e.s<-14||!(e.s>0))r.push(id+' '+n+'/'+i+' x '+e.x+' y '+e.y+' s '+e.s)}return r})))`));
  pruef(!g.length,'Gegner am Rand: '+g.slice(0,8).join(' | '));
  pruef(await ev(`mkEnemy('horn',0,2).s>1.3&&mkEnemy('horn',0,2).y+32*mkEnemy('horn',0,2).s>100`),'gewöhnliche Gegner sind größer');
  await ev(`B={pa:[{},{},{},{}],en:[]};0`);pruef(await ev(`[1,2,3].every(i=>pPos(i)[0]-pPos(i-1)[0]>=22)&&pPos(3)[0]<=272`),'Gruppe steht ohne Überlappen');
  {const hoch=JSON.parse(await ev(`JSON.stringify((()=>{const l=[];for(const id in EN)if(LK[EN[id].look])for(const n of[2,3,4])for(let i=0;i<n;i++){const e=mkEnemy(id,i,n),f=Math.round(e.y+32*e.s);if(f<93||f>168)l.push(id+' '+(i+1)+'/'+n+': '+f)}return l})())`));pruef(!hoch.length,'Alle Gegner stehen auf jedem Platz auf dem Boden '+hoch.slice(0,8))}
  pruef(await ev(`[1,2,3,4].every(n=>{B.pa=Array.from({length:n},()=>({}));return B.pa.every((m,i)=>pPos(i)[1]+32>=90&&pPos(i)[1]+32<=162)})`),'Alle Helden stehen auf dem Boden, der bei etwa 82 bis 88 beginnt');await p.context().close()}
// 3. Kämpfe laufen durch: Kaela mit Sense, Gestalten, Wächter
async function kampf(name,vor,gegner,bed){const[p,ev]=await seite();
  await ev(`S.flags.planTipp=1;onEnter=async()=>{};S.seal=${name.includes('Siegel')};S.map='wald';stack.length=0;UI.innerHTML='';busy=true;gKampfStart=async()=>{};OPT.fast=0;${vor};for(const m of S.party){m.hp=stats(m).mhp;m.mp=99}
    window.HALT=new Set();{const alt=bwFigur;bwFigur=(m,l)=>{const r=alt(m,l);if(S.party.includes(m)){HALT.add(l.pose);if(r.wa)console.error('alte Haltung')}return r}}
    window.ZUG=0;chooseCmd=u=>new Promise(r=>setTimeout(()=>{ZUG++;r({type:'atk',t:aliveEn()[0]})},60));battle(${JSON.stringify(gegner)},{noFlee:1}).then(()=>window.ENDE=1).catch(e=>console.error(e.stack));0`);
  await p.waitForFunction(()=>window.ZUG>=5||window.ENDE,null,{timeout:45000}).catch(()=>{});const r=JSON.parse(await ev(`JSON.stringify({z:ZUG,h:[...HALT],b:${bed||'true'}})`));
  pruef(r.z>=4,name+': nur '+r.z+' Züge');pruef(['idle','run','wind','strike'].every(h=>r.h.includes(h)),name+': Haltungen '+r.h);pruef(r.b,name+': Bedingung');await p.context().close()}
const nurKael="S.party=S.party.filter(m=>m.id==='kael');const K=S.party[0];K.lv=30;EN.hund={...EN.hund,hp:4000,atk:2};";
await Promise.all([figuren(),
  kampf('Kaela mit Sense',"S.fem=1;"+nurKael+"K.eq.w='ordensschwert'",['hund','hund'],"seHaelt(S.party[0])"),
  kampf('Kaela unter dem Siegel',"S.fem=1;"+nurKael+"K.eq.w='ordensschwert'",['hund'])]);
await kampf('Halbwolf',nurKael+"K.wolfG=1",['hund','hund']);
pruef(!err.length,'Seitenfehler: '+[...new Set(err)].slice(0,4).join('\\n'));
await b.close();srv.close();console.log(schlecht?schlecht+' Fehler':'Alles in Ordnung',ok,'geprüft');process.exit(schlecht?1:0);
