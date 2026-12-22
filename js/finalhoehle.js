// Sunseal · Die alte Höhle im Finale: Kristalle, Wurzeln, Wandmalereien, eine Quelle und Licht von oben
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gebaeude.js, vor start.js).
// Begehbar ist genau dasselbe wie vorher. Solange Kael das Siegel trägt, leuchten die Kristalle kalt violett, danach türkis.

/* ---------- Eigener Fels und Boden ---------- */
{const o=lsTon(['#17182a','#1c1e33','#23263e'],16,401),ok=lsC('#343a5c'),F=['#363a58','#434868','#50567a','#22253c'].map(lsC);
 lsArt('urfels',9,(x,y)=>lsRnd(x,y,402)>.985?ok:o(x,y),{hoch:15,lippe:'#7a86b4',wand:(x,y,t,h)=>{const n=lsRausch(x,y*1.5,6,411)*.65+lsRausch(x*.4,y*3,5,414)*.35;return lsHell(F[n>.355&&n<.375?3:n<.36?0:n<.62?1:2],1.15-.4*t/h)}});
 const b=lsTon(['#474a62','#535770','#60647e'],22,421),bd=lsC('#393c54'),bh=lsC('#7a80a0'),mo=['#3e6a56','#4c7c62'].map(lsC);
 lsArt('urboden',1,(x,y)=>{const r=lsRnd(x,y,422),m=lsRausch(x,y,26,423)*.8+lsRausch(x,y,5,424)*.2;if(m>.66&&r>.25)return mo[r>.6?1:0];return r<.03?bd:r>.985?bh:b(x,y)})}
// nass = Felder in der Wand, die als Quelle gemalt werden (betreten kann man sie weiterhin nicht)
LS_KARTE.hoehle={W:'urfels',c:'urboden',nass:[[6,5],[7,5],[8,5],[9,5],[6,6],[7,6],[8,6],[9,6]]};

/* ---------- Was fest an Wand und Boden sitzt ---------- */
// Wurzel als Folge kleiner Stücke: dick am Anfang, dünn am Ende
function fhWurzel(R,x,y,rx,ry,l,d,s){let a=x,b=y,p=[];for(let i=0;i<l;i++){const w=Math.max(1,Math.round(d*(1-i/l)));a+=rx+(lsRausch(i*3,s*50,11,431)-.5)*1.7;b+=ry+(lsRausch(i*3,s*50+99,13,432)-.5)*1.1;p.push([Math.round(a),Math.round(b),w])}
  for(const[a,b,w]of p){R(a-1,b-1,w+2,w+2,'#140e12')}for(const[a,b,w]of p){R(a,b,w,w,'#6a4a34');R(a,b,Math.max(1,w>>1),1,'#9a7450');if(w>2)R(a+w-1,b+1,1,w-1,'#442e20')}}
// Malereien: Ocker, Weiß und Ruß. Eine Reihe von Menschen legt die Hand auf einen grauen Stein.
function fhMalerei(R,x,y){const O='#c8743c',W_='#e8dcc0',S_='#2a2030',G='#e0b050',r=(a,b,w,h,c)=>R(x+a,y+b,w,h,c);
  const mensch=(a,k,c,arm)=>{const h=k?7:10,b=12-h;r(a+1,b,2,2,c);r(a,b+2,4,h-5,c);r(a,b+h-3,1,3,c);r(a+3,b+h-3,1,3,c);if(arm)r(arm>0?a+4:a-2,b+3,2,1,c)};
  const hand=(a,b,c)=>{r(a,b+2,4,3,c);for(let i=0;i<4;i++)r(a+i,b+(i===0||i===3?1:0),1,2,c);r(a-1,b+3,1,1,c)};
  // Sonne und Mond an den Enden
  const kreis=(a,b,q,c)=>{for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++)if(i*i+j*j<=q*q+1)r(a+i,b+j,1,1,c)};
  kreis(10,6,3,G);for(const[a,b]of[[10,0],[10,12],[4,6],[16,6],[6,2],[14,2],[6,10],[14,10]])r(a,b,1,1,G);
  kreis(214,6,4,W_);kreis(216,5,3,'#434868');
  hand(24,2,O);hand(32,6,W_);
  mensch(44,0,O,1);mensch(52,1,W_,1);mensch(60,0,O,1);mensch(70,0,O,1);mensch(78,1,O,1);mensch(86,0,W_,1);
  // der alte Stein in der Mitte, darüber die Toten als helle Umrisse
  r(97,3,14,10,S_);r(98,4,12,8,'#9aa0a0');r(99,4,8,1,'#d0d4d0');r(102,6,4,1,S_);r(102,6,1,4,S_);r(105,7,1,3,S_);r(103,9,2,1,S_);for(const[a,b]of[[95,0],[100,0],[107,0],[112,1]]){r(a,b,2,2,W_)}
  mensch(118,0,W_,-1);mensch(126,1,O,-1);mensch(134,0,O,-1);mensch(142,1,W_,-1);mensch(150,0,O,-1);
  // Wolf und Hirsch
  r(162,6,9,3,S_);r(170,4,4,3,S_);r(171,3,1,1,S_);r(173,3,1,1,S_);for(const a of[162,164,168,170])r(a,9,1,3,S_);r(160,5,2,1,S_);r(172,5,1,1,G);
  r(182,6,8,3,O);r(189,3,2,4,O);r(190,2,3,2,O);for(const[a,b]of[[188,0],[190,0],[192,0],[189,1],[191,1]])r(a,b,1,1,O);for(const a of[182,184,187,189])r(a,9,1,3,O);
  hand(200,5,O)}
