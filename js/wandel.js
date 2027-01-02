// Sunseal · Wandel: Kaels Taten und die Risse im Siegel verändern, wie Kael aussieht. Kael selbst merkt nichts davon.
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach vertrauen.js, vor start.js).
/* Drei Dinge verändern sich, alle werden jedes Mal neu ausgerechnet (nichts steht im Spielstand, alte Spielstände haben sie sofort):
     b  Blick, 0 bis 4: aus dem Fortschritt der Geschichte und Kaels Taten (siTaten in siegespose.js). Milde Taten halten ihn warm.
     r  Risse im Siegel, 0 bis 22 (riss() in welt.js)
     s  Schatten, 0 bis 4: aus Blick und Rissen.
          1 folgt Kael einen Augenblick zu spät · 2 größer, mit Hörnern · 3 Krallen, bewegt sich, wenn Kael stillsteht · 4 öffnet rote Augen
   Die Hörner sind dieselben, die das Siegel Kael an den „Schatten“ zeigt: Sein eigener Schatten zeigt, was er geworden ist.
   Ohne Siegel, in Rückblenden und an Tareks Tag ist alles wieder wie am Anfang.
   Der fremde Schatten entsteht aus dem Umriss der fertigen Figur (liUmriss in licht.js). Wird Kael neu gezeichnet, passt er von selbst.
   Aufgerufen von: figLicht, actorLicht (licht.js) für den Schatten; fig (figuren.js) und bwPixel (bewegung.js) für Augen und Siegel der
   kleinen Figur; aGesicht, animeTeil, aSchluessel (anime.js) für das Porträt. Die Figur trägt dafür lookOf(m).wd=[Blick, Risse]. */

/* ---------- Wie weit ist es? ---------- */
const WD={S:null,t:-1e9,v:null,l:{karte:[],kampf:[]},x:0,y:0,seit:0};
const WD_NICHTS={b:0,r:0,s:0};
const wdGrenze=(v,a,b)=>Math.max(a,Math.min(b,v));
function wdRechnen(){
  if(!S||!S.seal||S.rb||S.tt)return WD_NICHTS;
  const st=+zuStufe()||0,b=wdGrenze(st-wdGrenze(Math.round(siTaten()/SI_TAT),-1,2),0,4),r=Math.min(riss(),RISS_N);
  return{b,r,s:wdGrenze(Math.round(b*.7+r/RISS_N*1.6),0,4)}}
// Höchstens dreimal in der Sekunde neu ausrechnen
function wdStand(){const t=performance.now();if(WD.S!==S||t-WD.t>300||WD.seal!==(S&&S.seal)){WD.v=wdRechnen();WD.S=S;WD.t=t;WD.seal=S&&S.seal}return WD.v}
{const alt=lookOf;lookOf=function(m){const l=alt(m);if(!m||m.id!=='kael'||!l.seal)return l;const w=wdStand();return w.b||w.r?{...l,wd:[w.b,w.r]}:l}}

/* ---------- Kleine Figur: Augen und Siegel ---------- */
const wdAuge=(o,c)=>aMix(c,'#c4d0dc',o.wd[0]*.21);// die Farbe weicht aus den Augen
const wdIris=o=>{const c=o.seal&&o.pid!=='kaela'?'#d08a18':(PFACE[o.pid||o.nf]||{}).iris||'#3a4a8a';return o.wd?wdAuge(o,c):c};
const wdPupille=(o,c)=>aMix(c,'#2c3440',o.wd[0]*.22);
const wdStufe=n=>n?Math.ceil(n/RISS_N*5):0;// 1 bis 5
const WD_PUNKT=[[2,0],[1,1],[0,2],[0,0],[2,2]];
// Dunkle Punkte im Siegel der kleinen Figur: R(x,y,Breite,Höhe,Farbe)
function wdKerben(o,[x,y,w,h],R){
  const n=wdStufe(o.wd[1]);if(!n)return;
  if(w>2&&h>2)for(const[a,b]of WD_PUNKT.slice(0,n))R(x+a,y+b,1,1,a===1?'#5a2c14':'#3a1a1c');
  else{if(n>1)R(x+w-1,y,1,1,'#5a2c14');if(n>3&&h>1)R(x,y+1,1,1,'#3a1a1c')}}
// Das Leuchten des Siegels wird unruhig, je mehr Risse es hat
function wdPuls(o,pu){const n=wdStufe(o.wd[1]);if(n<3)return pu;const z=Math.sin(now/90)*Math.sin(now/370+1)+Math.sin(now/1300);return z>1.9-n*.35?0:pu*(1-n*.1)}

