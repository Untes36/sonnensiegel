// Sunseal · Zweite Gestalt: Schwer verletzte Bosse verändern sich sichtbar, sobald ihre zweite (oder dritte) Phase beginnt
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach haselstory.js, vor bewegung.js: dort werden die Striche mitgeschrieben).
// Nur Aussehen: Wann eine Phase beginnt und wie stark sie macht, steht in kampf.js (phaseCheck, bossPhase) und aurelian.js.
//
// Ein neuer Boss braucht einen Eintrag in ZG (Schlüssel = Name in EN):
//   lk    neues Aussehen: Angaben, die das alte überschreiben, oder eine Funktion(e) dafür
//   bild  Name in ZG_BILD (hinten und vorn um die Figur gemalt, ton färbt sie um); ohne Angabe der Name des Bosses
//   c     drei Farben für Verwandlung, Schein und Funken
// Fehlt der Eintrag, bleibt der Boss wie er ist und bekommt nur den Schein.
//
// Wen das Siegel zum Ungeheuer macht (ZG_WAHN), der wird unter dem Siegel erst jetzt wirklich eines. Ohne Siegel und beim Flackern
// sieht man dieselbe Stelle, wie sie ist: ein müder, verletzter Mensch.

/* ---------- Pinselhilfen ---------- */
const zgMal=()=>gbMal(1,200,172,102,100);
const ZG_F={feuer:['#a8280c','#ff8420','#ffe88a'],gold:['#b87818','#ffc83a','#fffbd8'],nacht:['#2a1450','#7a40c8','#d8b0ff'],blut:['#5a0818','#d82038','#ff9a90'],geist:['#14604c','#4ae0a0','#e0fff0'],eis:['#2a68b0','#8adcff','#ffffff'],moor:['#2a5a18','#8ae03a','#f0ffb0'],mond:['#4a4a98','#a8b0ff','#ffffff'],glut:['#6a1408','#e84818','#ffc050']};
const ZG_S={r:gbRamp('#4a2a6e','#08030f','#c090ff'),f:gbRamp('#2e1a4a','#05020a','#8a5cc8'),h:gbRamp('#6a5288','#0c0618','#e0c8ff'),k:gbRamp('#d8ccd8','#2a1838','#ffffff')};
// Flammenzunge: drei Lagen, die Spitze schwankt mit q (0 oder 1)
function zgZunge(M,x,y,h,w,P,q=0,nei=0){const s=(q?1:-1)*h*.07;for(const[i,k,a]of[[0,1,1],[1,.72,.66],[2,.42,.32]])M.kette([[x,y,w*a],[x+s+nei*h*.3*k,y-h*.5*k,w*a*.72],[x-s*.6+nei*h*k,y-h*k,.5]],P[i],null,0)}
// leuchtender Riss: dunkler Rand, heller Kern
function zgRiss(M,l,P,w=2){for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],P[0],w);for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],P[1],1);for(const p of l.slice(1,-1))M.p(p[0],p[1],P[2])}
// Kristall oder Dorn von x,y nach a,b
function zgZacke(M,x,y,a,b,w,ra){const n=Math.hypot(a-x,b-y)||1,u=-(b-y)/n*w,v=(a-x)/n*w;M.v([[x-u,y-v],[x+(a-x)*.35-u*1.1,y+(b-y)*.35-v*1.1],[a,b],[x+(a-x)*.3+u,y+(b-y)*.3+v],[x+u,y+v]],ra);M.ln(x-u*.3,y-v*.3,x+(a-x)*.8,y+(b-y)*.8,ra[6]||ra)}
function zgAuge(M,x,y,r,c='#ff3a5c'){M.k(x,y,r+1,r+.9,'#08030f',null,0);M.k(x,y,r,r*.9,c,null,0);M.p(x-.4,y-.6,'#ffffff')}
function zgRing(M,x,y,r,P,n=40,v=.34){for(let i=0;i<n;i++){const w=i/n*6.283;M.k(x+Math.cos(w)*r,y+Math.sin(w)*r,1.5,1.5,P[0],null,0)}for(let i=0;i<n*2;i++){const w=i/n*3.1416;M.p(x+Math.cos(w)*r,y+Math.sin(w)*r,(i*v)%1<.5?P[1]:P[2])}}
const zgFunken=(M,l,P,q)=>{for(const[a,b,n=1.3]of l){M.k(a,b-(q?2:0),n+.8,n+.8,P[0],null,0);M.k(a,b-(q?2:0),n,n,P[1],null,0);M.p(a,b-(q?2:0),P[2])}};
const zgKette=(M,l,ei)=>{for(let i=0;i<l.length-1;i++){const[a,b]=l[i],[c,d]=l[i+1],n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/3.6));for(let j=0;j<n;j++){const x=a+(c-a)*j/n,y=b+(d-b)*j/n;M.k(x,y,j%2?2.3:1.7,j%2?1.7:2.3,ei);M.p(x,y,ei[0])}}};
const ZG_EISEN=gbRamp('#7a7e90','#14121e','#f0f4ff');
/* Umfärben: f(Farbe) liefert eine neue. Gleiche Farbe, gleiches Ergebnis, damit die Zwischenbilder weiter zueinander passen */
const zgHell=c=>{const n=parseInt(c.slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
const zgSatt=c=>{const n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=Math.max(r,g,b);return m?(m-Math.min(r,g,b))/m:0};
const zgWarm=c=>{const n=parseInt(c.slice(1),16);return(n>>16)-(n&255)};
const zgGruen=c=>{const n=parseInt(c.slice(1),16);return(n>>8&255)-Math.max(n>>16,n&255)};
const zgTon=(a,b,d,k=.6)=>c=>{const h=zgHell(c);return gbMix(c,h<.5?gbMix(a,b,Math.round(h*40)/20):gbMix(b,d,Math.round((h-.5)*40)/20),k)};
const ZG_TON=new Map();
function zgFaerben(L,von,id,f){const F=c=>{if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return c;const k=id+c;let v=ZG_TON.get(k);if(!v)ZG_TON.set(k,v=f(c));return v},A=a=>typeof a==='string'?F(a):Array.isArray(a)&&typeof a[0]==='string'?a.map(F):a;
  for(let i=von;i<L.length;i++){const e=L[i];if(e.ops)e.ops=e.ops.map(o=>({...o,a:o.a.map(A)}));else e[4]=F(e[4])}}

/* ---------- Was um die Figur herum dazukommt ----------
   z: st ca hu (Haltung), q (Takt), X Y (Lage des Oberkörpers, passend zu den Malern) */
const ZG_BILD={
  kraehenkoenigin:{ton:c=>zgWarm(c)>40&&zgSatt(c)>.4&&zgHell(c)>.4?c:zgTon('#0a0410','#5a1c4a','#ff9ac8',.4)(c),
    hinten(M,z){const f=ZG_S.f;M.ruck(z.X,z.Y-8);for(const d of[-1,1])for(let i=0;i<7;i++){const w=-2.5+i*.3,x=40+d*Math.cos(w+1.1)*0,a=d<0?w:Math.PI-w,n=46-Math.abs(i-2)*3;M.kette([[40+x*0,34,3],[40+Math.cos(a)*n*.6,34+Math.sin(a)*n*.6+(z.q?1:-1),3.2],[40+Math.cos(a+.14*d)*n,34+Math.sin(a+.14*d)*n+(z.q?2:-2),.7]],i%2?f:ZG_S.r)}},
    vorn(M,z){M.ruck(z.X+(z.st?3:0),z.Y-6+(z.st?3:0));for(const[a,b,c]of[[46,12,2],[50,8,2.6],[55,12,2]])zgZunge(M,a,b+6,10,c,ZG_F.blut,z.q);M.ruck(z.X,z.Y-8);
      for(const[a,b,n]of z.q||z.st||z.ca?[[17,20,2],[24,27,1.8],[10,30,1.6],[30,22,1.4],[60,18,1.6]]:[[19,44,2],[25,51,1.8],[14,52,1.6],[29,42,1.4],[58,46,1.6]])zgAuge(M,a,b,n,'#ff4a9a');
      M.ruck();for(const[a,b,s]of[[4,20,1],[74,50,-1],[12,58,1],[66,8,-1]])M.kette([[a,b+(z.q?2:0),1.2],[a+s*4,b+3+(z.q?2:0),.9],[a+s*8,b+(z.q?2:0),.3]],ZG_S.r)}},
  aschwurm:{ton:c=>zgWarm(c)>90?c:zgTon('#1a0806','#6a2414','#ffb070',.5)(c),
    hinten(M,z){for(const[a,b,h]of[[16,50,22],[14,38,24],[17,27,24],[26,17,24],[37,12,20]])zgZunge(M,a+z.X*.4,b+z.Y*.5,h,4.6,ZG_F.feuer,z.q,-.35)},
    vorn(M,z){for(const l of[[[24,51],[29,47],[27,43],[33,40]],[[20,43],[26,40],[24,35],[29,31]],[[24,31],[30,29],[29,24],[35,22]],[[36,52],[40,48],[38,45]]])zgRiss(M,l.map(([a,b])=>[a+z.X*.4,b+z.Y*.4]),ZG_F.feuer,3);
      const x=57+z.X,y=21+z.Y;for(const[a,b,h]of[[-9,-9,12],[-3,-11,14],[4,-9,10]])zgZunge(M,x+a,y+b,h,2.6,ZG_F.feuer,z.q,-.2);zgZunge(M,x+4,y+4,z.st||z.ca?26:12,4,ZG_F.feuer,z.q,.9);
      M.ruck();for(const[a,h]of[[14,9],[24,12],[44,11],[58,13],[66,8]])zgZunge(M,a,61,h,2.8,ZG_F.feuer,z.q);zgFunken(M,[[8,24],[70,40],[62,6,1.6],[4,44]],ZG_F.feuer,z.q)}},
  archivar:{ton:c=>zgWarm(c)>40?c:zgTon('#04030c','#2a2060','#a0f0ff',.42)(c),
    hinten(M,z){M.ruck(z.X*.5,z.Y*.5);zgRing(M,43,14,31,ZG_F.eis);for(let i=0;i<10;i++){const w=i/10*6.283+.3,x=43+Math.cos(w)*31,y=14+Math.sin(w)*31,c=Math.cos(w),s=Math.sin(w);M.v([[x-c*3-s*4,y-s*3+c*4],[x-c*3+s*4,y-s*3-c*4],[x+c*4+s*4,y+s*4-c*4],[x+c*4-s*4,y+s*4+c*4]],gbRamp('#e8dcb8'));M.ln(x-s*2,y+c*2,x+s*2,y-c*2,'#3a2a5a')}
      const ar=(l,e)=>{M.kette(l,ZG_S.f);const[a,b]=l[l.length-1];M.k(a,b,2.4,2.2,gbRamp('#d8ccaa'));M.kette([[a,b,1.1],[a+e*5,b-9,2],[a+e*10,b-17,.5]],gbRamp('#e8e4f0'));M.p(a-e*2,b+3,'#6aeaff',2,2)};
      const k=z.q?1:0;ar([[34,26,4],[20,16,3],[12,4+k,2]],-1);ar([[34,30,4],[16,34,3],[4,26-k,2]],-1);ar([[50,24,4],[64,12,3],[70,-6+k,2]],1)},
    vorn(M,z){M.ruck(z.X,z.Y);for(const a of[42.6,47.6])zgZunge(M,a,15,9,1.7,ZG_F.eis,z.q,-.25);M.ruck(z.X*.5,z.Y*.5);
      for(const l of[[[33,46],[36,51],[34,58]],[[41,47],[40,53],[43,59]],[[27,50],[29,55],[26,60]]])zgRiss(M,l,['#0a0c2a','#3ac8f0','#ffffff']);
      M.ruck();for(const[a,b]of[[8,58],[20,61],[62,61],[74,58]])M.k(a,b,6,1.8,'#0c0a24',null,0);zgFunken(M,[[0,46],[78,20],[72,48],[22,-10]],ZG_F.eis,z.q)}},
  steinwaechter:{ton:c=>zgGruen(c)>8&&zgHell(c)>.2?zgTon('#1a0c08','#5a3a28','#ffb060',.85)(c):zgWarm(c)>70?c:zgTon('#0c0a12','#4a4650','#d8c0a8',.75)(c),
    hinten(M,z){M.ruck(z.X,z.Y);const r=gbRamp('#5a5058','#140c14','#ffc890');for(const[a,b,c,d,w]of[[20,20,4,2,5],[28,16,18,-10,5.6],[40,14,38,-14,5],[52,16,60,-6,5],[58,22,76,8,4.6]])zgZacke(M,a,b,c,d,w,r);zgZunge(M,33,12,20,4,ZG_F.feuer,z.q);zgZunge(M,48,12,18,4,ZG_F.feuer,z.q)},
    vorn(M,z){const P=ZG_F.feuer;M.ruck(z.X,z.Y);for(const l of[[[41,28],[33,24],[29,17],[22,19]],[[38,34],[31,37],[24,33]],[[47,28],[53,24],[56,19]],[[47,35],[51,40],[46,46]],[[40,35],[38,42],[41,49]],[[43,6],[46,10],[42,13]]])zgRiss(M,l,P,3);
      M.k(42.4,31,5.6,5.6,P[1],null,0);M.k(42.4,31,3.6,3.6,P[2],null,0);M.k(42,30.4,1.6,1.6,'#ffffff',null,0);for(const a of[46.6,52.6]){M.k(a,15.6,2.2,1.6,P[1],null,0);M.p(a,15,'#ffffff',2,1)}
      const ar=z.st?-4:z.ca?-14:0,ax=z.st?12:0;for(const l of[[[14+ax,40+ar],[19+ax,45+ar],[17+ax,51+ar]],[[25+ax,40+ar],[22+ax,46+ar]]])zgRiss(M,l,P,3);for(const[a,b]of[[12,40],[18,38],[25,38]])zgZunge(M,a+ax,b+ar,9,2.2,P,z.q);
      M.ruck();for(const l of[[[27,48],[30,54],[27,59]],[[48,48],[50,54],[53,59]]])zgRiss(M,l,P);for(const[a,b]of[[4,56],[72,58],[64,62]])M.k(a,b,4,2.6,gbRamp('#5a5058'),GB_STEIN);zgFunken(M,[[6,10],[70,34],[66,-4],[10,-4]],P,z.q)}},
  sternkoloss:{ton:c=>zgWarm(c)>60?c:zgTon('#06041a','#3a2a90','#b8c8ff',.5)(c),
    hinten(M,z){M.ruck(z.X,z.Y);zgRing(M,40,20,37,ZG_F.gold,52,.13);const p=[];for(let i=0;i<9;i++){const w=i/9*6.283-1.2;p.push([40+Math.cos(w)*37,20+Math.sin(w)*37])}for(let i=0;i<9;i+=2)M.ln(...p[i],...p[(i+4)%9],'#5a68c8');
      for(const[i,[a,b]]of p.entries()){const n=i%2===(z.q?1:0)?5:3.4;zgZacke(M,a,b,a,b-n*1.6,1.6,'#ffe890');zgZacke(M,a,b,a,b+n*1.6,1.6,'#ffe890');zgZacke(M,a,b,a-n*1.4,b,1.4,'#ffe890');zgZacke(M,a,b,a+n*1.4,b,1.4,'#ffe890');M.k(a,b,1.6,1.6,'#ffffff',null,0)}},
    vorn(M,z){const P=ZG_F.gold;M.ruck(z.X,z.Y);for(const l of[[[41,28],[33,24],[27,18],[22,22]],[[38,34],[31,37],[24,33]],[[47,28],[54,25],[56,20]],[[40,35],[37,42],[41,49]]])zgRiss(M,l,P,3);
      M.k(42.4,31,6.4,6.4,P[0],null,0);M.k(42.4,31,5,5,P[1],null,0);M.k(42.4,31,3,3,'#ffffff',null,0);for(const[a,b,c,d]of[[42,31,42,16],[42,31,42,46],[42,31,28,31],[42,31,57,31]])zgZacke(M,a,b,c,d,1.6,'#fff4c0');for(const a of[46.6,52.6])M.k(a,15.6,2.4,1.7,'#ffffff',null,0);
      const c=gbRamp('#f0b840');for(const[a,b,e,d]of[[38,7,32,-8],[43,6,41,-14],[48,6,50,-12],[53,8,60,-5]])zgZacke(M,a,b,e,d,2.2,c)}},
  minenwyrm:{ton:c=>zgTon('#0a0c18','#4a4c68','#d0f0ff',.45)(c),
    hinten(M,z){M.ruck(z.X*.3,z.Y*.3);const k=gbRamp('#4ac8f0','#103058','#ffffff');for(const[a,b,c,d,w]of[[22,38,4,18,4.4],[28,34,14,2,5],[34,33,28,-10,5.6],[40,34,44,-6,4.6],[18,46,-2,36,3.6]])zgZacke(M,a,b,c,d,w,k)},
    vorn(M,z){const k=gbRamp('#7ae4ff','#1a4a80','#ffffff'),P=ZG_F.eis;M.ruck(z.X*.2,0);for(const[a,b,c,d,w]of[[27,40,20,26,3],[34,38,33,20,3.6],[40,39,46,24,3]])zgZacke(M,a,b,c,d,w,k);for(const l of[[[24,46],[30,43],[36,46],[42,43]],[[20,52],[27,50],[31,53]]])zgRiss(M,l,P);
      M.ruck(z.X,z.Y);for(const[a,b,c,d,w]of[[50,17,38,2,3],[54,17,52,-2,3.2],[60,19,66,6,2.4],[48,24,36,18,2.2]])zgZacke(M,a,b,c,d,w,k);zgRiss(M,[[52,34],[55,30],[53,26],[57,22]],P);M.k(58.6,20.8,2.8,2,'#e8ffff',null,0);
      M.ruck();for(const[a,h]of[[4,10],[11,7],[62,12],[70,8]])zgZacke(M,a,61,a+(a<30?-2:2),61-h,2.6,k);zgFunken(M,[[0,14],[74,34],[66,-2]],P,z.q)}},
  arenawyrm:{ton:c=>zgHell(c)>.72||zgWarm(c)>60&&zgSatt(c)>.55?c:zgTon('#160608','#7a3020','#ffc080',.5)(c),
    hinten(M,z){M.ruck(z.X*.3,z.Y*.3);const s=gbRamp('#c83a20','#2a0810','#ffd090');for(const[a,b,c,d]of[[20,42,6,28],[25,37,13,17],[31,34,22,10],[37,33,31,5],[43,30,39,3]])zgZacke(M,a,b,c,d,4,s)},
    vorn(M,z){const e=ZG_EISEN,q=z.q?2:0;M.ruck(z.X*.4,z.Y*.4);// gesprengtes Halsband, die Enden fliegen
      zgKette(M,[[49,32],[42,38],[32,40+q],[24,46+q]],e);zgKette(M,[[55,36],[62,42],[66,50-q],[74,53-q]],e);for(const[a,b]of[[24,47+q],[74,53-q]])M.v([[a-3,b-2],[a+1,b-4],[a+4,b],[a,b+3]],e);
      for(const l of[[[28,42],[34,46]],[[31,40],[37,44]],[[50,41],[54,34]]])zgRiss(M,l,ZG_F.blut);
      M.ruck(z.X,z.Y);M.k(58.6,20.8,2.8,2,'#ff2a2a',null,0);M.p(58.6,20,'#ffffff',2,1);for(const[a,b,c,d]of[[50,18,34,6],[54,17,44,0]])zgZacke(M,a,b,c,d,2.4,gbRamp('#e8dcc0'));zgZunge(M,68,z.st||z.ca?28:26,z.st||z.ca?26:13,3.6,ZG_F.feuer,z.q,1.3);
      M.ruck();zgFunken(M,[[78,20],[2,20],[70,4]],ZG_F.feuer,z.q)}},
  urdrache:{ton:c=>zgHell(c)>.7?c:zgTon('#1c0408','#c8281c','#ffd070',.5)(c),
    hinten(M,z){M.ruck(z.X*.3,z.Y*.3);for(const[a,b,h]of[[-14,46,18],[-2,44,22],[10,34,28],[22,28,32],[34,24,32],[46,18,28]])zgZunge(M,a,b,h,6,ZG_F.feuer,z.q,-.3)},
    vorn(M,z){const P=ZG_F.feuer;for(const l of[[[14,40],[20,36],[25,42],[31,37]],[[33,43],[38,38],[43,41],[48,35]],[[-6,53],[0,50],[6,54]]])zgRiss(M,l,P,3);M.ruck(z.X*.8,z.Y*.8);zgRiss(M,[[54,26],[58,20],[56,12],[61,5]],P,3);M.ruck(z.X,z.Y);
      zgZunge(M,80,3,z.st||z.ca?26:13,3.6,P,z.q,1.1);M.k(69.6,-9.8,2.6,1.8,'#fff4a0',null,0);for(const[a,b]of[[56,-14],[62,-16]])zgZunge(M,a,b,14,3,P,z.q,-.4);M.ruck();zgFunken(M,[[-24,20,1.8],[92,20,1.6],[70,40],[100,-4]],P,z.q)}},
  urdrache3:{ton:c=>zgHell(c)>.8?c:zgTon('#4a0c04','#ff8a1c','#fffbd0',.72)(c),
    hinten(M,z){const P=['#e85a10','#ffc83a','#ffffff'];M.ruck(z.X*.3,z.Y*.3);zgRing(M,38,6,54,P,70);for(const[a,b,h]of[[-22,46,24],[-12,46,28],[0,42,34],[12,32,42],[24,26,46],[36,22,44],[48,16,36]])zgZunge(M,a,b,h,7,P,z.q,-.25);
      for(const[a,b,h]of[[0,-46,20],[-20,-24,18],[-26,4,16],[62,-26,18],[80,-34,18],[84,-14,14]])zgZunge(M,a,b+10,h,5,P,z.q,-.15)},
    vorn(M,z){const P=['#ff9a20','#ffe880','#ffffff'];for(const l of[[[14,40],[20,36],[25,42],[31,37]],[[33,43],[38,38],[43,41],[48,35]],[[-6,53],[0,50],[6,54]],[[18,48],[22,53],[20,57]]])zgRiss(M,l,P,3);M.ruck(z.X*.8,z.Y*.8);zgRiss(M,[[54,26],[58,20],[56,12],[61,5]],P,3);
      M.ruck(z.X,z.Y);for(const[a,b,h]of[[52,-14,18],[57,-17,24],[63,-18,28],[69,-17,20]])zgZunge(M,a,b,h,3.6,P,z.q,-.2);zgZunge(M,80,3,z.st||z.ca?30:18,4.4,P,z.q,1.1);M.k(69.6,-9.8,3,2,'#ffffff',null,0);
      for(const a of[70,74,78])M.kette([[a,4,1.4],[a,10+(z.q?2:0),1.2],[a,16+(z.q?3:0),.5]],P[1],null,0);
      M.ruck();for(const[a,h]of[[-14,12],[4,16],[34,13],[62,16],[84,11]])zgZunge(M,a,62,h,4,P,z.q);zgFunken(M,[[-30,-10,2],[94,18,1.8],[74,40],[104,-14,2],[40,-40]],P,z.q)}},
  huegelkoenig:{ton:c=>zgTon('#04100c','#3a7a64','#e8fff4',.42)(c),
    hinten(M,z){const P=ZG_F.geist;M.ruck(z.X,z.Y);for(const[a,b,h]of[[14,48,34],[20,30,36],[30,20,34],[42,14,36],[54,22,34],[62,34,30],[66,50,24]])zgZunge(M,a,b,h,6,P,z.q);
      // Arme der Toten, die mit ihm kämpfen
      for(const l of[[[28,22,3],[10,12,2.4],[2,-4,1.6]],[[52,22,3],[70,14,2.4],[76,0,1.6]]]){M.kette(l,gbRamp('#4aa888','#0c2c28','#e0fff0'));const[a,b]=l[2];for(const d of[-3,0,3])M.g(a,b,a+d*1.2,b-6,.9,.5,'#c8ffe8')}},
    vorn(M,z){const P=ZG_F.geist;M.ruck(z.X,z.Y);for(const[a,h]of[[35,12],[38,15],[41,19],[45,15],[48,12]])zgZunge(M,a,1,h,2.2,P,z.q);for(const a of[39.6,44.6])zgZunge(M,a,8,7,1.5,P,z.q,-.3);
      for(const l of[[[30,17],[33,21],[31,25]],[[50,17],[48,22],[51,26]],[[38,20],[41,25],[39,30]]])zgRiss(M,l,P);M.ruck();for(const[a,b]of[[16,57],[24,60],[60,59],[68,56]]){M.k(a,b,3.6,3.2,gbRamp('#c8d8c0','#1c3a30','#ffffff'));M.p(a-1.6,b,'#08201a');M.p(a+1.4,b,'#08201a')}zgFunken(M,[[4,34],[78,30],[70,-8]],P,z.q)}},
  knochenbanner:{ton:c=>zgGruen(c)>10?zgTon('#061410','#3a8a5c','#e0ffe8',.45)(c):c,
    hinten(M,z){const b=gbRamp('#c8bc9a','#2a1c34','#fffcec');M.ruck(z.X,z.Y);for(const d of[-1,1])for(let i=0;i<5;i++){const w=-1.5+i*.36,n=36-i*3.4,x=40+d*7,y=26,a=x+d*Math.cos(w)*n*.55,c=y+Math.sin(w)*n*.55;M.kette([[x,y,1.6],[a,c-(z.q?1:0),1.5],[x+d*Math.cos(w+.35)*n,y+Math.sin(w+.35)*n,.5]],b);M.k(a,c-(z.q?1:0),2,1.8,b)}
      for(const[a,b_,h]of[[14,22,20],[20,26,20],[8,28,16]])zgZunge(M,a,b_,h,4,ZG_F.geist,z.q,-.2)},
    vorn(M,z){const b=gbRamp('#d8ccaa','#2a1c34','#fffcec'),P=ZG_F.geist;M.ruck(z.X,z.Y);M.glut(40.5,28.6,3.4,P[1]);// Knochen legen sich wie ein Panzer um ihn
      for(const[x,y]of[[31,20],[49,20]]){M.k(x,y,4.6,4,b);M.p(x-2,y,'#160e18',2,2);M.p(x+1,y,'#160e18',2,2);M.p(x-1,y+3,'#160e18',3,1)}for(const[a,c,d,e]of[[30,34,38,37],[50,34,43,37],[32,30,38,33],[49,30,43,33]])M.g(a,c,d,e,1.2,1,b);
      for(const[a,c]of[[36,-9],[40,-13],[45,-10]])zgZacke(M,a+1,4,a,c,1.5,b);for(const a of[42,47])zgZunge(M,a,12,8,1.5,P,z.q,-.3);M.ruck();for(const[a,c,h]of[[12,-1,16],[18,0,18],[24,-3,14]])zgZunge(M,a,c,h,3,P,z.q,-.15);
      for(const[a,c]of[[16,59],[22,61],[56,60],[63,58],[69,61]]){M.k(a,c,3.4,3,b);M.p(a-1.6,c,'#160e18');M.p(a+1.4,c,'#160e18')}}},
  dornmutter:{ton:c=>zgGruen(c)>6?zgTon('#0c0410','#4a1c3a','#ff9ab0',.7)(c):zgTon('#0a0408','#3c1c28','#d89098',.35)(c),
    hinten(M,z){const r=gbRamp('#3a1a30','#08030c','#c07890'),k=z.q?2:-2;for(const l of[[[24,62,4.6],[2,40,3.6],[4,14+k,2.4],[16,-4+k,.7]],[[56,62,4.6],[80,42,3.6],[78,16-k,2.4],[66,-2-k,.7]],[[16,62,4],[-8,48,3],[-12,28+k,.7]],[[64,62,4],[88,50,3],[92,32-k,.7]]]){M.kette(l,r,GB_RINDE);for(let i=0;i<l.length-1;i++){const[a,b]=l[i],[c,d]=l[i+1];for(const t of[.3,.75])zgZacke(M,a+(c-a)*t,b+(d-b)*t,a+(c-a)*t+(a<40?-7:7),b+(d-b)*t-4,1.4,'#e8c8d0')}}},
    vorn(M,z){M.ruck(z.X,z.Y);const ro=(x,y,n)=>{for(let i=0;i<6;i++){const w=i/6*6.283;M.k(x+Math.cos(w)*n*.8,y+Math.sin(w)*n*.7,n*.7,n*.62,gbRamp(i%2?'#d01c48':'#a01038','#2a0418','#ffb0b8'))}M.k(x,y,n*.62,n*.56,'#ff6a88',null,0);M.k(x,y,n*.32,n*.28,'#ffe0a0',null,0)};ro(40,0,8);ro(25,8,5.6);ro(56,8,5.6);ro(48,16,3.8);
      M.ruck(z.X*.6,0);for(const a of[39,48]){M.k(a,30,3,2.6,'#ff2a48',null,0);M.k(a,30,1.6,1.4,'#ffe0c0',null,0);M.kette([[a,32,1],[a+.4,37,.9],[a,42+(z.q?2:0),.4]],'#d01c48',null,0)}
      M.ruck();for(const[a,h,d]of[[8,22,-3],[17,15,2],[27,11,-1],[52,12,2],[62,18,-2],[72,24,4]])zgZacke(M,a,62,a+d,62-h,2.6,gbRamp('#2a1424','#08030c','#d0a0b0'))}},
  sturmkoenigin:{ton:c=>zgWarm(c)>30?c:zgTon('#04041c','#2c2a98','#c0f0ff',.36)(c),
    hinten(M,z){const w=gbRamp('#34386a','#080a24','#a0b8f0');for(const[a,b,n]of[[-16,-46,16],[6,-56,18],[30,-60,17],[56,-58,18],[80,-50,17],[100,-40,12],[-32,-34,11]])M.k(a+(z.q?1:-1),b,n,n*.55,w);
      M.ruck(z.X*.6,z.Y);const bl=l=>{for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],'#3a70ff',4);for(let i=0;i<l.length-1;i++)M.ln(...l[i],...l[i+1],'#d8f8ff',2)};
      for(const d of[-1,1])for(const l of[[[0,8],[24,-10],[20,-16],[48,-34],[44,-40],[62,-56]],[[0,10],[30,4],[28,-2],[58,-8],[55,-14],[76,-20]],[[0,14],[28,20],[27,14],[54,24],[52,18],[70,26]],[[0,16],[20,34],[22,28],[42,48]]])bl(l.map(([a,b])=>[41+d*a,b+(z.q&&a%4===0?2:0)]))},
    vorn(M,z){M.ruck(z.X,z.Y);for(const[a,b]of[[41.6,-11],[47.6,-11]]){M.k(a,b,1.9,1.9,'#8af0ff',null,0);M.k(a,b,1,1,'#ffffff',null,0);M.ln(a,b,a+6,b-4,'#8af0ff')}for(const[a,h,n]of[[36,12,-.5],[40,18,-.2],[44,22,0],[48,18,.2],[52,12,.5]])zgZunge(M,a,-18,h,2,['#2a58d0','#8ae8ff','#ffffff'],z.q,n);
      for(const l of[[[38,14],[42,18],[40,24],[45,30]],[[34,42],[40,46],[37,54]],[[52,40],[50,48],[55,55]]])zgRiss(M,l,['#1a2a80','#6ae0ff','#ffffff']);M.ruck();
      for(const l of q2(z.q))for(let i=0;i<l.length-1;i++){M.ln(...l[i],...l[i+1],'#3a70ff',3);M.ln(...l[i],...l[i+1],'#f0ffff',1)}
      function q2(q){return q?[[[-24,-34],[-18,-12],[-25,-10],[-16,20]],[[92,-36],[86,-8],[94,-6],[84,28]]]:[[[-24,-34],[-30,-14],[-23,-12],[-30,16]],[[92,-36],[98,-10],[90,-8],[99,22]]]}}},
  mondlose:{ton:c=>zgHell(c)>.75?c:zgTon('#050210','#2c1c60','#c8c0ff',.35)(c),
    hinten(M,z){// schwarzer Mond, langes Haar, die Toten hinter ihr
      M.k(41,35,25,25,'#4a3a8a',null,0);M.k(41,35,23.6,23.6,'#e0dcff',null,0);M.k(41,35,21.6,21.6,'#a8a0e0',null,0);for(const[a,b,n]of[[27,27,4],[56,45,4.4],[54,24,3],[28,46,2.6]])M.k(a,b,n,n*.8,'#8a80c8',null,0);const h=gbRamp('#2a1e48','#05020c','#7a68c0'),k=z.q?1.6:-1.6;
      for(const l of[[[38,34,1.6],[27,29+k,1.2],[16,33-k,.8],[7,28+k,.3]],[[38,38,1.6],[26,40-k,1.2],[13,45+k,.8],[3,42-k,.3]],[[44,34,1.6],[56,30-k,1.2],[66,34+k,.8],[75,29-k,.3]],[[44,38,1.6],[57,41+k,1.2],[69,46-k,.8],[79,43+k,.3]]])M.kette(l,h);
      for(const[a,b]of[[12,56],[20,59],[62,59],[70,56],[4,60],[78,60]]){M.k(a,b-(z.q?1:0),2.6,3,gbRamp('#6a5ca8','#120c28','#e8e0ff'));M.p(a-1,b-(z.q?1:0),'#0a0618');M.p(a+1,b-(z.q?1:0),'#0a0618')}},
    vorn(M,z){M.ruck(z.X,z.Y);for(const[a,b]of[[33,28],[38,24],[43,23],[48,25],[52,29]])zgZacke(M,a,b+4,a+(a-42)*.3,b-3,.9,'#e8e0ff');M.ruck();zgFunken(M,[[18,20,1],[64,18,1],[10,46,.9],[74,44,.9],[42,8,1]],ZG_F.mond,z.q);for(const[a,c]of[[22,'#c8c0ff'],[32,'#8a7ad0'],[52,'#8a7ad0'],[60,'#c8c0ff']])M.ln(a,61,a+8,61,c)}},
  wulfhart:{ton:c=>zgWarm(c)>60?c:zgTon('#08080e','#4a4c5a','#d8e4f8',.4)(c),
    hinten(M,z){M.ruck(z.X,0);const r=gbRamp('#7a1828','#1a0410','#ff9a88'),k=z.q?1.4:-1.4;for(const l of[[[36,34,3],[22,32+k,3],[12,38-k,1.6],[4,36+k,.5]],[[36,38,3],[20,40-k,2.6],[9,46+k,.5]]])M.kette(l,r);for(const[a,b,h]of[[26,46,15],[31,42,16],[46,38,14]])zgZunge(M,a,b,h,2.6,ZG_F.blut,z.q,-.3)},
    vorn(M,z){const e=gbRamp('#c8d0e0','#2a3048','#ffffff');M.ruck(z.X,z.q);for(const[a,b,c,d]of[[48,38,43,31],[51,36,49,29],[45,42,39,37]])zgZacke(M,a,b,c,d,1.3,e);M.k(51.6,37.6,1.9,1.4,'#ff2a2a',null,0);M.p(51.6,37,'#ffffff');for(const[a,b,c,d]of[[53,35,56,40],[55,34,58,39]])M.ln(a,b,c,d,'#d82038');
      for(const a of[55,58])M.v([[a,41],[a+1.6,41],[a+.8,45]],'#ffffff');for(const l of[[[30,46],[33,50]],[[40,45],[43,49]]])zgRiss(M,l,ZG_F.blut);M.ruck();for(const[a,b]of[[60,46],[63,43]])M.k(a,b+(z.q?1:0),1.7,1.1,'#d8e8ff',null,0);zgFunken(M,[[20,24,.9],[66,30,.9]],ZG_F.blut,z.q)}},
  rittmeister:{ton:c=>zgTon('#04081c','#3a68b0','#e8ffff',.4)(c),
    hinten(M,z){const P=ZG_F.eis;for(const[a,b,h]of[[10,42,24],[20,34,26],[27,18,30],[36,10,26],[52,28,24],[60,14,22]])zgZunge(M,a+z.X*.5,b+z.Y,h,4.6,P,z.q,-.35)},
    vorn(M,z){const P=ZG_F.eis,k=gbRamp('#a8e4ff','#2a5a98','#ffffff');M.ruck(z.X,z.Y);for(const[a,b,h]of[[36,-5,14],[41,-7,17],[46,-4,12]])zgZunge(M,a,b+2,h,2.4,P,z.q,-.3);M.k(38.6,16,3.6,4,P[1],null,0);M.k(38.6,16,2,2.4,'#ffffff',null,0);for(const l of[[[38,17],[34,22],[36,27]],[[40,14],[45,12]],[[40,18],[44,22]]])zgRiss(M,l,P);for(const a of[42.6,45.6])zgZunge(M,a,3,6,1.1,P,z.q,-.4);
      zgZunge(M,68.4,18.6,8,1.5,P,z.q,-.6);for(const[a,b,c,d]of[[50,33,48,22],[56,28,57,18],[33,12,26,3]])zgZacke(M,a,b,c,d,1.8,k);M.ruck();for(const[a,h]of[[-6,8],[4,14],[12,9],[40,8],[66,10],[74,16],[82,9]])zgZacke(M,a,62,a+(a<40?-3:3),62-h,2.8,k);for(const a of[0,18,36,54,72])M.k(a,61.4,11,1.4,'#c8f0ff',null,0)}},
  gkecho:{ton:c=>zgWarm(c)>40?c:zgTon('#040814','#2a5a78','#c8fff8',.45)(c),
    hinten(M,z){const P=['#1a5a68','#5ad0c8','#e0fff8'];M.ruck(z.X,z.Y);for(const r of[22,31,40])zgRing(M,50,8,r+(z.q?2:0),P,Math.round(r*1.1),.27);const f=gbRamp('#35605e','#081424','#a8e8d8');for(const l of[[[34,24,4.4],[16,12,3.4],[8,-6,2]],[[30,34,4.4],[8,30,3.4],[-6,18,2]]]){M.kette(l,f);const[a,b]=l[2];M.k(a,b,4.6,4,gbRamp('#b85a6a','#2a0c20','#ffd0c8'));M.k(a,b,3,z.q?2.6:1.6,'#0a0612',null,0);for(const d of[-1.4,1])M.p(a+d,b-2,'#f8f0dc')}},
    vorn(M,z){const lip=gbRamp('#c84a62','#2a0c20','#ffd0c8'),md=(x,y,a,b)=>{M.k(x,y,a+1.4,b+1.4,lip);M.k(x,y,a,b,'#0a0612',null,0);for(let i=-1;i<=1;i++)M.p(x+i*a*.5,y-b+.6,'#f8f0dc',1,b>3?2:1);M.k(x,y+b*.4,a*.5,b*.3,'#ff5a78',null,0)};const o=z.q?1.4:0;M.ruck(z.X*.6,0);md(37,33,5.4,3.4+o);md(49,49,4.6,4.6-o);md(26,46,4.2,2.6+o);M.ruck(z.X,z.Y);md(46,18,3.6,2.4+o);for(const[a,b]of[[56,-9],[48,-7]])md(a,b,2.4,1.4+o*.6);M.ruck();zgFunken(M,[[72,24],[78,-8],[4,50]],['#1a5a68','#8af0e0','#ffffff'],z.q)}},
  heimweh:{ton:c=>zgWarm(c)>40?c:zgTon('#040618','#22408c','#c0e0ff',.5)(c),
    hinten(M,z){const g=gbRamp('#6aa8e8','#142a68','#ffffff');M.ruck(z.X*.4,z.Y);for(const[a,b,c,d,w]of[[20,30,-4,14,5],[22,20,2,-6,5.4],[30,12,18,-20,5.4],[40,6,40,-22,4.6],[16,42,-6,38,4]])zgZacke(M,a,b,c,d,w,g);for(const[a,b,s]of[[-10,2,3],[8,-22,3],[66,-14,3.4],[76,8,2.6],[-14,28,2.4]])M.v([[a-s,b+(z.q?1:0)],[a,b-s*1.5+(z.q?1:0)],[a+s,b+(z.q?1:0)],[a,b+s+(z.q?1:0)]],g)},
    vorn(M,z){const P=['#0a1440','#8ad0ff','#ffffff'];M.ruck(z.X*.4,z.Y);for(const l of[[[30,31],[24,27],[19,30],[15,25]],[[44,33],[50,36],[49,42],[54,46]],[[31,45],[26,49],[28,55]],[[38,27],[36,21],[31,18]]])zgRiss(M,l,P);
      // das Fenster flackert, jetzt steht dort niemand mehr
      M.v([[31.4,31],[37,27],[42.8,31],[42.8,44.6],[31.4,44.6]],z.q?'#e07a30':'#7a3a28');M.v([[33,38],[41.4,38],[42.8,44.6],[31.4,44.6]],z.q?'#ffd070':'#b85a28');M.ln(37,27,37,44,'#2a2448');M.ln(31.4,36,43,36,'#2a2448');zgRiss(M,[[33,30],[36,34],[34,39],[39,43]],P);
      M.ruck(z.X,z.Y+(z.ca?-4:0));zgRiss(M,[[44,4],[47,8],[45,12],[49,15]],P);for(const x of[50,58]){M.k(x,13.6,3.6,4.2,'#04081c',null,0);M.k(x,14,1.8,1.8,'#e8ffff',null,0);M.kette([[x-.6,18,1.6],[x-1,28,1.6],[x-.8,38+(z.q?3:0),1.9]],P[1],null,0);M.ln(x-.6,18,x-1,36,'#ffffff')}
      M.ruck();for(const[a,b,c]of[[4,60,12],[30,61.6,18],[60,61.4,18],[80,60,8]])M.k(a,b,c,1.7,'#2a5ab0',null,0);for(const[a,b,c]of[[6,59.4,7],[34,61,9],[64,60.6,9]])M.k(a+(z.q?1:-1),b,c,.7,'#c8ecff',null,0)}},
  rattenkoenig:{ton:c=>zgWarm(c)>70||zgSatt(c)>.55?c:zgTon('#0c0608','#5a3a34','#f0c8a0',.4)(c),
    hinten(M,z){const f=gbRamp('#4a3430','#0c060a','#c8a088'),ro=gbRamp('#c87a84','#2a0c18','#ffd0d0');const kl=(x,y,d)=>{M.kette([[40,46,1.8],[(40+x)/2,(46+y)/2+8,1.6],[x-d*4,y+3,1]],ro);M.k(x,y,6,4.6,f,GB_FELL);M.k(x+d*6,y-1.6,3.8,3.2,f,GB_FELL);M.g(x+d*7,y-1,x+d*11,y,1.8,.7,f);M.k(x+d*4,y-5,1.7,1.9,ro,null,0);M.k(x+d*7,y-2.4,1.3,1.1,'#ff2a2a',null,0)};const k=z.q?1:0;kl(12,24-k,-1);kl(7,38+k,-1);kl(70,28+k,1);kl(62,14-k,1);kl(20,10+k,-1);kl(75,43-k,1)},
    vorn(M,z){M.ruck(z.X,z.Y);const b=gbRamp('#8a6a58','#1a0c10','#ffd8b0');for(const[a,c,n]of[[51,31,6.4],[35,31,6]])M.k(a,c,n,n*.84,b,GB_FELL);// beide Backen voll
      for(const[a,c]of[[45.4,20],[36,20.4]]){M.k(a,c,2.6,2.3,'#2a0408',null,0);M.k(a,c,1.8,1.6,'#ff3020',null,0);M.p(a,c-1,'#ffffff')}M.v([[53,29],[57,29],[56,36],[54,36]],'#fff4d0');for(const[a,c]of[[57,33],[60,35],[59,38],[56,40+(z.q?2:0)],[62,42+(z.q?3:0)]])M.k(a,c,1.1,1.5,'#ffd050',null,0);
      M.ruck();const ro=gbRamp('#d08a90','#3a1020','#ffe0e0');for(const l of[[[12,58,1.6],[26,50,2],[40,56,2.2],[54,49,2],[72,57,1.4]],[[18,52,1.6],[32,57,2],[46,50,2.2],[62,56,1.8]]])M.kette(l,ro);M.k(40,53,4.4,3.6,ro);M.k(36,52,2.6,2.6,ro);M.k(45,53,2.6,2.6,ro);const f=gbRamp('#4a3430','#0c060a','#c8a088');for(const[x,d]of[[26,-1],[56,1]]){M.k(x,59,5,3.4,f,GB_FELL);M.k(x+d*5,58,3,2.6,f,GB_FELL);M.p(x+d*6,57,'#ff3a2a',2,1)}}},
  schattenpaar:{ton:zgTon('#05020c','#3a2470','#d8b0ff',.3),
    hinten(M,z){M.ruck(z.X,z.Y);for(const[a,b,h]of[[22,34,32],[30,18,30],[40,12,30],[50,18,28],[60,32,30]])zgZunge(M,a,b,h,5.4,ZG_F.nacht,z.q)},
    vorn(M,z){M.ruck(z.X,z.Y);const x=z.st?58:z.ca?66:64,y=z.st?40:z.ca?2:34,P=ZG_F.feuer;for(const[a,h]of[[-4,16],[0,26],[4,18]])zgZunge(M,x+a,y+9,h,3.4,P,z.q);M.k(x,y+8,4.4,5,P[2],null,0);M.k(x,y+8,2.4,3,'#ffffff',null,0);
      const[a,c]=[29,6];M.k(a+1,c+5,4,4.6,'#12040c',null,0);for(const d of[-2,0,2])M.v([[a+d,c+1.4],[a+d+1.8,c+1.4],[a+d+1,c+4]],'#e8dcff');for(const s of[-1,1])zgZunge(M,a+s*2.8+1,c+.4,7,1.4,ZG_F.blut,z.q,s*.3);M.ruck();zgFunken(M,[[74,22],[80,40],[70,2],[4,20]],P,z.q)}},
  hungerkoenigin:{ton:zgTon('#05020a','#40185e','#e0b0ff',.3),
    hinten(M,z){M.ruck(z.X,z.Y);const r=ZG_S.f,k=z.q?1.4:-1.4;for(const l of[[[34,20,3.2],[14,10,2.4],[4,-8+k,1.6]],[[46,20,3.2],[66,10,2.4],[76,-8-k,1.6]],[[34,26,3.2],[10,30,2.4],[-4,22-k,1.6]],[[46,26,3.2],[70,30,2.4],[84,22+k,1.6]]]){M.kette(l,r);const[a,b]=l[2],s=a<40?-1:1;for(const[d,e]of[[-3,-7],[1,-9],[5,-7],[7,-2]])M.ln(a,b,a+d*s,b+e,'#c090ff',1.3)}
      for(let i=0;i<7;i++){const w=-2.7+i*.38;M.kette([[41,2,3],[41+Math.cos(w)*13,2+Math.sin(w)*13+k,2.2],[41+Math.cos(w+.2)*25,2+Math.sin(w+.2)*24-k,.5]],r)}},
    vorn(M,z){M.ruck(z.X,z.Y);for(const a of[38.4,44.6]){M.k(a,4,2.6,3,'#0a0410',null,0);M.k(a,4.2,1.6,1.7,'#ff3a5c',null,0);M.p(a-.4,3.4,'#ffffff');M.kette([[a,7,1],[a,14,.9],[a,20+(z.q?2:0),.4]],'#ff6a80',null,0)}M.k(41.6,11,3,4.2,'#1a0410',null,0);for(const d of[-2,0,1.6])M.p(41+d,8,'#f0e8ff',1,2);
      zgRiss(M,[[34,24],[38,28],[36,33],[41,37],[39,42]],['#5a4a6a','#2a1430','#2a1430']);M.ruck();// die Krone liegt im Korn
      const ko=gbRamp('#c89a3c','#2a1420','#fff0a0');M.kette([[62,59,1.3],[69,61,1.5],[76,59,1.3]],ko);for(const[a,b,c,d]of[[63,58,60,50],[69,60,71,51],[75,58,81,52]]){M.g(a,b,c,d,.8,.6,ko);for(const t of[.5,.8])M.k(a+(c-a)*t,b+(d-b)*t,1.4,1,ko,null,0)}for(const[a,b]of[[10,60],[18,62],[56,62],[28,61]])M.k(a,b,2,1,ko,null,0)}},
  kgkeiler:{ton:c=>zgHell(c)>.7?c:zgTon('#12060a','#6a2c20','#ffb888',.42)(c),
    hinten(M,z){const b=gbRamp('#7a2c1c','#14060a','#ffb070');for(let i=0;i<11;i++){const x=14+i*4,k=Math.sin((i+1)/12*3.14);zgZacke(M,x,26-k*8,x-7-(z.q?1:0),10-k*22,2.2,b)}},
    vorn(M,z){M.ruck(z.X*.4,z.Y*.5);// wo das Rad steckte
      M.k(27,22,6,4.4,'#3a0c14',null,0);zgRiss(M,[[22,22],[27,20],[32,23]],ZG_F.blut);const ho=gbRamp('#8a6034','#1a0c10','#ffd8a0');M.g(26,22,22,8,1.6,1.2,ho);M.g(29,21,33,11,1.4,.8,ho);for(const l of[[[36,30],[41,36]],[[40,28],[45,34]],[[44,27],[48,32]]])zgRiss(M,l,ZG_F.blut);
      M.ruck(z.X,z.Y+(z.ca?-6:z.st?4:0));M.k(63,34,2.8,2.4,'#2a0408',null,0);M.k(63,34,2,1.7,'#ff2a1a',null,0);M.p(62.6,33.2,'#ffffff');const za=gbRamp('#f8ecd0','#5a3a28','#ffffff');M.kette([[66,48,2.6],[74,46,2.4],[78,37,1.8],[75,28,.6]],za);M.kette([[60,48,2.2],[64,43,2],[63,34,.6]],za);
      for(const[a,b,n]of[[82,42,3],[87,38,2.4],[90,33,1.6],[84,48,2.2]])M.k(a+(z.q?1:0),b,n,n*.7,'#e8dcd8',null,0);M.ruck();for(const[a,b]of[[8,60],[16,62],[66,62]])M.k(a,b,4,1.8,'#8a6a54',null,0)}},
  kghirsch:{ton:c=>zgWarm(c)<30&&zgHell(c)>.3?zgTon('#2a3a40','#c8e0a8','#ffffff',.42)(c):c,
    hinten(M,z){const P=['#6a9a2a','#e0f070','#ffffff'];M.ruck(z.X,z.Y);zgRing(M,56,-4,31,P,44,.21);const g=gbRamp('#c8a070','#3a2418','#fff8d8');for(const l of[[[52,4,2.4],[34,-8,2.2],[24,-24,1.8],[28,-40,.6]],[[34,-8,1.8],[18,-10,1.4],[8,-20,.5]],[[27,-20,1.6],[12,-30,1.2],[10,-40,.5]],[[60,4,2.4],[78,-6,2.2],[88,-22,1.8],[84,-40,.6]],[[78,-6,1.8],[94,-8,1.4],[102,-18,.5]],[[86,-18,1.6],[98,-28,1.2],[100,-38,.5]]])M.kette(l,g)},
    vorn(M,z){const bl=(x,y,n,c)=>{for(let i=0;i<5;i++){const w=i/5*6.283-1.57;M.k(x+Math.cos(w)*n,y+Math.sin(w)*n,n*.76,n*.72,c,null,0)}M.k(x,y,n*.5,n*.5,'#ffe060',null,0)};M.ruck(z.X,z.Y);for(const[a,b,n,c]of[[24,-24,2.8,'#ffc0d8'],[28,-39,2.2,'#ffffff'],[10,-20,2.2,'#ffffff'],[12,-32,2,'#ffc0d8'],[88,-22,2.8,'#ffc0d8'],[84,-39,2.2,'#ffffff'],[100,-18,2.2,'#ffc0d8'],[98,-30,2,'#ffffff'],[38,-7,2.4,'#ffffff'],[76,-7,2.4,'#ffc0d8']])bl(a,b,n,c);
      M.k(61.3,15.8,2,2,'#f0ff8a',null,0);M.p(61,15,'#ffffff');M.ruck(z.X*.4,0);zgRiss(M,[[26,32],[32,29],[37,34],[43,31],[48,36]],['#8ab84a','#f0ffb0','#ffffff']);M.ruck();for(const[a,b,n,c]of[[2,58,2.4,'#ffc0d8'],[10,60,2,'#ffffff'],[30,60,2.2,'#ffe890'],[38,61,1.8,'#ffc0d8'],[56,61,2.2,'#ffffff'],[66,60,2.4,'#ffc0d8'],[76,58,2.2,'#ffe890'],[84,60,2,'#ffffff']]){M.ln(a,b+2,a,b+5,'#5a9a3a');bl(a,b-1,n,c)}zgFunken(M,[[4,20],[78,30],[90,10],[12,4]],['#6a9a2a','#e8ff90','#ffffff'],z.q)}},
  kgghul:{ton:zgTon('#05020a','#5a4080','#e8d0ff',.3),
    hinten(M,z){const kn=gbRamp('#e0d8c0','#3a2c44','#ffffff');M.ruck(z.X*.8,z.Y);for(const[a,b,c,d]of[[30,30,12,20],[32,24,16,8],[36,18,26,-4],[29,37,10,34]])M.kette([[a,b,2.2],[(a+c)/2-2,(b+d)/2-3,1.7],[c,d,.6]],kn);
      M.ruck();// das Bündel, vorsichtig abgelegt: lange Knochen nebeneinander, der Schädel obenauf
      for(let i=0;i<4;i++){M.g(-8+i,55+i*1.8,14+i,55+i*1.8,1.3,1.3,kn);for(const e of[-1,1])M.k(e<0?-9+i:15+i,55+i*1.8,1.7,1.6,kn)}M.k(3,50,4.6,4.2,kn);M.k(1.6,50,1.1,1.3,'#1a0c20',null,0);M.k(5,50,1.1,1.3,'#1a0c20',null,0)},
    vorn(M,z){M.ruck(z.X+(z.st?3:0),z.Y+(z.ca?-4:0));for(const a of[53,60]){M.k(a,17.4,2.9,2.6,'#0a0410',null,0);M.k(a,17.6,2,1.9,'#ff3a5c',null,0);M.p(a-.4,16.6,'#ffffff');M.ln(a,20,a-.6,25,'#ff8a9a')}M.k(61,25.6,3.4,3.2,'#1a0410',null,0);for(const a of[58.6,61,63.2])M.v([[a-1,23],[a+1,23],[a,26.6]],'#f0e8d0');for(const[a,b,c,d]of[[48,12,44,-4],[53,11,54,-6]])zgZacke(M,a,b,c,d,1.8,ZG_S.k);M.ruck();zgFunken(M,[[10,20],[72,44]],ZG_F.nacht,z.q)}},
  kgwurm:{ton:zgTon('#05020c','#4a2c88','#e0c8ff',.34),
    hinten(M,z){const r=ZG_S.r;M.ruck(z.X,z.Y);for(const[a,b,c,d]of[[48,26,32,8],[52,18,36,-4],[55,10,42,-16],[44,34,28,20]])zgZacke(M,a,b,c,d,3.2,r);M.kette([[54,0,3],[40,-14,2.4],[34,-30,.7]],ZG_S.k);M.kette([[60,-1,3],[56,-20,2.4],[60,-36,.7]],ZG_S.k)},
    vorn(M,z){const P=ZG_F.gold,X=z.X;for(const[a,b,c,d]of[[-5,45,3,49],[3,49,11,43],[11,43,19,47],[19,47,27,40],[27,40,35,42],[35,42,42,36]])zgRiss(M,[[a+X*.5,b+2],[(a+c)/2+X*.5,(b+d)/2+1],[c+X*.5,d+2]],P);
      M.ruck(X,z.Y);M.k(63.4,5.2,2.8,2.4,'#0a0410',null,0);M.k(63.6,5.2,2.1,1.8,'#ff3a5c',null,0);M.p(63,4.4,'#ffffff');M.k(58,3,1.9,1.6,'#ff3a5c',null,0);M.p(57.6,2.4,'#ffffff');for(const[a,b]of[[64,12],[68,12.6],[72,13]])M.v([[a-1.2,b],[a+1.2,b],[a,b+5]],'#f4ecd8');zgZunge(M,76,9,8,1.6,ZG_F.nacht,z.q,.8);M.ruck();for(const[a,b,c]of[[-6,60,9],[20,61,11],[48,61,12],[74,60,9]])M.k(a+(z.q?1:0),b,c,1.6,'#f0f6ff',null,0)}},
  kgsack:{ton:zgTon('#05020a','#442a6c','#d8b0ff',.3),
    hinten(M,z){const ru=gbRamp('#8a6a3a','#1a0c14','#f0d088'),k=z.q?1.6:-1.6;M.ruck(z.X,z.Y);for(const l of[[[46,14,3],[64,-2,2.2],[70,-20+k,1.6]],[[46,22,3],[70,20,2.2],[84,8-k,1.6]],[[38,14,3],[22,-6,2.2],[14,-22-k,1.6]]]){M.kette(l,ZG_S.f);const[a,b]=l[2],s=a<40?-1:1;for(const[d,e]of[[-3,-11],[2,-13],[7,-10],[10,-4]])M.kette([[a,b,1.1],[a+d*s*.6,b+e*.5,.9],[a+d*s,b+e,.4]],ru)}},
    vorn(M,z){const ru=gbRamp('#8a6a3a','#1a0c14','#f0d088'),se=gbRamp('#c84a3a','#2a0c14');M.ruck(z.X*.9,z.Y+(z.ca?-3:0));// fester verschnürt, damit ihr nichts geschieht
      M.kette([[6,20,1.1],[19,26,1.3],[34,22,1.1]],se);M.kette([[7,34,1.1],[20,38,1.3],[34,33,1.1]],se);M.kette([[20,11,1.1],[22,26,1.2],[20,43,1.1]],se);M.k(21,25.4,2.2,2,se);
      M.ruck(z.X,z.Y);for(const[a,b,c,d]of[[41,-14,34,-28],[45,-18,43,-34],[50,-18,55,-33],[54,-12,63,-24]])M.kette([[a,b,1.6],[(a+c)/2+1,(b+d)/2,1.2],[c,d,.4]],ru);for(const a of[48.6,53]){M.k(a,0,2.6,2.7,'#08030f',null,0);M.k(a+.2,.2,1.7,1.8,'#ff3a5c',null,0);M.p(a,-.6,'#ffffff')}}},
  // Wächter
  wvesper:{ton:c=>zgHell(c)>.7?c:zgTon('#040210','#4a1c78','#ffb0f0',.35)(c),
    hinten(M,z){M.ruck(z.X,z.Y);zgRing(M,42,2,46,['#3a1a70','#a060e0','#ffd0ff'],60,.17)},
    vorn(M,z){const k=z.st?.72:z.ca?1.06:z.hu?.85:z.q?.93:1;M.ruck(z.X,z.Y);for(const d of[-1,1])for(const[a,b,n]of[[36,-15,7.4],[20,-1,5],[49,-26,4.6],[23,29,5]]){const X0=42+d*a,x=42+(X0-42)*k,y=b-(1-k)*a*.15,e=n*.42*Math.max(.8,k);for(const u of[-e,e]){M.k(x+u,y-.2,1.9,1.7,'#1a0830',null,0);M.k(x+u,y-.2,1.2,1.1,'#ff5ad0',null,0);M.p(x+u,y-.6,'#ffffff')}M.k(x,y+n*.6,1.5,1.2+(z.q?.6:0),'#1a0830',null,0)}
      for(const a of[39.4,47.4]){M.k(a,-7.4,2.9,3,'#ff5ad0',null,0);M.k(a,-7.4,1.5,1.7,'#ffffff',null,0)}M.ruck();zgFunken(M,[[-24,28,1.6],[108,22,1.6],[-14,-30],[98,-40],[42,-46,1.8]],['#4a1c78','#e080ff','#ffffff'],z.q)}},
  wilvar:{ton:c=>c,
    hinten(M,z){const P=ZG_F.gold;M.ruck(z.X,z.Y);for(let i=0;i<14;i++){const w=i/14*6.283+(z.q?.1:0);zgZacke(M,60+Math.cos(w)*28,8+Math.sin(w)*28,60+Math.cos(w)*(i%2?56:46),8+Math.sin(w)*(i%2?56:46),4,i%2?'#ffb020':'#ffe890')}zgRing(M,60,8,42,P,50,.23)},
    vorn(M,z){const ch=gbRamp('#d8e4ff','#28305a','#ffffff');M.ruck(z.X,z.Y);// die Kette ist gespannt und glüht. Sie hält.
      zgKette(M,[[40,22],[50,31],[64,32],[76,24]],ch);M.k(57,33,4.2,4.4,ch);M.k(57,33,2.4,2.6,'#ff6a4a',null,0);M.ruck();zgKette(M,[[42,40],[22,46],[0,58],[-26,60]],ch);zgKette(M,[[70,38],[88,48],[108,60]],ch);for(const[a,b]of[[-26,60],[108,60]]){M.k(a,b,5,3,gbRamp('#6a6a7a'));zgFunken(M,[[a+3,b-6]],ZG_F.gold,z.q)}
      M.ruck(z.X,z.Y);M.k(65.2,4.2,2.4,1.8,'#ffffff',null,0);M.ruck()}},
  wlinnar:{ton:c=>zgGruen(c)>10?zgTon('#1a1408','#d8902c','#fff6a0',.6)(c):c,
    hinten(M,z){M.ruck(z.X*.5,z.Y*.6);zgRing(M,20,-20,54,['#7a5a18','#f0c040','#fffbd0'],70,.19)},
    vorn(M,z){const P=ZG_F.moor,ho=gbRamp('#6a4632','#140a10','#d0a068');M.ruck(z.X*.5,z.Y*.4);for(const l of[[[20,46],[28,38],[24,28],[32,18]],[[40,48],[46,42],[43,34]],[[8,30],[16,24],[14,16]]])zgRiss(M,l,P,3);M.ruck(z.X,z.Y);M.k(66.6,-25.4,3.4,2.4,'#f0ff90',null,0);M.k(66.6,-25.4,1.8,1.4,'#ffffff',null,0);
      M.ruck();for(const l of[[[-30,62,5],[-36,44,3.6],[-24,30,2.4],[-32,18,.7]],[[90,62,5],[98,46,3.6],[88,34,2.4],[96,20,.7]],[[-14,62,4],[-20,50,2.8],[-14,42,.7]],[[76,62,4],[84,52,2.8],[78,44,.7]]])M.kette(l,ho,GB_RINDE);for(const[a,b,c]of[[-24,30,'#ffb8d0'],[-32,18,'#fffaf0'],[88,34,'#ffb8d0'],[96,20,'#fffaf0'],[-14,42,'#ffb8d0'],[78,44,'#fffaf0']])for(const[u,v]of[[0,-2],[2,0],[0,2],[-2,0]])M.k(a+u,b+v,1.7,1.7,c,null,0);zgFunken(M,[[-30,-50,1.8],[44,-60,1.8],[-40,-10],[104,0],[60,-48]],P,z.q)}},
  wmarun:{ton:c=>zgTon('#020a24','#1c5cb0','#d0ffff',.4)(c),
    hinten(M,z){const w=gbRamp('#2468b0','#04103a','#b0f0ff'),k=z.q?2:-2;// die Flut steht hinter ihr
      M.v([[-46,62],[-44,20+k],[-34,-10],[-20,-34+k],[0,-52],[22,-60+k],[46,-58],[68,-46+k],[86,-26],[92,-8+k],[82,-14],[70,-22],[76,-6],[86,30],[96,62]],w,(x,y)=>(x+Math.round(Math.sin(y*.16)*5))%9===0?.16:(x+Math.round(Math.sin(y*.16)*5))%9===4?-.14:0);
      for(const[a,b,n]of[[-40,12,5],[-32,-12,6],[-18,-34,7],[0,-50,7],[22,-58,8],[46,-56,8],[68,-45,7],[84,-26,6],[92,-8,4.6]])M.k(a,b+k,n,n*.66,'#e8ffff',null,0);for(const[a,b]of[[-30,30],[-10,-20],[60,-20],[80,20]])M.ln(a,b,a+4,b-14,'#a8e8ff',2)},
    vorn(M,z){const ei=gbRamp('#c0f0ff','#3068a0','#ffffff'),P=ZG_F.eis;M.ruck(z.X,z.Y);for(const[a,b,c,d,w]of[[44,-26,30,-50,3],[50,-27,46,-58,3.4],[56,-26,62,-52,3],[41,-18,22,-34,2.6]])zgZacke(M,a,b,c,d,w,ei);M.k(59.2,-20.6,2.8,2.2,'#ffffff',null,0);for(const[a,b]of[[59,-20],[52,-14]])zgZunge(M,a,b,8,1.4,P,z.q,-.6);M.ruck(z.X*.5,z.Y*.4);for(const l of[[[24,44],[30,38],[27,30],[33,22]],[[36,14],[42,8],[40,0]]])zgRiss(M,l,P,3);M.ruck();for(const[a,h]of[[-30,18],[-16,12],[74,14],[104,20]])zgZacke(M,a,62,a+(a<40?-3:3),62-h,4,ei)}},
  wodrun:{ton:c=>zgGruen(c)>8?zgTon('#140c08','#6a4a28','#ffd890',.62)(c):c,
    hinten(M,z){const P=ZG_F.gold;M.ruck(0,z.Y*.4);for(const[a,h]of[[-14,20],[4,26],[24,30],[46,26],[62,20]])zgZunge(M,a,a>-4&&a<56?-4:10,h,5,P,z.q)},
    vorn(M,z){const P=ZG_F.feuer;M.ruck(0,z.Y*.4);for(const l of[[[-26,36],[-18,28],[-20,20],[-10,12],[-2,-2]],[[-4,37],[0,28],[-3,20],[8,14],[14,20],[22,14]],[[22,40],[24,29],[34,20],[33,10],[48,14],[52,2]],[[52,33],[56,26],[50,17],[60,14],[70,24]]])zgRiss(M,l,P,4);
      const r=gbRamp('#7a7466','#1a1420','#f8ecc0');for(const[a,b,c,d,w]of[[-22,12,-38,-6,5],[-6,-2,-16,-24,5],[56,0,66,-22,5],[70,16,88,-2,5]])zgZacke(M,a,b,c,d,w,r);M.k(26,-20,7,9,'#ffffff',null,0);
      const h=gbRamp('#6e4e34','#180e14','#d8a870');for(const[a,b]of[[-2,-6],[54,-2]]){M.g(a,b+4,a+1,b-5,2,1.8,h);M.v([[a-2,b-4],[a,b-9],[a+1,b-5],[a+3,b-8],[a+3,b-3]],h)}M.ruck(z.X,z.Y);M.k(98.8,14,2.9,2.3,'#ff8a20',null,0);M.p(98,13,'#ffffff',2,1);M.ruck();for(const[a,b]of[[-40,60],[-30,62],[30,62],[84,62]])M.k(a,b,5,2.8,r,GB_STEIN)}},
  wysmera:{ton:c=>zgHell(c)>.86?c:c,
    hinten(M,z){M.ruck(z.X,z.Y);for(let i=0;i<9;i++){const w=2.2+i*.24;zgZunge(M,41+Math.cos(w)*34,20+Math.sin(w)*4+20,26+i%3*6,4,['#2a1c70','#8a70ff','#ffffff'],z.q,-.35);}for(let i=0;i<9;i++)zgZunge(M,48+i*4,40-i*2,26+i%3*6,4,ZG_F.feuer,z.q,.35)},
    vorn(M,z){M.ruck(z.X,z.Y);const P=['#d04080','#ffb0e0','#ffffff'];M.k(50.6,-18,2.4,2.2,'#ffffff',null,0);zgRiss(M,[[42,-2],[45,6],[40,12]],P);zgRiss(M,[[40,24],[45,29],[42,35]],P);for(const[a,b]of[[40,-34],[34,-29],[46,-37],[30,-21]])zgFunken(M,[[a,b,1.8]],P,z.q);M.ruck();zgFunken(M,[[-30,-20,1.8],[112,-20,1.8],[-20,24],[104,22]],P,z.q)}},
  wrhovan:{ton:c=>zgGruen(c)>10||zgWarm(c)>30?c:zgTon('#141c48','#8aa4e0','#ffffff',.42)(c),
    hinten(M,z){const st=gbRamp('#6a7088','#12142a','#e8f0ff'),P=ZG_F.mond;M.k(36,-34,31,31,'#5a68b8',null,0);M.k(36,-34,29,29,'#dce8ff',null,0);for(const[a,b,n]of[[26,-42,6],[46,-28,7],[34,-18,4],[50,-48,4]])M.k(a,b,n,n*.8,'#b8c8ee',null,0);
      for(const[a,b,w]of[[-30,14,8],[-14,28,7],[84,12,8],[102,26,7]]){M.v([[a-w,62],[a-w+1,b+4],[a-1,b],[a+w-1,b+3],[a+w,62]],st,GB_STEIN);zgRiss(M,[[a-3,b+12],[a+2,b+18],[a-2,b+24],[a+3,b+30]],P,3)}},
    vorn(M,z){const P=ZG_F.mond;M.ruck(z.X,z.Y);if(!z.ca){M.k(z.st?70:67,z.st?-36:-40,2.4,1.8,'#ffffff',null,0)}for(const l of[[[44,-12],[49,-6],[46,0],[51,6]],[[34,-6],[38,2],[35,9]],[[40,-22],[46,-18],[44,-14]]])zgRiss(M,l,P);M.ruck();for(const a of[-22,8,40,72,96])M.k(a,62,12,1.4,'#c8d8ff',null,0);zgFunken(M,[[-20,-10,1.6],[86,-30,1.6],[4,-50],[70,30],[-6,40]],P,z.q)}},
  rwblut:{ton:c=>zgHell(c)>.65?c:zgTon('#0c0206','#6a0c1c','#ff8a78',.42)(c),
    hinten(M,z){const f=gbRamp('#2a0c18','#050104','#a04050');for(const[a,b,d]of[[8,44,-1],[16,30,-1],[70,40,1],[2,56,-1],[76,54,1]]){M.k(a,b,6,5,f,GB_FELL);M.v([[a-4,b-3],[a-3,b-10],[a,b-4]],f);M.v([[a+1,b-4],[a+4,b-10],[a+5,b-3]],f);M.g(a+4,b+1,a+9,b+2,2.6,1.6,f);for(const u of[0,4])M.p(a+u,b-1,'#ff3a2a',2,1)}M.ruck(z.X,z.Y);for(const[a,b,h]of[[26,30,22],[32,20,24],[40,14,20]])zgZunge(M,a,b,h,4,ZG_F.blut,z.q,-.4)},
    vorn(M,z){const k=gbRamp('#f0e4c8','#4a2430','#ffffff');M.ruck(z.X,z.Y);for(const[a,b,c,d]of[[32,20,18,4],[37,16,29,-4],[43,16,45,-4]])zgZacke(M,a,b,c,d,2.4,k);for(const l of[[[42,24],[48,32]],[[46,22],[52,30]],[[38,28],[44,37]]])zgRiss(M,l,ZG_F.blut,3);M.ruck();zgFunken(M,[[8,14],[78,24]],ZG_F.blut,z.q)}},
  rwbleich:{ton:zgTon('#2a4a88','#c0dcf4','#ffffff',.6),
    hinten(M,z){const k=gbRamp('#b0e8ff','#2a68a8','#ffffff');M.ruck(z.X,z.Y);for(const[a,b,c,d,w]of[[28,36,8,28,4],[29,28,10,12,4.4],[34,20,22,-6,4.6],[42,16,42,-8,4]])zgZacke(M,a,b,c,d,w,k)},
    vorn(M,z){const k=gbRamp('#c8f0ff','#3a78b8','#ffffff'),P=ZG_F.eis;M.ruck(z.X,z.Y);for(const l of[[[42,24],[47,30],[44,36]],[[36,28],[40,34]]])zgRiss(M,l,P);if(!z.hu)for(const[a,b,n]of[[76,20,3.6],[82,17,3],[88,20,2.4],[84,24,2]])M.k(a+(z.q?1:0),b-(z.ca?18:0),n,n*.7,'#d8f4ff',null,0);M.ruck();for(const[a,h]of[[2,10],[10,15],[18,8],[60,9],[68,15],[77,10]])zgZacke(M,a,62,a+(a<40?-3:3),62-h,2.8,k);for(const a of[4,24,44,64])M.k(a,61.6,11,1.3,'#e0f6ff',null,0);zgFunken(M,[[4,8],[74,2],[82,36]],P,z.q)}},
  rwkette:{ton:c=>zgWarm(c)>60?c:zgTon('#0a0608','#54403c','#ffc090',.42)(c),
    hinten(M,z){M.ruck(z.X,z.Y);const q=z.q?2:-2;zgKette(M,[[36,22],[20,14+q],[8,18-q],[-4,8+q]],ZG_EISEN);zgKette(M,[[38,28],[18,32-q],[4,42+q]],ZG_EISEN);for(const[a,b,h]of[[28,28,18],[34,18,20],[42,14,16]])zgZunge(M,a,b,h,3.6,ZG_F.glut,z.q,-.4)},
    vorn(M,z){M.ruck(z.X,z.Y);// wo das Halseisen saß, ist das Fell wund
      M.kette([[43,20,1.8],[48,25,2],[54,24,1.8]],gbRamp('#c04a3a','#2a0810','#ffc0a0'));for(const l of[[[40,26],[46,33]],[[36,30],[41,37]]])zgRiss(M,l,ZG_F.glut,3);M.ruck();const e=ZG_EISEN;for(const[a,b]of[[12,60],[20,62],[66,61],[73,59]]){M.k(a,b,2.4,1.7,e);M.p(a,b,e[0])}M.v([[60,60],[62,55],[66,54],[67,58],[64,58],[63,61]],e);zgFunken(M,[[6,26],[76,30]],ZG_F.glut,z.q)}}
};

