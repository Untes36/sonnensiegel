// Sunseal · Risseffekt: Das Sonnensiegel in groß, wenn es einen Riss bekommt
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach ortsdeko.js, vor start.js).
// rissBild(alt,neu,zu) wird von addRiss und rissZurueck (welt.js) aufgerufen. Die Risse selbst zählt weiter welt.js.
// Gold ist, was das Siegel zeigt. Kaltes Licht ist, was dahinter liegt.

/* ---------- Das Siegel (gleiches Relief wie das App-Symbol, tests/icon-bauen.py) ---------- */
const RF_N=128,RF_F=2,RF_GOLD=['#3a1408','#6a2c0c','#9a4c10','#c87818','#e8a028','#f8c848','#ffe488','#fffbe0'],RF_BLAU=['#141a5c','#2234a0','#3450cc','#5878ec'];
let RF_SIEGEL=null;
function rfHoehe(x,y){
  const d=Math.hypot(x,y),strahl=(dreh,r0,r1,b)=>{const k=Math.PI/4;let a=Math.atan2(y,x)-dreh;a-=Math.round(a/k)*k;const u=d*Math.cos(a),v=Math.abs(d*Math.sin(a));return u>=r0&&u<=r1?Math.max(0,b*(1-(u-r0)/(r1-r0))-v):0};
  let h=0;const o=Math.max(strahl(0,21,31.5,4.6),strahl(Math.PI/8,21,28,3));if(o>0)h=.6+o*.75;
  if(d<23.5){h=2.2;if(d>18.5)h+=2.1*Math.sqrt(Math.max(0,1-((d-21)/2.5)**2));
    const s=Math.max(strahl(0,5,18.4,4.4),strahl(Math.PI/8,5,15,3));if(s>0)h=2.2+s*.95;if(d<8.4)h=1.6;if(d<7.2)h=2.4+3.2*Math.sqrt(Math.max(0,1-(d/7.2)**2))}
  return h}
function rfSiegel(){
  if(RF_SIEGEL)return RF_SIEGEL;const c=document.createElement('canvas');c.width=c.height=RF_N;const x=c.getContext('2d'),e=.4;
  for(let j=0;j<RF_N;j++)for(let i=0;i<RF_N;i++){const X=(i+.5-RF_N/2)/RF_F,Y=(j+.5-RF_N/2)/RF_F,d=Math.hypot(X,Y);if(d>32.5)continue;const di=(i+j)&1?.5:0,h=rfHoehe(X,Y);
    if(h>0){const gx=(rfHoehe(X+e,Y)-rfHoehe(X-e,Y))/(2*e),gy=(rfHoehe(X,Y+e)-rfHoehe(X,Y-e))/(2*e),v=.12+(gx*.5+gy*.62+.62)/Math.sqrt(gx*gx+gy*gy+1)*.88-(X+Y)*.004,k=Math.max(0,Math.min(7,v*7.2+di*.35))|0;
      x.fillStyle=RF_GOLD[d>6.9&&d<8.2?Math.min(k,1):k];
      if(d>8&&d<18.8&&h<2.21){let t=.5-(X+Y)*.018+(d>17&&X+Y>8?.28:d>17&&X+Y<4?-.35:0);if(d<17&&rfHoehe(X-1,Y-1)>2.21)t=0;x.fillStyle=RF_BLAU[Math.max(0,Math.min(3,Math.floor(t*4+di*.5)))]}}
    else if([[.5,0],[-.5,0],[0,.5],[0,-.5]].some(([a,b])=>rfHoehe(X+a,Y+b)>0))x.fillStyle='#200a14';else continue;
    x.fillRect(i,j,1,1)}
  return RF_SIEGEL=c}

