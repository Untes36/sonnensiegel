// Sunseal · Lichterfest, Bilder: Festplatz bei Nacht, Buden, Lichterketten, Laternen, Puppen und Feuerwerk, dazu die Musik
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach hochstufe.js, vor festspiele.js).
/* Der Festplatz ist der bekannte Platz am Sonnenbrunnen als eigene Karte. So bleibt in Aurenhall alles, wie es ist,
   und keine Aufgabe der Stadt kommt dem Fest in die Quere. Geschichte: js/lichterfest.js, Spiele: js/festspiele.js. */

/* ---------- Karte ---------- */
MAPS.lichterfest={name:'Lichterfest',bg:MAPS.stadt.bg,rows:MAPS.stadt.rows,exits:[]};
OUTDOOR.add('lichterfest');IMMER_NACHT.add('lichterfest');ORT_IMMER.add('lichterfest');slKarte('lichterfest','stadt');
LS_KARTE.lichterfest={',':'pracht',F:'stein'};LS_NACH.lichterfest=stadtBoden;GB_STIL.lichterfest=GB_STIL.stadt;
LI_ORT.lichterfest={...LI_WARM,sonne:['255,190,110',.3],kante:['255,214,150',.6]};
WELT_ZU.lichterfest='stadt';NO_TRAVEL.lichterfest='Heute Abend will Kael nirgendwo anders sein. Am Rand des Platzes kann {er|sie} das Fest verlassen.';
{const alt=nightA;nightA=function(){return S&&S.map==='lichterfest'?.5:alt()}}

/* ---------- Aussehen der Festleute ---------- */
Object.assign(LK,{
  feblasius:{hair:'#b8803a',hs:'short',beard:'#b8803a',skin:'#f0c4a0',a:{t:'tunic',c:'#b03038',trim:'#f0c850'},cape:'#2b49b8',h:{t:'hut',c:'#8e2430'},legs:'#3a3450'},
  fehubert:{hair:'#5a4a40',hs:'long',beard:'#5a4a40',skin:'#e4b890',a:{t:'robe',c:'#4a3a6a',trim:'#c89a4a'}},
  feselma:{hair:'#b85a30',hs:'long',fem:1,skin:'#f2c8a4',a:{t:'tunic',c:'#4a7a5a',trim:'#e8d8a0'},legs:'#4a3a2e'},
  feferdl:{hair:'#6a4a30',hs:'short',beard:'#6a4a30',skin:'#eab48c',a:{t:'tunic',c:'#8a4a30',trim:'#e0b060'},legs:'#4a3a2e'},
  feannegret:{hair:'#c8c4c0',hs:'long',fem:1,skin:'#ecc8a8',a:{t:'robe',c:'#8a5a3a',trim:'#f0d890'}},
  fephilipp:{hair:'#3a2a20',hs:'short',skin:'#e8bc94',a:{t:'tunic',c:'#c08a2c',trim:'#5a3a22'},legs:'#4a3a4a'},
  fegesine:{hair:'#e8c068',hs:'long',fem:1,skin:'#f8d8bc',a:{t:'robe',c:'#a83a5a',trim:'#f8e0a0'}},
  feemmi:{child:1,hair:'#8a5a34',hs:'long',skin:'#f4d0ae',a:{c:'#d0a03c'},legs:'#d0a03c'},
  fepaul:{child:1,hair:'#d8a850',hs:'short',skin:'#f4d0ae',a:{c:'#4a78b0'},legs:'#4a4a58'},
  ferufus:{hair:'#d8d4cc',hs:'short',beard:'#d8d4cc',skin:'#dcae88',a:{t:'tunic',c:'#5a5450'},cape:'#4a443e',legs:'#3e3830'},
  feadelgund:{hair:'#9a6a8a',hs:'long',fem:1,skin:'#f6dcc8',a:{t:'robe',c:'#5a3a8a',trim:'#e8c8f0'}},
  febaecker:{hair:'#a87848',hs:'short',skin:'#f0c4a0',a:{t:'tunic',c:'#e8e0d0',trim:'#c8a868'},legs:'#6a5a4a'},
  fesiedler:{hair:'#7a5a38',hs:'short',skin:'#e8bc94',a:{t:'tunic',c:'#6a8a5a',trim:'#d8c890'},legs:'#4a4030'},
  fesiedlerin:{hair:'#a86a3a',hs:'braid',fem:1,skin:'#f4d0b0',a:{t:'robe',c:'#5a7a9a',trim:'#e8e0c8'}}});
