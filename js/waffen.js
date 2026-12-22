// Sunseal · Epische Ausrüstung: besondere Waffen, Rüstungen und Helme samt Zeichnungen
// Eine Waffe mit v.k wird nur einmal groß gezeichnet (EWAFF, Raster wie hdWeapon). Karte und Menü leiten ihr kleines Bild davon ab.
// Rüstungen (a.k) und Helme (h.k) legen Verzierungen über die Grundform (v.t). v.glow ist die Farbe, die in fig() pulsiert.
const EWAFF={};
// Klinge entlang der Diagonale: f(i,q) liefert für jeden Schritt Streifen [Versatz, Breite, Farbe]; q läuft von 0 (Griff) bis 1 (Spitze)
function ewKlinge(A,L,f){for(let i=0;i<L;i++)for(const[o,w,c]of f(i,i/L))A(1-i+o,15-i,w,1,c)}
function ewGriff(A,c,knauf){A(4,20,2,3,c);A(4,21,2,1,adj(c,1.4));A(6,22,1,2,knauf);A(5,23,2,1,knauf)}
function ewSchaft(A,c,y0,fuss){A(3,y0,2,32-y0,c);A(3,y0,1,32-y0,adj(c,1.25));if(fuss){A(3,30,2,2,fuss);A(3,29,2,1,adj(fuss,.7))}}

/* ---------- Cassians Speere ---------- */
// Hauptmannsspeer: schlichtes Blatt, roter Wimpel
EWAFF.hauptmann=A=>{ewSchaft(A,'#6a4426',0,'#8a8c98');A(3,-9,2,1,'#e8ecf4');A(2,-8,4,7,'#cfd6e0',1);A(3,-9,1,8,'#ffffff');A(5,-7,1,5,'#8f96a4');A(2,-1,4,2,'#8a8c98');A(1,0,1,1,'#8a8c98');
  A(-3,2,6,2,'#a8202f');A(-2,4,5,1,'#a8202f');A(-1,5,4,1,'#7a1422');A(-4,2,1,1,'#7a1422');A(-3,2,6,1,'#d04050')};
// Falkenspeer: schmale Hakenklinge, Federbusch
EWAFF.falke=A=>{ewSchaft(A,'#8a6a42',0,'#4a7a78');A(3,-12,1,3,'#f0fff8');A(3,-10,2,9,'#a8d8d0');A(3,-11,1,9,'#ffffff');A(1,-3,2,1,'#a8d8d0');A(0,-5,1,2,'#a8d8d0');A(-1,-7,1,2,'#e0fff4');
  A(2,-1,4,1,'#c8a040');A(-1,0,4,2,'#f0e6cc');A(-3,2,4,1,'#b07a42');A(-2,1,3,1,'#b07a42');A(-1,3,3,1,'#f0e6cc');A(-3,4,3,1,'#5a3a20');A(0,4,2,2,'#b07a42');A(-1,6,2,1,'#5a3a20');A(2,8,3,1,'#c8a040');A(2,14,3,1,'#c8a040')};
// Ritterlanze: Turnierlanze mit Spiralband und Handschutz
EWAFF.lanze=A=>{for(let y=-13;y<14;y++){const w=y<-9?1:y<-3?2:y<4?3:4,x=y<-9?3:y<4?2:1;for(let i=0;i<w;i++){const rot=((y+i+40)>>2)%2;A(x+i,y,1,1,adj(rot?'#b02434':'#f2ecdc',i===0?1.2:i===w-1?.78:1))}}
  A(3,-14,1,3,'#ffffff');A(-1,14,8,1,'#f0f2f8');A(0,15,6,2,'#aab0be',1);A(1,17,4,1,'#6a7080');A(2,18,3,5,'#4a2e1a');A(2,20,3,1,'#c8a040');A(1,23,5,3,'#aab0be',1);A(2,26,3,2,'#e0a92c')};
// Wachteid: weiße Glefe mit blauem Band
EWAFF.wacht=A=>{ewSchaft(A,'#e8e2d0',-1,'#5a78b8');const s=[[3,1],[2,2],[1,3],[0,4],[0,5],[-1,5],[-1,5],[-1,5],[-1,5],[0,4],[1,4],[2,3]];s.forEach(([x,w],i)=>{A(x,-13+i,w,1,'#c8d4ea');A(x,-13+i,1,1,'#ffffff');A(x+w-1,-13+i,1,1,'#8496b8')});
  A(1,-7,1,3,'#5a8af0');A(1,-1,6,2,'#e0a92c',1);A(5,-3,2,2,'#e0a92c');A(2,1,4,2,'#3a5ab0');A(-1,2,3,2,'#3a5ab0');A(-3,4,3,2,'#5a7ad8');A(-4,6,2,3,'#3a5ab0');A(3,10,2,1,'#3a5ab0');A(3,13,2,1,'#3a5ab0');A(3,24,2,1,'#3a5ab0')};
// Sonnenpike: lange Flammenklinge über einer Strahlenscheibe
EWAFF.sonne=A=>{ewSchaft(A,'#7a2a20',2,'#e0a92c');for(const y of[8,14,24])A(2,y,4,1,'#f4d060');
  for(let y=-16;y<-5;y++){const o=((y+20)>>1)%2;A(2+o,y,y<-13?1:2,1,'#fff4c0');A(2+o,y,1,1,'#ffffff');if(y>-11)A(4+o,y,1,1,'#f0b030')}
  for(const[x,y,w,h]of[[-3,-2,2,1],[9,-2,2,1],[-1,-6,1,1],[8,-6,1,1],[-2,-7,1,1],[9,-7,1,1],[-1,2,1,1],[8,2,1,1],[-2,3,1,1]])A(x,y,w,h,'#ffd040');
  A(2,-6,4,9,'#e0a92c');A(0,-4,8,5,'#e0a92c');A(1,-5,6,7,'#e0a92c');A(1,-4,5,5,'#ffd850');A(2,-3,3,3,'#fff4c0');A(3,-2,1,1,'#ffffff')};
// Königsspeer: breite Partisane mit Krone, Flügeln und Rubin
EWAFF.koenig=A=>{ewSchaft(A,'#2a3a8a',2,'#f0c040');for(let y=5;y<29;y+=4){A(3,y,1,1,'#f0c040');A(4,y+1,1,1,'#f0c040')}
  const s=[1,1,2,2,3,4,4,5,5,6,6,5];s.forEach((w,i)=>{const x=4-Math.ceil(w/2);A(x,-17+i,w,1,'#f6e2a0');A(x,-17+i,1,1,'#ffffff');if(w>2)A(x+w-1,-17+i,1,1,'#c89020')});A(3,-14,1,8,'#c89020');
  A(-2,-8,2,2,'#f0c040');A(-3,-11,1,4,'#ffe07a');A(-2,-7,3,2,'#f0c040');A(8,-8,1,2,'#f0c040');A(9,-11,1,4,'#ffe07a');A(6,-7,3,2,'#f0c040');
  A(0,-4,8,3,'#f0c040',1);A(0,-6,1,2,'#ffe07a');A(7,-6,1,2,'#ffe07a');A(3,-4,2,2,'#e02038');A(3,-4,1,1,'#ffb0b8');A(1,-1,6,1,'#a8202f');A(0,0,2,3,'#a8202f');A(-1,3,2,2,'#7a1422');A(-1,5,2,1,'#f0c040')};