/* ---------- Unter dem Siegel: Aus dem Umriss wird ein Ungeheuer ---------- */
const zgHand=(M,x,y,w,ra,n=1)=>{M.k(x,y,3.4*n,3.2*n,ra);for(let i=0;i<4;i++){const a=w+(i-1.5)*.42;M.kette([[x+Math.cos(a)*2.4*n,y+Math.sin(a)*2.4*n,1.3*n],[x+Math.cos(a)*6*n,y+Math.sin(a)*6*n,1*n],[x+Math.cos(a+.2)*9.4*n,y+Math.sin(a+.2)*9.4*n,.4]],ra)}};
const zgBoden=M=>{for(const[a,b]of[[12,9],[34,14],[60,12]])M.k(a+2,60,b,2.4,'#12081e',null,0)};
const zgZ=(o,pose,sw)=>{const l=gbLage(o,pose,sw);return{...l,X:l.st?6:l.hu?-4:0,Y:l.hu?2:l.ca?-2:l.q}};
Object.assign(GB_BILD,{
// Der Schattenhirte: Widderschädel, ein Mantel aus schwarzer Wolle, und unter dem Mantel die Herde
zghirte(o,L,pose,fr,sw){const M=gbMal(1,170,144,80,84),z=zgZ(o,pose,sw),{r,f,k}=ZG_S,w=gbRamp('#38264e','#06030c','#9a78c0'),lo=(x,y)=>((x>>1)+(y>>1))%3===0?-.2:(x+y*2)%7===0?.14:0,h=gbRamp('#8a7494','#180c24','#fff0ff');zgBoden(M);
  M.ruck(z.X*.5,z.Y*.5);M.v([[28,8],[50,6],[60,24],[68,60],[10,60],[16,30]],w,lo);for(const[a,b,n]of[[16,50,7],[22,36,8],[30,18,9],[50,16,8],[58,34,8],[63,50,7],[40,30,10],[36,48,10],[50,48,9]])M.k(a,b,n,n*.86,w,lo);
  // die Herde schaut hervor
  for(const[a,b]of[[20,53],[33,56],[49,55],[60,52]]){M.k(a,b+(z.q?.6:0),4,3.4,'#0a0414',null,0);M.v([[a-4,b-2],[a-7,b-1],[a-4,b+1]],f);M.v([[a+4,b-2],[a+7,b-1],[a+4,b+1]],f);if(!z.zu)for(const d of[-1.6,1.6])M.k(a+d,b,.9,.9,'#ff3a5c',null,0)}
  M.ruck(z.X,z.Y);const st=(a,b,c,d)=>{const n=Math.hypot(c-a,d-b),u=(c-a)/n,v=(d-b)/n;M.g(a,b,c,d,1.7,1.5,gbRamp('#6a4a5a','#140814','#e0b0c0'));const P=(i,j)=>[c+u*i-v*j,d+v*i+u*j];M.kette([[c,d,1.6],[...P(8,1),1.6],[...P(12,7),1.6],[...P(8,12),1.5],[...P(2,11),1],[...P(1,8),.5]],gbRamp('#b080d8','#200a38','#ffffff'));M.glut(...P(6,7),2.2,'#ff3a5c')};
  if(z.st){st(30,24,84,22);M.kette([[46,18,6],[58,24,4],[64,23,3]],w,lo);zgHand(M,65,23,.2,k,.8)}else if(z.ca){st(64,34,66,-24);M.kette([[48,16,6],[60,8,4],[65,0,3]],w,lo);zgHand(M,65,-1,-1,k,.8)}else{st(68,60,68,-6);M.kette([[48,18,6],[60,24,4],[66,20,3]],w,lo);zgHand(M,67,20,-.6,k,.8)}
  M.kette([[30,18,6],[20,30,4.4],[22,42,3]],w,lo);zgHand(M,23,43,1.5,k,.8);
  // Widderschädel mit eingerollten Hörnern
  const horn=(s,ra)=>{const l=[];for(let i=0;i<13;i++){const t=i/12,a=-1.9+t*6.4,n=13-t*9;l.push([40+s*(11+Math.cos(a)*n*.72),0+Math.sin(a)*n*.9,5-t*4])}M.kette(l,ra,(x,y)=>(x+y)%4===0?-.24:0)};horn(-1,h);horn(1,h);
  M.k(40,-4,8.6,8,k);M.v([[33,0],[48,0],[46,13],[43,17],[38,17],[35,12]],k);for(const s of[-1,1]){M.k(40+s*4.4+1,-1,2.8,2.7,'#0a0410',null,0);if(!z.zu){M.k(40+s*4.4+1,-.8,1.6,1.5,'#ff3a5c',null,0);M.p(40+s*4.4+.6,-1.6,'#ffffff')}}M.p(39,11,'#1a0c20',1,3);M.p(42,11,'#1a0c20',1,3);M.ln(41,-10,40,-5,k[1]);
  if(z.st||z.ca||z.hu)M.v([[37,17],[45,17],[43,22],[39,22]],'#1a0410');zgFunken(M,[[4,14],[76,40]],ZG_F.nacht,z.q);return M.aus(L)},
// Die Nebelhexe: kein Boden unter ihr, nur grüner Rauch. Aus den Haaren wachsen Kräuter
zghexe(o,L,pose,fr,sw){const M=gbMal(1,170,144,80,84),z=zgZ(o,pose,sw),{r,f,h}=ZG_S,n=gbRamp('#4a7a4a','#0c1a18','#d0ffa8'),k=z.q?1.6:-1.6,P=ZG_F.moor;
  for(const[a,b,c]of[[6,56,11],[22,60,13],[44,60,14],[64,58,12],[78,54,8]])M.k(a+k*.6,b,c,4,n,null,0);M.ruck(z.X*.6,z.Y);
  for(const l of[[[30,46,7],[14,40+k,5],[2,46-k,3],[-8,38+k,1]],[[50,46,7],[66,42-k,5],[78,48+k,3],[86,40-k,1]]])M.kette(l,n);
  M.v([[30,14],[50,14],[56,34],[64,54],[56,50],[50,58],[43,51],[36,60],[30,51],[20,56],[25,34]],r,(x,y)=>(x+(y>>2))%6===0?-.2:0);M.v([[37,18],[46,18],[48,48],[42,53],[35,48]],f);for(const y of[24,31,38])M.k(42,y,2,1.8,P[1],null,0);
  M.ruck(z.X,z.Y);const arm=(l,w)=>{M.kette(l,r);const[a,b]=l[l.length-1];zgHand(M,a,b,w,h,1.1)};
  if(z.ca){arm([[32,18,4],[18,6,3],[14,-14,2.2]],-1.7);arm([[50,18,4],[64,6,3],[68,-14,2.2]],-1.4);for(const x of[14,68])zgZunge(M,x,-20,16,4.4,P,z.q)}else if(z.st){arm([[32,18,4],[24,30,3],[28,40,2.2]],1.4);arm([[50,18,4],[66,18,3],[78,24,2.2]],.2);zgZunge(M,84,26,14,4,P,z.q,.9)}else{arm([[32,18,4],[18,24,3],[12,14+k,2.2]],-2);arm([[50,18,4],[64,26,3],[70,18-k,2.2]],-.9);zgZunge(M,71,10-k,11,3.2,P,z.q)}
  // Haar wie Schlingpflanzen
  for(const[a,b]of[[12,-14],[6,2],[12,20],[70,-10],[74,6],[66,22]])M.kette([[41,-2,5],[(41+a)/2,b*.5-4+k,3.4],[a+k,b,.8]],gbRamp('#3a5a34','#0a180e','#b0e880'));for(const[a,b]of[[14,-12],[9,2],[69,-9],[72,6]]){M.k(a+k,b,2,1.8,'#d8a0ff',null,0);M.p(a+k,b,'#ffffff')}
  M.k(41,1,9,10,h);M.v([[34,6],[48,6],[43,17],[40,17]],h);M.kette([[45,3,2],[52,7,1.6],[55,6,.5]],h);
  // Hut, dreimal geknickt
  M.k(40,-6,19,3.6,f);M.v([[29,-7],[33,-20],[42,-26],[36,-36],[24,-38],[40,-42],[52,-28],[51,-7]],r);M.ln(29,-9,51,-9,P[1],2);
  for(const s of[37,46]){M.k(s,0,2.6,2.2,'#0a0410',null,0);if(!z.zu){M.k(s,.2,1.7,1.5,'#ff3a5c',null,0);M.p(s-.4,-.6,'#ffffff')}}if(z.st||z.ca||z.hu)M.k(42,9,3.4,3.4,'#1a0410',null,0);else M.kette([[37,8,.7],[42,10,.8],[47,7,.6]],'#1a0410',null,0);for(const a of[40,43])M.p(a,8,'#f0e8d0',1,2);
  M.ruck();zgFunken(M,[[2,10,1.8],[80,24,1.6],[60,-30],[16,-34]],P,z.q);return M.aus(L)},
// Der Kettenkoloss: ein Schmiedeofen auf zwei Beinen, die Ketten sind gesprengt
zgkoloss(o,L,pose,fr,sw){const M=gbMal(1,170,144,80,84),z=zgZ(o,pose,sw),{r,f,h}=ZG_S,e=ZG_EISEN,P=ZG_F.feuer,k=z.q?1.6:-1.6;zgBoden(M);
  zgKette(M,[[30,14],[8,6+k],[-6,16-k],[-14,8+k]],e);zgKette(M,[[54,14],[70,0-k],[86,4+k]],e);
  for(const[a,c,ra]of[[52,58,f],[28,24,r]]){M.kette([[a,42,9],[c,52,7],[c,58,7]],ra);M.v([[c-9,54],[c+9,54],[c+11,61],[c-10,61]],e);}
  M.ruck(z.X*.6,z.Y);M.kette([[40,38,17],[40,20,20]],r,GB_HAUT);M.v([[22,40],[58,40],[60,46],[20,46]],e);M.k(40,43,4,3.6,e);
  // Ofentür in der Brust
  M.k(40,24,12.4,11.6,e);M.k(40,24,10,9.4,'#1a0608',null,0);M.k(40,25.4,8.6,7.6,P[0],null,0);for(const[a,g_]of[[34,8],[40,12],[46,8]])zgZunge(M,a,32,g_,3,P,z.q);for(const a of[33,38,43,48])M.ln(a,15,a,33,e[1],1.6);
  for(const[a,b]of[[24,10],[56,10]]){M.k(a,b,9,7.6,e);for(const d of[-4,0,4])zgZacke(M,a+d,b-5,a+d*1.8,b-15,1.8,e)}
  M.ruck(z.X,z.Y);const ham=(x,y,w)=>{const c=Math.cos(w),s=Math.sin(w),Q=(i,j)=>[x+c*i-s*j,y+s*i+c*j];M.g(...Q(-12,0),...Q(22,0),1.9,1.9,gbRamp('#5a3a2a','#140810','#d8a070'));M.v([Q(20,-12),Q(33,-12),Q(33,12),Q(20,12)],e);M.ln(...Q(22,-10),...Q(22,10),e[6]);zgRiss(M,[Q(26,-9),Q(28,-2),Q(25,4),Q(29,10)],P)};
  M.kette([[22,12,7],[10,26,6],[10,40,5.4]],r,GB_HAUT);M.k(10,43,6.4,6,h);M.v([[4,33],[16,33],[16,38],[4,38]],e);zgKette(M,[[10,38],[2,46],[2,56+k*.6]],e);
  if(z.st){M.kette([[56,12,7],[68,20,6],[78,28,5]],r);ham(76,28,.5);M.k(78,29,6,5.6,h)}else if(z.ca){M.kette([[56,12,7],[68,2,6],[66,-14,5]],r);ham(66,-14,-1.9);M.k(66,-15,6,5.6,h)}else{M.kette([[56,12,7],[70,18,6],[72,32,5]],r);ham(72,32,-1.2);M.k(72,33,6,5.6,h)}
  M.k(41,-3,8.4,8,h);M.v([[32,-4],[50,-4],[50,4],[32,4]],e);M.v([[34,-1.4],[49,-1.4],[49,1.4],[34,1.4]],'#0a0410');if(!z.zu)for(const a of[38,45]){M.k(a,0,1.7,1.3,'#ff3a5c',null,0);M.p(a,-.6,'#ffffff')}for(const[a,b,c]of[[34,-9,26],[48,-9,56]])M.kette([[a,b,3],[c,b-6,2.2],[c+(c<40?-1:1),b-14,.7]],ZG_S.k);
  for(const a of[36,40,44])M.p(a,6,'#f0e8d0',2,3);for(const[a,h_]of[[36,9],[41,13],[46,9]])zgZunge(M,a,-9,h_,2.6,P,z.q);M.ruck();zgFunken(M,[[0,28],[84,20],[64,-24],[14,-10]],P,z.q);return M.aus(L)},
// Der Gezeitenfürst: Krakenbart, Korallen auf dem Dreispitz, der Anker leuchtet
zghauke(o,L,pose,fr,sw){const M=gbMal(1,170,144,80,84),z=zgZ(o,pose,sw),{r,f,h}=ZG_S,t=gbRamp('#2a5a80','#040c20','#a0f0ff'),ko=gbRamp('#c85a7a','#2a0c24','#ffd0d8'),go=gbRamp('#b8862a','#2a1010','#fff0a0'),k=z.q?1.6:-1.6,e=gbRamp('#5a8a98','#08202c','#e0ffff');
  M.v([[-14,62],[-20,34+k],[-10,16],[4,10+k],[14,18],[6,22],[4,34],[14,50],[70,50],[78,34],[76,24],[70,20],[82,14+k],[94,26],[96,44+k],[92,62]],t,(x,y)=>(x+Math.round(Math.sin(y*.2)*4))%7===0?.16:0);for(const[a,b,n]of[[-16,30,4],[-8,16,4.6],[4,11,4.6],[82,15,4.6],[92,26,4]])M.k(a,b+k,n,n*.7,'#e0ffff',null,0);
  M.ruck(z.X*.5,z.Y*.5);M.v([[26,10],[56,10],[62,30],[68,60],[52,56],[42,60],[32,56],[14,60],[20,30]],r,(x,y)=>(x+(y>>2))%7===0?-.18:0);M.ln(41,14,41,56,go[4]);for(const y of[22,30,38,46])M.k(45,y,1.7,1.6,go);for(const[a,b]of[[24,38],[58,42],[22,50],[62,52]]){M.k(a,b,3,2.8,gbRamp('#a8b8b0','#1a2a30','#ffffff'));M.k(a,b,1.2,1.1,'#0a1420',null,0)}
  M.ruck(z.X,z.Y);for(const a of[25,57]){M.k(a,13,8,5.4,go);for(const d of[-5,0,5])M.kette([[a+d,16,1.3],[a+d+k*.4,22,.7]],go)}
  const an=(x,y,w)=>{const c=Math.cos(w),s=Math.sin(w),Q=(i,j)=>[x+c*i-s*j,y+s*i+c*j];M.g(...Q(-10,0),...Q(26,0),2.2,2.2,e);M.g(...Q(-6,-7),...Q(-6,7),1.6,1.6,e);M.kette([[...Q(14,-15),.8],[...Q(22,-11),2.6],[...Q(27,0),3.2],[...Q(22,11),2.6],[...Q(14,15),.8]],e);for(const j of[-1,1])M.v([Q(12,j*18),Q(20,j*15),Q(15,j*10)],e);M.k(...Q(-12,0),3,3,e);M.k(...Q(-12,0),1.4,1.4,'#0a1420',null,0);zgRiss(M,[Q(0,0),Q(9,1),Q(18,-1),Q(25,0)],ZG_F.eis)};
  const c=z.st?[[56,14,5.4],[66,20,4.4],[74,20,3.6]]:z.ca?[[56,14,5.4],[68,6,4.4],[68,-8,3.6]]:[[56,14,5.4],[68,20,4.4],[70,30,3.6]];M.kette(c,r);an(c[2][0],c[2][1],z.st?.1:z.ca?-1.7:-1.35);M.k(c[2][0],c[2][1],4,3.8,h);
  M.kette([[26,14,5.4],[12,24,4.2],[6,38,3.4]],r);for(const[a,b]of[[-4,52],[4,55],[12,52]])M.kette([[6,38,2.6],[(6+a)/2+k*.5,46,2],[a+k,b,.7]],t);
  M.k(41,-1,9,9,h);// Bart aus Fangarmen
  for(const[a,b,d]of[[30,18,-3],[35,24,2],[41,27,-2],[47,24,3],[53,17,2]]){M.kette([[41+(a-41)*.5,5,3],[a,b*.6+2,2.4],[a+d+k*.6,b,.8]],t);for(const u of[.4,.7])M.p(41+(a-41)*u,5+(b-5)*u,'#d8ffff')}
  for(const s of[37,46]){M.k(s,-1,2.5,2.2,'#0a0410',null,0);if(!z.zu){M.k(s,-.8,1.6,1.4,'#ff3a5c',null,0);M.p(s-.4,-1.6,'#ffffff')}}M.v([[24,-6],[33,-9],[41,-6],[50,-9],[59,-6],[52,-17],[41,-13],[30,-17]],f);M.kette([[25,-7,.9],[41,-6.6,1],[58,-7,.9]],go);
  for(const[a,b,x,y]of[[31,-15,24,-28],[36,-14,33,-32],[47,-14,50,-31],[52,-15,60,-27]]){M.kette([[a,b,2],[(a+x)/2,(b+y)/2,1.6],[x,y,.6]],ko);M.g((a+x)/2,(b+y)/2,(a+x)/2+(x<41?-6:6),(b+y)/2-4,1.2,.5,ko)}
  M.ruck();for(const[a,b,n]of[[0,60,14],[28,61,16],[58,61,16],[84,60,12]])M.k(a+k*.6,b,n,2.6,t,null,0);for(const[a,b,n]of[[4,59,7],[34,60,8],[62,60,8]])M.k(a-k*.6,b,n,.8,'#c8f8ff',null,0);return M.aus(L)},
// Der Eisriese: Das Eis ist über die Arme gewachsen und hört nicht mehr auf
zggunnar(o,L,pose,fr,sw){const M=gbMal(1,170,144,80,84),z=zgZ(o,pose,sw),{r,f}=ZG_S,ei=gbRamp('#7ac8f0','#143060','#ffffff'),e2=gbRamp('#4a88c8','#0c1c48','#d0f8ff'),pe=gbRamp('#8a90b8','#1a1a3a','#ffffff'),P=ZG_F.eis,k=z.q?1.6:-1.6,gl=(x,y)=>(x*2+y)%13===0?.24:(x-y)%11===0?-.12:0;
  for(const[a,b]of[[0,16],[30,18],[62,16],[82,10]])M.k(a,61,b,2,'#d0f0ff',null,0);M.ruck(z.X*.4,z.Y*.4);
  for(const[a,b,c,d,w]of[[24,20,2,0,6],[30,14,16,-18,6.4],[52,14,66,-16,6.4],[58,20,80,2,6]])zgZacke(M,a,b,c,d,w,e2);
  M.ruck();for(const[a,c,ra]of[[52,58,f],[28,24,r]]){M.kette([[a,42,9.4],[c,52,7.6],[c,58,7]],ra);for(const d of[-6,0,6])zgZacke(M,c+d,60,c+d*1.2,47-Math.abs(d)*.4,3.2,ei)}
  M.ruck(z.X*.6,z.Y);M.kette([[40,38,16],[40,18,20]],r,GB_HAUT);M.v([[24,22],[40,12],[57,22],[54,38],[41,44],[27,38]],e2,gl);zgRiss(M,[[40,16],[36,24],[43,29],[39,40]],P,3);
  for(const[a,b,n]of[[22,8,8],[31,5,8],[41,4,8],[51,5,8],[59,9,8]])M.k(a,b,n,6,pe,GB_FELL);
  M.ruck(z.X,z.Y);const faust=(x,y)=>{M.k(x,y,9,8.4,ei,gl);for(const[a,b]of[[-9,-8],[-2,-13],[6,-11],[12,-4],[10,6]])zgZacke(M,x+a*.5,y+b*.5,x+a*1.3,y+b*1.3,2.8,ei)};
  M.kette([[20,14,8],[6,24,7],[6,38,7.4]],e2,gl);faust(5,42);const c=z.st?[[60,14,8],[70,22,7],[80,28,7]]:z.ca?[[60,14,8],[72,2,7],[70,-14,7]]:[[60,14,8],[74,24,7],[74,38,7]];M.kette(c,e2,gl);faust(c[2][0],c[2][1]+(z.ca?-4:3));
  M.k(41,-5,9.4,9,ZG_S.h);for(const[a,b]of[[31,12],[35,18],[41,22],[47,18],[51,11]])zgZacke(M,41+(a-41)*.8,0,a,b,2.4,ei);for(const s of[37,46]){M.k(s,-6,2.5,2.1,'#0a0410',null,0);if(!z.zu){M.k(s,-5.8,1.6,1.4,'#ff3a5c',null,0);M.p(s-.4,-6.6,'#ffffff')}}M.ln(33,-10,40,-8,'#ffffff',2);M.ln(50,-10,43,-8,'#ffffff',2);if(z.st||z.ca||z.hu)M.k(42,2,3.4,3,'#1a0410',null,0);
  for(const[a,b,x,y]of[[33,-10,24,-24],[37,-12,34,-31],[42,-13,43,-34],[47,-12,53,-30],[50,-9,61,-22]])zgZacke(M,a,b,x,y,2.6,ei);M.ruck();zgFunken(M,[[-6,8],[88,16],[20,-26],[70,-28],[92,44]],P,z.q);return M.aus(L)},
// Der Moorwächter: ein Hügel aus Schlamm und Schilf, in der Laterne brennt das Moor
zgbertold(o,L,pose,fr,sw){const M=gbMal(1,170,144,80,84),z=zgZ(o,pose,sw),{r,f,h}=ZG_S,m=gbRamp('#3a4a34','#080e10','#b0d880'),m2=gbRamp('#4a3a4e','#0c0814','#c0a0c0'),sch=gbRamp('#7a8a4a','#14200e','#f0f0b0'),P=ZG_F.moor,k=z.q?1.6:-1.6;
  for(const[a,b]of[[-2,13],[24,16],[56,16],[80,12]])M.k(a,60.6,b,2.8,gbRamp('#2a3a34','#060a0c','#80a870'),null,0);M.ruck(z.X*.3,z.Y*.4);
  for(const[a,b,c,d]of[[18,30,2,-2],[24,20,12,-16],[30,14,26,-24],[56,16,64,-18],[62,28,80,2]]){M.kette([[a,b,1.7],[(a+c)/2+k*.4,(b+d)/2,1.3],[c+k,d,.6]],sch);M.g(c+k,d,c+k-1,d+8,1.9,1.6,gbRamp('#7a4a2a','#1a0c10','#f0c080'))}
  M.v([[8,62],[12,42],[20,22],[32,8],[50,8],[62,22],[70,42],[76,62]],m2,(x,y)=>gbZ(x>>2,y>>1)>.76?-.2:gbZ(x>>2,y>>1)<.14?.14:0);for(const[a,b,n]of[[18,26,9],[30,11,9],[48,10,9],[60,24,8],[14,44,8],[68,44,8]])M.k(a,b,n,n*.62,m,GB_FELL);
  for(const[a,b,n]of[[16,34,12],[24,20,14],[36,18,18],[52,18,16],[62,32,12],[44,34,16],[28,40,14]])M.kette([[a,b,2.2],[a+k*.5,b+n*.6,1.6],[a+k,b+n,.5]],m);for(const[a,b]of[[24,50],[40,54],[56,49]]){M.k(a,b,3.4,3,gbRamp('#c0c8a8','#1c2a20','#ffffff'));M.p(a-1.6,b,'#0a1410');M.p(a+1.4,b,'#0a1410')}
  M.ruck(z.X,z.Y);const lat=(x,y)=>{M.ln(x,y-6,x,y,'#c8b070',2);M.v([[x-6,y],[x+6,y],[x+8,y+16],[x-8,y+16]],gbRamp('#4a4c5a'));M.v([[x-4,y+2],[x+4,y+2],[x+5.6,y+14],[x-5.6,y+14]],P[1]);M.k(x,y+9,3,4,P[2],null,0);for(const d of[-6,0,6])zgZunge(M,x+d,y+3,d?16:26,d?3.4:4.6,P,z.q);M.ln(x-6,y,x+6,y,'#c8b070',2);M.ln(x-8,y+16,x+8,y+16,'#c8b070',2)};
  const c=z.st?[[58,20,6],[72,18,5],[82,14,4]]:z.ca?[[58,20,6],[72,6,5],[72,-14,4]]:[[58,20,6],[72,16,5],[76,4,4]];M.kette(c,m2);zgHand(M,c[2][0],c[2][1],1.4,m,.9);lat(c[2][0]+1,c[2][1]+7);M.kette([[22,22,6],[8,32,5],[4,44+k*.5,4]],m2);zgHand(M,4,46+k*.5,1.6,m,1.1);
  M.k(41,3,9.4,9,h);for(const[a,b]of[[31,24],[36,31],[42,34],[48,30],[53,22]])M.kette([[41+(a-41)*.6,8,3.2],[a,b*.6+4,2.6],[a+k*.6,b,.7]],gbRamp('#a8b098','#1c2a20','#ffffff'));M.v([[30,2],[32,-10],[41,-16],[51,-10],[53,2],[47,-3],[36,-3]],m,GB_FELL);
  for(const s of[37,46]){M.k(s,2,2.5,2.2,'#0a0410',null,0);if(!z.zu){M.k(s,2.2,1.6,1.4,'#ff3a5c',null,0);M.p(s-.4,1.4,'#ffffff')}}if(z.st||z.ca||z.hu)M.k(42,10,3,2.8,'#1a0410',null,0);for(const[a,b,x,y]of[[34,-9,20,-24],[48,-10,60,-26]]){M.kette([[a,b,2.4],[(a+x)/2,(b+y)/2+1,1.9],[x,y,.6]],gbRamp('#6a4a34','#140a14','#e0b080'));M.g((a+x)/2,(b+y)/2,(a+x)/2,(b+y)/2-9,1.3,.5,gbRamp('#6a4a34','#140a14','#e0b080'))}
  M.ruck();zgFunken(M,[[-8,30,1.8],[90,30,1.6],[14,-24],[56,-30]],P,z.q);return M.aus(L)},
// Die Schattenklinge: zwei Schwerter statt Händen, der Schal wird zu Flügeln
zgtarek(o,L,pose,fr,sw){const M=gbMal(1,170,144,80,84),z=zgZ(o,pose,sw),{r,f,h,k:kn}=ZG_S,s=gbRamp('#a8a0d0','#18102c','#ffffff'),k=z.q?2:-2,P=ZG_F.blut;zgBoden(M);
  M.ruck(z.X*.6,z.Y);for(const l of[[[38,8,4],[16,-6+k,6],[-6,-10-k,4],[-22,2+k,.7]],[[38,12,4],[14,10-k,6],[-6,14+k,3.6],[-18,24-k,.7]],[[38,16,4],[20,28+k,5],[6,38-k,.7]]])M.kette(l,f,(x,y)=>(x+y)%5===0?-.2:0);
  M.ruck(z.X*.4,0);M.kette([[44,38,5],[54,48,3.6],[50,59,2.4]],f);M.kette([[38,38,5.4],[28,48,4],[30,59,2.6]],r);M.v([[25,60],[38,60],[36,56],[29,56]],r);M.v([[46,60],[59,60],[56,56],[49,56]],f);
  M.ruck(z.X,z.Y);M.kette([[41,38,6],[41,26,6.6],[42,14,9.4]],r,GB_HAUT);for(const y of[18,23,28]){M.ln(34,y,40,y+2,f[0]);M.ln(50,y,44,y+2,f[0])}M.v([[33,34],[50,34],[56,48],[49,44],[44,52],[38,45],[30,50]],f);
  // das zerbrochene Siegel, jetzt eine Wunde
  M.k(42,16,4,4,P[0],null,0);M.k(42,16,2.6,2.6,P[1],null,0);M.p(42,15,'#ffffff');zgRiss(M,[[42,16],[46,21],[44,26]],P);zgRiss(M,[[42,16],[37,12],[35,8]],P);
  const kl=(l,x,y)=>{M.kette(l,r);const[a,b]=l[l.length-1],n=Math.hypot(x-a,y-b),u=(x-a)/n,v=(y-b)/n;M.v([[a-v*3,b+u*3],[a+u*n*.7-v*3.4,b+v*n*.7+u*3.4],[x,y],[a+u*n*.6+v*1.6,b+v*n*.6-u*1.6],[a+v*3,b-u*3]],s);M.ln(a,b,x-u*4,y-v*4,'#ffffff');for(const t of[.2,.4,.6])M.p(a+u*n*t+v,b+v*n*t-u,P[1],2,1)};
  if(z.st){kl([[34,14,4],[46,24,3.2],[56,28,2.4]],88,36);kl([[50,12,4],[62,10,3.2],[70,12,2.4]],102,10)}else if(z.ca){kl([[34,14,4],[22,4,3.2],[20,-8,2.4]],8,-38);kl([[50,12,4],[62,4,3.2],[66,-8,2.4]],80,-38)}else{kl([[34,14,4],[22,24,3.2],[26,36,2.4]],8,60);kl([[50,12,4],[64,20,3.2],[66,30,2.4]],90,8)}
  M.k(43,1,7.4,7.6,h);M.v([[37,3],[50,3],[46,12],[42,12]],kn);for(const[a,b,x,y]of[[38,-4,24,-12],[39,-6,28,-22],[43,-7,40,-24],[47,-5,54,-18]])M.kette([[a,b,3],[(a+x)/2,(b+y)/2+k*.3,2.2],[x+k*.4,y,.6]],kn);M.v([[36,-1],[52,-1],[52,2.4],[36,2.4]],'#0a0410');if(!z.zu)for(const a of[41,48]){M.k(a,.8,1.8,1.3,'#ff3a5c',null,0);M.p(a,.2,'#ffffff')}M.ln(47,3,46,11,P[1]);
  M.ruck();zgFunken(M,[[0,30],[80,44],[66,-26]],P,z.q);return M.aus(L)},
// Die Schattenschützin: Geweih, vier Arme, und jeder Pfeil zielt auf die Sonne an Kaels Brust
zgjaegerin(o,L,pose,fr,sw){const M=gbMal(1,170,144,80,84),z=zgZ(o,pose,sw),{r,f,h,k:kn}=ZG_S,k=z.q?1.6:-1.6,P=ZG_F.gold,ho=gbRamp('#8a5a5a','#1c0a18','#ffd0b0');zgBoden(M);
  M.ruck(z.X*.5,z.Y*.5);for(const l of[[[34,12,5],[18,26,6],[8,46+k,4],[2,58,.8]],[[36,14,5],[24,36,6],[20,58,1]]])M.kette(l,f,(x,y)=>(x+y)%6===0?-.2:0);M.ruck(z.X*.4,0);M.kette([[44,40,5],[52,50,3.4],[48,59,2.4]],f);M.kette([[38,40,5.4],[30,50,3.8],[32,59,2.6]],r);
  M.ruck(z.X,z.Y);M.kette([[41,40,6.6],[41,28,6],[42,14,8.6]],r,GB_HAUT);M.v([[33,34],[50,34],[55,50],[47,45],[41,54],[36,45],[28,50]],f);M.ln(34,10,50,32,'#c8a070',2);for(const[a,b]of[[24,-6],[20,-2],[28,-9]]){M.g(34,22,a,b,.9,.9,ho);M.v([[a-3,b-2],[a,b-8],[a+3,b-1]],gbRamp('#c84a5a'))}
  const bogen=(x,y,n,w)=>{const c=Math.cos(w),s=Math.sin(w),Q=(i,j)=>[x+c*i-s*j,y+s*i+c*j],zu=z.st?-4:z.ca?-15:-9;M.kette([[...Q(-6,-n),.7],[...Q(4,-n*.7),1.8],[...Q(7,-n*.25),2.3],[...Q(6,0),2.6],[...Q(7,n*.25),2.3],[...Q(4,n*.7),1.8],[...Q(-6,n),.7]],kn);M.ln(...Q(-6,-n),...Q(zu,0),'#fff0ff');M.ln(...Q(-6,n),...Q(zu,0),'#fff0ff');if(!z.st){M.g(...Q(zu,0),...Q(20,0),.9,.9,P[1]);M.v([Q(18,-3),Q(28,0),Q(18,3)],P[2]);M.k(...Q(24,0),2.2,2.2,P[1],null,0);M.k(...Q(24,0),1.2,1.2,'#ffffff',null,0)}return Q(zu,0)};
  const y=z.ca?4:16;M.kette([[50,12,4],[60,y,3],[69,y+1,2.4]],r);const s1=bogen(66,y+1,30,z.ca?-.25:0);M.k(72,y+1,3,3,h);M.kette([[34,13,4],[40,22,3],[...s1,2.2]],r);M.k(...s1,2.8,2.6,h);
  // das zweite Armpaar hält den Zettel und den nächsten Pfeil
  M.kette([[35,20,3.2],[22,26,2.6],[16,18+k,2]],f);M.k(16,18+k,2.6,2.4,h);M.v([[10,4+k],[21,5+k],[20,17+k],[9,16+k]],gbRamp('#e8dcc0','#5a3a3a','#ffffff'));M.k(15,10+k,2.6,2.6,'#ffb020',null,0);for(let i=0;i<8;i++){const w=i*.785;M.p(15+Math.cos(w)*4.4,10+k+Math.sin(w)*4.4,'#ffb020')}
  M.k(43,1,7,7.4,h);M.v([[38,4],[49,4],[45,12],[42,12]],h);for(const l of[[[37,-3,3.4],[30,8,3],[28,22+k,.7]],[[38,-1,3],[34,12,2.4],[35,24,.6]],[[48,-4,2.4],[52,6,1.8],[51,14,.5]]])M.kette(l,gbRamp('#7a5a78','#140820','#e8c8e8'));M.k(42,-4,7,4,gbRamp('#7a5a78','#140820','#e8c8e8'));for(const a of[41,48]){M.k(a,1,2.2,1.9,'#0a0410',null,0);if(!z.zu){M.k(a,1.2,1.5,1.3,'#ff3a5c',null,0);M.p(a-.4,.4,'#ffffff')}}if(z.st||z.ca||z.hu)M.k(45,8,1.8,2,'#1a0410',null,0);
  for(const s of[-1,1]){const x=43+s*4;M.kette([[x,-6,2.2],[x+s*8,-16,2],[x+s*9,-28,1.6],[x+s*5,-38,.5]],kn);for(const[a,b,c,d]of[[8,-16,17,-20],[9,-24,19,-32],[8,-28,2,-34]])M.g(x+s*a,b,x+s*c,d,1.4,.5,kn)}
  M.ruck();zgFunken(M,[[0,8],[4,36],[72,48]],P,z.q);return M.aus(L)}
});
const ZG_WAHN={hirte:'zghirte',hexe:'zghexe',koloss:'zgkoloss',hauke:'zghauke',gunnar:'zggunnar',bertold:'zgbertold',tarek:'zgtarek',kgjaegerin:'zgjaegerin'};