Object.assign(NF,{
  feblasius:{f:'seite',auge:'rund',iris:'#5a7a9a',bart:'schnauz',hut:'feder',feder:'#f0c850',band:'#f0c850',krause:'#f4ecd8'},
  fehubert:{f:'langm',auge:'weich',iris:'#6a4a8a',bart:'spitz',alt:1,schal:'#c89a4a'},
  feselma:{f:'pferd',auge:'klar',iris:'#4a8a5a',freck:1,schuerze:'#e8dcc0'},
  feferdl:{f:'kurz',auge:'klein',iris:'#5a4a3a',bart:'backen',breit:2,schuerze:'#f0e8dc'},
  feannegret:{f:'dutt',auge:'weich',iris:'#7a6a4a',alt:2,schal:'#d8a848'},
  fephilipp:{f:'locken',auge:'schmal',iris:'#7a5a2a',spott:1,krause:'#f0e0b0'},
  fegesine:{f:'kranzzopf',auge:'rund',iris:'#4a7ab0',lippe:'#d0485a',kette:'#f0c850'},
  feemmi:{f:'zoepfe',auge:'rund',iris:'#6a5030',freck:1},fepaul:{f:'wirr',auge:'rund',iris:'#4a7ab0'},
  ferufus:{f:'kurz',auge:'klein',iris:'#6a7a8a',bart:'voll',alt:2},
  feadelgund:{f:'dutt',auge:'schmal',iris:'#7a5aa0',lippe:'#b03a68',kette:'#e8d0ff',krause:'#f0e8f8'},
  febaecker:{f:'kurz',auge:'rund',iris:'#6a5a3a',breit:1,hut:'koch',schuerze:'#ffffff'},
  fesiedler:{f:'wirr',auge:'klar',iris:'#5a7a4a',stoppel:1},fesiedlerin:{f:'mittel',auge:'weich',iris:'#5a7a9a',hut:'kopftuch',punkt:'#e8e0c8'}});
LK.febaecker.h={t:'hut',c:'#f4f0e8'};LK.fesiedlerin.h={t:'hut',c:'#8aa0b8'};
const FE_LEUTE=['feblasius','fehubert','feselma','feferdl','feannegret','fephilipp','fegesine','feemmi','fepaul','ferufus','feadelgund','febaecker','fesiedler','fesiedlerin'];
for(const k of FE_LEUTE)nfAnmelden(k);

/* ---------- Dinge auf dem Festplatz ---------- */
const FE_BUNT=['#ffd860','#ff8a5a','#8ad8ff','#ffb0d0','#a8f0a0'];
// Papierlaterne: Mitte (x,y), Größe r, Zeichen darauf
function feLampion(R,x,y,r,c,hell=1){
  for(let j=-r;j<=r;j++){const q=Math.max(1,Math.round(Math.sqrt(r*r-j*j*.8)));R(x-q-1,y+j,q*2+2,1,'#1a1020');R(x-q,y+j,q*2,1,c);R(x-(q*.5|0),y+j,Math.max(1,q),1,hell?'#fff4c8':c);if(j%3===0)R(x-q,y+j,q*2,1,'rgba(120,50,20,.35)')}
  R(x-2,y-r-1,4,1,'#3a2414');R(x-1,y+r+1,2,2,'#3a2414')}
