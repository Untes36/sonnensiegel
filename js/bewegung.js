// Sunseal · Bewegung: fließende Haltungen im Kampf statt weniger fester Bilder, für alle Figuren
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (vor start.js).
// Drei Wege führen hierher, bwArt() wählt aus:
//   mensch  Kampffiguren aus helden.js malen aus Zahlen (Hand, Winkel der Waffe, Beine, Wind), siehe bwZiel
//   hund    Hunde und Wölfe ebenso (gbHundLauf in gegnerbilder.js), siehe bwHundZiel
//   zw      alles andere: Die Striche zweier fertiger Haltungen werden mitgeschrieben und Zwischenbilder daraus gemalt
// Alles ist gerundet, damit sich die Bilder wiederholen und nur einmal gemalt werden müssen.
const BW={an:1,zeit:0,bild:0};
const bwMix=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>bwMix(v,b[i],k)):a+(b-a)*k;
const bwGl=k=>k<=0?0:k>=1?1:k*k*(3-2*k);
const bwRund=(v,q)=>Math.round(Math.round(v/q)*q*100)/100;
// Uhr in festen Schritten: n Bilder je Runde von T ms
const bwUhr=(u,T,n)=>(Math.floor(u/T*n)%n)/n*T;
// Dauer des Übergangs in eine Haltung (ms, bei einfachem Tempo)
const BW_DAUER={idle:220,run:90,wind:170,strike:130,cast:200,hurt:60,guard:150,kneel:220,victory:220};
function bwArt(lk){return !lk?'':lk.dog&&!lk.mon&&!lk.wolf&&lk.art!=='ratte'?'hund':!lk.mon&&!lk.dog&&!lk.wolf&&!lk.child&&HELD.haar[heId(lk)]?'mensch':'zw'}

/* ---------- Helden und Menschen ---------- */
const BW_STAND=[[14,24,15,27,15,0],[9,24,7,27,5,0]];
// Waffen am langen Stiel stehen senkrecht, Klingen schräg nach vorn
const BW_STIEL=['stab','gabel','speer','krumm','stock'];
// Gemüt: Brann und schwere Rüstungen atmen langsam und tief, Serana ist unruhig
const BW_GEMUET={brann:[1960,1.15],cassian:[1760,.95],serana:[1400,.9],hasel:[1480,1.1],levin:[1720,.85],ivette:[1820,.9]};
function bwBein(c,A,p){const x=c+A*Math.cos(p),l=Math.max(0,Math.sin(p))*4.4;return[c<9?9.6:13,24,(x+c)/2+1.6-l*.9,27,x,l]}
// t: Zeit in dieser Haltung, u: laufende Uhr. h Hand, a Winkel der Waffe, dx/dy Oberkörper, lg Beine, z Fahrtwind, w Wehen, ph Welle im Umhang,
// o Schweif und Flügel (1 gehoben, -1 gesenkt)
function bwZiel(pose,t,u,lk){
  const T0_=BW_GEMUET[lk.pid]||[1680,1],TE=pose==='idle'?T0_[0]:pose==='run'?250:pose==='cast'?700:pose==='kneel'||pose==='victory'?900:pose==='guard'?1300:0;
  if(TE)u=bwUhr(u,TE,pose==='run'?12:pose==='idle'?28:14);else{t=Math.round(t/20)*20;u=t}
  const v=lk.w&&lk.w.t==='sense'?bwSense(pose,t,u):bwHaltung(pose,t,u,lk,T0_);
  if(lk.a&&lk.a.t==='robe'&&pose==='kneel')v.dy=2;
  return v}