/* ---------- Menschen ----------
   Wer wirklich Mensch ist, bleibt einer: Umhang ab, Helm weg, Verband, und bei den Großen des Ordens das Licht, das sie rufen.
   ZG_MENSCH malt hinter (hinten) und vor (vorn) die Figur; Mitte x=40, Füße y=61, das Gesicht schaut nach links.
   z: X Y Lage des Körpers, q Takt der Flammen */
const zgBind=(M,z,arm=1)=>{M.ruck(z.X,z.Y);M.ln(35,32,46,31,'#f0e8dc');M.ln(35,33,46,32,'#c8b8b0');M.p(38,32,'#c03a3a',2,1);M.ln(46,32,49,35,'#e0d4c8');if(arm){M.ln(43,46,46,46,'#f0e8dc',2);M.p(45,46,'#c03a3a')}};
const zgSchramme=(M,z)=>{M.ruck(z.X,z.Y);M.ln(38,48,41,51,'#8a2a2a');M.ln(40,47,43,50,'#c84a4a')};
const ZG_MENSCH={
  wund:{vorn(M,z){zgBind(M,z);zgSchramme(M,z)}},
  schramme:{vorn(M,z){zgSchramme(M,z)}},
  lyra:{hinten(M,z){M.ruck(z.X,z.Y);zgRing(M,41,34,19,['#2a8a5a','#8affb0','#ffffff'],30,.27);for(const d of[-1,1])for(let i=0;i<6;i++){const w=-1.25+i*.36,n=30-i*2.6,k=z.q?.06:0;M.kette([[41+d*4,44,1.8],[41+d*Math.cos(w-k)*n*.6,44+Math.sin(w-k)*n*.6,2.4],[41+d*Math.cos(w-k+.12)*n,44+Math.sin(w-k+.12)*n,.6]],i%2?gbRamp('#9af0b8','#2a7a58','#ffffff'):gbRamp('#e8fff0','#4aa880','#ffffff'))}},vorn(M,z){M.ruck(z.X,z.Y);M.kette([[36,38,.6],[36,41,.7]],'#a8e8ff',null,0);M.ruck();zgFunken(M,[[20,30,.8],[62,34,.8],[26,56,.8],[58,54,.8]],['#2a8a5a','#8affb0','#ffffff'],z.q)}},
  veit:{vorn(M,z){zgSchramme(M,z);zgBind(M,z,0)}},
  kasimir:{hinten(M,z){M.ruck(z.X,z.Y);for(const[a,b,h]of[[26,60,26],[31,54,32],[38,48,34],[46,50,34],[52,56,30],[57,61,22]])zgZunge(M,a,b,h,4.4,ZG_F.feuer,z.q)},vorn(M,z){M.ruck(z.X,z.Y);for(const[a,h]of[[36,9],[40,13],[44,10]])zgZunge(M,a,28,h,2,ZG_F.feuer,z.q,.1);M.ruck();for(const[a,h]of[[28,9],[34,7],[47,8],[54,10]])zgZunge(M,a,62,h,2.4,ZG_F.feuer,z.q);zgFunken(M,[[20,30,.8],[62,26,.8]],ZG_F.feuer,z.q)}},
  magnus:{hinten(M,z){const P=ZG_F.gold;M.ruck(z.X,z.Y);for(let i=0;i<16;i++){const w=i/16*6.283+(z.q?.09:0);zgZacke(M,42+Math.cos(w)*17,34+Math.sin(w)*17,42+Math.cos(w)*(i%2?30:24),34+Math.sin(w)*(i%2?30:24),1.8,i%2?P[1]:P[0])}M.k(42,34,18,18,P[0],null,0);M.k(42,34,16.4,16.4,'#ffe89a',null,0);M.k(42,34,14,14,'#fff8d8',null,0);// die Sonne hat Risse
      zgRiss(M,[[42,17],[46,24],[43,30],[49,36],[57,38]],['#7a4a10','#2a1430','#2a1430']);zgRiss(M,[[28,30],[33,26],[36,20]],['#7a4a10','#2a1430','#2a1430'])},vorn(M,z){zgSchramme(M,z);const P=ZG_F.gold;for(const[a,h]of[[26,8],[33,10],[50,9],[57,7]])zgZunge(M,a,62,h,2,P,z.q)}},
  aurelian:{hinten(M,z){M.ruck(z.X,z.Y);const P=ZG_F.blut,k=z.q?1:-1;for(let i=0;i<18;i++){const w=i/18*6.283+(z.q?.08:0);zgZacke(M,41+Math.cos(w)*16,28+Math.sin(w)*16,41+Math.cos(w)*(i%2?29:22),28+Math.sin(w)*(i%2?29:22),1.7,i%2?P[1]:P[0])}M.k(41,28,17.6,17.6,P[1],null,0);M.k(41,28,16,16,'#0a0412',null,0);
      const f=gbRamp('#241838','#05020a','#8a6ac0');for(const d of[-1,1])for(let i=0;i<5;i++){const w=-.75+i*.42,n=36-i*3;M.kette([[41+d*5,42,2.4],[41+d*Math.cos(w)*n*.6,42+Math.sin(w)*n*.6-k,3],[41+d*Math.cos(w+.2)*n,42+Math.sin(w+.2)*n+k,.6]],f)}},vorn(M,z){for(const[a,h]of[[24,10],[31,7],[51,8],[58,11]])zgZunge(M,a,62,h,2.4,ZG_F.nacht,z.q);M.ruck(z.X,z.Y);zgRiss(M,[[40,42],[43,46],[41,51],[44,56]],ZG_F.blut);M.ruck();zgFunken(M,[[14,36,.8],[68,30,.8]],ZG_F.blut,z.q)}},
  benedikt:{hinten(M,z){M.ruck(z.X,z.Y);zgRing(M,41,36,23,ZG_F.gold,36,.31);// zwölf Kerzen, eine für jedes Gebet
      for(let i=0;i<12;i++){const w=i/12*6.283-1.57,x=41+Math.cos(w)*23,y=36+Math.sin(w)*23;M.g(x,y,x,y+5,1.4,1.4,'#f4ead0');zgZunge(M,x,y,6,1.7,ZG_F.gold,(i+(z.q?1:0))%2)}},vorn(M,z){zgSchramme(M,z)}},
  ignacius:{hinten(M,z){const k=z.q?1.4:-1.4;M.ruck(z.X,z.Y);for(let i=0;i<14;i++){const w=i/14*6.283+(z.q?.1:0);zgZacke(M,41+Math.cos(w)*15,27+Math.sin(w)*15,41+Math.cos(w)*(i%2?26:21),27+Math.sin(w)*(i%2?26:21),1.5,i%2?'#d8b0ff':'#7a40c8')}M.k(41,27,16.6,16.6,'#e8d8ff',null,0);M.k(41.8,27.4,15.4,15.4,'#0c0418',null,0);
      const f=gbRamp('#4a1438','#0c0412','#e06a98');for(const l of[[[44,42,3],[58,38+k,4],[68,44-k,3],[76,38+k,.6]],[[44,46,3],[58,50-k,4],[70,56+k,.7]],[[44,50,3],[54,58+k,3],[62,61,.6]]])M.kette(l,f)},vorn(M,z){for(const[a,b]of[[18,57],[26,60],[56,61],[64,57]]){M.g(a,b,a,b+3,1.3,1.3,'#2a1830');zgZunge(M,a,b,8,1.8,ZG_F.nacht,z.q)}zgFunken(M,[[16,28,.8],[66,20,.8],[60,34,.7]],ZG_F.nacht,z.q)}},
  runhild:{hinten(M,z){M.ruck(z.X,z.Y);const ho=gbRamp('#a8804a','#2a1410','#ffe8b0');M.v([[45,38],[51,36],[53,52],[47,53]],gbRamp('#6a4430','#1a0c10','#e0a878'));for(let i=0;i<7;i++){const w=-1.9+i*.2;M.g(49,38,49+Math.cos(w)*13,38+Math.sin(w)*13,.8,.8,ho);M.k(49+Math.cos(w)*13,38+Math.sin(w)*13,1.6,1.4,'#c84a3a',null,0)}},vorn(M,z){zgSchramme(M,z);M.ruck(z.X,z.Y);for(const a of[0,2])M.ln(33,37+a,37,36.4+a,'#c84a3a');M.ln(36,44,46,54,'#3a2418',2);for(let i=0;i<5;i++)M.p(37+i*2,45+i*2,'#e8c890',1,2)}},
  grimbald:{hinten(M,z){const s=gbRamp('#c0a070','#2a1a14','#fff0c0'),k=z.q?1:-1;M.ruck(z.X,z.Y);// fünf Seile
      for(const[a,b]of[[60,24],[66,34],[68,45],[64,55],[53,18]]){M.kette([[46,42,1.2],[(46+a)/2,(42+b)/2-3+k,1.1],[a-3,b,1]],s);for(let i=0;i<10;i++){const w=i*.63;M.k(a+Math.cos(w)*3.6,b+Math.sin(w)*4.6+k*.5,.9,.9,s,null,0)}}},vorn(M,z){zgSchramme(M,z)}},
  balduin:{hinten(M,z){const h=gbRamp('#8a5a34','#1c0e10','#ffd098');M.v([[52,48],[70,44],[72,58],[54,61]],h,GB_RINDE);M.ln(53,52,71,48,'#e0b040',2);M.v([[54,49],[68,46],[67,52],[55,54]],'#1a0c10')},vorn(M,z){// Kinderschuhe rollen über den Sand
      for(const[a,b,c]of[[18,59,'#a84a3a'],[24,61,'#4a6a8a'],[50,61,'#8a6a3a'],[58,62,'#a84a3a'],[66,61,'#5a7a4a'],[12,61,'#8a6a3a']]){M.v([[a-2,b-3],[a+1,b-3],[a+1.6,b-.6],[a+4,b],[a+4,b+1.4],[a-2,b+1.4]],gbRamp(c));}for(const[a,b]of[[30,62],[46,60],[62,56],[72,60]])M.k(a,b,1.3,1,'#ffd860',null,0);zgSchramme(M,z)}},
  torhauptmann:{hinten(M,z){M.k(61,59,8,2.6,gbRamp('#8a1a2a','#1a0410','#ff9a88'));M.k(61,58.4,3,1.2,gbRamp('#e0b040'))},vorn(M,z){zgBind(M,z)}},
  kgfaehr:{hinten(M,z){const w=gbRamp('#2a5048','#06100e','#a0d8a8'),k=z.q?1:-1;for(const[a,b]of[[20,10],[42,13],[64,10]])M.k(a,60,b,2.6,w,null,0);// was der Fluss behalten hat
      for(const[a,b,s]of[[18,48,1],[26,42,-1],[58,44,1],[67,50,-1]]){M.kette([[a,61,2],[a+s,b+6+k,1.6]],gbRamp('#7a9a8a','#142420','#e0ffe8'));for(const d of[-2,0,2])M.g(a+s,b+6+k,a+s+d*1.2,b+k,.9,.5,gbRamp('#7a9a8a','#142420','#e0ffe8'))}},vorn(M,z){zgSchramme(M,z);M.ruck(z.X,z.Y);M.k(36,36,1.5,1.3,'#d8ff7a',null,0);M.ruck();for(const[a,b]of[[24,11],[56,12]])M.k(a,62,b,1.4,'#4a7a68',null,0)}},
  silbermeisterin:{hinten(M,z){M.ruck(z.X,z.Y);M.k(42,32,21,21,'#5a70b0',null,0);M.k(42,32,19.6,19.6,'#e8f0ff',null,0);for(const[a,b,n]of[[34,24,3.6],[50,38,4],[48,21,2.4]])M.k(a,b,n,n*.8,'#c0d0f0',null,0)},vorn(M,z){M.ruck(z.X,z.Y);// die alte Narbe: vier Krallen breit
      for(let i=0;i<4;i++)M.ln(37+i*2.2,42,35.6+i*2.2,50,'#c84a5a');M.ln(33,37,35,40,'#d88a8a');M.ruck();zgFunken(M,[[18,34,.8],[66,28,.8],[60,54,.8]],['#5a70b0','#e8f4ff','#ffffff'],z.q)}},
  vampirmeister:{hinten(M,z){M.ruck(z.X,z.Y);const P=ZG_F.gold;for(let i=0;i<12;i++){const w=i/12*6.283+(z.q?.12:0);zgZacke(M,42+Math.cos(w)*13,32+Math.sin(w)*13,42+Math.cos(w)*(i%2?29:21),32+Math.sin(w)*(i%2?29:21),2.2,i%2?'#ffe890':'#e0a030')}for(let i=0;i<8;i++){const w=i/8*6.283,x=42+Math.cos(w)*21,y=32+Math.sin(w)*21;M.v([[x,y-3],[x+2.4,y],[x,y+3],[x-2.4,y]],gbRamp('#c8e0f0','#3a5878','#ffffff'))}M.k(42,32,14,14,P[1],null,0);M.k(42,32,12,12,'#fff8d8',null,0)},vorn(M,z){M.ruck(z.X,z.Y);M.p(39,42,'#a01828',1,2);M.p(42,42,'#a01828',1,2);zgSchramme(M,z)}}
};
function zgMenschMalen(o,P,f){const z={X:P.ho?P.ho[0]:0,Y:P.ho?P.ho[1]:0,q:o.bw?(o.bw.ph>2&&o.bw.ph<9?1:0):o.sw?1:0},A=ZG_MENSCH[f],ho=P.ho;
  if(A.hinten){const M=gbMal(1,170,144,80,84),L=[];A.hinten(M,z);M.aus(L);P.unshift(...L)}if(A.vorn){const M=gbMal(1,170,144,80,84);A.vorn(M,z);M.aus(P)}P.ho=ho;return P}
{const alt=hdMake;hdMake=function(o){if(!o.zgm||!ZG_MENSCH[o.zgm])return alt(o);const{zgm,...r}=o;return zgMenschMalen(o,alt(r),zgm)}}
// Lage des Oberkörpers je Maler, damit alles Zusätzliche mitgeht: [Hieb x, getroffen x, Hieb y, Zauber y, getroffen y, Ruhe y im zweiten Takt, Ruhe y im ersten]
const ZG_LAGE={golem:[0,-3,0,0,2,1],schrat:[0,-2,0,0,0,1],kraehe:[4,-2,0,0,4,-2],wurm:[8,-3,6,-4,4,1],archivar:[3,-3,0,0,2,-1.4],skelett:[3,-2,0,0,2,1],wyrm:[7,-4,6,-5,3,1],huegelk:[3,-2,0,0,2,1],mondlose:[0,0,0,0,0,0],wolfreiter:[3,0,0,0,0,1],
  vharn:[7,-4,8,-6,4,1],aelis:[7,-4,-8,-8,-5,1,-8],linnar:[9,-6,5,-4,5,1],marun:[12,-4,14,-6,4,1],ilvar:[7,-4,5,-6,4,1],vesper:[8,-4,-8,-8,-4,2,-8],ysmera:[8,-4,-6,-6,-2,1,-6],rhovan:[9,-6,6,-3,4,1],odrun:[9,-7,2,-7,5,1],
  gkecho:[5,-3,0,-3,0,1],heimweh:[4,-3,0,0,0,1],rattenkoenig:[6,-3,0,-3,2,1],rittmeister:[4,-3,0,-3,2,1],kgkeiler:[6,-3,0,0,2,1],kghirsch:[5,-3,12,-3,3,1]};
{const alt=monMake;monMake=function(o,P,pose,fr,sw){
  const B_=o.zg&&ZG_BILD[o.zg];if(!B_)return alt(o,P,pose,fr,sw);
  const l=gbLage(o,pose,sw),a=ZG_LAGE[o.mon]||[5,-4,0,0,2,1],z={...l,X:l.st?a[0]:l.hu?a[1]:0,Y:l.st?a[2]:l.ca?a[3]:l.hu?a[4]:a[5]*l.q+(a[6]||0)};
  if(B_.hinten){const M=zgMal();B_.hinten(M,z);M.aus(P)}
  const von=P.length;alt(o,P,pose,fr,sw);if(B_.ton)zgFaerben(P,von,o.zg,B_.ton);
  if(B_.vorn){const M=zgMal();B_.vorn(M,z);M.aus(P)}
  return P}}

