// Sunseal · Gegnerbilder: neu gezeichnete Tiere, Untote, Schatten und Steinwesen für den Kampf
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach grossfiguren.js, vor orte.js).
// Alles selbst gezeichnet. Gemalt wird auf dem feinen Raster aus grossfiguren.js: runde Formen bekommen
// Licht von links oben, kühle Schatten und warme Lichter. Mitte ist x=40, der Boden y=60; alle schauen nach rechts.

/* ---------- Farben und Pinsel ---------- */
const gbMixC={};
function gbMix(a,b,k){const s=a+b+k;if(gbMixC[s])return gbMixC[s];const n=parseInt(a.slice(1),16),m=parseInt(b.slice(1),16);
  return gbMixC[s]='#'+[16,8,0].map(q=>Math.round(((n>>q)&255)*(1-k)+((m>>q)&255)*k).toString(16).padStart(2,'0')).join('')}
// Farbverlauf aus sieben Tönen, dunkel nach hell
const gbRamp=(b,n='#140c2c',l='#fff2c8')=>[gbMix(b,n,.76),gbMix(b,n,.55),gbMix(b,n,.3),b,gbMix(b,l,.18),gbMix(b,l,.36),gbMix(b,l,.58)];
const gbZ=(x,y)=>{const v=Math.sin(x*12.9898+y*78.233)*43758.5453;return v-Math.floor(v)};
// Oberflächen: verschieben die Helligkeit eines Bildpunkts
const GB_FELL=(x,y)=>gbZ(x+(y>>1),y>>1)>.72?-.13:gbZ(x-(y>>1),y>>1)<.16?.1:0,
  GB_STEIN=(x,y)=>{const v=gbZ(x>>1,y>>1);return v>.84?-.16:v<.12?.12:0},
  GB_RINDE=(x,y)=>{const v=(x+Math.round(Math.sin(y*.35)*1.4))%4;return v===0?-.2:v===2?.07:0},
  GB_HAUT=(x,y)=>gbZ(x>>1,y>>1)>.86?-.18:0;
// Größere Wesen (js/waechterbilder.js) geben ein größeres Raster an: Breite, Höhe, Platz nach oben, Lage der Mitte
function gbMal(s=1,rb=112,rh=80,ob=16,mx=54){
  const D=gfRaster(rb,rh,ob),G=D.G,X=x=>mx+(x-40)*s,Y=y=>60+(y-60)*s;let ox=0,oy=0;
  const hat=(x,y)=>{const r=G[y+ob];return r&&r[x]};
  const ton=(ra,k,x,y)=>ra[Math.max(0,Math.min(6,Math.floor(k*7+((x+y)&1?.16:-.16))))];
  const M={D,s,
    ruck(a,b){ox=a||0;oy=b||0},
    // einzelne Punkte und Kästchen: Lage wird mitskaliert, Größe nicht
    p(x,y,c,w=1,h=1){D.R(Math.round(X(x+ox)),Math.round(Y(y+oy)),w,h,c)},
    ln(x0,y0,x1,y1,c,t=1){D.Ln(X(x0+ox),Y(y0+oy),X(x1+ox),Y(y1+oy),c,t)},
    // Kugel; tx = Oberfläche, rand=0 lässt die dunkle Trennlinie weg
    k(cx,cy,rx,ry,ra,tx,rand=1){cx=X(cx+ox);cy=Y(cy+oy);rx*=s;ry*=s;const eins=typeof ra==='string';
      for(let y=Math.floor(cy-ry-1);y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx-1);x<=cx+rx+1;x++){const a=(x-cx)/rx,b=(y-cy)/ry,d=a*a+b*b;
        if(d>1){if(rand&&!eins&&hat(x,y)){const e=(x-cx)/(rx+1),f=(y-cy)/(ry+1);if(e*e+f*f<=1)D.P(x,y,ra[0])}continue}
        D.P(x,y,eins?ra:ton(ra,.46-a*.24-b*.4+Math.sqrt(1-d)*.1+(tx?tx(x,y):0),x,y))}},
    // Glied: Schlauch von A nach B mit zwei Dicken
    g(x0,y0,x1,y1,r0,r1,ra,tx,rand=1){x0=X(x0+ox);y0=Y(y0+oy);x1=X(x1+ox);y1=Y(y1+oy);r0*=s;r1*=s;const vx=x1-x0,vy=y1-y0,l=vx*vx+vy*vy||1,m=Math.max(r0,r1)+1,eins=typeof ra==='string';
      for(let y=Math.floor(Math.min(y0,y1)-m);y<=Math.max(y0,y1)+m;y++)for(let x=Math.floor(Math.min(x0,x1)-m);x<=Math.max(x0,x1)+m;x++){
        const t=Math.max(0,Math.min(1,((x-x0)*vx+(y-y0)*vy)/l)),r=Math.max(.55,r0+(r1-r0)*t),a=(x-x0-vx*t)/r,b=(y-y0-vy*t)/r,d=a*a+b*b;
        if(d>1){if(rand&&!eins&&hat(x,y)&&Math.hypot(x-x0-vx*t,y-y0-vy*t)<=r+.9)D.P(x,y,ra[0]);continue}
        D.P(x,y,eins?ra:ton(ra,.47-a*.3-b*.32+(tx?tx(x,y):0),x,y))}},
    // Kette aus Gliedern: [x,y,dicke]
    kette(l,ra,tx,rand=1){for(let i=0;i<l.length-1;i++)M.g(l[i][0],l[i][1],l[i+1][0],l[i+1][1],l[i][2],l[i+1][2],ra,tx,rand&&i===0)},
    // Vieleck; mit Verlauf: helle Kante oben links, dunkle unten rechts (Steinblock, Stoff, Flügel)
    v(pt,ra,tx,rand=1){const q=pt.map(([a,b])=>[X(a+ox),Y(b+oy)]),xs=q.map(e=>e[0]),ys=q.map(e=>e[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),eins=typeof ra==='string';
      const drin=(x,y)=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const[a,b]=q[i],[e,f]=q[j];if((b>y)!==(f>y)&&x<(e-a)*(y-b)/(f-b)+a)c=!c}return c};
      const li=[];for(let y=Math.floor(y0)-1;y<=y1+1;y++)for(let x=Math.floor(x0)-1;x<=x1+1;x++){const u=x+.01,v=y+.01;
        if(!drin(u,v)){if(rand&&!eins&&hat(x,y)&&(drin(u+1,v)||drin(u-1,v)||drin(u,v+1)||drin(u,v-1)))li.push([x,y,ra[0]]);continue}
        if(eins){li.push([x,y,ra]);continue}
        let k=.62-(y-y0)/(y1-y0+1)*.3-(x-x0)/(x1-x0+1)*.18+(tx?tx(x,y):0);
        if(!drin(u,v-1)||!drin(u-1,v))k+=.24;else if(!drin(u,v+1)||!drin(u+1,v))k-=.24;
        li.push([x,y,ton(ra,k,x,y)])}
      for(const e of li)D.P(...e)},
    // vorhandene Bildpunkte einfärben: f(x,y) in Malkoordinaten liefert [Farbe, Stärke] oder nichts. Fell, Schuppen und Schatten bleiben sichtbar
    faerbe(cx,cy,n,f){const x0=Math.round(X(cx+ox)),y0=Math.round(Y(cy+oy));for(let y=y0-n;y<=y0+n;y++)for(let x=x0-n;x<=x0+n;x++){const c=hat(x,y);if(!c||c.length!==7)continue;const e=f((x-x0)/s,(y-y0)/s);if(e)D.P(x,y,gbMix(c,e[0],Math.round(e[1]*20)/20))}},
    // leuchtender Punkt mit Schein
    glut(x,y,r,c,h='#ffffff'){M.k(x,y,r+1.2,r+1.2,gbMix(c,'#140c2c',.45),null,0);M.k(x,y,r,r,c,null,0);M.p(x,y,h)},
    aus(L){return D.out(L,12-mx,-29-ob)}};
  return M;
}
const gbLage=(o,pose,sw)=>({st:pose==='strike',ca:pose==='cast',ru:pose==='run',hu:pose==='hurt'||o.eye==='hurt',zu:o.eye==='blink'||o.eye==='closed'||pose==='hurt'||o.eye==='hurt',q:sw?1:0});

