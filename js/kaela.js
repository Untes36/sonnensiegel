'use strict';
// Kaela nach Davids Referenzbild: langes kupferfarbenes Haar im Wind, spitzer Pony, zwei abstehende Strähnen am Scheitel,
// türkise Augen. Ihre Rüstungen sind auf Figur geschnitten: Mieder mit Rüschen, Stehkragen, Pelz auf den Schultern,
// weite Stulpen und ein vorn offener Rock. Werkzeuge und Raster stehen in helden.js.

/* ---------- Farben ---------- */
// oben kräftiges Kupfer, in den Längen Goldorange, an den Spitzen helles Pfirsich
const KA_NACHT='#7a0418';// Haar in der Vampirgestalt: dunkelrot ohne den Orangeton
const kaHaar=c=>c===KA_NACHT?{o:heRamp('#5e0e28','#12020c','#e8607c'),m:heRamp('#7a1434','#1c0412','#f07890'),l:heRamp('#961a3a','#320616','#f48a9e'),s:heRamp('#bc3450','#4a0a1e','#ffb8c0')}:({o:heRamp(gbMix(c,'#cc4c14',.62),'#7a1c18','#ffc060'),m:heRamp(gbMix(c,'#dc6c1c',.35),'#8a2a18','#ffd078'),l:heRamp(gbMix(c,'#f0a030',.6),'#a03c14','#ffe8a0'),s:heRamp(gbMix(c,'#fcc468',.75),'#b0541c','#fff4d0')});
// Stoffe einer Rüstung: leib Mieder, bahn Mittelstreifen, arm Ärmel, ruesche, zier Kanten, rock Schöße, pelz Kragen
const kaStoff=(ar,cape)=>{
  const c=ar.c||'#8d86a0',kette=ar.t==='kette',leder=ar.t==='leder',platte=ar.t==='platte',z=ar.trim||(leder?'#c8a050':'#e0a92c');
  const leib=kette?'#8d86a2':c;
  return{leib:heRamp(leib),bahn:heRamp(gbMix(leib,heHell(leib)>.7?'#8a7a9a':'#f0e8f4',heHell(leib)<.25?.2:.34)),
    arm:heRamp(leder?'#d6ccd8':kette?'#9a93ae':platte?gbMix(c,'#1a1034',.1):gbMix(c,'#f0e8f4',.16)),
    ruesche:heRamp(heHell(leib)<.25?gbMix(z,'#ffffff',.3):'#efe6ee','#3a2a4a','#ffffff'),zier:heRamp(z,'#4a2010','#fffbe0'),
    rock:heRamp(cape||ar.cape||(ar.gold?'#e0a92c':'#2b49b8')),unter:heRamp('#e6deea','#3a2a5a','#ffffff'),
    pelz:heRamp(ar.mond?'#c4bce0':ar.blatt?'#5a6a34':ar.k==='nacht'?'#4a4664':'#8a4028','#1e0810','#e8a878')}};

