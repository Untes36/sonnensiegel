// Sunseal · Aurenhall: Prachtstraße, Sonnenbrunnen, Linden, Bänke, Laternen, Tauben und Spaziergänger; dazu die Marktstände aller Orte
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gildenschluss.js, vor monsterbuch.js).
// Nichts hiervon verstellt eine Aufgabe: Steht auf einem Feld schon eine Figur der Geschichte, bleibt das Ding weg.

/* ---------- Boden: heller Straßenbelag, Sonnenmosaik, runde Beete ---------- */
{const p=['#c9b48c','#d2be98','#dac8a4','#c4ae86'].map(lsC),f=lsC('#a8946e'),l=lsC('#e6d8b8');
 lsArt('pracht',1,(x,y)=>{const j=Math.floor(y/8),xx=x+(j&1)*6,i=Math.floor(xx/12),fy=y-j*8,fx=xx-i*12;if(fy===7||fx===11)return f;if(fy===0||fx===0)return lsRnd(i,j,781)>.45?l:p[2];return p[lsRnd(i,j,782)*4|0]},{ruhig:1})}
const SP_BEET=[];
function stadtBoden(t,L,R){
  // Mosaik rund um den Brunnen: Ring aus dunklem Stein, darin Sonnenstrahlen. Nur auf Pflaster und Straße
  const cx=216,cy=176,r0=62,q=t.getImageData(cx-r0-2,cy-r0-2,r0*2+4,r0*2+4),P=new Uint32Array(q.data.buffer),n=r0*2+4,N=[LS_NR.stein,LS_NR.pracht,LS_NR.wasser];
  const go=lsC('#d8a848'),gh=lsC('#ecc873'),ro=lsC('#a8604a'),du=lsC('#6e6878'),he=lsC('#e4dccb'),mi=lsC('#cfc4ae');
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=cx-r0-2+x,Y=cy-r0-2+y,dx=X+.5-cx,dy=Y+.5-cy,d=Math.hypot(dx,dy);if(d>r0||!N.includes(L.B[(Y>>4)*L.mw+(X>>4)]))continue;
    // Das Becken selbst (drei mal zwei Felder mit Rand) bleibt frei
    if(Math.abs(dx)<30&&Math.abs(dy)<22)continue;
    const a=(Math.atan2(dy,dx)/Math.PI*8+32)%1,s=Math.abs(a-.5)*2,k=(d-30)/22;let c;
    if(d>60.5||d<58.5&&d>57.4)c=du;else if(d>58.4)c=(Math.floor(Math.atan2(dy,dx)*22)&1)?go:ro;else if(d>53)c=he;else c=s<1-k?(s<.45-k*.45?gh:go):mi;
    c=lsHell(c,.95+.1*lsRnd(X>>1,Y>>1,783));if((X+Y*3)%11===0||lsRnd(X,Y,784)<.035)c=lsHell(c,.88);P[y*n+x]=c}
  t.putImageData(q,cx-r0-2,cy-r0-2);
  // Beete: gemauerter Ring, Erde, niedriges Grün. Blumen und Halme wiegen sich darin
  const rows=MAPS.stadt.rows;
  for(let y=0;y<rows.length;y++)for(let x=0;x<rows[0].length;x++){if(rows[y][x]!=='F')continue;const X=x*16+8,Y=y*16+9;
    for(let j=-8;j<=8;j++)for(let i=-10;i<=10;i++){const d=(i*i)/92+(j*j)/50;if(d>1.12)continue;const a=lsRnd(X+i,Y+j,785);
      R(X+i,Y+j,1,1,d>1?'#6e6878':d>.74?(j>3?'#a49e92':(i+j)%5===0?'#c0b8a8':'#e2dbcb'):d>.62?'#4a3524':a<.25?'#2a5a28':a<.7?'#3a7434':'#4f9040')}
    for(let k=0;k<7;k++){const i=(k%4)*4-6+(k>3?2:0),b=Y+(k>3?5:1),e={z:k%3===2?nhNr('gras',(x+k)%6):nhNr('blume'+NH_BLUETE[(x+y+(k&1)*2)%5],0),x:X+i,y:b,k:b-15,b:0,g:0,fein:1};L.natur.halm.push(e);L.natur.alle.push(e)}}
  L.natur.alle.sort((a,b)=>a.k-b.k||a.y-b.y)}
for(const k of['stadt','gs_stadt']){LS_KARTE[k]={',':'pracht',F:'stein'};LS_NACH[k]=stadtBoden}

