// Sunseal · Bewegung: fließende Haltungen im Kampf statt weniger fester Bilder (Probe: Kael mit Schwert und die Hunde und Wölfe)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (vor start.js).
// helden.js und gegnerbilder.js malen aus Zahlen (Hand, Winkel der Waffe, Beine, Wind). Hier werden diese Zahlen
// für jeden Augenblick berechnet und beim Wechsel der Haltung weich überblendet. Alles ist gerundet,
// damit sich die Bilder wiederholen und nur einmal gemalt werden müssen.
const BW={an:1};
const bwMix=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>bwMix(v,b[i],k)):a+(b-a)*k;
const bwGl=k=>k<=0?0:k>=1?1:k*k*(3-2*k);
const bwRund=(v,q)=>Math.round(Math.round(v/q)*q*100)/100;
// Dauer des Übergangs in eine Haltung (ms, bei einfachem Tempo)
const BW_DAUER={idle:220,run:90,wind:150,strike:130,cast:200,hurt:60,guard:150,kneel:220,victory:220};

/* ---------- Helden ---------- */
const BW_STAND=[[14,24,15,27,15,0],[9,24,7,27,5,0]];
function bwBein(c,A,p){const x=c+A*Math.cos(p),l=Math.max(0,Math.sin(p))*4.4;return[c<9?9.6:13,24,(x+c)/2+1.6-l*.9,27,x,l]}
// t: Zeit in dieser Haltung, u: laufende Uhr. h Hand, a Winkel der Waffe, dx/dy Oberkörper, lg Beine, z Fahrtwind, w Wehen, ph Welle im Umhang
function bwZiel(pose,t,u){
  const s=(ms,v=0)=>Math.sin(u/ms*Math.PI*2-v);
  switch(pose){
    case'run':{const p=u/250*Math.PI*2;return{h:[4+1.4*Math.cos(p),18.6+.8*Math.sin(p*2)],a:-114+7*Math.sin(p),dx:-1,dy:Math.sin(p*2)>.2?-1:0,lg:[bwBein(10.6,7.2,p+Math.PI),bwBein(7.4,7.2,p)],z:2.2,w:.9*Math.sin(p),ph:p}}
    case'wind':return{h:[14.4,9.6],a:-32,dx:2,dy:1,lg:[[14,24,16.6,27,16.4,0],[10,24,9,27,7,0]],z:.5,w:-.8,ph:u/500*6.28};
    // nach dem Hieb schwingt die Klinge aus und kommt etwas zurück
    case'strike':{const n=Math.max(0,t-130),f=Math.exp(-n/110)*Math.cos(n/48);return{h:[1.2,19.6+1.2*f],a:-198-13*f,dx:-3,dy:1,lg:[[14,24,17,27,18.4,0],[8,24,4.4,27,.6,0]],z:.9+1.3*Math.exp(-n/170),w:1.1*Math.cos(n/75)*Math.exp(-n/260),ph:u/300*6.28}}
    case'cast':return{h:[3,11.6+.8*s(700)],a:-100,dx:-1,dy:0,lg:[[14,24,15.6,27,16,0],[9,24,7,27,4.6,0]],z:1.1+.35*s(520),w:.8*s(420),ph:u/420*6.28};
    case'hurt':{const f=Math.exp(-t/130);return{h:[8+2*f,20],a:-160+10*f,dx:2+Math.round(f),dy:1,lg:[[14,24,16,27,17,0],[10,24,9.4,27,7,1.6*f]],z:-.35*f,w:-1.5*f,ph:u/500*6.28}}
    case'guard':return{h:[5,16+.5*s(1300)],a:-90,dx:0,dy:1,lg:[[14,24,16,27,16.6,0],[9,24,6.6,27,4,0]],z:.3,w:.7*s(1300,1),ph:u/1300*6.28};
    case'victory':return{h:[4,5.6+.7*s(900)],a:-90,dx:0,dy:0,lg:BW_STAND,z:.7+.3*s(900),w:.9*s(900,.8),ph:u/900*6.28};
    case'kneel':return{h:[3,23.6+.8*s(900)],a:132,dx:0,dy:s(900)>0?5:4,lg:BW_STAND,z:.1,w:.6*s(900,1),ph:u/900*6.28};
    // im Stand: Atmen, das Schwert folgt etwas später, der Umhang noch später
    default:{const T=1680;return{h:[3+.35*s(T,1.6),19.2+.95*s(T,.7)],a:-135+3*s(T,1.2),dx:0,dy:s(T)>.15?1:0,lg:BW_STAND,z:.3+.28*s(T,1.5),w:1.05*s(T,1.9),ph:u/T*6.28}}
  }
}
// Übergang: k 0..1. Der Hieb zieht die Klinge über den Kopf nach vorn
function bwUeber(a,b,k,hieb){
  const m={};for(const q of['h','lg','dx','dy','z','w'])m[q]=bwMix(a[q],b[q],k);m.ph=b.ph;
  let d=b.a-a.a;if(hieb){while(d>0)d-=360}else{d=((d%360)+540)%360-180}m.a=a.a+d*k;
  if(hieb){const u=1-k;m.h=[u*u*a.h[0]+2*u*k*3.6+k*k*b.h[0],u*u*a.h[1]+2*u*k*-1+k*k*b.h[1]]}
  return m}
