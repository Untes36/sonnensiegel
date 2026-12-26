// Sunseal · Tierbilder: Hunde, Katzen, Rehe, Ziege und Hühner für die Karte (Verhalten: js/tiere.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach laufen.js, vor tiere.js und start.js).
/* tbBild(art, o) liefert ein fertiges Bild mit Umriss; jedes wird nur einmal gemalt.
   art = Eintrag in TB_ART. o = {a Ansicht 's' Seite (Blick nach rechts), 'v' von vorn, 'h' von hinten; f 1 = gespiegelt;
   g Gangart 'steh' 'geh' 'trab' 'lauf' 'sitz' 'lieg' 'schlaf' 'putz'; p Bild 0..11; k Kopf 0 oben .. 4 am Boden; w Schweif -2..2; m 1 = Augen zu, 2 = Maul auf; d 1 = geduckt}
   Der Fußpunkt liegt im Bild bei (TB_X, TB_Y). Neue Tierart: Maße und Farben in TB_ART eintragen. */
const TB_W=48,TB_H=44,TB_X=24,TB_Y=38,TB_N=12;
// L Rumpflänge, H Beinhöhe, D Rumpfdicke, b Beinbreite, hals [vor, hoch] vom Bug zum Kopf, k Kopf [Breite, Höhe], s Schnauze [Länge, Höhe]
// c Farben: [dunkel, Grund, hell], bauch, bein, ohr
const TB_HUND={z:'hund',L:11,H:5,D:5,b:2,hals:[3,3],k:[5,5],s:[3,2],R:1};
const TB_KATZE={z:'katze',L:9,H:3,D:4,b:1,hals:[2,2],k:[5,4],s:[1,2],R:.8};
const TB_REH={z:'reh',L:11,H:8,D:5,b:1,hals:[4,6],k:[4,4],s:[3,2],R:1.25};
// Wölfe: größer als Hunde, Rute hängt (tief), Halskrause (mähne); platte = Rüstung der Kriegswölfe [dunkel, Stahl, hell, Rand]
const TB_WOLF={z:'hund',L:14,H:7,D:6,b:2,hals:[2,3],k:[6,5],s:[3,2],R:1.3,steil:1,busch:1,tief:1,sitz:13};
const TB_STAHL=['#5a6076','#8c94ac','#d4dcec','#e0a92c'];
const TB_ART={
  kriegswolf:{...TB_WOLF,c:['#4c4c58','#74747f','#9c9ca8'],bauch:'#c4c4cc',bein:'#5e5e6a',pfote:'#8c8c98',ohr:'#3a3a46',maehne:'#a8a8b4',auge:'#ffc040',platte:TB_STAHL},
  kriegswolfjung:{...TB_WOLF,L:11,H:5,D:5,hals:[2,3],k:[6,5],s:[3,2],R:1,sitz:10,c:['#565662','#80808c','#a8a8b4'],bauch:'#d0d0d8',bein:'#6a6a76',pfote:'#a0a0ac',ohr:'#44444e',maehne:'#b4b4c0',auge:'#ffc040',band:'#8e2430'},
  asche:{...TB_WOLF,c:['#7c7c88','#a6a6b0','#cdcdd6'],bauch:'#ececf0',bein:'#8e8e9a',pfote:'#d4d4dc',ohr:'#62626e',maehne:'#dcdce4',auge:'#ffc040',narbe:'#c89090'},
  wolfgrau:{...TB_WOLF,c:['#5a5e70','#868c9e','#b4bac8'],bauch:'#e4e8f0',bein:'#6e7486',pfote:'#c4cad6',ohr:'#4a4e5e',maehne:'#c8cedc',auge:'#9ad0ff'},
  aschhund:{...TB_HUND,L:12,H:6,D:4,steil:1,tief:1,c:['#4e4640','#746a60','#98908a'],bauch:'#a8a098',bein:'#5a5048',pfote:'#8a8278',ohr:'#38302c',auge:'#ff9a4a'},
  noxjung:{...TB_WOLF,L:9,H:4,D:4,hals:[2,2],k:[5,5],s:[2,2],R:.8,sitz:8,c:['#15121e','#2c2838','#4a4460'],bauch:'#3e3850',bein:'#242030',pfote:'#3a3448',ohr:'#15121e',auge:'#ffc030',rand:'#07050c'},
  hundbraun:{...TB_HUND,c:['#7a4a26','#a8703c','#cc9658'],bauch:'#ecd2a4',bein:'#a8703c',pfote:'#ecd2a4',ohr:'#5e3820',band:'#c8383a'},
  hundbunt:{...TB_HUND,L:12,c:['#26222e','#3e3848','#5c5668'],bauch:'#f4f0ea',bein:'#3e3848',pfote:'#f4f0ea',ohr:'#26222e',bless:'#f4f0ea',kragen:'#f4f0ea',busch:1,steil:1},
  hundgold:{...TB_HUND,c:['#b07e3a','#dcae60','#f4d490'],bauch:'#f8e6bc',bein:'#dcae60',pfote:'#f4d490',ohr:'#b07e3a',band:'#3a68b0',busch:1},
  wachhund:{...TB_HUND,L:12,H:6,c:['#4a3a30','#6e5644','#8e7460'],bauch:'#a88c70',bein:'#4a3a30',pfote:'#6e5644',ohr:'#2e2420',band:'#e0a92c',steil:1},
  katzerot:{...TB_KATZE,c:['#b05e20','#e08a38','#f8b468'],bauch:'#fce8cc',bein:'#e08a38',pfote:'#fce8cc',ohr:'#b05e20',tiger:'#a85418',auge:'#7ac04a'},
  katzegrau:{...TB_KATZE,c:['#5c6070','#868c9c','#aeb4c2'],bauch:'#e6e8ee',bein:'#868c9c',pfote:'#aeb4c2',ohr:'#5c6070',tiger:'#565a6a',auge:'#e8c040'},
  katzeschwarz:{...TB_KATZE,c:['#17141f','#2c2838','#48425a'],bauch:'#38334a',bein:'#2c2838',pfote:'#f4f0f4',ohr:'#17141f',auge:'#a8e04a',rand:'#0a0810'},
  katzeweiss:{...TB_KATZE,c:['#c4bcc4','#efeaec','#ffffff'],bauch:'#ffffff',bein:'#efeaec',pfote:'#ffffff',ohr:'#e0a0a0',fleck:['#e08a38','#3a3444'],auge:'#5aa8e0'},
  reh:{...TB_REH,c:['#8a5430','#b87a46','#d8a066'],bauch:'#f0dcb8',bein:'#8a5430',pfote:'#2e2018',ohr:'#8a5430',spiegel:1},
  rehbock:{...TB_REH,L:12,D:6,hals:[4,7],c:['#7a4826','#a66a3a','#c88e56'],bauch:'#e8d0a8',bein:'#7a4826',pfote:'#2e2018',ohr:'#7a4826',spiegel:1,geweih:1},
  kitz:{...TB_REH,L:8,H:6,D:4,hals:[3,4],k:[4,4],s:[2,2],R:1,c:['#96602e','#c4864a','#e0aa6c'],bauch:'#f4e2c0',bein:'#96602e',pfote:'#2e2018',ohr:'#96602e',spiegel:1,punkte:1},
  ziege:{z:'ziege',L:12,H:5,D:6,b:1,hals:[2,4],k:[5,5],s:[2,3],R:1,c:['#c4b8a8','#efe8dc','#ffffff'],bauch:'#d4cabc',bein:'#d8cebf',pfote:'#4a4038',ohr:'#c4b8a8',horn:'#9a8870',bart:1}
};
const TB_HENNE={
  huhnweiss:{c:['#c8b8a4','#f0e8dc','#ffffff'],hals:'#e4d4bc',schwanz:'#ffffff'},
  huhnbraun:{c:['#7e4622','#b06c34','#d89654'],hals:'#e0a458',schwanz:'#5a3018'},
  huhnbunt:{c:['#2e2a38','#4c4658','#8a8498'],hals:'#e8e4ec',schwanz:'#24202c'},
  hahn:{c:['#7a2a18','#b8481e','#e07c2c'],hals:'#f4bc40',schwanz:'#1c5a4a',hahn:1}
};