/* ---------- Marktstände (Kachel M, mehrere nebeneinander = ein großer Stand) ---------- */
function gbStand(key,x,y,w){
  const B=w>1?w*16:26,X=x*16+(w*16-B>>1),u=y*16+16,G=gbLeinwand(X-4,u-42,B+8,46),{R,t}=G,K='#1a1020',links=key!=='kloster'&&x<12,m=links?['#c8383a','#8e2430','#f6ecd8','#cdbfa4']:key==='kloster'?['#7a5aa8','#503a78','#f0ecf4','#bcb4cc']:['#3a68b0','#26487e','#f6ecd8','#cdbfa4'];
  const grund=()=>{R(X-1,u-1,B+3,3,'rgba(10,8,24,.32)');
    R(X+1,u-30,B-2,20,'#2a1c22');R(X+3,u-24,B-6,1,'#5a4030');for(const a of[0,B-3]){R(X+a-(a?0:0),u-34,3,34,K);R(X+a+1,u-34,1,33,'#a87a48')}
    // Tresen mit Tuch
    R(X-1,u-16,B+2,16,K);R(X,u-15,B,3,'#c89a62');R(X,u-15,B,1,'#e6c088');R(X,u-12,B,11,'#7e5434');for(let i=5;i<B;i+=6)R(X+i,u-12,1,11,'#5a3a22');R(X,u-2,B,1,'#4a2e1a');
    const c=X+(B>>1);R(c-7,u-12,14,8,m[1]);R(c-6,u-12,12,7,m[0]);R(c-2,u-11,4,4,'#f0c850');R(c-1,u-10,2,2,'#fff4c0')};
  const dach=()=>{for(let j=0;j<12;j++){const q=Math.round((11-j)*.35);R(X-3+q,u-41+j,B+6-q*2,1,K);for(let i=q;i<B+4-q;i++){const s=(i>>2)&1;R(X-2+i,u-41+j,1,1,j<2?(s?'#ffffff':gbTon(m[0],1.25)):s?(j>9?m[3]:m[2]):(j>9?m[1]:m[0]))}}
    for(let i=0;i<B+4;i+=4){const s=(i>>2)&1;R(X-3+i,u-29,5,4,K);R(X-2+i,u-29,3,3,s?m[2]:m[0]);R(X-2+i,u-27,3,1,s?m[3]:m[1])}R(X-2,u-25,B+4,1,'rgba(10,6,20,.35)')};
  const kugeln=(a,b,n,F)=>{for(let j=0;j<2;j++)for(let i=0;i<n-j;i++){const x0=X+a+i*3+j*1.5|0,y0=u+b-j*2;R(x0,y0-1,3,4,K)}for(let j=0;j<2;j++)for(let i=0;i<n-j;i++){const x0=X+a+i*3+j*1.5|0,y0=u+b-j*2;R(x0,y0,3,2,F[0]);R(x0+1,y0-1,1,1,F[1])}};
  const korb=(a,n,F)=>{kugeln(a+1,-19,n,F);R(X+a-1,u-18,n*3+4,5,K);R(X+a,u-17,n*3+2,3,'#a8743e');for(let i=0;i<n*3+2;i+=2)R(X+a+i,u-16,1,1,'#6e4824')};
  grund();dach();const c2=ntLein(G.c.width,G.c.height);c2.getContext('2d').drawImage(G.c,0,0);t.clearRect(0,0,G.c.width,G.c.height);
  grund();
  if(links){// Obst, Brot und Wurst
    const L=[[3,3,['#d83a34','#ff9a80']],[17,3,['#7ab840','#c8ec80']],[31,3,['#e8a030','#ffe08a']]];for(const[a,n,F]of L)if(a+n*3+3<B)korb(a,n,F);
    for(let i=6;i<B-6;i+=9){R(X+i,u-26,1,3,'#c8b890');R(X+i-1,u-23,3,4,i%2?'#a8442e':'#e0b060')}
  }else{// Stoffballen, Krüge und Kerzen
    for(const[a,c,h]of[[3,'#8a3a6a','#c06a9a'],[9,'#3a7a6a','#6ab49c'],[15,'#c88a2c','#f0c060']])if(a+6<B){R(X+a-1,u-22,7,8,K);R(X+a,u-21,5,6,c);R(X+a,u-21,5,2,h);R(X+a+2,u-20,1,1,'#fff4e0')}
    for(const a of[25,33,40])if(a+7<B){R(X+a-1,u-21,7,7,K);R(X+a,u-20,5,5,a===33?'#5a84b4':'#b86a42');R(X+a,u-20,1,4,a===33?'#9ac0e4':'#e09a70');R(X+a+1,u-23,3,3,K);R(X+a+2,u-22,1,2,'#d8b090')}
    for(let i=7;i<B-6;i+=11){R(X+i,u-26,1,2,'#c8b890');R(X+i-1,u-24,3,4,'#e8c050');R(X+i,u-23,1,1,'#fff6c8')}}
  dach();return{...G,id:'stand',y:y*16,licht:[],key,leer:key==='stadt'?c2:null}}

