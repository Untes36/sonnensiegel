// Sunseal · Aussehen der Vampirgestalt von Kael und Kaela: Flügel, Gewand, Haar, Waffen aus Blut und Porträt
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach kapitel.js, vor vampir.js). Alles selbst gezeichnet, Licht von links oben.
// Das Gewand ersetzt in der Gestalt die Rüstung. Sichtbar bleiben Helm, Siegel und die Farbe der Rüstungskante (Borten).

/* ---------- Farben ---------- */
const VP_SCHWARZ=heRamp('#33263e','#07030c','#a894cc'),VP_SAMT=heRamp('#a01230','#20040e','#ff9098'),VP_SAMT2=heRamp('#6e0c24','#16030a','#d85a68'),
  VP_SPITZE=heRamp('#e8e0ec','#54406a','#ffffff'),VP_RUBIN=heRamp('#e01838','#4a0412','#ffd0d4'),VP_GEBEIN=heRamp('#e0d4c4','#3a2430','#ffffff'),VP_SILBER=heRamp('#cfcade','#2e2648','#ffffff');
const vpZier=ar=>heRamp(ar&&ar.trim||'#e0a92c','#4a2010','#fffbe0');
const vpRubin=(M,x,y,r=1.1)=>{M.k(x,y,r,r,VP_RUBIN,{rand:1,h:.6});M.p(x-.6,y-.8,'#ffffff')};

/* ---------- Flügel ---------- */
// w Wurzel, h Handgelenk, F Fingerspitzen von oben nach unten. Zwischen den Fingern spannt sich die Haut, ihr Rand ist ausgebogt.
const VP_HAUT=heRamp('#8a1030','#16030c','#ff8e94'),VP_HAUT2=heRamp('#4e0c22','#0c0308','#b8505e'),VP_KNOCHEN=heRamp('#3a1a28','#0a0308','#d08a90');
function vpFluegel(M,w,h,F,ra){
  const bis=[...F,w],mitte=(a,b,t,zug)=>{const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,z=zug*4*t*(1-t);return[x+(h[0]*.6+w[0]*.4-x)*z,y+(h[1]*.6+w[1]*.4-y)*z]};
  for(let i=F.length-1;i>=0;i--){const a=bis[i],b=bis[i+1],zug=i===F.length-1?.2:.3,bogen=[.17,.34,.5,.66,.83].map(t=>mitte(a,b,t,zug));
    const wa=Math.atan2(a[1]-h[1],a[0]-h[0]);let wb=Math.atan2(b[1]-h[1],b[0]-h[0])-wa;if(wb>Math.PI)wb-=2*Math.PI;if(wb<-Math.PI)wb+=2*Math.PI;const lang=Math.hypot(a[0]-h[0],a[1]-h[1]);
    // jede Bahn wölbt sich: hell hinter dem oberen Finger, tief in der Falte vor dem nächsten
    M.v([h,a,...bogen,b],ra,{h:.5,vx:0,vy:.06,glatt:1,tx:(x,y)=>{let u=Math.atan2(y-h[1],x-h[0])-wa;if(u>Math.PI)u-=2*Math.PI;if(u<-Math.PI)u+=2*Math.PI;u/=wb||1;const d=Math.hypot(x-h[0],y-h[1])/lang;return.2-u*.42-Math.max(0,.32-d)*.5+(d>.8?.07:0)+(((x+y)&1)&&u>.4&&u<.6?.05:0)}});
    // Adern
    for(const[t,l]of[[.34,.8],[.66,.62]]){const e=mitte(a,b,t,zug),p=q=>[h[0]+(e[0]-h[0])*q,h[1]+(e[1]-h[1])*q];M.ln(...p(.3),...p(l),ra[1]);const g=p(l*.72);M.ln(...g,g[0]+(a[0]-e[0])*.22,g[1]+(a[1]-e[1])*.22,ra[1])}
    // heller Saum
    const S=[a,...bogen,b];for(let j=1;j<S.length;j++)M.ln(...S[j-1],...S[j],ra[j===3||j===4?5:4])}
  // Finger mit Gelenk und Kralle
  for(const p of F){const g=[(h[0]+p[0])/2+(p[1]-h[1])*.05,(h[1]+p[1])/2-Math.abs(p[0]-h[0])*.06];M.s([[h[0],h[1],1],[g[0],g[1],.8],[p[0],p[1],.5]],VP_KNOCHEN,{h:.62});M.p(g[0],g[1]-.6,VP_KNOCHEN[5]);
    const d=Math.hypot(p[0]-h[0],p[1]-h[1])||1;M.ln(p[0],p[1],p[0]+(p[0]-h[0])/d*1.8,p[1]+(p[1]-h[1])/d*1.8,VP_GEBEIN[4])}
  M.s([[w[0],w[1],1.7],[(w[0]+h[0])/2+(h[0]>w[0]?-.6:.6),(w[1]+h[1])/2,1.5],[h[0],h[1],1.3]],VP_KNOCHEN,{rand:1,h:.64,glanz:[.5,.16,.2]});M.k(h[0],h[1],1.5,1.5,VP_KNOCHEN,{rand:1,h:.66});
  const s=h[0]>w[0]?1:-1;M.s([[h[0],h[1]-1,.8],[h[0]-s*.4,h[1]-3,.7],[h[0]+s*1.4,h[1]-4.6,.4]],VP_GEBEIN,{h:.66});
}
function vpFluegelpaar(M,pose,fl,bw){
  const d=bw?1.4-1.4*Math.cos(bw.ph*Math.PI/6):[0,1.4,2.8,1.4][fl%4],hoch=bw?Math.max(0,bw.o)*5:pose==='cast'||pose==='victory'?5:0;
  // je Flügel: Wurzel, Gelenk, vier Fingerspitzen; angelegt, nach hinten gerissen, ausgebreitet
  const an=[[[14,15],[18,5],[23,9],[24,18],[23,23],[21,26]],[[15.4,15],[21,7],[28,13],[28,22],[27,26],[24,30]]],
    zug=[[[14,14],[19,1+d],[33,-7+d],[38,1+d],[33,8+d],[25,16]],[[15,15],[23,6+d],[40,2+d*1.5],[43,11+d*1.3],[38,19+d],[28,22]]],
    aus=[[[11,14],[4,1-hoch+d],[-8,-8-hoch+d*1.6],[-13,1-hoch+d*1.3],[-11,10-hoch*.6+d],[-3,16]],[[15.4,15],[23,0-hoch+d],[34,-9-hoch+d*1.6],[41,0-hoch+d*1.4],[40,10-hoch*.6+d],[31,18]]];
  const q=bw?Math.max(0,Math.min(1,bw.z/2-.2)):pose==='run'||pose==='strike'?1:0,l=bw?Math.max(0,-bw.o):pose==='hurt'||pose==='kneel'||pose==='ko'?1:0;
  for(const i of[0,1]){const[w,h,...F]=bwMix(bwMix(aus[i],zug[i],q),an[i],l);vpFluegel(M,w,h,F,i?VP_HAUT:VP_HAUT2)}
}