/* ---------- Wer wie aussieht ---------- */
const zgOhneSchal=(id,l,n)=>{LK[id]={...l};NF[id]={...NF[l.nf],...n};nfAnmelden(id)};
zgOhneSchal('runhildz',LK.runhild,{schal:null,f:'offen'});zgOhneSchal('silbermeisterinz',LK.silbermeisterin,{pelz:null});zgOhneSchal('vampirmeisterz',LK.vampirmeister,{schal:null});zgOhneSchal('grimbaldz',LK.grimbald,{schal:null,kette:null});
// die Wahrheit hinter den Ungeheuern
const zgWund=(l,n={})=>({...l,h:null,cape:null,zgm:'wund',...n});
Object.assign(LK,{hirte_z:zgWund(LK.hirte),hexe_z:zgWund(LK.hexe,{h:null}),schmied_z:zgWund(LK.schmied),kapitaen_z:zgWund(LK.kapitaen),bergfuehrer_z:zgWund(LK.bergfuehrer),einsiedler_z:zgWund(LK.einsiedler),tarek_z:zgWund(LK.tarek,{scarf:null}),kgswantje_z:zgWund(LK.kgswantje),
  haendlerin_z:zgWund(LK.haendlerin,{zgm:'schramme'}),wendel_z:zgWund(LK.wendel),grit_z:zgWund(LK.grit,{zgm:'schramme'}),kglambert_z:zgWund(LK.kglambert),kgadele_z:zgWund(LK.kgadele,{zgm:'schramme'}),kgeckhart_z:zgWund(LK.kgeckhart)});
