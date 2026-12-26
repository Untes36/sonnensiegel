// Sunseal · Schmuck für alle Orte: Werkzeug und Zeichnungen (wo was steht: js/ortsdeko.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach bewegung.js, vor ortsdeko.js und start.js).
/* Drei Arten von Schmuck:
   OS_BODEN[karte] = flach oder an der Wand: wird einmal ins Kartenbild gemalt und kostet danach nichts.
   OS_ZIER[karte]  = steht auf Feldern, die ohnehin gesperrt sind (Wasser, Fels, Trümmer). Sperrt selbst nichts.
   OS_DINGE[karte] = steht im Weg und lässt sich ansehen. osErlaubt() lässt ein Ding weg, sobald es einen Durchgang
                     oder den einzigen Platz vor einer Figur versperren würde. So kann nie jemand eingesperrt werden.
   Einträge: [Ding, x, y, {v: Fassung, dx, dy, wenn: () => ja/nein, t: [deutsch, englisch]}] */

/* ---------- Malwerkzeug ---------- */
const OS_ART={};
// [Pixel links vom Feld, darüber, Breite, Höhe]. malen(R, v, Z) malt einmal ohne Umriss; leben(R, x, y, e) läuft in jedem Bild
function osDing(name,mass,malen,o={}){
  OS_ART[name]={mass,malen,o,b:[]};
  ORT_BILD[name]=(R,x,y,e)=>{g.drawImage(osMal(name,e.v|0),x-mass[0],y-mass[1]);if(o.leben)o.leben(R,x,y,e)};
  if(o.licht)LI_DING[name]=o.licht;if(o.flach)LI_FLACH.add(name);
  if(o.t)I18N_D[o.t[0]]=o.t[1]}
function osMal(name,v){
  const a=OS_ART[name];if(a.b[v])return a.b[v];const[l,ob,w,h]=a.mass,c=ntLein(w,h),t=c.getContext('2d',{willReadFrequently:true});
  const R=(x,y,b,q,f)=>{t.fillStyle=f;t.fillRect(Math.round(x+l),Math.round(y+ob),Math.round(b),Math.round(q))};
  const Z={rnd:(i,s=0)=>lsRnd(i,v*17+s,801),
    // Kugel mit Licht von rechts oben; F von dunkel nach hell
    kugel(cx,cy,rx,ry,F,rau=0){for(let y=-Math.ceil(ry);y<=ry;y++)for(let x=-Math.ceil(rx);x<=rx;x++){const d=(x*x)/(rx*rx)+(y*y)/(ry*ry);if(d>1.02)continue;const k=.5+x/rx*.22-y/ry*.42+(lsRnd(x+99,y+99,802+v)-.5)*rau;R(cx+x,cy+y,1,1,F[Math.max(0,Math.min(F.length-1,Math.floor(k*F.length)))])}},
    linie(x0,y0,x1,y1,b,f){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,b,b,f)},
    // Säule oder Kasten mit heller linker und dunkler rechter Seite
    block(x,y,b,q,F){R(x,y,b,q,F[1]);R(x,y,Math.max(1,b*.25|0),q,F[2]);R(x+b-Math.max(1,b*.3|0),y,Math.max(1,b*.3|0),q,F[0]);R(x,y,b,1,F[2])}};
  a.malen(R,v,Z);
  if(!a.o.roh){const D=t.getImageData(0,0,w,h),P=new Uint32Array(D.data.buffer),n=[],K=lsC(a.o.rand||'#1a1020'),d=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&P[y*w+x]>>>24>200;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!(P[y*w+x]>>>24)&&(d(x-1,y)||d(x+1,y)||d(x,y-1)||d(x,y+1)))n.push(y*w+x);for(const i of n)P[i]=K;t.putImageData(D,0,0)}
  if(a.o.fuss){const[x,y,r]=a.o.fuss;t.globalCompositeOperation='destination-over';t.fillStyle='rgba(10,10,26,.3)';t.beginPath();t.ellipse(x+l,y+ob,r,Math.max(1.5,r*.28),0,0,7);t.fill()}
  return a.b[v]=c}

