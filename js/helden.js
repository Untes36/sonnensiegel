// Sunseal · Die Helden: Kael, Kaela, ihre Gefährten und Nox, fein gezeichnet (Kampffigur, Kartenfigur, Porträt)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gegnerbilder.js, vor orte.js).
// Alles selbst gezeichnet. Licht kommt von links oben. Die Maße sind dieselben wie bei den übrigen Figuren
// (Kampf 24x32, Karte 16x24, Porträt 64x60), damit Waffen, Rüstungsschmuck und Helme aus waffen.js und bund.js passen.

/* ---------- Pinsel ---------- */
// Schlüssel für Haare und Gesicht: Helden haben pid, Nebenfiguren (nebenfiguren.js) nf, im Dialog zusätzlich fid
const heId=o=>o.pid||o.fid||o.nf;
const heRa={};
// sieben Töne von dunkel nach hell; Haut bekommt warme, alles andere kühle Schatten
const heRamp=(b,n='#1a1034',l='#fff4d8')=>heRa[b+n+l]||(heRa[b+n+l]=[gbMix(b,n,.72),gbMix(b,n,.48),gbMix(b,n,.24),b,gbMix(b,l,.24),gbMix(b,l,.46),gbMix(b,l,.72)]);
const heHaut=b=>heRamp(b,'#6a2238','#fffaf0');
// dunkles Haar glänzt kühl und schwächer als helles
const heHell=b=>{const n=parseInt(b.slice(1),16);return((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)/255};
const heHaar=b=>heHell(b)<.2?heRamp(gbMix(b,'#5a5a98',.12),'#0c0616','#8a9ae0'):heHell(b)<.3?heRamp(b,'#1c0a18','#e8b880'):heRamp(b,'#3a1038','#fffbe8');
// dunkler Stoff der Nebenfiguren glänzt kühl statt grau
const heTuch=b=>heHell(b)<.24?heRamp(b,'#06030c',gbMix(b,'#9a90d8',.62)):heRamp(b);
const heTon=(ra,k)=>ra[Math.max(0,Math.min(6,Math.floor(k*7)))];
// Pinsel auf einem Raster: P setzt einen Punkt, hat(x,y) sagt, ob dort schon etwas ist
function hePinsel(P,hat){
  let ox=0,oy=0,frei=null;
  const setz=(x,y,c)=>{if(!frei||!frei(x,y))P(x+ox,y+oy,c)},da=(x,y)=>hat(x+ox,y+oy);
  const M={
    ruck(a,b){ox=a||0;oy=b||0},
    // Stellen, die nicht übermalt werden (das Gesicht unter den Haaren)
    schutz(f){frei=f||null},
    p(x,y,c,w=1,h=1){for(let j=0;j<h;j++)for(let i=0;i<w;i++)setz(Math.round(x)+i,Math.round(y)+j,c)},
    ln(x0,y0,x1,y1,c,t=1){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)M.p(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,t,t)},
    // Kugel; ra = Verlauf oder eine Farbe, o: tx Oberfläche, rand dunkler Rand über schon Gemaltem, h Grundhelligkeit
    k(cx,cy,rx,ry,ra,o={}){const eins=typeof ra==='string';
      for(let y=Math.floor(cy-ry-1);y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx-1);x<=cx+rx+1;x++){const a=(x-cx)/rx,b=(y-cy)/ry,d=a*a+b*b;if(o.wo&&!o.wo(x,y))continue;
        if(d>1){if(o.rand&&!eins&&da(x,y)){const e=(x-cx)/(rx+1),f=(y-cy)/(ry+1);if(e*e+f*f<=1)setz(x,y,ra[o.rand])}continue}
        setz(x,y,eins?ra:heTon(ra,(o.h||.5)-a*.22-b*.34+(o.tx?o.tx(x,y):0)))}},
    // Strähne oder Glied: weiche Kurve durch Punkte [x, y, halbe Breite]; o.glanz = [Stelle 0..1, Stärke], o.bis = Verlauf an der Spitze
    s(pt,ra,o={}){const eins=typeof ra==='string',Q=[],n=pt.length;
      for(let i=0;i<n-1;i++){const a=pt[Math.max(0,i-1)],b=pt[i],c=pt[i+1],d=pt[Math.min(n-1,i+2)],m=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*1.6));
        for(let j=0;j<m+(i===n-2?1:0);j++){const t=j/m,q=v=>.5*(2*b[v]+(c[v]-a[v])*t+(2*a[v]-5*b[v]+4*c[v]-d[v])*t*t+(3*b[v]-a[v]-3*c[v]+d[v])*t*t*t);Q.push([q(0),q(1),Math.max(.5,b[2]+(c[2]-b[2])*t),(i+t)/(n-1)])}}
      let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of Q)q[4]=1/(q[2]*q[2]);
      for(const[x,y,r]of Q){x0=Math.min(x0,x-r);y0=Math.min(y0,y-r);x1=Math.max(x1,x+r);y1=Math.max(y1,y+r)}
      for(let y=Math.floor(y0)-1;y<=y1+1;y++)for(let x=Math.floor(x0)-1;x<=x1+1;x++){if(o.wo&&!o.wo(x,y))continue;let be=null,bd=1e9;
        for(let i=0;i<Q.length;i++){const q=Q[i],a=x-q[0],b=y-q[1],e=(a*a+b*b)*q[4];if(e<bd){bd=e;be=q}}
        bd=Math.sqrt(bd);
        if(bd>1.02){if(o.rand&&!eins&&da(x,y)&&bd*be[2]<=be[2]+.85)setz(x,y,ra[o.rand]);continue}
        if(eins){setz(x,y,ra);continue}
        const a=(x-be[0])/be[2],b=(y-be[1])/be[2],g=o.glanz;
        const k=(o.h||.52)-a*.27-b*.24-be[3]*(o.ab||0)+(g?g[1]*Math.exp(-(((be[3]-g[0])/(g[2]||.12))**2)):0)+(o.tx?o.tx(x,y):0);
        setz(x,y,o.bis?gbMix(heTon(ra,k),heTon(o.bis,k),Math.round(Math.min(1,be[3]*1.25)*6)/6):heTon(ra,k))}},
    // Vieleck mit heller Kante links oben und dunkler rechts unten
    v(pt,ra,o={}){const xs=pt.map(e=>e[0]),ys=pt.map(e=>e[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),eins=typeof ra==='string',li=[];
      const drin=(x,y)=>{let c=false;for(let i=0,j=pt.length-1;i<pt.length;j=i++){const[a,b]=pt[i],[e,f]=pt[j];if((b>y)!==(f>y)&&x<(e-a)*(y-b)/(f-b)+a)c=!c}return c};
      for(let y=Math.floor(y0)-1;y<=y1+1;y++)for(let x=Math.floor(x0)-1;x<=x1+1;x++){if(o.wo&&!o.wo(x,y))continue;const u=x+.01,v=y+.01;
        if(!drin(u,v)){if(o.rand&&!eins&&da(x,y)&&(drin(u+1,v)||drin(u-1,v)||drin(u,v+1)||drin(u,v-1)))li.push([x,y,ra[o.rand]]);continue}
        if(eins){li.push([x,y,ra]);continue}
        let k=(o.h||.6)-(y-y0)/(y1-y0+1)*(o.vy==null?.24:o.vy)-(x-x0)/(x1-x0+1)*(o.vx==null?.22:o.vx)+(o.tx?o.tx(x,y):0);
        if(!o.glatt){if(!drin(u,v-1)||!drin(u-1,v))k+=.15;else if(!drin(u,v+1)||!drin(u+1,v))k-=.17}
        li.push([x,y,heTon(ra,k)])}
      for(const e of li)setz(...e)}
  };
  return M;
}
// Raster für eine Figur; leeren() schiebt das Gemalte als Streifen in die Liste, die fig() zeichnet
function heBlatt(L,ux=0,uy=0){
  const D=gfRaster(100,92),M=hePinsel((x,y,c)=>D.P(x+38,y+42,c),(x,y)=>{const r=D.G[Math.round(y)+42];return!!(r&&r[Math.round(x)+38])});
  M.ruck(ux,uy);
  M.leeren=()=>{D.out(L,-38,-42);D.leer()};
  return M;
}
// Oberflächen
const HE_KETTE=(x,y)=>(y&1)?((x+(y>>1))&1?-.2:.08):-.05,
  HE_SCHUPPE=(x,y)=>{const a=(x+((y>>1)&1))&1;return y&1?-.22:a?.12:0},
  HE_FALTE=(x,y)=>Math.sin(x*1.25+y*.12)*.13;

/* ---------- Haare der Kampffiguren ----------
   Kopf im Halbprofil nach links: Gesicht x 5..14, y 3..13. hinten = hinter dem Körper, vorn = über dem Gesicht.
   c: h Verlauf der Haare, w Wippen, z Zug nach hinten bei Lauf und Hieb, m männliches Ohr */
HELD.haar={
  kael:{
    hinten(M,c){},
    vorn(M,{h,w,z,o}){const fl=o.bw;
      M.k(13.6,4.6,5,5,h,{h:.36});
      M.s([[14.4,5,1.5],[15.2,7.4,1],[14.8,9,.5]],h,{rand:1,h:.44});
      // nach hinten gekämmte Strähnen, von unten nach oben; die Spitzen legen sich in den Nacken
      for(const[a,b,mx,my,x,y,g]of[[12.6,5,16,6.6,17,10.4,.1],[11.6,4.2,16.4,4.4,18.4,8.6,.2],[9.8,3.6,15.2,1.6,18.8,5.8,.26],[8,3.4,13,-.6,18.4,3.4,.3],[6.4,3.6,9.4,-.8,15.4,-.4,.32]])
        M.s([[a,b,1.2],[mx,my,2],[x+(fl?w*.6+Math.max(0,z)*1.7:y>9?w*.4:0),y-(fl?Math.max(0,z)*(y>4?1:.1)-w*.4:0),.7]],h,{rand:2,h:.56,glanz:[.45,g,.18]});
      // eine lose Strähne in der Stirn
      M.s([[7.6,2.4,.8],[5.4,3.4,.7],[4.4,5.4,.6],[5,7,.5]],h,{h:.62});
    }},
  kaela:{fem:1,
    hinten(M,{h,w,z}){
      M.s([[14,3,4],[17+z*.3,9,4],[18+z*.8+w*.5,15,3.6],[18+z*1.6+w,21-z*.3,2.4],[16.6+z*2.2+w,25-z*.6,.6]],h,{h:.4,glanz:[.45,.18,.14]});
      M.s([[17,6,2],[20+z*.4,12,2],[20.6+z+w,18,1.6],[21+z*2+w,23-z*.5,.5]],h,{h:.44,rand:1,glanz:[.4,.2,.14]});
      M.s([[13,8,1.6],[14.6+z*.3,14,1.6],[14.4+z+w*.5,20,.6]],h,{h:.46,rand:1});
    },
    vorn(M,{h,w}){
      M.k(13,3.8,5.6,5.4,h,{h:.46});
      M.s([[12,2.6,1.8],[15,5,2],[15.4,10,1.5],[15+w*.5,14.6,.5]],h,{rand:1,glanz:[.4,.24,.15]});
      M.s([[11.6,-1,1.6],[15.6,0,2],[18.4,4,1.6],[18.6+w*.5,9,.5]],h,{rand:1,glanz:[.35,.3,.18]});
      M.s([[12.4,-.4,1.5],[8.6,.6,1.9],[6,4,1.4],[5+w*.3,8.4,.5]],h,{rand:1,glanz:[.45,.34,.16]});
      M.s([[12.2,.8,1.2],[10.4,3,1.4],[9,5.4,.5]],h,{rand:1,h:.56});
      M.p(16,5,'#e8483c',2,1);M.p(16,6,'#a82424',2,1);M.p(16,5,'#ffd070');
    }},
  lyra:{fem:1,
    hinten(M,{h,w,z}){
      M.k(15.6,7,4,6,h,{h:.38});
      for(let i=0;i<5;i++){const x=17.4+w*(i>1?1:.5)+z*i*.5,y=12.4+i*2.3-z*i*.15;M.k(x+(i&1?.7:-.3),y,1.9-i*.12,1.6,h,{rand:1,h:.52})}
      const x=18+w+z*2.4,y=23.6-z*.8;M.p(x-1,y-.6,'#6ac47e',3,1);M.p(x-1,y+.4,'#3a7a4c',3,1);M.s([[x,y+1.4,1.2],[x+.6,y+4,.5]],h);
    },
    vorn(M,{h,w}){
      M.k(12.8,3.8,5.6,5.4,h,{h:.46});
      M.s([[13,3,1.8],[15.4,6,1.8],[15.2,10,1.2],[14.6,13.4,.5]],h,{rand:1,glanz:[.4,.2,.15]});
      M.s([[11,-1,1.5],[15.4,-.2,2],[18,4,1.8],[17.8,9.4,.8]],h,{rand:1,glanz:[.35,.32,.18]});
      M.s([[11.4,-.6,1.3],[8.2,.6,1.8],[6,3.6,1.3],[5.2,7.6,.6]],h,{rand:1,glanz:[.45,.34,.16]});
      M.s([[11.4,.4,1.2],[10.4,2.8,1.3],[8.6,5,.5]],h,{rand:1,h:.56});
      M.p(15,2,'#ffffff',3,1);M.p(16,1,'#ffffff',1,3);M.p(16,2,'#ffd050');
    }},
  brann:{
    hinten(M,c){},
    vorn(M,{h,w}){
      M.k(13,4,5.4,5.4,h,{h:.4});
      for(const[a,b,x,y]of[[16,8,20.4,11.4],[17,5.6,21.6,7],[16.6,3,21,1.6],[14.6,1,18.2,-3],[12,.4,13.6,-4.6],[9.6,1,9,-3.4],[7.8,2.6,4.6,-.6]])M.s([[a,b,2.1],[(a+x)/2+.3,(b+y)/2,1.5],[x+(x>17?w*.4:0),y,.5]],h,{rand:1,h:.55});
      M.s([[8.4,2.6,1.5],[7,4.2,1],[6.4,6,.5]],h,{rand:1,h:.58});M.s([[11,2,1.6],[10.4,4,1],[9.6,5.6,.5]],h,{rand:1,h:.54});
      M.s([[14,6,1.5],[14.6,9,1.3],[13.6,12,.8]],h,{rand:1,h:.44});
    }},
  cassian:{
    hinten(M,c){},
    // kurzer Soldatenschnitt: Ohr und Kiefer frei, oben zur Seite gekämmt wie im Porträt
    vorn(M,{h}){
      M.k(13.8,3.6,4.7,4.3,h,{h:.36,wo:(x,y)=>y<6||x>15});
      M.s([[16.8,5,1.5],[17,8,1.2],[16.2,10.4,.5]],h,{h:.38});M.s([[13,4.6,.9],[13.2,7.6,.5]],h,{h:.42});
      for(const[a,b,mx,my,x,y,g]of[[12.4,4.2,15.6,3.2,18.4,6,.12],[10.6,3.4,14.8,.6,18.4,3.2,.22],[8.8,2.6,12.4,-1.6,17,.4,.3]])M.s([[a,b,1.1],[mx,my,1.8],[x,y,.6]],h,{rand:2,h:.55,glanz:[.4,g,.18]});
      M.s([[10.4,-.2,1.3],[7.4,.4,1.5],[5.6,2.4,.9],[5.4,4.2,.5]],h,{rand:1,h:.6,glanz:[.4,.26,.2]});M.s([[10.6,1.4,1.1],[8.4,2.4,1],[7.8,4,.5]],h,{rand:2,h:.56});
    }},
  ivette:{fem:1,
    hinten(M,{h,w,z}){
      M.s([[14.6,3,4.4],[16.6+z*.3,8,4.2],[16.6+z*.6+w*.5,13,3.6],[15.6+z+w*.5,16.6,2]],h,{h:.4,glanz:[.4,.24,.14]});
    },
    vorn(M,{h,w}){
      M.k(12.8,3.8,5.7,5.4,h,{h:.46,tx:(x,y)=>y>0&&y<2.5&&x<15?.16:0});
      M.s([[13.8,3,2],[15.6,7,2],[15.4+w*.4,11.6,1.8],[14.4+w*.4,15,.8]],h,{rand:1,glanz:[.35,.26,.14]});
      for(const x of[6,8.2,10.4,12.4])M.s([[x+1.4,.6,1.2],[x+.2,3,1.2],[x-.2,5.4,.7]],h,{h:.52,glanz:[.5,.2,.15]});
      M.ln(6.4,1,9,-.6,'#ffffff');M.ln(9,-.6,14,-.6,'#f4f1e6');M.ln(14,-.6,17,1.6,'#c8c2b0');M.ln(17,2,18,5,'#a8a294');
      M.p(16,3,'#7ab0ff',2,2);M.p(16,3,'#e0f0ff');
    }},
  morla:{fem:1,
    hinten(M,{h,w,z}){
      for(const[a,b]of[[13.6,0],[16,1],[18,2]])M.s([[a,5,2.6],[a+1.6+z*.3,10+b*.3,2.4],[a+.2+z*.8+w,15+b*.5,2.2],[a+2+z*1.4+w,20+b*.4-z*.3,1.6],[a+1+z*2+w,24+b*.3-z*.6,.5]],h,{rand:1,h:.44,glanz:[.4,.2,.12]});
    },
    vorn(M,{h,w}){
      M.k(12.8,4,5.5,5.2,h,{h:.44});
      M.s([[13,3,1.7],[15.4,7,1.8],[14.8+w*.4,11.6,1.4],[15.6+w*.6,15.6,.5]],h,{rand:1,glanz:[.4,.24,.14]});
      M.s([[11.4,1,1.5],[8,2.4,1.6],[5.6,5.4,1],[5.4,8.8,.5]],h,{rand:1,glanz:[.4,.28,.16]});
      M.s([[11.4,2,1.2],[10,4,1],[8.8,5.6,.5]],h,{rand:1,h:.54});
    }},
  sigrun:{fem:1,
    hinten(M,{h,w,z}){
      M.k(15.4,6.4,4,5.6,h,{h:.4});
      for(let i=0;i<5;i++){const x=17.6+w*(i>1?1:.5)+z*i*.6,y=10+i*2.6-z*i*.2;M.k(x+(i&1?.7:-.4),y,2.3-i*.18,1.8,h,{rand:1,h:.52})}
      const x=18+w+z*2.6,y=22-z*.9;M.p(x-1.4,y,'#9a5a30',3,2);M.p(x-1.4,y,'#e0a050',2,1);M.s([[x,y+2.4,1.2],[x+.8,y+5,.5]],h);
    },
    vorn(M,{h,w}){
      M.k(13,3.8,5.5,5.3,h,{h:.46});
      M.s([[14,5,1.6],[15.4,8,1.4],[15,11,.6]],h,{rand:1,h:.44});
      M.s([[8,.4,1.4],[12,-1.4,1.9],[16.4,.6,2],[18.6,5,1]],h,{rand:1,glanz:[.4,.26,.18]});
      M.s([[7.4,2.2,1.2],[11,1.4,1.6],[15,3,1.7],[17.6,7,.8]],h,{rand:1,glanz:[.4,.22,.18]});
      M.s([[8.8,.6,1.3],[6.4,2.6,1.1],[5.4,5.4,.5]],h,{rand:1,h:.58});
      // schmaler Zopf an der Schläfe
      for(let i=0;i<4;i++)M.k(13+(i&1?.4:0),6.4+i*1.9,1,.9,h,{rand:1,h:.56});M.p(13,13.4,'#c08040');
    }},
  serana:{fem:1,
    hinten(M,{h,w,z}){
      M.s([[14.4,3,4],[17+z*.3,8,3.8],[17.4+z*.7+w*.5,12.6,3],[19.4+z*1.2+w*.6,16.4-z*.2,.7]],h,{h:.4,glanz:[.4,.22,.14]});
      M.s([[14,9,1.8],[15+z*.4,13,1.6],[14+z+w*.5,17,.5]],h,{h:.44,rand:1});
    },
    vorn(M,{h,w}){
      M.k(13,3.8,5.6,5.4,h,{h:.46});
      M.s([[13.4,3,1.8],[15.6,7,1.8],[15.2+w*.4,11,1.3],[16.8+w*.6,14,.5]],h,{rand:1,glanz:[.4,.24,.15]});
      M.s([[10,-1,1.4],[14.6,-.8,2],[18,3,1.8],[18.6+w*.4,8.6,.8]],h,{rand:1,glanz:[.35,.32,.18]});
      M.s([[10.4,-.8,1.3],[12,2,1.6],[11.8,4.6,1],[10.4,6.2,.5]],h,{rand:1,h:.54});
      M.s([[10.2,-.8,1.4],[7.4,1,1.7],[5.4,4.4,1.2],[5.6,9,.5]],h,{rand:1,glanz:[.4,.34,.17]});
      M.p(14,11,'#ffe07a');M.p(14,12,'#e0a92c');
    }},
  tarek:{
    hinten(M,{h,w,z}){
      M.s([[16.6,4,1.8],[19.4+z*.4,8,2],[20+z+w*.6,14,1.8],[19+z*2+w,19-z*.4,1.2],[19.6+z*2.8+w,23-z*.9,.5]],h,{h:.48,glanz:[.45,.2,.13]});
      M.s([[17.6,6,1.2],[21.4+z*.5+w*.4,11,1.1],[22+z*1.4+w,17-z*.3,.5]],h,{rand:1,h:.5});
      M.p(17,4,'#6a4630',2,3);M.p(17,4,'#a07850');
    },
    vorn(M,{h,w}){
      M.k(13.2,4,5.3,5.3,h,{h:.42});
      M.s([[14,6,1.4],[15,9,1.2],[14.6,11.4,.5]],h,{rand:1,h:.42});
      M.s([[8,1.4,1.4],[11.6,-1.2,1.9],[16,.2,1.9],[18,3.6,1]],h,{rand:1,glanz:[.42,.24,.18]});
      M.s([[8,3,1.2],[12,1.6,1.6],[15.6,3.2,1.5],[18,5,.7]],h,{rand:1,glanz:[.42,.2,.18]});
      M.s([[9.4,.6,1.3],[6.6,2.6,1.4],[5,6,1],[5.6,10,.5]],h,{rand:1,glanz:[.4,.26,.2]});
      M.s([[14.4,5.4,.9],[13.4,8.6,.8],[13.8,12,.5]],h,{rand:1,h:.56});
    }}
};