/* ---------- Hunde, Wölfe und Ratten ---------- */
function gbHund(o,L,pose,fr,sw){if(o.bw)return gbHundLauf(o,L);
  const a=o.art||'hund',M=gbMal(a==='krieg'||a==='asche'?.98:a==='hund'?.8:.88),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),wolf=a!=='hund';
  const r=gbRamp(o.body),f=gbRamp(gbMix(o.body,'#140c2c',.42)),be=gbRamp(o.bauch||gbMix(o.body,'#f4e4c4',.4)),rn=(st||ru)&&fr?1:0,t=GB_FELL;
  const kr=o.kralle||'#e8e0d0',h=st?3:0;
  // Schwanz
  if(wolf)M.kette([[25,40,2.6],[19,43+q,4],[14,49+q,3.4],[11,54,1]],r,t);else M.kette([[25,39,2],[20,35+q,2],[18,29+q*2,1.7],[21,25+q*2,1]],r,t);
  if(wolf)for(const[x,y]of[[13,51],[12,54],[15,53]])M.p(x,y+q,be[4]);
  // Beine auf der abgewandten Seite
  M.kette([[33,45,4],[31+rn*4,51,2.4],[34+rn*5,58,1.7]],f);M.p(34+rn*5,58,f[2],4,2);
  M.kette([[51,45,3.4],[53+h-rn*4,51,2.2],[53+h*2-rn*5,58,1.7]],f);M.p(53+h*2-rn*5,58,f[2],4,2);
  // Rumpf: Kruppe, schmale Taille, tiefe Brust
  M.g(30,41,48,40,6.6,8,r,t);M.k(49,42,8.4,9,r,t,0);M.k(30,42,7.4,7.6,r,t,0);
  M.g(36,48,48,50,1.6,2,be,null,0);
  // nahe Beine
  M.k(30,45,5.8,6.6,r,t);M.kette([[28,48,3.6],[25-rn*4,53,2.3],[28-rn*4,58.4,1.8]],r);M.p(27-rn*4,58,r[4],5,1);M.p(27-rn*4,59,r[2],6,1);
  M.kette([[48,46,4],[47+h+rn*4,52,2.4],[47+h*2+rn*5,58.4,1.9]],r);M.p(47+h*2+rn*5,58,r[4],5,1);M.p(47+h*2+rn*5,59,r[2],6,1);
  for(const x of[29-rn*4,31-rn*4,49+h*2+rn*5,51+h*2+rn*5])M.p(x,59.5,kr);
  // Hals und Kopf
  const hx=st?5:hu?-3:0,hy=st?4:ca?-6:hu?3:q;
  M.ruck(hx*.5,hy*.5);M.g(50,38,57,31,7.4,5.6,r,t);
  if(wolf)for(const[x,y,n]of[[45,34,5],[48,31,6],[51,27,6]]){M.v([[x-3,y+4],[x+4,y+3],[x-3-n*.5,y-n*.6]],r,null,0)}
  M.g(53,43,58,37,3,2.4,be,t,0);
  M.ruck(hx,hy);
  // Ohr hinten, Schädel, Schnauze
  if(wolf)M.v([[57,27],[61,28],[60,18]],f);else M.g(56,27,53,32,2,2.2,f);
  M.k(59,30,6.2,5.6,r,t);
  if(st||ca){M.v([[59,33],[70,34],[68,38],[60,39]],'#5a1420');M.g(60,38,68,40-(ca?1:0),2,1.2,r);M.ln(62,37,67,37,'#c84858');for(const x of[64,67])M.p(x,36,'#fff8e8',1,2)}
  M.g(62,32,70,33,3.2,2.1,r);M.g(62,34.6,69,35,1.2,.9,be,null,0);
  if(st||ca)for(const x of[63,66,69])M.p(x,35,'#fff8e8',1,2);else{M.ln(63,35.6,70,35,r[0]);M.p(68,36,'#fff8e8')}
  M.p(70,31,'#140c14',3,2);M.p(70,31,'#5a5060');
  if(wolf){M.v([[53,28],[59,26],[54,16]],r);M.ln(55,25,55,20,gbMix(o.body,'#c07080',.55))}else{M.g(56,26,53,33,2.6,3,gbRamp(o.dark))}
  // Auge
  if(zu)M.ln(61,30,64,30,r[0]);else{M.p(61,28,r[0],4,1);M.p(61,29,o.aug||'EYE',3,2);if(o.aug)M.p(63,29,'#140c14',1,2);else M.p(61,29,'HL')}
  M.ruck();
  // Besonderheiten
  if(a==='huete'){for(const[x,y]of[[49,39],[52,42],[50,46],[54,38],[46,48]])M.k(x+hx*.3,y+hy*.3,2.6,3,be,t,0);M.g(59+hx,26+hy,64+hx,31+hy,1.2,1,be,null,0);for(const x of[27-rn*4,47+h*2+rn*5])M.p(x,56,be[5],3,3)}
  if(a==='glut')for(const[p,b]of[[[32,40],[36,45]],[[40,37],[44,42]],[[47,40],[51,46]],[[29,45],[31,50]]]){M.ln(...p,p[0]+2,b[1]-2,'#a83818');M.ln(p[0]+2,b[1]-2,...b,'#ff8a30');M.p(p[0]+2,b[1]-2,'#ffe080');}
  if(a==='glut')for(const[x,y]of[[24,36],[33,30],[43,28],[18,40]])M.p(x+(fr?1:0),y-(fr?2:0),fr?'#ff9a40':'#c85020');
  if(a==='rauch'){const m=['#3e2e66','#5a4a90'];for(let i=0;i<7;i++)M.kette([[24+i*4,37-(i>4?(i-4)*3:0),2.4],[21+i*4-(fr?1:0),31-(i>4?(i-4)*3:0)-(i%2)*3,1.4],[22+i*4,27-(i>4?(i-4)*3:0)-(i%2)*4-(fr?1:0),.6]],m[i%2],null,0);
    for(const x of[24,33,46,53])M.kette([[x,57,2.2],[x-4,59,1.4],[x-8-(fr?1:0),58,.6]],m[x%2],null,0)}
  if(a==='krieg'){const e=gbRamp('#8a90a0');M.v([[31,35],[46,32],[50,37],[49,44],[32,44]],e);M.v([[31,43],[49,43],[49,46],[31,46]],gbRamp('#8a1a2a'));for(const x of[34,39,44])M.p(x,38,e[6]);M.v([[56,26],[63,25],[66,30],[62,29],[56,29]],e)}
  if(a==='asche'){M.ln(57+hx,26+hy,63+hx,33+hy,'#c89090');M.ln(33,39,38,44,'#c89090');M.ln(36,38,41,43,'#c89090')}
  return M.aus(L);
}
// Dieselbe Zeichnung mit freien Beinen, Schultern, Kopf und Rute; die Zahlen kommen aus bewegung.js
function gbHundLauf(o,L){
  const b=o.bw,pose=o.pose||'idle',fr=b.v1[0]>0?1:0,sw=0,{v1,v2,h1,h2,fy,ry}=b,a=o.art||'hund',M=gbMal(a==='krieg'||a==='asche'?.98:a==='hund'?.8:.88),{zu}=gbLage(o,pose,sw),ca=b.ma,st=0,q=b.q,wolf=a!=='hund';
  const r=gbRamp(o.body),f=gbRamp(gbMix(o.body,'#140c2c',.42)),be=gbRamp(o.bauch||gbMix(o.body,'#f4e4c4',.4)),t=GB_FELL;
  const kr=o.kralle||'#e8e0d0';
  // Schwanz
  const T=(x,y,X,Y,n,d)=>[x+(X-x)*b.ta-(b.ta>.5?0:q*d*.5),y+(Y-y)*b.ta+q*d*.6+ry,n];if(wolf)M.kette([T(25,40,25,39,2.6,0),T(19,43,18,36,4,.4),T(14,49,11,35,3.4,1),T(11,54,5,37,1,1.7)],r,t);else M.kette([[25,39+ry,2],[20-q*.3,35+ry,2],[18-q,29+ry,1.7],[21-q*2,25+ry,1]],r,t);
  if(wolf&&b.ta<.3)for(const[x,y]of[[14,50],[13,52]])M.p(x-q*.5,y+q*.6+ry,be[4]);
  // Beine auf der abgewandten Seite
  M.kette([[33,45+ry,4],[31+h2[0]*.8,51-h2[1]*.6+ry*.5,2.4],[34+h2[0],58-h2[1],1.7]],f);M.p(34+h2[0],58-h2[1],f[2],4,2);
  M.kette([[51,45+fy,3.4],[52+v2[0]*.6,51-v2[1]*.8+fy*.5,2.2],[53+v2[0],58-v2[1],1.7]],f);M.p(53+v2[0],58-v2[1],f[2],4,2);
  // Rumpf: Kruppe, schmale Taille, tiefe Brust
  M.g(30,41+ry,48,40+fy,6.6,8,r,t);M.k(49,42+fy,8.4,9,r,t,0);M.k(30,42+ry,7.4,7.6,r,t,0);
  M.g(36,48+(ry+fy)/2,48,50+fy,1.6,2,be,null,0);
  // nahe Beine
  M.k(30,45+ry,5.8,6.6,r,t);M.kette([[28,48+ry,3.6],[25+h1[0]*.8,53-h1[1]*.6+ry*.4,2.3],[28+h1[0],58.4-h1[1],1.8]],r);M.p(27+h1[0],58-h1[1],r[4],5,1);M.p(27+h1[0],59-h1[1],r[2],6,1);
  M.kette([[48,46+fy,4],[47+v1[0]*.6,52-v1[1]*.8+fy*.4,2.4],[47+v1[0],58.4-v1[1],1.9]],r);M.p(47+v1[0],58-v1[1],r[4],5,1);M.p(47+v1[0],59-v1[1],r[2],6,1);
  for(const[x,y]of[[29+h1[0],h1[1]],[31+h1[0],h1[1]],[49+v1[0],v1[1]],[51+v1[0],v1[1]]])M.p(x,59.5-y,kr);
  // Hals und Kopf
  const hx=b.hx,hy=b.hy+fy;
  M.ruck(hx*.5,hy*.5);M.g(50-hx*.3,38,57,31,7.4,5.6,r,t);
  if(wolf)for(const[x,y,n]of[[45,34,5],[48,31,6],[51,27,6]]){M.v([[x-3,y+4],[x+4,y+3],[x-3-n*.5,y-n*.6]],r,null,0)}
  M.g(53,43,58,37,3,2.4,be,t,0);
  M.ruck(hx,hy);
  // Ohr hinten, Schädel, Schnauze
  if(wolf)M.v([[57,27],[61,28],[60,18]],f);else M.g(56,27,53,32,2,2.2,f);
  M.k(59,30,6.2,5.6,r,t);
  if(st||ca){M.v([[59,33],[70,34],[68,38],[60,39]],'#5a1420');M.g(60,38,68,40-(ca?1:0),2,1.2,r);M.ln(62,37,67,37,'#c84858');for(const x of[64,67])M.p(x,36,'#fff8e8',1,2)}
  M.g(62,32,70,33,3.2,2.1,r);M.g(62,34.6,69,35,1.2,.9,be,null,0);
  if(st||ca)for(const x of[63,66,69])M.p(x,35,'#fff8e8',1,2);else{M.ln(63,35.6,70,35,r[0]);M.p(68,36,'#fff8e8')}
  M.p(70,31,'#140c14',3,2);M.p(70,31,'#5a5060');
  if(wolf){M.v([[53,28],[59,26],[54,16]],r);M.ln(55,25,55,20,gbMix(o.body,'#c07080',.55))}else{M.g(56,26,53,33,2.6,3,gbRamp(o.dark))}
  // Auge
  if(zu)M.ln(61,30,64,30,r[0]);else{M.p(61,28,r[0],4,1);M.p(61,29,o.aug||'EYE',3,2);if(o.aug)M.p(63,29,'#140c14',1,2);else M.p(61,29,'HL')}
  M.ruck();
  // Besonderheiten
  if(a==='huete'){for(const[x,y]of[[49,39],[52,42],[50,46],[54,38],[46,48]])M.k(x+hx*.3,y+fy+b.hy*.3,2.6,3,be,t,0);M.g(59+hx,26+hy,64+hx,31+hy,1.2,1,be,null,0);for(const[x,y]of[[27+h1[0],h1[1]],[47+v1[0],v1[1]]])M.p(x,56-y,be[5],3,3)}
  if(a==='glut')for(const[p,b]of[[[32,40],[36,45]],[[40,37],[44,42]],[[47,40],[51,46]],[[29,45],[31,50]]]){M.ln(...p,p[0]+2,b[1]-2,'#a83818');M.ln(p[0]+2,b[1]-2,...b,'#ff8a30');M.p(p[0]+2,b[1]-2,'#ffe080');}
  if(a==='glut')for(const[x,y]of[[24,36],[33,30],[43,28],[18,40]])M.p(x+(fr?1:0),y-(fr?2:0),fr?'#ff9a40':'#c85020');
  if(a==='rauch'){const m=['#3e2e66','#5a4a90'];for(let i=0;i<7;i++)M.kette([[24+i*4,37-(i>4?(i-4)*3:0),2.4],[21+i*4-(fr?1:0),31-(i>4?(i-4)*3:0)-(i%2)*3,1.4],[22+i*4,27-(i>4?(i-4)*3:0)-(i%2)*4-(fr?1:0),.6]],m[i%2],null,0);
    for(const x of[24,33,46,53])M.kette([[x,57,2.2],[x-4,59,1.4],[x-8-(fr?1:0),58,.6]],m[x%2],null,0)}
  if(a==='krieg'){const e=gbRamp('#8a90a0');M.v([[31,35],[46,32],[50,37],[49,44],[32,44]],e);M.v([[31,43],[49,43],[49,46],[31,46]],gbRamp('#8a1a2a'));for(const x of[34,39,44])M.p(x,38,e[6]);M.v([[56,26],[63,25],[66,30],[62,29],[56,29]],e)}
  if(a==='asche'){M.ln(57+hx,26+hy,63+hx,33+hy,'#c89090');M.ln(33,39,38,44,'#c89090');M.ln(36,38,41,43,'#c89090')}
  return M.aus(L);
}
function gbRatte(o,L,pose,fr,sw){
  const M=gbMal(.86),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body),f=gbRamp(gbMix(o.body,'#140c2c',.4)),ro=gbRamp('#d08a90'),t=GB_FELL,rn=(ru||st)&&fr?2:0,hx=st?4:hu?-2:0,hy=ca?-4:hu?2:q;
  M.kette([[24,53,1.8],[16,57,1.5],[9,54-q,1.2],[5,47-q*2,.9],[9,42-q*2,.6]],ro);for(const[x,y]of[[20,55],[14,56],[9,53],[6,49]])M.p(x,y,ro[1]);
  M.g(30,55,33+rn,59,2.4,1.2,f);M.g(51,54,54-rn,59,2.2,1.2,f);
  M.k(32,49,11,9.6,r,t);M.g(34,47,50,48,8.6,6.4,r,t,0);M.g(28,56,46,55,1.4,1.4,gbRamp(gbMix(o.body,'#f0d8c8',.45)),null,0);
  M.k(29,53,5.4,5,r,t);M.p(26-rn,59,ro[3],8,1);M.g(47,52,48+rn,58,2.2,1.2,r);M.p(47+rn,59,ro[3],5,1);
  for(const[x,y]of[[30,39],[35,38],[40,39],[25,42]])M.ln(x,y+1,x-3,y-2,r[2]);
  M.ruck(hx,hy);M.k(52,43,4,4.6,gbRamp('#a86a78'));M.k(56,48,7,5.6,r,t);M.g(58,49,67,51,4,1.6,r);
  M.k(54,42,4.4,5,r);M.k(54.4,42.4,2.8,3.4,ro,null,0);
  if(st||ca){M.v([[60,52],[67,52],[64,57],[60,55]],'#5a1420');M.g(59,55,64,57,1.2,.8,r)}
  M.p(65,52.6,'#fff8d8',1,3);M.p(66.2,52.6,'#e8d8a0',1,3);M.p(67,50,'#f0a0a8',2,2);
  if(zu)M.ln(59,48,61,48,r[0]);else{M.p(59,46,r[0],3,1);M.p(59,47,'EYE',2,2);M.p(59,47,'HL')}
  M.p(63,50,r[1]);M.p(61,51,r[1]);M.ruck();return M.aus(L);
}