/* ---------- Pinsel ---------- */
function tbPinsel(t){
  const P=(x,y,w,h,c)=>{t.fillStyle=c;t.fillRect(Math.round(x)+TB_X,Math.round(y)+TB_Y,w,h)};
  P.linie=(pt,b,c,c2)=>{for(let i=0;i<pt.length-1;i++){const[x0,y0]=pt[i],[x1,y1]=pt[i+1],n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let j=0;j<=n;j++){const x=x0+(x1-x0)*j/n,y=y0+(y1-y0)*j/n;P(x,y,b,1,c);if(c2&&b>1)P(Math.round(x)+b-1,y,1,1,c2)}}};
  // Rumpf aus Spalten: oben helles Fell, unten dunkles; ob und un sind Stützpunkte [x, y]
  const an=(L,x)=>{for(let i=0;i<L.length-1;i++)if(x<=L[i+1][0]){const[a,b]=L[i],[c,d]=L[i+1],k=(x-a)/(c-a||1),q=k*k*(3-2*k);return b+(d-b)*q}return L[L.length-1][1]};
  P.rumpf=(ob,un,F,bauch)=>{for(let x=Math.round(ob[0][0]);x<=Math.round(ob[ob.length-1][0]);x++){const a=Math.round(an(ob,x)),b=Math.max(a+1,Math.round(an(un,x)));P(x,a,1,b-a,F[1]);P(x,a,1,1,F[2]);if(b-a>3){P(x,b-1,1,1,bauch||F[0]);if(b-a>4)P(x,b-2,1,1,F[0])}}};
  P.kugel=(cx,cy,rx,ry,F)=>{for(let y=-Math.ceil(ry);y<=ry;y++)for(let x=-Math.ceil(rx);x<=rx;x++){const d=x*x/(rx*rx)+y*y/(ry*ry);if(d>1.05)continue;const k=.45+x/rx*.12-y/ry*.45;P(cx+x,cy+y,1,1,F[k>.72?2:k>.2?1:0])}};
  return P}