/* ---------- Gewand ---------- */
// Umhang, außen schwarz, innen rot, der Saum läuft in Spitzen aus
function vpUmhang(M,{w,q:wind,kneel},z){const f=w,schnell=wind>.5,
  Q=kneel&&!wind?[[12,13],[18,13.4],[21,20],[25+f,26],[25.6+f,29.4],[22+f,27.6],[20+f,29.6],[14,27]]:bwMix([[12,13],[18,13.4],[21,20],[24+f,26],[26+f,31.4],[23+f,29.4],[21.4+f,32],[19.2+f,29.6],[16.8+f,32],[15,29.4],[13,31],[12.4,20]],[[12,13],[18,13],[23,16],[29,19.6+f],[33,20-f],[30,22.6],[32,25+f],[27.4,25],[27,28.4-f],[22.6,26.4],[20,28.6],[13,23]],wind);
  M.v(Q.map(([x,y])=>[x-1.8,y+.4]),VP_SAMT,{h:.5,tx:(x,y)=>Math.sin((x-y*.16)*1.6)*.16});
  M.v(Q,VP_SCHWARZ,{h:.54,wo:schnell?(x,y)=>y<17+(x-12)*.62:(x,y)=>x>14.6+(y-14)*.16+w*.4,tx:schnell?(x,y)=>Math.sin(y*1.4-x*.55)*.18:(x,y)=>Math.sin((x-y*.24)*1.5)*.2});
  if(!schnell&&!kneel){M.ln(21,21,24+f,26,VP_SCHWARZ[6]);M.ln(24+f,26,26+f,31,z[4]);M.p(26+f,31,z[6]);M.p(21+f,31,z[5]);M.p(17+f,31,z[4]);M.p(13,30,VP_SAMT[5])}
  else if(schnell){M.p(33,20-f,z[5]);M.p(32,25+f,z[4]);M.p(27,28-f,z[4]);M.ln(23,16,29,19+f,VP_SCHWARZ[6])}}
// aufgestellter Kragen hinter dem Kopf
function vpKragen(M,z){M.v([[12.6,15],[14,9],[23.4,3],[23.2,7.4],[24.6,10.4],[21,16]],VP_SCHWARZ,{rand:1,h:.56});M.v([[12.6,15],[14.4,9.6],[21.8,5],[21.6,10],[18.8,15.4]],VP_SAMT,{h:.64,tx:(x,y)=>((x*2+y)%5===0?-.12:0)});
  M.p(23,3,z[6]);M.ln(23,4,23,7,z[4]);M.ln(24,8,24,10,z[4]);M.ln(23,11,21,15,z[2])}
