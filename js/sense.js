// Sunseal · Kaelas Sense: Bilder, Haltung, Schwung, Namen und Techniken
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach monsterbuch.js, vor start.js).
/* Spielt man Kaela, sind alle Schwerter der Hauptfigur Sensen. Es bleiben dieselben Stücke mit denselben Werten
   (EQ-Schlüssel), nur Name und Bild wechseln. Darum passen alte Spielstände ohne Umbau.
   Trägt ein anderer aus der Gruppe das Stück, ist es wieder ein Schwert (eqName, lookOf in daten.js).
   SENSE[id] = {n Name, v Bild}. Fehlt n, passt der alte Name. Ein neues Schwert für Kael braucht hier einen Eintrag. */

/* ---------- Zeichnen ---------- */
// Aufrecht gemalt wie ein Stab: Hand bei 3.5/19.5, Blatt oben nach vorn (links), Schneide unten.
// l Länge, b Breite, h Höhe des Bogens, f wie tief die Spitze fällt, y Ansatz am Schaft
function seKurve(o,q){const y0=o.y==null?-8:o.y,oben=y0-(o.h==null?4:o.h)*4*q*(1-q)*(1.25-q*.5)+(o.f==null?8:o.f)*q*q,w=(o.b||5.4)*(q<.12?.72+q*2.3:Math.pow(1-(q-.12)/.88,.72));return[oben,w]}
function seBlatt(M,o){const l=o.l||20,r=smR(o.c),r2=o.bis&&smR(o.bis);
  for(let i=0;i<=l;i++){const q=i/l,x=4-i,[a,w0]=seKurve(o,q);let w=w0;
    if(o.zahn&&i>3)w+=(i%4<2?.9:-.5)*(1-q*.6);if(o.welle)w+=Math.sin(i*1.05)*1.1*(1-q*.5);
    const u=Math.round(a),z=Math.max(u+(q<.96?1:0),Math.round(a+w));
    for(let y=u;y<=z;y++){const e=(y-u)/Math.max(1,z-u);let t=y===u?5:y===z?6:e<.36?3:e<.5?1:4,c=(t===6&&o.edge)||null;
      if(!c&&o.rune&&i>2&&i<l*.72&&i%4<2&&t===1)c=o.rune;
      if(!c&&o.glut&&gbZ(x>>1,y)>.78)c=o.glut;
      M.p(x,y,c||(r2?gbMix(r[t],r2[t],Math.round(q*6)/6):r[t]))}}}
function seSchaft(M,o){const r=smR(o.s||'#6a4426','#140c20'),g=o.g||smGold,y0=o.y==null?-8:o.y,w=smR(o.w||'#3a2030','#140c20');
  for(let y=y0;y<32;y++){const k=(y*7)%11===0?1:0;M.p(3,y,r[5-k]);M.p(4,y,r[2-k])}
  for(let y=15;y<24;y++){M.p(3,y,w[y&1?5:3]);M.p(4,y,w[y&1?2:1])}
  for(const y of[14,24])M.p(2,y,g[4],4,1);
  M.p(2,29,g[5],2,1);M.p(4,29,g[2],2,1);M.s([[3.5,30,1],[3.5,33,.4]],g,{rand:1,h:.6})}
// Beschlag, der Blatt und Schaft hält
function seKopf(M,o){const g=o.g||smGold,y=o.y==null?-8:o.y;
  if(o.dorn!==0)M.s([[4.6,y+2,1.3],[7.4,y+.6,1],[10,y-2.4,.4]],o.dornC?smR(o.dornC):g,{rand:1,h:.56});
  M.k(3.6,y+1.8,2.1,2.4,g,{rand:1,h:.62});M.s([[3.5,y-.6,1.2],[3.5,y-3.6,.4]],g,{rand:1,h:.6});M.s([[2,y+6,.7],[5.2,y+6,.7]],g,{rand:1});
  if(o.gem){M.k(3.4,y+1.8,1.1,1.2,smR(o.gem,'#2a1020','#ffffff'),{h:.62});M.p(3,y+1,'#ffffff')}}