/* ---------- Dinge auf dem Platz ---------- */
Object.assign(ORT_BILD,{
  sonnenbrunnen(R,x,y){const c=x+8,b=y+4,K='#1a1020',q=now/90|0;// Schale auf einer Säule, darüber die goldene Sonne
    for(let i=0;i<3;i++){const k=(now/1500+i/3)%1;g.globalAlpha=.5*(1-k);R(c-10-k*10|0,b+k*5|0,20+k*20|0,1,'#d8f0ff')}g.globalAlpha=1;
    const schale=(m,w,h)=>{for(let j=0;j<h;j++){const q=Math.round(w*Math.sqrt(1-Math.pow(j/h,2)));R(c-q-1,m+j,q*2+2,1,K);R(c-q,m+j,q*2,1,j?(j<h*.55?'#d8d0c0':'#a8a090'):'#f4eede');if(j)R(c+q-2,m+j,2,1,'#8e8678')}R(c-w-1,m-2,w*2+2,2,K);R(c-w,m-1,w*2,1,'#f4eede');R(c-w+1,m-1,w*2-2,1,'#6ab4ec')};
    R(c-7,b-2,14,6,K);R(c-6,b-2,12,4,'#d8d0c0');R(c-6,b-2,12,1,'#f4eede');R(c-6,b+1,12,1,'#9a9284');R(c-3,b-10,6,9,K);R(c-2,b-10,4,9,'#e6dece');R(c+1,b-10,1,9,'#a8a090');
    schale(b-14,13,5);R(c-2,b-20,4,6,K);R(c-1,b-20,2,6,'#e0a92c');
    // Sonne mit acht Strahlen
    for(let i=0;i<8;i++){const a=i*Math.PI/4,l=i%2?8:10;for(let r=5;r<l;r++)R(Math.round(c-.5+Math.cos(a)*r),Math.round(b-25.5+Math.sin(a)*r),r<7?2:1,r<7?2:1,r<l-2?'#c8901c':'#f0c850')}
    for(let j=-5;j<=4;j++){const q=Math.round(Math.sqrt(30-(j+.5)**2));R(c-q-1,b-25+j,q*2+2,1,'#7a5210')}for(let j=-4;j<=3;j++){const q=Math.round(Math.sqrt(19-(j+.5)**2));R(c-q,b-25+j,q*2,1,j<-1?'#ffe888':j<2?'#f0c040':'#c8901c')}
    R(c-2,b-26,1,1,'#7a5210');R(c+1,b-26,1,1,'#7a5210');R(c-1,b-23,2,1,'#7a5210');
    // Wasser fällt über den Rand und spritzt in Bögen
    for(const s of[-1,1])for(let j=0;j<16;j++){R(c+s*13-(s<0?1:0),b-14+j,2,1,(j+q)%4===0?'#ffffff':(j+q)%4===1?'#c8ecff':'#7ab8e8');if((j+q)%3)R(c+s*9,b-10+j*.8|0,1,1,'#a8dcf8')}
    for(let i=0;i<14;i++){const k=(now/900+i*.0714)%1,s=i%2?1:-1;R(c+s*(6+k*17)|0,b-17-Math.sin(k*Math.PI)*9+k*k*17|0,1,k>.7?2:1,i%3?'#d8f4ff':'#ffffff')}
    for(const s of[-14,12])R(c+s-(q&1),b,4,1,'#f0fbff')},
  stadtbaum(R,x,y,e){const s=ntSorte('laub',e.x<13?'frisch':'oliv',24,36,e.x%3+1);
    for(let j=-5;j<=5;j++)for(let i=-10;i<=10;i++){const d=i*i/100+j*j/27;if(d<=1)R(x+8+i,y+11+j,1,1,d>.8?'#4a4452':d>.52?(j>2?'#a49e92':'#e2dbcb'):'#4a3524')}
    ntBaumZeichnen({q:['laub',e.x<13?'frisch':'oliv',24,36,e.x%3+1],x:e.x*16,y:e.y*16,s},x+8,y+12)}
});

