// Sunseal · Gebäude: Häuser mit schrägen Dächern, Schornsteinen und Fenstern, Kathedralen mit Türmen, Brunnen und Säulen
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach landschaft.js).
// Die Gebäude werden aus den Kacheln R, H, D (Haus) und C, E (Kathedrale) erkannt und einmal vorgemalt.

/* ---------- Baustile je Ort ---------- */
// Dach: [dunkel, mittel, hell, Kante] · Wand: [Putz, Schatten, Licht] · Balken: Fachwerkfarbe
const GB_DACH={rot:['#7a2a24','#a3443a','#c4604e','#4e1814'],braun:['#5c3a24','#7e5434','#a07048','#38210f'],blau:['#2c4064','#40598a','#5f7cae','#1a2740'],stroh:['#94702e','#b8924a','#d8b668','#5e4418'],moos:['#4a5a2c','#66783a','#8a9c50','#2c3818'],schiefer:['#3c4254','#555d72','#747e94','#242838']};
const GB_STIL={
 burg:{dach:['rot','blau'],wand:['#e2d3b0','#b8a57e','#f2e8cc'],balken:'#6e4a2c'},stadt:{dach:['blau','rot'],wand:['#e6dcc8','#bcae92','#f6f0e0'],balken:'#5a4238'},
 dorf:{dach:['stroh','rot','braun'],wand:['#dbcaa6','#ae9a72','#ece0c0'],balken:'#6e4a2c'},bucht:{dach:['schiefer','blau'],wand:['#b8a684','#8a7a5c','#d0c0a0'],balken:'#5c4a38',bretter:1},
 kloster:{dach:['schiefer'],wand:['#cfd0d4','#9c9eaa','#e8eaf0'],balken:'#5a5668',stein:1},moor:{dach:['moos'],wand:['#8a765a','#5e4e3a','#a08c6c'],balken:'#3a2c20',bretter:1},
 garten:{dach:['moos'],wand:['#d0c09a','#a08e68','#e4d8b8'],balken:'#5a4028'},klamm:{dach:['braun'],wand:['#a89474','#786850','#c0ae8c'],balken:'#4a3626',bretter:1},rueck:{dach:['rot'],wand:['#e2d3b0','#b8a57e','#f2e8cc'],balken:'#6e4a2c'}};
// Brennt dort Licht? Ausgestorbene Orte bleiben dunkel und kalt.
const gbBewohnt=k=>k==='dorf'?!S.flags.hirte||besiedelt('dorf'):k!=='klamm'||besiedelt('klamm');

/* ---------- Gebäude auf der Karte finden ---------- */
const gbSpeicher=new Map();
function gebaeude(key){
  const rows=MAPS[key].rows,alt=gbSpeicher.get(key);if(alt&&alt.rows===rows)return alt.l;
  const l=[],zu=new Set(),at=(x,y)=>rows[y]&&rows[y][x]||'';
  for(let y=0;y<rows.length;y++)for(let x=0;x<rows[0].length;x++){const ch=at(x,y);if(zu.has(x+','+y))continue;
    if(ch==='R'){let w=1;while(at(x+w,y)==='R')w++;let h=1;while('HD'.includes(at(x,y+h)||'-'))h++;
      for(let j=0;j<h;j++)for(let i=0;i<w;i++)zu.add(x+i+','+(y+j));let t=-1;for(let i=0;i<w;i++)if(at(x+i,y+h-1)==='D')t=i;l.push(gbHaus(key,x,y,w,h,t))}
    else if(ch==='C'&&!OHNE_KIRCHE.has(key)){let w=1;while(at(x+w,y)==='C')w++;let h=1;while('CE'.includes(at(x,y+h)||'-'))h++;
      for(let j=0;j<h;j++)for(let i=0;i<w;i++)zu.add(x+i+','+(y+j));let t=w>>1;for(let i=0;i<w;i++)if(at(x+i,y+h-1)==='E')t=i;l.push(gbKirche(key,x,y,w,h,t))}
    else if(ch==='P')l.push(gbSaeule(x,y));
    else if(ch==='M'){let w=1;while(at(x+w,y)==='M')w++;for(let i=0;i<w;i++)zu.add(x+i+','+y);l.push(gbStand(key,x,y,w))}
    else if(ch==='~'&&at(x-1,y)===','&&![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(x+a,y+b)==='~'))l.push(gbBrunnen(x,y))}
  gbSpeicher.set(key,{rows,l});return l}