SW_ART.sense=function(M,v){const m=SE_MEHR[v.m]||{};if(m.hinten)m.hinten(M,v);seSchaft(M,v);seBlatt(M,v);seKopf(M,v);if(m.vorn)m.vorn(M,v)};
SM_HOCH.add('sense');
// Schmuck einzelner Sensen
const SE_MEHR={
  aehre:{vorn(M){for(const y of[-1,2,5])M.k(6.4,y,1.5,1,smR('#ffd860','#8a4a10','#fffbe0'),{rand:1,h:.64});M.s([[4.6,8,.8],[6.6,10.6,.8],[6.4,13,.4]],smR('#2b49b8'),{rand:1,h:.6})}},
  band:{vorn(M,v){const r=smR(v.tuch);M.s([[4.4,0,1.2],[7.4,2,1.3],[10.4,1,.5]],r,{rand:1,h:.58});M.s([[4.4,1,1],[7,5,1.1],[8.6,8.4,.4]],r,{rand:1,h:.5})}},
  feder:{vorn(M){const f=smR('#eef4ff','#4a5a8a','#ffffff');for(const[x,y]of[[9,1],[9.6,4.4],[7.6,7.4]])M.s([[4.4,-1,.9],[(4.4+x)/2+.4,y*.5,1.3],[x,y,.4]],f,{rand:1,h:.6})}},
  greif:{vorn(M){const f=smR('#c08a3a','#4a2010','#fff0b8');for(const[x,y]of[[11,-12],[13,-8],[11.6,-4]])M.s([[4.6,-6,1.2],[(4.6+x)/2,(y-6)/2-1,1.5],[x,y,.4]],f,{rand:1,h:.6});M.k(3.2,-7,2.6,2.4,smR('#f0e6cc'),{rand:1,h:.62});M.p(2,-8,'#3a1a10')}},
  sonne:{vorn(M){for(let i=0;i<10;i++){const a=i*Math.PI/5+.2,l=i&1?4.6:6.4;M.s([[3.5,-6,1.2],[3.5+Math.cos(a)*l,-6+Math.sin(a)*l,.4]],smGold,{h:.62})}M.k(3.5,-6,3,3,smGold,{rand:1,h:.6});M.k(3.3,-6.3,1.6,1.6,smR('#fff0a0'),{h:.62});M.p(2,-8,'#ffffff')}},
  eis:{vorn(M){for(const[a,b,x,y]of[[5,-7,10,-13],[5,-6,11.4,-7],[5,-4,9,-1]])M.v([[a-1,b-1.2],[a+1,b+1.4],[x,y]],smR('#a0dcf8','#2a5a9a','#ffffff'),{rand:1,h:.72,vx:.4})}},
  schatten:{vorn(M,v){const f=smR('#4a3468','#0a0414','#c8a0ff');for(const[x,y]of[[11,-13],[12.6,-7],[9.6,-1]])M.s([[4.4,-6,1.3],[(4.4+x)/2+1,(y-6)/2,1.1],[x,y,.4]],f,{rand:1,h:.56});M.k(3.4,-6.2,1.7,1.4,'#12081c');M.p(3,-6,v.glow||v.gem,2,1)}},
  richt:{vorn(M,v){M.k(3.6,-6.4,2.8,2.7,smBein,{rand:1,h:.62});M.v([[2,-4.4],[5.4,-4.4],[5,-1.6],[2.4,-1.6]],smBein,{h:.56});for(const x of[2,4])M.p(x,-7,'#1a0c20',1,2),M.p(x,-6,v.glow);for(const y of[2,4,6])M.k(6.4,y,.9,.9,smStahl,{rand:1,h:.6})}},
  drache:{vorn(M){for(const[a,x,y]of[[-8,9,-14],[-5,11,-8],[-2,9,-1]])M.s([[4.4,a,1.4],[(4.4+x)/2+.6,(a+y)/2,1.1],[x,y,.4]],smBein,{rand:1,h:.64});M.p(2,-7,'#ffd060',2,1)}},
  mond:{vorn(M,v){M.s([[9.6,-12.6,.4],[12.4,-9,1.1],[12,-4.6,1.3],[8.4,-2,1.1],[5,-3,.5]],smR(v.mond,'#3a2a70','#ffffff'),{rand:1,h:.64})}},
  dorn:{hinten(M){for(const[y,s]of[[27,1],[11,-1],[8,1],[1,-1]])M.s([[3.5,y,.8],[3.5+s*3.8,y-1.6,.4]],smR('#a8e07a','#1c3a10'),{rand:1})},vorn(M){const l=smR('#5a9a3a');for(const[x,y]of[[6.6,1],[.6,4],[6.4,10],[.8,26]])M.k(x,y,1.9,1.1,l,{rand:1,h:.62});M.s([[5,0,.6],[1.6,3,.6],[5,7,.6],[1.8,11,.6]],l,{h:.5})}},
  himmel:{vorn(M,v){M.s([[4.6,-6,1.1],[8,-9,.9],[7,-11,.8],[11,-15,.4]],smR(v.glow,'#1a5a9a','#ffffff'),{rand:1,h:.66});M.s([[4.6,-4,1],[8,-4,.8],[8,-2,.7],[12,-1,.4]],smR(v.glow,'#1a5a9a','#ffffff'),{rand:1,h:.62})}},
  finster:{vorn(M,v){for(let i=0;i<12;i++){const a=i*Math.PI/6;M.s([[3.5,-6,1],[3.5+Math.cos(a)*(i&1?5:7),-6+Math.sin(a)*(i&1?5:7),.4]],smR('#ff9a2a','#5a1a08','#fff0a0'),{h:.62})}M.k(3.5,-6,3.2,3.2,'#0a0610');M.p(1,-8,v.glow,2,1);M.p(1,-7,v.glow)}}
};