/* ---------- Gang ---------- */
// Versatz je Bein im Takt: [hinten nah, vorn nah, hinten fern, vorn fern], Anteil am Boden, Schrittweite, Höhe
const TB_GANG={geh:[[0,.25,.5,.75],.62,2.6,1.4],trab:[[0,.5,.5,0],.48,3.4,2.2],lauf:[[.02,.5,.12,.62],.34,5,2.6]};
// So weit kommt ein Tier in einem Durchgang; danach richtet tiere.js den Takt
const tbWeite=(A,g)=>{const G=TB_GANG[g];return 2*G[2]*(A.R||1)/G[1]};
function tbFuss(A,o,i){
  const G=TB_GANG[o.g];if(!G)return[0,0];const q=(o.p/TB_N+G[0][i])%1,R=G[2]*(A.R||1);
  if(q<G[1])return[R-2*R*q/G[1],0];const k=(q-G[1])/(1-G[1]);return[-R*Math.cos(k*Math.PI),Math.sin(k*Math.PI)*G[3]*(A.H>6?1.5:1)]}
// Hebung des Rumpfs hinten und vorn
function tbHub(o){
  const s=v=>Math.sin((o.p/TB_N+v)*Math.PI*2);
  if(o.g==='lauf')return[Math.round(-1-1.6*s(.55)),Math.round(-1-1.6*s(.05)),s(.8)];
  if(o.g==='trab'){const h=Math.sin((o.p/TB_N*2+.1)*Math.PI*2)>.1?-1:0;return[h,h,0]}
  if(o.g==='geh')return[Math.sin((o.p/TB_N*2)*Math.PI*2)>.4?-1:0,Math.sin((o.p/TB_N*2+.5)*Math.PI*2)>.4?-1:0,0];
  return[0,0,0]}

/* ---------- Kopf von der Seite ---------- */
function tbKopf(P,A,x,y,o){
  const F=A.c,[w,h]=A.k,[sl,sh]=A.s,zu=o.m===1,K='#1a1020',t=o.k>=3?1:0;
  // Ohr der fernen Seite
  if(A.z==='katze')P(x+1,y-2,1,2,F[0]);
  if(A.z==='hund'&&A.steil)P(x+2,y-2,1,2,F[0]);
  if(A.z==='reh'){P(x+1,y-2,1,2,F[0])}
  if(A.geweih){P.linie([[x+1,y-1],[x+1,y-3],[x,y-6]],1,'#c8a878');P(x+2,y-4,1,1,'#e8d0a0');P(x+3,y-5,1,1,'#e8d0a0');P(x-1,y-7,1,1,'#f4e4c0')}
  if(A.horn){P.linie([[x+2,y-1],[x+1,y-3],[x-1,y-5]],1,A.horn);P.linie([[x+3,y-1],[x+2,y-3],[x,y-5]],1,adj(A.horn,1.3))}
  P(x,y+1,w,h-2,F[1]);P(x+1,y,w-2,1,F[2]);P(x+1,y+h-1,w-2,1,F[0]);P(x,y+1,1,h-2,F[1]);
  // Schnauze
  const sy=y+h-sh-(A.z==='katze'?0:1)+t*0;P(x+w-1,sy,sl+1,sh,A.z==='reh'||A.z==='ziege'?F[1]:A.bauch);P(x+w-1,sy,sl+1,1,A.bless||F[2]);
  if(A.z==='katze'){P(x+w-1,sy+1,1,1,A.bauch);P(x+w,sy,1,1,'#d88a90')}else P(x+w+sl-1,sy,1,1,K);
  if(A.z==='reh')P(x+w,sy+sh-1,sl-1,1,A.bauch);
  if(o.m===2){P(x+w,sy+sh,sl-1,1,A.z==='hund'?'#d85a6a':K);if(A.z==='hund')P(x+w,sy+sh+1,1,1,'#f08a98')}
  if(A.bless){P(x+w-2,y,1,2,A.bless)}
  if(A.tiger){P(x+1,y,1,2,A.tiger);P(x+3,y,1,1,A.tiger)}if(A.fleck&&A.z==='katze')P(x,y,2,2,A.fleck[0]);
  // Auge
  if(zu)P(x+w-2,y+2,2,1,F[0]);else{P(x+w-2,y+1+(A.z==='katze'?0:0),1,2,K);if(A.auge)P(x+w-2,y+1,1,1,A.auge);else P(x+w-3,y+1,1,1,F[2])}
  if(A.bart)P(x+w-1,y+h-1,1,3,'#fff');
  if(A.platte){P(x+2,y-1,w-2,1,A.platte[2]);P(x+w-1,y,2,1,A.platte[1]);P(x+w,y,1,1,A.platte[3])}
  if(A.maehne)P(x-1,y+h-2,2,2,A.maehne);
  // Ohr der nahen Seite
  const an=o.d?1:0;
  if(A.z==='katze'){if(an)P(x-1,y,2,1,F[0]);else{P(x,y-2,1,2,A.ohr);P(x+1,y-1,1,1,A.ohr)}P(x+w-2,y-(an?0:2),1,2-an,A.ohr);if(!an)P(x+w-3,y-1,1,1,A.ohr)}
  else if(A.z==='hund'){if(an)P(x-2,y+1,3,2,A.ohr);else if(A.steil){P(x,y-2,1,2,A.ohr);P(x+1,y-1,1,2,A.ohr);P(x,y-3,1,1,A.ohr)}else{P(x-1,y,2,4,A.ohr);P(x,y,2,2,A.ohr)}}
  else if(A.z==='reh'){if(o.g==='lauf'){P(x-3,y,3,1,A.ohr);P(x-2,y+1,2,1,F[2])}else{P(x-2,y-2,2,1,F[1]);P(x-1,y-1,2,1,'#f0c8a8');P(x-2,y-3,1,1,F[1]);P(x-1,y,1,1,F[1])}}
  else P(x-2,y+1,3,2,A.ohr)}

