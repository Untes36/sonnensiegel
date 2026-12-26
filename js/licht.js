// Sunseal · Licht: Tageslicht, lange Schatten, Feuerschein, Lichtstrahlen und Spiegelungen, auf den Karten und im Kampf
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach anime.js, vor start.js).
// Gezeichnet wird auf derselben kleinen Fläche (320 x 240) wie alles andere, darum kostet es wenig.
// Neue Karte: Eintrag in LI_ORT. Neuer Kampfort: Eintrag in LI_KAMPF. Neues leuchtendes Ding: Eintrag in LI_DING.
// Einstellung „Licht": OPT.licht 2 = Sehr schön (nur am PC, die Zugaben stehen in pc.js), 1 = Schön, 0 = Einfach (alles hier aus, das Spiel sieht aus wie vorher).

if(OPT.licht==null)OPT.licht=1;
const lichtAn=()=>OPT.licht!==0;
const LI={stufe:2,avg:16,liste:[],lampen:[],na:0,ab:0,p:null,frei:null};
const liLein=(w,h,lies)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',lies?{willReadFrequently:true}:undefined)]};
const liRgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const liMisch=(a,b,k)=>{a=liRgb(a);b=liRgb(b);return'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')'};

const liHex=c=>c.replace(/rgb\((\d+),(\d+),(\d+)\)/,(m,a,b,d)=>'#'+(1<<24|a<<16|b<<8|+d).toString(16).slice(1));

/* ---------- Licht je Ort ---------- */
// art: 'aussen' = Sonne mit Tageszeit, 'innen' = Schatten nur von den Lampen
// t = Farbton [zur Sonne hin, von ihr weg]; s = Schatten [Länge nach links, Länge nach unten, Stärke, Farbe]
// kante = Lichtkante an Figuren [Farbe, Stärke]; strahl = Lichtstrahlen [Farbe, Stärke, Anzahl]; sonne = Schein in der Ecke [Farbe, Stärke]
// see = Himmel im Wasser [oben, unten]; radius = Lichtkreis um Kael; glas = Buntglaslicht, Kacheln mit Fenstern; fackeln = Wandkachel
const LI_WARM={art:'aussen',t:['#fff4da','#dcd4ee'],s:[.72,.4,.34,'#1c1838'],kante:['255,214,150',.75],strahl:['255,226,160',.3,6],sonne:['255,196,110',.26],see:['255,214,170,.2','90,120,200,.06']};
const LI_ABEND={t:['#ffe2bc','#a498d0'],s:[.85,.42,.42,'#1c1440'],kante:['255,190,110',1],strahl:['255,196,130',.5,9],sonne:['255,160,90',.42],see:['255,150,120,.52','70,60,150,.2']};
const LI_ORT={
  feld:LI_WARM,dorf:LI_WARM,stadt:LI_WARM,burg:LI_WARM,rueck:{...LI_WARM,...LI_ABEND},
  bucht:{...LI_WARM,...LI_ABEND,immerAbend:1},
  wald:{...LI_WARM,t:['#f0f8d4','#a4c2c2'],s:[.5,.36,.26,'#0c2020'],strahl:['236,255,190',.62,8],sonne:['210,240,150',.16],kante:['226,250,170',.65]},
  garten:{...LI_WARM,t:['#f2f4d0','#a4bcc0'],s:[.55,.36,.28,'#102420'],strahl:['246,255,200',.55,7],sonne:['226,240,160',.2],kante:['236,250,180',.7]},
  klamm:{...LI_WARM,t:['#ffecc8','#a8a6cc'],s:[.8,.42,.38,'#1a1634']},
  moor:{...LI_WARM,t:['#f2f8d4','#a8c4bc'],s:[.5,.32,.24,'#0c1c1c'],strahl:['200,255,190',.34,5],sonne:['190,230,140',.12],kante:['200,240,170',.5],see:['150,230,170,.16','40,120,110,.12'],irrlicht:'120,255,190'},
  pass:{...LI_WARM,t:['#ffffff','#b8cef2'],s:[.8,.42,.36,'#28458c'],strahl:['230,242,255',.3,6],sonne:['226,240,255',.24],kante:['240,248,255',.9]},
  kloster:{...LI_WARM,t:['#fffaf0','#b2c4ea'],s:[.78,.42,.34,'#2c4488'],strahl:['255,244,220',.3,6],sonne:['255,232,190',.24],kante:['255,246,226',.85]},
  kessel:{...LI_WARM,t:['#ffffff','#dcd8f6'],s:[.7,.4,.36,'#04041c'],strahl:['150,176,255',.3,5],sonne:['150,176,255',.2],kante:['170,194,255',.7],mond:1},
  grab:{...LI_WARM,t:['#eaf2fc','#aab6da'],s:[.7,.4,.36,'#060a24'],strahl:['170,200,255',.26,5],sonne:['160,190,240',.16],kante:['180,206,255',.7],mond:1},
  dom:{art:'innen',t:['#fff0d8','#b2a4cc'],kante:['255,222,150',.6],strahl:['255,226,160',.34,7],glas:'C',farben:['#e8484a','#ffc84a','#4a86f0','#58c878','#b468e8'],lampen:['A',44,'255,206,110']},
  thron:{art:'innen',t:['#fff0da','#c0b0c8'],kante:['255,222,150',.6],strahl:['255,232,180',.2,5],glas:'4',farben:['#4a7ad0','#ffd040','#d8485a','#ffe89a','#3a5ab0']},
  archiv:{art:'innen',t:['#ffe6c0','#a894a8'],kante:['255,214,140',.55],strahl:['255,220,150',.34,5],radius:[74,'255,196,120',.4]},
  wacht:{art:'innen',t:['#fff0d8','#b4a8b8'],kante:['255,222,170',.55],strahl:['255,236,190',.4,5]},
  turm:{art:'innen',t:['#e6eaff','#aab0e2'],kante:['170,206,255',.7],radius:[80,'150,186,255',.42]},
  kerker:{art:'innen',t:['#b8aec6','#928ab0'],kante:['255,170,90',.7],radius:[78,'210,180,170',.5],fackeln:'K'},
  mine:{art:'innen',t:['#a4969c','#80768e'],kante:['255,180,100',.75],radius:[82,'255,196,130',.55],fackeln:'W'},
  hoehle:{art:'innen',t:['#ffffff','#e6e0f4'],kante:['190,170,255',.45]},
  wurzelgrund:{art:'innen',t:['#eafff0','#a8c8b8'],kante:['150,255,200',.6]},
  glashalle:{art:'innen',t:['#ffffff','#d2c8ee'],kante:['190,160,255',.7]},
  unterstadt:{...LI_WARM,t:['#ffe6c8','#b0a2b8'],s:[.6,.38,.3,'#1c1420'],strahl:['255,214,160',.24,4],sonne:['255,180,110',.16]},
  korn:{art:'innen',t:['#fff0cc','#d0b8a0'],kante:['255,222,140',.7],strahl:['255,232,160',.5,6]},
  kornkeller:{art:'innen',t:['#ffffff','#e0d8dc'],kante:['255,190,110',.5]},
  taverne:{art:'innen',t:['#ffe8c4','#c8a890'],kante:['255,196,110',.7],radius:[84,'255,190,110',.4]},
  gildenhof:{...LI_WARM,t:['#ffeed0','#c8bcd8'],s:[.64,.4,.32,'#1c1628'],sonne:['255,190,110',.24]},
  versteck:{art:'innen',t:['#ffeacc','#b8a8c8'],kante:['255,190,110',.55]},
  schreib:{art:'innen',t:['#d8d8ff','#8c88b8'],kante:['160,180,255',.5]},
  lager:{art:'innen',t:['#d8dcff','#8c90b8'],kante:['160,180,255',.5]}};