const zgWahn=(id,k)=>({mon:id,dog:1,body:'#4a2a6e',dark:'#12081e',eigen:1,wahr:[k]});
const ZG={
  hirte:{lk:zgWahn('zghirte','hirte_z'),c:ZG_F.nacht},hexe:{lk:zgWahn('zghexe','hexe_z'),c:ZG_F.moor},koloss:{lk:zgWahn('zgkoloss','schmied_z'),c:ZG_F.feuer},hauke:{lk:zgWahn('zghauke','kapitaen_z'),c:ZG_F.eis},gunnar:{lk:zgWahn('zggunnar','bergfuehrer_z'),c:ZG_F.eis},bertold:{lk:zgWahn('zgbertold','einsiedler_z'),c:ZG_F.moor},tarek:{lk:zgWahn('zgtarek','tarek_z'),c:ZG_F.blut},kgjaegerin:{lk:zgWahn('zgjaegerin','kgswantje_z'),c:ZG_F.gold},
  schattenpaar:{lk:{wahr:['wendel_z','grit_z']},c:ZG_F.feuer},hungerkoenigin:{lk:{wahr:['haendlerin_z']},c:ZG_F.nacht},kgghul:{lk:{wahr:['kglambert_z']},c:ZG_F.nacht},kgwurm:{lk:{wahr:['kgadele_z']},c:ZG_F.gold},kgsack:{lk:{wahr:['kgeckhart_z']},c:ZG_F.nacht},
  lyra:{mensch:1,c:['#2a8a5a','#8affb0','#ffffff']},veit:{mensch:1,lk:{h:null,cape:null,a:{t:'platte',c:'#9a8a5a',tab:'#d8cba8',trim:'#e0a92c'}},c:ZG_F.glut},kasimir:{mensch:1,lk:e=>({h:null,a:{...e.lk.a,trim:'#ffb040',sash:'#ff7a20'},w:{...e.lk.w,o:'#fff0a0'}}),c:ZG_F.feuer},
  magnus:{mensch:1,lk:e=>({w:{...e.lk.w,c:'#fffbe0'},cape:'#5a0c18'}),c:ZG_F.gold},aurelian:{mensch:1,c:ZG_F.blut},benedikt:{mensch:1,lk:e=>({w:{...e.lk.w,o:'#ffffff'}}),c:ZG_F.gold},ignacius:{mensch:1,lk:e=>({h:null,cape:'#1a0a2c',w:{...e.lk.w,o:'#e0b0ff'}}),c:ZG_F.nacht},
  runhild:{mensch:1,lk:{...LK.runhildz,cape:null},c:ZG_F.glut},grimbald:{mensch:1,lk:{...LK.grimbaldz,cape:null,a:{t:'leder',c:'#4a1c1e',trim:'#8a6a4a'}},c:ZG_F.blut},balduin:{mensch:1,lk:{h:null},c:ZG_F.gold},torhauptmann:{mensch:1,lk:{h:null,cape:null},c:ZG_F.glut},kgfaehr:{mensch:1,lk:{h:null,cape:null},c:ZG_F.moor},
  silbermeisterin:{mensch:1,lk:{...LK.silbermeisterinz,cape:null},c:ZG_F.mond},vampirmeister:{mensch:1,lk:{...LK.vampirmeisterz,cape:null},c:ZG_F.gold},
  kraehenkoenigin:{c:ZG_F.blut},aschwurm:{c:ZG_F.feuer},archivar:{c:ZG_F.eis},steinwaechter:{c:ZG_F.feuer},sternkoloss:{c:ZG_F.gold},minenwyrm:{lk:{erz:0},c:ZG_F.eis},arenawyrm:{lk:{kette:0},c:ZG_F.feuer},urdrache:{c:ZG_F.feuer,3:{bild:'urdrache3',c:['#ff9a20','#ffe880','#ffffff']}},
  huegelkoenig:{c:ZG_F.geist},knochenbanner:{c:ZG_F.geist},dornmutter:{c:ZG_F.blut},sturmkoenigin:{c:ZG_F.eis},mondlose:{c:ZG_F.mond},wulfhart:{c:ZG_F.blut},rittmeister:{c:ZG_F.eis},gkecho:{c:['#1a5a68','#5ad0c8','#e0fff8']},heimweh:{c:ZG_F.eis},rattenkoenig:{c:ZG_F.glut},
  kgkeiler:{c:ZG_F.glut},kghirsch:{c:ZG_F.moor},wvesper:{c:['#4a1c78','#e080ff','#ffffff']},wilvar:{c:ZG_F.gold},wlinnar:{c:ZG_F.moor},wmarun:{c:ZG_F.eis},wodrun:{c:ZG_F.feuer},wysmera:{c:['#d04080','#ffb0e0','#ffffff']},wrhovan:{c:ZG_F.mond},rwblut:{c:ZG_F.blut},rwbleich:{c:ZG_F.eis},rwkette:{c:ZG_F.glut}
};
const zgEintrag=e=>{const Z_=ZG[e.id];return Z_&&(Z_[e.ph]?{...Z_,...Z_[e.ph]}:Z_)};
// Das neue Aussehen eines Bosses in seiner jetzigen Phase; null, wenn es nichts zu zeigen gibt
function zgLook(e){const Z_=zgEintrag(e);if(!Z_||!e.lk||!(e.ph>1))return null;const n=typeof Z_.lk==='function'?Z_.lk(e):Z_.lk||{},bild=Z_.bild||e.id;
  // Ohne Siegel steht der Sonnenlöwe grau in Ketten: Er wird nicht mächtiger, er kommt nur nicht los
  if(e.lk.kette&&e.id==='wilvar')return{...e.lk,zg:'wilvargrau'};
  if(n.mon&&n.eigen)return n;
  return Z_.mensch?{...e.lk,...n,zgm:bild}:{...e.lk,...n,zg:bild}}