/* ---------- Steinwesen ---------- */
function gbGolem(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body),f=gbRamp(gbMix(o.body,'#140c2c',.38)),gl=o.glut||'#6aeaff',gd=gbMix(gl,'#140c2c',.5),t=GB_STEIN,y=hu?2:q,ar=st?-4:ca?-14:0,hu2=hu?-3:0;
  // hinterer Arm und Bein
  M.ruck(hu2,y);M.v([[52,24],[60,25],[63,32],[60,39+ar*.4],[53,37]],f,t);
  M.v([[56,37+ar],[64,36+ar],[68,42+ar],[67,51+ar],[58,53+ar],[54,46+ar]],f,t);
  M.ruck();M.v([[43,45],[54,44],[56,52],[59,60],[43,60],[42,52]],f,t);
  M.v([[23,45],[36,45],[38,53],[39,60],[20,60],[22,52]],r,t);M.ln(24,53,36,53,r[0]);M.ln(45,53,55,53,f[0]);
  for(const x of[24,29,34])M.ln(x,58,x,60,r[0]);
  M.ruck(hu2,y);
  // Becken, Rumpf aus drei Blöcken
  M.v([[27,40],[52,40],[50,48],[39,51],[29,48]],f,t);
  M.v([[21,20],[33,15],[50,15],[58,21],[57,32],[51,41],[28,42],[20,32]],r,t);
  M.ln(39,17,37,24,r[1]);M.ln(37,24,41,30,r[1]);M.ln(22,31,31,33,r[1]);M.ln(50,33,56,30,r[1]);M.ln(31,33,33,41,r[1]);M.ln(50,33,47,40,r[1]);M.ln(23,32,31,34,r[5]);
  // glühender Kern mit Runen
  M.v([[41,25],[47,27],[48,33],[43,37],[37,34],[36,28]],r[0]);M.v([[41,27],[46,28],[46,33],[43,35],[39,33],[38,29]],gd);M.k(42.4,31,2.8,2.8,gl,null,0);M.k(42,30.4,1.2,1.2,'#ffffff',null,0);
  M.ln(47,27,52,22,gd);M.ln(48,33,53,36,gd);M.ln(36,28,31,24,gd);M.ln(37,34,34,38,gd);if(ca||st){M.ln(47,27,51,23,gl);M.ln(36,28,32,25,gl);M.ln(48,33,52,35,gl)}
  // Kopf, tief zwischen den Schultern
  M.ruck(hu2+(st?2:0),y+(hu?1:0));M.v([[39,6],[49,5],[55,10],[55,17],[51,22],[41,22],[37,15]],r,t);M.v([[40,11],[57,11],[57,14],[41,14]],r);
  M.v([[43,14],[56,14],[54,17],[44,17]],r[0]);if(!zu){M.p(45,15,gl,3,2);M.p(51,15,gl,3,2);M.p(46,15,'#ffffff');M.p(52,15,'#ffffff')}M.ln(46,20,53,20,r[0]);M.ln(41,7,43,10,r[1]);
  // vorderer Arm: Schulterblock, Unterarm, Faust
  const ax=st?12:0;M.ruck(hu2,y);
  M.v([[14,20],[23,15],[31,19],[31,28],[24,33],[14,30]],r,t);M.ln(18,20,21,26,r[1]);
  M.v([[14+ax*.4,31+ar*.4],[25+ax*.4,31+ar*.4],[26+ax,39+ar*.8],[14+ax,39+ar*.8]],f,t);
  M.v([[11+ax,38+ar],[26+ax,37+ar],[30+ax,43+ar],[28+ax,53+ar],[14+ax,54+ar],[9+ax,47+ar]],r,t);
  for(const x of[15,20,25])M.ln(x+ax,47+ar,x+ax,53+ar,r[0]);M.ln(12+ax,46+ar,28+ax,46+ar,r[1]);
  if(o.moss){const m=gbRamp('#5a9038');
    for(const[x,yy,a,b]of[[22,17,7,3.4],[18,20,4,2.4],[33,15,5,2],[45,5.6,6,2.4],[55,20,4,2.2],[17,38+ar,4,2]])M.k(x,yy,a,b,m,GB_FELL);
    for(const[x,a,b]of[[17,22,30],[21,20,27],[25,19,32],[41,7,13],[54,21,28],[15,39+ar,44+ar]]){M.ln(x,a,x+(sw?1:0),b,m[2]);M.p(x,b,m[5])}
    for(const[x,yy]of[[20,15],[27,16],[47,4]]){M.p(x,yy,'#f8f0d0');M.p(x,yy-1,'#ffc850')}
    M.k(31,13.6,3,1.8,gbRamp('#b05a3a'));M.ln(31,15,31,16,'#e8d8b8')}
  if(o.stern){const g='#ffe08a';for(const[a,b,c,d]of[[17,22,24,27],[24,27,29,21],[45,8,51,8],[52,20,55,28],[15+ax,42+ar,22+ax,50+ar]])M.ln(a,b,c,d,'#6a78c8');
    for(const[x,yy]of[[17,22],[24,27],[29,21],[45,8],[51,8],[52,20],[55,28],[15+ax,42+ar],[22+ax,50+ar],[33,37],[50,37]]){M.p(x,yy,g);if((x+yy)%2){M.p(x-1,yy,'#fff8d8');M.p(x+1,yy,'#fff8d8');M.p(x,yy-1,'#fff8d8');M.p(x,yy+1,'#fff8d8')}}
    const c=gbRamp('#c89a3a');for(const[x,h]of[[40,5],[45,8],[50,5]])M.v([[x-2,6],[x+2,6],[x,6-h]],c,null,0)}
  return M.aus(L);
}

/* ---------- Gerippe ---------- */
function gbSkelett(o,L,pose,fr,sw){
  const M=gbMal(.94),{st,ca,hu,zu,q}=gbLage(o,pose,sw),b=gbRamp('#d8ccaa','#2a1c34','#fffcec'),bd=gbRamp('#94866e'),ru=gbRamp('#8a5a3a'),me=gbRamp('#8e98a4'),y=hu?2:q,gl=o.banner?'#7affb0':'#ff5a3a',X=st?3:hu?-2:0,k='#160e18';
  const um=gbRamp(o.banner?'#3a5244':'#5a2e38');
  // zerrissener Umhang
  M.ruck(X,y);M.v([[33,21],[46,21],[45,40],[40,50-q],[37,46],[34,54],[31,48],[27,55-q],[27,47],[23,49]],gbRamp(gbMix(um[3],'#140c2c',.3)),(x,yy)=>x%4===0?-.18:0);
  M.ruck(X*.4,0);
  // Beine
  for(const[x,r]of[[43,bd],[35,b]]){M.g(x,40+y,x+1,48,1.7,1.4,r);M.k(x+1,48.6,2,2,r);M.g(x+1,50,x,58,1.6,1.1,r);M.v([[x-1.6,58],[x+3,57],[x+7,60],[x-2,60]],r)}
  M.v([[33,51],[38,51],[38,57],[34,57]],ru);M.p(34,53,ru[6]);
  M.ruck(X,y);
  // Becken, Wirbel, Rippen
  M.v([[33,37],[46,37],[47,41],[42,43],[40,41],[37,43],[32,41]],b);M.p(36,39,k,2,1);M.p(42,39,k,2,1);
  M.v([[31,37],[48,37],[48,39],[31,39]],ru);M.p(39,37,'#e0b050',3,2);
  for(let i=0;i<4;i++)M.p(39,34+i,i%2?b[2]:b[4],3,1);
  M.v([[33,22],[47,22],[48,30],[45,35],[35,35],[32,30]],'#1c1220');M.g(40,22,40,35,1,1,bd,null,0);
  for(let i=0;i<5;i++){const w=7.4-Math.abs(i-1.6)*.9,yy=23+i*2.5;M.kette([[40,yy-.4,.8],[40-w*.7,yy,.9],[40-w,yy+1.7,.7]],i%2?b:b,null,0);M.kette([[41,yy-.4,.8],[41+w*.7,yy,.9],[41+w,yy+1.7,.7]],bd,null,0)}
  M.g(33,21,48,21,1.2,1.2,b);
  if(o.banner){M.glut(40.5,29,1.6+(fr?.5:0),gl)}
  // Schildarm (hinten)
  if(!o.banner){M.kette([[48,22,1.5],[53,28,1.3],[56,30,1.2]],bd);M.k(57,32,6.6,8.4,gbRamp('#6a4a34'),GB_RINDE);M.ln(57,24,57,40,ru[4]);M.k(57,32,2.2,2.6,me);M.ln(52,27,55,30,k);M.ln(60,37,62,34,k)}
  else if(st){M.kette([[48,22,1.5],[56,24,1.3],[64,22,1.2]],bd);for(const c of[18,21,24])M.g(64,22,70,c,.9,.5,bd)}
  else{M.kette([[48,22,1.5],[53,29,1.3],[57,25,1.2]],bd);for(const a of[55,58,61])M.g(57,25,a,20,.9,.5,bd)}
  // Schädel mit Kiefer und altem Helm
  const j=st||ca?2.4:0;M.ruck(X+(st?1:0),y+(hu?1:0));M.g(40,19,41,21,1.5,1.5,bd);
  M.g(40,17+j,47,17+j,1.8,1.6,b);M.k(41,10,7,6.8,b);M.v([[38,13],[48,13],[48,17],[39,17]],b,null,0);
  if(j)M.v([[41,17],[48,17],[48,17+j],[41,17+j]],k);
  M.k(41.4,11.6,2,2.2,k,null,0);M.k(46.4,11.6,1.6,2.1,k,null,0);M.p(44,14,k,1,2);
  if(!zu){M.p(41,11,gl,2,2);M.p(46,11,gl,2,2);M.p(42,11,'#ffffff');M.p(46,11,'#ffffff')}
  for(const x of[41,43,45,47]){M.p(x,16.4,k);M.p(x,16.4+j,b[6])}M.ln(36,7,38,10,bd[1]);M.p(38,11,bd[1]);
  if(!o.banner){M.v([[33,9],[35,3],[41,1],[47,3],[49,8],[42,7]],ru,GB_STEIN);M.ln(41,1,42,7,ru[6]);M.v([[46,8],[49,8],[49,12],[47,11]],ru)}
  else{M.v([[32,20],[32,7],[38,1],[46,2],[50,7],[44,5],[37,8],[36,17]],um)}
  M.ruck(X,y);
  // Waffenarm
  if(o.banner){const t=0,e=gbRamp('#6a4a2a');
    M.ln(25+t,58,25+t*1.6,-3,e[4],1);M.ln(26+t,58,26+t*1.6,-3,e[2],1);M.v([[24+t*1.6,-3],[28+t*1.6,-3],[26+t*1.6,-8]],me);
    const w=q?1:-1,B=t*1.5;M.v([[25+B,-1],[14+B,0+w],[5+B,-1-w],[7+B,6],[4+B,12+w],[9+B,17],[8+B,24-w],[13+B,20],[16+B,27+w],[19+B,21],[25+B,23]],gbRamp('#4a6a50'),(x,yy)=>(x+(yy>>2))%6===0?-.16:0);
    M.k(16+B,9,4,3.8,b,null,0);M.p(14+B,9,k,2,2);M.p(17+B,9,k,2,2);M.p(14+B,13,b[4],5,1);M.ln(10+B,16,22+B,14,b[3]);
    M.kette([[33,22,1.6],[29,29,1.4],[27+t,31,1.3]],b);M.k(26+t,31,2.2,2,b)}
  else if(st){M.kette([[33,22,1.6],[42,27,1.5],[52,27,1.3]],b);sch(54,27,74,33)}
  else if(ca){M.kette([[33,22,1.6],[27,18,1.5],[25,11,1.3]],b);sch(25,10,34,-7)}
  else{M.kette([[33,22,1.6],[28,29,1.5],[31,36,1.3]],b);sch(32,37,20,54)}
  function sch(x0,y0,x1,y1){const n=Math.hypot(x1-x0,y1-y0),u=(x1-x0)/n,v=(y1-y0)/n;M.g(x0-u*3,y0-v*3,x0,y0,1,1,ru);M.v([[x0-v*1.8,y0+u*1.8],[x1-u*4-v*1.8,y1-v*4+u*1.8],[x1,y1],[x1-u*4+v*1.8,y1-v*4-u*1.8],[x0+v*1.8,y0-u*1.8]],me,(x,y)=>gbZ(x,y)>.88?-.3:0);M.g(x0-v*4,y0+u*4,x0+v*4,y0-u*4,1,1,ru);M.k(x0-u*2,y0-v*2,1.8,1.8,b)}
  return M.aus(L);
}

