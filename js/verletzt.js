// Sunseal · Verletzte Helden: Wer wenig Leben hat, steht gebeugt, atmet schwer und hat Risse in der Kleidung.
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach heldenfein.js, vor start.js).
/* Stufe (vwStufe): 0 gesund, 1 unter der Hälfte (erste Risse), 2 unter einem Viertel (gebeugt, mehr Risse, Schramme im Gesicht).
   Nichts davon wird gespeichert: Nach einer Heilung stimmt das Bild von selbst wieder.
   drawBattle (start.js) gibt der Figur wund:1|2 mit und statt „kneel“ die Haltung „matt“.
   Die Haltung besteht nur aus Zahlen wie in bewegung.js; neu sind k = [x,y] Kopf gegenüber dem Körper und at = 1 beim Ausatmen.
   Die Risse suchen sich ihre Farbe aus dem, was schon gemalt ist. Darum passen sie auf jede Rüstung und auch auf neu gezeichnete Figuren;
   HELD.kampf ruft vwUmhang, vwLeib und vwArm, sobald der jeweilige Teil fertig ist (vor Kopf, Schild und Waffe). */
const VW_HALB=.5,VW_MATT=.25;
function vwStufe(m){if(!m||m.wm)return 0;const q=m.hp/(m.st?m.st.mhp:stats(m).mhp);return q<VW_MATT?2:q<VW_HALB?1:0}

/* Feine Helden (heldenfein.js, o.fein): Beim Malen ist HF gesetzt und P nimmt fertige Punkte nur mit hf=1 unverändert an.
   Die Stellen der Risse gibt es darum zweimal: im alten Raster und in neuen Punkten (Schulter y 2, Gürtel y 13, Füße y 32). */
const vwFein=P=>!!(HF&&HF.P===P),vwFest=e=>{e.hf=1;return e};

/* ---------- Haltung ---------- */
BW_DAUER.matt=320;
const VW_ATEM=1200;
// Waffe als Stütze: [Hand x, y über dem Boden, Winkel]; ohne Eintrag zeigt die Klinge müde zum Boden
const VW_STUETZE={stab:[0,19.4,-90],gabel:[0,19.4,-90],speer:[0,19.4,-92],krumm:[0,19.4,-90],stock:[0,20,-90],sense:[-2.4,18,-92]};
{const alt=bwZiel;bwZiel=function(pose,t,u,lk){
  if(pose!=='matt')return alt(pose,t,u,lk);
  const T=VW_ATEM*((BW_GEMUET[lk.pid]||[1680])[0]/1680);u=bwUhr(u,T,20);const s=v=>Math.sin(u/T*Math.PI*2-(v||0)),dy=s()>0?2:3,wf=lk.w,[x,y,a]=VW_STUETZE[wf&&wf.t]||[1.4,21.4,wf&&wf.t==='axt'?158:180-Math.asin(Math.min(.62,8.6/Math.max(10,wf&&wf.L||14)))*57.3];
  // Der Oberkörper hebt und senkt sich, Hand und Waffe bleiben stehen
  return{h:[x+1,y-dy],a,dx:-1,dy,lg:[[14,24,16.6,27,16.6,0],[9,24,5.8,27,5,0]],z:.1,w:.7*s(1.2),ph:u/T*6.28,o:-1,k:[-3,s(.9)>0?1:2],at:s(.4)<0?1:0,
    ...(lk.sch?{s:[5,22.6-dy,-14,.86]}:{})}}}
{const alt=bwHundZiel;bwHundZiel=function(pose,t,u){
  if(pose!=='matt')return alt(pose,t,u);
  const T=820,s=v=>Math.sin(u/T*Math.PI*2-(v||0));u=bwUhr(u,T,16);
  return{v1:[2,0],v2:[3,0],h1:[-1,0],h2:[-2,0],fy:3+1*s(),ry:1.4+.5*s(.5),hx:-1,hy:5+1.3*s(.7),ta:-.2,q:-1.8,ma:s(.7)>-.3?1:0}}}
{const alt=bwZwZiel;bwZwZiel=function(pose,t,u,lk){
  if(pose!=='matt')return alt(pose,t,u,lk);
  const T=VW_ATEM,s=v=>Math.sin(u/T*Math.PI*2-(v||0));u=bwUhr(u,T,16);return{s:(1-s())/2,f:0,n:.16+.02*s(.8),h:-.09+.035*s()}}}
// Maler mit festen Haltungen kennen „matt“ nicht: sie malen den Stand, gebeugt wird danach
{const alt=bwMit;bwMit=function(o){return alt(o.pose==='matt'?{...o,pose:'idle'}:o)}}

// Nichts ragt in den Boden: lange Säume liegen auf, Klingen stecken in der Erde
{const alt=HELD.kampf;HELD.kampf=function(o,P,pose,...r){const R=alt.call(this,o,P,pose,...r);if(pose==='matt')for(let i=P.length;i--;)if(P[i][1]>32)P.splice(i,1);return R}}