const liOrt=k=>LI_ORT[k]||LI_ORT[k.replace(/^(tt|gs)_/,'')]||LI_WARM;
// Leuchtende Dinge: [Radius, Farbe, Mitte x, Mitte y, Stärke]
const LI_FEUER='255,150,60',LI_DING={leuchter:[34,'255,196,100',8,-8,.6],kamin:[58,LI_FEUER,16,8,.8],grablicht:[26,'140,214,255',8,8,.6],laternefuss:[34,'255,200,90',8,9,.7],mondkerze:[30,'190,170,255',8,4,.6],leuchtpilz:[32,'110,255,200',8,6,.6],
  kristall:[32,'160,110,255',8,4,.6],kochkessel:[40,LI_FEUER,8,10,.7],erstewurzel:[70,'150,255,170',32,-14,.6],mondfenster:[84,'190,170,255',48,16,.55],glasaltar:[44,'190,140,255',16,0,.65],sonnenlicht:[34,'255,220,120',8,2,.6],
  kerzenfenster:[46,'255,190,100',16,4,.7],barrikade:[46,LI_FEUER,2,-14,.6],suedtor:[46,LI_FEUER,8,-6,.6],schreibtisch:[34,'255,196,100',20,-2,.5],esse:[60,LI_FEUER,16,4,.85],tvtisch:[36,'255,196,100',16,-2,.55],tvtheke:[60,'255,196,110',62,-8,.45],tvschild:[24,'255,200,100',8,-4,.4],owstein:[22,'255,226,130',8,4,.5],gswerktisch:[40,'255,196,100',24,-4,.6]};
// Liegt flach, hängt an der Wand oder ist zu groß: wirft keinen Schatten
const LI_FLACH=new Set(['slpfeil','gsluke','gsding','gsschloesser','geschild','getuer','helmwand','geketten','gildentafel','g7boden','asche','steinkreis','beet','glastreppe','kellerluke','treppeauf','gitterrost','mauerloch','eisspur','owwurzeln','owplanke','owkutter','gkkahn','kgkahn','schloss','mondfenster','kerzenfenster','sonnenlicht','namenswand','tafel','suedtor','speichertor','wurzeltor','glasgitter','muehle','kamin','laternefuss','kranz','gksteg','nachtlager','tvregal','tvpodest','tvschild','tvtheke','tvleer','barrikade','owbretter']);

/* ---------- Umriss und Lichtkante einer Figur ---------- */
// Jede Haltung wird einmal abgelesen: s = dunkler Umriss (Schatten), c = Bild (Spiegelung), r = helle Kante zum Licht
let liBilder=new Map(),liMenge=0;
function liLesen(c,t,x0,y0,seite,rgb){
  const w=c.width,h=c.height,D=t.getImageData(0,0,w,h),d=D.data;let a=w,b=h,e=-1,f=-1;
  for(let y=0,i=3;y<h;y++)for(let x=0;x<w;x++,i+=4)if(d[i]>150){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;f=y}
  if(e<0)return{leer:1};
  const W1=e-a+1,H1=f-b+1,[s,st]=liLein(W1,H1),S1=st.createImageData(W1,H1),[r,rt]=liLein(W1,H1),R1=rt.createImageData(W1,H1),q=rgb.split(',').map(Number),da=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>150;
  for(let y=0;y<H1;y++)for(let x=0;x<W1;x++){if(!da(x+a,y+b))continue;const n=(y*W1+x)*4;S1.data[n+3]=255;
    let k=!da(x+a+seite,y+b)?1:!da(x+a,y+b-1)?.62:!da(x+a+seite*2,y+b)?.42:0;if(!k)continue;if(y>H1*.86)k*=.4;R1.data[n]=q[0];R1.data[n+1]=q[1];R1.data[n+2]=q[2];R1.data[n+3]=k*190}
  st.putImageData(S1,0,0);rt.putImageData(R1,0,0);const[k,kt]=liLein(W1,H1);kt.drawImage(c,-a,-b);
  liMenge+=W1*H1;return{s,r,c:k,x:a+x0,y:b+y0,w:W1,h:H1}}
// Voll: das am längsten nicht gebrauchte Drittel vergessen, sonst stockt der Kampf beim Neumalen aller Bilder
function liMerken(key,mach){let b=liBilder.get(key);if(b){if(liBilder.size>200){liBilder.delete(key);liBilder.set(key,b)}return b}
  if(liBilder.size>600||liMenge>4.5e6){let n=liBilder.size/3|0;for(const[k,v]of liBilder){if(n--<=0)break;liBilder.delete(k);liMenge-=(v.w||0)*(v.h||0)}}
  liBilder.set(key,b=mach());return b}
function liUmriss(o,s,opt,seite,rgb){
  const key=JSON.stringify({...o,eye:0})+'|'+s+(opt.hd?'k':opt.side?'s':opt.back?'r':'v')+(opt.flip?'f':'')+(opt.shadow?'d':'')+seite+rgb;
  return liMerken(key,()=>{let px=Math.ceil((opt.hd?36:10)*s),ob=Math.ceil((opt.hd?34:14)*s);
    // groß gemalte Bosse ragen weit über das Grundmaß hinaus: Platz auch für Hieb und Zauber lassen, sonst wird die Kante abgeschnitten
    if(opt.hd&&o.mon){let l=0,r=0,h=0;for(const p of hdBuild({...o,eye:'open'})){l=Math.max(l,-p[0]);r=Math.max(r,p[0]+p[2]-24);h=Math.max(h,-p[1])}px=Math.max(px,Math.ceil((Math.max(l,r)+8)*s));ob=Math.max(ob,Math.ceil((h+8)*s))}
    const[c,t]=liLein(Math.ceil((opt.hd?24:16)*s)+px*2,Math.ceil((opt.hd?32:24)*s)+ob+8,true);
    fig({...o,eye:'open'},px,ob,s,{...opt,alpha:null,tint:null,noAura:1,still:1,ctx:t});return liLesen(c,t,-px,-ob,seite,rgb)})}