/* ---------- Wo steht was? ---------- */
const OS_BODEN={},OS_ZIER={},OS_DINGE={},OS_LEBEN={},OS_DUNKEL={};
const osKarte=k=>k.replace(/^tt_/,'');
for(const k in MAPS){const alt=LS_NACH[k];LS_NACH[k]=(t,L,R)=>{if(alt)alt(t,L,R);const B=OS_BODEN[osKarte(k)];if(!B)return;
  for(const e of B){if(typeof e==='function'){e(t,L,R);continue}const[n,x,y,o={}]=e,m=OS_ART[n].mass;t.drawImage(osMal(n,o.v|0),x*16+(o.dx|0)-m[0],y*16+(o.dy|0)-m[1])}}}
const osZierBau={};
function ortsZier(){
  if(!S||S.rb)return[];const k=osKarte(S.map),L=osZierBau[k]||(osZierBau[k]=(OS_ZIER[k]||[]).map(([prop,x,y,o={}],i)=>({id:'oz'+i,prop,x,y,v:o.v|0,wx:o.dx|0,wy:o.dy|0,py:(y+(o.tief||0))*T+(o.dy|0),wenn:o.wenn,zier:1})));
  return L.filter(e=>!e.wenn||e.wenn())}

/* ---------- Feste Dinge, die nie einen Weg versperren ---------- */
const osMerk={map:null,sig:'',l:[],darf:null};
function osErlaubt(E){
  const k=osKarte(S.map),D=OS_DINGE[k];if(!D||S.rb)return[];
  // Wer herumläuft, zählt mit seinem Heimatplatz (sonst käme und ginge ein Ding mit jedem Schritt)
  const heim=new Map([...ortLeute(),...HUHN].filter(s=>s.w).map(s=>[s.id,s.x+','+s.y])),fest=new Map();let sig=(S.seal?1:0)+'|'+(nightA()>.2?1:0);
  for(const e of E){if(e.geh&&!heim.has(e.id))continue;const p=heim.get(e.id)||e.x+','+e.y;fest.set(p,e.id);sig+=e.id+p}
  if(osMerk.map!==S.map){osMerk.map=S.map;osMerk.sig='';osMerk.darf=null}
  if(osMerk.sig===sig)return osMerk.l;
  const m=MAPS[S.map],w=m.rows[0].length,h=m.rows.length,zu=new Set(),frei=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&!SOLID.has(tileAt(m,x,y))&&!fest.has(x+','+y)&&!zu.has(x+','+y);
  const tabu=new Set();for(const q in MAPS)for(const e of MAPS[q].exits||[])if(e.to===S.map)tabu.add(e.tx+','+e.ty);for(const e of m.exits||[])for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])tabu.add(e.x+a+','+(e.y+b));
  const l=[],darf=new Set(),teil=new Map();let nr=0;// zusammenhängende freie Flächen
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(teil.has(x+','+y)||!frei(x,y))continue;nr++;const q=[[x,y]];teil.set(x+','+y,nr);while(q.length){const[a,b]=q.pop();for(const[c,d]of[[a+1,b],[a-1,b],[a,b+1],[a,b-1]])if(!teil.has(c+','+d)&&frei(c,d)){teil.set(c+','+d,nr);q.push([c,d])}}}
  for(const[prop,x,y,o={}]of D){const p=x+','+y;if(o.wenn&&!o.wenn()||!frei(x,y)||tabu.has(p)||osMerk.darf&&!osMerk.darf.has(p))continue;
    // Hängen die freien Nachbarfelder auch ohne dieses Feld zusammen?
    const r=RING.map(([a,b])=>frei(x+a,y+b));let teile=0;for(let i=0;i<8;i+=2)if(r[i]&&!(r[(i+7)%8]&&r[(i+6)%8]))teile++;if(teile>1)continue;
    // Behält jeder Nachbar, der schon steht, auf derselben Fläche einen freien Platz zum Ansprechen?
    let ok=true;for(let i=0;i<8&&ok;i+=2){const a=x+RING[i][0],b=y+RING[i][1];if(a<0||b<0||a>=w||b>=h||frei(a,b)||SOLID.has(tileAt(m,a,b))&&!fest.has(a+','+b))continue;
      if(zu.has(a+','+b))continue;if(![0,2,4,6].some(j=>{const c=a+RING[j][0],d=b+RING[j][1];return(c!==x||d!==y)&&frei(c,d)&&teil.get(c+','+d)===teil.get(p)}))ok=false}
    if(!ok)continue;zu.add(p);darf.add(p);const t=o.t||OS_ART[prop]&&OS_ART[prop].o.t||OS_TEXT[prop];
    l.push({id:'os_'+prop+x+'_'+y,x,y,prop,v:o.v|0,an:prop==='gasslaterne'&&(nightA()>.2||k==='bucht')?1:0,...(t?{talk:()=>Nar(t[0])}:{})})}
  // Zäune und Bänke bekommen dort ein Ende, wo die Reihe aufhört
  for(const e of l)if(e.prop==='zaun'||e.prop==='kirchenbank'){const n=d=>l.some(q=>q.prop===e.prop&&q.y===e.y&&q.x===e.x+d);e.v=n(-1)?n(1)?0:2:n(1)?1:3}
  if(!osMerk.darf)osMerk.darf=darf;
  osMerk.sig=sig;return osMerk.l=l}