/* ---------- Risse ---------- */
// Jeder der 22 Risse hat seinen festen Platz: Der fünfte Riss sieht immer gleich aus.
function rfZufall(s){s=s*7919+13;return()=>(s=(s*16807)%2147483647)/2147483647}
function rfRiss(i){
  const z=rfZufall(i+1),w=i*2.39996-1.1,zug=(X,Y,a,R)=>{const L=[[X,Y]];let r=0;while(r<R){const s=2+z()*2.6;r+=s;a+=(z()-.5)*1.15;X+=Math.cos(a)*s;Y+=Math.sin(a)*s;L.push([X,Y]);a+=(w-a)*.45}return L};
  const r0=2+z()*6,H_=zug(Math.cos(w)*r0,Math.sin(w)*r0,w,25+z()*5-r0),A=[];
  for(const v of[-1,1]){if(i%3===1&&v>0)continue;const p=H_[2+(z()*(H_.length-4)|0)];const b=w+v*(.7+z()*.5),L=[p];let[X,Y]=p,a=b;for(let k=0,n=2+(z()*3|0);k<n;k++){a+=(z()-.5)*.9;X+=Math.cos(a)*2.6;Y+=Math.sin(a)*2.6;L.push([X,Y])}A.push(L)}
  return{w,z:[H_,...A]}}
// Ein Riss als dunkle Kerbe mit heller Kante, Pixel für Pixel in das Siegel geritzt
function rfKerbe(x,R){
  x.save();x.globalCompositeOperation='source-atop';
  for(const[dx,dy,c]of[[1,1,'#ffeab0'],[0,0,'#160610']]){x.fillStyle=c;R.z.forEach((L,a)=>{for(let k=1;k<L.length;k++){const[A,E]=[L[k-1],L[k]],n=Math.ceil(Math.hypot(E[0]-A[0],E[1]-A[1])*RF_F*1.5),b=!a&&k<L.length*.6?2:1;
    for(let i=0;i<=n;i++)x.fillRect(Math.round(RF_N/2+(A[0]+(E[0]-A[0])*i/n)*RF_F)+dx,Math.round(RF_N/2+(A[1]+(E[1]-A[1])*i/n)*RF_F)+dy,b,b)}})}
  x.restore()}
function rfGerissen(n){const c=document.createElement('canvas');c.width=c.height=RF_N;const x=c.getContext('2d');x.drawImage(rfSiegel(),0,0);for(let i=0;i<n;i++)rfKerbe(x,rfRiss(i));return c}

/* ---------- Klang ---------- */
function rfKlang(stark,zu){
  if(muted||!OPT.sfx)return;
  try{if(!audio()||AC.state!=='running')return;const c=AC.currentTime,V=VOL[OPT.sfx];
    const ton=(w,f0,f1,d,v,off=0)=>{const o=AC.createOscillator(),a=AC.createGain();o.type=w;o.frequency.setValueAtTime(f0,c+off);o.frequency.exponentialRampToValueAtTime(f1,c+off+d);a.gain.setValueAtTime(.0001,c+off);a.gain.linearRampToValueAtTime(v*V,c+off+.006);a.gain.exponentialRampToValueAtTime(.0001,c+off+d);o.connect(a).connect(AC.destination);o.start(c+off);o.stop(c+off+d+.02)};
    if(zu){ton('sine',420,840,.5,.07);ton('sine',630,1260,.6,.04,.08);return}
    const knack=(f,d,v,off)=>{if(!NZ)return;const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),a=AC.createGain();s.buffer=NZ;fl.type='bandpass';fl.frequency.value=f;fl.Q.value=1.4;a.gain.setValueAtTime(v*V,c+off);a.gain.exponentialRampToValueAtTime(.0001,c+off+d);s.connect(fl).connect(a).connect(AC.destination);s.start(c+off,Math.random()*.8);s.stop(c+off+d+.02)};
    ton('sine',130,38,.5,.26*stark);knack(2400,.09,.4*stark,0);
    for(let i=0;i<7;i++)knack(3000+Math.random()*3600,.03+Math.random()*.04,.2*stark,.05+i*.045+Math.random()*.03);
    for(const[f,o]of[[2093,.03],[3136,.1],[2637,.2]])ton('sine',f,f*.995,.8,.03,o);
  }catch(e){}}