Object.assign(ORT_BILD,{
  // Bühne vor der Kathedrale: fünf Felder breit
  febuehne(R,x,y){const K='#1a1020',b=80;R(x-1,y+2,b+2,15,K);R(x,y+3,b,5,'#b07a44');for(let i=0;i<b;i+=10)R(x+i,y+3,1,5,'#8a5a30');R(x,y+3,b,1,'#dca868');R(x,y+8,b,8,'#6a2430');
    for(let i=0;i<b;i+=8){R(x+i,y+8,4,8,'#8e3040');R(x+i,y+8,1,8,'#b04a54')}for(let i=4;i<b;i+=12)R(x+i,y+9,3,3,'#f0c850');
    for(const a of[-1,b-3]){R(x+a,y-34,4,38,K);R(x+a+1,y-34,2,37,'#a87a48')}
    R(x-1,y-37,b+2,7,K);for(let i=0;i<b;i++)R(x+i,y-36,1,4+Math.round(Math.abs(Math.sin(i*Math.PI/16))*2),(i>>3)&1?'#c83c48':'#f0e4c8');R(x+34,y-42,12,9,K);R(x+35,y-41,10,7,'#f0c850');R(x+38,y-39,4,3,'#fff4c0');
    for(let i=0;i<7;i++){const c=FE_BUNT[i%5];R(x+7+i*11,y-29+(i%2),3,4,K);R(x+7+i*11,y-28+(i%2),3,2,(now/420+i|0)%4?c:'#fff8e0')}},
  // Kasperltheater, zwei Felder breit
  fetheater(R,x,y){const K='#1a1020';R(x,y-32,32,48,K);R(x+1,y-31,30,46,'#6a3a8a');for(let i=1;i<30;i+=6)R(x+i,y-4,3,19,'#8a54ac');R(x+1,y-6,30,3,'#f0c850');R(x+4,y-25,24,18,K);R(x+5,y-24,22,16,'#2a1c44');
    for(const[a,w]of[[5,4],[23,4]])for(let j=0;j<16;j++)R(x+a+(a<9?0:(j>9?1:0)),y-24+j,w-(j>9?1:0),1,j&1?'#c83c48':'#a82c3a');
    R(x-2,y-38,36,8,K);for(let i=0;i<34;i++)R(x-1+i,y-37,1,5,(i>>2)&1?'#f0e4c8':'#c83c48');R(x+13,y-43,6,6,K);R(x+14,y-42,4,4,'#f0c850');
    const q=Math.sin(now/300);R(x+11,y-14+Math.round(q),4,6,'#e8c040');R(x+12,y-17+Math.round(q),2,3,'#f4d0ae');R(x+18,y-13-Math.round(q),4,5,'#1a0c28');R(x+19,y-16-Math.round(q),2,3,'#1a0c28');R(x+19,y-15-Math.round(q),1,1,'#ff4a5a')},
  // Wurfbude, drei Felder breit
  febude(R,x,y){const K='#1a1020';R(x-1,y-26,50,42,K);R(x,y-25,48,24,'#2e2440');for(const yy of[-13,-4])R(x+2,y+yy,44,2,'#8a5a30');
    for(let i=0;i<4;i++){const a=x+4+((now/70+i*12)%46|0);if(a<x+43){R(a,y-20,4,7,'#0e0818');R(a+1,y-22,2,2,'#0e0818');R(a+1,y-21,1,1,'#ff4a5a')}}
    R(x+21,y-12,5,8,'#0e0818');R(x+22,y-15,3,3,'#0e0818');R(x+21,y-15,5,1,'#4a3a5a');R(x+27,y-9,3,5,'#0e0818');R(x+26,y-9,1,1,'#0e0818');
    R(x-1,y+1,50,15,K);R(x,y+2,48,3,'#c89a62');R(x,y+5,48,10,'#3a6a8a');for(let i=0;i<48;i+=8)R(x+i,y+5,4,10,'#f0e4c8');for(let i=0;i<4;i++){R(x+5+i*5,y-1,4,4,K);R(x+6+i*5,y,2,2,'#e0503c')}
    for(let j=0;j<8;j++)for(let i=0;i<52;i++)R(x-2+i,y-34+j,1,1,j===7?K:((i+j)>>2)&1?'#f0e4c8':'#3a78a8')},
  // Fass mit Würsten auf dem Rost
  ferost(R,x,y){const K='#1a1020';R(x+1,y+3,14,12,K);R(x+2,y+4,12,10,'#4a4a56');R(x+2,y+4,12,2,'#ff8a30');R(x,y+1,16,3,K);for(let i=0;i<4;i++){R(x+1+i*4,y,3,3,'#a8442e');R(x+1+i*4,y,3,1,'#d87a50')}
    for(let i=0;i<3;i++){const k=(now/1500+i/3)%1;g.globalAlpha=.4*(1-k);R(x+5+i*3+Math.round(Math.sin(k*6+i)*2),y-2-k*18|0,2,2,'#e8e0f0')}g.globalAlpha=1},
  fewurst(R,x,y,e){R(x+3,y+9,10,5,'#1a1020');R(x+4,y+10,8,3,'#e8e0d0');if(e.an)for(const a of[4,8]){R(x+a,y+7,4,3,'#1a1020');R(x+a,y+7,4,2,'#b8502e');R(x+a,y+7,3,1,'#e08a58')}},
  // Tisch mit Papierlaternen
  fetisch(R,x,y){const K='#1a1020';R(x-1,y+4,34,12,K);R(x,y+5,32,3,'#c89a62');R(x,y+8,32,7,'#7e5434');for(const[a,c]of[[5,'#ffb04a'],[13,'#ff8a5a'],[21,'#ffd060'],[28,'#ff9ab0']])feLampion(R,x+a,y+0,3,c)},
  felampe(R,x,y,e){const c=FE_BUNT[e.x%5];R(x+7,y-14,2,30,'#1a1020');R(x+7,y-13,1,28,'#8a6a40');feLampion(R,x+8,y-15,5,c)},
  // Kleine Laterne: am Ufer des Brunnens, brennend oder zertreten
  felaterne(R,x,y,e){if(e.kaputt){R(x+3,y+11,10,3,'#1a1020');R(x+4,y+11,4,2,'#d8a060');R(x+9,y+12,3,1,'#b88040');R(x+6,y+10,1,2,'#5a3a20');return}feLampion(R,x+8,y+9,4,e.an?'#ffb04a':'#c8a878',e.an)},
  // Der kleine Schatten mit seiner Laterne: reicht Kael nur bis zum Gürtel
  feschatten(R,x,y){const D='#07020d',L='#2a1440',h=Math.round(Math.sin(now/600)*.6),u=y+h;
    R(x+4,u+3,1,3,D);R(x+10,u+3,1,3,D);R(x+4,u+5,7,5,D);R(x+5,u+6,5,3,L);R(x+3,u+9,8,5,D);R(x+4,u+10,5,3,L);R(x+4,y+13,2,2,D);R(x+8,y+13,2,2,D);
    R(x+5,u+7,1,1,'#ff4a5a');R(x+7,u+7,1,1,'#ff4a5a');for(let i=0;i<3;i++)R(x+3+i*3+((now/160+i|0)%2),y+14-((now/160+i|0)%3),1,1,'#4b206b');feLampion(R,x+4,u+11,2,'#ffb04a')},
  festrohkael(R,x,y){const K='#1a1020';R(x+7,y-6,2,22,'#6a4a2a');R(x+2,y-4,12,14,K);R(x+3,y-3,10,12,S&&S.fem?'#d8c8e0':'#d8d8e4');for(const a of[3,6,9,12])R(x+a,y+8,1,4,'#d8b860');R(x-2,y-2,4,3,'#d8b860');R(x+14,y-2,4,3,'#d8b860');
    R(x+4,y-14,8,10,K);R(x+5,y-13,6,8,'#e8cc80');R(x+5,y-14,6,3,S&&S.fem?'#d87c34':'#e8c04a');R(x+6,y-9,1,1,K);R(x+9,y-9,1,1,K);R(x+7,y-7,3,1,'#a84a3a');R(x+6,y,4,4,'#f0c850')},
  // Lichterkette im eigenen Lager
  fekette(R,x,y){const b=64;for(const a of[0,b-2]){R(x+a,y-20,3,36,'#1a1020');R(x+a,y-20,2,35,'#8a6a40')}
    for(let i=0;i<=b;i++)R(x+i,Math.round(y-18+Math.sin(i/b*Math.PI)*8),1,1,'#3a2a3a');for(let i=0;i<8;i++){const a=5+i*7.6|0,h=Math.round(y-17+Math.sin(a/b*Math.PI)*8),c=FE_BUNT[i%5];R(x+a-1,h,4,5,'#1a1020');R(x+a,h+1,2,3,(now/500+i|0)%5?c:'#fff8e0')}}
});
Object.assign(LI_DING,{febuehne:[70,'255,196,110',40,-14,.6],fetheater:[44,'255,190,120',16,-12,.5],febude:[48,'255,206,140',24,-10,.5],ferost:[44,LI_FEUER,8,4,.7],fetisch:[46,'255,190,90',16,0,.7],felampe:[40,'255,206,120',8,-14,.6],fekette:[48,'255,200,120',32,-8,.5]});
for(const k of['fewurst','felaterne'])LI_FLACH.add(k);

