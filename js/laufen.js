// Sunseal · Laufen: fließende Schritte auf der Karte, passend zu den Bewegungen im Kampf (bewegung.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (vor start.js).
/* Statt vier fester Bilder läuft jede Figur in zwölf Bildern je Doppelschritt. o.lf = {p Bild 0..11, a Ausschlag .5 oder 1, g 1 = gehen, 0 = rennen}
   steht nur an Figuren, die sich gerade bewegen; ohne o.lf malen build() und sideBuild() den Stand wie immer.
   Der Schritt richtet sich nach dem zurückgelegten Weg, darum rutschen die Füße kaum. Langsame Figuren gehen, schnelle rennen. */
const LF={an:1,wer:new Map()},LF_N=12;

/* ---------- Takt ---------- */
// Jede Figur wird einmal je Bild gefragt: Hat sie sich bewegt? Beim Anhalten schwingt der Schritt kurz aus.
function lfTakt(id,x,y){
  if(!LF.an)return null;
  let s=LF.wer.get(id);
  if(!s){if(LF.wer.size>120)LF.wer.clear();LF.wer.set(id,s={x,y,p:.3,a:0,v:0,zu:now,seit:-1e9,r:null});return null}
  if(s.zu===now)return s.r;
  const dt=Math.min(100,now-s.zu);let mx=x-s.x,my=y-s.y,d=Math.abs(mx)+Math.abs(my);
  if(d>20||now-s.zu>400){d=0;s.a=0}// versetzt oder lange nicht im Bild
  s.x=x;s.y=y;s.zu=now;
  if(d>.01){
    const v=d/dt*1000;s.v=s.a?s.v+(v-s.v)*.3:v;s.seit=now;
    if(!s.a)s.g=s.v<62?1:0;else if(s.v<55)s.g=1;else if(s.v>70)s.g=0;
    const h=Math.floor(s.p*2);s.p=(s.p+d/(s.g?15:24))%1;if(Math.floor(s.p*2)!==h)wsTritt(id,x,y,mx,my,h,!s.g);s.a=Math.min(1,s.a+dt/70)}
  else if(now-s.seit>45)s.a=Math.max(0,s.a-dt/130);
  return s.r=s.a<.12?null:{p:Math.floor(s.p*LF_N)%LF_N,a:s.a>.65?1:.5,g:s.g}}

/* ---------- Zahlen für die Maler ---------- */
const lfSin=(o,v=0)=>o.lf?o.lf.a*Math.sin((o.lf.p/LF_N+v)*Math.PI*2):0;
// Haare und Bänder: im Stand 0, beim Laufen nach hinten gezogen und wippend
const lfWehen=o=>o.lf?o.lf.a*(.55+.5*Math.sin((o.lf.p/LF_N*2+.15)*Math.PI*2)):o.fr?.5:0;
// Schwung der Arme und Schöße, -1..1; früher zwei feste Bilder
const lfSchwung=o=>o.lf?lfSin(o,.25):o.fr===1?1:o.fr===2?-1:0;
// Arme von vorn und hinten: wie weit ist die linke oder rechte Hand angehoben?
const lfArme=o=>o.lf?[-Math.round(Math.max(0,lfSin(o,.25))*2),-Math.round(Math.max(0,lfSin(o,.75))*2)]:[o.fr===1?-1:0,o.fr===2?-1:0];
// Der Körper hebt sich zweimal je Doppelschritt
const lfHub=o=>o.lf&&Math.sin((o.lf.p/LF_N*2+(o.lf.g?.0:.62))*Math.PI*2)*o.lf.a>.3?-1:0;
// Fuß in der Seitenansicht: [nach hinten, angehoben]. Erst steht er und wandert unter dem Körper nach hinten, dann schwingt er nach vorn
function lfFuss(o,v){
  const{p,a,g}=o.lf,q=(p/LF_N+v)%1,f=g?.56:.38,R=(g?3.1:4.3)*a;
  if(q<f)return[-R+2*R*q/f,0];
  const k=(q-f)/(1-f);return[R*Math.cos(k*Math.PI),Math.sin(Math.min(1,k*1.12)*Math.PI)*(g?1.5:3.2)*a]}

/* ---------- Beine ---------- */
function lfGlied(A,pt,c){
  const h=adj(c,1.1),d=adj(c,.8);
  for(let i=0;i<pt.length-1;i++){const[x0,y0]=pt[i],[x1,y1]=pt[i+1],n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));
    for(let j=0;j<=n;j++){const x=Math.round(x0+(x1-x0)*j/n),y=Math.round(y0+(y1-y0)*j/n);A(x,y,1,2,h);A(x+1,y,1,2,d)}}}
// Ein Bein von der Seite, Blick nach links: hx Hüfte, v Versatz im Takt
function lfBeinSeite(A,o,hx,v,bein,stiefel){
  const[r,l]=lfFuss(o,v),fx=hx+r,y=22-Math.round(l),hub=lfHub(o),knie=[(hx+fx)/2-.7-l*.55,19.4+hub-l*.12];
  if(bein)lfGlied(A,[[hx,17+hub],knie,[fx,y-2]],bein);
  A(Math.round(fx)-1,y,3,2,stiefel,1);A(Math.round(fx),y,1,1,adj(stiefel,1.35));
  if(bein)A(Math.round(fx),y-1,2,1,stiefel)}