function bwHaltung(pose,t,u,lk,ge){
  const s=(ms,v=0)=>Math.sin(u/ms*Math.PI*2-v),wt=lk.w&&lk.w.t,ruhe=lk.pid==='cassian'&&wt==='speer'?-114:BW_STIEL.includes(wt)?-90:-135;
  switch(pose){
    case'run':{const p=u/250*Math.PI*2;return{h:[4+1.4*Math.cos(p),18.6+.8*Math.sin(p*2)],a:-114+7*Math.sin(p),dx:-1,dy:Math.sin(p*2)>.2?-1:0,lg:[bwBein(10.6,7.2,p+Math.PI),bwBein(7.4,7.2,p)],z:2.2,w:.9*Math.sin(p),ph:p,o:0}}
    case'wind':return{h:[14.4,9.6],a:-32,dx:2,dy:1,lg:[[14,24,16.6,27,16.4,0],[10,24,9,27,7,0]],z:.5,w:-.8,ph:0,o:.8};
    // nach dem Hieb schwingt die Klinge aus und kommt etwas zurück
    case'strike':{const n=Math.max(0,Math.min(600,t-130)),f=Math.exp(-n/110)*Math.cos(n/48);return{h:[1.2,19.6+1.2*f],a:-198-13*f,dx:-3,dy:1,lg:[[14,24,17,27,18.4,0],[8,24,4.4,27,.6,0]],z:.9+1.3*Math.exp(-n/170),w:1.1*Math.cos(n/75)*Math.exp(-n/260),ph:Math.min(600,t)/300*6.28,o:0}}
    case'cast':return{h:[3,11.6+.8*s(700)],a:-100,dx:-1,dy:0,lg:[[14,24,15.6,27,16,0],[9,24,7,27,4.6,0]],z:1.1+.35*s(700),w:.8*s(350),ph:u/700*6.28,o:1};
    case'hurt':{const f=Math.exp(-t/130);return{h:[8+2*f,20],a:-160+10*f,dx:2+Math.round(f),dy:1,lg:[[14,24,16,27,17,0],[10,24,9.4,27,7,1.6*f]],z:-.35*f,w:-1.5*f,ph:Math.min(500,t)/500*6.28,o:-1}}
    case'guard':return{h:[5,16+.5*s(1300)],a:-90,dx:0,dy:1,lg:[[14,24,16,27,16.6,0],[9,24,6.6,27,4,0]],z:.3,w:.7*s(1300,1),ph:u/1300*6.28,o:0};
    case'victory':return{h:[4,5.6+.7*s(900)],a:-90,dx:0,dy:0,lg:BW_STAND,z:.7+.3*s(900),w:.9*s(900,.8),ph:u/900*6.28,o:1};
    case'kneel':return{h:[3,23.6+.8*s(900)],a:132,dx:0,dy:s(900)>0?5:4,lg:BW_STAND,z:.1,w:.6*s(900,1),ph:u/900*6.28,o:-1};
    // im Stand: Atmen, die Waffe folgt etwas später, der Umhang noch später
    default:{const[T,q]=ge;return{h:[3+.35*s(T,1.6),19.2+.95*q*s(T,.7)],a:ruhe+(ruhe===-90?1.8:3)*q*s(T,1.2),dx:0,dy:s(T)>.15?1:0,lg:BW_STAND,z:.3+.28*s(T,1.5),w:1.05*q*s(T,1.9),ph:u/T*6.28,o:0}}
  }
}
/* Die Sense: Kaela trägt sie im Rücken, holt mit dem ganzen Körper aus und mäht in einem Zug über den Kopf nach vorn.
   Winkel wie in sense.js (SE_POSE, SE_SCHWUNG); über -48 Grad liegt sie hinter dem Körper. */
function bwSense(pose,t,u){
  const s=(ms,v=0)=>Math.sin(u/ms*Math.PI*2-v);
  switch(pose){
    case'run':{const p=u/250*Math.PI*2;return{h:[5+.8*Math.cos(p),20+.7*Math.sin(p*2)],a:27+5*Math.sin(p-.6),dx:-1,dy:Math.sin(p*2)>.2?-1:0,lg:[bwBein(10.6,7.2,p+Math.PI),bwBein(7.4,7.2,p)],z:2.3,w:1.1*Math.sin(p),ph:p,o:0}}
    // weit nach hinten aufgedreht, das Blatt zieht noch etwas nach
    case'wind':{const n=Math.max(0,t-170),f=1-Math.exp(-n/120);return{h:[13.4,14.6],a:-6+9*f,dx:3,dy:1+Math.round(f*.8),lg:[[14,24,17,27,17.4,0],[10,24,9.6,27,8,0]],z:.2,w:-1.5-.4*f,ph:0,o:.8}}
    // nach dem Schnitt trägt die Wucht das Blatt weiter, Haar und Rock schwingen herum
    case'strike':{const n=Math.max(0,Math.min(700,t-190)),f=Math.exp(-n/130)*Math.cos(n/62);return{h:[2.6-.8*f,20.6+.8*f],a:-206-15*f,dx:-3,dy:1+(f>.5?1:0),lg:[[14,24,17.4,27,19.2,0],[8,24,3.8,27,-.4,0]],z:.7+1.9*Math.exp(-n/200),w:1.7*Math.cos(n/95)*Math.exp(-n/300),ph:Math.min(700,t)/350*6.28,o:0}}
    case'cast':return{h:[3,11+.8*s(700)],a:-92+2.5*s(700,.8),dx:-1,dy:0,lg:[[14,24,15.6,27,16,0],[9,24,7,27,4.6,0]],z:1.2+.4*s(700),w:1*s(350),ph:u/700*6.28,o:1};
    case'hurt':{const f=Math.exp(-t/130);return{h:[7,21-f],a:-24+12*f,dx:2+Math.round(f),dy:1,lg:[[14,24,16,27,17,0],[10,24,9.4,27,7,1.6*f]],z:-.4*f,w:-1.7*f,ph:Math.min(500,t)/500*6.28,o:-1}}
    case'guard':return{h:[5,16+.5*s(1300)],a:-126+1.5*s(1300,.8),dx:0,dy:1,lg:[[14,24,16,27,16.6,0],[9,24,6.6,27,4,0]],z:.3,w:.8*s(1300,1),ph:u/1300*6.28,o:0};
    case'victory':return{h:[4,6+.7*s(900)],a:-72+3*s(900,.7),dx:0,dy:0,lg:BW_STAND,z:.7+.3*s(900),w:1*s(900,.8),ph:u/900*6.28,o:1};
    case'kneel':return{h:[2,21+.7*s(900)],a:-94,dx:0,dy:s(900)>0?5:4,lg:BW_STAND,z:.1,w:.7*s(900,1),ph:u/900*6.28,o:-1};
    default:{const T=1680;return{h:[7+.3*s(T,1.4),20+.8*s(T,.7)],a:-24+2.6*s(T,1.3),dx:0,dy:s(T)>.15?1:0,lg:BW_STAND,z:.35+.32*s(T,1.5),w:1.25*s(T,1.9),ph:u/T*6.28,o:0}}
  }
}
// Weg der Hände beim Mähen, abgelesen am Winkel
const BW_MAHD=[[10,13.4,14.6],[-34,12.6,9.4],[-66,8.4,6],[-100,4,7],[-128,1.4,10.4],[-160,0,14.6],[-190,.8,18.4],[-221,2.6,21]];
function bwMahd(a){const l=BW_MAHD;if(a>=l[0][0])return l[0].slice(1);for(let i=1;i<l.length;i++)if(a>=l[i][0]){const k=(l[i-1][0]-a)/(l[i-1][0]-l[i][0]);return[l[i-1][1]+(l[i][1]-l[i-1][1])*k,l[i-1][2]+(l[i][2]-l[i-1][2])*k]}return l[l.length-1].slice(1)}
// Übergang: k 0..1. Der Hieb zieht die Klinge über den Kopf nach vorn
function bwUeber(a,b,k,hieb,lk){
  const m={};for(const q of['h','lg','dx','dy','z','w','o'])m[q]=bwMix(a[q],b[q],k);m.ph=b.ph;if(a.k||b.k)m.k=bwMix(a.k||[0,0],b.k||[0,0],k);if(b.at)m.at=1;if(b.s)m.s=a.s?bwMix(a.s,b.s,k):b.s;
  let d=b.a-a.a;const se=lk.w&&lk.w.t==='sense';
  if(se);else if(hieb){while(d>0)d-=360}else d=((d%360)+540)%360-180;
  m.a=a.a+d*k;
  // die Sense dreht nie unten herum: Hin- und Rückweg führen über den Kopf
  if(se&&Math.abs(d)>95){const p=bwMahd(m.a),q=Math.min(1,Math.sin(k*Math.PI)*1.6);m.h=bwMix(m.h,p,q);if(hieb)m.w=bwMix(m.w,-1.6,Math.sin(k*Math.PI)*.8)}
  else if(hieb){const u=1-k;m.h=[u*u*a.h[0]+2*u*k*3.6+k*k*b.h[0],u*u*a.h[1]+2*u*k*-1+k*k*b.h[1]]}
  return m}