const OS_TEXT={gasslaterne:['Eine Laterne. Nachts brennt sie bis zum Morgen.','A lantern. At night it burns until morning.'],bank:['Eine Bank. Hier könnte man lange sitzen.','A bench. You could sit here for a long time.'],
  tvfass:['Ein Fass. Es riecht nach Eichenholz.','A barrel. It smells of oak.'],kisten:['Ein paar Kisten, ordentlich gestapelt.','A few crates, neatly stacked.'],holz:['Brennholz für den Winter.','Firewood for the winter.'],fahne:['Die Fahne der Sonne.','The banner of the Sun.'],
  kristall:['Ein Kristall. Er summt leise, wenn man ihn berührt.','A crystal. It hums softly when touched.'],grablicht:['Ein Grablicht. Jemand hat es heute angezündet.','A grave light. Somebody lit it today.'],netzgest:['Netze zum Trocknen. Sie riechen nach Salz.','Nets hung up to dry. They smell of salt.'],brandbalken:['Verkohlte Balken. Darunter ist nichts mehr.','Charred beams. There is nothing left beneath them.']};
for(const k in OS_TEXT)I18N_D[OS_TEXT[k][0]]=OS_TEXT[k][1];
{const alt=ents;ents=function(){const a=alt();if(!S||!OS_DINGE[osKarte(S.map)])return a;const l=osErlaubt(a);return l.length?[...a,...l]:a}}