/* ---------- Kampffigur ---------- */
function heGesicht(M,o,pose,es){
  const s=heHaut(o.skin),HA=HELD.haar[heId(o)],fem=HA.fem,K=HA.ruest?'#4a1c1c':'#24121e',hd=heRamp(o.hair)[1],br=o.pid==='brann';
  // Schädel mit Stupsnase, Kinn leicht vorgezogen
  const Z=[[3,6,15],[4,5,15],[5,5,15],[6,5,15],[7,5,15],[8,5,15],[9,4,15],[10,5,14],[11,5,13],[12,fem?6:5,12],[13,fem?8:7,fem?10:11]];
  for(const[y,a,b]of Z)for(let x=a;x<=b;x++){let k=.56-(x-9)*.035-(y>10?(y-10)*.06:0);if(x===a)k+=.08;if(y===5)k-=.12;if(y<5)k-=.16;M.p(x,y,heTon(s,k))}
  M.p(12,11,s[2]);M.p(11,12,s[2]);
  if(!fem){M.p(14,8,s[2],2,3);M.p(14,8,s[4]);M.p(15,9,s[1])}
  // Nase und Wange
  M.p(6,10,s[2]);M.p(5,9,s[5]);if(fem){M.p(10,10,'#f0a09a',2,1)}
  // Augen: vorderes schmal, hinteres breit
  const zu=es==='blink'||es==='closed';
  if(zu){M.p(6,8,K);M.p(9,8,K,3,1);M.p(8,7,s[2])}
  else if(es==='hurt'){M.p(6,7,K);M.p(9,8,K,2,1);M.p(11,7,K);M.p(10,7,s[2])}
  else if(es==='happy'){M.p(6,7,K);M.p(9,8,K);M.p(10,7,K);M.p(11,8,K)}
  else{const f=es==='focus';
    if(fem&&o.fein&&!br){ // feine Kampffigur: Lid in Haarfarbe statt eines dunklen Balkens, nur der Augenwinkel bleibt dunkel
      const li=gbMix(o.skin,gbMix(o.hair,K,.5),.55);M.p(6,6,li);M.p(9,6,li,2,1);M.p(11,7,gbMix(o.skin,K,.75))}
    else{M.p(6,6,K);M.p(9,6,K,2,1);M.p(11,fem?6:7,K);if(fem&&!HA.ruest)M.p(12,5,K)}
    if(!f){M.p(6,7,'IRI');M.p(6,8,'EYE');M.p(9,7,'HL');M.p(10,7,'IRI');M.p(9,8,HA.ruest?'#9ae8ee':'IRI');M.p(10,8,'EYE')}
    else{M.p(6,7,'IRI');M.p(9,7,K,2,1);M.p(9,8,'IRI');M.p(10,8,'EYE')}
    if(!f&&!br)M.p(11,8,'#f4ece8')}
  // Brauen
  if(br){M.p(5,5,hd,2,1);M.p(8,5,hd,4,1);M.p(8,6,hd,2,1);M.p(11,4,hd)}
  else if(!fem){M.p(6,es==='focus'?5:4,hd);M.p(9,es==='focus'?5:4,hd,3,1)}
  // Mund
  const schrei=pose==='strike'||pose==='hurt',mu=gbMix(o.skin,'#5a1828',.6);
  if(schrei){M.p(6,11,'#5a1420',2,2);M.p(6,11,'#fff4ec',2,1)}
  else if(pose==='victory'){M.p(6,11,mu,3,1);M.p(7,12,mu)}
  else if(pose==='cast')M.p(6,11,'#6a2030',1,2);
  else{M.p(6,11,fem?'#c05a60':mu,2,1);if(o.pid==='serana'||o.pid==='morla')M.p(8,10,mu)}
  // Besonderheiten
  if(HA.alt){M.p(12,9,s[2]);M.p(9,9,s[2],2,1);if(HA.alt>1){M.p(8,4,s[2],3,1);M.p(8,11,s[2])}}
  if(HA.bart)HA.bart(M,{schrei,o});
  if(br){const b=heRamp(o.beard);
    M.s([[13.6,7.6,1.1],[13,10.4,1.8],[10.4,13,2],[7,13.4,1.6]],b,{h:.5,tx:(x,y)=>(x*2+y)%3===0?-.14:0});M.p(5,10,b[3],4,1);M.p(4,11,b[4]);M.p(8,11,b[2]);
    if(!schrei)M.p(6,11,'#4a1a1a',2,1);else M.p(6,11,'#5a1420',2,1);M.p(8,3,gbMix(o.skin,'#8a2a2a',.45),1,2);M.p(9,9,gbMix(o.skin,'#8a2a2a',.4),1,2)}
  if(o.pid==='sigrun'){M.p(5,9,gbMix(o.skin,'#8a2a2a',.4));M.p(6,10,gbMix(o.skin,'#8a2a2a',.4))}
  if(o.pid==='tarek'){M.p(10,9,gbMix(o.skin,'#8a2a2a',.4));M.p(10,10,gbMix(o.skin,'#8a2a2a',.4));M.p(8,12,s[2],3,1)}
  if(o.pid==='lyra'){M.p(9,10,gbMix(o.skin,'#a04a20',.35));M.p(7,9,gbMix(o.skin,'#a04a20',.3))}
}
// Kopfbedeckung aus den Kästchen von hdHut: vergrößern wie bisher und wie eine gewölbte Fläche ausleuchten
function heHut(P,hv,ux,uy){
  const L=[],m=new Map();hdHut((x,y,w,h,c,s)=>L.push([x+ux,y+uy,w,h,c,s]),hv);
  for(const e of headScale(L,[12+ux,14+uy]))m.set(e[0]+','+e[1],e);
  const da=(x,y)=>m.has(x+','+y);
  for(const e of m.values()){const x=e[0]-ux,y=e[1]-uy;let k=1.1-(x-9)*.022-(y-1)*.012;if(!da(e[0]-1,e[1])||!da(e[0],e[1]-1))k+=.12;else if(!da(e[0]+1,e[1])||!da(e[0],e[1]+1))k-=.2;
    if(e[4][0]==='#'&&e[4]!==hv.glow&&e[4]!=='#ffffff')e[4]=adj(e[4],Math.round(Math.max(.6,Math.min(1.3,k))*20)/20);P.push(e)}
}
// Morlas Hexenhut mit Knick, Band und Mond
function heHexenhut(M,c,w){const h=heRamp(c,'#08040f','#c8a8f0');
  M.k(12,1.6,10.4,1.9,h,{rand:1,h:.56});M.k(12.4,2.4,7,1,h[0]);
  M.s([[12,.4,5.2],[13,-4,3.6],[15,-8,2],[18.4,-9.6+w*.3,1],[20.6,-7.6+w*.6,.5]],h,{rand:1,h:.54,glanz:[.3,.14,.2]});
  M.ln(7.4,-.6,17,-.6,'#8a5ac8');M.ln(7.4,.4,17.4,.4,'#5a3490');M.p(10,-1,'#ffe07a',2,2);M.p(11,-1,'#8a5ac8');M.p(20,-6+w*.6,'#ffe07a');M.p(20,-5+w*.6,'#e0a92c')}
// Umhang in Bewegung (bewegung.js): zwischen hängend und wehend, eine Welle läuft durch den Saum
function heUmhang(M,cr,b,kneel,gold){
  const q=Math.max(0,Math.min(1,b.z/2.2)),ph=b.ph*Math.PI/6,A=kneel?[[12,13],[18,13.4],[20.6,20],[22,24],[23,27],[21,28],[17,27.6],[14,27]]:[[12,13],[18,13.4],[20.4,20],[21.6,25],[22.4,28.6],[20,30.4],[16,30],[13,24]],
    B=[[12,13],[18,13],[23,16.4],[27,18.4],[30,21.6],[26.6,25.6],[21,26],[14,22]],G=[0,0,.35,.7,1,1,.9,.3];
  const pt=A.map((p,i)=>[p[0]+(B[i][0]-p[0])*q+G[i]*(b.w*(1-q*.5)+Math.sin(ph-i*.9)*.7*(1-q)),p[1]+(B[i][1]-p[1])*q+G[i]*(Math.sin(ph-i*.8)*(.35+q*1.5))]);
  M.v(pt,cr,{h:.54,tx:(x,y)=>Math.sin((x-y*.18)*1.45*(1-q)+(y*1.5-x*.5)*q-ph*.5)*.16});
  if(gold){M.ln(pt[4][0]-.6,pt[4][1]-.6,pt[5][0],pt[5][1]-.8,gold[4]);M.ln(pt[5][0],pt[5][1]-.8,pt[6][0],pt[6][1]-.8,gold[3])}}
