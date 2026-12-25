// Sunseal · Große Figuren: Felswyrm und seine Verwandten, der Hügelkönig und Feldherr Magnus
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach abspann.js, vor orte.js).
// Alles selbst gezeichnet. Die Wyrme und der Hügelkönig werden auf ein feines Raster gemalt und
// danach in Streifen zerlegt, damit fig() sie wie jede andere Figur mit Umriss zeichnen kann.

/* ---------- Malraster ---------- */
function gfRaster(w,h,oben=0){
  const G=Array.from({length:h},()=>Array(w).fill(null));
  let von=h,bis=-1;// bemalte Zeilen, damit leere nicht durchsucht werden
  const P=(x,y,c)=>{x=Math.round(x);y=Math.round(y)+oben;if(x>=0&&x<w&&y>=0&&y<h){G[y][x]=c;if(y<von)von=y;if(y>bis)bis=y}};
  const R=(x,y,ww,hh,c)=>{for(let j=0;j<hh;j++)for(let i=0;i<ww;i++)P(x+i,y+j,c)};
  const Ln=(x0,y0,x1,y1,c,t=1)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0)))||1;for(let i=0;i<=n;i++)R(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t,c)};
  const T=(ax,ay,bx,by,cx,cy,c)=>{const s=(px,py,x1,y1,x2,y2)=>(px-x2)*(y1-y2)-(x1-x2)*(py-y2);
    for(let y=Math.floor(Math.min(ay,by,cy));y<=Math.ceil(Math.max(ay,by,cy));y++)for(let x=Math.floor(Math.min(ax,bx,cx));x<=Math.ceil(Math.max(ax,bx,cx));x++){
      const u=x+.5,v=y+.5,a=s(u,v,ax,ay,bx,by),b=s(u,v,bx,by,cx,cy),d=s(u,v,cx,cy,ax,ay);if(!((a<0||b<0||d<0)&&(a>0||b>0||d>0)))P(x,y,c)}};
  // Kugel mit Licht von oben; ramp geht von dunkel nach hell, scales zeichnet ein Schuppenmuster
  const E=(cx,cy,rx,ry,ramp,scales)=>{const one=typeof ramp==='string';
    for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const dx=(x-cx)/rx,dy=(y-cy)/ry;if(dx*dx+dy*dy>1)continue;
      if(one){P(x,y,ramp);continue}
      let k=(-dy*.75+dx*.2+1)/2*ramp.length;if(scales&&y%2===0&&(x+(y%4?2:0))%4===0)k-=1.1;if(scales&&y%2===1&&(x+(y%4===3?2:0))%4===1)k+=.6;
      P(x,y,ramp[Math.max(0,Math.min(ramp.length-1,Math.floor(k)))])}};
  // in waagerechte Streifen gleicher Farbe zerlegen
  const out=(L,ox,oy)=>{for(let y=von;y<=bis;y++)for(let x=0;x<w;){const c=G[y][x];if(!c){x++;continue}let n=1;while(x+n<w&&G[y][x+n]===c)n++;L.push([x+ox,y+oy,n,1,c]);x+=n}return L};
  // Auf: nur über schon Gemaltem
  const Auf=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(G[y+oben]&&G[y+oben][x])P(x,y,c)};
  const leer=()=>{for(let y=von;y<=bis;y++)G[y].fill(null);von=h;bis=-1};
  return{G,P,R,Ln,T,E,Auf,out,leer,w,h};
}
const gfRamp=b=>[adj(b,.42),adj(b,.6),adj(b,.8),b,adj(b,1.2),adj(b,1.42)];