const bwStufe=(v,se)=>{let a=v.a;while(a>180)a-=360;while(a<=-180)a+=360;
  return{h:v.h.map(q=>bwRund(q,.5)),a:bwRund(a,3),dx:Math.round(v.dx),dy:Math.round(v.dy),z:bwRund(v.z,.2),w:bwRund(v.w,.3),o:bwRund(v.o,.25),lg:v.lg.map(l=>l.map(q=>bwRund(q,.5))),ph:(Math.round(v.ph/(Math.PI/6))%12+12)%12,...(se&&v.a>-48?{hinten:1}:{}),...(v.k&&(Math.round(v.k[0])||Math.round(v.k[1]))?{k:v.k.map(q=>Math.round(q)||0)}:{}),...(v.at?{at:1}:{}),...(v.s?{s:[bwRund(v.s[0],.5),bwRund(v.s[1],.5),bwRund(v.s[2],4),bwRund(v.s[3],.1)]}:{})}};
// Zustand je Figur: letzte Haltung, von wo überblendet wird
function bwTakt(m,pose,ziel,ueber,lk){
  const f=spdF();let s=m.bwS;
  if(!s||s.ziel!==ziel||now-s.zu>300||now<s.zu)s=m.bwS={pose,t0:now-9999,von:null,ziel,ph:s?s.ph:Math.random()*4000};
  if(s.pose!==pose){s.vor=s.pose;s.von=s.ist;s.pose=pose;s.t0=now}
  const t=(now-s.t0)/f,D=pose==='strike'&&lk&&lk.w&&lk.w.t==='sense'?190:BW_DAUER[pose]||160,b=ziel(pose,t,now/f+s.ph,lk);let k=s.von?Math.min(1,Math.round(t/D*12)/12):1;
  s.zu=now;s.ist=k>=1?b:ueber(s.von,b,pose==='strike'?1-(1-k)**2:bwGl(k),pose==='strike'&&s.vor==='wind',lk);return s.ist}
const bwDabei=m=>!!(BW.an&&m&&!m.wm);
function bwFigur(m,lk){
  const art=bwArt(lk);
  if(art==='hund')return bwHund(m,lk);
  if(art==='zw')return bwZw(m,lk);
  const{wa,...o}=lk;if(o.wolfX&&o.wolfX.wag!=null)o.wolfX={...o.wolfX,wag:0};if(o.vampX)o.vampX={fl:0};return{...o,bw:bwStufe(bwTakt(m,lk.pose,bwZiel,bwUeber,lk),lk.w&&lk.w.t==='sense'),fr:0,sw:0}}
function bwHeld(m,lk){if(!bwDabei(m)||lk.pose==='ko'){m.bwS=null;return lk}return bwFigur(m,lk)}

