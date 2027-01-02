// Sunseal · Gezeichnete Porträts im Anime-Stil: Helden, Nox und alle Leute der Grenzlande
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach unterwegs.js, vor start.js: alle Aussehen in LK und NF müssen schon da sein).
// Alles selbst gezeichnet, nur Kurven auf einem Raster von 640 x 600, keine Bilddateien. Karte und Kampf bleiben Pixelbilder.
//
// Helden stehen in ANIME. Alle anderen entstehen aus ihrem Eintrag in NF (nebenfiguren.js): Frisur, Bart, Hut, Kleidung und Gesicht heißen hier genauso.
// Eine neue Figur mit LK- und NF-Eintrag bekommt ihr Porträt also von selbst.
const ANIME={};
const aMix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const aRgb=(h,al)=>`rgba(${[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join()},${al})`;
// Haarfarben: tief, dunkel, mittel, hell, Spitze
const aHaar=(tief,dunkel,mittel,hell,spitze,glanz='#fff6d0')=>({v:[[0,dunkel],[.3,mittel],[.65,hell],[1,spitze]],h:[[0,tief],[.4,dunkel],[.75,mittel],[1,hell]],cap:[tief,dunkel,mittel],lo:aRgb(tief,.42),hi:aRgb(spitze,.42),sh:aRgb(tief,.3),glanz,tief,dunkel,mittel,hell,spitze});
function animeWerk(c,Z,oben){
  const W=640,H=600,x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);
  x.setTransform(c.width/W*Z,0,0,c.height/H*Z,-c.width/W*(330*Z-328),oben?c.height*(1-Z):0);x.lineCap=x.lineJoin='round';
  let sd=7;const M={x,INK:'#3a1a1c',keim:n=>{sd=n}},rnd=M.rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const lin=M.lin=(a,b,p,q,st)=>{const g=x.createLinearGradient(a,b,p,q);st.forEach(([o,f])=>g.addColorStop(o,f));return g};
  M.rad=(a,b,r,st)=>{const g=x.createRadialGradient(a,b,0,a,b,r);st.forEach(([o,f])=>g.addColorStop(o,f));return g};
  const cr=M.cr=(P,n=14)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],d=P[i+1],e=P[i+2]||d;for(let k=0;k<n;k++){const t=k/n,u=t*t,v=u*t;o.push([0,1].map(j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*u+(3*b[j]-a[j]-3*d[j]+e[j])*v)))}}o.push(P[P.length-1]);return o};
  const path=M.path=(P,zu)=>{x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));if(zu)x.closePath()};
  M.form=(P,f)=>{path(cr(P.concat([P[0]])),1);x.fillStyle=f;x.fill()};
  M.eck=(P,f)=>{path(P,1);x.fillStyle=f;x.fill()};
  M.clip=(P,fn)=>{x.save();path(cr(P.concat([P[0]])),1);x.clip();fn();x.restore()};
  const nrm=(L,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/d,(b[0]-a[0])/d]};
  const ink=M.ink=(P,w=3,f=M.INK,al=1,pr=t=>Math.pow(Math.sin(Math.PI*Math.min(1,t*.96+.03)),.6))=>{const L=cr(P),n=L.length-1,A=[],B=[];L.forEach((p,i)=>{const[a,b]=nrm(L,i),r=w/2*pr(i/n);A.push([p[0]+a*r,p[1]+b*r]);B.unshift([p[0]-a*r,p[1]-b*r])});path(A.concat(B),1);x.globalAlpha=al;x.fillStyle=f;x.fill();x.globalAlpha=1};
  M.spitz=t=>Math.pow(1-t,.55);
  M.PR=t=>Math.min(1,.55+t*2)*Math.pow(1-t,.62);M.PK=t=>Math.min(1,.2+t*2)*Math.pow(1-t,.5);M.PH=t=>Math.min(1,.6+t*1.6)*Math.pow(1-t,.85);M.PS=t=>Math.min(1,.8+t)*Math.pow(1-t,.75);
  const thin=L=>{const o=L.filter((_,i)=>i%7===0);o.push(L[L.length-1]);return o};
  M.lock=(P,w,q,o={})=>{if(M.zufall)P=P.map(([a,b],i)=>i?[a+(rnd()-.5)*M.zufall,b+(rnd()-.5)*M.zufall]:[a,b]);const L=cr(P),n=L.length-1,pr=o.pr||M.PR,A=[],B=[];L.forEach((p,i)=>{const[a,b]=nrm(L,i),r=w/2*pr(i/n);A.push([p[0]+a*r,p[1]+b*r]);B.push([p[0]-a*r,p[1]-b*r])});
    const U=A.concat([...B].reverse());path(U,1);x.fillStyle=lin(...P[0],...P[P.length-1],o.f||q[o.h?'h':'v']);x.fill();
    x.save();path(U,1);x.clip();const S=o.li?B:A,vz=o.li?-1:1;path(S.concat(L.map((p,i)=>{const[a,b]=nrm(L,i),r=w/2*pr(i/n)*.35*vz;return[p[0]+a*r,p[1]+b*r]}).reverse()),1);x.fillStyle=q.sh;x.fill();
    const N=Math.round((o.n??w/5)*.62);for(let k=0;k<N;k++){const u=rnd()*1.7-.85,s0=rnd()*.35,en=.6+rnd()*.4,he=rnd()>.5,Q=[];L.forEach((p,i)=>{const t=i/n;if(t<s0||t>en)return;const[a,b]=nrm(L,i),r=w/2*pr(t)*u;Q.push([p[0]+a*r,p[1]+b*r])});if(Q.length<4)continue;path(Q);x.strokeStyle=he?q.hi:q.lo;x.lineWidth=.9+rnd()*1.8;x.stroke()}
    x.restore();const d=o.iw||2.5;ink(thin(A),d,M.INK,.95);ink(thin(B),d*.7,M.INK,.85)};
  M.locks=(l,q,o={})=>l.forEach(p=>M.lock(p.slice(0,-1),p[p.length-1],q,o));
  // Zopf aus übereinanderliegenden Wülsten
  M.zopf=(P,w,q,n)=>{const L=cr(P,20),m=L.length-1;for(let k=n;k>=0;k--)for(const s of k%2?[1,-1]:[-1,1]){const i=Math.min(m,Math.round((k+(s>0?.5:0))/(n+1)*m)),[a,b]=nrm(L,i),t=i/m,r=w*(1-t*.35)/2,p=L[i],dx=-b,dy=a,ln=m?Math.hypot(L[m][0]-L[0][0],L[m][1]-L[0][1])/(n+1):20,tx=(L[Math.min(m,i+1)][0]-L[Math.max(0,i-1)][0]),ty=(L[Math.min(m,i+1)][1]-L[Math.max(0,i-1)][1]),d=Math.hypot(tx,ty)||1,ux=tx/d,uy=ty/d;
      const pt=(e,f)=>[p[0]+a*s*r*e+ux*ln*f,p[1]+b*s*r*e+uy*ln*f];const F=[pt(-.35,.75),pt(.15,-.5),pt(.8,-.55),pt(1.05,.05),pt(.7,.55),pt(.1,.9)];M.form(F,lin(...pt(1,-.3),...pt(-.3,.7),[[0,q.hell],[.5,q.mittel],[1,q.dunkel]]));
      for(const e of[.2,.5,.75])ink([pt(e-.35,.62),pt(e*.8,.0),pt(e,-.38)],1.5,e>.4?q.spitze:q.tief,.45);ink([pt(-.35,.75),pt(.15,-.5),pt(.8,-.55),pt(1.05,.05),pt(.7,.55),pt(.1,.9)],2.3)}};
  M.glanz=(q,o={})=>{const cx=o.x||334,cy=o.y||232,rx=o.rx||111,ry=o.ry||82,a0=o.a||1.08,a1=o.b||.86,al=o.al??1;x.save();x.globalCompositeOperation='soft-light';for(let i=0;i<34;i++){const t=i/33,a=Math.PI*(a0+a1*t),px=cx+Math.cos(a)*rx,py=cy+Math.sin(a)*ry,l=22+rnd()*22;ink([[px,py-l*.5],[px+Math.cos(a)*5,py],[px+Math.cos(a)*11,py+l*.6]],9,q.glanz,.95*al)}x.restore();
    for(let i=0;i<16;i++){const t=i/15,a=Math.PI*(a0+.03+(a1-.06)*t),px=cx+Math.cos(a)*rx,py=cy+Math.sin(a)*ry,l=8+rnd()*14;ink([[px,py-l*.5],[px+Math.cos(a)*7,py+l*.6]],3,q.glanz,.6*al)}};
  return M}

/* ---------- Gesicht ---------- */
const A_FRAU=[[222,250],[221,310],[230,366],[256,410],[296,444],[328,458],[352,446],[394,408],[422,362],[432,308],[432,250],[330,150]];
const A_MANN=[[220,250],[219,318],[227,376],[252,424],[298,460],[330,468],[358,461],[402,424],[426,374],[435,314],[434,250],[330,150]];
const A_AUGE={blau:['#0f2f66','#2a62b4','#5fa2e0','#bfe2ff'],tuerkis:['#0c3a5c','#1b7fa6','#3fc4d6','#a8f4ee'],gruen:['#0c3a24','#1f7f4a','#4cba6c','#c0f2b4'],bernstein:['#5a2a08','#b0660c','#eba62c','#ffe794'],braun:['#2a140a','#6a3c1a','#a8703a','#e6bc84'],violett:['#2a0f50','#6432a4','#a46ade','#e6c6ff'],eis:['#1c3a58','#4f8cb8','#96cae6','#e2f6ff']};
const A_KIND=[[220,256],[217,326],[228,382],[260,424],[300,446],[328,451],[356,445],[398,420],[430,376],[440,320],[437,256],[330,150]];
// Augenform: Höhe, Breite, Neigung (plus = äußerer Winkel tiefer)
const A_FORM={klar:[1,1,0],klein:[.84,.92,1],weich:[.98,1,4],schmal:[.8,1.02,-5],rund:[1.1,1.02,1],fein:[1,1,0]};
// Miene: Zahlen statt fester Bilder, damit js/lebendig.js weich von einem Gesicht zum anderen kommt.
// w Wut, t Trauer, f Freude, e Ernst (je 0..1) · auf Mund offen, rund Lippen (-1 breit, 1 rund), zahn zusammengebissene Zähne · zu Lider zu, lach zugekniffene Augen beim Lachen
// bx/by Blick, br Brauen hoch, tr Tränen (Lauf 0..1, -1 = keine) · neig/dx/dy Kopfhaltung
const A_RUHE={w:0,t:0,f:0,e:0,auf:0,rund:0,zahn:0,zu:0,lach:0,bx:0,by:0,br:0,tr:-1,neig:0,dx:0,dy:0};
const A_MIENE={wuetend:{w:1},traurig:{t:1},freundlich:{f:1},ernst:{e:1}};
const aMiene=(ex,talk,blink)=>ex&&typeof ex==='object'?ex:{...A_RUHE,...A_MIENE[ex],auf:talk?1:0,zu:blink?1:0};
const aZw=(a,b,t)=>a+(b-a)*t;
function aGesicht(M,o,G){
  const{x,ink,form,lin,rad,rnd,spitz,cr,path}=M,mann=o.mann&&!o.kind,br_=(o.breit||0)*.045,F=(o.kind?A_KIND:mann?A_MANN:A_FRAU).map(([a,b])=>[330+(a-330)*(1+(b>300?br_:br_*.5)),b]),fo=A_FORM[o.form||'klar'],
    h=o.haut||'#ffe6d6',hs=aMix(h,'#b8504a',.38),HL=aMix(h,'#8a3a2a',.6);
  if(o.ohren)for(const[s,ex0]of[[-1,220],[1,435]]){const p=(a,b)=>[ex0+s*a,b];form([p(-6,296),p(12,282),p(25,292),p(24,324),p(14,356),p(-2,368)],lin(...p(-6,320),...p(26,320),[[0,hs],[1,h]]));ink([p(-6,296),p(12,282),p(25,292),p(24,324),p(14,356),p(-2,368)],3);ink([p(4,300),p(15,298),p(16,318),p(6,338)],2,HL,.7)}
  form(F,lin(222,240,432,440,[[0,aMix(h,'#ffffff',.4)],[.55,h],[1,aMix(h,'#d87860',.24)]]));
  M.clip(F,()=>{form([[436,250],[420,300],[412,356],[388,406],[336,450],[330,480],[470,460],[470,300]],aRgb(hs,.55));
    if(o.pony===2);else if(o.pony!==0)form([[210,150],[214,286],[246,300],[262,274],[300,312],[322,280],[352,318],[372,276],[408,300],[424,276],[450,300],[450,150]],aRgb(hs,.55));else form([[210,130],[216,240],[270,206],[330,200],[396,206],[440,250],[450,130]],aRgb(hs,.6));
    if(mann)form([[232,370],[262,400],[272,440],[230,450]],aRgb(hs,.3));
    const w=(mann?.13:.26)+G.f*.14+G.w*.12+G.lach*.08;for(const[a,b]of[[256,366],[398,364]]){x.fillStyle=rad(a,b,40,[[0,`rgba(255,104,90,${w})`],[1,'rgba(255,120,100,0)']]);x.fillRect(a-44,b-44,88,88)}
    // Schatten über der Stirn, wenn jemand zornig ist
    if(G.w>.02){x.fillStyle=lin(0,200,0,352,[[0,`rgba(46,12,66,${.5*G.w})`],[.55,`rgba(60,14,60,${.26*G.w})`],[1,'rgba(60,14,60,0)']]);x.fillRect(200,130,260,230)}});
  ink([[221,300],...F.slice(2,9),[433,300]],mann?4.2:3.8,M.INK,1,t=>.5+.7*Math.sin(Math.PI*t));
  if(o.vor)o.vor(M);
  let ac=Array.isArray(o.auge)?o.auge:A_AUGE[o.auge||'blau'];const LI=o.lid||'#241014',ho=(mann?.56:o.kind?.82:.76)*(o.offen||1)*fo[0],ay=o.kind?8:0,z=aZw,schmal=1-.17*G.w-.1*G.e-.09*G.t;
  const auge=(cx,cy,s,w)=>{const X=u=>cx+s*u*w,O=v=>cy-v*ho*schmal,k=-11*G.w+9*G.t+fo[2],zu=G.zu*(1-G.lach),L=G.lach,u0=mann?.8:1;
    if(zu>.93||L>.93){const P=L>.93?[[X(-36),cy+12],[X(-16),cy-4],[X(10),cy-6],[X(40),cy+9]]:[[X(-36),cy+6],[X(-14),cy+15],[X(12),cy+15],[X(39),cy+2-k*.4]];ink(P,7,LI);if(!mann)for(const[a,b]of[[30,14],[38,8]])ink([[X(a),cy+8],[X(a+9),cy+b]],3.4,LI,1,spitz);
      if(L<=.93)ink([[X(-26),z(O(27),cy+2,.6)],[X(-4),z(O(38),cy+2,.6)],[X(20),z(O(36),cy+2,.6)],[X(34),z(O(25),cy+2,.6)]],1.9,HL,.5);return}
    // Das obere Lid fällt zum unteren, beim Lachen schiebt sich das untere nach oben
    const zuY=[7,12,15,14,7,2],lachY=[11,2,-5,-4,3,9],nieder=(y,i)=>z(z(y,cy+zuY[i],zu),cy+lachY[i],L),heb=Math.min(1,G.f*.34+L);
    const ob=[[X(-35),cy+7-k*.3],[X(-25),O(15)-k*.9],[X(-5),O(28)-k*.5],[X(17),O(27)+k*.3],[X(33),O(12)+k*.7],[X(40),cy+1+k*.6]].map(([a,b],i)=>[a,nieder(b,i)]),
      un=[[30,18,6],[10,26,-1],[-12,24,1],[-29,16,8]].map(([u,v,l])=>[X(u),z(cy+z(v*u0,l+4,heb),cy+Math.min(v*u0,16),zu)]);
    x.save();path(cr(ob.concat(un,[ob[0]])),1);x.fillStyle=lin(0,cy-28,0,cy+28,[[0,'#cfc4d6'],[.4,'#fbf8fc'],[1,'#ffffff']]);x.fill();x.clip();
    const ix=X(1)+2+G.bx,iy=cy+(mann?2:1)+G.by,rx=mann?18.5:21,ry=mann?22.5:26.5;x.save();x.translate(ix,iy);x.scale(rx/ry,1);
    x.beginPath();x.arc(0,0,ry,0,7);x.fillStyle=lin(0,-ry,0,ry,[[0,ac[0]],[.38,ac[1]],[.7,ac[2]],[1,ac[3]]]);x.fill();
    for(let i=0;i<46;i++){const a=i/46*6.283,r0=9+rnd()*4,r1=ry-4-rnd()*7;x.beginPath();x.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);x.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);x.strokeStyle=i%2?aRgb(ac[3],.42):aRgb(ac[0],.42);x.lineWidth=1.3;x.stroke()}
    x.beginPath();x.arc(0,0,ry-1.4,0,7);x.strokeStyle=aMix(ac[0],'#000000',.3);x.lineWidth=3;x.stroke();x.beginPath();x.arc(0,-1,(mann?8.4:10)*(1-.2*G.w)*(1-.09*(o.kalt||0)),0,7);x.fillStyle='#0a0c18';x.fill();
    x.beginPath();x.ellipse(0,ry*.62,14,7,0,0,7);x.fillStyle=aRgb(ac[3],.45);x.fill();x.restore();
    path(cr(ob).concat(cr(ob.map(([a,b])=>[a,b+(mann?8:11)])).reverse()),1);x.fillStyle='rgba(30,16,50,.42)';x.fill();
    // Glanzlichter bleiben beim Blick zur Seite fast stehen
    const lx=X(1)+2+G.bx*.55,ly=cy+(mann?2:1)+G.by*.55;x.fillStyle=`rgba(255,255,255,${1-.19*(o.kalt||0)})`;x.beginPath();x.ellipse(lx-7,ly-(mann?5:7),mann?4.4:5.6,mann?5:6.8,-.3,0,7);x.fill();x.beginPath();x.arc(lx+8,ly+(mann?8:11),mann?2.3:3,0,7);x.fill();
    if(G.t>.02){x.fillStyle=`rgba(225,250,255,${.85*G.t})`;x.beginPath();x.ellipse(ix-G.bx,z(cy+24*u0,cy+15,zu),19,5.4*G.t,0,0,7);x.fill()}x.restore();
    ink(ob,mann?6.4:7.6,LI,1,t=>.42+t*.75-Math.max(0,t-.86)*4);ink([...un].reverse(),2.2+heb*1.2,HL,.8);
    if(!mann)for(const[a,v,da,dh]of[[22,24,10,11],[31,14,12,9],[37,5,12,5]]){const y=z(z(O(v),cy+9,zu),cy+4,L)+k*.5,d=dh*(1-zu*.4);ink([[X(a),y],[X(a+da*.6),y+d*.4],[X(a+da),y+d]],4.4,LI,1,spitz)}
    const f=zu*.6+L*.4;ink([[X(-26),z(O(27),cy+2,f)-k*.8],[X(-4),z(O(38),cy+2,f)-k*.4],[X(20),z(O(36),cy+2,f)+k*.3],[X(34),z(O(25),cy+2,f)+k*.7]],1.9,HL,.7)};
  auge(273,318+ay,-1,(mann?.94:o.kind?1.04:.98)*fo[1]);if(o.auge2)ac=A_AUGE[o.auge2];M.keim(4711);auge(384,316+ay,1,(mann?.9:o.kind?.99:.92)*fo[1]);if(o.alt)aFalten(M,o,HL);
  // Zornesfalten über der Nase
  if(G.w>.3)for(const[a,s]of[[322,1],[338,-1]])ink([[a,276+ay],[a+s*3,288+ay],[a+s,302+ay]],2.8,HL,.8*G.w);
  // Nase und Mund
  if(mann){form([[334,350],[348,384],[330,390]],aRgb(hs,.8));ink([[336,330],[340,360],[348,382],[334,391]],2.8,HL,.95);ink([[318,386],[325,391]],2.4,HL,.8)}
  else{form([[331,366],[342,382],[329,386]],aRgb(hs,.85));ink([[334,352],[338,374],[329,385]],2.2,HL,.9);ink([[319,384],[324,387]],2,HL,.6)}
  const my=mann?424:o.kind?410:413,lp=o.lippe,b0=mann?1.12:o.kind?.86:1,sp=o.spott?-8*Math.max(0,1-G.w-G.t):0,A=G.auf,Zn=G.zahn*(1-Math.min(1,A*3)),br=Math.max(0,-G.rund),ru=Math.max(0,G.rund);
  if(A>.1||Zn>.1){const h=Math.max(A,Zn*.62),v=(12+7*G.f+8*G.w+ru*3-br*3)*h,b=z(24,(15+11*G.f+5*G.w+br*6-ru*5+Zn*9),Math.min(1,h*2))*b0,eck=-6*G.f*(1-A*.4)+5*G.t+3*Zn,o_=my-ru*2;
    const P=[[329-b,o_-2+eck],[329,o_-4],[329+b,o_-3+eck+sp*.5],[329+b*.6,o_+v*.75],[329,o_+v],[329-b*.6,o_+v*.75]];form(P,'#6c1c26');
    if(Zn>.1){M.clip(P,()=>{x.fillStyle='#fffdf6';x.fillRect(329-b,o_-8,b*2,v+14);ink([[329-b,o_+v*.42+eck*.5],[329,o_+v*.36],[329+b,o_+v*.42+eck*.5]],2.6,M.INK,.75,()=>1);for(let i=-3;i<4;i++)ink([[329+i*b*.27,o_-6],[329+i*b*.26,o_+v]],1.4,M.INK,.4,()=>1)})}
    else{if(v>4)M.clip(P,()=>{form([[329-b*.55,o_+v*.55],[329,o_+v*.35],[329+b*.55,o_+v*.55],[329,o_+v*1.05]],'#e0706e');const zn=Math.min(1,G.f+G.w+br*.8);if(zn>.15)form([[329-b*.8,o_-3],[329,o_-6],[329+b*.8,o_-4],[329+b*.62,o_+3.4*zn],[329,o_+4.2*zn],[329-b*.62,o_+3.4*zn]],'#fff')})}
    if(lp)ink([[329-b*.7,o_+v*.8],[329,o_+v+3],[329+b*.7,o_+v*.8]],5,lp,.85);ink([[329-b-3,o_-1+eck],[329-6,o_-4],[329+6,o_-4],[329+b+3,o_-1+eck+sp*.5]],lp?4.4:3,lp?aMix(lp,'#300010',.4):M.INK);if(Zn>.1||br>.3)ink([[329-b*.8,o_+v*.6+eck*.4],[329,o_+v+1],[329+b*.8,o_+v*.6+eck*.4]],2.4,M.INK,.8)}
  else{const k=-9*G.f+9*G.t+7*G.w+G.e,F1=3*G.f,m=[[304-F1,my+k],[318,my+F1],[328,my+z(2,5,G.f)-4*Math.min(1,G.t+G.w)],[339,my+F1],[355+F1,my-1+k+sp]];if(lp){form([[310,my+1],[322,my-5],[329,my-3],[336,my-5],[348,my+1],[329,my+3]],aRgb(lp,.9));form([[312,my+3],[329,my+4],[347,my+2],[339,my+12],[329,my+14],[319,my+12]],aRgb(aMix(lp,'#ff9a8a',.3),.9))}else if(!mann)form([[316,my+5],[329,my+4],[342,my+5],[338,my+12],[329,my+14],[320,my+12]],'rgba(232,112,106,.42)');ink(m,mann?3.6:3.2);if(G.f>.3)for(const[a,s]of[[304-F1,-1],[355+F1,1]])ink([[a+s*3,my+k-5],[a+s*6,my+k+1],[a+s*3,my+k+6]],2,HL,.7*G.f)}
  {const u=A>.1||Zn>.1?Math.max(0,A*(14+8*G.w)-8):0;ink([[320,my+18+u],[329,my+20+u],[338,my+18+u]],1.8,HL,.5)}
  // Tränen: erst steht eine am Lid, dann laufen beide über die Wangen und hinterlassen eine Spur
  if(G.t>.3){const al=Math.min(1,(G.t-.3)*2);for(const[Q,vor]of[[[[256,340],[251,366],[256,392],[272,418]],0],[[[401,338],[405,362],[398,390],[382,416]],-.34]]){
    const t=G.tr<0?(vor?-1:.1):G.tr*1.34+vor;if(t<=0)continue;const L=cr(Q.map(([a,b])=>[a,b+ay]),12),n=L.length-1,i=Math.min(n,Math.max(2,Math.round(t*n)));
    if(t>.14)ink(L.slice(0,i+1).filter((_,q)=>q%4===0||q===i),6.4,'#e8faff',.6*al,q=>.35+q*.65);
    if(t<1){const[a,b]=L[i],g=Math.min(1,t*6)*7.6;x.globalAlpha=al;x.beginPath();x.moveTo(a,b-g*1.9);x.quadraticCurveTo(a+g*1.2,b,a,b+g);x.quadraticCurveTo(a-g*1.2,b,a,b-g*1.9);x.fillStyle='#c4f0ff';x.fill();x.lineWidth=1.4;x.strokeStyle='#5a9ac0';x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(a-g*.25,b-g*.1,g*.3,0,7);x.fill();x.globalAlpha=1}}}
  if(o.freck)for(const[a,b]of[[258,356],[272,362],[287,357],[266,371],[282,373],[366,360],[380,355],[394,361],[374,370],[389,372]]){x.beginPath();x.arc(a,b+ay,2.2,0,7);x.fillStyle=aRgb(aMix(h,'#a03a1c',.62),.7);x.fill()}
  const nb=(P)=>{ink(P,6,aMix(h,'#a03a30',.62),.9);ink(P,2.4,aMix(h,'#ffffff',.4),.9)};
  if(o.narbe)nb([[300,356],[330,364],[360,354]]);if(o.narbe2){nb([[392,238],[398,262],[402,284]]);nb([[396,350],[400,372],[409,396]])}
  if(o.stoppel)M.keim(31),M.clip(F,()=>{for(let i=0;i<520;i++){const a=228+rnd()*200,b=372+rnd()*92;if(Math.abs(a-329)<30&&b<436&&b>402||b<400&&Math.abs(a-329)<62)continue;x.fillStyle=aRgb(aMix(h,'#2a2430',.72),.4);x.fillRect(a,b,2,3.4)}});
  if(o.nach)o.nach(M)}