// Im Inneren der Kathedrale sind dieselben Kacheln Wände
const OHNE_KIRCHE=new Set(['dom']);
// Leinwand mit Rand: x0, y0 = Ecke auf der Karte
function gbLeinwand(x0,y0,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=c.getContext('2d');return{c,x0,y0,R:(x,y,a,b,q)=>{t.fillStyle=q;t.fillRect(Math.round(x-x0),Math.round(y-y0),Math.round(a),Math.round(b))},t}}

/* ---------- Wohnhaus ---------- */
function gbHaus(key,x,y,w,h,tuer){
  const st=GB_STIL[key.replace(/^(tt|gs)_/,'')]||GB_STIL.dorf,z=lsRnd(x,y,301),D=GB_DACH[st.dach[Math.floor(z*st.dach.length)]],[P,PS,PH]=st.wand,B=st.balken,K='#1a1020';
  const X=x*16,Y=y*16,BW=w*16,u=(y+h)*16,first=Y-7,traufe=Y+18,G=gbLeinwand(X-6,Y-30,BW+16,h*16+32),{R}=G,licht=[],stroh=D===GB_DACH.stroh||D===GB_DACH.moos;
  R(X+3,u-1,BW+4,2,'rgba(0,0,0,.3)');R(X+BW,traufe,4,u-traufe,'rgba(0,0,0,.22)');
  // Wand
  R(X,traufe-2,BW,u-traufe+2,K);R(X+1,traufe-2,BW-2,u-traufe+1,P);
  if(st.bretter)for(let i=X+1;i<X+BW-1;i+=4){R(i,traufe,1,u-traufe-1,PS);if(lsRnd(i,y,302)>.7)R(i+2,traufe+4+lsRnd(i,y,303)*8,1,3,PS)}
  if(st.stein)for(let j=traufe,k=0;j<u-1;j+=4,k++){R(X+1,j+3,BW-2,1,PS);for(let i=X+(k%2)*4+3;i<X+BW-2;i+=9)R(i,j,1,3,PS)}
  if(!st.stein){for(let i=0;i<=w;i++){const a=Math.min(X+BW-3,Math.max(X+1,X+i*16-1));R(a,traufe-1,2,u-traufe,B);R(a,traufe-1,1,u-traufe,gbTon(B,1.3))}
    if(h>2){R(X+1,Y+32,BW-2,2,B);R(X+1,Y+32,BW-2,1,gbTon(B,1.3))}}
  R(X+1,u-4,BW-2,3,'#7c7884');R(X+1,u-4,BW-2,1,'#a4a0ae');for(let i=X+5;i<X+BW-2;i+=7)R(i,u-4,1,3,'#565260');
  R(X+1,traufe-1,BW-2,3,'rgba(20,10,30,.42)');R(X+BW-4,traufe,3,u-traufe-1,'rgba(20,10,30,.18)');
  // Fenster und Tür, immer mittig in ihrem Feld
  for(let j=1;j<h;j++)for(let i=0;i<w;i++){const a=X+i*16,b=Y+j*16,unten=j===h-1;
    if(unten&&i===tuer){R(a+2,b+1,12,15,K);R(a+3,b+2,10,14,gbTon(B,.8));R(a+4,b+3,8,13,'#7a4c2a');for(const q of[6,9])R(a+q,b+3,1,13,'#5a341a');R(a+4,b+3,8,1,'#a06c40');R(a+10,b+9,1,2,'#f0d060');R(a+3,b+15,10,1,'#b4b0bc');
      R(a+1,b,14,2,K);R(a+1,b-1,14,2,D[1]);R(a+1,b-1,14,1,D[2]);continue}
    const o=unten?3:5;licht.push([a+5,b+o,6,5]);
    R(a+4,b+o-1,8,7,K);R(a+5,b+o,6,5,'#28406a');R(a+5,b+o,3,2,'#5a80b4');R(a+7,b+o,1,5,B);R(a+5,b+o+2,6,1,B);
    if(!st.bretter)for(const q of[2,12]){R(a+q,b+o-1,2,7,K);R(a+q,b+o,2,5,D[1]);R(a+q,b+o+2,2,1,D[0])}
    R(a+3,b+o+6,10,1,gbTon(B,1.35));
    if(!st.stein&&key!=='klamm'&&key!=='moor'&&key!=='unterstadt'&&lsRnd(x+i,y+j,304)>.45){R(a+4,b+o+5,8,2,'#4a7a34');for(const q of[4,7,10])R(a+q,b+o+4,1,1,['#e8586a','#f4e25c','#f0a0d0'][(i+j+q)%3])}}
  // Schornstein
  const sx=X+(z<.5?Math.round(BW*.24):Math.round(BW*.72)),sy=first-9;
  R(sx-1,sy-1,9,20,K);R(sx,sy,7,18,'#9a5a48');for(let j=0;j<16;j+=4)R(sx+(j%8?1:4),sy+j+2,2,1,'#6a3a30');R(sx,sy,2,18,'#bc7c64');R(sx-1,sy-1,9,3,K);R(sx,sy-1,7,2,'#b8aca4');
  // Dach: Walmdach, oben schmaler als an der Traufe
  const H=traufe-first,ein=Math.min(13,BW*.2);
  for(let j=0;j<H;j++){const k=j/(H-1),q=Math.round(ein*(1-Math.pow(k,.85))-4*k),a=X+q,b=BW-q*2;R(a-1,first+j,b+2,1,K);
    const reihe=Math.floor(j/4),im=j%4;R(a,first+j,b,1,im===3?D[0]:D[1]);
    if(!stroh){if(im<3)for(let i=(reihe%2)*3+1;i<b-1;i+=6)R(a+i,first+j,1,1,D[0]);if(im===0)R(a,first+j,b,1,gbTon(D[1],1.12))}
    else for(let i=0;i<b;i++){const r=lsRnd(a+i,first+j>>1,305);if(r<.16)R(a+i,first+j,1,1,D[0]);else if(r>.86)R(a+i,first+j,1,1,D[2])}
    R(a,first+j,Math.round(3+k*3),1,im===3?D[1]:D[2]);R(a+b-Math.round(3+k*4),first+j,Math.round(3+k*4),1,D[0])}
  if(!stroh)for(let i=0;i<w*3;i++)R(X+8+lsRnd(i,x,306)*(BW-18),first+3+Math.floor(lsRnd(i,y,307)*6)*4,4,2,lsRnd(i,x,308)>.5?gbTon(D[1],1.16):gbTon(D[1],.86));
  R(X+ein-1,first-2,BW-ein*2+2,4,K);R(X+ein,first-1,BW-ein*2,2,D[2]);R(X-5,traufe,BW+10,2,K);R(X-4,traufe-1,BW+8,2,D[3]);R(X-4,traufe-1,BW+8,1,gbTon(D[0],1.15));
  // Dachgaube bei breiten Häusern
  if(w>=4){const m=X+BW/2+(z<.5?6:-6);for(let j=0;j<8;j++){R(m-j-2,first+6+j,j*2+4,1,K);R(m-j-1,first+6+j,j*2+2,1,j<7?D[2]:D[0]);if(j>2)R(m-j+2,first+6+j,j*2-4,1,P)}
    R(m-7,first+13,14,9,K);R(m-6,first+13,12,8,P);R(m-3,first+13,6,6,K);R(m-2,first+14,4,4,'#28406a');R(m-2,first+14,2,2,'#5a80b4');licht.push([m-2,first+14,4,4]);R(m-6,first+20,12,1,PS)}
  return{...G,id:'haus',y:Y,licht,key,rauch:[sx+3,sy-2,x*911]}}