HELD.kampf=function(o,P,pose,fr,sw){
  const HA=HELD.haar[heId(o)],bw=o.bw,PZ=HA.panzer,PS=bw||o.wa||(o.sch&&KS_POSE[pose])||(o.w&&o.w.t==='sense'&&SE_POSE[pose])||POSE[pose]||{},UX=PS.dx||0,ar=o.a||{t:'tunic',c:'#777777'},hv=o.h,wv=o.w;
  const plate=ar.t==='platte',robe=ar.t==='robe',kneel=pose==='kneel',UY=robe&&kneel?(o.fein?5:2):(PS.dy||0);
  // Kopf gegenüber dem Körper (verletzt: er hängt nach vorn, js/verletzt.js); matt = gebeugter Stand. Bei feinen Figuren zählt k in neuen Punkten
  const[KX,KY]=PS.k||[0,0],HX=!PS.k?UX:o.fein?(hfDX(UX)+KX)/1.2:UX+KX,HY=!PS.k?UY:o.fein?(hfDY(UY)+KY)/1.75:UY+KY,matt=pose==='matt';
  P.ho=[UX,UY];
  const A=(x,y,w,h,c,s)=>P.push([x+UX,y+UY,w,h,c,s]);
  const c=ar.c||'#777777',r=heRamp(c),sk=heHaut(o.skin),hr=heHaar(o.hair),gold=heRamp('#e0a92c','#4a2010','#fffbe0'),leder=heRamp('#6a4426','#1a0c14');
  const cape=ar.cape||o.cape||(ar.gold?'#e0a92c':null),tr=ar.trim?heRamp(ar.trim):heRamp(gbMix(c,'#1a1034',.4));
  const legC=heRamp(plate?gbMix(c,'#1a1034',.12):(o.legs||'#4a3a2a')),boot=heRamp(plate?gbMix(c,'#1a1034',.28):(o.boots||'#3a2618'));
  const bar=ar.t==='leder'||ar.bare,armC=HA.ruest?HA.ruest.stoff(ar).arm:PZ?PZ.stoff(ar):bar?sk:r,schnell=pose==='run'||pose==='strike',z=bw?bw.z:schnell?2.2:pose==='wind'?.8:0,w=bw?bw.w:schnell?fr:sw;
  const M=heBlatt(P,UX,UY),kap=hv&&hv.t==='kapuze',cap=hv&&['helm','kapuze','mitra'].includes(hv.t),wh=hv&&hv.t==='hut'&&!hv.k&&!HA.hut;
  // q: 0 hängender Stoff bis 1 wehender Stoff, ph: Welle
  const HC={A,h:hr,w,z,o,s:sk,r,gold,schnell:schnell&&!bw,kneel:kneel||matt,H:PS.h,q:bw?Math.max(0,Math.min(1,z/2.2)):schnell?1:0,ph:bw?bw.ph*Math.PI/6:null};
  /* hinter dem Körper */
  M.ruck(HX,HY);if(kap)M.k(14.4,8,6,8.6,(o.nf?heTuch:heRamp)(hv.c),{h:.36});
  HA.hinten(M,HC);M.ruck(UX,UY);if(o.wund)M.leeren();const vU=P.length;
  if(HA.ruest)HA.ruest.hinten(M,HC,ar,cape);
  else if(cape&&bw)(M.neu?hfUmhang:heUmhang)(M,heRamp(cape),bw,kneel||matt,o.hero||ar.gold?gold:null);
  else if(cape){const cr=heRamp(cape),fl=w;
    const pt=schnell?[[12,13],[18,13],[22,17],[26,20+fl],[29,24-fl],[25,26+fl],[20,26],[14,22]]:kneel?[[12,13],[18,13.4],[20.6,20],[23+fl,27],[21+fl,28],[14,27]]:[[12,13],[18,13.4],[20.4,20],[22.4+fl,28.6],[21+fl,30.6],[18+fl,29.6],[15+fl,30.4],[13,24]];
    M.v(pt,cr,{h:.54,tx:schnell?(x,y)=>Math.sin(y*1.5-x*.5)*.15:(x,y)=>Math.sin((x-y*.18)*1.45)*.17});
    if(o.hero||ar.gold){if(schnell){M.ln(26,20+fl,29,24-fl,gold[4]);M.ln(29,24-fl,25,26+fl,gold[2])}else if(!kneel){M.ln(22+fl,28,21+fl,30,gold[4]);M.ln(21+fl,30,18+fl,29,gold[3]);M.ln(18+fl,29,15+fl,30,gold[2])}}}
  if(o.scarf&&!HA.ruest){const sr=heRamp(o.scarf,'#2a0a24');
    if(bw){const q=M.neu?Math.min(1,.5+z*.25):Math.max(0,Math.min(1,z/2.2)),l=(a,b)=>a.map((p,i)=>[p[0]+(b[i][0]-p[0])*q+(i?Math.sin(bw.ph*Math.PI/6-i*1.1)*i*.32*(1-q)+w*.2*i:0),p[1]+(b[i][1]-p[1])*q+(i?Math.sin(bw.ph*Math.PI/6-i*1.3)*i*.5*q:0),p[2]+(b[i][2]-p[2])*q]);
      M.s(l([[15.4,13.2,1.1],[17,16,1.1],[17.2,18.4,.7],[17,19.6,.5]],[[15,13.4,1.2],[19,13.6,1.2],[22.4,14.4,.8],[24.4,15,.5]]),sr,{rand:1,h:.44});
      M.s(l([[15.4,12.6,1.5],[17.8,15,1.4],[18.4,19,1.3],[18,21.6,.9]],[[15,12.6,1.6],[19,11.4,1.5],[23,10.6,1.3],[26.4,11,.7]]),sr,{rand:1,h:.56})}
    else if(z)M.s([[15,12.6,1.6],[19,11.4,1.5],[23,10.4+fr,1.3],[26.4,11.4-fr,.6]],sr,{rand:1,h:.56}),M.s([[15,13.4,1.2],[19,13.4,1.2],[23.4,14+fr,.6]],sr,{rand:1,h:.44});
    else{M.s([[15.4,12.6,1.5],[17.8,15,1.4],[18.4+w*.5,19,1.3],[18+w,21.6,1]],sr,{rand:1,h:.54});M.p(17+w,22,gold[4],3,1)}}
  M.leeren();if(o.wund&&(cape||HA.ruest))vwUmhang(P,vU,o);ERD(ar,'h',A,ar);
  if(ar.shield&&!o.sch){const s=heRamp(ar.shield);M.v([[14,14],[21,14],[21.4,21],[18,26],[14.4,22]],s,{h:.62});M.ln(17.6,15,17.6,24,gold[4]);M.ln(15,18.4,20.6,18.4,gold[3]);M.k(17.6,18.4,1.5,1.5,gold)}
  /* Beine */
  M.ruck(0,0);
  const LG=bw?bw.lg:LEGS[pose==='run'?'run'+fr:pose==='hurt'?'wind':pose]||LEGS.idle,dk=q=>q.map(e=>gbMix(e,'#140c28',.3));
  const stiefel=(x,q)=>{M.s([[x+2.2,27.4,1.7],[x+2.3,29.4,1.6]],q,{h:.52});M.v([[x-.4,29.4],[x+4.4,28.8],[x+4.8,32],[x-.8,32]],q,{h:.6});M.p(x,31,q[0],5,1);M.p(x+1,27,q[5],3,1);if(plate)M.p(x,30,q[5],2,1)};
  if(M.neu&&bw)hfBeine(M,{o,ar,LG,legC,boot,plate,robe,kneel,UX,UY,PZ,HA});
  else if(kneel&&!robe){M.s([[14.4,26,2],[14,29.4,1.9],[18.6,30.4,1.5]],dk(legC));M.k(19.6,30.6,1.8,1.2,dk(boot));
    M.s([[11,26.6,2.1],[6.8,27.2,2],[6.4,30,1.6]],legC,{rand:1});M.v([[3,29.4],[8.4,29],[8.6,32],[2.6,32]],boot)}
  else if(!robe){const[a,b]=LG;
    M.s([[a[0]+1.2,23,2],[a[2]+1.4,27-(a[5]||0)*.7,1.6],...(bw?[[a[4]+2.2,28.6-a[5],1.5]]:[])],dk(legC));M.ruck(0,-(a[5]||0));stiefel(a[4],dk(boot));M.ruck(0,0);
    M.s([[b[0]+1.6,23,2.2],[b[2]+1.6,27-(b[5]||0)*.7,1.7],...(bw?[[b[4]+2.2,28.6-b[5],1.6]]:[])],legC,{rand:1});M.ruck(0,-(b[5]||0));stiefel(b[4],boot);M.ruck(0,0);
    if(plate){M.k(b[2]+1.2,26.6,1.7,1.4,legC,{rand:1,h:.64});M.p(b[2]+.4,26,'#ffffff');M.p(b[4],31,ar.trim,4,1)}else{M.p(b[4]+1,28,'#c8a050',3,1)}}
  else{const x=bw?5+(bw.lg[1][4]-5)*.4:pose==='run'?LG[1][4]:5;M.v([[x+7,29.4],[x+11,29.4],[x+11,32],[x+6,32]],dk(boot));M.v([[x-.6,29.6],[x+3.6,29.2],[x+4,32],[x-1,32]],boot)}
  M.ruck(UX,UY);
  if(PZ&&!kneel&&!M.neu)PZ.bein(M,LG,ar);
  /* hinterer Arm */
  if(M.neu)hfArmHinten(M,{o,armC,plate,r,sk});else if(!o.sch)M.s([[15.6,15.6,1.8],[17,18.6,1.5],[15.6,21.4,1.2]],dk(armC));if(!o.sch&&!M.neu)M.k(15.2,22.2,1.3,1.2,plate?dk(r):sk,{h:.4});
  /* Leib */
  const guert=(q='#4a2e1c',s=1)=>{M.ln(9,22,16.4,22,q);M.ln(9,21.4,9,21.4,q);if(s){M.p(11,21,gold[4],2,2);M.p(11,21,gold[6])}};
  const rumpf=[[9,13.6],[16.4,13.6],[17.4,17],[16.6,22.6],[9.2,22.6],[8.4,18]];
  if(HA.ruest)HA.ruest.leib(M,HC,ar,cape);
  else if(PZ)PZ.leib(M,HC,ar);
  else if(M.neu)hfLeib(M,{...HC,UX,UY},ar,o,HA);
  else switch(ar.t){
    case 'robe':{const sa=heRamp(ar.sash||gbMix(ar.trim||c,'#1a1034',.18)),bo=bw?HC.q*2.4:schnell?2:0,un=kneel?29:matt?32-UY:32;
      M.v([[9,13.6],[16,13.6],[17.4,18],[17.6,22],[19.4+bo+w*.4,un],[5.8,un],[8.2,22],[8.4,17]],r,{h:.64,vy:.2,vx:.3,tx:(x,y)=>y<21?0:Math.sin((x-(y-21)*.12*(x-12))*1.35)*.16});
      M.ln(6,un-2,19+bo,un-2,tr[3]);M.ln(6,un-1,19+bo,un-1,tr[1]);for(let x=7;x<18+bo;x+=3)M.p(x,un-2,tr[5]);
      M.ln(10,14,10,21,tr[4]);M.ln(11,14,11,21,tr[2]);M.ln(9.6,22,8.8,un-3,tr[4]);M.ln(10.6,22,9.8,un-3,tr[2]);
      M.s([[9,21,1],[13,21.6,1.1],[17,21,1]],sa,{rand:1,h:.6});M.s([[14.6,22,1],[15.4,25,1],[15+w*.5,28-(kneel?2:0),.7]],sa,{rand:1,h:.52});
      M.s([[8.6,14,1],[11,15.2,1.1],[15.6,14,1.1]],tr,{h:.6});M.p(11,15,gold[4],2,2);M.p(11,15,gold[6]);break}
    case 'platte':
      M.v([[9.4,22],[16.6,22],[17.4,26.4],[8.6,26.4]],r,{h:.5,tx:(x,y)=>y%2?-.12:.06});M.ln(9,26,17,26,ar.trim);M.ln(13,23,13,26,r[0]);
      M.v(rumpf,r,{h:.44,glatt:1});M.k(11.6,17.2,4.4,4.2,r,{h:.62});M.ln(13.4,14,13.8,21,r[1]);M.p(10,15,'#ffffff',1,2);M.p(11,14,r[6],2,1);
      M.ln(9,20,16.4,20,r[1]);M.ln(9,19,15,19,r[5]);guert(ar.trim);M.ln(9,13.6,16,13.6,r[5]);
      if(ar.gold){M.k(11.4,17,2,2,gold,{rand:1,h:.62});M.p(11,16,'#ffffff');for(const[x,y]of[[11,14],[8,17],[14,17],[11,20]])M.p(x,y,gold[4]);M.ln(9,13.6,16,13.6,gold[4])}
      break;
    case 'kette':
      M.v([[9.2,21],[16.8,21],[17.6,26.6],[8.6,26.6]],r,{h:.46,tx:HE_KETTE});
      M.v(rumpf,r,{h:.58,tx:HE_KETTE});
      if(ar.tab){const t=heRamp(ar.tab);M.v([[8.4,14.4],[13.2,14.4],[13.4,22],[14,28],[8,28],[8.6,22]],t,{rand:1,h:.62,vx:.3,tx:(x,y)=>y>22?Math.sin(x*1.6)*.12:0});
        M.ln(13,15,13,21,tr[3]);M.ln(13.4,22,14,27,tr[2]);M.ln(8,27,13.4,27,tr[4]);
        if(o.hero||o.pid==='cassian'){M.p(11,23,gold[4],1,3);M.p(10,24,gold[4],3,1);M.p(11,24,'#fff4c0')}}
      guert();M.k(15.8,23.6,1.7,1.7,leder,{rand:1,h:.6});M.p(15,23,gold[4]);break;
    case 'leder':{const d=heRamp(gbMix(c,'#1a1034',.3));
      for(const x of[8.6,11.4,14.2])M.v([[x,22],[x+3,22],[x+3.2,26.6],[x+1.6,27.4],[x-.2,26.6]],x===11.4?d:r,{rand:1,h:.56});
      M.v(rumpf,r,{h:.6});M.v([[9,13.6],[11,13.6],[10.4,16.4],[9,15.4]],sk,{h:.6});
      M.s([[9.4,15,.8],[12,18,.9],[16,21,.8]],d,{rand:1,h:.5});M.p(12,18,gold[4]);
      for(let y=15;y<21;y+=2){M.p(14,y-1,r[5]);M.p(15,y,r[1])}M.ln(11,13.6,16,13.6,d[4]);
      if(ar.studs)for(const[x,y]of[[9,18],[10,20],[13,16],[13,20],[15,18],[15,15],[9,24],[12,25],[15,24]])M.p(x,y,'#f0f0f8');
      guert('#2c2018');M.p(14,22,d[4],2,2);M.p(14,22,r[5]);break}
    case 'schuppe':
      M.v([[9.2,22],[16.8,22],[17.4,26.4],[8.6,26.4]],r,{h:.44,tx:HE_SCHUPPE});for(let x=9;x<18;x+=2)M.p(x,26,r[0]);
      M.v(rumpf,r,{h:.6,tx:HE_SCHUPPE});M.s([[9,14,1],[12,14.8,1.1],[16,14,1]],gold,{rand:1,h:.52});guert('#3a2a18');break;
    default:M.v(rumpf,r,{h:.6});M.v([[9,22],[17,22],[17.4,25.4],[8.4,25.4]],r,{h:.46});guert();
  }
  if(HA.leib)HA.leib(M,HC);
  M.leeren();if(o.wund)vwLeib(P,o,UX,UY,bw,kneel,robe);ERD(ar,'b',A,ar);
  if(o.pid==='serana'&&ar.t==='leder'&&!ar.k){M.ln(13,23,14,26,'#d8dce6');M.p(13,22,gold[4])}
  if(cape&&!HA.ruest){M.k(15,14,1.4,1.3,gold,{rand:1,h:.64});M.p(14,13,gold[6])}
  // Hals und Halstuch
  M.s([[11.6,12.6,1.8],[11.8,14,1.8]],sk,{h:.34});
  if(HA.ruest)HA.ruest.kragen(M,HC,ar);
  else if(o.scarf){const sr=heRamp(o.scarf,'#2a0a24');M.s([[8.8,13,1.2],[11.6,14.2,1.7],[15.8,12.8,1.5]],sr,{rand:1,h:.58});M.ln(10,14,14,14,sr[2]);M.p(9,12,sr[5],2,1)}
  M.leeren();
  if(o.seal)A(M.neu?9:8,M.neu?16:15,3,3,'SEAL');
  if(o.bseal){M.ln(10,14,12,18,'#5a3a2a');M.ln(15,14,13,18,'#5a3a2a');M.k(12.4,19.4,1.8,1.8,gold,{h:.6});M.p(13,18,'#4a2a10');M.p(12,20,'#4a2a10')}
  /* Kopf */
  const es=!o.eye||o.eye==='open'?(pose==='victory'?'happy':pose==='cast'?'focus':'open'):o.eye;
  M.ruck(HX,HY);P.ho=[HX,HY];HC.A=(x,y,w,h,c,s)=>P.push([x+HX,y+HY,w,h,c,s]);
  heGesicht(M,o,pose,es);
  M.schutz((x,y)=>x>5&&x<13&&y>(HA.fem?5:4)&&y<14);
  if(hv&&HA.hut)HA.hut(M,hv,HC,()=>M.schutz());
  else if(!cap)HA.vorn(M,HC);
  else if(kap){M.s([[8,3,1.4],[6.4,5,.9],[5.6,7.4,.5]],hr);M.s([[12,3,1.4],[10,4.6,.9]],hr)}
  else{M.s([[14.4,6,1.5],[15.6,10,1.5],[16.4,13,.6]],hr,{h:.46});M.s([[8,4.6,1],[6,6,.7]],hr);if(HA.fem)M.s([[16,9,1.8],[17.6,13,1.6],[17,17,.5]],hr,{h:.48})}
  M.schutz();
  if(wh)heHexenhut(M,hv.c,w);
  if(kap&&!HA.hut){const q=(o.nf?heTuch:heRamp)(hv.c);M.s([[6.6,4,1.1],[9,.6,1.9],[13.4,-1,2.4],[17,2,2.6],[17.8,7.4,2.4],[16.4,12,2]],q,{rand:1,h:.56,glanz:[.3,.14,.18]});M.s([[17,4,1.6],[20,6.4+w*.4,1.2],[21.4,9.4+w*.6,.5]],q,{rand:1,h:.5});M.s([[7,5,.6],[10,3.2,.6],[13.6,4.4,.6],[14.6,8,.6],[13.8,12,.6]],q[1])}
  if(HA.kopf)HA.kopf(M,HC);
  M.leeren();
  if(hv&&kap&&!HA.hut)smOhren(M,hv);
  if(hv&&!wh&&!kap&&!HA.hut&&!smKopf(M,hv,o))heHut(P,hv,HX,HY);
  M.leeren();M.ruck(UX,UY);P.ho=[UX,UY];HC.A=A;
  /* Schild am hinteren Arm, vor dem Leib (schwertschild.js) */
  const schild=()=>{if(o.sch&&PS.s){ksSchild(M,o.sch,PS.s);M.leeren()}};if(!M.neu)schild();
  /* Schulter, vorderer Arm, Waffe */
  const schulter=()=>{
    if(plate){M.k(13,15.4,3.8,3.2,r,{rand:1,h:.62});M.ln(10,17,16,17.4,ar.trim);M.p(11,13,'#ffffff',2,1);M.p(13,15,r[1]);M.p(10,15,r[5])}
    else if(ar.t==='kette'){M.k(12.8,15.6,2.9,2.5,r,{rand:1,h:.58,tx:HE_KETTE});if(o.pid==='cassian'){const e=heRamp('#a4acbc');M.k(13.4,15.4,4,3.1,e,{rand:1,h:.62});M.s([[9.8,17.6,.7],[13.4,18.4,.8],[17,17.4,.6]],gold,{h:.6});M.k(13.6,13.6,3.6,1.6,gold,{rand:1,h:.6});M.p(11,13,gold[6],2,1);M.p(12,15,'#ffffff')}}
    else if(ar.t==='schuppe')M.k(13,15.4,3.4,2.8,r,{rand:1,h:.6,tx:HE_SCHUPPE});
    else if(ar.t==='leder'){M.k(12.8,15,2.8,2.2,heRamp(gbMix(c,'#1a1034',.2)),{rand:1,h:.62});M.p(12,14,gold[4])}};
  const zeichen=()=>{if(ar.mond){A(11,13,3,1,ar.mond);A(10,14,2,2,ar.mond);A(11,16,3,1,ar.mond);A(13,14,1,1,'#ffffff')}
    if(ar.blatt){A(9,12,7,2,'#4a8a3a',1);A(10,14,2,2,'#5a9a3a');A(14,14,2,2,'#5a9a3a');A(10,12,1,1,'#a8e07a');A(13,12,1,1,'#a8e07a');A(15,14,1,1,'#a8e07a')}};
  const H=PS.h,hx=H?H[0]:3.4,hy=H?H[1]:19.6,sx=12.4,sy=16.4;
  const ex=H?(sx+hx)/2+(hy<sy-3?1.2:.4):8.8,ey=H?(sy+hy)/2+(hy<sy-3?1.4:1.2):19.8;
  if(M.neu)hfArm(M,{o,ar,HC,HA,PZ,r,tr,sk,armC,robe,plate,gold,cape},[hx,hy]);
  else if(robe){M.s([[sx,sy-.4,2.5],[ex,ey,2.2],[hx+(sx-hx)*.16,hy+(sy-hy)*.16,2.3]],r,{rand:1,h:.6,tx:(x,y)=>(x+y)%4===0?-.08:0});
    const tx=hx+(sx-hx)*.2,ty=hy+(sy-hy)*.2;M.s([[tx+(H?1:.4),ty-2,.8],[tx+(H?0:.2),ty+2,.8]],tr,{h:.58})}
  else{M.s([[sx,sy,2.2],[ex,ey,1.8],[hx+1,hy,1.5]],armC,{rand:1,h:.6,tx:HA.ruest?null:ar.t==='kette'?HE_KETTE:ar.t==='schuppe'?HE_SCHUPPE:null});
    // Armschiene
    if(HA.ruest||PZ)(HA.ruest||PZ).stulpe(M,HC,ar,[ex,ey],[hx,hy]);else{const q=plate?r:heRamp(o.pid==='serana'?'#3a2a48':o.pid==='cassian'?'#7a8090':'#6a4426'),a1=ex+(hx-ex)*.35,b1=ey+(hy-ey)*.35,a2=ex+(hx-ex)*.85,b2=ey+(hy-ey)*.85;
    M.s([[a1,b1,1.8],[a2,b2,1.6]],q,{h:.6});if(o.hero)M.p(a1,b1-1,gold[4],1,3);else M.p(a2,b2-1,q[5],1,2);
    if(plate)M.k(ex,ey,1.7,1.6,r,{rand:1,h:.64})}}
  if(M.neu&&o.sch);else if(HA.ruest||PZ)(HA.ruest||PZ).schulter(M,HC,ar);else if(M.neu)hfSchulter(M,{o,ar,r,tr,c,gold});else schulter();M.leeren();if(o.wund)vwArm(P,o,UX,UY,[sx,sy],[ex,ey],[hx,hy]);ERD(ar,'s',A,ar);zeichen();
  if(!M.neu)M.k(hx,hy,1.7,1.6,plate?heRamp(gbMix(c,'#1a1034',.25)):sk,{rand:1,h:.6});M.leeren();
  if(wv){const W=[];
    if(!H&&o.pid==='cassian'&&wv.t==='speer'){hdWeapon((x,y,ww,h,cc,s)=>W.push([x,y,ww,h,cc,s]),wv);P.push(...rotWeapon(W,-24,[hx+UX,hy+UY]))}
    else if(!H){hdWeapon((x,y,ww,h,cc,s)=>W.push([x+UX,y+UY,ww,h,cc,s]),wv);P.push(...W)}
    else{hdWeapon((x,y,ww,h,cc,s)=>W.push([x,y,ww,h,cc,s]),wv);const base=['stab','gabel','speer','krumm','stock','sense'].includes(wv.t)?-90:-135;
      if(wv.t==='sense'&&PS.hinten)P.unshift(...rotWeapon(W,PS.a+90,[hx+UX,hy+UY]));
      else if(wv.t==='korb')for(const p of W)P.push([p[0]+Math.round(hx)-3+UX,p[1]+Math.round(hy)-19+UY,p[2],p[3],p[4],p[5]]);
      else for(const p of rotWeapon(W,(PS.a||base)-base,[hx+UX,hy+UY]))P.push(p)}
    // Finger um den Griff
    if(M.neu)hfFaust(M,{o,ar,HA,PZ,r,sk,plate},[hx,hy],wv);else if(wv.t!=='klaue'){M.p(hx-1,hy,(plate?r:sk)[4],2,1);M.p(hx-1,hy+1,(plate?r:sk)[2],2,1);M.leeren()}}
  if(M.neu){if(!wv)hfFaust(M,{o,ar,HA,PZ,r,sk,plate},[hx,hy],null);if(o.sch){schild();PZ?PZ.schildarm(M,HC,ar,PS.s):0;M.leeren()}}
  P.ho=[HX,HY];
  return P;
};

