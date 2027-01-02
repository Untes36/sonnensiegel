// Sunseal · Natur: Bäume schwanken im Wind, hohes Gras, Blumen, Schilf und Korn wiegen sich und geben nach, wenn jemand hindurchläuft
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach landschaft.js, vor gebaeude.js).
/* So geht es: lsMalen (landschaft.js) malt nur noch den Boden. Bäume und Halme stehen als Liste in L.natur und werden in
   drawWalk (start.js) zwischen den Figuren gezeichnet, von hinten nach vorn. Alle Bilder sind vorgemalt: je Sorte ein
   Streifen mit NT_B Haltungen nebeneinander, gezeichnet wird immer nur ein Ausschnitt. Das kostet auch am Handy wenig.
   Neue Baumsorte: NT_LAUB oder ein eigener Maler in ntSorte, dazu ein Eintrag in ntWald. Wind aus = „Wetter" aus. */

/* ---------- Wind ---------- */
// Böen ziehen von links nach rechts über die Karte. Ergebnis etwa -0.3 bis 1.4
function wind(x,y){
  if(!wxOn())return 0;const a=now/1000,b=.5+.5*Math.sin((x*.9+y*.45)/62-a*1.25),q=.45+.55*Math.sin(a*.31+x/340);
  return(.24*Math.sin(a*2.1+x*.071+y*.053)+b*b*b*Math.max(.12,q)*1.15)*(1+WE.wind*.8)+WE.wind*.35}

/* ---------- Bäume: Farben und Sorten ---------- */
// Laub von dunkel nach hell, der erste Wert ist der Umriss
const NT_LAUB={
  frisch:['#12301a','#1f5426','#2e6e30','#43893a','#62a84a','#8cc862'],
  tief:['#0c2418','#163f22','#20542c','#2e6a36','#438545','#66a457'],
  oliv:['#1a2c14','#2f4e1e','#44682a','#5e8536','#80a448','#a8c464'],
  blau:['#0a2220','#143c34','#1e5244','#2c6a54','#418668','#68a582'],
  birke:['#22381a','#3f6a28','#588636','#76a446','#9abf5a','#c4dc7e'],
  nimmer:['#0c0e1c','#1a2438','#26344a','#34485a','#4a6470','#7a98a0'],
  moor:['#141e16','#26362a','#364a36','#4a6044','#667a54','#8a9a68']};
const NT_TANNE={gruen:['#0a2016','#133a24','#1d5030','#2c683c','#438450'],nacht:['#081a1a','#102e2e','#184240','#265850','#3c7266'],schnee:['#142c28','#1e443a','#2c5a4a','#dfe8f2','#ffffff']};
// Womit ist der Wald bewachsen? [Sorte, Farbe, Anteil]
const ntWald=k=>{k=k.replace(/^(tt|gs)_/,'');
  return k==='kessel'?[['brand','',1]]:k==='nimmertag'?[['tanne','nacht',.5],['laub','nimmer',.35],['kahl','',.15]]:k==='wald'?[['tanne','gruen',.34],['laub','tief',.36],['laub','frisch',.18],['birke','birke',.12]]:
  k==='garten'?[['tanne','gruen',.2],['laub','tief',.26],['laub','oliv',.32],['birke','birke',.22]]:k==='moor'?[['laub','moor',.6],['tanne','nacht',.4]]:
  k==='grab'?[['tanne','nacht',.55],['laub','blau',.45]]:[['laub','frisch',.42],['laub','oliv',.2],['tanne','gruen',.16],['birke','birke',.1],['apfel','frisch',.12]]};
const NT_B=9,NT_RAND=6;// Haltungen (Nummer 2 = still) und Platz zum Schwanken
const ntHalt=v=>Math.max(0,Math.min(NT_B-1,2+Math.round(v*2)));
const ntLein=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