/* ---------- Baumschrat, Dornenmutter und Wurzler ---------- */
function gbBaum(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body),f=gbRamp(gbMix(o.body,'#140c2c',.4)),lb=gbRamp(o.laub||'#4e8a38'),ld=gbRamp(gbMix(o.laub||'#4e8a38','#141c3c',.35)),gl=o.glut||'#ffd84a',t=GB_RINDE,k='#160c10',X=hu?-2:0,up=ca?-8:0;
  const laub=(x,y,a,b,ra)=>{M.k(x,y,a,b,ra,(u,v)=>{const z=gbZ(u>>1,v>>1);return z>.72?-.2:z<.2?.16:0});};
  // hintere Krone und Arm
  M.ruck(X,q);laub(29,11,9,7,ld);laub(52,10,9,7,ld);
  M.kette([[48,27,3.2],[57,25+up*.4,2.4],[62,31+up,2],[64,38+up*1.4,1.6]],f,t);for(const[a,b]of[[61,44],[65,45],[69,42]])M.g(64,38+up*1.4,a,b+up*1.5,1.2,.5,f);
  M.ruck();
  // Wurzelfüße
  for(const[x,x2,ra]of[[46,58,f],[37,30,f],[33,18,r],[43,50,r],[37,35,r]])M.kette([[x,50,3.6],[(x+x2)/2,56,2.6],[x2,59,1.1]],ra,t);
  // Stamm, gedreht und knorrig
  M.ruck(X*.6,q*.5);M.v([[30,18],[50,17],[49,27],[52,38],[50,46],[53,53],[43,56],[36,54],[27,55],[30,46],[28,37],[31,28]],r,t);
  M.k(33,42,2.4,3.2,r);M.k(33,42,1,1.6,k,null,0);M.ln(47,22,48,30,r[0]);M.ln(34,46,36,53,r[0]);M.ln(47,45,45,53,r[0]);
  // Gesicht: Astlöcher als Augen, gezacktes Maul, Nase aus Holz
  M.v([[35,25],[42,28],[41,33],[36,32]],k);M.v([[51,25],[45,28],[46,33],[50,32]],k);
  M.g(34,24,42,27,1.3,1.2,r);M.g(52,24,46,27,1.3,1.1,r);
  if(!zu){M.k(39,30,1.7,1.5,gl,null,0);M.k(48,30,1.5,1.5,gl,null,0);M.p(39,29.6,'#ffffff');M.p(48,29.6,'#ffffff')}
  M.v([[43,30],[46,30],[47,36],[44,37]],r);
  const m=st||ca?3:0;M.v([[36,39],[40,38],[44,39.6],[50,37],[49,42+m],[45,44+m],[40,44+m],[37,42+m]],k);for(const x of[38,42,46])M.v([[x,38],[x+2.4,38.4],[x+1,41.6]],r[5]);for(const x of[40,45])M.v([[x,44.6+m],[x+2.4,44.6+m],[x+1,42+m]],r[4]);
  // vordere Äste und Krone
  M.ruck(X,q);M.g(33,20,24,8,2.6,1.2,r,t);M.g(46,19,55,6,2.2,1,r,t);M.g(40,18,41,6,2.4,1.2,r,t);
  laub(40,5,11,7.4,lb);laub(27,9,9,6.4,lb);laub(53,8,9,6.2,lb);laub(34,15,8,4.6,lb);laub(47,14.6,8,4.2,lb);
  for(const[x,y]of[[22,14],[30,18],[52,17],[58,13]])M.ln(x,y,x+(sw?1:0),y+4,lb[2]);
  // vorderer Arm mit Astkrallen
  const ax=st?16:0;M.kette([[31,27,3.8],[22+ax*.5,31+up*.4,3],[17+ax*1.4,38+up,2.4],[18+ax*2,43+up*1.5,1.8]],r,t);
  for(const[a,b]of[[12,49],[16,51],[21,51],[24,47]])M.g(18+ax*2,43+up*1.5,a+ax*2.2,b+up*1.7,1.3,.5,r);
  laub(21+ax*.5,28+up*.4,3.6,2.4,lb);
  if(o.dorn){const d='#e8d8c0',v=gbRamp('#4a7038');
    M.kette([[27,52,1.2],[38,47,1.2],[51,49,1.2]],v,null,1);M.kette([[31,23,1.1],[40,20.6,1.1],[50,22.6,1.1]],v,null,1);
    for(const[x,y,a]of[[30,50,-3],[36,47.4,-3],[43,47.4,-3],[48,48,-3],[33,22,-2.6],[45,21,-2.6],[23+ax*.5,33,3],[19+ax*1.3,38+up,-3],[57,24,-3.4],[62,32+up,3]])M.v([[x-1,y],[x+1.4,y],[x+.8,y+a]],d);
    for(const[x,y,n]of[[40,2,3.4],[29,6,2.8],[52,5,2.8],[35,13,2.4],[47,13,2.2],[23,11,2]]){M.k(x,y,n,n,gbRamp('#b81c48'));M.k(x-.3,y-.3,n*.45,n*.45,'#e8587a',null,0);M.p(x,y,'#7a0c2c')}}
  else for(const[x,y]of[[25,8],[37,2],[45,7],[55,6]]){M.p(x,y,'#e05a3a',2,2);M.p(x,y,'#ffb090')}
  return M.aus(L);
}
function gbWurzler(o,L,pose,fr,sw){
  const M=gbMal(.92),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body),f=gbRamp(gbMix(o.body,'#140c2c',.4)),lb=gbRamp('#5c9c3c'),t=(x,y)=>(y+Math.round(Math.sin(x*.5)))%5===0?-.2:gbZ(x,y)>.9?-.12:0,k='#160c10',X=st?3:hu?-2:0,up=ca?-9:0;
  M.kette([[48,50,2.8],[54,55,2],[60,59,.8]],f);M.kette([[42,52,3],[45,58,1.6],[50,60,.7]],f);
  M.ruck(X,q);M.kette([[50,38,2.4],[58,34+up,1.8],[62,28+up,1.2],[66,24+up,.6]],f);M.g(62,28+up,67,30+up,.9,.5,f);M.g(61,30+up,60,23+up,.9,.5,f);
  // Knollenleib, unten schmal
  M.v([[29,34],[36,28],[46,28],[53,35],[54,43],[49,51],[41,55],[33,52],[27,44]],r,t);M.k(40,40,13.4,11.6,r,t,0);
  M.ruck();M.kette([[32,49,3.4],[26,55,2.2],[17,59,.8]],r,t);M.kette([[38,53,3],[36,58,1.7],[30,60,.7]],r,t);
  M.ruck(X,q);
  // feine Haarwurzeln
  for(const[a,b,c,d]of[[28,44,22,46],[29,48,24,51],[53,44,57,46],[45,54,46,58]])M.ln(a,b,c,d,r[2]);
  // Gesicht
  M.k(37.4,38,3.2,3.4,k,null,0);M.k(48,38,2.7,3.2,k,null,0);M.g(33,34,40,36,1.1,1,r);M.g(52,34,46,36,1.1,.9,r);
  if(!zu){M.k(38,38.4,1.8,1.9,'#d4f05a',null,0);M.k(48,38.4,1.6,1.9,'#d4f05a',null,0);M.p(38,38,k,1,2);M.p(48,38,k,1,2);M.p(37,37,'#ffffff')}else{M.ln(35,39,39,39,r[2]);M.ln(46,39,50,39,r[2])}
  const m=st||ca?2:0;M.v([[34,44],[42,46],[51,43],[49,48+m],[42,51+m],[36,48+m]],k);for(const x of[37,41,46])M.v([[x,44.6],[x+2,45],[x+1,48]],'#e8d8a8');
  // Blattschopf mit Blüte
  for(const[a,b,c]of[[25,22,2.6],[31,15,3],[50,15,3],[56,23,2.6],[40,11,3]]){M.kette([[41,29,1.2],[(41+a)/2,(28+b)/2,c],[a+(sw?1:0),b,.6]],lb);M.ln(41,28,a+(sw?1:0),b+1,lb[5])}
  M.k(41,24,3,2.6,gbRamp('#c85a9a'));M.p(41,23.4,'#ffe07a',2,2);
  // vorderer Wurzelarm
  const ax=st?20:0;M.kette([[29,40,2.8],[21+ax*.6,40+up*.6,2.2],[16+ax*1.4,46+up*1.5,1.5]],r,t);for(const[a,b]of[[11,51],[16,53],[21,50]])M.g(16+ax*1.4,46+up*1.5,a+ax*1.6,b+up*1.8,1,.5,r);
  return M.aus(L);
}