/* ---------- Alle Sensen ---------- */
const SE_STAHL=smR('#9aa2b4'),SE_NACHT=smR('#5a4a78','#0a0414','#d8c0ff');
const SENSE={
  gbstilleswasser:{v:{c:'#3a4c70',edge:'#e8fbff',bis:'#8ab8d8',l:22,b:5.4,welle:1,s:'#1c2438',g:'S',gem:'#c8f0ff',rune:'#c8f0ff',fx:'#c8f0ff',dorn:0}},
  ordensschwert:{n:'Erntesense',v:{c:'#f0cc68',edge:'#fffbe0',l:18,b:4.8,s:'#a8743c',w:'#2b49b8',m:'aehre',dorn:0}},
  rittersaebel:{n:'Rittersense',v:{c:'#d8dee8',l:19,b:4.6,s:'#7a5634',w:'#8a2430'}},
  langschwert:{n:'Stahlsense',v:{c:'#dfe6ee',l:21,b:5,s:'#5a4432',g:'S'}},
  ordensrapier:{n:'Federsense',v:{c:'#e8f0fa',l:21,b:3.6,h:5,s:'#e0d8c8',m:'feder',fx:'#e0f0ff',dorn:0}},
  soeldnerschwert:{n:'Söldnersense',v:{c:'#b8bcc6',l:18,b:6.4,s:'#4a3222',g:'S',m:'band',tuch:'#7a2a24'}},
  bastardschwert:{n:'Kriegssense',v:{c:'#cfd4dc',l:21,b:6,h:2.6,f:5,s:'#3a2a1a',g:'S',gem:'#c83a3a'}},
  greifenschwert:{n:'Greifensense',v:{c:'#d4d8e0',l:21,b:5.4,s:'#6a2a22',m:'greif',dorn:0,fx:'#ffe0a0'}},
  nordklinge:{n:'Nordsense',v:{c:'#a8d8f4',edge:'#ffffff',l:21,b:5.6,s:'#4a6a9a',g:'S',m:'eis',dorn:0,fx:'#cfe8ff'}},
  runenklinge:{n:'Runensense',v:{c:'#7a98d0',edge:'#e0f0ff',l:21,b:6,s:'#2a3a6a',rune:'#7af0ff',gem:'#7af0ff',fx:'#7af0ff'}},
  flammberge:{n:'Flammensense',v:{c:'#f0a860',bis:'#d83a1c',edge:'#fff0b0',l:21,b:5.6,welle:1,s:'#4a1c14',gem:'#ff6a2a',fx:'#ff8a3a'}},
  daemmerklinge:{n:'Dämmersense',v:{c:'#ffa04a',bis:'#6a3ac0',edge:'#fff0d0',l:22,b:5.4,s:'#3a2a5a',gem:'#ffb050',fx:'#c080ff'}},
  morgenroete:{v:{c:'#ffc0a0',bis:'#ff7a6a',edge:'#fff8e0',l:22,b:5.6,s:'#8a3a2a',rune:'#ffe07a',m:'sonne',dorn:0,fx:'#ff9a5a'}},
  sonnenklinge:{n:'Sonnensense',v:{c:'#ffe07a',edge:'#ffffff',l:22,b:6,s:'#8a2a20',rune:'#e0901c',m:'sonne',dorn:0,fx:'#ffd050'}},
  zweihaender:{n:'Großsense',v:{c:'#d4d8e0',l:25,b:7.4,h:4.6,f:9,s:'#2a1a10',g:'S',fx:'#d0e0ff'}},
  schattenfaenger:{v:{c:'#4a3464',edge:'#c080ff',l:24,b:6.4,h:5,f:10,s:'#1a1024',g:'N',rune:'#b050ff',gem:'#b050ff',m:'schatten',dorn:0,fx:'#b050ff'}},
  richtschwert:{n:'Richtsense',v:{c:'#8a8fa0',edge:'#ffd0d4',l:24,b:7,h:4,f:10,zahn:1,s:'#2a1418',g:'N',rune:'#ff4a5a',m:'richt',dorn:0,fx:'#ff5a6a',glow:'#ff4a5a'}},
  drachenzahn:{v:{c:'#e8d8b0',bis:'#d8481c',edge:'#fff4d0',l:24,b:6.8,h:5,f:10,s:'#5a1a1a',glut:'#ff7a3a',m:'drache',dorn:0,fx:'#ff8a4a'}},
  ordensklinge:{n:'Ordenssense',v:{c:'#eef2fa',edge:'#ffffff',l:23,b:6,s:'#f0ead8',w:'#2b49b8',rune:'#e0a92c',m:'sonne',dorn:0,fx:'#fff4c0'}},
  mondsichelklinge:{n:'Mondsichelsense',v:{c:'#8a90c8',edge:'#f0f2ff',l:23,b:5.8,h:6,f:11,s:'#2a1a40',g:'N',rune:'#d8c0ff',gem:'#b070ff',m:'mond',mond:'#c8ccf0',dorn:0,fx:'#c8b8ff'}},
  dornenklinge:{n:'Dornensense',v:{c:'#8a6238',edge:'#d8f0a0',l:22,b:5.6,zahn:1,s:'#5a3a20',g:'H',gem:'#8ad06a',m:'dorn',dorn:0,fx:'#a8e07a'}},
  schwarzesonne:{v:{c:'#2a1a30',bis:'#0c0812',edge:'#ffb040',l:25,b:7,h:5,f:10,s:'#1a1020',g:'N',glut:'#ff7a1a',m:'finster',dorn:0,fx:'#ff9a2a',glow:'#ffd060'}},
  himmelsspalter:{v:{c:'#58b8f0',edge:'#f0ffff',l:24,b:5.6,h:5,f:9,s:'#e0e8f4',w:'#1c4a8a',g:'S',rune:'#e0ffff',m:'himmel',dorn:0,fx:'#a8f0ff',glow:'#a8f0ff'}}
};
{const art={S:SE_STAHL,N:SE_NACHT,H:smR('#7a5632')};for(const k in SENSE){const v=SENSE[k].v;v.t='sense';if(art[v.g])v.g=art[v.g]}}