/* ---------- Lichterketten über dem Platz, Feuerwerk am Himmel ---------- */
// Seile von Punkt zu Punkt (in Bildpunkten der Karte)
const FE_SEIL=[[104,140,216,96],[216,96,328,140],[24,104,104,140],[328,140,412,104],[104,236,216,262],[216,262,328,236],[48,196,104,236],[328,236,392,196]];
const FE={feuer:null,nox:null,hell:0};
function feLichter(ox,oy){
  const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};let n=0;
  for(const[a,b,c,d]of FE_SEIL){const l=Math.hypot(c-a,d-b),t=Math.ceil(l/2),y=k=>b+(d-b)*k+Math.sin(k*Math.PI)*l*.09;
    for(let i=0;i<=t;i++){const k=i/t;R(Math.round(a+(c-a)*k-ox),Math.round(y(k)-oy)-22,1,1,'#2a2034')}
    const m=Math.round(l/13);for(let i=1;i<m;i++){const k=i/m,x=Math.round(a+(c-a)*k-ox),q=Math.round(y(k)-oy)-21,f=FE_BUNT[n++%5];if(x<-12||x>W+12||q<-12||q>H+12)continue;const an=.55+.3*Math.sin(now/500+n*2.3);
      g.globalCompositeOperation='lighter';g.globalAlpha=an*.5;g.drawImage(liSchein(feRgb(f)),x-10,q-8,22,22);g.globalCompositeOperation='source-over';g.globalAlpha=1;R(x-1,q,4,5,'#1a1020');R(x,q+1,2,3,f);R(x,q+1,1,1,'#fffbe8')}}
}
const feRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join();
// Eine Rakete steigt auf und zerplatzt; Farbe und Form wechseln
function feRakete(t0,x,y,c,art){return{t0,x,y,c,art,p:Array.from({length:art===2?40:30},(_,i)=>{const n=art===2?40:30,a=i/n*Math.PI*2,r=art===1?28*(i%2?1:.55):art===2?30+Math.sin(i*2.5)*4:24+(i*7%11);return[Math.cos(a)*r,Math.sin(a)*r]})}}
function feFeuerwerk(){
  const F=FE.feuer;if(!F)return;
  if(!F.aus&&now>F.next){F.next=now+rnd(260,760);const n=F.n++;F.l.push(feRakete(now,rnd(30,W-30),rnd(26,96),FE_BUNT[n%5],n%3));feKnall(n)}
  F.l=F.l.filter(r=>now-r.t0<2300);FE.hell=0;
  g.save();g.globalCompositeOperation='lighter';
  for(const r of F.l){const t=(now-r.t0)/1000;
    if(t<.55){const k=t/.55,y=H+(r.y-H)*(1-(1-k)*(1-k));g.fillStyle='#ffe8b0';for(let i=0;i<7;i++){g.globalAlpha=1-i/7;g.fillRect(Math.round(r.x+Math.sin(i+k*9)*.8),Math.round(y+i*3),1,3)}continue}
    const k=(t-.55)/1.75,a=1-k,e=1-Math.pow(1-Math.min(1,k*1.6),3);FE.hell=Math.max(FE.hell,.5*Math.max(0,1-k*3));
    g.globalAlpha=a*.7;const q=70*(1-k*.4);g.drawImage(liSchein(feRgb(r.c)),r.x-q,r.y-q,q*2,q*2);
    for(let i=0;i<r.p.length;i++){const[dx,dy]=r.p[i];for(let s=0;s<4;s++){const u=Math.max(0,e-s*.07);g.globalAlpha=Math.max(0,a*(1-s*.24)*((now/60+i|0)%4||k<.5?1:.3));g.fillStyle=s?r.c:'#fffbe8';g.fillRect(Math.round(r.x+dx*u),Math.round(r.y+dy*u+k*k*20),k<.4?2:1,k<.4?2:1)}}}
  g.restore();
  if(FE.hell>0){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,230,200,${FE.hell*.16})`;g.fillRect(0,0,W,H);g.restore()}
}
function feKnall(n){
  if(muted||!OPT.sfx||!AC||AC.state!=='running'||!NZ)return;
  try{const t=AC.currentTime+.55,v0=VOL[OPT.sfx],s=AC.createBufferSource();s.buffer=NZ;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(90,t+.7);
    const v=AC.createGain();v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(.16*v0,t+.01);v.gain.exponentialRampToValueAtTime(.0001,t+.8);s.connect(f).connect(v).connect(AC.destination);s.start(t);s.stop(t+.9);
    const o=AC.createOscillator(),q=AC.createGain();o.type='sine';o.frequency.setValueAtTime(500+n%4*90,t-.5);o.frequency.exponentialRampToValueAtTime(1500,t-.06);q.gain.setValueAtTime(.012*v0,t-.5);q.gain.exponentialRampToValueAtTime(.0001,t);o.connect(q).connect(AC.destination);o.start(t-.5);o.stop(t)}catch(e){}}
const feFeuerAn=()=>{UI.classList.add('fefeuer');FE.feuer={n:0,next:0,l:[]}},feFeuerAus=()=>{const F=FE.feuer;if(!F)return;F.aus=1;UI.classList.remove('fefeuer');setTimeout(()=>{if(FE.feuer===F){FE.feuer=null;FE.hell=0}},2400)};
{const alt=drawNight;drawNight=function(ox,oy){alt(ox,oy);if(S&&S.map==='lichterfest'){feLichter(ox,oy);feFeuerwerk()}}}

/* ---------- Bühnenbilder über der Karte (Puppenspiel, Laternen, Spiele) ---------- */
// Eine Leinwand oben im Bild; mal(x, R, t) zeichnet jedes Bild. Rückgabe: {d, x, weg()}
function feBild(w,h,mal,cls=''){
  const d=el('fekino '+cls,`<canvas width="${w}" height="${h}"></canvas>`),x=d.firstChild.getContext('2d'),t0=performance.now();x.imageSmoothingEnabled=false;
  const R=(a,b,c,e,f)=>{x.fillStyle=f;x.fillRect(Math.round(a),Math.round(b),Math.round(c),Math.round(e))},o={d,x,R,an:1,weg(){o.an=0;d.remove()}};
  const lauf=()=>{if(!o.an)return;x.globalAlpha=1;mal(x,R,(performance.now()-t0)/1000,o);requestAnimationFrame(lauf)};requestAnimationFrame(lauf);return o}

// Puppenspiel: st = {held:x, schatten:[x…], licht, sonne, lach}
function fePuppen(st){
  const F=S.fem?'#d87c34':'#e8c04a';
  return feBild(200,96,(x,R,t)=>{
    R(0,0,200,96,'#2a1c44');for(let i=0;i<24;i++)R((i*37)%196,(i*23)%56,1,1,i%3?'#8a7ac8':'#fff0c0');
    for(const[a,b,c]of[[18,58,26],[52,62,20],[128,60,24],[160,56,28]]){R(a,b,c,26,'#4a3428');R(a+2,b+3,c-4,23,'#6a4a34');for(let j=0;j<9;j++)R(a-3+j,b-9+j,c+6-j*2,1,'#c89a4a');R(a+c/2-3,b+11,6,7,'#ffd070')}
    R(0,78,200,18,'#3a5a34');for(let i=0;i<200;i+=6)R(i,77+(i%4),3,2,'#54803e');
    // Papiersonne am Faden
    const sy=st.sonne?18:-20;st.sy=(st.sy??-20)+(sy-(st.sy??-20))*.06;R(99,0,1,Math.max(0,st.sy-8),'#e8dcc0');for(let i=0;i<8;i++){const a=i*Math.PI/4+t*.3;R(99+Math.cos(a)*13,st.sy+Math.sin(a)*13,2,2,'#f0c850')}for(let j=-8;j<=8;j++){const q=Math.sqrt(64-j*j);R(100-q,st.sy+j,q*2,1,j<-2?'#ffe888':'#f0c040')}
    const zit=st.lach?Math.sin(t*26)*1.2:0;
    // Schatten: Lumpen auf Stöcken, sie halten die Hände hoch
    st.schatten.forEach((s,i)=>{s.nx=(s.nx??s.x)+(s.x-(s.nx??s.x))*.08;s.r=(s.r||0)+((s.um?1:0)-(s.r||0))*.08;const a=s.nx,b=58+Math.sin(t*5+i*2)*(s.um?0:1.5)+s.r*22,k=s.klein?.7:1;R(a,b+18*k,1,30,'#8a6a40');
      R(a-6*k,b,12*k,19*k,'#120a1c');R(a-4*k,b-8*k,8*k,9*k,'#120a1c');R(a-3*k,b-5*k,2,2,'#ff4a5a');R(a+1*k,b-5*k,2,2,'#ff4a5a');for(let j=0;j<4;j++)R(a-6*k+j*3*k,b+19*k,2,3-(j&1),'#120a1c');
      const h=s.bitte?-9:3;R(a-9*k,b+(h+2)*k,3,7*k,'#120a1c');R(a+6*k,b+(h+2)*k,3,7*k,'#120a1c')});
    // Der Held: Holzkopf, Blechrüstung, viel zu großes Schwert
    if(st.held!=null){st.hx=(st.hx??st.held)+(st.held-(st.hx??st.held))*.07;const a=st.hx+zit,b=48+Math.abs(Math.sin(t*6))*-2;R(a,b+30,2,30,'#8a6a40');R(a-10,b+8,20,24,'#1a1020');R(a-9,b+9,18,22,'#c8d0e0');R(a-9,b+9,5,22,'#eef4ff');R(a-3,b+14,7,7,'#f0c850');R(a-7,b-8,15,17,'#1a1020');R(a-6,b-7,13,15,'#f0c8a0');R(a-6,b-9,13,6,F);R(a-7,b-6,3,8,F);if(S.fem)R(a+5,b-6,3,14,F);
      R(a-3,b-1,2,2,'#2a3a8a');R(a+3,b-1,2,2,'#2a3a8a');R(a-2,b+4,6,1,'#a83a3a');R(a-5,b+2,2,1,'#ff9a8a');R(a+5,b+2,2,1,'#ff9a8a');
      const w=st.hieb?Math.sin(t*11)*.7:-.5;x.save();x.translate(a+11,b+16);x.rotate(w);R(-1,-34,4,32,'#1a1020');R(0,-33,2,31,'#f0f6ff');R(-4,-4,10,3,'#e0a92c');x.restore()}
    // Vorhang
    st.v=(st.v??1)+((st.zu?1:0)-(st.v??1))*.05;const v=Math.round(16+st.v*84);for(const s of[0,1])for(let i=0;i<v;i+=5){const a=s?200-i-5:i;R(a,0,5,96,(i/5)&1?'#a82c3a':'#c83c48');R(a,0,1,96,'#7a1c28')}
    for(let i=0;i<200;i++)R(i,0,1,8+Math.abs(Math.sin(i*Math.PI/20))*5,(i/20|0)&1?'#c83c48':'#a82c3a');for(let i=0;i<10;i++)R(i*20+8,12,4,3,'#f0c850');
    // Köpfe der Zuschauer
    for(let i=0;i<9;i++){const a=8+i*23,b=88+(i%3)*2+(st.lach?Math.abs(Math.sin(t*9+i))*-3:0);x.fillStyle='#0e0818';x.beginPath();x.arc(a,b,7,0,7);x.fill();R(a-9,b+6,18,8,'#0e0818')}
  })}

// Laternen auf dem Wasser: st = {eigen:'sonne'|'zopf'|'haus'|null, klein:0|1|2, viele}
const FE_ZEICHEN={sonne:['..#.#..','.#####.','##...##','.#...#.','##...##','.#####.','..#.#..'],zopf:['.#...#.','..#.#..','...#...','..#.#..','.#...#.','..#.#..','...#...'],haus:['...#...','..###..','.#####.','#######','.#.#.#.','.#.#.#.','.#####.'],fremd:['#..##.#','.##..#.','#..#..#','.#..##.','##.#..#','..#.##.','#.#..#.']};
function feWasser(st){
  const lat=(x,R,a,b,r,c,z,t,i)=>{const q=Math.sin(t*1.3+i)*1.4,k=r/9;x.globalAlpha=.5;x.globalCompositeOperation='lighter';x.drawImage(liSchein('255,170,80'),a-r*4,b-r*4,r*8,r*8);x.globalCompositeOperation='source-over';x.globalAlpha=1;
    for(let j=0;j<r*1.6;j+=2){x.globalAlpha=.42*(1-j/(r*1.6));R(a-r*.7+Math.sin(t*3+j+i)*2,b+r+3+j,r*1.4,1,'#ffc060')}x.globalAlpha=1;R(a-r-2,b+r+q,r*2+4,2,'#4a2e1a');R(a-r-1,b-r+q,r*2+2,r*2,'#1a1020');R(a-r,b-r+1+q,r*2,r*2-2,c);R(a-r+2,b-r+3+q,r*2-4,r*2-6,'#fff0b8');
    if(z&&FE_ZEICHEN[z]){const p=Math.max(1,Math.round(k*1.3)),o=p*3.5;FE_ZEICHEN[z].forEach((l,v)=>[...l].forEach((h,u)=>{if(h!=='#')return;const zit=z==='fremd'?Math.round(Math.sin(t*2+u+v*2)):0;R(a-o+u*p+zit,b-o+v*p+q,p,p,z==='fremd'?'#3a1a4a':'#8a3a1a')}))}};
  return feBild(200,96,(x,R,t)=>{
    const gr=x.createLinearGradient(0,0,0,96);gr.addColorStop(0,'#0c1030');gr.addColorStop(.36,'#1c2a58');gr.addColorStop(.37,'#0e1a3c');gr.addColorStop(1,'#1a3460');x.fillStyle=gr;x.fillRect(0,0,200,96);
    for(let i=0;i<30;i++)R((i*41)%198,(i*17)%30,1,1,(t*2+i|0)%5?'#c8d0ff':'#ffffff');for(let i=0;i<200;i+=2){const h=i%46<22?10+((i/46|0)*5)%9:4;R(i,35-h,2,h,'#0a0c22');if(i%14===4&&h>8)R(i,35-h+4,1,2,'#ffc868')}
    for(let i=0;i<46;i++){const a=(i*53+t*(3+i%4))%210-5,b=38+(i*31)%57;x.globalAlpha=.25;R(a,b,8+i%9,1,'#8ab8f0')}x.globalAlpha=1;
    const V=[[22,44,3],[48,50,4],[80,42,3],[112,47,3],[142,43,3],[170,51,4],[188,45,3],[64,60,5],[134,60,5],[30,66,6],[168,68,6]];V.slice(0,st.viele||11).forEach(([a,b,r],i)=>lat(x,R,a+Math.sin(t*.3+i)*3,b,r,FE_BUNT[(i*3)%5]==='#8ad8ff'?'#ffb060':i%3?'#ff9a4a':'#ffc060',null,t,i));
    if(st.eigen){st.e=Math.min(1,(st.e||0)+.006);lat(x,R,100-st.e*14,84-st.e*18,13-st.e*3,'#ffa040',st.eigen,t,3)}
    if(st.klein===1){st.k=Math.min(1,(st.k||0)+.005);lat(x,R,146-st.k*22,88-st.k*16,9-st.k*1.5,'#ffd070','fremd',t,8)}
    if(st.klein===2){st.k=Math.min(1,(st.k||0)+.03);x.save();x.translate(150,86);x.rotate(.5*st.k);x.globalAlpha=1-.5*st.k;R(-9,-6+st.k*4,18,12-st.k*5,'#1a1020');R(-8,-5+st.k*4,16,10-st.k*5,'#a87848');x.restore();for(let i=0;i<6;i++)R(140+i*4,92-(i%2)*2,2,1,'#6a4a30')}
  })}

/* ---------- Musik ---------- */
{const alt=mkTracks;mkTracks=function(){const TR_=alt();
  const a='G4:1 A4:1 B4:2 D5:2 B4:1 A4:1 G4:2 E4:2 G4:1 A4:1 B4:2 E5:2 D5:1 B4:1 A4:4 G4:1 A4:1 B4:2 D5:2 E5:1 D5:1 G5:2 E5:2 D5:1 B4:1 A4:2 B4:1 A4:1 G4:4 .:2 '
    +'E5:1 F#5:1 G5:2 F#5:1 E5:1 D5:2 B4:2 C5:1 D5:1 E5:2 D5:1 C5:1 B4:2 G4:2 E5:1 F#5:1 G5:2 A5:1 G5:1 F#5:2 D5:2 E5:1 D5:1 B4:2 A4:2 G4:4 .:2',c=chs('G:8 Em:8 C:8 D:8 G:8 C:8 G:4 D:4 G:4 C:8 G:8 C:8 G:8 C:4 D:4 Bm:8 C:4 D:4 G:4');
  TR_.lichterfest={bpm:138,loop:1,v:[V('lead',{w:'square',vol:.03,fx:1,vib:1},sq(a)),V('lead',{w:'triangle',vol:.1,fx:1},sq(a)),V('pad',{vol:.011,cut:900,fx:1},padV(c)),V('bass',{w:'triangle',vol:.16},bassV(c,'0:2 7:2')),V('arp',{w:'triangle',vol:.045,fx:1},arpV(c,'0 2 1 2',4)),V('drum',{vol:.26},drV('k.h.m.h.k.h.m.hh'))]};
  const b='D5:2 G5:1 F#5:1 G5:2 B5:2 A5:1 G5:1 F#5:1 E5:1 D5:4 E5:2 A5:1 G5:1 A5:2 C6:2 B5:1 A5:1 G5:1 F#5:1 G5:4 D5:2 G5:1 F#5:1 G5:2 B5:2 C6:1 B5:1 A5:1 G5:1 E5:4 F#5:2 A5:1 G5:1 F#5:1 E5:1 D5:1 F#5:1 G5:4 G4:2 .:2',d=chs('G:8 D:4 G:4 Am:8 D:4 G:4 G:8 C:8 D:8 G:8');
  TR_.festtanz={bpm:116,loop:1,v:[V('lead',{w:'sawtooth',vol:.03,fx:1,vib:1,cut:2100},sq(b)),V('lead',{w:'triangle',vol:.09,fx:1},sq(b,-12)),V('pad',{vol:.01,cut:900,fx:1},padV(d)),V('bass',{w:'triangle',vol:.18},bassV(d,'0:1 .:1 7:1 .:1')),V('arp',{w:'triangle',vol:.05,fx:1},arpV(d,'. 1 . 2',4)),V('drum',{vol:.42},drV('k.m.k.m.k.m.k.mm'))]};
  return TR_}}