/* ---------- Kampffigur ---------- */
const kaRuest={
  stoff:ar=>kaStoff(ar),
  // Rock: vorn offen, hinten lang und vom Wind getragen
  hinten(M,{w,q:wind,ph,kneel},ar,cape){const f=kaStoff(ar,cape),weh=i=>ph==null?0:Math.sin(ph-i*.8)*.75*Math.min(1,i/3),q=kneel&&!wind?[[12,21],[17.4,21.6],[22,26],[24.4+w,30.6],[18,31.4],[13,28]]:
    bwMix([[12,20.6],[17,21],[20.6,24.6],[25+w,30.4],[22.4+w,30],[21+w,31.6],[18+w,30.4],[14.6,31.4],[12.6,26]],[[13,20],[17.4,21],[23,22+w],[29.4,24-w],[27,26.4+w],[29,28.4],[21,29],[17,28.6],[14,26]],wind).map(([x,y],i)=>i>1&&i<8?[x+weh(i)*(1-wind),y+weh(i)*wind]:[x,y]);
    M.v(q.map(([x,y])=>[x-1.6+wind*.6,y]),f.unter,{h:.56,tx:(x,y)=>Math.sin((x-y*.4)*1.5)*.12});
    M.v(q,f.rock,{h:.58,tx:(x,y)=>Math.sin(y*1.4-x*.5)*.15*wind+Math.sin((x-y*.42)*1.35)*.17*(1-wind),wo:(x,y)=>x>13.4+(y-21)*.12});
    // Borte am Saum
    const z=f.zier;if(!kneel||wind>0){M.ln(...q[2],q[3][0],q[3][1]-.4,z[4]);M.ln(q[4][0],q[4][1],...q[5],z[3]);if(wind<.5)M.ln(q[5][0],q[5][1]-.6,q[6][0],q[6][1]-.4,z[2])}},
  leib(M,{w,kneel,q:wind},ar,cape){const f=kaStoff(ar,cape),{leib:r,bahn:b,ruesche:u,zier:z}=f,plate=ar.t==='platte';
    // kurze Schöße über der Hüfte, vorn offen
    M.v([[13.4,21.4],[17,21.4],[19.6+wind*1.4,26.6],[17.6,26],[16,28],[14.6,25.6]],f.rock,{rand:1,h:.62,tx:(x,y)=>Math.sin((x-y*.3)*1.6)*.12});
    M.v([[8.8,21.4],[10.8,22.4],[9,24],[7,25.4],[6.4,24],[7.4,22.6]],f.rock,{rand:1,h:.7});
    M.p(16,27,z[4]);M.p(17,26,z[4],2,1);M.p(7,25,z[4]);
    // Mieder mit schmaler Taille und spitzem Abschluss
    const tx=ar.t==='schuppe'?HE_SCHUPPE:ar.t==='kette'?(x,y)=>x>13?HE_KETTE(x,y)*.7:0:ar.t==='leder'?(x,y)=>(x*3+y*5)%7===0?-.08:0:null;
    M.v([[9.2,13.4],[16.2,13.4],[17,16.6],[15.4,19.8],[16.8,22.4],[13.6,23],[11.2,25],[9.2,22.8],[9.8,19.8],[8.2,16.8]],r,{h:.58,glatt:plate,vx:.3,tx});
    M.k(10.2,16.9,2.1,1.9,r,{h:.64});M.k(14.2,17,2.5,2.1,r,{h:.58,tx});M.p(9,16,r[6]);M.p(13,16,r[plate?6:5],plate?2:1,1);
    // Mittelstreifen, Rüschen und Schwünge
    M.v([[11,13.6],[12.8,13.6],[12.6,19],[11.8,24.4],[10.8,22.4],[11,18]],b,{h:.64});
    for(let y=14;y<23;y++){M.p(y&1?14:13,y,u[y&1?3:6]);if(y>18)M.p(10,y,u[y&1?4:6])}
    if(plate||ar.t==='schuppe'){M.ln(9,20,10,20,z[4]);M.ln(13,20,15,20,z[3]);M.ln(9,23,11,24.6,z[5]);M.ln(12,24,16,22.6,z[3])}
    else{M.ln(9,23,11,24.6,u[5]);M.ln(12,24,16,22.6,u[3])}
    if(ar.t==='leder')for(let y=15;y<22;y+=2)M.p(11,y,r[1],2,1);
    if(ar.studs)for(const[x,y]of[[9,18],[15,18],[15,15],[9,21],[15,21]])M.p(x,y,'#f0f0f8');
    if(ar.gold){M.k(11.6,17,1.8,1.8,z,{rand:1,h:.64});M.p(11,16,'#ffffff');M.p(9,14,z[5]);M.p(15,14,z[4])}},
  // Stehkragen und Pelz am Hals
  kragen(M,c,ar){const f=kaStoff(ar);M.v([[9.6,11.8],[14.4,11.4],[14.6,14.4],[10,14.8]],f.bahn,{rand:1,h:.62});M.p(12,12,f.zier[4],1,2);M.ln(10,12,14,12,f.ruesche[6]);
    kaPelz(M,f.pelz,[[9.4,14.4,7,14.2],[9.6,13.8,7.4,12.4]],.62)},
  schulter(M,c,ar){const f=kaStoff(ar),plate=ar.t==='platte';
    if(plate||ar.t==='schuppe'){M.k(13,16,2.9,2.4,f.leib,{rand:1,h:.64,tx:plate?null:HE_SCHUPPE});M.ln(11,18,15,17.6,f.zier[4]);M.p(12,15,'#ffffff')}else M.k(12.8,16,2.4,2.2,f.arm,{rand:1,h:.62});
    if(ar.k)return kaPelz(M,f.pelz,[[15,13.4,17.4,11.6],[15,14,18.2,13.4]],.56);
    M.k(14.2,13.8,2.6,1.5,f.pelz,{rand:1,h:.52});kaPelz(M,f.pelz,[[12.6,13.8,10.6,15.6],[13.6,14,12.6,16.4],[14.6,14,15,16.4],[15.6,14,17.6,15.8],[15.8,13.4,18.4,13.4],[15,12.8,17.4,11.4]],.58)},
  // weite, spitz auslaufende Stulpe am Unterarm
  stulpe(M,c,ar,[ax,ay],[hx,hy]){const f=kaStoff(ar),d=Math.hypot(hx-ax,hy-ay)||1,ux=(hx-ax)/d,uy=(hy-ay)/d,s=ux<0?-1:1,nx=-uy*s,ny=ux*s,an=[ax+(hx-ax)*.15,ay+(hy-ay)*.15],e=[hx-ux*1.4,hy-uy*1.4];
    // (nx, ny) zeigt nach unten: dorthin hängt die Spitze
    const p=(q,a,b)=>[q[0]+nx*a+ux*b,q[1]+ny*a+uy*b],oben=p(e,-2.2,0),mitte=p(e,1.8,.4),spitze=p(e,5.4,-1.8);
    M.v([p(an,-1.3,0),oben,mitte,spitze,p(an,1.6,0)],f.ruesche,{rand:1,h:.66,vy:.34});
    M.ln(...oben,...mitte,f.zier[4]);M.ln(...mitte,...spitze,f.zier[3])}
};
function kaPelz(M,q,l,h,w=1){for(const[a,b,x,y]of l)M.s([[a,b,1.1*w],[(a+x)/2,(b+y)/2-.2,.9*w],[x,y,.5]],q,{rand:1,h:h+(x<a?.06:-.04)})}