/* ---------- Haltung: eine Hand am Schaft ---------- */
// h Hand, a Richtung des Schafts von der Hand zum Blatt (-90 = oben), hinten: Sense liegt hinter dem Körper
const SE_POSE={
  idle:{h:[7,20],a:-24,hinten:1},// eine Hand vorn, das Blatt ruht über der Schulter
  run:{h:[5,20],a:26,dx:-1,hinten:1},wind:{h:[14,10],a:-12,dx:1,hinten:1},strike:{h:[1,18],a:184,dx:-2},
  cast:{h:[3,11],a:-92,dx:-1},victory:{h:[4,6],a:-72},guard:{h:[5,16],a:-126},hurt:{h:[7,21],a:-24,dx:2,hinten:1},kneel:{h:[2,21],a:-94,dy:4}};
// In Laden und Ausrüstung hält sie die Sense aufrecht, damit man sie ganz sieht
const SE_ZEIGEN={h:[3,17],a:-108};
// Der Schwung Bild für Bild: ausholen, über Kopf und Schulter ziehen, tief durchmähen
const SE_SCHWUNG=[{h:[12,13],a:-34,dx:1,hinten:1},{h:[14,9],a:4,dx:2,hinten:1},{h:[8,7],a:-66},{h:[2,10],a:-128,dx:-1},{h:[0,17],a:-178,dx:-2},{h:[3,21],a:-214,dx:-2}];
const seHaelt=u=>{if(!mitSense(u)||u.wolfG)return false;const w=lookOf(u).w;return !!w&&w.t==='sense'};
async function seSchwung(u,dx){
  if(bwDabei(u)){// bewegung.js führt das Blatt; hier nur der Weg des Körpers
    u.pose='wind';await anim(250,k=>{u.ox=dx+9*k},EASE.o);await sleep(70);
    u.pose='strike';sfx('blip');await anim(150,k=>{u.ox=dx+9-20*k},EASE.io);return}
  u.pose='wind';await anim(190,k=>{u.ox=dx+8*k;u.rot=.1*k;u.wa=SE_SCHWUNG[k<.45?0:1]},EASE.o);await sleep(70);
  u.pose='strike';sfx('blip');await anim(150,k=>{u.ox=dx+8-18*k;u.rot=.1-.2*k;u.wa=SE_SCHWUNG[Math.min(5,2+Math.floor(k*4))]},EASE.l);u.wa=SE_SCHWUNG[5]}