// Schatten eines Bildes: kx = nach links je Pixel Höhe, ky = nach unten je Pixel Höhe
function liSchatten(b,x,y,kx,ky,a){
  if(b.leer||a<.02)return;const f=b.h>40?40/b.h+.35:1;kx*=Math.min(1,f);ky*=Math.min(1,f);
  g.save();g.globalAlpha=a;g.transform(1,0,kx,-ky,x+b.x-kx*b.h,y+b.y+b.h-1+ky*b.h);liSil(b);g.restore()}

/* ---------- Karte: Lampen, Tageszeit ---------- */
const liSprung=v=>v<=0?0:v>=1?1:v*v*(3-2*v);
function liAbend(p){if(p.mond||p.art!=='aussen')return 0;if(p.immerAbend||S.tt)return 1;return OUTDOOR.has(S.map)?liSprung(((S.clk||0)%DAYN-110)/80):0}
// Fackeln an den Wänden dunkler Gänge
const liFackelOrt=new Map();
function liFackeln(k){
  const p=liOrt(k),rows=MAPS[k].rows;if(!p.fackeln)return[];const alt=liFackelOrt.get(k);if(alt&&alt.rows===rows)return alt.l;
  const l=[],zu=new Set(entsOf(k).map(e=>e.x+','+e.y)),at=(x,y)=>rows[y]&&rows[y][x]||p.fackeln;
  for(let y=1;y<rows.length-1;y++)for(let x=1;x<rows[0].length-1;x++)if(at(x,y)===p.fackeln&&at(x,y+1)!==p.fackeln&&!SOLID.has(at(x,y+1))&&!zu.has(x+','+y)&&!l.some(f=>Math.abs(f[0]-x)+Math.abs(f[1]-y)<6))l.push([x,y]);
  liFackelOrt.set(k,{rows,l});return l}
const liKachelOrt=new Map();
function liKacheln(k,ch){const rows=MAPS[k].rows,a=liKachelOrt.get(k);if(a&&a.rows===rows)return a.l;const l=[];rows.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]===ch)l.push([x,y])});liKachelOrt.set(k,{rows,l});return l}
function liAnfang(list,ox,oy){
  LI.avg=LI.avg*.97+Math.min(FDT,60)*.03;if(LI.avg>27&&LI.stufe>0){LI.stufe--;LI.avg=16}
  const p=LI.p=liOrt(S.map);LI.liste=list;LI.na=Math.min(1,nightA()/.62);LI.ab=liAbend(p);
  const L=LI.lampen=[],da=(x,y,r)=>x>-r&&y>-r&&x<W+r&&y<H+r,plus=(x,y,r,c,a)=>{if(da(x,y,r))L.push([x,y,r,c,a])};
  for(const e of list){if(e.bau||e.player)continue;const X=e.x*T-ox,Y=e.y*T-oy;
    if(e.fire)plus(X+8,Y+7,72+Math.sin(now/140+e.x)*2,LI_FEUER,.95);else if(e.lantern&&e.lit)plus(X+8,Y+4,34,'255,206,110',.7);else if(e.rune&&e.lit)plus(X+8,Y+7,26,'122,240,255',.6);
    else if(e.prop==='gasslaterne'){if(e.an)plus(X+8,Y-10,46,'255,206,110',.75)}else{const d=LI_DING[e.prop];if(d)plus(X+d[2],Y+d[3],d[0],d[1],d[4])}}
  for(const[x,y]of liFackeln(S.map))plus(x*T-ox+8,y*T-oy+8,62+Math.sin(now/120+x*3)*2,LI_FEUER,.85);
  if(p.lampen)for(const[x,y]of liKacheln(S.map,p.lampen[0]))plus(x*T-ox+8,y*T-oy+4,p.lampen[1],p.lampen[2],.5)}
// Woher kommt das Licht für eine Figur mit Fuß bei (x, y)?
function liRichtung(x,y){
  const p=LI.p,sonne=p.art==='aussen',tag=(p.mond?1:1-LI.na*.6)*(1-WE.grau*.8);let best=null,bk=0;
  if(!sonne||LI.na>.4||p.mond)for(const l of LI.lampen){const d=Math.hypot(x-l[0],y-l[1]),k=(1-d/(l[2]*1.25))*l[4];if(d>3&&k>bk){bk=k;best=l}}
  if(best&&bk>.12){let dx=x-best[0],dy=y-best[1];const d=Math.hypot(dx,dy),ln=.55+d/110;dx/=d;dy/=d;if(Math.abs(dy)<.2)dy=dy<0?-.2:.2;return{kx:-dx*ln,ky:dy*ln*.8,a:Math.min(.42,bk*.6),seite:dx>0?-1:1,rgb:best[3],k:Math.min(1,bk*1.3)}}
  if(!sonne)return{kx:0,ky:0,a:0,seite:1,rgb:p.kante[0],k:p.kante[1]*.5};
  const s=p.s,b=LI.ab*(p.immerAbend?0:1),q=LI_ABEND;return{kx:s[0]+(q.s[0]-s[0])*b,ky:s[1],a:s[2]*tag,seite:1,rgb:LI.na>.4&&!p.mond?'170,194,255':b>.5?q.kante[0]:p.kante[0],k:p.kante[1]*tag}}
// Ersatz für fig() auf der Karte: Schatten, Figur, Lichtkante
function figLicht(lk,x,y,s,opt){
  if(!lichtAn()||!LI.p)return fig(lk,x,y,s,opt);
  const al=opt.alpha==null?1:opt.alpha,fy=y+(opt.hd?32:24)*s,r=liRichtung(x+8,fy),b=liUmriss(lk,s,opt,r.seite,r.rgb);if(opt.ich)LI.ich=b;
  liSchatten(b,x,y,r.kx,r.ky,r.a*al);fig(lk,x,y,s,opt);
  if(!b.leer&&!opt.shadow){g.globalAlpha=r.k*al*.8;g.drawImage(b.r,x+b.x,y+b.y);g.globalAlpha=1}}