// Altersfalten: Stirn, Augenwinkel, Wangen
function aFalten(M,o,f){const{ink}=M;for(const s of[-1,1]){const p=(a,b)=>[329+s*a,b];ink([p(20,384),p(34,398),p(38,418)],2.4,f,.62);ink([p(36,346),p(54,352),p(74,346)],2,f,.5);
  if(o.alt>1){ink([p(98,322),p(108,330)],2,f,.6,()=>1);ink([p(98,332),p(105,342)],2,f,.6,()=>1);ink([p(66,378),p(74,398),p(66,420)],2,f,.42)}}
  if(o.alt>1){ink([[290,236],[330,230],[372,236]],2,f,.45);ink([[296,254],[330,249],[366,254]],2,f,.4)}}
function aBrauen(M,o,G){const ky=(o.kind?6:0)-G.br*9,m0=Math.max(0,1-G.w-G.t-G.f-G.e),br=[27*G.w-21*G.t+11*G.e-9*G.f+m0,-15*G.w+13*G.t-8*G.f],m=o.mann,w=(o.braue||1)*(m?10:7),f=o.brauf,dy=m?14:6;
  M.ink([[304,276+dy+ky+br[0]],[280,266+dy+ky+br[0]*.4],[236,272+dy+ky+br[1]]],w,f,.88,t=>1-t*.75);M.ink([[354,275+dy+ky+br[0]],[378,265+dy+ky+br[0]*.4],[419,271+dy+ky+br[1]]],w,f,.88,t=>1-t*.75)}
function aHals(M,h,mann){const s=aMix(h,'#a8483c',.36),b=mann===1?22:mann===2?-14:0;M.form([[284-b,400],[286-b,470],[262-b,530],[330,580],[404+b,530],[380+b,470],[380+b,400]],M.lin(280,430,392,520,[[0,s],[.45,aMix(h,'#b8504a',.12)],[1,aMix(h,'#a8483c',.45)]]));M.form([[287-b,428],[330,480],[379+b,424],[378+b,466],[336,502],[289-b,470]],aRgb(aMix(h,'#802a34',.6),.42));M.ink([[286-b,430],[287-b,472],[272-b,510]],3);M.ink([[381+b,424],[380+b,472],[394+b,508]],3)}

/* ---------- Kleidung ---------- */
const aKnopf=(M,a,b,r)=>{const x=M.x;x.beginPath();x.arc(a,b,r+2.4,0,7);x.fillStyle=M.INK;x.fill();x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=M.rad(a-r*.35,b-r*.4,r*1.6,[[0,'#fffbe0'],[.35,'#ffd95c'],[1,'#b87210']]);x.fill()};
const aSiegel=(M,a,b,r)=>{const x=M.x;x.save();x.translate(a,b);x.fillStyle='#8a5410';for(let i=0;i<12;i++){x.rotate(Math.PI/6);x.beginPath();x.moveTo(-r*.28,-r*.95);x.lineTo(0,-r*1.6);x.lineTo(r*.28,-r*.95);x.fill()}x.restore();aKnopf(M,a,b,r);x.beginPath();x.arc(a,b,r*.58,0,7);x.strokeStyle='#a86a10';x.lineWidth=2;x.stroke()};
const A_SCH=[[250,512],[180,536],[104,566],[60,660],[600,660],[560,566],[484,536],[414,512],[334,556]];
const aSchulter=(M,f,m)=>{const k=m?26:0,S=A_SCH.map(([a,b],i)=>i<4?[a-k,b-(i&&m?8:0)]:i<8?[a+k,b-(m&&i<7?8:0)]:[a,b]);M.form(S,f);M.ink(S.slice(0,4),3.6);M.ink(S.slice(4,8),3.6);return S};
const aKleid={
  robe(M,o){const c=o.c,z=o.trim,S=aSchulter(M,M.lin(120,520,540,620,[[0,aMix(c,'#ffffff',.45)],[.5,c],[1,aMix(c,'#3a3060',.36)]]));
    for(const P of[[[200,548],[214,580],[208,620]],[[150,570],[172,596],[170,630]],[[462,546],[450,580],[458,620]],[[520,572],[496,600],[500,630]]])M.ink(P,2.4,M.INK,.5);
    for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b],Q=[p(74,474),p(98,500),p(62,552),p(10,604),p(-6,586),p(38,540),p(62,508)];M.form(Q,M.lin(...p(90,490),...p(0,600),[[0,aMix(z,'#ffffff',.3)],[.6,z],[1,aMix(z,'#101030',.35)]]));M.ink(Q.concat([Q[0]]),2.8);M.ink([p(80,498),p(50,546),p(4,592)],2,aMix(z,'#ffffff',.5),.7)}
    aKnopf(M,334,586,13)},
  leder(M,o){const c=o.c;aSchulter(M,M.lin(120,520,540,620,[[0,aMix(c,'#ffe0b0',.28)],[.5,c],[1,aMix(c,'#140a18',.5)]]),o.mann);
    for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b],k=o.mann?18:0,Q=[p(66+k,468),p(92+k,486),p(128+k,536),p(70,584),p(6,612),p(28,560),p(52+k*.6,516)];M.form(Q,M.lin(...p(120,480),...p(10,610),[[0,aMix(c,'#ffe0b0',.34)],[.55,aMix(c,'#ffe0b0',.08)],[1,aMix(c,'#140a18',.45)]]));M.ink(Q.concat([Q[0]]),3);for(let i=0;i<8;i++){const t=i/7;M.ink([p(114+k-t*52-(t*t)*8,532+t*44),p(108+k-t*52-(t*t)*8,528+t*44)],2.4,aMix(c,'#ffe8c0',.6),.8,()=>1)}}
    for(const[a,b]of[[196,556],[206,592],[474,556],[464,592]])M.ink([[a,b],[a-3,b+16]],2.4,aMix(c,'#ffe8c0',.6),.7,()=>1);aKnopf(M,256-(o.mann?6:0),556,11)},
  kette(M,o){const g=aMix(o.c||'#a0a6b2','#c4cad8',.3),z=o.trim||'#e8b43c';const S=A_SCH.map(([a,b],i)=>i&&i<3?[a+14,b+10]:i>4&&i<7?[a-14,b+10]:[a,b]);M.form(S,M.lin(120,520,540,620,[[0,aMix(g,'#ffffff',.6)],[.5,g],[1,aMix(g,'#14103a',.42)]]));M.clip(S,()=>{for(let r=0;r<12;r++)for(let i=0;i<48;i++){const a=80+i*11+(r%2?5.5:0),b=506+r*9;M.x.beginPath();M.x.arc(a,b,5,.2,2.9);M.x.strokeStyle='rgba(50,52,84,.75)';M.x.lineWidth=1.8;M.x.stroke();M.x.beginPath();M.x.arc(a,b-1,4,3.6,5.4);M.x.strokeStyle='rgba(255,255,255,.55)';M.x.lineWidth=1.3;M.x.stroke()}});M.ink(S.slice(0,4),3);M.ink(S.slice(4,8),3);
    const T=[[270,528],[398,528],[416,680],[252,680]];M.eck(T,M.lin(252,0,416,0,[[0,aMix(o.tab,'#8ab0ff',.35)],[.5,o.tab],[1,aMix(o.tab,'#080430',.45)]]));for(const s of[-1,1]){M.ink([[334+s*64,526],[334+s*80,660]],9,M.INK,1,()=>1);M.ink([[334+s*64,526],[334+s*80,660]],5.5,z,1,()=>1)}}
};
// Tuch um den Hals
const aTuch=(M,c,m)=>{const q={sh:aRgb(aMix(c,'#1a0418',.6),.4)},k=m?16:0,g=[[0,aMix(c,'#ffd0a0',.35)],[.5,c],[1,aMix(c,'#200414',.5)]];
  M.form([[262-k,470],[236-k,500],[250-k,540],[334,574],[420+k,540],[430+k,496],[402+k,468],[380,500],[334,518],[288,502]],M.lin(240,480,430,560,g));M.ink([[262-k,470],[236-k,500],[250-k,540],[334,574],[420+k,540],[430+k,496],[402+k,468]],3.6);M.ink([[262-k,470],[288,502],[334,518],[380,500],[402+k,468]],3);
  for(const P of[[[246-k,498],[286,534],[340,546],[414+k,520]],[[256-k,526],[300,552],[350,560]],[[424+k,504],[390,532],[350,540]]])M.ink(P,2.4,M.INK,.65);M.ink([[252-k,490],[290,522],[340,534]],3,aMix(c,'#ffe0c0',.6),.5)};

/* ---------- Figuren ---------- */
const aKappe=(M,q,K,um)=>{M.form(K,M.lin(300,60,320,300,[[0,q.dunkel],[.35,q.mittel],[.7,q.dunkel],[1,q.tief]]));if(um)M.ink(um,4)};
const A_KAPPE=[[206,330],[190,230],[214,146],[264,84],[338,54],[412,84],[450,146],[466,236],[452,330],[436,262],[414,208],[352,150],[300,196],[240,240],[220,280]];
const A_UM=[[198,300],[190,226],[213,146],[263,83],[338,53],[413,83],[451,146],[467,236],[462,300]];

ANIME.kael={mann:1,haut:'#fbd9b8',auge:'bernstein',brauf:'#8a5a14',ohren:1,pony:0,q:aHaar('#8a5210','#c88a22','#eebb42','#ffdf78','#fff2b8'),
  hinten(M,q){M.form([[212,330],[196,220],[230,110],[330,56],[430,104],[464,220],[444,340]],q.dunkel);M.locks([[[430,250],[456,320],[452,380],[474,424],34],[[226,250],[206,320],[212,366],[196,404],28]],q,{h:1})},
  vorn(M,q){aKappe(M,q,[[212,300],[196,226],[212,140],[256,80],[334,48],[412,74],[456,140],[466,226],[448,306],[438,250],[420,206],[380,186],[330,180],[270,190],[236,224],[222,262]]);
    M.locks([[[218,196],[204,240],[212,290],[208,342],34],[[448,190],[462,240],[450,290],[456,344],34]],q,{n:8});
    // nach hinten gekämmt: Büschel vom Haaransatz nach oben und hinten
    M.locks([[[424,232],[452,190],[462,140],[442,92],50],[[230,236],[204,190],[206,130],[244,80],50],[[398,206],[430,160],[434,110],[404,58],58],[[252,212],[230,160],[246,106],[290,56],56],[[364,194],[392,146],[392,98],[360,40],60],[[284,200],[270,150],[290,96],[336,40],60],[[324,194],[330,140],[348,92],[390,34],58]],q,{n:13,pr:t=>Math.min(1,.5+t*2)*Math.pow(1-t,.42)});
    M.glanz(q,{y:212,ry:92,rx:100,a:1.14,b:.72,al:.8});
    M.locks([[[322,186],[276,196],[244,240],[250,312],30],[[330,184],[298,210],[280,250],[288,292],22],[[336,184],[352,206],[366,232],[362,262],16]],q,{n:4,iw:2.2})}};

ANIME.cassian={mann:1,haut:'#fcdcc0',auge:'blau',brauf:'#3a2012',ohren:1,offen:1.12,q:aHaar('#2a140c','#4e2c18','#7a4a28','#a8703e','#d2a068','#ffe6c0'),
  hinten(M,q){M.form([[222,300],[200,220],[230,110],[330,56],[430,104],[456,220],[432,300]],q.tief)},
  // Kettenkragen und goldene Schulterstücke des Hauptmanns
  schmuck(M,F){if(F.a.t!=='kette')return;
    M.form([[256,478],[246,520],[334,566],[422,520],[414,476],[386,506],[334,524],[284,508]],M.lin(250,0,420,0,[[0,'#e6eaf4'],[.5,'#aab0c2'],[1,'#6c7290']]));M.ink([[256,478],[246,520],[334,566],[422,520],[414,476]],3.4);M.ink([[256,478],[284,508],[334,524],[386,506],[414,476]],2.6);for(let i=0;i<13;i++)M.ink([[256+i*13,498+Math.sin(i/12*3.14)*26],[260+i*12.4,514+Math.sin(i/12*3.14)*32]],1.8,M.INK,.4);
    for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b];for(let i=0;i<13;i++){const a=112+i*10.5;M.ink([p(a,556+i*1.6),p(a+4,600+i*2)],8,M.INK,1,()=>1);M.ink([p(a,556+i*1.6),p(a+4,598+i*2)],5,i%2?'#f0be48':'#c88a20',1,()=>1)}
      const E=[p(98,540),p(130,518),p(200,526),p(248,556),p(240,580),p(170,564),p(110,566)];M.form(E,M.lin(...p(110,520),...p(240,580),[[0,'#fff0b0'],[.4,'#f0b83c'],[1,'#a86a14']]));M.ink(E.concat([E[0]]),3.2);M.ink([p(116,546),p(170,544),p(236,568)],2.2,'#fff6d0',.8)}},
  vorn(M,q){aKappe(M,q,A_KAPPE);M.locks([[[220,180],[204,240],[214,290],[210,340],36],[[446,180],[464,240],[450,290],[454,342],36]],q,{n:8});
    M.locks([[[300,66],[232,96],[204,170],[206,280],62],[[304,66],[410,84],[462,150],[458,276],64],[[298,70],[250,120],[226,180],[232,264],58],[[306,70],[396,112],[438,180],[434,268],62],[[300,74],[276,130],[256,190],[268,250],50],[[308,72],[372,120],[410,184],[396,268],62],[[306,76],[346,134],[372,196],[352,270],58],[[296,80],[276,140],[284,200],[290,262],44],[[302,78],[316,140],[326,196],[308,264],50]],q,{n:13,pr:M.PK});
    M.glanz(q,{y:224});M.ink(A_UM,4);M.lock([[306,64],[300,40],[322,26]],14,q,{n:2})}};