// [Ding, x, y, Text deutsch, englisch]
const SP_DING=[['sonnenbrunnen',13,11,'Der Sonnenbrunnen. Auf dem Grund liegen Münzen, eine für jeden Wunsch.','The Sun Fountain. Coins lie at the bottom, one for every wish.'],
  ...[[10,10],[16,10],[11,14],[15,14]].map(([x,y])=>['stadtbaum',x,y,'Eine Linde. In die Rinde sind Namen geritzt.','A linden tree. Names are carved into the bark.']),
  ...[[10,15],[16,15]].map(([x,y])=>['bank',x,y,'Eine Bank mit Blick auf den Brunnen.','A bench with a view of the fountain.']),
  ...[[8,10],[18,10],[6,7],[20,7],[11,16],[15,16]].map(([x,y])=>['gasslaterne',x,y,'Eine Straßenlaterne. Nachts brennt sie bis zum Morgen.','A street lamp. At night it burns until morning.']),
  ...[[9,6],[17,6]].map(([x,y])=>['fahne',x,y,'Das Banner der Sonne. Frisch gewaschen und gebügelt.','The banner of the Sun. Freshly washed and pressed.']),
  ['kisten',1,13,'Kisten mit Schleifsteinen.','Crates of whetstones.'],['tvfass',1,14,'Ein Regenfass.','A rain barrel.'],['tvfass',26,13,'Ein leeres Bierfass.','An empty beer barrel.'],['kisten',26,10,'Kisten für den Markt von morgen.','Crates for tomorrow’s market.']];
for(const d of SP_DING)I18N_D[d[3]]=d[4];

/* ---------- Spaziergänger ---------- */
const SP_LEUTE=[
  {id:'stdame',x:18,y:11,w:1,look:'hofdame',n:['Spaziergängerin','Woman on a Stroll'],t:{
    2:[['Die Linden hat die Mutter des Königs pflanzen lassen. Im Juni duftet der ganze Platz.','The King’s mother had these lindens planted. In June the whole square smells sweet.']],
    3:[['Früher saßen hier jeden Abend Musikanten. Jetzt sieht man nur noch Wachen.','There used to be musicians here every evening. Now you only see guards.']]}},
  {id:'sttraeger',x:8,y:12,w:1,look:'bauer',n:['Wasserträger','Water Carrier'],t:{
    2:[['Zwanzig Eimer am Tag, {Herr Ritter|Frau Ritterin}. Der Brunnen wird nie leer. Mein Rücken schon.','Twenty buckets a day, {Sir Knight|Lady Knight}. The fountain never runs dry. My back does.']],
    3:[['Die Leute werfen mehr Münzen hinein als früher. Ich glaube, sie wünschen sich alle dasselbe.','People throw in more coins than they used to. I think they’re all wishing for the same thing.']]}},
  {id:'stlini',x:14,y:13,w:2,flott:1,look:'smaedchen',n:['Mädchen','Girl'],t:{
    2:[['Ich habe eine Taube fast gefangen! Fast!','I almost caught a pigeon! Almost!']],
    3:[['Die Tauben fliegen immer weg, wenn Ihr kommt. Bei mir bleiben sie sitzen.','The pigeons always fly away when you come. They stay when it’s me.']]}}];
siedlerAnmelden(SP_LEUTE);
// Während des Aufstands und wenn Kael gesucht wird, bleiben die Leute zu Hause
function stadtLeute(){return S.flags.route||S.flags.lichtWeg||auAktiv()||S.tt||S.rb?[]:owArt('stadt')?SP_LEUTE.filter(s=>s.id==='sttraeger'):SP_LEUTE}
// Nach dem Aufstand stehen östlich vom Brunnen viele Leute (ortswandel.js); dort bleibt dann Platz zum Durchgehen
const SP_ENG=new Set(['18,10','16,15']);
{const alt=ortEnts;ortEnts=function(){const a=alt();if(S.map!=='stadt')return a;
  const an=nightA()>.2?1:0;const eng=owArt('stadt');for(const[k,x,y,de]of SP_DING)if(!eng||!SP_ENG.has(x+','+y))a.push({id:'sp_'+k+x+'_'+y,x,y,prop:k,an:k==='gasslaterne'?an:0,talk:()=>Nar(de)});return a}}