const vpKael={
  stoff:()=>({arm:VP_SCHWARZ}),
  hinten(M,c,ar){vpUmhang(M,c,vpZier(ar))},
  leib(M,{w,q:wind,kneel},ar){const z=vpZier(ar),S=VP_SCHWARZ,un=kneel?27:30;
    // lange Schöße des Gehrocks, innen rot
    if(!kneel){M.v([[13,22],[17,22],[20+wind*2+w*.4,un-1],[17,un+.6],[14.4,26.4]],S,{rand:1,h:.56,tx:(x,y)=>Math.sin((x-y*.2)*1.7)*.14});M.ln(13.4,23,15,26.6,VP_SAMT[4]);M.ln(15,27,17,un,z[4])}
    M.v([[8.8,22],[11,22.6],[9.8,27],[7.6,un-2.6],[6.8,26]],S,{rand:1,h:.62});M.ln(10.6,23,8.4,un-3.4,z[4]);
    // Weste aus rotem Brokat
    M.v([[9,13.6],[14,13.6],[14.4,18],[13.6,23],[11.4,24.6],[9.2,22.8],[8.4,18]],VP_SAMT,{h:.62,tx:(x,y)=>(x+y)%4===0&&(x-y)%4===0?.24:(x+y)%4===2&&(x-y)%4===0?-.1:0});
    for(const y of[16,18,20])M.p(11,y,z[y===16?6:5]);
    // Gehrock mit Revers und Goldborte
    M.v([[13,13.4],[16.6,13.4],[17.8,17],[17,22.8],[13.8,22.8],[12.6,18.6]],S,{rand:1,h:.6});M.v([[8.6,13.6],[9.6,13.6],[9,18],[9.6,22.6],[8.6,22.4],[7.9,18]],S,{h:.66});
    M.v([[12.6,13.6],[15,14.4],[13.4,18.4]],VP_SAMT2,{rand:1,h:.66});M.ln(15,14,13.4,18,z[4]);M.ln(13,19,14,22,z[4]);M.p(16,19,z[4]);M.p(16,21,z[3]);
    // Gürtel, Schnalle und Kette
    M.ln(9,22,17,22,S[0]);M.ln(9,21,17,21,S[4]);M.k(11.4,22,1.5,1.4,z,{rand:1,h:.62});vpRubin(M,11.4,22,.8);
    for(const[x,y]of[[13,24],[14,24],[15,24],[16,23]])M.p(x,y,z[x&1?5:3])},
  kragen(M,c,ar){const z=vpZier(ar);vpKragen(M,z);
    // Halsbinde aus Spitze mit Rubin
    M.v([[9.6,12],[13.6,12],[13.8,14],[9.8,14.4]],VP_SPITZE,{rand:1,h:.58});M.s([[10.6,14.4,1.4],[10.2,16.2,1.3],[10.6,18.4,.6]],VP_SPITZE,{rand:1,h:.62,tx:(x,y)=>(x+y)&1?-.12:.04});vpRubin(M,11,14,1)},
  schulter(M,c,ar){const z=vpZier(ar),S=VP_SCHWARZ;
    M.s([[14.6,13.6,1.3],[17,11.8,1],[19.6,11.4,.4]],z,{rand:1,h:.56});
    M.k(13.2,16.6,3.4,2.4,S,{rand:1,h:.5});M.s([[10.2,18.4,.6],[13.2,19,.7],[16.4,18.2,.6]],z,{h:.6});M.k(13.2,14.8,3.7,2.5,S,{rand:1,h:.66});M.s([[9.9,16.2,.6],[13.2,17,.7],[16.8,16,.6]],z,{h:.64});M.p(11,13,S[6],3,1);vpRubin(M,13.4,14.8,1)},
  stulpe(M,c,ar,[ax,ay],[hx,hy]){const z=vpZier(ar),p=q=>[ax+(hx-ax)*q,ay+(hy-ay)*q];M.s([[...p(.2),1.8],[...p(.72),2.3]],VP_SAMT2,{rand:1,h:.62});const[a,b]=p(.24),d=Math.hypot(hx-ax,hy-ay)||1,nx=-(hy-ay)/d,ny=(hx-ax)/d;
    M.ln(a+nx*1.6,b+ny*1.6,a-nx*1.6,b-ny*1.6,z[5]);const[e,f]=p(.84);M.s([[e+nx*2.2,f+ny*2.2,.7],[e-nx*2.2,f-ny*2.2,.7]],VP_SPITZE,{h:.66});M.p(...p(.5),z[6])}
};
const vpKaela={
  stoff:()=>({arm:VP_SCHWARZ}),
  // Kleid mit Schleppe: roter Unterrock mit Spitzensaum, darüber schwarze Seide in Spitzen
  hinten(M,{w,q:wind,kneel},ar){const z=vpZier(ar),f=w,schnell=wind>.5,
      Q=kneel&&!wind?[[12,20.6],[17.4,21],[22,25],[26+f,30.4],[20,32],[13,29]]:bwMix([[12,20.4],[17,20.6],[20.6,24],[24.6+f,28.6],[28+f,31.4],[24+f,31.8],[21+f,32],[18.6+f,31.6],[16,32],[12.6,30]],[[12.6,20],[17.4,20.6],[23,21+f],[30,21.6-f],[34,22+f],[30,25.4],[32,28-f],[26,28.6],[21,30],[14,27]],wind);
    M.v(Q,VP_SAMT,{h:.52,tx:schnell?(x,y)=>Math.sin(y*1.6-x*.4)*.2:(x,y)=>Math.sin((x-y*.42)*1.7)*.22});
    if(!kneel){const E=bwMix([[20.6,24],[24.6+f,28.6],[28+f,31]],[[23,21+f],[30,21.6-f],[34,22+f]],wind);
      if(!schnell)for(let x=13;x<28;x++)M.p(x+f,31-(x&1),VP_SPITZE[x&1?5:3]);
      M.v(bwMix([[12.6,20],[17,20.4],[20,23.6],[23.6+f,28.4],[20.6+f,27.4],[20+f,30.2],[17.4+f,27.6],[15.6+f,30],[13.6,26]],[[12.6,20],[17.4,20.4],[23,20.6+f],[28,21.6-f],[25,23.4],[26.6,25.6],[21,25],[20,27.6],[16,24.6]],wind),VP_SCHWARZ,{rand:1,h:.56,tx:(x,y)=>Math.sin((x-y*.4)*1.5)*.18});
      for(let i=1;i<E.length;i++)M.ln(...E[i-1],...E[i],i===1?VP_SCHWARZ[5]:z[4])}},
  leib(M,{w,q:wind,kneel},ar){const z=vpZier(ar),S=VP_SCHWARZ,s=wind*1.4;
    // geteilte Schöße
    if(!kneel)M.v([[13,21.6],[17,21.6],[20+s,27],[18+s,27],[18+s,30],[15.6,28],[14.4,25.4]],S,{rand:1,h:.6,tx:(x,y)=>Math.sin((x-y*.3)*1.6)*.14});
    M.v([[8.8,21.6],[11,22.6],[9.6,26],[7.4,28],[7.2,25.6],[6,25],[7.4,22.8]],S,{rand:1,h:.66});M.ln(11,23,8,27.4,z[4]);if(!kneel)M.ln(14,24,16,28,z[4]);
    // Korsett mit Schnürung über rotem Samt
    M.v([[9.2,13.6],[16.2,13.6],[17,16.6],[15.2,19.8],[16.8,22.4],[13.6,23],[11.2,25.4],[9.2,22.8],[9.9,19.8],[8.2,16.8]],S,{h:.6,vx:.3});
    M.k(10.2,16.7,2.2,1.9,S,{h:.68});M.k(14.2,16.9,2.5,2.1,S,{h:.62});M.p(9,16,S[6]);M.p(13,16,S[6],2,1);
    M.v([[11,15],[13,15],[12.8,19],[11.8,24.6],[10.8,22.4],[11.2,18]],VP_SAMT,{h:.66});for(const y of[17,19,21,23]){M.p(11,y,z[6]);M.p(12,y-1,z[4])}
    M.ln(15,18,14.4,22,VP_SAMT[3]);M.ln(9,14.6,11,15.4,VP_SPITZE[5]);M.ln(12.6,15.4,16,14.4,VP_SPITZE[4]);for(const x of[9,11,13,15])M.p(x,14,VP_SPITZE[6]);
    M.ln(9,22,11,24.6,z[5]);M.ln(12,24.4,16.6,22,z[4]);vpRubin(M,11.8,23.4,.9)},
  kragen(M,c,ar){const z=vpZier(ar);vpKragen(M,z);M.v([[10,12],[13.8,11.8],[14,13.2],[10.2,13.6]],S0_VP,{h:.6});vpRubin(M,11,13.6,.9)},
  schulter(M,c,ar){const z=vpZier(ar);// Puffärmel mit Spitze
    M.k(13,16.2,3,2.8,VP_SAMT,{rand:1,h:.62,tx:(x,y)=>x%2?-.12:.06});M.s([[10.6,18.8,.7],[13,19.4,.8],[15.6,18.6,.7]],VP_SPITZE,{rand:1,h:.62});M.ln(11,14,15,14,z[4]);M.p(11,16,VP_SAMT[6],1,2)},
  stulpe(M,c,ar,[ax,ay],[hx,hy]){const z=vpZier(ar),d=Math.hypot(hx-ax,hy-ay)||1,ux=(hx-ax)/d,uy=(hy-ay)/d,s=ux<0?-1:1,nx=-uy*s,ny=ux*s,p=(q,a,b)=>[ax+(hx-ax)*q+nx*a+ux*b,ay+(hy-ay)*q+ny*a+uy*b];
    // weiter Ärmel, der in Zacken fällt wie ein Fledermausflügel
    M.v([p(.05,-1.4,0),p(.9,-2.2,0),p(.9,1.6,.4),p(.7,6.6,0),p(.5,4,0),p(.2,6,0),p(.1,1.8,0)],VP_SAMT,{rand:1,h:.64,vy:.34});M.ln(...p(.9,-2,0),...p(.9,1.6,.4),z[5]);M.ln(...p(.9,1.6,.4),...p(.7,6.4,0),VP_SPITZE[5]);M.p(...p(.7,6.4,0),z[5]);M.p(...p(.2,5.8,0),z[4])}
};
const S0_VP=heRamp('#1c1024','#05020a','#7a6a98');