ZG_BILD.wilvargrau={vorn(M,z){const ch=gbRamp('#e0ecff','#28305a','#ffffff');zgKette(M,[[42,46],[20,52],[-2,58],[-26,60]],ch);zgKette(M,[[60,46],[84,52],[108,60]],ch);for(const a of[-26,108])M.k(a,60,5,3,gbRamp('#6a6a7a'));M.ruck(z.X,z.Y+9);for(const l of[[[44,24],[48,29]],[[62,30],[66,25]],[[52,28],[55,33]]])zgRiss(M,l,ZG_F.blut);M.ruck();zgFunken(M,[[-22,54],[104,54]],ZG_F.gold,z.q)}};
// Neue Gestalt annehmen. Übergänge der alten Gestalt werden vergessen (js/bewegung.js), Füße und Mitte bleiben am Platz
function zgSetzen(e,lk){e.lk=lk;e.bwS=null;e.bwL=null;e.bwW=0}
function zgPlatz(e){if(!e.lk.mon||e.hoch||e.s<=1)return;
  // Die neue Gestalt muss ganz ins Bild passen und der Gruppe Platz lassen. Der Mensch dahinter bleibt so groß, wie er war (wg)
  const neu=!!ZG_WAHN[e.id],k=gbKasten(e.lk),a=e.s,m=e.x+12*a,f=e.y+32*a,s=Math.max(neu?0:a*.86,Math.min(a,(neu?124:152)/(32-k.y),(neu?138:176)/k.w));if(e.lk.eigen)e.lk={...e.lk,wg:a/s};e.s=s;
  e.x=Math.round(Math.max(4-k.x*s,Math.min(m-12*s,(neu?184:200)-(k.x+k.w)*s)));e.y=Math.round(Math.min(neu?148:152,Math.max(f,neu?132:(32-k.y)*s))-32*s);if(neu&&ALLEIN)e.breit=Math.round(Math.max(0,k.x+k.w-26)*s*.4)}