// Sturmdreizack: drei blaue Zinken, dazwischen Blitz
EWAFF.sturm=A=>{ewSchaft(A,'#34466a',0,'#9fd8ff');A(3,-14,2,12,'#b8d8f0');A(3,-15,1,12,'#ffffff');for(const[x,k]of[[-2,-1],[8,1]]){A(x,-12,2,9,'#7aa6d0');A(x,-13,1,9,'#e0f4ff');A(k<0?-3:9,-9,1,2,'#7aa6d0')}
  A(-2,-3,12,2,'#5a7ea8',1);A(1,-1,6,2,'#5a7ea8',1);A(3,-1,2,1,'#7af0ff');
  for(const[x,y]of[[1,-11],[0,-10],[1,-9],[2,-8],[1,-7],[1,-5],[6,-12],[7,-11],[6,-10],[5,-9],[6,-8],[7,-7],[6,-5]])A(x,y,1,1,'#7af0ff');for(const y of[4,9,15,22])A(3,y,2,1,'#7af0ff')};
// Wyrmstachel: Wirbelsäule als Schaft, gezackter Giftzahn
EWAFF.wyrm=A=>{for(let y=0;y<31;y+=3){A(3,y,2,2,'#d8ccaa');A(3,y,1,2,'#f4ecd0');A(2,y+1,4,1,'#b0a07a');A(3,y+2,2,1,'#6a5a40')}A(3,30,2,2,'#4a6a34');
  const s=[[1,1],[1,1],[1,2],[2,2],[2,2],[1,4],[2,3],[2,3],[1,5],[2,4],[2,4],[0,6],[1,6]];s.forEach(([x,w],i)=>{A(x,-15+i,w,1,'#ece2c0');A(x,-15+i,1,1,'#ffffff');if(w>2)A(x+w-1,-15+i,1,1,'#9a8a62')});
  for(const[x,y]of[[2,-12],[3,-9],[3,-7],[4,-5],[3,-4]])A(x,y,1,1,'#9aff5a');A(0,-2,7,2,'#4a6a34',1);A(-2,-4,2,2,'#ece2c0');A(-3,-6,1,2,'#ece2c0');A(7,-4,2,2,'#ece2c0');A(9,-6,1,2,'#ece2c0');A(3,-2,2,1,'#9aff5a')};
// Letzte Wache: Doppelmond aus dunklem Stahl, in der Mitte brennt die Wachlaterne
EWAFF.ewig=A=>{ewSchaft(A,'#2c2836',1,'#c8a040');for(const y of[7,13,24])A(2,y,4,1,'#c8a040');
  A(3,-18,2,6,'#dfe4f0');A(3,-19,1,6,'#ffffff');A(2,-13,4,1,'#8a92a8');
  const m=[[-3,2],[-4,2],[-5,3],[-6,3],[-6,3],[-6,3],[-6,3],[-5,3],[-4,2],[-3,2]];m.forEach(([x,w],i)=>{A(x,-11+i,w,1,'#5a6078');A(x,-11+i,1,1,'#e8ecfa');A(7-x-w+1,-11+i,w,1,'#4a5068');A(7-x,-11+i,1,1,'#c0c8e0')});
  A(-3,-6,3,1,'#5a6078');A(8,-6,2,1,'#5a6078');
  A(0,-11,8,2,'#c8a040',1);A(0,-3,8,2,'#c8a040',1);A(0,-9,8,6,'#6a4a18');A(1,-9,6,6,'#ffb838');A(2,-8,4,5,'#ffd878');A(3,-7,2,3,'#ffffff');A(3,-1,2,2,'#c8a040')};

/* ---------- Waffen für die anderen ---------- */
// Schwarze Sonne: schwarze Klinge mit brennendem Rand, das Heft ist eine Sonnenfinsternis
EWAFF.finster=A=>{ewKlinge(A,20,(i,q)=>{const t=q>.85?2:q>.7?3:4,z=i%4===0?1:0;return[[-1-z,1+z,'#ff9a2a'],[0,t,'#1a1020'],[1,1,'#4a2a5a'],[t,1,i%3?'#ff6a1a':'#ffd060']]});
  ewGriff(A,'#2a1a2e','#ff9a2a');for(const[x,y]of[[-4,13],[-3,19],[1,21],[6,18],[6,12],[2,10]])A(x,y,1,1,'#ffd060');A(-2,13,7,6,'#ff9a2a');A(-1,12,5,8,'#ff9a2a');A(-3,15,9,2,'#ffd060');A(-1,13,5,6,'#120a18');A(0,14,2,1,'#5a3a6a')};
// Himmelsspalter: Klinge aus blauem Kristall, gezackt wie ein Blitz
EWAFF.himmel=A=>{ewKlinge(A,19,(i,q)=>{const z=[0,1,2,2,1,0,-1,-1][i%8],t=q>.85?1:q>.6?3:4;return[[z,t,'#58b8f0'],[z,1,'#e8fbff'],[z+t-1,1,t>1?'#2a6ac0':'#e8fbff'],...(t>2?[[z+1,1,'#a8f0ff']]:[])]});
  ewGriff(A,'#24406a','#a8f0ff');A(-2,14,3,2,'#dfe8f4',1);A(3,18,3,2,'#dfe8f4',1);A(-1,15,6,3,'#dfe8f4',1);A(-4,12,2,2,'#dfe8f4');A(6,19,2,2,'#dfe8f4');A(1,15,2,2,'#a8f0ff')};
// Walkürenschwinge: heller Stahl, am Heft wachsen Flügel
EWAFF.walk=A=>{ewKlinge(A,18,(i,q)=>{const t=q>.88?1:q>.75?2:3;return[[0,t,'#e8f0fc'],[0,1,'#ffffff'],...(t>2?[[1,1,i%4===1?'#6ab0ff':'#b8c8e0'],[2,1,'#90a4c8']]:[])]});
  ewGriff(A,'#3a4a7a','#6ab0ff');for(const[x,y,w]of[[-7,12,5],[-6,14,5],[-5,16,5],[-3,18,4]]){A(x,y,w,1,'#ffffff');A(x+1,y+1,w-1,1,'#c0d0ea')}for(const[x,y,h]of[[4,7,5],[6,9,5],[8,11,5]]){A(x,y,1,h,'#ffffff');A(x+1,y+1,1,h,'#c0d0ea')}
  A(-1,14,6,4,'#e0b040',1);A(1,15,2,2,'#6ab0ff')};
// Licht von Kessel: zersprungene Klinge, das Licht hält die Stücke zusammen
EWAFF.kessel=A=>{ewKlinge(A,19,(i,q)=>{const t=q>.88?1:q>.7?3:4,r=i%5===4;return r?[[0,t,'#ffe9a0']]:[[(i/5|0)%2?1:0,t,'#8e96a8'],[(i/5|0)%2?1:0,1,'#e8ecf4'],...(t>2?[[2,1,'#5a6074']]:[])]});
  ewGriff(A,'#4a3a30','#e0a92c');A(-2,15,7,2,'#7a5a2a',1);A(-3,13,2,3,'#e0a92c');A(5,17,2,3,'#e0a92c');A(0,14,4,4,'#e0a92c',1);A(1,15,2,2,'#ffe9a0');A(3,14,1,2,'#3a2a14')};