/* ---------- Hunde und Wölfe ---------- */
// v/h Beine [weit, hoch] nah und fern, fy/ry Schultern und Kruppe, hx/hy Kopf, ta Rute im Wind, q Rute wedelt, ma Maul offen
function bwHundZiel(pose,t,u){
  const s=(ms,v=0)=>Math.sin(u/ms*Math.PI*2-v),nul=[0,0];
  switch(pose){
    case'run':{const p=bwUhr(u,300,14)/300*Math.PI*2,b=(A,v)=>[A*Math.cos(p+v),Math.max(0,Math.sin(p+v))*5];
      return{v1:b(9,0),v2:b(9,-.7),h1:b(8,2.5),h2:b(8,1.8),fy:-2.6*Math.sin(p+.5),ry:2.4*Math.sin(p+.5),hx:2+1.4*Math.cos(p),hy:-1.6*Math.sin(p+.1),ta:1,q:1.6*Math.sin(p),ma:.2}}
    case'wind':return{v1:[4,0],v2:[6,0],h1:[-3,0],h2:[-1,0],fy:4.6,ry:-.5,hx:-4,hy:1.6,ta:.35,q:-1.4,ma:.1};
    case'strike':{const f=Math.exp(-Math.max(0,t-90)/150);return{v1:[8+3*f,6*f],v2:[11+2*f,8*f],h1:[-6*f,0],h2:[-3-4*f,0],fy:-3.4*f,ry:1.6*f,hx:4+4*f,hy:2+1.5*f,ta:.5+.4*f,q:2*f,ma:t<170?1:0}}
    case'cast':return{v1:nul,v2:nul,h1:nul,h2:nul,fy:-1,ry:.6,hx:-1,hy:-5+.6*s(500),ta:.1,q:s(500),ma:1};
    case'hurt':{const f=Math.exp(-t/160);return{v1:[-3*f,2*f],v2:[-1,0],h1:[-4*f,0],h2:[-2,0],fy:-1.6*f,ry:2.4,hx:-3-3*f,hy:3-5*f,ta:-.2,q:-2,ma:f>.35?1:0}}
    default:{const T=1500;u=bwUhr(u,T,30);return{v1:nul,v2:nul,h1:nul,h2:nul,fy:.9*s(T),ry:.5*s(T,.6),hx:.8*s(T,2),hy:1.1*s(T,.9),ta:0,q:1.9*s(T/2),ma:0}}
  }
}
const bwHundUeber=(a,b,k)=>{const m={};for(const q in b)m[q]=bwMix(a[q],b[q],k);return m};
function bwHund(e,lk){
  const v=bwTakt(e,lk.pose,bwHundZiel,bwHundUeber,lk),r={};for(const q in v)r[q]=q==='ma'?(v.ma>.5?1:0):Array.isArray(v[q])?v[q].map(n=>bwRund(n,1)):bwRund(v[q],q==='ta'?.2:.5);
  return{...lk,bw:r,fr:0,sw:0}}
const bwGegnerDabei=e=>!!(BW.an&&e.lk);
const bwGegner=(e,lk)=>BW.an?bwFigur(e,lk):lk;
// Ganze Figuren kippen nicht mehr als Bild: Neigung steckt schon in der Haltung. Würfe und Stürze drehen weiter das Bild
const bwKipp=(da,rot)=>da&&Math.abs(rot||0)<.45?0:rot;

/* ---------- Zwischenbilder ----------
   Die Maler aus gegnerbilder.js, waechterbilder.js und anderen kennen nur feste Haltungen. Statt zu malen, schreiben die Pinsel
   hier mit, was sie tun würden. Gleiche Striche zweier Haltungen werden gepaart und ihre Lage gemischt; was nur eine Haltung hat,
   wechselt auf halbem Weg. Zuletzt biegt bwBiege die Figur: Atmen, Ausholen, Vorschnellen. */
let BW_SCHREIB=0;
const BW_PUNKTE={p:[0],ln:[0,2],k:[0],g:[0,2],faerbe:[0],glut:[0],P:[0],Auf:[0],R:[0],Ln:[0,2],T:[0,2,4],E:[0]},BW_LISTE={kette:1,v:1,s:1};
function bwBuch(namen,mach,s){
  const ops=[];let o=[0,0];const M={s};
  for(const n of namen)M[n]=(...a)=>{ops.push({m:n,a,o})};
  if(namen!==BW_GF)M.ruck=(a,b)=>{o=[a||0,b||0]};
  return{M,ops,mach}}
const BW_GB=['p','ln','k','g','kette','v','faerbe','glut'],BW_HE=['schutz','p','ln','k','s','v'],BW_GF=['P','R','Ln','T','E','Auf'];
{const alt=gbMal;gbMal=function(...c){if(!BW_SCHREIB)return alt(...c);
  const{M,ops}=bwBuch(BW_GB,0,c[0]==null?1:c[0]);M.aus=L=>{L.push({ops,art:'gb',c,mx:40,by:60});return L};return M}}
{const alt=heBlatt;heBlatt=function(L,ux=0,uy=0){if(!BW_SCHREIB)return alt(L,ux,uy);
  let B_=bwBuch(BW_HE);const M=B_.M;let ops=B_.ops;M.ruck(ux,uy);
  M.leeren=()=>{if(ops.length)L.push({ops:ops.splice(0),art:'he',mx:12,by:32})};return M}}
{const alt=gfRaster;gfRaster=function(w,h,oben=0){if(!BW_SCHREIB)return alt(w,h,oben);
  const{M,ops}=bwBuch(BW_GF);M.w=w;M.h=h;M.out=(L,ox,oy)=>{L.push({ops,art:'gf',c:[w,h,oben],ox,oy,mx:12-ox,by:32-oy});return L};return M}}