// Ein Baum ohne Wind als Punktfeld. b, h = Breite und Höhe, s = Zufallszahl, f = 0/1 flirrende Blätter. Fuß unten in der Mitte
function ntBaum(art,farbe,b,h,s,f){
  const w=b+NT_RAND*2,H1=h+3,A=new Uint32Array(w*H1),m=w>>1,u=h,set=(x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<w&&y<H1)A[y*w+x]=c},da=(x,y)=>x>=0&&y>=0&&x<w&&y<H1&&A[y*w+x];
  const rect=(x,y,a,c,q)=>{for(let j=0;j<c;j++)for(let i=0;i<a;i++)set(x+i,y+j,q)},K=lsC('#1a120c');
  const stamm=(breit,oben,F)=>{const[d,mi,l]=F.map(lsC),x=m-(breit>>1);for(let y=oben;y<u;y++){const e=y>u-3?1:0;rect(x-1-e,y,breit+2+e*2,1,K);for(let i=-e;i<breit+e;i++)set(x+i,y,i<breit*.35?d:i>=breit-1?l:mi)}rect(x-1,u,breit+2,1,K)};
  if(art==='brand'||art==='kahl'){// verkohlter oder abgestorbener Baum
    const F=(art==='brand'?['#1a1210','#3a2c26','#4a3a32']:['#3a3028','#5e5242','#8a7a60']).map(lsC),ast=(x,y,dx,l,d)=>{for(let i=0;i<l;i++){const X=x+dx*i,Y=y-i*(.55+lsRnd(s,i,711)*.5);for(let q=0;q<d;q++){set(X,Y+q,F[q?0:1])}if(i===l-1&&d>1){ast(X,Y,dx*.4,l*.6|0,1);ast(X,Y,-dx*.7,l*.5|0,1)}}};
    for(let y=u;y>h*.3;y--){const d=3+((y-h*.3)/h*4|0);for(let i=0;i<d;i++)set(m-(d>>1)+i+Math.sin(y*.3+s)*1.1,y,i===d-1?F[2]:i?F[1]:F[0])}
    ast(m,h*.66,-1,b*.4|0,2);ast(m,h*.54,1,b*.42|0,2);ast(m,h*.36,-.7,b*.34|0,2);ast(m,h*.32,.8,b*.28|0,2);ntRand(A,w,H1,lsC('#120e12'),u-2);return{A,w,h:H1}}
  if(art==='tanne'){
    const F=NT_TANNE[farbe].map(lsC),sch=farbe==='schnee',n=h>34?5:h>25?4:3,o=1,ho=h-5-o;stamm(3,h-8,['#2e1c12','#4a3020','#6e4a30']);
    // Stufen von unten nach oben, jede mit gezacktem Saum
    for(let i=n-1;i>=0;i--){const y0=o+ho*i/n*.86,y1=o+ho*(i+1.25)/(n+.25),r1=b/2*(.34+.66*(i+1)/n);
      for(let y=Math.floor(y0);y<=y1;y++){const k=(y-y0)/(y1-y0),r=Math.max(.6,r1*Math.pow(k,.85));for(let x=-Math.ceil(r);x<=r;x++){const zack=k>.72&&((x+i+99)%4<2)&&k>.9-.1*lsRnd(x,i,s);if(zack||Math.abs(x)>r)continue;
        const v=k*.9-x/r*.18+(lsRnd(x+f*3,y,s+i)-.5)*.42;let c=v<.3?3:v<.62?2:1;if(sch){c=v<.34+(x>0?.12:0)?(v<.2?4:3):v<.68?2:1}else if(v<.06||(v<.34&&lsRnd(x,y+f*5,s+31)>.8))c=4;set(m+x,y,F[c])}}}
    ntRand(A,w,H1,F[0],u-6);return{A,w,h:H1}}
  // Laubbaum: Krone aus mehreren runden Ballen, hinten oben zuerst, vorn unten zuletzt
  const F=NT_LAUB[farbe].map(lsC),bi=art==='birke',kh=h-(bi?8:6),cy=kh*.5+1;
  stamm(bi?2:b>21?4:3,kh-6,bi?['#8a8a88','#d8d8d2','#f6f6ee']:['#3a2416','#5e3e26','#86603c']);
  if(bi)for(let y=kh-3;y<u;y+=3)set(m-(y%2),y,lsC('#3a3a3a'));
  const B=[],n=b>23?13:b>18?10:8;
  for(let i=0;i<n;i++){const k=i/(n-1),z=lsRnd(i,s,721),q=lsRnd(i,s,722),rr=b*(.17+.07*q)+1.2,yy=k*.94+.03,br=Math.sqrt(Math.max(0,1-Math.pow((yy-.58)/.66,2)));
    B.push([m+(i%2?1:-1)*Math.max(0,b*.5*br-rr)*(i===0?.15:.55+.45*z),Math.max(rr+1.2,Math.min(kh-rr+1,1+kh*yy)),rr])}
  B.push([m+(lsRnd(s,1,723)-.5)*3,cy,b*.27]);B.sort((a,c)=>a[1]-c[1]);
  for(const[X,Y,r]of B)for(let y=Math.floor(Y-r);y<=Y+r;y++)for(let x=Math.floor(X-r);x<=X+r;x++){const dx=(x+.5-X)/r,dy=(y+.5-Y)/r,d=dx*dx+dy*dy;if(d>1-.26*lsRnd(x>>1,y>>1,s+3)||y>kh+1||y<1)continue;
    let v=.5-dy*.52+dx*.2-(y/kh-.5)*.5+(lsRnd(x+f*7,y,s+9)-.5)*.26+(lsRnd(x>>1,(y>>1)+f*3,s+8)-.5)*.2;if(d>.66&&dy>.1)v-=.34;set(x,y,F[v<.14?1:v<.4?2:v<.68?3:v<.96?4:5])}
  if(art==='apfel')for(let i=0;i<7;i++){const x=m+(lsRnd(i,s,731)-.5)*b*.7|0,y=5+lsRnd(i,s,732)*(kh-10)|0;if(da(x,y)&&da(x+1,y+1)){rect(x,y,2,2,lsC('#c8382e'));set(x+1,y,lsC('#f08060'))}}
  ntRand(A,w,H1,F[0],kh+1);return{A,w,h:H1}}