// Mondsichel: weit geschwungene Klinge
EWAFF.sichel=A=>{const p=[[1,14,3],[0,13,4],[-1,12,4],[-2,11,4],[-3,10,4],[-4,9,4],[-5,8,4],[-6,7,4],[-6,6,3],[-7,5,3],[-7,4,3],[-7,3,3],[-7,2,2],[-6,1,2],[-5,0,2],[-4,-1,2],[-3,-2,2],[-1,-3,1]];
  for(const[x,y,w]of p){A(x,y,w,1,'#c8d0f0');A(x,y,1,1,'#ffffff');if(w>2)A(x+w-1,y,1,1,'#7a70b8')}for(const[x,y]of[[-1,13],[-3,11],[-5,9],[-5,6],[-6,4]])A(x+1,y,1,1,'#c89aff');
  ewGriff(A,'#2a1a3a','#c89aff');A(0,15,5,2,'#5a3a8a',1);A(1,15,1,1,'#c89aff');A(5,24,1,3,'#8a5ad0');A(6,26,1,2,'#8a5ad0')};
// Vulkanspalter: Axt aus Basalt, durch die Risse läuft Glut
EWAFF.vulkan=A=>{for(let i=0;i<14;i++){A(4-i,20-i,2,1,'#3a2620');if(i%4===1)A(4-i,20-i,2,1,'#c0702a')}
  A(-15,-1,8,15,'#3a3038',1);A(-17,1,2,11,'#ff8a2a');A(-16,0,1,13,'#ffd060');A(-13,-3,5,2,'#3a3038',1);A(-13,14,4,2,'#3a3038',1);A(-7,2,4,6,'#54464e',1);A(-3,-1,3,3,'#3a3038',1);A(-1,-3,2,2,'#54464e');
  for(const[x,y]of[[-14,2],[-13,3],[-12,4],[-12,5],[-11,6],[-10,6],[-9,5],[-13,8],[-12,9],[-11,9],[-10,10],[-11,12],[-11,0],[-10,1],[-6,4],[-5,5]])A(x,y,1,1,'#ff6a1a');for(const[x,y]of[[-12,5],[-11,9],[-10,1]])A(x,y,1,1,'#ffd060');A(5,22,2,2,'#ff6a1a')};
// Phönixstab: ein Feuervogel mit offenen Schwingen
EWAFF.phoenix=A=>{ewSchaft(A,'#8a3a1a',-1,'#ffd050');for(const y of[6,12,22])A(2,y,4,1,'#ffd050');
  for(const s of[-1,1])for(const[d,y,h,c]of[[2,-8,5,'#ff8a2a'],[3,-10,6,'#ff6a1a'],[4,-12,6,'#ff8a2a'],[5,-13,5,'#e03a1a'],[6,-14,4,'#ffd050']])A(3+s*d+(s>0?1:0),y,1,h,c);
  A(2,-10,4,9,'#ff8a2a',1);A(3,-13,2,4,'#ffb040');A(3,-14,2,1,'#ffe9a0');A(1,-12,2,1,'#ffd050');A(4,-15,1,1,'#e03a1a');A(5,-16,1,1,'#ffd050');A(3,-8,2,3,'#ffe9a0');A(1,-2,6,1,'#ffd050');A(0,-1,2,2,'#e03a1a');A(6,-1,2,2,'#e03a1a')};
// Kometenstab: Stern in goldener Bahn, mit Schweif
EWAFF.komet=A=>{ewSchaft(A,'#26326e',0,'#e8d080');for(const y of[4,9,16,23])A(3,y,1,1,'#fff4c0');
  A(1,-14,6,1,'#e8d080');A(1,-3,6,1,'#e8d080');A(-2,-11,1,6,'#e8d080');A(9,-11,1,6,'#e8d080');for(const[x,y]of[[0,-13],[-1,-12],[7,-13],[8,-12],[-1,-5],[0,-4],[8,-5],[7,-4]])A(x,y,1,1,'#e8d080');
  A(3,-13,2,9,'#8ae0ff');A(0,-9,8,2,'#8ae0ff');A(2,-10,4,4,'#d8f8ff');A(3,-9,2,2,'#ffffff');for(const[x,y]of[[6,-12],[7,-14],[9,-15],[8,-14],[10,-17]])A(x,y,1,1,'#8ae0ff');A(-2,-8,1,2,'#ffffff');A(2,-2,4,2,'#e8d080',1)};
// Rabenstab: Rabe mit Mondstein in den Krallen
EWAFF.rabe=A=>{ewSchaft(A,'#30283c',-1,'#a0a8c0');A(2,5,1,2,'#30283c');A(5,11,1,3,'#30283c');A(2,19,1,2,'#30283c');
  A(1,-12,6,6,'#1e1a30',1);A(0,-14,4,4,'#1e1a30',1);A(-3,-12,3,1,'#c0a050');A(-2,-11,2,1,'#8a6a2a');A(1,-13,1,1,'#ff4060');A(6,-10,3,5,'#383064');A(8,-7,2,5,'#1e1a30');A(9,-3,1,2,'#383064');A(3,-11,3,1,'#4a4478');A(4,-9,3,1,'#4a4478');
  A(2,-6,1,2,'#c0a050');A(5,-6,1,2,'#c0a050');A(2,-4,4,4,'#b070ff',1);A(3,-4,1,1,'#f0e0ff')};

/* ---------- Kleine Ansichten: aus der großen Zeichnung verkleinert ---------- */
const EWK={},EW_HOCH=new Set(['speer','stab']);
function ewKlein(A,w,ansicht){
  const key=w.k+ansicht;let r=EWK[key];
  if(!r){const m=new Map();EWAFF[w.k]((x,y,b,h,c)=>{for(let i=0;i<b;i++)for(let j=0;j<h;j++)m.set((x+i)+','+(y+j),c)});
    const hoch=EW_HOCH.has(w.t),s=hoch?.62:.68,[hx,hy]=ansicht==='s'?(hoch?[2.5,15.5]:[3.5,15.5]):[13.5,17.5],a=!hoch&&ansicht==='v'?-Math.PI/4:0,co=Math.cos(a),si=Math.sin(a);r=[];
    for(let ty=-9;ty<25;ty++)for(let tx=-14;tx<24;tx++){const z={};let n=0;
      for(let u=0;u<3;u++)for(let v=0;v<3;v++){const dx=(tx+(u+.5)/3-hx)/s,dy=(ty+(v+.5)/3-hy)/s,c=m.get(Math.floor(4+dx*co-dy*si)+','+Math.floor(19.5+dx*si+dy*co));if(c){z[c]=(z[c]||0)+1;n++}}
      if(n>=4){let b=null;for(const c in z)if(!b||z[c]>z[b])b=c;r.push([tx,ty,1,1,b])}}
    EWK[key]=r}
  for(const p of r)A(...p);
}
{const h0=hdWeapon,s0=sideWeapon,w0=weapon;
 hdWeapon=function(A,w){return EWAFF[w.k]?EWAFF[w.k](A):h0(A,w)};
 sideWeapon=function(A,w){return EWAFF[w.k]?ewKlein(A,w,'s'):s0(A,w)};
 weapon=function(A,w){return EWAFF[w.k]?ewKlein(A,w,'v'):w0(A,w)}}