LS_NACH.hoehle=(t,L,R)=>{
  const B=(x,y)=>[x*16,y*16];
  // Vorplatz der Kinder: alter Steinkreis im Boden
  const mx=184,my=244;const ring=(rx,ry,c,n,w)=>{for(let i=0;i<n;i++){const a=i*2*Math.PI/n;R(Math.round(mx+Math.cos(a)*rx)-(w>>1),Math.round(my+Math.sin(a)*ry),w,Math.max(1,w>>1),c)}};
  t.save();t.globalAlpha=.5;t.fillStyle='#6e748e';t.beginPath();t.ellipse(mx,my,62,27,0,0,7);t.fill();t.globalAlpha=1;t.restore();
  ring(62,27,'#2c2f46',34,9);ring(62,26,'#8c92ae',34,7);ring(62,25,'#b0b6cc',34,4);ring(44,18,'#3c4058',150,1);ring(42,17,'#9aa0ba',150,1);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;for(let r=20;r<42;r++)if(r%5)R(Math.round(mx+Math.cos(a)*r),Math.round(my+Math.sin(a)*r*.42),1,1,'#3c4058')}
  // Moos und kleine weiße Blumen, wo das Licht hinfällt
  for(let i=0;i<150;i++){const a=lsRnd(i,1,441)*6.28,d=Math.sqrt(lsRnd(i,2,441)),x=Math.round(mx+Math.cos(a)*d*50),y=Math.round(my+2+Math.sin(a)*d*21);R(x,y,2+(i%2),1,i%3?'#4e8a5c':'#6aa870');if(i%9===0){R(x,y-2,1,3,'#3f7a4c');R(x-1,y-3,3,1,'#f4f0e0');R(x,y-4,1,3,'#f4f0e0');R(x,y-3,1,1,'#f0c848')}}
  // Lager der Kinder: Decken, Kreidebilder, Schälchen
  for(const[x,y,c,d]of[[104,252,'#8a4a4a','#b87060'],[240,254,'#4a5a8a','#7288b8'],[262,242,'#6a7a3a','#94a458']]){R(x-1,y-1,22,11,'#1a1626');R(x,y,20,9,c);R(x,y,20,1,d);R(x+7,y+1,1,8,d);R(x+13,y+1,1,8,d);R(x+1,y+2,5,5,'#d8d0bc');R(x+1,y+6,5,1,'#a89e8a')}
  for(const[x,y]of[[136,262],[222,264]]){R(x,y,6,3,'#1a1626');R(x+1,y,4,2,'#b08858');R(x+1,y,4,1,'#e0c090')}
  const kr=(x,y,c)=>{R(x+1,y,2,2,c);R(x,y+2,4,1,c);R(x+1,y+3,2,2,c);R(x,y+5,1,2,c);R(x+3,y+5,1,2,c)};kr(84,226,'#e8e4f0');kr(90,227,'#f0c8a0');kr(96,226,'#a8d0f0');for(let i=0;i<6;i++)R(103+i*2,224+(i%2),1,1,'#f0d870');R(105,221,5,1,'#f0d870');R(107,219,1,5,'#f0d870');
  // Hannes Holzvogel mit dem kaputten Flügel, weit hinten in der Ecke
  R(290,263,9,5,'#1a1626');R(291,264,6,3,'#a8743c');R(296,263,2,2,'#c89456');R(298,264,1,1,'#e8b040');R(292,262,3,2,'#c89456');R(287,268,3,1,'#c89456');
  // Malerei auf der Rückwand der großen Kammer, dazu Handabdrücke in den Gängen
  fhMalerei(R,68,177);
  for(const[x,y,c]of[[88,18,'#c8743c'],[96,21,'#e8dcc0'],[222,17,'#c8743c'],[150,113,'#e8dcc0'],[60,113,'#c8743c'],[200,145,'#c8743c'],[207,148,'#e8dcc0']]){R(x,y+2,4,3,c);for(let i=0;i<4;i++)R(x+i,y+(i%3?0:1),1,2,c)}
  // Wurzeln der alten Bäume brechen durch die Decke
  for(const w of[[70,14,.2,.9,26,5,1],[78,14,-.3,.8,20,3,2],[236,12,-.2,.95,26,5,3],[228,14,.35,.7,22,3,4],[64,176,-.02,.95,46,6,9],[58,182,.1,.9,34,4,10],[290,176,-.1,.9,42,6,12],[298,182,.15,.95,40,4,13],[132,48,.15,.9,24,4,14],[146,50,-.3,.8,18,3,15],[212,80,.25,.85,26,4,5],[222,82,-.2,.9,20,3,6],[112,112,.3,.8,26,4,7],[104,114,-.25,.85,18,3,8],[250,144,.2,.9,22,4,16],[70,144,-.2,.85,20,3,17]])fhWurzel(R,...w);
  // Tropfsteine im Dunkeln
  for(const[x,y,h]of[[40,52,14],[200,60,16],[222,74,12],[126,58,0],[330,150,15],[20,214,16],[344,206,14],[18,84,13],[150,286,12],[250,286,14],[300,40,14]]){for(let j=0;j<h;j++){const w=1+(j*.28+lsRnd(x,j,461)*.8|0);R(x-w-1,y-h+j,w*2+2,1,'#0e0f1c');R(x-w,y-h+j,w*2,1,'#3a3f60');R(x-w,y-h+j,w,1,'#58608a')}}
};