/* ---------- Der Wyrm: flügelloser Drache mit Hörnern, Rückenstacheln und Bauchplatten ---------- */
function gfWyrm(o,L,pose,fr,sw){
  const D=gfRaster(74,52),{P,R,Ln,T,E}=D,st=pose==='strike',ca=pose==='cast',hu=pose==='hurt'||o.eye==='hurt',bl=o.eye==='blink',q=sw?1:0;
  const r=gfRamp(o.body),far=gfRamp(adj(o.body,.62)),be=o.belly||'#d0bc8c',bD=adj(be,.72),bL=adj(be,1.18),ho=o.horn||'#e4d8bc',hD=adj(ho,.62),sp=o.spine||adj(o.dark,1.25),sL=adj(sp,1.5),cl='#f0e8d4';
  const gl=o.glut||'#ffb020',by=51;
  // Haltung: Kopf und Hals verschieben sich
  const hx=st?7:ca?-3:hu?-4:0,hy=st?6:ca?-5:hu?3:q;
  // Flügel nur beim Urdrachen
  if(o.wings){const wu=ca||st?-4:q*2,w1=adj(o.body,.55),w2=adj(o.body,.8);
    T(26,28,4,4+wu,2,24+wu,w1);T(26,28,4,4+wu,16,3+wu,w2);T(26,28,2,24+wu,12,28,w1);
    for(const[a,b]of[[4,4],[2,14],[2,24],[10,28]])Ln(26,27,a,b+wu,adj(o.body,1.2));Ln(26,27,16,3+wu,adj(o.body,1.2));P(4,3+wu,cl);P(16,2+wu,cl)}
  // Schwanz: schwingt nach hinten hoch
  const tl=[[17,40,7],[12,42,5.6],[8,42,4.6],[5,39,3.8],[3.6,35,3],[4,31,2.4],[6-q,28,1.8],[8-q*2,26,1.2]];
  for(const[x,y,a]of tl.slice().reverse())E(x,y,a,a,r,1);
  T(7-q*2,27,11-q*2,24,8-q*2,22,sp);T(8-q*2,26,12-q*2,27,12-q*2,23,sL);
  for(const[x,y]of[[1,37],[1,33],[3,29]])T(x,y-2,x,y+2,x-2.5,y-1,sp);
  // hintere Beine auf der abgewandten Seite
  E(23,43,4,5,far);R(21,45,4,5,far[2]);R(20,49,7,2,far[1]);E(38,41,3.6,6,far);R(37,44,4,6,far[2]);R(37,49,7,2,far[1]);for(const x of[24,26,41,43])P(x,50,hD);
  // Rumpf
  E(24,36,14,10,r,1);E(33,34,8,9,r,1);
  // Bauchplatten
  for(let x=17;x<37;x++){const y0=Math.round(41+Math.sin((x-16)/21*3.14)*2.4);for(let y=y0;y<=y0+3;y++)D.Auf(x,y,x%4===0?bD:y===y0?bL:be)}
  // Hals
  const nk=[[35,30],[38+hx*.25,26+hy*.2],[41+hx*.5,21+hy*.5],[43+hx*.8,17+hy*.8]];
  nk.forEach(([x,y],i)=>E(x,y,7-i*.7,7-i*.6,r,1));
  for(let i=0;i<14;i++){const k=i/13,x=41+(47-41)*k+hx*k*.8,y=33-(33-19)*k+hy*k*.8;R(Math.round(x),Math.round(y),3,1,i%3===0?bD:be);P(Math.round(x)+2,Math.round(y),i%3===0?bD:bL)}
  // Rückenstacheln
  const bk=[[12,34],[16,30],[21,27],[26,26],[31,24],[34+hx*.2,20+hy*.2],[36+hx*.5,15+hy*.5]];
  bk.forEach(([x,y],i)=>{const g=i<2?3:i<5?5:4;T(x-2.5,y+2,x+2.5,y+1,x-2.5,y-g,sp);Ln(x-2,y-g+2,x,y,sL)});
  // Kristalle oder Erz auf dem Rücken (Minenwyrm)
  if(o.erz)for(const[x,y,h,c]of[[18,29,6,'#7ae0f0'],[22,27,9,'#a8f4ff'],[25,27,6,'#4ab0d0'],[29,26,7,'#7ae0f0'],[14,33,4,'#4ab0d0']]){T(x-2,y+2,x+2,y+2,x-.5,y-h,c);Ln(x-1,y,x-1,y-h+2,'#e8ffff');Ln(x+1,y+1,x,y-h+3,adj(c,.6))}
  // vordere Beine
  E(18,42,6,6,r,1);R(16,45,5,5,r[2]);R(16,45,1,5,r[4]);R(15,49,9,2,r[2]);R(15,49,9,1,r[4]);
  const fx=st?3:0;E(32+fx*.4,40,5,7,r,1);R(31+fx,44,5,6,r[2]);R(31+fx,44,1,6,r[4]);R(30+fx,49,10,2,r[2]);R(30+fx,49,10,1,r[4]);
  for(const x of[18,21,24,33+fx,36+fx,40+fx]){P(x,50,cl);P(x,51,hD);P(x-1,50,cl)}
  // Kopf
  const X=45+hx,Y=13+hy,mo=st||ca;
  // hintere Hörner
  T(X-4,Y-4,X-1,Y-5,X-13,Y-10,hD);
  E(X-1,Y,6.5,5.6,r,1);
  E(X+6,Y+1,7,3.6,r,1);R(X+3,Y-2,8,1,r[4]);
  // Unterkiefer
  if(mo){T(X-1,Y+3,X+9,Y+9,X+1,Y+9,r[2]);Ln(X,Y+8,X+10,Y+10,r[1],2);T(X+1,Y+3,X+12,Y+4,X+8,Y+8,'#5a1218');T(X+2,Y+6,X+8,Y+8,X+9,Y+6,'#c8404a');
    for(const x of[4,7,10])T(X+x,Y+4,X+x+2,Y+4,X+x+1,Y+7,cl);for(const x of[5,8])P(X+x,Y+8,cl);
    if(ca){E(X+8,Y+6,3.4,2.4,gl);E(X+8,Y+6,1.8,1.2,'#fff4c0')}}
  else{E(X+4,Y+4,7,2.2,r[2]);Ln(X,Y+4,X+12,Y+3,r[0]);for(const x of[5,8,11]){P(X+x,Y+4,cl);P(X+x,Y+5,cl)}P(X+7,Y+3,cl)}
  // Wangenstacheln, Brauenwulst, Nüstern
  T(X-5,Y+2,X-2,Y+4,X-10,Y+6,sp);T(X-4,Y+4,X-1,Y+5,X-7,Y+9,sp);
  Ln(X-1,Y-4,X+6,Y-2,r[5]);Ln(X,Y-5,X+4,Y-4,r[4]);P(X+11,Y,r[0]);P(X+12,Y,r[0]);T(X+9,Y-2,X+12,Y-1,X+11,Y-5,ho);
  // vordere Hörner
  T(X-4,Y-3,X,Y-5,X-14,Y-12,ho);Ln(X-3,Y-4,X-12,Y-11,adj(ho,1.15));for(const k of[3,6,9])P(X-k,Y-3-k*.7,hD);
  // Auge
  if(bl||hu){Ln(X+1,Y-1,X+4,Y-1,r[0])}else{R(X+1,Y-2,4,3,'#1a0c08');R(X+2,Y-2,3,2,gl);P(X+3,Y-2,'#fff4c0');P(X+3,Y-1,'#1a0c08')}
  if(!mo&&sw)P(X+13,Y-2,'#a8a8b0');
  // Kettenhalsband (Gorm)
  if(o.kette){for(let i=0;i<6;i++){const x=36+i*2.2+hx*.4,y=21+i*1.6+hy*.4;R(Math.round(x),Math.round(y),3,3,i%2?'#8a8c98':'#c0c4d0');P(Math.round(x)+1,Math.round(y)+1,'#2a2a34')}
    for(let i=0;i<7;i++)R(Math.round(42+hx*.4+(i%2)),Math.round(31+hy*.3+i*2),2,2,i%2?'#8a8c98':'#c0c4d0')}
  return D.out(L,-18,-20);
}