/* ---------- Nox: schwarzer Wolf in Rüstung ---------- */
HELD.wolf=function(o,A0,P,pose,fr,sw){
  const nox=o.pid==='wolf'||!o.body,f=heRamp(nox?'#332e44':o.body,'#08060e',nox?'#a8a4dc':'#e8e8f8'),d=heRamp(nox?'#1c1826':o.dark,'#05040a','#7a76a8'),b=heRamp(nox?'#4a4562':gbMix(o.body,'#d8d0c8',.35),'#100c1a','#e0dcf8'),M=heBlatt(P);
  const lauf=pose==='run'||pose==='strike',ko=pose==='ko',tief=ko?5:pose==='kneel'?2.4:0,heul=pose==='victory'||pose==='cast',st=pose==='strike',g=lauf?fr:0,w=sw?.8:0,duck=pose==='wind'?1.6:0;
  const ar=o.a&&o.a.t==='wolf'?o.a:{},ac=ar.c?heRamp(ar.c):null,tr=heRamp(ar.trim||'#e0a92c','#4a2010','#fffbe0'),hv=o.h||null,wv=o.w||null,y=tief+duck*.4,zu=o.eye==='hurt'||o.eye==='closed'||o.eye==='blink';
  const fell=(x,yy)=>gbZ(x+(yy>>1),yy>>1)>.74?-.14:gbZ(x-(yy>>1),yy>>1)<.16?.12:0;
  // buschige Rute
  const ru=lauf?[[20,17,1.4],[24,14.6-g,2.3],[28,14-g*2,2.2],[32,15.6-g*2,.6]]:tief?[[20,20+y,1.4],[24,23+y*.6,2],[27.4,27,1.8],[30,28.6,.6]]:[[20,17,1.4],[23.6,14.6,2.3],[25.4+w,10.4,2.4],[24.6+w*1.6,5.8,.6]];
  M.s(ru,f,{h:.56,tx:fell});M.s(ru.slice(1).map(([a,c,e])=>[a+.6,c-.2,e*.4]),b,{h:.6});
  // Beine: [Hüfte x, Knie x, Pfote x]
  const bein=(hx,kx,px,q,hinten,vorn)=>{const by=32;
    if(ko){M.s([[hx,24+y*.5,1.9],[px-2,30,1.4]],q);return}
    if(hinten)M.s([[hx,20+y,3],[kx+1.4,24.6+y*.5,1.9],[kx+2.2,27.4+y*.2,1.2],[px+.8,30,1.2]],q,{rand:vorn?1:0,h:.54,tx:fell});
    else M.s([[hx,20+y,2.3],[kx,25.4+y*.4,1.6],[px+.6,30,1.3]],q,{rand:vorn?1:0,h:.56});
    M.k(px,30.6,2.2,1.2,q,{h:.62});M.p(px-2,31,'#d8d4e8');M.p(px,31,'#d8d4e8');
    if(wv){const c=heRamp(wv.c||'#b8bcc8');M.s([[(kx+px)/2-.7,27,.9],[(kx+px)/2+1.8,27.4,.9]],c,{h:.62});for(const e of[-3,-1,1]){M.p(px+e,30,c[4]);M.p(px+e-1,31,c[6],2,1)}if(wv.glow)M.p((kx+px)/2,27,wv.glow)}};
  const G=lauf?(g?[[19,22,24],[9,5,2]]:[[18,16,13],[9,11,13]]):[[19.4,20.4,20],[9.6,10,9.4]],V=lauf?(g?[[17.4,20,22],[7,3,0]]:[[17,14.4,11],[7,9,11]]):[[17,17.4,16.6],[6.6,6.6,5.4]];
  bein(G[0][0],G[0][1],G[0][2],d,1);bein(G[1][0],G[1][1],G[1][2],d,0);
  // Rumpf: tiefe Brust, schlanke Flanke
  M.s([[8.4,18.4+y,4.6],[13,18+y,4.1],[18.6,18.4+y,3.5]],f,{h:.54,tx:fell});
  M.s([[9,22.4+y,1],[13,21.6+y,.8]],b,{h:.44});
  bein(V[0][0],V[0][1],V[0][2],f,1,1);bein(V[1][0],V[1][1],V[1][2],f,0,1);
  // Rüstung: überlappende Rückenplatten mit Goldrand
  if(ac){
    if(ar.tab){const t=heRamp(ar.tab);M.v([[11,17+y],[18,17+y],[18.4,24+y],[14.6,25.6+y],[11,24+y]],t,{rand:1,h:.62,tx:(x,yy)=>Math.sin(x*1.5)*.1});M.ln(11,24+y,14.6,25+y,tr[4]);M.ln(14.6,25+y,18,24+y,tr[3]);M.p(14,20+y,tr[5],2,2)}
    for(const[x,q]of[[18.4,2.8],[15,3.2],[11.4,3.6]]){M.k(x,15.8+y,q,2.8,ac,{rand:1,h:.64});M.ln(x-q+1,18+y,x+q-1,18+y,tr[3]);M.p(x-1,14+y,ac[6])}
    M.ln(14,18+y,14.6,22.6+y,'#4a2e1c');M.p(14,20+y,tr[5]);
    if(ar.mond)for(const x of[11,15,18]){M.p(x,11+y,tr[5],1,2);M.p(x+1,12+y,tr[3],1,2)}
    if(SM_NOX[ar.k])SM_NOX[ar.k](M,y,ar);
    if(ar.blatt)for(const x of[10,13.4,16.8]){const l=heRamp('#4a8a3a');M.s([[x+2,14+y,.9],[x+.4,12.4+y,1.1],[x-1.4,12+y,.5]],l,{rand:1,h:.6});M.p(x,12+y,'#a8e07a')}
  }
  // Kopf: beim Angriff vorn, beim Heulen im Nacken
  const hx=st?-3:pose==='hurt'?1.6:heul?1:0,hy=y+(st?2:heul?-1:pose==='hurt'?1.4:0)+duck;
  M.ruck(hx,hy);
  // Halskrause
  for(const[a,c,x,q]of[[8.6,13,12,20],[7,14.4,8.6,22.4],[5.4,15,5,21]])M.s([[a,c,2.6],[(a+x)/2,(c+q)/2,2.2],[x,q,.6]],f,{rand:1,h:.52,tx:fell});
  if(ac){M.s([[2.6,17.4,1.2],[6,19.6,1.6],[10.4,18,1.4]],ac,{rand:1,h:.62});M.s([[3,19,.6],[6,21.2,.7],[10.4,19.6,.6]],tr,{h:.6});M.p(5,20,tr[6],2,2);if(ar.mond){M.p(4,20,tr[6]);M.p(5,20,ac[1],1,1)}}
  // hinteres Ohr
  M.v([[7.6,9.4],[11,10.4],[11.6,3.6]],d);
  M.k(6.6,11.2,4,3.6,f,{h:.58,tx:fell});
  if(heul){M.s([[4.4,10.4,2.4],[1.4,7.4,1.6],[-.6,4.6,1.1]],f,{rand:1,h:.58});M.s([[4,12.4,1.3],[1,9.6,.8]],b,{h:.44});M.p(-1,3,'#05040a',2,1);M.ln(0,7,2,9.6,'#5a1420')}
  else{M.s([[4.4,12.4,2.3],[.6,13.6,1.6],[-2,14.2,1.1]],f,{rand:1,h:.6});M.ln(3,11,-1,12.8,b[4]);M.p(-3,13,'#05040a',2,2);M.p(-3,13,'#6a6890');
    if(st){M.v([[-2.4,15.4],[3.6,14.6],[2.4,18],[-1.4,18]],'#5a1420');M.s([[3.6,16.4,1],[0,18.4,.8]],b,{h:.5});for(const x of[-2,0,2])M.p(x,15,'#ffffff',1,x?1:2);M.p(-1,17,'#ffffff')}
    else M.ln(-2,15.4,3,15,'#08060e')}
  M.k(6.4,14,1.8,1.4,b,{h:.44});
  // vorderes Ohr
  M.v([[4.4,9],[8.6,8.6],[6.8,1.4]],f,{rand:1,h:.66});M.v([[5.4,8.4],[7.4,8.2],[6.8,4]],'#6a3a4a');
  // Auge mit hellem Brauenfleck
  M.p(4,9,b[4],2,1);if(zu)M.ln(4,11,6,11,'#05040a');else{M.p(4,10,'#05040a',3,1);M.p(3,11,'#05040a');M.p(4,11,'#ffb428',2,1);M.p(6,11,'#05040a');M.p(4,11,'#ffe48a');M.p(5,12,'#05040a')}
  if(hv){const c=heRamp(hv.c||'#b8bcc8');M.v([[2.4,7.6],[6.4,6],[9.6,8],[6,9.6],[3,9.6]],c,{rand:1,h:.66});M.s([[1.4,10.6,.8],[-.6,12,.6]],c,{h:.62});M.ln(3,9,8,9,tr[4]);M.p(5,7,'#ffe07a');
    if(SM_STIRN[hv.k])SM_STIRN[hv.k](M);
    if(hv.mond){const m=hv.mond;M.p(3,3,m,1,3);M.p(4,5,m,2,2);M.p(6,5,m);M.p(8,2,m,1,3);M.p(7,4,m,1,2)}
    if(hv.geweih){const q=heRamp(hv.geweih);M.s([[5,7,.7],[4,3,.8],[2,.4,.5]],q,{rand:1});M.s([[4,3.4,.6],[1.4,3,.5]],q);M.s([[8.4,7,.7],[10,3,.8],[11,-.6,.5]],q,{rand:1});M.s([[10,3.4,.6],[12.6,2,.5]],q)}}
  M.leeren();return P;
};

/* ---------- Kartenfigur ----------
   Körper und Ausrüstung kommen aus build() und sideBuild(); Haare, Augen und Licht werden hier gemalt.
   l = Länge der Haare (Zeile), zopf/schweif = Flechtzopf oder Pferdeschwanz, wild = Stacheln, pony = Fransen */
