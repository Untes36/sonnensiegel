// Sunseal · Lichterfest, die drei Spiele: Schattenwerfen, Tanz am Brunnen, Nox und die Würste
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach festbild.js, vor lichterfest.js).
/* Jedes Spiel liefert 0 bis 3 Festmarken. Nur eine Verbesserung bringt neue Marken (feMarken in lichterfest.js).
   Schattenwerfen und Tanz laufen in einer Leinwand über der Karte, die Jagd auf Nox auf der Karte selbst. */
const FE_WURF_N=8,FE_WURF_STUFE=[3,6,10],FE_TANZ_STUFE=[.45,.7,.88];
const feStufe=(v,l)=>l.filter(z=>v>=z).length;
const feSonnen=n=>'●'.repeat(n)+'○'.repeat(3-n);
// Tastendrücke und Tippen an ein Spiel leiten
function feHoeren(o,on){const h={on};o.d.addEventListener('click',e=>on('tipp',e));stack.push(h);return()=>{const i=stack.indexOf(h);if(i>=0)stack.splice(i,1);o.weg()}}
const feText=(o,t)=>{if(!o.p){o.p=document.createElement('p');o.d.append(o.p)}if(o.p.textContent!==t)o.p.textContent=t};

/* ---------- 1 Schattenwerfen ---------- */
// Figuren aus schwarzem Holz laufen auf drei Schienen. Das Fadenkreuz pendelt; OK oder Tippen wirft, hoch und runter wechselt die Schiene.
// Die Figur mit dem Kopftuch steht still. Sie zählt am meisten. Gibt {p, frau (wie oft getroffen), n} zurück
const FE_FIG={
  mann:['...##....','..####...','..#o#....','...##....','.######..','#.####.#.','#.####.#.','..####...','..#..#...','..#..#...','.##..##..'],
  hund:['.........','.........','.........','.........','.........','......#.#','......###','#######o#','.#######.','.#.#.#.#.','.#.#.#.#.'],
  frau:['..###....','.#####...','.##o##...','..###....','.#####...','#######..','#.###.##.','.#####.##','.#####.##','#######.#','#######.#']};