// Dinge auf der Karte. Ihr Umriss wird zu Beginn eines Bildes einmal abgenommen (liVorab), bevor etwas zu sehen ist.
const LI_KLOTZ={sign:[2,12,14],board:[0,16,16],chest:[2,12,10],lantern:[4,8,16],brazier:[2,12,9],dummy:[4,9,22]};
let liKlotz=null;
function dingLicht(e,sx,sy){
  if(!lichtAn()||!LI.p||sx<-60||sx>W+60||sy<-10||sy>H+60)return;let b;
  if(e.prop){if(LI_FLACH.has(e.prop)||e.flach)return;const key='ding|'+S.map+e.id+e.prop+(e.leer?1:0)+(e.an?1:0)+(e.wer||'');b=liBilder.get(key);if(!b){LI.frei=LI.frei||{key,e:{...e}};return}}
  else{const k=Object.keys(LI_KLOTZ).find(k=>e[k]);if(!k)return;if(!liKlotz){liKlotz=liLein(16,24)[0];const t=liKlotz.getContext('2d');t.fillStyle='#000';t.fillRect(0,0,16,24)}const[x,w,h]=LI_KLOTZ[k];b={s:liKlotz,x,y:16-h,w,h,klotz:1}}
  if(b.leer||b.w>90)return;const r=liRichtung(sx+8,sy+15);
  if(b.klotz){g.save();g.globalAlpha=r.a;g.transform(1,0,r.kx,-r.ky,sx+b.x-r.kx*b.h,sy+15+r.ky*b.h);g.drawImage(b.s,0,0,16,24,0,0,b.w,b.h);g.restore()}else liSchatten(b,sx,sy,r.kx,r.ky,r.a)}
function liVorab(){const f=LI.frei;if(!f)return;LI.frei=null;if(!lichtAn()||mode!=='walk'||!S)return;
  g.clearRect(0,0,W,H);const X=140,Y=130;let b={leer:1};
  try{ortProp(f.e,X,Y);const[c,t]=liLein(W,H,true);t.drawImage(cv,0,0,cv.width,cv.height,0,0,W,H);b=liLesen(c,t,-X,-Y,1,'255,214,150')}catch(e){}
  g.globalAlpha=1;liMerken(f.key,()=>b)}

/* ---------- Karte: feste Schatten und Spiegelbilder ---------- */
// Felsen, Boote und Netze sind im Kartenbild schon eingemalt. Beim Malen wird mitgeschrieben, wo sie stehen.
let liMit=null;
{const wrap=(alt,h,o={})=>(R,x,y,...r)=>{if(liMit)liMit.push({x,y,h,o,m:(Q,a,b)=>alt(Q,a,b,...r)});return alt(R,x,y,...r)};
  lsStein=wrap(lsStein,14);lsNetz=wrap(lsNetz,15);lsBoot=wrap(lsBoot,14,{boot:1});lsZacke=wrap(lsZacke,15);
  const alt=lsMalen;lsMalen=function(key,rows,rand){liMit=[];try{const L=alt(key,rows,rand);const zu=new Set();L.ding=liMit.filter(d=>{const k=d.x+','+d.y;if(zu.has(k))return false;zu.add(k);return true});return L}finally{liMit=null}}}
function liKarte(L,key){
  if(L.li&&L.li.key===key&&L.li.anz===gebaeude(key))return L.li;
  const p=liOrt(key),I=L.li={key,anz:gebaeude(key)},ding=[];
  // Umriss und Bild je Ding, die gemalten Bodenschatten bleiben weg
  for(const d of L.ding||[]){const[c,t]=liLein(36,48),[s,z]=liLein(36,48);z.fillStyle='#000';d.m((x,y,w,h,q)=>{if(q[0]!=='#')return;t.fillStyle=q;t.fillRect(x,y,w,h);z.fillRect(x,y,w,h)},8,28);ding.push({c,s,x:d.x-8,y:d.y-28,f:28+d.h,boot:d.o.boot})}
  ding.push(...naturDinge(L));
  for(const b of I.anz){const w=b.c.width,h=b.c.height,[s,z]=liLein(w,h);z.drawImage(b.c,0,0);z.globalCompositeOperation='source-in';z.fillStyle='#000';z.fillRect(0,0,w,h);ding.push({c:b.c,s,x:b.x0,y:b.y0,f:h-2,bau:1})}
  if(p.s){const[c,t]=liLein(L.w,L.h);t.imageSmoothingEnabled=false;
    for(const d of ding){const f=d.f>40?Math.max(.45,40/d.f):1,kx=p.s[0]*f,ky=p.s[1]*f,F=d.y+d.f;t.setTransform(1,0,kx,-ky,d.x-kx*d.f,F+ky*d.f);t.drawImage(d.s,0,0,d.s.width,d.f,0,0,d.s.width,d.f)}
    t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='destination-out';for(const d of ding)if(!d.bau)t.drawImage(d.s,d.x,d.y);
    t.globalCompositeOperation='source-in';t.fillStyle=p.s[3];t.fillRect(0,0,L.w,L.h);I.schatten=c}
  if(L.nass.size){const nass=(x,y)=>L.nass.has((y>>4)*L.mw+(x>>4)),[c,t]=liLein(L.w,L.h);let da=0;
    for(const d of ding){const F=d.y+d.f,m=d.x+d.s.width/2;if(!nass(m,F+4)&&!nass(m,F+18)&&!nass(m,F+30))continue;da=1;t.save();t.translate(0,F*2);t.scale(1,-1);t.drawImage(d.c,0,0,d.c.width,d.f,d.x,F-d.f+(d.boot?0:1),d.c.width,d.f);t.restore()}
    if(da)I.spiegel=c;
    // Glitzerpunkte nur mitten im Wasser
    I.glitz=[];const ch=(x,y)=>MAPS[key].rows[y]&&MAPS[key].rows[y][x],w=(x,y)=>'w~ë'.includes(ch(x,y)||'-');
    for(const i of L.nass){const x=i%L.mw,y=i/L.mw|0;if(!w(x,y)||ch(x,y+1)==='b'||ch(x,y+1)==='p')continue;for(let k=0;k<3;k++){const a=lsRnd(i,k,971),X=x*16+(a*16|0),Y=y*16+(lsRnd(i,k,972)*16|0);if(x>0&&!w(x-1,y)&&(X&15)<5||x<L.mw-1&&!w(x+1,y)&&(X&15)>8||!w(x,y-1)&&(Y&15)<7||y<L.mh-1&&!w(x,y+1)&&(Y&15)>9)continue;I.glitz.push([X,Y,1+(lsRnd(i,k,973)*4|0),lsRnd(i,k,974)*6.28])}}}
  if(p.glas)I.glas=liBuntglas(L,key,p);
  return I}
// Buntes Fensterlicht auf dem Boden der Kathedrale und des Schlosses
function liBuntglas(L,key,p){
  const rows=MAPS[key].rows,[c,t]=liLein(L.w,L.h),F=p.farben;let n=0;
  for(let y=0;y<rows.length-3;y++)for(let x=1;x<rows[0].length-1;x++){if(rows[y][x]!==p.glas||rows[y+1][x]===p.glas||SOLID.has(rows[y+1][x])||p.glas==='C'&&x%4!==2)continue;n++;
    const X=x*16+3,Y=y*16+18;for(let j=0;j<46;j++){const a=.62*(1-j/46)*Math.min(1,j/6);for(let i=0;i<11;i++){if(i===5||j%9===8)continue;t.fillStyle=F[(Math.floor(j/9)*2+(i>5?1:0)+x)%F.length];t.globalAlpha=a;t.fillRect(X+i-Math.round(j*.55),Y+j,1,1)}}}
  return n?c:null}