const HE_KARTE={kael:{l:6,glatt:1},kaela:{l:17,schleife:'#e8483c'},lyra:{l:10,zopf:'#5ab46e',pony:1},brann:{l:9,wild:1},cassian:{l:8},ivette:{l:12,pony:1,reif:1},morla:{l:17},sigrun:{l:9,zopf:'#c08040',glatt:1},serana:{l:13,pony:1},tarek:{l:9,schweif:1,glatt:1}};
function heKarteHaar(M,o,art,teil){
  const e=HE_KARTE[heId(o)],h=e.farbe?e.farbe(o.hair):heHaar(o.hair),cap=!e.hutHaar&&o.h&&['helm','kapuze','mitra'].includes(o.h.t),w=lfWehen(o),lang=e.l>11,q=art==='seite',L=e.l;
  if(e.kahl){if(teil!=='hinten'&&!cap){if(q){M.s([[9.6,5,1.2],[10.6,7.4,1.1],[10,9.6,.6]],h,{h:.5})}else if(art==='rücken'){const s=heHaut(o.skin);M.k(7.5,5.4,4.4,4.4,s,{h:.58});M.p(5,2,s[6],2,1);M.s([[3.8,6.6,1],[5.4,8.6,1.4],[7.5,9.2,1.6],[9.6,8.6,1.4],[11.2,6.6,1]],h,{rand:1,h:.52})}else for(const d of[-1,1])M.s([[7.5+d*3.6,5.4,.8],[7.5+d*3.8,8,.7]],h,{h:d<0?.6:.46})}return}
  if(teil==='hinten'){
    if(q){if(lang)M.s([[10.4,4,2.2],[11.2+w,9,2.2],[11+w,L-2,1.7],[11.6+w*2,L,.6]],h,{h:.44,glanz:[.4,.2,.15]})}
    else if(lang)M.s([[7.5,5,4.6],[7.5,10,4.9],[7.5,L-1,4.4]],h,{h:.4});
    return}
  const zopf=(x,y,n)=>{for(let i=0;i<n;i++)M.k(x+(i&1?.4:-.2)+w*(i>1?1:0),y+i*1.8,1.3,1,h,{rand:1,h:.54});M.p(x-1+w,y+n*1.8-.4,e.zopf,2,1);M.p(x+w,y+n*1.8+.6,h[3],1,2)};
  if(art==='rücken'){
    if(!cap){M.k(7.5,5.4,4.5,4.6,h,{h:.5});for(const x of[-3,-1,1,3])M.s([[7.5+x*.3,1.4,.9],[7.5+x,5,1.1],[7.5+x*.9,L<11?L+1:L-1,.7]],h,{rand:2,h:.55-x*.03,glanz:[.35,.26,.14]})}
    else if(lang)for(const x of[-3,0,3])M.s([[7.5+x,9,1.4],[7.5+x,L-1,.8]],h,{rand:2,h:.5});
    if(e.wild&&!cap)for(const[a,b,x,y]of[[4,4,2,2],[4,7,2,8],[11,4,13,2],[11,7,13,8],[6,2,5,-.6],[9,2,10,-.6]])M.s([[a,b,1.2],[x,y,.5]],h,{rand:1,h:.56});
    if(e.zopf)zopf(7.6,9.4,4);if(e.schweif){M.s([[7.5,7,1.2],[7.6+w,12,1.4],[7.4+w,17,.5]],h,{rand:1,h:.58,glanz:[.4,.2,.15]});M.p(7,8,'#6a4630',2,1)}
    if(e.reif&&!cap)M.ln(4,4,11,4,'#f4f1e6');if(e.schleife){M.p(6,9,e.schleife,4,1);M.p(7,10,'#a82424',2,1)}
    return}
  if(q){
    if(cap){if(lang)M.s([[11,8,1.6],[11.4+w,12,1.4],[11+w,L,.6]],h,{h:.5});if(e.zopf)zopf(11.4,10.4,4);return}
    M.schutz((x,y)=>x<9&&y>4&&y<11);
    M.k(8.6,4.4,3.9,3.5,h,{h:.46});
    M.s([[5.4,3.4,1],[8,1.6,1.3],[11.4,3.4,1.1],[12+w*.5,6.6,.6]],h,{rand:2,glanz:[.4,.3,.18]});
    M.s([[7,4,.9],[9.6,4,1.2],[11.2,Math.min(7,L-.4),1.1],[11.2,L<11?L+1:10,.6]],h,{rand:2,h:.5,glanz:[.35,.2,.15]});
    M.s([[9.4,5,1],[9.8,8,.8],[9.6,lang?L-4:9,.5]],h,{rand:2,h:.48});
    if(!e.glatt)M.s([[6.4,2.6,1],[4.6,3.6,.9],[4.2,5.4,.5]],h,{rand:2,h:.6});else M.s([[6,2.6,.9],[4.6,3,.7]],h,{h:.62});
    if(e.wild)for(const[a,b,x,y]of[[10,3,13.6,1],[11,5,14.4,4.6],[11,7,14,8.6],[8,2,8.6,-1],[6,2,4.6,0]])M.s([[a,b,1.3],[x,y,.5]],h,{rand:1,h:.56});
    if(e.zopf)zopf(11.6,8.6,4);if(e.schweif)M.s([[11.4,4,1.2],[13.4+w,7.4,1.2],[13+w*2,13,.5]],h,{rand:1,h:.56,glanz:[.4,.2,.15]});
    if(e.reif){M.ln(6,1,10,2,'#f4f1e6');M.p(10,3,'#7ab0ff')}if(e.schleife){M.p(11,5,e.schleife,1,2)}
    M.schutz();return}
  // von vorn
  if(cap){if(lang){M.s([[4.2,9,.9],[3.8,L-2,.6]],h);M.s([[11,9,.9],[11.4,L-2,.6]],h)}return}
  M.schutz((x,y)=>x>4&&x<11&&y>5&&y<12);
  M.k(7.5,4.2,4.4,3.3,h,{h:.48,wo:(x,y)=>y<6});
  for(const d of[-1,1])M.s([[7.5+d*1.4,1.6,1],[7.5+d*3.4,4,1.1],[7.5+d*3.9,L<11?7.4:9,.8],...(lang?[[7.5+d*4.2,L-1,.6]]:[])],h,{rand:2,h:d<0?.6:.48,glanz:[.3,.24,.16]});
  M.s([[8.6,1.4,.9],[6,2.4,1.1],[4.8,5,.6]],h,{rand:2,h:.6,glanz:[.4,.3,.2]});
  if(e.pony)for(const x of[5.4,7.4,9.4])M.s([[x+.6,2.4,.9],[x,5,.6]],h,{h:.56,glanz:[.3,.24,.2]});else if(!e.glatt)M.s([[8.4,2,.9],[9.4,3.8,.8],[9.4,5,.5]],h,{rand:2,h:.54});
  else M.s([[7,3,.7],[5.6,4,.6],[5.4,5,.5]],h,{h:.62});
  if(e.wild)for(const[a,b,x,y]of[[4.6,4,2.2,3],[4.6,6,2.6,7.4],[10.6,4,13,3],[10.6,6,12.6,7.4],[6,2,4.6,-.4],[8,1.6,8,-1.2],[10,2,11.4,-.4]])M.s([[a,b,1.2],[x,y,.5]],h,{rand:1,h:.56});
  if(e.zopf)zopf(o.pid==='lyra'?3.4:12,9.4,3);if(e.reif){M.ln(4,2,11,2,'#f4f1e6');M.p(11,3,'#7ab0ff')}if(e.schleife)M.p(11,6,e.schleife,1,2);if(e.schweif)M.s([[11.6,7,.8],[12.4,12,.5]],h,{h:.5});
  if(o.pid==='lyra'){M.p(10,2,'#ffffff',2,2);M.p(10,2,'#ffd050')}
  M.schutz();
}
function heKarteHut(M,c,art){const h=heRamp(c,'#08040f','#c8a8f0'),x=art==='seite'?8.4:7.5;M.k(x,3,6.6,1.3,h,{h:.56});M.s([[x,2,3.2],[x+.6,-1,2],[x+2,-3.6,1],[x+3.6,-3,.5]],h,{rand:1,h:.56});M.ln(x-3,2,x+3,2,'#8a5ac8');M.p(x-1,1,'#ffe07a',2,1)}
// Licht von links oben über die ganze Figur legen und die Kästchen in einzelne Punkte auflösen
function heLicht(P,L){
  const m=new Map(),z=[];
  for(const p of P){const[x,y,w,h,c,s]=p;if(c[0]!=='#'){z.push(p);for(let i=0;i<w;i++)for(let j=0;j<h;j++)m.set((x+i)+','+(y+j),null);continue}
    for(let i=0;i<w;i++)for(let j=0;j<h;j++){let k=1;if(s&&w>1&&h>1){if(i===w-1||j===h-1)k=.78;else if(i===0)k=1.16;else if(j===0)k=1.1}m.set((x+i)+','+(y+j),k===1?c:adj(c,k))}}
  for(const[k,c]of m){if(!c)continue;const[x,y]=k.split(',').map(Number),q=(a,b)=>m.has((x+a)+','+(y+b));
    let f=y<11?1:1+Math.max(-.12,Math.min(.1,(7-x)*.022));if(y>=11){if(!q(-1,0))f+=.06;if(!q(1,0))f-=.1;if(!q(0,1))f-=.08}
    L.push([x,y,1,1,f===1?c:adj(c,Math.round(f*25)/25)])}
  // Augen und Siegel zuletzt, falls nichts darüber liegt
  for(const p of z)if(m.get(p[0]+','+p[1])===null)L.push(p);
  return L;
}
const HE_KC=new Map();
function heKarte(o,art,bau){
  const key=art+JSON.stringify(o);let r=HE_KC.get(key);if(r)return r;
  const id=heId(o),hut=o.h&&(HE_KARTE[id].hut||o.h.t==='hut'&&!o.h.k),dy=o.child?5:0,KL=HE_KARTE[id].kleid,P=lfHeben(bau({...o,hs:'bald',h:hut?null:o.h,...(KL?{rock:1,scarf:null}:{})}),o),hub=P.hub||0,H=[],V=[],m1=heBlatt(H,0,dy+hub),m2=heBlatt(V,0,dy+hub);
  if(KL){m1.ruck(0,hub);m2.ruck(0,hub);KL(m1,o,art,'hinten');KL(m2,o,art,'vorn');m1.ruck(0,dy+hub);m2.ruck(0,dy+hub)}if(art!=='rücken')heKarteHaar(m1,o,art,'hinten');heKarteHaar(m2,o,art,'vorn');if(hut)(HE_KARTE[id].hut?HE_KARTE[id].hut(m2,o.h,art):heKarteHut(m2,o.h.c,art));if(HE_KARTE[id].mehr){m2.ruck(0,hub);HE_KARTE[id].mehr(m2,o,art)}m1.leeren();m2.leeren();
  // farbige Augen: oben Wimper, unten Iris
  for(let i=0;i<P.kopf;i++)if(P[i][4]==='EYE'&&P[i][3]===2){const[x,y]=P[i];P[i]=[x,y,1,1,'#24121e'];P.splice(i+1,0,[x,y+1,1,1,'IRI']);P.kopf++}
  const k=P.kopf,b=P.haar;r=heLicht([...P.slice(0,b),...H,...P.slice(b,k),...V,...P.slice(k)],[]);
  r.hub=hub;if(art==='seite')r=lfNeigen(r,o);
  // voll: das am längsten nicht neu gemalte Drittel vergessen
  if(HE_KC.size>600){let n=200;for(const k of HE_KC.keys()){if(!n--)break;HE_KC.delete(k)}}HE_KC.set(key,r);return r;
}
// Nox auf der Karte; schaut wie die anderen Tiere nach rechts
function heKarteWolf(o){
  const key='wolf'+JSON.stringify(o);let r=HE_KC.get(key);if(r)return r;
  const L=[],M=heBlatt(L),f=heRamp('#332e44','#08060e','#a8a4dc'),d=heRamp('#1c1826','#05040a','#7a76a8'),ar=o.a&&o.a.t==='wolf'?o.a:null,[a,q]=lfPfote(o,0,2),[b,z]=lfPfote(o,.5,2),w=lfWehen(o);
  M.s([[13,14,.9],[15.4+w*.6,12+w*.8,1.3],[15.6+w*1.4,9+w*1.6,.6]],f,{h:.56});
  M.s([[12,17,1.3],[12.6+b*.5,20-z*.5,.8],[12+b,22.6-z,.7]],d);M.s([[6.4,17,1.2],[6.2+a*.5,20-q*.5,.8],[5.6+a,22.6-q,.7]],d);
  M.s([[6,15.4,2.7],[9,15.4,2.4],[12,15.6,2.2]],f,{h:.56});
  M.s([[12.6,17,1.4],[13.4+a*.5,20-q*.5,.9],[12.8+a,22.8-q,.7]],f,{rand:1});M.s([[5.4,17,1.3],[5.2+b*.5,20-z*.5,.9],[4.6+b,22.8-z,.7]],f,{rand:1});
  if(ar){const c=heRamp(ar.c),t=ar.trim||'#e0a92c';M.k(11.4,13.8,1.9,1.5,c,{rand:1,h:.64});M.k(8.6,13.6,2.1,1.6,c,{rand:1,h:.64});M.ln(7,15,13,15,t);if(ar.tab)M.p(8,16,ar.tab,3,2)}
  M.s([[6,12.6,1.8],[4.4,15.6,1.4],[4.6,17.4,.5]],f,{h:.56});if(ar)M.ln(3,15,6,16,ar.trim||'#e0a92c');
  M.v([[5.4,8],[7.4,9],[7.2,5]],d);M.k(4.6,10.4,2.5,2.1,f,{h:.6});M.s([[3.4,11.4,1.2],[.8,12,.7]],f,{h:.6});M.v([[3.4,8.6],[5.8,8.4],[4.8,4.4]],f,{rand:1,h:.64});M.p(0,11,'#05040a');
  if(o.h&&o.h.c)M.ln(2,8,5,8,adj(o.h.c,1.1));
  M.p(3,10,o.eye==='blink'?'#05040a':'#ffc030');M.leeren();
  r=L.map(([x,y,w,h,c])=>[16-x-w,y,w,h,c]);HE_KC.set(key,r);return r;
}
{const b0=build,s0=sideBuild;
 build=function(o,back){return o.wolf&&o.pid==='wolf'?heKarteWolf(o):HE_KARTE[heId(o)]?heKarte(o,back?'rücken':'vorn',q=>b0(q,back)):lfHeben(b0(o,back),o)};
 sideBuild=function(o){return HE_KARTE[heId(o)]?heKarte(o,'seite',q=>s0(q)):lfNeigen(lfHeben(s0(o),o),o)}}

/* ---------- Porträts (64x60) ----------
   Haare: hinten = hinter Hals und Schultern, vorn = über dem Gesicht. Gesicht x 18..46, Augen etwa Zeile 28 */