/* ---------- Der Hügelkönig: gekröntes Gerippe in rostiger Rüstung, mit Runenschwert ---------- */
function gfHuegel(o,L,pose,fr,sw){
  const D=gfRaster(68,64,8),{P,R,Ln,T,E}=D,st=pose==='strike',ca=pose==='cast',hu=pose==='hurt'||o.eye==='hurt',bl=o.eye==='blink',q=sw?1:0;
  const bo='#e6dcc0',bL='#fbf5e2',bD='#a8987a',bK='#5c4e3c',ro='#8a5030',rL='#b87848',rD='#5a3220',go='#c89a34',gL='#f0d070',gD='#7a5a1c',cp='#2e4034',cL='#44604c',cD='#1a2820',gh='#7affc8',gW='#e0fff2',st0='#9aa49c',stD='#5e6a64',stL='#d4dcd4';
  const dx=st?3:hu?-2:0,dy=hu?2:q,X=30+dx,Y=dy;
  // Umhang, zerrissen
  for(let y=17+Y;y<53;y++){const k=(y-17)/36,wl=Math.round(8+k*9+Math.sin(y*.5)*.8),wr=Math.round(7+k*3);for(let x=X-wl;x<=X+wr;x++){if(y>44&&((x*7+(y>>1)*3+(fr?1:0))%11)<(y-44)*.9)continue;P(x,y,(x-X+wl)%6===0?cD:(x-X+wl)%6===2?cL:cp)}}
  for(const[a,b]of[[X-12,38],[X-9,46],[X+6,42]])R(a,b,2,3,'#0e1612');
  // Beine: Knochen in rostigen Schienen
  for(const[x,f]of[[X-6,1],[X+3,0]]){R(x,34+Y,3,8,f?bD:bo);P(x,34+Y,bL);R(x-1,41,5,3,rL);R(x-1,43,5,1,rD);R(x,44,3,6,f?rD:ro);R(x,44,1,6,rL);R(x-1,50,7,3,f?rD:ro);R(x-1,50,7,1,rL);P(x+6,52,bo)}
  // Becken und Schurz aus Kettenringen
  R(X-7,31+Y,14,3,rD);R(X-7,31+Y,14,1,gL);for(let y=34+Y;y<41+Y;y++)for(let x=X-4;x<X+4;x++)if((x+y)%2===0&&!(y>38+Y&&(x*3+y)%4===0))P(x,y,stD);else if(y<39+Y)P(x,y,'#39423e');
  E(X,32+Y,2.6,2.6,go);P(X,32+Y,gh);P(X-1,31+Y,gL);
  // Brustkorb
  R(X-7,19+Y,14,12,'#14180f');R(X-1,18+Y,2,14,bD);
  for(let i=0;i<5;i++){const y=20+i*2.3+Y,w=7-Math.abs(i-1.2)*.8;Ln(X-w,y+1,X-1,y,bo);Ln(X+w-1,y+1,X+1,y,bo);P(X-w,y+2,bD);P(X+w-1,y+2,bD);P(X-2,y,bL);P(X+2,y,bL)}
  // Seelenlicht hinter den Rippen
  E(X,25+Y,2.4,3+(fr?.6:0),'#2a8a68');E(X,25+Y,1.2,1.8,gh);Ln(X-6,22+Y,X-2,22+Y,bo);Ln(X+2,26+Y,X+5,26+Y,bo);
  // Schulterplatten mit Dornen
  for(const s of[-1,1]){const cx=X+s*9;E(cx,18+Y,5,4,[rD,rD,ro,rL]);Ln(cx-4,20+Y,cx+4,20+Y,gD);T(cx+s*1-1,15+Y,cx+s*1+2,15+Y,cx+s*4,9+Y,rL);P(cx,17+Y,gL);P(cx-2,18+Y,rD)}
  // hinterer Arm
  if(ca){Ln(X-10,21+Y,X-15,14+Y,bo,2);Ln(X-15,14+Y,X-14,6+Y,bo,2);E(X-14,4+Y,2.4,2.4,bo);for(let i=0;i<3;i++)Ln(X-15+i*1.5,3+Y,X-16+i*2.4,0+Y,bL);E(X-14,2,3.4,3,'#2a8a68');E(X-14,1.5,2,1.8,gh);P(X-14,1,gW)}
  else{Ln(X-10,21+Y,X-13,28+Y,bo,2);E(X-13,28+Y,1.6,1.6,bD);Ln(X-13,29+Y,X-11,35+Y,bo,2);R(X-14,30+Y,4,4,ro);R(X-14,30+Y,4,1,rL);for(let i=0;i<4;i++)Ln(X-12+i,36+Y,X-13+i*1.3,39+Y,bL)}
  // Schädel
  const HX=X+1+(st?1:0),HY=8+Y;
  E(HX,HY,6.2,5.6,[bD,bD,bo,bo,bL]);R(HX-4,HY+4,9,3,bo);R(HX-4,HY+4,1,3,bD);
  R(HX-3,HY-1,3,3,'#120c08');R(HX+2,HY-1,3,3,'#120c08');P(HX+1,HY+3,'#120c08');P(HX+1,HY+2,'#3a2e20');Ln(HX-4,HY-2,HX-1,HY-1,bD);Ln(HX+5,HY-2,HX+2,HY-1,bD);
  if(!bl&&!hu){R(HX-2,HY,1,1,gW);R(HX+3,HY,1,1,gW);P(HX-2,HY-1,gh);P(HX+3,HY-1,gh);P(HX-3,HY,gh);P(HX+4,HY,gh)}
  Ln(HX-5,HY-3,HX-3,HY,bK);P(HX-4,HY+1,bK);
  // Zähne und Unterkiefer
  const jw=st||ca?2:0;for(let i=0;i<8;i+=2)P(HX-3+i,HY+6,bK);R(HX-3,HY+7+jw,8,2,bo);R(HX-3,HY+8+jw,8,1,bD);if(jw)R(HX-3,HY+7,8,jw,'#120c08');for(let i=0;i<8;i+=2)P(HX-3+i,HY+7+jw,bL);
  // Bart aus Moos
  for(let i=0;i<5;i++)Ln(HX-3+i*1.8,HY+9+jw,HX-4+i*1.9+(fr&&i%2?1:0),HY+12+jw+(i%2)*2,i%2?'#6a7a5a':'#8a9a78');
  // Krone, eine Zacke ist abgebrochen
  R(HX-6,HY-6,13,3,go);R(HX-6,HY-6,13,1,gL);R(HX-6,HY-4,13,1,gD);
  [[-6,6],[-3,4],[0,8],[4,2],[6,6]].forEach(([a,h])=>{R(HX+a-(a===6?1:0),HY-6-h,2,h,go);P(HX+a-(a===6?1:0),HY-6-h,gL)});P(HX+1,HY-8,gh);P(HX+1,HY-9,gW);R(HX-4,HY-5,1,1,ro);R(HX+3,HY-5,2,1,ro);P(HX,HY-5,'#c03040');P(HX+1,HY-5,'#ff7080');
  // vorderer Arm mit Runenschwert
  const sword=(hx,hy,tx,ty)=>{const n=Math.hypot(tx-hx,ty-hy),ux=(tx-hx)/n,uy=(ty-hy)/n,vx=-uy,vy=ux;
    for(let i=-6;i<=n;i+=.5){const x=hx+ux*i,y=hy+uy*i;if(i<0){R(Math.round(x),Math.round(y),2,2,'#4a3424');continue}
      const w=i>n-4?(n-i)/2:2.6;for(let j=-w;j<=w;j+=.5)P(x+vx*j,y+vy*j,Math.abs(j)<.6?stD:j<0?stL:st0)}
    for(let j=-5;j<=5;j+=.5){P(hx+vx*j,hy+vy*j,gL);P(hx+ux+vx*j,hy+uy+vy*j,gD)}E(hx-ux*7,hy-uy*7,1.6,1.6,go);
    for(let i=5;i<n-5;i+=4){P(hx+ux*i,hy+uy*i,gh);P(hx+ux*i+vx,hy+uy*i+vy,gh);if(ca||st)P(hx+ux*(i+1),hy+uy*(i+1),gW)}
    for(const i of[8,15])P(hx+ux*i+vx*2.6,hy+uy*i+vy*2.6,rD)};
  if(st){sword(X+18,25,X+33,33);Ln(X+9,20+Y,X+17,25,bo,2);E(X+18,25,2,2,bo)}
  else if(ca){sword(X+15,17+Y,X+19,-2);Ln(X+10,21+Y,X+14,24+Y,bo,2);Ln(X+14,24+Y,X+15,18+Y,bo,2);E(X+15,17+Y,2,2,bo)}
  else{sword(X+15,27+Y,X+17,53);Ln(X+10,21+Y,X+13,25+Y,bo,2);Ln(X+13,25+Y,X+15,26+Y,bo,2);R(X+11,23+Y,3,3,ro);E(X+15,26+Y,2,1.8,bo);P(X+14,25+Y,bL)}
  // Grabfeuer und Erde zu seinen Füßen
  for(const[a,b,c]of[[-19,48,0],[-16,51,1],[13,51,1],[20,50,0]]){const u=(fr^c)?1:0;R(X+a,b-u,2,3+u,'#2a8a68');P(X+a,b-1-u,gh);P(X+a+1,b,gW)}
  for(let x=X-19;x<X+19;x+=3)R(x,53+(x%2),3,2,x%4?'#3a3222':'#4c5a34');
  return D.out(L,-18,-31);
}