/* ---------- Kröte ---------- */
function gbKroete(o,L,pose,fr,sw){
  const M=gbMal(.96),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body),f=gbRamp(gbMix(o.body,'#140c2c',.4)),be=gbRamp('#c8bc78'),X=st?3:hu?-2:0,y=ca?-2:q,k='#140c14';
  const wz=(x,y,n)=>{M.k(x,y,n,n,gbRamp(gbMix(o.body,'#c89a4a',.45)));M.p(x,y-.6,'#f0dca0')};
  M.kette([[50,50,3.4],[55,54,2.4],[54,59,1.6]],f);M.p(53,59,f[3],7,1);
  M.ruck(X*.5,0);M.k(33,45+y*.5,17,14.6-y*.5,r,GB_HAUT);
  M.ruck(X,y);M.k(49,43,12.6,11.6,r,GB_HAUT,0);
  // Kehlsack bläht sich
  M.k(51,50-y,9.6,6.2+q*1.2+(ca?2:0),be,null,1);for(const x of[46,51,56])M.p(x,51,be[2],1,2);
  M.ruck();M.g(28,57,44,58,2,1.8,be,null,0);
  // Sprungbein
  M.k(24,50,9.4,8,r,GB_HAUT);M.kette([[20,55,3.4],[29,58,2]],r);M.p(24,59,r[4],12,1);for(const x of[31,34,37])M.p(x,60,r[3],2,1);
  M.ruck(X*.4,0);M.kette([[43,50,3.6],[39,55,2.6],[43,59,1.8]],r);for(const x of[41,44,47])M.p(x,59,r[4],3,1);
  // Kopf: Augenhöcker, breites Maul
  M.ruck(X,y);M.k(56,32,4.4,4.6,f);M.k(45,31,5.4,5.4,r);
  if(zu){M.ln(42,32,49,32,r[0]);M.ln(54,33,59,33,r[0])}else{M.k(46,31,3.8,3.8,k,null,0);M.k(46,31,3.2,3.2,gbRamp('#f0b028'),null,0);M.p(44,31,k,5,1);M.p(45,30,k,3,3);M.p(44.4,29,'#fffbe0');M.k(57,32.4,2.6,3,gbRamp('#f0b028'),null,0);M.p(56,32,k,3,2)}
  if(st){M.v([[40,42],[62,40],[61,46],[52,49],[42,46]],'#6a1c30');M.kette([[52,45,2.4],[64,44,1.8],[74,41,1.6],[78,42,2.6]],gbRamp('#e8587a'))}
  else{M.kette([[38,41,.7],[46,44.6,.7],[56,44,.7],[61,40.4,.7]],r[0],null,0);M.kette([[39,42.4,.6],[46,46,.6],[56,45.4,.6]],r[5],null,0)}
  M.p(60,37,k);M.p(57,37,k);
  M.ruck(X*.5,y*.5);for(const[x,yy,n]of[[21,37,2],[28,33,2.4],[35,34,1.8],[25,43,1.6],[33,41,2.2],[39,37,1.5],[17,45,1.6]])wz(x,yy,n);
  for(const[x,yy]of[[30,38],[36,44],[22,40]])M.k(x,yy,1.6,1.2,r[1],null,0);
  return M.aus(L);
}

/* ---------- Schleime ---------- */
function gbSchleim(o,L,pose,fr,sw){
  const M=gbMal(o.tinte?1.02:o.schlamm?1:.86),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body,o.tinte?'#06041c':'#0c2430','#f4ffe0'),k='#101018',y=hu?4:q*1.4,X=st?4:0,h=ca?-4:0;
  // Pfütze und Leib als weiche Kuppel
  M.k(40,58,20+q,3,r,null,0);M.ruck(X,0);
  M.v([[21,57],[22,47+y],[27,38+y+h],[34,32+y+h],[42,31+y+h],[50,35+y+h],[56,43+y],[60,57]],r,null,0);
  M.k(41,46+y*.6+h*.6,18,14.6-y*.6-h*.6,r,null,0);
  // Tropfen am Rand
  for(const[x,yy,n]of[[21,55,3],[29,57.4,2.6],[52,57.4,3],[60,56,2.6]])M.k(x,yy,n,n*.8,r,null,0);
  // innen heller Saum unten: durchscheinendes Licht
  M.kette([[27,52,1.2],[34,55.6,1.4],[45,56,1.5],[54,52,1.1]],r[4],null,0);M.kette([[30,54,.7],[40,57,.8],[50,55,.7]],r[5],null,0);
  // Glanz
  M.kette([[27,45+y,1.2],[30,39+y+h,1.6],[35,35.4+y+h,1.3]],r[6],null,0);M.k(28,49+y*.6,1,1.2,r[6],null,0);M.p(31,38+y+h,'#ffffff',2,1);
  // Einschlüsse
  if(o.schlamm){const b=gbRamp('#d8ccaa');M.g(29,49,38,53,1,1,b);M.k(29,48,1.5,1.5,b);M.k(38,54,1.5,1.5,b);for(const[x,l]of[[30,14],[34,18],[27,10]]){M.ln(x,37+y,x-2+(sw?1:0),37+y-l,'#6a8a3a');M.g(x-1.6,38+y-l,x-2,34+y-l,1.1,1.1,gbRamp('#6a4424'))}M.k(50,35+y,4.6,1.8,gbRamp('#4e8a3a'))}
  else if(o.tinte){const e=['#e8e0c8','#a89c80'];M.v([[29,47],[36,45],[38,52],[31,54]],e[0]);for(const[a,b]of[[31,48],[32,50],[33,52]])M.ln(a,b,a+4,b-1,e[1]);
    M.g(38,33+y,30,17+y,.7,.5,'#d8c890',null,0);M.v([[36,30+y],[31,13+y],[25,8+y],[25,16+y],[30,25+y]],gbRamp('#e8e4f0'),(x,yy)=>(x+yy)%4===0?-.2:0);M.ln(36,30+y,27,11+y,'#8a86a8');
    for(const[x,yy]of[[62,40],[65,34],[17,42]])M.k(x,yy-(sw?1:0),1.5,1.7,r)}
  else for(const[x,yy,n]of[[34,48,1.8],[37,53,1.2],[52,46,1.4],[31,53,1]]){M.k(x,yy-q,n,n,r[2],null,0);M.p(x-.4,yy-.6-q,r[6])}
  // Gesicht
  const ey=43+y*.8+h*.5;for(const[x,n]of[[43,3.4],[52,2.9]]){if(zu)M.kette([[x-2.4,ey,.6],[x,ey+1,.6],[x+2.4,ey,.6]],k,null,0);else{M.k(x,ey,n,n+.6,k,null,0);M.k(x+.2,ey+.4,n-1,n-.6,o.auge||'#f8ffe8',null,0);M.k(x+1,ey+.8,1.2,1.7,k,null,0);M.p(x-.6,ey-1,'#ffffff');M.g(x-n,ey-n-(x<47?2.2:.6),x+n,ey-n-(x<47?.4:2.2),.9,.8,r[1],null,0)}}
  if(st||ca){M.k(48,51+y*.5,4.6,3.2,k,null,0);M.k(48.4,52.4+y*.5,3,1.5,'#a83858',null,0);M.p(45,49,'#ffffff',1,2);M.p(50.6,49,'#ffffff',1,2)}
  else{M.kette([[43,50+y*.5,.6],[47,51.6+y*.5,.7],[52,49.6+y*.5,.6]],k,null,0);M.p(50,51+y*.5,'#ffffff',1,2)}
  return M.aus(L);
}