/* ---------- Schweif ---------- */
function tbSchweif(P,A,x,y,o){
  const F=A.c,w=o.w|0;
  if(A.z==='reh'){if(o.g==='lauf'||o.d){P(x-2,y-1,3,3,'#fff');P(x-2,y-2,2,1,'#fff')}else{P(x-1,y+(w>0?-1:0),1,2,F[0]);P(x-1,y+1,1,2,'#fff')}return}
  if(A.z==='ziege'){P(x-1,y-2-(w>0?1:0),2,3,F[2]);P(x-2,y-3-(w>0?1:0),1,2,F[1]);return}
  if(A.z==='katze'){
    if(o.d)return P.linie([[x,y+1],[x-2,y+3],[x-4,y+4]],1,F[1]);
    if(o.g==='lauf'||o.g==='trab')return P.linie([[x,y],[x-3,y-1-w*.5],[x-6,y-w]],1,F[1]);
    P.linie([[x,y],[x-2,y-2],[x-2,y-5],[x-3+w,y-8]],1,F[1]);if(A.tiger)for(const j of[-3,-5,-7])P(x-2+(j<-6?Math.round(w*.6)-1:0),y+j,1,1,A.tiger);P(x-3+w,y-8,1,1,A.pfote);return}
  // Hund
  if(o.d)return P.linie([[x,y+1],[x-1,y+4],[x+1,y+6]],A.busch?2:1,F[0]);
  if(A.tief){const v=o.g==='lauf'?-1:o.g==='trab'?1:4;P.linie([[x,y+1],[x-3,y+1+v*.5],[x-5+w*.3,y+1+v]],2,F[0]);P.linie([[x-1,y],[x-3,y+v*.5],[x-5+w*.3,y+v]],2,F[1]);P(x-6+Math.round(w*.3),y+v,2,2,A.bauch);return}
  const e=[x-4+Math.abs(w)*.4,y-5+w*1.6];P.linie([[x,y],[x-2,y-2+w*.4],e],2,F[1],A.busch?F[2]:F[0]);if(A.busch){P(e[0]-1,e[1],3,2,F[1]);P(e[0]-1,e[1]-1,2,1,A.bauch)}else P(e[0],e[1]-1,1,1,F[1])}