const gbTon=(c,k)=>{const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return'#'+(1<<24|f(n>>16)<<16|f(n>>8&255)<<8|f(n&255)).toString(16).slice(1)};

/* ---------- Kathedrale ---------- */
function gbKirche(key,x,y,w,h,tuer){
  // Die Mitte liegt über dem Portal, damit beide Türme gleich weit davon stehen
  const m=x*16+tuer*16+8,HB=w*8,Y=y*16,u=(y+h)*16,oben=Math.max(0,Y-(y>0?16:0)),G=gbLeinwand(m-HB-8,oben-2,HB*2+16,u-oben+4),{R,t}=G,K='#1a1020',licht=[];
  const grau=key==='kloster',W1=grau?'#d8d8de':'#ece4d0',W2=grau?'#b0b0bc':'#c8bca2',W3=grau?'#84848f':'#9c8f76',WL=grau?'#f0f0f6':'#fbf6e8',go='#e0a92c',gl='#ffe28a',D=grau?GB_DACH.schiefer:GB_DACH.blau,X0=m-HB;
  const quader=(a,b,c,d)=>{R(a,b,c,d,W1);for(let j=b+4,k=0;j<b+d;j+=5,k++){R(a,j,c,1,W2);for(let i=a+(k%2)*5+4;i<a+c-1;i+=10)R(i,j-4,1,4,W2)}};
  // Spitzbogenfenster mit buntem Glas
  const glas=(c,b,q,l,f)=>{for(let j=0;j<l;j++){const r=Math.min(q,Math.round(Math.sqrt(j*q*1.3))+0);R(c-r-1,b+j-1,r*2+3,1,K)}R(c-q-1,b+l-1,q*2+3,1,W3);
    for(let j=1;j<l-1;j++){const r=Math.min(q,Math.round(Math.sqrt(j*q*1.3)))-1;if(r<0)continue;for(let i=-r;i<=r;i++)R(c+i,b+j,1,1,i===0||j%5===4?'#2a2038':f[(Math.floor(j/5)*2+(i>0?1:0))%f.length])}licht.push([c-q+1,b+3,q*2-1,l-5])};
  const F1=['#c8443c','#3a68c8','#e8b83c','#3f9a5a'],F2=['#3a68c8','#e8b83c','#8a4ab8','#c8443c'];
  // Seitenschiff mit Pultdach und Strebepfeilern
  const sy=Y+Math.round(h*16*.42);
  R(X0+2,u-1,HB*2+4,3,'rgba(0,0,0,.3)');R(X0,sy-1,HB*2,u-sy+1,K);quader(X0+1,sy,HB*2-2,u-sy);
  for(let j=0;j<11;j++){const q=Math.round((10-j)*.7);R(X0-2+q,sy-9+j,HB*2+4-q*2,1,K);R(X0-1+q,sy-9+j,HB*2+2-q*2,1,j%4===3?D[0]:D[1]);if(j%4===0)R(X0-1+q,sy-9+j,HB*2+2-q*2,1,D[2])}
  R(X0-1,sy+2,HB*2+2,2,go);R(X0-1,sy+2,HB*2+2,1,gl);R(X0,sy+4,HB*2,3,'rgba(30,16,40,.28)');
  // Mittelschiff: hoher Giebel mit Rosette
  const nb=Math.min(HB-22,HB>60?34:22),gy=oben+(h>3?14:12),wy=gy+Math.round(nb*.62);
  R(m-nb-1,wy,nb*2+2,u-wy,K);quader(m-nb,wy,nb*2,u-wy);
  for(let j=0;j<wy-gy+3;j++){const q=Math.round((j+1)*nb/(wy-gy+1))+2;R(m-q-1,gy+j,q*2+2,1,K);R(m-q,gy+j,q*2,1,D[1]);R(m-q,gy+j,4,1,D[2]);R(m+q-4,gy+j,4,1,D[0]);if(q>6)R(m-q+4,gy+j,q*2-8,1,W1)}
  R(m-nb-2,wy+3,nb*2+4,2,go);R(m-nb-2,wy+3,nb*2+4,1,gl);
  R(m-1,gy-9,2,10,go);R(m-4,gy-7,8,2,go);R(m-1,gy-9,1,10,gl);
  for(const s of[-1,1]){R(m+s*nb-3,wy+1,6,u-wy-1,K);R(m+s*nb-2,wy+2,4,u-wy-2,W1);R(m+s*nb-2,wy+2,1,u-wy-2,WL);R(m+s*nb+1,wy+2,1,u-wy-2,W3);R(m+s*nb-3,wy,6,2,go)}
  // Rosette
  const ry=wy+(h>3?11:7),rr=h>3?9:7;t.save();t.translate(-G.x0,-G.y0);for(const[r,c]of[[rr+2,K],[rr+1,go],[rr-1,'#2a2038']]){t.fillStyle=c;t.beginPath();t.arc(m,ry,r,0,7);t.fill()}t.restore();
  for(let j=-rr;j<=rr;j++)for(let i=-rr;i<=rr;i++){const d=Math.hypot(i,j);if(d>rr-1.6)continue;const a=Math.floor((Math.atan2(j,i)+Math.PI)/(Math.PI/4)+.01)%8;if(d<2.2)R(m+i,ry+j,1,1,'#fff4c0');else if(d>3&&(Math.abs(d-(rr*.62))>.6))R(m+i,ry+j,1,1,[...F1,...F2][a])}
  licht.push([m-3,ry-3,6,6]);
  // Portal
  const ph=h>3?24:19,py=u-ph;for(let j=0;j<ph;j++){const r=Math.min(10,Math.round(Math.sqrt(j*14)));R(m-r-3,py+j-2,r*2+6,1,K);R(m-r-2,py+j-1,r*2+4,1,j%5===4?W2:WL);R(m-r,py+j,r*2,1,go)}
  for(let j=2;j<ph;j++){const r=Math.min(8,Math.round(Math.sqrt((j-2)*11)));if(r<1)continue;R(m-r,py+j,r*2,1,'#5a3418');R(m-r,py+j,2,1,'#7e5028');if(r>5){R(m-5,py+j,1,1,'#7e5028');R(m+4,py+j,1,1,'#3e2210')}R(m-1,py+j,2,1,'#2a1608')}
  R(m-8,py+12,16,1,go);R(m-3,u-9,1,3,gl);R(m+2,u-9,1,3,gl);R(m-12,u-2,24,2,WL);R(m-12,u-1,24,1,W3);
  // Seitenfenster und Pfeiler
  const n=HB>60?2:1,tw=HB>60?20:17;for(const s of[-1,1])for(let i=0;i<n;i++){const frei=HB-nb-tw,c=m+s*(nb+frei*(i+.5)/n+(n>1?0:0));if(frei/n<10)continue;glas(Math.round(c),sy+(h>3?11:8),Math.min(4,frei/n/2-2|0),h>3?20:15,i%2?F2:F1);
      if(i){const q=Math.round(m+s*(nb+frei/2));R(q-2,sy+4,5,u-sy-5,K);R(q-1,sy+4,3,u-sy-5,W2);R(q-1,sy+4,1,u-sy-5,WL)}}
  // Glockentürme an beiden Enden
  for(const s of[-1,1]){const c=m+s*(HB-(tw>>1)),a=c-(tw>>1),sp=h>3?24:20,ty=oben+sp;
    R(a-1,ty,tw+2,u-ty,K);quader(a,ty,tw,u-ty);R(a,ty,3,u-ty,WL);R(a+tw-4,ty,4,u-ty,W2);R(a+tw-1,ty,1,u-ty,W3);
    for(const b of[ty+1,ty+18,u-15])if(b<u-12||b===u-15){R(a-2,b-1,tw+4,4,K);R(a-1,b,tw+2,2,go);R(a-1,b,tw+2,1,gl)}
    // Schallöffnung mit Glocke
    for(let j=0;j<12;j++){const r=Math.min(4,Math.round(Math.sqrt(j*5)));R(c-r-1,ty+5+j,r*2+2,1,K);if(r>1)R(c-r+1,ty+5+j,r*2-2,1,'#2a2038')}R(c-2,ty+10,4,4,go);R(c-3,ty+14,6,1,'#a8741c');R(c-2,ty+10,1,4,gl);
    if(u-ty>52)glas(c,ty+24,3,Math.min(16,u-ty-42),F2);
    for(let j=0;j<sp-3;j++){const r=Math.round((j+1)*(tw/2+2)/(sp-3));R(c-r-1,oben+3+j,r*2+2,1,K);R(c-r,oben+3+j,r*2,1,j%4===3?D[0]:D[1]);R(c-r,oben+3+j,Math.max(1,Math.round(r*.6)),1,j%4===3?D[1]:D[2]);R(c+r-Math.round(r*.4),oben+3+j,Math.round(r*.4),1,D[0])}
    R(c-1,oben-2,2,6,go);R(c-1,oben-2,1,6,gl)}
  R(X0+1,u-3,HB*2-2,2,W3);R(m-10,u-3,20,1,WL);R(m-8,u-4,16,2,'#2a1608');R(m-8,u-4,16,1,'#5a3418');
  return{...G,id:'kirche',y:Y,licht,key,mitte:m,breite:HB}}