async function feWurfSpiel(){
  const F=[],Y=[34,58,82];let p=0,n=0,schiene=1,frau=0,wurf=null,ende=0,fertig,sag='',sagT=0;const eis=new Promise(r=>fertig=r);
  const neu=(s,i)=>({s,x:20+i*62+s*17,v:(s&1?-1:1)*(26+s*9),a:s===2&&i!==1?'hund':'mann',um:0});for(let s=0;s<3;s++)for(let i=0;i<3;i++)F.push(neu(s,i));
  const kreuz=t=>100+Math.sin(t*1.9)*82;let zeit=0,vor=0;
  const o=feBild(200,104,(x,R,t)=>{const dt=Math.min(.05,t-vor);vor=t;zeit=t;
    R(0,0,200,104,'#584878');for(let i=0;i<200;i+=20)R(i,0,1,104,'#665688');for(const y of Y){R(0,y+1,200,3,'#1a1020');R(0,y+1,200,2,'#8a5a30')}
    // Eine Reihe bunter Lampen als Rahmen
    for(let i=0;i<20;i++)R(4+i*10,3,3,4,(t*3+i|0)%4?FE_BUNT[i%5]:'#fffbe8');
    if(n>=2&&!F.some(f=>f.a==='frau')){F.push({s:0,x:118,v:0,a:'frau',um:0})}
    for(const f of F){if(f.um>0){f.um-=dt;if(f.um<=0){f.um=0;if(f.v)f.x=f.v>0?-8:208}}f.x+=f.v*dt*(f.um?0:1);if(f.x>212)f.x=-10;if(f.x<-12)f.x=210;
      const k=f.um?Math.min(1,(1.6-f.um)*6):0,y=Y[f.s];if(f.a==='frau'&&!f.um)for(const[u,v]of[[-1,0],[1,0],[0,-1]])FE_FIG.frau.forEach((l,r)=>[...l].forEach((c,q)=>{if(c!=='.')R(f.x-9+q*2+u,y-(10-r)*2-1+v,2,2,'#c8b0e8')}));FE_FIG[f.a].forEach((l,r)=>[...l].forEach((c,q)=>{if(c==='.')return;const u=f.v<0?8-q:q,h=(10-r)*2*(1-k);R(f.x-9+u*2,y-h-1,2,Math.max(1,2*(1-k)),c==='o'&&!k?'#ff4a5a':'#0c0716')}))}
    const kx=kreuz(t),ky=Y[schiene]-11;
    if(!ende){x.globalAlpha=.9;for(const[a,b,w,h]of[[-9,0,6,1],[4,0,6,1],[0,-9,1,6],[0,4,1,6]]){R(kx+a,ky+b,w,h,'#1a1020');R(kx+a,ky+b,w,1,'#ffe07a')}R(kx,ky,1,1,'#ffffff');x.globalAlpha=1}
    if(wurf){const k=(t-wurf.t)/.22;if(k>=1){treffer(wurf);wurf=null}else{const a=100+(wurf.x-100)*k,b=112+(wurf.y-112)*k-Math.sin(k*3.14)*10,r=6-k*3;R(a-r,b-r,r*2,r*2,'#1a1020');R(a-r+1,b-r+1,r*2-2,r*2-2,'#e0503c');R(a-r+1,b-r+1,r-1,r-1,'#ff9a7a')}}
    if(t-sagT<.9&&sag){x.font='800 12px Nunito,system-ui,sans-serif';x.textAlign='center';x.fillStyle='#1a1020';x.fillText(sag,wx+1,wy-(t-sagT)*12+1);x.fillStyle='#ffe07a';x.fillText(sag,wx,wy-(t-sagT)*12)}
    feText(o,`${gT('Bälle')}: ${'●'.repeat(FE_WURF_N-n)}${'○'.repeat(n)}   ${gT('Punkte')}: ${p}`);
    if(ende&&t>ende)fertig()});
  let wx=100,wy=50;
  function treffer(w){wx=w.x;wy=w.y;sagT=zeit;const f=F.filter(f=>f.s===w.s&&!f.um&&Math.abs(f.x-w.x)<10).sort((a,b)=>Math.abs(a.x-w.x)-Math.abs(b.x-w.x))[0];
    if(!f){sag='';sfx('no')}else{const z={mann:1,hund:2,frau:3}[f.a];p+=z;if(f.a==='frau')frau++;f.um=f.a==='frau'?2.4:1.6;sag='+'+z;sfx('hit');setTimeout(()=>sfx('ok'),90)}
    if(n>=FE_WURF_N)ende=zeit+1.1}
  const aus=feHoeren(o,a=>{if(ende)return;if(a==='up'||a==='down'){schiene=Math.max(0,Math.min(2,schiene+(a==='up'?-1:1)));sfx('blip');return}
    if((a==='ok'||a==='tipp')&&!wurf&&n<FE_WURF_N){n++;wurf={t:zeit,x:kreuz(zeit+.05),y:Y[schiene]-11,s:schiene}}});
  FE.spiel={F,kreuz,Y,zeit:()=>zeit,reihe:()=>schiene,frei:()=>!wurf&&!ende};// für den Test
  await eis;aus();FE.spiel=null;return{p,frau,m:feStufe(p,FE_WURF_STUFE)}}

/* ---------- 2 Tanz am Brunnen ---------- */
// Jeder tanzt anders. Folge: L R O U = Schritt, . = Pause; ein Zeichen je Schlag (zweimal klein = halber Schlag)
const FE_TANZ={
  brann:'L.R.L.R.U.U.L.R.L.R.U.U.L.L.R.R.U.U.',
  cassian:'O.R.U.L.O.R.U.L.O.R.U.L.O.R.U.L.O.O.',
  serana:'L.R.OUL.R.O.ULR.L.OUR.L.UOL.R.OUR.L.',
  ivette:'O.O.L.R.U.U.L.R.O.L.O.R.U.L.U.R.O.U.',
  sigrun:'L...R...L...R...L.R.L.R.L...R...U.O.',
  hasel:'O.LRO.RLO.O.U.LRU.RLO.LRO.RLU.O.U.O.',
  levin:'R.L.O.O.RLR.U.L.R.O.O.LRL.U.O.U.L.R.',
  morla:'U.L.U.R.O...U.L.U.R.O...L.L.R.R.U.O.',
  gesine:'L.R.O.U.L.R.O.U.R.L.U.O.R.L.U.O.L.R.'};