/* ---------- Kristalle und Licht ---------- */
// [x, y in Pixeln (Fuß), Größe 1–3, leuchtet weit]
const FH_KRISTALL=[[52,30,2,1],[262,30,2],[100,112,1],[92,110,2,1],[192,80,1],[152,112,2],[290,92,2],[314,112,1],[26,130,2,1],[24,166,1],[132,158,1],[232,158,2,1],[316,160,2],[58,210,3,1],[50,226,2],[52,262,2],[310,218,3,1],[322,226,1],[330,262,2,1],[90,286,2],[276,284,3,1],[268,286,1],[180,286,1]];
const fhFarbe=()=>S.seal?['#5a3a9a','#8a5ad0','#c8a0ff','#f4e8ff','150,90,255']:['#1a7a88','#2ab8b8','#7af0e0','#f0fffa','70,230,215'];
const fhBild={};
function fhKristall(n){const f=fhFarbe(),k=n+f[0];if(fhBild[k])return fhBild[k];
  const c=document.createElement('canvas');c.width=28;c.height=30;const t=c.getContext('2d');
  const spitze=(x,h,w,s)=>{for(let j=0;j<h+1;j++){const q=Math.min(w,1+j*.8)/2,a=Math.round(x-q+(h-j)*s);t.fillStyle='#0e0a1c';t.fillRect(a-1,28-h+j,Math.ceil(q*2)+2,2)}for(let j=0;j<h;j++){const q=Math.min(w,1+j*.8)/2,a=Math.round(x-q+(h-j)*s),b=Math.ceil(q*2);t.fillStyle=f[0];t.fillRect(a,29-h+j,b,1);t.fillStyle=f[1];t.fillRect(a,29-h+j,Math.max(1,b-Math.ceil(b/3)),1);t.fillStyle=f[2];t.fillRect(a,29-h+j,Math.max(1,b/3|0),1);if(j>1&&j<h*.55){t.fillStyle=f[3];t.fillRect(a,29-h+j,1,1)}}};
  if(n===3){spitze(6,13,5,-.18);spitze(21,15,5,.16);spitze(13,25,7,0);spitze(17,11,4,.1);spitze(9,8,4,-.1)}else if(n===2){spitze(9,10,4,-.15);spitze(14,17,6,0);spitze(19,9,4,.18)}else{spitze(12,8,4,-.1);spitze(16,11,4,.1)}
  return fhBild[k]=c}