// zweiter Hieb: die Sense kommt auf demselben Weg zurück
function seZurueck(u){if(seHaelt(u)&&bwDabei(u))anim(150,(_,k)=>{if(u.pose)u.pose=k<.55?'wind':'strike'},EASE.l);else if(seHaelt(u))anim(130,k=>{if(u.pose==='strike')u.wa=SE_SCHWUNG[Math.max(2,5-Math.floor(k*4))]},EASE.l)}

// Die kleine Holzsense in der Rückblende: liegt im Gras und blinkt wie andere Fundstücke
function seHolz(x,y){const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},k=Math.floor(now/250)%2;
  R(2,14,12,1,'rgba(10,20,10,.35)');for(let i=0;i<10;i++){R(3+i,13-i,2,1,'#6a4420');R(3+i,12-i,1,1,'#b08048')}R(5,9,2,1,'#8a5a2c');
  for(const[a,b,w]of[[8,2,5],[6,3,5],[4,4,4],[3,5,3],[2,6,2],[2,7,1]])R(a,b,w,1,'#d8b47c');for(const[a,b,w]of[[9,3,3],[7,4,2],[5,5,2]])R(a,b,w,1,'#a87a44');
  R(k?14:11,k?6:9,1,1,'#ffffff')}

/* ---------- Bilder für Hiebe und Techniken ---------- */
// Weite, flache Sichel, die von hinten nach vorn durch den Gegner mäht
function seMahd(x,y,r,col,br=11,ms=440,warten=0,rueck=0){tkBogen(x+4,y-2,r,rueck?3.5:-.45,rueck?-.45:3.5,br,col,ms,warten,.42)}
function fxMahd(x,y,col,big){if(tkStumm())return;seMahd(x,y,big?36:29,col,big?11:8,big?420:340);burst(x,y+4,big?14:8,['#ffffff',col],{ang:Math.PI,spread:.9,vmin:40,vmax:big?170:120,g:120})}
// Halme aus Licht wachsen um den Gegner und fallen, sobald die Sense durchgeht
function seHalme(x,f,b,ms,schnitt,F=['#ffc030','#fff0a8'],n=13,warten=0){const P=tkRnd(n,i=>[(i/(n-1)*2-1)*b+rnd(-2,2),rnd(-5,4),rnd(17,27),rnd(0,6)]);
  tkBild(ms,k=>{const wachs=EASE.o(ulK(k,0,schnitt*.7)),q=ulK(k,schnitt,1);
    for(const[d,e,h,p]of P){const X=x+d,Y=f+e,H_=h*wachs,w=Math.sin(now/170+p)*1.6;g.lineWidth=1.4;g.strokeStyle=F[0];g.globalAlpha=q>0?1-q:.95;
      const stumpf=q>0?H_*.3:H_;g.beginPath();g.moveTo(X,Y);g.lineTo(X+w*stumpf/h,Y-stumpf);g.stroke();
      g.save();g.translate(X+w-q*(26+p*5),Y-H_*.3+(q>0?-26*q+58*q*q:0));g.rotate(-q*(2.2+p*.3));if(q>0){g.beginPath();g.moveTo(0,0);g.lineTo(0,-H_*.7);g.stroke()}
      const o=-H_*.7;for(let j=0;j<3;j++)for(const s of[-1,1])ulVieleck([[0,o+j*3],[s*2.6,o+j*3-2.4],[0,o+j*3-4]],F[1]);g.restore()}},{warten})}