/* ---------- Spinne, Fledermaus, Krabbe ---------- */
function gbSpinne(o,L,pose,fr,sw){
  const M=gbMal(.94),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body),f=gbRamp(gbMix(o.body,'#140c2c',.3)),ro='#e04838',X=st?4:hu?-3:0,y=(hu?3:0)+q,w=fr&&pose!=='idle'?2:0,t=GB_FELL;
  const bein=(x,kx,ky,fx,ra)=>{M.kette([[x+X,45+y,1.8],[kx+X*.6,ky+y,1.5],[(kx+fx)/2+(fx>40?2.4:-2.4),(ky+60)/2,1.2],[fx,59.6,.6]],ra);M.k(kx+X*.6,ky+y,1.7,1.7,ra);M.p((kx+fx)/2+(fx>40?2.4:-2.4),(ky+60)/2,'#c88a4a',2,1)};
  // hintere Beinreihe
  bein(43,31,29,24+w,f);bein(46,42,25,40-w,f);bein(47,53,27,57+w,f);
  // Hinterleib mit Zeichnung
  M.ruck(X*.5,y);M.k(26,41,14,12.4,r,t);M.v([[23,31],[28,31],[26,37],[30,41],[26,47],[21,41],[25,37]],ro);M.v([[25,33],[27,33],[26,36]],'#ffb080');M.k(26,41.6,1.6,2,'#ffb080',null,0);
  for(const[x,yy]of[[17,36],[34,35],[16,43],[35,44]])M.k(x,yy,1.6,1.4,gbMix(ro,o.body,.4),null,0);M.g(13,46,9,49,1.4,.6,f);
  for(const[x,yy]of[[16,31],[22,28],[31,28],[13,37],[36,32]])M.ln(x,yy+1,x-2,yy-2,r[3]);
  M.ruck(X,y);M.k(46,44,9.4,7.4,r,t);M.ruck();
  // vordere Beinreihe
  bein(40,22,30,13-w,r);bein(43,31,33,29+w,r);bein(47,59,28,63+w,r);
  if(st||ca)M.kette([[51+X,45+y,2],[64,28,1.7],[73,25,1.3],[78,32,.6]],r);else bein(51,68,32,75-w,r);
  // Kopfbrust
  M.ruck(X,y);M.k(57,45,7,6.4,r,t);
  const fz=st||ca?2:0;M.kette([[56,50,2],[60+fz,53,1.6],[58+fz*2,58,.7]],gbRamp('#c8b090'));M.kette([[52,50,2],[54+fz,54,1.6],[52+fz*2,58,.7]],gbRamp('#e8d8b8'));if(st)M.p(59,58,'#9aff6a',1,2);
  if(!zu)for(const[x,yy,n]of[[56,44,2],[61,44.6,1.7],[52.6,41.4,1.1],[58,40.4,1.1],[53,46.8,1]]){M.k(x,yy,n+.6,n+.6,'#140810',null,0);M.k(x,yy,n,n,'#ff4a3a',null,0);M.p(x-.4,yy-.6,'#ffd0b0')}else for(const x of[52,57])M.ln(x,44,x+3,44,r[0]);
  return M.aus(L);
}
function gbFlatter(o,L,pose,fr,sw){
  const M=gbMal(.86),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body),t=GB_FELL,hv=gbRamp('#8a4a72'),hd=gbRamp(gbMix('#8a4a72','#140c2c',.35)),X=st?4:0,y=-8-q*2+(hu?5:0),up=fr===1||ca;
  // Flügel: gespreizte Finger, dazwischen Haut
  const fl=(s,ra)=>{const x=40+s*6,S=(a,b)=>[x+s*a,b];const pt=up?[S(0,38),S(10,22),S(20,12),S(31,16),S(28,26),S(24,29),S(21,37),S(15,37),S(11,45),S(5,44)]:[S(0,37),S(12,29),S(22,32),S(31,46),S(25,46),S(22,52),S(17,48),S(12,53),S(8,47),S(3,48)];
    M.v(pt,ra,null,1);const w=up?S(20,12):S(22,32);for(const p of up?[S(31,16),S(24,29),S(15,37),S(5,43)]:[S(31,46),S(22,52),S(12,53),S(4,47)])M.ln(...w,...p,ra[5]);M.g(...S(0,38),...(up?S(10,22):S(12,29)),1.7,1.2,r);M.g(...(up?S(10,22):S(12,29)),...w,1.2,1,r);M.ln(...w,w[0]+s*1,w[1]-3,'#e8dcc0')};
  M.ruck(X,y);fl(1,hd);
  M.k(40,44,8.4,9.6,r,t);M.k(41,46,4.8,6.4,gbRamp(gbMix(o.body,'#d8b0a0',.5)),t,0);
  M.g(36,52,34,57,1.2,.7,r);M.g(43,52,44,57,1.2,.7,r);for(const x of[33,35,43,45])M.p(x,57,'#e8dcc0',1,2);
  // Kopf mit Riesenohren
  M.ruck(X+(st?2:0),y+(hu?2:0));M.v([[46,32],[51,32],[56,17],[48,22]],r);M.v([[48,30],[50,30],[54,20],[49,24]],'#c87a92');M.k(43,34,7.6,6.8,r,t);
  M.v([[36,33],[42,30],[39,20],[31,15]],r);M.v([[37,31],[40,29],[38,22],[34,19]],'#c87a92');
  M.k(47,37,4,3,gbRamp(gbMix(o.body,'#d8b0a0',.4)));M.p(48,34,'#2a1420',3,2);M.p(47.6,33.6,'#c87a92');
  if(zu){M.ln(39,33,42,33,r[0]);M.ln(48,32,50,32,r[0])}else{M.k(41,33,1.8,1.9,'#140810',null,0);M.k(41.2,33,1.2,1.3,'#ffb030',null,0);M.p(41,32.4,'#fff');M.k(51,32.4,1.2,1.4,'#ffb030',null,0)}
  if(st||ca){M.v([[43,38],[51,38],[49,44],[45,44]],'#5a1420');M.p(45,43,'#f8f0e0',4,1)}
  M.v([[43.4,38],[45.6,38],[44.4,42.4]],'#ffffff');M.v([[48.6,38],[50.6,38],[49.8,42.4]],'#ffffff');
  M.ruck(X,y);fl(-1,hv);return M.aus(L);
}
function gbKrabbe(o,L,pose,fr,sw){
  const M=gbMal(.94),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body,'#2a0c2c'),f=gbRamp(gbMix(o.body,'#2a0c2c',.4)),be=gbRamp('#f0c89a'),y=hu?3:q,w=fr&&pose!=='idle'?2:0,X=st?3:0;
  // Schere: dicker gebogener Finger außen, schmaler innen; s=-1 spiegelt
  const schere=(x,yy,n,ra,s,auf)=>{M.k(x,yy,n,n*.86,ra,GB_HAUT);M.kette([[x+n*.35*s,yy-n*.5,n*.52],[x+(n*.95+auf*.5)*s,yy-n*1.25,n*.42],[x+(n*.75+auf*.4)*s,yy-n*1.95,n*.26],[x+(n*.15+auf*.3)*s,yy-n*2.4,.6]],ra);M.kette([[x-n*.5*s,yy-n*.5,n*.34],[x-(n*.62+auf*.4)*s,yy-n*1.2,n*.26],[x-(n*.25)*s,yy-n*1.9,.6]],ra);M.k(x-n*.2,yy-n*.1,1.4,1.1,ra[5],null,0)};
  for(const[x,kx,fx]of[[53,61,63],[56,66,70],[50,55,56]])M.kette([[x,50+y,2],[kx+w,47+y,1.6],[fx+w,60,.7]],f);
  M.ruck(X,y);M.kette([[55,46,2.6],[64,42,2.2],[66,34+(st?-4:0),2]],f);schere(66,30+(st?-5:ca?-4:0),5.4,f,1,st||ca?2.4:.6);
  // Panzer
  M.k(40,46,19,11.6,r,GB_HAUT);M.v([[22,48],[58,48],[54,55],[46,58],[34,58],[26,55]],be);for(const x of[33,40,47])M.ln(x,51,x+(40-x)*.2,57,be[1]);M.ln(23,49,57,49,r[0]);
  for(const[x,yy,n]of[[30,39,2.2],[40,37,2.6],[50,39,2.2],[35,43,1.5],[46,43,1.5]]){M.k(x,yy,n,n*.8,r);M.p(x-.4,yy-1,r[6])}
  for(const x of[21,25,55,59])M.v([[x-1.6,45],[x+1.6,45],[x+(x<40?-2.4:2.4),39.6]],r);
  M.k(27,36.6,2.6,1.8,gbRamp('#d8d0b8'));M.k(31,35.6,1.8,1.4,gbRamp('#b8b09a'));M.k(54,37,2,1.4,gbRamp('#d8d0b8'));
  // Stielaugen, Mundwerkzeuge
  for(const x of[42,50]){M.g(x,38,x+1,31,1.3,1.1,r);if(zu){M.k(x+1,30,2.4,2,r)}else{M.k(x+1,29.4,2.9,2.9,'#140810',null,0);M.p(x,28,'#ffffff',2,1);M.p(x+2,30,'#6a7ab0')}}
  M.g(43,50,42,53+q*.6,1.2,.8,be);M.g(49,50,50,53+q*.6,1.2,.8,be);if(ca)for(const[x,yy]of[[46,47],[53,44],[56,50]]){M.k(x,yy,1.7,1.7,'#a8d8f0',null,0);M.p(x-.4,yy-.6,'#fff')}
  M.ruck();for(const[x,kx,fx]of[[30,22,18],[27,16,10],[33,29,26]])M.kette([[x,51+y,2.2],[kx-w,47+y,1.8],[fx-w,60,.7]],r);
  // große vordere Schere
  M.ruck(X,y);const sx=st?20:ca?2:0,sy=st?-6:ca?-12:0;M.kette([[27,47,3],[20+sx*.6,44+sy*.5,2.6],[18+sx,40+sy,2.4]],r);schere(17+sx,35+sy,7.4,r,-1,st||ca?3:.8);
  return M.aus(L);
}

/* ---------- Krähen ---------- */
function gbKraehe(o,L,pose,fr,sw){
  const kq=o.big,M=gbMal(kq?1.02:.84),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body,'#08060e',kq?'#f0b0e0':'#b0c8f8'),f=gbRamp(gbMix(o.body,'#08060e',.4),'#08060e','#8098c8'),sn=gbRamp('#d8a040'),up=!!sw||ca||st,X=st?4:hu?-2:0,y=(kq?-6:-6)-q*2+(hu?4:0),k='#0c0810';
  const fl=(s,ra,n)=>{ // Flügel aus einzelnen Schwungfedern
    const bx=38+s*2,by=36;for(let i=6;i>=0;i--){const w=up?(-1.95+i*.27):(.35+i*.2),l=(31-Math.abs(i-1.5)*2.6)*n,a=s<0?Math.PI-w:w,e=[bx+Math.cos(a)*l,by+Math.sin(a)*l*.9];M.g(bx+Math.cos(a)*5,by+Math.sin(a)*4,...e,2.6,1,ra);M.ln(bx+Math.cos(a)*9,by+Math.sin(a)*8,...e,ra[5])}
    for(let i=4;i>=0;i--){const w=up?(-1.8+i*.34):(.4+i*.24),a=s<0?Math.PI-w:w;M.g(bx,by,bx+Math.cos(a)*14*n,by+Math.sin(a)*12*n,3.4,2,ra)}};
  M.ruck(X,y);fl(1,f,.86);
  // Schwanzfedern
  for(const[a,b]of[[14,54],[17,58],[21,60]])M.g(30,46,a,b,3,1.2,f);
  // Leib und Beine
  for(const x of[37,43]){M.g(x,50,x+(st?6:0),57,1.1,.9,sn);for(const d of[-2,1,4])M.g(x+(st?6:0),57,x+d+(st?8:0),60,.8,.5,sn)}
  M.k(39,43,11,9.4,r,(x,yy)=>(x+yy*2)%5===0?-.16:(x*2+yy)%7===0?.12:0);M.g(43,40,49,33,7,5,r,GB_FELL,0);
  for(const[a,b]of[[47,42],[50,40],[44,46],[48,46]])M.v([[a-2,b-2],[a+2,b-2],[a+1,b+3]],r);
  // Kopf und Schnabel
  M.ruck(X+(st?3:0),y+(st?3:0));M.k(51,29,6.4,5.8,r,GB_FELL);
  const m=st||ca?3:0;M.v([[55,26],[62,27],[68,31.6],[61,31],[56,31]],sn);M.v([[55,31.6],[61,32+m*.6],[64,33+m*1.4],[56,34+m*.4]],gbRamp('#a06a28'));if(m)M.ln(57,32,62,33,'#c03a50');M.p(58,28,sn[0]);
  if(zu)M.ln(51,28,54,28,r[6]);else{M.k(53,28,2,2,k,null,0);M.k(53.2,28,1.4,1.4,o.aug||'#ffd040',null,0);M.p(53,28,k);M.p(52.4,27,'#ffffff')}
  if(kq){const g=gbRamp('#e0a830'),ma=gbRamp('#b02a78');for(const[a,b]of[[38,15],[34,20],[35,26]])M.kette([[47,27,1.6],[(47+a)/2,(24+b)/2,1.6],[a-(sw?1:0),b,.6]],ma);
    M.v([[46,25],[45,16],[48,20],[50,13],[53,19],[57,15],[56,24]],g);M.p(50,21,'#ff5a7a',2,2);M.p(47,23,g[6],8,1);
    M.kette([[45,38,1],[50,41,1],[55,37,1]],g);M.k(50.4,43,2,2.2,gbRamp('#c03a7a'));M.p(50,42,'#ffc0e0')}
  M.ruck(X,y);fl(-1,r,1);
  if(kq)for(const[a,b]of up?[[14,24],[20,18],[13,31]]:[[17,46],[22,50],[15,41]])M.k(a,b,1.6,1.6,'#e878b8',null,0);
  return M.aus(L);
}

/* ---------- Aschenwurm ---------- */
function gbWurm(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(o.body),e=gbRamp('#4a423c'),gl='#ff8a30',gh='#ffe080',X=st?8:hu?-3:0,y=st?6:ca?-4:hu?4:q;
  // aufgeworfene Erde hinten, Schwanzspitze
  M.k(40,57,25,5,gbRamp('#3a322e'),GB_STEIN);M.kette([[13,58,3.6],[10,50,3],[13,44-q,2],[17,41-q,.7]],r);
  // Ringe des Leibs, von unten nach oben
  const n=11;for(let i=0;i<n;i++){const t=i/(n-1),cx=30+Math.sin(t*3.3)*-7+t*t*22+X*t*t,cy=54-t*36+y*t+(t>.8?(t-.8)*14:0),w=12.4-t*3.6;
    M.k(cx,cy,w,5.6,r,GB_STEIN);M.kette([[cx-w*.75,cy+2,.7],[cx,cy+4.2,.8],[cx+w*.75,cy+2,.7]],i%2?'#a83c18':gl,null,0);if(i%2===0){M.p(cx+w*.2,cy+3.4,gh,3,1)}
    if(i>1){M.v([[cx-w*.9,cy+2],[cx-w*.6,cy-3],[cx-w-5,cy-3]],gbRamp('#8a7868'));}
    M.k(cx+w*.45,cy,w*.36,2.6,gbRamp('#b89070'),null,0)}
  // Kopf: Panzerplatten und rundes Zahnmaul
  const hx=51+X,hy=17+y+2;M.k(hx-2,hy,11,10,r,GB_STEIN);for(const[a,b]of[[-8,-13],[-1,-15],[-13,-7]])M.v([[hx-6+a*.3,hy-6],[hx+a*.3,hy-8],[hx+a,hy+b]],gbRamp('#8a7868'));
  const m=st||ca?1.5:0;M.k(hx+5,hy+2,7+m*.6,7.4+m,gbRamp('#7a4a40'));M.k(hx+6,hy+2,5.2+m*.6,5.8+m,'#2a0808',null,0);M.k(hx+6.4,hy+2.4,3,3.4+m,'#c84018',null,0);M.k(hx+6.4,hy+2.6,1.6,1.8+m,ca||st?gh:gl,null,0);
  for(let i=0;i<9;i++){const a=i/9*6.283,c=Math.cos(a),s=Math.sin(a),R1=5.4+m*.6,R2=6+m;M.v([[hx+6+c*R1-s*1.2,hy+2+s*R2+c*1.2],[hx+6+c*R1+s*1.2,hy+2+s*R2-c*1.2],[hx+6+c*(R1-3),hy+2+s*(R2-3)]],'#f4e8d0')}
  for(const[a,b]of[[-3,-4],[-6,0],[1,-7]]){if(zu)M.p(hx+a-1,hy+b,'#1a0c08',3,1);else{M.k(hx+a,hy+b,1.6,1.4,'#1a0c08',null,0);M.p(hx+a,hy+b-.4,gh,2,1)}}
  if(st||ca)for(const[a,b]of[[15,0],[18,-4],[17,5]])M.k(hx+a+(fr?1:0),hy+b,1.4,1.4,fr?gl:gh,null,0);
  // Erdwall vorn mit Glutbrocken
  M.k(32,60,20,4.4,e,GB_STEIN);M.k(50,60,13,3.4,e,GB_STEIN);for(const[a,b,c]of[[18,56,3],[42,57,3.4],[58,58,2.6],[29,57,2]])M.k(a,b,c,c*.8,gbRamp('#6a5e54'),GB_STEIN);for(const[a,b]of[[24,58],[37,59],[48,58],[55,60]])M.p(a,b,fr?gl:'#c84c1c',2,1);
  for(const[a,b]of[[20,40],[62,42],[28,24],[66,50]])M.p(a+(fr?1:0),b-(fr?2:0),fr?gl:'#8a4428');
  return M.aus(L);
}