/* ---------- Bewegtes: Rauch, Vögel, Falter, Glut ---------- */
// Schornsteine merken sich beim Malen, wo ihr Rauch aufsteigt
{const alt=gbHaus;gbHaus=function(key,x,y,w,h,t){const b=alt(key,x,y,w,h,t),z=lsRnd(x,y,301);b.rauch=[x*16+(z<.5?Math.round(w*3.84):Math.round(w*11.52))+3,y*16-18];return b}}
const osWeich=(c,a)=>{g.globalAlpha=a;g.fillStyle=c};
function osRauch(x,y,s,c='#e8e4ec',a=.3,n=7){for(let i=0;i<n;i++){const k=(now/5200+i/n+s*.137)%1,X=x+k*k*16+Math.sin(k*7+s+i)*2*k+wind(x,y)*8*k,r=1.5+k*5;osWeich(c,a*(1-k)*Math.min(1,k*6));g.beginPath();g.arc(X,y-k*30,r,0,7);g.fill()}g.globalAlpha=1}
const OS_TIER={
  falter(ox,oy,L){if(nightA()>.3||!wxOn()||WE.regen>.15)return;L.forEach(([x,y,c],i)=>{const t=now/1000+i*7,X=x*16+Math.sin(t*.7)*18+Math.sin(t*1.9)*5-ox|0,Y=y*16+Math.cos(t*.5)*10+Math.sin(t*2.7)*3-oy|0;if(X<-4||Y<-4||X>W+4||Y>H+4)return;const u=(now/110+i|0)%2;g.fillStyle='#2a1a28';g.fillRect(X,Y,1,2);g.fillStyle=c;if(u){g.fillRect(X-2,Y-1,2,3);g.fillRect(X+1,Y-1,2,3)}else{g.fillRect(X-1,Y-2,1,3);g.fillRect(X+1,Y-2,1,3)}})},
  // Glühwürmchen nur nachts; immer=1 leuchtet auch am Tag
  funken(ox,oy,L,c='210,255,130',immer){const n=immer?1:Math.min(1,nightA()*1.8);if(n<.15)return;L.forEach(([x,y],i)=>{const t=now/1000+i*5.3,X=x*16+Math.sin(t*.43)*22+Math.sin(t*1.3)*4-ox,Y=y*16+Math.cos(t*.37)*14-oy,p=Math.max(0,Math.sin(t*1.1+i));if(X<-8||Y<-8||X>W+8||Y>H+8||p<.05)return;g.fillStyle=`rgba(${c},${.16*p*n})`;g.beginPath();g.arc(X,Y,5,0,7);g.fill();g.fillStyle=`rgba(${c},${.95*p*n})`;g.fillRect(X|0,Y|0,1,1);g.fillRect((X|0)+1,Y|0,1,1)})},
  // Vögel ziehen Kreise, ihr Schatten läuft am Boden mit
  kreisen(ox,oy,L,F){L.forEach(([x,y,r,h,v],i)=>{const a=now/1000*v+i*2.4,X=x*16+Math.cos(a)*r-ox,Y=y*16+Math.sin(a)*r*.45-oy,re=-Math.sin(a)*v>0,u=[0,1,2,1][(now/(F.ruhe&&Math.sin(a*2+i)>0?400:130)+i|0)%4],q=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect((X|0)+(re?a:-a-w),(Y-h0|0)+b,w,h)},h0=h;
    if(X<-14||X>W+14||Y<-10||Y-h>H+14)return;g.fillStyle='rgba(10,8,30,.2)';g.fillRect(X-4|0,Y|0,8,1);g.fillRect(X-2|0,(Y|0)+1,4,1);
    q(-4,0,8,2,F.c[1]);q(3,-1,3,2,F.c[1]);q(6,0,1,1,F.c[3]);q(-6,0,2,1,F.c[2]);
    if(u===0){q(-3,-5,3,5,F.c[1]);q(-4,-6,2,2,F.c[2]);q(0,-4,2,4,F.c[0])}else if(u===1){q(-7,-1,7,1,F.c[1]);q(-9,0,3,1,F.c[2])}else{q(-3,2,3,3,F.c[0]);q(-4,4,2,2,F.c[2])}})},
  fische(ox,oy,L){L.forEach(([x,y],i)=>{const p=6200+i*1700,k=(now+i*2300)%p/700,X=x*16-ox,Y=y*16-oy;if(X<-20||Y<-20||X>W+20||Y>H+20)return;if(k<1){const a=X+k*16|0,b=Y-Math.sin(k*Math.PI)*11|0;g.fillStyle='#d8ecfa';g.fillRect(a,b,4,2);g.fillStyle='#6a94b8';g.fillRect(a,b+1,3,1);g.fillRect(a-2,b+(k<.5?1:-1),2,2)}
    for(const[z,q]of[[0,k],[16,k-1]])if(q>0&&q<1.4){g.strokeStyle=`rgba(230,246,255,${.6*(1-q/1.4)})`;g.lineWidth=1;g.beginPath();g.ellipse(X+z,Y+2,2+q*6,1+q*2,0,0,7);g.stroke()}})},
  tropfen(ox,oy,L){L.forEach(([x,y],i)=>{const k=(now+i*1130)%(2600+i*310)/500,X=x*16+8-ox|0,Y=y*16+10-oy|0;if(X<-9||Y<-9||X>W+9||Y>H+40)return;if(k<1){g.fillStyle='#a8d0f0';g.fillRect(X,Y-26*(1-k*k)|0,1,2)}else if(k<2){g.strokeStyle=`rgba(180,215,245,${.55*(2-k)})`;g.lineWidth=1;g.beginPath();g.ellipse(X,Y+2,1+(k-1)*6,(k-1)*2.2+.5,0,0,7);g.stroke()}})},
  laub(ox,oy,n,F){if(!wxOn())return;for(let i=0;i<n;i++){const t=now/1000,k=(t*(.06+lsRnd(i,1,811)*.04)+lsRnd(i,2,811))%1,X=((lsRnd(i,3,811)*900+t*9+Math.sin(t*1.4+i)*12-ox)%(W+20)+W+20)%(W+20)-10|0,Y=k*(H+20)-10|0;g.fillStyle=F[i%F.length];g.fillRect(X,Y,Math.sin(t*3+i)>0?2:1,1+(i&1))}},
  // Glut steigt auf, Asche sinkt
  glut(ox,oy,L){L.forEach(([x,y],i)=>{for(let j=0;j<3;j++){const k=(now/3400+j/3+i*.37)%1,X=x*16+8+Math.sin(k*9+i+j*2)*5+k*10-ox,Y=y*16+8-k*42-oy;if(X<0||Y<0||X>W||Y>H)continue;g.fillStyle=`rgba(255,${120+80*(1-k)|0},50,${(1-k)*.9})`;g.fillRect(X|0,Y|0,k<.4?2:1,1)}})},
  asche(ox,oy,n){if(!wxOn())return;const t=now/1000;for(let i=0;i<n;i++){const z=lsRnd(i,5,812),v=7+z*11,X=((lsRnd(i,6,812)*700+t*(6+z*5)+Math.sin(t*.8+i)*9-ox)%(W+8)+W+8)%(W+8)-4|0,Y=((lsRnd(i,7,812)*500+t*v-oy)%(H+8)+H+8)%(H+8)-4|0;g.fillStyle=z>.75?'rgba(196,188,200,.75)':'rgba(120,112,128,.65)';g.fillRect(X,Y,z>.6?2:1,1)}},
  nebel(ox,oy,n,c,a){for(let i=0;i<n;i++){const t=now/1000,X=((lsRnd(i,8,813)*800+t*(4+i%3*2)-ox)%(W+220)+W+220)%(W+220)-110,Y=((lsRnd(i,9,813)*500-oy)%(H+60)+H+60)%(H+60)-30+Math.sin(t*.3+i)*5;g.fillStyle=`rgba(${c},${a*(.7+.3*Math.sin(t*.4+i*2))})`;for(const[p,q,r]of[[0,0,1],[-34,5,.7],[38,-4,.75]]){g.beginPath();g.ellipse(X+p,Y+q,62*r,11*r,0,0,7);g.fill()}}}
};
function ortsLeben(ox,oy){
  if(!S||S.rb)return;const k=osKarte(S.map),f=OS_LEBEN[k];
  const s=GB_STIL[k];if(s&&gbBewohnt(S.map)&&k!=='kessel')for(const b of gebaeude(S.map))if(b.rauch){const x=b.rauch[0]-ox,y=b.rauch[1]-oy;if(x>-30&&x<W+20&&y>-8&&y<H+36&&lsRnd(b.rauch[0],3,814)<.72)osRauch(x,y,b.rauch[0]%9)}
  if(f)f(ox,oy);g.globalAlpha=1}