HELD.haar.kaela={fem:1,ruest:kaRuest,
  hinten(M,{o,w,z}){const h=kaHaar(o.hair),v=w*.7;
    // der Wind trägt die Längen nach hinten
    M.s([[14,4,4],[18,8,4.2],[21.4+z*.6,13+v,3.8],[25+z*1.4,17.4+v-z*.8,2.2],[28.6+z*1.6,19+v*1.6-z*1.2,.5]],h.m,{h:.42,bis:h.l,glanz:[.45,.16,.14]});
    M.s([[14,8,3],[17,13,3.2],[19.4+z*.7,18+v-z*.4,2.6],[23+z*1.6,22.4+v-z*1.4,.5]],h.o,{h:.36,rand:1,bis:h.m,glanz:[.5,.14,.14]});
    M.s([[16,3,2.4],[20.4,6,2.4],[24.6+z*.6,9.6+v,1.9],[29.4+z,11+v*1.5-z*.4,.5]],h.o,{h:.5,rand:1,bis:h.s,glanz:[.4,.2,.14]});
    M.s([[17,8,1.8],[21.6,12+v,1.8],[26+z,14.4+v,1.2],[30+z*1.3,14.4+v*1.6-z*.6,.5]],h.m,{h:.54,rand:1,bis:h.s,glanz:[.45,.18,.12]});
    M.s([[16,12,1.4],[18.4,17,1.5],[19.4+z,21.4+v-z*.6,1],[22.4+z*1.4,25+v-z,.5]],h.m,{h:.5,rand:1,bis:h.s})},
  vorn(M,{o,w,A}){const h=kaHaar(o.hair),v=w*.5;
    // ruhige Grundform: breite, weiche Bahnen ohne dunkle Trennlinien
    const B=(pt,k,g)=>M.s(pt,h.o,{h:k,bis:h.l,glanz:g?[.36,g,.2]:null}),H=(pt,c)=>{for(let i=1;i<pt.length;i++)M.ln(...pt[i-1],...pt[i],c)};
    M.k(13,3.6,5.7,5.5,h.o,{h:.56});
    B([[13.4,2.4,1.8],[15.4,6,1.9],[15.4,10.4,1.4],[14.4+v*.4,14.6,.5]],.56,.1);
    B([[14.4,1.6,1.4],[17.2,5,1.5],[17.8+v*.5,9.4,.5]],.56,.1);
    B([[12.4,-.8,1.7],[16.4,.4,2.1],[19.2,4.4,1.7],[20.6+v,9.4,.5]],.6,.16);
    B([[13.2,1,1.4],[12.6,3.6,1.3],[11.6,6,.5]],.6,.12);
    B([[13,.6,1.4],[10.8,3,1.4],[9,5.2,.9],[8,8,.5]],.62,.14);
    B([[12.8,0,1.5],[9.4,1.8,1.6],[7.2,4.2,1],[6.4,6.4,.5]],.64,.16);
    B([[12.6,-1,1.5],[8.6,0,1.8],[5.6,3.2,1.3],[4.2,7,1],[4.4+v*.3,10.8,.5]],.64,.18);
    // wenige haarfeine Linien, die vom Scheitel mit den Strähnen laufen
    H([[11,1],[9,3],[8,5]],h.o[3]);H([[13,2],[12,4],[11,6]],h.o[3]);H([[9,0],[7,2],[6,4]],h.m[3]);
    H([[14,2],[16,5],[17,9]],h.o[3]);H([[16,1],[18,4],[19,7]],h.o[3]);H([[14,5],[14,7]],h.o[3]);H([[14,8],[14,10]],h.o[4]);H([[13,8],[13,9]],h.o[3]);
    H([[11,-1],[8,0],[6,2]],h.l[5]);H([[11,2],[10,4]],h.l[4]);H([[15,-1],[17,1],[19,4]],h.l[4]);H([[15,4],[16,8]],h.l[3]);
    // die zwei Strähnen am Scheitel: haarfein, ohne dunklen Rand (s=2)
    for(const[x,y,c]of[[12,-3,h.o[3]],[11,-4,h.o[3]],[11,-5,h.m[3]],[12,-6,h.m[4]],[13,-7,h.l[3]],[14,-7,h.l[4]],[13,-3,h.o[3]],[14,-4,h.m[3]],[15,-5,h.m[4]],[16,-5,h.l[4]]])A(x,y,1,1,c,2)}};