/* ---------- Brunnen und Säulen ---------- */
function gbBrunnen(x,y){const X=x*16,Y=y*16,G=gbLeinwand(X-6,Y-18,28,38),{R}=G,K='#1a1020';R(X-3,Y+14,23,4,'rgba(0,0,0,.28)');
  for(const a of[-2,16]){R(X+a-1,Y-8,4,18,K);R(X+a,Y-8,2,18,'#8a6038');R(X+a,Y-8,1,18,'#b0804e')}
  R(X-3,Y+2,22,14,K);R(X-2,Y+3,20,12,'#8e8a98');for(let j=0;j<3;j++)for(let i=0;i<4;i++)R(X-2+i*6-(j%2)*3+1,Y+6+j*3,4,2,'#aaa6b4');R(X-2,Y+3,20,2,'#c4c0cc');R(X+1,Y+1,14,5,K);R(X+2,Y+2,12,3,'#1c3c74');R(X+4,Y+3,5,1,'#5a90d8');
  R(X+7,Y-6,1,8,'#d8c8a0');R(X+5,Y-1,5,4,K);R(X+6,Y,3,3,'#9a7044');R(X-1,Y-7,18,2,K);R(X-1,Y-7,18,1,'#8a6038');
  for(let j=0;j<8;j++){R(X+8-j-4,Y-16+j,j*2+8,1,K);R(X+8-j-3,Y-16+j,j*2+6,1,j%3===2?'#7a2a24':'#a3443a');R(X+8-j-3,Y-16+j,3,1,'#c4604e')}R(X-5,Y-8,26,1,K);
  return{...G,id:'brunnen',y:Y,licht:[]}}