const FE_TASTE={L:'left',R:'right',O:'up',U:'down'},FE_PFEIL={left:[[4,0,2,9],[2,2,2,5],[0,4,2,1],[6,3,5,3]],right:[[5,0,2,9],[7,2,2,5],[9,4,2,1],[0,3,5,3]],up:[[1,4,9,2],[3,2,5,2],[5,0,1,2],[4,6,3,5]],down:[[1,5,9,2],[3,7,5,2],[5,9,1,2],[4,0,3,5]]};
const FE_FARBE={left:'#ff8a5a',right:'#8ad8ff',up:'#ffe07a',down:'#a8f0a0'};
async function feTanzSpiel(partner){
  const folge=(FE_TANZ[partner]||FE_TANZ.gesine),schlag=60/116,T0=2.2,N=[...folge].map((c,i)=>({c,t:T0+i*schlag/2})).filter(n=>n.c!=='.').map(n=>({a:FE_TASTE[n.c],t:n.t,r:0}));
  const summe=N.length*2;let punkte=0,zeit=0,fertig,sag='',sagT=-9,dreh=0,stolper=-9,letzte='idle',reihe=0;const eis=new Promise(r=>fertig=r),schluss=N[N.length-1].t+1.1;
  const pm=S.party.find(m=>m.id===partner),plk=()=>pm?lookOf(pm):LK.fegesine,ich=()=>({...lookOf(S.party[0]),w:null});
  // Läuft die Musik schon, richtet sich der erste Schritt nach ihrem Schlag
  let versatz=0;if(!muted&&AC&&AC.state==='running'&&MU&&MU.name==='festtanz'){const s=(AC.currentTime+T0-MU.t0)/schlag;versatz=(Math.ceil(s)-s)*schlag}
  const o=feBild(200,112,(x,R,t)=>{zeit=t-versatz;
    R(0,0,200,112,'#141a3c');for(let i=0;i<26;i++)R((i*47)%198,(i*19)%26,1,1,'#aab4f0');R(0,56,200,34,'#b8a27a');for(let j=0;j<5;j++)for(let i=0;i<13;i++)R(i*17+(j&1)*8-4,56+j*7,16,6,(i+j)%3?'#cdb88e':'#c2ab80');
    for(let i=0;i<18;i++){const a=i*11.5+4,b=52+(i%3);x.fillStyle='#241c3a';x.beginPath();x.arc(a,b-8+Math.abs(Math.sin(t*5+i))*-1.5,5,0,7);x.fill();R(a-6,b-4,12,9,'#241c3a')}
    for(let i=0;i<15;i++){const a=7+i*13.4,b=12+Math.sin(i/14*Math.PI*3)*4;R(a,b,3,4,(t*2+i|0)%5?FE_BUNT[i%5]:'#fffbe8');x.globalAlpha=.22;x.fillStyle=FE_BUNT[i%5];x.beginPath();x.arc(a+1,b+2,7,0,7);x.fill();x.globalAlpha=1}
    const s=(zeit/schlag)%1,hopp=-Math.abs(Math.sin(s*Math.PI))*3,rutsch=zeit-stolper<.4,k=letzte==='left'?-1:letzte==='right'?1:0,vor=letzte==='up'?-1:letzte==='down'?1:0,z=Math.max(0,1-(zeit-dreh)/.35),mitte=100+k*z*16,flip=Math.floor(zeit/schlag/2)%2;
    const fe=(lk,a,fl,p)=>{x.fillStyle='rgba(20,10,30,.3)';x.beginPath();x.ellipse(a+24,86,15,3,0,0,7);x.fill();fig({...lk,pose:p,fr:Math.floor(t*6)%2,sw:Math.floor(t*4)%2,eye:rutsch?'hurt':'open'},a,22+hopp+vor*z*4+(rutsch?3:0),2,{ctx:x,hd:1,flip:fl})};
    const pose=rutsch?'hurt':z>0?(letzte==='up'?'victory':'cast'):'idle';fe(ich(),mitte-46,!!flip,pose);fe({...plk(),w:null},mitte-2,!flip,pose==='hurt'?'idle':pose);
    // Laufband mit den Schritten
    R(0,91,200,21,'#1a1020');R(0,92,200,19,'#2c2250');const Z=34;R(Z-9,92,20,19,'#4a3a7a');R(Z-9,92,20,1,'#f0c850');R(Z-9,110,20,1,'#f0c850');
    for(const n of N){const a=Z+(n.t-zeit)*62;if(a<-12||a>206||n.r===2)continue;x.globalAlpha=n.r===-1?.25:1;for(const[u,v,w,h]of FE_PFEIL[n.a]){R(a-5+u-1,96+v-1,w+2,h+2,'#120a1c')}for(const[u,v,w,h]of FE_PFEIL[n.a])R(a-5+u,96+v,w,h,FE_FARBE[n.a]);x.globalAlpha=1;
      if(!n.r&&zeit>n.t+.24){n.r=-1;reihe=0;stolper=zeit;sag=gT('Daneben');sagT=zeit}}
    if(zeit-sagT<.6){x.font='800 11px Nunito,system-ui,sans-serif';x.textAlign='center';x.fillStyle='#1a1020';x.fillText(sag,169,45);x.fillStyle='#ffe9a8';x.fillText(sag,168,44)}
    if(zeit<T0-.2){x.font='800 20px Nunito,system-ui,sans-serif';x.textAlign='center';const c=Math.max(1,Math.ceil((T0-zeit)/schlag/1.4));x.fillStyle='#1a1020';x.fillText(c,102,42);x.fillStyle='#ffe07a';x.fillText(c,100,40)}
    feText(o,`${gT('Schritte')}: ${N.filter(n=>n.r===2).length}/${N.length}`+(reihe>4?`   ${gT('In Folge')}: ${reihe}`:''));
    if(zeit>schluss)fertig()},'tanz');
  const druck=a=>{const n=N.find(n=>!n.r&&Math.abs(n.t-zeit)<.24);if(!n)return;
    if(n.a!==a){n.r=-1;reihe=0;stolper=zeit;sag=gT('Autsch!');sagT=zeit;sfx('no');return}
    const d=Math.abs(n.t-zeit);n.r=2;reihe++;punkte+=d<.11?2:1.4;sag=gT(d<.11?'Genau!':'Gut');sagT=zeit;dreh=zeit;letzte=a;sfx('blip')};
  const aus=feHoeren(o,(a,e)=>{
    if(a==='tipp'){const r=o.d.getBoundingClientRect(),u=(e.clientX-r.left)/r.width-.5,v=(e.clientY-r.top)/r.height-.5;a=Math.abs(u)>Math.abs(v)?(u<0?'left':'right'):v<0?'up':'down'}
    if(FE_PFEIL[a])druck(a)});
  FE.spiel={N,zeit:()=>zeit};
  await eis;aus();FE.spiel=null;const q=punkte/summe;return{q,m:feStufe(q,FE_TANZ_STUFE)}}

