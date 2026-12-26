// Sunseal · Kampfhintergründe: jeder Ort hat sein eigenes Bild, passend zu Landschaft, Häusern und Figuren
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach finalhoehle.js, vor start.js).
// Hier steht das Malwerkzeug und das Abspielen der Schichten. Die Bilder selbst: js/kampforte.js.
// Ein Bild ist 320 x 180 Pixel groß; der Boden beginnt bei etwa y = 82, unten verdecken die Fenster den Rest.

// Im Breitbild kommen links und rechts je KG_R Punkte dazu; die Mitte (x von 0 bis 320) bleibt gleich.
// Flächen, die genau bei 0 beginnen oder bei 320 enden, laufen bis zum neuen Rand weiter.
let KG_W=320,KG_R=0;
const kgLi=x=>x===0?-KG_R:Math.max(-KG_R,x|0),kgRe=x=>x===320?KG_W-KG_R:Math.min(KG_W-KG_R,x),kgWdh=x=>KG_R?[x,x-320,x+320]:[x];
const KG_H=180,KG_BILD={},KG_AMB={};// Bilder und Schwebeteilchen je Ort
const KG_BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5),kgB=(x,y)=>KG_BAY[(y&3)*4+(x&3)];
const kgF={},kgC=h=>typeof h==='number'?h:kgF[h]||(kgF[h]=lsC(h));
// Mischfarbe, k = Anteil von b
const kgMix=(a,b,k)=>{a=kgC(a);b=kgC(b);const f=s=>Math.round((a>>>s&255)*(1-k)+(b>>>s&255)*k);return(255<<24|f(16)<<16|f(8)<<8|f(0))>>>0};
// Stufe 0 bis n-1 aus einer Helligkeit von 0 bis 1, die Übergänge sind gerastert
const kgStufe=(v,n,x,y,w=.8)=>Math.max(0,Math.min(n-1,Math.floor(v*n+kgB(x,y)*w)));