/* ---------- Gesicht ---------- */
{const alt=heGesicht;heGesicht=function(M,o,pose,es){
  const matt=pose==='matt';alt(M,o,matt?'idle':pose,es);if(o.wund!==2)return;
  const s=heHaut(o.skin),rot=gbMix(o.skin,'#9a2430',.62);
  // Schramme auf der Wange, Schmutz am Kinn
  M.p(10,9,rot);M.p(11,10,rot);M.p(12,10,s[2]);M.p(9,12,gbMix(o.skin,'#4a3428',.4),2,1);
  if(!matt)return;
  // müde Lider, der Mund steht beim Ausatmen offen
  if(es==='open'){M.p(6,7,s[1]);M.p(9,7,s[1],3,1);M.p(9,6,s[2],3,1)}
  M.p(6,11,o.bw&&o.bw.at?'#5a1420':gbMix(o.skin,'#5a1828',.6),2,o.bw&&o.bw.at?2:1)}}

/* ---------- Risse ---------- */
// oberste Farbe je Punkt aus der Malliste
function vwDecke(P,von=0){const m=new Map();for(let i=von;i<P.length;i++){const[x,y,w,h,c,s]=P[i];if(s===2)continue;for(let b=0;b<h;b++)for(let a=0;a<w;a++)m.set((Math.round(x)+a)+','+(Math.round(y)+b),c)}return m}
/* L: Risse [x0,y0,x1,y1,Weite 0..1]. Stoff klafft auf und zeigt Haut, Metall (hart) bekommt einen dunklen Sprung mit heller Kante,
   nackte Haut nur eine Schramme. Gemalt wird nur, wo schon Kleidung ist. */
function vwRisse(P,o,L,X,Y,hart){
  const D=vwDecke(P),sk=heHaut(o.skin),N=new Map(),far=(x,y)=>{const c=D.get(x+','+y);return c&&c[0]==='#'&&c.length===7?c:null},setz=(x,y,f)=>{const c=far(x,y);if(c)N.set(x+','+y,[x,y,1,1,sk.includes(c)?gbMix(o.skin,'#9a2430',.55):f(c)])};
  const tief=c=>gbMix(c,'#08040e',.74),kante=c=>gbMix(c,'#fff4dc',hart?.6:.42),innen=c=>hart?gbMix(c,'#08040e',.86):sk[2];
  for(const[x0,y0,x1,y1,b]of L){const n=Math.max(1,Math.round(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));
    for(let i=0;i<=n;i++){const q=i/n,x=Math.round(x0+(x1-x0)*q+(i%2?.35:-.35))+X,y=Math.round(y0+(y1-y0)*q)+Y,breit=q>.15&&q<.85?+b:0;
      if(!N.has((x+1)+','+y))setz(x+1+breit,y,kante);setz(x,y,tief);for(let k=1;k<=breit;k++)setz(x+k,y,innen)}}
  P.push(...[...N.values()].map(vwFest))}
// Kerben im Saum des Umhangs: Punkte aus P[von..] nehmen, dahinter wird der Kampfplatz sichtbar
function vwKerben(P,von,wund){
  const D=vwDecke(P,von);if(!D.size)return;const un=new Map();
  for(const k of D.keys()){const[x,y]=k.split(',').map(Number);if(!(un.get(x)>=y))un.set(x,y)}
  const xs=[...un.keys()].sort((a,b)=>a-b),x0=xs[0],br=xs.length;
  const gr=vwFein(P)?1.5:1;for(const[q,w0,t0]of wund>1?[[.3,1,4],[.56,2,7],[.84,1,5]]:[[.6,1,4]]){const m=x0+Math.round(br*q),w=Math.round(w0*gr),t=t0*gr;
    for(let d=-w;d<=w;d++)if(un.has(m+d))for(let j=0;j<t*(1-Math.abs(d)/(w+1));j++)D.delete((m+d)+','+(un.get(m+d)-j))}
  // ein Loch mitten im Tuch
  if(wund>1){const m=x0+Math.round(br*.72),y=(un.get(m)||0)-9;for(const[a,b]of[[0,0],[1,0],[0,1],[1,1],[1,2]])D.delete((m+a)+','+(y+b))}
  P.length=von;const Z=new Map();for(const[k,c]of D){const[x,y]=k.split(',').map(Number);if(!Z.has(y))Z.set(y,[]);Z.get(y).push([x,c])}
  for(const[y,l]of[...Z].sort((a,b)=>a[0]-b[0])){l.sort((a,b)=>a[0]-b[0]);for(let i=0;i<l.length;){let n=1;while(i+n<l.length&&l[i+n][0]===l[i][0]+n&&l[i+n][1]===l[i][1])n++;P.push(vwFest([l[i][0],y,n,1,l[i][1]]));i+=n}}}