// Zwischen Wasser und Ufer (Aufruf in landZeichnen): Himmel und Spiegelbilder
function lichtWasser(ox,oy,L){
  if(!lichtAn()||mode!=='walk'||!L.nass.size)return;const p=liOrt(S.map),I=liKarte(L,S.map);if(!p.see)return;
  const na=Math.min(1,nightA()/.62),ab=p.mond?0:p.immerAbend?1:liAbend(p),G=g.createLinearGradient(0,0,0,H),q=ab>.5?LI_ABEND.see:p.see;
  G.addColorStop(0,`rgba(${q[0]})`);G.addColorStop(1,`rgba(${q[1]})`);g.globalAlpha=(1-na*.75)*(ab>.5?.35+.65*ab:1)*(1-WE.grau*.8);g.fillStyle=G;g.fillRect(0,0,W,H);g.globalAlpha=1;
  if(LI.stufe<1)return;
  const rk=licht2()?PC.k:1,st=rk>1?1:2,welle=y=>Math.round((Math.sin(y*.45+now/520)*1.1+Math.sin(y*.19-now/760)*.9)*rk)/rk;
  if(I.spiegel){const sx=Math.max(0,ox),sw=Math.min(W,L.w-sx);g.globalAlpha=.46;for(let y=Math.max(0,-oy);y<H&&y+oy<L.h;y+=st)g.drawImage(I.spiegel,sx,y+oy,sw,st,sx-ox+welle(y+oy),y,sw,st)}
  // Figuren und Schiffe am Ufer
  const nass=(x,y)=>L.nass.has(y*L.mw+x);g.globalAlpha=.42;
  for(const e of LI.liste){let b,x,y;if(e.bau||e.item||e.spot||e.fire)continue;
    if(e.player){if(!nass(S.x,S.y+1)&&!nass(S.x,S.y))continue;x=Math.floor(P.px+.001)-ox;y=Math.floor(P.py+.001)-oy-8;b=LI.ich}
    else{const X=Math.round(e.x),Y=Math.round(e.y);if(!nass(X,Y+1)&&!nass(X,Y))continue;x=Math.round(e.x*T-ox+(e.wx||0));y=Math.round(e.y*T-oy+(e.wy||0));if(e.prop==='owkutter'){b=liBilder.get('ding|'+S.map+e.id+e.prop+'00');if(!b)LI.frei=LI.frei||{key:'ding|'+S.map+e.id+e.prop+'00',e:{...e}}}else if(e.look||e.lk){const lk=e.lk||LK[e.look];if(!lk||lk.mon)continue;y-=8;b=liUmriss({...lk,fr:0},1,{},1,liOrt(S.map).kante[0])}}
    if(!b||b.leer||x<-60||x>W+60)continue;const F=y+b.y+b.h-1;for(let j=0;j<b.h;j++)g.drawImage(b.c,0,b.h-1-j,b.w,1,x+b.x+welle(F+j+oy),F+j,b.w,1)}
  g.globalAlpha=1}
// Nach dem Ufer: Glitzern und die festen Schatten
function lichtBoden(ox,oy,L){
  if(!lichtAn()||mode!=='walk')return;const p=liOrt(S.map),I=liKarte(L,S.map),na=Math.min(1,nightA()/.62);
  const sx=Math.max(0,ox),sy=Math.max(0,oy),sw=Math.min(W,L.w-sx),sh=Math.min(H,L.h-sy);
  if(I.glitz&&LI.stufe>0&&WE.grau<.5){const warm=liAbend(p)>.5&&na<.5;g.fillStyle=p.irrlicht?'#c8ffdc':warm?'#ffe0a8':na>.4||p.mond?'#c4d6ff':'#ffffff';
    for(const[x,y,w,f]of I.glitz){const X=x-ox,Y=y-oy;if(X<-4||Y<0||X>W||Y>H)continue;const k=Math.sin(now/620+f);if(k<.35)continue;g.globalAlpha=(k-.35)*1.2;g.fillRect(X-(w>>1),Y,w,1)}g.globalAlpha=1}
  if(I.schatten){g.globalAlpha=p.s[2]*(p.mond?1:1-na*.6)*(1-WE.grau*.75);if(licht2())liWeichKarte(I,L,sx,sy,sw,sh,sx-ox,sy-oy);else g.drawImage(I.schatten,sx,sy,sw,sh,sx-ox,sy-oy,sw,sh);g.globalAlpha=1}
  for(const[x,y]of liFackeln(S.map)){const X=x*T-ox,Y=y*T-oy;if(X<-16||Y<-16||X>W||Y>H)continue;const u=Math.floor(now/110+x)%3,R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(X+a,Y+b,w,h)};R(6,8,4,7,'#1a1020');R(7,9,2,5,'#8a5a30');R(5,7,6,2,'#5a5a66');R(6,3-(u>1?1:0),4,5,'#ff8a2a');R(7,2-u%2,2,5,'#ffd860');R(7,5,2,2,'#fff6c8')}}

/* ---------- Schein und Strahlen ---------- */
const liScheine=new Map();
function liSchein(rgb){let c=liScheine.get(rgb);if(c)return c;let t;[c,t]=liLein(64,64);const G=t.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,`rgba(${rgb},1)`);G.addColorStop(.28,`rgba(${rgb},.55)`);G.addColorStop(.6,`rgba(${rgb},.17)`);G.addColorStop(1,`rgba(${rgb},0)`);t.fillStyle=G;t.fillRect(0,0,64,64);liScheine.set(rgb,c);return c}
const liLeuchte=(z,x,y,r,rgb,a,ry=r)=>{z.globalAlpha=Math.min(1,a);z.drawImage(liSchein(rgb),x-r,y-ry,r*2,ry*2)};
// Fächer aus Lichtstrahlen, zwei Bilder, die sich langsam ablösen
const liFaecher=new Map();
function liStrahlen(key,x0,y0,rgb,n,von,bis,weit){
  let l=liFaecher.get(key);if(l)return l;if(liFaecher.size>8)liFaecher.clear();
  const R=pcRand(),M=W/2+R;l=[0,1].map(q=>{const[c,t]=liLein(M,H/2),D=t.createImageData(M,H/2),d=D.data,f=rgb.split(',').map(Number),B=[];
    for(let i=0;i<n;i++)B.push([von+(bis-von)*(i+.2+lsRnd(i,q,981)*.6)/n,.012+lsRnd(i,q,982)*.03,.45+lsRnd(i,q,983)*.55]);
    for(let y=0;y<H/2;y++)for(let x=0;x<M;x++){const X=x*2-R-x0,Y=y*2-y0,w=Math.atan2(Y,X),r=Math.hypot(X,Y);if(r>weit)continue;let v=0;for(const[m,b,s]of B){let u=Math.abs(w-m);if(u>Math.PI)u=2*Math.PI-u;u/=b;if(u<1)v+=(1-u*u)*s}
      const i=(y*M+x)*4;d[i]=f[0];d[i+1]=f[1];d[i+2]=f[2];d[i+3]=Math.min(1,v)*(1-r/weit)*255}
    t.putImageData(D,0,0);return c});
  liFaecher.set(key,l);return l}