/* ---------- Tauben: picken auf dem Platz, fliegen auf, wenn jemand kommt, und kehren zurück ---------- */
const TAUBEN=[[194,222],[206,214],[220,222],[234,216],[212,232],[238,232],[200,238],[118,152],[128,158]].map(([x,y],i)=>({hx:x,hy:y,x,y,i,art:'pick',t0:0,n:0,r:i%2}));
function taubeMalen(p,ox,oy){
  const x=Math.round(p.x-ox),y=Math.round(p.y-oy),R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+(p.r?a:-a-w),y+b,w,h)},c=p.i%4===2?'#e8e6ec':'#8e94aa',d=p.i%4===2?'#bcbcc8':'#646a82';
  g.fillStyle='rgba(10,8,24,.25)';g.fillRect(x-3,y+1,6,1);
  if(p.h>0){const u=(now/70+p.i|0)%2,q=-Math.round(p.h);R(-3,q-3,6,3,c);R(2,q-5,3,3,d);R(5,q-4,1,1,'#e0a050');if(u){R(-2,q-8,3,5,'#1a1020');R(-1,q-7,2,5,c)}else{R(-4,q-1,5,3,'#1a1020');R(-3,q-1,4,2,d)}R(-5,q-2,2,1,d);return}
  const k=p.pick?1:0;R(-4,-4,7,4,'#1a1020');R(-3,-4,5,3,c);R(-4,-3,2,1,d);R(-2,-3,3,1,d);R(1,-7+k*3,4,4,'#1a1020');R(2,-6+k*3,2,3,d);R(2,-4+k*2,2,1,'#5aa088');R(4,-5+k*3,1,1,'#e0a050');R(-1,0,1,1,'#d86a5a');R(1,0,1,1,'#d86a5a')}
let tbZeit=0;
function stadtTauben(){
  if(!S||S.map!=='stadt'||S.tt||S.rb||nightA()>.35||auAktiv())return[];
  const dt=Math.min(50,Math.max(0,now-tbZeit));if(now-tbZeit>1500)for(const p of TAUBEN)Object.assign(p,{x:p.hx,y:p.hy,h:0,art:'pick',n:0});tbZeit=now;
  const kx=P.px+8,ky=P.py+14,nah=(x,y,r)=>Math.hypot(x-kx,(y-ky)*1.2)<r;
  for(const p of TAUBEN){
    if(p.art==='pick'){p.h=0;if(nah(p.x,p.y,25)||TAUBEN.some(q=>q.art==='auf'&&now-q.t0<260&&now-q.t0>90&&Math.hypot(q.sx-p.x,q.sy-p.y)<20)){Object.assign(p,{art:'auf',t0:now,sx:p.x,sy:p.y,r:p.x>=kx?1:0,v:.8+lsRnd(p.i,3,791)*.5});continue}
      if(now>p.n){const z=Math.random();p.pick=z<.5;p.n=now+(p.pick?rnd(160,420):rnd(300,1400));if(z>.72){p.r=Math.random()<.5?1:0;const x=p.x+(p.r?1:-1)*rnd(2,5);if(Math.abs(x-p.hx)<12)p.x=x}}}
    else if(p.art==='auf'){const k=(now-p.t0)/1000;p.h=Math.min(150,k*52*p.v+k*k*26);p.x=p.sx+(p.r?1:-1)*(k*46+k*k*30)*p.v;p.y=p.sy-k*10;if(k>3)Object.assign(p,{art:'weg',n:now+rnd(5000,11000)})}
    else if(p.art==='weg'){if(now>p.n&&!nah(p.hx,p.hy,58))Object.assign(p,{art:'ab',t0:now,r:p.i%2})}
    else{const k=Math.min(1,(now-p.t0)/2400),q=(1-k)*(1-k);p.h=q*150;p.x=p.hx+(p.r?-1:1)*q*170;p.y=p.hy-q*20;if(k>=1)Object.assign(p,{art:'pick',n:0});else if(k>.6&&nah(p.hx,p.hy,25))Object.assign(p,{art:'auf',t0:now-900,sx:p.x,sy:p.y,v:1})}}
  return TAUBEN.filter(p=>p.art!=='weg').map(p=>({id:'tb_'+p.i,x:p.x/T,y:p.y/T,py:p.h>8?1e6:p.y-15,taube:1,bild:()=>taubeMalen(p,NT.ox,NT.oy)}))}