/* ---------- Haar und Kopf ---------- */
// spitzes Ohr, Fangzähne und ein roter Lidstrich
function vpKopf(M,fem,frei){
  if(frei){const s=heHaut('#e8dae4');if(fem){M.v([[13.2,7.8],[14,9.8],[17.8,6]],s,{rand:1,h:.62});M.p(14,8,'#b86a80')}else{M.v([[12.8,7.6],[14.2,10.2],[19.4,4.6]],s,{rand:1,h:.66});M.ln(14.4,8.6,16.4,7,'#b86a80')}}
  if(!fem)M.p(9,9,'#c88098',2,1);M.p(6,12,'#ffffff');M.p(8,12,'#ffffff')}
const VP_HELD={
  kael:{ruest:vpKael,
    hinten(M,{w,z}){const h=VP_SILBER;
      M.s([[15,4,4],[17.6+z*.3,10,3.8],[19.4+z+w*.4,16,3],[20.6+z*2.2+w,21.6-z*.8,1.8],[22+z*3.4+w*1.4,26-z*1.9,.5]],h,{h:.42,glanz:[.42,.2,.14]});
      M.s([[16,5,2.4],[20+z*.5,11,2.2],[22+z*1.4+w*.6,17-z*.3,1.5],[24+z*2.6+w*1.4,22-z*1.2,.5]],h,{rand:1,h:.52,glanz:[.4,.24,.14]});
      M.s([[14,9,1.6],[15.6+z*.4,15,1.6],[15.6+z*1.4+w*.6,21-z*.6,.5]],h,{rand:1,h:.46})},
    vorn(M,{w,z}){const h=VP_SILBER;
      M.k(13.4,4.2,5.4,5.4,h,{h:.42});
      // über den Kragen fallende Strähnen
      M.s([[16.8,7,1.6],[19+z*.4,12,1.5],[19.6+z*1.2+w*.5,17-z*.3,1.1],[20.4+z*2+w,21-z*.8,.5]],h,{rand:1,h:.58,glanz:[.35,.24,.16]});
      M.s([[14.8,7,1.5],[16.2,11,1.3],[16+w*.4,15,.5]],h,{rand:1,h:.5,glanz:[.4,.2,.16]});
      // aus der Stirn gekämmt, spitzer Haaransatz
      for(const[a,b,mx,my,x,y,g]of[[12.4,5.4,16,6.4,18.6,10.4,.14],[11.2,4.4,16.4,3.8,19.6,8.4,.22],[9.6,4,15,.8,19.8,5.4,.3],[8,3.6,12.6,-1.6,18.8,2,.34],[6.4,3.2,9.4,-1.8,15.4,-1.6,.34]])M.s([[a,b,1],[mx,my,2],[x,y,.6]],h,{rand:3,h:.6,glanz:[.42,g,.16]});
      // lose Strähnen vor dem Gesicht
      M.s([[8,1.8,.9],[5,3,.8],[3.6,6,.7],[4.2+w*.3,10,.5]],h,{rand:2,h:.68,glanz:[.4,.2,.2]});M.s([[12.6,4.6,.8],[12.4,8,.8],[12.8+w*.2,13,.5]],h,{rand:1,h:.62});
      for(const[a,b,c,d,e,f]of[[9,1,13,0,17,2],[10,3,14,2,18,5],[12,5,15,5,17,8]]){M.ln(a,b,c,d,h[2]);M.ln(c,d,e,f,h[2])}},
    kopf(M,c){vpKopf(M,0,!c.o.h||!['helm','kapuze','mitra'].includes(c.o.h.t))}},
  kaela:{fem:1,ruest:vpKaela,
    hinten(M,c){HELD_KAELA0.hinten(M,c)},
    vorn(M,c){const{w,z}=c,h=kaHaar(KA_NACHT),v=w*.7;
      // das lange Haar weht über den Kragen
      M.s([[15,4,3],[18.6,8,3],[21.6+z*.6,13+v,2.6],[25+z*1.4,17.6+v-z*.8,1.6],[29+z*1.6,19+v*1.6-z*1.2,.5]],h.m,{rand:1,h:.5,bis:h.s,glanz:[.42,.24,.14]});
      M.s([[15,8,2.2],[17.6,13,2.2],[19.6+z*.7,18+v-z*.4,1.7],[23.4+z*1.6,23+v-z*1.4,.5]],h.o,{rand:1,h:.52,bis:h.l,glanz:[.45,.24,.14]});
      M.s([[16.4,3,1.8],[20.6,6,1.8],[25+z*.6,9.4+v,1.3],[30+z,10.4+v*1.5-z*.4,.5]],h.m,{rand:1,h:.6,bis:h.s,glanz:[.4,.24,.14]});
      M.s([[17,7,1],[21.4,11+v,1],[26.6+z,14+v,.7],[31+z*1.3,14.6+v*1.6-z*.6,.5]],h.l,{rand:1,h:.62,bis:h.s});
      HELD_KAELA0.vorn(M,c);const d=heRamp('#3a0618','#0c0206','#a83a50');
      // dunkle Strähnen unter den hellen, eine lange Locke vor der Schulter
      M.s([[16.4,1.4,.8],[19,5,1],[20.6+w,10,.5]],d,{h:.6});M.s([[14.6,4,.8],[15.8,8,.9],[15.6,12.6,.5]],d,{h:.56});M.s([[10.6,.4,.6],[7.4,2.4,.6],[6,5,.4]],d,{h:.62});
      M.s([[14.4,9,1.2],[15,13,1.3],[13.8+w*.3,17,1.1],[14.8+w*.5,20.4,.5]],h.m,{rand:1,h:.6,bis:h.s,glanz:[.4,.22,.16]})},
    kopf(M,c){const frei=!c.o.h||!['helm','kapuze','mitra'].includes(c.o.h.t);vpKopf(M,1,frei);if(c.o.h)return;const z=vpZier(c.o.a);
      // Stirnreif mit Rubin und kleine Schwinge im Haar
      M.ln(5,4,8,2,z[5]);M.ln(8,2,13,1,z[4]);M.p(8,1,z[6]);M.p(8,3,VP_RUBIN[4]);M.p(8,2,VP_RUBIN[3],2,1);
      M.v([[14.6,.4],[14.8,-3],[17.4,-7.4],[18,-4.4],[20.6,-5],[19.6,-2],[21,0],[17.4,.4]],VP_SCHWARZ,{rand:1,h:.7});M.ln(15,-1,17.4,-6.6,z[5]);M.ln(15,-1,20,-4.4,VP_SAMT[4]);M.ln(15,0,20,0,VP_SAMT[4]);vpRubin(M,15.2,-.4,.9)}}
};
const HELD_KAELA0=HELD.haar.kaela;
{const alt=HELD.kampf;HELD.kampf=function(o,P,pose,fr,sw){
  if(!o.vampX||!VP_HELD[o.pid])return alt(o,P,pose,fr,sw);
  const k=o.pid,a=HELD.haar[k];HELD.haar[k]=VP_HELD[k];
  try{return alt({...o,a:{t:'vampir',c:'#33263e',trim:o.a&&o.a.trim||'#e0a92c'},cape:'#1c0a16',legs:k==='kaela'?'#2a1c30':'#241a2c',boots:'#1c1020'},P,pose,fr,sw)}finally{HELD.haar[k]=a}}}
{const alt=hdMake;hdMake=function(o){
  const P=alt(o);if(!o.vampX||o.mon||o.wolf||o.child)return P;
  const[ux,uy]=P.ho||[0,0],L=o.fein&&P.hfx?hfNach(P,1):[],M=heBlatt(L,ux,uy);vpFluegelpaar(M,o.pose||'idle',o.vampX.fl||0,o.bw);M.leeren();P.unshift(...L);
  for(const p of P)if(p[4]==='IRI')p[4]='#ff2440';else if(p[4]==='EYE')p[4]='#4a0414';else if(p[4]==='#9ae8ee')p[4]='#ffb0bc';
  return P}}