// dunkler Umriss rund um alles bis zur Zeile bis
function ntRand(A,w,h,c,bis){const n=[];for(let y=0;y<Math.min(h,bis+1);y++)for(let x=0;x<w;x++){const i=y*w+x;if(A[i])continue;if(x&&A[i-1]||x<w-1&&A[i+1]||y&&A[i-w]||y<h-1&&A[i+w])n.push(i)}for(const i of n)A[i]=c}

const ntBilder=new Map();
// Streifen mit allen Haltungen: jede Zeile rückt umso weiter, je höher sie liegt
function ntSorte(art,farbe,b,h,s){
  const k=art+farbe+b+'_'+h+'_'+s;let q=ntBilder.get(k);if(q)return q;if(ntBilder.size>70)ntBilder.clear();// Bäume behalten ihr Bild (e.s), hier geht es nur ums Teilen
  const starr=art==='brand',L=[0,1].map(f=>{const p=ntBaum(art,farbe,b,h,s,starr?0:f),c=ntLein(p.w,p.h),t=c.getContext('2d'),D=t.createImageData(p.w,p.h);new Uint32Array(D.data.buffer).set(p.A);t.putImageData(D,0,0);return c});
  const w=L[0].width,H1=L[0].height,c=ntLein(w*NT_B,H1),t=c.getContext('2d'),weich=art==='tanne'?.8:art==='kahl'?.35:1;
  for(let f=0;f<NT_B;f++){const v=starr?0:(f-2)/2*weich*Math.min(1.25,h/28);for(let y=0;y<H1;y++){const g1=Math.max(0,(h-3-y)/h),dx=Math.round(v*Math.pow(g1,1.4)*1.5);t.save();t.beginPath();t.rect(f*w,y,w,1);t.clip();t.drawImage(L[f&1],0,y,w,1,f*w+dx,y,w,1);t.restore()}}
  const still=ntLein(w,H1);still.getContext('2d').drawImage(c,2*w,0,w,H1,0,0,w,H1);const sil=ntLein(w,H1),z=sil.getContext('2d');z.drawImage(still,0,0);z.globalCompositeOperation='source-in';z.fillStyle='#000';z.fillRect(0,0,w,H1);
  ntBilder.set(k,q={c,w,h:H1,fuss:h+1,still,sil,starr});return q}