const HE_AUGE={ // innerer Augenwinkel links; K Wimper, k Lidfalte, W Augapfel, w Schatten darauf, D/I/L Iris, P Pupille, l unteres Lid
  weich:['...KKKKK..','.KKKKKKKKK','KKDDDDDKKK','.WDPPDDWK.','.WDPPIIW..','..WIILLw..','...kllk...'],
  fein:['....kkkk..','..KKKKKKK.','.KKRRRRKKK','.WRDPPDRWK','.WRIPPIRw.','..RJIIJw..','..wRJLRw..','...luuul..'], // R Rand der Iris, J heller Ring, u zarte untere Wimpern
  klar: ['.KKKKKKKK.','KKDDDDDKKK','.WDPPDDWK.','.WIPPIIw..','..WILLw...','...kkkk...'],
  klein:['KKKKKKKK..','.KDDDDKKK.','.wIPPIwK..','.wILLIw...','..kkkk....'],
  rund:  ['..KKKKK...','.KKKKKKKK.','KKDDDDDKK.','.WDPPDDWK.','.WDPPIIW..','.WIPPILW..','..WILLw...','...lll....'],
  schmal:['......KKKK','.KKKKKKKK.','KKDDDDKKK.','.WDPPIWK..','.WIPPLw...','..kllk....']
};
const HE_LOCKE=(M,h,l,o={})=>{for(const[pt,g,k]of l)M.s(pt,h,{rand:o.rand==null?2:o.rand,h:k||.54,glanz:g?[g[0],g[1],g[2]||.1]:null})};
HELD.gesicht={
  kael:{auge:'klar',ey:28,
    hinten(M,h){M.k(32.5,21,17.4,14.8,h,{h:.36});HE_LOCKE(M,h,[[[[46,16,3],[48.4,24,3],[46.6,33,2],[47.6,38.6,.6]],[.4,.14]],[[[18,16,2.6],[16,24,2.4],[17.6,32,.8]],[.4,.2]]])},
    vorn(M,h){
      HE_LOCKE(M,h,[[[[46,14,2],[48,20,2.2],[46.8,29,.7]],[.4,.14],.46],[[[18.4,14,1.8],[16.4,20,2],[17.4,28,.7]],[.4,.24],.56]]);
      // in weichen Bögen nach hinten gekämmt; die Enden legen sich an den Hinterkopf
      for(const[a,b,mx,my,x,y,g]of[[46,16.6,49.4,12,49.4,20,.12],[42.4,15.8,47,8.4,50.4,14,.18],[38.4,15.2,43,5.6,49.6,9.4,.24],[34.4,14.8,38,4,47,5.6,.3],[19.4,16.6,16.6,12.4,17.6,7.6,.3],[22.6,15.8,20.4,8.6,25,4.6,.34],[26.4,15.2,25.6,6,34,3,.36],[30.4,14.8,31,4.8,41,3.4,.36]])
        M.s([[a,b,1.7],[mx,my,3],[x,y,1]],h,{rand:2,h:a<34?.58:.52,glanz:[.42,g,.16]});
      M.s([[31,10,1.2],[27.4,13.6,1.5],[25,18.6,1.1],[25.6,23.6,.5]],h,{rand:1,h:.62,glanz:[.4,.24,.15]});M.s([[33,12,.9],[30.6,15.6,.9],[30,19,.5]],h,{rand:2,h:.52})}},
  kaela:{fem:1,auge:'weich',ey:28,
    hinten(M,h){M.k(32,21,18.4,16,h,{h:.4});HE_LOCKE(M,h,[[[[46,18,5],[50,32,5],[49,46,4.6],[51,62,2.4]],[.36,.16]],[[[18,18,5],[14,32,4.8],[15,46,4.6],[11.6,62,2]],[.36,.24],.56],[[[43,30,2.4],[45.4,44,3],[43,62,1.6]],0,.4],[[[21,30,2.2],[19,44,2.8],[21.4,62,1.4]],0,.46]])},
    vorn(M,h){
      HE_LOCKE(M,h,[[[[38,7.6,3],[46,11,4],[49.6,22,3],[48,34,2.4],[49.6,46,.8]],[.3,.28],.5],[[[37,7,2.6],[43.6,13,2.8],[46.6,22,2],[45.6,30,.7]],[.36,.22],.5],
        [[[37,6.4,3],[25,7.6,4.4],[16,17,3.4],[15,31,2.4],[16.6,45,.8]],[.3,.36],.58],[[[36.6,8,2.4],[27,12,3.6],[20,20.4,2.2],[18.4,31,.7]],[.36,.3],.58],[[[37,9,1.8],[31.6,14.4,2.4],[26.6,20.6,1.4],[25,24.6,.5]],[.36,.26],.56]]);
      M.ln(37,5,38,9,h[1]);
      const r=heRamp('#e8483c','#3a0a20');M.v([[45,20],[50,18.6],[50.4,23],[45.4,23.6]],r,{rand:1,h:.66});M.p(47,20,'#ffd878',2,2);M.p(47,20,'#ffffff')}},
  lyra:{fem:1,auge:'weich',ey:28,
    hinten(M,h){M.k(32,21.4,18.4,16,h,{h:.4});HE_LOCKE(M,h,[[[[46,18,4.6],[49.6,30,4.6],[48,42,4],[50,56,1.4]],[.36,.2]],[[[18,18,4.4],[14.4,28,4.2],[15.4,40,3.4]],[.36,.26],.56],[[[43,32,2],[44.6,42,2.4],[43,52,.8]],0,.4]])},
    vorn(M,h){
      HE_LOCKE(M,h,[[[[33.6,6.6,3],[43.6,8,4.2],[49.4,19,3.2],[48.4,32,2.2],[49.6,42,.7]],[.3,.32],.52],[[[34,8,2.4],[41.6,12.6,3],[46,21,2],[45,30,.7]],[.36,.24],.52],
        [[[32.4,6.4,3],[21.6,8,4.4],[15.4,19,3.2],[15.4,32,2.4],[14,42,1.6]],[.3,.38],.58],[[[31,8.4,2.4],[23.6,12.8,3],[19.4,21,2],[18.6,30,.7]],[.36,.3],.58]]);
      HE_LOCKE(M,h,[[[[33.4,8,1.8],[37,13.6,2.2],[37.6,18.4,1.2],[36,21.4,.5]],[.4,.24],.52],[[[31.6,8,2],[28.6,14,2.4],[25.6,19.6,1.2],[25,22.6,.5]],[.4,.3],.58]]);
      // geflochtener Zopf über der Schulter
      for(let i=0;i<5;i++){const x=14.4-i*.5,y=41+i*3.5;M.s([[x-2.6,y-1.4,1.1],[x,y+.6,2],[x+2.4,y+2.2,1]],h,{rand:1,h:.6});M.s([[x+2.8,y-1,1],[x+.6,y+1.4,1.6]],h,{rand:1,h:.5})}
      const g=heRamp('#4f9b62');M.k(12,58,3.4,1.6,g,{rand:1,h:.6});
      // weiße Blüte
      for(let i=0;i<5;i++){const a=i*1.257-.3;M.k(46+Math.cos(a)*2.6,14+Math.sin(a)*2.6,1.7,1.7,heRamp('#f4f0ff','#6a4a8a'),{h:.66})}M.k(46,14,1.3,1.3,heRamp('#ffc840'),{h:.6})}},
  brann:{auge:'klein',ey:29,breit:2,braue:1.5,
    hinten(M,h){M.k(32,21,18,14.6,h,{h:.36});for(const[a,b,x,y]of[[18,16,8,10],[17,22,6.6,20],[17,28,8.4,31],[46,16,56,9],[47,22,58,20],[47,28,56,32]])M.s([[a,b,4.4],[(a+x)/2,(b+y)/2,3],[x,y,.6]],h,{rand:1,h:.5,glanz:[.45,.16,.14]})},
    vorn(M,h){for(const[a,b,x,y,m]of[[18,16,10,7,1],[23,13,17.6,3,1],[29,12,27,.6,1],[35.6,12,38,.6,-1],[41,13,47.6,3,-1],[46,16,54,8,-1]])M.s([[a,b,4],[(a+x)/2+m,(b+y)/2,2.8],[x,y,.6]],h,{rand:1,h:a<34?.58:.5,glanz:[.4,.22,.14]});
      M.k(32,14,16,7,h,{h:.46});
      for(const[a,x,y]of[[19,17.6,22],[24,22,21],[29.4,29,20],[35,34,21.6],[40,42,20.6],[45,46.4,22.6]])M.s([[a+(a<32?2:-2),7.6,1.4],[a,11.6,2.6],[(a+x)/2,16,2],[x,y,.5]],h,{rand:2,h:a<34?.58:.5,glanz:[.4,.18,.14]});
      HE_LOCKE(M,h,[[[[17.4,17,2],[16,24,1.8],[17,32,.9]],0,.54],[[[46.8,17,2],[48,24,1.8],[47,32,.9]],0,.44]])}},
  cassian:{auge:'klar',ey:28,
    hinten(M,h){M.k(32,20.6,17.6,14.4,h,{h:.36});HE_LOCKE(M,h,[[[[46,16,3],[48.6,24,3],[46.6,33,.8]],0],[[[18,16,2.8],[15.6,24,2.6],[17.4,32,.8]],[.4,.18]]])},
    vorn(M,h){
      HE_LOCKE(M,h,[[[[46,14,2.2],[48.4,20,2.2],[46.8,29.6,.7]],0,.44],[[[18,14,2.2],[16,20,2.2],[17.4,29,.7]],[.4,.2],.54],
        [[[37,7,2.6],[45,7.4,3.8],[50,15,2.6],[49,21,.7]],[.4,.26],.5],[[[38,8,2.4],[43.6,12,2.8],[46,18,1.4],[45.4,22,.5]],[.4,.2],.5],
        [[[38,6.6,2.8],[27,4.4,4],[17.6,10.4,3.4],[14.6,19,.8]],[.42,.32],.58],[[[38,8,2.4],[29,8.4,3.4],[20.6,14,2.6],[18.4,21,.6]],[.4,.28],.58],[[[37.4,9,2],[32,12,2.6],[26,17,1.8],[24.4,21.6,.5]],[.4,.24],.56],[[[37.6,9.6,1.6],[35.4,14,1.8],[32,18.4,.6]],0,.52]])}},
  ivette:{fem:1,auge:'weich',ey:28,
    hinten(M,h){M.k(32,21,18.6,16,h,{h:.4});HE_LOCKE(M,h,[[[[46,16,5],[50,28,5.2],[47.6,40,4],[44,45,1]],[.4,.2]],[[[18,16,5],[14,28,5],[16.4,40,4],[20,45,1]],[.4,.28],.56]])},
    vorn(M,h){
      HE_LOCKE(M,h,[[[[46,12,3],[49.4,24,3],[48,37,2.4],[45,43,.7]],[.4,.24],.5],[[[18,12,3],[14.8,24,3],[16,37,2.4],[19,43,.7]],[.4,.34],.58]]);
      M.s([[17,14,3],[24,6.6,4],[32,5,4],[40,6.6,4],[47,14,3]],h,{h:.56,glanz:[.34,.24,.16]});
      for(let i=0;i<7;i++){const x=20+i*4;M.s([[32+(x-32)*.8,8,2.2],[x,15,2.5],[x+(x<32?-.3:.3),21.4-Math.abs(x-32)*.05,1.1]],h,{rand:2,h:.58-i*.012,glanz:[.52,.3-i*.02,.12]})}
      M.s([[15.6,15,1.2],[23,8.6,1.3],[32,7,1.3],[41,8.6,1.3],[48.4,15,1.2]],heRamp('#f4f1e6','#4a4468'),{rand:1,h:.62});
      const b=heRamp('#5aa0f0','#101850');M.v([[43,9],[48.6,7],[49.4,12],[44.4,13.4]],b,{rand:1,h:.7});M.p(45,9,'#ffffff');M.p(46,10,b[6])}},
  morla:{fem:1,auge:'schmal',ey:28,spott:1,mal:1,lippe:'#a03a58',
    hinten(M,h){M.k(32,22,18.4,16,h,{h:.4});for(const d of[-1,1])HE_LOCKE(M,h,[[[[32+d*13,18,5],[32+d*19,28,4.6],[32+d*16.4,38,4.8],[32+d*21,48,4.4],[32+d*18,62,2]],[.34,d<0?.26:.14],d<0?.56:.48],[[[32+d*11,30,2],[32+d*14,40,2.6],[32+d*11.4,50,2.4],[32+d*14,62,1]],0,d<0?.5:.42]])},
    vorn(M,h){HE_LOCKE(M,h,[[[[33,10,3],[43,14,3.8],[48.6,24,2.8],[46.6,34,2.2],[49.6,44,.8]],[.34,.22],.5],[[[31,10,3],[21,14,4],[15.4,24,3],[17.4,34,2.2],[14,45,.8]],[.34,.32],.58],[[[32,11,2],[26.4,16,2.6],[21.6,21.6,1.4],[20.4,27,.5]],[.36,.24],.58],[[[33,11,1.8],[38.6,15,2.2],[43.6,21,1.2],[44.4,25,.5]],[.4,.2],.5]])}},
  sigrun:{fem:1,auge:'klar',ey:28,narbe:1,
    hinten(M,h){M.k(32,20.6,17.8,14.6,h,{h:.38});HE_LOCKE(M,h,[[[[18,16,2.6],[15.6,25,2.4],[17.6,33,.8]],[.4,.2],.54]])},
    vorn(M,h){
      for(const[a,mx,my,x,y,g]of[[45,48.4,9,53,16,.14],[40,43.6,5,51.6,9,.2],[34.6,37,3,48,3.4,.26],[29,29,2.6,41,.4,.3],[23.6,21.6,5.4,32,1.4,.32],[19.6,16.4,10,25,3.6,.3]])
        M.s([[a,16.6-Math.abs(a-32)*.03,1.7],[mx,my,3],[x,y,1.2]],h,{rand:2,h:a<34?.58:.52,glanz:[.4,g,.16]});
      HE_LOCKE(M,h,[[[[18.4,15,1.8],[16.4,21,1.8],[17.4,29,.7]],0,.56]]);
      // Schläfenzopf links, schwerer Zopf rechts über der Schulter
      for(let i=0;i<7;i++)M.k(16.4+(i&1?.7:-.5),18+i*2.8,1.7,1.8,h,{rand:1,h:.6});M.v([[14.4,37.4],[18.6,37.4],[18.4,40],[14.6,40]],heRamp('#c08040'),{rand:1,h:.66});M.s([[16.6,41,1.2],[16,44.6,.5]],h);
      for(let i=0;i<8;i++){const x=49+Math.sin(i*.5)*2.4,y=17+i*4.4;M.s([[x-3.2,y-1.6,1.4],[x-.4,y+.8,2.4],[x+2,y+2.6,1.2]],h,{rand:1,h:.58});M.s([[x+3.4,y-1,1.3],[x+1,y+1.8,2]],h,{rand:1,h:.48})}
      const b=heRamp('#c08040');for(const y of[27,45])M.v([[46.6,y],[54,y],[54,y+2.6],[46.6,y+2.6]],b,{rand:1,h:.66})}},
  serana:{fem:1,auge:'schmal',ey:28,spott:1,lippe:'#c04048',
    hinten(M,h){M.k(32,21,18.4,16,h,{h:.4});HE_LOCKE(M,h,[[[[46,17,5],[50,29,4.8],[48,40,4],[54,49,.8]],[.36,.18]],[[[18,17,5],[14,29,4.6],[16,40,4],[9.6,49,.8]],[.36,.28],.56],[[[43,34,2],[45,42,2.2],[48.4,50,.6]],0,.42],[[[21,34,2],[19,42,2.2],[15.6,50,.6]],0,.5]])},
    vorn(M,h){
      HE_LOCKE(M,h,[[[[26,6.6,3],[38,5.4,4.4],[48.4,15,3.6],[49,28,2.4],[47,38,.8]],[.34,.3],.52],[[[26,8,2.6],[36,9.4,3.8],[44.4,17,2.6],[46,27,.7]],[.36,.28],.52],[[[26,9,2.2],[33,13,3],[38.4,19.6,1.8],[39.6,25,.6]],[.4,.26],.54],
        [[[25,6.6,2.8],[17,12,3.6],[14.6,24,2.8],[16.4,37,.8]],[.34,.34],.58],[[[25.4,8.4,2],[20.6,14,2.4],[18.4,22,1.4],[18.8,28,.5]],[.4,.26],.58]]);
      M.ln(25,5,26,9,h[1]);M.p(48,37,'#fff0a0');M.k(48,40,1.6,1.8,heRamp('#e0a92c'),{rand:1,h:.62})}},
  tarek:{auge:'klar',ey:28,narbe2:1,stoppel:1,
    hinten(M,h){M.k(32,20.6,18,14.6,h,{h:.38});HE_LOCKE(M,h,[[[[18,16,2.8],[15.4,24,2.8],[16.6,34,.9]],[.4,.2],.54],[[[46,18,3.4],[53,28,4],[54,42,4],[51,58,1.8]],[.4,.26],.54],[[[48,24,2],[57,34,2],[58,50,.7]],[.4,.2],.48]]);M.v([[46.6,24],[52,21.6],[53.4,25],[48,27.4]],heRamp('#6a4630'),{rand:1,h:.62})},
    vorn(M,h){
      for(const[a,mx,my,x,y,g]of[[46,49,10,53,18,.14],[41.6,45,5.6,52,12,.2],[37,39.6,4,49.6,6,.26],[32,33,3,44,2,.3]])M.s([[a,16,1.8],[mx,my,3.1],[x,y,1]],h,{rand:2,h:.54,glanz:[.42,g,.16]});
      HE_LOCKE(M,h,[[[[46.6,15,1.8],[48,21,1.9],[46.8,29,.7]],0,.46],[[[33,6,2.8],[23,5,4],[15.6,13,3.4],[14.6,25,2],[16.4,34,.6]],[.36,.32],.58],[[[33,8,2.4],[25.4,11,3.6],[20,19,2.8],[18.6,29,1.6],[20,36,.5]],[.38,.3],.58],[[[33.6,9,1.8],[29,14,2.2],[25.4,20,1.2],[24.6,25.6,.5]],[.4,.24],.56]])}}
};
HELD.port=function(o,ex,talk,blink){
  const id=heId(o),F=PFACE[id],HG=HELD.gesicht[id],G=Array.from({length:60},()=>Array(64).fill(null)),cx=32;
  const P=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<64&&y>=0&&y<60)G[y][x]=c},M=hePinsel(P,(x,y)=>!!(G[Math.round(y)]&&G[Math.round(y)][Math.round(x)]));
  const fem=HG.fem,kind=HG.kind,jaw=HG.breit||0,ey=HG.ey,hv=o.h||null,helm=hv&&hv.t==='helm',kap=hv&&hv.t==='kapuze',hut=hv&&hv.t==='hut',h=heHaar(o.hair),s=heHaut(o.skin),gold=heRamp('#e0a92c','#4a2010','#fffbe0');
  // Werkzeuge im alten Format für den Rüstungsschmuck aus waffen.js und die Zusätze (postF)
  const R=(x,y,w,hh,c)=>{for(let j=0;j<hh;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)};
  const D={P,R,G,o,F,ex,talk,blink,cx,Ln:(a,b,c,d,q,t)=>M.ln(a,b,c,d,q,t),
    E:(a,b,rx,ry,c,clip)=>{for(let y=Math.floor(b-ry);y<=b+ry;y++)for(let x=Math.floor(a-rx);x<=a+rx;x++)if(((x-a)/rx)**2+((y-b)/ry)**2<=1&&(!clip||clip(x,y)))P(x,y,c)},
    T:(ax,ay,bx,by,qx,qy,c)=>{const z=(px,py,x1,y1,x2,y2)=>(px-x2)*(y1-y2)-(x1-x2)*(py-y2);for(let y=Math.floor(Math.min(ay,by,qy));y<=Math.ceil(Math.max(ay,by,qy));y++)for(let x=Math.floor(Math.min(ax,bx,qx));x<=Math.ceil(Math.max(ax,bx,qx));x++){const u=x+.5,v=y+.5,a=z(u,v,ax,ay,bx,by),b=z(u,v,bx,by,qx,qy),d=z(u,v,qx,qy,ax,ay);if(!((a<0||b<0||d<0)&&(a>0||b>0||d>0)))P(x,y,c)}},
    sk:o.skin,skD:s[2],skDD:s[1],skL:s[5],hb:h[3],hs:h[2],hh:h[5],hdk:h[1]};
  const ar=o.a||{t:'tunic',c:'#777777'},c=ar.c||'#777777',r=(o.nf?heTuch:heRamp)(c),tr=heRamp(ar.trim||gbMix(c,'#1a1034',.4)),cape=ar.cape||o.cape;
  /* Kapuze, Umhang und Haare hinten */
  if(kap)M.k(32,26,23,24,(o.nf?heTuch:heRamp)(hv.c),{h:.32});
  if(cape&&!HG.ruest){const q=heRamp(cape);M.v([[3,52],[14,47],[50,47],[61,52],[64,61],[0,61]],q,{h:.5,tx:HE_FALTE})}
  if(helm&&!fem)HE_LOCKE(M,h,[[[[17,24,2.6],[15,32,2.4],[16.6,39,.7]],0],[[[47,24,2.6],[49,32,2.4],[47.4,39,.7]],0,.44]]);else{if(kap)M.schutz((x,y)=>Math.abs(x-cx)>17-(y>44?(y-44)*.4:0));HG.hinten(M,h,o,s);M.schutz()}
  /* Hals */
  for(let y=40;y<54;y++){const w=(kind?4.8:fem?5.6:7.4)+(y>47?(y-47)*1.1:0);for(let x=Math.ceil(cx-w);x<=cx+w;x++)P(x,y,heTon(s,.52-(x-cx)*.018-(y<46?.24-(y-42)*.03:0)))}
  /* Schultern: Oberkante fällt weich nach außen ab */
  const sb=kind?18:fem?25:28,ob=x=>47.4+Math.abs((x-cx)/sb)**2.2*7.4,off=ar.t==='robe'||ar.t==='leder'||ar.t==='tunic'||!ar.t;
  const stoff=(q,tx,h0=.62)=>{for(let x=cx-sb-3;x<=cx+sb+3;x++)for(let y=Math.ceil(ob(x));y<60;y++){if(off&&Math.abs(x-cx)<(fem?8:7)-(y-47)*.8)continue;P(x,y,heTon(q,h0-(x-cx)*.0075-(y-ob(x))*.018+(y-ob(x)<1?.14:0)+(tx?tx(x,y):0)))}};
  const kragen=(q,d=1)=>{for(const e of[-1,1])M.s([[cx+e*(fem?8:8.4),46.6,1.3],[cx+e*4.6,52,1.6],[cx+e*.4,58.6,1.2]],q,{rand:d,h:e<0?.6:.5})};
  if(HG.ruest)HG.ruest(M,{o,ar,ob,gold,P});
  else switch(ar.t){
    case 'platte':stoff(r,null,.5);M.k(32,58,12,9,r,{rand:1,h:.62});M.ln(33,50,33,59,r[1]);M.p(27,52,'#ffffff',3,1);M.p(26,53,r[6],2,2);
      for(const e of[-1,1]){M.k(cx+e*20,55,11,7,r,{rand:1,h:e<0?.64:.54});M.s([[cx+e*10,57,.9],[cx+e*20,58.6,1],[cx+e*30,57,.9]],tr,{h:.62});M.p(cx+e*20-4,50,'#ffffff',4,1);M.p(cx+e*20-6,51,r[6],3,1);for(const d of[-6,0,6])M.p(cx+e*20+d,56,r[1])}
      M.s([[22,48.4,1.6],[32,51,2],[42,48.4,1.6]],r,{rand:1,h:.62});M.ln(23,47,31,49,r[6]);
      if(ar.gold){M.k(32,56,3.6,3.6,gold,{rand:1,h:.62});M.p(31,55,'#ffffff',2,2);M.s([[22,50.4,.8],[32,53,.8],[42,50.4,.8]],gold,{h:.62})}
      if(ar.mond)for(const x of[11,50]){R(x,51,4,1,ar.mond);R(x-1,52,2,3,ar.mond);R(x,55,4,1,ar.mond)}break;
    case 'kette':stoff(r,(x,y)=>y&1?((x+(y>>1))&1?-.2:.1):-.04);
      if(ar.tab){const t=heRamp(ar.tab);M.v([[24,51],[40,51],[41,61],[23,61]],t,{rand:1,h:.64});M.s([[24.4,51,.7],[24,61,.7]],tr,{h:.62});M.s([[39.6,51,.7],[40,61,.7]],tr,{h:.5});M.ln(25,51,39,51,tr[4])}
      M.s([[21.6,47.6,1.8],[32,51.6,2.2],[42.4,47.6,1.8]],r,{rand:1,h:.62,tx:(x,y)=>(x+y)&1?-.1:.06});
      if(id==='cassian')for(const e of[-1,1]){M.k(cx+e*20,53.6,8.6,4.6,gold,{rand:1,h:e<0?.6:.5});for(let i=0;i<5;i++)M.s([[cx+e*(13+i*3.4),56,.9],[cx+e*(13.4+i*3.6),59.6,.8]],gold,{rand:1,h:.56});M.p(cx+e*20-3,51,'#fffbe0',3,1)}
      break;
    case 'leder':stoff(r,(x,y)=>gbZ(x>>1,y>>1)>.8?-.08:0);kragen(heRamp(gbMix(c,'#1a1034',.3)));
      M.s([[12,50.4,1.2],[24,56,1.5],[31,62,1.3]],heRamp(gbMix(c,'#1a0c14',.42)),{rand:1,h:.6});M.k(20,54,1.5,1.5,gold,{rand:1,h:.62});
      for(let y=50;y<60;y+=2){P(43,y,r[5]);P(44,y+1,r[1])}for(const e of[-1,1])for(let i=0;i<5;i++)P(cx+e*(16+i*3),Math.round(ob(cx+e*(16+i*3)))+3,r[i&1?1:5]);
      if(ar.studs)for(const[x,y]of[[12,55],[18,58],[46,52],[51,55],[48,58],[38,57],[25,59]]){M.k(x,y,1.2,1.2,heRamp('#c8ccd8'),{rand:1,h:.66})}break;
    case 'schuppe':for(let x=cx-sb-3;x<=cx+sb+3;x++)for(let y=Math.ceil(ob(x));y<60;y++){const q=(y-47)>>2,a=((x+(q&1)*3)%6+6)%6,b=(y-47)&3;P(x,y,heTon(r,.6-(x-cx)*.007-b*.1+(a===0?-.22:a<3?.08:0)))}
      M.s([[21.6,47.6,1.7],[32,51.6,2.1],[42.4,47.6,1.7]],gold,{rand:1,h:.54});if(ar.blatt)for(const[x,y]of[[8,54],[14,51],[20,50],[44,50],[50,51],[56,54]]){M.k(x,y,3,2,heRamp('#4a8a3a'),{rand:1,h:.62})}break;
    case 'robe':stoff(r,(x,y)=>Math.sin((x-cx)*.62+(x<cx?-1:1)*y*.16)*.1);M.k(32,56,3.4,6,heRamp(gbMix(c,'#1a1034',.14)),{h:.5});kragen(tr);
      for(const e of[-1,1])for(let i=0;i<4;i++)P(cx+e*(8-i*2)-(e>0?0:0),50+i*2.4,tr[6]);
      if(ar.sash)M.k(32,58,2,2.4,heRamp(ar.sash),{rand:1,h:.62});else{M.k(32,57.6,1.9,1.9,gold,{rand:1,h:.62});P(31,57,'#ffffff')}break;
    default:stoff(r);kragen(r)}
  ERD(ar,'p',D,ar);
  if(HG.leib)HG.leib(M,{o,r,gold,ob});
  if(o.scarf&&!HG.ruest){const q=heRamp(o.scarf,'#2a0a24');M.s([[17.6,51,2],[19,57,2.6],[17,62,2]],q,{rand:1,h:.56});M.ln(15,58,21,58,gold[4]);
    M.s([[19,45.6,2.4],[25,49.6,3],[33,50.6,3.2],[41,48.6,3],[45.6,45,2.2]],q,{rand:1,h:.56,glanz:[.35,.12,.14]});M.s([[21,48.6,.7],[29,51,.8],[38,51,.6]],q[1]);M.s([[24,46.6,.6],[33,48.4,.7],[42,46,.5]],q[5])}
  if(o.seal){M.k(32,56,3.6,3.6,gold,{rand:1,h:.6});for(let i=0;i<8;i++)P(32+Math.cos(i*.785)*5,56+Math.sin(i*.785)*5,gold[4]);M.p(31,55,'#fff6c0',2,2);P(33,57,gold[1])}
  /* Gesicht */
  const hw=y=>kind?(y<=35?(y<15?14.6-(15-y)*1.5:14.6):Math.max(2,14.6-Math.pow((y-35)/11,2)*12)):y<=34?(y<15?14-(15-y)*1.5:14+(jaw>1?1:0)-(fem&&y>28?(y-28)*.05:0)-(HG.schmal||0)):Math.max(2,14+(jaw>1?1:0)-Math.pow((y-34)/13,fem?1.45:1.75)*(fem?11.6:10.6-jaw)-(HG.schmal||0)*(1-Math.min(1,(y-34)/13)));
  if(!helm&&!(fem)){for(const e of[-1,1]){M.k(cx+e*15.4,31,2,3.6,s,{h:e<0?.52:.36});P(cx+e*15.4,31,s[1]);P(cx+e*15.4,32,s[2])}}
  for(let y=12;y<=(kind?45:47);y++){const w=hw(y);for(let x=Math.ceil(cx-w-.5);x<=cx+w-.5;x++){const a=(x+.5-cx)/w;
    let k=.545-a*.045-(a>.66?.09:0)-(a>.86?.1:0)-(a<-.93?.1:0)-(y>42?(y-42)*.028:0);
    if(y<20&&!HG.kahl)k-=(20-y)*.03;                                  // Schatten der Haare auf der Stirn
    if(((x-24)/5)**2+((y-36)/3)**2<1)k+=.05;                 // Licht auf der Wange
    if(((x-29)/7)**2+((y-23)/2.4)**2<1&&!helm)k+=.05;        // Licht auf der Stirn
    if(jaw&&y>35&&Math.abs(a)>.5&&Math.abs(a)<.75)k-=.05;
    P(x,y,heTon(s,k))}}
  // Augenhöhlen und Nase
  for(const e of[-1,1])for(let i=0;i<7;i++)P(cx+(e>0?4:-5)+e*i,ey-1,s[2]);
  M.p(33,ey+3,s[2],1,4);M.p(31,ey+3,s[5],1,4);M.p(31,ey+7,s[6],2,1);P(33,ey+7,s[2]);P(34,ey+8,s[2]);M.p(31,ey+9,s[1]);P(33,ey+9,s[1]);P(32,ey+9,s[2]);
  if(!fem){P(34,ey+7,s[2]);P(33,ey+6,s[1])}
  const rot=gbMix(o.skin,'#e8506a',.34);
  if(HG.alt){for(const e of[-1,1]){M.s([[cx+e*7,ey+8,.5],[cx+e*9,ey+11,.6],[cx+e*9.4,ey+14,.5]],s[2]);M.ln(cx+e*5,ey+6,cx+e*10,ey+6,s[2]);if(HG.alt>1){M.ln(cx+e*12,ey+4,cx+e*13,ey+6,s[1]);M.ln(cx+e*12,ey+1,cx+e*13,ey,s[2]);M.ln(cx+e*11,ey+10,cx+e*12,ey+13,s[2])}}if(HG.alt>1){M.ln(26,ey-8,38,ey-8,s[2]);M.ln(28,ey-10,36,ey-10,s[2])}}
  if(HG.haut)HG.haut(M,{s,ey,hw,P,ex});
  if((fem&&!(HG.alt>1))||kind||ex==='freundlich')for(const[x,w]of[[20,4],[41,4]]){M.p(x,ey+8,rot,w,1);M.p(x+1,ey+9,gbMix(o.skin,rot,.6),w-1,1)}
  if(F.freck)for(const[x,y]of[[21,36],[23,37],[25,36],[27,37],[37,37],[39,36],[41,37],[43,36]])P(x,y,gbMix(o.skin,'#a04a20',.42));
  const na=gbMix(o.skin,'#8a2434',.46),nl=s[5];
  if(HG.narbe){M.ln(27,ey+4,36,ey+6,na);M.ln(28,ey+5,34,ey+6,nl);P(29,ey+3,na);P(33,ey+7,na)}
  if(HG.stoppel)for(let y=38;y<=46;y++)for(let x=18;x<46;x++)if((x+y)%2===0&&Math.abs(x-cx)<hw(y)-1&&(y>42||Math.abs(x-cx)>8))P(x,y,gbMix(G[y][x]||o.skin,'#6a6470',.26));
  /* Augen */
  const tpl=HE_AUGE[HG.auge],ir=o.wolfX&&o.wolfX.klaue?o.wolfX.iris:o.seal&&!HG.augfest?'#d08a18':F.iris,K=heHell(o.hair)>.6?'#3a1c1c':'#1e101c',H=tpl.length,lw=H-(HG.auge==='klein'||HG.auge==='klar'?1:2)-1;
  const C={K,k:s[1],l:s[1],W:'#fbf6f4',w:'#d0c4d4',D:gbMix(ir,'#0c0818',.55),I:ir,L:gbMix(ir,'#fff8d8',HG.auge==='fein'?.62:.42),R:gbMix(ir,'#0c1838',.6),u:gbMix(K,o.skin,.36),J:gbMix(ir,'#e8fff8',.3),P:o.wolfX&&o.wolfX.klaue?'#3a1404':o.seal&&!HG.augfest?'#4a2004':HG.augfest?'#0c3a5c':'#0c0814'};
  const wt=HG.auge==='fein'||HG.auge==='weich'||HG.auge==='rund'||HG.auge==='schmal'?2:1; // so viele Zeilen gehören zum oberen Lid
  const lid=q=>ex==='ernst'?1:ex==='wuetend'?(q<3?2:1):ex==='traurig'?(q>4?1:0):0;
  for(const e of[1,-1]){const ax=e>0?cx+3:cx-4,y0=ey-1;
    if(blink){for(let q=0;q<9;q++)P(ax+e*q,y0+H-3+(q===0||q>6?-1:0),K);for(let q=2;q<7;q++)P(ax+e*q,y0+H-2,s[2]);if(fem)P(ax+e*9,y0+H-5,K);continue}
    for(let q=0;q<10;q++){const l=lid(q),u=ex==='freundlich'?1:0;
      for(let y=wt;y<H;y++){const ch=tpl[y][q];if(ch==='.'||y<wt+l)continue;if(u&&y===H-2&&ch!=='K'){P(ax+e*q,y0+y,C.k);continue}if(u&&y===H-1)continue;P(ax+e*q,y0+y,C[ch])}
      for(let y=0;y<wt;y++){const ch=tpl[y][q];if(ch==='k'&&!l)P(ax+e*q,y0+y,C.k);if(ch==='K'){if(l&&y===wt-1)for(let i=1;i<=l;i++)P(ax+e*q,y0+y+i-(i<l?1:0),i<l?s[2]:K);P(ax+e*q,y0+y+l,K)}}}
    // Glanzlicht liegt in beiden Augen links oben
    const gx=e>0?ax+(HG.auge==='klein'?3:3):ax-4,gy=y0+wt+1+(ex==='wuetend'?1:0);P(gx,gy,'#ffffff');if(HG.auge==='fein'){if(ex!=='wuetend')P(gx+2,gy+2,C.L)}else if(HG.auge!=='klein'&&ex!=='wuetend'&&ex!=='ernst'){P(gx,gy-1,'#ffffff');P(gx+3,gy+1,C.L)}
    if(ex==='traurig'&&e<0){P(ax-2,y0+H,'#bfe8ff');P(ax-2,y0+H+1,'#7ac0f0');P(ax-2,y0+H+2,'#ffffff')}
  }
  /* Mund */
  const my=ey+(kind?11:13),lp=HG.lippe||(fem?gbMix(o.skin,'#d03a50',.5):gbMix(o.skin,'#8a2a34',.38)),ld=gbMix(lp,'#3a0a1a',.55),mi='#5a1424',zn='#fff6ee',B=(rows,ox)=>rows.forEach((z,y)=>{for(let x=0;x<z.length;x++){const q={M:ld,O:mi,T:zn,l:lp,h:gbMix(lp,'#ffffff',.35),r:'#d86a78',s:s[2]}[z[x]];if(q)P(cx+ox+x,my+y,q)}});
  const MO={neutral:[['..ll.ll..','.MMMMMM..','..lhhl...'],-4],freundlich:[['M.......M','.MMMMMMM.','..lhhll..','...ss....'],-4],ernst:[['.MMMMMMM.','..lhhl...'],-4],traurig:[['...MMM...','.MM.ll.M.','...ss....'],-4],wuetend:[['.MMMMMMM.','MTTTTTTTM','.MTTTTTM.','..MMMMM..'],-4]};
  const MT={neutral:[['..MMMMM..','..OOOOO..','..lOrOl..','...lhl...'],-4],freundlich:[['MMMMMMMMM','.OTTTTTO.','.lOrrrOl.','..lhhll..'],-4],ernst:[['..MMMMM..','..OOOOO..','..lhhl...'],-4],traurig:[['...MMM...','..MOOOM..','..lOOOl..','...lh....'],-4],wuetend:[['.MMMMMMM.','MTTTTTTTM','MOOrrrOOM','.OTTTTTO.','..MMMMM..'],-4]};
  if(HG.spott){MO.neutral=[['..ll.ll.M','.MMMMMMM.','..lhhl...'],-4];MO.freundlich=[['........M','M.ll.llMM','.MMMMMMM.','..lhhl...'],-4]}
  if(!fem){for(const t of[MO,MT])for(const q in t)t[q][0]=t[q][0].map(z=>z.replace(/h/g,'l'));MO.neutral=[['.MMMMMM..','...ss....'],-4];MO.ernst=[['.MMMMMM..','...ss....'],-4]}
  // Brann: Vollbart aus einzelnen Strähnen, der Mund bleibt frei
  const m=(talk?MT:MO)[ex]||MO.neutral;
  if(HG.bart)HG.bart(M,{o,b:heHaar(o.beard||o.hair),my,hw,offen:talk||ex==='wuetend'});
  else if(o.beard&&!HG.ohneBart){const b=heHaar(o.beard),frei=(x,y)=>Math.abs(x-cx)<=4&&y>=my&&y<=my+(talk||ex==='wuetend'?3:1);M.schutz(frei);
    M.k(32,42.6,14,9.6,b,{h:.44,wo:(x,y)=>y>=36&&(Math.abs(x-cx)>9||y>=my-2)&&Math.abs(x-cx)<=hw(Math.min(46,y))+.6});
    for(const e of[-1,1]){M.s([[cx+e*14.4,29,1.4],[cx+e*13.6,37,2.6],[cx+e*9,45,3],[cx+e*3.4,51,1.4]],b,{rand:2,h:e<0?.56:.44,tx:(x,y)=>(x+y*2)%5===0?-.16:0});M.s([[cx+e*8,44,2],[cx+e*5,49,2],[cx+e*2,55,.6]],b,{rand:2,h:e<0?.58:.46})}
    M.s([[32,46,2.6],[32,51,2],[32.4,56.6,.6]],b,{rand:2,h:.54});
    for(const e of[-1,1])M.s([[cx+e*.6,my-2.4,1.5],[cx+e*5,my-1.4,1.7],[cx+e*8.4,my+1.6,.8]],b,{rand:1,h:e<0?.6:.5});M.schutz()}
  B(m[0],m[1]);
  if(F.mole||HG.mal)P(40,ey+12,'#5a2a30');
  /* Haare vorn und Kopfbedeckung */
  if(!helm){if(kap)M.schutz((x,y)=>Math.abs(x-cx)>17||y<12);HG.vorn(M,h,o);M.schutz()}
  else{HE_LOCKE(M,h,[[[[22,21,2.4],[20.6,24,1.6],[19.6,28,.5]],0,.56],[[[42,21,2.4],[43.4,24,1.6],[44.4,28,.5]],0,.46],[[[30,21,2],[27,24,1.4],[26,27.4,.5]],0,.56]]);
    if(fem)for(const e of[-1,1])M.s([[cx+e*16,36,2.6],[cx+e*17,46,2.4],[cx+e*15,57,.8]],h,{rand:2,h:e<0?.58:.46})}
  /* Brauen liegen über den Haaren */
  const bq=HG.brauF?HG.brauF:heHell(o.hair)<.3?h[0]:heHell(o.hair)>.6?gbMix(h[1],'#5a2a10',.35):h[1],by=ey-4.4,bd={neutral:[0,-.6],freundlich:[-1,-1.4],ernst:[1.4,-.4],traurig:[-2,1],wuetend:[2.4,-2]}[ex]||[0,0],bw=HG.braue||(fem?.55:.95);
  if(!helm||id!=='x')for(const e of[-1,1])M.s([[cx+(e>0?3.6:-4.6),by+bd[0]+.4,bw],[cx+(e>0?8.4:-9.4),by+(bd[0]+bd[1])/2-.8,bw],[cx+(e>0?13:-14),by+bd[1]+.8,.5]],bq);
  if(ex==='wuetend'){P(31,ey-3,s[1]);P(33,ey-3,s[1]);P(31,ey-2,s[2]);P(33,ey-2,s[2])}
  if(id==='brann'){M.ln(22,ey-7,25,ey+5,na);M.ln(23,ey-7,25,ey+1,nl);M.p(22,ey-4,s[3],2,1)}
  if(HG.narbe2){M.ln(39,ey-5,41,ey-2,na);M.ln(41,ey+6,42,ey+10,na);P(42,ey+6,nl);P(43,ey+9,nl)}
  if(hv)HG.hut?HG.hut(M,hv,h,o,D):hePortHut(M,D,hv,o);
  EHD(hv,'p',D,hv);
  if(F.postF)F.postF(D);
  return portOutline(G);
};
function hePortHut(M,D,hv,o){
  const c=hv.c,r=(o.nf?heTuch:heRamp)(c),gw=hv.wings,g=gw?heRamp(gw,'#4a2010','#fffbe0'):r,cx=32;
  if(hv.t==='helm'){
    if(hv.mond)for(const e of[-1,1])M.s([[cx+e*3,7,2],[cx+e*13,7.6,2.8],[cx+e*20,3,1.8],[cx+e*21,-2,.6]],g,{rand:1,h:e<0?.64:.54});
    else if(hv.geweih){const q=heRamp(hv.geweih);for(const e of[-1,1]){M.s([[cx+e*14,13,1.8],[cx+e*21,8,1.6],[cx+e*25,1,1.2],[cx+e*25,-3,.6]],q,{rand:1,h:e<0?.62:.5});M.s([[cx+e*21,8,1.2],[cx+e*29,5.6,.6]],q,{rand:1});M.s([[cx+e*18,10,1.2],[cx+e*17.4,2,.6]],q,{rand:1})}}
    else if(gw)for(const e of[-1,1])for(const[a,b,x,y]of[[17,17,26,13],[16,14,28,7],[15,11,29,1]])M.s([[cx+e*a,b,2],[cx+e*(a+x)/2,(b+y)/2,2.2],[cx+e*x,y,.6]],g,{rand:1,h:e<0?.62:.5});
    M.k(cx,20,19,16,r,{rand:1,h:.56,wo:(x,y)=>y<=21});M.s([[23,8.4,1.2],[19,13,1.4],[17.4,18,.8]],r[6]);M.s([[33,4.4,1],[34.6,12,1.3],[34.6,20,1]],r,{rand:1,h:.62});M.ln(41,7,47,15,r[1]);
    for(const e of[-1,1])M.v([[cx+e*19,23],[cx+e*14,23],[cx+e*13.6,32],[cx+e*15.4,40],[cx+e*18.6,39]],r,{rand:1,h:e<0?.62:.46});
    M.v([[30.6,22],[34,22],[33.4,33],[31.4,33]],r,{rand:1,h:.62});
    M.s([[13.6,21.6,1.5],[32,22.6,1.7],[50.4,21.6,1.5]],g,{rand:1,h:.6});for(const x of[17,23,29,35,41,47])M.p(x,21,gw?'#fffbe0':r[6]);
    if(gw){M.k(cx,14,3.4,3.4,g,{rand:1,h:.62});M.p(31,13,'#ffffff',2,2)}
    if(hv.geweih)for(const[x,y]of[[25,17],[39,17],[21,18]])M.k(x,y,3,1.8,heRamp('#4a8a3a'),{rand:1,h:.62})}
  else if(hv.t==='kapuze'){
    for(const e of[-1,1])M.s([[cx+e*15,10,4],[cx+e*19,24,3.8],[cx+e*18.6,37,4],[cx+e*17,48,4.4],[cx+e*9,55,2]],r,{rand:1,h:e<0?.6:.44,glanz:[.3,.12,.16]});
    M.k(cx,21.6,21,18.6,r,{h:.56,wo:(x,y)=>y<=14+Math.abs(x-cx)*.12});
    M.s([[17.6,24,.8],[18.4,16,.9],[24,13.6,.9],[32,13,1],[40,13.6,.9],[45.6,16,.9],[46.4,24,.8]],r[1]);M.s([[20,9,.7],[27,5.4,.8],[34,5,.6]],r[5]);M.k(32,50.4,2,2,heRamp('#c0a050'),{rand:1,h:.62})}
  else if(hv.t==='reif'){M.s([[14.4,17.4,1],[23,15,1.1],[32,14.2,1.2],[41,15,1.1],[49.6,17.4,1]],r,{rand:1,h:.66});M.s([[29,14,.8],[32,17.4,1.1],[35,14,.8]],r,{rand:1,h:.64});M.k(32,14.6,2,2.4,heRamp('#4ac0f8','#102060'),{rand:1,h:.62});M.p(31,13,'#ffffff')}
  else if(hv.t==='krone'){M.s([[15,14,2.4],[32,16,2.6],[49,14,2.4]],r,{rand:1,h:.6});for(const[x,y]of[[16,5],[24,3],[32,1],[40,3],[48,5]]){M.v([[x-2.4,13],[x+2.4,13],[x,y]],r,{rand:1,h:.66});M.p(x,y,'#ffffff')}M.k(32,14,2,2,heRamp('#c8342c'),{rand:1})}
  else if(hv.t==='hut'){const q=heRamp(gbMix(c,'#6a4aa0',.18),'#08040f','#c8a8f0');
    M.s([[32,8,13],[35,-2,9],[40,-10,5]],q,{rand:1,h:.54,glanz:[.3,.1,.2]});M.s([[42,2,2],[52,3,2.6],[57,10,.8]],q,{rand:1,h:.5});
    M.k(32,13,28,4.6,q,{rand:1,h:.56});M.k(32,15.4,22,2.4,q[0]);M.s([[6,12.6,.6],[18,10,.7],[32,9.4,.6]],q[5]);
    M.s([[19,9.4,1.3],[32,10.8,1.6],[45,9.4,1.3]],heRamp('#8a5ac8'),{rand:1,h:.58});
    if(!hv.k){M.k(32,8.6,3,3,heRamp('#ffd860','#6a3a10'),{rand:1,h:.62});M.k(33.4,7.8,2.2,2.2,q[2]);M.k(57,12,1.5,1.5,heRamp('#ffd860','#6a3a10'),{rand:1,h:.62})}}
}