/* ---------- Waffen aus Blut ---------- */
SW_BILD.vpklinge=function(M,v){const S=VP_SCHWARZ,z=smGold;
  smKlinge(M,{L:31,hw:2,c:'#b80e2c',bis:'#ff5a6a',edge:'#ffd0d4',spitz:.72,form:(q,u)=>1+(q<.7&&Math.floor(u*.55)%3===0?.22:0),mitte:q=>Math.sin(q*5)*.35,tx:(u,e,q)=>Math.abs(e)<.5&&q<.76?(Math.floor(u)%4===1?v.glow:'#4a0412'):null});
  // Parierstange als Fledermausschwingen
  for(const s of[-1,1]){M.dv([[2.4,s*.8],[6,s*2.6],[8,s*5.4],[5.4,s*4.8],[4.4,s*6.6],[3,s*4.4],[.8,s*5],[1.2,s*2]],S,{rand:1,h:s<0?.58:.74});M.dl(3,s*1,7.4,s*5,z[5])}
  M.dk(3,0,2,2,z,{rand:1,h:.62});M.dk(3,0,1.3,1.3,VP_RUBIN,{h:.62});M.dp(3.6,-.4,'#ffffff');smGriff(M,'#2a0a16',VP_RUBIN,1.2);
  // Tropfen an der Schneide
  for(const[u,w]of[[12,-3.4],[19,-3.2],[25,-2.6]])M.dp(u,w,'#d01434',1,2)};