/* ---------- Der Archivar ---------- */
function gbArchivar(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),ro=gbRamp('#4a3462'),rd=gbRamp('#2e2044'),b=gbRamp('#d8ccaa','#2a1c34'),go=gbRamp('#c8983a'),gl='#6aeaff',X=st?3:hu?-3:0,y=(hu?2:0)-q*1.4,k='#0c0814',fa=(x,yy)=>x%5===0?-.2:x%5===2?.08:0;
  const buch=(x,yy,c,s,auf)=>{const e=gbRamp(c);if(auf){M.v([[x-8*s,yy-3*s],[x,yy-1*s],[x+8*s,yy-3*s],[x+8*s,yy+4*s],[x,yy+6*s],[x-8*s,yy+4*s]],e);M.v([[x-7*s,yy-4*s],[x,yy-2*s],[x,yy+4.6*s],[x-7*s,yy+2.6*s]],'#f0e6c8');M.v([[x,yy-2*s],[x+7*s,yy-4*s],[x+7*s,yy+2.6*s],[x,yy+4.6*s]],'#d8c8a0');for(const d of[-2,0,2]){M.ln(x-6*s,yy+d*s-1,x-2*s,yy+d*s,'#7a6a5a');M.ln(x+2*s,yy+d*s,x+6*s,yy+d*s-1,'#7a6a5a')}}
    else{M.v([[x-4*s,yy-5*s],[x+4*s,yy-6*s],[x+5*s,yy+5*s],[x-3*s,yy+6*s]],e);M.v([[x+3.6*s,yy-5*s],[x+5.4*s,yy-4*s],[x+6*s,yy+4*s],[x+4.6*s,yy+5*s]],'#e8dcb8');M.p(x-1,yy-1,go[4],3,3);M.p(x,yy,go[1])}};
  // schwebende Bücher und Blätter hinten
  buch(65,14+q*2,'#2a6a5a',.9);buch(14,20-q*2,'#8a2a34',1);
  for(const[a,c]of[[22,6],[60,30],[10,38],[70,42]]){M.v([[a-2,c-3+q],[a+3,c-2+q],[a+2,c+4+q],[a-3,c+3+q]],gbRamp('#e8dcb8'));M.ln(a-1,c+q,a+1,c+q,'#7a6a5a')}
  // Robe: weit fallend, unten in Fetzen
  M.ruck(X*.5,y*.5);M.v([[32,24],[49,24],[54,40],[58,60],[53,57],[49,61],[45,57],[40,61],[35,57],[30,61],[27,57],[22,60],[27,42]],ro,fa);
  M.v([[43,26],[48,26],[51,57],[45,57]],rd,fa);M.ln(43,26,45,56,go[3]);M.ln(48,26,51,56,go[3]);for(const c of[32,38,44,50])M.p(46+(c-30)*.08,c,go[5],2,2);
  M.g(30,41,54,41,1.3,1.3,gbRamp('#8a7458'));M.kette([[33,42,.9],[32,49,.9],[33,53,.9]],gbRamp('#8a7458'));for(let i=0;i<4;i++)M.p(52,43+i*2.4,i%2?'#8a90a0':'#c0c8d8',2,2);M.p(51,52,go[4],2,3);M.p(52,55,go[4],3,1);
  // hinterer Arm mit Feder
  const up=st?-2:ca?-9:0,fx=st?9:0;M.ruck(X,y);M.kette([[49,28,4],[57+fx*.4,32+up*.5,4],[61+fx,28+up,3.4]],rd,fa);M.g(61+fx,27+up,63+fx,23+up,1.4,1.2,b);
  M.v([[62+fx,24+up],[64+fx,12+up],[69+fx,3+up],[70+fx,10+up],[66+fx,20+up]],gbRamp('#e8e4f0'),(x,yy)=>(x+yy)%4===0?-.2:0);M.ln(62+fx,26+up,68+fx,6+up,'#8a86a8');M.ln(61+fx,29+up,62+fx,25+up,'#e0b050');if(st||ca)M.glut(61+fx,31+up,1.6,gl);
  // Kapuze und Schädelgesicht
  M.v([[29,30],[30,12],[36,4],[45,2],[52,8],[53,18],[51,28],[41,32]],ro,fa);M.v([[36,24],[37,11],[43,7],[50,11],[50,22],[44,27]],k);
  M.k(44,14.6,5.6,6,b);M.v([[40,17],[48,17],[47,23],[42,23]],b,null,0);M.k(42.4,15.4,1.8,2,k,null,0);M.k(47.4,15.4,1.5,2,k,null,0);M.p(45,18,k,1,2);if(!zu){M.p(42,15,gl,2,2);M.p(47,15,gl,2,2);M.p(42,15,'#fff');M.p(47,15,'#fff')}
  for(const x of[42,44,46])M.p(x,21,k);if(st||ca)M.p(43,22,k,4,2);for(let i=0;i<4;i++)M.ln(41+i*2,24,41+i*2-(sw?1:0),30+(i%2)*3,i%2?'#b8b0b8':'#8a8494');
  M.kette([[29,30,1.4],[40,33,1.6],[51,29,1.4]],go);
  // vorderer Arm hält das große Buch
  M.kette([[33,28,4.6],[26,35,4.6],[29,41,4]],ro,fa);buch(32+(st?3:0),42+(ca?-3:0),'#8a2a34',1.25,1);M.g(26,43,29,46,1.4,1,b);
  if(ca)for(const[a,c]of[[27,33],[33,29],[38,34]]){M.p(a,c-(fr?2:0),gl,2,1);M.p(a,c+2-(fr?2:0),gl)}
  return M.aus(L);
}