/* ---------- Karte ---------- */
HE_KARTE.kaela={l:17,pony:1,farbe:c=>kaHaar(c).m,
  mehr(M,o,art){const h=kaHaar(o.hair),w=o.fr?.5:0,cap=o.h&&['helm','kapuze','mitra'].includes(o.h.t);
    if(!cap){const x=art==='seite'?8:7;M.p(x,0,h.o[2]);M.p(x,-1,h.o[2]);M.p(x+1,-2,h.o[3],2,1);M.p(x+2,0,h.o[4]);M.p(x+3,-1,h.o[4])}
    // helle, wehende Spitzen
    if(art==='seite')M.s([[11,9,1.6],[13+w,13,1.5],[15+w*2,16,.6]],h.m,{rand:2,h:.54,bis:h.s,glanz:[.4,.18,.15]});
    else if(art==='rücken')for(const x of[-3.6,-1.2,1.2,3.6])M.s([[7.5+x*.9,5,1.2],[7.5+x*1.1,9,1.3],[7.5+x*1.2+w,14,1.2],[8+x*1.4+w,18.4,.5]],h.m,{rand:2,h:.54-x*.02,bis:h.s});
    else for(const d of[-1,1])M.s([[7.5+d*4.8,8,.6],[7.5+d*5.4,12,.6],[7.5+d*6.6+w,15.4,.5]],h.m,{h:d<0?.6:.5,bis:h.s})},
  kleid(M,o,art,teil){const ar=o.a||{t:'tunic',c:'#777777'},f=kaStoff(ar,ar.cape||o.cape),q=o.fr===1?1:o.fr===2?-1:0,{leib:r,ruesche:u,zier:z,pelz:p,rock:k,arm:a}=f,Z=(x,y,c)=>[...c].forEach((e,i)=>{const n={d:r[1],r:r[3],l:r[5],m:r[2],b:f.bahn[4],u:u[5],U:u[3],z:z[4],Z:z[2],k:k[3],K:k[1],h:k[5],p:p[3],P:p[1],q:p[5],a:a[3],A:a[2],i:a[5]}[e];if(n)M.p(x+i,y,n)});
    if(teil==='hinten'){ // Schöße hinter den Beinen
      if(art==='seite')M.v([[7,16],[11,16],[14+q*.5,22],[12,21.6],[10,23],[8,21]],k,{h:.56,tx:(x,y)=>Math.sin((x-y*.4)*1.6)*.15}),M.ln(10,22,13,21,z[3]);
      else if(art!=='rücken')M.v([[4,16],[12,16],[14,22],[12,21.4],[10.6,23],[5,23],[3.6,21.4],[2,22]],k,{h:.38,tx:(x,y)=>Math.sin((x-7.5)*1.5)*.12});
      return}
    if(art==='seite'){
      Z(5,11,'burrm');Z(5,12,'burrrm');Z(6,13,'urlrm');Z(6,14,'urrrm');Z(5,15,'burrm');Z(5,16,'burrrd');Z(5,17,'zzzZZ');
      Z(5,18,'kkhkkK');Z(6,19,'khkkkK');Z(7,20,'hkkkKK');Z(8,21,'zzzz');
      if(ar.gold)M.p(6,12,z[5],2,1);
      M.p(6+q,13,a[4],2,3);M.p(8+q,13,a[2],1,3);M.p(5+q*2,16,a[5],3,1);M.p(5+q*2,17,z[4],4,1);M.p(8+q*2,18,a[3]);
      Z(6,10,'pqppP');Z(7,11,'PpPp');return}
    if(art==='rücken'){
      Z(4,12,'mrrrrrrm');Z(4,13,'mrllrrrm');Z(5,14,'mrrrrm');Z(5,15,'mrrrrm');Z(4,16,'zzzzzzzz');
      Z(4,17,'khkkkhkK');Z(3,18,'khkkKkhkkK');Z(3,19,'khkkKkhkkK');Z(2,20,'kkhkkKkkhkkK');Z(2,21,'zkkzkKkzkkKz');Z(3,22,'zz.zZzz.zz');
      Z(3,10,'pqppPpqppP');Z(2,11,'PpPpqPpPpqpP');for(const x of[1,12])Z(x,17,'iaA');return}
    // von vorn; die vier Punkte des Siegels bleiben frei
    Z(4,12,'mrubburm');Z(4,13,'rlubbulm');Z(4,14,'rlu..ulm');Z(5,15,'ru..um');Z(5,16,'rubbum');Z(4,17,'zrubburZ');Z(4,18,'khzbbZkK');Z(3,19,'khk.zz.kkK');Z(2,20,'khkk....kkkK');Z(2,21,'zkz......zkZ');
    if(ar.t==='platte')for(const x of[1,11])Z(x,12,x<5?'lrrz':'zrrm');
    if(ar.gold){M.p(7,12,z[5],2,2);M.p(6,13,z[4]);M.p(9,13,z[4])}
    // Stulpen und Pelz
    const l=o.fr===1?-1:0,re=o.fr===2?-1:0;Z(1,16+l,'iaa');Z(0,17+l,'iaAz');Z(12,16+re,'iaA');Z(12,17+re,'zaaA');
    Z(3,11,'qpp....ppP');Z(2,12,'pPp......pPp');M.p(6,11,f.bahn[5],4,1)}};