/* ---------- Malwerkzeug ---------- */
function kgLeinwand(nacht){
  const P=new Uint32Array(KG_W*KG_H),K={P,nacht};
  const px=K.px=(x,y,c)=>{x|=0;y|=0;if(x>=-KG_R&&x<KG_W-KG_R&&y>=0&&y<KG_H)P[y*KG_W+x+KG_R]=kgC(c)};
  // Rechteck; a = Deckkraft
  const R=K.R=(x,y,w,h,c,a=1)=>{x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);c=kgC(c);const x1=w<51?Math.min(KG_W-KG_R,x+w):kgRe(x+w);for(let j=Math.max(0,y);j<Math.min(KG_H,y+h);j++)for(let i=w<51?Math.max(-KG_R,x):kgLi(x);i<x1;i++){const q=j*KG_W+i+KG_R;P[q]=a<1&&P[q]?kgMix(P[q],c,a):c}};
  K.flaeche=(x0,y0,x1,y1,f)=>{for(let y=Math.max(0,y0|0);y<Math.min(KG_H,y1);y++)for(let x=kgLi(x0),e=kgRe(x1);x<e;x++){const c=f(x,y);if(c)P[y*KG_W+x+KG_R]=kgC(c)}};
  // vorhandene Pixel verändern: f liefert [Farbe, Anteil]
  K.schleier=(x0,y0,x1,y1,c,f)=>{c=kgC(c);for(let y=Math.max(0,y0|0);y<Math.min(KG_H,y1);y++)for(let x=kgLi(x0),e=kgRe(x1);x<e;x++){const q=y*KG_W+x+KG_R,k=f(x,y);if(k>0&&P[q])P[q]=kgMix(P[q],c,Math.min(1,Math.round((k+kgB(x,y)*.07)*12)/12))}};
  K.himmel=(y0,y1,F)=>K.flaeche(0,y0,320,y1,(x,y)=>F[kgStufe((y-y0)/(y1-y0),F.length,x,y,1)]);
  K.sterne=(n,y1,s=1)=>{for(let i=0;i<n;i++)for(const x of kgWdh(lsRnd(i,1,s)*320|0)){const y=lsRnd(i,2,s)*y1|0,r=lsRnd(i,3,s);px(x,y,r>.7?'#ffffff':r>.35?'#a8b8e0':'#6a78b0');if(r>.95){px(x-1,y,'#8a9ad0');px(x+1,y,'#8a9ad0');px(x,y-1,'#8a9ad0');px(x,y+1,'#8a9ad0')}}};
  K.mond=(x,y,r,F=['#fff8dc','#e8dcb8','#c8b890'])=>{K.schein(x,y,r*3.4,'#a8b8e8',.4);K.flaeche(x-r,y-r,x+r+1,y+r+1,(a,b)=>{const d=Math.hypot(a-x,b-y);if(d>r+.3)return 0;const n=lsRausch(a,b,5,77);return F[n>.62?2:(a-x)*.5+(b-y)*.6>r*.45||n>.52?1:0]})};
  // weicher Lichtfleck, in Stufen
  K.schein=(x,y,r,c,a,ry=r)=>K.schleier(x-r,y-ry,x+r+1,y+ry+1,c,(i,j)=>{const d=Math.hypot((i-x)/r,(j-y)/ry);return d<1?a*(1-d)*(1-d*.4):0});
  // Bergkette mit Licht von links: G = [[x, Gipfelhöhe y, halbe Breite], …]
  K.berge=(G,yu,F,s,schnee)=>K.flaeche(0,0,320,yu,(x,y)=>{let best=1e9,g0=null;for(const q of G){const d=Math.abs(x-q[0]),t=q[1]+d*(yu-q[1])/q[2]+(lsRausch(x,q[0],9,s)-.5)*9+(lsRausch(x,q[0],3,s+1)-.5)*4;if(t<best){best=t;g0=q}}
    if(y<best)return 0;const ti=y-best,kante=(x-g0[0])+(lsRausch(y*2,g0[0],8,s+2)-.5)*(8+(y-g0[1])*.7),n=lsRausch(x+ti*.7*(kante<0?1:-1),ti*.55,7,s+3)*.7+lsRnd(x,y,s+4)*.12;
    const hell=(kante<0?.72:.3)+(n-.4)*.55;if(schnee&&ti<schnee*(.55+lsRausch(x,y,6,s+5)*1.1)-(y-g0[1])*.12)return schnee&&F.length>4?(hell>.62?F[6]:hell>.42?F[5]:F[4]):0;return F[kgStufe(hell,4,x,y,.7)]});
  // sanfte Hügel: f(x) = Oberkante
  K.huegel=(f,yu,F,s,z=12)=>K.flaeche(0,0,320,yu,(x,y)=>{const t=f(x)+(lsRnd(x,1,s)>.6?1:0);if(y<t)return 0;if(y<t+1.5)return F[F.length-1];return F[kgStufe(.15+lsRausch(x,y*2.4,z,s)*.75-(y-t)*.006,F.length-1,x,y)]});
  K.welle=(b,a,z,s)=>x=>b-a*(lsRausch(x,7,z,s)*.75+lsRausch(x,3,z*.35,s+1)*.25);
  // Laubkrone aus Blattbüscheln, Licht von links oben; F = dunkel nach hell
  K.krone=(cx,cy,rx,ry,F,s)=>K.flaeche(cx-rx-3,cy-ry-3,cx+rx+4,cy+ry+4,(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=Math.hypot(u,v)+(lsRausch(x,y,5,s)-.5)*.42;if(d>1)return 0;
    const gx=Math.floor(x/4),gy=Math.floor((y+(gx&1)*2)/4),b=lsRnd(gx,gy,s+1),fx=x-gx*4,fy=y+(gx&1)*2-gy*4;if(d>.94)return F[0];return F[kgStufe(.5-u*.26-v*.36+(b-.5)*.42+(fy<2&&fx<3?.09:-.09),F.length,x,y,.35)]});
  K.stamm=(x,y0,y1,w,F,s,fuss=1)=>{for(let y=y0|0;y<y1;y++){const f=fuss?Math.max(0,5-(y1-y))*.9*w/9:0,m=x+(lsRausch(y,s,17,s)-.5)*w*.5,a=Math.round(m-w/2-f),b=Math.round(m+w/2+f);for(let i=a;i<b;i++){const u=(i-a)/(b-a),n=lsRausch(i*2.2,y*.42,4,s+1);px(i,y,i===a||i===b-1?F[0]:F[1+kgStufe(.95-u*.85+(n-.5)*.8,F.length-1,i,y,.3)])}}};
  K.tanne=(x,y,h,F,schnee)=>{const b=h*.33;R(x-1,y-3,3,4,'#3a2a22');for(let j=0;j<h-2;j++){const l=h/4.2,st=(j%l)/l,w=Math.max(.5,b*((j/h)*.75+.28*st));for(let i=-Math.round(w);i<=Math.round(w);i++){const u=i/w,n=lsRnd(x+i,j,31);px(x+i,y-h+j,Math.abs(u)>.86&&w>2?F[0]:schnee&&st<.42&&u<.5&&n>.18?(u<-.1?'#ffffff':'#ccdaea'):F[kgStufe(.62-u*.4-st*.35+(n-.5)*.3,F.length,x+i,j,.3)])}}};
  K.busch=(x,y,r,F,s)=>K.krone(x,y-r*.55,r,r*.62,F,s);
  K.gras=(x,y,h,c,n=4)=>{for(let i=0;i<n;i++){const l=h*(.55+lsRnd(x+i,y,41)*.5)|0,s=(i-(n-1)/2)*.35;for(let j=0;j<l;j++)px(x+i*1.6+s*j*j/l,y-j,j>l*.6?c[2]:j>l*.25?c[1]:c[0])}};
  K.blume=(x,y,c)=>{px(x,y,'#2e6a30');px(x,y-1,'#3f8a3c');px(x-1,y-2,c);px(x+1,y-2,c);px(x,y-3,c);px(x,y-1,c);px(x,y-2,'#f8e070')};
  // Felsblock mit flachen Bruchseiten
  K.stein=(x,y,rx,ry,F,s,extra)=>{K.schein(x+rx*.25,y+1,rx*1.35,'#0c0818',.75,Math.max(2,ry*.4));K.flaeche(x-rx-1,y-ry*1.7-1,x+rx+2,y+2,(i,j)=>{const u=(i-x)/rx,v=(j-(y-ry*.7))/ry,d=Math.hypot(u,v)+(lsRausch(i,j,5,s)-.5)*.3;if(d>1||j>y)return 0;if(d>.86||j===y)return F[0];const q=lsRausch(i+j*.4,j*1.3,Math.max(4,rx*.55),s+1);const e=kgStufe(.62-u*.3-v*.42+(Math.round(q*4)/4-.5)*.5,F.length-1,i,j,.3)+1;return extra&&v+q*.9<-.1?extra[lsRnd(i,j,s)>.5?1:0]:F[e]})};
  // Felswand aus kantigen Brocken; innen(x, y) sagt, wo Fels ist
  K.fels=(x0,y0,x1,y1,F,s,bw=15,bh=11,innen)=>K.flaeche(x0,y0,x1,y1,(x,y)=>{if(innen&&!innen(x,y))return 0;const X=x+(lsRausch(x,y,9,s+7)-.5)*7,Y=y+(lsRausch(x,y,8,s+8)-.5)*5,cx=Math.floor(X/bw),cy=Math.floor(Y/bh);let a=1e9,b=1e9,kx=0,ky=0,mx=0,my=0;
    for(let j=cy-1;j<=cy+1;j++)for(let i=cx-1;i<=cx+1;i++){const qx=(i+.15+lsRnd(i,j,s)*.7)*bw,qy=(j+.15+lsRnd(i,j,s+1)*.7)*bh,d=Math.hypot((X-qx)/bw,(Y-qy)/bh);if(d<a){b=a;a=d;kx=i;ky=j;mx=(X-qx)/bw;my=(Y-qy)/bh}else if(d<b)b=d}
    if(b-a<.075)return F[0];const t=lsRnd(kx,ky,s+2);return F[1+kgStufe(.34+t*.3-mx*.3-my*.55+(lsRnd(x,y,s+3)-.5)*.12,F.length-1,x,y,.5)]});
  // Mauer aus einzelnen Quadern
  K.mauer=(x0,y0,x1,y1,bw,bh,F,s,moos,innen)=>K.flaeche(x0,y0,x1,y1,(x,y)=>{if(innen&&!innen(x,y))return 0;const j=Math.floor(y/bh),xx=x+(j&1)*(bw>>1)+(lsRnd(j,1,s)*4|0),i=Math.floor(xx/bw),fx=xx-i*bw,fy=y-j*bh;if(fy===bh-1||fx===bw-1)return moos&&lsRausch(x,y,22,s+4)>.62?moos[0]:F[0];
    const t=lsRnd(i,j,s+1);if(moos&&lsRausch(x,y,22,s+4)+lsRnd(x,y,s+5)*.2>.76)return moos[1+(fy<bh/2?1:0)];if(lsRnd(x>>1,y>>1,s+2)>.982)return F[1];
    let v=.28+t*.4+(fy===0?.3:fy===bh-2?-.22:0)+(fx===0?.14:fx===bw-2?-.12:0);return F[1+kgStufe(v,F.length-1,x,y,.35)]});
  // Boden mit leichter Tiefe: weiter hinten rücken die Pixel zusammen. art = Bodenart aus landschaft.js oder Funktion(u, v, x, y)
  K.boden=(y0,art,o={})=>{const f=typeof art==='string'?LS_ART[LS_NR[art]].farbe:art,H=KG_H-y0,e=o.eng||.5;K.flaeche(0,y0,320,KG_H,(x,y)=>{if(o.innen&&!o.innen(x,y))return 0;const t=(y-y0)/H,z=e+(1-e)*t*1.15,u=(x-160)/z+4000,v=H/(1.15*(1-e))*Math.log(z)*1.5+4000,c=f(Math.floor(u),Math.floor(v),x,y);
    const w=(lsRausch(x/z,y*2.6,46,o.s||9)-.5)*(o.fleck??.24)+(t<.1?-(.1-t)*2.2:0)-(t>.62?(t-.62)*.34:0)-Math.abs(x-150)/320*.12;return lsHell(c,1+Math.round((w+kgB(x,y)*.045)*22)/22)})};
  // Platten in echter Flucht; f(i, j, fx, fy, du, dv) liefert die Farbe, fx/fy von 0 bis 1 im Feld, du/dv = ein Pixel
  K.platten=(y0,b,f,yh=y0-46)=>K.flaeche(0,y0,320,KG_H,(x,y)=>{const z=100/(y-yh),du=z*.8/b,dv=15000/b/(y-yh)**2,u=(x-160)*du+500.5,v=500-z*150/b,i=Math.floor(u),j=Math.floor(v),t=(y-y0)/(KG_H-y0),c=f(i,j,u-i,v-j,du,dv,x,y);return lsHell(kgC(c),1+Math.round((-(t<.09?(.09-t)*3:0)-(t>.6?(t-.6)*.4:0)-Math.abs(x-150)/320*.2+kgB(x,y)*.05)*20)/20)});
  // Fleck auf dem Boden mit ausgefranstem Rand, z. B. Weg, Lichtung, Tümpel: f wie oben
  K.fleck=(cx,cy,rx,ry,f,rand,s)=>K.flaeche(cx-rx*1.3,cy-ry*1.4,cx+rx*1.3,cy+ry*1.4,(x,y)=>{const d=Math.hypot((x-cx)/rx,(y-cy)/ry)+(lsRausch(x,y*2.5,16,s)-.5)*.5+(lsRausch(x,y*2,4,s+1)-.5)*.16;return d>1?0:d>.93&&rand?rand:f(x,y,d)});
  // fertiges Bild (z. B. Haus) hineinsetzen; dunst = [Farbe, Anteil]
  K.bild=(c,x,y,o={})=>{const w=c.width,h=c.height,D=new Uint32Array(c.getContext('2d').getImageData(0,0,w,h).data.buffer),z=o.z||1;for(let j=0;j<h*z;j++)for(let i=0;i<w*z;i++){const q=D[(j/z|0)*w+((o.flip?w*z-1-i:i)/z|0)],a=q>>>24;if(a<20||o.innen&&!o.innen(i,j))continue;const X=x+i|0,Y=y+j|0;if(X<-KG_R||X>=KG_W-KG_R||Y<0||Y>=KG_H)continue;const Q=Y*KG_W+X+KG_R;let v=(q|0xff000000)>>>0;if(a<250)v=kgMix(P[Q]||v,v,a/255);P[Q]=o.dunst?kgMix(v,o.dunst[0],o.dunst[1]):v}};
  // Haus aus gebaeude.js: X = linke Wand, Y = Fuß. Gibt die Fenster zurück.
  K.haus=(key,z,w,h,t,X,Y,o={})=>{const G=gbHaus(key,z,40,w,h,t),dx=X-z*16,dy=Y-(40+h)*16;K.bild(G.c,G.x0+dx,G.y0+dy,o);return{licht:G.licht.map(([a,b,c,d])=>[a+dx,b+dy,c,d]),rauch:[G.rauch[0]+dx,G.rauch[1]+dy]}};
  K.linie=(x0,y0,x1,y1,c,w=1,durch=0)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*1.2|0;for(let i=0;i<=n;i++){const k=i/n;R(x0+(x1-x0)*k-(w>>1),y0+(y1-y0)*k+Math.sin(k*Math.PI)*durch,w,w,c)}};
  // Nebelband, gerastert
  K.nebel=(y,h,c,a,s=5)=>K.schleier(0,y-h,320,y+h,c,(i,j)=>a*(1-Math.abs(j-y)/h)*(.55+lsRausch(i,j*3,40,s)*.9));
  // Ausschnitt noch einmal seitlich versetzt hineinsetzen, höchstens von zl bis zr (für die Seiten im Breitbild)
  K.kopie=(x0,y0,x1,y1,dx,zl=-KG_R,zr=KG_W-KG_R)=>{const Q=P.slice();for(let y=y0;y<y1;y++)for(let x=Math.max(x0,zl-dx);x<Math.min(x1,zr-dx);x++){const c=Q[y*KG_W+x+KG_R];if(c&&x>=-KG_R&&x<KG_W-KG_R)P[y*KG_W+x+dx+KG_R]=c}};
  K.fertig=()=>{const c=document.createElement('canvas');c.width=KG_W;c.height=KG_H;const t=c.getContext('2d'),D=t.createImageData(KG_W,KG_H);new Uint32Array(D.data.buffer).set(P);t.putImageData(D,0,0);return c};
  return K}