/* ---------- Rüstungen: Verzierungen über der Grundform ---------- */
// h: hinter dem Körper, b: Brust, s: Schulter (große Kampffigur). v: Karte von vorn/hinten, q: Karte von der Seite, p: Porträt
const ERUEST={
 drache:{b(A,a){for(let y=15;y<22;y+=2)for(let x=9+(y>>1)%2;x<17;x+=2)A(x,y,1,1,adj(a.c,.62));A(9,14,2,3,a.glow);A(9,15,1,1,'#fff0c0');for(let x=9;x<17;x+=2)A(x,24,1,2,'#e8dcb8')},
  s(A,a){A(9,12,8,6,a.c,1);A(9,17,8,1,a.trim);A(10,14,2,1,adj(a.c,.6));A(13,15,2,1,adj(a.c,.6));A(16,10,2,3,'#e8dcb8',1);A(18,8,1,3,'#e8dcb8');A(19,6,1,3,'#fff8e0');A(13,11,2,1,'#e8dcb8')},
  v(A,a,r){A(0,11,4,3,a.c,1);A(12,11,4,3,a.c,1);A(0,9,1,2,'#e8dcb8');A(15,9,1,2,'#e8dcb8');A(-1,8,1,2,'#fff8e0');A(16,8,1,2,'#fff8e0');if(!r){A(7,13,2,2,a.glow);A(5,15,1,1,adj(a.c,.6));A(10,15,1,1,adj(a.c,.6))}},
  q(A,a){A(5,10,6,3,a.c,1);A(11,8,1,3,'#e8dcb8');A(12,7,1,2,'#fff8e0');A(5,13,1,2,a.glow)},
  p({R,E,T,P},a){for(let y=51;y<60;y+=3)for(let x=24+(y%2)*2;x<41;x+=4)R(x,y,2,1,adj(a.c,.6));for(const s of[-1,1]){E(32+s*20,54,10,6,a.c);T(32+s*24,50,32+s*18,50,32+s*30,38,'#e8dcb8');T(32+s*17,50,32+s*12,51,32+s*18,43,'#e8dcb8');R(s<0?3:43,57,18,1,a.trim)}E(32,55,3,3,a.trim);E(32,55,2,2,a.glow);P(31,54,'#ffffff')}},
 garde:{h(A){A(15,27,7,2,'#f6f2ea',1);A(15,26,7,1,'#f0c040')},
  b(A,a){A(9,14,8,1,a.trim);A(10,16,1,6,a.trim);A(9,18,3,1,a.trim);A(9,23,8,1,a.trim);A(12,24,1,2,a.trim)},
  s(A,a){A(10,17,6,2,a.c,1);A(9,12,8,5,a.trim,1);A(8,13,1,3,'#b07a1a');A(10,13,1,1,'#ffffff');A(10,14,1,1,'#5a2a0a');A(9,16,2,1,'#5a2a0a');A(13,13,1,3,'#b07a1a');A(15,13,1,3,'#b07a1a');A(11,11,7,1,'#f6f2ea');A(12,11,1,1,'#241c22');A(16,11,1,1,'#241c22')},
  v(A,a,r){A(1,11,4,3,a.trim,1);A(11,11,4,3,a.trim,1);A(5,11,6,1,'#f6f2ea');if(r)A(3,21,10,2,'#f6f2ea');else{A(7,13,2,3,a.trim);A(6,14,4,1,a.trim);A(7,14,1,1,'#fff4c0')}},
  q(A,a){A(6,10,4,3,a.trim,1);A(6,11,1,1,'#5a2a0a');A(5,14,1,3,a.trim);A(9,20,4,2,'#f6f2ea')},
  p({R,E,P},a){R(23,47,18,4,'#f6f2ea');for(const x of[25,30,35,39])P(x,48+x%2,'#241c22');for(const s of[-1,1]){E(32+s*20,54,10,6,'#b07a1a');E(32+s*20,54,7,5,a.trim);P(32+s*18,53,'#5a2a0a');P(32+s*22,53,'#5a2a0a');R(32+s*20-2,56,4,1,'#5a2a0a')}R(31,51,2,9,a.trim);R(27,54,10,2,a.trim)}},
 nacht:{b(A,a){A(10,15,1,6,a.glow);A(12,17,1,4,a.glow);A(9,23,1,2,a.glow);A(13,23,1,2,a.glow)},
  s(A,a){A(9,12,8,5,a.c,1);A(15,10,4,2,adj(a.c,1.35));A(17,8,3,2,adj(a.c,1.5));A(19,7,2,1,'#c8d0e8');A(10,14,5,1,a.glow);A(10,17,6,1,'#7a84a0')},
  v(A,a,r){A(0,11,4,3,a.c,1);A(12,11,4,3,a.c,1);A(-1,10,2,1,'#c8d0e8');A(15,10,2,1,'#c8d0e8');A(1,12,2,1,a.glow);A(13,12,2,1,a.glow);if(!r){A(6,13,1,4,a.glow);A(9,13,1,4,a.glow)}},
  q(A,a){A(6,10,5,3,a.c,1);A(10,9,3,1,'#c8d0e8');A(7,11,2,1,a.glow);A(5,13,1,4,a.glow)},
  p({R,E,T},a){for(const s of[-1,1]){E(32+s*20,55,10,6,adj(a.c,1.2));T(32+s*14,52,32+s*26,50,32+s*31,42,'#8a94b4');T(32+s*16,53,32+s*26,51,32+s*30,45,a.c);R(32+s*20-4,55,8,1,a.glow)}R(27,52,1,8,a.glow);R(36,52,1,8,a.glow);R(31,54,2,6,a.glow)}},
 walk:{h(A){A(19,13,6,2,'#ffffff');A(18,15,6,2,'#d0dcf0');A(17,17,5,2,'#ffffff');A(16,19,4,2,'#b0c4e4')},
  b(A,a){A(9,15,3,7,a.tab);A(9,15,1,7,adj(a.tab,1.3));A(9,22,8,1,a.trim);A(10,24,2,2,a.tab)},
  s(A,a){A(9,13,7,5,a.c,1);A(14,11,6,2,'#ffffff');A(14,13,7,1,'#c0d0ea');A(14,14,5,1,'#ffffff');A(14,15,5,1,'#c0d0ea');A(11,14,2,2,a.glow);A(9,17,6,1,a.trim)},
  v(A,a,r){for(const[x,s]of[[2,-1],[13,1]]){A(s<0?-1:12,10,5,1,'#ffffff');A(s<0?0:12,11,4,2,'#d0dcf0');A(s<0?1:12,13,3,1,'#ffffff')}if(r){A(3,13,3,4,'#ffffff');A(10,13,3,4,'#ffffff')}else{A(6,12,4,5,a.tab);A(7,13,2,2,a.glow)}},
  q(A,a){A(6,10,4,3,a.c,1);A(10,9,5,1,'#ffffff');A(10,10,4,2,'#d0dcf0');A(10,12,3,1,'#ffffff');A(5,12,2,5,a.tab)},
  p({R,E,T,P},a){for(const s of[-1,1]){E(32+s*19,55,10,6,a.c);for(const[d,h]of[[30,40],[27,44],[23,48]])T(32+s*13,53,32+s*20,57,32+s*d,h,d===27?'#c0d0ea':'#ffffff');R(s<0?6:42,58,16,1,a.trim)}R(27,52,10,8,a.tab);R(27,52,1,8,adj(a.tab,1.3));E(32,55,2,2,a.glow);P(31,54,'#ffffff')}},
 baer:{h(A,a){A(14,13,7,8,a.fell,1);A(19,15,3,5,adj(a.fell,.8));for(const[x,y]of[[15,21],[18,21],[20,20]])A(x,y,1,2,a.fell)},
  b(A,a){A(9,16,3,1,'#e8dcb8');A(12,17,1,2,'#e8dcb8');A(14,16,1,2,'#e8dcb8');A(12,23,2,2,'#c0a050')},
  s(A,a){const f=a.fell,d=adj(f,.7),l=adj(f,1.3);A(8,11,10,6,f,1);A(7,13,1,3,f);for(const x of[8,11,14,17])A(x,17,1,2,x%2?f:d);for(const[x,y]of[[9,12],[12,13],[15,12],[10,15],[14,15]])A(x,y,2,1,l);for(const[x,y]of[[11,14],[14,14],[9,16]])A(x,y,1,1,d);A(8,16,1,3,'#f4ecd0');A(10,17,1,2,'#f4ecd0');A(12,17,1,2,'#f4ecd0')},
  v(A,a,r){const f=a.fell;A(0,10,5,5,f,1);A(11,10,5,5,f,1);A(4,11,8,2,f);A(1,11,1,1,adj(f,1.4));A(13,11,1,1,adj(f,1.4));if(r)A(3,12,10,7,f,1);else for(const x of[5,7,9])A(x,13,1,2,'#f4ecd0')},
  q(A,a){A(5,10,7,4,a.fell,1);A(10,12,3,6,a.fell,1);A(6,11,2,1,adj(a.fell,1.4));A(5,14,1,2,'#f4ecd0')},
  p({E,T,Ln,P},a){const f=a.fell,d=adj(f,.65),l=adj(f,1.35);for(const s of[-1,1]){E(32+s*19,53,13,8,f);for(let i=0;i<6;i++){const x=32+s*(8+i*4);T(x-2,56,x+2,56,x+s,60,d);Ln(x,49+(i%3),x+s*2,51+(i%3),l)}}for(const x of[24,29,34,39])T(x-1,51,x+2,51,x,58,'#f4ecd0');Ln(20,50,44,50,'#5a3a20')}},
 schatten:{h(A,a){A(14,13,5,9,a.tuch,1);A(17,20,3,6,a.tuch,1);A(19,25,2,3,adj(a.tuch,.7));A(16,22,1,4,adj(a.tuch,.7))},
  b(A,a){for(let i=0;i<7;i++)A(9+i,21-i,2,1,'#6a5a7a');A(11,18,2,2,'#c8ccd8');A(9,20,1,2,'#c8ccd8');A(15,23,1,3,'#c8ccd8')},
  s(A,a){const t=a.tuch;A(8,12,10,4,t,1);A(9,16,2,2,t);A(13,16,2,1,t);A(16,16,2,3,t);A(8,12,8,1,adj(t,1.5));A(12,13,2,2,'#c8ccd8');A(12,13,1,1,a.glow)},
  v(A,a,r){const t=a.tuch;A(2,11,12,3,t,1);if(r){A(4,13,8,8,t,1);A(5,21,2,2,t);A(9,21,2,1,t)}else{A(4,14,2,1,t);A(10,14,3,2,t);A(7,12,2,1,'#c8ccd8');for(let i=0;i<4;i++)A(5+i,17-i,1,1,'#8a7a9a')}},
  q(A,a){A(5,10,7,3,a.tuch,1);A(9,13,4,7,a.tuch,1);A(6,11,1,1,'#c8ccd8')},
  p({E,T,R,P},a){const t=a.tuch,d=adj(t,.65),l=adj(t,1.5);E(32,51,20,6,t);E(32,49,13,3,d,(x,y)=>y<=50);for(const x of[14,22,41,49])T(x-4,54,x+4,54,x,60,t);R(18,50,8,1,l);R(40,51,7,1,l);E(32,55,3,3,'#c8ccd8');E(32,55,1.6,1.6,a.glow)}},
 phoenix:{h(A){A(16,15,5,4,'#ff8a2a',1);A(18,18,4,6,'#e03a1a',1);A(20,23,2,5,'#ffd050')},
  b(A,a){for(const[x,h]of[[6,3],[8,5],[10,4],[12,6],[14,4],[16,5],[18,3]]){A(x,31-h,1,h,'#ffd050');A(x+1,32-h,1,h-1,'#ff8a2a')}A(12,16,2,2,a.glow);A(9,21,8,1,'#ffd050')},
  s(A){A(9,12,8,4,'#ff8a2a',1);A(15,10,4,2,'#ffd050');A(17,8,3,2,'#ff8a2a');A(19,6,1,2,'#ffe9a0');A(9,16,2,1,'#e03a1a');A(12,16,2,2,'#e03a1a');A(15,16,2,2,'#e03a1a');A(10,13,4,1,'#ffd050')},
  v(A,a,r){for(const x of[0,12]){A(x,11,4,3,'#ff8a2a',1);A(x+1,14,1,1,'#e03a1a')}A(-1,9,1,2,'#ffd050');A(16,9,1,2,'#ffd050');for(let x=4;x<12;x+=2){A(x,20,1,3,'#ffd050');A(x+1,21,1,2,'#ff8a2a')}if(!r)A(7,14,2,1,a.glow)},
  q(A,a){A(6,10,4,3,'#ff8a2a',1);A(10,9,2,1,'#ffd050');A(11,8,1,1,'#ffe9a0');for(let x=4;x<12;x+=2)A(x,20,1,3,'#ffd050')},
  p({E,T,P},a){for(const s of[-1,1]){for(const[d,h,c]of[[30,38,'#ffd050'],[26,42,'#ff8a2a'],[22,45,'#e03a1a']])T(32+s*10,53,32+s*24,57,32+s*d,h,c);E(32+s*18,55,9,4,'#ff8a2a');for(const d of[12,17,22])T(32+s*(d-2),56,32+s*(d+2),56,32+s*d,60,'#ffd050')}E(32,55,3,3,'#ffd050');E(32,55,2,2,a.glow);P(31,54,'#ffffff')}},
 stern:{h(A,a){A(15,9,3,6,a.trim,1);A(16,10,1,4,'#fff4c0')},
  b(A,a){for(const[x,y]of[[13,16],[15,19],[8,24],[12,25],[15,27],[17,24],[7,28],[13,23]])A(x,y,1,1,a.glow);A(16,26,1,1,'#ffffff');A(14,27,3,1,a.glow);A(15,26,1,3,a.glow);A(9,21,8,1,a.trim)},
  s(A,a){A(9,12,8,4,a.trim,1);A(10,13,5,2,a.c);A(12,12,1,4,a.glow);A(11,13,3,1,a.glow);A(16,11,2,2,a.trim);A(9,16,7,1,'#fff4c0')},
  v(A,a,r){A(1,11,4,2,a.trim,1);A(11,11,4,2,a.trim,1);A(3,9,1,2,a.trim);A(12,9,1,2,a.trim);for(const[x,y]of[[5,15],[10,14],[5,19],[10,20],[8,18]])A(x,y,1,1,a.glow);if(!r)A(7,13,2,2,a.glow)},
  q(A,a){A(6,10,4,2,a.trim,1);A(10,8,1,3,a.trim);for(const[x,y]of[[7,14],[9,17],[6,19],[10,20]])A(x,y,1,1,a.glow)},
  p({E,T,R,P},a){for(const s of[-1,1]){E(32+s*19,54,11,5,a.trim);E(32+s*19,55,9,4,a.c);R(32+s*19-2,54,5,1,a.glow);R(32+s*19,52,1,5,a.glow);T(32+s*9,52,32+s*15,52,32+s*17,38,a.trim);P(32+s*16,40,'#fff4c0')}for(const[x,y]of[[24,56],[40,57],[28,58],[36,55]])P(x,y,a.glow);R(29,55,7,1,a.glow);R(32,52,1,7,a.glow);P(32,55,'#ffffff')}},
 rabe:{h(A){A(15,12,6,6,'#383064',1);A(18,17,4,7,'#1e1a30',1);A(20,23,2,5,'#383064');A(17,23,1,3,'#1e1a30')},
  b(A,a){A(9,21,8,1,a.trim);A(12,15,2,2,a.glow);for(const x of[7,10,13,16])A(x,28,2,3,'#1e1a30')},
  s(A,a){const f='#383064',d='#1a1628',l='#5a5490';A(8,11,10,6,d,1);for(const[x,y]of[[8,12],[11,12],[14,12],[9,14],[12,14],[15,14],[8,16],[11,16],[14,16]]){A(x,y,2,2,f);A(x,y,1,1,l)}A(17,9,2,3,f);A(19,8,1,2,l)},
  v(A,a,r){const f='#383064',l='#5a5490';A(0,10,5,4,f,1);A(11,10,5,4,f,1);A(-1,12,1,3,f);A(16,12,1,3,f);A(1,11,1,1,l);A(13,11,1,1,l);A(3,14,1,1,l);A(12,14,1,1,l);if(r)A(4,12,8,6,f,1);else A(7,13,2,2,a.glow)},
  q(A,a){A(5,10,7,4,'#383064',1);A(10,13,3,6,'#1e1a30',1);A(6,11,1,1,'#5a5490');A(8,12,1,1,'#5a5490')},
  p({E,T,Ln,P},a){const f='#383064',d='#16121f',l='#5a5490';for(const s of[-1,1]){E(32+s*19,54,13,7,d);for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=32+s*(9+i*5+r*2),y=48+r*4;T(x-3,y,x+3,y,x+s,y+6,f);Ln(x,y,x+s,y+3,l)}}E(32,55,3,3,a.trim);E(32,55,2,2,a.glow);P(31,54,'#ffffff')}}
};
const ERD=(ar,teil,...r)=>{const e=ar&&ERUEST[ar.k];if(e&&e[teil])e[teil](...r)};