const bwFarbe=a=>typeof a==='string'?a:Array.isArray(a)&&typeof a[0]==='string'?a[0]+a[3]:'';
const bwKenn=e=>e.kn||(e.kn=e.ops?e.art:Array.isArray(e)?e[2]+','+e[3]+e[4]:e.m+e.a.map(bwFarbe).join('')+(Array.isArray(e.a[0])?e.a[0].length:''));
// längste gemeinsame Folge: liefert Paare [a oder null, b oder null] in Malreihenfolge
function bwPaare(A,B){
  const r=[];let i=0,n=A.length,m=B.length;while(i<n&&i<m&&bwKenn(A[i])===bwKenn(B[i])){r.push([A[i],B[i]]);i++}
  const ende=[];while(n>i&&m>i&&bwKenn(A[n-1])===bwKenn(B[m-1])){n--;m--;ende.push([A[n],B[m]])}
  const a=A.slice(i,n),b=B.slice(i,m),N=a.length,Q=b.length;
  if(N&&Q&&N*Q<4e6){const W_=Q+1,t=new Uint16Array((N+1)*W_),ka=a.map(bwKenn),kb=b.map(bwKenn);
    for(let x=N-1;x>=0;x--)for(let y=Q-1;y>=0;y--)t[x*W_+y]=ka[x]===kb[y]?t[(x+1)*W_+y+1]+1:Math.max(t[(x+1)*W_+y],t[x*W_+y+1]);
    let x=0,y=0;while(x<N&&y<Q){if(ka[x]===kb[y])r.push([a[x++],b[y++]]);else if(t[(x+1)*W_+y]>=t[x*W_+y+1])r.push([a[x++],null]);else r.push([null,b[y++]])}
    while(x<N)r.push([a[x++],null]);while(y<Q)r.push([null,b[y++]])}
  else{for(const e of a)r.push([e,null]);for(const e of b)r.push([null,e])}
  return r.concat(ende.reverse())}
function bwWert(a,b,k){return typeof a==='number'&&typeof b==='number'?a+(b-a)*k:Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&typeof a[0]!=='string'?a.map((v,i)=>bwWert(v,b[i],k)):k<.5?a:b}
function bwMischen(A,B,k){
  if(k<=0)return A;if(k>=1)return B;const r=[];
  for(const[a,b]of bwPaare(A,B)){
    if(!a||!b){const e=k<.5?a:b;if(e)r.push(e);continue}
    if(a.ops)r.push({...b,ops:bwMischen(a.ops,b.ops,k)});
    else if(Array.isArray(a)){const n=[...b];n[0]=a[0]+(b[0]-a[0])*k;n[1]=a[1]+(b[1]-a[1])*k;r.push(n)}
    else r.push({m:a.m,a:bwWert(a.a,b.a,k),o:bwWert(a.o,b.o,k),kn:b.kn})}
  return r}
// n Neigung nach vorn, h Streckung; die Füße bleiben stehen
function bwBiege(zw,mx,by,vor){const n=(zw.n||0)*vor,h=zw.h||0;if(!n&&!h)return null;
  return(x,y)=>{const u=by-y;if(u<=0)return[x,y];return[mx+(x-mx)*(1-h*.5)+n*u*(u/(u+14)),by-u*(1+h)]}}
function bwMale(L,zw,vor){
  const P=[];
  for(const e of L){const bi=bwBiege(zw,e.ops?e.mx:12,e.ops?e.by:32,vor);
    if(!e.ops){const[x,y]=bi?bi(e[0]+e[2]/2,e[1]+e[3]/2):[e[0]+e[2]/2,e[1]+e[3]/2];const n=[...e];n[0]=Math.round(x-e[2]/2);n[1]=Math.round(y-e[3]/2);P.push(n);continue}
    const M=e.art==='gb'?gbMal(...e.c):e.art==='he'?heBlatt(P):gfRaster(...e.c);
    for(const{m,a,o}of e.ops){let b=a;
      if(bi){const u=(q,i)=>{const[x,y]=bi(q[i]+o[0],q[i+1]+o[1]);q[i]=x-o[0];q[i+1]=y-o[1]};
        if(BW_LISTE[m]){b=[a[0].map(p=>{const q=[...p];u(q,0);return q}),...a.slice(1)]}
        else if(BW_PUNKTE[m]){b=[...a];for(const i of BW_PUNKTE[m])u(b,i)}}
      if(M.ruck)M.ruck(o[0],o[1]);M[m](...b)}
    if(e.art==='gb')M.aus(P);else if(e.art==='he')M.leeren();else M.out(P,e.ox,e.oy)}
  return P}
