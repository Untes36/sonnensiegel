// Sunseal · Zeichnen, Zielhilfe und Start
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig.
/* ---------- Zeichnen ---------- */
function flick(id){
  const p=([0,.0006,.0018,.0035,.007][S.chap]||0)*(1+Math.min(riss(),RISS_N)/RISS_N*2.1);
  if(Math.random()<p)FL[id]=now+110;
  return FL[id]>now;
}

/* ---------- Zielhilfe: Hinweiszeile und nächstes Ziel (Pfeil und Nebenziele: verfolgen.js) ---------- */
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
function goalPoint(g0=zielTgt()){
  if(!g0)return null;const t={t:g0.t,neben:g0.neben,art:g0.art};
  if(S.map===g0.map){if(g0.x!=null)return{x:g0.x,y:g0.y,...t};if(!g0.id)return{...t};const e=ents().find(e=>e.id===g0.id);return e?{x:e.x,y:e.y,...t}:{...t}}
  const seen={[S.map]:1},q=[[S.map,null]];
  while(q.length){const[m,first]=q.shift();for(const ex of MAPS[m].exits||[]){if(seen[ex.to]||!MAPS[ex.to])continue;seen[ex.to]=1;const fx=first||ex;if(ex.to===g0.map)return{x:fx.x,y:fx.y,...t,exit:1};q.push([ex.to,fx])}}
  return{...t};
}
let GPc=null,GCel=null,GCt='';
// Hinweiszeile: ein Ziel steht ganz da, mehrere bekommen je eine kurze Zeile in der Farbe ihres Pfeils
function goalChip(L){
  const t=L.map(zielText).join('\n'),mehr=L.length>1;
  if(!GCel){GCel=document.createElement('div');GCel.className='goalc nt';document.getElementById('screen').appendChild(GCel)}
  const kap=kapZeile(),show=!!(t||kap)&&mode==='walk'&&!stack.length&&!busy;
  if(show&&GCel.dataset.kap!==kap)GCel.dataset.kap=kap;// Kapitelzeile, steht per CSS über dem Ziel
  const a=t+L.map(g=>g.art).join();if(show&&a!==GCt){GCt=a;
    if(mehr)GCel.innerHTML=L.map(g=>`<span class="gz ${g.art}">${esc(gT(g.t))}</span>`).join('');else GCel.textContent=t;
    GCel.classList.toggle('mehr',mehr);GCel.classList.toggle('neben',!mehr&&!!L.length&&!!L[0].neben)}
  GCel.style.opacity=show?'1':'0';
}
function drawWalk(){
  markFog();
  const m=MAPS[S.map],mw=m.rows[0].length,mh=m.rows.length;
  const[cxp,cyp]=kamera(mw*T,mh*T);
  const ox=Math.floor(cxp),oy=Math.floor(cyp);
  tzTick();
  landZeichnen(ox,oy);
  wetterBoden(ox,oy);
  wsBoden(ox,oy);
  ortTick();
  rfTick();
  const list=auftrittListe(ents()).map(e=>({...schildRuecken(e),py:e.flach?-1:e.y*T+(e.wy||0)}));
  list.push(...gebaeudeListe(),...stadtTauben(),...ortsZier());
  list.push(...tiereListe(list));
  list.push({id:'_p',player:1,py:P.py});
  list.sort((a,b)=>a.py-b.py);
  tzLaternen(list);
  if(lichtAn())liAnfang(list,ox,oy);
  naturAnfang(landBild(S.map),ox,oy,list);
  for(const e of list){
    naturBis(e.py);
    if(e.bau){bauZeichnen(e.bau,ox,oy);continue}
    if(e.player){if(stKael(ox,oy)||inKahn(ox,oy))continue;// stürzt gerade ab (sturz.js) oder sitzt im Boot (inselbild.js)
      const kw=auKael(),kx=P.px+(kw?kw.x:0),ky=P.py+(kw?kw.y:0),lf=lfTakt('_p',kx,ky),px_=Math.floor(kx+.001)-ox,py_=Math.floor(ky+.001)-oy;
      if(!hzLast('S'))gshadow(px_,py_);// Schatten im Pfandhaus versetzt (hexenstory.js)
      figLicht({...(S.rb?rbLook():lookOf(S.party[0])),fr:0,...(lf?{lf}:{}),eye:now%3600<110?'blink':'open'},px_,py_-8,1,{back:S.dir===0,side:S.dir===1||S.dir===3,flip:S.dir===1,ich:1});
      continue;
    }
    const sx=Math.round(e.x*T-ox+(e.wx||0))+(e.zittert?(now/70|0)%2:0),sy=Math.round(e.y*T-oy+(e.wy||0)+(e.hopp||0));// zittert, hopp, blick: js/ortsruf.js
    if(e.prop){dingLicht(e,sx,sy);ortProp(e,sx,sy);continue}
    if(e.fire){feuerZeichnen(e,sx,sy);continue}
    if(sx<-T||sy<-2*T||sx>W||sy>H+T)continue;
    if(e.bild){e.bild(sx,sy);continue}
    if(e.item){const k=Math.floor(now/250)%2;g.fillStyle='#f4e8c0';g.fillRect(sx+6,sy+9,4,4);g.fillStyle='#fff';g.fillRect(sx+(k?3:11),sy+(k?5:4),1,1);g.fillRect(sx+(k?12:4),sy+(k?3:11),1,1);continue}
    if(e.spot)continue;
    dingLicht(e,sx,sy);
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
    const sh=e.shadow&&!flick(e.id),lk=e.lk||LK[e.look];
    // Figuren drehen sich zu Kael, wenn er nah ist
    const bl=e.blick||S,dx=bl.x-e.x,dy=bl.y-e.y,near=(e.blick||Math.abs(dx)+Math.abs(dy)<=2)&&!lk.dog&&!e.geh;
    const side=e.geh?e.geh.x!==0:near&&Math.abs(dx)>Math.abs(dy),back=e.geh?e.geh.y<0:near&&!side&&dy<0,rechts=e.geh?e.geh.x>0:dx>0,lf=lfTakt(e.id,e.x*T+(e.wx||0),e.y*T+(e.wy||0));
    const ph=(e.x*131+e.y*71)%3000;
    const al=e.alpha==null?1:e.alpha;
    if(al>.5)gshadow(sx,sy);
    if(e.shadow&&!lk.mon){if(sh)mapWisp(e.x*T+(e.wx||0),e.y*T-8+(e.wy||0));else fig(lk,sx+(Math.random()<.5?-2:2),sy-8,1,{shadow:true,alpha:.35,noAura:1,side,back,flip:side&&rechts})}
    if(!sh&&tiFigur(e,lk,sx,sy,{lf,side,back,rechts,al}))continue;// Hunde und Wölfe, die als Figuren dastehen
    if(lk.mon){const mk={...lk,fr:Math.floor((now+ph)/300)%2,sw:Math.floor((now+ph)/600)%2,eye:'open'};
      // Ungeheuer laufen mit den fließenden Bildern aus dem Kampf
      // gr: sehr große Wesen stehen auf der Karte kleiner, damit man sie ganz sieht (Füße bleiben am Platz)
      if(e.gr){g.save();g.translate(sx+8,sy+15);g.scale(e.gr,e.gr);g.translate(-sx-8,-sy-15)}
      figLicht(lf&&LF.an?bwFigur(LF.wer.get(e.id),{...mk,pose:'run'}):mk,sx-4,sy-17,1,{hd:1,alpha:al,shadow:!!lk.eigen&&sh});if(e.gr)g.restore();continue}
    figLicht({...lk,fr:0,...(lf?{lf}:{}),eye:(now+ph)%3400<110?'blink':'open'},sx,sy-8,1,{shadow:sh,side,back,flip:side&&rechts,alpha:al});
  }
  naturEnde();
  wsVorn(ox,oy);
  ortsLeben(ox,oy);
  // Schilder über Händlern, Schmiede, Gasthaus usw.
  for(const e of list){const k=!e.player&&!e.geh&&e.alpha==null&&svcOf(e);if(!k)continue;const sx=e.x*T-ox,sy=e.y*T-oy;if(sx<-T||sy<-T||sx>W+T||sy>H+T)continue;
    svcBubble(g,k,sx+8,e.board?sy:sy-8-(e.ortsname?T+8:0))}
  // Name über einem Eingang, sobald Kael in der Nähe ist (e.ortsname)
  if(mode==='walk'&&!stack.length)for(const e of list)if(e.ortsname&&Math.abs(S.x-e.x)<=2&&S.y>=e.y&&S.y-e.y<=3)zText(tr(e.ortsname),e.x*T-ox+8,e.y*T-oy-22,8.5,'#ffe9b0');
  rfBlasen(ox,oy);
  drawWisps(ox,oy);
  drawWeather(ox,oy);
  if(S.map==='moor'){// Moornebel: dunkler Schleier und treibende Schwaden
    g.fillStyle='rgba(18,30,26,.42)';g.fillRect(0,0,W,H);
    for(let i=0;i<7;i++){const fx=((now/60+i*97)%(W+120))-60,fy=20+i*31+Math.sin(now/1500+i)*6;
      g.fillStyle='rgba(190,215,200,.07)';g.beginPath();g.ellipse(fx,fy,50,9,0,0,7);g.fill()}
  }
  drawNight(ox,oy);
  ortsDunkel(ox,oy);
  lichtDrueber(ox,oy);tzEinfach();
  wetterLeuchten();
  drawGoal(ox,oy);hyMarke(ox,oy);
}
function goalOff(){if(GCel)GCel.style.opacity='0'}
function gshadow(x,y){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+8,y+15,5,1.6,0,0,7);g.fill()}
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
function effZeichnen(h){B.eff=B.eff.filter(f=>{if(!f.h!==!h)return true;const k=(now-f.t0)/f.ms;if(k>=1)return false;if(k>=0)f.draw(k);return true})}
function drawBattle(){
  const nah=kaVor();
  wetterTick();const ort=kgOrt();drawBG(ort);kampfLichtHinten(ort);
  // Beim Schattenhirten steht ein Stall davor: Die Fensterlichter kommen dann zuerst
  const stall=B.en.some(e=>e.id==='hirte');if(stall){drawBGLicht(ort);drawPen()}
  B.dimV=(B.dimV||0)+((B.dimT||0)-(B.dimV||0))*.12;
  if(B.dimV>.01){g.fillStyle=`rgba(6,3,20,${B.dimV*.55})`;g.fillRect(0,0,W,H)}
  if(S.map==='hoehle'&&S.seal){g.fillStyle='rgba(255,58,92,.08)';g.fillRect(0,0,W,H)}
  if(B.night){g.fillStyle=`rgba(12,16,56,${tzKampf().an?.2+.18*B.tz.n:.38})`;g.fillRect(0,0,W,H)}
  if(!stall)drawBGLicht(ort);
  wetterHinten(ort);
  g.save();
  if(B.shk){const k=(now-B.shk.t0)/B.shk.ms;if(k<1){const m=B.shk.mag*(1-k);g.translate(Math.round(rnd(-m,m)),Math.round(rnd(-m,m)))}else B.shk=null}
  if(B.zm){const z=B.zm,k=(now-z.t0)/z.ms;if(k<1&&k>=0){const q=1+z.z*Math.sin(Math.min(1,k*3)*Math.PI/2)*(1-Math.max(0,k-.5)*2);g.translate(z.x,z.y);g.scale(q,q);g.translate(-z.x,-z.y)}else if(k>=1)B.zm=null}
  // Bühnenbilder der Ultimates liegen hinter den Figuren (h), alle anderen Effekte davor
  effZeichnen(1);
  const ens=B.en.slice().sort((a,b)=>a.y-b.y);
  for(const e of ens){
    let a=1,sink=0;
    if(e.dying!==undefined&&now>e.dying&&zfMalen(e))continue;// js/zerfall.js
    if(e.dying!==undefined&&now>e.dying){const k=(now-e.dying)/(trueF(e.d)||!S.seal?1100:700);if(k>=1)continue;a=trueF(e.d)||!S.seal?Math.min(1,2-2*k):1-k;sink=trueF(e.d)||!S.seal?0:k*e.s*3}
    if(e.boa){if(!boaVor(e))continue;if(e.boa.a!=null)a*=e.boa.a}// Boss-Auftritt: js/bossauftritt.js
    const human=trueF(e.d)||!S.seal||unveil()||flick('b'+e.x+e.y);
    const breath=e.hp>0&&!e.ox?(human||e.lk.dog?(Math.floor(now/1000+e.x*.1)%2):Math.round(Math.sin(now/420+e.x)*2.2)-2):0;
    const bwE=bwGegnerDabei(e)&&e.hp>0;
    const jit=e.jit>now?Math.round(rnd(-2,2))*e.s/2:0;
    const x=e.x+(e.ox||0)+(e.kx||0)+jit,y=e.y+(e.oy||0)+(bwE?0:breath)+sink;
    if(e.dying!==undefined&&human)e.rot=-Math.min(1,(now-e.dying)/380)*Math.PI/2*.9;
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+e.s*12,e.y+(e.oy>0?e.oy:0)+e.s*32-2,e.s*8,e.s*1.5,0,0,7);g.fill();
    if(e.ph>1&&e.hp>0)zgScheinMalen(e,x,y,human);
    const ep=e.hp<=0?'hurt':e.pose||(e.hurtT>now?'hurt':e.run?'run':e.cast?'cast':'idle');
    const elk=bwGegner(e,{...e.lk,pose:ep,fr:Math.floor(now/85)%2,eye:ep==='hurt'?'hurt':(now+e.x*97)%3400<120?'blink':'open',sw:Math.floor(now/520+e.x*.03)%2}),erot=bwKipp(bwE,e.rot);
    const eo={hd:1,flip:!e.lk.dog!==!!e.back,shadow:!human};
    trail(e,x,y,e.run||ep==='strike',lk2=>drawActor(lk2,x,y,e.s,eo,erot||0),elk,e.s,eo,human?'#ffffff':'#c060ff');
    actorLicht(elk,x,y,e.s,{...eo,alpha:a,tint:e.flash>now?(e.hp<=0&&!human?'#ff7aa0':'#ffffff'):null},erot||0,e.y+(e.oy>0?e.oy:0)+e.s*32);
    if(e.boa){if(e.boa.ts>0)drawActor(elk,x,y,e.s,{...eo,alpha:a*e.boa.ts,tint:e.boa.ton},erot||0);g.restore();continue}
    stVis(e,x+e.s*12,y+e.s*2);
    if(!human&&e.hp>0&&Math.random()<.12*e.s)B.parts.push({x:x+rnd(5,19)*e.s,y:y+rnd(6,30)*e.s,vx:rnd(-6,6),vy:rnd(-28,-14),g:-8,t0:T0(),life:rnd(600,1100),col:pick(['#2a1040','#4b206b','#170823','#6c3399']),sz:e.s});
    if((e.lk.mon==='schatten'||e.lk.mon==='reiter')&&e.hp>0&&Math.random()<.18*e.s)B.parts.push({x:x+rnd(4,22)*e.s,y:y+rnd(4,28)*e.s,vx:rnd(-5,5),vy:rnd(-24,-10),g:-6,t0:T0(),life:rnd(700,1200),col:pick(['#1e1830','#3e2e66','#0c0816','#5a4a90']),sz:e.s});
    if(e.d.fac&&e.hp>0)drawSym(g,e.d.fac,x+e.s*12-5,Math.max(2,e.y+e.s*2-12),1);
    if(e.plan)planBild(e,e.x+(e.ox||0),e.y);
    if(B.hl===e){g.fillStyle='#ffffff';const k=Math.floor(now/200)%2,ty=Math.max(4,e.y+e.s*2);g.fillRect(x+e.s*12-3,ty-8-k,6,3);g.fillRect(x+e.s*12-1,ty-5-k,2,2)}
  }
  siReihe().forEach(([m,i])=>{
    if(m.wm)return waMalen(m);
    const[px,py]=pPos(i);
    {const ta=B.act===i?-12:0;m.ax=(m.ax||0)+(ta-(m.ax||0))*.22;if(Math.abs(ta-m.ax)<.5)m.ax=ta}
    const alive=m.hp>0,still=!m.ox&&!m.oy;
    const bph=Math.floor(now/1100+i*.37)%2,breath=0;
    const x=Math.round(px+m.ax+(m.ox||0)+(m.kx||0))+(m.jit>now?Math.round(rnd(-1.5,1.5)):0);
    const y=Math.round(py+(m.oy||0))+breath-(m.run&&!bwDabei(m)?(Math.floor(now/70)%2):0)+(m.flash>now?1:0);
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+12,py+31+(m.oy||0),11,2.4,0,0,7);g.fill();
    if(B.act===i&&alive){const p=.5+.5*Math.sin(now/200);g.save();g.globalAlpha=.35+.25*p;g.fillStyle='#ffe07a';g.beginPath();g.ellipse(x+12,py+31,13+p*2,3,0,0,7);g.fill();g.globalAlpha=.6;g.fillStyle='#fff6c0';g.fillRect(Math.round(x+12+Math.cos(now/300)*10),Math.round(py+30-((now/30)%14)),1,1);g.restore()}
    const ko=m.id==='wolf'?0:(m.koR||0);
    const mp=!alive?'ko':m.pose||(m.hurtT>now?'hurt':B.win?'victory':m.cast?'cast':m.run?'run':m.guard?'guard':m.hp<(m.st?m.st.mhp:stats(m).mhp)*.25?bwDabei(m)?'matt':'kneel':'idle'),wund=m.wm?0:vwStufe(m);
    const mrot=bwKipp(bwDabei(m)&&alive,m.rot),plk=bwHeld(m,{...lookOf(m),pose:mp,...(wund?{wund}:{}),...(m.wa&&alive&&!bwDabei(m)?{wa:m.wa}:{}),fr:Math.floor(now/85)%2,eye:mp==='hurt'?'hurt':mp==='ko'?'closed':(now+i*1371)%3200<120?'blink':'open',sw:bph});
    const po={hd:1,flip:!!m.back,ich:m.id==='kael'};
    lvKugeln(m,x,y,0);
    trail(m,x,y,m.run&&(m.ox||0)!==0||mp==='strike',null,plk,1,po,'#9ad0ff',(mrot||0)-ko*Math.PI/2);
    if(alive&&m.guard){const p=.5+.3*Math.sin(now/140);g.save();g.globalAlpha=p;g.strokeStyle='#8ac8ff';g.lineWidth=1.5;g.beginPath();g.ellipse(x+12,y+10,18,25,0,0,7);g.stroke();g.globalAlpha=p*.18;g.fillStyle='#8ac8ff';g.fill();g.restore()}
    actorLicht(plk,x,y,1,{...po,alpha:alive?null:.75,tint:m.flash>now?'#ffffff':null},(mrot||0)-ko*Math.PI/2,py+32+Math.max(0,m.oy||0));
    lvKugeln(m,x,y,1);if(mp==='matt')vwAtem(m,x,y);stVis(m,x+12,y-12);planMarke(m,x,y);
    if((m.lb||0)>=100&&alive&&Math.random()<.25)B.parts.push({x:x+rnd(4,20),y:y+rnd(8,30),vx:0,vy:-22,g:0,t0:T0(),life:600,col:pick(['#ffe07a','#ffb040','#fff6c0']),sz:1});
    if(B.hlp===i){g.fillStyle='#ffe07a';const k=Math.floor(now/200)%2;g.fillRect(x-8-k,y+14,4,4)}
  });
  kampfLichtVorn(ort);
  wetterVorn(ort);
  if(B.orb){const o=B.orb;g.save();g.fillStyle=o.col;g.globalAlpha=.35;g.beginPath();g.arc(o.x,o.y,o.size+4,0,7);g.fill();g.globalAlpha=1;g.beginPath();g.arc(o.x,o.y,o.size,0,7);g.fill();g.fillStyle='#ffffff';g.fillRect(o.x-1,o.y-1,2,2);g.restore()}
  effZeichnen(0);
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
  if(nah)g.restore();
  drawBossBars();
  wkZeichnen();
  kaZahl(zahlenZeichnen);
}
// Titelbild: Morgengrauen über den Grenzlanden. Das Siegel geht wie eine Sonne auf,
// Kaela steht links auf dem Felsen, rechts warten die "Schatten". Manchmal flackert das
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
  const cx=W/2,cy=40,re=W-320;
  const halo=g.createRadialGradient(cx,cy,10,cx,cy,120);halo.addColorStop(0,'rgba(255,220,140,.45)');halo.addColorStop(.35,'rgba(232,150,90,.18)');halo.addColorStop(1,'rgba(232,150,90,0)');
  g.fillStyle=halo;g.fillRect(0,0,W,H);
  g.save();g.translate(cx,cy);
  g.rotate(t/7);g.fillStyle='rgba(232,191,90,.55)';for(let i=0;i<16;i++){g.rotate(Math.PI/8);g.fillRect(-1,-54,2,(i%2?8:14))}
  g.rotate(-t/7*2.6);g.fillStyle='#e8bf5a';for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.fillRect(-2,-41,4,10)}
  g.restore();
  g.globalAlpha=.8;
  g.fillStyle='#8a5a1c';g.beginPath();g.arc(cx,cy,29,0,7);g.fill();
  const sd=g.createRadialGradient(cx,cy-6,2,cx,cy,28);sd.addColorStop(0,'#c8743a');sd.addColorStop(.6,'#a04c30');sd.addColorStop(1,'#7a3428');
  g.fillStyle=sd;g.beginPath();g.arc(cx,cy,27,0,7);g.fill();
  g.strokeStyle='#8a5a1c';g.lineWidth=2;g.beginPath();g.arc(cx,cy,20,0,7);g.stroke();
  g.globalAlpha=1;
  // ferne Berge mit Nebel
  for(let x=0;x<W;x+=2){const y=ttlHill(x,150,16,.021,.047,1.2);g.fillStyle='#4a2448';g.fillRect(x,y|0,2,H)}
  // Sonnenburg auf dem rechten Hügel
  g.fillStyle='#2e1634';const bx=236+re*.8,by=134;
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
  for(let x=0;x<W;x+=2){const y=196-Math.max(0,22-Math.max(0,x-re*.2)*.32)-Math.sin(x*.3)*1.5;g.fillRect(x,y|0,2,200-y)}
  g.fillStyle='#24122a';for(let i=0;i<40;i++){const x=(i*53)%W,h=2+(i*7%3),sw=Math.round(Math.sin(t*1.6+i)*.8);g.fillRect(x+sw,194-h-Math.max(0,22-Math.max(0,x-re*.2)*.32),1,h)}
  // Die Menge rechts: Schatten, aber für einen Herzschlag die Wahrheit
  if(!TTL.crowd)TTL.crowd=[LK.bauer,LK.baeuerin,LK.kind,LK.alter,LK.gabel,LK.sammlerin,LK.mila,LK.tomek].filter(Boolean);
  const cyc=t%11,truth=cyc>8.6&&cyc<9.3;
  if(truth){g.fillStyle=`rgba(255,236,190,${.18*(1-Math.abs(cyc-8.95)/.35)})`;g.fillRect(0,0,W,H)}
  const pos=[[214,170],[236,174],[258,169],[280,175],[300,171],[226,182],[270,184],[294,186]];
  pos.forEach(([x,y],i)=>{const o=TTL.crowd[i%TTL.crowd.length];if(o)fig(o,Math.round(x+re*.8)-8,y-12+Math.round(Math.sin(t*1.1+i)*.6),1,{shadow:!truth,flip:true})});
  // Die Hauptfigur auf dem Felsen, mit wehender Glut
  // Auf dem Startbildschirm steht immer Kaela, nach einem Ende oder einer Niederlage die gespielte Figur
  {const l=lookOf(mkMember('kael'));fig(mode==='title'||S&&S.fem?{...l,...LK.kaela,w:SENSE.ordensschwert.v}:l,26+Math.round(re*.2),138,2,{side:true,flip:true})}
  // Glutfunken steigen auf
  if(TTL.em.length<26)TTL.em.push({x:Math.random()*W,y:H+Math.random()*20,v:6+Math.random()*10,p:Math.random()*6});
  for(const e of TTL.em){e.y-=e.v*FDT/1000;if(e.y<70){e.y=H+4;e.x=Math.random()*W}const a=Math.min(1,(e.y-70)/60);g.fillStyle=`rgba(255,${180+((e.p*20)|0)},110,${a*.75})`;g.fillRect((e.x+Math.sin(t+e.p)*4)|0,e.y|0,1,1)}
  // weiche Vignette
  const vg=g.createRadialGradient(W/2,H/2,90,W/2,H/2,210);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(6,2,12,.55)');g.fillStyle=vg;g.fillRect(0,0,W,H);
}
function draw(){
  pcBild();g.imageSmoothingEnabled=false;
  liVorab();g.fillStyle='#000';g.fillRect(0,0,W,H);zStart();rahmenTick();
  if(mode!=='walk')goalOff();
  if(mode==='walk'&&S){if(!stSchacht())drawWalk()}// stSchacht: Fall in der Klamm (sturz.js)
  else if(mode==='battle'&&B){drawBattle();if(B.rev){const gr=g.createRadialGradient(W/2,H/2,40,W/2,H/2,220);gr.addColorStop(0,'rgba(255,236,190,0)');gr.addColorStop(1,'rgba(255,220,150,.22)');g.fillStyle=gr;g.fillRect(0,0,W,H)}}
  else if(mode==='title'||mode==='end'||mode==='over')drawTitle();
  pcFeld(false);
  if((mode==='walk'&&S)||(mode==='battle'&&B))drawGrade();
  if(licht2())glanz();
  if(mode==='walk'&&S&&S.seal&&S.chap>=3){g.fillStyle='rgba(255,200,90,.05)';g.fillRect(0,0,W,H)}
  if(fade>0){g.fillStyle=`rgba(0,0,0,${fade})`;g.fillRect(0,0,W,H)}
  if(SW){pcFeld(false);kbMalen()}// Übergang in den Kampf (kampfblende.js)
  zEnde();pcFeld(mode==='battle'&&!!B);
}
let last=performance.now(),FDT=16;
function update(dt){
  if(S&&(mode==='walk'||mode==='battle'))S.pt=(S.pt||0)+dt;
  if(mode!=='walk'||!S)return;
  // Hält man die Richtung, schließt das nächste Feld ohne Pause an: Was am Feldrand vom Weg übrig ist, geht schon ins neue Feld
  const frei=!busy&&!stack.length;
  if(frei&&!P.moving&&!hyKnopf()){const d=hyRichtung()||hyWegWeiter();if(d&&!busy){P.w=null;tryMove(d)}}
  if(P.moving){
    // Neue Richtung mitten im Schritt: umkehren geht sofort, zum Abbiegen läuft der Schritt schneller zu Ende
    const r=frei?hyRichtung():null;
    if(r&&(DV[r][2]+2)%4===S.dir){[P.tx,P.fx]=[P.fx,P.tx];[P.ty,P.fy]=[P.fy,P.ty];S.dir=DV[r][2];P.zur=!P.zur;P.w=null}
    const eilt=frei&&(r?DV[r][2]!==S.dir:!!hyFrisch());
    const sp=(eilt?150:80)*dt/1000,tx=P.tx*T,ty=P.ty*T,rest=sp-Math.abs(tx-P.px)-Math.abs(ty-P.py);
    P.px+=Math.sign(tx-P.px)*Math.min(sp,Math.abs(tx-P.px));
    P.py+=Math.sign(ty-P.py)*Math.min(sp,Math.abs(ty-P.py));
    if(P.px===tx&&P.py===ty){P.moving=false;S.x=P.tx;S.y=P.ty;
      const w=frei&&hyRichtung(),d=w&&!(P.w&&!DV[P.w.a])&&DV[w],zur=P.zur;P.zur=false;if(d&&d[2]===S.dir&&rest>0&&!solidAt(S.x+d[0],S.y+d[1])){P.px+=d[0]*rest;P.py+=d[1]*rest}
      stepSfx(tileAt(MAPS[S.map],S.x,S.y));if(!zur)run(onStep)}
  }else if(P.px!==S.x*T||P.py!==S.y*T){P.px=S.x*T;P.py=S.y*T}
}
function loop(t){
  const dt=Math.min(50,t-last);last=t;now=t;FDT=dt;
  runAnims();update(dt);uwTick(dt);kapTick();vpTick();updTick();draw();tastenTick();handyTick();music(wantMusic());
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