// Fliegende Sichel, die sich um sich selbst dreht
function seFlug(x,y,r,F){const w=-now/38;g.globalAlpha=.35;ulKreis(x,y,r*1.25,F[0],.22);for(const d of[.9,.45]){g.globalAlpha=.3;ulSichel(x,y,r,w+d,F[0])}g.globalAlpha=1;ulSichel(x,y,r,w,F[0]);ulSichel(x,y,r*.82,w,F[1])}
const seWurf=(col,F,grund)=>({col,z:8,vor(z){if(grund)tkGrund(grund,.45,1500);tkBild(420,k=>{const[x,y]=pC(z.u);seFlug(x-14,y-22,4+12*EASE.o(k),F)});return 380},
  orb(a,b,q){const A=[a[0]-14,a[1]-22],p=q*q;tkSchweif(A,b,p,16,5,F);seFlug(...tkFlug(A,b,p,16),16,F)},
  // trifft und kehrt im Bogen zu Kaela zurück
  trifft(t,x,y,n,z){const E=pC(z.u);seMahd(x,y,36,F[0],11,460);tkHieb(x,y,-.7,34,F[0],4,420,70);tkStern(x,y,34,F[0],10,440);tkRing(x,y,34,F[0],460,1,4);tkFunken(x-6,y,28,F,{ang:Math.PI,spread:.8,vmin:60,vmax:210,g:60});
    tkBild(520,k=>{const p=EASE.io(k);g.globalAlpha=1;seFlug(...tkFlug([x,y],[E[0]-8,E[1]-8],p,-26),16*(1-ulK(k,.75,1)*.8),F)},{warten:120})}});
// Nur für Kaela; was hier fehlt, sieht aus wie bei Kael (TK in techniken.js)
const SE_TK={
  licht:{anlauf(z){tkMit(z.u,'#ffd050');const[x,f]=eF(z.t);seHalme(x,f,20+z.t.s*7,1300,.54)},
    trifft(t,x,y){const f=eF(t)[1];seMahd(x,y+4,44+t.s*3,'#ffc030',14,520);tkBogen(x+4,y,26,-2.3,1.1,7,'#ffe07a',420,60);tkGlanz(x,y,44,'#ffd050',480,.55);tkRing(x,f,50,'#ffc040',560,.32,4);tkFunken(x,y,26,GOLD,{ang:Math.PI,spread:1,vmin:50,vmax:170,g:110})}},
  sonnenspeer:seWurf('#ffe07a',['#ffb820','#fffbe0','#ff9a30']),
  mondspeer:seWurf('#a890ff',['#8a6af0','#f4f0ff','#5a3aa0'],'#0a0828'),
  mondsichel:{anlauf:TK.mondsichel.anlauf,heilt:TK.mondsichel.heilt,trifft(t,x,y,n,z){if(n)seZurueck(z.u);seMahd(x,y,40,n?'#c8b0ff':'#8a70f0',13,480,0,n);tkBild(640,k=>{g.globalAlpha=.7*(1-ulK(k,.35,1));ulSichel(x,y-14,12+k*10,(n?2.6:-.4)+k*(n?-.8:.8),'#ece8ff')},{hell:1});tkFunken(x,y,20,MONDF,{vmax:130,g:30})}},
  schattenhieb:{anlauf:z=>tkMit(z.u,'#7a4ad0'),trifft(t,x,y){tkGrund('#080418',.4,800);seMahd(x,y,42,'#6a3ac0',14,500);seMahd(x+2,y+4,34,'#b090ff',7,420,170,1);tkWolke(x,y+4,13+t.s*3,['#0c0618','#2a1650','#6a48b0'],760,7);tkFunken(x,y,22,['#1a0e30','#8a5ad0','#ece8ff'],{vmax:140,vy:-30,g:30})}},
  rankenhieb:{anlauf(z){tkMit(z.u,'#8ad06a');const[x,f]=eF(z.t);seHalme(x,f,20+z.t.s*7,1300,.54,['#5a9a3a','#c8f08a'])},trifft(t,x,y,n,z){seMahd(x,y+3,44,'#7ac84a',13,500);const f=eF(t)[1];for(let i=0;i<4;i++){const v=i<2?-1:1,h=i%2?26:16;tkRanke(q=>[x+v*q*(20+t.s*4),y+(i%2?6:-4)-Math.sin(q*Math.PI*.8)*h*(i%2?-.4:1)],760,{br:3.4,warten:60+i*35})}tkRing(x,f,34,'#8ad06a',560,.32,3);tkFunken(x,y,20,['#8ad85a','#d8f0a0','#5a8a3a'],{vmax:130,vy:-30,g:90})}}
};