/* ---------- Helme und Kopfschmuck ---------- */
const EHELM={
 drache:{g(A,h){for(const[x,y,w,t]of[[16,0,3,3],[18,-2,3,3],[20,-4,2,3],[21,-7,2,4],[22,-9,1,3]])A(x,y,w,t,'#e8dcb8',t>2?1:0);A(4,3,2,3,h.c);A(3,5,2,2,h.c);A(9,-2,2,2,h.trim);A(11,-3,2,2,h.trim);A(13,-3,2,2,h.trim);A(6,6,12,1,h.trim);A(8,3,2,1,h.glow);A(7,8,1,2,'#fff8e0')},
  v(A,h,r){A(1,1,3,2,'#e8dcb8',1);A(12,1,3,2,'#e8dcb8',1);A(0,-1,2,2,'#fff8e0');A(14,-1,2,2,'#fff8e0');A(7,-1,2,3,h.trim);if(!r){A(5,3,2,1,h.glow);A(9,3,2,1,h.glow)}},
  q(A,h){A(10,0,3,2,'#e8dcb8',1);A(12,-2,2,2,'#fff8e0');A(6,-1,3,1,h.trim);A(6,3,1,1,h.glow);A(3,4,2,1,h.c)},
  p({R,T,E,Ln,cx},h){for(const s of[-1,1]){T(cx+s*12,14,cx+s*18,18,cx+s*30,0,'#e8dcb8');Ln(cx+s*18,15,cx+s*27,3,'#fff8e0');T(cx+s*10,18,cx+s*2,20,cx+s*9,14,h.glow)}for(const y of[1,5,9])T(cx-3,y+6,cx+3,y+6,cx,y-1,h.trim);R(13,20,38,2,h.trim);for(const x of[20,26,37,43])T(x-1,24,x+2,24,x,28,'#fff8e0')}},
 garde:{g(A,h){A(10,-4,8,3,h.busch,1);A(16,-3,4,4,h.busch,1);A(18,0,3,6,h.busch,1);A(19,5,2,3,adj(h.busch,.7));A(11,-4,5,1,adj(h.busch,1.4));A(6,4,12,2,h.trim);for(const x of[6,9,12,15])A(x,2,1,2,h.trim);A(9,4,1,1,'#e02038')},
  v(A,h,r){A(6,-3,4,4,h.busch,1);A(7,-3,1,3,adj(h.busch,1.4));if(r)A(7,1,2,7,h.busch,1);A(4,3,8,2,h.trim);for(const x of[4,7,8,11])A(x,2,1,1,h.trim);if(!r)A(7,4,2,1,'#e02038')},
  q(A,h){A(6,-3,6,3,h.busch,1);A(11,-1,3,6,h.busch,1);A(5,3,7,2,h.trim);A(5,2,1,1,h.trim);A(8,2,1,1,h.trim)},
  p({R,E,T,P,Ln,cx},h){E(cx+3,3,14,5,h.busch);E(cx+17,9,6,9,h.busch);for(let i=0;i<5;i++)Ln(cx-6+i*5,4,cx-3+i*5,0,adj(h.busch,1.4));R(13,15,38,6,h.trim);R(13,15,38,1,'#fff4c0');for(const x of[15,23,30,38,46])T(x-2,15,x+4,15,x+1,9,h.trim);E(cx,18,2,2,'#e02038');P(cx-1,17,'#ffb0b8')}},
 nacht:{g(A,h){A(6,7,8,4,h.c,1);A(6,8,5,1,h.glow);A(6,8,2,1,'#ffffff');A(10,-4,2,4,'#7a84a0');A(12,-6,2,6,'#c8d0e8');A(14,-4,2,4,'#7a84a0');A(6,5,12,1,'#7a84a0')},
  v(A,h,r){A(7,-3,2,4,'#c8d0e8');A(6,-1,1,2,'#7a84a0');A(9,-1,1,2,'#7a84a0');if(!r){A(5,6,6,4,h.c);A(5,7,6,1,h.glow)}},
  q(A,h){A(7,-2,3,2,'#7a84a0');A(8,-3,2,2,'#c8d0e8');A(4,5,5,4,h.c);A(4,6,4,1,h.glow)},
  p({R,E,T,Ln,cx},h){T(cx-5,12,cx+5,12,cx,-8,'#8a94b4');T(cx-1,12,cx+5,12,cx,-8,'#5a6484');R(13,21,38,2,'#7a84a0');R(17,23,11,4,h.c);R(36,23,11,4,h.c);for(const s of[-1,1]){Ln(cx+s*4,26,cx+s*14,23,h.glow);T(cx+s*15,30,cx+s*7,44,cx+s*15,46,h.c);Ln(cx+s*14,32,cx+s*8,43,'#7a84a0')}}},
 walk:{g(A,h){for(const[x,y,w]of[[14,2,5],[15,0,5],[16,-2,5],[17,-4,5],[19,-6,3]]){A(x,y,w,1,'#ffffff');A(x+1,y+1,w-1,1,'#b8cae8')}A(6,5,12,1,h.trim);A(8,3,2,2,h.glow);A(8,2,1,1,h.trim)},
  v(A,h,r){for(const s of[0,1])for(const[d,y,w]of[[0,3,3],[-1,1,3],[-2,-1,3]])A(s?12-d:1+d,y,w,1,'#ffffff'),A(s?12-d:1+d,y+1,w,1,'#b8cae8');A(3,5,10,1,h.trim);if(!r)A(7,3,2,2,h.glow)},
  q(A,h){for(const[x,y]of[[9,3],[10,1],[11,-1],[12,-3]]){A(x,y,3,1,'#ffffff');A(x,y+1,3,1,'#b8cae8')}A(5,4,7,1,h.trim);A(6,2,1,2,h.glow)},
  p({R,T,E,P,cx},h){for(const s of[-1,1])for(const[y,q,c]of[[20,18,'#b8cae8'],[16,11,'#ffffff'],[12,4,'#b8cae8'],[8,-2,'#ffffff']])T(cx+s*14,y+3,cx+s*17,y-4,cx+s*31,q,c);R(13,20,38,3,h.trim);T(cx-5,20,cx+5,20,cx,10,h.trim);E(cx,17,2,2,h.glow);P(cx-1,16,'#ffffff')}},
 stern:{g(A,h){A(7,4,11,2,h.c);A(7,2,1,2,h.c);A(9,0,1,4,h.c);A(12,-3,1,7,h.c);A(15,0,1,4,h.c);A(17,2,1,2,h.c);A(11,-2,3,1,h.glow);A(12,-4,1,1,'#ffffff');A(9,-1,1,1,h.glow);A(15,-1,1,1,h.glow);A(8,4,2,2,h.glow)},
  v(A,h){A(4,3,8,2,h.c);A(4,1,1,2,h.c);A(7,-1,2,4,h.c);A(11,1,1,2,h.c);A(6,0,4,1,h.glow);A(4,0,1,1,h.glow);A(11,0,1,1,h.glow)},
  q(A,h){A(5,3,7,2,h.c);A(5,0,1,3,h.c);A(8,1,1,2,h.c);A(11,1,1,2,h.c);A(5,-1,1,1,h.glow);A(5,3,1,1,h.glow)},
  p({R,Ln,E,P,T,cx},h){Ln(14,17,cx,13,h.c,2);Ln(cx,13,49,17,h.c,2);for(const[d,b,t]of[[0,13,-1],[7,14,5],[-7,14,5],[13,16,9],[-13,16,9]]){T(cx+d-2,b,cx+d+2,b,cx+d,t,h.c);R(cx+d-1,t,3,1,h.glow);R(cx+d,t-1,1,3,h.glow)}E(cx,14,2.4,2.4,h.glow);P(cx-1,13,'#ffffff')}},
 rabe:{g(A,h){A(8,3,9,1,h.trim);A(12,-6,3,7,h.c,1);A(14,-8,3,4,h.c,1);A(16,-3,2,4,'#383064');A(17,-6,2,5,'#4a4478');A(19,-9,2,5,'#383064');A(20,-11,1,3,'#5a5490');A(9,2,2,2,h.glow)},
  v(A,h,r){A(6,-2,4,2,h.c,1);A(7,-3,2,1,h.c);A(5,1,6,1,h.trim);A(11,-2,1,4,'#4a4478');A(12,-3,1,4,'#5a5490');if(!r)A(7,1,2,1,h.glow)},
  q(A,h){A(6,-2,4,2,h.c,1);A(8,-3,3,1,h.c);A(5,1,6,1,h.trim);A(10,-3,1,4,'#4a4478');A(11,-4,1,4,'#5a5490');A(5,1,1,1,h.glow)},
  p({R,E,T,Ln,P,cx},h){for(const[x,y]of[[58,-2],[54,-4],[50,-3]]){T(42,10,46,11,x,y,'#383064');Ln(44,10,x-1,y+1,'#5a5490')}R(18,8,28,3,h.trim);E(cx-3,9,3,3,h.glow);P(cx-4,8,'#ffffff');for(const x of[8,14,50,56])T(x-2,14,x+3,14,x,20,h.c)}}
};
const EHD=(hv,teil,...r)=>{const e=hv&&EHELM[hv.k];if(e&&e[teil])e[teil](...r)};