/* ---------- Schatten der Nacht ---------- */
function gbSchatten(o,L,pose,fr,sw){
  const bg=o.big,M=gbMal(bg?1.06:.92),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp(bg?'#3c2250':'#30285a','#06040e','#a898f0'),f=gbRamp(bg?'#26142f':'#1e1838','#06040e','#7868c0'),ey=bg?'#ffb0d8':'#d8f4ff',X=st?5:hu?-3:0,y=(hu?3:0)+q,w=sw?1.6:-1.6,ff=fr?1:0,k='#05030a';
  // Rauchfahne statt Beinen
  for(const[a,b,c]of[[22,57,2],[30,60,2.4],[39,58,2],[48,60,2.2],[56,56,1.6]])M.kette([[38,42,6],[(38+a)/2+w,50,4],[a+w*1.4,b-ff,c*.4]],a%4?f:r,null,0);
  M.ruck(X,y);
  // hinterer Arm
  const kl=(x,yy,ra,s)=>{for(const[a,b]of[[3,9],[7,7],[9,2]])M.kette([[x,yy,1.4],[x+a*.6*s,yy+b*.55,1.1],[x+a*s,yy+b,.5]],ra)};
  if(ca){M.kette([[47,24,3.4],[57,18,2.6],[61,8,1.8]],f);for(const a of[-3,1,5])M.g(61,8,61+a,-1,1.1,.5,f)}else{M.kette([[47,25,3.4],[56,31,2.6],[60,38,1.8]],f);kl(60,38,f,1)}
  // Leib mit wehenden Fetzen
  M.v([[29,22],[49,21],[52,34],[48,46],[39,51],[30,46],[26,35]],r,(x,yy)=>(x+Math.round(Math.sin(yy*.4)*2))%6===0?-.2:0);
  for(const[a,b,c,d]of[[29,25,17,30],[28,32,15,40],[30,39,19,48]])M.kette([[a,b,3],[(a+c)/2,(b+d)/2-2,2.2],[c-ff,d+w*.6,.5]],f,null,0);
  M.k(39,34,4,6,k,null,0);M.k(39,34,1.6+ff*.4,2.6,bg?'#8a3a8a':'#4a5ac8',null,0);M.p(39,33,ey,1,2);
  // Kapuze, darin nur Dunkelheit
  M.v([[31,24],[30,12],[35,4],[29,-2+w],[40,0],[49,6],[51,15],[48,24],[40,27]],r);M.v([[37,21],[36,12],[42,6],[48,11],[48,19],[43,23]],k);
  if(bg){for(const[a,b,c,d]of[[33,5,24,-6],[47,5,55,-6]])M.kette([[a,b,2.4],[(a+c)/2+(c<40?-3:3),(b+d)/2+1,1.7],[c,d,.6]],f);
    if(!zu){for(const[x,yy]of[[40,13],[46,12.6],[41,17.4],[46,17],[43,9.6]]){M.k(x,yy,1.3,.9,ey,null,0);M.p(x,yy,'#ffffff')}}M.kette([[39,20.4,.6],[43,22,.7],[47,20,.6]],st||ca?'#ff5a9a':'#8a3a6a',null,0)}
  else if(!zu){M.v([[38,12],[42,14.4],[41,16.4],[38,14.6]],ey);M.v([[48,11.4],[44.6,14.2],[45,16],[48,14]],ey);M.p(40,14,'#ffffff');M.p(46,14,'#ffffff')}
  // vorderer Arm mit langen Klauen
  if(st){M.kette([[32,26,4],[46,30,3],[58,28,2.2]],r);for(const d of[-5,-1,3,7])M.kette([[58,28,1.6],[65,28+d*.7,1.2],[72,29+d*1.3,.5]],r);for(const d of[-5,-1,3,7])M.p(72,29+d*1.3,ey)}
  else if(ca){M.kette([[32,26,4],[23,19,3],[19,9,2]],r);for(const a of[-6,-2,2])M.g(19,9,19+a,-1,1.2,.5,r);M.glut(41,-6+w,2.6+ff*.5,bg?'#d85ab0':'#7a8af0')}
  else{M.kette([[32,26,4],[25,34,3.2],[27,42,2.2]],r);kl(27,42,r,.8);for(const[a,b]of[[29.4,51],[32.6,49],[34.2,44]])M.p(a,b,ey)}
  return M.aus(L);
}
function gbReiter(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#2e2850','#05030c','#a898f0'),f=gbRamp('#1a1632','#05030c','#6a5ab0'),ru=gbRamp('#4a4a68','#0a0818','#d0d8ff'),um=gbRamp('#4a2260','#0a0414','#d890f0'),ey='#d8f4ff',X=st?4:hu?-3:0,y=hu?2:q,ff=fr?1:0,la=st&&fr?3:0;
  const huf=(x0,x1,x2,ra)=>{M.kette([[x0,45,3.6],[x1,51,2.1],[x2,57,1.5]],ra);M.v([[x2-2,56.6],[x2+2,56.6],[x2+3.6,60],[x2-2,60]],f);M.kette([[x2-1,58,1.7],[x2-6,56-ff,1.2],[x2-10,57+ff,.4]],'#5a4a90',null,0)};
  // Schweif aus Rauch
  for(const[a,b]of[[4,50],[7,56],[2,42]])M.kette([[20,36,3],[12,38+q,2.8],[a-ff,b+q,.6]],f,null,0);
  huf(28,31+la,28+la*2,f);huf(54,59+X,62+X,f);
  // Pferdeleib
  M.ruck(X*.6,y*.6);M.g(26,38,50,38,8,8.4,r);M.k(25,38,8,8.4,r,null,0);M.k(51,39,8,8.6,r,null,0);M.kette([[30,45,.6],[40,47,.7],[50,46,.6]],'#5a4a90',null,0);for(const x of[33,37,41,45])M.ln(x,41,x+1,44,r[1]);
  M.ruck();huf(24,19-la,23-la*2,r);if(st)M.kette([[52,45,3.6],[61,46,2.2],[63,53,1.6]],r);else huf(51,52,51,r);
  // Hals und Kopf mit Rossstirn
  M.ruck(X,y+(st?2:0));M.g(53,34,63,20,7,4.4,r);for(let i=0;i<6;i++){const a=50+i*2.4,b=30-i*3.4;M.kette([[a,b,2.4],[a-5,b-2,1.6],[a-9-ff,b-1+(i%2)*3,.5]],i%2?'#5a4a90':'#3e2e66',null,0)}
  M.k(65,18,5,4.6,r);M.g(66,19,74,26,4,2.6,r);M.v([[61,16],[64,15],[61,8]],r);M.v([[65,14],[68,15],[67,8]],r);M.v([[64,13],[69,16],[75,23],[72,24],[66,20]],ru);M.p(74,26,'#05030a',2,1);if(st||ca)M.k(77,29,1.6,1.2,'#8a9af0',null,0);
  if(!zu){M.k(68.4,18.6,1.6,1.3,ey,null,0);M.p(68,18,'#ffffff');M.kette([[67,18,.6],[63,16-ff,.5]],'#8a9af0',null,0)}M.ln(71,26,60,30,ru[4]);M.ln(60,30,47,30,ru[4]);
  // Umhang
  M.ruck(X,y);M.v([[34,8],[42,8],[41,28],[36,40],[30,37],[26,44+q],[22,36],[16,40-q],[17,30],[10,30+q],[20,20]],um,(x,yy)=>(x+(yy>>2))%6===0?-.2:0);
  // Satteldecke, Bein, Rüstung
  M.v([[31,30],[47,30],[49,41],[44,44],[33,43]],um);M.ln(32,42,48,42,ru[5]);M.kette([[41,28,4],[46,34,3.2],[45,42,2.6]],ru);M.v([[42,42],[48,42],[52,45],[43,46]],ru);
  M.v([[33,10],[47,10],[48,20],[45,29],[35,29],[33,20]],ru);M.ln(41,11,42,28,ru[1]);M.ln(35,22,46,22,ru[1]);M.k(42,17,1.7,1.7,'#7a8af0',null,0);M.p(42,16.6,ey);
  // Hörnerhelm
  M.k(41,3,6.4,7,ru);for(const[a,b,c,d]of[[36,0,28,-9],[46,0,54,-9]])M.kette([[a,b,2.2],[(a+c)/2+(c<40?-3:3),-1,1.9],[c,d,.5]],gbRamp('#8a8098','#0a0818'));M.v([[40,1.6],[48,1],[47,4.4],[41,4.6]],'#05030a');if(!zu){M.p(42,2.6,ey,2,1);M.p(45,2.4,ey,2,1)}M.ln(44,5,44,9,ru[0]);M.ln(38,-3,44,-4,ru[6]);
  // Arm und Lanze
  const lz=(a,b,c,d)=>{const n=Math.hypot(c-a,d-b),u=(c-a)/n,v=(d-b)/n;M.g(a,b,c,d,1,.9,gbRamp('#7a7890','#0a0818'));M.v([[c-v*2.6,d+u*2.6],[c+u*10,d+v*10],[c+v*2.6,d-u*2.6],[c-u*2,d-v*2]],gbRamp('#a8c8f0','#1a1838','#ffffff'));M.ln(c,d,c+u*7,d+v*7,'#ffffff')};
  if(st){lz(28,22,68,17);M.kette([[36,13,4],[36,20,3],[46,20,2.4]],ru)}else if(ca){lz(46,26,60,-6);M.kette([[36,13,4],[44,18,3],[53,10,2.4]],ru);M.k(64,-6,1.4,1.4,ey,null,0)}else{lz(50,42,55,-4);M.kette([[36,13,4],[42,20,3],[52,20,2.4]],ru)}
  M.k(35,12,4.6,3.8,ru);M.v([[31,11],[35,9],[29,4]],ru);
  return M.aus(L);
}

/* ---------- Anmelden ---------- */
const GB_BILD={golem:gbGolem,skelett:gbSkelett,schrat:gbBaum,wurzler:gbWurzler,kroete:gbKroete,schleim:gbSchleim,spinne:gbSpinne,flatter:gbFlatter,krabbe:gbKrabbe,kraehe:gbKraehe,wurm:gbWurm,archivar:gbArchivar,schatten:gbSchatten,reiter:gbReiter};
{const alt=monMake;monMake=function(o,P,pose,fr,sw){const f=GB_BILD[o.mon];return f?f(o,P,pose,fr,sw):alt(o,P,pose,fr,sw)}}
// Hunde, Wölfe und Ratten im Kampf (Kaels Wolf Nox behält seine eigene Zeichnung)
{const alt=hdMake;hdMake=function(o){if(!o.dog||o.mon||o.wolf)return alt(o);return(o.art==='ratte'?gbRatte:gbHund)(o,[],o.pose||'idle',o.fr||0,o.sw||0)}}
Object.assign(LK.ratte,{art:'ratte'});
// Der Frostwolf ist in Wahrheit ein Hütehund; bisher hatte er aus Versehen das Aussehen von Kaels Wolf Nox (look 'wolf')
LK.frostwolf={dog:1,art:'huete',body:'#4e4650',dark:'#2e2834',bauch:'#f0ece0'};EN.frostwolf.look='frostwolf';
Object.assign(LK.aschhund,{art:'glut',body:'#5c5250',aug:'#ffb040'});
Object.assign(LK.schattenhund,{art:'rauch',body:'#2c2650',bauch:'#3e3468',aug:'#d8f4ff',kralle:'#a8b8f0'});
if(LK.kriegswolfK)Object.assign(LK.kriegswolfK,{art:'krieg',aug:'#ffc040'});
if(LK.asche)Object.assign(LK.asche,{art:'asche',aug:'#ffc83a'});
Object.assign(LK.golemb,{glut:'#ffd040'});
Object.assign(LK.schlick,{schlamm:1});Object.assign(LK.tinte,{tinte:1,body:'#34488a',auge:'#ffe9a0'});
Object.assign(LK.spinne,{body:'#5a4048'});Object.assign(LK.flatter,{body:'#6a5278'});Object.assign(LK.kraehe,{body:'#3a3a50'});Object.assign(LK.kraeheb,{body:'#4a2c4c',aug:'#ff6aa8'});
Object.assign(LK.schrat,{body:'#7a5634'});Object.assign(LK.wurzler,{body:'#8a6238'});Object.assign(LK.kroete,{body:'#6a8e3e'});
// Bosse, die bisher nur größere Ausgaben gewöhnlicher Gegner waren, bekommen ein eigenes Aussehen
LK.sternkoloss={mon:'golem',dog:1,body:'#4a5290',dark:'#262a54',stern:1,glut:'#ffe07a'};EN.sternkoloss.look='sternkoloss';
LK.knochenbanner={mon:'skelett',dog:1,body:'#e8e0c8',dark:'#a89c80',banner:1};EN.knochenbanner.look='knochenbanner';
LK.dornmutter={mon:'schrat',dog:1,body:'#5e3c4a',dark:'#2e1a26',laub:'#3e5a3a',glut:'#ff6a8a',dorn:1};EN.dornmutter.look='dornmutter';
// Große Gestalten passen im Kampf ganz ins Bild: so weit nach unten und rechts rücken, dass oben und links nichts abgeschnitten wird.
// Kommen mehrere Schattenreiter zugleich, stehen sie kleiner und versetzt statt übereinander.
function gbKasten(lk){let x=99,y=99,r=-99,u=-99;for(const p of hdBuild({...lk,pose:'idle',eye:'open',fr:0,sw:0})){x=Math.min(x,p[0]);y=Math.min(y,p[1]);r=Math.max(r,p[0]+p[2]);u=Math.max(u,p[1]+p[3])}return{x,y,w:r-x,h:u-y}}
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(!e.lk||!GB_BILD[e.lk.mon])return e;
  if(e.lk.mon==='reiter'&&n>1){e.s=1;[e.x,e.y]=(n===2?[[48,64],[102,108]]:[[44,48],[116,82],[48,118]])[i]||[e.x,e.y]}
  // Der Werwolf ist breit gebaut und wirkte in voller Größe zu wuchtig (David); er steht dabei weiter auf dem Kampfplatz
  if(e.lk.mon==='werwolf'&&e.s===2){e.s=1.5;e.x+=6;e.y+=26}
  if(e.s>1){const k=gbKasten(e.lk);e.y+=Math.max(0,Math.min(20-(e.y+k.y*e.s),156-(e.y+32*e.s)));e.x+=Math.max(0,6-(e.x+k.x*e.s))}
  return e}}
// Fein gemalte Figuren bestehen aus sehr vielen Bildpunkten. Damit der Kampf auf dem Handy flüssig bleibt,
// wird jede Haltung nur einmal gemalt und danach als fertiges Bild eingesetzt.
const GB_FERTIG=new WeakMap();
{const alt=fig;fig=function(o,x,y,s,opt={}){
  if(!opt.hd||!o.mon||opt.shadow)return alt(o,x,y,s,opt);
  // krumme Größen: einfach gemalt und beim Einsetzen gestreckt
  const f=s===Math.round(s)?1:s;s/=f;
  const P=hdBuild(o),key=s+(opt.flip?'f':'')+(opt.tint||'');let m=GB_FERTIG.get(P);if(!m)GB_FERTIG.set(P,m={});
  let b=m[key];if(!b){let x0=0,y0=0,x1=24,y1=32;for(const p of P){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]+p[2]);y1=Math.max(y1,p[1]+p[3])}
    if(opt.flip)[x0,x1]=[24-x1,24-x0];x0-=2;y0-=2;x1+=2;y1+=2;
    const c=document.createElement('canvas');c.width=(x1-x0)*s;c.height=(y1-y0)*s;alt(o,-x0*s,-y0*s,s,{hd:1,flip:opt.flip,tint:opt.tint,ctx:c.getContext('2d')});b=m[key]={c,x:x0*s,y:y0*s}}
  const z=opt.ctx||g;z.save();if(opt.alpha!=null)z.globalAlpha=opt.alpha;z.imageSmoothingEnabled=false;z.drawImage(b.c,Math.round(x+b.x*f),Math.round(y+b.y*f),b.c.width*f,b.c.height*f);z.restore()}}