/* ---------- Der Auftritt ---------- */
const RF_AUF=520,RF_ENDE=2050,RF_AUS=620;
// alt: Risse vorher, neu: Risse danach, zu: Kael verdrängt den Riss, das Siegel schließt ihn wieder.
// Kehrt zurück, sobald die Geschichte weitergehen kann; das Bild klingt darunter noch aus.
async function rissBild(alt,neu,zu){
  alt=Math.min(alt,RISS_N);neu=Math.min(Math.max(neu,alt+1),RISS_N+(zu?1:0));if(neu<=alt)return;
  const ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches,ganz=!zu&&neu>=RISS_N,viele=neu-alt>1,stark=ganz?1.6:viele?1.3:1,ende=RF_ENDE+(ganz?750:0);
  const o=document.createElement('canvas');o.className='rissbild';o.setAttribute('aria-hidden','true');
  const m=UI.getBoundingClientRect(),gr=Math.min(1,1280/Math.max(1,m.width*(devicePixelRatio||1)))*(devicePixelRatio||1);
  o.width=Math.max(320,Math.round(m.width*gr));o.height=Math.max(180,Math.round(m.height*gr));UI.appendChild(o);
  const x=o.getContext('2d'),u=o.height/240,B_=o.width/u,cx=B_/2,cy=112,sg=1.9;// 240 Einheiten hoch, sg Einheiten je Siegelmaß
  const vorher=rfGerissen(alt),nachher=rfGerissen(alt);const R=[];for(let i=alt;i<neu;i++){const r=rfRiss(i);R.push(r);if(!zu)rfKerbe(nachher.getContext('2d'),r)}
  const alle=ganz?Array.from({length:RISS_N},(_,i)=>rfRiss(i)):[],K=(k,a,b)=>Math.max(0,Math.min(1,(k-a)/(b-a))),aus=k=>1-(1-k)**3,wuerfel=(a,b)=>a+Math.random()*(b-a);
  const wahr=rfWahr(o.width,o.height),glas=rfGlas(R,alt,ganz,B_,cx,cy,sg);
  const splitter=ruhig?[]:Array.from({length:Math.round(26*stark)},()=>{const r=R[Math.random()*R.length|0],L=r.z[0],p=L[Math.random()*L.length|0],w=r.w+wuerfel(-1.1,1.1),v=wuerfel(30,170)*stark;return{x:cx+p[0]*sg,y:cy+p[1]*sg,vx:Math.cos(w)*v,vy:Math.sin(w)*v-50,r:wuerfel(1.2,4.2),w:wuerfel(0,6),d:wuerfel(-11,11),l:wuerfel(600,1300),c:Math.random()<.6?['#ffe488','#c87818']:Math.random()<.5?['#5878ec','#2234a0']:['#f0fbff','#8ac8f0']}});
  const staub=ruhig?[]:Array.from({length:30},()=>({w:wuerfel(0,6.28),r:wuerfel(45,115),d:wuerfel(0,.5),g:wuerfel(.6,1.5)}));
  const strahlen=R.flatMap((r,i)=>Array.from({length:viele?3:9},(_,j)=>({w:r.w+wuerfel(-.42,.42),l:wuerfel(70,185)*stark,b:wuerfel(.02,.07),d:wuerfel(-.14,.14),p:r.z[0][Math.min(r.z[0].length-1,j%6)],f:wuerfel(0,6)})));
  const t0=performance.now();let schluss=0,knall=false,zweiter=false,zugeht=false;
  const linie=(L,q)=>{const n=(L.length-1)*q;x.beginPath();x.moveTo(L[0][0],L[0][1]);for(let i=1;i<=Math.ceil(n);i++){const f=Math.min(1,n-i+1),A=L[i-1],E=L[i];x.lineTo(A[0]+(E[0]-A[0])*f,A[1]+(E[1]-A[1])*f)}x.stroke()};
  const schein=(X,Y,r,c,a)=>{if(a<=0||r<=0)return;const v=x.createRadialGradient(X,Y,0,X,Y,r);v.addColorStop(0,c);v.addColorStop(1,c+'00');x.globalAlpha=Math.min(1,a);x.fillStyle=v;x.fillRect(X-r,Y-r,r*2,r*2)};
  const glut=(r,q,a,F)=>{x.lineCap=x.lineJoin='round';for(const[b,c,al]of F){x.globalAlpha=Math.min(1,a*al);x.strokeStyle=c;x.lineWidth=b;r.z.forEach((L,i)=>{const p=i?K(q,.45,1):K(q,0,.8);if(p>0)linie(L,p)})}};
  const KALT=[[4.6,'#2a78e8',.26],[1.9,'#7ad0ff',.6],[.7,'#ffffff',1]],WARM=[[5.5,'#ff9a20',.3],[2.6,'#ffd050',.7],[.9,'#fffbe0',1]];
  function bild(){
    if(!o.isConnected)return;const jetzt=performance.now();let T=jetzt-t0;if(schluss&&jetzt-schluss>RF_AUS){o.remove();return}
    requestAnimationFrame(bild);
    const weg=schluss?K(jetzt-schluss,0,RF_AUS):0,h=T-RF_AUF,auf=aus(K(T,0,420)),q=ruhig?K(h,0,500):aus(K(h,0,300)),heil=zu?K(h,620,1250):0,da=1-weg,schlag=h>=0?Math.exp(-h/170):0,zw=ganz&&h>850?Math.exp(-(h-850)/240):0,licht=h<0?0:(1-heil)*(.62+.38*Math.exp(-h/420));
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,o.width,o.height);x.setTransform(u,0,0,u,0,0);
    // Die Welt tritt zurück
    {const v=x.createRadialGradient(cx,cy,30,cx,cy,Math.max(B_*.62,150));v.addColorStop(0,'#1a0c2a');v.addColorStop(1,'#04020a');x.globalAlpha=.8*auf*da;x.fillStyle=v;x.fillRect(0,0,B_,240)}
    const wackel=ruhig?0:(schlag*6+zw*8)*stark;if(wackel>.05)x.translate(wuerfel(-wackel,wackel),wuerfel(-wackel,wackel));
    // Der Riss läuft aus dem Siegel in die Welt: In den Scherben ist sie grau und verschoben
    if(h>0)for(const s of glas){const e=aus(K(h,s.t,s.t+(ruhig?500:170)))*(1-K(heil,0,1))*da;if(e<=0)continue;const z=ruhig?0:s.v*(.55+.45*K(h,0,1500))*e;x.save();x.translate(s.dx*z,s.dy*z);x.beginPath();s.p.forEach(([X,Y],i)=>i?x.lineTo(X,Y):x.moveTo(X,Y));x.closePath();x.globalAlpha=e*s.a;x.save();x.clip();x.drawImage(wahr,s.dx*z*-2.2-B_*.05,s.dy*z*-2.2-12,B_*1.1,264);x.globalAlpha=e*s.a*s.h;x.fillStyle=s.h>.16?'#d8f0ff':'#0a1c3c';x.fillRect(0,0,B_,240);x.restore();
      x.globalCompositeOperation='lighter';x.lineJoin='round';x.beginPath();x.moveTo(...s.p[0]);x.lineTo(...s.p[1]);x.lineTo(...s.p[2]);for(const[b,c,a]of[[2.4,'#3a88e8',.22],[.55,'#dcf4ff',.8]]){x.globalAlpha=e*s.s*a*(.6+.4*licht);x.strokeStyle=c;x.lineWidth=b*(.5+s.s*.6);x.stroke()}x.restore()}
    // Schein hinter dem Siegel: erst golden, dann kalt
    x.globalCompositeOperation='lighter';const puls=ruhig?1:1+.05*Math.sin(T/110);
    schein(cx,cy,118*puls,'#ff9a30',.5*auf*da*(1-.7*licht)+heil*da*.35);schein(cx,cy,125*puls,'#3a80e8',.55*licht*da);
    // Das Licht zieht sich zusammen, bevor es bricht
    if(h<0)for(const p of staub){const k=K(T/RF_AUF,p.d,p.d+.5);if(k<=0||k>=1)continue;const r=p.r*(1-k*k),X=cx+Math.cos(p.w+k*.7)*r,Y=cy+Math.sin(p.w+k*.7)*r;x.globalAlpha=k*.9;x.strokeStyle='#ffd878';x.lineWidth=p.g;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(p.w+k*.7)*7,Y+Math.sin(p.w+k*.7)*7);x.stroke()}
    x.globalCompositeOperation='source-over';
    // Das Siegel
    {const s=(.62+.38*auf)*(h<0&&!ruhig?1+.035*K(T,RF_AUF-160,RF_AUF):1+.07*schlag+.09*zw)*(1+weg*.12),z=h<0&&!ruhig?K(T,260,RF_AUF)*.9:0,G=RF_N/RF_F*sg*s;x.save();x.translate(cx+wuerfel(-z,z),cy+wuerfel(-z,z));x.globalAlpha=auf*da;x.imageSmoothingEnabled=false;x.drawImage(h<0||q<.35?vorher:nachher,-G/2,-G/2,G,G);
      x.scale(sg*s,sg*s);x.globalCompositeOperation='lighter';
      if(h>=0)for(const r of R){if(!zu)glut(r,q,licht*da,KALT);else{glut(r,q,(1-heil)*da,KALT);glut(r,1,Math.sin(Math.PI*heil)*da,WARM)}}
      if(ganz&&h>850)for(const r of alle)glut(r,1,K(h,850,1000)*(.5+.5*zw)*da,KALT);
      x.restore()}
    // Kaltes Licht bricht durch den Spalt
    x.globalCompositeOperation='lighter';
    if(h>0){for(const s of strahlen){const a=aus(K(h,30,260))*licht*da*(ruhig?.5:.62+.38*Math.sin(T/130+s.f)),l=s.l*(.5+.5*aus(K(h,0,500))),X=cx+s.p[0]*sg,Y=cy+s.p[1]*sg,w=s.w+(ruhig?0:s.d*h/1000);if(a<=0)continue;const v=x.createRadialGradient(X,Y,1,X,Y,l);v.addColorStop(0,'#f4fcff');v.addColorStop(.25,'#8ad4ffaa');v.addColorStop(1,'#2a70e000');x.fillStyle=v;x.globalAlpha=a*.55;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(w-s.b)*l,Y+Math.sin(w-s.b)*l);x.lineTo(X+Math.cos(w+s.b)*l,Y+Math.sin(w+s.b)*l);x.fill()}
      for(const r of R){const p=r.z[0][r.z[0].length>>1];schein(cx+p[0]*sg,cy+p[1]*sg,(26+60*schlag)*stark**.5,'#a8e0ff',(.3*licht+schlag*.7)*da*(ruhig?.4:1))}}
    // Druckwelle und Lichtblitz
    if(!ruhig)for(const[s,b]of ganz?[[0,1],[850,1.5]]:[[0,1]]){const k=K(h,s,s+620);if(k<=0||k>=1)continue;for(const[d,w,c]of[[0,5,'#8ad0ff'],[0,1.4,'#ffffff'],[.12,2,'#3a80e8']]){const r=(40+150*b*aus(Math.max(0,k-d)));x.globalAlpha=(1-k)**1.5*.7;x.strokeStyle=c;x.lineWidth=w*(1-k)+.3;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}x.globalAlpha=Math.exp(-(h-s)/70)*.5;x.fillStyle='#dff2ff';x.fillRect(-20,-20,B_+40,280)}
    x.globalCompositeOperation='source-over';
    // Splitter aus Gold, Schmelz und Glas
    if(h>0)for(const s of splitter){if(h>s.l)continue;const t=h/1000,X=s.x+s.vx*t,Y=s.y+s.vy*t+190*t*t,c=Math.cos(s.w+s.d*t),n=Math.sin(s.w+s.d*t),P=(a,b)=>[X+(a*c-b*n)*s.r,Y+(a*n+b*c)*s.r];x.globalAlpha=(1-K(h/s.l,.6,1))*da;x.fillStyle=s.c[1];x.beginPath();x.moveTo(...P(-.8,.7));x.lineTo(...P(0,-1.2));x.lineTo(...P(.9,.5));x.fill();x.fillStyle=s.c[0];x.beginPath();x.moveTo(...P(-.8,.7));x.lineTo(...P(0,-1.2));x.lineTo(...P(.1,.4));x.fill()}
    if(h>=0&&!knall){knall=true;rfKlang(stark);buzzL()}
    if(ganz&&h>850&&!zweiter){zweiter=true;rfKlang(1.4);buzzL()}
    if(zu&&h>620&&!zugeht){zugeht=true;rfKlang(1,true)}
  }
  requestAnimationFrame(bild);
  // Antippen oder Taste kürzt ab. Der Zeitgeber läuft auch, wenn das Bild gerade steht.
  await new Promise(fertig=>{const h={on(a){if((a==='ok'||a==='cancel')&&performance.now()-t0>RF_AUF+200)raus()}};const raus=()=>{clearTimeout(z);const i=stack.indexOf(h);if(i>=0)stack.splice(i,1);o.removeEventListener('click',tipp);fertig()},tipp=()=>h.on('ok'),z=setTimeout(raus,ende);stack.push(h);o.addEventListener('click',tipp)});
  schluss=performance.now();o.style.pointerEvents='none';setTimeout(()=>o.remove(),RF_AUS+400);
}
// Das Spielbild, wie es ohne den Glanz des Siegels aussieht: grau und kalt
function rfWahr(b,h){
  const c=document.createElement('canvas');c.width=b;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#101828';x.fillRect(0,0,b,h);x.drawImage(cv,0,0,b,h);
  x.globalCompositeOperation='saturation';x.fillStyle='#808080';x.fillRect(0,0,b,h);x.globalCompositeOperation='multiply';x.fillStyle='#c4dcff';x.fillRect(0,0,b,h);x.globalCompositeOperation='lighter';x.drawImage(c,0,0);x.fillStyle='#0c1a2c';x.fillRect(0,0,b,h);return c}