function ortsDunkel(ox,oy){const f=S&&!S.rb&&OS_DUNKEL[osKarte(S.map)];if(f)f(ox,oy)}

/* ---------- Dinge für mehrere Orte ---------- */
const OS_HOLZ=['#5a3a22','#8a5e38','#b88a58'],OS_STEIN=['#5c5a6a','#84828f','#b4b2bc'],OS_HELL=['#a49a86','#cfc6b2','#f2ecdc'],OS_GOLD=['#8a5c10','#d8a030','#ffe48a'],OS_EISEN=['#3a3a48','#62626f','#9a9aa8'],OS_GRUEN=['#1f4a24','#2f6a2e','#4a8c3e','#74b256'];
osDing('kuebel',[2,8,20,26],(R,v,Z)=>{const F=[['#e8586a','#ffa0a8'],['#f4d84c','#fff4a8'],['#b07ae0','#e0c0ff'],['#f0f0fa','#ffffff']][v%4];
  R(2,8,12,2,'#d09068');R(3,10,10,5,'#a8603e');R(3,10,3,5,'#c87a52');R(10,10,3,5,'#7e4028');Z.kugel(8,3,6.5,5.5,OS_GRUEN,.3);for(let i=0;i<9;i++){const x=3+Z.rnd(i)*9,y=-1+Z.rnd(i,1)*8;R(x,y,2,2,F[0]);R(x+1,y,1,1,F[1])}},{fuss:[8,15,8],t:['Ein Kübel voller Blumen. Jemand gießt ihn jeden Tag.','A tub full of flowers. Somebody waters it every day.']});