// Nox: Kopf von vorn, dichtes schwarzes Fell, bernsteinfarbene Augen
wolfPort=function(o,ex,talk,blink,P0,R,E,T,Ln){
  const G=P0.G,P=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<64&&y>=0&&y<60)G[y][x]=c},M=hePinsel(P,(x,y)=>!!(G[Math.round(y)]&&G[Math.round(y)][Math.round(x)])),cx=32;
  const f=heRamp('#322d42','#07050c','#a8a4dc'),b=heRamp('#4e486a','#100c1a','#ccc8f4'),d=heRamp('#1e1a2a','#05040a','#7a76a8'),in_=heRamp('#6e4052','#1a0a18'),K='#06040a';
  const ar=o.a&&o.a.t==='wolf'?o.a:{},ac=ar.c?heRamp(ar.c):null,tr=heRamp(ar.trim||'#e0a92c','#4a2010','#fffbe0'),hv=o.h||null,sad=ex==='traurig',ang=ex==='wuetend',ser=ex==='ernst',fr=ex==='freundlich';
  const bs=(l,q,h0)=>{for(const[x0,y0,x1,y1,w]of l)M.s([[x0,y0,w],[(x0+x1)/2+(x0<32?-.6:.6),(y0+y1)/2,w*.8],[x1,y1,.5]],q,{rand:1,h:h0+(x0<32?.05:-.05),glanz:[.4,.12,.16]})};
  // Brust und Halskrause
  M.k(cx,62,26,16,f,{h:.4});bs([[10,46,3,58,3.4],[54,46,61,58,3.4],[14,50,9,62,3.4],[50,50,55,62,3.4],[20,52,17,63,3.4],[44,52,47,63,3.4],[27,54,26,64,3.2],[37,54,38,64,3.2]],f,.52);
  if(ac){M.v([[8,55],[22,52],[42,52],[56,55],[60,61],[4,61]],ac,{rand:1,h:.6});M.s([[8,54.6,1.1],[20,52.6,1.3],[32,56,1.4],[44,52.6,1.3],[56,54.6,1.1]],tr,{rand:1,h:.6});M.k(cx,56.4,3,3,tr,{rand:1,h:.62});M.p(31,55,'#ffffff',2,1);for(const x of[14,50]){M.k(x,57.6,1.4,1.4,ac,{rand:1,h:.72})}
    if(ar.mond)M.k(33.4,55.6,2.2,2.2,ac[1]);if(ar.blatt)for(const x of[20,44])M.k(x,56,3.4,1.8,heRamp('#4a8a3a'),{rand:1,h:.62})}
  // Ohren; bei Trauer angelegt
  const ey=sad?8:0,es=sad?5:0;
  for(const e of[-1,1]){M.v([[cx+e*21,23],[cx+e*5,14],[cx+e*(17+es),1+ey]],e<0?f:d,{rand:1,h:e<0?.62:.56});M.v([[cx+e*17.6,19],[cx+e*9,14.6],[cx+e*(16+es*.8),6.4+ey]],in_,{h:e<0?.56:.44});bs([[cx+e*9,16,cx+e*(14+es*.4),9+ey*.6,1.4],[cx+e*13,18,cx+e*(16+es*.4),12+ey*.5,1.2]],b,.46)}
  // Wangenfell und Schädel
  bs([[17,26,4,35,4],[47,26,60,35,4],[17,32,6,42,4],[47,32,58,42,4],[20,38,12,48,3.6],[44,38,52,48,3.6]],f,.56);
  M.k(cx,26,16,13.4,f,{h:.52,tx:(x,y)=>gbZ(x,y>>1)>.8?-.1:gbZ(x,y>>1)<.12?.09:0});M.k(26,36,8.6,8.6,f,{h:.54});M.k(38,36,8.6,8.6,f,{h:.44});
  // Stirn, Nasenrücken und helle Brauenflecken
  for(const x of[-4.6,-2.2,2.2,4.6])M.s([[cx+x*1.6,15,1],[cx+x,20,1.5],[cx+x*.6,27,.7]],b,{h:.48-x*.02});
  M.s([[cx,17,1.8],[cx,26,2.6],[cx,34,3.4],[cx,39,3.6]],b,{h:.52,glanz:[.6,.16,.2]});for(const e of[-1,1])M.k(cx+e*8.6,22.6,2.6,1.4,b,{h:e<0?.66:.56});
  // Schnauze
  M.k(cx-3.6,42.6,5.4,4.6,b,{h:.5});M.k(cx+3.6,42.6,5.4,4.6,b,{h:.42});M.k(cx,41,3.6,4,b,{h:.5});M.k(cx,48.4,5,2.6,f,{rand:1,h:.5});
  M.k(cx,38.4,4.2,2.7,heRamp('#1c1826',K,'#c8c8e8'),{rand:1,h:.5});M.p(29,37,'#a8a4c8',2,1);P(30,39,K);P(34,39,K);
  for(const[x,y]of[[26,42],[28,44],[25,44],[38,42],[36,44],[39,44]])P(x,y,f[1]);
  if(ang){M.v([[24,43],[40,43],[38,50],[26,50]],'#3a0a14');M.k(cx,49.4,4,1.6,'#a83a4a');for(const[x,h]of[[25,4],[28,2],[31,2],[34,2],[37,2],[39,4]])M.v([[x-1,43],[x+1.4,43],[x+.2,43+h]],'#fff6ea');for(const x of[28,36])M.v([[x-1,51],[x+1.4,51],[x,47.6]],'#fff6ea');for(const e of[-1,1]){M.ln(cx+e*4,34,cx+e*8,37,f[0]);M.ln(cx+e*5,32,cx+e*9,34,f[1])}}
  else if(talk||fr){M.k(cx,46.6,4.6,talk?3:2.2,'#3a0a14');M.k(cx+.4,48.6,2.8,talk?3:2.4,heRamp('#d8606e','#5a1024'),{h:.6});M.ln(cx,47,cx,50,'#a83a4a');M.ln(24,43,28,45,K);M.ln(40,43,36,45,K);P(27,45,'#fff6ea');P(37,45,'#fff6ea')}
  else{M.ln(cx,41,cx,45,K);M.s([[cx,45.6,.5],[28,46.6,.6],[25,sad?47.4:45,.5]],K);M.s([[cx,45.6,.5],[36,46.6,.6],[39,sad?47.4:45,.5]],K)}
  if(hv){const c=heRamp(hv.c||'#b8bcc8');M.v([[25.6,11],[38.4,11],[36,24],[33.4,34],[30.6,34],[28,24]],c,{rand:1,h:.62});M.ln(32,13,32,32,c[5]);M.ln(33,13,33,32,c[1]);M.s([[25.8,11.4,1],[32,10,1.2],[38.2,11.4,1]],tr,{rand:1,h:.62});M.v([[30.4,10],[33.8,10],[32,3]],tr,{rand:1,h:.64});M.k(cx,18,2.4,2.4,tr,{rand:1,h:.62});M.p(31,17,'#ffffff');
    if(hv.mond)for(const e of[-1,1])M.s([[cx+e*2,10,1.4],[cx+e*7,8.6,1.6],[cx+e*9.4,3,.5]],heRamp(hv.mond),{rand:1,h:.66});
    if(hv.geweih)for(const e of[-1,1]){const q=heRamp(hv.geweih);M.s([[cx+e*4,12,1.3],[cx+e*8,5,1.2],[cx+e*8,-1,.5]],q,{rand:1,h:.62});M.s([[cx+e*7.4,6,.9],[cx+e*13,3,.5]],q,{rand:1,h:.6})}}
  // Augen: mandelförmig, dunkel umrandet
  for(const e of[-1,1]){const x=cx+e*10;
    if(blink){M.s([[x-e*4,30.4,.5],[x,31,.7],[x+e*4,28.6,.5]],K);continue}
    M.v([[x-e*5.4,31.4],[x-e*2,26],[x+e*3,25],[x+e*5.6,27],[x+e*2,31.6],[x-e*3,32.6]],K);
    const z=ang||ser?1:0;M.v([[x-e*4,31],[x-e*1.4,27+z],[x+e*2.4,26+z],[x+e*4.4,27.4],[x+e*1.4,31],[x-e*2.4,31.6]],heRamp('#f0a820','#7a3208','#fff8b0'),{glatt:1,h:.66});
    M.k(x,29,1.2,1.7,K);P(x-1,27+z,'#ffffff');P(x+1,30,'#ffe890');
    if(ang)M.s([[x-e*5.4,28,.9],[x,25.4,1],[x+e*5,23.4,.6]],f[0]);else if(ser)M.s([[x-e*5,26.4,.7],[x,25,.8],[x+e*5,24.8,.5]],f[0]);else if(sad)M.s([[x-e*5,23.8,.6],[x,24.6,.8],[x+e*5,27,.5]],f[0])}
  return portOutline(G);
};