/* ---------- Porträt ---------- */
HELD.gesicht.kaela={fem:1,auge:'fein',ey:28,schmal:.7,augfest:1,brauF:'#a84a1c',
  hinten(M,f,o){const h=kaHaar(o.hair);M.k(32,22,18.6,15.4,h.o,{h:.4});
    HE_LOCKE(M,h.m,[]);const L=(pt,q,g,k,b)=>M.s(pt,q,{rand:1,h:k,bis:b,glanz:g?[g[0],g[1],.12]:null});
    // nach links weht das Haar im Wind, rechts fällt es über die Schulter
    L([[18,18,5],[11,29,5.4],[6,40,5],[-3,47,3]],h.m,[.4,.2],.5,h.l);L([[18,24,5],[13,38,5.2],[8,50,4.6],[-2,58,2]],h.o,[.42,.18],.44,h.l);
    L([[46,18,5],[52,30,5],[52,43,4.6],[56,60,2.6]],h.o,[.36,.18],.44,h.m);L([[45,28,3],[48,42,3.4],[46.6,62,2]],h.o,0,.36,h.m);
    L([[20,30,3],[17.6,44,3.4],[15,62,2]],h.o,0,.4,h.l);L([[14,22,2.6],[6,31,2.8],[-2,34,1.4]],h.m,[.5,.2],.56,h.s);
    L([[12,33,1.8],[5,42,1.8],[1,52,.6]],h.m,[.45,.2],.58,h.s);L([[52,26,2],[55.6,38,2],[60,48,.7]],h.m,[.4,.2],.52,h.s);L([[50,38,1.8],[53,50,1.8],[59,58,.7]],h.m,[.4,.18],.52,h.s)},
  vorn(M,f,o){const h=kaHaar(o.hair),L=(pt,g,k,b,q=h.o)=>M.s(pt,q,{rand:2,h:k,bis:b||h.l,glanz:g?[g[0],g[1],.12]:null});
    // Seiten
    L([[37,8,3],[46,11.6,4],[50.4,21,3.2],[49.4,33,2.4],[51,46,.8]],[.34,.24],.5,h.m);L([[27,8,3],[19,11.6,4],[14,21,3.2],[14,33,2.4],[11,45,.8]],[.34,.32],.58);
    L([[38,9,2.4],[44.6,15,2.6],[47.6,25,2],[46.4,36,1.4],[44.6,43,.5]],[.4,.2],.5);L([[26,9,2.4],[20,15,2.6],[17,25,2],[17.6,36,1.4],[19.6,43,.5]],[.4,.28],.6);
    // spitzer Pony; die längste Strähne fällt zwischen die Augen
    L([[35,8,2.4],[42,13,2.8],[45,20,1.7],[45.6,26,.5]],[.42,.22],.52);L([[34.6,8,2.4],[39.4,13.6,2.7],[41.4,20,1.6],[40.6,25.4,.5]],[.42,.24],.54);
    L([[29,8,2.4],[22.6,13,2.8],[19.6,20,1.7],[18.6,26,.5]],[.42,.3],.6);L([[30,8,2.4],[26.4,14,2.7],[24,20.4,1.6],[22,25.8,.5]],[.42,.32],.6);
    L([[34,8,2.2],[36.8,14,2.5],[36.6,20.6,1.5],[34.8,26,.5]],[.42,.26],.55);L([[32,7.6,2.4],[31.4,14,2.8],[30.6,21.4,1.8],[29,30.6,.5]],[.42,.32],.58);
    for(const[a,b,c,d]of[[31,8,27,15],[34,9,38,16],[29,9,22,16],[36,9,43,15]])M.ln(a,b,c,d,h.o[2]);
    // zwei Strähnen am Scheitel
    M.s([[32,8,1.1],[30.4,4,1],[33.6,1,.8],[38.6,.4,.5]],h.o,{rand:1,h:.44});M.s([[33,8,1],[34,4.6,.8],[38,3,.6],[41.4,3.6,.5]],h.o,{rand:1,h:.6})},
  ruest(M,{o,ar,ob,P}){const f=kaStoff(ar,ar.cape||o.cape),{leib:r,bahn:b,ruesche:u,zier:z,pelz:p}=f,cx=32,plate=ar.t==='platte';
    // Ärmel, dann das Mieder mit Rundung
    const tx=ar.t==='kette'?(x,y)=>Math.abs(x-cx)>12?(y&1?((x+(y>>1))&1?-.14:.08):-.03):0:ar.t==='schuppe'?(x,y)=>{const e=(y-47)>>2,a=((x+(e&1)*3)%6+6)%6;return a===0?-.2:((y-47)&3)*-.05+.06}:ar.t==='leder'?(x,y)=>gbZ(x>>1,y>>1)>.8?-.08:0:()=>0;
    for(let x=8;x<=56;x++)for(let y=Math.ceil(ob(x)+.6);y<60;y++){const e=Math.abs(x-cx),arm=e>16.4+(y-50)*.1;P(x,y,heTon(arm?f.arm:r,.6-(x-cx)*.0085-(y-ob(x))*.02+(e>15.4&&!arm?-.16:0)+(arm?0:tx(x,y))+(y-ob(x)<1.4?.1:0)))}
    for(const e of[-1,1])M.k(cx+e*9.6,58.4,6.6,5,r,{h:e<0?.62:.54,tx,wo:(x,y)=>y>53});
    if(plate)for(const e of[-1,1]){M.p(cx+e*9.6-3,55,'#ffffff',3,1);M.p(cx+e*9.6-4,56,r[6])}
    // hoher Stehkragen mit Mittelbahn
    M.v([[25.4,42.6],[31,46],[33,46],[38.6,42.6],[39.4,51],[24.6,51]],r,{rand:1,h:.6,tx:(x)=>Math.abs(x-cx)>4?.05:0});
    M.v([[28.4,46],[35.6,46],[36,60.6],[28,60.6]],b,{h:.64,tx:x=>x===30||x===34?-.12:0});M.ln(25.6,43,31,46.4,u[6]);M.ln(33,46.4,38.4,43,u[5]);
    // Rüschen links und rechts der Bahn
    for(const e of[-1,1])for(let y=47;y<60;y++){const x=cx+e*(4.6+(y%4<2?.9:0)+(y-47)*.06);P(x,y,u[y%4===0?6:y%4===2?3:5]);P(x+e,y,u[y%4<2?4:2]);P(x+e*2,y,r[1])}
    // Schwünge auf dem Mieder
    for(const e of[-1,1])if(!plate||ar.gold){M.s([[cx+e*8,59,.5],[cx+e*9,55.4,.5],[cx+e*12,54.4,.5],[cx+e*13,56.6,.5],[cx+e*11.4,57.4,.5]],plate?z[4]:r[1])}else M.s([[cx+e*7.6,53,.7],[cx+e*13,55,.7],[cx+e*16.4,59,.6]],z,{h:.62});
    if(ar.t==='leder')for(let y=48;y<54;y+=2){M.ln(30,y,34,y+1,r[1])}
    if(ar.studs)for(const e of[-1,1])for(const[x,y]of[[9,53],[14,55],[19,57]])M.k(cx+e*x,y,1.1,1.1,heRamp('#c8ccd8'),{rand:1,h:.66});
    if(ar.gold&&!o.seal){M.k(32,56,3.4,3.4,z,{rand:1,h:.62});M.p(31,55,'#ffffff',2,1)}
    // Schulterstücke bei Platte und Schuppen
    if(plate||ar.t==='schuppe')for(const e of[-1,1]){M.k(cx+e*22,57,8.4,5,r,{rand:1,h:e<0?.64:.54,tx:plate?null:tx});M.s([[cx+e*14.4,59.6,.6],[cx+e*22,61,.7],[cx+e*30,58.6,.6]],z,{h:.62});if(plate)M.p(cx+e*22-4,54,'#ffffff',3,1)}
    if(ar.mond)for(const x of[11,50]){M.p(x,55,ar.mond,3,1);M.p(x-1,56,ar.mond,1,2);M.p(x,58,ar.mond,3,1)}
    // Pelz auf den Schultern
    if(ar.k)return;
    for(const e of[-1,1]){M.k(cx+e*18,48.8,6.4,2.4,p,{h:.4});
      for(const[a,c,x,y]of[[22,49.4,28,49],[21,50,26.4,53],[18,50,21.4,53.8],[14.6,49.6,16.4,53],[11.6,49,11.4,52],[20,48,25,45],[16,47.4,19,43.6],[12,47.6,13.4,44],[9.6,48,8.6,45.4]])M.s([[cx+e*a,c,1.9],[cx+e*(a+x)/2,(c+y)/2,1.5],[cx+e*x,y,.5]],p,{rand:1,h:(e<0?.6:.5)+(y<49?.05:-.04),glanz:[.3,.12,.2]});
      M.s([[cx+e*12,48,.5],[cx+e*16,47.4,.5],[cx+e*20,48.4,.5]],p[5])}
    if(ar.blatt)for(const e of[-1,1])for(const[x,y]of[[13,51],[19,51]])M.k(cx+e*x,y,2.6,1.6,heRamp('#6aa04a'),{rand:1,h:.62})}};