/* ---------- Vierbeiner von der Seite ---------- */
function tbSeite(P,A,o){
  const F=A.c,L=A.L,H=A.H-(o.d?1:0),D=A.D,[hh,hv,st]=tbHub(o),dehn=o.g==='lauf'?Math.round(st):0,x0=-Math.round(L/2)-(dehn>0?1:0),x1=x0+L-1+(dehn>0?2:dehn<0?-1:0),oh=-(H+D)+hh,ov=-(H+D)+hv;
  const bein=(i,fern)=>{const hinten=i===0||i===2,[r,l]=tbFuss(A,o,i),h=hinten?x0+1:x1-A.b,y0=(hinten?oh:ov)+D-2,fx=h+r+(fern?1:0),fy=-Math.round(l),c=fern?adj(A.bein,.72):A.bein;
    const kx=hinten?(h+fx)/2-1-l*.3:(h+fx)/2+.6+l*.55,ky=(y0+fy)/2+(hinten?.8:0);
    P.linie([[h+(fern?1:0),y0],[kx,ky],[fx,fy-1]],A.b,c,fern?null:adj(c,.84));P(Math.round(fx),fy-1,A.b+(A.b>1&&l<.6?1:0),1,fern?adj(A.pfote,.72):A.pfote);if(A.z==='reh'&&!fern){P(h,y0,2,3,F[1])}};
  bein(2,1);bein(3,1);
  if(A.z!=='reh'||o.g!=='lauf')tbSchweif(P,A,x0,oh+1,o);
  bein(0);bein(1);
  // Hals und Kopf: k = 0 oben .. 4 unten am Boden
  const k=(o.k|0)/4,[hv0,hh0]=A.hals,rad=o.g==='lauf'?.55:o.g==='trab'?.2:0,kx=x1-1+hv0*(1-k*.1)+rad*2+(k>.9?0:0),kob=ov-hh0+Math.round(rad*hh0*.7)+(o.d?3:0),kun=-A.k[1]-(A.z==='reh'?1:0),ky=Math.round(kob+(kun-kob)*k),kx2=Math.round(kx+Math.sin(k*Math.PI)*2);
  const hd=A.z==='reh'?2:A.maehne?A.H>6?6:4:3,hn=(a,b,c)=>P.linie([[x1-hd+a,ov+1+b],[kx2+(k>.5?1:0)+a,ky+A.k[1]-2+(k>.6?-2:0)]],hd,c,F[0]);
  if(A.z!=='katze'||k>.3)hn(0,0,F[1]);if(A.z==='reh'){P.linie([[x1-1,ov+D-2],[kx2+2,ky+A.k[1]-1]],1,A.bauch)}
  P.rumpf([[x0,oh+1],[x0+2,oh],[x1-3,ov],[x1,ov+(A.z==='ziege'?0:1)]],[[x0,oh+D-1],[x0+3,oh+D-(A.z==='reh'||A.z==='hund'?1:0)],[x1-3,ov+D],[x1,ov+D-1]],F,A.bauch);
  // Fellzeichnung
  if(A.tiger)for(let i=0;i<3;i++)P(x0+2+i*2,oh,1,2,A.tiger);
  if(A.fleck){P(x0+1,oh,3,2,A.fleck[1]);P(x1-4,ov,2,2,A.fleck[0])}
  if(A.kragen){P(x1-2,ov+1,3,D-1,A.kragen);P(x1-1,ov,2,1,A.kragen)}
  if(A.maehne){const m=A.H>6?1:0;P(x1-3-m,ov-1,3,1,F[2]);P(x1-2-m,ov+1,1,3,A.maehne);P(x1-m,ov+2,1,D-1,A.maehne);P(x1+1,ov+2,1,D-2,A.bauch);P(x1-1-m,ov+D-1,2,2,A.bauch)}
  if(A.platte){const[d,m,h,z]=A.platte;for(const[a,y,b]of[[x0+2,oh,4],[x1-7,ov,5]]){P(a,y-1,b,1,h);P(a,y,b,3,m);P(a+b-1,y,1,3,d);P(a,y+3,b,1,z)}P(x1-1,ov+1,3,3,m);P(x1-1,ov+1,3,1,h);P(x1-1,ov+4,2,1,z)}
  if(A.narbe){P.linie([[x0+4,oh+1],[x0+6,oh+3]],1,A.narbe);P.linie([[x0+6,oh+1],[x0+8,oh+3]],1,A.narbe)}
  if(A.punkte)for(const[a,b]of[[2,1],[4,1],[3,2],[6,1],[5,2]])P(x0+a,oh+b,1,1,'#fdf0d8');
  if(A.spiegel){P(x0-(o.g==='lauf'?1:0),oh+1,1,3,'#fff');if(o.g==='lauf')tbSchweif(P,A,x0,oh,o)}
  if(A.band&&k<.6){P(x1-1,ov-1+(o.d?1:0),3,1,A.band);P(x1+1,ov+(o.d?1:0),1,1,'#ffe48a')}
  tbKopf(P,A,kx2,ky,o)}