SE_MEHR.vampir={hinten(M){for(const[t,x,y]of[[-3,13,-11],[0,14,-3],[2,10,4]])M.v([[4,t-3],[(4+x)/2,(t+y)/2-2.4],[x,y],[(4+x)/2+1,(t+y)/2+1.6],[4,t+1]],VP_SCHWARZ,{rand:1,h:.66})},
  vorn(M,v){for(const[x,y]of[[13,-11],[14,-3],[10,4]]){M.ln(5,-6,x-.6,y,smGold[4]);M.p(x,y,VP_GEBEIN[5])}M.k(3.5,-6,2.6,2.6,smGold,{rand:1,h:.62});M.k(3.5,-6,1.7,1.7,VP_RUBIN,{h:.6});M.p(3,-7,'#ffffff');
    for(const y of[4,8,12,26])M.p(3,y,v.glow,2,1);M.p(3,5,'#4a0412',2,1);M.p(3,9,'#4a0412',2,1)}};
const VP_KLINGE={t:'klinge',k:'vpklinge',L:18,th:3,c:'#d01434',g:'#2a0a16',gs:'wide',grip:'#1a080e',fx:'#ff3a50',glow:'#ff3a50'},
  VP_SENSE={t:'sense',c:'#d01030',bis:'#ff6a78',edge:'#ffd0d4',l:24,b:7,h:5,f:10,s:'#1c0a14',w:'#6e0c24',rune:'#ff8a98',m:'vampir',dorn:0,fx:'#ff3a50',glow:'#ff3a50'};