ANIME.brann={mann:1,haut:'#e6b48c',auge:'braun',brauf:'#2e1a0e',braue:1.6,ohren:0,offen:.88,q:aHaar('#24120a','#4a2c18','#74492a','#a06c40','#c89a66','#ffe0b4'),
  hinten(M,q){M.form([[222,330],[190,240],[220,110],[330,60],[440,104],[472,240],[434,330]],q.tief);
    for(let i=0;i<15;i++){const a=Math.PI*(.96+1.08*i/14),co=Math.cos(a),si=Math.sin(a),l=i%2?92:122;M.lock([[334+co*96,236+si*120],[334+co*(140+l*.2),240+si*(150+l*.2)],[334+co*(140+l*.62)+8*(i%3-1),244+si*(142+l*.55)]],64,q,{h:1,n:10,pr:M.PS})}},
  nach(M){const w='#f0c0a4';M.ink([[250,244],[262,282],[270,304]],6,'#a84c3c',.9);M.ink([[250,244],[262,282],[270,304]],2.6,w,.9);M.ink([[272,344],[276,372],[284,398]],6.4,'#a84c3c',.9);M.ink([[272,344],[276,372],[284,398]],2.6,w,.9)},
  bart(M,q,ex,talk){M.form([[218,270],[232,340],[250,392],[286,408],[300,440],[329,448],[358,440],[372,406],[410,390],[424,340],[438,270],[444,350],[420,430],[370,500],[330,530],[288,500],[234,430],[212,350]],q.dunkel);
    M.locks([[[222,262],[218,350],[238,420],[262,470],40],[[436,262],[440,350],[416,420],[392,470],40],[[232,386],[246,436],[276,480],[296,520],46],[[424,386],[410,436],[380,480],[360,520],46],[[262,424],[276,464],[300,506],[318,550],50],[[396,424],[382,464],[356,506],[338,550],50],[[300,446],[310,484],[322,522],[330,572],50],[[356,446],[348,484],[338,520],[332,566],44]],q,{n:11,pr:t=>Math.min(1,.12+t*3.2)*Math.pow(1-t,.7)});M.ink([[312,448],[329,452],[346,447]],4,q.tief,.8);
    const d=talk?-3:0;for(const s of[-1,1])M.lock([[331+s*2,401+d],[331+s*26,404+d],[331+s*46,418+d],[331+s*62,446+d]],28,q,{n:6,pr:t=>Math.min(1,.25+t*3.5)*Math.pow(1-t,.6)})},
  vorn(M,q){aKappe(M,q,A_KAPPE);
    M.locks([[[260,110],[214,130],[180,170],[132,186],60],[[420,110],[458,130],[490,166],[534,180],60],[[290,90],[250,70],[226,40],[196,20],60],[[390,90],[420,66],[440,40],[474,14],60],[[330,90],[326,54],[312,24],[318,-14],62],[[366,92],[374,58],[384,30],[404,0],54],[[226,180],[200,230],[196,290],[166,336],46],[[446,180],[470,230],[470,290],[500,334],46]],q,{n:10,pr:M.PS});
    M.locks([[[270,96],[232,150],[222,206],[214,272],56],[[404,96],[438,150],[444,206],[452,270],56],[[296,90],[262,150],[256,200],[240,256],52],[[380,90],[412,150],[414,206],[424,256],52],[[320,88],[296,150],[290,200],[280,248],50],[[354,88],[380,150],[384,200],[390,250],50],[[338,88],[334,150],[332,204],[326,254],50]],q,{n:11,pr:M.PK});M.glanz(q,{y:214,ry:74,al:.7})}};

const aBlume=(M,cx,cy,r,f)=>{for(let i=0;i<5;i++){const a=i/5*6.283-1.2,p=[cx+Math.cos(a)*r,cy+Math.sin(a)*r];M.x.save();M.x.translate(...p);M.x.rotate(a);M.x.beginPath();M.x.ellipse(0,0,r*.92,r*.66,0,0,7);M.x.fillStyle=M.lin(-r,0,r,0,[[0,aMix(f,'#8a6a90',.4)],[1,f]]);M.x.fill();M.x.lineWidth=2.4;M.x.strokeStyle=M.INK;M.x.stroke();M.x.restore()}aKnopf(M,cx,cy,r*.42)};
ANIME.lyra={haut:'#ffe2cc',auge:'gruen',brauf:'#8a2c1a',q:aHaar('#7a1a18','#b4352a','#dc5a44','#f48a6a','#ffc0a0','#fff0e0'),
  hinten(M,q){M.form([[212,300],[200,190],[250,96],[334,60],[424,96],[470,190],[484,330],[500,470],[486,600],[400,600],[300,560],[210,500]],q.tief);
    M.locks([[[440,190],[486,310],[500,430],[548,560],70],[[452,250],[482,380],[486,500],[520,620],80],[[430,300],[452,430],[446,540],[470,650],84],[[410,340],[420,460],[410,560],[420,660],66]],q,{h:1,n:15})},
  nach(M){for(const[a,b]of[[262,352],[276,358],[290,354],[270,366],[284,368],[364,356],[378,352],[392,358],[372,366],[386,368],[318,362],[340,364]]){M.x.beginPath();M.x.arc(a,b,2.2,0,7);M.x.fillStyle='rgba(176,84,56,.62)';M.x.fill()}},
  vorn(M,q){aKappe(M,q,A_KAPPE);M.lock([[232,170],[204,250],[202,330],[200,410]],56,q,{n:12,pr:t=>Math.min(1,.4+t*2)*(1-t*.28)});
    M.locks([[[440,150],[466,250],[462,350],[446,450],[474,560],56],[[452,200],[480,310],[484,410],[506,520],40]],q,{n:16});
    M.locks([[[336,62],[262,96],[214,180],[204,336],60],[[344,62],[418,96],[460,190],[458,340],58],[[334,70],[262,120],[228,200],[216,312],56],[[346,70],[414,120],[446,204],[444,316],58],[[336,74],[290,132],[256,204],[244,296],54],[[346,74],[392,132],[420,204],[430,300],52],[[338,78],[314,146],[286,210],[284,284],48],[[346,78],[366,146],[396,210],[400,290],50],[[342,80],[342,150],[334,220],[312,290],44],[[344,82],[352,150],[366,216],[366,282],32]],q,{n:13,pr:M.PK});
    M.glanz(q);M.ink(A_UM,4);
    // Zopf über der linken Schulter
    M.zopf([[200,376],[196,430],[206,490],[220,556]],62,q,6);
    M.lock([[222,566],[222,600],[206,640]],44,q,{n:9});M.form([[200,548],[222,556],[244,550],[242,572],[220,578],[200,570]],'#4f9b62');M.ink([[200,548],[222,556],[244,550],[242,572],[220,578],[200,570],[200,548]],2.6);
    aBlume(M,436,148,18,'#ffffff')}};

ANIME.ivette={haut:'#fff0e4',auge:'blau',brauf:'#1e1626',q:aHaar('#0e0a16','#1e1a2c','#343048','#5a5a80','#8a90bc','#c8d4ff'),
  hinten(M,q){M.form([[200,420],[180,250],[220,110],[334,56],[444,108],[486,250],[468,420],[400,470],[270,470]],q.tief)},
  vorn(M,q,F){aKappe(M,q,A_KAPPE);
    const B=t=>Math.min(1,.5+t*1.4)*(t<.86?1:Math.max(0,1-(t-.86)*6));
    M.locks([[[246,150],[190,240],[178,350],[222,456],72],[[424,150],[478,240],[490,350],[444,456],72],[[234,170],[204,260],[200,350],[240,444],50],[[438,170],[464,260],[468,350],[428,444],50]],q,{n:16,pr:B});
    M.locks([[[336,62],[262,92],[206,170],[196,300],60],[[340,62],[416,92],[466,170],[474,300],60]],q,{n:14,pr:M.PK});
    // gerader Pony
    const G=t=>Math.min(1,.42+t*1.1)*(t<.88?1:Math.max(.25,1-(t-.88)*5));
    M.locks([[[270,116],[238,180],[228,240],[230,284],40],[[404,116],[432,180],[440,240],[438,282],40],[[292,110],[262,176],[254,236],[256,286],38],[[382,110],[410,176],[414,236],[414,284],38],[[312,106],[288,170],[282,232],[284,287],38],[[362,106],[384,170],[388,232],[388,285],38],[[328,104],[312,170],[310,232],[310,286],36],[[346,104],[360,170],[362,232],[362,286],36],[[337,104],[336,170],[336,232],[336,287],34]],q,{n:8,pr:G,iw:2});
    M.glanz(q,{y:262,ry:84,rx:116,al:.9});M.ink(A_UM,4);
    if(F.ohneReif)return;
    // Haarreif mit blauer Blüte
    const R=[[204,226],[232,150],[284,108],[338,97],[396,110],[442,152],[466,226]];M.ink(R,27,M.INK,1,()=>1);M.ink(R,21,'#efeaf6',1,()=>1);M.ink(R.map(([a,b])=>[a,b+6]),6,'#b8aed0',.8,()=>1);M.ink(R.map(([a,b])=>[a,b-6]),3,'#ffffff',1,()=>1);
    aBlume(M,440,146,19,'#6ab4ff')}};

// Hexenhut mit geknickter Spitze, Glöckchen und Mond
function aHexenhut(M,h){
    const f=aMix(h.c,'#7050b0',h.k?.15:.5),g=(a,b,c,d)=>M.lin(a,b,c,d,[[0,aMix(f,'#ffffff',.3)],[.4,f],[1,aMix(f,'#0a0418',.6)]]);
    const K=[[214,150],[232,60],[290,14],[380,8],[470,26],[540,70],[560,112],[520,96],[458,84],[446,150]];M.form(K,g(230,20,460,150));M.ink(K,4);
    M.ink([[262,70],[300,50],[350,54]],2.6,M.INK,.6);M.ink([[400,40],[440,60],[452,84]],2.8,M.INK,.7);M.ink([[250,84],[290,34],[360,22]],4,'#a890dc',.6);
    M.form([[208,132],[330,152],[452,132],[456,166],[330,190],[204,166]],M.lin(204,0,456,0,[[0,'#c49af0'],[.5,h.trim||'#8c5cc4'],[1,'#4c2c80']]));M.ink([[208,132],[330,152],[452,132]],3);
    const Kr=[[70,176],[180,152],[330,172],[480,152],[590,172],[560,206],[440,212],[330,218],[220,214],[100,208]];M.form(Kr,M.lin(0,150,0,220,[[0,aMix(f,'#ffffff',.18)],[.5,aMix(f,'#0a0418',.2)],[1,aMix(f,'#0a0418',.7)]]));M.ink(Kr.concat([Kr[0]]),4);M.ink([[96,180],[200,168],[330,184],[470,168],[568,178]],3,'#a890dc',.55);
    aKnopf(M,562,124,12);M.ink([[554,128],[570,128]],2);
    M.x.save();M.x.translate(330,158);M.x.rotate(-.35);M.x.beginPath();M.x.arc(0,0,22,.9,5.4);M.x.arc(9,0,16,4.95,1.35,true);M.x.closePath();M.x.fillStyle=M.rad(-8,-8,32,[[0,'#fff6c8'],[.5,'#ffd24c'],[1,'#c08018']]);M.x.fill();M.x.lineWidth=2.6;M.x.strokeStyle=M.INK;M.x.stroke();M.x.restore()
    if(h.k==='rabe')for(let i=0;i<3;i++)aFeder(M,[[440-i*10,150],[490-i*6,90-i*24],[560-i*20,60-i*40]],'#4a4478',40);if(h.glow)aStein(M,330,158,9,h.glow)}
ANIME.morla={haut:'#ffeadc',auge:'violett',brauf:'#241636',lippe:'#a02c50',lid:'#1e0c2a',q:aHaar('#160c26','#2c1e4a','#4a3a74','#7a6cac','#a8a0dc','#dccaff'),
  hinten(M,q){M.form([[210,300],[190,200],[240,130],[430,130],[478,200],[498,340],[530,470],[510,600],[150,600],[130,470],[170,340]],q.tief);
    for(const s of[-1,1])M.locks([[[334+s*110,190],[334+s*166,290],[334+s*136,390],[334+s*196,490],[334+s*160,600],88],[[334+s*120,240],[334+s*190,350],[334+s*166,440],[334+s*236,540],[334+s*214,610],70],[[334+s*90,300],[334+s*120,420],[334+s*92,500],[334+s*128,620],80]],q,{h:1,n:15,pr:M.PS})},
  nach(M){M.x.beginPath();M.x.arc(368,424,3.2,0,7);M.x.fillStyle='#4a1c24';M.x.fill()},
  vorn(M,q,F){aKappe(M,q,A_KAPPE);for(const s of[-1,1])M.locks([[[334+s*100,170],[334+s*134,270],[334+s*108,350],[334+s*142,440],[334+s*112,540],50]],q,{n:14});
    M.locks([[[338,130],[262,150],[222,210],[214,320],56],[[342,130],[412,150],[450,210],[450,322],56],[[336,134],[274,170],[240,226],[238,296],50],[[344,134],[402,170],[432,226],[430,298],50],[[338,138],[300,186],[276,232],[276,290],44],[[344,138],[378,186],[404,232],[400,290],44]],q,{n:11,pr:M.PK});
    if(!F.h){M.locks(A_MITTE,q,{n:13,pr:M.PK});M.glanz(q);M.ink(A_UM,4)}}};

ANIME.sigrun={fell:'#7a4c30',haut:'#eec09a',auge:'eis',brauf:'#8a7450',braue:1.15,offen:.94,q:aHaar('#7a6a50','#b8a884','#dccfae','#f2ead2','#fffcf0','#ffffff'),
  hinten(M,q){M.form([[222,320],[194,220],[230,106],[334,54],[438,104],[466,220],[440,320]],q.tief);},
  nach(M){M.ink([[300,356],[330,364],[360,354]],5.4,'#a8503c',.85);M.ink([[300,356],[330,364],[360,354]],2.2,'#ffd8bc',.9);for(const s of[-1,1]){M.ink([[329+s*52,374],[329+s*76,368]],5,'#3c6a9a',.72,()=>1);M.ink([[329+s*50,386],[329+s*74,382]],5,'#3c6a9a',.72,()=>1)}},
  vorn(M,q){aKappe(M,q,A_KAPPE);
    // zurückgenommenes Haar, kurze Fransen
    M.locks([[[256,234],[212,210],[196,250],[210,320],46],[[414,234],[456,210],[470,250],[458,320],46]],q,{n:10});
    M.locks([[[338,58],[260,86],[206,160],[204,284],62],[[340,58],[418,86],[466,160],[462,284],62],[[338,66],[272,116],[238,180],[236,248],56],[[342,66],[408,116],[440,180],[436,248],56],[[338,70],[296,126],[272,184],[276,244],52],[[342,70],[384,126],[406,184],[398,246],52],[[340,74],[322,134],[308,186],[312,240],46],[[342,74],[356,134],[370,186],[356,248],48]],q,{n:12,pr:M.PK});
    M.glanz(q,{y:216,al:.6});M.ink(A_UM,4);
    const ring=(a,b,w)=>{M.form([[a-w,b-8],[a,b-4],[a+w,b-9],[a+w,b+7],[a,b+12],[a-w,b+8]],M.lin(a-w,0,a+w,0,[[0,'#ffe09a'],[.5,'#c88a34'],[1,'#7a4a18']]));M.ink([[a-w,b-8],[a,b-4],[a+w,b-9],[a+w,b+7],[a,b+12],[a-w,b+8],[a-w,b-8]],2.4)};
    M.zopf([[206,250],[190,330],[192,410],[204,484]],34,q,8);ring(204,492,15);M.lock([[204,498],[204,524],[194,556]],26,q,{n:5});
    M.zopf([[458,196],[484,290],[486,390],[470,500]],68,q,8);ring(484,372,31);ring(470,510,25);M.lock([[470,518],[474,550],[458,600]],48,q,{n:9})}};

ANIME.serana={haut:'#ffe4d2',auge:'blau',brauf:'#6a1a14',lippe:'#c42a34',offen:.9,q:aHaar('#4a0a10','#8a1a18','#c0301f','#e85a38','#ff9a6a','#ffe0c8'),
  hinten(M,q){M.form([[216,300],[196,190],[240,96],[334,56],[432,96],[476,190],[486,320],[498,450],[470,540],[220,540],[170,450],[184,320]],q.tief);
    for(const s of[-1,1])M.locks([[[334+s*116,190],[334+s*150,320],[334+s*130,430],[334+s*176,540],80],[[334+s*96,280],[334+s*120,400],[334+s*104,500],[334+s*136,600],84]],q,{h:1,n:16})},
  vorn(M,q){M.locks([[[250,130],[196,230],[200,340],[178,430],[204,530],58],[[424,130],[474,230],[468,340],[490,430],[462,530],58]],q,{n:16});
    aKappe(M,q,[[206,330],[190,230],[214,146],[264,84],[338,54],[412,84],[450,146],[466,236],[452,330],[436,262],[414,214],[352,176],[300,190],[246,230],[220,280]]);
    // tiefer Scheitel, langer Schwung zur Seite
    M.locks([[[314,58],[240,92],[200,170],[196,330],62],[[322,58],[416,84],[466,170],[468,320],64],[[312,64],[254,120],[224,200],[210,330],56],[[326,64],[404,112],[448,190],[452,320],60],[[312,70],[270,130],[244,206],[222,300],46],[[328,70],[386,124],[426,190],[444,290],56],[[326,72],[372,140],[408,204],[440,274],54],[[314,72],[284,136],[254,200],[238,276],44],[[322,74],[344,150],[374,206],[416,256],56],[[318,74],[304,140],[276,196],[252,244],44],[[320,72],[322,140],[344,198],[388,238],44]],q,{n:14,pr:M.PK});
    M.glanz(q,{y:226});M.ink(A_UM,4);}};