/* ---------- 3 Nox und die Würste ---------- */
// Teller auf dem Platz; Nox rennt von einem zum nächsten und frisst. Wer neben ihm steht, hat ihn. Dreimal, dann gibt er auf.
const FE_TELLER=[[7,7],[19,7],[24,11],[17,15],[9,13],[3,11],[22,15],[4,15]],FE_FANG=3;
const feNoxAn=()=>!!(FE.nox&&FE.nox.S===S&&S.map==='lichterfest');
function feNoxStart(){FE.nox={S,x:3,y:8,fx:3,fy:8,t0:0,ms:1,weg:[],satt:new Set(),fang:0,ruhe:now+700,flucht:0};feNoxZiel()}
const feNoxFrei=(x,y)=>{const m=MAPS.lichterfest;return x>0&&y>0&&x<27&&y<m.rows.length&&!SOLID.has(tileAt(m,x,y))};
// Kürzester Weg um alle herum, die herumstehen
function feNoxWeg(zx,zy){const N=FE.nox,zu=new Set(ents().filter(e=>e.id!=='fenox'&&!/^feteller/.test(e.id)).map(e=>e.x+','+e.y));zu.add(S.x+','+S.y);
  const q=[[N.x,N.y,null]],da=new Set([N.x+','+N.y]);for(let i=0;i<q.length;i++){const p=q[i];if(Math.abs(p[0]-zx)+Math.abs(p[1]-zy)<=1&&(p[2]||p[0]===zx&&p[1]===zy||Math.abs(p[0]-zx)+Math.abs(p[1]-zy)===1)){const w=[];let c=p;while(c[2]){w.unshift([c[0],c[1]]);c=c[2]}return w}
    for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const X=p[0]+a,Y=p[1]+b,k=X+','+Y;if(da.has(k)||zu.has(k)||!feNoxFrei(X,Y)||FE_TELLER.some(t=>t[0]===X&&t[1]===Y))continue;da.add(k);q.push([X,Y,p])}}
  return null}