{const alt=monMake;monMake=function(o,P,pose,fr,sw){
  if(o.mon==='wyrm')return gfWyrm(o,P,pose,fr,sw);
  if(o.mon==='huegelk')return gfHuegel(o,P,pose,fr,sw);
  return alt(o,P,pose,fr,sw)}}
Object.assign(LK,{
  wyrm:{mon:'wyrm',dog:1,body:'#74889c',dark:'#4a5868'},
  minenwyrm:{mon:'wyrm',dog:1,body:'#7c6a5c',dark:'#4e3e34',belly:'#c89a5a',erz:1,glut:'#7af0ff'},
  kettenwyrm:{mon:'wyrm',dog:1,body:'#5e8a54',dark:'#6a3a24',belly:'#dcc684',kette:1},
  urdrache:{mon:'wyrm',dog:1,body:'#a83430',dark:'#5a1a18',belly:'#e8b868',horn:'#3a2a2a',glut:'#ffe060',wings:1},
  huegelk:{mon:'huegelk',dog:1,body:'#e6dcc0',dark:'#a8987a'}
});
EN.minenwyrm.look='minenwyrm';EN.arenawyrm.look='kettenwyrm';EN.huegelkoenig.look='huegelk';
// Die großen Gestalten brauchen im Kampf etwas mehr Platz nach oben und links
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(n===1&&e.s>1&&e.lk){if(e.lk.mon==='wyrm'){e.x+=14;e.y+=12}else if(e.lk.mon==='huegelk'){e.x+=14;e.y+=28}}return e}}