ANIME.tarek={mann:1,haut:'#e8bc96',auge:'gruen',brauf:'#80848e',ohren:1,q:aHaar('#5a6078','#949cb2','#c2c9d8','#e4e9f2','#ffffff','#ffffff'),
  hinten(M,q){M.form([[212,330],[196,220],[230,110],[330,56],[430,104],[466,220],[446,330]],q.dunkel);
    M.locks([[[450,250],[520,300],[540,400],[510,520],78],[[452,262],[500,330],[506,430],[476,560],62],[[456,244],[548,310],[570,400],[556,480],44]],q,{n:16,pr:t=>Math.min(1,.35+t*2)*Math.pow(1-t,.6)});M.form([[444,236],[470,244],[474,270],[450,274],[438,258]],'#6a3a24');M.ink([[444,236],[470,244],[474,270],[450,274],[438,258],[444,236]],3)},
  // zerbrochenes Siegel an einer Schnur
  siegelrest(M){
    M.ink([[262,538],[330,588],[402,540]],3,'#2a1c18',1,()=>1);M.x.save();M.x.beginPath();M.x.moveTo(300,560);M.x.lineTo(348,560);M.x.lineTo(338,578);M.x.lineTo(350,592);M.x.lineTo(336,616);M.x.lineTo(290,620);M.x.closePath();M.x.clip();aSiegel(M,332,588,20);M.x.restore();M.ink([[346,570],[338,578],[349,592],[338,608]],3)},
  nach(M){M.ink([[386,360],[402,376],[410,398]],5.6,'#a85a44',.85);M.ink([[386,360],[402,376],[410,398]],2.2,'#ffdcc0',.9)},
  vorn(M,q){aKappe(M,q,A_KAPPE);M.locks([[[446,180],[464,230],[452,280],[458,320],32]],q,{n:8});
    M.locks([[[372,60],[270,76],[202,150],[196,300],66],[[376,60],[430,84],[466,150],[466,250],54],[[370,66],[270,106],[216,190],[204,350],66],[[380,66],[424,116],[446,180],[446,240],46],[[370,70],[290,124],[238,206],[224,336],62],[[378,72],[406,124],[422,180],[414,238],42],[[368,76],[308,140],[266,216],[250,304],56],[[374,78],[334,146],[304,216],[286,286],46],[[378,78],[378,140],[372,196],[344,254],42]],q,{n:13,pr:M.PK});
    M.glanz(q,{y:226,al:.5});M.ink(A_UM,4);M.lock([[374,60],[388,38],[416,30]],13,q,{n:2})}};

// Kaela: Kupferhaar, vom Wind nach links getragen; eigenes Mieder mit Rüschen und Pelz, gefärbt nach der Rüstung
ANIME.kaela={haut:'#ffe6d6',auge:'tuerkis',brauf:'#7c2c12',ink:'#4a1c14',eigenKleid:1,q:{...aHaar('#9a3412','#c24a16','#e87420','#f79c34','#ffd27c'),h:[[0,'#a93a14'],[.4,'#d4631c'],[.75,'#ef9434'],[1,'#ffc868']],lo:'rgba(150,50,18,.38)',hi:'rgba(255,222,146,.42)',sh:'rgba(150,48,18,.34)'},
  hinten(M,q){
  M.form([[330,70],[430,100],[482,200],[492,330],[500,450],[470,560],[380,600],[250,600],[150,560],[120,460],[160,330],[180,190],[240,100]],M.lin(320,70,250,600,q.grund||[[0,'#a63a14'],[.5,'#c4541a'],[1,'#d8742a']]));
  [[[215,170],[150,270],[60,320],[-50,300],54],[[215,190],[150,310],[60,380],[-60,380],84],[[205,240],[150,360],[60,440],[-40,452],90],[[225,240],[160,400],[80,480],[-30,520],80],[[215,290],[180,420],[110,520],[0,560],92],[[220,300],[196,440],[150,540],[60,610],84],[[190,200],[120,300],[50,340],[-30,342],36],[[240,340],[230,470],[196,560],[140,640],86],[[200,280],[140,400],[70,450],[10,500],34],[[210,330],[170,470],[110,560],[50,590],36]].forEach(p=>M.lock(p.slice(0,4),p[4],q,{h:1,n:15,pr:M.PH}));
  [[[440,190],[486,310],[494,430],[540,560]],[[452,250],[476,380],[474,500],[500,620]],[[430,300],[448,430],[436,540],[446,640]]].forEach((P,i)=>M.lock(P,[64,76,84][i],q,{h:1,n:16}));},
  kleid(M,F){
  const{x,form,ink,lin}=M,a=F.a,c=aMix(a.c||'#a79ec0','#b0a4cc',.45);
  const leib=lin(180,500,480,620,[[0,aMix(c,'#ffffff',.42)],[.45,c],[1,aMix(c,'#241844',.4)]]);
  form([[272,496],[200,528],[120,566],[96,640],[560,640],[540,568],[468,530],[392,494],[334,540]],leib);
  // Falten und Rand am Mieder
  ink([[272,498],[196,530],[122,564],[98,606]],3.4);ink([[392,496],[470,530],[540,568],[558,604]],3.4);
  ink([[226,540],[236,570],[232,604]],2.2,M.INK,.6);ink([[440,540],[430,572],[436,604]],2.2,M.INK,.6);
  // Mittelstreifen mit Rüschen
  form([[302,552],[364,552],[372,640],[296,640]],lin(300,0,370,0,[[0,'#efe9f4'],[.5,'#ffffff'],[1,'#cfc6de']]));
  for(const s of[-1,1]){const P=[];for(let i=0;i<9;i++)P.push([333+s*(35+(i%2?9:0)),520+i*12]);ink(P,3,M.INK,.9,()=>1);ink(P.map(([a,b])=>[a+s*4,b]),2,'#fff',.9,()=>1)}
  // Stehkragen
  form([[270,470],[280,530],[334,566],[392,530],[398,468],[384,474],[376,510],[334,534],[292,510],[284,474]],lin(270,470,398,550,[[0,'#f6f1fa'],[.5,'#d9d0e6'],[1,'#a196ba']]));
  ink([[269,468],[278,528],[334,567],[393,528],[399,466]],3.2);ink([[284,474],[293,510],[334,534],[376,510],[384,473]],2.2,M.INK,.8);
  ink([[275,478],[284,524],[334,557],[386,524],[392,476]],3.4,a.trim||'#e0a92c',1,()=>1);
  if(a.gold&&!F.seal)aSiegel(M,334,580,16);
  aZier(M,a);if(!A_ZIER[a.k])for(const s of[-1,1])aPelz(M,s<0?250:414,511,s,a.k?'#8a7a9a':'#8a4428');},
  vorn(M,q){
  const KP=[[206,330],[190,230],[214,146],[264,84],[338,54],[412,84],[450,146],[466,236],[452,330],[436,262],[414,208],[352,150],[300,196],[240,240],[220,280]];
  M.form(KP,M.lin(300,70,320,300,q.kappe||[[0,'#d4601c'],[.35,'#f08a2c'],[.7,'#dc661c'],[1,'#c04c16']]));
  // seitliche Strähnen
  M.lock([[238,150],[202,240],[198,340],[222,430],[196,520]],52,q,{n:18});M.lock([[222,190],[186,280],[180,380],[150,470]],44,q,{n:14});
  M.lock([[430,150],[458,240],[456,340],[436,430],[462,540]],54,q,{n:18});M.lock([[446,200],[476,300],[478,400],[500,486]],36,q,{n:12});
  // Haar vom Scheitel zu den Seiten
  
  [[[342,66],[270,100],[222,184],[204,330],56],[[348,66],[410,100],[452,190],[460,330],54]].forEach(p=>M.lock(p.slice(0,4),p[4],q,{n:18,pr:M.PK,iw:2.2}));
  // Pony: breite, ungleiche Büschel mit Spitzen, eine Strähne quer über die Nase
  [[[340,78],[250,118],[222,220],[222,318],66],[[352,78],[430,120],[448,220],[440,326],66],[[342,80],[282,130],[244,220],[258,300],70],[[352,80],[404,132],[432,214],[412,298],64],[[340,82],[300,140],[268,224],[238,276],34],[[348,82],[384,140],[404,220],[384,284],62],[[344,84],[318,150],[292,226],[300,312],64],[[352,84],[372,150],[382,226],[426,280],26],[[348,86],[352,160],[352,240],[306,344],56],[[350,86],[362,160],[368,230],[356,292],30],[[346,84],[336,150],[326,224],[330,296],50]].forEach(p=>M.lock(p.slice(0,4),p[4],q,{n:15,pr:M.PK}));
  M.glanz(q,{a:1.06,b:.88});
  M.ink([[196,300],[190,226],[213,146],[263,83],[338,53],[413,83],[451,146],[467,236],[464,300]],4);
  // zwei abstehende Strähnen am Scheitel, ein fliegendes Haar rechts
  M.locks([[[344,72],[330,42],[336,18],[366,4],17],[[350,72],[352,50],[376,36],[414,34],15]],q,{h:1,n:3});
  M.ink([[460,190],[500,240],[512,310]],2.4,q.faden||'#b04a18',.9,M.spitz)}};

/* ---------- Kleidung aus der Ausrüstung ---------- */
// Pelz: Büschel in Reihen, von (cx,cy) nach außen (s = -1 links, 1 rechts)
const aPelzFarbe=c=>aHaar(aMix(c,'#140810',.68),aMix(c,'#1a0c14',.42),aMix(c,'#1a0c14',.1),aMix(c,'#fff0d8',.24),aMix(c,'#fff0d8',.52));
const aPelz=(M,cx,cy,s,c,b=150,n=3)=>{const q=aPelzFarbe(c),z=M.zufall;M.zufall=0;for(let r=0;r<n;r++)for(let i=0;i<11;i++){const t=i/10,px=cx+s*(t*b-6),py=cy+t*t*52+r*13-14,a=.55+t*.7+(M.rnd()-.5)*.7,l=44+M.rnd()*18;
  M.lock([[px,py],[px+s*Math.cos(a)*l*.5,py+Math.sin(a)*l*.45-4],[px+s*Math.cos(a+.25)*l,py+Math.sin(a+.25)*l]],24,q,{n:2,iw:1.5})}M.zufall=z};
const aUmhang=(M,c)=>{M.form([[214,498],[120,530],[40,590],[20,680],[640,680],[624,590],[544,530],[450,498]],M.lin(0,500,0,620,[[0,c],[1,aMix(c,'#0a0418',.5)]]));M.ink([[214,498],[120,530],[40,590],[24,650]],3.6);M.ink([[450,498],[544,530],[624,590],[636,650]],3.6)};
const aRand=(M,P,c,w=9)=>{M.ink(P,w,M.INK,1,()=>1);M.ink(P,w-3.6,c,1,()=>1)};
const aStein=(M,a,b,r,c)=>{const x=M.x;x.fillStyle=M.rad(a,b,r*2.6,[[0,aRgb(c,.6)],[1,aRgb(c,0)]]);x.fillRect(a-r*3,b-r*3,r*6,r*6);x.beginPath();x.arc(a,b,r+2,0,7);x.fillStyle=M.INK;x.fill();x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=M.rad(a-r*.3,b-r*.4,r*1.5,[[0,'#ffffff'],[.4,c],[1,aMix(c,'#140828',.5)]]);x.fill()};
const aBlatt=(M,a,b,w,l,c='#5a9a3a')=>{const p=(u,v)=>[a+Math.cos(w)*u-Math.sin(w)*v,b+Math.sin(w)*u+Math.cos(w)*v],P=[p(0,0),p(l*.4,-l*.26),p(l,0),p(l*.4,l*.26)];M.form(P,M.lin(...P[1],...P[3],[[0,aMix(c,'#f4ffc0',.45)],[1,aMix(c,'#04200c',.35)]]));M.ink(P.concat([P[0]]),2);M.ink([p(2,0),p(l*.8,0)],1.6,M.INK,.6)};
Object.assign(aKleid,{
  // Hemd oder Kittel mit Kragen; bare = offenes, geflicktes Hemd
  tunic(M,a){const c=a.c;aSchulter(M,M.lin(120,520,540,620,[[0,aMix(c,'#ffffff',.32)],[.5,c],[1,aMix(c,'#2a1c40',.42)]]),a.mann);
    for(const P of[[[196,552],[212,584],[206,620]],[[470,550],[456,584],[462,620]],[[150,574],[168,600]],[[520,574],[500,602]]])M.ink(P,2.4,M.INK,.5);const k=a.mann?18:0;
    for(const s of[-1,1]){const p=(u,v)=>[334+s*u,v],Q=[p(60+k,480),p(84+k,500),p(66+k*.6,548),p(26,574),p(2,562),p(34,536),p(54+k*.6,506)];M.form(Q,M.lin(...p(80,484),...p(0,580),[[0,aMix(c,'#ffffff',.42)],[1,aMix(c,'#2a1c40',.3)]]));M.ink(Q.concat([Q[0]]),2.8)}
    if(a.bare){const f=aMix(c,'#ffffff',.3);M.form([[440,560],[478,566],[474,596],[438,590]],f);M.ink([[440,560],[478,566],[474,596],[438,590],[440,560]],2.2);for(let i=0;i<4;i++)M.ink([[446+i*9,556+i],[447+i*9,565+i]],2,M.INK,.8,()=>1)}else for(const y of[582,598])aKnopf(M,334,y,5)},
  platte(M,a){const c=aMix(a.c,'#e8ecf8',.16),z=a.trim||'#e0a92c',L=aMix(c,'#ffffff',.6),D=aMix(c,'#14103a',.52);
    const S=aSchulter(M,M.lin(200,520,480,620,[[0,aMix(c,'#ffffff',.3)],[.5,c],[1,D]]),a.mann);
    M.form([[250,520],[334,548],[418,520],[436,600],[420,660],[248,660],[232,600]],M.lin(240,520,430,640,[[0,L],[.34,c],[.5,L],[.56,aMix(c,'#14103a',.2)],[1,D]]));M.ink([[250,522],[236,590],[246,650]],3);M.ink([[418,522],[432,590],[422,650]],3);M.ink([[334,548],[335,650]],2.6,M.INK,.7);
    if(a.tab){M.eck([[296,552],[372,552],[380,680],[288,680]],M.lin(290,0,378,0,[[0,aMix(a.tab,'#ffffff',.25)],[.5,a.tab],[1,aMix(a.tab,'#080430',.45)]]));for(const s of[-1,1])aRand(M,[[334+s*39,550],[334+s*46,660]],z,7)}
    // Halsberge
    const G=[[248,476],[238,514],[334,560],[430,514],[420,474],[388,506],[334,524],[282,508]];M.form(G,M.lin(240,0,430,0,[[0,L],[.45,c],[1,D]]));M.ink(G.concat([G[0]]),3.2);M.ink([[246,508],[334,551],[424,508]],3.4,z,1,()=>1);
    // Schulterstücke
    for(const s of[-1,1]){const k=a.mann?14:0,p=(u,v)=>[334+s*(u+k),v];for(const[d,g]of[[26,1],[0,0]]){const E=[p(92,544+d),p(120,508+d),p(190,512+d),p(244,556+d),p(252,606+d),p(180,590+d),p(112,588+d)];M.form(E,M.lin(...p(110,510+d),...p(240,600+d),s<0?[[0,c],[.35,L],[.7,c],[1,D]]:[[0,L],[.3,c],[1,D]]));M.ink(E.concat([E[0]]),3.2);M.ink([p(112,582+d),p(180,584+d),p(248,600+d)],5,z,1,()=>1)}
      M.ink([p(116,528),p(150,518),p(192,524)],4,'#ffffff',.75);if(a.mond){const[u,v]=p(170,554);M.x.beginPath();M.x.arc(u,v,17,.6,5.4);M.x.arc(u+7,v-2,12,5.1,.9,true);M.x.closePath();M.x.fillStyle=a.mond;M.x.fill();M.x.lineWidth=2.2;M.x.strokeStyle=M.INK;M.x.stroke()}}
    if(a.gold)aSiegel(M,334,592,15)},
  schuppe(M,a){const c=a.c,S=aSchulter(M,M.lin(120,520,540,620,[[0,aMix(c,'#ffffff',.3)],[.5,c],[1,aMix(c,'#0a0820',.5)]]),a.mann);
    M.clip(S,()=>{for(let r=0;r<8;r++)for(let i=0;i<27;i++){const u=60+i*22+(r%2?11:0),v=508+r*15;M.x.beginPath();M.x.arc(u,v,12.6,0,3.142);M.x.closePath();M.x.fillStyle=M.lin(u-10,v,u+10,v+12,[[0,aMix(c,'#ffffff',.42)],[.5,c],[1,aMix(c,'#0a0820',.42)]]);M.x.fill();M.x.beginPath();M.x.arc(u,v,12.6,.05,3.09);M.x.strokeStyle=M.INK;M.x.lineWidth=2;M.x.stroke()}});M.ink(S.slice(0,4),3.6);M.ink(S.slice(4,8),3.6);
    const G=[[248,480],[240,512],[334,560],[428,512],[420,478],[388,508],[334,526],[282,510]],z=a.trim||'#d8a030';M.form(G,M.lin(240,0,430,0,[[0,aMix(z,'#fff4c0',.6)],[.5,z],[1,aMix(z,'#2a0c10',.5)]]));M.ink(G.concat([G[0]]),3);
    if(a.blatt)for(const s of[-1,1])for(let i=0;i<6;i++)aBlatt(M,334+s*(96+i*22),520+i*i*1.6,s>0?.3+i*.12:2.84-i*.12,34)},
  // Nox trägt sein Geschirr in aNox
  wolf(){}
});
{const alt=aKleid.kette;aKleid.kette=function(M,a){const s=aMix(a.c||'#a0a6b2','#c4cad8',.3);if(a.tab)return alt(M,{...a,tab:a.tab});
  aKleid.tunic(M,{...a,c:s,ohne:1});M.clip(A_SCH,()=>{for(let r=0;r<12;r++)for(let i=0;i<48;i++){M.x.beginPath();M.x.arc(80+i*11+(r%2?5.5:0),506+r*9,5,.2,2.9);M.x.strokeStyle='rgba(40,42,74,.6)';M.x.lineWidth=1.8;M.x.stroke()}})}}
// Zierrat der besonderen Rüstungen (Schlüssel k aus waffen.js und schmiede.js): f Pelz, h Dornen oder Hörner, l Blätter, d Federn
const A_ZIER={drache:{h:'#e8dcb8'},baer:{f:'#5a3a24'},eber:{f:'#6a4a34',h:'#f0e6cc'},frostwolf:{f:'#b8cce4'},schnee:{f:'#f2f4fa'},loewe:{f:'#c88a3a'},katze:{f:'#3a2a34'},phoenix:{d:'#ff8a3a'},rabe:{d:'#3a3560'},greif:{d:'#e8dcc4'},walk:{d:'#f4f6ff'},bluete:{b:'#ff9ac0'},rinde:{l:1},wurzel:{l:1},asche:{h:'#5a5058'},nacht:{h:'#7a84a8'},eis:{h:'#cfeaff'},frost:{h:'#cfeaff'},spinne:{},stern:{},rsglas:{h:'#6ab8f4'},rsmoor:{b:'#e8fff0'},rsloewe:{f:'#c88a3a'}};
function aZier(M,a){const z=A_ZIER[a.k];if(a.k&&z)for(const s of[-1,1]){
    if(z.f)aPelz(M,334+s*84,512,s,z.f,150);
    if(z.d)for(let i=0;i<8;i++){const t=i/7,q=aPelzFarbe(z.d),b=334+s*(104+t*118),y=520+t*t*42;M.lock([[b,y],[b+s*22,y-16+t*8],[b+s*(46+t*16),y-8+t*36]],26,q,{n:4,iw:2})}
    if(z.h)for(let i=0;i<3;i++){const b=334+s*(140+i*38),y=520+i*12,q=aPelzFarbe(z.h);M.lock([[b,y+10],[b+s*8,y-16],[b+s*26,y-46+i*8]],24,q,{n:2,pr:t=>1-t})}
    if(z.b)for(let i=0;i<4;i++)aBlume(M,334+s*(104+i*34),520+i*i*3,13-i,z.b);if(z.l)for(let i=0;i<6;i++)aBlatt(M,334+s*(96+i*22),520+i*i*1.6,s>0?.3+i*.12:2.84-i*.12,32)}
  if(a.glow)for(const s of[-1,1])aStein(M,334+s*150,552,7,a.glow)}