osDing('formbaum',[2,18,20,36],(R,v,Z)=>{R(3,9,10,2,'#e6dccb');R(4,11,8,4,'#b4aa98');R(4,11,2,4,'#d8cfbc');R(7,3,2,7,'#6e4a2c');Z.kugel(8,2,6,5,OS_GRUEN,.22);Z.kugel(8,-6,4.6,4,OS_GRUEN,.22);Z.kugel(8,-12,3,3,OS_GRUEN,.22)},{fuss:[8,15,8],t:['Ein Buchsbaum, zu drei Kugeln geschnitten.','A box tree, clipped into three balls.']});
osDing('zaun',[1,4,18,22],(R,v)=>{// v: 0 Mitte, 1 linkes Ende, 2 rechtes Ende, 3 allein
  const a=v&1?2:0,b=v===3?11:v===1?14:v===2?13:16;R(a,4,b,2,OS_HOLZ[1]);R(a,4,b,1,OS_HOLZ[2]);R(a,9,b,2,OS_HOLZ[1]);for(const x of[2,10]){R(x,0,3,14,OS_HOLZ[1]);R(x,0,1,14,OS_HOLZ[2]);R(x+2,1,1,13,OS_HOLZ[0])}},{t:['Ein Weidezaun. Das Holz ist noch hell.','A pasture fence. The wood is still pale.']});