function gbSaeule(x,y){const X=x*16,Y=y*16,G=gbLeinwand(X-2,Y-22,20,40),{R}=G,K='#1a1020';R(X+1,Y+13,16,3,'rgba(0,0,0,.28)');
  R(X+1,Y+8,14,8,K);R(X+2,Y+9,12,6,'#dcd4c0');R(X+2,Y+9,12,1,'#fbf6e8');R(X+2,Y+13,12,2,'#a89c84');R(X+4,Y-9,8,18,K);R(X+5,Y-9,6,18,'#ece4d0');R(X+5,Y-9,2,18,'#fbf6e8');R(X+9,Y-9,2,18,'#b8ac92');
  R(X+3,Y-12,10,4,K);R(X+4,Y-11,8,2,'#e0a92c');R(X+4,Y-11,8,1,'#ffe28a');
  for(const[a,b,c,d]of[[6,-20,4,8],[4,-18,8,4]]){R(X+a-1,Y+b-1,c+2,d+2,K)}for(const[a,b,c,d]of[[6,-20,4,8],[4,-18,8,4]])R(X+a,Y+b,c,d,'#e0a92c');R(X+6,Y-19,2,3,'#fff0a8');for(const[a,b]of[[2,-20],[13,-20],[2,-13],[13,-13]])R(X+a,Y+b,1,1,'#ffe28a');
  return{...G,id:'saeule',y:Y,licht:[]}}