// Kleidungsstücke der Nebenfiguren (gleiche Schlüssel wie in NF)
function aBeiwerk(M,N,o){const F=(c,h=.3,d=.4)=>M.lin(200,500,470,620,[[0,aMix(c,'#ffffff',h)],[.5,c],[1,aMix(c,'#1a1034',d)]]);
  if(N.schuerze){const c=N.schuerze;M.form([[262,560],[406,560],[424,680],[244,680]],F(c));M.ink([[262,560],[334,564],[406,560]],3.4);M.ink([[262,560],[248,640]],3);M.ink([[406,560],[420,640]],3);for(const s of[-1,1]){const k=o.mann?14:0;aRand(M,[[334+s*(86+k),500],[334+s*78,532],[334+s*66,562]],aMix(c,'#ffffff',.2),14)}M.ink([[266,570],[334,574],[402,570]],2,M.INK,.5)}
  if(N.stola)for(const s of[-1,1]){const c=N.stola,p=(a,b)=>[334+s*a,b],Q=[p(76,478),p(104,500),p(100,560),p(112,680),p(56,680),p(52,570),p(60,520)];M.form(Q,F(c,.45));M.ink(Q.slice(0,4),3);M.ink([p(56,650),p(52,570),p(60,520),p(76,478)],3);M.ink([p(64,540),p(66,640)],2.4,'#fff6cc',.8,()=>1);aSiegel(M,...p(80,576),9)}
  if(N.kragen)for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b],Q=[p(20,590),p(48,520),p(90,452),p(142,400),p(152,470),p(136,540),p(80,590)];M.form(Q,M.lin(...p(140,400),...p(30,590),[[0,aMix(N.kragen,'#ffffff',.22)],[1,aMix(N.kragen,'#08030e',.4)]]));M.ink(Q.concat([Q[0]]),3.4);M.ink([p(140,404),p(92,456),p(50,522),p(24,584)],4,'#d02040',1,()=>1)}
  if(N.kette){for(const s of[-1,1]){M.ink([[334+s*78,500],[334+s*50,552],[334+s*6,586]],5,M.INK,1,()=>1);M.ink([[334+s*78,500],[334+s*50,552],[334+s*6,586]],2.6,'#e8bc50',1,()=>1)}aStein(M,334,584,10,N.kette)}
  if(N.pelz)for(const s of[-1,1])aPelz(M,334+s*72,512,s,N.pelz,162);
  if(N.hermelin){for(const s of[-1,1])aPelz(M,334+s*58,514,s,'#f2eee6',190,4);for(let i=0;i<14;i++){const s=i%2?1:-1,t=(i>>1)/6;M.ink([[334+s*(66+t*170),528+t*t*50+(i%4)*9],[334+s*(67+t*170),546+t*t*50+(i%4)*9]],7,'#241c22',1,M.spitz)}aSiegel(M,334,582,15)}
  if(N.schal)aTuch(M,N.schal,o.mann);
  if(N.krause)for(let r=1;r>=0;r--)for(let i=0;i<13;i++){const t=i/12,a=334+(t-.5)*(212+r*20),b=500+Math.sin(t*3.142)*52-r*13,c=(i+r)%2?N.krause:'#fbf8f2',d=(t-.5)*26,P=[[a-13,b-16],[a+13,b-16],[a+17+d,b+22],[a+d,b+30],[a-17+d,b+22]];M.form(P,M.lin(a-14,b,a+16,b,[[0,aMix(c,'#ffffff',.6)],[.5,c],[1,aMix(c,'#3a3060',.42)]]));M.ink(P.concat([P[0]]),2.2)}}

/* ---------- Frisuren der Nebenfiguren: h hinten, v vorn, ohr = Ohren sichtbar ---------- */
const A_G=t=>Math.min(1,.42+t*1.1)*(t<.88?1:Math.max(.25,1-(t-.88)*5));
const aHinten=(M,q,b=434,t=330)=>M.form([[222,t],[196,220],[230,108],[334,54],[438,108],[472,220],[b,t]],q.tief);
const aLang=(M,q,y=600,w=1)=>{M.form([[212,300],[196,190],[244,96],[334,56],[430,96],[474,190],[486,330],[492,y-110],[474,y],[196,y],[176,y-110],[184,330]],q.tief);for(const s of[-1,1])M.locks([[[334+s*112,190],[334+s*(140+w*8),310],[334+s*(140+w*14),(y+310)/2],[334+s*(150+w*26),y-20],72],[[334+s*120,250],[334+s*142,370],[334+s*140,(y+400)/2],[334+s*(156+w*8),y+10],78],[[334+s*92,300],[334+s*112,420],[334+s*104,(y+440)/2],[334+s*122,y+30],78]],q,{h:1,n:15})};
const aLocke=(M,a,b,r,q)=>{const n=10,P=[],w=M.rnd()*6;for(let i=0;i<n;i++){const t=i/n*6.283;P.push([a+Math.cos(t)*r*(1+.1*Math.sin(t*3+w)),b+Math.sin(t)*r*(1+.1*Math.cos(t*2+w))])}M.form(P,M.lin(a-r,b-r,a+r,b+r,[[0,q.hell],[.45,q.mittel],[1,q.dunkel]]));M.ink(P.concat([P[0]]),2.4,M.INK,.95,()=>1);
  for(const[k,f,al]of[[.72,q.tief,.55],[.46,q.spitze,.7],[.24,q.tief,.55]]){const S=[];for(let i=0;i<9;i++){const t=w+i*.62;S.push([a+Math.cos(t)*r*k*(1-i*.03),b+Math.sin(t)*r*k*(1-i*.03)])}M.ink(S,2.6,f,al)}};
const A_SCHAEDEL=[[220,280],[214,200],[236,130],[284,88],[336,78],[390,90],[432,130],[452,200],[442,280],[400,330],[260,330]];
const aSchaedel=(M,h)=>{M.form(A_SCHAEDEL,M.lin(222,240,432,440,[[0,aMix(h,'#ffffff',.4)],[.55,h],[1,aMix(h,'#d87860',.24)]]));M.clip(A_SCHAEDEL,()=>{M.form([[400,60],[424,150],[420,300],[480,300],[480,60]],aRgb(aMix(h,'#b8504a',.38),.45))});M.ink([[221,300],[214,200],[236,130],[284,88],[336,78],[390,90],[432,130],[452,200],[435,300]],4,M.INK,1,()=>1);M.ink([[258,134],[288,112],[322,104]],9,'#ffffff',.55);M.ink([[246,160],[250,150]],7,'#ffffff',.5)};
const aSeiten=(M,q,y=340)=>M.locks([[[220,190],[204,240],[213,290],[211,y],34],[[446,190],[463,240],[451,290],[454,y+2],34]],q,{n:8});
const aScheitel=(M,q,L,o={})=>{M.locks(L,q,{n:13,pr:M.PK});M.glanz(q,{y:226,...o});M.ink(A_UM,4)};
const aZurueck=(M,q,fl=0)=>{aKappe(M,q,[[212,300],[196,226],[212,146],[256,88],[334,60+fl],[412,84],[456,146],[466,226],[448,306],[438,250],[420,206],[380,184],[330,176],[270,188],[236,224],[222,262]]);aSeiten(M,q,330);
  M.locks([[[428,234],[454,196],[460,150],[430,96],46],[[230,238],[208,196],[212,140],[250,92],46],[[404,208],[432,166],[430,120],[392,72],50],[[250,214],[234,166],[252,114],[298,70],50],[[374,194],[398,150],[390,104],[352,62],54],[[278,200],[272,152],[296,102],[344,62],54],[[342,190],[356,144],[354,98],[334,58],54],[[308,192],[312,146],[326,98],[352,58],54]],q,{n:13,pr:t=>Math.min(1,.5+t*2)*Math.pow(1-t,.4)});M.glanz(q,{y:212,ry:88,rx:102,a:1.14,b:.72,al:.8});M.ink([[198,290],[196,226],[212,146],[256,88],[334,60+fl],[412,84],[456,146],[466,226],[460,290]],4)};
const A_PONY=[[[336,62],[262,96],[214,180],[204,330],60],[[344,62],[418,96],[460,190],[458,334],58],[[334,70],[262,120],[228,200],[216,312],56],[[346,70],[414,120],[446,204],[444,316],58],[[336,74],[290,132],[256,204],[244,296],54],[[346,74],[392,132],[420,204],[430,300],52],[[338,78],[314,146],[286,210],[284,284],48],[[346,78],[366,146],[396,210],[400,290],50],[[342,80],[342,150],[334,220],[312,290],44],[[344,82],[352,150],[366,216],[366,282],32]];
// Mittelscheitel, die Stirn bleibt frei
const A_MITTE=[[[334,60],[258,90],[206,170],[198,320],62],[[338,60],[414,90],[464,170],[466,320],62],[[333,68],[268,114],[226,190],[212,300],58],[[339,68],[404,114],[444,190],[456,300],58],[[332,74],[284,128],[246,196],[222,278],54],[[340,74],[388,128],[426,196],[446,278],54],[[332,78],[300,134],[264,190],[232,248],46],[[340,78],[372,134],[406,190],[438,248],46]];
const aPferd=(M,q,y=520)=>{M.locks([[[450,240],[520,290],[540,(y+280)/2],[508,y],78],[[452,252],[500,320],[506,(y+330)/2],[474,y+40],62],[[456,234],[548,300],[568,(y+280)/2],[552,y-40],44]],q,{n:16,pr:t=>Math.min(1,.35+t*2)*Math.pow(1-t,.6)});M.form([[444,226],[470,234],[474,262],[450,266],[438,250]],'#8a3a34');M.ink([[444,226],[470,234],[474,262],[450,266],[438,250],[444,226]],3)};
const A_WIRR=[[[250,150],[206,150],[164,184],62],[[240,210],[196,226],[170,268],56],[[424,150],[468,150],[508,182],62],[[434,210],[478,226],[502,266],56],[[296,110],[262,58],[214,44],74],[[336,110],[322,46],[284,14],76],[[366,110],[378,44],[424,18],76],[[400,120],[444,72],[490,64],72]];
const A_FRISUR={
  kurz:{ohr:1,h(M,q){aHinten(M,q)},v(M,q){aKappe(M,q,A_KAPPE);aSeiten(M,q);aScheitel(M,q,[[[300,66],[232,96],[204,170],[206,280],62],[[304,66],[410,84],[462,150],[458,276],64],[[298,70],[250,120],[226,180],[232,264],58],[[306,70],[396,112],[438,180],[434,268],62],[[300,74],[276,130],[256,190],[268,250],50],[[308,72],[372,120],[410,184],[396,268],62],[[306,76],[346,134],[372,196],[352,270],58],[[296,80],[276,140],[284,200],[290,262],44],[[302,78],[316,140],[326,196],[308,264],50]])}},
  seite:{ohr:1,h(M,q){aHinten(M,q)},v(M,q){aKappe(M,q,A_KAPPE);aSeiten(M,q);aScheitel(M,q,[[[276,62],[226,92],[200,170],[206,286],56],[[280,62],[390,68],[458,140],[462,276],66],[[278,70],[244,120],[222,190],[226,262],46],[[280,66],[372,94],[438,170],[446,266],62],[[282,70],[352,114],[412,182],[432,256],58],[[284,74],[328,130],[374,190],[402,246],52],[[284,78],[300,134],[326,186],[360,232],46],[[280,76],[262,130],[246,180],[238,240],34]])}},
  wirr:{ohr:0,h(M,q,F){aHinten(M,q);M.locks(F.hut?A_WIRR.slice(0,4):A_WIRR,q,{h:1,n:11,pr:t=>Math.min(1,.5+t*2)*Math.pow(1-t,.6)})},v(M,q){aKappe(M,q,A_KAPPE);aSeiten(M,q,350);aScheitel(M,q,[[[262,110],[222,130],[190,170],54],[[414,110],[452,132],[482,170],54],[[300,84],[276,58],[262,34],46],[[350,80],[356,52],[374,34],46],[[320,74],[240,110],[206,190],[212,290],60],[[340,74],[424,108],[464,190],[456,292],60],[[318,80],[262,140],[240,210],[226,286],52],[[344,80],[406,140],[432,210],[440,284],52],[[322,82],[290,146],[262,206],[272,290],50],[[342,82],[382,146],[402,206],[390,284],50],[[326,84],[320,150],[300,214],[318,292],48],[[338,84],[352,150],[364,212],[346,276],44]])}},
  locken:{ohr:0,h(M,q){aHinten(M,q);for(const[a,b]of[[204,190],[196,240],[204,290],[464,190],[472,240],[464,290]])aLocke(M,a,b,30,q)},v(M,q){aKappe(M,q,A_KAPPE);for(const[a,b,r]of[[222,150,34],[448,150,34],[262,100,34],[410,100,34],[310,74,34],[362,74,34],[214,214,30],[456,214,30],[288,140,32],[386,140,32],[336,122,34],[250,192,30],[426,192,30],[212,272,24],[458,272,24],[298,204,30],[382,206,30],[340,190,32],[266,240,22],[412,240,22],[326,240,22]])aLocke(M,a+M.rnd()*8-4,b+M.rnd()*8-4,r,q)}},
  lockig:{ohr:0,h(M,q){aLang(M,q,520,.6);for(const s of[-1,1])for(const[a,b,r]of[[150,220,34],[164,280,36],[156,340,38],[176,400,38],[154,450,38],[180,510,36],[120,500,34]])aLocke(M,334+s*a,b,r,q)},v(M,q){A_FRISUR.locken.v(M,q);for(const s of[-1,1])for(const[a,b,r]of[[134,310,28],[142,364,28],[136,418,28]])aLocke(M,334+s*a,b,r,q)}},
  stoppel:{ohr:1,h(M,q){},schaedel:1,v(M,q){const P=[[216,300],[212,214],[234,136],[284,90],[336,80],[390,92],[434,136],[452,214],[442,300],[436,244],[414,196],[334,176],[252,196],[226,244]];M.form(P,aRgb(q.dunkel,.82));M.clip(P,()=>{for(let i=0;i<620;i++){const a=206+M.rnd()*254,b=80+M.rnd()*220,w=(a-334)*.05;M.ink([[a,b],[a+w,b+9]],2.2,M.rnd()>.45?q.tief:q.hell,.6,()=>1)}});M.ink([[212,300],[212,214],[234,136],[284,90],[336,80],[390,92],[434,136],[452,214],[446,300]],3.6)}},
  glatze:{ohr:1,schaedel:1,h(M,q){},v(M,q){M.locks([[[216,226],[198,262],[204,304],[212,346],36],[[448,226],[468,262],[460,304],[454,346],36],[[222,240],[208,280],[218,320],26],[[442,240],[456,280],[446,320],26]],q,{n:7})}},
  tonsur:{ohr:1,schaedel:1,h(M,q){},v(M,q){const L=[];for(let i=0;i<15;i++){const a=-1.5+i*.214,x=333+Math.sin(a)*126,y=208-Math.cos(a)*58,l=Math.abs(i-7)>5?96:56;L.push([[x-Math.sin(a)*14,y-12],[x+Math.sin(a)*4,y+l*.4],[x+Math.sin(a)*2,y+l],40])}L.sort((a,b)=>Math.abs(b[0][0]-333)-Math.abs(a[0][0]-333));M.locks(L,q,{n:7,pr:t=>Math.min(1,.5+t*3)*Math.pow(1-t,.5)})}},
  glatt:{ohr:1,h(M,q){aHinten(M,q,440);M.locks([[[226,290],[210,350],[222,400],30],[[442,290],[456,350],[446,400],30]],q,{h:1})},v(M,q){aZurueck(M,q)}},
  glattw:{ohr:1,h(M,q){aHinten(M,q);aPferd(M,q,540)},v(M,q){aZurueck(M,q)}},
  langm:{ohr:0,h(M,q){aLang(M,q,480,.4)},v(M,q){aKappe(M,q,A_KAPPE);M.locks([[[232,170],[198,260],[204,350],[190,450],50],[[438,170],[472,260],[464,350],[480,450],50]],q,{n:15});aScheitel(M,q,A_MITTE)}},
  mittel:{ohr:0,h(M,q){aLang(M,q)},v(M,q){aKappe(M,q,A_KAPPE);M.locks([[[232,160],[196,260],[202,370],[182,480],[200,570],54],[[438,160],[474,260],[466,370],[486,480],[466,570],54]],q,{n:16});aScheitel(M,q,A_MITTE)}},
  offen:{ohr:0,h(M,q){aLang(M,q,600,1.2)},v(M,q){aKappe(M,q,A_KAPPE);M.locks([[[232,150],[202,250],[206,350],[220,450],[192,560],54],[[440,150],[466,250],[462,350],[446,450],[474,560],56]],q,{n:16});aScheitel(M,q,A_PONY)}},
  zoepfe:{ohr:0,h(M,q){aHinten(M,q,440,380)},v(M,q,o){aKappe(M,q,A_KAPPE);for(const s of[-1,1])M.lock([[334+s*102,170],[334+s*130,250],[334+s*132,330],[334+s*134,410]],54,q,{n:12,pr:t=>Math.min(1,.4+t*2)*(1-t*.3)});aScheitel(M,q,A_PONY);
    for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b];M.zopf([p(134,372),p(138,430),p(128,490),p(116,550)],58,q,6);M.lock([p(114,562),p(112,596),p(126,634)],40,q,{n:8});const B=[p(134,546),p(114,554),p(94,548),p(96,568),p(114,574),p(134,566)];M.form(B,o.trim||'#c8485a');M.ink(B.concat([B[0]]),2.6)}}},
  kranzzopf:{ohr:0,h(M,q){aHinten(M,q,440,350);M.locks([[[226,300],[212,360],[226,420],30],[[442,300],[458,360],[444,420],30]],q,{h:1})},v(M,q){aKappe(M,q,A_KAPPE);aSeiten(M,q,380);aScheitel(M,q,A_MITTE,{y:240});M.zopf([[204,226],[228,146],[280,98],[338,84],[398,98],[446,146],[466,226]],52,{...q},11)}},
  dutt:{ohr:0,h(M,q){aHinten(M,q);const K=[[276,60],[284,16],[332,-6],[384,12],[396,58],[338,84]];M.form(K,M.lin(290,0,390,70,[[0,q.hell],[.5,q.mittel],[1,q.dunkel]]));M.locks([[[278,56],[296,10],[344,-4],[392,34],32],[[284,66],[318,30],[360,24],[396,56],30],[[290,74],[330,56],[370,54],[392,66],24]],q,{n:7,pr:t=>Math.sin(Math.PI*Math.min(1,.12+t*.8))});M.ink(K.concat([K[0]]),3.6)},v(M,q){aKappe(M,q,A_KAPPE);aScheitel(M,q,A_MITTE.map(l=>l.map((p,i)=>i===3?[p[0],p[1]-14]:p)));M.locks([[[232,240],[206,300],[214,360],[202,410],18],[[440,240],[466,300],[456,360],[468,410],18]],q,{n:4})}},
  pferd:{ohr:0,h(M,q){aHinten(M,q);aPferd(M,q)},v(M,q){aKappe(M,q,A_KAPPE);aSeiten(M,q,390);aScheitel(M,q,A_PONY)}},
  bob:{ohr:0,h(M,q){ANIME.ivette.hinten(M,q)},v(M,q){ANIME.ivette.vorn(M,q,{ohneReif:1})}},
  // Nyra: schräger Pony, der ein Auge halb verdeckt
  schief:{ohr:0,h(M,q){aLang(M,q,560,.6)},v(M,q){aKappe(M,q,A_KAPPE);M.locks([[[438,160],[474,260],[466,370],[484,480],[464,560],54],[[232,160],[196,260],[204,370],[186,470],54]],q,{n:16});aScheitel(M,q,[[[300,60],[232,92],[202,180],[204,330],56],[[304,60],[412,76],[466,160],[468,340],64],[[298,68],[250,120],[222,196],[222,292],44],[[306,66],[402,104],[452,200],[452,384],66],[[308,70],[380,120],[430,214],[434,366],60],[[308,74],[356,134],[402,214],[414,336],54],[[306,78],[332,140],[364,204],[384,290],46]])}},
  // Imperia: langes glattes Haar, Pony, zwei lange Seitensträhnen, lockerer Zopf im Nacken
  imperia:{ohr:0,h(M,q){aLang(M,q,600,.2)},v(M,q){aKappe(M,q,A_KAPPE);aScheitel(M,q,[[[330,62],[256,92],[206,176],[200,310],58],[[342,62],[418,92],[464,176],[468,310],58],[[316,92],[262,160],[236,230],[228,300],46],[[356,92],[410,160],[436,230],[444,300],46],[[322,90],[282,160],[262,230],[262,300],44],[[350,90],[392,160],[412,230],[408,298],44],[[328,88],[304,160],[292,230],[298,304],44],[[346,88],[370,160],[380,230],[374,300],44],[[336,86],[334,160],[330,230],[338,308],42]]);
    for(const s of[-1,1])M.locks([[[334+s*104,170],[334+s*130,280],[334+s*124,400],[334+s*134,500],[334+s*118,600],44],[[334+s*122,200],[334+s*146,310],[334+s*142,430],[334+s*156,560],30]],q,{n:14,pr:t=>Math.min(1,.5+t*2)*Math.pow(1-t,.4)});M.zopf([[424,470],[448,520],[440,570],[452,630]],50,q,5)}}
};