function liStrahlenMalen(l,a){const k=.5+.5*Math.sin(now/3400);g.imageSmoothingEnabled=true;g.globalAlpha=a*(.35+.65*k);const R=pcRand();g.drawImage(l[0],-R,0,W+R*2,H);g.globalAlpha=a*(1-.65*k);g.drawImage(l[1],-R,0,W+R*2,H);g.imageSmoothingEnabled=false}

/* ---------- Karte: Licht über allem (nach der Nacht, vor den Zielpfeilen) ---------- */
const[liTon,liTonX]=liLein(80,60);
function lichtDrueber(ox,oy){
  if(!lichtAn()||!LI.p)return;const p=LI.p,na=LI.na,ab=p.immerAbend?1:LI.ab,aussen=p.art==='aussen',grau=aussen?WE.grau:0,tag=(p.mond?1:1-na)*(1-grau*.92),z=liTonX,px=P.px-ox+8,py=P.py-oy+4;
  // 1. Farbton, um Lampen herum bleibt es hell
  g.save();{const L=landBild(S.map);g.beginPath();g.rect(Math.min(0,-ox),-oy,Math.max(W,L.w),L.h);g.clip()}
  const u=ab>0&&!p.immerAbend?ab:0,nk=p.mond?0:na*.72,F=i=>{let c=p.t[i];if(u)c=liHex(liMisch(c,LI_ABEND.t[i],u));if(grau)c=liHex(liMisch(c,'#c2cad8',grau*.8));return liMisch(c,'#ffffff',nk)};
  z.globalCompositeOperation='source-over';z.globalAlpha=1;const G=z.createLinearGradient(aussen?80:40,0,aussen?0:40,60);G.addColorStop(0,F(0));G.addColorStop(1,F(1));z.fillStyle=G;z.fillRect(0,0,80,60);z.globalCompositeOperation='lighter';
  if(p.radius)liLeuchte(z,px/4,py/4,p.radius[0]/4,p.radius[1],p.radius[2]);
  for(const[x,y,r,c,a]of LI.lampen)liLeuchte(z,x/4,y/4,r/3.4,c,a*.7);
  g.imageSmoothingEnabled=true;g.globalCompositeOperation='multiply';g.drawImage(liTon,0,0,W,H);g.imageSmoothingEnabled=false;
  // 2. Fenster am Abend, bevor die Nacht sie selbst anzündet
  const fe=Math.max(aussen&&!p.mond?liSprung((ab-.35)/.5):0,na);
  if(fe>0&&!HS_ORTE.has(S.map))for(const b of gebaeude(S.map)){if(!b.licht.length||!gbBewohnt(b.key)||b.x0-ox>W||b.x0+b.c.width<ox||b.y0-oy>H||b.y0+b.c.height<oy)continue;
    for(const[x,y,w,h]of b.licht){if(b.id==='haus'&&lsRnd(x,y,321)<.35)continue;const X=x-ox,Y=y-oy;if(LI.liste.some(e=>!e.bau&&(e.player?P.py:e.y*T)>b.y&&Math.abs((e.player?P.px:e.x*T)+8-x-w/2)<11&&(e.player?P.py:e.y*T)-12<y+h&&(e.player?P.py:e.y*T)+14>y))continue;
      if(na<.1){g.globalCompositeOperation='source-over';g.globalAlpha=fe*.85;g.fillStyle='#ffc058';g.fillRect(X,Y,w,h);g.fillStyle='#ffe8a8';g.fillRect(X,Y,w,1);if(b.id==='haus'){g.fillStyle='#6a4020';g.fillRect(X+(w>>1)-1,Y,1,h)}}
      g.globalCompositeOperation='lighter';liLeuchte(g,X+w/2,Y+h/2,14,'255,176,80',fe*.34)}}
  // 3. Schein
  g.globalCompositeOperation='lighter';
  if(p.sonne&&tag>.05){const q=u>.5?LI_ABEND.sonne:p.sonne;liLeuchte(g,W+6,-10,200,q[0],q[1]*tag)}
  for(const[x,y,r,c,a]of LI.lampen)liLeuchte(g,x,y,r*.8,c,a*(aussen&&na<.3&&ab<.5?.18:.4));
  if(p.irrlicht)for(const i of landBild(S.map).nass){if(i%5)continue;const L=landBild(S.map),x=(i%L.mw)*16+8-ox,y=(i/L.mw|0)*16+8-oy;if(x>-30&&y>-30&&x<W+30&&y<H+30)liLeuchte(g,x,y,26,p.irrlicht,.14+.1*Math.sin(now/900+i))}
  {const I=landBild(S.map).li;if(I&&I.glas){g.globalCompositeOperation='source-over';g.globalAlpha=.6+.1*Math.sin(now/2600);g.drawImage(I.glas,-ox,-oy);g.globalCompositeOperation='lighter'}}
  // 4. Strahlen
  if(p.strahl&&LI.stufe>1&&tag>.05){const q=u>.5?LI_ABEND.strahl:p.strahl;liStrahlenMalen(liStrahlen('k'+q.join(),W+46,-52,q[0],q[2],Math.PI*.58,Math.PI*.98,370),q[1]*tag)}
  // 5. Staub im Licht
  if(LI.stufe>1&&wxOn()&&tag>.3){g.fillStyle=`rgb(${p.kante[0]})`;for(let i=0;i<12;i++){const k=(now/12000+i*.137)%1;g.globalAlpha=.5*tag*Math.sin(k*Math.PI);g.fillRect(((i*67+Math.sin(now/2100+i*2)*14-k*24-ox*.5)%W+W)%W|0,((i*41+k*46-oy*.5)%H+H)%H|0,1,1)}}
  if(licht2())karteSchoen(ox,oy,p,na,tag,aussen);
  g.restore()}