osDing('heu',[4,8,24,26],(R,v,Z)=>{Z.kugel(8,6,10,8.5,['#94702e','#b8923e','#d8b454','#f0d47c'],.5);R(-2,12,20,3,'#a8842e');for(let i=0;i<16;i++)R(-1+Z.rnd(i)*18,-1+Z.rnd(i,1)*14,3,1,i%2?'#f0d47c':'#8a6828');R(7,-6,2,5,'#7e5434')},{fuss:[8,14,12],t:['Ein Heuhaufen. Er pikst.','A haystack. It’s prickly.']});
osDing('bienen',[2,8,20,26],(R,v,Z)=>{R(1,11,14,2,OS_HOLZ[2]);R(2,13,2,3,OS_HOLZ[0]);R(12,13,2,3,OS_HOLZ[0]);for(let j=0;j<12;j++){const q=Math.round(6*Math.sqrt(1-Math.pow((11-j)/12.5,2)));R(8-q,-1+j,q*2,1,j%3===2?'#a87c30':'#dcb455');R(8-q,-1+j,2,1,j%3===2?'#c49440':'#f4d880')}R(7,7,3,3,'#3a2414')},{fuss:[8,15,8],leben:(R,x,y,e)=>{for(let i=0;i<4;i++){const t=now/420+i*2+e.x;R(x+8+Math.cos(t)*9|0,y+3+Math.sin(t*1.7)*6|0,1,1,i%2?'#ffd040':'#3a2414')}},t:['Ein Bienenkorb. Es summt und riecht nach Honig.','A beehive. It hums and smells of honey.']});
osDing('stumpf',[2,6,20,24],(R,v,Z)=>{R(2,5,12,9,'#6e4a2e');R(2,5,3,9,'#8c6440');R(11,5,3,9,'#4a3020');R(0,12,4,3,'#6e4a2e');R(12,12,4,3,'#4a3020');Z.kugel(8,5,6,2.6,['#b88a58','#d8b080','#ecc898']);R(6,4,4,2,'#b88a58');R(7,5,2,1,'#8a5e38');if(v===1){Z.linie(9,3,14,-3,1,'#8a5e38');R(7,1,4,4,'#9aa0b0');R(7,1,1,4,'#d8dce8')}else{R(1,2,4,2,'#c8402e');R(2,4,2,3,'#f0e4cc');R(2,2,1,1,'#fff')}},{fuss:[8,14,8],t:['Ein alter Baumstumpf. Jemand hat die Ringe gezählt und bei achtzig aufgehört.','An old tree stump. Someone counted the rings and stopped at eighty.']});
osDing('pilze',[0,0,16,16],(R,v,Z)=>{const F=[['#c8402e','#f07858'],['#a8743e','#d8a868'],['#5a8a9a','#9ad0d8']][v%3];for(const[x,y,g]of[[3,9,2],[8,11,1],[11,8,2]]){R(x,y,2,g+2,'#efe4cc');R(x-g,y-g,g*2+2,g+1,F[0]);R(x-g+1,y-g-1,g*2,1,F[1]);R(x,y-g,1,1,'#fff8e8')}},{rand:'#2a1a20'});
osDing('stamm',[2,4,36,22],(R,v,Z)=>{R(0,4,28,9,'#5e4430');R(0,4,28,2,'#86664a');R(0,11,28,2,'#3e2c20');for(let i=0;i<9;i++)R(2+i*3,5+Z.rnd(i)*6,3,1,'#46321f');Z.kugel(28,8,3.4,4.6,['#a87c50','#cda274','#e6c498']);R(27,8,2,1,'#8a5e38');for(let i=0;i<8;i++)R(2+Z.rnd(i,2)*20,3+Z.rnd(i,3)*2,4,2,i%2?'#4a7a34':'#6a9c48');R(8,0,4,2,'#c89858');R(9,2,2,2,'#efe4cc')},{fuss:[15,14,16],t:['Ein umgestürzter Stamm. Moos wächst auf der Nordseite.','A fallen trunk. Moss grows on the north side.']});
osDing('wegschrein',[2,18,20,36],(R,v,Z)=>{Z.block(4,10,8,5,OS_STEIN);Z.block(6,0,4,11,OS_STEIN);R(1,-10,14,11,OS_HELL[1]);R(1,-10,3,11,OS_HELL[2]);R(3,-8,10,8,'#3a2c44');Z.kugel(8,-4,3,3,OS_GOLD);for(let j=0;j<5;j++)R(3-j*.8+0,-15+j,10+j*1.6,1,j<2?'#c4604e':'#8e3a30')},{fuss:[8,15,7],licht:[24,'255,206,120',8,-4,.45],t:['Ein Wegschrein der Sonne. Davor liegen Brotkrumen und eine Münze.','A wayside shrine of the Sun. There are breadcrumbs and a coin in front of it.']});
osDing('statue',[2,30,20,46],(R,v,Z)=>{const F=v===1?['#6a7a72','#93a89c','#c4d6c8']:OS_HELL;Z.block(1,8,14,7,F);R(0,6,16,2,F[2]);Z.block(3,2,10,4,F);// Ritterin mit gesenktem Schwert
  Z.block(4,-13,8,15,F);R(3,-10,2,9,F[1]);R(11,-10,2,9,F[0]);Z.kugel(8,-17,3.2,3.6,F);R(6,-21,4,2,F[2]);R(7,-9,2,14,F[2]);R(5,-7,6,1,F[0]);R(12,-12,2,14,F[0]);R(2,-12,2,13,F[1]);R(4,10,8,3,F[0]);R(5,11,6,1,OS_GOLD[1])},{fuss:[8,15,10],t:['Ein steinerner Ritter mit gesenktem Schwert. Der Name am Sockel ist blank gerieben.','A stone knight with a lowered sword. The name on the base has been rubbed smooth.']});