/* ---------- Sitzen, liegen, putzen, schlafen ---------- */
function tbSitz(P,A,o){
  const F=A.c,hu=A.z==='hund',h=A.sitz||(hu?11:8),w=o.w|0,pu=o.g==='putz';
  // Schweif liegt am Boden: der Hund fegt damit, die Katze legt ihn um die Pfoten
  if(hu)P.linie([[-4,-2],[-7,-1-Math.abs(w)],[-9,-2-Math.abs(w)*1.6]],2,F[1],A.busch?A.bauch:F[0]);else P.linie([[-4,-2],[-6,-1],[-7,-2-Math.max(0,w)],[-6-(w<0?1:0),-3-Math.max(0,w)]],1,F[1]);
  P(2,-3,A.b,3,adj(A.bein,.72));
  for(let y=0;y<h;y++){const k=y/(h-1),a=Math.round(-4+k*k*3.5+k*1.5),b=Math.round(2.6-k*.4+(A.maehne&&h>9?k>.35?1.4:.6:0));P(a,-y-1,b-a+1,1,F[1]);P(a,-y-1,1,1,y>h*.45?F[2]:F[1]);P(b,-y-1,1,1,A.bauch)}
  P.kugel(-2,-3,2.6,2.6,F);P(-3,-1,4,1,A.pfote);// Keule und Hinterpfote
  if(pu){P.linie([[1,-5],[4,-7+(o.p>5?1:0)]],A.b,A.bein);P(4,-8+(o.p>5?1:0),1,1,A.pfote)}else{P(1,-5,A.b,5,A.bein);P(1,-1,A.b+(hu?1:0),1,A.pfote)}
  if(A.tiger)for(let i=0;i<3;i++)P(-3+i,-4-i*2,2,1,A.tiger);if(A.fleck)P(-3,-6,2,3,A.fleck[1]);if(A.kragen)P(0,-h+1,3,4,A.kragen);if(A.maehne){P(1,-h+1,3,h>9?6:4,A.maehne);P(0,-h+2,1,3,F[2])}if(A.platte){P(-2,-h+3,4,4,A.platte[1]);P(-2,-h+3,4,1,A.platte[2]);P(-2,-h+7,4,1,A.platte[3]);P(-4,-5,3,3,A.platte[1]);P(-4,-5,3,1,A.platte[2])}if(A.band)P(-1,-h,4,1,A.band);
  tbKopf(P,A,-1+(pu?1:0),-h-A.k[1]+1+(pu?(o.p>5?2:1):0),{...o,m:pu?1:o.m})}
function tbLieg(P,A,o){
  const F=A.c,s=o.g==='schlaf',at=s&&o.p>5?1:0,hu=A.z!=='katze',l=hu?6:4;
  if(!hu&&s){// zusammengerollt
    P.kugel(0,-3,5.4,3+at*.5,F);P.linie([[-5,-2],[-3,-1],[1,-1]],1,F[0]);if(A.tiger)for(const x of[-2,0,2])P(x,-6-at,1,2,A.tiger);if(A.fleck){P(-3,-5-at,3,2,A.fleck[1])}const K=adj(F[0],.6);P(0,-5,1,4,K);P(1,-6,5,1,K);P(1,-5,5,4,F[1]);P(1,-5,5,1,F[2]);P(1,-7,1,2,A.ohr);P(5,-7,1,2,A.ohr);P(2,-3,1,1,K);P(4,-3,1,1,K);P(3,-2,1,1,'#d88a90');P(2,-1,4,1,A.bauch);P(-4,-1,5,1,F[0]);P(0,-1,2,1,A.pfote);return}
  const w=o.w|0;if(hu)P.linie([[-l,-2],[-l-3,-1-Math.max(0,w)]],A.busch?2:1,F[1]);else P.linie([[-l,-2],[-l-2,-1],[-l-3,-2-Math.max(0,w)]],1,F[1]);
  P.rumpf([[-l,-3],[-l+2,-5-at],[l-3,-5-at],[l-1,-4]],[[-l,0],[l-1,0]],F,F[0]);P.kugel(-l+2,-2,2.4,2.2,F);P(-l+1,-1,4,1,A.pfote);
  if(A.tiger)for(const x of[-2,0,2])P(x,-5,1,2,A.tiger);if(A.punkte)for(const x of[-2,0,2])P(x,-4,1,1,'#fdf0d8');if(A.fleck)P(-3,-5,3,2,A.fleck[1]);if(A.kragen)P(l-3,-4,2,4,A.kragen);if(A.maehne)P(l-3,-4,2,3,A.maehne);if(A.platte)for(const a of[-3,1]){P(a,-6,3,3,A.platte[1]);P(a,-6,3,1,A.platte[2]);P(a,-3,3,1,A.platte[3])}
  P(l-1,-1,hu?4:3,1,A.pfote);const rh=A.z==='reh';
  if(rh&&!s)P.linie([[l-2,-4],[l,-8]],2,F[1],F[0]);
  tbKopf(P,A,l-1,s?-A.k[1]:rh?-12:-A.k[1]-3,{...o,m:s?1:o.m})}