/* ---------- Schichten, die sich bewegen ---------- */
// vx = zieht seitwärts, pulse = wird heller und dunkler, bob = schaukelt, f = Bilderfolge (ms je Bild), licht = liegt über der Nacht
function kgMalen(kind,nacht){
  const K=kgLeinwand(nacht),L=[];let H=null;
  // Schicht mit dem Malwerkzeug
  K.schicht=(o,fn)=>{const n=o.f||1,bilder=[];for(let i=0;i<n;i++){const q=kgLeinwand(nacht);fn(q,i);bilder.push(q.fertig())}L.push({...o,b:bilder})};
  // Schicht mit durchscheinenden Farben, direkt auf der Leinwand
  K.hauch=(o,fn)=>{const c=document.createElement('canvas');c.width=KG_W;c.height=KG_H;const t=c.getContext('2d');t.translate(KG_R,0);fn(t);L.push({...o,b:[c]})};
  K.wolken=(n,y0,y1,F,vx,s,g0=1)=>{K.schicht({vx,himmel:1},q=>{for(let i=0;i<n;i++){const x=(i+lsRnd(i,1,s)*.7)*320/n,y=y0+lsRnd(i,2,s)*(y1-y0),w=(17+lsRnd(i,3,s)*20)*g0,B=[];for(let k=0;k<7;k++){const u=k/6*2-1;B.push([x+u*w*.86,y-(1-u*u)*w*.17*(.6+lsRnd(i,k,s+1)),(3+(1-u*u)*w*.25)*(.75+lsRnd(k,i,s+2)*.4)])}
    for(const d of[-320,0,320])q.flaeche(x+d-w*1.5,y-w,x+d+w*1.5,y+4,(a,b)=>{let m=9,o=0;for(const[u,v,r]of B){const e=Math.hypot(a-u-d,(b-v)*1.15)/r;if(e<m){m=e;o=(b-v)/r}}if(m>1||b>y+2)return 0;return F[kgStufe(.78-o*.42-(b-y+w*.2)/w*.35,F.length,a,b,.6)]})}});
    H=K.P.slice()};// alles, was danach gemalt wird, steht vor den Wolken
  // Lichtkegel von oben: [x oben, x unten, Breite oben, Breite unten]
  K.strahlen=(S_,c,a,o={},yu=178)=>K.hauch({pulse:[.45,1],ps:6200,...o},t=>{const D=t.createImageData(KG_W,KG_H),Q=new Uint32Array(D.data.buffer),f=kgC(c)&0xffffff;for(let y=0;y<yu;y++){const k=y/yu;for(let x=-KG_R;x<KG_W-KG_R;x++){let v=0;for(const[x0,x1,b0,b1]of S_){const m=x0+(x1-x0)*k,b=b0+(b1-b0)*k,d=Math.abs(x-m)/b;if(d<1)v+=(1-d*d)*(1-k*.75)}if(v>0)Q[y*KG_W+x+KG_R]=(Math.min(255,Math.round(v*a*9+kgB(x,y)*.8)/9*255)<<24|f)>>>0}}t.putImageData(D,0,0)});
  // Leuchtflecken: [x, y, Radius, Farbe, Deckkraft, Radius y]
  K.leuchten=(l,o={})=>K.hauch({licht:1,pulse:[.72,1],ps:1700,...o},t=>{for(const[x,y,r,c,a,ry]of l){const f=kgC(c),D=t.getImageData(x-r+KG_R|0,y-(ry||r)|0,r*2|0,(ry||r)*2|0),Q=D.data;for(let j=0;j<D.height;j++)for(let i=0;i<D.width;i++){const d=Math.hypot(i/r-1,j/(ry||r)-1);if(d>=1)continue;const v=Math.round((1-d)*(1-d)*a*10+kgB(i,j)*.6)/10,q=(j*D.width+i)*4;if(v*255<=Q[q+3])continue;Q[q]=f&255;Q[q+1]=f>>8&255;Q[q+2]=f>>16&255;Q[q+3]=v*255}t.putImageData(D,x-r+KG_R|0,y-(ry||r)|0)}});
  // Feuer mit vier Bildern: [x, y Fuß, Größe]
  K.feuer=(l,F=['#c83c1c','#ff8a30','#ffd860','#fff8d0'])=>K.schicht({f:4,ms:130,licht:1},(q,i)=>{for(const[x,y,z]of l)for(let j=0;j<z*2.2;j++){const k=j/(z*2.2),b=z*.62*Math.sin(Math.min(1,k*1.5+.25)*Math.PI*.62+.2)*(1-k*.75),m=Math.round(x+Math.sin(j*.7+i*1.57+x)*k*z*.3);for(let u=-Math.ceil(b);u<=Math.ceil(b);u++){const d=Math.abs(u)/(b+.4)+k*.55;if(d<1.12)q.px(m+u,y-j,F[d<.35?3:d<.62?2:d<.9?1:0])}}});
  // Fensterlicht: warm, mit Kreuz
  K.fenster=(l,c='#ffc860')=>{K.schicht({licht:1},q=>{for(const[x,y,w,h]of l){q.R(x,y,w,h,c);q.R(x,y,w,1,'#ffe8a0');q.R(x+(w>>1)-1,y,1,h,'#6a4020')}});K.leuchten(l.map(([x,y,w,h])=>[x+w/2,y+h/2,11,'#ffb040',.4]),{ps:2600})};
  // Rauchfahnen aus Schornsteinen
  K.rauch=(l,c,h=30,w=1)=>K.schicht({f:8,ms:260,alpha:.5},(q,i)=>{for(const[x,y]of l)for(let k=0;k<6;k++){const t=(k+i/8)/6,r=(1.2+t*4.5)*w;q.flaeche(x-20*w,y-h-10,x+40*w,y+4,(a,b)=>Math.hypot(a-x-Math.sin(t*5+x)*2-t*t*16*w,b-y+t*h)<r*(1.1-t*.5)?c[t>.55?1:0]:0)}});
  KG_BILD[kind](K,nacht);
  if(KG_R){if(KG_SEITE[kind])KG_SEITE[kind](K,nacht);// Lücken an den Seiten mit der Farbe darüber schließen
    for(let y=1;y<KG_H;y++)for(let x=0;x<KG_W;x++)if(!K.P[y*KG_W+x])K.P[y*KG_W+x]=K.P[(y-1)*KG_W+x]}
  if(!H)return{c:K.fertig(),L};
  const v=kgLeinwand(nacht),h=kgLeinwand(nacht);h.P.set(H);for(let i=0;i<H.length;i++)if(K.P[i]!==H[i])v.P[i]=K.P[i];
  return{c:h.fertig(),v:v.fertig(),L}}