/* ---------- Fertige Bilder zwischenspeichern, damit alles auch auf dem Handy flüssig läuft ---------- */
const HE_PC=new Map();
{const alt=portMake;portMake=function(o,ex,talk,blink){
  const id=heId(o);if(!HELD.gesicht[id]&&id!=='wolf')return alt(o,ex,talk,blink);
  const key=JSON.stringify([o,ex||'neutral',talk?1:0,blink?1:0]);let G=HE_PC.get(key);
  if(!G){if(HE_PC.size>160)HE_PC.clear();HE_PC.set(key,G=alt(o,ex||'neutral',talk,blink))}return G}}
// Kampffigur: Haltung einmal malen, das Pulsieren von Siegel und epischer Ausrüstung kommt jedes Mal frisch darüber
{const alt=fig;fig=function(o,x,y,s,opt={}){
  if(!opt.hd||opt.shadow||!(HELD.haar[o.pid]||o.wolf)||s!==Math.round(s))return alt(o,x,y,s,opt);
  const P=hdBuild(o),key=s+(opt.flip?'f':'')+(opt.tint||'');let m=GB_FERTIG.get(P);if(!m)GB_FERTIG.set(P,m={});
  let b=m[key];if(!b){let x0=0,y0=0,x1=24,y1=32;for(const p of P){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]+p[2]);y1=Math.max(y1,p[1]+p[3])}
    if(opt.flip)[x0,x1]=[24-x1,24-x0];x0-=2;y0-=2;x1+=2;y1+=2;
    const c=document.createElement('canvas');c.width=(x1-x0)*s;c.height=(y1-y0)*s;alt(o,-x0*s,-y0*s,s,{hd:1,flip:opt.flip,tint:opt.tint,ctx:c.getContext('2d'),still:1});b=m[key]={c,x:x0*s,y:y0*s}}
  const z=opt.ctx||g;z.save();if(opt.alpha!=null)z.globalAlpha=opt.alpha;z.imageSmoothingEnabled=false;z.drawImage(b.c,Math.round(x+b.x),Math.round(y+b.y));z.restore();
  if(!opt.tint&&(o.seal||[o.w,o.a,o.h].some(v=>v&&v.glow)))alt(o,x,y,s,{...opt,nurPuls:1})}}