/* ---------- Porträt ---------- */
const WD_EIS=['#161e2a','#566678','#9cacbc','#e6eef4'];
{const alt=aFigur;aFigur=function(o){
  const F=alt(o);if(!F||!o.wd)return F;const[b,r]=o.wd;F.sprung=r;if(!b)return F;
  F.kalt=b;F.haut=aMix(F.haut||'#ffe6d6','#d6d4e2',b*.1);
  // Wolf und Vampir behalten ihre eigenen Augen
  if(!o.wolfX&&!o.vampX)F.auge=(Array.isArray(F.auge)?F.auge:A_AUGE[F.auge||'blau']).map((c,i)=>aMix(c,WD_EIS[i],b*.2));
  const vor=F.vor;F.vor=M=>{if(vor)vor(M);const x=M.x;// Schatten unter den Augen
    for(const[a,c]of[[272,344],[385,342]]){x.save();x.translate(a,c);x.scale(1,.36);x.fillStyle=M.rad(0,0,46,[[0,`rgba(74,52,104,${.09*b})`],[1,'rgba(74,52,104,0)']]);x.fillRect(-46,-46,92,92);x.restore()}};
  return F}}
// Die Lider sinken etwas, die Brauen werden hart. Echte Gefühle bleiben sichtbar.
const wdMiene=(F,G)=>F.kalt?{...G,e:Math.min(1.2,G.e+.17*F.kalt*(1-Math.max(G.t,G.w)*.7)),zu:Math.max(G.zu,G.lach>.3?0:.055*F.kalt),f:G.f*(1-.08*F.kalt)}:G;
{const alt=aGesicht;aGesicht=function(M,o,G){return alt(M,o,wdMiene(o,G))}}
{const alt=aBrauen;aBrauen=function(M,o,G){return alt(M,o,wdMiene(o,G))}}
// Sprünge im großen Siegel: alle vier Risse eine Linie mehr. [Winkel, Weite] vom Schlagpunkt aus
const WD_SPRUNG=[[-.9,1.5],[2.5,1.35],[.5,1.3],[-2.2,1.4],[1.5,1.25],[3.6,1.3]];
function wdSprung(M,a,b,r,n){
  if(!n)return;const x=M.x,cx=a+r*.18,cy=b-r*.14,L=WD_SPRUNG.slice(0,1+Math.floor((n-1)/4)),P=L.map(([w,l],i)=>{const p=[[cx,cy]];for(let k=1;k<4;k++){const d=r*l*k/3,v=w+((i*7+k*5)%5-2)*.13;p.push([cx+Math.cos(v)*d,cy+Math.sin(v)*d])}return p});
  x.save();x.beginPath();x.arc(a,b,r*1.3,0,7);x.clip();
  // Das Gold wird stumpf
  x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(70,46,60,${n/RISS_N*.22})`;x.fillRect(a-r*2,b-r*2,r*4,r*4);x.globalCompositeOperation='source-over';
  // Ab 18 Rissen fehlt ein Stück
  if(n>=18){x.beginPath();x.moveTo(...P[0][1]);x.lineTo(...P[0][2]);x.lineTo(...P[0][3]);x.lineTo(a+r*1.5,b-r*.5);x.lineTo(...P[2][3]);x.lineTo(...P[2][2]);x.closePath();x.fillStyle='#1c0c26';x.fill()}
  x.lineCap=x.lineJoin='round';
  for(const[c,w,d]of[['rgba(255,240,190,.75)',1.6,1.5],['#2a0e1c',Math.max(1.8,r*.095),0]]){x.strokeStyle=c;x.lineWidth=w;for(const p of P){x.beginPath();p.forEach(([u,v],i)=>i?x.lineTo(u+d,v+d):x.moveTo(u+d,v+d));x.stroke()}}
  x.restore()}

/* ---------- Der fremde Schatten ---------- */
const WD_Q=3,WD_PHASEN=6;
// Aus dem Umriss b einer Figur wird der Schatten: größer, mit Hörnern, Fetzen und Krallen. gw = Grundbreite der Figur, k = wie weit er sich gerade regt (0 bis WD_PHASEN)
// kf = Anteil des Kopfes: Bei den feinen Figuren im Kampf (heldenfein.js) ist der Körper länger, Schultern und Augen sitzen anteilig höher
function wdBild(b,st,gw,k,kf=1,vor=0){
  const key=st+'|'+k+'|'+kf+'|'+vor,alt=(b.wd=b.wd||{})[key];if(alt)return alt;
  const u=gw/16,rx=Math.ceil(13*u),oben=Math.ceil(b.h*.3+10*u),w=b.w+rx*2,h=b.h+oben+2,[c,t]=liLein(w*WD_Q,h*WD_Q),z=k/WD_PHASEN;
  t.scale(WD_Q,WD_Q);t.translate(rx,oben);
  // Kopf suchen: oberste Zeile rund um die Mitte der Figur. Waffen und Haarspitzen daneben zählen nicht.
  const d=b.s.getContext('2d').getImageData(0,0,b.w,b.h).data,mx=wdGrenze(gw/2+vor-b.x,2,b.w-2);let top=b.h;
  {const l=[];for(let x=Math.max(0,Math.round(mx-2*u));x<Math.min(b.w,mx+2*u);x++)for(let y=0;y<b.h;y++)if(d[(y*b.w+x)*4+3]){l.push(y);break}l.sort((p,q)=>p-q);top=l[l.length>>1]??0}
  const H=1+[0,.02,.12,.19,.26][st]+z*.06,Y=y=>b.h-(b.h-y)*H,S_=1+(st>2?.1:0);
  t.imageSmoothingEnabled=true;t.fillStyle='#000';
  t.save();t.translate(mx,0);t.scale(S_,1);t.translate(-mx,Y(0));t.drawImage(b.s,0,0,b.w,b.h*H);t.restore();
  if(st>1){
    const kopf=Y(top),lang=(3.4+st*1.5)*u+z*1.5*u,nei=(st>2?z*1.6*u:0),horn=s=>{const a=mx+s*2.2*u,y=kopf+2.4*u,sx=a+s*lang*.62+nei,sy=y-lang*.45;t.beginPath();t.moveTo(a-s*1.5*u,y);t.quadraticCurveTo(sx-s*.5*u,sy+.4*u,mx+s*(2.5*u+lang*.34)+nei,y-lang*1.25);t.quadraticCurveTo(sx+s*1.5*u,sy,a+s*1.5*u,y+1.4*u);t.closePath();t.fill()};
    horn(-1);horn(1);
    // Fetzen an beiden Seiten, unten breiter
    const weit=(st*.6+.6)*u;for(const s of[-1,1]){t.beginPath();t.moveTo(mx+s*2*u,Y(b.h*.45*kf));for(let i=0;i<4;i++){const y=Y(b.h*(.62+i*.11));t.lineTo(mx+s*(3.6*u+weit*(.4+i*.3)),y);t.lineTo(mx+s*(2.8*u+weit*i*.2),y-1.1*u)}t.lineTo(mx,b.h-1);t.closePath();t.fill()}}
  if(st>2){
    // Arme mit Krallen: hängen herab und heben sich, wenn Kael lange stillsteht
    const sy=Y(b.h*.47*kf),L=(7.6+st*.8)*u;t.lineCap='round';t.strokeStyle='#000';
    for(const s of[-1,1]){const w0=(s>0?1.15-z*2:1.2-z*.5),ex=mx+s*(3*u+Math.cos(w0)*L*.55),ey=sy+Math.sin(w0)*L*.5,w1=w0-(s>0?z*.5:.1),hx=ex+s*Math.cos(w1)*L*.55,hy=ey+Math.sin(w1)*L*.55;
      t.lineWidth=2.2*u;t.beginPath();t.moveTo(mx+s*2*u,sy);t.lineTo(ex,ey);t.lineTo(hx,hy);t.stroke();
      t.lineWidth=1*u;for(const f of[-.5,0,.5]){t.beginPath();t.moveTo(hx,hy);t.lineTo(hx+s*Math.cos(w1+f)*3*u,hy+Math.sin(w1+f)*3*u);t.stroke()}}}
  return b.wd[key]={c,w,h,rx,oben,mx,auge:Y(top+(b.h-top)*.25*kf),u}}
// Kael steht: Nach einer Weile regt sich der Schatten von selbst. Sobald Kael läuft, ist nichts gewesen.
function wdRegung(st,kampf){
  const t=now;if(kampf){const q=(t%7600)/7600;return st>2&&q>.55?Math.round(Math.sin((q-.55)/.45*Math.PI)*WD_PHASEN*.8):0}
  if(P.moving||P.px!==WD.x||P.py!==WD.y||WD.seit>t){WD.x=P.px;WD.y=P.py;WD.seit=t;return 0}
  const q=(t-WD.seit-1800)/1000;if(st<2||q<0)return 0;const a=Math.min(1,q/1.6);return Math.round(a*(st>2?.72+.28*Math.sin(q*1.1):.45+.2*Math.sin(q*.9))*WD_PHASEN)}
// Umriss von vor ein paar Augenblicken: Der Schatten kommt zu spät
function wdSpaet(b,st,kampf){
  const l=WD.l[kampf?'kampf':'karte'],z=l[l.length-1];if(z&&(now-z[1]>500||z[1]>now))l.length=0;if(!l.length||l[l.length-1][0]!==b)l.push([b,now]);else if(l.length===1)l[0][1]=now;
  const t=now-60-st*35;let r=null;for(const e of l)if(e[1]<=t)r=e;while(l.length>1&&l[1][1]<=t)l.shift();return r?r[0]:l[0][0]}
// Gebeugt oder in der Hocke sitzt der Kopf weiter vorn: P.ho sagt am Ende, wohin er gerückt ist
const wdKopf=(lk,opt)=>{const h=hdBuild(lk).ho;return h?Math.round(h[0])*(opt.flip?-1:1):0};
/* Malt Kaels Schatten und meldet true. false = alles wie sonst (Stufe 0).
   b Umriss, (x,y) Platz der Figur, fuss Bodenhöhe, kx/ky Richtung je Pixel Höhe, a Stärke; lk, s, opt wie bei fig() */
function wdSchatten(b,x,y,fuss,kx,ky,a,lk,s,opt){
  const st=wdStand().s;if(!st||b.leer)return false;const kampf=!!opt.hd,gw=kampf?24:16;
  // Ab Stufe 3 hat er Krallen statt Kaels Waffe
  if(st>2&&lk.w){const o={...lk,w:null,ohneSch:1};delete o.sch;b=liUmriss(o,s,opt,1,'255,214,150')}
  b=wdSpaet(b,st,kampf);if(b.leer)return false;
  // Ab Stufe 2 ist er auch da, wo kein Licht fällt, und mittags nicht kürzer
  if(st>1){if(Math.hypot(kx,ky)<.08)kx=-.4;const min=(kampf?.44:.5)+st*.05;if(Math.abs(ky)<min)ky=ky<0?-min:min;kx=wdGrenze(kx,-.55,.55);a=Math.max(a,.3+st*.035)}
  else if(a<.02)return true;
  const k=wdRegung(st,kampf),q=wdBild(b,st,gw,k,lk.fein?.72:1,kampf?wdKopf(lk,opt):0);
  g.save();g.globalAlpha=Math.min(.6,a);g.transform(1,0,kx,-ky,x+b.x-kx*b.h,fuss-1+ky*b.h);g.imageSmoothingEnabled=true;
  g.drawImage(q.c,-q.rx,-q.oben,q.w,q.h);
  if(st>3){const z=now%5200,auf=z>5050?0:k>1||kampf?1:.45;// rote Augen, sie blinzeln nicht im gleichen Takt wie Kael
    if(auf){g.globalAlpha=(.8+.15*Math.sin(now/420))*auf;g.fillStyle='#ff3a5c';for(const s of[-1,1]){const ax=q.mx+s*1.7*q.u,ay=q.auge;g.beginPath();g.moveTo(ax-s*1.3*q.u,ay+1.1*q.u);g.lineTo(ax+s*1.7*q.u,ay-1.5*q.u);g.lineTo(ax+s*1.3*q.u,ay+1.4*q.u);g.closePath();g.fill()}}}
  g.restore();g.imageSmoothingEnabled=false;return true}
// Ohne die Lichtstufe „Schön“ gibt es sonst keine langen Schatten, diesen hier ab Stufe 2 schon
function wdOhneLicht(lk,x,y,s,opt,fuss){
  if(wdStand().s<2||opt.tint)return;const b=liUmriss({...lk},s,opt,1,'255,214,150');wdSchatten(b,x,y,fuss,0,0,0,lk,s,opt)}

/* ---------- Die Gefährten bemerken es, Kael nicht ---------- */
// Nicht beim zweiten Durchgang „Mit offenen Augen“: Dort ahnt Kael alles selbst
const wdSicht=()=>S&&S.seal&&!S.augen&&!hzLast('S')?wdStand():WD_NICHTS;
{const neu=[
 {id:'wd_nox',k:[1,4],frei:1,w:()=>wdSicht().s>=2,z:[
  ['N','*knurrt Kaels Schatten an*','*growls at Kael’s shadow*'],
  ['K','Nox. Das ist doch nur mein Schatten.','Nox. That’s just my shadow.'],
  ['N','*legt sich so hin, dass der Schatten ihn nicht berührt*','*lies down where the shadow can’t touch him*']]},
 {id:'wd_schatten',k:[2,4],frei:1,w:()=>wdSicht().s>=3,z:[
  ['L','Kael, halt mal still. Dein Schatten...','Kael, hold still for a second. Your shadow...'],
  ['K','Was soll damit sein?','What about it?'],
  ['L','...Nichts. Das war bestimmt nur ein Ast.','...Nothing. It must have been a branch.'],
  ['B','Hier steht kein Baum, Lyra.','There’s no tree here, Lyra.']]},
 {id:'wd_blick',k:[2,4],frei:1,w:()=>wdSicht().b>=3,z:[
  ['L','Du hast heute noch kein einziges Mal gelächelt.','You haven’t smiled once today.'],
  ['K','Ich lächle doch gerade.','I’m smiling right now.'],
  ['L','...Ach so.','...Oh.']]}];
 for(const r of neu){for(const z of r.z)I18N_D[z[1]]=z[2];r.ids=[...new Set(r.z.map(z=>UW_WER[z[0]]))];UW_REDEN.push(r)}}