const fhGlut={};
function fhSchein(rgb,r){const k=rgb+r;if(fhGlut[k])return fhGlut[k];const c=document.createElement('canvas');c.width=c.height=r*2;const t=c.getContext('2d'),G=t.createRadialGradient(r,r,0,r,r,r);G.addColorStop(0,`rgba(${rgb},.42)`);G.addColorStop(.4,`rgba(${rgb},.16)`);G.addColorStop(1,`rgba(${rgb},0)`);t.fillStyle=G;t.fillRect(0,0,r*2,r*2);return fhGlut[k]=c}
LS_LEBEN.hoehle=(ox,oy)=>{for(const[x,y,n]of FH_KRISTALL){const a=x-ox-14,b=y-oy-29;if(a>W||b>H||a<-28||b<-30)continue;g.drawImage(fhKristall(n),a,b);
  const k=(now/1700+x*.37)%5;if(k<.3){g.fillStyle='#ffffff';const c=a+14,d=b+30-[0,9,14,22][n];g.fillRect(c-1,d,3,1);g.fillRect(c,d-1,1,3)}}};
{const alt=drawNight;drawNight=function(ox,oy){
  if(!S||S.map!=='hoehle')return alt(ox,oy);
  const loch=(x,y,rx,ry,k)=>{if(x<-rx||x>W+rx||y<-ry||y>H+ry)return;nc.save();nc.translate(x,y);nc.scale(1,ry/rx);const G=nc.createRadialGradient(0,0,0,0,0,rx);G.addColorStop(0,`rgba(0,0,0,${k})`);G.addColorStop(.55,`rgba(0,0,0,${k*.62})`);G.addColorStop(1,'rgba(0,0,0,0)');nc.fillStyle=G;nc.fillRect(-rx,-rx,rx*2,rx*2);nc.restore()};
  nc.globalCompositeOperation='source-over';nc.clearRect(0,0,W,H);nc.fillStyle='rgba(5,6,22,.56)';nc.fillRect(0,0,W,H);nc.globalCompositeOperation='destination-out';
  loch(P.px-ox+8,P.py-oy+6,60,60,.85);loch(184-ox,236-oy,112,66,1);loch(184-ox,186-oy,130,22,.6);loch(128-ox,96-oy,52,34,.7);
  for(const[x,y,n,l]of FH_KRISTALL)loch(x-ox,y-8-oy,l?44:22+n*4,l?44:22+n*4,.7);
  const feuer=ents().filter(e=>e.fire);for(const e of feuer)loch(e.x*T-ox+8,e.y*T-oy+8,64,64,.95);
  g.drawImage(NC,0,0);
  const f=fhFarbe(),p=.85+.15*Math.sin(now/900);g.save();g.globalCompositeOperation='lighter';
  for(const[x,y,n,l]of FH_KRISTALL){const r=l?42:26,X=x-ox,Y=y-9-oy;if(X<-r||X>W+r||Y<-r||Y>H+r)continue;g.globalAlpha=(l?.85:.6)*(.8+.2*Math.sin(now/800+x));g.drawImage(fhSchein(f[4],r),X-r,Y-r)}
  g.globalAlpha=.5*p;g.drawImage(fhSchein('80,190,230',46),128-ox-46,96-oy-46);
  for(const e of feuer){g.globalAlpha=.7+.08*Math.sin(now/130);g.drawImage(fhSchein('255,140,50',52),e.x*T+8-52-ox,e.y*T+8-52-oy)}
  // Tageslicht fällt durch einen Spalt auf den Platz der Kinder
  const lx=184-ox,ly=262-oy;g.globalAlpha=p;for(const[a,b,k]of[[13,46,.13],[7,28,.12],[3,13,.1]]){const G=g.createLinearGradient(0,ly-108,0,ly);G.addColorStop(0,'rgba(255,244,206,0)');G.addColorStop(.4,`rgba(255,244,206,${k*1.25})`);G.addColorStop(.82,`rgba(255,238,190,${k*.7})`);G.addColorStop(1,'rgba(255,238,190,0)');g.fillStyle=G;g.beginPath();g.moveTo(lx-26-a,ly-108);g.lineTo(lx-26+a,ly-108);g.lineTo(lx+b,ly);g.lineTo(lx-b,ly);g.fill()}
  g.restore();
  // Staub im Licht, Funken über der Quelle
  for(let i=0;i<20;i++){const k=(now/11000+i*.137)%1,x=lx-24*(1-k)+Math.sin(now/1700+i*2.3)*(12+k*24),y=ly-104+k*100;g.globalAlpha=.75*Math.sin(k*Math.PI);g.fillStyle=i%4?'#fff0c0':'#ffffff';g.fillRect(Math.round(x),Math.round(y),1,1)}
  for(let i=0;i<9;i++){const k=(now/5200+i*.173)%1;g.globalAlpha=.8*Math.sin(k*Math.PI);g.fillStyle=f[2];g.fillRect(Math.round(100+(i*37)%58-ox+Math.sin(now/900+i)*3),Math.round(108-k*26-oy),1,1)}
  g.globalAlpha=1}}