// Beide Beine von vorn oder hinten: der Fuß, der nach vorn schwingt, hebt sich und zieht das Bein kürzer
function lfBeineVorn(A,o,bein,stiefel,back){
  const hub=lfHub(o);
  for(const[x,v]of[[5,0],[9,.5]]){
    const[r,l]=lfFuss(o,v),h=Math.round(l*.9),tief=!h&&(back?r>1.2:r<-1.2)?0:h?0:-1*(Math.abs(r)>1.2?1:0),y=22-h+tief,q=x===5?-1:0;
    if(bein){A(x,18+hub,2,Math.max(1,y-18-hub),bein,1);A(x===5?6:9,18+hub,1,1,adj(bein,.8));A(x,y-1,2,1,stiefel)}
    A(x+q,y,3,2,h>1?adj(stiefel,.82):stiefel,1);A(x===5?5:10,y,1,1,adj(stiefel,1.45))}}

/* ---------- Umhang, Gewand, Schal ---------- */
// Umhang von der Seite: hängt an der Schulter und weht nach hinten aus
function lfUmhang(A,o,c){
  const h=adj(c,1.16),d=adj(c,.76),b=(o.lf.g?1.4:3.2)*o.lf.a;
  for(let i=0;i<11;i++){const k=i/10,x=Math.round(9+b*Math.pow(k,1.5)+lfSin(o,-k*.45)*k*1.1),y=11+i-Math.round(b*k*k*.35);A(x,y,4,1,c);A(x,y,1,1,h);A(x+3,y,1,1,d)}}
// Umhang von hinten und von vorn: der Saum schwingt von Seite zu Seite
function lfUmhangBreit(A,o,x,y,w,h,c){
  for(let i=0;i<h;i++){const k=i/(h-1),v=Math.round(lfSin(o,-k*.3)*k*1.3);A(x+v,y+i,w,1,c);A(x+v,y+i,1,1,adj(c,1.16));A(x+w-1+v,y+i,1,1,adj(c,.76))}}
// Gewand von der Seite: der Saum reicht vom vorderen bis zum hinteren Fuß
function lfRock(A,o,c,d,trim){
  const a=lfFuss(o,0)[0],b=lfFuss(o,.5)[0],v=Math.min(a,b),h=Math.max(a,b);
  for(let y=18;y<23;y++){const k=(y-17)/5,x0=Math.round(4+Math.min(0,v+1.6)*k*.8),x1=Math.round(12+Math.max(0,h-1)*k*.8),q=y===22?d:c;
    A(x0,y,x1-x0,1,q);A(x1-1,y,1,1,adj(q,.78));A(x0,y,1,1,trim||d);
    A(Math.round(8+lfSin(o,.1)*k*1.4),y,1,1,adj(q,.84));if(y===21)for(let x=x0+2;x<x1-1;x+=2)A(x,y,1,1,trim||d)}}
function lfRockVorn(A,o,c,d,trim){
  for(let y=18;y<23;y++){const v=Math.round(lfSin(o)*(y-17)/5*1.2),q=y===22?d:c;A(4+v,y,8,1,q);A(4+v,y,1,1,adj(q,1.16));A(11+v,y,1,1,adj(q,.76));A(7+v,y,2,1,trim||d);if(y===21)for(let x=4;x<12;x+=2)A(x+v,y,1,1,trim||d)}}
// Schalende von der Seite
function lfSchal(A,o,c){for(let i=0;i<5;i++){const x=11+i,y=Math.round(11+i*.35-o.lf.a*1.2+lfSin(o,-i*.12)*.9*(i/3));A(x,y,1,2,i&1?adj(c,.86):c)}}

/* ---------- Arme von der Seite ---------- */
// v 0 = ferner Arm, .5 = naher Arm; schwingt gegen das Bein derselben Seite
function lfArm(A,o,x,v,c,hand){
  const s=-Math.cos((o.lf.p/LF_N+v)*Math.PI*2)*o.lf.a,w=o.lf.g?2:3.2,hx=x-s*w-.4,hy=s>0?15.6-s*1.4:16.2+s*.8,ex=x+(s>0?.9:1.1)-s*w*.35;
  lfGlied(A,[[x,12],[ex,14.2],[hx,hy]],c);A(Math.round(hx),Math.round(hy)+1,2,1,hand);if(s>.2)A(Math.round(hx)-1,Math.round(hy),1,2,hand)}
// Wer etwas trägt, bewegt Hand und Waffe nur leicht
const lfTrag=o=>o.lf?[Math.round(lfSin(o,.25)*(o.lf.g?.6:1)),Math.round(Math.abs(lfSin(o,.25))*.7)]:[0,0];
const lfVersatz=(A,[a,b])=>a||b?(x,y,w,h,c,s)=>A(x+a,y+b,w,h,c,s):A;

/* ---------- Tiere ---------- */
// Vier Beine: [Versatz, angehoben] für v = 0 und .5 (die schrägen Paare laufen zusammen)
const lfPfote=(o,v,w=1.7)=>o.lf?[-lfSin(o,v)*w,Math.max(0,lfSin(o,v+.25))*1.7]:[0,0];

/* ---------- Ganze Figur ---------- */
// Der Körper hebt sich über den Beinen; r = [erstes, letztes] Stück der Beine in P
function lfHeben(P,o){const h=lfHub(o),r=P.bein;if(!h||!r)return P;P.forEach((p,i)=>{if(i<r[0]||i>=r[1])p[1]+=h});P.hub=h;return P}
// Beim Rennen neigt sich die Figur in der Seitenansicht nach vorn
function lfNeigen(P,o){if(!o.lf||o.lf.g||o.lf.a<1)return P;const h=P.hub,r=P.map(p=>p[1]+p[3]<=12?[p[0]-1,...p.slice(1)]:p);r.hub=h;return r}