/* ---------- Bärte ---------- */
const aWeich=t=>Math.min(1,.14+t*3)*Math.pow(1-t,.7);
const aSchnurr=(M,q,w,d=0,zw=0)=>{for(const s of[-1,1])M.lock(zw?[[331+s*2,403+d],[331+s*24,407+d],[331+s*46,406+d],[331+s*60,390+d]]:[[331+s*2,401+d],[331+s*24,404+d],[331+s*42,416+d],[331+s*54,438+d]],w,q,{n:5,pr:t=>Math.min(1,.25+t*3.5)*Math.pow(1-t,.6)})};
const aBartFlaeche=(M,q,al=1)=>{M.x.globalAlpha=al;M.form([[218,270],[232,340],[250,392],[286,406],[302,436],[329,444],[356,436],[372,404],[410,390],[424,340],[438,270],[442,350],[420,424],[366,470],[330,478],[290,470],[236,424],[214,350]],q.dunkel);M.x.globalAlpha=1};
const A_BART={
  schnauz(M,q,d){aSchnurr(M,q,30,d)},
  spitz(M,q,d){M.locks([[[308,440],[316,470],[330,514],34],[[350,440],[344,470],[332,514],34],[[329,440],[330,474],[331,524],34]],q,{n:7,pr:aWeich});for(const s of[-1,1])M.lock([[329+s*44,420],[329+s*42,440],[329+s*20,462]],14,q,{n:2,pr:aWeich});aSchnurr(M,q,18,d,1)},
  kurz(M,q,d){aBartFlaeche(M,q,.85);const L=[];for(let i=0;i<13;i++){const a=.12+i/12*2.9,x=329-Math.cos(a)*98,y=356+Math.sin(a)*98;L.push([[x+Math.cos(a)*8,y-26],[x,y-4],[x+Math.cos(a)*6,y+20],30])}M.locks(L,q,{n:7,iw:2,pr:aWeich});aSchnurr(M,q,20,d)},
  voll(M,q,d){ANIME.brann.bart(M,q,'',d?1:0)},
  lang(M,q,d){aBartFlaeche(M,q);M.locks([[[222,262],[216,350],[236,430],[262,520],44],[[436,262],[442,350],[422,430],[398,520],44],[[236,390],[246,460],[272,540],[298,610],54],[[422,390],[412,460],[386,540],[360,610],54],[[268,430],[282,500],[302,570],[322,640],56],[[390,430],[376,500],[356,570],[338,640],56],[[304,446],[314,520],[326,590],[332,660],54],[[354,446],[346,520],[336,590],[332,650],48]],q,{n:13,pr:aWeich});aSchnurr(M,q,34,d)},
  backen(M,q,d){for(const s of[-1,1])M.locks([[[329+s*106,262],[329+s*112,320],[329+s*98,376],34],[[329+s*108,320],[329+s*106,370],[329+s*78,420],40],[[329+s*96,360],[329+s*86,404],[329+s*56,436],36]],q,{n:7,pr:aWeich});aSchnurr(M,q,30,d)}
};

/* ---------- Kopfbedeckungen: z = Verkleinerung, damit hohe Hüte ins Bild passen; frei = ab dieser Höhe bleibt das Haar sichtbar ---------- */
const aStoff=(M,c,a=200,b=20,d=470,e=200)=>M.lin(a,b,d,e,[[0,aMix(c,'#ffffff',.4)],[.45,c],[1,aMix(c,'#10082a',.5)]]);
const aTeil=(M,P,c,w=3.8)=>{M.form(P,typeof c==='string'&&c[0]==='#'?aStoff(M,c):c);M.ink(P.concat([P[0]]),w)};
const aFeder=(M,P,c,w=46)=>{const q=aPelzFarbe(c);M.lock(P,w,q,{n:16,pr:t=>Math.min(1,.14+t*2.4)*Math.pow(1-t,.45)});M.ink(P,2.6,aMix(c,'#20102a',.5),.8)};
const aKrempe=(M,c,b)=>{const P=[[92,176],[196,146],[334,162],[476,146],[578,176],[540,204],[440,206],[334,214],[226,206],[126,204]];M.x.globalAlpha=.32;M.form([[206,200],[334,214],[462,200],[458,250],[334,262],[210,250]],'#1a0c20');M.x.globalAlpha=1;aTeil(M,P,M.lin(0,140,0,214,[[0,aMix(c,'#ffffff',.36)],[.5,c],[1,aMix(c,'#10082a',.6)]]));M.ink([[120,180],[210,160],[334,174],[462,160],[552,180]],3,aMix(c,'#ffffff',.6),.55)};
const aKopfTeil=(M,c)=>{const P=[[218,160],[226,72],[264,26],[312,34],[340,42],[372,32],[416,28],[448,78],[456,160],[334,176]];aTeil(M,P,c);M.ink([[338,46],[336,70],[344,96]],3,M.INK,.55);M.ink([[250,80],[270,48],[300,46]],6,aMix(c,'#ffffff',.6),.5)};
const aHutband=(M,c)=>{const P=[[218,126],[334,144],[456,126],[458,156],[334,176],[216,156]];aTeil(M,P,M.lin(216,0,458,0,[[0,aMix(c,'#ffffff',.4)],[.5,c],[1,aMix(c,'#10082a',.45)]]),2.8)};
const A_HUT={
  filz:{z:.96,frei:150,d(M,h){aKopfTeil(M,h.c);aHutband(M,h.band||'#3a2418');aKrempe(M,h.c)}},
  feder:{z:.93,frei:150,d(M,h){A_HUT.filz.d(M,h);aFeder(M,[[430,150],[470,60],[540,14],[604,60]],h.feder||'#e8e4d8',58);aKnopf(M,430,146,10)}},
  stroh:{z:.96,frei:150,d(M,h){A_HUT.filz.d(M,{c:h.c,band:'#a83a2a'});for(let i=0;i<90;i++){const a=110+M.rnd()*450,b=168+M.rnd()*32;M.ink([[a,b],[a+16,b+(i%2?5:-5)]],1.8,i%3?aMix(h.c,'#4a2c08',.5):aMix(h.c,'#fffad0',.6),.6,()=>1)}for(let i=0;i<46;i++){const a=236+M.rnd()*200,b=50+M.rnd()*70;M.ink([[a,b],[a+14,b+(i%2?6:-6)]],1.8,i%3?aMix(h.c,'#4a2c08',.5):aMix(h.c,'#fffad0',.6),.5,()=>1)}}},
  dreispitz:{z:.95,frei:150,d(M,h){aTeil(M,[[220,150],[232,60],[334,34],[440,60],[452,150]],h.c);const P=[[76,170],[110,70],[180,20],[256,86],[334,108],[416,82],[500,18],[566,72],[594,170],[470,196],[334,212],[200,196]];aTeil(M,P,h.c,4.2);aRand(M,[[80,166],[112,74],[180,26],[256,92],[334,114],[416,88],[498,24],[560,76],[590,166]],'#e8b43c',10);aStein(M,196,112,17,'#d83a34')}},
  narr:{z:.9,frei:190,d(M,h){const a='#c8342c',b='#e0c040';aTeil(M,[[250,190],[200,60],[120,20],[50,90],[40,170],[96,130],[150,140],[206,214]],a);aTeil(M,[[420,190],[470,60],[550,20],[620,90],[630,170],[574,130],[520,140],[464,214]],h.c);aTeil(M,[[220,200],[250,90],[300,20],[360,-40],[440,-50],[400,10],[420,90],[450,200],[334,214]],b);
    for(let i=0;i<9;i++){const t=i/8,x=204+t*262,y=206+Math.sin(t*3.142)*14;aTeil(M,[[x-18,y-14],[x+18,y-14],[x+14,y+10],[x,y+26],[x-14,y+10]],i%2?a:b,2.6)}aKnopf(M,40,178,14);aKnopf(M,630,178,14);aKnopf(M,440,-46,14)}},
  koch:{z:.88,frei:160,d(M,h){const c='#fbf8f0';for(const[a,b,r]of[[236,40,62],[432,40,62],[334,0,78],[290,50,56],[386,50,56]]){const P=[];for(let i=0;i<10;i++){const t=i/10*6.283;P.push([a+Math.cos(t)*r,b+Math.sin(t)*r*.86])}M.form(P,M.lin(a-r,b-r,a+r,b+r,[[0,'#ffffff'],[.5,'#f2ece4'],[1,'#b4aac4']]));M.ink(P.concat([P[0]]),3.4)}aTeil(M,[[212,90],[334,106],[456,90],[460,180],[334,200],[208,180]],M.lin(208,0,460,0,[[0,'#ffffff'],[.5,c],[1,'#b8aeca']]));for(let i=0;i<8;i++)M.ink([[232+i*29,106],[231+i*29,184]],2.2,M.INK,.4)}},
  mitra:{z:.8,frei:160,d(M,h){const t=h.tuch||'#f6f0dc',g=h.gold||'#e0a92c';aTeil(M,[[206,176],[196,60],[250,-40],[334,-120],[420,-40],[472,60],[462,176],[334,196]],t,4.2);M.form([[306,190],[304,-60],[334,-104],[364,-60],[362,190]],M.lin(304,0,364,0,[[0,aMix(h.c,'#ffffff',.5)],[.5,h.c],[1,aMix(h.c,'#2a0c10',.4)]]));for(const s of[-1,1]){M.ink([[334+s*29,188],[334+s*30,-60]],3);M.ink([[334+s*104,40],[334+s*70,-6]],4,g,.9);M.ink([[334+s*104,90],[334+s*56,30]],4,g,.9)}aRand(M,[[206,168],[334,188],[462,168]],g,26);for(const x of[236,284,384,432])aStein(M,x,177,6,'#d83a34');aSiegel(M,334,40,26)}},
  krone:{z:.93,frei:140,d(M,h){const g=h.c||'#f0c040',P=[[210,150],[196,40],[250,96],[278,10],[322,86],[336,-14],[352,86],[396,10],[422,96],[474,40],[460,150],[334,172]];M.eck(P,M.lin(200,0,470,60,[[0,'#fff4b8'],[.4,g],[.7,'#ffe48a'],[1,'#96600f']]));M.path(P,1);M.x.lineWidth=4;M.x.strokeStyle=M.INK;M.x.stroke();aRand(M,[[210,146],[334,166],[460,146]],'#ffdc6a',24);for(const[a,b,c]of[[250,152,'#d83a34'],[334,162,h.st||'#4ac0f8'],[418,152,'#d83a34']])aStein(M,a,b,9,c);for(const[a,b]of[[196,36],[278,6],[336,-18],[396,6],[474,36]])aKnopf(M,a,b,9)}},
  hut:{frei:120,d(M,h){aHexenhut(M,h)}},
  // Schleier der Nonnen: Stirnband, Kinntuch, langer Stoff
  schleier:{z:.97,frei:900,hinten(M,h){aTeil(M,[[150,640],[176,430],[180,220],[232,90],[334,44],[438,90],[488,220],[494,430],[520,640]],aMix(h.c,'#1a1034',.3))},d(M,h){const b=h.band||'#f6f2ea',W=[[216,300],[210,200],[250,176],[334,168],[416,176],[456,200],[446,300],[440,220],[404,204],[334,198],[262,204],[226,222]];
    for(const s of[-1,1]){const p=(a,b)=>[331+s*a,b];const t=aMix(b,'#f8f4f0',aHell(b)>.4?.62:.1);aTeil(M,[p(112,214),p(104,320),p(96,380),p(66,430),p(14,464),p(0,520),p(70,540),p(136,470),p(142,320)],M.lin(...p(140,0),...p(0,500),[[0,aMix(t,'#3a3060',.25)],[1,t]]),3);M.ink([p(116,350),p(96,430),p(40,486)],2.2,M.INK,.4)}aTeil(M,W,b,3);
    const T=[[132,650],[160,470],[172,330],[178,210],[226,96],[334,48],[444,96],[494,210],[500,330],[512,470],[540,650],[446,650],[462,470],[462,330],[454,212],[416,162],[334,146],[250,162],[214,212],[206,330],[206,470],[222,650]];aTeil(M,T,aStoff(M,h.c,170,60,520,500),4);for(const P of[[[190,230],[186,360],[168,520]],[[478,230],[482,360],[500,520]],[[240,110],[290,76],[340,70]]])M.ink(P,3,aMix(h.c,'#1a1034',.4),.5)}},
  kopftuch:{z:.98,frei:190,d(M,h){aTeil(M,[[448,240],[500,300],[520,380],[486,360],[470,390],[446,300]],h.c);const P=[[198,270],[190,190],[226,96],[334,48],[444,96],[476,190],[466,270],[424,206],[334,176],[244,206]];aTeil(M,P,h.c,4);M.clip(P,()=>{for(let r=0;r<6;r++)for(let i=0;i<8;i++){M.x.beginPath();M.x.arc(196+i*40+(r%2?20:0),66+r*34,6,0,7);M.x.fillStyle=h.punkt||'#ffffff';M.x.fill()}});aRand(M,[[200,266],[246,204],[334,174],[424,204],[464,266]],aMix(h.c,'#ffffff',.3),13);aKnopf_(M,460,258,17,h.c)}},
  suedwester:{z:.96,frei:170,d(M,h){aTeil(M,[[206,190],[216,90],[270,38],[334,26],[400,38],[452,90],[462,190]],h.c);for(const P of[[[334,28],[336,170]],[[272,40],[250,110],[246,170]],[[398,40],[420,110],[424,170]]])M.ink(P,3,M.INK,.5);const P=[[100,276],[150,196],[230,158],[334,150],[440,158],[522,196],[572,276],[500,236],[430,212],[334,204],[240,212],[170,236]];aTeil(M,P,aStoff(M,h.c,140,150,520,270),4);M.ink([[140,232],[230,180],[334,168],[440,180],[530,232]],4,'#ffffff',.4)}},
  // Kapuze: der Stoff liegt als Ring um das Gesicht
  kapuze:{z:.96,frei:900,ring:1,hinten(M,h){aTeil(M,[[130,650],[150,420],[158,230],[214,84],[334,28],[456,84],[512,230],[520,420],[540,650]],aMix(h.c,'#0a0418',.55))},d(M,h){const T=[[100,660],[132,500],[142,340],[148,220],[206,78],[334,20],[464,78],[522,220],[528,340],[540,500],[570,660],[430,600],[470,500],[476,360],[466,230],[420,130],[334,96],[248,130],[202,230],[190,360],[196,500],[238,600]];aTeil(M,T,aStoff(M,h.c,150,40,540,520),4.2);for(const P of[[[176,240],[166,360],[160,500]],[[494,240],[502,360],[512,500]],[[230,110],[280,62],[340,50]],[[430,100],[484,190],[496,280]]])M.ink(P,3.4,M.INK,.4);M.ink([[206,232],[250,140],[334,106],[418,140],[462,232]],4,aMix(h.c,'#ffffff',.5),.6);
    if(h.k==='katze')for(const s of[-1,1]){aTeil(M,[[334+s*70,64],[334+s*150,120],[334+s*140,-20]],h.c);M.form([[334+s*92,68],[334+s*136,100],[334+s*130,18]],'#c8788a')}if(h.glow)aStein(M,334,64,10,h.glow)}},
  reif:{frei:0,z:.98,d(M,h){const c=h.c||'#cfd6e4',R=[[208,236],[250,196],[334,182],[418,196],[462,236]];
    if(h.k==='bluete'){for(let i=0;i<9;i++)aBlatt(M,214+i*30,214-Math.sin(i/8*3.142)*46,i%2?-.9:2.2,34);for(let i=0;i<6;i++)aBlume(M,222+i*46,204-Math.sin(i/5*3.142)*38,14,['#ff9ac0','#ffffff','#ffd070'][i%3]);return}
    if(h.k==='spinne'){M.x.globalAlpha=.4;M.form([[200,120],[334,60],[466,120],[480,400],[420,300],[334,280],[244,300],[184,400]],'#c8c4e0');M.x.globalAlpha=1;for(let i=0;i<9;i++){const t=i/8;M.ink([[334,90],[200+t*268,280+Math.abs(t-.5)*200]],1.8,'#f0ecff',.75,()=>1)}for(const r of[60,110,160])M.ink([[334-r,120+r*.7],[334,96+r],[334+r,120+r*.7]],1.8,'#f0ecff',.75,()=>1)}
    if(h.k==='phoenix')for(let i=0;i<7;i++){const t=i/6-.5,l=[60,84,104,124,104,84,60][i];aFeder(M,[[334+t*200,206-Math.cos(t*3)*30],[334+t*250,170-l*.55],[334+t*310,176-l]],i%2?'#ff9a3a':'#e8481e',36)}
    aRand(M,R,c,14);if(h.k==='eis'||h.k==='stern')for(let i=0;i<7;i++){const t=i/6,a=226+t*216,b=208-Math.sin(t*3.142)*34,l=i%2?34:62;M.eck([[a-11,b],[a+(t-.5)*30,b-l],[a+11,b]],M.lin(a-10,b,a+10,b,[[0,'#ffffff'],[1,c]]));M.ink([[a-11,b],[a+(t-.5)*30,b-l],[a+11,b]],2.6)}aStein(M,334,184,11,h.glow||'#6ad0ff')}},
  // Helm: Kuppel mit Grat, Stirnrand, Wangenklappen
  helm:{z:.93,frei:206,d(M,h,o){const c=aMix(h.c,'#e8ecf8',.12),z=h.trim||h.wings||(h.mond&&'#c8b8ff')||'#e0b040',L=aMix(c,'#ffffff',.62),D=aMix(c,'#14103a',.55),k=h.k,q=aPelzFarbe;
    if(h.wings||k==='walk'||k==='greif')for(const s of[-1,1])for(let i=0;i<4;i++)aFeder(M,[[334+s*122,190-i*14],[334+s*(176-i*8),150-i*30],[334+s*(236-i*26),104-i*40]],k==='greif'?'#e8dcc4':h.wings||'#f6f8ff',40);
    if(h.geweih)for(const s of[-1,1]){const f=q(h.geweih),p=(a,b)=>[334+s*a,b];M.locks([[p(90,110),p(150,60),p(190,-10),p(186,-60),26],[p(160,46),p(220,20),p(246,-20),18],[p(140,68),p(134,10),p(150,-40),18]],f,{n:4,pr:t=>1-t*.8})}
    if(k==='drache'||k==='eber')for(const s of[-1,1])M.lock(k==='eber'?[[334+s*118,250],[334+s*168,246],[334+s*176,190]]:[[334+s*96,110],[334+s*170,80],[334+s*200,10],[334+s*170,-40]],38,q('#e8dcb8'),{n:5,pr:t=>1-t*.9});
    if(k==='frostwolf'||o.wolfH)for(const s of[-1,1]){aTeil(M,[[334+s*52,70],[334+s*142,140],[334+s*146,-26]],M.lin(334+s*60,60,334+s*150,60,[[0,L],[1,D]]));M.form([[334+s*78,76],[334+s*128,112],[334+s*132,18]],'#8a1424')}
    if(k==='garde'||h.busch)M.locks([[[334,60],[320,0],[260,-20],[220,20],60],[[338,60],[350,-6],[420,-24],[470,30],60],[[336,64],[336,0],[340,-40],60]],q(h.busch||'#c8342c'),{n:12});
    const P=[[196,226],[196,150],[240,74],[334,36],[430,74],[474,150],[472,226],[334,248]];M.form(P,M.lin(200,50,470,230,[[0,c],[.2,L],[.42,c],[.75,aMix(c,'#14103a',.25)],[1,D]]));M.ink(P.concat([P[0]]),4.2);
    M.form([[316,44],[334,30],[354,44],[352,236],[318,236]],M.lin(316,0,354,0,[[0,L],[.5,c],[1,D]]));M.ink([[317,46],[319,234]],2.8);M.ink([[353,46],[351,234]],2.8);M.ink([[246,110],[270,84],[300,70]],9,'#ffffff',.7);
    if(h.mond){M.x.beginPath();M.x.arc(334,70,54,.5,2.64);M.x.arc(334,52,46,2.4,.74,true);M.x.closePath();M.x.fillStyle=h.mond;M.x.fill();M.x.lineWidth=3;M.x.strokeStyle=M.INK;M.x.stroke()}
    for(const s of[-1,1]){const p=(a,b)=>[332+s*a,b],W=[p(142,216),p(104,230),p(100,310),p(86,384),p(112,404),p(136,330)];M.form(W,M.lin(...p(142,220),...p(90,400),[[0,s<0?L:c],[1,D]]));M.ink(W.concat([W[0]]),3.4)}
    aRand(M,[[194,220],[334,244],[474,220]],z,22);for(let i=0;i<7;i++){const t=i/6;aKnopf(M,214+t*240,223+Math.sin(t*3.142)*12,3.4)}
    if(k==='nacht'||k==='asche')for(const a of[-1,0,1])M.lock([[334+a*70,70+Math.abs(a)*20],[334+a*84,20],[334+a*96,-30+Math.abs(a)*20]],30,q(k==='asche'?'#5a5058':'#9aa4c8'),{n:2,pr:t=>1-t});
    if(o.wolfH){M.form([[296,226],[372,226],[358,300],[334,316],[310,300]],M.lin(296,226,372,310,[[0,L],[.5,c],[1,D]]));M.ink([[296,226],[310,300],[334,316],[358,300],[372,226]],3.4);M.form([[318,290],[350,290],[334,308]],'#14121a');for(const s of[-1,1])M.ink([[334+s*18,246],[334+s*30,240]],7,'#ffd23a',1,()=>1)}
    if(h.geweih)for(const s of[-1,1])for(let i=0;i<3;i++)aBlatt(M,334+s*(60+i*26),206-i*8,s>0?-.4:3.5,34);if(h.glow)aStein(M,334,150,12,h.glow)}}
};
const aKnopf_=(M,a,b,r,c)=>{const P=[];for(let i=0;i<8;i++){const t=i/8*6.283;P.push([a+Math.cos(t)*r,b+Math.sin(t)*r*.86])}aTeil(M,P,c,3)};