// wo der Mensch hinter einem Ungeheuer steht: gleiche Füße, gleiche Mitte, eigene Größe
const zgMenschPlatz=(o,x,y,s)=>{const w=s*(o.wg||1);return[x+12*s-12*w,y+32*s-32*w,w]};
/* Die Verwandlung: Der Boss bebt, alte und neue Gestalt wechseln immer schneller, dann bricht das Licht auf */
async function zgWandel(e){
  let neu=null;try{neu=zgLook(e);if(neu)hdBuild({...neu,pose:'idle',eye:'open',fr:0,sw:0})}catch(f){console.error(f);neu=null}
  if(!neu||!B)return;
  const alt=e.lk,c=zgEintrag(e).c,mitte=()=>eC(e);let an=0;
  B.dimT=1;eff(900,k=>{const[x,y]=mitte();g.save();g.globalAlpha=Math.sin(k*Math.PI)*.8;for(let i=0;i<10;i++){const w=i/10*6.283+k*1.4,n=(1-k)*90+14;g.fillStyle=i%2?c[1]:c[2];g.fillRect(Math.round(x+Math.cos(w)*n),Math.round(y+Math.sin(w)*n*.7),2,2);g.globalAlpha*=.96}g.restore()});
  await anim(860,(_,k)=>{e.jit=now+60;const n=Math.floor(k*k*11)%2;if(n!==an){an=n;zgSetzen(e,n?neu:alt)}e.flash=Math.floor(k*k*22)%2?now+40:0},EASE.l);
  if(!B)return;
  zgSetzen(e,neu);zgPlatz(e);e.flash=now+150;B.dimT=0;
  const[x,y]=mitte(),f=eF(e)[1];sfx('hit');shake(9,520);fxRing(x,y,c[1]);
  eff(620,k=>{const h=1-k;g.save();g.globalAlpha=h*.85;for(const[w,i]of[[34,0],[20,1],[8,2]]){g.fillStyle=c[i];const b=w*e.s*.5*(.4+Math.sin(Math.min(1,k*2.4)*1.57)*.6)*(.3+h*.7);g.fillRect(Math.round(x-b),0,Math.round(b*2),f)}g.beginPath();g.strokeStyle=c[2];g.lineWidth=2;g.ellipse(x,f,20+k*120,5+k*22,0,0,7);g.stroke();g.restore()});
  burst(x,y,46,[c[0],c[1],c[2]],{vmin:50,vmax:210,g:-20,w:e.s*8,h:e.s*10,lmin:400,lmax:1000,sz:2});
  await sleep(420)}