/* ---------- Kampf ---------- */
// t = Farbton [Himmel, Horizont, Boden hinten, Boden vorn]; q = Lichtquellen [x, y]; s = Schatten [Stärke, Farbe]; k = Lichtkante [Farbe, Stärke]
// schein = [x, y, Radius, Farbe, Stärke]; strahl = [Farbe, Stärke, Anzahl, von, bis] vom ersten Licht aus
const LK_TAG={t:['#fff0dc','#fff0d0','#fff4d8','#d0c4e2'],q:[[58,-36]],s:[.34,'#1c1838'],k:['255,226,160',.8],schein:[[40,-10,190,'255,204,120',.3]],strahl:['255,232,170',.36,8,.1,1.45]};
const LI_KAMPF={feld:LK_TAG,dorfneu:LK_TAG,burg:LK_TAG,stadt:LK_TAG,klamm:{...LK_TAG,t:['#ffeccc','#ffe8c8','#f8e6c8','#b4aacc'],q:[[166,14]],schein:[[166,6,120,'255,226,160',.3]],strahl:['255,236,190',.34,8,.3,2.84]},
  dorf:{t:['#ffd8c8','#ffc8a0','#ffd0a8','#a898c8'],q:[[160,64]],s:[.42,'#140c28'],k:['255,170,100',.95],schein:[[160,70,170,'255,130,70',.34]]},
  dorfleer:{t:['#c8c4e0','#c8bcd8','#c8bcd0','#9088b4'],q:[[160,56]],s:[.4,'#100c24'],k:['190,180,230',.7],schein:[[160,66,150,'150,130,200',.2]]},
  bucht:{t:['#9080c2','#ffb67c','#ffd0a4','#c098b0'],q:[[152,50]],s:[.46,'#281240'],k:['255,204,130',1],schein:[[152,50,52,'255,196,120',.42],[152,50,180,'255,140,80',.24],[152,112,120,'255,160,90',.24,38]],strahl:['255,206,140',.26,12,-3.1,3.1],sonne:1},
  wald:{t:['#e8f4c4','#d8ecc0','#d4e4b8','#86a8a8'],q:[[214,-40]],s:[.34,'#08201c'],k:['220,250,170',.85],schein:[[214,-6,170,'200,240,140',.3]],strahl:['230,255,180',.6,9,1.2,2.7]},
  garten:{t:['#f4f4d4','#f0f0cc','#eef0c8','#a4b8b4'],q:[[236,-40]],s:[.32,'#10241c'],k:['236,250,180',.8],schein:[[230,-6,170,'230,240,150',.28]],strahl:['240,255,190',.5,8,1.3,2.8]},
  pass:{t:['#f4faff','#fff8f0','#f4f8ff','#a4bcea'],q:[[262,-34]],s:[.34,'#28458c'],k:['240,248,255',.95],schein:[[250,4,170,'235,244,255',.34]],strahl:['236,246,255',.36,8,1.3,3]},
  kloster:{t:['#fff8ec','#fff4e0','#fbf6f4','#acbce6'],q:[[262,-34]],s:[.32,'#2c4488'],k:['255,244,220',.9],schein:[[250,0,170,'255,234,190',.34]],strahl:['255,242,210',.36,8,1.3,3]},
  moor:{t:['#dcecbc','#d0e8b8','#c8dcb0','#7c9a94'],q:[[160,66]],s:[.34,'#081a18'],k:['170,255,190',.75],schein:[[160,72,130,'130,240,160',.24]]},
  grab:{t:['#e4ecff','#ccd8f4','#c4d0ec','#7c8abc'],q:[[160,24]],s:[.42,'#040820'],k:['196,216,255',.95],schein:[[160,24,120,'170,200,255',.4]],strahl:['180,206,255',.3,9,.2,2.94]},
  kessel:{t:['#e8e4ff','#d4ccf0','#ccc4e8','#8a80b8'],q:[[150,20]],s:[.44,'#06041c'],k:['214,214,255',.95],schein:[[150,20,120,'210,200,255',.4]],strahl:['200,200,255',.3,9,.2,2.94]},
  dom:{t:['#fff2dc','#ffeacc','#fff0dc','#b4a4c8'],q:[[160,34]],s:[.36,'#24143a'],k:['255,222,140',.95],schein:[[160,34,110,'255,206,100',.42],[66,66,36,'255,180,90',.4],[266,66,36,'255,180,90',.4]],strahl:['255,226,150',.44,12,.1,3.04]},
  thron:{t:['#fff2e0','#ffecd4','#fff0e0','#b8a6c4'],q:[[50,28],[270,28]],s:[.32,'#2a142c'],k:['255,230,170',.85],schein:[[50,86,46,'255,160,70',.4],[276,86,46,'255,160,70',.4],[160,40,90,'255,214,120',.26]]},
  archiv:{t:['#ffe8c8','#ffe0b8','#ffe6c4','#9c88a8'],q:[[36,84],[306,84]],s:[.4,'#1c1024'],k:['255,204,120',.9],schein:[[36,84,64,'255,180,90',.5],[306,84,64,'255,180,90',.5],[160,40,60,'255,190,110',.3]]},
  turm:{t:['#d8dcff','#ccd0ff','#c8ccf8','#8484c0'],q:[[160,40]],s:[.38,'#080824'],k:['180,214,255',.95],schein:[[160,132,110,'120,160,255',.26,40],[24,92,38,'150,214,255',.4],[298,92,38,'150,214,255',.4]]},
  kerker:{t:['#c8b8c4','#b8a8bc','#b0a0b8','#746a94'],q:[[98,34],[222,34]],s:[.46,'#0a0614'],k:['255,170,90',.95],schein:[[98,34,76,LI_FEUER,.5],[222,34,76,LI_FEUER,.5]]},
  mine:{t:['#d4bcac','#c8b0a4','#c0a8a0','#786a88'],q:[[106,32],[218,32]],s:[.46,'#0c0610'],k:['255,190,110',.95],schein:[[106,32,76,'255,176,80',.5],[218,32,76,'255,176,80',.5]]},
  wacht:{t:['#fff2dc','#ffecd0','#fff0d8','#ac9cb0'],q:[[160,40]],s:[.36,'#1c1020'],k:['255,234,180',.85],schein:[[70,44,50,'255,240,200',.3],[160,40,60,'255,240,200',.34],[250,44,50,'255,240,200',.3]]},
  wurzelgrund:{t:['#e4ffe8','#d0f4dc','#c8ecd0','#84a89c'],q:[[160,30]],s:[.38,'#061a14'],k:['170,255,200',.85],schein:[[100,36,46,'255,190,90',.4],[160,26,46,'255,190,90',.4],[224,38,46,'255,190,90',.4],[40,104,60,'90,240,200',.26,26],[284,104,60,'90,240,200',.26,26]]},
  glashalle:{t:['#e4d8ff','#d8c8ff','#ccbcf4','#8474b8'],q:[[160,40]],s:[.42,'#080418'],k:['214,190,255',.95],schein:[[160,40,90,'190,150,255',.42]],strahl:['200,170,255',.32,10,.2,2.94]},
  urhoehle:{t:['#e4dcff','#d8d0f4','#d0c8ec','#8078ac'],q:[[160,10]],s:[.4,'#080616'],k:['220,206,255',.85],schein:[[160,0,130,'230,220,255',.28],[30,84,56,'150,100,255',.3],[292,84,56,'150,100,255',.3]],strahl:['236,230,255',.4,5,1.1,2.04]},
  unterstadt:{...LK_TAG,t:['#ffe6cc','#ffdcb8','#ffe0c0','#ac98b0']},
  korn:{...LK_TAG,t:['#fff0cc','#ffe8bc','#ffe8bc','#bca49c'],strahl:['255,236,170',.5,8,.1,1.45]},
  kornkeller:{t:['#e8d4c4','#dcc4b4','#d4bcb0','#8c7890'],q:[[160,30]],s:[.4,'#0c0610'],k:['255,200,120',.85],schein:[[160,40,110,'255,180,90',.26]]}};