/* ---------- Auf den Bildschirm ---------- */
// Gebäude kommen in dieselbe Liste wie die Figuren, damit man hinter einem Dach verschwindet
const gebaeudeListe=()=>gebaeude(S.map).map(b=>({id:'gb_',bau:b,x:-99,y:-99,py:b.y+.5}));
function bauZeichnen(b,ox,oy){const x=b.x0-ox,y=b.y0-oy;if(x>W||y>H||x+b.c.width<0||y+b.c.height<0)return;g.drawImage(b.leer&&owArt('stadt')==='a3'?b.leer:b.c,x,y);
  if(b.rauch&&wxOn()&&gbBewohnt(b.key)){const[rx,ry,z]=b.rauch;for(let i=0;i<5;i++){const k=(now/3600+i/5+z*.13)%1,q=2+Math.round(k*3);g.globalAlpha=.42*(1-k)*Math.min(1,k*8);g.fillStyle='#d8d4dc';g.fillRect(Math.round(rx-ox+Math.sin(k*5+z+i)*2+k*7)-(q>>1),Math.round(ry-oy-k*24),q,q)}g.globalAlpha=1}}
// Das Sonnenzeichen an der Kathedrale rückt mittig neben das Portal
function schildRuecken(e){if(!e.emblem)return e;const b=gebaeude(S.map).find(b=>b.id==='kirche'&&Math.abs(e.x*16+8-b.mitte)<b.breite&&e.y*16>=b.y&&e.y*16<b.y+b.c.height);
  if(!b)return e;const s=e.x*16+8<b.mitte?-1:1,n=b.breite>60?22:23;return{...e,wx:b.mitte+s*n-8-e.x*16,wy:6}}