/* ---------- Besondere Züge der Nebenfiguren ---------- */
const aRinge=(M,c='#e8b840',y=396)=>{for(const s of[-1,1])aStein(M,s<0?214:444,y,8,c)};
const A_EXTRA={
  magnus:{vorn(M){aRand(M,[[210,218],[262,184],[334,174],[406,184],[458,218]],'#e8b43c',14);aSiegel(M,334,172,18)}},
  nyra:{haut(M){M.form([[222,294],[300,282],[334,290],[380,280],[434,290],[432,352],[384,362],[334,350],[278,364],[226,354]],'rgba(160,24,52,.62)')},kleid(M){for(const s of[-1,1])M.ink([[334+s*70,506],[334+s*40,550],[334,574]],3.4,'#8a7a6a',1,()=>1);const P=[[308,562],[360,562],[334,622]];M.eck(P,M.lin(308,562,360,610,[[0,'#8a7ac0'],[.4,'#1a1230'],[1,'#040208']]));M.ink(P.concat([P[0]]),3)}},
  livia:{vorn(M){aBlume(M,222,170,20,'#f4f0ff')}},
  mondlose:{hinten(M){const x=M.x;x.beginPath();x.arc(334,250,238,0,7);x.fillStyle=M.rad(334,250,264,[[0,'#0a0614'],[.86,'#0a0614'],[.9,'#b8a8e8'],[.94,'#5a4a90'],[1,'#2a1e4a']]);x.fill()},haut(M){for(const[a,s]of[[262,-1],[398,1]])M.ink([[a,346],[a+s*6,392],[a+s*2,440]],8,'#1a1028',.9,t=>Math.min(1,.3+t)*Math.pow(1-t,.4))},vorn(M){aRand(M,[[210,222],[262,188],[334,176],[406,188],[458,222]],'#cfc8e0',11);const x=M.x;x.beginPath();x.arc(334,150,34,.4,2.74);x.arc(334,138,28,2.5,.64,true);x.closePath();x.fillStyle='#f0ecff';x.fill();x.lineWidth=3;x.strokeStyle=M.INK;x.stroke()}},
  vampir:{hinten(M){for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b];aTeil(M,[p(40,580),p(96,450),p(140,340),p(216,262),p(232,430),p(226,620)],M.lin(...p(270,240),...p(100,580),[[0,'#c81c3c'],[.5,'#8a0c24'],[1,'#22060e']]),4)}},haut(M){},mund(M,talk){for(const s of[-1,1])M.eck([[329+s*13-3,414-talk*3],[329+s*13+3,414-talk*3],[329+s*13,425+talk]],'#ffffff')}},
  hedda:{vorn(M){for(let i=0;i<7;i++)aBlatt(M,232+i*32,196-Math.sin(i/6*3.142)*38,i%2?-.7:2.4,36);for(const a of[262,340,410])aStein(M,a,168,6,'#d83a34')}},
  hofdame:{vorn(M){aRinge(M,'#fff0c0')}},haendler:{vorn(M){aRinge(M,'#e8b840',372)}},
  schreiber:{vorn(M){const x=M.x;for(const[a,r]of[[272,42],[386,40]]){x.beginPath();x.ellipse(a,320,r,36,0,0,7);x.fillStyle='rgba(220,240,255,.16)';x.fill();x.lineWidth=7;x.strokeStyle=M.INK;x.stroke();x.lineWidth=4;x.strokeStyle='#d8a848';x.stroke()}aRand(M,[[313,314],[330,308],[347,314]],'#d8a848',7);M.ink([[230,312],[214,306]],5,'#d8a848',1,()=>1);M.ink([[426,312],[440,306]],5,'#d8a848',1,()=>1)}}
};
A_EXTRA.vampirin=A_EXTRA.vampir;

/* ---------- Nox: Wolf von vorn, das Fell läuft vom Gesicht nach außen ---------- */
let A_NOXFELL=null;
const aNoxSpitz=t=>Math.min(1,.12+t*2.6)*Math.pow(1-t,.6);
function aNoxFell(M,q,g){
  const{form}=M,W=aNoxSpitz,S=(P,w,f=q,p={})=>M.lock(P,w,f,{n:5,iw:1.9,pr:M.PS,...p});
  form([[170,640],[150,500],[172,380],[214,280],[330,200],[446,280],[488,380],[510,500],[490,640]],q.tief);
  for(let r=0;r<6;r++)for(const s of[-1,1])for(let i=0;i<6;i++){const t=i/5,a=330+s*(150-t*122+r*3),b=236+r*56+t*66;S([[a-s*22,b-34],[a+s*4,b+16],[a+s*(26-t*16),b+58],[a+s*(24-t*18),b+92]],54,i===0&&r<4?{...q,h:[[0,q.dunkel],[.5,q.mittel],[1,q.hell]]}:q,{h:1,n:10,pr:W})}
  for(let r=0;r<3;r++)for(let i=0;i<7;i++){const a=330+(i-3)*36+(r%2?14:-6),b=430+r*44+Math.abs(i-3)*-8;S([[a,b-44],[a+(i-3)*2,b+4],[a+(i-3)*3,b+66]],52,r<2&&Math.abs(i-3)<2?g:q,{h:1,n:10,pr:W})}}
function aNoxKopf(M,oh,q,g){const{x,form,ink,lin,rnd}=M,W=aNoxSpitz,S=(P,w,f=q,p={})=>M.lock(P,w,f,{n:5,iw:1.9,pr:M.PS,...p});M.keim(777);
  // Ohren: außen dunkel, innen helle Haare
  for(const s of[-1,1]){const p=(a,b)=>[330+s*(a+oh*(200-b)*.28),b+oh*(200-b)*.22],O=[p(38,190),p(56,128),p(98,54),p(126,20),p(140,70),p(146,140),p(132,216)];form(O,lin(...p(60,60),...p(150,190),[[0,q.mittel],[1,q.tief]]));form([p(66,180),p(84,118),p(120,56),p(128,120),p(118,200)],lin(...p(110,60),...p(90,200),[[0,'#8a5a68'],[1,'#2e1a28']]));ink(O,4.2);
    for(const[a,b,c,d,w]of[[60,196,92,104,24],[80,206,106,120,24],[104,214,118,126,22]])S([p(a,b),p((a+c)/2-4,(b+d)/2),p(c,d)],w,g);S([p(134,212),p(142,150),p(136,84)],22);S([p(40,196),p(54,142),p(80,86)],22)}
  // Wangenfell in drei Stufen
  for(const[k,f]of[[0,q],[1,q],[2,g]])for(const s of[-1,1])for(let i=0;i<6;i++){const t=i/5,a=-.35+t*1.35,R=k===0?1:k===1?.86:.68,cx=330+s*Math.cos(a)*92*R,cy=306+Math.sin(a)*104*R+k*6;S([[cx,cy],[cx+s*Math.cos(a+.2)*44,cy+Math.sin(a+.2)*40+8],[cx+s*Math.cos(a+.45)*(92-k*16),cy+Math.sin(a+.45)*(82-k*10)+16]],k===2?34:44,f,{n:7})}
  // Kopf: schmal zulaufend
  const K=[[226,262],[238,206],[278,166],[330,154],[382,166],[422,206],[434,262],[418,312],[388,350],[372,402],[330,430],[288,402],[272,350],[242,312]];form(K,lin(250,160,410,420,[[0,'#5c5878'],[.45,q.mittel],[1,q.dunkel]]));
  // helle Maske: Brauenflecken, Wangen, Schnauze
  for(const s of[-1,1]){form([[330+s*30,250],[330+s*62,224],[330+s*84,232],[330+s*66,252],[330+s*42,264]],'rgba(150,146,184,.55)');form([[330+s*34,322],[330+s*70,322],[330+s*92,300],[330+s*84,346],[330+s*54,386],[330+s*34,372]],'rgba(142,138,176,.5)')}
  // feines Fell: kurze Haare, die von der Nase weg laufen
  M.clip(K,()=>{for(let i=0;i<560;i++){const a=222+rnd()*216,b=152+rnd()*250;if(Math.abs(a-330)<30&&b>330)continue;const d=Math.atan2(b-372,a-330),l=10+rnd()*16,hell=rnd();ink([[a,b],[a+Math.cos(d)*l*.6+rnd()*3,b+Math.sin(d)*l*.6],[a+Math.cos(d)*l,b+Math.sin(d)*l]],2.6,hell>.62?q.spitze:hell>.3?q.hell:q.tief,.42,M.spitz)}});
  ink([[242,312],[226,262],[238,206]],3,M.INK,.6);ink([[418,312],[434,262],[422,206]],3,M.INK,.6);
  for(const[a,b,c,d,w]of[[262,214,238,166,34],[398,214,422,166,34],[284,206,262,140,38],[376,206,398,140,38],[308,214,296,132,38],[352,214,364,132,38],[330,220,330,136,40],[296,240,280,184,26],[364,240,380,184,26],[318,246,312,190,24],[342,246,348,190,24]])S([[a,b],[(a+c)/2+(a-330)*.1,(b+d)/2],[c,d]],w,{...q,h:[[0,'#4c4866'],[.5,q.mittel],[1,q.dunkel]]},{h:1,pr:W,n:9,iw:1.6});
  // Schnauze: heller Rücken, schmale Seiten
  form([[296,300],[312,262],[330,254],[348,262],[364,300],[376,352],[382,392],[362,420],[330,428],[298,420],[278,392],[284,352]],lin(284,270,384,420,[[0,'#8c88ac'],[.5,'#5e5a78'],[1,'#302c42']]));
  form([[314,268],[330,258],[346,268],[350,330],[330,344],[310,330]],'rgba(24,20,36,.5)');ink([[297,304],[286,350],[278,390]],3,M.INK,.75);ink([[363,304],[374,350],[382,390]],3,M.INK,.75);
  for(let i=0;i<70;i++){const s=i%2?1:-1,a=330+s*(12+rnd()*34),b=290+rnd()*90;ink([[a,b],[a+s*5,b+9],[a+s*11,b+14]],2.2,rnd()>.4?'#c4c0dc':'#241f34',.4,M.spitz)}}
// Der Kopf ohne Augen und Maul liegt je Ohrenstellung fertig bereit, neu gezeichnet wird nur, was sich bewegt
const A_NOXKOPF=new Map(),aOhr=G=>Math.round(Math.min(1,G.t+G.w*.55)*8)/8;
function aLage(L,key,x,fn){let k=L.get(key);if(!k){k=document.createElement('canvas');k.width=x.canvas.width;k.height=x.canvas.height;fn(animeWerk(k,1));L.set(key,k);if(L.size>10)L.delete(L.keys().next().value)}return k}
function aNox(M,o,G){
  const{x,form,ink,lin,rnd,rad}=M,q=aHaar('#0c0a16','#1e1b2c','#38344e','#625e84','#a09cc4','#c8ccff'),g=aHaar('#26222f','#4a465c','#7c7896','#aeaac8','#e2e0f2'),mk=-13*G.f+15*G.t;
  const S=(P,w,f=q,p={})=>M.lock(P,w,f,{n:5,iw:1.9,pr:M.PS,...p});
  // Nackenfell: bleibt immer gleich, darum nur einmal gezeichnet
  if(!A_NOXFELL){A_NOXFELL=document.createElement('canvas');A_NOXFELL.width=x.canvas.width;A_NOXFELL.height=x.canvas.height;aNoxFell(animeWerk(A_NOXFELL,1),q,g)}
  aLegen(M,A_NOXFELL);const oh=aOhr(G);x.save();aHaltung(M,G,330,470);aLegen(M,aLage(A_NOXKOPF,oh,x,K=>aNoxKopf(K,oh,q,g)),1);M.keim(99);
  // Maul
  const A=G.auf,Y=b=>402+(b-402)*A;
  if(A>.12){form([[290,402],[330,398],[370,402],[356,Y(440)],[330,Y(452)],[304,Y(440)]],'#4a1420');form([[308,Y(428)],[330,Y(420)],[352,Y(428)],[330,Y(447)]],'#e07a86');for(const s of[-1,1])M.eck([[330+s*33,404],[330+s*20,402],[330+s*27,404+22*Math.min(1,A*1.3)]],'#fffdf0');form([[298,Y(436)],[330,Y(452)],[362,Y(436)],[350,Y(464)],[330,Y(470)],[310,Y(464)]],'#4c4862');ink([[296,Y(430)],[310,Y(462)],[330,Y(470)],[350,Y(462)],[364,Y(430)]],3)}
  ink([[330,378],[330,400]],3.2);ink([[272,396+mk],[298,410],[330,400],[362,410],[388,396+mk]],3.8);
  if(G.w>.15)for(const s of[-1,1]){if(A<.3)M.eck([[330+s*42,404],[330+s*29,407],[330+s*37,406+22*G.w]],'#fffdf0');for(const k of[0,1,2])ink([[330+s*(16+k*4),318-k*16],[330+s*(34+k*3),328-k*14]],3.4,M.INK,.8*G.w)}
  // Nase
  const N=[[302,346],[316,335],[330,333],[344,335],[358,346],[350,366],[330,380],[310,366]];form(N,lin(302,334,356,378,[[0,'#50506a'],[.45,'#1c1a28'],[1,'#06050a']]));ink(N.concat([N[0]]),3);ink([[312,345],[326,340],[340,341]],5,'#ccd0ea',.85);for(const s of[-1,1])ink([[330+s*17,356],[330+s*12,364],[330+s*17,368]],4,'#000',.9);
  // Augen: bernsteinfarben, schräg, dunkel umrandet
  for(const s of[-1,1]){const p=(a,b)=>[330+s*a,b],k=8*G.w-8*G.t,Zu=Math.max(G.zu,G.lach),z=(b,u)=>aZw(b,u,Zu*.94);if(Zu>.93){ink(G.lach>.9?[p(36,296),p(60,276),p(88,284)]:[p(36,292),p(58,298),p(86,278)],6.4,'#06050a');continue}
    const zu=5*G.w+4*G.e+3*G.t,E=[p(36,292+k*.5),p(48,z(274+k*.5+zu,294)),p(68,z(264+zu,292)),p(88,z(268-k*.3,279)),p(80,286),p(58,297-4*G.f)];form([p(26,300+k),p(44,z(268+k*.6,288)),p(70,z(255,284)),p(98,z(262-k*.4,274)),p(84,292),p(56,304)],'#08060c');form(E,rad(...p(64,282),28,[[0,'#fff6b0'],[.35,'#ffcc38'],[.8,'#e08412'],[1,'#8a4408']]));
    M.clip(E,()=>{const a=330+s*65+G.bx*.8,b=281+G.by*.7;for(let i=0;i<26;i++){const w=i/26*6.283;ink([[a+Math.cos(w)*9,b+Math.sin(w)*9],[a+Math.cos(w)*19,b+Math.sin(w)*19]],1.6,i%2?'#fff0a0':'#a8560c',.5,()=>1)}x.beginPath();x.ellipse(a,b,7.4,9.4,0,0,7);x.fillStyle='#0a0710';x.fill();form([p(30,262),p(100,250),p(92,z(270+zu,284)),p(66,z(268+zu,296)),p(44,z(280+zu,298))],'rgba(30,14,8,.5)');x.fillStyle='#fff';x.beginPath();x.ellipse(a-5,b-5,3.8,4.6,0,0,7);x.fill();x.beginPath();x.arc(a+5,b+6,2,0,7);x.fill()});
    S([p(26,276+k*1.6-G.br*5),p(54,250+k*.8-G.br*7),p(100,238-k-G.br*5)],15,q,{n:2,pr:t=>Math.min(1,.3+t*2)*(1-t*.8)})}
  // Schnurrhaare
  for(const s of[-1,1])for(let i=0;i<3;i++)ink([[330+s*40,388+i*8],[330+s*96,382+i*14],[330+s*140,392+i*20]],1.8,'#d8d4ec',.55,M.spitz);
  // Stirnplatte sitzt am Kopf, das Geschirr am Körper
  const a=o.a,h=o.h;
  if(h){const c=h.c||'#b8bcc8',z=h.trim||'#e0a92c',P=[[294,172],[330,158],[366,172],[360,240],[330,322],[300,240]];form(P,lin(294,170,366,300,[[0,aMix(c,'#ffffff',.6)],[.5,c],[1,aMix(c,'#14103a',.5)]]));ink(P.concat([P[0]]),3.6);aRand(M,[[298,176],[303,238],[330,312],[357,238],[362,176]],z,7);
    if(h.mond||h.geweih||h.k==='drache')for(const s of[-1,1])M.lock([[330+s*22,184],[330+s*50,150],[330+s*46,96]],20,aPelzFarbe(h.mond||h.geweih||'#e8dcb8'),{n:3,pr:t=>1-t*.85});aStein(M,330,206,10,h.glow||'#ffe07a')}
  x.restore();
  if(a){const c=a.c||'#4a5466',z=a.trim||'#e0a92c',G=[[118,556],[220,530],[330,566],[440,530],[542,556],[534,586],[440,564],[330,604],[220,564],[126,586]];form([[96,580],[220,548],[330,588],[440,548],[564,580],[590,670],[70,670]],lin(0,540,0,650,[[0,aMix(c,'#ffffff',.3)],[1,aMix(c,'#0a0820',.5)]]));form(G,lin(120,520,540,610,[[0,aMix(z,'#fffbe0',.7)],[.45,z],[1,aMix(z,'#2a0c10',.45)]]));ink(G.concat([G[0]]),3.4);aZier(M,{...a,glow:null});a.glow?aStein(M,330,582,13,a.glow):aSiegel(M,330,582,15)}
}