const bwStufe=v=>{let a=v.a;while(a>180)a-=360;while(a<=-180)a+=360;
  return{h:v.h.map(q=>bwRund(q,.5)),a:bwRund(a,3),dx:Math.round(v.dx),dy:Math.round(v.dy),z:bwRund(v.z,.2),w:bwRund(v.w,.3),lg:v.lg.map(l=>l.map(q=>bwRund(q,.5))),ph:(Math.round(v.ph/(Math.PI/6))%12+12)%12}};
// Zustand je Figur: letzte Haltung, von wo überblendet wird
function bwTakt(m,pose,ziel,ueber){
  const f=spdF();let s=m.bwS;
  if(!s||now-s.zu>300||now<s.zu)s=m.bwS={pose,t0:now-9999,von:null};
  if(s.pose!==pose){s.vor=s.pose;s.von=s.ist;s.pose=pose;s.t0=now}
  const t=(now-s.t0)/f,D=BW_DAUER[pose]||160,b=ziel(pose,t,now/f);let k=s.von?t/D:1;
  s.zu=now;s.ist=k>=1?b:ueber(s.von,b,pose==='strike'?1-(1-k)**2:bwGl(k),pose==='strike'&&s.vor==='wind');return s.ist}
const bwDabei=m=>!!(BW.an&&m&&m.id==='kael'&&!m.wolfG&&!m.vampG&&!m.wm&&!m.wa&&!seHaelt(m)&&HELD.haar.kael&&!(S&&S.fem));
function bwHeld(m,lk){
  if(!bwDabei(m)||lk.pose==='ko'){m.bwS=null;return lk}
  const v=bwStufe(bwTakt(m,lk.pose,bwZiel,bwUeber));
  return{...lk,bw:v,fr:0,sw:0}}

/* ---------- Hunde und Wölfe ---------- */
// v/h Beine [weit, hoch] nah und fern, fy/ry Schultern und Kruppe, hx/hy Kopf, ta Rute im Wind, q Rute wedelt, ma Maul offen
function bwHundZiel(pose,t,u){
  const s=(ms,v=0)=>Math.sin(u/ms*Math.PI*2-v),nul=[0,0];
  switch(pose){
    case'run':{const p=u/300*Math.PI*2,b=(A,v)=>[A*Math.cos(p+v),Math.max(0,Math.sin(p+v))*5];
      return{v1:b(9,0),v2:b(9,-.7),h1:b(8,2.5),h2:b(8,1.8),fy:-2.6*Math.sin(p+.5),ry:2.4*Math.sin(p+.5),hx:2+1.4*Math.cos(p),hy:-1.6*Math.sin(p+.1),ta:1,q:1.6*Math.sin(p),ma:.2}}
    case'wind':return{v1:[4,0],v2:[6,0],h1:[-3,0],h2:[-1,0],fy:4.6,ry:-.5,hx:-4,hy:1.6,ta:.35,q:-1.4,ma:.1};
    case'strike':{const f=Math.exp(-Math.max(0,t-90)/150);return{v1:[8+3*f,6*f],v2:[11+2*f,8*f],h1:[-6*f,0],h2:[-3-4*f,0],fy:-3.4*f,ry:1.6*f,hx:4+4*f,hy:2+1.5*f,ta:.5+.4*f,q:2*f,ma:t<170?1:0}}
    case'cast':return{v1:nul,v2:nul,h1:nul,h2:nul,fy:-1,ry:.6,hx:-1,hy:-5+.6*s(500),ta:.1,q:s(500),ma:1};
    case'hurt':{const f=Math.exp(-t/160);return{v1:[-3*f,2*f],v2:[-1,0],h1:[-4*f,0],h2:[-2,0],fy:-1.6*f,ry:2.4,hx:-3-3*f,hy:3-5*f,ta:-.2,q:-2,ma:f>.35?1:0}}
    default:{const T=1500;return{v1:nul,v2:nul,h1:nul,h2:nul,fy:.9*s(T),ry:.5*s(T,.6),hx:.8*s(T*2,.4),hy:1.1*s(T,.9),ta:0,q:1.9*s(T/2),ma:0}}
  }
}
const bwHundUeber=(a,b,k)=>{const m={};for(const q in b)m[q]=bwMix(a[q],b[q],k);return m};
const bwGegnerDabei=e=>!!(BW.an&&e.hp>0&&e.lk&&e.lk.dog&&!e.lk.mon&&!e.lk.wolf&&e.lk.art!=='ratte');
function bwGegner(e,lk){
  if(!bwGegnerDabei(e)){e.bwS=null;return lk}
  const v=bwTakt(e,lk.pose,bwHundZiel,bwHundUeber),r={};for(const q in v)r[q]=q==='ma'?(v.ma>.5?1:0):Array.isArray(v[q])?v[q].map(n=>bwRund(n,1)):bwRund(v[q],q==='ta'?.2:.5);
  return{...lk,bw:r,fr:0,sw:0}}
// Ganze Figuren kippen nicht mehr als Bild: Neigung steckt schon in der Haltung
const bwKipp=(da,rot)=>da&&Math.abs(rot||0)<.45?0:rot;