/* ---------- Kampf in der Höhle ---------- */
MAPS.hoehle.bg='urhoehle';BBG.urhoehle=['#0e1024','#434868','#535770','#2c2f46'];
BG_MEHR.urhoehle=({R,grad,ell,layer,ground,ctx})=>{
  const r=(a,b)=>lsRnd(a,b,451);
  grad(0,84,['#14162a','#2a2e4c','#363a5c']);
  // Rückwand aus runden Felslagen
  for(let y=0;y<82;y+=2)for(let x=0;x<320;x+=2){const n=lsRausch(x,y*1.8,26,452)*.7+lsRausch(x,y*2,8,453)*.3;R(x,y,2,2,n<.36?'#22253c':n<.5?'#30344f':n<.66?'#3c4162':'#4a5076')}
  // Malerei quer über die Wand, doppelt so groß
  const t=ctx();t.save();t.translate(26,30);t.scale(1.25,1.9);fhMalerei((x,y,w,h,c)=>{t.fillStyle=c;t.globalAlpha=.8;t.fillRect(x,y,w,h)},0,0);t.restore();
  R(0,80,320,4,'#1a1c30');
  ground(83,['#535770','#474a62','#62678a','#393c54']);
  ell(170,142,122,20,'#3a3e58');ell(170,141,118,18,'#767c9a');ell(170,142,108,15,'#5a5f7a');
  for(let i=0;i<150;i++){const a=r(i,1)*6.28,d=Math.sqrt(r(i,2)),x=170+Math.cos(a)*d*100,y=142+Math.sin(a)*d*13;R(x|0,y|0,3,1,i%3?'#4e8a5c':'#6aa870');if(i%12===0){R(x|0,(y|0)-3,1,3,'#3f7a4c');R((x|0)-1,(y|0)-4,3,1,'#f4f0e0');R(x|0,(y|0)-5,1,3,'#f4f0e0')}}
  // Wurzeln und Tropfsteine von der Decke
  for(const[x,l,d,s]of[[8,86,10,1],[24,60,6,2],[44,34,4,3],[300,90,10,4],[284,58,6,5],[262,32,4,6],[150,20,4,7],[180,24,4,8]])fhWurzel(R,x,-4,x<160?.12:-.12,1,l,d,s+20);
  for(const[x,h]of[[70,22],[98,14],[124,26],[206,20],[232,28],[250,13]])for(let j=0;j<h;j++){const w=Math.max(1,Math.round((h-j)*.3));R(x-w-1,j,w*2+2,1,'#0e0f1c');R(x-w,j,w*2,1,'#30344f');R(x-w,j,w,1,'#565d88')}
  // Kristalle: ihre Farbe hängt am Siegel, darum eine eigene Schicht je Zustand
  for(const mit of[true,false])layer({nur:()=>!!S.seal===mit},()=>{const c=ctx(),k0=S.seal;S.seal=mit;c.imageSmoothingEnabled=false;
    for(const[x,y,n,z]of[[34,90,3,2],[66,88,2,1],[290,92,3,2],[258,88,2,1],[312,110,2,2],[8,118,2,2],[142,84,1,1],[200,84,1,1]]){const q=26*z,G=fhSchein(fhFarbe()[4],42);c.drawImage(G,x-q,y-10*z-q,q*2,q*2);c.drawImage(fhKristall(n),x-14*z,y-29*z,28*z,30*z)}S.seal=k0});
  layer({pulse:[.55,1],ps:5600},()=>{const c=ctx();for(const[a,b,k]of[[26,96,.12],[14,60,.1],[6,30,.08]]){const G=c.createLinearGradient(0,0,0,160);G.addColorStop(0,`rgba(255,244,206,${k*1.4})`);G.addColorStop(1,'rgba(255,238,190,0)');c.fillStyle=G;c.beginPath();c.moveTo(150-a,0);c.lineTo(150+a,0);c.lineTo(178+b,160);c.lineTo(178-b,160);c.fill()}})};