/* ---------- Feldherr Magnus: Silber im Haar, Spitzbart, Hermelin und goldene Sonnenschultern ---------- */
Object.assign(LK.magnus,{gfMagnus:1,hair:'#c9c4b4',hs:'magnus',beard:null,skin:'#eec7a2',a:{t:'platte',c:'#f2ead2',tab:'#8a1a2a',trim:'#e0a92c',gold:1},cape:'#9a1628',w:{t:'lang',c:'#fff0b8'}});
{const alt=hdMake;hdMake=function(o){
  if(!o.gfMagnus)return alt(o);
  const P=alt({...o,hs:'tied'}),ux=(P.ho&&P.ho[0])||0,uy=(P.ho&&P.ho[1])||0,A=(x,y,w,h,c,s)=>P.push([x+ux,y+uy,w,h,c,s]);
  const hw=o.pose==='run'||o.pose==='strike'?3:o.sw||0,ho=P.ho,bk=[],B=(x,y,w,h,c,s)=>bk.push([x+ux,y+uy,w,h,c,s]);
  // langer Paradeumhang bis zum Boden, Goldsaum und Sonne
  B(13,13,9,14,'#9a1628',1);B(15+hw,22,9,8,'#9a1628',1);B(16+hw,30,9,1,'#e0a92c');B(23+hw,23,1,7,'#e0a92c');B(17,16,1,12,'#c02a3c');B(20,17,1,11,'#6a0c18');
  P.unshift(...bk);P.ho=ho;
  // Hermelinkragen
  A(8,13,11,3,'#f6f2ea',1);A(7,14,3,2,'#f6f2ea');A(17,14,4,3,'#e4ded2',1);for(const[x,y]of[[9,15],[12,14],[15,15],[18,14],[19,16]])A(x,y,1,1,'#2a2024');
  A(10,16,3,2,'#e0a92c');A(11,16,1,1,'#fff4c0');
  // Schulterplatte mit Sonne
  A(11,15,6,4,'#e0a92c',1);A(12,15,4,1,'#fff0a0');A(13,16,2,2,'#fff4c0');A(11,19,5,1,'#9a6a14');
  // graue Schläfen und goldener Sonnenreif
  A(12,5,2,4,'#8e8a86');A(6,2,12,1,'#e0a92c');A(6,1,2,2,'#ffd860');A(7,0,1,1,'#fff4c0');A(10,1,1,1,'#ffd860');A(14,1,1,1,'#ffd860');
  // Schnurrbart und Spitzbart
  A(5,10,5,1,'#a8a294');A(5,11,1,1,'#a8a294');A(7,12,3,2,'#c9c4b4',1);A(7,14,2,2,'#a8a294');
  return P}}