const kgFertig=new Map();
function kgBild(kind,nacht){
  if(!KG_BILD[kind])kind='feld';const k=kind+(nacht?'*':'');let b=kgFertig.get(k);
  if(!b){b=kgMalen(kind,nacht);if(kgFertig.size>5)kgFertig.delete(kgFertig.keys().next().value)}else kgFertig.delete(k);
  kgFertig.set(k,b);return b}
// art: 'himmel' = Wolken hinter allem, 'licht' = über der Nacht, '' = der Rest
function kgSchichten(b,art){
  const dunkel=art==='licht'?1-(B&&B.dimV||0)*.6:1;
  for(const l of b.L){if((l.licht?'licht':l.himmel?'himmel':'')!==art||l.nur&&!l.nur())continue;
    let a=l.alpha||1,y=0;if(l.pulse){const w=Math.sin(now/l.ps*6.283)+(l.fl?Math.sin(now/83)*.5+Math.sin(now/131)*.4:0);a=l.pulse[0]+(l.pulse[1]-l.pulse[0])*Math.max(0,Math.min(1,.5+.5*w))}
    if(l.bob)y=Math.round(Math.sin(now/900)*l.bob);g.globalAlpha=a*dunkel;const c=l.b[l.b.length>1?Math.floor(now/(l.ms||200))%l.b.length:0];
    if(l.vx){const x=Math.round(((now/1000*l.vx)%320+320)%320);if(!KG_R){g.drawImage(c,x,y);g.drawImage(c,x-320,y)}else for(const v of[x-320,x,x+320])g.drawImage(c,KG_R,0,320,KG_H,v,y,320,KG_H)}else g.drawImage(c,-KG_R,y)}
  g.globalAlpha=1}