/* ---------- Halme: Gras, Farn, Schilf, Korn, Blumen ---------- */
// Ein Bild mit allen Sorten: Zeile = Sorte, Spalte = Neigung von -4 bis 4 in halben Schritten
const NH_W=16,NH_H=18,NH_F=17,NH_SORTEN=[];let nhBild=null;
const nhNr=(name,v)=>NH_SORTEN.findIndex(s=>s.name===name&&s.v===v);
{const S1=(name,n,o)=>{for(let v=0;v<n;v++)NH_SORTEN.push({name,v,...o})};
  S1('gras',6,{n:6,h:[5,9],b:9,c:['#33702c','#559c47','#9ad66c']});S1('wiese',5,{n:7,h:[8,13],b:11,c:['#2f6a2b','#5aa44a','#b4dc78'],rispe:1});S1('moor',4,{n:6,h:[5,10],b:9,c:['#36502e','#64824a','#aab672']});
  S1('farn',3,{n:7,h:[5,8],b:6,c:['#123822','#2a6a38','#5a9c4c'],farn:1});S1('schilf',3,{n:5,h:[9,14],b:10,c:['#3f5c28','#6f8f3e','#a0b858'],kolben:1});
  S1('korn',4,{n:5,h:[8,11],b:8,c:['#8a6420','#c8982e','#ffe07a'],aehre:1});
  for(const[a,b]of[['#f4e25c','#d89a28'],['#f08aa8','#c04a70'],['#ffffff','#e8c850'],['#9ad0ff','#4a80c8'],['#c89aff','#7a4ab8']])S1('blume'+a,1,{n:1,h:[5,5],b:1,c:['#2f6b2a','#3f7f34','#3f7f34'],bluete:[a,b]})}
const NH_BLUETE=['#f4e25c','#f08aa8','#ffffff','#9ad0ff','#c89aff'];
function nhMalen(){
  if(nhBild)return nhBild;const c=ntLein(NH_W*NH_F,NH_H*NH_SORTEN.length),t=c.getContext('2d');
  NH_SORTEN.forEach((s,z)=>{for(let f=0;f<NH_F;f++){const X=f*NH_W+8,Y=z*NH_H+NH_H-2,v=(f-8)/2,R=(x,y,w,h,q)=>{t.fillStyle=q;t.fillRect(X+Math.max(-8,Math.min(8-w,Math.round(x))),Y+y,w,h)};
    for(let i=0;i<s.n;i++){const r=k=>lsRnd(i,s.v*7+k,741+z),h=s.h[0]+Math.round(r(1)*(s.h[1]-s.h[0])),x0=s.n>1?(i/(s.n-1)-.5)*s.b+(r(2)-.5)*1.6:0,le=s.farn?(i/(s.n-1)-.5)*9:s.n>1?(r(3)-.5)*3:0,druck=Math.abs(v)>1.6?(Math.abs(v)-1.6)*.13:0,hh=Math.max(2,Math.round(h*(1-druck)));let x=x0;
      for(let j=0;j<hh;j++){const k=j/hh;x=x0+(le+v*1.25*(h/9))*Math.pow(k,1.7);const y=-j+(s.farn?Math.round(Math.abs(x-x0)*.35*k):0);R(x,y,1,1,s.c[k<(s.rispe?.28:.35)?0:k<.72?1:2]);if(s.farn&&j%2&&k>.2)R(x-1,y,3,1,s.c[1])}
      if(s.rispe&&i%3===1){R(x,-hh-1,1,2,'#e0d890');R(x-1,-hh,1,1,'#c8c070')}
      if(s.kolben&&i%2){R(x,-hh-2,1,4,'#6a4426');R(x,-hh-2,1,1,'#9a6a3c')}
      if(s.aehre){R(x,-hh-2,1,4,s.c[2]);R(x+(i%2?1:-1),-hh-1,1,2,'#e0b84a')}
      if(s.bluete){const[a,b]=s.bluete;R(x-1,-hh,3,1,a);R(x,-hh-1,1,3,a);R(x,-hh,1,1,b)}}}});
  return nhBild=c}