// Welche Taktgeber ändern bei dieser Figur im Stand etwas? 1 = sw, 2 = fr
const BW_TAKTE=new Map();
function bwTakte(o){const k=JSON.stringify([o.mon,o.pid,o.art,o.nf,o.body,o.wolf]);let r=BW_TAKTE.get(k);
  if(r==null){const b=(fr,sw)=>JSON.stringify(bwMit({...o,pose:'idle',eye:'open',fr,sw}));const n=b(0,0);r=(b(0,1)!==n?1:0)+(b(1,0)!==n?2:0);BW_TAKTE.set(k,r)}return r}
let bwMalerAlt=null;
function bwMit(o){const{zw,...r}=o;BW_SCHREIB=1;try{return bwMalerAlt(r)}finally{BW_SCHREIB=0}}
{const alt=hdMake;bwMalerAlt=alt;hdMake=function(o){
  const zw=o.zw;if(!zw)return alt(o);
  const ecke=(pose,s,f,eye)=>{const e=(fr,sw)=>bwMit({...o,pose,eye,fr,sw}),q=fr=>s<=0?e(fr,0):s>=1?e(fr,1):bwMischen(e(fr,0),e(fr,1),s);return f<=0?q(0):f>=1?q(1):bwMischen(q(0),q(1),f)};
  let L=ecke(o.pose||'idle',zw.s,zw.f,o.eye);if(zw.v)L=bwMischen(ecke(zw.v,zw.s,zw.f,'open'),L,zw.k);
  // Helden und Nox schauen nach links, Gegner nach rechts
  const P=bwMale(L,zw,o.wolf||!o.dog?-1:1);return P}}
// s, f: Lage zwischen den beiden Bildern von sw und fr; n, h: Biegung
function bwZwZiel(pose,t,u,lk){
  const w=(T,v=0)=>Math.sin(u/T*Math.PI*2-v),hub=(T,v=0)=>(1-Math.cos(u/T*Math.PI*2-v))/2;
  switch(pose){
    case'run':u=bwUhr(u,320,8);return{s:0,f:hub(320),n:.08+.02*w(320),h:.02*w(160)};
    case'wind':{const f=1-Math.exp(-Math.min(500,t)/200);return{s:0,f:0,n:-.1-.03*f,h:-.05-.02*f}}
    case'strike':{const n=Math.max(0,Math.min(600,Math.round((t-110)/25)*25)),f=Math.exp(-n/120)*Math.cos(n/70);return{s:0,f:0,n:.06+.12*f,h:.05*f}}
    case'hurt':{const f=Math.exp(-Math.min(700,Math.round(t/25)*25)/150);return{s:0,f:0,n:-.03-.13*f,h:-.05*f}}
    case'cast':u=bwUhr(u,900,16);return{s:hub(900),f:hub(300),n:-.02+.015*w(900),h:.04+.02*w(900,.5)};
    default:{const fr=bwTakte(lk)&2;u=bwUhr(u,1920,fr?24:16);return{s:hub(1920),f:fr?hub(480):0,n:.014*w(1920,1.2),h:.018*w(1920)}}
  }
}
const bwZwUeber=(a,b,k)=>({s:bwMix(a.s,b.s,k),f:bwMix(a.f,b.f,k),n:bwMix(a.n,b.n,k),h:bwMix(a.h,b.h,k)});
function bwZw(m,lk){
  const v=bwTakt(m,lk.pose,bwZwZiel,bwZwUeber,lk),s=m.bwS,D=BW_DAUER[lk.pose]||160,k=s.von?Math.min(1,Math.round((now-s.t0)/spdF()/D*4)/4):1;
  // ausholen und stehen zeichnen viele Maler gleich: dann genügt die Biegung
  const{wa,...o}=lk;return{...o,fr:0,sw:0,zw:{s:bwRund(v.s,.2),f:bwRund(v.f,.25),n:bwRund(v.n,.02),h:bwRund(v.h,.02),...(k<1&&s.vor&&s.vor!==lk.pose?{v:s.vor==='ko'?'idle':s.vor,k:bwRund(k,.05)}:{})}}}

/* ---------- Fertige Bilder ----------
   Jedes Zwischenbild wird einmal gemalt und dann eingesetzt, auch die Schattengestalten unter dem Siegel mit ihrer Aura.
   Gemalt wird Punkt für Punkt in einen Speicher (viel schneller als fillRect); die Regeln entsprechen fig() in figuren.js. */