/* ---------- Von vorn und von hinten ---------- */
function tbVorn(P,A,o,back){
  const F=A.c,H=A.H-(o.d?1:0),D=A.D,hb=tbHub(o)[0],br=Math.max(2,Math.round(D/2)),oy=-(H+D)+Math.min(0,hb),K='#1a1020',w=o.w|0,b=A.b;
  const bx=Math.max(1,br-1),fu=(i)=>{const l=tbFuss(A,o,i);return Math.round(l[1])};
  // ferne Beine
  for(const[s,i]of back?[[-1,1],[1,3]]:[[-1,0],[1,2]]){const l=fu(i);P(s<0?-bx-b+1:bx,oy+D-1,b,H+1-l-1,adj(A.bein,.66))}
  const kopf=()=>{const[kw,kh]=A.k,hw=Math.ceil(kw/2),k=(o.k|0)/4,top=oy-A.hals[1]+(o.d?3:0),ky=Math.round(back?top+k*4:top+k*(H+D+A.hals[1]-kh-1)),x=-hw;
    if(!back||k<.5)P(-1,ky+kh-1,3,Math.max(1,oy-ky-kh+3),F[1]);
    // Ohren
    if(A.geweih)for(const s of[-1,1]){P.linie([[s*1,ky-1],[s*2,ky-4],[s*2,ky-6]],1,'#c8a878');P(s*3,ky-4,1,1,'#e8d0a0')}
    if(A.horn)for(const s of[-1,1])P.linie([[s,ky-1],[s*2,ky-3],[s*3,ky-4]],1,A.horn);
    if(A.z==='katze'){P(x,ky-2,1,2,A.ohr);P(-x,ky-2,1,2,A.ohr);P(x+1,ky-1,1,1,A.ohr);P(-x-1,ky-1,1,1,A.ohr)}
    else if(A.z==='reh'){P(x-2,ky-2,2,2,A.ohr);P(-x+1,ky-2,2,2,A.ohr);P(x-1,ky-1,1,1,'#f0c8a8');P(-x+1,ky-1,1,1,'#f0c8a8')}
    P(x,ky,hw*2+1,kh-1,F[1]);P(x+1,ky,hw*2-1,1,F[2]);P(x+1,ky+kh-1,hw*2-1,1,F[0]);
    if(A.z==='hund'){if(A.steil){P(x,ky-2,1,3,A.ohr);P(-x,ky-2,1,3,A.ohr)}else{P(x-1,ky,1,4,A.ohr);P(-x+1,ky,1,4,A.ohr)}}
    if(A.z==='ziege'){P(x-2,ky+1,2,1,A.ohr);P(-x+1,ky+1,2,1,A.ohr)}
    if(back){if(A.tiger){P(-1,ky,1,2,A.tiger);P(1,ky,1,2,A.tiger)}if(A.band)P(-2,ky+kh,5,1,A.band);return}
    const sch=A.z==='katze'?0:A.s[0]-1;P(-1,ky+kh-2,3,2+Math.min(1,sch),A.bauch);P(0,ky+kh-2+Math.min(1,sch),1,1,A.z==='katze'?'#d88a90':K);if(A.bless)P(0,ky,1,kh-2,A.bless);
    if(o.m===1){P(x+1,ky+2,1,1,F[0]);P(-x-1,ky+2,1,1,F[0])}else for(const s of[-1,1]){P(s*(hw-1),ky+1,1,2,K);if(A.auge)P(s*(hw-1),ky+1,1,1,A.auge)}
    if(o.m===2&&A.z==='hund')P(0,ky+kh+1,1,2,'#e8707e');if(A.bart)P(0,ky+kh+1,1,2,'#fff');if(A.tiger)P(0,ky,1,1,A.tiger);if(A.fleck)P(x,ky,2,2,A.fleck[0]);
    if(A.platte){P(-1,ky-1,3,2,A.platte[1]);P(-1,ky-1,3,1,A.platte[2])}
    if(A.band)P(-2,ky+kh+(sch>0?1:0),5,1,A.band)};
  const schweif=()=>{if(A.z==='reh'){if(o.g==='lauf'){P(-2,oy,5,4,'#fff');P(-1,oy-2,3,3,'#fff')}else{P(-2,oy+1,5,3,'#fff');P(0,oy+1,1,2,F[0])}return}
    if(A.z==='ziege')return P(-1,oy-1,2,3,F[2]);
    if(o.d)return P(0,oy+2,1,4,F[0]);if(A.tief){for(let i=0;i<6;i++)P(Math.round(w*i*.25)-1,oy+2+i,3,1,i>4?A.bauch:F[i&1?1:2]);return}
    const n=A.z==='katze'?7:6;for(let i=0;i<n;i++)P(Math.round(w*i*.45)-1,oy+2-i,A.busch?4:3,1,adj(F[0],.62));for(let i=0;i<n;i++)P(Math.round(w*i*.45),oy+1-i,A.busch?2:1,1,i>n-2?A.busch?A.bauch:A.pfote:F[2])};
  if(back)kopf();else if(A.z!=='reh')schweif();
  P.kugel(0,oy+D/2,br+.4,D/2+.3,F);if(!back)P(-1,oy+2,3,D-2,A.bauch);if(A.platte){P(-br,oy,br*2+1,3,A.platte[1]);P(-br+1,oy,br*2-1,1,A.platte[2]);P(-br,oy+3,br*2+1,1,A.platte[3])}else if(A.maehne&&!back){P(-2,oy+1,5,2,A.maehne)}
  if(A.tiger&&back)for(const y of[1,3])P(-1,oy+y,3,1,A.tiger);if(A.fleck&&back)P(-2,oy,3,2,A.fleck[1]);
  for(const[s,i]of back?[[-1,0],[1,2]]:[[-1,1],[1,3]]){const l=fu(i),x=s<0?-bx-b+1:bx;P(x,oy+D-2,b,H+1-l,A.bein);P(x,-1-l,b,1,A.pfote)}
  if(back)schweif();else kopf()}