// Ein Fehler im Bild darf den Kampf nie aufhalten: Dann bleibt der Boss, wie er war
async function zgSicher(e){const lk=e.lk;try{await zgWandel(e)}catch(f){console.error(f);zgSetzen(e,lk);if(B)B.dimT=0}}
// Schein ab der zweiten Phase (js/start.js): ohne Siegel sieht man bei Menschen, die keine Ungeheuer sind, keinen
const zgSchein=(e,mensch)=>mensch&&!trueF(e.d)?null:(zgEintrag(e)||{c:e.ph>=3?ZG_F.gold:ZG_F.blut}).c;
function zgScheinMalen(e,x,y,mensch){const c=zgSchein(e,mensch);if(!c)return;
  const pu=.5+.5*Math.sin(now/260),X=x+e.s*12,Y=y+e.s*18-(e.hoch||0),R_=(e.hoch?62:e.s*22)+pu*4,v=g.createRadialGradient(X,Y,2,X,Y,R_);v.addColorStop(0,c[1]+'78');v.addColorStop(.55,c[0]+'50');v.addColorStop(1,c[0]+'00');
  g.save();g.globalAlpha=.6+.3*pu;g.fillStyle=v;g.fillRect(X-R_,Y-R_,R_*2,R_*2);g.restore();
  const b=e.hoch?44:e.s*13;if(Math.random()<.3)B.parts.push({x:X+rnd(-b,b),y:Y+rnd(-e.s*8,e.s*14),vx:rnd(-6,6),vy:rnd(-40,-18),g:-8,t0:T0(),life:rnd(500,1000),col:pick(c),sz:2})}