/* ---------- Was wächst wo? (Aufruf aus lsMalen) ---------- */
// Liegt ein Feld mitten im Wald, wird der Boden dort dunkel, damit zwischen den Stämmen kein heller Rasen steht
function naturBoden(P,Z,w,h,mw,mh,at){
  const D=new Float32Array(mw*mh);let da=0;for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){if(at(x,y)!=='T')continue;let n=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(at(x+a,y+b)==='T')n++;if(n>4){D[y*mw+x]=(n-3)/6;da=1}}
  if(!da)return;const G=LS_NR.gras,q=(i,j)=>D[Math.max(0,Math.min(mh-1,j))*mw+Math.max(0,Math.min(mw-1,i))];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(Z[i]!==G)continue;const X=x/16-.5,Y=y/16-.5,a=Math.floor(X),b=Math.floor(Y),u=X-a,v=Y-b,d=(q(a,b)*(1-u)+q(a+1,b)*u)*(1-v)+(q(a,b+1)*(1-u)+q(a+1,b+1)*u)*v+(lsRnd(x,y,751)-.5)*.12;
    if(d>.12)P[i]=lsHell(P[i],1-Math.min(.62,d*.75))}}
function naturPflanzen(key,rows,at,art,nur,A,R,stadt,see,plan){
  const mh=rows.length,mw=rows[0].length,baum=[],halm=[],W0=ntWald(key),moor=/moor/.test(key),wald=/wald|garten/.test(key),kurz=key==='rastplatz';// kurz = zertretenes Gras rund um die Zelte
  const BH=bodenHalm(key),hn=n=>BH?BH.name(n):n,BL=BH&&BH.blueten||NH_BLUETE;
  const hin=(name,v,x,y,o)=>halm.push({z:nhNr(name,v),x,y,k:y-15,b:0,g:0,...o});
  for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){const ch=at(x,y),X=x*16,Y=y*16,r=k=>lsRnd(x*3+k,y*7+k*5,761);
    if(ch==='T'||ch==='Y'||ch==='Z'){
      const gl=(a,b)=>at(x+a,y+b)===ch,frei=(a,b)=>y+b<0||x+a<0||x+a>=mw||gl(a,b),o1=y===0||gl(0,-1),o2=o1&&(y<2||gl(0,-2)),li=x===0||frei(-1,0),re=x===mw-1||frei(1,0),un=y===mh-1||gl(0,1);
      let z=r(1),W1=ch==='Y'?[['tanne','schnee',1]]:ch==='Z'?[['kahl','',1]]:W0,q=W1[W1.length-1];for(const e of W1){if(z<e[2]){q=e;break}z-=e[2]}
      // Wie groß darf der Baum werden, ohne Wege oder Figuren dahinter zu verdecken?
      const L1=X-(li?8:2),R1=X+16+(re?8:2),platz=R1-L1,hoch=ch==='Z'?24+(o1?8:0):o2?42:o1?31:19,g1=r(2);
      let b=Math.min(platz,q[0]==='birke'?16+(g1*5|0):q[0]==='kahl'||q[0]==='brand'?20+(g1*3|0)*2:q[0]==='tanne'?18+(g1*3|0)*3:18+(g1*4|0)*4),h=Math.min(hoch,Math.round(b*(q[0]==='tanne'?1.55:q[0]==='birke'?1.7:1.28)+r(3)*3));h=[14,18,22,26,30,36,42].reduce((a,c)=>c<=h?c:a,14);if(b>h*1.05)b=Math.round(h*1.05);b-=b%4;
      const c0=Math.max(L1+b/2,X+8-5),c1=Math.min(R1-b/2,X+8+5),cx=Math.round(c0<c1?c0+(c1-c0)*r(4):X+8),fy=Y+15+Math.round(un?r(5)*7-1:-r(5)*2);
      baum.push({q:[q[0],q[1],b,h,1+(r(6)*2|0)],x:cx,y:fy,k:Y});R(cx-(b*.36|0),fy-1,b*.72|0,3,'rgba(10,24,12,.34)');R(cx-(b*.24|0),fy+2,b*.48|0,1,'rgba(10,24,12,.24)');
      if(ch==='T'&&!un&&q[0]!=='brand'&&art(x,y)===A.gras&&r(7)<.6)hin('farn',r(8)*3|0,X+2+(r(9)*12|0),Y+16+(r(10)*2|0));
      continue}
    if(ch==='F')for(let k=0;k<6;k++){const a=X+3+(k%3)*5+(r(k+40)*3|0),b=Y+7+(k>2?7:0)+(r(k+50)*4|0);if(nur(a-1,b-1,3,2,A.gras))hin('blume'+BL[r(k+60)*BL.length|0],0,a,b,{fein:1})}
    const nah=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>art(x+a,y+b)===A.wasser);
    if((ch==='q'||ch==='.'&&!see)&&nah&&!stadt){if(r(20)<.45){const a=X+6+(r(21)*5|0),b=Y+11+(r(22)*4|0);if(nur(a-3,b,7,1,A.schlamm)||nur(a-3,b,7,1,A.gras))hin('schilf',r(23)*3|0,a,b)}continue}
    if(ch==='1'){for(let j=0;j<2;j++)for(let i=0;i<2;i++)hin('korn',r(i+j*2+30)*4|0,X+4+i*8,Y+7+j*8,{korn:1});continue}
    if((ch==='.'||ch==='F')&&!stadt||ch==='q'&&moor){// Wiesen: hohes Gras wächst in Flecken, an Wegen und in Dörfern spärlicher
      const di=lsRausch(X,Y,58,771),n=di>.6?3:di>.46?2:di>.34?1:0,hoch=di>.56&&!moor&&!kurz,G=ch==='q'?A.schlamm:A.gras;
      for(let k=0;k<n;k++){if(r(k+70)>(kurz?.22:wald?.6:.78))continue;const a=X+2+(r(k+73)*12|0),b=Y+4+k*4+(r(k+76)*5|0);if(plan&&(plan.kahl(a,b)||r(k+82)>BH.dicht*(plan.licht(a,b)?.3:1)))continue;if(nur(a-4,b-2,9,3,G))hin(moor?'moor':hn(hoch?'wiese':'gras'),r(k+79)*(moor?4:hoch?5:6)|0,a,b)}}}
  baum.sort((a,b)=>a.k-b.k||a.y-b.y);halm.sort((a,b)=>a.k-b.k);
  // Eine Liste, sortiert nach Tiefe
  const alle=[...baum,...halm].sort((a,b)=>a.k-b.k||a.y-b.y);return{baum,halm,alle}}