// Scherben rund um das Siegel, dicht am neuen Riss. Je mehr Risse, desto weiter springt die Welt.
function rfGlas(R,alt,ganz,B_,cx,cy,sg){
  const z=rfZufall(alt+101),n=22,RING=[25*sg,41*sg,60*sg,86*sg,122*sg],weite=ganz||R.length>1?9:.42+alt/RISS_N*.9,P=RING.map((r,j)=>Array.from({length:n},(_,i)=>{const w=(i+(z()-.5)*.7+(j%2)*.5)/n*6.2832+R[0].w,q=r*(1+(z()-.5)*.26);return[cx+Math.cos(w)*q,cy+Math.sin(w)*q]})),G=[];
  for(let j=0;j<RING.length-1;j++)for(let i=0;i<n;i++){const a=P[j][i],b=P[j][(i+1)%n],c=P[j+1][(i+1)%n],d=P[j+1][i];for(const p of z()<.5?[[a,b,c],[a,c,d]]:[[a,b,d],[b,c,d]]){
    const X=(p[0][0]+p[1][0]+p[2][0])/3-cx,Y=(p[0][1]+p[1][1]+p[2][1])/3-cy,l=Math.hypot(X,Y),w=Math.atan2(Y,X),ab=Math.min(...R.map(r=>Math.abs(Math.atan2(Math.sin(w-r.w),Math.cos(w-r.w)))));
    const rest=z();if(ab>weite*(.72+z()*.75-j*.1)||rest<j*.1-.05)continue;G.push({p,dx:X/l,dy:Y/l,v:1+z()*5,t:40+(l-RING[0])*1.5+z()*60,a:(1-j*.14)*(.75+z()*.25),h:z()*.26,s:Math.max(.12,(1-j*.24)*(.35+z()*.65))})}}
  return G}