osDing('findling',[4,10,26,28],(R,v,Z)=>{Z.kugel(8,7,9.5,8,['#4a4856','#6a6878','#8a8896','#b0aebc'],.18);if(v===2){R(2,0,10,2,'#fff');R(4,-1,6,1,'#fff');R(3,2,5,1,'#d8e4f4')}else{R(2,1,7,2,'#5a8a44');R(4,0,4,1,'#7aae5a')}if(v===1){R(5,4,6,1,'#3a3846');R(7,4,1,6,'#3a3846');R(5,9,5,1,'#3a3846')}},{fuss:[8,14,11],t:['Ein großer Findling, warm von der Sonne.','A big boulder, warm from the sun.']});
osDing('waffenst',[2,12,20,30],(R,v,Z)=>{R(0,9,16,2,OS_HOLZ[1]);R(0,9,16,1,OS_HOLZ[2]);R(1,-2,2,17,OS_HOLZ[1]);R(13,-2,2,17,OS_HOLZ[0]);R(0,-2,16,2,OS_HOLZ[2]);for(const[x,a]of[[4,0],[7,1],[10,0]]){R(x,-9,1,22,a?'#8a5e38':'#c8d0e0');if(a){R(x-1,-10,3,5,'#c8d0e0');R(x,-11,1,1,'#fff')}else{R(x-1,4,3,1,'#d8a030');R(x,5,1,4,'#5a3a22')}}},{fuss:[8,15,9],t:['Schwerter und Speere, frisch geölt.','Swords and spears, freshly oiled.']});
osDing('kerzenst',[1,14,18,32],(R,v,Z)=>{R(4,13,8,2,OS_GOLD[0]);R(7,-2,2,15,OS_GOLD[1]);R(7,-2,1,15,OS_GOLD[2]);R(2,-3,12,1,OS_GOLD[1]);for(const[x,y]of[[2,-3],[7,-6],[13,-3]])R(x,y-4,2,5,'#f4ecd8')},{fuss:[8,15,6],licht:[34,'255,204,110',8,-8,.5],leben:(R,x,y)=>{const q=(now/140|0)%2;for(const[a,b]of[[2,-7],[7,-10],[13,-7]]){R(x+a,y+b-2-q,1,2+q,'#ffb040');R(x+a+1-q,y+b-1,1,1,'#fff0a0')}},t:['Ein Kerzenständer. Das Wachs ist noch weich.','A candle stand. The wax is still soft.']});
osDing('wimpel',[2,6,68,20],(R,v)=>{const F=['#c8383a','#f0c850','#3a68b0','#f4ecd8'];for(let i=0;i<=64;i++)R(i,-4+Math.sin(i/64*Math.PI)*6,1,1,'#5a4030');for(let k=0;k<10;k++){const x=3+k*6,y=-3+Math.sin((x+2)/64*Math.PI)*6|0;for(let j=0;j<4;j++)R(x+(j>>1),y+j,4-(j>>1)*2,1,F[k%4])}},{rand:'#3a2830',flach:1});