/* ---------- Porträt (anime.js ruft das für jede Figur mit vampX auf) ---------- */
function aVampir(F,o){
  const kaela=F.id==='kaela',z=o.a&&o.a.trim||'#e0a92c',H=F.hinten;
  F.q=aHaarAus(o.hair);if(kaela){F.q.grund=[[0,'#3a0212'],[.5,'#54061a'],[1,'#6a0c22']];F.q.kappe=[[0,'#5a0618'],[.35,'#86102a'],[.7,'#6a0a1e'],[1,'#4a0416']];F.q.faden='#6a0a1e';F.brauf='#4a0818';F.ink='#2a0610'}else F.brauf='#7c7486';
  F.haut=aMix(o.skin,'#ffffff',.25);F.auge=aAugeAus('#e8142c');F.lippe='#a81030';
  F.hinten=(M,q,f)=>{
    // lange Strähnen über den Rücken, spitze Ohren
    if(!kaela)for(const s of[-1,1])for(const[a,b,c,d,w]of[[96,250,128,600,74],[80,300,92,620,70],[110,220,164,560,56],[104,280,186,500,34]])M.lock([[334+s*a,b],[334+s*(a+26),b+110],[334+s*(c+14),(b+d)/2+60],[334+s*c,d]],w,q,{h:1,n:14});
    H(M,q,f);if(!kaela)for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b];M.form([p(92,330),p(132,262),p(158,238),p(142,316),p(104,372)],F.haut);M.ink([p(92,322),p(130,262),p(158,238),p(142,316),p(104,372)],3.2);M.ink([p(110,326),p(140,268)],2.2,'#b06a80',.8)}};
  F.X={...F.X,mund:(M,talk)=>{M.x.save();M.x.translate(0,F.mann?9:0);A_EXTRA.vampir.mund(M,talk);M.x.restore()},
    // hoher Kragen: innen roter Samt mit Rippen, außen schwarz, goldene Kante
    hinten(M){for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b];aTeil(M,[p(40,590),p(112,440),p(164,330),p(252,226),p(262,330),p(290,380),p(262,480),p(250,620)],M.lin(...p(290,240),...p(160,600),[[0,'#4a3a5e'],[.4,'#241830'],[1,'#0c0612']]),4);
      M.form([p(40,590),p(112,450),p(162,344),p(232,262),p(236,350),p(254,392),p(232,480),p(222,620)],M.lin(...p(240,250),...p(90,590),[[0,'#d02040'],[.45,'#960e2a'],[1,'#26060f']]));
      for(const[a,b,c,d]of[[80,560,226,276],[110,580,240,390],[150,600,228,478]])M.ink([p(a,b),p((a+c)/2+8,(b+d)/2),p(c,d)],3,'#4a0616',.8);
      M.ink([p(112,440),p(164,330),p(252,226),p(262,330),p(290,380),p(262,480),p(252,600)],9,M.INK,1,()=>1);M.ink([p(112,440),p(164,330),p(252,226),p(262,330),p(290,380),p(262,480),p(252,600)],5,z,1,()=>1)}}};
  F.cape=null;F.scarf=null;F.fell=null;F.schmuck=null;
  F.kleid=(M,f)=>{const{lin,ink,form}=M,p=(s,a,b)=>[334+s*a,b],sch=[[0,'#5c4a74'],[.4,'#2e2238'],[1,'#0e0814']];
    aSchulter(M,lin(120,510,540,640,sch),f.mann);
    // Brust: roter Brokat oder Korsett
    form([[270,520],[398,520],[420,660],[248,660]],lin(260,520,410,650,[[0,'#d8284a'],[.5,'#9a1030'],[1,'#4a0616']]));M.clip([[270,520],[398,520],[420,660],[248,660]],()=>{for(let y=0;y<5;y++)for(let i=0;i<6;i++){const a=262+i*30+(y&1?15:0),b=534+y*22;M.eck([[a,b-8],[a+6,b],[a,b+8],[a-6,b]],'rgba(255,150,150,.32)')}});
    for(const s of[-1,1]){
      // Schulterplatte mit Goldrand und Dorn
      const m=f.mann?16:0;form([p(s,96+m,512),p(s,160+m,520),p(s,226+m,552),p(s,262+m,610),p(s,180+m,600),p(s,110+m,560)],lin(...p(s,120,510),...p(s,240,620),sch));ink([p(s,96+m,512),p(s,160+m,520),p(s,226+m,552),p(s,262+m,612)],4);aRand(M,[p(s,104+m,556),p(s,178+m,594),p(s,262+m,612)],z,10);aStein(M,...p(s,186+m,556),10,'#e01838');
      // Revers
      form([p(s,54,492),p(s,112,520),p(s,96,580),p(s,60,650),p(s,28,650),p(s,52,570)],lin(...p(s,60,490),...p(s,70,650),[[0,'#7a1430'],[1,'#2a0612']]));aRand(M,[p(s,112,520),p(s,97,580),p(s,62,650)],z,8);ink([p(s,54,494),p(s,52,570),p(s,28,650)],3)}
    // Halsbinde aus Spitze
    if(f.mann){form([[276,480],[392,480],[388,516],[334,534],[280,516]],lin(280,480,390,530,[[0,'#ffffff'],[1,'#b8acc8']]));ink([[276,482],[280,516],[334,534],[388,516],[392,482]],3);
      for(const[y,b]of[[566,44],[600,54]]){form([[334-b*.6,y-44],[334+b*.6,y-44],[334+b,y],[334+b*.5,y+10],[334,y],[334-b*.5,y+10],[334-b,y]],lin(290,y-40,380,y,[[0,'#ffffff'],[1,'#c4b8d4']]));ink([[334-b,y],[334-b*.5,y+10],[334,y],[334+b*.5,y+10],[334+b,y]],2.6);for(const d of[-.3,.1,.4])ink([[334+b*d*.6,y-36],[334+b*d,y+2]],1.8,M.INK,.45)}}
    else{ink([[274,488],[304,508],[334,514],[364,508],[394,488]],15,'#14081a',1,()=>1);ink([[274,482],[304,501],[334,507],[364,501],[394,482]],2.6,z,1,()=>1);
      for(let i=0;i<7;i++){const a=276+i*19.4,b=546+Math.sin(i/6*Math.PI)*14;form([[a-11,b-6],[a+11,b-6],[a+8,b+10],[a,b+15],[a-8,b+10]],'#f0e8f4');ink([[a-11,b],[a-8,b+10],[a,b+15],[a+8,b+10],[a+11,b]],2.2)}
      for(const y of[580,598])ink([[306,y],[362,y+14]],3,z,1,()=>1),ink([[362,y],[306,y+14]],3,z,1,()=>1)}
    aStein(M,334,f.mann?532:522,f.mann?14:12,'#e01838')};
}