const BW_BILD=new WeakMap(),BW_WAHR={},BW_ZAHL=new Map();
const bwZahl=c=>{let v=BW_ZAHL.get(c);if(v==null){if(c[0]!=='#'){const z=document.createElement('canvas').getContext('2d');z.fillStyle=c;c=z.fillStyle}const n=parseInt(c.slice(1,7),16);v=(0xff000000|(n&255)<<16|n&0xff00|n>>16)>>>0;BW_ZAHL.set(c,v)}return v};
function bwLeinwand(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function bwPixel(o,P,opt){
  const sh=!!opt.shadow,ti=opt.tint,hr=sh&&!o.dog?(o.child?[[9,4,2,4],[14,4,2,4],[8,3,1,1],[16,3,1,1]]:[[8,-6,2,4],[15,-6,2,4],[7,-7,1,1],[17,-7,1,1]]).map(h=>[h[0]+(P.ho?P.ho[0]:0),h[1]+(P.ho?P.ho[1]:0),h[2],h[3]]):[];
  let x0=0,y0=0,x1=24,y1=32;for(const L of[P,hr])for(const p of L){if(p[0]<x0)x0=p[0];if(p[1]<y0)y0=p[1];if(p[0]+p[2]>x1)x1=p[0]+p[2];if(p[1]+p[3]>y1)y1=p[1]+p[3]}
  x0=Math.floor(x0)-3;y0=Math.floor(y0)-3;x1=Math.ceil(x1)+3;y1=Math.ceil(y1)+3;const w=x1-x0,h=y1-y0,D=new ImageData(w,h),U=new Uint32Array(D.data.buffer),fl=opt.flip;
  const R=(px,py,pw,ph,v)=>{let a=Math.round(px)-x0,b=Math.round(py)-y0;if(fl)a=w-a-pw;for(let y=Math.max(0,b);y<b+ph&&y<h;y++)U.fill(v,y*w+Math.max(0,a),y*w+Math.min(w,Math.max(0,a+pw)))};
  // durchscheinend darüber
  const S_=(px,py,pw,ph,r,g_,b_,k)=>{let a=Math.round(px)-x0;const b=Math.round(py)-y0,d=D.data;if(fl)a=w-a-pw;for(let y=b;y<b+ph;y++)for(let x=a;x<a+pw;x++){if(x<0||y<0||x>=w||y>=h)continue;const i=(y*w+x)*4,q=d[i+3]/255,n=k+q*(1-k);if(!n)continue;d[i]=(r*k+d[i]*q*(1-k))/n;d[i+1]=(g_*k+d[i+1]*q*(1-k))/n;d[i+2]=(b_*k+d[i+2]*q*(1-k))/n;d[i+3]=n*255}};
  const dunkel=bwZahl('#07020d'),grau=bwZahl('#1a1020'),oc=c=>sh?dunkel:c[0]==='#'?bwZahl(adj(c,.34)):grau;
  for(const p of P){if(p[5]===2)continue;const v=oc(p[4]);R(p[0]-1,p[1],p[2]+2,p[3],v);R(p[0],p[1]-1,p[2],p[3]+2,v)}
  for(const q of hr){R(q[0]-1,q[1],q[2]+2,q[3],dunkel);R(q[0],q[1]-1,q[2],q[3]+2,dunkel)}
  const T=ti&&bwZahl(ti),se=o.seal&&o.pid!=='kaela';
  for(const[x,y,pw,ph,c,s]of P){
    if(c==='EYE'){R(x,y,pw,ph,bwZahl(sh?'#ff3a5c':se?o.wd?wdPupille(o,'#8a5208'):'#8a5208':'#1c1424'));continue}
    if(c==='SEAL'){R(x,y,pw,ph,T||bwZahl('#e8a820'));R(x+(pw>2?1:0),y+(ph>2?1:0),1,1,T||bwZahl('#fff6c0'));if(o.wd&&!T)wdKerben(o,[x,y,pw,ph],(a,b,w,h,c)=>R(a,b,w,h,bwZahl(c)));continue}
    if(c==='HL'){R(x,y,pw,ph,bwZahl(sh?'#ffd0dc':'#ffffff'));continue}
    if(c==='IRI'){R(x,y,pw,ph,bwZahl(sh?'#ff3a5c':wdIris(o)));continue}
    R(x,y,pw,ph,T||bwZahl(sh?shade(c):c));
    if(s&&!T&&pw>1&&ph>1){R(x,y,1,ph,bwZahl(sh?'#6c3399':adj(c,1.16)));R(x,y,pw,1,bwZahl(sh?'#5a2a84':adj(c,1.1)));const d=bwZahl(sh?SH[0]:adj(c,.74));R(x+pw-1,y,1,ph,d);R(x,y+ph-1,pw,1,d)}}
  if(sh){for(const q of hr)R(...q,T||bwZahl('#5b2a80'));for(const p of P)if(p[4]==='EYE'){S_(p[0]-1,p[1],p[2]+2,p[3],255,58,92,.35);S_(p[0]-2,p[1]-1,p[2]+4,p[3]+2,255,58,92,.18)}}
  const c=bwLeinwand(w,h);c.getContext('2d').putImageData(D,0,0);return{c,x:fl?24-x1:x0,y:y0}}
{const alt=fig;fig=function(o,x,y,s,opt={}){
  if(!opt.hd||!(o.bw||o.zw)||opt.nurPuls)return alt(o,x,y,s,opt);
  // Bosse, hinter deren Schattengestalt Menschen stecken (o.wahr): die wahren Menschen bewegen sich wie alle anderen
  // und schauen wie sie zur Gruppe (Menschen sind nach links gemalt, Ungeheuer nach rechts)
  if(o.eigen){if(!opt.shadow){[x,y,s]=zgMenschPlatz(o,x,y,s);const n=o.wahr.length;o.wahr.forEach((k,i)=>{const l=LK[k],m=BW_WAHR[k]||(BW_WAHR[k]={});fig(bwFigur(m,{...l,pose:o.pose,eye:o.eye}),Math.round(x+(n>1?(i-.5)*20*s:0)),Math.round(y),s,{...opt,flip:!opt.flip})});return}opt={...opt,shadow:false}}
  const P=hdBuild(o),sh=!!opt.shadow,key=(opt.flip?'f':'')+(sh?'d':'')+(opt.tint||'');let m=BW_BILD.get(P);if(!m)BW_BILD.set(P,m={});
  let b=m[key];if(!b){const T_=performance.now();b=m[key]=bwPixel(o,P,opt);
    if(sh&&!opt.tint&&!o.child){const a=b.a=bwLeinwand(b.c.width,b.c.height),z=a.getContext('2d');for(const[i,j]of[[-2,0],[2,0],[0,-2],[0,2],[-1,-1],[1,-1],[-1,1],[1,1]])z.drawImage(b.c,i,j);z.globalCompositeOperation='source-in';z.fillStyle='#b050ff';z.fillRect(0,0,a.width,a.height)}
    BW.zeit+=performance.now()-T_}
  const z=opt.ctx||g,a0=opt.alpha!=null?opt.alpha:1,X=Math.round(x+b.x*s),Y=Math.round(y+b.y*s),setz=c=>z.drawImage(c,X,Y,c.width*s,c.height*s);z.save();z.imageSmoothingEnabled=false;
  if(b.a&&!opt.noAura){z.globalAlpha=a0*(.2+.09*Math.sin(now/240+x*.07));setz(b.a)}
  z.globalAlpha=a0;setz(b.c);z.restore();
  if(!opt.tint&&!sh&&!opt.still&&(o.seal||[o.w,o.a,o.h].some(v=>v&&v.glow)))alt(o,x,y,s,{...opt,nurPuls:1})}}
// Malzeit mitschreiben. Ist sie für dieses Bild verbraucht, behält eine Figur kurz ihr letztes Bild: Auf schwachen Geräten
// werden die Bewegungen etwas gröber, aber der Kampf stockt nicht. Wer gewartet hat, kommt als Nächster dran.
{const alt=hdBuild;hdBuild=function(o){const T_=performance.now(),r=alt(o);BW.zeit+=performance.now()-T_;return r}}
{const alt=liLesen;liLesen=function(...a){const T_=performance.now(),r=alt(...a);BW.zeit+=performance.now()-T_;return r}}
{const alt=bwFigur;bwFigur=function(m,lk){
  if(BW.bild!==now){BW.bild=now;BW.zeit=0}
  const l=alt(m,lk),da=HDC.has(JSON.stringify(l));
  if(!da&&m.bwL&&BW.zeit>(m.bwW>1?14:5)&&(m.bwW||0)<8){m.bwW=(m.bwW||0)+1;return m.bwL}
  m.bwW=0;return m.bwL=l}}

/* ---------- Größe der Gegner ----------
   Gewöhnliche Gegner stehen kräftiger im Bild als die Gruppe. Die Füße bleiben, wo sie waren. */
const BW_GROSS=1.4;
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(e.s!==1||!e.lk||e.lk.mon==='reiter')return e;
  // breit gemalte Tiere wachsen weniger
  const k=gbKasten(e.lk),f=Math.round(Math.max(1,Math.min(BW_GROSS,54/k.h,66/k.w))*20)/20;
  e.s=f;e.x-=Math.round(12*(f-1));e.y-=Math.round(32*(f-1));
  // mehrere rücken etwas auseinander
  e.x+=({3:[-8,8,-6],4:[-6,4,-4,6]}[n]||[])[i]||0;e.x+=Math.max(0,Math.round(4-(e.x+k.x*f)));
  // Angreifer bleiben vor breiten Tieren stehen statt in ihnen
  if(!e.breit)e.breit=Math.round(Math.max(0,k.x+k.w-26)*f*.75);return e}}
// Bosse in Menschengröße mit Begleitern stehen auf denselben Plätzen wie gewöhnliche Gegner: [Mitte, Füße]
const BW_PLATZ={2:[[68,104],[114,142]],3:[[54,100],[112,122],[62,150]],4:[[42,96],[108,110],[48,140],[114,152]]};
// Niemand steht mit den Füßen unter dem Fenster oder über dem Boden, der in den Bildern bei etwa 82 bis 90 beginnt
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n),p=(BW_PLATZ[n]||[])[i];
  if(p&&e.d.boss&&!e.d.big&&e.s<=1.5&&!(e.lk&&e.lk.mon==='reiter')){e.x=Math.round(p[0]-12*e.s);e.y=Math.round(p[1]-32*e.s)}
  if(e.s<2||n>1)e.y=Math.min(e.y,Math.round(166-32*e.s));e.y=Math.max(e.y,Math.round(94-32*e.s));return e}}
{const alt=helferPlatz;helferPlatz=function(e){const h=e.helfer;alt(e);if(e.helfer!==h&&e.s<2){e.x-=Math.round(12*(e.s-1));e.y-=Math.round(32*(e.s-1))}return e}}