// Tiere zeichnen ihr Porträt ganz selbst; Rhovan steht in rhovanbild.js
const AN_TIER={wolf:aNox};

/* ---------- Aus dem Aussehen einer Figur wird ihr Porträt ---------- */
const aHell=c=>{const p=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return(p[0]*.3+p[1]*.59+p[2]*.11)/255};
// Aus einer Haarfarbe werden sechs Töne; sehr dunkles Haar glänzt bläulich, damit die Strähnen sichtbar bleiben
const aHaarAus=c=>{const d=aHell(c)<.2,w=aHell(c)>.6,l=d?'#a8a8d8':'#ffe6b8';return aHaar(aMix(c,d?'#0a0612':'#2a0c20',w?.52:.6),aMix(c,'#2a0c20',w?.3:.28),d?aMix(c,l,.1):c,aMix(c,w?'#ffffff':l,w?.45:.3),aMix(c,w?'#ffffff':l,w?.85:.56),d?'#ccd4ff':'#fff6d0')};
const aAugeAus=c=>[aMix(c,'#08061a',.66),aMix(c,'#08061a',.18),aMix(c,'#ffffff',.26),aMix(c,'#ffffff',.7)];
const A_LEER={};
function aFigur(o){
  const id=o.pid||o.fid||o.nf,H=ANIME[id],N=!H&&typeof NF!=='undefined'&&NF[id]||A_LEER;if(!H&&(N===A_LEER||!A_FRISUR[N.f]))return null;
  const F={id,N,h:o.h||null,a:{...(o.a||{t:'tunic',c:'#888888'})},cape:o.a&&o.a.cape||o.cape,scarf:o.scarf,seal:o.seal,bseal:o.bseal,wolfX:o.wolfX,wolfH:o.wolfH,X:A_EXTRA[id]||A_LEER,keim:7};
  F.a.t=F.a.t||'tunic';
  if(H)Object.assign(F,H,{hinten:H.hinten,vorn:H.vorn,kleid:H.kleid,bart:H.bart});
  else{const V=A_FRISUR[N.f],kind=!!o.child,fem=!!o.fem||kind&&(o.hs==='long'||id==='kaelakind'),q=aHaarAus(id==='kaelakind'?'#e07a2c':o.hair),b=N.bart&&N.bart!=='stoppel'&&A_BART[N.bart],bq=o.beard&&o.beard!==o.hair?aHaarAus(o.beard):q;
    for(let i=0;i<id.length;i++)F.keim=(F.keim*31+id.charCodeAt(i))%99991+1;
    Object.assign(F,{q,kind,fem,mann:fem||kind?0:1,haut:aMix(o.skin,'#fff0e6',id==='mondlose'?.12:.36),auge:aAugeAus(N.iris||'#6a5a3a'),form:N.auge,brauf:aMix(aHell(o.hair)>.6?aMix(o.hair,'#5a4a4a',.5):aMix(o.hair,'#140810',.45),'#3a1a1c',.2),braue:N.braue||(N.alt>1&&!fem?1.3:1),
      lippe:N.lippe,spott:N.spott,freck:N.freck,alt:N.alt,breit:N.breit,narbe:N.narbe,narbe2:N.narbe2,stoppel:N.stoppel,ohren:V.ohr&&!fem,pony:V.schaedel?2:/^glatt/.test(N.f)?0:1,zufall:9,
      hinten:(M,q,f)=>{if(V.schaedel)aSchaedel(M,f.haut);V.h(M,q,f)},vorn:(M,q,f)=>V.v(M,q,f),trim:F.a.trim,bart:b?(M,_,ex,talk)=>b(M,bq,talk?-3:0):null})}
  if(id==='kael'){F.auge=F.wolfX&&F.wolfX.klaue?A_AUGE.bernstein:o.seal?'bernstein':'blau'}else if(o.seal&&id!=='kaela')F.auge='bernstein';
  if(F.wolfX&&F.wolfX.iris)F.auge=aAugeAus(F.wolfX.iris);if(o.vampX)aVampir(F,o);
  // Welche Form die Kopfbedeckung hat: Helm und Reif nach der Ausrüstung, sonst nach NF
  const t=F.h&&F.h.t;F.hut=!F.h?null:t==='helm'?A_HUT.helm:N.hut?A_HUT[N.hut]:A_HUT[t]||null;return F}
// Wolfsgestalt: Ohren und Fänge
const aWolfsohren=(M,c)=>{const q=aPelzFarbe(c);for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b];aTeil(M,[p(54,96),p(150,176),p(176,90),p(164,-6),p(100,34)],M.lin(...p(60,20),...p(170,160),[[0,q.hell],[1,q.dunkel]]),4);M.form([p(84,100),p(142,146),p(156,84),p(152,30),p(112,58)],'#b8707a');M.locks([[p(70,112),p(96,70),p(126,44),26],[p(100,132),p(120,92),p(138,66),24],[p(134,168),p(158,120),p(180,96),26]],q,{n:4,iw:2})}};
// Körper, Haar und Hut ändern sich beim Sprechen nicht: Sie liegen fertig in drei Schichten, neu gezeichnet wird nur das Gesicht dazwischen
const A_SCHICHT=new Map();
// Ein fertiges Bild auflegen; mit = 1 dreht es sich mit dem Kopf (aHaltung), sonst liegt es fest
function aLegen(M,b,mit){const x=M.x;x.save();if(mit&&M.H)x.setTransform(...M.H);else x.setTransform(1,0,0,1,0,0);x.drawImage(b,0,0);x.restore()}
// Kopfhaltung: dreht und schiebt alles Folgende um den Hals (hx, hy im Raster)
function aHaltung(M,G,hx,hy){M.H=null;if(!G.neig&&!G.dx&&!G.dy)return;const x=M.x,t=x.getTransform(),px=t.a*hx+t.c*hy+t.e,py=t.b*hx+t.d*hy+t.f,k=x.canvas.width/640,c=Math.cos(G.neig),s=Math.sin(G.neig),H=M.H=[c,s,-s,c,px-c*px+s*py+G.dx*k,py-s*px-c*py+G.dy*k];
  x.setTransform(new DOMMatrix(H).multiply(t))}
function animeMalen(c,F,o,G){
  if(AN_TIER[F.id]){AN_TIER[F.id](animeWerk(c,1),o,G);return null}
  const sk=aSchluessel(o,[]);let S=A_SCHICHT.get(sk);if(!S){S=[0,1,2].map(n=>{const b=document.createElement('canvas');b.width=c.width;b.height=c.height;animeTeil(b,F,n);return b});S.bart=F.bart?[0,1].map(t=>{const b=document.createElement('canvas');b.width=c.width;b.height=c.height;animeTeil(b,F,4,t);return b}):null;A_SCHICHT.set(sk,S);if(A_SCHICHT.size>12)A_SCHICHT.delete(A_SCHICHT.keys().next().value)}
  return animeTeil(c,F,3,G,S)}
// n: 0 alles hinter dem Gesicht, 1 Haar vorn, 2 Schmuck und Hut, 3 das ganze Bild mit Gesicht, 4 Bart (G = 1: beim Sprechen)
function animeTeil(c,F,n,G,S){
  const Z=Math.min(F.hut&&F.hut.z||1,F.N.f==='dutt'&&!F.hut?.95:1,F.wolfX?.95:1),M=animeWerk(c,Z,1),x=M.x,q=F.q,kopf=fn=>{x.save();x.translate(330,452);x.rotate(-.035);if(F.kind)x.scale(.94,.94);x.translate(-330,-452);fn();x.restore()};
  if(F.ink)M.INK=F.ink;M.zufall=F.zufall||0;M.keim(F.keim);const los=(k,fn)=>{M.keim(F.keim+k*131);fn()},oben=(y,fn)=>{x.save();x.beginPath();x.rect(-300,y,1300,900);x.clip();fn();x.restore()};
  if(n===0){
    los(1,()=>{if(F.X.hinten)F.X.hinten(M)});
    if(F.cape&&!F.eigenKleid)aUmhang(M,F.cape);
    los(2,()=>kopf(()=>{if(F.hut&&F.hut.hinten)F.hut.hinten(M,F.h);if(!(F.hut===A_HUT.schleier))if(F.hut===A_HUT.kapuze){M.clip([[196,640],[170,430],[172,230],[230,110],[334,60],[440,110],[498,230],[500,430],[474,640]],()=>F.hinten(M,q,F))}else F.hinten(M,q,F)}));
    // Körper; Kinder sind schmaler
    x.save();if(F.kind){x.translate(334,0);x.scale(.76,1);x.translate(-334,0)}
    aHals(M,F.haut,F.kind?0:F.mann);los(3,()=>{if(F.kleid)F.kleid(M,F);else{const a={...F.a,mann:F.mann};if(a.t==='robe'&&!a.trim)a.trim=aMix(a.c,'#1a1034',.4);(aKleid[a.t]||aKleid.tunic)(M,a)}});
    los(4,()=>{if(!F.kleid)aZier(M,F.a);if(F.fell&&!F.a.k&&!F.kleid)for(const s of[-1,1])aPelz(M,334+s*92,522,s,F.fell,150,2);if(F.schmuck)F.schmuck(M,F);aBeiwerk(M,F.N,F);if(F.scarf)aTuch(M,F.scarf,F.mann);if(F.bseal&&F.siegelrest)F.siegelrest(M);if(F.X.kleid)F.X.kleid(M);if(F.seal){const r=F.id==='kaela'?20:22;aSiegel(M,334,584,r);wdSprung(M,334,584,r,F.sprung)}});x.restore()}
  if(n===3){aLegen(M,S[0]);aHaltung(M,G,330,452);kopf(()=>{const f={...F,nach:M=>{if(F.X.haut)F.X.haut(M);if(F.nach)F.nach(M)}};
    if(F.X.haut){const v=F.vor;f.nach=F.nach;f.vor=M=>{if(v)v(M);F.X.haut(M)}}
    los(5,()=>aGesicht(M,f,G));if(F.X.mund||F.wolfX)(F.X.mund||A_EXTRA.vampir.mund)(M,Math.min(1,G.auf*1.6))});
    if(S.bart)aLegen(M,S.bart[G.auf>.25?1:0],1);aLegen(M,S[1],1);kopf(()=>aBrauen(M,F.hut===A_HUT.helm?{...F,braue:(F.braue||1)*.8}:F,G));aLegen(M,S[2],1)}
  if(n===4)kopf(()=>los(6,()=>F.bart(M,q,'',G)));
  // Unter Hut und Helm bleibt nur das Haar sichtbar, das herausschaut
  if(n===1)kopf(()=>{los(7,()=>{const H=F.hut,v=()=>F.vorn(M,q,F);if(!H||!H.frei)v();else if(H===A_HUT.schleier);else if(H===A_HUT.kapuze)M.clip([[202,600],[196,360],[208,230],[254,136],[334,100],[414,136],[462,230],[472,360],[466,600]],v);else oben(H.frei,v)});
    if(F.wolfX)los(8,()=>aWolfsohren(M,F.wolfX.fell||'#4a3020'))});
  if(n===2)kopf(()=>{if(F.X.vorn&&!(F.hut===A_HUT.kapuze&&F.id!=='hedda'))F.X.vorn(M);
    los(9,()=>{if(F.hut)F.hut.d(M,F.h,F)})});
  return{Z,kopf,M}}

/* ---------- Einbau: fertige Bilder merken und in die Porträtfelder setzen ---------- */
const A_BREITE=448,A_HOEHE=420,A_BILD=new Map();
// Nur was man im Porträt sieht, gehört in den Schlüssel (Waffe, Beine und Bewegung nicht)
const aSchluessel=(o,r)=>JSON.stringify([o.pid||o.fid||o.nf,o.hair,o.fri,o.beard,o.skin,o.a,o.h,o.cape,o.scarf,o.seal?1:0,o.bseal,o.wolfX&&[o.wolfX.fell,o.wolfX.iris],o.wolfH,o.vampX?1:0,o.rp,o.wd,...r]);
function animeBild(o,ex='neutral',talk,blink,schatten){
  const tier=o.pid||o.fid,key=aSchluessel(o,[ex,talk?1:0,blink?1:0,schatten?1:0]);let c=A_BILD.get(key);
  if(c){A_BILD.delete(key);A_BILD.set(key,c);return c}
  const F=AN_TIER[tier]?{id:tier}:aFigur(o);if(!F)return null;
  c=document.createElement('canvas');c.width=A_BREITE;c.height=A_HOEHE;const r=animeMalen(c,F,o,aMiene(ex,talk,blink));
  if(schatten&&r)c=animeSchatten(c,r,aMiene(ex,talk,blink),F);
  A_BILD.set(key,c);if(A_BILD.size>36)A_BILD.delete(A_BILD.keys().next().value);return c}
// Unter dem Siegel sieht Kael nur einen Umriss mit roten Augen
// P: drei Hilfsbilder, die ein lebendiges Porträt immer wieder benutzt
function animeSchatten(b,r,G,F,P){
  P=P||[0,1,2].map(()=>{const c=document.createElement('canvas');c.width=A_BREITE;c.height=A_HOEHE;return c});const[c,t,s]=P,z=c.getContext('2d'),y=t.getContext('2d'),w=s.getContext('2d');
  for(const k of[z,y,w]){k.globalCompositeOperation='source-over';k.clearRect(0,0,c.width,c.height)}
  y.drawImage(b,0,0);y.globalCompositeOperation='source-atop';y.fillStyle='rgba(34,12,58,.9)';y.fillRect(0,0,t.width,t.height);const v=y.createLinearGradient(0,0,0,t.height);v.addColorStop(0,'rgba(110,60,170,.35)');v.addColorStop(1,'rgba(8,2,20,.6)');y.fillStyle=v;y.fillRect(0,0,t.width,t.height);
  w.drawImage(b,0,0);w.globalCompositeOperation='source-in';w.fillStyle='#9a52d8';w.fillRect(0,0,s.width,s.height);
  for(let i=0;i<8;i++)z.drawImage(s,Math.cos(i*.785)*3.4,Math.sin(i*.785)*3.4);z.drawImage(t,0,0);
  // Augen an derselben Stelle wie im Gesicht
  const x=r.M.x;x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.restore();
  r.kopf(()=>{const M=r.M,k=F.kind?8:0,A=G.auf,Y=b=>322+k+(b-322)*(1-G.zu);for(const[a0,s]of[[273,-1],[384,1]]){const a=a0+G.bx*.8;if(G.zu>.85){M.ink([[a-28,322+k],[a+28,322+k]],5,'#ff3a5c',.8);continue}x.fillStyle=M.rad(a,318+k,60,[[0,'rgba(255,58,92,.55)'],[1,'rgba(255,58,92,0)']]);x.fillRect(a-60,258+k,120,120);M.form([[a-s*30,Y(326)],[a-s*8,Y(308)],[a+s*20,Y(302)],[a+s*36,Y(300)],[a+s*20,Y(324)],[a-s*6,Y(332)]],'#ff3a5c');M.form([[a-s*12,Y(320)],[a+s*4,Y(312)],[a+s*18,Y(310)],[a+s*4,Y(323)]],'#ffd0dc')}
    if(A>.12)M.form([[300,410],[330,406],[360,410],[346,410+14*A],[330,410+18*A],[312,410+14*A]],'#ff3a5c')});
  z.drawImage(b,0,0);return c}
// Setzt ein Bild in ein Porträtfeld; das Feld wird dafür feiner aufgelöst
function animeZeigen(c,b){if(c.width!==A_BREITE){c.width=A_BREITE;c.height=A_HOEHE;c.classList.add('fein')}const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(b,0,0)}
const aGrob=c=>{if(c.width===A_BREITE&&c.classList.contains('fein')){c.width=64;c.height=60;c.classList.remove('fein')}};
{const alt=drawPort;drawPort=function(c,o,ex,talk,blink){const b=animeBild(o,ex||'neutral',talk,blink);if(b)return animeZeigen(c,b);aGrob(c);alt(c,o,ex,talk,blink)}}
{const alt=drawPortrait;drawPortrait=function(c,pl,blink,ex,talk){
  const o=pl.o,b=(o.pid||o.fid||o.nf)&&animeBild(pl.sh?{...o,w:null}:o,ex||'neutral',talk,blink,pl.sh);if(b)return animeZeigen(c,b);aGrob(c);alt(c,pl,blink,ex,talk)}}