const LK_NACHT={t:['#e8ecff','#dce0ff','#d8dcff','#a8a8dc'],s:[.4,'#04061c'],k:['176,200,255',.85]};
const liKampfTon=new Map();
function liKampf(ort){const p=LI_KAMPF[ort]||LK_TAG;if(!B.night||['kessel','grab','moor'].includes(ort))return p;return LI_NACHTKAMPF[ort]||(LI_NACHTKAMPF[ort]={...p,...LK_NACHT,q:p.q,schein:[[160,-10,190,'130,160,255',.2]],strahl:null,sonne:0})}
const LI_NACHTKAMPF={};
// Hinter den Figuren: Farbton, Sonne, Schein
function kampfLichtHinten(ort){
  LI.avg=LI.avg*.97+Math.min(FDT,60)*.03;if(LI.avg>27&&LI.stufe>0){LI.stufe--;LI.avg=16}
  if(!lichtAn())return LI.kampf=null;const p=LI.kampf=liKampf(ort),key=ort+(B.night?'*':'');let c=liKampfTon.get(key);
  if(!c){let t;[c,t]=liLein(4,180);const G=t.createLinearGradient(0,0,0,180);[0,.3,.48,1].forEach((k,i)=>G.addColorStop(k,p.t[i]));t.fillStyle=G;t.fillRect(0,0,4,180);if(liKampfTon.size>12)liKampfTon.clear();liKampfTon.set(key,c)}
  g.save();const R=pcRand();g.globalCompositeOperation='multiply';g.drawImage(c,-R,0,W+R*2,180);g.globalCompositeOperation='source-over';
  const gr=weKampf(ort)?WE.grau:0;if(p.sonne&&gr<.5)liAbendsonne(p);
  const d=(1-(B.dimV||0)*.8)*(1-gr*.85);g.globalCompositeOperation='lighter';
  p.schein.forEach(([x,y,r,f,a,ry],i)=>liLeuchte(g,x,y,r,f,a*d*(r<80?.9+.1*Math.sin(now/170+i*2):1),ry||r));
  if(p.strahl&&LI.stufe>1){const q=p.strahl;liStrahlenMalen(liStrahlen('b'+key,p.q[0][0],p.q[0][1],q[0],q[2],q[3],q[4],230),q[1]*d)}
  g.restore()}
// Möwenbucht: Sonne am Horizont, Lichtstraße und Schiff im Wasser
function liAbendsonne(p){
  const[x,y]=p.q[0];for(let j=-9;j<7;j++){const w=Math.round(Math.sqrt(Math.max(0,81-j*j)));g.fillStyle='#ffe09a';g.fillRect(x-w,y+j,w*2+1,1);if(Math.abs(j)<7){const v=Math.round(Math.sqrt(49-j*j));g.fillStyle='#fff6d0';g.fillRect(x-v,y+j,v*2+1,1)}}
  if(LI.stufe>0)for(let j=0;j<11;j++){g.globalAlpha=.5-j*.035;const o=Math.round(Math.sin(j*1.3+now/500)*1.2),k=PC.k;g.drawImage(cv,(178+pcRand())*k,(72-Math.round(j*2.2))*k,40*k,k,178+o,75+j,40,1)}
  for(let j=58;j<85;j++){const b=4+(j-57)*.55;for(let i=0;i<7;i++){const f=Math.sin(now/480+i*2.1+j*1.7);if(f<-.2)continue;const w=1+(lsRnd(i,j,991)*5|0);g.globalAlpha=.45+.5*f*.8;g.fillStyle=lsRnd(i,j,992)>.5?'#fff0be':'#ffbe78';g.fillRect(Math.round(x+(lsRnd(i,j,993)-.5)*2.6*b)-(w>>1),j,w,1)}}
  g.globalAlpha=1}
// Ersatz für drawActor im Kampf: Schatten weg vom Licht, Figur, Lichtkante
function actorLicht(lk,x,y,s,opt,rot,boden){
  const p=LI.kampf;if(!p||rot)return drawActor(lk,x,y,s,opt,rot);
  x=Math.round(x);y=Math.round(y);const mx=x+12*s,fy=boden==null?y+32*s:boden,q=p.q.reduce((a,b)=>Math.abs(b[0]-mx)<Math.abs(a[0]-mx)?b:a),seite=q[0]<mx?-1:1,b=liUmriss(lk,s,opt,seite,p.k[0]),al=opt.alpha==null?1:opt.alpha;
  if(!b.leer){const f=Math.min(1,56/b.h),kx=-Math.max(-1,Math.min(1,(mx-q[0])/150))*.8*f,ky=.4*f,hoch=Math.max(0,fy-(y+32*s));// wer springt, dessen Schatten bleibt am Boden
    g.save();g.beginPath();g.rect(-60,0,W+120,180);g.clip();g.globalAlpha=p.s[0]*al*Math.max(.35,1-hoch/60)*(weKampf(kgOrt())?1-WE.grau*.6:1);const F=Math.min(fy,y+b.y+b.h+hoch)-1;g.transform(1,0,kx,-ky,x+b.x-kx*b.h,F+ky*b.h);liSil(b);g.restore()}
  drawActor(lk,x,y,s,opt,rot);
  if(!b.leer&&!opt.tint&&!opt.shadow){g.globalAlpha=p.k[1]*al*.72;g.drawImage(b.r,x+b.x,y+b.y);g.globalAlpha=1}}
// Vor den Figuren: ein Hauch vom Farbton, damit sie zum Ort gehören
function kampfLichtVorn(ort){const p=LI.kampf;if(!p)return;const c=liKampfTon.get(ort+(B.night?'*':''));if(!c)return;g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.3;{const R=pcRand();g.drawImage(c,-R,0,W+R*2,180)}if(licht2())kampfSchoen(p);g.restore()}

Object.assign(I18N_D,{'Schön':'Beautiful','Einfach':'Simple'});
