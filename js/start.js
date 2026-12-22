// Sunseal · Zeichnen, Zielhilfe und Start
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig.
/* ---------- Zeichnen ---------- */
function flick(id){
  const p=([0,.0006,.0018,.0035,.007][S.chap]||0)*(1+Math.min(riss(),RISS_N)/RISS_N*2.1);
  if(Math.random()<p)FL[id]=now+110;
  return FL[id]>now;
}

/* ---------- Zielhilfe: Hinweiszeile und Pfeil zum nächsten Ziel ---------- */
function goalTgt(){
  const f=S.flags;
  if(S.rb)return rbGoal();
  if(S.tt&&typeof ttGoal==='function')return ttGoal();
  {const mz=typeof mutterZiel==='function'&&mutterZiel();if(mz)return mz}
  if(f.lichtWeg&&!f.aurelBoss)return{map:'dom',id:'aurel',t:'Ziel: Aurelian in der Kathedrale von Aurenhall'};
  if(f.final&&!f.route)return null;
  if(f.route)return{map:'dom',id:'aurel',t:'Ziel: Aurelian in der Kathedrale von Aurenhall'};
  if(f.endB)return{map:'klamm',t:'Ziel: Mit Lyra sprechen, dann zum Höhlenausgang'};
  if(f.hexe&&!ch3Open()){
    if(!f.bericht3&&!f.gift2)return{map:'burg',id:'aurel',t:'Ziel: Aurelian in der Sonnenburg Bericht erstatten'};
    if(!f.archiv)return S.map==='archiv'?{map:'archiv',id:f.archivar?'landbuch':'archivar',t:'Ziel: Das Landbuch aus dem Archiv holen'}:{map:'stadt',id:'bischof',t:'Ziel: Das Landbuch aus dem Archiv holen – Kathedrale in Aurenhall'};
    if(S.map==='kerker'&&!f.kgate)return{map:'kerker',id:'kins',t:'Ziel: Das Gitter im Kerker öffnen – die Hebel'};
    return{map:'kerker',id:'koloss',t:'Ziel: Den Kettenkoloss im Kerker der Sonnenburg bannen'};
  }
  if(f.hexe){if(!f.klamm)return{map:'klamm',t:'Ziel: Dornenklamm – vom Grenzweg nach Süden'};
    if(!f.stein)return{map:'klamm',id:'stein',t:'Ziel: Den Steinwächter in der Dornenklamm besiegen'};
    return{map:'hoehle',t:'Ziel: Die alte Höhle am Grund der Klamm'}}
  if(f.hirte){
    if(ch2Open()){const sp=SPUR.find(k=>!f[k]);if(sp)return S.map==='garten'?{map:'garten',id:sp,t:'Ziel: Spuren im Kräutergarten suchen'}:{map:'garten',t:'Ziel: Den Nebelwald durchsuchen – ein Garten im Westen'};return{map:'wald',id:'hexe',t:'Ziel: Die Lichtung im Norden des Nebelwalds'}}
    if(!f.bericht&&!f.gift1)return{map:'burg',id:'aurel',t:'Ziel: Aurelian in der Sonnenburg Bericht erstatten'};
    if(!f.kessel&&has('brann'))return{map:'kessel',id:!f.khaus?'khaus':!f.kgrab?'kgrab':!f.kbanner?'kbanner':'kbrunnen',t:'Ziel: Mit Brann nach Kessel – südlich des Grenzwegs'};
    const r=C2_REG.find(r=>!f[r[0]]);return{map:r[1],id:r[0],t:`Ziel: Die drei Grenzgebiete säubern (${c2n()}/3) – ${r[2]}`};
  }
  if(!f.dorf&&!(f.wacht&&f.jost)){
    if(!f.wacht)return{map:'wacht',id:!f.wauftrag?'rudger':!f.wf1?'wf1':!f.wf2?'wf2':!f.wk?'wk':!f.wsignal?'signal':'rudger',t:'Ziel: Meldung beim Wachturm – im Südosten des Grenzwegs'};
    return{map:'feld',id:'jost',t:'Ziel: Den Schwarzen Jost vertreiben – Lager im Nordosten'};
  }
  const fl=['f1','f2','f3'].find(k=>!f[k]);
  if(fl&&S.map==='dorf')return{map:'dorf',id:fl,t:'Ziel: Weidenau von Schatten säubern'};
  return{map:'dorf',id:'hirte',t:'Ziel: Weidenau – über den Grenzweg nach Osten'};
}
function goalPoint(){
  const g0=goalTgt();if(!g0)return null;
  if(S.map===g0.map){if(g0.x!=null)return{x:g0.x,y:g0.y,t:g0.t};if(!g0.id)return{t:g0.t};const e=ents().find(e=>e.id===g0.id);return e?{x:e.x,y:e.y,t:g0.t}:{t:g0.t}}
  const seen={[S.map]:1},q=[[S.map,null]];
  while(q.length){const[m,first]=q.shift();for(const ex of MAPS[m].exits||[]){if(seen[ex.to]||!MAPS[ex.to])continue;seen[ex.to]=1;const fx=first||ex;if(ex.to===g0.map)return{x:fx.x,y:fx.y,t:g0.t,exit:1};q.push([ex.to,fx])}}
  return{t:g0.t};
}
let GPc=null,GCel=null,GCt='';
function goalChip(t){
  if(!GCel){GCel=document.createElement('div');GCel.className='goalc nt';document.getElementById('screen').appendChild(GCel)}
  const show=!!t&&mode==='walk'&&!stack.length&&!busy;
  if(show&&t!==GCt){GCt=t;GCel.textContent=t}
  GCel.style.opacity=show?'1':'0';
}
function drawGoal(ox,oy){
  if(!OPT.guide||!S||S.map==='turm'){goalOff();return}
  if(!GPc||GPc.k!==S.map+'|'+JSON.stringify(S.flags).length+'|'+S.party.length){GPc={k:S.map+'|'+JSON.stringify(S.flags).length+'|'+S.party.length,p:goalPoint()}}
  const p=GPc.p;if(!p)return;
  goalChip(gT(p.t));g.save();
  if(p.x!=null){
    const tx=p.x*T+8-ox,ty=p.y*T-oy,b=Math.sin(now/180)*2,on=tx>-4&&tx<W+4&&ty>-4&&ty<H+4;
    const ar=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(1.5,1.5);g.fillStyle='#1a1020';g.beginPath();g.moveTo(7,0);g.lineTo(-5,-6);g.lineTo(-2,0);g.lineTo(-5,6);g.closePath();g.fill();
      g.fillStyle='#ffcf33';g.beginPath();g.moveTo(5,0);g.lineTo(-4,-4.5);g.lineTo(-1.5,0);g.lineTo(-4,4.5);g.closePath();g.fill();g.restore()};
    if(on){if(Math.hypot(p.x-S.x,p.y-S.y)>1.5)ar(tx,ty-6+b,Math.PI/2)}
    else{const px=P.px+8-ox,py=P.py+8-oy,a=Math.atan2(ty+8-py,tx-px);const m=14,ex=Math.max(m,Math.min(W-m,px+Math.cos(a)*400)),ey=Math.max(22,Math.min(H-m,py+Math.sin(a)*400));
      const k=Math.min((ex-px)/Math.cos(a)||1e9,(ey-py)/Math.sin(a)||1e9);const qx=Math.max(m,Math.min(W-m,px+Math.cos(a)*Math.abs(k))),qy=Math.max(22,Math.min(H-m,py+Math.sin(a)*Math.abs(k)));
      g.globalAlpha=.85+.15*Math.sin(now/200);ar(qx+Math.cos(a)*b,qy+Math.sin(a)*b,a)}
  }
  g.restore();
}
function drawWalk(){
  markFog();
  const m=MAPS[S.map],mw=m.rows[0].length,mh=m.rows.length;
  const cxp=Math.max(0,Math.min(mw*T-W,P.px+8-W/2)),cyp=Math.max(0,Math.min(mh*T-H,P.py+8-H/2));
  const ox=Math.floor(cxp),oy=Math.floor(cyp);
  landZeichnen(ox,oy);
  ortTick();
  const list=ents().map(e=>({...schildRuecken(e),py:e.flach?-1:e.y*T+(e.wy||0)}));
  list.push(...gebaeudeListe());
  list.push({id:'_p',player:1,py:P.py});
  list.sort((a,b)=>a.py-b.py);
  for(const e of list){
    if(e.bau){bauZeichnen(e.bau,ox,oy);continue}
    if(e.player){
      const st=P.moving?[1,0,2,0][Math.floor((P.px+P.py)/4)%4]:0,bob=P.moving&&st===0?-1:0,px_=Math.round(P.px-ox),py_=Math.round(P.py-oy);
      gshadow(px_,py_);
      fig({...(S.rb?rbLook():lookOf(S.party[0])),fr:st,eye:now%3600<110?'blink':'open'},px_,py_-8+bob,1,{back:S.dir===0,side:S.dir===1||S.dir===3,flip:S.dir===1});
      continue;
    }
    const sx=Math.round(e.x*T-ox+(e.wx||0)),sy=Math.round(e.y*T-oy+(e.wy||0));
    if(e.prop){ortProp(e,sx,sy);continue}
    if(sx<-T||sy<-2*T||sx>W||sy>H+T)continue;
    if(e.item){const k=Math.floor(now/250)%2;g.fillStyle='#f4e8c0';g.fillRect(sx+6,sy+9,4,4);g.fillStyle='#fff';g.fillRect(sx+(k?3:11),sy+(k?5:4),1,1);g.fillRect(sx+(k?12:4),sy+(k?3:11),1,1);continue}
    if(e.spot)continue;
    if(e.lager){// Lager der eingemauerten Bergleute: drei Decken nebeneinander, davor ein kalter Kessel
      const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(sx+x,sy+y,w,h)};
      [[-3,'#5a4a3a'],[3,'#4a5046'],[9,'#54424a']].forEach(([y,c])=>{R(-4,y-1,20,7,'#1a1020');R(-3,y,14,5,c);R(-3,y,14,1,'#7a6a58');R(2,y+1,1,4,'#2e2630');R(7,y+1,1,4,'#2e2630');R(11,y+1,4,4,'#a89888');R(11,y+1,4,1,'#3a2c24')});
      R(-13,8,8,7,'#1a1020');R(-12,9,6,5,'#4a4a56');R(-12,9,6,1,'#7a7a86');continue}
    if(e.trace){g.fillStyle='rgba(30,22,18,.5)';for(const[a,b]of[[3,4],[9,7],[3,10],[9,13]]){g.fillRect(sx+a,sy+b,4,2);g.fillRect(sx+a+1,sy+b-1,2,1)}continue}
    if(e.lantern){g.fillStyle='#3a2414';g.fillRect(sx+7,sy+6,2,10);g.fillStyle='#1a1020';g.fillRect(sx+4,sy,8,8);g.fillStyle=e.lit?(Math.floor(now/300)%2?'#ffe07a':'#ffc040'):'#3a3a44';g.fillRect(sx+5,sy+1,6,6);if(!e.lit){g.fillStyle='#1a1020';g.fillRect(sx+6,sy+2,1,4);g.fillRect(sx+9,sy+3,1,3)}else{g.fillStyle='rgba(255,220,120,.18)';g.fillRect(sx-2,sy-4,20,16)}continue}
    if(e.brazier){g.fillStyle='#1a1020';g.fillRect(sx+2,sy+7,12,9);g.fillStyle='#5a5a66';g.fillRect(sx+3,sy+8,10,3);g.fillStyle='#3a3a44';g.fillRect(sx+5,sy+11,6,4);g.fillStyle='#2a2020';g.fillRect(sx+4,sy+7,8,2);continue}
    if(e.lever){g.fillStyle='#3a3a44';g.fillRect(sx+4,sy+11,8,4);g.fillStyle='#5a5a66';g.fillRect(sx+5,sy+12,6,2);g.save();g.translate(sx+8,sy+12);g.rotate(e.on?.6:-.6);g.fillStyle='#8a6a3a';g.fillRect(-1,-9,2,9);g.fillStyle=e.on?'#7af07a':'#e05050';g.fillRect(-2,-11,4,3);g.restore();continue}
    if(e.tower){// Sternenturm am Bergpass: schmaler Turm aus dunklem Stein, Kristall auf der Spitze
      const x0=sx-12,w=40,top=sy-62,R=(x,y,ww,hh,c)=>{g.fillStyle=c;g.fillRect(x,y,ww,hh)},pl=Math.floor(now/300)%4;
      R(x0-2,sy+14,w+4,3,'rgba(20,16,32,.35)');
      R(x0,top+10,w,sy+16-top-10,'#1a1020');R(x0+1,top+11,w-2,sy+15-top-10,'#4a4a5c');
      for(let y=top+14;y<sy+14;y+=6)for(let x=x0+2+((y/6|0)%2)*4;x<x0+w-3;x+=8)R(x,y,5,1,'#3a3a4a');
      R(x0+1,top+11,4,sy+4-top,'#5a5a6e');R(x0+w-6,top+11,5,sy+4-top,'#363644');
      for(const yy of [top+30,sy-14])R(x0-1,yy,w+2,3,'#1a1020'),R(x0,yy,w,2,'#e8f0f8');
      R(x0-3,top+6,w+6,6,'#1a1020');R(x0-2,top+7,w+4,4,'#5a5a6e');
      for(let i=0;i<5;i++)R(x0-3+i*10,top,6,7,'#1a1020'),R(x0-2+i*10,top+1,4,5,'#5a5a6e'),R(x0-2+i*10,top,4,2,'#f0f6fc');
      R(x0-2,top+6,w+4,2,'#f0f6fc');
      const cr=pl%2?'#7af0ff':'#c8faff';const cx=x0+w/2;
      R(cx-4,top-14,8,14,'#1a1020');R(cx-3,top-12,6,10,cr);R(cx-1,top-16,2,4,'#1a1020');R(cx-1,top-15,2,2,'#ffffff');R(cx-2,top-11,1,6,'#ffffff');
      g.save();g.globalAlpha=.18+.08*Math.sin(now/300);g.fillStyle='#7af0ff';g.beginPath();g.arc(cx,top-7,14,0,7);g.fill();g.restore();
      for(let k=0;k<3;k++){const a=now/700+k*2.1;R(cx+Math.round(Math.cos(a)*13),top-7+Math.round(Math.sin(a)*6),1,1,'#ffffff')}
      for(const [wx,wy] of [[cx-2,top+18],[cx-2,top+38],[x0+7,top+24],[x0+w-9,top+44]])R(wx,wy,4,7,'#1a1020'),R(wx+1,wy+1,2,5,pl===0&&wx===cx-2?'#c8faff':'#7a9ab8');
      R(sx+3,sy+2,10,14,'#1a1020');R(sx+4,sy+4,8,12,'#241c2c');R(sx+5,sy+2,6,2,'#1a1020');
      R(sx+7,sy-4,2,4,e.lit?cr:'#4a4a56');R(sx+6,sy-3,4,2,e.lit?cr:'#4a4a56');
      continue}
    if(e.rune){g.fillStyle='#1a1020';g.fillRect(sx+3,sy+1,10,15);g.fillStyle='#7a7a86';g.fillRect(sx+4,sy+2,8,13);g.fillStyle='#62626e';g.fillRect(sx+4,sy+12,8,3);const c=e.lit?(Math.floor(now/250)%2?'#7af0ff':'#c8faff'):'#4a4a56';g.fillStyle=c;g.fillRect(sx+7,sy+4,2,7);g.fillRect(sx+5,sy+6,6,2);g.fillRect(sx+5,sy+10,2,1);g.fillRect(sx+9,sy+10,2,1);if(e.lit){g.fillStyle='rgba(122,240,255,.22)';g.fillRect(sx+1,sy,14,17)}continue}
    if(e.emblem){const bg={orden:'#f6f0dc',kreis:'#3a5a2a',daemmerung:'#1a0c22'}[e.emblem];g.fillStyle='#1a1020';g.fillRect(sx+1,sy+1,14,14);g.fillStyle=bg;g.fillRect(sx+2,sy+2,12,12);drawSym(g,e.emblem,sx+3,sy+3,1);if(e.torn){g.fillStyle='#1a1020';for(let i=0;i<14;i++)g.fillRect(sx+1+i,sy+2+Math.round(i*.9),2,2);g.fillStyle='#3a2a1e';g.fillRect(sx+9,sy+10,6,6)}continue}
    if(e.gate){g.fillStyle='#1a1a20';g.fillRect(sx,sy,16,16);g.fillStyle='#8a8a96';for(let i=1;i<16;i+=4)g.fillRect(sx+i,sy,2,16);g.fillRect(sx,sy+3,16,2);g.fillRect(sx,sy+11,16,2);continue}
    if(e.sign){g.fillStyle='#3a2414';g.fillRect(sx+7,sy+8,2,8);g.fillStyle='#1a1020';g.fillRect(sx+2,sy+2,12,8);g.fillStyle=e.stone?'#8a8a90':'#8a5a2a';g.fillRect(sx+3,sy+3,10,6);g.fillStyle=e.stone?'#5a5a60':'#5b3a22';g.fillRect(sx+5,sy+5,6,1);g.fillRect(sx+5,sy+7,4,1);continue}
    if(e.board){g.fillStyle='#3a2414';g.fillRect(sx+3,sy+9,2,7);g.fillRect(sx+11,sy+9,2,7);g.fillStyle='#1a1020';g.fillRect(sx,sy,16,11);g.fillStyle='#8a5a2a';g.fillRect(sx+1,sy+1,14,9);g.fillStyle='#5b3a22';g.fillRect(sx+1,sy+1,14,1);g.fillStyle='#f4e8c0';g.fillRect(sx+2,sy+3,5,5);g.fillRect(sx+9,sy+2,4,4);g.fillStyle='#e0cfa0';g.fillRect(sx+8,sy+7,6,2);g.fillStyle='#c03030';g.fillRect(sx+4,sy+3,1,1);g.fillRect(sx+11,sy+2,1,1);continue}
    if(e.dummy){// Strohpuppe für die Rückblende
      g.fillStyle='#1a1020';g.fillRect(sx+7,sy+2,3,14);g.fillRect(sx+3,sy+4,11,3);g.fillStyle='#6a4a2a';g.fillRect(sx+8,sy+3,1,13);g.fillRect(sx+4,sy+5,9,1);
      g.fillStyle='#1a1020';g.fillRect(sx+4,sy-6,9,11);g.fillStyle='#d8b860';g.fillRect(sx+5,sy-5,7,9);g.fillStyle='#b89840';g.fillRect(sx+5,sy+1,7,1);g.fillRect(sx+6,sy-3,1,7);
      g.fillStyle='#2a2020';g.fillRect(sx+6,sy-3,1,1);g.fillRect(sx+9,sy-3,1,1);g.fillRect(sx+7,sy,3,1);continue}
    if(e.chest){g.fillStyle='#1a1020';g.fillRect(sx+2,sy+5,12,10);g.fillStyle='#8a5a2a';g.fillRect(sx+3,sy+6,10,8);g.fillStyle='#e0a92c';g.fillRect(sx+3,sy+9,10,1);g.fillRect(sx+7,sy+8,2,3);continue}
    if(e.fire){const k=Math.floor(now/120)%3;g.fillStyle='#5b3a22';g.fillRect(sx+3,sy+12,10,2);g.fillStyle='#ff8a2a';g.fillRect(sx+5,sy+6+k,6,6-k);g.fillStyle='#ffe07a';g.fillRect(sx+7,sy+9,2,3);continue}
    const sh=e.shadow&&!flick(e.id),lk=e.lk||LK[e.look];
    // Figuren drehen sich zu Kael, wenn er nah ist
    const dx=S.x-e.x,dy=S.y-e.y,near=Math.abs(dx)+Math.abs(dy)<=2&&!lk.dog&&!e.geh;
    const side=e.geh?e.geh.x!==0:near&&Math.abs(dx)>Math.abs(dy),back=e.geh?e.geh.y<0:near&&!side&&dy<0,rechts=e.geh?e.geh.x>0:dx>0,schritt=e.geh?[1,0,2,0][Math.floor(now/110)%4]:0;
    const ph=(e.x*131+e.y*71)%3000;
    gshadow(sx,sy);
    if(e.shadow&&!lk.mon){if(sh)mapWisp(e.x*T,e.y*T-8);else fig(lk,sx+(Math.random()<.5?-2:2),sy-8,1,{shadow:true,alpha:.35,noAura:1,side,back,flip:side&&rechts})}
    if(lk.mon){fig({...lk,fr:Math.floor((now+ph)/300)%2,sw:Math.floor((now+ph)/600)%2,eye:'open'},sx-4,sy-17,1,{hd:1});continue}
    fig({...lk,fr:schritt,eye:(now+ph)%3400<110?'blink':'open'},sx,sy-8-(e.geh&&!schritt?1:0),1,{shadow:sh,side,back,flip:side&&rechts});
  }
  // Schilder über Händlern, Schmiede, Gasthaus usw.
  for(const e of list){const k=!e.player&&svcOf(e);if(!k)continue;const sx=e.x*T-ox,sy=e.y*T-oy;if(sx<-T||sy<-T||sx>W+T||sy>H+T)continue;
    svcBubble(g,k,sx+8,e.board?sy:sy-8)}
  drawWisps(ox,oy);
  drawWeather(ox,oy,FDT);
  if(S.map==='moor'){// Moornebel: dunkler Schleier und treibende Schwaden
    g.fillStyle='rgba(18,30,26,.42)';g.fillRect(0,0,W,H);
    for(let i=0;i<7;i++){const fx=((now/60+i*97)%(W+120))-60,fy=20+i*31+Math.sin(now/1500+i)*6;
      g.fillStyle='rgba(190,215,200,.07)';g.beginPath();g.ellipse(fx,fy,50,9,0,0,7);g.fill()}
  }
  drawNight(ox,oy);
  drawGoal(ox,oy);
}
function goalOff(){if(GCel)GCel.style.opacity='0'}
function gshadow(x,y){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+8,y+15,5,1.6,0,0,7);g.fill()}
const bgC={},bgL={};
function battleBG(kind){
  const key=kind;if(bgC[key])return bgC[key];
  const c=document.createElement('canvas');c.width=320;c.height=180;let t=c.getContext('2d');
  // Bewegte Schichten: eigene Leinwand, später verschoben (vx), pulsierend (pulse) oder schaukelnd (bob)
  const LY=bgL[key]=[];
  const layer=(o,fn)=>{const lc=document.createElement('canvas');lc.width=320;lc.height=180;const keep=t;t=lc.getContext('2d');fn();t=keep;LY.push({c:lc,...o})};
  const ellW=(x,y,rx,ry,col)=>{for(const d of [-320,0,320])ell(x+d,y,rx,ry,col)};
  const q=Math.random;// eigene Zufallszahlen für neue Schichten, damit die alten Bilder gleich bleiben
  const puffs=(n,y0,y1,col)=>{for(let i=0;i<n;i++){const x=q()*320|0,y=y0+q()*(y1-y0)|0,w=40+q()*50|0,h=5+q()*5|0;for(let j=0;j<3;j++){const ww=Math.round(w*(1-j*.3)),hh=Math.round(h*(1-j*.3));for(const d of [-320,0,320])R(x+d-(ww>>1),y-(hh>>1),ww,hh,col)}}};
  let sd=4321;const r=()=>((sd=(sd*1103515245+12345)&0x7fffffff)/0x7fffffff);
  const R=(x,y,w,h,col)=>{t.fillStyle=col;t.fillRect(x,y,w,h)};
  const grad=(y0,y1,cols)=>{const gr=t.createLinearGradient(0,y0,0,y1);cols.forEach((cc,i)=>gr.addColorStop(i/(cols.length-1),cc));t.fillStyle=gr;t.fillRect(0,y0,320,y1-y0)};
  const ell=(x,y,rx,ry,col)=>{t.fillStyle=col;t.beginPath();t.ellipse(x,y,rx,ry,0,0,7);t.fill()};
  const ground=(y0,cols)=>{for(let y=y0;y<180;y+=2){const sc=1+(y-y0)/40;for(let x=0;x<320;x+=2){const v=(Math.sin(x*.05/sc+y*.17)*Math.cos(y*.11-x*.023/sc)+Math.sin(x*.013+y*.05)*.6+1.6)/3.2,n=v*.75+r()*.25;R(x,y,2,2,cols[n<.42?1:n<.62?0:n<.8?2:n<.86?0:3])}}
    for(let i=0;i<70;i++){const y=y0+4+r()*(180-y0),w=4+r()*16*(1+(y-y0)/50);R(r()*320,y,w,1,cols[1])}};
  const hills=(base,amp,f,ph,col)=>{for(let x=0;x<320;x++){const h=base-amp*(Math.sin(x*f+ph)*.6+Math.sin(x*f*2.3+ph*2)*.4);R(x,h,1,base+40-h,col)}};
  switch(kind){
    case 'feld':
      grad(0,78,['#4a7ad0','#8ab4ec','#dceaf8']);
      layer({vx:4,h:50},()=>{for(let i=0;i<7;i++){const x=r()*320,y=8+r()*34;ellW(x,y,18+r()*20,5+r()*4,'#ffffffcc');ellW(x+10,y-4,12,5,'#ffffffdd')}});
      hills(58,10,.02,1,'#7aa0c0');hills(68,8,.035,3,'#5a8a6a');
      for(let x=0;x<320;x+=6){const h=4+r()*6;ell(x,74-h/2,5,h,'#2f5a34')}
      ground(76,['#5a9a44','#4c8a3c','#6aaa52','#3f7530']);
      t.globalAlpha=.9;ell(170,140,120,18,'#a8855a');ell(170,140,110,15,'#b9925f');t.globalAlpha=1;
      for(let i=0;i<300;i++){const x=60+r()*220,y=126+r()*28;if(((x-170)/110)**2+((y-140)/15)**2<1)R(x|0,y|0,2,1,r()<.5?'#a47d4f':'#caa676')}
      for(let i=0;i<40;i++)R(r()*320|0,80+r()*90|0,2,2,['#f4e25c','#ffffff','#f08aa8'][i%3]);
      break;
    case 'dorf':
      grad(0,78,['#2a1e3a','#6a4462','#c8805a']);
      layer({vx:3,h:46},()=>{for(let i=0;i<6;i++){const x=q()*320,y=6+q()*26;ellW(x,y,22+q()*20,3+q()*3,'rgba(40,24,48,.45)')}});
      for(let i=0;i<5;i++){const x=20+i*70+r()*20;for(let k=0;k<8;k++)ell(x+k*3,60-k*7,8+k*2,5+k,`rgba(60,50,60,${.5-k*.05})`)}
      for(let i=0;i<6;i++){const x=i*58+r()*14,w=30+r()*14,h=16+r()*8,y=76-h;R(x,y,w,h,'#4a3a34');
        t.fillStyle='#2a1e1e';t.beginPath();t.moveTo(x-3,y);t.lineTo(x+w/2,y-12);t.lineTo(x+w+3,y);t.fill();
        for(let k=0;k<3;k++)R(x+4+k*(w/3),y+5,4,4,r()<.4?'#ff9a40':'#1a1212');R(x,y+h-1,w,1,'#2a1e1e')}
      for(let x=0;x<320;x+=9){R(x,70,2,10,'#3a2a20')}R(0,72,320,1,'#3a2a20');R(0,76,320,1,'#3a2a20');
      ground(78,['#6a5a4c','#5a4c40','#7a6a5a','#3c322c']);
      for(let i=0;i<14;i++)ell(r()*320,90+r()*80,8+r()*14,3+r()*3,'#3a302a88');
      break;
    case 'wald':
      grad(0,80,['#10261c','#1e4430','#3e6a44']);
      for(let i=0;i<12;i++){const x=r()*320,w=6+r()*12,col=r()<.5?'#2a1e14':'#3a2a1c';R(x,0,w,80,col);R(x+1,0,2,80,'#4a3a26');R(x+w-2,0,2,80,'#1a120c')}
      for(let i=0;i<20;i++)ell(r()*320,r()*24,26+r()*20,10+r()*8,r()<.5?'#1f4a28':'#2c5a30');
      layer({pulse:[.55,1],ps:5200},()=>{t.globalAlpha=.14;t.fillStyle='#e8ffd0';for(let i=0;i<4;i++){const x=40+i*80+r()*30;t.beginPath();t.moveTo(x,0);t.lineTo(x+14,0);t.lineTo(x+60,180);t.lineTo(x+30,180);t.fill()}t.globalAlpha=1});
      ground(78,['#3a5a2a','#2e4a22','#4a6a32','#243a1a']);
      t.globalAlpha=.25;grad(66,92,['#ffffff00','#dfe8e0','#ffffff00']);t.globalAlpha=1;
      for(let i=0;i<12;i++){const x=r()*320,y=90+r()*80;R(x,y,10+r()*20,2,'#3a2a1a');R(x+4,y+2,8,1,'#2a1e12')}
      for(let i=0;i<60;i++)R(r()*320|0,80+r()*95|0,2,1,['#8a6a2a','#a07a30','#5a7a3a'][i%3]);
      layer({vx:7},()=>puffs(6,62,90,'rgba(220,235,220,.06)'));
      layer({vx:15},()=>puffs(4,150,176,'rgba(220,235,220,.07)'));
      break;
    case 'hoehle':
      R(0,0,320,82,'#3a3240');
      for(let y=0;y<82;y+=11){let x=-(r()*16|0);while(x<320){const w=14+r()*14|0,col=['#5a5060','#4e4656','#625a6a'][r()*3|0];R(x+1,y+1,w-2,9,col);R(x+1,y+1,w-2,1,adj(col,1.25));R(x+1,y+9,w-2,1,adj(col,.7));R(x+w-2,y+1,1,9,adj(col,.75));x+=w}}
      const gr=t.createLinearGradient(0,0,110,0);gr.addColorStop(0,'#0c0a10');gr.addColorStop(1,'#1c1822');t.fillStyle=gr;
      t.beginPath();t.moveTo(0,82);t.lineTo(0,14);t.quadraticCurveTo(50,0,96,22);t.lineTo(104,82);t.fill();
      for(let i=0;i<30;i++)R(r()*90|0,30+r()*50|0,3,1,'#2a2430');
      R(0,80,320,3,'#2a2430');
      ground(83,['#7a6a58','#6a5a4a','#8a7a66','#55483a']);
      for(let i=0;i<10;i++){let x=r()*320,y=95+r()*75;t.strokeStyle='#4a3e32';t.lineWidth=1;t.beginPath();t.moveTo(x,y);for(let k=0;k<4;k++){x+=6+r()*10;y+=r()*6-3;t.lineTo(x,y)}t.stroke()}
      for(let i=0;i<40;i++){const x=r()*320|0,y=88+r()*88|0;R(x,y,3,2,'#9a8a76');R(x,y+2,3,1,'#4a3e32')}
      break;
    case 'kerker':
      R(0,0,320,84,'#211d27');
      for(let y=0;y<84;y+=8){const o=(y/8)%2*10;for(let x=-10;x<320;x+=20){R(x+o+1,y+1,18,6,'#2e2936');R(x+o+1,y+1,18,1,'#3a3542')}}
      for(const bx of [40,150,260]){R(bx-22,10,44,62,'#0e0c12');for(let x=bx-20;x<bx+22;x+=6){R(x,10,3,62,'#6a6c78');R(x,10,1,62,'#9a9ca8')}R(bx-22,10,44,3,'#5a5c68');R(bx-22,40,44,3,'#5a5c68')}
      for(const tx of [95,205])R(tx,24,4,12,'#3a2a1a');
      layer({pulse:[.7,1],ps:900,fl:1},()=>{for(const tx of [95,205]){t.fillStyle='rgba(255,160,64,.2)';t.beginPath();t.arc(tx+2,22,18,0,7);t.fill();R(tx-1,18,6,6,'#ff9a40');R(tx,20,4,3,'#ffe07a')}});
      for(let i=0;i<6;i++){const x=20+r()*280;R(x,0,1,30+r()*30,'#4a4c58');R(x-1,60,3,3,'#6a6c78')}
      R(0,82,320,3,'#16131a');
      ground(85,['#4a4450','#3a3540','#544e5a','#2a2630']);
      for(let i=0;i<30;i++){const x=r()*320|0,y=92+r()*80|0;R(x,y,4,2,'#605a66');R(x,y+2,4,1,'#2a2630')}
      for(let i=0;i<5;i++){const x=r()*300,y=110+r()*60;t.fillStyle='rgba(20,30,40,.4)';t.beginPath();t.ellipse(x,y,12+r()*10,3,0,0,7);t.fill()}
      break;
    case 'bucht':
      grad(0,60,['#5a7ab8','#b8c8e0','#f0d8b8']);
      layer({vx:5,h:56},()=>{for(let i=0;i<6;i++){const x=r()*320,y=8+r()*26;ellW(x,y,16+r()*18,4+r()*3,'#ffffffaa')}});
      grad(56,84,['#2a5a9a','#3a6aaa','#4a7ec8']);
      layer({vx:-9,h:84},()=>{for(let i=0;i<60;i++){const x=r()*320|0,y=58+r()*24|0,w=4+r()*8|0;R(x,y,w,1,'#8ab4e8');R(x-320,y,w,1,'#8ab4e8')}});
      layer({bob:1.4,h:84},()=>{const bx=230;R(bx,66,30,6,'#5a3a20');R(bx+2,64,26,2,'#7a4a2a');R(bx+14,40,2,24,'#4a2a1a');t.fillStyle='#e8e0d0';t.beginPath();t.moveTo(bx+16,42);t.lineTo(bx+30,60);t.lineTo(bx+16,60);t.fill()});
      for(let x=0;x<320;x+=2){const h=Math.sin(x*.05)*2;R(x,82+h,2,4,'#f0f0f8')}
      ground(85,['#e0c890','#d0b478','#ecd8a8','#c8a870']);
      R(0,120,90,6,'#8a6a44');for(let x=0;x<90;x+=10)R(x,120,2,20,'#5a3e24');
      for(let i=0;i<12;i++){const x=r()*320|0,y=96+r()*76|0;R(x,y,3,2,'#f0e8e0');R(x+1,y,1,1,'#c09080')}
      for(let i=0;i<3;i++){const x=40+r()*240,y=100+r()*60;t.strokeStyle='#8a7a5a';t.lineWidth=1;for(let k=0;k<5;k++){t.beginPath();t.moveTo(x+k*4,y);t.lineTo(x+k*4+6,y+10);t.stroke()}}
      break;
    case 'pass':
      grad(0,80,['#8aa8d8','#c8d8ec','#eef4fa']);
      layer({vx:6,h:40},()=>{for(let i=0;i<5;i++){const x=q()*320,y=8+q()*20;ellW(x,y,20+q()*18,4+q()*3,'rgba(255,255,255,.7)')}});
      for(const[b,a,f,ph,col]of[[56,26,.012,1,'#9aa8c0'],[66,18,.02,2.5,'#7a88a2']]){hills(b,a,f,ph,col);for(let x=0;x<320;x++){const h=b-a*(Math.sin(x*f+ph)*.6+Math.sin(x*f*2.3+ph*2)*.4);R(x,h,1,4,'#f4f8fc')}}
      for(let i=0;i<18;i++){const x=r()*320,h=10+r()*12,y=78;t.fillStyle='#2a4a3a';t.beginPath();t.moveTo(x,y-h);t.lineTo(x+5,y);t.lineTo(x-5,y);t.fill();R(x-2,y-h+3,4,1,'#ffffff')}
      ground(78,['#e8eef6','#d0dcea','#f4f8fc','#b8c4d4']);
      t.globalAlpha=.9;ell(170,140,120,18,'#c8d2de');ell(170,140,110,15,'#d4dce6');t.globalAlpha=1;
      for(let i=0;i<60;i++)R(r()*320|0,r()*180|0,1,1,'#ffffff');
      break;
    case 'moor':
      grad(0,80,['#2a3428','#4a5a44','#7a8a6a']);
      for(let i=0;i<10;i++){const x=r()*320;R(x,30+r()*20,2,50,'#2a2418');R(x-5,40+r()*10,6,1,'#2a2418');R(x+1,36+r()*10,6,1,'#2a2418')}
      t.globalAlpha=.3;grad(50,90,['#ffffff00','#c8d0b8','#ffffff00']);t.globalAlpha=1;
      ground(78,['#4a4a32','#3a3a26','#5a5a3c','#2e3a22']);
      for(let i=0;i<7;i++){const x=r()*320,y=96+r()*70;ell(x,y,18+r()*20,4+r()*3,'#2a3a3a');ell(x-3,y-1,10,2,'#4a5a5a')}
      for(let i=0;i<40;i++){const x=r()*320|0,y=84+r()*90|0;R(x,y,1,4,'#6a7a4a');R(x+1,y+1,1,3,'#5a6a3a')}
      layer({pulse:[.2,1],ps:2400},()=>{for(let i=0;i<6;i++){t.fillStyle='rgba(200,255,160,.3)';t.beginPath();t.arc(r()*320,60+r()*60,3,0,7);t.fill()}});
      layer({vx:6},()=>puffs(6,50,92,'rgba(200,215,190,.07)'));
      layer({vx:13},()=>puffs(4,148,176,'rgba(200,215,190,.08)'));
      break;
    case 'dom':
      R(0,0,320,84,'#3a2e48');
      for(const wx of [30,110,190,270]){R(wx-14,6,28,60,'#2a2238');t.fillStyle='#2a2238';t.beginPath();t.arc(wx,6,14,Math.PI,0);t.fill();
        const cols=['#c8342c','#2b49b8','#e0a92c','#4a9a5a'];for(let yy=0;yy<56;yy+=8)for(let xx=-10;xx<10;xx+=7)R(wx+xx,8+yy,6,7,cols[(xx+yy/8+wx)&3]);R(wx-1,4,2,62,'#1a1424');R(wx-12,34,24,2,'#1a1424')}
      for(const px of [70,150,230]){R(px-6,0,12,84,'#ece5d2');R(px-6,0,2,84,'#fff8e8');R(px+4,0,2,84,'#c8bca8')}
      layer({pulse:[.5,1],ps:6000},()=>{t.globalAlpha=.15;t.fillStyle='#fff0c0';for(const wx of [30,110,190,270]){t.beginPath();t.moveTo(wx-10,20);t.lineTo(wx+10,20);t.lineTo(wx+50,180);t.lineTo(wx+10,180);t.fill()}t.globalAlpha=1});
      R(0,82,320,3,'#1a1424');
      for(let y=85;y<180;y+=10)for(let x=(y/10%2)*10-20;x<320;x+=20){R(x,y,10,10,'#d8d0c0');R(x+10,y,10,10,'#a89c88')}
      R(110,85,100,95,'#8a1a2a');R(112,85,2,95,'#e0a92c');R(206,85,2,95,'#e0a92c');
      break;
    default:if(BG_MEHR[kind])BG_MEHR[kind]({R,grad,ell,layer,ground,ctx:()=>t});
  }
  return bgC[key]=c;
}
// Kampfhintergrund: festes Grundbild plus bewegte Schichten und Schwebeteilchen
const AMB={urhoehle:{n:22,col:['#fff0c0','#c8f4ee'],vy:[-4,2],vx:[-3,3],sz:[1,1]},pass:{n:40,col:['#ffffff','#e8f0ff'],vy:[14,26],vx:[4,10],sz:[1,2]},hoehle:{n:16,col:['#b8a890','#8a7a66'],vy:[-3,3],vx:[-4,4],sz:[1,1]},dom:{n:18,col:['#fff0c0','#ffe8a0'],vy:[-4,2],vx:[-3,3],sz:[1,1]},kerker:{n:10,col:['#8a8a96'],vy:[-3,3],vx:[-3,3],sz:[1,1]},moor:{n:10,col:['#c8ffa0','#a8e080'],vy:[-6,-1],vx:[-4,4],sz:[1,1]}};
function drawBG(kind){
  g.drawImage(battleBG(kind),0,0);
  for(const l of bgL[kind]||[]){
    if(l.nur&&!l.nur())continue;
    let a=1,x=0,y=0;const h=l.h||180;
    if(l.pulse){const w=Math.sin(now/l.ps*6.283)+(l.fl?Math.sin(now/83)*.5+Math.sin(now/131)*.4:0);a=l.pulse[0]+(l.pulse[1]-l.pulse[0])*Math.max(0,Math.min(1,.5+.5*w))}
    if(l.bob)y=Math.round(Math.sin(now/900)*l.bob);
    g.globalAlpha=a;
    if(l.vx){x=Math.round(((now/1000*l.vx)%320+320)%320);g.drawImage(l.c,0,0,320,h,x,y,320,h);g.drawImage(l.c,0,0,320,h,x-320,y,320,h)}
    else g.drawImage(l.c,0,0,320,h,0,y,320,h);
  }
  g.globalAlpha=1;
  const am=AMB[kind];if(!am||!wxOn())return;
  const A=B.amb=B.amb||[],s=FDT/1000,rr=v=>v[0]+Math.random()*(v[1]-v[0]),fall=am.vy[0]>5;
  while(A.length<Math.round(am.n*WX.cap))A.push({x:Math.random()*320,y:fall?Math.random()*180:20+Math.random()*150,vx:rr(am.vx),vy:rr(am.vy),ph:Math.random()*7,sz:Math.round(rr(am.sz)),c:pick(am.col)});
  for(const p of A){
    p.x+=(p.vx+Math.sin(now/1100+p.ph)*3)*s;p.y+=p.vy*s;
    if(p.x<-2)p.x+=324;else if(p.x>322)p.x-=324;if(p.y>180)p.y=-2;else if(p.y<0&&!fall)p.y=178;
    g.globalAlpha=fall?.8:.35+.35*Math.sin(now/700+p.ph);g.fillStyle=p.c;g.fillRect(Math.round(p.x),Math.round(p.y),p.sz,p.sz);
  }
  g.globalAlpha=1;
}
function drawActor(lk,x,y,s,opt,rot){
  if(!rot){fig(lk,Math.round(x),Math.round(y),s,opt);return}
  const gw=opt.hd?24:16,gh=opt.hd?32:24;g.save();g.translate(Math.round(x+s*gw/2),Math.round(y+s*gh));g.rotate(rot);fig(lk,-s*gw/2,-s*gh,s,opt);g.restore();
}
// Nachbilder bei schnellen Bewegungen
function trail(a,x,y,on,_,lk,s,opt,col,rot){
  a.tr=a.tr||[];
  if(on){a.tr.push({x,y,lk,rot:rot||a.rot||0});if(a.tr.length>6)a.tr.shift()}else if(a.tr.length)a.tr.splice(0,2);
  const n=a.tr.length;for(let i=n-5;i<n-1;i+=2){const t=a.tr[i];if(t&&Math.abs(t.x-x)+Math.abs(t.y-y)>3)drawActor(t.lk,t.x,t.y,s,{...opt,tint:col,alpha:.1+.05*(i-n+5)},t.rot)}
}
function zoom(x,y,z=.12,ms=420){if(B)B.zm={t0:T0(),ms,z,x,y}}
function fxArc(x,y,col,big,dir=1){
  const r=big?22:16;
  eff(230,k=>{const t=Math.min(1,k*2.2),a0=-1.9,a1=a0-2.9*t*dir;g.save();g.globalAlpha=k<.5?1:2-2*k;g.lineCap='round';
    g.strokeStyle=col;g.lineWidth=big?6:4;g.beginPath();g.arc(x+4,y,r,a0,a1,dir>0);g.stroke();
    g.strokeStyle='#ffffff';g.lineWidth=big?3:2;g.beginPath();g.arc(x+4,y,r-1,a0-(a1-a0)*-.35,a1,dir>0);g.stroke();g.restore()});
}
// Stall mit Schafherde hinter dem Schattenhirten
const SHEEP=['..wwwwwww.....','.wWWwwwwwwhh..','wWwwwwwwwwHHh.','wwwwwwwwwwHeHh','swwwwwwwwwhHH.','.sswwwwwwss.h.','..l.l...l.l...','..l.l...l.l...'];
function drawPen(){
  const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},sh=S.seal&&!unveil();
  const wd='#8a6a40',wl='#a8885a',wk='#4a3420';
  // Schuppen
  R(98,58,62,34,'#5a3e26');for(let x=100;x<160;x+=5)R(x,58,1,34,'#46301c');R(98,58,62,2,'#3a2614');
  for(let i=0;i<12;i++)R(92+i,52-Math.floor(i/2),76-i*2,1,i%3?'#c8a050':'#a88438');R(92,52,76,2,'#e0bc68');for(let x=94;x<166;x+=7)R(x,53,1,1,'#8a6a2a');
  R(96,52,3,42,wd);R(96,52,1,42,wl);R(158,52,3,42,wd);R(160,52,1,42,wk);
  R(130,82,22,10,'#c8a050');R(132,80,16,3,'#d8b060');R(134,84,1,1,'#8a6a2a');R(141,86,1,1,'#8a6a2a');
  // Schafe
  const pos=[[2,80],[86,82],[112,70],[134,79],[156,84]];
  pos.forEach(([x0,y0],i)=>{const fl=i%2===0,hd=Math.floor(now/800+i*1.7)%4===0?1:0,bl=(now+i*913)%2900<120;
    SHEEP.forEach((row,r)=>{for(let c=0;c<row.length;c++){const ch=row[c];if(ch==='.')continue;
      const isH='hHe'.includes(ch);let col=sh?{w:'#3a2050',W:'#5a3a78',s:'#24123a',h:'#140a1e',H:'#22102e',e:'#ff3a5c',l:'#140a1e'}[ch]:{w:'#ece6d8',W:'#ffffff',s:'#c8bfae',h:'#3a2e2a',H:'#5a4a40',e:'#100808',l:'#3a2e2a'}[ch];
      if(ch==='e'&&bl)col=sh?'#22102e':'#5a4a40';
      R(x0+(fl?13-c:c)*2,y0+(r+(isH?hd:0))*2,2,2,col)}})});
  // Zaun
  for(let x=0;x<184;x+=14){R(x,87,3,15,wd);R(x,86,1,14,wl);R(x,85,3,1,wk)}
  R(0,92,184,2,wd);R(0,92,184,1,wl);R(0,98,184,2,wd);R(0,98,184,1,wl);R(0,100,184,1,wk);
}
function drawBattle(){
  drawBG(MAPS[S.map].bg||'feld');
  if(B.en.some(e=>e.id==='hirte'))drawPen();
  B.dimV=(B.dimV||0)+((B.dimT||0)-(B.dimV||0))*.12;
  if(B.dimV>.01){g.fillStyle=`rgba(6,3,20,${B.dimV*.55})`;g.fillRect(0,0,W,H)}
  if(S.map==='hoehle'&&S.seal){g.fillStyle='rgba(255,58,92,.08)';g.fillRect(0,0,W,H)}
  if(B.night){g.fillStyle='rgba(12,16,56,.38)';g.fillRect(0,0,W,H)}
  g.save();
  if(B.shk){const k=(now-B.shk.t0)/B.shk.ms;if(k<1){const m=B.shk.mag*(1-k);g.translate(Math.round(rnd(-m,m)),Math.round(rnd(-m,m)))}else B.shk=null}
  if(B.zm){const z=B.zm,k=(now-z.t0)/z.ms;if(k<1&&k>=0){const q=1+z.z*Math.sin(Math.min(1,k*3)*Math.PI/2)*(1-Math.max(0,k-.5)*2);g.translate(z.x,z.y);g.scale(q,q);g.translate(-z.x,-z.y)}else if(k>=1)B.zm=null}
  const ens=B.en.slice().sort((a,b)=>a.y-b.y);
  for(const e of ens){
    let a=1,sink=0;
    if(e.dying!==undefined&&now>e.dying){const k=(now-e.dying)/(trueF(e.d)||!S.seal?1100:700);if(k>=1)continue;a=trueF(e.d)||!S.seal?Math.min(1,2-2*k):1-k;sink=trueF(e.d)||!S.seal?0:k*e.s*3}
    const human=trueF(e.d)||!S.seal||unveil()||flick('b'+e.x+e.y);
    const breath=e.hp>0&&!e.ox?(human||e.lk.dog?(Math.floor(now/1000+e.x*.1)%2):Math.round(Math.sin(now/420+e.x)*2.2)-2):0;
    const jit=e.jit>now?Math.round(rnd(-2,2))*e.s/2:0;
    const x=e.x+(e.ox||0)+(e.kx||0)+jit,y=e.y+(e.oy||0)+breath+sink;
    if(e.dying!==undefined&&human)e.rot=-Math.min(1,(now-e.dying)/380)*Math.PI/2*.9;
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+e.s*12,e.y+(e.oy>0?e.oy:0)+e.s*32-2,e.s*8,e.s*1.5,0,0,7);g.fill();
    if(e.ph>1&&e.hp>0){const pu=.5+.5*Math.sin(now/180);g.save();g.globalAlpha=.16+.14*pu;g.fillStyle=e.ph>=3?'#ffd860':'#ff4a5a';g.beginPath();g.ellipse(x+e.s*12,y+e.s*18,e.s*15+pu*3,e.s*19+pu*3,0,0,7);g.fill();g.restore();if(Math.random()<.3)B.parts.push({x:x+rnd(2,22)*e.s,y:y+rnd(8,30)*e.s,vx:rnd(-6,6),vy:rnd(-40,-20),g:-8,t0:T0(),life:rnd(500,900),col:e.ph>=3?'#ffe07a':'#ff6a6a',sz:2})}
    const ep=e.hp<=0?'hurt':e.pose||(e.hurtT>now?'hurt':e.run?'run':e.cast?'cast':'idle');
    const elk={...e.lk,pose:ep,fr:Math.floor(now/85)%2,eye:ep==='hurt'?'hurt':(now+e.x*97)%3400<120?'blink':'open',sw:Math.floor(now/520+e.x*.03)%2};
    const eo={hd:1,flip:!e.lk.dog!==!!e.back,shadow:!human};
    trail(e,x,y,e.run||ep==='strike',lk2=>drawActor(lk2,x,y,e.s,eo,e.rot||0),elk,e.s,eo,human?'#ffffff':'#c060ff');
    drawActor(elk,x,y,e.s,{...eo,alpha:a,tint:e.flash>now?(e.hp<=0&&!human?'#ff7aa0':'#ffffff'):null},e.rot||0);
    stVis(e,x+e.s*12,y+e.s*2);
    if(!human&&e.hp>0&&Math.random()<.12*e.s)B.parts.push({x:x+rnd(5,19)*e.s,y:y+rnd(6,30)*e.s,vx:rnd(-6,6),vy:rnd(-28,-14),g:-8,t0:T0(),life:rnd(600,1100),col:pick(['#2a1040','#4b206b','#170823','#6c3399']),sz:e.s});
    if((e.lk.mon==='schatten'||e.lk.mon==='reiter')&&e.hp>0&&Math.random()<.18*e.s)B.parts.push({x:x+rnd(4,22)*e.s,y:y+rnd(4,28)*e.s,vx:rnd(-5,5),vy:rnd(-24,-10),g:-6,t0:T0(),life:rnd(700,1200),col:pick(['#1e1830','#3e2e66','#0c0816','#5a4a90']),sz:e.s});
    if(e.d.fac&&e.hp>0)drawSym(g,e.d.fac,x+e.s*12-5,Math.max(2,e.y+e.s*2-12),1);
    if(e.plan)planBild(e,e.x+(e.ox||0),e.y);
    if(B.hl===e){g.fillStyle='#ffffff';const k=Math.floor(now/200)%2,ty=Math.max(4,e.y+e.s*2);g.fillRect(x+e.s*12-3,ty-8-k,6,3);g.fillRect(x+e.s*12-1,ty-5-k,2,2)}
  }
  B.pa.forEach((m,i)=>{
    const[px,py]=pPos(i);
    {const ta=B.act===i?-12:0;m.ax=(m.ax||0)+(ta-(m.ax||0))*.22;if(Math.abs(ta-m.ax)<.5)m.ax=ta}
    const alive=m.hp>0,still=!m.ox&&!m.oy;
    const bph=Math.floor(now/1100+i*.37)%2,breath=0;
    const x=Math.round(px+m.ax+(m.ox||0)+(m.kx||0))+(m.jit>now?Math.round(rnd(-1.5,1.5)):0);
    const y=Math.round(py+(m.oy||0))+breath-(m.run?(Math.floor(now/70)%2):0)+(m.flash>now?1:0);
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+12,py+31+(m.oy||0),9,2,0,0,7);g.fill();
    if(B.act===i&&alive){const p=.5+.5*Math.sin(now/200);g.save();g.globalAlpha=.35+.25*p;g.fillStyle='#ffe07a';g.beginPath();g.ellipse(x+12,py+31,11+p*2,2.6,0,0,7);g.fill();g.globalAlpha=.6;g.fillStyle='#fff6c0';g.fillRect(Math.round(x+12+Math.cos(now/300)*10),Math.round(py+30-((now/30)%14)),1,1);g.restore()}
    const ko=m.id==='wolf'?0:(m.koR||0);
    const mp=!alive?'ko':m.pose||(m.hurtT>now?'hurt':B.win?'victory':m.cast?'cast':m.run?'run':m.guard?'guard':m.hp<(m.st?m.st.mhp:stats(m).mhp)*.25?'kneel':'idle');
    const plk={...lookOf(m),pose:mp,fr:Math.floor(now/85)%2,eye:mp==='hurt'?'hurt':mp==='ko'?'closed':(now+i*1371)%3200<120?'blink':'open',sw:bph};
    const po={hd:1,flip:!!m.back};
    trail(m,x,y,m.run&&(m.ox||0)!==0||mp==='strike',null,plk,1,po,'#9ad0ff',(m.rot||0)-ko*Math.PI/2);
    if(alive&&m.guard){const p=.5+.3*Math.sin(now/140);g.save();g.globalAlpha=p;g.strokeStyle='#8ac8ff';g.lineWidth=1.5;g.beginPath();g.ellipse(x+12,y+16,15,18,0,0,7);g.stroke();g.globalAlpha=p*.18;g.fillStyle='#8ac8ff';g.fill();g.restore()}
    drawActor(plk,x,y,1,{...po,alpha:alive?null:.75,tint:m.flash>now?'#ffffff':null},(m.rot||0)-ko*Math.PI/2);
    stVis(m,x+12,y);planMarke(m,x,y);
    if((m.lb||0)>=100&&alive&&Math.random()<.25)B.parts.push({x:x+rnd(4,20),y:y+rnd(8,30),vx:0,vy:-22,g:0,t0:T0(),life:600,col:pick(['#ffe07a','#ffb040','#fff6c0']),sz:1});
    if(B.hlp===i){g.fillStyle='#ffe07a';const k=Math.floor(now/200)%2;g.fillRect(x-8-k,y+14,4,4)}
  });
  if(B.orb){const o=B.orb;g.save();g.fillStyle=o.col;g.globalAlpha=.35;g.beginPath();g.arc(o.x,o.y,o.size+4,0,7);g.fill();g.globalAlpha=1;g.beginPath();g.arc(o.x,o.y,o.size,0,7);g.fill();g.fillStyle='#ffffff';g.fillRect(o.x-1,o.y-1,2,2);g.restore()}
  B.eff=B.eff.filter(f=>{const k=(now-f.t0)/f.ms;if(k>=1)return false;if(k>=0)f.draw(k);return true});
  B.parts=B.parts.filter(p=>{
    const t=(now-p.t0)/1000;if(t<0)return true;if(t*1000>p.life)return false;
    const x=p.x+p.vx*t,y=p.y+p.vy*t+.5*p.g*t*t;
    g.globalAlpha=Math.min(1,2*(1-t*1000/p.life));g.fillStyle=p.col;
    if(p.plus){g.fillRect(Math.round(x)-2,Math.round(y),5,1);g.fillRect(Math.round(x),Math.round(y)-2,1,5)}
    else g.fillRect(Math.round(x),Math.round(y),p.sz,p.sz);
    return true;
  });
  g.globalAlpha=1;
  g.restore();
  if(B.flashAll>now){g.fillStyle='rgba(255,245,200,.35)';g.fillRect(0,0,W,H)}
  drawBossBars();
  g.textAlign='center';g.lineJoin='round';
  B.fx=B.fx.filter(f=>now-f.t<1050);
  for(const f of B.fx){
    const k=Math.max(0,(now-f.t)/1050);
    const dy=k<.18?-k/.18*16:k<.36?-16+(k-.18)/.18*12:k<.46?-4-Math.sin((k-.36)/.1*Math.PI)*4:-4-(k-.46)*8;
    const sz=(f.big?15:11)*(k<.12?1+(.12-k)*4:1);
    g.font=`bold ${Math.round(sz)}px "Pixelify Sans",monospace`;
    g.globalAlpha=k>.75?1-(k-.75)/.25:1;g.lineWidth=3;g.strokeStyle='#000000';
    {const cw=sz*.62,n=f.txt.length;g.textAlign='center';
     for(let j=0;j<n;j++){const kk=Math.max(0,(now-f.t-j*45)/1050),dj=kk<.18?-kk/.18*16:kk<.36?-16+(kk-.18)/.18*12:kk<.46?-4-Math.sin((kk-.36)/.1*Math.PI)*4:-4-(kk-.46)*8;
       const cx=f.x+(j-(n-1)/2)*cw,cy=f.y+(kk>0?dj:0);g.strokeText(f.txt[j],cx,cy);g.fillStyle=f.col;g.fillText(f.txt[j],cx,cy)}}
    if(f.big&&k<.5){g.font='bold 8px "Pixelify Sans",monospace';g.strokeText(tr('KRITISCH'),f.x,f.y+dy-13);g.fillStyle='#ffe07a';g.fillText(tr('KRITISCH'),f.x,f.y+dy-13)}
    g.globalAlpha=1;
  }
}
// Titelbild: Morgengrauen über den Grenzlanden. Das Siegel geht wie eine Sonne auf,
// Kael steht links auf dem Felsen, rechts warten die "Schatten". Manchmal flackert das
// Siegel und zeigt kurz, wer sie wirklich sind.
const TTL={crowd:null,em:[]};
function ttlHill(x,base,amp,f1,f2,ph){return base-amp*(Math.sin(x*f1+ph)*.6+Math.sin(x*f2+ph*2.3)*.4)}
function drawTitle(){
  const t=now/1000;
  // Himmel: Nacht oben, Glut am Horizont
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0e0820');gr.addColorStop(.38,'#2a1640');gr.addColorStop(.62,'#6a2c4a');gr.addColorStop(.74,'#c0604a');gr.addColorStop(.8,'#e8a060');gr.addColorStop(1,'#1a0c18');
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  // Sterne, die langsam blinken
  for(let i=0;i<70;i++){const x=(i*71+13)%W,y=(i*43+7)%110,a=((i*37%10)/12)*(.55+.45*Math.sin(t*1.3+i*1.7));g.fillStyle=`rgba(255,240,210,${Math.max(0,a)*(1-y/130)})`;g.fillRect(x,y,1,1);if(i%17===0&&a>.5){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}}
  // Das Siegel als aufgehende Sonne hinter dem Schriftzug
  const cx=160,cy=50;
  const halo=g.createRadialGradient(cx,cy,10,cx,cy,120);halo.addColorStop(0,'rgba(255,220,140,.45)');halo.addColorStop(.35,'rgba(232,150,90,.18)');halo.addColorStop(1,'rgba(232,150,90,0)');
  g.fillStyle=halo;g.fillRect(0,0,W,H);
  g.save();g.translate(cx,cy);
  g.rotate(t/7);g.fillStyle='rgba(232,191,90,.55)';for(let i=0;i<16;i++){g.rotate(Math.PI/8);g.fillRect(-1,-62,2,(i%2?10:18))}
  g.rotate(-t/7*2.6);g.fillStyle='#e8bf5a';for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.fillRect(-2,-46,4,12)}
  g.restore();
  g.globalAlpha=.8;
  g.fillStyle='#8a5a1c';g.beginPath();g.arc(cx,cy,29,0,7);g.fill();
  const sd=g.createRadialGradient(cx,cy-6,2,cx,cy,28);sd.addColorStop(0,'#ffe9a8');sd.addColorStop(.6,'#d89a40');sd.addColorStop(1,'#a8682a');
  g.fillStyle=sd;g.beginPath();g.arc(cx,cy,27,0,7);g.fill();
  g.strokeStyle='#8a5a1c';g.lineWidth=2;g.beginPath();g.arc(cx,cy,20,0,7);g.stroke();
  g.globalAlpha=1;
  // ferne Berge mit Nebel
  for(let x=0;x<W;x+=2){const y=ttlHill(x,150,16,.021,.047,1.2);g.fillStyle='#4a2448';g.fillRect(x,y|0,2,H)}
  // Sonnenburg auf dem rechten Hügel
  g.fillStyle='#2e1634';const bx=236,by=134;
  g.fillRect(bx,by,30,26);g.fillRect(bx-6,by-8,8,34);g.fillRect(bx+28,by-12,8,38);g.fillRect(bx+11,by-20,8,24);
  for(let i=0;i<4;i++){g.fillRect(bx-6+i*2*(i%2?1:1),by-10,1,2)}
  g.beginPath();g.moveTo(bx+10,by-20);g.lineTo(bx+15,by-31);g.lineTo(bx+20,by-20);g.fill();
  g.fillStyle=`rgba(255,200,110,${.7+.3*Math.sin(t*2.1)})`;g.fillRect(bx+14,by-14,2,3);g.fillRect(bx+30,by-6,2,3);g.fillRect(bx+6,by+8,2,2);g.fillRect(bx+20,by+6,2,2);
  const fog=g.createLinearGradient(0,140,0,175);fog.addColorStop(0,'rgba(240,170,150,0)');fog.addColorStop(1,'rgba(240,170,150,.28)');g.fillStyle=fog;g.fillRect(0,140,W,40);
  for(let i=0;i<5;i++){const fx=((i*83+t*6*(i%2?1:-1))%(W+80)+W+80)%(W+80)-60;g.fillStyle='rgba(255,210,200,.07)';g.fillRect(fx|0,160+i*3,70,3)}
  // nähere Hügel
  for(let x=0;x<W;x+=2){const y=ttlHill(x,176,9,.034,.071,4.1);g.fillStyle='#2a1230';g.fillRect(x,y|0,2,H)}
  // Vordergrund: Fels links, Wiese
  g.fillStyle='#140a18';g.fillRect(0,196,W,44);
  for(let x=0;x<W;x+=2){const y=196-Math.max(0,22-x*.32)-Math.sin(x*.3)*1.5;g.fillRect(x,y|0,2,200-y)}
  g.fillStyle='#24122a';for(let i=0;i<40;i++){const x=(i*53)%W,h=2+(i*7%3),sw=Math.round(Math.sin(t*1.6+i)*.8);g.fillRect(x+sw,194-h-(x<70?Math.max(0,22-x*.32):0),1,h)}
  // Die Menge rechts: Schatten, aber für einen Herzschlag die Wahrheit
  if(!TTL.crowd)TTL.crowd=[LK.bauer,LK.baeuerin,LK.kind,LK.alter,LK.gabel,LK.sammlerin,LK.mila,LK.tomek].filter(Boolean);
  const cyc=t%11,truth=cyc>8.6&&cyc<9.3;
  if(truth){g.fillStyle=`rgba(255,236,190,${.18*(1-Math.abs(cyc-8.95)/.35)})`;g.fillRect(0,0,W,H)}
  const pos=[[214,170],[236,174],[258,169],[280,175],[300,171],[226,182],[270,184],[294,186]];
  pos.forEach(([x,y],i)=>{const o=TTL.crowd[i%TTL.crowd.length];if(o)fig(o,x-8,y-12+Math.round(Math.sin(t*1.1+i)*.6),1,{shadow:!truth,flip:true})});
  // Kael auf dem Felsen, von hinten, mit wehender Glut
  fig(lookOf(mkMember('kael')),26,138,2,{side:true,flip:true});
  // Glutfunken steigen auf
  if(TTL.em.length<26)TTL.em.push({x:Math.random()*W,y:H+Math.random()*20,v:6+Math.random()*10,p:Math.random()*6});
  for(const e of TTL.em){e.y-=e.v*FDT/1000;if(e.y<70){e.y=H+4;e.x=Math.random()*W}const a=Math.min(1,(e.y-70)/60);g.fillStyle=`rgba(255,${180+((e.p*20)|0)},110,${a*.75})`;g.fillRect((e.x+Math.sin(t+e.p)*4)|0,e.y|0,1,1)}
  // weiche Vignette
  const vg=g.createRadialGradient(W/2,H/2,90,W/2,H/2,210);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(6,2,12,.55)');g.fillStyle=vg;g.fillRect(0,0,W,H);
}
function draw(){
  g.imageSmoothingEnabled=false;
  g.fillStyle='#000';g.fillRect(0,0,W,H);
  if(mode!=='walk')goalOff();
  if(mode==='walk'&&S)drawWalk();
  else if(mode==='battle'&&B){drawBattle();if(B.rev){const gr=g.createRadialGradient(W/2,H/2,40,W/2,H/2,220);gr.addColorStop(0,'rgba(255,236,190,0)');gr.addColorStop(1,'rgba(255,220,150,.22)');g.fillStyle=gr;g.fillRect(0,0,W,H)}}
  else if(mode==='title'||mode==='end'||mode==='over')drawTitle();
  if((mode==='walk'&&S)||(mode==='battle'&&B))drawGrade();
  if(mode==='walk'&&S&&S.seal&&S.chap>=3){g.fillStyle='rgba(255,200,90,.05)';g.fillRect(0,0,W,H)}
  if(fade>0){g.fillStyle=`rgba(0,0,0,${fade})`;g.fillRect(0,0,W,H)}
  if(SW){ // Kampfübergang: Wirbel aus schwarzen Klingen, der sich schließt
    const k=Math.min(1,(performance.now()-SW.t0)/SW.ms),n=10,cx=W/2,cy=H/2,R_=W;
    if(k<.18){g.fillStyle=`rgba(255,255,255,${(1-k/.18)*.7})`;g.fillRect(0,0,W,H)}
    g.fillStyle='#000';const rot=k*2.2;
    for(let i=0;i<n;i++){const a=i*Math.PI*2/n+rot;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,R_,a,a+Math.PI*2/n*Math.min(1,k*1.15));g.closePath();g.fill()}
    if(k>.55){g.fillStyle=`rgba(0,0,0,${(k-.55)/.45})`;g.fillRect(0,0,W,H)}
  }
}
let SW=null;
function swirl(ms){SW={t0:performance.now(),ms};return sleep(ms+30).then(()=>{fade=1;SW=null})}
let last=performance.now(),FDT=16;
function update(dt){
  if(S&&(mode==='walk'||mode==='battle'))S.pt=(S.pt||0)+dt;
  if(mode!=='walk'||!S)return;
  if(P.moving){
    const sp=88*dt/1000,tx=P.tx*T,ty=P.ty*T;
    P.px+=Math.sign(tx-P.px)*Math.min(sp,Math.abs(tx-P.px));
    P.py+=Math.sign(ty-P.py)*Math.min(sp,Math.abs(ty-P.py));
    if(P.px===tx&&P.py===ty){P.moving=false;S.x=P.tx;S.y=P.ty;stepSfx(tileAt(MAPS[S.map],S.x,S.y));run(onStep)}
  }else if(!busy&&!stack.length&&held.length){tryMove(held[held.length-1])}
}
function loop(t){
  const dt=Math.min(50,t-last);last=t;now=t;FDT=dt;
  runAnims();update(dt);draw();music(wantMusic());
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ---------- Start ---------- */
window.claude?.hot?.snapshot?.(()=>S&&mode!=='title'&&mode!=='end'?{S}:{});
function boot(d){
  trAll();
  if(d&&d.S&&d.S.party){S=fixState(d.S);mode='walk';placePlayer(S.x,S.y);return}
  run(title_);
}
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