function drawBG(kind){
  const b=kgBild(kind,!!B.night);g.drawImage(b.c,-KG_R,0);if(b.v){kgSchichten(b,'himmel');tzHimmel(kind,1);wetterHimmel(kind,1);g.drawImage(b.v,-KG_R,0)}else{tzHimmel(kind,0);wetterHimmel(kind,0)};kgSchichten(b,'');
  const am=KG_AMB[kind];if(!am||!wxOn()||weKampf(kind)&&WE.regen>.2)return;
  // Schwebeteilchen: Schnee, Blätter, Funken, Staub
  const A=B.amb=B.amb||[],s=FDT/1000,rr=v=>v[0]+Math.random()*(v[1]-v[0]),fall=am.vy[0]>5;
  while(A.length<Math.round(am.n*WX.cap*KG_W/320))A.push({x:Math.random()*KG_W-KG_R,y:fall?Math.random()*180:20+Math.random()*150,vx:rr(am.vx),vy:rr(am.vy),ph:Math.random()*7,sz:Math.round(rr(am.sz)),c:pick(am.col)});
  for(const p of A){
    p.x+=(p.vx+Math.sin(now/1100+p.ph)*3)*s;p.y+=p.vy*s;
    if(p.x<-2-KG_R)p.x+=KG_W+4;else if(p.x>KG_W-KG_R+2)p.x-=KG_W+4;if(p.y>180)p.y=-2;else if(p.y<0&&!fall)p.y=178;
    g.globalAlpha=fall?.8:.35+.35*Math.sin(now/700+p.ph);g.fillStyle=p.c;g.fillRect(Math.round(p.x),Math.round(p.y),p.sz,am.lang?p.sz*am.lang:p.sz);
  }
  g.globalAlpha=1;
}
// Lichter (Fenster, Fackeln, Kristalle) kommen nach der Abdunklung der Nacht
function drawBGLicht(kind){kgSchichten(kgBild(kind,!!B.night),'licht')}
// Welches Bild gehört zur Karte? Weidenau sieht nach der Besiedlung anders aus.
const kgOrt=()=>{const k=(B&&B.ort)||MAPS[S.map].bg||'feld';return k==='dorf'?besiedelt('dorf')?'dorfneu':S.flags.hirte?'dorfleer':'dorf':k};