/* ---------- Hühner ---------- */
// g: steh, geh, lauf (flattert), sitz (schläft), pick
function tbHuhn(P,A,o){
  const F=A.c,geh=o.g==='geh'||o.g==='lauf',q=o.p/TB_N,K='#1a1020',sitz=o.g==='sitz',pick=o.k|0,hoch=o.g==='lauf'?-1:0,yb=(sitz?-4:-7)+hoch,gr=A.hahn?1:0;
  if(!sitz)for(const v of[.5,0]){const u=(q+v)%1,R=geh?(o.g==='lauf'?2.4:1.7):0,x=geh?(u<.55?R-2*R*u/.55:-R+2*R*(u-.55)/.45):v?1:-1,l=geh&&u>=.55?Math.sin((u-.55)/.45*Math.PI)*1.6:0,c=v?'#b87820':'#e8a030';P.linie([[v?1:0,yb+4],[x,-1-l]],1,c);P(Math.round(x),-1-Math.round(l),2,1,c)}
  // Schwanz
  if(A.hahn){P.linie([[-3,yb+1],[-5,yb-2],[-7,yb-1],[-8,yb+2]],2,A.schwanz,'#3a8a70');P.linie([[-3,yb],[-5,yb-4],[-7,yb-3]],1,'#3a8a70')}else{P(-5,yb-1,3,3,A.schwanz);P(-6,yb-2,2,3,A.schwanz)}
  P.rumpf([[-4,yb+1],[-2,yb],[1,yb],[3+gr,yb-1]],[[-4,yb+3],[-1,yb+5],[2,yb+4],[3+gr,yb+3]],F,F[0]);
  // Flügel
  if(o.g==='lauf'){if(o.p%4<2){P(-3,yb-4,3,5,F[2]);P(-4,yb-5,2,3,F[1])}else{P(-3,yb+2,4,3,F[2]);P(-4,yb+4,3,1,F[0])}}else{P(-2,yb+1,3,2,F[2]);P(-3,yb+2,4,1,F[0])}
  // Der Kopf bleibt beim Gehen kurz stehen und ruckt dann nach
  const ruck=o.g==='geh'?((q*2)%1<.5?1-(q*2)%1*2:((q*2)%1-.5)*2)*2-1:0,t=pick/4,kx=(sitz?1:3+gr)+ruck+t*2,ky=(sitz?yb-3:yb-4-gr)+t*(-yb+1+gr);
  P.linie([[2+gr,yb+1],[kx,ky+2]],2,A.hals,A.hals);
  P(kx,ky,3,3,A.hahn?A.hals:F[2]);P(kx+3,ky+1+(t>.7?1:0),1+gr,1,'#e8a030');P(kx,ky-1-gr,2+gr,1+gr,'#d8303a');P(kx+2,ky+3-(t>.7?1:0),1,1+gr,'#d8303a');if(sitz)P(kx+1,ky+1,1,1,F[0]);else P(kx+1,ky+1,1,1,K)}

/* ---------- Fertige Bilder ---------- */
const tbMerk=new Map();
function tbBild(art,o){
  const key=art+'|'+o.a+(o.f?1:0)+o.g+(o.p|0)+','+(o.k|0)+','+(o.w|0)+','+(o.m|0)+(o.d?1:0);let b=tbMerk.get(key);if(b)return b;
  if(tbMerk.size>1500)tbMerk.clear();
  const[c,t]=tbLein(),P=tbPinsel(t),A=TB_ART[art];
  if(TB_HENNE[art])tbHuhn(P,TB_HENNE[art],o);else if(o.g==='sitz'||o.g==='putz')tbSitz(P,A,o);else if(o.g==='lieg'||o.g==='schlaf')tbLieg(P,A,o);else if(o.a==='s')tbSeite(P,A,o);else tbVorn(P,A,o,o.a==='h');
  // Umriss
  const D=t.getImageData(0,0,TB_W,TB_H),d=D.data,v=[],da=(x,y)=>x>=0&&y>=0&&x<TB_W&&y<TB_H&&d[(y*TB_W+x)*4+3]>200;
  for(let y=0;y<TB_H;y++)for(let x=0;x<TB_W;x++)if(!da(x,y)&&(da(x-1,y)||da(x+1,y)||da(x,y-1)||da(x,y+1)))v.push((y*TB_W+x)*4);
  const R=lsC2(A&&A.rand||'#1a1020');for(const i of v){d[i]=R[0];d[i+1]=R[1];d[i+2]=R[2];d[i+3]=255}t.putImageData(D,0,0);
  b={c,t,key};if(o.f){const[e,z]=tbLein();z.translate(TB_X*2+1,0);z.scale(-1,1);z.drawImage(c,0,0);b={c:e,t:z,key}}
  tbMerk.set(key,b);return b}
const tbLein=()=>{const c=document.createElement('canvas');c.width=TB_W;c.height=TB_H;return[c,c.getContext('2d',{willReadFrequently:true})]};
const lsC2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