// Nachts leuchten die Fenster
{const alt=drawNight;drawNight=function(ox,oy){alt(ox,oy);const a=nightA();if(a<=.05||HS_ORTE.has(S.map))return;
  const zu=ents().filter(e=>e.emblem);// hinter einem Wappen leuchtet nichts
  for(const b of gebaeude(S.map)){if(!b.licht.length||!gbBewohnt(b.key)||b.x0-ox>W||b.x0+b.c.width<ox||b.y0-oy>H)continue;
    b.licht.forEach(([x,y,w,h],i)=>{if(b.id==='haus'&&(lsRnd(x,y,321)<.35||zu.some(e=>Math.abs(e.x*16+8-x-w/2)<8&&Math.abs(e.y*16+8-y-h/2)<9)))return;g.globalAlpha=a*(1.2+.12*Math.sin(now/300+i*2));g.fillStyle=b.id==='kirche'?'#ffd890':'#ffc860';g.fillRect(x-ox,y-oy,w,h);if(b.id==='haus'){g.fillStyle='#5a3a20';g.fillRect(x-ox+(w>>1)-1,y-oy,1,h)}g.globalAlpha=a*.2;g.fillStyle='#ffb040';g.fillRect(x-ox-3,y-oy-2,w+6,h+5)})}
  g.globalAlpha=1}}
// Kleine Ansicht für die Gebietskarte im Menü, z = Pixel je Feld
function landKlein(x,mk,z){const L=landBild(mk),k=z/16;for(const i of L.nass){const a=i%L.mw,b=i/L.mw|0;x.drawImage(L.wasser[0],(a&1)*16,(b&1)*16,16,16,a*z,b*z,z,z)}
  x.drawImage(L.c,0,0,L.w*k,L.h*k);naturKlein(x,L,k);for(const b of gebaeude(mk))x.drawImage(b.c,b.x0*k,b.y0*k,b.c.width*k,b.c.height*k)}