function feNoxZiel(){const N=FE.nox,l=FE_TELLER.map((t,i)=>[i,Math.abs(t[0]-S.x)+Math.abs(t[1]-S.y)+Math.random()*4]).filter(([i])=>!N.satt.has(i)).sort((a,b)=>b[1]-a[1]);
  for(const[i]of l.slice(0,N.flucht?2:4).sort(()=>N.flucht?0:Math.random()-.5).concat(l.slice(2))){const w=feNoxWeg(...FE_TELLER[i]);if(w){N.ziel=i;N.weg=w;return}}N.ziel=null;N.weg=[]}
const feWurstDa=()=>FE_TELLER.length-(FE.nox?FE.nox.satt.size:0);
function feNoxEnt(){const N=FE.nox,k=Math.min(1,(now-N.t0)/N.ms),e={x:N.x,y:N.y};if(k<1){e.wx=(N.fx-N.x)*T*(1-k);e.wy=(N.fy-N.y)*T*(1-k);e.geh={x:N.x-N.fx,y:N.y-N.fy}}return e}
function feNoxTick(){
  if(!feNoxAn()){if(FE.nox&&FE.nox.S!==S)FE.nox=null;return}if(mode!=='walk'||busy||stack.length||fade>.05)return;
  const N=FE.nox;if(N.aus)return;if(N.los){N.los=0;N.frei=now+1500;N.ruhe=now;N.flucht=1;feNoxZiel()}if(now-N.t0<N.ms)return;
  const kx=P.moving?P.tx:S.x,ky=P.moving?P.ty:S.y,nah=Math.abs(kx-N.x)+Math.abs(ky-N.y);
  if(nah<=1&&now>(N.frei||0)){N.fang++;sfx('ok');const fertig=N.fang>=FE_FANG;if(fertig)N.aus=1;N.los=1;run(()=>feNoxFang(fertig));return}
  if(now<N.ruhe)return;
  if(N.weg.length){const[x,y]=N.weg[0];if(x===kx&&y===ky||ents().some(e=>e.id!=='fenox'&&e.x===x&&e.y===y)){feNoxZiel();N.ruhe=now+120;return}
    N.weg.shift();Object.assign(N,{fx:N.x,fy:N.y,x,y,t0:now,ms:N.flucht?125:178});return}
  if(N.ziel!=null){N.satt.add(N.ziel);N.flucht=0;sfx('blip');toast(gT(has('wolf')?'Nox frisst eine Wurst!':'Krümel frisst eine Wurst!'));N.ruhe=now+1500;if(!feWurstDa()){N.aus=1;run(()=>feNoxFang(false,true));return}feNoxZiel()}
  else{N.ruhe=now+400;feNoxZiel()}}
{const alt=ortTick;ortTick=function(){alt();feNoxTick()}}