const vwHart=o=>{const a=o.a||{};return a.t==='platte'||a.t==='schuppe'||o.pid==='kael'&&!o.vampX&&!ksFarben(a).leder};
const vwUmhang=(P,von,o)=>vwKerben(P,von,o.wund);
// Leib (darunter dunkles Futter) und Beine; b = Zahlen der Haltung, damit der Riss am Knie mitläuft
function vwLeib(P,o,X,Y,b,knie,robe){
  const w=o.wund>1,lg=b&&b.lg&&b.lg[1],hub=lg&&lg[5]||0;
  if(vwFein(P)){const x=hfDX(X),y=hfDY(Y);
    vwRisse(P,o,[[8,5,11,10,w?2:1],...(w?[[15,4,12,9,1]]:[])],x,y,1);
    vwRisse(P,o,[[14,16,16,21,w?2:1],...(w?[[9,17,7.6,22,2],...(robe?[[11,23,12,28-y,1],[17,22,18.4,28-y,2]]:[])]:[])],x,y,0);
    if(w&&!knie&&!robe&&lg){const k=12+(lg[2]-10.5)*1.35;vwRisse(P,o,[[k-1,20.4-hub,k+1,24.4-hub,1]],0,0,0)}return}
  vwRisse(P,o,[[9,15,11,19,w],...(w?[[14,18,12,21,0]]:[])],X,Y,1);
  vwRisse(P,o,[[14,23,15,26,w],...(w?[[10,23,9,26,1]]:[])],X,Y,0);
  if(w&&!knie&&!robe){const x=lg?lg[2]:6.5,h=hub*.7;vwRisse(P,o,[[x+1,25.4-h,x+2.4,28-h,0]],0,0,0)}}
// Ärmel: quer über den Oberarm, bei Stufe 2 auch am Unterarm
function vwArm(P,o,X,Y,[sx,sy],[ex,ey],[hx,hy]){
  let d=1;if(vwFein(P)){const a=hfArmlage([hx,hy],o.sch);sx=a.sx;sy=a.sy;ex=a.ex;ey=a.ey;hx=a.X;hy=a.Y;X=hfDX(X);Y=hfDY(Y);d=1.6}
  const q=(a,b,k)=>a+(b-a)*k,riss=(a,b,c,e,k)=>[q(a,c,k)-d,q(b,e,k)-d,q(a,c,k)+d,q(b,e,k)+d,d>1&&o.wund>1?1:0];
  vwRisse(P,o,[riss(sx,sy,ex,ey,d>1?.8:.5),...(o.wund>1?[riss(ex,ey,hx,hy,.5)]:[])],X,Y,vwHart(o))}
// Nox und verwandelte Helden: Kratzer im Fell, an Stellen gemessen am Umriss
{const alt=hdMake;hdMake=function(o){
  if(!o.wund||bwArt(o)==='mensch')return alt(o);
  const{wund,...r}=o,P=alt(r),ho=P.ho,D=vwDecke(P);let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const k of D.keys()){const[x,y]=k.split(',').map(Number);a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y)}
  const w=c-a,h=d-b,rot=e=>gbMix(e,'#b03040',.62),hell=e=>gbMix(e,'#ffe0d0',.3);
  for(const[u,v,n]of wund>1?[[.38,.5,4],[.45,.48,5],[.52,.5,4],[.66,.58,3],[.3,.66,3]]:[[.4,.5,4],[.47,.5,3]])for(let i=0;i<n;i++){const x=Math.round(a+w*u+i*.6),y=Math.round(b+h*v+i);
    const e=D.get(x+','+y),f=D.get((x+1)+','+y);if(e&&e[0]==='#')P.push([x,y,1,1,rot(e)]);if(f&&f[0]==='#'&&i%2)P.push([x+1,y,1,1,hell(f)])}
  P.ho=ho;return P}}

/* ---------- Atem ---------- */
// kleine Wolke vor dem Mund bei jedem Ausatmen, ab und zu ein Schweißtropfen
function vwAtem(m,x,y){
  const b=m.bwL&&m.bwL.bw,at=b&&b.at||0;if(at&&!m.vwA&&!m.back){for(let i=0;i<3;i++)B.parts.push({x:x+1-i,y:y+6+rnd(-1,1),vx:rnd(-13,-7),vy:rnd(-5,-1),g:-3,t0:T0()+i*70,life:rnd(420,640),col:i?'#c8d4e4':'#eef4ff',sz:1});
    if(Math.random()<.35)B.parts.push({x:x+rnd(8,13),y:y-4,vx:rnd(2,7),vy:-10,g:70,t0:T0(),life:520,col:'#9ad0ff',sz:1})}
  m.vwA=at}