/* ---------- Werte ---------- */
Object.assign(EQ.hauptmannsspeer.v,{k:'hauptmann'});
Object.assign(EQ.ritterlanze.v,{k:'lanze'});
Object.assign(EQ.sonnenpike.v,{k:'sonne',fx:'#ffd050'});
Object.assign(EQ.koenigsspeer.v,{k:'koenig',fx:'#ffe07a'});
const EPISCH={
 falkenspeer:{n:'Falkenspeer',s:'w',who:['cassian'],atk:10,spd:3,p:210,ch:2,v:{t:'speer',k:'falke',c:'#a8d8d0',fx:'#c0fff0'}},
 sturmdreizack:{n:'Sturmdreizack',s:'w',who:['cassian'],atk:17,mag:6,p:480,ch:3,v:{t:'speer',k:'sturm',c:'#b8d8f0',fx:'#7af0ff',glow:'#7af0ff'}},
 wyrmstachel:{n:'Wyrmstachel',s:'w',who:['cassian'],atk:26,spd:1,drop:4,v:{t:'speer',k:'wyrm',c:'#ece2c0',fx:'#9aff5a',glow:'#9aff5a'}},
 letztewache:{n:'Letzte Wache',s:'w',who:['cassian'],atk:28,def:4,p:900,ch:4,v:{t:'speer',k:'ewig',c:'#5a6078',fx:'#ffd878',glow:'#ffd878'}},
 schwarzesonne:{n:'Schwarze Sonne',s:'w',who:['kael'],atk:25,mag:5,p:950,ch:4,v:{t:'klinge',k:'finster',c:'#1a1020',fx:'#ff9a2a',glow:'#ffd060'}},
 himmelsspalter:{n:'Himmelsspalter',s:'w',who:['kael','sigrun','tarek'],atk:23,spd:2,drop:4,v:{t:'klinge',k:'himmel',c:'#58b8f0',fx:'#a8f0ff',glow:'#a8f0ff'}},
 walkuerenschwinge:{n:'Walkürenschwinge',s:'w',who:['sigrun'],atk:25,spd:4,p:850,ch:4,v:{t:'klinge',k:'walk',c:'#e8f0fc',fx:'#d8ecff',glow:'#6ab0ff'}},
 kessellicht:{n:'Licht von Kessel',s:'w',who:['tarek'],atk:27,spd:3,p:800,ch:4,v:{t:'klinge',k:'kessel',c:'#8e96a8',fx:'#ffe9a0',glow:'#ffe9a0'}},
 mondsichel:{n:'Mondsichel',s:'w',who:['serana'],atk:26,spd:4,p:800,ch:4,v:{t:'klinge',k:'sichel',c:'#c8d0f0',fx:'#c89aff',glow:'#c89aff'}},
 vulkanspalter:{n:'Vulkanspalter',s:'w',who:['brann'],atk:28,spd:-1,p:900,ch:4,v:{t:'axt',k:'vulkan',big:1,c:'#3a3038',fx:'#ff6a1a',glow:'#ff6a1a'}},
 phoenixstab:{n:'Phönixstab',s:'w',who:['lyra'],atk:4,mag:24,def:3,p:850,ch:4,v:{t:'stab',k:'phoenix',c:'#8a3a1a',o:'#ff8a2a',fx:'#ffb040',glow:'#ffe9a0'}},
 kometenstab:{n:'Kometenstab',s:'w',who:['ivette'],atk:4,mag:25,p:850,ch:4,v:{t:'stab',k:'komet',c:'#26326e',o:'#8ae0ff',fx:'#8ae0ff',glow:'#d8f8ff'}},
 rabenstab:{n:'Rabenstab',s:'w',who:['morla'],atk:4,mag:25,p:850,ch:4,v:{t:'stab',k:'rabe',c:'#30283c',o:'#b070ff',fx:'#b070ff',glow:'#b070ff'}},
 nachtstahl:{n:'Nachtstahlrüstung',s:'a',who:['kael','cassian','sigrun','tarek'],def:14,spd:1,p:520,ch:3,v:{t:'platte',k:'nacht',c:'#2c3044',trim:'#7a84a0',glow:'#a070ff'}},
 schattenmantel:{n:'Schattenmantel',s:'a',who:['serana'],def:11,spd:3,p:450,ch:3,v:{t:'leder',k:'schatten',c:'#2e2638',tuch:'#4a3468',glow:'#c89aff'}},
 drachenpanzer:{n:'Drachenpanzer',s:'a',who:['kael','brann','cassian'],def:18,atk:2,drop:4,v:{t:'platte',k:'drache',c:'#8a2a24',trim:'#c89a3a',glow:'#ff9a2a'}},
 koenigsgarde:{n:'Rüstung der Königsgarde',s:'a',who:['cassian'],def:17,mag:2,p:750,ch:4,v:{t:'platte',k:'garde',c:'#a02434',trim:'#f0c040',cape:'#8a1a2a'}},
 walkuerenpanzer:{n:'Walkürenpanzer',s:'a',who:['sigrun'],def:15,spd:3,p:720,ch:4,v:{t:'platte',k:'walk',c:'#dfe6f4',trim:'#e0b040',tab:'#34559c',glow:'#6ab0ff'}},
 baerenpanzer:{n:'Bärenfellpanzer',s:'a',who:['brann'],def:17,atk:2,p:700,ch:4,v:{t:'schuppe',k:'baer',c:'#5a4a3e',fell:'#b0a28e'}},
 phoenixgewand:{n:'Phönixgewand',s:'a',who:['lyra'],def:11,mag:7,p:700,ch:4,v:{t:'robe',k:'phoenix',c:'#b8321e',trim:'#ffd050',sash:'#ff8a2a',glow:'#ffe9a0'}},
 sternenrobe:{n:'Sternenrobe',s:'a',who:['ivette'],def:10,mag:8,p:700,ch:4,v:{t:'robe',k:'stern',c:'#1e2a66',trim:'#e0b040',sash:'#5a7ad8',glow:'#fff0a0'}},
 rabenrobe:{n:'Rabenrobe',s:'a',who:['morla'],def:9,mag:9,p:700,ch:4,v:{t:'robe',k:'rabe',c:'#4c3480',trim:'#a0a8c0',sash:'#6a3a9a',glow:'#c89aff'}},
 nachthelm:{n:'Nachtstahlhelm',s:'h',who:['kael','cassian','sigrun','tarek'],def:6,spd:1,p:300,ch:3,v:{t:'helm',k:'nacht',c:'#2c3044',glow:'#a070ff'}},
 drachenhelm:{n:'Drachenhelm',s:'h',who:['kael','brann','cassian'],def:8,atk:2,drop:4,v:{t:'helm',k:'drache',c:'#8a2a24',trim:'#c89a3a',glow:'#ff9a2a'}},
 gardehelm:{n:'Helm der Königsgarde',s:'h',who:['cassian'],def:8,mag:1,p:420,ch:4,v:{t:'helm',k:'garde',c:'#d8dce8',trim:'#f0c040',busch:'#a8202f'}},
 walkuerenhelm:{n:'Walkürenhelm',s:'h',who:['sigrun'],def:6,spd:2,p:380,ch:4,v:{t:'helm',k:'walk',c:'#dfe6f4',trim:'#e0b040',glow:'#6ab0ff'}},
 sternendiadem:{n:'Sternendiadem',s:'h',who:['lyra','ivette'],def:3,mag:6,p:400,ch:4,v:{t:'reif',k:'stern',c:'#e0b040',glow:'#8ae0ff'}},
 rabenhut:{n:'Rabenhut',s:'h',who:['morla'],def:3,mag:7,p:380,ch:4,v:{t:'hut',k:'rabe',c:'#1e1a30',trim:'#a0a8c0',glow:'#c89aff'}}
};
Object.assign(EQ,EPISCH);
Object.assign(I18N_D,{
 'Kopfschutz anzeigen':'Show headgear',
 'Falkenspeer':'Falcon Spear','Sturmdreizack':'Storm Trident','Wyrmstachel':'Wyrm Fang','Letzte Wache':'Last Watch','Schwarze Sonne':'Black Sun','Himmelsspalter':'Skysplitter','Walkürenschwinge':'Valkyrie Wing',
 'Licht von Kessel':'Light of Kessel','Mondsichel':'Crescent Moon','Vulkanspalter':'Volcano Cleaver','Phönixstab':'Phoenix Staff','Kometenstab':'Comet Staff','Rabenstab':'Raven Staff',
 'Nachtstahlrüstung':'Nightsteel Armor','Schattenmantel':'Shadow Cloak','Drachenpanzer':'Dragon Mail','Rüstung der Königsgarde':'Royal Guard Armor','Walkürenpanzer':'Valkyrie Armor','Bärenfellpanzer':'Bearskin Armor',
 'Phönixgewand':'Phoenix Gown','Sternenrobe':'Star Robe','Rabenrobe':'Raven Robe','Nachtstahlhelm':'Nightsteel Helm','Drachenhelm':'Dragon Helm','Helm der Königsgarde':'Royal Guard Helm','Walkürenhelm':'Valkyrie Helm','Sternendiadem':'Star Diadem','Rabenhut':'Raven Hat',
 'Aus den abgeworfenen Schuppen lässt sich noch mehr machen.':'There is still more to be made from the scales it shed.'
});