function gfMagnusHaar(D){const{E,R,cx,hb,hs}=D;E(cx,20,18,14,hb);R(13,18,7,33,hb);R(44,18,8,33,hb);R(47,22,5,30,hs);D.T(13,50,20,50,12,56,hb);D.T(44,50,52,50,53,56,hs)}
function gfMagnusStirn(D){const{E,Ln,R,T,cx,hb,hs,hh}=D;
  // hoher Haaransatz, streng nach hinten gekämmt
  E(cx,11,18,5,hb,(x,y)=>y<=13);T(14,13,22,12,14,26,hb);T(42,12,50,13,50,26,hb);T(28,12,36,12,32,15,hb);
  for(let i=0;i<7;i++)Ln(18+i*4.5,12,20+i*4.1,7,i%2?hs:hh);
  R(14,16,3,14,'#8e8a86');R(47,16,3,14,'#7a7672');Ln(15,30,15,46,hh)}
function gfMagnusZier(D){const{E,Ln,P,R,T,cx,F}=D,my=F.ey+13,b='#b4ae9e',d='#7e786c',l='#dcd8cc';
  // Stirnreif mit Sonne
  Ln(14,16,cx,14,'#e0a92c');Ln(cx,14,50,16,'#e0a92c');Ln(14,15,cx,13,'#ffe07a');Ln(cx,13,50,15,'#ffe07a');
  for(let i=0;i<8;i++){const a=i*Math.PI/4;P(cx+Math.cos(a)*4,13+Math.sin(a)*4,'#ffd040')}E(cx,13,2.6,2.6,'#e0a92c');E(cx,13,1.4,1.4,'#fff4c0');
  // gezwirbelter Schnurrbart, schmaler Spitzbart
  for(const s of[-1,1]){Ln(cx+s*1,my-3,cx+s*6,my-2,b);Ln(cx+s*2,my-2,cx+s*7,my-1,b);P(cx+s*8,my-2,b);P(cx+s*9,my-3,l);P(cx+s*3,my-3,l)}
  T(cx-4,my+3,cx+4,my+3,cx,my+12,b);Ln(cx-1,my+3,cx-1,my+9,l);Ln(cx+2,my+3,cx+1,my+8,d);
  // tiefe Falten
  Ln(cx-9,F.ey+8,cx-10,F.ey+12,D.skDD);Ln(cx+9,F.ey+8,cx+10,F.ey+12,D.skDD);Ln(cx-1,F.ey-4,cx-1,F.ey-1,D.skD);Ln(cx+1,F.ey-4,cx+1,F.ey-1,D.skD);
  // Hermelinkragen
  E(18,53,13,5,'#f6f2ea');E(46,53,13,5,'#ece6da');T(18,48,28,49,cx,59,'#f6f2ea');T(46,48,36,49,cx,59,'#ece6da');
  for(const[x,y]of[[10,53],[16,51],[22,54],[15,56],[27,52],[42,52],[49,51],[54,54],[46,56],[36,54]]){P(x,y,'#241c22');P(x,y+1,'#241c22')}
  E(cx,57,3,3,'#e0a92c');E(cx,57,1.5,1.5,'#fff4c0')}
PFACE.magnus={eye:'sharp',iris:'#3f6fd8',hs:'magnus',ey:29,ex:7,jaw:1,old:1,backF:gfMagnusHaar,frontF:gfMagnusStirn,postF:gfMagnusZier};