/* ---------- Zeichnen ---------- */
const NT={L:null,i:0,ox:0,oy:0,fuss:[],teile:[],t:0,dt:16};
const ntBaumZeichnen=(e,x,y)=>{const q=e.s||(e.s=ntSorte(...e.q)),f=q.starr?2:ntHalt(wind(e.x,e.y));g.drawImage(q.c,f*q.w,0,q.w,q.h,x-(q.w>>1),y-q.fuss,q.w,q.h)};
function ntHalm(e,x,y,B0){
  let v=wind(e.x,e.y)*(e.korn?1.5:1.25);
  // Füße drücken die Halme zur Seite; danach federn sie zurück
  let z=0;for(const[a,b]of NT.fuss){const dx=e.x-a,dy=(e.y-b)*1.3,d=Math.hypot(dx,dy);if(d<11)z+=(dx<0||!dx&&e.x&1?-1:1)*(1.15-d/11)*4.4}
  if(z||e.b||e.g){const dt=NT.dt/1000;if(z){e.b+=(Math.max(-4,Math.min(4,z))-e.b)*Math.min(1,dt*16);e.g=0}else{e.g+=(-e.b*90-e.g*9)*dt;e.b+=e.g*dt;if(Math.abs(e.b)<.12&&Math.abs(e.g)<.6)e.b=e.g=0}}
  v=e.fein?v*.6+e.b*.7:v*(1-Math.min(.8,Math.abs(e.b)*.25))+e.b;const f=Math.max(0,Math.min(NH_F-1,8+Math.round(v*2)));
  g.drawImage(B0,f*NH_W,e.z*NH_H,NH_W,NH_H,x-8,y-NH_H+2,NH_W,NH_H)}
