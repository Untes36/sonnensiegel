// Test für die Frisuren und den Barbier (js/frisuren.js, js/barbier.js): alle Frisuren aller Helden, Ablauf beim Barbier, Speichern, Englisch, Handy; mit altem Spielstand
// Aufruf (im Ordner tests):  node frisuren-test.mjs   (Bilder landen in tests/ergebnis)
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'),HIER=path.dirname(fileURLToPath(import.meta.url)),REPO=path.resolve(HIER,'..'),OUT=path.join(HIER,'ergebnis');fs.mkdirSync(OUT,{recursive:true});
const E='window.claude?.hot?.ready',TYP={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(REPO,p);if(!f.startsWith(REPO)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':TYP[path.extname(f)]||'application/octet-stream'});let t=fs.readFileSync(f);if(p==='/js/start.js'){t=t.toString();const i=t.lastIndexOf(E);t=t.slice(0,i)+'window.__ev=c=>eval(c);'+t.slice(i)}r.end(t)});
await new Promise(r=>srv.listen(0,r));
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/opt/pw-browsers/chromium'}),err=[];let schlecht=0;const soll=(ok,t)=>{if(!ok)schlecht++;console.log(ok?'ok    ':'FEHLER',t)};
const STAND=fs.readFileSync(path.join(HIER,'stand-kap3.json'),'utf8');
async function seite(fem,viewport,mobil,lang='de'){const s=JSON.parse(STAND);if(fem){s.fem=1;s.party.find(m=>m.id==='kael').n='Kaela'}
  const ctx=await b.newContext({viewport,serviceWorkers:'block',...(mobil?{hasTouch:true,isMobile:true}:{})});
  await ctx.addInitScript(([s,lang])=>{if(localStorage.getItem('fri-test'))return;localStorage.setItem('fri-test','1');localStorage.setItem('sonnensiegel-opt',JSON.stringify({lang,lsel:1,pcv:1,fast:2,mus:0,sfx:0,voice:0,vib:0,wx:0}));localStorage.setItem('sonnensiegel-mute','1');localStorage.setItem('sonnensiegel-v1',s)},[JSON.stringify(s),lang]);
  const p=await ctx.newPage();p.on('pageerror',e=>err.push(String(e.stack).slice(0,300)));p.on('console',m=>m.type()==='error'&&err.push(m.text().slice(0,300)));
  await laden(p,true);return[p,c=>p.evaluate(c=>window.__ev(c),c)]}
async function laden(p,erst){if(erst)await p.goto(`http://127.0.0.1:${srv.address().port}/`);else await p.reload();await p.waitForFunction(()=>window.__ev);await p.waitForTimeout(600);for(const k of['ArrowDown','Enter']){await p.keyboard.press(k);await p.waitForTimeout(250)}
  await p.waitForFunction(()=>window.__ev("mode==='walk'&&!!S"))}
// Sätze wegdrücken, bis eine Auswahl da ist oder nichts mehr offen ist; gibt alle Texte zurück
async function weiter(p,ev){let t='';for(let i=0;i<60;i++){await p.waitForTimeout(90);const s=await p.evaluate(()=>({m:!!document.querySelector('.menu'),t:[...document.querySelectorAll('.dlg,.menu,.panel')].map(e=>e.innerText).join('\n')}));t+=s.t+'\n';
  if(s.m)return t;if(!await ev('stack.length')&&!s.t&&await ev('fade===0'))return t;await p.keyboard.press('Enter')}return t}
const waehl=async(p,n)=>{const l=p.locator('.menu button').filter({hasText:n}).first();await l.click({timeout:4000});await p.waitForTimeout(120)};

{const[p,ev]=await seite(0,{width:1100,height:760},0);
  // 1. Jede Frisur jedes Helden: Porträt, Kampf in allen Haltungen, Karte von allen Seiten
  const r=JSON.parse(await ev(`(()=>{const F=[],HL=Object.keys(FRI_WAHL),ok=P=>P.length&&P.every(q=>q.slice(0,4).every(Number.isFinite)&&typeof q[4]==='string'&&!/NaN|undefined/.test(q[4]));
    const fehlt=Object.keys(HE_KARTE).filter(k=>k!=='wolf'&&LK[k]&&ANIME[k]&&!FRI_WAHL[k]);
    for(const k of HL){if(FRI_WAHL[k].length!==10||new Set(FRI_WAHL[k].map(x=>x[0])).size!==10||!FRI_WAHL[k].every(x=>FRI[x[0]]&&x[1]&&x[2]))F.push(k+': Einträge');if(!SZ['bb'+k])F.push(k+': sagt nichts zum Schnitt');
      const g={port:new Set,kampf:new Set,karte:new Set};
      for(let i=0;i<11;i++){S.fri={[k]:i};const o={...LK[k],w:null,h:null,a:LK[k].a||{t:'leder',c:'#7a5a3a'}};
        g.port.add(animeBild(o,'neutral',0,0).toDataURL());
        const K=[build({...o},0),sideBuild({...o}),build({...o},1)];g.karte.add(JSON.stringify(K));if(!K.every(ok))F.push(k+i+' Karte');
        for(const pose of['idle','walk','atk','cast','hurt','ko','win'])try{const P=hdBuild(bwFigur({},{...o,pose,eye:'open'}));if(!ok(P))F.push(k+i+pose);if(pose==='idle')g.kampf.add(JSON.stringify(P))}catch(e){F.push(k+i+pose+': '+e.message)}}
      for(const q in g)if(g[q].size!==11)F.push(k+' '+q+': nur '+g[q].size+' verschiedene')}
    S.fri={};return JSON.stringify({F,fehlt,n:HL.length})})()`));
  soll(!r.F.length,r.n+' Helden mit je zehn eigenen Frisuren '+r.F.join('; '));soll(!r.fehlt.length,'alle Helden haben Einträge in FRI_WAHL '+r.fehlt);
  await p.context().close()}

// 2. Beim Barbier, PC deutsch und Handy englisch, Kael und Kaela
for(const[fem,vp,mob,lang]of[[0,{width:1100,height:760},0,'de'],[1,{width:844,height:390},1,'en'],[1,{width:390,height:844},1,'de']]){
  const[p,ev]=await seite(fem,vp,mob,lang),N=`${lang} ${vp.width}x${vp.height}: `,en=lang==='en',T=en?{cut:'Get a haircut',talk:'Chat a little',no:'No, thank you',done:/^Done|Finished/,former:'As Before',restore:'Restore',see:'See others',c:'Cut for 20'}:{cut:'Haare schneiden',talk:'Ein wenig plaudern',no:'Nein, danke',done:/^Fertig/,former:'Wie früher',restore:'Haare wieder',see:'Andere ansehen',c:'Schneiden für 20'};
  const pid=fem?'kaela':'kael';let txt='';
  soll(await ev('S.fri===undefined'),N+'alter Spielstand ohne Frisuren lädt');
  await ev(`S.gold=50;go('stadt',19,15);0`);await p.waitForTimeout(1500);
  const plaetze=JSON.parse(await ev(`(()=>{const R=[],f0=S.flags,c0=S.chap,s0=S.seal;for(const c of[1,2,3,4,5])for(const s of[0,1])for(const x of[{},{route:1},{lichtWeg:1}]){S.chap=c;S.seal=s;S.flags={...f0,...x};const a=ents(),l=a.filter(e=>e.id==='barbier'||e.id==='bbstuhl');for(const e of l)if(a.some(q=>q!==e&&q.x===e.x&&q.y===e.y))R.push(c+'/'+s+e.id);if(!l.length&&a.some(e=>e.id==='schmiedin'))R.push(c+'/'+s+JSON.stringify(x)+' fehlt')}S.flags=f0;S.chap=c0;S.seal=s0;return JSON.stringify(R)})()`));
  soll(!plaetze.length,N+'Barbier und Stuhl stehen frei '+plaetze);
  await ev(`(()=>{placePlayer(19,16);S.dir='up'})();0`);await p.waitForTimeout(500);await p.screenshot({path:path.join(OUT,`barbier-platz-${lang}-${vp.width}.png`)});
  await ev(`ents().find(e=>e.id==='bbstuhl').talk();0`);txt+=await weiter(p,ev);
  await waehl(p,T.talk);txt+=await weiter(p,ev);await waehl(p,T.talk);txt+=await weiter(p,ev);
  await waehl(p,T.cut);txt+=await p.evaluate(()=>document.querySelector('.menu').innerText);
  const erster=await ev('S.party[0].n');await waehl(p,erster);
  const l=p.locator('.menu button'),n=await l.count();soll(n===12,N+'zehn Frisuren, wie früher und fertig ('+n+')');
  const vor=()=>p.evaluate(()=>document.querySelector('.eqpor').toDataURL()+document.querySelector('.eqfig').toDataURL());
  const bilder=new Set;for(let i=0;i<10;i++){await p.keyboard.press('ArrowDown');await p.waitForTimeout(120);bilder.add(await vor())}soll(bilder.size===10,N+'Vorschau zeigt jede Frisur');
  await p.screenshot({path:path.join(OUT,`barbier-${lang}-${vp.width}.png`)});txt+=await p.evaluate(()=>document.querySelector('.panel').innerText);
  await p.keyboard.press('ArrowUp');await p.waitForTimeout(150);await p.screenshot({path:path.join(OUT,`barbier-unten-${lang}-${vp.width}.png`)});
  soll(await p.evaluate(()=>{const m=document.querySelector('.panel .menu'),o=m.querySelector('button.on').getBoundingClientRect(),q=document.querySelector('.panel').getBoundingClientRect();return o.bottom<=q.bottom+1&&o.top>=q.top}),N+'die gewählte Zeile bleibt sichtbar');
  const passt=await p.evaluate(()=>{const q=document.querySelector('.panel').getBoundingClientRect();return q.top>=0&&q.left>=0&&q.bottom<=innerHeight+1&&q.right<=innerWidth+1});soll(passt,N+'Fenster passt auf den Bildschirm');
  await l.nth(2).click();txt+=await p.evaluate(()=>document.querySelector('.panel').innerText);
  await waehl(p,T.see);soll(await ev('S.gold')===50&&!await ev(`(S.fri||{}).${pid}`),N+'nur ansehen kostet nichts');
  await l.nth(2).click();await waehl(p,T.c);await p.waitForTimeout(1700);txt+=await weiter(p,ev);
  if(await p.locator('.dlg').count()&&/unsichtbar|Hide/.test(await p.locator('.dlg').first().innerText()))await p.keyboard.press('Enter'),await p.waitForTimeout(200);
  soll(await ev('S.gold')===30&&await ev(`S.fri.${pid}`)===3,N+'Schnitt kostet 20 Gold');
  soll(await ev(`lookOf(S.party.find(m=>m.id==='kael')).fri`)===3,N+'der Held trägt die neue Frisur');
  // zu wenig Gold
  await ev('S.gold=5;0');await p.waitForTimeout(200);await waehl(p,erster);await l.nth(0).click();await p.waitForTimeout(150);
  soll(await p.locator('.menu button.on').innerText().then(t=>t.includes(T.see)),N+'ohne Gold kein Schnitt');txt+=await p.evaluate(()=>document.querySelector('.panel').innerText);
  await p.keyboard.press('Escape');await p.waitForTimeout(150);await p.keyboard.press('Escape');await p.waitForTimeout(150);await p.keyboard.press('Escape');await p.waitForTimeout(150);
  await waehl(p,T.no);await p.waitForTimeout(300);await weiter(p,ev);/* neue Sätze der Stadt können folgen */soll(await ev('stack.length')===0,N+'Gespräch endet sauber');
  // neu laden: die Frisur bleibt; Neues Spiel+ nimmt sie mit
  await laden(p);soll(await ev(`S.fri.${pid}`)===3,N+'Frisur bleibt nach dem Neuladen');soll(await ev(`mkCarry().fri.${pid}`)===3,N+'Neues Spiel+ nimmt sie mit');
  // zurück zum alten Haar, umsonst
  await ev(`S.gold=5;go('stadt',19,15);0`);await p.waitForTimeout(1200);await ev(`bbSchnitt(S.party.find(m=>m.id==='kael'));0`);await p.waitForTimeout(200);await waehl(p,T.former);await waehl(p,T.restore);await p.waitForTimeout(1700);txt+=await weiter(p,ev);if(await p.locator('.menu').count())await p.keyboard.press('Enter');
  soll(await ev('S.gold')===5&&!await ev(`S.fri.${pid}`),N+'wie früher ist umsonst');
  if(en){const de=await ev(`(()=>{const o=[];for(const k in SZ)if(/^bb/.test(k))for(const r of SZ[k])if(!r[2]||gT(r[1])!==r[2])o.push(k);for(const k in FRI_WAHL)for(const w of FRI_WAHL[k])if(gT(w[1])!==w[2])o.push(w[1]+'→'+gT(w[1]));return o.join()})()`);soll(!de,N+'alle Sätze übersetzt '+de);
    const rest=txt.match(/[^\n]*(?:[äöüß]|\b(?:der|die|das|nicht|und|Haare|Stufe|trägt|umsonst|für)\b)[^\n]*/g);soll(!rest,N+'kein Deutsch auf dem Schirm '+(rest?[...new Set(rest)].slice(0,5).join(' | '):''))}
  await p.context().close()}
soll(!err.length,'keine Fehler im Browser '+[...new Set(err)].slice(0,4).join(' | '));
console.log(schlecht?schlecht+' Fehler':'Alles in Ordnung');await b.close();srv.close();process.exit(schlecht?1:0);