/* ---------- Ultimate „Sonnenernte“: gleiche Stärke wie Kaels Sonnenurteil ---------- */
// Ein Feld aus Licht wächst unter der aufgehenden Sonne, dann fährt eine einzige riesige Sense hindurch.
async function seErnte(u){
  const ens=aliveEn(),[mx,my]=ulMitte(ens),feld=Array.from({length:150},(_,i)=>[(i*47)%340-10,UL_BODEN+4+(i*31)%92,rnd(0,6)]).sort((a,b)=>a[1]-b[1]);let ab=0;
  ulBuehne(4500,['#1c0826','#6a1c1c','#e87820'],['#7a4410','#1c0a10'],(k,a)=>{const q=EASE.o(ulK(k,.03,.36));
    g.save();g.globalCompositeOperation='lighter';g.translate(104,118-q*70);g.rotate(now/5000);for(let i=0;i<14;i++){g.rotate(Math.PI/7);g.globalAlpha=a*.16;ulVieleck([[0,0],[-22,-260],[22,-260]],'#ffd070')}g.restore();ulSonne(104,118-q*70,10+q*22,a);ulBerge('#2a0c14',20,.6,a)});
  ulBild(4300,k=>{const a=ulA(k,.02,.1),wuchs=EASE.o(ulK(k,.06,.36)),t=ab?Math.min(1,(now-ab)/(900*spdF())):0;g.save();
    for(const[x,y,p]of feld){const s=.55+(y-UL_BODEN)/92*.75,H_=25*s*wuchs;if(H_<2)continue;const q=ab?ulK(t,(1-(x+10)/350)*.35,(1-(x+10)/350)*.35+.6):0,w=Math.sin(now/260+x*.05+p*.2)*2.4*s;g.lineWidth=Math.max(1,1.5*s);g.strokeStyle='#e0981c';
      g.globalAlpha=a;g.beginPath();g.moveTo(x,y);g.lineTo(x+(q?0:w*.4),y-H_*(q?.28:.72));g.stroke();if(q>=1)continue;
      g.save();g.globalAlpha=a*(1-q);g.translate(x+w-q*34,y-H_*.72-Math.sin(q*Math.PI)*24*s+q*16);g.rotate(-q*3);for(let j=0;j<4;j++)for(const v of[-1,1])ulVieleck([[0,-j*2.6*s],[v*2.6*s,-(j*2.6+2.4)*s],[0,-(j*2.6+4)*s]],j%2?'#fff0a0':'#ffc030');g.restore()}g.restore()},1);
  ulAura(u,'#ffe07a',1100);await castP(u,'#ffe07a');await sleep(900);await uncastP(u);
  u.pose='wind';u.wa=SE_SCHWUNG[1];tkBild(620,k=>{const[x,y]=pC(u);tkSchein(x+20,y-10,26+k*16,'#ffd050',.9*k);if(k>.5)ulKreis(x+24,y-10,5*k,'#ffffff',k)},{hell:1});await sleep(620);
  u.run=1;await lbHin(u,mx+54,my,120);u.run=0;u.pose='strike';u.wa=SE_SCHWUNG[4];
  ulBild(860,k=>{const kopf=EASE.o(Math.min(1,k*2.6)),fuss=EASE.io(ulK(k,.3,1)),N=30;g.save();g.globalCompositeOperation='lighter';
    for(const[f,c,al]of[[1.7,'#ff7a20',.35],[1,'#ffc040',.95],[.42,'#ffffff',1]]){const A=[],I=[];for(let i=0;i<=N;i++){const w=-.5+4.1*(fuss+(kopf-fuss)*i/N),b=38*f*Math.sin(Math.PI*Math.pow(i/N,1.6)),X=mx+16,Y=my-20;A.push([X+Math.cos(w)*(124+b*.4),Y+Math.sin(w)*(124+b*.4)*.4]);I.unshift([X+Math.cos(w)*(124-b),Y+Math.sin(w)*(124-b)*.4])}g.globalAlpha=al*(1-ulK(k,.6,1));ulVieleck(A.concat(I),c)}g.restore()});
  await sleep(110);u.wa=SE_SCHWUNG[5];ab=now;ulSchnitt(mx,my-14,-.06,'#ffd060',8,560,60);await sleep(170);ulBlitz(420,'#fff0b0',.85);
  for(const t of ens){const[x,y]=eF(t);ulSaeule(x,y-2,20+t.s*12,'#ffd050','#ff8a20',900)}
  for(const t of aliveEn())hurt(t,Math.round((u.st.atk*1.6+u.st.mag*1.6)*rnd(.95,1.05)),1,{heavy:1,el:'licht',crit:1});
  ulWelle(mx,my,'#ffc040',210,900);ulWucht(mx,my-20,16,900);ulTruemmer(mx,my,38,['#ffffff','#ffe07a','#ffb040','#e0981c']);
  await sleep(900);delete u.wa;await lbHeim(u);await sleep(300)}
{const alt=LBK.kael;LBK.kael=u=>mitSense(u)?seErnte(u):alt(u)}