// Vor den Figuren einmal je Bild. leute = alle, die gerade laufen
function naturAnfang(L,ox,oy,leute){
  NT.L=L.natur;NT.i=0;NT.ox=ox;NT.oy=oy;NT.dt=Math.min(40,Math.max(0,now-NT.t));NT.t=now;
  NT.fuss=[[P.px+8,P.py+14]];for(const e of leute)if(e.geh&&!e.bau)NT.fuss.push([e.x*T+8+(e.wx||0),e.y*T+14+(e.wy||0)]);
  // Alles oberhalb des Bildes überspringen
  const A=NT.L.alle;let a=0,b=A.length;while(a<b){const m=a+b>>1;if(A[m].k<oy-26)a=m+1;else b=m}NT.i=a;
  // Läuft Kael durch hohes Gras, fliegen ein paar Halme auf
  if(P.moving&&wxOn()&&NT.teile.length<12&&Math.random()<NT.dt/70){const x=P.px+8,y=P.py+14;for(let i=a;i<A.length&&A[i].k<P.py+8;i++){const e=A[i];if(!e.q&&!e.fein&&Math.abs(e.x-x)<8&&Math.abs(e.y-y)<7){NT.teile.push({x:e.x+rnd(-3,3),y:e.y-5,vx:rnd(-14,14),vy:-rnd(16,34),t0:now,c:e.korn?'#ffe07a':pick(['#93cf66','#6ab352'])});break}}}}
// Alles zeichnen, was hinter der Tiefe py liegt
function naturBis(py){
  const A=NT.L.alle,B0=nhMalen(),ox=NT.ox,oy=NT.oy;
  for(;NT.i<A.length;NT.i++){const e=A[NT.i];if(e.k>py)return;const x=e.x-ox,y=e.y-oy;if(x<-24||x>W+24||y<0||y>H+44)continue;if(e.q)ntBaumZeichnen(e,x,y);else if(y<H+18)ntHalm(e,x,y,B0)}}
function naturEnde(){
  naturBis(1e9);const d=NT.dt/1000;NT.teile=NT.teile.filter(p=>now-p.t0<620);
  for(const p of NT.teile){p.vy+=90*d;p.x+=(p.vx+10)*d;p.y+=p.vy*d;g.fillStyle=p.c;g.fillRect(Math.round(p.x-NT.ox),Math.round(p.y-NT.oy),(now-p.t0)%200<100?2:1,1)}}
// Breitbild: der gemalte Rand links und rechts der Karte. q = Anfang im Streifen, x = Platz im Bild
function naturRand(r,q,b,x,oy){const B0=nhMalen();NT.fuss=[];for(const e of r.natur.alle){if(e.x<q||e.x>=q+b)continue;const Y=e.y-oy;if(Y<0||Y>H+44)continue;if(e.q)ntBaumZeichnen(e,x+e.x-q,Y);else ntHalm(e,x+e.x-q,Y,B0)}}
// Unbewegt für die kleinen Karten im Menü
function naturKlein(z,L,k){for(const e of L.natur.baum){const s=e.s||(e.s=ntSorte(...e.q));z.drawImage(s.still,(e.x-(s.w>>1))*k,(e.y-s.fuss)*k,s.w*k,s.h*k)}}
// Umrisse für Schatten und Spiegelbilder (licht.js)
const naturDinge=L=>L.natur.baum.map(e=>{const s=e.s||(e.s=ntSorte(...e.q));return{c:s.still,s:s.sil,x:e.x-(s.w>>1),y:e.y-s.fuss,f:s.fuss,bau:1}});