/* ---------- Namen ---------- */
// n heißt überall richtig: für Kaela der Name der Sense, sonst der alte. nSchwert ist der Name an anderen Figuren.
const seName=(o,neu,k='n')=>{const alt=o[k];if(k==='n')o.nSchwert=alt;Object.defineProperty(o,k,{configurable:true,enumerable:true,get:()=>S&&S.fem?neu:alt})};
for(const k in SENSE)if(SENSE[k].n)seName(EQ[k],SENSE[k].n);
seName(SK.licht,'Lichternte');seName(SK.licht,'Ein weiter Schwung durch Halme aus Licht.','d');
seName(SK.sonnenspeer,'Sonnensichel');seName(SK.sonnenspeer,'Eine Sichel aus Licht, die zu ihr zurückkehrt. Kann blenden.','d');
seName(SK.mondspeer,'Wandernder Mond');seName(SK.mondspeer,'Eine Sichel aus Mondlicht, die zu ihr zurückkehrt. Kann blenden.','d');
seName(LB.kael,'Sonnenernte');
// Trägt ein anderer die Waffe, wird aus der Sense wieder ein Schwert. Das sagt das Spiel einmal.
async function senseUmbau(m,k){if(!S.fem||!m||mitSense(m)||!SENSE[k]||S.flags.senseTipp)return;S.flags.senseTipp=1;
  await Nar(`${m.n} setzt das Blatt an einen geraden Griff. So wird aus der Sense ein Schwert.`);await Nar('Bei Kaela wird daraus wieder eine Sense.')}

I18N_P.push(['{0} setzt das Blatt an einen geraden Griff. So wird aus der Sense ein Schwert.','{0} fits the blade to a straight grip. That turns the scythe into a sword.']);
Object.assign(I18N_D,{
  'Bei Kaela wird daraus wieder eine Sense.':'With Kaela it becomes a scythe again.',
  'Erntesense':'Harvest Scythe','Rittersense':'Knight’s Scythe','Stahlsense':'Steel Scythe','Federsense':'Feather Scythe','Söldnersense':'Mercenary Scythe','Kriegssense':'War Scythe','Greifensense':'Griffin Scythe',
  'Nordsense':'Northern Scythe','Runensense':'Rune Scythe','Flammensense':'Flame Scythe','Dämmersense':'Twilight Scythe','Sonnensense':'Sun Scythe','Großsense':'Great Scythe','Richtsense':'Executioner’s Scythe',
  'Ordenssense':'Order Scythe','Mondsichelsense':'Crescent Scythe','Dornensense':'Thorn Scythe',
  'Lichternte':'Light Harvest','Ein weiter Schwung durch Halme aus Licht.':'A wide sweep through stalks of light.',
  'Sonnensichel':'Sun Sickle','Eine Sichel aus Licht, die zu ihr zurückkehrt. Kann blenden.':'A sickle of light that returns to her. May blind.',
  'Wandernder Mond':'Wandering Moon','Eine Sichel aus Mondlicht, die zu ihr zurückkehrt. Kann blenden.':'A sickle of moonlight that returns to her. May blind.',
  'Sonnenernte':'Sun Harvest'});
